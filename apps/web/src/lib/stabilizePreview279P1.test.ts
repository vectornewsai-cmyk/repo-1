// stabilizePreview279P1.test.ts — Phase 9 đợt 279, luồng P1: arm T
// (Q + ZOOM GAIN, trục zoom/crop, bàn giao (j)(q)-278).
// zoom_T = 1 + 1,5·(zoom_Q − 1), kẹp trần 1,15; shift giữ nguyên.
// Bench offline bench-279-t: snapshot Q-276 zoom thêm ×1,010–1,015
// đưa stab10 MAE 15,62 → 14,49/14,03. Test khóa toán học + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_MARTZOOM_T,
  STABILIZE_MARTZOOM_T_GAIN,
  STABILIZE_MART_Q,
  STABILIZE_MARTGAUSS_R,
  STABILIZE_MARTDELAY_S,
  STABILIZE_ZOOM_MAX,
  stabilizeZoomAmplify,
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

check("cờ MARTZOOM_T + MART_Q + MARTGAUSS_R + MARTDELAY_S mặc định false, gain 1,5", () => {
  assert.strictEqual(STABILIZE_MARTZOOM_T, false);
  assert.strictEqual(STABILIZE_MART_Q, false);
  assert.strictEqual(STABILIZE_MARTGAUSS_R, false);
  assert.strictEqual(STABILIZE_MARTDELAY_S, false);
  assert.strictEqual(STABILIZE_MARTZOOM_T_GAIN, 1.5);
});

check("zoom 1 (tĩnh) giữ 1 — không phá static", () => {
  close(stabilizeZoomAmplify(1), 1);
});

check("zoom Q mean 1,0261 → 1,03915 (thêm ≈×1,0127)", () => {
  close(stabilizeZoomAmplify(1.0261), 1.03915);
});

check("gain 1 = giữ nguyên; gain tùy chỉnh", () => {
  close(stabilizeZoomAmplify(1.04, 1), 1.04);
  close(stabilizeZoomAmplify(1.02, 2), 1.04);
});

check("kẹp trần STABILIZE_ZOOM_MAX", () => {
  close(stabilizeZoomAmplify(1.15), STABILIZE_ZOOM_MAX);
  close(stabilizeZoomAmplify(2), STABILIZE_ZOOM_MAX);
});

check("đầu vào không hợp lệ → an toàn", () => {
  close(stabilizeZoomAmplify(Number.NaN), 1);
  close(stabilizeZoomAmplify(0.5), 1);
  close(stabilizeZoomAmplify(1.04, Number.NaN), 1.04);
  close(stabilizeZoomAmplify(1.04, -1), 1.04);
});

console.log(`stabilizePreview279P1.test.ts: ${n} PASS`);
