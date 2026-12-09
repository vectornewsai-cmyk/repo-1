// stabilizePreview259P1.test.ts — Phase 9 đợt 259, luồng P1: sửa gốc
// tracked=1 (nợ 258 §3.1/§8.2) + ổn định A/B.
//
// (1) DUNG SAI BƯỚC LÙI NHÃN FRAME: sau khi pause, nhãn frame hiệu dụng
// (rVFC/ct-fresh) giật lùi ±1–2 frame giữa các tick và BẤT KỲ bước lùi
// nào cũng xóa toàn bộ quỹ đạo (reseed về 1 mẫu — bằng chứng trajDiag
// đợt 258: run B stab10@3 `97←98 gap -1`; run C stab6 `63←64 gap -1`,
// bal@2 `67←68 gap -1` ×2; shaky1080/bal run B cả 3 attempt đều dính
// → INVALID). Quy tắc mới (stabilizeShouldReseed): bước lùi 0..2 frame
// = jitter sau pause — GIỮ quỹ đạo; chỉ reseed khi chưa có luma trước,
// lùi > 2 frame (seek lùi thật), hoặc tiến > 60 frame (seek xa).
// (2) Hằng dung sai mặc định = 2 frame.
//
// Chạy bằng esbuild bundle (mẫu đợt 245–256, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview259P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round259-p1/stabilizePreview259P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round259-p1/stabilizePreview259P1.test.cjs
import assert from "node:assert";
import {
  STABILIZE_RESEED_MAX_BACKSTEP_FRAMES,
  stabilizeShouldReseed,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  fn();
  n++;
  console.log(`ok ${n} — ${name}`);
}

// 1. Hằng dung sai mặc định = 4 frame — ĐỔI Ở ĐỢT 260 (xem test 260):
// bằng chứng diag-260: rVFC chạy trước currentTime +3/+4 frame ở cuối lượt
// phát, tick đổi nguồn nhãn lùi đúng bằng độ lệch đó (64←67, 60←63).
// Giá trị cũ 2 (bằng chứng 258: giật ±1–2 frame) không bao được −3.
check("cờ mặc định: STABILIZE_RESEED_MAX_BACKSTEP_FRAMES = 4 (đổi ở 260, cũ 2)", () => {
  assert.strictEqual(STABILIZE_RESEED_MAX_BACKSTEP_FRAMES, 4);
});

// 2. Chưa có luma trước (frame đầu / đổi clip) → reseed.
check("chưa có luma trước → reseed (dù effFrameIdx bất kỳ)", () => {
  assert.strictEqual(stabilizeShouldReseed(false, -1, 0), true);
  assert.strictEqual(stabilizeShouldReseed(false, 60, 61), true);
  assert.strictEqual(stabilizeShouldReseed(false, 98, 97), true);
});

// 3. Bước lùi 1 frame (ca 258: run B stab10@3 `97←98 gap -1`) → KHÔNG reseed.
check("bước lùi 1 frame (97←98) → KHÔNG reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 98, 97), false);
});

// 4. Bước lùi 2 frame (ca 258: run B shaky1080/bal `67←69 gap -2`,
// run C stab21@1 `43←45 gap -2`) → KHÔNG reseed.
check("bước lùi 2 frame (67←69, 43←45) → KHÔNG reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 69, 67), false);
  assert.strictEqual(stabilizeShouldReseed(true, 45, 43), false);
});

// 5. Nhãn trùng frame (vẽ lại cùng frame) → KHÔNG reseed.
check("nhãn trùng frame (60←60) → KHÔNG reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 60, 60), false);
});

// 6. Bước lùi 3 frame — ĐỔI Ở ĐỢT 260: trước đây (dung sai 2) → reseed;
// nay (dung sai 4, bằng chứng diag-260: 64←67) → KHÔNG reseed (jitter
// nhãn sau pause, không phải seek lùi thật). Ranh giới reseed nay là 5.
check("bước lùi 3 frame (64←67, ca 259/diag-260) → KHÔNG reseed (đổi ở 260)", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 67, 64), false);
  assert.strictEqual(stabilizeShouldReseed(true, 63, 60), false);
});

// 7. Lùi sâu (seek lùi thật, vd về đầu clip) → reseed.
check("lùi sâu (10←60) → reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 60, 10), true);
});

// 8. Tiến trong giới hạn (1..60 frame — tick thưa trên VM) → KHÔNG reseed.
check("tiến 1 frame (60→61) và tiến 60 frame (0→60) → KHÔNG reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 60, 61), false);
  assert.strictEqual(stabilizeShouldReseed(true, 0, 60), false);
});

// 9. Tiến > 60 frame (seek xa, ~2 s @30fps) → reseed.
check("tiến 61 frame (0→61) → reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 0, 61), true);
});

// 10. Ca 258 đầy đủ: run C bal@2 `67←68 gap -1` hai lần liên tiếp →
// cả hai lần đều KHÔNG reseed (quỹ đạo giữ nguyên qua 2 tick giật).
check("ca 258: lùi 1 frame hai lần liên tiếp (67←68 ×2) → KHÔNG reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 68, 67), false);
  assert.strictEqual(stabilizeShouldReseed(true, 68, 67), false);
});

// 11. Đầu vào không hợp lệ → reseed (an toàn: ước lượng lại từ đầu).
check("đầu vào không hợp lệ (NaN / prev âm) → reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, -1, 5), true);
  assert.strictEqual(stabilizeShouldReseed(true, 60, Number.NaN), true);
  assert.strictEqual(stabilizeShouldReseed(true, Number.NaN, 61), true);
});

// 12. Dung sai tùy chỉnh: maxBackstep=0 khôi phục hành vi cũ
// (bất kỳ bước lùi nào cũng reseed) — khóa để không ai vô tình đổi.
check("maxBackstep=0: lùi 1 frame → reseed (hành vi cũ)", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 98, 97, 60, 0), true);
  assert.strictEqual(stabilizeShouldReseed(true, 60, 60, 60, 0), false);
});
