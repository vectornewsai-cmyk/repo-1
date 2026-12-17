// stabilizePreview304P1.test.ts — Phase 9 đợt 304, luồng P1: arm AS
// (Q + CHAMFER DISTANCE-TRANSFORM AUX thr=40 cap=8 scale=4 w=1,
// aggregate 303 §14.2 (q)). Bench bench-304: gap1 snap 11,63 →
// 11,20, m20140 20,56 → 16,88 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_CHAMF_AS,
  STABILIZE_CHAMF_AS_THR,
  STABILIZE_CHAMF_AS_CAP,
  STABILIZE_CHAMF_AS_SCALE,
  STABILIZE_CHAMF_AS_WEIGHT,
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
  stabilizeChamfFrame,
  stabilizeChamfTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ CHAMF_AS + mọi cờ arm cũ mặc định false; thr=40 cap=8 scale=4 weight=1", () => {
  for (const f of [STABILIZE_CHAMF_AS, STABILIZE_COHER_AR, STABILIZE_MORPHGRAD_AQ,
    STABILIZE_DIVNORM_AP, STABILIZE_NGF_AO, STABILIZE_SGM_AN, STABILIZE_MEDFILT_AM,
    STABILIZE_FGMASK_AL, STABILIZE_HAAR_AK, STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI,
    STABILIZE_ECC_AH, STABILIZE_DOG_AG, STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE,
    STABILIZE_LK_AD, STABILIZE_SSD_AC, STABILIZE_BIDIR_AB,
    STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y,
    STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_CHAMF_AS_THR, 40);
  assert.strictEqual(STABILIZE_CHAMF_AS_CAP, 8);
  assert.strictEqual(STABILIZE_CHAMF_AS_SCALE, 4);
  assert.strictEqual(STABILIZE_CHAMF_AS_WEIGHT, 1);
});

check("khung hằng → DT = cap*scale = 32 mọi pixel (không cạnh); hỏng → null", () => {
  const f = new Float64Array(128 * 72).fill(100);
  const dt = stabilizeChamfFrame(f, 128, 72);
  assert.ok(dt);
  for (const v of dt) assert.strictEqual(v, 32);
  assert.strictEqual(stabilizeChamfFrame(f, 64, 72), null);
  assert.strictEqual(stabilizeChamfFrame(new Float64Array(4), 2, 2), null);
});

check("DT bậc thang dọc: 0 tại cạnh, tăng 4/px, kẹp 32 xa cạnh", () => {
  const W = 128, H = 72;
  const f = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) f[y * W + x] = x < 64 ? 50 : 150;
  const dt = stabilizeChamfFrame(f, W, H);
  assert.ok(dt);
  assert.strictEqual(dt[36 * W + 63], 0);
  assert.strictEqual(dt[36 * W + 64], 0);
  assert.strictEqual(dt[36 * W + 60], 12);
  assert.strictEqual(dt[36 * W + 70], 24);
  assert.strictEqual(dt[36 * W + 10], 32);
  assert.strictEqual(dt[36 * W + 120], 32);
  for (const v of dt) assert.ok(v >= 0 && v <= 32);
});

check("DT bất biến offset toàn cục (gradient không đổi)", () => {
  const W = 128, H = 72;
  const f = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    f[y * W + x] = 40 + ((x >> 3) % 2) * 100 + ((y >> 4) % 2) * 40 + ((x * 7 + y * 13) % 11);
  }
  const dtF = stabilizeChamfFrame(f, W, H);
  const dtOff = stabilizeChamfFrame(Float64Array.from(f, (v) => v + 30), W, H);
  assert.ok(dtF && dtOff);
  for (let i = 0; i < W * H; i++) assert.strictEqual(dtF[i], dtOff[i]);
});

check("chamf-aux block-matching khôi phục dịch (3,−2), blocksUsed 5; cờ tắt estimate nguyên", () => {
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
  const ch = stabilizeChamfTranslation(prev, curr, W, H);
  assert.ok(ch);
  assert.strictEqual(ch.dx, 3);
  assert.strictEqual(ch.dy, -2);
  assert.strictEqual(ch.blocksUsed, 5);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});

console.log(`stabilizePreview304P1.test.ts: ${n} PASS`);
