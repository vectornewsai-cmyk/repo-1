// stabilizePreview255P1.test.ts — Phase 9 đợt 255, luồng P1: stabilize
// phase 9, tiếp (bàn giao (m)-254, parent quyết):
// (1) STRIDE THEO THỜI GIAN (thay stride-2 theo gap-frame của 254):
// ước lượng thật tối đa 1 lần / ~33 ms (STABILIZE_ESTIMATE_MIN_INTERVAL_MS).
// 254: stride-2 hết tiết kiệm đúng lúc paints chậm (bal 14,82 paints/s →
// gap giữa các frame đã vẽ thường ≥ 2 nên không đủ điều kiện bỏ —
// skippedDelta bal run C chỉ = 5 so với stab10 = 50). Quy tắc mới bỏ qua
// theo thời gian tường + trần gap 2 frame (chống seek nhảy xa).
// (2) RAW_FN fix (blob: URL) — ở probe-255-p1-parity.mjs (khớp theo thời
// gian đích, không theo hậu tố src); không có code sản phẩm đổi ở đây.
// (3) FPS pooled 0,77× → ≥1,00×; (4) MAE pooled-3 stab10 → ≤15.
// (5) Quy tắc đứng từ 255: mean theo mức stab CHỈ dùng t1/t2/t3 (không
// gồm slot alias -vs-stab20) — áp dụng ở means-255-p1.py, không ở đây.
// (6) rVFC GIỮ auto; STABILIZE_BLUR_HALF_RES=true GIỮ làm FINAL.
//
// Chạy bằng esbuild bundle (mẫu đợt 245–254, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview255P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round255-p1/stabilizePreview255P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round255-p1/stabilizePreview255P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_BLUR_HALF_RES,
  STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES,
  STABILIZE_ESTIMATE_MIN_INTERVAL_MS,
  stabilizeShouldSkipEstimateByTime,
  stabilizeShouldSkipEstimateTimeWindow,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} — ${name}`);
}

// 1. Cờ mặc định: khoảng tối thiểu 33 ms; trần gap 2 frame; blur-half FINAL.
check("cờ mặc định: STABILIZE_ESTIMATE_MIN_INTERVAL_MS = 33", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_MIN_INTERVAL_MS, 33);
});
check("cờ mặc định: STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES = 2", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES, 2);
});
check("cờ FINAL: STABILIZE_BLUR_HALF_RES = true (parent-253, giữ từ 254)", () => {
  assert.strictEqual(STABILIZE_BLUR_HALF_RES, true);
});

// 2. Quyết định bỏ qua theo thời gian (helper thuần).
check("time: interval<=0 không bao giờ bỏ (tắt stride)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1010, 9, 0), false);
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1010, 9, -5), false);
});
check("time: chưa có lần ước lượng trước (null) thì không bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(null, 1010, 9), false);
});
check("time: quỹ đạo chưa vững (<3 mẫu) thì không bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1010, 2), false);
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1010, 1), false);
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1010, 0), false);
});
check("time: dt trong [0, 33) thì bỏ; dt=33 đúng và dt>33 thì không", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1000, 5), true);
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1032.9, 5), true);
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1033, 5), false);
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1100, 5), false);
});
check("time: đồng hồ lùi (dt<0) thì không bỏ — ước lượng thật cho an toàn", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 999, 5), false);
});
check("time: interval tùy ý (100 ms): dt=99 bỏ, dt=100 không", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1099, 5, 100), true);
  assert.strictEqual(stabilizeShouldSkipEstimateByTime(1000, 1100, 5, 100), false);
});

// 3. Quyết định gộp (thời gian + gap frame) — dùng ở hot path preview.tsx.
check("window: tick dồn 20 ms + gap 1 frame thì bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(1000, 1020, 5, 10, 11), true);
});
check("window: tick dồn nhưng gap 2 frame vẫn bỏ (trần gap = 2)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(1000, 1020, 5, 10, 12), true);
});
check("window: tick dồn nhưng gap 3 frame thì KHÔNG bỏ — nhảy xa, ước lượng thật", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(1000, 1020, 5, 10, 13), false);
});
check("window: gap 0 (vẽ lại) / âm (seek lùi) thì không bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(1000, 1020, 5, 10, 10), false);
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(1000, 1020, 5, 10, 9), false);
});
check("window: tick thưa (dt>=33 ms) thì không bỏ dù gap=1", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(1000, 1033, 5, 10, 11), false);
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(1000, 1100, 5, 10, 11), false);
});
check("window: chưa vững (<3 mẫu) hoặc chưa có lần ước lượng thì không bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(1000, 1020, 2, 10, 11), false);
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(null, 1020, 5, 10, 11), false);
});
check("window: seek nhảy xa (>60 frame) không bỏ dù trong cửa 33 ms", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(1000, 1005, 9, 10, 80), false);
});
check("window: interval=0 (tắt stride) không bao giờ bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimateTimeWindow(1000, 1001, 9, 10, 11, 0), false);
});

console.log(`stabilizePreview255P1.test.ts: ${n} PASS`);
