# PHASE9_ROUND284_P1_LIMITS — P1-284 (Editing Core — H1 arm Y / B-verify / tone / FPS)

Đợt 284 mở 11:35:51Z 12/12/2026; FREEZE ~13:35:51Z; hạn cứng
14:35:51Z. P1-284 (aggregate 283 §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W 16,31), span (V 17,71), shrinkage
(U 16,71), zoom/crop (T 17,00), timing (S 16,10), kernel
(R 15,68), block-geometry (X 16,73); Q 15,62 tốt nhất cách bar
0,62; mọi cờ mặc định false; (2) B-verify; (3) tone + FPS,
tránh cửa DECODE/W1. PREREGISTRATION viết trong kit
(round284-p1/PREREG-284.md) TRƯỚC run browser đầu tiên (sau
bench offline). Mọi ghi qua gate284.sh thật `|| exit 1` trong
cùng lệnh ghi (bài học F-283-P2-1), kể cả lần ghi LIMITS này.
Boot: uptime -s 11:33:29Z, boot_id
397c96f1-ff17-4079-bb4c-c9fa08d296e1 suốt đợt (kiểm đầu + cuối
lane, không đổi — đánh số boot/reboot do T01/T2 xác minh).

## §0. Verdict (ĐÓNG ~12:42Z — P1-284, trước FREEZE)

- **Arm Y (Q + anchor re-anchoring K=10f blend 0,5, trục sửa
  trôi quỹ đạo) — BÁC theo prereg, sát Q. H1 VẪN MỞ, Q 15,62
  vẫn là arm tốt nhất.** Pooled OLD stab10 **15,77** (sd 1,37,
  khoảng 13,28–17,29, n=6; rep1 15,05, rep2 16,49 — lệch rep
  1,44) vs bar ≤15 (cách 0,77), vs Q 15,62 (**+0,15**), vs
  R 15,68 (+0,09), vs X 16,73 (−0,96). stab9v **15,67**
  (sd 1,63) — tệ hơn Q 15,54 (+0,13); bal 14,97; stab15 rep
  15,38/17,03; stab21 rep 13,94/16,13. Validity **0 INVALID**
  (rep1 main 17/17 + seek 9/9, merge 23 snapshot cases 26/26;
  rep2 main-only 17/17, merge 15 snapshot). Theo prereg pooled
  ≥ Q → **BÁC**: anchor sửa trôi cải thiện mạnh offline (snap
  gap1 11,63 → 4,88) nhưng không chuyển thành MAE browser hơn
  Q — cùng mẫu P-275/W-282/X-283, dù Y là arm gần Q nhất từ
  R (chênh +0,15, sd nhỏ nhất trong các arm R–Y). Cờ
  `STABILIZE_ANCHOR_Y` giữ trong source, mặc định **false**;
  MART_Q/MARTGAUSS_R/MARTDELAY_S/MARTZOOM_T/MARTSHRINK_U/
  MARTSPAN_V/AGGMEAN_W/BIGBLOCK_X/SUBPX_P vẫn false (kiểm trực
  tiếp sau B).
- **B-verify — ĐẠT neo static + stab10 TRONG dải.** B main-only
  17/17: static **2,0369** (neo 2,037 ± 0,001 ✓), stab10
  17,9174/18,1285/16,3562 (mean **17,47 — trong dải rep B
  16,69–19,46**), stab9v 18,14, bal 18,39, none 13,6879.
  Loadavg mở đầu B 8,55/5,16/3,92 (cao). Bundle staging B
  `index-D4mvt5c-.js` 1.863.521 byte, md5
  db2d17e4a5e27ba7a14658bc835335bb — KHÁC bundle B đợt 283
  (DXaPSjKo 1.863.178): nhánh anchor trong preview.tsx không bị
  loại hết khi cờ false (+343 byte). Pooled B theo means script
  gồm rep 284; tập HỢP chính parent/P4 quyết (rep B-284 17,47
  trong dải — đủ điều kiện cộng theo tiêu chí §14.2-283 (j)).
- **Tone — ĐẠT (2 lần a/b trên staging B D4mvt5c-, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,047 dB** ≤
  ngưỡng 0,055; vid cửa dài max **0,065 dB** ≤ 0,12; dropout
  thực [0,0]; UI 5/5 cả hai lần.
- **FPS — Y rep2 + B sạch, Y rep1 không sạch.** Y rep1 off
  10,72/stab10 4,15 = 0,39× thô (off < 18, loại khỏi pooled
  sạch); Y rep2 off 31,23/stab10 23,53 = **0,75× SẠCH**; B off
  28,12/stab10 17,57 = **0,62× SẠCH**. Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** DECODE mở giữa main Y rep1 lần đầu (probe từ chối
  ghi shaky720__stab15-t1.rgb 11:43:36.458Z, exit 2) — run
  script **DỪNG NGAY, không merge/compare/hậu xử lý** trong
  cửa. Lane chỉ đọc marker chờ GO; GO quan sát 12:20:37Z, Y
  rep1 chạy lại TRỌN (all) sau GO. Không thấy W1 marker lần
  nào. Chi tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm Y — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm Y = Q + ANCHOR RE-ANCHORING K=10 blend 0,5
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  MART_Q=true trong run Y, mọi cờ arm khác false. Chỉ thêm sửa
  trôi tuyệt đối trong estimateStabilizeCorrection: giữ luma
  anchor + frameIdx + raw tại anchor; cách anchor ≥10 frame →
  ước lượng trực tiếp anchor→hiện tại (cùng estimateTranslation
  SAD/block 20×18/bán kính ±12/trung vị), confidence ≥0,5 thì
  raw hiện tại kéo blend 0,5 về anchorRaw+est (chỉ điểm hiện
  tại trở đi, lịch sử quá khứ giữ nguyên); anchor cập nhật
  thành frame hiện tại. Seed/seek/clip mới → anchor reset.
- Bench offline trước prereg (frame thật shaky720 128×72, GT):
  bench-284-candidates loại SSD (sparse7 không hơn base),
  full-grid 10, radius 16, prior 0,1, delta-clamp, leaky
  integrator, confidence gate, velocity prediction;
  bench-284-anchor lưới K×blend × gap1/3/7: base snap
  11,63/21,68/8,42; **K=10 blend=0,5 snap 4,88/10,81/5,48,
  mean20–140 10,63/15,29/5,58, drift gap1 14,7 → 8,3**; vùng
  K=10–15/blend 0,5–0,75 tốt quán. Caveat ghi trước: overfit
  fixture, tick đều vs browser không đều, bão hòa bán kính ±12
  khi dịch anchor lớn.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP 21 run 18,81; Q 15,62 (stab9v 15,54); R 15,68;
  S 16,10; T 17,00; U 16,71; V 17,71; W 16,31; X 16,73.
  B-verify kỳ vọng static 2,037 ± 0,001, stab10 trong dải
  16,69–19,46. Tone ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ run
  sạch off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   false, f9229867352d79bff8658993091c2371): thêm
   `STABILIZE_ANCHOR_Y = false`, hằng K=10/blend=0,5, helper
   thuần `stabilizeAnchorBlendRaw`, và
   `StabilizeTrajectory.blendCurrentToward` (chỉ điểm cuối).
2. `apps/web/src/preview.tsx` (md5 sau
   8cba23996740ab27a53b90c7de96b858): import cờ/hằng Y, trạng
   thái anchor module-level, reset theo clip/seed, nhánh
   re-anchor sau push delta (chỉ khi cờ bật).
3. `apps/web/src/lib/stabilizePreview284P1.test.ts` mới,
   6 check: cờ Y/X/W/Q/R/S/T/U/V + SUBPX_P false + hằng;
   blend 0,5/1; blend hỏng giữ raw; blendCurrentToward chỉ
   điểm hiện tại; rỗng/hỏng false; anchor est khôi phục (3,−2).
Trong các run Y script flip `STABILIZE_MART_Q=true` +
`STABILIZE_ANCHOR_Y=true`; run B flip về false cùng các cờ arm
khác. Source cuối đã kiểm: mọi cờ arm false, MODE=frame, md5
như trên.

## §3. Số đo arm Y
Bundle Y staging `index-CfUNK07O.js` 1.863.534 byte, md5
c909d3fa03f7e110b8a7113f9cd32096 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **Y rep1 lần đầu bị DECODE chặn** giữa main (11:43:36Z, xem
  §7); chạy lại trọn sau GO 12:20:44Z (loadavg mở đầu main
  3,20/2,54/2,43): main 17/17, seek 9/9, merge 23 snapshot
  (main 15 + seek 8), cases 26/26, 0 INVALID. Static OLD
  **2,0376**. Stab10 15,9407/15,9425/13,2776 (mean 15,05);
  stab15 mean 15,38; stab21 mean 13,94; bal mean 14,84; none
  2,0748. FPS off 10,72/stab10 4,15 = 0,39× thô (không sạch).
- **Y rep2 main-only** (12:29:55–12:35:19Z, loadavg mở đầu
  1,75/4,30/3,51): 17/17 pass, merge 15 snapshot. Static OLD
  **2,0371**. Stab10 16,6538/17,2875/15,5342 (mean 16,49);
  stab15 mean 17,03; stab21 mean 16,13; bal mean 15,10. FPS
  off 31,23/stab10 23,53 = **0,75× SẠCH**.
- **Pooled (means-284-p1.py, exit 0):** stab10 **15,77**
  (sd 1,37, khoảng 13,28–17,29, n=6), stab9v **15,67**
  (sd 1,63), bal 14,97, lệch rep 1,44. Đối chiếu tay:
  (45,1608 + 49,4755)/6 = 15,77 ✓.

## §4. B-verify / tone / FPS
- B main-only (12:35:23–12:39:21Z, loadavg mở đầu
  8,55/5,16/3,92): build exit 0, 17/17 pass, merge 15
  snapshot. Static 2,0369; stab10 mean 17,47 (trong dải);
  stab15 mean 18,80; stab21 mean 18,15; bal mean 18,39;
  stab9v 18,14; none 13,6879. FPS off 28,12/stab10 17,57 =
  **0,62× SẠCH**.
- Tone a + b trên staging B (analyze exit 0): stereo max
  0,047 dB ≤ 0,055; vid max 0,065 dB ≤ 0,12; dropout [0,0];
  UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests284.sh`: test 284 6/6 PASS, hồi quy
  245–284; lần chạy đầu test 246 FAIL timing (tỉ lệ tăng tốc
  1,40× < 2× dưới tải), chạy lại riêng PASS 2,12×
  (test246-rerun.log) — flaky timing, không phải hồi quy Y.
  TOTAL-OK-LINES 280.
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (Y rep1/rep2, B); COPY_DIST=0.

## §6. Lỗi kit (tự báo)
- `compare-284-p1-seek-runY.mjs` copy từ kit X còn ghi file
  kết quả tên `compare-284-p1-seek-runW-results.json` — chỉ tên
  file kit, số đo đọc đúng runY (cùng mẫu 283). Không ảnh
  hưởng pooled OLD.
- `means-284-p1.py` sau sed 283→284 thiếu H283/B-283 lịch sử
  + nhãn arm Y + vòng lặp arm thiếu Y; sửa kit trước khi đọc
  số pooled cuối (means284-out.txt bản cuối exit 0, arm Y
  15,77 khớp đối chiếu tay §3).
- Nhãn FPS sạch trong means script còn ghi "(261-273)" (chuỗi
  cũ trong kit) — số run sạch script in 19; FPS sạch đợt này
  báo riêng ở §0/§4 (Y rep2 0,75×, B 0,62×), parent/P4 cộng
  pooled.

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- 11:43:36.458Z: probe main Y rep1 từ chối ghi
  shaky720__stab15-t1.rgb vì marker
  hidden_files/DECODE-MEASURING hiện, exit 2; run dừng ngay,
  không merge/compare/hậu xử lý trong cửa. Log bị chặn giữ
  nguyên, copy thành run-Y-rep1-decode-blocked.log sau GO.
- Trong lúc chờ GO lane chỉ đọc marker (poll 15 s), không ghi
  file. Marker còn hiện 11:53:41Z, 12:03:30Z, 12:13:18Z
  (mtime 11:46Z không đổi); biến mất quan sát 12:20:37Z; gate
  CLEAR 12:20:44Z; Y rep1 chạy lại trọn.
- Không thấy W1 marker trong mọi lần kiểm của lane. Mọi lệnh
  ghi đều có gate-check `|| exit 1` thật đứng trước. Boot
  không đổi suốt đợt (11:33:29Z,
  397c96f1-ff17-4079-bb4c-c9fa08d296e1).

## §8. File đổi / stage
Paths `phase9-round284-p1.txt` (NUL-delimited, 5 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/preview.tsx
- apps/web/src/lib/stabilizePreview284P1.test.ts
- docs/PHASE9_ROUND284_P1_LIMITS.md
- docs/PHASE9_ROUND284_P1_LIMITS.md.done
Kit đo ở hidden_files/round284-p1/ (prereg, bench, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62. Arm
  đã bác: R (kernel), S (timing), T (zoom), U (shrinkage),
  V (span thu hẹp), W (gộp block inlier-mean), X (hình học
  block 26×20), Y (anchor re-anchoring — sát nhất, +0,15).
  Cờ Y giữ false; không bật Q/Y mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-284 17,47 trong dải — parent/P4
  quyết cộng vào HỢP chính (21 run/18,81 → 22 run nếu cộng).
- FPS sạch đợt này: Y rep2 0,75×, B 0,62× — vẫn dưới 1,00×.
