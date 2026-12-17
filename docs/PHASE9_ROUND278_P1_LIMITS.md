# PHASE9_ROUND278_P1_LIMITS — P1-278 (Editing Core — H1 arm S / B-verify / tone / FPS)

Đợt 278 mở 17:35:51Z 11/12/2026 (00:35:51 +07 12/12); FREEZE
~19:35:51Z; hạn cứng 20:35:51Z. P1-278 (bàn giao (j)(q)-277):
(1) H1 arm kế tiếp KHÁC trục kernel gaussian (R bác pooled
15,68, trục đóng; Q 15,62 tốt nhất cách bar 0,62; cờ
STABILIZE_MART_Q + STABILIZE_MARTGAUSS_R mặc định false, parent
quyết KHÔNG bật Q mặc định); (2) B-verify; (3) tone + FPS, tránh
cửa DECODE/W1. PREREGISTRATION viết trong kit (round278-p1/
PREREG-278.md) TRƯỚC run đầu tiên (17:39Z, sau gate CLEAR
17:39:04Z). Mọi ghi repo-1 qua `bash gate278.sh || exit 1` thật
sự trong cùng lệnh. Boot: uptime -s 17:32:23Z, boot_id
e5d35a51-1acd-4b96-956c-f88ba71f604b, không đổi suốt P1 (kiểm
17:37Z + 18:36Z; brief parent khả năng #267 — đánh số do
T01/T2 xác minh).

## §0. Verdict (ĐÓNG ~18:37Z — P1-278, trước FREEZE)

- **Arm S (Q + delay 7f tương lai thật, trục timing) — BÁC theo
  prereg §1.3. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.** Pooled
  OLD stab10 **16,10** (sd 4,75, khoảng 8,42–21,16, n=6; rep1
  14,15, rep2 18,06) vs bar ≤15 (cách 1,10), vs Q 15,62
  (**+0,48**), vs R 15,68 (+0,42). stab9v **17,83** (sd 3,68,
  n=18) — tệ hơn Q 15,54 rõ; bal 16,83 (Q 15,73); stab15 17,27;
  stab21 20,11. Validity **0 INVALID / 30 snapshot main** (rep1
  main 17/17 + seek 1 INVALID shaky1080/bal tracked 5; rep2
  17/17). Theo §1.3 pooled ≥ Q → **BÁC**: bench offline hứa
  mean20–140 3,97 → 2,25 nhưng browser không tái hiện — rep1
  (load nhẹ, FPS sạch) 14,15 đúng hướng bench, rep2 (load nặng,
  FPS off 7,25 sập, tracked thưa, delayMs thực 267–400) 18,06
  kéo pooled qua Q; lệch rep 3,91. Tương lai thật 7f nhạy tải/
  tick thưa hơn martingale delay-0 (Q lệch rep chỉ 0,14). Cờ
  `STABILIZE_MARTDELAY_S` giữ trong source, mặc định **false**;
  `STABILIZE_MART_Q`/`STABILIZE_MARTGAUSS_R` vẫn false.
- **B-verify — static ĐẠT neo, stab10 TRONG dải kỳ vọng.** B
  main-only: static **2,0373** (neo 2,037 ± 0,001 ✓), stab10
  19,1414/19,2059/16,8965 (mean **18,41**, trong dải rep B
  16,69–19,46), stab9v 17,33, bal 21,66, none 1,85. Pooled B
  theo means script = 18,67 (sd 3,44, n=45, mọi rep B trong tập
  means); tập HỢP chính thức (16 run 18,75 ở (j)-277 + rep này)
  do parent/P4 quyết.
- **Tone — ĐẠT (2 lần a/b trên staging B DtJ4oPfW).** Tone max
  **0,045004 dB, 0/28 ô vượt** ngưỡng 0,055; vid max 0,031666
  dB, 0/14 vượt 0,12; dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — S rep1 sạch ratio 0,54; B sạch 0,56.** S rep1 off
  44,33/stab10 23,89 = **0,54×** (SẠCH; means script báo off=?
  vì log rep1 bị lượt seek-retry ghi đè — số FPS main lấy từ
  manifest/probe log lượt đầu, ghi rõ §4); S rep2 off 7,25 sập
  (loại). B off **24,51**/stab10 13,79 = **0,56×** SẠCH. Pooled
  sạch means script: **10 run, 0,59** (gồm B-278, chưa gồm S
  rep1 do log đè; cộng tay S rep1 → 11 run ≈ 0,59). Vẫn KHÔNG
  ĐẠT 1,00×.
- **Gate:** DECODE mở giữa probe seek S rep1 (marker chặn ghi
  shaky1080/bal.rgb 17:44:21Z, exit 2) — run script **DỪNG
  NGAY, không merge/compare/hậu xử lý** (bài học F-277-P1-1).
  P1 chỉ đọc marker chờ GO (GO thoáng 17:47:05Z rồi marker lên
  lại 17:47:07Z; GO thật 18:15:30Z), chạy lại phase seek + rep2
  + B + tone sau GO. Chi tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm S — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm S = Q + DELAY 7f TƯƠNG LAI THẬT (martingale-delayed)
- Nền K như Q/R (MODE=frame, STRIDE=2, STRIDE1=true,
  MIN_TRACKED=8, mọi cờ arm khác false gồm MART_Q/MARTGAUSS_R,
  khổ 128×72). Khác Q đúng trục timing: NO_DELAY_I=false, hiển
  thị khung trễ ring 7f (233 ms, delay đã chấp nhận (k)-248).
- smoothed_S(t_d) = [∫_{t_d−W}^{min(t_d+W,tNow)} raw
  + max(0,t_d+W−tNow)·raw(tNow)]/(2W): span 2W như Q, 7/10 nửa
  tương lai là mẫu THẬT, 3/10 còn lại martingale. Q = delay 0;
  oracle box21 = delay W. Không đổi kernel/estimator/stride/
  gate/zoom. Cờ `STABILIZE_MARTDELAY_S` mặc định false (method
  `smoothedMartingaleDelayedAtTime` + nhánh preview.tsx ưu tiên
  trước R/Q, observeCorrection như Q/R).
- Bench offline trước browser (bench-278-s.py, GT shaky720,
  target gauss-centered span21 σ5, estimator hoàn hảo, frame
  dày): Q snapMean 4,43, mean20–140 3,97; S d=3 1,86/2,55;
  d=5 2,21/2,26; **d=7 2,78/2,25**; d=10=oracle 2,43/2,12.
  Chọn d=7 theo delay đã chấp nhận, không theo snapMean nhỏ
  nhất. CAVEAT ghi trước: tick thưa/drift có thể loãng lợi thế.
- Hướng loại trước: kernel tinh chỉnh (R bác), estimator/
  resolution/sub-pixel (O/P cạn), vận tốc/Kalman (delta GT
  nhiễu trắng), bật Q mặc định (parent quyết không).

### §1.3 Tiêu chí phán (viết trước)
- ĐẠT bar: pooled stab10 ≤ 15 VÀ INVALID ≤ 1.
- TỐT HƠN Q: pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤ 1.
- BÁC: pooled ≥ Q 15,62. Chưa đạt bar → H1 vẫn MỞ.

### §1.4 Neo so sánh (pooled OLD)
B HỢP 16 run 18,75; J 16,93; K 16,69; L 18,60; M 17,01;
N 18,44; O 16,57; P 17,94; Q 15,62 tốt nhất; R 15,68.
stab9v Q 15,54 / R 15,85. Bar ≤15.

## §2. B-verify / tone / FPS — thiết kế
- B main-only (mọi cờ false, MIN_TRACKED=5): kỳ vọng static
  2,037 ± 0,001; stab10 trong dải rep B 16,69–19,46.
- Tone a/b staging B, cổng 5393/5394, ngưỡng 0,055/0,12 dB.
  FPS chỉ run sạch (off ≥ 18) vào pooled sạch (trước đợt 9/0,59).

## §3. Boot / bundle / kit / gate
- Boot btime 17:32:23Z boot_id e5d35a51… không đổi suốt P1.
  stabilizePreview.ts md5 a436d494… trước patch → 416f5e22… sau
  patch (cờ false; flip true chỉ trong run S, B trả false — md5
  cuối vẫn 416f5e22…). preview.tsx ba5d29b9… → 91146d94…
  (import + nhánh S).
- Kit round278-p1 copy chọn lọc từ round277-p1 (không copy
  headed-parity/dist), đổi tên 277→278, thêm arm S vào
  run/means/probe + compare-seek-runS; PREREG viết mới; gate278
  quét mọi marker round278* + gốc. Lỗi kit ghi rõ: (a)
  run-heavy278 còn trỏ watch-flag277.sh (thiếu file, 2 lượt đầu
  in lỗi nhưng probe vẫn chạy) — đã sửa sau GO 18:15Z; (b) means
  ban đầu KeyError S (per_arm cứng A–R) — đã sửa, chạy lại;
  (c) manifest merge vẫn không có trường martQ/martGaussR/
  martDelayS (merge whitelist) — bằng chứng S bật là const log
  run-S-rep*.log (STABILIZE_MARTDELAY_S=true) + bundle staging
  riêng; (d) log run-S-rep1.log bị lượt seek-retry ghi đè nên
  means FPS S rep1 = ? (số thật §4/§5); (e) nhãn pooled FPS
  script stale "261-273".
- dist/ chung không copy bởi P1 (COPY_DIST=0 mọi run); dist lúc
  đóng P1 là index-Bi4c_brg.js (bundle S, mtime 17:41Z — luồng
  khác copy, không phải P1; log P1 chứng minh COPY_DIST=0).

## §4. Arm S — số đo browser (OLD-method, pooled n=6)
- Patch áp 17:39:39Z sau GATE CLEAR; PREREG viết 17:39Z trước
  run đầu. S rep1 main 17:41:31–17:43:18Z (loadavg mở đầu
  1,74/2,29/1,13): 17/17, bundle staging index-Bi4c_brg.js
  1.863.273 B md5 0afdb30f…, build exit 0, delayMs snapshot
  233–300. Seek 17:43:18Z bị DECODE chặn 17:44:21Z (exit 2,
  dừng ngay). Seek chạy lại sau GO 18:16:15–18:18:57Z exit 0,
  merge main+seek 23 snap (1 INVALID seek shaky1080/bal tracked
  5), compare/compare-OLD/compare-seek exit 0. stab10
  20,6348/8,4169/13,3922 (mean **14,15**); stab15 18,02;
  stab21 18,30; bal 15,97; static 2,0369; none 13,59. FPS off
  44,33 vs stab10 23,89 (0,54×, SẠCH).
- S rep2 main-only 18:24:49–18:27:13Z (loadavg FPS 6,65/4,22/
  3,44): 17/17, cùng bundle Bi4c_brg/0afdb30f…, delayMs thực
  267–400 (tick thưa), tracked stab21-t1/bal-t1 đúng 8. stab10
  16,2240/21,1585/16,7915 (mean **18,06**); stab15 16,53;
  stab21 21,92; bal 17,69; static 2,0369; none 13,59. FPS off
  7,25 vs stab10 3,58 (0,49× thô, không sạch).
- Pooled S (means-278-p1.py): stab10 **16,10** (sd 4,75, n=6),
  stab15 17,27, stab21 20,11, stab9v **17,83** (sd 3,68,
  n=18), bal 16,83. Lệch rep stab10 3,91 (Q 0,14; R 4,76) —
  không loại rep.
- Validity: 0 INVALID/30 snapshot main (+1 seek 1080/bal);
  minTracked=8 cả hai rep.
- Noise-control: static S 2,0369/2,0369 = neo B. exp-traj:
  est_err(used) rep1 ~0,4–0,6, rep2 ~0,6–1,0 px est; drift
  mean tới ~25 px720 — như Q/R, phần còn lại không phải kernel
  hay tương lai thật ở dạng này.

## §5. B-verify + tone + FPS
- B main-only 18:30:20–18:32:19Z (mọi cờ false, MIN_TRACKED=5):
  17/17, bundle staging index-DtJ4oPfW.js 1.863.147 B md5
  9f3ebdd6…, build exit 0. stab10 19,1414/19,2059/16,8965 (mean
  **18,41 — trong dải**); stab15 17,18; stab21 16,39; stab9v
  17,33; bal 21,66; static **2,0373**; none 1,85. FPS off 24,51
  vs stab10 13,79 (0,56×, SẠCH).
- Pooled B means script: 18,67 (sd 3,44, n=45). Tập HỢP P4 chưa
  đếm lại rep này — parent/P4 quyết.
- Tone a 18:34:29Z + b 18:35:20Z trên tone/web/dist = staging B
  DtJ4oPfW/9f3ebdd6… (cổng 5393/5394): PASS 5/5 UI cả hai.
  max278.py (a,b): tone max **0,045004 dB** (b, stereo-mp3-steps
  pan −0,5 R), 0/28 vượt 0,055; vid max **0,031666 dB**, 0/14
  vượt 0,12; loop-wrap 0; analyze dropout thực [0,0]. So 277
  0,051023 — cùng dải, audio không đổi.
- FPS: S rep1 sạch 0,54 (means bỏ sót do log đè), S rep2 không
  sạch; B sạch 0,56 → pooled sạch means 10 run/0,59 (cộng tay
  S rep1: 11 run ≈ 0,59). KHÔNG ĐẠT 1,00×.

## §6. Kiểm chứng độc lập
- tsc --noEmit exit 0 (18:36:17–18:36:46Z, source cuối mọi cờ
  arm false gồm MART_Q/MARTGAUSS_R/MARTDELAY_S, MODE=frame,
  STRIDE=2).
- Unit stabilize 245–269 + 276 + 277 + 278 mới (24 suite,
  run-tests278.sh): **24/24 PASS**, TOTAL-OK-LINES 250, FAIL=0.
  Test 278 (6 check): cờ false, hằng, ramp delay7 trễ 0,225
  frame, delay0 trùng Q, hộp đầy đủ, W≤0/rỗng.
- Build vite exit 0 cả 3 run (S rep1/rep2, B). Không copy dist.

## §7. Gate / kỷ luật
- 17:38–17:39Z GATE CLEAR dựng kit/bench/PREREG/patch; S rep1
  build xong 17:41:31Z gate CLEAR, probe main 17:41:31Z.
- DECODE-MEASURING lên giữa seek: probe từ chối ghi rgb
  shaky1080/bal lúc 17:44:21Z (exit 2). **Run script dừng
  ngay** — không merge/compare/hậu xử lý trong cửa. Chỉ log
  tee/probe stdout của chính run đang chạy ghi tới thời điểm
  chặn; repo-1 không ghi trong cửa. P3/T4 quét độc lập quyết F
  hay caveat (mẫu F-277-P1-1).
- 17:44–18:15Z P1 chỉ đọc marker (sleep + find/ls), không ghi
  file. GO thoáng 17:47:05Z, marker lên lại 17:47:07Z (mtime
  marker 17:47:07Z) — gate-check của P1 chặn đúng, không ghi.
  Marker vắng 18:15:30Z, gate CLEAR 18:15:34Z; không thấy
  W1-ACTIVE. Mọi ghi sau GO qua gate278.sh || exit 1 trong cùng
  lệnh (seek-retry/rep2/B tự gate, tone, means, tests, tsc,
  LIMITS/paths/.done).

## §8. File đổi + stage
- Repo-1 đổi: `apps/web/src/lib/stabilizePreview.ts` (cờ +
  method martingale-delayed, mặc định false) +
  `apps/web/src/preview.tsx` (import + nhánh S) +
  `apps/web/src/lib/stabilizePreview278P1.test.ts` (mới) +
  `docs/PHASE9_ROUND278_P1_LIMITS.md` (+ .done). Paths
  NUL-delimited: `~/workspace/repo-1-push/paths-loop/phase9-round278-p1.txt`
  (chỉ file text; không binary).
- Kit: `hidden_files/round278-p1/` (PREREG-278.md, bench-278-s.py
  + out, run-S/B log + log seek bị DECODE chặn trong
  run-S-rep1-main.log, headed-parity-runS-retry1/runS/runB +
  compare-OLD JSON, means278-out.txt, tone/pan278a|b +
  max278-out + analyze278-out, tests278.log, dist278-run*/
  staging).
- Không push, không release/tag, không copy dist.

## §9. Bàn giao
- H1 VẪN MỞ, arm tốt nhất vẫn **Q 15,62** (cách bar 0,62),
  stab9v Q 15,54. Arm S BÁC: tương lai thật 7f trên nền Q không
  hơn martingale delay-0 trong browser (pooled +0,48, stab9v
  +2,29, INVALID main 0) dù bench offline ủng hộ mạnh — trục
  timing/delay coi như đóng ở dạng này; nhiễu rep/tải vẫn chi
  phối ở cỡ hiệu ứng ~0,5. Hướng tiếp theo do parent quyết;
  P1 không tự flip cờ mặc định (Q/S đều false).
- B-verify: static neo ĐẠT, stab10 rep 278 trong dải — parent/
  P4 quyết pooled B tập HỢP.
- Tone ĐẠT trên DtJ4oPfW; FPS pooled sạch 10 run/0,59 theo
  means (11/≈0,59 cộng tay S rep1 sạch 0,54).
