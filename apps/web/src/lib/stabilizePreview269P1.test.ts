// stabilizePreview269P1.test.ts — Phase 9 đợt 269, luồng P1: arm K
// (ƯỚC LƯỢNG FULL-RES + MIN_TRACKED 8, nhắm H1, parent quyết (j)-268).
//
// (b) FULL-RES: B/J ước lượng trên khung downscale 128×72 (drawImage
// bilinear = làm mờ + lấy mẫu thưa); K ước lượng trên khung hiển thị
// dw×dh (không downscale) — block 20×18 → ×(dw/128), maxShift ±12 →
// ×(dw/128), cùng ~5 block bàn cờ, tỉ lệ đổi khổ về 1. Bench chi phí
// (bench-k269.mjs, frame thật shaky720 gap 7): 128×72 ≈ 8 ms, 640×360
// ≈ 1.350 ms, 1280×720 ≈ 18.000 ms / lần ước lượng — full-res 720p
// KHÔNG chạy được trong vòng live (xem LIMITS §1); test này khóa toán
// học tỉ lệ + mặc định cờ TẮT = hành vi B/J, không khóa tốc độ.
// (c) MIN_TRACKED: ngưỡng validity nằm ở probe (không phải product) —
// xem probe-269-p1-parity.mjs (P1_269_MIN_TRACKED, K = 8, B = 5).
//
// Chạy bằng esbuild bundle (mẫu đợt 245–268, chạy từ gốc repo):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview269P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round269-p1/stabilizePreview269P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round269-p1/stabilizePreview269P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_BLUR_HALF_RES,
  STABILIZE_ESTIMATE_MODE,
  STABILIZE_ESTIMATE_STRIDE,
  STABILIZE_NO_DELAY_I,
  STABILIZE_STRIDE1_J,
  STABILIZE_FULLRES_K,
  STABILIZE_ESTIMATE_W,
  STABILIZE_ESTIMATE_H,
  estimateTranslation,
  stabilizeEstimateSize,
  stabilizeEstimateMaxShift,
  stabilizeEstimateBlock,
  stabilizeShiftScale,
  stabilizeShiftZoomFor,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  try {
    fn();
    console.log(`ok ${n} - ${name}`);
  } catch (e) {
    console.log(`not ok ${n} - ${name}: ${(e as Error).message}`);
    process.exitCode = 1;
  }
}

// Luma tổng hợp: nền gradient + vạch dọc (texture đủ cho block-matching).
function synthLuma(w: number, h: number, dx: number, dy: number): { prev: Uint8Array; curr: Uint8Array } {
  const prev = new Uint8Array(w * h);
  const curr = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // Họa tiết không tuần hoàn: sin + hash theo (x,y) để SAD có cực tiểu duy nhất.
      const v = Math.floor(128 + 60 * Math.sin(x * 0.31 + y * 0.17) + 40 * Math.sin(x * 0.043 - y * 0.061));
      prev[y * w + x] = Math.max(0, Math.min(255, v));
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const sx = x - dx;
      const sy = y - dy;
      curr[y * w + x] = sx >= 0 && sx < w && sy >= 0 && sy < h ? prev[sy * w + sx] : 128;
    }
  }
  return { prev, curr };
}

// 1. Cờ mặc định: baseline = B (mọi cờ arm TẮT).
check("cờ mặc định: FULLRES_K=false, STRIDE1_J=false, NO_DELAY_I=false", () => {
  assert.equal(STABILIZE_FULLRES_K, false);
  assert.equal(STABILIZE_STRIDE1_J, false);
  assert.equal(STABILIZE_NO_DELAY_I, false);
  assert.equal(STABILIZE_ESTIMATE_MODE, "frame");
  assert.equal(STABILIZE_ESTIMATE_STRIDE, 2);
  assert.equal(STABILIZE_BLUR_HALF_RES, true);
});

// 2. Helper K khi cờ TẮT = hành vi B (khổ 128×72, shift ±12, block 20×18).
check("helper K khi cờ tắt = B (128x72, shift 12, block 20x18)", () => {
  assert.deepEqual(stabilizeEstimateSize(1280, 720), { w: 128, h: 72 });
  assert.equal(stabilizeEstimateMaxShift(128), 12);
  assert.deepEqual(stabilizeEstimateBlock(128, 72), { w: 20, h: 18 });
  assert.equal(STABILIZE_ESTIMATE_W, 128);
  assert.equal(STABILIZE_ESTIMATE_H, 72);
});

// 3. estimateTranslation mặc định không đổi: khôi phục dịch ở 128×72.
check("estimateTranslation mặc định khôi phục dịch (3,-2) ở 128x72", () => {
  const { prev, curr } = synthLuma(128, 72, 3, -2);
  const est = estimateTranslation(prev, curr, 128, 72);
  assert.ok(est, "est null");
  assert.equal(est!.dx, 3);
  assert.equal(est!.dy, -2);
  assert.ok(est!.confidence >= 0.5, `confidence ${est!.confidence}`);
});

// 4. estimateTranslation với tham số K (khổ lớn, block + shift tỉ lệ):
// cùng dịch vật lý ×5 ở 640×360 → khôi phục (15,-10).
check("estimateTranslation K-scale khôi phục dịch (15,-10) ở 640x360", () => {
  const { prev, curr } = synthLuma(640, 360, 15, -10);
  const est = estimateTranslation(prev, curr, 640, 360, 60, 100, 90);
  assert.ok(est, "est null");
  assert.equal(est!.dx, 15);
  assert.equal(est!.dy, -10);
  assert.equal(est!.blocksUsed, 5);
});

// 5. Tỉ lệ đổi khổ nhất quán: cùng chuyển động vật lý, shift hiển thị
// phải bằng nhau ở B-scale (5px @128, dw=1280 → 50px) và K-scale
// (50px @1280, estimateW=1280 → 50px).
check("stabilizeShiftZoomFor nhất quán B-scale vs K-scale (50px)", () => {
  const b = stabilizeShiftZoomFor({ x: 5, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, 1280, 720);
  assert.equal(b.shiftX, 50);
  assert.equal(stabilizeShiftScale(1280), 10);
  assert.equal(stabilizeShiftScale(1280, 1280), 1);
  const k = stabilizeShiftZoomFor({ x: 50, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, 1280, 720, 1280, 720);
  assert.equal(k.shiftX, 50);
  assert.equal(k.zoom, b.zoom);
});

// 6. estimateTranslation đầu vào sai → null (giữ hành vi cũ, khổ K).
check("estimateTranslation khổ K quá nhỏ → null", () => {
  const a = new Uint8Array(100 * 100);
  const b = new Uint8Array(100 * 100);
  assert.equal(estimateTranslation(a, b, 100, 100, 120, 200, 180), null);
});

console.log(`\n${n} kiem, exit=${process.exitCode ?? 0}`);
