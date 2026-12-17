// stabilizePreview291P1.test.ts — Phase 9 đợt 291, luồng P1: arm AF
// (Q + PHASE CORRELATION FFT, trục estimator toàn cục tần số,
// aggregate 290 §14.2 (j),(q)). Bench offline bench-291: gap1
// m20140 20,56 → 16,28 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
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
  stabilizeFft1d,
  stabilizePhaseTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ PHASE_AF + DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/P/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q/R/S/T/U/V mặc định false", () => {
  for (const f of [STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE, STABILIZE_LK_AD,
    STABILIZE_SSD_AC, STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA, STABILIZE_SUBPX_P,
    STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X,
    STABILIZE_AGGMEAN_W, STABILIZE_MART_Q, STABILIZE_MARTGAUSS_R,
    STABILIZE_MARTDELAY_S, STABILIZE_MARTZOOM_T, STABILIZE_MARTSHRINK_U,
    STABILIZE_MARTSPAN_V]) {
    assert.strictEqual(f, false);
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

check("phase correlation khôi phục dịch (3,-2) và (-5,4) đúng dấu estimateTranslation", () => {
  for (const [dx, dy] of [[3, -2], [-5, 4], [0, 0]] as const) {
    const { prev, curr, W, H } = synth(dx, dy);
    const ph = stabilizePhaseTranslation(prev, curr, W, H);
    assert.ok(ph);
    assert.strictEqual(ph.dx, dx);
    assert.strictEqual(ph.dy, dy);
    assert.ok(ph.peak > 0 && ph.peak <= 1);
  }
});

check("phase đầu vào hỏng → null; FFT/IFFT khứ hồi khôi phục tín hiệu", () => {
  assert.strictEqual(stabilizePhaseTranslation(new Uint8Array(10), new Uint8Array(10), 128, 72), null);
  assert.strictEqual(stabilizePhaseTranslation(new Uint8Array(128 * 72), new Uint8Array(128 * 72), 128, 72, -1), null);
  const re = new Float64Array([1, 2, 3, 4, 5, 6, 7, 8]);
  const im = new Float64Array(8);
  const orig = [...re];
  stabilizeFft1d(re, im, false);
  stabilizeFft1d(re, im, true);
  for (let i = 0; i < 8; i++) assert.ok(Math.abs(re[i] - orig[i]) < 1e-9);
});

check("cờ tắt estimateTranslation nguyên vẹn: dịch (3,-2) khôi phục đúng", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});
