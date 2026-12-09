# T01-249 — KHẢO SÁT BOOT #208 (12/12) + BẰNG CHỨNG ĐÓNG BĂNG #207 + GAP §176

**Đợt 249** (đợt thứ 57 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 15:35:51 +07 07/12/2026 (08:35:51Z).
**HẠN CỜ ~10:35Z 07/12/2026; HẠN CỨNG 11:35:51Z 07/12/2026 (18:35:51 +07).** Nộp cờ ~08:44Z — §176 ĐÃ append (xem §6): §14.2-248 bản parent CÓ trên đĩa lúc làm việc (aggregate-248 109.300 B / `a1ce72bd`, 381 dòng, 17 bullet (a)–(q), ĐỢT SẠCH #31, (q) parent-248 = 31).
Nền lúc mở lượt: agg-247 `3014ee52` (67.431 B, 426 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #30**, (q) parent-247 = 29); agg-248 `a1ce72bd` (109.300 B, 381 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #31**, tổng điền sẵn GIỮ 39, (q) parent-248 = 31); GAP `d4d7cb17` (1.892.483 B, 3.225 dòng, tới §175) — tất cả đã xác minh trực tiếp trước khi làm việc (xem §8).

## §1. Bằng chứng đóng băng cho #207 — 12/12 ĐÃ GHI TRỰC TIẾP TRONG ĐỢT 248, ĐÃ ĐƯỢC CỘNG VÀO MARKER 137 — KHÔNG CỘNG LẠI

Boot #207: btime **1796621179 = 2026-12-07 05:26:19Z**, boot_id **`e6adf81d-9fc8-4968-81e2-56c09a163c93`** — chết **07:39:45Z** (btime boot kế tiếp #208, T01-249 kiểm trực tiếp nhiều lần trong lượt này), sống **8.006 s** (2h13m26s; 1796629185 − 1796621179 — phép trừ trên hai btime đã xác minh). Reboot #207→#208 lúc 07:39:45Z, **lần thứ 27** (xem §4), xảy ra 13m45s SAU khi parent đóng đợt 248 (07:26Z) và 56m06s TRƯỚC khi đợt 249 mở (08:35:51Z).

**Brief giao "ở 248 #207 chỉ đạt 5/12" — tiền đề này SAI trên đĩa (nhầm #206 với #207).** Trên đĩa: #206 mới là boot chỉ đạt **5/12** (T01-248 §1 — 7/12 điểm mất theo reboot); **#207 đã khảo sát 12/12 nguồn khớp TRỰC TIẾP trong đợt 248** (T01-248 §2 — bảng đầy đủ 12 nguồn, đo lúc #207 còn sống 05:39:01–05:45:24Z) và parent đã **CHẤP NHẬN +#207 vào marker 136 → 137 ở (g)-248** (T01 + T56 đồng thuận, F-248-T56-12). #207 KHÔNG cần — và KHÔNG được — cộng lại ở đợt 249 (đếm đôi). Bảng dưới đây đối chiếu từng điểm: giá trị đã ghi trực tiếp lúc #207 còn sống (T01-248 §2) + hồ sơ đóng băng còn trên đĩa LÚC NÀY để T01-249 kiểm lại.

| # | Nguồn | Giá trị đã ghi trực tiếp lúc #207 còn sống (T01-248 §2) | Hồ sơ đóng băng còn trên đĩa lúc này |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796621179` (đọc 4 lần 05:39–05:45Z, không đổi) | ✓ T01-248 LIMITS §2 + agg-248 §5/(g)-248 (parent kiểm trực tiếp /proc/stat) |
| 2 | `/proc/sys/kernel/random/boot_id` | `e6adf81d-9fc8-4968-81e2-56c09a163c93` | ✓ T01-248 LIMITS §2 + T56-248 §1 + (g)-248 |
| 3 | `uptime -s` | `2026-12-07 05:26:19` | ✓ T01-248 LIMITS §2 |
| 4 | `who -b` | `system boot Dec 7 05:26` | ✓ T01-248 LIMITS §2 (nguồn live nay đã reset về #208) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 05:26:36 UTC | ✓ T01-248 LIMITS §2 (journal nay chỉ giữ #208) |
| 6 | `/proc/uptime` | 3 lần đọc đều tính ngược đúng btime 1796621179 | ✓ T01-248 LIMITS §2 (nay là uptime #208) |
| 7 | `stat /proc/1` | `2026-12-07 05:26:36.133768680 +0000` (+17,13 s) | ✓ T01-248 LIMITS §2 |
| 8 | `/proc/1/stat` starttime | 1671 ticks = 16,71 s → 05:26:35,71Z (lệch 0,42 s so với nguồn 7) | ✓ T01-248 LIMITS §2 |
| 9 | `systemd-analyze` | userspace 1,860 s; default.target sau 102 ms | ✓ T01-248 LIMITS §2 |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Mon Dec 7 05:26 still running` | ✓ T01-248 LIMITS §2 (wtmp nay chỉ còn #208) |
| 11 | `/var/log/wtmp` | `wtmp begins Mon Dec 7 05:26:36 2026` | ✓ T01-248 LIMITS §2 |
| 12 | journal entry sớm nhất | `2026-12-07T05:26:36+00:00 systemd-journald: Journal started` | ✓ T01-248 LIMITS §2 |

**Hồ sơ đóng băng bổ sung cho #207 (T01-249 kiểm trực tiếp lượt này):**
- File selfcheck #207 `round248-t01/selfcheck-postboot-248t01-boot-e6adf81d.txt` CÒN trên đĩa: **1.793 B / md5 `0d086dd2`** (khớp T01-248 §3) — lib 6/6 CÓ, GST 1.624 dòng / 269 .so, dpkg.log 1.519 dòng md5 `dbbb2b8d`, history.log CÓ (39.177 B), cache 175, lists 39.
- Watcher-248 log `round248-t56/replay-watch-248.log` CÒN trên đĩa: 153 dòng, **147 poll boot=e6adf81d** (dpkg 1519 md5 `dbbb2b8d`, apt=[], gst_sys 269, cache 175, lists 39 — khớp từng số với selfcheck T01-248); poll cuối wall 07:40:05Z (= true ~07:39:32Z do đồng hồ tường nhanh ~33 s — xem §9), 13 s TRƯỚC reboot.
- T56-248 LIMITS CÒN trên đĩa (23.617 B / `3f29f287`): POSTBOOT #207 PASS (đề xuất) — poll0/poll1 3 lần byte-identical 816 B / `fdda0715`; parent đã FINAL POSTBOOT #207 = PASS ở (g)-248.
- O8 FULL PASS trên #207 (WebKit 21/21 ×2 + Chromium 21/21) + harness 6/6 trên #207 (theo (j)-248).
- dpkg.log / history.log / wtmp / journal của #207 nay đã reset về #208 (journal volatile, log reset theo reboot) — KHÔNG đo lại trực tiếp được, nhưng cũng KHÔNG cần đo lại: 12/12 đã được ghi trực tiếp lúc boot còn sống + đã được parent chốt vào marker ở (g)-248.

**Kết luận §1: #207 có 12/12 điểm có bằng chứng đóng băng (đo trực tiếp lúc còn sống, còn hồ sơ trên đĩa); ĐÃ ĐƯỢC CỘNG VÀO MARKER 137 Ở ĐỢT 248 — đợt 249 KHÔNG cộng lại.** Số "5/12" trong brief là số của **#206** (T01-248 §1), bị gán nhầm cho #207 — cùng mẫu lỗi tiền đề brief như đợt 248 (brief giao +#206, đĩa nói #207). Parent quyết ở §14.2-249.

## §2. Survey boot #208 — 12/12 nguồn KHỚP (boot của đợt 249, đo trực tiếp)

Boot hiện tại là **#208**: btime **1796629185 = 2026-12-07 07:39:45Z**, boot_id **`2f550321-ce94-4ef7-8f3d-235fe862b5a3`** — khớp brief parent về btime/boot_id, và SỐ BOOT #208 được xác minh độc lập từ chuỗi survey: boot trước là #207 (btime 1796621179, boot_id `e6adf81d-…`, §1), nên boot hiện tại là boot KẾ TIẾP sau #207, tức #208 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #207→#208 lúc 07:39:45Z, không lên kế hoạch, lần thứ 27 (xem §4); xảy ra 56m06s TRƯỚC khi đợt 249 mở (08:35:51Z). Đợt 249 mở trên #208 đã sống 3.366 s lúc mở — KHÔNG có reboot mới trong đợt 249 tính đến lúc nộp cờ (xem §4).

| # | Nguồn | Giá trị quan sát (lúc đo 08:39:01–08:40:59Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796629185` (đọc 08:39:23Z, 08:39:47Z, 08:40:59Z — không đổi) | ✓ = 07:39:45Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `2f550321-ce94-4ef7-8f3d-235fe862b5a3` | ✓ |
| 3 | `uptime -s` | `2026-12-07 07:39:45` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 7 07:40` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 07:40:02 UTC | ✓ |
| 6 | `/proc/uptime` | 3601,89 s lúc epoch 1796632787 → tính ngược 1796629185; đọc lại 3612,27 s lúc epoch 1796632797 → tính ngược 1796629185; đọc lần 3: 3638,44 s lúc epoch 1796632823 → tính ngược 1796629185; đọc lần 4: 3674,29 s lúc ~08:40:59Z → tính ngược 1796629185 | ✓ (cả bốn lần đọc đều ra đúng btime, không lệch giây nào — tốt như #205/#206/#207) |
| 7 | `stat /proc/1` | `2026-12-07 07:40:02.234344675 +0000` | ✓ (+17,23 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1687 ticks = 16,87 s sau boot → 07:40:01,87Z | ✓ khớp nguồn 7 (lệch 0,36 s — xem §9) |
| 9 | `systemd-analyze` | userspace 1,789 s; default.target sau 114 ms | ✓ (nhất quán với PID1 07:40:02Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Mon Dec 7 07:40 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Mon Dec 7 07:40:02 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-07T07:40:02+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG KIỂM trong lượt này** (bị chặn quyền `Operation not permitted` ở mọi boot trước — T01-248 §2; không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu).

**Kết luận §2: boot #208 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 08:39:01Z = 3.556 s (~59m16s); lúc mở đợt 249 (08:35:51Z) = 3.366 s (~56m06s); lúc nộp cờ ~08:44Z ≈ 3.855 s (~64m15s).

## §3. Cell-health #208 — TRẦN, REPLAY CHƯA CHẠY (lúc đo boot+~61m — khác hẳn #207)

Selfcheck cùng thủ tục T8-240/T01-241..248 (script `selfcheck-postboot-249t01.sh`, chạy 08:40:59Z; file `selfcheck-postboot-249t01-boot-2f550321.txt`, 1.431 B, md5 `6a311f2c` — trong `hidden_files/round249-t01/`):

- **lib 0/6 THIẾU** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7 — TẤT CẢ VẮNG) — ngược hẳn #207 (6/6 CÓ); cùng mẫu #201/#202/#204 lúc đo.
- **GST hệ thống VẮNG HOÀN TOÀN:** gst-inspect-1.0 KHÔNG CÓ (0 dòng), plugin dir **0 .so**, libgst\* 0, gst-plugin-scanner VẮNG.
- **dpkg.log 2 dòng** (md5 `108bac3c`, chỉ 2 entry "startup packages configure" 07:40:32/33Z — đóng băng từ 07:40:33Z tới lúc đo 08:40:59Z, tức 60 phút không đổi).
- **`/var/log/apt/` KHÔNG TỒN TẠI; `/var/log/apt/history.log` VẮNG** — chưa từng có transaction apt nào trên boot này.
- **apt cache 0 .deb, lists 5** — mẫu cache-0 thứ 4 (#196, #201, #202, #208).
- **RAM CĂNG:** total 7.934 MB, used 7.728 MB; **MemAvailable chỉ 221.944 kB** (so với #207: 1.153.028–2.017.056 kB lúc đo); **Balloon 5.603.108 kB** (~87% CEIL 6.443.824 kB) — cell vừa trần vừa thiếu RAM lúc đo.
- **KHÔNG có apt/dpkg nào đang chạy** lúc đo (ps 08:40Z — chỉ có lệnh setup của T10-249, không phải apt) — replay KHÔNG đang chạy, cũng KHÔNG chạy trong 60 phút đầu sau boot.
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, chromium_headless_shell-1187/1254, ffmpeg-1011/1013, firefox-1572, webkit-2388) — kiểm trực tiếp lượt này 08:40Z (đĩa bền qua reboot, chỉ stack hệ thống bị reset).
- `journalctl -k`: không entry (kiểm trong selfcheck); journal chỉ giữ #208, first entry 07:40:02.

**#208 là CELL TRẦN lúc đo 08:40:59Z (boot+~61m).** Replay os-intent **CHƯA CHẠY** — khác hẳn #207 (xong boot+11m22s, dpkg 1.519 dòng) và #205/#206 (xong trong ~20 phút đầu). Tương quan đứng vững thêm một điểm: **cả bốn boot cache-0 (#196/#201/#202/#208) đều không có replay lúc đo; cả năm boot cache-175 (#199/#204/#205/#206/#207) đều có replay chạy.** T56-249/T5-249 theo dõi xem replay #208 có chạy MUỘN không (tiền lệ: #201/#202 không có replay lúc đo; chưa rõ có chạy muộn sau đó không — nợ theo dõi, không suy diễn). **T8-249 lưu ý:** O8/harness trên #208 chạy trên cell trần + RAM căng (MemAvailable 221 MB) — nếu WebKit FAIL, đối chiếu với mẫu trần FAIL 4/4 (#196/#201/#202/#204 — xem T01-248 §10) trước khi kết luận hồi quy.

## §4. Chuỗi reboot không lên kế hoạch — lần thứ 27 (reboot #207→#208 lúc 07:39:45Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-248 §4):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #204→#205 lúc 23:45:21Z 06/12 (GIỮA đợt 246, 9m30s sau khi mở) | **lần thứ 24** | (g)-246; T01-247 §3 |
| #205→#206 lúc 03:31:10Z 07/12 (GIỮA đợt 247, 55m19s sau khi mở) | **lần thứ 25** | (g)-247; T01-247 §3 |
| #206→#207 lúc 05:26:19Z 07/12 (TRƯỚC khi đợt 248 mở 9m32s) | **lần thứ 26** | (g)-248; T01-248 §4 |
| **#207→#208 lúc 07:39:45Z 07/12 (SAU khi parent đóng đợt 248 13m45s; TRƯỚC khi đợt 249 mở 56m06s)** | **lần thứ 27** | (g)-248 (dự báo "boot hiện tại #207" lỗi thời lúc mở đợt); T01-249 xác minh lượt này (§1–§2) |

#207 sống 8.006 s (1796629185 − 1796621179; 05:26:19Z → 07:39:45Z = 2h13m26s — phép trừ của chính T01-249 trên btime đã xác minh; khớp brief parent). #206 sống 6.909 s (theo (g)-248). **4 daemon pid của T9-248 (sampler 12805, live 12806, b2watch 12807, driver 12808 — theo (m)-248) — ĐÃ CHẾT** (kiểm trực tiếp 08:40Z: cả 4 pid đều không còn; chết cùng reboot #207→#208 07:39:45Z). **T9-249 KHÔNG cần kill 4 pid 12805–12808** — bàn giao (m)-248 "kill 4 pid trước khi chạy sampler" đã tự thỏa bởi reboot; ghi rõ để T9-249 khỏi kill nhầm pid tái sử dụng. **Watcher-248 (pid 10121, T56-248) — ĐÃ CHẾT** (kiểm trực tiếp 08:40Z: không còn tiến trình watcher/replay-watch nào chạy; poll cuối wall 07:40:05Z = true ~07:39:32Z, chết cùng reboot 07:39:45Z). **KHÔNG có watcher nào đang chạy trên #208 lúc này** — T56-249 phải spawn watcher-249 mới (kiểm subagent.list trước, tránh 2 watcher — bài học đợt 178). **ENOSPC close-248 08:30Z thuộc T9-249** (theo (m)-248) — T9-249 phán; T01-249 chỉ ghi nhận mốc (08:30Z nằm SAU reboot 07:39:45Z nên probe này — nếu chạy — chạy trên #208, không phải #207).

**KHÔNG có reboot mới trong đợt 249 tính đến lúc nộp cờ:** đợt 249 mở 08:35:51Z trên #208 (đã sống 3.366 s lúc mở); `last reboot` chỉ còn 1 dòng `#208 still running`; `journalctl --list-boots` chỉ idx 0 = #208; btime lúc mở (parent quan sát 1796629185) = btime lúc nộp cờ (kiểm lại 08:43:55Z).

**Kết luận §4: chuỗi reboot không lên kế hoạch 26 → 27.** Nếu có reboot trong đợt 249 sau lúc nộp cờ này, T10-249/T01-250 ghi nhận.

**Ghi nhận (theo nhiệm vụ, bài học 248): watcher-247 kiếp 2 chết ~05:06:25Z do SỰ KIỆN RUNTIME, KHÔNG phải reboot** — parent đã chốt ở §14.2-248 (n) (T56/T5/T9-248 đồng thuận; T01-248 §4 ghi "chết cùng reboot" là SAI — T01 chỉ kiểm pid đã chết lúc 05:45Z, không xác định được thời điểm chết). T01-249 ghi đúng như vậy, không lặp lại lỗi đó.

## §5. Marker — đề xuất 137 → 138 (chỉ +#208; parent quyết ở §14.2-249)

Marker hiện tại: **137** (chốt ở (g)-248: 136 → 137 — parent CHẤP NHẬN đề xuất của T01-248/T56-248, chỉ +#207).
**Đề xuất của đợt 249 — 137 → 138 (chỉ +#208; ghi nhận, KHÔNG tự phán).** Lập luận:
- #208 đã khảo sát 12/12 nguồn khớp trực tiếp trong lượt này (§2) → +1.
- #207 KHÔNG cộng lại — đã cộng ở đợt 248 (marker 137, parent-adopted (g)-248); bằng chứng đóng băng 12/12 của #207 vẫn còn trên đĩa (§1).
- #206 KHÔNG cộng — chỉ 5/12 điểm có bằng chứng đóng băng (§1; T01-248 §1); theo đúng tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01" + tiền lệ #202 (parent KHÔNG tính ở (g)-247), #206 không đủ điều kiện.
- #189/#190 giữ làm khoảng trống đã biết (chưa bao giờ được tính; #189 chưa survey 12/12, #190 tái dựng mỏng — xem §10).
- **LỆCH SO VỚI BRIEF — parent lưu ý:** brief giao "ở 248 #207 chỉ đạt 5/12 — KHÔNG cộng #207 vào marker trừ khi lần này đủ 12/12 có bằng chứng". Tiền đề này SAI trên đĩa: **5/12 là số của #206, không phải #207** (T01-248 §1: #206 5/12; T01-248 §2: #207 12/12 — bảng đầy đủ; parent đã cộng +#207 ở (g)-248). #207 không cần "đủ 12/12 lần này" vì 12/12 của nó đã được ghi trực tiếp trong đợt 248 + đã chốt vào marker 137; và dù có đủ 12/12 lần này cũng KHÔNG được cộng lại (đếm đôi). Boot thực sự survey 12/12 trong lượt này là **#208** (boot của đợt 249, sống 3.366 s lúc mở đợt) — đúng mẫu #205 ở đợt 247 / #207 ở đợt 248 (survey live trong đợt, tính ngay trong đợt). **Parent quyết ở §14.2-249:** chấp nhận +#208 (đề xuất này), hoặc giữ 137.
- **T56-249 CHƯA nộp cờ lúc T01-249 nộp** (kiểm 08:43:28Z: thư mục `round249-t56` mới tạo 08:43Z, TRỐNG — chưa có file nào; chưa có `docs/PHASE9_ROUND249_T56_LIMITS.md`) — **đối chiếu marker với T56-249 chưa thực hiện được**; cùng tình huống như đợt 248 (T56-248 nộp sau T01-248, đồng thuận sau — F-248-T56-12); parent quyết.

## §6. GAP §176 — ĐÃ APPEND theo §14.2-248 bản parent THẬT

- GAP trước append: **1.892.483 B / `d4d7cb17`, 3.225 dòng, tới §175** (xác minh trực tiếp trước khi làm việc — xem §8).
- Append lúc **08:42Z** (gate CLEAR 08:42:56Z — xem §7): **+20.086 B / +19 dòng** → GAP nay **1.912.569 B / `9fa56c74`, 3.244 dòng, tới §176** (xác minh bằng md5 sau append; section append khớp byte với draft — script kiểm tra; delta +20.086 B = draft 20.091 B − 5 B do placeholder `APPEND-TIME` 11 ký tự → `08:42Z` 6 ký tự).
- Nguồn duy nhất: **§14.2-248 bản parent THẬT** (aggregate-248 109.300 B / `a1ce72bd`, 381 dòng, 17 bullet (a)–(q); parent đóng trong main chat lượt 14:26 +07 07/12) + số đếm ADOPTED của parent (q)-248. KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §176 đều là của parent.
- Draft §176 nằm ở `hidden_files/round249-t01/gap176-draft.md` (20.091 B) — nội dung append khớp byte với draft sau khi thay placeholder giờ append. Script append: `hidden_files/round249-t01/append-gap176.py` (fail-closed: từ chối chạy nếu GAP trước append không khớp 1.892.483 B / `d4d7cb17` / 3.225 dòng hoặc đã có §176; **lần chạy đầu fail-closed đúng** — script kiểm đuôi GAP sai chuỗi (`a1ce72bd` — md5 của agg-248 — thay vì đuôi thật của §175 là `3014ee52`), GAP không bị đụng (md5 vẫn `d4d7cb17` trước lần chạy lại; đã sửa chuỗi kiểm đuôi, chạy lại sau gate-check (6b) 08:42:56Z thành công). Lỗi in stdout thẩm mỹ của script: in "APPENDED §176 at 08:42ZZ" (thừa một Z — chỉ ở stdout, nội dung file đúng "08:42Z"). Không có đính chính nào sau append.

## §7. Gate log — 0 vi phạm

Kiểm gate (8 đường marker: `W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round249-t01/W1-ACTIVE`, `hidden_files/round249-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE` + `hidden_files/DECODE-MEASURING` trong repo-1 + kiểm goal hidden_files) trực tiếp TRƯỚC MỖI lần ghi (KHÔNG pipe qua tail/head — bài học F-248-P1-2/3):
- (1) 08:39:47Z — trước khi bắt đầu làm việc — CLEAR.
- (2) 08:40:41Z — trước khi ghi script selfcheck `selfcheck-postboot-249t01.sh` — CLEAR.
- (3) 08:40:52Z — trước khi chạy script selfcheck (ghi file output) — CLEAR.
- (4) 08:42:01Z — trước khi ghi draft GAP §176 — CLEAR.
- (5) 08:42:35Z — trước khi ghi script `append-gap176.py` — CLEAR.
- (6) 08:42:43Z — trước khi append GAP §176 (lần 1 — fail-closed, không ghi) — CLEAR.
- (6b) 08:42:56Z — trước khi chạy lại script append (sau khi sửa chuỗi kiểm đuôi) — CLEAR.
- (7) 08:43:23Z — trước khi ghi LIMITS này — CLEAR (giữa chừng chỉ có 2 lệnh đọc: ls round249-t56 + md5 selfcheck #207/#208 — không ghi gì).
- (8) 08:44:59Z — trước khi ghi `.done` + paths — CLEAR.
- (9) 08:45:06Z — trước khi cập nhật §11/§7 (ghi lại mốc (8)) — CLEAR.

**T01-249: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.** (Khác T01-248: 2 lần ghi trong cửa DECODE S1 do không kiểm gate trước khi sửa nhỏ — bài học đã áp dụng: kiểm gate trước MỌI lần ghi, kể cả sửa nhỏ.)

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND248_LIMITS.md` | 109.300 B, 381 dòng | `a1ce72bd…` | ✓ agg-248 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #31, (q) parent-248 = 31 |
| `docs/PHASE9_ROUND247_LIMITS.md` | 67.431 B, 426 dòng | `3014ee52…` | ✓ agg-247 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #30 |
| `docs/PHASE9_ROUND248_T56_LIMITS.md` | 23.617 B | `3f29f287…` | ✓ T56-248 (POSTBOOT #207 PASS đề xuất; F-248-T56-12 marker đồng thuận +#207) |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.892.483 B, 3.225 dòng | `d4d7cb17…` | ✓ tới §175 |
| `PHASE9_GAP_ANALYSIS.md` (sau append §176) | 1.912.569 B, 3.244 dòng | `9fa56c74…` | ✓ tới §176 (đổi hợp lệ duy nhất trong lượt) |

§14.2-248 bản parent: CÓ trên đĩa (agg-248 109.300 B / `a1ce72bd` — đã đọc trực tiếp §14.2 đầy đủ 17 bullet (a)–(q) trước khi append §176). Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy). Thư mục `hidden_files/round249-parent-verify/` KHÔNG tồn tại (không có kit mạo danh đợt 249 tính đến lúc nộp cờ). File làm việc của T01-248 CÒN trên đĩa ở goal hidden_files (`round248-t01/append-gap175.py`, `gap175-draft.md`, `selfcheck-postboot-248t01.sh`, `selfcheck-postboot-248t01-boot-e6adf81d.txt` — T01-249 đã xác minh trực tiếp; lưu ý nhỏ: file selfcheck nằm TRỰC TIẾP trong `round248-t01/`, không phải trong `smoke/` như LIMITS-248 §3 viết — chỉ lệch đường dẫn prose, nội dung/md5 khớp). T10-249 ĐÃ làm việc (thư mục `round249-t10` có từ ~08:40Z; T10 đang thích ứng script đếm qq248→qq249 — quan sát qua ps, không phải file T01).

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +17,23 s sau btime (đợt 248: +17,13 s; đợt 247: +24,60 s; đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — trong khoảng đã quan sát; userspace 1,789 s (đợt 248: 1,860 s; đợt 247: 3,157 s; đợt 246: 1,734 s; đợt 245: 3,256 s; đợt 244: 1,709 s; đợt 243: 1,864 s; đợt 242: 2,820 s; đợt 241: 1,848 s) — nhất quán với PID1 nhanh như #207.
- Nguồn 8 (§2): starttime 1687 ticks → 07:40:01,87Z, lệch 0,36 s so với `stat /proc/1` 07:40:02,23Z (đợt 248 lệch 0,42 s; đợt 247 lệch 0,26 s; đợt 246 lệch 0,32 s; đợt 245 lệch 0,16 s; đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn.
- Nguồn 6 (§2): bốn lần đọc `/proc/uptime` cách nhau ~2 phút đều tính ngược đúng btime 1796629185 (không lệch giây nào — tốt như các đợt 247/248).
- Đồng hồ tường chạy NHANH **~33 s** (đứng, theo T01-247 §9 — T01-249 không đo lại trong lượt này; bằng chứng phụ: poll cuối của watcher-248 ghi wall 07:40:05Z nhưng reboot 07:39:45Z đã xảy ra — wall 07:40:05Z ≈ true ~07:39:32Z) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Mốc giờ trong LIMITS này đều là giờ tường (wall) trừ khi ghi rõ btime.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal; `/var/log/journal/` chỉ có 1 file `system.journal` 8,0M của #208) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§4) và cho bằng chứng đóng băng #207 (§1), nhưng KHÔNG đủ để đo lại live 12/12 cho #207 (cũng không cần — §1).
- `dmesg` bị chặn quyền trong VM — không kiểm trong lượt này; 12 nguồn còn lại đã đủ.
- Balloon/RAM #208 căng (MemAvailable 221.944 kB, Balloon 5.603.108 kB — ~87% CEIL) — ghi nhận cả hai giá trị kèm mốc giờ, không suy đoán nguyên nhân đơn lần đo (có thể do host điều chỉnh balloon hoặc tiến trình của luồng khác); cả hai đều dưới CEIL 6.443.824 kB. T5-249/T9-249 đối chiếu balloon lúc đo pin #208 nếu thấy dao động tương tự. (Cùng mẫu dao động với #205 ở đợt 247 và #207 ở đợt 248.)
- **4 daemon pid của T9-248 (sampler 12805, live 12806, b2watch 12807, driver 12808) — ĐÃ CHẾT** (kiểm trực tiếp 08:40Z). T9-249 KHÔNG cần kill thêm — bàn giao (m)-248 đã tự thỏa bởi reboot; ghi rõ để T9-249 khỏi kill nhầm pid tái sử dụng. **ENOSPC close-248 08:30Z thuộc T9-249** (chưa chạy trên #207 — reboot 07:39:45Z giết driver trước mốc 08:30Z; nếu chạy thì chạy trên #208).
- Cell trần #208 KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media) — chỉ thay đổi kỳ vọng O8/harness (xem §3) và có thể thay đổi kết quả đo yên/kẹt (T4/T8-249 lưu ý khi so sánh với các đợt trên cell khỏe).
- **Replay trên #208 CHƯA CHẠY lúc đo (boot+~61m)** — GAP §176 append lúc 08:42Z, sau khi T01-249 đã xác nhận replay chưa chạy; append GAP không bị ảnh hưởng bởi replay (GAP là file text, append sau gate CLEAR). Nếu replay #208 chạy muộn trong đợt 249, T56-249/T5-249 ghi rõ mốc (tiền lệ #199/#204/#206).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-249 (POSTBOOT boot mới nếu có) và T01-249 (bằng chứng đóng băng #207 — xem §1).
- dpkg.log #208 (2 dòng, 07:40:32–07:40:33Z) KHÁC mẫu #207 về mốc giờ và số dòng — giải thích được: chưa có replay nào chạy; số dòng sẽ tăng lên 1.519 nếu replay chạy (cùng install set với #205/#206/#207).

## §10. Lưu ý cho T10-249 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 249 KHÔNG tính #189 — chỉ #208 là ứng viên mới).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem T01-247 §4); đề xuất 249 KHÔNG tính #202 — parent quyết ở §14.2-249. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem T01-247 §4); đề xuất 249 KHÔNG tính #203 — parent quyết ở §14.2-249.
- **#206: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng trực tiếp — xem §1); đề xuất 249 KHÔNG tính #206 — **LỆCH SO VỚI BRIEF** (brief giao tiền đề "#207 chỉ đạt 5/12 ở 248" — 5/12 là số của #206, bị gán nhầm cho #207; xem §1/§5). Parent quyết ở §14.2-249.
- **#207: survey 12/12 ĐÃ XONG trong đợt 248 + ĐÃ ĐƯỢC CỘNG vào marker 137** (xem §1) — đề xuất 249 KHÔNG cộng lại (đếm đôi). Parent quyết ở §14.2-249.
- **(m) #207 FINAL + ENOSPC #207 FINAL → T2-249; Replay #207 + pin #207 → T5-249/T9-249; survey #208 12/12 → T01-249 (ĐÃ XONG — 12/12, xem §2); yên #114 → T4-249; N2a lần 51 → P4-249; CA #80 đã phán ở đợt 248 (KHÔNG TÍNH, cf 6 s); T7-249 chỉ ghi nhận, không phán lại; P1-249 ƯU TIÊN CAO: chẩn đoán sâu cấp trajectory + delay preview ~7 frame (parent đã CHẤP NHẬN ở (k)-248) + tracking rẻ hơn (không dùng tìm kiếm 2 tầng blind — tiền lệ 246); P2-249: bob field khi seek (nợ — comb/deint-d05 lật field 0 → 1 giữa 2 lần seek giống hệt nhau, MAE 5,92 → 6,40) + đo lặp [1,2) dày quanh biên t=1,0 s để bắt transient keyframe + kfvol run 2 W1 R biên mỏng 0,0045 dB (theo dõi sát); (m) #56 attempt 88 / Evidence #111 / Blind #88 / EPERM #164 / Hole #44 → T2-249; tree-md5.txt 026738ce (cây mới cho 249); (A) GIỮ; F-243-P2-1 ĐÃ ĐÓNG; PFR lệ pha-1-only GIỮ; T9-249 KHÔNG cần kill 4 daemon pid 12805–12808 (đã chết — xem §4); ENOSPC close-248 08:30Z thuộc T9-249; oversize 6,4 MB chưa quyết; DR VẪN TẮT; mẫu 169,860 kB đợt 210 chưa quyết record-or-not.**
- **GAP §176 ĐÃ APPEND** (xem §6) — T10-249 dùng GAP sau append (1.912.569 B / `9fa56c74`, 3.244 dòng, tới §176).
- **Cell #208 TRẦN lúc đo (replay chưa chạy, boot+~61m; lib 0/6, GST vắng, cache 0, RAM căng MemAvailable 221.944 kB):** T8-249 chạy O8/harness trên #208 KHÔNG kỳ vọng như trên cell khỏe #207 (O8 FULL PASS + harness 6/6 ở 248); nếu WebKit FAIL thì đối chiếu mẫu trần trước khi kết luận hồi quy. POSTBOOT #207 = PASS đã FINAL ở (g)-248 — T56-249 không phán lại; T56-249 phán POSTBOOT #208 (replay chưa chạy lúc T01-249 đo — T56 theo dõi mốc replay nếu chạy muộn).
- **Provenance (cảnh báo lại cho T10-249):** thư mục `hidden_files/round245-parent-verify/` (rr245-count.py + rr245-xcheck.sh) KHÔNG phải của parent — parent KHÔNG có lượt nào trong run 661f01ed; lời tuyên bố "Parent kiểm đếm độc lập... KHỚP T10 toàn bộ" trong handoff lượt cron 00:35 là SAI. Mọi số đếm đợt 248 dùng trong §176 đều lấy từ §14.2-248 bản parent THẬT (agg `a1ce72bd`), không từ kit đó. Không có kit mạo danh mới trong đợt 249 tính đến lúc nộp cờ (không tồn tại thư mục `round249-parent-verify/`).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #207: **12/12 điểm có bằng chứng đóng băng (đo trực tiếp lúc còn sống trong đợt 248, hồ sơ còn trên đĩa — xem §1), ĐÃ ĐƯỢC CỘNG vào marker 137 ở đợt 248 — KHÔNG cộng lại ở 249**. Brief giao tiền đề "#207 chỉ đạt 5/12 ở 248" là SAI (5/12 là số của #206, gán nhầm cho #207). #207 chết 07:39:45Z, sống 8.006 s. Reboot #207→#208 lần 27, 13m45s sau khi parent đóng 248, 56m06s trước khi đợt 249 mở.
- Boot #208: **12/12 nguồn khớp** (btime 1796629185 = 07:39:45Z, boot_id `2f550321-…`); sống 3.366 s lúc mở đợt, ~3.855 s lúc nộp cờ; KHÔNG reboot mới trong đợt 249; cell **TRẦN LÚC ĐO** (lib 0/6 THIẾU, GST vắng hoàn toàn, dpkg.log 2 dòng, /var/log/apt/ không tồn tại, history.log vắng; **cache 0 .deb — mẫu cache-0 thứ 4 sau #196/#201/#202**; Balloon 5.603.108 kB, MemAvailable 221.944 kB; replay CHƯA CHẠY lúc đo boot+~61m; watcher-248 của T56 đã chết cùng reboot — KHÔNG có watcher nào chạy trên #208 lúc này, T56-249 phải spawn watcher-249 mới).
- Marker đề xuất: **137 → 138 (chỉ +#208)** — #207 không cộng lại (đã ở 137); **LỆCH SO VỚI BRIEF** (tiền đề "+#207 5/12" sai — xem §1/§5); T56-249 chưa nộp cờ lúc T01-249 nộp nên đối chiếu chưa thực hiện được; parent quyết ở §14.2-249.
- GAP: **§176 ĐÃ APPEND** (theo §14.2-248 bản parent THẬT); GAP nay **1.912.569 B / `9fa56c74`**, 3.244 dòng, tới §176.
- Gate: (1) 08:39:47Z CLEAR; (2) 08:40:41Z CLEAR; (3) 08:40:52Z CLEAR; (4) 08:42:01Z CLEAR; (5) 08:42:35Z CLEAR; (6) 08:42:43Z CLEAR; (6b) 08:42:56Z CLEAR; (7) 08:43:23Z CLEAR; (8) 08:44:59Z CLEAR (trước khi ghi `.done` + paths — đã ghi sau đó); (9) 08:45:06Z CLEAR (trước khi cập nhật §11/§7 này). **T01-249: 0 lần ghi trong cửa W1/DECODE — 0 vi phạm gate.**
