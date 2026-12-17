# PHASE9_ROUND275_P1_LIMITS — P1-275 (Editing Core — H1 arm P / B-verify / tone / FPS)

Đợt 275 mở 08:35:51Z 11/12/2026 (15:35:51 +07); FREEZE ~10:35:51Z;
hạn cứng 11:35:51Z. P1-275: (1) H1 arm P = K + sub-pixel parabolic
(patch `STABILIZE_SUBPX_P` chưa áp ở 274, P1-274 thiếu cờ — aggregate
274 §7 + §14.2 (j)(q)); (2) B-verify sau object-fit fix (rep verify
thứ hai; 273 chạy 1 rep B, 274 không chạy); (3) tone + FPS trên máy
yên, phối hợp tránh cửa DECODE/W1 của T4/P3.
PREREGISTRATION §1–§3 viết trong kit (round275-p1/PREREG-275.md)
TRƯỚC run đầu tiên, copy sang docs/ sau GATE CLEAR, trước run đầu.
§4–§9 điền sau khi chạy xong. Mọi ghi repo-1 qua
`bash gate275.sh || exit 1` THẬT SỰ (bài học F-274-P3-1/T9: gate báo
BLOCKED mà lệnh ghi vẫn chạy = F). Nếu bị chặn gate: chờ GO rồi làm
tiếp, ghi rõ — KHÔNG kết thúc với báo cáo giữa chừng như P1-274.

## §0. Verdict (ĐÓNG 10:08Z — P1-275)

- **Arm P — BÁC theo prereg §1.3. H1 VẪN MỞ.** Pooled OLD stab10
  **17,94** (sd 2,06, khoảng 15,02–21,02, n=6; rep1 18,83, rep2
  17,05) vs bar ≤15 (cách 2,94), vs K 16,69 (**+1,25 tệ hơn**), vs
  O 16,57 (+1,37). stab9v 18,11 (sd 2,85) — ngang K 18,19 (−0,08),
  tệ hơn O 16,98; bal 16,81. Validity **0 INVALID / 38 snapshot**
  (tốt hơn K 1/38). Không đạt tiêu chí bar, không tốt hơn K; pooled
  ≥ K nên theo §1.3 độ chính xác ước lượng (kể cả sub-pixel parabolic,
  −68% meanEuclid offline) KHÔNG phải gốc MAE browser. Arm tốt nhất
  vẫn **O 16,57**. Cờ `STABILIZE_SUBPX_P` giữ trong source, mặc định
  **false** (hành vi = baseline); không đề xuất arm Q đợt này.
- **B-verify — ĐẠT (rep verify thứ hai sau object-fit fix).** B
  main-only: static **2,0377** (neo 2,037 ± 0,001 ✓), stab10
  19,28/17,39/20,68 (mean **19,12**, trong dải rep B 271–273
  16,69–19,46, sát trần). Fix MAE-neutral trên 2 rep verify
  (273: 16,76; 275: 19,12 — spread rep B vốn lớn, pooled B script
  means = 18,37, sd 3,22, n=36).
- **Tone — ĐẠT (2 lần a/b trên bundle staging B CFSnJYnR).** Tone max
  **0,047148 dB, 0/28 ô vượt** ngưỡng 0,055; vid max 0,038159 dB,
  0/14 vượt 0,12; dropout thực [0,0]; UI 5/5 cả hai lần.
- **FPS — KHÔNG ĐẠT 1,00×, không có run sạch đợt này.** Off
  13,18/14,74/14,39 paints/s (P rep1/rep2, B) đều < 18 (SẬP, loại
  khỏi tỉ lệ sạch); tỉ lệ thô stab/off 0,41/0,39/0,52. Pooled sạch
  giữ **8 run, 0,64** (means script chưa cập nhật nhãn đợt cho FPS
  sạch — số 275 không vào pooled vì không run sạch).
- **Gate:** DECODE mở 08:46:12Z sau khi P rep1 xong (08:45:27Z);
  P1 không ghi file nào trong DECODE/W1 (chờ GO, không báo cáo giữa
  chừng như 274); reboot giữa DECODE 09:07:30Z (boot mới
  `8dabb4a4…`); DECODE GO ~09:38Z, W1 3 attempt xong ~09:52Z; mọi
  ghi repo-1 qua `gate275.sh || exit 1`.

## §1. PREREGISTRATION arm P — viết TRƯỚC KHI CHẠY

### §1.1 Arm P = K + SUB-PIXEL PARABOLIC

- Nền K (MODE=frame, STRIDE=2, NO_DELAY=true, STRIDE1=true,
  MIN_TRACKED=8, FULLRES=false, GAUSSIAN=false, MIDRES_O=false,
  khổ ước lượng 128×72, shift ±12, block 20×18, lưới bàn cờ 5 block).
- Chỉ đổi MỘT chỗ trong estimateTranslation: sau argmin nguyên
  (bestDx, bestDy) mỗi block, tinh chỉnh sub-pixel bằng nội suy
  parabolic trên đường cong SAD theo từng trục: SAD tại
  (bestDx±1, bestDy) và (bestDx, bestDy±1) tính ĐẦY ĐỦ
  (bestSad=Infinity, không cắt sớm), offset =
  0.5·(S(−1)−S(+1))/(S(−1)−2·S(0)+S(+1)), kẹp [−1, +1]; chỉ tinh
  chỉnh trục khi |best| < maxShift; mẫu số ≤ 0 → giữ nguyên. Trung vị
  5 block là trung vị vector THỰC (float). Cờ `STABILIZE_SUBPX_P`
  (mặc định false) trong stabilizePreview.ts, áp bằng
  apply-patch275.py (neo khớp đúng 1 lần mới ghi). Không đổi grid,
  shift, block, stride, gate, smoothing, delay, zoom.
- Chạy pooled stab10/stab9v (n=6 như K/L/M/N/O: rep1 all + rep2
  main-only), báo cáo vs bar ≤15 + validity (số snapshot INVALID).

### §1.2 Vì sao P — bằng chứng đã có (274, chưa đo browser)

- Bench offline vs GT (bench-274-p, 149 cặp gap 1–7, frame thật
  shaky720, downscale 128×72 + luma709): base meanEuclid **0,374 px**
  (max 0,71); s6 0,360; s4 0,374; full-grid 0,353; **subpx parabolic
  0,118 (max 0,19) — giảm 68%**; chi phí median 1,3 ms/call = base.
  Aggregate 274 §7/(j) ghi nhận các số này; patch chưa áp, không rep
  browser nào ở 274.
- Trục resolution đã cạn (O-273 pooled 16,57, −0,12 vs K trong noise);
  gaussian trade-off (G/M/N); delta GT là nhiễu trắng (tự tương quan
  lag-1 x +0,010 / y −0,159) nên dự đoán vận tốc/Kalman bị loại.
- CAVEAT ghi trước: est_err browser (O rep1 1,3–2,3 px est) lớn hơn
  nhiều offline (0,37) — −68% offline có thể loãng trong browser.
  Verdict chỉ căn cứ pooled MAE browser (§1.3).

### §1.3 Tiêu chí phán arm P (viết trước khi chạy)

- P ĐẠT bar nếu pooled stab10 ≤ 15 VÀ INVALID ≤ 1 (K: 1/38).
- P TỐT HƠN K nếu pooled stab10 < K 16,69 VÀ stab9v ≤ K 18,19 VÀ
  INVALID ≤ 1.
- P BÁC nếu pooled stab10 ≥ K 16,69 — độ chính xác ước lượng (kể cả
  sub-pixel) không phải gốc; H1 vẫn MỞ.
- Chưa đạt bar → H1 vẫn MỞ, báo pooled + validity, không tự đề xuất
  arm Q trong đợt này.

### §1.4 Neo so sánh (pooled OLD-method)

- B 18,31 (n=33 theo P1-273; tập rep B HỢP theo P4-274: 13 run,
  n=39, stab10 pooled 18,45, sd 3,25); J 16,93; K 16,69 (sd 3,16,
  n=6); L 18,60; M 17,01; N 18,44; **O 16,57 (sd 2,05, n=6) — tốt
  nhất, cách bar 1,57**. stab9v: K 18,19 / O 16,98 / N 16,45.
  Bar H1: pooled stab10 ≤ 15.
- Noise-control: slot không phụ thuộc stride (static/noisy/deint/
  comb/seek) lệch ≤ 0,5 liên-arm thì pipeline ổn định.

## §2. B-verify sau object-fit fix — thiết kế

- Fix 272: preview.tsx content-rect letterbox + styles.css
  `object-fit: contain` (md5 preview.tsx `fc77a247…`, styles.css
  `6252a9a3…`, kiểm 08:37Z — không đổi từ 273/274). 273 B main-only:
  static 2,0375, stab10 mean 16,76. 274 không chạy B. Đợt 275 chạy
  B main-only (MODE=frame, STRIDE=2, mọi cờ arm false gồm
  SUBPX_P=false, MIN_TRACKED=5) làm rep verify thứ hai.
- Kỳ vọng preregister: static **2,037 ± 0,001**; stab10 trong dải
  rep B 271–273 (16,69–19,46). Ngoài dải → báo rõ.
- Bundle staging sẽ khác DA3R7cKv (source thêm cờ SUBPX_P mặc định
  false) — ghi hash thật. dist/ chung không copy (vẫn DA3R7cKv,
  md5 `2ae285d9…` kiểm 08:37Z) trừ bước flip cuối nếu có, sau
  gate-check.

## §3. Boot / bundle / kit / gate

- Boot #261, btime 07:06:48Z, boot_id
  `eab773e5-46cd-43d5-8a33-d06d45dcf8a5` (kiểm trực tiếp 08:36Z,
  khớp brief). Reboot #80 giữa đợt 274 sau mọi cửa đo.
- stabilizePreview.ts md5 `29f227e4…` trước patch (baseline 273/274,
  chưa có SUBPX_P). dist index-DA3R7cKv.js md5 `2ae285d9…`.
- Kit round275-p1 copy chọn lọc từ round274-p1 (08:37Z), đổi tên
  274→275 cho file/hàm/env/cổng (tone 5393/5394), means-275 thêm
  arm P + run 275 P rep1/rep2 + B rep1. PREREG này viết mới, không
  copy PREREG-274.
- Gate lúc dựng kit 08:37:14Z: GATE-275 CLEAR (mọi marker vắng).
  Tone/FPS chỉ đo khi gate CLEAR và load thấp; nếu DECODE/W1 mở,
  chờ GO.

## §4. Arm P — số đo browser (OLD-method, pooled n=6)

- Patch áp 08:38:00Z sau GATE CLEAR (apply-patch275.py, neo khớp 1
  lần); stabilizePreview.ts md5 `29f227e4…` → `bf510ba3…` (cờ false;
  flip true chỉ trong run P, cuối đợt trả false — md5 cuối vẫn
  `bf510ba3…`). PREREG copy sang docs/ 08:38:01Z trước run đầu.
- P rep1 all 08:38:09–08:45:27Z (boot #261, loadavg mở đầu
  4,61/3,38/1,71): probe main 17/17 + seek 9/9, merge 23 snap,
  bundle staging index-C8GarxbG.js 1.861.705 B md5 `748c70b4…`,
  build exit 0. stab10 21,0238/16,8222/18,6382 (mean 18,83);
  stab15 mean 17,23; stab21 mean 17,46; bal mean 18,24; static
  2,3016; none 16,8127. FPS off 13,18 vs stab10 5,46 (0,41×).
- compare-OLD rep1 lỗi lần đầu (rect-compare-old275.py còn tham
  chiếu probe-273 — kit copy sót): sửa 273→275 sau GO 09:52Z, chạy
  lại exit 0, số OLD = số trên (rectRaw 1280×720). Ghi rõ: lỗi kit,
  không đổi số đo (rgb-raw đã có từ probe).
- P rep2 main-only 09:53:38–09:59:18Z (boot mới 09:07:30Z, loadavg
  mở đầu 0,40/1,24/1,53): 17/17, cùng bundle C8GarxbG/`748c70b4…`.
  stab10 17,2222/18,9068/15,0216 (mean 17,05); stab15 18,56;
  stab21 19,51; bal 15,38; static 2,3586; none 13,5879. FPS off
  14,74 vs stab10 5,75 (0,39×).
- Pooled P: stab10 **17,9391** (sd 2,0598, n=6), stab15 17,8941,
  stab21 18,4826, stab9v **18,1053** (sd 2,8485, n=18), bal
  16,8104. Means script (means-275-p1.py) khớp từng rep; pooled P
  tính trực tiếp từ compare-OLD JSON (script chưa in dòng arm P —
  vòng in arm còn A–O, ghi rõ để T10/P4 đối chiếu).
- Validity: 0 INVALID / 38 snapshot (rep1 23 + rep2 15, mọi snap
  valid=true, minTracked=8, subpxP=true trong manifest). Settle
  rep1 exact 4/stable 12, rep2 exact 2/stable 13.
- Noise-control: static P 2,3016/2,3586 vs B 2,0377 — spread 0,26
  (rep1) > 0 nhưng ≤ 0,5; sub-pixel dịch static ~+0,27 MAE so với
  neo (ước lượng float trên khung tĩnh không về đúng 0). Slot seek
  rep1: noisy720/d05 5,773, deint0 2,335, comb 6,3822 — cùng dải
  các đợt trước. Slot none 16,81/13,59 không dùng làm cổng (§1.4).
- exp-traj: est_err(used) mean các slot stab/bal rep1 0,27–1,03 px
  est, rep2 0,34–1,05 — nhỏ hơn O rep1 (1,3–2,3) nhưng MAE không
  cải thiện: khớp caveat §1.2, lỗi browser chi phối bởi khung đã
  vẽ/timing, không phải lượng tử hoá ước lượng.

## §5. B-verify + tone + FPS

- B main-only 10:00:02–10:04:42Z (mọi cờ arm false, MIN_TRACKED=5,
  subpxP=false trong manifest): 17/17, bundle staging
  index-CFSnJYnR.js 1.861.806 B md5 `d642632c…`, build exit 0.
  stab10 19,2770/17,3899/20,6828 (mean 19,12); stab9v 18,16; bal
  14,86; static **2,0377**; none 1,9528. FPS off 14,39 vs stab10
  7,50 (0,52×, loadavg trước FPS 0,77/3,43/2,91 — off < 18 nên
  không sạch).
- Pooled B theo means script: stab10 18,37 (sd 3,22, n=36) sau khi
  thêm rep 275; tập HỢP P4-274 (13 run, 18,45) + rep này chưa được
  P4 đếm lại — parent/P4 quyết số pooled B chính thức.
- Tone a 10:05:57Z + b 10:06:52Z trên tone/web/dist = staging B
  CFSnJYnR/`d642632c…` (cổng 5393/5394): cả hai PASS 5/5 UI.
  max275.py (suffix a,b): tone max ngoài cửa sổ đầu **0,047148 dB**
  (a, stereo-wav-steps pan −0,5 R), 0/28 vượt 0,055; vid max
  **0,038159 dB**, 0/14 vượt 0,12; loop-wrap 0; analyze dropout
  thực [0,0]. So 273 DA3R7cKv 0,046266 / 274 P2 0,048203 — cùng
  dải, audio không đổi.
- FPS: không run sạch (off < 18 cả 3 run) — máy không yên đủ cho
  FPS sạch đợt này (loadavg mở đầu P rep1 4,61, B 2,66); pooled
  sạch giữ 8 run/0,64. Không khẳng định FPS arm P từ run sập.

## §6. Kiểm chứng độc lập

- tsc --noEmit exit 0 (10:08:24Z, source cuối cờ SUBPX_P=false,
  NO_DELAY/STRIDE1/MIDRES_O=false, MODE=frame, STRIDE=2).
- Unit stabilize 245–269 (21 suite, run-tests275.sh): **21/21
  PASS**, TOTAL-OK-LINES 232, FAIL=0.
- Build vite exit 0 cả 3 run (P rep1/rep2, B). dist/ chung lúc
  đóng: index-C8GarxbG.js md5 `748c70b4…` — P1 KHÔNG copy dist
  (COPY_DIST=0 mọi run); bundle dist đổi do luồng khác, guard
  bundle do parent/T8 quyết (staging cuối của P1 = CFSnJYnR).
- preview.tsx `fc77a247…` + styles.css `6252a9a3…` không đổi.

## §7. Gate / reboot / kỷ luật

- 08:37:14Z GATE CLEAR dựng kit; 08:38:00Z CLEAR áp patch + copy
  PREREG; P rep1 xong 08:45:27Z trước DECODE.
- DECODE-MEASURING lên 08:46:12Z (hidden_files + repo-1). Từ đó
  P1 chỉ đọc marker (sleep + ls), không ghi file kit/repo — tránh
  F kiểu F-274-P1-1/2. Reboot 09:07:30Z giữa DECODE (boot
  `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`, thay #261
  `eab773e5…`); marker DECODE còn sau reboot.
- DECODE vắng lúc kiểm 09:38:56Z; W1-ACTIVE 09:38:53Z, attempt1
  xong ~09:42Z, attempt2 ~09:48Z, attempt3 xong trước 09:52:02Z.
  P1 chờ hết 3 attempt mới ghi (không tranh khe giữa attempt).
- Mọi ghi sau GO qua `gate275.sh || exit 1` trong cùng lệnh
  (09:52:09Z sửa rect-old + OLD rep1; run275 tự gate-check trước
  flip/build/probe; tone/means/tests/tsc/LIMITS đều gate trước).
  P1 tự báo F mới: **không có** (0 file trong DECODE/W1 theo kiểm
  của P1; P3/T4 quét độc lập quyết cuối).

## §8. File đổi + stage

- Repo-1 đổi: `apps/web/src/lib/stabilizePreview.ts` (cờ +
  parabolic, mặc định false) + `docs/PHASE9_ROUND275_P1_LIMITS.md`
  (+ .done). Paths NUL-delimited:
  `~/workspace/repo-1-push/paths-loop/phase9-round275-p1.txt`
  (chỉ file text; không binary).
- Kit: `hidden_files/round275-p1/` (PREREG-275.md, run-P/B log,
  headed-parity-runP-retry1/runP/runB + compare-OLD JSON,
  means275-out.txt, tone/pan275a|b-results.json + max275-out.txt,
  tests275.log, dist275-run*/ staging).
- Không push, không release/tag, không copy dist.

## §9. Bàn giao

- H1 VẪN MỞ, arm tốt nhất O 16,57, bar ≤15. Arm P BÁC — trục độ
  chính xác ước lượng (resolution O + sub-pixel P) đã cạn; nghi
  phạm còn lại theo §1.3: timing khung đã vẽ trong browser.
  Hướng tiếp theo do parent/T1 quyết, P1 không tự đề xuất arm Q.
- Cờ SUBPX_P=false giữ trong source (không gỡ — gỡ cũng là đổi
  source; parent quyết giữ/gỡ khi chốt bundle guard).
- B-verify hoàn tất 2 rep; tone ĐẠT trên CFSnJYnR; FPS sạch chưa
  có rep mới (pooled 0,64 giữ nguyên).
