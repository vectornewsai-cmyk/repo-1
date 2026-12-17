# PHASE9_ROUND296_P1_LIMITS — P1-296 (Editing Core — H1 arm AK / B-verify / tone / FPS)

Đợt 296 mở 23:35:51Z 13/12/2026 (06:35:51 +07 14/12); FREEZE
01:35Z; hạn cứng 02:35Z. P1-296 (aggregate 295 §14.2 (j),(q)):
(1) H1 arm kế tiếp KHÁC trục aggregation (W 16,31), span (V
17,71), shrinkage (U 16,71), zoom/crop (T 17,00), timing
(S 16,10), kernel (R 15,68), block-geometry (X 16,73), anchor
(Y 15,77), multi-baseline (Z 18,40), sub-pixel (AA 17,42),
đối xứng estimator (AB 16,60), metric khớp block (AC 18,61),
dense optical flow LK (AD 16,27), deadband shaping (AE
16,90), phase-correlation (AF 16,52), biểu-diễn-DoG (AG
16,69), similarity-ECC (AH 16,43), điểm đặc trưng thưa Harris
(AI 17,70), biểu diễn census (AJ 17,04); Q 15,62 tốt nhất
cách bar 0,62; mọi cờ mặc định false, KHÔNG bật Q; (2)
B-verify (HỢP chính 27 run/18,61, loại
B-283/B-287/B-289/B-290/B-292/B-294/B-295); (3) tone + FPS,
tránh cửa DECODE/W1; tự khai process redirect stdout.
PREREGISTRATION viết trong kit (round296-p1/PREREG-296.md)
TRƯỚC run browser đầu tiên (sau bench offline, trước DECODE
marker). Mọi ghi gate-check mọi đường marker (gate296.sh:
20 đường DECODE/W1 × ACTIVE/MEASURING gồm round296-t4 + find
maxdepth 2) `|| exit 1` cùng lệnh ghi, kể cả lần ghi LIMITS
này — TRỪ MỘT lần tự khai ở §6; run nặng chỉ sau DECODE GO.
Boot đầu đợt: uptime -s 23:35:08Z 13/12, boot_id
1e9f2640-91b8-4579-b140-72df87a49d6c; DECODE marker hiện
giữa build AK lần đầu (gate BLOCKED 23:42:47Z) → GO/gate
CLEAR 00:13:47Z; reboot trong lúc chờ GO: boot lúc đóng
uptime -s 00:13:17Z, boot_id
056eaa41-7eae-42a8-8e18-42232f0e93e5 (kiểm trực tiếp; mọi
run AK/B/tone trên boot mới).

## §0. Verdict (ĐÓNG ~00:36Z — P1-296, trước FREEZE)

- **Arm AK (Q + Haar wavelet detail ký dấu LH/HL, trục
  subband wavelet) — BÁC theo prereg. H1 VẪN MỞ, Q 15,62
  vẫn là arm tốt nhất.** Pooled OLD stab10 **17,13** (sd
  0,63, khoảng 16,33–17,76, **n=6** — rep1 mean 17,44,
  rep2 mean 16,83) vs bar ≤15 (cách 2,13), vs Q 15,62
  (**+1,51**). stab9v **17,00** (sd 2,35) — tệ hơn Q
  15,54 (+1,46); bal 16,86. Validity: rep1 all merge 23
  snapshot (main 15 + seek 8), **1 INVALID main**
  (bal-t1 tracked 6) + shaky1080/bal INVALID seek
  (tracked 5); rep2 main-only 15/15, 0 INVALID; INVALID
  chính = 1 (đúng trần). Theo prereg pooled ≥ Q →
  **BÁC**: Haar offline gap1 tốt hơn base rõ (snap 11,63
  → 9,10, m20140 20,56 → 13,44) không chuyển thành MAE
  browser — đúng caveat tiền lệ AD/AH/AI/AJ đã đăng ký
  trước, kèm chi phí search Haar 35,73 ms/lần rep2
  (59,02 rep1 dưới tải) vs block B 9,71 ms/lần; trục
  subband wavelet đóng ở dạng Haar 2×2 trọng số 0,5 này.
  Cờ `STABILIZE_HAAR_AK` giữ trong source, mặc định
  **false**; CENSUS_AJ/HARRIS_AI/ECC_AH/DOG_AG/PHASE_AF/
  DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/
  ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q vẫn false (kiểm trực
  tiếp sau B — chỉ BLUR_HALF_RES=true như cũ).
- **B-verify — ĐẠT neo static; stab10 TRONG dải rep B.**
  B main-only 15/15, 0 INVALID: static **2,0368** (neo
  2,037 ± 0,001 ✓), stab10 20,0745/17,8672/16,6762 (mean
  **18,21 — TRONG dải rep B 16,69–19,46, đủ điều kiện
  cộng theo tiêu chí đã đăng ký; HỢP chính 27 run/18,61
  ứng viên thành 28 run, parent/P4 quyết cuối**), stab9v
  17,27, bal 17,66, none 13,69. Bundle staging B
  `index-Dv4FYc5Y.js` 1.863.604 byte, md5
  42d07fbf09c5054e2bd685b06d8590fe (trùng tên/md5 bundle B
  đợt 288–295 — code AK bị tree-shake khi cờ false).
- **Tone — ĐẠT (2 lần a/b trên staging B Dv4FYc5Y, cổng
  5393/5394).** Stereo max ngoài cửa sổ đầu **0,047060 dB**
  ≤ ngưỡng 0,055; vid cửa dài max ngoài cửa sổ đầu
  **0,041486 dB** ≤ 0,12 (gồm cửa sổ đầu cùng giá trị);
  loop-wrap 0; UI 5/5 cả hai lần.
- **FPS — 1 run sạch mới, tỉ lệ 0,34×.** AK rep1 off
  8,99/stab10 3,09 (loại, off < 18); AK rep2 off
  9,54/stab10 7,40 (loại); B off 18,04/stab10 6,15 =
  0,34× (SẠCH, sát ngưỡng off ≥ 18). Pooled sạch script
  32 run/0,59 (nhãn script còn ghi "(261-273)" — chuỗi cũ
  trong kit; parent/P4 quyết pooled chính). Vẫn KHÔNG ĐẠT
  1,00×.
- **Gate:** bench/prereg/patch/test/tsc 23:37–23:41Z khi
  gate CLEAR; build AK lần đầu xong 23:42Z thì gate
  BLOCKED (DECODE-MEASURING cả 3 đường
  repo-1/hidden_files//tmp), lane dừng mọi ghi, poll
  read-only tới GO 00:13:47Z (reboot 00:13:17Z trong lúc
  chờ, boot mới); AK rep1 chạy lại 00:14:12Z; không
  marker W1/DECODE nào hiện trong các run AK rep1/rep2/
  B/tone theo kiểm của lane. Chi tiết §7 — P3/T4 quét độc
  lập quyết cuối.

## §1. PREREGISTRATION arm AK — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm AK = Q + HAAR WAVELET DETAIL KÝ DẤU
- Nền Q nguyên vẹn: MODE=frame, STRIDE=2, STRIDE1=true,
  NO_DELAY=true, MIN_TRACKED=8, khổ ước lượng 128×72,
  smoothed martingale-centered span 2W (MART_Q=true trong
  run AK như W/X/Y/Z/AA/AB/AC/AD/AF/AG/AH/AI/AJ), mọi cờ
  arm khác false. Chỉ đổi estimateTranslation: cost block
  = SAD luma + 0,5*(|ΔLH| + |ΔHL|) trên chi tiết Haar ký
  dấu 2×2 (LH = ((a+c)−(b+d))/2+128, HL =
  ((a+b)−(c+d))/2+128 tại mỗi pixel, biên hàng/cột cuối
  = 128), 5 block bàn cờ 20×18 như cũ, gộp trung vị +
  confidence agree/blocks như cũ, texture < 1,0 → (0,0)
  confidence 0. Cờ mới STABILIZE_HAAR_AK mặc định false.
  Khác mọi trục đã đóng: subband wavelet tách cạnh
  ngang/dọc thang 2px, không aggregation/metric-trên-luma/
  flow/điểm thưa/shaping/high-pass-tuyến-tính/census nào.
- Bench offline trước prereg (frame thật shaky720 128×72,
  GT; bench-296/296b): baseQ gap1 snap 11,63 m20140 20,56
  drift 14,7, sparse7 8,42/9,03; **haarSigned gap1 snap
  9,10 m20140 13,44 drift 9,6, sparse7 8,42/8,97, gap2
  18,05/22,05, gap3 21,68/28,39, gap5 11,71/17,69** —
  gap1 tốt hơn base rõ, sparse7 ngang, gap2/3/5 ngang/tệ
  hơn base. Biến thể loại: prior5 = base, prior20/50/100/
  200 tệ gap1; trunc8/16/32 tệ; haar-only 9,01/17,55
  nhưng gap2 168,34; haarW0.25 11,63/20,81; haarW0.5
  9,01/16,66; haarW1 9,01/16,66; haarW2 9,01/16,33 (chọn
  haarSigned m20140 tốt nhất); chroma0.5/1/2, chromaOnly,
  gradSign, meanSub tệ hơn hoặc cần plumbing màu. Caveat:
  tiền lệ AD/AH/AI/AJ offline tốt nhưng browser bác;
  gap2 tệ hơn base; chi phí 2 transform Haar + cost 3
  kênh/block — đã đăng ký trước.

### §1.2 Tiêu chí phán (đăng ký trước)
- ĐẠT bar: pooled OLD stab10 ≤ 15 và INVALID ≤ 1.
- TỐT HƠN Q: pooled stab10 < 15,62, stab9v ≤ 15,54,
  INVALID ≤ 1.
- BÁC: pooled stab10 ≥ 15,62. Chưa đạt bar thì H1 vẫn mở.
- Pooled n=6: rep1 all + rep2 main-only; không chọn rep.
- Neo: B HỢP chính 27 run 18,61; Q 15,62 (stab9v 15,54);
  R 15,68; S 16,10; T 17,00; U 16,71; V 17,71; W 16,31;
  X 16,73; Y 15,77; Z 18,40; AA 17,42; AB 16,60; AC 18,61;
  AD 16,27; AE 16,90; AF 16,52; AG 16,69; AH 16,43;
  AI 17,70; AJ 17,04. B-verify kỳ vọng static 2,037 ±
  0,001, stab10 trong dải 16,69–19,46. Tone ngưỡng
  0,055 dB, vid 0,12 dB. FPS chỉ run sạch off ≥ 18 vào
  pooled sạch.

## §2. Patch source
1. `apps/web/src/lib/stabilizePreview.ts` (md5 sau, mọi cờ
   arm false, 4f358cd16f51ba8fa65827255ddf9313): thêm
   `STABILIZE_HAAR_AK = false`, helper thuần
   `stabilizeHaarDetail` + `stabilizeHaarTranslation`,
   nhánh AK trước CENSUS_AJ trong wrapper
   estimateTranslation (texture < 1,0 → (0,0) confidence
   0; Haar null → fallback block cũ); cờ tắt = hành vi
   cũ. Preview.tsx KHÔNG đổi đợt này.
2. `apps/web/src/lib/stabilizePreview296P1.test.ts` mới, 5
   check: cờ AK + mọi cờ arm cũ false; Haar khôi phục
   dịch (3,−2) đúng blocksUsed=5; detail phẳng = 128,
   cạnh dọc LH = −72/HL = 128, hỏng → null; không dịch →
   (0,0) cost 0, hỏng → null; cờ tắt estimate nguyên
   (3,−2).
Trong các run AK script flip `STABILIZE_HAAR_AK=true`
(MART_Q=true, CENSUS_AJ/HARRIS_AI/PHASE_AF=false cưỡng
chế); run B flip về false cùng các cờ arm khác. Source
cuối đã kiểm: mọi cờ arm false, MODE=frame, STRIDE=2,
md5 như trên.

## §3. Số đo arm AK
Bundle AK staging `index-BvJHQO87.js` 1.864.708 byte, md5
c0e4408f9a13630627c8e767233fc161 (cả hai rep, build exit
0, COPY_DIST=0 — không copy dist chung).
- **AK rep1 all** (chạy sau GO 00:14:12Z, xong
  00:24:14Z): merge 23 snapshot (main 15 + seek 8),
  **1 INVALID main** (bal-t1 tracked 6) + shaky1080/bal
  INVALID seek (tracked 5). Static OLD **2,0376**. Stab10
  17,6903/17,2002/17,4235 (mean 17,44); stab15 mean
  16,84; stab21 mean 17,92; bal mean 16,20 (2/3 hợp lệ);
  none 2,07. FPS off 8,99/stab10 3,09 (không sạch);
  search Haar 59,02 ms/lần dưới tải.
- **AK rep2 main-only** (xong 00:29:35Z): 15/15, 0
  INVALID, merge 15 snapshot. Static OLD **2,0375**.
  Stab10 17,7583/16,3289/16,3949 (mean 16,83); stab15
  mean 14,97; stab21 mean 17,99; bal mean 17,30; none
  20,74. FPS off 9,54/stab10 7,40 (không sạch); search
  Haar 35,73 ms/lần.
- **Pooled (means-296-p1.py, exit 0):** stab10 **17,13**
  (sd 0,63, khoảng 16,33–17,76, **n=6**), stab9v **17,00**
  (sd 2,35), bal 16,86. Đối chiếu tay:
  (17,6903+17,2002+17,4235+17,7583+16,3289+16,3949)/6 =
  17,13 ✓.

## §4. B-verify / tone / FPS
- B main-only (xong 00:33:25Z): build exit 0, probe
  15/15, 0 INVALID, merge 15 snapshot. Static 2,0368
  (ĐẠT neo); stab10 mean 18,21 (**TRONG dải 16,69–19,46
  — đủ điều kiện cộng HỢP**); stab15 mean 16,76; stab21
  mean 16,85; bal mean 17,66; stab9v 17,27; none 13,69.
  FPS off 18,04/stab10 6,15 = 0,34× SẠCH.
- Tone a + b trên staging B (analyze/max exit 0): stereo
  max 0,047060 dB ≤ 0,055; vid max ngoài cửa sổ đầu
  0,041486 dB ≤ 0,12; loop-wrap 0; UI 5/5 + 5/5.

## §5. Kiểm chứng độc lập
- Unit tests `run-tests296.sh`: exit 0, hồi quy 245–296,
  TOTAL-OK-LINES 338, FAIL=0 (log tests296.log).
- `tsc --noEmit` trong apps/web: exit 0.
- Build exit 0 cả 3 run (AK rep1/rep2, B) + build AK lần
  đầu bị gate chặn sau build (không probe); COPY_DIST=0.
  merge/compare/compare-OLD/exp-traj/compare-seek exit 0
  cả 3 run (probe main AK rep1 exit 1 do 1 INVALID —
  kết quả đo hợp lệ, không phải gate).

## §6. Lỗi kit (tự báo)
- **Một lần ghi KHÔNG gate-check cùng lệnh:** append bench
  candidates vào bench-296.mjs (~23:37Z) chạy không có
  `gate296.sh || exit 1` trong cùng lệnh (gate đã CLEAR
  23:37:15Z ở lệnh ngay trước, kiểm lại CLEAR 23:37:30Z
  ngay sau; không marker nào hiện trong khoảng đó theo
  kiểm của lane) — tự khai để P3/T4 phán, không hồi tố.
- Bench lần đầu exit 1 (head -60 cắt giữa hàm census của
  bench-295, SyntaxError) + lần hai exit 1 (dòng sót
  census) — đã sửa, chạy lại exit 0; số bench cuối không
  bị ảnh hưởng.
- Kit chép từ 295: means cần thêm H295/AK/296 (đã vá
  trước khi chạy, exit 0 lần đầu); compare-seek AK còn
  trỏ runAJ (đã sửa runAJ→runAK trước run); tone SUFFIX
  env vẫn là PAN294_SUFFIX (legacy, đã dùng đúng tên);
  tone/web/dist dựng từ staging B đợt này. Nhãn FPS sạch
  còn ghi "(261-273)" (chuỗi cũ); pooled script 32
  run/0,59 gồm 1 run sạch mới đợt này (B 0,34×).
- Manifest probe không ghi haarAK (chỉ ghi một số cờ cũ)
  — cờ run xác minh qua log consts của run296.sh (grep
  verify từng cờ trước build, exit 1 nếu sai), không qua
  manifest.
- Build AK lần đầu (23:41:17Z) bị DECODE gate chặn sau
  build, trước probe — không snapshot nào sinh; rep1
  chạy lại nguyên vẹn sau GO, không chọn rep.

## §7. Gate / boot / process redirect (chi tiết để P3/T4 quét)
- Bench/prereg/patch/test/tsc 23:37–23:41Z khi gate CLEAR
  (mọi ghi gate-check `|| exit 1` cùng lệnh, trừ lần tự
  khai §6); AK rep1 lần đầu 23:41:17Z build xong thì gate
  BLOCKED 23:42:47Z (DECODE-MEASURING cả 3 đường
  repo-1/hidden_files//tmp), lane dừng mọi ghi, poll
  read-only tới GO: gate CLEAR 00:13:47Z rồi mới AK rep1
  chạy lại 00:14:12Z. Reboot trong lúc chờ (boot
  1e9f2640 → 056eaa41, uptime -s 00:13:17Z). Không marker
  W1 nào hiện trong các run AK/B/tone theo kiểm của lane;
  mọi gate-check trong run CLEAR.
- **Tự khai process redirect stdout:** đợt này KHÔNG dùng
  tee process-substitution và không pipeline tee. Mọi
  redirect đều foreground và kết thúc trước lần kiểm gate
  tiếp theo: bench-296 (23:37:52–23:38:52Z,
  >bench-296-out.txt 2>bench-296-err.txt; hai lần exit 1
  trước đó 23:37:30Z/23:37:43Z), bench-296b
  (23:39:01–23:39:13Z), tests (23:40:33–23:40:40Z), tsc
  (23:40:44–23:41:13Z), run AK rep1 lần đầu
  (23:41:17–23:42:47Z bị gate chặn sau build,
  >run-AK-rep1.log; bên trong build redirect foreground),
  poll chờ GO là vòng sleep+gate read-only (stdout vòng
  poll đầu không redirect file; vòng sau >/dev/null cho
  gate-check), AK rep1 chạy lại (00:14:12–00:24:14Z,
  >run-AK-rep1.log ghi đè; bên trong
  build/merge/compare/exp-traj/compare-OLD/compare-seek
  redirect foreground từng bước + watcher watch-flag296
  chạy nền trong run-heavy296, bị kill+wait sau mỗi
  probe — watcher chỉ ghi khi marker hiện, log probe
  không có FLAG-HIEN), AK rep2 (00:24:18–00:29:35Z), B
  (00:29:38–00:33:25Z), tone pan a (00:33:39–00:34:24Z),
  pan b (00:34:28–00:35:14Z), analyze/max (00:35:14Z),
  means (00:35:16–00:35:21Z exit 0). Khi DECODE marker
  hiện, KHÔNG process redirect nào của lane còn sống
  (build AK lần đầu kết thúc và gate chặn trước probe;
  poll chờ GO không redirect file ghi). Reboot
  00:13:17Z xảy ra trong lúc poll read-only — không
  redirect log nào đang mở.
- Boot lúc đóng lane: uptime -s 00:13:17Z
  056eaa41-7eae-42a8-8e18-42232f0e93e5.

## §8. File đổi / stage
Paths `phase9-round296-p1.txt` (NUL-delimited, 4 entry
text, không binary):
- apps/web/src/lib/stabilizePreview.ts
- apps/web/src/lib/stabilizePreview296P1.test.ts
- docs/PHASE9_ROUND296_P1_LIMITS.md
- docs/PHASE9_ROUND296_P1_LIMITS.md.done
Kit đo ở hidden_files/round296-p1/ (prereg, bench, log,
means, tone) — không vào paths. KHÔNG push, không
release/tag.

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
  +1,51 pooled n=6, INVALID chính 1 — trục subband
  wavelet đóng ở dạng này; caveat tiền lệ AD/AH/AI/AJ đã
  đăng ký trước là lời giải thích nhất quán, kèm chi phí
  search 35,73 ms/lần). Cờ AK giữ false; không bật Q/AK
  mặc định — parent/P4 quyết.
- Pooled B tập HỢP: rep B-296 18,21 TRONG dải
  16,69–19,46 — đủ điều kiện cộng theo tiêu chí đã đăng
  ký (HỢP chính 27 run/18,61 ứng viên 28 run),
  parent/P4 quyết (B-283/B-287/B-289/B-290/B-292/B-294/
  B-295 đã loại trước).
- FPS sạch đợt này: 1 run sạch mới (B 0,34×; AK rep1/rep2
  off 8,99/9,54 loại).
