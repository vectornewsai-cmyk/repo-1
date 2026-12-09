// stabilizePreview256P1.test.ts — Phase 9 đợt 256, luồng P1: A/B CÓ KIỂM SOÁT
// (quyết (b)-255 của parent): time-33 vs frame-2 vs off, CÙNG blur-half,
// rồi mới kết luận nguyên nhân hồi quy MAE 255 (pooled-3 stab10 18,48).
// Chế độ chọn bằng const STABILIZE_ESTIMATE_MODE ("time" | "frame" | "off")
// + helper thuần stabilizeShouldSkipEstimateByMode — hot path preview.tsx
// rẽ nhánh theo chế độ. Mặc định "frame" (KẾT LUẬN A/B đợt 256: revert từ
// time-33 của 255 về frame-2 của 254 — xem §4 LIMITS; trạng thái cuối đợt).
// Lưu ý: bộ test chỉ chạy ở trạng thái cuối đợt (khi chạy đối chứng run B/C
// cờ tạm frame/off thì không chạy bộ test — tiền lệ 254).
//
// Chạy bằng esbuild bundle (mẫu đợt 245–255, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview256P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round256-p1/stabilizePreview256P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round256-p1/stabilizePreview256P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_BLUR_HALF_RES,
  STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES,
  STABILIZE_ESTIMATE_MIN_INTERVAL_MS,
  STABILIZE_ESTIMATE_MODE,
  STABILIZE_ESTIMATE_STRIDE,
  stabilizeShouldSkipEstimateByMode,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} — ${name}`);
}

// 1. Cờ mặc định: chế độ frame-2 (KẾT LUẬN A/B đợt 256 — xem §4 LIMITS:
// time-33 không chứng minh được lợi ích, 254↔255 ủng hộ frame-2; các cờ cũ không đổi).
check("cờ mặc định: STABILIZE_ESTIMATE_MODE = frame (kết luận A/B 256)", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_MODE, "frame");
});
check("cờ mặc định: STABILIZE_ESTIMATE_MIN_INTERVAL_MS = 33", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_MIN_INTERVAL_MS, 33);
});
check("cờ mặc định: STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES = 2", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES, 2);
});
check("cờ mặc định: STABILIZE_ESTIMATE_STRIDE = 2 (dùng ở chế độ frame)", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_STRIDE, 2);
});
check("cờ FINAL: STABILIZE_BLUR_HALF_RES = true (parent-253, giữ)", () => {
  assert.strictEqual(STABILIZE_BLUR_HALF_RES, true);
});

// 2. Chế độ off: không bao giờ bỏ — ước lượng thật mọi frame (đối chứng).
check("off: không bỏ dù tick dồn 0 ms + gap 1 + quỹ đạo vững", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("off", 1000, 1000, 9, 10, 11), false);
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("off", 1000, 1001, 9, 10, 11), false);
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("off", 1000, 1005, 9, 10, 12), false);
});

// 3. Chế độ frame: chỉ xét gap-frame, BỎ QUA đồng hồ tường (khác time).
check("frame: gap 1 thì bỏ dù dt rất lớn (2000 ms) — không xét thời gian", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("frame", 1000, 3000, 9, 10, 11), true);
});
check("frame: gap 1 thì bỏ dù dt=0", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("frame", 1000, 1000, 9, 10, 11), true);
});
check("frame: gap 2 (= stride) thì KHÔNG bỏ — nhảy đủ stride, ước lượng thật", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("frame", 1000, 1001, 9, 10, 12), false);
});
check("frame: gap 0 (vẽ lại) / âm (seek lùi) thì không bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("frame", 1000, 1001, 9, 10, 10), false);
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("frame", 1000, 1001, 9, 10, 9), false);
});
check("frame: quỹ đạo chưa vững (<3 mẫu) hoặc chưa có frame trước thì không bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("frame", 1000, 1001, 2, 10, 11), false);
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("frame", 1000, 1001, 9, -1, 11), false);
});

// 4. Chế độ time: cửa thời gian 33 ms + trần gap 2 frame (như 255).
check("time: tick dồn 20 ms + gap 1 thì bỏ; gap 2 vẫn bỏ (trần gap = 2)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("time", 1000, 1020, 5, 10, 11), true);
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("time", 1000, 1020, 5, 10, 12), true);
});
check("time: tick dồn nhưng gap 3 thì KHÔNG bỏ — nhảy xa, ước lượng thật", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("time", 1000, 1020, 5, 10, 13), false);
});
check("time: tick thưa (dt>=33 ms) thì không bỏ dù gap=1", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("time", 1000, 1033, 5, 10, 11), false);
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("time", 1000, 1100, 5, 10, 11), false);
});
check("time: chưa vững (<3 mẫu) hoặc chưa có lần ước lượng thì không bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("time", 1000, 1020, 2, 10, 11), false);
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("time", null, 1020, 5, 10, 11), false);
});

// 5. Chế độ lạ: rơi về nhánh time (an toàn — không tắt stride lặng lẽ).
check("mode lạ: rơi về nhánh time (dt=1 + gap 1 thì bỏ)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("bogus" as never, 1000, 1001, 9, 10, 11), true);
  assert.strictEqual(stabilizeShouldSkipEstimateByMode("bogus" as never, 1000, 1100, 9, 10, 11), false);
});

console.log(`stabilizePreview256P1.test.ts: ${n} PASS`);
