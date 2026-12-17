// stabilizePreview281P1.test.ts — Phase 9 đợt 281, luồng P1: arm V
// (Q + SPAN SCALE 0,8, trục độ rộng cửa sổ martingale, bàn giao
// (j)(q)-280). winSec_V = 0,8·winSec. Bench offline
// bench-281-candidates: half=8 snapMean 4,06 vs Q 4,43 px720.
// Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_MARTSPAN_V,
  STABILIZE_MARTSPAN_V_SCALE,
  STABILIZE_MART_Q,
  STABILIZE_MARTGAUSS_R,
  STABILIZE_MARTDELAY_S,
  STABILIZE_MARTZOOM_T,
  STABILIZE_MARTSHRINK_U,
  stabilizeMartSpanWindow,
  StabilizeTrajectory,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}
function close(a: number, b: number, eps = 1e-12) {
  assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);
}

check("cờ MARTSPAN_V + MART_Q/R/S/T/U mặc định false, scale 0,8", () => {
  assert.strictEqual(STABILIZE_MARTSPAN_V, false);
  assert.strictEqual(STABILIZE_MART_Q, false);
  assert.strictEqual(STABILIZE_MARTGAUSS_R, false);
  assert.strictEqual(STABILIZE_MARTDELAY_S, false);
  assert.strictEqual(STABILIZE_MARTZOOM_T, false);
  assert.strictEqual(STABILIZE_MARTSHRINK_U, false);
  assert.strictEqual(STABILIZE_MARTSPAN_V_SCALE, 0.8);
});

check("scale cửa sổ: 1/3 s → 0,8/3 s; scale 1 giữ nguyên", () => {
  close(stabilizeMartSpanWindow(1 / 3), 0.8 / 3);
  close(stabilizeMartSpanWindow(0.5, 1), 0.5);
  close(stabilizeMartSpanWindow(0.5, 0.5), 0.25);
});

check("đầu vào không hợp lệ → an toàn", () => {
  close(stabilizeMartSpanWindow(0.5, Number.NaN), 0.5);
  close(stabilizeMartSpanWindow(0.5, -1), 0.5);
  close(stabilizeMartSpanWindow(0.5, 0), 0.5);
  assert.strictEqual(stabilizeMartSpanWindow(0), 0);
  assert.ok(Number.isNaN(stabilizeMartSpanWindow(Number.NaN)));
});

check("quỹ đạo tĩnh: smoothed span 0,8 = raw (không phá static)", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let f = 1; f <= 30; f++) tr.push(f, 0, 0);
  const sm = tr.smoothedMartingaleCentered(stabilizeMartSpanWindow(10 / 30), 30);
  close(sm.x, 0); close(sm.y, 0);
});

check("span ngắn bám sát hơn: bước nhảy, correction V nhỏ hơn Q", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let f = 1; f <= 30; f++) tr.push(f, f === 30 ? 10 : 0, 0);
  const q = tr.smoothedMartingaleCentered(10 / 30, 30);
  const v = tr.smoothedMartingaleCentered(stabilizeMartSpanWindow(10 / 30), 30);
  // raw = 10; smoothed ngắn gần raw hơn → correction âm nhỏ hơn về trị tuyệt đối
  assert.ok(v.x > q.x, `v=${v.x} q=${q.x}`);
  assert.ok(v.x < 10 && q.x < 10);
});

console.log(`stabilizePreview281P1.test.ts: ${n} PASS`);
