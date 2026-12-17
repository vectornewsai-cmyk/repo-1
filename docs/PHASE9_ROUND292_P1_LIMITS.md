# PHASE9_ROUND292_P1_LIMITS — P1-292 (Editing Core — H1 arm AG / B-verify / tone / FPS)

Đợt 292 mở 11:35:51Z 13/12/2026; FREEZE 13:35Z; hạn cứng
14:35Z. P1-292 (aggregate 291 §7 + §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W 16,31), span (V 17,71), shrinkage
(U 16,71), zoom/crop (T 17,00), timing (S 16,10), kernel
(R 15,68), block-geometry (X 16,73), anchor (Y 15,77),
multi-baseline (Z 18,40), sub-pixel (AA 17,42), đối xứng
estimator (AB 16,60), metric khớp block (AC 18,61), dense
optical flow LK (AD 16,27), deadband shaping (AE 16,90),
phase-correlation (AF 16,52); Q 15,62 tốt nhất cách bar 0,62;
mọi cờ mặc định false, KHÔNG bật Q; (2) B-verify (HỢP chính
26 run/18,63, loại B-283/B-287/B-289/B-290); (3) tone + FPS,
tránh cửa DECODE/W1. PREREGISTRATION viết trong kit
(round292-p1/PREREG-292.md) TRƯỚC run browser đầu tiên (sau
bench offline). Mọi ghi gate-check mọi đường marker
(gate292.sh: /tmp + repo-1 + hidden_files + find maxdepth 2)
`|| exit 1` cùng lệnh ghi, kể cả lần ghi LIMITS này. Boot đợt:
uptime -s 11:33:42Z, boot_id
33648f3b-0c5e-43fe-9449-fb08ae65fc72 (kiểm trực tiếp lúc mở +
lúc đóng lane, không đổi trong đợt theo quan sát của lane —
reboot ngay trước đợt mở, sau boot #291 của đợt 291).

## §0. Verdict (ĐÓNG ~12:56Z — P1-292, trước FREEZE)

- **Arm AG (Q + DoG high-pass representation, trục biểu diễn
  ảnh) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt
  nhất.** Pooled OLD stab10 **16,69** (16,6931; sd 2,97,
  khoảng 11,72–20,90, n=6; rep1 16,82, rep2 16,57 — lệch rep
  0,25, nhỏ) vs bar ≤15 (cách 1,69), vs Q 15,62 (**+1,07**).
  stab9v **16,79** (sd 2,14) — tệ hơn Q 15,54 (+1,25); bal
  16,44; stab15 rep 17,43/16,53; stab21 rep 16,27/16,97.
  Validity: rep1 all merge 23 snapshot (main 15 + seek 8),
  **3 INVALID ngoài stab10** (stab21-t1 tracked 7, bal-t1
  tracked 7, shaky1080/bal tracked 2; stab10 3/3 valid);
  rep2 main-only 15/15, 0 INVALID. Theo prereg pooled ≥ Q →
  **BÁC**: DoG offline tốt hơn mạnh (gap1 snap 11,63 → 9,61,
  m20140 20,56 → 16,34) không chuyển thành MAE browser —
  cùng mẫu P/W/X/Y/Z/AA/AB/AC/AD/AE/AF; caveat overfit bán
  kính r=4 đã đăng ký trước (r=3/5/6 tệ hơn base offline) là
  lời giải thích nhất quán nhất. Trục DoG high-pass đóng ở
  dạng boxblur 9×9 này. Cờ `STABILIZE_DOG_AG` giữ trong
  source, mặc định **false**; PHASE_AF/DEADBAND_AE/LK_AD/
  SSD_AC/BIDIR_AB/SUBPXQ_AA/P/MULTIBASE_Z/ANCHOR_Y/
  BIGBLOCK_X/AGGMEAN_W/MART_Q/R/S/T/U/V vẫn false (kiểm trực
  tiếp sau B — chỉ BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 NGOÀI dải rep B (trên).**
  B main-only 15/15, 0 INVALID: static **2,0374** (neo
  2,037 ± 0,001 ✓), stab10 26,1295/19,4608/14,6288 (mean
  **20,07 — ngoài dải rep B 16,69–19,46, trên trần 0,61**),
  stab9v 18,45, bal 19,85, none 20,74. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 byte, md5
  42d07fbf09c5054e2bd685b06d8590fe (trùng tên/md5 bundle B
  đợt 288/289/290/291 — code AG bị tree-shake khi cờ false).
  Tập HỢP chính parent/P4 quyết (rep B-292 20,07 ngoài dải —
  KHÔNG đủ điều kiện cộng theo tiêu chí đã đăng ký; HỢP
  chính hiện GIỮ 26 run/18,63). Máy bận lúc B (loadAvgStart
  4,43/4,13/4,16, off FPS 8,82 không sạch) — ghi rõ, không
  đo lại chọn lọc.
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,045976 dB**
  ≤ ngưỡng 0,055 (0/28 vượt); vid cửa dài max **0,039912
  dB** ≤ 0,12 (0/14 vượt); dropout thực [0,0], loop-wrap 0;
  UI 5/5 cả hai lần.
- **FPS — cả ba run không sạch.** AG rep1 off 5,13/stab10
  1,09 (loại, off < 18; loadAvgStart 10,15); AG rep2 off
  15,37/stab10 10,56 = 0,69× (loại, off < 18); B off
  8,82/stab10 7,55 = 0,86× (loại, off < 18). 0 run sạch mới
  đợt này; pooled sạch script giữ 27 run/0,61 theo nhãn cũ
  trong script (parent/P4 quyết pooled chính). Vẫn KHÔNG
  ĐẠT 1,00×.
- **Gate:** bench/prereg/patch source 11:37–11:42Z khi gate
  CLEAR; DECODE marker lên ~11:42Z (mtime 11:45Z) trước khi
  ghi test — lần ghi test bị gate chặn, không ghi; marker
  mất 12:26:10Z, gate CLEAR ổn định 12:26:28Z + 12:26:33Z,
  test/tsc rồi AG rep1 chạy trọn 12:28:05–12:42:37Z; không
  marker W1/DECODE nào hiện trong các run AG rep2/B/tone
  theo kiểm của lane. Chi tiết §7 — P3/T4 quét độc lập
  quyết cuối.

## §1. PREREGISTRATION arm AG — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AG = Q + DoG HIGH-PASS REPRESENTATION
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AG như W/X/Y/Z/AA/AB/AC/AD/AF), mọi cờ arm khác
  false. Chỉ đổi biểu diễn đầu vào estimateTranslation:
  luma thô → high-pass f − boxblur9×9(f) + 128 (bán kính 4,
  blur tách trục, biên cắt gọn), rồi block-matching SAD
  5 block/trung vị nguyên vẹn trên ảnh high-pass. Cờ mới
  STABILIZE_DOG_AG mặc định false. Khác mọi trục đã đóng:
  biểu diễn ảnh, không aggregation/metric/flow/shaping nào.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-292): baseQ gap1 snap 11,63 m20140 20,56 drift
  14,7, sparse7 snap 8,42 m 9,03; **dog9 gap1 snap 9,61
  (tốt hơn 2,02) m20140 16,34 (tốt hơn 4,22), sparse7 snap
  8,42 (=) m 8,97, gap5 tốt hơn, gap2 snap tệ hơn**.
  Ứng viên loại: gradMag 33,04/45,68, gradXY 11,63/21,21,
  luma+grad 26,11, luma+gradXY 13,23/22,07, dog5
  13,23/24,27, luma+dog9 = baseQ, laplacian 136,50,
  chroma05 16,48/27,27, chroma1 13,66/16,86, chromaOnly
  22,62, fast9 18,22/28,85, deltaMed3 30,27/34,69,
  deltaMed5 102,15; sweep bán kính r=3 13,23/23,13, r=5
  13,23/22,13, r=6 13,23/23,32, r=8 11,63/20,87; unsharp
  0,5/1 17,79/27,00, unsharp2 = baseQ gap1. Caveat: r=4 là
  điểm tốt duy nhất trong sweep — nguy cơ overfit fixture
  cao, đã đăng ký trước; tiền lệ estimator offline không
  chuyển thành MAE browser.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 26 run 18,63; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52. B-verify kỳ vọng static
  2,037 ± 0,001, stab10 trong dải 16,69–19,46. Tone ngưỡng
  0,055 dB, vid 0,12 dB. FPS chỉ run sạch off ≥ 18 vào
  pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, eb5a8de23a4929bf1ec700f8f3edcc4d): thêm
   `STABILIZE_DOG_AG = false` + `STABILIZE_DOG_AG_RADIUS =
   4`, helper thuần `stabilizeDogHighPass`, nhánh AG trước
   PHASE_AF trong wrapper estimateTranslation; cờ tắt =
   hành vi cũ. Preview.tsx KHÔNG đổi đợt này.
2. `apps/web/src/lib/stabilizePreview292P1.test.ts` mới, 4
   check: cờ AG + mọi cờ arm cũ false + radius=4;
   high-pass khung phẳng → 128, xung đơn tâm >128 lân cận
   <128; đầu vào hỏng → null; cờ tắt estimate nguyên
   (3,-2).
Trong các run AG script flip `STABILIZE_DOG_AG=true`
(MART_Q=true); run B flip về false cùng các cờ arm khác.
Source cuối đã kiểm: mọi cờ arm false, MODE=frame, STRIDE=2,
md5 như trên.

## §3. Số đo arm AG
Bundle AG staging `index-DNsfgNRM.js` 1.863.838 byte, md5
8d10184dd1a200521b56126f2662a954 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **AG rep1 all** (12:28:05–12:42:37Z, loadAvgStart main
  10,15/4,18/3,07): main exit 1 (INVALID ngoài stab10),
  seek exit 0, merge 23 snapshot (main 15 + seek 8),
  3 INVALID (stab21-t1, bal-t1, shaky1080/bal). Static OLD
  **2,0374**. Stab10 20,8991/11,7171/17,8460 (mean 16,82);
  stab15 mean 17,43; stab21 mean 16,27 (t1 INVALID); bal
  mean 17,47 (t1 INVALID); none 20,74. FPS off 5,13/stab10
  1,09 (không sạch; searchAvgMs 42,45 dưới tải rất cao).
- **AG rep2 main-only** (12:42:44–12:48:10Z, loadAvgStart
  2,03/4,61/4,33): 15/15, 0 INVALID, merge 15 snapshot.
  Static OLD **2,0377**. Stab10 16,5270/17,0099/16,1597
  (mean 16,57); stab15 mean 16,53; stab21 mean 16,97; bal
  mean 15,76; none 13,59. FPS off 15,37/stab10 10,56 =
  0,69× (không sạch, off < 18; searchAvgMs 5,27).
- **Pooled (means-292-p1.py, exit 0):** stab10 **16,69**
  (16,6931, sd 2,97, khoảng 11,72–20,90, n=6), stab9v
  **16,79** (sd 2,14), bal 16,44, lệch rep 0,25. Đối chiếu
  tay: (50,4622 + 49,6966)/6 = 16,69 ✓.

## §4. B-verify / tone / FPS
- B main-only (12:48:14–12:52:49Z, loadAvgStart
  4,43/4,13/4,16): build exit 0, probe 15/15, 0 INVALID,
  merge 15 snapshot. Static 2,0374 (ĐẠT neo); stab10 mean
  20,07 (NGOÀI dải 16,69–19,46); stab15 mean 19,88;
  stab21 mean 15,39; bal mean 19,85; stab9v 18,45; none
  20,74. FPS off 8,82/stab10 7,55 = 0,86× KHÔNG SẠCH.
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,045976 dB ≤ 0,055; vid max 0,039912 dB ≤ 0,12;
  loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests292.sh`: test 292 4/4 PASS, hồi quy
  245–292, TOTAL-OK-LINES 320, FAIL=0 (log tests292.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AG rep1/rep2, B); COPY_DIST=0.
  exp-traj292 exit 0 cả 3 run (sau khi bổ sung tmp-data —
  xem §6).

## §6. Lỗi kit (tự báo)
- exp-traj292 exit 1 trong cả 3 run: kit chép từ 291 thiếu
  tmp-data/ (gt-offsets + .trf) — bổ sung từ kit 291 sau B
  và chạy lại cả 3, exit 0; không ảnh hưởng số MAE
  main/OLD (compare-OLD exit 0 trong run).
- analyze/max tone lần đầu exit 1: thiếu
  render271-results.json trong kit tone — bổ sung từ kit
  291, chạy lại exit 0; không số đo nào lấy từ lần lỗi.
- Manifest probe không ghi dogAG (chỉ ghi một số cờ cũ) —
  cờ run xác minh qua log consts của run292.sh (grep verify
  từng cờ trước build, exit 1 nếu sai), không qua manifest.
- Nhãn FPS sạch trong means script còn ghi "(261-273)"
  (chuỗi cũ trong kit) — 0 run sạch mới đợt này nên pooled
  script không đổi (27 run/0,61).

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- Bench offline + prereg + patch source 11:37–11:42Z khi
  gate CLEAR (mọi ghi gate-check `|| exit 1`); lần ghi test
  lúc ~11:42Z bị gate chặn (DECODE marker lên ~11:42Z ở
  /tmp + repo-1 + hidden_files, mtime marker 11:45Z), không
  ghi. Marker mất 12:26:10Z; gate CLEAR ổn định hai lần
  (12:26:28Z, 12:26:33Z) rồi mới ghi test, chạy tests/tsc
  và AG rep1 12:28:05Z. Không marker W1 nào hiện trong các
  run AG/B/tone theo kiểm của lane; mọi gate-check trong
  run CLEAR.
- Boot lúc đóng lane: uptime -s 11:33:42Z
  33648f3b-0c5e-43fe-9449-fb08ae65fc72. Mọi lệnh ghi đều có
  gate-check `|| exit 1` thật đứng trước.

## §8. File đổi / stage
Paths `phase9-round292-p1.txt` (NUL-delimited, 4 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview292P1.test.ts
- docs/PHASE9_ROUND292_P1_LIMITS.md
- docs/PHASE9_ROUND292_P1_LIMITS.md.done
Kit đo ở hidden_files/round292-p1/ (prereg, bench, log,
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
  +0,90), AG (DoG high-pass 9×9, +1,07 — trục biểu diễn
  ảnh đóng ở dạng này; caveat overfit bán kính đã đăng ký
  trước là lời giải thích nhất quán). Cờ AG giữ false;
  không bật Q/AG mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-292 20,07 NGOÀI dải
  16,69–19,46 — parent/P4 quyết không cộng (HỢP chính hiện
  GIỮ 26 run/18,63; B-283/B-287/B-289/B-290 đã loại).
- FPS sạch đợt này: 0 run sạch mới (AG rep1/rep2 + B đều
  off < 18, máy bận cả đợt).
