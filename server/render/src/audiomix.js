/**
 * audiomix.js — Audio mixer cho render worker (Phase 7 P3).
 *
 * 1. Gain expression: khi clip có volumeKeyframes hoặc fade cong (non-linear),
 *    render dùng MỘT filter `volume='EXPR':eval=frame` thay cho volume + afade
 *    tĩnh, với EXPR = trackVol × vol × fadeIn(t) × fadeOut(t) × vkf(t).
 *    - t = thời gian cục bộ từ đầu clip (sau asetpts=PTS-STARTPTS, t bắt đầu 0).
 *    - volumeKeyframes GHI ĐÈ volume tĩnh (cùng ngữ nghĩa preview).
 *    - Khi không có keyframes và fade linear/mặc định: trả về null để caller
 *      giữ nguyên đường volume + afade cũ (không regression).
 * 2. Track volume: hệ số nhân 0..2 cho cả track (caller tự nhân vào).
 * 3. Normalize export: filter loudnorm 1-pass hoặc dynaudnorm áp sau amix.
 */
"use strict";

const FADE_CURVES = ["linear", "ease-in", "ease-out", "sine"];

function ffNum(x) {
  if (!Number.isFinite(x)) throw new Error(`số không hợp lệ cho filter: ${x}`);
  return String(Math.round(x * 1e6) / 1e6);
}

/** Hệ số fade tại tiến trình p theo đường cong (p đã clamp [0,1]). */
function fadeCurveFactor(curve, p) {
  const c = Math.min(1, Math.max(0, p));
  if (curve === "ease-in") return c * c;
  if (curve === "ease-out") return 1 - (1 - c) * (1 - c);
  if (curve === "sine") return Math.sin((c * Math.PI) / 2);
  return c; // linear (mặc định)
}

/** Biểu thức FFmpeg cho hệ số fade tại tiến trình pExpr (chuỗi). */
function fadeCurveExpr(curve, pExpr) {
  const p = `(${pExpr})`;
  if (curve === "ease-in") return `${p}*${p}`;
  if (curve === "ease-out") return `(1-(1-${p})*(1-${p}))`;
  if (curve === "sine") return `sin(${p}*PI/2)`;
  return p; // linear
}

/** Biểu thức nội suy keyframes volume (mirror buildInterpExpr, chỉ dùng cho volume).
 * Đợt 50 F1: lọc entry lỗi (null / không phải object / t hoặc v không
 * phải số hữu hạn) TRƯỚC khi sort — sort comparator `a.t` ném TypeError
 * khó hiểu với `[null]` (nợ E4 §7.4). Hết entry hợp lệ → ném lỗi rõ thay
 * vì TypeError; còn entry hợp lệ thì nội suy trên chúng (khớp ngữ nghĩa
 * sanitize ở cổng load web / keyframeSanitize.js). Easing lạ vẫn ném lỗi
 * rõ như cũ (không lặng lẽ chuẩn hóa ở tầng builder).
 */
function buildVolumeInterpExpr(kv) {
  const raw = kv && Array.isArray(kv.keyframes) ? kv.keyframes : [];
  const valid = raw.filter((k) =>
    k && typeof k === "object" && Number.isFinite(k.t) && Number.isFinite(k.v));
  if (valid.length === 0) {
    throw new Error(
      "buildVolumeInterpExpr: không còn keyframe hợp lệ " +
      "(mảng rỗng hoặc toàn entry null/không hợp lệ)");
  }
  const ks = [...valid].sort((a, b) => a.t - b.t);
  const dedup = [];
  for (const k of ks) {
    const last = dedup[dedup.length - 1];
    if (last && last.t === k.t) dedup[dedup.length - 1] = k;
    else dedup.push(k);
  }
  if (dedup.length === 0) throw new Error("buildVolumeInterpExpr: keyframes rỗng");
  if (dedup.length === 1) return ffNum(dedup[0].v);
  const T = (x) => ffNum(x);
  const seg = (a, b) => {
    const span = b.t - a.t;
    const p = span <= 0 ? "0" : `(t-${T(a.t)})/${T(span)}`;
    let e;
    if (a.easing === "ease-in") e = `(${p})*(${p})`;
    else if (a.easing === "ease-out") e = `(1-(1-(${p}))*(1-(${p})))`;
    else if (a.easing === "linear") e = `(${p})`;
    else throw new Error(`easing không hỗ trợ: ${a.easing}`);
    return `(${T(a.v)}+(${(T(b.v - a.v))})*(${e}))`;
  };
  let expr = T(dedup[dedup.length - 1].v);
  for (let i = dedup.length - 2; i >= 0; i--) {
    expr = `if(lt(t,${T(dedup[i + 1].t)}),${seg(dedup[i], dedup[i + 1])},${expr})`;
  }
  expr =
    `if(lt(t,${T(dedup[0].t)}),${T(dedup[0].v)},` +
    `if(gt(t,${T(dedup[dedup.length - 1].t)}),${T(dedup[dedup.length - 1].v)},${expr}))`;
  return expr;
}

/**
 * Có cần đường expression không? Có khi: volumeKeyframes present, hoặc
 * fadeInCurve/fadeOutCurve khác linear.
 */
function needsGainExpr(clip) {
  if (clip.volumeKeyframes && clip.volumeKeyframes.keyframes && clip.volumeKeyframes.keyframes.length > 0) return true;
  if (clip.fadeInCurve && clip.fadeInCurve !== "linear") return true;
  if (clip.fadeOutCurve && clip.fadeOutCurve !== "linear") return true;
  return false;
}

/**
 * Dựng filter `volume='EXPR':eval=frame` cho 1 clip.
 * @param {object} clip AudioClip (volume, fadeIn/Out, fadeInCurve/OutCurve, volumeKeyframes, duration)
 * @param {number} trackVolume hệ số track (mặc định 1)
 * @returns {string|null} chuỗi filter (chưa có dấu phẩy đầu) hoặc null nếu dùng đường cũ.
 */
function buildGainFilter(clip, trackVolume = 1) {
  if (!needsGainExpr(clip)) return null;
  const EPS = 1e-9;
  const dur = clip.duration;
  let base;
  if (clip.volumeKeyframes && clip.volumeKeyframes.keyframes && clip.volumeKeyframes.keyframes.length > 0) {
    base = buildVolumeInterpExpr(clip.volumeKeyframes);
  } else {
    base = ffNum(clip.volume ?? 1);
  }
  let expr = `(${base})`;
  const fi = clip.fadeIn ?? 0;
  if (fi > EPS) {
    const p = `(t/${ffNum(fi)})`;
    expr += `*if(lt(t,${ffNum(fi)}),${fadeCurveExpr(clip.fadeInCurve ?? "linear", p)},1)`;
  }
  const fo = clip.fadeOut ?? 0;
  if (fo > EPS) {
    const q = `((${ffNum(dur)}-t)/${ffNum(fo)})`;
    expr += `*if(gt(t,${ffNum(dur - fo)}),${fadeCurveExpr(clip.fadeOutCurve ?? "linear", q)},1)`;
  }
  if (Math.abs(trackVolume - 1) > EPS) expr += `*${ffNum(trackVolume)}`;
  return `volume='max(0,${expr})':eval=frame`;
}

/**
 * Đợt 212 P1 — Pan stereo phía render (Audio Mixer).
 *
 * Luật pan = equal-power, Y HỆT Web Audio StereoPannerNode (chuẩn W3C) mà
 * preview dùng (P2-212 nối StereoPannerNode phía preview theo cùng luật):
 *   gL = cos((pan+1)·π/4), gR = sin((pan+1)·π/4), pan ∈ [-1, 1].
 *   pan=-1 → (1, 0) trái hoàn toàn; pan=0 → (0.7071, 0.7071);
 *   pan=+1 → (0, 1) phải hoàn toàn.
 * Vì pan=0 vẫn có gain 0.7071 mỗi kênh, buildPanFilter TRẢ NULL khi pan
 * hiệu dụng ≈ 0 — KHÔNG được áp filter lúc pan=0 (kẻo mất -3 dB vô cớ).
 * Pan hiệu dụng: CỘNG rồi kẹp (theo effectivePan trong video-spec/audio.ts,
 * do P2-212 định nghĩa): eff = clamp(clampPan(clip.pan) + clampPan(track.pan)).
 * KHÔNG override, KHÔNG nhân (nhân với mặc định 0 sẽ xóa pan của clip).
 * Pan là filter TĨNH theo clip (không keyframe pan đợt này); áp SAU gain
 * (volume/keyframes/fade) và TRƯỚC adelay. Dùng filter `pan` với hệ số
 * hằng — không trộn chéo kênh (c0 chỉ nhân c0, c1 chỉ nhân c1). Hệ số hằng
 * chính là equal-power nên đầu ra tuân đúng luật StereoPannerNode (không
 * có "luật linear của filter pan" — filter `pan` không có luật pan riêng,
 * nó chỉ áp hệ số được cho; xem §4 LIMITS P1-212 để biết số đo đối chiếu).
 */
function panGains(pan) {
  const p = Math.min(1, Math.max(-1, Number.isFinite(pan) ? pan : 0));
  const a = ((p + 1) * Math.PI) / 4;
  return { left: Math.cos(a), right: Math.sin(a) };
}

/**
 * Dựng filter `pan=stereo|c0=gL*c0|c1=gR*c1` cho 1 clip.
 * @param {number|undefined} clipPan clip.pan (-1..1, undefined = không khai)
 * @param {number} trackPan track.pan (mặc định 0)
 * @returns {string|null} chuỗi filter (chưa có dấu phẩy đầu) hoặc null khi pan ≈ 0.
 */
function buildPanFilter(clipPan, trackPan = 0) {
  const clampPan = (v) => {
    const n = typeof v === "number" && Number.isFinite(v) ? v : 0;
    return Math.min(1, Math.max(-1, n));
  };
  // Cộng-kẹp theo effectivePan (video-spec/audio.ts, P2-212).
  const p = Math.min(1, Math.max(-1, clampPan(clipPan) + clampPan(trackPan)));
  if (Math.abs(p) <= 1e-9) return null;
  const { left, right } = panGains(p);
  return `pan=stereo|c0=${ffNum(left)}*c0|c1=${ffNum(right)}*c1`;
}

/**
 * Filter normalize áp sau amix (trên stream đã mix).
 * @param {object} opts { mode: "loudnorm"|"dynaudnorm", target?: number, tp?: number, lra?: number }
 * @returns {string|null} chuỗi filter (không có dấu phẩy đầu) hoặc null nếu off.
 */
function buildNormalizeFilter(opts) {
  if (!opts || opts.mode === "off" || !opts.mode) return null;
  if (opts.mode === "loudnorm") {
    const I = opts.target ?? -14;
    const TP = opts.tp ?? -1.5;
    const LRA = opts.lra ?? 11;
    return `loudnorm=I=${ffNum(I)}:TP=${ffNum(TP)}:LRA=${ffNum(LRA)}`;
  }
  if (opts.mode === "dynaudnorm") {
    return "dynaudnorm=f=150:g=15";
  }
  throw new Error(`normalize mode không hỗ trợ: ${opts.mode}`);
}

module.exports = {
  FADE_CURVES,
  fadeCurveFactor,
  fadeCurveExpr,
  buildVolumeInterpExpr,
  needsGainExpr,
  buildGainFilter,
  buildPanFilter,
  panGains,
  buildNormalizeFilter,
};

// Tự test nhanh: node src/audiomix.js
if (require.main === module) {
  const clip = {
    duration: 4, volume: 1, fadeIn: 2, fadeOut: 2,
    fadeInCurve: "sine", fadeOutCurve: "ease-in",
    volumeKeyframes: { keyframes: [
      { t: 0, v: 1, easing: "linear" },
      { t: 4, v: 0.5, easing: "linear" },
    ] },
  };
  console.log(buildGainFilter(clip, 0.5));
  console.log(buildGainFilter({ duration: 4, volume: 0.8 }));
  console.log(buildPanFilter(undefined, 0));
  console.log(buildPanFilter(1, 0));
  console.log(buildPanFilter(undefined, -0.5));
  console.log(buildPanFilter(0.5, -1)); // cong-kep: 0.5 + (-1) = -0.5
  console.log(buildPanFilter(0.5, 0.5)); // cong-kep: 0.5 + 0.5 = 1
  console.log(buildNormalizeFilter({ mode: "loudnorm" }));
  console.log(buildNormalizeFilter({ mode: "dynaudnorm" }));
}
