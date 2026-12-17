// stabilizePreview264P1.test.ts — Phase 9 đợt 264, luồng P1: arm G
// (làm mượt GAUSSIAN CÓ TÂM tại khung hiển thị) nhắm H1 (MAE stab10 ≤ 15).
//
// GIẢ THUYẾT G (xem LIMITS 264 §2): arm F (263) chứng minh VỊ TRÍ cửa sổ
// (nhân quả → có tâm) không phải gốc (F 19,06 tệ hơn B 17,41 đúng +1,65).
// Khác biệt cấu trúc còn lại chưa thử: vidstabtransform mặc định
// optalgo=gauss (làm mượt Gaussian), preview dùng trung bình HỘP ĐỀU
// (trapezoid). Arm G: giữ nguyên W = smoothing/fps = 1/3 s, giữ nguyên
// estimator/stride-2/MODE frame, chỉ ĐỔI KERNEL — trung bình có trọng số
// Gaussian (σ = W/4 → cửa sổ ±W/2 = ±2σ) trên cửa sổ CÓ TÂM tại khung
// hiển thị [t_d−W/2, t_d+W/2] (mẫu tới t_d+5f đã có nhờ delay 7f).
// Chỉ áp ở nhánh delay của preview.tsx; đường hiện-tại giữ nhân quả.
//
// SỬA: lib thêm STABILIZE_GAUSSIAN_SMOOTHING (mặc định false = hành vi
// B), STABILIZE_GAUSSIAN_SIGMA_RATIO = 4,
// StabilizeTrajectory.smoothedGaussianCenteredAtTime +
// averageRawWeightedOver; preview.tsx nhánh delay dùng chúng khi cờ G
// BẬT (ưu tiên G trước F). Arm G chỉ flip cờ false → true lúc chạy run
// G rồi khôi phục false; test này KHÓA ngữ nghĩa kernel Gaussian + hồi
// quy có tâm/nhân quả/stride/dung sai bước lùi.
//
// Chạy bằng esbuild bundle (mẫu đợt 245–263, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview264P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round264-p1/stabilizePreview264P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round264-p1/stabilizePreview264P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_BLUR_HALF_RES,
  STABILIZE_CENTER_SMOOTHING,
  STABILIZE_ESTIMATE_MIN_INTERVAL_MS,
  STABILIZE_ESTIMATE_MODE,
  STABILIZE_ESTIMATE_STRIDE,
  STABILIZE_GAUSSIAN_SIGMA_RATIO,
  STABILIZE_GAUSSIAN_SMOOTHING,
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
/** Quỹ đạo BƯỚC tại frame k: raw = 0 trước k, raw = 10 từ k trở đi. */
function stepTraj(jumpFrame: number, lastFrame = 30): StabilizeTrajectory {
  const t = new StabilizeTrajectory();
  t.seed(0);
  for (let f = 1; f <= lastFrame; f++) t.push(f, f === jumpFrame ? 10 : 0, 0);
  return t;
}
const W = 1 / 3; // smoothing 10 @30fps

// 1. Cờ mặc định TẮT: build mặc định = hành vi B (đối chứng); arm G chỉ
// flip tạm lúc chạy run G, khôi phục false sau đó. σ mặc định = W/4.
check("cờ mặc định: STABILIZE_GAUSSIAN_SMOOTHING = false, SIGMA_RATIO = 4", () => {
  assert.strictEqual(STABILIZE_GAUSSIAN_SMOOTHING, false);
  assert.strictEqual(STABILIZE_GAUSSIAN_SIGMA_RATIO, 4);
});

// 2. Ngữ nghĩa cốt lõi: trên quỹ đạo tuyến tính, trung bình Gaussian có
// tâm tại t_c = đúng giá trị tại t_c (trọng số đối xứng quanh tâm; sai
// số chỉ do rời rạc hoá hình thang — eps 0,05).
check("Gaussian có tâm tại frame 20 ≈ 20,0 (tuyến tính, eps 0,05)", () => {
  const t = linearTraj(30);
  const g = t.smoothedGaussianCenteredAtTime(20 / 30, W, 30);
  closeTo(g.x, 20, 0.05);
  closeTo(g.windowSeconds, W);
  assert.strictEqual(g.frames, 10); // mẫu frame 15..24 trong [t−W/2, t+W/2]
});

// 3. Bước TẠI TÂM: quỹ đạo nội suy tuyến tính nên bước tại frame 20
// là đoạn dốc [19, 20] (không phải bước nhảy tức thời) — Gaussian nặng
// trọng số đoạn dốc gần tâm hơn hộp đều nên giá trị cao hơn hộp: hộp
// đều = (1·5 + 5·10)/10 = 5,5 (hình thang chính xác từng đoạn); Gaussian
// ≈ 5,81 theo Φ. Khóa: 5,5 < Gaussian < 6,0 và Gaussian > hộp đều.
check("bước tại tâm (frame 20): 5,5 < Gaussian < 6,0, trên hộp đều = 5,5", () => {
  const t = stepTraj(20);
  const g = t.smoothedGaussianCenteredAtTime(20 / 30, W, 30);
  assert.ok(g.x > 5.5 && g.x < 6.0, `Gaussian mong trong (5,5, 6,0), nhận ${g.x}`);
  const c = t.smoothedCenteredAtTime(20 / 30, W, 30);
  closeTo(c.x, 5.5);
  assert.ok(g.x > c.x, `Gaussian (${g.x}) phải > hộp đều (${c.x})`);
});

// 4. Trọng số giảm theo khoảng cách: bước tại frame 16 (gần biên trái
// cửa sổ [15, 25]) — đoạn dốc [15, 16] trung bình 5, sau đó 10: hộp đều
// = (1·5 + 9·10)/10 = 9,5; Gaussian tập trung quanh tâm 20 nên giá trị
// GẦN 10 hơn (≈ 9,83 theo Φ). Khóa: Gaussian > 9,6 > hộp đều = 9,5.
check("bước tại frame 16: Gaussian > 9,6 > hộp đều = 9,5", () => {
  const t = stepTraj(16);
  const g = t.smoothedGaussianCenteredAtTime(20 / 30, W, 30);
  assert.ok(g.x > 9.6, `Gaussian mong > 9,6, nhận ${g.x}`);
  const c = t.smoothedCenteredAtTime(20 / 30, W, 30);
  closeTo(c.x, 9.5);
  assert.ok(g.x > c.x, `Gaussian (${g.x}) phải > hộp đều (${c.x})`);
});

// 5. Đối xứng phía phải: bước tại frame 24 (gần biên phải) — đoạn dốc
// [23, 24] trung bình 5, sau đó 10: hộp đều = (1·5 + 1·10)/10 = 1,5;
// Gaussian tập trung quanh tâm nên giá trị GẦN 0 hơn (≈ 0,65 theo Φ).
// Khóa: 0,5 < Gaussian < 1,0 < hộp đều = 1,5.
check("bước tại frame 24: 0,5 < Gaussian < 1,0 < hộp đều = 1,5", () => {
  const t = stepTraj(24);
  const g = t.smoothedGaussianCenteredAtTime(20 / 30, W, 30);
  assert.ok(g.x > 0.5 && g.x < 1.0, `Gaussian mong trong (0,5, 1,0), nhận ${g.x}`);
  const c = t.smoothedCenteredAtTime(20 / 30, W, 30);
  closeTo(c.x, 1.5);
  assert.ok(g.x < c.x, `Gaussian (${g.x}) phải < hộp đều (${c.x})`);
});

// 6. sigmaRatio không hợp lệ (0 / âm / NaN) → về mặc định 4 (cùng giá
// trị với gọi mặc định).
check("sigmaRatio 0/âm/NaN → về mặc định 4", () => {
  const t = linearTraj(30);
  const d = t.smoothedGaussianCenteredAtTime(20 / 30, W, 30);
  for (const r of [0, -2, Number.NaN]) {
    const g = t.smoothedGaussianCenteredAtTime(20 / 30, W, 30, r);
    closeTo(g.x, d.x, 1e-12);
  }
});

// 7. Cửa sổ không hợp lệ (0 / âm / NaN) → {0, 0, frames 0}.
check("W 0/âm/NaN → {0, 0, frames 0}", () => {
  const t = linearTraj(30);
  for (const w of [0, -1, Number.NaN]) {
    const g = t.smoothedGaussianCenteredAtTime(20 / 30, w, 30);
    assert.strictEqual(g.x, 0);
    assert.strictEqual(g.y, 0);
    assert.strictEqual(g.frames, 0);
  }
});

// 8. Lịch sử rỗng → {0, 0, frames 0} (không crash).
check("lịch sử rỗng → {0, 0, frames 0}", () => {
  const t = new StabilizeTrajectory();
  const g = t.smoothedGaussianCenteredAtTime(20 / 30, W, 30);
  assert.strictEqual(g.x, 0);
  assert.strictEqual(g.frames, 0);
});

// 9. Hồi quy có tâm (263): có tâm tại frame 20 = 20,0; nhân quả tại
// tNow=30 = 25,0 (trễ 5f) — arm G không chạm code hộp đều.
check("hồi quy 263: có tâm tại frame 20 = 20,0; nhân quả tại tNow=30 = 25,0", () => {
  const t = linearTraj(30);
  const c = t.smoothedCenteredAtTime(20 / 30, W, 30);
  closeTo(c.x, 20);
  assert.strictEqual(c.frames, 10);
  const q = t.smoothedTime(W, 30);
  closeTo(q.x, 25);
});

// 10. Hồi quy nhân quả: smoothedTime KHÔNG đổi — giá trị tại frame
// 20..30 vẫn = 25,0; frames = 10.
check("hồi quy: smoothedTime W=1/3 vẫn = 25,0, frames 10", () => {
  const t = linearTraj(30);
  const q = t.smoothedTime(W, 30);
  closeTo(q.x, 25);
  assert.strictEqual(q.frames, 10);
});

// 11. Hồi quy observeCorrection (263): max đơn điệu tăng; reset về 0.
check("hồi quy 263: observeCorrection max đơn điệu tăng; reset về 0", () => {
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

// 12. Hồi quy stride-2 (262): chỉ bỏ gap 1, không bỏ gap >= 2.
check("hồi quy stride-2: gap 1 → bỏ qua; gap 2/3 → KHÔNG", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 2), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 62, 10, 2), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 63, 10, 2), false);
});

// 13. Hồi quy stride-3 (262): gap 1/2 → bỏ qua; gap 3 → không.
check("hồi quy stride-3: gap 1/2 → bỏ qua; gap 3 → KHÔNG", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 61, 10, 3), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 62, 10, 3), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(60, 63, 10, 3), false);
});

// 14. Hồi quy 260: dung sai bước lùi vẫn = 4 (arm G không chạm reseed).
check("hồi quy 260: STABILIZE_RESEED_MAX_BACKSTEP_FRAMES = 4", () => {
  assert.strictEqual(STABILIZE_RESEED_MAX_BACKSTEP_FRAMES, 4);
});

// 15. Trạng thái cuối đợt giữ nguyên: MODE frame, STRIDE 2,
// MIN_INTERVAL_MS 33, BLUR_HALF_RES true, CENTER false, GAUSSIAN false.
check("trạng thái cuối: MODE=frame, STRIDE=2, MIN_INTERVAL_MS=33, BLUR_HALF_RES=true, CENTER=false, GAUSSIAN=false", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_MODE, "frame");
  assert.strictEqual(STABILIZE_ESTIMATE_STRIDE, 2);
  assert.strictEqual(STABILIZE_ESTIMATE_MIN_INTERVAL_MS, 33);
  assert.strictEqual(STABILIZE_BLUR_HALF_RES, true);
  assert.strictEqual(STABILIZE_CENTER_SMOOTHING, false);
  assert.strictEqual(STABILIZE_GAUSSIAN_SMOOTHING, false);
});
