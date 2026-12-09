// stabilizePreview249P1.test.ts — Phase 9 đợt 249, luồng P1: stabilize
// parity phase 5 — (1) delay preview ~7 frame (233 ms, parent CHẤP NHẬN
// ở (k)-248): ring buffer + shift cho khung hiển thị trễ; (2) tracking
// rẻ hơn: khổ ước lượng 160×90 → 128×72 (bán kính ±12 GIỮ); (3) log
// quỹ đạo thật từng frame để chẩn đoán cấp trajectory.
//
// Chạy bằng esbuild bundle (mẫu đợt 245/246/247/248, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview249P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round249-p1/stabilizePreview249P1.test.cjs \
//     && node /tmp/round249-p1/stabilizePreview249P1.test.cjs
//
// Test này khóa (mọi kỳ vọng tính tay chính xác, xem từng case):
//  1. rawAtTime: nội suy tuyến tính đúng giữa 2 mẫu; trước mẫu đầu =
//     mẫu đầu; sau mẫu cuối = mẫu cuối; rỗng → (0,0).
//  2. smoothedTime: trung bình đúng trên [t−W, t] (tính tay); frames =
//     số mẫu trong cửa sổ.
//  3. correctionTime = smoothedTime − raw(tNow) (khớp triển khai cũ —
//     refactor đợt này không đổi toán học; test 247 khóa lại hành vi).
//  4. selectDelayedEntry: lấy entry mới nhất ≤ now−delay; chưa đủ cũ →
//     null; rỗng → null; delay 0 → entry mới nhất ≤ now.
//  5. stabilizeShiftZoomFor: shift = (smoothed − raw) × tỉ lệ khổ;
//     zoom = max(che viền theo shift, fix-zoom theo maxCorr); khớp công
//     thức nội tuyến cũ khi rawAt = raw hiện tại.
//  6. Estimator ở khổ mới 128×72: khôi phục đúng dịch trên luma tổng hợp
//     trong ±1px, confidence ≥ 0,5 (4 hướng); blocksUsed = 5 (đợt 252 P1:
//     lưới bàn cờ 10 → 5 — xem test 252 + bench offline).
//  7. Hằng delay: 7 frame, 7/30 s ≈ 0,2333 s.
import assert from "node:assert";
import {
  STABILIZE_DELAY_RING_MAX,
  STABILIZE_ESTIMATE_H,
  STABILIZE_ESTIMATE_W,
  STABILIZE_PREVIEW_DELAY_FRAMES,
  STABILIZE_PREVIEW_DELAY_SECONDS,
  StabilizeTrajectory,
  estimateTranslation,
  selectDelayedEntry,
  stabilizeShiftZoomFor,
} from "./stabilizePreview";

const W = STABILIZE_ESTIMATE_W;
const H = STABILIZE_ESTIMATE_H;

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} - ${name}`);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

/** Quỹ đạo mẫu tính tay: seed(0); push(30, +10, 0); push(60, +10, 0).
 *  raw: frame 0 → 0; frame 30 → 10; frame 60 → 20 (px khổ ước lượng). */
function sampleTrajectory(): StabilizeTrajectory {
  const tr = new StabilizeTrajectory();
  tr.seed(0);
  tr.push(30, 10, 0);
  tr.push(60, 10, 0);
  return tr;
}

// 1. rawAtTime.
check("rawAtTime: nội suy đúng; trước mẫu đầu = mẫu đầu; sau mẫu cuối = mẫu cuối", () => {
  const tr = sampleTrajectory();
  assert.ok(approx(tr.rawAtTime(0, 30).x, 0));
  assert.ok(approx(tr.rawAtTime(0.5, 30).x, 5)); // frame 15, giữa 0 và 10
  assert.ok(approx(tr.rawAtTime(1, 30).x, 10)); // đúng mẫu frame 30
  assert.ok(approx(tr.rawAtTime(1.5, 30).x, 15)); // frame 45, giữa 10 và 20
  assert.ok(approx(tr.rawAtTime(2, 30).x, 20)); // đúng mẫu cuối frame 60
  assert.ok(approx(tr.rawAtTime(3, 30).x, 20)); // sau mẫu cuối = mẫu cuối
  assert.ok(approx(tr.rawAtTime(0.5, 30).y, 0));
  const empty = new StabilizeTrajectory();
  assert.deepEqual(empty.rawAtTime(1, 30), { x: 0, y: 0 });
});

// 2. smoothedTime (tính tay).
check("smoothedTime: trung bình đúng trên [t-W, t]; frames = số mẫu trong cửa sổ", () => {
  const tr = sampleTrajectory();
  // tNow = 2,0s; W = 1,0s → [1,0; 2,0]: raw 10 → 20 tuyến tính, trung bình 15.
  const s1 = tr.smoothedTime(1.0, 30);
  assert.ok(approx(s1.x, 15), `smoothed x ${s1.x} ≠ 15`);
  assert.ok(approx(s1.y, 0));
  assert.equal(s1.frames, 2); // frame 30 (t=1,0) + frame 60 (t=2,0)
  assert.equal(s1.windowSeconds, 1.0);
  // W = 0,5s → [1,5; 2,0]: raw 15 → 20, trung bình 17,5; chỉ frame 60.
  const s05 = tr.smoothedTime(0.5, 30);
  assert.ok(approx(s05.x, 17.5), `smoothed x ${s05.x} ≠ 17,5`);
  assert.equal(s05.frames, 1);
  // W = 2,0s → [0; 2,0]: raw 0 → 20 (gãy tại t=1,0: 0→10 rồi 10→20),
  // tích phân = (0+10)/2×1 + (10+20)/2×1 = 5 + 15 = 20 → trung bình 10.
  const s2 = tr.smoothedTime(2.0, 30);
  assert.ok(approx(s2.x, 10), `smoothed x ${s2.x} ≠ 10`);
  assert.equal(s2.frames, 3);
  // Lịch sử rỗng / W ≤ 0 → 0.
  const empty = new StabilizeTrajectory();
  assert.deepEqual(empty.smoothedTime(1.0, 30), { x: 0, y: 0, frames: 0, windowSeconds: 1.0 });
  assert.equal(tr.smoothedTime(0, 30).x, 0);
  assert.equal(tr.smoothedTime(-1, 30).x, 0);
});

// 3. correctionTime = smoothedTime − raw(tNow) (refactor không đổi toán học).
check("correctionTime = smoothedTime - raw(tNow); maxCorr cập nhật đúng", () => {
  const tr = sampleTrajectory();
  const c1 = tr.correctionTime(1.0, 30);
  assert.ok(approx(c1.x, -5), `corr x ${c1.x} ≠ -5 (15 - 20)`);
  assert.ok(approx(c1.y, 0));
  assert.equal(c1.frames, 2);
  assert.ok(approx(c1.maxCorrX, 5));
  const c05 = tr.correctionTime(0.5, 30);
  assert.ok(approx(c05.x, -2.5), `corr x ${c05.x} ≠ -2,5 (17,5 - 20)`);
  assert.equal(c05.frames, 1);
  assert.ok(approx(c05.maxCorrX, 5)); // max giữ (không giảm)
  // So trực tiếp với smoothedTime − rawAtTime(tNow).
  const sm = tr.smoothedTime(1.0, 30);
  const rawNow = tr.rawAtTime(2.0, 30);
  assert.ok(approx(c1.x, sm.x - rawNow.x));
  assert.ok(approx(c1.y, sm.y - rawNow.y));
});

// 4. selectDelayedEntry.
check("selectDelayedEntry: mới nhất ≤ now-delay; chưa đủ cũ → null", () => {
  const entries = [
    { frameIdx: 0, timeSec: 0 },
    { frameIdx: 7, timeSec: 7 / 30 },
    { frameIdx: 14, timeSec: 14 / 30 },
    { frameIdx: 21, timeSec: 21 / 30 },
  ];
  // now = 1,0s, delay 7f → target 0,7667 → entry 21 (0,7).
  const p1 = selectDelayedEntry(entries, 1.0, STABILIZE_PREVIEW_DELAY_SECONDS);
  assert.ok(p1 && p1.frameIdx === 21, `chọn ${p1?.frameIdx} ≠ 21`);
  // now = 0,5s → target 0,2667 → entry 7 (0,2333).
  const p2 = selectDelayedEntry(entries, 0.5, STABILIZE_PREVIEW_DELAY_SECONDS);
  assert.ok(p2 && p2.frameIdx === 7, `chọn ${p2?.frameIdx} ≠ 7`);
  // now = 0,2s → target âm → chưa entry nào đủ cũ → null.
  assert.equal(selectDelayedEntry(entries, 0.2, STABILIZE_PREVIEW_DELAY_SECONDS), null);
  // Rỗng → null; delay 0 → entry mới nhất ≤ now.
  assert.equal(selectDelayedEntry([], 1.0, STABILIZE_PREVIEW_DELAY_SECONDS), null);
  const p0 = selectDelayedEntry(entries, 0.5, 0);
  assert.ok(p0 && p0.frameIdx === 14, `delay 0 chọn ${p0?.frameIdx} ≠ 14`);
  // delay âm / now NaN → null (không đoán bừa).
  assert.equal(selectDelayedEntry(entries, 1.0, -1), null);
  assert.equal(selectDelayedEntry(entries, NaN, 0.2333), null);
});

// 5. stabilizeShiftZoomFor.
check("stabilizeShiftZoomFor: shift = (smoothed-raw) x tỉ lệ; zoom = max(che viền, fix-zoom)", () => {
  // smoothed 8px, raw 0, dw=1280 → shiftX = 8 × (1280/128) = 80px;
  // zoom che viền = 1 + 80/1280 = 1,0625; maxCorr 0 → zoom 1,0625.
  const a = stabilizeShiftZoomFor({ x: 8, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, 1280, 720);
  assert.ok(approx(a.shiftX, 80), `shiftX ${a.shiftX} ≠ 80`);
  assert.ok(approx(a.shiftY, 0));
  assert.ok(approx(a.zoom, 1.0625), `zoom ${a.zoom} ≠ 1,0625`);
  assert.equal(a.zoomClamped, false);
  // maxCorr 16px → zoom fix-zoom = 1 + 160/1280 = 1,125 > 1,0625.
  const b = stabilizeShiftZoomFor({ x: 8, y: 0 }, { x: 0, y: 0 }, { x: 16, y: 0 }, 1280, 720);
  assert.ok(approx(b.zoom, 1.125), `zoom ${b.zoom} ≠ 1,125`);
  assert.ok(approx(b.shiftX, 80));
  // Khung trễ: smoothed 15, raw tại khung trễ 10 → shift = 5 × 10 = 50px.
  const c = stabilizeShiftZoomFor({ x: 15, y: 0 }, { x: 10, y: 0 }, { x: 0, y: 0 }, 1280, 720);
  assert.ok(approx(c.shiftX, 50), `shiftX ${c.shiftX} ≠ 50`);
  assert.ok(approx(c.zoom, 1 + 50 / 1280));
  // Khớp công thức nội tuyến cũ khi rawAt = raw hiện tại (corr = smoothed − raw).
  const d = stabilizeShiftZoomFor({ x: 15, y: 4 }, { x: 20, y: 6 }, { x: 5, y: 2 }, 1280, 720);
  assert.ok(approx(d.shiftX, -50), `shiftX ${d.shiftX} ≠ -50`);
  assert.ok(approx(d.shiftY, (4 - 6) * (720 / 72)), `shiftY ${d.shiftY} ≠ -20`);
  // Shift vượt trần → zoom kẹp 1,15 + clamped.
  const e = stabilizeShiftZoomFor({ x: 40, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, 1280, 720);
  assert.equal(e.zoom, 1.15);
  assert.equal(e.zoomClamped, true);
});

/** Luma tổng hợp có texture (mẫu test 246, chạy ở khổ hằng số mới). */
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

// 6. Estimator ở khổ mới 128×72 (W/H lấy từ hằng số đã đổi).
// Đợt 252 P1 — lưới bàn cờ: blocksUsed 10 → 5 (xem test 252 + bench).
check("estimator 128x72: khôi phục đúng dịch 4 hướng; blocksUsed = 5", () => {
  assert.equal(W, 128);
  assert.equal(H, 72);
  for (const [dx, dy] of [[5, 0], [-7, 3], [0, -9], [11, 8]] as const) {
    const prev = synthLuma(42);
    const curr = shiftLuma(prev, dx, dy);
    const est = estimateTranslation(prev, curr, W, H);
    assert.ok(est, "phải ước lượng được");
    assert.ok(Math.abs(est.dx - dx) <= 1, `dx ${est.dx} ≠ ${dx}`);
    assert.ok(Math.abs(est.dy - dy) <= 1, `dy ${est.dy} ≠ ${dy}`);
    assert.ok(est.confidence >= 0.5, `confidence ${est.confidence} < 0,5`);
    assert.equal(est.blocksUsed, 5, `blocksUsed ${est.blocksUsed} ≠ 5 (bàn cờ 10 → 5)`);
  }
});

// 7. Hằng delay.
check("hằng delay: 7 frame = 7/30 s ≈ 0,2333 s; ring tối đa 10 khung", () => {
  assert.equal(STABILIZE_PREVIEW_DELAY_FRAMES, 7);
  assert.ok(approx(STABILIZE_PREVIEW_DELAY_SECONDS, 7 / 30));
  assert.ok(approx(STABILIZE_PREVIEW_DELAY_SECONDS * 1000, 233.333, 0.001));
  assert.equal(STABILIZE_DELAY_RING_MAX, 10);
});

console.log(`stabilizePreview249P1: ${n} test PASS`);
