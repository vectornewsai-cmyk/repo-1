# PHASE9_ROUND289_P1_LIMITS — P1-289 (Editing Core — H1 arm AD / B-verify / tone / FPS)

Đợt 289 mở 02:35:51Z 13/12/2026; FREEZE 04:35Z; hạn cứng
05:35Z. P1-289 (aggregate 288 §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W 16,31), span (V 17,71), shrinkage
(U 16,71), zoom/crop (T 17,00), timing (S 16,10), kernel
(R 15,68), block-geometry (X 16,73), anchor (Y 15,77),
multi-baseline (Z 18,40), sub-pixel (AA 17,42), đối xứng
estimator (AB 16,60), metric khớp block (AC 18,61); Q 15,62
tốt nhất cách bar 0,62; mọi cờ mặc định false, KHÔNG bật Q;
(2) B-verify; (3) tone + FPS, tránh cửa DECODE/W1.
PREREGISTRATION viết trong kit (round289-p1/PREREG-289.md)
TRƯỚC run browser đầu tiên (sau bench offline). Mọi ghi
gate-check
`{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
cùng lệnh ghi, kể cả lần ghi LIMITS này. Boot đầu đợt:
uptime -s 02:34:52Z, boot_id
7af61380-9d95-448a-a6ae-2663c1148d9c; **reboot giữa đợt
03:25:31Z**, boot_id mới f2190a67-2e7b-4a26-a46e-33a72198d70c
(kiểm trực tiếp lúc đóng lane — xem §7).

## §0. Verdict (ĐÓNG ~04:18Z — P1-289, trước FREEZE)

- **Arm AD (Q + Lucas–Kanade pyramidal, trục estimator dense
  optical flow) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là
  arm tốt nhất.** Pooled OLD stab10 **16,27** (sd 1,93, khoảng
  14,37–19,67, n=6; rep1 16,81, rep2 15,73 — lệch rep 1,08)
  vs bar ≤15 (cách 1,27), vs Q 15,62 (**+0,65**), vs AB 16,60
  (−0,33 — tốt hơn AB/AC nhưng chưa qua Q). stab9v **16,85**
  (sd 2,61) — tệ hơn Q 15,54 (+1,31); bal 16,82; stab15 rep
  16,19/17,94; stab21 rep 15,76/18,64. Validity: rep1
  main+seek merge 23 snapshot, compare 25 hàng, 1 INVALID
  shaky720/bal-t1 (tracked=6 <8, slot phụ — tiền lệ bal
  INVALID), **0 INVALID chính stab**; rep2 main-only 17/17,
  merge 15 snapshot, 0 INVALID. Theo prereg pooled ≥ Q →
  **BÁC**: LK offline cải thiện mạnh mọi gap (snap gap1
  11,63 → 4,57, sparse7 8,42 → 5,77) không chuyển đủ thành
  MAE browser — cùng mẫu P/W/X/Y/Z/AA/AB/AC, dù AD là arm
  estimator sát Q nhất từ AA; trục dense optical flow đóng
  ở dạng LK toàn cục này. Cờ `STABILIZE_LK_AD` giữ trong
  source, mặc định **false**; SSD_AC/BIDIR_AB/SUBPXQ_AA/
  SUBPX_P/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q/
  R/S/T/U/V vẫn false (kiểm trực tiếp sau B — chỉ
  BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 NGOÀI dải rep B (trên).**
  B main-only 17/17, 0 INVALID: static **2,0377** (neo
  2,037 ± 0,001 ✓), stab10 25,1698/20,1953/19,2007 (mean
  **21,52 — trên dải rep B 16,69–19,46**), stab9v 19,59,
  bal 18,31, none 20,74. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 byte, md5
  42d07fbf09c5054e2bd685b06d8590fe (trùng tên/md5 bundle B
  đợt 288). Tập HỢP chính parent/P4 quyết (rep B-289 21,52
  ngoài dải — không đủ điều kiện cộng theo tiêu chí
  §14.2-286 (j); HỢP chính 25 run/18,66 trước đợt).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,045376 dB** ≤
  ngưỡng 0,055 (0/28 vượt); vid cửa dài max **0,029979 dB**
  ≤ 0,12 (0/14 vượt); dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — AD rep1 không sạch, AD rep2 + B sạch.** AD rep1
  off 7,80/stab10 5,39 (loại); AD rep2 off 28,82/stab10
  21,21 = 0,74× SẠCH; B off 34,21/stab10 20,75 = 0,61×
  SẠCH. Vẫn KHÔNG ĐẠT 1,00×; pooled sạch script 25 run/0,61
  (nhãn cũ 261-273 trong script; 2 run sạch mới đợt này —
  parent/P4 quyết cộng vào pooled chính).
- **Gate/reboot:** DECODE marker lên 02:42Z trước run đầu;
  reboot 03:25:31Z giữa cửa DECODE; GO ổn định quan sát
  03:47:45Z nhưng W1 mở ngay sau, gate chặn run; GO lại
  03:51:36Z, AD rep1 chạy trọn 03:51:38–04:03:24Z. Chi
  tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AD — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AD = Q + LUCAS–KANADE PYRAMIDAL
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  MART_Q=true trong run AD, mọi cờ arm khác false. Chỉ đổi
  estimateTranslation: block-matching SAD 5 block/trung vị
  nguyên → Lucas–Kanade toàn cục 3 tầng (128×72→64×36→
  32×18, downsample box 2×2), mỗi tầng ≤10 vòng Gauss–Newton
  warp curr bilinear về prev, gradient prev, margin
  12/scale, damping 1e-3, dừng bước <0,01px; delta float
  kẹp ±maxShift. Texture <1,0 → (0,0) confidence 0 như cũ;
  confidence=1 khi LK hội tụ (không đồng thuận block — ghi
  rõ), meanBestSad = mean |currWarp−prev| vùng giữa; LK
  lỗi → fallback block-matching. Cờ mới STABILIZE_LK_AD
  mặc định false. Khác sub-pixel AA/metric AC/aggregation/
  block-geometry (không còn block/argmin rời rạc).
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-289-c): baseQ gap1 snap 11,63 m20140 20,56
  drift 14,7; **lkPyr gap1 snap 4,57 m20140 4,67 drift 6,3;
  sparse7 snap 5,77 m 5,08; gap2 4,25/3,91; gap3 4,09/3,98;
  gap5 4,48/3,66**. Ứng viên loại (bench-289-new/b/c):
  census 20,47, gamma 18,96, despike/emaDelta/med3raw/
  kalman/trimMart ≈ base hoặc tệ sparse, velFuture gap1 tệ,
  zeroMean ≈ base, zncc 13,23, pyramid block-matching =
  base đúng từng số, ouFuture sparse7 tệ, phaseCorr gap2/3/5
  tệ, rgbSad gap1 12,60. Caveat: tiền lệ estimator offline
  không chuyển thành MAE browser; LK nhạy vật chuyển động
  cục bộ/texture lặp.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 25 run 18,66; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61.
  B-verify kỳ vọng static 2,037 ± 0,001, stab10 trong dải
  16,69–19,46. Tone ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ
  run sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, a32b4238017c5cbef86dd9b517124653): thêm
   `STABILIZE_LK_AD = false`, helper thuần
   `stabilizeLkDownsample` + `stabilizeLkTranslation`,
   estimateTranslation dùng LK khi cờ bật (tắt = hành vi
   cũ). `preview.tsx` KHÔNG đổi (md5
   412344edcc43a690b4cb2f24641816d4 như đợt 288) nên không
   vào paths đợt này.
2. `apps/web/src/lib/stabilizePreview289P1.test.ts` mới,
   5 check: cờ AD/AC/AB/AA/P/Z/Y/X/W/Q/R/S/T/U/V false;
   downsample box; LK khôi phục (3,-2) texture trơn trong
   0,35px; dịch 0 → ≈0 + hỏng → null; cờ tắt estimate
   nguyên (3,-2).
Trong các run AD script flip `STABILIZE_MART_Q=true` +
`STABILIZE_LK_AD=true`; run B flip về false cùng các cờ arm
khác. Source cuối đã kiểm: mọi cờ arm false, MODE=frame,
STRIDE=2, md5 như trên.

## §3. Số đo arm AD
Bundle AD staging `index-Q8iCGoPI.js` 1.865.352 byte, md5
2e076f7e320495870f8f085a2a337aa6 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **AD rep1 all** (03:51:38–04:03:24Z, loadavg mở đầu main
  0,50/1,59/1,54, seek 7,93/2,94/1,97): main exit 1 (1
  INVALID bal-t1 tracked=6), seek exit 0, merge 23 snapshot
  (main 15 + seek 8), compare 25 hàng, 0 INVALID chính
  stab. Static OLD **2,0368**. Stab10
  14,6647/19,6736/16,0958 (mean 16,81); stab15 mean 16,19;
  stab21 mean 15,76; bal mean 17,72; none 1,95. FPS off
  7,80/stab10 5,39 (không sạch).
- **AD rep2 main-only** (loadavg mở đầu 5,02/4,29/3,56):
  17/17, 0 INVALID, merge 15 snapshot. Static OLD
  **2,0376**. Stab10 15,8200/14,3692/17,0126 (mean 15,73);
  stab15 mean 17,94; stab21 mean 18,64; bal mean 16,23;
  none 2,0748. FPS off 28,82/stab10 21,21 = 0,74× SẠCH.
- **Pooled (means-289-p1.py, exit 0):** stab10 **16,27**
  (sd 1,93, khoảng 14,37–19,67, n=6), stab9v **16,85**
  (sd 2,61), bal 16,82, lệch rep 1,08. Đối chiếu tay:
  (50,4341 + 47,2018)/6 = 16,27 ✓.

## §4. B-verify / tone / FPS
- B main-only (xong 04:13:51Z): build exit 0, probe 17/17,
  0 INVALID, merge 15 snapshot. Static 2,0377 (ĐẠT neo);
  stab10 mean 21,52 (NGOÀI dải 16,69–19,46, phía trên);
  stab15 mean 20,05; stab21 mean 17,21; bal mean 18,31;
  stab9v 19,59; none 20,7446. FPS off 34,21/stab10 20,75 =
  0,61× SẠCH.
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,045376 dB ≤ 0,055; vid max 0,029979 dB ≤ 0,12;
  dropout [0,0]; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests289.sh`: test 289 5/5 PASS, hồi quy
  245–289, TOTAL-OK-LINES 305; test 246 FAIL lần đầu chỉ ở
  assert tỉ lệ tăng tốc timing 1,60× < 2× (load cao), chạy
  lại riêng PASS 10/10 (log test246-rerun.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AD rep1/rep2, B); COPY_DIST=0.
  exp-traj289 exit 0 rep2/B (rep1 lỗi kit §6).

## §6. Lỗi kit (tự báo)
- exp-traj289 rep1 exit 1: kit đổi tên 288→289 làm đường
  tmp-data GT trỏ vào round289-p1 (không có); đã symlink
  tmp-data → round275-p1/tmp-data sau rep1, rep2/B exit 0.
  Số MAE compare/compare-OLD không ảnh hưởng.
- Manifest probe không ghi lkAD (chỉ ghi một số cờ cũ) —
  cờ run xác minh qua log consts của run289.sh (grep verify
  từng cờ trước build, exit 1 nếu sai), không qua manifest.
- Nhãn FPS sạch trong means script còn ghi "(261-273)"
  (chuỗi cũ trong kit) — số run sạch script in 25 gồm 2 run
  sạch mới đợt này; báo riêng ở §0/§4.

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- DECODE marker /tmp lên trước 02:42:15Z (lần thử run đầu
  bị gate chặn, không ghi); marker repo-1 + hidden_files
  ghi 02:45Z. **Reboot 03:25:31Z** (boot 7af61380 →
  f2190a67) giữa cửa DECODE; /tmp marker tái tạo 03:31Z.
  GO ổn định quan sát 03:47:45Z, nhưng W1 marker hiện ngay
  (run thử 03:47:47Z bị gate chặn, không ghi); GO lại
  03:51:36Z; AD rep1 chạy trọn từ 03:51:38Z, mọi gate-check
  trong run CLEAR. Không marker nào hiện trong các run
  AD rep2/B/tone sau đó theo kiểm của lane.
- Boot lúc đóng lane: uptime -s 03:25:31Z
  f2190a67-2e7b-4a26-a46e-33a72198d70c. Mọi lệnh ghi đều có
  gate-check `|| exit 1` thật đứng trước.

## §8. File đổi / stage
Paths `phase9-round289-p1.txt` (NUL-delimited, 4 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview289P1.test.ts
- docs/PHASE9_ROUND289_P1_LIMITS.md
- docs/PHASE9_ROUND289_P1_LIMITS.md.done
Kit đo ở hidden_files/round289-p1/ (prereg, bench, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62. Arm
  đã bác: R (kernel), S (timing), T (zoom), U (shrinkage),
  V (span thu hẹp), W (gộp block inlier-mean), X (hình học
  block 26×20), Y (anchor re-anchoring — sát nhất, +0,15),
  Z (đa-baseline, +2,78), AA (sub-pixel trên Q, +1,80),
  AB (đối xứng fwd/bwd, +0,98), AC (metric SSD, +2,99),
  AD (Lucas–Kanade toàn cục, +0,65 — trục dense optical
  flow đóng ở dạng này). Cờ AD giữ false; không bật Q/AD
  mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-289 21,52 NGOÀI dải 16,69–19,46
  (phía trên) — parent/P4 quyết loại (HỢP chính 25 run/
  18,66 trước đợt).
- FPS sạch đợt này: AD rep2 0,74× + B 0,61× (2 run sạch
  mới); AD rep1 không sạch (off < 18).
