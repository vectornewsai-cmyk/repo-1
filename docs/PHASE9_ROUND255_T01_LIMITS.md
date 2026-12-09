# T01-255 — KHẢO SÁT BOOT #217 (12/12) + GAP §182 ĐÃ APPEND 02:41Z

**Đợt 255** (đợt thứ 63 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 09:35:51 +07 08/12/2026 (02:35:51Z).
**HẠN CỜ ~04:35:51Z 08/12/2026; HẠN CỨNG 05:35:51Z 08/12/2026 (12:35:51 +07).** Nộp cờ ~02:44Z — GAP §182 ĐÃ APPEND 02:41Z (gate CLEAR, KHÔNG hoãn — xem §6).

**Neo parent-254 (agg docs/PHASE9_ROUND254_LIMITS.md, 99.705 B / f1b8a0d3, 304 dòng, 17 bullet (a)–(q), ĐỢT SẠCH #35, (q) parent-254 = 43):** r254 = 13/40/40/34; 111–254 = 1.572/4.830/4.306/4.089; 204–254 = 635/2.902/2.726/2.682; 1–254 = 2.220/10.700/7.072/7.072. Chờ push 204–254 = 635 batch / 2.902 entry / 2.726 đường dẫn / 2.682 file mới.

## §1. Boot #216 — ĐÃ CHẾT 01:43:34Z; KHÔNG có boot xen giữa #216 và #217

Boot #216: btime **1796686484 = 2026-12-07 23:34:44Z**, boot_id **`0253524d-e2a3-45bd-ae99-398d9197a91c`** (survey 12/12 bởi T01-254, LIMITS §2, đo 23:39:41–23:39:47Z; parent quyết Marker 143 → 144 (chỉ +#216) ở (g)-254). #216 **chết 01:43:34Z** — btime của boot kế tiếp #217 (T01-255 kiểm trực tiếp nhiều lần trong lượt này: `/proc/stat` btime 1796694214 không đổi qua các lần đọc 02:39:06Z, 02:39:26Z, 02:42:01Z); sống **7.730 s** (2h08m50s; 1796694214 − 1796686484 — phép trừ trên hai btime đã xác minh; khớp (g)-254). Reboot #216→#217 lúc 01:43:34Z, **lần thứ 36**, GIỮA đợt 254 (xem §4).

**KHÔNG có boot xen giữa #216 và #217** — bằng chứng (T01-255 kiểm trực tiếp lượt này):
- `journalctl --list-boots`: chỉ idx 0 = boot hiện tại #217 (`379e674f…`), first entry 01:43:59 UTC — không có boot nào khác trong danh sách.
- `last reboot`: chỉ 1 dòng — `reboot system boot 7.0.0-44-generic Tue Dec 8 01:43 still running`.
- `/var/log/wtmp`: `wtmp begins Tue Dec 8 01:43:58 2026` — mốc duy nhất, khớp btime #217 (+24 s).
- Chuỗi btime liên tục: #216 sinh 23:34:44Z (đo live bởi T01-254) → #217 sinh 01:43:34Z; #216 còn sống lúc 01:40:41Z (orphan `t8-round254` ACQ 01:40:41Z, (g)-254) và harness T8 chạy tới ~01:40Z trước khi bị reboot giết — không có khoảng trống nào cho một boot trung gian sống đủ lâu để ghi dấu.
- **Caveat đứng:** journal/wtmp là volatile, chỉ giữ boot hiện tại — không khảo sát được boot cũ từ hai nguồn này (cùng caveat các đợt trước); kết luận dựa trên chuỗi btime/boot_id đã survey live liên tiếp + mốc ACQ/harness cuối đời #216, không phải trên journal/wtmp của boot cũ.

## §2. Survey boot #217 — 12/12 nguồn KHỚP (boot của đợt 255, đo trực tiếp)

Boot hiện tại là **#217**: btime **1796694214 = 2026-12-08 01:43:34Z**, boot_id **`379e674f-5ecc-4db4-8977-46935999bfcd`** — khớp brief parent về btime + boot_id đầy đủ, và SỐ BOOT #217 được xác minh độc lập từ chuỗi survey: boot trước là #216 (btime 1796686484, boot_id `0253524d-e2a3-45bd-ae99-398d9197a91c`, §1), nên boot hiện tại là boot KẾ TIẾP sau #216, tức #217 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #215→#216 lần 35, #216→#217 lần 36 (xem §4); xảy ra GIỮA đợt 254, 52m17s TRƯỚC khi đợt 255 mở (02:35:51Z). Đợt 255 mở trên #217 đã sống 3.137 s lúc mở — KHÔNG có reboot mới trong đợt 255 tính đến 02:44Z (xem §4).

| # | Nguồn | Giá trị quan sát (lúc đo 02:39:06–02:39:12Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796694214` (đọc 02:39:06Z, 02:39:26Z trong selfcheck, 02:42:01Z lúc spawn watcher — không đổi) | ✓ = 01:43:34Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `379e674f-5ecc-4db4-8977-46935999bfcd` | ✓ |
| 3 | `uptime -s` | `2026-12-08 01:43:34` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 8 01:43` | ✓ (làm tròn phút — btime 01:43:34 → 01:43) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 01:43:59 UTC, last 02:38:34 UTC | ✓ |
| 6 | `/proc/uptime` | 3.331,95 s lúc epoch 1796697546 → tính ngược 1796694214,05; 3.333,96 s lúc epoch 1796697548 → 1796694214,04; 3.335,97 s lúc epoch 1796697550 → 1796694214,03 | ✓ (3 lần đọc đều tính ngược đúng btime trong 0,05 s) |
| 7 | `stat /proc/1` | `2026-12-08 01:43:58.723623035 +0000` | ✓ (+24,72 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 2387 ticks = 23,87 s sau boot → 01:43:57,87Z | ✓ khớp nguồn 7 (lệch 0,85 s — xem §9) |
| 9 | `systemd-analyze` | userspace 3,231 s; default.target sau 224ms | ✓ (nhất quán với PID1 01:43:58Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Tue Dec 8 01:43 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Tue Dec 8 01:43:58 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-08T01:43:59+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG KIỂM trong lượt này** (bị chặn quyền `Operation not permitted` ở mọi boot trước — T01-248 §2; không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu).

**Kết luận §2: boot #217 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 02:39:06Z = 3.332 s (~55m32s); lúc mở đợt 255 (02:35:51Z) = 3.137 s (~52m17s); lúc kiểm lại 02:43:23Z = 3.589 s (~59m49s).

## §3. Cell-health #217 — CELL TRẦN, REPLAY CHƯA CHẠY (khác #216 lúc đo: apt đang chạy)

Selfcheck cùng thủ tục T8-240/T01-241..254 (script `selfcheck-postboot-255t01.sh`, chạy 02:39:26Z; file `selfcheck-postboot-255t01-boot-379e674f.txt`, 1.454 B — trong `hidden_files/round255-t01/`):

- **lib 0/6 MISS — CẢ 6 ĐỀU THIẾU** (libgstreamer-1.0.so.0, libEGL.so.1, libavif.so, libdw.so.1, libevdev.so.2, libevent-2.1.so.7) — giống #216 lúc poll0 (0/6) và #215 lúc poll0 (0/6); ngược hẳn #214 lúc đo (6/6 CÓ).
- **GST TRẦN:** plugin dir **0 .so**, libgst\* 0, **`gst-inspect-1.0` VẮNG**, gst-plugin-scanner VẮNG — giống #216 poll0 (GST dir 0 .so) và #215 poll0 (GST dir KHÔNG TỒN TẠI); khác #214 lúc đo (269 .so, libgst\* 79, gst-inspect 1.624 plugin).
- **dpkg.log 2 dòng** (md5 `3a5a0405`, entry 01:44:38Z + 01:44:39Z "startup packages configure") — **replay CHƯA CHẠY tính đến 02:39Z (boot+55m)**: chỉ 2 dòng init (boot+1m04s–1m05s), **không apt/dpkg nào đang chạy** lúc đo; **`/var/log/apt/history.log` VẮNG**; lists 3.
- **Cache 0 .deb — MẪU CACHE-SỐNG ĐỨT:** 9/9 cache-alive trước (#213/#214/#215/#216 đều 177) đều có replay chạy; 5/5 cache-0 trước đều không replay (theo T01-253 §9). #217 là cache-0 đầu tiên sau chuỗi 177 — T56-255 theo dõi replay có chạy không (watcher-255 đã báo STALL-OBSERVED 02:42:01Z — xem §4).
- **RAM:** total 7.934 MB; **MemAvailable 1.275.672 kB lúc 02:39:26Z** (đợt 254: #216 1.395.144 kB; đợt 253: #214 788.188 kB; #213 1.369.952 kB; #212 1.857.796 kB; #211 1.471.952–1.538.820 kB — cùng mẫu dao động, xem §9); **Balloon 5.309.552 kB** — dưới CEIL 6.443.824 kB. Swap used 285 MB / 1.023 MB.
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, chromium_headless_shell-1187/1254, ffmpeg-1011/1013, firefox-1572, webkit-2388) — kiểm trực tiếp lượt này 02:39Z (đĩa bền qua reboot, chỉ stack hệ thống bị reset).
- Journal chỉ giữ #217, first entry 01:43:59.

**#217 là CELL TRẦN tính đến lúc đo (boot+55m42s): replay CHƯA CHẠY, chưa xong** — khác #216 lúc đo (apt pid 825 đang chạy, boot+5m42s) và #214 lúc đo (replay xong boot+16m58s). **T01-255 chỉ ghi nhận quan sát, không phán POSTBOOT** — POSTBOOT #217 thuộc T56-255 (poll sớm để gate kịp; (m)-254 bàn giao). **Hệ quả cho các luồng đợt 255:** O8/harness chỉ chạy trên #217 sau khi replay xong + poll PASS; nếu replay khởi động muộn trong đợt, T56-255/T5-255 ghi rõ mốc (tiền lệ #199/#204/#206).

**ENOSPC trên #217 (điểm mở cho T2-255): 47 lần lúc 02:39:44Z** — tất cả là `home-assistant-ensure.service: Failed to add control inotify watch descriptor ... No space left on device`, dòng đầu 01:45:40Z, dòng cuối 02:39:44Z, cadence ~70 s (T01-255 đếm trực tiếp `journalctl --boot=0 | grep -ciE 'enospc|no space left on device'` = 47; grep inotify cũng 47 — cùng 47 dòng).

## §4. Chuỗi reboot không lên kế hoạch — lần thứ 36 (reboot #216→#217 lúc 01:43:34Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-254 §4):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #212→#213 lúc 17:34:27Z 07/12 (1m24s TRƯỚC khi đợt 252 mở) | **lần thứ 32** | Log "Đợt 252 — MỞ"; T01-252 xác minh (§1–§2) |
| #213→#214 lúc 19:36:25Z 07/12 (GIỮA đợt 252) | **lần thứ 33** | Log "Đợt 252 — T10 ĐÓNG SỔ"; (g)-252; T01-253 xác minh (§1–§2) |
| #214→#215 lúc 21:38:36Z 07/12 (GIỮA đợt 253) | **lần thứ 34** | Log "Đợt 253 — T10 ĐÓNG SỔ"; (g)-253; T01-254 xác minh (§1) |
| #215→#216 lúc 23:34:44Z 07/12 (~67 s TRƯỚC khi đợt 254 mở) | **lần thứ 35** | Log "Đợt 254 — MỞ"; T01-254 xác minh (§1–§2) |
| **#216→#217 lúc 01:43:34Z 08/12 (GIỮA đợt 254)** | **lần thứ 36** | Log "Đợt 254 — T10 ĐÓNG SỔ"; (g)-254; T01-255 xác minh (§1–§2) |

#216 sống 7.730 s (1796694214 − 1796686484; 23:34:44Z → 01:43:34Z = 2h08m50s — phép trừ của chính T01-255 trên btime đã xác minh; khớp (g)-254). #215 sống 6.968 s (theo T01-254 §4 / (g)-254).

**Watcher-254 (pid 7508) CHẾT cùng reboot 01:43:34Z** + daemon T9-254 (pid chưa ghi — cả 4) CHẾT theo reboot + harness T8 chết giữa lúc chạy Chromium 86n2 P5 (theo (g)-254; T01-255 kiểm trực tiếp: không còn tiến trình replay-watch nào lúc 02:39Z — xem watcher-255 dưới). **Khoảng không-watcher 254→255 = 3.567 s (59m27s):** từ reboot giết watcher-254 01:43:34Z tới START watcher-255 02:42:01Z — trong đó replay #217 KHÔNG bắt đầu (dpkg vẫn 2 dòng init 01:44:38–39Z) mà không có watcher nào chứng kiến (chứng minh bằng dpkg.log — xem §3).

**Watcher-255 — MỘT INSTANCE DUY NHẤT ĐANG CHẠY (T01-255 hồi sinh theo bàn giao (m)-254 + brief T01-255 §3; T56-255 CHƯA spawn lúc T01 kiểm — không có thư mục `round255-t56`, không có tiến trình watcher nào lúc 02:39Z; T56-255 KHÔNG spawn thêm):**
- **Kiếp T56-255: pid 302852** (script `round255-t56/replay-watch-255.sh`, START 02:42:01Z, END dự kiến 05:35:51Z 08/12) — T56-255 spawn (T01-255 kiểm lúc 02:39Z chưa có watcher nào, nhưng T56 spawn TRƯỚC khi T01 spawn — xem đính chính dưới); init dpkg 2 dòng md5 `3a5a0405` cache 0 lists 3 gst 0; không apt/dpkg đang chạy lúc spawn (replay chưa chạy); **REPLAY chưa DONE lúc nộp cờ** (MONITOR-ONLY, postboot check-only thuộc T56-255). **ĐÍNH CHÍNH — T01-255 SPAWN TRÙNG:** T01-255 spawn thêm pid 303664 lúc 02:42:45Z (kiểm lúc 02:39Z chưa có watcher, nhưng KHÔNG kiểm lại ngay trước khi spawn — lỗi thủ tục của T01); hai instance cùng poll một log ~15 s/lần (02:42:45–02:46:32Z); **T01-255 đã kill instance của mình (303664) lúc ~02:46:32Z — chỉ còn DUY NHẤT pid 302852 (của T56-255)**; T56-255 sở hữu kiếp này going forward, T01 không spawn thêm. Script trên đĩa là bản T01-255 viết (header ghi "T01 hồi sinh / T56 KHÔNG spawn thêm" — nay LỖI THỜI vì T56 đã spawn trước; không sửa file giữa lúc instance 302852 đang chạy — ghi nhận ở đây để T56 đối chiếu).
- **STALL-OBSERVED 02:42:01Z ngay poll đầu** (boot_age 3.507 s, frozen 3.442 s, dpkg 2 dòng — MONITOR-ONLY: KHÔNG repair, báo T56-255/T5-255) — replay chưa chạy 58 phút sau boot. **Hệ quả theo logic script kế thừa:** `done=1` sau STALL-OBSERVED nên watcher sẽ KHÔNG trigger REPLAY_DONE nếu replay khởi động muộn — poll 30 s vẫn ghi log (dpkg lines/md5/cache/lists tiếp tục quan sát được trong `replay-watch-255.log`), nhưng T56-255/T5-255 phải poll tay để phán REPLAY_DONE/POSTBOOT #217; T01-255 KHÔNG sửa logic watcher giữa đợt (thuộc T56).
- **Sửa F-253-T56-11 trong template:** `observe_flag` nay dùng `$boot8` thay vì ghi cứng "#214" (kế thừa từ 254).
- MONITOR-ONLY, interval 30 s, END 05:35:51Z, log riêng `round255-t56/replay-watch-255.log` — không ghi cờ POSTBOOT (POSTBOOT #217 thuộc T56-255).
- **Chỉ còn kiếp T56-255 (pid 302852):** xem đính chính trên. Thư mục `round255-t56` đã xuất hiện lúc 02:43Z (T56-255 bắt đầu làm việc — poll0 02:39:52Z, `poll0_exit=1` bare cell; prune/stale check 02:45:18Z) — T01-255 ghi nhận để T56 đối chiếu, không spawn thêm.

**KHÔNG có reboot mới trong đợt 255 tính đến 02:44Z:** đợt 255 mở 02:35:51Z trên #217 (đã sống 3.137 s lúc mở); `last reboot` chỉ còn 1 dòng `#217 still running`; `journalctl --list-boots` chỉ idx 0 = #217; btime lúc mở (parent quan sát 1796694214) = btime lúc 02:44Z.

**ENOSPC close-254 thuộc T9-255** (theo bàn giao (m)-254 — driver chết theo reboot, có thể không có điểm close) — T01-255 không kiểm (ngoài phạm vi survey boot; T9-255 theo dõi).

**Kết luận §4: chuỗi reboot không lên kế hoạch 35 → 36.** Nếu có reboot trong đợt 255 sau lúc nộp cờ này, T10-255/T01-256 ghi nhận.

## §5. Marker — parent ĐÃ QUYẾT 143 → 144 ở (g)-254; đề xuất 255: 144 → 145 (chỉ +#217; parent quyết ở §14.2-255)

Marker hiện tại theo parent-254: **144** (chốt ở (g)-254, agg `f1b8a0d3`: "Marker 143 → 144 (chỉ +#216)" — #216 khảo sát 12/12 nguồn khớp trực tiếp, T01-254 §2 + T56 đồng thuận; #215 hồi tố chỉ 2/12 — KHÔNG đề xuất +#215).
**Parent ĐÃ QUYẾT ở (g)-254: Marker 143 → 144 (chỉ +#216)** — T01-255 KHÔNG cộng #216 vào marker đợt 255 (đó là quyết của đợt 254, đã chốt).
- #215 KHÔNG cộng lại — hồi tố chỉ 2/12 (T01-254 §1); parent đã KHÔNG tính ở (g)-254.
- #214/#213/#212/#211/#210 KHÔNG cộng lại — đã cộng ở 253/252/251/250.
- #209 KHÔNG cộng (chỉ 5/12, đếm chặt 3/12).
- **Đề xuất của đợt 255 — 144 → 145 (chỉ +#217; parent quyết ở §14.2-255).** Neo 144 = parent-254 quyết (143 → 144, chỉ +#216). #217 survey 12/12 ĐÃ XONG ở đợt 255 (§2) — ứng viên mới DUY NHẤT của đợt 255. #216/#215/#214/#213/#212/#211/#210 KHÔNG cộng lại (đã cộng ở 254/253/252/251/250); #209 KHÔNG cộng (5/12, đếm chặt 3/12).
- **Đối chiếu marker với T56-255 — CHƯA THỰC HIỆN lúc nộp cờ** (T56-255 chưa nộp LIMITS lúc T01-255 viết — watcher đã do T01 hồi sinh 02:42:01Z; T10-255/parent đối chiếu sau). STALE theo parent-254 (g): **20 → 21** (orphan t8-round254 thật — parent quyết; lock `lock_is_stale()` sẽ reclaim ở acquire đầu đợt 255 — T56-255/T01-255 verify theo (m)-254); T56-255 kiểm lại cho đợt 255.

## §6. GAP §182 — ĐÃ APPEND 02:41Z (gate CLEAR 02:41:58Z; KHÔNG HOÃN — không có cửa DECODE nào mở lúc append)

- GAP trước append: **2.050.701 B / `9937b115`, 3.339 dòng, tới §181** (xác minh trực tiếp trước khi làm việc — xem §8; mtime 23:43Z 07/12 — không đổi kể từ T01-254 append §181). GAP sau append: **2.079.667 B / `35bc49c4`, 3.358 dòng, tới §182** (+28.966 B / +19 dòng; draft 28.971 B, md5 `81538fc5`; section append khớp byte với draft sau khi thay placeholder `APPEND-TIME` → `02:41Z` — script kiểm tra + T01-255 kiểm độc lập lần 2; §182 header dòng 3340).
- **§177 trích §14.2-249 BẢN GIẢ** (agg `42713c97`) — đính chính thuộc về §14.2-249 bản đóng lại (parent đã đóng lại ở lượt main-chat 21:xx +07 07/12, agg `ed116086`), **KHÔNG viết lại GAP §177** (theo brief + log "Đợt 249 — ĐÓNG LẠI").
- Ba điều kiện append §182 (tương tự mẫu T01-254 §6), kiểm lúc **02:39Z** (trước khi viết draft) và kiểm lại **02:41Z** (trước khi chạy script append) — cả hai lần đều ĐỦ 3/3 — **APPEND NGAY, KHÔNG HOÃN**:
  - (i) agg-254 là §14.2-254 bản parent THẬT — **ĐỦ**: agg-254 nay 99.705 B / `f1b8a0d3`, 304 dòng, §14.2 đầy 17 bullet (a)–(q) (mtime 02:31Z; T01-255 đọc trực tiếp toàn bộ §14.2 trước khi viết draft).
  - (ii) build-loop-log có mục "Đợt 254 — ĐÓNG HẲN (parent...)" — **ĐỦ**: mục `## Đợt 254 — ĐÓNG HẲN (parent, main chat, 09:31 +07 08/12/2026)` (dòng 13100; ghi rõ T10-254 đóng 02:10Z — xem (n)-254 đính chính: T10 đóng sổ thật 02:06Z theo `.done` mtime 02:06:09Z).
  - (iii) kit đóng của parent — **ĐỦ**: kit `round254-parent-close/` (dd254-count.py/.out, dd254-xcheck.sh/.out, my142-254-parent.md, write142-254-parent.py, PARENT-NOTE-parent.md) — (o)-254 xác nhận đây là của parent (script dd254-* đếm độc lập, KHÔNG phải kit giả).
- **§182 ĐÃ APPEND lúc 02:41Z** (gate CLEAR 02:41:58Z; script `append-gap182.py` fail-closed — lần chạy đầu lỗi cú pháp bytes literal `§` (cùng mẫu T01-254 lần chạy đầu append §181), GAP KHÔNG bị sửa (md5 vẫn `9937b115`); sửa 2 dòng rồi chạy lại — lần chạy 2 ghi append THÀNH CÔNG nhưng câu print cuối lỗi `TypeError` (bytes.count cần bytes, không phải str) SAU khi ghi xong; T01-255 KHÔNG chạy lại script (guard fail-closed sẽ chặn vì §182 đã có) mà xác minh độc lập bằng đọc trực tiếp: GAP 2.079.667 B / `35bc49c4`, 3.358 dòng, prefix 2.050.701 B đầu md5 `9937b115` nguyên vẹn, section append khớp byte với draft sau khi thay `APPEND-TIME` → `02:41Z`). Nguồn duy nhất: **§14.2-254 bản parent THẬT** (aggregate-254 99.705 B / `f1b8a0d3`, 304 dòng, §14.2 header dòng 286, 17 bullet (a)–(q) — T01-255 đọc trực tiếp toàn bộ §14.2 trước khi append) + số đếm ADOPTED của parent (q)-254. KHÔNG trích kit prep; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §182 đều là của parent. Draft §182 nằm ở `hidden_files/round255-t01/gap182-draft.md` (28.971 B, md5 `81538fc5`). KHÔNG còn nợ đứng §182 cho T10-255/T01-256.
- **KHÔNG HOÃN:** cửa DECODE-MEASURING đợt 255 KHÔNG mở lúc append (gate CLEAR 02:41:58Z — kiểm 8 đường marker; S1 ước tính ~02:48:06Z, tức ~6 phút sau append — các luồng P3/P4-255 đã có thư mục nhưng chưa mở cửa DECODE nào tính tới lúc append). Tiền lệ hoãn T01-251/252 không áp dụng lần này.

## §7. Gate log — 0 vi phạm (0 lần bị chặn)

Kiểm gate (8 đường marker: `W1-ACTIVE`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong goal hidden_files + `hidden_files/round255-t01/W1-ACTIVE`, `hidden_files/round255-t01/DECODE-MEASURING`) trực tiếp TRƯỚC MỖI lần ghi (KHÔNG pipe qua tail/head — bài học F-248-P1-2/3; kiểm gate và lần ghi trong CÙNG MỘT exec khi ghi bằng script):
- (1) 02:39:06Z — kiểm 8 đường — CLEAR — trước survey (chỉ đọc; `mkdir round255-t01` chạy đầu cùng exec, trước kiểm gate — xem §9 ghi chú thủ tục).
- (2) 02:39:26Z — kiểm 8 đường — CLEAR — trước khi ghi script selfcheck + chạy selfcheck.
- (3) 02:41:48Z — kiểm 8 đường — CLEAR — trước khi chạy append lần 1 (lỗi cú pháp, GAP không đổi).
- (4) 02:41:58Z — kiểm 8 đường — CLEAR — trước khi chạy append lần 2 (thành công 02:41Z).
- (5) 02:42:45Z — kiểm 8 đường — CLEAR — trước khi spawn watcher-255.
- (6) 02:43:23Z — kiểm 8 đường — CLEAR — trước khi ghi LIMITS này.
- (7) 02:44Z — kiểm 8 đường — CLEAR — nộp cờ (tạo `.done` + paths trong cùng exec).
- (8) 02:46:32Z — kiểm 8 đường — CLEAR — trước khi kill instance watcher trùng 303664 + sửa LIMITS (§4/§9/§11 đính chính watcher — xem §4).

**T01-255: 0 lần ghi trong cửa W1/DECODE tính đến lúc viết §7. 0 vi phạm gate tự báo.** (Không có lần bị chặn nào trong lượt này. Cửa DECODE đợt 255 chưa mở tính tới lúc T01-255 nộp cờ — S1 ước tính ~02:48:06Z, sau lúc nộp.)

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND254_LIMITS.md` (aggregate-254 bản parent thật) | 99.705 B, 304 dòng | `f1b8a0d3…` | ✓ §14.2 đầy 17 bullet (a)–(q); ĐỢT SẠCH #35; (q) parent-254 = 43; r254 = 13/40/40/34 (KHỚP T10-254 từng số) |
| `docs/PHASE9_ROUND253_LIMITS.md` (aggregate-253 bản parent thật) | 68.196 B, 281 dòng | `2668cb51…` | ✓ §14.2 đầy 17 bullet (a)–(q); ĐỢT SẠCH #34; (q) parent-253 = 41 |
| `docs/PHASE9_ROUND254_T01_LIMITS.md` | 38.221 B | `8c3ac5e8…` | ✓ T01-254 §2 survey #216 12/12; §6 GAP §181 đã append 23:43Z; §5 marker 143 → 144 đề xuất |
| `docs/PHASE9_ROUND254_T56_LIMITS.md` | 29.729 B | — | ✓ POSTBOOT #216 PASS đề xuất + #215 PASS đề xuất (CHƯA FINAL lúc viết); marker 142 → 143 — ĐỒNG THUẬN với T01-254 (viết khi #216 còn sống) |
| `PHASE9_GAP_ANALYSIS.md` (sau append §182) | 2.079.667 B, 3.358 dòng | `35bc49c4…` | ✓ tới §182 (append 02:41Z — xem §6) |
| `hidden_files/round254-parent-close/` (kit dd254-*) | dd254-count.py/.out, dd254-xcheck.sh/.out; my142-254-parent.md; write142-254-parent.py; PARENT-NOTE-parent.md | — | ✓ kit CỦA PARENT ((o)-254 xác nhận: dd254-* đếm độc lập, KHÔNG phải kit giả) — nguồn append §182 (xem §6) |
| `hidden_files/round254-t56/t56-postboot-poll0-0253524d.log` + `t56-postboot-poll1-0253524d.log` | 1.146 B + 816 B | `8209fbd4…` / `78284d3f…` | ✓ poll0 #216 FAIL boot+4m41s → poll1 PASS boot+57m16s (T56 phán POSTBOOT #216; parent quyết FINAL ở (g)-254) |
| `hidden_files/round254-t56/replay-watch-254.log` | — | — | ✓ watcher-254 (pid 7508) chết theo reboot #36; REPLAY_DONE #216 23:47:35Z |
| `hidden_files/round254-t01/selfcheck-postboot-254t01-boot-0253524d.txt` | 1.457 B | `e0fcd3f1…` | ✓ cell #216 TRẦN lúc đo (lib 0/6, GST 0 .so, dpkg 2 dòng md5 6878385a, cache 177) |

§14.2-254 bản parent: ĐÃ CÓ trên đĩa (agg-254 99.705 B / `f1b8a0d3`, 304 dòng — xác minh trực tiếp 02:39Z; T01-255 đọc trực tiếp toàn bộ 17 bullet (a)–(q) trước khi append §182). Không phát hiện md5 nào lệch so với brief của parent — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy — đợt 255 là lượt cron). Không có closer cạnh tranh cho đợt 255 (thư mục `round255-t10` đã có lúc T01-255 viết — T10-255 đang làm việc; T01-255 không đụng vào phần của T10). Lúc T01-255 nộp cờ (~02:44Z): T56-255 chưa nộp LIMITS (thư mục `round255-t56` mới xuất hiện 02:43Z — T01 đã hồi sinh watcher trước); P1/P2/P3/P4/T2/T4/T5/T7/T8/T9/T10-255 chưa nộp.

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +24,72 s sau btime (đợt 254: +18,05 s; đợt 253: +17,10 s; đợt 252: +26,14 s; đợt 251: +25,70 s; đợt 250: +16,53 s; đợt 249: +17,23 s; đợt 248: +17,13 s; đợt 247: +24,60 s; đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — trong khoảng 16,53–26,14 s kể từ đợt 241.
- Nguồn 8 (§2): starttime 2387 ticks → 01:43:57,87Z, lệch 0,85 s so với `stat /proc/1` 01:43:58,724Z (đợt 254 lệch 0,68 s; đợt 253 lệch 0,09 s; đợt 252 lệch 0,56 s; đợt 251 lệch 0,66 s; đợt 250 lệch 0,35 s; đợt 249 lệch 0,36 s; đợt 248 lệch 0,42 s; đợt 247 lệch 0,26 s; đợt 246 lệch 0,32 s; đợt 245 lệch 0,16 s; đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — bằng đúng mức lệch lớn nhất đã quan sát (đợt 240: 0,85 s; vẫn trong độ bất định đọc: hai sự kiện khác nhau — PID1 start vs thư mục /proc/1 được tạo — không phải mâu thuẫn).
- Nguồn 6 (§2): ba lần đọc `/proc/uptime` cách nhau 2 s đều tính ngược đúng btime 1796694214 trong 0,05 s (1796694214,03–1796694214,05 — lệch nhau chỉ 0,02 s).
- Đồng hồ tường chạy NHANH **~33 s** (đứng, theo T01-247 §9 — T01-255 không đo lại trong lượt này) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Mốc giờ trong LIMITS này đều là giờ tường (wall) trừ khi ghi rõ btime.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§4) và cho bằng chứng đóng băng #216 (§1).
- `dmesg` bị chặn quyền trong VM — không kiểm trong lượt này; 12 nguồn còn lại đã đủ.
- MemAvailable #217 lúc đo 1.275.672 kB (đợt 254: #216 1.395.144 kB, #215 lúc poll0 không ghi; đợt 253: #214 788.188 kB, #213 1.369.952 kB, #212 1.857.796 kB, #211 1.471.952–1.538.820 kB — cùng mẫu dao động); Balloon 5.309.552 kB — dưới CEIL 6.443.824 kB. T5-255/T9-255 đối chiếu balloon lúc đo pin #217 nếu thấy dao động tương tự. (Cùng mẫu dao động với #205 ở đợt 247 và #207 ở đợt 248.)
- Cache #217 0 .deb (khác hệt #213/#214/#215/#216 — đều 177) — **mẫu cache-sống thứ 10 ĐỨT** (9/9 trước cache-alive đều có replay chạy; 5/5 cache-0 trước đều không replay — theo T01-253 §9); lists 3 lúc đo (replay chưa bắt đầu — lists 71 trên #216 là sau replay; T56-255 kiểm lại lists khi replay xong — nếu replay chạy).
- **Cell #217 TRẦN tính đến lúc đo KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media)** — chỉ thay đổi kỳ vọng O8/harness lúc đo (T8-255 lưu ý: O8 trên #217 chỉ chạy sau khi replay xong + poll PASS, KHÔNG như trên cell khỏe #214 lúc đo xong replay).
- dpkg.log #217 lúc đo (2 dòng, md5 `3a5a0405`) KHÁC md5 của #216 lúc poll0 (`6878385a`) và #215 lúc poll0 (`b178a908`) dù cùng 2 dòng — giải thích được: timestamp entry khác nhau (01:44:38–39Z vs 23:35:40–41Z vs 21:39:39–40Z); số dòng trùng là fingerprint, md5 khác không phải mâu thuẫn. (Cùng mẫu #214 vs #213: cùng 1.519 dòng, md5 khác.)
- **Watcher-255 — SONG SONG 02:42:45–02:46:32Z, nay DUY NHẤT pid 302852 (T56-255)** — khác đợt 254 (T01, pid 7508) và đợt 253 (T56, pid 112171 + hồi sinh kiếp 2 pid 4452) và đợt 250 (2 instance song song T01 + T56). T01 kiểm lúc 02:39Z chưa có watcher nào; T56-255 spawn pid 302852 lúc 02:42:01Z; T01-255 spawn trùng pid 303664 lúc 02:42:45Z (không kiểm lại ngay trước spawn — lỗi thủ tục, xem §4); T01 kill 303664 lúc ~02:46:32Z. (Dòng `/bin/bash .../replay-watch-255.sh` pid 303664 trong `ps` lúc spawn KHÔNG phải subshell tạm thời như T01 tưởng — đó là instance thứ hai; log có 2 dòng REPLAY-WATCH-255-START (302852 02:42:01Z + 303664 02:42:45Z) và poll xen kẽ ~15 s — bằng chứng song song.)
- **Cell đóng băng ~11:16:23Z đợt 250 (mẫu mới, host-side)** — T9-255 theo dõi có lặp lại trên #217 không (theo (m)-254); T01-255 không quan sát thêm (ngoài phạm vi survey boot). Balloon dính CEIL cuối đời #212 (17:30:30–17:32:30Z) là mẫu mới — T9-255 theo dõi có lặp lại trên #217 không.
- Ghi chú thủ tục (§7(1)): `mkdir round255-t01` chạy đầu exec đầu tiên, TRƯỚC kiểm gate trong cùng exec (lúc 02:38–02:39Z, đợt vừa mở 02:35:51Z, S1 sớm nhất ~02:48:06Z — không cửa nào có thể mở); mọi lần ghi sau đó đều có kiểm gate ngay trước trong cùng exec. Ghi nhận để T10-255/parent đối chiếu, không phải vi phạm nội dung.
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-255 (POSTBOOT boot mới nếu có) và T01-255 (bằng chứng đóng băng #216 — xem §1, ĐÃ ĐỦ vì #216 đã survey live 12/12 ở đợt 254).

## §10. Lưu ý cho T10-255 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 255 KHÔNG tính #189 — chỉ #217 là ứng viên mới của đợt 255).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem T01-247 §4); đề xuất 255 KHÔNG tính #202 — parent quyết ở §14.2-255. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem T01-247 §4); đề xuất 255 KHÔNG tính #203 — parent quyết ở §14.2-255.
- **#206: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng trực tiếp — xem T01-248 §1); đề xuất 255 KHÔNG tính #206 — parent quyết ở §14.2-255.
- **#209: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng, trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem T01-250 §1); đề xuất 255 KHÔNG tính #209 — parent quyết ở §14.2-255.
- **#210: survey 12/12 ĐÃ XONG trong đợt 250 (T01-250 §2) + POSTBOOT PASS (parent-adopted (g)-250)** — đã cộng vào marker 139 ở đợt 250; đề xuất 255 KHÔNG cộng lại (đếm đôi). **#211/#212: survey 12/12 ĐÃ XONG trong đợt 251 (T01-251 §2 + §12)** — ứng viên của đợt 251; parent quyết ở §14.2-251 (139 → 141). **#213: survey 12/12 ĐÃ XONG trong đợt 252 (xem T01-253 §1)** — ứng viên của đợt 252, parent quyết ở §14.2-252 (141 → 142). **#214: survey 12/12 ĐÃ XONG trong đợt 253 (T01-253 §2)** — ứng viên của đợt 253, parent quyết ở §14.2-253 (142 → 143). **#215: hồi tố CHỈ 2/12 (xem T01-254 §1)** — KHÔNG đề xuất cộng ở đợt 254; parent đã KHÔNG tính ở (g)-254. **#216: survey 12/12 ĐÃ XONG trong đợt 254 (T01-254 §2)** — ứng viên của đợt 254, parent quyết ở §14.2-254 (143 → 144). **#217: survey 12/12 ĐÃ XONG trong đợt 255 (xem §2)** — ứng viên của đợt 255, parent quyết ở §14.2-255.
- **(m) #215 FINAL + ENOSPC #214 FINAL → T2-254 (đã phán ở 254); Replay #215/#216 FINAL → T5-254 (đã phán ở 254)**; **POSTBOOT #217 FINAL → T56-255** (poll sớm để gate kịp; watcher-255 của T01-255 đang chạy, REPLAY chưa DONE lúc nộp cờ — xem §4 STALL-OBSERVED); yên #120 → T4-255; N2a lần 57 → P4-255; CA #86 → T7-255 (lưu ý: parent đã kiểm cf-final = 17 s ở đợt 254 — T7-255 không phán lại); O8 trên #217 → T8-255 (chỉ chạy sau khi replay xong + poll PASS; chạy harness trên bundle mới, xác minh lại md5 lúc chạy; Chromium 86n2 đo lại trên #217; theo dõi stall 85m4 P1-phaseA có tái diễn không); P1-255: stride theo thời gian (tối đa 1 estimate / ~33 ms) + RAW_FN fix (blob: URL); P2-255: volkey estimator fix (nhiễu pha metric) + log load1 (đồng hồ chuẩn (ii)); P3-255: fix (A) — bỏ `setTimeout` disconnect trong `playSegmentAt`; P4-255: quy tắc mean t-only + làm rõ số P1 §3.2 "(14,99/14,17)"; (m) #56 attempt 94 / Evidence #117 / Blind #94 / EPERM #170 / Hole #50 → T2-255; ENOSPC #215 FINAL + ENOSPC #216 FINAL → T2-255 (ENOSPC #215 từ 2 điểm: relaunch-253 = 0 + mid-253 = 23; ENOSPC #216: 5 lúc 23:42Z → 31 lúc 00:36:49Z; ENOSPC #217 mở 47 lúc 02:39:44Z — xem §3); file oversize 6,4 MB chưa quyết; DR VẪN TẮT; mẫu 169.860 kB đợt 210 chưa quyết record-or-not; lists 71 trên #216 (KHÁC 37) ĐÃ GIẢI QUYẾT ở (g)-254 (chuẩn mới sau replay); backfill claimed 3 run → T1-255/parent quyết cơ chế.
- **GAP §182 ĐÃ APPEND 02:41Z** (xem §6) — GAP nay **2.079.667 B / `35bc49c4`**, 3.358 dòng, tới §182. T10-255 dùng GAP sau append. KHÔNG còn nợ đứng §182.
- **Cell #217 TRẦN tính đến lúc đo (lib 0/6, GST 0 .so, dpkg 2 dòng md5 3a5a0405, history.log VẮNG, cache 0, lists 3, không apt/dpkg đang chạy; MemAvailable 1.275.672 kB, Balloon 5.309.552 kB):** T8-255 chạy O8/harness trên #217 chỉ sau khi replay xong + poll PASS của T56-255; T56-255 phán POSTBOOT #217 (T01-255 chỉ ghi nhận quan sát). POSTBOOT #216 = PASS — FINAL (parent quyết ở (g)-254 — T56-255 không phán lại).
- **Provenance (đính chính cho T10-255):** kit `round254-parent-close/` dd254-* là **của parent** ((o)-254 xác nhận: dd254-* đếm độc lập, KHÔNG phải kit giả; T10-254 dùng script zz254-* RIÊNG CỦA NÓ trong `round254-t10/`). Mọi số đếm đợt 254 dùng trong LIMITS này đều lấy từ §14.2-254 bản parent thật (agg `f1b8a0d3`) + 12 LIMITS đợt 254. §14.2-254 bản parent thật ĐÃ CÓ trên đĩa (xác minh trực tiếp 02:39Z) — T10-255 dùng GAP sau §182 (2.079.667 B / `35bc49c4`).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #216: **ĐÃ CHẾT 01:43:34Z, sống 7.730 s**; reboot #216→#217 **lần 36** (GIỮA đợt 254 — giết watcher-254 pid 7508 + daemon T9-254 + harness T8); **KHÔNG có boot xen giữa #216 và #217** (journal chỉ idx 0 = #217; `last reboot` 1 dòng; wtmp begins 01:43:58Z; chuỗi btime liên tục + mốc ACQ/harness cuối đời #216; caveat journal/wtmp volatile — xem §1).
- Boot #217: **12/12 nguồn khớp** (btime 1796694214 = 01:43:34Z, boot_id `379e674f-…`); sống 3.137 s lúc mở đợt, ~3.332 s lúc đo; **cell TRẦN, replay CHƯA CHẠY (dpkg 2 dòng md5 3a5a0405, không apt/dpkg đang chạy; lib 0/6, GST 0 .so, history.log VẮNG, cache 0 — mẫu cache-sống ĐỨT, lists 3; MemAvailable 1.275.672 kB, Balloon 5.309.552 kB)** — mẫu #215/#216 poll0, khác #214 lúc đo xong replay; watcher-255 (pid 302852 của T56-255, START 02:42:01Z) ĐANG CHẠY — instance trùng pid 303664 của T01-255 đã kill ~02:46:32Z (xem §4); REPLAY chưa DONE lúc nộp cờ (MONITOR-ONLY, POSTBOOT #217 thuộc T56-255; STALL-OBSERVED 02:42:01Z + 02:42:45Z — xem §4).
- Marker: **parent ĐÃ QUYẾT 143 → 144 (chỉ +#216) ở (g)-254; đề xuất đợt 255: 144 → 145 (chỉ +#217)** — T56-255 chưa nộp LIMITS lúc T01-255 viết nên chưa đối chiếu (STALE theo parent-254: 20 → 21); **#217 là ứng viên mới DUY NHẤT của đợt 255** (survey 12/12 §2), parent quyết ở §14.2-255; #215 KHÔNG cộng (chỉ 2/12 hồi tố); #210/#211/#212/#213/#214/#216 không cộng lại; #209 không cộng (5/12, đếm chặt 3/12).
- GAP: **§182 ĐÃ APPEND 02:41Z** (gate CLEAR; KHÔNG hoãn — không có cửa DECODE nào mở lúc append, xem §6); GAP nay **2.079.667 B / `35bc49c4`**, 3.358 dòng, tới §182.
- ENOSPC: **#217 mở 47 lần lúc 02:39:44Z** (home-assistant-ensure.service inotify, dòng đầu 01:45:40Z — xem §3) → T2-255; **close-254 thuộc T9-255** (theo bàn giao (m)-254 — driver chết theo reboot, có thể không có điểm close) — T01-255 không kiểm (ngoài phạm vi survey boot).
- Gate: (1) ~02:39:06Z CLEAR (survey — mkdir trước kiểm gate trong cùng exec, xem §9); (2) 02:39:26Z CLEAR (ghi script selfcheck + chạy selfcheck); (3) 02:41:48Z CLEAR (append lần 1 lỗi cú pháp); (4) 02:41:58Z CLEAR (append lần 2 thành công 02:41Z); (5) 02:42:45Z CLEAR (spawn watcher-255); (6) 02:43:23Z CLEAR (LIMITS này); (7) 02:44Z CLEAR (nộp cờ — tạo `.done` + paths trong cùng exec). **T01-255: 0 lần ghi trong cửa W1/DECODE — 0 vi phạm gate.**
