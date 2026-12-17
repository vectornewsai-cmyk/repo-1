// stabilizePreview287P1.test.ts — Phase 9 đợt 287, luồng P1: arm AB
// (Q + FORWARD-BACKWARD SYMMETRIC, trục đối xứng estimator,
// aggregate 286 §14.2 (j),(q)). Bench offline bench-287-new:
// bidirInt gap1 snap 11,63 → 9,35 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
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
  stabilizeBidirAverage,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ BIDIR_AB + SUBPXQ_AA/P + MULTIBASE_Z + ANCHOR_Y + BIGBLOCK_X + AGGMEAN_W + MART_Q/R/S/T/U/V mặc định false", () => {
  for (const f of [STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA, STABILIZE_SUBPX_P,
    STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X,
    STABILIZE_AGGMEAN_W, STABILIZE_MART_Q, STABILIZE_MARTGAUSS_R,
    STABILIZE_MARTDELAY_S, STABILIZE_MARTZOOM_T, STABILIZE_MARTSHRINK_U,
    STABILIZE_MARTSPAN_V]) assert.strictEqual(f, false);
});

check("bidir average: (fwd-bwd)/2, nửa nguyên khi lệch 1", () => {
  assert.deepStrictEqual(stabilizeBidirAverage({dx:3,dy:-2},{dx:-3,dy:2}), {dx:3,dy:-2});
  assert.deepStrictEqual(stabilizeBidirAverage({dx:3,dy:0},{dx:-2,dy:1}), {dx:2.5,dy:-0.5});
  assert.deepStrictEqual(stabilizeBidirAverage({dx:0,dy:0},{dx:0,dy:0}), {dx:0,dy:0});
});

check("bidir average hỏng → giữ fwd", () => {
  assert.deepStrictEqual(stabilizeBidirAverage({dx:3,dy:-2},{dx:NaN,dy:0}), {dx:3,dy:-2});
  assert.deepStrictEqual(stabilizeBidirAverage({dx:3,dy:-2},{dx:Infinity,dy:0}), {dx:3,dy:-2});
});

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

check("cờ AB tắt: estimateTranslation nguyên như cũ, khôi phục (3,-2)", () => {
  const e = estimateTranslation(frame(0, 0), frame(3, -2), 128, 72, 12, 20, 18);
  assert.ok(e);
  assert.deepStrictEqual({ dx: e.dx, dy: e.dy }, { dx: 3, dy: -2 });
  assert.ok(Number.isInteger(e.dx) && Number.isInteger(e.dy));
});

check("dịch 0 → (0,0) nguyên", () => {
  const e = estimateTranslation(frame(2, 2), frame(2, 2), 128, 72, 12, 20, 18);
  assert.ok(e);
  assert.deepStrictEqual({ dx: e.dx, dy: e.dy }, { dx: 0, dy: 0 });
});

console.log(`stabilizePreview287P1.test.ts: ${n} PASS`);
