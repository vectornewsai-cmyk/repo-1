# PHASE9_ROUND280_P1_LIMITS — P1-280 (Editing Core — H1 arm U / B-verify / tone / FPS)

Đợt 280 mở 23:35:51Z 11/12/2026; FREEZE ~01:35:51Z 12/12; hạn cứng
02:35:51Z. P1-280 (bàn giao (j)(q)-279): (1) H1 arm kế tiếp KHÁC
trục zoom/crop (T bác pooled 17,00), timing (S bác 16,10), kernel
(R bác 15,68); Q 15,62 tốt nhất cách bar 0,62; mọi cờ mặc định
false, KHÔNG bật MART_Q mặc định; (2) B-verify; (3) tone + FPS,
tránh cửa DECODE/W1. PREREGISTRATION viết trong kit
(round280-p1/PREREG-280.md) TRƯỚC run đầu tiên (23:41Z, sau gate
CLEAR + bench offline). Mọi ghi qua
`{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
+ gate280.sh thật trong cùng lệnh. Boot kiểm trực tiếp suốt đợt:
uptime -s 23:35:05Z, boot_id 5621a351-a246-4e1f-8f0a-1a7bbb9f6239
(brief parent khả năng #271/reboot #90 — đánh số do T01/T2 xác
minh; không reboot giữa đợt theo kiểm lại 00:40Z).

## §0. Verdict (ĐÓNG ~00:41Z — P1-280, trước FREEZE)

- **Arm U (Q + correction shrinkage α=0,85, trục biên độ
  correction) — BÁC theo prereg §1.3. H1 VẪN MỞ, Q 15,62 vẫn là
  arm tốt nhất.** Pooled OLD stab10 **16,71** (sd 1,09, khoảng
  15,40–18,68, n=6; rep1 17,33, rep2 16,09 — lệch rep 1,24) vs
  bar ≤15 (cách 1,71), vs Q 15,62 (**+1,09**), vs T 17,00
  (−0,29), vs S 16,10 (+0,61). stab9v **15,83** (sd 2,38, n=18)
  — tệ hơn Q 15,54 (+0,29); bal 16,37 (Q 15,73); stab15 15,38;
  stab21 15,41. Validity **0 INVALID / 30 snapshot main**
  (rep1 main+seek 23 snap, 1 INVALID seek shaky1080/bal tracked
  6 < 8 sau 3 attempt; rep2 main 15/15). Theo §1.3 pooled ≥ Q →
  **BÁC**: co correction 15% không hơn Q trên browser dù bench
  GT snap ủng hộ — trục biên độ correction dạng shrinkage đóng.
  Cờ `STABILIZE_MARTSHRINK_U` giữ trong source, mặc định
  **false**; MART_Q/MARTGAUSS_R/MARTDELAY_S/MARTZOOM_T vẫn false.
- **B-verify — ĐẠT neo + TRONG dải.** B main-only: static
  **2,0377** (neo 2,037 ± 0,001 ✓), stab10
  19,3344/15,2796/15,8803 (mean **16,83 — trong dải rep B
  16,69–19,46**), stab9v 17,16, bal 18,18, none 13,69. Pooled B
  theo means script = 18,80 (sd 3,43, n=51, mọi rep B trong tập
  means); tập HỢP P4/parent quyết rep 280 (18 run/18,95 ở
  (j)-279 + rep này).
- **Tone — ĐẠT (2 lần a/b trên staging B DtJ4oPfW).** Tone max
  **0,045568 dB, 0/28 ô vượt** ngưỡng 0,055; vid max
  **0,086891 dB, 0/14 vượt** 0,12 (cao hơn 279: 0,034042 — tải
  nặng, vẫn dưới ngưỡng); dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — U rep2 + B sạch.** U rep1 off 12,23 (dưới ngưỡng sạch
  18, loại; thô 0,72×); U rep2 off 30,65/stab10 21,31 =
  **0,70× SẠCH**; B off 35,84/stab10 16,88 = **0,47× SẠCH**.
  Pooled sạch means script: **13 run, 0,60** (nhãn script stale
  "261-273"; gồm U rep2 + B-280). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** DECODE mở giữa probe main U rep1 lần đầu (marker
  chặn ghi shaky720__stab10-t3.rgb 23:44:17Z, exit 2) — run
  script **DỪNG NGAY, không merge/compare/hậu xử lý**. P1 chỉ
  đọc marker chờ GO; GO thoáng 23:47:07Z rồi marker lên lại
  (gate chặn lần chạy lại 23:47Z, không ghi), GO thật
  00:15:40Z, chạy lại U rep1 + rep2 + B + tone sau GO. Chi tiết
  §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm U — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm U = Q + CORRECTION SHRINKAGE α=0,85 (trục biên độ)
- Nền Q nguyên vẹn (MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ 128×72, smoothed
  martingale-centered span 2W, mọi cờ arm khác false gồm
  MART_Q/MARTGAUSS_R/MARTDELAY_S/MARTZOOM_T). Khác Q đúng ở
  biên độ correction: sm_U = raw + 0,85·(sm_Q − raw);
  observeCorrection ghi correction đã co (fix-zoom theo
  correction áp thật); zoom giữ nguyên. Cờ
  `STABILIZE_MARTSHRINK_U` mặc định false (helper
  `stabilizeShrinkSmoothed` + nhánh preview.tsx ưu tiên trước
  Q, sau S/R/T).
- Lý do: smoothed Q chứa sai số dự đoán nửa tương lai
  (martingale) + nhiễu ước lượng tích lũy; correction tối ưu
  MSE khi ước lượng có nhiễu là shrinkage α<1. Tĩnh
  correction≈0 → không phá static.
- Bench offline trước browser: (a) bench-280-u.py snapshot
  Q-276, dịch (α−1)·appliedShift: α=0,85 stab10 14,82/all24
  15,23 vs α=1 15,62/15,59 — CAVEAT ghi trước: bilinear
  resampling tự làm mờ (α>1 cũng "cải thiện"), chỉ chọn vùng
  α<1; (b) GT trajectory target gauss-centered span21: snap
  residual α=0,85 → 4,08 vs α=1 → 4,43 px720 (mean20–140
  ngược nhẹ 4,22 vs 3,97); (c) aggregation estimator
  mean/inlier (bench-280-agg, est err 0,374→0,320) loại trước
  vì P-275 chứng minh độ chính xác ước lượng không phải gốc.
  Chọn α=0,85 giữa vùng optimum, không cực trị đơn lẻ.
- Hướng loại trước: zoom/crop (T bác), timing (S bác), kernel
  gaussian (R bác), estimator/resolution/sub-pixel/aggregation
  (O/P + bench trên), vận tốc/Kalman, bật Q mặc định.

### §1.3 Tiêu chí phán (viết trước)
- ĐẠT bar: pooled stab10 ≤ 15 VÀ INVALID ≤ 1.
- TỐT HƠN Q: pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤ 1.
- BÁC: pooled ≥ Q 15,62. Chưa đạt bar → H1 vẫn MỞ.

### §1.4 Neo so sánh (pooled OLD)
B HỢP 18 run 18,95; K 16,69; O 16,57; Q 15,62 tốt nhất;
R 15,68; S 16,10; T 17,00. stab9v Q 15,54. Bar ≤15.

## §2. B-verify / tone / FPS — thiết kế
- B main-only (mọi cờ false, MIN_TRACKED=5): kỳ vọng static
  2,037 ± 0,001; stab10 trong dải rep B 16,69–19,46.
- Tone a/b staging B, cổng 5393/5394, ngưỡng 0,055/0,12 dB.
  FPS chỉ run sạch (off ≥ 18) vào pooled sạch.

## §3. Boot / bundle / kit / gate
- Boot 23:35:05Z boot_id 5621a351… suốt đợt (kiểm lại 00:40Z,
  không đổi).
- stabilizePreview.ts md5 e8f3cbef… trước patch → a93b6507…
  sau patch (cờ false; flip true chỉ trong run U, B trả false —
  md5 cuối vẫn a93b6507…). preview.tsx 27b6205a… → 3bff56a0…
  (import + nhánh U).
- Kit round280-p1 copy chọn lọc từ round279-p1 (không copy
  headed-parity/dist), đổi tên 279→280, thêm arm U vào
  run/probe/means + compare-seek-runU; PREREG viết mới;
  gate280 quét /tmp + mọi marker round280* + gốc. Lỗi kit ghi
  rõ: (a) means ban đầu KeyError 'U' (per_arm) + rep1 đọc sai
  dir runU thay retry1 — đã sửa tay trước khi lấy số pooled
  cuối (số sai 16,09 bị loại, không dùng); (b) exp-traj U rep1
  exit 1 thiếu tmp-data/gt-offsets-720.json (copy bổ sung từ
  kit 279 trước rep2, rep2/B exp-traj exit 0); (c) nhãn pooled
  FPS script stale "261-273".
- dist/ chung không copy bởi P1 (COPY_DIST=0 mọi run).

## §4. Arm U — số đo browser (OLD-method, pooled n=6)
- Patch áp 23:41:58Z sau GATE CLEAR; PREREG viết 23:41:45Z
  trước run đầu. U rep1 lần đầu 23:42:12Z bị DECODE chặn
  23:44:17Z (exit 2, dừng ngay, log giữ
  run-U-rep1-decode-blocked.log). Chạy lại sau GO
  00:15:49–00:25:25Z (loadavg mở đầu main 1,35/2,01/1,97,
  seek 9,34/3,78/2,55): main 17/17 + seek 9/9, bundle staging
  index-2E2sTswr.js 1.863.142 B md5 21fb88ed…, build exit 0,
  merge 23 snap (1 INVALID seek shaky1080/bal tracked 6),
  compare/compare-OLD/compare-seek exit 0 (exp-traj exit 1
  thiếu tmp-data — §3). stab10 16,4131/16,8880/18,6806 (mean
  **17,33**); stab15 14,36; stab21 16,80; bal 16,28; static
  2,0371; none 13,59. FPS off 12,23 vs stab10 8,83 (0,72× thô,
  không sạch).
- U rep2 main-only 00:26:19–00:31:17Z (loadavg mở đầu
  8,73/5,54/4,19): 17/17, cùng bundle 2E2sTswr/21fb88ed…,
  merge main-only 15 snap, mọi compare exit 0. stab10
  16,2894/15,3962/16,5921 (mean **16,09**); stab15 16,40;
  stab21 14,03; bal 16,46; static 2,0376; none 20,74. FPS off
  30,65 vs stab10 21,31 (**0,70× SẠCH**).
- Pooled U (means-280-p1.py): stab10 **16,71** (sd 1,09, n=6),
  stab15 15,38, stab21 15,41, stab9v **15,83** (sd 2,38,
  n=18), bal 16,37. Lệch rep stab10 1,24 (Q 0,14; T 0,11) —
  rep1 tải seek nặng, nhưng cả hai rep đều ≥ Q pooled nên
  verdict BÁC không phụ thuộc chọn rep.
- Validity: 0 INVALID/30 snapshot main (+1 seek 1080/bal);
  minTracked=8 cả hai rep. Noise-control: static U
  2,0371/2,0376 = neo B.

## §5. B-verify + tone + FPS
- B main-only 00:31:33–00:35:47Z (mọi cờ false gồm
  MARTSHRINK_U=false, MIN_TRACKED=5, loadavg mở đầu
  2,15/4,73/4,39): 17/17, bundle staging index-DtJ4oPfW.js
  1.863.147 B md5 9f3ebdd6… (trùng bundle B-279 — cờ U false
  bị loại khỏi bundle, source B không đổi hành vi), build
  exit 0. stab10 19,3344/15,2796/15,8803 (mean **16,83 —
  trong dải**); stab15 18,41; stab21 16,24; stab9v 17,16;
  bal 18,18; static **2,0377**; none 13,69. FPS off 35,84 vs
  stab10 16,88 (**0,47× SẠCH**).
- Pooled B means script: 18,80 (sd 3,43, n=51). Tập HỢP
  P4/parent quyết rep 280.
- Tone a 00:36:53Z + b 00:37:56Z trên tone/web/dist = staging
  B DtJ4oPfW/9f3ebdd6… (cổng 5393/5394): PASS 5/5 UI cả hai.
  max280.py (a,b): tone max **0,045568 dB** (b,
  stereo-mp3-steps pan −0,5 L), 0/28 vượt 0,055; vid max
  **0,086891 dB** (a, pan −0,5 R), 0/14 vượt 0,12; loop-wrap
  0; analyze dropout thực [0,0]. So 279 tone 0,046369 cùng
  dải; vid 0,086891 cao hơn 279 (0,034042) nhưng dưới ngưỡng.
- FPS: U rep2 sạch 0,70, B sạch 0,47, U rep1 không sạch →
  pooled sạch means 13 run/0,60. KHÔNG ĐẠT 1,00×.

## §6. Kiểm chứng độc lập
- tsc --noEmit exit 0 (00:39:50–00:40:41Z, source cuối mọi cờ
  arm false gồm MART_Q/MARTGAUSS_R/MARTDELAY_S/MARTZOOM_T/
  MARTSHRINK_U, MODE=frame, STRIDE=2).
- Unit stabilize 245–269 + 276 + 277 + 278 + 279 + 280 mới
  (26 suite, run-tests280.sh): **26/26 PASS**, TOTAL-OK-LINES
  261, FAIL=0. Test 280 (5 check): cờ false + alpha 0,85,
  tĩnh giữ nguyên, co 15%, alpha 1/tùy chỉnh, đầu vào không
  hợp lệ.
- Build vite exit 0 cả 3 run (U rep1/rep2, B). Không copy dist.

## §7. Gate / kỷ luật
- 23:37–23:42Z GATE CLEAR dựng kit/bench/PREREG/patch; U rep1
  build xong 23:43:24Z gate CLEAR, probe main 23:43:25Z.
- DECODE-MEASURING lên giữa main: probe từ chối ghi rgb
  shaky720__stab10-t3 lúc 23:44:17Z (exit 2). **Run script
  dừng ngay** — không merge/compare/hậu xử lý trong cửa. Chỉ
  log tee/probe stdout của chính run đang chạy ghi tới thời
  điểm chặn; repo-1 không ghi trong cửa. P3/T4 quét độc lập
  quyết F hay caveat (mẫu F-277-P1-1/F-279).
- 23:44–00:15Z P1 chỉ đọc marker (sleep + ls/stat), không ghi
  file. Marker vắng thoáng 23:47:07Z, gate CLEAR 23:47:14Z
  nhưng marker lên lại trước lần chạy lại (gate chặn, không
  ghi); GO thật 00:15:40Z, gate CLEAR 00:15:48Z. Không thấy
  W1-ACTIVE suốt đợt. Mọi ghi sau GO qua gate thật trong cùng
  lệnh (U rep1/rep2/B tự gate, tone, means, tests, tsc,
  LIMITS/paths/.done).

## §8. File đổi + stage
- Repo-1 đổi: `apps/web/src/lib/stabilizePreview.ts` (cờ +
  helper shrink, mặc định false) + `apps/web/src/preview.tsx`
  (import + nhánh U) +
  `apps/web/src/lib/stabilizePreview280P1.test.ts` (mới) +
  `docs/PHASE9_ROUND280_P1_LIMITS.md` (+ .done). Paths
  NUL-delimited: `~/workspace/repo-1-push/paths-loop/phase9-round280-p1.txt`
  (chỉ file text; không binary).
- Kit: `hidden_files/round280-p1/` (PREREG-280.md,
  bench-280-u.py + bench-280-agg.mjs + out, run-U/B log + log
  U bị DECODE chặn, headed-parity-runU-retry1/runU/runB +
  compare-OLD JSON, means280-out.txt, tone/pan280a|b +
  max280-out + analyze280-out, tests280.log, dist280-run*/
  staging).
- Không push, không release/tag, không copy dist.

## §9. Bàn giao
- H1 VẪN MỞ, arm tốt nhất vẫn **Q 15,62** (cách bar 0,62),
  stab9v Q 15,54. Arm U BÁC: correction shrinkage α=0,85 trên
  nền Q tệ hơn Q (pooled +1,09, stab9v +0,29, INVALID main 0,
  lệch rep 1,24, cả hai rep ≥ Q) — trục biên độ correction
  đóng như zoom/timing/kernel; bench GT/snapshot không chuyển
  được sang browser. Hướng tiếp theo do parent quyết; P1
  không tự flip cờ mặc định (Q/U đều false).
- B-verify: static neo ĐẠT, stab10 rep 280 trong dải (16,83)
  — parent/P4 quyết pooled B tập HỢP.
- Tone ĐẠT trên DtJ4oPfW (vid max 0,086891 dưới ngưỡng);
  FPS pooled sạch 13 run/0,60 theo means (U rep2 sạch 0,70,
  B sạch 0,47).
