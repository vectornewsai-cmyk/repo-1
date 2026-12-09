# PHASE9_ROUND254_P1_LIMITS.md — P1-254 (Editing Core: stabilize phase 9, tiếp)

> Đợt 254 P1 — 3 run headed parity (A: stride 1 + blur full — đối chứng;
> B: stride 2 + blur full; C: stride 2 + blur nửa) + click-test. Boot #216.
> Hạn cứng 02:35:51Z; hạn nộp sớm ~01:35:51Z; đóng cờ 01:2xZ.
> Neo: parent-253 (agg `2668cb51`, ĐỢT SẠCH #34, (q) parent-253 = 41).

## §1. Kết quả chính (đọc trước)

| Nhiệm vụ (b)-253 | Kết quả |
|---|---|
| (1) Đo lại bal/off blur nửa res SẠCH dưới tải nhẹ | **bal/off run C 0,59× — tốt thứ hai từng đo** (sau 0,65× của 253 run C; B 0,43×, A 0,40×; 253 pooled 0,49×). So B↔C (cùng stride 2): +0,16 tỉ lệ, nhưng tải cũng nhẹ hơn ở C (off 24,96 vs 19,77 paints/s) nên đóng góp riêng của blur-half vẫn là ước tính ~+0,1 — chưa tách sạch hoàn toàn (cùng caveat như 253). Không hồi quy chất lượng đo được. |
| (2) FPS pooled → ≥1,00× | **KHÔNG ĐẠT pooled: 0,77×** (A 0,71× / B 0,56× / C 0,99×). **Run C 0,99× — gần nhất từng đo** (chỉ thiếu 0,23 paints/s so với off 24,96); stride có tác dụng thật (rfMean stab C 11,84 ms vs A 18,45 ms). Run B bị nhiễu tải ngoài (rfMean stab 38,26 ms) kéo pooled xuống. |
| (3) MAE pooled 3-run stab10 → ≤15 | **KHÔNG ĐẠT — sít sao: pooled 15,06** (A 15,34 / B 14,90 / C 14,95; 9 giá trị). Chỉ vượt 0,06 — 2/3 run riêng đã ≤15. Cải thiện lớn so với 253 (19,20). |
| (4) Rebuild bundle sau đổi code | Bundle cuối `index-BBUzZeik.js` 1.812.237 B, md5 `5132eedac9704b0e455c3c0f4847a184` (build run C, stride 2 + blur nửa — đúng trạng thái cuối). 3 build (A/B/C) đều PASS. |
| (5) rVFC auto GIỮ; comb seek GIỮ; estimator 1080 chỉ dùng | **rVFC ĐÚNG, mạnh hơn 253:** 720p pooled A+B+C rVFC 0,502 px vs tick 0,775 px (n=1.158, thắng 35/39 slot); 1080p 0,996 vs 1,072 (n=38). Comb seek ổn định: A/B 5,62/5,91/6,13; C 5,71/6,00/6,22. Estimator 1080 không sửa (GT cross-check 0,00 px cả 2 fixture, cả 3 run). |
| (6) tsc 0 lỗi, unit test, click-test | **tsc 0 lỗi; unit 112/112 PASS** (245–254); **click-test 8/8 PASS**. |

- **MAE pooled 3 run (stab10, 9 giá trị): 15,06** (A 15,34 / B 14,90 / C 14,95) — vẫn >15, KHÔNG ĐẠT ngưỡng nhưng là pooled tốt nhất từ trước tới nay (251: ~18,25 baseline; 252: ~17,6; 253: 19,20). Mọi run riêng đều ≤15,34; dao động liên-run vẫn do khung hạ cánh (none MAE 14,75 ở A/C vs 2,26 ở B dù không có stabilize — xem §3.3).
- **Cờ cuối:** `STABILIZE_LABEL_FORCE=null` (auto), `STABILIZE_BLUR_HALF_RES=true` (FINAL parent-253 — GIỮ),
  `STABILIZE_FOLD_BLUR_OFFSCREEN=false` (giữ), `STABILIZE_ESTIMATE_STRIDE=2` (mới, đợt này).
- **Baseline đã kiểm trước khi đổi code (23:41–23:42Z):** tsc 0 lỗi; unit 245–253 PASS; test 253 từng FAIL 1 check do assert cờ BLUR_HALF_RES=false đã lỗi thời (source đã =true theo FINAL parent-253) — đã sửa thành true (xem §2.4).

## §2. Thay đổi code (đợt 254 P1)

### §2.1. `apps/web/src/lib/stabilizePreview.ts`

1. **Bước ước lượng (2):** const `STABILIZE_ESTIMATE_STRIDE = 2` + helper thuần
   `stabilizeShouldSkipEstimate(lastEstimateFrameIdx, effFrameIdx, framesTracked, stride=2)` — chỉ bỏ qua
   khi stride > 1, đã có frame ước lượng trước, quỹ đạo đã vững (≥3 mẫu), và gap 1..stride-1 frame
   (gap ≤ 0 là vẽ lại/seek lùi — không bỏ; gap ≥ stride là nhảy xa — ước lượng lại thật).
2. **Profile:** bộ đếm `estimateSkippedTotal` + `addEstimateSkipped()` + reset.

### §2.2. `apps/web/src/preview.tsx`

1. `StabilizeCorrection` thêm `estimateSkipped?: boolean`.
2. `estimateStabilizeCorrection`: nhánh stride ngay sau khi tính nhãn hiệu dụng, trước cache-hit —
   trả bản sao correction cũ với `labeledFrameIdx` cập nhật + `estimateSkipped=true`
   (shift/zoom cũ chỉ lệch ~1 frame so với smoothed 0,70 s); đếm skipped vào profile.
3. `drawVideoClip`: bỏ `stabilizeDelayPush` ở tick estimateSkipped (delay pick vẫn chạy trên ring cũ —
   `selectDelayedEntry` lấy entry ≤ đích nên chỉ lệch ≤1 frame, delay ~267 ms thay vì 233 ms).
4. Import thêm `stabilizeShouldSkipEstimate`.

### §2.3. Test mới `apps/web/src/lib/stabilizePreview254P1.test.ts` (11 test)

- Cờ stride mặc định = 2; ma trận quyết định bỏ qua (stride≤1 không bỏ; chưa có frame trước không bỏ;
  tracked<3 không bỏ; gap 1 bỏ, gap 0/âm/≥stride không bỏ; stride 3 bỏ gap 1–2; gap lớn không bỏ).
- Profile: `addEstimateSkipped` cộng dồn + reset xóa.
- Toán quỹ đạo với gap 2 frame: raw đúng + nội suy đúng; `smoothedTime` dày vs thưa (tuyến tính)
  bằng nhau chính xác (diff 0); (tăng tốc) lệch 0,25 px < 0,5 px — kiểm độc lập bằng script
  `/tmp/traj-check254.ts` TRƯỚC khi patch (chạy trên lib gốc).

### §2.4. Sửa test 253 lỗi thời (không phải hồi quy)

- `stabilizePreview253P1.test.ts` check "cờ mặc định" assert `BLUR_HALF_RES=false` — viết khi cờ còn
  false; P1-253 flip cờ → true SAU khi chạy test nên 253 báo 14/14, còn 254 chạy lại trên source true
  thì FAIL (`true !== false`, check 9). Đã sửa thành true (FINAL parent-253) + ghi rõ bộ test chỉ chạy
  ở trạng thái cuối đợt (trong lúc chạy đối chứng run A cờ tạm false thì không chạy bộ test).

### §2.5. Kit đợt 254 (hidden_files/round254-p1/)

`probe-254-p1-parity.mjs` (adapt từ 253 + 2 sửa nợ §10-253: pass() chỉ đếm pass khi valid — CÓ tác dụng;
RAW_FN lấy element khớp CUỐI — KHÔNG có tác dụng, xem §7.1; PROFILE_FN + paintsMeasure thêm
`skippedDelta` — chỉ run C ghi được, run B đã load script trước khi patch),
`compare-254-p1.mjs`, `compare-254-p1-seek.mjs` (+ bản runB/runC),
`exp-traj254.py`, `run-tests254.sh`, `run254.sh` (flip 2 cờ → build → probe → compare → exp-traj → dời thư mục),
`gate254.sh`, `watch-flag254.sh`, `run-heavy254.sh`, `tmp-data/` (GT + .trf 253 tái dùng).
Sau mỗi lần copy bằng sed đã kiểm mọi đường dẫn tuyệt đối.

## §3. Estimator 1080 + lưới 5 khối + MAE

### §3.1. GT cross-check (cả 3 run)

`.trf` vs GT = **0,00 px cả 2 fixture, cả 3 run** (exp-traj254 in đầu mỗi run). Không đổi estimator, không đổi lưới.

### §3.2. MAE preview vs render vidstab (BT.709, step-2; 3 run)

| slot | run A (stride 1, blur full) | run B (stride 2, blur full) | run C (stride 2, blur nửa) |
|---|---|---|---|
| stab10 t1/t2/t3 (mean) | 14,81 / 18,52 / 12,69 (**15,34**) | 14,50 / 14,48 / 15,74 (**14,90**) | 18,19 / 14,11 / 12,55 (**14,95**) |
| stab15 (mean) | **14,97** | **16,21** | **16,12** |
| stab21 (mean) | **16,37** | **12,87** | **12,44** |
| **stab pooled (10/15/21, trung bình 3 mean)** | **15,56** | **14,66** | **14,50** |
| bal t1/t2/t3 (mean) | 21,48 / 15,24 / 14,61 (**17,11**) | 15,70 / 14,04 / 14,10 (**14,61**) | 18,99 / 14,51 / 18,95 (**17,48**) |
| none | 14,75 | 2,26 | 14,75 |
| static720/stab10 | 2,29 | 2,29 | 2,29 |
| shaky1080/bal | 24,03 | 18,48 | 15,06 |

- **Pooled 3 run stab10: 15,06** (9 giá trị: 14,81 / 18,52 / 12,69 / 14,50 / 14,48 / 15,74 / 18,19 / 14,11 / 12,55) — **KHÔNG ĐẠT ≤15, chỉ vượt 0,06**. Hai slot cao nhất (A-t2 18,52; C-t1 18,19) kéo pooled lên; median 9 giá trị = 14,50.
- **CẢNH BÁO phương pháp (như 253 §3.3, nay có bằng chứng mạnh hơn):** MAE liên-run nhiễu do khung hạ cánh —
  variant `none` (không stabilize, không thể sai do stabilize) MAE 14,75 ở A và C nhưng 2,26 ở B: cùng một
  snapshot `none` mà hạ cánh khác khung thì MAE lệch 12,5. Pooled 3 run vẫn là số duy nhất có ý nghĩa thống kê.
- **Stride KHÔNG làm xấu MAE:** run B/C (stride 2) stab10 mean 14,90/14,95 tốt hơn run A (stride 1) 15,34;
  stab pooled 9 giá trị B/C (14,99/14,17) tốt hơn A (14,97 ~ ngang). Quỹ đạo lấy mẫu mỗi 2 frame không mất chất lượng đo được.

### §3.3. §8 kiểm lại — lệch run C là XÁC ĐỊNH, không phải race (giải quyết nợ #6 của 253)

| test | run A | run B | run C | 253 run A/B | 253 run C |
|---|---|---|---|---|---|
| noisy720/d05 | 5,0192 | 5,0192 | **5,2495** | 5,0192 | 5,2495 |
| noisy1080/d05 | 4,9827 | 4,9827 | **4,8134** | 4,9827 | 4,8134 |
| interlaced720/deint0 | 2,4 | 2,4 | 2,4 | 2,4 | 2,4 |
| comb720/deint-d05 | 5,9111 | 5,9111 | **5,9985** | 5,9111 | 5,9985 |

- Run C đợt 254 **khớp y hệt từng số** với run C đợt 253 (5,2495 / 4,8134 / 5,9985) — lệch này là **xấp xỉ
  blur nửa res xác định** trong nhánh gộp (blur half-res + upscale ≠ blur full-res), không phải race seek/draw
  hay cache offscreen như 253 nghi ngờ. Chỉ các slot denoise (đi qua lớp blur) lệch (±0,09–0,23 MAE, ~4%);
  deint0 (không denoise) không đổi 2,4 cả 3 run. **Nợ #6 của 253: ĐÃ GIẢI QUYẾT.**

## §4. Task 8 — Vì sao run B chậm (chẩn đoán, không phải kết luận vội)

- Run B: rfMean stab 38,26 ms (A 18,45 / C 11,84), tracking 18,23 ms/lần (A 8,18 / C 7,18),
  search 13,41 ms (A 6,13 / C 5,45) — mọi bucket phồng ~2× trong khi loadAvg trước FPS chỉ 1,04
  (thấp nhất 3 run). Off paints/s cũng rơi 25,97 → 19,77. Đây là **nhiễu tải ngoài trong đúng cửa sổ
  FPS 4 s của run B** (nghi contention với luồng headed khác cùng thời điểm — T8/P2/P4 đều chạy
  headed trong đợt; không xác định được thủ phạm cụ thể từ log nên KHÔNG gán tên).
- Stride vẫn làm việc trong run B: trackCalls stab10 = 38 (A 92) trong cửa sổ FPS — số lần ước lượng
  thật giảm hơn một nửa; nhưng mỗi lần ước lượng còn lại đắt gấp đôi nên rfMean vẫn phồng.
  **Run B KHÔNG được dùng làm bằng chứng chống stride** — bằng chứng stride là run C (cùng stride 2,
  tải nhẹ: rfMean stab 11,84 ms, stab/off 0,99×).

## §5. A/B validity nhãn (nhiệm vụ 5) — PHÁN: rVFC ĐÚNG, giữ auto

### §5.1. Arbitration quỹ đạo vs GT đúng (per-fixture, pooled A+B+C)

| | 720p | 1080p |
|---|---|---|
| **rVFC** | **0,502 px (n=1.158)** | **0,996 px (n=38)** |
| **tick** | **0,775 px (n=1.158)** | **1,072 px (n=38)** |
| rVFC thắng tick (slot) | **35/39** (3 tick, 1 hòa) | — (mẫu nhỏ) |

- **720p: rVFC tốt hơn tick 35% (0,502 vs 0,775), thắng 35/39 slot** — mạnh hơn 253 (0,595 vs 0,771,
  18/23). 1080p: rVFC thắng nhẹ (0,996 vs 1,072). **Giữ thứ tự auto rVFC > ct-fresh > tick; không ép tick.**
- Drift (corr-vs-box21, pxNative): xem exp-traj từng run; không đổi kết luận.

### §5.2. Validity: 23/23 cả 3 run, không có INVALID

| run | valid | attempts |
|---|---|---|
| A (stride 1, blur full) | **23/23** | 19×1, 3×2, 1×3 |
| B (stride 2, blur full) | **23/23** | **23×1 (không retry lần nào)** |
| C (stride 2, blur nửa) | **23/23** | 19×1, 4×2 |

- Pooled **69/69, 0 INVALID** (253: 65/69, 4 INVALID đều ở run B tick-ép). Stride 2 không làm sập validity;
  run B còn sạch nhất (23 lần thử đầu đều đạt tracked ≥ 5).
- Probe log "25/25 pass" lần này LÀ thật (pass() đã sửa — chỉ đếm pass khi valid; và không có snapshot
  nào invalid nên 25/25 = 23 valid + FPS + H9).

## §6. FPS + bucket (nhiệm vụ 1, 2)

### §6.1. FPS paints/s

| | run A | run B | run C | **pooled (mean paints/s)** | 253 pooled |
|---|---|---|---|---|---|
| off | 25,97 | 19,77 | 24,96 | **23,57** | 14,82 |
| stab10 | 18,51 | 11,17 | 24,73 | **18,14** | 12,43 |
| bal | 10,48 | 8,50 | 14,82 | **11,27** | 5,72 |
| **stab/off** | **0,71×** | **0,56×** | **0,99×** | **0,77×** | 0,86× |
| **bal/off** | **0,40×** | **0,43×** | **0,59×** | **0,48×** | 0,49× |
| loadAvg trước FPS | 1,18 | 1,04 | 0,47 | — | — |
| loadAvg lúc mở đầu | 1,36 | 1,91 | 2,96 | — | — |

- **(2) FPS ≥1,00× CHƯA ĐẠT pooled (0,77×), nhưng run C 0,99× là gần nhất từng đo**
  (253 tốt nhất 0,95×; 252 run 1: 1,03× là lần duy nhất vượt trong 1 run). Pooled bị kéo xuống bởi
  run B nhiễu tải (0,56× — xem §4). Tải nhẹ thật ở A/C (loadAvg trước FPS 1,18 / 0,47).
- **(1) bal/off: run C 0,59× là tốt nhất từng đo** (kỷ lục cũ: 253 run C 0,65×? — KHÔNG: 253 run C
  bal/off = 0,65× vẫn là kỷ lục run đơn; 254 run C 0,59× đứng thứ hai. Pooled 254 0,48× ≈ 253 pooled
  0,49×). Đính chính: 0,65× của 253 run C vẫn giữ kỷ lục run đơn; run C 254 là run đơn tốt thứ hai.
  So B↔C (cùng stride 2): 0,43× → 0,59× (+0,16), nhưng tải C nhẹ hơn (off 24,96 vs 19,77) nên
  đóng góp riêng của blur-half vẫn chỉ là ước tính ~+0,1 — **chưa tách sạch, cùng caveat như 253**.
- **Stride có tác dụng thật (bằng chứng trong cùng điều kiện nhẹ A↔C):** rfMean stab 18,45 → 11,84 ms
  (−36%); tracking 8,18 → 7,18 ms/lần NHƯNG trackCalls trong cửa sổ FPS 92 → 70 và skippedDelta = 50
  (run C ghi được — ~42% tick bỏ qua ước lượng); stab paints/s 18,51 → 24,73 (+34%) trong khi off
  gần như không đổi (25,97 → 24,96). Đây là cải thiện FPS lớn nhất trong 1 đợt kể từ khi đo pooled.
- **Hạn chế của stride theo frame-gap (phát hiện mới):** skippedDelta ở cửa sổ bal run C chỉ = 5
  (trackCalls 68) so với stab10 = 50 — vì bal paints chậm (14,82/s → ~2 frame/tick) nên gap giữa các
  frame đã vẽ thường ≥ 2 → không đủ điều kiện bỏ (cần gap = 1). Stride-2 chỉ tiết kiệm khi trình chiếu
  đủ nhanh (gap 1 frame/tick); khi máy chậm thì nó tự thoái về stride-1 (an toàn, nhưng hết tiết kiệm
  đúng lúc cần nhất). Hướng 255: stride theo THỜI GIAN (ước lượng tối đa 1 lần / 33 ms) thay vì theo gap frame.

### §6.2. Bucket stab10 (ms/lần, cửa sổ 4s phát)

| bucket | run A | run B | run C | 253 run C |
|---|---|---|---|---|
| capture (readback+luma) | 2,08 (2,02+0,05) | 5,11 (5,05+0,05) | 1,77 (1,72+0,05) | 4,21 (4,13+0,07) |
| search | 6,13 | 13,41 | 5,45 | 5,66 |
| ring | 2,16 | 5,88 | 1,65 | 7,60 |
| offscreen | 0 | 0 | 0 | 0 |
| draw | 0,78 | 3,34 | 0,85 | 0,73 |
| held | 7,32 | 15,50 | 5,67 | 12,67 |
| **tracking** | **8,18** | **18,23** | **7,18** | **9,82** |

- Capture vẫn ≈ readback (luma 0,05 ms — ~2% capture); không còn gì để tối ưu ở luma.
- Ring bucket giảm mạnh A→C (2,16 → 1,65) nhờ bỏ push ring ở tick skipped; nhưng ringCalls C = 73
  (vẫn gần bằng trackCalls 70 + seed) — push ring chỉ bỏ ở tick skipped trong cửa sổ FPS, còn các
  snapshot ngoài cửa sổ vẫn push đủ.
- rfMean (ms/tick): A off 6,52 / stab 18,45 / bal 21,97; B off 8,76 / stab 38,26 / bal 29,91;
  C off 7,46 / stab 11,84 / bal 23,15.

### §6.3. Bucket bal (đường gộp, ms/lần)

| bucket | run A | run B | run C |
|---|---|---|---|
| capture | 1,69 (1,65+0,04) | 2,13 (2,09+0,04) | 1,59 (1,54+0,05) |
| search | 4,98 | 6,18 | 4,78 |
| ring | 2,16 | 7,89 | 1,90 |
| **draw** | **3,65** | **4,03** | **5,80** |
| held | 6,47 | 5,92 | 6,11 |
| tracking | 6,60 | 8,61 | 6,33 |
| folded | 53 | 45 | 74 |

- **Draw bucket bal KHÔNG giảm ở run C (5,80 vs 4,03 ở B, 3,65 ở A)** — ngược kỳ vọng blur nửa res
  rẻ hơn. Giải thích: draw bucket đo ms/tick trong cửa sổ 4 s; run C vẽ NHIỀU tick hơn (bal 14,82 vs
  8,50 paints/s) nên mỗi tick có thể tranh CPU hơn; hoặc upscale nửa res → full res tốn thêm một lần
  drawImage. **Kết luận: lợi ích blur-half (nếu có) không nằm ở bucket draw — nó nằm ở việc loop chạy
  được nhiều tick hơn (paints/s), như 253 đã nghi ngờ.** Số bal/off 0,59× vẫn đứng, nhưng cơ chế chưa rõ.
- Folded (số lần vẽ gộp) C = 74 > B = 45 — đường gộp chạy nhiều hơn vì nhiều tick hơn, nhất quán.

## §7. §8 kiểm lại (đã xong ở §3.3) + comb seek + độ trễ + tính hợp lệ

- **Comb seek nhiều lần — so ĐÚNG khung** (compare-254-p1-seek, cả 3 run):

| seek | run A | run B | run C |
|---|---|---|---|
| seek1 @1,0s | **5,6222** | **5,6222** | **5,7087** |
| seek2 @2,0s | **5,9111** | **5,9111** | **5,9985** |
| seek3 @3,0s | **6,1273** | **6,1273** | **6,2161** |

Dải ±0,25 MAE trong mỗi run — **deint+denoise ổn định theo vị trí seek** (giữ kết luận 253). Run C cao hơn
A/B đúng +0,09 ở cả 3 seek — cùng lệch blur-half xác định như §3.3 (không phải race).

- **Độ trễ (`stabilizeDelayMs`, slot hợp lệ):** run A 233–400 ms (mean 271,1, n=15); run B 233–333 ms
  (mean 253,3, n=15); run C 233–433 ms (mean 271,2, n=15). **Pooled: 233–433 ms.**
- **Tính hợp lệ:** 69/69 (xem §5.2). Probe log "25/25 pass" cả 3 run — lần này đếm đúng validity.

### §7.1. RAW_FN vẫn đọc element cũ — sửa 254 KHÔNG có tác dụng (nợ 255)

- `rawCt` ở cả 9 snapshot seek (3 run × 3 seek) vẫn = **2,0** — đúng giá trị cũ như 253. Patch đã có trong
  file chạy (dòng 311: lấy element KHỚP CUỐI, bỏ `break` — đã kiểm bằng grep sau khi chạy).
- Chẩn đoán: `wantSuffix` ("comb720.mp4") KHÔNG BAO GIỜ khớp vì `src` của element là `blob:` URL
  (media import qua file input) — không element nào khớp hậu tố nên code rơi về element ĐẦU TIÊN trong
  pool (element cũ dừng ở ct=2,0). Sửa đúng cho 255: khớp theo thời gian đích (chọn element có
  `currentTime` gần playhead/target nhất) hoặc đọc `pickedSrc` ra log để xác minh; đừng sửa bằng hậu tố nữa.
- Không ảnh hưởng MAE: so sánh pixel chứng minh khung ĐƯỢC VẼ đã đổi theo seek (seek1 khớp render @1s
  ở MAE 5,62, không khớp render @2s) — chỉ hàm kiểm raw đọc sai element, như 253 §7.1 đã kết luận.

## §8. Cửa đo + build (gate) + sự cố

- **DECODE đợt 254 (theo P3-254 driver-254.log):** marker DAT 00:02:13Z, GO 00:31:18Z — MUỘN hơn ước
  tính theo mẫu 253 (S1 ~23:48Z, D1 tới ~00:20Z) vì P3-254 bắt đầu muộn. P1 **0 lần ghi repo-1 trong cửa**:
  mọi patch/build/probe đều sau khi gate CLEAR 00:41:00Z (W1 attempt3 của T4 00:36:02Z–~00:40Z cũng đã
  đóng). Gate-check trước MỌI lần ghi (script `gate254.sh`, 15 marker); các lần kiểm: 23:39:27Z CLEAR
  (trước S1), 23:49:25Z CLEAR (S1 chưa mở), 00:21:30Z BLOCKED (DECODE đang mở — chờ tiếp),
  00:36:00Z BLOCKED (W1 attempt3 — chờ tiếp), 00:41:00Z CLEAR (bắt đầu làm việc).
- **W1 attempt3 (T4):** 00:36:02Z–~00:40Z; P1 không ghi/chạy gì trong cửa W1 (probe run A bắt đầu 00:42Z,
  sau khi W1 xuống). Không có marker nào xuất hiện giữa 3 run (probe gate không ném lỗi lần nào).
- **Build:** run A 14,32 s, run B 7,24 s, run C 7,50 s (đều `npm run build` = tsc + vite build, PASS).
  Bundle cuối `index-BBUzZeik.js` 1.812.237 B md5 `5132eedac9704b0e455c3c0f4847a184`
  (build run C 01:10Z — stride 2 + blur nửa, đúng trạng thái cuối; T8 xác minh lại md5 lúc chạy harness).
- **Timeline:** patch + test 00:41:10–00:41:53Z; run A 00:42–00:56:48Z; run B 00:57–01:09:10Z;
  run C 01:09:16–01:24:33Z; compare-seek 3 run 01:25:20Z; click-test 01:26:08Z 8/8.
- **Sự cố:** không có reboot trong lúc P1 làm việc (boot #216 từ 23:34:44Z, sống suốt đợt).
  Run B chậm bất thường (xem §4) — không phải lỗi code, không mất dữ liệu.
- Unit test: `run-tests254.sh` — 112/112 PASS (log `tests254.log`). tsc: 0 lỗi (log `tsc254.log`).
  Click-test: 8/8 PASS, 01:26:08Z (log `clicktest254-stdout.log`).

## §9. Nợ + đề xuất cho 255

1. **(m) STRIDE (parent quyết):** giữ `STABILIZE_ESTIMATE_STRIDE=2` hay về 1? Bằng chứng: run C 0,99×
   (gần nhất từng đo), rfMean stab −36%, MAE không xấu đi (B/C 14,90/14,95 vs A 15,34), validity 69/69.
   Pooled FPS 0,77× và MAE pooled 15,06 vẫn chưa đạt ngưỡng — nhưng cả hai đều bị kéo bởi run B nhiễu tải
   (FPS) và 2 slot hạ cánh xấu (MAE). Đề xuất GIỮ stride 2 (rollback 1 dòng).
2. **(m) BLUR NỬA RES:** parent-253 đã quyết FINAL — đợt này xác nhận không hồi quy; §8 lệch là xấp xỉ
   xác định ±0,23 MAE. Không đề xuất đổi.
3. **Stride theo thời gian:** đổi điều kiện bỏ qua từ gap-frame sang thời gian (ước lượng tối đa 1 lần /
   ~33 ms) để tiết kiệm cả khi paints chậm (gap ≥ 2) — xem §6.1 cuối.
4. **Sửa RAW_FN:** khớp theo thời gian đích, không theo hậu tố src (xem §7.1).
5. **MAE pooled 15,06 — sít sao:** chỉ cần trừ 0,06. Hướng 255: giảm nhiễu hạ cánh (snapshot thêm lần
   ở cùng target để lấy trung vị, hoặc khóa displayedFrameIdx khi so sánh) thay vì tối ưu pipeline tiếp.
   Đừng đổi thước đo âm thầm — mọi thay đổi thước phải ghi rõ để P4 đối chiếu pooled-3.
6. **FPS pooled:** chạy thêm run đối chứng tải ngang nhau khi các luồng headed khác nghỉ (hoặc đo off
   ngay trước/sau mỗi run để chuẩn hóa) — pooled 3 run trong đợt này bị 1 run nhiễu tải kéo xuống.
7. **1080 live:** est_err 1080 pooled rVFC 0,996 px (n=38) — tốt; không sửa estimator.
8. **Bucket draw bal tăng ở run C (5,80 ms):** xác minh cơ chế blur-half (upscale có tốn thêm drawImage
   không) bằng bench offline — nếu upscale đắt thì nửa res chỉ lợi khi blurPx lớn.

## §10. Stage (3 cờ + dữ liệu)

- `docs/PHASE9_ROUND254_P1_LIMITS.md` — file này.
- `docs/PHASE9_ROUND254_P1_LIMITS.md.done` — 0 B, đúng tên `*.md.done`.
- `~/workspace/repo-1-push/paths-loop/phase9-round254-p1.txt` — NUL-delimited, trailing NUL, 7 entry.
- Nguồn đổi: `apps/web/src/lib/stabilizePreview.ts`, `apps/web/src/preview.tsx`,
  `apps/web/src/lib/stabilizePreview253P1.test.ts` (sửa assert cờ lỗi thời),
  `apps/web/src/lib/stabilizePreview254P1.test.ts` (mới),
  `apps/web/scripts/clicktest-enhance-preview254-pipe.mjs` (mới).
- Dữ liệu (không vào batch repo, chỉ ở hidden_files/round254-p1/): `headed-parity-runA/`,
  `headed-parity-runB/`, `headed-parity-runC/` (mỗi cái: manifest + compare + exp-traj + 23 .rgb +
  chrome-userdata), `compare-254-p1-seek-results.json` + runB/runC, `tmp-data/` (GT + .trf 253 tái dùng),
  `build254-runA/B/C.log`, `tests254.log`, `tsc254.log`, `run-A/B/C.log`,
  `probe-runA/B/C-stdout.log`, `compare-runA/B/C-stdout.log`, `exptraj-runA/B/C-stdout.log`,
  `clicktest254-stdout.log`.
- KHÔNG PUSH. Chờ user nhắn "push đi" từ main chat (như mọi đợt).
