# PHASE9_ROUND304_P1_LIMITS — P1-304 (Editing Core — H1 arm AS / B-verify / tone / FPS)

Đợt 304 mở 02:35:51Z 15/12/2026 (09:35:51 +07); FREEZE
04:35Z; hạn cứng 05:35Z. P1-304 (aggregate 303 §14.2 (q)(j)):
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
divisive-norm (AP 17,42), morphological-gradient (AQ 19,09),
structure-tensor coherence (AR 18,18); Q 15,62 tốt nhất cách
bar 0,62; mọi cờ mặc định false, KHÔNG bật Q; (2) B-verify
(HỢP chính 31 run/18,56); (3) tone + FPS (pooled chính
34 run/0,58), tránh cửa DECODE/W1; tự khai process redirect
stdout. PREREGISTRATION trong kit (round304-p1/PREREG-304.md)
TRƯỚC run browser đầu tiên (sau bench offline). Mọi ghi
gate-check mọi đường marker (gate304.sh: 20 đường DECODE/W1 ×
ACTIVE/MEASURING gồm round304-t4 + find maxdepth 2)
`|| exit 1` cùng lệnh ghi, kể cả bench redirect và lần ghi
LIMITS này; run nặng chỉ sau DECODE GO. Boot đầu đợt:
uptime -s 00:12:28Z 15/12, boot_id
9657dc45-e658-4513-a30d-6e7c653c7850 (khác boot b1fccf62 của
đợt 303 — reboot giữa hai đợt, parent phán; giữ nguyên suốt
lane). Bench 02:38:00–02:39:25Z gate CLEAR; marker DECODE
sinh 02:41:02Z giữa lúc chạy unit tests (tự báo §6/§7),
BLOCKED tới GO bền vững 03:13:13Z (4 CLEAR 03:13:13–
03:14:06Z) rồi mới tsc/AS rep1 03:15:43Z.

## §0. Verdict (ĐÓNG ~03:40Z — P1-304, trước FREEZE)

- **Arm AS (Q + CHAMFER DISTANCE-TRANSFORM AUX thr=40 cap=8
  scale=4 w=1, trục trường khoảng cách hình học tới tập cạnh
  mạnh) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt
  nhất.** Pooled OLD stab10 **16,80** (sd 2,89, khoảng
  12,56–21,46, n=6 — rep1 mean 18,18, rep2 mean 15,43) vs
  bar ≤15 (cách 1,80), vs Q 15,62 (**+1,18**). stab9v
  **16,44** (sd 2,76) — tệ hơn Q 15,54 (+0,90); bal 15,51.
  Validity: rep1 **1 INVALID ngoài slot chính
  (shaky1080/bal tracked 7)**, rep1 all 23 snap main+seek;
  rep2 main-only 15/15, 0 INVALID; **INVALID chính = 0,
  trong trần 1 đã đăng ký**. Theo prereg pooled ≥ Q →
  **BÁC**: chamfer aux offline gap1/gap2 tốt hơn base (snap
  11,63 → 11,20, m20140 20,56 → 16,88; gap2 18,44/21,38 →
  16,43/15,74) không chuyển thành MAE browser — đúng caveat
  tiền lệ AD/AH/AI/AJ/AK/AL/AM/AN/AO/AP/AQ/AR đã đăng ký
  trước; search rep2 17,90 ms/lần (rep1 tải nặng 43,47).
  Trục chamfer distance-transform aux thr40/cap8/scale4/w1
  đóng ở dạng này. Cờ `STABILIZE_CHAMF_AS` giữ trong source,
  mặc định **false**; COHER_AR/MORPHGRAD_AQ/DIVNORM_AP/
  NGF_AO/SGM_AN/MEDFILT_AM/FGMASK_AL/HAAR_AK/CENSUS_AJ/
  HARRIS_AI/ECC_AH/DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/
  BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/
  AGGMEAN_W/MART_Q vẫn false (kiểm trực tiếp sau B — chỉ
  BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 TRONG dải rep B.**
  B main-only 15/15, 0 INVALID: static **2,0373** (neo
  2,037 ± 0,001 ✓), stab10 23,312/16,210/15,292 (mean
  **18,27 — TRONG dải rep B 16,69–19,46, đủ điều kiện cộng
  HỢP chính 31 run/18,56 theo tiêu chí đã đăng ký →
  32 run/≈18,55 nếu cộng, parent/P4 quyết cuối**), stab9v
  15,72, bal 17,42, none 13,59. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 byte, md5
  42d07fbf09c5054e2bd685b06d8590fe (trùng tên/md5 bundle B
  đợt 288–303 — code AS bị tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,045681 dB**
  ≤ ngưỡng 0,055 (0/28 vượt); vid cửa dài max ngoài cửa sổ
  đầu **0,034359 dB** ≤ 0,12 (0/14); loop-wrap 0; UI 5/5 cả
  hai lần.
- **FPS — 2 run sạch mới.** AS rep1 off 7,13/stab10 5,49
  tỉ lệ 0,77 nhưng off < 18 (không sạch); AS rep2 off
  25,35/stab10 12,50 tỉ lệ **0,49 SẠCH**; B off 36,96/
  stab10 17,28 tỉ lệ **0,47 SẠCH**. Pooled sạch script
  41 run/0,56 (nhãn cũ "261-273" trong kit; parent/P4 quyết
  pooled chính từ neo 34 run/0,58). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** clone kit/bench-304/adapt/prereg/patch/test
  02:37–02:40Z khi CLEAR; marker DECODE sinh 02:41:02Z
  GIỮA unit tests (tests bắt đầu 02:40:52Z gate CLEAR, log
  mtime 02:41:08Z — ứng viên ghi-trong-cửa tự báo §6, P3/T4
  quét quyết cuối); CLEAR ngắn 02:44:11Z (smoke xong),
  BLOCKED 02:45:07–03:12:25Z (poll read-only, lane không
  ghi/run), GO bền vững 03:13:13Z (4 CLEAR); tsc
  03:14:11Z, AS rep1 03:15:43Z, rep2 03:29:19Z, B
  03:32:58Z, tone 03:36:23Z. Không marker W1/DECODE nào
  hiện trong các run AS rep1/rep2/B/tone theo kiểm của lane
  (mọi gate-check trong run CLEAR, FLAG-HIEN = 0 cả 3 log).
  Chi tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AS — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AS = Q + CHAMFER DISTANCE-TRANSFORM AUX
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AS như các arm trước), mọi cờ arm khác false. Chỉ đổi
  estimateTranslation: cạnh mạnh Sobel/4 gradient magnitude
  > 40, DT chamfer hai lượt (1/1,414) tới cạnh gần nhất kẹp
  8 nhân 4, cost block = SAD luma + 1·Σ|ΔDT|, cùng 5 block
  bàn cờ 20×18, gộp trung vị + confidence như cũ, texture
  luma gốc < 1,0 → (0,0) confidence 0. Cờ mới
  STABILIZE_CHAMF_AS mặc định false, THR=40, CAP=8, SCALE=4,
  WEIGHT=1. Khác mọi trục đã đóng: DT là trường khoảng cách
  hình học toàn cục tới tập cạnh (phụ thuộc cạnh xa tới 8px,
  lan truyền hai lượt) — không hướng gradient AO, không bất
  đẳng hướng tensor AR, không range 3×3 AQ, không đáp ứng
  góc thưa AI, không lọc tuyến tính AG/AK, không median,
  không census, không chuẩn hóa chia AP, không mặt nạ
  residual AL, không metric SSD, không SGM.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-304 exit 0, gate CLEAR): baseQ gap1 snap 11,63
  m20140 20,56 drift 14,7, gap2 18,44/21,38, gap5
  11,71/17,69; **chamfer40 w1 gap1 11,20/16,88 drift 15,8,
  gap2 16,43/15,74, gap5 11,71/17,69**. Biến thể loại:
  bilateral sr12–48 (gap1 m 21,87–28,01), gradmag (gap1 m
  39,57–41,41), entropy9 (gap1 m 22,13/26,79), rank9 w1
  (gap1 11,19/18,57 nhưng gap2 18,35/20,96 — ứng viên thứ
  hai, họ rank gần census AJ), poster32/msb128 (gap1 m
  23,52–37,99), chamfer25 (gap1 m 25,09–25,42), chamfer60
  (gap1 m 23,75–29,79), aniso k12/k24 (gap1 m 28,01–33,01).
  Chọn chamfer40 w1 cân bằng gap1+gap2, trọng số bằng nhau
  nguyên tắc. Caveat: tiền lệ AD/AH/AI/AJ/AK/AL/AM/AN/AO/
  AP/AQ/AR offline tốt browser bác; DT bão hòa 32 xa cạnh
  >8px; cost gấp đôi số hạng/pixel cộng DT hai lượt.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 31 run/18,56; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52; AG 16,69; AH 16,43;
  AI 17,70; AJ 17,04; AK 17,13; AL 16,55; AM 17,92;
  AN 16,52; AO 16,87; AP 17,42; AQ 19,09; AR 18,18.
  B-verify kỳ vọng static 2,037 ± 0,001, stab10 trong dải
  16,69–19,46. Tone ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ
  run sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, 1abc7be6dd18ce21eb9cf70f46887aa6): thêm
   `STABILIZE_CHAMF_AS = false`,
   `STABILIZE_CHAMF_AS_THR = 40`,
   `STABILIZE_CHAMF_AS_CAP = 8`,
   `STABILIZE_CHAMF_AS_SCALE = 4`,
   `STABILIZE_CHAMF_AS_WEIGHT = 1`, helper thuần
   `stabilizeChamfFrame` (DT chamfer hai lượt tới cạnh mạnh
   Sobel/4 > 40, kẹp 8 nhân 4) + `stabilizeChamfTranslation`
   (cost SAD + 1·Σ|ΔDT|), nhánh AS trước COHER_AR trong
   wrapper estimateTranslation (texture luma gốc < 1,0 →
   (0,0) confidence 0; null → fallback block cũ); cờ tắt =
   hành vi cũ. preview.tsx KHÔNG đổi (md5 0160a9e2 giữ
   nguyên).
2. `apps/web/src/lib/stabilizePreview304P1.test.ts` mới, 5
   check: cờ AS + mọi cờ arm cũ false, thr/cap/scale/weight;
   khung hằng → DT 32, hỏng → null; bậc thang dọc DT 0 tại
   cạnh, 12 tại −3px, 24 tại +6px, kẹp 32 xa cạnh; DT bất
   biến offset; chamf-aux block-matching khôi phục dịch
   (3,−2) blocksUsed 5, cờ tắt estimate nguyên (3,−2).
Trong các run AS script flip `STABILIZE_CHAMF_AS=true`
(MART_Q=true, COHER_AR/MORPHGRAD_AQ/DIVNORM_AP/NGF_AO/
SGM_AN/MEDFILT_AM/FGMASK_AL/HAAR_AK/CENSUS_AJ/HARRIS_AI/
PHASE_AF=false cưỡng chế); run B flip về false cùng các cờ
arm khác. Source cuối đã kiểm: mọi cờ arm false, MODE=frame,
STRIDE=2, md5 như trên.

## §3. Số đo arm AS
Bundle AS staging `index-B35cb4Uy.js`, 1.865.317 byte
(build exit 0, COPY_DIST=0 — không copy dist chung).
- **AS rep1 all** (chạy sau GO 03:15:43Z, xong 03:29:13Z):
  **1 INVALID ngoài slot chính (shaky1080/bal tracked 7)**;
  main+seek 23 snap. Static OLD **2,0376**. Stab10 mean
  18,18; stab15 mean 15,64; stab21 mean 15,47; bal mean
  14,93; none 20,74. FPS off 7,13/stab10 5,49 (tỉ lệ 0,77,
  off < 18, **không sạch**); search 43,47 ms/lần (tải nặng).
- **AS rep2 main-only** (03:29:19–03:32:53Z): 15/15, 0
  INVALID. Static OLD **2,0375**. Stab10 mean 15,43;
  stab15 mean 18,09; stab21 mean 15,80; bal mean 16,08;
  none 13,59. FPS off 25,35/stab10 12,50 (tỉ lệ 0,49,
  **SẠCH**); search 17,90 ms/lần.
- **Pooled (means-304-p1.py, exit 0):** stab10 **16,80**
  (sd 2,89, khoảng 12,56–21,46, n=6), stab9v **16,44**
  (sd 2,76), bal 15,51.

## §4. B-verify / tone / FPS
- B main-only (03:32:58–03:36:16Z): build exit 0, probe
  15/15, 0 INVALID. Static 2,0373 (ĐẠT neo); stab10 mean
  18,27 (**TRONG dải 16,69–19,46 — đủ điều kiện cộng HỢP
  → 32 run/≈18,55**, parent/P4 quyết); stab15 mean 14,79;
  stab21 mean 14,10; bal mean 17,42; stab9v 15,72; none
  13,59. FPS off 36,96/stab10 17,28 (tỉ lệ 0,47, **SẠCH**);
  search 8,85 ms/lần.
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,045681 dB ≤ 0,055; vid max ngoài cửa sổ đầu
  0,034359 dB ≤ 0,12; loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests304.sh`: exit 0, hồi quy 245–304
  PASS, TOTAL-OK-LINES 373 (log tests304.log; marker DECODE
  sinh giữa lúc chạy — §6).
- `tsc --noEmit` trong apps/web: exit 0 (03:14:11–03:15:31Z,
  sau GO).
- Build exit 0 cả 3 run (AS rep1/rep2, B); COPY_DIST=0.
  merge/compare/exp-traj/compare-OLD/compare-seek exit 0
  cả 3 run. Means exit 0 lần đầu.

## §6. Lỗi kit / ứng viên (tự báo)
- **Mọi ghi đợt này đều có gate-check `|| exit 1` trong
  cùng lệnh** (clone kit, bench-304, adapt kit, prereg,
  patch, test, tests, tsc, run, tone, means, LIMITS).
- **ỨNG VIÊN ghi-trong-cửa DECODE (tự báo):** unit tests
  bắt đầu 02:40:52Z khi gate CLEAR (gate-check cùng lệnh),
  marker DECODE-MEASURING sinh 02:41:02,49Z GIỮA lúc chạy,
  tests304.log mtime 02:41:08,76Z — redirect log + file
  test-cjs của run-tests304.sh ghi tiếp ~6 s trong cửa
  smoke trước khi lane thấy BLOCKED ở kiểm 02:41:09Z. Lane
  không chạy lại tests sau GO (kết quả exit 0 đã có, chạy
  lại không đổi số đo arm); P3/T4 quét độc lập quyết F hay
  caveat. Mọi ghi khác của lane ngoài cửa theo kiểm của
  lane: bench xong 02:39:25Z trước marker; khoảng
  02:41:09–03:13:13Z lane chỉ poll read-only, không ghi
  file nào (CLEAR ngắn 02:44:11Z lane KHÔNG coi là GO).
- **AS rep1 INVALID shaky1080/bal tracked 7 (ngoài slot
  chính)** — tự khai, INVALID chính = 0 trong trần prereg,
  không chạy lại chọn rep. FPS rep1 off 7,13 không sạch
  (tải nặng, search 43,47 ms/lần).
- Clone kit `cp -a` lỗi preserve ownership cho tone/test-cjs
  (exit 1) nhưng file copy đủ — tự báo, không ảnh hưởng đo.
- Means nhãn FPS sạch còn ghi "(261-273)" 41 run/0,56
  (chuỗi cũ + 2 run sạch mới đợt này). Tone SUFFIX env vẫn
  là PAN294_SUFFIX (legacy, đã dùng đúng tên). Manifest
  probe không ghi chamfAS (chỉ ghi một số cờ cũ) — cờ run
  xác minh qua log consts của run304.sh (grep verify từng
  cờ trước build, exit 1 nếu sai). Compare-seek AS ghi file
  kết quả tên compare-304-p1-seek-runAR-results.json (tên
  nội bộ script kế thừa) — số đo đọc từ log compare-seek.

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Clone kit 02:37:22Z, bench-304 viết 02:37:56Z, bench chạy
  02:38:00–02:39:25Z (gate CLEAR suốt, exit 0), adapt kit
  02:39:57Z, prereg 02:40:19Z, patch source 02:40:35Z, test
  file 02:40:47Z, unit tests 02:40:52–02:41:08Z (marker
  DECODE sinh 02:41:02,49Z giữa tests — ứng viên §6), poll
  read-only BLOCKED 02:41:18Z–02:43:18Z, CLEAR 02:44:11Z,
  BLOCKED 02:45:07–03:12:25Z, GO bền vững 03:13:13Z (4
  CLEAR 03:13:13/03:13:58/03:14:01/03:14:06Z); tsc
  03:14:11–03:15:31Z (exit 0), AS rep1 03:15:43–03:29:13Z,
  AS rep2 03:29:19–03:32:53Z, B 03:32:58–03:36:16Z, tone
  pan a 03:36:23–03:37:08Z, pan b 03:37:10–03:37:55Z,
  analyze/max 03:37:58Z, means 03:38:00–03:38:03Z (exit 0).
  Không marker W1/DECODE nào hiện trong các run AS/B/tone
  theo kiểm của lane; mọi gate-check trong run CLEAR,
  FLAG-HIEN = 0 cả 3 log.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution và không pipeline tee. Mọi
  redirect đều foreground và kết thúc trước lần kiểm gate
  tiếp theo, trừ unit tests §6: bench-304
  (02:38:00–02:39:25Z, >bench-304-out.txt
  2>bench-304-err.txt, timeout 100, exit 0 trước marker),
  tests (02:40:52–02:41:08Z, >tests304-console.log, bên
  trong run-tests304.sh ghi tests304.log — marker sinh
  02:41:02Z giữa chừng, ứng viên tự báo), poll chờ GO là
  vòng sleep+gate read-only (stdout vòng poll không redirect
  file; gate-check | tail trong vòng), tsc (03:14:11Z),
  AS rep1 (03:15:43–03:29:13Z, >run-AS-rep1.log; bên trong
  build/merge/compare/exp-traj/compare-OLD redirect
  foreground từng bước + watcher watch-flag304 chạy nền và
  bị kill+wait sau mỗi probe — watcher chỉ ghi khi marker
  hiện, log probe không có FLAG-HIEN), AS rep2
  (03:29:19–03:32:53Z), B (03:32:58–03:36:16Z), tone pan a
  (03:36:23Z), pan b (03:37:10Z), analyze/max (03:37:58Z),
  means (03:38:00Z).
- Boot lúc đóng lane: uptime -s 00:12:28Z 15/12
  9657dc45-e658-4513-a30d-6e7c653c7850.

## §8. File đổi / stage
Paths `phase9-round304-p1.txt` (NUL-delimited, 4 entry
text, không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview304P1.test.ts
- docs/PHASE9_ROUND304_P1_LIMITS.md
- docs/PHASE9_ROUND304_P1_LIMITS.md.done
LIMITS cũng nộp tại hidden_files/round304-p1/P1_LIMITS.md
(+ P1_LIMITS.md.done) theo brief đợt 304; kit đo ở
hidden_files/round304-p1/ (prereg, bench out, log, means,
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
  chính 1), AR (structure-tensor coherence aux r2 scale32
  w=1, +2,56 pooled n=5, INVALID chính 1), AS (chamfer
  distance-transform aux thr40 cap8 scale4 w=1, +1,18
  pooled n=6, INVALID chính 0 — trục trường khoảng cách
  cạnh đóng ở dạng này; caveat tiền lệ AD/AH/AI/AJ/AK/AL/
  AM/AN/AO/AP/AQ/AR đã đăng ký trước là lời giải thích nhất
  quán; search 17,90 ms/lần rep2). Cờ AS giữ false; không
  bật Q/AS mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-304 18,27 TRONG dải
  16,69–19,46 — đủ điều kiện cộng theo tiêu chí đã đăng
  ký (HỢP chính 31 run/18,56 → 32 run/≈18,55 nếu cộng),
  parent/P4 quyết.
- FPS sạch đợt này: 2 run sạch mới (AS rep2 off 25,35 tỉ
  lệ 0,49, B off 36,96 tỉ lệ 0,47; AS rep1 off 7,13 loại);
  pooled script nhãn cũ 41 run/0,56, parent/P4 quyết pooled
  chính từ neo 34 run/0,58.
- Ứng viên ghi-trong-cửa DECODE: unit tests log ghi tiếp
  ~6 s sau khi marker sinh 02:41:02Z (§6/§7) — P3/T4 quét
  quyết cuối, lane tự báo đầy đủ.
