# T01-253 — KHẢO SÁT BOOT #214 (12/12) + GAP §180 ĐÃ APPEND 20:43Z

**Đợt 253** (đợt thứ 61 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 03:35:51 +07 08/12/2026 (20:35:51Z).
**HẠN CỜ ~22:35:51Z 07/12/2026; HẠN CỨNG 23:35:51Z 07/12/2026 (06:35:51 +07 08/12).** Nộp cờ ~20:46Z — GAP §180 ĐÃ APPEND 20:43Z (gate CLEAR, KHÔNG hoãn — xem §6).

**Neo parent-252 (agg docs/PHASE9_ROUND252_LIMITS.md, 92.254 B / e722a369, ĐỢT SẠCH #33, (q) parent-252 = 39):** r252 = 13/39/39/33; 111–252 = 1.546/4.754/4.238/4.021; 204–252 = 609/2.826/2.658/2.614; 1–252 = 2.194/10.624/7.004/7.004. Chờ push 204–252 = 609 batch / 2.826 entry / 2.658 đường dẫn / 2.614 file mới.

## §1. Bằng chứng đóng băng cho #213 — 12/12 ĐÃ XONG LIVE Ở ĐỢT 252 (KHÔNG CỘNG LẠI Ở 253)

Boot #213: btime **1796664867 = 2026-12-07 17:34:27Z**, boot_id **`8cdb2242-17ec-47a2-befb-2a4d490ff604`** — chết **19:36:25Z** (btime boot kế tiếp #214, T01-253 kiểm trực tiếp nhiều lần trong lượt này), sống **7.318 s** (2h01m58s; 1796672185 − 1796664867 — phép trừ trên hai btime đã xác minh). Reboot #212→#213 lúc 17:34:27Z, **lần thứ 32**, 1m24s TRƯỚC khi đợt 252 mở; reboot #213→#214 lúc 19:36:25Z, **lần thứ 33**, GIỮA đợt 252 (xem §4).

#213 đã được **T01-252 khảo sát 12/12 nguồn khớp TRỰC TIẾP lúc còn sống** (`docs/PHASE9_ROUND252_T01_LIMITS.md` §2, đo 17:40:13–17:41:52Z: btime 1796664867; boot_id 8cdb2242-…; uptime -s 17:34:27; who -b Dec 7 17:34; journalctl --list-boots chỉ idx 0, first entry 17:34:53; /proc/uptime 4 lần đọc đều tính ngược đúng btime trong 0,23 s; stat /proc/1 17:34:53,140; /proc/1/stat 2558 ticks; systemd-analyze userspace 3,196 s; last reboot 17:34 still running; wtmp begins 17:34:53; journal first entry 17:34:53 "Journal started"). T01-253 KHÔNG đo lại live cho #213 (boot đã chết — journal volatile, wtmp, dpkg.log, history.log đều reset theo reboot, nay là log của #214) và KHÔNG cần đo lại: hồ sơ đóng băng 12/12 của T01-252 đã đầy đủ, không có caveat nào. **T01-253 KHÔNG cộng marker cho #213 ở đợt 253** — #213 là ứng viên của đợt 252, parent quyết ở §14.2-252 (xem §5).

Bằng chứng đóng băng BỔ SUNG cho #213 (từ các luồng đợt 252, T01-253 đối chiếu trực tiếp):
- T56-252: **POSTBOOT #213 = PASS — FINAL** (parent quyết ở (g)-252: 2 poll chính thức + 1 check-only byte-identical 816 B / `d977efd9` — poll0 boot+6m40s 17:41:07Z + poll1 boot+67m05s 18:41:32Z; T4 corroborate 18 poll check-only + T01 check-only = 21 poll PASS byte-identical); marker đọc 141 → 142 (chỉ +#213) — parent quyết ở (g)-252 (xem §5).
- T01-252 §3: replay trên #213 **ĐÃ XONG lúc đo** — dpkg 1.519 dòng md5 `3ceeab64` đóng băng từ 17:39:05Z; history.log TỒN TẠI (39.133 B); cache 177; lists 37; gst 269 .so; apt không chạy. **Replay bracket #213: (boot+1m05s, boot+4m38s]**.
- Watcher-252 (pid 21400) **CHẾT cùng reboot #213→#214 19:36:25Z** (log "Đợt 252 — T10 ĐÓNG SỔ" ghi nhận; T01-253 không kiểm lại từng pid vì log đóng sổ đã xác minh — ghi theo hồ sơ đóng sổ). Daemon T9-252 (sampler 6871, b2watch 6872, autotrigger-live 6873, driver 6874) cũng CHẾT theo reboot. Không còn watcher/sampler/driver nào của đợt 252 còn sống lúc mở đợt 253 (watcher-253 của T56-253 spawn 20:40:59Z trên #214 — xem §4).
- #213 chết sau khi replay XONG (POSTBOOT PASS — FINAL, parent quyết ở (g)-252) — KHÁC #211 chết TRẦN cả đời (replay không chạy lần nào; POSTBOOT #211 = FAIL — FINAL, parent quyết ở (g)-251; T56-251 2 poll byte-identical FAIL 1.146 B / `0a5b4ef7`).

## §2. Survey boot #214 — 12/12 nguồn KHỚP (boot của đợt 253, đo trực tiếp)

Boot hiện tại là **#214**: btime **1796672185 = 2026-12-07 19:36:25Z**, boot_id **`25a8b073-315b-4b10-996a-8095fa5e5885`** — khớp brief parent về btime + boot_id, và SỐ BOOT #214 được xác minh độc lập từ chuỗi survey: boot trước là #213 (btime 1796664867, boot_id `8cdb2242-…`, §1), nên boot hiện tại là boot KẾ TIẾP sau #213, tức #214 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #212→#213 lần 32, #213→#214 lần 33 (xem §4); xảy ra GIỮA đợt 252, 59m26s TRƯỚC khi đợt 253 mở (20:35:51Z). Đợt 253 mở trên #214 đã sống 3.566 s lúc mở — KHÔNG có reboot mới trong đợt 253 tính đến 20:44Z (xem §4).

| # | Nguồn | Giá trị quan sát (lúc đo 20:40:08–20:40:38Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796672185` (đọc 20:39:27Z, 20:40:08Z trong selfcheck, 20:43:57Z, 20:44:45Z — không đổi) | ✓ = 19:36:25Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `25a8b073-315b-4b10-996a-8095fa5e5885` | ✓ |
| 3 | `uptime -s` | `2026-12-07 19:36:25` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 7 19:36` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 19:36:42 UTC | ✓ |
| 6 | `/proc/uptime` | 3.823,86 s lúc ~20:40:08Z (selfcheck) → tính ngược 1796672184,14; 3.824,09 s lúc epoch 1796676009 → 1796672184,91; 3.831,10 s lúc epoch 1796676016 → 1796672184,90; 3.838,10 s lúc epoch 1796676023 → 1796672184,90; 3.845,11 s lúc epoch 1796676030 → 1796672184,89 | ✓ (5 lần đọc đều tính ngược đúng btime trong 0,86 s) |
| 7 | `stat /proc/1` | `2026-12-07 19:36:42.095358135 +0000` | ✓ (+17,10 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1701 ticks = 17,01 s sau boot → 19:36:42,01Z | ✓ khớp nguồn 7 (lệch 0,09 s — xem §9) |
| 9 | `systemd-analyze` | userspace 1,886 s; default.target sau 121 ms | ✓ (nhất quán với PID1 19:36:42Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Mon Dec 7 19:36 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Mon Dec 7 19:36:42 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-07T19:36:42+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG KIỂM trong lượt này** (bị chặn quyền `Operation not permitted` ở mọi boot trước — T01-248 §2; không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu).

**Kết luận §2: boot #214 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 20:40:08Z = 3.823 s (~63m43s); lúc mở đợt 253 (20:35:51Z) = 3.566 s (~59m26s); lúc kiểm lại 20:44:45Z = 4.080 s (~68m00s).

## §3. Cell-health #214 — REPLAY ĐÃ XONG (mẫu #210/#212/#213, KHÁC #211 trần cả đời)

Selfcheck cùng thủ tục T8-240/T01-241..252 (script `selfcheck-postboot-253t01.sh`, chạy 20:40:08Z; file `selfcheck-postboot-253t01-boot-25a8b073.txt`, 1.818 B, md5 `058e6d1a` — trong `hidden_files/round253-t01/`):

- **lib 6/6 CÓ — CẢ 6 ĐỀU CÓ** (libgstreamer-1.0.so.0, libEGL.so.1, libavif.so, libdw.so.1, libevdev.so.2, libevent-2.1.so.7) — giống #210/#212/#213 lúc đo xong replay; ngược hẳn #211 lúc đo (0/6 THIẾU).
- **GST ĐẦY ĐỦ:** plugin dir **269 .so**, libgst\* 79 — giống #210/#212/#213 (269 .so, libgst\* 79); **`gst-inspect-1.0` CÓ** (1.624 plugin); gst-plugin-scanner VẮNG (ghi nhận — như #211/#213; không ảnh hưởng verdict replay-xong vì gst-inspect + plugin dir đầy đủ).
- **dpkg.log 1.519 dòng** (md5 `9d925950`, entry đầu 19:37:16Z "startup packages configure", entry cuối 19:53:23Z "status installed libc-bin:amd64 2.39-0ubuntu8.12") — **replay bracket (boot+0m51s, boot+16m58s]**; dpkg.log ĐÓNG BĂNG từ 19:53:23Z (không tăng tới lúc đo 20:40:08Z và tới poll watcher 20:44:01Z — cùng md5 `9d925950`, cùng entry cuối). Khác #211 (2 dòng đóng băng từ boot+62s, replay không chạy) và #213 (1.519 dòng, xong boot+4m38s — xong sớm nhất).
- **`/var/log/apt/history.log` TỒN TẠI** (39.183 B) — transactions 19:53:20–19:53:23Z cài libjavascriptcoregtk-6.0-1 + libwebkitgtk-6.0-4 (2.52.6-0ubuntu0.24.04.2) — cùng gói + cùng phiên bản như #213.
- **apt cache 177 .deb; lists 37** — giống hệt #213 (177/37); gần chuẩn 175/37 của #210/#212 (+2 .deb so với 175 — chưa xác định danh tính 2 file thừa; không ảnh hưởng verdict replay-xong, chỉ ghi nhận quan sát).
- **Không apt/dpkg nào đang chạy lúc đo** — replay đã xong, không còn tiến trình cài đặt.
- **RAM:** total 7.934 MB; **MemAvailable 788.188 kB lúc 20:40:08Z** (thấp nhất lúc đo trong 4 boot gần nhất: #211 1.471.952–1.538.820 kB, #212 1.857.796 kB, #213 1.369.952 kB — cùng mẫu dao động, xem §9); **Balloon 5.825.476 kB** — dưới CEIL 6.443.824 kB nhưng cao hơn #213 lúc đo (5.355.324 kB). Swap used 391 MB / 1.023 MB.
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, chromium_headless_shell-1187/1254, ffmpeg-1011/1013, firefox-1572, webkit-2388) — kiểm trực tiếp lượt này 20:40Z (đĩa bền qua reboot, chỉ stack hệ thống bị reset).
- Journal chỉ giữ #214, first entry 19:36:42.

**#214 là CELL REPLAY-ĐÃ-XONG tính đến lúc đo (boot+63m43s): replay CHẠY VÀ XONG trong (19:37:16Z, 19:53:23Z]** — cùng mẫu #210 (xong boot+11m56s), #212 (xong ~boot+9m08s) và #213 (xong boot+4m38s), khác #211 (trần cả đời, replay không chạy lần nào). **T01-253 chỉ ghi nhận quan sát, không phán POSTBOOT** — POSTBOOT #214 thuộc T56-253 (poll0 check-only exit=0 lúc 20:41:00Z — log `round253-t56/t56-postboot-poll0-25a8b073.log`, 816 B, "KET LUAN: DU DIEU KIEN chay WebKit"; T5 poll0 byte-identical 816 B — T56 phán; watcher-253 MONITOR-ONLY, xem §4). **Hệ quả cho các luồng đợt 253:** O8/harness chạy trên #214 với kỳ vọng như trên cell khỏe #210/#212/#213 (replay xong, lib 6/6, GST 269), không như trên cell trần #211; nếu replay khởi động muộn trong đợt, T56-253/T5-253 ghi rõ mốc (tiền lệ #199/#204/#206). **Lưu ý:** replay #214 chạy trong khoảng KHÔNG-watcher (19:36:25Z → 20:40:59Z) — không watcher nào chứng kiến trực tiếp, nhưng dpkg.log (1.519 dòng, bracket rõ) + history.log (transactions 19:53:20–19:53:23Z) chứng minh replay chạy xong trước khi watcher spawn — cùng mẫu #213.

## §4. Chuỗi reboot không lên kế hoạch — lần thứ 33 (reboot #213→#214 lúc 19:36:25Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-252 §4):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #211→#212 lúc 15:36:00Z 07/12 (GIỮA đợt 251) | **lần thứ 31** | T01-251 §12 |
| #212→#213 lúc 17:34:27Z 07/12 (1m24s TRƯỚC khi đợt 252 mở) | **lần thứ 32** | Log "Đợt 252 — MỞ"; T01-252 xác minh (§1–§2) |
| **#213→#214 lúc 19:36:25Z 07/12 (GIỮA đợt 252)** | **lần thứ 33** | Log "Đợt 252 — T10 ĐÓNG SỔ"; (g)-252; T01-253 xác minh lượt này (§1–§2) |

#213 sống 7.318 s (1796672185 − 1796664867; 17:34:27Z → 19:36:25Z = 2h01m58s — phép trừ của chính T01-253 trên btime đã xác minh; khớp brief parent). #212 sống 7.107 s (theo T01-252 §4).

**Watcher-252 (pid 21400) CHẾT cùng reboot 19:36:25Z** (log đóng sổ đợt 252 ghi nhận; T01-253 không kiểm lại từng pid vì log đóng sổ đã xác minh — ghi theo hồ sơ đóng sổ). **Khoảng không-watcher 252→253 = 3.874 s (1h04m34s):** từ reboot giết watcher-252 19:36:25Z tới START watcher-253 20:40:59Z — trong đó replay #214 chạy và xong (19:37:16–19:53:23Z) mà không có watcher nào chứng kiến (chứng minh bằng dpkg.log/history.log — xem §3).

**Watcher-253 — MỘT INSTANCE DUY NHẤT ĐANG CHẠY (T56-253 tiếp quản theo bàn giao (m)-252; T01-253 KHÔNG spawn thêm):**
- **Kiếp T56-253: pid 112171** (script `round253-t56/replay-watch-253.sh`, START 20:40:59Z, END dự kiến 23:35:51Z) — spawn theo bàn giao (m)-252 ("T56-253: poll #214 sớm + tiếp quản watcher-252 ... hoặc T01-253 hồi sinh trên #214" — T56 chọn spawn; MỘT instance duy nhất, tránh trùng lặp 2 instance như đợt 250); init dpkg 1.519 dòng md5 `9d925950` cache 177 lists 37 gst 269; check-only poll0 20:41:00Z (OBSERVE-ONLY — KHÔNG phải cờ POSTBOOT); **REPLAY_DONE 20:40:59Z** (dpkg 1.519 dòng ổn định, md5 `9d925950`, đóng băng từ 19:53:23Z; postboot check-only exit=0 lúc 20:41:00Z — MONITOR-ONLY: KHÔNG repair, báo T56-253/T5-253).
- **Không có kiếp T01-253:** T01-253 không spawn watcher trong lượt này (brief T01-253 chỉ giao survey + append GAP; watcher đã có kiếp T56-253 chạy — đúng thiết kế đợt này).
- MONITOR-ONLY, interval 30 s, END 23:35:51Z, log riêng `round253-t56/replay-watch-253.log` — không ghi cờ POSTBOOT (POSTBOOT #214 thuộc T56-253).

**KHÔNG có reboot mới trong đợt 253 tính đến 20:44Z:** đợt 253 mở 20:35:51Z trên #214 (đã sống 3.566 s lúc mở); `last reboot` chỉ còn 1 dòng `#214 still running`; `journalctl --list-boots` chỉ idx 0 = #214; btime lúc mở (parent quan sát 1796672185) = btime lúc 20:44Z.

**ENOSPC close-252 20:30Z thuộc T9-253** (theo bàn giao (m)-252) — T01-253 không kiểm (ngoài phạm vi survey boot; T9-253 theo dõi).

**Kết luận §4: chuỗi reboot không lên kế hoạch 32 → 33.** Nếu có reboot trong đợt 253 sau lúc nộp cờ này, T10-253/T01-254 ghi nhận.

## §5. Marker — parent ĐÃ QUYẾT 141 → 142 ở (g)-252; đề xuất 253: 142 → 143 (chỉ +#214; parent quyết ở §14.2-253)

Marker hiện tại theo parent-252: **142** (chốt ở (g)-252, agg `e722a369`: "Marker 141 → 142 (chỉ +#213)" — #213 khảo sát 12/12 nguồn khớp trực tiếp, T01-252 §2 + T56-252 đồng thuận; #212 survey 12/12 ĐÃ XONG ở đợt 251 — KHÔNG cộng lại; #214 chưa survey).
**Parent ĐÃ QUYẾT ở (g)-252: Marker 141 → 142 (chỉ +#213)** — T01-253 KHÔNG cộng #213 vào marker đợt 253 (đó là quyết của đợt 252, đã chốt).
- #210 KHÔNG cộng lại — đã cộng ở đợt 250 (marker 139, parent-adopted (g)-250).
- #209 KHÔNG cộng — chỉ 5/12 điểm có bằng chứng đóng băng (trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem T01-250 §1); theo đúng tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01" + tiền lệ #202 (parent KHÔNG tính ở (g)-247) + #206 (parent KHÔNG tính ở (g)-248), #209 không đủ điều kiện.
- #206/#202/#203/#189/#190: không cộng (lý do như T01-252 §10).
- **Đề xuất của đợt 253 — 142 → 143 (chỉ +#214; parent quyết ở §14.2-253).** Neo 142 = parent-252 quyết (141 → 142, chỉ +#213). #214 survey 12/12 ĐÃ XONG ở đợt 253 (§2) — ứng viên mới DUY NHẤT của đợt 253. #213/#212/#211/#210 KHÔNG cộng lại (đã cộng ở 252/251/250); #209 KHÔNG cộng (chỉ 5/12, đếm chặt 3/12). POSTBOOT #214: T56-253 poll0 check-only exit=0 lúc 20:41:00Z (log 816 B, "KET LUAN: DU DIEU KIEN chay WebKit"; T5 poll0 byte-identical 816 B) — parent phán; T01-253 chỉ ghi nhận quan sát, không phán.
- **Đối chiếu marker với T56-253 — CHƯA THỰC HIỆN lúc nộp cờ** (T56-253 chưa nộp LIMITS lúc T01-253 viết — watcher + poll0 đã chạy 20:40–20:41Z; T10-253/parent đối chiếu sau). STALE theo T56-253 (chốt 20:42:04Z): ACQ 1.301 / REL 1.281, chênh 20 — **STALE GIỮ 20 (đề xuất; T56-253 phán)**; parent-252 cũng quyết STALE GIỮ 20 ở (g)-252.

## §6. GAP §180 — ĐÃ APPEND 20:43Z (gate CLEAR 20:43:44Z; KHÔNG HOÃN — không có cửa DECODE nào mở lúc append)

- GAP trước append: **1.996.899 B / `40d90f19`, 3.301 dòng, tới §179** (xác minh trực tiếp trước khi làm việc — xem §8; mtime 18:48Z — không đổi kể từ T01-252 append §179). GAP sau append: **2.026.975 B / `ab485842`, 3.320 dòng, tới §180** (+30.076 B / +19 dòng; draft 30.081 B, md5 `85bfe509`; section append khớp byte với draft sau khi thay placeholder `APPEND-TIME` → `20:43Z` — script kiểm tra; §180 header dòng 3302).
- **§177 trích §14.2-249 BẢN GIẢ** (agg `42713c97`) — đính chính thuộc về §14.2-249 bản đóng lại (parent đã đóng lại ở lượt main-chat 21:xx +07 07/12, agg `ed116086`), **KHÔNG viết lại GAP §177** (theo brief + log "Đợt 249 — ĐÓNG LẠI").
- Ba điều kiện append §180 (tương tự mẫu T01-252 §6), kiểm lúc **20:42Z** (trước khi viết draft) và kiểm lại **20:43Z** (trước khi chạy script append) — cả hai lần đều ĐỦ 3/3 — **APPEND NGAY, KHÔNG HOÃN**:
  - (i) agg-252 là §14.2-252 bản parent THẬT — **ĐỦ**: agg-252 nay 92.254 B / `e722a369`, 323 dòng, §14.2 đầy 17 bullet (a)–(q) (mtime 20:31:14Z; T01-253 đọc trực tiếp toàn bộ §14.2 trước khi viết draft).
  - (ii) build-loop-log có mục "Đợt 252 — ĐÓNG HẲN (parent...)" — **ĐỦ**: mục `## Đợt 252 — ĐÓNG HẲN (parent, main chat, 03:31 +07 08/12/2026)` (ghi rõ §14.2 trống thật, agg sau swap 92.254 B / `e722a369`, 323 dòng, 17 bullet; swap lúc 20:31:14Z — TRƯỚC khi đợt 253 mở 20:35:51Z; gate-check toàn bộ marker lúc 20:31:08Z, tất cả VẮNG; không cần hoãn như đợt 251).
  - (iii) kit đóng của parent — **ĐỦ**: kit `round252-parent-close/` (bb252-count.py/.out, bb252-xcheck.sh/.out; my142-252-parent.md) — (o)-252 xác nhận đây là của parent (script bb252-* đếm độc lập, KHÔNG phải kit giả).
- **§180 ĐÃ APPEND lúc 20:43Z** (gate CLEAR 20:43:44Z; script `append-gap180.py` fail-closed — chạy 1 lần, thành công ngay): GAP trước **1.996.899 B / `40d90f19`, 3.301 dòng** → GAP sau **2.026.975 B / `ab485842`, 3.320 dòng, tới §180** (+30.076 B / +19 dòng; draft 30.081 B, md5 `85bfe509`; section append khớp byte với draft sau khi thay placeholder `APPEND-TIME` → `20:43Z` — script kiểm tra; §180 header dòng 3302). Nguồn duy nhất: **§14.2-252 bản parent THẬT** (aggregate-252 92.254 B / `e722a369`, 323 dòng, §14.2 header dòng 305, 17 bullet (a)–(q) — T01-253 đọc trực tiếp toàn bộ §14.2 trước khi append) + số đếm ADOPTED của parent (q)-252. KHÔNG trích kit prep; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §180 đều là của parent. Draft §180 nằm ở `hidden_files/round253-t01/gap180-draft.md` (30.081 B, md5 `85bfe509`). KHÔNG còn nợ đứng §180 cho T10-253/T01-254.
- **KHÔNG HOÃN:** cửa DECODE-MEASURING đợt 253 KHÔNG mở lúc append (gate CLEAR 20:43:44Z — kiểm 8 đường marker; các luồng P1/P2/P4/T2/T4/T5/T56/T7/T9/T10-253 đã có thư mục nhưng chưa mở cửa DECODE nào tính tới lúc append). Tiền lệ hoãn T01-251/252 không áp dụng lần này.

## §7. Gate log — 0 vi phạm (0 lần bị chặn)

Kiểm gate (8 đường marker: `W1-ACTIVE`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong goal hidden_files + `hidden_files/round253-t01/W1-ACTIVE`, `hidden_files/round253-t01/DECODE-MEASURING`) trực tiếp TRƯỚC MỖI lần ghi (KHÔNG pipe qua tail/head — bài học F-248-P1-2/3; kiểm gate và lần ghi trong CÙNG MỘT exec khi ghi bằng script):
- (1) 20:39:59Z — trước khi ghi script selfcheck `selfcheck-postboot-253t01.sh` (mkdir + sed copy) — CLEAR.
- (2) 20:40:08Z — trước khi sửa comment script + chạy selfcheck (ghi file output) — CLEAR.
- (3) 20:42:21Z — trước khi ghi draft GAP §180 (phần 1) — CLEAR.
- (4) 20:42:45Z — trước khi ghi draft GAP §180 (phần 2) — CLEAR.
- (5) 20:43:07Z — trước khi ghi draft GAP §180 (phần 3) — CLEAR.
- (6) 20:43:30Z — trước khi ghi script `append-gap180.py` (sed copy) — CLEAR.
- (7) 20:43:37Z — trước khi sửa docstring script append (sed -i) — CLEAR.
- (8) 20:43:44Z — trước khi chạy script append GAP §180 (ghi repo-1) — CLEAR.
- (9) 20:45:08Z — trước khi ghi LIMITS này (phần 1) — CLEAR.
- (10) 20:45:40Z — trước khi ghi LIMITS này (phần 2) — CLEAR.

**T01-253: 0 lần ghi trong cửa W1/DECODE tính đến lúc viết §7. 0 vi phạm gate tự báo.** (Không có lần bị chặn nào trong lượt này. Cửa DECODE đợt 253 chưa mở tính tới lúc T01-253 nộp cờ — các luồng khác lưu ý: cửa mới có thể mở sau.)

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND252_LIMITS.md` (aggregate-252 bản parent thật) | 92.254 B, 323 dòng | `e722a369…` | ✓ §14.2 đầy 17 bullet (a)–(q); ĐỢT SẠCH #33; (q) parent-252 = 39; r252 = 13/39/39/33 (KHỚP T10-252 từng số) |
| `docs/PHASE9_ROUND251_LIMITS.md` (aggregate-251 bản parent thật) | 83.003 B, 224 dòng | `2354ae6d…` | ✓ §14.2 đầy 17 bullet (a)–(q); ĐỢT SẠCH #32; (q) parent-251 = 37 |
| `docs/PHASE9_ROUND252_T01_LIMITS.md` | 37.320 B | `a3a9ce4f…` | ✓ T01-252 §2 survey #213 12/12; §6 GAP §179 đã append 18:48Z; §5 marker 141 → 142 đề xuất |
| `docs/PHASE9_ROUND252_T56_LIMITS.md` | 20.837 B | `16479230…` | ✓ POSTBOOT #213 PASS đề xuất (2 poll chính thức + 1 check-only byte-identical); marker 141 → 142 — ĐỒNG THUẬN với T01-252 |
| `PHASE9_GAP_ANALYSIS.md` (sau append §180) | 2.026.975 B, 3.320 dòng | `ab485842…` | ✓ tới §180 (append 20:43Z — xem §6) |
| `hidden_files/round252-parent-close/` (kit bb252-*) | bb252-count.py/.out, bb252-xcheck.sh/.out; my142-252-parent.md | — | ✓ kit CỦA PARENT ((o)-252 xác nhận: bb252-* đếm độc lập, KHÔNG phải kit giả) — nguồn append §180 (xem §6) |
| `hidden_files/round253-t56/poll0-214-meta.txt` | exit=0, gate_retries=0 | — | ✓ T56-253 poll0 #214 PASS (check-only, 20:41:00Z); T56 phán POSTBOOT #214 |
| `hidden_files/round253-t56/t56-postboot-poll0-25a8b073.log` | 816 B | — | ✓ "KET LUAN: DU DIEU KIEN chay WebKit (boot 2026-12-07 19:36:25)"; T5 poll0 byte-identical 816 B |
| `hidden_files/round253-t56/stale253-check.txt` | ACQ 1.301 / REL 1.281 | — | ✓ STALE GIỮ 20 (chốt 20:42:04Z; đề xuất; T56-253 phán) |

§14.2-252 bản parent: ĐÃ CÓ trên đĩa (agg-252 92.254 B / `e722a369`, 323 dòng — xác minh trực tiếp 20:42Z; T01-253 đọc trực tiếp toàn bộ 17 bullet (a)–(q) trước khi append §180). Không phát hiện md5 nào lệch so với brief của parent — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy — đợt 253 là lượt cron). Không có closer cạnh tranh cho đợt 253 (thư mục `round253-t10` đã có từ lúc mở đợt; T10-253 chưa nộp lúc T01-253 viết). Lúc T01-253 nộp cờ (~20:46Z): T56-253 đã chạy watcher + poll0 (chưa nộp LIMITS); P1/P2/P3/P4/T2/T4/T5/T7/T8/T9/T10-253 chưa nộp.

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +17,10 s sau btime (đợt 252: +26,14 s; đợt 251: +25,70 s; đợt 250: +16,53 s; đợt 249: +17,23 s; đợt 248: +17,13 s; đợt 247: +24,60 s; đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — trong khoảng 16,53–26,14 s kể từ đợt 241.
- Nguồn 8 (§2): starttime 1701 ticks → 19:36:42,01Z, lệch 0,09 s so với `stat /proc/1` 19:36:42,095Z (đợt 252 lệch 0,56 s; đợt 251 lệch 0,66 s; đợt 250 lệch 0,35 s; đợt 249 lệch 0,36 s; đợt 248 lệch 0,42 s; đợt 247 lệch 0,26 s; đợt 246 lệch 0,32 s; đợt 245 lệch 0,16 s; đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — CHẶT NHẤT kể từ đợt 237 (vẫn trong độ bất định đọc: hai sự kiện khác nhau — PID1 start vs thư mục /proc/1 được tạo — không phải mâu thuẫn).
- Nguồn 6 (§2): năm lần đọc `/proc/uptime` cách nhau tới ~30 s đều tính ngược đúng btime 1796672185 trong 0,86 s (bốn lần đọc cách nhau 7 s: 1796672184,89–1796672184,91 — lệch nhau chỉ 0,02 s; lần đọc trong selfcheck lệch 0,86 s do epoch lấy trước khi cat).
- Đồng hồ tường chạy NHANH **~33 s** (đứng, theo T01-247 §9 — T01-253 không đo lại trong lượt này) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Mốc giờ trong LIMITS này đều là giờ tường (wall) trừ khi ghi rõ btime.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§4) và cho bằng chứng đóng băng #213 (§1).
- `dmesg` bị chặn quyền trong VM — không kiểm trong lượt này; 12 nguồn còn lại đã đủ.
- MemAvailable #214 lúc đo 788.188 kB (thấp nhất lúc đo trong 4 boot gần nhất: #211 1.471.952–1.538.820 kB, #212 1.857.796 kB, #213 1.369.952 kB); Balloon 5.825.476 kB — dưới CEIL 6.443.824 kB. T5-253/T9-253 đối chiếu balloon lúc đo pin #214 nếu thấy dao động tương tự. (Cùng mẫu dao động với #205 ở đợt 247 và #207 ở đợt 248.)
- Cache #214 177 .deb vs 175 ở #210/#212 (+2 chưa xác định danh tính) — giống hệt #213; không ảnh hưởng verdict replay-xong; T56-253 đối chiếu nếu cần.
- **Cell #214 REPLAY-ĐÃ-XONG tính đến lúc đo KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media)** — chỉ thay đổi kỳ vọng O8/harness lúc đo (T8-253 lưu ý: O8 trên #214 kỳ vọng như trên cell khỏe #210/#212/#213, KHÔNG như trên cell trần #211).
- dpkg.log #214 (1.519 dòng, md5 `9d925950`) KHÁC md5 của #213 (`3ceeab64`), #212 (`350940fe`) và #210 (`d268172c`) dù cùng 1.519 dòng — giải thích được: timestamp entry + gói cài khác nhau (2.52.6-0ubuntu0.24.04.2 trên #214, cùng phiên bản với #213 nhưng thời gian khác); số dòng trùng là fingerprint, md5 khác không phải mâu thuẫn.
- **Watcher-253 DUY NHẤT (T56, pid 112171)** — khác đợt 250 (2 instance song song T01 + T56). T56-253 tiếp quản theo bàn giao (m)-252; T01-253 không spawn watcher — T01-253 ghi nhận để T10-253/parent khỏi tìm kiếp thứ hai.
- **Cell đóng băng ~11:16:23Z đợt 250 (mẫu mới, host-side)** — T9-253 theo dõi có lặp lại trên #213/#214 không (theo (m)-252); T01-253 không quan sát thêm (ngoài phạm vi survey boot). Balloon dính CEIL cuối đời #212 (17:30:30–17:32:30Z) là mẫu mới — T9-253 theo dõi có lặp lại trên #214 không.
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-253 (POSTBOOT boot mới nếu có) và T01-253 (bằng chứng đóng băng #213 — xem §1, ĐÃ ĐỦ 12/12 từ hồ sơ T01-252).

## §10. Lưu ý cho T10-253 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 253 KHÔNG tính #189 — chỉ #214 là ứng viên mới của đợt 253).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem T01-247 §4); đề xuất 253 KHÔNG tính #202 — parent quyết ở §14.2-253. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem T01-247 §4); đề xuất 253 KHÔNG tính #203 — parent quyết ở §14.2-253.
- **#206: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng trực tiếp — xem T01-248 §1); đề xuất 253 KHÔNG tính #206 — parent quyết ở §14.2-253.
- **#209: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng, trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem T01-250 §1); đề xuất 253 KHÔNG tính #209 — parent quyết ở §14.2-253.
- **#210: survey 12/12 ĐÃ XONG trong đợt 250 (T01-250 §2) + POSTBOOT PASS (parent-adopted (g)-250)** — đã cộng vào marker 139 ở đợt 250; đề xuất 253 KHÔNG cộng lại (đếm đôi). **#211/#212: survey 12/12 ĐÃ XONG trong đợt 251 (T01-251 §2 + §12)** — ứng viên của đợt 251; parent quyết ở §14.2-251 (139 → 141). **#213: survey 12/12 ĐÃ XONG trong đợt 252 (xem §1)** — ứng viên của đợt 252, parent quyết ở §14.2-252 (141 → 142). **#214: survey 12/12 ĐÃ XONG trong đợt 253 (xem §2)** — ứng viên của đợt 253, parent quyết ở §14.2-253.
- **(m) #214 FINAL + ENOSPC #213 FINAL → T2-253**; Replay #214 → T5-253 (replay ĐÃ XONG — dpkg 1.519 dòng md5 `9d925950` đóng băng từ 19:53:23Z; T5-253 phán FINAL khi #214 chết); POSTBOOT #214 → T56-253 (poll0 check-only exit=0 lúc 20:41:00Z — T56 phán; T01-253 chỉ ghi nhận quan sát); yên #118 → T4-253; N2a lần 55 → P4-253; CA #85 (run mở đợt 253) → T7-253 (CA #84 ĐÃ PHÁN ở 252 — KHÔNG TÍNH, cf 12 s); O8 trên #214 → T8-253 (cài (iii) vào o8-driver-252t8.sh + kiểm chứng bằng test-o8gate-glob; chạy selfcheck trên #214 nếu còn sống; chạy lại extract-252t8.py khi có summary; kiểm lại bundle md5 lúc chạy — bundle hiện tại B6fQ6OR6 md5 `3d284e5b`); P1-253: A/B validity nhãn + kiểm lại comb + estimator 1080 yếu + lưới 5 khối trên footage đa dạng + FPS ≥1,00× đo lại tải nhẹ + bal/off 0,39× + capture tách khỏi search + giải thích vì sao 2 lần sửa source không đổi bundle; P2-253: đo W1' tiếp + theo dõi volkey A/B + cửa sổ đầu vid (pass c −1,019610 dB) + dị thường postfix mix (nested start_time 0); P3-253: sửa band classifier clamp-scan (iii) + chạy driver kèm `BOOT_NUM=213` + đối chiếu lại 2 mục lệch với P4 + phán smoke 251 có tính vào pool không; P4-253: đối chiếu compare run 1 của P1 + làm rõ cơ chế serve của probe P1; (m) #56 attempt 92 / Evidence #115 / Blind #92 / EPERM #168 / Hole #48 → T2-253; (A) GIỮ; F-243-P2-1 ĐÓNG; DR VẪN TẮT; oversize 6,4 MB chưa quyết; mẫu 169.860 kB đợt 210 chưa quyết record-or-not.
- **GAP §180 ĐÃ APPEND 20:43Z** (xem §6) — GAP nay 2.026.975 B / `ab485842`, 3.320 dòng, tới §180. T10-253 dùng GAP sau append. KHÔNG còn nợ đứng §180.
- **Cell #214 REPLAY-ĐÃ-XONG tính đến lúc đo (lib 6/6, GST 269 .so, dpkg 1.519 dòng md5 9d925950 đóng băng từ 19:53:23Z, history.log TỒN TẠI, cache 177, lists 37; MemAvailable 788.188 kB, Balloon 5.825.476 kB):** T8-253 chạy O8/harness trên #214 với kỳ vọng như trên cell khỏe #210/#212/#213; T56-253 phán POSTBOOT #214 (poll0 exit=0 lúc 20:41:00Z — T01-253 chỉ ghi nhận quan sát). POSTBOOT #213 = PASS — FINAL (parent quyết ở (g)-252); T56-253 không phán lại.
- **Provenance (đính chính cho T10-253):** kit `round252-parent-close/` bb252-* là **của parent** ((o)-252 xác nhận: bb252-* đếm độc lập, KHÔNG phải kit giả; T10-252 dùng script zz252-* RIÊNG CỦA NÓ trong `round252-t10/`). Mọi số đếm đợt 252 dùng trong LIMITS này đều lấy từ §14.2-252 bản parent thật (agg `e722a369`) + 12 LIMITS đợt 252. §14.2-252 bản parent thật ĐÃ CÓ trên đĩa (xác minh trực tiếp 20:42Z) — T10-253 dùng GAP sau §180 (2.026.975 B / `ab485842`).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #213: **12/12 ĐÃ XONG live ở đợt 252 (T01-252 §2) — bằng chứng đóng băng đầy đủ, KHÔNG cộng lại ở 253**; #213 chết 19:36:25Z, sống 7.318 s. Reboot #212→#213 lần 32, #213→#214 lần 33 (GIỮA đợt 252 — giết watcher-252 pid 21400 + daemon T9-252).
- Boot #214: **12/12 nguồn khớp** (btime 1796672185 = 19:36:25Z, boot_id `25a8b073-…`); sống 3.566 s lúc mở đợt, ~3.823 s lúc đo; **replay ĐÃ XONG (bracket (boot+0m51s, boot+16m58s]; lib 6/6, GST 269 .so, dpkg 1.519 dòng md5 9d925950 đóng băng từ 19:53:23Z, history.log TỒN TẠI, cache 177, lists 37; MemAvailable 788.188 kB, Balloon 5.825.476 kB)** — mẫu #210/#212/#213, khác #211 trần cả đời; watcher-253 của T56-253 (pid 112171, START 20:40:59Z) ĐANG CHẠY; REPLAY_DONE 20:40:59Z (MONITOR-ONLY, postboot check-only poll0 exit=0 lúc 20:41:00Z — KHÔNG phải cờ POSTBOOT).
- Marker: **parent ĐÃ QUYẾT 141 → 142 (chỉ +#213) ở (g)-252; đề xuất đợt 253: 142 → 143 (chỉ +#214)** — T56-253 chưa nộp LIMITS lúc T01-253 viết nên chưa đối chiếu (STALE theo T56-253 chốt 20:42:04Z: ACQ 1.301/REL 1.281, chênh 20 — STALE GIỮ 20, đề xuất); **#214 là ứng viên mới DUY NHẤT của đợt 253** (survey 12/12 §2), parent quyết ở §14.2-253; #210/#211/#212/#213 không cộng lại; #209 không cộng (5/12, đếm chặt 3/12).
- GAP: **§180 ĐÃ APPEND 20:43Z** (gate CLEAR; KHÔNG hoãn — không có cửa DECODE nào mở lúc append, xem §6); GAP nay **2.026.975 B / `ab485842`**, 3.320 dòng, tới §180.
- ENOSPC: **close-252 20:30Z thuộc T9-253** (theo bàn giao (m)-252) — T01-253 không kiểm (ngoài phạm vi survey boot).
- Gate: (1) 20:39:59Z CLEAR; (2) 20:40:08Z CLEAR; (3) 20:42:21Z CLEAR (draft §180 p1); (4) 20:42:45Z CLEAR (draft §180 p2); (5) 20:43:07Z CLEAR (draft §180 p3); (6) 20:43:30Z CLEAR (script append); (7) 20:43:37Z CLEAR (sửa docstring); (8) 20:43:44Z CLEAR (chạy append); (9) 20:45:08Z CLEAR (LIMITS phần 1); (10) 20:45:40Z CLEAR (LIMITS phần 2); (11) 20:46:18Z CLEAR (nộp cờ — tạo `.done` + paths trong cùng exec); (12) 20:46:22Z CLEAR (cập nhật §11 — ghi giờ nộp cờ). **T01-253: 0 lần ghi trong cửa W1/DECODE — 0 vi phạm gate.**
