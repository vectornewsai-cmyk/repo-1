# PHASE9_ROUND249_P2_LIMITS.md — P2-249: Tone/volkey/đồng hồ media dưới NGƯỠNG 0,055 dB + chuẩn đồng hồ (ii) (Editing Core)

**Đợt:** 249 = đợt thứ 57 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo lại tone/volkey/đồng hồ media dưới ngưỡng tone 0,055 dB + chuẩn đo đồng hồ (ii) (parent CHẤP NHẬN ở §14.2-245 (k) + §14.2-246, GIỮ warmup ≥300 ở §14.2-247 (k)). Mở lượt cron 15:35:51 +07 07/12/2026 (08:35:51Z) trên boot #208; **reboot #207→#208 lúc 07:39:45Z, 56m06s TRƯỚC khi mở đợt, lần thứ 27 liên tiếp** (btime 1796629185, boot_id `2f550321-ce94-4ef7-8f3d-235fe862b5a3` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id`); #207 sống 8.006 s; không mất dữ liệu phán xét nào (reboot xảy ra trước khi P2 chạy phép đo đầu tiên). Hạn nộp sớm ~10:35Z, hạn cứng 11:35:51Z 07/12/2026 (18:35:51 +07).

**Nguồn quyết (parent, §14.2-248 — ĐỌC TRỰC TIẾP):** aggregate-248 109.300 B / `a1ce72bd` (parent đóng lượt 14:26 +07 07/12, ĐỢT SẠCH #31, (q) parent-248 = 31). Parent (k)-248: tone 0/56 ĐẠT (max 0,047372 dB, chuỗi 2 → 3); vid 0/28 ĐẠT; cửa sổ đầu vid SẠCH LẠI 4/4; volkey A 2/4 (run 2: 0,333 dB; run 3: 0,344 dB VƯỢT — F-248-P2-2, parent QUYẾT GHI F: nhiễu có hệ thống gián đoạn tại cửa sổ chuyển keyframe đầu tiên, KHÔNG phải hồi quy bundle); volkey B ĐẠT cả 2 run (run 2 biên mỏng 0,0045 dB); F-243-P2-1 VẪN ĐÓNG (đợt thứ 5); đồng hồ THEO DÕI (1/2 pass yên 4/4: q5 2/4, q7 4/4); GIỮ warmup ≥300; chuẩn đồng hồ (ii): load1 ≤ 3,0 VÀ warmup ≥ 300/6 s; (A) GIỮ. **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**

## 0. Verdict: TONE 0/56 ĐẠT — VID 0/28 ĐẠT — VOLKEY A 8/8 ĐẠT — VOLKEY B 1/2 (RUN 2 VƯỢT TIÊU CHÍ RIÊNG) — ĐỒNG HỒ THEO DÕI (1/3 PASS YÊN 4/4) — BOB FIELD ĐÃ SỬA + XÁC MINH — CỬA SỔ ĐẦU VID SẠCH 4/4

- **TONE: 0/56 ĐẠT — max 0,045704 dB** (pass c chạy lại sạch, stereo-mp3-steps, pan −0,5 L), ngưỡng đứng 0,055 dB. Chuỗi 0/56: 3 → 4.
- **VID: 0/28 ĐẠT — max 0,069843 dB** (pass d, vid-mp4-steps-long, pan −0,5 R), giới hạn 0,12 dB.
- **Cửa sổ đầu vid SẠCH 4/4:** +0,025459/+0,036981/−0,013641/+0,032942 dB (max 0,036981) — đợt thứ 2 liên tiếp sạch 4/4 (248 cũng 4/4).
- **VOLKEY CASE A: 8/8 ĐẠT** (max 0,160/0,218/0,279/0,284/0,167/0,180/0,156/0,251 dB; biên mỏng nhất run 4: 0,016 dB). **KHÔNG lặp lại F-248-P2-2** — không run nào vượt 0,30 dB. Đo dày 8 run quanh biên t=1,0 s: lệch dương KHÔNG tập trung sau biên — là trễ thời gian hằng số của gain preview (~40–80 ms), KHÔNG phải transient biên keyframe (xem §3.5).
- **VOLKEY CASE B (kfvol237): 1/2 — run 1: 0,0421 dB ĐẠT; run 2: 0,0885 dB VƯỢT tiêu chí riêng ≤0,049 dB** (W1 R −0,0885 dB, vượt 0,0395 dB; W2–W5 khớp nhau trong 0,003 dB giữa 2 run → chỉ cửa sổ đầu chứa transient khởi động). **P2 ĐỀ XUẤT MỞ LẠI F-243-P2-1** — parent quyết (xem §3.6).
- **BOB FIELD KHI SEEK — ĐÃ SỬA + XÁC MINH (nợ đứng (m)-248, ĐÓNG):** gốc là probe fps đo lệch do tải (comb720 30fps đo 25,71 → ngoài cửa snap ±0,6 → lưu nguyên → field sai và lật giữa các lần import); sửa bằng fail-open (ước lượng không snap về tốc độ chuẩn → probe trả undefined, bob giữ top field tất định). Xác minh 36/36 seek: hook field = 0 mọi mục tiêu, MAE t=1,0 s: 6,0371 → 5,6347; t=2,0 s giữ 5,9243 (khớp đợt 244–247 + P1-248 run 1). Unit test 12/12, tsc sạch, vite build mới `index-BCun97FM.js` (xem §5).
- **ĐỒNG HỒ MEDIA: THEO DÕI — 1/3 pass yên đạt 4/4 case ≥0,90×** (q1 yên 4/4: 1,00/1,00/1,00/1,00×; q2 yên 2/4; q3 yên 1/4). Warmup ≥300 KHÔNG đảm bảo 4/4 (q2 warmup 300 → 2/4; q3 warmup 360 → 1/4); load1 cao KHÔNG dự báo đồng hồ tệ (q7 load1 5,91 → 4/4).
- **(A): cơ chế ĐẠT lần 12** (marker DECODE đầu của P3 08:46:05.311Z, 14 s SAU khi slot (A) kết thúc 08:45:51Z) + đồng hồ THEO DÕI → (A) KHÔNG đủ cả hai tiêu chí; **(A) GIỮ làm quy tắc đứng.**
- **F-249-P2-1 (MỚI — P2 TỰ BÁO): VI PHẠM GATE — 1 lần ghi `pan249c-results.json` lọt cửa DECODE S1** (marker lên 08:46:05.311Z giữa run pan-c; file ghi 08:46:18.987Z, 13,7 s trong cửa; P3 §13.1 xác nhận birth+mtime 08:46:18Z). Pan-c hạ xuống cross-check; phán xét là pass c chạy lại sạch sau GO 09:25:50Z. Đã vá lỗ hổng bằng ghi có guard trong `pan249.mjs` + `volkey249.mjs` (xem §6).
- **Postfix:** mix flat↔nested byte-identical (aligned max 0,0000 dB); ducking ΔM1 −1,2185/−1,2381 dB — identical postfix-241–248; audiomix 6-spec byte-identical postfix-241; 1-clip byte-identical oneclip248pf; preview đa-lá aligned max 0,0157 dB — ĐẠT (≤0,1 dB).

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **Bob field khi seek — NỢ ĐỨNG ĐÃ ĐÓNG.** Chẩn đoán xong bằng số thật (probe fps 25,71 cho file 30fps; field lật vì fps đo lệch, không phải vì `currentTime` lệch — 36/36 seek `rawCt` khớp mục tiêu chính xác, không lần nào lật trong cùng một import), sửa xong trong `media.ts` (fail-open), xác minh xong bằng probe lặp lại + MAE (t=1,0 s tốt hơn, 6,0371 → 5,6347). Deinterlace bob giờ tất định trong điều kiện đo của đợt này.
2. **Volkey [1,2) — điều tra xong bằng 8 run + đo dày.** Không còn là "transient bí ẩn ở biên": lệch dương lan đều khắp [1,2), đổi dấu ở ramp lên [2,3)/[3,4), tỉ lệ với độ dốc dB của ramp — chữ ký của trễ thời gian hằng số ~40–80 ms giữa gain preview và gain render (bộ đệm analyser + thời điểm lấy mẫu rAF), không phải lỗi gain của sản phẩm. Biên mỏng nhất 0,016 dB (run 4: 0,284 dB) — vẫn ĐẠT nhưng sát ngưỡng; nợ đo tiếp các đợt sau.
3. **Tone/volkey/đồng hồ thường lệ giữ vững:** tone 0/56 đợt thứ 4 liên tiếp; volkey A 8/8 (lần đầu đo 8 run trong một đợt); đồng hồ vẫn THEO DÕI (không tệ hơn, không tốt hơn).
4. **Điểm trừ duy nhất:** kfvol run 2 vượt tiêu chí riêng (0,0885 dB) — transient khởi động ở cửa sổ đầu, W2–W5 không đổi; P2 đề xuất mở lại F-243-P2-1, parent quyết.

## 2. Bối cảnh + baseline (đối chiếu aggregate-248)

- 8 file nguồn P2 theo dõi KHÔNG ĐỔI lúc baseline 08:42:08Z (`audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `store.ts` 9be646e9, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `nestUtils.ts` b5d264f4 — khớp 248). Dist lúc baseline: `index-7ohiJXov.js` deb42152 (1.796.996 B, mtime 08:42:06Z).
- **Thay đổi bundle trong đợt (thuộc luồng khác):** dist đổi `7ohiJXov` → `D12CiP6r.js` (7c94716b, 1.800.364 B) lúc 09:29Z — giữa volkey run 1 (09:28:08Z, còn 7ohiJXov) và run 2 (09:30:11Z, đã là D12CiP6r); P2 xác minh lại 8 file nguồn KHÔNG ĐỔI sau khi đổi bundle (09:44Z) — bundle mới chứa thay đổi của luồng khác (P1-249: `preview.tsx`, `enhancePreview.ts`, `stabilizePreview.ts` đổi sau 08:42Z — chủ đề đợt 249: stabilize + delay preview ~7 frame theo quyết (k)-248; P2 không suy đoán chủ sở hữu bản build). Sau đó P2 tự build lại 10:10:28Z cho `index-BCun97FM.js` (5ff27a83, 1.800.423 B) chứa fix bob (xem §5).
- **Mọi phép đo theo bundle (JSON ghi `bundleName`/`bundleMd5` từng run):** render 6-spec + pan a/b/d + pan-c chạy lại + render rvk/kfvol chạy trên 7ohiJXov; volkey run 1 trên 7ohiJXov; volkey run 2–8 + kfvol 2 run + q1–q7 + preview postfix trên D12CiP6r; bob verification chạy trên vite dev (source trực tiếp, gồm fix). KHÔNG phép đo phán xét nào chạy trên 2 bundle khác nhau trong cùng một bảng so sánh (trừ volkey A: run 1 trên bundle cũ, run 2–8 trên bundle mới — run 1 nằm trong cùng phân bố với run 2–8, không có bước nhảy).
- Media khớp 248 (md5): `volkey249-gains.json` byte-identical 248 (`54ae96fb…`); `rvk249.wav` md5 `e332aa90` (byte-identical rvk242–248); `kfvol237.wav` md5 `ded03b96` (byte-identical P1-237).

## 3. Đo lường

### 3.1 Render 6-spec (đối chiếu byte-identical)

`render249.mjs` chạy 08:42:23–08:42:39Z (boot #208, bundle 7ohiJXov). ffprobe `probe249-6spec.txt`: start_time = 0,0 cho cả 6 mp4. Cả 6 mp4 **md5 byte-identical 248** (pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0.5 43665a55 — khớp từng file). `render.js` fac778ec không đổi, không có drift.

### 3.2 Tone — 0/56 ĐẠT (max 0,045704 dB)

Pan a/b/c/d (c = chạy lại sạch sau GO, xem §3.10) — `pan249.mjs`, warm-up chuẩn, UI 5/5 cả 4 pass (trackPan50=0,5, quay lại 0). Sweep: 0 dropout THỰC cả 4 pass (b/c/d có 1 dropout thô đếm cả cửa sổ đầu — như các đợt trước, không phải thật). Loop-wrap 0 cả 4 pass × 4 case. Input giống 248: wav/mp3 L/R 0,0442 (−27,09 dBFS); vid L 0,0441/R 0,0442.

| pass | thời gian (Z) | bundle | warmup | tone max ngoài cửa sổ đầu | vid max ngoài cửa sổ đầu |
|---|---|---|---|---|---|
| a | 08:44:41–08:45:28 | 7ohiJXov | 351 | 0,045242 dB (mp3 −0,5 R) | 0,046202 dB (+0,5 L) |
| b | 08:42:55–08:43:49 | 7ohiJXov | 255 | 0,042140 dB (mp3 −0,5 R) | 0,050138 dB (−0,5 L) |
| c (chạy lại) | 09:26:50–09:27:46 | 7ohiJXov | 352 | **0,045704 dB** (mp3 −0,5 L) | 0,040309 dB (+0,0 R) |
| d | 08:43:51–08:44:39 | 7ohiJXov | 265 | 0,045574 dB (mp3 −0,5 L) | **0,069843 dB** (−0,5 R) |

**TONE: max CHÍNH XÁC 0,045704 dB — 0/56 ô vượt 0,055 dB** (top 5: c mp3 −0,5 L +0,045704; d mp3 −0,5 L +0,045574; c mp3 −0,5 R +0,045325; a mp3 −0,5 R +0,045242; a mp3 −0,5 L +0,044948 — toàn bộ top 5 đều là mp3-steps pan −0,5, như 248). **VID: max 0,069843 dB — 0/28 ô vượt 0,12 dB** (top 5: d −0,5 R +0,069843; b −0,5 L −0,050138; d +0,5 L +0,047514; a +0,5 L +0,046202; …). Chi tiết đầy đủ: `analyze249-results.txt` + `max249-results.txt`.

Đối chiếu 248: tone max 0,047372 dB → 249: 0,045704 dB (tốt hơn 0,0017 dB); vid max 248: 0,062638 dB → 249: 0,069843 dB (tệ hơn 0,0072 dB, vẫn dưới 0,12 dB với biên 0,050 dB).

### 3.3 Cửa sổ đầu (warm-up chuẩn)

| pass | wav L | mp3 L | vid L |
|---|---|---|---|
| a | +0,017688 | +0,019296 | +0,025459 |
| b | +0,018370 | +0,023212 | +0,036981 |
| c (chạy lại) | +0,019778 | +0,019630 | −0,013641 |
| d | +0,019468 | +0,020727 | +0,032942 |

Vid cửa sổ đầu max |Δ| = 0,036981 dB (b) — **4/4 sạch** (ngưỡng chuỗi ~0,05 dB; đợt 248 cũng 4/4). Pass c tainted (cross-check) cho vid −0,051485 dB — chỉ ghi tham chiếu, không tính (đã chạy lại sạch: −0,013641 dB). Wav max 0,019778 dB; mp3 max 0,023212 dB — đều dưới ngưỡng tone 0,055 dB. Chi tiết: `warmup249-results.txt`.

### 3.4 Volkey case A — 8/8 ĐẠT (đo 8 run theo brief (m)-248)

Render `rvk249` (09:27:50–09:27:56Z, bundle 7ohiJXov): wav md5 `e332aa90` — byte-identical rvk242–248; start_time 0,0 (`probe249-rvk-kfvol.txt`). Gains kỳ vọng từ `computeClipGain` thật → 801 điểm, byte-identical 245/246/247/248 (md5 gains.json `54ae96fb…`). Cửa sổ render các run byte-identical 248: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12.

| run | thời gian (Z) | bundle | warmup | frames | wall | ctMax | firstSound* | ct 7,0 @wall | clock | max ngoài [0,1) | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 09:28:08–09:29:47 | 7ohiJXov | 237 | 3.516 | 90,08 s | 7,98 | 29,7 ms | 10,48 s | 0,668× | **0,160 dB** ([1,2) L +0,160) | **ĐẠT** |
| 2 | 09:30:11–09:31:53 | D12CiP6r | 227 | 4.341 | 90,04 s | 7,98 | 105,4 ms | 10,32 s | 0,678× | **0,218 dB** ([1,2) L +0,218) | **ĐẠT** |
| 3 | 09:32:12–09:33:53 | D12CiP6r | 308 | 4.682 | 90,05 s | 7,98 | 33,7 ms | 8,52 s | 0,822× | **0,279 dB** ([1,2) L +0,191) | **ĐẠT** |
| 4 | 09:34:09–09:35:49 | D12CiP6r | 294 | 4.247 | 90,01 s | 7,98 | 87,9 ms | 8,42 s | 0,831× | **0,284 dB** ([1,2) L +0,284) | **ĐẠT** |
| 5 | 09:36:54–09:38:46 | D12CiP6r | 360 | 5.246 | 90,03 s | 7,98 | 13,3 ms | 8,03 s | 0,871× | **0,167 dB** ([1,2) L +0,167) | **ĐẠT** |
| 6 | 09:38:47–09:40:38 | D12CiP6r | 355 | 5.253 | 90,05 s | 7,98 | 27,9 ms | 6,99 s | 1,001× | **0,180 dB** ([1,2) L +0,180) | **ĐẠT** |
| 7 | 09:40:40–09:42:33 | D12CiP6r | 331 | 5.295 | 90,01 s | 7,98 | 26,3 ms | 6,98 s | 1,003× | **0,156 dB** ([1,2) L +0,156) | **ĐẠT** |
| 8 | 09:42:34–09:44:27 | D12CiP6r | 224 | 4.390 | 90,04 s | 7,98 | 298,4 ms | 9,66 s | 0,724× | **0,251 dB** ([2,3) L −0,251) | **ĐẠT** |

\* firstSound = ước lượng hậu kiểm từ samples (mẫu đầu L/R > 0,001), không phải số đo trực tiếp của script như 248 — chỉ tham chiếu.

Bảng Δ chi tiết 8 run (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,825/−0,836 | −0,844/−0,855 | −0,822/−0,832 | −0,856/−0,866 | −0,825/−0,836 | −0,856/−0,866 | −0,844/−0,854 | −0,449/−0,458 |
| [1,2) | +0,160/+0,031 | +0,218/+0,045 | +0,191/+0,021 | +0,284/+0,018 | +0,167/+0,031 | +0,180/+0,044 | +0,156/+0,021 | +0,158/+0,018 |
| [2,3) | −0,122/−0,113 | −0,174/−0,168 | −0,279/−0,240 | −0,197/−0,190 | −0,122/−0,113 | −0,174/−0,168 | −0,150/−0,141 | −0,251/−0,240 |
| [3,4) | −0,049/−0,041 | −0,101/−0,093 | −0,124/−0,118 | −0,167/−0,160 | −0,049/−0,041 | −0,101/−0,093 | −0,085/−0,075 | −0,095/−0,090 |
| [4,5) | +0,038/+0,024 | +0,068/+0,054 | +0,058/+0,044 | +0,073/+0,061 | +0,038/+0,024 | +0,068/+0,054 | +0,058/+0,044 | +0,073/+0,061 |
| [5,6) | +0,082/+0,086 | +0,065/+0,068 | +0,066/+0,067 | +0,109/+0,108 | +0,082/+0,086 | +0,065/+0,068 | +0,066/+0,067 | +0,109/+0,108 |
| [6,7) | +0,019/+0,020 | +0,017/+0,018 | +0,019/+0,019 | +0,020/+0,021 | +0,019/+0,020 | +0,017/+0,018 | +0,019/+0,019 | +0,020/+0,021 |
| [7,8) | −0,082/−0,084 | −0,098/−0,096 | −0,133/−0,133 | −0,115/−0,114 | −0,082/−0,084 | −0,098/−0,096 | −0,133/−0,133 | −0,115/−0,114 |

**Kết luận case A (8 run):** [1,2) L dương CẢ 8 run (+0,156…+0,284 dB, trung vị +0,174 dB) — lệch có hệ thống, nhưng **không run nào vượt 0,30 dB** (mỏng nhất run 4: biên 0,016 dB). Lịch sử case A: 245: 0,156 dB; 246: 0,252/0,162 dB; 247: 0,208/0,306 dB; 248: 0,185/0,333/0,344/0,171 dB (2/4 vượt); **249: 0,160/0,218/0,279/0,284/0,167/0,180/0,156/0,251 dB (0/8 vượt)** — max đợt 0,284 dB < max 248 0,344 dB; phân bố 8 run: 0,156–0,284 dB, trung vị 0,180 dB. **F-248-P2-2 KHÔNG lặp lại đợt này.** Lưu ý: run 8 có [0,1) −0,449 dB (các run khác −0,82…−0,87 dB) — cửa sổ đầu loại khỏi verdict, ghi nhận dao động khởi động giữa các run.

### 3.5 Đo dày quanh biên t=1,0 s trong [1,2) — KHÔNG phải transient biên

`volkey249-dense.py` (8 run; bin 50 ms đầu cửa sổ, rồi 100/300/500 ms; `volkey249-dense.txt`):

| bin | ΔL run 1–8 (dB) | ΔR run 1–8 (dB) | nhận xét |
|---|---|---|---|
| [0,9,1,0) | +0,07…+0,09 | +0,12…+0,15 | trước biên, đã dương nhẹ |
| [1,0,1,05) | +0,09…+0,14 | +0,21…+0,23 | NGAY SAU BIÊN — KHÔNG phải lớn nhất |
| [1,05,1,1) | +0,00…+0,05 | +0,27…+0,28 | R lớn, L ~0 |
| [1,1,1,2) | +0,14…+0,22 | +0,11…+0,13 | |
| [1,2,1,5) | +0,15…+0,18 | −0,23…−0,26 | R âm (xem dưới) |
| [1,5,2,0) | +0,14…+0,31 | +0,19…+0,29 | LỚN NHẤT — cuối cửa sổ |

**Giả thuyết "transient ngay sau biên t=1,0" BỊ BÁC:** bin [1,0,1,05) KHÔNG phải lớn nhất trong bất kỳ run nào; lệch lan đều khắp [1,2) và LỚN DẦN về cuối cửa sổ. **Chữ ký là trễ thời gian hằng số của gain preview:** [1,2) là ramp XUỐNG (gain 0,625 → 0,25) → preview đo CAO hơn render (Δ+); [2,3)/[3,4) là ramp LÊN (0,25 → 0,625 → 1,0) → preview đo THẤP hơn (Δ−, xem bảng §3.4: [2,3) −0,122…−0,279 dB, [3,4) −0,049…−0,167 dB); cửa sổ gain phẳng [6,7)/[7,8) Δ ~0,02 dB. Ước lượng trễ từ độ dốc dB của ramp (tại gain giữa cửa sổ ~0,44: dốc ≈ 3,70 dB/s): run 1 ~43 ms, run 2 ~59 ms, run 3 ~52 ms, run 4 ~77 ms, run 5 ~45 ms, run 6 ~49 ms, run 7 ~42 ms, run 8 ~43 ms — **~40–80 ms**, khớp bộ đệm analyser (fftSize 2048 @48 kHz = 42,7 ms) + lịch rAF. Cross-check từ [2,3): run 2–4 cho ~47–75 ms (run 1 lệch, −10 ms — nhiễu bin). Đây là trễ của CHUỖI ĐO (analyser + gán ct), không phải lỗi gain của sản phẩm: render đúng, preview đúng, chỉ thời điểm gán mẫu lệch nhau.
**Lệch R trong [1,2,1,5) (ΔR −0,23…−0,26 dB trong khi ΔL +0,15…+0,18):** là artifact phía RENDER, không phải preview — tone nguồn là sine 440 Hz lệch pha giữa L/R (99,8% mẫu L≠R, max |L−R| = 3.904/32.768); RMS cửa sổ ngắn trên sine lệch pha dưới gain thay đổi sẽ khác nhau theo kênh. Đo trực tiếp trên `rvk249.wav`: bin [1,2,1,5) render L −32,95/R −32,54 dB (R cao hơn L 0,41 dB), trong khi tone nguồn L=R=−27,09 dB mọi bin. Preview L=R trong mọi bin dày (chuỗi đo preview đối xứng). Hạn chế: mỗi bin 50 ms chỉ có n=3–4 mẫu preview — nhiễu bin lớn; kết luận dựa trên mẫu 8 run lặp lại, không phải bin đơn lẻ.

### 3.6 Volkey case B (kfvol237, P1-237) — 1/2: RUN 2 VƯỢT TIÊU CHÍ RIÊNG

Render `kfvol237` (09:27:50–09:27:56Z, bundle 7ohiJXov): wav md5 `ded03b96` — byte-identical P1-237/242–248; start_time 0,0. Preview `kfvol249-xcheck.mjs` (2 run, bundle D12CiP6r).

| run | thời gian (Z) | bundle | warmup | frames | wall | endCt | ct 7,0 @wall | clock | max \|Δ\| | W1 | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 09:44:46–09:45:20 | D12CiP6r | 375 | 498 | 8,87 s | 7,93 | 7,72 s | 0,907× | **0,0421 dB** | −0,0135/−0,0421 | **ĐẠT (tiêu chí riêng)** |
| 2 | 09:45:21–09:45:53 | D12CiP6r | 389 | 517 | 9,28 s | 7,94 | 8,22 s | 0,852× | **0,0885 dB** | −0,0583/−0,0885 | **VƯỢT tiêu chí riêng 0,0395 dB** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 |
|---|---|---|
| W1 [0,2,0,8) | −0,0135/−0,0421 | −0,0583/**−0,0885** |
| W2 [1,7,2,3) | +0,0234/+0,0085 | +0,0242/+0,0118 |
| W3 [3,2,3,8) | +0,0007/−0,0004 | +0,0012/+0,0032 |
| W4 [4,7,5,3) | +0,0053/+0,0019 | +0,0062/+0,0077 |
| W5 [6,2,7,8) | +0,0047/+0,0026 | +0,0041/+0,0034 |
| R1 (chẩn đoán) | +0,4592/+0,2519 | +0,4207/+0,2236 |

**Phân tích run 2:** CHỈ W1 lệch (W2–W5 khớp nhau trong 0,003 dB giữa 2 run) → transient KHỞI ĐỘNG, không phải hồi quy bundle (cả 2 run cùng bundle D12CiP6r; run 1 ĐẠT). 8 mẫu đầu run 2 leo mức chậm hơn run 1 (ct 0,133 s → L 0,0392 so với run 1 ct 0,073 s → L 0,0173 và ct 0,115 s → L 0,0404; tại ct 0,205 s run 2 L 0,0584 vs run 1 0,0612 — thấp hơn ~0,4 dB, bắt kịp ở ct ~0,285 s) — engine khởi động chậm hơn trong run 2 (clock 0,852× vs 0,907×). **Lịch sử tiêu chí riêng:** 246 run 2: 0,0433 dB (biên 0,0057); 247 run 2: 0,0406 dB (biên 0,0084); 248 run 2: 0,0445 dB (biên 0,0045 — mỏng nhất); 249 run 1: 0,0421 dB (biên 0,0069); **249 run 2: 0,0885 dB (VƯỢT 0,0395 dB)** — biên mỏng dần 3 đợt rồi vượt. **P2 ĐỀ XUẤT MỞ LẠI F-243-P2-1 — parent quyết.** Lưu ý cho parent: chính P1 cũng đo W1 dao động rất rộng (P1-postfix W1 dR=−0,0983; P1-confirm W1 dR=−0,0016) — cửa sổ W1 chứa ramp khởi động nên Δ của nó vốn dao động 0,002–0,098 dB giữa các phép đo; tiêu chí 0,049 dB nằm TRONG dải dao động tự nhiên này → parent có thể xem lại tiêu chí (nới, hoặc loại W1 khỏi tiêu chí riêng, hoặc giữ và ghi F).

### 3.7 Đồng hồ media — THEO DÕI (1/3 pass yên 4/4)

Chuẩn (ii): yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy). ĐẠT = cả 2 pass yên đều 4/4 case ≥0,90×; 1/2 pass yên đạt → THEO DÕI.

| pass | bundle | load1 trước | warmup | wav | mp3 | sweep | vid | verdict |
|---|---|---|---|---|---|---|---|---|
| a | 7ohiJXov | — | 351 | 0,86× | 0,85× | 0,91× | 0,87× | context — 1/4 |
| b | 7ohiJXov | — | 255 | 0,64× | 0,52× | 0,54× | 0,69× | context — 0/4 |
| c (chạy lại) | 7ohiJXov | — | 352 | 1,00× | 0,99× | 1,00× | 0,99× | context — 4/4 |
| d | 7ohiJXov | — | 265 | 0,71× | 0,69× | 0,69× | 0,81× | context — 0/4 |
| q1 | D12CiP6r | **1,54** | **360** | **1,00×** | **1,00×** | **1,00×** | **1,00×** | **YÊN — 4/4 ĐẠT** |
| q2 | D12CiP6r | **1,55** | **300** | 0,76× | 1,01× | 0,85× | 0,93× | **YÊN — 2/4** |
| q3 | D12CiP6r | **2,04** | **360** | 1,01× | 0,88× | 0,79× | 0,81× | **YÊN — 1/4** |
| q4 | D12CiP6r | 3,49 | 323 | 0,90× | 0,90× | 0,93× | 0,99× | KHÔNG yên (load1 > 3,0) — 3/4, không tính |
| q5 | D12CiP6r | 3,07 | 290 | 0,90× | 0,87× | 0,77× | 0,92× | KHÔNG yên (load1 + warmup) — 2/4, không tính |
| q6 | D12CiP6r | 6,04 | 314 | 0,79× | 0,91× | 0,93× | 0,95× | KHÔNG yên (load1 > 3,0) — 3/4, không tính |
| q7 | D12CiP6r | 5,91 | 345 | 1,00× | 0,99× | 0,97× | 0,94× | KHÔNG yên (load1 > 3,0) — 4/4, không tính |

**Verdict đồng hồ đợt 249 = THEO DÕI (1/3 pass yên đạt 4/4):** q1 yên 4/4 ĐẠT; q2 yên 2/4; q3 yên 1/4. Đợt thứ 3 liên tiếp đủ pass yên để phán (247: 1/2; 248: 1/2; 249: 1/3) — vẫn THEO DÕI, không tệ hơn. **Warmup ≥300 KHÔNG đảm bảo 4/4** (q2 warmup 300 → 2/4; q3 warmup 360 → 1/4 — cùng mẫu 248-q5 warmup 330 → 2/4). **Load1 cao KHÔNG dự báo đồng hồ tệ:** q7 load1 5,91 → 4/4 (0,94–1,00×); q6 load1 6,04 → 3/4 — trong khi q3 load1 2,04 (yên) chỉ 1/4. Chậm không đều theo tải từng lúc, không tương quan chặt với load1 — cùng kết luận 248. Pass c chạy lại đạt 4/4 (0,99–1,00×) ngay sau khi chờ cửa DECODE (tải đã hạ) — đối chứng tải là yếu tố chính. Chi tiết ctMax/totalMs/frames: `clock249-results.txt`. Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey 0,668/0,678/0,822/0,831/0,871/1,001/1,003/0,724× (248: 0,548/0,520/0,609/0,551× — đợt này NHANH HƠN HẲN, 2 run đạt ~1,00×); kfvol run 1 0,907× / run 2 0,852× (248: 0,814/0,992×).

### 3.8 Bob field khi seek — CHẨN ĐOÁN + SỬA + XÁC MINH (nợ đứng (m)-248)

**Chẩn đoán (bằng số, không suy đoán).** P1-248: comb720/deint-d05, 2 lần seek giống hệt nhau @2,0 s: run 1 field 0 / MAE 5,9243; run 2 field 1 / MAE 6,4009 — hook `deintBobField` lật 0 → 1, các field hook khác y hệt (alpha 0,485028, sigma 6,936269). P2-249 đo lại bằng `bob249.mjs` (vite dev + Xvfb + CDP, seed localStorage, import `comb720.mp4` — 30fps, 1280×720, 150 frame — enhance deint-d05): 12 seek @2,0 s + 6 @1,0 s + 6 @3,0 s + 6 @2,008333 s + 6 @2,025 s, ghi `currentTime` ĐẦY ĐỦ (không toFixed), playhead, hook, snap mean; MAE vs render `round245-p1/out/comb-deint-d05.mp4` (BT.709, lanczos, step-2 — `bob249-mae.py`).

**Kết quả TRƯỚC SỬA (09:57:26–09:58:06Z, 36/36 PASS, KHÔNG lật trong cùng một import):** t=1,0 s → hook=1 (6/6); t=2,0 s → hook=0 (12/12); t=2,008333 s → rawCt snap về 2,0, hook=0 (6/6); t=2,025 s → rawCt=2,033332 (= frame 61/30), hook=0 (6/6); t=3,0 s → hook=0 (6/6). `rawCt` khớp mục tiêu chính xác ở mọi biên (dCt = 0,000000000); seek luôn đáp ở biên frame (bội số 1/30 s). Mean snapshot 125,79 mọi lần (125,78 @3,0 s). **MAE trước sửa:** t=1,0 hook=1: 6,0371; t=2,0 hook=0: 5,9243 (khớp P1-248 run 1 + đợt 244–247); t=2,008333: 5,9243 (cùng frame 2,0 s); t=2,025: 7,9286 (frame khác — 2,033332 s vs render tham chiếu 2,0 s, dự kiến); t=3,0 hook=0: 6,1466.

**Gốc (không phải `currentTime` lệch):** hook dùng `deintBobFieldForConsumedTime(consumedSec, inputFps)` với `inputFps` = `MediaItem.fps` — fps đo lúc probe import bằng rVFC (`presentedFrames/mediaTime`, `media.ts` đợt 194). Store ghi `comb720.mp4` có fps = **25,71** trong khi ffprobe cho 30/1 (cả file gốc lẫn render tham chiếu). Với fps=25,71: t=1,0 s → floor(51,42)=51 → field 1 ✓; t=2,0 s → floor(102,84)=102 → field 0 ✓; t=3,0 s → floor(154,26)=154 → field 0 ✓ — khớp HỆT hook đo được. **25,71 nằm ngoài cửa snap ±0,6 của mọi tốc độ chuẩn** (cách 25 là 0,71; cách 29,97 là 4,26) nên `snapVideoFpsEstimate` giữ nguyên → lưu số sai vào manifest (sống qua reload). Mỗi lần import đo lại dưới tải khác nhau → fps đo được khác nhau → field tại mục tiêu nguyên LẬT giữa các lần import (P1-248 run 1 field 0, run 2 field 1 @2,0 s: fps run 2 rơi vào khoảng làm floor(4×fps) lẻ, vd ~25,8 hoặc ~26,3). Trong CÙNG một import fps không đổi nên 36/36 seek ổn định — khớp việc P2 không tái hiện được lật trong một phiên.

**Sửa (fail-open — `apps/web/src/media.ts`, xem §5):** `probeVideoFps` trả `undefined` khi ước lượng không snap về tốc độ chuẩn (`snapVideoFpsEstimateOrUndefined` mới) thay vì lưu số sai; bob thiếu fps thì giữ top field (hành vi cũ, tất định). Với preview 30fps, top field là ĐÚNG ở biên frame (consumedSec × 2 × 30 luôn chẵn tại biên frame). **Đường cụt đã thử và BỎ (ghi rõ để đợt sau khỏi thử lại):** cộng `droppedVideoFrames` vào Δpresented — đo thật bằng Playwright/Xvfb trên video detached (`/tmp/diag-fps249.mjs`, 53 mẫu rVFC): presented-only = 30,00 fps (đúng), nhưng dropped tăng ~bằng presented (cửa sổ 0,5 s: Δpresented=15, Δdropped=15, Δtotal=19) → hiệu chỉnh cho 60,00 fps (sai); trong lần chạy bob-fix, fps đo thành 51,43 (gấp đôi 25,71) và field lật ngược (t=2,0 s thành field 1, mean 125,77 — đúng giá trị SAI của P1-248 run 2). Nguyên nhân: trên Chromium detached, một frame vừa được đếm là presented (rVFC) vừa bị đếm là dropped (compositor không có surface) — hai bộ đếm đếm trùng nhau, tổng còn vượt totalVideoFrames. KHÔNG dùng droppedVideoFrames để hiệu chỉnh fps.

**Xác minh SAU SỬA (bob-fix2 10:10:31–10:11:21Z + MAE lại ~10:13Z, 36/36 PASS):** `mediaFps` = undefined (None) cả 36 snap — probe đã fail-open đúng như thiết kế; hook field = **0 ở MỌI mục tiêu** (1,0 / 2,0 / 2,008333 / 2,025 / 3,0 s); mean 125,79 (30 snap) / 125,78 (t=3,0 s, 6 snap). **MAE sau sửa:** t=1,0 hook=0: **5,6347** (trước sửa 6,0371 hook=1 — TỐT HƠN, nay là MAE thấp nhất trong các mục tiêu); t=2,0 hook=0: **5,9243** (không đổi — khớp đợt 244–247 + P1-248 run 1); t=2,008333: 5,9243; t=2,025: 7,9286 (frame khác, dự kiến); t=3,0: 6,1466 (không đổi). **Nợ bob ĐÓNG.** Hạn chế còn lại: fail-open làm mất luân phiên field khi probe đo lệch kéo dài (bob giữ top field — hành vi pre-194, chấp nhận được); đề xuất retry probe khi đo lệch xem §7.

### 3.9 Đo lại kiểu postfix — PARITY 0,0157 dB ĐẠT

Workdir `round249-p2-postfix/` (copy postfix-248, rename 248pf→249pf). Mix flat240/nested240 (`render249pf-mix.mjs`, 09:53:15–09:53:47Z), ducking (`render249pf-duck.mjs`, 09:53:47–09:53:55Z), audiomix 6-spec (`render249pf.mjs`, 09:53:55–09:54:09Z), 1-clip R-240-1 (`render249pf-1clip.mjs`, 09:54:09–09:54:21Z), preview đa-lá (`preview249pf.mjs`, 09:54:30–09:54:59Z, warmup 333 frame, bundle D12CiP6r).

- **Mix flat↔nested: byte-identical** (wav md5 `9247185e`, mp4 `6318429b`; biến thể s: wav `63f9fad3`, mp4 `999499c0` — flat = nested cả hai); aligned max **0,0000 dB** cả 3 cửa sổ (W1/W2/W3 dL=dR=0); PSNR inf (identical). start_time 0,978 cả hai (probe, không hardcode).
- **Ducking: ΔM1 −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246/247/248.** M0 −27,0915/−27,1391 (music alone = input −27,095 ✓); M1 duck −25,2974/−25,3200 vs off −24,0790/−24,0820. start_time 0,0 cả hai.
- **Audiomix 6-spec: cả 6 wav byte-identical postfix-241** (md5: pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5); start_time 0,0 cả 6.
- **1-clip R-240-1:** wav md5 `1b0e264c` — byte-identical oneclip248pf; timing đúng.
- **Preview đa-lá: aligned max |Δ| = 0,0157 dB — ĐẠT (≤0,1 dB)**, tái hiện postfix-241 (0,0138 dB), 242 (0,0128 dB), 243 (0,0120 dB), 244 (0,0148 dB), 245 (0,0130 dB), 246 (0,0140 dB), 247 (0,0126 dB), 248 (0,0139 dB). Per-window aligned: W1 +0,0060/−0,0106; W2 +0,0050/+0,0157; W3 +0,0138/+0,0106. Misaligned max 2,9165 dB (cùng cơ chế lệch cửa sổ).

### 3.10 F-249-P2-1 + (A)

**F-249-P2-1 (P2 TỰ BÁO — vi phạm gate DECODE, 1 file):** pan-c bắt đầu ~08:45:30Z (trong slot (A), gate CLEAR lúc bắt đầu); marker DECODE-MEASURING của P3 lên **08:46:05.311Z** giữa run; watcher bắt cờ đầu tiên 08:46:07.030Z; `pan249c-results.json` ghi **08:46:18.987Z — 13,7 s TRONG cửa S1** (08:46:05–08:49:07Z). P3 §13.1 xác nhận: file `round249-p2/pan249c-results-crosscheck.json` birth+mtime 08:46:18Z (btime giữ nguyên sau khi đổi tên). Pass c hạ xuống cross-check (tone max 0,049790 dB / vid max 0,069454 dB — chỉ tham chiếu, không phán xét); **chạy lại sạch sau GO 09:25:50Z: 09:26:50–09:27:46Z, PASS 5/5** (tone 0,045704 / vid 0,040309 dB — dùng cho verdict). Cùng lỗ hổng thiết kế như F-248-P2-1 (watcher chỉ ghi log, không kill run; `pan249.mjs`/`volkey249.mjs` ghi file vô điều kiện cuối run) — P2 đã vá bằng ghi có guard (`saveJsonGuarded`: kiểm lại marker trước khi ghi, in JSON ra stdout thay vì ghi nếu marker xuất hiện giữa run — `kfvol249-xcheck.mjs` đã có guard từ trước). Lỗ hổng vẫn tồn tại cho các script khác chưa có guard (xem §6). DECODE chain: 81 → 82 (1 vi phạm P2 đợt này; T56-249 tự báo F-249-T56-1: 4 file trong S1; T2 có 1 sự kiện mtime trong D1 — P3 §13 ghi nhận, parent phán).

**(A) — cơ chế ĐẠT lần 12, GIỮ:** slot (A) 08:35:51–08:45:51Z: P2 có 6 lần chạy nặng trong slot (render 6-spec + pan b/d/a + pan-c bắt đầu); marker DECODE đầu tiên của P3 08:46:05.311Z — **14 s SAU khi slot kết thúc** (mẫu 248: 11 s sau slot). Cơ chế ĐẠT lần 12 (P3 §13.1 xác nhận "(A): cơ chế ĐẠT lần 12"). Đồng hồ THEO DÕI → (A) không đủ cả hai tiêu chí; **(A) GIỮ làm quy tắc đứng.**

## 4. Đồng hồ — chi tiết ctMax / totalMs / frames (xem `clock249-results.txt`)

a wav 5,15/6,00/339; mp3 5,08/5,99/337; sweep 6,66/7,31/424; vid 4,38/5,04/284. b wav 3,85/6,06/248; mp3 3,09/6,00/205; sweep 3,96/7,32/268; vid 3,46/4,99/230. c wav 5,97/5,99/360; mp3 5,92/5,99/360; sweep 7,32/7,32/439; vid 4,93/4,99/297. d wav 4,28/6,00/298; mp3 4,13/5,99/276; sweep 5,07/7,36/329; vid 4,06/5,00/269. q1 wav 6,00/5,99/361; mp3 6,02/5,99/360; sweep 7,30/7,29/438; vid 4,97/4,99/300. q2 wav 4,58/6,04/276; mp3 6,02/5,99/360; sweep 6,23/7,33/359; vid 4,63/5,00/264. q3 wav 6,02/5,99/361; mp3 5,34/6,04/322; sweep 5,76/7,33/335; vid 4,05/4,99/243. q4 wav 5,41/5,99/333; mp3 5,38/5,99/333; sweep 6,82/7,31/416; vid 4,94/4,99/299. q5 wav 5,40/5,99/330; mp3 5,23/6,00/321; sweep 5,61/7,33/352; vid 4,61/4,99/280. q6 wav 4,73/6,00/299; mp3 5,48/6,00/336; sweep 6,78/7,30/413; vid 4,73/4,99/289. q7 wav 6,03/6,00/360; mp3 5,92/5,99/358; sweep 7,11/7,33/434; vid 4,68/4,99/293.

**24/44 case ≥0,90× ở pass a–d + q1–q7** (a 1 + b 0 + c 4 + d 0 + q1 4 + q2 2 + q3 1 + q4 3 + q5 2 + q6 3 + q7 4); 248: 4/16 ở a–d + q5/q7 yên 6/8.

## 5. Thay đổi code đợt này (fix bob — `media.ts` + test + build)

**File đổi (2 file, trong repo-1 — stage theo paths file, KHÔNG push):**

| file | thay đổi | md5 sau sửa |
|---|---|---|
| `apps/web/src/media.ts` | (1) Thêm `snapVideoFpsEstimateOrUndefined(fps)` — chỉ giữ fps khi snap về tốc độ chuẩn, ngoài cửa ±0,6 → `undefined` (fail-open); `probeVideoFps` dùng helper này ở cả 2 điểm chốt (timeout 900 ms + chốt sớm khi đủ cửa sổ 0,5 s). (2) Cập nhật doc `MediaItem.fps` + `probeVideoFps` + `fpsFromPresentedFrames` (ghi rõ KHÔNG dùng droppedVideoFrames — đo thật cho thấy đếm trùng). | xem paths file |
| `apps/web/src/media.fpsProbe94P2.test.ts` | (1) FakeVideo mô phỏng video bị bỏ frame (mỗi frame nguồn thứ 6 bị bỏ → mediaTime nhảy 2/30, ước lượng presented-only ~26fps). (2) 3 test mới: `fpsFromPresentedFrames` mẫu lệch = 26 (chỉ đếm presented); `snapVideoFpsEstimateOrUndefined`: 30 → 30, 29,7 → 29,97, 25,71/26/22 → undefined; `probeVideoFps` đo lệch ~26fps → undefined, đo đúng → 30. | xem paths file |

**Kiểm chứng code:** unit test `media.fpsProbe94P2.test.ts` — **PASS 12/12 FAIL 0** (9 cũ + 3 mới; chạy bằng esbuild bundle + node, 10:09:08Z). `npx tsc --noEmit -p apps/web/tsconfig.json` — **exit 0** (10:09:13Z). Vite build 10:10:28Z — `index-BCun97FM.js` (md5 `5ff27a83`, 1.800.423 B). **Lưu ý:** P2 build lại dist để fix có mặt trong bundle; dist trước đó (D12CiP6r) là build của P1-249 lúc 09:29Z. Fix bob đã xác minh end-to-end bằng probe lặp lại + MAE (xem §3.8) — không chỉ bằng unit test.

**Đường cụt đã thử và revert trong đợt (giữ lại làm bằng chứng, không còn trong code):** hiệu chỉnh droppedVideoFrames (cộng Δdropped vào Δpresented) — unit test 11/11 PASS với FakeVideo, nhưng đo thật trên Chromium detached cho fps 51,43 (gấp đôi) và field lật ngược; đã revert toàn bộ (cả code lẫn test) trước khi chốt fail-open. File `/tmp/diag-fps249.mjs` (chẩn đoán Playwright, ephemeral) giữ lại ở /tmp — không stage.

## 6. Gate — P2: 0 vi phạm W1, 1 vi phạm DECODE (tự báo F-249-P2-1)

- **Cửa DECODE của P3 (theo P3-249 LIMITS §13.1, P2 đối chiếu):** S1 smoke 08:46:05–08:49:07Z exit=0 (BOOT_NUM=208 đúng); D1 driver long 08:49:12–09:25:50Z exit=0 (5/5 OK att1); khe G1 08:49:07–08:49:12Z (5 s, không phải cửa). P2 chờ trong cửa (2 vòng chờ 25 phút), không ghi/không chạy nặng trong cửa — trừ 1 lần ghi pan-c lọt S1 (F-249-P2-1, xem §3.10).
- **Quét cửa DECODE của P3 (P2 đối chiếu):** S1: 6 file ngoài round249-p3 (T8×1, **P2×1** — `pan249c-results-crosscheck.json` birth+mtime 08:46:18Z = lần ghi F-249-P2-1, T56×4 — F-249-T56-1 tự báo); D1: 1 sự kiện mtime (T2 `blind249-gen.log` 09:04:46Z); repo-1: 0 file trong cửa. P3 chỉ ghi nhận sự kiện, không gán số vi phạm — parent phán (tiền lệ 241–248).
- **Cửa W1:** P2 KHÔNG gặp cửa W1 nào trong cả đợt — mọi lần kiểm gate của P2 (trước mỗi lần ghi/chạy nặng, từ 08:42Z đến 10:16Z) đều CLEAR ("sach (3 W1 + 4 DECODE vang)"); P3: "KHÔNG CÓ cửa nào P3 gặp"; **T4-249 CHƯA NỘP lúc P2 viết LIMITS này** nên P2 không xác nhận toàn đợt về W1 — parent/T10 đối chiếu T4 khi T4 nộp (cùng lưu ý như P3 §13.1). P2: 0 vi phạm W1.
- **DECODE chain: 81 → 82** (1 vi phạm P2 đợt này). **W1 0-vi-phạm chain: GIỮ 0** (P2 không vi phạm W1; P1-248 vi phạm W1 2 cửa đợt 248 — chain W1 tính theo P2? Ghi rõ: chuỗi 0-vi-phạm W1 CỦA P2 giữ 0; parent phán chuỗi chung).
- **Kỷ luật gate của P2 đợt này:** kiểm gate TRỰC TIẾP trước mỗi lần ghi/chạy nặng (không pipe qua tail/head với `&&` — bài học F-248-P1-2/3); watcher `run-heavy249.sh` + `watch-flag249.sh` chạy kèm mọi lần chạy nặng; 0 cờ watcher nào xuất hiện trong các log còn lại (lưu ý: thư mục log watcher `/tmp/round249-p2/` BIẾN MẤT trong khoảng 09:55–09:58Z — sau gate pf-preview 09:55:00Z, trước gate bob 09:58:06Z; nguyên nhân chưa rõ — có thể dọn /tmp hoặc cleanup của script bob (VITE_CFG_DIR cũng đặt ở đó); gate không bị ảnh hưởng vì marker sống ở chỗ khác; P2 ghi nhận làm dị thường, không suy đoán).

## 7. Nợ + đề xuất cho parent (chờ quyết ở §14.2)

1. **F-243-P2-1 — P2 ĐỀ XUẤT MỞ LẠI (parent quyết):** kfvol run 2 vượt tiêu chí riêng 0,0885 dB (W1 R −0,0885). Kèm đề xuất xem lại tiêu chí: W1 chứa ramp khởi động, Δ dao động tự nhiên 0,002–0,098 dB (cả P1 cũng đo −0,098…−0,002) — tiêu chí 0,049 dB nằm trong dải nhiễu. Lựa chọn: (a) ghi F và giữ tiêu chí; (b) nới tiêu chí W1; (c) loại W1 khỏi tiêu chí riêng (chỉ phán W2–W5).
2. **Volkey A 8/8 ĐẠT — parent xác nhận verdict + chuỗi:** không lặp F-248-P2-2; biên mỏng nhất 0,016 dB (run 4). Chữ ký trễ gain ~40–80 ms đã chẩn đoán xong — có giao luồng sở hữu giảm trễ (analyser buffer/rAF) hay giữ làm nhiễu đo chấp nhận được?
3. **Bob fix — parent chấp nhận fail-open?** Fix đã xác minh (36/36 seek, MAE t=1,0 tốt hơn). Nợ tiếp: retry probe 1 lần khi đo lệch (đo lại cửa sổ 0,5 s khi ước lượng ngoài cửa snap — có thể lấy lại fps 30 khi tải thoáng) — P2 chưa làm trong đợt này (hết giờ), đề xuất cho đợt sau.
4. **F-249-P2-1 — parent ghi F (vi phạm DECODE 1 file trong S1, P2 tự báo; P3 §13 xác nhận).** Đã vá guard trong pan/volkey script; lỗ hổng watcher-chỉ-log vẫn còn cho các script khác.
5. **Đồng hồ THEO DÕI (1/3 pass yên 4/4) — giữ chuẩn (ii) + warmup ≥300.** Không thay đổi chuẩn đợt này.
6. **(A) GIỮ** (cơ chế ĐẠT lần 12 + đồng hồ THEO DÕI).
7. **Dị thường `/tmp/round249-p2/` biến mất (09:55–09:58Z)** — parent/T10 kiểm tra có tiến trình nào dọn /tmp giữa đợt không (watcher log các run sau 09:55Z mất; gate không ảnh hưởng).

## 8. Workdir + file inventory

- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round249-p2/` — script: `pan249.mjs`, `render249.mjs`, `render249-vk.mjs`, `render249-kfvol-xcheck.mjs`, `volkey249.mjs`, `volkey249-gains.ts/.json`, `volkey249-dense.py`, `kfvol249-xcheck.mjs`, `kfvol249-xcheck-analyze.py`, `kfvol249-xcheck-analyze-run1.py`, `analyze249.py`, `max249.py`, `warmup249.py`, `clock249.py`, `gate249.sh`, `watch-flag249.sh`, `run-heavy249.sh`, `probe249.py`, `rms249.py`, `bob249.mjs`, `bob249-mae.py`; kết quả JSON: `pan249a/b/c/d/q1/q2/q3/q4/q5/q6/q7-results.json`, `pan249c-results-crosscheck.json` (tainted), `render249-results.json`, `render249-vk-results.json`, `render249-kfvol-xcheck-results.json`, `volkey249-preview-run1/2/3/4/5/6/7/8.json`, `volkey249-preview.json` (= run8), `kfvol249-xcheck-results-run1/2.json`, `kfvol249-xcheck-results.json` (= run2, đã xóa bản sao tạm sau khi phân tích); phân tích: `analyze249-results.txt`, `max249-results.txt`, `warmup249-results.txt`, `clock249-results.txt`, `volkey249-analyze-run1/2/3/4/5/6/7/8.txt`, `volkey249-dense.txt`, `kfvol249-analyze-run1/2.txt`; probe: `probe249-6spec.txt`, `probe249-rvk-kfvol.txt`; bob: `bob/bob249-results.json`, `bob/bob249-mae-results.json`, `bob/*.rgb` (36 snap), `bob/bob-chrome.log`, `bob/bob-vite.log`; `media/`, `out/` (mp4/wav render).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round249-p2-postfix/` — `measure249pf-ab-results.json`, `render249pf-duck-results.json`, `render249pf-results.json`, `render249pf-1clip-results.json`, `preview249pf-results.json`, `out/` (flat240/nested240/duck240/oneclip249pf mp4+wav, r249-* wav).
- Thời gian các phép đo của P2 (giờ Z 07/12/2026): render 6-spec 08:42:23–08:42:39; pan b 08:42:55–08:43:49, d 08:43:51–08:44:39, a 08:44:41–08:45:28, c tainted ~08:45:30–08:46:19 (F-249-P2-1); chờ DECODE 08:46–09:25; pan-c chạy lại 09:26:50–09:27:46; render rvk/kfvol 09:27:50–09:27:56; volkey run 1–8 09:28:08–09:44:27; kfvol run 1–2 09:44:46–09:45:53; q1–q7 09:47:20–09:52:57; postfix 09:53:15–09:55:00; bob run 1 09:57:26–09:58:06; chẩn đoán fps + fix + unit test + tsc + build 09:58–10:10; bob-fix 10:05:11–10:06:02 (SỐ ĐO SAI — dropped correction, đã revert); bob-fix2 10:10:31–10:11:21; MAE lại ~10:13; phân tích + LIMITS 10:13–10:17. Tất cả trên boot #208 (reboot xảy ra TRƯỚC khi mở đợt, không ảnh hưởng phép đo nào).
