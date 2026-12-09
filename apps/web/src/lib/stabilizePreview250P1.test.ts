// stabilizePreview250P1.test.ts — Phase 9 đợt 250, luồng P1: stabilize
// parity phase 6 — (1) NHÃN FRAME THEO KHUNG THẬT SỰ ĐƯỢC VẼ (sửa gốc
// rễ đợt 249 §6a: nhãn tick floor(currentTime) đọc đầu tick lệch ngẫu
// nhiên ±1 frame so với khung drawImage thật sự lấy mẫu — estimator live
// sai ~2× offline, drift 5–35px720): nhãn ưu tiên rVFC (mediaTime của
// frame trình chiếu gần nhất), fallback currentTime sát trước drawImage
// (chỉ khi drawSrc chính là video element), cuối cùng nhãn tick cũ;
// (2) FPS: ring buffer delay push theo kích thước THẬT của nguồn + tách
// profile capture/search/ring/offscreen (thí nghiệm offline BÁC
// downscale nearest: mean|err| 3,1–4,1px vs 0,34–0,37px bilinear).
//
// Chạy bằng esbuild bundle (mẫu đợt 245–249, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview250P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round250-p1/stabilizePreview250P1.test.cjs \
//     && node /tmp/round250-p1/stabilizePreview250P1.test.cjs
//
// Test này khóa (mọi kỳ vọng tính tay chính xác, xem từng case):
//  1. stabilizePickDrawLabel: rVFC thắng khi có; ct-fresh thắng khi rVFC
//     null; tick khi cả hai null; ứng viên âm/NaN bị bỏ qua; rVFC = 0
//     hợp lệ (frame đầu); tick âm → -1 (caller chặn frameIdx < 0).
//  2. stabilizeRingSlotSize: nguồn video 1280×720 → slot 1280×720 (copy
//     1:1, không upscale letterbox); canvas dw×dh → slot dw×dh; nguồn
//     không kích thước (null/0/NaN) → fallback dw×dh.
//  3. StabilizeProfile buckets: capture/search/ring/offscreen cộng đúng
//     tổng + trung bình + số lần; add() cũ (total/count/avgMs) không đổi;
//     giá trị lỗi (âm/NaN/Infinity) bị bỏ qua; reset() xóa hết.
//  4. Estimator không đổi: khôi phục đúng dịch trên luma tổng hợp trong
//     ±1px ở khổ 128×72 (khóa lại sau khi thêm profile/label — không đổi
//     toán học estimator).
import assert from "node:assert";
import {
  STABILIZE_ESTIMATE_H,
  STABILIZE_ESTIMATE_W,
  StabilizeProfile,
  estimateTranslation,
  stabilizePickDrawLabel,
  stabilizeRingSlotSize,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} — ${name}`);
}

// 1. stabilizePickDrawLabel — thứ tự ưu tiên rVFC > ct-fresh > tick.
check("label: rVFC thắng khi có (60 > tick 59, ct-fresh 60)", () => {
  const l = stabilizePickDrawLabel(59, 60, 60);
  assert.strictEqual(l.frameIdx, 60);
  assert.strictEqual(l.source, "rvfc");
});
check("label: rVFC thắng cả khi ct-fresh khác (rVFC 61, ct-fresh 62)", () => {
  const l = stabilizePickDrawLabel(60, 61, 62);
  assert.strictEqual(l.frameIdx, 61);
  assert.strictEqual(l.source, "rvfc");
});
check("label: ct-fresh thắng khi rVFC null", () => {
  const l = stabilizePickDrawLabel(59, null, 60);
  assert.strictEqual(l.frameIdx, 60);
  assert.strictEqual(l.source, "ct-fresh");
});
check("label: ct-fresh thắng khi rVFC undefined", () => {
  const l = stabilizePickDrawLabel(59, undefined, 61);
  assert.strictEqual(l.frameIdx, 61);
  assert.strictEqual(l.source, "ct-fresh");
});
check("label: tick khi cả hai null (hành vi cũ)", () => {
  const l = stabilizePickDrawLabel(59, null, null);
  assert.strictEqual(l.frameIdx, 59);
  assert.strictEqual(l.source, "tick");
});
check("label: rVFC âm/NaN bị bỏ qua, rơi về ct-fresh", () => {
  assert.strictEqual(stabilizePickDrawLabel(59, -1, 60).source, "ct-fresh");
  assert.strictEqual(stabilizePickDrawLabel(59, NaN, 60).frameIdx, 60);
  assert.strictEqual(stabilizePickDrawLabel(59, NaN, null).source, "tick");
});
check("label: ct-fresh âm/NaN bị bỏ qua, rơi về tick", () => {
  assert.strictEqual(stabilizePickDrawLabel(59, null, -1).source, "tick");
  assert.strictEqual(stabilizePickDrawLabel(59, null, NaN).frameIdx, 59);
});
check("label: rVFC = 0 hợp lệ (frame đầu clip)", () => {
  const l = stabilizePickDrawLabel(0, 0, 0);
  assert.strictEqual(l.frameIdx, 0);
  assert.strictEqual(l.source, "rvfc");
});
check("label: tick âm → -1 (caller chặn frameIdx < 0)", () => {
  const l = stabilizePickDrawLabel(-1, null, null);
  assert.strictEqual(l.frameIdx, -1);
  assert.strictEqual(l.source, "tick");
});

// 2. stabilizeRingSlotSize — slot theo kích thước thật của nguồn.
check("ring slot: video 1280×720 → 1280×720 (copy 1:1)", () => {
  const s = stabilizeRingSlotSize(1280, 720, 1449, 815);
  assert.deepStrictEqual(s, { w: 1280, h: 720 });
});
check("ring slot: video 1920×1080 → 1920×1080", () => {
  const s = stabilizeRingSlotSize(1920, 1080, 1449, 815);
  assert.deepStrictEqual(s, { w: 1920, h: 1080 });
});
check("ring slot: canvas đã xử lý dw×dh → dw×dh (như cũ)", () => {
  const s = stabilizeRingSlotSize(1449, 815, 1449, 815);
  assert.deepStrictEqual(s, { w: 1449, h: 815 });
});
check("ring slot: nguồn không kích thước → fallback dw×dh", () => {
  assert.deepStrictEqual(stabilizeRingSlotSize(null, null, 1449, 815), { w: 1449, h: 815 });
  assert.deepStrictEqual(stabilizeRingSlotSize(0, 720, 1449, 815), { w: 1449, h: 815 });
  assert.deepStrictEqual(stabilizeRingSlotSize(1280, NaN, 1449, 815), { w: 1449, h: 815 });
  assert.deepStrictEqual(stabilizeRingSlotSize(undefined, undefined, 1449, 815), { w: 1449, h: 815 });
});

// 3. StabilizeProfile — 4 bucket tách + total cũ không đổi.
check("profile: capture/search/ring/offscreen cộng đúng", () => {
  const p = new StabilizeProfile();
  p.addCapture(10);
  p.addCapture(20);
  p.addSearch(3);
  p.addRing(5);
  p.addRing(7);
  p.addRing(9);
  p.addOffscreen(12);
  assert.strictEqual(p.captureTotal, 30);
  assert.strictEqual(p.captureCount, 2);
  assert.strictEqual(p.captureAvgMs, 15);
  assert.strictEqual(p.searchTotal, 3);
  assert.strictEqual(p.searchCount, 1);
  assert.strictEqual(p.searchAvgMs, 3);
  assert.strictEqual(p.ringTotal, 21);
  assert.strictEqual(p.ringCount, 3);
  assert.strictEqual(p.ringAvgMs, 7);
  assert.strictEqual(p.offscreenTotal, 12);
  assert.strictEqual(p.offscreenCount, 1);
  assert.strictEqual(p.offscreenAvgMs, 12);
  // Bucket mới không làm lệch total cũ (chưa add()).
  assert.strictEqual(p.total, 0);
  assert.strictEqual(p.count, 0);
  assert.strictEqual(p.avgMs, 0);
});
check("profile: add() cũ vẫn đúng + giá trị lỗi bị bỏ qua", () => {
  const p = new StabilizeProfile();
  p.add(4);
  p.add(6);
  p.add(-1);
  p.add(NaN);
  p.add(Infinity);
  assert.strictEqual(p.total, 10);
  assert.strictEqual(p.count, 2);
  assert.strictEqual(p.avgMs, 5);
  p.addCapture(-5);
  p.addCapture(NaN);
  p.addSearch(Infinity);
  assert.strictEqual(p.captureCount, 0);
  assert.strictEqual(p.searchCount, 0);
});
check("profile: reset() xóa hết các bucket", () => {
  const p = new StabilizeProfile();
  p.add(4);
  p.addCapture(10);
  p.addSearch(3);
  p.addRing(5);
  p.addOffscreen(12);
  p.reset();
  assert.strictEqual(p.total, 0);
  assert.strictEqual(p.count, 0);
  assert.strictEqual(p.captureTotal, 0);
  assert.strictEqual(p.captureCount, 0);
  assert.strictEqual(p.searchTotal, 0);
  assert.strictEqual(p.searchCount, 0);
  assert.strictEqual(p.ringTotal, 0);
  assert.strictEqual(p.ringCount, 0);
  assert.strictEqual(p.offscreenTotal, 0);
  assert.strictEqual(p.offscreenCount, 0);
});

// 4. Estimator không đổi (khóa lại sau khi thêm label/profile).
check("estimator 128×72: khôi phục đúng dịch ±1px, 4 hướng", () => {
  const W = STABILIZE_ESTIMATE_W;
  const H = STABILIZE_ESTIMATE_H;
  const base = new Float64Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      base[y * W + x] = (x * 7 + y * 13) % 97 + 30 * Math.sin(x * 0.7) * Math.cos(y * 0.5);
    }
  }
  for (const [dx, dy] of [[3, 2], [-4, 1], [2, -3], [0, 0]] as const) {
    const moved = new Float64Array(W * H);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const sx = Math.min(W - 1, Math.max(0, x - dx));
        const sy = Math.min(H - 1, Math.max(0, y - dy));
        moved[y * W + x] = base[sy * W + sx];
      }
    }
    const est = estimateTranslation(base, moved, W, H);
    assert.ok(est !== null, `est null cho dịch (${dx},${dy})`);
    assert.ok(Math.abs(est.dx - dx) <= 1, `dx ${est.dx} ≠ ${dx}`);
    assert.ok(Math.abs(est.dy - dy) <= 1, `dy ${est.dy} ≠ ${dy}`);
    assert.ok(est.confidence >= 0.5, `confidence ${est.confidence} < 0,5`);
  }
});

console.log(`stabilizePreview250P1.test.ts: ${n}/${n} PASS`);
