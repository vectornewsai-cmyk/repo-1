# PHASE9_ROUND303_P1_LIMITS — P1-303 (Editing Core — H1 arm AR / B-verify / tone / FPS)

Đợt 303 mở 23:35:51Z 14/12/2026 (06:35:51 +07 15/12); FREEZE
01:35Z; hạn cứng 02:35Z. P1-303 (aggregate 302 §14.2 (q)(j)):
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
divisive-norm (AP 17,42), morphological-gradient (AQ 19,09);
Q 15,62 tốt nhất cách bar 0,62; mọi cờ mặc định false, KHÔNG
bật Q; (2) B-verify (HỢP chính 30 run/18,55); (3) tone +
FPS, tránh cửa DECODE/W1; tự khai process redirect stdout.
PREREGISTRATION trong kit (round303-p1/PREREG-303.md) TRƯỚC
run browser đầu tiên (sau bench offline). Mọi ghi gate-check
mọi đường marker (gate303.sh: 20 đường DECODE/W1 ×
ACTIVE/MEASURING gồm round303-t4 + find maxdepth 2)
`|| exit 1` cùng lệnh ghi, kể cả bench redirect và lần ghi
LIMITS này; run nặng chỉ sau DECODE GO. Boot đầu đợt:
uptime -s 23:28:55Z 14/12, boot_id
b1fccf62-1889-4fd0-983e-2637c601f4b3 (giữ nguyên suốt lane).
Bench 23:37:48–23:40:31Z DỪNG trước marker DECODE smoke
23:41:11Z; marker smoke BLOCKED ngắn 23:41:28Z rồi CLEAR;
marker chính BLOCKED từ 00:02:51Z, GO bền vững 00:34:25Z
(4 CLEAR liên tiếp) rồi mới adapt kit/prereg/patch/test/AR
rep1 00:39:42Z.

## §0. Verdict (ĐÓNG ~01:10Z — P1-303, trước FREEZE)

- **Arm AR (Q + STRUCTURE-TENSOR COHERENCE AUX r=2 scale=32
  w=1, trục bất đẳng hướng tensor bậc hai) — BÁC theo
  prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.** Pooled
  OLD stab10 **18,18** (sd 0,84, khoảng 17,39–19,58, n=5 —
  rep1 mean 18,93 trên 2 slot hợp lệ, rep2 mean 17,69) vs
  bar ≤15 (cách 3,18), vs Q 15,62 (**+2,56**). stab9v
  **17,56** (sd 1,71) — tệ hơn Q 15,54 (+2,02); bal 16,11.
  Validity: rep1 **4 INVALID (stab10-t1 tracked 7 — slot
  chính; stab6 tracked 7, stab15-t1 tracked 5, stab21-t1
  tracked 7 — ngoài slot chính)**, rep1 all 23 snap
  main+seek; rep2 main-only 15/15, 0 INVALID; **INVALID
  chính = 1, trong trần 1 đã đăng ký**. Theo prereg pooled
  ≥ Q → **BÁC**: coherence aux offline gap1/gap2 tốt hơn
  base (snap 11,63 → 9,01, m20140 20,56 → 16,53; gap2
  18,44/21,38 → 12,52/15,71) không chuyển thành MAE
  browser — đúng caveat tiền lệ AD/AH/AI/AJ/AK/AL/AM/AN/
  AO/AP/AQ đã đăng ký trước; search rep2 46,48 ms/lần
  (tải nặng, off 10,77). Trục structure-tensor coherence
  aux r2/scale32/w1 đóng ở dạng này. Cờ `STABILIZE_COHER_AR`
  giữ trong source, mặc định **false**; MORPHGRAD_AQ/
  DIVNORM_AP/NGF_AO/SGM_AN/MEDFILT_AM/FGMASK_AL/HAAR_AK/
  CENSUS_AJ/HARRIS_AI/ECC_AH/DOG_AG/PHASE_AF/DEADBAND_AE/
  LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/
  BIGBLOCK_X/AGGMEAN_W/MART_Q vẫn false (kiểm trực tiếp sau
  B — chỉ BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 TRONG dải rep B.**
  B main-only 15/15, 0 INVALID: static **2,0369** (neo
  2,037 ± 0,001 ✓), stab10 21,392/20,853/14,660 (mean
  **18,97 — TRONG dải rep B 16,69–19,46, đủ điều kiện cộng
  HỢP chính 30 run/18,55 theo tiêu chí đã đăng ký →
  31 run/18,56 nếu cộng, parent/P4 quyết cuối**), stab9v
  17,21, bal 17,75, none 13,59. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 byte, md5
  42d07fbf09c5054e2bd685b06d8590fe (trùng tên/md5 bundle B
  đợt 288–302 — code AR bị tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,047496 dB**
  ≤ ngưỡng 0,055 (0/28 vượt); vid cửa dài max ngoài cửa sổ
  đầu **0,065693 dB** ≤ 0,12 (0/14); loop-wrap 0; UI 5/5 cả
  hai lần.
- **FPS — 0 run sạch mới.** AR rep1 off 5,44 (stab/bal
  không playing, loại); AR rep2 off 10,77/stab10 5,14 tỉ lệ
  0,48 nhưng off < 18 (không sạch); B off 9,46/stab10 5,02
  tỉ lệ 0,53 nhưng off < 18 (không sạch). Pooled sạch
  script GIỮ 39 run/0,57 (nhãn cũ "261-273" trong kit,
  không run sạch mới đợt này; parent/P4 quyết pooled
  chính). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** clone kit/bench-303/303b 23:37–23:40Z khi
  CLEAR, bench dừng 23:40:31Z trước marker smoke
  23:41:11Z; marker smoke BLOCKED ngắn 23:41:28Z, CLEAR
  bền 23:42:40–00:02:33Z (lane KHÔNG ghi/run trong khoảng
  này — poll read-only, chờ marker chính), marker chính
  BLOCKED 00:02:51–00:33:24Z (poll read-only), GO bền
  vững 00:34:25Z (4 CLEAR); adapt/prereg/patch/test
  00:34–00:36Z; AR rep1 00:39:42Z, rep2 00:53:51Z, B
  00:59:46Z, tone 01:04:50Z. Không marker W1/DECODE nào
  hiện trong các run AR rep1/rep2/B/tone theo kiểm của
  lane (mọi gate-check trong run CLEAR, FLAG-HIEN = 0 cả
  3 log). Chi tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AR — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AR = Q + STRUCTURE-TENSOR COHERENCE AUX
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AR như các arm trước), mọi cờ arm khác false. Chỉ đổi
  estimateTranslation: coh(x)=32·sqrt((Sxx−Syy)²+4Sxy²)/
  (Sxx+Syy) trên cửa sổ 5×5 (r=2, biên kẹp) gradient trung
  tâm cả hai khung, cost block = SAD luma + 1·Σ|Δcoh|,
  cùng 5 block bàn cờ 20×18, gộp trung vị + confidence như
  cũ, texture luma gốc < 1,0 → (0,0) confidence 0. Cờ mới
  STABILIZE_COHER_AR mặc định false, RADIUS=2, SCALE=32,
  WEIGHT=1. Khác mọi trục đã đóng: coh là tỉ số bất đẳng
  hướng (λ1−λ2)/(λ1+λ2) của tensor bậc hai — không hướng
  gradient từng pixel NGF AO, không đáp ứng góc thưa
  Harris AI, không lọc tuyến tính DoG/Haar, không median,
  không range hình thái AQ, không census, không chuẩn hóa
  chia AP, không metric SSD, không SGM.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-303 timeout 100 + bench-303b, dừng trước
  marker): baseQ gap1 snap 11,63 m20140 20,56 drift 14,7,
  gap2 18,44/21,38, gap5 11,71/17,69; **coh r2 s32 w1
  gap1 9,01/16,53 drift 8,8, gap2 12,52/15,71, gap5
  11,71/18,08**. Biến thể loại: prior λ(dx²+dy²) (gap1 m
  20,56–29,24), mean-sub SAD 20,87, log/sqrt only+aux
  (không đổi), std aux (28,55–31,26), trace aux
  (21,87–27,34), det aux0.5 gap1 7,59/14,53 nhưng gap2
  24,55/25,11, coh r1 s64 w1 gap1 7,51/13,80 nhưng gap2
  23,82/24,58, coh r3 (gap1 tệ). Chọn r2 s32 w1 cân bằng
  gap1+gap2, trọng số bằng nhau nguyên tắc. Caveat: tiền
  lệ AD/AH/AI/AJ/AK/AL/AM/AN/AO/AP/AQ offline tốt browser
  bác; coh bão hòa 32 ở cạnh thẳng; cost gấp đôi số
  hạng/pixel cộng tensor 5×5.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 30 run/18,55; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52; AG 16,69; AH 16,43;
  AI 17,70; AJ 17,04; AK 17,13; AL 16,55; AM 17,92;
  AN 16,52; AO 16,87; AP 17,42; AQ 19,09. B-verify kỳ vọng
  static 2,037 ± 0,001, stab10 trong dải 16,69–19,46. Tone
  ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ run sạch off ≥ 18
  vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, ab0b91b095e2b61d27fcaf1e0c67229e): thêm
   `STABILIZE_COHER_AR = false`,
   `STABILIZE_COHER_AR_RADIUS = 2`,
   `STABILIZE_COHER_AR_SCALE = 32`,
   `STABILIZE_COHER_AR_WEIGHT = 1`, helper thuần
   `stabilizeCoherFrame` (coherence tensor 5×5 biên kẹp) +
   `stabilizeCoherTranslation` (cost SAD + 1·Σ|Δcoh|),
   nhánh AR trước MORPHGRAD_AQ trong wrapper
   estimateTranslation (texture luma gốc < 1,0 → (0,0)
   confidence 0; null → fallback block cũ); cờ tắt = hành
   vi cũ. Preview.tsx KHÔNG đổi (md5 0160a9e2 giữ nguyên).
2. `apps/web/src/lib/stabilizePreview303P1.test.ts` mới, 5
   check: cờ AR + mọi cờ arm cũ false, r/scale/weight;
   khung hằng → coh 0, hỏng → null; coh bất biến offset +
   gain, thuộc [0,32]; bậc thang dọc coh = 32, xa bậc 0;
   coher-aux block-matching khôi phục dịch (3,−2)
   blocksUsed 5, cờ tắt estimate nguyên (3,−2).
Trong các run AR script flip `STABILIZE_COHER_AR=true`
(MART_Q=true, MORPHGRAD_AQ/DIVNORM_AP/NGF_AO/SGM_AN/
MEDFILT_AM/FGMASK_AL/HAAR_AK/CENSUS_AJ/HARRIS_AI/PHASE_AF=
false cưỡng chế); run B flip về false cùng các cờ arm khác.
Source cuối đã kiểm: mọi cờ arm false, MODE=frame, STRIDE=2,
md5 như trên.

## §3. Số đo arm AR
Bundle AR staging `index-D7v1T9Ip.js`, 1.865.032 byte
(build exit 0, COPY_DIST=0 — không copy dist chung).
- **AR rep1 all** (chạy sau GO 00:39:42Z, xong 00:53:38Z):
  **4 INVALID (stab10-t1 tracked 7 slot chính, stab6
  tracked 7, stab15-t1 tracked 5, stab21-t1 tracked 7)**;
  main+seek 23 snap. Static OLD **2,0374**. Stab10 (2 slot
  hợp lệ) 19,5839/18,2713 (mean 18,93); stab15 mean 17,16;
  stab21 mean 17,93; bal mean 15,45; none 1,87. FPS off
  5,44, stab/bal không playing (không sạch).
- **AR rep2 main-only** (00:53:51–00:59:39Z): 15/15, 0
  INVALID. Static OLD **2,0368**. Stab10 mean 17,69;
  stab15 mean 16,95; stab21 mean 17,16; bal mean 16,76;
  none 13,59. FPS off 10,77/stab10 5,14 (tỉ lệ 0,48 nhưng
  off < 18, **không sạch**); search 46,48 ms/lần.
- **Pooled (means-303-p1.py, exit 0):** stab10 **18,18**
  (sd 0,84, khoảng 17,39–19,58, n=5), stab9v **17,56**
  (sd 1,71), bal 16,11.

## §4. B-verify / tone / FPS
- B main-only (00:59:46–01:04:37Z): build exit 0, probe
  15/15, 0 INVALID. Static 2,0369 (ĐẠT neo); stab10 mean
  18,97 (**TRONG dải 16,69–19,46 — đủ điều kiện cộng HỢP
  → 31 run/18,56**, parent/P4 quyết); stab15 mean 17,79;
  stab21 mean 14,88; bal mean 17,75; stab9v 17,21; none
  13,59. FPS off 9,46/stab10 5,02 (tỉ lệ 0,53, off < 18,
  **không sạch**).
- Tone a + b trên staging B (analyze/max exit 0 sau khi
  copy render271-results.json từ kit 302 — lần đầu
  analyze/max exit 1 thiếu file, tự báo §6): stereo max
  0,047496 dB ≤ 0,055; vid max ngoài cửa sổ đầu 0,065693
  dB ≤ 0,12; loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests303.sh`: exit 0 lần đầu, hồi quy
  245–303 PASS, TOTAL-OK-LINES 368 (log tests303.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AR rep1/rep2, B); COPY_DIST=0.
  merge/compare/exp-traj/compare-OLD/compare-seek exit 0
  cả 3 run. Means exit 0 sau 2 lần sửa kit (H302 path bị
  adapt blanket đổi sang round303 + per_arm thiếu AR, §6).

## §6. Lỗi kit / ứng viên (tự báo)
- **Mọi ghi đợt này đều có gate-check `|| exit 1` trong
  cùng lệnh** (clone kit, bench-303/303b, adapt kit,
  prereg, patch, test, run, tone, means, LIMITS); không lần
  ghi nào thiếu gate-check theo kiểm của lane. Bench dừng
  23:40:31Z trước marker smoke 23:41:11Z — không process
  redirect nào của lane còn sống khi marker hiện.
- **Bench-303 timeout 100** (exit 124 ở 23:39:28Z, dừng
  giữa họ det aux — các họ hessian/gabor/trim/huber/quant
  chưa chạy, không dùng để chọn arm; bench-303b chạy trọn
  họ coherence/det). Tự báo, không chạy lại bench sau
  marker.
- **Marker smoke ngắn + khoảng CLEAR dài trước marker
  chính:** smoke BLOCKED 23:41:28Z, CLEAR từ 23:41:53Z;
  lane KHÔNG coi đó là GO (chờ marker chính), poll
  read-only tới BLOCKED 00:02:51Z rồi GO bền vững
  00:34:25Z mới ghi/run nặng. Khoảng 23:42–00:02 lane
  không ghi file nào.
- **AR rep1 INVALID stab10-t1 (chính) + stab6/stab15-t1/
  stab21-t1** — tự khai, INVALID chính = 1 trong trần
  prereg, không chạy lại chọn rep. FPS rep1 stab/bal
  không playing (tải nặng).
- Means kit: adapt blanket 302→303 đổi nhầm path H302
  (means lần 1 exit 1 NameError H303, lần 2 exit 1
  KeyError AR do per_arm chưa có AR) — sửa kit, lần 3
  exit 0. Tone analyze/max lần đầu exit 1 thiếu
  render271-results.json (chưa copy từ kit 302) — copy
  rồi exit 0. Means nhãn FPS sạch còn ghi "(261-273)"
  39 run/0,57 (chuỗi cũ, không run sạch mới). Tone SUFFIX
  env vẫn là PAN294_SUFFIX (legacy, đã dùng đúng tên).
  Manifest probe không ghi coherAR (chỉ ghi một số cờ cũ)
  — cờ run xác minh qua log consts của run303.sh (grep
  verify từng cờ trước build, exit 1 nếu sai).

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Clone kit/bench-303/303b 23:37–23:40Z khi gate CLEAR
  (mọi ghi gate-check `|| exit 1` cùng lệnh, bench timeout
  cứng dừng trước marker dự kiến); marker smoke 23:41:11Z
  (BLOCKED quan sát 23:41:28Z), lane dừng mọi ghi, poll
  read-only (CLEAR 23:41:53Z–00:02:33Z, BLOCKED
  00:02:51–00:33:24Z) tới GO bền vững 00:34:25Z (4 CLEAR);
  adapt 00:34:56Z, prereg 00:35:10Z, patch 00:35:39Z, test
  00:35:50Z, tests 00:35:54Z (exit 0), tsc 00:36:43Z
  (exit 0), AR rep1 00:39:42Z, AR rep2 00:53:51Z, B
  00:59:46Z, tone pan a 01:04:50Z, pan b 01:06:01Z,
  analyze/max 01:07:03Z, means 01:07:07Z (exit 1) +
  01:07:12Z (exit 1) + 01:07:26Z (exit 0). Không marker
  W1/DECODE nào hiện trong các run AR/B/tone theo kiểm của
  lane; mọi gate-check trong run CLEAR, FLAG-HIEN = 0.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution và không pipeline tee. Mọi
  redirect đều foreground và kết thúc trước lần kiểm gate
  tiếp theo: bench-303 (23:37:48–23:39:28Z,
  >bench-303-out.txt 2>bench-303-err.txt, timeout 100),
  bench-303b (23:39:41–23:40:31Z, timeout 55), poll chờ
  GO là vòng sleep+gate read-only (stdout vòng poll không
  redirect file; gate-check >/dev/null trong vòng), tests
  (00:35:54Z), tsc (00:36:43Z), AR rep1
  (00:39:42–00:53:38Z, >run-AR-rep1.log; bên trong
  build/merge/compare/exp-traj/compare-OLD redirect
  foreground từng bước + watcher watch-flag303 chạy nền và
  bị kill+wait sau mỗi probe — watcher chỉ ghi khi marker
  hiện, log probe không có FLAG-HIEN), AR rep2
  (00:53:51–00:59:39Z), B (00:59:46–01:04:37Z), tone pan a
  (01:04:50Z), pan b (01:06:01Z), analyze/max
  (01:07:03Z), means (01:07:07–01:07:26Z). Khi marker hiện
  23:41:11Z, KHÔNG process redirect nào của lane còn sống
  (bench-303b xong 23:40:31Z; poll chờ GO không redirect
  file ghi).
- Boot lúc đóng lane: uptime -s 23:28:55Z 14/12
  b1fccf62-1889-4fd0-983e-2637c601f4b3.

## §8. File đổi / stage
Paths `phase9-round303-p1.txt` (NUL-delimited, 4 entry
text, không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview303P1.test.ts
- docs/PHASE9_ROUND303_P1_LIMITS.md
- docs/PHASE9_ROUND303_P1_LIMITS.md.done
LIMITS cũng nộp tại hidden_files/round303-p1/P1_LIMITS.md
(+ P1_LIMITS.md.done) theo brief đợt 303; kit đo ở
hidden_files/round303-p1/ (prereg, bench out, log, means,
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
  w=1, +2,56 pooled n=5, INVALID chính 1 — trục bất đẳng
  hướng tensor đóng ở dạng này; caveat tiền lệ
  AD/AH/AI/AJ/AK/AL/AM/AN/AO/AP/AQ đã đăng ký trước là lời
  giải thích nhất quán; search 46,48 ms/lần rep2). Cờ AR
  giữ false; không bật Q/AR mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-303 18,97 TRONG dải
  16,69–19,46 — đủ điều kiện cộng theo tiêu chí đã đăng
  ký (HỢP chính 30 run/18,55 → 31 run/18,56 nếu cộng),
  parent/P4 quyết.
- FPS sạch đợt này: 0 run sạch mới (AR rep1 off 5,44 loại,
  AR rep2 off 10,77 tỉ lệ 0,48 loại, B off 9,46 tỉ lệ
  0,53 loại — đều off < 18); pooled script nhãn cũ
  39 run/0,57 giữ nguyên, parent/P4 quyết pooled chính.
