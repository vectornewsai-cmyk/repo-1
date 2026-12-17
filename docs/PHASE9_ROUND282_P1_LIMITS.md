# PHASE9_ROUND282_P1_LIMITS — P1-282 (Editing Core — H1 arm W / B-verify / tone / FPS)

Đợt 282 mở 05:35:51Z 12/12/2026; FREEZE ~07:35:51Z; hạn cứng
08:35:51Z. P1-282 (bàn giao (q)-281): (1) H1 arm kế tiếp KHÁC trục
span-thu-hẹp (V bác pooled 17,71), shrinkage (U 16,71), zoom/crop
(T 17,00), timing (S 16,10), kernel (R 15,68); Q 15,62 tốt nhất
cách bar 0,62; mọi cờ mặc định false; (2) B-verify; (3) tone + FPS,
tránh cửa DECODE/W1. Aggregate 281 §14.1 + (q) đã đọc; §14.2-281
còn trống (chỉ tiêu đề) khi đọc đầu đợt.
PREREGISTRATION viết trong kit (round282-p1/PREREG-282.md) TRƯỚC
run đầu tiên (gate CLEAR 05:39:30Z, sau bench offline). Mọi ghi qua
`{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; }
|| exit 1` + gate282.sh thật trong cùng lệnh; gate-check ngay
trước lần ghi LIMITS này (bài học F-280-P2-1).
Boot: uptime -s 05:30:43Z, boot_id
7b13ed33-1a54-44d1-8d40-53171bbbfcc9, không đổi suốt đợt (kiểm lại
06:44:40Z; brief parent khả năng #275/reboot #94, #274 chết — đánh
số do T01/T2 xác minh). Không reboot giữa đợt.

## §0. Verdict (ĐÓNG ~06:45Z — P1-282, trước FREEZE)

- **Arm W (Q + inlier-mean aggregation, trục gộp block estimator)
  — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.**
  Pooled OLD stab10 **16,31** (sd 1,08, khoảng 15,24–17,69, n=6;
  rep1 16,38, rep2 16,23 — lệch rep 0,15) vs bar ≤15 (cách 1,31),
  vs Q 15,62 (**+0,69**), vs R 15,68 (+0,63), vs U 16,71 (−0,40),
  vs V 17,71 (−1,40). stab9v **15,78** (sd 2,44) — tệ hơn Q 15,54
  (+0,24); bal 14,52; stab15 rep 15,34/15,34; stab21 rep
  17,42/13,96. Validity **0 INVALID / 38 snapshot** (rep1 main+seek
  23, rep2 main 15). Theo prereg pooled ≥ Q → **BÁC**: gộp block
  bằng trung bình inlier không hơn trung vị trên browser dù bench
  offline −14% lỗi/cặp — cùng mẫu P-275 (estimator offline không
  chuyển thành MAE browser). Cờ `STABILIZE_AGGMEAN_W` giữ trong
  source, mặc định **false**; MART_Q/MARTGAUSS_R/MARTDELAY_S/
  MARTZOOM_T/MARTSHRINK_U/MARTSPAN_V/SUBPX_P vẫn false (kiểm trực
  tiếp sau B).
- **B-verify — ĐẠT neo + TRONG dải.** B main-only 17/17: static
  **2,0369** (neo 2,037 ± 0,001 ✓), stab10
  18,5795/15,5530/21,1733 (mean **18,44 — trong dải rep B
  16,69–19,46**), stab9v 18,99, bal 16,70, none 13,5879. Bundle
  staging B `index-DXaPSjKo.js` 1.863.178 byte, md5
  d756f41b60a599b2ae99c1e1791aceb3 — khác bundle B đợt 281
  (DtJ4oPfW) vì source thêm cờ/helper W (cờ false nhưng helper được
  tham chiếu nên không bị loại). Pooled B theo means script gồm
  rep 282; tập HỢP P4/parent quyết.
- **Tone — ĐẠT (2 lần a/b trên staging B DXaPSjKo, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,047 dB** ≤ ngưỡng
  0,055; vid cửa dài max **0,031 dB** ≤ 0,12; dropout thực [0,0];
  UI 5/5 cả hai lần.
- **FPS — W rep1 + rep2 sạch, B không sạch.** W rep1 off
  32,00/stab10 18,55 = **0,58× SẠCH**; W rep2 off 30,35/stab10
  23,21 = **0,76× SẠCH**; B off 15,98/stab10 9,20 = 0,58× thô
  (off < 18, loại khỏi pooled sạch). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** DECODE mở giữa seek W rep1 (marker
  hidden_files/DECODE-MEASURING mtime 05:42:32Z; probe từ chối ghi
  noisy720__d05.rgb 05:43:10.548Z, exit 2) — run script **DỪNG
  NGAY, không merge/compare/hậu xử lý** trong cửa. Lane chỉ đọc
  marker chờ GO; GO quan sát 06:22:39Z, seek chạy lại trọn sau GO
  và merge với main scratch có sẵn. Không thấy W1 marker lần nào.
  Chi tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm W — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm W = Q + INLIER-MEAN AGGREGATION
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72, MART_Q=true
  trong run W, mọi cờ arm khác false.
- Chỉ đổi cách gộp 5 vector block trong estimateTranslation:
  trung bình các block inlier (|dx−mdx|≤1 và |dy−mdy|≤1, đúng cổng
  agree/confidence hiện tại; không inlier → giữ trung vị) thay vì
  trung vị từng trục. Confidence/agree, texture gate, grid, shift,
  block, smoothing, zoom không đổi. preview.tsx không đổi.
- Bench offline trước prereg (bench-282-est, 149 cặp gap 1–7 frame
  thật shaky720 vs GT): base-median5 meanEuclid 0,374 px (max
  0,71); inlierMean5 **0,320** (max 0,57, −14%); mean5 0,320;
  sadw5 0,322; median10-full 0,353; inlierMean10 0,319;
  small10x9-inlier 0,281 (đổi cả block size — loại, confound);
  subpx+inlier5 0,114 và phase-correlation 0,116 (trục P đã bác
  trên K — loại). Caveat ghi trước: chain drift gap-1 snap
  inlierMean5 16,0 px720 tệ hơn median5 14,7; P-275 −68% offline
  không chuyển thành MAE browser; bench frame dày/GT hoàn hảo.
- Ứng viên khác đã bench và LOẠI trước: bilateral past (snapMean
  5,03–9,49 vs Q 4,43), anchor-0/long50 (4,78–12,82), huber-past
  (4,91–5,20), cascade (7,76), future mean-reversion (snap 4,09
  nhưng mean 4,41 tệ hơn Q 3,97), local-linear (7,28), interp
  cubic/step/nearest (không hơn linear), per-axis span x8/y10
  (snap 3,89/mean 3,93 — trục span-thu-hẹp, cấm theo brief),
  adaptive span (trục span), alpha>1 (trục biên độ).

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54, INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP 20 run 18,83; K 16,69; O 16,57; Q 15,62 (stab9v
  15,54); R 15,68; S 16,10; T 17,00; U 16,71; V 17,71.
- B-verify kỳ vọng static 2,037 ± 0,001, stab10 trong dải
  16,69–19,46. Tone ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ run
  sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 trước
   14a0cc02fc95a42570da2debb29f8611 → sau, cờ W false,
   c92e6281bb410ba832f41d34c1a247b4): thêm
   `STABILIZE_AGGMEAN_W = false`, helper thuần
   `stabilizeInlierMean(dxs, dys, mdx, mdy)`, và nhánh gộp trong
   estimateTranslation (cờ tắt = trung vị như cũ; confidence/agree
   giữ nguyên).
2. `apps/web/src/lib/stabilizePreview282P1.test.ts` mới, 5 check:
   cờ W/Q/R/S/T/U/V + SUBPX_P false; inlier mean loại block lệch;
   mịn hơn trung vị nguyên; đầu vào rỗng/không inlier giữ trung
   vị; khung phẳng → (0,0) confidence 0.
3. preview.tsx KHÔNG đổi (md5 e6ebd44bc287449f743b692c61adc632,
   trùng cuối đợt 281 — nhánh Q có sẵn).
Trong các run W script flip `STABILIZE_MART_Q=true` +
`STABILIZE_AGGMEAN_W=true`; run B flip về false cùng các cờ arm
khác. Source cuối đã kiểm: mọi cờ MART_*/AGGMEAN_W false,
MODE=frame, md5 như trên.

## §3. Số đo arm W
Bundle W staging `index-BYHTEXo0.js` 1.863.166 byte, md5
97ac8c5acf296c3f91907d4c0cd7c7d8 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **W rep1 main** (gate CLEAR 05:40:07Z, loadavg mở đầu
  4,87/3,43/1,58): 17/17 pass. Static OLD **2,0371**. Stab10
  15,2423/16,4293/17,4795 (mean 16,38); stab15 mean 15,34;
  stab21 mean 17,42; bal mean 14,19; none 13,5879. FPS off
  32,00/stab10 18,55 = 0,58× SẠCH. Seek bị DECODE chặn giữa chừng
  (xem §7), chạy lại sau GO: seek 9/9, merge 23 snapshot (main 15
  + seek 8), cases 26/26, 0 INVALID.
- **W rep2 main-only** (06:30:04–06:36:23Z, loadavg mở đầu
  1,72/4,09/3,35): 17/17 pass, merge 15 snapshot. Static OLD
  **2,0371**. Stab10 17,6861/15,7286/15,2831 (mean 16,23);
  stab15 mean 15,34; stab21 mean 13,96; bal mean 14,86. FPS off
  30,35/stab10 23,21 = **0,76× SẠCH**.
- **Pooled (means-282-p1.py, exit 0):** stab10 **16,31**
  (sd 1,08, khoảng 15,24–17,69, n=6), stab9v **15,78**
  (sd 2,44), bal 14,52, lệch rep 0,15. Đối chiếu tay:
  (49,1511 + 48,6978)/6 = 16,31 ✓.

## §4. B-verify / tone / FPS
- B main-only (06:36:23–06:40:40Z, loadavg mở đầu 7,23/5,33/3,98):
  build exit 0, 17/17 pass, merge 15 snapshot. Static 2,0369;
  stab10 mean 18,44; stab15 mean 20,65; stab21 mean 17,88; bal
  mean 16,70; stab9v 18,99; none 13,5879. FPS off 15,98/stab10
  9,20 = 0,58× thô (không sạch).
- Tone a + b trên staging B (analyze exit 0): stereo max
  0,047 dB ≤ 0,055; vid max 0,031 dB ≤ 0,12; dropout [0,0];
  UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests282.sh`: lần 1 FAIL=1 duy nhất test 282
  check 2 (số học của test sai: kỳ vọng 1,25, đúng là 5/3 — inlier
  loại cả block (0,1); sửa test, không sửa code); chạy lại FAIL=0,
  TOTAL-OK-LINES 271, test 282 5/5 PASS.
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (W rep1/rep2, B); COPY_DIST=0.

## §6. Lỗi kit (tự báo)
- `run-heavy282.sh` copy từ kit 281 còn trỏ `watch-flag281.sh`
  (không tồn tại) nên watcher cờ không chạy ở phase main W rep1;
  sửa thành watch-flag282.sh lúc 05:42:26Z (gate CLEAR, trước seek
  — seek có watcher). Watcher chỉ ghi log cờ; probe tự gate-check
  khi ghi nên không file nào lọt cửa DECODE (probe từ chối ghi
  05:43:10Z, exit 2).
- `run-W-rep1.log` hiện là log seek chạy lại (ghi đè log main) nên
  means đọc FPS W rep1 = None/loại khỏi tỉ lệ sạch; FPS thật (off
  32,00, sạch, 0,58×) nằm trong `run-W-rep1-decode-blocked.log`.
  Không sửa log để giả lập; pooled FPS sạch theo means thiếu rep
  này — parent/P4 cộng tay nếu muốn.
- means-282 lần đầu KeyError 'W' (per_arm chưa thêm W); sửa kit,
  chạy lại exit 0. Không ảnh hưởng số đo.

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- 05:42:32Z: DECODE marker xuất hiện (mtime
  hidden_files/DECODE-MEASURING) giữa seek W rep1; 05:43:10.548Z
  probe từ chối ghi noisy720__d05.rgb, exit 2; run dừng ngay,
  không merge/compare/hậu xử lý trong cửa. Log bị chặn giữ nguyên,
  copy thành run-W-rep1-decode-blocked.log sau GO.
- Trong lúc chờ GO lane chỉ đọc marker (poll 15 s), không ghi
  file. Marker biến mất quan sát 06:22:39Z; gate CLEAR 06:22:47Z;
  seek W rep1 chạy lại trọn, merge với main scratch có sẵn.
- Không thấy W1 marker trong mọi lần kiểm của lane. Mọi lệnh ghi
  đều có gate-check `|| exit 1` thật đứng trước. Boot không đổi
  suốt đợt (05:30:43Z, 7b13ed33…).

## §8. File đổi / stage
Paths `phase9-round282-p1.txt` (NUL-delimited, 4 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview282P1.test.ts
- docs/PHASE9_ROUND282_P1_LIMITS.md
- docs/PHASE9_ROUND282_P1_LIMITS.md.done
Kit đo ở hidden_files/round282-p1/ (prereg, bench, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62. Arm đã
  bác: R (kernel), S (timing), T (zoom), U (shrinkage), V (span
  thu hẹp), W (gộp block inlier-mean). Cờ W giữ false; không bật Q
  mặc định — parent/P4 quyết.
- Pooled B tập HỢP: parent/P4 quyết có cộng rep B-282 (stab10
  18,44) hay không.
- FPS sạch đợt này: W rep1 0,58×, W rep2 0,76× — vẫn dưới 1,00×
  (means script thiếu W rep1 do log ghi đè, xem §6).
