// stabilizePreview245P1.test.ts — Phase 9 đợt 245, luồng P1: stabilize
// preview THẬT (ước lượng chuyển động + làm mượt quỹ đạo + dịch ngược),
// thay cho zoom-only (đợt 60–244).
//
// Chạy bằng esbuild bundle (mẫu P8 đợt 59, chạy từ gốc repo; bundle ra
// scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview245P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round245-p1/stabilizePreview245P1.test.cjs \
//     && node /tmp/round245-p1/stabilizePreview245P1.test.cjs
//
// Test này khóa (logic THUẦN trong apps/web/src/lib/stabilizePreview.ts):
//  1. estimateTranslation khôi phục đúng vector dịch trên luma tổng hợp
//     (dịch nguyên px, nhiều hướng) trong ±1px, confidence cao.
//  2. Không dịch → (0,0); luma phẳng (không texture) → confidence thấp
//     (không đoán bừa trên khung phẳng).
//  3. StabilizeTrajectory: correction = smoothed − raw; vị trí đã hiệu
//     chỉnh (= raw − correction) bằng đúng trung bình trượt; trên rung
//     random-walk, độ lệch chuẩn của quỹ đạo đã hiệu chỉnh NHỎ HƠN quỹ
//     đạo thô (triệt rung thật, không phải zoom tĩnh).
//  4. push() không kề → false (caller phải reset); seed() đặt frame đầu.
//  5. stabilizeZoomForShift: đủ zoom che viền, kẹp trần 1.15 + cờ clamped.
//  6. stabilizeSmoothingWindow: clamp [1, 60], mặc định 10.
import assert from "node:assert";
import {
  STABILIZE_ESTIMATE_W,
  STABILIZE_ESTIMATE_H,
  estimateTranslation,
  luma709FromRgba,
  StabilizeTrajectory,
  stabilizeZoomForShift,
  stabilizeSmoothingWindow,
  stabilizeShiftScale,
} from "./stabilizePreview.ts";

const W = STABILIZE_ESTIMATE_W;
const H = STABILIZE_ESTIMATE_H;

/** Luma tổng hợp có texture: gradient + chấm ngẫu nhiên (seed cố định). */
function synthLuma(seed: number): Float64Array {
  const out = new Float64Array(W * H);
  let s = seed;
  const rnd = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  const dots: Array<{ x: number; y: number; v: number }> = [];
  for (let i = 0; i < 120; i++) {
    dots.push({ x: Math.floor(rnd() * W), y: Math.floor(rnd() * H), v: 40 + rnd() * 180 });
  }
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let v = 60 + (x / W) * 90 + (y / H) * 40;
      for (const d of dots) {
        const dd = (x - d.x) ** 2 + (y - d.y) ** 2;
        if (dd < 9) v += (d.v - v) * 0.7;
      }
      out[y * W + x] = v;
    }
  }
  return out;
}

/** Dịch luma theo (dx, dy): curr[y][x] = prev[y-dy][x-dx] (kẹp biên). */
function shiftLuma(src: Float64Array, dx: number, dy: number): Float64Array {
  const out = new Float64Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const sx = Math.min(W - 1, Math.max(0, x - dx));
      const sy = Math.min(H - 1, Math.max(0, y - dy));
      out[y * W + x] = src[sy * W + sx];
    }
  }
  return out;
}

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} - ${name}`);
}

// 1. Khôi phục vector dịch (nhiều hướng, trong ±12px).
for (const [dx, dy] of [[5, 0], [-7, 3], [0, -9], [11, 8], [-12, -12], [3, 12]] as const) {
  check(`estimateTranslation khôi phục dịch (${dx},${dy})`, () => {
    const prev = synthLuma(42);
    const curr = shiftLuma(prev, dx, dy);
    const est = estimateTranslation(prev, curr, W, H);
    assert.ok(est, "phải ước lượng được");
    assert.ok(Math.abs(est.dx - dx) <= 1, `dx ${est.dx} ≠ ${dx}`);
    assert.ok(Math.abs(est.dy - dy) <= 1, `dy ${est.dy} ≠ ${dy}`);
    assert.ok(est.confidence >= 0.5, `confidence ${est.confidence} < 0.5`);
    // Đợt 252 P1 — lưới bàn cờ 10 → 5 block (xem test 252 + bench offline).
    assert.ok(est.blocksUsed >= 5, `blocksUsed ${est.blocksUsed} < 5`);
  });
}

// 2a. Không dịch → (0,0).
check("estimateTranslation không dịch → (0,0)", () => {
  const prev = synthLuma(7);
  const est = estimateTranslation(prev, prev, W, H);
  assert.ok(est);
  assert.equal(est.dx, 0);
  assert.equal(est.dy, 0);
  assert.ok(est.confidence >= 0.8);
});

// 2b. Luma phẳng → (0,0) + confidence 0 (không đoán bừa).
check("estimateTranslation khung phẳng → (0,0) + confidence 0", () => {
  const flat = new Float64Array(W * H).fill(128);
  const est = estimateTranslation(flat, flat, W, H);
  assert.ok(est);
  assert.equal(est.dx, 0);
  assert.equal(est.dy, 0);
  assert.equal(est.confidence, 0);
  assert.ok(est.meanBestSad < 0.001, `SAD phẳng phải ~0, được ${est.meanBestSad}`);
});

// 2c. Đầu vào không hợp lệ → null.
check("estimateTranslation đầu vào sai → null", () => {
  assert.equal(estimateTranslation(new Float64Array(10), new Float64Array(10), 5, 2), null);
  assert.equal(estimateTranslation(new Float64Array(W * H), new Float64Array(W * H), 20, 10), null);
});

// 3. Trajectory: correction = smoothed − raw; triệt rung random-walk.
check("StabilizeTrajectory triệt rung random-walk", () => {
  const traj = new StabilizeTrajectory();
  traj.seed(0);
  // Random-walk có seed cố định, bước ±3px.
  let s = 1234;
  const rnd = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  const raws: number[] = [0];
  const corrected: number[] = [0];
  for (let k = 1; k <= 60; k++) {
    const dx = Math.round((rnd() - 0.5) * 6);
    const dy = Math.round((rnd() - 0.5) * 6);
    assert.ok(traj.push(k, dx, dy), `push frame ${k} phải kề`);
    const c = traj.correction(10);
    raws.push(traj.raw.x);
    corrected.push(traj.raw.x + c.x);
    // correction = smoothed − raw nên raw + correction == smoothed:
    const w = Math.min(10, k + 1);
    let sum = 0;
    // history gồm seed + k push; lấy W vị trí cuối — đối chiếu trực tiếp:
    const hist = (traj as unknown as { history: Array<{ x: number }> }).history;
    for (let i = hist.length - w; i < hist.length; i++) sum += hist[i].x;
    const smoothed = sum / w;
    assert.ok(Math.abs(traj.raw.x + c.x - smoothed) < 1e-9, "raw + correction phải = smoothed");
  }
  const std = (a: number[]) => {
    const m = a.reduce((x, y) => x + y, 0) / a.length;
    return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / a.length);
  };
  const diffStd = (a: number[]) => {
    const d: number[] = [];
    for (let i = 1; i < a.length; i++) d.push(a[i] - a[i - 1]);
    return std(d);
  };
  const stdRaw = std(raws);
  const stdCorr = std(corrected);
  assert.ok(stdCorr < stdRaw, `std đã hiệu chỉnh ${stdCorr.toFixed(2)} phải < std thô ${stdRaw.toFixed(2)}`);
  // Thước rung ĐÚNG là jitter từng frame (std bước nhảy): random-walk
  // trôi dài hạn nên std tuyệt đối chỉ giảm nhẹ; bước nhảy từng frame
  // của quỹ đạo đã làm mượt phải nhỏ hẳn (trung bình trượt triệt tần
  // số cao — đúng bản chất stabilize).
  const jRaw = diffStd(raws);
  const jCorr = diffStd(corrected);
  assert.ok(jCorr < jRaw * 0.5, `jitter đã hiệu chỉnh ${jCorr.toFixed(2)} phải < 0.5× jitter thô ${jRaw.toFixed(2)}`);
  assert.equal(traj.framesTracked, 61);
});

// 4. push không kề + seed — đính chính trong đợt: vòng preview nhảy
// nhiều frame/tick nên push nhận MỌI frameIdx > last; chỉ từ chối
// vẽ lại / seek lùi (<= last).
check("StabilizeTrajectory push nhảy frame + từ chối vẽ lại/seek lùi", () => {
  const traj = new StabilizeTrajectory();
  traj.seed(10);
  assert.equal(traj.push(10, 1, 0), false);
  assert.equal(traj.push(9, 1, 0), false);
  assert.equal(traj.push(12, 1, 0), true);
  assert.equal(traj.framesTracked, 2);
  traj.reset();
  assert.equal(traj.framesTracked, 0);
  traj.seed(5);
  assert.equal(traj.push(6, 2, -1), true);
  assert.deepEqual(traj.raw, { x: 2, y: -1 });
  const c = traj.correction(10);
  assert.equal(c.frames, 2);
});
check("StabilizeTrajectory nhảy 19 frame/tick vẫn tích lũy quỹ đạo", () => {
  const traj = new StabilizeTrajectory();
  traj.seed(0);
  assert.equal(traj.push(19, 3, 1), true);
  assert.equal(traj.push(38, -2, 2), true);
  assert.equal(traj.push(60, 1, -1), true);
  assert.equal(traj.framesTracked, 4);
  assert.deepEqual(traj.raw, { x: 2, y: 2 });
  const c = traj.correction(10);
  assert.equal(c.frames, 4);
  // smoothed = mean(0, (3,1), (1,3), (2,2)) = (1.5, 1.5); correction = smoothed − raw = (−0.5, −0.5)
  assert.ok(Math.abs(c.x - -0.5) < 1e-9 && Math.abs(c.y - -0.5) < 1e-9);
});

// 5. Zoom che viền.
check("stabilizeZoomForShift đủ che viền + kẹp trần", () => {
  const z0 = stabilizeZoomForShift(0, 0, 1280, 720);
  assert.deepEqual(z0, { zoom: 1, clamped: false });
  const z1 = stabilizeZoomForShift(64, 0, 1280, 720);
  assert.ok(Math.abs(z1.zoom - 1.05) < 1e-9 && z1.clamped === false);
  const z2 = stabilizeZoomForShift(0, 100, 1280, 720);
  assert.ok(Math.abs(z2.zoom - (1 + 100 / 720)) < 1e-9 && z2.clamped === false);
  const z3 = stabilizeZoomForShift(300, 300, 1280, 720);
  assert.deepEqual(z3, { zoom: 1.15, clamped: true });
  assert.deepEqual(stabilizeZoomForShift(NaN, 0, 1280, 720), { zoom: 1, clamped: false });
});

// 6. Cửa sổ làm mượt + tỉ lệ shift.
// Đợt 249 P1 — ĐÍNH CHÍNH: khổ ước lượng 160×90 → 128×72 nên tỉ lệ
// shift đổi: 1280/128 = 10 (trước 1280/160 = 8); 1920/128 = 15 (trước 12).
check("stabilizeSmoothingWindow clamp + stabilizeShiftScale", () => {
  assert.equal(stabilizeSmoothingWindow(10), 10);
  assert.equal(stabilizeSmoothingWindow(undefined), 10);
  assert.equal(stabilizeSmoothingWindow(0), 1);
  assert.equal(stabilizeSmoothingWindow(200), 60);
  assert.equal(stabilizeSmoothingWindow(7.6), 8);
  assert.equal(stabilizeShiftScale(1280), 10);
  assert.equal(stabilizeShiftScale(1920), 15);
  assert.equal(stabilizeShiftScale(0), 0);
});

// 7. luma709FromRgba đúng hệ số BT.709.
check("luma709FromRgba BT.709", () => {
  const data = new Uint8ClampedArray([255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255, 128, 128, 128, 255]);
  const lum = luma709FromRgba(data, 2, 2);
  assert.ok(Math.abs(lum[0] - 0.2126 * 255) < 0.01);
  assert.ok(Math.abs(lum[1] - 0.7152 * 255) < 0.01);
  assert.ok(Math.abs(lum[2] - 0.0722 * 255) < 0.01);
  assert.ok(Math.abs(lum[3] - 128) < 0.01);
});

console.log(`stabilizePreview245P1: ${n} test PASS`);
