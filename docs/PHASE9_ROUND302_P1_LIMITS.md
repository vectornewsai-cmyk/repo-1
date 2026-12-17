# PHASE9_ROUND302_P1_LIMITS — P1-302 (Editing Core — H1 arm AQ / B-verify / tone / FPS)

Đợt 302 mở 20:35:51Z 14/12/2026 (03:35:51 +07 15/12); FREEZE
22:35Z; hạn cứng 23:35Z. P1-302 (aggregate 301 §14.2 (q)(j)):
(1) H1 arm kế tiếp KHÁC trục aggregation (W 16,31), span (V
17,71), shrinkage (U 16,71), zoom/crop (T 17,00), timing
(S 16,10), kernel (R 15,68), block-geometry (X 16,73), anchor
(Y 15,77), multi-baseline (Z 18,40), sub-pixel (AA 17,42),
đối xứng estimator (AB 16,60), metric SSD (AC 18,61), dense
LK (AD 16,27), deadband (AE 16,90), phase-correlation (AF
16,52), DoG (AG 16,69), similarity-ECC (AH 16,43), Harris
(AI 17,70), census (AJ 17,04), Haar (AK 17,13), mặt nạ
residual (AL 16,55), kênh phụ median (AM 17,92), SGM
spatial-coherence (AN 16,52), NGF gradient-field (AO 16,87),
divisive-norm (AP 17,42); Q 15,62 tốt nhất cách bar 0,62;
mọi cờ mặc định false, KHÔNG bật Q; (2) B-verify (HỢP chính
29 run/18,55, loại B-283/B-287/B-289/B-290/B-292/B-294/
B-295/B-297/B-299/B-300/B-301); (3) tone + FPS, tránh cửa
DECODE/W1; tự khai process redirect stdout. PREREGISTRATION
trong kit (round302-p1/PREREG-302.md) TRƯỚC run browser đầu
tiên (sau bench offline). Mọi ghi gate-check mọi đường marker
(gate302.sh: 20 đường DECODE/W1 × ACTIVE/MEASURING gồm
round302-t4 + find maxdepth 2) `|| exit 1` cùng lệnh ghi, kể
cả bench redirect và lần ghi LIMITS này; run nặng chỉ sau
DECODE GO. Boot đầu đợt: uptime -s 18:59:34Z, boot_id
5077fc1e-67ed-435b-a25a-80dbc626946a; reboot giữa đợt
21:35:56Z, boot_id 22cd3e57-ba42-49ed-ae17-73e3f4181805
(sau probe AQ rep2, trong compare-OLD — chạy lại compare-OLD
trọn trên boot mới). Bench 20:38:22–20:39:42Z DỪNG trước
marker DECODE 20:41:23Z (ứng viên S1-301: không ghi vào
cửa); marker BLOCKED 20:41:23–20:44:29Z, CLEAR 10 s,
BLOCKED 20:44:39–21:13:32Z; GO bền vững 21:14:03Z (4 CLEAR
liên tiếp) rồi mới adapt kit/prereg/patch/test/AQ rep1
21:18:49Z.

## §0. Verdict (ĐÓNG ~21:45Z — P1-302, trước FREEZE)

- **Arm AQ (Q + MORPHOLOGICAL GRADIENT AUX range 3×3 w=1,
  trục toán tử hình thái học thứ tự dilate−erode) — BÁC
  theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.**
  Pooled OLD stab10 **19,09** (sd 1,86, khoảng
  16,99–21,82, n=5 — rep1 mean 19,40 trên 2 slot hợp lệ,
  rep2 mean 18,87) vs bar ≤15 (cách 4,09), vs Q 15,62
  (**+3,47**, tệ nhất trong các arm gần đây). stab9v
  **17,96** (sd 2,44) — tệ hơn Q 15,54 (+2,42); bal 15,35.
  Validity: rep1 **2 INVALID (stab10-t1 tracked 5 — slot
  chính; bal-t1 tracked 6 — ngoài slot chính)**, seek
  harness CDP chết 2 lần ở noisy1080/d05 (main-only
  partial, §6); rep2 main-only 15/15, 0 INVALID;
  **INVALID chính = 1, trong trần 1 đã đăng ký**. Theo
  prereg pooled ≥ Q → **BÁC**: morphological-gradient aux
  offline gap1/gap5 tốt hơn base (snap 11,63 → 9,10,
  m20140 20,56 → 14,52; gap5 11,71/17,69 → 10,15/12,11)
  không chuyển thành MAE browser — đúng caveat tiền lệ
  AD/AH/AI/AJ/AK/AL/AM/AN/AO/AP + nhạy nhiễu xung đã đăng
  ký trước; search rep1 64,09 ms/lần (off 7,53, tải nặng),
  rep2 18,25 ms/lần. Trục morphological-gradient aux w=1
  đóng ở dạng này. Cờ `STABILIZE_MORPHGRAD_AQ` giữ trong
  source, mặc định **false**; DIVNORM_AP/NGF_AO/SGM_AN/
  MEDFILT_AM/FGMASK_AL/HAAR_AK/CENSUS_AJ/HARRIS_AI/ECC_AH/
  DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/
  SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/
  MART_Q vẫn false (kiểm trực tiếp sau B — chỉ
  BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 TRONG dải rep B.**
  B main-only 15/15, 0 INVALID: static **2,0369** (neo
  2,037 ± 0,001 ✓), stab10 22,4071/19,9365/12,8099 (mean
  **18,38 — TRONG dải rep B 16,69–19,46, đủ điều kiện cộng
  HỢP chính 29 run/18,55 theo tiêu chí đã đăng ký →
  30 run/18,54 nếu cộng, parent/P4 quyết cuối**), stab9v
  16,21, bal 16,64, none 1,95. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 byte, md5
  42d07fbf09c5054e2bd685b06d8590fe (trùng tên/md5 bundle B
  đợt 288–301 — code AQ bị tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,047125 dB**
  ≤ ngưỡng 0,055 (0/28 vượt); vid cửa dài max ngoài cửa sổ
  đầu **0,045436 dB** ≤ 0,12 (0/14); loop-wrap 0; UI 5/5 cả
  hai lần.
- **FPS — 2 run sạch mới (AQ rep2 + B), AQ rep1 không
  sạch.** AQ rep1 off 7,53/stab10 2,45 (off < 18, loại);
  AQ rep2 off 36,62/stab10 17,68 **SẠCH tỉ lệ 0,48**; B
  off 23,60/stab10 17,07 **SẠCH tỉ lệ 0,72**. Pooled sạch
  script 39 run/0,57 (nhãn cũ "261-273" trong kit, gồm
  AQ-302 sạch 0,48 + B-302 sạch 0,72; parent/P4 quyết
  pooled chính). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** clone kit/bench-302/302b 20:37–20:39Z khi
  CLEAR, bench dừng 20:39:42Z trước marker 20:41:23Z;
  marker 20:41:23–21:13:32Z (CLEAR 10 s ở 20:44:29Z giữa
  hai cửa) lane không ghi/run (poll read-only); GO bền
  vững 21:14:03Z; adapt/prereg/patch/test 21:14–21:17Z;
  AQ rep1 21:18:49Z; reboot 21:35:56Z sau probe AQ rep2;
  B 21:37:36Z, tone 21:41:49Z. Không marker W1/DECODE nào
  hiện trong các run AQ rep1/rep2/B/tone theo kiểm của
  lane (mọi gate-check trong run CLEAR, FLAG-HIEN = 0 cả
  3 log). Chi tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AQ — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AQ = Q + MORPHOLOGICAL GRADIENT AUX
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AQ như các arm trước), mọi cờ arm khác false. Chỉ đổi
  estimateTranslation: mg(x)=max3×3(x)−min3×3(x) (biên
  kẹp) cả hai khung, cost block = SAD luma + 1·Σ|Δmg|,
  cùng 5 block bàn cờ 20×18, gộp trung vị + confidence như
  cũ, texture luma gốc < 1,0 → (0,0) confidence 0. Cờ mới
  STABILIZE_MORPHGRAD_AQ mặc định false, WEIGHT=1. Khác mọi
  trục đã đóng: toán tử hình thái học thứ tự (hiệu hai cực
  trị) — không lọc tuyến tính DoG/Haar, không median (giá
  trị giữa), không hướng gradient NGF, không census, không
  chuẩn hóa chia AP, không metric SSD, không SGM.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-302/302b, dừng trước marker): baseQ gap1 snap
  11,63 m20140 20,56 drift 14,7, gap2 18,44/21,38, gap5
  11,71/17,69; **morphAux1 gap1 9,10/14,52 drift 9,6,
  sparse7 8,42/9,10, gap2 18,44/18,25, gap3 19,15/26,84,
  gap5 10,15/12,11**. Biến thể loại: PSR gate/weighted
  (gap1 m 18,57–28,78), all10/topTex5 (26,13/29,68),
  bilateral (22,52–37,64), Perona-Malik (26,50–34,59), TV
  (phân kỳ), histeq 40,96, gradient-weighted SAD
  22,19–24,27, mode-cluster 21,63; morphOnly gap1
  7,97/16,13 nhưng gap2 27,99/27,73; aux0.5/0.75 gap2 tốt
  (10,82/10,68) nhưng gap1 m 17,13–21,15; aux1.25/1.5/2,
  range5×5, tophat/blackhat/opening/closing tệ hoặc không
  cân bằng. Chọn w=1 nguyên tắc trọng số bằng nhau.
  Caveat: tiền lệ AD/AH/AI/AJ/AK/AL/AM/AN/AO/AP offline
  tốt browser bác; mg nhạy nhiễu xung; cost gấp đôi số
  hạng/pixel.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled rep1 all + rep2 main-only; không chọn rep (rep1
  seek harness chết → main-only partial, §6, không chạy
  lại main chọn lọc).
- Neo: B HỢP chính 29 run 18,55; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52; AG 16,69; AH 16,43;
  AI 17,70; AJ 17,04; AK 17,13; AL 16,55; AM 17,92;
  AN 16,52; AO 16,87; AP 17,42. B-verify kỳ vọng static
  2,037 ± 0,001, stab10 trong dải 16,69–19,46. Tone ngưỡng
  0,055 dB, vid 0,12 dB. FPS chỉ run sạch off ≥ 18 vào
  pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, 331473fcaa18037c12bcf89cadcd1544): thêm
   `STABILIZE_MORPHGRAD_AQ = false`,
   `STABILIZE_MORPHGRAD_AQ_WEIGHT = 1`, helper thuần
   `stabilizeMorphGradFrame` (range 3×3 biên kẹp) +
   `stabilizeMorphGradTranslation` (cost SAD + 1·Σ|Δmg|),
   nhánh AQ trước DIVNORM_AP trong wrapper
   estimateTranslation (texture luma gốc < 1,0 → (0,0)
   confidence 0; null → fallback block cũ); cờ tắt = hành
   vi cũ. Preview.tsx KHÔNG đổi (md5 0160a9e2 giữ nguyên).
2. `apps/web/src/lib/stabilizePreview302P1.test.ts` mới, 5
   check: cờ AQ + mọi cờ arm cũ false, weight=1; khung
   hằng → mg 0, hỏng → null; mg bất biến offset, gain 2×
   gấp đôi; bậc thang dọc mg = biên độ; morph-aux
   block-matching khôi phục dịch (3,−2) blocksUsed 5, cờ
   tắt estimate nguyên (3,−2).
Trong các run AQ script flip `STABILIZE_MORPHGRAD_AQ=true`
(MART_Q=true, DIVNORM_AP/NGF_AO/SGM_AN/MEDFILT_AM/
FGMASK_AL/HAAR_AK/CENSUS_AJ/HARRIS_AI/PHASE_AF=false cưỡng
chế); run B flip về false cùng các cờ arm khác. Source
cuối đã kiểm: mọi cờ arm false, MODE=frame, STRIDE=2, md5
như trên.

## §3. Số đo arm AQ
Bundle AQ staging `index-C8zxzcOt.js`, 1.864.710 byte
(build exit 0, COPY_DIST=0 — không copy dist chung).
- **AQ rep1 all→main-only partial** (chạy sau GO
  21:18:49Z, main xong ~21:24:43Z): **2 INVALID (stab10-t1
  tracked 5 slot chính, bal-t1 tracked 6)**; seek harness
  CDP chết ở noisy1080/d05 21:27:51Z + retry seek chết
  cùng chỗ 21:31:46Z (exit 2, manifest seek không lưu —
  merge main-only partial=true, không chạy lại main).
  Static OLD **2,0375**. Stab10 (2 slot hợp lệ)
  16,9909/21,8189 (mean 19,40); stab15 mean 16,87; stab21
  mean 17,45; bal mean 17,82 (2 slot); none 13,59. FPS off
  7,53/stab10 2,45 (không sạch); search 64,09 ms/lần dưới
  tải nặng.
- **AQ rep2 main-only** (21:33:22Z, probe xong 21:35:51Z;
  reboot 21:35:56Z trong compare-OLD, chạy lại compare-OLD
  trọn 21:36:56Z): 15/15, 0 INVALID. Static OLD **2,0373**.
  Stab10 mean 18,87; stab15 mean 16,05; stab21 mean 19,60;
  bal mean 13,71; none 2,07. FPS off 36,62/stab10 17,68
  (**SẠCH tỉ lệ 0,48**); search 18,25 ms/lần.
- **Pooled (means-302-p1.py, exit 0):** stab10 **19,09**
  (sd 1,86, khoảng 16,99–21,82, n=5), stab9v **17,96**
  (sd 2,44), bal 15,35.

## §4. B-verify / tone / FPS
- B main-only (21:37:36–21:41:38Z): build exit 0, probe
  15/15, 0 INVALID. Static 2,0369 (ĐẠT neo); stab10 mean
  18,38 (**TRONG dải 16,69–19,46 — đủ điều kiện cộng HỢP
  → 30 run/18,54**, parent/P4 quyết); stab15 mean 13,95;
  stab21 mean 16,30; bal mean 16,64; stab9v 16,21; none
  1,95. FPS off 23,60/stab10 17,07 (**SẠCH tỉ lệ 0,72**).
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,047125 dB ≤ 0,055; vid max ngoài cửa sổ đầu
  0,045436 dB ≤ 0,12; loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests302.sh`: lần 1–2 exit 1 chỉ test
  246 tỉ lệ tăng tốc 1,94×/1,51× < 2× dưới tải (test 302
  PASS); lần 3 exit 0, hồi quy 245–302 PASS,
  TOTAL-OK-LINES 363 (log tests302.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AQ rep1/rep2, B); COPY_DIST=0.
  merge/compare/exp-traj/compare-OLD exit 0 (compare AQ
  rep1 lần đầu exit 1 do EDQUOT ghi PNG tạm sau comb720 —
  chạy lại trọn trên bản sao retry1 exit 0, json copy về;
  compare-seek AQ exit 1 thiếu slot seek partial, tự báo
  §6; compare-seek B exit 0).

## §6. Lỗi kit / ứng viên (tự báo)
- **Mọi ghi đợt này đều có gate-check `|| exit 1` trong
  cùng lệnh** (clone kit, bench-302/302b, adapt kit,
  prereg, patch, test, run, tone, means, LIMITS); không lần
  ghi nào thiếu gate-check theo kiểm của lane. Bench dừng
  20:39:42Z trước marker 20:41:23Z — không process redirect
  nào của lane còn sống khi marker hiện (ứng viên S1-301
  không tái diễn theo kiểm của lane).
- **Seek harness CDP chết 2 lần** (AQ rep1 seek 21:27:51Z +
  retry 21:31:46Z, cùng noisy1080/d05, saveManifest không
  lưu được) — rep1 merge main-only partial=true, INVALID
  stab10-t1/bal-t1 giữ nguyên, không chạy lại main chọn
  lọc; compare-seek AQ exit 1 thiếu slot seek.
- **EDQUOT compare AQ rep1** lần đầu (ghi PNG tạm) —
  compare-302-p1-results.json thiếu ở retry1, means lần
  đầu exit 1 FileNotFound; chạy lại compare trọn exit 0
  sau khi quota giải phóng, means exit 0.
- **Reboot giữa đợt 21:35:56Z** (boot 5077fc1e → 22cd3e57)
  sau probe AQ rep2, trong compare-OLD; chạy lại
  compare-OLD trọn trên boot mới, số đo probe không đổi.
- Test 246 tỉ lệ tăng tốc FAIL 2 lần dưới tải rồi PASS lần
  3 (exit 0 toàn suite). Means nhãn FPS sạch còn ghi
  "(261-273)" 39 run/0,57 (chuỗi cũ, gồm AQ/B-302 sạch).
  Tone SUFFIX env vẫn là PAN294_SUFFIX (legacy, đã dùng
  đúng tên). Manifest probe không ghi morphgradAQ (chỉ ghi
  một số cờ cũ) — cờ run xác minh qua log consts của
  run302.sh (grep verify từng cờ trước build, exit 1 nếu
  sai).
- **AQ rep1 INVALID stab10-t1 (chính) + bal-t1** — tự khai,
  INVALID chính = 1 trong trần prereg, không chạy lại
  chọn rep.

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Clone kit/bench-302/302b 20:37–20:39Z khi gate CLEAR
  (mọi ghi gate-check `|| exit 1` cùng lệnh, bench timeout
  cứng dừng trước marker dự kiến); DECODE marker
  20:41:23Z, lane dừng mọi ghi, poll read-only (BLOCKED
  20:41:23–20:44:29Z, CLEAR 20:44:29Z 10 s, BLOCKED
  20:44:39–21:13:32Z) tới GO bền vững 21:14:03Z (4 CLEAR);
  adapt 21:14:21Z, prereg 21:14:40Z, patch 21:14:53Z, test
  21:15:07Z, tests 21:15:12Z, tsc 21:15:47Z (exit 0), AQ
  rep1 21:18:49Z, seek retry 21:28:02Z, hậu xử lý main-only
  21:32:35Z, AQ rep2 21:33:22Z, reboot 21:35:56Z,
  compare-OLD chạy lại 21:36:56Z, B 21:37:36Z, tone pan a
  21:41:49Z, pan b 21:42:41Z, analyze/max 21:43:39Z, means
  21:43:40Z (exit 1 thiếu json) + 21:44:22Z (exit 0), tests
  lần 3 21:44:40Z exit 0. Không marker W1/DECODE nào hiện
  trong các run AQ/B/tone theo kiểm của lane; mọi
  gate-check trong run CLEAR, FLAG-HIEN = 0.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution và không pipeline tee. Mọi
  redirect đều foreground và kết thúc trước lần kiểm gate
  tiếp theo: bench-302 (20:38:22–20:39:15Z,
  >bench-302-out.txt 2>bench-302-err.txt, timeout 80),
  bench-302b (20:39:30–20:39:42Z, timeout 40), poll chờ GO
  là vòng sleep+gate read-only (stdout vòng poll không
  redirect file; gate-check >/dev/null trong vòng), tests
  (21:15:12Z, 21:17:47Z, 21:44:40Z), tsc (21:15:47Z), AQ
  rep1 (21:18:49–21:27:51Z, >run-AQ-rep1.log; bên trong
  build/merge/compare/exp-traj/compare-OLD redirect
  foreground từng bước + watcher watch-flag302 chạy nền và
  bị kill+wait sau mỗi probe — watcher chỉ ghi khi marker
  hiện, log probe không có FLAG-HIEN), seek retry
  (21:28:02–21:31:46Z), hậu xử lý (21:32:35Z), AQ rep2
  (21:33:22–~21:36:12Z, reboot cắt compare-OLD, chạy lại
  21:36:56Z), B (21:37:36–21:41:38Z), tone pan a
  (21:41:49Z), pan b (21:42:41Z), analyze/max (21:43:39Z),
  compare chạy lại + means (21:43:54–21:44:26Z). Khi marker
  hiện 20:41:23Z, KHÔNG process redirect nào của lane còn
  sống (bench-302b xong 20:39:42Z; poll chờ GO không
  redirect file ghi).
- Boot lúc đóng lane: uptime -s 21:35:56Z
  22cd3e57-ba42-49ed-ae17-73e3f4181805.

## §8. File đổi / stage
Paths `phase9-round302-p1.txt` (NUL-delimited, 4 entry
text, không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview302P1.test.ts
- docs/PHASE9_ROUND302_P1_LIMITS.md
- docs/PHASE9_ROUND302_P1_LIMITS.md.done
LIMITS cũng nộp tại hidden_files/round302-p1/P1_LIMITS.md
(+ P1_LIMITS.md.done) theo brief đợt 302; kit đo ở
hidden_files/round302-p1/ (prereg, bench out, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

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
  median3×3 trọng số 1, +2,30 pooled n=6, INVALID chính 1),
  AN (SGM chain-DP λ=200 L1, +0,90 pooled n=5, INVALID
  chính 1), AO (NGF eps200 w40, +1,25 pooled n=5, INVALID
  chính 1), AP (divisive normalization r8 eps10 scale32,
  +1,80 pooled n=6, INVALID chính 0), AQ (morphological
  gradient aux range 3×3 w=1, +3,47 pooled n=5, INVALID
  chính 1 — trục toán tử hình thái học thứ tự đóng ở dạng
  này; caveat tiền lệ AD/AH/AI/AJ/AK/AL/AM/AN/AO/AP đã
  đăng ký trước là lời giải thích nhất quán; search
  18,25 ms/lần rep2). Cờ AQ giữ false; không bật Q/AQ mặc
  định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-302 18,38 TRONG dải
  16,69–19,46 — đủ điều kiện cộng theo tiêu chí đã đăng
  ký (HỢP chính 29 run/18,55 → 30 run/18,54 nếu cộng),
  parent/P4 quyết (B-283/B-287/B-289/B-290/B-292/B-294/
  B-295/B-297/B-299/B-300/B-301 đã loại trước).
- FPS sạch đợt này: 2 run sạch mới AQ-302 rep2 (off
  36,62, tỉ lệ 0,48) + B-302 (off 23,60, tỉ lệ 0,72; AQ
  rep1 off 7,53 loại); pooled script nhãn cũ 39 run/0,57
  gồm AQ/B-302, parent/P4 quyết pooled chính.
