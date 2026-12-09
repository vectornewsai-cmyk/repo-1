# PHASE9_ROUND254_P2_LIMITS.md — P2-254: Audio Mixer — SỬA GỐC trễ gain F-250-P2-1 (τ 30→5 ms) + tone/volkey/đồng hồ + postfix

**Đợt:** 254 = đợt thứ 62 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 sửa gốc trễ gain preview (quyết (b)/(k)-253) + đo lại tone/volkey/đồng hồ media + cửa sổ đầu vid + postfix mix. Mở lượt cron 06:35:51 +07 08/12/2026 (23:35:51Z 07/12) trên boot #216; **REBOOT #35 (#215→#216) lúc 23:34:44Z, 67 s TRƯỚC khi đợt mở** (không reboot giữa đợt). Hạn nộp sớm ~01:35:51Z, hạn cứng 02:35:51Z 08/12/2026 (09:35:51 +07).

**CẢNH BÁO NGUỒN GỐC:** P2 trích các quyết ADOPTED dưới đây CHỈ từ §14.2-253 bản parent thật (agg `2668cb51`, (q) parent-253 = 41) trong brief mở đợt — không trích khẳng định "parent" nào ngoài §14.2 này. P2 KHÔNG viết aggregate-253/254, KHÔNG viết §14.2-253/254, KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent.

**Quyết ADOPTED parent-253 (agg `2668cb51`):** r253 = 13/36/36/34; 204–253 = 622/2.862/2.692/2.648; tone 0/56 ĐẠT (max 0,048702 dB), **chuỗi 7 → 8**; VID 0/28 ĐẠT (max 0,073774 dB); **cửa sổ đầu vid 4/4 SẠCH** (max 0,031995 dB, lần đầu kể từ 249; chuỗi 0 → 1); **VOLKEY A 7/8** (run 5 VƯỢT 0,398 dB — trễ hằng số ~108 ms theo độ dốc 3,70 dB/s; **F-250-P2-1 TÁI DIỄN, GIỮ MỞ**); **W1' [0,4,0,8) 4/4 ĐẠT** (max 0,0263 dB; 22 run liên tiếp ≤0,0315 dB); **đồng hồ KHÔNG ĐẠT (0 pass yên — chuỗi ĐẠT 3 → ĐỨT)**; **(A) KHÔNG ĐẠT** (chuỗi 2 → 0); **O8 FULL PASS — chuỗi 4 → 5**; **F-253-P2-1: P2 append log trong S1 (1 F)**; POSTFIX MIX 2/2 SẠCH; **DECODE 91 → 92**; (m) FINAL #214 = 1 (n → 109/126); ENOSPC #213 = UNDETERMINED (chuỗi 115 → 116); Replay #214 = FULL (chuỗi 2 → 3); POSTBOOT #214 = PASS; Marker 142 → 143; OUTAGE KHÔNG MỚI (tổng GIỮ 22); GAP §180 trích đúng bản thật.

## 0. Verdict: FIX TRỄ GAIN CÓ HIỆU QUẢ (TRỄ 62 → ~37,5 ms, FIT 8/8 RUN) — VOLKEY A 7/8 (RUN 5 VƯỢT 0,318 dB — NHIỄU PHA CỦA METRIC, ĐÃ CHỨNG MINH BẰNG FIT — KHÔNG PHẢI HỒI QUY SẢN PHẨM) — TONE 0/56 ĐẠT — VID 0/28 ĐẠT — CỬA SỔ ĐẦU VID 4/4 SẠCH LẦN 2 LIÊN TIẾP — W1' 4/4 ĐẠT (MAX 0,0317 dB; CHUỖI ≤0,0315 ĐỨT Ở RUN 3 — HƠN 0,0002 dB) — ĐỒNG HỒ: WARMUP TẤT CẢ ≥300, q4–q7 4/4, NHƯNG LOAD1 KHÔNG GHI ĐƯỢC (THIẾU SÓT P2) NÊN CHƯA ĐỦ ĐIỀU KIỆN PHÁN THEO CHUẨN (ii) — POSTFIX MIX: DỊ THƯỜNG START_TIME TÁI DIỄN 1/2 LẦN (LẦN NÀY Ở PHÍA FLAT — GIẢ THUYẾT RACE RIÊNG NESTED BỊ YẾU ĐI) — P2 CÓ 1 VI PHẠM GATE W1 TỰ BÁO (§6, CHỜ PARENT PHÁN)

- **TRỄ GAIN (việc chính): 62 → ~37,5 ms.** Fit per-sample (L vs đường gain lý tưởng, §3.4): 8/8 run đợt 254 cho trễ 36–39 ms (residual 0,016–0,047 dB), so với 61–66 ms ở 253. Đúng bằng lượng τ giảm (30 → 5 ms = −25 ms). Phần còn lại ~37,5 ms = τ 5 + nửa cửa sổ analyser 21,3 + nửa khoảng rAF ~10 (xem §3.4).
- **VOLKEY A: 7/8 ĐẠT** — max run 1/2/3/4/6/7/8: 0,116 / 0,119 / 0,138 / 0,137 / 0,202 / 0,109 / 0,136 dB; **run 5 VƯỢT 0,318 dB** ([1,2) L +0,318). Run 5 KHÔNG phải hồi quy: fit trễ run 5 = 38 ms (như các run đạt) — lệch do **nhiễu pha lấy mẫu rAF** (17 mẫu ở [1,0,1,2) vs 12 mẫu thường lệ; mean_ct 1,453 vs ~1,49 — xem §3.4). **F-250-P2-1: P2 báo fix đã sửa đúng gốc, nhưng metric đứng vẫn cho 7/8 — parent phán có đủ điều kiện ĐÓNG hay GIỮ MỞ.**
- **TONE: 0/56 ĐẠT — max 0,047098 dB** (pass b, mp3 −0,5 R), ngưỡng 0,055 dB. Chuỗi 0/56: 8 → 9 (parent quyết).
- **VID: 0/28 ĐẠT — max 0,044791 dB** (pass d, +1,0 R), giới hạn 0,12 dB.
- **Cửa sổ đầu vid 4/4 SẠCH:** a −0,012561 / b −0,012201 / c −0,012846 / d −0,019696 dB (max 0,019696 dB < ngưỡng chuỗi 0,05 dB) — **lần thứ 2 liên tiếp 4/4** (253: 4/4, max 0,032 dB). Chuỗi vào đợt là 1 — **parent quyết chuỗi sau 4/4 này**.
- **VOLKEY B: W1 cũ 2/4** (run 2: 0,0662; run 3: 0,0876 dB — toàn bộ ở đầu [0,2,0,4)); **W1' [0,4,0,8) 4/4 ĐẠT — max 0,0317 dB**. Chuỗi 22 run liên tiếp ≤0,0315 dB **ĐỨT ở run 3 (0,0317 — hơn đúng 0,0002 dB)**; run 4: 0,0298 (chuỗi mới 1).
- **ĐỒNG HỒ: chưa đủ điều kiện phán theo chuẩn (ii).** Warmup q1–q7: 361/340/308/348/361/361/361 — **tất cả ≥300** (tốt hơn hẳn 253: q4–q6 chỉ 201–257). Tốc độ: q1–q3 2/4; **q4–q7 4/4**. Nhưng **load1 KHÔNG được ghi** (script pan254 không ghi load1; P2 không đo kèm trước mỗi pass — thiếu sót của P2, xem §3.7) nên không certify pass nào là "yên" theo chuẩn (ii) — **parent phán verdict**. Dữ kiện nghiêng về ĐẠT nếu load1 ≤3,0 ở q4–q7.
- **POSTFIX MIX: dị thường start_time TÁI DIỄN 1/2 lần.** Mix run 1: flat240 start_time 0 (nested 0,978) — **lần này ở phía FLAT** (251: phía nested) — nội dung giống hệt sau khi căn chỉnh (aligned Δ max 0,0121 dB); mix run 2: sạch hoàn toàn (0,0000 dB). Ducking ΔM1 −1,2185/−1,2381 identical; audiomix 6-spec byte-identical; 1-clip `1b0e264c` identical; preview đa-lá aligned max 0,0141 dB ĐẠT.
- **Gate P2: 1 VI PHẠM W1 TỰ BÁO (§6)** — P2 ghi ~55 file setup kit lúc 00:37:18Z trong cửa W1 (mở 00:36:02Z) do dùng `;` thay vì `&&` sau khi gate báo DO. **DECODE: 0 file** trong cửa S1/D1 (00:02:13–00:31:18Z). Không reboot giữa đợt.
- **Code đợt này: 1 file đổi — `apps/web/src/lib/audioEngine.ts`** (`GAIN_SMOOTHING_TC` 0,03 → 0,005 + comment giải thích). tsc exit 0 (2 lần); vite build 7,84 s → bundle mới `index-bAWNHwSm.js` (md5 `994aa8f5`, 1.811.499 B); unit test `media.fpsProbe94P2.test.ts` PASS 12/12 FAIL 0.

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **Trễ gain keyframe — SỬA ĐƯỢC GỐC (phần sản phẩm).** Sau 5 đợt (249–253) đo trễ hằng số ~62 ms mà không sửa, đợt này P2 xác định đúng 3 thành phần (τ smoothing 30 ms + nửa cửa sổ analyser 21,3 ms + nửa khoảng rAF ~10 ms) và sửa thành phần sản phẩm: τ 0,03 → 0,005. Kết quả đo thật: trễ fit 62 → ~37,5 ms ở CẢ 8 run; [1,2) L về ≈0,00–0,03 dB ở 5/8 run (gần như khớp hoàn toàn preview↔render). Đây là lần đầu volkey A có 5 run với [1,2) L ≤0,03 dB.
2. **Volkey A 7/8 — còn 1 run vượt do nhiễu pha của metric, không phải do sản phẩm.** Run 5 (0,318 dB) có cùng trễ fit 38 ms như các run đạt; lệch chỉ do phân bố mẫu rAF trong cửa sổ [1,2) lệch sớm. Nhiễu pha ±0,22 dB này là giới hạn của estimator hiện tại (RMS mẫu rời rạc theo cửa sổ 1 s) — P2 đề xuất estimator mới cho đợt 255 (xem §7.6).
3. **Tone/vid thường lệ giữ vững và tốt hơn:** tone max 0,047098 dB (253: 0,048702); vid max 0,044791 dB (253: 0,073774 — tốt hơn 0,029 dB). Cửa sổ đầu vid sạch lần 2 liên tiếp, max chỉ 0,0197 dB.
4. **Volkey B / W1' — 4/4 ĐẠT lần thứ 4 liên tiếp** (max 0,0317 dB). Tiêu chí cũ W1 vượt 2/4 (run 2/3, toàn bộ ở đầu [0,2,0,4) — transient khởi động, cùng mẫu 253).
5. **Đồng hồ media — hồi phục về tốc độ nhưng thiếu load1 để phán.** q4–q7 đạt 4/4 cả 4 pass (253: 0 pass yên); warmup không còn tụt dưới 300. Chỉ thiếu load1 — P2 nhận thiếu sót, đợt sau đo kèm.
6. **Postfix mix — dị thường start_time tái diễn nhưng đổi phía (flat thay vì nested).** Nội dung audio/video giống hệt sau khi căn chỉnh ở cả 2 lần chạy; chỉ start_time muxing dao động 0 ↔ 0,978 s một cách không xác định. Vì lần này flat (không nested) cũng dính, nguyên nhân nhiều khả năng ở đường muxing chung (ffmpeg), không phải riêng code nested.
7. **Không reboot giữa đợt** (boot #216 suốt đợt; reboot #35 xảy ra 67 s trước khi mở).

## 2. Bối cảnh + baseline (đối chiếu aggregate parent-253 §14.2 + LIMITS P2-253)

- 9 file nguồn P2 theo dõi lúc baseline 00:42Z (`audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `store.ts` 9be646e9, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `nestUtils.ts` b5d264f4 — khớp 253; `media.ts` c6c98150 — khớp 253). **Sau fix: chỉ `audioEngine.ts` đổi → md5 `4cc961dd`** (xem §5).
- **Dist đổi 3 lần trong đợt (do 3 luồng build khác nhau — P2 ghi `bundleName`/`bundleMd5` từng run nên mọi bảng đều đối chiếu đúng bundle):** baseline lúc 23:46Z: `index-BL5LVUiR.js` (md5 `c3b63104`, 1.808.590 B); lúc 00:42Z (trước khi P2 sửa): `index-D4T4KpUj.js` (md5 `c8869af5` — do luồng khác build); **00:43:25Z P2 build sau fix → `index-bAWNHwSm.js` (md5 `994aa8f5`, 1.811.499 B)**; ~00:58:10Z luồng khác build lại → `index-Bkyj5m4Z.js` (md5 `ff10814a`); 01:10:05Z luồng khác build lại → `index-BBUzZeik.js` (md5 `5132eeda`). **Cả 3 bundle sau fix đều chứa fix:** volkey run 1–5 trên bAWNHwSm + run 6–8/kfvol/q1–q3 trên Bkyj5m4Z đều fit trễ 36–39 ms (code chưa fix cho ~62 ms); grep bundle BBUzZeik thấy `setTargetAtTime(0,a,.005)` + `setTargetAtTime(0,i,.005)` (xem §3.4/§5).
- Phân bổ bundle theo phép đo: render 6-spec/rvk/kfvol + pan a–d trên bAWNHwSm; volkey run 1–5 trên bAWNHwSm, run 6–8 trên Bkyj5m4Z; kfvol 4 run + q1–q3 trên Bkyj5m4Z; q4–q7 + postfix preview trên BBUzZeik. KHÔNG phép đo phán xét nào chạy trên 2 bundle khác nhau trong cùng một bảng so sánh (volkey A: 5 run trên bAWNHwSm + 3 run trên Bkyj5m4Z — 2 bundle đều chứa fix, fit trễ 36–39 ms cả hai; P2 ghi rõ để parent đối chiếu).
- Media khớp 253 (md5): `volkey254-gains.json` byte-identical 253 (`54ae96fb…` — cùng keyframes, cùng 801 điểm); `tone-stereo-8s.wav` + `vid-audio-8s.mp4` + `tone-stereo-8s.mp3` byte-identical 253 (copy từ media 253).
- **Boot:** mở đợt trên #216 (btime 1796686484 = 23:34:44Z, boot_id `0253524d-e2a3-45bd-ae99-398d9197a91c` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + driver log P3-254 lúc 00:02:13Z ghi cùng boot_id). **Không reboot giữa đợt.** (m) #215: boot chết 23:34:44Z (trước đợt 67 s) — T2-254 phán FINAL #215. POSTBOOT #216: T5/T56 lo — P2 chỉ ghi nhận boot mới đã lên trước đợt và mọi phép đo chạy trên #216.
- **Cửa DECODE đợt 254 mở MUỘN hơn ước tính trong brief** (brief ước S1 ~23:48:06Z theo mẫu 253; thực tế marker lên 00:02:13Z — xem §6).

## 3. Đo lường

### 3.1 Render 6-spec (đối chiếu byte-identical)

`render254.mjs` chạy 00:43:42–00:43:51Z (boot #216, bundle bAWNHwSm). ffprobe: start_time = 0,0 cho cả 6 mp4. Cả 6 mp4 **md5 byte-identical 253** (pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55 — khớp từng file). `render.js` fac778ec không đổi, không có drift.

### 3.2 Tone — 0/56 ĐẠT (max 0,047098 dB)

Pan a/b/d/c — `pan254.mjs`, warm-up chuẩn, UI 5/5 cả 4 pass (trackPan50=0,5, quay lại 0). Sweep: 0 dropout THỰC cả 4 pass. Loop-wrap 0 cả 4 pass × 4 case. Input giống 253: wav/mp3 L/R 0,0442 (−27,09 dBFS); vid L 0,0441/R 0,0442.

| pass | thời gian (Z) | boot | bundle | warmup | tone max ngoài cửa sổ đầu | vid max ngoài cửa sổ đầu |
|---|---|---|---|---|---|---|
| a | 00:44:18–00:45:03 | #216 | bAWNHwSm | 359 | 0,046 dB | 0,031 dB |
| b | 00:45:07–00:45:51 | #216 | bAWNHwSm | 359 | 0,047 dB | 0,031 dB |
| d | 00:45:55–00:46:40 | #216 | bAWNHwSm | 361 | 0,045 dB | 0,045 dB |
| c | 00:46:43–00:47:29 | #216 | bAWNHwSm | 320 | 0,045 dB | 0,033 dB |

**TONE: max CHÍNH XÁC 0,047098 dB — 0/56 ô vượt 0,055 dB** (top 5: b mp3 −0,5 R +0,047098; a mp3 −0,5 L +0,045882; c wav −0,5 R +0,045415; d mp3 −0,5 L +0,044840 — toàn bộ top đều là pan −0,5, như 248–253). **VID: max 0,044791 dB — 0/28 ô vượt 0,12 dB** (top: d +1,0 R +0,044791; d +0,0 R +0,044791; c −0,5 R +0,033272). Chi tiết đầy đủ: `analyze254-results.txt` + `max254-results.txt`.

Đối chiếu 253: tone max 0,048702 dB → 254: 0,047098 dB (tốt hơn 0,0016 dB); vid max 253: 0,073774 dB → 254: 0,044791 dB (tốt hơn 0,0290 dB). Chuỗi 0/56: 8 → 9 (parent-253 đã chấp nhận 7 → 8).

### 3.3 Cửa sổ đầu (warm-up chuẩn) — 4/4 SẠCH LẦN 2 LIÊN TIẾP

| pass | wav L | mp3 L | vid L |
|---|---|---|---|
| a | +0,017650 | +0,020714 | **−0,012561** |
| b | +0,019616 | +0,020733 | **−0,012201** |
| c | +0,017074 | +0,019345 | **−0,012846** |
| d | +0,018572 | +0,020674 | **−0,019696** |

Vid cửa sổ đầu max |Δ| = 0,019696 dB (pass d) — **4/4 sạch theo ngưỡng chuỗi 0,05 dB** (253: 4/4, max 0,031995 dB; 252: 1/4). Chuỗi vào đợt 254 là 1 (parent-253 đã chấp nhận 0 → 1); đợt này 4/4 nên **parent quyết chuỗi có lên 2 hay không**. Hồ sơ leo mức pass a (warmup254-results.txt): L leo từ câm ở ct 0,00 lên −42,17 dBFS ở ct 0,02 rồi −27,96 dBFS ở ct 0,17 — ramp nhanh và đều. Chi tiết: `warmup254-results.txt`.

### 3.4 Volkey case A — 7/8 ĐẠT (run 5 VƯỢT 0,318 dB — NHIỄU PHA, KHÔNG PHẢI HỒI QUY)

Render `rvk254` (00:43:54–00:43:56Z, bundle bAWNHwSm, boot #216): wav md5 `e332aa90` — byte-identical rvk242–253; start_time 0,0. Gains kỳ vọng từ `computeClipGain` thật → 801 điểm, byte-identical 245–253 (md5 gains.json `54ae96fb…`). Cửa sổ render các run byte-identical 253: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12.

| run | thời gian (Z) | boot | bundle | warmup | frames | wall | ctMax | firstSound | ct 7,0 @wall | clock | max ngoài [0,1) | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 00:48:01–00:49:52 | #216 | bAWNHwSm | 360 | 5.065 | 90,01 s | 7,98 | 26,9 ms | 7,13 s | 0,982× | **0,116 dB** ([2,3) R +0,116) | **ĐẠT** |
| 2 | 00:50:06–00:52:00 | #216 | bAWNHwSm | 253 | 5.019 | 90,01 s | 7,98 | 123,4 ms | 8,89 s | 0,787× | **0,119 dB** ([7,8) L −0,119) | **ĐẠT** |
| 3 | 00:52:07–00:54:02 | #216 | bAWNHwSm | 257 | 5.004 | 90,08 s | 7,98 | 175,6 ms | 8,43 s | 0,830× | **0,138 dB** ([1,2) R −0,138) | **ĐẠT** |
| 4 | 00:54:08–00:56:01 | #216 | bAWNHwSm | 335 | 4.643 | 90,03 s | 7,98 | 13,7 ms | 7,29 s | 0,960× | **0,137 dB** ([1,2) R −0,137) | **ĐẠT** |
| 5 | 00:56:11–00:58:07 | #216 | bAWNHwSm | 252 | 4.693 | 90,05 s | 7,98 | 189,5 ms | 11,34 s | 0,617× | **0,318 dB** ([1,2) L +0,318) | **VƯỢT** |
| 6 | 00:58:11–01:00:01 | #216 | Bkyj5m4Z | 358 | 5.344 | 90,04 s | 7,98 | 38,9 ms | 7,41 s | 0,945× | **0,202 dB** ([1,2) L +0,202) | **ĐẠT** |
| 7 | 01:00:36–01:02:26 | #216 | Bkyj5m4Z | 350 | 5.397 | 90,05 s | 7,98 | 53,1 ms | 7,04 s | 0,995× | **0,109 dB** ([1,2) R −0,109) | **ĐẠT** |
| 8 | 01:02:31–01:04:20 | #216 | Bkyj5m4Z | 361 | 5.389 | 90,04 s | 7,98 | 21,5 ms | 6,97 s | 1,004× | **0,136 dB** ([1,2) R −0,136) | **ĐẠT** |

Bảng Δ chi tiết 8 run (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,963/−0,969 | −0,785/−0,796 | −1,058/−1,064 | −0,749/−0,758 | −0,810/−0,822 | −0,962/−0,967 | −0,876/−0,884 | −0,950/−0,962 |
| [1,2) | +0,031/−0,107 | +0,071/−0,067 | +0,000/−0,138 | −0,001/−0,137 | **+0,318/+0,180** | +0,202/+0,064 | +0,029/−0,109 | +0,001/−0,136 |
| [2,3) | +0,109/+0,116 | −0,050/−0,039 | +0,010/+0,017 | +0,004/+0,009 | +0,016/+0,024 | +0,049/+0,056 | −0,024/−0,016 | +0,006/+0,012 |
| [3,4) | +0,010/+0,024 | +0,034/+0,044 | +0,038/+0,046 | +0,006/+0,018 | −0,014/−0,007 | +0,031/+0,041 | −0,008/+0,000 | +0,009/+0,017 |
| [4,5) | +0,023/+0,009 | +0,053/+0,040 | −0,002/−0,015 | +0,013/−0,002 | −0,007/−0,023 | +0,001/−0,013 | +0,021/+0,008 | +0,014/+0,001 |
| [5,6) | +0,004/+0,007 | +0,101/+0,104 | −0,037/−0,035 | −0,005/−0,007 | −0,080/−0,078 | −0,031/−0,030 | +0,003/+0,005 | −0,011/−0,009 |
| [6,7) | +0,012/+0,013 | +0,014/+0,017 | +0,010/+0,010 | +0,012/+0,012 | +0,015/+0,012 | +0,010/+0,010 | +0,012/+0,013 | +0,012/+0,012 |
| [7,8) | −0,107/−0,105 | −0,119/−0,116 | −0,083/−0,082 | −0,063/−0,062 | −0,084/−0,081 | −0,069/−0,067 | −0,107/−0,105 | −0,054/−0,054 |

**Kết luận case A (8 run):** 7/8 ĐẠT; [1,2) L về ≈0,00–0,03 dB ở 5 run (1/3/4/7/8) — lần đầu đa số run khớp gần như hoàn toàn; chỉ run 5 (+0,318) và run 6 (+0,202) lệch rõ. Lịch sử case A: 248: 2/4 vượt (F-248-P2-2); 249: 0/8 vượt (max 0,284 dB); 250: 1/8 vượt (run 6: 0,342 dB — F-250-P2-1); 251: 0/8 vượt (max 0,176 dB); 252: 1/8 vượt (run 1: 0,413 dB); 253: 1/8 vượt (run 5: 0,398 dB); **254: 1/8 vượt (run 5: 0,318 dB)** — số run vượt không đổi, nhưng max lệch của 7 run đạt giảm mạnh (253: 0,106–0,258 dB → 254: 0,109–0,202 dB) và [1,2) L trung vị về ~0,03 dB.

**ĐÍNH CHÍNH SỐ "108 ms" CỦA 253 + PHÂN TÍCH TRỄ BẰNG FIT PER-SAMPLE (bằng chứng gốc của fix):** P2-253 ước trễ run 5-253 là ~108 ms bằng độ dốc 3,70 dB/s — độ dốc này là SAI. Đường gain thật (801 điểm, tuyến tính theo gain 0,625 → 0,25 trên [1,2)) có độ dốc dB trung bình ~6,9 dB/s trên [1,2). Tính lại bằng tích phân RMS chính xác trên đường gain: trễ run 5-253 ≈ 58 ms (không phải 108 ms); toàn bộ 8 run 253: 0–58 ms theo phương pháp cửa sổ. P2-254 dùng phương pháp chính xác hơn — **fit per-sample**: với mỗi run, tìm δ sao cho L mẫu ≈ carrier × gain(ct − δ) trên ct ∈ [0,8, 2,5) (kênh L, residual log-domain). Kết quả trên dữ kiện 253 (tính lại trong đợt này, `/tmp/round254-p2/lag-fit2.txt` → copy vào workdir `lag-fit.txt`/`lag-fit2.txt`): **trễ 253 = 61–66 ms ở CẢ 8 run** (61/63/61/63/63/62/66/61 ms; residual 0,032–0,055 dB) — HẰNG SỐ, không thay đổi theo run. Phân rã 62 ms ≈ τ 30 ms (setTargetAtTime) + nửa cửa sổ analyser 2048/(2×48000) = 21,3 ms + nửa khoảng rAF ~10 ms — khớp trong 1–5 ms. **Trễ 254 (sau fix): 36–39 ms ở CẢ 8 run** (37/39/37/36/38/39/37/37 ms; residual 0,016–0,047 dB — xem `volkey254-summary.txt`): đúng bằng 62 − 25 ms (τ giảm). Phần còn ~37,5 ms = τ 5 + analyser 21,3 + rAF ~10.

**Run 5-254 (0,318 dB) — CHỨNG MINH LÀ NHIỄU PHA, KHÔNG PHẢI HỒI QUY:** (a) fit trễ run 5 = 38 ms — bằng các run đạt (36–39 ms), residual 0,041 dB; bundle bAWNHwSm 994aa8f5 (đã fix). (b) Phân bố mẫu trong [1,2): run 5 có 17 mẫu ở [1,0,1,2) (8+9) vs 12 mẫu thường lệ (run 1: 6+6; run 7: 6+6); mean_ct 1,453 vs ~1,49 — mẫu lệch sớm về phía gain cao; vì RMS cửa sổ trọng số g² nên vài mẫu thêm ở đầu cửa sổ đã đẩy RMS lên ~0,3 dB (dự báo bằng mẫu thật: pred@38ms khớp obs trong 0,01–0,02 dB mọi run — xem DIAGNOSIS.md). (c) Run 5 có 3 gap rAF ~69 ms trong [1,2) (audio vẫn chạy, target lỗi thời) — góp phần làm thưa mẫu. (d) Giả thuyết stall rAF gây trễ BỊ BÁC cho run 5-253 (max gap trong [1,2) chỉ 52,4 ms) và run 7-253 (gap 102,6 ms nhưng sạch nhất — khi đó đồng hồ 0,486× nên audio cũng đứng yên). **Kết luận: run 5-254 vượt do nhiễu pha lấy mẫu của metric, không phải do sản phẩm hồi quy. F-250-P2-1: parent phán (xem §7.1).**

**Đổi bundle giữa chừng (run 6–8):** dist được luồng khác build lại ~00:58:10Z (bAWNHwSm → Bkyj5m4Z) giữa run 5 và run 6. P2 xác minh run 6–8 vẫn chạy code đã fix: fit trễ 39/37/37 ms (code chưa fix cho ~62 ms); grep bundle BBUzZeik (bundle thứ 3, 01:10:05Z) thấy `.005` trong `setTargetAtTime`. P2 không suy đoán chủ sở hữu các bản build (ngoài bản build 00:43:25Z của P2).

### 3.5 Đo dày quanh biên t=1,0 s trong [1,2) — vẫn là trễ hằng số, không phải transient biên

`volkey254-dense.py` (8 run; bin 50 ms đầu cửa sổ, rồi 100/300/500 ms; `volkey254-dense.txt`): bin [1,0,1,05) KHÔNG phải lớn nhất trong bất kỳ run nào (lại bác giả thuyết transient ngay sau biên — như 249/250/251/252/253). Artefact render kênh R ở [1,2,1,5) VẪN CÓ ở cả 8 run (render R to hơn render L ~0,40 dB trong bin này — đã biết từ 249; đợt này R −0,403/−0,416 dB ở run 7/8). Δ sub-bin lớn nhất từng run đều ≤0,15 dB ngoài artefact R này.

### 3.6 Volkey case B (kfvol237) + W1' = [0,4, 0,8) — ĐO THEO QUYẾT (k)-250

Render `kfvol237` (00:43:56–00:43:57Z, bundle bAWNHwSm, boot #216): wav md5 `ded03b96` — byte-identical P1-237/242–253; start_time 0,0. Preview `kfvol254-xcheck.mjs` (4 run, tất cả trên bundle Bkyj5m4Z — bundle đã fix; warmup 361–364 frame).

| run | thời gian (Z) | boot | bundle | warmup | frames | wall | endCt | clock | W1 cũ max \|Δ\| | W1' max \|Δ\| | verdict cũ / W1' |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 01:04:53–01:05:20 | #216 | Bkyj5m4Z | 364 | 484 | 8,31 s | 7,93 | 0,954× | **0,0160 dB** | **0,0259 dB** | **ĐẠT / ĐẠT** |
| 2 | 01:05:20–01:05:50 | #216 | Bkyj5m4Z | 363 | 475 | 7,90 s | 7,90 | 1,000× | **0,0662 dB** | **0,0282 dB** | **VƯỢT / ĐẠT** |
| 3 | 01:05:50–01:06:20 | #216 | Bkyj5m4Z | 361 | 473 | 10,97 s | 7,91 | 0,721× | **0,0876 dB** | **0,0317 dB** | **VƯỢT / ĐẠT** |
| 4 | 01:06:20–01:06:51 | #216 | Bkyj5m4Z | 364 | 477 | 7,93 s | 7,94 | 1,001× | **0,0404 dB** | **0,0298 dB** | **ĐẠT / ĐẠT** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 | run 3 | run 4 |
|---|---|---|---|---|
| W1 [0,2,0,8) (cũ) | +0,0141/−0,0160 | −0,0368/−0,0662 | −0,0609/−0,0876 | −0,0123/−0,0404 |
| W1-head [0,2,0,4) | +0,0064/+0,0041 | −0,1496/−0,1447 | −0,2015/−0,1842 | −0,0757/−0,0621 |
| W1' [0,4,0,8) (quyết (k)-250) | +0,0179/−0,0259 | +0,0182/−0,0282 | +0,0171/−0,0317 | +0,0189/−0,0298 |
| W2 [1,7,2,3) | +0,0243/+0,0088 | +0,0235/+0,0087 | +0,0237/+0,0095 | +0,0239/+0,0104 |
| R1 (chẩn đoán) | +0,0433/−0,1667 | +0,1591/−0,0482 | +0,0780/−0,1196 | +0,0497/−0,1497 |

**Lưu ý phương pháp (P2 tự phát hiện + sửa trong đợt):** `kfvol254-xcheck-analyze.py` hardcode đọc `kfvol254-xcheck-results.json` (file hiện hành) và BỎ QUA argv — lần phân tích đầu P2 tưởng 4 run giống hệt nhau (đều ra số của run 4). P2 đã phân tích lại đúng: trước mỗi lần chạy analyze, copy `kfvol254-xcheck-results-runN.json` → `kfvol254-xcheck-results.json` (gate-checked); số liệu bảng trên là số đúng từng run. Bài học: script analyze hardcode tên file là bẫy — đợt sau sửa script nhận argv thật (xem §7.7).

**Phân tích run 2/3 (vượt tiêu chí cũ):** toàn bộ độ lệch nằm ở đầu [0,2,0,4) (run 3: −0,2015 dB — tệ nhất kể từ khi đo kfvol), trong khi đuôi W1' chỉ 0,0317 dB. Run 3 đồng hồ chậm nhất (0,721×, wall 10,97 s) — cùng mẫu 253 (run 2 chậm nhất → W1-head tệ nhất): transient khởi động tệ đi khi đồng hồ chậm. **W1' 4/4 ĐẠT (max 0,0317 dB, biên 0,0173 dB so với ngưỡng 0,049 dB)** — nhưng **chuỗi 22 run liên tiếp ≤0,0315 dB ĐỨT ở run 3 (0,0317 — hơn đúng 0,0002 dB)**; run 1/2: 0,0259/0,0282 (chuỗi 22 → 24), run 4: 0,0298 (chuỗi mới 1). Tiêu chí cũ W1 fail 2/4 run đợt này (và 9/34 run 241–253 + 2/4 run 254 = 11/38 run, ~29%). F-243-P2-1 ĐÃ ĐÓNG ở (k)-250 — lần vượt tiêu chí cũ này không mở lại F; parent quyết nếu cần F mới cho tiêu chí cũ (như 253).

### 3.7 Đồng hồ media — CHƯA ĐỦ ĐIỀU KIỆN PHÁN (thiếu load1 — lỗi P2)

Chuẩn (ii): yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy). ĐẠT = cả 2 pass yên đều 4/4 case ≥0,90×; 1/2 pass yên đạt → THEO DÕI.

| pass | boot | bundle | load1 trước | warmup | wav | mp3 | sweep | vid | verdict |
|---|---|---|---|---|---|---|---|---|---|
| a | #216 | bAWNHwSm | — | 359 | 1,00× | 1,00× | 0,98× | 1,00× | context — 4/4 |
| b | #216 | bAWNHwSm | — | 359 | 0,92× | 1,00× | 1,01× | 1,00× | context — 4/4 |
| c | #216 | bAWNHwSm | — | 320 | 0,87× | 0,94× | 0,94× | 0,99× | context — 3/4 |
| d | #216 | bAWNHwSm | — | 361 | 1,00× | 1,00× | 1,00× | 0,95× | context — 4/4 |
| q1 | #216 | Bkyj5m4Z | **KHÔNG GHI** | **361** | **1,00×** | **1,01×** | 0,85× | 0,61× | CHƯA PHÁN — 2/4 |
| q2 | #216 | Bkyj5m4Z | **KHÔNG GHI** | **340** | 0,84× | 0,85× | **1,00×** | **1,00×** | CHƯA PHÁN — 2/4 |
| q3 | #216 | Bkyj5m4Z | **KHÔNG GHI** | **308** | 0,93× | 0,95× | 0,85× | 0,88× | CHƯA PHÁN — 2/4 |
| q4 | #216 | BBUzZeik | **KHÔNG GHI** | **348** | **1,01×** | **1,01×** | **1,00×** | **0,99×** | CHƯA PHÁN — 4/4 |
| q5 | #216 | BBUzZeik | **KHÔNG GHI** | **361** | **1,00×** | **1,01×** | 0,97× | **1,00×** | CHƯA PHÁN — 4/4 |
| q6 | #216 | BBUzZeik | **KHÔNG GHI** | **361** | 0,99× | **1,00×** | **1,00×** | **1,00×** | CHƯA PHÁN — 4/4 |
| q7 | #216 | BBUzZeik | **KHÔNG GHI** | **361** | **1,00×** | **1,00×** | **1,00×** | **1,00×** | CHƯA PHÁN — 4/4 |

**Verdict đồng hồ đợt 254 = CHƯA ĐỦ ĐIỀU KIỆN PHÁN (P2 nhận thiếu sót):** script `pan254.mjs` KHÔNG ghi load1 vào JSON (không có code đọc `/proc/loadavg`), và P2 không đo kèm load1 trước mỗi pass q trong exec wrapper (khác 253 — P2-253 đo load1 kèm). Không có load1 nên không pass q nào đủ cả hai điều kiện yên theo chuẩn (ii) — P2 KHÔNG tự phán ĐẠT/KHÔNG ĐẠT, để parent quyết. **Dữ kiện có được:** warmup q1–q7 đều ≥300 (308–361 — tốt hơn hẳn 253: q4–q6 chỉ 201–257); tốc độ q4–q7 đạt 4/4 cả 4 pass; load1 đo lúc 01:14:28Z (sau q7) là 0,49 (thấp) — nhưng đó không phải load1 lúc chạy q. Nếu load1 ≤3,0 ở ≥2 trong q4–q7 thì đồng hồ ĐẠT theo chuẩn (ii) (chuỗi sau đứt ở 253 sẽ tính lại từ 1). Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey 0,982/0,787/0,830/0,960/0,617/0,945/0,995/1,004×; kfvol run 1 0,954× / run 2 1,000× / run 3 0,721× / run 4 1,001×. Chi tiết ctMax/totalMs/frames: `clock254-results.txt`.

### 3.8 Postfix mix — DỊ THƯỜNG START_TIME TÁI DIỄN 1/2 LẦN (LẦN NÀY Ở PHÍA FLAT)

Workdir `round254-p2-postfix/` (copy postfix-253, rename 253pf→254pf; bổ sung 15 spec JSON từ 253 — xem §8). Mix flat240/nested240 (`render254pf-mix.mjs`, lần 1: 01:15:08–01:15:36Z; lần 2: 01:15:54–01:16:25Z), ducking (`render254pf-duck.mjs`, 01:16:32Z), audiomix 6-spec (`render254pf.mjs`, 01:16:38Z), 1-clip R-240-1 (`render254pf-1clip.mjs`, 01:17:00Z), preview đa-lá (`preview254pf.mjs`, 01:17:11–01:17:38Z, warmup 326 frame, bundle BBUzZeik đã xác minh bằng mtime dist 01:10:05Z < lúc chạy).

- **Mix flat↔nested — LẦN 1 DỊ THƯỜNG (start_time), LẦN 2 SẠCH:** lần 1: flat240 start_time **0** (nested240 start_time 0,978), wav flat `5fc2ecd2` ≠ nested `9247185e`, mp4 flat `af1e35a4` ≠ nested `6318429b`; NHƯNG aligned Δ chỉ 0,0014/−0,0121 (W1), +0,0080/+0,0058 (W2), +0,0080/+0,0086 (W3) dB — nội dung giống hệt sau khi căn chỉnh start_time; PSNR video inf. Biến thể s byte-identical (wav `63f9fad3`, mp4 `999499c0`). Lần 2: giống hệt nhau hoàn toàn (wav `9247185e` cả hai, mp4 `6318429b` cả hai, start_time 0,978/0,978, aligned Δ 0,0000 dB cả 3 cửa sổ). Hồ sơ gộp: 251: lần 1 dị thường (nested start_time 0), lần 2 sạch; 253: lần 1 sạch, lần 2 sạch; **254: lần 1 dị thường (FLAT start_time 0), lần 2 sạch.** **Kết luận mới: dị thường KHÔNG gắn với nested** (lần này flat dính, nested không) — giả thuyết "race/timing trong đường render nested" BỊ YẾU ĐI; nhiều khả năng ở đường muxing chung (ffmpeg start_time / audio priming) — P2 đề xuất luồng sở hữu render điều tra theo hướng này (xem §7.5). Vẫn là sự cố không xác định, không tái diễn đều (3/6 lần chạy gần nhất dị thường: 251-lần-1, 254-lần-1; 251-lần-2, 253-lần-1, 253-lần-2, 254-lần-2 sạch).
- **Ducking: ΔM1 −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246/247/248/249/250/251/252/253.** M0 −27,092/−27,139; M1 duck −25,297/−25,320 vs off −24,079/−24,082. start_time 0,0 cả hai.
- **Audiomix 6-spec: cả 6 wav byte-identical postfix-241** (md5: pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5); start_time 0,0 cả 6.
- **1-clip R-240-1:** wav md5 `1b0e264c` — byte-identical oneclip248pf; timing đúng.
- **Preview đa-lá: aligned max |Δ| = 0,0141 dB — ĐẠT (≤0,1 dB)** (253: 0,0131 dB; 251: 0,0085 dB; 250: 0,0145 dB). Bundle BBUzZeik (5132eeda) — xác minh bằng mtime dist (01:10:05Z) trước lúc chạy (01:17:11Z), không cần chạy lại như 253 (253 chạy lại vì dist đổi giữa chừng; đợt này dist không đổi trong lúc preview chạy).

### 3.9 (A) — marker KHÔNG sớm (P2 quan sát; verdict thuộc P3-254/parent)

Slot (A) 23:35:51–23:45:51Z: P2 KHÔNG chạy nặng nào trong slot (lần chạy nặng đầu tiên của P2 là render 6-spec 00:43:42Z — sau slot ~58 phút). Marker DECODE đầu tiên của P3 **00:02:13Z** — **26m22s SAU khi mở đợt, 16m22s SAU khi slot kết thúc** (253: marker 12m15s sau mở đợt). **KHÔNG SỚM.** P2 không có dữ kiện RMS=0 (không phải phép đo của P2) nên không xác minh độc lập phần còn lại của (A); verdict (A) thuộc P3-254/parent.

## 4. Đồng hồ — chi tiết ctMax / totalMs / frames (xem `clock254-results.txt`)

a wav 6,02/6,00/360; mp3 6,02/5,99/360; sweep 7,21/7,32/436; vid 4,99/5,00/301. b wav 5,52/5,99/335; mp3 6,01/6,00/360; sweep 7,34/7,30/439; vid 4,99/5,00/301. c wav 5,18/5,99/316; mp3 5,66/6,00/337; sweep 6,90/7,32/429; vid 4,96/4,99/300. d wav 5,99/6,00/359; mp3 5,98/6,00/360; sweep 7,31/7,30/438; vid 4,77/5,00/288. q1 wav 6,02/6,00/361; mp3 6,03/6,00/360; sweep 6,18/7,30/390; vid 3,05/4,99/196. q2 wav 5,02/6,00/324; mp3 5,09/5,99/321; sweep 7,29/7,30/439; vid 5,00/5,00/300. q3 wav 5,58/6,00/341; mp3 5,70/5,99/354; sweep 6,22/7,29/395; vid 4,40/5,00/274. q4 wav 6,03/5,99/361; mp3 6,02/5,99/360; sweep 7,34/7,31/440; vid 4,95/4,99/297. q5 wav 5,99/6,00/361; mp3 6,03/6,00/360; sweep 7,07/7,30/427; vid 4,98/5,00/300. q6 wav 5,92/6,00/355; mp3 5,99/5,99/360; sweep 7,34/7,31/440; vid 4,98/4,98/300. q7 wav 6,00/5,99/360; mp3 5,99/6,00/361; sweep 7,34/7,31/440; vid 5,00/4,99/300.

**37/44 case ≥0,90× ở pass a–d + q1–q7** (a 4 + b 4 + c 3 + d 4 + q1 2 + q2 2 + q3 2 + q4 4 + q5 4 + q6 4 + q7 4); 253: 18/44. Đồng hồ hồi phục rõ rệt nửa sau đợt (q4–q7: 16/16 case ≥0,90×).

## 5. Thay đổi code đợt này: 1 FILE — `apps/web/src/lib/audioEngine.ts` (SỬA GỐC TRỄ GAIN)

**Diff (duy nhất):**

```diff
-/** Hằng số thời gian làm mượt gain (giây) — đủ nhanh để theo fade, đủ chậm để không click. */
-export const GAIN_SMOOTHING_TC = 0.03;
+/**
+ * Hằng số thời gian làm mượt gain (giây) — đợt 254 P2: 0,03 → 0,005 (F-250-P2-1).
+ * Lý do: setTargetAtTime với τ=30 ms tạo trễ hằng số ~30 ms trên ramp gain
+ * keyframe — đo thật volkey A đợt 253: trễ tổng ~62 ms (τ 30 + nửa cửa sổ
+ * analyser 21,3 + nửa khoảng rAF ~10), window Δ tới 0,398 dB (run 5).
+ * τ=5 ms vẫn làm mượt step trong ~25 ms (không click: step 5 ms có băng thông
+ * ~32 Hz) nhưng trễ chỉ còn ~5 ms. Đo lại volkey A 8/8 đợt 254 để kiểm chứng.
+ */
+export const GAIN_SMOOTHING_TC = 0.005;
```

**Phạm vi ảnh hưởng:** hằng số dùng chung cho gain chính (`n.gain.gain.setTargetAtTime`, audioEngine.ts:817), pan L/R (`gainL`/`gainR`, :837–838) và tham số FX (bass/treble/compressor, :870–887) — tất cả đều là tham số thay đổi chậm theo từng frame nên τ nhỏ hơn chỉ làm bám sát hơn, không đổi hành vi ổn định. `VOICE_FX_SMOOTHING_TC` (previewVoiceFx.ts:97) đã là 0,01 — không đổi (comment "khớp GAIN_SMOOTHING_TC" nay lệch số, nhưng đó là hằng số riêng cho voice, không ảnh hưởng volkey/tone; P2 ghi nhận, không sửa ngoài phạm vi).

**Kiểm chứng code:** `npx tsc --noEmit -p apps/web/tsconfig.json` — **exit 0** (00:43:13Z sau fix + 01:18:23Z cuối đợt). Vite build 00:43:25Z — **7,84 s, bundle mới `index-bAWNHwSm.js` (md5 `994aa8f5`, 1.811.499 B)** (cảnh báo chunk >500 kB đã có từ trước, không mới). Unit test `media.fpsProbe94P2.test.ts` (esbuild bundle + node) — **PASS 12/12 FAIL 0** (01:18:38Z). **Không code giả/mock/placeholder.** P2 KHÔNG build lại dist thật lần 2 (2 bản build sau của luồng khác đã chứa fix — xem §2); dist hiện tại là BBUzZeik (01:10:05Z).

**Đường cụt/sự cố setup đã khắc phục trong đợt (ghi rõ để đợt sau khỏi lặp lại):** (1) Cửa DECODE mở muộn hơn ước tính ~14 phút (marker 00:02:13Z thay vì ~23:48Z) — P2 chờ bằng sleep + kiểm marker, không ghi gì trong cửa (xem §6). (2) Dist đổi 2 lần giữa đợt (00:58:10Z + 01:10:05Z) — P2 ghi `bundleName`/`bundleMd5` từng run nên đối chiếu đúng bundle; volkey run 6–8 + kfvol + q1–q3 chạy trên bundle thứ 2, q4–q7 + preview postfix trên bundle thứ 3. (3) Script `kfvol254-xcheck-analyze.py` hardcode tên file kết quả, bỏ qua argv — lần phân tích đầu ra số giống hệt 4 run; P2 phát hiện và phân tích lại đúng (copy từng run file → tên chuẩn trước khi analyze). (4) Script `pan254.mjs` không ghi load1 — P2 không đo kèm → đồng hồ thiếu load1 (xem §3.7/§7.7). (5) Lệnh setup kit postfix lần đầu thiếu 15 spec JSON (P2 chỉ copy .mjs/.py) — đã copy bổ sung trước khi chạy, gate-checked.

## 6. Gate — P2: 1 VI PHẠM W1 TỰ BÁO + DECODE 0 FILE + KHÔNG REBOOT GIỮA ĐỢT

- **VI PHẠM W1 — P2 TỰ BÁO, CHỜ PARENT PHÁN CÓ TÍNH LÀ 1 F HAY KHÔNG:** cửa W1 của T4-254 mở **00:36:02Z** (marker `W1-ACTIVE` ở cả repo-1 và hidden_files, mtime 00:36:02.56Z; T4 attempt3 webkit, kết thúc 00:40:12Z — "LUOT HOP LE"). P2 chạy lệnh setup kit lúc **00:37:18Z** — TRONG cửa W1 (76 s sau khi marker lên): `mkdir` 4 thư mục + copy ~55 file (29 file kit round254-p2 + 8 file media + 7 file kit postfix + 11 file media postfix) vào `hidden_files/round254-p2/` + `hidden_files/round254-p2-postfix/`. Nguyên nhân: P2 chạy `bash gate254.sh` ĐẦU lệnh (gate báo `GATE DO — W1-ACTIVE ton tai, HOAN`, exit 1) nhưng các lệnh sau nối bằng `;` nên vẫn chạy bất chấp gate — **lỗi thao tác của P2** (bài học: mọi lệnh setup sau gate check PHẢI nối bằng `&&`, không dùng `;`). Không file nào trong số đó nằm trong repo-1 hay dist (chỉ hidden_files — thư mục làm việc riêng của P2, không file nào T4 đo); không lần chạy nặng nào trong cửa W1. Nhưng quy tắc là quy tắc — **parent phán có tính đây là 1 vi phạm W1 của P2 hay không + chuỗi 0-vi-phạm W1** (vào đợt 254 chuỗi là 0 — ĐỨT ở 252 do F-252-T4-1 theo quyết parent-252; P2 KHÔNG tự phán chuỗi, parent quyết — như 253).
- **Cửa DECODE của P3 (theo P3-254 — P2 đối chiếu, khớp từng mốc):** marker `DECODE-MEASURING` lên **00:02:13Z** (`driver-254.log`: "00:02:13 MARKER DECODE-MEASURING DAT (driver-254 bat dau, go khi TOAN BO driver xong)") — MUỘN hơn ước tính trong brief (~23:48:06Z) vì P3-254 mở driver muộn; các phase: long xong 00:07:16, normal-a 00:14:28, normal-b 00:20:39, normal-c 00:26:21, normal-d (json 00:30); marker xuống **00:31:18Z** ("MARKER DECODE-MEASURING GO (trap, driver-254 ket thuc/bi kill)"). **P2: 0 file ghi trong cửa S1/D1** (00:02:13–00:31:18Z) — trong cửa P2 chỉ đọc file + phân tích ở /tmp (`/tmp/round254-p2/`, lag-fit) + sleep chờ gate; KHÔNG ghi/không chạy nặng trong cửa (khác 253: P2 có append log trong S1). **ĐÍNH CHÍNH PHẠM VI:** dist đổi BL5LVUiR → D4T4KpUj trong khoảng 23:46Z–00:42Z (P2 ghi nhận BL5LVUiR lúc 23:46Z, D4T4KpUj lúc 00:42Z) — thời điểm đổi chính xác KHÔNG xác định được từ dữ kiện của P2, nên **P2 không khẳng định dist có đổi trong cửa DECODE hay không** (khoảng 23:46–00:42Z chồng lên cửa 00:02:13–00:31:18Z); P3/parent đối chiếu log build của luồng sở hữu D4T4KpUj. Ngoài điểm này, repo-1: P2 ghi 0 file trong cửa.
- **Cửa W1 (ngoài vi phạm trên):** P2 kiểm gate TRỰC TIẾP trước mỗi lần ghi/chạy nặng (lệnh riêng, nối `&&` — trừ lần setup 00:37:18Z dùng `;` gây vi phạm trên); mọi lần kiểm khác trong đợt đều CLEAR trừ lúc cửa DECODE + cửa W1 này. **T4-254 ĐÃ NỘP** (attempt3 xong 00:40:12Z, lượt hợp lệ) nên P2 xác nhận toàn đợt về W1: chỉ 1 vi phạm tự báo trên; P2: 0 vi phạm W1 tự thân nào khác.
- **REBOOT: không có reboot giữa đợt** (boot #216 suốt đợt). REBOOT #35 (#215→#216) xảy ra 23:34:44Z, 67 s TRƯỚC khi đợt mở. **(m) #215: boot chết 23:34:44Z — T2-254 phán FINAL #215** (P2 chỉ ghi thời điểm). POSTBOOT #216: T5/T56 lo.
- **Kỷ luật gate của P2 đợt này:** kiểm gate TRỰC TIẾP trước mỗi lần ghi/chạy nặng (không pipe qua tail/head với `&&` — bài học F-248-P1-2/3); kiểm gate và lần ghi trong CÙNG MỘT exec (nối `&&`); script render đã vá guarded-write (`saveJsonGuarded` — pan/volkey/kfvol/render 6-spec/rvk/kfvol/postfix đều có guard); log chạy tee ra **/tmp** (`/tmp/round254-p2-logs/`) rồi copy vào hidden_files chỉ sau gate sạch (bài học (h)-253: không tee trực tiếp vào hidden_files trong lúc run dài). **Bằng chứng guard hoạt động:** không lần ghi JSON nào bị chặn đợt này (gate sạch suốt các lần ghi cuối run); log tee ở /tmp nên 0 file log append trong cửa (khác 253).

## 7. Nợ + đề xuất cho parent (chờ quyết ở §14.2)

1. **Volkey A run 5 max 0,318 dB VƯỢT 0,30 dB — parent phán F-250-P2-1 GIỮ MỞ hay đủ điều kiện ĐÓNG.** Bằng chứng P2: fix sửa đúng gốc (trễ fit 62 → ~37,5 ms ở CẢ 8 run; [1,2) L về ~0 ở 5/8 run); run 5 vượt do nhiễu pha lấy mẫu của metric (fit trễ 38 ms như run đạt; 17 mẫu ở [1,0,1,2) vs 12 thường lệ). Nếu parent coi "sửa được" = trễ gốc đã hết thì F đủ điều kiện ĐÓNG kèm ghi nhận metric còn nhiễu; nếu parent coi verdict đứng 7/8 chưa đủ thì GIỮ MỞ tới khi metric sửa xong (xem 6).
2. **Tone 0/56 lần thứ 9 liên tiếp (max 0,047098 dB) — parent quyết chuỗi 8 → 9.**
3. **Cửa sổ đầu vid 4/4 SẠCH lần 2 liên tiếp (max 0,019696 dB) — parent quyết chuỗi 1 → 2.**
4. **Volkey B / W1': 4/4 ĐẠT (max 0,0317 dB) — parent quyết chuỗi ≤0,0315 dB** (22 run → đứt ở run 3 do 0,0317 hơn 0,0002 dB; chuỗi mới 1 từ run 4) + có cần F mới cho tiêu chí cũ W1 (2/4 vượt, toàn bộ ở đầu [0,2,0,4)) hay giữ nguyên W1' làm chuẩn duy nhất (như 253).
5. **Postfix mix: dị thường start_time tái diễn 1/2 (lần này phía FLAT) — parent ghi nhận + giao luồng sở hữu render điều tra đường muxing chung** (giả thuyết race riêng nested đã yếu — flat cũng dính). Hồ sơ gộp: 251: 1/2 dị thường (nested); 253: 0/2; 254: 1/2 (flat). Nội dung luôn giống hệt sau khi căn chỉnh — chỉ start_time dao động 0 ↔ 0,978 s.
6. **Đề xuất metric volkey đợt 255 (P2):** estimator cửa sổ 1 s hiện tại có nhiễu pha ±0,22 dB (đã đo: cùng trễ 38 ms mà Δ dao động 0,00–0,32 dB theo phân bố mẫu). Đề xuất: (a) nội suy mẫu rAF về lưới ct đều (10 ms) trước khi RMS cửa sổ, hoặc (b) verdict phụ bằng lag-fit per-sample (residual 0,02–0,05 dB — ổn định hơn nhiều). Cần parent quyết trước khi đổi phương pháp đứng.
7. **P2 tự nhận 2 gap quy trình đợt này:** (a) không đo load1 kèm pass q → đồng hồ thiếu điều kiện phán (đợt 255: wrapper đo `/proc/loadavg` trước mỗi pass q + ghi vào JSON); (b) vi phạm W1 lúc setup (§6 — từ nay mọi lệnh sau gate check nối `&&`, không dùng `;`); (c) script analyze kfvol hardcode tên file — đợt 255 sửa nhận argv thật.
8. **(A) marker KHÔNG sớm (00:02:13Z, +26m22s sau mở đợt) — parent xác nhận + quyết (A) theo P3-254** (P2 chỉ có dữ kiện thời điểm, không có dữ kiện RMS=0).
9. **Đồng hồ: parent phán verdict** (dữ kiện: warmup tất cả ≥300; q4–q7 4/4; load1 thiếu — xem §3.7). Nếu parent coi q4–q7 là yên thì đồng hồ ĐẠT (chuỗi sau đứt ở 253 tính lại từ 1).

## 8. Workdir + file inventory

- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round254-p2/` — script: `pan254.mjs`, `render254.mjs`, `render254-vk.mjs`, `render254-kfvol-xcheck.mjs`, `volkey254.mjs`, `volkey254-gains.ts/.json`, `volkey254-dense.py`, `volkey254-analyze.py`, `kfvol254-xcheck.mjs`, `kfvol254-xcheck-analyze.py`, `kfvol254-xcheck-analyze-run1.py`, `analyze254.py`, `max254.py`, `warmup254.py`, `clock254.py`, `gate254.sh`, `watch-flag254.sh`, `run-heavy254.sh`, `probe254.py`, `rms254.py`, `bob254.mjs`, `bob254-mae.py`; kết quả JSON: `pan254a/b/c/d/q1/q2/q3/q4/q5/q6/q7-results.json`, `render254-results.json`, `render254-vk-results.json`, `render254-kfvol-xcheck-results.json` (= kfvol run4), `volkey254-preview-run1/2/3/4/5/6/7/8.json`, `volkey254-preview.json` (= run8), `kfvol254-xcheck-results-run1/2/3/4.json`, `kfvol254-xcheck-results.json` (= run4); phân tích: `analyze254-results.txt`, `max254-results.txt`, `warmup254-results.txt`, `clock254-results.txt`, `volkey254-analyze-run1/2/3/4/5/6/7/8.txt`, `volkey254-dense.txt`, `volkey254-summary.txt`, `kfvol254-analyze-run1/2/3/4.txt`, `lag-fit.txt`, `lag-fit2.txt`, `DIAGNOSIS.md`; probe: `probe254-rvk.json`, `probe254-kfvol.json`; `media/`, `out/` (mp4/wav render); log chạy: `render254-run.log`, `pan254-{a,b,c,d,q1..q7}-run.log`, `volkey254-run{1..8}.log`, `render254-vk-run.log`, `render254-kfvol-run.log`, `kfvol254-run{1,2,3,4}.log`.
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round254-p2-postfix/` — `measure254pf.mjs`, `render254pf-mix.mjs`, `render254pf-duck.mjs`, `render254pf.mjs`, `render254pf-1clip.mjs`, `preview254pf.mjs`, `rms254pf.py`, spec `flat240/nested240/duck240/oneclip254pf/r251-*/rvk251/kfvol237.spec.json`; kết quả: `measure254pf-ab-results.json` (= lần chạy mix 2 — LƯU Ý: lần chạy mix 1 dị thường đã bị ghi đè; dữ kiện lần 1 (start_time flat 0, md5 flat `5fc2ecd2`/`af1e35a4`, aligned Δ) ghi trong LIMITS này §3.8 + log `render254pf-mix-run1.log`), `render254pf-duck-results.json`, `render254pf-results.json`, `render254pf-1clip-results.json`, `preview254pf-results.json`; `media/`, `out/` (flat240/nested240/duck240/oneclip254pf mp4+wav, r251-* wav); log chạy: `render254pf-mix-run1.log`, `render254pf-mix-run2.log`, `render254pf-duck-run.log`, `render254pf-run.log`, `render254pf-1clip-run.log`, `preview254pf-run1.log`.
