# T01-254 — KHẢO SÁT BOOT #216 (12/12) + GAP §181 ĐÃ APPEND 23:43Z

**Đợt 254** (đợt thứ 62 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 06:35:51 +07 08/12/2026 (23:35:51Z).
**HẠN CỜ ~01:35:51Z 08/12/2026; HẠN CỨNG 02:35:51Z 08/12/2026 (09:35:51 +07).** Nộp cờ ~23:46Z — GAP §181 ĐÃ APPEND 23:43Z (gate CLEAR, KHÔNG hoãn — xem §6).

**Neo parent-253 (agg docs/PHASE9_ROUND253_LIMITS.md, 68.196 B / 2668cb51, ĐỢT SẠCH #34, (q) parent-253 = 41):** r253 = 13/36/36/34; 111–253 = 1.559/4.790/4.272/4.055; 204–253 = 622/2.862/2.692/2.648; 1–253 = 2.207/10.660/7.038/7.038. Chờ push 204–253 = 622 batch / 2.862 entry / 2.692 đường dẫn / 2.648 file mới.

## §1. Bằng chứng đóng băng cho #215 — HỒI TỐ, KHÔNG ĐỦ 12/12 (chỉ 2/12 điểm có bằng chứng đóng băng trực tiếp)

Boot #215: btime **1796679516 = 2026-12-07 21:38:36Z**, boot_id **`7a958744-835d-497b-a56e-135c2112a270`** (ĐẦY ĐỦ — T5-253 đo live nhiều lần: `round253-t5/DRAFT-LIMITS.md` §9 + `t5-253-finalize-214.out` 24 PASS/0 FAIL; T4 poll logs `round253-t4/poll-t4.log` + `chain-t4.log` corroborate boot_id đầy đủ; parent (g)-253 chỉ ghi tiền tố `7a958744-…` vì đóng lúc boot còn sống). #215 chết **23:34:44Z** (btime boot kế tiếp #216, T01-254 kiểm trực tiếp nhiều lần trong lượt này), sống **6.968 s** (1h56m08s; 1796686484 − 1796679516 — phép trừ trên hai btime đã xác minh). Reboot #214→#215 lúc 21:38:36Z, **lần thứ 34**, GIỮA đợt 253; reboot #215→#216 lúc 23:34:44Z, **lần thứ 35**, ~67 s TRƯỚC khi đợt 254 mở (xem §4).

#215 KHÔNG được T01 nào khảo sát 12/12 lúc còn sống (T01-253 nộp cờ ~20:46Z, TRƯỚC khi #215 sinh 21:38:36Z; không có T01 nào khác trong đợt 253). Bằng chứng đóng băng còn lại cho #215 (T01-254 đọc trực tiếp lượt này):

- **btime + boot_id đầy đủ (nguồn 1+2)** — từ hồ sơ live của T5-253/T4-253/T56-253 (nhiều lần đo trực tiếp lúc #215 còn sống) + btime #216 làm mốc chết. T56-253 LIMITS §1 ghi đầy đủ quy trình đo sau reboot #34 (journal chỉ idx 0 = #215, first entry 21:39:00Z; wtmp begins 21:38:59Z; `last reboot` 21:38 still running; `who -b` Dec 7 21:38; stat /proc/1 21:38:59,59Z (+23,6 s: kernel init); /proc/uptime 115,43 s lúc 21:40:31Z → tính ngược 21:38:35,6Z ✓ btime, lệch 0,4 s).
- **POSTBOOT #215: FAIL → PASS (đề xuất, CHƯA FINAL lúc đóng 253 — boot còn sống; nay FINAL-eligible → T56-254):** poll0 FAIL boot+2m14s, 1.146 B / `e7f95f9e` (bare cell: lib 0/6 MISS, GST dir KHÔNG TỒN TẠI 0 .so, dpkg.log 2 dòng md5 `b178a908`, history.log VẮNG, lists 3, cache 177, apt pid 834 ĐANG CHẠY — T56-253 LIMITS §1; file `t56-postboot-poll0-7a958744.log` 1.146 B, md5 `e7f95f9e…` — T01-254 kiểm trực tiếp) → poll1 PASS boot+23m15s + watcher check-only byte-identical 816 B / `dadb38bc` (`t56-postboot-poll1-7a958744.log` 816 B + `t5-postboot-poll0-7a958744.log` 816 B, md5 `dadb38bc…` cả hai — T01-254 kiểm trực tiếp; `poll0-215-meta.txt` exit=1, `poll1-215-meta.txt` exit=0, gate_retries=0).
- **Replay #215 CHẠY VÀ XONG (khác #211 trần cả đời):** dpkg 2 dòng lúc 21:39:40Z → 305 dòng lúc 21:42:11Z → **1.519 dòng md5 `310eb5f5`, entry cuối 21:46:38Z "status installed libc-bin"**; bracket **(boot+1m03s, boot+8m02s]** (entry đầu 21:39:39Z → cuối 21:46:38Z); history.log TỒN TẠI (39.183 B); cache 177; lists 71 (KHÁC 37 — chưa giải thích, T56-254 kiểm lại); gst_sys 269; 0 apt/dpkg lúc 22:01:41Z (T56-253 LIMITS §1). Watcher-253 kiếp 2: **212 poll boot `7a958744`, poll cuối 23:25:21Z vẫn 1.519/`310eb5f5`, cache 177, lists 71, gst 269** (log 272 dòng — T01-254 đếm trực tiếp); REPLAY_DONE #215 21:47:25Z.
- **T4: 65 poll trên #215** (75 trên #214 + 65 trên #215 = 140 poll thật); yên #118 0 lượt hợp lệ.
- **ENOSPC/inotify SỐNG trên #215:** journal #215: **16 lần lúc 22:02Z** (tới 22:01:56Z) — T56-253 ghi nhận (journal nay đã mất theo reboot #35).
- **Watcher-253 kiếp 2 (pid 4452, respawn 21:40:50Z trên #215) CHẾT theo reboot #35** + daemon T9-253 (pid 3809–3812) CHẾT theo reboot #35 (log "Đợt 254 — MỞ" + brief parent ghi nhận; T01-254 kiểm trực tiếp: không còn tiến trình replay-watch nào lúc 23:40Z — xem §4).

**KHÔNG CÒN nguồn live nào cho #215:** journal #215 ĐÃ MẤT (`journalctl --list-boots` chỉ còn boot hiện tại #216 — T01-254 kiểm trực tiếp 23:39:41Z); wtmp nay là của #216 (begins 23:35:02Z); /proc/uptime, stat /proc/1, /proc/1/stat, systemd-analyze, `last reboot`, `who -b` đều là của #216.

**Đếm chặt: chỉ 2/12 điểm (btime, boot_id) có bằng chứng đóng băng trực tiếp; 10/12 còn lại (uptime -s, who -b, journal list-boots, /proc/uptime, stat /proc/1, /proc/1/stat, systemd-analyze, last reboot, wtmp, journal first entry) KHÔNG còn nguồn.** Hồ sơ phụ (dpkg frozen md5 `310eb5f5`, postboot poll logs, watcher 212 poll, T4 65 poll) corroborate nhưng KHÔNG thuộc 12 nguồn survey.

**KẾT LUẬN §1: #215 KHÔNG đủ 12/12 → T01-254 KHÔNG đề xuất cộng #215 vào marker ở đợt này** (theo tiền lệ (g)-253 + tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01" + tiền lệ #202 (parent KHÔNG tính ở (g)-247) + #206 (parent KHÔNG tính ở (g)-248) + #209 (parent KHÔNG tính)). POSTBOOT #215 PASS đề xuất KHÔNG tự động cộng marker (marker cần survey 12/12 của T01 theo lệ đứng — T56-253 đã ghi ở LIMITS §1). Parent quyết ở §14.2-254.

## §2. Survey boot #216 — 12/12 nguồn KHỚP (boot của đợt 254, đo trực tiếp)

Boot hiện tại là **#216**: btime **1796686484 = 2026-12-07 23:34:44Z**, boot_id **`0253524d-e2a3-45bd-ae99-398d9197a91c`** — khớp brief parent về btime + boot_id, và SỐ BOOT #216 được xác minh độc lập từ chuỗi survey: boot trước là #215 (btime 1796679516, boot_id `7a958744-835d-497b-a56e-135c2112a270`, §1), nên boot hiện tại là boot KẾ TIẾP sau #215, tức #216 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #214→#215 lần 34, #215→#216 lần 35 (xem §4); xảy ra ~67 s TRƯỚC khi đợt 254 mở (23:35:51Z). Đợt 254 mở trên #216 đã sống 67 s lúc mở — KHÔNG có reboot mới trong đợt 254 tính đến 23:43Z (xem §4).

| # | Nguồn | Giá trị quan sát (lúc đo 23:39:41–23:39:47Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796686484` (đọc 23:38:48Z, 23:39:41Z, 23:40:26Z trong selfcheck — không đổi) | ✓ = 23:34:44Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `0253524d-e2a3-45bd-ae99-398d9197a91c` | ✓ |
| 3 | `uptime -s` | `2026-12-07 23:34:44` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 7 23:35` | ✓ (làm tròn phút — btime 23:34:44 → 23:35) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 23:35:02 UTC | ✓ |
| 6 | `/proc/uptime` | 297,14 s lúc epoch 1796686781 → tính ngược 1796686483,86; 299,15 s lúc epoch 1796686783 → 1796686483,85; 301,16 s lúc epoch 1796686785 → 1796686483,84 | ✓ (3 lần đọc đều tính ngược đúng btime trong 0,16 s) |
| 7 | `stat /proc/1` | `2026-12-07 23:35:02.047958421 +0000` | ✓ (+18,05 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1737 ticks = 17,37 s sau boot → 23:35:01,37Z | ✓ khớp nguồn 7 (lệch 0,68 s — xem §9) |
| 9 | `systemd-analyze` | userspace 2,112 s; default.target sau 135ms | ✓ (nhất quán với PID1 23:35:02Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Mon Dec 7 23:35 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Mon Dec 7 23:35:02 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-07T23:35:02+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG KIỂM trong lượt này** (bị chặn quyền `Operation not permitted` ở mọi boot trước — T01-248 §2; không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu).

**Kết luận §2: boot #216 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 23:39:41Z = 297 s (~4m57s); lúc mở đợt 254 (23:35:51Z) = 67 s; lúc kiểm lại 23:43:12Z = 508 s (~8m28s).

## §3. Cell-health #216 — CELL TRẦN, REPLAY ĐANG CHẠY (mẫu #215 poll0, KHÁC #214 lúc đo xong replay)

Selfcheck cùng thủ tục T8-240/T01-241..253 (script `selfcheck-postboot-254t01.sh`, chạy 23:40:26Z; file `selfcheck-postboot-254t01-boot-0253524d.txt`, 1.457 B, md5 `e0fcd3f1` — trong `hidden_files/round254-t01/`):

- **lib 0/6 MISS — CẢ 6 ĐỀU THIẾU** (libgstreamer-1.0.so.0, libEGL.so.1, libavif.so, libdw.so.1, libevdev.so.2, libevent-2.1.so.7) — giống #215 lúc poll0 (0/6) và #211 lúc đo (0/6 THIẾU); ngược hẳn #214 lúc đo (6/6 CÓ).
- **GST TRẦN:** plugin dir **0 .so**, libgst\* 0, **`gst-inspect-1.0` VẮNG**, gst-plugin-scanner VẮNG — giống #215 poll0 (GST dir KHÔNG TỒN TẠI); khác #214 lúc đo (269 .so, libgst\* 79, gst-inspect 1.624 plugin).
- **dpkg.log 2 dòng** (md5 `6878385a`, entry 23:35:40Z + 23:35:41Z "startup packages configure") — **replay MỚI BẮT ĐẦU (boot+0m56s–0m57s)**; apt pid 825 ĐANG CHẠY lúc đo; **`/var/log/apt/history.log` VẮNG**; lists 3; cache **177 .deb** (SỐNG qua reboot — mẫu cache-sống thứ 10 nếu replay chạy: 9/9 trước đều có replay chạy).
- **Không apt/dpkg nào khác đang chạy lúc đo ngoài apt pid 825** — replay đang cài, chưa xong.
- **RAM:** total 7.934 MB; **MemAvailable 1.395.144 kB lúc 23:40:26Z** (đợt 253: #214 788.188 kB; #213 1.369.952 kB; #212 1.857.796 kB; #211 1.471.952–1.538.820 kB — cùng mẫu dao động, xem §9); **Balloon 4.913.108 kB** — dưới CEIL 6.443.824 kB. Swap used 249 MB / 1.023 MB.
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, chromium_headless_shell-1187/1254, ffmpeg-1011/1013, firefox-1572, webkit-2388) — kiểm trực tiếp lượt này 23:40Z (đĩa bền qua reboot, chỉ stack hệ thống bị reset).
- Journal chỉ giữ #216, first entry 23:35:02.

**#216 là CELL TRẦN tính đến lúc đo (boot+5m42s): replay ĐANG CHẠY, chưa xong** — cùng mẫu #215 lúc poll0 (boot+2m14s), khác #214 lúc đo (replay xong boot+16m58s) và #213 (xong boot+4m38s). **T01-254 chỉ ghi nhận quan sát, không phán POSTBOOT** — POSTBOOT #216 thuộc T56-254 (poll sớm để gate kịp). **Hệ quả cho các luồng đợt 254:** O8/harness chỉ chạy trên #216 sau khi replay xong + poll PASS; nếu replay khởi động muộn trong đợt, T56-254/T5-254 ghi rõ mốc (tiền lệ #199/#204/#206). **Lưu ý:** replay #216 chạy trong khoảng CÓ watcher (watcher-254 spawn 23:41:03Z — xem §4; dpkg 2 dòng 23:35:40–41Z là 67 s đầu không-watcher) — khác #214 (replay chạy và xong trong khoảng không-watcher 19:36:25Z → 20:40:59Z).

## §4. Chuỗi reboot không lên kế hoạch — lần thứ 35 (reboot #215→#216 lúc 23:34:44Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-253 §4):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #211→#212 lúc 15:36:00Z 07/12 (GIỮA đợt 251) | **lần thứ 31** | T01-251 §12 |
| #212→#213 lúc 17:34:27Z 07/12 (1m24s TRƯỚC khi đợt 252 mở) | **lần thứ 32** | Log "Đợt 252 — MỞ"; T01-252 xác minh (§1–§2) |
| #213→#214 lúc 19:36:25Z 07/12 (GIỮA đợt 252) | **lần thứ 33** | Log "Đợt 252 — T10 ĐÓNG SỔ"; (g)-252; T01-253 xác minh (§1–§2) |
| #214→#215 lúc 21:38:36Z 07/12 (GIỮA đợt 253) | **lần thứ 34** | Log "Đợt 253 — T10 ĐÓNG SỔ"; (g)-253; T01-254 xác minh (§1) |
| **#215→#216 lúc 23:34:44Z 07/12 (~67 s TRƯỚC khi đợt 254 mở)** | **lần thứ 35** | Log "Đợt 254 — MỞ"; T01-254 xác minh lượt này (§1–§2) |

#215 sống 6.968 s (1796686484 − 1796679516; 21:38:36Z → 23:34:44Z = 1h56m08s — phép trừ của chính T01-254 trên btime đã xác minh; khớp brief parent). #214 sống 7.331 s (theo T01-253 §4 / (g)-253).

**Watcher-253 kiếp 2 (pid 4452) CHẾT cùng reboot 23:34:44Z** + daemon T9-253 (pid 3809–3812) CHẾT theo reboot (log "Đợt 254 — MỞ" + brief parent ghi nhận; T01-254 kiểm trực tiếp: không còn tiến trình replay-watch nào lúc 23:40Z — xem watcher-254 dưới). **Khoảng không-watcher 253→254 = 379 s (6m19s):** từ reboot giết watcher-253 kiếp 2 23:34:44Z tới START watcher-254 23:41:03Z — trong đó replay #216 bắt đầu (dpkg 2 dòng 23:35:40–41Z) mà không có watcher nào chứng kiến 67 s đầu (chứng minh bằng dpkg.log — xem §3).

**Watcher-254 — MỘT INSTANCE DUY NHẤT ĐANG CHẠY (T01-254 hồi sinh theo bàn giao (m)-253 + brief T01-254 §3; T56-254 CHƯA spawn lúc T01 kiểm — không có thư mục `round254-t56`, không có tiến trình watcher nào lúc 23:40Z; T56-254 KHÔNG spawn thêm):**
- **Kiếp T01-254: pid 7508** (script `round254-t56/replay-watch-254.sh`, START 23:41:03Z, END dự kiến 02:35:51Z 08/12) — spawn tay bằng đường dẫn tuyệt đối, KHÔNG dùng `cd ... && nohup ... &` (bài học đứng (m)-253 — T9-253 §1); init dpkg 2 dòng md5 `6878385a` cache 177 lists 3 gst 0; apt pid 825 đang chạy lúc spawn (replay đang chạy); **REPLAY chưa DONE lúc nộp cờ** (MONITOR-ONLY, postboot check-only thuộc T56-254).
- **Sửa F-253-T56-11 trong template:** `observe_flag` nay dùng `$boot8` thay vì ghi cứng "#214".
- MONITOR-ONLY, interval 30 s, END 02:35:51Z, log riêng `round254-t56/replay-watch-254.log` — không ghi cờ POSTBOOT (POSTBOOT #216 thuộc T56-254).
- **Không có kiếp T56-254:** T56-254 chưa spawn watcher trong lượt này (brief T56-254 giao hồi sinh — T01 đã làm trước vì kiểm lúc 23:40Z chưa có gì; T56 dùng kiếp này, KHÔNG spawn thêm).

**KHÔNG có reboot mới trong đợt 254 tính đến 23:43Z:** đợt 254 mở 23:35:51Z trên #216 (đã sống 67 s lúc mở); `last reboot` chỉ còn 1 dòng `#216 still running`; `journalctl --list-boots` chỉ idx 0 = #216; btime lúc mở (parent quan sát 1796686484) = btime lúc 23:43Z.

**ENOSPC close-253 23:30Z thuộc T9-254** (theo bàn giao (m)-253) — T01-254 không kiểm (ngoài phạm vi survey boot; T9-254 theo dõi). **Lưu ý:** bàn giao (m)-253 ghi sampler/driver T9-253 (pid 3809/3810/3811/3812 trên #215) "VẪN SỐNG sau khi nộp cờ" — LỖI THỜI sau reboot #35 (chết 23:34:44Z); T9-254 khởi động daemon mới trên #216.

**Kết luận §4: chuỗi reboot không lên kế hoạch 34 → 35.** Nếu có reboot trong đợt 254 sau lúc nộp cờ này, T10-254/T01-255 ghi nhận.

## §5. Marker — parent ĐÃ QUYẾT 142 → 143 ở (g)-253; đề xuất 254: 143 → 144 (chỉ +#216; parent quyết ở §14.2-254)

Marker hiện tại theo parent-253: **143** (chốt ở (g)-253, agg `2668cb51`: "Marker 142 → 143 (chỉ +#214)" — #214 khảo sát 12/12 nguồn khớp trực tiếp, T01-253 §2 + T56 đồng thuận; #215 KHÔNG đề xuất cộng ở đợt 253 — chưa survey 12/12).
**Parent ĐÃ QUYẾT ở (g)-253: Marker 142 → 143 (chỉ +#214)** — T01-254 KHÔNG cộng #214 vào marker đợt 254 (đó là quyết của đợt 253, đã chốt).
- #213 KHÔNG cộng lại — đã cộng ở đợt 252 (marker 142, parent-adopted (g)-252).
- #212/#211/#210 KHÔNG cộng lại — đã cộng ở 251/250.
- #209 KHÔNG cộng (chỉ 5/12, đếm chặt 3/12).
- #215 KHÔNG cộng ở đợt này — chỉ 2/12 điểm có bằng chứng đóng băng trực tiếp (btime + boot_id; xem §1) — KHÔNG đủ tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01" + tiền lệ #202 (parent KHÔNG tính ở (g)-247) + #206 (parent KHÔNG tính ở (g)-248) + #209 (parent KHÔNG tính). POSTBOOT #215 PASS đề xuất KHÔNG tự động cộng marker (marker cần survey 12/12 của T01 theo lệ đứng — T56-253 đã ghi ở LIMITS §1).
- **Đề xuất của đợt 254 — 143 → 144 (chỉ +#216; parent quyết ở §14.2-254).** Neo 143 = parent-253 quyết (142 → 143, chỉ +#214). #216 survey 12/12 ĐÃ XONG ở đợt 254 (§2) — ứng viên mới DUY NHẤT của đợt 254. #215/#214/#213/#212/#211/#210 KHÔNG cộng lại (đã cộng ở 253/252/251/250); #209 KHÔNG cộng (5/12, đếm chặt 3/12).
- **Đối chiếu marker với T56-254 — CHƯA THỰC HIỆN lúc nộp cờ** (T56-254 chưa nộp LIMITS lúc T01-254 viết — watcher đã do T01 hồi sinh 23:41:03Z; T10-254/parent đối chiếu sau). STALE theo parent-253 (g): **GIỮ 20** (ACQ 1.301/REL 1.281 chốt 20:42:04Z); T56-254 kiểm lại cho đợt 254.

## §6. GAP §181 — ĐÃ APPEND 23:43Z (gate CLEAR 23:43:12Z; KHÔNG HOÃN — không có cửa DECODE nào mở lúc append)

- GAP trước append: **2.026.975 B / `ab485842`, 3.320 dòng, tới §180** (xác minh trực tiếp trước khi làm việc — xem §8; mtime 20:43Z — không đổi kể từ T01-253 append §180). GAP sau append: **2.050.701 B / `9937b115`, 3.339 dòng, tới §181** (+23.726 B / +19 dòng; draft 23.731 B, md5 `b9421334`; section append khớp byte với draft sau khi thay placeholder `APPEND-TIME` → `23:43Z` — script kiểm tra; §181 header dòng 3321).
- **§177 trích §14.2-249 BẢN GIẢ** (agg `42713c97`) — đính chính thuộc về §14.2-249 bản đóng lại (parent đã đóng lại ở lượt main-chat 21:xx +07 07/12, agg `ed116086`), **KHÔNG viết lại GAP §177** (theo brief + log "Đợt 249 — ĐÓNG LẠI").
- Ba điều kiện append §181 (tương tự mẫu T01-253 §6), kiểm lúc **23:41Z** (trước khi viết draft) và kiểm lại **23:43Z** (trước khi chạy script append) — cả hai lần đều ĐỦ 3/3 — **APPEND NGAY, KHÔNG HOÃN**:
  - (i) agg-253 là §14.2-253 bản parent THẬT — **ĐỦ**: agg-253 nay 68.196 B / `2668cb51`, 281 dòng, §14.2 đầy 17 bullet (a)–(q) (mtime 23:17Z; T01-254 đọc trực tiếp toàn bộ §14.2 trước khi viết draft).
  - (ii) build-loop-log có mục "Đợt 253 — ĐÓNG HẲN (parent...)" — **ĐỦ**: mục `## Đợt 253 — ĐÓNG HẲN (parent, main chat, 06:17 +07 08/12/2026)` (dòng 13058; ghi rõ T10-253 đóng 22:48Z, agg sau swap 68.196 B / `2668cb51`, 281 dòng, 17 bullet; swap TRƯỚC khi đợt 254 mở 23:35:51Z).
  - (iii) kit đóng của parent — **ĐỦ**: kit `round253-parent-close/` (cc253-count.py/.out, cc253-xcheck.sh/.out, my142-253-parent.md, write142-253-parent.py, PARENT-NOTE-parent.md) — (o)-253 xác nhận đây là của parent (script cc253-* đếm độc lập, KHÔNG phải kit giả).
- **§181 ĐÃ APPEND lúc 23:43Z** (gate CLEAR 23:43:12Z; script `append-gap181.py` fail-closed — lần chạy đầu lỗi cú pháp bytes literal `§`, GAP KHÔNG bị sửa (md5 vẫn `ab485842`); sửa 1 dòng rồi chạy lại, thành công ngay): GAP trước **2.026.975 B / `ab485842`, 3.320 dòng** → GAP sau **2.050.701 B / `9937b115`, 3.339 dòng, tới §181** (+23.726 B / +19 dòng; draft 23.731 B, md5 `b9421334`; section append khớp byte với draft sau khi thay placeholder `APPEND-TIME` → `23:43Z` — script kiểm tra; §181 header dòng 3321). Nguồn duy nhất: **§14.2-253 bản parent THẬT** (aggregate-253 68.196 B / `2668cb51`, 281 dòng, §14.2 header dòng 263, 17 bullet (a)–(q) — T01-254 đọc trực tiếp toàn bộ §14.2 trước khi append) + số đếm ADOPTED của parent (q)-253. KHÔNG trích kit prep; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §181 đều là của parent. Draft §181 nằm ở `hidden_files/round254-t01/gap181-draft.md` (23.731 B, md5 `b9421334`). KHÔNG còn nợ đứng §181 cho T10-254/T01-255.
- **KHÔNG HOÃN:** cửa DECODE-MEASURING đợt 254 KHÔNG mở lúc append (gate CLEAR 23:43:12Z — kiểm 8 đường marker; các luồng P3/P4-254 đã có thư mục nhưng chưa mở cửa DECODE nào tính tới lúc append — P4 đang chạy parity run ở /tmp). Tiền lệ hoãn T01-251/252 không áp dụng lần này.

## §7. Gate log — 0 vi phạm (0 lần bị chặn)

Kiểm gate (8 đường marker: `W1-ACTIVE`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong goal hidden_files + `hidden_files/round254-t01/W1-ACTIVE`, `hidden_files/round254-t01/DECODE-MEASURING`) trực tiếp TRƯỚC MỖI lần ghi (KHÔNG pipe qua tail/head — bài học F-248-P1-2/3; kiểm gate và lần ghi trong CÙNG MỘT exec khi ghi bằng script):
- (1) 23:39Z — find marker (maxdepth 2, repo-1 + goal hidden_files) — CLEAR (không có `W1-ACTIVE`/`DECODE-MEASURING` nào).
- (2) 23:39Z — kiểm 6 đường marker — CLEAR.
- (3) 23:40:20Z — kiểm 8 đường — CLEAR — trước khi ghi script selfcheck (mkdir + sed copy).
- (4) 23:40:26Z — chạy selfcheck (ghi file output) — gate CLEAR từ (3), 6 s trước; kiểm lại CLEAR ở (5) ngay sau, không có marker nào xuất hiện trong khoảng.
- (5) 23:41:03Z — kiểm 8 đường — CLEAR — trước khi spawn watcher-254 (nohup + ghi log spawn).
- (6) 23:43:02Z — kiểm 8 đường — CLEAR — trước khi copy draft/script append + chạy append lần 1 (lỗi cú pháp, GAP không đổi).
- (7) 23:43:12Z — kiểm 8 đường — CLEAR — trước khi chạy append lần 2 (thành công 23:43Z).
- (8) 23:46Z — kiểm 8 đường — CLEAR — trước khi ghi LIMITS này (phần 1, copy từ /tmp).
- (9) 23:46Z — kiểm 8 đường — CLEAR — trước khi ghi LIMITS này (phần 2, cập nhật §11 — ghi giờ nộp cờ).
- (10) 23:46Z — kiểm 8 đường — CLEAR — nộp cờ (tạo `.done` + paths trong cùng exec).

**T01-254: 0 lần ghi trong cửa W1/DECODE tính đến lúc viết §7. 0 vi phạm gate tự báo.** (Không có lần bị chặn nào trong lượt này. Cửa DECODE đợt 254 chưa mở tính tới lúc T01-254 nộp cờ — các luồng khác lưu ý: cửa mới có thể mở sau.)

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND253_LIMITS.md` (aggregate-253 bản parent thật) | 68.196 B, 281 dòng | `2668cb51…` | ✓ §14.2 đầy 17 bullet (a)–(q); ĐỢT SẠCH #34; (q) parent-253 = 41; r253 = 13/36/36/34 (KHỚP T10-253 từng số) |
| `docs/PHASE9_ROUND252_LIMITS.md` (aggregate-252 bản parent thật) | 92.254 B, 323 dòng | `e722a369…` | ✓ §14.2 đầy 17 bullet (a)–(q); ĐỢT SẠCH #33; (q) parent-252 = 39 |
| `docs/PHASE9_ROUND253_T01_LIMITS.md` | 35.446 B | — | ✓ T01-253 §2 survey #214 12/12; §6 GAP §180 đã append 20:43Z; §5 marker 142 → 143 đề xuất |
| `docs/PHASE9_ROUND253_T56_LIMITS.md` | 28.273 B | — | ✓ POSTBOOT #214 PASS đề xuất + #215 FAIL → PASS đề xuất (CHƯA FINAL); marker 142 → 143 — ĐỒNG THUẬN với T01-253 |
| `PHASE9_GAP_ANALYSIS.md` (sau append §181) | 2.050.701 B, 3.339 dòng | `9937b115…` | ✓ tới §181 (append 23:43Z — xem §6) |
| `hidden_files/round253-parent-close/` (kit cc253-*) | cc253-count.py/.out, cc253-xcheck.sh/.out; my142-253-parent.md; write142-253-parent.py; PARENT-NOTE-parent.md | — | ✓ kit CỦA PARENT ((o)-253 xác nhận: cc253-* đếm độc lập, KHÔNG phải kit giả) — nguồn append §181 (xem §6) |
| `hidden_files/round253-t56/t56-postboot-poll0-7a958744.log` | 1.146 B | `e7f95f9e…` | ✓ poll0 #215 FAIL boot+2m14s (bare cell); T56 phán POSTBOOT #215 |
| `hidden_files/round253-t56/t56-postboot-poll1-7a958744.log` + `t5-postboot-poll0-7a958744.log` | 816 B + 816 B | `dadb38bc…` cả hai | ✓ poll1 #215 PASS boot+23m15s + watcher check-only byte-identical |
| `hidden_files/round253-t56/replay-watch-253.log` | 272 dòng | — | ✓ 212 poll boot `7a958744`, poll cuối 23:25:21Z vẫn 1.519/`310eb5f5`; REPLAY_DONE #215 21:47:25Z |
| `hidden_files/round253-t5/DRAFT-LIMITS.md` + `t5-253-finalize-214.out` | 30.862 B + 1.948 B | — | ✓ btime/boot_id #215 đầy đủ (`7a958744-835d-497b-a56e-135c2112a270`); finalize 24 PASS/0 FAIL |
| `hidden_files/round253-t56/poll0-215-meta.txt` / `poll1-215-meta.txt` | 22 B / 22 B | — | ✓ exit=1 / exit=0, gate_retries=0 |

§14.2-253 bản parent: ĐÃ CÓ trên đĩa (agg-253 68.196 B / `2668cb51`, 281 dòng — xác minh trực tiếp 23:41Z; T01-254 đọc trực tiếp toàn bộ 17 bullet (a)–(q) trước khi append §181). Không phát hiện md5 nào lệch so với brief của parent — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy — đợt 254 là lượt cron). Không có closer cạnh tranh cho đợt 254 (thư mục `round254-t10` chưa có lúc T01-254 viết — chỉ có round254-p1/p3/p4/t2/t4/t5/t56/t7/t8/t9; T10-254 chưa nộp lúc T01-254 viết). Lúc T01-254 nộp cờ (~23:46Z): T56-254 chưa nộp LIMITS (chưa có thư mục `round254-t56` lúc 23:40Z — T01 đã tạo khi hồi sinh watcher); P1/P2/P3/P4/T2/T4/T5/T7/T8/T9/T10-254 chưa nộp.

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +18,05 s sau btime (đợt 253: +17,10 s; đợt 252: +26,14 s; đợt 251: +25,70 s; đợt 250: +16,53 s; đợt 249: +17,23 s; đợt 248: +17,13 s; đợt 247: +24,60 s; đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — trong khoảng 16,53–26,14 s kể từ đợt 241.
- Nguồn 8 (§2): starttime 1737 ticks → 23:35:01,37Z, lệch 0,68 s so với `stat /proc/1` 23:35:02,048Z (đợt 253 lệch 0,09 s; đợt 252 lệch 0,56 s; đợt 251 lệch 0,66 s; đợt 250 lệch 0,35 s; đợt 249 lệch 0,36 s; đợt 248 lệch 0,42 s; đợt 247 lệch 0,26 s; đợt 246 lệch 0,32 s; đợt 245 lệch 0,16 s; đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — trong khoảng đã quan sát (vẫn trong độ bất định đọc: hai sự kiện khác nhau — PID1 start vs thư mục /proc/1 được tạo — không phải mâu thuẫn).
- Nguồn 6 (§2): ba lần đọc `/proc/uptime` cách nhau 2 s đều tính ngược đúng btime 1796686484 trong 0,16 s (1796686483,84–1796686483,86 — lệch nhau chỉ 0,02 s).
- Đồng hồ tường chạy NHANH **~33 s** (đứng, theo T01-247 §9 — T01-254 không đo lại trong lượt này) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Mốc giờ trong LIMITS này đều là giờ tường (wall) trừ khi ghi rõ btime.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§4) và cho bằng chứng đóng băng #215 (§1).
- `dmesg` bị chặn quyền trong VM — không kiểm trong lượt này; 12 nguồn còn lại đã đủ.
- MemAvailable #216 lúc đo 1.395.144 kB (đợt 253: #214 788.188 kB, #213 1.369.952 kB, #212 1.857.796 kB, #211 1.471.952–1.538.820 kB — cùng mẫu dao động); Balloon 4.913.108 kB — dưới CEIL 6.443.824 kB. T5-254/T9-254 đối chiếu balloon lúc đo pin #216 nếu thấy dao động tương tự. (Cùng mẫu dao động với #205 ở đợt 247 và #207 ở đợt 248.)
- Cache #216 177 .deb (giống hệt #213/#214/#215; +2 chưa xác định danh tính so với chuẩn 175) — mẫu cache-sống thứ 10 nếu replay #216 chạy xong (9/9 trước đều có replay chạy); lists 3 lúc đo (replay mới bắt đầu — lists 71 trên #215 là sau replay; T56-254 kiểm lại lists khi replay xong).
- **Cell #216 TRẦN tính đến lúc đo KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media)** — chỉ thay đổi kỳ vọng O8/harness lúc đo (T8-254 lưu ý: O8 trên #216 chỉ chạy sau khi replay xong + poll PASS, KHÔNG như trên cell khỏe #214 lúc đo xong replay).
- dpkg.log #216 lúc đo (2 dòng, md5 `6878385a`) KHÁC md5 của #215 lúc poll0 (`b178a908`) dù cùng 2 dòng — giải thích được: timestamp entry khác nhau (23:35:40–41Z vs 21:39:39–40Z); số dòng trùng là fingerprint, md5 khác không phải mâu thuẫn. (Cùng mẫu #214 vs #213: cùng 1.519 dòng, md5 khác.)
- **Watcher-254 DUY NHẤT (T01, pid 7508)** — khác đợt 253 (T56, pid 112171 + hồi sinh kiếp 2 pid 4452) và đợt 250 (2 instance song song T01 + T56). T56-254 chưa spawn lúc T01 kiểm — T01 hồi sinh theo brief; T56 dùng kiếp này, KHÔNG spawn thêm.
- **Cell đóng băng ~11:16:23Z đợt 250 (mẫu mới, host-side)** — T9-254 theo dõi có lặp lại trên #215/#216 không (theo (m)-253); T01-254 không quan sát thêm (ngoài phạm vi survey boot). Balloon dính CEIL cuối đời #212 (17:30:30–17:32:30Z) là mẫu mới — T9-254 theo dõi có lặp lại trên #215/#216 không.
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-254 (POSTBOOT boot mới nếu có) và T01-254 (bằng chứng đóng băng #215 — xem §1, CHỈ 2/12, KHÔNG đủ).

## §10. Lưu ý cho T10-254 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 254 KHÔNG tính #189 — chỉ #216 là ứng viên mới của đợt 254).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem T01-247 §4); đề xuất 254 KHÔNG tính #202 — parent quyết ở §14.2-254. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem T01-247 §4); đề xuất 254 KHÔNG tính #203 — parent quyết ở §14.2-254.
- **#206: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng trực tiếp — xem T01-248 §1); đề xuất 254 KHÔNG tính #206 — parent quyết ở §14.2-254.
- **#209: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng, trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem T01-250 §1); đề xuất 254 KHÔNG tính #209 — parent quyết ở §14.2-254.
- **#210: survey 12/12 ĐÃ XONG trong đợt 250 (T01-250 §2) + POSTBOOT PASS (parent-adopted (g)-250)** — đã cộng vào marker 139 ở đợt 250; đề xuất 254 KHÔNG cộng lại (đếm đôi). **#211/#212: survey 12/12 ĐÃ XONG trong đợt 251 (T01-251 §2 + §12)** — ứng viên của đợt 251; parent quyết ở §14.2-251 (139 → 141). **#213: survey 12/12 ĐÃ XONG trong đợt 252 (xem T01-253 §1)** — ứng viên của đợt 252, parent quyết ở §14.2-252 (141 → 142). **#214: survey 12/12 ĐÃ XONG trong đợt 253 (T01-253 §2)** — ứng viên của đợt 253, parent quyết ở §14.2-253 (142 → 143). **#215: hồi tố CHỈ 2/12 (xem §1)** — KHÔNG đề xuất cộng ở đợt 254; parent quyết ở §14.2-254. **#216: survey 12/12 ĐÃ XONG trong đợt 254 (xem §2)** — ứng viên của đợt 254, parent quyết ở §14.2-254.
- **(m) #215 FINAL + ENOSPC #214 FINAL → T2-254; Replay #215 FINAL → T5-254** (replay ĐÃ XONG — dpkg 1.519 dòng md5 `310eb5f5` đóng băng từ 21:46:38Z; T5-254 phán FINAL khi #215 chết — nay đã chết 23:34:44Z nên FINAL-eligible); **POSTBOOT #215 FINAL → T56-254** (poll0 FAIL boot+2m14s + poll1 PASS boot+23m15s + watcher check-only byte-identical 816 B / `dadb38bc` — T56 phán; T01-254 chỉ ghi nhận quan sát); **POSTBOOT #216 → T56-254** (poll sớm để gate kịp; watcher-254 của T01-254 đang chạy, REPLAY chưa DONE lúc nộp cờ); yên #119 → T4-254; N2a lần 56 → P4-254; CA #86 (run mở đợt 254) → T7-254 (CA #85 ĐÃ PHÁN ở 253 — KHÔNG TÍNH, cf-final 12 s); O8 trên #216 → T8-254 (chỉ chạy sau khi replay xong + poll PASS; chạy harness 84l10/85m4/86n2 trên bundle mới, xác minh lại md5 lúc chạy); P1-254: đo lại bal/off blur nửa độ phân giải SẠCH dưới tải nhẹ + FPS ≥1,00× + MAE pooled → ≤15 + pooled-3 lại với đủ manifest + rebuild bundle mới; P2-254: SỬA GỐC trễ gain ~108 ms của F-250-P2-1 GIỮ MỞ + tone/volkey/W1'/đồng hồ/cửa sổ đầu vid; P3-254: chẩn đoán + sửa (A) KHÔNG ĐẠT + drift S2 + sampler v2 + clamp-scan (iii) trên #216; P4-254: N2a lần 56 + pooled-3 lại với đủ manifest P1 + đối chiếu P3; (m) #56 attempt 93 / Evidence #116 / Blind #93 / EPERM #169 / Hole #49 → T2-254; (A) GIỮ; F-243-P2-1 ĐÓNG; DR VẪN TẮT; oversize 6,4 MB chưa quyết; mẫu 169.860 kB đợt 210 chưa quyết record-or-not; lists 71 trên #215 (khác 37) → T56-254 làm rõ; backfill claimed 3 run → T1-254/parent quyết cơ chế.
- **GAP §181 ĐÃ APPEND 23:43Z** (xem §6) — GAP nay **2.050.701 B / `9937b115`**, 3.339 dòng, tới §181. T10-254 dùng GAP sau append. KHÔNG còn nợ đứng §181.
- **Cell #216 TRẦN tính đến lúc đo (lib 0/6, GST 0 .so, dpkg 2 dòng md5 6878385a, history.log VẮNG, cache 177, lists 3, apt pid 825 đang chạy; MemAvailable 1.395.144 kB, Balloon 4.913.108 kB):** T8-254 chạy O8/harness trên #216 chỉ sau khi replay xong + poll PASS của T56-254; T56-254 phán POSTBOOT #216 (T01-254 chỉ ghi nhận quan sát). POSTBOOT #215 = FAIL → PASS đề xuất (parent quyết FINAL ở §14.2-254 — T56-254 phán từ poll logs đã lưu trên đĩa); T56-254 không phán lại POSTBOOT #214 (PASS — FINAL, parent quyết ở (g)-253).
- **Provenance (đính chính cho T10-254):** kit `round253-parent-close/` cc253-* là **của parent** ((o)-253 xác nhận: cc253-* đếm độc lập, KHÔNG phải kit giả; T10-253 dùng script zz253-* RIÊNG CỦA NÓ trong `round253-t10/`). Mọi số đếm đợt 253 dùng trong LIMITS này đều lấy từ §14.2-253 bản parent thật (agg `2668cb51`) + 12 LIMITS đợt 253. §14.2-253 bản parent thật ĐÃ CÓ trên đĩa (xác minh trực tiếp 23:41Z) — T10-254 dùng GAP sau §181 (2.050.701 B / `9937b115`).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #215: **HỒI TỐ CHỈ 2/12** (btime + boot_id đầy đủ `7a958744-835d-497b-a56e-135c2112a270`; journal/wtmp/uptime/PID1/systemd-analyze/last reboot đều reset theo reboot #35 — KHÔNG còn nguồn); #215 chết 23:34:44Z, sống 6.968 s. Reboot #214→#215 lần 34 (GIỮA đợt 253 — giết watcher-253 kiếp 1 + daemon T9-253), #215→#216 lần 35 (~67 s TRƯỚC khi đợt 254 mở — giết watcher-253 kiếp 2 pid 4452 + daemon T9-253 pid 3809–3812).
- Boot #216: **12/12 nguồn khớp** (btime 1796686484 = 23:34:44Z, boot_id `0253524d-…`); sống 67 s lúc mở đợt, ~297 s lúc đo; **replay ĐANG CHẠY (dpkg 2 dòng md5 6878385a, apt pid 825; lib 0/6, GST 0 .so, history.log VẮNG, cache 177, lists 3; MemAvailable 1.395.144 kB, Balloon 4.913.108 kB)** — mẫu #215 poll0, khác #214 lúc đo xong replay; watcher-254 của T01-254 (pid 7508, START 23:41:03Z) ĐANG CHẠY; REPLAY chưa DONE lúc nộp cờ (MONITOR-ONLY, POSTBOOT #216 thuộc T56-254).
- Marker: **parent ĐÃ QUYẾT 142 → 143 (chỉ +#214) ở (g)-253; đề xuất đợt 254: 143 → 144 (chỉ +#216)** — T56-254 chưa nộp LIMITS lúc T01-254 viết nên chưa đối chiếu (STALE theo parent-253: GIỮ 20); **#216 là ứng viên mới DUY NHẤT của đợt 254** (survey 12/12 §2), parent quyết ở §14.2-254; #215 KHÔNG cộng (chỉ 2/12 hồi tố); #210/#211/#212/#213/#214 không cộng lại; #209 không cộng (5/12, đếm chặt 3/12).
- GAP: **§181 ĐÃ APPEND 23:43Z** (gate CLEAR; KHÔNG hoãn — không có cửa DECODE nào mở lúc append, xem §6); GAP nay **2.050.701 B / `9937b115`**, 3.339 dòng, tới §181.
- ENOSPC: **close-253 23:30Z thuộc T9-254** (theo bàn giao (m)-253) — T01-254 không kiểm (ngoài phạm vi survey boot).
- Gate: (1) ~23:39Z CLEAR (find marker); (2) 23:39Z CLEAR (kiểm 6 đường); (3) 23:40:20Z CLEAR (ghi script selfcheck); (4) 23:40:26Z CLEAR (chạy selfcheck — kiểm lại sau); (5) 23:41:03Z CLEAR (spawn watcher-254); (6) 23:43:02Z CLEAR (copy draft/script + append lần 1 lỗi cú pháp); (7) 23:43:12Z CLEAR (append lần 2 thành công); (8) 23:46Z CLEAR (LIMITS phần 1); (9) 23:46Z CLEAR (LIMITS phần 2); (10) 23:46Z CLEAR (nộp cờ — tạo `.done` + paths trong cùng exec). **T01-254: 0 lần ghi trong cửa W1/DECODE — 0 vi phạm gate.**
