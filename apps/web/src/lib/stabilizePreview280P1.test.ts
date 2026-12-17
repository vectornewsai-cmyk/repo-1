// stabilizePreview280P1.test.ts — Phase 9 đợt 280, luồng P1: arm U
// (Q + CORRECTION SHRINKAGE α=0,85, trục biên độ, bàn giao (j)(q)-279).
// sm_U = raw + 0,85·(sm_Q − raw). Bench offline bench-280-u +
// GT trajectory snap 4,08 vs 4,43 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_MARTSHRINK_U,
  STABILIZE_MARTSHRINK_U_ALPHA,
  STABILIZE_MART_Q,
  STABILIZE_MARTGAUSS_R,
  STABILIZE_MARTDELAY_S,
  STABILIZE_MARTZOOM_T,
  stabilizeShrinkSmoothed,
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

check("cờ MARTSHRINK_U + MART_Q/R/S/T mặc định false, alpha 0,85", () => {
  assert.strictEqual(STABILIZE_MARTSHRINK_U, false);
  assert.strictEqual(STABILIZE_MART_Q, false);
  assert.strictEqual(STABILIZE_MARTGAUSS_R, false);
  assert.strictEqual(STABILIZE_MARTDELAY_S, false);
  assert.strictEqual(STABILIZE_MARTZOOM_T, false);
  assert.strictEqual(STABILIZE_MARTSHRINK_U_ALPHA, 0.85);
});

check("sm = raw (tĩnh) giữ nguyên — không phá static", () => {
  const r = stabilizeShrinkSmoothed({ x: 3, y: -2 }, { x: 3, y: -2 });
  close(r.x, 3); close(r.y, -2);
});

check("co correction 15%: raw(0,0) sm(10,-20) → (8,5,-17)", () => {
  const r = stabilizeShrinkSmoothed({ x: 10, y: -20 }, { x: 0, y: 0 });
  close(r.x, 8.5); close(r.y, -17);
});

check("alpha 1 = giữ nguyên; alpha tùy chỉnh", () => {
  const a = stabilizeShrinkSmoothed({ x: 10, y: 4 }, { x: 2, y: 2 }, 1);
  close(a.x, 10); close(a.y, 4);
  const b = stabilizeShrinkSmoothed({ x: 10, y: 4 }, { x: 2, y: 2 }, 0.5);
  close(b.x, 6); close(b.y, 3);
});

check("đầu vào không hợp lệ → an toàn", () => {
  const a = stabilizeShrinkSmoothed({ x: 10, y: 4 }, { x: 2, y: 2 }, Number.NaN);
  close(a.x, 10); close(a.y, 4);
  const b = stabilizeShrinkSmoothed({ x: 10, y: 4 }, { x: 2, y: 2 }, -1);
  close(b.x, 10); close(b.y, 4);
  const c = stabilizeShrinkSmoothed({ x: Number.NaN, y: 4 }, { x: 2, y: 2 });
  assert.ok(Number.isNaN(c.x)); close(c.y, 4);
});

console.log(`stabilizePreview280P1.test.ts: ${n} PASS`);
