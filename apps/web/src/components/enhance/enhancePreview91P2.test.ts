// enhancePreview91P2.test.ts — Phase 9 đợt 191, luồng P2: warm-up thời gian
// cho alpha denoise ở những frame đầu clip.
//
// Bối cảnh: hiệu chuẩn blend đợt 63 R3 khớp hqdn3d ở TRẠNG THÁI ỔN ĐỊNH
// (video, frame 8+: s=0.3/0.5/0.8/1.0 → -19/-45/-71/-79%), nhưng hqdn3d
// hội tụ theo FRAME vì thành phần thời gian cần frame trước: frame 1 của
// clip chỉ -5/-15/-26/-29%, frame 2 -17/-39/-54/-54%, frame 3
// -18/-43/-64/-65% (sequence flat15 320×180, probe-191-p2, đo thật bằng
// ffmpeg 8.1.2 — xem docs/PHASE9_ROUND191_P2_ENHANCE_PREVIEW_LIMITS.md
// §2). Blend cũ áp đủ alpha ngay frame 1 nên preview overstate
// +13/+29/+44/+51 điểm ở frame đầu clip. Đợt này nhân alpha với hệ số
// warm-up theo frame OUTPUT kể từ đầu clip (đếm bằng fps project vì
// hqdn3d render chạy sau filter fps — server/render/src/render.js:852):
// frame 0 → 1/3, frame 1 → 0.9983-0.0674a-0.3248a²,
// frame 2 → 0.9471+0.361a-0.5654a², frame ≥3 → 1.
// Đợt 192 P2 đổi hồi quy tuyến tính đợt 191 sang bậc 2 LSQ (đường
// tuyến tính võng giữa vì tỉ lệ lý tưởng theo alpha là đường cong lồi;
// sai số còn lại ≤1.5 điểm mọi ô frame 1–3 trên flat15, trước là -5.4
// ở frame 3 s=0.8 — xem docs/PHASE9_ROUND192_P2_ENHANCE_PARITY_LIMITS.md
// §2.1). Không truyền frame → hệ số 1 (giữ nguyên hành vi
// hiệu chuẩn đợt 63 cho harness + lời gọi cũ).
// Đợt 193 P2 — ALPHA THÍCH NGHI THEO MỨC NHIỄU: alpha hiệu chuẩn trên
// flat15 (Y-std 8,25) overstate trên footage nhiễu hơn (flat20 Y-std
// 11,15: frame 3 s=0,5 sai +16,5 điểm; flat40 Y-std 22,69: +53,6).
// Alpha-search cho k(s,σ) = alpha'_steady/alpha trên lưới σ ∈
// {8,25; 11,15; 22,69} × s ∈ {0,3; 0,5; 0,8; 1,0} (nội suy song tuyến,
// kẹp biên); warm-up đánh giá tại alpha hiệu dụng a·k. Sau sửa, sai số
// tệ nhất mọi ô frame 1–3 + ổn định: flat20 ≤1,3, flat40 ≤1,2,
// flat15 ≤1,5 (không đổi), gauss15seq ≤1,6, natural15seq ≤2,9
// (xem docs/PHASE9_ROUND193_P2_ENHANCE_PARITY_LIMITS.md §1). Bộ ước
// lượng σ̂: E = mean |Δ| lân cận luma / 1,30 (hiệu chuẩn E/σ ≈ 1,30
// trên 4 fixture flat, sai < 1,5%). Không truyền σ̂ → đúng hành vi cũ.
//
// Đợt 198 P2 — ALPHA THÍCH NGHI THEO CHUYỂN ĐỘNG (N10/N5b): hai fixture
// nằm hai phía của vách α ≈ 0,5 (lật làm tròn 8-bit — probe-198-p2a/b),
// không có hệ số toàn cục nào cho cả hai cùng ĐẠT. Hệ số nhân
// denoiseMotionMultiplier tuyến tính theo ước lượng C5b_box (bob-top
// khung này − bob-top khung trước, box-blur 3×3, 3 dải): N5b 7,194 → 1,0;
// N10 13,803 → 1,05 (map 1,08, kẹp [1,0; 1,05]). Không truyền motion → hệ số 1
// (giữ hành vi cũ). Xem docs/PHASE9_ROUND198_P2_ENHANCE_ALPHA_LIMITS.md §2.
//
// Test này khóa logic THUẦN trong apps/web/src/lib/enhancePreview.ts.
// Chạy bằng esbuild bundle (mẫu E1, chạy từ gốc repo):
//   ./node_modules/.bin/esbuild apps/web/src/components/enhance/enhancePreview91P2.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round192-p2/enhancePreview91P2.test.cjs \
//     && node /tmp/round192-p2/enhancePreview91P2.test.cjs
//   VCUT_TEST_LANG=en node /tmp/round192-p2/enhancePreview91P2.test.cjs
import assert from "node:assert/strict";
import {
  DENOISE_ADAPTIVE_K_COMBING_H_MAX,
  DENOISE_ADAPTIVE_K_COMBING_MIN_FRAME,
  DENOISE_ADAPTIVE_K_COMBING_VH_MIN,
  DENOISE_SIGMA_HOLD_CUT_MOTION,
  DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD,
  DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD_STRICT,
  DENOISE_SIGMA_BAND_MIN_CEILING,
  DENOISE_WARMUP_FRAME0_FACTOR,
  DENOISE_WARMUP_FRAME_COUNT,
  ENHANCE_PREVIEW_DEINT_VERTICAL_BLEND_MIN_SIGMA,
  ENHANCE_PREVIEW_DEINT_VERTICAL_BLEND_W,
  deintBobFieldForConsumedTime,
  deintBobFieldForOutputFrame,
  deintVerticalBlendWeight,
  denoiseAdaptiveK,
  denoiseBlendAlpha,
  denoiseMotionMultiplier,
  denoiseSigmaForAdaptiveKCombing,
  denoiseWarmupFactor,
  enhancePreviewDebug,
  enhancePreviewPlan,
  estimateNoiseSigmaFromBands,
  estimateNoiseSigmaFromRgba,
  gatedNoiseSigmaFromBandSigmas,
  heldNoiseSigmaForCut,
  meanAbsLumaNeighborDiff,
  meanAbsLumaNeighborDiffHV,
  noiseSigmaBandSigmasFromRgba,
  motionBandLumaFromBandData,
  motionBandLumaFromRgba,
  motionEstimateFromBandLuma,
  noiseSigmaFromMeanAbsDiff,
} from "../../lib/enhancePreview";

/** Khai báo tối thiểu để không cần @types/node (mẫu M7/O5). */
declare const process: {
  cwd: () => string;
  exitCode: number | undefined;
  env: Record<string, string | undefined>;
};

const LANG = (process.env.VCUT_TEST_LANG === "en" ? "en" : "vi") as "vi" | "en";

let pass = 0;
const queue: Array<{ name: string; fn: () => void }> = [];
function ok(name: string, fn: () => void): void {
  queue.push({ name, fn });
}
function runAll(): void {
  for (const t of queue) {
    try {
      t.fn();
      pass++;
      console.log(`  ✓ ${t.name}`);
    } catch (e) {
      console.error(`  ✗ ${t.name}: ${(e as Error).message}`);
      process.exitCode = 1;
    }
  }
  console.log(`P2 denoise warm-up round 191 [lang=${LANG}]: ${pass}/${queue.length} pass`);
}

/** So sánh số thực với sai số làm tròn (tránh 0.1 + 0.2 != 0.3). */
function approx(actual: number, expected: number, eps = 1e-9): void {
  assert.ok(
    Math.abs(actual - expected) < eps,
    `kỳ vọng ${expected}, thực tế ${actual}`,
  );
}

/** approx cho hàm trả number | null (hold): null là lỗi, không phải số. */
function approxHeld(actual: number | null, expected: number, eps = 1e-9): void {
  assert.ok(actual !== null, `kỳ vọng ${expected}, thực tế null`);
  approx(actual, expected, eps);
}

// --- Hằng warm-up -----------------------------------------------------------
ok("hằng warm-up: 3 frame hội tụ, hệ số frame 0 = 1/3", () => {
  assert.equal(DENOISE_WARMUP_FRAME_COUNT, 3);
  approx(DENOISE_WARMUP_FRAME0_FACTOR, 1 / 3);
});

// --- denoiseWarmupFactor: frame 0 → 1/3 ở mọi strength ----------------------
ok("warm-up frame 0 → 1/3 ở mọi strength (0.3/0.5/0.8/1.0)", () => {
  for (const s of [0.3, 0.5, 0.8, 1.0]) {
    approx(denoiseWarmupFactor(0, s), 1 / 3);
  }
});

// --- denoiseWarmupFactor: frame 1 → bậc 2 LSQ đợt 192 ---------------------
ok("warm-up frame 1 → 0.9983-0.0674a-0.3248a² (s=0.3: 0.973; s=0.5: 0.889; s=0.8: 0.733; s=1.0: 0.620)", () => {
  const cases: Array<[number, number]> = [
    [0.3, 0.9983 - 0.0674 * 0.195 - 0.3248 * 0.195 * 0.195],
    [0.5, 0.9983 - 0.0674 * 0.486 - 0.3248 * 0.486 * 0.486],
    [0.8, 0.9983 - 0.0674 * 0.806 - 0.3248 * 0.806 * 0.806],
    [1.0, 0.9983 - 0.0674 * 0.981 - 0.3248 * 0.981 * 0.981],
  ];
  for (const [s, expected] of cases) {
    approx(denoiseWarmupFactor(1, s), expected, 1e-6);
  }
});

// --- denoiseWarmupFactor: frame 2 → bậc 2 LSQ đợt 192 ---------------------
ok("warm-up frame 2 → 0.9471+0.361a-0.5654a² (s=0.3: 0.996; s=0.5: 0.989; s=0.8: 0.871; s=1.0: 0.757)", () => {
  const cases: Array<[number, number]> = [
    [0.3, 0.9471 + 0.361 * 0.195 - 0.5654 * 0.195 * 0.195],
    [0.5, 0.9471 + 0.361 * 0.486 - 0.5654 * 0.486 * 0.486],
    [0.8, 0.9471 + 0.361 * 0.806 - 0.5654 * 0.806 * 0.806],
    [1.0, 0.9471 + 0.361 * 0.981 - 0.5654 * 0.981 * 0.981],
  ];
  for (const [s, expected] of cases) {
    approx(denoiseWarmupFactor(2, s), expected, 1e-6);
  }
});

// --- Hồi quy đợt 192: frame 2 s=0.8 phải ≈ 0.871, KHÔNG phải 0.806 tuyến tính cũ
ok("hồi quy đợt 192: warm-up frame 2 s=0.8 ≈ 0.871 (sửa sai -5.4 điểm đợt 191, tuyến tính cũ 0.806)", () => {
  const f = denoiseWarmupFactor(2, 0.8);
  assert.ok(f > 0.86 && f < 0.88, `kỳ vọng ≈0.871, thực tế ${f}`);
  assert.ok(Math.abs(f - 0.806) > 0.05, `vẫn là giá trị tuyến tính cũ 0.806`);
});

// --- denoiseWarmupFactor: frame ≥3 → 1; đơn điệu theo frame ------------------
ok("warm-up frame ≥3 → 1 (không ramp sau khi hqdn3d ổn định)", () => {
  for (const s of [0.3, 0.5, 0.8, 1.0]) {
    for (const f of [3, 4, 10, 100]) approx(denoiseWarmupFactor(f, s), 1);
  }
});

ok("warm-up đơn điệu không giảm theo frame ở mọi strength", () => {
  for (const s of [0.3, 0.5, 0.8, 1.0]) {
    const fs = [0, 1, 2, 3].map((f) => denoiseWarmupFactor(f, s));
    for (let i = 1; i < fs.length; i++) {
      assert.ok(fs[i] >= fs[i - 1] - 1e-9, `s=${s}: hệ số frame ${i} (${fs[i]}) < frame ${i - 1} (${fs[i - 1]})`);
    }
    assert.ok(fs[3] === 1, `s=${s}: frame 3 phải = 1, thực tế ${fs[3]}`);
  }
});

// --- denoiseWarmupFactor: đầu vào lạ → 1 (không ramp bừa) --------------------
ok("warm-up frame âm/NaN/Infinity/undefined → 1 (giữ hành vi cũ)", () => {
  approx(denoiseWarmupFactor(-1, 0.5), 1);
  approx(denoiseWarmupFactor(NaN, 0.5), 1);
  approx(denoiseWarmupFactor(Infinity, 0.5), 1);
});

ok("warm-up strength 0 (không denoise) → 1", () => {
  approx(denoiseWarmupFactor(0, 0), 1);
  approx(denoiseWarmupFactor(1, 0), 1);
});

ok("warm-up frame lẻ làm tròn xuống (1.9 → frame 1)", () => {
  approx(denoiseWarmupFactor(1.9, 0.5), denoiseWarmupFactor(1, 0.5));
  approx(denoiseWarmupFactor(2.99, 1.0), denoiseWarmupFactor(2, 1.0));
});

// --- enhancePreviewPlan: alpha nhân warm-up, plan không frame giữ nguyên ----
ok("plan frame 0 s=0.5 → alpha 0.486/3 = 0.162, warmupFactor 1/3, vẫn offscreen", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 0);
  approx(p.denoiseBlendAlpha, 0.486 / 3, 1e-6);
  approx(p.denoiseWarmupFactor, 1 / 3);
  assert.equal(p.needsOffscreen, true);
  assert.deepEqual(p.applied, ["denoise"]);
});

ok("plan frame 1 s=1.0 → alpha 0.981 × 0.620 ≈ 0.608", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 1 } }, true, false, 1, 1);
  approx(p.denoiseWarmupFactor, 0.9983 - 0.0674 * 0.981 - 0.3248 * 0.981 * 0.981, 1e-6);
  approx(p.denoiseBlendAlpha, 0.981 * (0.9983 - 0.0674 * 0.981 - 0.3248 * 0.981 * 0.981), 1e-6);
});

ok("plan frame 2 s=0.8 → alpha 0.806 × 0.871 ≈ 0.702 (sửa -5.4 đợt 191)", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.8 } }, true, false, 1, 2);
  approx(p.denoiseWarmupFactor, 0.9471 + 0.361 * 0.806 - 0.5654 * 0.806 * 0.806, 1e-6);
  approx(p.denoiseBlendAlpha, 0.806 * (0.9471 + 0.361 * 0.806 - 0.5654 * 0.806 * 0.806), 1e-6);
});

ok("plan frame ≥3 s=0.5 → alpha giữ nguyên 0.486, warmupFactor 1", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 5);
  approx(p.denoiseBlendAlpha, 0.486);
  approx(p.denoiseWarmupFactor, 1);
});

ok("plan KHÔNG truyền frame → alpha giữ nguyên 0.486 (tương thích harness 191 P4 + lời gọi cũ)", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1.0);
  approx(p.denoiseBlendAlpha, 0.486);
  approx(p.denoiseWarmupFactor, 1);
  assert.deepEqual(p.applied, ["denoise"]);
});

ok("plan toggle tắt + frame 0 → alpha 0, warmupFactor 1 (không ramp khi tắt)", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, false, false, 1, 0);
  approx(p.denoiseBlendAlpha, 0);
  approx(p.denoiseWarmupFactor, 1);
  assert.deepEqual(p.notApproximated, ["denoise"]);
});

ok("plan frame 0 + stabilize → zoom không bị warm-up (chỉ denoise ramp)", () => {
  const p = enhancePreviewPlan(
    { denoise: { strength: 0.5 }, stabilize: { smoothing: 20 } },
    true,
    false,
    1,
    0,
  );
  approx(p.denoiseBlendAlpha, 0.486 / 3, 1e-6);
  approx(p.stabilizeZoom, 1.026);
  assert.deepEqual(p.applied, ["stabilize", "denoise"]);
});

// --- Hook debug: mang warm-up factor ----------------------------------------
ok("hook debug frame 0 s=0.5 → denoiseWarmupFactor 1/3, alpha 0.162", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 0);
  const d = enhancePreviewDebug("c1", p, true);
  approx(d.denoiseWarmupFactor, 1 / 3);
  approx(d.denoiseBlendAlpha, 0.486 / 3, 1e-6);
  assert.equal(d.offscreenApplied, true);
});

ok("hook debug không frame → denoiseWarmupFactor 1", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1.0);
  const d = enhancePreviewDebug("c1", p, true);
  approx(d.denoiseWarmupFactor, 1);
  approx(d.denoiseBlendAlpha, 0.486);
});

// --- Đường cong gốc không đổi (khóa lại mốc đợt 63) --------------------------
ok("đường cong blend gốc không đổi: alpha(0.3/0.5/0.8/1.0) = 0.195/0.486/0.806/0.981", () => {
  approx(denoiseBlendAlpha(0.3), 0.195);
  approx(denoiseBlendAlpha(0.5), 0.486);
  approx(denoiseBlendAlpha(0.8), 0.806);
  approx(denoiseBlendAlpha(1.0), 0.981);
});

// --- Đợt 193 P2: adaptive-k tại điểm lưới -----------------------------------
ok("adaptive-k tại điểm lưới: k(0.5, 8.25)=0.998; k(0.5, 11.15)=0.628; k(0.8, 22.69)=0.226; k(0.3, 11.15)=0.526; k(1.0, 22.69)=0.293", () => {
  approx(denoiseAdaptiveK(0.5, 8.25), 0.998, 1e-9);
  approx(denoiseAdaptiveK(0.5, 11.15), 0.628, 1e-9);
  approx(denoiseAdaptiveK(0.8, 22.69), 0.226, 1e-9);
  approx(denoiseAdaptiveK(0.3, 11.15), 0.526, 1e-9);
  approx(denoiseAdaptiveK(1.0, 22.69), 0.293, 1e-9);
});

ok("adaptive-k nội suy song tuyến: k(0.5, 16.92) = (0.628+0.123)/2 = 0.3755 (giữa σ=11.15 và 22.69)", () => {
  approx(denoiseAdaptiveK(0.5, 16.92), (0.628 + 0.123) / 2, 1e-9);
  approx(denoiseAdaptiveK(0.65, 11.15), (0.628 + 0.766) / 2, 1e-9);
});

ok("adaptive-k kẹp biên: σ < 8.25 → k≈1 (giữ hành vi cũ cho footage sạch); σ > 22.69 → hàng cuối; NaN → 1", () => {
  approx(denoiseAdaptiveK(0.5, 5), 0.998, 1e-9);
  approx(denoiseAdaptiveK(0.5, 2), 0.998, 1e-9);
  approx(denoiseAdaptiveK(0.5, 30), 0.123, 1e-9);
  approx(denoiseAdaptiveK(0.5, 100), 0.123, 1e-9);
  approx(denoiseAdaptiveK(0.5, NaN), 1, 1e-9);
  approx(denoiseAdaptiveK(0.5, Infinity), 1, 1e-9);
});

// --- Đợt 206 P2: σ̂ đưa vào k khi khung nhiễu răng cưa nặng (R3) ---------
ok("meanAbsLumaNeighborDiffHV tách H/V: buffer 3×2 (0/10/20; 0/10/30) → h=12,5 v=10/3 combined=60/7", () => {
  // Hàng 0: 0, 10, 20; hàng 1: 0, 10, 30 (R=G=B). |Δx|: 10+10+10+20 = 50/4 = 12,5;
  // |Δy|: |0−0|+|10−10|+|30−20| = 10/3. combined = (50+10)/(4+3) = 60/7,
  // đúng bằng meanAbsLumaNeighborDiff trên cùng buffer (kiểm chứng chéo).
  const buf = new Uint8ClampedArray([
    0, 0, 0, 255, 10, 10, 10, 255, 20, 20, 20, 255,
    0, 0, 0, 255, 10, 10, 10, 255, 30, 30, 30, 255,
  ]);
  const hv = meanAbsLumaNeighborDiffHV(buf, 3, 2);
  approx(hv.h, 12.5, 1e-9);
  approx(hv.v, 10 / 3, 1e-9);
  approx(hv.combined, 60 / 7, 1e-9);
  approx(hv.combined, meanAbsLumaNeighborDiff(buf, 3, 2), 1e-9);
});

ok("denoiseSigmaForAdaptiveKCombing: đủ 3 điều kiện → σ̂_H; thiếu 1 → σ̂ gộp", () => {
  assert.equal(DENOISE_ADAPTIVE_K_COMBING_H_MAX, 11.15);
  assert.equal(DENOISE_ADAPTIVE_K_COMBING_VH_MIN, 8);
  assert.equal(DENOISE_ADAPTIVE_K_COMBING_MIN_FRAME, 3);
  // w2s-s10 f6 (probe-206-p2-h): σ̂=29,64 σ̂_H=7,93 V−H=45,32 f6 → 7,93.
  approx(denoiseSigmaForAdaptiveKCombing(29.64, 7.93, 45.32, 6) ?? -1, 7.93, 1e-9);
  // w6s-s10 f14: σ̂=12,56 σ̂_H=7,35 V−H=10,88 f14 → 7,35.
  approx(denoiseSigmaForAdaptiveKCombing(12.56, 7.35, 10.88, 14) ?? -1, 7.35, 1e-9);
  // bbb-pan-s15 f6: V−H=3,81 < 8 → giữ σ̂ gộp.
  approx(denoiseSigmaForAdaptiveKCombing(15.91, 12.1, 3.81, 6) ?? -1, 15.91, 1e-9);
  // w4s-s12 f1: frame < 3 (warmup) → giữ σ̂ gộp dù V−H=14,13.
  approx(denoiseSigmaForAdaptiveKCombing(14.91, 8.15, 14.13, 1) ?? -1, 14.91, 1e-9);
  // σ̂_H > 11,15 (w4s-s25: 14,8) → giữ σ̂ gộp.
  approx(denoiseSigmaForAdaptiveKCombing(29.47, 14.8, 11.61, 6) ?? -1, 29.47, 1e-9);
  // Thiếu H / V−H / frame → giữ σ̂ gộp; σ̂ gộp null → null.
  approx(denoiseSigmaForAdaptiveKCombing(29.64, null, 45.32, 6) ?? -1, 29.64, 1e-9);
  approx(denoiseSigmaForAdaptiveKCombing(29.64, 7.93, null, 6) ?? -1, 29.64, 1e-9);
  approx(denoiseSigmaForAdaptiveKCombing(29.64, 7.93, 45.32, undefined) ?? -1, 29.64, 1e-9);
  approx(denoiseSigmaForAdaptiveKCombing(29.64, NaN, 45.32, 6) ?? -1, 29.64, 1e-9);
  assert.equal(denoiseSigmaForAdaptiveKCombing(null, 7.93, 45.32, 6), null);
});

ok("plan frame 6 s=0.5 σ=29,64 + HV(7,93/45,32) → alpha 0,486×0,998 (như σ=7,93); noiseSigma vẫn 29,64", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 6, 29.64, undefined, undefined, undefined, { h: 7.93, vMinusH: 45.32 });
  approx(p.denoiseBlendAlpha, 0.486 * 0.998, 1e-6);
  assert.equal(p.noiseSigma, 29.64);
  // Không truyền HV → hành vi cũ (k theo σ̂ gộp 29,64 → 0,123).
  const p0 = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 6, 29.64);
  approx(p0.denoiseBlendAlpha, 0.486 * 0.123, 1e-6);
  // Frame 1 + HV đủ điều kiện → vẫn σ̂ gộp (warmup, frame < 3).
  const p1 = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 1, 29.64, undefined, undefined, undefined, { h: 7.93, vMinusH: 45.32 });
  const aEff = 0.486 * 0.123;
  const w = 0.9983 - 0.0674 * aEff - 0.3248 * aEff * aEff;
  approx(p1.denoiseBlendAlpha, 0.486 * 0.123 * w, 1e-6);
});

// --- Đợt 193 P2: warm-up đánh giá tại alpha hiệu dụng a·k --------------------
ok("warm-up frame 1 s=1.0 σ=11.15 → 0.753 tại a·k=0.772 (không σ̂ chỉ 0.620 — sai 0.14)", () => {
  const aEff = 0.981 * 0.787;
  approx(denoiseWarmupFactor(1, 1.0, 11.15), 0.9983 - 0.0674 * aEff - 0.3248 * aEff * aEff, 1e-6);
  const w = denoiseWarmupFactor(1, 1.0, 11.15);
  assert.ok(w > 0.75 && w < 0.76, `kỳ vọng ≈0.753, thực tế ${w}`);
  assert.ok(Math.abs(w - denoiseWarmupFactor(1, 1.0)) > 0.1, "warm-up có σ̂ phải khác hẳn không σ̂");
});

ok("warm-up frame 2 s=0.5 σ=11.15 → kẹp 1 (a·k=0.305, bậc 2 cho 1.005 → kẹp)", () => {
  approx(denoiseWarmupFactor(2, 0.5, 11.15), 1, 1e-9);
});

ok("warm-up frame 0 + σ̂ vẫn 1/3; frame ≥3 + σ̂ vẫn 1", () => {
  approx(denoiseWarmupFactor(0, 1.0, 22.69), 1 / 3);
  approx(denoiseWarmupFactor(3, 1.0, 22.69), 1);
  approx(denoiseWarmupFactor(5, 0.5, 11.15), 1);
});

// --- Đợt 193 P2: plan với noiseSigma -----------------------------------------
ok("plan frame 2 s=0.5 σ=11.15 → alpha 0.486×0.628×1 = 0.305 (S2-warmup-s0.5 về trong bar 5.5)", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 2, 11.15);
  approx(p.denoiseBlendAlpha, 0.486 * 0.628, 1e-6);
  approx(p.denoiseWarmupFactor, 1);
  assert.equal(p.noiseSigma, 11.15);
  assert.equal(p.needsOffscreen, true);
  assert.deepEqual(p.applied, ["denoise"]);
});

ok("plan frame 1 s=1.0 σ=11.15 → alpha 0.981×0.787×0.753 ≈ 0.581", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 1 } }, true, false, 1, 1, 11.15);
  const aEff = 0.981 * 0.787;
  const w = 0.9983 - 0.0674 * aEff - 0.3248 * aEff * aEff;
  approx(p.denoiseBlendAlpha, 0.981 * 0.787 * w, 1e-6);
  assert.equal(p.noiseSigma, 11.15);
});

ok("plan KHÔNG truyền noiseSigma → noiseSigma null, alpha đúng hành vi cũ (tương thích harness 193 P4 + lời gọi cũ)", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 2);
  approx(p.denoiseBlendAlpha, 0.486 * (0.9471 + 0.361 * 0.486 - 0.5654 * 0.486 * 0.486), 1e-6);
  assert.equal(p.noiseSigma, null);
  const p2 = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 5, NaN);
  approx(p2.denoiseBlendAlpha, 0.486);
  assert.equal(p2.noiseSigma, null);
});

ok("plan toggle tắt + noiseSigma → alpha 0, noiseSigma null (không áp khi tắt)", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, false, false, 1, 0, 11.15);
  approx(p.denoiseBlendAlpha, 0);
  assert.equal(p.noiseSigma, null);
});

// --- Đợt 193 P2: bộ ước lượng σ̂ ---------------------------------------------
ok("noiseSigmaFromMeanAbsDiff: E=10.736 → σ̂≈8.26 (flat15); E=14.5 → σ̂≈11.15 (flat20)", () => {
  approx(noiseSigmaFromMeanAbsDiff(10.736), 10.736 / 1.3, 1e-9);
  approx(noiseSigmaFromMeanAbsDiff(14.5), 14.5 / 1.3, 1e-9);
  approx(noiseSigmaFromMeanAbsDiff(0), 0);
  approx(noiseSigmaFromMeanAbsDiff(-3), 0);
  approx(noiseSigmaFromMeanAbsDiff(NaN), 0);
});

ok("meanAbsLumaNeighborDiff trên buffer 2×2 (0/10/20/30) = 15", () => {
  // Hàng 0: 0, 10; hàng 1: 20, 30 (R=G=B). |Δx|: 10+10; |Δy|: 20+20 → 60/4 = 15.
  const data = new Uint8ClampedArray([
    0, 0, 0, 255, 10, 10, 10, 255,
    20, 20, 20, 255, 30, 30, 30, 255,
  ]);
  approx(meanAbsLumaNeighborDiff(data, 2, 2), 15, 1e-9);
  approx(estimateNoiseSigmaFromRgba(data, 2, 2), 15 / 1.3, 1e-9);
});

ok("meanAbsLumaNeighborDiff trên buffer phẳng = 0; buffer quá nhỏ = 0", () => {
  const flat = new Uint8ClampedArray(4 * 4 * 4).fill(128);
  approx(meanAbsLumaNeighborDiff(flat, 4, 4), 0);
  approx(meanAbsLumaNeighborDiff(new Uint8ClampedArray([1, 2, 3, 255]), 1, 1), 0);
});

// --- Đợt 193 P2: hook debug mang noiseSigma ----------------------------------
ok("hook debug frame 2 s=0.5 σ=11.15 → noiseSigma 11.15, alpha 0.305", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 2, 11.15);
  const d = enhancePreviewDebug("c1", p, true);
  assert.equal(d.noiseSigma, 11.15);
  approx(d.denoiseBlendAlpha, 0.486 * 0.628, 1e-6);
  assert.equal(d.offscreenApplied, true);
});

ok("hook debug không σ̂ → noiseSigma null", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 2);
  const d = enhancePreviewDebug("c1", p, true);
  assert.equal(d.noiseSigma, null);
});

// --- Đợt 194 P2: bob luân phiên cho mode 1 ----------------------------------
// Render: trim → yadif mode=1 → speed → fps=projFps (setpts=PTS-STARTPTS
// trước yadif nên chỉ số yadif đếm từ điểm trim). Field =
// floor(thời gian nguồn đã tiêu × 2 × inputFps) % 2. Đo lại bằng
// bob-nearest (probe-194-p2a): @60fps vs yadif mode=1, MAD top-only
// 2,888 → luân phiên 2,297 (le8 94% → 95%) — vẫn tier XẤP XỈ.
ok("deintBobFieldForConsumedTime: 30fps luân phiên mỗi 1/60s, 60fps luôn top", () => {
  // Nguồn 30fps: consumed 0 → top; 1/60s → bottom; 2/60s → top...
  assert.equal(deintBobFieldForConsumedTime(0, 30), 0);
  assert.equal(deintBobFieldForConsumedTime(1 / 60, 30), 1);
  assert.equal(deintBobFieldForConsumedTime(2 / 60, 30), 0);
  assert.equal(deintBobFieldForConsumedTime(3 / 60, 30), 1);
  assert.equal(deintBobFieldForConsumedTime(0.5, 30), 0);
  assert.equal(deintBobFieldForConsumedTime(0.5 + 1 / 60, 30), 1);
  // Nguồn 60fps: field đổi mỗi 1/120s (mỗi frame yadif), nhưng tại các
  // mốc frame output 1/60s (proj 60fps) thì luôn top — đúng vì fps
  // filter chỉ lấy frame yadif chẵn.
  assert.equal(deintBobFieldForConsumedTime(0, 60), 0);
  assert.equal(deintBobFieldForConsumedTime(1 / 60, 60), 0);
  assert.equal(deintBobFieldForConsumedTime(2 / 60, 60), 0);
  assert.equal(deintBobFieldForConsumedTime(0.5, 60), 0);
  assert.equal(deintBobFieldForConsumedTime(0.5 + 1 / 60, 60), 0);
  // Giữa hai mốc output (nửa chu kỳ yadif) thì field = 1 — đúng helper.
  assert.equal(deintBobFieldForConsumedTime(0.5 + 1 / 120, 60), 1);
  // Nguồn 25fps @proj 30: mẫu floor(k*50/30)%2 = 0,1,1,1,0,0,0,1 (probe-194-p2a).
  const seq25 = [0, 1 / 30, 2 / 30, 3 / 30, 4 / 30, 5 / 30, 6 / 30, 7 / 30].map(
    (c) => deintBobFieldForConsumedTime(c, 25),
  );
  assert.deepEqual(seq25, [0, 1, 1, 1, 0, 0, 0, 1]);
});

ok("deintBobFieldForConsumedTime: fps lạ/âm → top (hành vi cũ)", () => {
  assert.equal(deintBobFieldForConsumedTime(1 / 60, NaN), 0);
  assert.equal(deintBobFieldForConsumedTime(1 / 60, undefined as unknown as number), 0);
  assert.equal(deintBobFieldForConsumedTime(1 / 60, 0), 0);
  assert.equal(deintBobFieldForConsumedTime(1 / 60, -30), 0);
  assert.equal(deintBobFieldForConsumedTime(1 / 60, 300), 0);
  assert.equal(deintBobFieldForConsumedTime(-0.1, 30), 0);
  assert.equal(deintBobFieldForConsumedTime(NaN, 30), 0);
});

ok("deintBobFieldForOutputFrame: k%2 ở 60/30, luôn 0 ở 60/60", () => {
  for (let k = 0; k < 8; k++) {
    assert.equal(deintBobFieldForOutputFrame(k, 60, 30), k % 2 as 0 | 1);
    assert.equal(deintBobFieldForOutputFrame(k, 60, 60), 0);
    assert.equal(deintBobFieldForOutputFrame(k, 30, 30), 0);
  }
  assert.equal(deintBobFieldForOutputFrame(-1, 60, 30), 0);
  assert.equal(deintBobFieldForOutputFrame(1, 0, 30), 0);
  assert.equal(deintBobFieldForOutputFrame(1, 60, NaN), 0);
});

ok("plan: deint + fps 30 → field luân phiên theo consumedSec; không fps → 0", () => {
  const tap = (consumed: number, fps?: number) =>
    enhancePreviewPlan({ deinterlace: true }, true, false, 1, 0, undefined, fps, consumed);
  assert.equal(tap(0, 30).deintBobField, 0);
  assert.equal(tap(1 / 60, 30).deintBobField, 1);
  assert.equal(tap(2 / 60, 30).deintBobField, 0);
  assert.equal(tap(1 / 60, 60).deintBobField, 0);
  assert.equal(tap(1 / 60).deintBobField, 0);
  assert.equal(tap(1 / 60, undefined).deintBobField, 0);
  // Không tap (toggle tắt / dưới ngưỡng) → field 0 dù có fps.
  assert.equal(enhancePreviewPlan({ deinterlace: true }, false, false, 1, 0, undefined, 30, 1 / 60).deintBobField, 0);
  assert.equal(enhancePreviewPlan({ deinterlace: true }, true, false, 0.5, 0, undefined, 30, 1 / 60).deintBobField, 0);
  // Lời gọi cũ (không truyền fps/consumed) giữ hành vi cũ: tap true, field 0.
  const legacy = enhancePreviewPlan({ deinterlace: true }, true, false, 1);
  assert.equal(legacy.deinterlaceTap, true);
  assert.equal(legacy.deintBobField, 0);
});

ok("hook debug mang deintBobField của plan", () => {
  const p = enhancePreviewPlan({ deinterlace: true }, true, false, 1, 0, undefined, 30, 1 / 60);
  const d = enhancePreviewDebug("c1", p, false);
  assert.equal(d.deinterlaceTap, true);
  assert.equal(d.deintBobField, 1);
  assert.equal(d.offscreenApplied, false);
});

// --- Đợt 196 P2: blend dọc [0,5;0,5] sau bob khi có nhiễu ----------------
// Nguồn số: probe-196-p2a (R-P4 σ̂ 8,14 → w=0,75 thắng tap-P4 6,804 vs
// 6,856; testsrc2 sạch σ̂ ≈ 2,0 → w≈0; ngưỡng 8,0 để R-P4 được áp).
// Đợt 197 P2 hiệu chuẩn lại w 0,75 → 0,8 (probe-197-p2f: N10 6,240 vs
// tap 6,243 — qua cửa MAD; không hồi quy nhóm nào).
ok("deintVerticalBlendWeight: ngưỡng σ̂ ≥ 2,7 → 0,8, dưới ngưỡng/sạch/không ước lượng được → 0", () => {
  assert.equal(ENHANCE_PREVIEW_DEINT_VERTICAL_BLEND_MIN_SIGMA, 2.7);
  assert.equal(ENHANCE_PREVIEW_DEINT_VERTICAL_BLEND_W, 0.8);
  assert.equal(deintVerticalBlendWeight(undefined), 0);
  assert.equal(deintVerticalBlendWeight(null), 0);
  assert.equal(deintVerticalBlendWeight(NaN), 0);
  // Sạch đã mã hóa σ̂ ≈ 1,81–2,04 (testsrc2 + x264 crf 18) → 0.
  assert.equal(deintVerticalBlendWeight(1.81), 0);
  assert.equal(deintVerticalBlendWeight(2.04), 0);
  assert.equal(deintVerticalBlendWeight(2.69), 0);
  // Nhiễu σ=15 đã mã hóa σ̂ ≈ 3,55–3,66 → 0,8 (ngưỡng 2,7 = trung điểm
  // 1,81 ↔ 3,66 — xem sigma-encode-196.mjs; ngưỡng 8,0 ban đầu sai vì
  // x264 ăn bớt nhiễu).
  assert.equal(deintVerticalBlendWeight(2.7), 0.8);
  assert.equal(deintVerticalBlendWeight(3.66), 0.8);
  assert.equal(deintVerticalBlendWeight(8.14), 0.8);
  assert.equal(deintVerticalBlendWeight(11.3), 0.8);
});

ok("plan: deintVerticalBlend = 0,8 khi tap áp + σ̂ ≥ 2,7; 0 khi sạch / không tap / toggle tắt / lời gọi cũ", () => {
  // Tap áp (drawScaleY 1) + nhiễu đã mã hóa (σ̂ 3,66 như clip nhiễu) → 0,8.
  const noisy = enhancePreviewPlan({ deinterlace: true }, true, false, 1, 0, 3.66);
  assert.equal(noisy.deinterlaceTap, true);
  assert.equal(noisy.deintVerticalBlend, 0.8);
  // Sạch (σ̂ ≈ 2,04 như testsrc2 đã mã hóa) → 0, giữ bob thuần.
  assert.equal(enhancePreviewPlan({ deinterlace: true }, true, false, 1, 0, 2.04).deintVerticalBlend, 0);
  // Không có σ̂ → 0 (không đoán bừa).
  assert.equal(enhancePreviewPlan({ deinterlace: true }, true, false, 1, 0, undefined).deintVerticalBlend, 0);
  // Không tap (dưới ngưỡng tỉ lệ) → 0 dù có nhiễu.
  assert.equal(enhancePreviewPlan({ deinterlace: true }, true, false, 0.5, 0, 11.3).deintVerticalBlend, 0);
  // Toggle tắt → 0.
  assert.equal(enhancePreviewPlan({ deinterlace: true }, false, false, 1, 0, 11.3).deintVerticalBlend, 0);
  // Lời gọi cũ (không truyền σ̂) giữ hành vi cũ: tap true, blend 0.
  const legacy = enhancePreviewPlan({ deinterlace: true }, true, false, 1);
  assert.equal(legacy.deinterlaceTap, true);
  assert.equal(legacy.deintVerticalBlend, 0);
  // Kèm denoise vẫn tính w từ σ̂ như thường.
  const withDenoise = enhancePreviewPlan({ deinterlace: true, denoise: { strength: 0.5 } }, true, false, 1, 0, 10.47);
  assert.equal(withDenoise.deintVerticalBlend, 0.8);
});

ok("hook debug mang deintVerticalBlend của plan", () => {
  const p = enhancePreviewPlan({ deinterlace: true }, true, false, 1, 0, 8.14);
  const d = enhancePreviewDebug("c1", p, false);
  assert.equal(d.deinterlaceTap, true);
  assert.equal(d.deintVerticalBlend, 0.8);
  assert.equal(d.offscreenApplied, false);
});

// --- Đợt 198 P2: α thích nghi theo chuyển động (N10/N5b) ----------------
// Nguồn số: probe-198-p2a/b (fixture P4 320×180, mô hình pixel y hệt
// harness P4, khớp từng chữ số ở baseline): vách α ≈ 0,5 (lật làm tròn
// 8-bit, giữa m=1,030 và 1,032); N10 cần m ≳ 1,04, N5b cần m ≲ 1,03.
// Ước lượng C5b_box (bob-top khung này − bob-top khung trước, box-blur 3×3,
// 3 dải): N10 13,803 / N5b 7,194 (tách 1,92×). Map tuyến tính: M=7,194 →
// m=1,0; M=13,803 → map 1,08, kẹp 1,05; kẹp [1,0; 1,05] (chỉ tăng, không giảm dưới
// giá trị hiệu chuẩn). Sim: N10 6,240/0,155 → 6,126/0,082 ĐẠT; N5b
// 6,803/0,107 → 6,810/0,109 ĐẠT (xem LIMITS P2-198 §2).
ok("denoiseMotionMultiplier: neo N5b 7,194 → 1,0; neo N10 13,803 → 1,05 (map 1,08, kẹp 1,05); không số → 1", () => {
  approx(denoiseMotionMultiplier(7.194), 1.0, 1e-9);
  approx(denoiseMotionMultiplier(13.803), 1.05, 1e-9);
  approx(denoiseMotionMultiplier(10.5), 1.04, 1e-3);
  approx(denoiseMotionMultiplier(0), 1.0, 1e-9);
  approx(denoiseMotionMultiplier(2.7), 1.0, 1e-9);
  approx(denoiseMotionMultiplier(100), 1.05, 1e-9);
  approx(denoiseMotionMultiplier(-5), 1.0, 1e-9);
  approx(denoiseMotionMultiplier(NaN), 1, 1e-9);
  approx(denoiseMotionMultiplier(Infinity), 1, 1e-9);
  // Đơn điệu tăng giữa hai neo (không nhảy qua vách trong khoảng neo).
  assert.ok(denoiseMotionMultiplier(9) > denoiseMotionMultiplier(8));
  assert.ok(denoiseMotionMultiplier(12) > denoiseMotionMultiplier(10));
});

ok("motionBandLumaFromRgba: 3 dải y≈0,2/0,5/0,8, mỗi dải 12 dòng; khung nhỏ → null", () => {
  const w = 4, h = 36;
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      data[i] = y; data[i + 1] = y; data[i + 2] = y; data[i + 3] = 255;
    }
  }
  const bands = motionBandLumaFromRgba(data, w, h);
  assert.ok(bands !== null);
  assert.equal(bands.length, 3 * w * 12);
  // Dải 0: y0=7 → hàng 7..18; dải 1: y0=18 → 18..29; dải 2: y0=min(24,28)=24 → 24..35.
  approx(bands[0], 7);
  approx(bands[11 * w], 18);
  approx(bands[12 * w], 18);
  approx(bands[2 * 12 * w], 24);
  approx(bands[2 * 12 * w + 11 * w], 35);
  assert.equal(motionBandLumaFromRgba(data, w, 11), null);
  assert.equal(motionBandLumaFromRgba(data, 1, h), null);
});

ok("motionBandLumaFromBandData: luma bt709 trên 3 dải cắt sẵn; buffer ngắn → null", () => {
  const w = 4;
  const bands = new Uint8ClampedArray(3 * w * 12 * 4);
  for (let i = 0; i < 3 * w * 12; i++) {
    bands[i * 4] = 50; bands[i * 4 + 1] = 50; bands[i * 4 + 2] = 50; bands[i * 4 + 3] = 255;
  }
  const lum = motionBandLumaFromBandData(bands, w);
  assert.ok(lum !== null);
  assert.equal(lum.length, 3 * w * 12);
  approx(lum[0], 50);
  approx(lum[lum.length - 1], 50);
  assert.equal(motionBandLumaFromBandData(new Uint8ClampedArray(10), w), null);
});

ok("motionEstimateFromBandLuma: khung giống hệt → 0; lệch hằng c → c; đầu vào sai → null", () => {
  const w = 4;
  const n = 3 * w * 12;
  const a = new Float64Array(n).fill(100);
  const b = new Float64Array(n).fill(100);
  approx(motionEstimateFromBandLuma(a, b, w) ?? -1, 0, 1e-9);
  const c = new Float64Array(n).fill(90);
  approx(motionEstimateFromBandLuma(a, c, w) ?? -1, 10, 1e-9);
  assert.equal(motionEstimateFromBandLuma(null, b, w), null);
  assert.equal(motionEstimateFromBandLuma(a, null, w), null);
  assert.equal(motionEstimateFromBandLuma(a, new Float64Array(n - 1), w), null);
  assert.equal(motionEstimateFromBandLuma(a, b, 1), null);
});

ok("plan: motionEstimate neo N10 → alpha 0,486×1,05 (map 1,08, kẹp 1,05); neo N5b → 0,486; không motion/NaN → 0,486", () => {
  const s = { denoise: { strength: 0.5 } };
  // frame ≥3 → warmup 1; không σ̂ → k=1; motion 13,803 → m=1,05 (map 1,08, kẹp 1,05).
  const hi = enhancePreviewPlan(s, true, false, 1, 5, undefined, undefined, undefined, 13.803);
  approx(hi.motionEstimate ?? -1, 13.803, 1e-9);
  approx(hi.denoiseMotionMultiplier, 1.05, 1e-9);
  approx(hi.denoiseBlendAlpha, 0.486 * 1.05, 1e-9);
  const lo = enhancePreviewPlan(s, true, false, 1, 5, undefined, undefined, undefined, 7.194);
  approx(lo.denoiseMotionMultiplier, 1.0, 1e-9);
  approx(lo.denoiseBlendAlpha, 0.486, 1e-9);
  // Lời gọi cũ (không truyền motion) giữ hành vi cũ.
  const legacy = enhancePreviewPlan(s, true, false, 1, 5);
  assert.equal(legacy.motionEstimate, null);
  approx(legacy.denoiseMotionMultiplier, 1, 1e-9);
  approx(legacy.denoiseBlendAlpha, 0.486, 1e-9);
  // NaN → như không truyền.
  const nan = enhancePreviewPlan(s, true, false, 1, 5, undefined, undefined, undefined, NaN);
  assert.equal(nan.motionEstimate, null);
  approx(nan.denoiseBlendAlpha, 0.486, 1e-9);
  // Toggle tắt → alpha 0, motion null, hệ số 1.
  const off = enhancePreviewPlan(s, false, false, 1, 5, undefined, undefined, undefined, 13.803);
  approx(off.denoiseBlendAlpha, 0);
  assert.equal(off.motionEstimate, null);
  approx(off.denoiseMotionMultiplier, 1, 1e-9);
});

ok("hook debug mang motionEstimate + denoiseMotionMultiplier của plan", () => {
  const p = enhancePreviewPlan({ denoise: { strength: 0.5 } }, true, false, 1, 5, undefined, undefined, undefined, 13.803);
  const d = enhancePreviewDebug("c1", p, true);
  approx(d.motionEstimate ?? -1, 13.803, 1e-9);
  approx(d.denoiseMotionMultiplier, 1.05, 1e-9);
  approx(d.denoiseBlendAlpha, 0.486 * 1.05, 1e-9);
});

// Đợt 203 P2 — σ̂ có gate theo dải (sửa ca ngược dấu Sintel w4s σ=10):
// mean 3 dải, trừ khi (mean − min > 3,0 VÀ min ≤ 11,0) thì dùng min.
ok("gatedNoiseSigmaFromBandSigmas: khung nhiễm w4s f11 dùng min, khung thường dùng mean", () => {
  // Số đo thật từ probe-203-p2e (file .yuv thô, 3 dải y=36/90/144):
  // w4s σ=10 f11 [7,99; 20,26; 21,82] → mean 16,69 (alpha0 chỉ 0,187,
  // R_rel 0,223 CHƯA) → gate dùng min 7,99 (alpha0 0,485, R_rel 0,008 ĐẠT).
  approx(gatedNoiseSigmaFromBandSigmas([7.99, 20.26, 21.82]), 7.99, 1e-9);
  // w4s σ=15 f11 [10,45; 22,24; 23,75] → min 10,45.
  approx(gatedNoiseSigmaFromBandSigmas([10.45, 22.24, 23.75]), 10.45, 1e-9);
  // w4s σ=9 f11 [7,48; 19,87; 21,45] → min 7,48.
  approx(gatedNoiseSigmaFromBandSigmas([7.48, 19.87, 21.45]), 7.48, 1e-9);
  // BBB w0s σ=10 f3 [10,03; 14,32; 9,6]: gap mean−min 1,72 < 3 → mean.
  approx(gatedNoiseSigmaFromBandSigmas([10.03, 14.32, 9.6]), (10.03 + 14.32 + 9.6) / 3, 1e-9);
  // N10 f3 [10,99; 6,44; 6,57]: gap 1,56 < 3 → mean 8,0 (gate không chạm
  // fixture — N10/N5b giữ nguyên).
  approx(gatedNoiseSigmaFromBandSigmas([10.99, 6.44, 6.57]), 8.0, 1e-9);
  // BBB pan σ=25 f3 [19,35; 19,27; 18,94]: gap 0,25 → mean.
  approx(gatedNoiseSigmaFromBandSigmas([19.35, 19.27, 18.94]), (19.35 + 19.27 + 18.94) / 3, 1e-9);
});

ok("gatedNoiseSigmaFromBandSigmas: trần min 11,5 chặn gate ở nhiễu cao + biên", () => {
  // w4s σ=18 f11 [11,88; 23,46; 24,93]: gap 8,21 > 3 NHƯNG min 11,88 > 11,5
  // → giữ mean (ở σ cao σ̂ đã đánh giá thấp, dùng min càng tệ — đo ở
  // probe-203-p2c: f11 σ=20 R_rel 0,009 → 0,078 nếu dùng min).
  approx(gatedNoiseSigmaFromBandSigmas([11.88, 23.46, 24.93]), (11.88 + 23.46 + 24.93) / 3, 1e-9);
  // w4s σ=25 f11 [15,12; 26,27; 27,52] → giữ mean.
  approx(gatedNoiseSigmaFromBandSigmas([15.12, 26.27, 27.52]), (15.12 + 26.27 + 27.52) / 3, 1e-9);
  // Đợt 204 P2 — trần nới 11,0 → 11,5 (probe-204-p2 §B/§C): tiền đề đợt 203
  // ("min 11,49 kích hoạt → hại") đo được là SAI dưới gate production.
  // w4s σ=11 f12 [11,38; 14,85; 17,06] → min 11,38 (R_rel 0,156 → 0,094 ĐẠT).
  approx(gatedNoiseSigmaFromBandSigmas([11.38, 14.85, 17.06]), 11.38, 1e-9);
  // w4s σ=18 f10 [11,49; 24,49; 20,2] → min 11,49 (R_rel 0,087 → 0,053,
  // CẢI THIỆN — không phải hại như giả thiết đợt 203).
  approx(gatedNoiseSigmaFromBandSigmas([11.49, 24.49, 20.2]), 11.49, 1e-9);
  // Sát trần: min 10,45 (w4s σ=15 f11) kích hoạt, min 11,49 (w4s σ=18 f10)
  // kích hoạt (mới từ đợt 204), min 11,88 (w4s σ=18 f11) không kích hoạt.
  approx(gatedNoiseSigmaFromBandSigmas([10.45, 22.24, 23.75]), 10.45, 1e-9);
  approx(gatedNoiseSigmaFromBandSigmas([11.49, 23.0, 24.0]), 11.49, 1e-9);
  approx(gatedNoiseSigmaFromBandSigmas([11.88, 23.0, 24.0]), (11.88 + 23.0 + 24.0) / 3, 1e-9);
  // Biên: mảng rỗng / toàn NaN → NaN; 1 dải → chính nó; thứ tự dải không
  // quan trọng (min nằm ở dải đầu hay cuối đều như nhau).
  assert.ok(Number.isNaN(gatedNoiseSigmaFromBandSigmas([])));
  assert.ok(Number.isNaN(gatedNoiseSigmaFromBandSigmas([NaN, Infinity])));
  approx(gatedNoiseSigmaFromBandSigmas([9.5]), 9.5, 1e-9);
  approx(gatedNoiseSigmaFromBandSigmas([21.82, 20.26, 7.99]), 7.99, 1e-9);
  // Giá trị không hữu hạn bị bỏ qua khi tính mean/min.
  approx(gatedNoiseSigmaFromBandSigmas([7.99, NaN, 21.82]), 7.99, 1e-9);
});

// Đợt 204 P2 — σ̂ THEO DẢI TRÊN RGBA (đồng bộ harness P4 sang estimator
// production): noiseSigmaBandSigmasFromRgba + estimateNoiseSigmaFromBands
// phải mirror đúng cách lấy 3 dải của preview.tsx (y=36/90/144 trên khung
// 320×180, mỗi dải 12 dòng) rồi gộp bằng gate đợt 203.
// Số kỳ vọng tính tay từ công thức E: dải 12 dòng × rộng 320 có
// n = 12×319 (ngang) + 11×320 (dọc) = 7348 cặp kề; mẫu cột xen kẽ
// 128/136 (chênh 8) cho E = 3828×8/7348, σ̂ = E/1,3. R=G=B nên luma
// bằng đúng giá trị kênh (0,2126+0,7152+0,0722 = 1).
ok("noiseSigmaBandSigmasFromRgba: 3 dải đúng vị trí y=36/90/144, khung phẳng cho 0", () => {
  const w = 320, h = 180;
  const flat = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) { flat[i * 4] = 128; flat[i * 4 + 1] = 128; flat[i * 4 + 2] = 128; flat[i * 4 + 3] = 255; }
  assert.deepEqual(noiseSigmaBandSigmasFromRgba(flat, w, h), [0, 0, 0]);
  approx(estimateNoiseSigmaFromBands(flat, w, h), 0, 1e-12);
  // Chỉ dải 0 (dòng 36–47) có mẫu xen kẽ cột chênh 8; dải 1/2 vẫn phẳng.
  const band0 = new Uint8ClampedArray(flat);
  for (let y = 36; y < 48; y++) for (let x = 0; x < w; x++) {
    const v = 128 + (x % 2) * 8;
    const i = (y * w + x) * 4;
    band0[i] = v; band0[i + 1] = v; band0[i + 2] = v;
  }
  const bs0 = noiseSigmaBandSigmasFromRgba(band0, w, h);
  approx(bs0[0], (3828 * 8 / 7348) / 1.3, 1e-9);
  assert.equal(bs0[1], 0);
  assert.equal(bs0[2], 0);
  // Gate không kích hoạt (gap mean−min ≈ 1,07 < 3) → estimate = mean.
  approx(estimateNoiseSigmaFromBands(band0, w, h), bs0[0] / 3, 1e-9);
  // Chỉ dải 2 (dòng 144–155) có mẫu xen kẽ chênh 40 → σ̂ dải ≈ 16,03;
  // gate kích hoạt (gap > 3, min 0 ≤ 11) → estimate = min = 0.
  const band2 = new Uint8ClampedArray(flat);
  for (let y = 144; y < 156; y++) for (let x = 0; x < w; x++) {
    const v = 128 + (x % 2) * 40;
    const i = (y * w + x) * 4;
    band2[i] = v; band2[i + 1] = v; band2[i + 2] = v;
  }
  const bs2 = noiseSigmaBandSigmasFromRgba(band2, w, h);
  assert.equal(bs2[0], 0);
  assert.equal(bs2[1], 0);
  approx(bs2[2], (3828 * 40 / 7348) / 1.3, 1e-9);
  approx(estimateNoiseSigmaFromBands(band2, w, h), 0, 1e-12);
  // Gai chỉ ở dòng 90 (đầu dải 1) → chỉ dải 1 > 0 — kiểm vị trí dải giữa.
  const row90 = new Uint8ClampedArray(flat);
  for (let x = 0; x < w; x++) {
    const v = 128 + (x % 2) * 8;
    const i = (90 * w + x) * 4;
    row90[i] = v; row90[i + 1] = v; row90[i + 2] = v;
  }
  const bs90 = noiseSigmaBandSigmasFromRgba(row90, w, h);
  assert.equal(bs90[0], 0);
  assert.ok(bs90[1] > 0);
  assert.equal(bs90[2], 0);
});

ok("estimateNoiseSigmaFromBands: guard khung nhỏ + nhất quán với gate", () => {
  const w = 320, h = 180;
  const frame = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const v = 128 + ((x * 7 + y * 13) % 5);
    const i = (y * w + x) * 4;
    frame[i] = v; frame[i + 1] = v; frame[i + 2] = v; frame[i + 3] = 255;
  }
  // Nhất quán từng số: estimate = gate(3 dải) — cùng một cách tính.
  approx(
    estimateNoiseSigmaFromBands(frame, w, h),
    gatedNoiseSigmaFromBandSigmas(noiseSigmaBandSigmasFromRgba(frame, w, h)),
    1e-12,
  );
  // Guard Y HỆT preview.tsx: w < 4 hoặc h < 36 → không dải → NaN.
  assert.deepEqual(noiseSigmaBandSigmasFromRgba(frame, 3, h), []);
  assert.deepEqual(noiseSigmaBandSigmasFromRgba(frame, w, 35), []);
  assert.ok(Number.isNaN(estimateNoiseSigmaFromBands(frame, 3, h)));
  assert.ok(Number.isNaN(estimateNoiseSigmaFromBands(frame, w, 35)));
});

// Đợt 205 P2 — HOLD σ̂ QUA CẮT CẢNH CÓ GUARD (ship quyết (r)-204 (1)):
// M ≥ 60 VÀ σ̂ khung trước ≤ guard (mặc định 11,5 = trần gate) → mượn σ̂
// trước; còn lại giữ σ̂ hiện tại. Số thật từ probe-204-p2b (w4s f14,
// σ̂ trước = gate khung f13; w2s f7, σ̂ trước ≈ 29,64).
ok("heldNoiseSigmaForCut: hold khi cắt cảnh + σ̂ trước đáng tin, chặn khi không đủ điều kiện", () => {
  assert.equal(DENOISE_SIGMA_HOLD_CUT_MOTION, 60);
  assert.equal(DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD, 11.5);
  assert.equal(DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD, DENOISE_SIGMA_BAND_MIN_CEILING);
  assert.equal(DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD_STRICT, 9.0);
  // Ca sửa w4s f14: σ=9 (σ̂ 21,30 → trước 6,61), σ=12 (22,60 → 8,14).
  approxHeld(heldNoiseSigmaForCut(21.3, 6.61, 93.9), 6.61, 1e-9);
  approxHeld(heldNoiseSigmaForCut(22.6, 8.14, 93.7), 8.14, 1e-9);
  // Biên ngưỡng cắt: M = 60 hold, M = 59,9 không.
  approxHeld(heldNoiseSigmaForCut(21.3, 6.61, 60), 6.61, 1e-9);
  approxHeld(heldNoiseSigmaForCut(21.3, 6.61, 59.9), 21.3, 1e-9);
  // Ca phá của hold không guard bị guard chặn: w2s f7 σ̂ trước 29,64;
  // f14 σ=22 σ̂ trước ≈ 13,5 — đều > 11,5 → giữ σ̂ hiện tại.
  approxHeld(heldNoiseSigmaForCut(16.0, 29.64, 69.7), 16.0, 1e-9);
  approxHeld(heldNoiseSigmaForCut(22.0, 13.5, 93.9), 22.0, 1e-9);
  // Biên guard: prev = 11,5 hold, prev = 11,51 không.
  approxHeld(heldNoiseSigmaForCut(21.3, 11.5, 93.9), 11.5, 1e-9);
  approxHeld(heldNoiseSigmaForCut(21.3, 11.51, 93.9), 21.3, 1e-9);
  // Thiếu dữ kiện → giữ current, không đoán bừa.
  approxHeld(heldNoiseSigmaForCut(21.3, null, 93.9), 21.3, 1e-9);
  approxHeld(heldNoiseSigmaForCut(21.3, 6.61, null), 21.3, 1e-9);
  approxHeld(heldNoiseSigmaForCut(21.3, NaN, 93.9), 21.3, 1e-9);
  assert.equal(heldNoiseSigmaForCut(null, 6.61, 93.9), null);
  assert.equal(heldNoiseSigmaForCut(NaN, 6.61, 93.9), NaN);
  // Guard không hữu hạn → giữ current.
  approxHeld(heldNoiseSigmaForCut(21.3, 6.61, 93.9, NaN), 21.3, 1e-9);
});

ok("heldNoiseSigmaForCut: guard chặt 9,0 chặn ca mòn biên nhưng giữ ca sửa (ứng viên đợt 205)", () => {
  // Ca mòn biên f14 σ=15/18 (σ̂ trước 9,64/11,14): guard 11,5 hold → thừa
  // làm mịn (0,140/0,132, biên 0,010/0,018); guard 9,0 chặn → giữ σ̂ gốc.
  approxHeld(heldNoiseSigmaForCut(22.0, 9.64, 93.9, 11.5), 9.64, 1e-9);
  approxHeld(heldNoiseSigmaForCut(22.0, 9.64, 93.9, 9.0), 22.0, 1e-9);
  approxHeld(heldNoiseSigmaForCut(22.0, 11.14, 93.9, 11.5), 11.14, 1e-9);
  approxHeld(heldNoiseSigmaForCut(22.0, 11.14, 93.9, 9.0), 22.0, 1e-9);
  // Ca sửa f14 σ=9–12 (σ̂ trước 6,61–8,14 ≤ 9,0): guard 9,0 vẫn hold.
  approxHeld(heldNoiseSigmaForCut(21.3, 6.61, 93.9, 9.0), 6.61, 1e-9);
  approxHeld(heldNoiseSigmaForCut(22.6, 8.14, 93.7, 9.0), 8.14, 1e-9);
  // Biên guard 9,0: prev = 9,0 hold, prev = 9,01 không.
  approxHeld(heldNoiseSigmaForCut(21.3, 9.0, 93.9, 9.0), 9.0, 1e-9);
  approxHeld(heldNoiseSigmaForCut(21.3, 9.01, 93.9, 9.0), 21.3, 1e-9);
});

runAll();
