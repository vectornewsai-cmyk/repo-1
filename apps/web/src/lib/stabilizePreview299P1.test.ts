// stabilizePreview299P1.test.ts — Phase 9 đợt 299, luồng P1: arm AN
// (Q + SGM SPATIAL-COHERENCE REGULARIZATION λ=200 L1, aggregate 298
// §14.2 (q)). Bench bench-299/299b: gap1 snap 11,63 → 11,13,
// m20140 20,56 → 18,43 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_SGM_AN,
  STABILIZE_SGM_AN_LAMBDA,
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
  stabilizeSgmDistanceTransform,
  stabilizeSgmTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ SGM_AN + mọi cờ arm cũ mặc định false; lambda=200", () => {
  for (const f of [STABILIZE_SGM_AN, STABILIZE_MEDFILT_AM, STABILIZE_FGMASK_AL,
    STABILIZE_HAAR_AK, STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI,
    STABILIZE_ECC_AH, STABILIZE_DOG_AG, STABILIZE_PHASE_AF,
    STABILIZE_DEADBAND_AE, STABILIZE_LK_AD, STABILIZE_SSD_AC,
    STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z,
    STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W,
    STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_SGM_AN_LAMBDA, 200);
});

check("distance transform L1 khớp brute-force (lưới 25×25 ngẫu nhiên, λ=200)", () => {
  const size = 25, lambda = 200;
  const dp = new Float64Array(size * size);
  let seed = 7;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % 100000; };
  for (let k = 0; k < size * size; k++) dp[k] = rnd();
  const { values, argmin } = stabilizeSgmDistanceTransform(dp, size, lambda);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let best = Infinity;
    for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
      const v = dp[py * size + px] + lambda * (Math.abs(x - px) + Math.abs(y - py));
      if (v < best) best = v;
    }
    assert.strictEqual(values[y * size + x], best);
    const a = argmin[y * size + x];
    const ax = a % size, ay = Math.floor(a / size);
    assert.strictEqual(dp[a] + lambda * (Math.abs(x - ax) + Math.abs(y - ay)), best);
  }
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

check("sgm khôi phục dịch nguyên (3,-2) đúng, blocksUsed=5, confidence cao", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const sg = stabilizeSgmTranslation(prev, curr, W, H);
  assert.ok(sg);
  assert.strictEqual(sg.dx, 3);
  assert.strictEqual(sg.dy, -2);
  assert.strictEqual(sg.blocksUsed, 5);
  assert.ok(sg.confidence >= 0.6, `conf=${sg.confidence}`);
});

check("sgm không dịch → (0,0) cost 0; hỏng → null", () => {
  const { prev, W, H } = synth(0, 0);
  const sg = stabilizeSgmTranslation(prev, prev, W, H);
  assert.ok(sg);
  assert.strictEqual(sg.dx, 0);
  assert.strictEqual(sg.dy, 0);
  assert.strictEqual(sg.meanBestSad, 0);
  assert.strictEqual(stabilizeSgmTranslation(new Float64Array(10), new Float64Array(10), 128, 72), null);
});

check("cờ tắt estimateTranslation nguyên vẹn: dịch nguyên khôi phục đúng", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});
