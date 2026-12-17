// stabilizePreview302P1.test.ts — Phase 9 đợt 302, luồng P1: arm AQ
// (Q + MORPHOLOGICAL GRADIENT AUX range 3×3 w=1, aggregate 301
// §14.2 (q)). Bench bench-302/302b: gap1 snap 11,63 → 9,10,
// m20140 20,56 → 14,52 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_MORPHGRAD_AQ,
  STABILIZE_MORPHGRAD_AQ_WEIGHT,
  STABILIZE_DIVNORM_AP,
  STABILIZE_NGF_AO,
  STABILIZE_SGM_AN,
  STABILIZE_MEDFILT_AM,
  STABILIZE_FGMASK_AL,
  STABILIZE_HAAR_AK,
  STABILIZE_CENSUS_AJ,
  STABILIZE_HARRIS_AI,
  STABILIZE_ECC_AH,
  STABILIZE_DOG_AG,
  STABILIZE_PHASE_AF,
  STABILIZE_DEADBAND_AE,
  STABILIZE_LK_AD,
  STABILIZE_SSD_AC,
  STABILIZE_BIDIR_AB,
  STABILIZE_SUBPXQ_AA,
  STABILIZE_MULTIBASE_Z,
  STABILIZE_ANCHOR_Y,
  STABILIZE_BIGBLOCK_X,
  STABILIZE_AGGMEAN_W,
  STABILIZE_MART_Q,
  stabilizeMorphGradFrame,
  stabilizeMorphGradTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ MORPHGRAD_AQ + mọi cờ arm cũ mặc định false; weight=1", () => {
  for (const f of [STABILIZE_MORPHGRAD_AQ, STABILIZE_DIVNORM_AP, STABILIZE_NGF_AO,
    STABILIZE_SGM_AN, STABILIZE_MEDFILT_AM, STABILIZE_FGMASK_AL, STABILIZE_HAAR_AK,
    STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI, STABILIZE_ECC_AH,
    STABILIZE_DOG_AG, STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE,
    STABILIZE_LK_AD, STABILIZE_SSD_AC, STABILIZE_BIDIR_AB,
    STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y,
    STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_MORPHGRAD_AQ_WEIGHT, 1);
});

check("khung hằng → mg = 0 mọi pixel; hỏng → null", () => {
  const f = new Float64Array(128 * 72).fill(100);
  const mg = stabilizeMorphGradFrame(f, 128, 72);
  assert.ok(mg);
  for (const v of mg) assert.strictEqual(v, 0);
  assert.strictEqual(stabilizeMorphGradFrame(f, 64, 72), null);
  assert.strictEqual(stabilizeMorphGradFrame(new Float64Array(4), 2, 2), null);
});

check("mg bất biến offset toàn cục; gain 2× → mg gấp đôi", () => {
  const W = 128, H = 72;
  const f = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    f[y * W + x] = 80 + 40 * Math.sin(x / 5) + 30 * Math.cos(y / 4) + ((x * 7 + y * 13) % 17);
  }
  const mgF = stabilizeMorphGradFrame(f, W, H);
  const mgOff = stabilizeMorphGradFrame(Float64Array.from(f, (v) => v + 30), W, H);
  const mgGain = stabilizeMorphGradFrame(Float64Array.from(f, (v) => 2 * v), W, H);
  assert.ok(mgF && mgOff && mgGain);
  for (let i = 0; i < W * H; i++) {
    assert.ok(Math.abs(mgF[i] - mgOff[i]) < 1e-9);
    assert.ok(Math.abs(mgGain[i] - 2 * mgF[i]) < 1e-9);
  }
});

check("mg tại bậc thang dọc = biên độ bậc; xa bậc = 0", () => {
  const W = 128, H = 72;
  const f = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) f[y * W + x] = x < 64 ? 50 : 150;
  const mg = stabilizeMorphGradFrame(f, W, H);
  assert.ok(mg);
  assert.strictEqual(mg[36 * W + 63], 100);
  assert.strictEqual(mg[36 * W + 64], 100);
  assert.strictEqual(mg[36 * W + 10], 0);
  assert.strictEqual(mg[36 * W + 120], 0);
});

check("morph-aux block-matching khôi phục dịch (3,−2), blocksUsed 5; cờ tắt estimate nguyên", () => {
  const W = 128, H = 72;
  const prev = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    prev[y * W + x] = 100 + 60 * Math.sin(x / 3.1) * Math.cos(y / 2.7) + ((x * 31 + y * 17) % 23);
  }
  const curr = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = Math.min(W - 1, Math.max(0, x - 3));
    const sy = Math.min(H - 1, Math.max(0, y + 2));
    curr[y * W + x] = prev[sy * W + sx];
  }
  const mg = stabilizeMorphGradTranslation(prev, curr, W, H);
  assert.ok(mg);
  assert.strictEqual(mg.dx, 3);
  assert.strictEqual(mg.dy, -2);
  assert.strictEqual(mg.blocksUsed, 5);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});

console.log(`stabilizePreview302P1.test.ts: ${n} PASS`);
