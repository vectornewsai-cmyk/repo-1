# PHASE9_ROUND288_P1_LIMITS — P1-288 (Editing Core — H1 arm AC / B-verify / tone / FPS)

Đợt 288 mở 23:35:51Z 12/12/2026; FREEZE 01:35Z 13/12; hạn cứng
02:35Z. P1-288 (aggregate 287 §14.2 (j),(q)): (1) H1 arm kế
tiếp KHÁC trục aggregation (W 16,31), span (V 17,71), shrinkage
(U 16,71), zoom/crop (T 17,00), timing (S 16,10), kernel
(R 15,68), block-geometry (X 16,73), anchor (Y 15,77),
multi-baseline (Z 18,40), sub-pixel (AA 17,42), đối xứng
estimator (AB 16,60); Q 15,62 tốt nhất cách bar 0,62; mọi cờ
mặc định false, KHÔNG bật Q; (2) B-verify; (3) tone + FPS,
tránh cửa DECODE/W1. PREREGISTRATION viết trong kit
(round288-p1/PREREG-288.md) TRƯỚC run browser đầu tiên (sau
bench offline). Mọi ghi gate-check
`{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
cùng lệnh ghi, kể cả lần ghi LIMITS này. Boot cả đợt:
uptime -s 23:34:27Z 12/12, boot_id
2111f9e5-5dac-460f-86ab-2495887b8207 (boot mới 84 s trước khi
đợt mở; không reboot giữa đợt — kiểm lại lúc đóng lane).

## §0. Verdict (ĐÓNG ~00:37Z — P1-288, trước FREEZE)

- **Arm AC (Q + SSD metric, trục metric khớp block) — BÁC
  theo prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.**
  Pooled OLD stab10 **18,61** (sd 1,64, khoảng 16,96–21,10,
  n=6; rep1 18,53, rep2 18,69 — lệch rep 0,16) vs bar ≤15
  (cách 3,61), vs Q 15,62 (**+2,99**), vs AB 16,60 (+2,01).
  stab9v **17,57** (sd 2,46) — tệ hơn Q 15,54 (+2,03); bal
  16,31; stab15 rep 15,55/17,96; stab21 rep 18,34/16,35.
  Validity: rep1 main+seek merge 23 snapshot, compare 25
  hàng, 1 INVALID shaky1080/bal (tracked=7 <8, slot phụ —
  tiền lệ bal INVALID), **0 INVALID chính stab**; rep2
  main-only 17/17, merge 15 snapshot. Theo prereg pooled
  ≥ Q → **BÁC**: SSD offline cải thiện gap1 (snap 11,63 →
  9,01) không chuyển thành MAE browser — cùng mẫu
  P/W/X/Y/Z/AA/AB; trục metric khớp block đóng. Cờ
  `STABILIZE_SSD_AC` giữ trong source, mặc định **false**;
  BIDIR_AB/SUBPXQ_AA/SUBPX_P/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/
  AGGMEAN_W/MART_Q/R/S/T/U/V vẫn false (kiểm trực tiếp sau B
  — chỉ BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 TRONG dải rep B.**
  B main-only 17/17: static **2,0371** (neo 2,037 ± 0,001 ✓),
  stab10 18,9530/16,9770/14,9132 (mean **16,95 — trong dải
  rep B 16,69–19,46**), stab9v 16,46, bal 19,33, none 13,59.
  Loadavg mở đầu B 5,72/4,16/3,47. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 byte, md5
  42d07fbf09c5054e2bd685b06d8590fe. Tập HỢP chính parent/P4
  quyết (rep B-288 16,95 trong dải — đủ điều kiện cộng theo
  tiêu chí §14.2-286 (j) như B-286; HỢP chính 24 run/18,73
  trước khi cộng).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,046130 dB** ≤
  ngưỡng 0,055 (0/28 vượt); vid cửa dài max **0,059257 dB**
  ≤ 0,12 (0/14 vượt); dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — AC cả hai rep KHÔNG sạch (off < 18), B sạch.**
  AC rep1 off 8,10/stab10 5,92 (loại); AC rep2 off
  6,86/stab10 8,16 (loại); B off 20,31/stab10 8,83 =
  0,43× SẠCH. Vẫn KHÔNG ĐẠT 1,00×; pooled sạch script
  23 run/0,60 (nhãn cũ 261-273 trong script; 1 run B sạch
  mới đợt này — parent/P4 quyết cộng vào pooled chính).
- **Gate:** DECODE mở giữa AC rep1 lần đầu (probe main,
  marker lên 23:41:52Z, gate chặn ghi snapshot — exit 2,
  không merge/compare); GO ổn định quan sát 00:15:15Z, AC
  rep1 chạy lại TRỌN (all) sau GO. Không thấy W1 marker lần
  nào. Chi tiết §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AC — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AC = Q + SSD METRIC
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  MART_Q=true trong run AC, mọi cờ arm khác false. Chỉ đổi
  metric khớp block trong blockSad: SAD Σ|d| → SSD Σd²/16
  (chia 16 chỉ đổi thang, không đổi argmin; cắt sớm vẫn đúng
  vì số hạng không âm). Cùng block 20×18/bán kính ±12/bàn cờ
  5 block/trung vị nguyên. Khác aggregation W (gộp giữ
  nguyên), khác block-geometry X (kích thước/vị trí block giữ
  nguyên), khác sub-pixel/đối xứng (argmin nguyên một
  chiều). Cờ mới STABILIZE_SSD_AC mặc định false. Caveat ghi
  trước: meanBestSad đổi thang khi cờ bật (không caller dùng
  ngưỡng trên nó — kiểm grep); confidence/texture gate giữ
  nguyên.
- Bench offline trước prereg (frame thật shaky720 128×72, GT;
  bench-288-new): baseQ gap1 snap 11,63 m20140 20,56 drift
  14,7; **ssd gap1 snap 9,01 m20140 16,93 drift 8,8**; gap2
  snap 9,92 vs 18,44; gap3 17,44 vs 21,68; sparse7 snap 8,42
  = base; NHƯNG gap5 snap 16,96 tệ hơn base 11,71. Ứng viên
  loại: dense10 15,46, blur3 23,13, blur5 23,23, highpass
  149,73, grad 22,90, prior5/uniq95/uniq90/radius8 = base
  11,63, prior20 17,66, prior60 16,06, offsetHalf 15,79,
  clamp1/2 gap1 = base nhưng sparse7 tệ hơn hẳn. Caveat:
  tiền lệ estimator offline không chuyển thành MAE browser;
  gap5 offline tệ hơn là rủi ro thật.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 24 run 18,73; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60. B-verify
  kỳ vọng static 2,037 ± 0,001, stab10 trong dải 16,69–19,46.
  Tone ngưỡng 0,055 dB, vid 0,12 dB. FPS chỉ run sạch
  off ≥ 18 vào pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, baa76b74c56dc117eb32d5f71b0b86e5): thêm
   `STABILIZE_SSD_AC = false`, helper thuần
   `stabilizePixelMetricTerm`, blockSad dùng SSD Σd²/16 khi
   cờ bật (tắt = SAD y hệt cũ). `preview.tsx` KHÔNG đổi
   (md5 412344edcc43a690b4cb2f24641816d4 như đợt 287) nên
   không vào paths đợt này.
2. `apps/web/src/lib/stabilizePreview288P1.test.ts` mới,
   5 check: cờ AC/AB/AA/P/Z/Y/X/W/Q/R/S/T/U/V false; metric
   term SSD/SAD/mặc định; hỏng → 0; cờ tắt estimate nguyên
   (3,-2); dịch 0 → (0,0).
Trong các run AC script flip `STABILIZE_MART_Q=true` +
`STABILIZE_SSD_AC=true`; run B flip về false cùng các cờ arm
khác. Source cuối đã kiểm: mọi cờ arm false, MODE=frame,
STRIDE=2, md5 như trên.

## §3. Số đo arm AC
Bundle AC staging `index-psNE28oz.js` 1.863.329 byte, md5
9e722f22f8d4102f907b17ff56f8e819 (cả hai rep, build exit 0,
COPY_DIST=0 — không copy dist chung).
- **AC rep1 lần đầu bị DECODE chặn giữa probe main**
  (23:41:52Z, xem §7); chạy trọn sau GO 00:15:18–00:25:07Z
  (loadavg mở đầu main 5,08/2,92/2,26, seek 0,91/2,24/2,12):
  main+seek exit 0, merge 23 snapshot (main 15 + seek 8),
  compare 25 hàng, 1 INVALID shaky1080/bal tracked=7, 0
  INVALID chính stab. Static OLD **2,0368**. Stab10
  17,4763/20,1642/17,9359 (mean 18,53); stab15 mean 15,55;
  stab21 mean 18,34; bal mean 16,21; none 1,8606. FPS off
  8,10/stab10 5,92 (không sạch).
- **AC rep2 main-only** (00:25:14–00:30:31Z, loadavg mở đầu
  1,52/4,15/3,38): 17/17 pass, merge 15 snapshot. Static OLD
  **2,0369**. Stab10 21,1044/18,0083/16,9558 (mean 18,69);
  stab15 mean 17,96; stab21 mean 16,35; bal mean 16,41;
  none 16,8127. FPS off 6,86/stab10 8,16 (không sạch).
- **Pooled (means-288-p1.py, exit 0):** stab10 **18,61**
  (sd 1,64, khoảng 16,96–21,10, n=6), stab9v **17,57**
  (sd 2,46), bal 16,31, lệch rep 0,16. Đối chiếu tay:
  (55,5764 + 56,0685)/6 = 18,61 ✓.

## §4. B-verify / tone / FPS
- B main-only (00:30:33–00:33:59Z, loadavg mở đầu
  5,72/4,16/3,47): build exit 0, probe 17/17 pass, merge 15
  snapshot. Static 2,0371 (ĐẠT neo); stab10 mean 16,95
  (TRONG dải 16,69–19,46); stab15 mean 16,95; stab21 mean
  15,48; bal mean 19,33; stab9v 16,46; none 13,5879.
  FPS off 20,31/stab10 8,83 = 0,43× SẠCH.
- Tone a + b trên staging B (analyze/max exit 0): stereo max
  0,046130 dB ≤ 0,055; vid max 0,059257 dB ≤ 0,12; dropout
  [0,0]; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests288.sh`: test 288 5/5 PASS, hồi quy
  245–288, FAIL=0, TOTAL-OK-LINES 303.
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AC rep1/rep2, B); COPY_DIST=0.
  exp-traj288 exit 0 cả 3 run.

## §6. Lỗi kit (tự báo)
- Manifest probe không ghi martQ/ssdAC (chỉ ghi một số cờ
  cũ) — cờ run xác minh qua log consts của run288.sh (grep
  verify từng cờ trước build, exit 1 nếu sai), không qua
  manifest.
- Nhãn FPS sạch trong means script còn ghi "(261-273)"
  (chuỗi cũ trong kit) — số run sạch script in 23 gồm 1 run
  B sạch đợt này; báo riêng ở §0/§4.

## §7. Gate / boot (chi tiết để P3/T4 quét độc lập)
- AC rep1 lần đầu (23:39:49Z): DECODE marker lên giữa probe
  main, gate chặn ghi snapshot stab21-t2 lúc 23:41:52Z —
  probe exit 2, không merge/compare/hậu xử lý, scratch giữ
  nguyên (log run-AC-rep1-decode-blocked.log). Chỉ đọc
  marker chờ GO; GO ổn định (clear + kiểm lại sau 15 s)
  quan sát 00:15:15Z; AC rep1 chạy lại trọn 00:15:18Z.
- Boot cả đợt 23:34:27Z
  2111f9e5-5dac-460f-86ab-2495887b8207, không reboot giữa
  đợt (kiểm `uptime -s` + boot_id lúc đóng lane 00:36Z).
- Không thấy W1 marker trong mọi lần kiểm của lane. Mọi lệnh
  ghi đều có gate-check `|| exit 1` thật đứng trước.

## §8. File đổi / stage
Paths `phase9-round288-p1.txt` (NUL-delimited, 4 entry text,
không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview288P1.test.ts
- docs/PHASE9_ROUND288_P1_LIMITS.md
- docs/PHASE9_ROUND288_P1_LIMITS.md.done
Kit đo ở hidden_files/round288-p1/ (prereg, bench, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62. Arm
  đã bác: R (kernel), S (timing), T (zoom), U (shrinkage),
  V (span thu hẹp), W (gộp block inlier-mean), X (hình học
  block 26×20), Y (anchor re-anchoring — sát nhất, +0,15),
  Z (đa-baseline, +2,78), AA (sub-pixel trên Q, +1,80),
  AB (đối xứng fwd/bwd, +0,98), AC (metric SSD, +2,99 —
  trục metric khớp block đóng). Cờ AC giữ false; không bật
  Q/AC mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-288 16,95 TRONG dải 16,69–19,46 —
  parent/P4 quyết cộng (đủ điều kiện như B-286; HỢP chính
  24 run/18,73 trước khi cộng).
- FPS sạch đợt này: B 0,43× (1 run sạch mới); AC cả hai rep
  không sạch (off < 18).
