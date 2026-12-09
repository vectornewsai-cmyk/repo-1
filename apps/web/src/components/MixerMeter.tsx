/**
 * MixerMeter — thanh đo mức âm thanh thật của preview (Phase 9, batch
 * "timeline markers + mixer meter").
 *
 * NGUỒN ĐO (ghi rõ, không claim quá): AnalyserNode của master bus trong
 * AudioEngine (preview.tsx) — tức tín hiệu SAU master gain, TRƯỚC loa, là
 * mix TỔNG của mọi media element đang phát trong preview (video/audio/clip
 * kế thừa), không phải meter của 1 clip riêng lẻ. Khi preview chưa phát lần
 * nào trong phiên (AudioContext chưa mở), analyser = null và meter hiện
 * trạng thái idle 0 — không bịa số.
 *
 * Đợt 212 P2 — STEREO THẬT: master bus tap qua ChannelSplitterNode
 * (audioEngine.ts) thành analyserL (kênh 0) / analyserR (kênh 1); khi cả
 * hai analyser đều có, meter vẽ 2 hàng L/R riêng (mỗi hàng peak-hold
 * riêng) + dBFS từng kênh. Khi context không hỗ trợ splitter (mock cũ /
 * trình duyệt lạ) thì getAnalyserL/R trả null và meter rơi về 1 thanh
 * mono cũ — không bịa kênh.
 *
 * Hiệu năng: vòng lặp requestAnimationFrame chỉ chạm DOM trực tiếp qua ref
 * (không setState mỗi frame — giống vu-meter sẵn có trong preview.tsx).
 * Peak-hold: giữ đỉnh 1 giây rồi decay về mức hiện tại.
 *
 * T5 (Phase 9 đợt 21): meter NGỦ khi không phát — nợ đợt 20 R5 §7 (vòng
 * rAF của meter chạy luôn, giữ compositor sản xuất frame không ngừng).
 * Khi isPlaying = false, effect chỉ vẽ 1 mẫu tĩnh (analyser nếu có thì đọc
 * 1 lần ra mức im lặng ~0, không thì hiện idle) rồi KHÔNG đặt rAF; vòng
 * chỉ tỉnh lại khi isPlaying đổi sang true (effect chạy lại) hoặc khi có
 * gesture pointerdown/keydown mở graph (vẽ lại 1 mẫu — graph chỉ mở bằng
 * gesture/play nên 2 sự kiện này bao phủ trường hợp analyser xuất hiện
 * trong lúc pause). Peak-hold chỉ có ý nghĩa khi đang phát: mẫu tĩnh lúc
 * pause reset peak về mức hiện tại thay vì giữ đỉnh cũ đóng băng.
 * isPlaying không truyền (undefined) = hành vi cũ luôn chạy rAF, để không
 * phá caller nào chưa cập nhật; PreviewCanvas luôn truyền rõ.
 * Hook đo `window.__vcutMixerMeter` ({ticks, sleeping, stereo}) chỉ phục vụ
 * script đo v21/v212, không phải tính năng người dùng (xem LIMITS T5/P2-212).
 */
import { useEffect, useRef } from "react";
import { t as i18nT, useLang } from "../i18n";

const PEAK_HOLD_MS = 1000;

type MixerMeterDebug = { ticks: number; sleeping: boolean; stereo: boolean };

export function MixerMeter({
  getAnalyser,
  getAnalyserL,
  getAnalyserR,
  isPlaying,
}: {
  /** Trả về AnalyserNode của master bus, hoặc null khi graph chưa mở. */
  getAnalyser: () => AnalyserNode | null;
  /** Đợt 212 P2: analyser kênh trái (SplitterNode), null khi không hỗ trợ. */
  getAnalyserL?: () => AnalyserNode | null;
  /** Đợt 212 P2: analyser kênh phải (SplitterNode), null khi không hỗ trợ. */
  getAnalyserR?: () => AnalyserNode | null;
  /** true khi preview đang phát. undefined = hành vi cũ (luôn chạy rAF). */
  isPlaying?: boolean;
}) {
  useLang();
  const containerRef = useRef<HTMLDivElement>(null);
  const monoRef = useRef<HTMLDivElement>(null);
  const stereoRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const peakRef = useRef<HTMLDivElement>(null);
  const dbRef = useRef<HTMLSpanElement>(null);
  const idleRef = useRef<HTMLSpanElement>(null);
  const barLRef = useRef<HTMLDivElement>(null);
  const peakLRef = useRef<HTMLDivElement>(null);
  const barRRef = useRef<HTMLDivElement>(null);
  const peakRRef = useRef<HTMLDivElement>(null);
  const dbStereoRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const debug: MixerMeterDebug = { ticks: 0, sleeping: false, stereo: false };
    const winHook = window as unknown as { __vcutMixerMeter?: MixerMeterDebug };
    winHook.__vcutMixerMeter = debug;
    let buf: Uint8Array | null = null;
    let bufL: Uint8Array | null = null;
    let bufR: Uint8Array | null = null;
    let peak = 0;
    let peakAt = 0;
    let peakL = 0;
    let peakLAt = 0;
    let peakR = 0;
    let peakRAt = 0;

    /** Đo RMS + peak của 1 analyser (time-domain). */
    const measure = (analyser: AnalyserNode, bufIn: Uint8Array | null) => {
      const b = bufIn && bufIn.length === analyser.fftSize ? bufIn : new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(b);
      let sum = 0;
      let max = 0;
      for (let i = 0; i < b.length; i++) {
        const v = (b[i] - 128) / 128;
        sum += v * v;
        if (Math.abs(v) > max) max = Math.abs(v);
      }
      return { buf: b, rms: Math.sqrt(sum / b.length), peak: max };
    };

    /** Peak-hold 1 s cho 1 kênh: trả về peak hiện tại sau hold/decay. */
    const holdPeak = (
      cur: number,
      held: number,
      heldAt: number,
      now: number,
    ): { peak: number; at: number } => {
      if (cur >= held) return { peak: cur, at: now };
      if (now - heldAt > PEAK_HOLD_MS) return { peak: Math.max(cur, held * 0.9), at: heldAt };
      return { peak: held, at: heldAt };
    };

    const dbText = (rms: number): string =>
      rms <= 0.000001 ? "−∞ dBFS" : `${(20 * Math.log10(rms)).toFixed(1)} dBFS`;

    /** Vẽ 1 mẫu meter từ analyser hiện tại. Trả về false nếu thiếu DOM ref. */
    const paintOnce = () => {
      const container = containerRef.current;
      const mono = monoRef.current;
      const stereoBox = stereoRef.current;
      if (!container || !mono || !stereoBox) return false;
      const aL = getAnalyserL?.() ?? null;
      const aR = getAnalyserR?.() ?? null;
      const stereo = aL !== null && aR !== null;
      debug.stereo = stereo;
      // Khối mono dùng display:contents để các con nằm trực tiếp trên hàng
      // flex của .mixer-meter — khôi phục đúng "contents", không để "" (rơi
      // về block sẽ vỡ hàng).
      mono.style.display = stereo ? "none" : "contents";
      stereoBox.style.display = stereo ? "" : "none";
      container.title = i18nT(stereo ? "mixer.titleStereo" : "mixer.title");
      if (stereo) {
        const barL = barLRef.current;
        const peakLEl = peakLRef.current;
        const barR = barRRef.current;
        const peakREl = peakRRef.current;
        const dbEl = dbStereoRef.current;
        if (!barL || !peakLEl || !barR || !peakREl || !dbEl) return false;
        const now = performance.now();
        const mL = measure(aL, bufL);
        bufL = mL.buf;
        const hL = holdPeak(mL.peak, peakL, peakLAt, now);
        peakL = hL.peak;
        peakLAt = hL.at;
        const mR = measure(aR, bufR);
        bufR = mR.buf;
        const hR = holdPeak(mR.peak, peakR, peakRAt, now);
        peakR = hR.peak;
        peakRAt = hR.at;
        barL.style.transform = `scaleX(${Math.min(1, mL.rms * 1.6).toFixed(3)})`;
        peakLEl.style.left = `${(Math.min(1, peakL) * 100).toFixed(1)}%`;
        barR.style.transform = `scaleX(${Math.min(1, mR.rms * 1.6).toFixed(3)})`;
        peakREl.style.left = `${(Math.min(1, peakR) * 100).toFixed(1)}%`;
        dbEl.textContent = `L ${dbText(mL.rms)} / R ${dbText(mR.rms)}`;
        return true;
      }
      const analyser = getAnalyser();
      const bar = barRef.current;
      const peakEl = peakRef.current;
      const dbEl = dbRef.current;
      const idleEl = idleRef.current;
      if (!bar || !peakEl || !dbEl || !idleEl) return false;
      if (!analyser) {
        // Graph chưa mở (chưa play): idle, không bịa số.
        bar.style.transform = "scaleX(0)";
        peakEl.style.left = "0%";
        dbEl.textContent = "−∞ dBFS";
        idleEl.style.display = "";
        return true;
      }
      idleEl.style.display = "none";
      const m = measure(analyser, buf);
      buf = m.buf;
      const now = performance.now();
      const h = holdPeak(m.peak, peak, peakAt, now);
      peak = h.peak;
      peakAt = h.at;
      const level = Math.min(1, m.rms * 1.6);
      bar.style.transform = `scaleX(${level.toFixed(3)})`;
      peakEl.style.left = `${(Math.min(1, peak) * 100).toFixed(1)}%`;
      dbEl.textContent = dbText(m.rms);
      return true;
    };

    if (isPlaying === false) {
      // Ngủ: vẽ 1 mẫu tĩnh rồi dừng. Peak reset về mức hiện tại (mẫu
      // tĩnh không giữ đỉnh cũ) — xem ghi chú đầu file.
      debug.sleeping = true;
      peak = 0;
      peakAt = 0;
      peakL = 0;
      peakLAt = 0;
      peakR = 0;
      peakRAt = 0;
      paintOnce();
      // Graph có thể mở muộn bằng gesture trong lúc pause: vẽ lại 1 mẫu
      // khi có gesture, vẫn không đặt rAF.
      const onGesture = () => paintOnce();
      window.addEventListener("pointerdown", onGesture);
      window.addEventListener("keydown", onGesture);
      return () => {
        window.removeEventListener("pointerdown", onGesture);
        window.removeEventListener("keydown", onGesture);
        if (winHook.__vcutMixerMeter === debug) delete winHook.__vcutMixerMeter;
      };
    }

    let raf = 0;
    const loop = () => {
      debug.ticks++;
      raf = requestAnimationFrame(loop);
      paintOnce();
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      if (winHook.__vcutMixerMeter === debug) delete winHook.__vcutMixerMeter;
    };
  }, [getAnalyser, getAnalyserL, getAnalyserR, isPlaying]);

  return (
    <div className="mixer-meter" ref={containerRef} title={i18nT("mixer.title")}>
      <span className="mixer-meter-label">{i18nT("mixer.label")}</span>
      <div ref={monoRef} style={{ display: "contents" }}>
        <div className="mixer-meter-track">
          <div ref={barRef} className="mixer-meter-fill" />
          <div ref={peakRef} className="mixer-meter-peak" />
        </div>
        <span ref={dbRef} className="mixer-meter-db">−∞ dBFS</span>
        <span ref={idleRef} className="mixer-meter-idle">{i18nT("mixer.idle")}</span>
      </div>
      <div ref={stereoRef} className="mixer-meter-stereo" style={{ display: "none" }}>
        <div className="mixer-meter-row">
          <span className="mixer-meter-chan">L</span>
          <div className="mixer-meter-track">
            <div ref={barLRef} className="mixer-meter-fill" />
            <div ref={peakLRef} className="mixer-meter-peak" />
          </div>
        </div>
        <div className="mixer-meter-row">
          <span className="mixer-meter-chan">R</span>
          <div className="mixer-meter-track">
            <div ref={barRRef} className="mixer-meter-fill" />
            <div ref={peakRRef} className="mixer-meter-peak" />
          </div>
        </div>
        <span ref={dbStereoRef} className="mixer-meter-db">−∞ dBFS</span>
      </div>
    </div>
  );
}
