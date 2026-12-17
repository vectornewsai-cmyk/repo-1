# PHASE9_ROUND299_P1_LIMITS — P1-299 (Editing Core — H1 arm AN / B-verify / tone / FPS)

Đợt 299 mở 11:35:51Z 14/12/2026 (18:35:51 +07); FREEZE
13:35Z; hạn cứng 14:35Z. P1-299 (aggregate 298 §14.2 (q)/(j)):
(1) H1 arm kế tiếp KHÁC trục aggregation (W 16,31), span (V
17,71), shrinkage (U 16,71), zoom/crop (T 17,00), timing
(S 16,10), kernel (R 15,68), block-geometry (X 16,73), anchor
(Y 15,77), multi-baseline (Z 18,40), sub-pixel (AA 17,42),
đối xứng estimator (AB 16,60), metric SSD (AC 18,61), dense
LK (AD 16,27), deadband (AE 16,90), phase-correlation (AF
16,52), DoG (AG 16,69), similarity-ECC (AH 16,43), Harris
(AI 17,70), census (AJ 17,04), Haar (AK 17,13), mặt nạ
residual (AL 16,55), kênh phụ median (AM 17,92); Q 15,62 tốt
nhất cách bar 0,62; mọi cờ mặc định false, KHÔNG bật Q;
(2) B-verify (HỢP chính 29 run/18,55, loại
B-283/B-287/B-289/B-290/B-292/B-294/B-295/B-297); (3) tone +
FPS, tránh cửa DECODE/W1; tự khai process redirect stdout.
PREREGISTRATION viết trong kit (round299-p1/PREREG-299.md)
TRƯỚC run browser đầu tiên (sau bench offline, gate CLEAR
11:43:27Z). Mọi ghi gate-check mọi đường marker (gate299.sh:
20 đường DECODE/W1 × ACTIVE/MEASURING gồm round299-t4 + find
maxdepth 2) `|| exit 1` cùng lệnh ghi, kể cả append bench và
lần ghi LIMITS này; run nặng chỉ sau DECODE GO. Boot đầu đợt:
uptime -s 11:35:01Z, boot_id 716b1899-9988-4fd2-88d1-
9bab6ff0ea8d; reboot 11:43:35Z (boot_id 2675acc6-16c3-45bf-
9afe-d6b84b92c104) ngay trước DECODE marker hiện 11:43:53Z
(gate BLOCKED, lần patch đầu không ghi); CLEAR thoáng
11:48:22Z (khe giữa pha, lane KHÔNG ghi/run) rồi marker lại;
DECODE GO thoáng 12:19:27Z nhưng W1-ACTIVE hiện ngay sau
(12:21:06Z kiểm) với khe CLEAR ngắn 12:23:48Z, 12:27:51–
12:28:22Z (lane KHÔNG ghi/run trong khe); GO bền vững
12:31:35–12:33:13Z (4 CLEAR liên tiếp 30 s) rồi mới patch/
test/tsc/AN rep1 12:37:34Z; không reboot nữa trong đợt (boot
lúc đóng vẫn 11:43:35Z / 2675acc6, kiểm trực tiếp).

## §0. Verdict (ĐÓNG ~13:02Z — P1-299, trước FREEZE)

- **Arm AN (Q + SGM spatial-coherence regularization λ=200
  L1, trục điều hòa nhất quán không gian trên cost volume) —
  BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.**
  Pooled OLD stab10 **16,52** (sd 2,04, khoảng 15,20–20,10,
  **n=5** — rep1 mean 15,99 trên 2 slot hợp lệ, rep2 mean
  16,87) vs bar ≤15 (cách 1,52), vs Q 15,62 (**+0,90**).
  stab9v **15,87** (sd 2,73) — tệ hơn Q 15,54 (+0,33); bal
  16,05. Validity: rep1 all, **1 INVALID main** (stab10-t1
  tracked 7), seek 0 INVALID; rep2 main-only 15/15, 0
  INVALID; **INVALID chính = 1, trong trần 1 đã đăng ký**
  (pooled n=5 thay vì 6 vì slot INVALID bị loại khỏi mean —
  không chọn rep, không chạy lại). Theo prereg pooled ≥ Q →
  **BÁC**: SGM offline gap1/gap2 tốt hơn base (snap 11,63 →
  11,13, m20140 20,56 → 18,43; gap2 18,44/21,38 →
  9,66/12,73) không chuyển thành MAE browser — đúng caveat
  tiền lệ AD/AH/AI/AJ/AK/AL/AM + λ nhạy không đơn điệu đã
  đăng ký trước; search rep1/rep2 35,6/31,44 ms/lần dưới tải.
  Trục SGM chain-DP λ=200 đóng ở dạng này. Cờ
  `STABILIZE_SGM_AN` giữ trong source, mặc định **false**;
  MEDFILT_AM/FGMASK_AL/HAAR_AK/CENSUS_AJ/HARRIS_AI/ECC_AH/
  DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/
  SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q
  vẫn false (kiểm trực tiếp sau B — chỉ BLUR_HALF_RES=true
  như cũ).
- **B-verify — ĐẠT neo static; stab10 NGOÀI dải rep B (cao).**
  B main-only 15/15, 0 INVALID: static **2,0369** (neo
  2,037 ± 0,001 ✓), stab10 22,222/20,2958/16,324 (mean
  **19,61 — NGOÀI dải rep B 16,69–19,46, vượt trần 0,15,
  KHÔNG đủ điều kiện cộng HỢP chính 29 run/18,55 theo tiêu
  chí đã đăng ký, parent/P4 quyết cuối**), stab9v 18,27, bal
  16,67, none 20,74. Bundle staging B `index-Dv4FYc5Y.js`
  1.863.604 byte, md5 42d07fbf09c5054e2bd685b06d8590fe (trùng
  tên/md5 bundle B đợt 288–298 — code AN bị tree-shake khi
  cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,046073 dB**
  ≤ ngưỡng 0,055; vid cửa dài max ngoài cửa sổ đầu
  **0,040971 dB** ≤ 0,12 (gồm cửa sổ đầu cùng giá trị);
  loop-wrap 0; UI 5/5 cả hai lần.
- **FPS — 1 run sạch mới (B), AN 0 run sạch.** AN rep1 off
  10,24/stab10 6,81, AN rep2 off 12,20/stab10 10,48 (cả hai
  off < 18, loại); B off 25,16/stab10 7,29 **SẠCH tỉ lệ
  0,29**. Pooled sạch script giữ nhãn cũ 35 run/0,57
  ("261-273" — chuỗi cũ trong kit, không gồm B-299;
  parent/P4 quyết pooled chính). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** clone kit/bench/prereg 11:37–11:43Z khi gate
  CLEAR; DECODE marker hiện 11:43:53Z (gate BLOCKED ngay
  trước patch, lane dừng mọi ghi, poll read-only; khe CLEAR
  giữa pha 11:48:22Z + khe W1 12:23:48Z/12:27:51Z không
  dùng; GO bền vững 12:33:13Z); patch/test/tsc 12:33–
  12:37Z; AN rep1 chạy 12:37:34Z; không marker W1/DECODE
  nào hiện trong các run AN rep1/rep2/B/tone theo kiểm của
  lane (FLAG-HIEN = 0 cả 3 run). Chi tiết §7 — P3/T4 quét
  độc lập quyết cuối.

## §1. PREREGISTRATION arm AN — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AN = Q + SGM SPATIAL-COHERENCE REGULARIZATION
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AN như các arm trước), mọi cờ arm khác false. Chỉ đổi
  estimateTranslation: cost volume SAD đầy đủ 25×25 mỗi
  block trong 5 block bàn cờ 20×18, chọn chuỗi vector tối
  thiểu Σ SAD_b(d_b) + 200·Σ|d_b − d_{b−1}|_L1 bằng DP chuỗi
  chính xác (distance transform L1 tách trục, tương đương
  brute-force — test 299 khóa), gộp trung vị + confidence
  agree/blocksUsed như cũ, texture < 1,0 → (0,0) confidence
  0. Cờ mới STABILIZE_SGM_AN mặc định false, λ=200. Khác mọi
  trục đã đóng: điều hòa nhất quán không gian trên cost
  volume (semi-global matching) phạt bất đồng vector giữa
  block kề trước khi chọn — không gộp sau chọn (W), không
  lọc residual (AL), không đổi metric/biểu diễn
  (AC/AG/AJ/AK/AM), không đổi hình học block (X).
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-299/299b): baseQ gap1 snap 11,63 m20140 20,56
  drift 14,7, sparse7 8,42/9,03, gap2 18,44/21,38;
  **sgm200 gap1 11,13/18,43 drift 12,0, sparse7 8,42/8,97,
  gap2 9,66/12,73, gap3 20,70/27,33, gap5 13,50/18,26**.
  Biến thể loại: joint5 9,69/20,01 gap2 tệ; jointFrame
  20,20/30,35; trim0.9/0.8/0.7 rất tệ; charb4/16
  13,23/22,13; zncc 13,23/22,41; pyramid = baseQ y hệt;
  divNorm tệ (divNormOnly 11,13/19,90); hog tệ; texWMed =
  baseQ y hệt; λ 25/50/100/150/300/400/600 + quad/cap không
  hơn L1-200 (50 tệ gap1 16,14/24,90, 300 tệ gap2). Caveat:
  tiền lệ AD/AH/AI/AJ/AK/AL/AM offline tốt nhưng browser
  bác; λ nhạy không đơn điệu; cost volume đầy đủ không
  early-exit phạt search; chuỗi DP theo thứ tự quét không
  phải đồ thị kề 2D thật.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 29 run 18,55; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52; AG 16,69; AH 16,43;
  AI 17,70; AJ 17,04; AK 17,13; AL 16,55; AM 17,92.
  B-verify kỳ vọng static 2,037 ± 0,001, stab10 trong dải
  16,69–19,46. Tone ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ
  run sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, b3c6442edb541bcacc871b6bdc0c57ba): thêm
   `STABILIZE_SGM_AN = false`,
   `STABILIZE_SGM_AN_LAMBDA = 200`, helper thuần
   `stabilizeSgmDistanceTransform` +
   `stabilizeSgmTranslation`, nhánh AN trước MEDFILT_AM
   trong wrapper estimateTranslation (texture < 1,0 → (0,0)
   confidence 0; AN null → fallback block cũ); cờ tắt =
   hành vi cũ. Preview.tsx KHÔNG đổi đợt này.
2. `apps/web/src/lib/stabilizePreview299P1.test.ts` mới, 5
   check: cờ AN + mọi cờ arm cũ false, λ=200; distance
   transform L1 khớp brute-force lưới 25×25 ngẫu nhiên;
   sgm khôi phục dịch (3,−2) đúng blocksUsed 5; không dịch
   → (0,0) cost 0, hỏng → null; cờ tắt estimate nguyên
   (3,−2).
Trong các run AN script flip `STABILIZE_SGM_AN=true`
(MART_Q=true, MEDFILT_AM/FGMASK_AL/HAAR_AK/CENSUS_AJ/
HARRIS_AI/PHASE_AF=false cưỡng chế); run B flip về false
cùng các cờ arm khác. Source cuối đã kiểm: mọi cờ arm
false, MODE=frame, STRIDE=2, md5 như trên.

## §3. Số đo arm AN
Bundle AN staging `index-kTd-xrsA.js`, md5
0e61c6c21df873214705ad8a2ead80b7 (build exit 0, COPY_DIST=0
— không copy dist chung).
- **AN rep1 all** (chạy sau GO 12:37:34Z, xong
  12:47:45Z): **1 INVALID main** (stab10-t1 tracked 7),
  seek 0 INVALID. Static OLD **2,0376**. Stab10
  INVALID/15,8338/16,137 (mean 15,99 trên 2 slot hợp lệ);
  stab15 mean 16,65; stab21 mean 16,62; bal mean 16,08;
  none 13,59. FPS off 10,24/stab10 6,81 (không sạch);
  search 35,6 ms/lần dưới tải.
- **AN rep2 main-only** (xong 12:52:36Z): 15/15, 0
  INVALID. Static OLD **2,0375**. Stab10
  20,0997/15,3127/15,1993 (mean 16,87); stab15 mean 14,20;
  stab21 mean 14,90; bal mean 16,03; none 1,85. FPS off
  12,20/stab10 10,48 (không sạch); search 31,44 ms/lần.
- **Pooled (means-299-p1.py, exit 0):** stab10 **16,52**
  (sd 2,04, khoảng 15,20–20,10, **n=5**), stab9v **15,87**
  (sd 2,73), bal 16,05. Đối chiếu tay:
  (15,8338+16,137+20,0997+15,3127+15,1993)/5 = 16,52 ✓.

## §4. B-verify / tone / FPS
- B main-only (xong 12:57:38Z): build exit 0, probe
  15/15, 0 INVALID. Static 2,0369 (ĐẠT neo); stab10 mean
  19,61 (**NGOÀI dải 16,69–19,46 — KHÔNG đủ điều kiện cộng
  HỢP**, parent/P4 quyết); stab15 mean 17,59; stab21 mean
  17,60; bal mean 16,67; stab9v 18,27; none 20,74. FPS off
  25,16/stab10 7,29 (**SẠCH, tỉ lệ 0,29**).
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,046073 dB ≤ 0,055; vid max ngoài cửa sổ đầu
  0,040971 dB ≤ 0,12; loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests299.sh`: exit 0, hồi quy 245–299
  PASS, TOTAL-OK-LINES 348 (log tests299.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AN rep1/rep2, B); COPY_DIST=0.
  merge/compare/compare-OLD/exp-traj exit 0 cả 3 run;
  compare-seek AN rep1 lần đầu exit 1 (kit thiếu nhánh AN
  trong chọn SEEK — lỗi kit tự báo §6), chạy lại script
  đúng trên headed-parity-runAN-retry1: exit 0 (probe main
  AN rep1 exit 1 do 1 INVALID — kết quả đo hợp lệ, không
  phải gate).

## §6. Lỗi kit / ứng viên (tự báo)
- **Mọi ghi đợt này đều có `gate299.sh || exit 1` trong
  cùng lệnh** (clone kit, bench-299/299b, adapt kit, prereg,
  patch, test, run, tone, means, LIMITS); không lần ghi nào
  thiếu gate-check theo kiểm của lane. Lần patch đầu
  11:43:53Z bị gate chặn đúng (DECODE marker hiện sau
  reboot), không ghi; khe CLEAR giữa pha/W1 lane không dùng
  — chờ GO bền vững mới ghi/run.
- Kit clone từ 298 bằng sed 298→299 làm hỏng 3 chỗ, đã sửa
  + chạy lại: means (entry 298-AM thành 299-AM, thiếu H298,
  ARMS thiếu AN — KeyError/FileNotFound lần đầu, sửa rồi
  exit 0); run299.sh thiếu nhánh SEEK cho AN (compare-seek
  AN rep1/rep2 exit 1 tìm runC không tồn tại, chạy lại
  script runAN trên dir rep1 exit 0; rep2 main-only không
  có seek riêng); compare-seek-runAN SCRATCH còn trỏ
  runAM (sửa sang runAN-retry1 trước khi chạy lại). Số đo
  probe/compare không bị ảnh hưởng.
- Kit chép từ 298: seek dòng AK/AL/AM còn trỏ
  compare-299-p1-seek-runAN (artefact đổi tên; AK/AL/AM
  không chạy đợt này); means nhãn FPS sạch còn ghi
  "(261-273)" 35 run/0,57 (chuỗi cũ, không gồm B-299 sạch
  0,29); nhãn ARMS AM trong means từng ghi "; 299" do sed,
  đã sửa về 298. Tone SUFFIX env vẫn là PAN294_SUFFIX
  (legacy, đã dùng đúng tên); tone/web/dist dựng từ staging
  B đợt này.
- Manifest probe không ghi sgmAN (chỉ ghi một số cờ cũ) —
  cờ run xác minh qua log consts của run299.sh (grep verify
  từng cờ trước build, exit 1 nếu sai), không qua manifest.
- **B-299 stab10 19,61 ngoài dải** — tự khai KHÔNG đủ điều
  kiện cộng HỢP chính theo tiêu chí đã đăng ký, parent/P4
  quyết cuối. **AN pooled n=5** (1 slot INVALID) — tự khai,
  không chạy lại chọn rep.

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Clone kit/bench/adapt/prereg 11:37–11:43Z khi gate CLEAR
  (mọi ghi gate-check `|| exit 1` cùng lệnh); reboot
  11:43:35Z (716b1899 → 2675acc6), DECODE marker hiện
  11:43:53Z ngay trước patch, lane dừng mọi ghi, poll
  read-only: CLEAR thoáng 11:48:22Z, marker lại (khe giữa
  pha — không ghi/run trong khe), GO thoáng 12:19:27Z rồi
  W1-ACTIVE (khe CLEAR 12:23:48Z, 12:27:51–12:28:22Z —
  không ghi/run), GO bền vững 12:31:35–12:33:13Z (4 CLEAR
  liên tiếp 30 s) rồi mới patch 12:34:05Z, test/tsc, AN
  rep1 12:37:34Z. Không reboot nữa (boot
  2675acc6-16c3-45bf-9afe-d6b84b92c104 suốt phần đo).
  Không marker W1/DECODE nào hiện trong các run AN/B/tone
  theo kiểm của lane; FLAG-HIEN = 0 cả 3 run; mọi gate-check
  trong run CLEAR.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution và không pipeline tee. Mọi
  redirect đều foreground và kết thúc trước lần kiểm gate
  tiếp theo: bench-299 (11:38:40Z,
  >bench-299-out.txt 2>bench-299-err.txt), bench-299b
  (11:41:15Z), poll chờ GO là vòng sleep+gate read-only
  (stdout vòng poll không redirect file; gate-check
  >/dev/null trong vòng), tests (12:34:29Z), tsc
  (12:35:33Z), AN rep1 (12:37:34–12:47:45Z,
  >run-AN-rep1.log; bên trong build/merge/compare/exp-traj/
  compare-OLD redirect foreground từng bước + watcher
  watch-flag299 chạy nền trong run-heavy299, bị kill+wait
  sau mỗi probe — watcher chỉ ghi khi marker hiện, log probe
  không có FLAG-HIEN), AN rep2 (12:48:15–12:52:36Z), B
  (12:52:49–12:57:38Z), tone pan a (12:57:55Z), pan b
  (12:58:43Z), analyze/max (12:59:34Z), means lần đầu
  (12:59:45Z, exit 1 lỗi kit) + sửa/chạy lại (13:00:12Z,
  13:00:20Z exit 0), compare-seek AN chạy lại (13:00:39Z
  exit 0). Khi DECODE marker hiện 11:43:53Z, KHÔNG process
  redirect nào của lane còn sống (prereg ghi xong
  11:43:27Z; poll chờ GO không redirect file ghi).
- Boot lúc đóng lane: uptime -s 11:43:35Z
  2675acc6-16c3-45bf-9afe-d6b84b92c104.

## §8. File đổi / stage
Paths `phase9-round299-p1.txt` (NUL-delimited, 4 entry
text, không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview299P1.test.ts
- docs/PHASE9_ROUND299_P1_LIMITS.md
- docs/PHASE9_ROUND299_P1_LIMITS.md.done
Kit đo ở hidden_files/round299-p1/ (prereg, bench, log,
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
  median3×3 trọng số 1, +2,30 pooled n=6, INVALID chính 1),
  AN (SGM chain-DP λ=200 L1, +0,90 pooled n=5, INVALID
  chính 1 — trục điều hòa nhất quán không gian đóng ở dạng
  này; caveat tiền lệ AD/AH/AI/AJ/AK/AL/AM + λ nhạy đã đăng
  ký trước là lời giải thích nhất quán; search 31–36 ms/lần
  dưới tải). Cờ AN giữ false; không bật Q/AN mặc định —
  parent/P4 quyết.
- Pooled B tập HỢP: rep B-299 19,61 NGOÀI dải
  16,69–19,46 — KHÔNG đủ điều kiện cộng theo tiêu chí đã
  đăng ký (HỢP chính giữ 29 run/18,55 nếu không cộng),
  parent/P4 quyết (B-283/B-287/B-289/B-290/B-292/B-294/
  B-295/B-297 đã loại trước).
- FPS sạch đợt này: 1 run sạch mới B-299 (off 25,16, tỉ lệ
  0,29; AN rep1 off 10,24, rep2 off 12,20 — cả hai loại);
  pooled script nhãn cũ 35 run/0,57 không gồm B-299,
  parent/P4 quyết pooled chính.
