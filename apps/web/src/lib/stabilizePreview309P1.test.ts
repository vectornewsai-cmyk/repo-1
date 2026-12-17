// stabilizePreview309P1.test.ts — Phase 9 đợt 309, luồng P1: arm AW
// (Q + GABOR filter-bank magnitude λ6). Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_GABOR_AW, STABILIZE_GABOR_AW_LAMBDA, STABILIZE_GABOR_AW_ORIENT,
  STABILIZE_PROJ_AV, STABILIZE_FARNE_AU, STABILIZE_HS_AT, STABILIZE_CHAMF_AS,
  STABILIZE_COHER_AR, STABILIZE_MORPHGRAD_AQ, STABILIZE_DIVNORM_AP,
  STABILIZE_NGF_AO, STABILIZE_SGM_AN, STABILIZE_MEDFILT_AM, STABILIZE_FGMASK_AL,
  STABILIZE_HAAR_AK, STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI,
  STABILIZE_ECC_AH, STABILIZE_DOG_AG, STABILIZE_PHASE_AF,
  STABILIZE_DEADBAND_AE, STABILIZE_LK_AD, STABILIZE_SSD_AC,
  STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z,
  STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W,
  STABILIZE_MART_Q, stabilizeGaborTranslation, stabilizeGaborMagnitude,
  estimateTranslation,
} from "./stabilizePreview";
let n = 0;
function check(name: string, fn: () => void) { n++; fn(); console.log(`ok ${n} - ${name}`); }
check("cờ GABOR_AW + mọi cờ arm cũ mặc định false; λ=6, 4 hướng", () => {
  for (const f of [STABILIZE_GABOR_AW, STABILIZE_PROJ_AV, STABILIZE_FARNE_AU,
    STABILIZE_HS_AT, STABILIZE_CHAMF_AS, STABILIZE_COHER_AR,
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
  assert.strictEqual(STABILIZE_GABOR_AW_LAMBDA, 6);
  assert.strictEqual(STABILIZE_GABOR_AW_ORIENT, 4);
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
check("Gabor 4 kênh độ lớn không âm, đúng khổ; khung giống hệt → dịch 0; hỏng → null", () => {
  const { prev, W, H } = shifted(0, 0);
  const chans = stabilizeGaborMagnitude(prev, W, H);
  assert.strictEqual(chans.length, 4);
  for (const c of chans) {
    assert.strictEqual(c.length, W * H);
    for (let i = 0; i < c.length; i += 97) assert.ok(c[i] >= 0 && Number.isFinite(c[i]));
  }
  const gb = stabilizeGaborTranslation(prev, prev, W, H);
  assert.ok(gb);
  assert.strictEqual(gb.dx, 0);
  assert.strictEqual(gb.dy, 0);
  assert.strictEqual(gb.blocksUsed, 5);
  assert.strictEqual(stabilizeGaborTranslation(prev, prev, 64, H), null);
  assert.strictEqual(stabilizeGaborTranslation(new Float64Array(4), new Float64Array(4), 2, 2), null);
});
check("Gabor khôi phục dịch (2,−1) trong 1px; cờ tắt estimate nguyên (2,−1)", () => {
  const { prev, curr, W, H } = shifted(2, -1);
  const gb = stabilizeGaborTranslation(prev, curr, W, H);
  assert.ok(gb);
  assert.ok(Math.abs(gb.dx - 2) <= 1, `dx=${gb.dx}`);
  assert.ok(Math.abs(gb.dy + 1) <= 1, `dy=${gb.dy}`);
  assert.ok(gb.confidence >= 0 && gb.confidence <= 1);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 2);
  assert.strictEqual(est.dy, -1);
});
check("Gabor dịch ngược (−2,1) đổi dấu; kẹp trong ±maxShift", () => {
  const { prev, curr, W, H } = shifted(-2, 1);
  const gb = stabilizeGaborTranslation(prev, curr, W, H);
  assert.ok(gb);
  assert.ok(gb.dx < 0 && gb.dy > 0, `dx=${gb.dx} dy=${gb.dy}`);
  assert.ok(Math.abs(gb.dx) <= 12 && Math.abs(gb.dy) <= 12);
});
console.log(`stabilizePreview309P1.test.ts: ${n} PASS`);
