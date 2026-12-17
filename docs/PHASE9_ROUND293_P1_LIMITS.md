# PHASE9_ROUND293_P1_LIMITS — P1-293 (Editing Core — H1 arm AH / B-verify / tone / FPS)

Đợt 293 mở 14:35:51Z 13/12/2026; FREEZE 16:35Z; hạn cứng
17:35Z. P1-293 (aggregate 292 §7 + §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W 16,31), span (V 17,71), shrinkage
(U 16,71), zoom/crop (T 17,00), timing (S 16,10), kernel
(R 15,68), block-geometry (X 16,73), anchor (Y 15,77),
multi-baseline (Z 18,40), sub-pixel (AA 17,42), đối xứng
estimator (AB 16,60), metric khớp block (AC 18,61), dense
optical flow LK (AD 16,27), deadband shaping (AE 16,90),
phase-correlation (AF 16,52), biểu-diễn-DoG (AG 16,69);
Q 15,62 tốt nhất cách bar 0,62; mọi cờ mặc định false, KHÔNG
bật Q; (2) B-verify (HỢP chính 26 run/18,63, loại
B-283/B-287/B-289/B-290/B-292); (3) tone + FPS, tránh cửa
DECODE/W1. PREREGISTRATION viết trong kit (round293-p1/
PREREG-293.md) TRƯỚC run browser đầu tiên (sau bench offline,
sau DECODE GO). Mọi ghi gate-check mọi đường marker
(gate293.sh: /tmp + repo-1 + hidden_files + find maxdepth 2)
`|| exit 1` cùng lệnh ghi, kể cả lần ghi LIMITS này; run nặng
chỉ sau DECODE GO. Boot đợt: uptime -s 14:35:08Z, boot_id
002c376c-8ae0-4905-9939-3da91723111d (kiểm trực tiếp lúc mở +
lúc đóng lane, không đổi trong đợt theo quan sát của lane —
reboot ngay trước đợt mở, sau boot #292 của đợt 292).

## §0. Verdict (ĐÓNG ~15:36Z — P1-293, trước FREEZE)

- **Arm AH (Q + ECC similarity motion model, trục mô hình
  chuyển động tham số) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62
  vẫn là arm tốt nhất.** Pooled OLD stab10 **16,43** (sd 1,31,
  khoảng 14,64–18,12, n=6; rep1 16,16, rep2 16,71 — lệch rep
  0,55) vs bar ≤15 (cách 1,43), vs Q 15,62 (**+0,81**).
  stab9v **16,24** (sd 2,02) — tệ hơn Q 15,54 (+0,70); bal
  13,77; stab15 rep 15,31/16,18; stab21 rep 15,05/18,01.
  Validity: rep1 all merge 23 snapshot (main 15 + seek 8),
  **1 INVALID ngoài stab10** (bal-t1 tracked 6; stab10 3/3
  valid); rep2 main-only 15/15, 0 INVALID. Theo prereg pooled
  ≥ Q → **BÁC**: ECC offline tốt hơn mạnh mọi gap (gap1 snap
  11,63 → 5,18, m20140 20,56 → 7,16) không chuyển thành MAE
  browser — đúng caveat tiền lệ AD đã đăng ký trước; trục mô
  hình similarity đóng ở dạng ECC 64×36 này. Cờ
  `STABILIZE_ECC_AH` giữ trong source, mặc định **false**;
  DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/
  SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q
  vẫn false (kiểm trực tiếp sau B — chỉ BLUR_HALF_RES=true
  như cũ).
- **B-verify — ĐẠT neo static; stab10 TRONG dải rep B.**
  B main-only 15/15, 0 INVALID: static **2,0368** (neo
  2,037 ± 0,001 ✓), stab10 19,682/18,5424/16,7644 (mean
  **18,33 — trong dải rep B 16,69–19,46, đủ điều kiện cộng
  theo tiêu chí đã đăng ký; parent/P4 quyết**), stab9v
  16,14, bal 18,27, none 13,59. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 byte, md5
  42d07fbf09c5054e2bd685b06d8590fe (trùng tên/md5 bundle B
  đợt 288–292 — code AH bị tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,047160 dB**
  ≤ ngưỡng 0,055 (0/28 vượt); vid cửa dài max **0,042024
  dB** ≤ 0,12 (0/14 vượt); dropout thực [0,0], loop-wrap 0;
  UI 5/5 cả hai lần.
- **FPS — 2 run sạch mới, tỉ lệ 0,52×.** AH rep1 off
  6,62/stab10 4,86 (loại, off < 18); AH rep2 off
  23,89/stab10 12,47 = 0,52× (SẠCH); B off 39,18/stab10
  20,52 = 0,52× (SẠCH). Pooled sạch script 29 run/0,61
  (parent/P4 quyết pooled chính). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** bench offline 14:37–14:41Z khi gate CLEAR;
  DECODE marker lên ~14:42Z, lane dừng mọi ghi, chờ GO;
  gate CLEAR ổn định 15:13:25Z (poll read-only) + kiểm lại
  15:13:31/36Z rồi mới prereg/patch/test và AH rep1 chạy
  trọn sau GO; không marker W1/DECODE nào hiện trong các run
  AH rep2/B/tone theo kiểm của lane. Chi tiết §7 — P3/T4
  quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AH — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AH = Q + ECC SIMILARITY MOTION MODEL
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AH như W/X/Y/Z/AA/AB/AC/AD/AF/AG), mọi cờ arm khác
  false. Chỉ đổi estimateTranslation: block-matching SAD
  trung vị nguyên → ECC Gauss–Newton mô hình similarity 4
  tham số (tx,ty,theta,scale−1) trên ảnh downsample 2×2
  64×36, margin 6, ≤15 vòng, damping 1e-3, gradient prev;
  chỉ lấy (tx,ty)×2 về khổ ước lượng. Cờ mới
  STABILIZE_ECC_AH mặc định false. Khác mọi trục đã đóng:
  mô hình chuyển động tham số (xoay/scale là tham số phụ),
  không aggregation/metric/flow-translation/shaping nào.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-293/293b): baseQ gap1 snap 11,63 m20140 20,56
  drift 14,7, sparse7 snap 8,42 m 9,03; **eccAffine gap1
  snap 5,18 m20140 7,16 drift 3,7, sparse7 snap 6,52 m
  5,53, gap2 5,47/4,51, gap3 4,30/3,54, gap5 4,22/3,81 —
  tốt hơn base mọi gap**. Ứng viên loại: searchMS3–10/
  dClamp/adaptMart = base nguyên; allBlocks 15,46/26,13;
  zncc 13,23/22,41; census 91,31; kalman/bilatMart tệ hơn;
  affineLS block 14,26/23,19; trim80 66,66 (chậm + tệ,
  dừng giữa bench); huber20 9,01/16,33 (metric — trục đã
  đóng); meansub 11,63/20,87; gradw 11,63/23,36; med3
  25,75; blurR1 19,23, blurR2 13,45/20,91; tempAvg không
  ổn định theo gap; martExtrap tệ; corrGain1.2 10,56/20,16
  (shrinkage ngược — trục U đã đóng). Caveat: tiền lệ AD
  LK dense offline tốt mạnh nhưng browser bác — nguy cơ
  chính, đã đăng ký trước.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 26 run 18,63; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52; AG 16,69. B-verify kỳ vọng
  static 2,037 ± 0,001, stab10 trong dải 16,69–19,46. Tone
  ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ run sạch off ≥ 18
  vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, bad4684609438794708cd519fd9aa195): thêm
   `STABILIZE_ECC_AH = false`, helper thuần
   `stabilizeEccSimilarityTranslation`, nhánh AH trước
   DOG_AG trong wrapper estimateTranslation (texture < 1,0
   → (0,0) confidence 0; ECC null → fallback block cũ); cờ
   tắt = hành vi cũ. Preview.tsx KHÔNG đổi đợt này.
2. `apps/web/src/lib/stabilizePreview293P1.test.ts` mới, 4
   check: cờ AH + mọi cờ arm cũ false; ECC khôi phục dịch
   (2,−1) xấp xỉ theta~0 scale~1; không dịch → ~0, đầu vào
   hỏng → null; cờ tắt estimate nguyên (3,−2).
Trong các run AH script flip `STABILIZE_ECC_AH=true`
(MART_Q=true); run B flip về false cùng các cờ arm khác.
Source cuối đã kiểm: mọi cờ arm false, MODE=frame, STRIDE=2,
md5 như trên.

## §3. Số đo arm AH
Bundle AH staging `index-DmGKH7Dn.js` 1.865.418 byte, md5
e244b3e7cf2ffa2c17f05d9ecf2380b6 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **AH rep1 all** (chạy sau GO 15:13Z, xong 15:26:09Z):
  main exit 1 (1 INVALID ngoài stab10), seek exit 0, merge
  23 snapshot (main 15 + seek 8), 1 INVALID (bal-t1 tracked
  6). Static OLD **2,0376**. Stab10 15,7166/18,1193/14,6393
  (mean 16,16); stab15 mean 15,31; stab21 mean 15,05; bal
  mean 15,54 (t1 INVALID, n=2); none 16,81. FPS off
  6,62/stab10 4,86 (không sạch).
- **AH rep2 main-only** (xong 15:30:09Z): 15/15, 0 INVALID,
  merge 15 snapshot. Static OLD **2,0368**. Stab10
  15,6369/17,3603/17,1244 (mean 16,71); stab15 mean 16,18;
  stab21 mean 18,01; bal mean 12,60; none 1,95. FPS off
  23,89/stab10 12,47 = 0,52× (SẠCH).
- **Pooled (means-293-p1.py, exit 0):** stab10 **16,43**
  (sd 1,31, khoảng 14,64–18,12, n=6), stab9v **16,24**
  (sd 2,02), bal 13,77, lệch rep 0,55. Đối chiếu tay:
  (48,4752 + 50,1213)/6 = 16,43 ✓.

## §4. B-verify / tone / FPS
- B main-only (xong 15:33:29Z): build exit 0, probe 15/15,
  0 INVALID, merge 15 snapshot. Static 2,0368 (ĐẠT neo);
  stab10 mean 18,33 (TRONG dải 16,69–19,46); stab15 mean
  13,76; stab21 mean 16,33; bal mean 18,27; stab9v 16,14;
  none 13,59. FPS off 39,18/stab10 20,52 = 0,52× SẠCH.
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,047160 dB ≤ 0,055; vid max 0,042024 dB ≤ 0,12;
  loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests293.sh`: test 293 4/4 PASS, hồi quy
  245–293, TOTAL-OK-LINES 324, FAIL=0 (log tests293.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AH rep1/rep2, B); COPY_DIST=0.
  merge/compare/exp-traj/compare-OLD/compare-seek exit 0
  cả 3 run.

## §6. Lỗi kit (tự báo)
- means-293 lần đầu exit 1: run_dir B-293 trỏ nhầm
  headed-parity-runB-retry1 (bản chép kit 292) — sửa đặc
  lệ B-293 → runB, chạy lại exit 0; số AH rep1/rep2 trong
  lần lỗi khớp lần đúng.
- bench trim80 quá chậm (sort mỗi ứng viên) — dừng bench2
  giữa chừng, chạy lại bản bỏ trim; trim80 đã ghi số tệ
  66,66 trước khi dừng, không dùng.
- Nhãn FPS sạch trong means script còn ghi "(261-273)"
  (chuỗi cũ trong kit) — pooled script 29 run/0,61 gồm 2
  run sạch mới đợt này (AH rep2 + B, đều 0,52×).
- Manifest probe không ghi eccAH (chỉ ghi một số cờ cũ) —
  cờ run xác minh qua log consts của run293.sh (grep verify
  từng cờ trước build, exit 1 nếu sai), không qua manifest.

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- Bench offline + chép kit 14:37–14:41Z khi gate CLEAR
  (mọi ghi gate-check `|| exit 1` cùng lệnh, trừ file
  bench-293.mjs ghi ngay sau kiểm gate CLEAR 14:37:11Z,
  trước marker); DECODE marker lên ~14:42Z (kiểm 14:42:02Z
  BLOCKED cả 3 đường), lane dừng mọi ghi, poll read-only
  tới GO: gate CLEAR 15:13:25Z, kiểm lại ổn định
  15:13:31Z + 15:13:36Z rồi mới prereg/patch/test và AH
  rep1. Không marker W1 nào hiện trong các run AH/B/tone
  theo kiểm của lane; mọi gate-check trong run CLEAR.
- Boot lúc đóng lane: uptime -s 14:35:08Z
  002c376c-8ae0-4905-9939-3da91723111d. Mọi lệnh ghi đều có
  gate-check `|| exit 1` thật đứng trước (trừ ngoại lệ bench
  nêu trên, khi gate CLEAR).

## §8. File đổi / stage
Paths `phase9-round293-p1.txt` (NUL-delimited, 4 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview293P1.test.ts
- docs/PHASE9_ROUND293_P1_LIMITS.md
- docs/PHASE9_ROUND293_P1_LIMITS.md.done
Kit đo ở hidden_files/round293-p1/ (prereg, bench, log,
means, tone) — không vào paths. KHÔNG push, không
release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62.
  Arm đã bác: R (kernel), S (timing), T (zoom), U
  (shrinkage), V (span thu hẹp), W (gộp block inlier-mean),
  X (hình học block 26×20), Y (anchor re-anchoring — sát
  nhất, +0,15), Z (đa-baseline, +2,78), AA (sub-pixel trên
  Q, +1,80), AB (đối xứng fwd/bwd, +0,98), AC (metric SSD,
  +2,99), AD (Lucas–Kanade toàn cục, +0,65), AE (correction
  deadband 0,2px, +1,28), AF (phase correlation FFT,
  +0,90), AG (DoG high-pass 9×9, +1,07), AH (ECC similarity
  64×36, +0,81 — trục mô hình chuyển động tham số đóng ở
  dạng này; caveat tiền lệ AD đã đăng ký trước là lời giải
  thích nhất quán). Cờ AH giữ false; không bật Q/AH mặc
  định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-293 18,33 TRONG dải
  16,69–19,46 — đủ điều kiện cộng theo tiêu chí đã đăng
  ký, parent/P4 quyết (HỢP chính hiện GIỮ 26 run/18,63;
  B-283/B-287/B-289/B-290/B-292 đã loại).
- FPS sạch đợt này: 2 run sạch mới (AH rep2 0,52× + B
  0,52×; AH rep1 off 6,62 loại).
