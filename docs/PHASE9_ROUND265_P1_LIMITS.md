# PHASE9_ROUND265_P1_LIMITS — P1-265 (Editing Core — stabilization / MAE, CHỦ ĐỀ CHÍNH)

Đợt 265 — đợt thứ 73 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT).
Mở đợt: 08:35:51Z 09/12/2026 (15:35:51 +07). Hạn cứng 11:35:51Z (18:35:51 +07).
Boot lúc mở: #238 (btime 1796802594 = 07:49:54Z, boot_id ac4c77c3-3eb6-431c-82e1-d8d05983e932).
Boot lúc nộp: #239 (btime 1796809845 = 09:50:45Z, boot_id 41c46b4e-6863-486c-8105-88e578ea3a4c) — xem §7 (reboot #58 giữa đợt, SAU mọi đo).

## §0. Verdict

- **ARM H BỊ BÁC BỎ.** Pooled stab10 **H = 19,9425** (sd 4,47, n=6, khoảng 15,24–28,38) so với **B = 17,4114** (sd 2,11, n=6): H tệ hơn B đúng **+2,53**, và xa bar ≤ 15. H tệ hơn cả G 17,9915 (+1,95). **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất vẫn B 17,41 pooled).
- **Giả thuyết lag NHÂN QUẢ BỊ BÁC BỎ theo hướng đo.** Halving W (10 → 5, lag trung bình 5f → 2,5f) không những không giảm MAE mà còn làm tệ hơn (+2,53). Drift quỹ đạo không thu nhỏ (xem §5.3) — lỗi không nằm (chủ yếu) ở lag của trung bình nhân quả. Trục cửa sổ W xem như đóng theo hướng thu hẹp; xem §10(e).
- **FPS KHÔNG ĐẠT.** Cả 2 rep H đều SẬP (off < 18 paints/s): rep1 off 5,98 / stab 3,67 / bal 2,87; rep2 off 15,43 / stab 15,14 / bal 12,92 (tỉ lệ stab/off 0,98× — gần nhất từ trước tới nay nhưng **bị loại** theo chuẩn off ≥ 18 nên không tính là clean). Gộp 261–265 vẫn chỉ **1 clean run** (261-B rep3, tỉ lệ stab/off 0,85×) — **KHÔNG ĐẠT 1,00×**.
- **GÃY POSTFIX 263 KHÔNG TÁI HIỆN.** Render lại flat240 + nested240 hai pass đổi thứ tự (flat trước / nested trước): cả 2 pass đều cho start_time flat = nested = **0,978**, wav/mp4 **byte-identical** với bản flat của 263 (wav `9247185e`, mp4 `6318429b`), PSNR inf, dL = 0,0000 mọi cửa sổ. Sự kiện nested start_time = 0 ở 263 là 1 lần duy nhất, không lặp lại trong 4 lần render — không phải lỗi render.js (md5 `fac778ec` không đổi; lệnh ffmpeg dry-run giống hệt nhau). Xem §6.
- **GIỮ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame`.** Không flip bundle vì H thua B.
- **Reboot #58** (#238→#239, 09:50:45Z) xảy ra SAU mọi đo, test, build verify, click-test (xong cuối 09:50:39Z); chỉ giết waiter W1 của P1 + wipe /tmp. Mọi bằng chứng đo nằm ở hidden_files, nguyên vẹn (đã verify lại sau reboot). P1 không phán số reboot — T2-265 phán (m), parent phán cuối.
- **W1-265: XUẤT HIỆN SAU KHI P1 NỘP** — không có marker nào tới lúc nộp (~10:01Z); waiter 2 quan sát được cửa đầy đủ sau đó: marker `round265-t4/W1-ACTIVE` hiện lần đầu 10:05:22Z (mở trong khoảng 10:05:02–10:05:22Z), vắng lần đầu 10:08:42Z (đóng trong khoảng 10:08:22–10:08:42Z), GO 10:09:22Z (debounce 60 s). Chỉ 1 marker (T4). Xem §7.3 (bổ sung sau nộp).
- **Kiểm cuối xanh:** tsc exit 0; tests 245–265 PASS, FAIL=0 (199 dòng ok; test 265: 12/12); vite build exit 0 (byte-identical với dist); click-test enhance-preview **8/8 PASS**.
- **CA #97 CHƯA PHÁN** (T7-265 phán; CA #96 parent đã phán KHÔNG TÍNH ở §14.2-264). P1 không phán CA.
- Các luồng đã nộp lúc P1 nộp: T01, T1, T2, T7, P3 (đều có .done), T9 (LIMITS có, chưa .done). Chưa nộp: P2, P4, T4, T5, T56, T8, T10.

## §1. Arm H — giả thuyết, thiết kế, cài đặt

### §1.1 Vì sao là W = 5

- A (time-33), B (frame-2, nhân quả, hộp đều), C (off), D (frame-1), E (frame-3) đã đo 261–262; **F (frame-2-centered, 263) bị bác bỏ** (19,0596, +1,65 vs B) và **G (frame-2-gauss-center, 264) bị bác bỏ** (17,9915, +0,58 vs B). Vị trí cửa sổ và trọng số kernel đều không phải gốc.
- Mọi arm A–G đều giữ **W = 10** (smoothing 10 @30fps → W = 1/3 s). Hướng (1) trong P1 §9(e)-264: đổi W. P1 chọn **W = 5** (W = 1/6 s ≈ 0,167 s), chỉ đổi ở nhánh delay của preview.tsx (khung hiển thị — nơi probe đo MAE); đường current-frame giữ W = stabSmoothing như B.
- Lý do chọn 5 thay vì 20: est_err chỉ ~0,4–1,2 px trong khi drift quỹ đạo mean 3–17 px, max 20–26 px (exp-traj §5.3-264) — lỗi trội là **lag pha của trung bình nhân quả** (lag trung bình W/2 = 5f), không phải nhiễu. Halving W halving lag (5f → 2,5f) trong khi vẫn trung bình ~5 frame; W = 20 sẽ tăng lag nên không thử trước. Nếu H cũng fail, trục W đóng cả 2 hướng và trục tiếp theo là (2) display-frame/delay.
- **Kết quả: giả thuyết sai.** H tệ hơn B +2,53 (xem §2–§3); drift không thu nhỏ (xem §5.3). Lag nhân quả không phải lever chính.
- Hướng đo đã verify 2 lần trên đĩa trước khi đo: lúc bắt đầu, aggregate-264 md5 `e1f1621e` (§14.2 trống) → chạy arm H; parent swap §14.2-264 thật lên đĩa lúc 08:43:09Z (aggregate 62.985 → **92.504 B, md5 `521533d3`**, **ĐỢT SẠCH #45**, tổng điền sẵn GIỮ 41, **(q) parent-264 = 63**). Parent (j)-264: H1 vẫn mở, giữ revert frame-2 + tracked=1 + −3, MODE `frame`; giữ bundle `index-BxpVwgFl.js` md5 `d02b0425`; (q)-264 xác nhận hướng P1: (1) đổi W, (2) display-frame/delay, (3) estimator — theo thứ tự đó. Cập nhật của parent 16:28:16 +07 09/12/2026 xác nhận lại: tiếp tục arm H, không gì khác thay đổi.

### §1.2 Cài đặt (source đã đổi trong đợt — 3 file)

- `apps/web/src/lib/stabilizePreview.ts`:
  - `STABILIZE_WINDOW_H = false` (mặc định; dòng 652), `STABILIZE_WINDOW_H_SMOOTHING = 5` (dòng 653), kèm comment ghi đầy đủ lý do chọn W = 5.
  - Không đổi hàm làm mượt nào khác — H chỉ là 1 nhánh chọn W khác trong preview.tsx.
- `apps/web/src/preview.tsx` (nhánh delay): import 2 const trên; khi H bật → `stabilizeWindowSeconds(STABILIZE_WINDOW_H_SMOOTHING, stabFps)` (= 1/6 s), else `stabilizeWindowSeconds(stabSmoothing, stabFps)` như B.
- `apps/web/src/lib/stabilizePreview265P1.test.ts` (mới, 12 kiểm): cờ mặc định false, smoothing 5; `stabilizeWindowSeconds(5, 30) = 1/6`, `(10, 30) = 1/3`; lag halved trên quỹ đạo tuyến tính (smoothedTime W=1/6 = 27,5 vs W=1/3 = 25,0); centered-at-20 = 20,0 cho cả 2 W; step response W=1/6 → 6,0 > W=1/3 → 5,5; W không hợp lệ / lịch sử rỗng → guard; hồi quy Gaussian/centered/causal/observeCorrection/trạng thái cuối (MODE frame, STRIDE 2, MIN_INTERVAL_MS 33, BLUR_HALF_RES true, CENTER false, GAUSSIAN false).
  - **12/12 PASS lúc 08:46:59Z** (trước S1, cùng lúc tsc — xem §9).
- `npx tsc --noEmit` (từ `apps/web`) **exit 0 lúc 08:46:59Z** (trước S1).
- Lưu ý đọc số đo: `win=` in trong dòng PASS snap là **cửa sổ của variant** (stabN → N/30: stab6 = 0,2; stab10 = 0,3333; stab15 = 0,5; stab21 = 0,7), KHÔNG phải cửa sổ H. H sống trong `smoothedTime` của nhánh delay và không in ra đó. H đã live được verify từ manifest probe `windowH = true` + compare JSON, không phải từ `win=`.

### §1.3 Kit (copy 264→265, `hidden_files/round265-p1/`)

- Copy script + `tmp-data/` (gt-offsets + .trf). Đổi tên 264→265 + sed nội dung.
- Sửa theo bài học 264: bỏ dòng `GAUSSIAN=...` thừa trong run264.sh → run265.sh; `run-tests265.sh` sửa đường LOG về `round265-p1/tests265.log` (264 còn trỏ round263); `skip-265-p1.py` + `reseed-scan265.py` RUNS → `[("H",1),("H",2)]`; `means-265-p1.py` thêm H265 path, ARMS `"H": "frame-2-W5"`, RUNS `("265","H",1/2)`, quy ước retry1 cho H rep1, per-arm set `ABCDEFGH`; `run265.sh` có case `H` (MODE frame, STRIDE 2, CENTER false, GAUSSIAN false, WINDOW_H true), flip + verify `STABILIZE_WINDOW_H`, truyền `P1_265_WINDOW_H` cho probe, compare-seek dùng `compare-265-p1-seek-runH.mjs`; probe đọc `P1_265_WINDOW_H` + trường manifest `windowH`; merge copy `windowH`; waiter `wait-decode265b.sh` timeout 10:30Z, `wait-w1-265.sh` timeout 11:35Z.
- **Sửa trong lúc đo (kit bug, không ảnh hưởng số đo):** `means-265-p1.py` — vòng lặp gộp theo arm + "best" + "mục tiêu ≤ 15" còn hardcode `"ABCDEFG"`/`"ABCDEF"` nên H bị loại khỏi bảng pooled (chỉ có dòng per-run); đã sửa thành `"ABCDEFGH"` + thêm cặp so sánh (G,B), (H,B), (H,A), (H,G) + nhãn `P4-265`, chạy lại — bảng §3 dưới là bản đã sửa. `skip-265-p1.py` — `run_dir` chỉ map retry1 cho E/F/G nên H rep1 đọc nhầm file rep2 (skipDeltaPlayed 44 thay vì 8); đã thêm H vào tuple + ARMS thêm H, chạy lại — số §5.1 dưới là bản đã sửa. (Bài học: khi thêm arm mới, grep toàn bộ `"ABCDEF"` + `("E", "F", "G")` trong kit, không chỉ ARMS/RUNS.)
- KHÔNG copy chrome-userdata; kiểm tra disk quota trước run nặng (83G used / 67G avail lúc 09:24:43Z; không EDQUOT đợt này).

## §2. Đo arm H — 2 rep (protocol giữ nguyên)

Cùng estimator, stride-2, pooled stab10 n=6 (2 rep × 3 thời điểm 1,0/2,0/3,0 s), blur-half=true, tracked=1 + RESEED=4 + raw-wait settle. So sánh trực tiếp với B 17,4114. Main 17/17 pass, seek 9/9 pass cả 2 rep; merge main+seek, snaps=23 (main 15 + seek 8), cases 26/26, rgb copy 23, thiếu 0.

### §2.1 Rep1 — `headed-parity-runH-retry1`, 09:25:23–09:33:18Z, exit 0

- Gate CLEAR 09:25:23Z; consts MODE frame / STRIDE 2 / CENTER false / GAUSSIAN false / WINDOW_H true (verify dòng 652); build exit 0; staging bundle `index-DCWnjXQ5.js` 1.814.125 B, md5 `f57f74cd8f182fd3f3d5a6feec81edbd`; COPY_DIST=0 (probe dùng vite dev; dist chung không động tới).
- FPS (xem §4): off 5,98 / stab10 3,67 / bal 2,87 — SẬP.
- MAE stab10: t1 28,3780 / t2 18,1680 / t3 18,0571 → **mean 21,5344**. stab15: 25,3863 / 23,3915 / 25,6572 → 24,8117. stab21: 16,6172 / 20,7718 / 20,1181 → 19,1690. bal: 24,5187 / 19,3433 / 16,4473 → 20,1031. stab6 (@2s): 19,5834. none: 2,3227. stab15-vs-stab20: 21,7352; stab21-vs-stab20: 20,4137. shaky1080/bal: 20,6841.
- Đối chứng nhiễu (khớp 263/264): static720/stab10 2,2932; noisy720/d05 5,2495; noisy1080/d05 4,8134; interlaced720/deint0 2,4000; comb720/deint-d05 5,9985. Seek comb @1/2/3 s: 5,7087 / 5,9985 / 6,2161.

### §2.2 Rep2 — `headed-parity-runH`, 09:35:04–09:42:05Z, exit 0

- Gate CLEAR (không marker DECODE/W1); consts như rep1; build exit 0; staging bundle `index-DCWnjXQ5.js` 1.814.125 B, md5 `f57f74cd…` — **giống hệt rep1** (cùng source → build xác định). COPY_DIST=0.
- FPS (xem §4): off 15,43 / stab10 15,14 / bal 12,92 — SẬP (off < 18) dù tỉ lệ 0,98×.
- MAE stab10: t1 19,7550 / t2 20,0552 / t3 15,2415 → **mean 18,3506**. stab15: 21,1545 / 19,8575 / 21,1827 → 20,7316. stab21: 24,5209 / 14,8336 / 12,1519 → 17,1688. bal: 19,5964 / 20,0922 / 16,9846 → 18,8911. stab6 (@2s): 17,3422. none: **14,7502** (bất thường — xem §2.3). stab15-vs-stab20: 20,1567; stab21-vs-stab20: 12,6543. shaky1080/bal: 16,9426.
- Đối chứng nhiễu (khớp 263/264): static720/stab10 2,2931; noisy720/d05 5,2495; noisy1080/d05 4,8134; interlaced720/deint0 2,4000; comb720/deint-d05 5,9985. Seek comb @1/2/3 s: 5,7087 / 5,9985 / 6,2161 — **byte-identical với rep1** (seek denoise/deint không qua stabilize; RGB giống hệt là đúng kỳ vọng).

### §2.3 Bất thường slot `none` rep2 (14,7502 vs rep1 2,3227)

- Cùng mẫu với F rep2 ở 263 (22,46) và G rep2 ở 264 (20,45): snapshot `none` (không stabilize) bắt khung raw trong lúc transient — rawCt 2,067 vs GT @2,067s nhưng MAE 14,75 cho thấy khung chụp không phải khung GT (playhead drift trong lúc máy bận). Slot `none` **đã bị LOẠI làm đối chứng nhiễu** từ các đợt trước — không ảnh hưởng pooled stab10. Ghi nhận để P4 đối chiếu; không dùng `none` để kết luận gì thêm.
- Ngược lại, mọi slot đối chứng nhiễu thật (static/noisy/interlaced/comb) đều khớp 263/264 tới 2 chữ số thập phân ở cả 2 rep — pipeline đo ổn định.

## §3. Pooled A–H (means-265-p1.py, đọc compare JSON các đợt 261–265; bản đã sửa vòng lặp H, xem §1.3)

| Arm | Định nghĩa | stab10 pooled | sd | n | khoảng | stab9v | bal |
|-----|-----------|---------------|----|---|--------|--------|-----|
| A | time-33 | 20,8142 | 1,18 | 3 | 19,56–21,90 | 18,14 | 16,10 |
| **B** | **frame-2 (baseline)** | **17,4114** | **2,11** | **6** | **14,95–19,99** | 17,79 | 20,75 |
| C | off | 20,7572 | 1,41 | 6 | 18,67–23,01 | 20,16 | 18,72 |
| D | frame-1 | 20,5541 | 3,66 | 6 | 15,99–24,97 | 20,72 | 19,02 |
| E | frame-3 | 20,2561 | 1,43 | 6 | 17,87–21,61 | 19,45 | 19,28 |
| F | frame-2-center | 19,0596 | 2,95 | 6 | 14,87–23,96 | 19,21 | 16,03 |
| G | frame-2-gauss-center | 17,9915 | 2,30 | 6 | 16,09–21,40 | 17,46 | 17,58 |
| **H** | **frame-2-W5 (MỚI 265)** | **19,9425** | **4,47** | **6** | **15,24–28,38** | **20,29** | **19,50** |

- Chênh lệch stab10 pooled: H−B = **+2,53** (19,94 − 17,41); H−G = +1,95; H−A = −0,87; G−B = +0,58 (nhắc lại).
- Per-rep H: rep1 21,53 (stab9v 21,84), rep2 18,35 (stab9v 18,75). Chênh lệch max giữa 2 rep = **3,18 — lớn nhất mọi arm** (G 0,32; F 0,96; B 1,29; E 1,47). Cả 2 rep đều tệ hơn B pooled; không rep nào ≤ 15 (rep tốt nhất 18,35).
- H có sd lớn nhất mọi arm (4,47) — do outlier t1 rep1 = **28,3780, giá trị stab10 đơn lẻ tệ nhất trong toàn bộ pool 261–265** (khoảng H 15,24–28,38). Outlier này không giải thích được bằng est_err (t1 rep1 est_err mean 0,697 px, xem §5.3) hay drift (|drift| mean 6,91 px) — khung hiển thị 24 @0,8s lệch GT nhiều hơn cả 2 chỉ số đó gợi ý; ghi nhận, không loại outlier khỏi pooled (không có cơ sở loại — snapshot valid, attempts=1).
- **Verdict arm H: BỊ BÁC BỎ.** Không ĐẠT ≤ 15, không tốt hơn B. Halving W không cứu được MAE — cùng kết luận với F và G: cả vị trí cửa sổ (F), trọng số kernel (G), lẫn kích thước cửa sổ thu hẹp (H) đều không phải gốc. Gốc nhiều khả năng nằm ở khâu chọn khung hiển thị / delay, không phải tham số làm mượt — xem §10(e).
- Ghi chú: stab9v của H (20,29) cũng tệ nhất nhóm (chỉ sau C 20,16 xấp xỉ) — không có metric phụ nào cứu H; không cherry-pick.

## §4. FPS — đo lại khi máy yên (theo (j)-264): KHÔNG ĐẠT

Máy **không lúc nào yên** trong cả 2 rep (loadavg cao, các luồng khác đo nặng; paints/s snapshot rep1 chỉ 1,41–4,11/s). Cả 2 rep đều SẬP theo chuẩn off ≥ 18 paints/s.

### §4.1 Rep1 (09:28:51–09:29:03Z)

- loadavg trước mục FPS 0,79/1,67/2,03 (mở đầu 2,40/2,18/2,22).
- **off 5,98** paints/s (24 paints, 24 t phân biệt/4,01 s, playhead-fps 5,98) vs **stab10 3,67** (3,42) vs **bal 2,87** (2,63) — tỉ lệ stab/off 0,61×, bal/off 0,48×.
- PROFILE renderFrame ms/tick: off mean 31,11 (median 13,8, n=31) vs stab mean 78,66 (median 89,7, n=16) vs bal mean 137,45 (median 112,2, n=12). Tracking stab 30,75 ms/lần (n=15) vs bal 33,11 ms/lần (n=11). TÁCH 253 stab10: capture 3,63 ms/lần (n=15; readback 3,59 + luma 0,03) + search 28,94 ms/lần (n=14) + ring 18,6 ms/lần (n=16) + offscreen 0 + draw 2,6 ms/lần (n=16) + held 27,96 ms/lần (n=16) + folded 16. TÁCH bal: capture 16,04 + search 18,64 + ring 34,01 + offscreen 0 + draw 34,31 + held 14 + folded 12. TÁCH off: draw 0,07 ms/lần (n=31) + held 19,78 ms/lần (n=31).

### §4.2 Rep2 (09:38:27–09:38:38Z)

- loadavg trước mục FPS 0,77/2,86/2,94 (mở đầu 0,97/3,72/3,20).
- **off 15,43** paints/s (63 paints, 61 t phân biệt/4,08 s, playhead-fps 14,94) vs **stab10 15,14** (14,90) vs **bal 12,92** (12,92) — tỉ lệ stab/off 0,98×, bal/off 0,84×.
- PROFILE renderFrame ms/tick: off mean 13,64 (median 6,5, n=78) vs stab mean 19,23 (median 12,6, n=81) vs bal mean 29,18 (median 21,8, n=64). Tracking stab 10,76 ms/lần (n=57) vs bal 10,08 ms/lần (n=57). TÁCH 253 stab10: capture 2,81 ms/lần (n=57; readback 2,72 + luma 0,08) + search 8,06 ms/lần (n=56) + ring 3,06 ms/lần (n=58) + offscreen 0 + draw 0,54 ms/lần (n=81) + held 8,13 ms/lần (n=81) + folded 81 + skippedDelta 23. TÁCH bal: capture 1,57 + search 8,59 + ring 3,49 + offscreen 0 + draw 6,83 + held 6,81 + folded 64 + skippedDelta 6. TÁCH off: draw 0,05 ms/lần (n=78) + held 11,1 ms/lần (n=78).
- Lưu ý: rep2 là lần đầu tỉ lệ stab/off chạm 0,98× — nhưng off 15,43 < 18 nên **bị loại khỏi tỉ lệ sạch theo đúng chuẩn đã đặt** (không nới chuẩn sau khi thấy số). Ghi nhận là tín hiệu cần đo lại khi máy yên, không phải kết luận ĐẠT.

### §4.3 Pooled FPS 261–265 (means-265-p1.py, chỉ tỉ lệ SẠCH)

- SẬP (off < 18) nên LOẠI khỏi tỉ lệ sạch: 261-A rep3 (6,64), 262-B rep4 (8,72), 261-C rep2 (4,98), 262-C rep3 (5,75), 261-D rep1 (3,66), 261-D rep2 (8,27), 262-E rep1 (6,79), 262-E rep2 (10,41), 263-F rep1 (9,97), 263-F rep2 (15,16), 264-G rep1 (5,98), 264-G rep2 (12,36), **265-H rep1 (5,98), 265-H rep2 (15,43)**.
- SẠCH duy nhất: 261-B rep3 (off 26,70, tỉ lệ 0,85×). **FPS SẠCH TỔNG (261–265): mean tỉ lệ trên 1 run sạch = 0,85 — KHÔNG ĐẠT 1,00×.** Đợt 265 không có run sạch nào nên không kết luận được tỉ lệ FPS mới; đề xuất đo lại khi máy yên (xem §10(c)).

## §5. Validity / settle / reseed / est_err

### §5.1 Validity + skip (skip-265-p1.py, bản đã sửa run_dir H, xem §1.3)

- Rep1: validity **23/23** (invalid: []), attempts histogram {1: 22, 2: 1} (retry duy nhất: shaky1080/bal attempt 1 tracked=3 < 5 → attempt 2 tracked=9). SNAPSHOT: nPlayed=16, nStabBal=15, skipDeltaPlayed=8, skipDeltaStabBal=8, trackDeltaStabBal=183, paints/s mean 2,62 (min 1,41, max 4,11). FPS window: off 5,98; stab10 skippedDelta=0, trackCalls=15, rfN=16; bal skippedDelta=0, trackCalls=11; off trackCalls=0.
- Rep2: validity **23/23**, attempts {1: 22, 2: 1} (retry duy nhất: shaky1080/bal attempt 1 tracked=3 < 5 → attempt 2 tracked=6). SNAPSHOT: nPlayed=16, nStabBal=15, skipDeltaPlayed=44, skipDeltaStabBal=44, trackDeltaStabBal=296, paints/s mean 5,93 (min 1,27, max 14,63). FPS window: off 15,43; stab10 skippedDelta=23, trackCalls=57, rfN=81; bal skippedDelta=6, trackCalls=57; off trackCalls=0.
- Raw-wait settle (16 snapshot played mỗi rep): rep1 exact=1 / stable=15 / budget=0 / unknown=0; rawCt==targetT 1/16; overshoot |rawCt−targetT| mean 0,177. Rep2: exact=2 / stable=14; rawCt==targetT 2/16; overshoot mean 0,148. (Cùng mẫu 261–264: settle ổn định, overshoot ~0,1–0,2 s.)
- Lưu ý: skipDelta rep2 (44) gấp 5,5× rep1 (8) trong khi trackDelta chỉ gấp 1,6× (296 vs 183) — rep2 skip nhiều hơn vì máy bận hơn trong phase snapshot? Ngược lại paints/s rep2 cao hơn (5,93 vs 2,62). Hai chỉ số này đo 2 pha khác nhau của probe (snapshot vs FPS window) nên không mâu thuẫn trực tiếp; ghi nhận để P4 đối chiếu.

### §5.2 Reseed scan (reseed-scan265.py)

- Rep1: 16 played; **21 drops trong attempt được chọn — GIỮA LUỢT PHÁT: 0; BIÊN playId: 21**. tailFull bước lùi CÙNG playId (df<0): tổng 0.
- Rep2: 16 played; **21 drops — GIỮA LUỢT PHÁT: 0; BIÊN playId: 21**. tailFull cùng playId: tổng 0.
- **0 bước lùi cùng playId cả 2 rep** — RESEED=4 + tracked=1 vẫn giữ. (Số drops 21/21 thấp hơn 264 (26/36) vì mỗi lần reseed biên playId chỉ đếm 1 lần theo attempt được chọn; mọi drop đều là biên playId do probe phát lại, không phải gãy quỹ đạo thật.)

### §5.3 est_err + drift (exp-traj265)

- est_err (used, px est) — slot stab10: rep1 t1 mean 0,697 (max 1,140), t2 0,503 (max 1,166), t3 0,588 (max 1,772); rep2 t1 1,008 (max 2,121), t2 0,628 (max 2,012), t3 0,462 (max 1,500). Toàn bộ slot (stab6/15/21/bal/1080): mean 0,36–1,31 px, max ≤ 3,06 px.
- Drift quỹ đạo (raw vs GT, px native) — slot stab10: rep1 |drift| mean 6,91 / 9,15 / 12,27 (t1/t2/t3), max 19,92 / 19,31 / 26,17; rep2 |drift| mean 5,14 / 7,54 / 10,66, max 21,84 / 21,93 / 27,59. Toàn bộ slot: drift mean 3,79–18,54 px, max tới 46,87 px (shaky1080/bal rep2).
- **Estimator vẫn không phải gốc, và lag nhân quả cũng không phải gốc**: est_err ~0,4–1,3 px như mọi đợt (261–264 cùng khoảng), trong khi MAE stab10 ~18–20 — sai số ước lượng nhỏ hơn MAE hơn 1 bậc độ lớn. Quan trọng hơn: **halving W không thu nhỏ drift** — drift của H (mean 5,14–12,27 px, max 19,31–27,59 px) nằm đúng khoảng của 264 (mean 3–17 px, max 20–26 px). Nếu lag nhân quả là lever chính, drift phải giảm ~một nửa khi W halving; nó không giảm. Lỗi trội nằm ở **khung nào được hiển thị so với GT** (display-frame/delay), không phải ở độ mượt — xem §10(e).
- corr-vs-box21 / applied@n: rep1 stab10-t3 corr 7,71, applied@n=17 box21 7,51; rep2 stab10-t3 corr 7,32, applied@n=25 box21 6,12 — applied correction gần centered hơn raw corr, nhưng vẫn cách GT ~6–8 px. Zoom snapshot 1,017–1,035 (cùng khoảng các đợt trước).

## §6. Điều tra gãy postfix 263 — nested240 (đề xuất 263 vẫn đứng)

### §6.1 Hồ sơ 263 (để đối chiếu)

- `measure263pf-ab-results.json` (bắt đầu 04:25:33Z 09/12/2026): flat240.wav md5 `9247185e`, 7,04 s, **audio start_time 0,978**; nested240.wav md5 `5fc2ecd2`, 8,00 s, **start_time 0**; flat240.mp4 `6318429b`, nested240.mp4 `af1e35a4`; flat240s/nested240s **byte-identical** (wav `63f9fad3`, mp4 `999499c0`). PSNR nested-vs-flat = inf (video giống hệt); frame giống hệt tại t = 0,5/2/4/6,2/7,5. Sau khi căn start_time, RMS Δ ≤ 0,0121 dB (không nghe được) — nội dung giống hệt, gãy chỉ là offset.
- First audio packets (ffprobe 263): flat first PTS **0,978**, duration 7,021 s; nested first PTS **−0,021333** (AAC priming), duration 8,000 s. 0,978 = 1,000 − 0,0213 (adelay 1000 ms trừ AAC encoder delay 1024/48000 s). Grid trên flat240.wav: audio đã có từ 0,00–0,25 s (L ≈ −21,49), silence (null) chỉ từ 5,75 s.
- render.js md5 **`fac778ec5806f667280953e119c1607a`** — giống hệt 263; code render không đổi từ 263.

### §6.2 Môi trường + filter graph THỰC TẾ (đo lại ở 265)

- `dpkg -l | grep libav` (09:36Z): libav 6.1.1 series (libavcodec60 7:6.1.1-3ubuntu5, libavfilter9, libavformat60, libavutil58) song song 8.1.2 series (libavcodec62 7:8.1.2-2ubuntu2+hatch4, libavfilter11, libavformat62, libavutil60, libavdevice62); gstreamer1.0-libav 1.24.1-1build1. `ffmpeg -version` = **8.1.2** (gcc 13, `--enable-libvidstab` trong danh sách build).
- `--dry-run` render.js cho cả 2 spec (09:36Z, không ghi file): **lệnh ffmpeg giống hệt nhau từng byte trừ tên file output** (chỉ khác 1 dòng log: `nested: 1 clip lồng nhau → 5 clip phẳng, 2 track mới`). Filter graph audio giống hệt (1.208 ký tự): `[3:a]atrim=start=0.5:end=6,asetpts=PTS-STARTPTS,aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,adelay=1000:all=1[ac9]; [4:a]atrim=start=0:end=2,...,adelay=2500:all=1[ac10]; [ac9][ac10]amix=inputs=2:duration=longest:dropout_transition=0:normalize=0,apad=whole_dur=8,aselect=gte(t,0)*lte(t,8)[amx11]`. Video chain giống hệt. Lưu ở kit: `round265-p1/dry-flat240.txt` (2.366 B), `round265-p1/dry-nested240.txt` (2.432 B).
- Kết luận trung gian: graph/lệnh KHÔNG giải thích được start_time khác nhau ở 263 — nghi vấn còn lại là ffmpeg filter-scheduling nondeterminism (amix/adelay first-frame PTS) hoặc hiệu ứng thứ tự/trạng thái lúc chạy 263.

### §6.3 Rerun 265 — 2 pass đổi thứ tự (sharpened test)

- Kit: `round265-p1/postfix265/` (copy toàn bộ kit 263, bỏ out/ref cũ; 4,9M). `measure265pf.mjs` (WDIR + 15 marker gate265.sh + renderSpec nhận outDir), `render265pf-mix.mjs` (mới): **passA flat → nested → flatS → nestedS** (thứ tự như 263), **passB nested → flat → nestedS → flatS** (nested chạy TRƯỚC). Mỗi pass đo start_time, md5 wav/mp4, RMS windows W1/W2/W3 (+aligned), S1/S2, PSNR, frames, grid 0,25 s. Kết quả: `round265-p1/postfix265/measure265pf-ab-results.json` (24.096 B; 09:45:57–09:46:28Z; 8/8 render status 0).
- **Pass A: flat240 start_time = 0,978; nested240 start_time = 0,978. Pass B: flat240 = 0,978; nested240 = 0,978.** Gap flat−nested = 0 cả 2 pass.
- md5 (cả 2 pass, giống hệt nhau): flat240.wav = nested240.wav = **`9247185ec947deddcb54b6c5a39e58a6`**; flat240.mp4 = nested240.mp4 = **`6318429b6fae5085324c75ead3b0bc0a`**; flat240s = nested240s: wav `63f9fad3…`, mp4 `999499c0…` — **trùng đúng md5 bản flat của 263**. Nghĩa là: nested ở 265 render ra đúng bản flat của 263, byte-identical.
- PSNR nested-vs-flat = **inf** cả 2 pass (video giống hệt; trường `avg` trong JSON là null vì regex không parse "inf" — xem stderrTail `average:inf`). Frames t=2: nested = flat = {R: 253, G: 0, B: 0}.
- RMS windows (cả 2 pass, flat = nested): W1 L = −19,761; W2 L = −20,078; W3 L = −23,990; **dL = 0,0000** (cả raw lẫn aligned); S1 L = −21,092; S2 L = −21,071; **dL = 0,0000**. Grid flat [0,00–0,25): L = −21,49 (trùng đúng 263); [1,00–1,25): L = −21,06.
- Cross-pass: flatStartTimeSame / nestedStartTimeSame / flatWavMd5Same / nestedWavMd5Same / flatMp4Md5Same / nestedMp4Md5Same = **true toàn bộ**.

### §6.4 Kết luận postfix

- **Gãy 263 KHÔNG TÁI HIỆN.** Nested240 ở 265 byte-identical với flat240 bất kể thứ tự chạy (nested trước hay sau đều 0,978). Sự kiện 263 (nested start_time = 0, wav md5 `5fc2ecd2` khác flat) là **1 lần duy nhất** và không lặp lại trong 4 lần render nested/flat ở 265 (nested ×2, flat ×2 — cả 4 đều 0,978).
- Giải thích phù hợp nhất với toàn bộ bằng chứng: **ffmpeg amix/adelay first-frame PTS nondeterminism** (filter-scheduling interleaving khi 2 input amix tới lệch nhau) hoặc **trạng thái thoáng qua trong lúc chạy 263** (máy đang bận — 263 render lúc 04:25Z trong đợt P2). Không thể phân biệt 2 khả năng này bằng 1 điểm dữ liệu 263 + 4 điểm dữ liệu 265 — ghi nhận là chưa ngã ngũ, không bịa nguyên nhân.
- **Không có thay đổi nào cho render.js từ kết quả này.** Code render giống hệt (md5 fac778ec), lệnh ffmpeg giống hệt, 4/4 render hiện tại đồng thuận. Sửa render.js trên bằng chứng này sẽ là sửa "ma".
- Đề xuất nếu gãy tái xuất: chạy render với `ffmpeg -v debug` + ghi filter timestamps ngay tại lần gãy đó (đừng render lại mù — lần render lại có thể lại ra đúng như 265); giữ lại cả mp4/wav/md5 của lần gãy làm bằng chứng thay vì ghi đè.

## §7. DECODE + W1 + reboot + disk quota — timeline đợt 265

### §7.1 Reboot

- **Boot lúc mở: #238** (btime 1796802594 = 07:49:54Z, boot_id ac4c77c3-3eb6-431c-82e1-d8d05983e932) — vẫn #238 ở lần kiểm 09:24:43Z; **không reboot trong lúc đo** (mọi đo H, postfix, test, build, click-test đều trên #238).
- **Reboot #58** (#238→#239, **09:50:45Z**, btime 1796809845, boot_id 41c46b4e-6863-486c-8105-88e578ea3a4c) — SAU mọi đo: click-test xong 09:50:39Z, reboot 6 s sau đó. Giết waiter W1 của P1 (session chết SIGTERM ~09:51:20Z) và **wipe /tmp** (log waiter, staging `/tmp/dist265-*`, các file làm việc /tmp của P1: means/skip/reseed/exptraj summaries, render265pf-mix-run.log, run-tests265-final.log, build265-final-verify.log, clicktest265-final.log, dry-*.txt). **Mọi bằng chứng đo nằm ở hidden_files, nguyên vẹn** — đã verify lại sau reboot: compare JSON 2 rep, probe JSON, exp-traj JSON, postfix results JSON, tests265.log (199 dòng ok), p1-headed-report.json (8/8), source WINDOW_H=false. Các số trong LIMITS này đọc từ file trên đĩa trước reboot + verify lại sau reboot, không đọc từ /tmp.
- Số thứ tự #58 theo chuỗi liên tục (#53/#54 ở 263, #55/#56/#57 ở 264). P1 KHÔNG phán số reboot — T2-265 phán (m); parent phán cuối.
- Không có `round-in-progress.md` lúc mở đợt — đợt chạy tiếp.

### §7.2 Cửa DECODE-265 (P3-265 là thẩm quyền; T9 marker-watch đối chiếu)

- **S1 mở 08:46:28Z** (marker `DECODE-MEASURING` born; tạo lại 08:49Z). Waiter `wait-decode265b.sh` (debounce 60 s) bắt đầu 08:47:12Z; **GO 09:24:33Z** (marker vắng 60 s liên tục); gate CLEAR verify lại **09:24:43Z** trước khi chạy H rep1.
- Không có GO GIẢ nào trong waiter của P1 (1 lần GO duy nhất). Code H viết xong trước S1: `preview.tsx` mtime 08:42:00Z, test file mtime 08:42:49Z, code H trong `stabilizePreview.ts` đã có trước 08:42Z (chứng minh ở §8.2: dist build 08:42Z byte-identical với build từ source hiện tại có code H) — tất cả trước S1 mở 08:46:28Z. Mtime 09:47:49Z của `stabilizePreview.ts` là lần flip khôi phục WINDOW_H=false, không phải lần viết code H.
- Chạy kiểm chứng tiền đo (tests + tsc) xong 08:46:59Z; gate đã CLEAR khi bắt đầu chạy, nhưng marker S1 xuất hiện 08:46:28Z giữa lúc chạy — log `tests265.log` của lần chạy đó có thể đã ghi tiếp trong 31 s đầu của S1. **P1 ghi nhận thành thật:** không tái cấu trúc được thời điểm ghi chính xác (log đó đã bị ghi đè bởi lần kiểm cuối 09:48:03Z, sau GO; /tmp đã mất theo reboot #58). Bài học: lần kiểm chứng tiền đo phải bắt đầu sớm đủ để kết thúc trước mốc S1 ước tính, hoặc log phải đi ra /tmp trong cửa DECODE. Các lần ghi khác vào repo-1/hidden_files (2 rep H, postfix, kiểm cuối) đều SAU GO 09:24:33Z — sạch.
- P1 kiểm gate trước mỗi run nặng (09:25:23Z, 09:35:04Z, 09:44:33Z, 09:47:53Z — đều CLEAR).

### §7.3 W1-265

- Waiter `wait-w1-265.sh` lần 1 chạy từ 09:48:30Z, timeout 11:35Z. **W1 KHÔNG xuất hiện** — không marker `W1-ACTIVE` nào ở repo-1, hidden_files, hay các thư mục round265-* tới lúc reboot #58 giết waiter (~09:51:20Z).
- Waiter lần 2 đã khởi động lại sau reboot (09:52:42Z) và **quan sát được cửa đầy đủ SAU KHI P1 nộp** (bổ sung sau nộp, 10:09:22Z): marker duy nhất `round265-t4/W1-ACTIVE` — hiện lần đầu **10:05:22Z** (poll vắng cuối 10:05:02Z → mở trong khoảng 10:05:02–10:05:22Z), vắng lần đầu **10:08:42Z** (poll hiện cuối 10:08:22Z → đóng trong khoảng 10:08:22–10:08:42Z, dài ~3m20s), **GO 10:09:22Z** (marker vắng 60 s liên tục, debounce 3 lần), gate CLEAR verify lại 10:09:22Z. T4 đã chạy trên boot mới #239 (file `analyze-t4-attempt1-41c46b4e-*` trong `round265-t4/`). Cửa chính xác vẫn chờ T4 xác nhận — như tiền lệ 264 (W1-264 không xuất hiện tới lúc P1 nộp; khác 264: lần này waiter quan sát được cửa sau nộp nên bổ sung vào LIMITS).

### §7.4 Disk quota

- Không EDQUOT đợt này. Đĩa lúc 09:24:43Z: 83G used / 67G avail (`/dev/mapper/rv` 150G); lúc copy postfix kit: 83G / 67G. `run265.sh` xoá `chrome-userdata` sau mỗi rep H (tiết kiệm quota, theo quy ước kit). hidden_files 52G lúc mở đợt.

## §8. Trạng thái cuối — source + dist

### §8.1 Source (đã khôi phục baseline, verify 09:47:53Z)

- `apps/web/src/lib/stabilizePreview.ts`: MODE `frame` (dòng 283), STRIDE 2, MIN_INTERVAL_MS 33, BLUR_HALF_RES true, CENTER false (dòng 605), **GAUSSIAN false** (dòng 625), **WINDOW_H false** (dòng 652, đã khôi phục sau rep2 lúc ~09:47Z), RESEED_MAX_BACKSTEP_FRAMES 4.
- `apps/web/src/preview.tsx`: nhánh delay giữ nguyên 3 tầng (H → F → B); H tắt nên đường chạy = B (nhân quả, hộp đều) — đúng baseline.
- Code H giữ lại trong source (flag off) để đợt sau đối chiếu / thử tiếp; không xoá — xoá code đo sẽ mất khả năng tái hiện. (Cùng quy ước với code G.)

### §8.2 Dist — BUNDLE KHÔNG ĐỔI, ĐÚNG SOURCE HIỆN TẠI

- `apps/web/dist/` hiện tại: `index-BxpVwgFl.js` **1.814.120 B, md5 `d02b0425fcdd21253de025f71e6c4e8c`, mtime 08:42Z**; `index.html` trỏ đúng bundle này; css `index-Cx8dFzfR.css`; worker `gopTrialDecodeWorker62R4.worker-DqT3tSiI.js` md5 `480f57ba…`.
- Bundle này được build lúc 08:42Z (đầu đợt, bởi tiến trình chưa rõ — cùng mẫu "copy đầu đợt" 261/262/264) từ source đã có code H với flag false. Build verify cuối của P1: `npm run build -- --outDir /tmp/dist265-final-verify` **exit 0** (11,92 s, 09:49:36Z) → `index-BxpVwgFl.js` md5 `d02b0425…` — **byte-identical với dist đang live**. Nghĩa là: dist hiện tại được build từ đúng source hiện tại (có code H, flag off); không có lệch source↔dist. Parent đã quyết GIỮ BxpVwgFl ở (j)-264 — không cần quyết lại.
- P1 KHÔNG flip dist (COPY_DIST=0 cả 2 run; bundle thử nghiệm H `index-DCWnjXQ5.js` md5 `f57f74cd…` chỉ ở `/tmp/dist265-runH-rep*` — đã mất theo wipe /tmp của reboot #58; chỉ còn hash ghi trong log run kit `run-H-rep1.log`/`run-H-rep2.log` và LIMITS này).

## §9. Kiểm cuối (trên trạng thái source cuối — baseline đã khôi phục)

- `npx tsc --noEmit` (từ `apps/web`) **exit 0** (09:48:38Z).
- `run-tests265.sh`: tests **245–265 PASS; FAIL=0**, 199 dòng ok (log chi tiết `round265-p1/tests265.log` — đường LOG đã sửa về đúng round265 ở đợt này, xem §1.3). Test 265: **12/12 PASS**.
- `npm run build` (vite, outDir `/tmp/dist265-final-verify`) **exit 0** (09:49:36Z, built 11,92 s) — byte-identical với dist live (xem §8.2).
- Click-test enhance-preview cuối (`clicktest-enhance-preview265-pipe.mjs`, P1_REPO=/home/hatch/workspace/repo-1): **8/8 PASS** (B0–B6 + H9 0 lỗi trang), 09:50:39Z — báo cáo `round265-p1/headed/p1-headed-report.json`. B2 chống rung: hook zoom(plan)=1,023, zoomApplied=1, pixel không đổi trên khung pause (bỏ zoom giả — đúng kỳ vọng 246/250); B4 bật lại: alpha 0,485028; B6 preset Cân bằng: pixel không đổi (trùng hiệu lực B1+B2+B5).
- Validity 23/23 cả 2 rep H; 0 bước lùi cùng playId; est_err ~0,4–1,3 px (xem §5).

## §10. Quyết chờ parent

(a) **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất B 17,41 pooled; H mới bị bác bỏ: H 19,94 tệ hơn B đúng +2,53). Ba trục đã thử đều đóng lại: vị trí cửa sổ (F, 263), trọng số kernel (G, 264), kích thước cửa sổ thu hẹp W=5 (H, 265) đều không phải gốc.
(b) **GIỮ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame`.** Không flip bundle vì H thua B. Code H giữ lại (flag off) để tái hiện/đối chiếu.
(c) **FPS KHÔNG ĐẠT 1,00×** — gộp 261–265 vẫn chỉ 1 clean run (261-B rep3, 0,85×); đợt 265: 0/2 clean (rep1 off 5,98; rep2 off 15,43). Rep2 tỉ lệ 0,98× là gần nhất từ trước tới nay nhưng bị loại theo chuẩn off ≥ 18 — P1 không nới chuẩn. Đề xuất đo lại khi máy yên (tránh cửa DECODE/W1 và lúc các luồng khác đo nặng) — máy đợt 265 không lúc nào yên.
(d) **BUNDLE: KHÔNG CẦN QUYẾT LẠI.** Dist `index-BxpVwgFl.js` md5 `d02b0425…` đã được parent quyết GIỮ ở (j)-264; build verify của P1 byte-identical với dist (đúng source hiện tại, hành vi = B). O8-265 cần ghi rõ đo trên bundle nào.
(e) **Hướng cho 266 (đề xuất, parent quyết):** vì cả F (vị trí), G (kernel), H (W thu hẹp) đều fail, trục làm mượt xem như cạn. Các hướng còn lại theo thứ tự P1 đề xuất, cập nhật sau H: (1) **khâu chọn khung hiển thị / delay** — MAE ~18–20 trong khi est_err chỉ ~1 px, drift không thu nhỏ khi W halving, gợi ý khung hiển thị lệch khỏi GT nhiều hơn sai số ước lượng; (2) **estimator** — thử lại sau khi (1) loại trừ. W = 20 (mở rộng) KHÔNG được P1 đề xuất thử trước: H cho thấy hướng tác động của W ngược với giả thuyết lag (thu hẹp làm tệ hơn), nên mở rộng khó cứu MAE; nếu parent muốn đóng hẳn trục W thì 1 run W = 20 sẽ chốt, nhưng P1 không khuyến nghị tốn 1 đợt cho nó. Không tự ý đổi hướng khi chưa có quyết parent.
(f) **Postfix: KHÔNG ĐỔI render.js.** Gãy nested240 của 263 không tái hiện (4/4 render ở 265 đều start_time 0,978, byte-identical với flat); giải thích phù hợp nhất là nondeterminism của ffmpeg amix/adelay hoặc trạng thái thoáng qua lúc chạy 263 — chưa ngã ngũ, không bịa nguyên nhân. Nếu gãy tái xuất, capture `ffmpeg -v debug` + filter timestamps ngay tại lần gãy.
(g) **Bất thường ghi nhận (để parent/T10 đối chiếu):**
  (1) Slot `none` rep2 MAE 14,7502 (rep1 2,3227) — cùng mẫu F rep2 263 (22,46), G rep2 264 (20,45); slot đã loại làm đối chứng, không ảnh hưởng pooled.
  (2) Reboot #58 (#238→#239, 09:50:45Z) sau mọi đo, giết waiter W1 của P1 + wipe /tmp; bằng chứng đo ở hidden_files nguyên vẹn (đã verify lại sau reboot). P1 không phán số reboot.
  (3) W1-265 xuất hiện SAU khi P1 nộp: marker `round265-t4/W1-ACTIVE` mở trong khoảng 10:05:02–10:05:22Z, đóng trong khoảng 10:08:22–10:08:42Z, GO 10:09:22Z (waiter 2 quan sát đầy đủ; đã bổ sung vào §0/§7.3 sau nộp). Cửa chính xác chờ T4 xác nhận.
  (4) Kit bug đã sửa trong đợt (không ảnh hưởng số đo): `means-265-p1.py` vòng lặp pooled hardcode `"ABCDEFG"` (H bị loại khỏi bảng pooled) + `skip-265-p1.py` `run_dir` không map retry1 cho H + ARMS thiếu H — đã sửa, chạy lại, số trong LIMITS này là bản đã sửa. Bài học: khi thêm arm mới, grep toàn bộ `"ABCDEF"` + `("E", "F", "G")` trong kit.
  (5) CA #97 CHƯA PHÁN — chờ T7-265; CA #96 parent đã phán KHÔNG TÍNH (§14.2-264).
  (6) Staging bundle H (`index-DCWnjXQ5.js`, md5 `f57f74cd…`) đã mất theo wipe /tmp của reboot #58 — chỉ còn hash trong log run kit + LIMITS này. Source H + test + compare JSON vẫn còn, tái hiện được.
  (7) Chạy kiểm chứng tiền đo (tests + tsc) xong 08:46:59Z, marker S1 mở 08:46:28Z giữa lúc chạy — log `tests265.log` lần đó có thể đã ghi tiếp trong 31 s đầu của S1 (xem §7.2). Không tái cấu trúc được thời điểm ghi chính xác; bài học: kiểm chứng tiền đo phải kết thúc trước mốc S1 ước tính.
(h) **Nộp đợt 265 của P1:** 2 file source đổi (stabilizePreview.ts + preview.tsx — đã có từ các đợt trước, đổi tiếp trong đợt), 1 file test mới (stabilizePreview265P1.test.ts), LIMITS + .done này. Xem paths file.
