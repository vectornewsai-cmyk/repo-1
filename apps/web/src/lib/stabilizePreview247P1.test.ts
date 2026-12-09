// stabilizePreview247P1.test.ts — Phase 9 đợt 247, luồng P1: stabilize
// parity phase 3 — smoothing theo CỬA SỔ THỜI GIAN (thay cửa sổ W mẫu
// ĐÃ VẼ): StabilizeTrajectory.correctionTime(windowSeconds, fps) nội
// suy quỹ đạo thô về lưới thời gian liên tục rồi trung bình trên
// [t−W, t] (tích phân chính xác từng đoạn); stabilizeWindowSeconds
// ánh xạ smoothing → giây (W = smoothing/fps).
//
// Chạy bằng esbuild bundle (mẫu đợt 245/246, chạy từ gốc repo; bundle ra
// scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview247P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round247-p1/stabilizePreview247P1.test.cjs \
//     && node /tmp/round247-p1/stabilizePreview247P1.test.cjs
//
// Test này khóa (mọi kỳ vọng tính tay chính xác, xem từng case):
//  1. Vận tốc không đổi: correctionTime = −v·W/2 chính xác (W=1,0s → −15;
//     W=0,5s → −7,5 với v=30px/s).
//  2. Mẫu THƯA như VM (cách nhau 8 frame @30fps): nội suy tuyến tính
//     cho correction chính xác (−5, −2,5 ở W=1/3s) — trung bình mẫu
//     trong cửa sổ chỉ có 1–2 mẫu sẽ cho ≈ 0 (sai), xem §4 LIMITS.
//  3. Tĩnh / seed-only / cửa sổ tràn trước seed: correction 0 / −4,8.
//  4. Random-walk 3 đoạn: correction = −29/12 chính xác.
//  5. Mẫu dày 30fps: correctionTime −5,0 vs correction() cũ −4,5 —
//     lệch đúng nửa bước mẫu (trung bình mẫu lệch tâm), hành vi cũ
//     KHÔNG đổi (hồi quy).
//  6. stabilizeWindowSeconds: 6→0,2 / 10→1/3 / 15→0,5 / 21→0,7
//     (@30fps), 10@60fps→1/6, clamp [1,60], mặc định 10 khi undefined.
import assert from "node:assert";
import {
  StabilizeTrajectory,
  stabilizeWindowSeconds,
} from "./stabilizePreview.ts";

let n = 0;
function check(name: string, fn: () => void): void {
  n++;
  fn();
  console.log(`PASS ${n}. ${name}`);
}
function approx(a: number, b: number, eps = 1e-9): void {
  assert.ok(Math.abs(a - b) <= eps, `kỳ vọng ${b}, nhận ${a} (chênh ${Math.abs(a - b)})`);
}

/** Quỹ đạo vận tốc không đổi v px/s: seed frame 0 rồi push mỗi 30 frame. */
function constantVelocity(v: number): StabilizeTrajectory {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  tr.push(30, v, 0);
  tr.push(60, v, 0);
  return tr;
}

check("vận tốc không đổi v=30px/s: W=1,0s → correction −15 chính xác", () => {
  const tr = constantVelocity(30);
  const c = tr.correctionTime(1.0, 30);
  approx(c.x, -15);
  approx(c.y, 0);
  assert.strictEqual(c.windowSeconds, 1.0);
});

check("vận tốc không đổi v=30px/s: W=0,5s → correction −7,5 chính xác", () => {
  const tr = constantVelocity(30);
  const c = tr.correctionTime(0.5, 30);
  approx(c.x, -7.5);
});

check("mẫu thưa 8 frame (như VM): W=1/3s → correction (−5, −2,5) chính xác", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  tr.push(8, 8, 4);
  tr.push(16, 8, 4);
  tr.push(24, 8, 4);
  const c = tr.correctionTime(1 / 3, 30);
  approx(c.x, -5);
  approx(c.y, -2.5);
  assert.strictEqual(c.frames, 2); // mẫu f=16, f=24 trong [0,4667, 0,8]
  assert.strictEqual(c.windowSeconds, 1 / 3);
});

check("tĩnh: push (0,0) mọi frame → correction 0 mọi W", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  tr.push(8, 0, 0);
  tr.push(16, 0, 0);
  tr.push(24, 0, 0);
  for (const w of [0.2, 1 / 3, 0.5, 0.7]) {
    const c = tr.correctionTime(w, 30);
    approx(c.x, 0);
    approx(c.y, 0);
  }
});

check("seed-only: correction 0, frames 1 (chỉ seed trong cửa sổ)", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(60);
  const c = tr.correctionTime(1 / 3, 30);
  approx(c.x, 0);
  approx(c.y, 0);
  assert.strictEqual(c.frames, 1);
});

check("cửa sổ tràn trước seed: seed f=30, push f=36 dx=6, W=0,5s → −4,8", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(30);
  tr.push(36, 6, 0);
  const c = tr.correctionTime(0.5, 30);
  approx(c.x, -4.8);
});

check("random-walk 3 đoạn: W=0,5s → correction −29/12, frames 2", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  tr.push(10, 5, 0);
  tr.push(20, -3, 0);
  tr.push(30, 4, 0);
  const c = tr.correctionTime(0.5, 30);
  approx(c.x, -29 / 12);
  assert.strictEqual(c.frames, 2);
});

check("mẫu dày 30fps: correctionTime −5,0; correction() cũ −4,5 (lệch nửa bước mẫu)", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  for (let f = 1; f <= 60; f++) tr.push(f, 1, 0);
  const ct = tr.correctionTime(10 / 30, 30);
  approx(ct.x, -5);
  const cs = tr.correction(10);
  approx(cs.x, -4.5);
});

check("stabilizeWindowSeconds: 6→0,2 / 10→1/3 / 15→0,5 / 21→0,7 @30fps", () => {
  approx(stabilizeWindowSeconds(6, 30), 0.2);
  approx(stabilizeWindowSeconds(10, 30), 1 / 3);
  approx(stabilizeWindowSeconds(15, 30), 0.5);
  approx(stabilizeWindowSeconds(21, 30), 0.7);
});

check("stabilizeWindowSeconds: 10@60fps→1/6, clamp [1,60], mặc định 10", () => {
  approx(stabilizeWindowSeconds(10, 60), 1 / 6);
  approx(stabilizeWindowSeconds(100, 30), 2); // clamp 60/30
  approx(stabilizeWindowSeconds(0, 30), 1 / 30); // clamp 1/30
  approx(stabilizeWindowSeconds(undefined, 30), 1 / 3);
  approx(stabilizeWindowSeconds(null, 30), 1 / 3);
});

check("correctionTime: lịch sử rỗng / W ≤ 0 → correction 0", () => {
  const tr = new StabilizeTrajectory();
  const c0 = tr.correctionTime(0.5, 30);
  approx(c0.x, 0);
  assert.strictEqual(c0.frames, 0);
  tr.seed(0);
  tr.push(30, 10, 0);
  approx(tr.correctionTime(0, 30).x, 0);
  approx(tr.correctionTime(-1, 30).x, 0);
});

check("fix-zoom: maxCorrection = max |correction| tới nay, đơn điệu tăng", () => {
  const tr = constantVelocity(30);
  const c1 = tr.correctionTime(1.0, 30);
  approx(c1.x, -15);
  approx(c1.maxCorrX, 15);
  approx(c1.maxCorrY, 0);
  assert.deepStrictEqual(tr.maxCorrection, { x: 15, y: 0 });
  const c2 = tr.correctionTime(0.5, 30);
  approx(c2.x, -7.5);
  approx(c2.maxCorrX, 15); // không giảm khi correction sau nhỏ hơn
});

check("fix-zoom: maxCorrection theo từng trục + reset/seed đưa về 0", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  tr.push(8, 8, 4);
  tr.push(16, 8, 4);
  tr.push(24, 8, 4);
  const c = tr.correctionTime(1 / 3, 30);
  approx(c.maxCorrX, 5);
  approx(c.maxCorrY, 2.5);
  tr.reset();
  assert.deepStrictEqual(tr.maxCorrection, { x: 0, y: 0 });
  tr.seed(5);
  assert.deepStrictEqual(tr.maxCorrection, { x: 0, y: 0 });
  tr.push(13, 3, 0);
  const c2 = tr.correctionTime(1 / 3, 30);
  approx(c2.maxCorrX, Math.abs(c2.x));
});

check("fix-zoom: tĩnh → maxCorrection 0 (zoom theo-frame, không phá MAE tĩnh)", () => {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  tr.push(8, 0, 0);
  tr.push(16, 0, 0);
  const c = tr.correctionTime(1 / 3, 30);
  approx(c.maxCorrX, 0);
  approx(c.maxCorrY, 0);
});

console.log(`KẾT QUẢ 247P1: ${n}/${n} PASS`);
