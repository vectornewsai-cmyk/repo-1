/**
 * Panel thuộc tính bên phải:
 * - chọn clip chữ -> sửa nội dung, cỡ, màu, vị trí, hiệu ứng
 * - chọn clip video/audio -> opacity/volume/fade/transition, thời gian
 * - không chọn gì -> thông tin dự án + phím tắt
 *
 * Giai đoạn 1 (redesign): panel clip đơn chia 6 tab (Video / Audio / Speed /
 * Animation / Adjust / AI), nhóm lại các section ĐÃ CÓ — không viết lại logic
 * section nào. Tab đang chọn lưu localStorage `vcut-inspector-tab` (worker
 * layout cũng ghi key này khi chuyển workspace; Inspector đọc lại key khi
 * mount, khi key đổi (storage event + poll 1s) và khi đổi clip).
 * Mặc định theo loại clip: video → Video, audio → Audio, text → Animation,
 * chưa chọn → Video.
 */
import { useEffect, useState, type ReactNode } from "react";
import { useStore } from "./store";
import { t, useLang } from "./i18n";
import { fmtTime } from "./lib";
import { TransitionPanel } from "./components/transitions";
import { SpeedPanel } from "./components/speed";
import { KeyframePanel } from "./components/keyframes";
import { ChromaPanel } from "./components/chroma";
import { BgRemovePanel } from "./components/BgRemovePanel";
import { TextAnimPicker } from "./components/textfx";
import { TtsButton } from "./components/TtsButton";
import { LutPicker, ColorAdjustPanel } from "./components/lut";
import { EffectPanel } from "./components/effects";
import { StickerPanel } from "./components/sticker";
import { AudioFxPanel } from "./components/audiofx";
import { SceneModal } from "./components/SceneModal";
import { BeatSyncModal } from "./components/BeatSyncModal";
import { TrackPanel } from "./components/sticker/TrackPanel";
import { MaskPanel } from "./components/mask";
import { EnhancePanel } from "./components/enhance";
import { MotionPanel } from "./components/motion";
import { FontPicker } from "./components/FontPicker";
import { MixerPanel } from "./components/MixerPanel";
import { CHROMA_DEFAULTS } from "../../../packages/video-spec/src/chroma";
import { MASK_DEFAULTS } from "../../../packages/video-spec/src/mask";
import { EFFECT_META } from "../../../packages/video-spec/src/effects";
import type { ColorAdjust } from "../../../packages/video-spec/src/color";
import type { LutId, UserLutId } from "../../../packages/video-spec/src/lut";

/** Nhãn pan: -100..-1 → "L<n>", 0 → "C", +1..+100 → "R<n>". */
function panLabel100(pan100: number): string {
  if (pan100 > 0) return `R${pan100}`;
  if (pan100 < 0) return `L${-pan100}`;
  return "C";
}

function NumField({
  label,
  value,
  step = 0.1,
  min = 0,
  onChange,
}: {
  label: string;
  value: number;
  step?: number;
  min?: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type="number"
        step={step}
        min={min}
        value={Number(value.toFixed(2))}
        onChange={(e) => {
          const v = Number(e.target.value);
          if (Number.isFinite(v)) onChange(v);
        }}
      />
    </label>
  );
}

/**
 * K5: nhóm điều khiển thành section gập/mở được — panel clip video trước
 * đây là một cuộn dài 10+ nhóm khó quét mắt. Mặc định mở hết (không giấu
 * tính năng), user gập nhóm ít dùng để tập trung.
 *
 * Giai đoạn 1: thêm 2 điều khiển tùy chọn ở header (không đổi logic section):
 * - `bypass`: checkbox "Bỏ qua" — nối vào setter đã có của effect đó
 *   (bật lại = ghi giá trị mặc định đã có trong code, vd CHROMA_DEFAULTS /
 *   MASK_DEFAULTS). Chỉ truyền bypass khi effect có trạng thái bật/tắt thật;
 *   section chỉ là hành động (Scene/Beat/BgRemove) hoặc slider thuần
 *   (Opacity/Volume/Fade) thì không có bypass — xem báo cáo worker.
 * - `onReset`: nút reset nhỏ — gọi setter về mặc định đã có trong code.
 */
function Section({
  title,
  children,
  defaultOpen = true,
  bypass,
  onReset,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  bypass?: { checked: boolean; onChange: (next: boolean) => void };
  onReset?: () => void;
}) {
  useLang();
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="ins-section">
      <div className="ins-sec-head-row">
        <button
          type="button"
          className="section-head"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden="true">{open ? "▾" : "▸"}</span> {title}
        </button>
        {onReset && (
          <button
            type="button"
            className="ins-reset-btn"
            title={t("inspector.resetTitle")}
            onClick={onReset}
          >
            {t("inspector.reset")}
          </button>
        )}
        {bypass && (
          <label className="ins-bypass" title={t("inspector.bypassTitle")}>
            <input
              type="checkbox"
              checked={bypass.checked}
              onChange={(e) => bypass.onChange(e.target.checked)}
            />
            {t("inspector.bypass")}
          </label>
        )}
      </div>
      {open && <div className="section-body">{children}</div>}
    </div>
  );
}

function ProjectInfo() {
  useLang();
  const spec = useStore((s) => s.spec);
  const st = useStore.getState();
  const clips = spec.tracks.reduce((n, t) => n + t.clips.length, 0);
  return (
    <div className="inspector" data-tour="inspector">
      <div className="panel-head">{t("inspector.projectTitle")}</div>
      <div className="info-rows">
        <div><span>{t("inspector.size")}</span><b>{spec.meta.width} × {spec.meta.height}</b></div>
        <div><span>FPS</span><b>{spec.meta.fps}</b></div>
        <div><span>{t("inspector.duration")}</span><b>{fmtTime(st.duration())}</b></div>
        <div><span>{t("inspector.track")}</span><b>{spec.tracks.length}</b></div>
        <div><span>{t("inspector.clip")}</span><b>{clips}</b></div>
      </div>
      <div className="panel-head" style={{ marginTop: 16 }}>{t("inspector.shortcutsTitle")}</div>
      <ul className="shortcuts">
        <li><kbd>Space</kbd> / <kbd>K</kbd> {t("inspector.scPlayPause")}</li>
        <li><kbd>S</kbd> {t("inspector.scSplit")}</li>
        <li><kbd>Delete</kbd> {t("inspector.scDelete")}</li>
        <li><kbd>J</kbd> / <kbd>L</kbd> {t("inspector.scShuttle")}</li>
        <li><kbd>←</kbd> / <kbd>→</kbd> {t("inspector.scFrame")}</li>
        <li><kbd>Home</kbd> / <kbd>End</kbd> {t("inspector.scHomeEnd")}</li>
        <li><kbd>F</kbd> {t("inspector.scFullscreen")}</li>
        <li><kbd>Shift</kbd>+click {t("inspector.scShiftClick")}</li>
        <li><kbd>Ctrl</kbd>+click {t("inspector.scCtrlClick")}</li>
        <li>{t("inspector.scBoxSelect")}</li>
        <li><kbd>Ctrl</kbd>+<kbd>A</kbd> {t("inspector.scSelectAll")}</li>
        <li>{t("inspector.scTrim")}</li>
        <li>{t("inspector.scDragText")}</li>
      </ul>
      <div className="panel-head" style={{ marginTop: 16 }}>{t("inspector.stickerHead")}</div>
      <StickerPanel />
      {/* Đợt 212 P2: Mixer per-track (volume/pan/mute/solo + meter từng track). */}
      <Section title={t("inspector.secMixer")}>
        <MixerPanel />
      </Section>
      <p className="tips">
        {t("inspector.selectTip")}
      </p>
    </div>
  );
}

/** Panel khi chọn nhiều clip (R1-052): đếm theo loại + thao tác hàng loạt. */
function MultiSelectInfo() {
  useLang();
  const selection = useStore((s) => s.selection);
  const spec = useStore((s) => s.spec);
  const undoDepth = useStore((s) => s.undoDepth);
  const undoLabel = useStore((s) => s.undoLabel);
  const st = useStore.getState();

  const kindCount = new Map<string, number>();
  for (const s of selection) {
    const track = spec.tracks.find((t) => t.id === s.trackId);
    const clip = track?.clips.find((c) => c.id === s.clipId);
    if (clip) kindCount.set(clip.kind, (kindCount.get(clip.kind) ?? 0) + 1);
  }
  const kindLabel: Record<string, string> = {
    video: t("inspector.kindVideo"), audio: t("inspector.kindAudio"), text: t("inspector.kindText"),
    sticker: t("inspector.kindSticker"), image: t("inspector.kindImage"),
  };

  return (
    <div className="inspector" data-tour="inspector">
      <div className="panel-head">{t("inspector.selectedHead", { n: String(selection.length) })}</div>
      <div className="info-rows">
        {[...kindCount.entries()].map(([k, n]) => (
          <div key={k}><span>{kindLabel[k] ?? k}</span><b>{n}</b></div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
        <button onClick={() => st.deleteSelection()} title={t("inspector.deleteAllTitle")}>
          {t("inspector.deleteN", { n: String(selection.length) })}
        </button>
        {undoDepth > 0 && (
          <button
            onClick={() => st.undo()}
            title={undoLabel ? t("inspector.undoTitleWith", { label: undoLabel }) : t("inspector.undoTitle")}
          >
            {undoLabel ? t("inspector.undoBtnWith", { label: undoLabel }) : t("inspector.undoBtn")}
          </button>
        )}
        <button onClick={() => st.clearSelection()}>
          {t("inspector.deselect")}
        </button>
      </div>
      <p className="tips">
        {t("inspector.multiTip1")}
        {t("inspector.multiTip2")}
      </p>
    </div>
  );
}

/* --- 6 tab inspector (Giai đoạn 1) --- */

type InspectorTab = "video" | "audio" | "speed" | "animation" | "adjust" | "ai";
const INSPECTOR_TAB_KEY = "vcut-inspector-tab";
const INSPECTOR_TABS: InspectorTab[] = ["video", "audio", "speed", "animation", "adjust", "ai"];

/** Tab mặc định theo loại clip đang chọn (video → Video, audio → Audio, text → Animation). */
function defaultTabForKind(kind: string | undefined): InspectorTab {
  if (kind === "audio") return "audio";
  if (kind === "text") return "animation";
  return "video";
}

/** Tab có nội dung thật cho từng loại clip; tab ngoài danh sách này thì tự
 *  chuyển về tab mặc định khi đổi clip (tránh tab trống). */
function validTabsForKind(kind: string | undefined): InspectorTab[] {
  switch (kind) {
    case "audio": return ["audio"];
    case "text": return ["animation", "ai"];
    case "image": return ["video"];
    case "sticker": return ["video", "animation"];
    default: return INSPECTOR_TABS; // video + nested (fallback: hiện ghi chú)
  }
}

function readStoredTab(): InspectorTab | null {
  try {
    const v = localStorage.getItem(INSPECTOR_TAB_KEY);
    return (INSPECTOR_TABS as string[]).includes(v ?? "") ? (v as InspectorTab) : null;
  } catch {
    return null;
  }
}

/**
 * Essential Sound (§2.11): tag UI-only (không ghi vào spec, không thêm logic
 * audio) để LỌC section ĐÃ CÓ trong tab Audio. Chưa chọn tag → hiện đủ như cũ.
 * Ánh xạ: Thoại → AudioFx; Nhạc → Mixer + Beat; SFX → AudioFx; Ambience →
 * Mixer. Âm lượng clip + Fade là chung nên luôn hiện.
 */
type SoundTag = "all" | "dialogue" | "music" | "sfx" | "ambience";
const SOUND_TAGS: SoundTag[] = ["all", "dialogue", "music", "sfx", "ambience"];

export function Inspector() {
  useLang();
  const selection = useStore((s) => s.selection);
  const spec = useStore((s) => s.spec);
  const st = useStore.getState();
  const [sceneOpen, setSceneOpen] = useState(false);
  const [beatOpen, setBeatOpen] = useState(false);
  const [tab, setTabState] = useState<InspectorTab>(() => readStoredTab() ?? "video");
  const [soundTag, setSoundTag] = useState<SoundTag>("all");

  // Clip chính (tính trước early-return để effect đổi tab theo loại clip).
  const primarySel = selection[0] ?? null;
  const primaryTrack = primarySel
    ? spec.tracks.find((tr) => tr.id === primarySel.trackId)
    : undefined;
  const primaryClip = primaryTrack?.clips.find((c) => c.id === primarySel?.clipId);
  const primaryKind = primaryClip?.kind;
  const primaryClipId = primaryClip?.id;

  const setTab = (next: InspectorTab) => {
    setTabState(next);
    try {
      localStorage.setItem(INSPECTOR_TAB_KEY, next);
    } catch {
      /* localStorage không khả dụng — giữ tab trong phiên */
    }
  };

  // Đổi clip → tag Essential Sound về "Tất cả"; tab không còn nội dung cho
  // loại clip mới thì về tab mặc định của loại đó.
  useEffect(() => {
    if (!primaryClipId) return;
    setSoundTag("all");
    if (!validTabsForKind(primaryKind).includes(tab)) {
      setTab(defaultTabForKind(primaryKind));
    }
    // Chỉ chạy khi đổi clip (tab được đọc trong effect, không đưa vào deps
    // để tránh vòng lặp ghi key).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [primaryClipId]);

  // Worker layout ghi `vcut-inspector-tab` khi chuyển workspace (Color →
  // Adjust, Audio → Audio). `storage` event chỉ bắn ở tab trình duyệt khác,
  // còn cùng tab thì setItem không bắn event — nên poll nhẹ 1s để bắt kịp.
  useEffect(() => {
    const sync = () => {
      const stored = readStoredTab();
      if (stored) setTabState((cur) => (cur === stored ? cur : stored));
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === INSPECTOR_TAB_KEY) sync();
    };
    window.addEventListener("storage", onStorage);
    const id = window.setInterval(sync, 1000);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.clearInterval(id);
    };
  }, []);

  if (selection.length === 0) return <ProjectInfo />;
  if (selection.length > 1) return <MultiSelectInfo />;

  const primary = selection[0];
  const track = spec.tracks.find((t) => t.id === primary.trackId);
  const clip = track?.clips.find((c) => c.id === primary.clipId);
  if (!track || !clip) {
    // Phase 9 R57 N3 (dev-probe): nhánh tipGone của EnhancePanel là nhánh
    // chết qua UI thật — gate này chặn trước khi EnhancePanel render (đợt 56
    // M9 đo headed: ghost selection → ProjectInfo, không có tipGone trong
    // DOM). Để nhánh đo được mà không đổi hành vi sản phẩm, chỉ khi URL có
    // ?vcut-probe=enhance-tipgone thì render EnhancePanel trực tiếp tại đây;
    // EnhancePanel tự rơi vào nhánh !track || !clip → t("keyframe.tipGone").
    // Không có param → hành vi cũ (ProjectInfo). Param chỉ có tác dụng khi
    // selection trỏ clip không tồn tại; clip thật không bị ảnh hưởng.
    // Xem docs/PHASE9_ROUND57_N3_TIPGONE_LIMITS.md.
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("vcut-probe") === "enhance-tipgone"
    ) {
      return (
        <div className="inspector" data-tour="inspector" data-probe="enhance-tipgone">
          <EnhancePanel />
        </div>
      );
    }
    return <ProjectInfo />;
  }

  const patch = (p: Parameters<typeof st.patchClip>[2]) =>
    st.patchClip(track.id, clip.id, p);
  /** Patch field ngoài type hẹp của clip (chromaKey/mask/motion/enhance/
   *  audioEffects — gắn qua module augmentation, panel khác cũng cast vậy). */
  const patchAny = (p: Record<string, unknown>) =>
    st.patchClip(track.id, clip.id, p as Parameters<typeof st.patchClip>[2]);

  const showAudioSection = (which: "mixer" | "fx" | "beat" | "fade"): boolean => {
    if (soundTag === "all") return true;
    if (which === "fade") return true;
    if (soundTag === "dialogue") return which === "fx";
    if (soundTag === "music") return which === "mixer" || which === "beat";
    if (soundTag === "sfx") return which === "fx";
    return which === "mixer"; // ambience
  };

  /** LUT / Color dùng chung cho tab Adjust và mục "Đã áp dụng". */
  const setLut = (lut: LutId | UserLutId | undefined) => {
    if (clip.kind !== "video") return;
    const next = { ...(clip.filter ?? {}) };
    if (lut) next.lut = lut;
    else delete next.lut;
    patch({ filter: Object.keys(next).length > 0 ? next : undefined });
  };
  const setColor = (color: ColorAdjust | undefined) => {
    if (clip.kind !== "video") return;
    const next = { ...(clip.filter ?? {}) };
    if (color) next.color = color;
    else delete next.color;
    patch({ filter: Object.keys(next).length > 0 ? next : undefined });
  };

  /**
   * "Đã áp dụng (n)" — tính từ field ĐÃ CÓ trên clip (không bịa danh sách):
   * opacity, LUT, chỉnh màu, chroma, mask, enhance, motion, transition,
   * từng effect, audioFx. Mỗi mục có checkbox "Bỏ qua" nối vào setter đã có
   * của field đó (gỡ field). Chưa áp dụng gì → hiện ghi chú trống.
   * Đổi thứ tự: hoãn Giai đoạn 2 (cần kéo-thả, chưa có).
   */
  type AppliedItem = { id: string; label: string; clear: () => void };
  const buildAppliedItems = (): AppliedItem[] => {
    if (clip.kind !== "video") return [];
    const items: AppliedItem[] = [];
    const vc = clip as unknown as {
      chromaKey?: unknown;
      mask?: unknown;
      enhance?: unknown;
      motion?: unknown;
      audioEffects?: Record<string, unknown>;
      effects?: { type: string }[];
    };
    if ((clip.opacity ?? 1) < 1) {
      items.push({
        id: "opacity",
        label: t("inspector.opacity", { n: String(Math.round((clip.opacity ?? 1) * 100)) }),
        clear: () => patch({ opacity: 1 }),
      });
    }
    if (clip.filter?.lut) {
      items.push({ id: "lut", label: t("inspector.secLut"), clear: () => setLut(undefined) });
    }
    if (clip.filter?.color) {
      items.push({ id: "color", label: t("inspector.secColor"), clear: () => setColor(undefined) });
    }
    if (vc.chromaKey) {
      items.push({ id: "chroma", label: t("inspector.secChroma"), clear: () => patchAny({ chromaKey: undefined }) });
    }
    if (vc.mask) {
      items.push({ id: "mask", label: t("inspector.secMask"), clear: () => patchAny({ mask: undefined }) });
    }
    if (vc.enhance) {
      items.push({ id: "enhance", label: t("inspector.secEnhance"), clear: () => patchAny({ enhance: undefined }) });
    }
    if (vc.motion) {
      items.push({ id: "motion", label: t("inspector.secMotion"), clear: () => patchAny({ motion: undefined }) });
    }
    if (clip.transitionOut && clip.transitionOut.type !== "none") {
      items.push({
        id: "transition",
        label: t("inspector.secTransition"),
        clear: () => patch({ transitionOut: { type: "none" as never, duration: 0.5 } }),
      });
    }
    for (const e of vc.effects ?? []) {
      items.push({
        id: `effect:${e.type}`,
        label: `${t("inspector.secEffect")} · ${((EFFECT_META as Record<string, { label?: string }>)[e.type]?.label ?? e.type)}`,
        clear: () => {
          const rest = (vc.effects ?? []).filter((x) => x.type !== e.type);
          patchAny({ effects: rest.length > 0 ? rest : undefined });
        },
      });
    }
    if (vc.audioEffects && Object.keys(vc.audioEffects).length > 0) {
      items.push({ id: "audiofx", label: t("inspector.secAudioFxOrig"), clear: () => patchAny({ audioEffects: undefined }) });
    }
    return items;
  };
  const appliedItems = buildAppliedItems();

  const tabLabel: Record<InspectorTab, string> = {
    video: t("inspector.tabVideo"),
    audio: t("inspector.tabAudio"),
    speed: t("inspector.tabSpeed"),
    animation: t("inspector.tabAnimation"),
    adjust: t("inspector.tabAdjust"),
    ai: t("inspector.tabAI"),
  };
  const soundTagLabel: Record<SoundTag, string> = {
    all: t("inspector.soundAll"),
    dialogue: t("inspector.soundDialogue"),
    music: t("inspector.soundMusic"),
    sfx: t("inspector.soundSfx"),
    ambience: t("inspector.soundAmbience"),
  };

  // Trạng thái đã có trên clip — dùng cho checkbox bypass của từng section.
  const clipAny = clip as unknown as {
    chromaKey?: unknown;
    mask?: unknown;
    enhance?: unknown;
    motion?: { interpolation?: string; motionBlur?: unknown };
    audioEffects?: Record<string, unknown>;
  };
  const motionBypassed =
    !clipAny.motion ||
    (clipAny.motion.interpolation !== "minterpolate" && !clipAny.motion.motionBlur);

  const aiSoonItems = [
    t("inspector.aiDirector"),
    t("inspector.aiAvatar"),
    t("inspector.aiCreative"),
    t("inspector.aiQA"),
  ];

  return (
    <div className="inspector" data-tour="inspector">
      <div className="panel-head">
{clip.kind === "text" ? t("inspector.kindText") : clip.kind === "video" ? t("inspector.kindVideo") : clip.kind === "sticker" ? t("inspector.kindSticker") : clip.kind === "image" ? t("inspector.kindImage") : t("inspector.kindAudio")}
      </div>

      <div className="ins-tabs" role="tablist" aria-label={t("inspector.tabVideo")}>
        {INSPECTOR_TABS.map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={`ins-tab${tab === id ? " active" : ""}${id === "ai" ? " ins-tab-ai" : ""}`}
            onClick={() => setTab(id)}
          >
            {id === "ai" ? <span className="ins-ai-badge">{t("inspector.aiBadge")}</span> : tabLabel[id]}
          </button>
        ))}
      </div>

      {/* ---------- Tab Video ---------- */}
      {tab === "video" && (
        <>
          {clip.kind === "video" && (
            <>
              <Section
                title={t("inspector.secMotion")}
                bypass={{
                  checked: motionBypassed,
                  onChange: (next) => {
                    if (next) patchAny({ motion: undefined });
                    else patchAny({ motion: { interpolation: "none" } });
                  },
                }}
              >
                <MotionPanel />
              </Section>
              <Section
                title={t("inspector.secOpacity")}
                onReset={() => patch({ opacity: 1 })}
              >
                <label className="field">
                  <span>{t("inspector.opacity", { n: String(Math.round((clip.opacity ?? 1) * 100)) })}</span>
                  <input
                    type="range" min={5} max={100}
                    value={Math.round((clip.opacity ?? 1) * 100)}
                    onChange={(e) => patch({ opacity: Number(e.target.value) / 100 })}
                    onDoubleClick={() => patch({ opacity: 1 })}
                  />
                </label>
              </Section>
              <Section
                title={t("inspector.secMask")}
                bypass={{
                  checked: !clipAny.mask,
                  onChange: (next) => {
                    if (next) patchAny({ mask: undefined });
                    else patchAny({
                      mask: {
                        shape: MASK_DEFAULTS.shape,
                        x: MASK_DEFAULTS.x,
                        y: MASK_DEFAULTS.y,
                        w: MASK_DEFAULTS.w,
                        h: MASK_DEFAULTS.h,
                        feather: MASK_DEFAULTS.feather,
                      },
                    });
                  },
                }}
              >
                <MaskPanel />
              </Section>
              <Section
                title={t("inspector.secChroma")}
                bypass={{
                  checked: !clipAny.chromaKey,
                  onChange: (next) => {
                    if (next) patchAny({ chromaKey: undefined });
                    else patchAny({ chromaKey: { ...CHROMA_DEFAULTS } });
                  },
                }}
              >
                <ChromaPanel />
              </Section>
              <Section title={t("inspector.secBgRemove")}>
                <BgRemovePanel
                  mediaItem={st.media.find((m) => m.name === clip.src)}
                />
              </Section>
              <Section
                title={t("inspector.secEnhance")}
                bypass={{
                  checked: !clipAny.enhance,
                  onChange: (next) => {
                    if (next) patchAny({ enhance: undefined });
                    else patchAny({ enhance: {} });
                  },
                }}
              >
                <EnhancePanel />
              </Section>
              <Section title={t("inspector.secEffect")}>
                <EffectPanel />
              </Section>
              <Section title={t("inspector.secScene")}>
                <button onClick={() => setSceneOpen(true)}>
                  {t("inspector.sceneBtn")}
                </button>
                {sceneOpen && (
                  <SceneModal
                    trackId={track.id}
                    clipId={clip.id}
                    onClose={() => setSceneOpen(false)}
                  />
                )}
              </Section>
              <Section title={t("inspector.secTransition")}>
                <TransitionPanel
                  value={clip.transitionOut?.type ?? "none"}
                  duration={clip.transitionOut?.duration ?? 0.5}
                  onChange={(type, duration) =>
                    patch({ transitionOut: { type: type as never, duration } })
                  }
                />
              </Section>
              {/* Đợt 269: TrackPanel phải hiện ngay ở tab Video mặc định khi
                  chọn clip video (O8 đợt 268: chỉ có ở tab Hoạt ảnh nên
                  kiểm S2 thấy .track-panel vắng — MaskPanel đã ở tab Video).
                  Giữ nguyên ở tab Hoạt ảnh, không dời. */}
              <TrackPanel />
              <Section title={t("inspector.appliedTitle", { n: String(appliedItems.length) })}>
                {appliedItems.length === 0 ? (
                  <p className="tips">{t("inspector.appliedEmpty")}</p>
                ) : (
                  <div className="ins-applied-list">
                    {appliedItems.map((item) => (
                      <label key={item.id} className="ins-applied-row" title={t("inspector.appliedBypassTitle")}>
                        <input
                          type="checkbox"
                          checked={false}
                          onChange={item.clear}
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </Section>
            </>
          )}
          {clip.kind === "image" && (
            <Section
              title={t("inspector.secMask")}
              bypass={{
                checked: !clipAny.mask,
                onChange: (next) => {
                  if (next) patchAny({ mask: undefined });
                  else patchAny({
                    mask: {
                      shape: MASK_DEFAULTS.shape,
                      x: MASK_DEFAULTS.x,
                      y: MASK_DEFAULTS.y,
                      w: MASK_DEFAULTS.w,
                      h: MASK_DEFAULTS.h,
                      feather: MASK_DEFAULTS.feather,
                    },
                  });
                },
              }}
            >
              <MaskPanel />
            </Section>
          )}
          {clip.kind === "sticker" && (
            <>
              <div className="panel-head" style={{ marginTop: 12 }}>{t("inspector.stickerHead")}</div>
              <StickerPanel />
            </>
          )}
          {(clip.kind === "text" || clip.kind === "audio" || clip.kind === "nested") && (
            <p className="tips">{t("inspector.notApplicable")}</p>
          )}
        </>
      )}

      {/* ---------- Tab Audio ---------- */}
      {tab === "audio" && (
        <>
          {(clip.kind === "audio" || clip.kind === "video") && (
            <>
              {clip.kind === "video" && (
                <>
                  <label className="field">
                    <span>{t("inspector.sourceAudio")}</span>
                    <select
                      value={clip.sourceAudioMode ?? "inherit"}
                      onChange={(e) => patch({ sourceAudioMode: e.target.value as "inherit" | "mute" })}
                    >
                      <option value="inherit">{t("inspector.keepAudio")}</option>
                      <option value="mute">{t("inspector.muteAudio")}</option>
                    </select>
                  </label>
                  {/* Đợt 212 P2: pan cho tiếng kế thừa (-100..+100 → -1..+1). */}
                  <label className="field">
                    <span>{t("inspector.clipPan", { n: panLabel100(Math.round((clip.pan ?? 0) * 100)) })}</span>
                    <input
                      type="range" min={-100} max={100}
                      value={Math.round((clip.pan ?? 0) * 100)}
                      onChange={(e) => patch({ pan: Number(e.target.value) / 100 })}
                      onDoubleClick={() => patch({ pan: 0 })}
                    />
                  </label>
                </>
              )}
              {clip.kind === "audio" && (
                <Section
                  title={t("inspector.secVolume")}
                  onReset={() => patch({ volume: 1, pan: 0 })}
                >
                  <label className="field">
                    <span>{t("inspector.volume", { n: String(Math.round((clip.volume ?? 1) * 100)) })}</span>
                    <input
                      type="range" min={0} max={100}
                      value={Math.round((clip.volume ?? 1) * 100)}
                      onChange={(e) => patch({ volume: Number(e.target.value) / 100 })}
                      onDoubleClick={() => patch({ volume: 1 })}
                    />
                  </label>
                  {/* Đợt 212 P2: pan của clip audio (-100..+100 → -1..+1). */}
                  <label className="field">
                    <span>{t("inspector.clipPan", { n: panLabel100(Math.round((clip.pan ?? 0) * 100)) })}</span>
                    <input
                      type="range" min={-100} max={100}
                      value={Math.round((clip.pan ?? 0) * 100)}
                      onChange={(e) => patch({ pan: Number(e.target.value) / 100 })}
                      onDoubleClick={() => patch({ pan: 0 })}
                    />
                  </label>
                </Section>
              )}

              {/* Essential Sound (§2.11): tag lọc section ĐÃ CÓ, UI-only. */}
              <div className="ins-sound-tags" role="group" aria-label={t("inspector.soundTagLabel")}>
                <span className="ins-sound-label">{t("inspector.soundTagLabel")}</span>
                {SOUND_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={`ins-sound-tag${soundTag === tag ? " active" : ""}`}
                    aria-pressed={soundTag === tag}
                    onClick={() => setSoundTag(tag)}
                  >
                    {soundTagLabel[tag]}
                  </button>
                ))}
              </div>

              {showAudioSection("mixer") && (
                <Section title={t("inspector.secMixer")}>
                  <MixerPanel />
                </Section>
              )}
              {showAudioSection("mixer") && (
                <Section
                  title={t("inspector.secTrackVolume")}
                  onReset={() => st.patchTrack(track.id, { volume: 1, pan: 0 })}
                >
                  <label className="field">
                    <span>{t("inspector.trackVolume", { label: track.label ?? track.kind, n: String(Math.round((track.volume ?? 1) * 100)) })}</span>
                    <input
                      type="range" min={0} max={200}
                      value={Math.round((track.volume ?? 1) * 100)}
                      onChange={(e) => st.patchTrack(track.id, { volume: Number(e.target.value) / 100 })}
                      onDoubleClick={() => st.patchTrack(track.id, { volume: 1 })}
                    />
                  </label>
                  {/* Đợt 212 P2: pan + mute/solo của track (cùng section với volume track). */}
                  <label className="field">
                    <span>{t("inspector.trackPan", { label: track.label ?? track.kind, n: panLabel100(Math.round((track.pan ?? 0) * 100)) })}</span>
                    <input
                      type="range" min={-100} max={100}
                      value={Math.round((track.pan ?? 0) * 100)}
                      onChange={(e) => st.patchTrack(track.id, { pan: Number(e.target.value) / 100 })}
                      onDoubleClick={() => st.patchTrack(track.id, { pan: 0 })}
                    />
                  </label>
                  <div className="btn-row">
                    <button
                      className={track.muted ? "toggle on" : "toggle"}
                      aria-pressed={!!track.muted}
                      title={t("mixer.mute")}
                      onClick={() => st.patchTrack(track.id, { muted: !track.muted })}
                    >
                      M
                    </button>
                    <button
                      className={track.solo ? "toggle on" : "toggle"}
                      aria-pressed={!!track.solo}
                      title={t("mixer.solo")}
                      onClick={() => st.patchTrack(track.id, { solo: !track.solo })}
                    >
                      S
                    </button>
                  </div>
                  <p className="tips">{t("inspector.trackVolumeTip")}</p>
                </Section>
              )}
              {showAudioSection("fx") && (
                <Section
                  title={clip.kind === "video" ? t("inspector.secAudioFxOrig") : t("inspector.secAudioFx")}
                  bypass={{
                    checked: !clipAny.audioEffects || Object.keys(clipAny.audioEffects).length === 0,
                    onChange: (next) => {
                      if (next) patchAny({ audioEffects: undefined });
                      else patchAny({ audioEffects: {} });
                    },
                  }}
                >
                  <AudioFxPanel />
                </Section>
              )}
              {clip.kind === "audio" && showAudioSection("beat") && (
                <Section title={t("inspector.beatSectionTitle")}>
                  <button onClick={() => setBeatOpen(true)}>
                    {t("inspector.beatAnalyzeHint")}
                  </button>
                  {beatOpen && (
                    <BeatSyncModal
                      trackId={track.id}
                      clipId={clip.id}
                      onClose={() => setBeatOpen(false)}
                    />
                  )}
                </Section>
              )}
              {clip.kind === "audio" && showAudioSection("fade") && (
                <Section
                  title={t("inspector.secFade")}
                  onReset={() => patch({ fadeIn: 0, fadeOut: 0 })}
                >
                  <div className="field-row">
                    <NumField label={t("inspector.fadeIn")} value={clip.fadeIn ?? 0} onChange={(v) => patch({ fadeIn: Math.max(0, v) })} />
                    <NumField label={t("inspector.fadeOut")} value={clip.fadeOut ?? 0} onChange={(v) => patch({ fadeOut: Math.max(0, v) })} />
                  </div>
                  {/* Phase 7 P3: đường cong fade (mặc định linear = afade cũ). */}
                  <div className="field-row">
                    <label className="field">
                      <span>{t("inspector.fadeInCurve")}</span>
                      <select
                        value={clip.fadeInCurve ?? "linear"}
                        onChange={(e) => patch({ fadeInCurve: e.target.value as "linear" | "ease-in" | "ease-out" | "sine" })}
                      >
                        <option value="linear">{t("inspector.curveLinear")}</option>
                        <option value="ease-in">{t("inspector.curveEaseIn")}</option>
                        <option value="ease-out">{t("inspector.curveEaseOut")}</option>
                        <option value="sine">{t("inspector.curveSine")}</option>
                      </select>
                    </label>
                    <label className="field">
                      <span>{t("inspector.fadeOutCurve")}</span>
                      <select
                        value={clip.fadeOutCurve ?? "linear"}
                        onChange={(e) => patch({ fadeOutCurve: e.target.value as "linear" | "ease-in" | "ease-out" | "sine" })}
                      >
                        <option value="linear">{t("inspector.curveLinear")}</option>
                        <option value="ease-in">{t("inspector.curveEaseIn")}</option>
                        <option value="ease-out">{t("inspector.curveEaseOut")}</option>
                        <option value="sine">{t("inspector.curveSine")}</option>
                      </select>
                    </label>
                  </div>
                </Section>
              )}
            </>
          )}
          {clip.kind !== "audio" && clip.kind !== "video" && (
            <p className="tips">{t("inspector.notApplicable")}</p>
          )}
        </>
      )}

      {/* ---------- Tab Speed ---------- */}
      {tab === "speed" && (
        <>
          {(clip.kind === "video" || clip.kind === "audio") && (
            <>
              <Section title={t("inspector.secSpeed")}>
                <SpeedPanel />
              </Section>
              <Section title={t("inspector.secKeyframe")}>
                <KeyframePanel />
              </Section>
            </>
          )}
          {clip.kind !== "video" && clip.kind !== "audio" && (
            <p className="tips">{t("inspector.notApplicable")}</p>
          )}
        </>
      )}

      {/* ---------- Tab Animation ---------- */}
      {tab === "animation" && (
        <>
          {clip.kind === "text" && (
            <>
              <Section title={t("inspector.secText")}>
                <label className="field">
                  <span>{t("inspector.content")}</span>
                  <textarea
                    rows={2}
                    value={clip.text}
                    onChange={(e) => patch({ text: e.target.value })}
                  />
                </label>
                <FontPicker
                  value={clip.style.fontFamily}
                  onChange={(family) => st.patchTextStyle(track.id, clip.id, { fontFamily: family })}
                />
                <label className="field">
                  <span>{t("inspector.fontSize", { n: String(clip.style.fontSize) })}</span>
                  <input
                    type="range" min={16} max={160}
                    value={clip.style.fontSize}
                    onChange={(e) => st.patchTextStyle(track.id, clip.id, { fontSize: Number(e.target.value) })}
                  />
                </label>
                <div className="field-row">
                  <label className="field">
                    <span>{t("inspector.textColor")}</span>
                    <input
                      type="color"
                      value={clip.style.color}
                      onChange={(e) => st.patchTextStyle(track.id, clip.id, { color: e.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>{t("inspector.bgColor")}</span>
                    <input
                      type="color"
                      value={clip.style.backgroundColor ?? "#000000"}
                      onChange={(e) => st.patchTextStyle(track.id, clip.id, { backgroundColor: e.target.value })}
                    />
                  </label>
                </div>
                <div className="btn-row">
                  <button
                    className={clip.style.bold ? "toggle on" : "toggle"}
                    onClick={() => st.patchTextStyle(track.id, clip.id, { bold: !clip.style.bold })}
                    title={t("inspector.bold")}
                  ><b>B</b></button>
                  <button
                    className={clip.style.italic ? "toggle on" : "toggle"}
                    onClick={() => st.patchTextStyle(track.id, clip.id, { italic: !clip.style.italic })}
                    title={t("inspector.italic")}
                  ><i>I</i></button>
                  <button
                    className="toggle"
                    title={clip.style.backgroundColor ? t("inspector.bgOn") : t("inspector.bgOff")}
                    onClick={() =>
                      st.patchTextStyle(track.id, clip.id, {
                        backgroundColor: clip.style.backgroundColor ? undefined : "#000000aa",
                      })
                    }
                  >
                    {clip.style.backgroundColor ? t("inspector.bgHas") : t("inspector.bgNone")}
                  </button>
                </div>
                <label className="field">
                  <span>{t("inspector.anim")}</span>
                  <TextAnimPicker
                    value={clip.style.animation ?? "none"}
                    onChange={(anim) => st.patchTextStyle(track.id, clip.id, { animation: anim as never })}
                  />
                </label>
                <label className="field">
                  <span>{t("inspector.posX", { n: String(Math.round((clip.style.x ?? 0.5) * 100)) })}</span>
                  <input
                    type="range" min={0} max={100}
                    value={Math.round((clip.style.x ?? 0.5) * 100)}
                    onChange={(e) => st.patchTextStyle(track.id, clip.id, { x: Number(e.target.value) / 100 })}
                    onDoubleClick={() => st.patchTextStyle(track.id, clip.id, { x: 0.5 })}
                  />
                </label>
                <label className="field">
                  <span>{t("inspector.posY", { n: String(Math.round((clip.style.y ?? 0.5) * 100)) })}</span>
                  <input
                    type="range" min={0} max={100}
                    value={Math.round((clip.style.y ?? 0.5) * 100)}
                    onChange={(e) => st.patchTextStyle(track.id, clip.id, { y: Number(e.target.value) / 100 })}
                    onDoubleClick={() => st.patchTextStyle(track.id, clip.id, { y: 0.5 })}
                  />
                </label>
                <p className="tips">{t("inspector.textTip")}</p>
              </Section>
              <Section title={t("inspector.secKeyframe")}>
                <KeyframePanel />
              </Section>
            </>
          )}
          {clip.kind === "video" && (
            <>
              <Section title={t("inspector.secKeyframe")}>
                <KeyframePanel />
              </Section>
              <Section
                title={t("inspector.secMotion")}
                bypass={{
                  checked: motionBypassed,
                  onChange: (next) => {
                    if (next) patchAny({ motion: undefined });
                    else patchAny({ motion: { interpolation: "none" } });
                  },
                }}
              >
                <MotionPanel />
              </Section>
            </>
          )}
          {(clip.kind === "text" || clip.kind === "video" || clip.kind === "sticker") && (
            <TrackPanel />
          )}
          {clip.kind !== "text" && clip.kind !== "video" && clip.kind !== "sticker" && (
            <p className="tips">{t("inspector.notApplicable")}</p>
          )}
        </>
      )}

      {/* ---------- Tab Adjust ---------- */}
      {tab === "adjust" && (
        <>
          {clip.kind === "video" && (
            <>
              <Section
                title={t("inspector.secColor")}
                bypass={{
                  checked: !clip.filter?.color,
                  onChange: (next) => {
                    if (next) setColor(undefined);
                    else setColor({});
                  },
                }}
              >
                <ColorAdjustPanel
                  value={clip.filter?.color}
                  onChange={setColor}
                />
              </Section>
              <Section title={t("inspector.secLut")}>
                <LutPicker
                  value={clip.filter?.lut}
                  onChange={setLut}
                />
              </Section>
              <Section
                title={t("inspector.secEnhance")}
                bypass={{
                  checked: !clipAny.enhance,
                  onChange: (next) => {
                    if (next) patchAny({ enhance: undefined });
                    else patchAny({ enhance: {} });
                  },
                }}
              >
                <EnhancePanel />
              </Section>
            </>
          )}
          {clip.kind !== "video" && (
            <p className="tips">{t("inspector.notApplicable")}</p>
          )}
        </>
      )}

      {/* ---------- Tab AI ---------- */}
      {tab === "ai" && (
        <>
          {clip.kind === "video" && (
            <>
              <Section title={t("inspector.secBgRemove")}>
                <BgRemovePanel
                  mediaItem={st.media.find((m) => m.name === clip.src)}
                />
              </Section>
              <Section
                title={t("inspector.secEnhance")}
                bypass={{
                  checked: !clipAny.enhance,
                  onChange: (next) => {
                    if (next) patchAny({ enhance: undefined });
                    else patchAny({ enhance: {} });
                  },
                }}
              >
                <EnhancePanel />
              </Section>
            </>
          )}
          {clip.kind === "text" && (
            <TtsButton text={clip.text} />
          )}
          <Section title={t("inspector.aiSoonTitle")} defaultOpen={true}>
            <div className="ins-soon-list">
              {aiSoonItems.map((label) => (
                <div key={label} className="ins-soon" aria-disabled="true">
                  <span>{label}</span>
                  <span className="ins-soon-chip">{t("inspector.soonChip")}</span>
                </div>
              ))}
            </div>
          </Section>
        </>
      )}

      <Section title={t("inspector.secTime")}>
        <div className="field-row">
          <NumField label={t("inspector.start")} value={clip.start} onChange={(v) => patch({ start: Math.max(0, v) })} />
          <NumField label={t("inspector.length")} value={clip.duration} onChange={(v) => patch({ duration: Math.max(0.2, v) })} />
        </div>
        {clip.kind !== "text" && clip.kind !== "sticker" && clip.kind !== "image" && clip.kind !== "nested" && (
          <div className="field-row">
            <NumField label={t("inspector.inPoint")} value={(clip as { in: number }).in} onChange={(v) => patch({ in: Math.max(0, v), out: Math.max(0, v) + clip.duration } as Partial<typeof clip>)} />
            <NumField label={t("inspector.outPoint")} value={(clip as { out: number }).out} onChange={(v) => { const cin = (clip as { in: number }).in; patch({ out: Math.max(cin + 0.2, v), duration: Math.max(0.2, v - cin) } as Partial<typeof clip>); }} />
          </div>
        )}
      </Section>
      <button className="danger-btn" onClick={() => st.deleteSelection()}>
        {t("inspector.deleteClip")}
      </button>
    </div>
  );
}
