# T01-250 — KHẢO SÁT BOOT #210 (12/12) + BẰNG CHỨNG ĐÓNG BĂNG #209 (5/12 — KHÔNG ĐỦ) + GAP §177

**Đợt 250** (đợt thứ 58 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 18:35:51 +07 07/12/2026 (11:35:51Z).
**HẠN CỜ ~13:35Z 07/12/2026; HẠN CỨNG 14:35:51Z 07/12/2026 (21:35:51 +07).** Nộp cờ ~12:27Z — §177 ĐÃ append (xem §6): §14.2-249 bản parent CÓ trên đĩa lúc làm việc (aggregate-249 124.899 B / `42713c97`, 365 dòng, §14.2 header dòng 347, 17 bullet (a)–(q), ĐỢT SẠCH #32, (q) parent-249 = 33).
Nền lúc mở lượt: agg-248 `a1ce72bd` (109.300 B, 381 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #31**, (q) parent-248 = 31); agg-249 `42713c97` (124.899 B, 365 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #32**, tổng điền sẵn GIỮ 39, (q) parent-249 = 33); GAP `9fa56c74` (1.912.569 B, 3.244 dòng, tới §176) — tất cả đã xác minh trực tiếp trước khi làm việc (xem §8).

## §1. Bằng chứng đóng băng cho #209 — 5/12 ĐIỂM (TRONG ĐÓ 2 ĐIỂM YẾU/CÓ CAVEAT); ĐẾM CHẶT 3/12 — KHÔNG ĐỦ 12/12, KHÔNG CỘNG MARKER

Boot #209: btime **1796637451 = 2026-12-07 09:57:31Z**, boot_id **`57e4b5f6-f22d-460b-bbed-e8e319ff3079`** — chết **11:31:24Z** (btime boot kế tiếp #210, T01-250 kiểm trực tiếp nhiều lần trong lượt này), sống **5.633 s** (1h33m53s; 1796643084 − 1796637451 — phép trừ trên hai btime đã xác minh). Reboot #208→#209 lúc 09:57:31Z, **lần thứ 28**, GIỮA ĐỢT 249; reboot #209→#210 lúc 11:31:24Z, **lần thứ 29**, 4m27s TRƯỚC khi đợt 250 mở.

#209 chết trước khi T01-250 bắt đầu; journal volatile, wtmp, dpkg.log, history.log đều reset theo reboot — nay là log của #210. T01-250 KHÔNG thể đo trực tiếp 7/12 điểm cho #209, và KHÔNG bịa dữ kiện để đủ 12/12. Bảng từng điểm dưới đây phân biệt rõ: điểm nào có bằng chứng đóng băng từ phép đo TRỰC TIẾP lúc #209 còn sống (của parent/các luồng đợt 249), điểm nào không còn bản ghi nào. Tiêu chí đếm theo đúng chuẩn T01-248 §1 cho #206 (5/12: điểm 1, 2, 3, 5, 7 — đều là đo trực tiếp lúc boot còn sống).

| # | Nguồn | Bằng chứng cho #209 | Kết luận |
|---|---|---|---|
| 1 | `/proc/stat` btime | Parent kiểm TRỰC TIẾP /proc/stat lúc đóng đợt 249 ((g)-249); T4-249 kiểm trực tiếp 09:59:53Z; T5-249 kiểm trực tiếp ~09:59Z; T9-249 kiểm 09:58:47Z + relaunch 09:59:20Z; T8-249 đồng thuận; T9-249 FREEZE.txt 10:35:18Z ghi `btime=1796637451` | ✓ ĐÓNG BĂNG (6 nguồn độc lập) |
| 2 | `/proc/sys/kernel/random/boot_id` | Parent kiểm TRỰC TIẾP lúc đóng đợt 249 ((g)-249); T4/T5/T9/T8-249 ghi đủ `57e4b5f6-f22d-460b-bbed-e8e319ff3079`; T4 poll-t4.log 39 poll #98–#136 ghi `boot=57e4b5f6` (10:01:01–10:29:45Z); T9 ram-sampler-FROZEN.log 36 dòng ghi `boot=57e4b5f6-…` | ✓ ĐÓNG BĂNG (nhiều nguồn độc lập) |
| 3 | `uptime -s` | KHÔNG có bản ghi nào (không luồng nào ghi `uptime -s` cho #209) | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 4 | `who -b` | KHÔNG có bản ghi nào | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 5 | `journalctl --list-boots` | KHÔNG có bản ghi nào (không luồng nào ghi --list-boots cho #209) | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 6 | `/proc/uptime` | T8-249 §5.1: "uptime 2 phút lúc 09:59:33Z" — 1 quan sát prose, độ chính xác phút (122 s @ 09:59:33Z → tính ngược ~09:57:31Z = btime); KHÔNG phải lần đọc /proc/uptime thô kèm epoch | ✓ YẾU (1 quan sát prose — tính, nhưng ghi rõ caveat) |
| 7 | `stat /proc/1` | KHÔNG có bản ghi nào | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 8 | `/proc/1/stat` starttime | KHÔNG có bản ghi nào | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 9 | `systemd-analyze` | KHÔNG có bản ghi nào | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 10 | `last reboot` | T5-249 §7 ghi dòng `system boot 7.0.0-44-generic Mon Dec 7 09:57 still running` — đúng định dạng output của `last reboot`; T5 ghi dưới nhãn "wtmp" nên nguồn lệnh mơ hồ (có thể là `last` đọc wtmp) — chuỗi ghi lại khớp định dạng điểm 10 | ✓ (nhãn nguồn mơ hồ — tính, nhưng ghi rõ caveat) |
| 11 | `/var/log/wtmp` | KHÔNG có bản ghi nào (không có dòng "wtmp begins" nào cho #209) | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 12 | journal entry sớm nhất | T5-249 §7 + T8-249: "journal first entry 09:57:55Z" (= btime+24 s) | ✓ ĐÓNG BĂNG (T5 + T8 đồng thuận) |

**Kết luận §1: #209 có 5/12 điểm có bằng chứng (1, 2, 6-yếu, 10-nhãn-mơ-hồ, 12); đếm CHẶT chỉ tính điểm đo trực tiếp không caveat thì 3/12 (1, 2, 12). Cả hai cách đếm đều KHÔNG đủ 12/12 — cùng vị trí với #206 ở đợt 248 (5/12, parent KHÔNG tính vào marker ở (g)-248) và #202 ở đợt 247. T01-250 ghi rõ "không đủ dữ kiện", KHÔNG đoán, KHÔNG cộng marker cho #209 (xem §5).** Hai dữ kiện suy ra thêm (không thuộc 12 điểm): chết 11:31:24Z (btime #210 T01-250 kiểm trực tiếp) và sống 5.633 s (phép trừ hai btime đã xác minh).

**Bằng chứng đóng băng BỔ SUNG cho #209 (KHÔNG thuộc survey 12/12 của T01, nhưng đầy đủ cho T5/T9/T2-250):**
- Watcher-249: **0 poll nào mang boot 57e4b5f6** — watcher chết cùng reboot #208→#209 09:57:31Z (poll cuối wall 09:57:50Z boot 2f550321; xem §4). #209 sống cả đời KHÔNG có watcher.
- T56-249: **0 lần nhắc 57e4b5f6 trong LIMITS** — T56-249 KHÔNG BAO GIỜ chạy poll POSTBOOT nào trên #209; POSTBOOT #209 → T56-250 (xem §10 — boot đã chết, không còn khả năng poll mới).
- T4 poller instance i3: **39 poll #98–#136 trên #209** (10:01:01–10:29:45Z, boot=57e4b5f6, btime 09:57:31Z, dpkg 2 → 2, gate0 khong-dat 39/39; poll #136 RAM 333 MB — cell cạn dần về cuối).
- T9-249 sampler kiếp 2 (pid 3157–3160, relaunch 09:59:20Z): **36 mẫu trên #209** (ram-sampler-FROZEN.log 36 dòng boot=57e4b5f6; FREEZE.txt 10:35:18Z ghi btime+boot_id); pin #209 n=36/36, min avail 359.744/359.024 kB, ceil 4/4, bal max 6.443.824 kB (CEIL đúng); **CEIL run n=4 liên tiếp cả hai sampler 10:27:20–10:30:22Z** — ứng viên lần ghìm #11 (load1 1,04–1,10; 0 B2 spike trong cửa sổ run; T9-250 phán — xem (g)-249).
- dpkg.log #209: **2 dòng md5 `c0489cf4`** (entry 09:58:36/37Z "startup packages configure" — T5-249 §7); **B2 #59: #209 đóng 58 spike** (tổng frozen 483); ENOSPC mid-249 = 5 @10:05:01Z trên journal #209.
- #209 chết TRẦN hay không: CHƯA CÓ verdict POSTBOOT (không poll nào chạy) — T56-250 phán từ bằng chứng đóng băng (dpkg 2 dòng, cache/lists chưa từng được đo trên #209 — không suy diễn).

## §2. Survey boot #210 — 12/12 nguồn KHỚP (boot của đợt 250, đo trực tiếp)

Boot hiện tại là **#210**: btime **1796643084 = 2026-12-07 11:31:24Z**, boot_id **`04048042-18bf-4493-9ce7-7dbc4b526508`** — khớp brief parent về btime, và SỐ BOOT #210 được xác minh độc lập từ chuỗi survey: boot trước là #209 (btime 1796637451, boot_id `57e4b5f6-…`, §1), nên boot hiện tại là boot KẾ TIẾP sau #209, tức #210 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #209→#210 lúc 11:31:24Z, không lên kế hoạch, lần thứ 29 (xem §4); xảy ra 4m27s TRƯỚC khi đợt 250 mở (11:35:51Z). Đợt 250 mở trên #210 đã sống 267 s lúc mở — KHÔNG có reboot mới trong đợt 250 tính đến lúc nộp cờ (xem §4).

| # | Nguồn | Giá trị quan sát (lúc đo 11:38:45–11:42:59Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796643084` (đọc 11:38:45Z, 11:42:48Z trong selfcheck, 11:43:37Z lúc spawn watcher — không đổi) | ✓ = 11:31:24Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `04048042-18bf-4493-9ce7-7dbc4b526508` | ✓ |
| 3 | `uptime -s` | `2026-12-07 11:31:24` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 7 11:31` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 11:31:40 UTC | ✓ |
| 6 | `/proc/uptime` | 465,81 s lúc epoch 1796643550 → tính ngược 1796643084,19; đọc lại 467,81 s lúc epoch 1796643552 → 1796643084,19; đọc lần 3: 469,82 s lúc epoch 1796643554 → 1796643084,18; đọc lần 4: 648,39 s lúc epoch 1796643732 → 1796643083,61; đọc lần 5 (selfcheck 11:42:48Z): 683,99 s lúc epoch 1796643768 → 1796643084,01; đọc lần 6: 684,30 s lúc epoch 1796643768 → 1796643083,70 | ✓ (6 lần đọc đều tính ngược đúng btime trong 0,4 s — tốt như #207/#208) |
| 7 | `stat /proc/1` | `2026-12-07 11:31:40.527789142 +0000` | ✓ (+16,53 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1618 ticks = 16,18 s sau boot → 11:31:40,18Z | ✓ khớp nguồn 7 (lệch 0,35 s — xem §9) |
| 9 | `systemd-analyze` | userspace 1,788 s; default.target sau 108 ms | ✓ (nhất quán với PID1 11:31:40Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Mon Dec 7 11:31 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Mon Dec 7 11:31:40 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-07T11:31:40+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG KIỂM trong lượt này** (bị chặn quyền `Operation not permitted` ở mọi boot trước — T01-248 §2; không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu).

**Kết luận §2: boot #210 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 11:38:45Z = 441 s (~7m21s); lúc mở đợt 250 (11:35:51Z) = 267 s (~4m27s); lúc selfcheck 11:42:48Z = 684 s (~11m24s); lúc spawn watcher-250 11:43:37Z = 733 s (~12m13s).

## §3. Cell-health #210 — REPLAY ĐANG CHẠY LÚC ĐO, XONG boot+11m56s (T56-250 phán POSTBOOT chính thức)

Selfcheck cùng thủ tục T8-240/T01-241..249 (script `selfcheck-postboot-250t01.sh`, chạy 11:42:48Z; file `selfcheck-postboot-250t01-boot-04048042.txt`, 1.672 B, md5 `116ad17c` — trong `hidden_files/round250-t01/`):

- **lib 6/6 CÓ** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7) — ngược hẳn #208 lúc đo (0/6 THIẾU); cùng mẫu #207 lúc đo.
- **GST hệ thống GẦN ĐỦ NHƯNG THIẾU gst-inspect:** plugin dir **269 .so**, libgst\* 79 — cùng số với #207 khỏe; **nhưng `gst-inspect-1.0` VẮNG** (`which` rc=1, `command not found` — T01-250 kiểm trực tiếp lại 11:42:59Z). LƯU Ý ĐỌC LOG: mục GST của selfcheck chỉ in 2 dòng số (269 + 79) vì lệnh `which gst-inspect-1.0 && ... | wc -l` không in gì khi `which` lỗi — KHÔNG được đọc 269 thành số dòng gst-inspect. gst-plugin-scanner VẮNG (cùng mẫu #207).
- **dpkg.log ĐANG TĂNG lúc đo: 1.464 dòng** (md5 `3ca95daf`, entry cuối 11:42:45Z "status installed fontconfig") → **1.477 dòng** (md5 `29ec4b8d`) lúc kiểm lại 11:42:59Z (+13 dòng trong 11 s) — replay ĐANG CHẠY, chưa xong.
- **`/var/log/apt/history.log` CÓ** (34.236 B) với transaction ĐANG CHẠY: Install libwoff1 11:42:27–11:42:28Z, xfonts-cyrillic 11:42:41–11:42:45Z.
- **apt cache 170 .deb lúc đo → 172 lúc 11:42:59Z; lists 37** — đang tăng theo replay (chưa tới 175).
- **RAM KHỎE:** total 7.934 MB, used 5.451 MB; **MemAvailable 2.542.800 kB** (so với #208: 221.944 kB lúc đo); **Balloon 3.094.300 kB** — cả hai đều dưới CEIL 6.443.824 kB.
- **KHÔNG có apt/dpkg nào đang chạy? — CÓ, đang chạy:** history.log + dpkg.log tăng chứng minh apt đang cài (khác #208: không apt nào chạy trong 60 phút đầu). T01-250 ghi đúng: replay ĐANG CHẠY lúc đo.
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, chromium_headless_shell-1187/1254, ffmpeg-1011/1013, firefox-1572, webkit-2388) — kiểm trực tiếp lượt này 11:42Z (đĩa bền qua reboot, chỉ stack hệ thống bị reset).
- `journalctl -k`: không entry (kiểm trong selfcheck); journal chỉ giữ #210, first entry 11:31:40.

**Replay XONG 11:43:20Z = boot+11m56s (sau selfcheck 32 s):** watcher-250 START 11:43:37Z ghi **dpkg 1.519 dòng md5 `d268172c`, cache 175, lists 37, gst_sys 269** — đúng số dòng fingerprint replay-hoàn-thành (1.519 như #205/#206/#207) + mẫu cache-175 (thứ 6: #199/#204/#205/#206/#207/#210). Watcher check-only poll0 11:43:37Z **exit=0** (OBSERVE-ONLY — KHÔNG phải cờ POSTBOOT; xem §4). **T56-250 poll0 chính thức ~11:42Z exit=1 (FAIL apt: libwebkitgtk-6.0-4 chưa cài — đo GIỮA replay, trước khi replay xong 11:43:20Z); poll1 chính thức thuộc T56-250** — T01-250 chỉ ghi nhận quan sát, không phán POSTBOOT. **#210 là CELL ĐANG PROVISION lúc đo (boot+11m24s), KHỎE SAU 11:43:20Z (boot+11m56s)** — khác #208 (trần cả đời, replay không chạy lần nào) và giống #207 (xong boot+11m22s).

## §4. Chuỗi reboot không lên kế hoạch — lần thứ 29 (reboot #209→#210 lúc 11:31:24Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-249 §4):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #206→#207 lúc 05:26:19Z 07/12 (TRƯỚC khi đợt 248 mở 9m32s) | **lần thứ 26** | (g)-248; T01-248 §4 |
| #207→#208 lúc 07:39:45Z 07/12 (SAU khi parent đóng đợt 248 13m45s; TRƯỚC khi đợt 249 mở 56m06s) | **lần thứ 27** | (g)-249; T01-249 §4 |
| #208→#209 lúc 09:57:31Z 07/12 (GIỮA đợt 249) | **lần thứ 28** | (g)-249; T01-249 §4 |
| **#209→#210 lúc 11:31:24Z 07/12 (TRƯỚC khi đợt 250 mở 4m27s)** | **lần thứ 29** | (g)-249 (dự báo "boot hiện tại #209" lỗi thời lúc mở đợt); T01-250 xác minh lượt này (§1–§2) |

#209 sống 5.633 s (1796643084 − 1796637451; 09:57:31Z → 11:31:24Z = 1h33m53s — phép trừ của chính T01-250 trên btime đã xác minh; khớp brief parent). #208 sống 8.266 s (theo (g)-249). **4 daemon pid của T9-249 kiếp 2 (sampler 3157, live 3158, b2watch 3159, driver 3160 — theo (m)-249) — ĐÃ CHẾT** (kiểm trực tiếp /proc ~11:44Z: cả 4 pid đều không còn; chết cùng reboot #209→#210 11:31:24Z). **T9-250 KHÔNG cần kill 4 pid 3157–3160** — bàn giao (m)-249 "kill 4 pid trước khi chạy sampler" đã tự thỏa bởi reboot; ghi rõ để T9-250 khỏi kill nhầm pid tái sử dụng (cùng mẫu 12805–12808 ở đợt 249). **Watcher-249 (pid 81082, T56-249) — ĐÃ CHẾT cùng reboot #208→#209 09:57:31Z** (xem dưới). **ENOSPC close-249 11:30Z thuộc T9-250** (theo (m)-249) — probe đó (nếu chạy) chạy trên #209, 84 s trước khi #209 chết.

**Watcher-249 CHẾT CÙNG REBOOT #208→#209 — đính chính cách đọc (g)-249:** (g)-249 ghi "Watcher-249 pid 81082 (START 08:44:02Z, END 11:35:51Z)". **"END 11:35:51Z" là mốc KẾT THÚC DỰ KIẾN trong header của watcher (hạn cứng đợt 249), KHÔNG phải dòng END thật trong log** — T01-250 kiểm trực tiếp lượt này: log `round249-t56/replay-watch-249.log` có **69 dòng poll viết, tất cả boot 2f550321** (08:44:02–09:57:50Z wall ≈ true ~09:57:17Z theo offset tường-nhanh ~33 s — 14 s TRƯỚC reboot), **0 dòng poll nào mang boot 57e4b5f6 (#209), 0 dòng REPLAY-WATCH-249-END/STOP**, file mtime 09:57Z. Watcher chết cùng reboot 09:57:31Z. T01-250 ghi đúng như vậy để T10-250/parent khỏi hiểu nhầm watcher-249 sống tới 11:35:51Z. (T5-249 §7 đếm 69 poll — KHỚP; "147 dòng khớp boot" của T01-249 §1 là watcher-248, không phải watcher-249.)

**Khoảng không-watcher 249→250 = 1h46m06s (6.366 s):** từ reboot giết watcher-249 09:57:31Z tới START watcher-250 11:43:37Z. Trong đó: #209 sống KHÔNG-watcher cả đời 5.633 s (09:57:31Z → 11:31:24Z) + #210 sống KHÔNG-watcher 733 s đầu (11:31:24Z → 11:43:37Z). Dài hơn 64m của đợt 249 vì reboot rơi GIỮA đợt 249 (không có watcher nào sống qua reboot) + đợt 249 đóng 11:06:53Z, đợt 250 mở 11:35:51Z (không có đợt nào đang chạy lúc reboot #209→#210).

**Watcher-250 — HAI INSTANCE ĐANG CHẠY (trùng lặp, ghi nhận — T01-250 KHÔNG kill instance nào):**
- **Kiếp T01-250: pid 19398** (script `round250-t01/replay-watch-250.sh`, START 11:43:37Z, END dự kiến 14:35:51Z) — spawn theo đúng nhiệm vụ brief T01-250; gate CLEAR lúc spawn; init dpkg 1.519 md5 `d268172c` cache 175 lists 37 gst 269; check-only poll0 11:43:37Z exit=0 (OBSERVE-ONLY, file `t5-postboot-poll0-04048042.log` 816 B).
- **Kiếp T56-250: pid 20338** (script `round250-t56/replay-watch-250.sh`, START 11:43:45Z — 8 s SAU kiếp T01) — spawn theo brief T56-250 ("tiếp quản hoặc spawn watcher-250 mới"); init giống hệt (dpkg 1.519 md5 `d268172c` cache 175); check-only poll0 11:43:45Z exit=0 (OBSERVE-ONLY; T56-250 poll0 chính thức ~11:42Z exit=1 — xem §3).
- Cả hai đều MONITOR-ONLY, cùng interval 30 s, cùng END 14:35:51Z, ghi log RIÊNG (round250-t01 vs round250-t56) — trùng lặp poll, không xung đột cờ (không instance nào ghi cờ POSTBOOT). **T10-250/parent quyết giữ instance nào** (tiền lệ bài học đợt 178: kiểm trước khi spawn closer thứ hai — ở đây cả hai đã spawn; T01-250 ghi nhận, không tự kill watcher của luồng khác).

**KHÔNG có reboot mới trong đợt 250 tính đến lúc nộp cờ:** đợt 250 mở 11:35:51Z trên #210 (đã sống 267 s lúc mở); `last reboot` chỉ còn 1 dòng `#210 still running`; `journalctl --list-boots` chỉ idx 0 = #210; btime lúc mở (parent quan sát 1796643084) = btime lúc nộp cờ (kiểm lại 12:26Z).

**Kết luận §4: chuỗi reboot không lên kế hoạch 28 → 29.** Nếu có reboot trong đợt 250 sau lúc nộp cờ này, T10-250/T01-251 ghi nhận.

## §5. Marker — đề xuất 138 → 139 (chỉ +#210; parent quyết ở §14.2-250)

Marker hiện tại: **138** (chốt ở (g)-249: 137 → 138 — parent CHẤP NHẬN đề xuất của T01-249/T56-249, chỉ +#208).
**Đề xuất của đợt 250 — 138 → 139 (chỉ +#210; ghi nhận, KHÔNG tự phán).** Lập luận:
- #210 đã khảo sát 12/12 nguồn khớp trực tiếp trong lượt này (§2) → +1.
- #209 KHÔNG cộng — chỉ 5/12 điểm có bằng chứng đóng băng (trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem §1); theo đúng tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01" + tiền lệ #202 (parent KHÔNG tính ở (g)-247) + #206 (parent KHÔNG tính ở (g)-248), #209 không đủ điều kiện.
- #206 KHÔNG cộng — chỉ 5/12 điểm có bằng chứng đóng băng (T01-248 §1); #207 KHÔNG cộng lại — đã cộng ở đợt 248 (marker 137, parent-adopted (g)-248).
- #189/#190 giữ làm khoảng trống đã biết (chưa bao giờ được tính; #189 chưa survey 12/12, #190 tái dựng mỏng — xem §10).
- **T56-250 CHƯA nộp cờ lúc T01-250 nộp** (kiểm 12:26Z: thư mục `round250-t56` chỉ có watcher + poll0, chưa có `docs/PHASE9_ROUND250_T56_LIMITS.md`) — **đối chiếu marker với T56-250 chưa thực hiện được**; cùng tình huống như đợt 248/249 (T56 nộp sau T01, đồng thuận sau); parent quyết ở §14.2-250.

## §6. GAP §177 — ĐÃ APPEND theo §14.2-249 bản parent THẬT

- GAP trước append: **1.912.569 B / `9fa56c74`, 3.244 dòng, tới §176** (xác minh trực tiếp trước khi làm việc — xem §8).
- Append lúc **12:26Z** (gate CLEAR 12:26:12Z — xem §7): **+23.092 B / +19 dòng** → GAP nay **1.935.661 B / `73e4daa7`, 3.263 dòng, tới §177** (xác minh bằng md5 sau append; section append khớp byte với draft — script kiểm tra; delta +23.092 B = draft 23.097 B − 5 B do placeholder `APPEND-TIME` 11 ký tự → `12:26Z` 6 ký tự).
- Nguồn duy nhất: **§14.2-249 bản parent THẬT** (aggregate-249 124.899 B / `42713c97`, 365 dòng, §14.2 header dòng 347, 17 bullet (a)–(q) — T01-250 đếm lại trực tiếp: đúng 17 bullet (a)–(q); parent đóng trong main chat (sau T10 đóng 11:06:53Z, trước đợt 250 mở 11:35:51Z; nhật ký ngày/build-loop-log ghi nhãn lượt cron 15:35 +07 07/12)) + số đếm ADOPTED của parent (q)-249. KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §177 đều là của parent.
- Draft §177 nằm ở `hidden_files/round250-t01/gap177-draft.md` (23.097 B, md5 `ba47f16e`) — nội dung append khớp byte với draft sau khi thay placeholder giờ append. Script append: `hidden_files/round250-t01/append-gap177.py` (fail-closed: từ chối chạy nếu GAP trước append không khớp 1.912.569 B / `9fa56c74` / 3.244 dòng hoặc đã có §177; **chạy lần đầu thành công ngay** — không fail-closed như §176). Không có đính chính nào sau append.
- **TRỄ append do cửa DECODE:** lần ghi draft đầu tiên BỊ CHẶN đúng luật lúc ~11:44Z (marker DECODE-MEASURING lên — xem §7); cửa S1+D1 của P3-250 kéo dài 11:44Z → 12:24:59Z; T01-250 chờ cửa đóng rồi mới ghi draft (12:26:02Z) + append (12:26:12Z). Append muộn ~1h40m so với nhịp các đợt trước (08:42Z ở 249) — do cửa DECODE mở sớm (8 phút sau khi đợt mở), không phải do T01 chậm.

## §7. Gate log — 0 vi phạm (1 lần bị chặn đúng luật)

Kiểm gate (8 đường marker: `W1-ACTIVE`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong goal hidden_files + `hidden_files/round250-t01/W1-ACTIVE`, `hidden_files/round250-t01/DECODE-MEASURING`) trực tiếp TRƯỚC MỖI lần ghi (KHÔNG pipe qua tail/head — bài học F-248-P1-2/3; kiểm gate và lần ghi trong CÙNG MỘT exec):
- (1) 11:42:44Z — trước khi ghi script selfcheck `selfcheck-postboot-250t01.sh` — CLEAR.
- (2) 11:42:48Z — trước khi chạy script selfcheck (ghi file output) — CLEAR.
- (3) 11:43:37Z — trước khi ghi script `replay-watch-250.sh` + spawn watcher-250 (ghi log) — CLEAR.
- (4) ~11:44:5xZ — trước khi ghi draft GAP §177 — **BLOCKED: `hidden_files/DECODE-MEASURING` PRESENT (goal hidden_files)** — KHÔNG GHI GÌ (draft chưa được tạo; T01-250 dừng và chờ cửa đóng — đúng luật; xem §6 về trễ append).
- (5) 12:26:02Z — trước khi ghi draft GAP §177 (sau khi cửa đóng 12:24:59Z) — CLEAR.
- (6) 12:26:12Z — trước khi ghi script `append-gap177.py` + chạy append GAP §177 — CLEAR.
- (7) 12:27:48Z — trước khi ghi LIMITS này — CLEAR (giữa chừng chỉ có các lệnh đọc: md5 GAP/agg, grep §14.2 — không ghi gì).
- (8) 12:28:06Z — trước khi ghi `.done` + paths — CLEAR.

**T01-250: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.** (Lần bị chặn (4) là gate HOẠT ĐỘNG ĐÚNG — không phải vi phạm; khác T01-248: 2 lần ghi trong cửa DECODE S1 do không kiểm gate trước khi sửa nhỏ.)

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND249_LIMITS.md` | 124.899 B, 365 dòng | `42713c97…` | ✓ agg-249 bản parent, §14.2 header dòng 347, 17 bullet (a)–(q) (đếm lại trực tiếp), ĐỢT SẠCH #32, (q) parent-249 = 33 |
| `docs/PHASE9_ROUND248_LIMITS.md` | 109.300 B, 381 dòng | `a1ce72bd…` | ✓ agg-248 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #31 |
| `docs/PHASE9_ROUND249_T01_LIMITS.md` | 32.976 B | `0e1e9e37…` | ✓ T01-249 (144 poll đã ghi thật — đính chính "147 poll" ở (n)-249 (9): 147 dòng khớp boot gồm 3 header; T01-250 kiểm lại: watcher-248 144 poll viết là đúng) |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.912.569 B, 3.244 dòng | `9fa56c74…` | ✓ tới §176 |
| `PHASE9_GAP_ANALYSIS.md` (sau append §177) | 1.935.661 B, 3.263 dòng | `73e4daa7…` | ✓ tới §177 (đổi hợp lệ duy nhất trong lượt) |

§14.2-249 bản parent: CÓ trên đĩa (agg-249 124.899 B / `42713c97` — đã đọc trực tiếp §14.2 đầy đủ 17 bullet (a)–(q) trước khi append §177). Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy). Thư mục `hidden_files/round250-parent-verify/` KHÔNG tồn tại (không có kit mạo danh đợt 250 tính đến lúc nộp cờ); thư mục `hidden_files/round249-parent-verify/` KHÔNG tồn tại. File làm việc của T01-249 CÒN trên đĩa ở goal hidden_files (`round249-t01/append-gap176.py`, `gap176-draft.md`, `selfcheck-postboot-249t01.sh`, `selfcheck-postboot-249t01-boot-2f550321.txt` 1.431 B / `6a311f2c` — T01-250 đã xác minh trực tiếp). T10-250 ĐÃ làm việc (thư mục `round250-t10` có từ lúc mở đợt; T01-250 không đụng file của T10). Không có luồng nào khác nộp cờ lúc T01-250 nộp (chưa có file `docs/PHASE9_ROUND250_*.md` nào trên đĩa lúc 12:26Z).

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +16,53 s sau btime (đợt 249: +17,23 s; đợt 248: +17,13 s; đợt 247: +24,60 s; đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — trong khoảng đã quan sát; userspace 1,788 s (đợt 249: 1,789 s; đợt 248: 1,860 s; đợt 247: 3,157 s; đợt 246: 1,734 s; đợt 245: 3,256 s; đợt 244: 1,709 s; đợt 243: 1,864 s; đợt 242: 2,820 s; đợt 241: 1,848 s) — nhất quán với PID1 nhanh như #208/#207.
- Nguồn 8 (§2): starttime 1618 ticks → 11:31:40,18Z, lệch 0,35 s so với `stat /proc/1` 11:31:40,53Z (đợt 249 lệch 0,36 s; đợt 248 lệch 0,42 s; đợt 247 lệch 0,26 s; đợt 246 lệch 0,32 s; đợt 245 lệch 0,16 s; đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn.
- Nguồn 6 (§2): sáu lần đọc `/proc/uptime` cách nhau tới ~4 phút đều tính ngược đúng btime 1796643084 trong 0,4 s — tốt như các đợt 247/248/249.
- Đồng hồ tường chạy NHANH **~33 s** (đứng, theo T01-247 §9 — T01-250 không đo lại trong lượt này; bằng chứng phụ: poll cuối của watcher-249 ghi wall 09:57:50Z nhưng reboot 09:57:31Z đã xảy ra — wall 09:57:50Z ≈ true ~09:57:17Z) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Mốc giờ trong LIMITS này đều là giờ tường (wall) trừ khi ghi rõ btime.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal; `/var/log/journal/` chỉ có 1 file `system.journal` 8,0M của #210) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§4) và cho bằng chứng đóng băng #209 (§1), nhưng KHÔNG đủ để đo lại live 12/12 cho #209 (cũng không cần — §1).
- `dmesg` bị chặn quyền trong VM — không kiểm trong lượt này; 12 nguồn còn lại đã đủ.
- Balloon/RAM #210 khỏe lúc đo (MemAvailable 2.542.800 kB, Balloon 3.094.300 kB — cả hai đều dưới CEIL 6.443.824 kB). T5-250/T9-250 đối chiếu balloon lúc đo pin #210 nếu thấy dao động tương tự. (Cùng mẫu dao động với #205 ở đợt 247 và #207 ở đợt 248.)
- **4 daemon pid của T9-249 kiếp 2 (sampler 3157, live 3158, b2watch 3159, driver 3160) — ĐÃ CHẾT** (kiểm trực tiếp /proc ~11:44Z). T9-250 KHÔNG cần kill thêm — bàn giao (m)-249 đã tự thỏa bởi reboot; ghi rõ để T9-250 khỏi kill nhầm pid tái sử dụng. **ENOSPC close-249 11:30Z thuộc T9-250** (chạy trên #209, 84 s trước khi #209 chết 11:31:24Z).
- Cell #210 ĐANG PROVISION lúc selfcheck (replay chưa xong) KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media) — chỉ thay đổi kỳ vọng O8/harness lúc đo (T8-250 lưu ý: poll0 chính thức của T56 FAIL giữa replay; replay xong 11:43:20Z, check-only PASS — O8/harness chạy SAU 11:43:20Z mới có ý nghĩa).
- **Replay trên #210 XONG 11:43:20Z (boot+11m56s)** — GAP §177 append lúc 12:26Z, sau khi T01-250 đã xác nhận replay xong qua watcher poll0; append GAP không bị ảnh hưởng bởi replay (GAP là file text, append sau gate CLEAR). Nếu replay #210 có vấn đề muộn trong đợt 250, T56-250/T5-250 ghi rõ mốc (tiền lệ #199/#204/#206).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-250 (POSTBOOT boot mới nếu có) và T01-250 (bằng chứng đóng băng #209 — xem §1).
- dpkg.log #210 (1.519 dòng, md5 `d268172c`) KHÁC md5 của #207 (`dbbb2b8d`) dù cùng 1.519 dòng — giải thích được: install set/timestamp khác nhau giữa các lần replay; số dòng trùng là fingerprint, md5 khác không phải mâu thuẫn (T5-250 đối chiếu nếu cần).
- **Cửa DECODE đợt 250 mở SỚM (S1 ~11:44Z, D1 11:47:45–12:24:59Z — 8 phút sau khi đợt mở):** T01-250 bị chặn ghi draft lúc ~11:44Z và phải chờ tới 12:26Z mới append được §177. Các luồng khác nộp cờ sau cửa D1 cần lưu ý: cửa DECODE đợt này mở sớm hơn hẳn các đợt trước (249: S1 mở 08:46Z, ~10 phút sau mở đợt; 250: ~8 phút). Không có vi phạm nào từ việc chờ này — T01-250 không ghi gì trong cửa.
- **Hai watcher-250 chạy song song (xem §4):** pid 19398 (T01-250) + pid 20338 (T56-250) — cả hai MONITOR-ONLY, log riêng, không xung đột cờ; T10-250/parent quyết giữ instance nào. T01-250 KHÔNG kill watcher của T56-250.

## §10. Lưu ý cho T10-250 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 250 KHÔNG tính #189 — chỉ #210 là ứng viên mới).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem T01-247 §4); đề xuất 250 KHÔNG tính #202 — parent quyết ở §14.2-250. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem T01-247 §4); đề xuất 250 KHÔNG tính #203 — parent quyết ở §14.2-250.
- **#206: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng trực tiếp — xem T01-248 §1); đề xuất 250 KHÔNG tính #206 — parent quyết ở §14.2-250.
- **#209: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng, trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem §1); đề xuất 250 KHÔNG tính #209 — **KHÁC BRIEF** (brief giao "survey #209 12/12" với tiền đề dữ kiện đầy đủ — trên đĩa chỉ 5/12; cùng mẫu lỗi tiền đề brief như đợt 248/249). Parent quyết ở §14.2-250.
- **#207: survey 12/12 ĐÃ XONG trong đợt 248 + ĐÃ ĐƯỢC CỘNG vào marker 137** (xem T01-249 §1) — đề xuất 250 KHÔNG cộng lại (đếm đôi). Parent quyết ở §14.2-250.
- **(m) #208 FINAL + ENOSPC #208 FINAL → T2-250; Replay #208 + pin #208 → T5-250/T9-250; POSTBOOT #209 → T56-250 (KHÔNG có poll nào từng chạy trên #209 — T56-250 phán từ bằng chứng đóng băng, không còn khả năng poll mới); survey #210 12/12 → T01-250 (ĐÃ XONG — 12/12, xem §2); yên #115 → T4-250; N2a lần 52 → P4-250; CA #81 → T7-250 (run 22eb6192 vẫn chạy lúc đóng 249 — T7-250 phán khi run kết thúc); O8 trên #209 → T8-250: KHÔNG CÒN KHẢ THI (#209 đã chết 11:31:24Z, trước khi đợt 250 mở — bàn giao (m)-249 này đã lỗi thời do reboot; T8-250 chạy O8 trên #210 thay thế, theo lệ abort đứng); P1-250: sửa nhãn frameIdx theo rVFC (ưu tiên cao) + giảm chi phí cố định canvas cho FPS + thêm run bal MAE; P2-250: xem xét lại tiêu chí W1 0,049 dB (F-243-P2-1 đã mở lại) + theo dõi volkey B; (m) #56 attempt 89 / Evidence #112 / Blind #89 / EPERM #165 / Hole #45 → T2-250; tree-md5.txt b4264010 (cây mới cho 250); (A) GIỮ; F-243-P2-1 ĐÃ MỞ LẠI; PFR lệ pha-1-only GIỮ; T9-250 KHÔNG cần kill 4 daemon pid 3157–3160 (đã chết — xem §4); ENOSPC close-249 11:30Z thuộc T9-250 (chạy trên #209, 84 s trước khi chết); oversize 6,4 MB chưa quyết; DR VẪN TẮT; mẫu 169,860 kB đợt 210 chưa quyết record-or-not; #209 CEIL run n=4 — ứng viên lần ghìm #11, T9-250 phán (boot đã chết — phán được).**
- **GAP §177 ĐÃ APPEND** (xem §6) — T10-250 dùng GAP sau append (1.935.661 B / `73e4daa7`, 3.263 dòng, tới §177).
- **Cell #210 KHỎE SAU 11:43:20Z (replay xong boot+11m56s; lib 6/6, plugin dir 269, cache 175, lists 37; check-only poll0 exit=0):** T8-250 chạy O8/harness trên #210 với kỳ vọng như trên cell khỏe #207 (O8 FULL PASS + harness 6/6 ở 248); T56-250 poll0 chính thức FAIL giữa replay (~11:42Z, libwebkitgtk-6.0-4 chưa cài) — poll1 chính thức thuộc T56-250, không phải lỗi cell. POSTBOOT #208 = FAIL đã FINAL ở (g)-249 — T56-250 không phán lại; T56-250 phán POSTBOOT #210 (poll1) + POSTBOOT #209 (từ bằng chứng đóng băng).
- **Đính chính cách đọc (g)-249 (ghi nhận cho T10-250/parent, KHÔNG sửa GAP §177 — GAP trích đúng quyết của parent):** (g)-249 ghi watcher-249 "END 11:35:51Z" — đó là mốc kết thúc DỰ KIẾN trong header watcher, không phải dòng END thật; watcher-249 chết cùng reboot #208→#209 09:57:31Z (0 poll trên #209, 0 dòng END — xem §4). Khoảng không-watcher 249→250 thật là 1h46m06s (09:57:31Z → 11:43:37Z), không phải ~64m sau reboot như (g)-249 ghi cho cặp 248→249 (con số 64m đó là của cặp trước, vẫn đúng cho cặp đó).
- **Provenance (cảnh báo lại cho T10-250):** thư mục `hidden_files/round245-parent-verify/` (rr245-count.py + rr245-xcheck.sh) KHÔNG phải của parent — parent KHÔNG có lượt nào trong run 661f01ed; lời tuyên bố "Parent kiểm đếm độc lập... KHỚP T10 toàn bộ" trong handoff lượt cron 00:35 là SAI. Mọi số đếm đợt 249 dùng trong §177 đều lấy từ §14.2-249 bản parent THẬT (agg `42713c97`), không từ kit đó. Không có kit mạo danh mới trong đợt 250 tính đến lúc nộp cờ (không tồn tại thư mục `round250-parent-verify/`).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #209: **5/12 điểm có bằng chứng đóng băng (trong đó 2 điểm yếu/có caveat; đếm chặt 3/12) — KHÔNG ĐỦ 12/12, KHÔNG CỘNG MARKER** (xem §1). #209 chết 11:31:24Z, sống 5.633 s. Reboot #208→#209 lần 28 (giữa đợt 249), #209→#210 lần 29 (4m27s trước khi đợt 250 mở).
- Boot #210: **12/12 nguồn khớp** (btime 1796643084 = 11:31:24Z, boot_id `04048042-…`); sống 267 s lúc mở đợt, ~733 s lúc spawn watcher; KHÔNG reboot mới trong đợt 250; cell **ĐANG PROVISION lúc đo (replay chưa xong, boot+11m24s; lib 6/6, GST gần đủ nhưng gst-inspect VẮNG, dpkg 1.464 dòng đang tăng, cache 170, MemAvailable 2.542.800 kB) → REPLAY XONG 11:43:20Z (boot+11m56s; dpkg 1.519 dòng md5 d268172c, cache 175, lists 37; check-only poll0 exit=0)**; watcher-250 của T01-250 (pid 19398, START 11:43:37Z) + watcher-250 của T56-250 (pid 20338, START 11:43:45Z) ĐANG CHẠY SONG SONG — T10/parent quyết giữ instance nào.
- Marker đề xuất: **138 → 139 (chỉ +#210)** — #209 không cộng (5/12, đếm chặt 3/12); **KHÁC BRIEF** (brief giao tiền đề "#209 survey 12/12" — trên đĩa chỉ 5/12); T56-250 chưa nộp cờ lúc T01-250 nộp nên đối chiếu chưa thực hiện được; parent quyết ở §14.2-250.
- GAP: **§177 ĐÃ APPEND** (theo §14.2-249 bản parent THẬT); GAP nay **1.935.661 B / `73e4daa7`**, 3.263 dòng, tới §177. Append trễ (~1h40m so với nhịp thường) do cửa DECODE P3-250 mở sớm và kéo dài 11:44Z → 12:24:59Z — T01-250 bị chặn ghi đúng luật 1 lần, chờ cửa đóng rồi mới ghi.
- Gate: (1) 11:42:44Z CLEAR; (2) 11:42:48Z CLEAR; (3) 11:43:37Z CLEAR; (4) ~11:44:5xZ BLOCKED (DECODE-MEASURING PRESENT — không ghi gì, chờ cửa đóng); (5) 12:26:02Z CLEAR; (6) 12:26:12Z CLEAR; (7) 12:27:48Z CLEAR (trước khi ghi LIMITS này); (8) 12:28:06Z CLEAR (trước khi ghi `.done` + paths). **T01-250: 0 lần ghi trong cửa W1/DECODE — 0 vi phạm gate.**
