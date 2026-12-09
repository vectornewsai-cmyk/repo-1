# PHASE9_ROUND252_P2_LIMITS.md — P2-252: tone/volkey/đồng hồ media + điều tra cửa sổ đầu vid (Editing Core)

**Đợt:** 252 = đợt thứ 60 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo lại tone/volkey/đồng hồ media + điều tra pass a −0,248 dB đợt 251. Mở lượt cron 00:35:51 +07 08/12/2026 (17:35:51Z) trên boot #213; **reboot #212→#213 lúc 17:34:27Z, 1m24s TRƯỚC khi mở đợt, lần thứ 32** (btime 1796664867, boot_id `8cdb2242-17ec-47a2-befb-2a4d490ff604` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id`); không mất dữ liệu phán xét nào (reboot xảy ra trước khi P2 chạy phép đo đầu tiên). Hạn nộp sớm ~19:35:51Z, hạn cứng 20:35:51Z 07/12/2026 (03:35:51 +07 08/12).

**CẢNH BÁO NGUỒN GỐC — §14.2-251 ĐÃ CÓ (parent đóng TRONG LÚC đợt 252 đang chạy):** khi đợt 252 mở, aggregate-251 trên đĩa còn là trạng thái T10 đóng (53.434 B, §14.2 TRỐNG). Parent đóng 251 ở main chat lúc 01:37 +07 08/12/2026 (18:37Z) — **ĐỢT SẠCH #32; agg sau swap 83.003 B / `2354ae6d`**; P2 trích các quyết ADOPTED dưới đây CHỈ từ §14.2-251 bản thật (agg `2354ae6d`) — không trích khẳng định "parent" nào ngoài §14.2 này. P2 KHÔNG viết aggregate-251, KHÔNG viết §14.2-251/252, KHÔNG đụng thư mục round251-parent-close*, KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent.

**Quyết ADOPTED parent-251 (agg `2354ae6d`, (q) parent-251 = 37):** r251 = 12/34/34/30 (P3 MẤT — 11/12 cờ); 204–251 = 596/2.787/2.625/2.581; tone 0/56 ĐẠT, **chuỗi 5 → 6**; **W1' [0,4,0,8) 4/4 ĐẠT lần đầu**; **đồng hồ ĐẠT lần 2 liên tiếp**; **(A) ĐẠT (chuỗi 0 → 1)**; **W1: 1 cửa, 0 vi phạm — chuỗi 0 → 1 (khởi động lại)**; DECODE 85 → 87 (F-251-P1-1 + F-251-T9-1); (m) FINAL #210 = 0, #211 = 1 (n → 107/124); ENOSPC #210 = UNDETERMINED (chuỗi 112 → 113); Replay #210 = FULL (chuỗi 0 → 1); POSTBOOT #211 FAIL / #212 PASS; Marker 139 → 141; Yên #116 có lượt hợp lệ đầu (P3' 71 → 72); O8 KHÔNG CHẠY (chuỗi FULL PASS GIỮ 4); OUTAGE KHÔNG MỚI (tổng GIỮ 22); GAP §178 SẠCH. **F-243-P2-1 ĐÃ ĐÓNG ở (k)-250** (quyết (k)-250: đo W1' = [0,4,0,8), GIỮ ngưỡng 0,049 dB — đợt này P2 ĐO THEO QUYẾT, W1 cũ chỉ ghi để đối chiếu; 251 là lần đầu đo theo chuẩn mới: 4/4 ĐẠT, max 0,0293 dB). Ngưỡng chuỗi cửa sổ đầu vid = 0,05 dB (parent QUYẾT ở (k)-250). **F-250-P2-1 GIỮ MỞ** (volkey A run 6 đợt 250 +0,342 dB; 251: A 8/8, max 0,176 dB, trễ gain 32–48 ms — nguyên nhân chưa sửa).

## 0. Verdict: TONE 0/56 ĐẠT — VID 0/28 ĐẠT — CỬA SỔ ĐẦU VID 1/4 (CHUỖI ĐỨT CẢ HAI CÁCH ĐỌC, PARENT QUYẾT) — VOLKEY A 7/8 ĐẠT (RUN 1 VƯỢT 0,413 dB — PARENT PHÁN CÓ TÍNH LÀ TÁI DIỄN F-250-P2-1 HAY ARTEFACT ĐO) — VOLKEY B: W1 CŨ 3/4, W1' 4/4 ĐẠT (max 0,0305 dB) — ĐỒNG HỒ ĐẠT (4 PASS YÊN 4/4) — (A): MARKER KHÔNG SỚM (17:55:30Z, SAU SLOT 9m39s — P3 QUYẾT) — P2 VI PHẠM GATE TỰ THÂN 1 LẦN (4 FILE TRONG CỬA D1, PARENT PHÁN DECODE CHAIN)

- **TONE: 0/56 ĐẠT — max 0,050595 dB** (pass a, stereo-mp3-steps, pan −0,5 R), ngưỡng đứng 0,055 dB. Chuỗi 0/56: 6 → 7 (parent-251 đã chấp nhận 5 → 6).
- **VID: 0/28 ĐẠT — max 0,099185 dB** (pass a, vid-mp4-steps-long, pan +0,5 L), giới hạn 0,12 dB.
- **Cửa sổ đầu vid 1/4:** a −0,551349 / b −0,327761 / **c −1,019610** / d −0,040015 dB (chỉ pass d sạch theo ngưỡng chuỗi 0,05 dB; theo ngưỡng 0,069 dB tiền lệ 244 cũng chỉ 1/4 — **cả hai cách đọc đều ĐỨT, P2 KHÔNG tự phán chuỗi — parent quyết**). Chuỗi vào đợt 252 đã là 0 (ĐỨT ở 250 theo (k)-250 — không phải đứt ở 251); sau đợt này chuỗi vẫn 0. **GIẢ THUYẾT BUNDLE-ĐỔI BỊ BÁC** (xem §3.3).
- **VOLKEY CASE A: 7/8 ĐẠT** — run 1 max 0,413 dB ([1,2) R −0,413) **VƯỢT ngưỡng 0,30 dB**; run 2–8: 0,217 / 0,167 / 0,162 / 0,218 / 0,179 / 0,116 / 0,150 dB (ĐẠT). Phân tích dày: run 1 là artefact lấy mẫu thưa dưới đồng hồ chậm (chỉ 2 mẫu trong ct [1,0,1,1); các bin dày ≤0,286 dB, đúng chữ ký trễ hằng số) — **P2 báo số đo theo phương pháp đứng (VƯỢT) kèm phân tích dày — parent phán run 1 có tính là F-250-P2-1 tái diễn hay artefact đo.**
- **VOLKEY CASE B (kfvol237): tiêu chí CŨ W1 [0,2,0,8) 3/4 ĐẠT** (run 3: −0,0734 dB VƯỢT — toàn bộ độ lệch nằm ở đầu [0,2,0,4): −0,1740/−0,1621 dB); **W1' [0,4,0,8) 4/4 ĐẠT — max 0,0305 dB** (biên 0,0185 dB). W1' nay có 18 run liên tiếp ≤0,0315 dB (14 run 247–251 + 4 run 252). F-243-P2-1 ĐÃ ĐÓNG từ 250 — lần vượt tiêu chí cũ này KHÔNG mở lại F (parent quyết nếu cần F mới).
- **ĐỒNG HỒ MEDIA: ĐẠT — 4 pass yên đạt 4/4** (q1/q3/q4/q5; load1 1,30–2,64, warmup 357–359). **Lần thứ 3 liên tiếp ĐẠT theo chuẩn (ii)** (250: 4/4 pass yên; 251: 3/6; 252: 4/6).
- **(A): marker DECODE đầu tiên 17:55:30Z — 9m39s SAU khi slot kết thúc 17:45:51Z** (251: 6m56s sau slot). P2 quan sát: không có marker sớm trong slot; đồng hồ ĐẠT → đủ cả hai tiêu chí theo quan sát của P2, nhưng **(A) verdict thuộc P3-252 (chưa nộp LIMITS lúc P2 viết) — parent quyết.**
- **Gate P2: VI PHẠM TỰ THÂN 1 LẦN — 4 file ghi trong cửa D1 lúc 17:59:28Z (xem §6).** DECODE chain: parent phán (P2 0 vi phạm S1; D1: 1 lần vi phạm tự báo). W1: chuỗi vào đợt 252 là 1 (parent (i)-251: khởi động lại từ 1 — đợt 251 có 1 cửa W1, 0 vi phạm); P2 không gặp cửa W1 nào đợt này → GIỮ 1 (chờ T4-252 xác nhận — T4 chưa nộp lúc P2 viết).
- **Code đợt này: P2 KHÔNG đổi code.** tsc exit 0; vite build PASS (build ra /tmp, bundle byte-identical `3d284e5b` với dist đang chạy); unit test `media.fpsProbe94P2.test.ts` PASS 12/12 FAIL 0.

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **Cửa sổ đầu vid — dị thường NẶNG HƠN, và giả thuyết bundle-đổi BỊ BÁC.** Đợt 251 pass a −0,248 dB đã là tệ nhất từng đo; đợt này pass c −1,019610 dB (vượt giới hạn vid 0,12 dB gần 8,5 lần), pass a −0,551 dB, pass b −0,328 dB — chỉ 1/4 sạch. Cả 4 pass chạy trên cùng một bundle DhWxpmb0 không đổi, nên bundle đổi không phải nguyên nhân (251-a cũng chạy trước khi bundle đổi). Chữ ký vẫn là ramp leo mức chậm ở đầu clip vid (L từ câm lên −28,92 dBFS ở ct 0,14 — chậm hơn cả 227a không warm-up). Cần luồng sở hữu xem xét đường decode vid-audio ở đầu phát dưới tải nặng.
2. **Tone/vid thường lệ giữ vững:** tone 0/56 đợt thứ 7 liên tiếp (max 0,050595 dB, biên còn 0,0044 dB — HẸP NHẤT kể từ khi đo 56 ô: 250: 0,048364; 251: 0,048890; 252: 0,050595); vid 0/28 (max 0,099185 dB, tệ hơn 251 nhưng biên còn 0,021 dB).
3. **Volkey A — 7/8 sạch; run 1 vượt là artefact đo, không phải hồi quy sản phẩm.** Run 1 chạy dưới tải nặng nhất (đồng hồ 0,484×, chỉ 3.002 frame/90 s) nên thiếu mẫu ở đầu cửa sổ [1,2); 7 run còn lại đều ≤0,218 dB, và run 8 trên bundle MỚI B6fQ6OR6 cho 0,150 dB — cùng phân bố, không có bước nhảy theo bundle. Chữ ký trễ hằng số giữ nguyên ở cả 8 run (bin dày lớn nhất ở cuối cửa sổ [1,5,2,0), không phải ngay sau biên t=1,0).
4. **Volkey B / W1' — 4/4 ĐẠT lần thứ 2 liên tiếp** (max 0,0305 dB; 18 run liên tiếp ≤0,0315 dB). Tiêu chí cũ W1 lại vượt 1/4 (run 3: 0,0734 dB, toàn bộ ở đầu [0,2,0,4)) — cùng mẫu 251, củng cố quyết (k)-250.
5. **Đồng hồ media — ĐẠT lần thứ 3 liên tiếp theo chuẩn (ii)** (4 pass yên 4/4: q1/q3/q4/q5). Đồng hồ chậm nặng đầu đợt (pass a–d 0,49–0,62×, load1 ~9,2) rồi hồi phục hoàn toàn sau D1 (q1–q7 trên bundle mới: 4/4 ở 4 pass).
6. **Không có fix code mới đợt này** — P2 chỉ đo + xác minh; bob fail-open đợt 249 vẫn đứng.

## 2. Bối cảnh + baseline (đối chiếu aggregate parent-251 §14.2 + LIMITS P2-251)

- 8 file nguồn P2 theo dõi KHÔNG ĐỔI lúc baseline 17:41Z (`audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `store.ts` 9be646e9, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `nestUtils.ts` b5d264f4 — khớp 251; **xác minh lại lần 2 lúc 18:52Z — vẫn KHÔNG ĐỔI**). `media.ts` c6c98150 (gồm fix bob fail-open đợt 249). Dist lúc baseline: `index-DhWxpmb0.js` md5 `8f2569c9` (1.806.803 B, mtime 16:42:01Z — build lại nội dung byte-identical sau khi 251 đóng; md5 khớp build 14:53:16Z của P1-251).
- **Rebuild dist trong đợt (thuộc luồng khác):** (a) 17:44Z — dist/assets bị xóa tạm rồi build lại (cùng tên DhWxpmb0, cùng md5 8f2569c9, cùng 1.806.803 B — nội dung KHÔNG đổi); pan d lần đầu chạy 17:44:45Z đúng lúc assets đang bị xóa → ENOENT scandir, exit=1; chạy lại 17:45:02Z thành công. (b) **18:47:17Z — dist build lại thành bundle MỚI `index-B6fQ6OR6.js` (md5 `3d284e5b`, 1.806.848 B)** — xảy ra trong lúc volkey run 7 đang chạy (18:45:47–18:47:44Z; run 7 đã load bundle cũ vào bộ nhớ nên không ảnh hưởng mẫu). P2 xác minh lại 8 file nguồn KHÔNG ĐỔI sau build mới — bundle mới chứa thay đổi của luồng khác ở file ngoài phạm vi P2 theo dõi (P2 không suy đoán chủ sở hữu bản build). P2 build thử vite ra /tmp 19:01Z cho bundle **byte-identical 3d284e5b** — source hiện tại khớp đúng dist đang chạy, không drift.
- **Mọi phép đo theo bundle (JSON ghi `bundleName`/`bundleMd5` từng run):** render 6-spec, pan a–d, render rvk/kfvol, volkey run 1–7 chạy trên DhWxpmb0; **volkey run 8 (18:47:58Z), kfvol run 1–4, q1–q7 chạy trên B6fQ6OR6**. KHÔNG phép đo phán xét nào chạy trên 2 bundle khác nhau trong cùng một bảng so sánh (trừ volkey A: run 1–7 trên bundle cũ, run 8 trên bundle mới — run 8 max 0,150 dB nằm trong cùng phân bố với run 3–7 (0,116–0,218 dB), không có bước nhảy theo bundle).
- Media khớp 251 (md5): `volkey252-gains.json` byte-identical 251 (`54ae96fb…`); `rvk252.wav` md5 `e332aa90` (byte-identical rvk242–251); `kfvol237.wav` md5 `ded03b96` (byte-identical P1-237).

## 3. Đo lường

### 3.1 Render 6-spec (đối chiếu byte-identical)

`render252.mjs` chạy 17:42:13–17:42:55Z (boot #213, bundle DhWxpmb0). ffprobe `probe252-6spec.txt`: start_time = 0,0 cho cả 6 mp4. Cả 6 mp4 **md5 byte-identical 251** (pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55 — khớp từng file). `render.js` fac778ec không đổi, không có drift.

### 3.2 Tone — 0/56 ĐẠT (max 0,050595 dB)

Pan b/d/a/c — `pan252.mjs`, warm-up chuẩn, UI 5/5 cả 4 pass (trackPan50=0,5, quay lại 0). Sweep: 0 dropout THỰC cả 4 pass (a/b/c có 1–2 dropout thô đếm cả cửa sổ đầu — như các đợt trước, không phải thật). Loop-wrap 0 cả 4 pass × 4 case. Input giống 251: wav/mp3 L/R 0,0442 (−27,09 dBFS); vid L 0,0441/R 0,0442.

| pass | thời gian (Z) | bundle | warmup | tone max ngoài cửa sổ đầu | vid max ngoài cửa sổ đầu |
|---|---|---|---|---|---|
| b | 17:43:14–17:44:39 | DhWxpmb0 | 211 | 0,046 dB | 0,053 dB |
| d | 17:45:02–17:46:03 | DhWxpmb0 | 196 | 0,045 dB | 0,066 dB |
| a | 17:46:09–17:47:16 | DhWxpmb0 | 230 | 0,051 dB | 0,099 dB |
| c | 17:47:20–17:48:37 | DhWxpmb0 | 191 | 0,050 dB | 0,060 dB |

**TONE: max CHÍNH XÁC 0,050595 dB — 0/56 ô vượt 0,055 dB** (top 5: a mp3 −0,5 R +0,050595; c wav −0,5 R +0,050299; a wav −0,5 R +0,046760; b mp3 −0,5 L +0,046475; b wav −0,5 R +0,045945 — toàn bộ top 5 đều là pan −0,5, như 248/249/250/251). **VID: max 0,099185 dB — 0/28 ô vượt 0,12 dB** (top: a +0,5 L +0,099185; d −0,5 R −0,065585; c +0,5 L +0,060217; c +0,5 R −0,059214; b +0,5 R −0,053309). Chi tiết đầy đủ: `analyze252-results.txt` + `max252-results.txt`.

Đối chiếu 251: tone max 0,048890 dB → 252: 0,050595 dB (tệ hơn 0,0017 dB, biên còn 0,0044 dB — HẸP NHẤT kể từ khi đo 56 ô); vid max 251: 0,069663 dB → 252: 0,099185 dB (tệ hơn 0,0295 dB, biên còn 0,0208 dB). Chuỗi 0/56: 6 → 7 (parent-251 đã chấp nhận 5 → 6).

### 3.3 Cửa sổ đầu (warm-up chuẩn) — ĐIỀU TRA pass a-251 −0,248 dB

| pass | wav L | mp3 L | vid L |
|---|---|---|---|
| a | +0,011207 | +0,002330 | **−0,551349** |
| b | +0,005313 | +0,016078 | **−0,327761** |
| c | +0,003621 | −0,038142 | **−1,019610** |
| d | +0,021645 | +0,019717 | −0,040015 |

Vid cửa sổ đầu max |Δ| = 1,019610 dB (pass c) — **1/4 sạch theo ngưỡng chuỗi 0,05 dB** (251: 2/4; 250: 3/4; 249: 4/4). Theo ngưỡng 0,069 dB (tiền lệ 244): cũng chỉ 1/4 (d) — **cả hai cách đọc đều ĐỨT, P2 KHÔNG tự phán chuỗi — parent quyết**. Chuỗi vào đợt 252 đã là 0 (ĐỨT ở 250 theo (k)-250); đợt này 1/4 nên chuỗi vẫn 0. Pass c −1,019610 dB là giá trị tệ nhất từng đo ở cửa sổ đầu vid — vượt cả giới hạn vid 0,12 dB (gấp 8,5 lần) và vượt mọi tiền lệ (251-a −0,248; 227a không warm-up −0,211; 244 max 0,069). Pass a −0,551 dB và pass b −0,328 dB cũng vượt mọi tiền lệ trước 251. Dù cách nào, cả 4 pass đều xa dưới giới hạn vid 0,12 dB ngoài cửa sổ đầu và cửa sổ đầu loại khỏi max phán xét theo (k)-229 — verdict tone/vid không đổi. Wav max 0,021645 dB; mp3 max 0,038142 dB — đều dưới ngưỡng tone 0,055 dB. Hồ sơ leo mức pass a (warmup252-results.txt): L leo từ câm ở ct 0,00 lên −28,92 dBFS ở ct 0,14 — cùng dạng ramp chậm như 227a (không warm-up), chậm hơn 251a. Chi tiết: `warmup252-results.txt`.

**ĐIỀU TRA GIẢ THUYẾT BUNDLE-ĐỔI — BỊ BÁC (2 bằng chứng độc lập):** (1) Pass a-251 chạy 14:45:28–14:46:27Z trên bundle B76dzOzd; bundle chỉ đổi sang DhWxpmb0 lúc 14:53:16Z — tức pass a-251 chạy HOÀN TOÀN trên bundle cũ, bundle đổi xảy ra SAU khi pass a kết thúc 7 phút, nên không thể gây ra −0,248 dB. (2) Đợt 252: cả 4 pass pan chạy trên CÙNG MỘT bundle DhWxpmb0 (md5 8f2569c9 xác minh trước mỗi pass; rebuild 17:44Z nội dung byte-identical) mà dị thường vẫn tái diễn và NẶNG HƠN (1/4, max 1,02 dB). **Kết luận: dị thường cửa sổ đầu vid KHÔNG phải artefact bundle-đổi.** Chữ ký còn lại: ramp leo mức chậm + đồng hồ chậm nặng trong lúc đo (pass a–d đều ~0,5×, load1 ~9,2 lúc cao điểm — xem §3.7); cả 4 pass đều warm-up chuẩn (191–230 frame). P2 không tự kết luận nguyên nhân gốc — cần luồng sở hữu xem xét đường decode vid-audio ở đầu phát dưới tải nặng (nghi ngờ: video element khởi động chậm hơn audio element khi CPU bão hòa; wav/mp3 cùng lúc không bị vì decode nhẹ hơn).

### 3.4 Volkey case A — 7/8 ĐẠT (run 1 VƯỢT 0,413 dB — parent phán)

Render `rvk252` (17:49:28–17:49:51Z, bundle DhWxpmb0): wav md5 `e332aa90` — byte-identical rvk242–251; start_time 0,0 (`probe252-rvk-kfvol.txt`). Gains kỳ vọng từ `computeClipGain` thật → 801 điểm, byte-identical 245–251 (md5 gains.json `54ae96fb…`). Cửa sổ render các run byte-identical 251: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12.

| run | thời gian (Z) | bundle | warmup | frames | wall | ctMax | firstSound | ct 7,0 @wall | clock | max ngoài [0,1) | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 17:51:09–17:53:31 | DhWxpmb0 | 193 | 3.002 | 90,08 s | 7,98 | 512,4 ms | 14,46 s | 0,484× | **0,413 dB** ([1,2) R −0,413) | **VƯỢT** |
| 2 | 17:53:42–17:55:13 | DhWxpmb0 | 209 | 3.554 | 90,04 s | 7,98 | 105,3 ms | 13,21 s | 0,530× | **0,217 dB** ([2,3) L −0,217) | **ĐẠT** |
| 3 | 18:37:11–18:39:05 | DhWxpmb0 | 360 | 5.397 | 90,02 s | 7,98 | 51,7 ms | 6,99 s | 1,001× | **0,167 dB** ([1,2) L +0,167) | **ĐẠT** |
| 4 | 18:39:21–18:41:15 | DhWxpmb0 | 356 | 4.681 | 90,01 s | 7,98 | 39,2 ms | 7,11 s | 0,985× | **0,162 dB** ([2,3) L −0,162) | **ĐẠT** |
| 5 | 18:41:35–18:43:33 | DhWxpmb0 | 286 | 4.703 | 90,04 s | 7,98 | 108,1 ms | 11,38 s | 0,615× | **0,218 dB** ([2,3) L −0,218) | **ĐẠT** |
| 6 | 18:43:39–18:45:36 | DhWxpmb0 | 329 | 5.314 | 90,04 s | 7,98 | 112,1 ms | 7,30 s | 0,959× | **0,179 dB** ([2,3) L −0,179) | **ĐẠT** |
| 7 | 18:45:47–18:47:44 | DhWxpmb0 | 357 | 4.478 | 90,04 s | 7,98 | 60,2 ms | 7,01 s | 0,999× | **0,116 dB** ([1,2) L +0,116) | **ĐẠT** |
| 8 | 18:47:58–18:50:02 | B6fQ6OR6 | 275 | 4.891 | 90,03 s | 7,98 | 117,7 ms | 9,98 s | 0,701× | **0,150 dB** ([1,2) L +0,150) | **ĐẠT** |

Bảng Δ chi tiết 8 run (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,472/−0,479 | −0,898/−0,902 | −0,812/−0,821 | −0,851/−0,859 | −0,917/−0,927 | −0,763/−0,771 | −0,969/−0,977 | −1,104/−1,116 |
| [1,2) | −0,272/**−0,413** | +0,062/−0,073 | +0,167/+0,029 | +0,160/+0,024 | +0,197/+0,058 | +0,155/+0,016 | +0,116/−0,022 | +0,150/+0,011 |
| [2,3) | −0,217/−0,207 | −0,217/−0,210 | −0,092/−0,083 | −0,162/−0,151 | −0,218/−0,212 | −0,179/−0,170 | −0,106/−0,100 | −0,130/−0,124 |
| [3,4) | −0,171/−0,158 | −0,107/−0,095 | −0,059/−0,050 | −0,114/−0,105 | −0,075/−0,067 | −0,109/−0,099 | −0,061/−0,050 | −0,090/−0,081 |
| [4,5) | +0,147/+0,132 | +0,092/+0,079 | +0,062/+0,047 | +0,057/+0,044 | +0,022/+0,005 | +0,069/+0,060 | +0,047/+0,031 | +0,037/+0,022 |
| [5,6) | +0,149/+0,151 | +0,031/+0,035 | +0,070/+0,072 | +0,066/+0,068 | +0,077/+0,077 | +0,046/+0,047 | +0,054/+0,054 | +0,065/+0,072 |
| [6,7) | +0,015/+0,018 | +0,018/+0,016 | +0,020/+0,019 | +0,020/+0,020 | +0,014/+0,016 | +0,021/+0,016 | +0,021/+0,021 | +0,022/+0,020 |
| [7,8) | −0,104/−0,104 | −0,069/−0,066 | −0,053/−0,052 | −0,065/−0,062 | −0,045/−0,046 | −0,079/−0,078 | −0,085/−0,086 | −0,107/−0,109 |

**Kết luận case A (8 run):** [1,2) L dương 7/8 run (+0,116…+0,197 dB) — lệch có hệ thống như 249/250/251; run 7 là run sạch nhất kể từ khi đo 8 run (max 0,116 dB, 0/14 ô vượt 0,12 dB tham chiếu). Lịch sử case A: 248: 2/4 vượt (F-248-P2-2); 249: 0/8 vượt (max 0,284 dB); 250: 1/8 vượt (run 6: 0,342 dB — F-250-P2-1 GIỮ MỞ); 251: 0/8 vượt (max 0,176 dB); **252: 1/8 vượt (run 1: 0,413 dB)**. **KHÔNG phải hồi quy bundle:** run 8 trên bundle mới B6fQ6OR6 (0,150 dB) nằm trong cùng phân bố với run 3–7 trên DhWxpmb0 (0,116–0,218 dB); không có bước nhảy theo bundle. **F-250-P2-1 GIỮ MỞ — parent phán trên dữ kiện 250 + 252 — đợt này có thêm 1 bằng chứng vượt (run 1), nhưng phân tích dày (§3.5) cho thấy đó là artefact lấy mẫu thưa, không phải chữ ký gain mới.**

**SỰ CỐ run 2 — marker DECODE lên giữa lúc ghi file (guarded-write hoạt động đúng, lần thứ 3 liên tiếp cứu P2):** run 2 chạy 17:53:42–17:55:13Z (3.554 frame, 90,04 s, ctMax 7,98, firstSound 105,3 ms); marker DECODE-MEASURING của P3-252 lên **17:55:30Z** (smoke P3, `probe-252-longA-normal-smoke.log`: "17:55:30 co DECODE-MEASURING da dat (smoke)") — SAU mẫu cuối cùng của run (~17:55:13Z, mẫu cuối t=90,04 s) nhưng TRƯỚC khi script ghi file; `saveJsonGuarded` đã chặn ghi và in JSON ra stdout (như thiết kế). Watcher `watch-vk2.log` ghi cờ HIỆN từ 17:55:31.951Z (trong lúc teardown script, không trong lúc lấy mẫu). **KHÁC 251: stdout lần này ĐẦY ĐỦ (tee vào `volkey252-run2.log`, 233.796 B) — JSON run 2 khôi phục hoàn chỉnh từ stdout (parse OK, 3.554 mẫu, ctMax 7,978667), KHÔNG cần chạy lại.** Dữ liệu run 2 HỢP LỆ (mọi mẫu lấy trước marker 17:55:30Z). File JSON chỉ được copy vào hidden_files lúc 17:59:28Z — xem §6 (vi phạm ghi trong cửa D1, P2 tự báo).

### 3.5 Đo dày quanh biên t=1,0 s trong [1,2) — vẫn là trễ hằng số, không phải transient biên

`volkey252-dense.py` (8 run; bin 50 ms đầu cửa sổ, rồi 100/300/500 ms; `volkey252-dense.txt`):

| bin | ΔL run 1–8 (dB) | ΔR run 1–8 (dB) | nhận xét |
|---|---|---|---|
| [0,9,1,0) | +0,06…+0,09 | +0,10…+0,14 | trước biên, đã dương nhẹ |
| [1,0,1,05) | +0,07…+0,15 (run 1: n=1) | +0,16…+0,24 | NGAY SAU BIÊN — KHÔNG phải lớn nhất |
| [1,05,1,1) | −0,01…+0,04 | +0,20…+0,28 | R lớn, L ~0 |
| [1,1,1,2) | +0,12…+0,20 | +0,10…+0,12 | |
| [1,2,1,5) | +0,14…+0,20 | **−0,20…−0,29** | R âm (artifact render như 249/250/251) |
| [1,5,2,0) | +0,16…+0,29 | +0,15…+0,27 | LỚN NHẤT ở run 1 (+0,286) — cuối cửa sổ |
| [2,0,3,0) | −0,22…−0,08 | −0,21…−0,08 | âm đều cả 8 run |

Max sub-bin |Δ| từng run: run 1: 0,286 ([1,5,2,0)); run 2: 0,225 ([1,0,1,05) R); run 3: 0,256 ([1,05,1,1) R); run 4: 0,264 ([1,05,1,1) R); run 5: 0,272 ([1,2,1,5) R); run 6: 0,275 ([1,2,1,5) R); run 7: 0,285 ([1,2,1,5) R); run 8: 0,278 ([1,05,1,1) R). **Artefact render kênh R ở [1,2,1,5) xuất hiện ở CẢ 8 run** (render R to hơn render L 0,20–0,41 dB trong bin này — đã biết từ 249/250/251).

**Giả thuyết "transient ngay sau biên t=1,0" BỊ BÁC lần nữa:** bin [1,0,1,05) KHÔNG phải lớn nhất trong bất kỳ run nào. Lệch lan đều khắp [1,2) và LỚN DẦN về cuối cửa sổ — chữ ký trễ thời gian hằng số (xem §3.5-249/250/251). Ước lượng trễ từ độ dốc dB của ramp (3,70 dB/s như 249/250/251, cùng phương pháp, từ ΔL [1,2)): run 2 ~17 ms, run 3 ~45 ms, run 4 ~43 ms, run 5 ~53 ms, run 6 ~42 ms, run 7 ~31 ms, run 8 ~41 ms — **phân bố trễ đợt này tương đương 251 (32–48 ms), không còn đuôi 92 ms của 250**. Run 1 KHÔNG ước lượng được (ΔL [1,2) âm −0,272 dB — ngoài mô hình trễ; xem dưới). Đây vẫn là trễ của CHUỖI ĐO, không phải lỗi gain của sản phẩm: render đúng, preview đúng, chỉ thời điểm gán mẫu lệch nhau.

**Giải thích run 1 (0,413 dB):** run 1 chạy dưới tải nặng nhất đợt (đồng hồ 0,484×, chỉ 3.002 frame/90 s ≈ 33 fps) nên lấy mẫu thưa: chỉ **2 mẫu trong ct [1,0,1,1)** (run 2: 7 mẫu; run 3–8: 6–7 mẫu) — đúng đoạn Δ dương (+0,1…+0,2 dB) nên phần dương hầu như không đóng góp vào RMS gộp của cửa sổ [1,2); trong khi bin [1,2,1,5) R −0,215 dB (artefact render) chiếm ưu thế → RMS gộp R −0,413 dB. Run 2 (đủ mẫu hơn ở đầu cửa sổ, đồng hồ 0,530×) cho max 0,217 dB. **P2 báo cả hai: số đo theo phương pháp đứng VƯỢT 0,30 dB + phân tích dày chỉ ra artefact lấy mẫu — parent phán.**

### 3.6 Volkey case B (kfvol237) + W1' = [0,4, 0,8) — ĐO THEO QUYẾT (k)-250

Render `kfvol237` (17:49:56–17:50:20Z, bundle DhWxpmb0): wav md5 `ded03b96` — byte-identical P1-237/242–251; start_time 0,0. Preview `kfvol252-xcheck.mjs` (4 run, tất cả trên bundle MỚI B6fQ6OR6).

| run | thời gian (Z) | bundle | warmup | frames | wall | endCt | ct 7,0 @wall | clock | W1 cũ max \|Δ\| | W1' max \|Δ\| | verdict cũ / W1' |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 18:50:54–18:51:24 | B6fQ6OR6 | 363 | 473 | 7,94 s | 7,91 | 7,04 s | 0,995× | **0,0162 dB** | **0,0251 dB** | **ĐẠT / ĐẠT** |
| 2 | 18:51:51–18:52:21 | B6fQ6OR6 | 362 | 497 | 8,79 s | 7,94 | 7,86 s | 0,891× | **0,0197 dB** | **0,0237 dB** | **ĐẠT / ĐẠT** |
| 3 | 18:52:31–18:53:00 | B6fQ6OR6 | 369 | 474 | 7,88 s | 7,90 | 6,98 s | 1,002× | **0,0734 dB** | **0,0305 dB** | **VƯỢT / ĐẠT** |
| 4 | 18:53:08–18:53:37 | B6fQ6OR6 | 366 | 476 | 7,95 s | 7,90 | 7,04 s | 0,994× | **0,0285 dB** | **0,0265 dB** | **ĐẠT / ĐẠT** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 | run 3 | run 4 |
|---|---|---|---|---|
| W1 [0,2,0,8) (cũ) | +0,0115/−0,0162 | +0,0095/−0,0197 | −0,0460/**−0,0734** | +0,0002/−0,0285 |
| W1-head [0,2,0,4) | −0,0016/+0,0018 | −0,0117/−0,0116 | **−0,1740/−0,1621** | −0,0375/−0,0325 |
| W1' [0,4,0,8) (quyết (k)-250) | +0,0179/−0,0251 | +0,0201/−0,0237 | +0,0162/−0,0305 | +0,0188/−0,0265 |
| W2 [1,7,2,3) | +0,0243/+0,0104 | +0,0238/+0,0105 | +0,0250/+0,0100 | +0,0238/+0,0110 |
| W3 [3,2,3,8) | +0,0015/+0,0014 | +0,0024/−0,0005 | +0,0018/+0,0017 | +0,0000/+0,0016 |
| W4 [4,7,5,3) | +0,0076/+0,0024 | +0,0070/+0,0033 | +0,0060/+0,0050 | +0,0057/+0,0029 |
| W5 [6,2,7,8) | +0,0047/+0,0028 | +0,0046/+0,0024 | +0,0051/+0,0020 | +0,0046/+0,0020 |
| R1 (chẩn đoán) | +0,4696/+0,2788 | (xem file analyze) | (xem file analyze) | (xem file analyze) |

**Phân tích run 3 (vượt tiêu chí cũ):** CHỈ W1 lệch (W2–W5 khớp nhau trong 0,005 dB giữa 4 run) → transient KHỞI ĐỘNG, không phải hồi quy bundle (cả 4 run cùng bundle B6fQ6OR6; run 1/2/4 ĐẠT với biên lớn). Toàn bộ độ lệch nằm ở đầu [0,2,0,4) (run 3: −0,174 dB) trong khi đuôi W1' [0,4,0,8) chỉ 0,0305 dB. Clock KHÔNG dự báo W1 Δ: run 3 clock nhanh nhất (1,002×) nhưng W1 vượt; run 2 clock chậm nhất (0,891×) W1 sạch nhất (0,0197 dB).

**ĐO W1' THEO QUYẾT (k)-250 — KẾT LUẬN:** W1' 4/4 ĐẠT (max 0,0305 dB, biên 0,0185 dB so với ngưỡng 0,049 dB); gộp với 14 run 247–251 (max 0,0315 dB), W1' nay có **18 run liên tiếp ≤0,0315 dB**. Tiêu chí cũ W1 fail 1/4 run đợt này (và 5/22 run 241–250 + 2/4 run 251 + 1/4 run 252 = 8/30 run, ~27%). F-243-P2-1 ĐÃ ĐÓNG ở (k)-250 — lần vượt tiêu chí cũ này không mở lại F; parent quyết nếu cần F mới cho tiêu chí cũ. Phương pháp: `kfvol252-xcheck-analyze.py` đã thêm khối phân tích cửa sổ con W1-head/W1' (cùng phương pháp RMS theo ct, render trừ start_time) — áp dụng cho cả 4 run; file analyze-run1..4.txt ghi đầy đủ.

### 3.7 Đồng hồ media — ĐẠT (4 pass yên 4/4)

Chuẩn (ii): yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy). ĐẠT = cả 2 pass yên đều 4/4 case ≥0,90×; 1/2 pass yên đạt → THEO DÕI.

| pass | bundle | load1 trước | warmup | wav | mp3 | sweep | vid | verdict |
|---|---|---|---|---|---|---|---|---|
| a | DhWxpmb0 | — | 230 | 0,53× | 0,51× | 0,51× | 0,49× | context — 0/4 |
| b | DhWxpmb0 | — | 211 | 0,53× | 0,49× | 0,51× | 0,50× | context — 0/4 |
| c | DhWxpmb0 | — | 191 | 0,50× | 0,50× | 0,51× | 0,49× | context — 0/4 |
| d | DhWxpmb0 | — | 196 | 0,59× | 0,61× | 0,62× | 0,59× | context — 0/4 |
| q1 | B6fQ6OR6 | **1,30** | **359** | **1,00×** | **0,99×** | **0,94×** | **1,00×** | **YÊN — 4/4 ĐẠT** |
| q2 | B6fQ6OR6 | **1,73** | **340** | 0,85× | **0,97×** | **1,00×** | **1,00×** | YÊN — 3/4, không đạt |
| q3 | B6fQ6OR6 | **2,23** | **357** | **1,00×** | **1,00×** | **0,99×** | **0,90×** | **YÊN — 4/4 ĐẠT** |
| q4 | B6fQ6OR6 | **2,64** | **359** | **1,00×** | **1,00×** | **1,00×** | **0,93×** | **YÊN — 4/4 ĐẠT** |
| q5 | B6fQ6OR6 | **1,72** | **357** | **0,98×** | **0,94×** | **1,00×** | **1,00×** | **YÊN — 4/4 ĐẠT** |
| q6 | B6fQ6OR6 | **1,03** | **291** | 0,56× | 0,57× | 0,77× | 0,84× | KHÔNG yên (warmup 291 < 300) — 0/4, không tính |
| q7 | B6fQ6OR6 | **1,03** | **358** | **1,00×** | 0,89× | **1,00×** | **1,00×** | YÊN — 3/4, không đạt |

**Verdict đồng hồ đợt 252 = ĐẠT (4 pass yên đạt 4/4):** q1/q3/q4/q5 yên 4/4. **Lần thứ 3 liên tiếp ĐẠT kể từ chuẩn (ii)** (250: 4/4 pass yên; 251: 3/6 pass yên; 252: 4/6 pass yên). **Warmup ≥300 KHÔNG đảm bảo 4/4** (q2 warmup 340 → 3/4; q7 warmup 358 → 3/4 — mỗi pass hỏng đúng 1 case: q2 wav 0,85×, q7 mp3 0,89×). **q6 là ngoại lệ đáng ghi:** warmup chỉ 291 frame (<300) và đồng hồ 0/4 (0,56–0,84×) dù load1 thấp nhất (1,03) — warmup ngắn đi cùng đồng hồ chậm; q6 KHÔNG tính là yên theo chuẩn (ii). **Load1 cao KHÔNG dự báo đồng hồ tệ:** q4 load1 cao nhất (2,64) vẫn 4/4 — trong khi q2/q7 load1 thấp (1,03–1,73) chỉ 3/4. Chậm không đều theo tải từng lúc, không tương quan chặt với load1 — cùng kết luận 248/249/250/251. Chi tiết ctMax/totalMs/frames: `clock252-results.txt` + `clock252-q-results.txt`. Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey 0,484/0,530/1,001/0,985/0,615/0,959/0,999/0,701× (251: 0,721/0,678/1,001/0,968/0,983/1,003/0,984/1,004× — đợt này CHẬM HƠN ở run 1/2/5/8, do tải đầu đợt + rebuild bundle giữa đợt); kfvol run 1 0,995× / run 2 0,891× / run 3 1,002× / run 4 0,994× (251: 0,722/1,004/0,999/0,564×).

### 3.8 (A) — marker KHÔNG sớm (P2 quan sát; verdict thuộc P3-252)

Slot (A) 17:35:51–17:45:51Z: P2 có 4 lần chạy nặng trong/tràn slot (render 6-spec 17:42:13–17:42:55 + pan b/d/a, pan c bắt đầu 17:47:20Z sau slot, kết thúc 17:48:37Z); marker DECODE đầu tiên của P3 **17:55:30Z** — **9m39s SAU khi slot kết thúc** (251: marker 6m56s sau slot). P3-252 chờ ~20 phút sau mở đợt mới smoke. Đồng hồ ĐẠT → (A) có đủ cả hai tiêu chí theo quan sát của P2, nhưng **(A) verdict thuộc P3-252 (chưa nộp LIMITS lúc P2 viết)** — parent quyết. P2 không đề xuất thay đổi cơ chế (A).

## 4. Đồng hồ — chi tiết ctMax / totalMs / frames (xem `clock252-results.txt` + `clock252-q-results.txt`)

a wav 3,19/6,08/190; mp3 3,10/6,07/211; sweep 3,73/7,37/246; vid 2,51/5,12/171. b wav 3,17/6,03/220; mp3 3,01/6,09/212; sweep 3,75/7,38/269; vid 2,50/5,01/181. c wav 3,05/6,07/204; mp3 3,03/6,05/195; sweep 3,69/7,31/242; vid 2,44/5,01/156. d wav 3,54/6,00/207; mp3 3,68/5,99/216; sweep 4,55/7,31/254; vid 2,94/4,99/170. q1 wav 5,98/5,99/359; mp3 5,96/6,00/358; sweep 6,89/7,31/422; vid 4,97/5,00/300. q2 wav 5,17/6,06/318; mp3 5,79/6,00/349; sweep 7,33/7,31/439; vid 4,97/4,99/300. q3 wav 5,97/5,99/358; mp3 6,01/5,99/360; sweep 7,25/7,30/437; vid 4,51/5,00/282. q4 wav 5,97/6,00/358; mp3 6,00/6,00/361; sweep 7,31/7,31/439; vid 4,65/4,99/283. q5 wav 5,84/5,99/349; mp3 5,65/6,00/350; sweep 7,33/7,31/439; vid 4,99/5,00/300. q6 wav 3,39/6,01/216; mp3 3,40/5,99/226; sweep 5,64/7,37/368; vid 4,21/4,99/270. q7 wav 5,97/5,99/358; mp3 5,34/5,99/337; sweep 7,28/7,31/438; vid 4,97/4,99/300.

**22/44 case ≥0,90× ở pass a–d + q1–q7** (a 0 + b 0 + c 0 + d 0 + q1 4 + q2 3 + q3 4 + q4 4 + q5 4 + q6 0 + q7 3); 251: 27/44 ở a–d + q1–q7. Đồng hồ chậm tập trung ở đầu đợt (dưới tải song song 10 luồng + D1 chạy) rồi hồi phục hoàn toàn sau khi D1 đóng (q1/q3/q4/q5 đều 4/4); q6 là điểm chậm đơn lẻ giữa đợt (warmup 291).

## 5. Thay đổi code đợt này: KHÔNG ĐỔI CODE

**File đổi (0 file, trong repo-1 — stage theo paths file chỉ gồm LIMITS + .done, KHÔNG push):** P2 không sửa code nào đợt này (bob fail-open đợt 249 đã đứng; xem xét tiêu chí W1 là công việc đo + đề xuất, không phải sửa code).

**Kiểm chứng code:** unit test `media.fpsProbe94P2.test.ts` — **PASS 12/12 FAIL 0** (chạy bằng esbuild bundle + node, 19:02Z). `npx tsc --noEmit -p apps/web/tsconfig.json` — **exit 0** (19:01Z). Vite build 19:01Z — build ra `/tmp/vite252-dist` (KHÔNG ghi đè dist thật để khỏi làm xáo trộn đo của P1-252), `index-B6fQ6OR6.js` (md5 `3d284e5b`, 1.806.848 B) **byte-identical dist đang chạy** (xem §2). Cảnh báo chunk >500 kB (đã có từ trước, không mới). **Lưu ý:** P2 KHÔNG build lại dist thật đợt này (không có fix cần đưa vào bundle); dist hiện tại vẫn là build của luồng khác (B6fQ6OR6, 18:47:17Z).

**Đường cụt/sự cố setup đã khắc phục trong đợt (ghi rõ để đợt sau khỏi lặp lại):** (1) Pan d lần đầu ENOENT vì dist/assets đang bị rebuild (17:44:45Z) — chạy lại thành công 17:45:02Z; bài học: khi một pass fail vì dist đang đổi, kiểm tra md5 bundle trước khi chạy lại (nội dung byte-identical thì chạy lại ngay). (2) Volkey run 2 bị chặn ghi do marker DECODE — lần này stdout ĐẦY ĐỦ nhờ tee ngay vào file log (bài học 251 đã áp dụng: lưu stdout vào file trong cùng exec, không trông chờ log nền). (3) **VI PHẠM §6 — ghi 4 file trong cửa D1 do race gate/marker** (xem §6). (4) Bundle đổi giữa đợt (18:47:17Z, DhWxpmb0 → B6fQ6OR6) trong lúc volkey run 7 đang chạy — run 7 không ảnh hưởng (đã load bundle cũ); run 8 + kfvol + q chạy trên bundle mới; P2 ghi `bundleName`/`bundleMd5` từng run nên mọi bảng đều đối chiếu đúng bundle.

## 6. Gate — P2: VI PHẠM TỰ THÂN 1 LẦN (4 file trong cửa D1)

- **VI PHẠM F-252-P2-1 (P2 tự báo, chờ parent phán):** D1 driver-252 bắt đầu 17:59:17Z, marker DECODE-MEASURING lên 17:59:17.925Z. P2 kiểm gate lúc 17:59:17Z còn SẠCH (marker lên sau gate check <1 s — race), rồi exec tiếp theo copy 4 file vào hidden_files lúc **17:59:28.836Z** (volkey252-preview-run2.json 268.910 B; volkey252-analyze-run1.txt; volkey252-analyze-run2.txt; volkey252-dense.txt) — **~11 s SAU khi marker D1 lên, tức TRONG cửa D1**. P2 phát hiện khi gate check cuối exec đó báo GATE DO. Đây là vi phạm quy tắc "0 file ghi trong cửa" — P2 tự báo đầy đủ, không giấu. Giảm nhẹ: 4 file nhỏ (~270 KB) ghi vào thư mục riêng của P2 (hidden_files/round252-p2), không ghi vào repo-1, không chạm thư mục P3; ghi lúc D1 mới khởi động (17:59:17Z, driver còn setup), không phải lúc decode đang đo; dữ liệu run 2 bản thân nó hợp lệ (mọi mẫu lấy trước marker S1 17:55:30Z). Nhưng quy tắc là quy tắc — **parent phán DECODE chain 87 → ? và có tính đây là 1 vi phạm DECODE của P2 hay không**. Bài học: sau MỖI lần gate check sạch, kiểm gate LẠI ngay trước lệnh ghi (không chỉ trước exec); khi một cửa vừa kết thúc, chờ thêm vài giây và kiểm gate lần nữa trước khi copy file (cửa sau có thể mở ngay sau cửa trước — 251: S1 kết thúc 14:56:00, D1 bắt đầu 14:56:09, chỉ cách 9 s; 252: S1 kết thúc 17:59:00, D1 bắt đầu 17:59:17, cách 17 s).
- **Cửa DECODE của P3 (theo P3-252 — P2 đối chiếu):** S1 smoke 17:55:30–17:59:00Z exit=0 (`probe-252-longA-normal-smoke.log`: marker lên 17:55:30, "exit=0 17:59:00"); D1 driver long 17:59:17–18:36:56Z (`driver-252.log`: "17:59:17 MARKER DECODE-MEASURING DAT (driver-252 bat dau, go khi TOAN BO driver xong)" → "18:36:56 MARKER DECODE-MEASURING GO (trap, driver-252 ket thuc/bi kill)" — exit status D1 P2 không thấy trong log, P3-252 báo). P2 chờ trong cửa (17:55:30–18:36:56Z), không ghi/không chạy nặng trong cửa — NGOẠI TRỪ 4 file vi phạm trên (ghi 17:59:28Z, trong D1). Quét cửa P3 (S1/D1 có file nào ngoài round252-p3): **chờ P3-252 nộp LIMITS** — P2 không tự quét thay P3; parent phán (tiền lệ 241–251).
- **Cửa W1:** P2 KHÔNG gặp cửa W1 nào trong cả đợt — mọi lần kiểm gate của P2 (trước mỗi lần ghi/chạy nặng, từ 17:41Z đến 19:02Z, ~30 lần) đều CLEAR trừ lúc cửa DECODE; **T4-252 CHƯA NỘP lúc P2 viết LIMITS này** nên P2 không xác nhận toàn đợt về W1 — parent/T10 đối chiếu T4 khi T4 nộp (cùng lưu ý như P3 §13.1 đợt 250). P2: 0 vi phạm W1 tự thân.
- **DECODE chain: [PARENT PHÁN]** (P2 0 vi phạm S1; D1: 1 lần vi phạm tự báo — xem trên; neo parent-251: DECODE 85 → 87). **W1 0-vi-phạm chain: GIỮ 1** (neo vào đợt 252 là 1 theo (i)-251; P2 không gặp cửa W1 nào đợt này — chờ T4-252 xác nhận; parent phán).
- **Kỷ luật gate của P2 đợt này:** kiểm gate TRỰC TIẾP trước mỗi lần ghi/chạy nặng (không pipe qua tail/head với `&&` — bài học F-248-P1-2/3); kiểm gate và lần ghi trong CÙNG MỘT exec; script render đã vá guarded-write (`saveJsonGuarded` — pan/volkey/kfvol/render 6-spec/rvk/kfvol đều có guard); watcher `run-heavy252.sh` + `watch-flag252.sh` chạy kèm mọi lần chạy nặng; log watcher ở `/tmp/round252-p2/` (copy vào hidden_files chỉ sau gate sạch — **nhưng lần copy đầu tiên (17:59:28Z) chính là vi phạm §6**; các lần copy sau đều sau gate sạch). **Bằng chứng guard hoạt động lần 3:** volkey run 2, marker lên 17:55:30Z — 0 file ghi, JSON in stdout đầy đủ (xem §3.4); lần thứ 3 liên tiếp sau pan-c đợt 250 và volkey run 2 đợt 251, P2 có 0 vi phạm DECODE **do guard** — nhưng lần này P2 LẠI vi phạm do race ở bước copy tay (xem trên).

## 7. Nợ + đề xuất cho parent (chờ quyết ở §14.2)

1. **Cửa sổ đầu vid 1/4 (pass c −1,019610 dB — tệ nhất từng đo) — parent quyết chuỗi 4/4 sạch:** cả hai cách đọc đều ĐỨT (ngưỡng 0,05 dB và ngưỡng 0,069 dB tiền lệ 244) — xem §3.3. Giả thuyết bundle-đổi BỊ BÁC (2 bằng chứng). Đề xuất: giao luồng sở hữu xem xét đường decode vid-audio ở đầu phát dưới tải nặng.
2. **Volkey A run 1 max 0,413 dB VƯỢT 0,30 dB — parent phán có tính là F-250-P2-1 tái diễn hay artefact đo** (xem §3.4/§3.5: phân tích dày + lấy mẫu thưa dưới đồng hồ 0,484×). Các run 2–8 đều ĐẠT (max 0,218 dB).
3. **Volkey B / W1': 4/4 ĐẠT (max 0,0305 dB) — W1' nay 18 run liên tiếp ≤0,0315 dB.** Tiêu chí cũ W1 vượt 1/4 (run 3: 0,0734 dB, toàn bộ ở đầu [0,2,0,4)); F-243-P2-1 ĐÃ ĐÓNG ở (k)-250 — parent quyết có cần F mới cho tiêu chí cũ hay giữ nguyên W1' làm chuẩn duy nhất.
4. **Đồng hồ ĐẠT (4 pass yên 4/4) — parent xác nhận verdict + giữ chuẩn (ii) + warmup ≥300.** Lưu ý q6: warmup 291 (<300) đi cùng đồng hồ 0/4 — warmup ngắn là tín hiệu cảnh báo, không chỉ là điều kiện loại.
5. **(A) marker KHÔNG sớm (17:55:30Z, sau slot 9m39s) — parent xác nhận + quyết (A) theo P3-252.**
6. **VI PHẠM GATE của P2 (§6) — parent phán DECODE chain 87 → ? + có tính là 1 vi phạm DECODE của P2 hay không.**
7. **Tone max 0,050595 dB — biên chỉ còn 0,0044 dB so với ngưỡng 0,055 dB (hẹp nhất từ trước đến nay).** Nếu xu hướng tệ dần tiếp tục (0,048364 → 0,048890 → 0,050595), tone có thể chạm ngưỡng trong 1–2 đợt tới — parent xem xét có cần luồng sở hữu kiểm tra độ ổn định pan −0,5 hay không.
8. **Dị thường postfix mix đợt 251 (nested240 start_time 0, chạy lại byte-identical 0,0000 dB — không phải hồi quy): theo (m)-251, luồng sở hữu render nested xem xét.** P2-252 không đo postfix nên không có dữ kiện mới; ghi nhận ở đây để đợt sau đối chiếu nếu luồng sở hữu có kết luận.

## 8. Workdir + file inventory

- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round252-p2/` — script: `pan252.mjs`, `render252.mjs`, `render252-vk.mjs`, `render252-kfvol-xcheck.mjs`, `volkey252.mjs`, `volkey252-gains.ts/.json`, `volkey252-dense.py`, `kfvol252-xcheck.mjs`, `kfvol252-xcheck-analyze.py`, `kfvol252-xcheck-analyze-run1.py`, `analyze252.py`, `max252.py`, `warmup252.py`, `clock252.py`, `gate252.sh`, `watch-flag252.sh`, `run-heavy252.sh`, `probe252.py`, `rms252.py`, `bob252.mjs`, `bob252-mae.py`; kết quả JSON: `pan252a/b/c/d/q1/q2/q3/q4/q5/q6/q7-results.json`, `render252-results.json`, `render252-vk-results.json`, `render252-kfvol-xcheck-results.json` (= kfvol run4), `volkey252-preview-run1/2/3/4/5/6/7/8.json`, `volkey252-preview.json` (= run8), `kfvol252-xcheck-results-run1/2/3/4.json`, `kfvol252-xcheck-results.json` (= run4); phân tích: `analyze252-results.txt`, `max252-results.txt`, `warmup252-results.txt`, `clock252-results.txt`, `clock252-q-results.txt`, `volkey252-analyze-run1/2/3/4/5/6/7/8.txt`, `volkey252-dense.txt`, `kfvol252-analyze-run1/2/3/4.txt`; probe: `probe252-6spec.txt`, `probe252-rvk-kfvol.txt`, `probe252-rvk.json`, `probe252-kfvol.json`; `media/`, `out/` (mp4/wav render); log chạy: `render252-run.log`, `pan252-{a,b,c,d,q1..q7}-run.log`, `volkey252-run{1..8}.log`, `render252-vk-run.log`, `render252-kfvol-run.log`, `kfvol252-run{1..4}.log`.
- Thời gian các phép đo của P2 (giờ Z 07/12/2026): render 6-spec 17:42:13–17:42:55; pan b 17:43:14–17:44:39, d (lần đầu fail ENOENT 17:44:45) 17:45:02–17:46:03, a 17:46:09–17:47:16, c 17:47:20–17:48:37; render rvk/kfvol 17:49:28–17:50:20; volkey run 1 17:51:09–17:53:31; volkey run 2 17:53:42–17:55:13 (marker S1 lên 17:55:30Z, ghi bị chặn — JSON khôi phục từ stdout); chờ DECODE S1 17:55:30–17:59:00 + D1 17:59:17–18:36:56; volkey run 3 18:37:11–18:39:05, run 4 18:39:21–18:41:15, run 5 18:41:35–18:43:33, run 6 18:43:39–18:45:36, run 7 18:45:47–18:47:44, run 8 18:47:58–18:50:02 (bundle đổi 18:47:17Z); kfvol run 1–4 18:50:54–18:53:37; q1–q7 18:53:55–19:00:10; tsc 19:01; vite build (/tmp) 19:01; unit test 19:02; phân tích + LIMITS 19:03–19:05. Tất cả trên boot #213.
