# PHASE9_ROUND286_P1_LIMITS — P1-286 (Editing Core — H1 arm AA / B-verify / tone / FPS)

Đợt 286 mở 17:35:51Z 12/12/2026; FREEZE 19:35Z; hạn cứng
20:35Z. P1-286 (aggregate 285 §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W 16,31), span (V 17,71), shrinkage
(U 16,71), zoom/crop (T 17,00), timing (S 16,10), kernel
(R 15,68), block-geometry (X 16,73), anchor (Y 15,77),
multi-baseline (Z 18,40); Q 15,62 tốt nhất cách bar 0,62; mọi
cờ mặc định false, KHÔNG bật Q; (2) B-verify; (3) tone + FPS,
tránh cửa DECODE/W1. PREREGISTRATION viết trong kit
(round286-p1/PREREG-286.md) TRƯỚC run browser đầu tiên (sau
bench offline). Mọi ghi qua gate286.sh thật `|| exit 1` trong
cùng lệnh ghi, kể cả lần ghi LIMITS này. Boot đầu đợt:
uptime -s 17:33:51Z, boot_id
192c7eb0-a3a7-4c87-9c7a-da60deec0860 (boot mới sau đợt 285 —
đánh số do T01/T2 xác minh); không reboot trong lane.

## §0. Verdict (ĐÓNG ~18:40Z — P1-286, trước FREEZE)

- **Arm AA (Q + sub-pixel parabolic trên nền Q, trục độ phân
  giải delta) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm
  tốt nhất.** Pooled OLD stab10 **17,42** (sd 3,24, khoảng
  12,22–21,01, n=6; rep1 20,02, rep2 14,82 — lệch rep 5,20)
  vs bar ≤15 (cách 2,42), vs Q 15,62 (**+1,80**), vs P-275
  17,94 (−0,52). stab9v **16,99** (sd 2,49) — tệ hơn Q 15,54
  (+1,45); bal 15,52; stab15 rep 16,34/16,24; stab21 rep
  15,49/19,01. Validity: rep1 main 17/17 + seek 9/9, merge 23
  snapshot, compare 25 hàng, **0 INVALID chính** (shaky1080/bal
  tracked 6 INVALID như tiền lệ); rep2 main-only 17/17, merge
  15 snapshot. Theo prereg pooled ≥ Q → **BÁC**: subpx offline
  cải thiện mọi gap (gap1 snap 11,63 → 6,70) không chuyển
  thành MAE browser trên cả nền Q — cùng mẫu P-275 (nền K) /
  W-282/X-283/Y-284/Z-285; trục sub-pixel đóng cả hai nền.
  Cờ `STABILIZE_SUBPXQ_AA` giữ trong source, mặc định
  **false**; SUBPX_P/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/
  AGGMEAN_W/MART_Q/R/S/T/U/V vẫn false (kiểm trực tiếp sau B).
- **B-verify — ĐẠT neo static + stab10 TRONG dải (sát trần).**
  B main-only 17/17: static **2,0368** (neo 2,037 ± 0,001 ✓),
  stab10 23,5210/19,5857/15,1727 (mean **19,43 — trong dải rep
  B 16,69–19,46, sát trần**), stab9v 16,95, bal 17,58, none
  1,9528. Loadavg mở đầu B 2,94/3,14/3,15. Bundle staging B
  `index-CsOB1g06.js` 1.863.532 byte, md5
  fc256ef8651699688ef9de1cf6105008 — TRÙNG bundle B đợt 285
  (nhánh AA bị loại khi cờ false). Tập HỢP chính parent/P4
  quyết (rep B-286 19,43 trong dải — đủ điều kiện cộng theo
  tiêu chí §14.2-285 (j): HỢP 23 run/18,70 → 24 run nếu cộng).
- **Tone — ĐẠT (2 lần a/b trên staging B CsOB1g06, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,045481 dB** ≤
  ngưỡng 0,055; vid cửa dài max **0,030604 dB** ≤ 0,12;
  dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — không run sạch nào đợt này.** AA rep1 off
  10,42/stab10 3,49 = 0,33× thô (off < 18, loại); AA rep2 off
  9,67/stab10 3,45 = 0,36× thô (loại); B off 11,25/stab10
  9,49 = 0,84× thô (loại). Vẫn KHÔNG ĐẠT 1,00×; pooled sạch
  script giữ 20 run/0,62 (không cộng đợt này).
- **Gate:** DECODE mở giữa seek AA rep1 lần đầu (probe từ chối
  ghi noisy720__d05.rgb 17:44:01.541Z, exit 2) — run script
  **DỪNG NGAY, không merge/compare/hậu xử lý** trong cửa.
  Lane chỉ đọc marker chờ GO; GO quan sát 18:18:54Z, gate
  CLEAR 18:18:59Z, AA rep1 chạy lại TRỌN (all) sau GO. Không
  thấy W1 marker lần nào. Chi tiết §7 — P3/T4 quét độc lập
  quyết cuối.

## §1. PREREGISTRATION arm AA — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AA = Q + SUB-PIXEL PARABOLIC
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  MART_Q=true trong run AA, mọi cờ arm khác false. Chỉ đổi
  estimateTranslation: tinh chỉnh sub-pixel parabolic mỗi
  block đúng cơ chế arm P-275 (SAD ±1 đầy đủ, kẹp [-1,+1],
  chỉ khi |best| < maxShift) qua cờ mới STABILIZE_SUBPXQ_AA;
  SUBPX_P giữ false. Khác P: P đo trên nền K nhân quả, AA đo
  trên nền Q martingale-centered — chưa từng đo.
- Bench offline trước prereg (frame thật shaky720 128×72, GT):
  bench-286-candidates loại radius8/16, allBlocks,
  allBlocksSubpx, ssd, deltaClamp30, emaRaw05, bidirSubpx
  (2 trục + chi phí gấp đôi); bench-286-gaps: subpxQ gap1
  snap 11,63 → **6,70** (m20140 20,56 → 10,03), gap2
  18,44 → 7,06, gap3 21,68 → 6,25, gap5 11,71 → 5,33,
  sparse7 8,42 → 6,74. Caveat ghi trước: tiền lệ P-275
  offline −68% mà browser +1,25; tick đều vs browser không
  đều; overfit fixture.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 23 run 18,70; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40. B-verify kỳ vọng static
  2,037 ± 0,001, stab10 trong dải 16,69–19,46. Tone ngưỡng
  0,055 dB, vid 0,12 dB. FPS chỉ run sạch off ≥ 18 vào pooled.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   false, 2105ca260c87c13a40ffbd475ff29b8c): thêm
   `STABILIZE_SUBPXQ_AA = false`, helper thuần
   `stabilizeSubpxParabolicOffset` (tách từ cơ chế P, cùng
   công thức/kẹp), nhánh subpx trong estimateTranslation
   chạy khi SUBPX_P || SUBPXQ_AA. `preview.tsx` KHÔNG đổi
   (md5 412344edcc43a690b4cb2f24641816d4 như đợt 285) nên
   không vào paths đợt này.
2. `apps/web/src/lib/stabilizePreview286P1.test.ts` mới,
   5 check: cờ AA/P/Z/Y/X/W/Q/R/S/T/U/V false; parabolic đối
   xứng/lệch 1/3; kẹp [-1,+1] + hỏng → 0; cờ tắt estimate
   nguyên (3,-2); dịch 0 → (0,0).
Trong các run AA script flip `STABILIZE_MART_Q=true` +
`STABILIZE_SUBPXQ_AA=true`; run B flip về false cùng các cờ
arm khác. Source cuối đã kiểm: mọi cờ arm false, MODE=frame,
STRIDE=2, md5 như trên.

## §3. Số đo arm AA
Bundle AA staging `index-CipW6z0L.js` 1.863.611 byte, md5
b1be99bd4198d568d7a02254d64d7ba7 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **AA rep1 lần đầu bị DECODE chặn** giữa seek (17:44:01Z,
  xem §7); chạy lại trọn sau GO 18:18:59Z (loadavg mở đầu
  main 5,20/2,11/1,95): main 17/17, seek 9/9, merge 23
  snapshot (main 15 + seek 8), compare 25 hàng, 0 INVALID
  chính (shaky1080/bal tracked 6 tiền lệ). Static OLD
  **2,1407**. Stab10 19,4020/21,0097/19,6562 (mean 20,02);
  stab15 mean 16,34; stab21 mean 15,49; bal mean 14,44;
  none 20,7446 (lệch khung lấy mẫu, như tiền lệ). FPS off
  10,42/stab10 3,49 = 0,33× thô (không sạch).
- **AA rep2 main-only** (18:28:56–18:34:11Z, loadavg mở đầu
  3,37/4,95/3,64): 17/17 pass, merge 15 snapshot. Static OLD
  **2,1682**. Stab10 15,8319/16,4257/12,2153 (mean 14,82);
  stab15 mean 16,24; stab21 mean 19,01; bal mean 16,61.
  FPS off 9,67/stab10 3,45 = 0,36× thô (không sạch).
- **Pooled (means-286-p1.py, exit 0):** stab10 **17,42**
  (17,4235; sd 3,24, khoảng 12,22–21,01, n=6), stab9v
  **16,99** (sd 2,49), bal 15,52, lệch rep 5,20. Đối chiếu
  tay: (60,0679 + 44,4739)/6 = 17,42 ✓. Lệch rep lớn dưới
  tải cao cả hai rep — ghi nhận, prereg không chọn rep.

## §4. B-verify / tone / FPS
- B main-only (18:34:13–18:37:57Z, loadavg mở đầu
  2,94/3,14/3,15): build exit 0, probe 17/17 pass, merge 15
  snapshot. Static 2,0368 (ĐẠT neo); stab10 mean 19,43
  (trong dải, sát trần 19,46); stab15 mean 15,09; stab21
  mean 16,35; bal mean 17,58; stab9v 16,95; none 1,9528.
  FPS off 11,25/stab10 9,49 = 0,84× thô (không sạch).
- Tone a + b trên staging B (analyze/max exit 0): stereo max
  0,045481 dB ≤ 0,055; vid max 0,030604 dB ≤ 0,12; dropout
  [0,0]; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests286.sh`: test 286 5/5 PASS, hồi quy
  245–286, FAIL=0, TOTAL-OK-LINES 293 (lần chạy đầu test 246
  fail tỉ lệ tốc độ 1,49× < 2× dưới tải, đúng 40/40; chạy
  lại PASS toàn bộ).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AA rep1/rep2, B); COPY_DIST=0.
  exp-traj286 exit 0 cả 3 run (kit đã copy đủ tmp-data —
  vá lỗi kit 285).

## §6. Lỗi kit (tự báo)
- `means-286-p1.py` lần đầu exit 1 KeyError 'AA' (per_arm
  khởi tạo theo chữ cái đơn) + thiếu dòng arm AA khi in —
  đã sửa trong kit, chạy lại exit 0, số pooled đối chiếu tay
  khớp. Không ảnh hưởng số đo browser.
- Nhãn FPS sạch trong means script còn ghi "(261-273)"
  (chuỗi cũ trong kit) — số run sạch script in 20; FPS đợt
  này không run sạch nào, báo riêng ở §0/§4.

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- 17:44:01.541Z: probe seek AA rep1 lần đầu từ chối ghi
  noisy720__d05.rgb vì marker hidden_files/DECODE-MEASURING
  hiện, exit 2; run dừng ngay, không merge/compare/hậu xử lý
  trong cửa. Log bị chặn giữ nguyên
  (run-AA-rep1-decode-blocked.log).
- Chờ GO chỉ đọc marker (poll 15 s): marker mtime 17:46Z ở
  repo-1/ + hidden_files/; GO quan sát 18:18:54Z; gate CLEAR
  18:18:59Z; AA rep1 chạy lại trọn 18:18:59Z.
- Không thấy W1 marker trong mọi lần kiểm của lane. Mọi lệnh
  ghi đều có gate-check `|| exit 1` thật đứng trước.
- Boot: 17:33:51Z 192c7eb0-a3a7-4c87-9c7a-da60deec0860 xuyên
  suốt lane, không reboot.

## §8. File đổi / stage
Paths `phase9-round286-p1.txt` (NUL-delimited, 4 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview286P1.test.ts
- docs/PHASE9_ROUND286_P1_LIMITS.md
- docs/PHASE9_ROUND286_P1_LIMITS.md.done
Kit đo ở hidden_files/round286-p1/ (prereg, bench, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62. Arm
  đã bác: R (kernel), S (timing), T (zoom), U (shrinkage),
  V (span thu hẹp), W (gộp block inlier-mean), X (hình học
  block 26×20), Y (anchor re-anchoring — sát nhất, +0,15),
  Z (đa-baseline, +2,78), AA (sub-pixel trên Q, +1,80 — trục
  sub-pixel đóng cả nền K lẫn Q). Cờ AA giữ false; không bật
  Q/AA mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-286 19,43 trong dải (sát trần) —
  parent/P4 quyết cộng vào HỢP chính (23 run/18,70 → 24 run
  nếu cộng).
- FPS sạch đợt này: không run sạch nào (AA/B đều off < 18).
