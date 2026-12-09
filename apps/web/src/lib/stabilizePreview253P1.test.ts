// stabilizePreview253P1.test.ts — Phase 9 đợt 253, luồng P1: stabilize
// parity phase 9 (bàn giao (m)-252, parent quyết):
// (1) A/B NHÃN VALIDITY (rVFC vs tick): cờ STABILIZE_LABEL_FORCE ép nguồn
// nhãn — null = tự động (rVFC > ct-fresh > tick, hành vi 250), "tick" =
// ép nhãn tick (bỏ qua rVFC + ct-fresh), "rvfc" = ép rVFC (rơi về tick
// khi chưa có callback). Run A = null, run B = "tick", cùng probe plan.
// (6) BLUR NỬA ĐỘ PHÂN GIẢI (bal/off 252 = 0,39×): cờ
// STABILIZE_BLUR_HALF_RES + helper stabilizeBlurHalfGeometry (hình học
// nửa res cho lớp blur trên đường gộp).
// (7) CAPTURE TÁCH READBACK/LUMA: StabilizeProfile thêm 2 bucket con
// captureReadback (drawImage+getImageData) + captureLuma (luma U8).
// (3) 1080: KHÔNG đổi estimator — bench offline 253 chứng minh estimator
// 1080 tốt như 720 (err 0,21–0,24px); số 2,0–2,7px ở 251/252 là do
// exp-traj252 dùng GT 720 cho cả 1080 (sửa ở exp-traj253, không sửa code).
//
// Chạy bằng esbuild bundle (mẫu đợt 245–252, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview253P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round253-p1/stabilizePreview253P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round253-p1/stabilizePreview253P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_BLUR_HALF_RES,
  STABILIZE_ESTIMATE_H,
  STABILIZE_ESTIMATE_W,
  STABILIZE_FOLD_BLUR_OFFSCREEN,
  STABILIZE_LABEL_FORCE,
  StabilizeProfile,
  estimateTranslation,
  stabilizeBlurHalfGeometry,
  stabilizePickDrawLabel,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} — ${name}`);
}

// 1. Ép nhãn tick: bỏ qua cả rVFC lẫn ct-fresh (A/B validity, run B).
check("label force tick: ép tick dù rVFC + ct-fresh đều có", () => {
  const l = stabilizePickDrawLabel(59, 60, 61, "tick");
  assert.strictEqual(l.frameIdx, 59);
  assert.strictEqual(l.source, "tick");
});
check("label force tick: ép tick khi rVFC null", () => {
  const l = stabilizePickDrawLabel(59, null, 61, "tick");
  assert.strictEqual(l.frameIdx, 59);
  assert.strictEqual(l.source, "tick");
});

// 2. Ép nhãn rvfc: dùng rVFC khi có, rơi về tick khi chưa có callback.
check("label force rvfc: dùng rVFC khi có", () => {
  const l = stabilizePickDrawLabel(59, 60, 61, "rvfc");
  assert.strictEqual(l.frameIdx, 60);
  assert.strictEqual(l.source, "rvfc");
});
check("label force rvfc: rơi về tick khi rVFC null (không dùng ct-fresh)", () => {
  const l = stabilizePickDrawLabel(59, null, 61, "rvfc");
  assert.strictEqual(l.frameIdx, 59);
  assert.strictEqual(l.source, "tick");
});

// 3. Force null: thứ tự ưu tiên cũ giữ nguyên (rVFC > ct-fresh > tick).
check("label force null: rVFC thắng khi có", () => {
  const l = stabilizePickDrawLabel(59, 60, 61, null);
  assert.strictEqual(l.frameIdx, 60);
  assert.strictEqual(l.source, "rvfc");
});
check("label force null: ct-fresh khi rVFC null", () => {
  const l = stabilizePickDrawLabel(59, null, 61, null);
  assert.strictEqual(l.frameIdx, 61);
  assert.strictEqual(l.source, "ct-fresh");
});
check("label force null: tick khi cả hai null", () => {
  const l = stabilizePickDrawLabel(59, null, null, null);
  assert.strictEqual(l.frameIdx, 59);
  assert.strictEqual(l.source, "tick");
});
check("label force undefined: giống null (mặc định)", () => {
  const l = stabilizePickDrawLabel(59, 60, 61);
  assert.strictEqual(l.frameIdx, 60);
  assert.strictEqual(l.source, "rvfc");
});

// 4. Cờ mặc định: label auto, blur nửa res BẬT (parent-253 quyết FINAL —
// (b)-253: STABILIZE_BLUR_HALF_RES=true GIỮ làm FINAL), blur-overlay TẮT.
// 254: test này viết khi cờ = true (trạng thái cuối đợt). Trong lúc chạy
// đối chứng run A (cờ tạm false) thì bộ test chạy ở trạng thái cuối đợt.
check("cờ mặc định: LABEL_FORCE null, BLUR_HALF_RES true (FINAL parent-253), FOLD_BLUR_OFFSCREEN false", () => {
  assert.strictEqual(STABILIZE_LABEL_FORCE, null);
  assert.strictEqual(STABILIZE_BLUR_HALF_RES, true);
  assert.strictEqual(STABILIZE_FOLD_BLUR_OFFSCREEN, false);
});

// 5. Profile: 2 bucket con capture (readback vs luma).
check("profile capture split: readback + luma cộng dồn + trung bình riêng", () => {
  const p = new StabilizeProfile();
  p.addCaptureReadback(2);
  p.addCaptureReadback(4);
  p.addCaptureLuma(1);
  p.addCaptureLuma(3);
  assert.strictEqual(p.captureReadbackTotal, 6);
  assert.strictEqual(p.captureReadbackCount, 2);
  assert.strictEqual(p.captureReadbackAvgMs, 3);
  assert.strictEqual(p.captureLumaTotal, 4);
  assert.strictEqual(p.captureLumaCount, 2);
  assert.strictEqual(p.captureLumaAvgMs, 2);
  // Bucket capture tổng (cũ) không bị ảnh hưởng bởi 2 bucket con.
  assert.strictEqual(p.captureTotal, 0);
  assert.strictEqual(p.captureCount, 0);
});
check("profile capture split: bỏ qua giá trị lỗi (âm/NaN), reset xóa hết", () => {
  const p = new StabilizeProfile();
  p.addCaptureReadback(-1);
  p.addCaptureReadback(NaN);
  p.addCaptureLuma(-5);
  p.addCaptureLuma(Infinity);
  assert.strictEqual(p.captureReadbackTotal, 0);
  assert.strictEqual(p.captureReadbackCount, 0);
  assert.strictEqual(p.captureLumaTotal, 0);
  assert.strictEqual(p.captureLumaCount, 0);
  p.addCaptureReadback(2);
  p.addCaptureLuma(1);
  p.reset();
  assert.strictEqual(p.captureReadbackTotal, 0);
  assert.strictEqual(p.captureReadbackCount, 0);
  assert.strictEqual(p.captureLumaTotal, 0);
  assert.strictEqual(p.captureLumaCount, 0);
  assert.strictEqual(p.captureReadbackAvgMs, 0);
  assert.strictEqual(p.captureLumaAvgMs, 0);
});

// 6. Hình học blur nửa res: cùng hình học zoom/shift như overlay 252
// (dx = -zx + shift, kích thước dw*zoom) nhưng chia 2 (canvas nửa res).
check("blur half geometry: zoom 1.023 + shift (10,-5) trên 1449x815", () => {
  const g = stabilizeBlurHalfGeometry(1449, 815, 1.023, 10, -5);
  // zx = 1449*0.023/2 = 16.6635 → x = (-16.6635+10)/2 = -3.33175
  // zy = 815*0.023/2 = 9.3725 → y = (-9.3725-5)/2 = -7.18625
  assert.ok(Math.abs(g.x - -3.33175) < 1e-9, `x=${g.x}`);
  assert.ok(Math.abs(g.y - -7.18625) < 1e-9, `y=${g.y}`);
  assert.ok(Math.abs(g.w - 741.1635) < 1e-9, `w=${g.w}`);
  assert.ok(Math.abs(g.h - 416.8725) < 1e-9, `h=${g.h}`);
});
check("blur half geometry: zoom 1 + shift 0 → nửa letterbox tại (0,0)", () => {
  const g = stabilizeBlurHalfGeometry(1280, 720, 1, 0, 0);
  assert.deepStrictEqual(g, { x: 0, y: 0, w: 640, h: 360 });
});

// 7. Khóa hồi quy: estimator vẫn lưới bàn cờ 5 block (không đổi ở 253).
check("estimator vẫn 5 block trên dịch tổng hợp (2,1)", () => {
  const W = STABILIZE_ESTIMATE_W;
  const H = STABILIZE_ESTIMATE_H;
  const base = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      base[y * W + x] = (Math.round((x * 7 + y * 13) % 97 + 30 * Math.sin(x * 0.7) * Math.cos(y * 0.5)) % 256 + 256) % 256;
    }
  }
  const curr = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const sx = Math.min(W - 1, Math.max(0, x - 2));
      const sy = Math.min(H - 1, Math.max(0, y - 1));
      curr[y * W + x] = base[sy * W + sx];
    }
  }
  const est = estimateTranslation(base, curr, W, H);
  assert.ok(est !== null);
  assert.strictEqual(est.blocksUsed, 5);
  assert.strictEqual(est.dx, 2);
  assert.strictEqual(est.dy, 1);
});

console.log(`stabilizePreview253P1.test.ts: ${n}/${n} PASS`);
