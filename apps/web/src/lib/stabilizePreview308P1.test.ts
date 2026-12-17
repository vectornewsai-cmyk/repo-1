// stabilizePreview308P1.test.ts — Phase 9 đợt 308, luồng P1: arm AV
// (Q + PROJECTION-PROFILE marginal bands=8). Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_PROJ_AV, STABILIZE_PROJ_AV_BANDS,
  STABILIZE_FARNE_AU, STABILIZE_HS_AT, STABILIZE_CHAMF_AS, STABILIZE_COHER_AR,
  STABILIZE_MORPHGRAD_AQ, STABILIZE_DIVNORM_AP, STABILIZE_NGF_AO,
  STABILIZE_SGM_AN, STABILIZE_MEDFILT_AM, STABILIZE_FGMASK_AL,
  STABILIZE_HAAR_AK, STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI,
  STABILIZE_ECC_AH, STABILIZE_DOG_AG, STABILIZE_PHASE_AF,
  STABILIZE_DEADBAND_AE, STABILIZE_LK_AD, STABILIZE_SSD_AC,
  STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z,
  STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W,
  STABILIZE_MART_Q, stabilizeProjTranslation, estimateTranslation,
} from "./stabilizePreview";
let n = 0;
function check(name: string, fn: () => void) { n++; fn(); console.log(`ok ${n} - ${name}`); }
check("cờ PROJ_AV + mọi cờ arm cũ mặc định false; bands=8", () => {
  for (const f of [STABILIZE_PROJ_AV, STABILIZE_FARNE_AU, STABILIZE_HS_AT,
    STABILIZE_CHAMF_AS, STABILIZE_COHER_AR, STABILIZE_MORPHGRAD_AQ,
    STABILIZE_DIVNORM_AP, STABILIZE_NGF_AO, STABILIZE_SGM_AN,
    STABILIZE_MEDFILT_AM, STABILIZE_FGMASK_AL, STABILIZE_HAAR_AK,
    STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI, STABILIZE_ECC_AH,
    STABILIZE_DOG_AG, STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE,
    STABILIZE_LK_AD, STABILIZE_SSD_AC, STABILIZE_BIDIR_AB,
    STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y,
    STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_PROJ_AV_BANDS, 8);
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
check("Proj khung giống hệt → dịch ~0, blocksUsed 5; hỏng → null", () => {
  const { prev, W, H } = shifted(0, 0);
  const pj = stabilizeProjTranslation(prev, prev, W, H);
  assert.ok(pj);
  assert.ok(Math.abs(pj.dx) < 0.01 && Math.abs(pj.dy) < 0.01);
  assert.strictEqual(pj.blocksUsed, 5);
  assert.strictEqual(stabilizeProjTranslation(prev, prev, 64, H), null);
  assert.strictEqual(stabilizeProjTranslation(new Float64Array(4), new Float64Array(4), 2, 2), null);
});
check("Proj khôi phục hướng dịch (2,−1) trong 1px; cờ tắt estimate nguyên (2,−1)", () => {
  const { prev, curr, W, H } = shifted(2, -1);
  const pj = stabilizeProjTranslation(prev, curr, W, H);
  assert.ok(pj);
  assert.ok(Math.abs(pj.dx - 2) < 1, `dx=${pj.dx}`);
  assert.ok(Math.abs(pj.dy + 1) < 1, `dy=${pj.dy}`);
  assert.ok(pj.confidence >= 0 && pj.confidence <= 1);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 2);
  assert.strictEqual(est.dy, -1);
});
check("Proj dịch ngược (−2,1) đổi dấu; kẹp trong ±maxShift", () => {
  const { prev, curr, W, H } = shifted(-2, 1);
  const pj = stabilizeProjTranslation(prev, curr, W, H);
  assert.ok(pj);
  assert.ok(pj.dx < -1 && pj.dy > 0, `dx=${pj.dx} dy=${pj.dy}`);
  assert.ok(Math.abs(pj.dx) <= 12 && Math.abs(pj.dy) <= 12);
});
console.log(`stabilizePreview308P1.test.ts: ${n} PASS`);
