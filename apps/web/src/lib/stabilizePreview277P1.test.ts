// stabilizePreview277P1.test.ts — Phase 9 đợt 277, luồng P1: arm R
// (MARTINGALE-GAUSSIAN trên nền Q, nhắm H1, bàn giao (q)-276).
// smoothed_R = [∫_{−W}^{0} w·raw(t+u)du + raw(t)·∫_0^W w du]
// / ∫_{−W}^{W} w du, w(u)=exp(−u²/(2σ²)), σ=W/2.
// Bench offline bench-277-r: snapMean Q 4,43 → martGauss σ5 4,17
// px720. Test khóa toán học + cờ mặc định TẮT = hành vi K.
import assert from "node:assert";
import {
  STABILIZE_MARTGAUSS_R,
  STABILIZE_MART_Q,
  StabilizeTrajectory,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}
function close(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);
}

check("cờ STABILIZE_MARTGAUSS_R + MART_Q mặc định false (hành vi K)", () => {
  assert.strictEqual(STABILIZE_MARTGAUSS_R, false);
  assert.strictEqual(STABILIZE_MART_Q, false);
});

check("quỹ đạo hằng: smoothed_R = hằng số", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 30; i++) tr.push(i, 0, 0);
  const sm = tr.smoothedMartingaleGaussian(1 / 3, 30);
  close(sm.x, 0); close(sm.y, 0);
});

check("ramp tuyến tính: smoothed_R trễ ~1,845 frame (σ=W/2, W=10f) — ít hơn Q 2,5", () => {
  // raw(t)=t px/frame. Lag liên tục = −∫_{−W}^{0} w(u)·u du /
  // ∫_{−W}^{W} w du với W=10, σ=5 → 1,80697 frame; tích phân hình
  // thang trên các mốc mẫu (averageRawWeightedOver) cho 1,84486.
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 60; i++) tr.push(i, 1, -2);
  const sm = tr.smoothedMartingaleGaussian(10 / 30, 30);
  close(sm.x, 60 - 1.84486, 1e-3);
  close(sm.y, -120 + 2 * 1.84486, 2e-3);
});

check("so với Q cùng W trên ramp: R gần raw(t) hơn Q đúng ~0,655 px", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 60; i++) tr.push(i, 1, 0);
  const r = tr.smoothedMartingaleGaussian(10 / 30, 30);
  const q = tr.smoothedMartingaleCentered(10 / 30, 30);
  close(r.x - q.x, 2.5 - 1.84486, 1e-3);
});

check("bước nhảy tại t: R giữ > nửa vị trí mới (trọng số tâm cao)", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 30; i++) tr.push(i, 0, 0);
  tr.push(31, 10, 0);
  const sm = tr.smoothedMartingaleGaussian(10 / 30, 30);
  assert.ok(sm.x > 5 && sm.x < 6.5, `sm.x=${sm.x}`);
});

check("W<=0 / rỗng → 0 như smoothedTime", () => {
  const tr = new StabilizeTrajectory();
  assert.deepStrictEqual(tr.smoothedMartingaleGaussian(1 / 3, 30),
    { x: 0, y: 0, frames: 0, windowSeconds: 1 / 3 });
  tr.seed(0); tr.push(1, 3, 4);
  const sm = tr.smoothedMartingaleGaussian(0, 30);
  close(sm.x, 0); close(sm.y, 0); assert.strictEqual(sm.frames, 0);
});

console.log(`stabilizePreview277P1.test.ts: ${n} PASS`);
