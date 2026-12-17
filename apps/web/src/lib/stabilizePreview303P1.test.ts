// stabilizePreview303P1.test.ts — Phase 9 đợt 303, luồng P1: arm AR
// (Q + STRUCTURE-TENSOR COHERENCE AUX r=2 scale=32 w=1, aggregate
// 302 §14.2 (q)). Bench bench-303/303b: gap1 snap 11,63 → 9,01,
// m20140 20,56 → 16,53 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_COHER_AR,
  STABILIZE_COHER_AR_RADIUS,
  STABILIZE_COHER_AR_SCALE,
  STABILIZE_COHER_AR_WEIGHT,
  STABILIZE_MORPHGRAD_AQ,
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
  stabilizeCoherFrame,
  stabilizeCoherTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ COHER_AR + mọi cờ arm cũ mặc định false; r=2 scale=32 weight=1", () => {
  for (const f of [STABILIZE_COHER_AR, STABILIZE_MORPHGRAD_AQ, STABILIZE_DIVNORM_AP,
    STABILIZE_NGF_AO, STABILIZE_SGM_AN, STABILIZE_MEDFILT_AM, STABILIZE_FGMASK_AL,
    STABILIZE_HAAR_AK, STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI, STABILIZE_ECC_AH,
    STABILIZE_DOG_AG, STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE,
    STABILIZE_LK_AD, STABILIZE_SSD_AC, STABILIZE_BIDIR_AB,
    STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y,
    STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_COHER_AR_RADIUS, 2);
  assert.strictEqual(STABILIZE_COHER_AR_SCALE, 32);
  assert.strictEqual(STABILIZE_COHER_AR_WEIGHT, 1);
});

check("khung hằng → coh = 0 mọi pixel; hỏng → null", () => {
  const f = new Float64Array(128 * 72).fill(100);
  const co = stabilizeCoherFrame(f, 128, 72);
  assert.ok(co);
  for (const v of co) assert.strictEqual(v, 0);
  assert.strictEqual(stabilizeCoherFrame(f, 64, 72), null);
  assert.strictEqual(stabilizeCoherFrame(new Float64Array(4), 2, 2), null);
});

check("coh bất biến offset + gain toàn cục (tỉ số eigenvalue)", () => {
  const W = 128, H = 72;
  const f = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    f[y * W + x] = 80 + 40 * Math.sin(x / 5) + 30 * Math.cos(y / 4) + ((x * 7 + y * 13) % 17);
  }
  const coF = stabilizeCoherFrame(f, W, H);
  const coOff = stabilizeCoherFrame(Float64Array.from(f, (v) => v + 30), W, H);
  const coGain = stabilizeCoherFrame(Float64Array.from(f, (v) => 2 * v + 10), W, H);
  assert.ok(coF && coOff && coGain);
  for (let i = 0; i < W * H; i++) {
    assert.ok(Math.abs(coF[i] - coOff[i]) < 1e-9);
    assert.ok(Math.abs(coF[i] - coGain[i]) < 1e-9);
    assert.ok(coF[i] >= 0 && coF[i] <= 32);
  }
});

check("coh tại bậc thang dọc = 32 (gradient một hướng); xa bậc = 0", () => {
  const W = 128, H = 72;
  const f = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) f[y * W + x] = x < 64 ? 50 : 150;
  const co = stabilizeCoherFrame(f, W, H);
  assert.ok(co);
  assert.ok(Math.abs(co[36 * W + 63] - 32) < 1e-9);
  assert.ok(Math.abs(co[36 * W + 64] - 32) < 1e-9);
  assert.strictEqual(co[36 * W + 10], 0);
  assert.strictEqual(co[36 * W + 120], 0);
});

check("coher-aux block-matching khôi phục dịch (3,−2), blocksUsed 5; cờ tắt estimate nguyên", () => {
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
  const co = stabilizeCoherTranslation(prev, curr, W, H);
  assert.ok(co);
  assert.strictEqual(co.dx, 3);
  assert.strictEqual(co.dy, -2);
  assert.strictEqual(co.blocksUsed, 5);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});

console.log(`stabilizePreview303P1.test.ts: ${n} PASS`);
