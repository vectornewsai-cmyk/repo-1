# PHASE9_ROUND277_P1_LIMITS — P1-277 (Editing Core — H1 arm R / B-verify / tone / FPS)

Đợt 277 mở 14:35:51Z 11/12/2026 (21:35:51 +07); FREEZE ~16:35:51Z;
hạn cứng 17:35:51Z. P1-277 (bàn giao (q)-276): (1) H1 arm kế tiếp
trên nền Q (Q pooled 15,62 tốt nhất, cách bar 0,62; cờ
STABILIZE_MART_Q mặc định false — quyết bật mặc định thuộc
parent, P1 KHÔNG tự bật); (2) B-verify; (3) tone + FPS, tránh cửa
DECODE/W1. PREREGISTRATION viết trong kit (round277-p1/
PREREG-277.md) TRƯỚC run đầu tiên. Mọi ghi repo-1 qua
`bash gate277.sh || exit 1` thật sự. Boot mở đợt: uptime -s
14:34:59Z, boot_id 04d6cb04-1ded-4095-b59a-3db2c07b84c9 (#264 đã
chết theo brief parent); reboot giữa đợt lúc 15:10:56Z, boot_id
79f32260-32b3-4ff2-966d-f67166648a1d (kiểm trực tiếp 15:11Z +
16:06Z) trong lúc P1 chờ DECODE GO — không số đo P1 nào chạy
xuyên reboot.

## §0. Verdict (ĐÓNG ~16:07Z — P1-277, trước FREEZE)

- **Arm R (martingale-gaussian σ=W/2 trên nền Q) — BÁC theo
  prereg §1.3. H1 VẪN MỞ, Q 15,62 vẫn là arm tốt nhất.** Pooled
  OLD stab10 **15,68** (sd 4,03, khoảng 8,22–20,16, n=6; rep1
  13,30, rep2 18,05) vs bar ≤15 (cách 0,68), vs Q 15,62
  (**+0,06**), vs O 16,57 (−0,89), vs K 16,69 (−1,01). stab9v
  **15,85** (sd 2,73, n=18) — tệ hơn Q 15,54; bal 17,05 (Q
  15,73); stab15 15,51; stab21 16,33. Validity **2 INVALID /
  30 snapshot main** (rep1 stab15-t1 tracked 6 + bal-t1 tracked
  7, gate MIN_TRACKED=8; rep2 0 INVALID; thêm shaky1080/bal
  tracked 5 INVALID ở seek rep1). Theo §1.3: không đạt bar,
  không tốt hơn Q (pooled ≥ 15,62 VÀ stab9v > 15,54 VÀ INVALID
  > 1) → **BÁC trục kernel gaussian trên nền martingale** —
  hộp đều của Q không phải điểm yếu; chênh lệch rep1/rep2
  (13,30 vs 18,05, lệch 4,76) cho thấy nhiễu rep/timing vẫn
  chi phối ở cỡ hiệu ứng này. Cờ `STABILIZE_MARTGAUSS_R` giữ
  trong source, mặc định **false**; `STABILIZE_MART_Q` vẫn
  false (không tự bật — quyết định thuộc parent).
- **B-verify — static ĐẠT neo, stab10 TRONG dải kỳ vọng.** B
  main-only: static **2,0368** (neo 2,037 ± 0,001 ✓), stab10
  24,00/16,15/14,69 (mean **18,28**, trong dải rep B 271–275
  16,69–19,46 — khác rep 276 ngoài dải 22,87), stab9v 16,86,
  bal 17,48, none 1,85. Pooled B theo means script = 18,69
  (sd 3,55, n=42, mọi rep B trong tập means); tập HỢP chính
  thức (15 run 18,79 ở (j)-276 + rep này) do parent/P4 quyết.
- **Tone — ĐẠT (2 lần a/b trên staging B 4rDlawU3).** Tone max
  **0,051023 dB, 0/28 ô vượt** ngưỡng 0,055; vid max 0,068177
  dB, 0/14 vượt 0,12; dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — R không run sạch; B sạch ratio 0,21.** R rep1 off
  6,63/stab10 4,51 (0,68× thô), rep2 off 13,71/stab10 7,59
  (0,55×) — cả hai off < 18 (SẬP, loại khỏi tỉ lệ sạch). B rep1
  off **29,38** (SẠCH) / stab10 6,16 = **0,21×** vào pooled
  sạch: means script báo pooled sạch **9 run, 0,59** (nhãn
  script "261-273" stale — đã gồm B-277; trước đợt 8 run 0,64).
  Vẫn KHÔNG ĐẠT 1,00×.
- **Gate:** DECODE mở giữa probe main R rep1 lần đầu (marker
  14:43Z, probe bị chặn ghi stab10-t3 lúc 14:44:01Z, exit 2) —
  run script **DỪNG NGAY, không merge/compare/hậu xử lý** (bài
  học F-276-P1-1 đã sửa trong run277.sh). P1 chỉ đọc marker chờ
  GO (marker vắng 15:42:01Z, gate CLEAR 15:42:04Z, không thấy
  W1-ACTIVE), chạy lại rep1 + rep2 + B + tone sau GO. Chi tiết
  §7 — P3/T4 quét độc lập quyết cuối.

## §1. PREREGISTRATION arm R — viết TRƯỚC KHI CHẠY (tóm tắt)

### §1.1 Arm R = Q + GAUSSIAN KERNEL (martingale-gaussian)
- Nền K như Q (MODE=frame, STRIDE=2, NO_DELAY=true, STRIDE1=true,
  MIN_TRACKED=8, mọi cờ arm khác false gồm MART_Q, khổ 128×72).
- Chỉ đổi kernel smoothed martingale: hộp đều span 2W (Q) →
  trọng số Gaussian w(u)=exp(−u²/(2σ²)), u∈[−W,W], σ=W/2
  (stab10 σ=5 frame — đúng kernel vidstab smoothing=10), nửa
  tương lai dự đoán raw(t): smoothed_R = [∫_{−W}^{0} w·raw(t+u)du
  + raw(t)·∫_0^W w du]/∫_{−W}^{W} w du — kỳ vọng tối ưu của
  target gauss-centered dưới random walk. Không delay; không đổi
  estimator/stride/gate/zoom. Cờ `STABILIZE_MARTGAUSS_R` mặc
  định false (method `smoothedMartingaleGaussian` + nhánh
  preview.tsx ưu tiên trước Q, observeCorrection như Q).
- Hướng khác loại trước: Q+O (estimator đã cạn, ~26,6 ms/frame),
  Q+P (P bị bác, static +0,27), half-span/alpha tinh chỉnh
  (overfit bench 3 snapshot).

### §1.2 Bench offline trước khi đo browser
- bench-277-r.py (GT shaky720, target gauss-centered span21 σ5,
  estimator hoàn hảo, frame dày): Q martBox10 snapMean 4,43,
  mean20–140 3,97; martGauss10 σ=5 snapMean **4,17**, mean
  4,26; σ=6,67 4,13/4,06; martBox7 3,91/4,16; alpha=1,5
  4,06/4,32. Chọn σ=W/2 theo nguyên lý, không theo snapMean nhỏ
  nhất. CAVEAT ghi trước: snap ủng hộ R, mean20–140 ngược;
  verdict chỉ căn cứ pooled MAE browser.

### §1.3 Tiêu chí phán (viết trước)
- ĐẠT bar: pooled stab10 ≤ 15 VÀ INVALID ≤ 1.
- TỐT HƠN Q: pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤ 1.
- BÁC: pooled ≥ Q 15,62. Chưa đạt bar → H1 vẫn MỞ.

### §1.4 Neo so sánh (pooled OLD)
B 18,79 (tập HỢP 15 run); J 16,93; K 16,69; L 18,60; M 17,01;
N 18,44; O 16,57; P 17,94; Q 15,62 tốt nhất. stab9v Q 15,54 /
N 16,45 / O 16,98. Bar ≤15.

## §2. B-verify / tone / FPS — thiết kế
- B main-only (mọi cờ false, MIN_TRACKED=5): kỳ vọng static
  2,037 ± 0,001; stab10 trong dải rep B 16,69–19,46.
- Tone a/b staging B, cổng 5393/5394, ngưỡng 0,055/0,12 dB.
  FPS chỉ run sạch (off ≥ 18) vào pooled sạch (trước đợt 8/0,64).

## §3. Boot / bundle / kit / gate
- Boot mở đợt btime 14:34:59Z boot_id 04d6cb04…; reboot
  15:10:56Z boot_id 79f32260… giữa lúc chờ DECODE (marker mtime
  cập nhật 15:12Z sau reboot). stabilizePreview.ts md5
  3cc654bd… trước patch → a436d494… sau patch (cờ false; flip
  true chỉ trong run R, B trả false — md5 cuối vẫn a436d494…).
  preview.tsx 230e9209… → ba5d29b9… (import + nhánh R).
- Kit round277-p1 copy chọn lọc từ round276-p1 (không copy
  headed-parity/dist), đổi tên 276→277, thêm arm R vào
  run/means/probe + compare-seek-runR; PREREG viết mới. Sửa run
  script: probe exit 2 (gate chặn) → dừng ngay exit 2, không
  hậu xử lý; exit 1 (INVALID snapshot — kết quả đo hợp lệ) →
  tiếp tục seek/hậu xử lý sau gate-check `|| exit 1` trước
  merge/compare-OLD/compare-seek. Lỗi kit ghi rõ: (a) means
  ban đầu KeyError R (per_arm cứng A–Q) — đã sửa, chạy lại;
  (b) manifest merge vẫn không có trường martQ/martGaussR
  (merge whitelist) — bằng chứng R bật là const log trong
  run-R-rep*.log (STABILIZE_MARTGAUSS_R=true) + bundle staging
  riêng; (c) means FPS rep1 R off=? vì run-R-rep1.log là log
  phase seek (main log giữ riêng run-R-rep1-main-invalid.log,
  off 6,63); (d) nhãn pooled FPS script stale "261-273".
- dist/ chung không copy bởi P1 (COPY_DIST=0 mọi run); dist lúc
  đóng P1 là index-Hc_mF8-U.js (bundle R — luồng khác copy,
  không phải P1; log P1 chứng minh COPY_DIST=0).

## §4. Arm R — số đo browser (OLD-method, pooled n=6)
- Patch áp ~14:39Z sau GATE CLEAR; PREREG viết trước run đầu.
- R rep1 lần đầu 14:39:32–14:44:01Z: build exit 0, bundle
  staging index-Hc_mF8-U.js 1.862.418 B md5 ec41680e…, probe
  main bị DECODE chặn ở stab10-t3 (exit 2) — dừng ngay, scratch
  giữ nguyên, không hậu xử lý trong cửa.
- R rep1 chạy lại sau GO: main 15:42–15:46:31Z (loadavg mở đầu
  probe 3,92/2,84/2,22) 15/17 pass (2 INVALID main: stab15-t1
  tracked 6, bal-t1 tracked 7), seek 15:46:44–15:53:54Z exit 0,
  merge/compare/compare-OLD/compare-seek exit 0, cùng bundle
  Hc_mF8-U/ec41680e…. stab10 8,2245/15,8194/15,8498 (mean
  **13,30**); stab15 15,64 (t1 INVALID); stab21 16,46; bal
  17,86 (t1 INVALID); static 2,0376; none 20,74. FPS off 6,63
  vs stab10 4,51 (0,68×, không sạch).
- R rep2 main-only 15:54:04–15:58:47Z (loadavg 0,40/3,36/3,35,
  FPS loadavg 10,80/5,77/4,18): 17/17, cùng bundle. stab10
  20,1633/15,9548/18,0439 (mean **18,05**); stab15 15,38;
  stab21 16,21; bal 16,51; static 2,0374; none 13,69. FPS off
  13,71 vs stab10 7,59 (0,55×, không sạch).
- Pooled R (means-277-p1.py): stab10 **15,68** (sd 4,03, n=6),
  stab15 15,51, stab21 16,33, stab9v **15,85** (sd 2,73,
  n=18), bal 17,05. Lệch rep stab10 4,76 (Q lệch 0,14) — rep1
  t1 8,22 là outlier thấp kéo pooled; không loại rep.
- Validity: 2 INVALID/30 snapshot main (+1 seek 1080/bal);
  minTracked=8 cả hai rep.
- Noise-control: static R 2,0376/2,0374 = neo B (gaussian trên
  khung tĩnh không dịch). exp-traj: est_err(used) ~0,5–1,4 px
  est, drift mean tới ~15 px720 — như Q, phần còn lại cách bar
  nghi drift/timing khung vẽ, không phải kernel.

## §5. B-verify + tone + FPS
- B main-only 15:58:54–16:02:46Z (mọi cờ false, MIN_TRACKED=5):
  17/17, bundle staging index-4rDlawU3.js 1.862.688 B md5
  fb873526…, build exit 0. stab10 24,0049/16,1505/14,6885 (mean
  **18,28 — trong dải**); stab15 16,39; stab21 15,92; stab9v
  16,86; bal 17,48; static **2,0368**; none 1,85. FPS off 29,38
  vs stab10 6,16 (0,21×, SẠCH — vào pooled sạch).
- Pooled B means script: 18,69 (sd 3,55, n=42). Tập HỢP P4 chưa
  đếm lại rep này — parent/P4 quyết.
- Tone a/b trên tone/web/dist = staging B 4rDlawU3/fb873526…
  (cổng 5393/5394): PASS 5/5 UI cả hai. max277.py (a,b): tone
  max **0,051023 dB** (a, stereo-mp3-steps pan −0,5 R), 0/28
  vượt 0,055; vid max **0,068177 dB**, 0/14 vượt 0,12;
  loop-wrap 0; analyze dropout thực [0,0]. So 276 0,050499 —
  cùng dải, audio không đổi.
- FPS: R 0 run sạch; B sạch 0,21 → pooled sạch 9 run, 0,59
  (means script; nhãn khoảng stale). KHÔNG ĐẠT 1,00×.

## §6. Kiểm chứng độc lập
- tsc --noEmit exit 0 (16:05–16:06Z, source cuối mọi cờ arm
  false gồm MART_Q/MARTGAUSS_R, MODE=frame, STRIDE=2).
- Unit stabilize 245–269 + 276 + 277 mới (23 suite,
  run-tests277.sh): **23/23 PASS**, TOTAL-OK-LINES 244, FAIL=0
  (lần đầu test 277 FAIL do kỳ vọng lag liên tục 1,807 vs hình
  thang 1,845 — đã sửa kỳ vọng + ghi rõ, chạy lại PASS). Test
  277 (6 check): cờ false, hằng, ramp trễ 1,845 frame, R dẫn Q
  0,655 px, bước nhảy, W≤0/rỗng.
- Build vite exit 0 cả 3 run (R rep1/rep2, B). Không copy dist.

## §7. Gate / reboot / kỷ luật
- 14:38:33Z GATE CLEAR dựng kit/bench/PREREG; patch source sau
  gate-check; R rep1 build xong 14:42:43Z gate CLEAR, probe
  main từ 14:42:43Z.
- DECODE-MEASURING lên giữa main (marker 14:43Z): probe từ chối
  ghi rgb stab10-t3 lúc 14:44:01Z (gate trong probe hoạt động,
  exit 2). **Run script dừng ngay** — không merge/compare/
  exp-traj/compare-OLD/compare-seek trong cửa (khác F-276-P1-1
  39 file). Chỉ log tee/probe stdout của chính run đang chạy
  ghi tới thời điểm chặn; repo-1 không ghi trong cửa. P3/T4
  quét độc lập quyết F hay caveat.
- 14:44–15:42Z P1 chỉ đọc marker (sleep + ls/test/find), không
  ghi file, không báo cáo giữa chừng. Reboot 15:10:56Z trong
  lúc chờ (boot_id đổi 04d6cb04… → 79f32260…); marker vẫn hiện
  sau reboot (mtime 15:12Z), vắng lúc kiểm 15:42:01Z; không
  thấy W1-ACTIVE; gate CLEAR 15:42:04Z. Mọi ghi sau GO qua
  gate277.sh || exit 1 trong cùng lệnh (run R rep1/seek/rep2/B
  tự gate, tone, means, tests, tsc, LIMITS/paths/.done).

## §8. File đổi + stage
- Repo-1 đổi: `apps/web/src/lib/stabilizePreview.ts` (cờ +
  method martingale-gaussian, mặc định false) +
  `apps/web/src/preview.tsx` (import + nhánh R) +
  `apps/web/src/lib/stabilizePreview277P1.test.ts` (mới) +
  `docs/PHASE9_ROUND277_P1_LIMITS.md` (+ .done). Paths
  NUL-delimited: `~/workspace/repo-1-push/paths-loop/phase9-round277-p1.txt`
  (chỉ file text; không binary).
- Kit: `hidden_files/round277-p1/` (PREREG-277.md, bench-277-r.py
  + out, run-R/B log + log bị DECODE chặn, headed-parity-runR/
  runR-retry1/runB + compare-OLD JSON, means277-out.txt,
  tone/pan277a|b + max277-out + analyze277-out, tests277.log,
  dist277-run*/ staging).
- Không push, không release/tag, không copy dist.

## §9. Bàn giao
- H1 VẪN MỞ, arm tốt nhất vẫn **Q 15,62** (cách bar 0,62),
  stab9v Q 15,54. Arm R BÁC: kernel gaussian không hơn hộp đều
  trên nền martingale (pooled +0,06, stab9v +0,31, INVALID 2).
  Trục kernel/endpoint coi như cạn ở dạng martingale; hướng
  tiếp theo do parent quyết: (a) cân nhắc bật MART_Q mặc định
  sau verify thêm, hoặc (b) arm khác trên nền Q ngoài kernel
  (vd drift/timing khung vẽ — exp-traj drift lớn, est_err nhỏ)
  — P1 không tự flip cờ mặc định trong đợt này.
- B-verify: static neo ĐẠT, stab10 rep 277 trong dải — parent/
  P4 quyết pooled B tập HỢP.
- Tone ĐẠT trên 4rDlawU3; FPS pooled sạch 9 run/0,59 (B-277
  sạch 0,21 kéo xuống).
