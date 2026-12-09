# PHASE 9 — ROUND 252 — P1 (Editing Core: stabilize preview↔render parity phase 8)

> Đợt 252 — P1-252 — mở 17:35:51Z 07/12/2026 (00:35:51 +07 08/12) — boot #213
> (btime 1796664867 = 17:34:27Z, reboot #32). Đóng 19:32Z 07/12/2026
> (02:32 +07 08/12) — trước hạn cứng 20:35:51Z.
> Neo: §14.2-251 bản parent thật (agg-251 83.003 B / `2354ae6d`, đợt sạch #32,
> (q) parent-251 = 37); MAE baseline 250 (nhãn đúng): stab10 18,25 / stab15
> 12,94 / stab21 17,50; FPS stab/off pooled 251 = 0,91×; bal/off pooled 251
> = 0,44×. MAE 249 KHÔNG dùng để so sánh (đo ở khung sai ±1 frame).

## §1. Kết luận (verdict)

**Tối ưu tracking (nhiệm vụ chính): ĐÃ LÀM — hiệu quả chứng minh offline,
nhưng mục tiêu FPS pooled ≥1,00× KHÔNG ĐẠT vì tải máy đợt này cao gấp
2–3× (xem §6).** Cụ thể:

- (a) **Tối ưu chi phí tracking — ĐÃ LÀM, đo thật:** luma Uint8 (trọng số
  BT.709 nguyên 54/183/19 / 256, sai số ≤1 mức so với float) + lưới khối
  bàn cờ (10 → 5 khối ở 128×72) + lấy mẫu texture stride 4 (1/16 mẫu).
  Bench offline trên 111 cặp khung (gap 1/7/20/24): **12,36 vs 19,81
  ms/lần (−38%)**; ở gap 7 (gần tick live ~7 khung) **24,52 → 8,97 ms
  (−63%)**; dx/dy giống 98,2%, trong 1 px 100%, 0 lần lật ngưỡng tin cậy
  (0,5). Chi tiết §2.
- (b) **FPS stabilize pooled KHÔNG ĐẠT mục tiêu:** run 1 **1,03×** (lần
  đầu tiên P1 vượt 1,00× trong 1 run), run 2 **0,73×**, **pooled 0,84×**
  (251 pooled: 0,91×). Tuyệt đối: off paints/s 10,61 / 19,03 (251:
  28,23 / 27,86) — máy đợt này tải nặng (P3 driver + T4 webkit + 8–10
  luồng đợt 252 cùng chạy), nên ms tuyệt đối phồng ~2–3× và tỉ lệ bị
  nhiễu theo tải. Mục tiêu ≥1,00× pooled CHƯA ĐẠT — parent quyết có
  tính lại ở điều kiện tải nhẹ hay không.
- (c) **bal/off pooled 0,39×** (run 1 0,32×, run 2 0,42×; 251 pooled
  0,44×) — VẪN < 0,53–0,57× của 250. Thí nghiệm blur-overlay (§2.4)
  KHÔNG xác nhận giả thuyết "blur trên ctx hiển thị ép flush/sync":
  bal/off run 2 (blur offscreen) 0,42× nằm trong dải 251 (0,40–0,47×),
  và biến thể ĐẮT hơn ở bucket draw bal (36,82 vs 24,2 ms/lần) + làm
  lệch số §8 denoise. **Quyết: GIỮ đường gộp 251 (blur trên ctx hiển
  thị), cờ `STABILIZE_FOLD_BLUR_OFFSCREEN = false`.**
- (d) **MAE pooled KHÔNG cải thiện hệ thống, không variant nào ≤15:**
  stab10 **17,74** (250: 18,25; −0,51), stab15 **16,94** (250: 12,94;
  +4,00), stab21 **19,37** (250: 17,50; +1,87), bal **17,47** (250:
  16,89; +0,58). Tối ưu tracking không đổi MAE (chênh lệch trong nhiễu
  snapshot ±3–4); MAE vẫn bị giới hạn bởi nhãn/độ trễ, không bởi chi phí
  tìm kiếm. Chi tiết §3.
- (e) **rVFC tiếp tục thắng tick:** pooled 2 run **0,691 vs 0,868 px est
  (−20,3%)**, thắng snapshot 22 vs 8 (n = 696); run 1 −8,5% (8 vs 7),
  run 2 −28,2% (14 vs 1). Rộng hơn 251 pooled (−23%) một chút. rVFC
  vẫn là nhãn chính (đã nhận ở (k)-250, không đề xuất lại). Chi tiết §5.
- (f) **Test: 22/22 probe cả 2 run; unit 87/87; click-test 8/8; tsc 0
  lỗi; build cuối PASS** (`index-B6fQ6OR6.js`, md5
  `3d284e5bf62baa033a93cebe7593b7f4` — trùng y hệt build run 1, vì cờ
  false được constant-fold). Chi tiết §4.
- (g) **Tính hợp lệ (validity): 40/40** (run 1: 17 lần thử 1 + 3 lần
  thử 3; run 2: 15 lần thử 1 + 5 lần thử 2; 0 INVALID). Độ trễ đo được
  233–533 ms (run 1) / 233–367 ms (run 2).

## §2. Thay đổi code (đo thật, không mock)

### §2.1. Luma Uint8 (`stabilizePreview.ts`)

- `luma709FromRgbaU8(rgba): Uint8Array` — trọng số BT.709 nguyên
  (54/183/19 trên 256), sai số ≤1 mức so với float; trắng → 255,
  đen → 0, xám 128 → 128 (test 252 khóa). `luma709FromRgba` (Float64)
  GIỮ NGUYÊN cho hồi quy/test.
- `estimateTranslation` và `blockSad` nhận `Float64Array | Uint8Array`;
  preview.tsx dùng Uint8 (`stabilizePrevLuma`/`luma` đổi kiểu; bỏ
  import `luma709FromRgba` thừa).
- Bench: luma U8 một mình tiết kiệm ~40% thời gian tạo luma; kết hợp
  với §2.2/§2.3 cho −38% tổng thời gian tìm kiếm.

### §2.2. Lưới khối bàn cờ

- Chỉ các khối (hàng + cột) chẵn: 128×72 → lưới 2 hàng × 5 cột = 10
  khối → **5 khối** (sửa nhầm lúc đầu ghi "15 khối" — lưới thật là
  2×5). Test 245/246 (`blocksUsed >= 8` → `>= 5`), 249 (`= 10` →
  `= 5`) cập nhật nhất quán; test 246 khóa full-search reference trên
  cùng lưới bàn cờ (khóa early-cut SAD + seed (0,0), không khóa lưới —
  tương đương lưới được bench xác nhận).
- Bench: dx/dy giống lưới đầy 98,2%, trong 1 px 100%.

### §2.3. Lấy mẫu texture stride 4

- Kiểm tra texture lấy mẫu stride 4 cả hai trục (1/16 mẫu). Bench:
  không làm tăng sai số dx/dy so với §2.2 (98,2% giống, 0 lần lật
  ngưỡng 0,5).

### §2.4. Thí nghiệm blur-overlay (nhiệm vụ (m)-251) — KHÔNG GIỮ

- Cờ mới `STABILIZE_FOLD_BLUR_OFFSCREEN` (`stabilizePreview.ts`).
  Khi true: base vẫn gộp (vẽ trực tiếp lên ctx chính), overlay blur
  denoise vẽ qua offscreen (`enhanceBlurOverlaySource` mới trong
  preview.tsx — chỉ vẽ overlay blur lên enhanceCanvas với cùng hình học
  zoom/shift, blur filter và alpha như bước blur của
  `enhancePreviewSource`, không base, không cssFilter; thời gian overlay
  tính vào bucket offscreen khi stabilize bật).
- Run 1 = false (đường gộp 251); run 2 = true (biến thể).
- **Kết quả:** bal/off 0,42× (run 2) vs 0,32× (run 1) — NHƯNG 0,42× nằm
  trong dải 251 (0,40–0,47×) và thứ tự số theo tải (nặng 0,32 < vừa
  0,42 ≈ nhẹ 0,40–0,47) giải thích tốt hơn theo đường blur. Biến thể
  còn ĐẮT hơn: bucket draw bal 36,82 vs 24,2 ms/lần (upload canvas
  `willReadFrequently` lên GPU mỗi tick) và làm lệch số §8 denoise
  (noisy720/d05 5,0192 → 5,3037; noisy1080/d05 4,9827 → 4,8423 — lưới
  resample khác, như đã dự báo ở §3 đợt 251). **Giả thuyết KHÔNG được
  xác nhận → QUYẾT GIỮ false.** Hàm `enhanceBlurOverlaySource` vẫn nằm
  trong code (chỉ dùng khi cờ true) để đợt sau thí nghiệm tiếp nếu cần.
- Lưu ý: run 2 đo cả replicate tracking lẫn thí nghiệm blur cùng lúc;
  §8 run 2 phản ánh đường blur offscreen, §8 run 1 phản ánh đường gộp
  251 (đối chiếu tính xác định với 251).

### §2.5. Đã loại (có lý do đo được)

- V3 (96×54, khối 16×14): chỉ 75,7% giống trong 0,5 px — lượng tử hóa
  quá thô. V4 (integral-image lower-bound pruning): đúng tuyệt đối
  (0/111 khác V2) nhưng chỉ nhanh hơn V2 ~7% (chỉ bỏ 25,5% ứng viên)
  — không đáng thêm code. Tìm kiếm 2 cấp: test 246 khóa là thiếu cực
  tiểu hẹp. Thu hẹp bán kính ±12: rủi ro mất cực tiểu. Ước lượng cách
  tick: phá cổng validity MIN_TRACKED=5.

## §3. MAE (so với baseline 250 — nhãn đúng)

| variant | run 1 (n=3) | run 2 (n=3) | **pooled (n=6)** | baseline 250 | Δ |
|---|---|---|---|---|---|
| stab10 | 17,80 | 17,68 | **17,74** | 18,25 | −0,51 |
| stab15 | 18,57 | 15,32 | **16,94** | 12,94 | +4,00 |
| stab21 | 19,19 | 19,55 | **19,37** | 17,50 | +1,87 |
| bal | 19,23 | 15,71 | **17,47** | 16,89 | +0,58 |

- Chi tiết run 1: stab10 17,48/17,50/18,43; stab15 16,75/18,02/20,93;
  stab21 21,64/17,66/18,27; bal 24,64/17,22/15,84.
- Chi tiết run 2: stab10 21,05/17,18/14,81; stab15 13,93/18,77/13,26;
  stab21 18,14/20,22/20,28; bal 15,35/17,17/14,62.
- Khác: none (control) 2,18 / 2,26 (đúng; MAE 18,15 của run 1 đợt 251 là
  dị thường lệch 1 khung); static720/stab10 2,2927 / 2,2929 (khớp
  2,29); shaky1080/bal 18,39 / 15,63 (pooled 17,01); stab6 27,90 /
  19,06 (pooled 23,48); stab15-vs-stab20 19,58 / 21,25; stab21-vs-stab20
  15,92 / 16,88.
- **Kết luận: MAE không cải thiện hệ thống; không variant nào ≤15.**
  Tối ưu tracking (§2) không đổi MAE — chênh lệch run-to-run (±3–4)
  lớn hơn mọi hiệu ứng của tối ưu. MAE vẫn bị giới hạn bởi độ trễ +
  nhãn, không bởi chi phí tìm kiếm.

## §4. Test / build / click-test

- **Hồi quy unit 245–252: 87/87 PASS** (245: 15, 246: 10, 247: 14,
  248: 5, 249: 7, 250: 17, 251: 12, 252: 7 — test 252 mới: luma U8,
  estimator Uint8 recovery + blocksUsed=5, Uint8 vs Float64 giống
  dx/dy, khung phẳng, nhãn rVFC).
- **tsc --noEmit (apps/web): 0 lỗi** (17:58:48Z — trước đổi code; và
  19:28:36Z — sau khi hoàn cờ blur về false).
- **Probe headed 22/22 cả 2 run** (run 1: 19:01:02Z; run 2: 19:16:40Z),
  validity 20/20 mỗi run.
- **Click-test 252: 8/8 PASS** (19:30:39Z) — B1 denoise pixel đổi thật
  (mean abs diff 1,6842, 40,94% kênh đổi); B2 stabilize trên khung pause
  pixel KHÔNG đổi (bỏ zoom giả, diff 0); B3 tắt trả đúng khung gốc
  (A→D mean 0); H9 0 lỗi trang.
- **Build:** baseline (trước đổi code) 17:43:54–17:44:51Z PASS 45,90 s,
  `index-DhWxpmb0.js` 1.806,80 kB, md5
  `8f2569c9124ec0c05bb29ca51dc50042` — trùng 251. Build run 1 (cờ false
  chưa có) 18:46:50–18:47:18Z PASS 23,43 s, `index-B6fQ6OR6.js`, md5
  `3d284e5bf62baa033a93cebe7593b7f4`. **Build cuối (cờ false, sau revert)
  19:29:54Z PASS 10,52 s, cùng bundle `index-B6fQ6OR6.js`, md5
  `3d284e5bf62baa033a93cebe7593b7f4`** — trùng y hệt build run 1 (cờ
  false được constant-fold, nhánh overlay chết bị tree-shake).

## §5. rVFC làm nhãn (referee: est_err used vs tick, px est)

| | used (rVFC) | tick | Δ | thắng snapshot |
|---|---|---|---|---|
| run 1 (n=290) | 0,762 | 0,833 | −8,5% | 8 vs 7 |
| run 2 (n=406) | 0,640 | 0,892 | −28,2% | 14 vs 1 |
| **pooled (n=696)** | **0,691** | **0,868** | **−20,3%** | **22 vs 8** |

- est_err (used) theo variant — run 1: stab10 0,811 / stab15 0,574 /
  stab21 0,615 / bal 1,149 (gồm shaky1080/bal 2,673) / stab6 0,831;
  run 2: stab10 0,641 / stab15 0,603 / stab21 0,513 / bal 0,915 (gồm
  shaky1080/bal 2,041) / stab6 0,468.
- Nguồn nhãn run 1: 100% rvfc trừ stab6 (1 ct-fresh + 10 rvfc).
  Run 2: 100% rvfc (38/38 static, 15/15 shaky1080/bal; các snapshot
  khác tương tự).
- **Kết luận:** rVFC tiếp tục thắng tick pooled (−20,3%, gần −23% của
  251). est_err tuyệt đối đợt này cao hơn 251 (used pooled 0,691 vs
  0,582) — do tick thưa hơn dưới tải nặng (playhead-fps 10,6–19,0 vs
  ~28 ở 251) làm delta giữa các khung vẽ lớn hơn; cả hai nhãn đều tệ
  đi cùng lúc (tick 0,868 vs 0,752), nên không phải lỗi của lưới 5
  khối. Không đề xuất lại rVFC (đã nhận ở (k)-250).

## §6. FPS + bucket (tách 252)

### §6.1. FPS paints/s (mean 2 run — cách tính như 251)

| | run 1 | run 2 | **pooled** | 251 pooled |
|---|---|---|---|---|
| off | 10,61 | 19,03 | **14,82** | 28,05 |
| stab10 | 10,96 | 13,90 | **12,43** | 25,60 |
| bal | 3,43 | 8,00 | **5,72** | 12,31 |
| **stab/off** | **1,03×** | **0,73×** | **0,84×** | 0,91× |
| **bal/off** | **0,32×** | **0,42×** | **0,39×** | 0,44× |

- rfMean (ms/tick): run 1 off 25,09 (median 14,3) / stab 43,33
  (median 45,4) / bal 83,65 (median 76,1); run 2 off 13,9 (median 10,9)
  / stab 28,9 (median 25,8) / bal 64,6 (median 57,5). Pooled rfMean:
  off 19,50 / stab 36,12 / bal 74,13.
- **Mục tiêu FPS pooled ≥1,00× KHÔNG ĐẠT (0,84×).** Run 1 chạm 1,03×
  (lần đầu P1 vượt 1,00× trong 1 run) nhưng run 2 tụt 0,73×. Máy đợt
  này tải nặng gấp 2–3× (off paints/s 10,61/19,03 vs 28,23/27,86 ở
  251) — ms tuyệt đối không so được liên đợt; tỉ lệ bị nhiễu theo tải.
  Bench offline (§2) là bằng chứng sạch cho hiệu quả tối ưu (−38%);
  live cần đo lại ở tải nhẹ để kết luận.

### §6.2. Bucket stab10 (ms/lần, mean 2 run)

| bucket | run 1 | run 2 | **pooled** | 251 pooled |
|---|---|---|---|---|
| capture | 11,53 | 3,71 | **7,62** | 4,42 |
| search | 7,35 | 4,88 | **6,12** | 3,46 |
| ring | 14,18 | 6,07 | **10,13** | 1,32 |
| offscreen | 0 | 0 | **0** | 0 |
| draw | 1,83 | 2,19 | **2,01** | 0,60 |
| held | 8,36 | 11,91 | **10,14** | 3,17 |
| **tracking** | **18,81** | **8,56** | **13,69** | **7,90** |

- Bucket bal pooled: capture 11,77 / search 6,91 / ring 11,55 /
  offscreen 1,65 (0 run 1, 3,29 run 2 — overlay blur qua offscreen) /
  draw 30,51 (24,2 run 1, **36,82 run 2** — upload canvas
  willReadFrequently) / held 11,58 / tracking 18,21.
- **Đọc đúng:** mọi bucket đều phồng ~2–3× theo tải (ring 10,13 vs
  1,32; held 10,14 vs 3,17 — cả drawImage thường cũng chậm lại khi máy
  tranh chấp). So sánh tuyệt đối liên đợt KHÔNG có ý nghĩa; chỉ tỉ lệ
  trong cùng run và bench offline là đáng tin.
- folded: stab 54/54 run 1, 59/59 run 2; bal 22/22 run 1, 43/43 run 2.

## §7. §8 kiểm lại (denoise/deinterlace)

| test | run 1 | run 2 | 251 run 2 | nhận xét |
|---|---|---|---|---|
| noisy720/d05 | 5,0192 (RMSE 8,3737) | **5,3037** (RMSE 8,7622) | 5,0192 | run 1 khớp y hệt 251 run 2 (xác định); run 2 lệch do blur offscreen (lưới resample khác) |
| noisy1080/d05 | 4,9827 (RMSE 8,4072) | **4,8423** (RMSE 7,8517) | 4,9827 | như trên |
| interlaced720/deint0 | 2,4 | 2,4 | 2,4 | xác định |
| comb720/deint-d05 | 5,9111 | **6,0094** | 5,9111 | run 1 khớp y hệt; run 2 lệch do blur offscreen |

- **Kết luận:** đường gộp 251 (run 1) cho §8 xác định hoàn toàn vs 251
  run 2 — 4/4 số khớp. Biến thể blur offscreen làm lệch số denoise
  (dự báo §3 đợt 251) — thêm một lý do giữ false (§2.4).

## §8. Độ trễ + tính hợp lệ

- Độ trễ (stabilizeDelayMs): run 1: 233–533 ms (mean 302); run 2:
  233–367 ms (mean 264,5); pooled 233–533 ms.
- Validity: run 1: 20/20 (17 lần thử 1, 3 lần thử 3); run 2: 20/20
  (15 lần thử 1, 5 lần thử 2); **pooled 40/40, 0 INVALID**.
- est_err 1080 vẫn yếu (shaky1080/bal used 2,673 run 1 / 2,041 run 2,
  ~3–4× 720p) — nợ đứng từ 251, chưa xử lý đợt này (xem §10).

## §9. Cửa đo + build (gate) — bài học F-251-P1-1 đã áp dụng

- **DECODE (P3-252):** marker lên 17:55:30Z, xuống 18:36:56Z. Trong
  cửa này P1 CHỈ làm việc ở /tmp (bench, GT/.trf, draft LIMITS) —
  KHÔNG ghi repo/hidden_files. Build baseline xong 17:44:51Z (TRƯỚC
  khi S1 mở 17:55:30Z) — đúng bài học F-251-P1-1 (build 251 hạ cánh
  trong S1). Build run 1 18:46:50–18:47:18Z (sau khi DECODE đóng,
  gate CLEAR).
- **W1 (T4-252):** cửa 1 mở 19:16:43Z (3 s SAU khi probe run 2 kết thúc
  19:16:40Z — không ảnh hưởng run 2); cửa 2 mở 19:21:07Z; cửa 3 mở
  19:23:15Z (attempt 3). Gate chặn 19:17–19:27Z; P1 chờ, KHÔNG ghi
  trong lúc chặn (compare run 2 chạy 19:27:29Z sau khi gate CLEAR
  19:27:18Z). Watcher run 2 (pid 141385) không ghi FLAG-HIEN trong lúc
  probe chạy.
- **Build cuối:** 19:29:54Z, gate CLEAR, sau khi DECODE đóng và giữa
  các cửa W1 — bundle trùng y hệt build run 1 (md5
  `3d284e5bf62baa033a93cebe7593b7f4`).
- **Quy tắc gate áp dụng mọi lần ghi:** kiểm `gate252.sh` trước mỗi
  lần ghi; nếu CHẶN thì không ghi. Không lần ghi nào vi phạm cửa đợt
  này (khác 251: 263 file dist trong S1).

## §10. Nợ / việc chưa làm (chuyển 253)

- (a) **A/B validity nhãn (rVFC vs tick)** — cần cờ chuyển nhãn +
  hỗ trợ probe; chưa làm đợt này (hết thời gian sau 2 run probe + chờ
  W1). Rời 253.
- (b) **Kiểm lại comb bằng seek nhiều lần trong 1 run** — cần sửa
  probe; chưa làm. Rời 253.
- (c) **Estimator 1080 yếu** (est_err ~2,0–2,7 px est, ~3–4× 720p) —
  nợ đứng từ 251.
- (d) **Lưới 5 khối trên footage đa dạng** — mới xác nhận trên fixture
  + synthetic; cần đo trên footage thật đa dạng hơn.
- (e) **FPS pooled ≥1,00× chưa đạt (0,84×)** — cần đo lại ở tải nhẹ
  để tách hiệu quả tối ưu khỏi nhiễu tải; hoặc đo thêm run 3.
- (f) **bal/off 0,39×** — blur-overlay không phải nguyên nhân (xem
  §2.4); cần hướng khác (ví dụ blur nửa độ phân giải) — thí nghiệm
  253.
- (g) **Capture** vẫn là bucket lớn nhất trong tracking (pooled 7,62
  ms/lần) — tách capture khỏi search, đo riêng ở 253.
- (h) T5-252 xử lý watcher cho #214 (boot #213 đã chết khi đóng đợt
  này hay chưa — P1 không phán).

## §11. File stage (đợt 252 — P1)

9 entry (xem paths-loop/phase9-round252-p1.txt — NUL-delimited, có
trailing NUL):

1. `apps/web/src/lib/stabilizePreview.ts` — tối ưu tracking + cờ thí
   nghiệm blur (md5 `a16c275b345ee8cdc77d37b034d881b3`)
2. `apps/web/src/preview.tsx` — luma Uint8 + `enhanceBlurOverlaySource`
   (md5 `45683954b64016caf63509bac2eda54c`)
3. `apps/web/src/lib/stabilizePreview252P1.test.ts` — test mới, 7 test
   (md5 `bbd7e503318fff45307d10bbbb07a1ee`)
4. `apps/web/src/lib/stabilizePreview245P1.test.ts` — blocksUsed >= 5
   (md5 `24833c392b50348a75d8024f6eb2a226`)
5. `apps/web/src/lib/stabilizePreview246P1.test.ts` — blocksUsed >= 5 +
   full-search reference lưới bàn cờ
   (md5 `69bcace4a73ec623f3212b3da101e330`)
6. `apps/web/src/lib/stabilizePreview249P1.test.ts` — blocksUsed = 5
   (md5 `4b8723d9800b855c0ac219c06595eb90`)
7. `apps/web/scripts/clicktest-enhance-preview252-pipe.mjs` — click-test
   252 (md5 `0b108d6767f245abdc5de45f49d6015a`)
8. `docs/PHASE9_ROUND252_P1_LIMITS.md` — file này
9. `docs/PHASE9_ROUND252_P1_LIMITS.done` — 0 B

Không có file binary, không entry hidden_files, không đường dẫn tuyệt
đối. Tôn trọng 40 mục loại trừ đứng.
