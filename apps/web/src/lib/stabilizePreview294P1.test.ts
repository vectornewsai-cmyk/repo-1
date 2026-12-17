// stabilizePreview294P1.test.ts — Phase 9 đợt 294, luồng P1: arm AI
// (Q + HARRIS SPARSE FEATURE, trục điểm đặc trưng thưa, aggregate
// 293 §14.2 (a),(q)). Bench bench-294/294b: gap1 snap 11,63 → 9,51,
// m20140 20,56 → 14,41 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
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
  stabilizeHarrisTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ HARRIS_AI + ECC_AH/DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q mặc định false", () => {
  for (const f of [STABILIZE_HARRIS_AI, STABILIZE_ECC_AH, STABILIZE_DOG_AG,
    STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE, STABILIZE_LK_AD,
    STABILIZE_SSD_AC, STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA,
    STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X,
    STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
});

function synth(dx: number, dy: number) {
  const W = 128, H = 72;
  const prev = new Float64Array(W * H);
  let seed = 1234567;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % 256; };
  // texture có cấu trúc góc: ô ngẫu nhiên 4x4 làm mịn nhẹ bằng trung bình kề
  const cell = new Float64Array(W * H);
  for (let i = 0; i < W * H; i++) cell[i] = rnd();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const x0 = Math.floor(x / 4) * 4, y0 = Math.floor(y / 4) * 4;
    prev[y * W + x] = cell[y0 * W + x0] * 0.7 + cell[y * W + x] * 0.3;
  }
  const curr = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = x - dx, sy = y - dy;
    curr[y * W + x] = sx >= 0 && sx < W && sy >= 0 && sy < H
      ? prev[sy * W + sx] : 128;
  }
  return { prev, curr, W, H };
}

check("Harris khôi phục dịch (3,-2) xấp xỉ, pointsUsed >= 4", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const har = stabilizeHarrisTranslation(prev, curr, W, H);
  assert.ok(har);
  assert.ok(Math.abs(har.dx - 3) < 0.6, `dx=${har.dx}`);
  assert.ok(Math.abs(har.dy + 2) < 0.6, `dy=${har.dy}`);
  assert.ok(har.pointsUsed >= 4, `points=${har.pointsUsed}`);
});

check("Harris không dịch → dx,dy ~0; phẳng/hỏng → null", () => {
  const { prev, W, H } = synth(0, 0);
  const har = stabilizeHarrisTranslation(prev, prev, W, H);
  assert.ok(har);
  assert.ok(Math.abs(har.dx) < 0.6 && Math.abs(har.dy) < 0.6);
  assert.strictEqual(stabilizeHarrisTranslation(new Float64Array(10), new Float64Array(10), 128, 72), null);
  assert.strictEqual(stabilizeHarrisTranslation(new Float64Array(W * H).fill(128), new Float64Array(W * H).fill(128), W, H), null);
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
