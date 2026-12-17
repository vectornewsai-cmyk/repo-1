# PHASE9_ROUND297_P1_LIMITS — P1-297 (Editing Core — H1 arm AL / B-verify / tone / FPS)

Đợt 297 mở 02:35:51Z 14/12/2026 (09:35:51 +07); FREEZE
04:35Z; hạn cứng 05:35Z. P1-297 (aggregate 296 §14.2 (j),(q)):
(1) H1 arm kế tiếp KHÁC trục aggregation (W 16,31), span (V
17,71), shrinkage (U 16,71), zoom/crop (T 17,00), timing
(S 16,10), kernel (R 15,68), block-geometry (X 16,73), anchor
(Y 15,77), multi-baseline (Z 18,40), sub-pixel (AA 17,42),
đối xứng estimator (AB 16,60), metric khớp block (AC 18,61),
dense optical flow LK (AD 16,27), deadband shaping (AE
16,90), phase-correlation (AF 16,52), biểu-diễn-DoG (AG
16,69), similarity-ECC (AH 16,43), điểm đặc trưng thưa Harris
(AI 17,70), biểu diễn census (AJ 17,04), subband wavelet
(AK 17,13); Q 15,62 tốt nhất cách bar 0,62; mọi cờ mặc định
false, KHÔNG bật Q; (2) B-verify (HỢP chính 28 run/18,60,
loại B-283/B-287/B-289/B-290/B-292/B-294/B-295); (3) tone +
FPS, tránh cửa DECODE/W1; tự khai process redirect stdout.
PREREGISTRATION viết trong kit (round297-p1/PREREG-297.md)
TRƯỚC run browser đầu tiên (sau bench offline, trước DECODE
marker). Mọi ghi gate-check mọi đường marker (gate297.sh:
20 đường DECODE/W1 × ACTIVE/MEASURING gồm round297-t4 + find
maxdepth 2) `|| exit 1` cùng lệnh ghi, kể cả append bench và
lần ghi LIMITS này; run nặng chỉ sau DECODE GO. Boot đầu đợt:
uptime -s 02:34:56Z 14/12, boot_id
428fff07-6846-4a84-8cb0-b5ad27c3e683; DECODE marker hiện
02:40:42Z (gate BLOCKED ngay trước AL rep1) → GO/gate CLEAR
03:13:44Z; không reboot trong đợt (boot lúc đóng vẫn
02:34:56Z / 428fff07, kiểm trực tiếp).

## §0. Verdict (ĐÓNG ~03:36Z — P1-297, trước FREEZE)

- **Arm AL (Q + residual foreground masking, trục mặt nạ
  tiền cảnh/occlusion theo residual) — BÁC theo prereg. H1
  VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.** Pooled OLD stab10
  **16,55** (sd 1,11, khoảng 15,57–18,23, **n=6** — rep1
  mean 16,63, rep2 mean 16,47) vs bar ≤15 (cách 1,55), vs
  Q 15,62 (**+0,93**). stab9v **16,89** (sd 2,31) — tệ hơn
  Q 15,54 (+1,35); bal 15,42 (n=5 hợp lệ). Validity: rep1
  all merge 23 snapshot (main 15 + seek 8), **2 INVALID
  main** (stab21-t1 tracked 4, bal-t1 tracked 7) +
  shaky1080/bal INVALID seek (tracked 6); rep2 main-only
  15/15, 0 INVALID; **INVALID chính = 2, vượt trần 1 đã
  đăng ký**. Theo prereg pooled ≥ Q và INVALID > 1 →
  **BÁC**: fgMask offline gap1 tốt hơn base rõ (snap 11,63
  → 6,85, m20140 20,56 → 15,77) không chuyển thành MAE
  browser — đúng caveat tiền lệ AD/AH/AI/AJ/AK đã đăng ký
  trước; dù vậy AL là arm bác sát Q nhất kể từ Y (+0,15)
  ở nhóm estimator gần đây và search rep2 chỉ 12,28
  ms/lần (không phạt search như AK/AJ). Trục mặt nạ
  residual đóng ở dạng ngưỡng 1,1× trung vị này. Cờ
  `STABILIZE_FGMASK_AL` giữ trong source, mặc định
  **false**; HAAR_AK/CENSUS_AJ/HARRIS_AI/ECC_AH/DOG_AG/
  PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/
  MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q vẫn
  false (kiểm trực tiếp sau B — chỉ BLUR_HALF_RES=true
  như cũ).
- **B-verify — ĐẠT neo static; stab10 NGOÀI dải rep B.**
  B main-only 15/15, 0 INVALID: static **2,0377** (neo
  2,037 ± 0,001 ✓), stab10 25,0322/19,8440/15,0487 (mean
  **19,97 — NGOÀI dải rep B 16,69–19,46, KHÔNG đủ điều
  kiện cộng theo tiêu chí đã đăng ký; HỢP chính giữ 28
  run/18,60, parent/P4 quyết cuối**), stab9v 18,05, bal
  16,44, none 2,07. Bundle staging B `index-Dv4FYc5Y.js`
  1.863.604 byte, md5 42d07fbf09c5054e2bd685b06d8590fe
  (trùng tên/md5 bundle B đợt 288–296 — code AL bị
  tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,051911 dB**
  ≤ ngưỡng 0,055; vid cửa dài max ngoài cửa sổ đầu
  **0,062863 dB** ≤ 0,12 (gồm cửa sổ đầu cùng giá trị);
  loop-wrap 0; UI 5/5 cả hai lần.
- **FPS — 2 run sạch mới.** AL rep1 off 7,39/stab10 2,75
  (loại, off < 18); AL rep2 off 29,61/stab10 19,60 =
  **0,66× SẠCH**; B off 24,41/stab10 3,17 = **0,13×
  SẠCH**. Pooled sạch script 34 run/0,58 (nhãn script còn
  ghi "(261-273)" — chuỗi cũ trong kit; parent/P4 quyết
  pooled chính). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** bench/prereg/patch/test/tsc 02:37–02:40Z khi
  gate CLEAR; DECODE marker hiện 02:40:42Z ngay trước AL
  rep1 (gate BLOCKED, lane dừng mọi ghi, poll read-only
  tới GO 03:13:44Z); AL rep1 chạy 03:13:51Z; không marker
  W1/DECODE nào hiện trong các run AL rep1/rep2/B/tone
  theo kiểm của lane (FLAG-HIEN = 0 cả 3 run). Chi tiết
  §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AL — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AL = Q + RESIDUAL FOREGROUND MASKING
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AL như W/X/Y/Z/AA/AB/AC/AD/AF/AG/AH/AI/AJ/AK), mọi
  cờ arm khác false. Chỉ đổi estimateTranslation:
  block-matching SAD luma 5 block bàn cờ 20×18 như cũ,
  nhưng trước khi gộp trung vị loại block có bestSad/pixel
  > 1,1 × trung vị bestSad/pixel (tiền cảnh chuyển động
  độc lập/occlusion), còn <2 block thì dùng tất cả; gộp
  trung vị + confidence agree/blocksUsed như cũ, texture
  < 1,0 → (0,0) confidence 0. Cờ mới
  STABILIZE_FGMASK_AL mặc định false. Khác mọi trục đã
  đóng: tiêu chí lọc là residual photometric, không phải
  đồng thuận vector (W), hình học (X), metric (AC — SAD
  giữ nguyên), biểu diễn/flow/điểm thưa/shaping nào;
  không thêm chi phí search.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-297/297b): baseQ gap1 snap 11,63 m20140 20,56
  drift 14,7, sparse7 8,42/9,03; **fgMask1.1 gap1 snap
  6,85 m20140 15,77 drift 8,9, sparse7 8,42/8,97, gap2
  18,44/19,81, gap3 21,68/28,39, gap5 11,71/17,69** —
  gap1 tốt hơn base rõ, sparse7 ngang, gap3/5 ngang base.
  Biến thể loại: fgMask1.05 7,38/16,64, 1.15 8,09/17,75,
  1.2–1.3 8,80/18,04, 1.4 = base; residTop2/3/4,
  dropWorst1 tệ hơn; madMask0.5 7,70/16,32; globalMAP
  9,69/20,01 gap2 tệ; affineLS/Trim 14,26/23,19; sgm =
  base; localNorm 11,13/19,90; rank3 rất tệ; structW =
  base; pyramidMAP = globalMAP; gradVec/hog4 tệ gap1;
  L1-trend/RTS cải thiện nhẹ nhưng gần trục kernel.
  Caveat: tiền lệ AD/AH/AI/AJ/AK offline tốt nhưng
  browser bác; ngưỡng 1,1 nhạy (1,4 = base); lọc block
  có thể tương tác INVALID — đã đăng ký trước.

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
  AI 17,70; AJ 17,04; AK 17,13. B-verify kỳ vọng static
  2,037 ± 0,001, stab10 trong dải 16,69–19,46. Tone
  ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ run sạch off ≥ 18
  vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, 2d66cf690de5c4e96ad53aa19bd0a65e): thêm
   `STABILIZE_FGMASK_AL = false`,
   `STABILIZE_FGMASK_AL_RATIO = 1.1`, helper thuần
   `stabilizeFgMaskTranslation`, nhánh AL trước HAAR_AK
   trong wrapper estimateTranslation (texture < 1,0 →
   (0,0) confidence 0; AL null → fallback block cũ); cờ
   tắt = hành vi cũ. Preview.tsx KHÔNG đổi đợt này.
2. `apps/web/src/lib/stabilizePreview297P1.test.ts` mới, 5
   check: cờ AL + mọi cờ arm cũ false, ratio 1,1; fgmask
   khôi phục dịch (3,−2) đúng blocksUsed 2..5; phá 1
   block tiền cảnh vẫn khôi phục đúng và block đó bị loại
   (blocksUsed < 5); không dịch → (0,0) cost 0, hỏng →
   null; cờ tắt estimate nguyên (3,−2).
Trong các run AL script flip `STABILIZE_FGMASK_AL=true`
(MART_Q=true, HAAR_AK/CENSUS_AJ/HARRIS_AI/PHASE_AF=false
cưỡng chế); run B flip về false cùng các cờ arm khác.
Source cuối đã kiểm: mọi cờ arm false, MODE=frame,
STRIDE=2, md5 như trên.

## §3. Số đo arm AL
Bundle AL staging `index-DPPxZ6OY.js` 1.864.461 byte, md5
c2c7239f6f4c7e495cf1b81e247962ba (cả hai rep, build exit
0, COPY_DIST=0 — không copy dist chung).
- **AL rep1 all** (chạy sau GO 03:13:51Z, xong
  03:24:30Z): merge 23 snapshot (main 15 + seek 8),
  **2 INVALID main** (stab21-t1 tracked 4, bal-t1 tracked
  7) + shaky1080/bal INVALID seek (tracked 6). Static OLD
  **2,0368**. Stab10 17,5669/15,8824/16,4341 (mean
  16,63); stab15 mean 17,08; stab21 mean 15,68 (2/3 hợp
  lệ); bal mean 15,26 (2/3 hợp lệ); none 1,95. FPS off
  7,39/stab10 2,75 (không sạch); search 34,31 ms/lần
  dưới tải.
- **AL rep2 main-only** (xong 03:28:34Z): 15/15, 0
  INVALID, merge 15 snapshot. Static OLD **2,0376**.
  Stab10 18,2335/15,5740/15,6159 (mean 16,47); stab15
  mean 14,95; stab21 mean 20,12; bal mean 15,53; none
  13,59. FPS off 29,61/stab10 19,60 = 0,66× SẠCH; search
  12,28 ms/lần.
- **Pooled (means-297-p1.py, exit 0):** stab10 **16,55**
  (sd 1,11, khoảng 15,57–18,23, **n=6**), stab9v **16,89**
  (sd 2,31), bal 15,42. Đối chiếu tay:
  (17,5669+15,8824+16,4341+18,2335+15,5740+15,6159)/6 =
  16,55 ✓.

## §4. B-verify / tone / FPS
- B main-only (xong 03:32:48Z): build exit 0, probe
  15/15, 0 INVALID, merge 15 snapshot. Static 2,0377
  (ĐẠT neo); stab10 mean 19,97 (**NGOÀI dải 16,69–19,46
  — KHÔNG đủ điều kiện cộng HỢP**); stab15 mean 18,26;
  stab21 mean 15,91; bal mean 16,44; stab9v 18,05; none
  2,07. FPS off 24,41/stab10 3,17 = 0,13× SẠCH.
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,051911 dB ≤ 0,055; vid max ngoài cửa sổ đầu
  0,062863 dB ≤ 0,12; loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests297.sh`: exit 0, hồi quy 245–297,
  TOTAL-OK-LINES 343, FAIL=0 (log tests297.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AL rep1/rep2, B); COPY_DIST=0.
  merge/compare/compare-OLD/exp-traj/compare-seek exit 0
  cả 3 run (probe main AL rep1 exit 1 do 2 INVALID — kết
  quả đo hợp lệ, không phải gate).

## §6. Lỗi kit / ứng viên (tự báo)
- **Ứng viên quy trình đợt 296 KHÔNG lặp lại:** mọi ghi
  đợt này (clone kit, bench-297/297b, prereg, patch,
  test, run, tone, means, LIMITS) đều có
  `gate297.sh || exit 1` trong cùng lệnh; không lần ghi
  nào thiếu gate-check theo kiểm của lane.
- Clone kit lần đầu `cp -a` exit 1 (failed to preserve
  ownership tmp-data) khi gate CLEAR 02:37:17Z — clone
  lại bằng `cp` thường, gate-check cùng lệnh, exit 0; số
  đo không bị ảnh hưởng.
- Kit chép từ 296: seek dòng AK còn trỏ
  compare-297-p1-seek-runAL (artefact đổi tên runAK→runAL;
  AK không chạy đợt này, AL có dòng seek riêng đúng);
  means nhãn arm còn "armAL" trong tên dài + nhãn FPS
  sạch còn ghi "(261-273)" (chuỗi cũ); pooled script 34
  run/0,58 gồm 2 run sạch mới đợt này (AL rep2 0,66×, B
  0,13×). Tone SUFFIX env vẫn là PAN294_SUFFIX (legacy,
  đã dùng đúng tên); tone/web/dist dựng từ staging B đợt
  này.
- Manifest probe không ghi fgmaskAL (chỉ ghi một số cờ
  cũ) — cờ run xác minh qua log consts của run297.sh
  (grep verify từng cờ trước build, exit 1 nếu sai),
  không qua manifest.
- **INVALID chính = 2 vượt trần prereg** (rep1 stab21-t1
  tracked 4 + bal-t1 tracked 7 dưới tải, off 7,39) — tự
  khai là một phần verdict BÁC, không chọn rep, không
  chạy lại rep1.
- **B-297 stab10 19,97 ngoài dải** — tự khai ứng viên
  loại khỏi HỢP chính theo tiêu chí đã đăng ký (như
  B-295), parent/P4 quyết cuối.

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Bench/prereg/patch/test/tsc 02:37–02:40Z khi gate CLEAR
  (mọi ghi gate-check `|| exit 1` cùng lệnh); DECODE
  marker hiện 02:40:42Z ngay trước AL rep1, lane dừng mọi
  ghi, poll read-only tới GO: gate CLEAR 03:13:44Z rồi
  mới AL rep1 03:13:51Z. Không reboot (boot
  428fff07-6846-4a84-8cb0-b5ad27c3e683 suốt đợt). Không
  marker W1 nào hiện trong các run AL/B/tone theo kiểm
  của lane; FLAG-HIEN = 0 cả 3 run; mọi gate-check trong
  run CLEAR.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution và không pipeline tee. Mọi
  redirect đều foreground và kết thúc trước lần kiểm gate
  tiếp theo: bench-297 (02:38:15Z,
  >bench-297-out.txt 2>bench-297-err.txt), bench-297b
  (02:38:57Z), tests (02:39:53Z), tsc (02:40:03Z), poll
  chờ GO là vòng sleep+gate read-only (stdout vòng poll
  không redirect file; gate-check >/dev/null trong vòng),
  AL rep1 (03:13:51–03:24:30Z, >run-AL-rep1.log; bên
  trong build/merge/compare/exp-traj/compare-OLD/
  compare-seek redirect foreground từng bước + watcher
  watch-flag297 chạy nền trong run-heavy297, bị kill+wait
  sau mỗi probe — watcher chỉ ghi khi marker hiện, log
  probe không có FLAG-HIEN), AL rep2 (03:24:37–03:28:34Z),
  B (03:28:38–03:32:48Z), tone pan a (03:33:00Z), pan b
  (03:33:48Z), analyze/max (sau pan b), means
  (03:34:43Z exit 0). Khi DECODE marker hiện, KHÔNG
  process redirect nào của lane còn sống (tsc kết thúc
  02:40:32Z, marker 02:40:42Z; poll chờ GO không redirect
  file ghi).
- Boot lúc đóng lane: uptime -s 02:34:56Z
  428fff07-6846-4a84-8cb0-b5ad27c3e683.

## §8. File đổi / stage
Paths `phase9-round297-p1.txt` (NUL-delimited, 4 entry
text, không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview297P1.test.ts
- docs/PHASE9_ROUND297_P1_LIMITS.md
- docs/PHASE9_ROUND297_P1_LIMITS.md.done
Kit đo ở hidden_files/round297-p1/ (prereg, bench, log,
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
  1,1×, +0,93 pooled n=6, INVALID chính 2 — trục mặt nạ
  residual đóng ở dạng này; caveat tiền lệ
  AD/AH/AI/AJ/AK đã đăng ký trước là lời giải thích nhất
  quán). Cờ AL giữ false; không bật Q/AL mặc định —
  parent/P4 quyết.
- Pooled B tập HỢP: rep B-297 19,97 NGOÀI dải
  16,69–19,46 — KHÔNG đủ điều kiện cộng theo tiêu chí đã
  đăng ký (HỢP chính giữ 28 run/18,60), parent/P4 quyết
  (B-283/B-287/B-289/B-290/B-292/B-294/B-295 đã loại
  trước; B-297 ứng viên loại tiếp).
- FPS sạch đợt này: 2 run sạch mới (AL rep2 0,66×, B
  0,13×; AL rep1 off 7,39 loại).
