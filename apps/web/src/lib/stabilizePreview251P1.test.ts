// stabilizePreview251P1.test.ts — Phase 9 đợt 251, luồng P1: stabilize
// parity phase 7 — (1) GỘP DRAW CHÍNH (đòn bẩy FPS: bỏ qua enhanceCanvas,
// vẽ trực tiếp khung trễ/hiện tại lên ctx chính với đúng hình học enhance
// — zoom crop quanh tâm + shift stabilize — kẹp trong hình chữ nhật
// letterbox; chỉ khi đường vẽ cuối là đường thường trực tiếp + alpha hiệu
// dụng = 1); (2) rVFC LÀM NHÃN CHÍNH (theo ĐỀ XUẤT T10-250 — parent CHƯA
// quyết: nhãn rVFC đã là chính ở đường stabilize từ đợt 250; đợt này mở
// rộng sang cache 1-entry của σ̂/motion — chỉ đổi cache hit, không đổi giá
// trị tính từ pixel); (3) tách profile draw (lần vẽ cuối lên canvas hiển
// thị) + held (copy giữ khung) + đếm folded, để tách phần dư ~21 ms của
// đợt 250.
//
// Chạy bằng esbuild bundle (mẫu đợt 245–250, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview251P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round251-p1/stabilizePreview251P1.test.cjs \
//     && node /tmp/round251-p1/stabilizePreview251P1.test.cjs
//
// Test này khóa (mọi kỳ vọng tính tay chính xác, xem từng case):
//  1. stabilizeFoldDrawGeometry: zoom 1/shift 0 → đồng nhất; zoom 1,04 +
//     shift → dest/clip tính tay; zoom không hợp lệ → 1; shift NaN → 0.
//  2. stabilizeFoldDrawEligible: đủ điều kiện → true; từng điều kiện sai
//     (mask / SR / ghosts / trackShift / G<1 / không có việc offscreen)
//     → false.
//  3. StabilizeProfile draw/held/folded: cộng đúng tổng + trung bình +
//     số lần; giá trị lỗi bị bỏ qua; reset() xóa hết (kể cả folded);
//     total/count/avgMs cũ + 4 bucket 250 không đổi.
//  4. Nhãn rVFC vẫn là chính (khóa lại đề xuất T10-250).
//  5. Estimator không đổi: khôi phục đúng dịch trên luma tổng hợp ±1px.
import assert from "node:assert";
import {
  STABILIZE_ESTIMATE_H,
  STABILIZE_ESTIMATE_W,
  StabilizeProfile,
  estimateTranslation,
  stabilizeFoldDrawEligible,
  stabilizeFoldDrawGeometry,
  stabilizePickDrawLabel,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} — ${name}`);
}

const ELIG_BASE = {
  needsOffscreenWork: true,
  hasMask: false,
  hasSR: false,
  hasGhosts: false,
  hasTrackShift: false,
  globalAlpha: 1,
};

// 1. stabilizeFoldDrawGeometry — hình học gộp (khớp enhancePreviewSource).
check("fold geom: zoom 1/shift 0 → đồng nhất (dest = clip = letterbox)", () => {
  const g = stabilizeFoldDrawGeometry(0, 0, 1280, 720, 1, 0, 0);
  assert.deepStrictEqual(g.dest, { x: 0, y: 0, w: 1280, h: 720 });
  assert.deepStrictEqual(g.clip, { x: 0, y: 0, w: 1280, h: 720 });
});
check("fold geom: zoom 1,04 + shift (5,-3) + offset (10,20) — tính tay", () => {
  // zx = 1280*0,04/2 = 25,6; zy = 720*0,04/2 = 14,4;
  // dest x = 10 − 25,6 + 5 = −10,6; y = 20 − 14,4 − 3 = 2,6;
  // w = 1280*1,04 = 1331,2; h = 720*1,04 = 748,8; clip = letterbox.
  const g = stabilizeFoldDrawGeometry(10, 20, 1280, 720, 1.04, 5, -3);
  assert.ok(Math.abs(g.dest.x - -10.6) < 1e-9, `dest.x ${g.dest.x}`);
  assert.ok(Math.abs(g.dest.y - 2.6) < 1e-9, `dest.y ${g.dest.y}`);
  assert.ok(Math.abs(g.dest.w - 1331.2) < 1e-9, `dest.w ${g.dest.w}`);
  assert.ok(Math.abs(g.dest.h - 748.8) < 1e-9, `dest.h ${g.dest.h}`);
  assert.deepStrictEqual(g.clip, { x: 10, y: 20, w: 1280, h: 720 });
});
check("fold geom: zoom 1,023 (gợi ý cũ) + shift 0 — dest crop quanh tâm", () => {
  // zx = 1280*0,023/2 = 14,72; zy = 720*0,023/2 = 8,28.
  const g = stabilizeFoldDrawGeometry(0, 0, 1280, 720, 1.023, 0, 0);
  assert.ok(Math.abs(g.dest.x - -14.72) < 1e-9, `dest.x ${g.dest.x}`);
  assert.ok(Math.abs(g.dest.y - -8.28) < 1e-9, `dest.y ${g.dest.y}`);
  assert.ok(Math.abs(g.dest.w - 1309.44) < 1e-9, `dest.w ${g.dest.w}`);
  assert.ok(Math.abs(g.dest.h - 736.56) < 1e-9, `dest.h ${g.dest.h}`);
});
check("fold geom: zoom không hợp lệ (0/NaN) → 1; shift NaN → 0", () => {
  const a = stabilizeFoldDrawGeometry(0, 0, 1280, 720, 0, 5, 5);
  assert.deepStrictEqual(a.dest, { x: 5, y: 5, w: 1280, h: 720 });
  const b = stabilizeFoldDrawGeometry(0, 0, 1280, 720, NaN, NaN, NaN);
  assert.deepStrictEqual(b.dest, { x: 0, y: 0, w: 1280, h: 720 });
});

// 2. stabilizeFoldDrawEligible — điều kiện gộp.
check("fold eligible: đủ điều kiện → true", () => {
  assert.strictEqual(stabilizeFoldDrawEligible(ELIG_BASE), true);
});
check("fold eligible: từng điều kiện sai → false", () => {
  assert.strictEqual(stabilizeFoldDrawEligible({ ...ELIG_BASE, needsOffscreenWork: false }), false);
  assert.strictEqual(stabilizeFoldDrawEligible({ ...ELIG_BASE, hasMask: true }), false);
  assert.strictEqual(stabilizeFoldDrawEligible({ ...ELIG_BASE, hasSR: true }), false);
  assert.strictEqual(stabilizeFoldDrawEligible({ ...ELIG_BASE, hasGhosts: true }), false);
  assert.strictEqual(stabilizeFoldDrawEligible({ ...ELIG_BASE, hasTrackShift: true }), false);
  assert.strictEqual(stabilizeFoldDrawEligible({ ...ELIG_BASE, globalAlpha: 0.5 }), false);
  assert.strictEqual(stabilizeFoldDrawEligible({ ...ELIG_BASE, globalAlpha: 0 }), false);
});

// 3. StabilizeProfile — bucket draw/held/folded mới.
check("profile draw/held: cộng đúng tổng + trung bình + số lần", () => {
  const p = new StabilizeProfile();
  p.addDraw(4);
  p.addDraw(6);
  assert.strictEqual(p.drawTotal, 10);
  assert.strictEqual(p.drawCount, 2);
  assert.strictEqual(p.drawAvgMs, 5);
  p.addHeld(2);
  p.addHeld(3);
  p.addHeld(4);
  assert.strictEqual(p.heldTotal, 9);
  assert.strictEqual(p.heldCount, 3);
  assert.strictEqual(p.heldAvgMs, 3);
});
check("profile folded: đếm đúng; giá trị lỗi bị bỏ qua", () => {
  const p = new StabilizeProfile();
  assert.strictEqual(p.foldedTotal, 0);
  p.addFolded();
  p.addFolded();
  assert.strictEqual(p.foldedTotal, 2);
  p.addDraw(-1);
  p.addDraw(NaN);
  p.addDraw(Infinity);
  assert.strictEqual(p.drawCount, 0);
  p.addHeld(-5);
  assert.strictEqual(p.heldCount, 0);
});
check("profile reset: xóa hết kể cả draw/held/folded; bucket cũ không đổi", () => {
  const p = new StabilizeProfile();
  p.add(10);
  p.addCapture(2);
  p.addSearch(3);
  p.addRing(1);
  p.addOffscreen(4);
  p.addDraw(5);
  p.addHeld(6);
  p.addFolded();
  p.reset();
  assert.strictEqual(p.total, 0);
  assert.strictEqual(p.count, 0);
  assert.strictEqual(p.captureTotal, 0);
  assert.strictEqual(p.searchTotal, 0);
  assert.strictEqual(p.ringTotal, 0);
  assert.strictEqual(p.offscreenTotal, 0);
  assert.strictEqual(p.drawTotal, 0);
  assert.strictEqual(p.drawCount, 0);
  assert.strictEqual(p.heldTotal, 0);
  assert.strictEqual(p.heldCount, 0);
  assert.strictEqual(p.foldedTotal, 0);
});

// 4. Nhãn rVFC vẫn là chính (khóa lại đề xuất T10-250 — parent chưa quyết).
check("label: rVFC thắng khi có (khóa đề xuất làm nhãn chính)", () => {
  const l = stabilizePickDrawLabel(59, 60, 60);
  assert.strictEqual(l.frameIdx, 60);
  assert.strictEqual(l.source, "rvfc");
});
check("label: tick khi cả hai null (fallback cũ giữ nguyên)", () => {
  const l = stabilizePickDrawLabel(59, null, null);
  assert.strictEqual(l.frameIdx, 59);
  assert.strictEqual(l.source, "tick");
});

// 5. Estimator không đổi (khóa lại sau khi thêm fold/profile/label).
check("estimator 128×72: khôi phục đúng dịch ±1px, 4 hướng", () => {
  const W = STABILIZE_ESTIMATE_W;
  const H = STABILIZE_ESTIMATE_H;
  const base = new Float64Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      base[y * W + x] = (x * 7 + y * 13) % 97 + 30 * Math.sin(x * 0.7) * Math.cos(y * 0.5);
    }
  }
  for (const [dx, dy] of [[3, 2], [-4, 1], [2, -3], [0, 0]] as const) {
    const moved = new Float64Array(W * H);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const sx = Math.min(W - 1, Math.max(0, x - dx));
        const sy = Math.min(H - 1, Math.max(0, y - dy));
        moved[y * W + x] = base[sy * W + sx];
      }
    }
    const est = estimateTranslation(base, moved, W, H);
    assert.ok(est !== null, `est null cho dịch (${dx},${dy})`);
    assert.ok(Math.abs(est.dx - dx) <= 1, `dx ${est.dx} ≠ ${dx}`);
    assert.ok(Math.abs(est.dy - dy) <= 1, `dy ${est.dy} ≠ ${dy}`);
    assert.ok(est.confidence >= 0.5, `confidence ${est.confidence} < 0,5`);
  }
});

console.log(`stabilizePreview251P1.test.ts: ${n}/${n} PASS`);
