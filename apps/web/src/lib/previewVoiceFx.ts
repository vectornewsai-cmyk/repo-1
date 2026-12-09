/**
 * previewVoiceFx.ts — Voice effects cho PREVIEW (Đợt 191 P1, Editing Core).
 *
 * Đưa 4 hiệu ứng giọng của render (Phase 8 Q5) lên preview bằng Web Audio,
 * cùng tham số với render (resolve qua `resolveVoiceEffect` trong
 * packages/video-spec/src/audio.ts — 1 nguồn số chung).
 *
 * RENDER (server/render/src/voicefx.js + audioroute.js, FFmpeg 8.1.2, đo thật):
 *   chain sau reverb, trước volume: pitch → robot → telephone → echo
 *   - pitch n semitone → `rubberband=tempo=1:pitch=2^(n/12)` (đổi cao độ, giữ tempo)
 *   - robot {rate, depth} (mặc định 25 Hz / 0.6) → `vibrato=f=rate:d=depth`
 *   - telephone → `highpass=f=300,lowpass=f=3400` (Butterworth bậc 2)
 *   - echo {delayMs, decay} (mặc định 200 ms / 0.5) →
 *     `aecho=in_gain=0.8:out_gain=0.9:delays=X:decays=Y` (1 tap)
 *     Công thức thật (đo bằng impulse): out = 0.9 × (0.8 × in + decay × in(t−delay)).
 *
 * PREVIEW (chuỗi node trong module này, cùng thứ tự pitch → robot → telephone → echo):
 *   - pitch: TD-PSOLA qua AudioWorklet (psolaWorkletSource.ts, đợt 196 P1) —
 *     đường chính khi upgradePitchToPsola() thành công; fallback là
 *     pitch-shifter 2 đường delay (không có node pitch-shift gốc trong
 *     Web Audio; `playbackRate` đổi cả tempo nên KHÔNG dùng được — sẽ lệch sync).
 *     Xem `createPitchShifter` để biết cơ chế + giới hạn của fallback.
 *     PSOLA triệt artifact AM dạng răng lược của shifter cũ (AM 0,72 ở
 *     440 Hz → ≤0,32 trên lưới harmonic; xem LIMITS đợt 196 P1).
 *     Đợt 197 P1: n = −12 (r = 0,5 — PSOLA đơn lock, output = input) có
 *     sẵn TWO-STAGE (2 tầng r1 = √0,5 ≈ 0,7071 = −6 st — cùng cách sửa với
 *     core offline psola.ts). Đợt 197–203 two-stage bị
 *     CHẶN về shifter 2-delay cũ (PSOLA_MINUS12_USE_FALLBACK = true,
 *     quyết (a2)-196): two-stage sửa được lock ở core/render nhưng ở
 *     preview vẫn còn 3/10 điểm −12 fail thước toàn phổ, còn fallback
 *     dịch đúng cả hai thước 5/5 — xem LIMITS đợt 197 P1. Đợt 204 P1:
 *     CHẶN ĐÃ BỎ (cờ flip thành false theo quyết (a2)-203, sau khi P4-204
 *     xác nhận N12a-wide 20/20 trên headed JSON P1-203; worklet notch
 *     ĐẠT 4/4 thước + Mai Anh dH3 2,38 — xem LIMITS đợt 204 P1 §7).
 *     Dựng chuỗi worklet thất bại → mọi pitch rơi
 *     về shifter cũ — không bao giờ im-lặng-sai (quyết (a2)-196).
 *   - robot: DelayNode, delayTime = depth×2.7ms × (1 + sin(2π·rate·t)) — độ lệch
 *     delay suy từ đo thật FFmpeg vibrato (sideband β≈4.5 ở 440 Hz, depth 0.6).
 *   - telephone: BiquadFilter highpass 300 Hz + lowpass 3400 Hz, Q = 1/√2
 *     (Butterworth bậc 2 — khớp FFmpeg; Q mặc định 1 của Web Audio KHÔNG khớp),
 *     đường wet nhân thêm TELEPHONE_WET_GAIN_COMP = 0,76 (bù bướu RBJ, đợt 193).
 *   - echo: DelayNode 1 tap (không feedback) + dry = 0.8×0.9, wet = 0.9×decay.
 *
 * Mỗi stage có đường dry/wet riêng nên khi tắt là bypass THẬT (không trễ,
 * không đổi màu tiếng); khi bật thì dry = 0 (robot/telephone) hoặc dry theo
 * công thức aecho (echo). Tham số cập nhật bằng setTargetAtTime (không nối
 * lại graph khi đổi preset).
 *
 * Fail-soft: mọi node đều tạo trong createVoiceChain; nếu context thiếu
 * method (mock cũ, trình duyệt lạ) thì ném — audioEngine bắt và chạy tiếp
 * không có voice (giữ nguyên hành vi cũ).
 */
import {
  resolveVoiceEffect,
  hasVoiceEffect,
  VOICE_ECHO_IN_GAIN,
  VOICE_ECHO_OUT_GAIN,
  type ResolvedVoiceEffect,
  type VoiceEffect,
} from "@repo-1/video-spec";
import { PSOLA_WORKLET_SOURCE } from "./psolaWorkletSource.ts";

export { hasVoiceEffect };
export type { ResolvedVoiceEffect, VoiceEffect };

/** Cửa sổ pitch-shifter (giây) — độ dài 1 hạt delay (xem createPitchShifter).
 *  Đợt 193 P1: 0,04 → 0,08 — khoảng răng lược f_LFO = |r−1|/W nhỏ một nửa nên
 *  sai số lượng tử hoá cao độ giảm một nửa (đo thật §3 LIMITS đợt 193); giá
 *  là trễ trung bình W/2 ≈ 40 ms khi pitch bật (trước ≈ 20 ms). */
export const PITCH_WINDOW_S = 0.08;
/** Bù biên độ sóng saw PeriodicWave của Chrome: độ dốc hiệu dụng đo được 43/s
 *  thay vì 50/s lý tưởng (chuẩn hoá PeriodicWave, Chrome 158) → tỉ lệ dịch
 *  thiếu ~14% nếu không bù. Hệ số = 50/43 ≈ 1.163. Nhân vào saw gains. */
export const SAW_GAIN_COMP = 50 / 43;
/**
 * Độ lệch delay của robot ở depth = 1 (giây, nửa biên độ).
 * Suy từ đo thật FFmpeg vibrato f=25/d=0.6 trên sine 440 Hz: sideband
 * J1/J0 ≈ 0.5 → chỉ số điều chế β ≈ 4.5 → biên độ delay A = β/(2π·440)
 * ≈ 1.6 ms ở depth 0.6, tức ≈ 2.7 ms ở depth 1. Đây là xấp xỉ (hình dạng
 * sóng điều chế chính xác của FFmpeg không có tài liệu), không phải khớp mẫu.
 */
export const ROBOT_DELAY_EXCURSION_S = 0.0027;
/** Telephone: highpass 300 Hz (render). */
export const TELEPHONE_HP_HZ = 300;
/** Telephone: lowpass 3400 Hz (render). */
export const TELEPHONE_LP_HZ = 3400;
/** Q cho Butterworth bậc 2 (FFmpeg highpass/lowpass) — Q mặc định 1 KHÔNG khớp. */
export const BUTTERWORTH_Q = 1 / Math.SQRT2;
/** Telephone: bù scalar đường wet (đợt 193 P1, parent duyệt §14.2-192).
 *  Biquad RBJ của Chrome có bướu cộng hưởng gần fc (gain tới +54% tại điểm
 *  cắt so với Butterworth analog của FFmpeg — đo thật đợt 192); g = 0,76 là
 *  tối ưu minimax trên 9 điểm tần số, sai tối đa 54% → 18,5% (100 Hz −18%,
 *  440 Hz +3%, 1000 Hz −16%, 5000 Hz +1%). Nhân vào gain telWet; giữ nguyên
 *  Q = 1/√2 và fc 300/3400 đúng render. Bar ≤2 dB VẪN ĐỨNG: sau bù max |Δ|
 *  vẫn 2,60 dB @440 Hz (đo P4-192) nên telephone CHƯA đạt bar, chỉ cải thiện. */
export const TELEPHONE_WET_GAIN_COMP = 0.76;
/** Hằng số làm mượt tham số (giây) — khớp GAIN_SMOOTHING_TC của audioEngine. */
export const VOICE_FX_SMOOTHING_TC = 0.01;
/**
 * Ngưỡng "gần tỉ lệ nguyên 0,5" để bật two-stage PSOLA (n ≈ −12) — khớp
 * INTEGER_RATIO_EPS trong psola.ts (core offline). |ratio − 0,5| < 0,01
 * tương đương n trong (−12,35, −11,66) st.
 */
export const PSOLA_INTEGER_RATIO_EPS = 0.01;
/** true khi tỉ lệ cần two-stage (gần 0,5 — PSOLA đơn lock, output = input). */
export function isPsolaTwoStageRatio(ratio: number): boolean {
  return Number.isFinite(ratio) && Math.abs(ratio - 0.5) < PSOLA_INTEGER_RATIO_EPS;
}
/** Tỉ lệ mỗi tầng của two-stage: r1 = √r (ở r = 0,5 → 0,7071 = −6 st). */
export function psolaStageRatio(ratio: number): number {
  return Math.sqrt(ratio);
}
/**
 * Chặn n ≈ −12 về shifter 2-delay cũ (quyết (a2)-196, đợt 197 P1).
 * Mặc định FALSE từ đợt 204 P1 — FLIP theo quyết (a2)-203 của parent
 * (sau khi P4-204 xác nhận N12a-wide 20/20 trên headed JSON P1-203 —
 * LIMITS P4-204 §1.2 + .done 06:26Z; caveat: 2 run giống hệt nên bằng chứng
 * độc lập thực chất 10 điểm, như 202/203): worklet notch ĐẠT 4/4 thước
 * (dH3 2,0; H3>H1 14/243; |errSt| 0,161 st; H2−H1 −3,8 dB — đợt 203 P1)
 * + headed −12 errSt 0,01–0,03 st cả 2 run; Mai Anh dH3 theo clip 4,59 →
 * 2,38 sau tách cap notch lane 1 = 8 / lane 2 = 20 (đợt 204 P1 — 243 khung
 * giọng thật, |errSt| pooled 0,145, H2−H1 −4,07). Two-stage PSOLA sửa được
 * lock ở CORE/RENDER (10/10 cả hai thước — sim-197 + render E2E) và nay ở
 * PREVIEW cũng đủ thước nên chặn được bỏ. Rollback 1 dòng: đặt lại true.
 * Chỉ đổi qua setPsolaMinus12Fallback (để test khóa cả hai nhánh).
 */
export let PSOLA_MINUS12_USE_FALLBACK = false;
/** Đổi chế độ chặn −12 (mặc định false từ đợt 204 P1 — xem PSOLA_MINUS12_USE_FALLBACK). */
export function setPsolaMinus12Fallback(v: boolean): void {
  PSOLA_MINUS12_USE_FALLBACK = v;
}
/** Two-stage có hiệu lực cho tỉ lệ này không (sau khi trừ chặn fallback). */
export function psolaEffectiveTwoStage(ratio: number): boolean {
  return isPsolaTwoStageRatio(ratio) && !PSOLA_MINUS12_USE_FALLBACK;
}

/**
 * Interface tối thiểu của AudioContext mà module này cần — để test Node
 * truyền mock context mà không cần Web Audio thật. AudioContext thật thỏa
 * mãn interface này về mặt cấu trúc.
 */
export interface VoiceFxAudioContext {
  readonly currentTime: number;
  createGain(): GainNode;
  createDelay(maxDelayTime?: number): DelayNode;
  createBiquadFilter(): BiquadFilterNode;
  createOscillator(): OscillatorNode;
  createPeriodicWave(real: Float32Array, imag: Float32Array): PeriodicWave;
  /** AudioWorklet (trình duyệt thật / OfflineAudioContext). Thiếu → pitch
   *  dùng shifter 2-delay cũ (fallback, xem upgradePitchToPsola). */
  audioWorklet?: { addModule(url: string): Promise<void> };
}

/** Các node bên trong 1 VoiceChain — expose để test assert tham số. */
export interface VoiceChainNodes {
  /** Đầu vào từng stage (nối tiếp: input → pitchIn → robotIn → telIn → echoIn → output). */
  pitchIn: GainNode;
  robotIn: GainNode;
  telIn: GainNode;
  echoIn: GainNode;
  // Pitch shifter (2-delay, fallback).
  pitchDry: GainNode;
  pitchDelayA: DelayNode;
  pitchDelayB: DelayNode;
  pitchXfadeA: GainNode;
  pitchXfadeB: GainNode;
  pitchSawGainA: GainNode;
  pitchSawGainB: GainNode;
  pitchXfadeModA: GainNode;
  pitchXfadeModB: GainNode;
  pitchOscA: OscillatorNode;
  pitchOscB: OscillatorNode;
  pitchOscCos: OscillatorNode;
  /** Cổng ra của worklet PSOLA (gain 0 khi chưa upgrade / pitch tắt). */
  psolaOut: GainNode;
  // Robot.
  robotDry: GainNode;
  robotWet: GainNode;
  robotDelay: DelayNode;
  robotLfoGain: GainNode;
  robotOsc: OscillatorNode;
  // Telephone.
  telDry: GainNode;
  telWet: GainNode;
  telHp: BiquadFilterNode;
  telLp: BiquadFilterNode;
  // Echo.
  echoDry: GainNode;
  echoWet: GainNode;
  echoDelay: DelayNode;
}

/** Chuỗi voice-effect cho 1 element: input → [pitch → robot → telephone → echo] → output. */
export interface VoiceChain {
  input: GainNode;
  output: GainNode;
  nodes: VoiceChainNodes;
  /** Áp preset voice (null = tắt hết). An toàn khi gọi mỗi frame. */
  setParams(voice: VoiceEffect | null | undefined, when?: number): void;
  /**
   * Nâng cấp stage pitch sang TD-PSOLA (AudioWorklet, psolaWorkletSource.ts).
   * Bất đồng bộ (addModule); thất bại hoặc context không có AudioWorklet thì
   * trả false và GIỮ shifter 2-delay cũ — không phá tiếng đang chạy.
   * Gọi 1 lần sau createVoiceChain (audioEngine / đo headed); gọi lại là no-op.
   * @param initialRatio tỉ lệ cao độ mở đầu (processorOptions — bắt buộc cho
   * OfflineAudioContext vì port message có thể tới sau khi render xong).
   */
  upgradePitchToPsola(initialRatio?: number): Promise<boolean>;
  /** PSOLA đã active chưa (để test / đo headed khẳng định đúng đường đi). */
  isPsolaActive(): boolean;
  /**
   * PSOLA đang chạy two-stage (1 node 2 lane nội bộ, đợt 203 P1) không — true khi pitch ≈ −12
   * (r ≈ 0,5). Để test / đo headed khẳng định đúng đường đi.
   */
  isPsolaTwoStage(): boolean;
  /** Xoá trạng thái streaming của worklet (sau seek) — no-op khi chưa upgrade. */
  resetPitchState(): void;
  /** Dừng oscillator + ngắt toàn bộ node. */
  dispose(): void;
}

function setParam(param: AudioParam, value: number, when: number, tc = VOICE_FX_SMOOTHING_TC): void {
  param.setTargetAtTime(value, when, tc);
}

/**
 * Sóng sawtooth tăng (dùng cho pitch-shifter).
 * Chuỗi Fourier ĐÚNG của sawtooth tăng f(θ)=θ/π−1: hệ số sin b_k = −2/(π·k)
 * (tất cả đều âm — KHÔNG có dấu (−1)^k; bản cũ dùng (2/π)(−1)^k/k đã sai
 * ở các sóng hài chẵn, sóng méo nặng — đo thật trên Chromium: sóng cũ cho
 * ra toàn nhiễu, xem LIMITS đợt 191 P1 §5.2).
 * Số sóng hài 64: đủ mịn, đồng thời làm mềm bước nhảy delay tại điểm wrap
 * (điểm này đã bị crossfade triệt về 0 nên không nghe thấy click).
 * Lưu ý: Chrome chuẩn hoá PeriodicWave (đỉnh ≈ 0.86 thay vì 1.0) — xem
 * SAW_GAIN_COMP trong setParams (bù chuẩn hoá PeriodicWave, đo 43/s thay vì 50/s).
 */
function risingSawWave(ctx: VoiceFxAudioContext, harmonics = 64): PeriodicWave {
  const real = new Float32Array(harmonics + 1);
  const imag = new Float32Array(harmonics + 1);
  for (let k = 1; k <= harmonics; k++) {
    imag[k] = -2 / (Math.PI * k);
  }
  return ctx.createPeriodicWave(real, imag);
}

/**
 * Sóng sawtooth tăng lệch nửa chu kỳ (đường delay thứ hai).
 * f(θ) = sawA(θ+π) — sóng hài k nhân thêm (−1)^k: imag[k] = −2·(−1)^k/(π·k).
 * Kiểm chứng: 0 ở θ=0, +0.5 ở θ=π/2, +1 ngay trước θ=π (điểm wrap của nó).
 */
function shiftedSawWave(ctx: VoiceFxAudioContext, harmonics = 64): PeriodicWave {
  const real = new Float32Array(harmonics + 1);
  const imag = new Float32Array(harmonics + 1);
  for (let k = 1; k <= harmonics; k++) {
    imag[k] = (-2 / (Math.PI * k)) * (k % 2 === 0 ? 1 : -1);
  }
  return ctx.createPeriodicWave(real, imag);
}

/** Sóng cos (crossfade): real[1] = 1, còn lại 0. */
function cosWave(ctx: VoiceFxAudioContext): PeriodicWave {
  const real = new Float32Array(2);
  const imag = new Float32Array(2);
  real[1] = 1;
  return ctx.createPeriodicWave(real, imag);
}

/**
 * Pitch-shifter 2 đường delay (kỹ thuật cổ điển, chỉ dùng node Web Audio gốc).
 *
 * Nguyên lý: đường delay có delayTime giảm tuyến tính từ W về 0 trong chu kỳ T
 * sẽ nâng cao độ lên hệ số (1 + W/T); tăng tuyến tính thì hạ xuống (1 − W/T).
 * Với tỉ lệ cao độ r = 2^(n/12) và cửa sổ W: tần số LFO f = |r−1|/W.
 * Hai đường delay lệch nhau nửa chu kỳ, crossfade bằng cos để triệt bước nhảy
 * khi delay quay vòng (gain của đường đang wrap = 0 đúng tại điểm wrap).
 * Ba oscillator (2 saw + 1 cos) chạy CÙNG tần số f và start cùng lúc bằng sóng
 * PeriodicWave có pha cố định — đổi f thì pha tương đối vẫn giữ nguyên.
 *
 * Giới hạn trung thực (đo bằng OfflineAudioContext — xem LIMITS đợt 191 P1):
 * - Không phải phase-vocoder như rubberband: có điều chế biên độ ở tần số LFO
 *   (nghe như rung nhẹ/tremolo) và méo pha trên âm đa âm; cao độ chính vẫn đo
 *   được đúng hệ số 2^(n/12) ở tần số trội.
 * - Trễ thêm trung bình W/2 (≈40 ms, W = 0,08 s từ đợt 193) khi pitch đang bật (đường wet qua delay).
 * - `playbackRate` KHÔNG phải giải pháp thay thế: nó đổi cả tempo → lệch sync
 *   preview (video chạy đúng tốc độ, tiếng chạy khác tốc độ).
 */
function createPitchShifter(
  ctx: VoiceFxAudioContext,
  input: GainNode,
  output: GainNode,
): {
  dry: GainNode;
  delayA: DelayNode;
  delayB: DelayNode;
  xfadeA: GainNode;
  xfadeB: GainNode;
  sawGainA: GainNode;
  sawGainB: GainNode;
  xfadeModA: GainNode;
  xfadeModB: GainNode;
  oscA: OscillatorNode;
  oscB: OscillatorNode;
  oscCos: OscillatorNode;
} {
  const dry = ctx.createGain();
  dry.gain.value = 1;
  input.connect(dry);
  dry.connect(output);

  const delayA = ctx.createDelay(0.1);
  delayA.delayTime.value = PITCH_WINDOW_S / 2;
  const delayB = ctx.createDelay(0.1);
  delayB.delayTime.value = PITCH_WINDOW_S / 2;
  input.connect(delayA);
  input.connect(delayB);

  const xfadeA = ctx.createGain();
  xfadeA.gain.value = 0;
  const xfadeB = ctx.createGain();
  xfadeB.gain.value = 0;
  delayA.connect(xfadeA);
  delayB.connect(xfadeB);
  xfadeA.connect(output);
  xfadeB.connect(output);

  // LFO saw → gain (±W/2, dấu theo chiều shift) → delayTime.
  const sawGainA = ctx.createGain();
  sawGainA.gain.value = 0;
  const sawGainB = ctx.createGain();
  sawGainB.gain.value = 0;
  const oscA = ctx.createOscillator();
  oscA.setPeriodicWave(risingSawWave(ctx));
  oscA.frequency.value = 0;
  const oscB = ctx.createOscillator();
  oscB.setPeriodicWave(shiftedSawWave(ctx));
  oscB.frequency.value = 0;
  oscA.connect(sawGainA);
  oscB.connect(sawGainB);
  sawGainA.connect(delayA.delayTime);
  sawGainB.connect(delayB.delayTime);

  // Crossfade cos → gain (∓0.5·wet) → xfade.gain (giá trị gốc 0.5·wet).
  const xfadeModA = ctx.createGain();
  xfadeModA.gain.value = 0;
  const xfadeModB = ctx.createGain();
  xfadeModB.gain.value = 0;
  const oscCos = ctx.createOscillator();
  oscCos.setPeriodicWave(cosWave(ctx));
  oscCos.frequency.value = 0;
  oscCos.connect(xfadeModA);
  oscCos.connect(xfadeModB);
  xfadeModA.connect(xfadeA.gain);
  xfadeModB.connect(xfadeB.gain);

  oscA.start();
  oscB.start();
  oscCos.start();
  return {
    dry,
    delayA,
    delayB,
    xfadeA,
    xfadeB,
    sawGainA,
    sawGainB,
    xfadeModA,
    xfadeModB,
    oscA,
    oscB,
    oscCos,
  };
}

/**
 * Dựng chuỗi voice-effect đầy đủ (pitch → robot → telephone → echo).
 * Các stage nối tiếp nhau qua GainNode trung gian; input/output là 2 đầu
 * để audioEngine chèn vào giữa compressor và gain (khớp thứ tự render).
 * Mọi oscillator start ngay khi tạo (chạy nền, không tốn tiếng khi bypass).
 *
 * Fail-soft: kiểm tra method TRƯỚC khi tạo node nào — context thiếu
 * createOscillator/createDelay/createPeriodicWave (mock cũ) thì ném NGAY,
 * không rò node nào (tạo dở rồi ném sẽ để lại GainNode mồ côi trong ctx).
 */
export function createVoiceChain(ctx: VoiceFxAudioContext): VoiceChain {
  if (
    typeof ctx.createOscillator !== "function" ||
    typeof ctx.createDelay !== "function" ||
    typeof ctx.createPeriodicWave !== "function" ||
    typeof ctx.createBiquadFilter !== "function" ||
    typeof ctx.createGain !== "function"
  ) {
    throw new Error("previewVoiceFx: AudioContext thiếu method (cần Oscillator/Delay/PeriodicWave/Biquad/Gain)");
  }
  const input = ctx.createGain();
  const output = ctx.createGain();

  // Stage nối tiếp: mỗi stage là 1 GainNode input riêng.
  const pitchIn = ctx.createGain();
  const robotIn = ctx.createGain();
  const telIn = ctx.createGain();
  const echoIn = ctx.createGain();
  input.connect(pitchIn);
  // pitch.output → robotIn, robot.output → telIn, ... nối ở dưới sau khi tạo stage.

  const pitch = createPitchShifter(ctx, pitchIn, robotIn);

  // Đợt 196 P1: cổng ra worklet PSOLA — nối sẵn vào robotIn (gain 0 cho tới
  // khi upgrade thành công; khi đó pitchIn → worklet → psolaOut → robotIn).
  const psolaOut = ctx.createGain();
  psolaOut.gain.value = 0;
  psolaOut.connect(robotIn);

  // Robot: dry + (delay có LFO sine) wet.
  const robotDry = ctx.createGain();
  robotDry.gain.value = 1;
  const robotWet = ctx.createGain();
  robotWet.gain.value = 0;
  const robotDelay = ctx.createDelay(0.01);
  robotDelay.delayTime.value = 0;
  const robotLfoGain = ctx.createGain();
  robotLfoGain.gain.value = 0;
  const robotOsc = ctx.createOscillator();
  robotOsc.type = "sine";
  robotOsc.frequency.value = 0;
  robotOsc.connect(robotLfoGain);
  robotLfoGain.connect(robotDelay.delayTime);
  robotIn.connect(robotDry);
  robotIn.connect(robotDelay);
  robotDelay.connect(robotWet);
  robotDry.connect(telIn);
  robotWet.connect(telIn);
  robotOsc.start();

  // Telephone: dry + (highpass 300 → lowpass 3400) wet.
  const telDry = ctx.createGain();
  telDry.gain.value = 1;
  const telWet = ctx.createGain();
  telWet.gain.value = 0;
  const telHp = ctx.createBiquadFilter();
  telHp.type = "highpass";
  telHp.frequency.value = TELEPHONE_HP_HZ;
  telHp.Q.value = BUTTERWORTH_Q;
  const telLp = ctx.createBiquadFilter();
  telLp.type = "lowpass";
  telLp.frequency.value = TELEPHONE_LP_HZ;
  telLp.Q.value = BUTTERWORTH_Q;
  telIn.connect(telDry);
  telIn.connect(telHp);
  telHp.connect(telLp);
  telLp.connect(telWet);
  telDry.connect(echoIn);
  telWet.connect(echoIn);

  // Echo: dry (inGain×outGain khi bật) + delay 1 tap wet (outGain×decay).
  const echoDry = ctx.createGain();
  echoDry.gain.value = 1;
  const echoWet = ctx.createGain();
  echoWet.gain.value = 0;
  const echoDelay = ctx.createDelay(1.0);
  echoDelay.delayTime.value = 0;
  echoIn.connect(echoDry);
  echoIn.connect(echoDelay);
  echoDelay.connect(echoWet);
  echoDry.connect(output);
  echoWet.connect(output);

  const nodes: VoiceChainNodes = {
    pitchIn,
    robotIn,
    telIn,
    echoIn,
    pitchDry: pitch.dry,
    pitchDelayA: pitch.delayA,
    pitchDelayB: pitch.delayB,
    pitchXfadeA: pitch.xfadeA,
    pitchXfadeB: pitch.xfadeB,
    pitchSawGainA: pitch.sawGainA,
    pitchSawGainB: pitch.sawGainB,
    pitchXfadeModA: pitch.xfadeModA,
    pitchXfadeModB: pitch.xfadeModB,
    pitchOscA: pitch.oscA,
    pitchOscB: pitch.oscB,
    pitchOscCos: pitch.oscCos,
    psolaOut,
    robotDry,
    robotWet,
    robotDelay,
    robotLfoGain,
    robotOsc,
    telDry,
    telWet,
    telHp,
    telLp,
    echoDry,
    echoWet,
    echoDelay,
  };

  // Trạng thái PSOLA (đợt 196 P1, two-stage đợt 197 P1, 1 node 2-lane đợt
  // 203 P1) — đóng trong closure của chain. Chuỗi worklet luôn là 1 node:
  // thường (1 lane) hoặc two-stage (1 node 2 lane nội bộ, pitch ≈ −12):
  // pitchIn → node → psolaOut.
  let psolaNodes: AudioWorkletNode[] = [];
  let psolaActive = false;
  let psolaTwoStage = false;
  let psolaTried = false;
  let psolaBlobUrl: string | null = null;
  let lastVoice: VoiceEffect | null | undefined = null;
  /**
   * Tỉ lệ TỔNG mà các node worklet đang giữ (đợt 203 P1: trước đây là tỉ lệ
   * per-stage √ratio — xem buildPsolaChain) — khởi tạo lúc dựng chuỗi qua
   * processorOptions (đồng bộ, không qua message). Đợt 199 P1 (F-198-P1-2
   * / F-198-P4-2): postPsolaRatio chỉ post khi tỉ lệ thực sự đổi (xem dưới).
   */
  let psolaRatio = 1;

  /**
   * Tạo 1 node worklet PSOLA với tỉ lệ mở đầu (đồng bộ — module đã nạp).
   * Đợt 202 P1: `notchH3` bật post-filter triệt H3 trong node; `notchDeboost`
   * chỉ cho node CUỐI của chuỗi two-stage −12 — input nó đã mang chữ ký H3
   * do node đầu áp đặt nên phải trừ chữ ký trước khi tính độ sâu (xem
   * LIMITS 202 P1 §4: node 2-only dH3 10,1 → cả 2 node + deboost 6,0).
   * Node đầu notch thích ứng thường (input nó là tín hiệu gốc, chưa boost).
   * Đợt 203 P1: two-stage chỉ còn 1 node duy nhất — processor chạy 2 lane
   * nội bộ, lane 2 kế thừa chu kỳ từ lane 1 (xem psolaWorkletSource.ts);
   * `ratio` truyền vào là TỈ LỆ TỔNG (0,5), processor tự tách 2 tầng.
   * `twoStage=true` + `notchH3`/`notchDeboost` áp cho cả 2 lane (lane 1:
   * notch thường; lane 2: notch + deboost).
   */
  function makePsolaNode(
    ratio: number,
    notchH3 = false,
    notchDeboost = false,
    twoStage = false,
  ): AudioWorkletNode {
    return new AudioWorkletNode(ctx as unknown as BaseAudioContext, "psola-pitch", {
      numberOfInputs: 1,
      numberOfOutputs: 1,
      outputChannelCount: [1],
      processorOptions: {
        ratio: Number.isFinite(ratio) && ratio > 0 ? ratio : 1,
        notchH3,
        notchDeboost,
        twoStage,
      },
    });
  }
  /** Ngắt + bỏ chuỗi worklet hiện tại (không động tới psolaActive). */
  function teardownPsolaChain(): void {
    for (const n of psolaNodes) {
      try {
        n.disconnect();
      } catch {
        /* đã ngắt — bỏ qua */
      }
    }
    psolaNodes = [];
  }
  /**
   * Dựng chuỗi worklet cho tỉ lệ `ratio`: 1 node two-stage nội bộ (2 lane,
   * đợt 203 P1) khi tỉ lệ ≈ −12, 1 node thường khi khác. Trả false khi dựng
   * thất bại (caller rơi về shifter 2-delay cũ — không bao giờ im-lặng-sai
   * ở −12).
   */
  function buildPsolaChain(ratio: number): boolean {
    const twoStage = psolaEffectiveTwoStage(ratio);
    const fresh: AudioWorkletNode[] = [];
    try {
      // Đợt 203 P1: two-stage = 1 node duy nhất với processorOptions
      // {ratio: TỔNG 0,5, twoStage: true, notchH3: true, notchDeboost: true}
      // (lane 1 notch thường, lane 2 notch + deboost — như 2 node cũ).
      fresh.push(
        twoStage
          ? makePsolaNode(ratio, true, true, true)
          : makePsolaNode(ratio, false, false, false),
      );
    } catch {
      for (const n of fresh) {
        try {
          n.disconnect();
        } catch {
          /* bỏ qua */
        }
      }
      return false;
    }
    teardownPsolaChain();
    try {
      pitchIn.connect(fresh[0]);
      for (let i = 0; i + 1 < fresh.length; i++) fresh[i].connect(fresh[i + 1]);
      fresh[fresh.length - 1].connect(psolaOut);
    } catch {
      for (const n of fresh) {
        try {
          n.disconnect();
        } catch {
          /* bỏ qua */
        }
      }
      return false;
    }
    psolaNodes = fresh;
    psolaTwoStage = twoStage;
    psolaActive = true;
    // Node vừa dựng với tỉ lệ TỔNG qua processorOptions (đồng bộ) — ghi lại
    // làm mốc để postPsolaRatio chỉ post khi tỉ lệ thực sự đổi (đợt 199 P1).
    // Đợt 203 P1: psolaRatio nay là TỈ LỆ TỔNG (trước đây là tỉ lệ per-stage
    // √ratio — node two-stage cũ nhận stageRatio qua port; node mới nhận
    // tỉ lệ tổng và tự tách 2 lane nên phải post tỉ lệ tổng).
    psolaRatio = ratio;
    return true;
  }
  /**
   * Gửi tỉ lệ TỔNG tới mọi node trong chuỗi (node two-stage tự tách 2 tầng;
   * node thường dùng trực tiếp).
   *
   * Đợt 199 P1 — SỬA F-198-P1-2 + F-198-P4-2 (cold-start transient): CHỈ post
   * khi tỉ lệ thực sự đổi so với tỉ lệ node đang giữ. Bản cũ post
   * mọi lần setParams, kể cả {ratio:1} từ setParams(null) trong
   * upgradePitchToPsola — message mâu thuẫn với processorOptions (node vừa
   * dựng với tỉ lệ tổng). Ở OfflineAudioContext, message đó có thể được
   * xử lý GIỮA render trong khi message sửa lại {ratio:tổng} không
   * bao giờ tới (worklet thread render offline back-to-back không nhường
   * message queue) → node kẹt ratio=1 CẢ CLIP, ra không dịch. Đo Node tái
   * hiện đúng từng số chữ ký lạnh (220/−12 cả hai node kẹt: band 119.9 /
   * wide 220.8 / errSt 1.50 / AM 0.05; một node kẹt ở 440/−12: band 268.4 /
   * wide 311.7 / errSt 3.44; single-stage kẹt ở 220/−7: band 180.4 /
   * wide 220.4 / errSt 3.56 — khớp JSON headed thô đợt 198). Sau sửa này,
   * chuỗi dựng đúng tỉ lệ qua processorOptions và KHÔNG post gì thêm khi
   * tỉ lệ không đổi — đúng cả khi KHÔNG message nào tới trong lúc render.
   */
  function postPsolaRatio(ratio: number): void {
    if (!Number.isFinite(ratio) || ratio <= 0) return;
    if (Math.abs(ratio - psolaRatio) < 1e-9) return;
    psolaRatio = ratio;
    for (const n of psolaNodes) {
      try {
        n.port.postMessage({ ratio });
      } catch {
        /* worklet đã dispose — bỏ qua */
      }
    }
  }

  const chain: VoiceChain = {
    input,
    output,
    nodes,
    setParams(voice, when = ctx.currentTime) {
      lastVoice = voice;
      const r = resolveVoiceEffect(voice ?? null);
      const t = when;
      // --- Pitch ---
      const pitchOn = Math.abs(r.pitchSemitones) > 1e-9;
      // Đợt 197 P1 — two-stage ở n ≈ −12: nếu chế độ chuỗi hiện tại không
      // khớp tỉ lệ mới thì dựng lại chuỗi (đồng bộ — module đã nạp; thất
      // bại → rơi về shifter 2-delay cũ, không im-lặng-sai).
      if (psolaActive && pitchOn) {
        const needTwoStage = psolaEffectiveTwoStage(r.pitchRatio);
        if (needTwoStage !== psolaTwoStage) {
          if (!buildPsolaChain(r.pitchRatio)) {
            psolaActive = false;
            psolaTwoStage = false;
          }
        }
      }
      // Chặn −12 về fallback (PSOLA_MINUS12_USE_FALLBACK, quyết (a2)-196):
      // dù PSOLA đã active, tỉ lệ ≈ −12 vẫn đi đường 2-delay cũ.
      const psolaBlocked =
        pitchOn && PSOLA_MINUS12_USE_FALLBACK && isPsolaTwoStageRatio(r.pitchRatio);
      if (psolaActive && psolaNodes.length > 0 && !psolaBlocked) {
        // PSOLA: dry tắt khi pitch bật; đường 2-delay cũ câm hoàn toàn;
        // tỉ lệ chỉ gửi qua port khi pitch BẬT và tỉ lệ đổi (xem
        // postPsolaRatio — đợt 199 P1: khi pitch tắt, psolaOut.gain=0 nên
        // tỉ lệ không nghe được; post {ratio:1} lúc tắt là message thừa
        // gây kẹt ratio=1 ở render offline, F-198-P1-2/F-198-P4-2).
        const wet = pitchOn ? 1 : 0;
        setParam(pitch.dry.gain, 1 - wet, t);
        setParam(pitch.xfadeA.gain, 0, t);
        setParam(pitch.xfadeB.gain, 0, t);
        setParam(pitch.sawGainA.gain, 0, t);
        setParam(pitch.sawGainB.gain, 0, t);
        setParam(pitch.xfadeModA.gain, 0, t);
        setParam(pitch.xfadeModB.gain, 0, t);
        setParam(pitch.oscA.frequency, 0, t);
        setParam(pitch.oscB.frequency, 0, t);
        setParam(pitch.oscCos.frequency, 0, t);
        setParam(psolaOut.gain, wet, t);
        if (pitchOn) postPsolaRatio(r.pitchRatio);
      } else {
        const wet = pitchOn ? 1 : 0;
        const lfoFreq = pitchOn ? Math.abs(r.pitchRatio - 1) / PITCH_WINDOW_S : 0;
        // r > 1 (lên cao): delay GIẢM → gain saw âm; r < 1: delay TĂNG → gain dương.
        const sawGain = pitchOn ? (r.pitchRatio > 1 ? -PITCH_WINDOW_S / 2 : PITCH_WINDOW_S / 2) * SAW_GAIN_COMP : 0;
        setParam(pitch.dry.gain, 1 - wet, t);
        setParam(pitch.xfadeA.gain, 0.5 * wet, t);
        setParam(pitch.xfadeB.gain, 0.5 * wet, t);
        setParam(pitch.sawGainA.gain, sawGain, t);
        setParam(pitch.sawGainB.gain, sawGain, t);
        setParam(pitch.xfadeModA.gain, -0.5 * wet, t);
        setParam(pitch.xfadeModB.gain, 0.5 * wet, t);
        setParam(pitch.oscA.frequency, lfoFreq, t);
        setParam(pitch.oscB.frequency, lfoFreq, t);
        setParam(pitch.oscCos.frequency, lfoFreq, t);
        setParam(psolaOut.gain, 0, t);
      }
      // --- Robot ---
      const robotOn = r.robot !== null;
      const rDepth = r.robot?.depth ?? 0;
      const rBase = robotOn ? rDepth * ROBOT_DELAY_EXCURSION_S : 0;
      setParam(robotDry.gain, robotOn ? 0 : 1, t);
      setParam(robotWet.gain, robotOn ? 1 : 0, t);
      setParam(robotDelay.delayTime, rBase, t);
      setParam(robotLfoGain.gain, rBase, t);
      setParam(robotOsc.frequency, r.robot?.rate ?? 0, t);
      // --- Telephone ---
      const telOn = r.telephone;
      setParam(telDry.gain, telOn ? 0 : 1, t);
      setParam(telWet.gain, telOn ? TELEPHONE_WET_GAIN_COMP : 0, t);
      // --- Echo (công thức aecho đo thật: dry = in×out, wet = out×decay) ---
      const echoOn = r.echo !== null;
      const eDecay = r.echo?.decay ?? 0;
      setParam(echoDry.gain, echoOn ? VOICE_ECHO_IN_GAIN * VOICE_ECHO_OUT_GAIN : 1, t);
      setParam(echoWet.gain, echoOn ? VOICE_ECHO_OUT_GAIN * eDecay : 0, t);
      setParam(echoDelay.delayTime, echoOn ? (r.echo?.delayMs ?? 0) / 1000 : 0, t);
    },
    async upgradePitchToPsola(initialRatio = 1): Promise<boolean> {
      if (psolaActive) return true;
      if (psolaTried) return false;
      psolaTried = true;
      try {
        if (!ctx.audioWorklet || typeof AudioWorkletNode === "undefined") return false;
        if (typeof Blob === "undefined" || typeof URL === "undefined") return false;
        psolaBlobUrl = URL.createObjectURL(
          new Blob([PSOLA_WORKLET_SOURCE], { type: "application/javascript" }),
        );
        await ctx.audioWorklet.addModule(psolaBlobUrl);
        // Đợt 197 P1: chuỗi 1 node (thường hoặc two-stage 2 lane, đợt 203 P1)
        // khi tỉ lệ mở đầu ≈ −12 (xem buildPsolaChain). Thất bại → giữ shifter cũ.
        const ratio = Number.isFinite(initialRatio) && initialRatio > 0 ? initialRatio : 1;
        if (!buildPsolaChain(ratio)) {
          psolaActive = false;
          psolaTwoStage = false;
          return false;
        }
        // Áp lại preset hiện tại để tỉ lệ + dry/wet đi đúng đường PSOLA.
        chain.setParams(lastVoice);
        return true;
      } catch {
        psolaActive = false;
        psolaTwoStage = false;
        teardownPsolaChain();
        return false;
      }
    },
    isPsolaActive(): boolean {
      return psolaActive;
    },
    isPsolaTwoStage(): boolean {
      return psolaActive && psolaTwoStage;
    },
    resetPitchState(): void {
      for (const n of psolaNodes) {
        try {
          n.port.postMessage({ reset: true });
        } catch {
          /* đã dispose — bỏ qua */
        }
      }
    },
    dispose() {
      teardownPsolaChain();
      psolaActive = false;
      psolaTwoStage = false;
      if (psolaBlobUrl && typeof URL !== "undefined" && typeof URL.revokeObjectURL === "function") {
        try {
          URL.revokeObjectURL(psolaBlobUrl);
        } catch {
          /* bỏ qua */
        }
        psolaBlobUrl = null;
      }
      for (const o of [pitch.oscA, pitch.oscB, pitch.oscCos, robotOsc]) {
        try {
          o.stop();
        } catch {
          /* đã stop / mock — bỏ qua */
        }
      }
      const all: (AudioNode | AudioParam)[] = [
        input,
        output,
        pitchIn,
        robotIn,
        telIn,
        echoIn,
        pitch.dry,
        pitch.delayA,
        pitch.delayB,
        pitch.xfadeA,
        pitch.xfadeB,
        pitch.sawGainA,
        pitch.sawGainB,
        pitch.xfadeModA,
        pitch.xfadeModB,
        robotDry,
        robotWet,
        robotDelay,
        robotLfoGain,
        telDry,
        telWet,
        telHp,
        telLp,
        echoDry,
        echoWet,
        echoDelay,
        psolaOut,
      ];
      for (const n of all) {
        try {
          (n as AudioNode).disconnect();
        } catch {
          /* mock / đã ngắt — bỏ qua */
        }
      }
    },
  };
  // Mặc định: tắt hết (bypass) — khớp trạng thái khi clip không có voice.
  chain.setParams(null);
  return chain;
}
