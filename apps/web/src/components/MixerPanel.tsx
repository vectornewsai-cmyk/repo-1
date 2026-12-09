/**
 * MixerPanel — panel mixer per-track (Đợt 212 P2, Audio Mixer — preview + UI).
 *
 * Mỗi hàng = 1 track có audio (kind "audio", hoặc kind "video" vì tiếng kế
 * thừa): volume slider (0–200%), pan slider (-100..+100 → -1..+1), nút
 * Mute / Solo, meter riêng của track. Mọi thay đổi đi qua patchTrack nên
 * có undo + lưu project như volume track cũ (Phase 7 P3).
 *
 * Meter per-track: đọc analyser của bus riêng từng track trong AudioEngine
 * (bus tạo khi track có source active đầu tiên trong phiên; chưa phát thì
 * meter 0 — trung thực, không bịa). Meter NGỦ khi pause (vẽ 1 mẫu tĩnh,
 * cùng mẫu T5 của MixerMeter) để không giữ rAF chạy luôn.
 *
 * Pan áp dụng: clip.pan + track.pan (cộng-kẹp, effectivePan) — slider ở đây
 * chỉnh track.pan; clip.pan chỉnh trong Inspector của clip (audio/video).
 * Solo: ≥1 track solo thì track không solo bị câm hiệu dụng (cả preview lẫn
 * render — xem effectiveTrackMuted trong video-spec/audio.ts).
 *
 * Hook đo `window.__vcutMixerPanel` ({tracks: [{id, volume, pan, muted,
 * solo}]}) chỉ phục vụ click-test đợt 212, không phải tính năng người dùng.
 */
import { useEffect, useRef } from "react";
import { useStore } from "../store";
import { t, useLang } from "../i18n";
import { getSharedAudioEngine } from "../lib/audioEngine";

/** Meter nhỏ của 1 track: RMS từ analyser bus riêng, scale ×1,6 như MixerMeter. */
function TrackMeter({ trackId, playing }: { trackId: string; playing: boolean }) {
  const fillRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fill = fillRef.current;
    if (!fill) return;
    let buf: Uint8Array | null = null;
    let raf = 0;
    let stopped = false;
    const paintOnce = () => {
      const analyser = getSharedAudioEngine()?.getTrackAnalyser(trackId) ?? null;
      if (!analyser) {
        fill.style.transform = "scaleX(0)";
        return;
      }
      if (!buf || buf.length !== analyser.fftSize) buf = new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) {
        const v = (buf[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / buf.length);
      fill.style.transform = `scaleX(${Math.min(1, rms * 1.6).toFixed(3)})`;
    };
    if (!playing) {
      // Ngủ khi pause: 1 mẫu tĩnh, không đặt rAF (mẫu T5 MixerMeter).
      paintOnce();
      return;
    }
    const loop = () => {
      if (stopped) return;
      raf = requestAnimationFrame(loop);
      paintOnce();
    };
    raf = requestAnimationFrame(loop);
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
    };
  }, [trackId, playing]);
  return (
    <div className="mixer-row-meter" title={t("mixer.trackMeterTitle")}>
      <div ref={fillRef} className="mixer-row-meter-fill" />
    </div>
  );
}

/** Nhãn pan: -100..-1 → "L<n>", 0 → "C", +1..+100 → "R<n>". */
function panLabel(pan100: number): string {
  if (pan100 > 0) return `R${pan100}`;
  if (pan100 < 0) return `L${-pan100}`;
  return "C";
}

export function MixerPanel() {
  useLang();
  const spec = useStore((s) => s.spec);
  const playing = useStore((s) => s.playing);
  const st = useStore.getState();
  const tracks = spec.tracks.filter((tr) => tr.kind === "audio" || tr.kind === "video");

  // Hook đo cho click-test đợt 212: trạng thái mixer hiện tại.
  useEffect(() => {
    (window as unknown as { __vcutMixerPanel?: unknown }).__vcutMixerPanel = {
      tracks: tracks.map((tr) => ({
        id: tr.id,
        kind: tr.kind,
        volume: tr.volume ?? 1,
        pan: tr.pan ?? 0,
        muted: !!tr.muted,
        solo: !!tr.solo,
      })),
    };
  });

  if (tracks.length === 0) return <p className="tips">{t("mixer.noTracks")}</p>;
  return (
    <div className="mixer-panel" data-testid="mixer-panel">
      {tracks.map((tr) => {
        const label = tr.label ?? tr.kind;
        const vol = Math.round((tr.volume ?? 1) * 100);
        const pan = Math.round((tr.pan ?? 0) * 100);
        return (
          <div className="mixer-row" key={tr.id} data-track-id={tr.id}>
            <div className="mixer-row-head">
              <span className="mixer-row-label">{label}</span>
              <button
                type="button"
                className={tr.muted ? "toggle on" : "toggle"}
                aria-pressed={!!tr.muted}
                aria-label={`${t("mixer.mute")} ${label}`}
                title={t("mixer.mute")}
                onClick={() => st.patchTrack(tr.id, { muted: !tr.muted })}
              >
                M
              </button>
              <button
                type="button"
                className={tr.solo ? "toggle on" : "toggle"}
                aria-pressed={!!tr.solo}
                aria-label={`${t("mixer.solo")} ${label}`}
                title={t("mixer.solo")}
                onClick={() => st.patchTrack(tr.id, { solo: !tr.solo })}
              >
                S
              </button>
            </div>
            <TrackMeter trackId={tr.id} playing={playing} />
            <label className="mixer-row-ctrl">
              <span>
                {t("mixer.volume")} {vol}%
              </span>
              <input
                type="range"
                min={0}
                max={200}
                value={vol}
                aria-label={`${t("mixer.volume")} ${label}`}
                onChange={(e) => st.patchTrack(tr.id, { volume: Number(e.target.value) / 100 })}
              />
            </label>
            <label className="mixer-row-ctrl">
              <span>
                {t("mixer.pan")} {panLabel(pan)}
              </span>
              <input
                type="range"
                min={-100}
                max={100}
                value={pan}
                aria-label={`${t("mixer.pan")} ${label}`}
                onChange={(e) => st.patchTrack(tr.id, { pan: Number(e.target.value) / 100 })}
              />
            </label>
          </div>
        );
      })}
      <p className="tips">{t("mixer.tip")}</p>
    </div>
  );
}
