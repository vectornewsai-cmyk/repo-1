// stabilizePreview246P1.test.ts — Phase 9 đợt 246, luồng P1: stabilize
// parity phase 2 — (1) BỎ zoom floor gợi ý khi có correction thật
// (stabilizeAppliedZoom), (2) estimator nhẹ hơn: quét đầy + cắt sớm SAD
// + hạt giống (0,0) trước (giữ bán kính ±12px, kết quả Y HỆT bản 245).
//
// Chạy bằng esbuild bundle (mẫu đợt 245, chạy từ gốc repo; bundle ra
// scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview246P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round246-p1/stabilizePreview246P1.test.cjs \
//     && node /tmp/round246-p1/stabilizePreview246P1.test.cjs
//
// Test này khóa:
//  1. estimateTranslation (đã tối ưu) vẫn khôi phục đúng vector dịch
//     trên luma tổng hợp trong ±1px, confidence ≥ 0,5 (6 hướng như 245).
//  2. Tương đương full-search: bản tham chiếu quét đầy 625 ứng viên/
//     block (thuật toán đợt 245, KHÔNG cắt sớm) so với bản tối ưu trên
//     texture ngẫu nhiên + texture lưới tuần hoàn (như fixture rung):
//     KHỚP CHÍNH XÁC 40/40 (0px lệch) — cắt sớm SAD giữ y hệt argmin
//     (SAD là tổng số hạng không âm), hạt giống (0,0) chỉ đổi thứ tự.
//     (Bản nháp đầu dùng tìm kiếm 2 tầng ĐÃ RỚT test này: lưới tuần hoàn
//     dịch đúng 1 chu kỳ (7,7) cho tối ưu (0,0) vs full-search (7,7) —
//     đã bỏ 2 tầng, giữ quét đầy + cắt sớm; xem LIMITS §4.)
//  3. Nhanh hơn thật: cùng 30 cặp frame, bản tối ưu ≥ 2× nhanh hơn
//     bản tham chiếu (đo bằng performance.now, cùng tiến trình).
//  4. stabilizeAppliedZoom: có correction → zoom của correction (bỏ
//     floor 1.023); estimator thất bại (null) → giữ zoom gợi ý cũ;
//     frame đầu/seek (zoom 1) → zoom áp 1.
//  5. Hồi quy: không dịch → (0,0); khung phẳng → (0,0) + confidence 0.
import assert from "node:assert";
import { performance } from "node:perf_hooks";
import {
  STABILIZE_BLOCK_H,
  STABILIZE_BLOCK_W,
  STABILIZE_ESTIMATE_H,
  STABILIZE_ESTIMATE_W,
  STABILIZE_MAX_SHIFT_PX,
  estimateTranslation,
  stabilizeAppliedZoom,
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

/** Luma lưới tuần hoàn như fixture rung (grid step ~7px ở khổ ước lượng
 *  ≈ 53px @720p) + chấm ngẫu nhiên — trường hợp khó nhất cho tìm kiếm
 *  2 tầng (nhiều cực tiểu SAD cách nhau đúng chu kỳ lưới). */
function gridLuma(seed: number): Float64Array {
  const out = new Float64Array(W * H);
  let s = seed;
  const rnd = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  const dots: Array<{ x: number; y: number; v: number }> = [];
  for (let i = 0; i < 60; i++) {
    dots.push({ x: Math.floor(rnd() * W), y: Math.floor(rnd() * H), v: 40 + rnd() * 180 });
  }
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let v = 70 + (x / W) * 60 + (y / H) * 30;
      if (x % 7 === 0 || y % 7 === 0) v += 45;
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

function median(values: number[]): number {
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/**
 * Bản THAM CHIẾU full-search đợt 245 (quét đầy 625 ứng viên/block,
 * KHÔNG cắt sớm, KHÔNG 2 tầng) — chỉ dùng trong test để khóa tính
 * tương đương của bản tối ưu. Cùng lưới block + trung vị + đo texture.
 * Đợt 252 P1 — lưới đổi thành bàn cờ 10 → 5 block (xem estimateTranslation):
 * tham chiếu dùng CÙNG lưới mới để test vẫn khóa đúng thứ nó khóa (cắt
 * sớm SAD + hạt giống (0,0) giữ Y HỆT argmin trên cùng lưới); việc lưới
 * mới cho đáp án gần lưới cũ (đồng nhất 98,2%, trong 1px 100% trên 111
 * cặp frame thật) được kiểm bằng bench offline + test 252, không phải
 * bằng test này.
 */
function estimateTranslationFullSearch(
  prev: Float64Array,
  curr: Float64Array,
  width: number,
  height: number,
  maxShift: number = STABILIZE_MAX_SHIFT_PX,
): { dx: number; dy: number; confidence: number } | null {
  if (prev.length !== width * height || curr.length !== width * height) return null;
  const dxs: number[] = [];
  const dys: number[] = [];
  let blocks = 0;
  let blockRow = 0;
  for (let by = maxShift; by + STABILIZE_BLOCK_H <= height - maxShift; by += STABILIZE_BLOCK_H, blockRow++) {
    let blockCol = 0;
    for (let bx = maxShift; bx + STABILIZE_BLOCK_W <= width - maxShift; bx += STABILIZE_BLOCK_W, blockCol++) {
      if ((blockRow + blockCol) % 2 === 1) continue;
      let bestSad = Infinity;
      let bestDx = 0;
      let bestDy = 0;
      for (let dy = -maxShift; dy <= maxShift; dy++) {
        for (let dx = -maxShift; dx <= maxShift; dx++) {
          let sad = 0;
          for (let y = 0; y < STABILIZE_BLOCK_H; y++) {
            const prow = (by + y) * width + bx;
            const crow = (by + y + dy) * width + (bx + dx);
            for (let x = 0; x < STABILIZE_BLOCK_W; x++) {
              sad += Math.abs(curr[crow + x] - prev[prow + x]);
            }
          }
          if (sad < bestSad) {
            bestSad = sad;
            bestDx = dx;
            bestDy = dy;
          }
        }
      }
      dxs.push(bestDx);
      dys.push(bestDy);
      blocks++;
    }
  }
  if (blocks === 0) return null;
  const mdx = median(dxs);
  const mdy = median(dys);
  let agree = 0;
  for (let i = 0; i < blocks; i++) {
    if (Math.abs(dxs[i] - mdx) <= 1 && Math.abs(dys[i] - mdy) <= 1) agree++;
  }
  return { dx: mdx, dy: mdy, confidence: agree / blocks };
}

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} - ${name}`);
}

// 1. Khôi phục vector dịch (bản tối ưu, 6 hướng như đợt 245).
for (const [dx, dy] of [[5, 0], [-7, 3], [0, -9], [11, 8], [-12, -12], [3, 12]] as const) {
  check(`estimateTranslation (tối ưu) khôi phục dịch (${dx},${dy})`, () => {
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

// 2. Tương đương full-search: texture ngẫu nhiên (20 trường hợp) +
// texture lưới tuần hoàn (20 trường hợp), dịch ngẫu nhiên trong ±12px.
// Cắt sớm SAD + hạt giống (0,0) giữ Y HỆT argmin → khớp chính xác 40/40.
check("tương đương full-search: khớp chính xác 40/40 (ngẫu nhiên + lưới)", () => {
  let s = 987654;
  const rnd = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  let exact = 0;
  let total = 0;
  const cases: Array<{ kind: string; seed: number; dx: number; dy: number }> = [];
  for (let i = 0; i < 20; i++) {
    cases.push({ kind: "random", seed: 1000 + i * 17, dx: Math.round((rnd() - 0.5) * 24), dy: Math.round((rnd() - 0.5) * 24) });
  }
  for (let i = 0; i < 20; i++) {
    cases.push({ kind: "grid", seed: 2000 + i * 13, dx: Math.round((rnd() - 0.5) * 24), dy: Math.round((rnd() - 0.5) * 24) });
  }
  for (const c of cases) {
    const prev = c.kind === "grid" ? gridLuma(c.seed) : synthLuma(c.seed);
    const curr = shiftLuma(prev, c.dx, c.dy);
    const fast = estimateTranslation(prev, curr, W, H);
    const ref = estimateTranslationFullSearch(prev, curr, W, H);
    assert.ok(fast && ref, "cả hai bản phải ước lượng được");
    assert.equal(fast.dx, ref.dx, `${c.kind} seed=${c.seed} dịch (${c.dx},${c.dy}): tối ưu dx ${fast.dx} ≠ full-search ${ref.dx}`);
    assert.equal(fast.dy, ref.dy, `${c.kind} seed=${c.seed} dịch (${c.dx},${c.dy}): tối ưu dy ${fast.dy} ≠ full-search ${ref.dy}`);
    // Khôi phục đúng dịch thật (trong ±1px) — cả hai bản đều phải đúng.
    assert.ok(Math.abs(fast.dx - c.dx) <= 1 && Math.abs(fast.dy - c.dy) <= 1,
      `${c.kind} seed=${c.seed} dịch thật (${c.dx},${c.dy}) nhưng ước lượng (${fast.dx},${fast.dy})`);
    if (fast.dx === ref.dx && fast.dy === ref.dy) exact++;
    total++;
  }
  console.log(`   (tương đương full-search: khớp chính xác ${exact}/${total})`);
  assert.equal(exact, total, `phải khớp chính xác ${total}/${total}`);
});

// 3. Nhanh hơn thật: 30 cặp frame, so tổng thời gian (cùng tiến trình).
check("estimator tối ưu ≥ 2× nhanh hơn full-search (cùng 30 cặp frame)", () => {
  const pairs: Array<[Float64Array, Float64Array]> = [];
  for (let i = 0; i < 30; i++) {
    const prev = synthLuma(5000 + i * 31);
    pairs.push([prev, shiftLuma(prev, (i % 9) - 4, ((i * 3) % 11) - 5)]);
  }
  const timeIt = (fn: (p: Float64Array, c: Float64Array) => unknown) => {
    const t0 = performance.now();
    for (const [p, c] of pairs) fn(p, c);
    return performance.now() - t0;
  };
  // Warmup 1 lượt mỗi bản (JIT) rồi đo 3 lượt lấy trung vị.
  timeIt((p, c) => estimateTranslation(p, c, W, H));
  timeIt((p, c) => estimateTranslationFullSearch(p, c, W, H));
  const fastTimes: number[] = [];
  const refTimes: number[] = [];
  for (let r = 0; r < 3; r++) {
    fastTimes.push(timeIt((p, c) => estimateTranslation(p, c, W, H)));
    refTimes.push(timeIt((p, c) => estimateTranslationFullSearch(p, c, W, H)));
  }
  fastTimes.sort((a, b) => a - b);
  refTimes.sort((a, b) => a - b);
  const fastMs = fastTimes[1];
  const refMs = refTimes[1];
  const ratio = refMs / fastMs;
  console.log(`   (thời gian 30 cặp frame: tối ưu ${fastMs.toFixed(1)}ms, full-search ${refMs.toFixed(1)}ms, tỉ lệ ${ratio.toFixed(2)}×)`);
  assert.ok(ratio >= 2, `tỉ lệ tăng tốc ${ratio.toFixed(2)}× < 2×`);
});

// 4. stabilizeAppliedZoom — bỏ zoom floor khi có correction thật.
check("stabilizeAppliedZoom: có correction → zoom correction; null → giữ zoom gợi ý", () => {
  // Correction thật, shift nhỏ → zoom che viền 1.004: KHÔNG còn max với 1.023.
  assert.equal(stabilizeAppliedZoom(1.023, { zoom: 1.004 }), 1.004);
  // Correction shift 0 (frame đầu/seek) → zoom 1, không zoom giả.
  assert.equal(stabilizeAppliedZoom(1.023, { zoom: 1 }), 1);
  // Correction shift lớn → zoom che viền của nó (1.05), giữ nguyên.
  assert.equal(stabilizeAppliedZoom(1.023, { zoom: 1.05 }), 1.05);
  // Estimator thất bại (null) → giữ zoom gợi ý cũ (fallback zoom-only).
  assert.equal(stabilizeAppliedZoom(1.023, null), 1.023);
  assert.equal(stabilizeAppliedZoom(1.026, null), 1.026);
  // Không stabilize (plan zoom 1) → 1 dù correction thế nào.
  assert.equal(stabilizeAppliedZoom(1, { zoom: 1 }), 1);
});

// 5. Hồi quy trên bản tối ưu: không dịch → (0,0); khung phẳng → conf 0.
check("estimateTranslation (tối ưu) không dịch → (0,0); khung phẳng → conf 0", () => {
  const prev = synthLuma(7);
  const est0 = estimateTranslation(prev, prev, W, H);
  assert.ok(est0);
  assert.equal(est0.dx, 0);
  assert.equal(est0.dy, 0);
  assert.ok(est0.confidence >= 0.8);
  const flat = new Float64Array(W * H).fill(128);
  const estF = estimateTranslation(flat, flat, W, H);
  assert.ok(estF);
  assert.equal(estF.dx, 0);
  assert.equal(estF.dy, 0);
  assert.equal(estF.confidence, 0);
});

console.log(`stabilizePreview246P1: ${n} test PASS`);
