/**
 * Timeline đa track: ruler + playhead kéo được, clip kéo-thả di chuyển,
 * trim 2 mép, snap, zoom, thêm/xoá track, kéo-thả media từ thư viện.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import type { Clip, Marker, Track, TrackKind } from "@repo-1/video-spec";
import {
  DEFAULT_MARKER_COLOR,
  formatTimecode,
  MARKER_COLORS,
  snapToFrame,
  stickerUrl,
} from "@repo-1/video-spec";
import { useStore } from "./store";
import { t as i18nT, useLang } from "./i18n";
import type { MoveItem, Selection } from "./store";
import { clamp, fmtTime, tickStep } from "./lib";
import { getVideoThumbnail, getFilmstrip, filmstripCount } from "./lib/thumbnails";
import { visibleFlagsFor, type TrackFlag } from "./lib/trackFlags";
import { ClipWaveform } from "./components/waveform";
import { validateDrop } from "./lib/drop";
import { pushToast } from "./lib/toast";
import { pinchDistance, pinchZoom } from "./lib/pinch";
// Đợt 40 V4: phép ánh xạ click ruler → thời gian (giữ nguyên hành vi
// cũ, chỉ tách ra để test khóa được; xem timelineRulerSeek40V4.ts).
import { rulerTimeFromClientX } from "./lib/timelineRulerSeek40V4";
import { asAdjustmentLayer, asNestedClip, drillChildToOuter, drillOuterToChild, isAdjustmentLayer, listAdjustmentLayers, resolveDrillView } from "./components/nested/nestUtils";
import { clipHasEnhance, enhanceT } from "./components/enhance/presets";
import { NestedClipPanel } from "./components/nested/NestedClipPanel";
import { AdjustmentLayerPanel } from "./components/nested/AdjustmentLayerPanel";
import "./components/nested/nested.css";
/* Giai đoạn 1: icon Lucide thay emoji (TRACK_ICON + toolbar trên timeline).
   Tên icon đã kiểm tra tồn tại trong lucide-react 1.89.0 đã cài. */
import {
  Blend,
  ClipboardPaste,
  Clapperboard,
  Copy,
  CopyPlus,
  Crop,
  Crosshair,
  Diamond,
  Eye,
  EyeOff,
  FlipHorizontal2,
  Gauge,
  Image as ImageIcon,
  Lock,
  LockOpen,
  Magnet,
  MapPin,
  MoreHorizontal,
  Music,
  Palette,
  RotateCcw,
  RotateCw,
  Scissors,
  Snowflake,
  Star,
  Target,
  Trash2,
  Type,
  Video as VideoIcon,
  Volume2,
  VolumeX,
  Waves,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* Giai đoạn 1 (mockup v4 đã duyệt): Video 40 / Audio 36 /
   Text-Sticker-Effect 28. Image cùng nhóm video = 40. */
const LANE_H: Record<TrackKind, number> = { video: 40, audio: 36, text: 28, sticker: 28, image: 40 };

type DragState =
  | { mode: "scrub" }
  | { mode: "move"; items: MoveItem[]; startClientX: number }
  | { mode: "trim"; trackId: string; clipId: string; edge: "left" | "right"; startClientX: number; origStart: number; origDuration: number };

/** Snap điểm bắt đầu/kết thúc clip tới playhead, mép clip khác, hoặc 0. */
function snapTime(
  proposed: number,
  dur: number,
  track: Track,
  ignoreId: string,
  playhead: number,
  pxPerSec: number,
): number {
  const th = 10 / pxPerSec;
  const candidates: number[] = [0, playhead];
  for (const c of track.clips) {
    if (c.id === ignoreId) continue;
    candidates.push(c.start, c.start + c.duration);
  }
  let best = proposed;
  let bestD = th;
  for (const c of candidates) {
    const dStart = Math.abs(proposed - c);
    if (dStart < bestD) {
      bestD = dStart;
      best = c;
    }
    const dEnd = Math.abs(proposed + dur - c);
    if (dEnd < bestD) {
      bestD = dEnd;
      best = c - dur;
    }
  }
  return Math.max(0, best);
}

function clipLabel(clip: Clip): string {
  if (clip.kind === "text") return clip.text || i18nT("timeline.emptyLabel");
  // Phase 9 N4: nested clip đã nằm trong Clip union (luồng N1) nên thu hẹp
  // trực tiếp được; adjustment layer vẫn là bản ghi UI ngoài union.
  if (clip.kind === "nested") return clip.name ?? clip.id;
  const layer = asAdjustmentLayer(clip);
  if (layer) return `FX: ${layer.filterType}`;
  return clip.src;
}

/** src sticker có thể là tên file thư viện ("star.png") hoặc blob/URL upload. */
function stickerThumbSrc(src: string): string {
  if (/^(blob:|https?:|data:)/.test(src) || src.startsWith("/")) return src;
  return stickerUrl(src);
}

/**
 * Thumbnail cho clip trên timeline (R1-035) + filmstrip nhiều frame (R1-066).
 * - video: dải filmstrip N frame cách đều theo thời lượng (1 mỗi ~2s, tối đa 10);
 *   clip ngắn (<=2s) giữ 1 frame như cũ. Lazy-capture qua IntersectionObserver,
 *   mỗi frame qua cache LRU/dedupe của thumbnails.ts.
 * - image: thumbnail có sẵn của media (sync), ảnh đơn.
 * - sticker: PNG gốc, hiển thị đơn (không lặp).
 * - Lỗi → null → fallback block màu như cũ.
 */
function ClipThumb({ clip }: { clip: Clip }) {
  const visual = clip.kind === "video" || clip.kind === "image" || clip.kind === "sticker";
  const src = clip.kind === "sticker" ? clip.src
    : clip.kind === "video" || clip.kind === "image" ? clip.src : "";
  const clipIn = clip.kind === "video" ? clip.in : 0;
  // R1-066: chỉ video mới có filmstrip; count<=1 → hành vi đơn như cũ.
  const stripCount = clip.kind === "video" ? filmstripCount(clip.duration) : 0;
  const [thumb, setThumb] = useState<string | null>(null);
  const [strip, setStrip] = useState<Array<string | null> | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!visual || !src) return;
    let cancelled = false;

    // 1. Sticker: PNG gốc (sync, miễn phí).
    if (clip.kind === "sticker") {
      setThumb(stickerThumbSrc(src));
      return;
    }
    const item = useStore.getState().media.find((m) => m.name === src);

    // 2. R1-066: filmstrip cho video clip dài — thumbnail import (nếu có) chỉ là
    // 1 frame nên không đủ dựng dải; capture các frame qua cache.
    if (stripCount > 1) {
      setStrip(new Array<string | null>(stripCount).fill(null));
      const doCapture = () => {
        const it = useStore.getState().media.find((m) => m.name === src);
        if (!it) return; // media đã bị xoá → fallback block màu
        getFilmstrip(it.url, clipIn, clip.duration)
          .then((frames) => {
            if (!cancelled) setStrip(frames);
          })
          .catch(() => {
            /* giữ placeholder */
          });
      };
      const el = boxRef.current;
      if (!el || typeof IntersectionObserver === "undefined") {
        doCapture();
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io.disconnect();
            doCapture();
          }
        },
        { rootMargin: "120px" },
      );
      io.observe(el);
      return () => {
        cancelled = true;
        io.disconnect();
      };
    }

    // 3. Đường nhanh (sync, miễn phí): media đã có thumbnail lúc import.
    if (item?.thumbnail) {
      setThumb(item.thumbnail);
      return;
    }
    // 4. Lazy capture cho video chưa có thumbnail (chỉ khi lọt vào vùng nhìn).
    if (clip.kind !== "video") return;
    const doCapture = () => {
      const it = useStore.getState().media.find((m) => m.name === src);
      if (!it) return; // media đã bị xoá → fallback block màu
      const at = clipIn + clip.duration / 2;
      getVideoThumbnail(it.url, at).then((url) => {
        if (!cancelled && url) setThumb(url);
      });
    };
    const el = boxRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      doCapture();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          doCapture();
        }
      },
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [visual, src, clip.kind, clipIn, clip.duration, clip.id, stripCount]);

  if (!visual) return null;
  const sticker = clip.kind === "sticker";
  // R1-066: render dải filmstrip.
  if (stripCount > 1 && strip) {
    return (
      <div ref={boxRef} className="clip-filmstrip" aria-hidden="true">
        {strip.map((frame, i) => (
          <div
            key={i}
            className="clip-filmstrip-cell"
            style={frame ? { backgroundImage: `url("${frame}")` } : undefined}
          />
        ))}
      </div>
    );
  }
  return (
    <div
      ref={boxRef}
      className={`clip-thumb${sticker ? " clip-thumb-sticker" : ""}`}
      aria-hidden="true"
      style={thumb ? { backgroundImage: `url("${thumb}")` } : undefined}
    />
  );
}

function Ruler({
  width,
  pxPerSec,
  markers,
  selectedMarkerId,
  onSelectMarker,
  playheadOverride,
  onScrubTime,
}: {
  width: number;
  pxPerSec: number;
  markers: Marker[];
  selectedMarkerId: string | null;
  onSelectMarker: (id: string | null) => void;
  /**
   * Đợt 241 P1 — drill-in: playhead hiển thị theo thời gian CON (không
   * phải playhead ngoài của store) + scrub ánh xạ ngược con → ngoài.
   * Không truyền = hành vi cũ (timeline tầng ngoài).
   */
  playheadOverride?: number | null;
  onScrubTime?: ((t: number) => void) | null;
}) {
  const playhead = useStore((s) => s.playhead);
  const displayPlayhead = playheadOverride ?? playhead;
  const fps = useStore((s) => s.spec.meta.fps);
  const step = tickStep(pxPerSec);
  const ticks: number[] = [];
  for (let t = 0; t * pxPerSec <= width; t += step) ticks.push(t);
  // Q6 (Phase 8): 1 ngón scrub, 2 ngón pinch-zoom. Ruler có touch-action:none
  // nên trình duyệt không giành gesture; handler window-level để ngón tay trượt
  // ra ngoài ruler vẫn tiếp tục gesture.
  const rulerRef = useRef<HTMLDivElement | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<
    | { mode: "scrub" }
    | { mode: "pinch"; startDist: number; startZoom: number }
    | null
  >(null);

  useEffect(() => {
    const onMove = (ev: PointerEvent) => {
      const g = gesture.current;
      if (!g) return;
      const p = pointers.current.get(ev.pointerId);
      if (p) {
        p.x = ev.clientX;
        p.y = ev.clientY;
      }
      const st = useStore.getState();
      if (g.mode === "scrub") {
        const el = rulerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const t = rulerTimeFromClientX(ev.clientX, rect.left, st.pxPerSec);
        if (onScrubTime) onScrubTime(t);
        else st.setPlayhead(t);
      } else if (pointers.current.size >= 2) {
        const [a, b] = [...pointers.current.values()];
        st.setZoom(pinchZoom(g.startDist, pinchDistance(a.x, a.y, b.x, b.y), g.startZoom));
      }
    };
    const onUp = (ev: PointerEvent) => {
      pointers.current.delete(ev.pointerId);
      if (pointers.current.size < 2) gesture.current = null;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const scrubTo = (clientX: number, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const st = useStore.getState();
    const t = rulerTimeFromClientX(clientX, rect.left, st.pxPerSec);
    if (onScrubTime) onScrubTime(t);
    else st.setPlayhead(t);
  };

  return (
    <div
      ref={rulerRef}
      className="tl-ruler"
      style={{ width }}
      onPointerDown={(e) => {
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.current.size === 2) {
          const [a, b] = [...pointers.current.values()];
          gesture.current = {
            mode: "pinch",
            startDist: pinchDistance(a.x, a.y, b.x, b.y),
            startZoom: useStore.getState().pxPerSec,
          };
          return;
        }
        if (pointers.current.size > 2) return;
        gesture.current = { mode: "scrub" };
        scrubTo(e.clientX, e.currentTarget);
      }}
    >
      {ticks.map((t) => (
        <div key={t} className="tl-tick" style={{ left: t * pxPerSec }}>
          {/* R1-055: tick hiển thị timecode HH:MM:SS:FF (snap về frame) */}
          <span>{formatTimecode(snapToFrame(t, fps), fps)}</span>
        </div>
      ))}
      {/* Phase 9: marker trên ruler — click để seek tới đó + mở panel sửa.
          onPointerDown stopPropagation để không trigger scrub của ruler. */}
      {markers.map((m) => {
        const color = m.color ?? DEFAULT_MARKER_COLOR;
        const selected = m.id === selectedMarkerId;
        return (
          <div
            key={m.id}
            className={`tl-marker${selected ? " is-selected" : ""}`}
            style={{ left: m.time * pxPerSec, borderColor: color }}
            title={m.label ?? i18nT("timeline.markerUntitled")}
            role="button"
            aria-label={m.label ?? i18nT("timeline.markerUntitled")}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              useStore.getState().setPlayhead(m.time);
              onSelectMarker(m.id);
            }}
          >
            <span className="tl-marker-flag" style={{ background: color }}>◆</span>
            <span className="tl-marker-label" style={{ color }}>
              {m.label ?? i18nT("timeline.markerUntitled")}
            </span>
          </div>
        );
      })}
      {/* Giai đoạn 1: thanh trạng thái render 4px ở đáy ruler — store chưa có
          dữ liệu render/cache nên luôn trung tính, KHÔNG bịa % đã render. */}
      <div className="tl-renderbar is-neutral" title={i18nT("toolbar.renderBarNeutral")} aria-hidden="true" />
      <div className="tl-playhead-handle" style={{ left: displayPlayhead * pxPerSec }} />
    </div>
  );
}

function ClipView({
  clip,
  trackId,
  pxPerSec,
  selected,
  onPointerDownBody,
  onPointerDownEdge,
  onDoubleClick,
}: {
  clip: Clip;
  trackId: string;
  pxPerSec: number;
  selected: boolean;
  onPointerDownBody: (e: React.PointerEvent, clip: Clip) => void;
  onPointerDownEdge: (e: React.PointerEvent, clip: Clip, edge: "left" | "right") => void;
  /** Đợt 241 P1 — double-click nested clip để drill-in (không bắt buộc). */
  onDoubleClick?: (clip: Clip) => void;
}) {
  const kindClass =
    clip.kind === "video" ? "clip-video" : clip.kind === "audio" ? "clip-audio" : clip.kind === "nested" ? "clip-nested" : "clip-text";
  const nested = clip.kind === "nested";
  // Đợt 76 D8 — badge codec không hỗ trợ trên clip timeline (đóng nợ
  // đợt 75 C6 §4 mục 8: badge trước đây chỉ có trên thẻ MediaBin, clip
  // đã kéo lên timeline không có dấu hiệu nào, preview đen lặng).
  // Tra media theo src như ClipThumb (by name); clip từ file .vcut có
  // thể trỏ bằng `asset:<assetId>` (xem assetStore.ts) nên khớp thêm
  // theo assetId. Text/nested không có src nên không badge; sticker
  // src là URL nên lookup hụt → không badge. Chỉ là dấu hiệu (span,
  // không phải nút): bấm vào clip vẫn chọn/kéo như cũ; modal giải
  // thích mở từ badge trên thẻ MediaBin. Dùng lại key
  // mediabin.codecBadgeTitle nên không thêm key i18n (dict giữ 2419
  // sau đợt 76 D9 thêm 6 key exportPanel.aspectFit*).
  const media = useStore((s) => s.media);
  const unsupportedCodec =
    clip.kind !== "text" && clip.kind !== "nested"
      ? media.find(
          (m) =>
            m.name === clip.src ||
            (clip.src.startsWith("asset:") && m.assetId === clip.src.slice("asset:".length)),
        )?.unsupportedCodec
      : undefined;
  return (
    <div
      className={`tl-clip ${kindClass}${selected ? " selected" : ""}`}
      data-track-id={trackId}
      data-clip-id={clip.id}
      style={{ left: clip.start * pxPerSec, width: Math.max(8, clip.duration * pxPerSec) }}
      onPointerDown={(e) => {
        e.stopPropagation();
        onPointerDownBody(e, clip);
      }}
      onDoubleClick={() => {
        if (onDoubleClick) onDoubleClick(clip);
      }}
      title={clipLabel(clip)}
    >
      <div
        className="clip-handle left"
        onPointerDown={(e) => {
          e.stopPropagation();
          onPointerDownEdge(e, clip, "left");
        }}
      />
      <ClipThumb clip={clip} />
      <div className="clip-label">{nested && <span className="clip-badge">📦</span>}{clip.kind === "video" && clipHasEnhance(clip) && <span className="clip-badge" data-enhance-badge title={enhanceT("enhance.badgeTitle", "Clip có tăng cường — xem mục Tăng cường video trong Inspector")}>✨</span>}{unsupportedCodec && <span className="clip-badge" data-testid="timeline-codec-badge" title={i18nT("mediabin.codecBadgeTitle", { codec: unsupportedCodec })} role="img" aria-label={i18nT("mediabin.codecBadgeTitle", { codec: unsupportedCodec })}>⚠️</span>}{clipLabel(clip)}</div>
      {clip.kind === "audio" && (
        <ClipWaveform clip={clip} pxPerSec={pxPerSec} />
      )}
      {clip.kind !== "text" && (
        <div className="clip-sub">
          {fmtTime(clip.start)} → {fmtTime(clip.start + clip.duration)}
        </div>
      )}
      <div
        className="clip-handle right"
        onPointerDown={(e) => {
          e.stopPropagation();
          onPointerDownEdge(e, clip, "right");
        }}
      />
    </div>
  );
}

/* Giai đoạn 1: icon Lucide thay emoji (🎬🎵🔤🌟🖼️). */
const TRACK_ICON: Record<TrackKind, LucideIcon> = { video: Clapperboard, audio: Music, text: Type, sticker: Star, image: ImageIcon };

function TrackKindIcon({ kind }: { kind: TrackKind }) {
  const Icon = TRACK_ICON[kind];
  return <Icon size={15} aria-hidden="true" />;
}

/** Nút mute/lock/hide trên header của track (R1-054). */
function TrackFlags({ track }: { track: Track }) {
  useLang();
  const toggleTrackFlag = useStore((s) => s.toggleTrackFlag);
  const flags = visibleFlagsFor(track.kind);
  const meta: Record<TrackFlag, { on: LucideIcon; off: LucideIcon; titleOn: string; titleOff: string }> = {
    muted: { on: VolumeX, off: Volume2, titleOn: i18nT("timeline.flagMuteOn"), titleOff: i18nT("timeline.flagMuteOff") },
    locked: { on: Lock, off: LockOpen, titleOn: i18nT("timeline.flagLockOn"), titleOff: i18nT("timeline.flagLockOff") },
    hidden: { on: EyeOff, off: Eye, titleOn: i18nT("timeline.flagHideOn"), titleOff: i18nT("timeline.flagHideOff") },
  };
  return (
    <>
      {flags.map((flag) => {
        const active = !!track[flag];
        const m = meta[flag];
        const FlagIcon = active ? m.on : m.off;
        return (
          <button
            key={flag}
            className={`tl-track-flag${active ? " on" : ""}`}
            title={active ? m.titleOn : m.titleOff}
            onClick={(e) => {
              e.stopPropagation();
              toggleTrackFlag(track.id, flag);
            }}
          >
            <FlagIcon size={13} aria-hidden="true" />
          </button>
        );
      })}
    </>
  );
}

/**
 * Phase 9: panel sửa marker đang chọn. Label commit khi blur/Enter (không
 * commit từng phím — mỗi commit là 1 bước undo). Màu commit ngay khi bấm
 * (1 bước undo cho mỗi lần đổi màu).
 */
function MarkerEditor({ marker, onClose }: { marker: Marker; onClose: () => void }) {
  const [label, setLabel] = useState(marker.label ?? "");
  const commit = () => {
    const st = useStore.getState();
    if (label !== (marker.label ?? "")) st.updateMarker(marker.id, { label });
  };
  return (
    <div className="tl-marker-editor">
      <span className="tl-marker-editor-title">{i18nT("timeline.markerEdit")}</span>
      <span className="tl-marker-editor-time">{fmtTime(marker.time)}</span>
      <input
        value={label}
        placeholder={i18nT("timeline.markerLabelPlaceholder")}
        aria-label={i18nT("timeline.markerLabelPlaceholder")}
        onChange={(e) => setLabel(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") (e.target as HTMLInputElement).blur();
        }}
      />
      <span className="tl-marker-colors" role="group" aria-label={i18nT("timeline.markerColor")}>
        {MARKER_COLORS.map((c) => (
          <button
            key={c}
            className={`tl-marker-swatch${(marker.color ?? DEFAULT_MARKER_COLOR) === c ? " is-active" : ""}`}
            style={{ background: c }}
            title={c}
            aria-label={c}
            onClick={() => useStore.getState().updateMarker(marker.id, { color: c })}
          />
        ))}
      </span>
      <button
        onClick={() => {
          useStore.getState().deleteMarker(marker.id);
          onClose();
        }}
      >
        {i18nT("timeline.markerDelete")}
      </button>
      <button onClick={onClose} aria-label={i18nT("timeline.markerClose")}>×</button>
    </div>
  );
}

/**
 * Giai đoạn 1 — 1 nút trên toolbar chỉnh sửa của timeline.
 * Tooltip tự vẽ (CSS .tl-tb-tip, hiện sau 400ms) + phím tắt dạng kbd.
 * Nút "sắp có": disabled, mờ 50% + chấm vàng (CSS .is-coming), không
 * nối vào hành vi giả.
 */
function TlToolButton({
  label,
  shortcuts,
  icon: Icon,
  onClick,
  pressed,
  comingSoon,
}: {
  label: string;
  shortcuts?: string[];
  icon: LucideIcon;
  onClick?: () => void;
  pressed?: boolean;
  comingSoon?: boolean;
}) {
  return (
    <button
      type="button"
      className={`tl-tb-btn${pressed ? " is-pressed" : ""}${comingSoon ? " is-coming" : ""}`}
      onClick={onClick}
      disabled={comingSoon}
      aria-pressed={pressed !== undefined ? pressed : undefined}
      aria-label={label}
    >
      <Icon size={17} aria-hidden="true" />
      {comingSoon && <span className="tl-tb-dot" aria-hidden="true" />}
      <span className="tl-tb-tip" role="tooltip">
        {label}
        {shortcuts?.map((s) => (
          <kbd key={s}>{s}</kbd>
        ))}
        {comingSoon && <span className="tl-tb-coming">{i18nT("toolbar.comingSoon")}</span>}
      </span>
    </button>
  );
}

/**
 * Giai đoạn 1 — hàng toolbar 40px NGAY TRÊN timeline (phía trên ruler).
 * Nhóm 1 gọi action store ĐÃ CÓ (split/copy/paste/duplicate/delete).
 * Nhóm 2 (Tốc độ, Đảo, Ổn định, Mask, Keyframe, Tracking, Chroma + menu
 * "Thêm") CHƯA có action thật trong store / chưa có cơ chế nhảy tới
 * section Inspector tương ứng → để "sắp có", không nối hành vi giả.
 * Nhóm 3: Magnet/Snap LUÔN BẬT trong code thật (snapTime áp dụng mọi lần
 * kéo/trim, không có cờ tắt trong store) → nút hiện trạng thái bật, bấm
 * chỉ báo toast giải thích, không giả vờ toggle được. Ripple + Marker
 * gọi action store thật.
 */
function TimelineToolbar({ onAddMarker }: { onAddMarker: () => void }) {
  useLang();
  const st = useStore.getState();
  const rippleMode = useStore((s) => s.rippleMode);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreItems: Array<{ key: string; icon: LucideIcon; label: string }> = [
    { key: "moreRotate", icon: RotateCw, label: i18nT("toolbar.moreRotate") },
    { key: "moreFlip", icon: FlipHorizontal2, label: i18nT("toolbar.moreFlip") },
    { key: "moreCrop", icon: Crop, label: i18nT("toolbar.moreCrop") },
    { key: "moreFreeze", icon: Snowflake, label: i18nT("toolbar.moreFreeze") },
  ];
  return (
    <div className="tl-edit-toolbar" role="toolbar" aria-label={i18nT("toolbar.toolbarLabel")}>
      <div className="tl-tb-group" role="group" aria-label={i18nT("toolbar.editGroup")}>
        <TlToolButton label={i18nT("toolbar.split")} shortcuts={["Ctrl+B", "S"]} icon={Scissors} onClick={() => st.splitAtPlayhead()} />
        <TlToolButton label={i18nT("toolbar.copy")} shortcuts={["Ctrl+C"]} icon={Copy} onClick={() => st.copySelection()} />
        <TlToolButton label={i18nT("toolbar.paste")} shortcuts={["Ctrl+V"]} icon={ClipboardPaste} onClick={() => st.pasteClipboard()} />
        <TlToolButton label={i18nT("toolbar.duplicate")} shortcuts={["Ctrl+D"]} icon={CopyPlus} onClick={() => st.duplicateSelection()} />
        <TlToolButton label={i18nT("toolbar.delete")} shortcuts={["Delete"]} icon={Trash2} onClick={() => st.deleteSelection()} />
      </div>
      <span className="tl-tb-sep" aria-hidden="true" />
      <div className="tl-tb-group" role="group" aria-label={i18nT("toolbar.toolGroup")}>
        <TlToolButton label={i18nT("toolbar.speed")} icon={Gauge} comingSoon />
        <TlToolButton label={i18nT("toolbar.reverse")} icon={RotateCcw} comingSoon />
        <TlToolButton label={i18nT("toolbar.stabilize")} icon={VideoIcon} comingSoon />
        <TlToolButton label={i18nT("toolbar.mask")} icon={Blend} comingSoon />
        <TlToolButton label={i18nT("toolbar.keyframe")} icon={Diamond} comingSoon />
        <TlToolButton label={i18nT("toolbar.tracking")} icon={Crosshair} comingSoon />
        <TlToolButton label={i18nT("toolbar.chroma")} icon={Palette} comingSoon />
        <div
          className="tl-tb-more-wrap"
          onKeyDown={(e) => {
            if (e.key === "Escape") setMoreOpen(false);
          }}
        >
          <button
            type="button"
            className={`tl-tb-btn${moreOpen ? " is-pressed" : ""}`}
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
            aria-haspopup="menu"
            aria-label={i18nT("toolbar.more")}
          >
            <MoreHorizontal size={17} aria-hidden="true" />
            <span className="tl-tb-tip" role="tooltip">
              {i18nT("toolbar.more")}
            </span>
          </button>
          {moreOpen && (
            <>
              <button
                type="button"
                className="tl-tb-menu-backdrop"
                aria-hidden="true"
                tabIndex={-1}
                onClick={() => setMoreOpen(false)}
              />
              <div className="tl-tb-menu" role="menu">
                {moreItems.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      className="tl-tb-menu-item is-coming"
                      role="menuitem"
                      disabled
                      aria-disabled="true"
                      title={`${item.label} — ${i18nT("toolbar.comingSoon")}`}
                    >
                      <ItemIcon aria-hidden="true" />
                      <span className="tl-tb-item-label">{item.label}</span>
                      <span className="tl-tb-coming">{i18nT("toolbar.comingSoon")}</span>
                      <span className="tl-tb-dot-inline" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
      <span className="tl-tb-sep" aria-hidden="true" />
      <div className="tl-tb-group" role="group" aria-label={i18nT("toolbar.snapGroup")}>
        <TlToolButton
          label={i18nT("toolbar.magnet")}
          icon={Magnet}
          pressed
          onClick={() => pushToast(i18nT("toolbar.magnetAlwaysOn"), "info")}
        />
        <TlToolButton
          label={i18nT("toolbar.snap")}
          icon={Target}
          pressed
          onClick={() => pushToast(i18nT("toolbar.snapAlwaysOn"), "info")}
        />
        <TlToolButton
          label={i18nT("toolbar.ripple")}
          icon={Waves}
          pressed={rippleMode}
          onClick={() => st.toggleRipple()}
        />
        <TlToolButton label={i18nT("toolbar.marker")} shortcuts={["M"]} icon={MapPin} onClick={onAddMarker} />
      </div>
    </div>
  );
}

export function Timeline() {
  useLang();
  const spec = useStore((s) => s.spec);
  const pxPerSec = useStore((s) => s.pxPerSec);
  const playhead = useStore((s) => s.playhead);
  /**
   * Đợt 241 P1 — drill-in: khi drillPath khác rỗng, timeline hiển thị
   * tracks của subSpec đang mở (viewTracks) thay vì spec.tracks; mọi
   * lookup track/clip trong drag phải dùng viewTracks (xem onMove,
   * beginBodyDrag, beginEdgeDrag). drillView null = đường drill hỏng
   * (nested đã xóa) → về tầng ngoài.
   */
  const drillPath = useStore((s) => s.drillPath);
  // Đợt 242 P1 — nhãn gốc breadcrumb qua i18n (nested.breadcrumbRoot);
  // các lần resolveDrillView trong handler chỉ dùng tracks/ánh xạ nên
  // giữ mặc định "Timeline" (không cần nhãn).
  const drillView = useMemo(() => resolveDrillView(spec, drillPath, i18nT("nested.breadcrumbRoot")), [spec, drillPath]);
  const viewTracks = drillView ? drillView.tracks : spec.tracks;
  /** Playhead theo thời gian CON khi đã drill (vạch + ruler dùng chung). */
  const displayPlayhead = drillView ? drillOuterToChild(drillView, playhead) : playhead;
  const selection = useStore((s) => s.selection);
  const rippleMode = useStore((s) => s.rippleMode);
  const dragRef = useRef<DragState | null>(null);
  /**
   * R5: kéo layer trên hàng FX (riêng khỏi dragRef vì layer dùng store
   * action riêng — xem nestUtils header R5). Đích kéo tính tuyệt đối từ
   * snapshot lúc bắt đầu kéo nên pointermove lặp không cộng dồn.
   */
  const fxDragRef = useRef<{
    mode: "fxMove" | "fxTrim";
    trackId: string;
    clipId: string;
    edge?: "left" | "right";
    startClientX: number;
    origStart: number;
    origDuration: number;
  } | null>(null);
  const lanesRef = useRef<HTMLDivElement | null>(null);
  // Q6 (Phase 8): pinch-zoom trên vùng trống của lanes. Clip đã stopPropagation
  // ở onPointerDown nên lanes chỉ nhận pointer từ vùng trống; pinch chỉ bắt
  // đầu khi không có clip drag nào đang chạy (tránh 2 gesture giành nhau).
  const lanePointers = useRef(new Map<number, { x: number; y: number }>());
  const lanePinch = useRef<{ startDist: number; startZoom: number } | null>(null);
  const boxStartRef = useRef<{ x0: number; y0: number; active: boolean } | null>(null);
  /** Hộp chọn vùng (box select) đang vẽ — null khi không kéo vùng. */
  const [box, setBox] = useState<{ x0: number; y0: number; x1: number; y1: number } | null>(null);
  /** K5: vị trí thả media đang rê trên lane (vạch chỉ) — null khi không rê. */
  const [dropAt, setDropAt] = useState<{ trackId: string; at: number } | null>(null);
  /** Phase 9: marker đang chọn để sửa (null = không mở panel). */
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);
  /** Phase 9 N4: mở panel nested clip / adjustment layer (null = đóng). */
  const [nestedOpen, setNestedOpen] = useState(false);
  const [adjOpen, setAdjOpen] = useState(false);
  const markers = spec.markers ?? [];
  const selectedMarker = markers.find((m) => m.id === selectedMarkerId) ?? null;
  /** Phase 9 N4: adjustment layer vẽ trên hàng FX riêng, không vẽ trong lane. */
  const adjLayers = listAdjustmentLayers(spec);

  const duration = useStore.getState().duration();
  /** Đợt 241 P1 — drill: bề rộng timeline theo độ dài nguồn của nested. */
  const viewDuration = drillView ? drillView.sourceDuration : duration;
  const width = Math.max(viewDuration * pxPerSec, 600) + 240;

  // window-level move/up cho kéo clip & trim (dùng ref để không re-bind)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      // Q6: pinch-zoom lanes chạy trước, độc lập với kéo clip.
      if (lanePinch.current) {
        const p = lanePointers.current.get(e.pointerId);
        if (p) {
          p.x = e.clientX;
          p.y = e.clientY;
        }
        if (lanePointers.current.size >= 2) {
          const [a, b] = [...lanePointers.current.values()];
          const st = useStore.getState();
          st.setZoom(
            pinchZoom(lanePinch.current.startDist, pinchDistance(a.x, a.y, b.x, b.y), lanePinch.current.startZoom),
          );
        }
        return;
      }
      // R5: kéo layer trên hàng FX — action riêng, đích tuyệt đối từ
      // snapshot lúc bắt đầu kéo; bước kéo không hợp lệ (đè layer khác)
      // thì store trả false và bỏ qua, không sửa nửa vời.
      const fx = fxDragRef.current;
      if (fx) {
        const st = useStore.getState();
        const dxSec = (e.clientX - fx.startClientX) / st.pxPerSec;
        if (fx.mode === "fxMove") {
          st.moveAdjustmentLayer(fx.trackId, fx.clipId, fx.origStart + dxSec);
        } else if (fx.edge === "right") {
          st.trimAdjustmentLayer(fx.trackId, fx.clipId, "right", fx.origStart + fx.origDuration + dxSec);
        } else {
          st.trimAdjustmentLayer(fx.trackId, fx.clipId, "left", fx.origStart + dxSec);
        }
        return;
      }
      const drag = dragRef.current;
      if (!drag || drag.mode === "scrub") return;
      // Q2 Phase 8: đọc state TƯƠI — `st` ở cuối component là snapshot lúc
      // render đầu (spec rỗng, project mẫu load async sau), nên lookup
      // track/clip trong onMove cũ luôn fail và mọi lần kéo clip đều bị
      // drop lặng lẽ. Các handler window-level khác đã dùng getState().
      const st = useStore.getState();
      const pps = st.pxPerSec;
      const dxSec = (e.clientX - drag.startClientX) / pps;
      // Đợt 242 P1 — drill-in: kéo trong timeline con (1 clip HOẶC CẢ
      // NHÓM đã chọn) qua moveNestedDeepInnerClipsBy — giữ offset tương
      // đối như kéo nhóm tầng ngoài; dx snap theo clip chính rồi áp cùng
      // delta cho cả nhóm; patch lỗi (đè clip khác, vượt ngoài nested,
      // co nguồn cha) thì cả nhóm đứng yên (nguyên tử, store trả
      // ok:false, không đổi spec).
      const dv = resolveDrillView(st.spec, st.drillPath);
      if (dv) {
        const fps = st.spec.meta.fps;
        if (drag.mode === "move") {
          const primary = drag.items[0];
          if (!primary) return;
          const track = dv.tracks.find((t) => t.id === primary.trackId);
          const clip = track?.clips.find((c) => c.id === primary.clipId);
          if (!track || !clip) return;
          const newStart = Math.max(0, snapToFrame(primary.origStart + dxSec, fps));
          const dx = newStart - primary.origStart;
          if (dx === 0) return;
          st.moveNestedDeepInnerClipsBy(dv.hostTrackId, dv.topId, dv.chainIds, drag.items, dx);
        } else {
          const track = dv.tracks.find((t) => t.id === drag.trackId);
          const clip = track?.clips.find((c) => c.id === drag.clipId);
          if (!track || !clip) return;
          if (drag.edge === "right") {
            const newDuration = Math.max(0.2, snapToFrame(drag.origDuration + dxSec, fps));
            st.updateNestedDeepInnerClip(dv.hostTrackId, dv.topId, dv.chainIds, track.id, clip.id, { duration: newDuration });
          } else {
            const newStart = Math.max(0, snapToFrame(drag.origStart + dxSec, fps));
            const newDuration = Math.max(0.2, drag.origStart + drag.origDuration - newStart);
            st.updateNestedDeepInnerClip(dv.hostTrackId, dv.topId, dv.chainIds, track.id, clip.id, { start: newStart, duration: newDuration });
          }
        }
        return;
      }
      if (drag.mode === "move") {
        // R1-052: di chuyển cả nhóm — clip được kéo giữ snap mép, cả nhóm dịch cùng delta
        const primary = drag.items[0];
        if (!primary) return;
        const track = st.spec.tracks.find((t) => t.id === primary.trackId);
        const clip = track?.clips.find((c) => c.id === primary.clipId);
        if (!track || !clip) return;
        const snapped = snapTime(primary.origStart + dxSec, clip.duration, track, clip.id, st.playhead, pps);
        st.moveSelectionBy(drag.items, snapped - primary.origStart);
      } else {
        // Phase 9 fix (bug R6 tìm ra): trimClip áp delta lên giá trị HIỆN
        // TẠI, nên truyền dxSec tuyệt đối từ điểm bắt đầu kéo sẽ cộng dồn
        // N lần (kéo 12 bước nhỏ → clip kẹp về min 0.2s). Sửa bằng cách
        // tính delta từ đích tuyệt đối (snapshot lúc bắt đầu kéo) trừ giá
        // trị hiện tại — trimClip giữ nguyên contract, snap theo frame
        // vẫn tích lũy đúng vì nó luôn áp lên đích tuyệt đối.
        const track = st.spec.tracks.find((t) => t.id === drag.trackId);
        const clip = track?.clips.find((c) => c.id === drag.clipId);
        if (!track || !clip) return;
        const delta =
          drag.edge === "right"
            ? drag.origDuration + dxSec - clip.duration
            : drag.origStart + dxSec - clip.start;
        st.trimClip(drag.trackId, drag.clipId, drag.edge, delta);
      }
    };
    const onUp = (e: PointerEvent) => {
      lanePointers.current.delete(e.pointerId);
      if (lanePointers.current.size < 2) lanePinch.current = null;
      // R1-051: kết thúc gộp history — cả lần kéo thành 1 bước undo duy nhất
      // (gọi thừa khi không có group cũng an toàn: không push nếu không đổi).
      useStore.getState().endHistoryGroup();
      dragRef.current = null;
      fxDragRef.current = null;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const beginBodyDrag = (e: React.PointerEvent, track: Track, clip: Clip) => {
    if (track.locked) return; // R1-054: track khóa không kéo được (store cũng chặn)
    const st = useStore.getState();
    const sel = { trackId: track.id, clipId: clip.id };
    if (e.shiftKey) {
      st.addToSelection(sel); // R1-052: Shift+click thêm vào vùng chọn
      return;
    }
    if (e.ctrlKey || e.metaKey) {
      st.toggleSelect(sel); // R1-052: Ctrl/Cmd+click bật/tắt từng clip
      return;
    }
    // Click thường: nếu clip chưa trong vùng chọn thì chọn riêng nó;
    // nếu đã trong vùng chọn nhiều thì giữ nguyên nhóm để kéo cả nhóm.
    if (!st.selection.some((s) => s.trackId === track.id && s.clipId === clip.id)) {
      st.select(sel);
    }
    const st0 = useStore.getState();
    // Đợt 241 P1 — drill: clip đang chọn nằm trên track CON (viewTracks),
    // không phải spec.tracks; lookup sai thì origStart = 0 và kéo lệch.
    const dv0 = resolveDrillView(st0.spec, st0.drillPath);
    const viewTracks0 = dv0 ? dv0.tracks : st0.spec.tracks;
    const items: MoveItem[] = useStore.getState().selection.map((s) => {
      const t = viewTracks0.find((tr) => tr.id === s.trackId);
      const c = t?.clips.find((cl) => cl.id === s.clipId);
      return { trackId: s.trackId, clipId: s.clipId, origStart: c ? c.start : 0 };
    });
    dragRef.current = {
      mode: "move",
      items,
      startClientX: e.clientX,
    };
    // R1-051: gộp mọi bước di chuyển trong lần kéo thành 1 entry
    useStore.getState().beginHistoryGroup(
      items.length > 1 ? i18nT("timeline.histMoveN", { n: String(items.length) }) : i18nT("timeline.histMove"),
    );
  };

  const beginEdgeDrag = (
    e: React.PointerEvent,
    track: Track,
    clip: Clip,
    edge: "left" | "right",
  ) => {
    if (track.locked) return; // R1-054: track khóa không trim được (store cũng chặn)
    useStore.getState().select({ trackId: track.id, clipId: clip.id });
    dragRef.current = { mode: "trim", trackId: track.id, clipId: clip.id, edge, startClientX: e.clientX, origStart: clip.start, origDuration: clip.duration };
    // R1-051: gộp mọi bước trim trong lần kéo thành 1 entry
    useStore.getState().beginHistoryGroup(i18nT("timeline.histTrim"));
  };

  /**
   * R5: kéo layer trên hàng FX. Shift/Ctrl chỉ đổi selection (giống clip
   * thường); click thường chọn riêng layer rồi bắt đầu kéo. Track host
   * khóa thì không kéo (store cũng chặn).
   */
  const beginFxBodyDrag = (
    e: React.PointerEvent,
    trackId: string,
    clip: { id: string; start: number; duration: number },
    hostLocked: boolean,
  ) => {
    if (hostLocked) return;
    const st = useStore.getState();
    const sel = { trackId, clipId: clip.id };
    if (e.shiftKey) {
      st.addToSelection(sel);
      return;
    }
    if (e.ctrlKey || e.metaKey) {
      st.toggleSelect(sel);
      return;
    }
    if (!st.selection.some((s) => s.trackId === trackId && s.clipId === clip.id)) {
      st.select(sel);
    }
    fxDragRef.current = { mode: "fxMove", trackId, clipId: clip.id, startClientX: e.clientX, origStart: clip.start, origDuration: clip.duration };
    st.beginHistoryGroup(i18nT("timeline.fxMove"));
  };

  /** R5: kéo mép trái/phải của layer trên hàng FX để trim. */
  const beginFxEdgeDrag = (
    e: React.PointerEvent,
    trackId: string,
    clip: { id: string; start: number; duration: number },
    edge: "left" | "right",
    hostLocked: boolean,
  ) => {
    if (hostLocked) return;
    useStore.getState().select({ trackId, clipId: clip.id });
    fxDragRef.current = { mode: "fxTrim", trackId, clipId: clip.id, edge, startClientX: e.clientX, origStart: clip.start, origDuration: clip.duration };
    useStore.getState().beginHistoryGroup(i18nT("timeline.fxTrim"));
  };

  /**
   * Box select (R1-052): kéo trên vùng trống của timeline để chọn nhiều clip.
   * Click thường (không kéo) vẫn bỏ chọn như cũ.
   */
  const beginBoxSelect = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest(".tl-clip")) return; // clip tự xử lý
    const el = lanesRef.current;
    if (!el) return;
    // Q6: ngón thứ 2 trên vùng trống → huỷ box select, chuyển sang pinch-zoom.
    lanePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (lanePointers.current.size === 2 && !dragRef.current) {
      boxStartRef.current = null;
      setBox(null);
      const [a, b] = [...lanePointers.current.values()];
      lanePinch.current = {
        startDist: pinchDistance(a.x, a.y, b.x, b.y),
        startZoom: useStore.getState().pxPerSec,
      };
      return;
    }
    if (lanePointers.current.size > 2) return;
    const rect = el.getBoundingClientRect();
    boxStartRef.current = {
      x0: e.clientX - rect.left,
      y0: e.clientY - rect.top,
      active: false,
    };
    const move = (ev: PointerEvent) => {
      const b = boxStartRef.current;
      if (!b) return;
      const r = el.getBoundingClientRect();
      const x1 = ev.clientX - r.left;
      const y1 = ev.clientY - r.top;
      if (!b.active && Math.hypot(x1 - b.x0, y1 - b.y0) > 5) b.active = true;
      if (b.active) setBox({ x0: b.x0, y0: b.y0, x1, y1 });
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      lanePointers.current.delete(ev.pointerId);
      const b = boxStartRef.current;
      boxStartRef.current = null;
      setBox(null);
      if (!b) return;
      if (b.active) {
        const r = el.getBoundingClientRect();
        const x1 = ev.clientX - r.left;
        const y1 = ev.clientY - r.top;
        const bx0 = Math.min(b.x0, x1);
        const bx1 = Math.max(b.x0, x1);
        const by0 = Math.min(b.y0, y1);
        const by1 = Math.max(b.y0, y1);
        const items: Selection[] = [];
        // R5: box-select cũng bắt layer trên hàng FX (.tl-adj-clip có
        // data-track-id/data-clip-id như .tl-clip). FX không dùng class
        // .tl-clip để tránh style/hover của clip thường.
        el.querySelectorAll(".tl-clip, .tl-adj-clip").forEach((n) => {
          const cr = (n as HTMLElement).getBoundingClientRect();
          const nx0 = cr.left - r.left;
          const nx1 = cr.right - r.left;
          const ny0 = cr.top - r.top;
          const ny1 = cr.bottom - r.top;
          if (nx0 < bx1 && nx1 > bx0 && ny0 < by1 && ny1 > by0) {
            const he = n as HTMLElement;
            const trackId = he.dataset.trackId;
            const clipId = he.dataset.clipId;
            if (trackId && clipId) items.push({ trackId, clipId });
          }
        });
        useStore.getState().selectMany(items);
      } else {
        useStore.getState().select(null); // click thường trên vùng trống -> bỏ chọn
      }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const st = useStore.getState();

  return (
    <section className="timeline" data-tour="timeline">
      <div className="tl-toolbar">
        <div className="tl-add-track">
          <span className="tl-toolbar-label">{i18nT("timeline.toolbarTrack")}</span>
          <button onClick={() => st.addTrack("video")} title={i18nT("timeline.addVideo")}>＋ <Clapperboard size={13} aria-hidden="true" /></button>
          <button onClick={() => st.addTrack("audio")} title={i18nT("timeline.addAudio")}>＋ <Music size={13} aria-hidden="true" /></button>
          <button onClick={() => st.addTrack("text")} title={i18nT("timeline.addText")}>＋ <Type size={13} aria-hidden="true" /></button>
        </div>
        {/* Phase 9: thêm marker tại playhead (phím tắt M — xem App.tsx). */}
        <div className="tl-markers">
          <button
            onClick={() => {
              const m = st.addMarkerAtPlayhead(
                i18nT("timeline.markerDefault", { n: String(markers.length + 1) }),
              );
              if (m) setSelectedMarkerId(m.id);
            }}
            title={i18nT("timeline.markerAddTitle")}
          >
            {i18nT("timeline.markerAdd")}
          </button>
        </div>
        {/* Phase 9 N4: mở panel nested clip / adjustment layer. */}
        <div className="tl-nested">
          <button
            className={nestedOpen ? "active" : ""}
            onClick={() => setNestedOpen((v) => !v)}
            title={i18nT("timeline.nestedButton")}
          >
            {i18nT("timeline.nestedShort")}
          </button>
          <button
            className={adjOpen ? "active" : ""}
            onClick={() => setAdjOpen((v) => !v)}
            title={i18nT("timeline.adjustmentButton")}
          >
            {i18nT("timeline.adjustmentShort")}
          </button>
        </div>
        <div className="tl-ripple">
          <button
            className={rippleMode ? "active" : ""}
            onClick={() => st.toggleRipple()}
            title={rippleMode ? i18nT("timeline.rippleOn") : i18nT("timeline.rippleOff")}
          >
            {i18nT("timeline.ripple")}
          </button>
        </div>
        <div className="tl-zoom">
          <button onClick={() => st.setZoom(pxPerSec / 1.4)} title={i18nT("timeline.zoomOut")}>−</button>
          <input
            type="range"
            min={8}
            max={240}
            value={pxPerSec}
            onChange={(e) => st.setZoom(Number(e.target.value))}
            title={i18nT("timeline.zoomTitle")}
          />
          <button onClick={() => st.setZoom(pxPerSec * 1.4)} title={i18nT("timeline.zoomIn")}>＋</button>
        </div>
        {/* R1-055: readout timecode của playhead */}
        <div className="tl-timecode" title={i18nT("timeline.timecodeTitle")}>
          {formatTimecode(playhead, spec.meta.fps)}
        </div>
        <div className="tl-hint">{i18nT("timeline.hint")}</div>
      </div>

      {selectedMarker && (
        <MarkerEditor
          key={selectedMarker.id}
          marker={selectedMarker}
          onClose={() => setSelectedMarkerId(null)}
        />
      )}

      {nestedOpen && <NestedClipPanel onClose={() => setNestedOpen(false)} />}
      {adjOpen && <AdjustmentLayerPanel onClose={() => setAdjOpen(false)} />}

      {/* Đợt 241 P1 — breadcrumb drill-in: Timeline = tầng ngoài; mỗi cấp
          là 1 nút về đúng cấp đó; × = thoát 1 cấp. Đợt 242 P1 — toàn bộ
          chuỗi qua i18n (nested.breadcrumb*); kéo nhóm đã BẬT khi drill. */}
      {drillView && (
        <div className="tl-drill-bar" role="navigation" aria-label={i18nT("nested.breadcrumbAria")}>
          {drillView.labels.map((label, i) => (
            <span key={i}>
              {i > 0 && <span className="tl-drill-sep">›</span>}
              {i === drillView.labels.length - 1 ? (
                <span className="tl-drill-current">{label}</span>
              ) : (
                <button
                  className="tl-drill-crumb"
                  onClick={() => useStore.getState().drillToLevel(i)}
                >
                  {label}
                </button>
              )}
            </span>
          ))}
          <button
            className="tl-drill-exit"
            title={i18nT("nested.breadcrumbExitTitle")}
            onClick={() => useStore.getState().exitDrill()}
          >
            {i18nT("nested.breadcrumbExit")}
          </button>
          <span className="tl-drill-hint">{i18nT("nested.breadcrumbHint")}</span>
        </div>
      )}

      {/* Giai đoạn 1: hàng toolbar chỉnh sửa 40px ngay trên ruler. */}
      <TimelineToolbar
        onAddMarker={() => {
          const m = st.addMarkerAtPlayhead(
            i18nT("timeline.markerDefault", { n: String(markers.length + 1) }),
          );
          if (m) setSelectedMarkerId(m.id);
        }}
      />

      <div className="tl-body">
        <div className="tl-gutter">
          <div className="tl-gutter-head">{i18nT("timeline.gutterTrack")}</div>
          {/* Phase 9 N4: ô gutter tương ứng hàng FX để các lane không lệch hàng. */}
          {adjLayers.length > 0 && !drillView && (
            <div className="tl-track-head tl-adj-head" style={{ height: 34 }}>{i18nT("timeline.fxGutter")}</div>
          )}
          {viewTracks.map((t) => (
            <div key={t.id} className={`tl-track-head tl-head-${t.kind}${t.locked ? " is-locked" : ""}${t.hidden ? " is-hidden" : ""}`} style={{ height: LANE_H[t.kind] }}>
              <span className="tl-track-icon"><TrackKindIcon kind={t.kind} /></span>
              <span className="tl-track-label">{t.label ?? t.kind}</span>
              <TrackFlags track={t} />
              {/* Đợt 241 P1 — drill: ẩn nút xóa track (xóa track con từ đây
                  sẽ xóa nhầm cấu trúc nested; xóa track con qua panel). */}
              {!drillView && (
                <button
                  className="tl-track-del"
                  title={i18nT("timeline.deleteTrack")}
                  onClick={() => st.removeTrack(t.id)}
                >
                  ×
                </button>
              )}
            </div>
          ))}
          {viewTracks.length === 0 && (
            <div className="tl-empty-gutter">{i18nT("timeline.noTracks")}</div>
          )}
        </div>

        <div className="tl-scroll">
          <Ruler
            width={width}
            pxPerSec={pxPerSec}
            markers={drillView ? [] : markers}
            selectedMarkerId={selectedMarkerId}
            onSelectMarker={setSelectedMarkerId}
            playheadOverride={drillView ? displayPlayhead : null}
            onScrubTime={drillView ? (t) => useStore.getState().setPlayhead(drillChildToOuter(drillView, t)) : null}
          />
          <div
            ref={lanesRef}
            className="tl-lanes"
            style={{ width }}
            onPointerDown={beginBoxSelect}
          >
            {box && (
              <div
                className="tl-boxselect"
                style={{
                  left: Math.min(box.x0, box.x1),
                  top: Math.min(box.y0, box.y1),
                  width: Math.abs(box.x1 - box.x0),
                  height: Math.abs(box.y1 - box.y0),
                }}
              />
            )}
            {/* Phase 9 N4 + R5: hàng FX riêng phía trên các track — chỉ vẽ
                adjustment layer; R5: chọn (click/Shift/Ctrl), kéo dời,
                trim 2 mép, box-select (xem beginBoxSelect).
                Đợt 241 P1 — drill: ẩn hàng FX (layer chuẩn thuộc tầng ngoài). */}
            {adjLayers.length > 0 && !drillView && (
              <div className="tl-lane tl-adj-lane" style={{ height: 34 }}>
                {adjLayers.map(({ trackId, clip }) => {
                  const hostLocked = spec.tracks.find((t) => t.id === trackId)?.locked ?? false;
                  return (
                    <div
                      key={clip.id}
                      className={`tl-adj-clip${selection.some((s) => s.trackId === trackId && s.clipId === clip.id) ? " selected" : ""}`}
                      data-track-id={trackId}
                      data-clip-id={clip.id}
                      style={{ left: clip.start * pxPerSec, width: Math.max(8, clip.duration * pxPerSec) }}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        beginFxBodyDrag(e, trackId, clip, hostLocked);
                      }}
                      title={i18nT("timeline.fxTitle", {
                        filter: clip.filterType,
                        from: fmtTime(clip.start),
                        to: fmtTime(clip.start + clip.duration),
                      })}
                    >
                      <div
                        className="fx-handle left"
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          beginFxEdgeDrag(e, trackId, clip, "left", hostLocked);
                        }}
                      />
                      🎛 {clip.filterType} · {Math.round(clip.intensity * 100)}%
                      <div
                        className="fx-handle right"
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          beginFxEdgeDrag(e, trackId, clip, "right", hostLocked);
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            )}
            {viewTracks.map((track) => (
              <div
                key={track.id}
                className={`tl-lane lane-${track.kind}${track.locked ? " is-locked" : ""}`}
                style={{ height: LANE_H[track.kind] }}
                onDragOver={(e) => {
                  // Đợt 241 P1 — drill: tắt thả media vào timeline con
                  // (media mới chỉ thêm ở tầng ngoài; tránh ghi nhầm track con).
                  if (drillView) return;
                  // K5: vạch chỉ vị trí clip sẽ rơi xuống khi thả.
                  e.preventDefault();
                  const rect = e.currentTarget.getBoundingClientRect();
                  const at = clamp((e.clientX - rect.left) / pxPerSec, 0, 3600);
                  setDropAt({ trackId: track.id, at });
                }}
                onDragLeave={() => setDropAt(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDropAt(null);
                  if (drillView) return;
                  const mediaId = e.dataTransfer.getData("text/media-id");
                  if (!mediaId) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const at = clamp((e.clientX - rect.left) / pxPerSec, 0, 3600);
                  // K5: báo lý do thay vì im lặng bỏ qua (luật mirror store).
                  const item = useStore.getState().media.find((m) => m.id === mediaId);
                  if (item) {
                    const check = validateDrop(track, item, at, spec.meta.fps);
                    if (!check.ok) {
                      pushToast(check.reason, "error");
                      return;
                    }
                  }
                  useStore.getState().addMediaToTrack(mediaId, track.id, at);
                }}
              >
                {dropAt && dropAt.trackId === track.id && (
                  <div
                    className="tl-drop-line"
                    style={{ left: dropAt.at * pxPerSec }}
                    aria-hidden="true"
                  />
                )}
                {track.clips.filter((c) => !isAdjustmentLayer(c)).map((clip) => (
                  <ClipView
                    key={clip.id}
                    clip={clip}
                    trackId={track.id}
                    pxPerSec={pxPerSec}
                    selected={selection.some((s) => s.trackId === track.id && s.clipId === clip.id)}
                    onPointerDownBody={(e) => beginBodyDrag(e, track, clip)}
                    onPointerDownEdge={(e, c, edge) => beginEdgeDrag(e, track, c, edge)}
                    onDoubleClick={(c) => {
                      // Đợt 241 P1 — double-click nested clip để drill-in.
                      if (asNestedClip(c)) useStore.getState().enterDrill(track.id, c.id);
                    }}
                  />
                ))}
                {track.clips.length === 0 && (
                  <div className="tl-lane-empty">{i18nT("timeline.laneEmpty")}</div>
                )}
              </div>
            ))}
            {viewTracks.length === 0 && (
              <div className="tl-no-tracks">
                {i18nT("timeline.noTracksHint1")} <b>＋ <Clapperboard size={12} aria-hidden="true" /></b> {i18nT("timeline.noTracksHint2")}
              </div>
            )}
            <div className="tl-playhead-line" style={{ left: displayPlayhead * pxPerSec }} />
          </div>
        </div>
      </div>
    </section>
  );
}
