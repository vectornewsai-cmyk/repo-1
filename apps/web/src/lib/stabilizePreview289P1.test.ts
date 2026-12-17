// stabilizePreview289P1.test.ts — Phase 9 đợt 289, luồng P1: arm AD
// (Q + LUCAS–KANADE PYRAMIDAL, trục estimator dense optical flow,
// aggregate 288 §14.2 (j),(q)). Bench offline bench-289-c: lkPyr
// gap1 snap 11,63 → 4,57 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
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
  stabilizeLkDownsample,
  stabilizeLkTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ LK_AD + SSD_AC + BIDIR_AB + SUBPXQ_AA/P + MULTIBASE_Z + ANCHOR_Y + BIGBLOCK_X + AGGMEAN_W + MART_Q/R/S/T/U/V mặc định false", () => {
  for (const f of [STABILIZE_LK_AD, STABILIZE_SSD_AC, STABILIZE_BIDIR_AB,
    STABILIZE_SUBPXQ_AA, STABILIZE_SUBPX_P, STABILIZE_MULTIBASE_Z,
    STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W,
    STABILIZE_MART_Q, STABILIZE_MARTGAUSS_R, STABILIZE_MARTDELAY_S,
    STABILIZE_MARTZOOM_T, STABILIZE_MARTSHRINK_U, STABILIZE_MARTSPAN_V]) {
    assert.strictEqual(f, false);
  }
});

check("downsample box 2×2 đúng trung bình + khổ", () => {
  const src = new Float64Array([0, 4, 8, 12, 16, 20, 24, 28]);
  const d = stabilizeLkDownsample(src, 4, 2);
  assert.strictEqual(d.width, 2);
  assert.strictEqual(d.height, 1);
  assert.deepStrictEqual([...d.data], [10, 18]);
});

function smoothFrame(shiftX: number, shiftY: number): Uint8Array {
  const W = 128, H = 72, out = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x - shiftX, v = y - shiftY;
      out[y * W + x] = Math.round(128 + 60 * Math.sin(u * 0.31) * Math.cos(v * 0.23) +
        40 * Math.sin((u + v) * 0.11));
    }
  }
  return out;
}

check("LK khôi phục dịch (3,-2) trên texture trơn trong 0,35px", () => {
  const e = stabilizeLkTranslation(smoothFrame(0, 0), smoothFrame(3, -2), 128, 72);
  assert.ok(e);
  assert.ok(Math.abs(e.dx - 3) < 0.35, `dx=${e.dx}`);
  assert.ok(Math.abs(e.dy + 2) < 0.35, `dy=${e.dy}`);
  assert.ok(e.meanAbsResidual >= 0);
});

check("LK dịch 0 → ≈(0,0); đầu vào hỏng → null", () => {
  const e = stabilizeLkTranslation(smoothFrame(2, 2), smoothFrame(2, 2), 128, 72);
  assert.ok(e);
  assert.ok(Math.abs(e.dx) < 0.05 && Math.abs(e.dy) < 0.05);
  assert.strictEqual(stabilizeLkTranslation(new Uint8Array(10), new Uint8Array(10), 128, 72), null);
});

check("cờ AD tắt: estimateTranslation nguyên như cũ, khôi phục (3,-2) nguyên", () => {
  const frame = (shiftX: number, shiftY: number): Uint8Array => {
    const W = 128, H = 72, out = new Uint8Array(W * H);
    const px = (x: number, y: number) => {
      let h = (x * 374761393 + y * 668265263) >>> 0;
      h = ((h ^ (h >> 13)) * 1274126177) >>> 0;
      return (h ^ (h >> 16)) & 0xff;
    };
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) out[y * W + x] = px(x - shiftX, y - shiftY);
    return out;
  };
  const e = estimateTranslation(frame(0, 0), frame(3, -2), 128, 72, 12, 20, 18);
  assert.ok(e);
  assert.deepStrictEqual({ dx: e.dx, dy: e.dy }, { dx: 3, dy: -2 });
});

console.log(`stabilizePreview289P1.test.ts: ${n} PASS`);
