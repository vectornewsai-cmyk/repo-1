// stabilizePreview254P1.test.ts — Phase 9 đợt 254, luồng P1: stabilize
// phase 9 (bàn giao (b)-253, parent quyết):
// (1) ĐO LẠI bal/off BLUR NỬA RES SẠCH dưới tải nhẹ: 3 run A/B/C cùng
// nhãn auto, chỉ đổi cờ — run A stride=1 + blur full (đối chứng),
// run B stride=2 + blur full, run C stride=2 + blur nửa (so B↔C
// tách lợi ích blur khỏi nhiễu tải; parent-253 đã quyết blur-half
// GIỮ làm FINAL, đợt này đo lại sạch để xác nhận).
// (2) FPS pooled → ≥1,00×: BƯỚC ƯỚC LƯỢNG (stride) — chỉ ước lượng
// thật mỗi 2 frame đã vẽ, tick bỏ qua dùng lại correction frame trước
// + bỏ push ring. Correction là trung bình trượt 0,70 s nên lấy mẫu
// mỗi 2 frame vẫn đủ dày; push() đã nhận delta giữa 2 frame ĐÃ VẼ
// bất kỳ (gap > 1 là bình thường trên VM tick thưa).
// (3) MAE pooled 3-run stab10 → ≤15: manifest đầy đủ 3 run A/B/C để
// P4 tính lại pooled-3 (headline đứng theo (b)-253).
//
// Chạy bằng esbuild bundle (mẫu đợt 245–253, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview254P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round254-p1/stabilizePreview254P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round254-p1/stabilizePreview254P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_ESTIMATE_STRIDE,
  StabilizeProfile,
  StabilizeTrajectory,
  stabilizeShouldSkipEstimate,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} — ${name}`);
}

// 1. Cờ stride mặc định = 2 (run B/C; run A đối chứng đặt 1 lúc chạy).
check("cờ mặc định: STABILIZE_ESTIMATE_STRIDE = 2", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_STRIDE, 2);
});

// 2. Quyết định bỏ qua ước lượng: ma trận gap/stride/tracked.
check("stride: stride<=1 không bao giờ bỏ (run A đối chứng)", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 11, 9, 1), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 11, 9, 0), false);
});
check("stride: chưa có frame ước lượng trước thì không bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(-1, 5, 9), false);
});
check("stride: quỹ đạo chưa vững (<3 mẫu) thì không bỏ", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 11, 2), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 11, 1), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 11, 0), false);
});
check("stride: gap 1 < stride 2 thì bỏ; gap 0 / âm / >= stride thì không", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 11, 5), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 10, 5), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 9, 5), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 12, 5), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 13, 5), false);
});
check("stride: stride 3 bỏ gap 1–2, không bỏ gap >= 3", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 11, 5, 3), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 12, 5, 3), true);
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 13, 5, 3), false);
});
check("stride: gap lớn (nhảy seek) không bỏ — ước lượng lại thật", () => {
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 80, 9), false);
  assert.strictEqual(stabilizeShouldSkipEstimate(10, 71, 9), false);
});

// 3. Profile: bộ đếm tick bỏ qua ước lượng + reset.
check("profile: addEstimateSkipped cộng dồn + reset xóa", () => {
  const p = new StabilizeProfile();
  assert.strictEqual(p.estimateSkippedTotal, 0);
  p.addEstimateSkipped();
  p.addEstimateSkipped();
  p.addEstimateSkipped();
  assert.strictEqual(p.estimateSkippedTotal, 3);
  p.reset();
  assert.strictEqual(p.estimateSkippedTotal, 0);
});

// 4. Quỹ đạo với gap 2 frame: vị trí thô vẫn đúng (push nhận delta
// giữa 2 frame ĐÃ VẼ bất kỳ — tiền lệ VM tick thưa).
check("quỹ đạo: push gap 2 frame — raw đúng + nội suy đúng", () => {
  const t = new StabilizeTrajectory();
  t.seed(0);
  t.push(2, 3, -1);
  assert.deepStrictEqual(t.raw, { x: 3, y: -1 });
  assert.strictEqual(t.framesTracked, 2);
  // Nội suy tuyến tính tại frame 1 (giữa seed 0 và mẫu 2): (1.5, -0.5).
  const at1 = t.rawAtTime(1 / 30, 30);
  assert.ok(Math.abs(at1.x - 1.5) < 1e-9, `at1.x=${at1.x}`);
  assert.ok(Math.abs(at1.y - (-0.5)) < 1e-9, `at1.y=${at1.y}`);
  t.push(4, 3, -1);
  assert.deepStrictEqual(t.raw, { x: 6, y: -2 });
});

// 5. Smoothed correction KHÔNG ĐỔI khi lấy mẫu mỗi 2 frame (chuyển
// động tuyến tính: mẫu thưa nội suy đúng đường thẳng cũ — bằng nhau
// chính xác; chuyển động tăng tốc: lệch < 0,5 px).
check("quỹ đạo: smoothedTime dày vs thưa (tuyến tính) bằng nhau chính xác", () => {
  const dense = new StabilizeTrajectory();
  const sparse = new StabilizeTrajectory();
  dense.seed(0);
  sparse.seed(0);
  for (let i = 1; i <= 20; i++) dense.push(i, 1, 0);
  for (let i = 1; i <= 10; i++) sparse.push(2 * i, 2, 0);
  const w = 10 / 30;
  const d = dense.smoothedTime(w, 30);
  const s = sparse.smoothedTime(w, 30);
  assert.ok(Math.abs(d.x - s.x) < 1e-9, `dense=${d.x} sparse=${s.x}`);
  assert.ok(Math.abs(d.y - s.y) < 1e-9, `dense.y=${d.y} sparse.y=${s.y}`);
});
check("quỹ đạo: smoothedTime dày vs thưa (tăng tốc) lệch < 0,5 px", () => {
  const dense = new StabilizeTrajectory();
  const sparse = new StabilizeTrajectory();
  dense.seed(0);
  sparse.seed(0);
  // dx tăng dần 1,2,3,... (quỹ đạo cong); thưa gộp 2 delta kề.
  for (let i = 1; i <= 20; i++) dense.push(i, i, 0);
  for (let i = 1; i <= 10; i++) sparse.push(2 * i, (2 * i - 1) + 2 * i, 0);
  const w = 10 / 30;
  const d = dense.smoothedTime(w, 30);
  const s = sparse.smoothedTime(w, 30);
  assert.ok(Math.abs(d.x - s.x) < 0.5, `dense=${d.x} sparse=${s.x}`);
});

console.log(`stabilizePreview254P1.test.ts: ${n} PASS`);
