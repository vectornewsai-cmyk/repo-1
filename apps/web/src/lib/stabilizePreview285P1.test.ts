// stabilizePreview285P1.test.ts — Phase 9 đợt 285, luồng P1: arm Z
// (Q + ĐA-BASELINE w=0,25, trục trộn delta hai baseline thời gian,
// aggregate 284 §14.2 (j),(q)). Bench offline bench-285-multibase:
// gap1 snap 11,63 → 7,68 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_MULTIBASE_Z,
  STABILIZE_MULTIBASE_Z_WEIGHT,
  STABILIZE_ANCHOR_Y,
  STABILIZE_BIGBLOCK_X,
  STABILIZE_AGGMEAN_W,
  STABILIZE_MART_Q,
  STABILIZE_MARTGAUSS_R,
  STABILIZE_MARTDELAY_S,
  STABILIZE_MARTZOOM_T,
  STABILIZE_MARTSHRINK_U,
  STABILIZE_MARTSPAN_V,
  STABILIZE_SUBPX_P,
  stabilizeMultibaseDelta,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ MULTIBASE_Z + ANCHOR_Y + BIGBLOCK_X + AGGMEAN_W + MART_Q/R/S/T/U/V + SUBPX_P mặc định false", () => {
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
  assert.strictEqual(STABILIZE_SUBPX_P, false);
  assert.strictEqual(STABILIZE_MULTIBASE_Z_WEIGHT, 0.25);
});

check("đa-baseline gap bằng nhau: 0,75·delta1 + 0,25·delta2/2", () => {
  // delta1 (2,0), delta2 (6,-2) trên quãng gấp đôi → phần dài (3,-1);
  // trộn w=0,25 → (0,75·2+0,25·3, 0,75·0+0,25·(-1)) = (2,25,-0,25).
  assert.deepStrictEqual(
    stabilizeMultibaseDelta({ dx: 2, dy: 0 }, { dx: 6, dy: -2 }, 3, 3),
    { dx: 2.25, dy: -0.25 },
  );
});

check("đa-baseline gap lệch: hệ số g1/(g0+g1)", () => {
  // g0=1, g1=3 → k=3/4; delta1 (4,4), delta2 (8,0) → phần dài (6,0);
  // w=0,5 → (5,2).
  assert.deepStrictEqual(
    stabilizeMultibaseDelta({ dx: 4, dy: 4 }, { dx: 8, dy: 0 }, 1, 3, 0.5),
    { dx: 5, dy: 2 },
  );
  // w=1 → chỉ baseline dài đã scale.
  assert.deepStrictEqual(
    stabilizeMultibaseDelta({ dx: 4, dy: 4 }, { dx: 8, dy: 0 }, 1, 3, 1),
    { dx: 6, dy: 0 },
  );
});

check("đa-baseline hỏng/không hữu hạn → giữ delta1", () => {
  assert.deepStrictEqual(
    stabilizeMultibaseDelta({ dx: 2, dy: 1 }, { dx: 6, dy: 2 }, 0, 3),
    { dx: 2, dy: 1 },
  );
  assert.deepStrictEqual(
    stabilizeMultibaseDelta({ dx: 2, dy: 1 }, { dx: NaN, dy: 2 }, 3, 3),
    { dx: 2, dy: 1 },
  );
  assert.deepStrictEqual(
    stabilizeMultibaseDelta({ dx: 2, dy: 1 }, { dx: 6, dy: 2 }, 3, 3, 0),
    { dx: 2, dy: 1 },
  );
  // w > 1 kẹp về 1.
  assert.deepStrictEqual(
    stabilizeMultibaseDelta({ dx: 2, dy: 1 }, { dx: 6, dy: 2 }, 3, 3, 2),
    { dx: 3, dy: 1 },
  );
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

check("ước lượng baseline dài khôi phục dịch gấp đôi (6,-4), trộn ra delta đúng", () => {
  const e1 = estimateTranslation(frame(3, -2), frame(6, -4), 128, 72, 12, 20, 18);
  const e2 = estimateTranslation(frame(0, 0), frame(6, -4), 128, 72, 12, 20, 18);
  assert.ok(e1 && e2);
  assert.deepStrictEqual({ dx: e1.dx, dy: e1.dy }, { dx: 3, dy: -2 });
  assert.deepStrictEqual({ dx: e2.dx, dy: e2.dy }, { dx: 6, dy: -4 });
  // Hai baseline nhất quán → delta trộn = delta1.
  assert.deepStrictEqual(stabilizeMultibaseDelta(e1, e2, 1, 1), { dx: 3, dy: -2 });
});

console.log(`stabilizePreview285P1.test.ts: ${n} PASS`);
