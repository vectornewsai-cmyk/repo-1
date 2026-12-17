// stabilizePreview292P1.test.ts — Phase 9 đợt 292, luồng P1: arm AG
// (Q + DoG HIGH-PASS REPRESENTATION, trục biểu diễn ảnh,
// aggregate 291 §14.2 (j),(q)). Bench offline bench-292: gap1
// snap 11,63 → 9,61, m20140 20,56 → 16,34 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_DOG_AG,
  STABILIZE_DOG_AG_RADIUS,
  STABILIZE_PHASE_AF,
  STABILIZE_DEADBAND_AE,
  STABILIZE_LK_AD,
  STABILIZE_SSD_AC,
  STABILIZE_BIDIR_AB,
  STABILIZE_SUBPXQ_AA,
  STABILIZE_SUBPX_P,
  STABILIZE_MULTIBASE_Z,
  STABILIZE_ANCHOR_Y,
  STABILIZE_BIGBLOCK_X,
  STABILIZE_AGGMEAN_W,
  STABILIZE_MART_Q,
  STABILIZE_MARTGAUSS_R,
  STABILIZE_MARTDELAY_S,
  STABILIZE_MARTZOOM_T,
  STABILIZE_MARTSHRINK_U,
  STABILIZE_MARTSPAN_V,
  stabilizeDogHighPass,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ DOG_AG + PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/P/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q/R/S/T/U/V mặc định false, radius=4", () => {
  for (const f of [STABILIZE_DOG_AG, STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE,
    STABILIZE_LK_AD, STABILIZE_SSD_AC, STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA,
    STABILIZE_SUBPX_P, STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y,
    STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W, STABILIZE_MART_Q,
    STABILIZE_MARTGAUSS_R, STABILIZE_MARTDELAY_S, STABILIZE_MARTZOOM_T,
    STABILIZE_MARTSHRINK_U, STABILIZE_MARTSPAN_V]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_DOG_AG_RADIUS, 4);
});

check("high-pass: khung phẳng → 128 mọi nơi; xung đơn → tâm >128, lân cận <128", () => {
  const W = 128, H = 72;
  const flat = new Uint8Array(W * H).fill(100);
  const hf = stabilizeDogHighPass(flat, W, H);
  assert.ok(hf);
  for (let i = 0; i < W * H; i++) assert.ok(Math.abs(hf[i] - 128) < 1e-9);
  const imp = new Uint8Array(W * H).fill(0);
  imp[36 * W + 64] = 255;
  const hi = stabilizeDogHighPass(imp, W, H);
  assert.ok(hi);
  assert.ok(hi[36 * W + 64] > 200);
  assert.ok(hi[36 * W + 68] < 128);
  assert.ok(Math.abs(hi[0] - 128) < 1e-9);
});

check("high-pass đầu vào hỏng → null", () => {
  assert.strictEqual(stabilizeDogHighPass(new Uint8Array(10), 128, 72), null);
  assert.strictEqual(stabilizeDogHighPass(new Uint8Array(128 * 72), 128, 72, 0), null);
  assert.strictEqual(stabilizeDogHighPass(new Uint8Array(4), 2, 2), null);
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

check("cờ tắt estimateTranslation nguyên vẹn: dịch (3,-2) khôi phục đúng", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});
