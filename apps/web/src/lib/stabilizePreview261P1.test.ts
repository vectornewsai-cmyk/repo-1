// stabilizePreview261P1.test.ts — Phase 9 đợt 261, luồng P1: arm D
// (frame stride-1) nhắm H1 (MAE stab10 ≤ 15).
//
// GIẢ THUYẾT D (xem LIMITS 261 §2): stride-2 bỏ qua ước lượng thật ở
// frame lẻ (gap 1 sau frame đã ước lượng); quỹ đạo giữa 2 mẫu ước
// lượng bị nội suy/giữ — khung hiển thị hiệu chỉnh lệch so với
// transform per-frame của vidstab (render tham chiếu smoothing=10).
// Stride-1 = ước lượng thật MỌI frame (stabilizeShouldSkipEstimate
// trả false với mọi stride <= 1) → quỹ đạo bám sát vidstab hơn →
// MAE stab10 có thể giảm dưới 15. Cái giá: số lần ước lượng ~gấp đôi
// (trackCalls tăng) — đo FPS ở 261 §4 để biết có đáng không.
// SỬA: KHÔNG đổi code lib — arm D chỉ flip hằng STABILIZE_ESTIMATE_STRIDE
// 2 → 1 lúc chạy run D rồi khôi phục 2; test này KHÓA ngữ nghĩa stride-1
// của helper thuần + hồi quy dung sai bước lùi 4 (260).
//
// Chạy bằng esbuild bundle (mẫu đợt 245–260, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview261P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round261-p1/stabilizePreview261P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round261-p1/stabilizePreview261P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_ESTIMATE_STRIDE,
  STABILIZE_RESEED_MAX_BACKSTEP_FRAMES,
  stabilizeShouldSkipEstimate,
  stabilizeShouldSkipEstimateByMode,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} — ${name}`);
}

// 1. Hằng stride mặc định = 2 (trạng thái cuối đợt: arm D chỉ flip tạm
// lúc chạy run D, khôi phục 2 sau đó; MODE cuối frame).
check("cờ mặc định: STABILIZE_ESTIMATE_STRIDE = 2", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_STRIDE, 2);
});

// 2. Stride-1: KHÔNG BAO GIỜ bỏ qua — gap 1, 2, 5 đều ước lượng thật
// (quỹ đạo vững tracked >= 3, đã có frame ước lượng trước).
check("stride=1: gap 1/2/5 → KHÔNG bỏ qua (ước lượng thật mọi frame)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 1), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 62, 10, 1), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 65, 10, 1), false);
});

// 3. Stride-1 qua nhánh ByMode "frame": cũng không bỏ qua (arm D chạy
// đúng nhánh này ở hot path — minIntervalMs/maxFrameGap không liên quan).
check("ByMode frame stride=1: gap 1 → KHÔNG bỏ qua", () => {
  assert.strictEqual(
    stabilizeShouldSkipEstimateByMode("frame", null, 1000, 10, 60, 61, 33, 2, 1),
    false,
  );
});

// 4. Stride-2 (đối chứng — hành vi 254/260 giữ nguyên): chỉ bỏ gap 1,
// không bỏ gap >= 2.
check("stride=2: gap 1 → bỏ qua; gap 2/3 → KHÔNG bỏ qua", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 2), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 62, 10, 2), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 63, 10, 2), false);
});

// 5. Stride-2 qua nhánh ByMode "frame": gap 1 → bỏ qua (khớp hành vi B).
check("ByMode frame stride=2: gap 1 → bỏ qua", () => {
  assert.strictEqual(
    stabilizeShouldSkipEstimateByMode("frame", null, 1000, 10, 60, 61, 33, 2, 2),
    true,
  );
});

// 6. Quỹ đạo chưa vững (tracked < 3) → không bỏ qua ở cả stride 1 và 2
// (seed + 2 push đầu luôn ước lượng thật).
check("tracked < 3: stride 1 và 2 đều KHÔNG bỏ qua", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 2, 1), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 2, 2), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 0, 2), false);
});

// 7. Chưa có frame ước lượng trước (lastEstimate < 0) → không bỏ qua.
check("chưa có frame ước lượng trước → KHÔNG bỏ qua (stride 1/2)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(-1, 61, 10, 1), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(-1, 61, 10, 2), false);
});

// 8. Gap <= 0 (vẽ lại cùng frame / seek lùi) → không bỏ qua ở cả 2 stride.
check("gap <= 0 (vẽ lại/seek lùi) → KHÔNG bỏ qua (stride 1/2)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 60, 10, 1), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 60, 10, 2), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(67, 64, 10, 2), false);
});

// 9. MODE "off" qua ByMode: không bao giờ bỏ qua, bất kể stride.
check('ByMode off: gap 1 → KHÔNG bỏ qua (stride 1/2)', () => {
  assert.strictEqual(
    stabilizeShouldSkipEstimateByMode("off", null, 1000, 10, 60, 61, 33, 2, 1),
    false,
  );
  assert.strictEqual(
    stabilizeShouldSkipEstimateByMode("off", null, 1000, 10, 60, 61, 33, 2, 2),
    false,
  );
});

// 10. Stride không hợp lệ (0 / NaN / âm) → coi như <= 1: không bỏ qua
// (fail-safe: ước lượng thật thay vì bỏ lỡ).
check("stride 0/NaN/âm → KHÔNG bỏ qua (fail-safe)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 0), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, Number.NaN), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, -1), false);
});

// 11. Hồi quy 260: dung sai bước lùi vẫn = 4 (arm D không chạm reseed).
check("hồi quy 260: STABILIZE_RESEED_MAX_BACKSTEP_FRAMES = 4", () => {
  assert.strictEqual(STABILIZE_RESEED_MAX_BACKSTEP_FRAMES, 4);
});
