// stabilizePreview311P1.test.ts — Phase 9 đợt 311, luồng P1: arm AY
// (Q + non-local means h=16 search r=2 patch 3x3). Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_NLM_AY, STABILIZE_NLM_AY_H, STABILIZE_NLM_AY_SEARCH_R,
  STABILIZE_NLM_AY_SIGMA, STABILIZE_CLAHE_AX, STABILIZE_GABOR_AW,
  STABILIZE_PROJ_AV, STABILIZE_FARNE_AU, STABILIZE_HS_AT,
  STABILIZE_CHAMF_AS, STABILIZE_COHER_AR, STABILIZE_MORPHGRAD_AQ,
  STABILIZE_DIVNORM_AP, STABILIZE_NGF_AO, STABILIZE_SGM_AN,
  STABILIZE_MEDFILT_AM, STABILIZE_FGMASK_AL, STABILIZE_HAAR_AK,
  STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI, STABILIZE_ECC_AH,
  STABILIZE_DOG_AG, STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE,
  STABILIZE_LK_AD, STABILIZE_SSD_AC, STABILIZE_BIDIR_AB,
  STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y,
  STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W, STABILIZE_MART_Q,
  stabilizeNlmFrame, stabilizeNlmTranslation, estimateTranslation,
} from "./stabilizePreview";
let n = 0;
function check(name: string, fn: () => void) { n++; fn(); console.log(`ok ${n} - ${name}`); }
check("cờ NLM_AY + mọi cờ arm cũ mặc định false; h=16 r=2 sigma=5", () => {
  for (const f of [STABILIZE_NLM_AY, STABILIZE_CLAHE_AX, STABILIZE_GABOR_AW,
    STABILIZE_PROJ_AV, STABILIZE_FARNE_AU, STABILIZE_HS_AT,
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
  assert.strictEqual(STABILIZE_NLM_AY_H, 16);
  assert.strictEqual(STABILIZE_NLM_AY_SEARCH_R, 2);
  assert.strictEqual(STABILIZE_NLM_AY_SIGMA, 5);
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
check("NLM khung đúng khổ hữu hạn; giống hệt → dịch 0; hỏng → null; khung phẳng giữ nguyên", () => {
  const { prev, W, H } = shifted(0, 0);
  const nf = stabilizeNlmFrame(prev, W, H);
  assert.ok(nf);
  assert.strictEqual(nf.length, W * H);
  for (let i = 0; i < nf.length; i += 97) assert.ok(Number.isFinite(nf[i]));
  const tr = stabilizeNlmTranslation(prev, prev, W, H);
  assert.ok(tr);
  assert.strictEqual(tr.dx, 0);
  assert.strictEqual(tr.dy, 0);
  assert.strictEqual(stabilizeNlmFrame(new Float64Array(10), W, H), null);
  const flat = new Float64Array(W * H).fill(128);
  const ff = stabilizeNlmFrame(flat, W, H);
  assert.ok(ff);
  for (let i = 0; i < ff.length; i += 131) assert.ok(Math.abs(ff[i] - 128) < 1e-9);
});
check("NLM khôi phục dịch (2,-1) trong 1px; cờ tắt estimate nguyên vẹn", () => {
  const { prev, curr, W, H } = shifted(2, -1);
  const tr = stabilizeNlmTranslation(prev, curr, W, H);
  assert.ok(tr);
  assert.ok(Math.abs(tr.dx - 2) <= 1, `dx=${tr.dx}`);
  assert.ok(Math.abs(tr.dy - (-1)) <= 1, `dy=${tr.dy}`);
  const base = estimateTranslation(prev, curr, W, H);
  assert.ok(base);
  assert.ok(Math.abs(base.dx - 2) <= 1 && Math.abs(base.dy - (-1)) <= 1);
});
check("NLM dịch ngược đổi dấu + kẹp ±maxShift", () => {
  const a = shifted(3, 2);
  const fwd = stabilizeNlmTranslation(a.prev, a.curr, a.W, a.H);
  const bwd = stabilizeNlmTranslation(a.curr, a.prev, a.W, a.H);
  assert.ok(fwd && bwd);
  assert.ok(Math.abs(fwd.dx + bwd.dx) <= 1, `${fwd.dx} ${bwd.dx}`);
  assert.ok(Math.abs(fwd.dy + bwd.dy) <= 1, `${fwd.dy} ${bwd.dy}`);
  assert.ok(Math.abs(fwd.dx) <= 12 && Math.abs(fwd.dy) <= 12);
});
console.log(`stabilizePreview311P1.test.ts: ${n} PASS`);
