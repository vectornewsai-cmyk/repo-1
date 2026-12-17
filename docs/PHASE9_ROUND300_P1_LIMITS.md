# PHASE9_ROUND300_P1_LIMITS — P1-300 (Editing Core — H1 arm AO / B-verify / tone / FPS)

Đợt 300 mở 14:35:51Z 14/12/2026 (21:35:51 +07); FREEZE
16:35Z; hạn cứng 17:35Z. P1-300 (aggregate 299 §14.2 (q)):
(1) H1 arm kế tiếp KHÁC trục aggregation (W 16,31), span (V
17,71), shrinkage (U 16,71), zoom/crop (T 17,00), timing
(S 16,10), kernel (R 15,68), block-geometry (X 16,73), anchor
(Y 15,77), multi-baseline (Z 18,40), sub-pixel (AA 17,42),
đối xứng estimator (AB 16,60), metric SSD (AC 18,61), dense
LK (AD 16,27), deadband (AE 16,90), phase-correlation (AF
16,52), DoG (AG 16,69), similarity-ECC (AH 16,43), Harris
(AI 17,70), census (AJ 17,04), Haar (AK 17,13), mặt nạ
residual (AL 16,55), kênh phụ median (AM 17,92), SGM
spatial-coherence (AN 16,52); Q 15,62 tốt nhất cách bar
0,62; mọi cờ mặc định false, KHÔNG bật Q; (2) B-verify (HỢP
chính 29 run/18,55, loại B-283/B-287/B-289/B-290/B-292/
B-294/B-295/B-297/B-299); (3) tone + FPS, tránh cửa
DECODE/W1; tự khai process redirect stdout. PREREGISTRATION
trong kit (round300-p1/PREREG-300.md) TRƯỚC run browser đầu
tiên (sau bench offline). Mọi ghi gate-check mọi đường
marker (gate300.sh: 20 đường DECODE/W1 × ACTIVE/MEASURING
gồm round300-t4 + find maxdepth 2) `|| exit 1` cùng lệnh
ghi, kể cả append bench và lần ghi LIMITS này; run nặng chỉ
sau DECODE GO. Boot đầu đợt: uptime -s 14:35:08Z, boot_id
172c9691-d270-419a-8492-5756ebadc2ef; không reboot trong đợt
(boot lúc đóng vẫn 14:35:08Z / 172c9691, kiểm trực tiếp).
Gate CLEAR 14:38–14:42Z (clone kit/bench-300), DECODE marker
14:43:28Z, W1 14:57Z, DECODE-MEASURING từ 14:58:53Z — lane
dừng mọi ghi, poll read-only; GO bền vững 15:44:51–15:45:40Z
(4 CLEAR liên tiếp) rồi mới bench-300b/prereg/patch/test/
tsc/AO rep1 15:52:14Z.

## §0. Verdict (ĐÓNG ~16:15Z — P1-300, trước FREEZE)

- **Arm AO (Q + NORMALIZED GRADIENT FIELD eps=200 w=40,
  trục căn chỉnh hướng gradient chuẩn hóa) — BÁC theo
  prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.** Pooled
  OLD stab10 **16,87** (sd 1,15, khoảng 14,87–17,72,
  **n=5** — rep1 mean 17,42 trên 2 slot hợp lệ, rep2 mean
  16,51) vs bar ≤15 (cách 1,87), vs Q 15,62 (**+1,25**).
  stab9v **17,61** (sd 1,56) — tệ hơn Q 15,54 (+2,07); bal
  16,41. Validity: rep1 all, **1 INVALID chính** (stab10-t1
  tracked 6; thêm stab15-t1 tracked 5, stab21-t1 tracked 6
  ngoài slot chính), seek 0 INVALID; rep2 main-only 15/15,
  0 INVALID; **INVALID chính = 1, trong trần 1 đã đăng ký**
  (pooled n=5 thay vì 6 — không chọn rep, không chạy lại).
  Theo prereg pooled ≥ Q → **BÁC**: NGF offline gap1/gap2
  tốt hơn base (snap 11,63 → 9,61, m20140 20,56 → 16,66;
  gap2 18,44/21,38 → 9,66/12,73) không chuyển thành MAE
  browser — đúng caveat tiền lệ AD/AH/AI/AJ/AK/AL/AM/AN đã
  đăng ký trước; search rep1 67,82 ms/lần dưới tải nặng
  (loadavg 11,90), rep2 23,77 ms/lần. Trục NGF eps200 w40
  đóng ở dạng này. Cờ `STABILIZE_NGF_AO` giữ trong source,
  mặc định **false**; SGM_AN/MEDFILT_AM/FGMASK_AL/HAAR_AK/
  CENSUS_AJ/HARRIS_AI/ECC_AH/DOG_AG/PHASE_AF/DEADBAND_AE/
  LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/
  BIGBLOCK_X/AGGMEAN_W/MART_Q vẫn false (kiểm trực tiếp sau
  B — chỉ BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 NGOÀI dải rep B (cao).**
  B main-only 15/15, 0 INVALID: static **2,0374** (neo
  2,037 ± 0,001 ✓), stab10 20,0081/20,314/18,3693 (mean
  **19,56 — NGOÀI dải rep B 16,69–19,46, vượt trần 0,10,
  KHÔNG đủ điều kiện cộng HỢP chính 29 run/18,55 theo tiêu
  chí đã đăng ký, parent/P4 quyết cuối**), stab9v 19,06, bal
  19,25, none 13,69. Bundle staging B `index-Dv4FYc5Y.js`
  1.863.604 byte, md5 42d07fbf09c5054e2bd685b06d8590fe
  (trùng tên/md5 bundle B đợt 288–299 — code AO bị
  tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,046506 dB**
  ≤ ngưỡng 0,055 (0/28 vượt); vid cửa dài max ngoài cửa sổ
  đầu **0,030794 dB** ≤ 0,12 (0/14); loop-wrap 0; UI 5/5 cả
  hai lần.
- **FPS — 1 run sạch mới (AO rep2), B/AO rep1 không sạch.**
  AO rep1 off 8,73/stab10 3,56 (off < 18, loại); AO rep2
  off 32,75/stab10 17,36 **SẠCH tỉ lệ 0,53**; B off
  13,40/stab10 6,14 (loại). Pooled sạch script giữ nhãn cũ
  36 run/0,57 ("261-273" — chuỗi cũ trong kit, không gồm
  AO-300; parent/P4 quyết pooled chính). Vẫn KHÔNG ĐẠT
  1,00×.
- **Gate:** clone kit/bench-300 14:38–14:42Z khi CLEAR;
  marker 14:43:28Z–15:44:51Z lane không ghi/run (poll
  read-only); GO bền vững 15:44:51Z; bench-300b/prereg/
  patch/test/tsc 15:46–15:52Z; AO rep1 15:52:14Z; không
  marker W1/DECODE nào hiện trong các run AO rep1/rep2/B/
  tone theo kiểm của lane (mọi gate-check trong run CLEAR;
  watch-flag rep1 lỗi permission — §6). Chi tiết §7 —
  P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AO — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AO = Q + NORMALIZED GRADIENT FIELD
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AO như các arm trước), mọi cờ arm khác false. Chỉ đổi
  estimateTranslation: cost block = SAD luma + 40·Σ[1 −
  (∇p·∇c)²/((|∇p|²+200)(|∇c|²+200))], ∇ = Sobel/4, trên
  cùng 5 block bàn cờ 20×18, gộp trung vị + confidence như
  cũ, texture < 1,0 → (0,0) confidence 0. Cờ mới
  STABILIZE_NGF_AO mặc định false, EPS=200, WEIGHT=40.
  Khác mọi trục đã đóng: căn chỉnh hướng gradient chuẩn
  hóa bất biến biên độ/sáng — không kênh lọc tuyến tính
  SAD (AG/AK/AM), không LK (AD), không metric SSD (AC),
  không census (AJ), không điều hòa không gian (AN).
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-300/300b): baseQ gap1 snap 11,63 m20140 20,56
  drift 14,7, gap2 18,44/21,38; **ngf200_40 gap1
  9,61/16,66 drift 12,1, sparse7 8,42/8,97, gap2
  9,66/12,73, gap5 10,15/12,42**. Biến thể loại: gradXY/
  gradMag/chamfer cạnh/laplacian/tprior/affineLS tệ gap1;
  chroma1 13,66/16,86 (cần plumbing RGBA qua preview,
  không chọn); rank5_0,5 gap1 7,51/14,12 nhưng gap2 tệ
  23,83/27,99 + gần họ census; ngf eps/w khác kém cân bằng
  hơn (eps100 w40 gap1 7,97/16,62 gap2 17,69/21,09).
  Caveat: tiền lệ AD/AH/AI/AJ/AK/AL/AM/AN offline tốt
  browser bác; NGF phạt search/FPS; eps/w overfit bench.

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
  AI 17,70; AJ 17,04; AK 17,13; AL 16,55; AM 17,92;
  AN 16,52. B-verify kỳ vọng static 2,037 ± 0,001, stab10
  trong dải 16,69–19,46. Tone ngưỡng 0,055 dB, vid
  0,12 dB. FPS chỉ run sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, c0bae66dd8b613e61e82d4cdc4f55d3b): thêm
   `STABILIZE_NGF_AO = false`, `STABILIZE_NGF_AO_EPS = 200`,
   `STABILIZE_NGF_AO_WEIGHT = 40`, helper thuần
   `stabilizeNgfGradients` + `stabilizeNgfTranslation`,
   nhánh AO trước SGM_AN trong wrapper estimateTranslation
   (texture < 1,0 → (0,0) confidence 0; AO null → fallback
   block cũ); cờ tắt = hành vi cũ. Preview.tsx KHÔNG đổi.
2. `apps/web/src/lib/stabilizePreview300P1.test.ts` mới, 5
   check: cờ AO + mọi cờ arm cũ false, eps/weight; gradient
   Sobel/4 ramp đúng, hỏng → null; ngf khôi phục dịch
   (3,−2) đúng blocksUsed 5; không dịch → (0,0), hỏng →
   null; cờ tắt estimate nguyên (3,−2).
Trong các run AO script flip `STABILIZE_NGF_AO=true`
(MART_Q=true, SGM_AN/MEDFILT_AM/FGMASK_AL/HAAR_AK/
CENSUS_AJ/HARRIS_AI/PHASE_AF=false cưỡng chế); run B flip
về false cùng các cờ arm khác. Source cuối đã kiểm: mọi cờ
arm false, MODE=frame, STRIDE=2, md5 như trên.

## §3. Số đo arm AO
Bundle AO staging `index-q40gBQix.js`, md5
3c849374b3b075040bdd098a886eef3a (build exit 0, COPY_DIST=0
— không copy dist chung).
- **AO rep1 all** (chạy sau GO 15:52:14Z, xong
  ~16:02:45Z): **1 INVALID chính** (stab10-t1 tracked 6;
  stab15-t1 tracked 5, stab21-t1 tracked 6), seek 0
  INVALID. Static OLD **2,0375**. Stab10
  INVALID/17,7238/17,1166 (mean 17,42 trên 2 slot hợp lệ);
  stab15 mean 16,67; stab21 mean 17,42; bal mean 17,88;
  none 2,07. FPS off 8,73/stab10 3,56 (không sạch); search
  67,82 ms/lần dưới tải (loadavg 11,90).
- **AO rep2 main-only** (xong ~16:07:08Z): 15/15, 0
  INVALID. Static OLD **2,0371**. Stab10 mean 16,51;
  stab15 mean 19,29; stab21 mean 17,89; bal mean 14,95;
  none 13,59. FPS off 32,75/stab10 17,36 (**SẠCH tỉ lệ
  0,53**); search 23,77 ms/lần.
- **Pooled (means-300-p1.py, exit 0):** stab10 **16,87**
  (sd 1,15, khoảng 14,87–17,72, **n=5**), stab9v **17,61**
  (sd 1,56), bal 16,41.

## §4. B-verify / tone / FPS
- B main-only (xong ~16:11:55Z): build exit 0, probe
  15/15, 0 INVALID. Static 2,0374 (ĐẠT neo); stab10 mean
  19,56 (**NGOÀI dải 16,69–19,46 — KHÔNG đủ điều kiện cộng
  HỢP**, parent/P4 quyết); stab15 mean 19,45; stab21 mean
  18,17; bal mean 19,25; stab9v 19,06; none 13,69. FPS off
  13,40/stab10 6,14 (không sạch).
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,046506 dB ≤ 0,055; vid max ngoài cửa sổ đầu
  0,030794 dB ≤ 0,12; loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests300.sh`: exit 0, hồi quy 245–300
  PASS, TOTAL-OK-LINES 353 (log tests300.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AO rep1/rep2, B); COPY_DIST=0.
  merge/compare/compare-OLD/exp-traj exit 0 cả 3 run;
  compare-seek AO rep1 lần đầu exit 1 (kit SCRATCH trỏ
  headed-parity-runAO-retry1 chưa tồn tại lúc đó — lỗi kit
  tự báo §6), chạy lại sau rep2 trên retry1: exit 0 (probe
  main AO rep1 exit 1 do INVALID — kết quả đo hợp lệ,
  không phải gate).

## §6. Lỗi kit / ứng viên (tự báo)
- **Mọi ghi đợt này đều có gate-check `|| exit 1` trong
  cùng lệnh** (clone kit, bench-300/300b, adapt kit,
  prereg, patch, test, run, tone, means, LIMITS); không lần
  ghi nào thiếu gate-check theo kiểm của lane. Marker hiện
  14:43:28Z–15:44:51Z lane không ghi/run — chờ GO bền vững.
- Kit clone từ 299: rename bench-299.mjs→bench-300.mjs và
  bench-299b.mjs→bench-300b.mjs ĐÈ script bench-300/300b
  của đợt này (output bench-300-out.txt/bench-300b-out.txt
  nguyên vẹn, là bằng chứng số; script gốc 299 còn ở
  round299-p1). cp -a clone báo lỗi preserve ownership
  (file vẫn copy đủ, đã kiểm ls). Tone kit bị xóa trong
  bước dọn clone, đã copy lại script từ round299-p1/tone +
  dựng tone/web/dist từ staging B đợt này.
- watch-flag300.sh mất quyền exec khi clone: AO rep1
  run-heavy báo Permission denied, watcher FLAG không chạy
  rep1 (gate-check trong run vẫn CLEAR mọi bước); đã
  chmod +x trước rep2, rep2/B watcher chạy, FLAG-HIEN = 0.
- compare-seek AO rep1 exit 1 ENOENT (SCRATCH retry1) như
  §5, chạy lại exit 0. Means nhãn FPS sạch còn ghi
  "(261-273)" 36 run/0,57 (chuỗi cũ, không gồm AO-300 sạch
  0,53); seek dòng AK/AL/AM/AN còn trỏ compare-seek-runAO
  (artefact đổi tên; các arm đó không chạy đợt này). Tone
  SUFFIX env vẫn là PAN294_SUFFIX (legacy, đã dùng đúng
  tên). Manifest probe không ghi ngfAO (chỉ ghi một số cờ
  cũ) — cờ run xác minh qua log consts của run300.sh (grep
  verify từng cờ trước build, exit 1 nếu sai).
- **B-300 stab10 19,56 ngoài dải** — tự khai KHÔNG đủ điều
  kiện cộng HỢP chính theo tiêu chí đã đăng ký, parent/P4
  quyết cuối. **AO pooled n=5** (1 slot INVALID chính) —
  tự khai, không chạy lại chọn rep.

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Clone kit/bench-300 14:38–14:42Z khi gate CLEAR (mọi ghi
  gate-check `|| exit 1` cùng lệnh); DECODE marker
  14:43:28Z, W1-ACTIVE 14:57Z, DECODE-MEASURING từ
  14:58:53Z, lane dừng mọi ghi, poll read-only tới GO bền
  vững 15:44:51–15:45:40Z (4 CLEAR liên tiếp); bench-300b
  15:46:04Z, prereg 15:48:39Z, patch 15:48:56Z, test
  15:49:07Z, tests 15:49:12Z, tsc 15:50:01Z (exit 0), AO
  rep1 15:52:14Z. Không reboot (boot
  172c9691-d270-419a-8492-5756ebadc2ef suốt đợt). Không
  marker W1/DECODE nào hiện trong các run AO/B/tone theo
  kiểm của lane; mọi gate-check trong run CLEAR.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution và không pipeline tee. Mọi
  redirect đều foreground và kết thúc trước lần kiểm gate
  tiếp theo: bench-300 (14:41:36Z, >bench-300-out.txt
  2>bench-300-err.txt), poll chờ GO là vòng sleep+gate
  read-only (stdout vòng poll không redirect file;
  gate-check >/dev/null trong vòng), bench-300b
  (15:46:04Z), tests (15:49:12Z), tsc (15:50:01Z), AO rep1
  (15:52:14–~16:02:45Z, >run-AO-rep1.log; bên trong
  build/merge/compare/exp-traj/compare-OLD redirect
  foreground từng bước + watcher watch-flag300 lỗi
  permission rep1, chạy nền rep2/B và bị kill+wait sau mỗi
  probe — watcher chỉ ghi khi marker hiện, log probe không
  có FLAG-HIEN), AO rep2 (16:02:50–~16:07:08Z), B
  (16:07:14–~16:11:55Z), tone pan a (16:12:05Z), pan b
  (16:12:53Z), analyze/max (cùng lệnh tone b), means
  (16:13:43Z exit 0), compare-seek AO chạy lại (16:13:58Z
  exit 0). Khi marker hiện 14:43:28Z, KHÔNG process
  redirect nào của lane còn sống (bench-300 xong trước đó;
  poll chờ GO không redirect file ghi).
- Boot lúc đóng lane: uptime -s 14:35:08Z
  172c9691-d270-419a-8492-5756ebadc2ef.

## §8. File đổi / stage
Paths `phase9-round300-p1.txt` (NUL-delimited, 4 entry
text, không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview300P1.test.ts
- docs/PHASE9_ROUND300_P1_LIMITS.md
- docs/PHASE9_ROUND300_P1_LIMITS.md.done
LIMITS cũng nộp tại hidden_files/round300-p1/P1_LIMITS.md
(+ P1_LIMITS.md.done) theo brief đợt 300; kit đo ở
hidden_files/round300-p1/ (prereg, bench out, log, means,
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
  chính 1 — trục căn chỉnh hướng gradient chuẩn hóa đóng ở
  dạng này; caveat tiền lệ AD/AH/AI/AJ/AK/AL/AM/AN đã đăng
  ký trước là lời giải thích nhất quán; search 23,77 ms/lần
  rep2). Cờ AO giữ false; không bật Q/AO mặc định —
  parent/P4 quyết.
- Pooled B tập HỢP: rep B-300 19,56 NGOÀI dải
  16,69–19,46 — KHÔNG đủ điều kiện cộng theo tiêu chí đã
  đăng ký (HỢP chính giữ 29 run/18,55 nếu không cộng),
  parent/P4 quyết (B-283/B-287/B-289/B-290/B-292/B-294/
  B-295/B-297/B-299 đã loại trước).
- FPS sạch đợt này: 1 run sạch mới AO-300 rep2 (off
  32,75, tỉ lệ 0,53; AO rep1 off 8,73, B off 13,40 — cả
  hai loại); pooled script nhãn cũ 36 run/0,57 không gồm
  AO-300, parent/P4 quyết pooled chính.
