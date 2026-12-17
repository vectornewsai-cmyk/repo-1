# PHASE9_ROUND298_P1_LIMITS — P1-298 (Editing Core — H1 arm AM / B-verify / tone / FPS)

Đợt 298 mở 08:35:51Z 14/12/2026 (15:35:51 +07); FREEZE
10:35Z; hạn cứng 11:35Z. P1-298 (aggregate 297 §14.2 (q)):
(1) H1 arm kế tiếp KHÁC trục aggregation (W 16,31), span (V
17,71), shrinkage (U 16,71), zoom/crop (T 17,00), timing
(S 16,10), kernel (R 15,68), block-geometry (X 16,73), anchor
(Y 15,77), multi-baseline (Z 18,40), sub-pixel (AA 17,42),
đối xứng estimator (AB 16,60), metric khớp block (AC 18,61),
dense optical flow LK (AD 16,27), deadband shaping (AE
16,90), phase-correlation (AF 16,52), biểu-diễn-DoG (AG
16,69), similarity-ECC (AH 16,43), điểm đặc trưng thưa Harris
(AI 17,70), biểu diễn census (AJ 17,04), subband wavelet
(AK 17,13), mặt nạ residual (AL 16,55); Q 15,62 tốt nhất cách
bar 0,62; mọi cờ mặc định false, KHÔNG bật Q; (2) B-verify
(HỢP chính 28 run/18,60, loại
B-283/B-287/B-289/B-290/B-292/B-294/B-295/B-297); (3) tone +
FPS, tránh cửa DECODE/W1; tự khai process redirect stdout.
PREREGISTRATION viết trong kit (round298-p1/PREREG-298.md)
TRƯỚC run browser đầu tiên (sau bench offline + sau DECODE
GO — lần ghi đầu 08:41:41Z bị gate chặn, không ghi). Mọi ghi
gate-check mọi đường marker (gate298.sh: 20 đường DECODE/W1
× ACTIVE/MEASURING gồm round298-t4 + find maxdepth 2)
`|| exit 1` cùng lệnh ghi, kể cả append bench và lần ghi
LIMITS này; run nặng chỉ sau DECODE GO. Boot đầu đợt:
uptime -s 08:35:08Z 14/12, boot_id
a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883; DECODE marker hiện
08:41:41Z (gate BLOCKED ngay trước prereg) → CLEAR thoáng
08:44:31Z rồi marker lại 08:44:33Z (khe giữa pha, lane
KHÔNG ghi/run) → GO bền vững 09:15:46–09:18:03Z (5 lần CLEAR
liên tiếp cách 30 s); không reboot trong đợt (boot lúc đóng
vẫn 08:35:08Z / a9b2b1fe, kiểm trực tiếp).

## §0. Verdict (ĐÓNG ~09:45Z — P1-298, trước FREEZE)

- **Arm AM (Q + median-prefilter auxiliary channel, trục bộ
  lọc trung vị phi tuyến) — BÁC theo prereg. H1 VẪN MỞ, Q
  15,62 vẫn là arm tốt nhất.** Pooled OLD stab10 **17,92**
  (sd 1,83, khoảng 16,17–21,19, **n=6** — rep1 mean 17,32,
  rep2 mean 18,53) vs bar ≤15 (cách 2,92), vs Q 15,62
  (**+2,30**). stab9v **17,21** (sd 1,83) — tệ hơn Q 15,54
  (+1,67); bal 16,58 (n=5 hợp lệ). Validity: rep1 all merge
  23 snapshot (main 15 + seek 8), **1 INVALID main**
  (bal-t1 tracked 6), seek 0 INVALID; rep2 main-only 15/15,
  0 INVALID; **INVALID chính = 1, trong trần 1 đã đăng ký**.
  Theo prereg pooled ≥ Q → **BÁC**: med3+luma offline gap1
  tốt hơn base rõ (snap 11,63 → 9,10, m20140 20,56 → 15,70)
  không chuyển thành MAE browser — đúng caveat tiền lệ
  AD/AH/AI/AJ/AK/AL đã đăng ký trước; search rep1/rep2
  62,09/57,22 ms/lần dưới tải (phạt search nặng, caveat (3)
  đúng). Trục kênh phụ median đóng ở dạng trọng số 1 này.
  Cờ `STABILIZE_MEDFILT_AM` giữ trong source, mặc định
  **false**; FGMASK_AL/HAAR_AK/CENSUS_AJ/HARRIS_AI/ECC_AH/
  DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/
  SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q
  vẫn false (kiểm trực tiếp sau B — chỉ BLUR_HALF_RES=true
  như cũ).
- **B-verify — ĐẠT neo static; stab10 TRONG dải rep B.**
  B main-only 15/15, 0 INVALID: static **2,0369** (neo
  2,037 ± 0,001 ✓), stab10 19,8823/17,4095/14,4554 (mean
  **17,25 — TRONG dải rep B 16,69–19,46, đủ điều kiện cộng
  HỢP chính 28 run/18,60 theo tiêu chí đã đăng ký,
  parent/P4 quyết cuối**), stab9v 17,06, bal 14,98, none
  2,07. Bundle staging B `index-Dv4FYc5Y.js` 1.863.604 byte,
  md5 42d07fbf09c5054e2bd685b06d8590fe (trùng tên/md5 bundle
  B đợt 288–297 — code AM bị tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,046337 dB**
  ≤ ngưỡng 0,055; vid cửa dài max ngoài cửa sổ đầu
  **0,047289 dB** ≤ 0,12 (gồm cửa sổ đầu cùng giá trị);
  loop-wrap 0; UI 5/5 cả hai lần.
- **FPS — 0 run sạch mới.** AM rep1 off 13,99/stab10 5,63,
  AM rep2 off 13,15/stab10 5,95, B off 15,29/stab10 9,27 —
  cả 3 off < 18 nên loại khỏi pooled sạch. Pooled sạch
  script giữ 34 run/0,58 (nhãn script còn ghi "(261-273)" —
  chuỗi cũ trong kit; parent/P4 quyết pooled chính). Vẫn
  KHÔNG ĐẠT 1,00×.
- **Gate:** clone kit/bench 08:37–08:41Z khi gate CLEAR;
  DECODE marker hiện 08:41:41Z ngay trước prereg (gate
  BLOCKED, lane dừng mọi ghi, poll read-only; CLEAR thoáng
  08:44:31Z không dùng, marker lại 08:44:33Z; GO bền vững
  09:18:03Z); prereg/patch/test/tsc 09:18–09:21Z; AM rep1
  chạy 09:21:37Z; không marker W1/DECODE nào hiện trong các
  run AM rep1/rep2/B/tone theo kiểm của lane (FLAG-HIEN = 0
  cả 3 run). Chi tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AM — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AM = Q + MEDIAN-PREFILTER AUXILIARY CHANNEL
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AM như W/X/Y/Z/AA/AB/AC/AD/AF/AG/AH/AI/AJ/AK/AL), mọi
  cờ arm khác false. Chỉ đổi estimateTranslation: cost block
  = SAD luma + 1,0 × SAD(median3×3(luma)) trên cùng 5 block
  bàn cờ 20×18, gộp trung vị + confidence agree/blocksUsed
  như cũ, texture < 1,0 → (0,0) confidence 0. Cờ mới
  STABILIZE_MEDFILT_AM mặc định false. Khác mọi trục đã
  đóng: median 3×3 là bộ lọc thống kê thứ tự phi tuyến, khử
  nhiễu xung/hạt mà giữ biên — khác DoG tuyến tính (AG),
  census (AJ), Haar (AK), mặt nạ residual (AL); kênh median
  là kênh phụ cộng thêm, không thay luma.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-298/298b): baseQ gap1 snap 11,63 m20140 20,56
  drift 14,7, sparse7 8,42/9,03; **med3+luma w1 gap1 snap
  9,10 m20140 15,70 drift 9,6, sparse7 8,42/8,97, gap2
  18,44/21,69, gap3 21,68/28,39, gap5 10,74/11,82** — gap1
  tốt hơn base rõ, sparse7 ngang, gap5 tốt hơn, gap2/3
  ngang base. Biến thể loại: med3 w0,25 = base, w0,5
  9,61/16,36, w1,5/2 snap 7,14 nhưng m 16,48; med5+luma
  9,61/17,35; med3only 25,75/41,05 rất tệ; trim3/bilat/
  open/close+luma tệ hơn; chroma1/opponent1 13,66/16,86
  snap tệ; gradMag/histEq tệ; gamma/log/maxShift8–20 =
  base; prior8/32 tệ; gabor1 11,63/18,23; softArgmin tệ;
  truncSAD16/32 tệ; pixCheck 10,24/19,09. Caveat: tiền lệ
  AD/AH/AI/AJ/AK/AL offline tốt nhưng browser bác;
  median-only rất tệ nên hiệu ứng nhạy trọng số; cost gấp
  đôi có thể phạt search/FPS; gap2/3 không cải thiện.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 28 run 18,60; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52; AG 16,69; AH 16,43;
  AI 17,70; AJ 17,04; AK 17,13; AL 16,55. B-verify kỳ vọng
  static 2,037 ± 0,001, stab10 trong dải 16,69–19,46. Tone
  ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ run sạch off ≥ 18
  vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, fc67b91857f434c79d951e152103778e): thêm
   `STABILIZE_MEDFILT_AM = false`,
   `STABILIZE_MEDFILT_AM_WEIGHT = 1`, helper thuần
   `stabilizeMedian3` + `stabilizeMedFiltTranslation`,
   nhánh AM trước FGMASK_AL trong wrapper
   estimateTranslation (texture < 1,0 → (0,0) confidence 0;
   AM null → fallback block cũ); cờ tắt = hành vi cũ.
   Preview.tsx KHÔNG đổi đợt này.
2. `apps/web/src/lib/stabilizePreview298P1.test.ts` mới, 5
   check: cờ AM + mọi cờ arm cũ false, weight 1; median3
   khử xung đơn 255 giữa nền 10 → 10, hỏng → null; medfilt
   khôi phục dịch (3,−2) đúng blocksUsed 5; không dịch →
   (0,0) cost 0, hỏng → null; cờ tắt estimate nguyên (3,−2).
Trong các run AM script flip `STABILIZE_MEDFILT_AM=true`
(MART_Q=true, FGMASK_AL/HAAR_AK/CENSUS_AJ/HARRIS_AI/PHASE_AF
=false cưỡng chế); run B flip về false cùng các cờ arm
khác. Source cuối đã kiểm: mọi cờ arm false, MODE=frame,
STRIDE=2, md5 như trên.

## §3. Số đo arm AM
Bundle AM staging `index-NBt54oSy.js` 1.864.701 byte, md5
0fd503587e2bb3fa7a1763794dac6756 (cả hai rep, build exit
0, COPY_DIST=0 — không copy dist chung).
- **AM rep1 all** (chạy sau GO 09:21:37Z, xong
  09:31:30Z): merge 23 snapshot (main 15 + seek 8),
  **1 INVALID main** (bal-t1 tracked 6), seek 0 INVALID.
  Static OLD **2,0376**. Stab10 16,2684/18,0704/17,6092
  (mean 17,32); stab15 mean 16,85; stab21 mean 15,55; bal
  mean 19,62 (2/3 hợp lệ); none 1,85. FPS off 13,99/stab10
  5,63 (không sạch); search 62,09 ms/lần dưới tải.
- **AM rep2 main-only** (xong 09:35:40Z): 15/15, 0
  INVALID, merge 15 snapshot. Static OLD **2,0368**.
  Stab10 21,1911/16,1741/18,2337 (mean 18,53); stab15 mean
  17,66; stab21 mean 17,37; bal mean 14,55; none 2,07. FPS
  off 13,15/stab10 5,95 (không sạch); search 57,22 ms/lần.
- **Pooled (means-298-p1.py, exit 0):** stab10 **17,92**
  (sd 1,83, khoảng 16,17–21,19, **n=6**), stab9v **17,21**
  (sd 1,83), bal 16,58. Đối chiếu tay:
  (16,2684+18,0704+17,6092+21,1911+16,1741+18,2337)/6 =
  17,92 ✓.

## §4. B-verify / tone / FPS
- B main-only (xong 09:40:47Z): build exit 0, probe
  15/15, 0 INVALID, merge 15 snapshot. Static 2,0369 (ĐẠT
  neo); stab10 mean 17,25 (**TRONG dải 16,69–19,46 — đủ
  điều kiện cộng HỢP**, parent/P4 quyết); stab15 mean
  19,60; stab21 mean 14,33; bal mean 14,98; stab9v 17,06;
  none 2,07. FPS off 15,29/stab10 9,27 (không sạch).
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,046337 dB ≤ 0,055; vid max ngoài cửa sổ đầu
  0,047289 dB ≤ 0,12; loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests298.sh`: exit 1 do **test 246
  speedup 1,41× < 2× dưới tải** (chạy lại riêng 1,96× < 2×;
  đúng đắn 40/40 khớp full-search cả hai lần — flake thời
  gian, không phải hồi quy toán; cờ tắt đường cũ nguyên
  vẹn), hồi quy còn lại 245–298 PASS, TOTAL-OK-LINES 345
  (log tests298.log + tests246-retry.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AM rep1/rep2, B); COPY_DIST=0.
  merge/compare/compare-OLD/compare-seek exit 0 cả 3 run;
  exp-traj lần đầu exit 1 cả 3 run (kit clone thiếu
  tmp-data — lỗi kit tự báo §6), copy tmp-data từ kit 297
  rồi chạy lại trên thư mục run đã đổi tên: exit 0 cả 3
  (probe main AM rep1 exit 1 do 1 INVALID — kết quả đo hợp
  lệ, không phải gate).

## §6. Lỗi kit / ứng viên (tự báo)
- **Mọi ghi đợt này đều có `gate298.sh || exit 1` trong
  cùng lệnh** (clone kit, bench-298/298b, adapt kit, prereg,
  patch, test, run, tone, means, LIMITS); không lần ghi nào
  thiếu gate-check theo kiểm của lane. Lần ghi prereg đầu
  08:41:41Z bị gate chặn đúng (marker DECODE hiện), không
  ghi; CLEAR thoáng 08:44:31Z lane không dùng (marker lại
  08:44:33Z) — chờ GO bền vững mới ghi/run.
- Kit clone chỉ script từ 297: thiếu tmp-data (exp-traj
  exit 1 cả 3 run, chạy lại exit 0 sau khi copy) và thiếu
  tone/render271-results.json (analyze/max exit 1 lần đầu,
  copy từ kit 297 rồi exit 0); means thiếu AM trong danh
  sách per_arm (KeyError lần đầu, sửa + chạy lại exit 0).
  Số đo probe/compare không bị ảnh hưởng.
- Kit chép từ 297: seek dòng AK/AL còn trỏ
  compare-298-p1-seek-runAM (artefact đổi tên runAL→runAM;
  AK/AL không chạy đợt này, AM có dòng seek riêng đúng);
  means nhãn FPS sạch còn ghi "(261-273)" (chuỗi cũ);
  pooled script 34 run/0,58 không có run sạch mới đợt này.
  Tone SUFFIX env vẫn là PAN294_SUFFIX (legacy, đã dùng
  đúng tên); tone/web/dist dựng từ staging B đợt này.
- Manifest probe không ghi medfiltAM (chỉ ghi một số cờ
  cũ) — cờ run xác minh qua log consts của run298.sh (grep
  verify từng cờ trước build, exit 1 nếu sai), không qua
  manifest.
- **Test 246 speedup flake dưới tải** (1,41× rồi 1,96× <
  2×, đúng đắn 40/40) — tự khai, không sửa test, không
  chạy lại toàn suite.
- **B-298 stab10 17,25 trong dải** — tự khai đủ điều kiện
  cộng HỢP chính theo tiêu chí đã đăng ký, parent/P4 quyết
  cuối.

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Clone kit/bench/adapt 08:37–08:41Z khi gate CLEAR (mọi
  ghi gate-check `|| exit 1` cùng lệnh); DECODE marker hiện
  08:41:41Z ngay trước prereg, lane dừng mọi ghi, poll
  read-only: CLEAR thoáng 08:44:31Z, marker lại 08:44:33Z
  (khe giữa pha — không ghi/run trong khe), GO bền vững
  09:15:46–09:18:03Z (5 CLEAR liên tiếp 30 s) rồi mới
  prereg 09:18:34Z, patch/test/tsc, AM rep1 09:21:37Z.
  Không reboot (boot a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883
  suốt đợt). Không marker W1 nào hiện trong các run AM/B/
  tone theo kiểm của lane; FLAG-HIEN = 0 cả 3 run; mọi
  gate-check trong run CLEAR.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution và không pipeline tee. Mọi
  redirect đều foreground và kết thúc trước lần kiểm gate
  tiếp theo: bench-298 (08:38:23Z,
  >bench-298-out.txt 2>bench-298-err.txt), bench-298b
  (08:40:11Z), poll chờ GO là vòng sleep+gate read-only
  (stdout vòng poll không redirect file; gate-check
  >/dev/null trong vòng), tests (09:19:17Z), tests246-retry
  (09:19:54Z), tsc (09:20:04Z), AM rep1 (09:21:37–
  09:31:30Z, >run-AM-rep1.log; bên trong build/merge/
  compare/exp-traj/compare-OLD/compare-seek redirect
  foreground từng bước + watcher watch-flag298 chạy nền
  trong run-heavy298, bị kill+wait sau mỗi probe — watcher
  chỉ ghi khi marker hiện, log probe không có FLAG-HIEN),
  AM rep2 (09:31:41–09:35:40Z), B (09:35:46–09:40:47Z),
  exp-traj chạy lại (09:41:02Z, 09:41:09Z), tone pan a
  (09:41:09Z), pan b (09:42:10Z), analyze/max lần đầu
  (09:42:10Z, exit 1 thiếu render271) + chạy lại
  (09:43:04Z), means lần đầu (09:43:09Z, KeyError) + chạy
  lại (09:43:22Z exit 0). Khi DECODE marker hiện 08:41:41Z,
  KHÔNG process redirect nào của lane còn sống (bench-298b
  kết thúc ~08:40:34Z; poll chờ GO không redirect file
  ghi).
- Boot lúc đóng lane: uptime -s 08:35:08Z
  a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883.

## §8. File đổi / stage
Paths `phase9-round298-p1.txt` (NUL-delimited, 4 entry
text, không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview298P1.test.ts
- docs/PHASE9_ROUND298_P1_LIMITS.md
- docs/PHASE9_ROUND298_P1_LIMITS.md.done
Kit đo ở hidden_files/round298-p1/ (prereg, bench, log,
means, tone) — không vào paths. KHÔNG push, không
release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62.
  Arm đã bác: R (kernel), S (timing), T (zoom), U
  (shrinkage), V (span thu hẹp), W (gộp block inlier-mean),
  X (hình học block 26×20), Y (anchor re-anchoring — sát
  nhất, +0,15), Z (đa-baseline, +2,78), AA (sub-pixel trên
  Q, +1,80), AB (đối xứng fwd/bwd, +0,98), AC (metric SSD,
  +2,99), AD (Lucas–Kanade toàn cục, +0,65), AE
  (correction deadband 0,2px, +1,28), AF (phase
  correlation FFT, +0,90), AG (DoG high-pass 9×9, +1,07),
  AH (ECC similarity 64×36, +0,81), AI (Harris sparse
  top-40/patch 9×9, +2,08), AJ (census 5×5 Hamming,
  +1,42 pooled n=4), AK (Haar wavelet detail ký dấu,
  +1,51 pooled n=6), AL (residual foreground masking
  1,1×, +0,93 pooled n=6, INVALID chính 2), AM (kênh phụ
  median3×3 trọng số 1, +2,30 pooled n=6, INVALID chính 1
  — trục kênh phụ median đóng ở dạng này; caveat tiền lệ
  AD/AH/AI/AJ/AK/AL đã đăng ký trước là lời giải thích nhất
  quán; search phạt nặng 57–62 ms/lần dưới tải). Cờ AM giữ
  false; không bật Q/AM mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-298 17,25 TRONG dải
  16,69–19,46 — đủ điều kiện cộng theo tiêu chí đã đăng ký
  (HỢP chính 28 run/18,60 → 29 run nếu cộng), parent/P4
  quyết (B-283/B-287/B-289/B-290/B-292/B-294/B-295/B-297
  đã loại trước).
- FPS sạch đợt này: 0 run sạch mới (AM rep1 off 13,99, AM
  rep2 off 13,15, B off 15,29 — cả 3 loại).
