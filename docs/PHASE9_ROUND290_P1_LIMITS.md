# PHASE9_ROUND290_P1_LIMITS — P1-290 (Editing Core — H1 arm AE / B-verify / tone / FPS)

Đợt 290 mở 05:35:51Z 13/12/2026; FREEZE 07:35Z; hạn cứng
08:35Z. P1-290 (aggregate 289 §7 + §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W 16,31), span (V 17,71), shrinkage
(U 16,71), zoom/crop (T 17,00), timing (S 16,10), kernel
(R 15,68), block-geometry (X 16,73), anchor (Y 15,77),
multi-baseline (Z 18,40), sub-pixel (AA 17,42), đối xứng
estimator (AB 16,60), metric khớp block (AC 18,61), dense
optical flow LK (AD 16,27); Q 15,62 tốt nhất cách bar 0,62; mọi
cờ mặc định false, KHÔNG bật Q; (2) B-verify (HỢP chính GIỮ
25 run/18,66, loại B-283/B-287/B-289); (3) tone + FPS, tránh cửa
DECODE/W1. PREREGISTRATION viết trong kit (round290-p1/PREREG-290.md)
TRƯỚC run browser đầu tiên (sau bench offline). Mọi ghi
gate-check mọi đường marker (gate290.sh: /tmp + repo-1 +
hidden_files + find maxdepth 2) `|| exit 1` cùng lệnh ghi, kể cả
lần ghi LIMITS này. Boot đợt: uptime -s 05:32:39Z, boot_id
8342a40f-2f18-4727-a2e5-d5da3771fc1c (kiểm trực tiếp lúc đóng
lane, không đổi trong đợt theo quan sát của lane).

## §0. Verdict (ĐÓNG ~06:41Z — P1-290, trước FREEZE)

- **Arm AE (Q + correction deadband, trục shaping phi tuyến của
  correction) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm
  tốt nhất.** Pooled OLD stab10 **16,90** (sd 1,21, khoảng
  15,75–18,78, n=6; rep1 16,34, rep2 17,46 — lệch rep 1,12) vs
  bar ≤15 (cách 1,90), vs Q 15,62 (**+1,28**). stab9v **16,58**
  (sd 2,21) — tệ hơn Q 15,54 (+1,04); bal 15,09; stab15 rep
  17,83/15,19; stab21 rep 16,53/16,14. Validity: rep1 all merge
  23 snapshot (main 15 + seek 8), compare 25 hàng, **0 INVALID**;
  rep2 main-only 17/17, merge 15 snapshot, 0 INVALID. Theo prereg
  pooled ≥ Q → **BÁC**: deadband offline cải thiện snap nhẹ
  (gap1 11,63 → 11,32, sparse7 8,42 → 8,15) không chuyển thành
  MAE browser — cùng mẫu P/W/X/Y/Z/AA/AB/AC/AD; trục deadband
  correction đóng ở ngưỡng 0,2px khổ ước lượng này. Cờ
  `STABILIZE_DEADBAND_AE` giữ trong source, mặc định **false**;
  LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/P/MULTIBASE_Z/ANCHOR_Y/
  BIGBLOCK_X/AGGMEAN_W/MART_Q/R/S/T/U/V vẫn false (kiểm trực tiếp
  sau B — chỉ BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 NGOÀI dải rep B (dưới, sát
  biên).** B main-only 17/17, 0 INVALID: static **2,0372** (neo
  2,037 ± 0,001 ✓), stab10 20,1088/15,7703/14,0322 (mean
  **16,64 — dưới dải rep B 16,69–19,46** đúng 0,05), stab9v
  16,28, bal 17,64, none 13,69. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 byte, md5
  42d07fbf09c5054e2bd685b06d8590fe (trùng tên/md5 bundle B đợt
  288/289). Tập HỢP chính parent/P4 quyết (rep B-290 16,64 ngoài
  dải phía dưới — không đủ điều kiện cộng theo tiêu chí trong-dải
  đã đăng ký; HỢP chính GIỮ 25 run/18,66, loại B-289 như cũ).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,044899 dB** ≤
  ngưỡng 0,055 (0/28 vượt); vid cửa dài max **0,053898 dB** ≤
  0,12 (0/14 vượt); dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — AE rep1 không sạch, AE rep2 + B sạch.** AE rep1 off
  16,66/stab10 7,08 (loại, off < 18); AE rep2 off 43,46/stab10
  27,75 = 0,64× SẠCH; B off 32,89/stab10 24,07 = 0,73× SẠCH.
  Vẫn KHÔNG ĐẠT 1,00×; pooled sạch script 27 run/0,61 (nhãn cũ
  261-273 trong script; 2 run sạch mới đợt này — parent/P4 quyết
  cộng vào pooled chính).
- **Gate:** DECODE marker lên 05:40:53Z (sau bench/prereg/patch
  source, trước run đầu); GO quan sát 06:16–06:18Z, gate CLEAR
  ổn định 06:18:21Z + 06:19:55Z, AE rep1 chạy trọn
  06:20:03–06:27:43Z; không marker W1/DECODE nào hiện trong các
  run AE rep2/B/tone theo kiểm của lane. Chi tiết §7 — P3/T4
  quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AE — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AE = Q + CORRECTION DEADBAND
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72, smoothed
  martingale-centered span 2W (nhánh AE tự dùng
  smoothedMartingaleCentered như U/V/T, MART_Q=false trong run
  AE), mọi cờ arm khác false. Chỉ đổi correction hiển thị theo
  từng trục: |corr| < 0,2 px khổ ước lượng (2 px @720) → 0,
  ngược lại giữ nguyên; observeCorrection ghi correction sau
  deadband nên fix-zoom theo correction áp thật. Cờ mới
  STABILIZE_DEADBAND_AE mặc định false. Khác shrinkage tuyến
  tính U (không co correction lớn), span/kernel/zoom/timing/
  estimator mọi trục đã đóng.
- Bench offline trước prereg (frame thật shaky720 128×72, GT;
  bench-290/290b/290c/290d): baseQ gap1 snap 11,63 m20140
  20,56 drift 14,7, sparse7 snap 8,42 m 9,03; **dead2 gap1 snap
  11,32 m 20,80, sparse7 snap 8,15 m 9,05** (snap tốt hơn cả hai
  chế độ, m20140 tệ hơn nhẹ — caveat trong prereg). Ứng viên
  loại: FAST/RANSAC gap1 snap 33,53, gradMag 33,04, unsharp
  19,57, med3pre 25,75, blur3pre 23,13, DoG 14,46, texWeight
  13,20, prior0/priorPrev ≥13,23, all10 15,46, all10mean 13,69,
  greenOnly 17,66, clamp/confHold = base, soft-threshold/cap/
  slew/deadband ≥4 tệ hơn. Caveat: tiền lệ shaping/estimator
  offline không chuyển thành MAE browser; deadband chỉ chạm
  correction nhỏ nên hiệu ứng kỳ vọng nhỏ.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 25 run 18,66; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27. B-verify kỳ vọng static 2,037 ± 0,001, stab10 trong
  dải 16,69–19,46. Tone ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ
  run sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ arm
   false, 5c73c1d9777ce976405575265fc3d804): thêm
   `STABILIZE_DEADBAND_AE = false`, `STABILIZE_DEADBAND_AE_PX =
   0.2`, helper thuần `stabilizeDeadbandSmoothed`.
2. `apps/web/src/preview.tsx` (md5 sau
   0160a9e207c2271772d9e61b5fa04ef0): import cờ/helper + nhánh
   AE trước MARTZOOM_T (sau S/R/U) trong khối smoothed; cờ tắt
   = hành vi cũ. Preview đổi nên vào paths đợt này.
3. `apps/web/src/lib/stabilizePreview290P1.test.ts` mới, 4
   check: cờ AE + mọi cờ arm cũ false; deadband triệt correction
   nhỏ theo trục/giữ correction lớn; tham số hỏng an toàn; cờ
   tắt estimate nguyên (3,-2).
Trong các run AE script flip `STABILIZE_DEADBAND_AE=true`
(MART_Q=false, nhánh AE tự dùng martingale); run B flip về false
cùng các cờ arm khác. Source cuối đã kiểm: mọi cờ arm false,
MODE=frame, STRIDE=2, md5 như trên.

## §3. Số đo arm AE
Bundle AE staging `index-CVIV2L8S.js` 1.863.622 byte, md5
f745c2b7ad3ca6fb60d9ff6c76f272b1 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **AE rep1 all** (06:20:03–06:27:43Z, loadavg mở đầu main
  6,51/3,38/2,34, seek 6,25/5,01/3,14): main exit 0, seek
  exit 0, merge 23 snapshot (main 15 + seek 8), compare 25
  hàng, 0 INVALID. Static OLD **2,0374**. Stab10
  15,9697/16,9714/16,0696 (mean 16,34); stab15 mean 17,83;
  stab21 mean 16,53; bal mean 15,16; none 13,59. FPS off
  16,66/stab10 7,08 (không sạch).
- **AE rep2 main-only** (06:28:44–06:32:54Z, loadavg mở đầu
  4,30/3,39/2,91): 17/17, 0 INVALID, merge 15 snapshot. Static
  OLD **2,0377**. Stab10 17,8389/18,7789/15,7522 (mean 17,46);
  stab15 mean 15,19; stab21 mean 16,14; bal mean 15,02; none
  1,85. FPS off 43,46/stab10 27,75 = 0,64× SẠCH.
- **Pooled (means-290-p1.py, exit 0):** stab10 **16,90** (sd
  1,21, khoảng 15,75–18,78, n=6), stab9v **16,58** (sd 2,21),
  bal 15,09, lệch rep 1,12. Đối chiếu tay: (49,0107 +
  52,3700)/6 = 16,90 ✓.

## §4. B-verify / tone / FPS
- B main-only (06:33:26–06:36:47Z): build exit 0, probe 17/17,
  0 INVALID, merge 15 snapshot. Static 2,0372 (ĐẠT neo);
  stab10 mean 16,64 (NGOÀI dải 16,69–19,46, phía dưới 0,05);
  stab15 mean 14,97; stab21 mean 17,22; bal mean 17,64;
  stab9v 16,28; none 13,69. FPS off 32,89/stab10 24,07 = 0,73×
  SẠCH.
- Tone a + b trên staging B (analyze/max exit 0): stereo max
  0,044899 dB ≤ 0,055; vid max 0,053898 dB ≤ 0,12; dropout
  [0,0]; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests290.sh`: test 290 4/4 PASS, hồi quy
  245–290, TOTAL-OK-LINES 312, FAIL=0 (lần đầu test 290 FAIL ở
  assert biên float 10,2−10 < 0,2 trong chính test — sửa giá
  trị biên 10,25/9,75, chạy lại PASS toàn bộ; log tests290.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AE rep1/rep2, B); COPY_DIST=0.
  exp-traj290 exit 0 cả 3 run.

## §6. Lỗi kit (tự báo)
- compare-seek AE rep2 exit 1: rep2 main-only không có snapshot
  seek (compare-seek-runAE.mjs chép từ runAD đọc slot seek) —
  không ảnh hưởng số MAE main/OLD; rep1 all compare-seek exit 0
  qua run script (log run-AE-rep1.log).
- Manifest probe không ghi deadbandAE (chỉ ghi một số cờ cũ) —
  cờ run xác minh qua log consts của run290.sh (grep verify từng
  cờ trước build, exit 1 nếu sai), không qua manifest.
- Nhãn FPS sạch trong means script còn ghi "(261-273)" (chuỗi
  cũ trong kit) — số run sạch script in 27 gồm 2 run sạch mới
  đợt này; báo riêng ở §0/§4. Nhãn arm AE trong means ban đầu
  ghi nhầm featRansac (kế hoạch bench) — đã sửa deadbandAE và
  chạy lại means trước khi viết LIMITS.

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- Bench offline + prereg + patch source 05:37–05:40Z khi gate
  CLEAR (mọi ghi gate-check `|| exit 1`); lần thử ghi kit
  run290.sh lúc ~05:41Z bị gate chặn (DECODE marker lên
  05:40:53Z ở /tmp + repo-1 + hidden_files), không ghi. GO quan
  sát 06:16–06:18Z; gate CLEAR ổn định hai lần cách ~90 s
  (06:18:21Z, 06:19:55Z) rồi mới chạy AE rep1 06:20:03Z. Không
  marker W1 nào hiện trong các run AE/B/tone theo kiểm của lane;
  mọi gate-check trong run CLEAR.
- Boot lúc đóng lane: uptime -s 05:32:39Z
  8342a40f-2f18-4727-a2e5-d5da3771fc1c. Mọi lệnh ghi đều có
  gate-check `|| exit 1` thật đứng trước.

## §8. File đổi / stage
Paths `phase9-round290-p1.txt` (NUL-delimited, 5 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview290P1.test.ts
- apps/web/src/preview.tsx
- docs/PHASE9_ROUND290_P1_LIMITS.md
- docs/PHASE9_ROUND290_P1_LIMITS.md.done
Kit đo ở hidden_files/round290-p1/ (prereg, bench, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62. Arm đã
  bác: R (kernel), S (timing), T (zoom), U (shrinkage), V (span
  thu hẹp), W (gộp block inlier-mean), X (hình học block 26×20),
  Y (anchor re-anchoring — sát nhất, +0,15), Z (đa-baseline,
  +2,78), AA (sub-pixel trên Q, +1,80), AB (đối xứng fwd/bwd,
  +0,98), AC (metric SSD, +2,99), AD (Lucas–Kanade toàn cục,
  +0,65), AE (correction deadband 0,2px, +1,28 — trục shaping
  phi tuyến đóng ở ngưỡng này). Cờ AE giữ false; không bật Q/AE
  mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-290 16,64 NGOÀI dải 16,69–19,46 (phía
  dưới 0,05) — parent/P4 quyết loại (HỢP chính GIỮ 25 run/
  18,66; B-289 đã loại).
- FPS sạch đợt này: AE rep2 0,64× + B 0,73× (2 run sạch mới);
  AE rep1 không sạch (off < 18).
