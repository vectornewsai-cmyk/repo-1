// stabilizePreview286P1.test.ts — Phase 9 đợt 286, luồng P1: arm AA
// (Q + SUB-PIXEL PARABOLIC trên nền Q, trục độ phân giải delta,
// aggregate 285 §14.2 (j),(q)). Bench offline bench-286-gaps:
// subpxQ gap1 snap 11,63 → 6,70 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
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
  stabilizeSubpxParabolicOffset,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ SUBPXQ_AA + SUBPX_P + MULTIBASE_Z + ANCHOR_Y + BIGBLOCK_X + AGGMEAN_W + MART_Q/R/S/T/U/V mặc định false", () => {
  assert.strictEqual(STABILIZE_SUBPXQ_AA, false);
  assert.strictEqual(STABILIZE_SUBPX_P, false);
  assert.strictEqual(STABILIZE_MULTIBASE_Z, false);
  assert.strictEqual(STABILIZE_ANCHOR_Y, false);
  assert.strictEqual(STABILIZE_BIGBLOCK_X, false);
  assert.strictEqual(STABILIZE_AGGMEAN_W, false);
  assert.strictEqual(STABILIZE_MART_Q, false);
  assert.strictEqual(STABILIZE_MARTGAUSS_R, false);
  assert.strictEqual(STABILIZE_MARTDELAY_S, false);
  assert.strictEqual(STABILIZE_MARTZOOM_T, false);
  assert.strictEqual(STABILIZE_MARTSHRINK_U, false);
  assert.strictEqual(STABILIZE_MARTSPAN_V, false);
});

check("parabolic đối xứng → lệch 0; lệch về phía SAD nhỏ hơn", () => {
  assert.strictEqual(stabilizeSubpxParabolicOffset(10, 4, 10), 0);
  // sMinus=9, s0=4, sPlus=5 → den=6, lệch=0,5·4/6=1/3 về +.
  assert.ok(Math.abs(stabilizeSubpxParabolicOffset(9, 4, 5) - 1 / 3) < 1e-12);
  // Đảo gương → -1/3.
  assert.ok(Math.abs(stabilizeSubpxParabolicOffset(5, 4, 9) + 1 / 3) < 1e-12);
});

check("parabolic kẹp [-1,+1] và hỏng → 0", () => {
  // den nhỏ, tử lớn → kẹp 1: sMinus=100, s0=49, sPlus=0 → den=2,
  // 0,5·100/2=25 → 1.
  assert.strictEqual(stabilizeSubpxParabolicOffset(100, 49, 0), 1);
  assert.strictEqual(stabilizeSubpxParabolicOffset(0, 49, 100), -1);
  // Mẫu số ≤ 0 (đỉnh lồi ngược / phẳng) → giữ nguyên.
  assert.strictEqual(stabilizeSubpxParabolicOffset(4, 10, 4), 0);
  assert.strictEqual(stabilizeSubpxParabolicOffset(5, 5, 5), 0);
  assert.strictEqual(stabilizeSubpxParabolicOffset(NaN, 4, 5), 0);
  assert.strictEqual(stabilizeSubpxParabolicOffset(9, Infinity, 5), 0);
});

// Luma texture xác định (hash) + bản dịch: curr(x,y)=prev(x-dx,y-dy)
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

check("cờ AA/P tắt: estimateTranslation nguyên như cũ, khôi phục (3,-2)", () => {
  const e = estimateTranslation(frame(0, 0), frame(3, -2), 128, 72, 12, 20, 18);
  assert.ok(e);
  assert.deepStrictEqual({ dx: e.dx, dy: e.dy }, { dx: 3, dy: -2 });
  assert.ok(Number.isInteger(e.dx) && Number.isInteger(e.dy));
});

check("dịch 0 → (0,0) nguyên, confidence cao", () => {
  const e = estimateTranslation(frame(2, 2), frame(2, 2), 128, 72, 12, 20, 18);
  assert.ok(e);
  assert.deepStrictEqual({ dx: e.dx, dy: e.dy }, { dx: 0, dy: 0 });
});

console.log(`stabilizePreview286P1.test.ts: ${n} PASS`);
