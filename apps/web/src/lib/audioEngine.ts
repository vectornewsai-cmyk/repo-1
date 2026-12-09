/**
 * audioEngine.ts — Web Audio graph cho preview (R1-063, mở rộng R1-076).
 *
 * Mục tiêu: "nghe đúng những gì sẽ xuất" — preview audio phải khớp render worker
 * ở các tham số: volume, fadeIn/fadeOut (+ đường cong fade P3), volumeKeyframes,
 * track muted, track volume (P3), speed, và (R1-076) audio effects: bass/treble/compressor.
 *
 * Kiến trúc:
 *   HTMLMediaElement (từ MediaPool, gồm cả <video> cho audio kế thừa)
 *     → MediaElementAudioSourceNode (1 node / 1 element / 1 AudioContext)
 *     → BiquadFilterNode lowshelf (bass, ~100Hz — khớp filter `bass` của FFmpeg)
 *     → BiquadFilterNode highshelf (treble, ~3000Hz — khớp filter `treble`)
 *     → DynamicsCompressorNode (compressor — khớp `acompressor`)
 *     → VoiceFxChain (Đợt 191 P1: pitch/robot/telephone/echo — xem previewVoiceFx.ts)
 *     → GainNode riêng cho từng element (volume + fade + keyframes + mute)
 *     → Balance pan gain-based (Đợt 213 P2, quyết (d1) §14.2-212: GIỮ
 *       balance — thay StereoPannerNode để preview khớp render):
 *       GainNode upmix (channelCount 2 explicit — nhân đôi mono →
 *       stereo) → ChannelSplitterNode(2) → GainNode L / GainNode R
 *       (hệ số balancePanGains, ×0,7071 khi nguồn mono — xem
 *       MONO_UPMIX_GAIN + probe mono trong audioEngine.ts)
 *       → ChannelMergerNode(2)
 *     → bus GainNode riêng từng track (Đợt 212 P2: meter per-track; bus nối
 *       vào master; track không có trackId thì panner nối thẳng master)
 *     → master GainNode → AnalyserNode (VU meter mono, tương thích cũ)
 *       → destination; master còn tap qua ChannelSplitterNode (Đợt 212 P2)
 *       → analyserL / analyserR (meter stereo thật, không qua destination).
 *
 * R1-076: reverb và noiseReduction KHÔNG có node Web Audio tương đương
 * (aecho/afftdn là filter FFmpeg) → render-only, ghi rõ trong AUDIOFX_LIMITS.md.
 * Đợt 191 P1: voice effects ĐÃ có preview (pitch xấp xỉ bằng pitch-shifter
 * 2 đường delay; robot/telephone/echo khớp tham số render — xem
 * docs/PHASE9_ROUND191_P1_VOICEFX_PREVIEW_LIMITS.md).
 *
 * Mỗi frame của vòng lặp preview: preview.tsx tính gain mục tiêu cho từng
 * source đang active rồi gọi engine.update(). Gain được làm mượt bằng
 * setTargetAtTime để không bị "click" khi nhảy giá trị.
 *
 * Fallback trung thực: nếu Web Audio không khả dụng (trình duyệt chặn,
 * AudioContext chưa được mở), update() gán el.volume trực tiếp như code cũ.
 */
import type { KeyframedValue, FadeCurve, VoiceEffect } from "@repo-1/video-spec";
import {
  EASINGS,
  interpolateKeyframes,
  normalizeKeyframes,
  balancePanGains,
  MONO_UPMIX_GAIN,
} from "@repo-1/video-spec";
import { createVoiceChain, hasVoiceEffect, type VoiceChain } from "./previewVoiceFx.ts";

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

/** Đầu vào tính gain cho 1 clip audio (AudioClip thỏa mãn interface này). */
export interface VolumeEnvelopeInput {
  volume?: number;
  fadeIn?: number;
  fadeOut?: number;
  fadeInCurve?: FadeCurve;
  fadeOutCurve?: FadeCurve;
  duration: number;
  volumeKeyframes?: KeyframedValue;
}

/** Hệ số fade tại tiến trình p (mirror audiomix.js fadeCurveFactor). */
export function fadeCurveFactor(curve: FadeCurve, p: number): number {
  const c = clamp(p, 0, 1);
  if (curve === "ease-in") return c * c;
  if (curve === "ease-out") return 1 - (1 - c) * (1 - c);
  if (curve === "sine") return Math.sin((c * Math.PI) / 2);
  return c; // linear
}

/**
 * Đợt 52 I2 — volumeKeyframes có field nhưng toàn entry lỗi thì sau
 * normalize còn rỗng, phải coi như KHÔNG có keyframe (khớp sanitize
 * render của F1 + helper hasUsableKeyframes của H6 ở previewEngine):
 * field rỗng sau lọc ≡ dùng volume tĩnh. `[null]` in-memory (qua
 * patchClip, né cổng load mà E4 đã sanitize) có length 1 nên guard
 * cũ `kfs.length > 0` không cứu — interpolateKeyframes ném "mảng
 * keyframes rỗng" ngay đầu tick preview. Hỗn hợp [null, hợp lệ] vẫn
 * nội suy trên entry hợp lệ (interpolateKeyframes tự normalize).
 */
export function hasUsableVolumeKeyframes(
  kf: KeyframedValue | undefined | null,
): boolean {
  return (
    !!kf &&
    Array.isArray(kf.keyframes) &&
    normalizeKeyframes(kf.keyframes as never).length > 0
  );
}

/**
 * Đợt 52 I7 — nội suy volumeKeyframes không để throw lọt ra tick preview.
 * Từ đợt này `applyEasing` bản TS ném "easing không hỗ trợ" với easing lạ
 * (thống nhất mirror với bản JS/render — trước đây TS trả undefined → NaN,
 * gain bị clamp chặn lặng). Easing lạ chỉ tới được đây khi dữ liệu bị sửa
 * tay in-memory (cổng load đã sanitize easing về linear, MCP add_keyframe
 * chặn bằng z.enum): nội suy lại với easing lạ coi như "linear" (đúng ngữ
 * nghĩa sanitize ở cổng load); hết đường thì rơi về volume tĩnh.
 */
function interpolateVolumeKeyframes(
  kfs: KeyframedValue["keyframes"],
  t: number,
  fallback: number,
): number {
  try {
    return interpolateKeyframes(kfs, t);
  } catch {
    const clean = (kfs as readonly unknown[]).map((k) =>
      k &&
      typeof k === "object" &&
      !(EASINGS as readonly string[]).includes(
        (k as { easing?: unknown }).easing as string,
      )
        ? { ...(k as Record<string, unknown>), easing: "linear" }
        : k,
    );
    try {
      return interpolateKeyframes(clean as KeyframedValue["keyframes"], t);
    } catch {
      return fallback;
    }
  }
}

/**
 * Tính gain mục tiêu cho 1 clip audio tại `elapsed` giây (tính từ đầu clip).
 *
 * Thứ tự khớp render worker (server/render/src/render.js + audiomix.js):
 *   (volumeKeyframes GHI ĐÈ volume tĩnh) × fadeIn(curve) × fadeOut(curve)
 *   × trackVolume → (track muted ? 0 : gain)
 * Clamp về [0, 2] vì track.volume cho phép tới 2 (render cũng không clamp trên 1).
 */
export function computeClipGain(
  clip: VolumeEnvelopeInput,
  elapsed: number,
  trackMuted: boolean,
  trackVolume = 1,
): number {
  if (trackMuted) return 0;
  const el = clamp(elapsed, 0, Math.max(0, clip.duration));
  let v: number;
  const kfs = clip.volumeKeyframes?.keyframes;
  if (hasUsableVolumeKeyframes(clip.volumeKeyframes)) {
    v = interpolateVolumeKeyframes(kfs!, el, clip.volume ?? 1);
  } else {
    v = clip.volume ?? 1;
  }
  const fadeIn = clip.fadeIn ?? 0;
  if (fadeIn > 0) v *= fadeCurveFactor(clip.fadeInCurve ?? "linear", el / fadeIn);
  const fadeOut = clip.fadeOut ?? 0;
  if (fadeOut > 0) v *= fadeCurveFactor(clip.fadeOutCurve ?? "linear", (clip.duration - el) / fadeOut);
  return clamp(v * trackVolume, 0, 2);
}

// ---------------------------------------------------------------------------
// Đợt 213 P2 — Phát hiện mono/stereo lúc phát (probe analyser).
//
// Vì sao cần: render (FFmpeg) upmix mono→stereo ×0,7071 RỒI mới nhân hệ
// số pan, còn stereo thì nhân thẳng hệ số pan (không upmix). Preview chỉ
// khớp cả hai khi biết nguồn là mono hay stereo — nhưng Web Audio KHÔNG
// lộ số kênh: MediaElementAudioSourceNode.channelCount luôn = 2 (đo thật
// detect-213.mjs), captureStream().getSettings() không có channelCount
// (detect2-213.mjs), MediaItem cũng không lưu số kênh. Cách duy nhất còn
// lại là ĐO: tap src bằng ChannelSplitterNode riêng → 2 analyser (ch0/ch1,
// fftSize 512, chỉ đọc, không chạm tiếng).
//
// Luật (hàm thuần updateMonoProbe, unit-test được):
//   - ch1 có tín hiệu (> CH1_SIGNAL_RMS) → STEREO, khóa cứng (một khi
//     kênh phải đã có tín hiệu thì chắc chắn là stereo).
//   - ch0 có tín hiệu (> CH0_SIGNAL_RMS) mà ch1 im (< CH1_SILENT_RMS)
//     đủ MONO_QUIET_FRAMES frame liên tiếp → MONO (mềm: ch1 xuất hiện
//     trở lại thì về STEREO ngay — tránh khóa nhầm stereo có đoạn đầu
//     chỉ-phát-trái).
//   - Chưa đủ bằng chứng → UNKNOWN (mặc định coi như stereo, upmix 1,0).
// Hệ quả trung thực: mono phát +3,01 dB (so với render) trong ~10 frame
// đầu có tín hiệu (~170 ms) rồi về đúng; stereo đúng ngay từ frame 0
// (mặc định). Xem LIMITS P2-213 §3 + balance-213.mjs.
// ---------------------------------------------------------------------------
/** Ngưỡng RMS coi là "có tín hiệu" ở kênh trái (≈ −46 dBFS). */
export const MONO_PROBE_CH0_SIGNAL_RMS = 0.005;
/** Ngưỡng RMS coi là "có tín hiệu" ở kênh phải (≈ −46 dBFS). */
export const MONO_PROBE_CH1_SIGNAL_RMS = 0.005;
/** Ngưỡng RMS coi là "im" ở kênh phải (≈ −66 dBFS). */
export const MONO_PROBE_CH1_SILENT_RMS = 0.0005;
/** Số frame liên tiếp (ch0 có tín hiệu, ch1 im) để kết luận mono. */
export const MONO_PROBE_QUIET_FRAMES = 10;

export type MonoProbeState = "unknown" | "mono" | "stereo";
export interface MonoProbe {
  state: MonoProbeState;
  quietFrames: number;
}
export function updateMonoProbe(
  prev: MonoProbe,
  ch0Rms: number,
  ch1Rms: number,
): MonoProbe {
  if (ch1Rms > MONO_PROBE_CH1_SIGNAL_RMS) {
    // Kênh phải có tín hiệu → chắc chắn stereo, khóa cứng.
    return { state: "stereo", quietFrames: 0 };
  }
  if (prev.state === "stereo") return prev; // đã khóa stereo thì ở yên
  if (ch0Rms > MONO_PROBE_CH0_SIGNAL_RMS && ch1Rms < MONO_PROBE_CH1_SILENT_RMS) {
    const quietFrames = prev.quietFrames + 1;
    if (quietFrames >= MONO_PROBE_QUIET_FRAMES) {
      return { state: "mono", quietFrames };
    }
    return { state: prev.state, quietFrames };
  }
  // Không đủ bằng chứng (im lặng / nhiễu lửng): giữ trạng thái, reset đếm
  // — tránh kết luận mono từ đoạn im lặng đầu clip.
  return { state: prev.state, quietFrames: 0 };
}

/** RMS miền thời gian của 1 analyser (dùng cho probe mono/stereo). */
function analyserRms(a: AnalyserNode, buf: Float32Array): number {
  a.getFloatTimeDomainData(buf);
  let s = 0;
  for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
  return Math.sqrt(s / buf.length);
}

/** 1 nguồn audio đang active tại frame hiện tại. */
export interface ActiveAudioSource {
  el: HTMLMediaElement;
  /** Gain mục tiêu 0..2 (đã gồm volume × fades × keyframes × trackVolume × mute). */
  gain: number;
  /** Hiệu ứng audio cho preview (R1-076) — subset của AudioEffects. */
  fx?: PreviewAudioFx;
  /**
   * Đợt 212 P2 — Pan hiệu dụng -1..+1 của source này (đã gộp clip.pan +
   * track.pan bằng effectivePan ở preview.tsx; engine chỉ áp, không tự
   * tính). undefined = 0 (giữa). Đợt 213 P2: áp bằng balance pan
   * gain-based (balancePanGains, mirror render) thay StereoPannerNode —
   * quyết (d1) §14.2-212.
   */
  pan?: number;
  /**
   * Đợt 212 P2 — id track chứa clip (để nối panner vào bus riêng của
   * track, phục vụ meter per-track). undefined = nối thẳng master
   * (không có bus riêng, hành vi cũ).
   */
  trackId?: string;
}

/**
 * Hiệu ứng audio mà preview (Web Audio) hỗ trợ (R1-076, mở rộng đợt 191 P1).
 * - bass/treble (dB): BiquadFilter lowshelf ~100Hz / highshelf ~3000Hz
 *   (khớp tần số mặc định của filter `bass`/`treble` trong FFmpeg).
 * - compressor: DynamicsCompressorNode (khớp `acompressor`).
 * - voice: VoiceFxChain (đợt 191 P1) — pitch/robot/telephone/echo, xem previewVoiceFx.ts.
 * reverb và noiseReduction không có node tương đương → render-only.
 */
export interface PreviewAudioFx {
  bass?: number;
  treble?: number;
  compressor?: {
    thresholdDb?: number;
    ratio?: number;
    attackMs?: number;
    releaseMs?: number;
  };
  /** Voice effects (Phase 8 Q5) — undefined = tắt. */
  voice?: VoiceEffect;
}

/**
 * Rút gọn AudioEffects (video-spec) về subset mà preview hỗ trợ.
 * Trả về undefined nếu không có effect nào preview áp dụng được.
 */
export function toPreviewFx(fx?: {
  bass?: number;
  treble?: number;
  compressor?: PreviewAudioFx["compressor"];
  noiseReduction?: number;
  reverb?: number;
  voice?: VoiceEffect;
}): PreviewAudioFx | undefined {
  if (!fx) return undefined;
  const out: PreviewAudioFx = {};
  if (Math.abs(fx.bass ?? 0) > 1e-9) out.bass = fx.bass;
  if (Math.abs(fx.treble ?? 0) > 1e-9) out.treble = fx.treble;
  if (fx.compressor !== undefined) out.compressor = fx.compressor;
  // Đợt 191 P1: voice effects đi qua preview (toàn bộ 4 hiệu ứng).
  if (hasVoiceEffect(fx.voice)) out.voice = fx.voice;
  return Object.keys(out).length > 0 ? out : undefined;
}

export interface AudioEngineOptions {
  /**
   * Factory tạo AudioContext — dùng để inject mock trong test Node.
   * Mặc định: `new AudioContext()` (có fallback webkitAudioContext).
   */
  createContext?: () => AudioContext;
  /**
   * Callback VU meter: rms và peak trong 0..1, đo SAU master gain
   * (phản ánh đúng cái người dùng nghe được). Được throttle ~12Hz.
   */
  onLevel?: (rms: number, peak: number) => void;
}

/**
 * Hằng số thời gian làm mượt gain (giây) — đợt 254 P2: 0,03 → 0,005 (F-250-P2-1).
 * Lý do: setTargetAtTime với τ=30 ms tạo trễ hằng số ~30 ms trên ramp gain
 * keyframe — đo thật volkey A đợt 253: trễ tổng ~62 ms (τ 30 + nửa cửa sổ
 * analyser 21,3 + nửa khoảng rAF ~10), window Δ tới 0,398 dB (run 5).
 * τ=5 ms vẫn làm mượt step trong ~25 ms (không click: step 5 ms có băng thông
 * ~32 Hz) nhưng trễ chỉ còn ~5 ms. Đo lại volkey A 8/8 đợt 254 để kiểm chứng.
 */
export const GAIN_SMOOTHING_TC = 0.005;

function createAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  try {
    return new AC();
  } catch {
    return null;
  }
}

/**
 * Đợt 212 P2 — Registry engine preview dùng chung.
 * PreviewCanvas tạo đúng 1 AudioEngine; đăng ký ở đây để MixerPanel
 * (cây Inspector, không chung cây PreviewCanvas) đọc được analyser
 * per-track / stereo mà không prop-drill qua App. Chỉ có 1 engine nên
 * không có tranh chấp; dispose() tự gỡ đăng ký khi engine là chính nó.
 * Hook đo `window.__vcutAudioEngine` đặt ở PreviewCanvas (cùng mẫu
 * __vcutMixerMeter) chỉ phục vụ script đo/click-test đợt 212.
 */
let sharedAudioEngine: AudioEngine | null = null;
export function setSharedAudioEngine(e: AudioEngine | null): void {
  sharedAudioEngine = e;
}
export function getSharedAudioEngine(): AudioEngine | null {
  return sharedAudioEngine;
}

export class AudioEngine {
  private opts: AudioEngineOptions;
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  /**
   * Đợt 212 P2 — tách stereo thật: master tap qua ChannelSplitterNode
   * (không nối ra destination — analyser chỉ đọc), kênh 0 → analyserL,
   * kênh 1 → analyserR. Null khi context thiếu createChannelSplitter
   * (mock cũ / trình duyệt lạ) — khi đó chỉ có meter mono cũ.
   */
  private splitter: ChannelSplitterNode | null = null;
  private analyserL: AnalyserNode | null = null;
  private analyserR: AnalyserNode | null = null;
  /**
   * Đợt 212 P2 — bus riêng từng track (meter per-track): bus GainNode
   * (gain 1, chỉ để gom + tap analyser) nối vào master; analyser tap
   * bus, không nối ra destination. Bus sống theo vòng đời engine
   * (không xóa khi track bị xóa — số bus ≤ số track từng phát, có giới
   * hạn tự nhiên; xem LIMITS P2-212).
   */
  private trackBuses = new Map<string, { bus: GainNode; analyser: AnalyserNode }>();
  private nodes = new Map<
    HTMLMediaElement,
    {
      src: MediaElementAudioSourceNode;
      gain: GainNode;
      low: BiquadFilterNode;
      high: BiquadFilterNode;
      comp: DynamicsCompressorNode;
      /** Chuỗi voice-effect (đợt 191 P1) — null khi context thiếu method tạo node. */
      voice: VoiceChain | null;
      /**
       * Đợt 213 P2 — balance pan gain-based (thay StereoPannerNode):
       * upmix (GainNode channelCount 2 explicit, gain 1 — nhân đôi mono
       * → stereo) → splitter(2) → gainL/gainR (hệ số balancePanGains ×
       * upmixFactor) → merger(2). Null (cả cụm) khi context thiếu
       * createChannelSplitter/createChannelMerger (fail-soft: gain nối
       * thẳng bus/master, pan không áp).
       */
      upmix: GainNode | null;
      splitter: ChannelSplitterNode | null;
      gainL: GainNode | null;
      gainR: GainNode | null;
      merger: ChannelMergerNode | null;
      /**
       * Đợt 213 P2 — probe phát hiện mono/stereo: splitter riêng tap src
       * (trước upmix) → probeL/probeR (fftSize 512, chỉ đọc). Null khi
       * tạo thất bại (khi đó không phát hiện được → mặc định stereo).
       */
      probeSplitter: ChannelSplitterNode | null;
      probeL: AnalyserNode | null;
      probeR: AnalyserNode | null;
      /** Buffer RMS dùng chung cho 2 probe analyser (fftSize 512). */
      probeBuf: Float32Array | null;
      /** Trạng thái phát hiện mono/stereo của element này. */
      probe: MonoProbe;
      /** Hệ số upmix hiện tại: 1,0 (stereo/mặc định) hoặc 0,7071 (mono). */
      upmixFactor: number;
      /** Đợt 212 P2 — node đích hiện tại của merger/gain (bus track hoặc master). */
      out: AudioNode | null;
      /** Đợt 212 P2 — trackId của bus đích (null = master). Đổi track → nối lại. */
      busKey: string | null;
    }
  >();
  private levelBuf: Uint8Array | null = null;
  private lastLevelAt = -1;

  constructor(opts: AudioEngineOptions = {}) {
    this.opts = opts;
  }

  /** Graph đã sẵn sàng chưa. */
  get isReady(): boolean {
    return this.ctx !== null && this.master !== null;
  }

  /**
   * Đợt 192 P3 — AudioContext thật cho ReverseAudioPlayer (nối audio
   * đảo, S7c): player dùng CHUNG context với engine để không tạo
   * context thứ hai và để resume theo gesture đã có. Null khi graph
   * chưa mở — wiring khi đó bỏ qua (giữ mute), không tự tạo context.
   */
  getContext(): AudioContext | null {
    return this.ctx;
  }

  /**
   * Đợt 192 P3 — nút master cho audio đảo: player nối gain của nó vào
   * đây để audio đảo đi qua volume tổng + VU meter như mọi source
   * khác (thay vì thẳng ra destination). Null khi graph chưa mở.
   */
  getMasterNode(): GainNode | null {
    return this.master;
  }

  /**
   * Phase 9 (MixerMeter): AnalyserNode của master bus (SAU master gain,
   * TRƯỚC loa — đúng tín hiệu người dùng nghe, tức mix TỔNG của mọi element
   * đang phát trong preview). Null khi graph chưa mở (chưa bấm play lần nào
   * trong phiên — AudioContext chỉ được tạo từ user gesture).
   * Lưu ý: analyser này là mono-mix theo Web Audio (getByteTimeDomainData
   * trả về kênh đã mix), không tách được L/R — xem MARKERS_LIMITS.md.
   */
  getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  /**
   * Đợt 212 P2 — cặp analyser stereo thật (SAU master gain, TRƯỚC loa):
   * left = kênh 0, right = kênh 1 của master bus, tách bằng
   * ChannelSplitterNode. Trả null từng kênh khi graph chưa mở hoặc
   * context không hỗ trợ splitter (khi đó chỉ có meter mono cũ).
   * Analyser chỉ đọc (không nối ra destination) nên không đổi tiếng.
   */
  getStereoAnalysers(): { left: AnalyserNode | null; right: AnalyserNode | null } {
    return { left: this.analyserL, right: this.analyserR };
  }

  /**
   * Đợt 212 P2 — analyser của bus riêng 1 track (SAU pan + gain của
   * các element trên track, TRƯỚC master): meter per-track đo đúng mix
   * của track đó. Null khi track chưa từng phát trong phiên (bus chỉ
   * tạo khi có source active của track) hoặc graph chưa mở. Không tự
   * tạo bus — tránh tạo bus cho track chưa phát (meter idle là trung thực).
   */
  getTrackAnalyser(trackId: string): AnalyserNode | null {
    return this.trackBuses.get(trackId)?.analyser ?? null;
  }

  /**
   * Mở AudioContext + dựng graph. PHẢI gọi từ user gesture (nút play)
   * nếu không trình duyệt giữ context ở trạng thái "suspended".
   * Trả về true khi graph sẵn sàng (hoặc đã sẵn sàng từ trước).
   */
  ensure(): boolean {
    if (this.ctx && this.master) {
      if (this.ctx.state === "suspended") {
        void this.ctx.resume().catch(() => {
          /* trình duyệt vẫn chặn — chờ gesture tiếp theo */
        });
      }
      return true;
    }
    try {
      this.ctx = this.opts.createContext ? this.opts.createContext() : createAudioContext();
    } catch {
      this.ctx = null;
    }
    if (!this.ctx) return false;
    try {
      this.master = this.ctx.createGain();
      this.master.gain.value = 1;
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      // master → analyser → loa: VU meter đo đúng tín hiệu đầu ra
      this.master.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
      // Đợt 212 P2 — tap stereo: master → splitter → analyserL/R (chỉ
      // đọc, không nối ra destination). Fail-soft riêng: context thiếu
      // createChannelSplitter (mock cũ) thì bỏ qua, meter mono cũ vẫn chạy.
      try {
        this.splitter = this.ctx.createChannelSplitter(2);
        this.analyserL = this.ctx.createAnalyser();
        this.analyserL.fftSize = 2048;
        this.analyserR = this.ctx.createAnalyser();
        this.analyserR.fftSize = 2048;
        this.master.connect(this.splitter);
        this.splitter.connect(this.analyserL, 0);
        this.splitter.connect(this.analyserR, 1);
      } catch {
        this.splitter = null;
        this.analyserL = null;
        this.analyserR = null;
      }
    } catch {
      this.ctx = null;
      this.master = null;
      this.analyser = null;
      return false;
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
    return true;
  }

  /**
   * Đợt 212 P2 — bus riêng của 1 track (tạo lười khi có source active
   * đầu tiên của track): GainNode gain 1 → master, tap analyser riêng.
   * Null khi graph chưa mở (caller nối thẳng master).
   */
  private busFor(trackId: string): { bus: GainNode; analyser: AnalyserNode } | null {
    const hit = this.trackBuses.get(trackId);
    if (hit) return hit;
    if (!this.ctx || !this.master) return null;
    try {
      const bus = this.ctx.createGain();
      bus.gain.value = 1;
      const analyser = this.ctx.createAnalyser();
      analyser.fftSize = 2048;
      bus.connect(this.master);
      bus.connect(analyser);
      const rec = { bus, analyser };
      this.trackBuses.set(trackId, rec);
      return rec;
    } catch {
      return null;
    }
  }

  /** Lấy (hoặc tạo) GainNode cho 1 element. Null = không tạo được → dùng fallback. */
  private nodeFor(
    el: HTMLMediaElement,
    trackId?: string,
  ): {
    src: MediaElementAudioSourceNode;
    gain: GainNode;
    low: BiquadFilterNode;
    high: BiquadFilterNode;
    comp: DynamicsCompressorNode;
    voice: VoiceChain | null;
    upmix: GainNode | null;
    splitter: ChannelSplitterNode | null;
    gainL: GainNode | null;
    gainR: GainNode | null;
    merger: ChannelMergerNode | null;
    probeSplitter: ChannelSplitterNode | null;
    probeL: AnalyserNode | null;
    probeR: AnalyserNode | null;
    probeBuf: Float32Array | null;
    probe: MonoProbe;
    upmixFactor: number;
    out: AudioNode | null;
    busKey: string | null;
  } | null {
    const hit = this.nodes.get(el);
    if (hit) return hit;
    if (!this.ctx || !this.master) return null;
    try {
      // Mỗi element chỉ được createMediaElementSource 1 lần / 1 context (ném lỗi nếu lặp lại).
      const src = this.ctx.createMediaElementSource(el);
      // R1-076: chuỗi FX — lowshelf (bass ~100Hz) → highshelf (treble ~3000Hz)
      // → compressor → gain. Mặc định trung tính (không đổi tiếng).
      const low = this.ctx.createBiquadFilter();
      low.type = "lowshelf";
      low.frequency.value = 100;
      low.gain.value = 0;
      const high = this.ctx.createBiquadFilter();
      high.type = "highshelf";
      high.frequency.value = 3000;
      high.gain.value = 0;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = 0; // 0 dBFS = không nén (tắt)
      comp.ratio.value = 1; // 1:1 = không nén (tắt)
      const gain = this.ctx.createGain();
      gain.gain.value = 1;
      // Đợt 191 P1: voice chain chèn giữa compressor và gain (khớp thứ tự
      // render: ... → compressor → reverb → voice → volume). Fail-soft:
      // context thiếu createOscillator/createDelay (mock cũ) thì voice = null
      // và graph chạy tiếp không có voice — không phá bass/treble/compressor.
      let voice: VoiceChain | null = null;
      try {
        voice = createVoiceChain(this.ctx);
        // Đợt 196 P1: nâng cấp pitch sang TD-PSOLA khi AudioWorklet khả dụng.
        // Fire-and-forget: chain chạy bằng shifter 2-delay cũ cho tới khi
        // upgrade xong (setParams áp lại); thất bại thì giữ đường cũ.
        voice.upgradePitchToPsola().catch(() => undefined);
      } catch {
        voice = null;
      }
      // Đợt 213 P2 — balance chain sau gain (xem ghi chú ở record type):
      // upmix nhân đôi mono → stereo, splitter tách kênh, gainL/gainR áp
      // hệ số balance (update() tính mỗi frame), merger gộp lại stereo.
      // Fail-soft riêng: context thiếu createChannelSplitter/
      // createChannelMerger (mock cũ) thì cả cụm = null, gain nối thẳng
      // đích (pan không áp, không phá gain/FX — ghi rõ trong LIMITS).
      let upmix: GainNode | null = null;
      let splitter: ChannelSplitterNode | null = null;
      let gainL: GainNode | null = null;
      let gainR: GainNode | null = null;
      let merger: ChannelMergerNode | null = null;
      try {
        // Tạo splitter/merger trước (không phải GainNode) để khi context
        // cũ thiếu chúng thì chưa tạo GainNode thừa nào.
        splitter = this.ctx.createChannelSplitter(2);
        merger = this.ctx.createChannelMerger(2);
        upmix = this.ctx.createGain();
        upmix.channelCount = 2;
        upmix.channelCountMode = "explicit";
        upmix.gain.value = 1;
        gainL = this.ctx.createGain();
        gainL.gain.value = 1;
        gainR = this.ctx.createGain();
        gainR.gain.value = 1;
        gain.connect(upmix);
        upmix.connect(splitter);
        splitter.connect(gainL, 0);
        splitter.connect(gainR, 1);
        gainL.connect(merger, 0, 0);
        gainR.connect(merger, 0, 1);
      } catch {
        // Chưa nối gì ở điểm này (mọi connect đều sau khi tạo đủ node)
        // nên chỉ cần null cả cụm, không cần dọn nối dở.
        upmix = null;
        splitter = null;
        gainL = null;
        gainR = null;
        merger = null;
      }
      // Đợt 213 P2 — probe mono/stereo: tap src TRƯỚC upmix (upmix đã
      // nhân đôi mono nên probe sau upmix không còn phân biệt được).
      // Fail-soft riêng: tạo thất bại thì probe = null, mặc định stereo.
      let probeSplitter: ChannelSplitterNode | null = null;
      let probeL: AnalyserNode | null = null;
      let probeR: AnalyserNode | null = null;
      let probeBuf: Float32Array | null = null;
      try {
        probeSplitter = this.ctx.createChannelSplitter(2);
        probeL = this.ctx.createAnalyser();
        probeL.fftSize = 512;
        probeR = this.ctx.createAnalyser();
        probeR.fftSize = 512;
        probeBuf = new Float32Array(512);
        src.connect(probeSplitter);
        probeSplitter.connect(probeL, 0);
        probeSplitter.connect(probeR, 1);
      } catch {
        try {
          probeSplitter?.disconnect();
        } catch {
          /* mock thiếu disconnect — bỏ qua */
        }
        probeSplitter = null;
        probeL = null;
        probeR = null;
        probeBuf = null;
      }
      src.connect(low);
      low.connect(high);
      high.connect(comp);
      if (voice) {
        comp.connect(voice.input);
        voice.output.connect(gain);
      } else {
        comp.connect(gain);
      }
      // Đợt 212 P2 — đích: bus riêng của track (nếu có trackId) hoặc master.
      const busKey = trackId ?? null;
      const out: AudioNode = (trackId ? this.busFor(trackId)?.bus : null) ?? this.master;
      if (merger) {
        merger.connect(out);
      } else {
        gain.connect(out);
      }
      // Từ đây engine nắm toàn quyền gain — element không tự áp volume/mute nữa
      // (tránh nhân đôi với GainNode).
      el.volume = 1;
      el.muted = false;
      // ROUND44-Z2: giữ cả src (trước đây chỉ giữ 4 node hạ nguồn) để
      // releaseElement ngắt được toàn bộ chuỗi; nếu không, src vẫn nối
      // vào low và Map giữ element cũ sau khi pool drop nó.
      // Đợt 191 P1: giữ thêm voice chain (dispose trong releaseElement).
      // Đợt 213 P2: giữ thêm cụm balance + probe + đích (ngắt + nối lại
      // trong releaseElement/update).
      const rec = {
        src,
        gain,
        low,
        high,
        comp,
        voice,
        upmix,
        splitter,
        gainL,
        gainR,
        merger,
        probeSplitter,
        probeL,
        probeR,
        probeBuf,
        probe: { state: "unknown", quietFrames: 0 } as MonoProbe,
        upmixFactor: 1,
        out,
        busKey,
      };
      this.nodes.set(el, rec);
      return rec;
    } catch {
      return null;
    }
  }

  /**
   * ROUND44-Z2: gỡ toàn bộ graph của 1 element khỏi engine. Dùng khi
   * MediaPool.dropElement bỏ element cũ (phục hồi sau cạn cap seek đợt
   * 43 Y2): trước đây nodes Map giữ element + 4 node hạ nguồn, còn
   * MediaElementSourceNode (không được lưu) vẫn nối vào chuỗi — element
   * đã pause + gỡ src nên chỉ xuất im lặng, nhưng không bao giờ được
   * thu hồi cho tới dispose toàn cục; mỗi lần cạn cap rò thêm 5 node
   * (source + low + high + comp + gain) cho mỗi clip active. Nay ngắt
   * cả 5 node rồi xóa khỏi Map; lần update sau (element MỚI do pool
   * tạo lại, khác object) sẽ tạo source mới — đúng vì Web Audio chỉ
   * cho createMediaElementSource 1 lần / 1 element / 1 context, và
   * element cũ không bao giờ được dùng lại sau drop.
   * Trả true nếu element thực sự có node trong engine; element chưa
   * từng update (fallback el.volume, chưa có graph) → false, không ném.
   * An toàn khi gọi nhiều lần (lần 2 → false) và khi element đang phát:
   * chỉ gọi ở điểm pool đã pause + gỡ src (vòng lặp đã ngủ vì cạn cap),
   * không gọi trong lúc seek đang bay.
   */
  releaseElement(el: HTMLMediaElement): boolean {
    const rec = this.nodes.get(el);
    if (!rec) return false;
    this.nodes.delete(el);
    // Đợt 191 P1: voice chain tự ngắt toàn bộ node của nó (kể cả oscillator).
    try {
      rec.voice?.dispose();
    } catch {
      /* mock / đã dispose — bỏ qua */
    }
    // Đợt 213 P2: ngắt cả cụm balance pan (merger là nút nối chuỗi với
    // bus/master — ngắt nó là đủ để tách element khỏi đích) + probe.
    // gain giữ nguyên nối vào upmix nên không cần ngắt riêng.
    for (const n of [
      rec.merger,
      rec.gainL,
      rec.gainR,
      rec.splitter,
      rec.upmix,
      rec.probeSplitter,
      rec.probeL,
      rec.probeR,
    ]) {
      try {
        n?.disconnect();
      } catch {
        /* node mock / đã ngắt — bỏ qua */
      }
    }
    for (const n of [rec.src, rec.low, rec.high, rec.comp, rec.gain]) {
      try {
        n.disconnect();
      } catch {
        /* node mock / đã ngắt — bỏ qua */
      }
    }
    return true;
  }

  /**
   * Cập nhật gain cho mọi source đang active. Gọi mỗi frame từ vòng lặp preview.
   * - Có Web Audio: setTargetAtTime (mượt, không click).
   * - Không có Web Audio: fallback gán el.volume trực tiếp (hành vi cũ).
   *
   * R1-076: đồng thời cập nhật tham số FX (bass/treble/compressor) từ s.fx.
   * Đợt 191 P1: thêm voice (pitch/robot/telephone/echo) từ s.fx.voice.
   * Cùng 1 element chia sẻ cho nhiều clip → clip active đầu tiên thắng
   * (giới hạn kiến trúc đã ghi trong AUDIOPREVIEW_LIMITS.md).
   */
  update(sources: ActiveAudioSource[]): void {
    const seen = new Set<HTMLMediaElement>();
    for (const s of sources) {
      if (seen.has(s.el)) continue;
      seen.add(s.el);
      // Đợt 237 P1 — kẹp [0, 2], KHÔNG phải [0, 1]: hợp đồng
      // ActiveAudioSource.gain là 0..2 (computeClipGain cũng kẹp [0, 2]
      // vì track.volume tới 2) và render không kẹp trên
      // (volume='max(0,EXPR)'). Kẹp cũ [0, 1] cắt lặng gain > 1 của
      // preview (keyframe × trackVol 1.5 về 1.0) trong khi render áp đủ
      // 1.5 → parity lệch −3,52 dB (xem LIMITS P1-237 §2 + test
      // audioEngine237P1.test.ts). GainNode Web Audio nhận > 1 bình
      // thường (float, chỉ clip ở destination khi tổng vượt 0 dBFS).
      const g = clamp(s.gain, 0, 2);
      const n = this.nodeFor(s.el, s.trackId);
      if (n && this.ctx) {
        const t = this.ctx.currentTime;
        n.gain.gain.setTargetAtTime(g, t, GAIN_SMOOTHING_TC);
        // Đợt 213 P2 — balance pan (thay StereoPannerNode): hệ số
        // balancePanGains × upmixFactor (1,0 stereo / 0,7071 mono),
        // làm mượt như gain để không click khi kéo slider giữa lúc phát.
        // Probe mono/stereo trước rồi mới tính gain (để hệ số upmix
        // đúng ngay frame phát hiện ra mono).
        if (n.probeL && n.probeR && n.probeBuf) {
          try {
            n.probe = updateMonoProbe(
              n.probe,
              analyserRms(n.probeL, n.probeBuf),
              analyserRms(n.probeR, n.probeBuf),
            );
            n.upmixFactor = n.probe.state === "mono" ? MONO_UPMIX_GAIN : 1;
          } catch {
            /* analyser mock thiếu getFloatTimeDomainData — giữ hệ số cũ */
          }
        }
        if (n.gainL && n.gainR && n.merger) {
          const pg = balancePanGains(s.pan ?? 0);
          n.gainL.gain.setTargetAtTime(n.upmixFactor * pg.left, t, GAIN_SMOOTHING_TC);
          n.gainR.gain.setTargetAtTime(n.upmixFactor * pg.right, t, GAIN_SMOOTHING_TC);
          // Nối lại đích khi track đổi (element dùng chung qua các clip):
          // chỉ nối lại khi busKey đổi — không chạm connect mỗi frame.
          const wantKey = s.trackId ?? null;
          if (n.busKey !== wantKey && this.master) {
            const target: AudioNode =
              (wantKey ? this.busFor(wantKey)?.bus : null) ?? this.master;
            try {
              n.merger.disconnect();
              n.merger.connect(target);
              n.out = target;
              n.busKey = wantKey;
            } catch {
              /* mock thiếu disconnect/connect — giữ đích cũ, không phá tiếng */
            }
          }
        } else if (n.busKey !== (s.trackId ?? null) && this.master) {
          // Không có panner (fail-soft): gain nối thẳng đích — nối lại tương tự.
          const wantKey = s.trackId ?? null;
          const target: AudioNode =
            (wantKey ? this.busFor(wantKey)?.bus : null) ?? this.master;
          try {
            n.gain.disconnect();
            n.gain.connect(target);
            n.out = target;
            n.busKey = wantKey;
          } catch {
            /* mock thiếu disconnect/connect — giữ đích cũ */
          }
        }
        // R1-076: FX params — về trung tính khi clip không có effect.
        const fx = s.fx;
        n.low.gain.setTargetAtTime(clamp(fx?.bass ?? 0, -12, 12), t, GAIN_SMOOTHING_TC);
        n.high.gain.setTargetAtTime(clamp(fx?.treble ?? 0, -12, 12), t, GAIN_SMOOTHING_TC);
        const comp = fx?.compressor;
        n.comp.threshold.setTargetAtTime(
          comp ? clamp(comp.thresholdDb ?? -20, -60, 0) : 0,
          t,
          GAIN_SMOOTHING_TC,
        );
        n.comp.ratio.setTargetAtTime(comp ? clamp(comp.ratio ?? 4, 1, 20) : 1, t, GAIN_SMOOTHING_TC);
        n.comp.attack.setTargetAtTime(
          comp ? clamp((comp.attackMs ?? 20) / 1000, 0, 1) : 0.003,
          t,
          GAIN_SMOOTHING_TC,
        );
        n.comp.release.setTargetAtTime(
          comp ? clamp((comp.releaseMs ?? 250) / 1000, 0, 1) : 0.25,
          t,
          GAIN_SMOOTHING_TC,
        );
        // Đợt 191 P1: voice params — về bypass khi clip không có voice.
        // setParams tự resolve mặc định render (robot 25/0.6, echo 200/0.5).
        try {
          n.voice?.setParams(fx?.voice ?? null, t);
        } catch {
          /* chain mock thiếu method — bỏ qua, giữ tiếng không voice */
        }
      } else {
        // Fallback: chưa có graph (ensure() chưa gọi / thất bại).
        try {
          s.el.volume = g;
        } catch {
          /* element chưa sẵn sàng */
        }
      }
    }
    this.pumpLevel();
  }

  /** Âm lượng tổng 0..1. */
  setMasterVolume(v: number): void {
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(clamp(v, 0, 1), this.ctx.currentTime, 0.02);
    }
  }

  /** Đẩy 1 mẫu VU meter tới onLevel (throttle ~12Hz). */
  private pumpLevel(): void {
    if (!this.opts.onLevel || !this.analyser || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.lastLevelAt >= 0 && now - this.lastLevelAt < 1 / 12) return;
    this.lastLevelAt = now;
    if (!this.levelBuf || this.levelBuf.length !== this.analyser.fftSize) {
      this.levelBuf = new Uint8Array(this.analyser.fftSize);
    }
    try {
      this.analyser.getByteTimeDomainData(this.levelBuf);
    } catch {
      return;
    }
    let sum = 0;
    let peak = 0;
    for (let i = 0; i < this.levelBuf.length; i++) {
      const v = (this.levelBuf[i] - 128) / 128;
      sum += v * v;
      const a = Math.abs(v);
      if (a > peak) peak = a;
    }
    const rms = Math.sqrt(sum / this.levelBuf.length);
    this.opts.onLevel(clamp(rms, 0, 1), clamp(peak, 0, 1));
  }

  /** Dọn dẹp: đóng context, quên mọi node. */
  dispose(): void {
    this.nodes.clear();
    this.trackBuses.clear();
    this.levelBuf = null;
    if (sharedAudioEngine === this) sharedAudioEngine = null;
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.master = null;
    this.analyser = null;
    this.splitter = null;
    this.analyserL = null;
    this.analyserR = null;
    this.lastLevelAt = -1;
  }
}
