// stabilizePreview262P1.test.ts — Phase 9 đợt 262, luồng P1: arm E
// (frame stride-3) nhắm H1 (MAE stab10 ≤ 15).
//
// GIẢ THUYẾT E (xem LIMITS 262 §2): đợt 261 chứng minh stride-2 tốt hơn
// stride-1 (B pooled 19,52 vs D 20,55, đúng +1,04) — cơ chế: bỏ qua ước
// lượng ở frame lẻ = làm mượt NGẦM quỹ đạo (trung bình trượt W mẫu đã vẽ
// trải dài 2× thời gian so với stride-1). Stride-3 bỏ qua 2/3 ước lượng
// (gap 1–2 sau frame đã ước lượng) → trung bình trượt trải dài 3× thời
// gian → quỹ đạo MƯỢT HƠN B → MAE stab10 có thể giảm dưới 15. Hướng
// NGƯỢC D (stride-1, ít mượt nhất, tệ nhất).
// SỬA: KHÔNG đổi code lib — arm E chỉ flip hằng STABILIZE_ESTIMATE_STRIDE
// 2 → 3 lúc chạy run E rồi khôi phục 2; test này KHÓA ngữ nghĩa stride-3
// của helper thuần + hồi quy stride-1/stride-2 + dung sai bước lùi 4 (260).
//
// Chạy bằng esbuild bundle (mẫu đợt 245–261, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview262P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round262-p1/stabilizePreview262P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round262-p1/stabilizePreview262P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_BLUR_HALF_RES,
  STABILIZE_ESTIMATE_MIN_INTERVAL_MS,
  STABILIZE_ESTIMATE_MODE,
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

// 1. Hằng stride mặc định = 2 (trạng thái cuối đợt: arm E chỉ flip tạm
// lúc chạy run E, khôi phục 2 sau đó; MODE cuối frame).
check("cờ mặc định: STABILIZE_ESTIMATE_STRIDE = 2", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_STRIDE, 2);
});

// 2. Stride-3: bỏ qua gap 1 VÀ gap 2; gap >= 3 thì ước lượng thật
// (quỹ đạo vững tracked >= 3, đã có frame ước lượng trước).
check("stride=3: gap 1/2 → bỏ qua; gap 3/4 → KHÔNG bỏ qua", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 3), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 62, 10, 3), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 63, 10, 3), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 64, 10, 3), false);
});

// 3. Stride-3 qua nhánh ByMode "frame": gap 1/2 → bỏ qua, gap 3 → không
// (arm E chạy đúng nhánh này ở hot path — minIntervalMs/maxFrameGap
// không liên quan).
check("ByMode frame stride=3: gap 1/2 → bỏ qua; gap 3 → KHÔNG", () => {
  assert.strictEqual(
    stabilizeShouldSkipEstimateByMode("frame", null, 1000, 10, 60, 61, 33, 2, 3),
    true,
  );
  assert.strictEqual(
    stabilizeShouldSkipEstimateByMode("frame", null, 1000, 10, 60, 62, 33, 2, 3),
    true,
  );
  assert.strictEqual(
    stabilizeShouldSkipEstimateByMode("frame", null, 1000, 10, 60, 63, 33, 2, 3),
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

// 5. Stride-1 (hồi quy 261 — arm D đã bác bỏ): KHÔNG BAO GIỜ bỏ qua.
check("stride=1: gap 1/2/3 → KHÔNG bỏ qua (ước lượng thật mọi frame)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 1), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 62, 10, 1), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 63, 10, 1), false);
});

// 6. Quỹ đạo chưa vững (tracked < 3) → không bỏ qua ở cả stride 2 và 3
// (seed + 2 push đầu luôn ước lượng thật).
check("tracked < 3: stride 2 và 3 đều KHÔNG bỏ qua", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 2, 2), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 2, 3), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 62, 2, 3), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 0, 3), false);
});

// 7. Chưa có frame ước lượng trước (lastEstimate < 0) → không bỏ qua.
check("chưa có frame ước lượng trước → KHÔNG bỏ qua (stride 2/3)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(-1, 61, 10, 2), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(-1, 62, 10, 3), false);
});

// 8. Gap <= 0 (vẽ lại cùng frame / seek lùi) → không bỏ qua ở cả 2 stride.
check("gap <= 0 (vẽ lại/seek lùi) → KHÔNG bỏ qua (stride 2/3)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 60, 10, 3), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 3), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(67, 64, 10, 3), false);
});

// 9. MODE "off" qua ByMode: không bao giờ bỏ qua, bất kể stride.
check('ByMode off: gap 1/2 → KHÔNG bỏ qua (stride 2/3)', () => {
  assert.strictEqual(
    stabilizeShouldSkipEstimateByMode("off", null, 1000, 10, 60, 61, 33, 2, 2),
    false,
  );
  assert.strictEqual(
    stabilizeShouldSkipEstimateByMode("off", null, 1000, 10, 60, 62, 33, 2, 3),
    false,
  );
});

// 10. Stride không hợp lệ (0 / NaN / âm) → coi như <= 1: không bỏ qua
// (fail-safe: ước lượng thật thay vì bỏ lỡ).
check("stride 0/NaN/âm → KHÔNG bỏ qua (fail-safe)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 0), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 62, 10, Number.NaN), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, -1), false);
});

// 11. Hồi quy 260: dung sai bước lùi vẫn = 4 (arm E không chạm reseed).
check("hồi quy 260: STABILIZE_RESEED_MAX_BACKSTEP_FRAMES = 4", () => {
  assert.strictEqual(STABILIZE_RESEED_MAX_BACKSTEP_FRAMES, 4);
});

// 12. Trạng thái cuối đợt giữ nguyên: MODE frame, MIN_INTERVAL_MS 33,
// BLUR_HALF_RES true.
check("trạng thái cuối: MODE=frame, MIN_INTERVAL_MS=33, BLUR_HALF_RES=true", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_MODE, "frame");
  assert.strictEqual(STABILIZE_ESTIMATE_MIN_INTERVAL_MS, 33);
  assert.strictEqual(STABILIZE_BLUR_HALF_RES, true);
});
