// stabilizePreview293P1.test.ts — Phase 9 đợt 293, luồng P1: arm AH
// (Q + ECC SIMILARITY, trục mô hình chuyển động tham số,
// aggregate 292 §14.2 (j),(q)). Bench bench-293b: gap1 snap
// 11,63 → 5,18, m20140 20,56 → 7,16 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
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
  stabilizeEccSimilarityTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ ECC_AH + DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q mặc định false", () => {
  for (const f of [STABILIZE_ECC_AH, STABILIZE_DOG_AG, STABILIZE_PHASE_AF,
    STABILIZE_DEADBAND_AE, STABILIZE_LK_AD, STABILIZE_SSD_AC,
    STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z,
    STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W,
    STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
});

function synth(dx: number, dy: number) {
  const W = 128, H = 72;
  const prev = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    prev[y * W + x] = 128 + 60 * Math.sin(x / 5.1) * Math.cos(y / 4.3)
      + 40 * Math.sin((x + y) / 7.7);
  }
  const curr = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = x - dx, sy = y - dy;
    curr[y * W + x] = sx >= 0 && sx < W && sy >= 0 && sy < H
      ? prev[Math.round(sy) * W + Math.round(sx)] : 128;
  }
  return { prev, curr, W, H };
}

check("ECC khôi phục dịch (2,-1) xấp xỉ, theta~0 scale~1", () => {
  const { prev, curr, W, H } = synth(2, -1);
  const ecc = stabilizeEccSimilarityTranslation(prev, curr, W, H);
  assert.ok(ecc);
  assert.ok(Math.abs(ecc.dx - 2) < 0.6, `dx=${ecc.dx}`);
  assert.ok(Math.abs(ecc.dy + 1) < 0.6, `dy=${ecc.dy}`);
  assert.ok(Math.abs(ecc.theta) < 0.02, `theta=${ecc.theta}`);
  assert.ok(Math.abs(ecc.scale - 1) < 0.02, `scale=${ecc.scale}`);
});

check("ECC không dịch → dx,dy ~0; đầu vào hỏng → null", () => {
  const { prev, W, H } = synth(0, 0);
  const ecc = stabilizeEccSimilarityTranslation(prev, prev, W, H);
  assert.ok(ecc);
  assert.ok(Math.abs(ecc.dx) < 0.1 && Math.abs(ecc.dy) < 0.1);
  assert.strictEqual(stabilizeEccSimilarityTranslation(new Float64Array(10), new Float64Array(10), 128, 72), null);
  assert.strictEqual(stabilizeEccSimilarityTranslation(new Float64Array(16 * 16), new Float64Array(16 * 16), 16, 16), null);
});

check("cờ tắt estimateTranslation nguyên vẹn: dịch nguyên khôi phục đúng", () => {
  const W = 128, H = 72;
  const prev = new Uint8Array(W * H);
  let seed = 42;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % 256; };
  for (let i = 0; i < W * H; i++) prev[i] = rnd();
  const curr = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = x - 3, sy = y + 2;
    curr[y * W + x] = sx >= 0 && sx < W && sy >= 0 && sy < H ? prev[sy * W + sx] : 0;
  }
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});
