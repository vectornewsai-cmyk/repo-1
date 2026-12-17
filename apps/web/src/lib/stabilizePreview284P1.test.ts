// stabilizePreview284P1.test.ts — Phase 9 đợt 284, luồng P1: arm Y
// (Q + ANCHOR RE-ANCHORING K=10 blend=0,5, trục sửa trôi quỹ đạo,
// aggregate 283 §14.2 (j),(q)). Bench offline bench-284-anchor:
// gap1 snap 11,63 → 4,88 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_ANCHOR_Y,
  STABILIZE_ANCHOR_Y_FRAMES,
  STABILIZE_ANCHOR_Y_BLEND,
  STABILIZE_BIGBLOCK_X,
  STABILIZE_AGGMEAN_W,
  STABILIZE_MART_Q,
  STABILIZE_MARTGAUSS_R,
  STABILIZE_MARTDELAY_S,
  STABILIZE_MARTZOOM_T,
  STABILIZE_MARTSHRINK_U,
  STABILIZE_MARTSPAN_V,
  STABILIZE_SUBPX_P,
  stabilizeAnchorBlendRaw,
  StabilizeTrajectory,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ ANCHOR_Y + BIGBLOCK_X + AGGMEAN_W + MART_Q/R/S/T/U/V + SUBPX_P mặc định false", () => {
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
  assert.strictEqual(STABILIZE_ANCHOR_Y_FRAMES, 10);
  assert.strictEqual(STABILIZE_ANCHOR_Y_BLEND, 0.5);
});

check("blend anchor: raw kéo 0,5 về anchorRaw+est", () => {
  // raw chuỗi (4,2), anchor tại (1,1), est anchor→nay (1,-1)
  // → target (2,0), blend 0,5 → (3,1).
  assert.deepStrictEqual(
    stabilizeAnchorBlendRaw({ x: 4, y: 2 }, { x: 1, y: 1 }, { dx: 1, dy: -1 }),
    { x: 3, y: 1 },
  );
  assert.deepStrictEqual(
    stabilizeAnchorBlendRaw({ x: 4, y: 2 }, { x: 1, y: 1 }, { dx: 1, dy: -1 }, 1),
    { x: 2, y: 0 },
  );
});

check("blend hỏng/không hữu hạn → giữ raw", () => {
  assert.deepStrictEqual(
    stabilizeAnchorBlendRaw({ x: 4, y: 2 }, { x: 1, y: 1 }, { dx: 1, dy: -1 }, 0),
    { x: 4, y: 2 },
  );
  assert.deepStrictEqual(
    stabilizeAnchorBlendRaw({ x: 4, y: 2 }, { x: NaN, y: 1 }, { dx: 1, dy: -1 }),
    { x: 4, y: 2 },
  );
  // blend > 1 kẹp về 1.
  assert.deepStrictEqual(
    stabilizeAnchorBlendRaw({ x: 4, y: 2 }, { x: 1, y: 1 }, { dx: 1, dy: -1 }, 2),
    { x: 2, y: 0 },
  );
});

check("blendCurrentToward: chỉ điểm hiện tại đổi, quá khứ giữ nguyên", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  tr.push(1, 1, 0);
  tr.push(2, 1, 0);
  tr.push(3, 2, 1); // raw (4,1) — trôi so với target (2,0)
  assert.deepStrictEqual(tr.raw, { x: 4, y: 1 });
  assert.strictEqual(tr.blendCurrentToward({ x: 2, y: 0 }, 0.5), true);
  assert.deepStrictEqual(tr.raw, { x: 3, y: 0.5 });
  // rawAtTime tại frame 1/2 không đổi (quá khứ giữ), frame 3 = raw mới.
  assert.deepStrictEqual(tr.rawAtTime(1 / 30, 30), { x: 1, y: 0 });
  assert.deepStrictEqual(tr.rawAtTime(2 / 30, 30), { x: 2, y: 0 });
  assert.deepStrictEqual(tr.rawAtTime(3 / 30, 30), { x: 3, y: 0.5 });
  // Delta tiếp theo cộng từ raw đã sửa.
  tr.push(4, 1, 0);
  assert.deepStrictEqual(tr.raw, { x: 4, y: 0.5 });
});

check("blendCurrentToward: rỗng/target hỏng/blend 0 → false không đổi", () => {
  const tr = new StabilizeTrajectory();
  assert.strictEqual(tr.blendCurrentToward({ x: 1, y: 1 }, 0.5), false);
  tr.seed(0);
  tr.push(1, 2, 2);
  assert.strictEqual(tr.blendCurrentToward({ x: NaN, y: 0 }, 0.5), false);
  assert.strictEqual(tr.blendCurrentToward({ x: 0, y: 0 }, 0), false);
  assert.deepStrictEqual(tr.raw, { x: 2, y: 2 });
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

check("ước lượng anchor→hiện tại khôi phục dịch tuyệt đối (3,-2)", () => {
  const est = estimateTranslation(frame(0, 0), frame(3, -2), 128, 72, 12, 20, 18);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
  assert.strictEqual(est.confidence, 1);
});

console.log(`stabilizePreview284P1.test.ts: ${n} PASS`);
