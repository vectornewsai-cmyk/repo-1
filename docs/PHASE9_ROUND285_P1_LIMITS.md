# PHASE9_ROUND285_P1_LIMITS — P1-285 (Editing Core — H1 arm Z / B-verify / tone / FPS)

Đợt 285 mở 14:35:51Z 12/12/2026; FREEZE ~16:35:51Z; hạn cứng
17:35:51Z. P1-285 (aggregate 284 §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W 16,31), span (V 17,71), shrinkage
(U 16,71), zoom/crop (T 17,00), timing (S 16,10), kernel
(R 15,68), block-geometry (X 16,73), anchor (Y 15,77); Q 15,62
tốt nhất cách bar 0,62; mọi cờ mặc định false, KHÔNG bật Q;
(2) B-verify; (3) tone + FPS, tránh cửa DECODE/W1.
PREREGISTRATION viết trong kit (round285-p1/PREREG-285.md) TRƯỚC
run browser đầu tiên (sau bench offline). Mọi ghi qua gate285.sh
thật `|| exit 1` trong cùng lệnh ghi (bài học F-283-P2-1), kể cả
lần ghi LIMITS này. Boot đầu đợt: uptime -s 14:35:07Z, boot_id
c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f (khả năng #280/reboot #99,
#279 chết); reboot giữa đợt 15:36:29Z, boot_id
8f7fdd54-5585-4ae5-a80b-2292bd30a20b (khả năng #281/reboot #100
— đánh số do T01/T2 xác minh).

## §0. Verdict (ĐÓNG ~15:42Z — P1-285, trước FREEZE)

- **Arm Z (Q + đa-baseline w=0,25, trục trộn delta hai baseline
  thời gian) — BÁC theo prereg, tệ rõ. H1 VẪN MỞ, Q 15,62 vẫn
  là arm tốt nhất.** Pooled OLD stab10 **18,40** (sd 1,40,
  khoảng 17,33–21,03, n=6; rep1 18,22, rep2 18,58 — lệch rep
  0,36) vs bar ≤15 (cách 3,40), vs Q 15,62 (**+2,78**), vs
  Y 15,77 (+2,63). stab9v **17,94** (sd 2,05) — tệ hơn Q 15,54
  (+2,40); bal 17,22; stab15 rep 17,14/18,29; stab21 rep
  18,23/17,20. Validity: rep1 main 16/17 + seek 9/9, merge 23
  snapshot cases 25/26 (**1 INVALID bal-t1 tracked 7 < 8**,
  ngoài ra shaky1080/bal tracked 6 INVALID như tiền lệ);
  rep2 main-only 17/17, merge 15 snapshot. Theo prereg pooled
  ≥ Q → **BÁC**: đa-baseline cải thiện offline (gap1 snap
  11,63 → 7,68) nhưng tệ hẳn trên browser — cùng mẫu
  P-275/W-282/X-283/Y-284, lần này ngược dấu mạnh nhất từ R.
  Cờ `STABILIZE_MULTIBASE_Z` giữ trong source, mặc định
  **false**; MART_Q/MARTGAUSS_R/MARTDELAY_S/MARTZOOM_T/
  MARTSHRINK_U/MARTSPAN_V/AGGMEAN_W/BIGBLOCK_X/ANCHOR_Y/
  SUBPX_P vẫn false (kiểm trực tiếp sau B).
- **B-verify — ĐẠT neo static + stab10 TRONG dải.** B main-only
  17/17: static **2,0373** (neo 2,037 ± 0,001 ✓), stab10
  21,3366/14,9521/16,4299 (mean **17,57 — trong dải rep B
  16,69–19,46**), stab9v 16,24, bal 18,00, none 13,5879.
  Loadavg mở đầu B 4,15/3,43/3,28. Bundle staging B
  `index-CsOB1g06.js` 1.863.532 byte, md5
  fc256ef8651699688ef9de1cf6105008 — KHÁC bundle B đợt 284
  (D4mvt5c- 1.863.521): nhánh đa-baseline trong preview.tsx
  không bị loại hết khi cờ false (+11 byte). Pooled B theo
  means script gồm rep 285; tập HỢP chính parent/P4 quyết
  (rep B-285 17,57 trong dải — đủ điều kiện cộng theo tiêu
  chí §14.2-284 (j): HỢP 22 run/18,75 → 23 run nếu cộng).
- **Tone — ĐẠT (2 lần a/b trên staging B CsOB1g06, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,046 dB** ≤
  ngưỡng 0,055; vid cửa dài max **0,035 dB** ≤ 0,12; dropout
  thực [0,0]; UI 5/5 cả hai lần.
- **FPS — Z không sạch cả hai rep, B sạch.** Z rep1 off
  14,67/stab10 7,80 = 0,53× thô (off < 18, loại khỏi pooled
  sạch); Z rep2 off 12,15/stab10 5,56 = 0,46× thô (loại);
  B off 32,35/stab10 19,17 = **0,59× SẠCH**. Vẫn KHÔNG ĐẠT
  1,00×. Search Z gấp đôi mỗi tick (est2) là một phần chi phí
  (searchAvg rep1 11,96 ms vs B 5,58 ms — khác tải, chỉ ghi
  nhận).
- **Gate:** DECODE mở giữa seek Z rep1 lần đầu (probe từ chối
  ghi noisy720__d05.rgb 14:44:13.479Z, exit 2) — run script
  **DỪNG NGAY, không merge/compare/hậu xử lý** trong cửa.
  Lane chỉ đọc marker chờ GO; marker biến mất thoáng qua
  14:46:47Z rồi hiện lại ngay (gate BLOCKED 14:46:58Z), GO
  thật quan sát 15:18:26Z, Z rep1 chạy lại TRỌN (all) sau GO.
  Không thấy W1 marker lần nào. Reboot 15:36:29Z giữa hậu xử
  lý B (sau probe/merge/compare xong, trước compare-OLD):
  lane hoàn tất compare-OLD + compare-seek B sau reboot trên
  cùng snapshot đã chụp (không chụp lại). Chi tiết §7 —
  P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm Z — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm Z = Q + ĐA-BASELINE w=0,25
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  MART_Q=true trong run Z, mọi cờ arm khác false. Chỉ đổi
  delta đẩy vào quỹ đạo: giữ luma prevPrev + frameIdx; delta =
  0,75·est(prev→curr) + 0,25·est(prevPrev→curr)·g1/(g0+g1)
  khi cả hai est confidence ≥0,5; thiếu/không tin → delta Q.
  Seed/seek/clip mới → prevPrev reset.
- Bench offline trước prereg (frame thật shaky720 128×72, GT):
  bench-285-candidates loại zmsad/trunc/huber/blur/grad/
  highpass/texw/bidir/rawMed; subpxQ tốt nhất mọi gap nhưng
  trục sub-pixel đã bác ở P-275 nên không lặp;
  bench-285-multibase lưới w×gap1–7: base snap gap1 11,63;
  **w=0,25 gap1 7,68, gap2 14,10, gap3 15,95, gap5 9,50,
  gap7 8,86 (m20140 8,24 < base 9,03)**; w≥0,5 sparse5/7 tệ
  dần. Caveat ghi trước: overfit fixture, tick đều vs browser
  không đều, bão hòa bán kính ±12 ở baseline dài, chi phí
  search gấp đôi.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 22 run 18,75; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77. B-verify kỳ vọng static 2,037 ± 0,001,
  stab10 trong dải 16,69–19,46. Tone ngưỡng 0,055 dB, vid
  0,12 dB. FPS chỉ run sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   false, af3ea477ae943fd032adfab2ae6c6dc0): thêm
   `STABILIZE_MULTIBASE_Z = false`, hằng WEIGHT=0,25, helper
   thuần `stabilizeMultibaseDelta`.
2. `apps/web/src/preview.tsx` (md5 sau
   412344edcc43a690b4cb2f24641816d4): import cờ/helper Z,
   trạng thái prevPrev module-level, reset theo clip/seed,
   nhánh trộn delta sau est (chỉ khi cờ bật), prev→prevPrev
   cuối tick (không ở tick seed).
3. `apps/web/src/lib/stabilizePreview285P1.test.ts` mới,
   5 check: cờ Z/Y/X/W/Q/R/S/T/U/V + SUBPX_P false + hằng;
   gap bằng/lệch; w=1; hỏng giữ delta1; est baseline dài
   khôi phục (6,−4) + trộn nhất quán.
Trong các run Z script flip `STABILIZE_MART_Q=true` +
`STABILIZE_MULTIBASE_Z=true`; run B flip về false cùng các cờ
arm khác. Source cuối đã kiểm: mọi cờ arm false, MODE=frame,
md5 như trên.

## §3. Số đo arm Z
Bundle Z staging `index-81gEgalN.js` 1.863.861 byte, md5
05fd5eb7e75bab42f984771a87559125 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **Z rep1 lần đầu bị DECODE chặn** giữa seek (14:44:13Z, xem
  §7); chạy lại trọn sau GO 15:18:30Z (loadavg mở đầu main
  5,12/2,41/2,09): main 16/17, seek 9/9, merge 23 snapshot
  (main 15 + seek 8), cases 25/26, 1 INVALID bal-t1
  (tracked 7). Static OLD **2,0371**. Stab10
  18,1567/18,7771/17,7339 (mean 18,22); stab15 mean 17,14;
  stab21 mean 18,23; bal mean 16,79 (2 slot); none 20,7446
  (lệch khung lấy mẫu, như tiền lệ). FPS off 14,67/stab10
  7,80 = 0,53× thô (không sạch).
- **Z rep2 main-only** (15:28:20–15:33:52Z, loadavg mở đầu
  3,46/4,89/3,68): 17/17 pass, merge 15 snapshot. Static OLD
  **2,0371**. Stab10 21,0311/17,3330/17,3652 (mean 18,58);
  stab15 mean 18,29; stab21 mean 17,20; bal mean 17,50.
  FPS off 12,15/stab10 5,56 = 0,46× thô (không sạch).
- **Pooled (means-285-p1.py, exit 0):** stab10 **18,40**
  (sd 1,40, khoảng 17,33–21,03, n=6), stab9v **17,94**
  (sd 2,05), bal 17,22, lệch rep 0,36. Đối chiếu tay:
  (54,6677 + 55,7293)/6 = 18,40 ✓.

## §4. B-verify / tone / FPS
- B main-only (15:33:54Z–, loadavg mở đầu 4,15/3,43/3,28):
  build exit 0, probe 17/17 pass, merge 15 snapshot, compare
  xong trước reboot 15:36:29Z; compare-OLD + compare-seek
  hoàn tất sau reboot trên cùng snapshot. Static 2,0373;
  stab10 mean 17,57 (trong dải); stab15 mean 14,44; stab21
  mean 16,72; bal mean 18,00; stab9v 16,24; none 13,5879.
  FPS off 32,35/stab10 19,17 = **0,59× SẠCH**.
- Tone a + b trên staging B (analyze/max exit 0): stereo max
  0,046 dB ≤ 0,055; vid max 0,035 dB ≤ 0,12; dropout [0,0];
  UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests285.sh`: test 285 5/5 PASS, hồi quy
  245–285, FAIL=0, TOTAL-OK-LINES 288.
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (Z rep1/rep2, B); COPY_DIST=0.
  Hai lần build Z rep1 đầu lỗi TS narrowing (prevPrev/
  prevLuma) trước khi đo — sửa source, chưa có số đo nào bị
  ảnh hưởng (log build giữ trong kit).

## §6. Lỗi kit (tự báo)
- `exp-traj285.py` exit 1 cả 3 run: kit copy từ 284 thiếu
  `tmp-data/gt-offsets-720.json` (FileNotFoundError) — chỉ
  mất chẩn đoán exp-traj, không ảnh hưởng pooled OLD (means
  đọc compare JSON). Không chạy lại để tránh ghi thêm sau
  reboot; ghi nhận cho kit đợt sau copy cả tmp-data.
- `watch-flag285.sh` copy mất quyền thực thi (Permission
  denied ở run Z rep1 lần đầu) — chmod +x sau GO, các run
  sau watcher chạy. Lần đầu vì vậy không có watcher cờ.
- Nhãn FPS sạch trong means script còn ghi "(261-273)"
  (chuỗi cũ trong kit) — số run sạch script in 20; FPS sạch
  đợt này báo riêng ở §0/§4 (B 0,59×), parent/P4 cộng pooled.
- Tên file kết quả seek đã sửa W→Z trong kit trước khi chạy
  (không lặp lỗi tên file 283/284).

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- 14:44:13.479Z: probe seek Z rep1 lần đầu từ chối ghi
  noisy720__d05.rgb vì marker hidden_files/DECODE-MEASURING
  hiện, exit 2; run dừng ngay, không merge/compare/hậu xử lý
  trong cửa. Log bị chặn giữ nguyên
  (run-Z-rep1-decode-blocked.log).
- Chờ GO chỉ đọc marker (poll 15 s): marker biến mất quan
  sát 14:46:47Z nhưng gate BLOCKED lại 14:46:58Z (marker ở
  repo-1/ + hidden_files/); GO thật 15:18:26Z; gate CLEAR;
  Z rep1 chạy lại trọn 15:18:30Z.
- Không thấy W1 marker trong mọi lần kiểm của lane. Mọi lệnh
  ghi đều có gate-check `|| exit 1` thật đứng trước (kể cả
  chmod/cp log sau GO và hậu xử lý B sau reboot).
- Boot: đầu đợt 14:35:07Z c5dd0fcf…; reboot 15:36:29Z →
  8f7fdd54-5585-4ae5-a80b-2292bd30a20b giữa hậu xử lý B
  (probe B xong 15:36:37Z theo log — đồng hồ log và btime
  lệch vài giây, parent/T2 phán); snapshot B chụp trước
  reboot, compare-OLD/seek chạy sau reboot trên cùng file.

## §8. File đổi / stage
Paths `phase9-round285-p1.txt` (NUL-delimited, 5 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/preview.tsx
- apps/web/src/lib/stabilizePreview285P1.test.ts
- docs/PHASE9_ROUND285_P1_LIMITS.md
- docs/PHASE9_ROUND285_P1_LIMITS.md.done
Kit đo ở hidden_files/round285-p1/ (prereg, bench, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62. Arm
  đã bác: R (kernel), S (timing), T (zoom), U (shrinkage),
  V (span thu hẹp), W (gộp block inlier-mean), X (hình học
  block 26×20), Y (anchor re-anchoring — sát nhất, +0,15),
  Z (đa-baseline — tệ nhất từ R, +2,78). Cờ Z giữ false;
  không bật Q/Z mặc định — parent/P4 quyết. Ghi nhận cho
  đợt sau: subpxQ offline tốt nhất mọi gap (bench-285) nhưng
  trục sub-pixel đã bác ở P-275 trên nền K — parent quyết có
  lặp trên nền Q hay không.
- Pooled B tập HỢP: rep B-285 17,57 trong dải — parent/P4
  quyết cộng vào HỢP chính (22 run/18,75 → 23 run nếu cộng).
- FPS sạch đợt này: B 0,59× — vẫn dưới 1,00×; Z không run
  sạch nào.
