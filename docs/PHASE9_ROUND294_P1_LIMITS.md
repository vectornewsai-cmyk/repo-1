# PHASE9_ROUND294_P1_LIMITS — P1-294 (Editing Core — H1 arm AI / B-verify / tone / FPS)

Đợt 294 mở 17:35:51Z 13/12/2026 (00:35:51 +07 14/12); FREEZE
19:35Z; hạn cứng 20:35Z. P1-294 (aggregate 293 §14.2 (a),(q)):
(1) H1 arm kế tiếp KHÁC trục aggregation (W 16,31), span (V
17,71), shrinkage (U 16,71), zoom/crop (T 17,00), timing
(S 16,10), kernel (R 15,68), block-geometry (X 16,73), anchor
(Y 15,77), multi-baseline (Z 18,40), sub-pixel (AA 17,42),
đối xứng estimator (AB 16,60), metric khớp block (AC 18,61),
dense optical flow LK (AD 16,27), deadband shaping (AE
16,90), phase-correlation (AF 16,52), biểu-diễn-DoG (AG
16,69), similarity-ECC (AH 16,43); Q 15,62 tốt nhất cách bar
0,62; mọi cờ mặc định false, KHÔNG bật Q; (2) B-verify (HỢP
chính 27 run/18,61, loại B-283/B-287/B-289/B-290/B-292);
(3) tone + FPS, tránh cửa DECODE/W1; tự khai process redirect
stdout. PREREGISTRATION viết trong kit (round294-p1/
PREREG-294.md) TRƯỚC run browser đầu tiên (sau bench offline,
sau DECODE GO). Mọi ghi gate-check mọi đường marker
(gate294.sh: 20 đường DECODE/W1 × ACTIVE/MEASURING gồm
round294-t4 + find maxdepth 2) `|| exit 1` cùng lệnh ghi, kể
cả lần ghi LIMITS này; run nặng chỉ sau DECODE GO. Boot đầu
đợt: uptime -s 17:35:05Z, boot_id
d67b0731-22cb-4518-9e6b-0ed344bd6fcf; reboot giữa cửa DECODE
18:00:21Z sang boot 2f5e76e4-e24c-4dfe-9fa9-439bab7fa5c9
(kiểm trực tiếp; mọi run đo trên boot mới).

## §0. Verdict (ĐÓNG ~18:46Z — P1-294, trước FREEZE)

- **Arm AI (Q + Harris sparse feature tracking, trục điểm đặc
  trưng thưa) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là
  arm tốt nhất.** Pooled OLD stab10 **17,70** (sd 1,59,
  khoảng 15,18–19,82, n=6; rep1 17,90, rep2 17,51 — lệch rep
  0,39) vs bar ≤15 (cách 2,70), vs Q 15,62 (**+2,08**).
  stab9v **16,93** (sd 1,96) — tệ hơn Q 15,54 (+1,39); bal
  14,85; stab15 rep 16,88/15,99; stab21 rep 16,74/16,57.
  Validity: rep1 all merge 23 snapshot (main 15 + seek 8),
  **3 INVALID ngoài stab10** (stab15-t1 tracked 7/6/5,
  bal-t1 6/6/7, seek shaky1080/bal 5/5/6; stab10 3/3 valid);
  rep2 main-only 15/15, 0 INVALID. Theo prereg pooled ≥ Q →
  **BÁC**: Harris offline tốt hơn base mọi gap (gap1 m20140
  20,56 → 14,41) không chuyển thành MAE browser — đúng
  caveat tiền lệ AD/AH đã đăng ký trước; trục điểm đặc trưng
  thưa đóng ở dạng Harris top-40/patch 9×9 này. Cờ
  `STABILIZE_HARRIS_AI` giữ trong source, mặc định **false**;
  ECC_AH/DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/
  SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q
  vẫn false (kiểm trực tiếp sau B — chỉ BLUR_HALF_RES=true
  như cũ).
- **B-verify — ĐẠT neo static; stab10 NGOÀI dải rep B.**
  B main-only 15/15, 0 INVALID: static **2,0373** (neo
  2,037 ± 0,001 ✓), stab10 24,0467/20,8319/17,7109 (mean
  **20,86 — NGOÀI dải rep B 16,69–19,46, KHÔNG đủ điều kiện
  cộng theo tiêu chí đã đăng ký; HỢP chính giữ 27
  run/18,61, parent/P4 quyết cuối**), stab9v 18,44, bal
  17,02, none 1,85. Bundle staging B `index-Dv4FYc5Y.js`
  1.863.604 byte, md5 42d07fbf09c5054e2bd685b06d8590fe
  (trùng tên/md5 bundle B đợt 288–293 — code AI bị
  tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,045549 dB**
  ≤ ngưỡng 0,055 (0/28 vượt); vid cửa dài max **0,053442
  dB** ≤ 0,12 (0/14 vượt); loop-wrap 0; UI 5/5 cả hai lần.
- **FPS — 1 run sạch mới, tỉ lệ 0,56×.** AI rep1 off
  8,83/stab10 4,17 (loại, off < 18); AI rep2 off
  10,21/stab10 6,31 (loại); B off 20,45/stab10 11,46 =
  0,56× (SẠCH). Pooled sạch script 30 run/0,60 (nhãn script
  còn ghi "(261-273)" — chuỗi cũ trong kit; parent/P4 quyết
  pooled chính). Vẫn KHÔNG ĐẠT 1,00×. Search Harris
  84,22/45,54 ms/lần (rep1/rep2) vs block B 6,20 ms/lần —
  chi phí là một phần lý do FPS AI thấp.
- **Gate:** bench offline + chép kit 17:37–17:42Z khi gate
  CLEAR; DECODE marker lên ~17:42Z (kiểm BLOCKED 17:42:27Z),
  lane dừng mọi ghi, poll read-only; reboot 18:00:21Z giữa
  cửa; gate CLEAR ổn định 18:21:04Z + kiểm lại 18:21:20/
  18:21:25Z rồi mới prereg/patch/test và AI rep1 chạy trọn
  sau GO; không marker W1/DECODE nào hiện trong các run AI
  rep2/B/tone theo kiểm của lane. Chi tiết §7 — P3/T4 quét
  độc lập quyết cuối.

## §1. PREREGISTRATION arm AI — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AI = Q + HARRIS SPARSE FEATURE TRACKING
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AI như W/X/Y/Z/AA/AB/AC/AD/AF/AG/AH), mọi cờ arm khác
  false. Chỉ đổi estimateTranslation: block-matching SAD
  trung vị 5 block cố định → điểm Harris (structure tensor
  3×3, k=0,04, NMS 5×5, top-40, khoảng cách ≥6px, margin
  16) trên prev, mỗi điểm patch 9×9 SAD tìm ±12 trên curr,
  gộp trung bình inlier quanh trung vị (±1px). Cờ mới
  STABILIZE_HARRIS_AI mặc định false. Khác mọi trục đã đóng:
  tập điểm thưa theo nội dung ảnh, không aggregation trên
  block cố định/metric/flow dày/shaping nào.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-294/294b): baseQ gap1 snap 11,63 m20140 20,56
  drift 14,7, sparse7 8,42/9,03; **harris40mean gap1
  9,51/14,41 drift 12,0, sparse7 8,32/8,13, gap2
  16,69/16,31, gap3 13,56/18,44, gap5 8,37/12,52 — tốt hơn
  base mọi gap**. Biến thể: h30mean gap1 9,12/13,65 nhưng
  sparse7 tệ hơn; h50/h60 ≈ h40; inl2 = inl1; inl0 (trung vị
  thuần) 8,87/19,34 gap2 27,28 tệ; dist4/dist8 không tốt
  hơn tổng thể; marg13 loại (patch+search vượt biên, số
  bench không hợp lệ). Ứng viên loại: harris20/80, patch3/5,
  ratio-test 20,96/29,54, chromaMed3 16,24/23,95, chromaG
  17,66/30,98, sgCausal11/21 tệ, tvMart5/20 tệ,
  outGate15/25 thảm họa (125,53/34,74), outGate40 = base,
  quadMed 14,05/22,52. Caveat: tiền lệ AD/AH offline tốt
  nhưng browser bác — nguy cơ chính, đã đăng ký trước.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 27 run 18,61; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52; AG 16,69; AH 16,43.
  B-verify kỳ vọng static 2,037 ± 0,001, stab10 trong dải
  16,69–19,46. Tone ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ
  run sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, da6fb99ada3c526d2047c6c14e0f47e3): thêm
   `STABILIZE_HARRIS_AI = false`, helper thuần
   `stabilizeHarrisTranslation`, nhánh AI trước ECC_AH
   trong wrapper estimateTranslation (texture < 1,0 → (0,0)
   confidence 0; Harris null/<4 điểm → fallback block cũ);
   cờ tắt = hành vi cũ. Preview.tsx KHÔNG đổi đợt này.
2. `apps/web/src/lib/stabilizePreview294P1.test.ts` mới, 4
   check: cờ AI + mọi cờ arm cũ false; Harris khôi phục
   dịch (3,−2) xấp xỉ pointsUsed ≥ 4; không dịch → ~0,
   phẳng/hỏng → null; cờ tắt estimate nguyên (3,−2).
Trong các run AI script flip `STABILIZE_HARRIS_AI=true`
(MART_Q=true); run B flip về false cùng các cờ arm khác.
Source cuối đã kiểm: mọi cờ arm false, MODE=frame, STRIDE=2,
md5 như trên.

## §3. Số đo arm AI
Bundle AI staging `index-hvrQs6GC.js` 1.865.022 byte, md5
a7796c7d7e40e3299bc4b9d636aa0699 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **AI rep1 all** (chạy sau GO 18:21Z, xong 18:34:53Z):
  main exit 1 (INVALID ngoài stab10), seek exit 0, merge 23
  snapshot (main 15 + seek 8), 3 INVALID (stab15-t1 tracked
  7/6/5, bal-t1 6/6/7, shaky1080/bal 5/5/6). Static OLD
  **2,0368**. Stab10 17,4531/17,3201/18,9182 (mean 17,90);
  stab15 mean 16,88 (t1 INVALID, n=2); stab21 mean 16,74;
  bal mean 16,58 (t1 INVALID, n=2); none 16,81. FPS off
  8,83/stab10 4,17 (không sạch).
- **AI rep2 main-only** (xong 18:39:42Z): 15/15, 0 INVALID,
  merge 15 snapshot. Static OLD **2,0375**. Stab10
  17,5183/19,8239/15,1785 (mean 17,51); stab15 mean 15,99;
  stab21 mean 16,57; bal mean 13,69; none 1,95. FPS off
  10,21/stab10 6,31 (không sạch).
- **Pooled (means-294-p1.py, exit 0):** stab10 **17,70**
  (sd 1,59, khoảng 15,18–19,82, n=6), stab9v **16,93**
  (sd 1,96), bal 14,85, lệch rep 0,39. Đối chiếu tay:
  (53,6914 + 52,5207)/6 = 17,70 ✓.

## §4. B-verify / tone / FPS
- B main-only (xong 18:43:32Z): build exit 0, probe 15/15,
  0 INVALID, merge 15 snapshot. Static 2,0373 (ĐẠT neo);
  stab10 mean 20,86 (**NGOÀI dải 16,69–19,46 — không cộng
  HỢP**); stab15 mean 17,36; stab21 mean 17,12; bal mean
  17,02; stab9v 18,44; none 1,85. FPS off 20,45/stab10
  11,46 = 0,56× SẠCH.
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,045549 dB ≤ 0,055; vid max 0,053442 dB ≤ 0,12;
  loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests294.sh`: lần 1 test 294 4/4 PASS
  nhưng test 246 FAIL timing (tăng tốc 1,46× < 2× dưới tải
  song song), TOTAL-OK-LINES 325; chạy lại lần 2 exit 0,
  hồi quy 245–294, TOTAL-OK-LINES 328, FAIL=0 (log
  tests294.log — bản lần 2).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AI rep1/rep2, B); COPY_DIST=0.
  merge/compare/exp-traj/compare-OLD/compare-seek exit 0
  cả 3 run.

## §6. Lỗi kit (tự báo)
- means script nhãn FPS sạch còn ghi "(261-273)" (chuỗi cũ
  trong kit) — pooled script 30 run/0,60 gồm 1 run sạch mới
  đợt này (B 0,56×).
- Manifest probe không ghi harrisAI (chỉ ghi một số cờ cũ) —
  cờ run xác minh qua log consts của run294.sh (grep verify
  từng cờ trước build, exit 1 nếu sai), không qua manifest.
- bench marg13 đọc ngoài biên (patch+search > margin) — số
  đó bị loại khỏi lựa chọn, ghi rõ trong prereg; arm chạy
  margin 16 hợp lệ.
- test 246 FAIL timing lần 1, PASS lần 2 — flaky dưới tải,
  không sửa test.

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Bench offline + chép kit 17:37–17:42Z khi gate CLEAR
  (mọi ghi gate-check `|| exit 1` cùng lệnh); DECODE marker
  lên ~17:42Z (kiểm BLOCKED 17:42:27Z cả 3 đường
  repo-1/hidden_files//tmp DECODE-MEASURING), lane dừng mọi
  ghi, poll read-only tới GO: gate CLEAR 18:21:04Z, kiểm
  lại ổn định 18:21:20Z + 18:21:25Z rồi mới prereg/patch/
  test và AI rep1. Reboot 18:00:21Z giữa cửa DECODE (boot
  d67b0731 → 2f5e76e4); marker vẫn hiện sau reboot, lane
  không ghi gì trong cửa. Không marker W1 nào hiện trong
  các run AI/B/tone theo kiểm của lane; mọi gate-check
  trong run CLEAR.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution (đã bỏ khỏi run294.sh) và không
  pipeline tee trong run-tests294.sh. Mọi redirect đều
  foreground và kết thúc trước lần kiểm gate tiếp theo:
  bench-294 (17:38:04–17:40:09Z, >bench-294-out.txt
  2>bench-294-err.txt), bench-294b (17:40:27–17:41:14Z),
  tests (18:21:56–18:22:18Z và 18:45:40–18:45:55Z), tsc
  (18:22:24–18:24:00Z), run AI rep1 (18:24:16–18:34:53Z,
  >run-AI-rep1.log; bên trong build/merge/compare/exp-traj/
  compare-OLD/compare-seek redirect foreground từng bước +
  watcher watch-flag294 chạy nền trong run-heavy294, bị
  kill+wait sau mỗi probe — watcher chỉ ghi khi marker
  hiện, log probe không có FLAG-HIEN), AI rep2
  (18:34:58–18:39:42Z), B (18:39:45–18:43:32Z), means
  (18:43:36Z), tone pan a (18:43:52–18:44:38Z), pan b
  (18:44:43–18:45:34Z), analyze/max (18:45:36Z). Khi
  DECODE marker lên ~17:42Z, KHÔNG process redirect nào của
  lane còn sống (bench-294b đã kết thúc 17:41:14Z; lệnh
  ghi prereg 17:42:27Z bị gate chặn trước khi ghi). Poll
  chờ GO là vòng sleep+gate read-only, không redirect file.
- Boot lúc đóng lane: uptime -s 18:00:21Z
  2f5e76e4-e24c-4dfe-9fa9-439bab7fa5c9.

## §8. File đổi / stage
Paths `phase9-round294-p1.txt` (NUL-delimited, 4 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview294P1.test.ts
- docs/PHASE9_ROUND294_P1_LIMITS.md
- docs/PHASE9_ROUND294_P1_LIMITS.md.done
Kit đo ở hidden_files/round294-p1/ (prereg, bench, log,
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
  64×36, +0,81), AI (Harris sparse top-40/patch 9×9, +2,08
  — trục điểm đặc trưng thưa đóng ở dạng này; caveat tiền
  lệ AD/AH đã đăng ký trước là lời giải thích nhất quán,
  kèm chi phí search 45–84 ms/lần). Cờ AI giữ false; không
  bật Q/AI mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-294 20,86 NGOÀI dải 16,69–19,46
  — KHÔNG đủ điều kiện cộng theo tiêu chí đã đăng ký, HỢP
  chính giữ 27 run/18,61, parent/P4 quyết (B-283/B-287/
  B-289/B-290/B-292 đã loại trước; B-294 ứng viên loại mới).
- FPS sạch đợt này: 1 run sạch mới (B 0,56×; AI rep1/rep2
  off 8,83/10,21 loại).
