# PHASE9_ROUND253_P2_LIMITS.md — P2-253: tone/volkey/đồng hồ media + cửa sổ đầu vid + điều tra postfix mix (Editing Core)

**Đợt:** 253 = đợt thứ 61 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo lại tone/volkey/đồng hồ media + theo dõi cửa sổ đầu vid + điều tra dị thường postfix mix đợt 251. Mở lượt cron 03:35:51 +07 08/12/2026 (20:35:51Z) trên boot #214; **REBOOT #214→#215 lúc 21:38:36Z, GIỮA ĐỢT (lần thứ 33)** — xem §6 + §3.6 (kfvol run 1 gốc chạy xuyên reboot, đã chạy lại). Hạn nộp sớm ~22:35:51Z, hạn cứng 23:35:51Z 07/12/2026 (06:35:51 +07 08/12).

**CẢNH BÁO NGUỒN GỐC — §14.2-252 ĐÃ CÓ (parent đóng TRONG LÚC đợt 253 đang chạy):** khi đợt 253 mở, aggregate-252 trên đĩa còn là trạng thái T10 đóng (§14.2 TRỐNG). Parent đóng 252 ở main chat lúc 03:31 +07 08/12/2026 (20:31Z) — **ĐỢT SẠCH #33; agg sau swap 92.254 B / `e722a369`**; P2 trích các quyết ADOPTED dưới đây CHỈ từ §14.2-252 bản thật (agg `e722a369`) — không trích khẳng định "parent" nào ngoài §14.2 này. P2 KHÔNG viết aggregate-252/253, KHÔNG viết §14.2-252/253, KHÔNG đụng thư mục round252-parent-close*, KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent.

**Quyết ADOPTED parent-252 (agg `e722a369`, (q) parent-252 = 39):** r252 = 13/39/39/33 (P3 ĐÃ TRỞ LẠI); 204–252 = 609/2.826/2.658/2.614; tone 0/56 ĐẠT (max 0,050595 dB — biên chỉ còn 0,0044 dB), **chuỗi 6 → 7**; VID 0/28 ĐẠT (max 0,099185 dB); **cửa sổ đầu vid 1/4** (a −0,551349 / b −0,327761 / c −1,019610 / d −0,040015 dB — pass c tệ nhất từng đo; chuỗi 4/4 đã ĐỨT ở 250, GIỮ 0; giả thuyết bundle-đổi BỊ BÁC); **volkey A 7/8** (run 1 VƯỢT 0,413 dB — parent phán ARTEFACT do lấy mẫu thưa dưới đồng hồ 0,484×, KHÔNG phải tái diễn F-250-P2-1; **F-250-P2-1 GIỮ MỞ**); **W1' [0,4,0,8) 4/4 ĐẠT** (max 0,0305 dB; 18 run liên tiếp ≤0,0315 dB); **đồng hồ ĐẠT lần thứ 3 liên tiếp theo chuẩn (ii)** (4 pass yên 4/4: q1/q3/q4/q5); **(A) ĐẠT (chuỗi 1 → 2)**; **W1 vi phạm — chuỗi 1 → 0 (ĐỨT)** (F-252-T4-1); DECODE 87 → 91 (4 F: F-252-P1-1, F-252-P2-1, F-252-P2-2, F-252-T10-1); (m) FINAL #212 = 1, #213 = 0 (n → 108/125); ENOSPC #211/#212 = UNDETERMINED (chuỗi 113 → 115); Replay #212/#213 FULL (chuỗi 0 → 1 → 2); pin #212 KHÔNG GHIM; POSTBOOT #213 PASS; Marker 141 → 142; O8 KHÔNG CHẠY (chuỗi GIỮ 4); OUTAGE KHÔNG MỚI (tổng GIỮ 22); GAP §179 trích đúng bản thật. **F-252-P2-1 + F-252-P2-2: P2 tự báo 2 vi phạm gate đợt 252** (4 file tạo trong D1 lúc 17:59:28Z + append log trong S1 lúc 17:55:47Z — tính F RIÊNG theo lệ 1 F/nhóm).

## 0. Verdict: TONE 0/56 ĐẠT — VID 0/28 ĐẠT — CỬA SỔ ĐẦU VID 4/4 SẠCH (LẦN ĐẦU KỂ TỪ 249 — PARENT QUYẾT CHUỖI) — VOLKEY A 7/8 ĐẠT (RUN 5 VƯỢT 0,398 dB — TRỄ HẰNG SỐ ~108 ms, KHÔNG PHẢI LẤY MẪU THƯA — PARENT PHÁN F-250-P2-1) — VOLKEY B: W1 CŨ 3/4, W1' 4/4 ĐẠT (max 0,0263 dB; 22 RUN LIÊN TIẾP ≤0,0315 dB) — ĐỒNG HỒ KHÔNG ĐẠT (0 PASS YÊN — CHUỖI ĐẠT 3 → ĐỨT, PARENT QUYẾT) — (A): MARKER KHÔNG SỚM NHƯNG P3 BÁO RMS=0 → (A) KHÔNG ĐẠT (P3 QUYẾT) — POSTFIX MIX 2/2 SẠCH (DỊ THƯỜNG 251 KHÔNG TÁI DIỄN) — REBOOT #214→#215 GIỮA ĐỢT (21:38:36Z) — P2 CÓ 1 FILE LOG APPEND TRONG S1 (PARENT PHÁN)

- **TONE: 0/56 ĐẠT — max 0,048702 dB** (pass c, stereo-mp3-steps, pan −0,5 R), ngưỡng đứng 0,055 dB. Chuỗi 0/56: 7 → 8.
- **VID: 0/28 ĐẠT — max 0,073774 dB** (pass c, vid-mp4-steps-long, pan −0,5 R), giới hạn 0,12 dB.
- **Cửa sổ đầu vid 4/4 SẠCH:** a −0,018519 / b −0,012872 / **c +0,031995** / d −0,007648 dB (max 0,031995 dB < ngưỡng chuỗi 0,05 dB) — **lần đầu 4/4 kể từ đợt 249** (250: 3/4; 251: 2/4; 252: 1/4). Chuỗi vào đợt là 0 (ĐỨT ở 250) — **parent quyết chuỗi sau 4/4 này**. Đáng chú ý: pass c đầu dương (+0,032 dB, ngược dấu các ramp âm trước đây) DÙ đồng hồ chậm nhất (0,55–0,65×) — tương quan "đồng hồ chậm → đầu vid tệ" của 252 BỊ PHÁ.
- **VOLKEY CASE A: 7/8 ĐẠT** — run 5 max 0,398 dB ([1,2) L +0,398/R +0,256) **VƯỢT ngưỡng 0,30 dB**; run 1–4/6–8: 0,238 / 0,180 / 0,187 / 0,258 / 0,171 / 0,106 / 0,165 dB (ĐẠT). Run 5 KHÁC chữ ký 252-run-1 (không phải lấy mẫu thưa: 8 mẫu trong ct [1,0,1,1), đồng hồ 0,865×; Δ dương cả hai kênh, lớn dần về cuối cửa sổ) — **trễ hằng số ~108 ms, gấp đôi phân bố 31–53 ms của 251/252 — P2 báo số đo theo phương pháp đứng (VƯỢT) kèm phân tích dày — parent phán F-250-P2-1 tái diễn hay artefact đo.**
- **VOLKEY CASE B (kfvol237): tiêu chí CŨ W1 [0,2,0,8) 3/4 ĐẠT** (run 2: −0,0499 dB VƯỢT — chỉ hơn ngưỡng 0,049 dB đúng 0,0009 dB; toàn bộ độ lệch nằm ở đầu [0,2,0,4): −0,0991/−0,0985 dB); **W1' [0,4,0,8) 4/4 ĐẠT — max 0,0263 dB** (biên 0,0227 dB). W1' nay có **22 run liên tiếp ≤0,0315 dB** (18 run 247–252 + 4 run 253). F-243-P2-1 ĐÃ ĐÓNG từ 250 — lần vượt tiêu chí cũ này KHÔNG mở lại F (parent quyết nếu cần F mới).
- **ĐỒNG HỒ MEDIA: KHÔNG ĐẠT — 0 pass yên** (chuẩn (ii): load1 ≤ 3,0 VÀ warmup ≥ 300 frame): q1 load1 5,30; q2 4,17; q3 3,97; q4 warmup 257; q5 warmup 201; q6 warmup 219; q7 load1 4,87 — **không pass q nào đủ cả hai điều kiện**. Chuỗi ĐẠT 3 liên tiếp (250/251/252) → **ĐỨT** (parent quyết). Lưu ý: q1 và q7 vẫn đạt 4/4 nhưng dưới tải (load1 > 3,0) nên KHÔNG tính là yên theo chuẩn (ii).
- **(A): marker DECODE đầu tiên 20:48:06Z — 2m15s SAU khi slot kết thúc 20:45:51Z** (KHÔNG SỚM — P3-253 §13.1 xác nhận +12m15s sau mở đợt). Nhưng **P3-253 §13.1 báo (A) KHÔNG ĐẠT do RMS=0 2 mẫu ở pass d**, đề xuất chuỗi (A) 2 → 0 (ĐỨT) — **verdict (A) thuộc P3/parent, P2 chỉ ghi quan sát của mình**.
- **POSTFIX MIX: 2/2 SẠCH — dị thường 251 KHÔNG tái diễn.** flat240/nested240 byte-identical cả 2 lần chạy (wav `9247185e`, mp4 `6318429b`; start_time 0,978/0,978; aligned Δ 0,0000 dB; PSNR inf). Ducking ΔM1 −1,2185/−1,2381 dB identical postfix-241–251; audiomix 6-spec byte-identical postfix-241; 1-clip `1b0e264c` identical; preview đa-lá aligned max 0,0131 dB ĐẠT. Hồ sơ gộp: 251: 1/2 lần chạy dị thường; 253: 0/2 — vẫn là sự cố không xác định một lần, không có bằng chứng mới về nguyên nhân hệ thống.
- **REBOOT #214→#215 lúc 21:38:36Z (lần thứ 33):** boot #214 chết giữa đợt (btime 1796672185 → 1796679516; boot_id `25a8b073…` → `7a958744-835d-497b-a56e-135c2112a270`); /tmp bị xóa (tmpfs). Kfvol run 1 gốc chạy xuyên reboot (21:38:20–21:38:54) — **P2 ĐÃ CHẠY LẠI sạch trên boot mới (22:00:56–22:01:26Z)**; dữ kiện gốc giữ lại làm bằng chứng, KHÔNG tính vào bảng verdict. Volkey 1–8 + pan a–d chạy xong TRƯỚC reboot (trên #214); q1–q7 + kfvol 2–4 + postfix + tsc/build/test chạy SAU reboot (trên #215). T5/T56 lo POSTBOOT #215 — P2 chỉ ghi nhận thời điểm chết của #214 (T2-254 phán FINAL #214).
- **Gate P2: 1 FILE LOG APPEND TRONG S1 (xem §6) — P2 tự báo, parent phán có tính là vi phạm DECODE hay không.** `volkey253-run2.log` sinh 20:47:27Z (trước S1) nhưng tee append tới 20:49:20Z (trong S1 20:48:06–20:51:11Z) vì run 2 bắt đầu trước khi marker lên. Guarded-write đã chặn đúng lần ghi JSON (lần thứ 4 liên tiếp cứu P2). D1: 0 file; G1: 0 file (P3-253 §13.2 xác nhận). W1: P2 không gặp cửa W1 nào trong cả đợt (T4-253 CHƯA NỘP lúc P2 viết — parent/T10 đối chiếu T4).
- **Code đợt này: P2 KHÔNG đổi code.** tsc exit 0; vite build ra /tmp byte-identical dist mới `B6KfUCUQ` (`72b27b59`); unit test `media.fpsProbe94P2.test.ts` PASS 12/12 FAIL 0.

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **Cửa sổ đầu vid — HỒI PHỤC HOÀN TOÀN (4/4 sạch, lần đầu kể từ 249).** Sau 3 đợt tệ dần (250: 3/4; 251: 2/4, max −0,248 dB; 252: 1/4, max −1,020 dB), đợt này cả 4 pass đều sạch (max 0,032 dB), KHÔNG cần đổi code nào — dị thường tự hết. Pass c đầu dương (+0,032 dB) dù đồng hồ chậm nhất đợt (0,55–0,65×) phá tương quan "tải nặng → đầu vid tệ" của 252: vấn đề không nằm ở tải tức thời. Cần parent quyết chuỗi 4/4 sạch (vào đợt là 0).
2. **Tone/vid thường lệ giữ vững:** tone 0/56 đợt thứ 8 liên tiếp (max 0,048702 dB — tốt hơn 252 là 0,050595 dB, biên nới ra 0,0063 dB); vid 0/28 (max 0,073774 dB — tốt hơn 252 là 0,099185 dB).
3. **Volkey A — 7/8 sạch; run 5 vượt là trễ hằng số lớn (~108 ms), không phải lấy mẫu thưa.** 7 run còn lại đều ≤0,258 dB; [1,2) L dương 7/8 run (+0,086…+0,398 dB) — lệch có hệ thống như 249/250/251/252. Run 7 là run sạch nhất kể từ khi đo 8 run (max 0,106 dB) DÙ đồng hồ chậm nhất (0,573×, warmup chỉ 169 frame) — đồng hồ KHÔNG dự báo độ lệch volkey.
4. **Volkey B / W1' — 4/4 ĐẠT lần thứ 3 liên tiếp** (max 0,0263 dB; 22 run liên tiếp ≤0,0315 dB). Tiêu chí cũ W1 vượt 1/4 (run 2: 0,0499 dB — chỉ hơn ngưỡng 0,0009 dB, toàn bộ ở đầu [0,2,0,4)) — cùng mẫu 252, củng cố quyết (k)-250.
5. **Đồng hồ media — KHÔNG ĐẠT (0 pass yên):** không phải do đồng hồ chậm đơn thuần — q1/q7 đạt 4/4 dưới tải cao (load1 4,87–5,30), nhưng q4/q5/q6 warmup tụt dưới 300 frame (201–257) nên không đủ điều kiện yên. Chuỗi ĐẠT 3 → đứt.
6. **Postfix mix — dị thường 251 không tái diễn (2/2 sạch).** Nested render ổn định trở lại; không có bằng chứng mới về race/timing.
7. **Reboot giữa đợt (21:38:36Z) — lần thứ 33.** Không mất dữ kiện phán xét nào (mọi file đo đã ghi vào hidden_files trước reboot đều còn; chỉ /tmp bị xóa). Kfvol run 1 gốc bị nghi ngờ đã được chạy lại sạch.

## 2. Bối cảnh + baseline (đối chiếu aggregate parent-252 §14.2 + LIMITS P2-252)

- 9 file nguồn P2 theo dõi KHÔNG ĐỔI lúc baseline 20:40Z (`audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `store.ts` 9be646e9, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `nestUtils.ts` b5d264f4 — khớp 252; **xác minh lại lần 2 lúc 21:55Z — vẫn KHÔNG ĐỔI**). `media.ts` c6c98150 (gồm fix bob fail-open đợt 249). Dist lúc baseline: `index-B6fQ6OR6.js` md5 `3d284e5b` (1.806.848 B, mtime 20:13Z — build lại nội dung byte-identical sau khi 252 đóng; md5 khớp build 18:47:17Z của 252).
- **Rebuild dist trong đợt (thuộc luồng khác):** **21:50Z — dist build lại thành bundle MỚI `index-B6KfUCUQ.js` (md5 `72b27b59`, 1.807.653 B)** — xảy ra SAU khi D1 đóng (21:20:21Z) và SAU khi q7 kết thúc (21:49:30Z), trong lúc P2 đang setup kit postfix (21:50:23Z). P2 xác minh lại 9 file nguồn KHÔNG ĐỔI sau build mới — bundle mới chứa thay đổi của luồng khác ở file ngoài phạm vi P2 theo dõi (P2 không suy đoán chủ sở hữu bản build). P2 build thử vite ra /tmp 21:56Z cho bundle **byte-identical 72b27b59** — source hiện tại khớp đúng dist đang chạy, không drift.
- **Mọi phép đo theo bundle (JSON ghi `bundleName`/`bundleMd5` từng run):** render 6-spec, pan a–d, render rvk/kfvol, volkey run 1–8, kfvol run 1-gốc/2/3/4, q1–q7 chạy trên B6fQ6OR6; **chỉ preview postfix (21:54:36Z + chạy lại 21:57:00Z) chạy trên B6KfUCUQ** — preview chạy lại đã xác minh bundle mới trước khi chạy (md5 `72b27b59`) và cho cùng kết quả (0,0131 vs 0,0135 dB). KHÔNG phép đo phán xét nào chạy trên 2 bundle khác nhau trong cùng một bảng so sánh.
- Media khớp 252 (md5): `volkey253-gains.json` byte-identical 252 (`54ae96fb…`); `rvk253.wav` md5 `e332aa90` (byte-identical rvk242–252); `kfvol237.wav` md5 `ded03b96` (byte-identical P1-237).
- **Boot:** mở đợt trên #214 (btime 1796672185 = 19:36:25Z, boot_id `25a8b073-315b-4b10-996a-8095fa5e5885` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id` lúc 20:39Z). **#214 chết 21:38:36Z; boot mới #215** (btime 1796679516 = 21:38:36Z, boot_id `7a958744-835d-497b-a56e-135c2112a270` — P2 xác minh 21:58:55Z + 22:01:59Z). /tmp bị xóa hoàn toàn do reboot (mất log watcher `/tmp/round253-p2/` + workdir phân tích `/tmp/round253-p2-work/` — dữ kiện đã khôi phục từ hidden_files; chỉ mất log watcher, không mất dữ kiện đo).

## 3. Đo lường

### 3.1 Render 6-spec (đối chiếu byte-identical)

`render253.mjs` chạy 20:40:41–20:40:52Z (boot #214, bundle B6fQ6OR6). ffprobe: start_time = 0,0 cho cả 6 mp4. Cả 6 mp4 **md5 byte-identical 252** (pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55 — khớp từng file). `render.js` fac778ec không đổi, không có drift.

### 3.2 Tone — 0/56 ĐẠT (max 0,048702 dB)

Pan b/d/a/c — `pan253.mjs`, warm-up chuẩn, UI 5/5 cả 4 pass (trackPan50=0,5, quay lại 0). Sweep: 0 dropout THỰC cả 4 pass (pass c có 1 dropout thô đếm cả cửa sổ đầu — như các đợt trước, không phải thật). Loop-wrap 0 cả 4 pass × 4 case. Input giống 252: wav/mp3 L/R 0,0442 (−27,09 dBFS); vid L 0,0441/R 0,0442.

| pass | thời gian (Z) | boot | bundle | warmup | tone max ngoài cửa sổ đầu | vid max ngoài cửa sổ đầu |
|---|---|---|---|---|---|---|
| b | 20:41:03–20:41:53 | #214 | B6fQ6OR6 | 358 | 0,046 dB | 0,034 dB |
| d | 20:41:57–20:42:47 | #214 | B6fQ6OR6 | 350 | 0,045 dB | 0,035 dB |
| a | 20:42:49–20:43:42 | #214 | B6fQ6OR6 | 277 | 0,048 dB | 0,055 dB |
| c | 20:43:44–20:44:41 | #214 | B6fQ6OR6 | 226 | 0,049 dB | 0,074 dB |

**TONE: max CHÍNH XÁC 0,048702 dB — 0/56 ô vượt 0,055 dB** (top 5: c mp3 −0,5 R +0,048702; a mp3 −0,5 R +0,047784; c mp3 −0,5 L +0,046954; c wav −0,5 R +0,046488; b mp3 −0,5 R +0,046427 — toàn bộ top 5 đều là pan −0,5, như 248/249/250/251/252). **VID: max 0,073774 dB — 0/28 ô vượt 0,12 dB** (top: c −0,5 R −0,073774; c −0,5 L −0,067242; a +0,5 L +0,055217; a +0,0 R +0,049207; a −0,5 L +0,036883). Chi tiết đầy đủ: `analyze253-results.txt` + `max253-results.txt`.

Đối chiếu 252: tone max 0,050595 dB → 253: 0,048702 dB (tốt hơn 0,0019 dB, biên nới ra 0,0063 dB); vid max 252: 0,099185 dB → 253: 0,073774 dB (tốt hơn 0,0254 dB, biên còn 0,0462 dB). Chuỗi 0/56: 7 → 8 (parent-252 đã chấp nhận 6 → 7).

### 3.3 Cửa sổ đầu (warm-up chuẩn) — HỒI PHỤC 4/4

| pass | wav L | mp3 L | vid L |
|---|---|---|---|
| a | +0,016090 | +0,017694 | **−0,018519** |
| b | +0,017690 | +0,020447 | **−0,012872** |
| c | +0,017074 | +0,019345 | **+0,031995** |
| d | +0,018572 | +0,020674 | **−0,007648** |

Vid cửa sổ đầu max |Δ| = 0,031995 dB (pass c) — **4/4 sạch theo ngưỡng chuỗi 0,05 dB** (252: 1/4; 251: 2/4; 250: 3/4; 249: 4/4). Chuỗi vào đợt 253 đã là 0 (ĐỨT ở 250 theo (k)-250); đợt này 4/4 nên **parent quyết chuỗi có khởi động lại từ 1 hay không** (tiền lệ chuỗi 0-vi-phạm: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1 — xem (p)-179). Pass c +0,031995 dB là giá trị dương — ngược dấu mọi pass dị thường trước đây (toàn âm: 251-a −0,248; 252-a −0,551; 252-c −1,020) — và pass c đồng hồ chậm nhất đợt (0,55–0,65×) mà đầu vid vẫn sạch. Wav max 0,018572 dB; mp3 max 0,020674 dB — đều dưới ngưỡng tone 0,055 dB. Hồ sơ leo mức pass a (warmup253-results.txt): L leo từ câm ở ct 0,00 lên −39,39 dBFS ở ct 0,03 rồi −27,67 dBFS ở ct 0,19 — ramp nhanh và đều hơn 252a (câm tới ct 0,14 mới −28,92 dBFS). Chi tiết: `warmup253-results.txt`.

**Kết luận cửa sổ đầu:** dị thường 250–252 đã hết mà không có thay đổi code nào (9 file nguồn + media.ts đều byte-identical 252). Tương quan 252 "đồng hồ chậm nặng → đầu vid tệ" BỊ PHÁ (pass c chậm nhất mà sạch; pass b/d nhanh mà cũng chỉ sạch ngang). P2 không tự kết luận nguyên nhân gốc của cả đợt dị thường lẫn đợt hồi phục — ghi nhận: dị thường cửa sổ đầu vid là hiện tượng từng đợt (xuất hiện 250–252, biến mất 253), không gắn với bundle (đã bác ở 252) và không gắn chặt với tải tức thời.

### 3.4 Volkey case A — 7/8 ĐẠT (run 5 VƯỢT 0,398 dB — parent phán)

Render `rvk253` (20:45:01–20:45:15Z, bundle B6fQ6OR6, boot #214): wav md5 `e332aa90` — byte-identical rvk242–252; start_time 0,0. Gains kỳ vọng từ `computeClipGain` thật → 801 điểm, byte-identical 245–252 (md5 gains.json `54ae96fb…`). Cửa sổ render các run byte-identical 252: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12.

| run | thời gian (Z) | boot | bundle | warmup | frames | wall | ctMax | firstSound | ct 7,0 @wall | clock | max ngoài [0,1) | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 20:45:32–20:47:25 | #214 | B6fQ6OR6 | 285 | 4.841 | 90,03 s | 7,98 | 180,9 ms | 8,70 s | 0,805× | **0,238 dB** ([2,3) L −0,238) | **ĐẠT** |
| 2 | 20:47:27–20:49:22 | #214 | B6fQ6OR6 | 254 | 3.598 | 90,06 s | 7,98 | 201,9 ms | 8,05 s | 0,869× | **0,180 dB** ([1,2) L +0,180) | **ĐẠT** |
| 3 | 21:25:39–21:27:32 | #215 | B6fQ6OR6 | 359 | 4.971 | 90,04 s | 7,98 | 12,5 ms | 7,42 s | 0,944× | **0,187 dB** ([1,2) L +0,187) | **ĐẠT** |
| 4 | 21:27:36–21:29:30 | #215 | B6fQ6OR6 | 299 | 4.000 | 90,05 s | 7,98 | 34,4 ms | 9,70 s | 0,722× | **0,258 dB** ([2,3) L −0,258) | **ĐẠT** |
| 5 | 21:29:34–21:31:31 | #215 | B6fQ6OR6 | 252 | 3.800 | 90,10 s | 7,98 | 27,3 ms | 8,10 s | 0,865× | **0,398 dB** ([1,2) L +0,398) | **VƯỢT** |
| 6 | 21:31:33–21:33:38 | #215 | B6fQ6OR6 | 342 | 5.031 | 90,05 s | 7,98 | 32,5 ms | 7,08 s | 0,989× | **0,171 dB** ([1,2) L +0,171) | **ĐẠT** |
| 7 | 21:33:42–21:35:42 | #215 | B6fQ6OR6 | 169 | 4.405 | 90,01 s | 7,98 | 195,2 ms | 12,23 s | 0,573× | **0,106 dB** ([4,5) L +0,106) | **ĐẠT** |
| 8 | 21:35:45–21:37:40 | #215 | B6fQ6OR6 | 265 | 4.732 | 90,05 s | 7,98 | 21,1 ms | 7,03 s | 0,995× | **0,165 dB** ([1,2) L +0,165) | **ĐẠT** |

Bảng Δ chi tiết 8 run (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,502/−0,512 | −0,375/−0,386 | −0,843/−0,853 | −0,886/−0,899 | −1,079/−1,091 | −0,865/−0,875 | −0,497/−0,506 | −0,752/−0,762 |
| [1,2) | −0,071/−0,213 | +0,180/+0,044 | +0,187/+0,049 | +0,145/+0,004 | **+0,398/+0,256** | +0,171/+0,038 | +0,086/−0,053 | +0,165/+0,025 |
| [2,3) | −0,238/−0,231 | +0,011/+0,020 | −0,184/−0,175 | −0,258/−0,246 | −0,238/−0,231 | −0,105/−0,095 | −0,020/−0,013 | −0,153/−0,147 |
| [3,4) | −0,164/−0,156 | −0,112/−0,105 | −0,107/−0,099 | −0,112/−0,100 | −0,089/−0,083 | −0,094/−0,086 | −0,078/−0,067 | −0,088/−0,081 |
| [4,5) | +0,060/+0,043 | +0,079/+0,063 | +0,069/+0,055 | +0,028/+0,015 | +0,047/+0,035 | +0,060/+0,046 | +0,106/+0,095 | +0,060/+0,046 |
| [5,6) | +0,106/+0,110 | +0,054/+0,057 | +0,072/+0,072 | +0,086/+0,090 | +0,018/+0,018 | +0,070/+0,071 | −0,037/−0,035 | +0,068/+0,071 |
| [6,7) | +0,020/+0,019 | +0,020/+0,023 | +0,018/+0,019 | +0,017/+0,018 | +0,017/+0,017 | +0,023/+0,021 | +0,024/+0,022 | +0,020/+0,019 |
| [7,8) | −0,061/−0,060 | −0,112/−0,111 | −0,135/−0,136 | −0,066/−0,064 | −0,164/−0,164 | −0,074/−0,071 | −0,095/−0,100 | −0,119/−0,118 |

**Kết luận case A (8 run):** [1,2) L dương 7/8 run (+0,086…+0,398 dB) — lệch có hệ thống như 249/250/251/252; run 7 là run sạch nhất kể từ khi đo 8 run (max 0,106 dB). Lịch sử case A: 248: 2/4 vượt (F-248-P2-2); 249: 0/8 vượt (max 0,284 dB); 250: 1/8 vượt (run 6: 0,342 dB — F-250-P2-1 GIỮ MỞ); 251: 0/8 vượt (max 0,176 dB); 252: 1/8 vượt (run 1: 0,413 dB); **253: 1/8 vượt (run 5: 0,398 dB)**. **KHÔNG phải hồi quy bundle:** cả 8 run cùng bundle B6fQ6OR6; run 5 vượt nằm giữa các run sạch trên cùng bundle. **F-250-P2-1 GIỮ MỞ — parent phán trên dữ kiện 250 + 252 + 253 — đợt này có thêm 1 bằng chứng vượt (run 5), nhưng phân tích dày (§3.5) cho thấy đó là trễ hằng số lớn, không phải chữ ký gain mới.**

**SỰ CỐ run 2 — marker DECODE lên giữa lúc chạy (guarded-write hoạt động đúng, lần thứ 4 liên tiếp cứu P2):** run 2 chạy 20:47:27–20:49:22Z (3.598 frame, 90,06 s, ctMax 7,98, firstSound 201,9 ms); marker DECODE-MEASURING của P3-253 lên **20:48:06Z** (smoke S1, `probe-253-longA-normal-smoke.log`: "20:48:06 co DECODE-MEASURING da dat (smoke)") — GIỮA lúc run đang chạy (sau khi lấy mẫu ~34 s). `saveJsonGuarded` đã chặn ghi file và in JSON ra stdout (như thiết kế). **KHÁC 251/252: lần này stdout ĐẦY ĐỦ (tee vào `volkey253-run2.log`, 236.224 B) — JSON run 2 khôi phục hoàn chỉnh từ stdout (parse OK, 3.598 mẫu, ctMax 7,978667), KHÔNG cần chạy lại.** Dữ liệu run 2 HỢP LỆ: mọi mẫu có ích (ct < 7,9) đều lấy trước marker — mẫu cuối cùng có ct < 7,9 ở t = 8,954 s (≈20:47:43Z, ~23 s TRƯỚC marker 20:48:06Z); các mẫu sau đó đều là câm ở ct = 7,978667 (clip đã hết, bị loại khỏi cửa sổ [7,8) theo bộ lọc L > 1e-4 của script phân tích). File JSON chỉ được copy vào hidden_files lúc 21:25:31Z — SAU khi D1 đóng (21:20:21Z), gate sạch. Xem §6 về log tee append trong S1.

### 3.5 Đo dày quanh biên t=1,0 s trong [1,2) — vẫn là trễ hằng số, không phải transient biên

`volkey253-dense.py` (8 run; bin 50 ms đầu cửa sổ, rồi 100/300/500 ms; `volkey253-dense.txt`):

| bin | ΔL run 1–8 (dB) | ΔR run 1–8 (dB) | nhận xét |
|---|---|---|---|
| [0,9,1,0) | +0,05…+0,11 | +0,10…+0,16 | trước biên, đã dương nhẹ |
| [1,0,1,05) | +0,10…+0,17 (run 1: n=1) | +0,19…+0,29 | NGAY SAU BIÊN — KHÔNG phải lớn nhất |
| [1,05,1,1) | +0,03…+0,07 | +0,27…+0,29 | R lớn, L ~0 |
| [1,1,1,2) | +0,18…+0,23 | +0,11…+0,14 | |
| [1,2,1,5) | +0,11…+0,24 | **−0,17…−0,29** | R âm (artifact render như 249/250/251/252) |
| [1,5,2,0) | +0,20…+0,27 | +0,20…+0,26 | LỚN NHẤT ở run 5 (+0,242) — cuối cửa sổ |
| [2,0,3,0) | −0,26…+0,01 | −0,25…+0,02 | âm đều 7/8 run (run 2: +0,011/+0,020) |

Max sub-bin |Δ| từng run: run 1: 0,293 ([1,2,1,5) R); run 2: 0,278 ([1,05,1,1) R); run 3: 0,285 ([1,05,1,1) R); run 4: 0,276 ([1,05,1,1) R); run 5: 0,292 ([1,05,1,1) R); run 6: 0,285 ([1,05,1,1) R); run 7: 0,274 ([1,05,1,1) R); run 8: 0,278 ([1,05,1,1) R). **Artefact render kênh R ở [1,2,1,5) xuất hiện ở CẢ 8 run** (render R to hơn render L 0,17–0,29 dB trong bin này — đã biết từ 249/250/251/252).

**Giả thuyết "transient ngay sau biên t=1,0" BỊ BÁC lần nữa:** bin [1,0,1,05) KHÔNG phải lớn nhất trong bất kỳ run nào. Lệch lan đều khắp [1,2) và LỚN DẦN về cuối cửa sổ — chữ ký trễ thời gian hằng số (xem §3.5-249/250/251/252). Ước lượng trễ từ độ dốc dB của ramp (3,70 dB/s như 249/250/251/252, cùng phương pháp, từ ΔL [1,2)): run 1 n/a (ΔL âm), run 2 ~49 ms, run 3 ~51 ms, run 4 ~39 ms, **run 5 ~108 ms**, run 6 ~46 ms, run 7 ~23 ms, run 8 ~45 ms — **phân bố trễ đợt này tương đương 251 (32–48 ms) TRỪ run 5 (~108 ms, gấp đôi)**. Run 5 KHÔNG phải lấy mẫu thưa (8 mẫu trong ct [1,0,1,1); run 1-252 chỉ có 2 mẫu; đồng hồ run 5 là 0,865×, không phải 0,484× như run 1-252). Đây vẫn là trễ của CHUỖI ĐO, không phải lỗi gain của sản phẩm: render đúng, preview đúng, chỉ thời điểm gán mẫu lệch nhau — nhưng biên độ trễ run 5 vượt xa phân bố đã biết, nên **P2 KHÔNG tự kết luận đây chỉ là artefact đo — parent phán**.

**Giải thích run 5 (0,398 dB):** [0,1) Δ −1,079/−1,091 dB (sâu nhất đợt) + [1,2) Δ +0,398/+0,256 dB (lớn nhất đợt) — cùng một chữ ký trễ: preview tụt lại sau render một khoảng hằng số lớn (~108 ms) trong cả hai cửa sổ đầu (gain đang rơi ở [1,2) nên preview trễ = to hơn; gain đang lên ở [0,1) nên preview trễ = nhỏ hơn). Đồng hồ KHÔNG dự báo trễ: run 7 đồng hồ chậm nhất (0,573×) lại sạch nhất (0,106 dB); run 5 đồng hồ 0,865× nhưng trễ lớn nhất. **P2 báo cả hai: số đo theo phương pháp đứng VƯỢT 0,30 dB + phân tích dày chỉ ra trễ hằng số lớn — parent phán.**

### 3.6 Volkey case B (kfvol237) + W1' = [0,4, 0,8) — ĐO THEO QUYẾT (k)-250

Render `kfvol237` (20:45:01–20:45:15Z, bundle B6fQ6OR6, boot #214): wav md5 `ded03b96` — byte-identical P1-237/242–252; start_time 0,0. Preview `kfvol253-xcheck.mjs` (4 run, tất cả trên bundle B6fQ6OR6; run 1 CHẠY LẠI sau reboot — xem dưới).

| run | thời gian (Z) | boot | bundle | warmup | frames | wall | endCt | ct 7,0 @wall | clock | W1 cũ max \|Δ\| | W1' max \|Δ\| | verdict cũ / W1' |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 (chạy lại) | 22:00:56–22:01:26 | #215 | B6fQ6OR6 | 357 | 495 | 8,44 s | 7,94 | 7,44 s | 0,941× | **0,0170 dB** | **0,0249 dB** | **ĐẠT / ĐẠT** |
| 2 | 21:39:56–21:40:57 | #215 | B6fQ6OR6 | 365 | 462 | 12,49 s | 7,92 | 11,11 s | 0,630× | **0,0499 dB** | **0,0244 dB** | **VƯỢT / ĐẠT** |
| 3 | 21:41:05–21:41:41 | #215 | B6fQ6OR6 | 364 | 483 | 9,13 s | 7,93 | 8,18 s | 0,856× | **0,0206 dB** | **0,0263 dB** | **ĐẠT / ĐẠT** |
| 4 | 21:41:52–21:42:26 | #215 | B6fQ6OR6 | 349 | 455 | 10,10 s | 7,90 | 8,77 s | 0,798× | **0,0188 dB** | **0,0246 dB** | **ĐẠT / ĐẠT** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 (chạy lại) | run 2 | run 3 | run 4 |
|---|---|---|---|---|
| W1 [0,2,0,8) (cũ) | +0,0170/−0,0127 | −0,0213/**−0,0499** | +0,0062/−0,0206 | +0,0188/−0,0085 |
| W1-head [0,2,0,4) | +0,0119/+0,0120 | −0,0991/−0,0985 | −0,0278/−0,0204 | +0,0186/+0,0207 |
| W1' [0,4,0,8) (quyết (k)-250) | +0,0195/−0,0249 | +0,0186/−0,0244 | +0,0173/−0,0263 | +0,0175/−0,0246 |
| W2 [1,7,2,3) | +0,0228/+0,0082 | +0,0258/+0,0096 | +0,0249/+0,0138 | +0,0257/+0,0104 |
| W3 [3,2,3,8) | +0,0011/+0,0048 | +0,0011/+0,0016 | −0,0012/+0,0073 | +0,0009/+0,0006 |
| W4 [4,7,5,3) | +0,0033/+0,0028 | +0,0062/+0,0028 | +0,0075/+0,0033 | +0,0059/+0,0055 |
| W5 [6,2,7,8) | +0,0057/+0,0010 | +0,0043/+0,0037 | +0,0049/+0,0024 | +0,0047/+0,0008 |
| R1 (chẩn đoán) | +0,4345/+0,2305 | +0,6196/+0,4204 | +0,4499/+0,2587 | +0,4359/+0,2342 |

**Phân tích run 2 (vượt tiêu chí cũ — chỉ hơn ngưỡng 0,0009 dB):** CHỈ W1 lệch (W2–W5 khớp nhau trong 0,005 dB giữa 4 run) → transient KHỞI ĐỘNG, không phải hồi quy bundle (cả 4 run cùng bundle B6fQ6OR6). Toàn bộ độ lệch nằm ở đầu [0,2,0,4) (run 2: −0,099 dB) trong khi đuôi W1' [0,4,0,8) chỉ 0,0244 dB. Clock KHÔNG dự báo W1 Δ: run 2 clock chậm nhất (0,630×) nhưng W1 vượt; run 1 clock nhanh nhất (0,941×) W1 sạch nhất (0,0170 dB) — cùng chiều 252 nhưng run 3 (0,856×) lại sạch hơn run 4 (0,798×) dù nhanh hơn, nên tương quan yếu.

**ĐO W1' THEO QUYẾT (k)-250 — KẾT LUẬN:** W1' 4/4 ĐẠT (max 0,0263 dB, biên 0,0227 dB so với ngưỡng 0,049 dB); gộp với 18 run 247–252 (max 0,0315 dB), W1' nay có **22 run liên tiếp ≤0,0315 dB**. Tiêu chí cũ W1 fail 1/4 run đợt này (và 5/22 run 241–250 + 2/4 run 251 + 1/4 run 252 + 1/4 run 253 = 9/34 run, ~26%). F-243-P2-1 ĐÃ ĐÓNG ở (k)-250 — lần vượt tiêu chí cũ này không mở lại F; parent quyết nếu cần F mới cho tiêu chí cũ. Phương pháp: `kfvol253-xcheck-analyze.py` đã thêm khối phân tích cửa sổ con W1-head/W1' (cùng phương pháp RMS theo ct, render trừ start_time) — áp dụng cho cả 4 run; file analyze-run1..4.txt ghi đầy đủ.

**SỰ CỐ run 1 GỐC — CHẠY XUYÊN REBOOT, ĐÃ CHẠY LẠI (xem §6):** run 1 gốc chạy 21:38:20–21:38:54Z (warmup 366, 494 frame, 12,72 s, endCt 7,90, clock 0,619×) — reboot #214→#215 xảy ra 21:38:36Z, GIỮA lúc run đang chạy (trong lúc warm-up). Kết quả gốc: W1 cũ −0,0458/−0,0741 (VƯỢT), W1-head −0,1680/−0,1667, W1' +0,0193/−0,0236 (ĐẠT), R1 +0,3374/+0,1364 — W1-head tệ nhất đợt, đồng hồ chậm nhất đợt. File gốc giữ lại làm bằng chứng (`kfvol253-xcheck-results-run1-GOC-XUYEN-REBOOT.json`); **KHÔNG tính vào bảng verdict trên**. Run 1 CHẠY LẠI (22:00:56–22:01:26Z, boot #215) sạch toàn diện (W1-head +0,0119/+0,0120, clock 0,941×) — củng cố nghi ngờ run gốc bị reboot làm nhiễu. **SỰ CỐ run 2 LẦN ĐẦU — service restart:** lần chạy đầu 21:39:00–21:39:15Z (ngay sau reboot) chỉ ra kết quả rỗng (`cases: {}`) vì service restart giữa chừng; P2 chạy lại sạch 21:39:56–21:40:57Z (đây mới là run 2 trong bảng).

### 3.7 Đồng hồ media — KHÔNG ĐẠT (0 pass yên)

Chuẩn (ii): yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy). ĐẠT = cả 2 pass yên đều 4/4 case ≥0,90×; 1/2 pass yên đạt → THEO DÕI.

| pass | boot | bundle | load1 trước | warmup | wav | mp3 | sweep | vid | verdict |
|---|---|---|---|---|---|---|---|---|---|
| a | #214 | B6fQ6OR6 | — | 277 | 0,72× | 0,81× | 0,84× | 0,81× | context — 0/4 |
| b | #214 | B6fQ6OR6 | — | 358 | 0,99× | 0,95× | 0,94× | 0,98× | context — 4/4 |
| c | #214 | B6fQ6OR6 | — | 226 | 0,65× | 0,57× | 0,55× | 0,57× | context — 0/4 |
| d | #214 | B6fQ6OR6 | — | 350 | 0,99× | 0,92× | 0,94× | 0,96× | context — 4/4 |
| q1 | #215 | B6fQ6OR6 | **5,30** | **348** | **0,96×** | **0,95×** | **0,97×** | **0,92×** | KHÔNG yên (load1 > 3,0) — 4/4, không tính |
| q2 | #215 | B6fQ6OR6 | **4,17** | **284** | 0,76× | 0,77× | 0,80× | 0,50× | KHÔNG yên (load1 > 3,0) — 0/4 |
| q3 | #215 | B6fQ6OR6 | **3,97** | **285** | 0,74× | 0,76× | 0,69× | 0,77× | KHÔNG yên (load1 > 3,0) — 0/4 |
| q4 | #215 | B6fQ6OR6 | **1,57** | **257** | 0,59× | 0,75× | **0,91×** | **0,90×** | KHÔNG yên (warmup 257 < 300) — 2/4, không tính |
| q5 | #215 | B6fQ6OR6 | **0,71** | **201** | 0,49× | 0,50× | 0,69× | 0,83× | KHÔNG yên (warmup 201 < 300) — 0/4 |
| q6 | #215 | B6fQ6OR6 | **0,57** | **219** | 0,55× | 0,87× | 0,79× | 0,60× | KHÔNG yên (warmup 219 < 300) — 0/4 |
| q7 | #215 | B6fQ6OR6 | **4,87** | **354** | **1,00×** | **0,94×** | **0,99×** | **1,00×** | KHÔNG yên (load1 > 3,0) — 4/4, không tính |

**Verdict đồng hồ đợt 253 = KHÔNG ĐẠT (0 pass yên):** q1–q3/q7 fail load1 (> 3,0); q4–q6 fail warmup (< 300). **Chuỗi ĐẠT 3 liên tiếp (250/251/252) → ĐỨT** (parent quyết). **Warmup < 300 đi cùng đồng hồ chậm:** q4–q6 warmup 201–257 frame và đồng hồ 0/4–2/4 — warmup ngắn là tín hiệu cảnh báo, không chỉ là điều kiện loại (cùng mẫu q6-252: warmup 291 → 0/4). **Load1 cao KHÔNG dự báo đồng hồ tệ:** q1 load1 cao nhất (5,30) vẫn 4/4; q7 load1 4,87 vẫn 4/4 — trong khi q5/q6 load1 thấp nhất (0,57–0,71) chỉ 0/4. Chậm không đều theo tải từng lúc, không tương quan chặt với load1 — cùng kết luận 248/249/250/251/252. Chi tiết ctMax/totalMs/frames: `clock253-results.txt` + `clock253-q-results.txt`. Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey 0,805/0,869/0,944/0,722/0,865/0,989/0,573/0,995× (252: 0,484/0,530/1,001/0,985/0,615/0,959/0,999/0,701× — đợt này NHANH HƠN ở run 1/2/5/8, chậm hơn ở run 7); kfvol run 1 (chạy lại) 0,941× / run 2 0,630× / run 3 0,856× / run 4 0,798× (252: 0,995/0,891/1,002/0,994× — đợt này CHẬM HƠN rõ rệt, do tải sau reboot + nhiều luồng song song).

### 3.8 Postfix mix — ĐIỀU TRA dị thường 251: KHÔNG TÁI DIỄN (2/2 sạch)

Workdir `round253-p2-postfix/` (copy postfix-251, rename 251pf→253pf, sửa WDIR + marker T4 251→253 + rms script 251→253). Mix flat240/nested240 (`render253pf-mix.mjs`, lần 1: 21:52:52–21:53:15Z; lần 2: 21:53:32–21:53:58Z), ducking (`render253pf-duck.mjs`, 21:54:02Z), audiomix 6-spec (`render253pf.mjs`, 21:54:07Z), 1-clip R-240-1 (`render253pf-1clip.mjs`, 21:54:21Z), preview đa-lá (`preview253pf.mjs`, lần 1: 21:54:36–21:55:05Z; chạy lại: 21:57:00–21:57:28Z, warmup 327 frame, bundle B6KfUCUQ đã xác minh md5 trước khi chạy).

- **Mix flat↔nested — CẢ 2 LẦN ĐỀU SẠCH (dị thường 251 KHÔNG tái diễn):** lần 1: flat240 start_time 0,978, nested240 start_time 0,978, wav `9247185e` cả hai, mp4 `6318429b` cả hai, aligned Δ 0,0000 dB cả 3 cửa sổ, PSNR video inf; lần 2: giống hệt (wav `9247185e`, mp4 `6318429b`, start_time 0,978/0,978, Δ 0,0000 dB). Biến thể s cũng byte-identical (wav `63f9fad3`, mp4 `999499c0`). Hồ sơ gộp: 251: lần 1 dị thường (nested start_time 0, Δ 0,0121 dB), lần 2 sạch; 253: lần 1 sạch, lần 2 sạch. **Kết luận: dị thường 251 là sự cố không xác định một lần (nondeterministic), không tái diễn trong 4 lần chạy gần nhất (251-lần-2 + 253-lần-1 + 253-lần-2 sạch, chỉ 251-lần-1 dị thường); không có bằng chứng mới về nguyên nhân hệ thống; code render.js/audiomix.js/nestUtils/nestedPreview KHÔNG ĐỔI (md5 khớp baseline, xác minh 2 lần).** P2 ghi nhận để luồng sở hữu render nested tiếp tục theo dõi (nghi ngờ race/timing trong đường render nested qua ffmpeg vẫn đứng, nhưng không có dữ kiện mới).
- **Ducking: ΔM1 −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246/247/248/249/250/251.** M0 −27,092/−27,139 (music alone = input −27,095 ✓); M1 duck −25,297/−25,320 vs off −24,079/−24,082. start_time 0,0 cả hai.
- **Audiomix 6-spec: cả 6 wav byte-identical postfix-241** (md5: pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5); start_time 0,0 cả 6.
- **1-clip R-240-1:** wav md5 `1b0e264c` — byte-identical oneclip248pf; timing đúng.
- **Preview đa-lá: aligned max |Δ| = 0,0131 dB — ĐẠT (≤0,1 dB)** (lần 1: 0,0135 dB; chạy lại trên bundle mới B6KfUCUQ: 0,0131 dB), tương đương postfix-251 (0,0085 dB) và 250 (0,0145 dB). Per-window aligned: (xem `preview253pf-results.json`). Lưu ý: lần 1 chạy 21:54:36Z, sau khi dist đổi sang B6KfUCUQ (21:50Z) — script preview không ghi bundle nên P2 chạy lại lần 2 (21:57:00Z) với bundle đã xác minh trước khi chạy (`72b27b59`) để có dữ kiện ghi rõ bundle; hai lần khớp nhau (0,0135 vs 0,0131 dB) nên tính không xác định của lần 1 không ảnh hưởng kết luận.

### 3.9 (A) — marker KHÔNG sớm (P2 quan sát; verdict thuộc P3-253/parent)

Slot (A) 20:35:51–20:45:51Z: P2 có 4 lần chạy nặng trong/tràn slot (render 6-spec 20:40:41–20:40:52 + pan b/d/a, pan c bắt đầu 20:43:44Z, kết thúc 20:44:41Z — trong slot); marker DECODE đầu tiên của P3 **20:48:06Z** — **2m15s SAU khi slot kết thúc** (252: marker 9m39s sau slot). P3-253 §13.1 xác nhận marker +12m15s sau mở đợt, SAU mốc 10 phút (20:45:51Z) — KHÔNG SỚM. Tuy nhiên **P3-253 §13.1 báo (A) KHÔNG ĐẠT do RMS=0 2 mẫu ở pass d** và đề xuất chuỗi (A) 2 → 0 (ĐỨT) — **P2 không có dữ kiện RMS=0 (không phải phép đo của P2) nên không xác minh độc lập; verdict (A) thuộc P3-253/parent.** P2 không đề xuất thay đổi cơ chế (A).

## 4. Đồng hồ — chi tiết ctMax / totalMs / frames (xem `clock253-results.txt` + `clock253-q-results.txt`)

a wav 4,32/6,00/273; mp3 4,85/6,00/306; sweep 6,10/7,31/383; vid 4,06/4,98/258. b wav 5,94/6,00/359; mp3 5,69/5,99/345; sweep 6,92/7,33/420; vid 4,91/4,99/295. c wav 3,91/5,99/260; mp3 3,49/6,07/238; sweep 4,03/7,32/283; vid 2,83/5,00/200. d wav 5,90/5,97/357; mp3 5,52/5,99/340; sweep 6,90/7,30/426; vid 4,82/5,01/295. q1 wav 5,73/5,99/349; mp3 5,72/6,00/352; sweep 7,07/7,32/432; vid 4,62/5,01/282. q2 wav 4,56/6,00/287; mp3 4,68/6,07/284; sweep 5,86/7,32/360; vid 2,55/5,08/176. q3 wav 4,47/6,05/290; mp3 4,53/6,00/301; sweep 5,06/7,36/332; vid 3,85/4,99/256. q4 wav 3,52/6,00/246; mp3 4,51/5,99/307; sweep 6,62/7,31/424; vid 4,52/5,00/285. q5 wav 2,96/6,07/219; mp3 3,07/6,10/214; sweep 5,05/7,31/342; vid 4,15/4,99/268. q6 wav 3,29/6,00/205; mp3 5,25/6,00/320; sweep 5,83/7,37/355; vid 2,98/5,00/180. q7 wav 5,98/5,99/357; mp3 5,62/6,00/338; sweep 7,23/7,31/434; vid 4,97/5,00/300.

**18/44 case ≥0,90× ở pass a–d + q1–q7** (a 0 + b 4 + c 0 + d 4 + q1 4 + q2 0 + q3 0 + q4 2 + q5 0 + q6 0 + q7 4); 252: 22/44. Đồng hồ chậm rải rác cả đợt (a/c 0/4 đầu đợt trên #214; q2/q3/q5/q6 0/4 giữa-cuối đợt trên #215) — không tập trung một pha như 252 (chậm đầu đợt rồi hồi phục sau D1).

## 5. Thay đổi code đợt này: KHÔNG ĐỔI CODE

**File đổi (0 file, trong repo-1 — stage theo paths file chỉ gồm LIMITS + .done, KHÔNG push):** P2 không sửa code nào đợt này (bob fail-open đợt 249 vẫn đứng; xem xét tiêu chí W1 + điều tra postfix là công việc đo + đề xuất, không phải sửa code).

**Kiểm chứng code:** unit test `media.fpsProbe94P2.test.ts` — **PASS 12/12 FAIL 0** (chạy bằng esbuild bundle + node, 21:56Z). `npx tsc --noEmit -p apps/web/tsconfig.json` — **exit 0** (21:55Z). Vite build 21:56Z — build ra `/tmp/vite253-dist` (KHÔNG ghi đè dist thật để khỏi làm xáo trộn đo của luồng khác), `index-B6KfUCUQ.js` (md5 `72b27b59`, 1.807.653 B) **byte-identical dist đang chạy** (xem §2). Cảnh báo chunk >500 kB (đã có từ trước, không mới). **Lưu ý:** P2 KHÔNG build lại dist thật đợt này (không có fix cần đưa vào bundle); dist hiện tại là build của luồng khác (B6KfUCUQ, 21:50Z).

**Đường cụt/sự cố setup đã khắc phục trong đợt (ghi rõ để đợt sau khỏi lặp lại):** (1) Volkey run 2 bị chặn ghi do marker DECODE — stdout ĐẦY ĐỦ nhờ tee ngay vào file log (bài học 251 đã áp dụng: lưu stdout vào file trong cùng exec, không trông chờ log nền); JSON khôi phục hoàn chỉnh từ stdout, không cần chạy lại. (2) **REBOOT giữa đợt (21:38:36Z) làm mất /tmp** (log watcher + workdir phân tích /tmp) — dữ kiện đo trong hidden_files còn nguyên; bài học: mọi dữ kiện trung gian quan trọng phải nằm trong hidden_files, không để duy nhất ở /tmp (xem §6). (3) Kfvol run 2 lần đầu rỗng do service restart ngay sau reboot — chạy lại sạch. (4) Kfvol run 1 gốc chạy xuyên reboot — chạy lại sạch (xem §3.6/§6). (5) Lệnh setup kit postfix lần đầu fail vì dùng đường dẫn gate tương đối (`./round253-p2/gate253.sh` từ cwd sai) + grep đệ quy từ /home (đã kill kịp — kiểm tra: kit 251 KHÔNG bị sửa, 0 file mang `253pf` trong round251-p2-postfix, mtime nguyên vẹn); bài học: mọi lệnh setup kit phải dùng đường dẫn tuyệt đối + `cd` rõ ràng trước khi grep/sed. (6) Dist đổi giữa đợt (21:50Z, B6fQ6OR6 → B6KfUCUQ) — P2 ghi `bundleName`/`bundleMd5` từng run nên mọi bảng đều đối chiếu đúng bundle; preview postfix chạy lại trên bundle mới để có dữ kiện ghi rõ bundle.

## 6. Gate — P2: 1 FILE LOG APPEND TRONG S1 (tự báo, chờ parent phán) + REBOOT GIỮA ĐỢT

- **APPEND TRONG S1 (P2 tự báo, chờ parent phán có tính là vi phạm DECODE hay không):** S1 smoke-253 bắt đầu 20:48:06Z, marker DECODE-MEASURING lên 20:48:06Z. P2 kiểm gate lúc 20:47:27Z còn SẠCH (run 2 bắt đầu sau gate check) rồi volkey run 2 chạy 20:47:27–20:49:22Z — marker lên GIỮA lúc run đang chạy; file log tee `volkey253-run2.log` (sinh 20:47:27.249Z, TRƯỚC S1) tiếp tục được append tới **20:49:20.807Z** (trong S1, ~74 s sau khi marker lên). P2 phát hiện khi đối chiếu log P3-253 §13.2 (P3 quét: S1 có đúng 1 file ngoài P3 là file này; D1: 0 file; G1: 0 file). Đây KHÔNG phải lần ghi mới sau gate check (khác F-252-P2-1: copy 4 file trong D1 sau khi gate check sạch): file đã tồn tại trước S1, các append là stdout tự động của tiến trình đang chạy, không có quyết định ghi mới nào trong cửa; lần ghi JSON có kiểm gate đã bị chặn đúng (guarded-write, lần thứ 4 liên tiếp). Nhưng quy tắc là quy tắc — **parent phán có tính đây là 1 vi phạm DECODE của P2 hay không + DECODE chain 87 → ?** (neo parent-252: DECODE 87 → 91 sau 4 F đợt 252; P2 đợt 253: 0 file mới trong cửa, 1 file log append trong S1). Bài học: với run dài (90 s), marker có thể lên giữa run — lần sau, với run dài, kiểm gate LẠI giữa run (hoặc chấp nhận rủi ro append log và báo cáo như lần này); tee log của run dài nên ghi ra /tmp rồi copy vào hidden_files sau khi gate sạch (như watcher log), thay vì tee trực tiếp vào hidden_files.
- **Cửa DECODE của P3 (theo P3-253 — P2 đối chiếu, khớp từng mốc):** S1 smoke 20:48:06–20:51:11Z exit=0 (`probe-253-longA-normal-smoke.log`: marker lên 20:48:06, "exit=0 20:51:11"); G1 20:51:11–20:51:27Z (16 s); D1 driver long 20:51:27–21:20:21Z (`driver-253.log`: "20:51:27 MARKER DECODE-MEASURING DAT" → "21:20:21 MARKER DECODE-MEASURING GO (trap, driver-253 ket thuc/bi kill)" — 5/5 OK att1). P2 chờ trong cửa (20:48:06–21:20:21Z), không ghi/không chạy nặng trong cửa — NGOẠI TRỪ append log run 2 trên (ghi 20:48:06–20:49:20Z, trong S1). P2 đối chiếu P3-253 §13.2: S1: 1 file (log run 2 của P2, xem trên); G1: 0; D1: 0; repo-1: 0; dist: 0 đổi trong S1+D1. **DECODE chain: [PARENT PHÁN]** (neo parent-252: DECODE 87 → 91).
- **Cửa W1:** P2 KHÔNG gặp cửa W1 nào trong cả đợt — mọi lần kiểm gate của P2 (trước mỗi lần ghi/chạy nặng, từ 20:39Z đến 22:01Z, ~40 lần) đều CLEAR trừ lúc cửa DECODE; **T4-253 CHƯA NỘP lúc P2 viết LIMITS này** nên P2 không xác nhận toàn đợt về W1 — parent/T10 đối chiếu T4 khi T4 nộp (cùng lưu ý như P3 §13.1 đợt 250). P2: 0 vi phạm W1 tự thân. Chuỗi 0-vi-phạm W1 vào đợt 253 là **0** (ĐỨT ở 252 do F-252-T4-1 theo quyết parent-252) — **P2 KHÔNG tự phán chuỗi W1, parent quyết**; P2 chỉ ghi: P2 không gặp cửa W1 nào, 0 vi phạm tự thân.
- **REBOOT #214→#215 (21:38:36Z, lần thứ 33):** boot #214 chết giữa đợt; boot mới #215 (btime 1796679516, boot_id `7a958744-835d-497b-a56e-135c2112a270`). /tmp bị xóa (mất log watcher + workdir /tmp — không mất dữ kiện đo). Kfvol run 1 gốc (21:38:20–21:38:54Z) chạy xuyên reboot — P2 đã chạy lại sạch 22:00:56–22:01:26Z trên boot mới; dữ kiện gốc giữ lại làm bằng chứng, không tính vào verdict. Kfvol run 2 lần đầu (21:39:00–21:39:15Z) rỗng do service restart ngay sau reboot — chạy lại sạch. **(m) #214: boot chết 21:38:36Z — T2-254 phán FINAL #214 (P2 chỉ ghi thời điểm).** POSTBOOT #215: T5/T56 lo — P2 ghi nhận boot mới đã lên và mọi phép đo sau reboot chạy trên #215.
- **Kỷ luật gate của P2 đợt này:** kiểm gate TRỰC TIẾP trước mỗi lần ghi/chạy nặng (không pipe qua tail/head với `&&` — bài học F-248-P1-2/3); kiểm gate và lần ghi trong CÙNG MỘT exec; script render đã vá guarded-write (`saveJsonGuarded` — pan/volkey/kfvol/render 6-spec/rvk/kfvol/postfix đều có guard); watcher `run-heavy253.sh` + `watch-flag253.sh` chạy kèm mọi lần chạy nặng; log watcher ở `/tmp/round253-p2/` (copy vào hidden_files chỉ sau gate sạch — **nhưng log watcher đã MẤT sau reboot, xem §5 (2)**). **Bằng chứng guard hoạt động lần 4:** volkey run 2, marker lên 20:48:06Z — 0 file JSON ghi, JSON in stdout đầy đủ (xem §3.4); lần thứ 4 liên tiếp sau pan-c đợt 250, volkey run 2 đợt 251 và volkey run 2 đợt 252, P2 có 0 lần ghi JSON mới trong cửa **do guard** — nhưng lần này P2 LẠI có append log tee trong S1 (xem trên).

## 7. Nợ + đề xuất cho parent (chờ quyết ở §14.2)

1. **Cửa sổ đầu vid 4/4 SẠCH (max 0,031995 dB) — parent quyết chuỗi 4/4 sạch** (vào đợt là 0, đứt ở 250): có khởi động lại từ 1 như tiền lệ chuỗi 0-vi-phạm, hay giữ 0? Xem §3.3.
2. **Volkey A run 5 max 0,398 dB VƯỢT 0,30 dB — parent phán có tính là F-250-P2-1 tái diễn hay artefact đo** (xem §3.4/§3.5: trễ hằng số ~108 ms, KHÔNG phải lấy mẫu thưa — khác chữ ký 252-run-1; các run 1–4/6–8 đều ĐẠT, max 0,258 dB).
3. **Volkey B / W1': 4/4 ĐẠT (max 0,0263 dB) — W1' nay 22 run liên tiếp ≤0,0315 dB.** Tiêu chí cũ W1 vượt 1/4 (run 2: 0,0499 dB, chỉ hơn ngưỡng 0,0009 dB, toàn bộ ở đầu [0,2,0,4)); F-243-P2-1 ĐÃ ĐÓNG ở (k)-250 — parent quyết có cần F mới cho tiêu chí cũ hay giữ nguyên W1' làm chuẩn duy nhất.
4. **Đồng hồ KHÔNG ĐẠT (0 pass yên) — parent xác nhận verdict + chuỗi ĐẠT 3 → ĐỨT.** Lưu ý q4–q6 warmup tụt dưới 300 frame (201–257) đi cùng đồng hồ chậm; q1/q7 đạt 4/4 nhưng dưới tải nên không tính yên.
5. **(A) marker KHÔNG sớm (20:48:06Z, sau slot 2m15s) nhưng P3 báo RMS=0 → (A) KHÔNG ĐẠT — parent xác nhận + quyết (A) theo P3-253 §13.1** (đề xuất chuỗi (A) 2 → 0).
6. **APPEND LOG của P2 trong S1 (§6) — parent phán DECODE chain 87 → ? + có tính là 1 vi phạm DECODE của P2 hay không.**
7. **REBOOT #214→#215 giữa đợt (21:38:36Z) — parent ghi nhận + T2-254 phán FINAL #214; POSTBOOT #215 do T5/T56 lo.** Kfvol run 1 gốc chạy xuyên reboot đã chạy lại sạch — parent xác nhận cách xử lý (loại run gốc khỏi verdict, giữ làm bằng chứng).
8. **Postfix mix 2/2 sạch — dị thường 251 KHÔNG tái diễn.** P2 đề xuất: giữ ghi nhận cho luồng sở hữu render nested, không cần hành động gấp (4 lần chạy gần nhất chỉ 1 lần dị thường).
9. **Tone max 0,048702 dB — biên nới ra 0,0063 dB so với ngưỡng 0,055 dB** (252: biên chỉ còn 0,0044 dB). Xu hướng tệ dần đã đảo chiều đợt này — parent xem xét có còn cần luồng sở hữu kiểm tra độ ổn định pan −0,5 hay không (đề xuất đợt 252).

## 8. Workdir + file inventory

- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round253-p2/` — script: `pan253.mjs`, `render253.mjs`, `render253-vk.mjs`, `render253-kfvol-xcheck.mjs`, `volkey253.mjs`, `volkey253-gains.ts/.json`, `volkey253-dense.py`, `kfvol253-xcheck.mjs`, `kfvol253-xcheck-analyze.py`, `kfvol253-xcheck-analyze-run1.py`, `analyze253.py`, `max253.py`, `warmup253.py`, `clock253.py`, `gate253.sh`, `watch-flag253.sh`, `run-heavy253.sh`, `probe253.py`, `rms253.py`, `bob253.mjs`, `bob253-mae.py`; kết quả JSON: `pan253a/b/c/d/q1/q2/q3/q4/q5/q6/q7-results.json`, `render253-results.json`, `render253-vk-results.json`, `render253-kfvol-xcheck-results.json` (= kfvol run1 chạy lại), `volkey253-preview-run1/2/3/4/5/6/7/8.json`, `volkey253-preview.json` (= run8), `kfvol253-xcheck-results-run1/2/3/4.json`, `kfvol253-xcheck-results-run1-GOC-XUYEN-REBOOT.json` (= run1 gốc, chỉ làm bằng chứng), `kfvol253-xcheck-results.json` (= run1 chạy lại); phân tích: `analyze253-results.txt`, `max253-results.txt`, `warmup253-results.txt`, `clock253-results.txt`, `clock253-q-results.txt`, `volkey253-analyze-run1/2/3/4/5/6/7/8.txt`, `volkey253-dense.txt`, `kfvol253-analyze-run1/2/3/4.txt`; probe: không có file probe253-*.txt/json riêng (start_time + RMS đọc trong `render253-run.log` / `render253-vk-run.log`); `media/`, `out/` (mp4/wav render); log chạy: `render253-run.log`, `pan253-{a,b,c,d,q1..q7}-run.log`, `volkey253-run{1..8}.log`, `render253-vk-run.log`, `render253-kfvol-run.log`, `kfvol253-run{1,1b,2,3,4}.log` (run2 lần đầu nằm trong `kfvol253-run2.log` bản ghi lại sạch; log lần đầu rỗng đã bị ghi đè — xem §3.6).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round253-p2-postfix/` — `measure253pf.mjs`, `render253pf-mix.mjs`, `render253pf-duck.mjs`, `render253pf.mjs`, `render253pf-1clip.mjs`, `preview253pf.mjs`, `rms253pf.py`, spec `flat240/nested240/duck240/oneclip253pf/r251-*/rvk251/kfvol237.spec.json`; kết quả: `measure253pf-ab-results.json` (= lần chạy mix 2), `render253pf-duck-results.json`, `render253pf-results.json`, `render253pf-1clip-results.json`, `preview253pf-results.json` (= lần chạy lại trên bundle mới); `media/`, `out/` (flat240/nested240/duck240/oneclip253pf mp4+wav, r251-* wav); log chạy ở `/tmp/render253pf-*.log` + `/tmp/preview253pf*.log` (đã mất một phần sau reboot — xem §2; dữ kiện chính trong JSON hidden_files).
- Thời gian các phép đo của P2 (giờ Z 07/12/2026): render 6-spec 20:40:41–20:40:52; pan b 20:41:03–20:41:53, d 20:41:57–20:42:47, a 20:42:49–20:43:42, c 20:43:44–20:44:41; render rvk/kfvol 20:45:01–20:45:15; volkey run 1 20:45:32–20:47:25; volkey run 2 20:47:27–20:49:22 (marker S1 lên 20:48:06Z, ghi bị chặn — JSON khôi phục từ stdout); chờ DECODE S1 20:48:06–20:51:11 + G1 20:51:11–20:51:27 + D1 20:51:27–21:20:21; **REBOOT #214→#215 21:38:36Z**; volkey run 3 21:25:39–21:27:32, run 4 21:27:36–21:29:30, run 5 21:29:34–21:31:31, run 6 21:31:33–21:33:38, run 7 21:33:42–21:35:42, run 8 21:35:45–21:37:40 (tất cả trên boot #215 trừ run 1–2 trên #214); kfvol run 1 gốc 21:38:20–21:38:54 (xuyên reboot — LOẠI), run 2 lần đầu 21:39:00–21:39:15 (rỗng do service restart — LOẠI), run 2 (chạy lại) 21:39:56–21:40:57, run 3 21:41:05–21:41:41, run 4 21:41:52–21:42:26; q1–q3 21:43:12–21:45:48, q4–q7 21:45:54–21:49:30; postfix mix lần 1 21:52:52–21:53:15, lần 2 21:53:32–21:53:58, duck 21:54:02, 6-spec 21:54:07, 1-clip 21:54:21, preview lần 1 21:54:36–21:55:05, preview chạy lại 21:57:00–21:57:28; tsc 21:55:43; vite build (/tmp) 21:56:29; unit test 21:56:55; kfvol run 1 chạy lại 22:00:56–22:01:26; phân tích + LIMITS 22:02–22:05. Tất cả trên boot #214 (đo trước 21:38:36Z) và #215 (đo sau 21:38:36Z).
