# PHASE9_ROUND310_P1_LIMITS — P1-310 (Editing Core — H1 arm AX / B-verify / tone / FPS)

Đợt 310 mở sched 02:35:51Z 16/12/2026; FREEZE 04:35Z; hạn cứng
05:35Z. P1-310 (§14.2(j)(q)-309): H1 arm khác mọi trục đã đóng;
Q 15,62 tốt nhất; cờ false giữ nguyên + B-verify/tone/FPS;
nộp đủ 3 cờ trước FREEZE. Boot đầu lane
11f004e3-7921-444b-8888-b805e0310888 (uptime -s 01:53:24Z,
không đổi tới cuối lane). Kit clone + proto310 ghi 02:38–02:39Z
khi gate CLEAR quan sát trực tiếp; DECODE marker quan sát
BLOCKED 02:41:50Z, CLEAR 03:37:52Z. PREREGISTRATION
round310-p1/PREREG-310.md TRƯỚC run browser đầu tiên (sau bench
offline tươi).

## §0. Verdict
- **Arm AX (Q + CLAHE tile 16×12 clip 2,0) — BÁC theo prereg.
  H1 VẪN MỞ, Q 15,62 vẫn tốt nhất.** Trục cân bằng histogram
  cục bộ không nằm trong danh sách đã đóng (q)-309. Pooled OLD
  stab10 **17,21** (sd 1,11, khoảng 16,18–18,39, **n=3** —
  rep1 stab10 cả 3 INVALID tracked<8 dưới load cực nặng,
  rep2 mean 17,21) vs bar ≤15, vs Q 15,62 (**+1,59**);
  stab9v pooled **16,71** tệ hơn Q 15,54; bal 16,00.
  **INVALID chính = 3** (rep1 t1/t2/t3; rep2 17/17) — cũng
  vượt cổng INVALID≤1. Offline gap2 tốt (10,82/13,27) không
  chuyển thành MAE browser; caveat đăng ký trước (gap5 snap
  xấu 13,50 + tiền lệ offline tốt browser bác) nhất quán.
  Search AX rep2 8,84 ms/lần (rẻ, không sập FPS như Gabor).
  Trục CLAHE tile16×12 clip2 đóng ở dạng này.
  Cờ `STABILIZE_CLAHE_AX=false`; mọi cờ arm khác false (kiểm
  trực tiếp: chỉ BLUR_HALF_RES=true như cũ);
  stabilizePreview.ts md5 a9b0387b (code AX mới, cờ tắt).
- **B-verify — HOÀN THÀNH nhưng stab10 NGOÀI DẢI.** B main rep1
  (retry sau probe attempt1 exit 2 gate chặn) exit 0, 17/17:
  static OLD **2,0368** (trong 2,037±0,001), stab10 mean
  **20,58** (20,370/24,512/16,868 — **ngoài dải 16,69–19,46**),
  stab9v 18,58, bal 22,67. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 B (trùng bundle B 288–309, code
  AX tree-shake khi cờ false). **Đề xuất KHÔNG cộng HỢP chính**
  34 run/≈18,59 (ngoài dải + load nặng); parent/P4 quyết.
- **Tone — ĐẠT (a/b trên dist Dv4FYc5Y, cổng 5393/5394).**
  Stereo max ngoài cửa sổ đầu **0,047765 dB** ≤ 0,055 (0/28
  vượt); vid max **0,037312 dB** ≤ 0,12 (0/14); UI 5/5 cả hai.
- **FPS — 0 run sạch mới.** AX rep1 off 1,25 / rep2 off 11,21 /
  B off 9,34 — cả ba <18 không sạch dưới load; không tỉ lệ
  sạch mới, pooled chính parent/P4 quyết. Vẫn KHÔNG ĐẠT 1,00×.

## §1. PREREGISTRATION arm AX (tóm tắt, PREREG-310.md)
Nền Q nguyên vẹn; chỉ đổi estimateTranslation:
stabilizeClaheTranslation (CLAHE tile 16×12 clip 2,0, nội suy
song tuyến tính tâm tile, rồi block SAD bàn cờ 20×18 ±12 trung
vị nguyên vẹn; texture luma gốc <1,0 → (0,0) confidence 0,
null → fallback block cũ). Tile/clip khóa trước browser
(proto310: CLAHE cân bằng nhất họ bilateral/aniso/guided/
Kirsch/ZNCC/accel-clamp/all10/maxShift16). Bench offline tươi
310 (bench-310.mjs, hàm source thật, gate CLEAR 03:38:33Z):
baseQ gap1 11,63/20,56, gap2 18,44/21,38, gap5 11,71/17,69;
**AX gap1 11,74/16,27 drift 15,3, gap2 10,82/13,27, gap5
13,50/17,80**; chi phí 920 ms vs baseQ 786 ms/255 cặp.
Caveat gap5 snap xấu + tiền lệ offline tốt browser bác.
Tiêu chí: ĐẠT ≤15 INVALID≤1; TỐT HƠN Q <15,62 stab9v≤15,54;
BÁC ≥15,62; pooled rep1+rep2 main-only (DECODE ăn giờ),
không chọn rep/tile/clip lại.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts`: thêm
   STABILIZE_CLAHE_AX=false + TILE_W=16/TILE_H=12/CLIP=2 +
   stabilizeClaheFrame + stabilizeClaheTranslation + nhánh
   estimateTranslation trước GABOR_AW (texture<1,0 → (0,0)
   conf 0; null → fallback block). md5 a9b0387b.
2. `apps/web/src/lib/stabilizePreview310P1.test.ts` mới, 4 check:
   cờ CLAHE_AX + mọi cờ arm cũ false, tile/clip; khung CLAHE
   đúng khổ [0,255] + giống hệt dịch 0, hỏng null; khôi phục
   dịch (2,−1) trong 1px, cờ tắt estimate nguyên; dịch ngược
   đổi dấu + kẹp ±maxShift + khung phẳng.

## §3. Số đo arm AX
Bundle AX staging `index-yUZWKqBS.js` 1.864.692 B (build exit 0,
COPY_DIST=0).
- AX rep1 main-only 03:39:32–03:48:17Z exit 0 (probe MAIN
  exit 1, **7/17**): stab10 t1/t2/t3 đều INVALID tracked<8
  (paints ~0,4–1,0/s dưới load), stab15 20,42 (chỉ t3),
  stab21 18,56 (chỉ t3), bal 16,86 (chỉ t3), none 16,81;
  static INVALID; FPS off 1,25 không sạch, stab 1,25.
- AX rep2 main-only 03:48:27–03:54:40Z exit 0 (probe MAIN
  exit 0, 17/17): stab10 mean 17,21 (17,058/18,385/16,179),
  stab15 15,85, stab21 15,23, bal 15,71, none 13,59;
  static OLD 2,0376; FPS off 11,21 không sạch, stab 6,34
  tỉ lệ 0,57, search 8,84 ms/lần.
- Pooled (means-310-p1.py exit 0): stab10 **17,21** (sd 1,11,
  n=3), stab9v **16,71**, bal 16,00. INVALID chính 3.

## §4. B-verify / tone / FPS
- B attempt1 probe MAIN exit 2 gate chặn ~03:56:51Z (dừng
  ngay, không merge/compare; log attempt1 bị retry ghi đè —
  tự khai §6); retry main-only 03:57:16–04:02:08Z exit 0,
  17/17: static 2,0368, stab10 20,58 **NGOÀI dải**, stab9v
  18,58, bal 22,67; bundle Dv4FYc5Y 1.863.604 B. FPS off
  9,34 không sạch (tỉ lệ 1,86 dưới load, không dùng).
- Tone a 04:02:47–04:03:37Z, b 04:03:41–04:04:34Z,
  analyze/max exit 0: stereo max 0,047765 dB 0/28, vid max
  0,037312 dB 0/14, UI 5/5+5/5.
- FPS 0 run sạch mới (off 1,25/11,21/9,34 đều <18).

## §5. Kiểm chứng độc lập
- Unit tests run-tests310.sh 03:38:51–03:39:18Z: test 310
  4 PASS, hồi quy 245–310 PASS trừ 246 timing flaky dưới load
  (tỉ lệ 1,44× <2×; rerun riêng 03:39:25Z PASS 5,99×);
  tổng 382 ok-lines.
- Build exit 0 cả AX rep1/rep2/B staging; tsc không chạy riêng
  đợt này (build vite + esbuild tests PASS) — không khẳng định
  tsc xanh.
- merge/compare/exp-traj/compare-OLD exit 0 AX rep1/rep2/B
  (main-only, không seek); means exit 0.

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên ghi-trong-cửa tự khai: 0.** Clone kit + proto310.py
  ghi 02:38–02:39Z khi gate CLEAR quan sát trực tiếp (trước
  marker quan sát BLOCKED 02:41:50Z). Trong cửa DECODE chỉ
  poll gate read-only; proto310 chỉ tính stdout, đã dừng
  (SIGTERM) để không tranh CPU với lane DECODE. Repo-1 không
  ghi gì trước GO 03:37:52Z. Mọi ghi sau GO gate-check
  `|| exit 1` cùng lệnh.
- B attempt1 probe exit 2 (gate chặn giữa build/probe) —
  run-B-rep1-stdout.log bị retry ghi đè, chỉ còn số grep
  trong phiên; scratch attempt1 không merge (đúng bài học
  DECODE 276). Tone cần symlink tone/web → apps/web (clone
  thiếu; đã tạo gate-checked). Manifest probe không ghi
  claheAX — cờ run xác minh qua log consts run310.sh grep
  verify (claheAX=true AX, false B). Load cực nặng sau GO
  (loadavg ~5–10) làm AX rep1 7/17 + B ngoài dải + FPS không
  sạch — ghi nguyên, không chọn lại rep/run.

## §7. Gate / boot / process redirect
Clone kit 02:38:09Z, proto 02:39:05Z (gate CLEAR), DECODE
BLOCKED quan sát 02:41:50Z, poll read-only, CLEAR 03:37:52Z,
patch 03:38:07Z, wiring+test 03:38:28Z, bench 03:38:33Z,
prereg 03:38:47Z, tests 03:38:51–03:39:18Z, AX rep1
03:39:32–03:48:17Z, AX rep2 03:48:27–03:54:40Z, B attempt1
gate-chặn ~03:56:51Z, B retry 03:57:16–04:02:08Z, tone
04:02–04:04Z, means 04:04:44Z. Không marker W1 hiện theo
gate-check của lane ngoài lần chặn B attempt1. Redirect đều
foreground gate-check cùng lệnh; không tee/process-substitution.
Boot đóng lane: 11f004e3 (uptime -s 01:53:24Z, không đổi).

## §8. File đổi / stage
Paths `phase9-round310-p1.txt` (NUL-delimited, 4 entry text):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview310P1.test.ts
- docs/PHASE9_ROUND310_P1_LIMITS.md
- docs/PHASE9_ROUND310_P1_LIMITS.md.done
LIMITS cũng nộp hidden_files/round310-p1/P1_LIMITS.md (+.done);
kit đo hidden_files/round310-p1/ không vào paths. KHÔNG push.

## §9. Bàn giao
H1 VẪN MỞ, Q 15,62 tốt nhất cách bar 0,62. Arm AX CLAHE
tile16×12 clip2 BÁC (pooled 17,21 n=3, +1,59 vs Q, INVALID
chính 3 dưới load — trục CLAHE đóng ở dạng này, search rẻ
8,84 ms/lần). B-310 hoàn thành nhưng stab10 20,58 NGOÀI dải
(static 2,0368) — đề xuất KHÔNG cộng HỢP chính 34/≈18,59,
parent/P4 quyết; FPS 0 run sạch mới. Tone ĐẠT
0,047765/0,037312 dB. Nộp trước FREEZE 04:35Z.
