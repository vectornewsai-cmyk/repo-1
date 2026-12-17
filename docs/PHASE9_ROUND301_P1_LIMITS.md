# PHASE9_ROUND301_P1_LIMITS — P1-301 (Editing Core — H1 arm AP / B-verify / tone / FPS)

Đợt 301 mở 17:35:51Z 14/12/2026 (00:35:51 +07 15/12); FREEZE
19:35Z; hạn cứng 20:35Z. P1-301 (aggregate 300 §14.2 (q)(j)):
(1) H1 arm kế tiếp KHÁC trục aggregation (W 16,31), span (V
17,71), shrinkage (U 16,71), zoom/crop (T 17,00), timing
(S 16,10), kernel (R 15,68), block-geometry (X 16,73), anchor
(Y 15,77), multi-baseline (Z 18,40), sub-pixel (AA 17,42),
đối xứng estimator (AB 16,60), metric SSD (AC 18,61), dense
LK (AD 16,27), deadband (AE 16,90), phase-correlation (AF
16,52), DoG (AG 16,69), similarity-ECC (AH 16,43), Harris
(AI 17,70), census (AJ 17,04), Haar (AK 17,13), mặt nạ
residual (AL 16,55), kênh phụ median (AM 17,92), SGM
spatial-coherence (AN 16,52), NGF gradient-field (AO 16,87);
Q 15,62 tốt nhất cách bar 0,62; mọi cờ mặc định false, KHÔNG
bật Q; (2) B-verify (HỢP chính 29 run/18,55, loại B-283/
B-287/B-289/B-290/B-292/B-294/B-295/B-297/B-299/B-300);
(3) tone + FPS, tránh cửa DECODE/W1; tự khai process redirect
stdout. PREREGISTRATION trong kit (round301-p1/PREREG-301.md)
TRƯỚC run browser đầu tiên (sau bench offline). Mọi ghi
gate-check mọi đường marker (gate301.sh: 20 đường DECODE/W1 ×
ACTIVE/MEASURING gồm round301-t4 + find maxdepth 2)
`|| exit 1` cùng lệnh ghi, kể cả append bench và lần ghi
LIMITS này; run nặng chỉ sau DECODE GO. Boot đầu đợt:
uptime -s 17:35:05Z, boot_id
45de28aa-6886-4573-a7c3-df7a22ea6c15; reboot giữa đợt
18:28:09Z, boot_id 22840421-c113-4522-8c1c-c073a40d7d8c
(AP rep2 chạy lại trọn trên boot mới, không chọn lọc).
Gate CLEAR 17:37–17:40Z (clone kit/bench-301/301b), DECODE
marker 17:40:54Z — lane dừng mọi ghi, poll read-only; GO bền
vững 18:13:46–18:14:16Z (4 CLEAR liên tiếp) rồi mới
bench-301c/prereg/patch/test/tsc/AP rep1 18:17:14Z.

## §0. Verdict (ĐÓNG ~18:42Z — P1-301, trước FREEZE)

- **Arm AP (Q + DIVISIVE NORMALIZATION r=8 eps=10 scale=32,
  trục chuẩn hóa tương phản cục bộ phi tuyến) — BÁC theo
  prereg. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.** Pooled
  OLD stab10 **17,42** (sd 1,48, khoảng 15,19–18,89, n=6 —
  rep1 mean 17,40, rep2 mean 17,44) vs bar ≤15 (cách 2,42),
  vs Q 15,62 (**+1,80**). stab9v **17,79** (sd 2,24) — tệ
  hơn Q 15,54 (+2,25); bal 14,99. Validity: rep1 **1 INVALID
  ngoài slot chính** (bal-t1 tracked 7; stab10 3/3 hợp lệ,
  seek 0 INVALID), rep2 main-only 15/15, 0 INVALID;
  **INVALID chính = 0, trong trần 1 đã đăng ký**. Theo
  prereg pooled ≥ Q → **BÁC**: divisive-norm offline gap1/
  gap2 tốt hơn base (snap 11,63 → 9,61, m20140 20,56 →
  16,66; gap2 18,44/21,38 → 10,82/13,49) không chuyển
  thành MAE browser — đúng caveat tiền lệ AD/AH/AI/AJ/AK/
  AL/AM/AN/AO đã đăng ký trước; search rep1 34,11 ms/lần
  (off 9,32, tải nặng), rep2 8,00 ms/lần. Trục divisive-
  normalization r8 eps10 scale32 đóng ở dạng này. Cờ
  `STABILIZE_DIVNORM_AP` giữ trong source, mặc định
  **false**; NGF_AO/SGM_AN/MEDFILT_AM/FGMASK_AL/HAAR_AK/
  CENSUS_AJ/HARRIS_AI/ECC_AH/DOG_AG/PHASE_AF/DEADBAND_AE/
  LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/
  BIGBLOCK_X/AGGMEAN_W/MART_Q vẫn false (kiểm trực tiếp sau
  B — chỉ BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 NGOÀI dải rep B (cao).**
  B main-only 15/15, 0 INVALID: static **2,0369** (neo
  2,037 ± 0,001 ✓), stab10 27,4649/18,1979/17,4446 (mean
  **21,04 — NGOÀI dải rep B 16,69–19,46, vượt trần 1,58,
  KHÔNG đủ điều kiện cộng HỢP chính 29 run/18,55 theo tiêu
  chí đã đăng ký, parent/P4 quyết cuối**), stab9v 19,45, bal
  19,55, none 2,07. Bundle staging B `index-Dv4FYc5Y.js`
  1.863.604 byte, md5 42d07fbf09c5054e2bd685b06d8590fe
  (trùng tên/md5 bundle B đợt 288–300 — code AP bị
  tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,049177 dB**
  ≤ ngưỡng 0,055 (0/28 vượt); vid cửa dài max ngoài cửa sổ
  đầu **0,066384 dB** ≤ 0,12 (0/14); loop-wrap 0; UI 5/5 cả
  hai lần.
- **FPS — 1 run sạch mới (AP rep2), AP rep1/B không sạch.**
  AP rep1 off 9,32/stab10 2,34 (off < 18, loại); AP rep2
  off 24,36/stab10 6,78 **SẠCH tỉ lệ 0,28**; B off
  12,41/stab10 7,52 (loại). Pooled sạch script 37 run/0,56
  (nhãn cũ "261-273" trong kit, gồm AP-301 sạch 0,28;
  parent/P4 quyết pooled chính). Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** clone kit/bench-301/301b 17:37–17:40Z khi CLEAR;
  marker 17:40:54Z–~18:12Z lane không ghi/run (poll
  read-only); GO bền vững 18:13:46Z; bench-301c/prereg/
  patch/test/tsc 18:14–18:16Z; AP rep1 18:17:14Z; reboot
  18:28:09Z giết AP rep2 lần đầu giữa build, chạy lại trọn
  18:29:08Z; không marker W1/DECODE nào hiện trong các run
  AP rep1/rep2/B/tone theo kiểm của lane (mọi gate-check
  trong run CLEAR, FLAG-HIEN = 0 cả 3 log). Chi tiết §7 —
  P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm AP — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AP = Q + DIVISIVE NORMALIZATION
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AP như các arm trước), mọi cờ arm khác false. Chỉ đổi
  estimateTranslation: dn(x)=128+32·(x−mean17×17(x))/
  (std17×17(x)+10) cả hai khung (ảnh tích phân), rồi
  block-matching SAD nguyên vẹn trên dn, cùng 5 block bàn
  cờ 20×18, gộp trung vị + confidence như cũ, texture luma
  gốc < 1,0 → (0,0) confidence 0. Cờ mới
  STABILIZE_DIVNORM_AP mặc định false, RADIUS=8, EPS=10,
  SCALE=32. Khác mọi trục đã đóng: chuẩn hóa tương phản cục
  bộ phi tuyến (chia std cục bộ) — không lọc tuyến tính
  DoG/Haar/median, không hướng gradient NGF, không census,
  không metric SSD, không điều hòa không gian SGM.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-301/301b/301c): baseQ gap1 snap 11,63 m20140
  20,56 drift 14,7, gap2 18,44/21,38, gap5 11,71/17,69;
  **dn_r8e10s32 gap1 9,61/16,66 drift 12,1, sparse7
  8,42/9,03, gap2 10,82/13,49, gap3 20,70/27,33, gap5
  11,71/17,69**. Biến thể loại: joint5/trim/trunc/charb/
  ZNCC/pyramid(=base)/HOG/texWMed(=base)/log/sqrt/gamma/
  trend/OU tệ hoặc bằng base; chroma1 gap1 m 16,86 (cần
  plumbing RGBA qua preview, không chọn); gainOffset gap1
  9,61/16,36 gap2 13,42/16,33 (gần họ ECC/ZNCC, không
  chọn); dn r4e20 gap1 9,01/17,08 nhưng gap2 base; dn
  r7/r9/r10/r12 tệ gap1; aux luma tệ hơn dn-only.
  Caveat: tiền lệ AD/AH/AI/AJ/AK/AL/AM/AN/AO offline tốt
  browser bác; r=8 nhạy, nguy cơ overfit bench; chi phí
  ảnh tích phân + chia mỗi pixel.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 29 run 18,55; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52; AG 16,69; AH 16,43;
  AI 17,70; AJ 17,04; AK 17,13; AL 16,55; AM 17,92;
  AN 16,52; AO 16,87. B-verify kỳ vọng static 2,037 ±
  0,001, stab10 trong dải 16,69–19,46. Tone ngưỡng
  0,055 dB, vid 0,12 dB. FPS chỉ run sạch off ≥ 18 vào
  pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, 9749f9a1005bd83532ca205580da4c73): thêm
   `STABILIZE_DIVNORM_AP = false`,
   `STABILIZE_DIVNORM_AP_RADIUS = 8`,
   `STABILIZE_DIVNORM_AP_EPS = 10`,
   `STABILIZE_DIVNORM_AP_SCALE = 32`, helper thuần
   `stabilizeDivNormFrame` (ảnh tích phân), nhánh AP trước
   NGF_AO trong wrapper estimateTranslation (texture luma
   gốc < 1,0 → (0,0) confidence 0; dn null → fallback
   block cũ); cờ tắt = hành vi cũ. Preview.tsx KHÔNG đổi
   (md5 0160a9e2 giữ nguyên).
2. `apps/web/src/lib/stabilizePreview301P1.test.ts` mới, 5
   check: cờ AP + mọi cờ arm cũ false, r/eps/scale; khung
   hằng → dn 128, hỏng → null; bất biến gain/offset xấp xỉ
   khi eps nhỏ; dn + block-matching khôi phục dịch (3,−2)
   blocksUsed 5; cờ tắt estimate nguyên (3,−2).
Trong các run AP script flip `STABILIZE_DIVNORM_AP=true`
(MART_Q=true, NGF_AO/SGM_AN/MEDFILT_AM/FGMASK_AL/HAAR_AK/
CENSUS_AJ/HARRIS_AI/PHASE_AF=false cưỡng chế); run B flip
về false cùng các cờ arm khác. Source cuối đã kiểm: mọi cờ
arm false, MODE=frame, STRIDE=2, md5 như trên.

## §3. Số đo arm AP
Bundle AP staging `index-BZ6XtQM1.js`, 1.864.301 byte
(build exit 0, COPY_DIST=0 — không copy dist chung).
- **AP rep1 all** (chạy sau GO 18:17:14Z, xong
  ~18:27:26Z): **1 INVALID ngoài slot chính** (bal-t1
  tracked 7), seek 0 INVALID. Static OLD **2,0368**.
  Stab10 15,1891/18,6904/18,3160 (mean 17,40); stab15 mean
  16,49; stab21 mean 17,55; bal mean 17,16 (2 slot); none
  13,59. FPS off 9,32/stab10 2,34 (không sạch); search
  34,11 ms/lần dưới tải.
- **AP rep2 main-only** (lần đầu 18:27:38Z bị reboot
  18:28:09Z giết giữa build — log giữ ở
  run-AP-rep2-reboot.log; chạy lại trọn 18:29:08Z trên boot
  22840421, xong ~18:33:23Z): 15/15, 0 INVALID. Static OLD
  **2,0371**. Stab10 mean 17,44; stab15 mean 19,27;
  stab21 mean 18,57; bal mean 13,54; none 2,07. FPS off
  24,36/stab10 6,78 (**SẠCH tỉ lệ 0,28**); search
  8,00 ms/lần.
- **Pooled (means-301-p1.py, exit 0):** stab10 **17,42**
  (sd 1,48, khoảng 15,19–18,89, n=6), stab9v **17,79**
  (sd 2,24), bal 14,99.

## §4. B-verify / tone / FPS
- B main-only (xong ~18:38:33Z): build exit 0, probe
  15/15, 0 INVALID. Static 2,0369 (ĐẠT neo); stab10 mean
  21,04 (**NGOÀI dải 16,69–19,46 — KHÔNG đủ điều kiện cộng
  HỢP**, parent/P4 quyết); stab15 mean 17,78; stab21 mean
  19,52; bal mean 19,55; stab9v 19,45; none 2,07. FPS off
  12,41/stab10 7,52 (không sạch).
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,049177 dB ≤ 0,055; vid max ngoài cửa sổ đầu
  0,066384 dB ≤ 0,12; loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests301.sh`: exit 0, hồi quy 245–301
  PASS, TOTAL-OK-LINES 358 (log tests301.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AP rep1/rep2, B); COPY_DIST=0.
  merge/compare/exp-traj/compare-OLD exit 0 cả 3 run;
  compare-seek AP exit 1 cả hai rep (kit SCRATCH còn trỏ
  headed-parity-runAO-retry1 — lỗi kit tự báo §6), sửa
  SCRATCH → runAP-retry1 rồi chạy lại: exit 0 (probe main
  AP rep1 exit 1 do INVALID bal-t1 — kết quả đo hợp lệ,
  không phải gate).

## §6. Lỗi kit / ứng viên (tự báo)
- **Mọi ghi đợt này đều có gate-check `|| exit 1` trong
  cùng lệnh** (clone kit, bench-301/301b/301c, adapt kit,
  prereg, patch, test, run, tone, means, LIMITS); không lần
  ghi nào thiếu gate-check theo kiểm của lane. Marker hiện
  17:40:54Z–~18:12Z lane không ghi/run — chờ GO bền vững;
  lần ghi bench-301c đầu tiên 17:40:54Z bị gate chặn đúng
  (exit 1, không ghi gì), viết lại sau GO.
- **Reboot giữa đợt 18:28:09Z** (boot 45de28aa →
  22840421) giết AP rep2 lần đầu giữa build; chạy lại trọn
  rep2 trên boot mới, log lần đầu giữ ở
  run-AP-rep2-reboot.log, không chọn lọc số đo.
- compare-seek AP SCRATCH còn runAO-retry1 khi clone kit
  (adapt bỏ sót), exit 1 ENOENT cả hai rep; đã sửa +
  chạy lại exit 0 trên retry1 (rep1). Means nhãn FPS sạch
  còn ghi "(261-273)" 37 run/0,56 (chuỗi cũ, gồm AP-301
  sạch 0,28). Tone SUFFIX env vẫn là PAN294_SUFFIX
  (legacy, đã dùng đúng tên). Manifest probe không ghi
  divnormAP (chỉ ghi một số cờ cũ) — cờ run xác minh qua
  log consts của run301.sh (grep verify từng cờ trước
  build, exit 1 nếu sai).
- **B-301 stab10 21,04 ngoài dải** — tự khai KHÔNG đủ điều
  kiện cộng HỢP chính theo tiêu chí đã đăng ký, parent/P4
  quyết cuối. **AP rep1 INVALID bal-t1** (ngoài slot
  chính) — tự khai, không chạy lại chọn rep.

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Clone kit/bench-301/301b 17:37–17:40Z khi gate CLEAR
  (mọi ghi gate-check `|| exit 1` cùng lệnh); DECODE marker
  17:40:54Z, lane dừng mọi ghi, poll read-only tới GO bền
  vững 18:13:46–18:14:16Z (4 CLEAR liên tiếp); bench-301c
  18:14:32Z, prereg 18:14:53Z, patch 18:15:04Z, test
  18:15:26Z, tests 18:15:32Z, tsc 18:15:47Z (exit 0), AP
  rep1 18:17:14Z. Reboot 18:28:09Z giữa AP rep2 lần đầu;
  rep2 chạy lại 18:29:08Z, B 18:33:46Z, tone 18:38:38Z.
  Không marker W1/DECODE nào hiện trong các run AP/B/tone
  theo kiểm của lane; mọi gate-check trong run CLEAR,
  FLAG-HIEN = 0.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution và không pipeline tee. Mọi
  redirect đều foreground và kết thúc trước lần kiểm gate
  tiếp theo: bench-301 (17:38:36Z, >bench-301-out.txt
  2>bench-301-err.txt), bench-301b (17:40:04Z), poll chờ
  GO là vòng sleep+gate read-only (stdout vòng poll không
  redirect file; gate-check >/dev/null trong vòng),
  bench-301c (18:14:32Z), tests (18:15:32Z), tsc
  (18:15:47Z), AP rep1 (18:17:14–~18:27:26Z,
  >run-AP-rep1.log; bên trong build/merge/compare/
  exp-traj/compare-OLD redirect foreground từng bước +
  watcher watch-flag301 chạy nền và bị kill+wait sau mỗi
  probe — watcher chỉ ghi khi marker hiện, log probe
  không có FLAG-HIEN), AP rep2 lần đầu (18:27:38Z, bị
  reboot giết giữa build, log run-AP-rep2-reboot.log),
  AP rep2 chạy lại (18:29:08–~18:33:23Z), compare-seek
  chạy lại (18:33:33Z exit 0), B (18:33:46–~18:38:33Z),
  tone pan a (18:38:38Z), pan b (18:39:38Z), analyze/max
  (18:40:30Z), means (18:40:38Z exit 0). Khi marker hiện
  17:40:54Z, KHÔNG process redirect nào của lane còn sống
  (bench-301b xong trước đó; poll chờ GO không redirect
  file ghi).
- Boot lúc đóng lane: uptime -s 18:28:09Z
  22840421-c113-4522-8c1c-c073a40d7d8c.

## §8. File đổi / stage
Paths `phase9-round301-p1.txt` (NUL-delimited, 4 entry
text, không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview301P1.test.ts
- docs/PHASE9_ROUND301_P1_LIMITS.md
- docs/PHASE9_ROUND301_P1_LIMITS.md.done
LIMITS cũng nộp tại hidden_files/round301-p1/P1_LIMITS.md
(+ P1_LIMITS.md.done) theo brief đợt 301; kit đo ở
hidden_files/round301-p1/ (prereg, bench out, log, means,
tone) — không vào paths. KHÔNG push, không release/tag.

## §9. Bàn giao
- H1 VẪN MỞ. Q 15,62 vẫn tốt nhất, cách bar ≤15 là 0,62.
  Arm đã bác: R (kernel), S (timing), T (zoom), U
  (shrinkage), V (span thu hẹp), W (gộp block inlier-mean),
  X (hình học block 26×20), Y (anchor re-anchoring — sát
  nhất, +0,15), Z (đa-baseline, +2,78), AA (sub-pixel trên
  Q, +1,80), AB (đối xứng fwd/bwd, +0,98), AC (metric SSD,
  +2,99), AD (Lucas–Kanade toàn cục, +0,65), AE
  (correction deadband 0,2px, +1,28), AF (phase
  correlation FFT, +0,90), AG (DoG high-pass 9×9, +1,07),
  AH (ECC similarity 64×36, +0,81), AI (Harris sparse
  top-40/patch 9×9, +2,08), AJ (census 5×5 Hamming,
  +1,42 pooled n=4), AK (Haar wavelet detail ký dấu,
  +1,51 pooled n=6), AL (residual foreground masking
  1,1×, +0,93 pooled n=6, INVALID chính 2), AM (kênh phụ
  median3×3 trọng số 1, +2,30 pooled n=6, INVALID chính 1),
  AN (SGM chain-DP λ=200 L1, +0,90 pooled n=5, INVALID
  chính 1), AO (NGF eps200 w40, +1,25 pooled n=5, INVALID
  chính 1), AP (divisive normalization r8 eps10 scale32,
  +1,80 pooled n=6, INVALID chính 0 — trục chuẩn hóa tương
  phản cục bộ đóng ở dạng này; caveat tiền lệ
  AD/AH/AI/AJ/AK/AL/AM/AN/AO đã đăng ký trước là lời giải
  thích nhất quán; search 8,00 ms/lần rep2). Cờ AP giữ
  false; không bật Q/AP mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-301 21,04 NGOÀI dải
  16,69–19,46 — KHÔNG đủ điều kiện cộng theo tiêu chí đã
  đăng ký (HỢP chính giữ 29 run/18,55 nếu không cộng),
  parent/P4 quyết (B-283/B-287/B-289/B-290/B-292/B-294/
  B-295/B-297/B-299/B-300 đã loại trước).
- FPS sạch đợt này: 1 run sạch mới AP-301 rep2 (off
  24,36, tỉ lệ 0,28; AP rep1 off 9,32, B off 12,41 — cả
  hai loại); pooled script nhãn cũ 37 run/0,56 gồm AP-301,
  parent/P4 quyết pooled chính.
