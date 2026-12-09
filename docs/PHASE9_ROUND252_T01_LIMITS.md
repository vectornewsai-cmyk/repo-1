# T01-252 — KHẢO SÁT BOOT #213 (12/12) + WATCHER-252 + GAP §179 ĐÃ APPEND 18:48Z

**Đợt 252** (đợt thứ 60 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 00:35:51 +07 08/12/2026 (17:35:51Z).
**HẠN CỜ ~19:35:51Z 07/12/2026; HẠN CỨNG 20:35:51Z 07/12/2026 (03:35:51 +07 08/12).** Nộp cờ ~18:52Z — GAP §179 ĐÃ APPEND 18:48Z (đủ 3/3 điều kiện lúc kiểm lại 18:45Z — xem §6).

**CẬP NHẬT NGUỒN GỐC — §14.2-251 BẢN PARENT THẬT ĐÃ CÓ (parent đóng 01:37 +07 08/12; T01-252 xác minh trực tiếp 18:45Z):** aggregate-251 nay **83.003 B / `2354ae6d`, 224 dòng, §14.2 đầy 17 bullet (a)–(q)** — ĐỢT SẠCH #32, (q) parent-251 = 37. Kit `round251-parent-close/` aa251-* là **của parent** ((o)-251 xác nhận: script aa251-* đếm độc lập, KHÔNG phải kit giả) — nguồn append §179 (xem §6). Mọi dữ kiện đợt 251 trong LIMITS này lấy từ aggregate parent-251 §14.2 + 11 LIMITS đợt 251 (P3-251 MẤT) + mục log "Đợt 251 — ĐÓNG (parent...)". Neo đếm ADOPTED (parent-251, (q) = 37; KHỚP T10-251 từng số): r251 = 12/34/34/30; 111–251 = 1.533/4.715/4.205/3.988; 204–251 = 596/2.787/2.625/2.581; 1–251 = 2.181/10.585/6.971/6.971; (q) T10-251 = 36.

## §1. Bằng chứng đóng băng cho #212 — 12/12 ĐÃ XONG LIVE Ở ĐỢT 251 (KHÔNG CỘNG LẠI Ở 252)

Boot #212: btime **1796657760 = 2026-12-07 15:36:00Z**, boot_id **`a43f3892-2c12-48d8-ae0f-36e2bac5e82c`** — chết **17:34:27Z** (btime boot kế tiếp #213, T01-252 kiểm trực tiếp nhiều lần trong lượt này), sống **7.107 s** (1h58m27s; 1796664867 − 1796657760 — phép trừ trên hai btime đã xác minh). Reboot #211→#212 lúc 15:36:00Z, **lần thứ 31**, GIỮA đợt 251; reboot #212→#213 lúc 17:34:27Z, **lần thứ 32**, 1m24s TRƯỚC khi đợt 252 mở (xem §4).

#212 đã được **T01-251 khảo sát 12/12 nguồn khớp TRỰC TIẾP lúc còn sống** (`docs/PHASE9_ROUND251_T01_LIMITS.md` §12, đo 15:37:54–15:38:16Z: btime 1796657760; boot_id a43f3892-…; uptime -s 15:36:00; who -b Dec 7 15:36; journalctl --list-boots chỉ idx 0, first entry 15:36:17; /proc/uptime 4 lần đọc đều tính ngược đúng btime trong 0,41 s; stat /proc/1 15:36:17,475; /proc/1/stat 1697 ticks; systemd-analyze userspace 2,000 s; last reboot 15:36 still running; wtmp begins 15:36:17; journal first entry 15:36:17 "Journal started"). T01-252 KHÔNG đo lại live cho #212 (boot đã chết — journal volatile, wtmp, dpkg.log, history.log đều reset theo reboot, nay là log của #213) và KHÔNG cần đo lại: hồ sơ đóng băng 12/12 của T01-251 đã đầy đủ, không có caveat nào. **T01-252 KHÔNG cộng marker cho #212 ở đợt 252** — #212 là ứng viên của đợt 251, parent quyết ở §14.2-251 (xem §5).

Bằng chứng đóng băng BỔ SUNG cho #212 (từ các luồng đợt 251, T01-252 đối chiếu trực tiếp):
- T56-251: **POSTBOOT #212 = PASS — FINAL** (parent quyết ở (g)-251: poll0 FAIL boot+~1m + 2 poll PASS byte-identical 816 B / `c757fb93`; T10-251 §0/§13.2 ghi nhận); marker đọc 139 → 140 (chỉ +#211) — parent chọn 139 → 141 ở (g)-251 (xem §5).
- T01-251 §12: replay trên #212 **ĐANG CHẠY lúc đo** — dpkg 73 dòng (15:37:54Z) → 225 dòng (15:38:16Z) → 521 dòng (15:39:46Z) → 720 dòng (15:40:26Z); history.log TỒN TẠI; cache 14 → 26 → 56 → 77; lists 37; gst 0 → 3 → 32 .so; apt đang chạy (pid 3794 → 5889 → 6546). **Replay bracket #212: (1m26s, 9m08s]** (theo brief T01-252 — T01-251 ghi dpkg 1.519 dòng md5 `350940fe` đóng băng từ 15:45:08Z).
- Watcher-251 kiếp 2 (pid 3809) **CHẾT cùng reboot #212→#213 17:34:27Z** (T01-252 kiểm trực tiếp /proc ~17:40Z: DEAD; log watcher-251 mtime 17:35Z, không poll nào sau reboot). Daemon T9-251 kiếp 2 (sampler pid 2635 + driver-relaunch pid 2637) cũng CHẾT theo reboot (log "Đợt 252 — MỞ" ghi nhận; T01-252 không kiểm lại từng pid vì log mở đợt đã xác minh — ghi theo hồ sơ mở đợt). Không còn watcher/sampler/driver nào của đợt 251 còn sống lúc mở đợt 252.
- #212 chết sau khi replay XONG (POSTBOOT PASS — FINAL, parent quyết ở (g)-251) — KHÁC #211 chết TRẦN cả đời (replay không chạy lần nào; POSTBOOT #211 = FAIL — FINAL, parent quyết ở (g)-251; T56-251 2 poll byte-identical FAIL 1.146 B / `0a5b4ef7`).

## §2. Survey boot #213 — 12/12 nguồn KHỚP (boot của đợt 252, đo trực tiếp)

Boot hiện tại là **#213**: btime **1796664867 = 2026-12-07 17:34:27Z**, boot_id **`8cdb2242-17ec-47a2-befb-2a4d490ff604`** — khớp brief parent về btime + boot_id, và SỐ BOOT #213 được xác minh độc lập từ chuỗi survey: boot trước là #212 (btime 1796657760, boot_id `a43f3892-…`, §1), nên boot hiện tại là boot KẾ TIẾP sau #212, tức #213 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #212→#213 lúc 17:34:27Z, không lên kế hoạch, lần thứ 32 (xem §4); xảy ra 1m24s TRƯỚC khi đợt 252 mở (17:35:51Z). Đợt 252 mở trên #213 đã sống 84 s lúc mở — KHÔNG có reboot mới trong đợt 252 tính đến 17:44Z (xem §4).

| # | Nguồn | Giá trị quan sát (lúc đo 17:40:13–17:41:52Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796664867` (đọc 17:40:13Z, 17:40:58Z trong selfcheck, 17:41:52Z lúc spawn watcher — không đổi) | ✓ = 17:34:27Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `8cdb2242-17ec-47a2-befb-2a4d490ff604` | ✓ |
| 3 | `uptime -s` | `2026-12-07 17:34:27` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 7 17:34` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 17:34:53 UTC | ✓ |
| 6 | `/proc/uptime` | 372,77 s lúc epoch 1796665240 → tính ngược 1796664867,23; 374,79 s lúc epoch 1796665242 → 1796664867,21; 376,80 s lúc epoch 1796665244 → 1796664867,20; 391,00 s lúc epoch 1796665258 (selfcheck 17:40:58Z) → 1796664867,00 | ✓ (4 lần đọc đều tính ngược đúng btime trong 0,23 s) |
| 7 | `stat /proc/1` | `2026-12-07 17:34:53.140224044 +0000` | ✓ (+26,14 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 2558 ticks = 25,58 s sau boot → 17:34:52,58Z | ✓ khớp nguồn 7 (lệch 0,56 s — xem §9) |
| 9 | `systemd-analyze` | userspace 3,196 s; default.target sau 199 ms | ✓ (nhất quán với PID1 17:34:53Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Mon Dec 7 17:34 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Mon Dec 7 17:34:53 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-07T17:34:53+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG KIỂM trong lượt này** (bị chặn quyền `Operation not permitted` ở mọi boot trước — T01-248 §2; không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu).

**Kết luận §2: boot #213 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 17:40:13Z = 346 s (~5m46s); lúc mở đợt 252 (17:35:51Z) = 84 s (~1m24s); lúc selfcheck 17:40:58Z = 391 s (~6m31s); lúc spawn watcher-252 17:41:52Z = 445 s (~7m25s).

## §3. Cell-health #213 — REPLAY ĐÃ XONG (mẫu #210/#212, KHÁC #211 trần cả đời)

Selfcheck cùng thủ tục T8-240/T01-241..251 (script `selfcheck-postboot-252t01.sh`, chạy 17:40:58Z; file `selfcheck-postboot-252t01-boot-8cdb2242.txt`, 1.690 B — trong `hidden_files/round252-t01/`):

- **lib 6/6 CÓ — CẢ 6 ĐỀU CÓ** (libgstreamer-1.0.so.0, libEGL.so.1, libavif.so, libdw.so.1, libevdev.so.2, libevent-2.1.so.7) — giống #210/#212 lúc đo xong replay; ngược hẳn #211 lúc đo (0/6 THIẾU).
- **GST ĐẦY ĐỦ:** plugin dir **269 .so**, libgst\* 79 — giống #210 (269 .so, libgst\* 79); **`gst-inspect-1.0` CÓ** (1.624 plugin); gst-plugin-scanner VẮNG (ghi nhận — như #211; không ảnh hưởng verdict replay-xong vì gst-inspect + plugin dir đầy đủ).
- **dpkg.log 1.519 dòng** (md5 `3ceeab64`, entry đầu 17:35:32Z "startup packages configure" ×2, entry cuối 17:39:05Z "status installed libc-bin:amd64 2.39-0ubuntu8.12") — **replay bracket (boot+1m05s, boot+4m38s]**; dpkg.log ĐÓNG BĂNG từ 17:39:05Z (không tăng tới lúc đo 17:40:58Z và tới poll watcher 17:42:25Z). Khác #211 (2 dòng đóng băng từ boot+62s, replay không chạy) và #210 (1.519 dòng, xong boot+11m56s).
- **`/var/log/apt/history.log` TỒN TẠI** (39.133 B) — transactions 17:39:00–17:39:05Z cài libjavascriptcoregtk-6.0-1 + libwebkitgtk-6.0-4 (2.52.6-0ubuntu0.24.04.2).
- **apt cache 177 .deb; lists 37** — gần chuẩn 175/37 của #210/#212 (+2 .deb so với 175 — chưa xác định danh tính 2 file thừa; không ảnh hưởng verdict replay-xong, chỉ ghi nhận quan sát).
- **Không apt/dpkg nào đang chạy lúc đo** — replay đã xong, không còn tiến trình cài đặt.
- **RAM:** total 7.934 MB; **MemAvailable 1.369.952 kB lúc 17:40:58Z** (thấp hơn #212 lúc đo 1.857.796 kB và #211 lúc đo 1.471.952–1.538.820 kB — cùng mẫu dao động); **Balloon 5.355.324 kB** — dưới CEIL 6.443.824 kB nhưng cao hơn #212 lúc đo (3.487.208 kB). Swap used 281 MB / 1.023 MB.
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, chromium_headless_shell-1187/1254, ffmpeg-1011/1013, firefox-1572, webkit-2388) — kiểm trực tiếp lượt này 17:41Z (đĩa bền qua reboot, chỉ stack hệ thống bị reset).
- `journalctl -k`: không entry (kiểm trong selfcheck); journal chỉ giữ #213, first entry 17:34:53.

**#213 là CELL REPLAY-ĐÃ-XONG tính đến lúc đo (boot+6m31s): replay CHẠY VÀ XONG trong (17:35:32Z, 17:39:05Z]** — cùng mẫu #210 (xong boot+11m56s) và #212 (xong ~boot+9m08s), khác #211 (trần cả đời, replay không chạy lần nào). **T01-252 chỉ ghi nhận quan sát, không phán POSTBOOT** — POSTBOOT #213 thuộc T56-252 (phán từ bằng chứng đóng băng + poll; watcher-252 MONITOR-ONLY, xem §4). **Hệ quả cho các luồng đợt 252:** O8/harness chạy trên #213 với kỳ vọng như trên cell khỏe #210/#212 (replay xong, lib 6/6, GST 269), không như trên cell trần #211; nếu replay khởi động muộn trong đợt, T56-252/T5-252 ghi rõ mốc (tiền lệ #199/#204/#206). **Lưu ý:** replay #213 chạy trong khoảng KHÔNG-watcher (17:34:27Z → 17:41:52Z) — không watcher nào chứng kiến trực tiếp, nhưng dpkg.log (1.519 dòng, bracket rõ) + history.log (transactions 17:39:00–17:39:05Z) chứng minh replay chạy xong trước khi watcher spawn.

## §4. Chuỗi reboot không lên kế hoạch — lần thứ 32 (reboot #212→#213 lúc 17:34:27Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-251 §4):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #210→#211 lúc 13:35:10Z 07/12 (GIỮA đợt 250 — sau khi mọi phép đo xong, không giết phép đo nào) | **lần thứ 30** | (g)-250; T01-251 xác minh (§1–§2) |
| #211→#212 lúc 15:36:00Z 07/12 (GIỮA đợt 251) | **lần thứ 31** | T01-251 §12 |
| **#212→#213 lúc 17:34:27Z 07/12 (1m24s TRƯỚC khi đợt 252 mở)** | **lần thứ 32** | Log "Đợt 252 — MỞ"; T01-252 xác minh lượt này (§1–§2) |

#212 sống 7.107 s (1796664867 − 1796657760; 15:36:00Z → 17:34:27Z = 1h58m27s — phép trừ của chính T01-252 trên btime đã xác minh; khớp brief parent). #211 sống 7.250 s (theo T01-251 §12).

**Watcher-251 kiếp 2 (pid 3809) CHẾT cùng reboot 17:34:27Z** (T01-252 kiểm trực tiếp /proc ~17:40Z: DEAD; log watcher-251 mtime 17:35Z, không poll nào sau reboot). **Khoảng không-watcher 251→252 = 7m25s (445 s):** từ reboot giết watcher-251 17:34:27Z tới START watcher-252 17:41:52Z — trong đó replay #213 chạy và xong (17:35:32–17:39:05Z) mà không có watcher nào chứng kiến (chứng minh bằng dpkg.log/history.log — xem §3).

**Watcher-252 — MỘT INSTANCE DUY NHẤT ĐANG CHẠY (theo đúng brief: T56-252 monitor-only, không spawn thêm):**
- **Kiếp T01-252: pid 21400** (script `round252-t01/replay-watch-252.sh`, START 17:41:52Z, END dự kiến 20:35:51Z) — spawn theo đúng nhiệm vụ brief T01-252; gate CLEAR lúc spawn; init dpkg 1.519 dòng md5 `3ceeab64` cache 177 lists 37 gst 269; check-only poll0 17:41:52Z (OBSERVE-ONLY — KHÔNG phải cờ POSTBOOT); **REPLAY_DONE 17:41:52Z** (dpkg 1.519 dòng ổn định, md5 `3ceeab64`, đóng băng từ 17:39:05Z; postboot check-only exit=0 lúc 17:41:54Z — MONITOR-ONLY: KHÔNG repair, báo T56-252/T5-252).
- **Không có kiếp T56-252:** kiểm 17:42Z — thư mục `hidden_files/round252-t56/` chỉ có poll0/meta/stale/prune (không có script watcher); `ps` chỉ thấy 1 process `replay-watch-252.sh` (pid 21400). T56-252 monitor-only theo brief, không spawn watcher — đúng như thiết kế đợt này (tránh trùng lặp 2 instance như đợt 250).
- MONITOR-ONLY, interval 30 s, END 20:35:51Z, log riêng `round252-t01/replay-watch-252.log` — không ghi cờ POSTBOOT (POSTBOOT #213 thuộc T56-252).

**KHÔNG có reboot mới trong đợt 252 tính đến 17:44Z:** đợt 252 mở 17:35:51Z trên #213 (đã sống 84 s lúc mở); `last reboot` chỉ còn 1 dòng `#213 still running`; `journalctl --list-boots` chỉ idx 0 = #213; btime lúc mở (parent quan sát 1796664867) = btime lúc 17:44Z.

**ENOSPC close-251 17:30Z — ĐÃ CHẠY (khác close-250 never-ran):** driver-relaunch T9-251 chạy close-251 lúc **17:30:15Z, enospc=4, enospc-inotify=4, enospc-failed=4** (`round251-t9/driver.out`: `close-251 2026-12-07T17:30:15Z enospc=4 …` + `driver done 2026-12-07T17:30:15Z`) — driver VẪN CHẠY sau khi T9-251 nộp cờ 16:24:49Z (đúng như brief T01-252 dự báo) và chạy xong mốc close trước khi reboot giết sampler. enospc GIỮ 4 từ mid-251 16:10:13Z (= 4) tới close-251 17:30:15Z (= 4) → **0 sự kiện ENOSPC mới trong (16:10Z, 17:30Z]** trên #212. Sampler T9-251 tiếp tục ghi tới 17:34:31Z (poll cuối trước reboot). **Lưu ý ngoài phạm vi T01 (T9-252 theo dõi):** balloon DÍNH ĐÚNG CEIL 6.443.824 kB 17:30:30–17:32:30Z, MemAvailable rơi tới 292.960 kB lúc 17:32:30Z — cuối đời #212 căng RAM nhất kể từ khi đo.

**Kết luận §4: chuỗi reboot không lên kế hoạch 31 → 32.** Nếu có reboot trong đợt 252 sau lúc nộp cờ này, T10-252/T01-253 ghi nhận.

## §5. Marker — parent ĐÃ QUYẾT 139 → 141 ở (g)-251; đề xuất 252: 141 → 142 (chỉ +#213; T56-252 đồng thuận)

Marker hiện tại theo parent-250: **139** (chốt ở (g)-250, agg `c99e4373`: "Marker 138 → 139 (chỉ +#210)" — #210 khảo sát 12/12 nguồn khớp trực tiếp, T01-250 §2 + T56-250 đồng thuận; #209 KHÔNG cộng — chỉ 5/12 điểm có bằng chứng đóng băng, đếm chặt 3/12).
**Parent ĐÃ QUYẾT ở (g)-251: Marker 139 → 141 (chỉ +#211, +#212)** — phương án B (cả hai boot đều survey 12/12 trong đợt 251; T56-251 + agg §12 đọc 139 → 140 theo header §5 của T01 viết trước reboot — xem (n)(3)-251). Mâu thuẫn nội bộ của T01-251 đã được parent giải quyết — T01-252 KHÔNG cộng #211/#212 vào marker đợt 252 (đó là quyết của đợt 251, đã chốt).
- #210 KHÔNG cộng lại — đã cộng ở đợt 250 (marker 139, parent-adopted (g)-250).
- #209 KHÔNG cộng — chỉ 5/12 điểm có bằng chứng đóng băng (trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem T01-250 §1); theo đúng tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01" + tiền lệ #202 (parent KHÔNG tính ở (g)-247) + #206 (parent KHÔNG tính ở (g)-248), #209 không đủ điều kiện.
- #206/#202/#203/#189/#190: không cộng (lý do như T01-251 §10).
- **Đề xuất của đợt 252 — 141 → 142 (chỉ +#213; parent quyết ở §14.2-252).** Neo 141 = parent-251 quyết (139 → 141, phương án B). #213 survey 12/12 ĐÃ XONG ở đợt 252 (§2) — ứng viên mới DUY NHẤT của đợt 252. #211/#212 KHÔNG cộng lại (đã cộng ở 251); #210 KHÔNG cộng lại (đã cộng ở 250); #209 KHÔNG cộng (chỉ 5/12, đếm chặt 3/12). POSTBOOT #213: T56-252 đề xuất PASS (2 poll chính thức + 1 check-only byte-identical — F-252-T56-1; poll0 exit=0 lúc 17:41Z, gate_retries=0; log `round252-t56/t56-postboot-poll0-8cdb2242.log` — "KET LUAN: DU DIEU KIEN chay WebKit") — parent phán; T01-252 chỉ ghi nhận quan sát, không phán.
- **Đối chiếu marker với T56-252 — ĐÃ THỰC HIỆN (T56 nộp cờ 18:43Z, 20.837 B): ĐỒNG THUẬN 141 → 142 (chỉ +#213)** — T56-252 F-252-T56-8 đề xuất đúng như T01-252 (neo 141, #213 ứng viên mới duy nhất; #211/#212/#210/#209 không cộng lại). STALE theo T56-252 (chốt 17:42:05Z): ACQ 1.298 / REL 1.278, chênh 20 — **STALE GIỮ 20 (đề xuất; T56-252 phán)**; parent-251 cũng quyết STALE GIỮ 20 ở (g)-251. **Đính chính:** T56-252 (F-252-T56-11) ghi "T01-252 + T7-252 ĐÃ nộp LIMITS + .done lúc ~18:42Z" — **SAI trên đĩa đối với T01-252**: lúc 18:42Z chỉ có LIMITS T01-252 (34.146 B, 17:44Z), CHƯA có `.done`/paths (nộp sau, xem §11); T56 đọc sự tồn tại của LIMITS thành đã nộp cờ.

## §6. GAP §179 — ĐÃ APPEND 18:48Z (đủ 3/3 điều kiện lúc kiểm lại 18:45Z)

- GAP trước append: **1.965.980 B / `265f0e9e`, 3.282 dòng, tới §178** (xác minh trực tiếp trước khi làm việc — xem §8; mtime 15:40:10Z — không đổi kể từ T01-251 append §178). GAP sau append: **1.996.899 B / `40d90f19`, 3.301 dòng, tới §179** (+30.919 B / +19 dòng; draft 30.924 B, md5 `f94b0b5e`; section append khớp byte với draft sau khi thay placeholder `APPEND-TIME` → `18:48Z` — script kiểm tra).
- **§177 trích §14.2-249 BẢN GIẢ** (agg `42713c97`) — đính chính thuộc về §14.2-249 bản đóng lại (parent đã đóng lại ở lượt main-chat 21:xx +07 07/12, agg `ed116086`), **KHÔNG viết lại GAP §177** (theo brief + log "Đợt 249 — ĐÓNG LẠI").
- Ba điều kiện append §179 (brief T01-252), kiểm lúc **17:40Z** và kiểm lại **17:43Z** (cả hai lần đều 0/3 — HOÃN lúc đó), kiểm lại lần cuối **18:45Z: ĐỦ 3/3 — APPEND NGAY** (theo cập nhật neo của parent):
  - (i) agg-251 đổi khỏi 53.434 B / `3b25d89d` VÀ §14.2 đã điền quyết parent — **ĐỦ 18:45Z**: agg-251 nay 83.003 B / `2354ae6d`, 224 dòng, §14.2 đầy 17 bullet (a)–(q) (mtime 18:38:13Z; T01-252 đọc trực tiếp toàn bộ §14.2 trước khi append).
  - (ii) build-loop-log có mục "Đợt 251 — ĐÓNG (parent thật...)" — **ĐỦ 18:45Z**: mục `## Đợt 251 — ĐÓNG (parent, main chat 01:37 +07 08/12/2026; ĐỢT SẠCH #32)` (dòng 12953; ghi rõ §14.2 trống thật, agg sau swap 83.003 B / `2354ae6d`, 224 dòng, 17 bullet; swap HOÃN 1 lần vì cửa DECODE đợt 252 đang mở — xem §7).
  - (iii) kit đóng của parent — **ĐỦ 18:45Z**: kit `round251-parent-close/` (aa251-count.py/.out, aa251-xcheck.sh/.out 17:33Z; my142-251-parent.md 17:58Z; write142-251-parent.py + PARENT-NOTE-parent.md 18:38Z) — (o)-251 xác nhận đây là của parent (script aa251-* đếm độc lập, KHÔNG phải kit giả).
- **§179 ĐÃ APPEND lúc 18:48Z** (gate CLEAR 18:48Z; script `append-gap179.py` fail-closed — chạy 1 lần, thành công ngay, không lỗi như lần đầu của 251): GAP trước **1.965.980 B / `265f0e9e`, 3.282 dòng** → GAP sau **1.996.899 B / `40d90f19`, 3.301 dòng, tới §179** (+30.919 B / +19 dòng; draft 30.924 B, md5 `f94b0b5e`; section append khớp byte với draft sau khi thay placeholder `APPEND-TIME` → `18:48Z` — script kiểm tra; §179 header dòng 3283). Nguồn duy nhất: **§14.2-251 bản parent THẬT** (aggregate-251 83.003 B / `2354ae6d`, 224 dòng, §14.2 header dòng 206, 17 bullet (a)–(q) — T01-252 đọc trực tiếp toàn bộ §14.2 trước khi append) + số đếm ADOPTED của parent (q)-251. KHÔNG trích kit prep; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §179 đều là của parent. Draft §179 nằm ở `hidden_files/round252-t01/gap179-draft.md` (30.924 B, md5 `f94b0b5e`). KHÔNG còn nợ đứng §179 cho T10-252/T01-253.

## §7. Gate log — 0 vi phạm (0 lần bị chặn)

Kiểm gate (8 đường marker: `W1-ACTIVE`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong goal hidden_files + `hidden_files/round252-t01/W1-ACTIVE`, `hidden_files/round252-t01/DECODE-MEASURING`) trực tiếp TRƯỚC MỖI lần ghi (KHÔNG pipe qua tail/head — bài học F-248-P1-2/3; kiểm gate và lần ghi trong CÙNG MỘT exec):
- (1) 17:41Z — trước khi ghi script selfcheck `selfcheck-postboot-252t01.sh` — CLEAR.
- (2) 17:41Z — trước khi ghi script `replay-watch-252.sh` (viết lại header hoàn toàn + adapt body từ script 251, sửa lỗi số học 8.107 → 7.107 s của bản nháp) — CLEAR.
- (3) 17:42Z — trước khi spawn watcher-252 (ghi log watcher) — CLEAR.
- (4) 17:44Z — trước khi ghi LIMITS này (phần 1) — CLEAR.
- (5) 17:44Z — trước khi ghi LIMITS này (phần 2) — CLEAR.
- (6) 18:47Z — trước khi ghi draft GAP §179 (phần 1) — CLEAR.
- (7) 18:47Z — trước khi ghi draft GAP §179 (phần 2) — CLEAR.
- (8) 18:47Z — trước khi ghi draft GAP §179 (phần 3) — CLEAR.
- (9) 18:48Z — trước khi ghi script `append-gap179.py` — CLEAR.
- (10) 18:48Z — trước khi chạy script append GAP §179 — CLEAR.
- (11) 18:52Z — trước khi ghi các cập nhật LIMITS này + `.done` + paths (nộp cờ) — CLEAR.

**T01-252: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.** (Không có lần bị chặn nào trong lượt này. **Cửa DECODE đợt 252 ĐÃ MỞ 17:55:30Z–18:37:43Z** (theo mục log "Đợt 251 — ĐÓNG (parent...)": marker hết 18:37:43Z, parent gate-check lại rồi swap §14.2-251) — T01-252 KHÔNG ghi gì trong khoảng đó: lần ghi cuối trước cửa là LIMITS phần 2 lúc 17:44Z, lần ghi đầu sau cửa là draft §179 lúc 18:47Z; lệnh chờ (sleep tới ~19:30Z) bị kill 18:44Z theo cập nhật neo của parent — không ghi gì. Các luồng khác lưu ý: cửa DECODE đợt 252 đã đóng lúc T01-252 nộp cờ, nhưng cửa mới có thể mở sau.)

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND251_LIMITS.md` (aggregate-251 bản parent thật) | 83.003 B, 224 dòng | `2354ae6d…` | ✓ §14.2 đầy 17 bullet (a)–(q); ĐỢT SẠCH #32; (q) parent-251 = 37; r251 = 12/34/34/30 (KHỚP T10-251 từng số) |
| `docs/PHASE9_ROUND251_T01_LIMITS.md` | 39.571 B | — | ✓ T01-251 §2 survey #211 12/12; §12 survey #212 12/12; §5 mâu thuẫn marker 139→140 vs 139→141; §6 GAP §178 đã append 15:40Z |
| `docs/PHASE9_ROUND251_T56_LIMITS.md` | — | — | ✓ POSTBOOT #211 FAIL đề xuất (2 poll byte-identical); POSTBOOT #212 PASS đề xuất; marker đọc 139 → 140 |
| `docs/PHASE9_ROUND250_LIMITS.md` (agg-250 bản parent thật) | 98.104 B, 253 dòng | `c99e4373…` | ✓ (g)-250: marker 138 → 139 (chỉ +#210); POSTBOOT #210 = PASS; (q) parent-250 = 35 |
| `PHASE9_GAP_ANALYSIS.md` (sau append §179) | 1.996.899 B, 3.301 dòng | `40d90f19…` | ✓ tới §179 (append 18:48Z — xem §6) |
| `hidden_files/round251-parent-close/` (kit aa251-*) | aa251-count.py/.out, aa251-xcheck.sh/.out (17:33Z); my142-251-parent.md (17:58Z); write142-251-parent.py + PARENT-NOTE-parent.md (18:38Z) | — | ✓ kit CỦA PARENT ((o)-251 xác nhận: aa251-* đếm độc lập, KHÔNG phải kit giả) — nguồn append §179 (xem §6) |
| `docs/PHASE9_ROUND252_T56_LIMITS.md` | 20.837 B | — | ✓ T56-252 nộp 18:43Z; marker 141 → 142 (chỉ +#213) — ĐỒNG THUẬN với T01-252 (§5); POSTBOOT #213 PASS đề xuất (F-252-T56-1); F-252-T56-11 ghi sai "T01-252 ĐÃ nộp .done lúc ~18:42Z" (xem §5) |
| `hidden_files/round252-t56/poll0-213-meta.txt` | exit=0, gate_retries=0 | — | ✓ T56-252 poll0 #213 PASS (check-only); T56 phán POSTBOOT #213 |
| `hidden_files/round252-t9/START.txt` | sampler 6871, b2watch 6872, autotrigger 6873, driver 6874 | — | ✓ T9-252 đã hồi sinh trên #213; open-252 enospc=4 (nhãn "open-251" là lỗi sed — T9 tự đính chính trong driver.out) |

§14.2-251 bản parent: ĐÃ CÓ trên đĩa (agg-251 83.003 B / `2354ae6d`, 224 dòng — xác minh trực tiếp 18:45Z; T01-252 đọc trực tiếp toàn bộ 17 bullet (a)–(q) trước khi append §179). Không phát hiện md5 nào lệch so với cập nhật neo của parent — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy — đợt 252 là lượt cron). Không có closer cạnh tranh cho đợt 252 (prep agent đang chạy là của parent cho đợt 251, không phải closer 252 — theo log "Đợt 252 — MỞ"; thư mục `round252-t10` đã có zz252-count.py/xcheck.sh). Lúc T01-252 nộp cờ (~18:52Z): T56-252 + T7-252 đã nộp LIMITS + .done; P1/P2/P3/P4/T2/T4/T5/T8/T9/T10-252 chưa nộp.

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +26,14 s sau btime (đợt 251: +25,70 s; đợt 250: +16,53 s; đợt 249: +17,23 s; đợt 248: +17,13 s; đợt 247: +24,60 s; đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — CAO NHẤT kể từ đợt 241 (16,53–25,70 s); userspace 3,196 s (đợt 251: 2,897 s; đợt 250: 1,788 s; đợt 249: 1,789 s; đợt 248: 1,860 s; đợt 247: 3,157 s) — chậm hơn #211, cao nhất kể từ đợt 247.
- Nguồn 8 (§2): starttime 2558 ticks → 17:34:52,58Z, lệch 0,56 s so với `stat /proc/1` 17:34:53,14Z (đợt 251 lệch 0,66 s; đợt 250 lệch 0,35 s; đợt 249 lệch 0,36 s; đợt 248 lệch 0,42 s; đợt 247 lệch 0,26 s; đợt 246 lệch 0,32 s; đợt 245 lệch 0,16 s; đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn.
- Nguồn 6 (§2): bốn lần đọc `/proc/uptime` cách nhau tới ~1 phút đều tính ngược đúng btime 1796664867 trong 0,23 s — chặt nhất kể từ đợt 250 (0,4 s ở 250; 0,9 s ở 251).
- Đồng hồ tường chạy NHANH **~33 s** (đứng, theo T01-247 §9 — T01-252 không đo lại trong lượt này) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Mốc giờ trong LIMITS này đều là giờ tường (wall) trừ khi ghi rõ btime.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§4) và cho bằng chứng đóng băng #212 (§1).
- `dmesg` bị chặn quyền trong VM — không kiểm trong lượt này; 12 nguồn còn lại đã đủ.
- MemAvailable #213 lúc đo 1.369.952 kB (thấp hơn #212 1.857.796 kB, #211 1.471.952–1.538.820 kB); Balloon 5.355.324 kB — dưới CEIL 6.443.824 kB. T5-252/T9-252 đối chiếu balloon lúc đo pin #213 nếu thấy dao động tương tự. (Cùng mẫu dao động với #205 ở đợt 247 và #207 ở đợt 248.)
- Cache #213 177 .deb vs 175 ở #210/#212 (+2 chưa xác định danh tính) — không ảnh hưởng verdict replay-xong; T56-252 đối chiếu nếu cần.
- **Cell #213 REPLAY-ĐÃ-XONG tính đến lúc đo KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media)** — chỉ thay đổi kỳ vọng O8/harness lúc đo (T8-252 lưu ý: O8 trên #213 kỳ vọng như trên cell khỏe #210/#212, KHÔNG như trên cell trần #211).
- dpkg.log #213 (1.519 dòng, md5 `3ceeab64`) KHÁC md5 của #210 (`d268172c`) và #212 (`350940fe`) dù cùng 1.519 dòng — giải thích được: timestamp entry + gói cài khác nhau (2.52.6-0ubuntu0.24.04.2 trên #213); số dòng trùng là fingerprint, md5 khác không phải mâu thuẫn.
- **Watcher-252 DUY NHẤT (pid 21400)** — khác đợt 250 (2 instance song song T01 + T56). T56-252 monitor-only theo brief, không spawn watcher — T01-252 ghi nhận để T10-252/parent khỏi tìm kiếp thứ hai.
- **Cell đóng băng ~11:16:23Z đợt 250 (mẫu mới, host-side)** — T9-252 theo dõi có lặp lại trên #213 không (theo (m)-250); T01-252 không quan sát thêm (ngoài phạm vi survey boot). Balloon dính CEIL cuối đời #212 (17:30:30–17:32:30Z) là mẫu mới — T9-252 theo dõi có lặp lại trên #213 không.
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-252 (POSTBOOT boot mới nếu có) và T01-252 (bằng chứng đóng băng #212 — xem §1, ĐÃ ĐỦ 12/12 từ hồ sơ T01-251).

## §10. Lưu ý cho T10-252 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 252 KHÔNG tính #189 — chỉ #213 là ứng viên mới của đợt 252).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem T01-247 §4); đề xuất 252 KHÔNG tính #202 — parent quyết ở §14.2-252. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem T01-247 §4); đề xuất 252 KHÔNG tính #203 — parent quyết ở §14.2-252.
- **#206: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng trực tiếp — xem T01-248 §1); đề xuất 252 KHÔNG tính #206 — parent quyết ở §14.2-252.
- **#209: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng, trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem T01-250 §1); đề xuất 252 KHÔNG tính #209 — parent quyết ở §14.2-252.
- **#210: survey 12/12 ĐÃ XONG trong đợt 250 (T01-250 §2) + POSTBOOT PASS (parent-adopted (g)-250)** — đã cộng vào marker 139 ở đợt 250; đề xuất 252 KHÔNG cộng lại (đếm đôi). **#211/#212: survey 12/12 ĐÃ XONG trong đợt 251 (T01-251 §2 + §12)** — ứng viên của đợt 251; parent quyết ở §14.2-251 giữa hai phương án 139 → 140 (chỉ +#211) và 139 → 141 (+#211, +#212) — T01-252 trình cả hai (xem §5). **#213: survey 12/12 ĐÃ XONG trong đợt 252 (xem §2)** — ứng viên của đợt 252, parent quyết ở §14.2-252.
- **(m) #211 FINAL = 1 — parent ĐÃ PHÁN ở (d)-251** (legs 55,548/55,713/55,814 ms LÀM TRÒN; n (m) 106/123 → 107/124; bất đồng T2 "TẠM THỜI" vs T7 "FINAL-eligible" được giải quyết bởi cái chết của boot #211). **(m) #210 = 0 FINAL** (parent CHẤP NHẬN đề xuất T2-251). **(m) #212 FINAL + ENOSPC #211/#212 FINAL → T2-252**; Replay #211/#212 + pin → T5-252/T9-252; POSTBOOT #213 → T56-252 (T56 đề xuất PASS); yên #117 → T4-252; N2a lần 54 → P4-252; CA #84 (run mở đợt 252) → T7-252 (CA #83 ĐÃ PHÁN ở (c)-251 — KHÔNG TÍNH, cf 10 s); O8 trên #213 → T8-252 (cell khỏe — kỳ vọng như #210/#212, KHÔNG như #211 trần; gate (a) theo đề xuất (iii) đã được parent CHẤP NHẬN ở (j)-251); P1-252: thí nghiệm blur-overlay + A/B validity nhãn + đòn bẩy tracking + kiểm lại comb (theo (m)-251); P2-252: đo W1' tiếp + cửa sổ đầu vid (pass a −0,248 dB) + dị thường postfix mix (nested start_time 0); P3-252: phán lại toàn bộ các mục P3-251 từ JSON gốc (P4 đã tính sẵn 17 mục ở P4 §13); (m) #56 attempt 91 / Evidence #114 / Blind #91 / EPERM #167 / Hole #47 → T2-252; (A) ĐẠT ở 251 (chuỗi 0 → 1) — GIỮ; F-243-P2-1 ĐÃ ĐÓNG ở (k)-250; F-250-P2-1 GIỮ MỞ; DR VẪN TẮT; oversize 6,4 MB chưa quyết; mẫu 169.860 kB đợt 210 chưa quyết record-or-not.
- **GAP §179 ĐÃ APPEND 18:48Z** (xem §6) — GAP nay 1.996.899 B / `40d90f19`, 3.301 dòng, tới §179. T10-252 dùng GAP sau append. KHÔNG còn nợ đứng §179.
- **Cell #213 REPLAY-ĐÃ-XONG tính đến lúc đo (lib 6/6, GST 269 .so, dpkg 1.519 dòng md5 3ceeab64 đóng băng từ 17:39:05Z, history.log TỒN TẠI, cache 177, lists 37; MemAvailable 1.369.952 kB, Balloon 5.355.324 kB):** T8-252 chạy O8/harness trên #213 với kỳ vọng như trên cell khỏe #210/#212; T56-252 phán POSTBOOT #213 (poll0 exit=0 lúc 17:41Z — T01-252 chỉ ghi nhận quan sát). POSTBOOT #211 = FAIL — FINAL và POSTBOOT #212 = PASS — FINAL (parent quyết ở (g)-251); T56-252 không phán lại.
- **Provenance (đính chính cho T10-252):** kit `round251-parent-close/` aa251-* là **của parent** ((o)-251 xác nhận: aa251-* đếm độc lập, KHÔNG phải kit giả; T10-251 dùng script zz251-* RIÊNG CỦA NÓ trong `round251-t10/`). Mọi số đếm đợt 251 dùng trong LIMITS này đều lấy từ §14.2-251 bản parent thật (agg `2354ae6d`) + 11 LIMITS đợt 251. §14.2-251 bản parent thật ĐÃ CÓ trên đĩa (xác minh trực tiếp 18:45Z) — T10-252 dùng GAP sau §179 (1.996.899 B / `40d90f19`).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #212: **12/12 ĐÃ XONG live ở đợt 251 (T01-251 §12) — bằng chứng đóng băng đầy đủ, KHÔNG cộng lại ở 252**; #212 chết 17:34:27Z, sống 7.107 s. Reboot #211→#212 lần 31, #212→#213 lần 32 (1m24s trước khi đợt 252 mở).
- Boot #213: **12/12 nguồn khớp** (btime 1796664867 = 17:34:27Z, boot_id `8cdb2242-…`); sống 84 s lúc mở đợt, ~445 s lúc spawn watcher; **replay ĐÃ XONG (bracket (boot+1m05s, boot+4m38s]; lib 6/6, GST 269 .so, dpkg 1.519 dòng md5 3ceeab64 đóng băng từ 17:39:05Z, history.log TỒN TẠI, cache 177, lists 37; MemAvailable 1.369.952 kB, Balloon 5.355.324 kB)** — mẫu #210/#212, khác #211 trần cả đời; watcher-252 của T01-252 (pid 21400, START 17:41:52Z) ĐANG CHẠY; REPLAY_DONE 17:41:52Z (MONITOR-ONLY, postboot check-only poll0 exit=0 lúc 17:41:54Z — KHÔNG phải cờ POSTBOOT).
- Marker: **parent ĐÃ QUYẾT 139 → 141 (chỉ +#211, +#212) ở (g)-251; đề xuất đợt 252: 141 → 142 (chỉ +#213)** — T56-252 đồng thuận (F-252-T56-8, nộp 18:43Z); **#213 là ứng viên mới DUY NHẤT của đợt 252** (survey 12/12 §2), parent quyết ở §14.2-252; #210/#211/#212 không cộng lại; #209 không cộng (5/12, đếm chặt 3/12).
- GAP: **§179 ĐÃ APPEND 18:48Z** (đủ 3/3 điều kiện lúc kiểm lại 18:45Z — xem §6); GAP nay **1.996.899 B / `40d90f19`**, 3.301 dòng, tới §179.
- ENOSPC: **close-251 17:30Z ĐÃ CHẠY** (driver-relaunch T9-251, 17:30:15Z, enospc=4 — GIỮ từ mid-251, 0 sự kiện mới); khác close-250 14:30Z KHÔNG BAO GIỜ CHẠY.
- Gate: (1) 17:41Z CLEAR; (2) 17:41Z CLEAR; (3) 17:42Z CLEAR; (4) 17:44Z CLEAR (LIMITS phần 1); (5) 17:44Z CLEAR (LIMITS phần 2); (6) 18:47Z CLEAR (draft §179 p1); (7) 18:47Z CLEAR (draft §179 p2); (8) 18:47Z CLEAR (draft §179 p3); (9) 18:48Z CLEAR (script append); (10) 18:48Z CLEAR (chạy append); (11) 18:52Z CLEAR (cập nhật LIMITS + `.done` + paths — nộp cờ). Cửa DECODE đợt 252 mở 17:55:30Z–18:37:43Z — T01-252 KHÔNG ghi gì trong cửa (xem §7). **T01-252: 0 lần ghi trong cửa W1/DECODE — 0 vi phạm gate.**
