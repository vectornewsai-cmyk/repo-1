# PHASE9_ROUND255_P1_LIMITS.md — P1-255 (Editing Core: stabilize phase 9, tiếp)

> Đợt 255 P1 — 3 run headed parity CÙNG config cuối (time-stride 33 ms + blur nửa)
> + click-test. Boot #217 → #218 (reboot 03:41:04Z, xem §8).
> Neo: parent-254 (agg `f1b8a0d3`, ĐỢT SẠCH #35, (q) parent-254 = 43).

## §1. Kết quả chính (đọc trước)

| Nhiệm vụ (m)-254 | Kết quả |
|---|---|
| (1) Stride theo thời gian (tối đa 1 estimate / ~33 ms) | LÀM — skippedDelta stab A 45 / B 27 / C 50 (tổng 122); bal 0/0/0 (đúng thiết kế: bal tick ~54 ms apart nên không bao giờ bỏ); rfMean stab A 14,69 / B 16,64 / C 10,89 ms |
| (2) RAW_FN fix (blob: URL) — đo trước/sau bằng số | **ĐÃ HIỆU QUẢ (seek/comb)** — seek rawCt = 1,0/2,0/3,0 cả 3 run; MAE seek chính = seek-compare đúng khung từng số (5,71/6,00/6,22) cả 3 run; rawCt==targetT A 8/23 / B 12/23 / C 11/23 (254: 7/23, 6/23, 5/23) |
| (3) FPS pooled → ≥1,00× | **KHÔNG ĐẠT thực chất** — pooled paints/s 1,05× NHƯNG bị thổi phồng bởi run B (off baseline sập 13,09); tỉ lệ sạch A 0,88× / C 0,95× đều < 1,00× |
| (4) Làm rõ số P1 §3.2 "(14,99/14,17)" | ĐÃ LÀM RÕ — xem §3.4: KHÔNG tái tạo được dưới bất kỳ định nghĩa nào; số đúng t-only B/C = 14,85/14,50; kết luận "stride không làm xấu MAE" vẫn đứng. |
| (5) Quy tắc đứng: mean theo mức stab CHỈ dùng t1/t2/t3 | ÁP DỤNG — mọi số pooled-3 đợt này tính bằng means-255-p1.py từ compare JSON (không tính tay). |
| (6) rVFC GIỮ auto; BLUR_HALF_RES=true GIỮ FINAL; rebuild bundle mới | **GIỮ** — rVFC pooled 720p 0,515 vs tick 0,760 (n=1.228/1.190), 1080p 0,747 vs 0,793; validity 69/69; bundle `index-DG2okmXj.js` 1.812.167 B, md5 `f29f2c8ab4e425a311490a9d9d0d1bfe` (build run C 04:23Z) |
| (7) tsc 0, unit tests, click-test | tsc exit 0; unit **129/129 PASS** (245–255); click-test **8/8 PASS** |

- **MAE pooled 3 run (stab10, 9 giá trị t-only): 18,48** (A 19,87 / B 16,07 / C 19,51) — **KHÔNG ĐẠT** mục tiêu ≤15 (vượt 3,48; tệ hơn 254: 15,06). Pooled-3 stab (27 giá trị t): **17,04** (254: 14,87). Xem §4 — hồi quy MAE, nguyên nhân chưa chứng minh được.
- **FPS pooled (stab/off): 1,05×** paints/s (off 23,31 / stab 24,37 / bal 14,66) — **không đáng tin** (run B off sập); tỉ lệ từng run A 0,88× / B 1,59× (thổi phồng) / C 0,95×; mean tỉ lệ từng run 1,14×.
- **Cờ cuối:** `STABILIZE_LABEL_FORCE=null` (auto), `STABILIZE_BLUR_HALF_RES=true` (FINAL — GIỮ),
  `STABILIZE_FOLD_BLUR_OFFSCREEN=false` (giữ), `STABILIZE_ESTIMATE_MIN_INTERVAL_MS=33` (mới, thay STRIDE=2 theo frame ở hot path).
- **Kiểm hồi quy trước/sau patch:** không có lần chạy baseline riêng trước patch; kiểm hồi quy = 112 test cũ (245–254) vẫn PASS trong bộ 129 sau patch + click-test 8/8 + 3 run headed 25/25.

## §2. Thay đổi code (đợt 255 P1)

### §2.1. `apps/web/src/lib/stabilizePreview.ts`
1. Mới: `STABILIZE_ESTIMATE_MIN_INTERVAL_MS = 33` + `STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES = 2`.
2. Mới: helper thuần `stabilizeShouldSkipEstimateByTime(lastEstimateMs, nowMs, framesTracked, minIntervalMs)` — chỉ bỏ khi interval>0, đã có lần ước lượng trước, quỹ đạo vững (≥3 mẫu), dt trong [0, interval).
3. Mới: helper gộp `stabilizeShouldSkipEstimateTimeWindow(...)` — thời gian + gap frame 1..2 (gap≤0 vẽ lại/seek lùi không bỏ; gap>2 nhảy xa không bỏ).
4. `STABILIZE_ESTIMATE_STRIDE = 2` + `stabilizeShouldSkipEstimate` GIỮ trong lib (test 254 khóa) nhưng NGỪNG DÙNG ở hot path — ghi rõ trong comment.

### §2.2. `apps/web/src/preview.tsx`
1. `stabilizeCache` thêm `estimatedAtMs: number` (performance.now() lúc ước lượng thật hoàn tất).
2. Nhánh skip dùng `stabilizeShouldSkipEstimateTimeWindow(...)`; import cũ bỏ (noUnusedLocals).
3. `drawVideoClip`: không đổi (bỏ push ring ở tick estimateSkipped như cũ).

### §2.3. Test mới `apps/web/src/lib/stabilizePreview255P1.test.ts` (17 test)
- Cờ mặc định 33 ms / gap tối đa 2 / BLUR_HALF_RES=true.
- Ma trận helper thời gian (interval 0 không bỏ; null không bỏ; tracked<3 không bỏ; dt=0 bỏ; dt=32,9 bỏ; dt=33 không; dt<0 không; interval 100: 99 bỏ / 100 không).
- Ma trận helper gộp (gap 1–2 bỏ; gap 0/âm/≥3 không; tick thưa không bỏ; seek >60 frame không bỏ).

### §2.4. Kit đợt 255 (hidden_files/round255-p1/)
probe-255-p1-parity.mjs (RAW_FN fix §7.1; rec.raw thêm pickedDt/pickedIdx/nVideo/ambig; GATE_MARKERS + t56/p3-W1),
compare-255-p1.mjs, compare-255-p1-seek.mjs (+runB/runC), exp-traj255.py (GT tái dùng tmp-data → symlink round254-p1/tmp-data),
means-255-p1.py (MỚI — tính mọi mean tự động từ JSON, chống lặp lỗi (14,99/14,17)),
run255.sh (verify consts, KHÔNG flip — cả 3 run cùng config cuối), run-tests255.sh (245–255),
gate255.sh, watch-flag255.sh, run-heavy255.sh.

## §3. Estimator + MAE + §3.2 làm rõ

### §3.1. GT cross-check (cả 3 run)
`.trf` vs GT (có dấu trừ): mean|gt+trf| **dx=0,00 px, dy=0,00 px** cả 2 fixture (shaky720, shaky1080), cả 3 run. GT sạch.

### §3.2. MAE preview vs render vidstab (BT.709, step-2; 3 run; t-only)

| Slot | A (t1/t2/t3) | B (t1/t2/t3) | C (t1/t2/t3) | Pooled-3 |
|---|---|---|---|---|
| stab10 | 19,87 (23,96/14,67/20,99) | 16,07 (15,68/17,44/15,10) | 19,51 (17,07/20,77/20,69) | **18,48** |
| stab15 | 18,21 (19,33/19,39/15,91) | 14,37 (13,23/12,88/17,00) | 14,99 (16,21/13,39/15,36) | **15,86** |
| stab21 | 16,31 (22,59/15,44/10,89) | 17,30 (16,55/18,03/17,31) | 16,77 (19,15/17,26/13,89) | **16,79** |
| bal | 14,98 (13,81/13,19/17,93) | 17,55 (23,84/13,59/15,22) | 16,38 (21,82/16,13/11,19) | **16,30** |
| none | 20,45 | 2,70 | 2,70 | — |
| stab6 | 21,73 | 20,52 | 21,78 | — |
| static720/stab10 | 2,29 | 2,29 | 2,29 | — |
| noisy720/d05 | 5,25 | 5,25 | 5,25 | — |
| noisy1080/d05 | 4,81 | 4,81 | 4,81 | — |
| interlaced720/deint0 | 2,40 | 2,40 | 2,40 | — |
| comb720/deint-d05 | 6,00 | 6,00 | 6,00 | — |
| shaky1080/bal | 23,43 | 13,78 | 20,72 | — |
| comb seek @1/2/3s | 5,71/6,00/6,22 | 5,71/6,00/6,22 | 5,71/6,00/6,22 | — |

### §3.3. Pooled-3 (t-only, từ means-255-p1.py)
- stab10: **18,48** (9 giá trị: 23,96, 14,67, 20,99, 15,68, 17,44, 15,10, 17,07, 20,77, 20,69) — mục tiêu ≤15: **KHÔNG ĐẠT**.
- stab15: **15,86**; stab21: **16,79**; stab (27 giá trị t): **17,04** (254: 14,87).
- bal: **16,30** (9 giá trị).
- So với 254 (t-only): stab10 15,06 → **18,48 (+3,42)**; stab15 16,02 → 15,86 (−0,16); stab21 13,54 → 16,79 (+3,25); stab 27v 14,87 → 17,04 (+2,17).

### §3.4. ĐÁP CÂU HỎI MỞ 254 — số P1 §3.2 "(14,99/14,17)" (tính lại độc lập từ compare JSON 254)
- Số stab15/stab21 trong bảng §3.2-254 là trung bình 4 slot (t1/t2/t3 + alias -vs-stab20):
  A 14,97/16,37; B 16,21/12,87; C 16,12/12,44 (khớp từng số khi tính lại).
  Số t-only ĐÚNG (quy tắc đứng từ 255): A 14,59/15,87; B 17,42/12,23; C 16,04/12,51.
- "(14,99/14,17)" KHÔNG tái tạo được dưới bất kỳ định nghĩa nào đã thử trên dữ liệu 254:
  t-only 9 giá trị B/C = 14,85/14,50; gồm-alias (trung bình 3 mean) = 14,66/14,51;
  trung bình 11 giá trị = 14,64/14,47; median 9 giá trị = 14,48/14,11.
  Quét brute-force mọi tập con slot (3.375 tổ hợp × 2 cách gộp): chỉ 1 tổ hợp cho ra
  đúng cả hai số — stab10-t1/t2 + stab15-t1/alias + stab21-t2/alias (6 giá trị, không
  phải 9) — không phải định nghĩa có nghĩa; thay 1 giá trị đơn lẻ cũng không cho ra
  cả hai số; không có số 14,99/14,17 nào trong log stdout hay JSON 254 (14,9915 duy
  nhất là maeR của 1 slot đơn B stab10-t1 — trùng số, không phải nguồn).
- KẾT LUẬN: (14,99/14,17) là số tính tay sai của P1-254 (không tìm được nguồn trong
  dữ liệu; không có trong bất kỳ file log/JSON nào). Số đúng t-only cho B/C là
  14,85/14,50. Kết luận gốc "stride không làm xấu MAE" VẪN ĐỨNG dưới số đúng
  (B/C 14,85/14,50 < A 15,27 t-only 9 giá trị; stab10 B/C 14,90/14,95 < A 15,34).
  Từ 255, mọi mean tính bằng means-255-p1.py từ JSON — không tính tay nữa.

## §4. Chẩn đoán: MAE hồi quy (+3,42 stab10) — loại trừ + giả thuyết

**Số liệu loại trừ (đều đo được, không suy đoán):**
1. **Estimator KHÔNG xấu đi:** rVFC pooled 720p 0,515 vs tick 0,760 (254: 0,502 vs 0,775) — xem §5.
2. **Correction áp dụng KHÔNG tệ hơn:** applied-vs-centered (boxcar21) pooled 6,12 px (254: 6,30 px, cùng 39 snapshot shaky720).
3. **Delay tương tự:** pooled delayMs 233–433 ms, mean 279,9 ms (254: 265,2 ms; +15 ms ≈ nửa khung).
4. **Pipeline đo giống hệt 254:** diff compare-255 vs compare-254 = chỉ đổi tên/marker (không đổi số/logic); các slot không phụ thuộc quỹ đạo trực tiếp GIỐNG HỆT cả 3 run (static 2,29; noisy 5,25/4,81; interl 2,40; comb 6,00; seek 5,71/6,00/6,22) → pipeline ổn định, không phải lỗi đo.
5. **Landing noise vẫn lớn NHƯNG không giải thích được:** `none` A 20,45 vs B/C 2,70 — nhưng B/C có `none` tốt mà stab10 vẫn xấu (16,07/19,51); 8/9 giá trị stab10 >15 (254: 5/9 ≤15) → dịch chuyển hệ thống, không phải 1 run xui.

**Giả thuyết dẫn đầu (CHƯA chứng minh):** time-stride lấy mẫu KHÔNG ĐỀU — dt dao động quanh 33 ms nên quyết định skip gần như ngẫu nhiên theo từng tick (lúc cách 1 khung, lúc 3–4 khung) — trong khi frame-stride-2 lấy mẫu đều trên lưới 2 khung. Smoothing 0,70 s trên mẫu không đều có thể lệch khỏi smoothing=10 của vidstab nhiều hơn mẫu đều, dù estimator thô và correction áp dụng vẫn tốt. Hoặc drift giữa các đợt (reboot #217→#218, tải hệ thống khác).

**Đề xuất P1 (cho parent/T1-256 quyết):** chạy A/B có kiểm soát trong 256 — CÙNG đợt, CÙNG blur-half: time-33 vs frame-2 vs off — rồi mới kết luận. Nếu A/B xác nhận hồi quy → revert hot path về frame-stride-2 (code vẫn trong lib, 1 chỗ đổi). KHÔNG gọi time-stride là cải tiến: nó KHÔNG đạt mục tiêu MAE (18,48 > 15) và FPS sạch vẫn <1,00×; cơ chế skip thì hoạt động đúng (skippedDelta 122, rfMean giảm).

## §5. rVFC validity (nhiệm vụ 6)
- Pooled 720p (trọng số theo n): rVFC **0,515** vs tick **0,760** (n=1.228/1.190) — rVFC thắng rõ, ngang 254 (0,502 vs 0,775, n=1.158).
  Từng run: A 0,523/0,781 (n=372/367); B 0,532/0,706 (n=358/342); C 0,496/0,782 (n=498/481).
- Pooled 1080p: rVFC **0,747** vs tick **0,793** (n=37/36 — mẫu nhỏ như 254).
  Từng run: A 0,730/0,865 (n=8/8); B 0,778/0,797 (n=14/14); C 0,727/0,747 (n=15/14).
- **Validity: 23/23 mỗi run (69/69 pooled).** Attempts: đa số 1; B có 1 lần 3 + 1 lần 2; C có 2 lần 2 + 1 lần 3.
- **rVFC GIỮ auto; STABILIZE_BLUR_HALF_RES=true GIỮ làm FINAL.**

## §6. FPS + bucket
| Run | off | stab10 | bal | stab/off | bal/off | rfMean stab | trackCalls | skippedDelta | rfN stab |
|---|---|---|---|---|---|---|---|---|---|
| A | 25,91 | 22,83 | 13,32 | 0,88× | 0,51× | 14,69 ms | 69 | 45 | 116 |
| B | 13,09 | 20,80 | 15,05 | 1,59× | 1,15× | 16,64 ms | 58 | 27 | 87 |
| C | 30,94 | 29,48 | 15,60 | 0,95× | 0,50× | 10,89 ms | 82 | 50 | 136 |
| **Pooled paints/s** | **23,31** | **24,37** | **14,66** | **1,05×** | **0,63×** | — | — | **122** | — |

- **Run B off = 13,09 paints/s là outlier** (254: 19,77–25,97; A 25,91; C 30,94): off rfMean 14,44 ms (median 6,7) — vài tick kẹt dài trong cửa 4 s off; loadAvg trước FPS 1,84/2,32/2,09. Tỉ lệ 1,59× của B là **thổi phồng bởi baseline off sập**, không phải bằng chứng ≥1,00×. Pooled 1,05× cũng bị kéo lên bởi B; mean tỉ lệ từng run 1,14×.
- **Tỉ lệ sạch (A, C): 0,88× / 0,95× — đều < 1,00× → mục tiêu FPS KHÔNG ĐẠT thực chất**, dù C là run nhẹ tải nhất (off 30,94 — cao nhất từng đo; loadAvg trước FPS 0,44/0,86/1,47).
- Tải đầu run: A 5,88/2,55/0,97 → trước FPS 1,05/1,93/1,35; B 2,47/2,09/1,78 → 1,84/2,32/2,09; C 2,21/2,03/2,01 → 0,44/0,86/1,47.
- Bucket run C (nhẹ tải nhất, đại diện): PROFILE renderFrame ms/tick off mean 6,71 (median 4,9, n=151) vs stab 10,89 (median 9, n=136) vs bal 22,96 (median 21,3, n=79); tracking stab 6,39 ms/lần (n=82) vs bal 7,06 (n=78). TÁCH 253 stab10: capture 1,63 (readback 1,57 + luma 0,05) + search 4,72 + ring 2,00 + offscreen 0 + draw 0,66 + held 4,75 + folded 136. TÁCH bal: capture 2,36 + search 4,71 + ring 1,99 + draw 5,50 + held 4,87 + folded 79. TÁCH off: draw 0,05 + held 5,33.
- Tracking stab A 12,29 ms/lần (n=69) vs bal 7,45 (n=68); B 10,12 (n=58) vs bal 7,11 (n=75).
- bal skippedDelta = 0 cả 3 run (đúng thiết kế — bal tick ~54 ms apart, dt luôn ≥33 ms nên không skip).

## §7. RAW_FN fix — đo trước/sau + comb seek
### §7.1. Thiết kế fix
Khớp element theo thời gian mục tiêu, không theo hậu tố tên file (blob: URL không bao giờ khớp hậu tố): trong các element có |ct − target| ≤ 0,05 lấy element CUỐI (mới import nhất = fixture hiện tại; pool append theo thứ tự import); nếu không có element nào trong dung sai thì lấy element gần nhất, hòa (≤0,001) → lấy cuối. Ghi `pickedDt/pickedIdx/nVideo/ambig` mỗi snapshot.

### §7.2. Trước/sau bằng số
| Chỉ số | 254 (trước) | 255 (sau) |
|---|---|---|
| rawCt==targetT (probe snaps) | A 7/23, B 6/23, C 5/23 | A 8/23, B 12/23, C 11/23 |
| seek rawCt (@1,0/2,0/3,0) | 2,0 cả 3 (sai khung @1s/@3s) | **1,0/2,0/3,0 cả 3 run** |
| MAE seek chính | 9,55/5,91/10,75 (so render sai khung @2s) | **5,71/6,00/6,22** |
| seek-compare đúng khung (độc lập) | 5,62/5,91/6,13 | **5,71/6,00/6,22 — KHỚP TỪNG SỐ cả 3 run** |
| static720 rawCt | 4,867 (element sai) | 2,1 (đúng) |

- **Kết luận: fix HIỆU QUẢ cho trường hợp seek/comb** — MAE seek chính nay bằng đúng seek-compare độc lập (khớp từng số, 3/3 run). Trước đây MAE seek chính so với render sai khung.
- Hạn chế đã biết: snapshot PHÁT THẬT @2.0s vẫn có thể đọc element cũ ở đúng 2.0 (element thật overshoot qua 2.0 trong lúc phát — nVideo=1 ở đó, element đúng) — nhưng ct ghi được vẫn = targetT nên không sai MAE. rawCt==targetT vẫn chỉ 8–12/23 ở snapshot phát thật (do PLAY_TO + polling 500 ms) — nợ 256 nếu cần ct chính xác tuyệt đối.

## §8. Cửa đo + build (gate) + sự cố
- **DECODE đợt 255:** marker DAT 02:50:54Z, GO 03:29:39Z (driver-255.log, P3-255; marker file đã thấy từ 02:47Z). **P1 0 lần ghi repo-1 trong cửa DECODE.** Patch repo-1 lần đầu 03:30:31Z (sau GO, gate CLEAR 03:30:26Z).
- **W1 (T4 đo yên #120):** attempt1 03:56:18–03:59:53Z, VALID 20/20, lop B 5/5, tickCost median 46,0 ms, LUOT HOP LE. P1 không ghi/chạy gì trong cửa (probe run A xong 03:54:33Z). Lần launch run B đầu bị gate chặn đúng 03:59:29Z (W1-ACTIVE còn hiện) — log giữ lại `run-B-BLOCKED-W1-0359Z.log`; run B chạy lại 04:11:58Z. Không có attempt W1 nào khác (poller T4 đã thoát với verdict).
- **Reboot giữa đợt:** boot #217 → **#218** lúc 03:41:04Z (btime 1796701264, boot_id `2cea4bb9-d461-4ba9-be92-71c71f847e85`). Lần chạy run A đầu bị SIGTERM ~03:42Z — không phải lỗi session. Artifact giữ lại: `run-A-KILLED-0342Z.log`, `build255-runA-KILLED-0342Z.log`, `headed-parity-runA-KILLED-0342Z/` (dữ liệu dở — KHÔNG dùng). Chạy lại detached (setsid/nohup) 03:42:46Z. **Cả 3 run A/B/C đều chạy trên boot #218.**
- **Build:** 3 build exit 0 (A ~03:43Z, B ~04:12Z, C ~04:23Z). Bundle cuối (build run C): `apps/web/dist/assets/index-DG2okmXj.js`, 1.812.167 B, md5 `f29f2c8ab4e425a311490a9d9d0d1bfe` — **T8 chạy O8 trên bundle này và kiểm lại md5**.
- **tsc:** exit 0 (03:31:49Z). **Unit tests: 129/129 PASS** (245–255; script ghi "TOTAL-OK-LINES: 110" chỉ đếm dòng `ok ` — file 247/248 dùng format `PASS N.` khác; tổng thật 15+10+14+5+7+17+12+7+14+11+17 = 129 = 112 cũ + 17 mới). **Click-test: 8/8 PASS** (03:33:02Z, exit 0).
- **Timeline (Z 08/12):** mở đợt 02:35:51 → DECODE 02:50:54–03:29:39 → patch + tsc + tests + click-test 03:30–03:33 → reboot 03:41:04 → run A xong 03:54:33 → W1 03:56:18–03:59:53 → run B xong 04:22:48 → run C xong 04:34:30 → LIMITS ~04:40.
- **Probe:** 25/25 pass cả 3 run (A 03:54:11Z, B 04:22:29Z, C 04:34:11Z); compare exit 0, exptraj exit 0 cả 3 run.

## §9. Nợ + đề xuất cho 256
1. **A/B có kiểm soát time-33 vs frame-2 vs off** (cùng đợt, blur-half) — quyết định MAE hồi quy §4 trước khi revert hay giữ time-stride.
2. **FPS ≥1,00× vẫn chưa đạt thực chất** (tỉ lệ sạch 0,88×/0,95×) — phần còn thiếu sau khi đã bỏ estimate: draw/held/search vẫn chiếm phần lớn rfMean (run C: search 4,72 + held 4,75 + ring 2,00).
3. RAW_FN: snapshot phát thật vẫn overshoot rawCt (11–15/23 miss) — cần settle-wait hoặc đọc frame trực tiếp nếu cần ct chính xác tuyệt đối.
4. Nợ đứng: backfill claimed bị revert (T1-255 quyết cơ chế); file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận.
5. T8 chạy O8 trên bundle `index-DG2okmXj.js` md5 `f29f2c8ab4e425a311490a9d9d0d1bfe`.

## §10. Stage (3 cờ + dữ liệu)
- `docs/PHASE9_ROUND255_P1_LIMITS.md` — file này.
- `docs/PHASE9_ROUND255_P1_LIMITS.md.done` — 0 B.
- `~/workspace/repo-1-push/paths-loop/phase9-round255-p1.txt` — NUL-delimited, trailing NUL.
- Nguồn đổi (6 entry): `docs/PHASE9_ROUND255_P1_LIMITS.md`, `docs/PHASE9_ROUND255_P1_LIMITS.md.done`, `apps/web/src/lib/stabilizePreview.ts`, `apps/web/src/preview.tsx`, `apps/web/src/lib/stabilizePreview255P1.test.ts` (mới), `apps/web/scripts/clicktest-enhance-preview255-pipe.mjs` (mới).
- Dữ liệu (hidden_files/round255-p1/): probe/compare/exp-traj/means script, run-A/B/C.log, build255-runA/B/C.log, tests255.log, tsc255.log, clicktest255-stdout.log, headed-parity-runA/B/C/ (manifest + compare + exp-traj + 23.rgb + chrome-userdata), compare-seek-runA/B/C-stdout.log, means255.log, run-A-KILLED-0342Z.log + build255-runA-KILLED-0342Z.log + headed-parity-runA-KILLED-0342Z/ (dữ liệu dở — không dùng), run-B-BLOCKED-W1-0359Z.log.
- KHÔNG PUSH. Chờ user nhắn "push đi" từ main chat.
