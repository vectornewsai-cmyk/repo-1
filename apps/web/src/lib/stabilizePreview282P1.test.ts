// stabilizePreview282P1.test.ts — Phase 9 đợt 282, luồng P1: arm W
// (Q + INLIER-MEAN AGGREGATION, trục gộp block estimator, bàn giao
// (q)-281). Bench offline bench-282-est: median5 0,374 → inlierMean5
// 0,320 px meanEuclid (149 cặp GT). Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_AGGMEAN_W,
  STABILIZE_MART_Q,
  STABILIZE_MARTGAUSS_R,
  STABILIZE_MARTDELAY_S,
  STABILIZE_MARTZOOM_T,
  STABILIZE_MARTSHRINK_U,
  STABILIZE_MARTSPAN_V,
  STABILIZE_SUBPX_P,
  stabilizeInlierMean,
  estimateTranslation,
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

check("cờ AGGMEAN_W + MART_Q/R/S/T/U/V + SUBPX_P mặc định false", () => {
  assert.strictEqual(STABILIZE_AGGMEAN_W, false);
  assert.strictEqual(STABILIZE_MART_Q, false);
  assert.strictEqual(STABILIZE_MARTGAUSS_R, false);
  assert.strictEqual(STABILIZE_MARTDELAY_S, false);
  assert.strictEqual(STABILIZE_MARTZOOM_T, false);
  assert.strictEqual(STABILIZE_MARTSHRINK_U, false);
  assert.strictEqual(STABILIZE_MARTSPAN_V, false);
  assert.strictEqual(STABILIZE_SUBPX_P, false);
});

check("inlier mean: loại block lệch >1px khỏi trung vị", () => {
  // mdx=1, mdy=0; block (5,5) lệch → loại; mean của 4 block còn lại
  const r = stabilizeInlierMean([0, 1, 1, 2, 5], [0, 0, 1, -1, 5], 1, 0);
  close(r.x, 1); close(r.y, 0);
  const r2 = stabilizeInlierMean([0, 1, 2, 2, 9], [1, 1, 0, 1, 9], 2, 1);
  close(r2.x, 5 / 3); close(r2.y, 2 / 3); // inlier: (1,1),(2,0),(2,1)
});

check("inlier mean mịn hơn trung vị nguyên", () => {
  const r = stabilizeInlierMean([0, 0, 1, 1, 1], [0, 0, 0, 0, 0], 1, 0);
  close(r.x, 0.6); close(r.y, 0);
});

check("đầu vào rỗng/không inlier → giữ trung vị", () => {
  const a = stabilizeInlierMean([], [], 3, -2);
  close(a.x, 3); close(a.y, -2);
  const b = stabilizeInlierMean([10, -10], [10, -10], 0, 0);
  close(b.x, 0); close(b.y, 0);
  const c = stabilizeInlierMean([1, 2], [1], 4, 5);
  close(c.x, 4); close(c.y, 5);
});

check("estimateTranslation cờ tắt: khung phẳng → (0,0) confidence 0", () => {
  const flat = new Float64Array(128 * 72).fill(128);
  const est = estimateTranslation(flat, flat, 128, 72, 12, 20, 18);
  assert.ok(est);
  close(est.dx, 0); close(est.dy, 0); close(est.confidence, 0);
});

console.log(`stabilizePreview282P1.test.ts: ${n} PASS`);
