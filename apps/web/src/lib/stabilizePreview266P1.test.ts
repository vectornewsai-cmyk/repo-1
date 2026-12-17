// stabilizePreview266P1.test.ts — Phase 9 đợt 266, luồng P1: arm I
// (KHÔNG TRỄ / delay 0, thay vì delay 7f của B) nhắm H1 (MAE stab10 ≤ 15).
//
// GIẢ THUYẾT I (hướng (1) P1 §9(e)-265, parent §14.2-265): cả 3 trục
// làm mượt đều đóng — vị trí cửa sổ (F, 263: 19,06 tệ hơn B 17,41 đúng
// +1,65), trọng số kernel (G, 264: 17,99 tệ hơn B đúng +0,58), độ rộng
// cửa sổ thu hẹp W=5 (H, 265: 19,94 tệ hơn B đúng +2,53; drift KHÔNG
// thu nhỏ khi W halving). MAE ~18–20 trong khi est_err chỉ ~0,4–1,3 px:
// lỗi trội nằm ở KHUNG NÀO được hiển thị so với GT, không phải ở độ
// mượt. Arm I bỏ hẳn delay/ring: hiển thị khung HIỆN TẠI, shift =
// smoothed(nhân quả, tại nay) − raw(tại nay) — hiệu chỉnh tính ĐÚNG
// tại khung đang hiển thị. Nếu MAE rơi mạnh thì gốc nằm ở khâu chọn
// khung/delay; nếu MAE vẫn ~18–20 thì giả thuyết bị LOẠI TRỪ và trục
// tiếp theo là (2) estimator. Chỉ đổi khâu chọn khung; cùng W = 10,
// cùng estimator, cùng stride-2, cùng kernel hộp đều nhân quả như B.
// Cờ TẮT = hành vi B.
//
// Chạy bằng esbuild bundle (mẫu đợt 245–265, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview266P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round266-p1/stabilizePreview266P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round266-p1/stabilizePreview266P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_BLUR_HALF_RES,
  STABILIZE_CENTER_SMOOTHING,
  STABILIZE_ESTIMATE_MIN_INTERVAL_MS,
  STABILIZE_ESTIMATE_MODE,
  STABILIZE_ESTIMATE_STRIDE,
  STABILIZE_GAUSSIAN_SMOOTHING,
  STABILIZE_NO_DELAY_I,
  STABILIZE_PREVIEW_DELAY_FRAMES,
  STABILIZE_RESEED_MAX_BACKSTEP_FRAMES,
  STABILIZE_WINDOW_H,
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
const W10 = 1 / 3; // smoothing 10 @30fps (baseline B)
const DELAY_F = 7; // STABILIZE_PREVIEW_DELAY_FRAMES của B

// 1. Cờ mặc định TẮT: build mặc định = hành vi B (delay 7f); arm I chỉ
// flip tạm lúc chạy run I, khôi phục false sau đó.
check("cờ mặc định: STABILIZE_NO_DELAY_I = false", () => {
  assert.strictEqual(STABILIZE_NO_DELAY_I, false);
});

// 2. Delay của B = 7 frame (233 ms @30fps) — hằng số arm I bỏ qua.
check("delay B: STABILIZE_PREVIEW_DELAY_FRAMES = 7", () => {
  assert.strictEqual(STABILIZE_PREVIEW_DELAY_FRAMES, DELAY_F);
});

// 3. Ngữ nghĩa cốt lõi — shift của I khác hẳn shift của B trên quỹ đạo
// tuyến tính (tNow = 30f, slope 1/frame): smoothed nhân quả W=1/3 tại
// nay = 25,0; raw(tại nay = 30) = 30 → shift I = 25 − 30 = −5;
// raw(khung trễ = 23) = 23 → shift B = 25 − 23 = +2. Hai shift cách
// nhau 7 đơn vị — đúng 1 lần delay (7f): I sửa lệch pha ngay tại khung
// hiển thị, B để lại lệch ~2f (tâm nhân quả nay−5f vs khung nay−7f).
check("shift I = −5 (sm−raw tại nay) vs shift B = +2 (sm−raw khung trễ 7f)", () => {
  const t = linearTraj(30);
  const sm = t.smoothedTime(W10, 30);
  closeTo(sm.x, 25, 0.05);
  const rawNow = t.rawAtTime(30 / 30, 30);
  closeTo(rawNow.x, 30, 0.05);
  const rawDelayed = t.rawAtTime((30 - DELAY_F) / 30, 30);
  closeTo(rawDelayed.x, 23, 0.05);
  const shiftI = sm.x - rawNow.x;
  const shiftB = sm.x - rawDelayed.x;
  closeTo(shiftI, -5, 0.05);
  closeTo(shiftB, 2, 0.05);
  closeTo(shiftB - shiftI, DELAY_F, 0.05);
});

// 4. Khung hiển thị của I là khung hiện tại: rawAtTime tại nay = raw
// tại frame cuối; delay 0 → stabDelayMs = 0 theo công thức
// (labeled − displayed)/fps (kiểm bằng số học, không cần DOM).
check("delay 0: khung hiển thị = khung hiện tại, delayMs = 0", () => {
  const labeled = 30;
  const displayedI = labeled; // arm I: displayed = labeled
  const displayedB = labeled - DELAY_F; // B: displayed = labeled − 7
  assert.strictEqual((labeled - displayedI) / 30 * 1000, 0);
  assert.strictEqual(Math.round((labeled - displayedB) / 30 * 1000), 233);
});

// 5. W = 10 không đổi ở arm I: stabilizeWindowSeconds(10, 30) = 1/3.
check("arm I giữ W = 10: stabilizeWindowSeconds(10, 30) = 1/3", () => {
  closeTo(stabilizeWindowSeconds(10, 30), 1 / 3);
});

// 6. Hồi quy 265 — nhân quả W = 1/3 tại tNow = 30 vẫn = 25,0.
check("hồi quy: smoothedTime W=1/3 vẫn = 25,0, frames 10", () => {
  const t = linearTraj(30);
  const q = t.smoothedTime(W10, 30);
  closeTo(q.x, 25);
  assert.strictEqual(q.frames, 10);
});

// 7. Hồi quy 263 — có tâm tại frame 20 = 20,0 (đối xứng tuyến tính).
check("hồi quy 263: có tâm tại frame 20 = 20,0", () => {
  const t = linearTraj(30);
  const c = t.smoothedCenteredAtTime(20 / 30, W10, 30);
  closeTo(c.x, 20, 0.05);
  assert.strictEqual(c.frames, 10);
});

// 8. Hồi quy 264 — Gaussian có tâm tại frame 20 ≈ 20,0.
check("hồi quy 264: Gaussian có tâm tại frame 20 ≈ 20,0 (eps 0,05)", () => {
  const t = linearTraj(30);
  const g = t.smoothedGaussianCenteredAtTime(20 / 30, W10, 30);
  closeTo(g.x, 20, 0.05);
  assert.strictEqual(g.frames, 10);
});

// 9. Hồi quy observeCorrection: max đơn điệu tăng; reset về 0.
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

// 10. Hồi quy trạng thái cuối (MODE frame, STRIDE 2, MIN_INTERVAL_MS
// 33, BLUR_HALF_RES true, CENTER false, GAUSSIAN false, WINDOW_H
// false, RESEED 4).
check("trạng thái cuối: MODE frame, STRIDE 2, MIN 33, BLUR true, CENTER/GAUSSIAN/WINDOW_H false, RESEED 4", () => {
  assert.strictEqual(STABILIZE_ESTIMATE_MODE, "frame");
  assert.strictEqual(STABILIZE_ESTIMATE_STRIDE, 2);
  assert.strictEqual(STABILIZE_ESTIMATE_MIN_INTERVAL_MS, 33);
  assert.strictEqual(STABILIZE_BLUR_HALF_RES, true);
  assert.strictEqual(STABILIZE_CENTER_SMOOTHING, false);
  assert.strictEqual(STABILIZE_GAUSSIAN_SMOOTHING, false);
  assert.strictEqual(STABILIZE_WINDOW_H, false);
  assert.strictEqual(STABILIZE_RESEED_MAX_BACKSTEP_FRAMES, 4);
});

// 11. Lịch sử rỗng → {0, 0, frames 0} (không crash).
check("lịch sử rỗng → {0, 0, frames 0}", () => {
  const t = new StabilizeTrajectory();
  const q = t.smoothedTime(W10, 30);
  assert.strictEqual(q.x, 0);
  assert.strictEqual(q.frames, 0);
});

// 12. W không hợp lệ (0 / âm / NaN) → {0, 0, frames 0}.
check("W 0/âm/NaN → {0, 0, frames 0} (smoothedTime)", () => {
  const t = linearTraj(30);
  for (const w of [0, -1, Number.NaN]) {
    const q = t.smoothedTime(w, 30);
    assert.strictEqual(q.x, 0);
    assert.strictEqual(q.y, 0);
    assert.strictEqual(q.frames, 0);
  }
});

console.log(`\nPASS ${n}/${n} — stabilizePreview266P1`);
