// stabilizePreview300P1.test.ts — Phase 9 đợt 300, luồng P1: arm AO
// (Q + NORMALIZED GRADIENT FIELD eps=200 w=40, aggregate 299
// §14.2 (q)). Bench bench-300/300b: gap1 snap 11,63 → 9,61,
// m20140 20,56 → 16,66 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_NGF_AO,
  STABILIZE_NGF_AO_EPS,
  STABILIZE_NGF_AO_WEIGHT,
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
  stabilizeNgfGradients,
  stabilizeNgfTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ NGF_AO + mọi cờ arm cũ mặc định false; eps=200 weight=40", () => {
  for (const f of [STABILIZE_NGF_AO, STABILIZE_SGM_AN, STABILIZE_MEDFILT_AM,
    STABILIZE_FGMASK_AL, STABILIZE_HAAR_AK, STABILIZE_CENSUS_AJ,
    STABILIZE_HARRIS_AI, STABILIZE_ECC_AH, STABILIZE_DOG_AG,
    STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE, STABILIZE_LK_AD,
    STABILIZE_SSD_AC, STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA,
    STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X,
    STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_NGF_AO_EPS, 200);
  assert.strictEqual(STABILIZE_NGF_AO_WEIGHT, 40);
});

check("gradient Sobel/4: ramp x tăng 10/px → gx=20, gy=0; hỏng → null", () => {
  const W = 8, H = 8;
  const f = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) f[y * W + x] = x * 10;
  const g = stabilizeNgfGradients(f, W, H);
  assert.ok(g);
  assert.strictEqual(g.gx[3 * W + 3], 20);
  assert.strictEqual(g.gy[3 * W + 3], 0);
  assert.strictEqual(stabilizeNgfGradients(new Float64Array(10), 8, 8), null);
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

check("ngf khôi phục dịch nguyên (3,-2) đúng, blocksUsed=5, confidence cao", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const ng = stabilizeNgfTranslation(prev, curr, W, H);
  assert.ok(ng);
  assert.strictEqual(ng.dx, 3);
  assert.strictEqual(ng.dy, -2);
  assert.strictEqual(ng.blocksUsed, 5);
  assert.ok(ng.confidence >= 0.6, `conf=${ng.confidence}`);
});

check("ngf không dịch → (0,0); hỏng → null", () => {
  const { prev, W, H } = synth(0, 0);
  const ng = stabilizeNgfTranslation(prev, prev, W, H);
  assert.ok(ng);
  assert.strictEqual(ng.dx, 0);
  assert.strictEqual(ng.dy, 0);
  assert.strictEqual(stabilizeNgfTranslation(new Float64Array(10), new Float64Array(10), 128, 72), null);
});

check("cờ tắt estimateTranslation nguyên vẹn: dịch nguyên khôi phục đúng", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});
