// stabilizePreview263P1.test.ts — Phase 9 đợt 263, luồng P1: arm F
// (làm mượt CÓ TÂM tại khung hiển thị) nhắm H1 (MAE stab10 ≤ 15).
//
// GIẢ THUYẾT F (xem LIMITS 263 §2): trục stride đã cạn (1/2/3: D 20,55 /
// B 17,41 / E 20,26 — B là điểm ngọt, không đơn điệu); est_err trung bình
// chỉ ~0,5–1,0 px ở MỌI arm (262 §3) nên khoảng cách MAE vs vidstab
// KHÔNG nằm ở estimator — phải nằm ở cách áp transform. Khác biệt cấu
// trúc còn lại đã ghi trong header lib: vidstab làm mượt bằng trung bình
// CÓ TÂM 21 frame (smoothing=10, span 0,70 s, tâm đúng khung hiển thị),
// preview dùng trung bình NHÂN QUẢ trượt [t−W, t] (tâm ở t−W/2, trễ
// ~W/2 frame). Nhánh delay-7f (249) chỉ sửa ~2/3 lệch: tâm nhân quả ở
// tNow−5f, khung hiển thị ở tNow−7f → smoothed vẫn dẫn khung hiển thị
// ~2 frame. Arm F: giữ nguyên W = smoothing/fps = 1/3 s, giữ nguyên
// estimator/stride-2, chỉ ĐỔI VỊ TRÍ cửa sổ — trung bình trên cửa sổ
// CÓ TÂM tại khung hiển thị [t_d−W/2, t_d+W/2] (cần mẫu tới t_d+5f;
// delay 7f cho mẫu tới t_d+7f → khả thi, dư 2f). Chỉ áp ở nhánh delay
// của preview.tsx (nơi có mẫu tương lai); đường hiện-tại giữ nhân quả.
//
// SỬA: lib thêm STABILIZE_CENTER_SMOOTHING (mặc định false = hành vi B),
// StabilizeTrajectory.smoothedCenteredAtTime + observeCorrection;
// preview.tsx nhánh delay dùng chúng khi cờ BẬT. Arm F chỉ flip cờ
// false → true lúc chạy run F rồi khôi phục false; test này KHÓA ngữ
// nghĩa cửa sổ có tâm + hồi quy nhân quả/stride/dung sai bước lùi.
//
// Chạy bằng esbuild bundle (mẫu đợt 245–262, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview263P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round263-p1/stabilizePreview263P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round263-p1/stabilizePreview263P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_BLUR_HALF_RES,
  STABILIZE_CENTER_SMOOTHING,
  STABILIZE_ESTIMATE_MIN_INTERVAL_MS,
  STABILIZE_ESTIMATE_MODE,
  STABILIZE_ESTIMATE_STRIDE,
  STABILIZE_RESEED_MAX_BACKSTEP_FRAMES,
  StabilizeTrajectory,
  stabilizeShouldSkipEstimate,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} — ${name}`);
}
function closeTo(a: number, b: number, eps = 1e-9): void {
  assert.ok(
    Math.abs(a - b) <= eps,
    `mong ${b}, nhận ${a} (lệch ${Math.abs(a - b)})`,
  );
}

/** Quỹ đạo tuyến tính: seed frame 0, push dx=1 mỗi frame → raw = frameIdx. */
function linearTraj(lastFrame = 30): StabilizeTrajectory {
  const t = new StabilizeTrajectory();
  t.seed(0);
  for (let f = 1; f <= lastFrame; f++) t.push(f, 1, 0);
  return t;
}
const W = 1 / 3; // smoothing 10 @30fps

// 1. Cờ mặc định TẮT: build mặc định = hành vi B (đối chứng); arm F chỉ
// flip tạm lúc chạy run F, khôi phục false sau đó.
check("cờ mặc định: STABILIZE_CENTER_SMOOTHING = false", () => {
  assert.strictEqual(STABILIZE_CENTER_SMOOTHING, false);
});

// 2. Ngữ nghĩa cốt lõi: trên quỹ đạo tuyến tính, trung bình CÓ TÂM tại
// t_c = đúng giá trị tại t_c (không trễ); trung bình nhân quả tại tNow
// = giá trị tại tNow−W/2 (trễ 5 frame). Đây là điểm khác biệt arm F.
check("có tâm tại frame 20 = 20,0; nhân quả tại tNow=30 = 25,0 (trễ 5f)", () => {
  const t = linearTraj(30);
  const c = t.smoothedCenteredAtTime(20 / 30, W, 30);
  closeTo(c.x, 20);
  // frames là chẩn đoán: mẫu frame 25 ở đúng biên cửa sổ nhưng 25/30
  // = 0,8333333333333334 > t1 = 0,8333333333333333 (lệch 1 ulp) nên
  // không đếm — 10 mẫu (15..24). Giá trị x không ảnh hưởng (điểm biên
  // có độ đo 0 trong tích phân).
  assert.strictEqual(c.frames, 10); // mẫu frame 15..24 trong [t−W/2, t+W/2]
  closeTo(c.windowSeconds, W);
  const q = t.smoothedTime(W, 30);
  closeTo(q.x, 25); // [tNow−W, tNow] = frame 20..30, tâm 25
});

// 3. Có tâm tại frame 15 (giữa quỹ đạo) = 15,0 — cửa sổ [10, 20].
check("có tâm tại frame 15 = 15,0 (cửa sổ [10, 20])", () => {
  const t = linearTraj(30);
  const c = t.smoothedCenteredAtTime(15 / 30, W, 30);
  closeTo(c.x, 15);
  assert.strictEqual(c.frames, 10); // mẫu 11..20 (mẫu 10 ở biên dưới, lệch 1 ulp)
});

// 4. Mẫu thưa + nội suy: seed 0, push frame 10 (raw 10), frame 20
// (raw 20) — có tâm tại frame 10, W=1/3 (cửa sổ [5, 15]) = 10,0.
check("mẫu thưa: có tâm tại frame 10 = 10,0 (nội suy tuyến tính)", () => {
  const t = new StabilizeTrajectory();
  t.seed(0);
  t.push(10, 10, 0);
  t.push(20, 10, 0);
  const c = t.smoothedCenteredAtTime(10 / 30, W, 30);
  closeTo(c.x, 10);
  assert.strictEqual(c.frames, 1); // chỉ mẫu frame 10 trong [5, 15]
});

// 5. Cận đầu: cửa sổ tràn trước seed → kẹp về mẫu đầu (0). Có tâm tại
// frame 2, W=1/3 (cửa sổ [−3f, 7f]): trung bình = 2,45.
check("cận đầu: có tâm tại frame 2 = 2,45 (tràn trước seed kẹp 0)", () => {
  const t = linearTraj(30);
  const c = t.smoothedCenteredAtTime(2 / 30, W, 30);
  closeTo(c.x, 2.45);
});

// 6. Cận cuối: cửa sổ tràn sau mẫu cuối → kẹp về mẫu cuối (30). Có tâm
// tại frame 30, W=1/3 (cửa sổ [25f, 35f]): trung bình = 28,75.
check("cận cuối: có tâm tại frame 30 = 28,75 (tràn sau mẫu cuối kẹp 30)", () => {
  const t = linearTraj(30);
  const c = t.smoothedCenteredAtTime(30 / 30, W, 30);
  closeTo(c.x, 28.75);
});

// 7. Cửa sổ không hợp lệ (0 / âm / NaN) → correction 0, frames 0.
check("W 0/âm/NaN → {0, 0, frames 0}", () => {
  const t = linearTraj(30);
  for (const w of [0, -1, Number.NaN]) {
    const c = t.smoothedCenteredAtTime(20 / 30, w, 30);
    assert.strictEqual(c.x, 0);
    assert.strictEqual(c.y, 0);
    assert.strictEqual(c.frames, 0);
  }
});

// 8. Lịch sử rỗng → {0, 0, frames 0} (không crash).
check("lịch sử rỗng → {0, 0, frames 0}", () => {
  const t = new StabilizeTrajectory();
  const c = t.smoothedCenteredAtTime(20 / 30, W, 30);
  assert.strictEqual(c.x, 0);
  assert.strictEqual(c.frames, 0);
});

// 9. observeCorrection cập nhật maxCorrection đơn điệu tăng (phục vụ
// fix-zoom: zoom theo max |correction có tâm|); reset đưa về 0.
check("observeCorrection: max đơn điệu tăng; reset về 0", () => {
  const t = linearTraj(10);
  assert.deepStrictEqual(t.maxCorrection, { x: 0, y: 0 });
  t.observeCorrection(3, -2);
  assert.deepStrictEqual(t.maxCorrection, { x: 3, y: 2 });
  t.observeCorrection(1, 5);
  assert.deepStrictEqual(t.maxCorrection, { x: 3, y: 5 });
  t.observeCorrection(Number.NaN, 1);
  assert.deepStrictEqual(t.maxCorrection, { x: 3, y: 5 });
  t.reset();
  assert.deepStrictEqual(t.maxCorrection, { x: 0, y: 0 });
});

// 10. Hồi quy nhân quả: smoothedTime KHÔNG đổi sau refactor (tích phân
// chung) — giá trị tại frame 20..30 vẫn = 25,0; frames = 10 (mẫu 20 ở
// biên dưới, lệch 1 ulp — xem check 2).
check("hồi quy: smoothedTime W=1/3 vẫn = 25,0, frames 10", () => {
  const t = linearTraj(30);
  const q = t.smoothedTime(W, 30);
  closeTo(q.x, 25);
  assert.strictEqual(q.frames, 10);
});

// 11. Hồi quy stride-2 (262): chỉ bỏ gap 1, không bỏ gap >= 2.
check("hồi quy stride-2: gap 1 → bỏ qua; gap 2/3 → KHÔNG", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 2), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 62, 10, 2), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 63, 10, 2), false);
});

// 12. Hồi quy stride-3 (262): gap 1/2 → bỏ qua; gap 3 → không.
check("hồi quy stride-3: gap 1/2 → bỏ qua; gap 3 → KHÔNG", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 3), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 62, 10, 3), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 63, 10, 3), false);
});

// 13. Hồi quy 260: dung sai bước lùi vẫn = 4 (arm F không chạm reseed).
check("hồi quy 260: STABILIZE_RESEED_MAX_BACKSTEP_FRAMES = 4", () => {
  assert.strictEqual(STABILIZE_RESEED_MAX_BACKSTEP_FRAMES, 4);
});

// 14. Trạng thái cuối đợt giữ nguyên: MODE frame, STRIDE 2,
// MIN_INTERVAL_MS 33, BLUR_HALF_RES true, CENTER false.
check("trạng thái cuối: MODE=frame, STRIDE=2, MIN_INTERVAL_MS=33, BLUR_HALF_RES=true, CENTER=false", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_MODE, "frame");
  assert.strictEqual(STABILIZE_ESTIMATE_STRIDE, 2);
  assert.strictEqual(STABILIZE_ESTIMATE_MIN_INTERVAL_MS, 33);
  assert.strictEqual(STABILIZE_BLUR_HALF_RES, true);
  assert.strictEqual(STABILIZE_CENTER_SMOOTHING, false);
});
