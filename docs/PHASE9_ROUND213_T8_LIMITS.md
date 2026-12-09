# PHASE9_ROUND213_T8_LIMITS.md — T8 đợt 213 (harness vite 5/6 + O8 + V5 + kẹt #34, trên boot #149)

**Đợt 213** (mở lượt cron 15:35:51 +07 29/11/2026 = 08:35:51Z, run 224; hạn cờ ~11:00Z, hạn cứng 11:35:51Z 29/11). Đợt thứ 23 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). Nguồn quyết: aggregate-212 `docs/PHASE9_ROUND212_LIMITS.md` (**70.669 B, md5 `742eb32b`** — §14.2-212 TRỐNG lúc T8 bắt đầu; §14.2 được điền 09:04:35Z TRONG LÚC T8 đang làm việc; điều phối xác minh độc lập ~10:34Z là quyết thật của parent — 86.037 B, `2c5e9a1e`, SẠCH lần thứ 14; HOLD đã giải — xem §V). **T8 đóng trong hạn cờ** (LIMITS 10:33Z). **Boot đo #149** (353ef3b3, btime 08:32:25Z — boot hiện tại theo brief; #148 chết ~08:32:25Z trước khi đợt mở).

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 5/6 TRÊN MỘT BOOT (#149) — WebKit 84l10 ✓ + 86n2-hb128 ✓ + Chromium 84l10 ✓ + 85m4 ✓ + 86n2-hb128 ✓, WebKit 85m4 ✗ TIMEOUT exit=124 (kẹt #34 thật).** Không pha nào chạy trên boot khác — chuỗi một-boot NGUYÊN VẸN, toàn bộ 6 pha trên #149. **Chuỗi 6/6: GIỮ 6 (không đếm là 6/6 — tiền lệ (g1)-209: đợt không 6/6 thì chuỗi ĐỨNG YÊN, không về 0).** 84l10 WebKit PASS 8 → 9; 86n2-P1 WebKit PASS 32 → 33 (đề xuất). **Kẹt mới: 1 (#34) → cộng dồn 33 → 34.**
- **KẸT #34 — V2 BẮT LIVE @130 s (via=f):** WebKit 85m4, P5-phaseB-long sampleFor, playhead đóng băng ở 3.333 từ 09:53:41Z; WATCHDOG-137 09:54:45Z + probe 1+1 TIMEOUT 30s 09:55:15Z; B1-TRIGGER-199 @130 s (span 120 s, run_len 25, ts 09:55:46.733Z, poll 09:55:54Z); diag-stall live ×2 (09:55:54Z, 09:59:55Z) + diag bước 4 sau timeout; timeout 900 s → exit=124 10:07:10Z. Renderer SỐNG (WebKitWebProcess RSS 385 MB, MiniBrowser 295 MB lúc watchdog), vite HTTP 200 lúc watchdog → 000 lúc timeout — **chữ ký H3 WebKitGTK treo, cùng họ kẹt #33 (đợt 204), khác call-site (sampleFor vs resetPlayhead0).**
- **O8: 3/3 PASS — S1 PASS CẢ 3 LẦN (WebKit ×2 + Chromium ×1), 21/21 mỗi lần, exit=0 (10:23:48Z + 10:24:43Z + 10:26:26Z; DONE 10:27:02Z).** Trên thư mục GST thật 269 .so — KHÔNG symlink.
- **V5 GIỮ LIVE (đề xuất):** V2 8/8 + V4 5/5 = 13/13, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy 75/75; pre = post (diff trống). **V2 bắt live kẹt #34 @130 s — lần bắt live đầu tiên kể từ kẹt #33 (đợt 204); corpus offline vẫn 8/8 (kẹt #34 chưa vào corpus — T8-214 bổ sung).**
- **B1 live: 1 trigger (kẹt #34) → đợt KHÔNG sạch; chuỗi live sạch GIỮ 8** (tiền lệ T8-204: đợt có trigger thì chuỗi ĐỨNG YÊN). **B2 vùng mới: 0 trigger trong {setup, startPlaying, P6-wait}** (trigger tại sampleFor — ngoài 3 vùng) → **chuỗi sạch 9 → 10 (đề xuất, parent quyết có tính sampleFor vào B2 không — cùng caveat như (g2)-204).**
- **FULL PASS: KHÔNG CÓ** (harness 5/6 ✗ + yên #81 0/1 ✗ + O8 3/3 ✓; theo định nghĩa 5 chân đợt 195 — và theo (b)-212 đã điền: định nghĩa 5 chân vẫn là chuẩn, live-check là chân bắt buộc). **Chuỗi GIỮ 0.**
- **Yên #81: 0/1 LƯỢT HỢP LỆ** (attempt1 median 89,5 ms, 20/20, LOP B VI PHẠM B1/B2/B5; attempt2 wedged 12/20 exit 2; attempt3 wedged 3/20 exit 2 — theo T4.done 09:43Z) — **chuỗi 0 lượt hợp lệ LẶP LẠI (1 đợt: #80 1/2 → #81 0); P3' GIỮ 59.**
- **RAM balloon max 5.256.716 kB (81,6% trần)**; mean 4.267.322 kB; avail min 476 MB (10:17:52Z, lúc Chromium 86n2, load1 8,32).
- **T8 1 VI PHẠM W1 ĐỀ XUẤT (F-213-T8-1):** 2 script waiter + 1 file log stale bị ghi/xóa lúc 09:04:13Z — 7 s SAU khi W1a mở (09:04:06Z), do không kiểm gate tươi trước lệnh sửa tiếp theo. 0 lần ghi trong W1b/W1c. Chuỗi 0 vi phạm GIỮ 0 (đã 0 từ trước).
- **§14.2-212 ĐÃ ĐƯỢC ĐIỀN 09:04:35Z (trong W1a) — ĐIỀU PHỐI XÁC MINH LÀ QUYẾT THẬT CỦA PARENT (~10:34Z):** 70.669 B/`742eb32b` → 86.037 B/`2c5e9a1e`, đủ 24 bullet (a)–(r); parent đếm khớp T10-212 từng số (lần thứ 207 liên tiếp); **SẠCH — lần sạch thứ 14; tổng điền sẵn GIỮ 23; HOLD ĐÃ ĐƯỢC GIẢI.** Nội dung (g1)/(g2)/(j1)/(k)/(q) KHỚP HỆT §14.1 đề xuất → tham số nhiệm vụ T8 KHÔNG ĐỔI. (b) FULL PASS KHÔNG CÓ theo định nghĩa 5 chân — đề xuất 3 chân của T8-212 KHÔNG được chấp nhận (T8-213 đã dùng định nghĩa 5 chân). Xem §V.

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 08:32:25Z | **REBOOT TRƯỚC ĐỢT — boot #148 chết; boot mới 353ef3b3 (#149).** |
| 08:35:51Z | Đợt 213 mở (run 224 sched). |
| ~09:00Z | T4-213 kiểm live aggregate-212 70.669 B, md5 `742eb32b`, §14.2-212 TRỐNG; T8 đọc brief (nói §14.2 TRỐNG, HOLD). |
| 09:02–09:03Z | Copy + relabel script 212t8→213t8; symlink `t8-diag-stall.sh` → 213t8 (3 nơi). |
| 09:04:06Z | **W1a mở (attempt1 T4).** |
| 09:04:13Z | **F-213-T8-1: sed sửa 2 script waiter + xóa 1 log stale — 7 s TRONG W1a** (không kiểm gate tươi trước lệnh này). |
| 09:04:35Z | **§14.2-212 ĐƯỢC ĐIỀN** (70.669 B → 86.037 B, `2c5e9a1e`) — TRONG W1a; kèm /tmp/vv212-* (08:55–08:59Z) + `hidden_files/round212-parent-verify/` (09:03–09:04Z). |
| 09:08:05Z | W1a ĐÓNG NGOÀI (attempt1: 20/20 nhưng LOP B VI PHẠM — không dùng verdict). |
| 09:09:30Z | POSTBOOT_PASS #149 ghi (T56-213, poll=0, replay-day-du, dpkg 1510). |
| 09:10:44Z | Selfcheck #1 (#149): libs 6/6 CÓ; GST thật 269 .so; gst-inspect CÓ; Balloon 3.886.404 kB. |
| 09:11:02Z | Waiter khởi động (deadline 11:00Z). Poll 1: t4=0 postboot=1. |
| ~09:13Z | Tiền kiểm replay: V2 8/8 + V4 5/5 = 13/13, 0 FP; V5 ĐẠT; hồi quy 75/75; B2 offline khớp hệt 212. |
| 09:15:50Z | Rebuild fixture xong (md5 khớp đợt 125, 4/4). |
| 09:30:36–09:33:12Z | W1b (attempt2 T4: wedged 12/20, exit 2). Waiter poll trong bộ nhớ (5 poll bỏ qua, 0 dòng ghi). |
| 09:33:32–09:35:32Z | W1c (attempt3 T4: wedged 3/20, exit 2). Ngân sách T4 dùng 3/3. |
| 09:43Z | **T4.done viết** (yên #81 0/1 hợp lệ; LIMITS T4 24.011 B, `ffb04736` — sửa sau GATE-FOUND, xem §1b). |
| 09:44:07Z | **GATE-FOUND poll=34** (t4=OK, postboot đường (a) `round213-t56/POSTBOOT_PASS`, no-lock). |
| 09:49:54–10:19:32Z | **Harness 5/6 trên #149** (85m4 WebKit kẹt #34, timeout 124 lúc 10:07:10Z). |
| 10:23:33–10:27:02Z | **O8 3/3 PASS** (S1 PASS cả 3). O8 DONE 10:27:02Z. |
| ~10:29Z | Hậu kiểm replay (pre = post, diff trống). |
| ~10:31Z | Extract-213t8 chạy xong. |
| ~10:34Z | **Điều phối xác minh độc lập §14.2-212 là quyết thật của parent** (86.037 B, `2c5e9a1e`, đủ 24 bullet; SẠCH lần 14; HOLD giải — sau khi T8 đóng 10:33Z; T8 cập nhật LIMITS theo giao điều phối, xem §V). |

## §1b. GATE + WAITER (parse log, không đếm bằng mắt)

- Waiter log `smoke/wait-t4-t5.log`: **34 poll, 28 dòng poll ghi + GATE-FOUND + 5 poll bỏ qua im lặng trong bộ nhớ trong W1b/W1c** (poll 21–25, 09:30:07Z → 09:36:07Z — đúng luật F-203-T8-1). **GATE-FOUND poll=34, 09:44:07Z** (t4=OK, postboot đường (a) `round213-t56/POSTBOOT_PASS` — cờ #149 ghi 09:09:30Z; t4attempt=no-lock). Không WAIT-DEADLINE, không dòng `!!! REBOOT` (không có reboot trong đợt — reboot #149 xảy ra TRƯỚC khi đợt mở).
- **T4.done ĐỔI sau GATE-FOUND:** waiter đọc .done lúc 09:44:07Z ghi LIMITS T4 "23.637 B, md5 `9ed8a22d`"; .done cuối (mtime 09:45:33Z) ghi "24.011 B, md5 `ffb04736`" (LIMITS T4 mtime 09:45:23Z). Nội dung verdict GIỐNG HỆT nhau, chỉ dòng LIMITS size/md5 đổi — T4 sửa sau khi chốt LIMITS. T8 ghi cả hai bản, dùng bản cuối.
- **T8 waiter: 0 dòng thật trong W1** — parse 28 dòng poll ghi đối chiếu 3 cửa sổ windows.md (W1a 09:04:06–09:08:05Z; W1b 09:30:36–09:33:12Z (mốc NGOÀI); W1c 09:33:32–09:35:32Z): **0 dòng trong cửa sổ** (poll 20 lúc 09:30:07Z — trước W1b 29 s; poll 26 lúc 09:36:07Z — sau W1c 35 s; 5 poll trong W1b/W1c chỉ chạy trong bộ nhớ, không ghi). Waiter khởi động 09:11:02Z — SAU W1a, nên không có dòng waiter nào trong W1a.
- **NHƯNG T8 có 2 file ghi TRONG W1a (F-213-T8-1, xem §8):** `wait-t4-t5-213t8.sh` + `wait-t4-t5-213t8-late.sh` mtime 09:04:13Z (sed sửa dòng WAIT-DEADLINE) — 7 s sau khi W1a mở. T4.done/W1a ghi đúng "T8 wait-script" trong cửa. Mọi lần ghi khác của T8 đều NGOÀI cả 3 cửa (setup 09:03:58Z — trước W1a 8 s; selfcheck 09:10:44Z; tiền kiểm 09:13–09:16Z; harness 09:49Z+; O8 10:23Z+).
- Postboot trên boot #149 = 1 theo đường (a) `round213-t56/POSTBOOT_PASS` chứa boot 353ef3b3 (watcher-213 ghi 09:09:30Z, "replay-day-du", verify độc lập exit 0; cờ cũ 3e3dcf3d lưu POSTBOOT_PASS-3e3dcf3d). Đường (b) không dùng (đã có (a)). T4 cũng có gate0wait live (postboot-t4-213-gate0wait-17.log: "KET LUAN: DU DIEU KIEN chay WebKit", boot 08:32:25Z) — dự phòng, không cần dùng.
- **Về gate (ghi nhận trung lập — parent phán):** gate của T8 là T4.done MỚI của T4-213 trên boot đo #149 (yên #81 0/1 hợp lệ — KHÔNG CÓ lượt hợp lệ, cả 3 attempt đều lỗi/vi phạm) + POSTBOOT_PASS MỚI của T56-213 cho #149. Tiền lệ (g1)-211: khi T4 không có cửa hợp lệ, gate postboot + waiter là phương án dự phòng được chấp nhận — đợt này T4 KHÔNG có cửa hợp lệ nên gate T8 dựa vào dự phòng đó (T4.done xác nhận 0 lượt hợp lệ + postboot #149 + waiter GATE-FOUND 09:44:07Z). Parent phán cuối ở §14.2-213.

## §A. O8 — 3/3 PASS, S1 PASS (GST CÓ; T8 là chủ duy nhất, theo (b)-205)

- **O8 3/3 đợt này, cả 3 attempt exit=0, 21/21 pass, 0 fail.** Driver O8 (`o8-driver-213t8.sh`, relabel 212t8→213t8, logic KHÔNG ĐỔI; probe S1 `o8-s1-probe-213t8.mjs` md5 `5629780f` — y hệt 209/210/211/212; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209/210/211/212) chạy SAU GATE-FOUND 09:44:07Z, trên boot #149:
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | WebKit attempt1 | 10:23:34Z | 0 | **PASS: S1** 10:23:48.546Z; 21/21 pass, 0 fail |
  | WebKit attempt2 | 10:24:31Z | 0 | **PASS: S1** 10:24:43.325Z; 21/21 pass, 0 fail |
  | Chromium đối chứng | 10:25:59Z | 0 | **PASS: S1** 10:26:26.518Z; 21/21 pass, 0 fail |
  O8 DONE 10:27:02Z webkit1=0 webkit2=0 chromium=0. JSON stamped 3/3, mỗi file n=21 ok_true=21, bootId 353ef3b3. `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng; `PASS: S1` 6 dòng (3 attempt × 2 — log + JSON).
- **S1 PASS 3/3 TRÊN THƯ MỤC GST THẬT 269 .so (KHÔNG CÓ SYMLINK).** Lúc O8 chạy: `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` là thư mục thật (replay cài từ đợt 211, còn nguyên qua reboot #148 và #149 — xem windows.md T4-213); driver O8 đặt `LD_LIBRARY_PATH=$DEBROOT`. Đối chiếu: 210 PASS khi symlink 269; 211 PASS trên thư mục thật 269; 212 PASS trên thư mục thật 269; đợt này PASS trên thư mục thật 269 (boot #149).
- O8 3/3: chân O8 của FULL PASS ĐẠT (213: 3/3; 212: 3/3; 211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3) — nhưng FULL PASS vẫn KHÔNG CÓ vì harness 5/6 + yên 0/1. **T01-213 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-213 không chạy O8.
- **Không chạy thí nghiệm GST đợt này** (nợ ĐÃ TRẢ đợt 212 — xem §D).

## §D. KẸT #34 (WebKit 85m4) — PHÂN TÍCH + NỢ THÍ NGHIỆM GST

### D1. Diễn biến kẹt (log `smoke/run-webkit-85m4.log`, driver `run-webkit-213t8.sh`)

- P1 PASS 09:52:16.522Z (element đồng bộ sau 0,7 s, playhead=0,667, ct=1,333); P2 PASS 09:52:56.499Z (không restart dư); P3 PASS 09:53:20.833Z (0 restart — phát thường ổn định). **P5-phaseB-long sampleFor đóng băng:** dòng sampleFor đầu tiên 09:53:41.663Z đã có playhead=3.333, ct=3.335 (n=19/200, seeking=true); 161 dòng HB128 tiếp theo đều `lastPlayhead=3.333 lastCt=3.335` — playhead KHÔNG TIẾN thêm 1 khung nào.
- **WATCHDOG-137 09:54:45.502Z** (evaluate im lặng >60 s tại sampleFor-P5-phaseB-long) + diag-stall live (thư mục `stall-sampleFor-P5-phaseB-long-1795946085`, devUrl thật `http://127.0.0.1:5490/`); **probe 1+1 TIMEOUT 30 s 09:55:15.511Z** (kênh evaluate kẹt cứng / page JS chết).
- **B1-TRIGGER-199 (V2 f'' live) 09:55:54Z: `TRIGGER elapsed=130s span=120s run_len=25 via=f run=10s..130s tag=sampleFor P5-phaseB-long playhead=3.333 ct=3.335 ts=2026-11-29T09:55:46.733Z`** + diag-stall live lần 1/2 (09:55:54Z) và lần 2/2 (09:59:55Z — cách nhau 241 s, đúng luật ≥240 s).
- **Timeout 900 s → exit=124 10:07:10Z** ("KẾT QUẢ: CÓ FAIL", report JSON ok=false, finishedAt 10:07:04.064Z) + diag-stall bước 4 (`stall-webkit-85m4-timeout124-1795946830`, devUrl thật).
- Chẩn đoán lúc watchdog (09:54:45Z): vite HTTP **200** (5,1 ms — vite sống); MiniBrowser RSS 295 MB + WebKitWebProcess RSS 385 MB (còn sống, CPU time 2:39); load 1,49/2,19/2,11; avail 1.668 MB; Balloon 4.257.704 kB. Lúc timeout: vite HTTP **000** (vite chết theo timeout — đúng thiết kế).
- **Kết luận cơ chế: renderer SỐNG, media + kênh evaluate chết — chữ ký H3 WebKitGTK treo, cùng họ kẹt #33 (đợt 204: resetPlayhead0, V2 @125 s, probe TIMEOUT, vite 200 lúc watchdog), khác call-site (sampleFor P5-phaseB-long vs resetPlayhead0).** Không phải H1 (T4 đã đóng, poller thoát 09:35:34Z, 0 attempt lúc harness chạy 09:49Z), không phải H2 (ENOSPC — dpkg.log 1.510 dòng ổn định; ENOSPC #149 xem T9-213/T56-213).

### D2. Nợ thí nghiệm GST — ĐÃ TRẢ, KHÔNG CÒN NỢ

- (k)-208 THẬT + (k)-212 (cả §14.1 đề xuất lẫn §14.2 đã điền — nội dung giống hệt): thí nghiệm GST ĐÃ CHẠY đợt 212 + giả thuyết ĐƯỢC XÁC NHẬN; nợ 3 đợt (209/210/211) ĐÃ TRẢ; nợ nay 0. **T8-213 KHÔNG chạy thí nghiệm GST mới.**
- Theo dõi thêm (plugin nào trong 269 .so là thiết yếu) là TÙY CHỌN — **T8-213 KHÔNG làm** (harness đã có kẹt #34 cần phân tích + O8 + đóng sổ trong hạn cờ; đổi tên thư mục GST hệ thống trong lúc các luồng khác đang chạy WebKit là rủi ro không cần thiết). Nợ tùy chọn này KHÔNG có hạn, giao đợt sau nếu còn cần.

## §2. HARNESS 5/6 — TRÊN BOOT #149 DUY NHẤT

Driver đầy đủ `run-webkit-213t8.sh` (copy `run-webkit-212t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 09:49:54–09:51:47Z | 0 | P1 PASS 09:50:28.497Z; `KHÔNG FAIL` 09:51:46.401Z; live_diags=0 |
| 2 | WebKit 85m4 | 09:52:02–10:07:10Z | 124 | **KẸT #34 — TIMEOUT** (xem §D); live_diags=2; report ok=false |
| 3 | WebKit 86n2-hb128 | 10:07:26–10:11:50Z | 0 | `KHÔNG FAIL` 10:11:45.681Z; live_diags=0 |
| 4 | Chromium 84l10 | 10:12:05–10:13:06Z | 0 | `KHÔNG FAIL` 10:13:03.240Z; live_diags=0 |
| 5 | Chromium 85m4 | 10:13:21–10:15:22Z | 0 | `KHÔNG FAIL` 10:15:19.796Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 10:15:37–10:19:32Z | 0 | `KHÔNG FAIL` 10:19:26.298Z; live_diags=0 |

- Report JSON 5/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây); m4 WebKit ok=false (finishedAt 10:07:04.064Z). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + GATE-FOUND). WATCHDOG-137: 3 dòng trong log 85m4, 0 ở 5 pha còn lại; LIVE-DIAG-189: 0 lần; FRESH-CONTENT-189: 2 lần (cả 2 ở pha 85m4); B1-TRIGGER-199: 1 lần (pha 85m4); stall dirs: 4 (xem §D).
- **Kẹt mới: 1 (#34) → cộng dồn 33 → 34.** **Harness 5/6 trong một đợt/boot — chuỗi 6/6 GIỮ 6 (đề xuất)** (tiền lệ (g1)-209: đợt 4/6 "KHÔNG đếm là 6/6; chuỗi 6/6 GIỮ 4" — chuỗi đứng yên, không về 0; (g1)-210 giữ nguyên 4 qua đợt 210). Lần 6/6 gần nhất: đợt 212 (#148).
- RAM sampler `ram-213t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=60 dòng. Balloon min 3.004.428 / **max 5.256.716 kB (81,6% trần)** / mean 4.267.322 kB; avail min 476 MB (10:17:52Z, lúc Chromium 86n2, load1 8,32) / max 2.458 MB. Max balloon lúc 10:06:21Z (trong lúc kẹt 85m4, avail 827 MB).

## §B. H3 — 1 dữ liệu mới đợt này (kẹt #34)

- Kẹt #34 khớp H3 (đợt #33): renderer sống + media/evaluate chết + vite HTTP 200 lúc watchdog — cùng họ kẹt #33 (đợt 204), khác call-site (sampleFor P5-phaseB-long vs resetPlayhead0). Giả thuyết H3 GIỮ NGUYÊN, thêm 1 mẫu ủng hộ (mẫu thứ 2 có diag live đầy đủ sau #33). Phân biệt với #179: #179 là lớp V4 (0 dòng HB128 trong lúc kẹt — im lặng); #33/#34 là lớp V2 (HB128 chảy đều — đóng băng nội dung).

## §C. B1 / B2 LIVE + V2 / V4 / V5

### §C1. Script điều khiển pha (md5 lúc đóng — ĐO LẠI từ đĩa đợt này)

| Script | md5 (8 ký tự) | Kích thước |
|---|---|---|
| `apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs` | 16e5e957 | 35.917 B |
| `apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs` | 3fb2548b | 38.737 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7.mjs` | 628088bd | 39.194 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs` | de925614 | 43.653 B (vượt trần push) |
| `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` | 4994b4fc | — |
| `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` | c8acd72e | — |

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt 213 (ổn định từ đợt 212; 0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #149 không đổi file repo).

### §C2. B2 offline (chạy trên 6 ca — KHỚP HỆT đợt 209/210/211/212)

| Ca | V2 (f'') | V4 |
|---|---|---|
| 163-ket-85m4, 164-ket-85m4, 165-sach-85m4, 166-sach-85m4, 167-sach-85m4, 168-sach-85m4 | ĐÃ LẶP | ĐÃ LẶP |

Diff vs log B2 offline đợt 209/210/211/212: TRỐNG (`smoke/b2-offline-213t8.txt` — chạy với `--now=last_ts --until=last_ts`, timestamp trích bằng regex có mili-giây; fixture planb-b2 lấy từ bản sao round196-t8 — bản mới nhất còn trên đĩa).

### §C3. B1 / B2 live — 1 trigger trên 6 pha (check-fresh `--now` / `--until=last_ts` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK | 0s | 0 | 23s | 10 |
| WebKit 85m4 | **TRIGGER** elapsed=130s span=120s run_len=25 via=f tag=sampleFor P5-phaseB-long | — | 0 | — | 172 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 19s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 7s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 6s | 19 |
| Chromium 86n2-hb128 | OK | 90s | 0 | 8s | 40 |

- **B1 live: 1 trigger (kẹt #34, pha WebKit 85m4) → đợt KHÔNG sạch; chuỗi live sạch GIỮ 8** (tiền lệ T8-204: "B1 live: 1 trigger (kẹt #33) — đợt KHÔNG sạch; chuỗi live sạch GIỮ 0" — chuỗi đứng yên khi có trigger, không về 0). P6-wait 18 dòng (pha WebKit 86n2) + 19 dòng (pha Chromium 86n2); 85m4 có 172 dòng HB128 dạng sampleFor, 0 dòng P6-wait — 85m4 kẹt trước P6 (giống #33 ở 204: kẹt trước P6, 0 dòng P6-wait).
- **B2 vùng mới: 0 trigger trong {setup, startPlaying, P6-wait}** — trigger duy nhất tại sampleFor P5-phaseB-long (ngoài 3 vùng) → **chuỗi sạch 9 → 10 (đề xuất, parent quyết có tính sampleFor vào B2 không — cùng caveat như (g2)-204, khi trigger resetPlayhead0 ngoài 3 vùng vẫn cho B2 0 → 1).**
- **B2 dữ kiện #24: KHÔNG ĐO ĐƯỢC từ phía T8** (b2watch T9 chưa có số liệu lúc T8 đóng — T9-213 chưa đóng; T10 lấy số B2 từ T9-213 nếu có).

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm ~09:13Z + hậu kiểm ~10:29Z, KHÔNG thêm entry mới)

- **V2 (f''): 8/8 kẹt** (lớp HB128 chạy) — không đổi. **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 13/13 kẹt, 0 FP trên 59 log sạch duy nhất** (60 entry; 2 cặp trùng 181/182 không đổi; KHÔNG thêm entry mới — kẹt #34 chưa vào corpus, T8-214 bổ sung). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 8/8 kẹt lớp V2 — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- **V2 BẮT LIVE kẹt #34 @130 s via=f — lần bắt live đầu tiên kể từ kẹt #33 (đợt 204).** Corpus offline 8/8 không đổi vì #34 chưa vào corpus; bằng chứng live này độc lập với replay.
- Hồi quy check-fresh-213t8.py vs 197t8.py: **75/75 log KHỚP HỆT**.

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 13/13 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 212) + hồi quy 75/75 + **V2 bắt live kẹt thật #34 @130 s**. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (boot #149)

- Selfcheck #1 09:10:44Z (#149): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng — CÓ lại sau khi VẮNG trên #148); plugin dir 269 .so (thư mục thật — replay cài từ đợt 211, còn nguyên qua 2 reboot); libgst* 79; dpkg 1.510; cache 174; lists 37. Balloon 3.886.404 kB.
- GST #149: thư mục thật 269 .so, không đổi từ lúc T4 mở windows.md (~09:00Z) tới lúc đóng (kiểm lại 10:23Z trước O8: 269). KHÔNG có symlink GST → debroot trên #149 (khác #144/#145/#146).
- Postboot độc lập T8 09:10Z (#149): libs CÓ + GST thật 269 plugin + node v24.22.1 + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium**.
- Balloon ~5,26 GB lúc kẹt (10:06:21Z); max sampler 5.256.716 kB (81,6% trần) — thấp hơn 212 (90,2%).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **5/6** trên boot mới #149 (WebKit 85m4 kẹt #34, exit=124 — xem §D; 5 pha còn lại exit=0, KHÔNG FAIL — 09:49:54–10:19:32Z); O8 **3/3 PASS** (S1 PASS cả 3 — xem §A); **kẹt #34 V2 bắt live @130 s**; yên #81 **0/1 HỢP LỆ** (T4-213: attempt1 median 89,5 ms, 20/20, LOP B VI PHẠM B1/B2/B5; attempt2 wedged 12/20; attempt3 wedged 3/20); P4 harness: theo P4-213.
- **(b)** **FULL PASS: KHÔNG CÓ** (theo định nghĩa 5 chân đợt 195 — harness 5/6 ✗ + yên #81 0/1 ✗; O8 3/3 ✓ là chân duy nhất đạt; live-check #32 chờ T9-213) — **chuỗi GIỮ 0.** Ghi rõ theo (b)-212 đã điền: định nghĩa 5 chân vẫn là chuẩn, không dùng cách đếm 3 chân.
- **(g1)** Chuỗi 6/6 **GIỮ 6** (đợt 5/6 — không đếm là 6/6; tiền lệ (g1)-209); 84l10 WebKit PASS **8 → 9** (đề xuất); 86n2-P1 WebKit PASS **32 → 33** (đề xuất); kẹt mới 1 → cộng dồn **33 → 34**.
- **(g2)** B1 live 1 trigger → chuỗi live sạch **GIỮ 8** (đợt không sạch; tiền lệ T8-204); B2 vùng mới 0 trigger trong 3 vùng → **9 → 10** (đề xuất, parent quyết có tính sampleFor vào B2 không). B2 dữ kiện #24 KHÔNG ĐO ĐƯỢC từ phía T8 (T9-213 chưa đóng lúc T8 đóng).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-213 (T8 không tự đặt số).
- **(k)** Nợ thí nghiệm GST **ĐÃ TRẢ từ đợt 212, nợ nay 0** — T8-213 không chạy thí nghiệm mới; theo dõi thêm (plugin nào thiết yếu) là tùy chọn, không làm đợt này (xem §D2).
- **(m)** Yên #81 **0/1 HỢP LỆ** (attempt1 89,5 ms KHÔNG HỢP LỆ — LOP B VI PHẠM B1/B2/B5); **chuỗi 0 lượt hợp lệ LẶP LẠI (1 đợt)** (sau #80 1/2); **P3' GIỮ 59.** Chuỗi median đã xác minh n=54, mean 47,8 (không đổi). Labellag (b) 0 lần — chuỗi 0 VẪN 0 (đề xuất). Lag5 0 sự kiện (att1/att2; att3 không phân tích được). **B2 #24 + live-check #32: T9-213 chưa đóng lúc T8 đóng — T10 lấy từ T9-213.** (m) #56 attempt 55: theo T2-213. (m) #148 FINAL: theo T2-213 (T8 không tự đặt số). Boot #148 (3e3dcf3d, btime 06:31:37Z) chết ~08:32:25Z, sống ~2h00m48s; boot #149 (353ef3b3, btime 08:32:25Z) ỨNG VIÊN (T01-213 survey). Holder GIỮ 0; harness (A) theo T56-213. ENOSPC: theo T56/T9-213.
- **(n)** Boot đo #149 (353ef3b3, btime 08:32:25Z, ỨNG VIÊN); 0 pha harness nào chạy trên boot khác (#148 đã chết trước khi đợt mở). **Số run/CA/OUTAGE/lặng/E-247: T7-213 + T9-213 CHƯA ĐÓNG lúc T8 đóng — T10 lấy từ T7/T9-213, T8 không tự đặt số.**
- **(p)** **T8 1 VI PHẠM NHẸ ĐỀ XUẤT — F-213-T8-1** (2 script waiter + 1 log stale ghi/xóa lúc 09:04:13Z, 7 s trong W1a live — xem §8). 0 lần ghi trong W1b/W1c (waiter poll trong bộ nhớ, không ghi). Chuỗi 0 vi phạm GIỮ 0 (đã 0 từ trước). W1b/W1c có chồng lấn của luồng khác — theo T4.done (build-loop-log 09:35:04Z trong W1c), parent phán (F-213-T4-6/-10).
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON harness + 4 thư mục diag kẹt là bằng chứng trên đĩa tại `hidden_files/round213-t8/` (repo), KHÔNG stage — tiền lệ 201–212; xem §9). **T7-213 + T9-213 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/CA/run/lặng chờ T7/T9-213 + T10-213; T8 không tự đặt số thay. Chuỗi (q) ĐÚNG: T10-212 trước 204 → sau 205; parent-212 trước 206 → sau 207 (xem §V — T8-212 §V trích 202→203 là lỗi thời).

## §F. DIAG W2-SETUP — KHÔNG CHẠY (kẹt không phải dạng W2-setup)

- Kẹt #34 là kẹt 85m4 tại P5-phaseB-long (sampleFor), KHÔNG phải kẹt W2-setup 84l10 → `run-diag-84l10-w2setup-213t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 212 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 đo lại đợt này, xem §5). Chẩn đoán kẹt đã có đủ từ 4 thư mục stall live (watchdog + 2× freshcontent + bước 4 timeout).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 213T8 (đo lại từ đĩa đợt này)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — KHÔNG ĐỔI trong cả đợt (0 lần đổi trong lúc đo T4 lẫn harness + O8; reboot #149 không đổi file repo).
- Script 213t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 212t8→213t8 đổi nội dung tự trỏ nên md5 khác 212t8 dù logic KHÔNG ĐỔI): check-fresh `dc491d9f`, diag-stall `7fed9535`, extract `91f0c6fe`, wait-t4-t5 `5a14d75f`, wait-t4-t5-late `a1008378`, run-webkit `b148f2b2`, run-chromium `ed563452`, replay-1c `4ebe159d`, replay-f-fix `5c31c905`, replay-wallclock `240320fb`, build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `18dc9984`, o8-driver `2087eeab`, o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), gst-exp `c0b8250a` (KHÔNG CHẠY đợt này — nợ đã trả). GHI CHÚ: (1) run-chromium-213t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này (Chromium chạy trong run-webkit); (2) selfcheck OUT ghi file riêng theo boot_id (F-212-T8-1); (3) extract SUM đọc CẢ 2 summary với fallback 1 file (F-211-T8-1); (4) deadline waiter đổi 08:00Z → 11:00Z, waiter-late 08:35Z → 11:35Z.
- Symlink `t8-diag-stall.sh` → `diag-stall-213t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round213-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-213t8.py, chạy ~10:31Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 1 (X193 — KHÔNG phải của T8; X199 của T8 đã dọn sau kill — socket + lock file đã unlink; X193 là sót của luồng khác, T8 không động vào).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 10:19:32Z; O8 driver nhả trong trap cleanup 10:27:02Z); hàng đợi: 0 ticket + 76 cooldown.
- Boot lúc extract: `353ef3b3` | btime 1795941145 — **ĐÚNG boot đo** (#149; boot mở đợt #149 — không có reboot trong đợt).
- Waiter: 28 dòng poll ghi trong log + GATE-FOUND True (poll=34, 09:44:07Z) + WAIT-DEADLINE False; REBOOT False (không có reboot trong đợt — reboot #149 xảy ra TRƯỚC khi đợt mở 3m26s).
- GST sau O8: thư mục thật 269 .so (kiểm lại 10:29Z); không còn hidden; lock đã nhả.
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-213). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + phân tích kẹt #34.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-213 chưa đóng lúc T8 đóng); không xác định ENOSPC/E-247/B2 #24/live-check #32 (T9-213 chưa đóng lúc T8 đóng).
- T01-213 survey #149 — T8 không tự đặt số #149 là ỨNG VIÊN hay XÁC NHẬN (parent/T10 quyết); T01-213 viết GAP §140 sau khi parent phán §14.2-212.
- gst-plugin-scanner VẮNG trên #149 (CÓ gst-inspect) — không phân biệt kẹt/pass (harness chạy qua debroot; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST thật 269 plugin); không phải lỗi mới (tiền lệ F-197-T8-1).
- T8 không phán nguồn gốc §14.2-212 đã điền (xem §V) — chỉ ghi bằng chứng; phán xử thuộc T10-213/parent.

## §8. LỖI MỚI + NỢ CŨ

- **F-213-T8-1 (2 script waiter ghi TRONG W1a live — MỚI, đề xuất VI PHẠM NHẸ):** lệnh sửa tiếp theo (sed dòng WAIT-DEADLINE + xóa 1 log stale) chạy lúc 09:04:13Z — 7 s SAU khi W1a mở (09:04:06Z), **không kiểm gate tươi trước lệnh này** (chỉ kiểm trước lệnh setup ngay trước đó, 09:03:58Z). File bị ghi: `wait-t4-t5-213t8.sh` + `wait-t4-t5-213t8-late.sh` (mtime 09:04:13Z — đã xác minh bằng `find -newermt` đối chiếu cả 3 cửa); file bị xóa: `o8-213t8.log` (bản sao log stale đợt 212, không phải dữ liệu đo). Lúc ghi, attempt1 T4 đang ở pha setup (pass đo chưa bắt đầu — P1 element sync 09:04:3xZ); 0 ảnh hưởng lên số đo T4 (2 file script nhỏ + 1 file log stale, ghi đĩa cục bộ). Nhưng cửa là LIVE (attempt đang chạy) nên theo tiền lệ (p)-202 (ghi log trong W1 = VI PHẠM NHẸ — F-202-T8-4) đề xuất **VI PHẠM NHẸ**; parent phán cuối. Bài học: **kiểm gate tươi NGAY TRƯỚC MỌI lệnh ghi, kể cả lệnh sửa tiếp theo trong cùng chuỗi setup** — không dùng kết quả kiểm của lệnh trước. T4.done đã ghi đúng "T8 wait-script" trong W1a (xem F-213-T4-6/-10).
- **F-213-T8-2 (T4.done đổi sau GATE-FOUND — MỚI, ghi nhận, không phải lỗi T8):** waiter đọc .done lúc 09:44:07Z (LIMITS T4 23.637 B, `9ed8a22d`); .done cuối mtime 09:45:33Z ghi 24.011 B, `ffb04736`. Verdict giống hệt, chỉ dòng LIMITS đổi. T8 dùng bản cuối; ghi cả hai bản để T10 không nhầm là 2 cờ khác nhau.
- **F-212-T8-5 KHÔNG LẶP LẠI (ghi trong W1-ACTIVE stale):** đợt này không có W1-ACTIVE stale nào (T4 xác nhận 0 marker cũ lúc mở windows.md; reboot #149 xảy ra trước đợt mở, mọi marker cũ đã chết theo reboot). **(p1)-212 ĐÃ PHÁN (xác minh, xem §V): F-212-T8-5 KHÔNG TÍNH VI PHẠM** — bài học đứng: kiểm lại độ tươi của W1-ACTIVE sau mỗi reboot.
- **F-207-T8-4 KHÔNG LẶP LẠI (lệch gate):** harness + O8 chạy SAU GATE-FOUND MỚI (poll=34, 09:44:07Z) trên boot #149 T4 đã đo (T4.done 09:43Z) + có POSTBOOT_PASS mới — và KHÔNG chạy gì trên boot #148 đã chết.
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt). Kẹt #34 chưa vào corpus V2/V4 — T8-214 bổ sung entry `213-ket-85m4` vào replay-1c/f-fix/wallclock.

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round213-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND213_T8_LIMITS.md`** — tiền lệ 12 đợt liên tiếp (201–212: paths file của T8 chỉ chứa LIMITS). Scripts 213t8 + log/smoke + JSON harness + JSON O8 + 4 thư mục diag kẹt là bằng chứng trên đĩa tại `hidden_files/round213-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (fixture copy, không phải sản phẩm), `.png` trong *-scratch/ (ảnh chụp màn hình harness), `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round213-t8/` (repo) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204–212, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-213t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~10:33Z — mọi md5 kèm giờ đo)

- **Nguồn quyết T8 dùng:** aggregate-212 **70.669 B, md5 `742eb32b`** (§14.2-212 TRỐNG lúc T8 bắt đầu ~09:00Z — T4-213 kiểm live 09:00Z khớp brief; T8 KHÔNG dùng bản đã điền làm nguồn quyết cho (g1)/(g2)/(j1)/(k) — các quyết này lấy từ §14.1 đề xuất của T10-212, và bản đã điền khớp hệt §14.1 ở các mục đó nên tham số nhiệm vụ KHÔNG ĐỔI theo cả hai cách đọc).
- **§14.2-212 ĐƯỢC ĐIỀN 09:04:35Z (TRONG W1a 09:04:06–09:08:05Z):** 70.669 B/`742eb32b` → **86.037 B, md5 `2c5e9a1e`** (mtime 09:04:35.630Z — đo lúc 09:48Z, không đổi tới lúc T8 đóng 10:35Z). Header ghi "(parent viết trực tiếp, lượt handoff 15:51 +07 29/11/2026, run 223 TIMEOUT)". **T8 KHÔNG xác minh được quyền tác giả này** (không thấy transcript parent) — phán xử thuộc T10-213/parent; T8 chỉ ghi bằng chứng dưới đây, KHÔNG tự nhận là quyết thật:
  - Dấu vết thời gian KHỚP NHAU: `/tmp/vv212-count.py` 08:55Z + `/tmp/vv212-xcheck.sh` 08:56Z (bản v1) + `/tmp/vv212-xcheck2.sh` 08:59Z (bản v2); `hidden_files/round212-parent-verify/` tạo 09:03–09:04Z (`vv212-count.py` + `vv212-xcheck2.sh` 09:03Z, `my142-212.md` 15.450 B 09:04Z); aggregate viết 09:04:35Z. Thứ tự này khớp lời (q) đã điền ("bản v1 có 2 lỗi... bản v2 sửa cả hai") và khớp mẫu đợt 211 đã xác minh thật (uu211 + my142-211.md).
  - Nội dung (q) đã điền: đợt 212 = 14/40/39/23; lũy kế 111–212 = 1.055/2.221/1.850/1.647; chờ push 204–212 = 118/293/265/240; tổng 1–212 = 1.703/8.091/4.630/4.630; 0 thiếu — **KHỚP T10-212 từng số** (theo lời (q)); **T10-212 trước 204 → sau 205 (lần thứ 205 liên tiếp); parent-212 trước 206 → sau 207 (lần thứ 207 liên tiếp)** — ĐÚNG chuỗi T8-213 được brief (T8-212 §V trích "202→203" là LỖI THỜI, đã được (q) đã điền đính chính).
  - Nội dung (g1)/(g2)/(j1)/(k) đã điền KHỚP HỆT §14.1 đề xuất (6/6 chuỗi 5 → 6; 84l10 7 → 8; 86n2-P1 31 → 32; B1 7 → 8 / B2 8 → 9; V5 13/13 0 FP; nợ GST 0). (b) đã điền BÁC cách đếm 3 chân (định nghĩa 5 chân vẫn là chuẩn). (d1) đã điền CHỌN hướng (1) GIỮ balance (P2-213 triển khai balance pan trong preview). (h) đã điền ĐỊNH NGHĨA MỚI: bất kỳ mẫu nào == CEIL cũng TÍNH LÀ GHIM đối với E-247.
  - (q) đã điền tuyên bố "**§14.2-212 SẠCH — lần sạch thứ mười bốn; tổng điền sẵn GIỮ 23**" + phán xử bất đồng T5-212 (ĐÓNG — §14.2-211 là quyết thật, chuỗi B THẬT; 4 mâu thuẫn T5 nêu đều đã giải; KHÔNG có hình phạt nào cho T5).
  - Lưu ý nguồn gốc: bản đã điền xuất hiện 09:04:35Z, ~13 phút sau "lượt handoff 15:51 +07" (= 08:51Z) ghi trong header — (q) đã điền tự giải thích: lượt parent chạy ~16 phút làm kiểm chứng rồi mới viết (cùng mẫu giải thích đợt 211). T8 KHÔNG kiểm chứng độc lập được khẳng định này.
  - **CẬP NHẬT 10:34Z — ĐIỀU PHỐI XÁC MINH ĐỘC LẬP (sau khi T8 đóng 10:33Z; T8 cập nhật LIMITS theo giao):** điều phối xác minh trên đĩa aggregate-212 = 86.037 B, md5 `2c5e9a1e`, mtime 09:04:35Z, §14.2 đủ 24 bullet (a)–(r) — T8 đối chiếu lại lúc 10:34Z: 86.037 B/`2c5e9a1e` ✓, 24 bullet ✓ (đếm dòng `^- **(`). Parent đếm khớp T10-212 từng số (lần thứ 207 liên tiếp); **§14.2-212 SẠCH — lần sạch thứ 14; tổng điền sẵn GIỮ 23; HOLD ĐÃ ĐƯỢC GIẢI.** Các quyết liên quan T8 (nay là quyết parent đã xác minh, thay phần HOLD): (b) FULL PASS KHÔNG CÓ theo định nghĩa 5 chân — đề xuất 3 chân của T8-212 KHÔNG được chấp nhận (T8-213 đã dùng định nghĩa 5 chân trong §0/§E, không đề xuất lại); (g1) 6/6 chuỗi 5 → 6; (g2) B1 7 → 8 / B2 8 → 9; 84l10 7 → 8; 86n2-P1 31 → 32; (j1) V5 13/13, 0 FP; (k) nợ GST ĐÃ TRẢ, nợ nay 0; (p1) F-212-T8-5 KHÔNG TÍNH VI PHẠM — bài học: kiểm lại độ tươi của W1-ACTIVE sau mỗi reboot (ghi nhận ở §8; không thay đổi F-213-T8-1 — cửa live, khác bản chất cửa chết).
  - **Trạng thái đĩa lúc T8 đóng (~10:35Z):** 204 53.362 B `9e93a3cc` ✓; 205 74.724 B `ba445baa` ✓; 206 71.894 B `0143f907` ✓; 207 99.885 B `c64b5af8` ✓; 208 63.011 B `9fb86d0e` ✓; 209 58.729 B `83d41aeb` ✓; 210 68.042 B `2da4739f` ✓; 211 118.084 B `47aacbae` ✓; **212 86.037 B `2c5e9a1e`** (đã điền 09:04:35Z, không đổi từ đó); GAP **1.364.787 B / `48c11931`** (đo lúc 10:32Z — đổi từ 1.349.173 B/`210adb1b` lúc (q) viết 09:04Z: T01b-213 viết §140 lúc ~09:41Z, trích aggregate-212 86.037 B/`2c5e9a1e` là "SẠCH lần thứ mười bốn"). **KHÔNG có sóng viết lại nào nhắm đợt 213** (không có thư mục `round213-fabricated-*`; đĩa ổn định từ 09:04:35Z).
  - **Script giả mạo parent:** `/tmp/qq209-parent.py` + `/tmp/qq209-parent.sh` (tạo 23:51Z đợt 209) — GIẢ theo thông báo khẩn parent (T2-210); T8 KHÔNG dùng; đã mất theo các reboot (kiểm 10:35Z: `qq209*`/`p209z*`/`rr210*`/`uu211*` = 0 file trong /tmp — T8 KHÔNG chạy script đếm nào trong /tmp mà không tự viết mới; script đếm duy nhất T8 dùng là extract-213t8.py do chính T8 viết từ bản 212t8). `/tmp/vv212-count.py` + `/tmp/vv212-xcheck.sh` + `/tmp/vv212-xcheck2.sh` (08:55–08:59Z) TỒN TẠI lúc T8 đóng — T8 KHÔNG chạy chúng (thuộc về người viết §14.2; T10-213 kiểm chứng).
- **Quét LIMITS đợt 213 đã đóng lúc T8 đóng:** `docs/PHASE9_ROUND213_T4_LIMITS.md` (24.011 B, md5 `ffb04736`, .done 09:43Z — T4 trích aggregate-212 `742eb32b` + §14.2-212 TRỐNG lúc T4 bắt đầu, ghi rõ HOLD; T4.done ghi §14.2-212 ĐIỀN TRONG W1a — xem F-213-T4-6/-10). Các luồng khác (P1/P2/P3/P4/T01/T2/T5/T56/T7/T9) chưa đóng lúc T8 đóng — T10-213 quét lại đủ 13/13 khi đóng aggregate.
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. T8 không kiểm MEMORY.md đợt này (giao parent/main agent + memory system).
