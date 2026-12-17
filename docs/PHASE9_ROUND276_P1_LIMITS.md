# PHASE9_ROUND276_P1_LIMITS — P1-276 (Editing Core — H1 arm Q / B-verify / tone / FPS)

Đợt 276 mở 11:35:51Z 11/12/2026 (18:35:51 +07); FREEZE ~13:35:51Z;
hạn cứng 14:35:51Z. P1-276 (bàn giao (q)-275): (1) H1 arm tiếp theo
ngoài các trục đã đóng (sub-pixel P bác 17,94; gaussian/resolution
đã đóng; O 16,57 tốt nhất, cách bar 1,57); (2) B-verify; (3) tone +
FPS máy yên, tránh cửa DECODE/W1. PREREGISTRATION viết trong kit
(round276-p1/PREREG-276.md) TRƯỚC run đầu tiên. Mọi ghi repo-1 qua
`bash gate276.sh || exit 1` thật sự. Boot kiểm trực tiếp: uptime -s
11:30:26Z, boot_id 1dedbcc6-6fa4-4524-b496-597a6d432450 (reboot mới
sau khi parent đóng 275, #262 đã chết; không reboot thêm trong đợt
tới lúc đóng P1 12:40Z).

## §0. Verdict (ĐÓNG ~12:42Z — P1-276)

- **Arm Q (martingale-centered) — TỐT HƠN K/O theo prereg §1.3,
  CHƯA đạt bar. H1 VẪN MỞ nhưng khoảng cách thu hẹp.** Pooled OLD
  stab10 **15,62** (sd 2,58, khoảng 11,29–18,78, n=6; rep1 15,55,
  rep2 15,70) vs bar ≤15 (cách **0,62**), vs O 16,57 (**−0,95**),
  vs K 16,69 (−1,07), vs P 17,94 (−2,32). stab9v **15,54** (sd
  2,24, n=18) — tốt nhất từ trước tới nay (N 16,45, O 16,98);
  bal 15,73; stab15 15,98; stab21 15,01. Validity **0 INVALID /
  30 snapshot** (rep1 15 + rep2 15, main-only; seek rep1 bị DECODE
  chặn — xem §7). Theo §1.3: không đạt bar, không bác (pooled <
  K), đạt tiêu chí TỐT HƠN K/O (pooled < 16,57 VÀ stab9v ≤ 16,98
  VÀ INVALID ≤ 1). Arm tốt nhất mới là **Q 15,62**. Cờ
  `STABILIZE_MART_Q` giữ trong source, mặc định **false** (hành vi
  = baseline K/B); đề xuất parent cân nhắc bật mặc định hoặc arm
  kế tiếp trên nền Q (quyết định thuộc parent, P1 không tự flip).
- **B-verify — static ĐẠT neo, stab10 NGOÀI dải kỳ vọng.** B
  main-only: static **2,0377** (neo 2,037 ± 0,001 ✓), stab10
  26,04/25,29/17,29 (mean **22,87**, ngoài dải rep B 271–275
  16,69–19,46), stab9v 17,42, bal 16,49. Static khớp neo chứng
  minh object-fit fix vẫn MAE-neutral; stab10 rep này xấu bất
  thường trong khi stab15/21 (14,76/14,62) bình thường — nghi
  timing/tải lúc snapshot stab10 (delayMs bal 467, loadavg mở đầu
  thấp 1,05 nhưng rfMean stab 68,35 ms). Báo rõ theo prereg §2,
  không loại rep; pooled B theo means script = 18,72 (sd 3,50,
  n=39) sau khi thêm rep này — parent/P4 quyết số pooled B chính
  thức (tập HỢP (j)-275: 14 run 18,49 + rep này).
- **Tone — ĐẠT (2 lần a/b trên staging B CuMeiVAn).** Tone max
  **0,050499 dB, 0/28 ô vượt** ngưỡng 0,055; vid max 0,050016 dB,
  0/14 vượt 0,12; dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — KHÔNG ĐẠT 1,00×, không run sạch.** Off 13,92/14,89/11,40
  paints/s (Q rep1/rep2, B) đều < 18 (SẬP, loại khỏi tỉ lệ sạch);
  tỉ lệ thô stab/off 0,46/0,63/0,51. Pooled sạch giữ **8 run,
  0,64**.
- **Gate:** Q rep1 main xong 11:45:36Z trước DECODE; DECODE mở
  giữa phase seek (~11:46:19Z probe seek từ chối ghi đúng gate),
  GO trước 12:24:04Z (marker vắng lúc kiểm); không thấy W1-ACTIVE
  trong các lần kiểm 12:24–12:26Z và gate CLEAR mọi lần ghi sau
  GO. Chi tiết + ứng viên ghi kit trong DECODE ở §7 — P1 tự báo,
  P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm Q — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm Q = K + MARTINGALE-CENTERED (trục kernel/endpoint)
- Nền K (MODE=frame, STRIDE=2, NO_DELAY=true, STRIDE1=true,
  MIN_TRACKED=8, mọi cờ arm khác false, khổ ước lượng 128×72).
- Chỉ đổi smoothed ở nhánh hiển thị: thay trung bình nhân quả hộp
  đều [t−W, t] (W=smoothing/fps; stab10 W=0,333 s) bằng trung bình
  CÓ TÂM span 2W, nửa tương lai dự đoán bằng vị trí thô hiện tại
  (martingale): smoothed_Q = [∫_{t−W}^{t} raw + W·raw(t)]/(2W).
  Không delay; không đổi estimator/stride/gate/zoom. Cờ
  `STABILIZE_MART_Q` mặc định false (stabilizePreview.ts method
  `smoothedMartingaleCentered` + nhánh preview.tsx, observeCorrection
  như F/G). Áp bằng apply-patch276.py (neo khớp đúng 1 lần).
- Chạy pooled stab10/stab9v n=6 (rep1 all + rep2 main-only như
  K/L/M/N/O/P), báo vs bar ≤15 + validity.

### §1.2 Vì sao Q — bench offline trước khi đo browser
- bench-276-q.py (GT shaky720, target gauss-centered span21 σ5 ≈
  vidstab smoothing=10, estimator hoàn hảo, frame dày): residual
  smoothed-vs-target tại snapshot 30/60/90: causalBox10 (K/O/P)
  snapMean **10,18 px720**, mean20–140 5,02; causalBox21 12,69/
  8,01; **martHalf10 (Q) 4,43** (5,27/3,39/4,64), mean 3,97;
  oracle centered box21 2,43/2,12. Q thu ~56% residual snapshot
  của K, tiến gần oracle mà không cần delay/future thật.
- Các trục đã đóng không chạm residual này: estimator O/P
  (est_err nhỏ, MAE không đổi), gaussian/centered span10 + delay7
  + stride2 (F/G/M/N), W5 (H), delay0/stride1/minTracked (I/J/K/L).
  Delta GT nhiễu trắng loại dự đoán vận tốc; martingale (dự đoán
  vị trí = hiện tại) là dự đoán tối ưu cho random walk.
- CAVEAT ghi trước: bench frame dày + estimator hoàn hảo; browser
  tick thưa + drift có thể loãng lợi thế. Verdict chỉ căn cứ
  pooled MAE browser.

### §1.3 Tiêu chí phán (viết trước)
- ĐẠT bar: pooled stab10 ≤ 15 VÀ INVALID ≤ 1.
- TỐT HƠN K/O: pooled < O 16,57 VÀ stab9v ≤ O 16,98 VÀ INVALID ≤ 1.
- BÁC: pooled ≥ K 16,69. Chưa đạt bar → H1 vẫn MỞ.

### §1.4 Neo so sánh (pooled OLD)
B 18,49 (tập HỢP 14 run); J 16,93; K 16,69; L 18,60; M 17,01;
N 18,44; O 16,57 tốt nhất; P 17,94. stab9v K 18,19 / O 16,98 /
N 16,45 / P 18,11. Bar ≤15.

## §2. B-verify / tone / FPS — thiết kế
- B main-only (mọi cờ false gồm MART_Q, MIN_TRACKED=5): kỳ vọng
  static 2,037 ± 0,001; stab10 trong dải rep B 16,69–19,46.
  Ngoài dải → báo rõ.
- Tone a/b staging B, cổng 5393/5394, ngưỡng 0,055/0,12 dB.
  FPS chỉ run sạch (off ≥ 18) vào pooled sạch (8 run, 0,64).

## §3. Boot / bundle / kit / gate
- Boot btime 11:30:26Z, boot_id 1dedbcc6… (kiểm trực tiếp
  11:37Z + 12:40Z, không đổi). stabilizePreview.ts md5
  bf510ba3… trước patch → 3cc654bd… sau patch (cờ false; flip true
  chỉ trong run Q, B trả false — md5 cuối vẫn 3cc654bd…).
  preview.tsx fc77a247… → 230e9209… (import + nhánh Q).
- Kit round276-p1 copy chọn lọc từ round275-p1, đổi tên 275→276,
  thêm arm Q vào run276/means/probe; PREREG viết mới. Lỗi kit ghi
  rõ: manifest probe không có trường martQ (patch probe chưa tới
  object manifest cuối) — bằng chứng Q bật là const log trong
  run-Q-rep*.log (STABILIZE_MART_Q=true) + bundle staging riêng;
  means ban đầu KeyError Q + đọc nhầm dir rep1, đã sửa kit và chạy
  lại (số cuối khớp tính tay từ compare-OLD JSON).
- dist/ chung không copy (COPY_DIST=0 mọi run; dist vẫn
  index-CFSnJYnR.js md5 d642632c… lúc đóng P1).

## §4. Arm Q — số đo browser (OLD-method, pooled n=6)
- Patch áp 11:41:43Z sau GATE CLEAR; PREREG viết 11:41:22Z trước
  run đầu.
- Q rep1 11:41:49–11:46:24Z (loadavg mở đầu probe 5,76/3,29/1,55):
  main 17/17, seek bị DECODE chặn (exit 2, không ghi rgb seek),
  merge main-only 15 snap, bundle staging index-Ct86P1G9.js
  1.861.905 B md5 3016228f…, build exit 0. compare-OLD chạy lại
  sau GO 12:26:40Z exit 0: stab10 15,5812/16,6732/14,4044 (mean
  15,55); stab15 16,22; stab21 15,23; bal 14,68; static 2,0377;
  none 1,852. FPS off 13,92 vs stab10 6,44 (0,46×, không sạch).
- Q rep2 main-only 12:27:11–12:31:20Z (loadavg 4,60/2,30/2,08):
  17/17, cùng bundle Ct86P1G9/3016228f…. stab10
  17,0222/18,7822/11,2861 (mean 15,70); stab15 15,74; stab21
  14,79; bal 16,77; static 2,0371; none 13,6863. FPS off 14,89
  vs stab10 9,31 (0,63×, không sạch).
- Pooled Q (means-276-p1.py khớp tính tay): stab10 **15,6249**
  (sd 2,5821, n=6), stab15 15,98, stab21 15,0121, stab9v
  **15,539** (sd 2,2389, n=18), bal 15,7256.
- Validity: 0 INVALID/30 snapshot; settle rep1 exact 3/stable 12,
  rep2 exact 4/stable 11; minTracked=8 cả hai rep.
- Noise-control: static Q 2,0377/2,0371 = neo B (martingale trên
  khung tĩnh không dịch — khác sub-pixel P +0,27). Slot none rep2
  13,69 = B none 13,69 (cùng khung thô), rep1 1,85.
- exp-traj: est_err(used) stab10 rep1 1,109/0,678/0,468 px est;
  drift vẫn lớn (mean tới ~9 px720) nhưng MAE cải thiện đúng
  hướng bench offline — residual kernel là một phần gốc thật,
  phần còn lại (cách bar 0,62) nghi drift/timing khung vẽ.

## §5. B-verify + tone + FPS
- B main-only 12:31:40–12:35:55Z (mọi cờ false, MIN_TRACKED=5):
  17/17, bundle staging index-CuMeiVAn.js 1.862.175 B md5
  9cbbd2bf…, build exit 0. stab10 26,0401/25,2921/17,2894 (mean
  22,87 — NGOÀI dải kỳ vọng, xem §0); stab15 14,76; stab21 14,62;
  stab9v 17,42; bal 16,49; static **2,0377**; none 13,6863. FPS
  off 11,40 vs stab10 5,86 (0,51×, không sạch).
- Pooled B means script: 18,72 (sd 3,50, n=39). Tập HỢP P4 chưa
  đếm lại rep này — parent/P4 quyết.
- Tone a 12:36:18Z + b 12:37:09Z trên tone/web/dist = staging B
  CuMeiVAn/9cbbd2bf… (cổng 5393/5394): PASS 5/5 UI cả hai.
  max276.py (a,b): tone max **0,050499 dB** (a, stereo-mp3-steps
  pan −0,5 R), 0/28 vượt 0,055; vid max **0,050016 dB**, 0/14
  vượt 0,12; loop-wrap 0; analyze dropout thực [0,0]. So 275
  0,047148 — cùng dải, audio không đổi.
- FPS: 0 run sạch (off < 18 cả 3 run); pooled sạch giữ 8/0,64.

## §6. Kiểm chứng độc lập
- tsc --noEmit exit 0 (12:39–12:40Z, source cuối mọi cờ arm
  false, MODE=frame, STRIDE=2).
- Unit stabilize 245–269 + 276 mới (22 suite, run-tests276.sh):
  **22/22 PASS**, TOTAL-OK-LINES 238, FAIL=0. Test 276 (6 check):
  cờ false, hằng, ramp trễ W/2, Q dẫn causal 2,5 px, bước nhảy,
  W≤0/rỗng.
- Build vite exit 0 cả 3 run (Q rep1/rep2, B). Không copy dist.

## §7. Gate / reboot / kỷ luật
- 11:40:51Z GATE CLEAR dựng kit; 11:41:43Z CLEAR áp patch; Q rep1
  main xong 11:45:36Z trước DECODE.
- DECODE-MEASURING lên giữa seek Q rep1: probe seek từ chối ghi
  rgb lúc 11:46:19Z (gate trong probe hoạt động). **P1 tự báo ứng
  viên:** run276.sh sau seek exit 2 vẫn tự chạy merge/compare/
  exp-traj/compare-OLD/compare-seek trong kit round276-p1 trong
  lúc marker DECODE còn lên (11:46:19–11:46:24Z; compare và
  compare-OLD exit 1 do gate, nhưng merge/exp-traj/log có ghi kit).
  Repo-1 không ghi trong cửa (compare-OLD tự chặn). P3/T4 quét độc
  lập quyết F hay caveat; bài học: run script nên dừng sau probe
  bị gate chặn thay vì chạy tiếp bước hậu xử lý.
- Từ 11:46:24Z P1 chỉ đọc marker (sleep + ls/test), không ghi
  file, không báo cáo giữa chừng. DECODE vắng lúc kiểm 12:24:04Z;
  kiểm W1 12:24:31–12:26:37Z không thấy W1-ACTIVE; gate CLEAR
  12:24:27Z. Mọi ghi sau GO qua gate276.sh || exit 1 trong cùng
  lệnh (compare-OLD Q rep1, run Q rep2/B tự gate, tone, means,
  tests, tsc, LIMITS/paths/.done).
- Không reboot trong đợt (boot_id không đổi 11:37→12:40Z).

## §8. File đổi + stage
- Repo-1 đổi: `apps/web/src/lib/stabilizePreview.ts` (cờ + method
  martingale, mặc định false) + `apps/web/src/preview.tsx` (import
  + nhánh Q) + `apps/web/src/lib/stabilizePreview276P1.test.ts`
  (mới) + `docs/PHASE9_ROUND276_P1_LIMITS.md` (+ .done). Paths
  NUL-delimited: `~/workspace/repo-1-push/paths-loop/phase9-round276-p1.txt`
  (chỉ file text; không binary).
- Kit: `hidden_files/round276-p1/` (PREREG-276.md, bench-276-q.py
  + out, run-Q/B log, headed-parity-runQ-retry1/runQ/runB +
  compare-OLD JSON, means276-out.txt, tone/pan276a|b + max276-out
  + analyze276-out, tests276.log, dist276-run*/ staging).
- Không push, không release/tag, không copy dist.

## §9. Bàn giao
- H1 VẪN MỞ, arm tốt nhất mới **Q 15,62** (cách bar 0,62),
  stab9v 15,54 tốt nhất từ trước. Trục kernel/endpoint có dư địa
  thật (bench + browser cùng hướng). Hướng tiếp theo do parent
  quyết: (a) cân nhắc bật MART_Q mặc định sau verify thêm, hoặc
  (b) arm kế trên nền Q (vd martingale-gaussian, half-span tinh
  chỉnh theo nguyên lý, hoặc kết hợp Q+O/Q+P) — P1 không tự flip
  cờ mặc định trong đợt này.
- B-verify: static neo ĐẠT lần 3; stab10 rep 276 ngoài dải —
  parent/P4 quyết pooled B và có cần rep B bù hay không.
- Tone ĐẠT trên CuMeiVAn; FPS sạch chưa có rep mới (0,64 giữ).
