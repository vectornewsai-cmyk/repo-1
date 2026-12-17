// stabilizePreview276P1.test.ts — Phase 9 đợt 276, luồng P1: arm Q
// (MARTINGALE-CENTERED, nhắm H1, bàn giao (q)-275).
// smoothed_Q = [∫_{t−W}^{t} raw + W·raw(t)] / (2W): trung bình có tâm
// span 2W, nửa tương lai dự đoán hằng số raw(t) (martingale).
// Bench offline bench-276-q: residual snapshot causalBox10 10,18 →
// martHalf10 4,43 px720 (oracle centered 2,43). Test khóa toán học +
// cờ mặc định TẮT = hành vi K.
import assert from "node:assert";
import {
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

check("cờ STABILIZE_MART_Q mặc định false (hành vi K)", () => {
  assert.strictEqual(STABILIZE_MART_Q, false);
});

check("quỹ đạo hằng: smoothed_Q = hằng số", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 30; i++) tr.push(i, 0, 0);
  const sm = tr.smoothedMartingaleCentered(1 / 3, 30);
  close(sm.x, 0); close(sm.y, 0);
});

check("ramp tuyến tính: smoothed_Q trễ đúng W/2 so với raw(t) (tâm span 2W)", () => {
  // raw(t) = t (1 px/frame @30fps → push dx=1). ∫_{t-W}^{t} raw du với
  // W=10 frame: trung bình đoạn = raw(t)-5; smoothed_Q = ((raw-5)*W
  // + W*raw)/(2W) = raw - 2.5.
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 60; i++) tr.push(i, 1, -2);
  const sm = tr.smoothedMartingaleCentered(10 / 30, 30);
  close(sm.x, 60 - 2.5, 1e-6);
  close(sm.y, -120 + 5, 1e-6);
});

check("so với causal smoothedTime cùng W: Q gần raw(t) hơn trên ramp", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 60; i++) tr.push(i, 1, 0);
  const q = tr.smoothedMartingaleCentered(10 / 30, 30);
  const c = tr.smoothedTime(10 / 30, 30);
  // causal: raw-5; Q: raw-2.5 → Q dẫn causal đúng 2.5 px.
  close(q.x - c.x, 2.5, 1e-6);
});

check("bước nhảy tại t: nửa tương lai giữ nguyên vị trí mới (không kéo về quá khứ hết)", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 30; i++) tr.push(i, 0, 0);
  tr.push(31, 10, 0); // raw nhảy 0 → 10 tại frame cuối
  const sm = tr.smoothedMartingaleCentered(10 / 30, 30);
  // ∫ quá khứ ≈ tam giác nhỏ (nội suy 30→31) + W*10, chia 2W → ~5.x
  assert.ok(sm.x > 5 && sm.x < 5.6, `sm.x=${sm.x}`);
});

check("W<=0 / rỗng → 0 như smoothedTime", () => {
  const tr = new StabilizeTrajectory();
  assert.deepStrictEqual(tr.smoothedMartingaleCentered(1 / 3, 30),
    { x: 0, y: 0, frames: 0, windowSeconds: 1 / 3 });
  tr.seed(0); tr.push(1, 3, 4);
  const sm = tr.smoothedMartingaleCentered(0, 30);
  close(sm.x, 0); close(sm.y, 0); assert.strictEqual(sm.frames, 0);
});

console.log(`stabilizePreview276P1.test.ts: ${n} PASS`);
