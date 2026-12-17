// stabilizePreview310P1.test.ts — Phase 9 đợt 310, luồng P1: arm AX
// (Q + CLAHE tile 16x12 clip 2). Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_CLAHE_AX, STABILIZE_CLAHE_AX_TILE_W, STABILIZE_CLAHE_AX_TILE_H,
  STABILIZE_CLAHE_AX_CLIP, STABILIZE_GABOR_AW, STABILIZE_PROJ_AV,
  STABILIZE_FARNE_AU, STABILIZE_HS_AT, STABILIZE_CHAMF_AS,
  STABILIZE_COHER_AR, STABILIZE_MORPHGRAD_AQ, STABILIZE_DIVNORM_AP,
  STABILIZE_NGF_AO, STABILIZE_SGM_AN, STABILIZE_MEDFILT_AM,
  STABILIZE_FGMASK_AL, STABILIZE_HAAR_AK, STABILIZE_CENSUS_AJ,
  STABILIZE_HARRIS_AI, STABILIZE_ECC_AH, STABILIZE_DOG_AG,
  STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE, STABILIZE_LK_AD,
  STABILIZE_SSD_AC, STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA,
  STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X,
  STABILIZE_AGGMEAN_W, STABILIZE_MART_Q,
  stabilizeClaheFrame, stabilizeClaheTranslation, estimateTranslation,
} from "./stabilizePreview";
let n = 0;
function check(name: string, fn: () => void) { n++; fn(); console.log(`ok ${n} - ${name}`); }
check("cờ CLAHE_AX + mọi cờ arm cũ mặc định false; tile 16x12 clip 2", () => {
  for (const f of [STABILIZE_CLAHE_AX, STABILIZE_GABOR_AW, STABILIZE_PROJ_AV,
    STABILIZE_FARNE_AU, STABILIZE_HS_AT, STABILIZE_CHAMF_AS,
    STABILIZE_COHER_AR, STABILIZE_MORPHGRAD_AQ, STABILIZE_DIVNORM_AP,
    STABILIZE_NGF_AO, STABILIZE_SGM_AN, STABILIZE_MEDFILT_AM,
    STABILIZE_FGMASK_AL, STABILIZE_HAAR_AK, STABILIZE_CENSUS_AJ,
    STABILIZE_HARRIS_AI, STABILIZE_ECC_AH, STABILIZE_DOG_AG,
    STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE, STABILIZE_LK_AD,
    STABILIZE_SSD_AC, STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA,
    STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X,
    STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_CLAHE_AX_TILE_W, 16);
  assert.strictEqual(STABILIZE_CLAHE_AX_TILE_H, 12);
  assert.strictEqual(STABILIZE_CLAHE_AX_CLIP, 2);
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
check("CLAHE khung đúng khổ, giá trị trong [0,255]; giống hệt → dịch 0; hỏng → null", () => {
  const { prev, W, H } = shifted(0, 0);
  const cf = stabilizeClaheFrame(prev, W, H);
  assert.ok(cf);
  assert.strictEqual(cf.length, W * H);
  for (let i = 0; i < cf.length; i += 97) {
    assert.ok(cf[i] >= 0 && cf[i] <= 255 && Number.isFinite(cf[i]));
  }
  const cx = stabilizeClaheTranslation(prev, prev, W, H);
  assert.ok(cx);
  assert.strictEqual(cx.dx, 0);
  assert.strictEqual(cx.dy, 0);
  assert.strictEqual(cx.blocksUsed, 5);
  assert.strictEqual(stabilizeClaheFrame(prev, 64, H), null);
  assert.strictEqual(stabilizeClaheTranslation(new Float64Array(4), new Float64Array(4), 2, 2), null);
});
check("CLAHE khôi phục dịch (2,-1) trong 1px; cờ tắt estimate nguyên (2,-1)", () => {
  const { prev, curr, W, H } = shifted(2, -1);
  const cx = stabilizeClaheTranslation(prev, curr, W, H);
  assert.ok(cx);
  assert.ok(Math.abs(cx.dx - 2) <= 1, `dx=${cx.dx}`);
  assert.ok(Math.abs(cx.dy + 1) <= 1, `dy=${cx.dy}`);
  assert.ok(cx.confidence >= 0 && cx.confidence <= 1);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 2);
  assert.strictEqual(est.dy, -1);
});
check("CLAHE dịch ngược (-2,1) đổi dấu; kẹp trong ±maxShift; khung phẳng đơn điệu", () => {
  const { prev, curr, W, H } = shifted(-2, 1);
  const cx = stabilizeClaheTranslation(prev, curr, W, H);
  assert.ok(cx);
  assert.ok(cx.dx < 0 && cx.dy > 0, `dx=${cx.dx} dy=${cx.dy}`);
  assert.ok(Math.abs(cx.dx) <= 12 && Math.abs(cx.dy) <= 12);
  const flat = new Float64Array(128 * 72).fill(128);
  const cf = stabilizeClaheFrame(flat, 128, 72);
  assert.ok(cf);
  for (let i = 0; i < cf.length; i += 499) assert.ok(cf[i] >= 0 && cf[i] <= 255);
});
console.log(`stabilizePreview310P1.test.ts: ${n} PASS`);
