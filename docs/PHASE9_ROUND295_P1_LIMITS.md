# PHASE9_ROUND295_P1_LIMITS — P1-295 (Editing Core — H1 arm AJ / B-verify / tone / FPS)

Đợt 295 mở 20:35:51Z 13/12/2026 (03:35:51 +07 14/12); FREEZE
22:35Z; hạn cứng 23:35Z. P1-295 (aggregate 294 §14.2 (j),(q)):
(1) H1 arm kế tiếp KHÁC trục aggregation (W 16,31), span (V
17,71), shrinkage (U 16,71), zoom/crop (T 17,00), timing
(S 16,10), kernel (R 15,68), block-geometry (X 16,73), anchor
(Y 15,77), multi-baseline (Z 18,40), sub-pixel (AA 17,42),
đối xứng estimator (AB 16,60), metric khớp block (AC 18,61),
dense optical flow LK (AD 16,27), deadband shaping (AE
16,90), phase-correlation (AF 16,52), biểu-diễn-DoG (AG
16,69), similarity-ECC (AH 16,43), điểm đặc trưng thưa Harris
(AI 17,70); Q 15,62 tốt nhất cách bar 0,62; mọi cờ mặc định
false, KHÔNG bật Q; (2) B-verify (HỢP chính 27 run/18,61,
loại B-283/B-287/B-289/B-290/B-292/B-294); (3) tone + FPS,
tránh cửa DECODE/W1; tự khai process redirect stdout.
PREREGISTRATION viết trong kit (round295-p1/PREREG-295.md)
TRƯỚC run browser đầu tiên (sau bench offline, trước DECODE
marker). Mọi ghi gate-check mọi đường marker (gate295.sh:
20 đường DECODE/W1 × ACTIVE/MEASURING gồm round295-t4 + find
maxdepth 2) `|| exit 1` cùng lệnh ghi, kể cả lần ghi LIMITS
này; run nặng chỉ sau DECODE GO. Boot đầu đợt: uptime -s
20:35:01Z, boot_id affda28f-930b-458b-aa1e-c78c310f5299;
DECODE marker 20:47:56Z → GO/gate CLEAR 21:51:31Z (+kiểm
lại 21:51:38Z); reboot giữa AJ rep1 seek 22:09:39Z sang boot
865e7e35-9019-4b5b-bb02-093885132c26 (kiểm trực tiếp; AJ
rep2/B/tone trên boot mới).

## §0. Verdict (ĐÓNG ~22:34Z — P1-295, trước FREEZE)

- **Arm AJ (Q + census-transform block matching 5×5, trục
  biểu diễn census) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62
  vẫn là arm tốt nhất.** Pooled OLD stab10 **17,04** (sd
  1,41, khoảng 15,67–18,62, **n=4** — rep1 chỉ t3 hợp lệ
  15,67 do 10 INVALID main dưới tải cực nặng, rep2 mean
  17,49) vs bar ≤15 (cách 2,04), vs Q 15,62 (**+1,42**).
  stab9v **16,30** (sd 1,65) — tệ hơn Q 15,54 (+0,76);
  bal 15,58 (chỉ rep2). Validity: rep1 all merge 23
  snapshot (main 15 + seek 8 sau resume seek), **10
  INVALID main** (stab6, stab10-t1/t2, stab15-t1/t2,
  stab21-t1/t2, bal-t1/t2/t3; loadavg 8,97 lúc FPS, off
  1,89 paints/s) + shaky1080/bal INVALID seek; rep2
  main-only 15/15, 0 INVALID. Theo prereg pooled ≥ Q và
  INVALID > 1 → **BÁC**: census offline gap1 tốt hơn base
  rõ (snap 11,63 → 7,51, m20140 20,56 → 13,94) không
  chuyển thành MAE browser — đúng caveat tiền lệ
  AD/AH/AI đã đăng ký trước, kèm chi phí search census
  27,55 ms/lần rep2 (138,05 rep1 dưới tải) vs block B
  7,23 ms/lần; trục biểu diễn census đóng ở dạng 5×5
  Hamming này. Cờ `STABILIZE_CENSUS_AJ` giữ trong source,
  mặc định **false**; HARRIS_AI/ECC_AH/DOG_AG/PHASE_AF/
  DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/
  ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q vẫn false (kiểm trực
  tiếp sau B — chỉ BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 NGOÀI dải rep B.**
  B main-only 15/15, 0 INVALID: static **2,0369** (neo
  2,037 ± 0,001 ✓), stab10 23,3103/21,0933/17,8844 (mean
  **20,76 — NGOÀI dải rep B 16,69–19,46, KHÔNG đủ điều
  kiện cộng theo tiêu chí đã đăng ký; HỢP chính giữ 27
  run/18,61, parent/P4 quyết cuối**), stab9v 19,25, bal
  20,35, none 13,59. Bundle staging B `index-Dv4FYc5Y.js`
  1.863.604 byte, md5 42d07fbf09c5054e2bd685b06d8590fe
  (trùng tên/md5 bundle B đợt 288–294 — code AJ bị
  tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,046818 dB**
  ≤ ngưỡng 0,055; vid cửa dài max ngoài cửa sổ đầu
  **0,066466 dB** ≤ 0,12 (gồm cửa sổ đầu 0,115125);
  loop-wrap 0; UI 5/5 cả hai lần.
- **FPS — 1 run sạch mới, tỉ lệ 0,51×.** AJ rep1 off
  1,89/stab10 1,25 (loại, off < 18); AJ rep2 off
  12,90/stab10 4,06 (loại); B off 20,99/stab10 10,77 =
  0,51× (SẠCH). Pooled sạch script 31 run/0,60 (nhãn
  script còn ghi "(261-273)" — chuỗi cũ trong kit;
  parent/P4 quyết pooled chính). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** bench/prereg/patch/test/tsc 20:37–20:45Z khi
  gate CLEAR; DECODE marker lên 20:47:56Z (kiểm BLOCKED
  20:45:09Z lúc định chạy AJ — marker đã hiện ở lần kiểm
  đó; lane dừng mọi ghi, poll read-only); gate CLEAR ổn
  định 21:51:31Z + kiểm lại 21:51:38Z rồi mới AJ rep1;
  reboot 22:09:39Z giữa seek giết run (SIGTERM), resume
  seek-only 22:11Z merge đủ 23 snapshot; không marker
  W1/DECODE nào hiện trong các run AJ rep2/B/tone theo
  kiểm của lane. Chi tiết §7 — P3/T4 quét độc lập quyết
  cuối.

## §1. PREREGISTRATION arm AJ — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AJ = Q + CENSUS-TRANSFORM BLOCK MATCHING 5×5
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AJ như W/X/Y/Z/AA/AB/AC/AD/AF/AG/AH/AI), mọi cờ arm
  khác false. Chỉ đổi estimateTranslation: mỗi pixel →
  chuỗi bit census 5×5 (24 bit, bit=1 nếu láng giềng <
  tâm, biên kẹp chỉ số), block-matching 5 block bàn cờ
  20×18 như cũ nhưng cost = tổng khoảng Hamming thay SAD
  luma, gộp trung vị + confidence agree/blocks như cũ,
  texture < 1,0 → (0,0) confidence 0. Cờ mới
  STABILIZE_CENSUS_AJ mặc định false. Khác mọi trục đã
  đóng: biểu diễn thứ tự census bất biến biến đổi sáng
  đơn điệu, không aggregation/metric-trên-luma/flow/điểm
  thưa/shaping nào.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-295/295b): baseQ gap1 snap 11,63 m20140 20,56
  drift 14,7, sparse7 8,42/9,03; **census5 gap1 snap
  7,51 m20140 13,94 drift 11,5, sparse7 8,42/9,10, gap2
  18,68/19,54, gap3 23,88/29,77, gap5 13,50/18,26** —
  gap1 tốt hơn base rõ, sparse7 ngang, gap2/3/5 tệ hơn
  base. Agree gap1 census5 0,976 vs base 0,999. Biến thể
  loại: census3 20,47/38,24, cen5eps2/5/10 tệ, cen5+SAD
  trọng số thấp = census5 nguyên, cen5sad4/0,25
  9,19/16,74, cen5inlMean 11,23/19,33, cen5stride2
  7,99/17,47, gradMag 33,04/44,32, histEq 27,19/40,96,
  logLuma/texWMed/pyramid/slew = base, kalman tệ,
  martAdapt 12,37/20,21, quant5/10 tệ hơn. Caveat: tiền
  lệ AD/AH/AI offline tốt nhưng browser bác; gap2/3 tệ
  hơn base; agree thấp hơn; chi phí census+Hamming — đã
  đăng ký trước.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep
  (thực tế n=4 vì INVALID rep1 — ghi rõ, không bù rep).
- Neo: B HỢP chính 27 run 18,61; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52; AG 16,69; AH 16,43;
  AI 17,70. B-verify kỳ vọng static 2,037 ± 0,001, stab10
  trong dải 16,69–19,46. Tone ngưỡng 0,055 dB, vid
  0,12 dB. FPS chỉ run sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, af782c71ad14a7d08b250f3c0efd5d75): thêm
   `STABILIZE_CENSUS_AJ = false`, helper thuần
   `stabilizeCensusTransform` + `stabilizeCensusTranslation`,
   nhánh AJ trước HARRIS_AI trong wrapper
   estimateTranslation (texture < 1,0 → (0,0) confidence
   0; census null → fallback block cũ); cờ tắt = hành vi
   cũ. Preview.tsx KHÔNG đổi đợt này.
2. `apps/web/src/lib/stabilizePreview295P1.test.ts` mới, 5
   check: cờ AJ + mọi cờ arm cũ false; census khôi phục
   dịch (3,−2) đúng blocksUsed=5; bất biến gain/offset
   đơn điệu (curr=prev×0,5+40 dịch (2,1) đúng); không
   dịch → (0,0), hỏng → null, transform phẳng = 0; cờ tắt
   estimate nguyên (3,−2).
Trong các run AJ script flip `STABILIZE_CENSUS_AJ=true`
(MART_Q=true, HARRIS_AI/PHASE_AF=false cưỡng chế); run B
flip về false cùng các cờ arm khác. Source cuối đã kiểm:
mọi cờ arm false, MODE=frame, STRIDE=2, md5 như trên.

## §3. Số đo arm AJ
Bundle AJ staging `index-XGu9d9M3.js` 1.864.804 byte, md5
2689c9959f41da8e94427e782bba9527 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **AJ rep1 all** (chạy sau GO 21:51Z; main xong ~22:06Z,
  seek bị reboot 22:09:39Z giết giữa chừng, resume
  seek-only 22:11–22:18Z): merge 23 snapshot (main 15 +
  seek 8), **10 INVALID main** (stab6 tracked 6,
  stab10-t1 3/t2 4, stab15-t1 3/t2 7, stab21-t1 3/t2 7,
  bal-t1 4/t2 5/t3 6; loadavg 8,97) + shaky1080/bal
  INVALID seek (tracked 5). Static OLD **2,0369**. Stab10
  chỉ t3 hợp lệ 15,6699 (mean n=1 15,67); stab15 t3
  16,753; stab21 t3 16,3849; bal 0/3 hợp lệ; none
  18,0699. FPS off 1,89/stab10 1,25 (không sạch); search
  census 138,05 ms/lần dưới tải.
- **AJ rep2 main-only** (xong 22:24:04Z, boot mới):
  15/15, 0 INVALID, merge 15 snapshot. Static OLD
  **2,0375**. Stab10 16,0324/18,6192/17,8206 (mean
  17,49); stab15 mean 15,79; stab21 mean 15,64; bal mean
  15,58; none 13,69. FPS off 12,90/stab10 4,06 (không
  sạch); search census 27,55 ms/lần.
- **Pooled (means-295-p1.py, exit 0):** stab10 **17,04**
  (sd 1,41, khoảng 15,67–18,62, **n=4**), stab9v **16,30**
  (sd 1,65), bal 15,58. Đối chiếu tay:
  (15,6699+16,0324+18,6192+17,8206)/4 = 17,04 ✓.

## §4. B-verify / tone / FPS
- B main-only (xong 22:28:52Z): build exit 0, probe
  15/15, 0 INVALID, merge 15 snapshot. Static 2,0369
  (ĐẠT neo); stab10 mean 20,76 (**NGOÀI dải 16,69–19,46
  — không cộng HỢP**); stab15 mean 19,58; stab21 mean
  17,41; bal mean 20,35; stab9v 19,25; none 13,59. FPS
  off 20,99/stab10 10,77 = 0,51× SẠCH.
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,046818 dB ≤ 0,055; vid max ngoài cửa sổ đầu
  0,066466 dB ≤ 0,12; loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests295.sh`: exit 0, hồi quy 245–295,
  TOTAL-OK-LINES 333, FAIL=0 (log tests295.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AJ rep1/rep2, B); COPY_DIST=0.
  merge/compare/compare-OLD exit 0 cả 3 run; exp-traj +
  compare-seek rep1 exit 1 lần đầu (kit thiếu tmp-data +
  seek script còn trỏ runAH — xem §6), chạy lại exit 0
  sau khi vá kit; rep2/B exp-traj + compare-seek exit 0.

## §6. Lỗi kit (tự báo)
- Kit chép từ 294 thiếu `tmp-data/` (exp-traj rep1 exit 1
  FileNotFoundError) và compare-seek AJ còn trỏ
  `headed-parity-runAH` (exit 1) — đã chép tmp-data từ
  kit 294 + sửa runAH→runAJ, chạy lại cả hai exit 0;
  số đo compare-OLD không bị ảnh hưởng.
- means script: per_arm thiếu "AI" lần chạy đầu (KeyError,
  exit 1) — đã thêm, chạy lại exit 0. Nhãn FPS sạch còn
  ghi "(261-273)" (chuỗi cũ); pooled script 31 run/0,60
  gồm 1 run sạch mới đợt này (B 0,51×). Dòng run 294-AI
  rep1/rep2 trong means cùng trỏ dir rep2 (kit cũ) —
  không dùng cho phán AJ, ghi rõ để P4 không chép nhầm.
- Manifest probe không ghi censusAJ (chỉ ghi một số cờ
  cũ) — cờ run xác minh qua log consts của run295.sh
  (grep verify từng cờ trước build, exit 1 nếu sai),
  không qua manifest.
- AJ rep1 bị reboot giết giữa seek: log gốc giữ ở
  run-AJ-rep1-killed.log, resume seek-only merge với main
  đã có (23 snapshot) — không chạy lại main, không chọn
  rep; INVALID rep1 giữ nguyên trong phán.

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Bench/prereg/patch/test/tsc 20:37–20:45Z khi gate CLEAR
  (mọi ghi gate-check `|| exit 1` cùng lệnh); lần định
  chạy AJ 20:45:09Z gate BLOCKED (DECODE-MEASURING cả 3
  đường repo-1/hidden_files//tmp, marker mtime
  20:47:56Z), lane dừng mọi ghi, poll read-only tới GO:
  gate CLEAR 21:51:31Z, kiểm lại 21:51:38Z rồi mới AJ
  rep1. Reboot 22:09:39Z giữa seek AJ rep1 (boot
  affda28f → 865e7e35); resume seek 22:11Z sau gate CLEAR
  22:11:02Z. Không marker W1 nào hiện trong các run
  AJ/B/tone theo kiểm của lane; mọi gate-check trong run
  CLEAR.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution và không pipeline tee. Mọi
  redirect đều foreground và kết thúc trước lần kiểm gate
  tiếp theo: bench-295 (20:38:33–20:40:05Z,
  >bench-295-out.txt 2>bench-295-err.txt), bench-295b
  (20:40:38–20:41:25Z), tests (20:42:19–20:42:45Z), tsc
  (20:42:49–20:44:54Z), run AJ rep1 (21:51:43–22:10:15Z
  bị reboot giết, >run-AJ-rep1.log; bên trong
  build/merge/compare/exp-traj/compare-OLD/compare-seek
  redirect foreground từng bước + watcher watch-flag295
  chạy nền trong run-heavy295, bị kill+wait sau mỗi
  probe — watcher chỉ ghi khi marker hiện, log probe
  không có FLAG-HIEN), AJ rep1 seek resume
  (22:11:02–22:18:27Z), compare-seek/exp-traj chạy lại
  (22:19:08Z), AJ rep2 (22:19:15–22:24:04Z), B
  (22:24:56–22:28:52Z), tone pan a (22:29:15–22:30:05Z),
  pan b (22:30:08–22:30:58Z), analyze/max (22:30:58Z),
  means (22:31:12Z exit 1, 22:31:28Z exit 0). Khi DECODE
  marker hiện, KHÔNG process redirect nào của lane còn
  sống (tsc kết thúc 20:44:54Z, lần chạy AJ 20:45:09Z bị
  gate chặn trước khi ghi log). Poll chờ GO là vòng
  sleep+gate read-only, không redirect file. Reboot
  22:09:39Z giết run AJ rep1 khi redirect log đang mở —
  log flush tới 22:10:15Z, không marker nào hiện lúc đó.
- Boot lúc đóng lane: uptime -s 22:09:39Z
  865e7e35-9019-4b5b-bb02-093885132c26.

## §8. File đổi / stage
Paths `phase9-round295-p1.txt` (NUL-delimited, 4 entry
text, không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview295P1.test.ts
- docs/PHASE9_ROUND295_P1_LIMITS.md
- docs/PHASE9_ROUND295_P1_LIMITS.md.done
Kit đo ở hidden_files/round295-p1/ (prereg, bench, log,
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
  +1,42 pooled n=4, 10 INVALID rep1 dưới tải — trục biểu
  diễn census đóng ở dạng này; caveat tiền lệ AD/AH/AI
  đã đăng ký trước là lời giải thích nhất quán, kèm chi
  phí search 27,55 ms/lần). Cờ AJ giữ false; không bật
  Q/AJ mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-295 20,76 NGOÀI dải
  16,69–19,46 — KHÔNG đủ điều kiện cộng theo tiêu chí đã
  đăng ký, HỢP chính giữ 27 run/18,61, parent/P4 quyết
  (B-283/B-287/B-289/B-290/B-292/B-294 đã loại trước;
  B-295 ứng viên loại mới).
- FPS sạch đợt này: 1 run sạch mới (B 0,51×; AJ rep1/rep2
  off 1,89/12,90 loại).
