// stabilizePreview283P1.test.ts — Phase 9 đợt 283, luồng P1: arm X
// (Q + BLOCK 26×20, trục hình học block estimator, aggregate 282
// §14.2 (j),(q)). Bench offline bench-283c: base 20×18 meanEuclid
// 0,352 → 26×20 0,319 (gap1 149 cặp GT). Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_BIGBLOCK_X,
  STABILIZE_BIGBLOCK_X_W,
  STABILIZE_BIGBLOCK_X_H,
  STABILIZE_AGGMEAN_W,
  STABILIZE_MART_Q,
  STABILIZE_MARTGAUSS_R,
  STABILIZE_MARTDELAY_S,
  STABILIZE_MARTZOOM_T,
  STABILIZE_MARTSHRINK_U,
  STABILIZE_MARTSPAN_V,
  STABILIZE_SUBPX_P,
  stabilizeBigBlockXSize,
  stabilizeEstimateBlock,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ BIGBLOCK_X + AGGMEAN_W + MART_Q/R/S/T/U/V + SUBPX_P mặc định false", () => {
  assert.strictEqual(STABILIZE_BIGBLOCK_X, false);
  assert.strictEqual(STABILIZE_AGGMEAN_W, false);
  assert.strictEqual(STABILIZE_MART_Q, false);
  assert.strictEqual(STABILIZE_MARTGAUSS_R, false);
  assert.strictEqual(STABILIZE_MARTDELAY_S, false);
  assert.strictEqual(STABILIZE_MARTZOOM_T, false);
  assert.strictEqual(STABILIZE_MARTSHRINK_U, false);
  assert.strictEqual(STABILIZE_MARTSPAN_V, false);
  assert.strictEqual(STABILIZE_SUBPX_P, false);
});

check("block X = 26×20 tại 128×72, tỉ lệ theo khổ, khổ hỏng → 26×20", () => {
  assert.strictEqual(STABILIZE_BIGBLOCK_X_W, 26);
  assert.strictEqual(STABILIZE_BIGBLOCK_X_H, 20);
  assert.deepStrictEqual(stabilizeBigBlockXSize(128, 72), { w: 26, h: 20 });
  assert.deepStrictEqual(stabilizeBigBlockXSize(256, 144), { w: 52, h: 40 });
  assert.deepStrictEqual(stabilizeBigBlockXSize(64, 36), { w: 13, h: 10 });
  assert.deepStrictEqual(stabilizeBigBlockXSize(NaN, 0), { w: 26, h: 20 });
});

check("cờ TẮT: stabilizeEstimateBlock giữ 20×18 tại 128×72", () => {
  assert.deepStrictEqual(stabilizeEstimateBlock(128, 72), { w: 20, h: 18 });
});

// Luma texture xác định (hash) + bản dịch (2,-1): curr(x,y)=prev(x-2,y+1)
function frame(shiftX: number, shiftY: number): Uint8Array {
  const W = 128, H = 72, out = new Uint8Array(W * H);
  const px = (x: number, y: number) => {
    let h = (x * 374761393 + y * 668265263) >>> 0;
    h = ((h ^ (h >> 13)) * 1274126177) >>> 0;
    return (h ^ (h >> 16)) & 0xff;
  };
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) out[y * W + x] = px(x - shiftX, y - shiftY);
  return out;
}

check("block 26×20: 4 block bàn cờ, khôi phục dịch (2,-1)", () => {
  const est = estimateTranslation(frame(0, 0), frame(2, -1), 128, 72, 12, 26, 20);
  assert.ok(est);
  assert.strictEqual(est.blocksUsed, 4);
  assert.strictEqual(est.dx, 2);
  assert.strictEqual(est.dy, -1);
  assert.strictEqual(est.confidence, 1);
});

check("block 20×18 (base): 5 block bàn cờ, khôi phục dịch (2,-1)", () => {
  const est = estimateTranslation(frame(0, 0), frame(2, -1), 128, 72, 12, 20, 18);
  assert.ok(est);
  assert.strictEqual(est.blocksUsed, 5);
  assert.strictEqual(est.dx, 2);
  assert.strictEqual(est.dy, -1);
});

check("khung phẳng block 26×20 → (0,0) confidence 0", () => {
  const flat = new Uint8Array(128 * 72).fill(128);
  const est = estimateTranslation(flat, flat, 128, 72, 12, 26, 20);
  assert.ok(est);
  assert.strictEqual(est.dx, 0);
  assert.strictEqual(est.dy, 0);
  assert.strictEqual(est.confidence, 0);
});

console.log(`stabilizePreview283P1.test.ts: ${n} PASS`);
