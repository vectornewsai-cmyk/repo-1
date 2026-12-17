# PHASE9_ROUND279_P1_LIMITS — P1-279 (Editing Core — H1 arm T / B-verify / tone / FPS)

Đợt 279 mở 20:35:51Z 11/12/2026; FREEZE ~22:35:51Z; hạn cứng
23:35:51Z. P1-279 (bàn giao (j)(q)-278): (1) H1 arm kế tiếp KHÁC
trục timing (S bác pooled 16,10) và kernel (R bác 15,68; Q 15,62
tốt nhất cách bar 0,62; mọi cờ mặc định false, KHÔNG bật MART_Q
mặc định); (2) B-verify; (3) tone + FPS, tránh cửa DECODE/W1.
PREREGISTRATION viết trong kit (round279-p1/PREREG-279.md) TRƯỚC
run đầu tiên (20:41Z, sau gate CLEAR 20:38:37Z + bench offline).
Mọi ghi qua `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
+ gate279.sh thật trong cùng lệnh. Boot đầu đợt: uptime -s
20:31:53Z, boot_id 1fec3d06-4dcc-441b-87ed-747bb9e39aec (brief
parent khả năng #269/reboot #88 — đánh số do T01/T2 xác minh);
reboot nữa 21:34:57Z boot_id 991811fd-7902-4bea-9a2d-07643f51ebdc
giữa B-verify (§7).

## §0. Verdict (ĐÓNG ~21:47Z — P1-279, trước FREEZE)

- **Arm T (Q + zoom gain 1,5, trục zoom/crop) — BÁC theo prereg
  §1.3. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.** Pooled OLD
  stab10 **17,00** (sd 0,77, khoảng 15,92–17,88, n=6; rep1
  17,05, rep2 16,94 — lệch rep chỉ 0,11) vs bar ≤15 (cách
  2,00), vs Q 15,62 (**+1,38**), vs S 16,10 (+0,90). stab9v
  **16,97** (sd 1,39, n=18) — tệ hơn Q 15,54; bal 14,06 (Q
  15,73 — tốt hơn, nhưng không phải tiêu chí phán); stab15
  16,10; stab21 17,83. Validity **0 INVALID / 30 snapshot
  main** (rep1 main+seek 23 snap, 1 INVALID seek shaky1080/bal
  tracked 7 < 8 sau 3 attempt; rep2 main 15/15). Theo §1.3
  pooled ≥ Q → **BÁC**: bench offline trên snapshot Q-276 hứa
  zoom thêm ×1,010–1,015 đưa stab10 15,62 → 14,49/14,03 nhưng
  browser không tái hiện — zoom_T thực đo 1,039–1,062 (cao hơn
  mức bench giả định vì maxCorr run mới lớn hơn snapshot 276)
  và MAE stab10 tăng đều cả 2 rep. Cờ `STABILIZE_MARTZOOM_T`
  giữ trong source, mặc định **false**; MART_Q/MARTGAUSS_R/
  MARTDELAY_S vẫn false.
- **B-verify — static ĐẠT neo, stab10 NGOÀI dải kỳ vọng (tải
  nặng sau reboot).** B main-only: static **2,0374** (neo
  2,037 ± 0,001 ✓), stab10 21,8247/23,5657/22,5635 (mean
  **22,65 — ngoài dải rep B 16,69–19,46**), stab9v 20,58, bal
  20,16, none 20,74. Lượt B đầu bị reboot 21:34:57Z giết giữa
  main; lượt chạy lại trên boot mới loadavg mở đầu
  10,31/4,76/1,84, tracked thưa (stab10 tracked 8/11/18,
  delayMs thực 367–500) — rep B này là rep tải nặng, parent/P4
  quyết có vào tập HỢP hay không. Pooled B theo means script =
  18,92 (sd 3,47, n=48, mọi rep B trong tập means).
- **Tone — ĐẠT (2 lần a/b trên staging B DtJ4oPfW).** Tone max
  **0,046369 dB, 0/28 ô vượt** ngưỡng 0,055; vid max 0,034042
  dB, 0/14 vượt 0,12; dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — T rep1 sạch ratio 0,70; B không sạch.** T rep1 off
  41,44/stab10 29,07 = **0,70×** (SẠCH); T rep2 off 17,97
  (dưới ngưỡng sạch 18, loại); B off 9,07 sập (loại). Pooled
  sạch means script: **11 run, 0,60** (gồm T rep1; script
  không còn S rep1 do log đè đợt 278 — nhãn pooled script
  stale "261-273"). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** DECODE mở giữa probe seek T rep1 (marker chặn ghi
  noisy720/d05.rgb 20:44:47Z, exit 2) — run script **DỪNG
  NGAY, không merge/compare/hậu xử lý**. P1 chỉ đọc marker chờ
  GO (GO 21:20:11Z), chạy lại phase seek + rep2 + B + tone sau
  GO. Chi tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm T — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm T = Q + ZOOM GAIN 1,5 (trục zoom/crop)
- Nền Q nguyên vẹn (MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ 128×72, smoothed
  martingale-centered span 2W, mọi cờ arm khác false gồm
  MART_Q/MARTGAUSS_R/MARTDELAY_S). Khác Q đúng ở zoom hiển
  thị: zoom_T = 1 + 1,5·(zoom_Q − 1), kẹp [1, 1,15]; shift
  giữ nguyên. Cờ `STABILIZE_MARTZOOM_T` mặc định false
  (helper `stabilizeZoomAmplify` + nhánh preview.tsx ưu tiên
  trước Q, sau S/R, observeCorrection như Q).
- Lý do: fix-zoom theo max|correction| Q cho zoom snapshot
  276 mean 1,0261, trong khi render vidstab optzoom tĩnh
  ~1,04 (đo đợt 247). Gain theo maxCorr tự tắt khi tĩnh
  (zoom=1 → zoom_T=1), khác zoom floor tĩnh đã bác đợt 246.
- Bench offline trước browser (bench-279-t.py, snapshot Q-276
  rep1+rep2 stab10/15/21+bal, crop-scale quanh tâm, OLD-method
  vs render): zoom thêm ×1,000 stab10 15,62/all12 15,59;
  ×1,005 14,47/15,17; ×1,010 14,49/15,04; ×1,015 14,03/15,23;
  ×1,020 15,85/16,38. Chọn gain 1,5 (≈×1,0127 thêm tại zoom_Q
  mean — giữa hai optimum, không chọn cực trị đơn lẻ).
  CAVEAT ghi trước: bench crop-scale cũng scale shift, preview
  thật giữ shift; bench dùng đúng snapshot Q nên lạc quan.
- Hướng loại trước: timing (S bác), kernel gaussian (R bác),
  estimator/resolution/sub-pixel (O/P cạn), vận tốc/Kalman
  (delta GT nhiễu trắng), bật Q mặc định (parent quyết không).

### §1.3 Tiêu chí phán (viết trước)
- ĐẠT bar: pooled stab10 ≤ 15 VÀ INVALID ≤ 1.
- TỐT HƠN Q: pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤ 1.
- BÁC: pooled ≥ Q 15,62. Chưa đạt bar → H1 vẫn MỞ.

### §1.4 Neo so sánh (pooled OLD)
B HỢP 17 run 18,73; K 16,69; O 16,57; Q 15,62 tốt nhất;
R 15,68; S 16,10. stab9v Q 15,54 / R 15,85 / S 17,83.
Bar ≤15.

## §2. B-verify / tone / FPS — thiết kế
- B main-only (mọi cờ false, MIN_TRACKED=5): kỳ vọng static
  2,037 ± 0,001; stab10 trong dải rep B 16,69–19,46.
- Tone a/b staging B, cổng 5393/5394, ngưỡng 0,055/0,12 dB.
  FPS chỉ run sạch (off ≥ 18) vào pooled sạch.

## §3. Boot / bundle / kit / gate
- Boot 20:31:53Z boot_id 1fec3d06… suốt T rep1/rep2; reboot
  21:34:57Z boot_id 991811fd… giữa B lượt đầu (log dở
  run-B-rep1-reboot-partial.log giữ làm bằng chứng), B chạy
  lại + tone + tests/tsc trên boot mới.
- stabilizePreview.ts md5 416f5e22… trước patch → e8f3cbef…
  sau patch (cờ false; flip true chỉ trong run T, B trả false
  — md5 cuối vẫn e8f3cbef…). preview.tsx 91146d94… →
  27b6205a… (import + nhánh T + zoom amplify).
- Kit round279-p1 copy chọn lọc từ round278-p1 (không copy
  headed-parity/dist), đổi tên 278→279, thêm arm T vào
  run/means/probe + compare-seek-runT; PREREG viết mới;
  gate279 quét mọi marker round279* + gốc. Lỗi kit ghi rõ:
  (a) means ban đầu bị đổi tên máy móc làm hỏng neo 278 —
  đã sửa tay (H278 + RUNS S/B-278 khôi phục, thêm T/B-279)
  trước khi chạy means; (b) tone thiếu render271-results.json
  ở lần max/analyze đầu — copy từ kit 278, chạy lại exit 0;
  (c) nhãn pooled FPS script stale "261-273"; (d) log
  run-T-rep1.log được khôi phục từ bản main (seek-retry log
  giữ riêng run-T-rep1-seek-retry.log) để means đọc FPS rep1.
- dist/ chung không copy bởi P1 (COPY_DIST=0 mọi run); dist
  lúc đóng P1 là index-CALLX-R9.js (bundle T — luồng khác
  copy, không phải P1; log P1 chứng minh COPY_DIST=0).

## §4. Arm T — số đo browser (OLD-method, pooled n=6)
- Patch áp 20:40:34Z sau GATE CLEAR; PREREG viết 20:41:14Z
  trước run đầu. T rep1 main 20:42:24–20:44:11Z (loadavg mở
  đầu 4,31/3,34/1,56): 17/17, bundle staging
  index-CALLX-R9.js 1.863.044 B md5 036751f1…, build exit 0,
  zoomA stab10 1,043–1,046, FPS off 41,44 vs stab10 29,07
  (0,70× SẠCH). Seek bị DECODE chặn 20:44:47Z (exit 2, dừng
  ngay). Seek chạy lại sau GO 21:21:52–21:25:14Z exit 0,
  merge main+seek 23 snap (1 INVALID seek shaky1080/bal
  tracked 7), compare/compare-OLD/compare-seek exit 0.
  stab10 16,6876/16,5927/17,8805 (mean **17,05**); stab15
  15,62; stab21 17,39; bal 13,80; static 2,0373; none 13,59.
- T rep2 main-only 21:30:04–21:31:57Z (loadavg FPS
  6,88/4,90/3,70): 17/17, cùng bundle CALLX-R9/036751f1…,
  tracked thưa hơn rep1 (stab10 tracked 18/22/51). stab10
  17,0587/17,8464/15,9180 (mean **16,94**); stab15 16,57;
  stab21 18,26; bal 14,33; static 2,0368; none 13,59. FPS
  off 17,97 vs stab10 12,73 (0,71× thô, không sạch vì
  off < 18).
- Pooled T (means-279-p1.py): stab10 **17,00** (sd 0,77,
  n=6), stab15 16,10, stab21 17,83, stab9v **16,97** (sd
  1,39, n=18), bal 14,06. Lệch rep stab10 0,11 (Q 0,14;
  S 3,91) — bác không phải do nhiễu rep.
- Validity: 0 INVALID/30 snapshot main (+1 seek 1080/bal);
  minTracked=8 cả hai rep.
- Noise-control: static T 2,0373/2,0368 = neo B. Zoom thực
  stab10/15/21/bal 1,027–1,062 — cao hơn giả định bench
  (zoom_Q 276 mean 1,0261 → zoom_T dự kiến ~1,039) vì
  maxCorr run 279 lớn hơn; gain 1,5 khuếch đại cả phần zoom
  đã đúng. Bal tốt hơn Q nhưng stab10/15/21 đều tệ hơn —
  trục zoom gain dạng này đóng.

## §5. B-verify + tone + FPS
- B main-only lượt chạy lại 21:38:15–21:40:50Z (mọi cờ false,
  MIN_TRACKED=5, boot mới, loadavg mở đầu 10,31/4,76/1,84):
  17/17, bundle staging index-DtJ4oPfW.js 1.863.147 B md5
  9f3ebdd6… (trùng bundle B-278 — source B không đổi), build
  exit 0. stab10 21,8247/23,5657/22,5635 (mean **22,65 —
  NGOÀI dải**); stab15 19,91; stab21 19,19; stab9v 20,58;
  bal 20,16; static **2,0374**; none 20,74. FPS off 9,07 vs
  stab10 3,63 (không sạch). Lượt B đầu (trước reboot, dở ở
  stab15-t2 21:35:31Z) không dùng số.
- Pooled B means script: 18,92 (sd 3,47, n=48). Tập HỢP P4
  chưa đếm lại rep này — parent/P4 quyết (rep tải nặng,
  tracked thưa, delayMs 267–600).
- Tone a 21:43:06Z + b 21:44:12Z trên tone/web/dist = staging
  B DtJ4oPfW/9f3ebdd6… (cổng 5393/5394): PASS 5/5 UI cả hai.
  max279.py (a,b): tone max **0,046369 dB** (a,
  stereo-mp3-steps pan −0,5 L), 0/28 vượt 0,055; vid max
  **0,034042 dB**, 0/14 vượt 0,12; loop-wrap 0; analyze
  dropout thực [0,0]. So 278 0,045004 — cùng dải.
- FPS: T rep1 sạch 0,70, T rep2 không sạch, B không sạch →
  pooled sạch means 11 run/0,60. KHÔNG ĐẠT 1,00×.

## §6. Kiểm chứng độc lập
- tsc --noEmit exit 0 (21:45:51–21:47:11Z, source cuối mọi cờ
  arm false gồm MART_Q/MARTGAUSS_R/MARTDELAY_S/MARTZOOM_T,
  MODE=frame, STRIDE=2).
- Unit stabilize 245–269 + 276 + 277 + 278 + 279 mới (25
  suite, run-tests279.sh): **25/25 PASS**, TOTAL-OK-LINES
  256, FAIL=0. Test 279 (6 check): cờ false + gain 1,5,
  zoom 1 giữ 1, zoom Q mean → 1,03915, gain 1/tùy chỉnh,
  kẹp trần, đầu vào không hợp lệ.
- Build vite exit 0 cả 3 run (T rep1/rep2, B). Không copy dist.

## §7. Gate / kỷ luật
- 20:38–20:41Z GATE CLEAR dựng kit/bench/PREREG/patch; T rep1
  build xong 20:42:24Z gate CLEAR, probe main 20:42:24Z.
- DECODE-MEASURING lên giữa seek: probe từ chối ghi rgb
  noisy720/d05 lúc 20:44:47Z (exit 2). **Run script dừng
  ngay** — không merge/compare/hậu xử lý trong cửa. Chỉ log
  tee/probe stdout của chính run đang chạy ghi tới thời điểm
  chặn; repo-1 không ghi trong cửa. P3/T4 quét độc lập quyết
  F hay caveat (mẫu F-277-P1-1).
- 20:44–21:20Z P1 chỉ đọc marker (sleep + ls/stat), không ghi
  file. Marker vắng 21:20:11Z, gate CLEAR 21:20:23Z; không
  thấy W1-ACTIVE suốt đợt. Mọi ghi sau GO qua gate thật trong
  cùng lệnh (seek-retry/rep2/B tự gate, tone, means, tests,
  tsc, LIMITS/paths/.done).
- Reboot 21:34:57Z giết B lượt đầu giữa main (không phải cửa
  DECODE/W1); B chạy lại trọn vẹn trên boot mới, log dở giữ
  riêng, không dùng số dở.

## §8. File đổi + stage
- Repo-1 đổi: `apps/web/src/lib/stabilizePreview.ts` (cờ +
  helper zoom amplify, mặc định false) +
  `apps/web/src/preview.tsx` (import + nhánh T) +
  `apps/web/src/lib/stabilizePreview279P1.test.ts` (mới) +
  `docs/PHASE9_ROUND279_P1_LIMITS.md` (+ .done). Paths
  NUL-delimited: `~/workspace/repo-1-push/paths-loop/phase9-round279-p1.txt`
  (chỉ file text; không binary).
- Kit: `hidden_files/round279-p1/` (PREREG-279.md, bench-279-t.py
  + out, run-T/B log + log seek bị DECODE chặn trong
  run-T-rep1-main.log + log B dở reboot, headed-parity-runT/
  runT-retry1/runB + compare-OLD JSON, means279-out.txt,
  tone/pan279a|b + max279-out + analyze279-out, tests279.log,
  dist279-run*/ staging).
- Không push, không release/tag, không copy dist.

## §9. Bàn giao
- H1 VẪN MỞ, arm tốt nhất vẫn **Q 15,62** (cách bar 0,62),
  stab9v Q 15,54. Arm T BÁC: zoom gain 1,5 trên nền Q tệ hơn
  Q rõ (pooled +1,38, stab9v +1,43, INVALID main 0, lệch rep
  0,11) dù bench offline ủng hộ — trục zoom/crop dạng gain
  đóng như timing/kernel; bench crop-scale snapshot không
  chuyển được sang browser khi maxCorr/zoom nền đổi theo
  run. Hướng tiếp theo do parent quyết; P1 không tự flip cờ
  mặc định (Q/T đều false).
- B-verify: static neo ĐẠT, stab10 rep 279 ngoài dải do tải
  nặng sau reboot — parent/P4 quyết pooled B tập HỢP.
- Tone ĐẠT trên DtJ4oPfW; FPS pooled sạch 11 run/0,60 theo
  means (T rep1 sạch 0,70).
