# PHASE9_ROUND256_P1_LIMITS.md — P1-256 (Editing Core: A/B stabilize)

> Đợt 256 P1 — A/B CÓ KIỂM SOÁT (quyết (b)-255 của parent): time-33 vs frame-2
> vs off, CÙNG đợt, CÙNG blur-half — kết luận nguyên nhân hồi quy MAE 255.
> Boot #220 → #221 (2 reboot trong đợt, xem §8). Hạn cứng 08:35:51Z.
> Neo: parent-255 (agg `f4cdeb44`, ĐỢT SẠCH #36, (q) parent-255 = 45).

## §1. Kết quả chính (đọc trước)

| Nhiệm vụ (b)-255 | Kết quả |
|---|---|
| (1) A/B time-33 vs frame-2 vs off, cùng đợt, cùng blur-half | **LÀM — 3 arm, 25/25 pass mỗi run** (A time / B frame / C off; manifest estimateMode khớp từng arm) |
| (2) MAE arm tốt nhất stab10 ≤ 15 | **KHÔNG ĐẠT — không arm nào ≤ 15:** A 20,70 / B 16,99 / C 17,14 |
| (3) FPS: chỉ tỉ lệ SẠCH (loại run sập paints/s khỏi pooled) | **KHÔNG ĐÁNH GIÁ ĐƯỢC — cả 3 run đều sập** (off 8,85 / 16,21 / 17,85 < 18): 0 run sạch; tỉ lệ pooled 0,74× là số tải-nặng, không phải tín hiệu sản phẩm |
| (4) Đo lại đầy đủ: MAE stab10 + pooled stab 27 giá trị t (mean t-only) | **LÀM — nhưng KHÔNG pooled-3 gộp arm** (3 arm khác config; gộp là sai phương pháp): báo theo arm (stab9v: A 18,11 / B 15,55 / C 16,53) + chênh lệch arm |
| (5) Seek-compare độc lập cho RAW_FN | **GIỮ — seek 5,71/6,00/6,22 cả 3 arm** (khớp seek-compare độc lập từng số; rawCt==targetT A 8/23 / B 10/23 / C 11/23) |
| (6) Rebuild bundle mới; rVFC GIỮ auto; BLUR_HALF_RES=true GIỮ FINAL | **LÀM — KẾT LUẬN: REVERT về frame-2** (xem §4). Bundle cuối `index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e` (rebuild byte-identical với build run B) |
| (7) tsc 0, unit tests, click-test | **tsc exit 0; unit 145/145 PASS** (245–256, trạng thái cuối); **click-test 8/8 PASS ở MODE=time** (trước A/B) **và 8/8 PASS ở trạng thái cuối frame** (attempt 5, 07:52:26Z; attempts 1–4 lỗi hạ tầng — reboot #40 + hết disk quota, xem §7) |

- **MAE stab10 theo arm (3 giá trị t/arm): A time-33 = 20,70** (22,15/22,65/17,30) / **B frame-2 = 16,99** (17,35/17,78/15,82) / **C off = 17,14** (14,68/17,06/19,67).
- **Chênh lệch arm:** B−A = **−3,71**; C−A = **−3,56**; C−B = **+0,15** (stab9v: B−A −2,56; C−A −1,59; C−B +0,98). Arm tốt nhất cả stab10 lẫn stab9v: **B (frame-2)**.
- **KẾT LUẬN HỒI QUY (§4 — ĐỌC KỸ): A/B này KHÔNG tách được cơ chế stride**, vì nhánh skip KHÔNG BAO GIỜ chạy trong cửa sổ FPS đo được (skippedDelta = 0 cả A lẫn B — paints chỉ 7–16/s, quá thưa so với ngưỡng ~30/s để skip kích hoạt). Cả 3 arm hành xử ≈ off trong cửa sổ đo; chênh lệch arm −3,71 nằm trong biên độ dao động liên-run của 3 run hành xử-như-off (17,0–20,7). **Hồi quy 255 KHÔNG được chứng minh là do time-stride — nhưng time-stride cũng KHÔNG được minh oan.** Bằng chứng tốt nhất còn lại vẫn là đối chiếu 254↔255 (cơ chế đều kích hoạt): frame-2 hơn time-33 3,42 pooled — ủng hộ frame-2. **Quyết cuối: REVERT hot path về frame-2** (MODE=frame; bundle run B). Cần kiểm lại time-33 trên máy yên (paints ≥25/s) + đo skip trong phase snapshot nếu parent muốn kết luận dứt điểm — xem §9.
- **Cờ cuối:** `STABILIZE_LABEL_FORCE=null` (auto), `STABILIZE_BLUR_HALF_RES=true` (FINAL — GIỮ),
  `STABILIZE_FOLD_BLUR_OFFSCREEN=false` (giữ), `STABILIZE_ESTIMATE_MODE="frame"` (mới — kết luận A/B 256, revert từ "time" của 255).
- **Kiểm hồi quy trước/sau patch:** 129 test cũ (245–255) vẫn PASS trong bộ 145 sau patch + click-test 8/8 ở MODE=time + 3 run headed 25/25 mỗi run.

## §2. Thay đổi code (đợt 256 P1)

### §2.1. `apps/web/src/lib/stabilizePreview.ts`
1. Mới: `STABILIZE_ESTIMATE_MODE: "time" | "frame" | "off" = "time"` (sau A/B đổi thành `"frame"` — trạng thái cuối) + helper thuần `stabilizeShouldSkipEstimateByMode(...)`: "off" không bao giờ bỏ; "frame" chỉ xét gap-frame (bỏ qua đồng hồ tường); mọi giá trị khác ("time" + lạ) dùng cửa thời gian + trần gap.
2. Sửa comment `STABILIZE_ESTIMATE_STRIDE`: dùng lại ở hot path khi MODE=frame (A/B).
3. Không đổi: `STABILIZE_ESTIMATE_STRIDE = 2`, `stabilizeShouldSkipEstimate` (254), `STABILIZE_ESTIMATE_MIN_INTERVAL_MS = 33`, `STABILIZE_ESTIMATE_MAX_SKIP_GAP_FRAMES = 2`, `stabilizeShouldSkipEstimateByTime`, `stabilizeShouldSkipEstimateTimeWindow` (255), `STABILIZE_BLUR_HALF_RES = true` (FINAL), `STABILIZE_LABEL_FORCE = null`.

### §2.2. `apps/web/src/preview.tsx`
1. Hot path rẽ nhánh theo `STABILIZE_ESTIMATE_MODE` qua `stabilizeShouldSkipEstimateByMode` (thay gọi trực tiếp `stabilizeShouldSkipEstimateTimeWindow`); import cũ bỏ (không còn dùng ở đâu khác — grep 0 kết quả).
2. Phần còn lại không đổi (cache-hit, estimate thật, `estimatedAtMs`).

### §2.3. Test mới `apps/web/src/lib/stabilizePreview256P1.test.ts` (16 test)
- Cờ mặc định MODE=frame (kết luận A/B — đã sửa từ "time" sau khi chốt) / 33 ms / gap 2 / stride 2 / blur-half true.
- off không bao giờ bỏ; frame chỉ xét gap (gap 1 bỏ dù dt=2000 ms; gap 2/0/âm không bỏ; tracked<3 / không có frame trước không bỏ); time như 255 (dt<33 + gap 1–2 bỏ; dt≥33 / gap 3 / gap 0 / tracked<3 / null không bỏ); mode lạ rơi về nhánh time.

### §2.4. Kit đợt 256 (hidden_files/round256-p1/)
probe-256-p1-parity.mjs (thêm env P1_256_MODE → manifest estimateMode),
compare-256-p1.mjs, compare-256-p1-seek.mjs (+runB/runC), exp-traj256.py,
means-256-p1.py (MỚI — arm-aware: KHÔNG pooled-3 gộp arm; chênh lệch arm;
noise-control slot không phụ thuộc stride; FPS sạch với ngưỡng off ≥ 18),
run256.sh (flip MODE theo arm: A=time, B=frame, C=off; verify consts trước mỗi run),
run-tests256.sh (245–256), gate256.sh, watch-flag256.sh, run-heavy256.sh,
wait-decode256.sh (v1 — GO giả, xem §8) + wait-decode256b.sh (v2 — debounce 60 s).

## §3. Estimator + MAE + A/B

### §3.1. GT cross-check (cả 3 run)
`.trf` vs GT (có dấu trừ): mean|gt+trf| **dx=0,00 px, dy=0,00 px** cả 2 fixture (shaky720, shaky1080), cả 3 run. GT sạch.

### §3.2. MAE preview vs render vidstab (BT.709, step-2; 3 arm; t-only)

| Slot | A time-33 (t1/t2/t3) | B frame-2 (t1/t2/t3) | C off (t1/t2/t3) |
|---|---|---|---|---|
| stab10 | 20,70 (22,15/22,65/17,30) | 16,99 (17,35/17,78/15,82) | 17,14 (14,68/17,06/19,67) |
| stab15 | 16,27 (19,56/11,60/17,65) | 17,50 (15,04/20,89/16,57) | 17,50 (19,84/14,86/17,79) |
| stab21 | 17,37 (14,83/21,62/15,66) | 12,15 (13,72/7,01/15,72) | 14,94 (22,69/8,84/13,29) |
| **stab9v** (9 giá trị t) | **18,11** | **15,55** | **16,53** |
| bal | 17,07 (17,97/16,09/17,16) | 18,30 (20,39/20,38/14,12) | 17,75 (23,69/14,00/15,55) |
| none | 18,15 | 20,45 | 2,26 |
| stab6 | 21,47 | 19,25 | 21,77 |
| static720/stab10 | 2,29 | 2,29 | 2,29 |
| noisy720/d05 | 5,25 | 5,25 | 5,25 |
| noisy1080/d05 | 4,81 | 4,81 | 4,81 |
| interlaced720/deint0 | 2,40 | 2,40 | 2,40 |
| comb720/deint-d05 | 6,00 | 6,00 | 6,00 |
| shaky1080/bal | 16,97 | 15,17 | 17,92 |
| comb seek @1/2/3s | 5,71/6,00/6,22 | 5,71/6,00/6,22 | 5,71/6,00/6,22 |

### §3.3. Chênh lệch arm + noise-control
- stab10: B−A = −3,71; C−A = −3,56; C−B = +0,15. stab9v: B−A = −2,56; C−A = −1,59; C−B = +0,98.
- **Noise-control (5 slot không phụ thuộc stride): spread = 0,00 cả 5 slot** (static 2,29; noisy720 5,25; noisy1080 4,81; interlaced 2,40; comb 6,00 — giống hệt cả 3 arm) → **pipeline đo ổn định**.
- **`none` spread = 18,19** (A 18,15 / B 20,45 / C 2,26): nhiễu khung hạ cánh LỚN trong đợt này — 1 run/arm không đủ để tách nhiễu hạ cánh khỏi hiệu ứng arm (xem §4).

### §3.4. KẾT LUẬN hồi quy — vì sao A/B này không tách được cơ chế
**Bằng chứng cứng (cửa sổ FPS 4 s, đo trực tiếp): skippedDelta = 0 ở cả A lẫn B** (A: trackCalls 33 / rfN 35; B: 29/31; C: 0 theo thiết kế, 79/82). Nhánh skip không chạy lần nào: paints chỉ 7–16/s → dt giữa các tick 60–140 ms (time cần <33 ms) và gap giữa các khung đã vẽ ~2–4 frame (frame cần đúng 1). Cơ chế skip chỉ kích hoạt khi paints ≈30/s (như 255: 21–30 paints/s → skippedDelta 45/27/50).
**Hệ quả:** trong cửa sổ đo, cả 3 arm đều ước lượng thật mọi khung đã vẽ — hành xử ≈ off. Chênh lệch arm −3,71 do đó KHÔNG quy được cho cơ chế skip; nó nằm trong biên độ dao động của 3 run hành xử-như-off (stab10 16,99–20,70; trung bình 18,28; độ lệch chuẩn ≈2,1). Đặt cạnh đó: hồi quy 254→255 là +3,42 pooled — cùng cỡ với biên độ dao động này.
**Bằng chứng phụ (đã ghi nhận, CHƯA chứng minh): mật độ mẫu quỹ đạo stab10** (n_traj / frame-span): A 0,13 / B 0,38 / C 0,54. Dự đoán không-skip từ paints cửa sổ FPS: A 0,28 / B 0,24 / C 0,54. C khớp đúng dự đoán (off); B ≈ dự đoán (không skip); A chỉ bằng ~NỬA dự đoán — gợi ý A CÓ skip trong phase snapshot (bùng tick dồn sau seek: sau seek, video đuổi kịp → nhiều tick <33 ms → time-window bỏ qua), trong khi B không skip (gap sau seek lớn → ước lượng thật). Mẫu này phù hợp với giả thuyết 255 (lấy mẫu không đều làm xấu MAE) nhưng KHÔNG chứng minh được: paints trong phase snapshot chỉ ước lượng từ cửa sổ FPS, không đo trực tiếp; mật độ còn nhiễu bởi cache-hit và tốc độ playhead.
**Phán:** (1) Hồi quy 255 KHÔNG được chứng minh là do time-stride. (2) Time-stride cũng KHÔNG được minh oan — arm time tệ nhất (20,70) + dấu hiệu skip sau seek + đối chiếu 254↔255 (cơ chế đều kích hoạt, frame-2 hơn 3,42 pooled). (3) **REVERT về frame-2:** frame-2 không thua off khi tải nặng (cùng hành xử ≈ off) và đã chứng minh tốt hơn khi tải nhẹ (254: pooled 15,06; FPS run C 0,99×); time-33 chưa chứng minh được lợi ích nào (0 skip khi tải nặng; pooled tệ nhất khi kích hoạt ở 255). Gánh nặng chứng minh thuộc về cơ chế mới — nó chưa qua được.

## §5. rVFC validity + FPS + bucket

### §5.1. rVFC (pooled 3 run — nhãn rVFC không phụ thuộc arm)
- Pooled 720p (trọng số theo n): rVFC **0,65** vs tick **0,81** (n=882/854) — rVFC vẫn thắng (255: 0,515 vs 0,760; cả hai đều tệ hơn — ước lượng nhiễu hơn dưới tải nặng).
- Pooled 1080p: rVFC **1,38** vs tick **1,38** (n=21/20 — mẫu nhỏ: 1 snapshot/run; 255: 0,747 vs 0,793, n=37/36) — hòa, không kết luận được ở 1080p đợt này.
- **Validity: 23/23 mỗi run (69/69 pooled).** Attempts: A 20×1 + 3×2; B 20×1 + 2×2 + 1×3; C 20×1 + 2×2 + 1×3.
- **rVFC GIỮ auto; STABILIZE_BLUR_HALF_RES=true GIỮ làm FINAL.**
- Applied-vs-centered (boxcar21, pooled theo run): A 6,89 px (n=174) / B 6,08 (n=247) / C 6,75 (n=375) — ngang 255 (6,12). Delay: A mean 328 ms (233–500) / B 300 ms (233–367) / C 274 ms (233–333) — ngang 255 (280 ms).

### §5.2. FPS (cả 3 run đều SẬP — không có tỉ lệ sạch)

| Run (arm) | off | stab10 | bal | stab/off | bal/off | rfMean stab | trackCalls | skippedDelta | rfN stab |
|---|---|---|---|---|---|---|---|---|---|
| A (time-33) | 8,85 | 8,34 | 2,56 | 0,94× | 0,29× | 52,44 ms | 33 | 0 | 35 |
| B (frame-2) | 16,21 | 7,13 | 3,18 | 0,44× | 0,20× | 62,18 ms | 29 | 0 | 31 |
| C (off) | 17,85 | 16,20 | 10,28 | 0,91× | 0,58× | 27,09 ms | 79 | 0 | 82 |
| **Pooled paints/s** | **14,30** | **10,56** | **5,34** | **0,74×** | **0,37×** | — | — | **0** | — |

- **Cả 3 run off < 18 paints/s → SẬP theo ngưỡng đứng (off sạch thấp nhất từng đo: 19,77 ở 254)** → loại khỏi tỉ lệ sạch; **KHÔNG CÓ tỉ lệ FPS sạch đợt này — mục tiêu FPS không đánh giá được.** Tỉ lệ pooled 0,74× (mean tỉ lệ từng run 0,76×) là số tải-nặng, không phải tín hiệu sản phẩm: loadAvg lúc mở probe A 9,56 / B 4,74 / C 4,52; rfMean off A 36,94 ms (median 15,6 — vài tick kẹt dài) vs C 15,02 ms.
- Bucket (stab10): A capture 3,88 + search 11,73 + ring 16,14 + draw 1,32 + held 20,21; B capture 4,66 + search 8,63 + ring 19,20 + draw 4,74 + held 25,63; C capture 2,86 + search 4,80 + ring 6,74 + draw 1,15 + held 11,53. **`held` chiếm phần lớn rfMean ở A/B** (20–26 ms) — khung video bị giữ dưới tải, không phải chi phí estimator. Tracking stab: A 15,31 ms/lần (n=33) / B 13,05 (n=29) / C 7,64 (n=79).
- bal skippedDelta = 0 cả 3 run (đúng thiết kế — bal tick thưa).

## §6. RAW_FN fix — đo lại + comb seek
- Seek rawCt (@1,0/2,0/3,0): **1,0/2,0/3,0 cả 3 arm** (seek-compare độc lập khớp từng số: 5,71/6,00/6,22).
- MAE seek chính = seek-compare độc lập: A/B/C đều 5,71/6,00/6,22 — fix GIỮ HIỆU QUẢ.
- rawCt==targetT (snapshot phát thật): A 8/23 / B 10/23 / C 11/23 (255: 8/23, 12/23, 11/23) — vẫn miss do PLAY_TO + polling 500 ms; nợ cũ, không tệ hơn.

## §7. Cửa đo + build (gate) + sự cố
- **DECODE đợt 256:** S1 marker DAT 05:49:11Z (hidden_files/DECODE-MEASURING); marker biến mất 05:52:32Z rồi tạo lại 05:52:38Z (driver-256 bắt đầu, boot c913aebb) — khoảng trống 6 s giữa S1 và D1; **GO 06:41:42Z** (driver kết thúc, exit 0). **P1 0 lần ghi repo-1 trong cửa DECODE.** Patch repo-1 lần đầu 06:43:46Z (sau GO, gate CLEAR 06:43:41Z). Bài học: waiter v1 thoát nhầm ở GO giả 05:52:32Z — waiter v2 (debounce: marker vắng 60 s liên tục mới tính GO) đã dùng từ đó.
- **W1 (T4 đo yên #121):** W1-ACTIVE lên ~07:17Z, chặn ĐÚNG 2 lần: run C launch đầu 07:19:22Z (gate BLOCKED — không flip MODE, const vẫn frame) + compare-seek run B lần đầu (exit 1, gate). W1 hết ~07:21:15Z; run C chạy lại 07:21:20Z; seek B chạy lại exit 0 (kết quả khớp A/C từng số).
- **REBOOT #39 (#219→#220, ~05:40:07Z):** boot #219 (btime 1796704963 = 04:42:43Z, boot_id 99a7080d-…) chết; boot #220 (btime 1796708407 = 05:40:07Z, boot_id c913aebb-8dce-4d0b-bde0-46f61e0e716d) lên. #219 sống 3.444 s. Journal #219 ĐÃ MẤT (journalctl chỉ còn boot mới). Session P1 sống sót (home persists); kit tạo 05:41Z+ trên #220; không mất việc. **Khởi động lại sau #39 (bổ sung theo yêu cầu parent, xác minh lại 07:54Z): KHÔNG có run nào cần chạy lại** — trước #39 P1 chỉ chạy 2 exec đọc (xong 05:39:39Z, chưa mở run nào); sau #39: tạo kit ~05:41Z, gate check 05:43:17Z, waiter v1 05:43:51Z, patch 06:43:46Z — tất cả trên #220. Run A/B/C + 3 build + rebuild cuối (07:38:42Z) đều chạy trên #220 (06:47Z–07:38Z, log run-A/B/C đối chiếu được); bundle xác minh lại md5 sau reboot #40 (07:46Z, khớp). Fixture tmp-data là symlink sang round254-p1/tmp-data (còn nguyên) — không cần rebuild fixture. Ghi nhận #39 của T10-256b (cc256-status-open.md, kiểm 2 lần 05:42:56Z + 05:44:41Z) khớp từng số với kiểm độc lập của P1 (~05:57Z).
- **REBOOT #40 (#220→#221, ~07:40:26Z):** boot #220 chết; boot #221 (btime 1796715626 = 07:40:26Z, boot_id f881ee35-0a9c-43a0-89a6-27e500ad62c3) lên. #220 sống 7.219 s. Giết click-test cuối attempt 1 bằng SIGTERM (~07:40:56Z). Trạng thái cuối đã xác minh còn nguyên sau reboot (MODE=frame, bundle md5 khớp).
- **Build:** A `index-DADCQ5Ks.js` 1.812.256 B md5 `6d3aec53dc0e029341b848e8377afc7c` (MODE=time); B `index-CRvYlVlt.js` 1.811.983 B md5 `5f134995b367bd5c2fdd30239df4fc2e` (MODE=frame); C `index-CmzBH1Ly.js` 1.811.803 B md5 `2aea9a2898ed21af36567662aede8cba` (MODE=off). **Bundle cuối (rebuild sau khi chốt MODE=frame): `index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e` — byte-identical với build run B. T8 chạy O8 trên bundle này và kiểm lại md5.**
- **tsc:** exit 0 (06:45:51Z, log 0 B; build cuối cũng chạy tsc — exit 0). **Unit tests: 145/145 PASS** (245–256: 15+10+14+5+7+17+12+7+14+11+17+16; trạng thái cuối MODE=frame, FAIL=0). Lưu ý: lần chạy suite đầu, test 246 FAIL 1 lần do ngưỡng thời gian (tăng tốc 1,63× < 2×, load ~5) rồi PASS 10/10 ở 2 lần chạy lại — ngưỡng timing nhạy tải, không phải hồi quy (check đúng 40/40 vẫn pass trong lần fail; estimateTranslation không bị patch đụng tới).
- **Click-test:** 8/8 PASS ở MODE=time (06:47:25Z, exit 0). Ở trạng thái cuối MODE=frame: attempt 1 bị reboot #40 giết (SIGTERM ~07:40:56Z, chỉ tới vite-dev-up); attempt 2 kẹt ở B0 (CDP không phản hồi >2 phút, load 0,66 — đã kill; profile Chrome cũ từ attempt 1 đã dời sang `chrome-userdata-stale-attempt2`); attempt 3 Chrome crash lúc khởi động (SIGBUS, "không lấy được page target CDP"); attempt 4 Chrome crash tương tự (SIGBUS) — cả hai do **hết disk quota** (xem dưới); **attempt 5: 8/8 PASS (07:52:26Z)** sau khi đã giải phóng quota. B2 kiểm trên khung pause — không phụ thuộc MODE; MODE chỉ đổi nhánh skip khi tick dồn.
- **HẾT DISK QUOTA (~07:49:20Z — sự cố hạ tầng, ảnh hưởng cả đợt):** mọi ghi lên /home/hatch đều lỗi `Disk quota exceeded` dù `df` còn 48G trống (quota người dùng/dự án đã chạm trần; `workspace/goals` = 76G). Hậu quả: ghi paths file lần đầu lỗi; Chrome crash SIGBUS ở click-test attempt 3–4 (không ghi được profile/crash report). **Đã xử lý 07:51:33Z:** xóa 2 profile Chrome cũ của chính P1 (stale-attempt2 23M + stale-attempt3 4,6M — log các attempt giữ lại, chỉ xóa profile) → ghi lại được ngay; attempt 5 click-test PASS. **Cảnh báo đứng:** quota đã sát trần — các đợt sau có thể chạm lại bất cứ lúc nào (đặc biệt headed-parity mỗi run ~253M × 3 run/đợt + Chrome profile); cần dọn hoặc tăng quota trước đợt 257.
- **Timeline (Z 08/12):** mở đợt 05:35:51 → REBOOT #39 ~05:40:07 → DECODE 05:49:11–06:41:42 → patch + tsc + tests + click-test 06:43–06:47 → run A 06:47–07:03 → run B 07:03–07:17 → W1 ~07:17–07:21 → run C 07:21–07:34 → means 07:34 → chốt MODE=frame + suite + rebuild 07:36–07:38 → REBOOT #40 ~07:40:26 → click-test cuối attempt 1–5 07:41–07:52 (8/8 PASS attempt 5, 07:52:26Z) → hết quota ~07:49:20 + giải phóng 07:51:33 → LIMITS + 3 cờ 07:47–07:55.
- **Probe:** 25/25 pass cả 3 run (A 07:02:43Z, B 07:17:02Z, C 07:33:38Z); compare exit 0, exptraj exit 0 cả 3 run; seek exit 0 cả 3 run (B sau 1 lần retry do W1).

## §8. Nợ + đề xuất cho 257
1. **Kiểm lại time-33 trên máy yên (paints ≥25/s) + đo skip trong phase snapshot** (ghi skipTotal từng snapshot, không chỉ cửa sổ FPS) — mới kết luận dứt điểm được H1. A/B 256 không đủ bằng chứng vì cơ chế không kích hoạt trong cửa sổ đo.
2. **FPS ≥1,00× vẫn chưa đánh giá được đợt này** (0 run sạch) — `held` 11–26 ms là bucket lớn nhất dưới tải; cần đo lại khi máy yên.
3. RAW_FN: snapshot phát thật vẫn overshoot rawCt (8–11/23 đúng) — cần settle-wait hoặc đọc frame trực tiếp nếu cần ct chính xác tuyệt đối (nợ cũ từ 255).
4. Nợ đứng: backfill claimed bị revert (T1-255 quyết cơ chế); file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận.
5. **Disk quota sát trần (76G trong `workspace/goals`)** — đợt 256 đã chạm trần 1 lần (~07:49:20Z, xem §7); P1 tự giải phóng ~28M bằng cách xóa profile Chrome cũ của chính mình. Cần dọn/tăng quota trước đợt 257, nếu không mọi luồng headed đều có nguy cơ crash Chrome + không ghi được paths.
6. T8 chạy O8 trên bundle `index-CRvYlVlt.js` md5 `5f134995b367bd5c2fdd30239df4fc2e`.

## §9. Stage (3 cờ + dữ liệu)
- `docs/PHASE9_ROUND256_P1_LIMITS.md` — file này.
- `docs/PHASE9_ROUND256_P1_LIMITS.md.done` — 0 B.
- `~/workspace/repo-1-push/paths-loop/phase9-round256-p1.txt` — NUL-delimited, trailing NUL.
- Nguồn đổi (6 entry): `docs/PHASE9_ROUND256_P1_LIMITS.md`, `docs/PHASE9_ROUND256_P1_LIMITS.md.done`, `apps/web/src/lib/stabilizePreview.ts`, `apps/web/src/preview.tsx`, `apps/web/src/lib/stabilizePreview256P1.test.ts` (mới), `apps/web/scripts/clicktest-enhance-preview256-pipe.mjs` (mới).
- Dữ liệu (hidden_files/round256-p1/): probe/compare/compare-seek/exp-traj/means script, run-A/B/C.log, build256-runA/B/C.log, build256-final.log, tests256.log, tsc256.log, clicktest256-stdout.log, clicktest256-final-stdout.log (attempt 5 — 8/8 PASS) + clicktest256-final-attempt1-timeout.log / -attempt2-stuck.log / -attempt4-quota.log (log attempt 3 đã bị ghi đè bởi attempt 4 — kết quả attempt 3 ghi trong §7), headed-parity-runA/B/C/ (manifest + compare + exp-traj + 23.rgb + chrome-userdata), headed/chrome-userdata (attempt 5) + chrome-userdata-stale-attempt4, compare-seek-runA/B/C-stdout.log (+ retry B), means256.log, run-B-BLOCKED-W1 log (trong run-C-launch.log + run-B log gate), wait-decode256.log + wait-decode256b.log, LIMITS-256-DRAFT.md. ĐÃ XÓA để giải phóng quota: headed/chrome-userdata-stale-attempt2 (23M) + -stale-attempt3 (4,6M) — chỉ xóa profile, log giữ lại.
- KHÔNG PUSH. Chờ user nhắn "push đi" từ main chat.
