// stabilizePreview298P1.test.ts — Phase 9 đợt 298, luồng P1: arm AM
// (Q + MEDIAN-PREFILTER AUXILIARY CHANNEL, trục bộ lọc trung vị phi
// tuyến, aggregate 297 §14.2 (q)). Bench bench-298/298b: gap1 snap
// 11,63 → 9,10, m20140 20,56 → 15,70 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_MEDFILT_AM,
  STABILIZE_MEDFILT_AM_WEIGHT,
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
  stabilizeMedian3,
  stabilizeMedFiltTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ MEDFILT_AM + FGMASK_AL/HAAR_AK/CENSUS_AJ/HARRIS_AI/ECC_AH/DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q mặc định false; weight=1", () => {
  for (const f of [STABILIZE_MEDFILT_AM, STABILIZE_FGMASK_AL, STABILIZE_HAAR_AK,
    STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI, STABILIZE_ECC_AH,
    STABILIZE_DOG_AG, STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE,
    STABILIZE_LK_AD, STABILIZE_SSD_AC, STABILIZE_BIDIR_AB,
    STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y,
    STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_MEDFILT_AM_WEIGHT, 1);
});

function synth(dx: number, dy: number) {
  const W = 128, H = 72;
  const prev = new Uint8Array(W * H);
  let seed = 42;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % 256; };
  for (let i = 0; i < W * H; i++) prev[i] = rnd();
  const curr = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = x - dx, sy = y - dy;
    curr[y * W + x] = sx >= 0 && sx < W && sy >= 0 && sy < H ? prev[sy * W + sx] : 0;
  }
  return { prev, curr, W, H };
}

check("median3 khử xung đơn: pixel 255 giữa nền 10 → 10; hỏng → null", () => {
  const W = 16, H = 16;
  const src = new Uint8Array(W * H).fill(10);
  src[8 * W + 8] = 255;
  const med = stabilizeMedian3(src, W, H);
  assert.ok(med);
  assert.strictEqual(med[8 * W + 8], 10);
  assert.strictEqual(stabilizeMedian3(new Float64Array(10), 128, 72), null);
});

check("medfilt khôi phục dịch nguyên (3,-2) đúng, blocksUsed=5, confidence cao", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const mf = stabilizeMedFiltTranslation(prev, curr, W, H);
  assert.ok(mf);
  assert.strictEqual(mf.dx, 3);
  assert.strictEqual(mf.dy, -2);
  assert.strictEqual(mf.blocksUsed, 5);
  assert.ok(mf.confidence >= 0.6, `conf=${mf.confidence}`);
});

check("medfilt không dịch → (0,0) cost 0; hỏng → null", () => {
  const { prev, W, H } = synth(0, 0);
  const mf = stabilizeMedFiltTranslation(prev, prev, W, H);
  assert.ok(mf);
  assert.strictEqual(mf.dx, 0);
  assert.strictEqual(mf.dy, 0);
  assert.strictEqual(mf.meanBestSad, 0);
  assert.strictEqual(stabilizeMedFiltTranslation(new Float64Array(10), new Float64Array(10), 128, 72), null);
});

check("cờ tắt estimateTranslation nguyên vẹn: dịch nguyên khôi phục đúng", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});
