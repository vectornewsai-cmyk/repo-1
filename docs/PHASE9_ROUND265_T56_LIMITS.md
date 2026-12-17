# T56-265 — POSTBOOT / HARNESS / STALE / WATCHER — ĐỢT 265

- Luồng: T56 — infra / watcher / POSTBOOT / harness / STALE / prune.
- Đợt 265 mở **08:35:51Z 09/12/2026** (15:35:51 +07); hạn cứng **11:35:51Z** (18:35:51 +07). KHÔNG PUSH.
- Neo: parent §14.2-264 thật (aggregate-264 92.504 B / `521533d3`, ĐỢT SẠCH #45, tổng điền sẵn GIỮ 41, (q) parent-264 = 63): r264 = 14/33/33/30; 204–264 = **776/3.227/3.028/2.984**; DECODE 134; STALE 25; Marker 154.
- **Đợt 265 có REBOOT #58 giữa đợt** (#238 → #239, 09:50:45Z): mọi phép đo chia hai boot — POSTBOOT/harness của T56 chạy trên CẢ #238 (trước #58) VÀ #239 (sau #58). Xem §1/§5.

## §1. Verdict — ĐO MỚI 265 (parent quyết FINAL ở §14.2-265)

- **POSTBOOT #237 = PASS FINAL (T56 xác nhận)** — cờ `round264-t56/POSTBOOT_PASS-992b3191` 1.832 B / `8c8c2827` (kiểm trực tiếp trên đĩa 08:40Z, KHỚP brief); #237 chết 07:49:54Z (#57, parent (b)-264 phán REBOOT THẬT), sống 7.210 s → FINAL-eligible.
- **POSTBOOT #238 = PASS FINAL (T56 xác nhận)** — cờ `POSTBOOT_PASS-ac4c77c3` 1.437 B / `3f423ab6` (viết 09:32:18Z, kiểm lại sau #58: size/md5 KHỚP); #238 chết 09:50:45Z (#58), sống **7.251 s** (2h00m51s) → FINAL-eligible.
- **POSTBOOT #239 = PASS, CHƯA FINAL** — cờ `POSTBOOT_PASS-41c46b4e` 1.298 B / `7988b1df` (viết 09:58Z); #239 còn sống lúc nộp (btime 1796809845 = 09:50:45Z) → T2-266/T56-266 phán FINAL khi #239 chết.
- **Replay #238 = XONG NHANH, KHÔNG repair, KHÔNG đình trệ** (dpkg 07:50:46Z → 1.569 dòng 07:54:37Z, 3m51s, md5 `991a8e03`); **Replay #239 = XONG NHANH, KHÔNG repair, KHÔNG đình trệ** (dpkg 09:51:39Z → 1.569 dòng 09:55:01Z, 3m22s, md5 `2db9de0b`). T5-265 phán Replay FINAL (xem §3).
- **Watcher: gen 11 chết theo #58; gen 12 đang chạy trên #239** (pid 8377, spawn 09:56:28Z, 139 dòng log lúc 10:37Z, ổn định 1569/`2db9de0b`).
- **Harness T56 trên #239: 4/5 KHÔNG FAIL — wk 84l10 FAIL (timeout 124)** (ALL DONE 10:33:57Z; ec webkit: 84l10=124 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0). Chi tiết §5.
- **O8 của T56 trên #239: FULL PASS 21/21 ×3** (webkit1=0 webkit2=0 chromium=0, 10:00:27–10:03:21Z). Đây là O8 ĐẦU TIÊN trên #239 (T8 đo O8 2/3 trên #238 — xem §5.6, parent quyết chuỗi).
- **Suites: fail-loud 29/0/0; bootcheck-waiter 16/0/0; o8gate 9/0; waiter-glob 21/0/0** (xem §7).
- **STALE 25 → 26** (ACQ 1.458, REL 1.432, orphans 26 — +1 là ticket t8-round264 07:48:18Z do #57 giết, KHÔNG phải orphan mới trong đợt 265). **Prune 134: queue 76 trước/sau, 0 ứng viên, 0 xóa, overdue >168h GIỮ 35.**
- **Marker đề xuất 154 → 155 (+#238)** — T01-265 survey #238 12/12; #236 KHÔNG cộng (parent (g)-264 đã bác). Parent quyết ở §14.2-265.
- **DECODE tự kiểm T56: 1 F (S1, kit build 08:47:23Z)** — P3-265 đề xuất DECODE 134 → 136 (2 F: T56 qua S1; T10 qua S1). Xem §10.

## §2. POSTBOOT — #237 FINAL / #238 FINAL / #239 PASS (chưa FINAL)

### §2.1 POSTBOOT #237 = PASS FINAL

- Cờ `round264-t56/POSTBOOT_PASS-992b3191`: **1.832 B / md5 `8c8c2827`** — T56-265 kiểm trực tiếp trên đĩa lúc ~08:40Z (không copy số từ quyết đợt trước — bài học đứng T56-263: ghi sai size cờ #235 "1.329 B", đúng 1.328 B). KHỚP brief + parent (g)-264.
- Nội dung cờ (T56-264 viết 07:15Z sau gate CLEAR): sửa tay 06:59:32–07:14:20Z (14m48s); dpkg 2 → 889 md5 `543eab51`; libc-bin .12 (không phải .13); verify PASS 07:14:34Z; poll2 byte-identical verify.
- #237 chết 07:49:54Z (#57) → FINAL-eligible. **T56 xác nhận FINAL.**

### §2.2 POSTBOOT #238 = PASS FINAL

- Cờ `round265-t56/POSTBOOT_PASS-ac4c77c3`: **1.437 B / md5 `3f423ab6`** — viết 09:32:18Z (sau GO DECODE-265 09:23:53Z); kiểm lại sau #58: size/md5 KHỚP.
- poll0: `t56-postboot-poll0-ac4c77c3.log` **816 B / `f27a9f61`**, 08:50:28Z, exit 0 (boot+1h00m34s; replay đã xong trước poll0: dpkg 1569, GST 269, cache 180, lists 37). DECODE đang mở lúc chạy nên file chỉ ghi ra /tmp rồi copy vào kit sau GO (tiền lệ 264).
- poll2: `t56-postboot-poll2-ac4c77c3.log` **816 B / `f27a9f61`**, 09:32:18Z, exit 0 — **byte-identical poll0**.
- selfcheck: `smoke/selfcheck-postboot-265t56-bootac4c77c3.txt` **929 B / `2f47fa58`**, 08:50:33Z (6/6 lib, GST 269, libgst* 79, dpkg 1569, cache 180, lists 37, MemAvailable 1.691 MB, Balloon 3.190.684 kB). MARKER-HOLD lúc chạy, chỉ lưu /tmp rồi copy vào kit sau GO.
- Watcher gen 11 check-only poll0: `t5-postboot-poll0-ac4c77c3.log` 816 B / `f27a9f61` — **byte-identical poll0 của T56** (đối chứng độc lập).
- #238 chết 09:50:45Z (#58), sống **7.251 s** (1796809845 − 1796802594; tính trực tiếp từ btime). **T56 xác nhận FINAL.**
- Đối chiếu T8-265 §9: T8 kiểm độc lập cờ này (1.437 B / `3f423ab6`) — KHỚP.

### §2.3 POSTBOOT #239 = PASS, CHƯA FINAL

- Boot #239: btime **1796809845 = 09:50:45Z**, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c` (kiểm trực tiếp /proc/stat + boot_id + journal lúc 09:51:52Z; /proc/1 start ~09:51:03Z, +18 s — cùng mẫu #238 +18 s).
- poll0: `t56-postboot-poll0-41c46b4e.log` **816 B / `5736831f`**, 09:57:22Z, exit 0 (boot+6m37s; replay đã xong trước poll0). Lần chạy đầu 09:57:12Z LỖI redirect (thư mục /tmp/t56-265-run đã mất theo wipe #58 — T56 tạo lại thư mục rồi chạy lại; rc=0 lần hai — ghi trung thực, không giấu).
- poll2: `t56-postboot-poll2-41c46b4e.log` **816 B / `5736831f`**, 09:57:50Z, exit 0 — **byte-identical poll0**.
- selfcheck: `smoke/selfcheck-postboot-265t56-boot41c46b4e.txt` **929 B / `137a1e42`**, 09:57:43Z (6/6 lib, GST 269, libgst* 79, dpkg 1569, cache 180, lists 37, MemAvailable 1.299 MB, Balloon 5.000.704 kB).
- Watcher gen 12 check-only poll0: `t5-postboot-poll0-41c46b4e.log` 816 B / `5736831f` — **byte-identical poll0 của T56**.
- Cờ `POSTBOOT_PASS-41c46b4e`: **1.298 B / `7988b1df`**, viết 09:58Z. **CHƯA FINAL — #239 còn sống lúc viết; T2-266/T56-266 phán FINAL khi #239 chết.**
- ENOSPC #239: journal 0 dòng "No space left on device" lúc 09:57Z (T2-265/T2-266 phán — T56 chỉ ghi số thô).

## §3. REPLAY — #238 + #239 xong nhanh (T5 phán FINAL)

### §3.1 Replay #238 — xong 3m51s, KHÔNG repair, KHÔNG đình trệ

- dpkg.log: **07:50:46Z (boot+52s) → 1.569 dòng 07:54:37Z (boot+4m43s)**, md5 `991a8e03`; gói cuối libwebkitgtk-6.0-4 2.52.6-0ubuntu0.24.04.2 + xdg-dbus-proxy; libc-bin 2.39-0ubuntu8.13 cuối; cache 180; lists 37; GST 0 → 269 (thư mục THẬT từ apt, không symlink).
- Đối chiếu T5-265: T5 phán Replay #237 = KHÔNG FULL (đề xuất) — khác hẳn #238 (xong nhanh, không repair). Replay #238 do T5-266 phán (theo brief (q)-264: T5-265 phán #235/#236/#237; #238 → T5-266).
- Tương phản #237: đình trệ 1h09m48s (F-264-T56-2), repair tay 14m48s, dpkg chỉ 889/1.569. #238 không có hiện tượng nào trong số đó.

### §3.2 Replay #239 — xong 3m22s, KHÔNG repair, KHÔNG đình trệ

- dpkg.log: **09:51:39Z (boot+54s) → 1.569 dòng 09:55:01Z (boot+4m16s)**, md5 `2db9de0b`; gói cuối libc-bin 2.39-0ubuntu8.13; cache 180; lists 37; GST 0 → 269 (thư mục THẬT, mtime 09:53Z).
- Watcher gen 12 quan sát từ spawn 09:56:28Z (replay đã xong 09:55:01Z, 1m27s trước): poll đầu 09:56:29Z đã ổn định 1569/`2db9de0b` → REPLAY_DONE ngay.
- md5 `2db9de0b` khác `991a8e03` (#238) do timestamps trong log (cùng 1.569 dòng, cùng gói cuối).

## §4. WATCHER — gen 10/11/12 + F-265-T56-1 (lệch đồng hồ) + F-265-T56-2 (gen 10 im lặng)

### §4.1 Các kiếp — trạng thái

| Kiếp | pid | Spawn | Boot | Chết theo | Trạng thái lúc nộp |
|---|---|---|---|---|---|
| gen 6 | 3615 | — | — | #52 | chết |
| gen 7 | 154100 | 02:45:31Z | #234 | #54 | chết |
| gen 8 | 2789 | 03:56:07Z | #235 | #55 | chết |
| gen 9 | 82913 | 05:41:38Z | #236 | #56? | chết — nguyên nhân CHƯA NGÃ NGŨ = F-264-T56-1 |
| gen 10 | 3459 | 05:51:35Z | #237 | #57 | chết (log 116 dòng; poll cuối 07:50:10Z old-clock) |
| gen 11 | 811275 | 08:50:45Z | #238 | #58 | chết (log 58 dòng; REPLAY_DONE 09:24:20Z; poll cuối 09:51:07Z old-clock) |
| gen 12 | 8377 | 09:56:28Z | #239 | — | **ĐANG CHẠY** (log 139 dòng lúc 10:37Z; REPLAY_DONE 09:56:29Z) |

- Gen 11: spawn bằng `setsid nohup` + đường dẫn tuyệt đối (bài học (m)-253); START bị nuốt trong cửa DECODE (như gen 10); 136 poll bị nuốt trong cửa (W1-SKIP-SUMMARY 09:24:20Z); poll đầu sau GO 09:24:20Z đã ổn định → REPLAY_DONE + check-only poll0 exit 0 + OBSERVE-ONLY; các poll sau mỗi 30 s, ổn định 1569/`991a8e03` suốt; KHÔNG có dòng NEWBOOT/END/STOP (chết theo #58).
- Gen 12: header script đã cập nhật trước spawn (ghi gen 11 chết + boot #239); spawn sau khi `bash -n` OK + kiểm ps không còn watcher nào; poll đầu 09:56:29Z REPLAY_DONE ngay (replay đã xong); log 139 dòng lúc 10:37Z, ổn định 1569/`2db9de0b`, apt=[] suốt.
- W1_PATHS 265 đã mở rộng gồm round265-t4/round265-p3 (264 thiếu đường đợt hiện tại — gen 10 lọt poll 05:52:36Z trong DECODE vì marker S1-264 ở round264-p3 không có trong danh sách).

### §4.2 F-265-T56-1 (MỚI) — lệch đồng hồ xuyên-boot ~16–40 s

- Gen 10 poll cuối **07:50:10Z (đồng hồ boot cũ) — ~16 s SAU btime #238 07:49:54Z**, trong khi /proc/1 bắt đầu 07:50:12Z. Đồng hồ boot cũ chạy nhanh ~16 s.
- Gen 11 poll cuối **09:51:07Z (đồng hồ boot cũ) — 22 s sau btime #239 09:50:45Z** (tính thô); hiệu chỉnh theo đo độc lập của T4/T9: **lệch ~40 s** — T4-265: poll #88 ghi 09:51:17Z old-clock vs btime #239 09:50:45Z; T9-265: b2 spike cuối 09:51:24Z old-clock ~1 s trước lúc chết; daemon lan 1 của T9 linger +6 s (mẫu cuối 09:50:51Z old-clock). Mọi lần ghi cuối đều TRƯỚC reboot theo đồng hồ mới — không có tiến trình nào thật sự ghi SAU reboot.
- Tiền lệ: #56 daemon lan 1 linger +33 s (mẫu cuối #236 05:50:17Z old-clock vs btime #237 05:49:44Z).
- **Kết luận: timestamp xuyên-boot không so sánh được ở độ chính xác ~16–40 s; "linger sau btime" chỉ là lệch đồng hồ, không phải tiến trình sống qua reboot.** Điều này cũng củng cố F-264-T56-1 (gen 9 chết — nguyên nhân CHƯA NGÃ NGŨ: turn-end vs #56 — khoảng cách <1 phút, không phân biệt được bằng timestamp).
- Đính chính header script: dòng cũ ghi "lệch đồng hồ #58 ~22 s" (tính thô từ poll gen 11) — con số đúng theo đo độc lập là **~40 s** (T4/T9); T56 ghi nhận cả hai cách tính ở đây.

### §4.3 F-265-T56-2 (MỚI) — gen 10 im lặng trên #237: nhánh REPLAY_DONE đã được CHỨNG MINH đúng, cơ chế im lặng của gen 10 VẪN chưa rõ

- Gen 10: **0 STALL-OBSERVED + 0 REPLAY_DONE cho #237** (grep trực tiếp `round264-t56/replay-watch-264.log`, 116 dòng — xác minh lại 10:38Z). Poll 06:59:03Z: dpkg 2 dòng đóng băng ~4.100 s, apt=[] (đủ điều kiện STALL-OBSERVED); ổn định 889 từ 07:14:48Z, apt=[] suốt (đủ điều kiện REPLAY_DONE: lines 889 > 100, ổn định ≥2 poll, không apt/dpkg, cửa DECODE đã đóng 06:58:58Z).
- **Phép thử gen 11/12 (theo đúng kế hoạch trong F-265-T56-2): REPLAY_DONE kích NGAY ở poll ổn định đầu tiên** — gen 11: 09:24:20Z (poll đầu sau GO); gen 12: 09:56:29Z (poll đầu sau spawn). Cả hai đều chạy check-only poll0 exit 0 + OBSERVE-ONLY. **Nhánh logic REPLAY_DONE (lines > 100 + ổn định ≥2 poll + không apt/dpkg + gate CLEAR) đã được chứng minh ĐÚNG trên 2 boot.**
- Cơ chế im lặng của gen 10 VẪN chưa rõ: ghi chú đương thời trong cờ POSTBOOT #237 (T56-264 viết 07:15Z) nói "STALL-OBSERVED KHÔNG kích vì DECODE mở suốt — chỉ ghi được khi cửa đóng" (cơ chế nuốt log khi cửa mở, F-245-T56-18). Nhưng poll 06:59:03Z (sau GO 06:58:58Z) đã được ghi mà STALL vẫn không kích, và repair tay bắt đầu 06:59:32Z (29 s sau) nên cửa sổ "không apt + đóng băng + lines<100" đóng lại gần như ngay sau khi DECODE đóng. T56 KHÔNG đoán cơ chế — ghi nhận: **F-265-T56-2 GIỮ MỞ ở phần cơ chế gen 10; phần nhánh logic ĐÃ ĐÓNG (chứng minh bằng gen 11/12).**
- Hệ quả thực tế: gen 10 im lặng không làm mất verdict nào — T56-264 đã repair tay + verify PASS + viết cờ #237 đúng hạn; T5-265 phán Replay #237 = KHÔNG FULL từ chính log gen 10 (96 poll, dpkg 2 → 889, đóng băng 889 từ 07:14:48Z).

## §5. HARNESS — 4/5 trên #239 (wk 84l10 FAIL 124) + O8 FULL PASS trên #239

- Driver: `run-webkit-265t56-5pha.sh` (đã re-baseline EXPECT_BOOT/BTIME sang #239 trước khi chạy: `41c46b4e-6863-486c-8105-88e578ea3a4c` / 1796809845; `bash -n` OK cả 4 driver; JSON prefix boot41c46b4e).
- Fixtures rebuild sau wipe #58 (10:00:00–10:00:14Z): hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549` — KHỚP kỳ vọng đợt 125; blend media nguyên vẹn (hidden_files, không phải /tmp).
- Launch 10:05:12Z; driver-start gate HOLD 7 lần (W1-1 của T4 [10:05:10Z, 10:08:42Z] đang mở — driver chờ đúng thiết kế, KHÔNG ghi gì trong cửa); gate PASS 10:08:42Z (kiểm lần 8, chờ 210 s/1.800 s); **ALL DONE 10:33:57Z, DRIVER5-EXIT=0**.
- Phase-gate: **driver 5 pha báo kiểm=24, hold=7, mid-window=0; driver O8 báo kiểm=8, hold=0, mid-window=0** (log `smoke/phase-gate-265t56.log` 35 dòng: 27 dòng kiểm — trong đó 7 MARKER-HOLD — + 6 release + 2 NOW).
- Summary live `smoke/run-webkit-summary.txt` 22.703 B / `742dafc6`; snapshot attempt1 22.504 B / `83e3879f` (live dài hơn 199 B do dòng PHASE-GATE-TONG-KET append ở flush — cùng mẫu T8: 196 B).
- Vite lock: acquire 10:08:46Z, nhả 10:33:57Z (giữ 222 s; ticket t56-round265).

### §5.1 WebKit 84l10 — FAIL (timeout 124, page JS chết)

- JSON `smoke/attempt1/webkit-84l10-boot41c46b4e-l10-webkit-loop-w1-report.json` **2.863 B / `0b3e16c3`, ok=false**; log `run-webkit-84l10.log` 3.867 B.
- Start 10:08:46Z, **exit=124 (timeout 900 s), end 10:23:52Z, live_diags=2**.
- Diễn biến: W1-lần1 PASS 10:09:09Z (restart 0→1, playhead 1.5→1.9, ct=2.14, playing=true, errors=0). **WATCHDOG-137 10:10:26Z**: evaluate im lặng >60 s tại forceOnce:356 — chụp chẩn đoán. **WATCHDOG-137 probe 10:10:56.855Z**: probe-1+1 TIMEOUT 30 s (kênh evaluate kẹt cứng / page JS chết). B1-TRIGGER-199: silence 121 s (10:12:58Z, diag-stall lần 1/2) → silence 362 s (10:16:59Z, diag-stall lần 2/2). **HARNESS/FAIL 10:23:46Z**: "page.evaluate: Target page, context or browser has been closed" — KẾT QUẢ: CÓ FAIL.
- Chẩn đoán stall: 3 thư mục `smoke/stall-freshcontent-webkit-84l10-1796811178`, `stall-freshcontent-webkit-84l10-1796811419`, `stall-webkit-84l10-timeout124-1796811832` (mỗi thư mục 10 file: README, dmesg, free, journalctl-k-tail200, loadavg, meminfo, ps, ps-top-rss, vite-http).
- RAM trong pha: avail rơi 1.198 MB (10:13:12Z) → 612 MB (10:23:13Z); balloon leo 4.885.672 → 5.492.756 kB; load1 0,30–0,50 (page idle, không làm việc — chết chứ không bận).
- **Hệ quả chuỗi: 84l10-clean KHÔNG tăng từ bằng chứng T56** (T56 không phải owner; owner T8 đã PASS trên #238 và đề xuất 1 → 2 — parent quyết). W1-lần1 PASS không cứu được verdict (pha FAIL toàn cục do timeout).

### §5.2 WebKit 85m4 — PASS (P5 0 mẫu)

- JSON `smoke/attempt1/webkit-85m4-boot41c46b4e-m4-webkit-w7-report.json` **141.451 B / `9c887b0a`, ok=true**; log 4.308 B; start 10:24:07Z, exit=0, end 10:26:28Z, live_diags=0.
- P1 PASS extra 0; P2 PASS extra 0 (reset 635 ms); P3 PASS 0 restart; P4 ×3 PASS delta=+1 (1,8 s / 1,2 s / 1,4 s); **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s)**, extraEvents=[] — KẾT QUẢ: KHÔNG FAIL.

### §5.3 Chromium 84l10 — PASS (E4 PASS)

- JSON `smoke/attempt1/chromium-84l10-boot41c46b4e-l10-webkit-loop-w1-report.json` **47.358 B / `02565fa3`, ok=true**; log 2.810 B; start 10:26:44Z, exit=0, end 10:27:44Z, live_diags=0.
- W1 3/3 PASS — lần1 0→1 (đồng bộ sau 0,5 s; playhead 1.1→2.2, ct=2.181); lần2 2→3 (playhead 1.567→2.733); lần3 4→6 (**delta=+2 — bắn lặp do ghi đè ended còn bật, artifact test** — T8-265 §5.3 ghi cùng hiện tượng ở lần2; verdict vẫn PASS). W2 PASS (playhead cuối 29,9, restart tự nhiên Δ=0). **E4 PASS** (restart 7→7, ct cuối 3,984).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu)

- JSON `smoke/attempt1/chromium-85m4-boot41c46b4e-m4-webkit-w7-report.json` **188.631 B / `dd1827f1`, ok=true**; log 4.350 B; start 10:27:59Z, exit=0, end 10:30:00Z, live_diags=0.
- P1 PASS extra 0; P2 PASS extra 0 (reset 510 ms); P3 PASS 0 restart; P4 ×3 PASS (lần1 +1, lần2 +2, lần3 +1 — lần2 delta=+2 cùng artifact bắn lặp); **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s)** — KẾT QUẢ: KHÔNG FAIL.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT)

- JSON `smoke/attempt1/chromium-86n2-hb128-boot41c46b4e-n2-webkit-w7-report.json` **222.010 B / `1cae0bfc`, ok=true**; log 6.741 B; start 10:30:15Z, exit=0, end 10:33:57Z, live_diags=0.
- P1–P3 extra 0; P4 ×3 PASS (lần1 +1, lần2 +2, lần3 +2); P5 PASS 0 mẫu; **P6 KHÔNG-KẸT: baseRestart=8, endRestart=8, extraCount=0, extraEvents=[], chờ 90 s** — KẾT QUẢ: KHÔNG FAIL.
- **Đây là bằng chứng cr 86n2 PASS của T56 (không phải owner)** — chuỗi 86n2-clean tính theo OWNER (T8): T8 đã PASS trên #238 và đề xuất 9 → 10 (parent quyết). T56 KHÔNG tự cộng chuỗi từ pass của mình (bài học (m)-264).

### §5.6 O8 của T56 trên #239 — FULL PASS 21/21 ×3 (đo bằng o8-driver, TRƯỚC harness 5 pha)

- Driver `o8-driver-265t56.sh` (đã re-baseline #239): start 10:00:27Z, **O8 DONE 10:03:21Z, webkit1=0 webkit2=0 chromium=0, O8-EXIT=0**. Log `o8-265t56.log` 20.953 B / `9df61ee8`; lock log 299 B; phase-gate O8: kiểm=8, hold=0, mid-window=0.
- Gate: O8-GATE-PASS poll 1 (flag `POSTBOOT_PASS-41c46b4e`, gst_so=269, inspect=1624, dpkg=1569); bundle BxpVwgFl (preview.tsx `393fb48a…`, o8w `4994b4fc…`); lock acquire 10:00:27Z, nhả 10:03:21Z.
- WebKit attempt1: exit 0, 10:00:27–10:01:29Z, **21/21 pass**; JSON `o8-webkit/o8w-clicktest-report-attempt1.json` 10.281 B / `911ca917` (bản timestamp `o8w-clicktest-report-2026-12-09T10-00-28-41c46b4e-pid10884.json` cùng md5).
- WebKit attempt2: exit 0, 10:01:29–10:02:26Z, **21/21 pass**; JSON 10.282 B / `53979246`.
- Chromium control: exit 0, 10:02:26–10:03:20Z, **21/21 pass**; JSON `o8-chromium/o8-clicktest-report-chromium.json` 12.408 B / `a6809b15`.
- **Đối chiếu T8-265 §6: T8 đo O8 trên #238 = 2/3 (webkit att1 FAIL E0 — WebSocket HMR refused ×3, artifact teardown; att2 + chromium 21/21) → đề xuất GIỮ 13. T56 đo O8 trên #239 = 3/3 FULL PASS.** Hai phép đo trên hai boot khác nhau, cùng bundle BxpVwgFl. Chuỗi O8 tính theo ĐỢT (không theo boot) — parent quyết ở §14.2-265: nếu đếm đợt 265 là FULL PASS (dựa trên phép đo #239 của T56) thì chuỗi 13 → 14; nếu fail-closed theo phép đo #238 của T8 (owner O8) thì GIỮ 13. T56 trình bày cả hai, KHÔNG tự chọn hướng có lợi (cùng cách T8 ghi §6.2).

### §5.7 Đối chiếu T8-265 (harness trên #238 — owner 84l10/86n2)

- T8 harness 5 pha trên #238: ALL DONE 09:38:14Z, **5/5 KHÔNG FAIL** (ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0). JSONs: wk-84l10 46.881 B / `81e1c964` (E4 PASS); wk-85m4 80.958 B / `c82506ad` (P5 5 mẫu); cr-84l10 42.593 B / `4d950e88` (E4 PASS); cr-85m4 170.682 B / `ed322233` (P5 0 mẫu); cr-86n2 204.059 B / `a6bef4cc` (P6 KHÔNG-KẸT, base=end=8, 0 restart, 90 s).
- **Khác biệt duy nhất giữa hai harness: wk 84l10 — T8 PASS trên #238, T56 FAIL (timeout 124) trên #239.** Cùng bundle, cùng fixtures (md5 KHỚP), khác boot. Không phải lỗi fixtures hay bundle.
- T8 O8 trên #238: 2/3 (xem §5.6). T8 đề xuất: 84l10-clean 1 → 2; 86n2-clean 9 → 10; stall 85m4 sạch đợt thứ 11; O8 GIỮ 13. T56 đồng ý các đề xuất này là của owner (xem §6).

## §6. CHUỖI ĐỀ XUẤT (parent quyết FINAL ở §14.2-265)

- (a) **86n2-clean: 9 → 10 (ĐỀ XUẤT của T8, T56 đồng ý)** — bằng chứng owner: cr 86n2 PASS trên #238 (T8). Pass cr 86n2 của T56 trên #239 là đối chứng, KHÔNG phải bằng chứng chính (chuỗi theo owner — bài học (m)-264).
- (b) **84l10-clean: 1 → 2 (ĐỀ XUẤT của T8, T56 đồng ý)** — bằng chứng owner: wk 84l10 E4 PASS trên #238 (T8). wk 84l10 của T56 FAIL trên #239 (timeout 124) không hủy đề xuất của T8 (khác boot; parent quyết cách tính chuỗi khi hai boot cho hai verdict).
- (c) **Stall 85m4: sạch đợt thứ 11 (ĐỀ XUẤT của T8, T56 đồng ý)** — wk 85m4 P5: T8 5 mẫu / T56 0 mẫu; cr 85m4 P5: T8 0 mẫu / T56 0 mẫu. Cả hai harness đều KHÔNG FAIL ở 85m4.
- (d) **O8: xem §5.6 — hai phép đo, hai boot** (T8 2/3 trên #238 → đề xuất GIỮ 13; T56 3/3 FULL PASS trên #239). Parent quyết.
- (e) **Marker: 154 → 155 (+#238)** — T01-265 survey #238 12/12 đầy đủ (08:40–08:42Z; btime/boot_id/kernel//proc/1/journal/wtmp/daemon đều khớp kiểm độc lập của T56); #236 KHÔNG cộng (parent (g)-264 đã bác: T01-264 chỉ liệt kê 11 dòng kiểm tra). #239 chưa survey 12/12 (T01-266 làm).
- (f) **STALE: 25 → 26** (xem §8 — +1 là ticket t8-round264 do #57, không phải orphan mới trong đợt).
- (g) **DECODE: 134 → 136 (đề xuất của P3-265, T56 đồng ý)** — 2 F: T56 qua S1; T10 qua S1 (xem §10).
- (h) **(m) #237 = 1 FINAL** (T2-265 đề xuất; T56 xác nhận POSTBOOT #237 FINAL ở §2.1); **(m) #238 RAW = 1** (T1-265: triple 14447/48/49 @07:50:43Z, legs 49,134/49,199/49,234 ms; #238 đã chết → FINAL-eligible; T2-266 phán FINAL). **ENOSPC #237 = UNDETERMINED FINAL** (T2-265 đề xuất).
- (i) **Replay: #235 FULL + #236 FULL (T5-265 đề xuất FINAL, chuỗi 7 → 8 → 9); #237 KHÔNG FULL (T5-265 đề xuất, verdict KHÔNG FULL thứ hai)** — T56 đồng ý dữ kiện (xem §3 + F-265-T56-2).
- (j) **Pin #236 = KHÔNG GHIM (T5-265 đề xuất FINAL); Pin #237 = hồ sơ đầy đủ, KHÔNG PHÁN (T5-266 phán); E-247 GIỮ 11.**

## §7. SUITES — fail-loud 29/0/0; bootcheck-waiter 16/0/0; o8gate 9/0; waiter-glob 21/0/0

- **fail-loud: PASS=29 FAIL=0 SKIP=0, rc=0** — log `smoke/test-fail-loud-265t56.out` 2.321 B / `e924d22f` (chạy lại 09:40:36Z, gate CLEAR 09:40:36Z). Lần chạy đầu 09:33:45Z: **28/1/0 — 1 FAIL là DƯƠNG TÍNH GIẢ**: "T2 Xvfb :199 vẫn chạy sau khi driver dừng" — Xvfb :199 lúc đó (pid 826916, start 09:23:59Z) là của driver run 2 của T8 (đang chạy harness), KHÔNG phải của driver T56 (driver T56 fail-loud ở precheck, chưa khởi động Xvfb). Sau khi T8 xong (Xvfb :199 bị kill), chạy lại cho 29/0/0 sạch. Bài học: **không chạy suite fail-loud trong lúc luồng khác đang giữ Xvfb :199** (T8-265 §14 mục 3 ghi cùng race kit-copy — T56-266/T8-266 áp dụng).
- **bootcheck-waiter: 16 PASS / 0 FAIL / 0 SKIP, rc=0** — log `smoke/test-bootcheck-waiter-265t56.log` 2.972 B.
- **o8gate: PASS=9 FAIL=0, rc=0** — log `smoke/test-o8gate-glob-265t56.log` 7.066 B (G1..G8, G3/G4 thay bằng G3'/G4' iso khi POSTBOOT thật tồn tại).
- **waiter-glob: PASS=21 FAIL=0 SKIP=0, rc=0** — log `smoke/test-waiter-glob-265t56.log` 1.351 B (boot test=ac4c77c3; chậm do các case deadline sleep 45–60 s).
- Tất cả suite chạy với gate CLEAR; không suite nào chạm WebKit/Xvfb thật ngoài T2 của fail-loud (chạy driver thật tới precheck rồi dừng — đúng thiết kế).

## §8. STALE / PRUNE — 25 → 26 / Prune 134: 0 ứng viên

- **STALE re-check `--stale-only` 10:34:59Z (sau harness): ACQ 1.458, REL 1.432, ACQ-REL 26, orphans 26, unmatched REL 0, possible running holds (<1h) 0.**
- **+1 orphan so với 264 (25 → 26): ticket `t8-round264` 07:48:18Z port 5490** (pid 75861 — cr 86n2 của T8-264 bị #57 giết giữa lúc giữ lock). Ticket này được tạo 07:48:18Z — SAU lần re-check của T56-264 (07:31:45Z) nên không có trong số 25 của 264; nó là di sản của #57, KHÔNG phải orphan mới do hoạt động đợt 265 (mọi ACQ/REL của T56 + T8 trong đợt 265 đều khớp cặp).
- ACQ/REL tăng +19/+18 so với 264: T56 O8 (1/1) + T56 5pha (5/5) + T8 run2 5pha (5/5) + T8 O8 (1/1) = 12/12; còn lại +7/+6 là lock của các luồng khác (T4/P3/T2/vite preview).
- Bằng chứng: `stale265-check.txt` 1.492 B (10:35:47Z).
- **Prune 134** (chạy 10:35:47Z, gate CLEAR): bounds OK (open-168h 2026-12-02T08:35:51Z, close-168h 2026-12-02T11:35:51Z); **queue 76 trước/sau** (264 là 73 — +3 entry mới); **candidates python [] = candidates find [] (đồng ý); deleted []; overdue >168h GIỮ 35**. Bằng chứng: `prune-candidates.txt` 141 B, `prune-deleted.txt` 18 B, `prune-time.txt` 34 B.
- DR VẪN TẮT (ghi nhận, không tự bật — theo lệ đứng).

## §9. MARKER — 154 → 155 (+#238)

- Neo parent (g)-264: Marker GIỮ 154 (parent SỬA đề xuất 154 → 155 của T10: T01-264 chỉ liệt kê 11 dòng kiểm tra, không ghi rõ "#236 12/12").
- T01-265 survey **#238 12/12 đầy đủ** (08:40–08:42Z; btime/boot_id/kernel//proc/1/journal/wtmp/daemon đều khớp kiểm độc lập của T56 lúc 08:40:23Z) → **đề xuất 154 → 155 (+#238)**. #236 KHÔNG cộng (đã bị bác ở (g)-264). #239 chưa survey 12/12 (T01-266 làm). Parent quyết ở §14.2-265.

## §10. DECODE TỰ KIỂM — T56: 1 F (S1, kit build)

- Cửa DECODE-265 theo P3-265 §13.2: **S1 [08:46:28Z, 08:49:34Z], G1 [08:49:34Z, 08:49:37Z] 3 s, D1 [08:49:37Z, 09:23:53Z] (duy nhất, 5/5 OK att1, GO 09:23:53Z)**.
- **S1: T56 CÓ 1 F — kit build 08:47:23Z** (24+ file kit, birth trong S1; check-fresh-265t56.py mtime 08:47Z). S1 mở 08:46:28Z — T56 xây kit 08:47:23Z, tức 55 s SAU khi S1 mở (T56 không biết S1 đã mở: marker DECODE-MEASURING chỉ xuất hiện 08:49:37Z — cùng mẫu 264: kit build rơi vào S1-264). T56 nhận F này.
- **G1: T56 0 F** (không ghi gì 08:49:34–08:49:37Z; 4 file trong G1 toàn P3).
- **D1: T56 0 F mới** — 4 file T56 trong D1 (gồm `replay-watch-265-spawn.log`, birth+mtime 08:50:45Z — spawn gen 11) cùng nhóm T56 đã tính ở S1 → không thêm F (quy ước đếm nhóm 1 lần/đợt, tiền lệ 262/263/264). Mọi lần ghi khác của T56 trong D1 đều vào /tmp (poll0/selfcheck) hoặc bị nuốt (watcher poll) — không ghi kit/repo-1.
- **Sau GO (09:23:53Z): mọi lần ghi của T56 đều ngoài cửa** — poll0/poll2/selfcheck copy 09:32Z; suites 09:33–09:49Z; flag #238 09:32:18Z; flag #239 09:58Z; O8 10:00–10:03Z; harness 10:05–10:33Z (chờ W1-1 của T4 xong mới chạy — xem §11); STALE/prune 10:34–10:35Z; LIMITS này ~10:40Z.
- **P3-265 đề xuất DECODE 134 → 136 (2 F: T56 qua S1; T10 qua S1)** — T56 đồng ý. Caveat P3 (T9 daemon log + T4 poll-t4.log thoát quét mtime): theo bài học đứng (7)-264, không đổi trạng thái F của nhóm trừ khi trạng thái thật sự đổi — T56 ghi nhận, không phán lại.

## §11. QUAN SÁT KHÁC

- **Reboot #58 (#238→#239, 09:50:45Z)** — phát hiện 09:51:52Z khi kiểm boot (btime đổi 1796802594 → 1796809845). #238 sống 7.251 s. /tmp WIPE lần 6 (mất: thư mục /tmp/t56-265-run + fixtures + nháp; kit/docs an toàn — ổ đĩa ổn định, không phải tmpfs). T56 đã viết LIMITS lần đầu? KHÔNG — T56 chưa viết LIMITS nào trước #58 (chỉ có flag #238 + poll0/selfcheck trong /tmp — đã copy vào kit sau GO nên không mất). Parent kiểm trực tiếp #58 lúc 10:01:40Z (theo T4-265 §12). T01-265 survey 12/12 cho #238 (parent phán THẬT/KHÔNG ở §14.2-265).
- **Runtime restart (agent runtime, không phải VM)**: sleep chờ T8 o8-driver (session proc_b574e2b614c3, bắt đầu ~09:41Z) bị gián đoạn không có kết quả xác nhận sau restart runtime (~09:51Z); T56 kiểm lại trạng thái trực tiếp trên đĩa thay vì tin kết quả cũ (phát hiện #58 nhờ lần kiểm này — xem §11 mục trên). Không mất dữ liệu (kit/docs trên đĩa nguyên vẹn).
- **T8 o8-driver fail-loud 09:45:14Z**: sau khi O8 DONE 09:44:00Z, một driver T8 nữa khởi động 09:45:14Z và fail-loud 09:45:17Z (check-fresh "không tồn tại"), ghi đè summary attempt1 của T8 (23.837 B ALL DONE → 192 B FAIL-LOUD). T8-265 §5.0/§13 ghi nhận: summary ALL DONE đã mất khỏi file live (nhưng nội dung đã được T56 đọc lúc 09:39:47Z + T8 trích trong LIMITS). T56 ghi nhận như quan sát chéo, không phán (T8 tự xử lý trong LIMITS của mình; .done của T8 được tạo LẠI sau lần sửa cuối).
- **Kit-copy race (T8-265 §14 mục 3)**: T8 cho rằng driver T56 fail-loud 09:33Z là do kit chưa copy xong. Kiểm trực tiếp: `check-fresh-265t56.py` 15.559 B, mtime 08:47Z — đã có TRƯỚC lần chạy fail-loud 09:33:45Z. File FAIL-LOUD trong `smoke/attempt1/run-webkit-summary.txt` (194 B, mtime 09:40:40Z) là DI VẬT của test fail-loud T2 (chạy driver thật trong sandbox với T8 trỏ vào kit; test chỉ khôi phục live summary, không khôi phục attempt1 snapshot — cùng cơ chế F-262-T56-11). Harness 5 pha sau đó đã ghi đè bằng kết quả thật (22.504 B). T56 ghi rõ để T10 không nhầm file FAIL-LOUD 09:40Z là driver thật fail.
- **W1-1 của T4 [10:05:10Z, 10:08:42Z]**: driver 5 pha của T56 chờ 7 lần MARKER-HOLD (10:05:12–10:08:12Z) rồi gate PASS đúng lúc cửa đóng (10:08:42Z) — KHÔNG ghi gì trong cửa W1 (mid-window=0). T4-265 đề xuất F-265-T9-2 (T9 b2-spikes.log append 5 spike trong cửa); chuỗi 0-vi-phạm GIỮ 0.
- **MEMORY.md / AGENTS.md bị sửa ngoài trong lúc chạy** (ghi nhận, T56 KHÔNG sửa): tiến trình bảo trì bộ nhớ nền rút gọn mục đợt 253–263 + thêm mục "Làm lại giao diện VCut (09/12)"; parent khôi phục 243/244 dạng ngắn (MEMORY.md = 19.950 B / `d2b96d0d`); AGENTS.md có bài học parent đợt 264 + "MEMORY.md BỊ SỬA NGOÀI LẦN 6" (theo T8-265 §14 mục 5 + AGENTS.md trên đĩa).
- **T9-265 §9**: T9 tự báo F-265-T9-1 (ghi LIMITS trong S1-265) — T56 ghi nhận, không phán.
- **Đính chính (q)-264 (T5-265 phát hiện)**: câu "dpkg đã 1.569 từ #235, log sống qua #55" là SAI — replay #236 chạy mới hoàn toàn trên #236 (2m12s, md5 `3e244c05` ≠ `f1997cad`). T56 ghi nhận (không phải số liệu của T56).

## §12. BẰNG CHỨNG (evidence index)

- POSTBOOT flags: `POSTBOOT_PASS-992b3191` 1.832 B / `8c8c2827` (round264-t56); `POSTBOOT_PASS-ac4c77c3` 1.437 B / `3f423ab6`; `POSTBOOT_PASS-41c46b4e` 1.298 B / `7988b1df` (round265-t56).
- poll0/poll2 #238: `t56-postboot-poll0-ac4c77c3.log` / `t56-postboot-poll2-ac4c77c3.log` 816 B / `f27a9f61`; selfcheck #238 929 B / `2f47fa58`; watcher check-only `t5-postboot-poll0-ac4c77c3.log` 816 B / `f27a9f61`.
- poll0/poll2 #239: `t56-postboot-poll0-41c46b4e.log` / `t56-postboot-poll2-41c46b4e.log` 816 B / `5736831f`; selfcheck #239 929 B / `137a1e42`; watcher check-only `t5-postboot-poll0-41c46b4e.log` 816 B / `5736831f`.
- Watcher logs: `replay-watch-265.log` (gen 11: 58 dòng; gen 12: 139 dòng lúc 10:37Z, đang chạy); `round264-t56/replay-watch-264.log` 116 dòng (gen 9/10 — grep lại 10:38Z: STALL-OBSERVED 0, REPLAY_DONE 1 — chỉ của gen 9 trên #236).
- Harness: `smoke/attempt1/run-webkit-summary.txt` 22.504 B / `83e3879f`; live `smoke/run-webkit-summary.txt` 22.703 B / `742dafc6`; phase-gate 35 dòng; JSONs: wk-84l10 2.863 B / `0b3e16c3` (ok=false); wk-85m4 141.451 B / `9c887b0a`; cr-84l10 47.358 B / `02565fa3`; cr-85m4 188.631 B / `dd1827f1`; cr-86n2 222.010 B / `1cae0bfc`.
- O8 #239: `o8-265t56.log` 20.953 B / `9df61ee8`; att1 10.281 B / `911ca917`; att2 10.282 B / `53979246`; chromium 12.408 B / `a6809b15`; `o8-lock.log` 299 B.
- Suites: fail-loud 2.321 B / `e924d22f`; bootcheck-waiter 2.972 B / `c355ae08`; o8gate 7.066 B / `9d88345a`; waiter-glob 1.351 B / `be30e5ae`.
- STALE/prune: `stale265-check.txt` 1.492 B; `prune-candidates.txt` 141 B; `prune-deleted.txt` 18 B; `prune-time.txt` 34 B.
- Đối chiếu: T01-265 (12.493 B / `0b83c2ea`); T1-265 (21.544 B / `6e7aa0bc`); T2-265 (18.663 B / `16579445`); T7-265 v2 (36.466 B / `9e7bde26`); T8-265; T9-265; T5-265; P3-265 (53.767 B / `ad779617`); T4-265 (36.285 B); P1/P2/P4 (đã nộp — T56 chưa đọc chi tiết, không trích số).
- 0 TBD trong file này.

## §13. NỘP CỜ

- (1) `docs/PHASE9_ROUND265_T56_LIMITS.md` (file này).
- (2) `docs/PHASE9_ROUND265_T56_LIMITS.md.done` — 0 byte, tạo SAU mtime cuối của LIMITS.
- (3) `~/workspace/repo-1-push/paths-loop/phase9-round265-t56.txt` — NUL-delimited, trailing NUL, chỉ file text (2 entry: LIMITS + .done, đường dẫn TƯƠNG ĐỐI).
- KHÔNG push GitHub. KHÔNG sửa code sản phẩm. KHÔNG viết §14.2. KHÔNG sửa MEMORY.md. KHÔNG đụng `hidden_files/round264-parent-close-REAL-PARENT/`.
