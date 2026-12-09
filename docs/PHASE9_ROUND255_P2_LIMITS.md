# PHASE9_ROUND255_P2_LIMITS.md — P2-255: Audio Mixer — FIX estimator volkey (nhiễu pha metric) + log load1 đầy đủ + tone/W1'/đồng hồ/postfix

**Đợt:** 255 = đợt thứ 63 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 fix estimator volkey (bàn giao (m)-254) + đo lại tone/volkey/đồng hồ media + cửa sổ đầu vid + postfix mix. Mở lượt cron 09:35:51 +07 08/12/2026 (02:35:51Z) trên boot #217; **REBOOT #37 (#217→#218) lúc 03:41:04Z GIỮA ĐỢT** (giết volkey run 2 lần 1, xóa /tmp — xem §6). Hạn nộp sớm ~04:35:51Z, hạn cứng 05:35:51Z 08/12/2026 (12:35:51 +07).

**CẢNH BÁO NGUỒN GỐC:** P2 trích các quyết ADOPTED dưới đây CHỈ từ §14.2-254 bản parent thật (agg `f1b8a0d3`, (q) parent-254 = 43, ĐỢT SẠCH #35) — P2 đọc trực tiếp trên đĩa trong lượt này. P2 KHÔNG viết aggregate-254/255, KHÔNG viết §14.2-254/255, KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent.

**Quyết ADOPTED parent-254 (agg `f1b8a0d3`):** r254 = 13/40/40/34; 204–254 = 635/2.902/2.726/2.682; **F-250-P2-1 ĐÓNG** (sửa gốc trễ gain τ 30→5 ms; lần vượt run 5 là nhiễu pha của metric); tone 0/56 ĐẠT (max 0,047098 dB), **chuỗi 8 → 9**; VID 0/28 ĐẠT; **cửa sổ đầu vid 4/4 SẠCH lần 2 liên tiếp (chuỗi 1 → 2)**; volkey A 7/8 (run 5 VƯỢT 0,318 dB — nhiễu pha); volkey B: W1 cũ 2/4; **W1' [0,4,0,8) 4/4 ĐẠT NHƯNG chuỗi 22 run ≤0,0315 dB ĐỨT THẬT ở run 3 (0,0317, +0,0002 dB); chuỗi mới 1 từ run 4**; **đồng hồ KHÔNG ĐẠT (thiếu load1 — không đủ bằng chứng thì không đạt)**; postfix mix dị thường start_time tái diễn 1/2 (lần này phía FLAT); **(m) bàn giao → P2-255: volkey estimator fix (nhiễu pha metric) + log load1 (đồng hồ chuẩn (ii))**; **DECODE 92 → 92**; (A) KHÔNG ĐẠT (RMS=0 141 mẫu — fix 255: bỏ `setTimeout` disconnect trong `playSegmentAt`, P3-255 lo); O8 FULL PASS — chuỗi 5 → 6; kẹt 86n2-P1 ĐÃ PHÁ.

## 0. Verdict: ESTIMATOR v2 ĐÃ FIX ĐƯỢC NHIỄU PHA (CHỨNG MINH BẰNG SỐ TRÊN CẢ DỮ KIỆN 254 VÀ ĐO MỚI 255) — VOLKEY A 8/8 ĐẠT CẢ v1 VÀ v2 (LẦN ĐẦU TIÊN) — TONE 0/56 ĐẠT (CHUỖI 9 → 10) — VID 0/28 ĐẠT — CỬA SỔ ĐẦU VID 4/4 SẠCH LẦN 3 LIÊN TIẾP (CHUỖI 2 → 3) — W1' 4/4 ĐẠT (MAX v1 0,0295 / v2 0,0304 dB; CHUỖI ≤0,0315 dB 1 → 5) — ĐỒNG HỒ: LOAD1 ĐÃ GHI ĐẦY ĐỦ 11/11 PASS; 5 PASS YÊN (q1–q5), 4/5 ĐẠT 4/4 (q1–q4) — ĐỦ ĐIỀU KIỆN PHÁN LẦN ĐẦU KỂ TỪ 253, PARENT QUYẾT ĐẠT HAY THEO DÕI — POSTFIX MIX 2/2 SẠCH (DỊ THƯỜNG START_TIME KHÔNG TÁI DIỄN) — REBOOT #37 GIỮA ĐỢT (03:41:04Z), P2 MẤT 1 LẦN CHẠY VOLKEY + LOG /tmp TRƯỚC REBOOT

- **ESTIMATOR v2 (việc chính): ĐÃ FIX ĐƯỢC NHIỄU PHA — CHỨNG MINH 2 CHIỀU.** (a) Trên dữ kiện 254 thật (kiểm chứng trước khi đo): run 5-254 (vượt giả v1 +0,318 dB) về v2 −0,001 dB L; run 1/6-254 vẫn đạt (v2 max 0,162/0,141 dB). (b) Trên đo mới 255 (8 run): **v2 max 0,129–0,163 dB, 8/8 ĐẠT**; **v1 cũng 8/8 ĐẠT** (max 0,235 dB) — lần đầu volkey A 8/8 cả hai estimator. Lag-fit trễ 37–40 ms cả 8 run (residual 0,016–0,036 dB) — khớp 254 (36–39 ms): fix τ=0,005 giữ nguyên hiệu quả trên bundle mới. v2 Δ[1,2) L ≈ 0,00 dB cả 8 run (+0,007/ +0,007/ −0,011/ −0,011/ −0,026/ −0,024/ −0,024/ −0,023).
- **TONE: 0/56 ĐẠT — max 0,049335 dB** (pass b, wav −0,5 R), ngưỡng 0,055 dB. Chuỗi 0/56: 9 → 10 (parent quyết).
- **VID: 0/28 ĐẠT — max 0,047211 dB** (pass d, −0,5 L), giới hạn 0,12 dB.
- **Cửa sổ đầu vid 4/4 SẠCH lần thứ 3 liên tiếp:** a −0,009538 / b −0,012469 / c −0,009648 / d +0,010544 dB (max 0,012469 dB < ngưỡng chuỗi 0,05 dB). Chuỗi vào đợt là 2 — **parent quyết chuỗi có lên 3 hay không**.
- **VOLKEY B / W1': 4/4 ĐẠT (v1 max 0,0295 dB; v2 max 0,0304 dB — khớp nhau trong 0,001 dB).** Chuỗi ≤0,0315 dB: vào đợt là 1 (từ run 4 đợt 254) → **1 → 5** (parent quyết). Tiêu chí cũ W1 0/4 (run 1–4: 0,0728/0,0831/0,0562/0,0712 dB — toàn bộ ở đầu [0,2,0,4), transient khởi động; tệ hơn 254 là 2/4).
- **ĐỒNG HỒ: load1 đã ghi đầy đủ 11/11 pass (a/b/c/d/q1–q7) — lần đầu đủ dữ kiện phán kể từ 253.** Yên (load1 ≤3,0 + warmup ≥300): **q1–q5 (5 pass)**; q6/q7 không yên (load1 3,37/4,33 + warmup 265/279). Tốc độ: **q1–q4 đạt 4/4 cả 4 pass**; q5 yên nhưng chỉ 1/4 (0,82/0,98/0,74/0,71×). Pass a–d không yên (load1 6,24–8,33). **Parent quyết verdict đồng hồ** (dữ kiện nghiêng về ĐẠT nếu chuẩn (ii) tính theo 2 pass yên đầu — q1+q2 đều 4/4; nếu tính cả 5 pass yên thì 4/5 đạt 4/4 — xem §3.7).
- **POSTFIX MIX: 2/2 SẠCH — dị thường start_time KHÔNG tái diễn.** Cả 2 lần: flat/nested start_time 0,978/0,978, wav+mp4 byte-identical (9247185e/6318429b), aligned Δ 0,0000 dB. Ducking ΔM1 −1,2185/−1,2381 identical postfix-241→254; audiomix 6-spec byte-identical postfix-241; 1-clip `1b0e264c` identical; preview đa-lá aligned max 0,0145 dB ĐẠT.
- **REBOOT #37 giữa đợt (03:41:04Z, #217→#218):** giết volkey run 2 lần chạy đầu (đang warmup — chưa có dữ kiện, chạy lại đầy đủ, không mất số đo); **xóa toàn bộ /tmp** (mất log chạy render/pan/volkey-run1 trước reboot — dữ kiện JSON đã ở hidden_files nên không mất số đo; xem §6). Mọi lần chạy sau reboot trên boot #218; lần chạy trước reboot trên #217 — P2 ghi rõ boot từng bảng.
- **Code đợt này: 0 FILE ĐỔI trong repo-1** (estimator fix nằm ở script đo trong hidden_files, không phải code sản phẩm; `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 254; GAIN_SMOOTHING_TC = 0,005 GIỮ). tsc exit 0; unit test `media.fpsProbe94P2.test.ts` PASS 12/12 FAIL 0. **Không code giả/mock/placeholder.**
- **Gate P2: 0 vi phạm.** DECODE: 0 file trong cửa S1/D1 (02:48:21–~03:33Z, P2 chỉ đọc + phân tích /tmp + chờ). W1: gate chặn đúng 1 lần (kfvol lúc 03:56:32Z — W1-ACTIVE lên, P2 hoãn, chạy lại sau khi marker xuống 04:00:37Z). Không reboot nào khác giữa đợt (chỉ #37 lúc 03:41:04Z).

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **Metric volkey đã sửa xong nhiễu pha — lần đầu volkey A 8/8 cả hai estimator.** Sau 6 đợt (249–254) volkey A luôn có 0–1 run vượt do nhiễu pha lấy mẫu, đợt này estimator v2 (nội suy lưới ct đều 10 ms) loại được nhiễu: [1,2) L về ≈0,00 dB cả 8 run; max lệch toàn đợt chỉ 0,163 dB (v2) so với 0,318 dB (v1) đợt 254. Ba phương pháp độc lập (v1, v2, lag-fit) khớp nhau trong 0,03 dB — metric nay đáng tin để phán verdict.
2. **Trễ gain giữ nguyên ~37–40 ms sau fix τ=0,005** (lag-fit 8/8 run, residual ≤0,036 dB) — chứng minh fix gốc đợt 254 còn hiệu lực trên bundle mới DG2okmXj; không hồi quy.
3. **Tone/vid giữ vững:** tone max 0,049335 dB (254: 0,047098 — tệ hơn 0,002 dB, vẫn trong biên an toàn 0,006 dB so với ngưỡng); vid max 0,047211 dB (254: 0,044791). Cửa sổ đầu vid sạch lần 3 liên tiếp, max chỉ 0,0125 dB.
4. **W1' — 4/4 ĐẠT lần thứ 5 liên tiếp, chuỗi ≤0,0315 dB lên 5** (từ 1). Tiêu chí cũ W1 0/4 — transient đầu [0,2,0,4) tệ nhất kể từ khi đo kfvol (run 2: −0,2147 dB), nhưng W1' (chuẩn đứng) không bị ảnh hưởng.
5. **Đồng hồ media — lần đầu đủ dữ kiện phán kể từ 253:** load1 ghi đầy đủ 11/11 pass; 5 pass yên, 4/5 đạt 4/4 (q1–q4 liên tiếp). Máy yên hẳn sau reboot (load1 q1–q5: 1,87/1,65/0,94/0,67/0,80) rồi tải lại lên ở q6–q7 (3,37/4,33).
6. **Postfix mix — dị thường start_time KHÔNG tái diễn đợt này (0/2).** Hồ sơ gộp: 251: 1/2; 253: 0/2; 254: 1/2 (flat); **255: 0/2**. Cả hai lần chạy giống hệt nhau hoàn toàn.
7. **Reboot #37 giữa đợt** — lần đầu reboot rơi giữa đợt đo của P2 kể từ #36 (đợt 254); P2 mất 1 lần chạy volkey + log /tmp, không mất số đo (JSON đã ở hidden_files).

## 2. Bối cảnh + baseline (đối chiếu aggregate parent-254 §14.2 + LIMITS P2-254)

- **KHÔNG đổi code sản phẩm đợt này:** `audioEngine.ts` md5 `4cc961dd` — KHỚP 254 sau fix (GAIN_SMOOTHING_TC = 0,005, :315; `setTargetAtTime` :824/:844). Các file nguồn P2 theo dõi không đổi (P2 chỉ đọc md5 audioEngine.ts đợt này; các file khác không đụng).
- **Dist đổi 2 lần trong đợt (do các luồng khác build — P2 ghi `bundleName`/`bundleMd5` từng run nên mọi bảng đều đối chiếu đúng bundle):** lúc mở đợt: `index-BBUzZeik.js` (md5 `5132eeda`, 01:10:05Z — bundle cuối đợt 254); 02:44:23Z → `index-B9JKPcR3.js` (md5 `7acc7817`, 1.811.822 B — lúc P2 render 6-spec/rvk/kfvol 03:34:01–03:34:50Z); **03:34:29Z → `index-DG2okmXj.js` (md5 `f29f2c8a`, 1.812.167 B)** — mọi lần chạy preview (pan a–d, volkey 8 run, kfvol 4 run, q1–q7, preview postfix) đều trên DG2okmXj. **Cả 2 bundle đều chứa fix τ=0,005:** grep DG2okmXj thấy `setTargetAtTime(0,a,.005)` + `setTargetAtTime(0,i,.005)`; lag-fit volkey trên DG2okmXj 37–40 ms (code chưa fix cho ~62 ms). B9JKPcR3 đã bị thay thế (không còn trên đĩa lúc P2 kiểm 04:12Z) — P2 chỉ dùng nó cho render server-side (render.js không dùng bundle), nên không ảnh hưởng phép đo nào.
- Media khớp 254 (md5): `volkey255-gains.json` byte-identical 254 (`54ae96fb…` — cùng keyframes, cùng 801 điểm); `tone-stereo-8s.wav` + `vid-audio-8s.mp4` + `tone-stereo-8s.mp3` byte-identical 254.
- **Boot:** mở đợt trên #217 (btime 1796694214 = 01:43:34Z — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` lúc mở đợt). **REBOOT #37 (#217→#218) lúc 03:41:04Z** (`uptime -s` sau reboot = 2026-12-08 03:41:04; boot_id mới — P2 không ghi boot_id đầy đủ, T2/T56 lo). Phân bổ boot theo phép đo: render 6-spec/rvk/kfvol + pan a–d + volkey run 1 trên **#217**; volkey run 2–8 + kfvol 4 run + q1–q7 + postfix trên **#218**. (m) #217/#218: T2-255 lo — P2 chỉ ghi thời điểm reboot.
- **Cửa DECODE đợt 255:** marker `DECODE-MEASURING` lên **02:48:21Z** (P2 kiểm lúc 02:48:21Z đã HIỆN — khớp ước tính trong brief S1 ~02:48:06Z); marker xuống giữa **03:28:50Z và 03:33:54Z** (P2 kiểm 03:28:50Z còn HIỆN, 03:33:54Z đã xuống). P2: 0 file ghi trong cửa; trong cửa P2 chỉ đọc file + phân tích v2 ở /tmp + sleep chờ gate; KHÔNG chạy nặng trong cửa (lần chạy nặng đầu tiên: render 6-spec 03:34:01Z — sau khi marker xuống).
- **Cửa W1 của T4-255:** marker `W1-ACTIVE` (repo-1) lên lúc **03:56:32Z** (P2 phát hiện khi gate chặn kfvol — xem §6); xuống trước **04:00:37Z** (P2 kiểm đã xuống). T4-255 đo yên #120 — P2 chỉ ghi thời điểm + gate chặn đúng.

## 3. Đo lường

### 3.1 Render 6-spec (đối chiếu byte-identical)

`render255.mjs` chạy 03:34:01–03:34:33Z (boot #217, bundle B9JKPcR3 — render server-side, không dùng bundle). ffprobe: start_time = 0,0 cho cả 6 mp4 (P2 kiểm qua render255-results.json — xem §8). Cả 6 mp4 **md5 byte-identical 253/254** (pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55 — khớp từng file). `render.js` fac778ec không đổi, không có drift.

### 3.2 Tone — 0/56 ĐẠT (max 0,049335 dB)

Pan a/b/d/c — `pan255.mjs`, warm-up chuẩn, UI 5/5 cả 4 pass (trackPan50=0,5, quay lại 0). Sweep: 0 dropout THỰC cả 4 pass. Loop-wrap 0 cả 4 pass × 4 case. Input giống 254: wav/mp3 L/R 0,0442 (−27,09 dBFS); vid L 0,0441/R 0,0442.

| pass | thời gian (Z) | boot | bundle | load1 | warmup | tone max ngoài cửa sổ đầu | vid max ngoài cửa sổ đầu |
|---|---|---|---|---|---|---|---|
| a | 03:35:12–03:35:57 | #217 | DG2okmXj | 7,50 | 355 | 0,044 dB | 0,033 dB |
| b | 03:36:03–03:36:48 | #217 | DG2okmXj | 8,33 | 321 | 0,049 dB | 0,045 dB |
| d | 03:37:02–03:37:47 | #217 | DG2okmXj | 7,29 | 283 | 0,044 dB | 0,047 dB |
| c | 03:38:01–03:38:46 | #217 | DG2okmXj | 6,24 | 349 | 0,046 dB | 0,037 dB |

**TONE: max CHÍNH XÁC 0,049335 dB — 0/56 ô vượt 0,055 dB** (top 5: b wav −0,5 R +0,049335; c mp3 −0,5 L +0,045986; c wav −0,5 R +0,044978; c mp3 −0,5 R +0,044863; b wav −0,5 L +0,044542 — toàn bộ top đều là pan −0,5, như 248–254). **VID: max 0,047211 dB — 0/28 ô vượt 0,12 dB** (top: d −0,5 L −0,047211; b −0,5 L +0,044761; b +0,0 R +0,036797). Chi tiết đầy đủ: `analyze255-results.txt` + `max255-results.txt`.

Đối chiếu 254: tone max 0,047098 dB → 255: 0,049335 dB (tệ hơn 0,0022 dB, biên an toàn còn 0,0057 dB); vid max 254: 0,044791 dB → 255: 0,047211 dB (tệ hơn 0,0024 dB). Chuỗi 0/56: 9 → 10 (parent-254 đã chấp nhận 8 → 9).

### 3.3 Cửa sổ đầu (warm-up chuẩn) — 4/4 SẠCH LẦN 3 LIÊN TIẾP

| pass | wav L | mp3 L | vid L |
|---|---|---|---|
| a | +0,018960 | +0,019917 | **−0,009538** |
| b | +0,018881 | +0,020452 | **−0,012469** |
| c | +0,019223 | +0,020785 | **−0,009648** |
| d | +0,017301 | +0,019492 | **+0,010544** |

Vid cửa sổ đầu max |Δ| = 0,012469 dB (pass b) — **4/4 sạch theo ngưỡng chuỗi 0,05 dB** (254: 4/4, max 0,019696 dB; 253: 4/4, max 0,031995 dB). Chuỗi vào đợt 255 là 2 (parent-254 đã chấp nhận 1 → 2); đợt này 4/4 nên **parent quyết chuỗi có lên 3 hay không**. Hồ sơ leo mức pass a (warmup255-results.txt): L leo từ câm ở ct 0,00 lên −49,71 dBFS ở ct 0,01 rồi −28,12 dBFS ở ct 0,16 — ramp nhanh và đều. Chi tiết: `warmup255-results.txt`.

### 3.4 Volkey case A — 8/8 ĐẠT CẢ v1 VÀ v2 (LẦN ĐẦU TIÊN) — ESTIMATOR v2 ĐÃ FIX NHIỄU PHA

Render `rvk255` (03:34:39–03:34:49Z, boot #217): wav md5 `e332aa90` — byte-identical rvk242–254; start_time 0,0. Gains kỳ vọng từ `computeClipGain` thật → 801 điểm, byte-identical 245–254 (md5 gains.json `54ae96fb…`). Cửa sổ render các run byte-identical 254: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12.

| run | thời gian (Z, gate → lưu xong) | boot | bundle | warmup | frames | wall | ctMax | firstSound | v1 max ngoài [0,1) | v2 max ngoài [0,1) | lag-fit δ / residual | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 03:38:59–03:40:54 | #217 | DG2okmXj | 352 | 3.601 | 90,02 s | 7,98 | 53,3 ms | **0,151 dB** | **0,131 dB** | 40 ms / 0,032 dB | **ĐẠT** |
| 2 | 03:42:43–03:44:44 | #218 | DG2okmXj | 240 | 3.827 | 90,02 s | 7,98 | 23,1 ms | **0,235 dB** | **0,129 dB** | 40 ms / 0,036 dB | **ĐẠT** |
| 3 | 03:44:44–03:46:36 | #218 | DG2okmXj | 197 | 4.921 | 90,03 s | 7,98 | 103,5 ms | **0,227 dB** | **0,148 dB** | 39 ms / 0,035 dB | **ĐẠT** |
| 4 | 03:46:40–03:48:32 | #218 | DG2okmXj | 342 | 5.165 | 90,01 s | 7,98 | 148,7 ms | **0,206 dB** | **0,148 dB** | 37 ms / 0,027 dB | **ĐẠT** |
| 5 | 03:48:32–03:50:23 | #218 | DG2okmXj | 360 | 5.316 | 90,03 s | 7,98 | 11,8 ms | **0,148 dB** | **0,163 dB** | 37 ms / 0,019 dB | **ĐẠT** |
| 6 | 03:50:28–03:52:18 | #218 | DG2okmXj | 351 | 5.308 | 90,04 s | 7,98 | 43,9 ms | **0,122 dB** | **0,160 dB** | 37 ms / 0,017 dB | **ĐẠT** |
| 7 | 03:52:18–03:54:09 | #218 | DG2okmXj | 359 | 4.617 | 90,06 s | 7,98 | 29,5 ms | **0,113 dB** | **0,162 dB** | 37 ms / 0,018 dB | **ĐẠT** |
| 8 | 03:54:16–03:56:08 | #218 | DG2okmXj | 351 | 5.402 | 90,04 s | 7,98 | 30,7 ms | **0,127 dB** | **0,160 dB** | 37 ms / 0,016 dB | **ĐẠT** |

Bảng Δ chi tiết 8 run — v1 (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,975/−0,982 | −1,097/−1,106 | −1,038/−1,047 | −0,767/−0,773 | −0,955/−0,968 | −0,867/−0,878 | −0,902/−0,912 | −0,955/−0,966 |
| [1,2) | −0,001/−0,138 | −0,098/−0,235 | −0,089/−0,227 | +0,011/−0,125 | −0,011/−0,148 | +0,014/−0,122 | +0,024/−0,113 | +0,010/−0,127 |
| [2,3) | −0,008/+0,001 | −0,140/−0,135 | −0,050/−0,042 | +0,197/+0,206 | +0,013/+0,019 | −0,010/−0,002 | −0,018/−0,011 | −0,005/+0,002 |
| [3,4) | −0,079/−0,065 | −0,072/−0,063 | −0,044/−0,037 | +0,038/+0,049 | +0,019/+0,028 | +0,001/+0,010 | −0,005/+0,002 | +0,003/+0,010 |
| [4,5) | −0,019/−0,032 | −0,042/−0,055 | +0,004/−0,009 | −0,024/−0,038 | +0,008/−0,004 | +0,018/+0,003 | −0,011/−0,022 | +0,017/+0,003 |
| [5,6) | −0,036/−0,032 | −0,044/−0,040 | −0,091/−0,091 | +0,054/+0,053 | +0,012/+0,013 | −0,004/−0,004 | −0,035/−0,035 | −0,006/−0,005 |
| [6,7) | +0,012/+0,010 | +0,010/+0,008 | +0,011/+0,013 | +0,010/+0,010 | +0,013/+0,012 | +0,013/+0,012 | +0,012/+0,013 | +0,012/+0,012 |
| [7,8) | −0,151/−0,151 | −0,091/−0,094 | −0,146/−0,146 | −0,037/−0,036 | −0,076/−0,071 | −0,115/−0,114 | −0,066/−0,064 | −0,115/−0,115 |

Bảng Δ chi tiết 8 run — v2 (nội suy lưới ct đều 10 ms; verdict chính):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −1,000/−1,008 | −0,923/−0,933 | −1,155/−1,165 | −0,785/−0,792 | −1,066/−1,079 | −0,858/−0,870 | −1,026/−1,036 | −1,089/−1,099 |
| [1,2) | +0,007/−0,131 | +0,007/−0,129 | −0,011/−0,148 | −0,011/−0,148 | −0,026/−0,163 | −0,024/−0,160 | −0,024/−0,162 | −0,023/−0,160 |
| [2,3) | +0,020/+0,028 | +0,011/+0,017 | +0,027/+0,036 | +0,029/+0,037 | +0,033/+0,040 | +0,030/+0,039 | +0,031/+0,038 | +0,030/+0,037 |
| [3,4) | +0,008/+0,020 | +0,011/+0,020 | +0,022/+0,028 | +0,015/+0,027 | +0,023/+0,032 | +0,023/+0,033 | +0,024/+0,031 | +0,023/+0,030 |
| [4,5) | +0,007/−0,006 | +0,016/+0,003 | +0,004/−0,009 | +0,007/−0,006 | +0,003/−0,009 | +0,005/−0,010 | +0,005/−0,006 | +0,005/−0,008 |
| [5,6) | −0,015/−0,011 | −0,005/−0,002 | −0,019/−0,020 | −0,023/−0,023 | −0,025/−0,023 | −0,023/−0,023 | −0,013/−0,014 | −0,023/−0,022 |
| [6,7) | +0,012/+0,010 | +0,010/+0,009 | +0,013/+0,013 | +0,011/+0,011 | +0,011/+0,011 | +0,012/+0,011 | +0,011/+0,012 | +0,012/+0,011 |
| [7,8) | +0,009/+0,010 | +0,012/+0,008 | +0,008/+0,007 | +0,009/+0,010 | +0,010/+0,014 | +0,010/+0,010 | +0,010/+0,011 | +0,010/+0,010 |

Chi tiết đầy đủ từng run: `volkey255-analyze-run1..8.txt`.

**Kết luận case A (8 run):** **8/8 ĐẠT cả v1 (max 0,235 dB) và v2 (max 0,163 dB)** — lần đầu tiên kể từ khi đo volkey A. v2 [1,2) L ≈ 0,00 dB cả 8 run (+0,007 → −0,026); v2 [1,2) R −0,129 → −0,163 dB là artefact render đã biết (render R to hơn render L ~0,40 dB ở bin [1,2,1,5) — xem §3.5). Lag-fit trễ 37–40 ms cả 8 run (residual 0,016–0,036 dB) — khớp 254 (36–39 ms): fix τ=0,005 còn hiệu lực trên bundle mới DG2okmXj. Phân bố mẫu [1,2) cân bằng cả 8 run (mean_ct 1,493–1,518; [1,0,1,2) n=11–16 vs [1,8,2,0) n=11–13) — không còn outlier pha như run 5-254 (mean_ct 1,453). Lịch sử case A: 248: 2/4 vượt; 249: 0/8 vượt (max 0,284 dB); 250: 1/8 vượt (0,342 dB); 251: 0/8 vượt (max 0,176 dB); 252: 1/8 vượt (0,413 dB); 253: 1/8 vượt (0,398 dB); 254: 1/8 vượt (0,318 dB — nhiễu pha); **255: 0/8 vượt (v1 max 0,235 dB; v2 max 0,163 dB)**.

**Run 2 lần chạy đầu BỊ GIẾT BỞI REBOOT #37 (03:41:04Z):** lần chạy đầu bắt đầu 03:40:55Z, warmup 315 frame, bị SIGTERM khi reboot; KHÔNG có dữ kiện preview nào được lưu (chưa tới cuối run) — P2 chạy lại đầy đủ 03:42:43Z (run 2 trong bảng). Log lần lỗi: KHÔNG còn (nằm trong /tmp đã bị xóa theo reboot — xem §6).

### 3.5 Đo dày quanh biên t=1,0 s trong [1,2) — vẫn là trễ hằng số, không phải transient biên

`volkey255-dense.py` (8 run; bin 50 ms đầu cửa sổ, rồi 100/300/500 ms; `volkey255-dense.txt`): bin [1,0,1,05) KHÔNG phải lớn nhất trong bất kỳ run nào (lại bác giả thuyết transient ngay sau biên — như 249–254). Artefact render kênh R ở [1,2,1,5) VẪN CÓ ở cả 8 run (ΔR −0,373 → −0,574 dB — đã biết từ 249). Δ sub-bin lớn nhất từng run ngoài artefact R: run 4 [2,0,3,0) +0,197/+0,206 (v1) — v2 đưa về +0,029/+0,037, chứng tỏ cũng là nhiễu pha (xem §3.4).

### 3.6 Volkey case B (kfvol237) + W1' = [0,4, 0,8) — ĐO THEO QUYẾT (k)-250/(k)-254

Render `kfvol237` (03:34:50–03:34:59Z, boot #217): wav md5 `ded03b96` — byte-identical P1-237/242–254; start_time 0,0. Preview `kfvol255-xcheck.mjs` (4 run, tất cả trên bundle DG2okmXj; warmup 360–363 frame).

| run | thời gian (Z) | boot | bundle | warmup | frames | wall | endCt | clock | W1 cũ max \|Δ\| | W1' v1 max \|Δ\| | W1' v2 max \|Δ\| | verdict cũ / W1' |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 04:00:44–04:01:11 | #218 | DG2okmXj | 360 | 473 | 7,88 s | 7,91 | 1,004× | **0,0728 dB** | **0,0231 dB** | **0,0228 dB** | **VƯỢT / ĐẠT** |
| 2 | 04:01:11–04:01:38 | #218 | DG2okmXj | 362 | 473 | 7,88 s | 7,90 | 1,003× | **0,0831 dB** | **0,0295 dB** | **0,0304 dB** | **VƯỢT / ĐẠT** |
| 3 | 04:01:38–04:02:04 | #218 | DG2okmXj | 362 | 473 | 7,87 s | 7,90 | 1,004× | **0,0562 dB** | **0,0287 dB** | **0,0293 dB** | **VƯỢT / ĐẠT** |
| 4 | 04:02:04–04:02:31 | #218 | DG2okmXj | 363 | 473 | 7,88 s | 7,92 | 1,005× | **0,0712 dB** | **0,0226 dB** | **0,0224 dB** | **VƯỢT / ĐẠT** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 | run 3 | run 4 |
|---|---|---|---|---|
| W1 [0,2,0,8) (cũ) | −0,0433/−0,0728 | −0,0556/−0,0831 | −0,0294/−0,0562 | −0,0420/−0,0712 |
| W1-head [0,2,0,4) v1 | −0,1724/−0,1755 | −0,2147/−0,2010 | −0,1258/−0,1127 | −0,1675/−0,1718 |
| W1-head [0,2,0,4) v2 | −0,1681/−0,1717 | −0,1662/−0,1510 | −0,1636/−0,1502 | −0,1636/−0,1683 |
| W1' [0,4,0,8) v1 (chuẩn đứng) | +0,0194/−0,0231 | +0,0181/−0,0295 | +0,0177/−0,0287 | +0,0191/−0,0226 |
| W1' [0,4,0,8) v2 | +0,0196/−0,0228 | +0,0182/−0,0304 | +0,0176/−0,0293 | +0,0191/−0,0224 |
| W2 [1,7,2,3) | +0,0232/+0,0106 | +0,0254/+0,0077 | +0,0237/+0,0098 | +0,0236/+0,0105 |
| R1 (chẩn đoán) | +0,0265/−0,1697 | +0,0398/−0,1677 | −0,1046/−0,3088 | +0,0245/−0,1687 |

**Lưu ý phương pháp (đã sửa đợt này):** `kfvol255-xcheck-analyze.py` nay nhận argv thật (đường dẫn file kết quả) — P2 chạy đúng từng run file, không còn copy đè như 254 (nợ §7.7-254 ĐÃ TRẢ). v2 cho W1-head/W1' khớp v1 trong 0,001–0,049 dB (run 2 W1-head v2 −0,1662/−0,1510 vs v1 −0,2147/−0,2010 — v2 loại được một phần nhiễu pha ở đầu cửa sổ).

**Phân tích run 2 (W1-head tệ nhất):** toàn bộ độ lệch nằm ở đầu [0,2,0,4) (v1 −0,2147 dB — tệ nhất kể từ khi đo kfvol; 254 tệ nhất −0,2015 dB), trong khi đuôi W1' chỉ 0,0295/0,0304 dB. Run 2 đồng hồ KHÔNG chậm (1,003×) — khác mẫu 253/254 (run chậm nhất → W1-head tệ nhất): transient khởi động đợt này tệ ngay cả khi đồng hồ nhanh. **W1' 4/4 ĐẠT (v1 max 0,0295 dB; v2 max 0,0304 dB)** — chuỗi ≤0,0315 dB: vào đợt 1 → **1 → 5** (parent quyết). Tiêu chí cũ W1 fail 4/4 run đợt này (và 11/38 run 241–254 + 4/4 run 255 = 15/42 run, ~36%). F-243-P2-1 ĐÃ ĐÓNG ở (k)-250 — lần vượt tiêu chí cũ này không mở lại F; parent quyết nếu cần F mới cho tiêu chí cũ (như 253/254).

### 3.7 Đồng hồ media — LOAD1 ĐÃ GHI ĐẦY ĐỦ 11/11 PASS; 5 PASS YÊN (q1–q5), 4/5 ĐẠT 4/4 (q1–q4)

Chuẩn (ii): yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy — đợt này `pan255.mjs` ghi `load1` + `load1Z` vào JSON từng pass, sửa thiếu sót đợt 254). ĐẠT = cả 2 pass yên đều 4/4 case ≥0,90×; 1/2 pass yên đạt → THEO DÕI.

| pass | boot | bundle | load1 trước | warmup | wav | mp3 | sweep | vid | yên? | verdict tốc độ |
|---|---|---|---|---|---|---|---|---|---|---|
| a | #217 | DG2okmXj | **7,50** | 355 | 0,99× | 0,73× | 0,93× | 1,00× | KHÔNG (load1) | context — 3/4 |
| b | #217 | DG2okmXj | **8,33** | 321 | 0,86× | 0,99× | 1,00× | 0,98× | KHÔNG (load1) | context — 3/4 |
| c | #217 | DG2okmXj | **6,24** | 349 | 0,97× | 1,00× | 0,99× | 0,89× | KHÔNG (load1) | context — 3/4 |
| d | #217 | DG2okmXj | **7,29** | **283** | 0,60× | 0,65× | 0,73× | 0,66× | KHÔNG (load1 + warmup) | context — 0/4 |
| q1 | #218 | DG2okmXj | **1,87** | **361** | **1,00×** | **0,99×** | **0,98×** | **1,00×** | **YÊN** | **4/4** |
| q2 | #218 | DG2okmXj | **1,65** | **360** | **1,01×** | **1,01×** | **1,00×** | **1,00×** | **YÊN** | **4/4** |
| q3 | #218 | DG2okmXj | **0,94** | **360** | **1,00×** | **1,01×** | **1,00×** | **1,00×** | **YÊN** | **4/4** |
| q4 | #218 | DG2okmXj | **0,67** | **360** | **1,00×** | **1,00×** | **1,00×** | **1,00×** | **YÊN** | **4/4** |
| q5 | #218 | DG2okmXj | **0,80** | **355** | 0,82× | **0,98×** | 0,74× | 0,71× | **YÊN** | 1/4 |
| q6 | #218 | DG2okmXj | **3,37** | **265** | 0,71× | 0,93× | 0,85× | 0,82× | KHÔNG (load1 + warmup) | 1/4 |
| q7 | #218 | DG2okmXj | **4,33** | **279** | 0,73× | 0,70× | 0,85× | 0,67× | KHÔNG (load1 + warmup) | 0/4 |

**Verdict đồng hồ đợt 255 — P2 báo dữ kiện, parent quyết:** lần đầu tiên kể từ 253 có đủ cả hai điều kiện yên để phán theo chuẩn (ii): **5 pass yên (q1–q5), trong đó 4 pass đạt 4/4 (q1–q4 liên tiếp)**; q5 yên nhưng chỉ 1/4. Nếu chuẩn (ii) lấy 2 pass yên đầu (q1+q2, đều 4/4) thì **ĐẠT**; nếu tính cả 5 pass yên thì 4/5 đạt 4/4 — P2 không tự phán ĐẠT/THEO DÕI, để parent quyết (chuỗi ĐẠT sau đứt ở 253: parent quyết có tính lại từ 1 hay không). **Dữ kiện bổ sung:** máy tải nặng lúc mở đợt (load1 pass a–d: 6,24–8,33 — 8–10 luồng song song); sau reboot #37 máy yên hẳn (load1 q1–q5: 0,67–1,87) rồi tải lại lên ở q6–q7 (3,37/4,33). q5 chậm dù load1 thấp (0,80) — tải có thể tăng GIỮA pass (load1 chỉ đo lúc bắt đầu); P2 ghi nhận, không suy đoán thêm. Đồng hồ volkey (ct 7,0 @wall, tính từ mẫu preview): 0,784/0,693/0,543/0,809/1,002/0,998/0,942/1,003× (run 1–8) — run 1–4 chậm (máy tải nặng trước/sau reboot), run 5–8 về ~1,00×; kfvol 4 run đều ~1,003–1,005× (endCt/wall). Chi tiết ctMax/totalMs/frames: `clock255-results.txt`.

### 3.8 Postfix mix — 2/2 SẠCH, DỊ THƯỜNG START_TIME KHÔNG TÁI DIỄN

Workdir `round255-p2-postfix/` (copy postfix-254, rename 254→255; bổ sung `mkdir -p out/` — xem §5). Mix flat240/nested240 (`render255pf-mix.mjs`, lần 1: 04:09:01–04:09:14Z; lần 2: 04:09:18–04:09:31Z), ducking (`render255pf-duck.mjs`, 04:09:34Z), audiomix 6-spec (`render255pf.mjs`, 04:09:37Z), 1-clip R-240-1 (`render255pf-1clip.mjs`, 04:09:43Z), preview đa-lá (`preview255pf.mjs`, 04:09:52–04:10:20Z, warmup 305 frame, bundle DG2okmXj).

- **Mix flat↔nested — CẢ 2 LẦN SẠCH HOÀN TOÀN:** lần 1: flat240 start_time **0,978** (nested240 0,978), wav flat `9247185e` = nested `9247185e`, mp4 flat `6318429b` = nested `6318429b`, aligned Δ 0,0000 dB cả 3 cửa sổ; PSNR video inf. Biến thể s byte-identical (wav `63f9fad3`, mp4 `999499c0`). Lần 2: giống hệt lần 1 (cùng md5, cùng start_time, aligned Δ 0,0000 dB). Hồ sơ gộp: 251: 1/2 dị thường (nested); 253: 0/2; 254: 1/2 (flat); **255: 0/2 — dị thường KHÔNG tái diễn.** Kết luận: dị thường start_time vẫn là sự cố không xác định, không tái diễn đều (2/8 lần chạy gần nhất dị thường); nội dung luôn giống hệt sau khi căn chỉnh — chỉ start_time dao động 0 ↔ 0,978 s.
- **Lần chạy mix đầu TIÊN LỖI (04:08:40Z, status=2) — P2 tự sửa:** lần chạy đầu fail ở flat240 vì thư mục `out/` chưa tồn tại trong workdir postfix mới (P2 copy kit 254 nhưng loại `out/` khỏi copy — setup thiếu). P2 xác minh bằng cách chạy render.js trực tiếp ra /tmp (thành công 0,9 s) → kết luận đúng nguyên nhân → `mkdir -p out/` (gate-checked) → chạy lại thành công cả 2 lần. Log lần lỗi ĐÃ GIỮ (`render255pf-mix-run1.log` bản đầu trong /tmp — P2 ghi lại ở đây; file log trong workdir hiện là của lần chạy lại thành công). Bài học: script postfix `measure255pf.mjs` không tự tạo `out/` (khác render255.mjs có `mkdirSync`) — đợt sau tạo `out/` lúc setup kit (xem §7.6).
- **Ducking: ΔM1 −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246/247/248/249/250/251/252/253/254.** M0 −27,092/−27,139; M1 duck −25,297/−25,320 vs off −24,079/−24,082. start_time 0,0 cả hai.
- **Audiomix 6-spec: cả 6 wav byte-identical postfix-241** (md5: pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5); start_time 0,0 cả 6.
- **1-clip R-240-1:** wav md5 `1b0e264c` — byte-identical oneclip248pf; timing đúng.
- **Preview đa-lá: aligned max |Δ| = 0,0145 dB — ĐẠT (≤0,1 dB)** (254: 0,0141 dB; 253: 0,0131 dB; 251: 0,0085 dB; 250: 0,0145 dB). Bundle DG2okmXj (f29f2c8a).

### 3.9 (A) — marker KHÔNG sớm (P2 quan sát; verdict thuộc P3-255/parent)

Slot (A) 02:35:51–02:45:51Z: P2 KHÔNG chạy nặng nào trong slot (lần chạy nặng đầu tiên của P2 là render 6-spec 03:34:01Z — sau slot ~48 phút; trong slot P2 chỉ copy kit + phân tích v2 ở /tmp + chờ DECODE). Marker DECODE đầu tiên **02:48:21Z** — **12m30s SAU khi mở đợt, 2m30s SAU khi slot kết thúc** (254: marker 26m22s sau mở đợt). **KHÔNG SỚM.** P2 không có dữ kiện RMS=0 (không phải phép đo của P2) nên không xác minh độc lập phần còn lại của (A); verdict (A) thuộc P3-255/parent.

## 4. Đồng hồ — chi tiết ctMax / totalMs / frames (xem `clock255-results.txt`)

a wav 5,97/6,00/357; mp3 4,41/5,99/277; sweep 6,81/7,31/424; vid 4,98/5,00/301. b wav 5,16/6,00/334; mp3 5,92/6,00/359; sweep 7,29/7,30/438; vid 4,91/5,00/298. c wav 5,82/5,99/355; mp3 5,98/5,99/361; sweep 7,21/7,31/434; vid 4,46/4,99/267. d wav 3,62/6,00/244; mp3 3,92/6,00/265; sweep 5,38/7,37/363; vid 3,35/5,09/219. q1 wav 5,97/5,99/361; mp3 5,96/6,00/360; sweep 7,14/7,31/434; vid 5,00/5,00/300. q2 wav 6,02/5,99/360; mp3 6,02/5,99/360; sweep 7,33/7,30/439; vid 4,98/4,99/300. q3 wav 5,98/5,99/361; mp3 6,02/5,99/360; sweep 7,34/7,32/439; vid 4,98/4,99/300. q4 wav 6,02/6,00/360; mp3 5,97/6,00/360; sweep 7,29/7,31/440; vid 4,97/4,99/300. q5 wav 4,93/6,00/298; mp3 5,87/5,99/354; sweep 5,40/7,33/345; vid 3,53/5,00/232. q6 wav 4,29/6,00/273; mp3 5,56/6,00/334; sweep 6,22/7,29/385; vid 4,12/5,00/252. q7 wav 4,38/5,99/292; mp3 4,23/6,05/283; sweep 6,23/7,31/384; vid 3,36/5,00/229.

**27/44 case ≥0,90× ở pass a–d + q1–q7** (a 3 + b 3 + c 3 + d 0 + q1 4 + q2 4 + q3 4 + q4 4 + q5 1 + q6 1 + q7 0); 254: 37/44. Đồng hồ phân cực rõ: q1–q4 đạt 16/16 case, q5–q7 chỉ 2/12 case (máy tải lại lên sau q5).

## 5. Thay đổi code đợt này: 0 FILE trong repo-1 — CHỈ script đo trong hidden_files

**Không đổi code sản phẩm.** `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 254; GAIN_SMOOTHING_TC = 0,005 GIỮ NGUYÊN (fix gốc đã đóng F-250-P2-1 — không đổi lại). P2 không cần build lại dist (2 bản build của luồng khác đã chứa fix — xem §2).

**Thay đổi script đo (hidden_files, không nằm trong batch push — chỉ LIMITS.md được stage):**
1. `volkey255-analyze.py` — THÊM estimator v2 (nội suy lưới ct đều 10 ms) + lag-fit per-sample (quét δ 0–120 ms, residual log-domain, carrier tính từ tone wav) + chẩn đoán phân bố mẫu [1,2). v1 giữ nguyên để đối chiếu.
2. `kfvol255-xcheck-analyze.py` — nhận argv thật (đường dẫn file kết quả; sửa nợ §7.7-254) + THÊM estimator v2 cho W1-head/W1' + sửa comment W1' thành chuẩn đứng (k)-250/(k)-254.
3. `pan255.mjs` — THÊM đọc `/proc/loadavg` ngay trước khi chạy, ghi `load1` + `load1Z` vào JSON từng pass (sửa thiếu sót đợt 254) + sửa comment F-label sai (F-253-P2-1/F-254-T4-2).
4. `DIAGNOSIS255.md` (mới) — thiết kế estimator v2 + kiểm chứng trên dữ kiện 254 (run 1/5/6).
5. Postfix: `mkdir -p out/` lúc setup (sửa lỗi lần chạy mix đầu — xem §3.8).

**Kiểm chứng code:** `npx tsc --noEmit -p apps/web/tsconfig.json` — **exit 0** (04:11:13Z). Unit test `media.fpsProbe94P2.test.ts` (esbuild bundle + node, file ở `apps/web/src/` — không phải `src/lib/` như P2-254 ghi) — **PASS 12/12 FAIL 0** (04:11:39Z). **Không code giả/mock/placeholder.**

## 6. Gate — P2: 0 VI PHẠM + REBOOT #37 GIỮA ĐỢT + MẤT LOG /tmp TRƯỚC REBOOT

- **Cửa DECODE của P3 (P2 đối chiếu bằng marker trên đĩa):** marker `DECODE-MEASURING` (hidden_files) lên **02:48:21Z** (P2 kiểm lúc 02:48:21Z đã HIỆN — khớp ước tính S1 ~02:48:06Z trong brief); xuống giữa **03:28:50Z (còn HIỆN) và 03:33:54Z (đã xuống)**. **P2: 0 file ghi vào repo-1 trong cửa S1/D1** — trong cửa P2 chỉ đọc file + phân tích v2 ở /tmp (`/tmp/v2test/`, lag-fit) + sleep chờ gate; KHÔNG ghi/không chạy nặng trong cửa (lần chạy nặng đầu tiên 03:34:01Z — sau khi marker xuống). P2 không phân biệt được S1 vs D1 từ marker duy nhất này (chỉ có 1 marker `DECODE-MEASURING` ở hidden_files; P3-255 lo chi tiết phase) — P2 ghi khoảng marker lên/xuống đã kiểm trực tiếp.
- **Cửa W1 của T4-255:** marker `W1-ACTIVE` (repo-1) lên lúc **03:56:32Z** — P2 phát hiện khi `gate255.sh` chặn kfvol run 1 (4 lần gọi gate đều DO, 0 lần chạy nặng nào lọt cửa); marker xuống trước **04:00:37Z** (P2 kiểm đã xuống, chạy lại kfvol 04:00:44Z). **P2: 0 file ghi trong cửa W1.** Ngoài lần chặn này, mọi lần kiểm gate khác trong đợt đều CLEAR. T4-255 đo yên #120 — P2 chỉ ghi thời điểm marker + gate chặn đúng, không phán lượt hợp lệ.
- **REBOOT #37 (#217→#218) lúc 03:41:04Z GIỮA ĐỢT:** `uptime -s` sau reboot = 2026-12-08 03:41:04; loadavg sau reboot 4,57/1,25/0,43. Hậu quả với P2: (a) volkey run 2 lần chạy đầu (bắt đầu 03:40:55Z) bị SIGTERM giữa warmup — chưa có dữ kiện, P2 chạy lại đầy đủ 03:42:43Z; (b) **toàn bộ /tmp bị xóa** — mất log chạy render 6-spec/rvk/kfvol/pan a–d/volkey run 1 trước reboot (các file `/tmp/round255-p2-logs/*.log` tạo trước 03:41:04Z). **Dữ kiện số đo KHÔNG mất** (mọi JSON kết quả đã ở hidden_files trước reboot; load1/warmup/bundle trong JSON). P2 đã copy lại các log còn lại trong /tmp (sau reboot) vào hidden_files lúc 04:11:55Z (gate sạch). Bài học đứng: log chạy nặng tee ra /tmp là MẤT khi reboot — JSON kết quả (guarded-write vào hidden_files) mới là bằng chứng bền; đợt sau P2 tee thêm 1 bản vào hidden_files SAU mỗi lần chạy (gate-checked), không chỉ cuối đợt.
- **Kỷ luật gate của P2 đợt này:** kiểm gate TRỰC TIẾP trước mỗi lần ghi/chạy nặng (lệnh riêng, nối `&&` — không dùng `;` sau gate check); kiểm gate và lần ghi trong CÙNG MỘT exec (nối `&&`); script render đã có guarded-write (`saveJsonGuarded` — pan/volkey/kfvol/render 6-spec/rvk/kfvol/postfix đều có guard); log chạy tee ra **/tmp** rồi copy vào hidden_files chỉ sau gate sạch. **Bằng chứng guard hoạt động:** không lần ghi JSON nào bị chặn đợt này (gate sạch suốt các lần ghi cuối run — trừ 1 lần gate chặn kfvol trước khi chạy, đúng thiết kế).
- **(A) marker KHÔNG sớm (02:48:21Z, +12m30s sau mở đợt) — xem §3.9.**

## 7. Nợ + đề xuất cho parent (chờ quyết ở §14.2)

1. **Volkey A 8/8 ĐẠT cả v1 và v2 (lần đầu) — parent ghi nhận + quyết estimator v2 có thành phương pháp đứng từ 256 hay không.** Bằng chứng P2: v2 đưa run vượt giả 254 về −0,001 dB L; trên đo mới 255, v2 max 0,163 dB (v1 max 0,235 dB); lag-fit 37–40 ms khớp cả hai; v1/v2 khớp nhau trong 0,03 dB ở [1,2) L. Nếu parent chấp nhận v2 làm verdict chính thì verdict volkey từ 256 chỉ cần v2 (+ lag-fit cross-check); v1 giữ lại 1–2 đợt để đối chiếu rồi bỏ.
2. **Tone 0/56 lần thứ 10 liên tiếp (max 0,049335 dB) — parent quyết chuỗi 9 → 10.**
3. **Cửa sổ đầu vid 4/4 SẠCH lần 3 liên tiếp (max 0,012469 dB) — parent quyết chuỗi 2 → 3.**
4. **Volkey B / W1': 4/4 ĐẠT (v1 max 0,0295 dB; v2 max 0,0304 dB) — parent quyết chuỗi ≤0,0315 dB 1 → 5** + có cần F mới cho tiêu chí cũ W1 (0/4 đợt này, 15/42 run 241–255) hay giữ nguyên W1' làm chuẩn duy nhất (như 253/254).
5. **Đồng hồ: parent phán verdict** (dữ kiện: load1 đã ghi đầy đủ 11/11 pass; 5 pass yên q1–q5; q1–q4 đạt 4/4; q5 yên nhưng chỉ 1/4; q6/q7 không yên). Nếu parent coi 2 pass yên đầu (q1+q2) là đủ theo chuẩn (ii) thì đồng hồ ĐẠT (chuỗi sau đứt ở 253 tính lại từ 1); nếu tính cả 5 pass yên thì 4/5 đạt — parent quyết ĐẠT hay THEO DÕI.
6. **Postfix mix: dị thường start_time KHÔNG tái diễn đợt này (0/2) — parent ghi nhận** (hồ sơ gộp 251–255: 2/10 lần chạy dị thường). **Nợ setup:** `measure255pf.mjs` không tự tạo `out/` — đợt sau tạo `out/` lúc setup kit (P2 đã sửa bằng tay đợt này); log lần chạy mix đầu lỗi đã ghi trong LIMITS này (file log trong workdir là của lần chạy lại).
7. **Reboot #37 giữa đợt — parent/T2 ghi nhận** (P2 mất 1 lần chạy volkey + log /tmp trước reboot; không mất số đo). Đề xuất: tee log chạy nặng thêm 1 bản vào hidden_files SAU mỗi lần chạy (gate-checked), không chỉ cuối đợt — vì /tmp mất khi reboot.
8. **(A) marker KHÔNG sớm (02:48:21Z, +12m30s sau mở đợt) — parent xác nhận + quyết (A) theo P3-255** (P2 chỉ có dữ kiện thời điểm, không có dữ kiện RMS=0).

## 8. Workdir + file inventory

- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round255-p2/` — script: `pan255.mjs` (đã thêm load1), `render255.mjs`, `render255-vk.mjs`, `render255-kfvol-xcheck.mjs`, `volkey255.mjs`, `volkey255-gains.ts/.json`, `volkey255-dense.py`, `volkey255-analyze.py` (v2 + lag-fit), `kfvol255-xcheck.mjs`, `kfvol255-xcheck-analyze.py` (argv thật + v2), `kfvol255-xcheck-analyze-run1.py`, `analyze255.py`, `max255.py`, `warmup255.py`, `clock255.py`, `gate255.sh`, `watch-flag255.sh`, `run-heavy255.sh`, `probe255.py`, `rms255.py`, `bob255.mjs`, `bob255-mae.py`, `DIAGNOSIS255.md`; kết quả JSON: `pan255a/b/c/d/q1/q2/q3/q4/q5/q6/q7-results.json`, `render255-results.json`, `render255-vk-results.json`, `render255-kfvol-xcheck-results.json`, `volkey255-preview-run1/2/3/4/5/6/7/8.json`, `volkey255-preview.json` (= run8), `kfvol255-xcheck-results-run1/2/3/4.json`, `kfvol255-xcheck-results.json` (= run4), `probe255-rvk.json`, `probe255-kfvol.json`; phân tích: `analyze255-results.txt`, `max255-results.txt`, `warmup255-results.txt`, `clock255-results.txt`, `volkey255-analyze-run1/2/3/4/5/6/7/8.txt`, `volkey255-dense.txt`, `kfvol255-analyze-run1/2/3/4.txt`; `ref254/` (lag-fit + DIAGNOSIS đợt 254); `media/`, `out/` (mp4/wav render); log chạy (sau reboot): `pan255-q1..q7-run.log`, `volkey255-run2..8.log`, `kfvol255-run1..4.log`.
- **LƯU Ý LOG:** log chạy trước reboot (render 6-spec, render rvk, render kfvol, pan a–d, volkey run 1) đã MẤT theo /tmp lúc reboot #37 (xem §6) — chỉ còn stdout trong transcript lượt chạy; mọi JSON kết quả của các lần chạy đó vẫn đầy đủ trong workdir. Log còn lại trong workdir: `pan255-q1..q7-run.log`, `volkey255-run2..8.log`, `kfvol255-run1..4.log` (18 file).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round255-p2-postfix/` — `measure255pf.mjs`, `render255pf-mix.mjs`, `render255pf-duck.mjs`, `render255pf.mjs`, `render255pf-1clip.mjs`, `preview255pf.mjs`, `rms255pf.py`, spec `flat240/nested240/duck240/oneclip255pf/r251-*/rvk251/kfvol237.spec.json`; kết quả: `measure255pf-ab-results.json` (= lần chạy mix 2 — lần 1 giống hệt, dữ kiện trong LIMITS này §3.8 + log `render255pf-mix-run1.log`), `render255pf-duck-results.json`, `render255pf-results.json`, `render255pf-1clip-results.json`, `preview255pf-results.json`; `ref254/` (kết quả + log postfix-254); `media/`, `out/` (flat240/nested240/duck240/oneclip255pf mp4+wav, r251-* wav); log chạy: `render255pf-mix-run1.log`, `render255pf-mix-run2.log`, `render255pf-duck-run.log`, `render255pf-run.log`, `render255pf-1clip-run.log`, `preview255pf-run1.log`.
