# PHASE9_ROUND283_P1_LIMITS — P1-283 (Editing Core — H1 arm X / B-verify / tone / FPS)

Đợt 283 mở 08:35:51Z 12/12/2026; FREEZE ~10:35:51Z; hạn cứng
11:35:51Z. P1-283 (aggregate 282 §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W bác pooled 16,31), span (V 17,71),
shrinkage (U 16,71), zoom/crop (T 17,00), timing (S 16,10),
kernel (R 15,68); Q 15,62 tốt nhất cách bar 0,62; mọi cờ mặc
định false; (2) B-verify; (3) tone + FPS, tránh cửa DECODE/W1.
PREREGISTRATION viết trong kit (round283-p1/PREREG-283.md) TRƯỚC
run browser đầu tiên (sau bench offline). Mọi ghi qua
`{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; }
|| exit 1` + gate283.sh thật trong cùng lệnh; gate-check ngay
trước lần ghi LIMITS này (bài học F-280-P2-1).
Boot: đầu đợt uptime -s 08:34:59Z, boot_id
fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8; kiểm cuối đợt boot ĐÃ ĐỔI
09:01:13Z, boot_id 0fdc00b1-e4ce-4088-a870-7e18e816632d (reboot
trong lúc lane chờ DECODE GO, không giữa run nào — mọi run X/B
chạy sau GO trên boot mới; đánh số boot/reboot do T01/T2 xác minh).

## §0. Verdict (ĐÓNG ~09:49Z — P1-283, trước FREEZE)

- **Arm X (Q + block 26×20, trục hình học block estimator) —
  BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.**
  Pooled OLD stab10 **16,73** (sd 2,77, khoảng 13,27–20,10,
  n=6; rep1 16,00, rep2 17,46 — lệch rep 1,45) vs bar ≤15
  (cách 1,73), vs Q 15,62 (**+1,11**), vs W 16,31 (+0,42), vs
  U 16,71 (+0,02). stab9v **16,28** (sd 2,78) — tệ hơn Q 15,54
  (+0,74); bal 15,82; stab15 rep 15,90/15,36; stab21 rep
  19,87/13,12. Validity **1 INVALID** (shaky1080/bal seek rep1,
  tracked 7 < 8 sau 3 lần phát lại; main rep1 17/17, seek 9/9,
  rep2 main 17/17; merge rep1 23 snapshot cases 26/26, rep2
  main-only 15 snapshot). Theo prereg pooled ≥ Q → **BÁC**:
  block lớn hơn không chuyển cải thiện offline (meanEuclid
  −9%, chain drift 14,7 → 6,5) thành MAE browser — cùng mẫu
  P-275/W-282. Cờ `STABILIZE_BIGBLOCK_X` giữ trong source, mặc
  định **false**; MART_Q/MARTGAUSS_R/MARTDELAY_S/MARTZOOM_T/
  MARTSHRINK_U/MARTSPAN_V/AGGMEAN_W/SUBPX_P vẫn false (kiểm
  trực tiếp sau B).
- **B-verify — ĐẠT neo static, stab10 NGOÀI dải trên.** B
  main-only 17/17: static **2,0373** (neo 2,037 ± 0,001 ✓),
  stab10 20,6319/22,1674/17,2644 (mean **20,02 — trên dải rep
  B 16,69–19,46**), stab9v 19,50, bal 20,98, none 13,5879.
  Loadavg mở đầu B 7,84/5,50/3,83 (cao). Bundle staging B
  `index-DXaPSjKo.js` 1.863.178 byte, md5
  d756f41b60a599b2ae99c1e1791aceb3 — TRÙNG bundle B đợt 282
  (cờ X false nên nhánh/helper bị loại khi bundle). Pooled B
  theo means script gồm rep 283; tập HỢP P4/parent quyết
  (rep B-283 20,02 ngoài dải — parent/P4 cân nhắc khi cộng).
- **Tone — ĐẠT (2 lần a/b trên staging B DXaPSjKo, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,045 dB** ≤
  ngưỡng 0,055; vid cửa dài max **0,032 dB** ≤ 0,12; dropout
  thực [0,0]; UI 5/5 cả hai lần.
- **FPS — X rep1 sạch, X rep2 + B không sạch.** X rep1 off
  20,24/stab10 10,74 = **0,53× SẠCH**; X rep2 off 15,99/stab10
  8,09 = 0,51× thô (off < 18, loại khỏi pooled sạch); B off
  12,49/stab10 7,68 = 0,61× thô (loại). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** DECODE mở giữa main X rep1 lần đầu (probe từ chối
  ghi shaky720__stab15-t1.rgb 08:44:02.224Z, exit 2) — run
  script **DỪNG NGAY, không merge/compare/hậu xử lý** trong
  cửa. Lane chỉ đọc marker chờ GO; GO quan sát 09:28:20Z, X
  rep1 chạy lại TRỌN (all) sau GO. Không thấy W1 marker lần
  nào. Chi tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm X — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm X = Q + BLOCK 26×20
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  MART_Q=true trong run X, mọi cờ arm khác false. Chỉ đổi kích
  thước block trong stabilizeEstimateBlock: 20×18 → 26×20 tại
  128×72 (tỉ lệ theo khổ). Hệ quả hình học khai rõ: lưới bàn
  cờ 5 → 4 block; cách gộp giữ nguyên trung vị từng trục
  (AGGMEAN_W=false). SAD, bán kính ±12, texture gate,
  confidence/agree, smoothing martingale span 2W, zoom không
  đổi. preview.tsx không đổi.
- Bench offline trước prereg (frame thật shaky720 128×72, GT):
  bench-283-est loại SSD/trunc/sqrt/zero-mean/blur/gradient/
  highpass/prior/bán kính 6–10 (meanEuclid không hơn base
  hoặc chain drift tệ hơn); bench-283c lưới 23 kích thước
  block (gap1, 149 cặp): base 20×18 meanEuclid 0,352, chain
  drift mean 14,7 px720, Q-residual snapMean 11,63, msMed
  1,80; **26×20 meanEuclid 0,319, chain 6,5, snapMean 5,43,
  mean20–140 10,67, msMed 1,50**; vùng 24–26×20–22 tốt nhất
  quán. Caveat ghi trước: chọn từ lưới 23 ứng viên trên cùng
  fixture (nguy cơ overfit), tiền lệ P-275/W-282, bench gap1
  frame dày vs tick browser thưa.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP 21 run 18,81; K 16,69; O 16,57; Q 15,62 (stab9v
  15,54); R 15,68; S 16,10; T 17,00; U 16,71; V 17,71;
  W 16,31. B-verify kỳ vọng static 2,037 ± 0,001, stab10
  trong dải 16,69–19,46. Tone ngưỡng 0,055 dB, vid 0,12 dB.
  FPS chỉ run sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 trước
   c92e6281bb410ba832f41d34c1a247b4 → sau, mọi cờ false,
   6f9c54012891e69945824b217f4ef176): thêm
   `STABILIZE_BIGBLOCK_X = false`, hằng 26/20, helper thuần
   `stabilizeBigBlockXSize(estW, estH)`, và nhánh trong
   stabilizeEstimateBlock (cờ tắt = 20×18 như cũ).
2. `apps/web/src/lib/stabilizePreview283P1.test.ts` mới,
   6 check: cờ X/W/Q/R/S/T/U/V + SUBPX_P false; kích thước
   26×20 + tỉ lệ + khổ hỏng; cờ tắt giữ 20×18; block 26×20
   4 block khôi phục dịch (2,−1) confidence 1; base 5 block;
   khung phẳng → (0,0) confidence 0.
3. preview.tsx KHÔNG đổi (md5 e6ebd44bc287449f743b692c61adc632,
   trùng cuối đợt 282 — nhánh Q + stabilizeEstimateBlock có
   sẵn).
Trong các run X script flip `STABILIZE_MART_Q=true` +
`STABILIZE_BIGBLOCK_X=true`; run B flip về false cùng các cờ
arm khác. Source cuối đã kiểm: mọi cờ MART_*/AGGMEAN_W/
BIGBLOCK_X false, MODE=frame, md5 như trên.

## §3. Số đo arm X
Bundle X staging `index-BwHWC22e.js` 1.863.121 byte, md5
0964e5ebd7a1c7605c4108bdf265ddab (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **X rep1 lần đầu bị DECODE chặn** giữa main (08:44:02Z, xem
  §7); chạy lại trọn sau GO 09:28:25Z (loadavg mở đầu
  1,70/2,09/1,74): main 17/17, seek 9/9, merge 23 snapshot
  (main 15 + seek 8), cases 26/26, 1 INVALID shaky1080/bal
  (tracked 7). Static OLD **2,0371**. Stab10
  15,4397/14,3116/18,2546 (mean 16,00); stab15 mean 15,90;
  stab21 mean 19,87; bal mean 16,97; none 2,0748. FPS off
  20,24/stab10 10,74 = **0,53× SẠCH**.
- **X rep2 main-only** (09:36:50–09:42:27Z, loadavg mở đầu
  5,56/5,29/3,40): 17/17 pass, merge 15 snapshot. Static OLD
  **2,0369**. Stab10 20,0967/19,0020/13,2681 (mean 17,46);
  stab15 mean 15,36; stab21 mean 13,12; bal mean 14,67. FPS
  off 15,99/stab10 8,09 = 0,51× thô (không sạch).
- **Pooled (means-283-p1.py, exit 0):** stab10 **16,73**
  (sd 2,77, khoảng 13,27–20,10, n=6), stab9v **16,28**
  (sd 2,78), bal 15,82, lệch rep 1,45. Đối chiếu tay:
  (48,0059 + 52,3668)/6 = 16,73 ✓.

## §4. B-verify / tone / FPS
- B main-only (09:42:32–09:46:31Z, loadavg mở đầu
  7,84/5,50/3,83): build exit 0, 17/17 pass, merge 15
  snapshot. Static 2,0373; stab10 mean 20,02 (ngoài dải
  trên); stab15 mean 18,37; stab21 mean 20,09; bal mean
  20,98; stab9v 19,50; none 13,5879. FPS off 12,49/stab10
  7,68 = 0,61× thô (không sạch).
- Tone a + b trên staging B (analyze exit 0): stereo max
  0,045 dB ≤ 0,055; vid max 0,032 dB ≤ 0,12; dropout [0,0];
  UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests283.sh`: FAIL=0, TOTAL-OK-LINES 277,
  test 283 6/6 PASS (hồi quy 245–283).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (X rep1/rep2, B); COPY_DIST=0.

## §6. Lỗi kit (tự báo)
- `compare-283-p1-seek-runX.mjs` copy từ kit W còn trỏ
  `headed-parity-runW/` nên compare-seek rep1 exit 1
  (ENOENT); sửa thành runX, chạy lại exit 0 (file kết quả
  trong script vẫn tên `compare-283-p1-seek-runW-results.json`
  — chỉ tên file kit, số đo đọc đúng runX). Không ảnh hưởng
  pooled OLD.
- `means-283-p1.py` lần đầu KeyError 'X' (per_arm chưa thêm
  X — cùng mẫu lỗi kit 282); sửa kit, chạy lại exit 0.
- `tone/analyze283.py` thiếu `render271-results.json` trong
  kit mới (analyze exit 1 lần đầu); copy từ kit 282, chạy
  lại exit 0.
- Nhãn FPS sạch trong means script còn ghi "(261-273)" (chuỗi
  cũ trong kit) — số run sạch script in 17; FPS sạch đợt này
  báo riêng ở §0/§4 (X rep1 0,53×), parent/P4 cộng pooled.

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- 08:44:02.224Z: probe main X rep1 từ chối ghi
  shaky720__stab15-t1.rgb vì marker
  hidden_files/DECODE-MEASURING hiện, exit 2; run dừng ngay,
  không merge/compare/hậu xử lý trong cửa. Log bị chặn giữ
  nguyên, copy thành run-X-rep1-decode-blocked.log sau GO.
- Trong lúc chờ GO lane chỉ đọc marker (poll 15 s), không ghi
  file. Marker còn hiện 08:54:06Z, 09:02:08Z (mtime 08:47Z),
  09:11:11Z, 09:20:15Z (mtime 09:02Z); biến mất quan sát
  09:28:20Z; gate CLEAR 09:28:25Z; X rep1 chạy lại trọn.
- Không thấy W1 marker trong mọi lần kiểm của lane. Mọi lệnh
  ghi đều có gate-check `|| exit 1` thật đứng trước. Boot đổi
  08:34:59Z → 09:01:13Z trong lúc chờ GO (reboot giữa đợt,
  không giữa run).

## §8. File đổi / stage
Paths `phase9-round283-p1.txt` (NUL-delimited, 4 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview283P1.test.ts
- docs/PHASE9_ROUND283_P1_LIMITS.md
- docs/PHASE9_ROUND283_P1_LIMITS.md.done
Kit đo ở hidden_files/round283-p1/ (prereg, bench, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62. Arm
  đã bác: R (kernel), S (timing), T (zoom), U (shrinkage),
  V (span thu hẹp), W (gộp block inlier-mean), X (hình học
  block 26×20). Cờ X giữ false; không bật Q mặc định —
  parent/P4 quyết.
- Pooled B tập HỢP: parent/P4 quyết có cộng rep B-283
  (stab10 20,02, ngoài dải trên, load cao) hay không.
- FPS sạch đợt này: X rep1 0,53× — vẫn dưới 1,00×.
