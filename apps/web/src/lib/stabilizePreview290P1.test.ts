// stabilizePreview290P1.test.ts — Phase 9 đợt 290, luồng P1: arm AE
// (Q + CORRECTION DEADBAND, trục shaping phi tuyến, aggregate 289
// §14.2 (j),(q)). Bench offline bench-290d: dead2 gap1 snap
// 11,63 → 11,32 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_DEADBAND_AE,
  STABILIZE_DEADBAND_AE_PX,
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
  stabilizeDeadbandSmoothed,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ DEADBAND_AE + LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/P/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q/R/S/T/U/V mặc định false", () => {
  for (const f of [STABILIZE_DEADBAND_AE, STABILIZE_LK_AD, STABILIZE_SSD_AC,
    STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA, STABILIZE_SUBPX_P,
    STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X,
    STABILIZE_AGGMEAN_W, STABILIZE_MART_Q, STABILIZE_MARTGAUSS_R,
    STABILIZE_MARTDELAY_S, STABILIZE_MARTZOOM_T, STABILIZE_MARTSHRINK_U,
    STABILIZE_MARTSPAN_V]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_DEADBAND_AE_PX, 0.2);
});

check("deadband triệt correction nhỏ theo từng trục, giữ correction lớn", () => {
  const out = stabilizeDeadbandSmoothed({ x: 10.1, y: 9.5 }, { x: 10, y: 10 });
  assert.strictEqual(out.x, 10);
  assert.strictEqual(out.y, 9.5);
  const edge = stabilizeDeadbandSmoothed({ x: 10.25, y: 9.75 }, { x: 10, y: 10 });
  assert.strictEqual(edge.x, 10.25);
  assert.strictEqual(edge.y, 9.75);
});

check("deadband không hợp lệ → giữ nguyên; sm/raw hỏng → giữ sm", () => {
  assert.deepStrictEqual(stabilizeDeadbandSmoothed({ x: 1, y: 2 }, { x: 0, y: 0 }, 0), { x: 1, y: 2 });
  assert.deepStrictEqual(stabilizeDeadbandSmoothed({ x: 1, y: 2 }, { x: 0, y: 0 }, Number.NaN), { x: 1, y: 2 });
  const bad = stabilizeDeadbandSmoothed({ x: Number.NaN, y: 2 }, { x: 0, y: 0 });
  assert.ok(Number.isNaN(bad.x));
  assert.strictEqual(bad.y, 2);
});

check("cờ tắt estimateTranslation nguyên vẹn: dịch (3,-2) khôi phục đúng", () => {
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

console.log(`stabilizePreview290P1.test.ts: ${n} PASS`);
