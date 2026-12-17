// stabilizePreview265P1.test.ts — Phase 9 đợt 265, luồng P1: arm H
// (cửa sổ làm mượt W = 5, thay vì W = 10) nhắm H1 (MAE stab10 ≤ 15).
//
// GIẢ THUYẾT H (xem LIMITS 265 §2): cả 2 trục đã thử đều đóng — vị trí
// cửa sổ (F, 263: 19,06 tệ hơn B 17,41 đúng +1,65) và trọng số kernel
// (G, 264: 17,99 tệ hơn B đúng +0,58). Mọi arm A–G đều giữ W = 10
// (W = smoothing/fps = 1/3 s). Trục còn lại chưa thử là ĐỘ RỘNG W.
// Bằng chứng: est_err chỉ ~0,4–1,2 px (nhiễu ước lượng nhỏ hơn MAE ~18
// hơn 1 bậc) trong khi drift quỹ đạo lớn (mean 3–17 px, max 20–26 px
// — exp-traj §5.3-264): lỗi chi phối là TRỄ PHA của trung bình nhân
// quả (lag trung bình W/2 = 5f), không phải nhiễu. Arm H: W 10 → 5
// (1/6 s ≈ 0,167 s) — giảm lag một nửa (5f → 2,5f), vẫn trung bình
// ~5 frame quỹ đạo; ngân sách nhiễu còn dư lớn nên mất mát do ít mẫu
// được kỳ vọng nhỏ hơn lợi do bớt lag. Chỉ áp ở nhánh delay của
// preview.tsx (khung hiển thị — nơi probe đo MAE); đường hiện-tại giữ
// W = stabSmoothing như B. Cờ TẮT = hành vi B.
//
// Chạy bằng esbuild bundle (mẫu đợt 245–264, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview265P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round265-p1/stabilizePreview265P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round265-p1/stabilizePreview265P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_BLUR_HALF_RES,
  STABILIZE_CENTER_SMOOTHING,
  STABILIZE_ESTIMATE_MIN_INTERVAL_MS,
  STABILIZE_ESTIMATE_MODE,
  STABILIZE_ESTIMATE_STRIDE,
  STABILIZE_GAUSSIAN_SMOOTHING,
  STABILIZE_RESEED_MAX_BACKSTEP_FRAMES,
  STABILIZE_WINDOW_H,
  STABILIZE_WINDOW_H_SMOOTHING,
  StabilizeTrajectory,
  stabilizeWindowSeconds,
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
const W10 = 1 / 3; // smoothing 10 @30fps (baseline B)
const W5 = 1 / 6; // smoothing 5 @30fps (arm H)

// 1. Cờ mặc định TẮT: build mặc định = hành vi B (W = 10); arm H chỉ
// flip tạm lúc chạy run H, khôi phục false sau đó. Giá trị W_H = 5.
check("cờ mặc định: STABILIZE_WINDOW_H = false, WINDOW_H_SMOOTHING = 5", () => {
  assert.strictEqual(STABILIZE_WINDOW_H, false);
  assert.strictEqual(STABILIZE_WINDOW_H_SMOOTHING, 5);
});

// 2. Ánh xạ smoothing → giây: 5 @30fps = 1/6 s; 10 @30fps = 1/3 s.
check("stabilizeWindowSeconds(5, 30) = 1/6; (10, 30) = 1/3", () => {
  closeTo(stabilizeWindowSeconds(5, 30), 1 / 6);
  closeTo(stabilizeWindowSeconds(10, 30), 1 / 3);
  closeTo(stabilizeWindowSeconds(5, 30), stabilizeWindowSeconds(10, 30) / 2);
});

// 3. Ngữ nghĩa cốt lõi — lag giảm một nửa: trên quỹ đạo tuyến tính,
// smoothedTime tại tNow = 30f: W = 1/3 → 25,0 (lag 5f); W = 1/6 →
// 27,5 (lag 2,5f). Trung bình trên [tNow−W, tNow] = giá trị tại
// tNow−W/2 (tuyến tính, hình thang chính xác — eps 0,05).
check("lag giảm một nửa: smoothedTime W=1/6 = 27,5 (lag 2,5f) vs W=1/3 = 25,0 (lag 5f)", () => {
  const t = linearTraj(30);
  const h = t.smoothedTime(W5, 30);
  closeTo(h.x, 27.5, 0.05);
  closeTo(h.windowSeconds, W5);
  assert.ok(h.frames >= 5 && h.frames <= 6, `frames W=1/6 mong 5–6, nhận ${h.frames}`);
  const b = t.smoothedTime(W10, 30);
  closeTo(b.x, 25, 0.05);
  assert.strictEqual(b.frames, 10);
  assert.ok(h.x > b.x, `W hẹp phải gần tNow hơn: ${h.x} > ${b.x}`);
});

// 4. Cửa sổ có tâm không đổi giá trị tại tâm trên quỹ đạo tuyến tính:
// centered tại frame 20 = 20,0 với cả W = 1/6 lẫn W = 1/3 (đối xứng).
check("có tâm tại frame 20 = 20,0 với cả W=1/6 và W=1/3", () => {
  const t = linearTraj(30);
  const h = t.smoothedCenteredAtTime(20 / 30, W5, 30);
  closeTo(h.x, 20, 0.05);
  closeTo(h.windowSeconds, W5);
  assert.strictEqual(h.frames, 5);
  const b = t.smoothedCenteredAtTime(20 / 30, W10, 30);
  closeTo(b.x, 20, 0.05);
  assert.strictEqual(b.frames, 10);
});

// 5. Đáp ứng bước NHANH HƠN với W hẹp: bước tại frame 20, có tâm
// tại 20 — W = 1/6: (∫[19,20] 5 + ∫[20,22,5] 25)/5 = 6,0; W = 1/3:
// (5 + 50)/10 = 5,5. W hẹp theo kịp bước hơn (6,0 > 5,5).
check("bước tại tâm (frame 20): W=1/6 → 6,0 > W=1/3 → 5,5", () => {
  const t = stepTraj(20);
  const h = t.smoothedCenteredAtTime(20 / 30, W5, 30);
  closeTo(h.x, 6.0, 0.05);
  const b = t.smoothedCenteredAtTime(20 / 30, W10, 30);
  closeTo(b.x, 5.5, 0.05);
  assert.ok(h.x > b.x, `W hẹp phải đáp ứng bước nhanh hơn: ${h.x} > ${b.x}`);
});

// 6. Cửa sổ không hợp lệ (0 / âm / NaN) → {0, 0, frames 0}.
check("W 0/âm/NaN → {0, 0, frames 0} (smoothedTime)", () => {
  const t = linearTraj(30);
  for (const w of [0, -1, Number.NaN]) {
    const q = t.smoothedTime(w, 30);
    assert.strictEqual(q.x, 0);
    assert.strictEqual(q.y, 0);
    assert.strictEqual(q.frames, 0);
  }
});

// 7. Lịch sử rỗng → {0, 0, frames 0} (không crash).
check("lịch sử rỗng → {0, 0, frames 0}", () => {
  const t = new StabilizeTrajectory();
  const q = t.smoothedTime(W5, 30);
  assert.strictEqual(q.x, 0);
  assert.strictEqual(q.frames, 0);
});

// 8. Hồi quy 264 — Gaussian không đổi: có tâm tại frame 20 ≈ 20,0.
check("hồi quy 264: Gaussian có tâm tại frame 20 ≈ 20,0 (eps 0,05)", () => {
  const t = linearTraj(30);
  const g = t.smoothedGaussianCenteredAtTime(20 / 30, W10, 30);
  closeTo(g.x, 20, 0.05);
  closeTo(g.windowSeconds, W10);
  assert.strictEqual(g.frames, 10);
});

// 9. Hồi quy 263/264 — nhân quả W = 1/3 tại tNow = 30 vẫn = 25,0.
check("hồi quy: smoothedTime W=1/3 vẫn = 25,0, frames 10", () => {
  const t = linearTraj(30);
  const q = t.smoothedTime(W10, 30);
  closeTo(q.x, 25);
  assert.strictEqual(q.frames, 10);
});

// 10. Hồi quy observeCorrection: max đơn điệu tăng; reset về 0.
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
  assert.strictEqual(t.framesTracked, 0);
});

// 11. Hồi quy trạng thái cuối (MODE frame, STRIDE 2, MIN_INTERVAL_MS
// 33, BLUR_HALF_RES true, CENTER false, GAUSSIAN false, RESEED 4).
check("trạng thái cuối: MODE frame, STRIDE 2, MIN 33, BLUR true, CENTER/GAUSSIAN false, RESEED 4", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_MODE, "frame");
  assert.strictEqual(STABILIZE_ESTIMATE_STRIDE, 2);
  assert.strictEqual(STABILIZE_ESTIMATE_MIN_INTERVAL_MS, 33);
  assert.strictEqual(STABILIZE_BLUR_HALF_RES, true);
  assert.strictEqual(STABILIZE_CENTER_SMOOTHING, false);
  assert.strictEqual(STABILIZE_GAUSSIAN_SMOOTHING, false);
  assert.strictEqual(STABILIZE_RESEED_MAX_BACKSTEP_FRAMES, 4);
});

// 12. W_H clamp: stabilizeWindowSeconds(5) không bị clamp [1, 60]
// làm sai (5 nằm trong [1, 60]); smoothing 0 → về mặc định 10.
check("W_H = 5 nằm trong clamp [1, 60]; smoothing null → mặc định 10", () => {
  closeTo(stabilizeWindowSeconds(5, 30), 1 / 6);
  closeTo(stabilizeWindowSeconds(null, 30), 1 / 3);
  closeTo(stabilizeWindowSeconds(undefined, 30), 1 / 3);
});

console.log(`\nPASS ${n}/${n} — stabilizePreview265P1`);
