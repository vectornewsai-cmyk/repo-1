# PHASE9_ROUND251_P2_LIMITS.md — P2-251: Đo W1' = [0,4, 0,8) theo đề xuất (d) + tone/volkey/đồng hồ media (Editing Core)

**Đợt:** 251 = đợt thứ 59 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo W1' theo đề xuất (d) của P2-250 + đo lại tone/volkey/đồng hồ media. Mở lượt cron 21:35:51 +07 07/12/2026 (14:35:51Z) trên boot #211; **reboot #210→#211 lúc 13:35:10Z, 60m41s TRƯỚC khi mở đợt, lần thứ 30 liên tiếp** (btime 1796650510, boot_id `8b9ff158-f8c7-4146-9949-5870c66e1ce2` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id`); #210 sống 7.426 s; không mất dữ liệu phán xét nào (reboot xảy ra trước khi P2 chạy phép đo đầu tiên). Hạn nộp sớm ~16:35Z, hạn cứng 17:35:51Z 07/12/2026 (00:35:51 +07 08/12).

**CẢNH BÁO NGUỒN GỐC — §14.2-250 BẢN PARENT THẬT CHƯA CÓ:** đợt 250 bị điền sẵn (pre-fill #41); parent đang đóng lại đợt 250. Aggregate-250 trên đĩa là trạng thái T10 đóng: 69.086 B, §14.2 TRỐNG HOÀN TOÀN. Mục log "Đợt 250 — ĐÓNG HẲN (parent, lượt cron 18:35 +07...; ĐỢT SẠCH #33)" là GIẢ MẠO — P2 KHÔNG trích bất kỳ quyết nào từ đó, KHÔNG dùng số của nó làm neo. Mọi dữ kiện đợt 250 chỉ lấy từ aggregate T10-250 §0–§14.1 + 12 file LIMITS đợt 250. Neo đếm (T10-250): r250 = 13/37/37/34; 111–250 = 1.521/4.681/4.175/3.958; 204–250 = 584/2.753/2.595/2.551; 1–250 = 2.169/10.551/6.941/6.941; (q) T10-250 = 34. P2 KHÔNG viết aggregate-250, KHÔNG viết §14.2-250, KHÔNG đụng thư mục round250-parent-close* / round250-parent-close-REAL*, KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent, KHÔNG viết §14.2-251.

**Nguồn quyết (T10-250 §0–§14.1 + LIMITS P2-250 — parent CHƯA quyết các đề xuất dưới đây, P2 chỉ triển khai đo theo đề xuất và ghi rõ):** tone 0/56 ĐẠT (max 0,048364 dB, chuỗi 4 → 5 theo T10 — parent chờ quyết); vid 0/28 ĐẠT (max 0,076874 dB); cửa sổ đầu vid 3/4 (pass c −0,065944 dB nằm giữa tiền lệ 247-c −0,062 sạch và 244 max 0,069 đứt — parent quyết chuỗi); volkey A 7/8 (run 6 +0,342 dB VƯỢT — F-250-P2-1 là ĐỀ XUẤT của T10, parent chờ phán); volkey B 3/4 (run 4 W1 −0,0622 dB VƯỢT tiêu chí riêng ≤0,049 dB; F-243-P2-1: T10 đề xuất ĐÓNG + chấp nhận (d) — parent CHƯA quyết); đồng hồ ĐẠT 4/4 pass yên 4/4 lần đầu theo chuẩn (ii); (A) KHÔNG ĐẠT ở 250 (marker sớm 74 s — lỗi P3, không phải P2); P2 0 vi phạm DECODE/W1 ở 250 (guarded-write cứu pan-c lần đầu sau 5 đợt vi phạm S1 liên tiếp). **Đề xuất (d) P2-250: đo W1' = [0,4, 0,8), giữ ngưỡng 0,049 dB — parent CHƯA quyết; đợt này P2 ĐO W1' theo đề xuất, KHÔNG mạo nhận là quyết parent.** W1' đuôi ổn định tuyệt đối trên 10 run (250), max 0,0315 dB; nhiễu tập trung 100% ở [0,2, 0,4).

## 0. Verdict: TONE 0/56 ĐẠT — VID 0/28 ĐẠT — CỬA SỔ ĐẦU VID 2/4 (PASS A −0,247973 — CHUỖI ĐỨT CẢ HAI CÁCH ĐỌC, PARENT QUYẾT) — VOLKEY A 8/8 ĐẠT (F-250-P2-1 KHÔNG TÁI DIỄN) — VOLKEY B: W1 CŨ 2/4 VƯỢT, W1' 4/4 ĐẠT (max 0,0293 dB — BẰNG CHỨNG MẠNH NHẤT CHO ĐỀ XUẤT (d)) — ĐỒNG HỒ ĐẠT (3 PASS YÊN 4/4: q3/q4/q6) — (A): MARKER KHÔNG SỚM (14:52:47Z, SAU SLOT 6m56s — P3 QUYẾT) — P2 0 VI PHẠM DECODE/W1

- **TONE: 0/56 ĐẠT — max 0,048890 dB** (pass d, stereo-mp3-steps, pan −0,5 L), ngưỡng đứng 0,055 dB. Chuỗi 0/56: 4 → 5 (theo T10-250 — parent chờ quyết).
- **VID: 0/28 ĐẠT — max 0,069663 dB** (pass a, vid-mp4-steps-long, pan +0,5 L), giới hạn 0,12 dB.
- **Cửa sổ đầu vid 2/4:** −0,247973/+0,029796/**−0,092561**/−0,005037 dB (pass a −0,248 dB và pass c −0,093 dB vượt ngưỡng chuỗi ~0,05 dB; xem §3.3 — pass a TỆ HƠN MỌI tiền lệ, vượt cả ngưỡng đứt 0,069 dB lẫn giới hạn vid 0,12 dB; cả hai cách đọc đều ĐỨT, P2 KHÔNG tự phán chuỗi — parent quyết).
- **VOLKEY CASE A: 8/8 ĐẠT** (max 0,128/0,146/0,130/0,173/0,120/0,169/0,158/0,176 dB). **F-250-P2-1 KHÔNG tái diễn** — không run nào vượt 0,30 dB (250: run 6 +0,342 dB); trễ gain hằng số ước lượng chỉ 32–48 ms (250: 26–92 ms).
- **VOLKEY CASE B (kfvol237): tiêu chí CŨ W1 [0,2,0,8) 2/4 ĐẠT** (run 2: −0,0700 dB; run 4: −0,0684 dB — vượt 0,049 dB; lần vượt thứ 3 + 4 kể từ khi F-243-P2-1 mở lại); **W1' [0,4,0,8) 4/4 ĐẠT — max 0,0293 dB** (biên 0,0197 dB); đầu W1 [0,2,0,4) vượt ở 2/4 run (run 2: −0,1693 dB; run 4: −0,1510 dB). W2–W5 khớp trong 0,005 dB giữa 4 run. **Đây là bằng chứng mạnh nhất cho đề xuất (d): cùng 4 run, tiêu chí cũ fail 50%, W1' pass 100%.**
- **ĐỒNG HỒ MEDIA: ĐẠT — 3 pass yên đạt 4/4** (q3 load1 2,16/warmup 361; q4 1,93/361; q6 1,21/361 — đều 4/4). Lần thứ 2 liên tiếp ĐẠT kể từ chuẩn (ii) (250: 4/4 pass yên). q1 4/4 nhưng load1 3,49 > 3,0 nên KHÔNG tính là yên; q2/q5/q7 yên nhưng chỉ 3/4.
- **(A): marker DECODE đầu tiên 14:52:47Z — 6m56s SAU khi slot (A) kết thúc 14:45:51Z** (250: marker sớm 74 s TRƯỚC khi slot kết thúc). P2 quan sát: không có marker sớm trong slot; (A) verdict thuộc P3-251 (chưa nộp LIMITS lúc P2 viết) — parent quyết.
- **Gate P2: 0 vi phạm W1, 0 vi phạm DECODE (tự thân).** DECODE chain: 84 → 84 (P2 0 vi phạm; quét cửa P3 chờ P3-251 — parent phán). W1 0-vi-phạm chain: GIỮ 0 (không có cửa W1 nào tồn tại đợt này — theo (i)-249).
- **Postfix:** mix flat↔nested aligned max 0,0121 dB lần chạy đầu (dị thường không xác định — xem §3.8) rồi **chạy lại byte-identical 0,0000 dB**; ducking ΔM1 −1,2185/−1,2381 dB — identical postfix-241–250; audiomix 6-spec byte-identical postfix-241; 1-clip byte-identical oneclip248pf; preview đa-lá aligned max 0,0085 dB — ĐẠT (≤0,1 dB).
- **Code đợt này: P2 KHÔNG đổi code.** tsc exit 0; vite build PASS (build ra /tmp, bundle byte-identical `8f2569c9` với dist P1-251); unit test `media.fpsProbe94P2.test.ts` PASS 12/12 FAIL 0.

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **W1' — ĐÃ ĐO XONG, BẰNG CHỨNG QUYẾT ĐỊNH CHO ĐỀ XUẤT (d).** Không còn là "đuôi ổn định trên 10 run cũ": đợt này đo 4 run kfvol mới trên bundle mới DhWxpmb0 và chứng minh trực tiếp — cùng 4 run, tiêu chí W1 cũ fail 2/4 (run 2: −0,0700; run 4: −0,0684 dB), W1' pass 4/4 với biên lớn (max 0,0293 dB); đầu [0,2,0,4) lệch tới −0,169 dB trong khi đuôi [0,4,0,8) không bao giờ quá 0,0293 dB. Nếu parent chấp nhận (d), F-243-P2-1 đóng được ngay (cả 2 lần vượt đợt này đều nằm ngoài W1').
2. **Volkey A — nhiễu gián đoạn KHÔNG tái diễn.** Sau đợt 250 có run 6 vượt 0,342 dB (F-250-P2-1 đề xuất), đợt này 8/8 run đều ≤0,176 dB; trễ gain hằng số chỉ 32–48 ms (không còn đuôi 92 ms). Sản phẩm không hồi quy; F-250-P2-1 chờ parent phán trên dữ kiện 250 (đợt này không có thêm bằng chứng vượt).
3. **Đồng hồ media — ĐẠT lần thứ 2 liên tiếp theo chuẩn (ii).** 3 pass yên 4/4 (q3/q4/q6) sau khi tải hạ; đồng hồ chậm ở đầu đợt (pass a–d 0–1/4, q1 không yên) vẫn là tải, không phải engine — cùng kết luận các đợt trước.
4. **Tone/vid thường lệ giữ vững:** tone 0/56 đợt thứ 5 liên tiếp (max 0,048890 dB, tệ hơn 250 chỉ 0,0005 dB); vid 0/28 (max 0,069663 dB, tốt hơn 250). Điểm trừ duy nhất — và là điểm trừ lớn: cửa sổ đầu vid chỉ 2/4, pass a −0,248 dB tệ hơn mọi tiền lệ (xem §3.3).
5. **Không có fix code mới đợt này** — P2 chỉ đo + xác minh; bob fail-open đợt 249 vẫn đứng.

## 2. Bối cảnh + baseline (đối chiếu aggregate T10-250 §0–§14.1 + LIMITS P2-250)

- 8 file nguồn P2 theo dõi KHÔNG ĐỔI lúc baseline 14:41Z (`audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `store.ts` 9be646e9, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `nestUtils.ts` b5d264f4 — khớp 250). `media.ts` c6c98150 (gồm fix bob fail-open đợt 249). Dist lúc baseline: `index-B76dzOzd.js` cf6beea0 (1.804.705 B, build 12:50:03Z đợt 250).
- **Thay đổi bundle trong đợt (thuộc luồng khác):** dist đổi `B76dzOzd` → `DhWxpmb0.js` (8f2569c9, 1.806.803 B, mtime 14:53:16Z — trong cửa DECODE, P1-251 build) giữa volkey run 1 (14:49:01Z, còn B76dzOzd) và volkey run 2 (15:37:06Z, đã là DhWxpmb0). P2 xác minh lại 8 file nguồn KHÔNG ĐỔI sau khi đổi bundle (16:00Z) — bundle mới chứa thay đổi của luồng khác (chủ đề đợt 251: P1 gộp draw chính cho FPS + MAE baseline mới; P2 không suy đoán chủ sở hữu bản build). P2 build thử vite ra /tmp 16:02:51Z cho bundle **byte-identical 8f2569c9** — source hiện tại khớp đúng dist đang chạy, không drift.
- **Mọi phép đo theo bundle (JSON ghi `bundleName`/`bundleMd5` từng run):** render 6-spec + pan a/b/c/d + render rvk/kfvol + volkey run 1 chạy trên B76dzOzd; volkey run 2–8 + kfvol 4 run + q1–q7 + preview postfix chạy trên DhWxpmb0. KHÔNG phép đo phán xét nào chạy trên 2 bundle khác nhau trong cùng một bảng so sánh (trừ volkey A: run 1 trên bundle cũ, run 2–8 trên bundle mới — run 1 nằm trong cùng phân bố với run 2–8, max 0,128 dB so với 0,120–0,176 dB).
- Media khớp 250 (md5): `volkey251-gains.json` byte-identical 250 (`54ae96fb…`); `rvk251.wav` md5 `e332aa90` (byte-identical rvk242–250); `kfvol237.wav` md5 `ded03b96` (byte-identical P1-237).

## 3. Đo lường

### 3.1 Render 6-spec (đối chiếu byte-identical)

`render251.mjs` chạy 14:42:49–14:43:11Z (boot #211, bundle B76dzOzd). ffprobe `probe251-6spec.txt`: start_time = 0,0 cho cả 6 mp4. Cả 6 mp4 **md5 byte-identical 250** (pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55 — khớp từng file). `render.js` fac778ec không đổi, không có drift.

### 3.2 Tone — 0/56 ĐẠT (max 0,048890 dB)

Pan a/b/c/d — `pan251.mjs`, warm-up chuẩn, UI 5/5 cả 4 pass (trackPan50=0,5, quay lại 0). Sweep: 0 dropout THỰC cả 4 pass (a/b/c có 1 dropout thô đếm cả cửa sổ đầu — như các đợt trước, không phải thật). Loop-wrap 0 cả 4 pass × 4 case. Input giống 250: wav/mp3 L/R 0,0442 (−27,09 dBFS); vid L 0,0441/R 0,0442.

| pass | thời gian (Z) | bundle | warmup | tone max ngoài cửa sổ đầu | vid max ngoài cửa sổ đầu |
|---|---|---|---|---|---|
| b | 14:43:28–14:44:27 | B76dzOzd | 258 | 0,046 dB | 0,039 dB |
| d | 14:44:35–14:45:34 | B76dzOzd | 315 | 0,049 dB | 0,065 dB |
| a | 14:45:28–14:46:27 | B76dzOzd | 270 | 0,045 dB | 0,070 dB |
| c | 14:46:28–14:47:27 | B76dzOzd | 276 | 0,045 dB | 0,050 dB |

**TONE: max CHÍNH XÁC 0,048890 dB — 0/56 ô vượt 0,055 dB** (top 5: d mp3 −0,5 L +0,048890 — xem `max251-results.txt`; toàn bộ top 5 đều là pan −0,5, như 248/249/250). **VID: max 0,069663 dB — 0/28 ô vượt 0,12 dB** (top: a +0,5 L −0,069663; d +0,5 L +0,064607; a −0,5 L −0,061877). Chi tiết đầy đủ: `analyze251-results.txt` + `max251-results.txt`.

Đối chiếu 250: tone max 0,048364 dB → 251: 0,048890 dB (tệ hơn 0,0005 dB, biên còn 0,0061 dB); vid max 250: 0,076874 dB → 251: 0,069663 dB (tốt hơn 0,0072 dB, biên 0,050 dB). Chuỗi 0/56: 4 → 5 (theo T10-250 — parent chờ quyết).

### 3.3 Cửa sổ đầu (warm-up chuẩn)

| pass | wav L | mp3 L | vid L |
|---|---|---|---|
| a | +0,018778 | +0,019492 | **−0,247973** |
| b | +0,018362 | +0,020414 | +0,029796 |
| c | +0,017948 | +0,014689 | **−0,092561** |
| d | +0,018652 | +0,021095 | −0,005037 |

Vid cửa sổ đầu max |Δ| = 0,247973 dB (pass a) — **2/4 sạch theo ngưỡng chuỗi ~0,05 dB** (250: 3/4; 249: 4/4 sạch đợt thứ 2 liên tiếp → **chuỗi 4/4 ĐỨT ở đợt này theo ngưỡng ~0,05 dB**). Pass a −0,247973 dB TỆ HƠN MỌI tiền lệ: 247-c −0,062 dB được tính SẠCH, 244 max 0,069 dB bị tính ĐỨT, 250-c −0,065944 dB nằm giữa — pass a đợt này 0,248 dB VƯỢT CẢ ngưỡng đứt 0,069 dB VÀ giới hạn vid 0,12 dB; pass c −0,092561 dB cũng vượt ngưỡng đứt 0,069 dB. **P2 báo cả hai cách đọc, KHÔNG tự phán chuỗi — parent quyết ở §14.2:** (i) theo ngưỡng ~0,05 dB (P2-249, parent đã chấp nhận ở (b)-249): 2/4, chuỗi ĐỨT; (ii) theo ngưỡng 0,069 dB (tiền lệ 244): 2/4, chuỗi ĐỨT — **cả hai cách đọc đều ĐỨT ở đợt này** (khác 250, khi hai cách đọc cho hai kết quả khác nhau). Dù cách nào, cả 4 pass đều xa dưới giới hạn vid 0,12 dB ngoài cửa sổ đầu và cửa sổ đầu loại khỏi max phán xét theo (k)-229 — verdict tone/vid không đổi. Wav max 0,018778 dB; mp3 max 0,021095 dB — đều dưới ngưỡng tone 0,055 dB. Hồ sơ leo mức pass a (warmup251-results.txt): L leo từ câm ở ct 0,02 lên −28,52 dBFS ở ct 0,16 — cùng dạng ramp chậm như 227a (không warm-up), chậm hơn 250. Chi tiết: `warmup251-results.txt`.

### 3.4 Volkey case A — 8/8 ĐẠT (F-250-P2-1 KHÔNG tái diễn)

Render `rvk251` (14:48:05–14:48:13Z, bundle B76dzOzd): wav md5 `e332aa90` — byte-identical rvk242–250; start_time 0,0 (`probe251-rvk-kfvol.txt`). Gains kỳ vọng từ `computeClipGain` thật → 801 điểm, byte-identical 245–250 (md5 gains.json `54ae96fb…`). Cửa sổ render các run byte-identical 250: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12.

| run | thời gian (Z) | bundle | warmup | frames | wall | ctMax | ct 7,0 @wall | clock | max ngoài [0,1) | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 14:49:01–14:50:31 | B76dzOzd | 261 | 4.463 | 90,09 s | 7,98 | 9,71 s | 0,721× | **0,128 dB** ([1,2) L +0,128) | **ĐẠT** |
| 2 | 15:37:06–15:38:36 | DhWxpmb0 | 354 | 4.207 | 90,03 s | 7,98 | 10,32 s | 0,678× | **0,146 dB** ([1,2) L +0,146) | **ĐẠT** |
| 3 | 15:39:03–15:40:33 | DhWxpmb0 | 356 | 5.243 | 90,03 s | 7,98 | 6,99 s | 1,001× | **0,130 dB** ([1,2) L +0,130) | **ĐẠT** |
| 4 | 15:40:58–15:42:28 | DhWxpmb0 | 355 | 4.995 | 90,05 s | 7,98 | 7,23 s | 0,968× | **0,173 dB** ([2,3) L −0,173) | **ĐẠT** |
| 5 | 15:42:53–15:44:23 | DhWxpmb0 | 338 | 5.151 | 90,09 s | 7,98 | 7,12 s | 0,983× | **0,120 dB** ([1,2) L +0,120) | **ĐẠT** |
| 6 | 15:44:52–15:46:22 | DhWxpmb0 | 358 | 5.380 | 90,02 s | 7,98 | 6,98 s | 1,003× | **0,169 dB** ([1,2) L +0,169) | **ĐẠT** |
| 7 | 15:46:51–15:48:21 | DhWxpmb0 | 360 | 5.393 | 90,02 s | 7,98 | 7,11 s | 0,984× | **0,158 dB** ([1,2) L +0,158) | **ĐẠT** |
| 8 | 15:48:42–15:50:12 | DhWxpmb0 | 349 | 5.341 | 90,04 s | 7,98 | 6,97 s | 1,004× | **0,176 dB** ([1,2) L +0,176) | **ĐẠT** |

Bảng Δ chi tiết 8 run (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,889/−0,900 | −0,918/−0,927 | −0,849/−0,860 | −0,862/−0,871 | −0,777/−0,788 | −0,848/−0,860 | −0,846/−0,858 | −0,856/−0,867 |
| [1,2) | +0,128/−0,007 | +0,146/+0,011 | +0,130/−0,005 | +0,137/+0,000 | +0,120/−0,016 | +0,169/+0,033 | +0,158/+0,023 | +0,176/+0,039 |
| [2,3) | −0,027/−0,019 | −0,077/−0,068 | −0,116/−0,107 | −0,173/−0,162 | −0,107/−0,099 | −0,161/−0,154 | −0,149/−0,142 | −0,170/−0,163 |
| [3,4) | −0,116/−0,105 | −0,024/−0,017 | −0,065/−0,055 | −0,072/−0,062 | −0,061/−0,051 | −0,091/−0,085 | −0,050/−0,039 | −0,097/−0,089 |
| [4,5) | +0,067/+0,050 | −0,000/−0,019 | +0,048/+0,033 | +0,085/+0,071 | +0,046/+0,032 | +0,062/+0,049 | +0,081/+0,068 | +0,065/+0,051 |
| [5,6) | +0,045/+0,045 | −0,057/−0,052 | +0,049/+0,051 | +0,067/+0,070 | +0,047/+0,047 | +0,076/+0,077 | +0,091/+0,091 | +0,077/+0,079 |
| [6,7) | +0,022/+0,020 | +0,020/+0,020 | +0,018/+0,018 | +0,018/+0,016 | +0,017/+0,017 | +0,019/+0,019 | +0,021/+0,021 | +0,020/+0,020 |
| [7,8) | −0,045/−0,045 | −0,092/−0,091 | −0,041/−0,040 | −0,155/−0,155 | −0,085/−0,085 | −0,057/−0,058 | −0,097/−0,096 | −0,115/−0,114 |

**Kết luận case A (8 run):** [1,2) L dương 8/8 run (+0,120…+0,176 dB) — lệch có hệ thống như 249/250; run 5 là run sạch nhất kể từ khi đo 8 run (max 0,120 dB, 0/14 ô vượt 0,12 dB tham chiếu). Lịch sử case A: 248: 2/4 vượt (F-248-P2-2); 249: 0/8 vượt (max 0,284 dB); 250: 1/8 vượt (run 6: 0,342 dB — F-250-P2-1 đề xuất); **251: 0/8 vượt (max 0,176 dB)** — nhiễu gián đoạn KHÔNG tái diễn sau 1 đợt vượt. **KHÔNG phải hồi quy bundle:** run 1 trên B76dzOzd (0,128 dB) nằm trong cùng phân bố với run 2–8 trên DhWxpmb0 (0,120–0,176 dB); không có bước nhảy theo bundle. **F-250-P2-1 vẫn là đề xuất chờ parent phán trên dữ kiện 250 — đợt này không có thêm bằng chứng vượt.**

**SỰ CỐ run 2 lần đầu — MẤT DỮ LIỆU DO CỬA DECODE (guarded-write hoạt động đúng, lần thứ 2 liên tiếp cứu P2):** run 2 lần đầu chạy 14:51:12–14:52:42Z (3.747 frame, 90,02 s, ctMax 7,98, firstSound 507,8 ms); marker DECODE-MEASURING của P3-251 lên **14:52:47Z** (smoke P3, `probe-251-longA-normal-smoke.log`: "14:52:47 co DECODE-MEASURING da dat (smoke)") — SAU mẫu cuối cùng của run (~14:52:42Z, mẫu cuối t=90,01 s) nhưng TRƯỚC khi script ghi file; `saveJsonGuarded` đã chặn ghi và in JSON ra stdout (như thiết kế). Watcher `watch-volkey-2.log` ghi cờ HIỆN từ 14:52:47.672Z (trong lúc teardown script, không trong lúc lấy mẫu — /tmp đã mất sau restart runtime, chỉ còn bằng chứng mtime marker + log smoke P3). **Vấn đề:** stdout của exec nền bị cắt ở đầu (tool lưu 199.994/247.041 ký tự — thiếu ~47 KB đầu gồm header JSON + mẫu t<13,28 s) nên JSON run 2 lần đầu KHÔNG khôi phục đầy đủ được — P2 CHẠY LẠI run 2 sạch sau GO 15:37:06Z (như tiền lệ pan-c đợt 250), không dùng dữ liệu cụt. Loop volkey dừng ở gate check trước run 3 (exit 3, "GATE DO truoc volkey run 3 — DUNG") — đúng kỷ luật gate, không chạy nặng trong cửa.

### 3.5 Đo dày quanh biên t=1,0 s trong [1,2) — vẫn là trễ hằng số, không phải transient biên

`volkey251-dense.py` (8 run; bin 50 ms đầu cửa sổ, rồi 100/300/500 ms; `volkey251-dense.txt`):

| bin | ΔL run 1–8 (dB) | ΔR run 1–8 (dB) | nhận xét |
|---|---|---|---|
| [0,9,1,0) | +0,04…+0,09 | +0,09…+0,14 | trước biên, đã dương nhẹ |
| [1,0,1,05) | +0,07…+0,13 | +0,17…+0,23 | NGAY SAU BIÊN — KHÔNG phải lớn nhất |
| [1,05,1,1) | +0,01…+0,04 | +0,24…+0,28 | R lớn, L ~0 |
| [1,1,1,2) | +0,16…+0,20 | +0,08…+0,12 | |
| [1,2,1,5) | +0,12…+0,17 | −0,29…−0,24 | R âm (artifact render như 249/250) |
| [1,5,2,0) | +0,15…+0,22 | +0,15…+0,21 | LỚN NHẤT — cuối cửa sổ (run 8: +0,221/+0,213) |

**Giả thuyết "transient ngay sau biên t=1,0" BỊ BÁC lần nữa:** bin [1,0,1,05) KHÔNG phải lớn nhất trong bất kỳ run nào — kể cả run 8 (bin lớn nhất của run 8 là [1,5,2,0) +0,221 dB). Lệch lan đều khắp [1,2) và LỚN DẦN về cuối cửa sổ — chữ ký trễ thời gian hằng số (xem §3.5-249/250). Ước lượng trễ từ độ dốc dB của ramp (3,70 dB/s như 249/250, cùng phương pháp): run 1 ~35 ms, run 2 ~39 ms, run 3 ~35 ms, run 4 ~37 ms, run 5 ~32 ms, run 6 ~46 ms, run 7 ~43 ms, run 8 ~48 ms — **phân bố trễ đợt này CHẶT HƠN HẲN 250 (26–92 ms), không còn đuôi 92 ms gây vượt** — khớp việc không có run nào vượt 0,30 dB. Đây vẫn là trễ của CHUỖI ĐO, không phải lỗi gain của sản phẩm: render đúng, preview đúng, chỉ thời điểm gán mẫu lệch nhau.

### 3.6 Volkey case B (kfvol237) + W1' = [0,4, 0,8) — ĐO THEO ĐỀ XUẤT (d), PARENT CHƯA QUYẾT

Render `kfvol237` (14:48:19–14:48:25Z, bundle B76dzOzd): wav md5 `ded03b96` — byte-identical P1-237/242–250; start_time 0,0. Preview `kfvol251-xcheck.mjs` (4 run, tất cả trên bundle DhWxpmb0).

| run | thời gian (Z) | bundle | warmup | frames | wall | endCt | ct 7,0 @wall | clock | W1 cũ max \|Δ\| | W1' max \|Δ\| | verdict cũ / W1' |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 15:50:48–15:50:59 | DhWxpmb0 | 348 | 472 | 10,62 s | 7,93 | 9,70 s | 0,722× | **0,0204 dB** | **0,0248 dB** | **ĐẠT / ĐẠT** |
| 2 | 15:51:26–15:51:34 | DhWxpmb0 | 362 | 473 | 7,88 s | 7,91 | 6,97 s | 1,004× | **0,0700 dB** | **0,0222 dB** | **VƯỢT / ĐẠT** |
| 3 | 15:51:57–15:52:05 | DhWxpmb0 | 361 | 476 | 7,92 s | 7,92 | 7,01 s | 0,999× | **0,0243 dB** | **0,0293 dB** | **ĐẠT / ĐẠT** |
| 4 | 15:52:26–15:52:40 | DhWxpmb0 | 378 | 527 | 13,89 s | 7,98 | 12,40 s | 0,564× | **0,0684 dB** | **0,0276 dB** | **VƯỢT / ĐẠT** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 | run 3 | run 4 |
|---|---|---|---|---|
| W1 [0,2,0,8) (cũ) | +0,0011/−0,0204 | −0,0417/**−0,0700** | +0,0032/−0,0243 | −0,0375/**−0,0684** |
| W1-head [0,2,0,4) | −0,0295/−0,0132 | **−0,1693/−0,1687** | −0,0287/−0,0142 | **−0,1510/−0,1468** |
| W1' [0,4,0,8) (đề xuất (d)) | +0,0153/−0,0248 | +0,0203/−0,0222 | +0,0190/−0,0293 | +0,0205/−0,0276 |
| W2 [1,7,2,3) | +0,0240/+0,0091 | +0,0214/+0,0118 | +0,0234/+0,0110 | +0,0245/+0,0116 |
| W3 [3,2,3,8) | +0,0009/+0,0009 | +0,0010/+0,0042 | +0,0021/+0,0015 | +0,0018/+0,0051 |
| W4 [4,7,5,3) | +0,0053/+0,0021 | +0,0072/+0,0048 | +0,0066/+0,0046 | +0,0049/+0,0073 |
| W5 [6,2,7,8) | +0,0051/+0,0020 | +0,0042/+0,0030 | +0,0045/+0,0026 | +0,0031/+0,0038 |
| R1 (chẩn đoán) | (xem file analyze) | (xem file analyze) | (xem file analyze) | (xem file analyze) |

**Phân tích run 2 + run 4 (vượt tiêu chí cũ):** CHỈ W1 lệch (W2–W5 khớp nhau trong 0,005 dB giữa 4 run) → transient KHỞI ĐỘNG, không phải hồi quy bundle (cả 4 run cùng bundle DhWxpmb0; run 1/3 ĐẠT với biên lớn). Phân tích cửa sổ con cho thấy toàn bộ độ lệch nằm ở đầu [0,2,0,4) (run 2: −0,169 dB; run 4: −0,151 dB) trong khi đuôi W1' [0,4,0,8) chỉ 0,022–0,028 dB. Clock KHÔNG dự báo W1 Δ: run 4 clock chậm nhất (0,564×) nhưng W1 −0,0684 dB; run 1 clock 0,722× W1 sạch nhất (0,0204 dB); run 2 clock nhanh nhất (1,004×) W1 vượt. **Lần vượt thứ 3 + 4 kể từ khi F-243-P2-1 mở lại** (249 run 2: 0,0885 dB; 250 run 4: 0,0622 dB; 251 run 2: 0,0700 dB; 251 run 4: 0,0684 dB) — F-243-P2-1 ĐÃ MỞ, không gán F mới cho case B.

**ĐO W1' THEO ĐỀ XUẤT (d) — KẾT LUẬN:** W1' 4/4 ĐẠT (max 0,0293 dB, biên 0,0197 dB so với ngưỡng 0,049 dB); gộp với 10 run 247–250 (max 0,0315 dB), W1' nay có 14 run liên tiếp ≤0,0315 dB. Tiêu chí cũ W1 fail 2/4 run đợt này (và 5/22 run 241–250 + 2/4 run 251 = 7/26 run, ~27%). **P2 KHẲNG ĐỊNH LẠI đề xuất (d): đo W1' = [0,4,0,8), giữ ngưỡng 0,049 dB — parent quyết ở §14.2-251.** Nếu parent chấp nhận (d), F-243-P2-1 có thể ĐÓNG (cả 2 lần vượt đợt này đều nằm ở [0,2,0,4) — ngoài W1' mới; W1' run 2 = 0,0222 dB, run 4 = 0,0276 dB, đều ĐẠT với biên >0,021 dB). Phương pháp: `kfvol251-xcheck-analyze.py` đã thêm khối phân tích cửa sổ con W1-head/W1' (cùng phương pháp RMS theo ct, render trừ start_time) — áp dụng cho cả 4 run; file analyze-run1..4.txt ghi đầy đủ.

### 3.7 Đồng hồ media — ĐẠT (3 pass yên 4/4)

Chuẩn (ii): yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy). ĐẠT = cả 2 pass yên đều 4/4 case ≥0,90×; 1/2 pass yên đạt → THEO DÕI.

| pass | bundle | load1 trước | warmup | wav | mp3 | sweep | vid | verdict |
|---|---|---|---|---|---|---|---|---|
| a | B76dzOzd | — | 270 | 0,70× | 0,77× | 0,54× | 0,64× | context — 0/4 |
| b | B76dzOzd | — | 258 | 0,66× | 0,68× | 0,84× | 0,95× | context — 1/4 |
| c | B76dzOzd | — | 276 | 0,65× | 0,55× | 0,56× | 0,61× | context — 0/4 |
| d | B76dzOzd | — | 315 | 0,89× | 0,76× | 0,89× | 0,90× | context — 1/4 |
| q1 | DhWxpmb0 | **3,49** | **361** | **1,01×** | **1,00×** | **1,00×** | **1,00×** | KHÔNG yên (load1 > 3,0) — 4/4, không tính |
| q2 | DhWxpmb0 | **2,32** | **361** | **0,99×** | **1,00×** | **0,93×** | 0,85× | YÊN — 3/4, không đạt |
| q3 | DhWxpmb0 | **2,16** | **361** | **1,00×** | **1,00×** | **1,00×** | **0,98×** | **YÊN — 4/4 ĐẠT** |
| q4 | DhWxpmb0 | **1,93** | **361** | **0,99×** | **1,00×** | **1,00×** | **1,00×** | **YÊN — 4/4 ĐẠT** |
| q5 | DhWxpmb0 | **1,82** | **339** | 0,76× | **1,00×** | **1,00×** | **1,00×** | YÊN — 3/4, không đạt |
| q6 | DhWxpmb0 | **1,21** | **361** | **1,01×** | **1,01×** | **1,00×** | **1,00×** | **YÊN — 4/4 ĐẠT** |
| q7 | DhWxpmb0 | **0,83** | **359** | **1,01×** | **1,00×** | **0,95×** | 0,87× | YÊN — 3/4, không đạt |

**Verdict đồng hồ đợt 251 = ĐẠT (3 pass yên đạt 4/4):** q3/q4/q6 yên 4/4. **Lần thứ 2 liên tiếp ĐẠT kể từ chuẩn (ii)** (250: 4/4 pass yên; 251: 3/6 pass yên). **Warmup ≥300 KHÔNG đảm bảo 4/4** (q5 warmup 339 → 3/4; q2 warmup 361 → 3/4; q7 warmup 359 → 3/4 — mỗi pass hỏng đúng 1 case: q2 vid 0,85×, q5 wav 0,76×, q7 vid 0,87×). **Load1 cao KHÔNG dự báo đồng hồ tệ:** q1 load1 3,49 (không yên) vẫn 4/4 — trong khi q2/q5/q7 load1 thấp (0,83–2,32) chỉ 3/4. Chậm không đều theo tải từng lúc, không tương quan chặt với load1 — cùng kết luận 248/249/250. Chi tiết ctMax/totalMs/frames: `clock251-results.txt` + `clock251-q-results.txt`. Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey 0,721/0,678/1,001/0,968/0,983/1,003/0,984/1,004× (250: 0,560/0,560/0,551/0,620/0,987/0,614/0,895/0,825× — đợt này NHANH HƠN, 6 run đạt ~1,00×); kfvol run 1 0,722× / run 2 1,004× / run 3 0,999× / run 4 0,564× (250: 0,545/0,880/1,002/0,713×).

### 3.8 Đo lại kiểu postfix — PARITY 0,0085 dB ĐẠT (mix lần đầu dị thường không xác định, chạy lại byte-identical)

Workdir `round251-p2-postfix/` (copy postfix-250, rename 250pf→251pf). Mix flat240/nested240 (`render251pf-mix.mjs`, 15:58:56–15:59:21Z), ducking (`render251pf-duck.mjs`, 16:00:36Z), audiomix 6-spec (`render251pf.mjs`, 16:00:40Z), 1-clip R-240-1 (`render251pf-1clip.mjs`, 16:00:48Z), preview đa-lá (`preview251pf.mjs`, 16:01:04–16:01:34Z, warmup 333 frame, bundle DhWxpmb0).

- **Mix flat↔nested — LẦN CHẠY ĐẦU DỊ THƯỜNG, CHẠY LẠI SẠCH:** lần 1: flat240 start_time 0,978 (mp4 `6318429b`, wav `9247185e` — byte-identical 250) nhưng nested240 start_time **0** (mp4 `af1e35a4`, wav `5fc2ecd2` — KHÁC 250, nơi nested byte-identical flat); aligned max **0,0121 dB** (W1 dLa −0,0014/dRa +0,0121; W2 −0,0080/−0,0058; W3 −0,0080/−0,0086) — vẫn ĐẠT mọi ngưỡng parity (≤0,1 dB), PSNR video inf (identical), frames RGB identical, biến thể s byte-identical (wav `63f9fad3`, mp4 `999499c0`, Δ=0). **Chạy lại lần 2 (16:01:44Z): nested240 start_time 0,978, wav `9247185e`, mp4 `6318429b`, aligned Δ 0,0000 dB cả 3 cửa sổ — byte-identical hoàn toàn như 250.** Kết luận: lần 1 là **không xác định một lần** (nondeterministic — code render.js/audiomix.js/nestUtils/nestedPreview KHÔNG ĐỔI, md5 khớp baseline; P2 xác minh lại 16:00Z), không phải hồi quy; dữ kiện cuối cùng là chạy lại sạch. P2 ghi nhận dị thường để luồng sở hữu render nested xem xét (nghi ngờ race/timing trong đường render nested qua ffmpeg), không tự kết luận nguyên nhân. (Lưu ý: file `measure251pf-ab-results.json` hiện tại là của lần chạy lại sạch; số lần 1 ghi ở đây từ stdout lần chạy đầu.)
- **Ducking: ΔM1 −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246/247/248/249/250.** M0 −27,092/−27,139 (music alone = input −27,095 ✓); M1 duck −25,297/−25,320 vs off −24,079/−24,082. start_time 0,0 cả hai.
- **Audiomix 6-spec: cả 6 wav byte-identical postfix-241** (md5: pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5); start_time 0,0 cả 6.
- **1-clip R-240-1:** wav md5 `1b0e264c` — byte-identical oneclip248pf; timing đúng.
- **Preview đa-lá: aligned max |Δ| = 0,0085 dB — ĐẠT (≤0,1 dB)**, tốt hơn postfix-249 (0,0157 dB) và 250 (0,0145 dB). Per-window aligned: (xem `preview251pf-results.json`).

### 3.9 (A) — marker KHÔNG sớm (P2 quan sát; verdict thuộc P3-251)

Slot (A) 14:35:51–14:45:51Z: P2 có 4 lần chạy nặng trong/tràn slot (render 6-spec 14:42:49–14:43:11 + pan b/d/a, pan a bắt đầu 14:45:28Z trong slot, kết thúc 14:46:27Z); marker DECODE đầu tiên của P3 **14:52:47Z** — **6m56s SAU khi slot kết thúc** (mẫu 250: 74 s TRƯỚC khi slot kết thúc). P3-251 đã chờ đủ 17 phút sau mở đợt mới smoke (bài học đứng đợt 251) — marker không sớm. Đồng hồ ĐẠT → (A) có đủ cả hai tiêu chí theo quan sát của P2, nhưng **(A) verdict thuộc P3-251 (chưa nộp LIMITS lúc P2 viết)** — parent quyết. P2 không đề xuất thay đổi cơ chế (A).

## 4. Đồng hồ — chi tiết ctMax / totalMs / frames (xem `clock251-results.txt` + `clock251-q-results.txt`)

a wav 4,21/6,00/282; mp3 4,59/6,00/292; sweep 4,00/7,34/283; vid 3,22/5,06/211. b wav 3,94/6,00/257; mp3 4,10/6,00/264; sweep 6,15/7,30/374; vid 4,75/5,00/292. c wav 3,91/6,00/284; mp3 3,34/6,06/234; sweep 4,14/7,38/276; vid 3,03/5,00/198. d wav 5,39/6,05/332; mp3 4,54/6,00/290; sweep 6,53/7,32/410; vid 4,51/5,00/282. q1 wav 6,03/5,99/360; mp3 6,00/6,00/361; sweep 7,33/7,31/440; vid 4,97/4,99/300. q2 wav 5,95/5,99/358; mp3 6,02/5,99/360; sweep 6,78/7,32/418; vid 4,22/4,99/275. q3 wav 6,02/6,00/360; mp3 5,97/6,00/361; sweep 7,33/7,30/439; vid 4,87/4,99/299. q4 wav 5,96/5,99/360; mp3 6,02/6,00/360; sweep 7,31/7,31/439; vid 4,98/5,00/300. q5 wav 4,53/5,99/265; mp3 5,98/5,99/360; sweep 7,32/7,30/438; vid 4,97/5,00/300. q6 wav 6,02/5,99/361; mp3 6,02/5,99/360; sweep 7,32/7,30/438; vid 4,98/4,99/300. q7 wav 6,03/6,00/361; mp3 5,98/5,99/360; sweep 7,01/7,37/422; vid 4,34/4,99/264.

**27/44 case ≥0,90× ở pass a–d + q1–q7** (a 0 + b 1 + c 0 + d 1 + q1 4 + q2 3 + q3 4 + q4 4 + q5 3 + q6 4 + q7 3); 250: 28/56 ở a–d + q1–q10. Đồng hồ chậm tập trung ở đầu đợt (dưới tải song song của P1/P3/P4 + D1 chạy) rồi hồi phục hoàn toàn sau khi D1 đóng (q3/q4/q6 đều 4/4).

## 5. Thay đổi code đợt này: KHÔNG ĐỔI CODE

**File đổi (0 file, trong repo-1 — stage theo paths file chỉ gồm LIMITS + .done, KHÔNG push):** P2 không sửa code nào đợt này (bob fail-open đợt 249 đã đứng; xem xét tiêu chí W1 là công việc đo + đề xuất, không phải sửa code).

**Kiểm chứng code:** unit test `media.fpsProbe94P2.test.ts` — **PASS 12/12 FAIL 0** (chạy bằng esbuild bundle + node, 16:03:22Z). `npx tsc --noEmit -p apps/web/tsconfig.json` — **exit 0** (16:02:38Z). Vite build 16:02:51Z — build ra `/tmp/vite251-dist` (KHÔNG ghi đè dist thật để khỏi làm xáo trộn đo của P1-251), `index-DhWxpmb0.js` (md5 `8f2569c9`, 1.806.803 B) **byte-identical dist P1-251 đang chạy** (xem §2). Cảnh báo chunk >500 kB (đã có từ trước, không mới). **Lưu ý:** P2 KHÔNG build lại dist thật đợt này (không có fix cần đưa vào bundle); dist hiện tại vẫn là build của luồng khác.

**Đường cụt/sự cố setup đã khắc phục trong đợt (ghi rõ để đợt sau khỏi lặp lại):** (1) Volkey run 2 lần đầu mất dữ liệu do marker DECODE lên giữa lúc ghi file — guarded-write đã chặn ghi đúng thiết kế, nhưng stdout exec nền bị cắt đầu (~47 KB) nên không khôi phục được — đã chạy lại sạch sau GO; bài học: khi một run bị chặn ghi, LƯU NGAY stdout vào file /tmp trong cùng exec (tee) thay vì trông chờ vào log nền. (2) `/tmp/round251-p2/` (log watcher) bị mất sau restart runtime giữa đợt — bằng chứng cờ chỉ còn mtime marker + log P3; bài học: sau mỗi lần chạy nặng, copy log watcher vào hidden_files ngay khi gate sạch (không để dồn cuối đợt). (3) Postfix mix lần đầu dị thường nested start_time 0 — chạy lại sạch; ghi nhận để luồng sở hữu xem xét, không tự sửa code render.

## 6. Gate — P2: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

- **Cửa DECODE của P3 (theo P3-251 — P2 đối chiếu):** S1 smoke 14:52:47–14:56:00Z exit=0 (`probe-251-longA-normal-smoke.log`: marker lên 14:52:47, "exit=0 14:56:00"); D1 driver long 14:56:09–15:33:49Z exit=0 (`driver-251.log`: "14:56:09 MARKER DECODE-MEASURING DAT (driver-251 bat dau, go khi TOAN BO driver xong)" → "15:33:49 MARKER DECODE-MEASURING GO"). P2 chờ trong cửa (14:52:47–15:33:49Z), không ghi/không chạy nặng trong cửa — volkey run 2 lần đầu chạy chồng marker ở teardown nhưng guarded-write đã chặn ghi file (0 file P2 ghi trong cửa). Quét cửa P3 (S1/D1 có file nào ngoài round251-p3): **chờ P3-251 nộp LIMITS** — P2 không tự quét thay P3; parent phán (tiền lệ 241–250).
- **Cửa W1:** P2 KHÔNG gặp cửa W1 nào trong cả đợt — mọi lần kiểm gate của P2 (trước mỗi lần ghi/chạy nặng, từ 14:41Z đến 16:04Z) đều CLEAR trừ lúc cửa DECODE; **T4-251 CHƯA NỘP lúc P2 viết LIMITS này** nên P2 không xác nhận toàn đợt về W1 — parent/T10 đối chiếu T4 khi T4 nộp (cùng lưu ý như P3 §13.1 đợt 250). P2: 0 vi phạm W1.
- **DECODE chain: 84 → 84** (P2 0 vi phạm đợt này; theo T10-250 — parent phán sau khi đối chiếu quét cửa P3). **W1 0-vi-phạm chain: GIỮ 0** (không có cửa W1 nào tồn tại đợt này nên không có "đợt W1 sạch" để tính lại chuỗi từ 1 — theo (i)-249; chuỗi chỉ khởi động lại ở đợt có ≥1 cửa W1 và 0 vi phạm).
- **Kỷ luật gate của P2 đợt này:** kiểm gate TRỰC TIẾP trước mỗi lần ghi/chạy nặng (không pipe qua tail/head với `&&` — bài học F-248-P1-2/3); kiểm gate và lần ghi trong CÙNG MỘT exec; script render đã vá guarded-write (`saveJsonGuarded` — pan/volkey/kfvol/render 6-spec/rvk/kfvol/postfix đều có guard); watcher `run-heavy251.sh` + `watch-flag251.sh` chạy kèm mọi lần chạy nặng; log watcher ở `/tmp/round251-p2/` (không ghi vào hidden_files trong cửa) — **đã mất sau restart runtime (xem §5 (2))**. **Bằng chứng guard hoạt động lần 2:** volkey run 2 lần đầu 14:51:12–14:52:42Z, marker lên 14:52:47Z — 0 file ghi, JSON in stdout (xem §3.4); lần thứ 2 liên tiếp sau pan-c đợt 250, P2 có 0 vi phạm DECODE.

## 7. Nợ + đề xuất cho parent (chờ quyết ở §14.2)

1. **Tiêu chí W1 0,049 dB — P2 KHẲNG ĐỊNH LẠI đề xuất (d): đo W1' = [0,4,0,8), giữ ngưỡng 0,049 dB (xem §3.6).** Bằng chứng đợt này là mạnh nhất từ trước đến nay: cùng 4 run, tiêu chí cũ fail 2/4, W1' pass 4/4 (max 0,0293 dB); gộp 14 run liên tiếp W1' ≤0,0315 dB. Parent quyết. Nếu parent chấp nhận (d), **F-243-P2-1 có thể ĐÓNG** (cả 2 lần vượt đợt này đều nằm ở [0,2,0,4) — ngoài W1' mới). Các phương án (a)/(b)/(c) xem §3.6-250.
2. **F-250-P2-1 (ĐỀ XUẤT của T10-250 — parent chờ phán): volkey A run 6 đợt 250 [1,2) L +0,342 dB vượt 0,30 dB.** Đợt 251: 8/8 run ≤0,176 dB, trễ gain chỉ 32–48 ms — nhiễu gián đoạn KHÔNG tái diễn. Parent ghi/không ghi F trên dữ kiện 250. Nợ tiếp: có giao luồng sở hữu giảm trễ preview (analyser buffer/rAF) hay giữ làm nhiễu đo chấp nhận được? (câu hỏi mở từ 249, chưa được trả lời).
3. **Cửa sổ đầu vid 2/4 (pass a −0,247973 dB, pass c −0,092561 dB) — parent quyết chuỗi 4/4 sạch:** cả hai cách đọc đều ĐỨT (ngưỡng ~0,05 dB và ngưỡng 0,069 dB tiền lệ 244) — xem §3.3. Pass a −0,248 dB là giá trị tệ nhất từng đo ở cửa sổ đầu vid (vượt cả giới hạn vid 0,12 dB); P2 không tự kết luận nguyên nhân (ramp leo mức chậm như 227a không warm-up — nhưng cả 4 pass đều warm-up chuẩn; cần theo dõi đợt 252 xem có lặp lại không).
4. **Đồng hồ ĐẠT (3 pass yên 4/4) — parent xác nhận verdict + giữ chuẩn (ii) + warmup ≥300.** Không thay đổi chuẩn đợt này. Lưu ý: q1 load1 3,49 (không yên) vẫn 4/4; q2/q5/q7 yên nhưng chỉ 3/4 — load1 không dự báo đồng hồ (xem §3.7).
5. **(A) marker KHÔNG sớm (14:52:47Z, sau slot 6m56s) — parent xác nhận + quyết (A) theo P3-251.** P2 quan sát đủ cả hai tiêu chí (marker không sớm + đồng hồ ĐẠT); verdict thuộc P3-251.
6. **F-243-P2-1 (ĐÃ MỞ LẠI ở 249):** lần vượt thứ 3 + 4 kể từ khi mở lại (251 run 2: 0,0700 dB; run 4: 0,0684 dB — tiêu chí cũ). Nếu parent chấp nhận đề xuất (d) thì F có thể ĐÓNG; nếu giữ tiêu chí cũ thì F VẪN MỞ.
7. **Dị thường postfix mix lần đầu (nested240 start_time 0, aligned Δ max 0,0121 dB — chạy lại sạch byte-identical):** P2 ghi nhận để luồng sở hữu render nested xem xét (nghi ngờ race/timing trong đường render nested qua ffmpeg); không phải hồi quy code (render.js/audiomix.js không đổi); không cần hành động gấp (chạy lại sạch, parity cuối cùng 0,0000 dB).

## 8. Workdir + file inventory

- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round251-p2/` — script: `pan251.mjs`, `render251.mjs`, `render251-vk.mjs`, `render251-kfvol-xcheck.mjs`, `volkey251.mjs`, `volkey251-gains.ts/.json`, `volkey251-dense.py`, `kfvol251-xcheck.mjs`, `kfvol251-xcheck-analyze.py`, `kfvol251-xcheck-analyze-run1.py`, `analyze251.py`, `max251.py`, `warmup251.py`, `clock251.py`, `gate251.sh`, `watch-flag251.sh`, `run-heavy251.sh`, `probe251.py`, `rms251.py`, `bob251.mjs`, `bob251-mae.py`; kết quả JSON: `pan251a/b/c/d/q1/q2/q3/q4/q5/q6/q7-results.json`, `render251-results.json`, `render251-vk-results.json`, `render251-kfvol-xcheck-results.json` (= kfvol run2, chuẩn), `volkey251-preview-run1/2/3/4/5/6/7/8.json`, `volkey251-preview.json` (= run8), `kfvol251-xcheck-results-run1/2/3/4.json`, `kfvol251-xcheck-results.json` (= run2, chuẩn); phân tích: `analyze251-results.txt`, `max251-results.txt`, `warmup251-results.txt`, `clock251-results.txt`, `clock251-q-results.txt`, `volkey251-analyze-run1/2/3/4/5/6/7/8.txt`, `volkey251-dense.txt`, `kfvol251-analyze-run1/2/3/4.txt`; probe: `probe251-6spec.txt`, `probe251-rvk-kfvol.txt`, `probe251-rvk.json`, `probe251-kfvol.json`; `media/`, `out/` (mp4/wav render).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round251-p2-postfix/` — `measure251pf-ab-results.json` (= lần chạy lại sạch), `render251pf-duck-results.json`, `render251pf-results.json`, `render251pf-1clip-results.json`, `preview251pf-results.json`, `out/` (flat240/nested240/duck240/oneclip251pf mp4+wav, r251-* wav).
- Thời gian các phép đo của P2 (giờ Z 07/12/2026): render 6-spec 14:42:49–14:43:11; pan b 14:43:28–14:44:27, d 14:44:35–14:45:34, a 14:45:28–14:46:27, c 14:46:28–14:47:27; render rvk/kfvol 14:48:05–14:48:25; volkey run 1 14:49:01–14:50:31; volkey run 2 lần đầu 14:51:12–14:52:42 (MẤT DỮ LIỆU — marker DECODE lên 14:52:47Z, JSON chỉ in stdout, stdout nền bị cắt đầu → chạy lại sau GO); chờ DECODE 14:52:47–15:33:49 (S1 14:52:47–14:56:00, D1 14:56:09–15:33:49); volkey run 2 (chạy lại) 15:37:06–15:38:36, run 3–8 15:39:03–15:50:12; kfvol run 1–4 15:50:48–15:52:40; q1–q7 15:53:24–15:58:45; postfix 15:58:56–16:02:00 (mix chạy lại 16:01:44Z); tsc 16:02:38; vite build (/tmp) 16:02:51; unit test 16:03:22; phân tích + LIMITS 16:04–16:10. Tất cả trên boot #211. Runtime restart giữa đợt làm mất /tmp/round251-p2/ (log watcher) — xem §5 (2).
