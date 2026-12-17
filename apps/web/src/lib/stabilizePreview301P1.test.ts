// stabilizePreview301P1.test.ts — Phase 9 đợt 301, luồng P1: arm AP
// (Q + DIVISIVE NORMALIZATION r=8 eps=10 scale=32, aggregate 300
// §14.2 (q)). Bench bench-301/301b/301c: gap1 snap 11,63 → 9,61,
// m20140 20,56 → 16,66 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_DIVNORM_AP,
  STABILIZE_DIVNORM_AP_RADIUS,
  STABILIZE_DIVNORM_AP_EPS,
  STABILIZE_DIVNORM_AP_SCALE,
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
  stabilizeDivNormFrame,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ DIVNORM_AP + mọi cờ arm cũ mặc định false; r=8 eps=10 scale=32", () => {
  for (const f of [STABILIZE_DIVNORM_AP, STABILIZE_NGF_AO, STABILIZE_SGM_AN,
    STABILIZE_MEDFILT_AM, STABILIZE_FGMASK_AL, STABILIZE_HAAR_AK,
    STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI, STABILIZE_ECC_AH,
    STABILIZE_DOG_AG, STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE,
    STABILIZE_LK_AD, STABILIZE_SSD_AC, STABILIZE_BIDIR_AB,
    STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y,
    STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_DIVNORM_AP_RADIUS, 8);
  assert.strictEqual(STABILIZE_DIVNORM_AP_EPS, 10);
  assert.strictEqual(STABILIZE_DIVNORM_AP_SCALE, 32);
});

check("khung hằng → dn = 128 mọi pixel; hỏng → null", () => {
  const f = new Float64Array(128 * 72).fill(100);
  const dn = stabilizeDivNormFrame(f, 128, 72);
  assert.ok(dn);
  for (const v of dn) assert.strictEqual(v, 128);
  assert.strictEqual(stabilizeDivNormFrame(f, 64, 72), null);
  assert.strictEqual(stabilizeDivNormFrame(new Float64Array(4), 2, 2), null);
});

check("bất biến gain/offset toàn cục xấp xỉ: dn(2f+30) ≈ dn(f) khi eps nhỏ", () => {
  const W = 128, H = 72;
  const f = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    f[y * W + x] = 80 + 40 * Math.sin(x / 5) + 30 * Math.cos(y / 4) + ((x * 7 + y * 13) % 17);
  }
  const g = Float64Array.from(f, (v) => 2 * v + 30);
  const dnF = stabilizeDivNormFrame(f, W, H, 8, 0.001, 32);
  const dnG = stabilizeDivNormFrame(g, W, H, 8, 0.001, 32);
  assert.ok(dnF && dnG);
  let maxDiff = 0;
  for (let i = 0; i < W * H; i++) maxDiff = Math.max(maxDiff, Math.abs(dnF[i] - dnG[i]));
  assert.ok(maxDiff < 0.5, `maxDiff=${maxDiff}`);
});

check("dn + block-matching khôi phục dịch (3,−2) trên texture tổng hợp", () => {
  const W = 128, H = 72;
  const prev = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    prev[y * W + x] = 128 + 60 * Math.sin(x / 3.1) * Math.cos(y / 2.7) + ((x * 31 + y * 17) % 23);
  }
  const curr = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = Math.min(W - 1, Math.max(0, x - 3));
    const sy = Math.min(H - 1, Math.max(0, y + 2));
    curr[y * W + x] = prev[sy * W + sx];
  }
  const dnP = stabilizeDivNormFrame(prev, W, H);
  const dnC = stabilizeDivNormFrame(curr, W, H);
  assert.ok(dnP && dnC);
  // estimateTranslation cờ AP tắt = block cũ; chạy trên dn trực tiếp
  // kiểm toán dn (cùng đường estimateTranslationOnce trong nhánh AP).
  const est = estimateTranslation(dnP, dnC, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
  assert.strictEqual(est.blocksUsed, 5);
});

check("cờ tắt estimate nguyên vẹn: dịch (3,−2) trên luma gốc", () => {
  const W = 128, H = 72;
  const prev = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    prev[y * W + x] = 128 + 60 * Math.sin(x / 3.1) * Math.cos(y / 2.7) + ((x * 31 + y * 17) % 23);
  }
  const curr = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = Math.min(W - 1, Math.max(0, x - 3));
    const sy = Math.min(H - 1, Math.max(0, y + 2));
    curr[y * W + x] = prev[sy * W + sx];
  }
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});

console.log(`stabilizePreview301P1.test.ts: ${n} PASS`);
