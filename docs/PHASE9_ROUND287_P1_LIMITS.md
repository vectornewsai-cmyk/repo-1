# PHASE9_ROUND287_P1_LIMITS — P1-287 (Editing Core — H1 arm AB / B-verify / tone / FPS)

Đợt 287 mở 20:35:51Z 12/12/2026; FREEZE 22:35Z; hạn cứng
23:35Z. P1-287 (aggregate 286 §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W 16,31), span (V 17,71), shrinkage
(U 16,71), zoom/crop (T 17,00), timing (S 16,10), kernel
(R 15,68), block-geometry (X 16,73), anchor (Y 15,77),
multi-baseline (Z 18,40), sub-pixel (AA 17,42); Q 15,62 tốt nhất
cách bar 0,62; mọi cờ mặc định false, KHÔNG bật Q; (2) B-verify;
(3) tone + FPS, tránh cửa DECODE/W1. PREREGISTRATION viết trong
kit (round287-p1/PREREG-287.md) TRƯỚC run browser đầu tiên (sau
bench offline). Mọi ghi gate-check
`{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
cùng lệnh ghi, kể cả lần ghi LIMITS này. Boot đầu đợt:
uptime -s 20:35:07Z, boot_id
63cc1f8f-d52a-4889-b51f-37b4a5075ba1; reboot giữa đợt
21:29:25Z boot_id 2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938 (xem §7).

## §0. Verdict (ĐÓNG ~21:43Z — P1-287, trước FREEZE)

- **Arm AB (Q + forward-backward symmetric, trục đối xứng
  estimator) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm
  tốt nhất.** Pooled OLD stab10 **16,60** (sd 1,32, khoảng
  14,53–18,02, n=6; rep1 17,05, rep2 16,15 — lệch rep 0,90)
  vs bar ≤15 (cách 1,60), vs Q 15,62 (**+0,98**), vs AA 17,42
  (−0,82). stab9v **16,92** (sd 1,87) — tệ hơn Q 15,54
  (+1,38); bal 16,12; stab15 rep 17,39/17,29; stab21 rep
  17,16/16,50. Validity: rep1 main 16/17 (bal-t1 INVALID
  tracked=7 <8 sau 3 attempt — snapshot bal tiền lệ) + seek
  9/9, merge 23 snapshot, compare 25 hàng, **0 INVALID chính
  stab**; rep2 main-only 17/17, merge 15 snapshot. Theo prereg
  pooled ≥ Q → **BÁC**: bidir offline cải thiện gap1 (snap
  11,63 → 9,35) không chuyển thành MAE browser — cùng mẫu
  P/W/X/Y/Z/AA; trục đối xứng estimator đóng. Cờ
  `STABILIZE_BIDIR_AB` giữ trong source, mặc định **false**;
  SUBPXQ_AA/SUBPX_P/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/
  MART_Q/R/S/T/U/V vẫn false (kiểm trực tiếp sau B — chỉ
  BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 DƯỚI dải rep B.**
  B main-only 17/17: static **2,0377** (neo 2,037 ± 0,001 ✓),
  stab10 14,2709/18,7092/15,9315 (mean **16,30 — dưới dải rep
  B 16,69–19,46**), stab9v 16,60, bal 17,74, none 13,69.
  Loadavg mở đầu B 0,95/2,01/1,14. Bundle staging B
  `index-DkcwVePQ.js` 1.863.593 byte, md5
  fded71f6d2d237f8bc63c6b11e3d5720. Tập HỢP chính parent/P4
  quyết (rep B-287 16,30 ngoài dải dưới — điều kiện cộng theo
  tiêu chí §14.2-286 (j) không thỏa như B-286; HỢP chính giữ
  24 run/18,73 nếu không cộng).
- **Tone — ĐẠT (2 lần a/b trên staging B DkcwVePQ, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,046539 dB** ≤
  ngưỡng 0,055; vid cửa dài max **0,040328 dB** ≤ 0,12;
  dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — 2 run AB SẠCH, B không sạch.** AB rep1 off
  20,97/stab10 8,10 = 0,39× SẠCH; AB rep2 off 19,28/stab10
  9,76 = 0,51× SẠCH; B off 12,04/stab10 7,04 = 0,58× thô
  (off < 18, loại). Vẫn KHÔNG ĐẠT 1,00×; pooled sạch script
  22 run/0,61 (means in nhãn cũ 261-273; 2 run AB sạch mới
  đợt này — parent/P4 quyết cộng vào pooled chính).
- **Gate:** DECODE mở giữa build AB rep1 hai lần (gate chặn
  sau build, không probe/copy dist trong cửa); GO ổn định
  quan sát 21:17:31Z, AB rep1 chạy lại TRỌN (all) sau GO.
  Reboot 21:29:25Z cắt AB rep2 lần đầu giữa chừng — chạy lại
  trọn main-only sau reboot (log lần cắt giữ riêng). Không
  thấy W1 marker lần nào. Chi tiết §7 — P3/T4 quét độc lập
  quyết cuối.

## §1. PREREGISTRATION arm AB — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AB = Q + FORWARD-BACKWARD SYMMETRIC
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  MART_Q=true trong run AB, mọi cờ arm khác false. Chỉ đổi
  estimateTranslation: delta = (est(prev→curr) −
  est(curr→prev))/2, mỗi chiều cùng block 20×18/bán kính
  ±12/trung vị nguyên như Q; chiều ngược confidence <0,5
  hoặc null → giữ chiều xuôi nguyên vẹn. Khác sub-pixel
  AA/P (không nội suy parabola), khác multi-baseline Z (cùng
  một cặp frame đảo chiều, không baseline thời gian dài),
  khác aggregation W (trung vị mỗi chiều giữ nguyên). Cờ mới
  STABILIZE_BIDIR_AB mặc định false.
- Bench offline trước prereg (frame thật shaky720 128×72, GT;
  bench-287-new): baseQ gap1 snap 11,63 m20140 20,56 drift
  14,7; **bidirInt gap1 snap 9,35 m20140 18,41 drift 11,6**;
  gap5 snap 9,78 vs 11,71; sparse7 snap 8,42 = base; NHƯNG
  gap2 snap 22,33 tệ hơn base 18,44, gap3 21,04 ≈ 21,68.
  Ứng viên loại: oddParity 17,08, centerW 15,63, greenCh
  17,66, rgbSad 12,60, trim10 20,47, census 26,69,
  trend05/10/025 13,81/16,24/12,68. Caveat ghi trước: chi
  phí search gấp đôi; tiền lệ estimator offline không chuyển
  thành MAE browser; gap2 offline tệ hơn là rủi ro thật.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 24 run 18,73; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42. B-verify kỳ vọng
  static 2,037 ± 0,001, stab10 trong dải 16,69–19,46. Tone
  ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ run sạch off ≥ 18
  vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, b01630595c84be45fcc3d2a2e626e05d): thêm
   `STABILIZE_BIDIR_AB = false`, helper thuần
   `stabilizeBidirAverage`, wrapper estimateTranslation
   (thân cũ đổi tên estimateTranslationOnce; cờ tắt = hành
   vi cũ y hệt, cờ bật = trung bình đối xứng hai chiều,
   confidence = min hai chiều). `preview.tsx` KHÔNG đổi
   (md5 412344edcc43a690b4cb2f24641816d4 như đợt 286) nên
   không vào paths đợt này.
2. `apps/web/src/lib/stabilizePreview287P1.test.ts` mới,
   5 check: cờ AB/AA/P/Z/Y/X/W/Q/R/S/T/U/V false; bidir
   average (fwd−bwd)/2 + nửa nguyên; hỏng → giữ fwd; cờ tắt
   estimate nguyên (3,-2); dịch 0 → (0,0).
Trong các run AB script flip `STABILIZE_MART_Q=true` +
`STABILIZE_BIDIR_AB=true`; run B flip về false cùng các cờ
arm khác. Source cuối đã kiểm: mọi cờ arm false, MODE=frame,
STRIDE=2, md5 như trên.

## §3. Số đo arm AB
Bundle AB staging `index-Bu2NSnhx.js` 1.863.724 byte, md5
0b9561b0e84bb7983754e3a60141e480 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **AB rep1 bị DECODE chặn sau build 2 lần** (xem §7); chạy
  trọn sau GO 21:17:34Z (loadavg mở đầu main 3,70/1,93/1,85):
  main 16/17 (bal-t1 INVALID tracked=7), seek 9/9, merge 23
  snapshot (main 15 + seek 8), compare 25 hàng, 0 INVALID
  chính stab. Static OLD **2,0368**. Stab10
  15,8794/17,2473/18,0196 (mean 17,05); stab15 mean 17,39;
  stab21 mean 17,16; bal mean 17,73 (2 snapshot hợp lệ);
  none 13,6863. FPS off 20,97/stab10 8,10 = 0,39× SẠCH.
- **AB rep2 main-only** (lần đầu bị reboot cắt 21:29:25Z,
  chạy lại trọn 21:30:21–21:34:21Z, loadavg mở đầu
  5,65/1,83/0,65): 17/17 pass, merge 15 snapshot. Static OLD
  **2,0374**. Stab10 16,1770/17,7410/14,5312 (mean 16,15);
  stab15 mean 17,29; stab21 mean 16,50; bal mean 15,05;
  none 2,0748. FPS off 19,28/stab10 9,76 = 0,51× SẠCH.
- **Pooled (means-287-p1.py, exit 0):** stab10 **16,60**
  (sd 1,32, khoảng 14,53–18,02, n=6), stab9v **16,92**
  (sd 1,87), bal 16,12, lệch rep 0,90. Đối chiếu tay:
  (51,1463 + 48,4492)/6 = 16,60 ✓.

## §4. B-verify / tone / FPS
- B main-only (21:34:36–21:39:57Z, loadavg mở đầu
  0,95/2,01/1,14): build exit 0, probe 17/17 pass, merge 15
  snapshot. Static 2,0377 (ĐẠT neo); stab10 mean 16,30
  (DƯỚI dải 16,69–19,46); stab15 mean 17,58; stab21 mean
  15,93; bal mean 17,74; stab9v 16,60; none 13,6863.
  FPS off 12,04/stab10 7,04 = 0,58× thô (không sạch).
- Tone a + b trên staging B (analyze/max exit 0): stereo max
  0,046539 dB ≤ 0,055; vid max 0,040328 dB ≤ 0,12; dropout
  [0,0]; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests287.sh`: test 287 5/5 PASS, hồi quy
  245–287, FAIL=0, TOTAL-OK-LINES 298 (lần chạy đầu test 246
  fail tỉ lệ tốc độ 1,79× < 2× dưới tải, đúng các check còn
  lại; chạy lại PASS toàn bộ).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AB rep1/rep2, B); COPY_DIST=0.
  exp-traj287 exit 0 cả 3 run.

## §6. Lỗi kit (tự báo)
- `run-heavy287.sh` lần đầu trỏ `watch-flag286.sh` không tồn
  tại (sed copy kit sót) — watcher không chạy trong AB rep1;
  probe/run vẫn gate-check marker trước ghi như cũ, không
  ghi lọt cửa quan sát được. Đã sửa trước AB rep2.
- Nhãn FPS sạch trong means script còn ghi "(261-273)"
  (chuỗi cũ trong kit) — số run sạch script in 22 gồm 2 run
  AB sạch đợt này; báo riêng ở §0/§4.

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- AB rep1 lần 1 (20:40:59Z) + lần 2 (20:44:34Z): DECODE
  marker lên giữa build, gate chặn sau build — không probe,
  không copy dist, không merge/compare trong cửa. Chỉ đọc
  marker chờ GO; GO ổn định (clear 4×15 s liên tiếp) quan
  sát 21:17:31Z; AB rep1 chạy lại trọn 21:17:34Z.
- Reboot giữa đợt: boot đầu 20:35:07Z
  63cc1f8f-d52a-4889-b51f-37b4a5075ba1 → boot mới
  21:29:25Z 2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938, cắt AB
  rep2 lần đầu (log giữ run-AB-rep2-reboot-interrupted.log);
  rep2 chạy lại trọn sau reboot. AB rep1 đo trọn trên boot
  đầu, rep2 + B đo trọn trên boot mới.
- Không thấy W1 marker trong mọi lần kiểm của lane. Mọi lệnh
  ghi đều có gate-check `|| exit 1` thật đứng trước.

## §8. File đổi / stage
Paths `phase9-round287-p1.txt` (NUL-delimited, 4 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview287P1.test.ts
- docs/PHASE9_ROUND287_P1_LIMITS.md
- docs/PHASE9_ROUND287_P1_LIMITS.md.done
Kit đo ở hidden_files/round287-p1/ (prereg, bench, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62. Arm
  đã bác: R (kernel), S (timing), T (zoom), U (shrinkage),
  V (span thu hẹp), W (gộp block inlier-mean), X (hình học
  block 26×20), Y (anchor re-anchoring — sát nhất, +0,15),
  Z (đa-baseline, +2,78), AA (sub-pixel trên Q, +1,80),
  AB (đối xứng fwd/bwd, +0,98 — trục đối xứng estimator
  đóng). Cờ AB giữ false; không bật Q/AB mặc định —
  parent/P4 quyết.
- Pooled B tập HỢP: rep B-287 16,30 DƯỚI dải 16,69–19,46 —
  parent/P4 quyết (không đủ điều kiện cộng như B-286; HỢP
  chính 24 run/18,73 giữ nguyên nếu không cộng).
- FPS sạch đợt này: AB rep1 0,39× + rep2 0,51× (2 run sạch
  mới); B không sạch.
