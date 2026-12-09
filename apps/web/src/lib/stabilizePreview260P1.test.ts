// stabilizePreview260P1.test.ts — Phase 9 đợt 260, luồng P1: sửa gốc bước
// lùi −3 frame hệ thống ở ~2,0–2,2 s (nợ 259 §3.2/§8.2).
//
// CHẨN ĐOÁN (diag-260, probe-260 ghi nhãn vào mọi drop + tailFull 40 entry):
// - Ở cuối MỌI lượt phát t2, nhãn rVFC chạy trước currentTime đúng +3 frame
//   (stab10/15-t2: tick/ct=64, rvfc=67) tới +4 frame (static p8: tick/ct=65,
//   rvfc=69); tick/ct đồng thời LÙI 1 frame (65→64, 66→65) sau pause.
// - Tick đổi nguồn nhãn rVFC → ct-fresh được quan sát trực tiếp (static
//   p6→p7: prevLab tick 118/rvfc 117/ct 118 src rvfc → lab tick 116/rvfc
//   null/ct 116 src ct-fresh): nhãn hiệu dụng lùi đúng bằng độ lệch rVFC−ct.
// - 259: 13 bản ghi gap −3 (64←67, 60←63), 7 sự kiện riêng, đều ở t2 —
//   chính là tick sau pause nhãn 64 trong khi prevFrameIdx còn 67 (rvfc).
// SỬA: dung sai bước lùi 2 → 4 frame (STABILIZE_RESEED_MAX_BACKSTEP_FRAMES),
// bao đúng độ lệch nhãn tối đa đo được (+4); seek lùi thật ≥5 frame mới
// reseed. Nhánh giữ jitter-hold (preview.tsx) và helper dùng chung hằng.
//
// Chạy bằng esbuild bundle (mẫu đợt 245–259, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview260P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round260-p1/stabilizePreview260P1.test.cjs \
//     --alias:@repo-1/video-spec=/home/hatch/workspace/repo-1/packages/video-spec/src/index.ts \
//     && node /tmp/round260-p1/stabilizePreview260P1.test.cjs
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

// 1. Hằng dung sai mặc định = 4 frame (độ lệch nhãn tối đa đo được ở diag-260).
check("cờ mặc định: STABILIZE_RESEED_MAX_BACKSTEP_FRAMES = 4", () => {
  assert.strictEqual(STABILIZE_RESEED_MAX_BACKSTEP_FRAMES, 4);
});

// 2. Bước lùi 3 frame (ca 259: 64←67, 60←63 — tick sau pause đổi nguồn
// nhãn, rvfc 67 → ct-fresh 64) → KHÔNG reseed.
check("bước lùi 3 frame (64←67, 60←63 — ca 259) → KHÔNG reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 67, 64), false);
  assert.strictEqual(stabilizeShouldReseed(true, 63, 60), false);
});

// 3. Bước lùi 4 frame (ca diag-260 static p8: rvfc 69 vs ct 65 — lệch
// tối đa đo được) → KHÔNG reseed (ranh giới trên của dung sai).
check("bước lùi 4 frame (65←69 — lệch tối đa diag-260) → KHÔNG reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 69, 65), false);
});

// 4. Bước lùi 5 frame (vượt dung sai — seek lùi thật) → reseed.
check("bước lùi 5 frame (60←65) → reseed (seek lùi thật)", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 65, 60), true);
});

// 5. Lùi sâu (về đầu clip) → reseed (không đổi so với 259).
check("lùi sâu (10←60) → reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 60, 10), true);
});

// 6. Ca diag-260 đầy đủ: tick cuối lượt phát p1 (rvfc 67, tick/ct 64) rồi
// tick sau pause nhãn 64 — hai lần liên tiếp đều KHÔNG reseed (quỹ đạo
// giữ nguyên qua cửa sổ snap-back sau pause).
check("ca diag-260: lùi 3 frame hai lần liên tiếp (64←67 ×2) → KHÔNG reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 67, 64), false);
  assert.strictEqual(stabilizeShouldReseed(true, 67, 64), false);
});

// 7. Lùi 1–2 frame (ca 258/259) vẫn KHÔNG reseed — hồi quy 259 giữ nguyên.
check("lùi 1–2 frame (97←98, 67←69) → KHÔNG reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 98, 97), false);
  assert.strictEqual(stabilizeShouldReseed(true, 69, 67), false);
});

// 8. Nhãn trùng frame → KHÔNG reseed (không đổi).
check("nhãn trùng frame (60←60) → KHÔNG reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 60, 60), false);
});

// 9. Tiến trong giới hạn (1..60) → KHÔNG reseed; tiến > 60 → reseed.
check("tiến 1/60 → KHÔNG reseed; tiến 61 → reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 60, 61), false);
  assert.strictEqual(stabilizeShouldReseed(true, 0, 60), false);
  assert.strictEqual(stabilizeShouldReseed(true, 0, 61), true);
});

// 10. Chưa có luma trước → reseed (không đổi).
check("chưa có luma trước → reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(false, -1, 0), true);
  assert.strictEqual(stabilizeShouldReseed(false, 67, 64), true);
});

// 11. Đầu vào không hợp lệ → reseed (không đổi).
check("đầu vào không hợp lệ (NaN / prev âm) → reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, -1, 5), true);
  assert.strictEqual(stabilizeShouldReseed(true, 60, Number.NaN), true);
});

// 12. Dung sai tùy chỉnh vẫn hoạt động: maxBackstep=2 khôi phục hành vi
// 259 (lùi 3 → reseed); maxBackstep=0 khôi phục hành vi cũ (lùi 1 → reseed).
check("maxBackstep=2: lùi 3 → reseed (hành vi 259); maxBackstep=0: lùi 1 → reseed", () => {
  assert.strictEqual(stabilizeShouldReseed(true, 67, 64, 60, 2), true);
  assert.strictEqual(stabilizeShouldReseed(true, 67, 64, 60, 4), false);
  assert.strictEqual(stabilizeShouldReseed(true, 98, 97, 60, 0), true);
});
