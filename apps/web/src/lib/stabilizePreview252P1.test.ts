// stabilizePreview252P1.test.ts — Phase 9 đợt 252, luồng P1: stabilize
// parity phase 8 — TỐI ƯU TRACKING (đòn bẩy FPS, nợ §11-251):
// (1) luma Uint8 số nguyên (luma709FromRgbaU8) thay Float64 cho estimator;
// (2) lưới block bàn cờ 10 → 5 block; (3) kiểm texture lấy mẫu thưa bước 4.
// Bench offline trên 111 cặp frame thật shaky720 (gaps 1/7/20/24):
// V2/V0 xen kẽ 12,36 vs 19,81 ms/call (−38%; gap 7: 24,52 → 8,97 ms,
// −63%); dx/dy đồng nhất 98,2%, trong 1px 100%, 0 lần lật ngưỡng
// confidence 0,5; texture thưa đồng nhất 100% với bản đầy đủ.
// Biến thể chặn dưới tổng khối (ảnh tích phân) đã thử và BỎ (chỉ nhanh hơn
// V2 ~7% tương đối, không đáng thêm code); thu khổ 128×72 → 96×54 đã thử
// và BỎ (đồng nhất trong 0,5px chỉ 75,7% — lượng tử hóa thô hơn).
// luma709FromRgba (Float64) GIỮ NGUYÊN — test 245 khóa lại, không sửa.
//
// Chạy bằng esbuild bundle (mẫu đợt 245–251, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview252P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round252-p1/stabilizePreview252P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round252-p1/stabilizePreview252P1.test.cjs
//
// Test này khóa (mọi kỳ vọng tính tay chính xác, xem từng case):
//  1. luma709FromRgbaU8: trắng → 255, đen → 0, xám 128 → 128; sai số ≤ 1,5
//     mức so với công thức float BT.709 trên các mẫu RGB.
//  2. Estimator với luma Uint8: khôi phục đúng dịch ±1px, 4 hướng (mẫu
//     tổng hợp như test 251); blocksUsed = 5 (lưới bàn cờ).
//  3. Estimator Uint8 vs Float64: dx/dy đồng nhất trên cùng dịch tổng hợp.
//  4. Khung phẳng Uint8 → (0,0) + confidence 0 (texture thưa vẫn bắt).
//  5. Nhãn rVFC vẫn là chính (khóa lại đề xuất T10-250 — parent chưa quyết).
import assert from "node:assert";
import {
  STABILIZE_ESTIMATE_H,
  STABILIZE_ESTIMATE_W,
  estimateTranslation,
  luma709FromRgba,
  luma709FromRgbaU8,
  stabilizePickDrawLabel,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} — ${name}`);
}

// 1. luma709FromRgbaU8 — số nguyên BT.709.
check("luma U8: trắng → 255, đen → 0, xám 128 → 128", () => {
  const w = new Uint8ClampedArray([255, 255, 255, 255]);
  assert.strictEqual(luma709FromRgbaU8(w, 1, 1)[0], 255);
  const b = new Uint8ClampedArray([0, 0, 0, 255]);
  assert.strictEqual(luma709FromRgbaU8(b, 1, 1)[0], 0);
  const g = new Uint8ClampedArray([128, 128, 128, 255]);
  assert.strictEqual(luma709FromRgbaU8(g, 1, 1)[0], 128);
});
check("luma U8: sai số ≤ 1,5 mức so với float BT.709", () => {
  const data = new Uint8ClampedArray([
    255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255,
    128, 128, 128, 255, 200, 100, 50, 255, 17, 34, 51, 255,
    250, 240, 230, 255, 3, 7, 11, 255,
  ]);
  const u8 = luma709FromRgbaU8(data, 4, 2);
  const f = luma709FromRgba(data, 4, 2);
  assert.strictEqual(u8.length, 8);
  for (let i = 0; i < 8; i++) {
    assert.ok(Math.abs(u8[i] - f[i]) <= 1.5, `px ${i}: u8 ${u8[i]} vs float ${f[i]}`);
  }
  // Kiểm tay: đỏ 255 → 0,2126*255 ≈ 54,21 → 54; xanh lá → 182,38 → 182.
  assert.strictEqual(u8[0], 54);
  assert.strictEqual(u8[1], 182);
});

// 2. Estimator Uint8 — khôi phục dịch + 8 block.
function syntheticPairU8(dx: number, dy: number): { prev: Uint8Array; curr: Uint8Array } {
  const W = STABILIZE_ESTIMATE_W;
  const H = STABILIZE_ESTIMATE_H;
  const base = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      base[y * W + x] =
        (Math.round((x * 7 + y * 13) % 97 + 30 * Math.sin(x * 0.7) * Math.cos(y * 0.5)) % 256 + 256) % 256;
    }
  }
  const moved = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const sx = Math.min(W - 1, Math.max(0, x - dx));
      const sy = Math.min(H - 1, Math.max(0, y - dy));
      moved[y * W + x] = base[sy * W + sx];
    }
  }
  return { prev: base, curr: moved };
}
check("estimator Uint8: khôi phục đúng dịch ±1px, 4 hướng; blocksUsed = 5", () => {
  for (const [dx, dy] of [[3, 2], [-4, 1], [2, -3], [0, 0]] as const) {
    const { prev, curr } = syntheticPairU8(dx, dy);
    const est = estimateTranslation(prev, curr, STABILIZE_ESTIMATE_W, STABILIZE_ESTIMATE_H);
    assert.ok(est !== null, `est null cho dịch (${dx},${dy})`);
    assert.ok(Math.abs(est.dx - dx) <= 1, `dx ${est.dx} ≠ ${dx}`);
    assert.ok(Math.abs(est.dy - dy) <= 1, `dy ${est.dy} ≠ ${dy}`);
    assert.ok(est.confidence >= 0.5, `confidence ${est.confidence} < 0,5`);
    assert.strictEqual(est.blocksUsed, 5, `blocksUsed ${est.blocksUsed} ≠ 5`);
  }
});

// 3. Estimator Uint8 vs Float64 — đồng nhất dx/dy.
check("estimator Uint8 vs Float64: dx/dy đồng nhất trên dịch tổng hợp", () => {
  const W = STABILIZE_ESTIMATE_W;
  const H = STABILIZE_ESTIMATE_H;
  for (const [dx, dy] of [[3, 2], [-4, 1], [2, -3], [5, 5]] as const) {
    const { prev, curr } = syntheticPairU8(dx, dy);
    const prevF = new Float64Array(prev);
    const currF = new Float64Array(curr);
    const eU = estimateTranslation(prev, curr, W, H);
    const eF = estimateTranslation(prevF, currF, W, H);
    assert.ok(eU !== null && eF !== null, `est null cho dịch (${dx},${dy})`);
    assert.strictEqual(eU.dx, eF.dx, `dx U8 ${eU.dx} ≠ F64 ${eF.dx} ở dịch (${dx},${dy})`);
    assert.strictEqual(eU.dy, eF.dy, `dy U8 ${eU.dy} ≠ F64 ${eF.dy} ở dịch (${dx},${dy})`);
  }
});

// 4. Khung phẳng Uint8 → (0,0) + confidence 0.
check("estimator Uint8 khung phẳng → (0,0) + confidence 0", () => {
  const W = STABILIZE_ESTIMATE_W;
  const H = STABILIZE_ESTIMATE_H;
  const flat = new Uint8Array(W * H).fill(128);
  const est = estimateTranslation(flat, flat, W, H);
  assert.ok(est !== null);
  assert.strictEqual(est.dx, 0);
  assert.strictEqual(est.dy, 0);
  assert.strictEqual(est.confidence, 0);
});

// 5. Nhãn rVFC vẫn là chính (khóa lại đề xuất T10-250 — parent chưa quyết).
check("label: rVFC thắng khi có (khóa đề xuất làm nhãn chính)", () => {
  const l = stabilizePickDrawLabel(59, 60, 60);
  assert.strictEqual(l.frameIdx, 60);
  assert.strictEqual(l.source, "rvfc");
});
check("label: tick khi cả hai null (fallback cũ giữ nguyên)", () => {
  const l = stabilizePickDrawLabel(59, null, null);
  assert.strictEqual(l.frameIdx, 59);
  assert.strictEqual(l.source, "tick");
});

console.log(`stabilizePreview252P1.test.ts: ${n}/${n} PASS`);
