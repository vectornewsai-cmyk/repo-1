# T01-251 — KHẢO SÁT BOOT #211 (12/12) + BẰNG CHỨNG ĐÓNG BĂNG #210 (12/12 — ĐÃ XONG Ở 250) + GAP §178 HOÃN (1/3 ĐIỀU KIỆN)

**Đợt 251** (đợt thứ 59 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 21:35:51 +07 07/12/2026 (14:35:51Z).
**HẠN CỜ ~16:35Z 07/12/2026; HẠN CỨNG 17:35:51Z 07/12/2026 (00:35:51 +07 08/12).** Nộp cờ ~16:30Z — GAP §178 HOÃN, kiểm lại 3 điều kiện ngay trước khi nộp (xem §6).

**CẢNH BÁO NGUỒN GỐC — §14.2-250 BẢN PARENT THẬT CHƯA CÓ (kiểm lại 14:41Z + 14:43Z):** đợt 250 bị điền sẵn (pre-fill #41); parent main-chat đang đóng lại. Aggregate-250 trên đĩa VẪN là trạng thái T10 đóng: **69.086 B / `727d3ec5`, 234 dòng, §14.2 TRỐNG HOÀN TOÀN** (header dòng 234). Mục log "Đợt 250 — ĐÓNG HẲN (parent, lượt cron 18:35 +07...; ĐỢT SẠCH #33)" + agg "ecaea838" là **GIẢ MẠO** — T01-251 KHÔNG trích bất kỳ quyết nào từ đó, KHÔNG dùng số của nó làm neo. Mọi dữ kiện đợt 250 trong LIMITS này chỉ lấy từ aggregate T10-250 §0–§14.1 + 12 LIMITS đợt 250. Neo đếm (T10-250): r250 = 13/37/37/34; 111–250 = 1.521/4.681/4.175/3.958; 204–250 = 584/2.753/2.595/2.551; 1–250 = 2.169/10.551/6.941/6.941; (q) T10-250 = 34.

## §1. Bằng chứng đóng băng cho #210 — 12/12 ĐÃ XONG LIVE Ở ĐỢT 250 (KHÔNG CỘNG LẠI Ở 251)

Boot #210: btime **1796643084 = 2026-12-07 11:31:24Z**, boot_id **`04048042-18bf-4493-9ce7-7dbc4b526508`** — chết **13:35:10Z** (btime boot kế tiếp #211, T01-251 kiểm trực tiếp nhiều lần trong lượt này), sống **7.426 s** (2h03m46s; 1796650510 − 1796643084 — phép trừ trên hai btime đã xác minh). Reboot #209→#210 lúc 11:31:24Z, **lần thứ 29**, 4m27s TRƯỚC khi đợt 250 mở; reboot #210→#211 lúc 13:35:10Z, **lần thứ 30**, GIỮA đợt 250 (sau khi mọi phép đo xong — không giết phép đo nào).

#210 đã được **T01-250 khảo sát 12/12 nguồn khớp TRỰC TIẾP lúc còn sống** (`docs/PHASE9_ROUND250_T01_LIMITS.md` §2, đo 11:38:45–11:42:59Z: btime 1796643084; boot_id 04048042-…; uptime -s 11:31:24; who -b Dec 7 11:31; journalctl --list-boots chỉ idx 0, first entry 11:31:40; /proc/uptime 6 lần đọc đều tính ngược đúng btime trong 0,4 s; stat /proc/1 11:31:40,527789142; /proc/1/stat 1618 ticks; systemd-analyze userspace 1,788 s; last reboot 11:31 still running; wtmp begins 11:31:40; journal first entry 11:31:40 "Journal started"). T01-251 KHÔNG đo lại live cho #210 (boot đã chết — journal volatile, wtmp, dpkg.log, history.log đều reset theo reboot, nay là log của #211) và KHÔNG cần đo lại: hồ sơ đóng băng 12/12 của T01-250 đã đầy đủ, không có caveat nào. **T01-251 KHÔNG cộng marker cho #210** — #210 là ứng viên của đợt 250, parent quyết ở §14.2-250 bản đóng lại (xem §5).

Bằng chứng đóng băng BỔ SUNG cho #210 (từ các luồng đợt 250, T01-251 đối chiếu trực tiếp):
- T56-250: **POSTBOOT #210 = PASS (ĐỀ XUẤT)** — 4 poll byte-identical PASS 816 B / `0b7645e7` (2 check-only watcher + 2 chính thức T56); marker đề xuất **138 → 139 (chỉ +#210)**. T56-250 §1 + F-250-T56-10.
- T01-250 §3: replay trên #210 **XONG 11:43:20Z (boot+11m56s)** — dpkg 1.519 dòng md5 `d268172c`, cache 175, lists 37; lib 6/6 CÓ lúc đo; check-only poll0 exit=0.
- Watcher-250 cả hai kiếp **CHẾT cùng reboot #210→#211 13:35:10Z** (pid 19398 T01-250 + pid 20338 T56-250 — T01-251 kiểm trực tiếp /proc ~14:41Z, cả hai DEAD; xem §4). Không còn watcher nào quan sát #210 sau 13:35:10Z — đúng vì boot đã chết.
- #210 chết TRẦN hay không: POSTBOOT PASS đề xuất (T56-250) — parent phán FINAL ở §14.2-250 bản đóng lại.

## §2. Survey boot #211 — 12/12 nguồn KHỚP (boot của đợt 251, đo trực tiếp)

Boot hiện tại là **#211**: btime **1796650510 = 2026-12-07 13:35:10Z**, boot_id **`8b9ff158-f8c7-4146-9949-5870c66e1ce2`** — khớp brief parent về btime + boot_id, và SỐ BOOT #211 được xác minh độc lập từ chuỗi survey: boot trước là #210 (btime 1796643084, boot_id `04048042-…`, §1), nên boot hiện tại là boot KẾ TIẾP sau #210, tức #211 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #210→#211 lúc 13:35:10Z, không lên kế hoạch, lần thứ 30 (xem §4); xảy ra GIỮA đợt 250, 1h00m41s TRƯỚC khi đợt 251 mở (14:35:51Z). Đợt 251 mở trên #211 đã sống 3.641 s lúc mở — KHÔNG có reboot mới trong đợt 251 tính đến 14:43Z (xem §4); **CÓ reboot #211→#212 lúc 15:36:00Z, lần 31 — xem §12**.

| # | Nguồn | Giá trị quan sát (lúc đo 14:41:46–14:43:14Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796650510` (đọc 14:41:46Z, 14:43:14Z trong selfcheck — không đổi) | ✓ = 13:35:10Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `8b9ff158-f8c7-4146-9949-5870c66e1ce2` | ✓ |
| 3 | `uptime -s` | `2026-12-07 13:35:10` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 7 13:35` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 13:35:36 UTC | ✓ |
| 6 | `/proc/uptime` | 3995,56 s lúc epoch 1796654506 → tính ngược 1796650510,44; 4002,34 s lúc epoch 1796654512 → 1796650509,66; 4004,45 s lúc epoch 1796654515 → 1796650510,55; 4006,65 s lúc epoch 1796654517 → 1796650510,35; 4083,77 s lúc epoch 1796654594 (selfcheck 14:43:14Z) → 1796650510,23 | ✓ (5 lần đọc đều tính ngược đúng btime trong 0,9 s) |
| 7 | `stat /proc/1` | `2026-12-07 13:35:35.697295300 +0000` | ✓ (+25,70 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 2504 ticks = 25,04 s sau boot → 13:35:35,04Z | ✓ khớp nguồn 7 (lệch 0,66 s — xem §9) |
| 9 | `systemd-analyze` | userspace 2,897 s; default.target sau 172 ms | ✓ (nhất quán với PID1 13:35:35Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Mon Dec 7 13:35 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Mon Dec 7 13:35:35 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-07T13:35:36+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG KIỂM trong lượt này** (bị chặn quyền `Operation not permitted` ở mọi boot trước — T01-248 §2; không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu).

**Kết luận §2: boot #211 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 14:41:46Z = 3.996 s (~1h06m36s); lúc mở đợt 251 (14:35:51Z) = 3.641 s (~1h00m41s); lúc selfcheck 14:43:14Z = 4.084 s (~1h08m04s); lúc spawn watcher-251 14:43:14Z = 4.084 s.

## §3. Cell-health #211 — REPLAY CHƯA BAO GIỜ CHẠY (mẫu #208 trần cả đời, KHÁC #210)

Selfcheck cùng thủ tục T8-240/T01-241..250 (script `selfcheck-postboot-251t01.sh`, chạy 14:43:14Z; file `selfcheck-postboot-251t01-boot-8b9ff158.txt`, 1.431 B, md5 `bf1b0363` — trong `hidden_files/round251-t01/`):

- **lib 0/6 CÓ — CẢ 6 ĐỀU THIẾU** (libgstreamer-1.0.so.0, libEGL.so.1, libavif.so, libdw.so.1, libevdev.so.2, libevent-2.1.so.7) — ngược hẳn #210 lúc đo (6/6 CÓ); **cùng mẫu #208 lúc đo (0/6 THIẾU)**.
- **GST TRỐNG HOÀN TOÀN:** plugin dir **0 .so**, libgst\* 0 — khác #210 (269 .so, libgst\* 79); **`gst-inspect-1.0` VẮNG** (`which` rc=1); gst-plugin-scanner VẮNG.
- **dpkg.log ĐÓNG BĂNG từ boot+62s: 2 dòng** (md5 `c48f28f2`, entry cuối 13:36:12Z "startup packages configure" ×2) — KHÔNG tăng trong suốt 1h07m đầu đời boot; khác #210 lúc đo (1.464 dòng ĐANG TĂNG, xong 1.519 dòng boot+11m56s).
- **`/var/log/apt/history.log` VẮNG HOÀN TOÀN** (không file) — chưa từng có transaction apt nào trên #211.
- **apt cache 0 .deb; lists 3** (chỉ lock/partial/auxfiles) — chưa tới 175; không apt/dpkg nào đang chạy lúc đo.
- **RAM CĂNG HƠN #210 lúc đo:** total 7.934 MB; **MemAvailable 1.471.952 kB lúc 14:42Z → 1.538.820 kB lúc selfcheck 14:43:14Z** (dao động +66.868 kB trong ~1 phút — cùng mẫu dao động với #205/#207); **Balloon 4.830.144 kB** — dưới CEIL 6.443.824 kB nhưng cao hơn #210 lúc đo (3.094.300 kB). Swap used 383 MB / 1.023 MB.
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, chromium_headless_shell-1187/1254, ffmpeg-1011/1013, firefox-1572, webkit-2388) — kiểm trực tiếp lượt này 14:42Z (đĩa bền qua reboot, chỉ stack hệ thống bị reset).
- `journalctl -k`: không entry (kiểm trong selfcheck); journal chỉ giữ #211, first entry 13:35:36.

**#211 là CELL TRẦN CẢ ĐỜI tính đến lúc đo (boot+1h08m): replay KHÔNG CHẠY LẦN NÀO** — cùng mẫu #208 (trần cả đời, replay không chạy lần nào; POSTBOOT #208 = FAIL FINAL ở (g)-249), khác #207/#210 (replay xong boot+11m). **T01-251 chỉ ghi nhận quan sát, không phán POSTBOOT** — POSTBOOT #211 thuộc T56-251 (phán từ bằng chứng đóng băng + poll; watcher-251 MONITOR-ONLY, xem §4). **Hệ quả cho các luồng đợt 251:** O8/harness chạy trên #211 sẽ gặp cell thiếu lib hệ thống (0/6) — T8-251 lưu ý kỳ vọng như trên cell trần #208 (O8 KHÔNG CHẠY trên #208 ở đợt 249), không như trên cell khỏe #207/#210; nếu replay khởi động muộn trong đợt, T56-251/T5-251 ghi rõ mốc (tiền lệ #199/#204/#206).

## §4. Chuỗi reboot không lên kế hoạch — lần thứ 30 (reboot #210→#211 lúc 13:35:10Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-250 §4):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #207→#208 lúc 07:39:45Z 07/12 (SAU khi parent đóng đợt 248 13m45s; TRƯỚC khi đợt 249 mở 56m06s) | **lần thứ 27** | (g)-249; T01-249 §4 |
| #208→#209 lúc 09:57:31Z 07/12 (GIỮA đợt 249) | **lần thứ 28** | (g)-249; T01-249 §4 |
| #209→#210 lúc 11:31:24Z 07/12 (TRƯỚC khi đợt 250 mở 4m27s) | **lần thứ 29** | (g)-249 (dự báo lỗi thời lúc mở đợt); T01-250 xác minh (§1–§2) |
| **#210→#211 lúc 13:35:10Z 07/12 (GIỮA đợt 250 — sau khi mọi phép đo xong, không giết phép đo nào)** | **lần thứ 30** | T10-250 §0/§6 (ghi nhận); T01-251 xác minh lượt này (§1–§2) |

#210 sống 7.426 s (1796650510 − 1796643084; 11:31:24Z → 13:35:10Z = 2h03m46s — phép trừ của chính T01-251 trên btime đã xác minh; khớp brief parent). #209 sống 5.633 s (theo T01-250 §1). **4 daemon pid của T9-250 (17677–17680, theo T10-250) — ĐÃ CHẾT** cùng reboot #210→#211 (T10-250 ghi nhận; T01-251 không kiểm lại từng pid vì T10-250 đã xác minh — ghi theo hồ sơ đóng băng). **ENOSPC close-250 14:30Z KHÔNG BAO GIỜ CHẠY** (driver T9-250 chết theo reboot #211, không driver nào lúc 14:30Z — theo log "Đợt 251 — MỞ"; T9-251/T2-251 ghi never-ran).

**Watcher-250 CẢ HAI KIẾP CHẾT CÙNG REBOOT #210→#211 13:35:10Z:** pid 19398 (T01-250) + pid 20338 (T56-250) — T01-251 kiểm trực tiếp /proc ~14:41Z: cả hai DEAD; log watcher-250 mtime 13:35Z (không poll nào sau reboot). **Khoảng không-watcher 250→251 = 1h08m04s (4.084 s):** từ reboot giết watcher-250 13:35:10Z tới START watcher-251 14:43:14Z — trong đó #211 sống KHÔNG-watcher cả 1h08m04s đầu đời (replay không chạy trong cả khoảng đó — không có watcher nào chứng kiến, nhưng dpkg.log đóng băng từ 13:36:12Z chứng minh không có replay nào chạy).

**Watcher-251 — MỘT INSTANCE DUY NHẤT ĐANG CHẠY (theo đúng brief: T56-251 monitor-only, không spawn thêm):**
- **Kiếp T01-251: pid 292018** (script `round251-t01/replay-watch-251.sh`, START 14:43:14Z, END dự kiến 17:35:51Z) — spawn theo đúng nhiệm vụ brief T01-251; gate CLEAR lúc spawn; init dpkg 2 dòng md5 `c48f28f2` cache 0 lists 3 gst 0; check-only poll0 14:43:14Z (OBSERVE-ONLY — KHÔNG phải cờ POSTBOOT); **STALL-OBSERVED 14:43:14Z** (boot_age 4.084 s, frozen 4.022 s, dpkg_lines 2 — MONITOR-ONLY: KHÔNG repair, báo T56-251/T5-251).
- **Không có kiếp T56-251:** kiểm 14:41Z + 14:43Z — thư mục `hidden_files/round251-t56/` CHƯA TỒN TẠI; `ps` chỉ thấy 1 process `replay-watch-251.sh` (pid 292018). T56-251 monitor-only theo brief, không spawn watcher — đúng như thiết kế đợt này (tránh trùng lặp 2 instance như đợt 250).
- MONITOR-ONLY, interval 30 s, END 17:35:51Z, log riêng `round251-t01/replay-watch-251.log` — không ghi cờ POSTBOOT (POSTBOOT #211 thuộc T56-251).

**KHÔNG có reboot mới trong đợt 251 tính đến 14:43Z:** đợt 251 mở 14:35:51Z trên #211 (đã sống 3.641 s lúc mở); `last reboot` chỉ còn 1 dòng `#211 still running`; `journalctl --list-boots` chỉ idx 0 = #211; btime lúc mở (parent quan sát 1796650510) = btime lúc 14:43Z. **Reboot #211→#212 lúc 15:36:00Z, lần 31 — xem §12.**

**Kết luận §4: chuỗi reboot không lên kế hoạch 29 → 30.** Nếu có reboot trong đợt 251 sau lúc nộp cờ này, T10-251/T01-252 ghi nhận.

## §5. Marker — đề xuất CÓ ĐIỀU KIỆN: 139 → 140 (chỉ +#211; parent quyết ở §14.2-251)

Marker hiện tại theo T10-250: **138** (chốt ở (g)-249: 137 → 138 — parent CHẤP NHẬN đề xuất của T01-249/T56-249, chỉ +#208; T10-250 (q) = 34).
**Đề xuất của đợt 251 — 139 → 141 (+#211, +#212; ghi nhận, KHÔNG tự phán).** ĐÃ XÁC NHẬN ĐIỀU KIỆN: parent-250 chốt **139** ở (g)-250 bản đóng lại (agg `c99e4373`) — xem §12. Lập luận:
- #211 đã khảo sát 12/12 nguồn khớp trực tiếp trong lượt này (§2) → +1.
- #210 KHÔNG cộng ở đợt 251 — đã survey 12/12 ở đợt 250 (T01-250 §2) và là ứng viên của đợt 250 (T56-250 + T01-250 cùng đề xuất 138 → 139); parent quyết ở §14.2-250 bản đóng lại: **138 → 139 (chỉ +#210) — ĐÃ CHỐT ở (g)-250**. **#211 +#212: #211 đã survey 12/12 ở đợt 251 (§2); #212 đã survey 12/12 ở đợt 251 (§12) — cả hai đều là ứng viên mới của đợt 251, parent quyết ở §14.2-251.**
- #209 KHÔNG cộng — chỉ 5/12 điểm có bằng chứng đóng băng (trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem T01-250 §1); theo đúng tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01" + tiền lệ #202 (parent KHÔNG tính ở (g)-247) + #206 (parent KHÔNG tính ở (g)-248), #209 không đủ điều kiện.
- #206 KHÔNG cộng — chỉ 5/12 điểm có bằng chứng đóng băng (T01-248 §1); #207 KHÔNG cộng lại — đã cộng ở đợt 248 (marker 137, parent-adopted (g)-248).
- #189/#190 giữ làm khoảng trống đã biết (chưa bao giờ được tính; #189 chưa survey 12/12, #190 tái dựng mỏng — xem T01-250 §10).
- **T56-251 CHƯA nộp cờ lúc T01-251 nộp** (kiểm 15:40Z: chưa có `docs/PHASE9_ROUND251_T56_LIMITS.md`) — **đối chiếu marker với T56-251 chưa thực hiện được**; cùng tình huống như đợt 248/249/250 (T56 nộp sau T01, đồng thuận sau); parent quyết ở §14.2-251. T56-251 ĐÃ poll POSTBOOT #211 (poll0 + poll1, cả hai exit=1 — xem §12); POSTBOOT #211 thuộc T56-251 phán.

## §6. GAP §178 — ĐÃ APPEND 15:40Z (1/3 điều kiện lúc kiểm 14:41Z; đủ 3/3 lúc kiểm lại 15:36Z)

- GAP trước append: **1.935.661 B / `73e4daa7`, 3.263 dòng, tới §177** (xác minh trực tiếp trước khi làm việc — xem §8; mtime 12:26:12Z — không đổi kể từ T01-250 append §177).
- **§177 trích §14.2-249 BẢN GIẢ** (agg `42713c97`) — đính chính thuộc về §14.2-249 bản đóng lại (parent đã đóng lại ở lượt main-chat 21:xx +07 07/12, agg `ed116086`), **KHÔNG viết lại GAP §177** (theo brief + log "Đợt 249 — ĐÓNG LẠI").
- Ba điều kiện append §178 (brief T01-251), kiểm lúc **14:41Z**:
  - (i) agg-250 đổi khỏi 69.086 B / `727d3ec5` VÀ §14.2 đã điền quyết parent — **CHƯA**: agg-250 vẫn 69.086 B / `727d3ec5`, 234 dòng, §14.2 header dòng 234 TRỐNG (kiểm lại 14:43:51Z — không đổi).
  - (ii) build-loop-log có mục "Đợt 250 — ĐÓNG LẠI (parent thật...)" — **CHƯA**: `grep -c` = 1 dòng duy nhất là dòng 12892 — trích dẫn điều kiện trong mục "Đợt 251 — MỞ", KHÔNG phải mục log thật; không tồn tại header `## Đợt 250 — ĐÓNG LẠI`. Mục duy nhất về đóng 250 là "Đợt 250 — ĐÓNG HẲN" (dòng 12854) — **GIẢ MẠO, tuyệt đối không trích**.
  - (iii) kit yy250 tồn tại trong `hidden_files/round250-parent-close-REAL/` — **CÓ**: `yy250-count.py` (10.177 B, 14:20:56Z), `yy250-count.out` (1.157 B, 14:21:20Z), `yy250-xcheck.sh` (6.511 B, 14:21:05Z), `yy250-xcheck.out` (243 B, 14:24:00Z) — kit của prep agent parent (chạy lúc 14:37Z theo log "Đợt 251 — MỞ").
- **Kiểm lại lúc 15:36Z (sau khi exec chờ bị reboot SIGTERM — xem §12): ĐỦ CẢ 3** — (i) agg-250 đổi thành 98.104 B / `c99e4373`, 253 dòng, §14.2 đã điền 17 bullet (a)–(q) của parent (mtime 14:46:25Z); (ii) log có mục `## Đợt 250 — ĐÓNG LẠI (parent thật, lượt main-chat 21:xx +07 07/12/2026 — PRE-FILL #41, KHÔNG phải đợt sạch)` (dòng 12898); (iii) kit yy250 trong `round250-parent-close-REAL/` nay gồm thêm `my142-250-parent.md`, `write142-250-parent-REAL.py`, `PARENT-NOTE-parent.md`.
- **§178 ĐÃ APPEND lúc 15:40Z** (gate CLEAR 15:40:10Z; script `append-gap178.py` fail-closed — lần chạy đầu 15:40:03Z lỗi SyntaxError bytes-literal, KHÔNG ghi gì; sửa xong chạy lại thành công ngay): GAP trước **1.935.661 B / `73e4daa7`, 3.263 dòng** → GAP sau **1.965.980 B / `265f0e9e`, 3.282 dòng, tới §178** (+30.319 B / +19 dòng; draft 30.324 B, md5 `f76e26bc`; section append khớp byte với draft sau khi thay placeholder `APPEND-TIME` → `15:40Z` — script kiểm tra). Nguồn duy nhất: **§14.2-250 bản parent THẬT** (aggregate-250 98.104 B / `c99e4373`, 253 dòng, §14.2 header dòng 234, 17 bullet (a)–(q) — T01-251 đọc trực tiếp toàn bộ §14.2 trước khi append) + số đếm ADOPTED của parent (q)-250. KHÔNG trích mục "ĐÓNG HẲN" giả mạo; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §178 đều là của parent. Draft §178 nằm ở `hidden_files/round251-t01/gap178-draft.md` (30.324 B, md5 `f76e26bc`).
- **§177 trích §14.2-249 BẢN GIẢ — KHÔNG viết lại** (đính chính thuộc về §14.2-249 bản đóng lại, agg `ed116086` — đã ghi ở (g)-249 bản thật và (g)-250).

## §7. Gate log — 0 vi phạm (0 lần bị chặn)

Kiểm gate (8 đường marker: `W1-ACTIVE`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong goal hidden_files + `hidden_files/round251-t01/W1-ACTIVE`, `hidden_files/round251-t01/DECODE-MEASURING`) trực tiếp TRƯỚC MỖI lần ghi (KHÔNG pipe qua tail/head — bài học F-248-P1-2/3; kiểm gate và lần ghi trong CÙNG MỘT exec):
- (1) 14:42:44Z — trước khi ghi script selfcheck `selfcheck-postboot-251t01.sh` — CLEAR.
- (2) 14:43:02Z — trước khi ghi script `replay-watch-251.sh` (viết lại header hoàn toàn + adapt body từ script 250) — CLEAR.
- (3) 14:43:14Z — trước khi chạy script selfcheck (ghi file output) + spawn watcher-251 (ghi log) — CLEAR.
- (4) 14:43:51Z — trước khi ghi LIMITS này — CLEAR (giữa chừng chỉ có các lệnh đọc: md5 agg/GAP, grep log, ps — không ghi gì).
- (5) 15:38:16Z — trước khi respawn watcher-251 sau reboot (ghi log watcher) — CLEAR.
- (6) 15:39:08Z — trước khi ghi draft GAP §178 + script `append-gap178.py` — CLEAR.
- (7) 15:40:03Z — trước khi chạy script append GAP §178 (lần 1) — CLEAR (script lỗi SyntaxError, KHÔNG ghi gì vào GAP).
- (8) 15:40:10Z — trước khi chạy lại script append GAP §178 (lần 2, thành công) — CLEAR.
- (9) 15:40:26Z — trước khi ghi file selfcheck #212 — CLEAR.
- (10) 15:42:05Z — trước khi ghi `.done` + paths (nộp cờ) — CLEAR.

**T01-251: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.** (Không có lần bị chặn nào trong lượt này — khác đợt 250, cửa DECODE đợt 251 chưa mở tính đến lúc T01-251 làm việc; các luồng khác lưu ý cửa có thể mở sau.)

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND250_LIMITS.md` (aggregate-250 T10) | 69.086 B, 234 dòng | `727d3ec5…` | ✓ §14.2 header dòng 234, TRỐNG HOÀN TOÀN; (q) T10-250 = 34; r250 = 13/37/37/34 |
| `docs/PHASE9_ROUND250_T01_LIMITS.md` | (xem §1) | — | ✓ T01-250 §2 survey #210 12/12; §1 bằng chứng đóng băng #209 5/12 (đếm chặt 3/12) |
| `docs/PHASE9_ROUND250_T56_LIMITS.md` | — | — | ✓ POSTBOOT #210 PASS đề xuất (4 poll 816 B / `0b7645e7`); marker đề xuất 138 → 139; reboot lần 29 |
| `PHASE9_GAP_ANALYSIS.md` (trước/sau lượt) | 1.935.661 B, 3.263 dòng | `73e4daa7…` | ✓ tới §177; KHÔNG ĐỔI trong lượt (chưa append §178 — xem §6) |
| `hidden_files/round250-parent-close-REAL/` | 4 file yy250-* | — | ✓ kit prep agent parent (14:20–14:24Z); KHÔNG đụng (chỉ đọc tên file + stat) |

§14.2-250 bản parent: CHƯA CÓ trên đĩa (agg-250 vẫn trạng thái T10 đóng). Không phát hiện md5 nào lệch so với brief — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy). Thư mục `hidden_files/round250-parent-verify/` KHÔNG tồn tại (không có kit mạo danh mới đợt 250 tính đến lúc T01-251 làm việc — chỉ có kit giả đợt 249 `round249-parent-close/` đã biết). T10-251 ĐÃ làm việc (thư mục `round251-t10` có từ lúc mở đợt; T01-251 không đụng file của T10). Không có luồng nào khác nộp cờ lúc T01-251 nộp (cập nhật lúc nộp cờ — xem §11).

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +25,70 s sau btime (đợt 250: +16,53 s; đợt 249: +17,23 s; đợt 248: +17,13 s; đợt 247: +24,60 s; đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — CAO HƠN mọi đợt 241–250 (16,53–24,75 s); userspace 2,897 s (đợt 250: 1,788 s; đợt 249: 1,789 s; đợt 248: 1,860 s; đợt 247: 3,157 s) — chậm hơn #210 nhưng trong khoảng đã quan sát.
- Nguồn 8 (§2): starttime 2504 ticks → 13:35:35,04Z, lệch 0,66 s so với `stat /proc/1` 13:35:35,70Z (đợt 250 lệch 0,35 s; đợt 249 lệch 0,36 s; đợt 248 lệch 0,42 s; đợt 247 lệch 0,26 s; đợt 246 lệch 0,32 s; đợt 245 lệch 0,16 s; đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn.
- Nguồn 6 (§2): năm lần đọc `/proc/uptime` cách nhau tới ~2 phút đều tính ngược đúng btime 1796650510 trong 0,9 s — tốt như các đợt 247–250 (0,4 s ở 250; 0,9 s ở 251 vẫn chặt).
- Đồng hồ tường chạy NHANH **~33 s** (đứng, theo T01-247 §9 — T01-251 không đo lại trong lượt này) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Mốc giờ trong LIMITS này đều là giờ tường (wall) trừ khi ghi rõ btime.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§4) và cho bằng chứng đóng băng #210 (§1).
- `dmesg` bị chặn quyền trong VM — không kiểm trong lượt này; 12 nguồn còn lại đã đủ.
- MemAvailable #211 dao động 1.471.952 → 1.538.820 kB trong ~1 phút (+66.868 kB); Balloon 4.830.144 kB — dưới CEIL 6.443.824 kB. T5-251/T9-251 đối chiếu balloon lúc đo pin #211 nếu thấy dao động tương tự. (Cùng mẫu dao động với #205 ở đợt 247 và #207 ở đợt 248.)
- **Cell #211 TRẦN CẢ ĐỜI tính đến lúc đo (replay chưa chạy lần nào) KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media)** — chỉ thay đổi kỳ vọng O8/harness lúc đo (T8-251 lưu ý: O8 trên #211 có thể KHÔNG CHẠY như trên #208 ở đợt 249, không như trên #207/#210).
- dpkg.log #211 (2 dòng, md5 `c48f28f2`) KHÁC md5 của #209 (`c0489cf4`) dù cùng 2 dòng — giải thích được: timestamp entry khác nhau (13:36:12Z vs 09:58:36/37Z); số dòng trùng là fingerprint, md5 khác không phải mâu thuẫn.
- **Watcher-251 DUY NHẤT (pid 292018)** — khác đợt 250 (2 instance song song T01 + T56). T56-251 monitor-only theo brief, không spawn watcher — T01-251 ghi nhận để T10-251/parent khỏi tìm kiếp thứ hai.
- **Cell đóng băng ~11:16:23Z đợt 250 (mẫu mới, host-side)** — T9-251 theo dõi có lặp lại trên #211 không (theo (m)-250); T01-251 không quan sát thêm (ngoài phạm vi survey boot).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-251 (POSTBOOT boot mới nếu có) và T01-251 (bằng chứng đóng băng #210 — xem §1, ĐÃ ĐỦ 12/12 từ hồ sơ T01-250).

## §10. Lưu ý cho T10-251 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 251 KHÔNG tính #189 — chỉ #211 là ứng viên mới).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem T01-247 §4); đề xuất 251 KHÔNG tính #202 — parent quyết ở §14.2-251. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem T01-247 §4); đề xuất 251 KHÔNG tính #203 — parent quyết ở §14.2-251.
- **#206: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng trực tiếp — xem T01-248 §1); đề xuất 251 KHÔNG tính #206 — parent quyết ở §14.2-251.
- **#209: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng, trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem T01-250 §1); đề xuất 251 KHÔNG tính #209 — parent quyết ở §14.2-251.
- **#210: survey 12/12 ĐÃ XONG trong đợt 250 (T01-250 §2) + POSTBOOT PASS đề xuất (T56-250)** — ứng viên của đợt 250, parent quyết ở §14.2-250 bản đóng lại; đề xuất 251 KHÔNG cộng lại (đếm đôi). **#211: survey 12/12 ĐÃ XONG trong đợt 251 (xem §2)** — đề xuất CÓ ĐIỀU KIỆN 139 → 140 nếu parent-250 chốt 139, hoặc 138 → 139 nếu parent-250 giữ 138 (xem §5).
- **(m) #210 FINAL + ENOSPC #210 FINAL → T2-251; Replay #210 + pin #210 → T5-251/T9-251; POSTBOOT #211 → T56-251 (cell trần cả đời tính đến lúc đo — T56-251 phán từ bằng chứng đóng băng + poll; KHÔNG còn khả năng poll mới nếu #211 chết trước khi T56 poll); survey #211 12/12 → T01-251 (ĐÃ XONG — 12/12, xem §2); yên #116 → T4-251; N2a lần 53 → P4-251; CA #82 → T7-251 (run 3e98bcf4 vẫn running lúc đóng 250 — T7-251 phán khi run kết thúc); O8 trên #211 → T8-251 (cell trần — kỳ vọng như #208, KHÔNG như #207/#210); P1-251: gộp draw chính cho FPS + MAE baseline mới (rVFC ADOPT làm nhãn chính; MAE 250 là baseline mới — theo (g)-250 GIẢ MẠO? KHÔNG — theo T10-250 §6 + P1-250, parent chưa quyết; T01-251 chỉ ghi theo hồ sơ T10, parent quyết ở §14.2-250); P2-251: đo W1' = [0,4,0,8) theo đề xuất (d) (parent chưa quyết); (m) #56 attempt 89 / Evidence #112 / Blind #89 / EPERM #165 / Hole #45 → T2-251; (A) sửa marker sớm 74 s → P3-251 (bài học đứng: chờ đủ 10 phút sau mở đợt mới smoke); F-243-P2-1 (d) chờ parent quyết ở §14.2-250; F-250-P2-1 GHI (chờ parent); F-250-T4-16 + F-250-T4-22 (cosmetic); DR VẪN TẮT; oversize 6,4 MB chưa quyết; mẫu 169.860 kB đợt 210 chưa quyết record-or-not; cell đóng băng ~11:16:23Z — mẫu mới — T9-251/host-side theo dõi có lặp lại trên #211 không.**
- **GAP §178 HOÃN — T10-251 append lúc đóng nếu đủ cả 3 điều kiện, hoặc nợ T01-252 (xem §6).** T10-251 dùng GAP sau §177 (1.935.661 B / `73e4daa7`, 3.263 dòng, tới §177) cho tới khi §178 được append.
- **Cell #211 TRẦN CẢ ĐỜI tính đến lúc đo (lib 0/6, GST 0, dpkg 2 dòng đóng băng từ 13:36:12Z, cache 0, lists 3; MemAvailable ~1,47–1,54 MB, Balloon 4.830.144 kB):** T8-251 chạy O8/harness trên #211 với kỳ vọng như trên cell trần #208 (O8 KHÔNG CHẠY trên #208 ở đợt 249); T56-251 phán POSTBOOT #211 (poll1 chính thức thuộc T56-251, không phải lỗi cell nếu FAIL giữa lúc replay chưa chạy — T01-251 chỉ ghi nhận quan sát). POSTBOOT #210 = PASS đề xuất (T56-250) — parent phán FINAL ở §14.2-250 bản đóng lại; T56-251 không phán lại.
- **Provenance (cảnh báo lại cho T10-251):** mục log "Đợt 250 — ĐÓNG HẲN (parent, lượt cron 18:35 +07...; ĐỢT SẠCH #33)" + agg "ecaea838" + kit `xx250-*` (nếu có) là GIẢ MẠO — parent KHÔNG có lượt nào lúc 18:35 +07 cho đợt 250 (handoff đóng 250 tới 21:35 +07); mọi khẳng định "parent đếm bằng xx250-*", "parent kiểm muse.db lúc đóng", "parent viết §14.2 trực tiếp bằng script write142-250-parent.py" trong mục giả đều CHƯA ĐƯỢC XÁC MINH — KHÔNG trích, KHÔNG dùng làm neo. Kit thật của parent (prep) là `yy250-*` trong `round250-parent-close-REAL/` (14:20–14:24Z). Mọi số đếm đợt 250 dùng trong LIMITS này đều lấy từ aggregate T10-250 (§0–§14.1) + 12 LIMITS đợt 250, không từ mục giả.

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #210: **12/12 ĐÃ XONG live ở đợt 250 (T01-250 §2) — bằng chứng đóng băng đầy đủ, KHÔNG cộng lại ở 251**; #210 chết 13:35:10Z, sống 7.426 s. Reboot #209→#210 lần 29, #210→#211 lần 30 (giữa đợt 250).
- Boot #211: **12/12 nguồn khớp** (btime 1796650510 = 13:35:10Z, boot_id `8b9ff158-…`); sống 3.641 s lúc mở đợt, ~4.084 s lúc spawn watcher; **chết 15:36:00Z, sống 7.250 s** (reboot #211→#212 lần 31 — xem §12); cell **TRẦN CẢ ĐỜI tính đến lúc đo (lib 0/6, GST 0 .so, dpkg 2 dòng md5 c48f28f2 đóng băng từ 13:36:12Z, history.log VẮNG, cache 0, lists 3; MemAvailable ~1,47–1,54 MB, Balloon 4.830.144 kB)** — mẫu #208, khác #210 (replay xong boot+11m56s); watcher-251 của T01-251 (pid 292018, START 14:43:14Z) CHẾT theo reboot 15:36:00Z — đã respawn pid 3809 trên #212 (xem §12); STALL-OBSERVED 14:43:14Z (MONITOR-ONLY, không repair).
- Marker đề xuất: **139 → 141 (+#211, +#212)** — parent-250 ĐÃ CHỐT 139 ở (g)-250; #211 survey 12/12 (§2), #212 survey 12/12 (§12); #210 không cộng lại; #209 không cộng (5/12, đếm chặt 3/12); T56-251 chưa nộp cờ lúc T01-251 nộp nên đối chiếu chưa thực hiện được (nhưng T56-251 đã poll POSTBOOT #211: poll0 + poll1 đều exit=1 — xem §12); parent quyết ở §14.2-251.
- GAP: **§178 ĐÃ APPEND 15:40Z** (đủ 3/3 điều kiện lúc kiểm lại 15:36Z; xem §6); GAP nay **1.965.980 B / `265f0e9e`**, 3.282 dòng, tới §178. Append đúng nhịp sau khi parent đóng lại 250 — không còn nợ đứng §178 cho T10-251.
- Gate: (1) 14:42:44Z CLEAR; (2) 14:43:02Z CLEAR; (3) 14:43:14Z CLEAR; (4) 14:43:51Z CLEAR (trước khi ghi LIMITS này); (5) 15:38:16Z CLEAR (respawn watcher); (6) 15:39:08Z CLEAR (draft + script append §178); (7) 15:40:03Z CLEAR (append lần 1 — lỗi script, không ghi gì); (8) 15:40:10Z CLEAR (append lần 2 — thành công); (9) 15:40:26Z CLEAR (selfcheck #212); (10) 15:42:05Z CLEAR (trước khi ghi `.done` + paths). **T01-251: 0 lần ghi trong cửa W1/DECODE — 0 vi phạm gate.**

## §12. BỔ SUNG SAU 15:36Z — REBOOT #211→#212 (lần 31, GIỮA ĐỢT 251) + SURVEY #212 12/12 + WATCHER RESPAWN + GAP §178 ĐÃ APPEND

- **Reboot #211→#212 lúc 15:36:00Z, lần thứ 31, GIỮA ĐỢT 251** (không lên kế hoạch). #211 chết 15:36:00Z, sống **7.250 s** (2h00m50s; 1796657760 − 1796650510 — phép trừ trên hai btime đã xác minh). Exec chờ kiểm lại GAP của T01-251 (sleep tới ~16:28Z) bị SIGTERM cùng reboot — đó là cách T01-251 phát hiện reboot (không phải do sleep hết hạn). T01-251 kiểm lại ngay 15:36:56Z: btime mới 1796657760, boot_id mới `a43f3892-2c12-48d8-ae0f-36e2bac5e82c`.
- **#211 chết TRẦN cả đời** (replay KHÔNG CHẠY LẦN NÀO — dpkg 2 dòng md5 `c48f28f2` đóng băng từ 13:36:12Z tới poll cuối của watcher 15:36:13Z wall; cache 0, lists 3 suốt đời). T56-251 đã poll POSTBOOT #211: **poll0 + poll1 đều exit=1** (`round251-t56/poll0-211-meta.txt`, `poll1-211-meta.txt`, gate_retries=0) — T56-251 phán POSTBOOT #211 (dự kiến FAIL như #208 — T01-251 chỉ ghi nhận quan sát, không phán). **ENOSPC close-250 14:30Z KHÔNG BAO GIỜ CHẠY** (đã ghi ở log "Đợt 251 — MỞ"); ENOSPC open-251/mid-251 → T9-251 (driver mới trên #212 nếu còn kịp — boot đã đổi).
- **Watcher-251 kiếp 1 (pid 292018) CHẾT cùng reboot 15:36:00Z** (poll cuối 15:36:13Z wall boot 8b9ff158; không dòng NEWBOOT/END — chết đột ngột). **T01-251 respawn watcher-251 kiếp 2: pid 3809, START 15:38:16Z, trên boot #212** (gate CLEAR 15:38:16Z; init dpkg 225 dòng md5 `8d832938` cache 26 lists 37 gst 3; apt pid 3794 đang chạy — replay #212 ĐANG CHẠY). Khoảng không-watcher 251→251 = 2m16s (15:36:00Z → 15:38:16Z). **Căng thẳng bàn giao:** (m)-250 ghi "T56-251 khởi động lại watcher" — nhưng brief T01-251 (lệnh mở đợt) ghi rõ "T01 khởi động watcher-251 DUY NHẤT (T56-251 monitor-only, không khởi động thêm instance)". T01-251 respawn theo brief (watcher là của T01); **T56-251 KHÔNG spawn thêm instance nào** — nếu T56-251 đã có ý định spawn theo (m)-250 thì KHÔNG spawn nữa (tránh 2 watcher — bài học đợt 178; đợt 250 đã có 2 watcher song song do spawn riêng). T10-251/parent phân xử nếu có tranh chấp.
- **Survey boot #212 — 12/12 nguồn KHỚP (đo trực tiếp 15:37:54–15:38:16Z, boot+1m54s–2m16s).** Boot **#212**: btime **1796657760 = 2026-12-07 15:36:00Z**, boot_id **`a43f3892-2c12-48d8-ae0f-36e2bac5e82c`** — số boot xác minh độc lập từ chuỗi (#211 chết 15:36:00Z = btime #212). Chi tiết: (1) btime 1796657760; (2) boot_id a43f3892-…; (3) uptime -s 2026-12-07 15:36:00; (4) who -b Dec 7 15:36; (5) journalctl --list-boots chỉ idx 0, first entry 15:36:17; (6) /proc/uptime 4 lần đọc (114,28 s @ epoch 1796657874 → 1796657759,72; 126,24 s @ 1796657886 → 1796657759,76; 129,32 s @ 1796657889 → 1796657759,68; 132,41 s @ 1796657892 → 1796657759,59) — đều trong 0,41 s của btime; (7) stat /proc/1 15:36:17,475 (+17,48 s); (8) /proc/1/stat 1697 ticks = 16,97 s → 15:36:16,97Z (lệch 0,51 s so với nguồn 7 — trong khoảng đã quan sát); (9) systemd-analyze userspace 2,000 s, default.target sau 119 ms; (10) last reboot 7.0.0-44-generic Dec 7 15:36 still running; (11) wtmp begins Dec 7 15:36:17; (12) journal first entry 15:36:17 "Journal started". uname kernel 7.0.0-44-generic khớp nguồn 10. File selfcheck: `hidden_files/round251-t01/selfcheck-postboot-251t01-boot-a43f3892.txt` (1.690 B, md5 `e5a52d33`).
- **Cell #212 — REPLAY ĐANG CHẠY (KHÁC #211 trần cả đời):** dpkg.log 73 dòng md5 `c72b2134` (15:37:54Z) → 225 dòng (15:38:16Z) → 521 dòng (15:39:46Z) → 621 dòng (15:40:16Z) → 720 dòng (15:40:26Z); history.log TỒN TẠI; cache 14 → 26 → 56 → 77; lists 37; gst 0 → 3 → 32 .so; apt đang chạy (pid 3794 → 5889 → 6546). Lib 0/6 lúc boot+1m54s (replay mới bắt đầu — chưa cài xong). MemAvailable 1.857.796 kB; Balloon 3.487.208 kB. Debroot + Playwright còn nguyên (kiểm 15:40Z). **T01-251 chỉ ghi nhận quan sát, không phán POSTBOOT #212** — POSTBOOT #212 thuộc T56-251 (poll sau khi replay xong; T56-251 lưu ý: poll0/poll1 #211 đều exit=1 vì cell trần — #212 có replay nên kỳ vọng khác).
- **Marker — cập nhật §5: 139 → 141 (+#211, +#212).** Parent-250 chốt 139 ở (g)-250 (agg `c99e4373`); #211 survey 12/12 (§2), #212 survey 12/12 (§12 này) — cả hai đều là ứng viên mới của đợt 251. **#212 survey 12/12 ĐÃ XONG ở đợt 251 — T01-252 KHÔNG survey lại** (chỉ ghi nhận nếu #212 chết + bằng chứng đóng băng cho T5/T9/T2-252 nếu cần).
- **GAP §178 ĐÃ APPEND 15:40Z** (xem §6) — GAP nay 1.965.980 B / `265f0e9e`, 3.282 dòng, tới §178. T10-251 dùng GAP sau append.
- **Lưu ý cho T2-251 (từ (d)-250):** parent viết "(m) #210 RỖNG tới nay nhưng boot CÒN SỐNG nên KHÔNG FINAL-eligible" — câu này phản ánh thời điểm T2-250 đánh giá (12:46Z, #210 còn sống). **#210 ĐÃ CHẾT 13:35:10Z** (sống 7.426 s — parent tự ghi ở (g)-250) — T2-251 đánh giá lại FINAL-eligibility của (m) #210 trên nền boot đã chết (cửa sổ đã đóng), không áp dụng máy móc "boot còn sống".
- **Chuỗi reboot không lên kế hoạch 30 → 31.** Nếu có reboot nữa trong đợt 251 sau lúc nộp cờ này, T10-251/T01-252 ghi nhận.
