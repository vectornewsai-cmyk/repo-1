// stabilizePreview307P1.test.ts — Phase 9 đợt 307, luồng P1: arm AU
// (Q + FARNEBÄCK r=3 iter=2 eps=0,05 preblur1). Bench bench-307c: gap1 snap
// 11,63 → 3,93, m20140 20,56 → 6,44 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_FARNE_AU,
  STABILIZE_FARNE_AU_RADIUS,
  STABILIZE_FARNE_AU_ITER,
  STABILIZE_FARNE_AU_EPS,
  STABILIZE_FARNE_AU_PREBLUR,
  STABILIZE_HS_AT,
  STABILIZE_CHAMF_AS,
  STABILIZE_COHER_AR,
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
  stabilizeFarneTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ FARNE_AU + mọi cờ arm cũ mặc định false; r=3 iter=2 eps=0,05 preblur=1", () => {
  for (const f of [STABILIZE_FARNE_AU, STABILIZE_HS_AT, STABILIZE_CHAMF_AS, STABILIZE_COHER_AR,
    STABILIZE_MORPHGRAD_AQ, STABILIZE_DIVNORM_AP, STABILIZE_NGF_AO,
    STABILIZE_SGM_AN, STABILIZE_MEDFILT_AM, STABILIZE_FGMASK_AL,
    STABILIZE_HAAR_AK, STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI,
    STABILIZE_ECC_AH, STABILIZE_DOG_AG, STABILIZE_PHASE_AF,
    STABILIZE_DEADBAND_AE, STABILIZE_LK_AD, STABILIZE_SSD_AC,
    STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z,
    STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W,
    STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_FARNE_AU_RADIUS, 3);
  assert.strictEqual(STABILIZE_FARNE_AU_ITER, 2);
  assert.strictEqual(STABILIZE_FARNE_AU_EPS, 0.05);
  assert.strictEqual(STABILIZE_FARNE_AU_PREBLUR, 1);
});

function shifted(dx: number, dy: number) {
  const W = 128, H = 72;
  const prev = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    prev[y * W + x] = 100 + 60 * Math.sin(x / 3.1) * Math.cos(y / 2.7) + ((x * 31 + y * 17) % 23);
  }
  const curr = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = Math.min(W - 1, Math.max(0, x - dx));
    const sy = Math.min(H - 1, Math.max(0, y - dy));
    curr[y * W + x] = prev[sy * W + sx];
  }
  return { prev, curr, W, H };
}

check("Farnebäck khung giống hệt → dịch ~0, blocksUsed 5; hỏng → null", () => {
  const { prev, W, H } = shifted(0, 0);
  const fb = stabilizeFarneTranslation(prev, prev, W, H);
  assert.ok(fb);
  assert.ok(Math.abs(fb.dx) < 0.01 && Math.abs(fb.dy) < 0.01);
  assert.strictEqual(fb.blocksUsed, 5);
  assert.strictEqual(stabilizeFarneTranslation(prev, prev, 64, H), null);
  assert.strictEqual(stabilizeFarneTranslation(new Float64Array(4), new Float64Array(4), 2, 2), null);
});

check("Farnebäck khôi phục hướng dịch (2,−1) trong 1px; cờ tắt estimate nguyên (2,−1)", () => {
  const { prev, curr, W, H } = shifted(2, -1);
  const fb = stabilizeFarneTranslation(prev, curr, W, H);
  assert.ok(fb);
  assert.ok(Math.abs(fb.dx - 2) < 1, `dx=${fb.dx}`);
  assert.ok(Math.abs(fb.dy + 1) < 1, `dy=${fb.dy}`);
  assert.ok(fb.confidence >= 0 && fb.confidence <= 1);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 2);
  assert.strictEqual(est.dy, -1);
});

check("Farnebäck dịch ngược (−2,1) đổi dấu; kẹp trong ±maxShift", () => {
  const { prev, curr, W, H } = shifted(-2, 1);
  const fb = stabilizeFarneTranslation(prev, curr, W, H);
  assert.ok(fb);
  assert.ok(fb.dx < -1 && fb.dy > 0, `dx=${fb.dx} dy=${fb.dy}`);
  assert.ok(Math.abs(fb.dx) <= 12 && Math.abs(fb.dy) <= 12);
});

console.log(`stabilizePreview307P1.test.ts: ${n} PASS`);
