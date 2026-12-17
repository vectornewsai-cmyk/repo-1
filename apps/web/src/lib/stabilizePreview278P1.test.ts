// stabilizePreview278P1.test.ts — Phase 9 đợt 278, luồng P1: arm S
// (MARTINGALE-DELAY tương lai thật, trục timing, bàn giao (j)(q)-277).
// smoothed_S(t_d) = [∫_{t_d−W}^{min(t_d+W,tNow)} raw
// + max(0,t_d+W−tNow)·raw(tNow)] / (2W), delay hiển thị 7f.
// Bench offline bench-278-s: mean20–140 Q 3,97 → S d=7 2,25 px720.
// Test khóa toán học + cờ mặc định TẮT = hành vi K.
import assert from "node:assert";
import {
  STABILIZE_MARTDELAY_S,
  STABILIZE_MART_Q,
  STABILIZE_MARTGAUSS_R,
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

check("cờ STABILIZE_MARTDELAY_S + MART_Q + MARTGAUSS_R mặc định false", () => {
  assert.strictEqual(STABILIZE_MARTDELAY_S, false);
  assert.strictEqual(STABILIZE_MART_Q, false);
  assert.strictEqual(STABILIZE_MARTGAUSS_R, false);
});

check("quỹ đạo hằng: smoothed_S = hằng số", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 60; i++) tr.push(i, 0, 0);
  const sm = tr.smoothedMartingaleDelayedAtTime(53 / 30, 10 / 30, 30);
  close(sm.x, 0); close(sm.y, 0);
});

check("ramp delay 7f: smoothed_S = 52,775 (trễ 0,225 frame so t_d=53)", () => {
  // raw(t)=t; cửa [43,63]: thật 43..60 (avg 51,5 × 17) + dự đoán
  // 3 frame × raw(60)=180 → (875,5+180)/20 = 52,775.
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 60; i++) tr.push(i, 1, -2);
  const sm = tr.smoothedMartingaleDelayedAtTime(53 / 30, 10 / 30, 30);
  close(sm.x, 52.775, 1e-9);
  close(sm.y, -105.55, 1e-9);
});

check("delay=0 (t_d=tNow) trùng đúng Q martingale-centered", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 60; i++) tr.push(i, i % 7 - 3, i % 5 - 2);
  const s = tr.smoothedMartingaleDelayedAtTime(60 / 30, 10 / 30, 30);
  const q = tr.smoothedMartingaleCentered(10 / 30, 30);
  close(s.x, q.x); close(s.y, q.y);
});

check("t_d+W<=tNow: hộp có tâm đầy đủ (ramp avg cửa = tâm)", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let i = 1; i <= 60; i++) tr.push(i, 1, 0);
  const sm = tr.smoothedMartingaleDelayedAtTime(40 / 30, 10 / 30, 30);
  close(sm.x, 40, 1e-9);
});

check("W<=0 / rỗng → 0 như smoothedTime", () => {
  const tr = new StabilizeTrajectory();
  assert.deepStrictEqual(tr.smoothedMartingaleDelayedAtTime(1, 1 / 3, 30),
    { x: 0, y: 0, frames: 0, windowSeconds: 1 / 3 });
  tr.seed(0); tr.push(1, 3, 4);
  const sm = tr.smoothedMartingaleDelayedAtTime(0, 0, 30);
  close(sm.x, 0); close(sm.y, 0); assert.strictEqual(sm.frames, 0);
});

console.log(`stabilizePreview278P1.test.ts: ${n} PASS`);
