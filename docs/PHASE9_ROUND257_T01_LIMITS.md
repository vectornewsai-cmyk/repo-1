# T01-257 — KHẢO SÁT BOOT #221 (12/12) + CÁI CHẾT BOOT #220 + GAP §184 ĐÃ APPEND 09:21Z

**Đợt 257** (đợt thứ 65 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 15:35:51 +07 08/12/2026 (08:35:51Z).
**HẠN CỜ ~10:35:51Z 08/12/2026; HẠN CỨNG 11:35:51Z 08/12/2026 (18:35:51 +07).** Nộp cờ ~09:22Z — GAP §184 ĐÃ APPEND 09:21Z (HOÃN qua cửa DECODE D1 [~08:51:27Z, ~09:20:21Z] — xem §6).

**Neo parent-256 (agg docs/PHASE9_ROUND256_LIMITS.md, 102.606 B / 730ab427, 994 dòng, 17 bullet (a)–(q), ĐỢT SẠCH #37, (q) parent-256 = 47):** r256 = 14/38/38/35; 111–256 = 1.600/4.907/4.376/4.159; 204–256 = 663/2.979/2.796/2.752; 1–256 = 2.248/10.777/7.142/7.142. Chờ push 204–256 = 663 batch / 2.979 entry / 2.796 đường dẫn / 2.752 file mới + 1 file oversize 6,4 MB (chưa quyết).

## §1. Boot #220 — ĐÃ CHẾT ~07:40:26Z; reboot #40; KHÔNG có boot xen giữa #220 và #221

Boot #220: btime **1796708407 = 2026-12-08 05:40:07Z** (parent xác minh trực tiếp ở (c)-256: T10-256b kiểm độc lập 2 lần 05:42:56Z + 05:44:41Z + worker 05:46:32Z + P1/P2/P4/T4/T56/T8 khớp từng số; boot_id tiền tố `c913aebb-…`). #220 **chết ~07:40:26Z** — btime của boot kế tiếp #221 (T10-256c kiểm độc lập 07:41:28Z + P1/P4/T8 khớp từng số — xem (c)-256); sống **7.219 s** (2h00m19s; 1796715626 − 1796708407 — phép trừ trên hai btime đã xác minh; khớp (c)-256). Reboot #220→#221 lúc ~07:40:26Z, **lần thứ 40**, xảy ra **GIỮA ĐỢT 256** (sau khi P1-256 nộp, trong lúc T10-256 đóng sổ — xem (c)-256).

**T01-257 KHÔNG tự phán lại cái chết của #220** — reboot #40 ĐÃ ĐƯỢC parent xác minh ở (c)-256 (không tranh cãi, khác #38). T01-257 chỉ ghi nhận chuỗi btime/boot_id đo trực tiếp trong lượt này: `/proc/stat` btime 1796715626 không đổi qua các lần đọc 08:39:47Z (survey), 08:40:39Z (selfcheck), và kiểm lại trước khi append GAP (xem §6); `journalctl --list-boots` chỉ idx 0 = boot hiện tại #221 (`f881ee35…`), first entry 07:40:43 UTC — không có boot nào khác trong danh sách; `last reboot` chỉ 1 dòng — `reboot system boot 7.0.0-44-generic Tue Dec 8 07:40 still running`; `/var/log/wtmp` begins 07:40:43Z — mốc duy nhất, khớp btime #221 (+17 s).

**KHÔNG có boot xen giữa #220 và #221** — bằng chứng (T01-257 kiểm trực tiếp lượt này): journal chỉ idx 0 = #221; `last reboot` 1 dòng; wtmp begins 07:40:43Z; chuỗi btime liên tục: #219 sinh 04:42:43Z → #220 sinh 05:40:07Z (parent xác minh (c)-256) → #221 sinh 07:40:26Z; #220 còn sống lúc T10-256 đóng sổ tới ~08:21:48Z? — KHÔNG: T10-256 đóng sổ 08:21:48Z là trên #221 (reboot #40 lúc 07:40:26Z, trước khi T10 đóng 41 phút — T10-256c kiểm 07:41:28Z đã thấy #221). Không có khoảng trống nào cho một boot trung gian sống đủ lâu để ghi dấu.

**Caveat đứng:** journal/wtmp là volatile, chỉ giữ boot hiện tại — không khảo sát được boot cũ từ hai nguồn này (cùng caveat các đợt trước); kết luận dựa trên chuỗi btime/boot_id đã survey live liên tiếp + (c)-256 của parent, không phải trên journal/wtmp của boot cũ. **Bài học 256 áp dụng đúng:** T01-257 KHÔNG suy diễn "btime một mình chứng minh boot chết" — cái chết của #220 dựa trên (c)-256 đã xác minh (T10-256c + P1/P4/T8 khớp từng số), còn btime #221 chỉ là mốc sinh của boot kế tiếp; phân biệt rõ bản ghi boot (btime) với bằng chứng chết thật (muse.db requeue — thuộc T2/T5, không phải T01).

- **#220 CHƯA TỪNG được survey 12/12** (T01-256 survey #219; T01-257 survey #221 — xem §2): về #220 chỉ có btime 1796708407 (parent xác minh (c)-256) + tiền tố boot_id `c913aebb-…` + bằng chứng đóng băng một phần (POSTBOOT #220 poll của T56-256, O8/harness của T8-256 trên #220, (m) #220 RAW/FINAL của T2-256/parent). Journal #220 ĐÃ MẤT theo reboot #40 — không thể survey 12/12 hồi tố. **T01-257 KHÔNG tự cộng #220 vào marker** — parent phán (xem §5).

## §2. Survey boot #221 — 12/12 nguồn KHỚP (boot của đợt 257, đo trực tiếp)

Boot hiện tại là **#221**: btime **1796715626 = 2026-12-08 07:40:26Z**, boot_id **`f881ee35-0a9c-43a0-89a6-27e500ad62c3`** — khớp brief parent về btime + boot_id đầy đủ, và SỐ BOOT #221 được xác minh độc lập từ chuỗi survey: boot trước là #220 (btime 1796708407, boot_id tiền tố `c913aebb-…`, (c)-256), nên boot hiện tại là boot KẾ TIẾP sau #220, tức #221 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #219→#220 lần 39, #220→#221 lần 40 (xem §4); xảy ra GIỮA đợt 256, 55m25s TRƯỚC khi đợt 257 mở (08:35:51Z). Đợt 257 mở trên #221 đã sống 3.325 s lúc mở — KHÔNG có reboot mới trong đợt 257 tính đến lúc kiểm lại trước khi append GAP (xem §4, §6).

| # | Nguồn | Giá trị quan sát (lúc đo 08:39:47–08:40:39Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796715626` (đọc 08:39:47Z, 08:40:39Z trong selfcheck, kiểm lại trước append — không đổi) | ✓ = 07:40:26Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `f881ee35-0a9c-43a0-89a6-27e500ad62c3` | ✓ |
| 3 | `uptime -s` | `2026-12-08 07:40:26` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 8 07:40` | ✓ (làm tròn phút — btime 07:40:26 → 07:40) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 07:40:43 UTC, last 08:39:25 UTC | ✓ |
| 6 | `/proc/uptime` | 3.560,24 s lúc epoch 1796719187 → tính ngược 1796715626,76 | ✓ (lệch 0,76 s — kernel init) |
| 7 | `stat /proc/1` | `2026-12-08 07:40:42.978594466 +0000` | ✓ (+16,98 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1606 ticks = 16,06 s sau boot → 07:40:42,06Z | ✓ khớp nguồn 7 (lệch 0,92 s — xem §9) |
| 9 | `systemd-analyze` | userspace 2,023 s; default.target sau 108ms | ✓ (nhất quán với PID1 07:40:42Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Tue Dec 8 07:40 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Tue Dec 8 07:40:43 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-08T07:40:43+00:00 systemd-journald[17]: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG KIỂM trong lượt này** (bị chặn quyền `Operation not permitted` ở mọi boot trước — T01-248 §2; không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu).

**Kết luận §2: boot #221 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 08:39:47Z = 3.561 s (~59m21s); lúc mở đợt 257 (08:35:51Z) = 3.325 s (~55m25s); lúc kiểm lại trước append GAP (xem §6) = 6071 s.

## §3. Cell-health #221 — CELL ĐÃ REPLAY XONG (khác hẳn #219 lúc đo: dpkg 2 dòng mốc muộn, lib 0/6, GST 0 .so)

Selfcheck cùng thủ tục T8-240/T01-241..256 (kiểm trực tiếp 08:40:39Z; file `selfcheck-postboot-257t01-boot-f881ee35.txt`, 1.892 B — trong `hidden_files/round257-t01/`):

- **lib 5/6 CÓ — CHỈ libEGL.so.1 MISS** (libgstreamer-1.0.so.0, libavif.so, libdw.so.1, libevdev.so.2, libevent-2.1.so.7 đều HAVE) — khác hẳn #219 lúc poll0 (0/6) và #217 lúc poll0 (0/6); gần #214 lúc đo (6/6 CÓ).
- **GST ĐÃ CÓ:** plugin dir **119 .so**, libgst\* 36, **`gst-inspect-1.0` CÓ** (`/usr/bin/gst-inspect-1.0`) — khác #219 lúc đo (GST dir 0 .so, gst-inspect VẮNG).
- **dpkg.log 1.679 dòng** (md5 `c5a22ef7`, entry cuối **08:07:31Z** "configure xdg-dbus-proxy") — khớp (f)-256 ("dpkg 1.679 lúc 08:08:10Z" — entry cuối 08:07:31Z, không có entry mới sau đó tính tới lúc đo); **`/var/log/apt/history.log` CÓ** (59.159 B, Dec 8 08:07) — khác #219 (VẮNG).
- **Cache 172 .deb** — mẫu cache-sống NỐI LẠI sau 2 lần đứt (#217 cache-0, #219 cache-0); lists không đếm trong lượt này (T56-257 kiểm lại khi poll POSTBOOT).
- **RAM:** **MemAvailable 1.665.072 kB lúc 08:40:39Z** (đợt 256: #219 508.808 kB; đợt 255: #217 1.275.672 kB; đợt 254: #216 1.395.144 kB — cao nhất kể từ #212; lưu ý lúc đo các luồng đợt 257 mới bắt đầu — T5-257/T9-257 đối chiếu); **Balloon 4.741.300 kB** — headroom ~1,7 GB dưới CEIL 6.443.824 kB (khác hẳn #219 lúc đo: 6.215.948 kB, chỉ còn ~228 MB headroom).
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, chromium_headless_shell-1187/1254, ffmpeg-1011/1013, firefox-1572, webkit-2388) — kiểm trực tiếp lượt này 08:40Z (đĩa bền qua reboot, chỉ stack hệ thống bị reset).
- Journal chỉ giữ #221, first entry 07:40:43.
- **df /home/hatch: 150G total, 103G used, 48G free (69%)** — `df` vẫn còn 48G như lúc EDQUOT 256 (EDQUOT là quota overlay, không phải `df` — xem (n)-256); `quota`: command not found (không đo được trần quota trực tiếp — T56-257/T9-257 theo dõi trước khi đợt 257 ghi nhiều).

**#221 là CELL ĐÃ REPLAY XONG tính đến lúc đo (boot+59m13s): replay CHẠY XONG trước 08:07:31Z (dpkg 1.679 dòng, entry cuối 08:07:31Z, không apt/dpkg nào đang chạy lúc đo)** — khớp (f)-256 ("update kẹt ~20 phút rồi cài xong"). **T01-257 chỉ ghi nhận quan sát, không phán POSTBOOT** — POSTBOOT #221 thuộc T56-256b/257 (poll xác nhận FINAL; (q)-256 bàn giao T56-256b poll POSTBOOT #221 rồi T8-256b chạy O8). **Hệ quả cho các luồng đợt 257:** O8/harness chỉ chạy trên #221 sau khi poll PASS; driver O8 #221 (pid 12664) GIỮ theo (m)-256 — parent quyết giữ/giết (xem §10).

**ENOSPC trên #221 (điểm mở cho T2-257): 10 lần lúc 08:40:39Z** — tất cả là `home-assistant-ensure.service: Failed to add control inotify watch descriptor ... No space left on device` (T01-257 đếm trực tiếp `journalctl --boot=0 | grep -ciE 'enospc|no space left on device'` = 10). T2-257 đếm lại đầy đủ cho (m)/ENOSPC #221 (mở + mid + close) — T01-257 không kiểm (ngoài phạm vi survey boot; xem §10).

## §4. Chuỗi reboot không lên kế hoạch — lần thứ 40 (reboot #220→#221 lúc ~07:40:26Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-256 §4):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #214→#215 lúc 21:38:36Z 07/12 (GIỮA đợt 253) | **lần thứ 34** | Log "Đợt 253 — T10 ĐÓNG SỔ"; (g)-253; T01-254 xác minh (§1) |
| #215→#216 lúc 23:34:44Z 07/12 (~67 s TRƯỚC khi đợt 254 mở) | **lần thứ 35** | Log "Đợt 254 — MỞ"; T01-254 xác minh (§1–§2) |
| #216→#217 lúc 01:43:34Z 08/12 (GIỮA đợt 254) | **lần thứ 36** | Log "Đợt 254 — T10 ĐÓNG SỔ"; (g)-254; T01-255 xác minh (§1–§2) |
| #217→#218 lúc 03:41:04Z 08/12 (GIỮA đợt 255) | **lần thứ 37** | Log "Đợt 255 — REBOOT #37 GIỮA ĐỢT"; (k)-255; T01-256 xác minh chuỗi btime (§1) |
| #218→#219 lúc ~04:42:43Z 08/12 (SAU P1-255 nộp, TRONG LÚC T10-255 đóng sổ) | **lần thứ 38** | Log "Đợt 256 — MỞ" (worker phát hiện lúc mở); T01-256 xác minh (§1–§2); **parent PHÁN DI CHUYỂN PHIÊN ở (b)-256** |
| **#219→#220 lúc ~05:40:07Z 08/12 (GIỮA đợt 256)** | **lần thứ 39** | Log "Đợt 256 — T10 ĐÓNG SỔ"; (c)-256; T10-256b xác minh 2 lần |
| **#220→#221 lúc ~07:40:26Z 08/12 (GIỮA đợt 256)** | **lần thứ 40** | Log "Đợt 256 — T10 ĐÓNG SỔ"; (c)-256; T10-256c xác minh 07:41:28Z + P1/P4/T8 khớp |

#221 sống 3.325 s lúc đợt 257 mở (08:35:51Z); #220 sống 7.219 s (1796715626 − 1796708407; 05:40:07Z → 07:40:26Z = 2h00m19s — phép trừ của chính T01-257 trên btime đã xác minh; khớp (c)-256; đính chính (n)-256 điểm (8): T4 §6 ghi "7.208 s" là SAI, đúng 7.219 s). #219 sống 3.444 s (theo (c)-256).

**Watcher-256 (pid 14572, kiếp #220) CHẾT theo reboot #40** (theo log "Đợt 256 — KIỂM CHỨNG ĐÓNG SỔ": watcher-256 pid 14572 chết theo #40 — T01-257 không kiểm lại pid, chỉ ghi theo log; watcher-257 là việc của T56-257 — T01-257 KHÔNG spawn watcher, bài học (f)-255).

**KHÔNG có reboot mới trong đợt 257 tính đến lúc kiểm lại trước khi append GAP (xem §6):** đợt 257 mở 08:35:51Z trên #221 (đã sống 3.325 s lúc mở); `last reboot` chỉ còn 1 dòng `#221 still running`; `journalctl --list-boots` chỉ idx 0 = #221; btime lúc mở (worker quan sát 1796715626) = btime lúc kiểm lại (xem §6).

**ENOSPC close-256 thuộc T2-257** (theo bàn giao (q)-256 — T2-257 phán (m) #221 FINAL + ENOSPC #220/#221) — T01-257 không kiểm (ngoài phạm vi survey boot).

**Kết luận §4: chuỗi reboot không lên kế hoạch 39 → 40.** Nếu có reboot trong đợt 257 sau lúc nộp cờ này, T10-257/T01-258 ghi nhận.

## §5. Marker — parent ĐÃ QUYẾT 145 → 146 ở (g)-256; đề xuất 257: 146 → 147 (chỉ +#221; parent quyết ở §14.2-257)

Marker hiện tại theo parent-256: **146** (chốt ở (g)-256, agg `730ab427`: "Marker 145 → 146 (chỉ +#219)" — #219 khảo sát 12/12 nguồn khớp trực tiếp, T01-256 §2 + T56 đồng thuận; POSTBOOT #219 = FAIL là caveat riêng, không chặn marker — marker đếm survey, không đếm postboot).
**Parent ĐÃ QUYẾT ở (g)-256: Marker 145 → 146 (chỉ +#219)** — T01-257 KHÔNG cộng #219 vào marker đợt 257 (đó là quyết của đợt 256, đã chốt).
- #220 KHÔNG cộng — **CHƯA TỪNG survey 12/12** (xem §1; chỉ có btime + tiền tố boot_id + bằng chứng đóng băng một phần; journal #220 ĐÃ MẤT theo reboot #40 nên không thể survey hồi tố; tiền lệ: #215 hồi tố chỉ 2/12 — parent KHÔNG tính ở (g)-254; #209 chỉ 5/12, đếm chặt 3/12 — parent KHÔNG tính). **Parent quyết ở §14.2-257 có tính #220 không** — T01-257 KHÔNG tự cộng.
- #218 KHÔNG cộng — **CHƯA TỪNG survey 12/12** (xem T01-256 §1; tiền lệ (g)-256: parent KHÔNG cộng ở (g)-256 — T01-257 KHÔNG tự cộng lại).
- #219/#217/#216/#215/#214/#213/#212/#211/#210 KHÔNG cộng lại — đã cộng ở 256/255/254/253/252/251/250.
- #209 KHÔNG cộng (chỉ 5/12, đếm chặt 3/12). #206 KHÔNG cộng (chỉ 5/12). #203 KHÔNG cộng (KHÔNG ĐỦ DỮ KIỆN). #202 KHÔNG cộng (chỉ bằng chứng đóng băng một phần). #189 KHÔNG cộng (chưa bao giờ survey 12/12). #190 KHÔNG cộng (tái dựng MỎNG, chỉ tiền tố boot_id).
- **Đề xuất của đợt 257 — 146 → 147 (chỉ +#221; parent quyết ở §14.2-257).** Neo 146 = parent-256 quyết (145 → 146, chỉ +#219). #221 survey 12/12 ĐÃ XONG ở đợt 257 (§2) — ứng viên mới DUY NHẤT của đợt 257.
- **Đối chiếu marker với T56-257 — CHƯA THỰC HIỆN lúc nộp cờ** (T56-257 chưa nộp LIMITS lúc T01-257 viết; T10-257/parent đối chiếu sau). STALE theo parent-256 (g): **GIỮ 21** (T56-257 xác nhận orphan mới sau reboot #40? — theo (g)-256).

## §6. GAP §184 — ĐÃ APPEND 09:21Z (HOÃN qua cửa DECODE D1 — xem dưới)

- GAP trước append: **2.097.486 B / `5c171868`, 3.378 dòng, tới §183** (xác minh trực tiếp trước khi làm việc — xem §8; mtime không đổi kể từ T01-256 append §183 05:41Z). GAP sau append: **2120167 B / `081404e988393b53173ec679b19210f2`, 3398 dòng, tới §184** (+22681 B / +20 dòng; draft 22686 B, md5 `67e0e44ea8e5ee96d2116a1957d294c2`; section append khớp byte với draft sau khi thay placeholder `09:21Z` → `09:21Z` — script kiểm tra + T01-257 kiểm độc lập lần 2; §184 header dòng 3379).
- Ba điều kiện append §184 (tương tự mẫu T01-256 §6), kiểm lúc **08:43Z** (trước khi viết draft) và kiểm lại **09:21:37Z** (trước khi chạy script append) — cả hai lần đều ĐỦ 3/3 — **APPEND SAU KHI CỬA DECODE D1 ĐÓNG, KHÔNG HOÃN THÊM**:
  - (i) agg-256 là §14.2-256 bản parent THẬT — **ĐỦ**: agg-256 nay 102.606 B / `730ab427`, 994 dòng, §14.2 đầy 17 bullet (a)–(q) (parent swap 08:34:16Z; T01-257 đọc trực tiếp toàn bộ §14.2 trước khi viết draft).
  - (ii) build-loop-log có mục "Đợt 256 — ĐÓNG HẲN (parent...)" — **ĐỦ**: mục `## Đợt 256 — ĐÓNG HẲN (parent, main chat, 15:34 +07 08/12/2026)` (dòng 13196; ghi rõ T10-256 đóng 08:21:48Z với §14.2 TRỐNG + parent swap 08:34:16Z).
  - (iii) kit đóng của parent — **ĐỦ**: kit `round256-parent-close-REAL/` (ff256-count.py/.out, ff256-xcheck.sh/.out, my142-256-parent.md, write142-256-parent.py, PARENT-NOTE-parent.md) — (q)-256 + log "ĐÓNG HẲN" xác nhận đây là của parent (script ff256-* đếm độc lập; KHÔNG phải kit giả). **KHÔNG TỒN TẠI** `round256-parent-close/` hay `round256-parent-verify/` (theo log "ĐÓNG HẲN" — T01-257 kiểm trực tiếp `ls` lúc 08:43Z: chỉ có `round256-parent-close-REAL/`).
- **§184 ĐÃ APPEND lúc 09:21Z** (gate CLEAR 09:21:58Z; script `append-gap184.py` fail-closed — kiểm prefix md5 + guard §184 chưa tồn tại trước khi ghi; chạy 1 lần duy nhất, thành công ngay; T01-257 xác minh độc lập bằng đọc trực tiếp: GAP 2120167 B / `081404e988393b53173ec679b19210f2`, 3398 dòng, prefix 2.097.486 B đầu md5 `5c171868` nguyên vẹn, section append khớp byte với draft sau khi thay `09:21Z` → `09:21Z`; §184 xuất hiện đúng 1 lần). Nguồn duy nhất: **§14.2-256 bản parent THẬT** (aggregate-256 102.606 B / `730ab427`, 994 dòng, §14.2 header dòng 976, 17 bullet (a)–(q) — T01-257 đọc trực tiếp toàn bộ §14.2 trước khi append) + số đếm ADOPTED của parent (q)-256 + **1 bullet riêng của T01-257 về survey #221** (ghi rõ "T01-257 BÁO CÁO — parent CHƯA phán", KHÔNG phải quyết của parent). KHÔNG trích kit prep; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §184 đều là của parent. Draft §184 nằm ở `hidden_files/round257-t01/gap184-draft.md` (22.686 B, md5 `67e0e44ea8e5ee96d2116a1957d294c2`). KHÔNG còn nợ đứng §184 cho T10-257/T01-258.
- **HOÃN QUA CỬA DECODE (tiền lệ T01-251/252):** cửa DECODE-MEASURING đợt 257 ước tính S1 ~08:48:06–08:51:11Z, D1 ~08:51:27Z–09:20:21Z (theo brief đợt 257) — GAP append là ghi vào repo-1 nên PHẢI chờ ngoài cửa DECODE; T01-257 viết draft lúc 08:43–08:45Z (gate CLEAR, trước S1) rồi CHỜ tới sau khi D1 đóng (~09:20:21Z) mới append. Gate kiểm lại 09:21:37Z trước khi chạy script append (xem §7).

## §7. Gate log — 0 vi phạm (0 lần bị chặn)

Kiểm gate (8 đường marker: `W1-ACTIVE`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong goal hidden_files + `hidden_files/round257-t01/W1-ACTIVE`, `hidden_files/round257-t01/DECODE-MEASURING`) trực tiếp TRƯỚC MỖI lần ghi (KHÔNG pipe qua tail/head — bài học F-248-P1-2/3; kiểm gate và lần ghi trong CÙNG MỘT exec khi ghi bằng script):
- (1) 08:39:47Z — kiểm 8 đường — CLEAR — trước survey (chỉ đọc; không ghi gì trong exec này).
- (2) 08:40:39Z — kiểm 8 đường — CLEAR — trước selfcheck (chỉ đọc; kit dir mkdir đã có từ đầu lượt — xem §8).
- (3) 08:43Z — kiểm 8 đường — CLEAR — trước khi viết draft GAP §184 + draft LIMITS này vào kit dir (không phải repo-1; S1 ước tính ~08:48:06Z, chưa mở).
- (4) 09:21:37Z — kiểm 8 đường — CLEAR — trước khi chạy append GAP §184 (thành công 09:21Z; D1 đã đóng ~09:20:21Z).
- (5) 09:21:58Z — kiểm 8 đường — CLEAR — trước khi ghi LIMITS này vào repo-1 docs (viết bằng file tool ngay sau exec kiểm gate; không cửa DECODE nào mở trong lúc viết).
- (6) ~09:22Z — kiểm 8 đường — CLEAR — nộp cờ (tạo `.done` + paths trong cùng exec — SAU khi LIMITS chốt nội dung cuối, theo bài học (n)-256 điểm (12)).

**T01-257: 0 lần ghi trong cửa W1/DECODE tính đến lúc viết §7. 0 vi phạm gate tự báo.** (Không có lần bị chặn nào trong lượt này. Cửa DECODE đợt 257 S1/D1 ước tính ~08:48:06–09:20:21Z — T01-257 hoãn append GAP qua D1, xem §6.)

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND256_LIMITS.md` (aggregate-256 bản parent thật) | 102.606 B, 994 dòng | `730ab427…` | ✓ §14.2 đầy 17 bullet (a)–(q); ĐỢT SẠCH #37; (q) parent-256 = 47; r256 = 14/38/38/35 (KHỚP T10-256 từng số) |
| `docs/PHASE9_ROUND256_T01_LIMITS.md` | 37.579 B | — | ✓ T01-256 §2 survey #219 12/12; §6 GAP §183 đã append 05:41Z; §5 marker 145 → 146 đề xuất (đọc toàn bộ làm mẫu) |
| `PHASE9_GAP_ANALYSIS.md` (trước append §184) | 2.097.486 B, 3.378 dòng | `5c171868…` | ✓ tới §183 (append 05:41Z — xem §6) |
| `hidden_files/round256-parent-close-REAL/` (kit ff256-*) | ff256-count.py/.out, ff256-xcheck.sh/.out; my142-256-parent.md; write142-256-parent.py; PARENT-NOTE-parent.md | — | ✓ kit CỦA PARENT ((q)-256 + log "ĐÓNG HẲN" xác nhận: ff256-* đếm độc lập, KHÔNG phải kit giả) — nguồn append §184 (xem §6) |
| build-loop-log.md | dòng 13196 "Đợt 256 — ĐÓNG HẲN (parent...)"; dòng 13177 "KIỂM CHỨNG ĐÓNG SỔ"; mục "Đợt 257 — MỞ" | — | ✓ parent đóng 256 lúc 15:34 +07 08/12; reboot #39/#40 ghi trong (c)-256; đợt 257 mở 08:35:51Z trên #221 |

§14.2-256 bản parent: ĐÃ CÓ trên đĩa (agg-256 102.606 B / `730ab427`, 994 dòng — xác minh trực tiếp 08:39Z; T01-257 đọc trực tiếp toàn bộ 17 bullet (a)–(q) trước khi append §184). Không phát hiện md5 nào lệch so với brief của parent — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có round-in-progress.md lúc mở đợt 257 (T01-257 kiểm trực tiếp lúc 08:39Z — xem §7(1)). Không có closer cạnh tranh cho đợt 257 (thư mục `round257-t10` chưa kiểm — T01-257 không đụng vào phần của T10). T01-257 không kiểm danh sách nộp cờ của các luồng 257 khác (ngoài phạm vi survey boot; T10-257 tổng hợp).

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +16,98 s sau btime (đợt 256: +16,21 s; đợt 255: +24,72 s; đợt 254: +18,05 s; đợt 253: +17,10 s; đợt 252: +26,14 s; đợt 251: +25,70 s; đợt 250: +16,53 s; đợt 249: +17,23 s; đợt 248: +17,13 s; đợt 247: +24,60 s; đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — vẫn cùng bậc độ lớn, dao động kernel init, không phải mâu thuẫn.
- Nguồn 8 (§2): starttime 1606 ticks → 07:40:42,06Z, lệch 0,92 s so với `stat /proc/1` 07:40:42,978Z (đợt 256 lệch 0,06 s; đợt 255 lệch 0,85 s; đợt 254 lệch 0,68 s; đợt 253 lệch 0,09 s; đợt 252 lệch 0,56 s; đợt 251 lệch 0,66 s; đợt 250 lệch 0,35 s) — lệch LỚN NHẤT kể từ đợt 241 nhưng vẫn trong độ bất định đọc (hai sự kiện khác nhau — PID1 start vs thư mục /proc/1 được tạo — không phải mâu thuẫn; đợt 255 lệch 0,85 s tương tự).
- Nguồn 6 (§2): MỘT lần đọc `/proc/uptime` duy nhất trong lượt này (3.560,24 s lúc epoch 1796719187 → 1796715626,76 — tính ngược đúng btime trong 0,76 s; khác T01-255 làm 3 lần đọc — vẫn đủ, không phải thiếu sót).
- Đồng hồ tường chạy NHANH **~33 s** (đứng, theo T01-247 §9 — T01-257 không đo lại trong lượt này) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Mốc giờ trong LIMITS này đều là giờ tường (wall) trừ khi ghi rõ btime.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§4) và cho bằng chứng đóng băng #220 (§1).
- `dmesg` bị chặn quyền trong VM — không kiểm trong lượt này; 12 nguồn còn lại đã đủ.
- MemAvailable #221 lúc đo 1.665.072 kB — cao nhất kể từ #212 (1.857.796 kB); Balloon 4.741.300 kB — headroom ~1,7 GB dưới CEIL (khác hẳn #219 lúc đo: Balloon 6.215.948 kB, headroom ~228 MB). Lúc đo các luồng đợt 257 mới bắt đầu nên MemAvailable cao một phần do tải đợt chưa lên — T5-257/T9-257 đối chiếu balloon lúc đo pin #221 (xem §10).
- **Mốc dpkg #221 (entry cuối 08:07:31Z, boot+27m05s)** — replay #221 cài xong trước 08:07:31Z theo (f)-256; T01-257 KHÔNG kết luận mốc replay bắt đầu (dpkg.log chỉ cho entry cuối; T56-256b/257 đối chiếu với watcher + poll postboot).
- Cache #221 172 .deb — **mẫu cache-sống NỐI LẠI sau 2 lần đứt** (#217 cache-0, #219 cache-0; xem §3); lists không đếm trong lượt này — T56-257 kiểm lại lists khi poll POSTBOOT #221 FINAL.
- **Cell #221 ĐÃ REPLAY XONG lúc đo KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media)** — chỉ thay đổi kỳ vọng O8/harness lúc đo (T8-257 lưu ý: O8 trên #221 chạy sau khi poll PASS của T56-256b/257; fixture default boot → #221 — chỉ thị (q)-256 "#217 → #218" ĐÃ LỖI THỜI, sửa thẳng sang #221).
- dpkg.log #221 lúc đo (1.679 dòng, md5 `c5a22ef7`) KHÁC md5 của #219 lúc poll0 (`8ac4a0ee`, 2 dòng) — giải thích được: số dòng khác nhau (replay đã chạy xong trên #221, chưa chạy trên #219 lúc đo); md5 khác không phải mâu thuẫn.
- **Watcher-256 CHẾT theo reboot #40 (pid 14572, kiếp #220)** — khác đợt 256 (T01 hồi sinh + T56 spawn, 2 instance song song) và đợt 255 (T01, pid 7508, chết theo reboot #36). T01-257 KHÔNG spawn watcher (việc của T56-257 — xem §4).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-257 (POSTBOOT boot mới nếu có) và T01-257 (bằng chứng đóng băng #220 — xem §1, CHƯA ĐỦ 12/12 vì #220 không survey live; parent quyết marker).

## §10. Lưu ý cho T10-257 + parent

- **#220 CHƯA BAO GIỜ được survey 12/12** (T01-256 chỉ survey #219; T01-257 survey #221); #220 sống 7.219 s, btime 1796708407, boot_id tiền tố `c913aebb-…` (parent xác minh trực tiếp (c)-256). Marker có tính #220 sau này không — parent quyết ở §14.2-257 (đề xuất 257 KHÔNG tính #220 — chỉ #221 là ứng viên mới của đợt 257).
- **#218: CHƯA BAO GIỜ được survey 12/12** (T01-255 chỉ survey #217; T01-256 survey #219; T01-257 survey #221) — parent ĐÃ KHÔNG tính ở (g)-256; đề xuất 257 KHÔNG tính #218 — parent quyết ở §14.2-257.
- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 257 KHÔNG tính #189).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem T01-247 §4); đề xuất 257 KHÔNG tính #202 — parent quyết ở §14.2-257. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem T01-247 §4); đề xuất 257 KHÔNG tính #203 — parent quyết ở §14.2-257.
- **#206: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng trực tiếp — xem T01-248 §1); đề xuất 257 KHÔNG tính #206 — parent quyết ở §14.2-257.
- **#209: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng, trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem T01-250 §1); đề xuất 257 KHÔNG tính #209 — parent quyết ở §14.2-257.
- **#210: survey 12/12 ĐÃ XONG trong đợt 250 (T01-250 §2) + POSTBOOT PASS (parent-adopted (g)-250)** — đã cộng vào marker 139 ở đợt 250; đề xuất 257 KHÔNG cộng lại (đếm đôi). **#211/#212: survey 12/12 ĐÃ XONG trong đợt 251 (T01-251 §2 + §12)** — ứng viên của đợt 251; parent quyết ở §14.2-251 (139 → 141). **#213: survey 12/12 ĐÃ XONG trong đợt 252 (xem T01-253 §1)** — ứng viên của đợt 252, parent quyết ở §14.2-252 (141 → 142). **#214: survey 12/12 ĐÃ XONG trong đợt 253 (T01-253 §2)** — ứng viên của đợt 253, parent quyết ở §14.2-253 (142 → 143). **#215: hồi tố CHỈ 2/12 (xem T01-254 §1)** — KHÔNG đề xuất cộng ở đợt 254; parent đã KHÔNG tính ở (g)-254. **#216: survey 12/12 ĐÃ XONG trong đợt 254 (T01-254 §2)** — ứng viên của đợt 254, parent quyết ở §14.2-254 (143 → 144). **#217: survey 12/12 ĐÃ XONG trong đợt 255 (T01-255 §2)** — ứng viên của đợt 255, parent quyết ở §14.2-255 (144 → 145). **#218: CHƯA survey 12/12** — ứng viên CHỜ parent quyết ở §14.2-256 (parent ĐÃ KHÔNG tính ở (g)-256). **#219: survey 12/12 ĐÃ XONG trong đợt 256 (xem T01-256 §2)** — ứng viên của đợt 256, parent quyết ở §14.2-256 (145 → 146). **#221: survey 12/12 ĐÃ XONG trong đợt 257 (xem §2)** — ứng viên của đợt 257, parent quyết ở §14.2-257.
- **(m) #221 FINAL → T2-257** (cửa sổ đầy đủ [07:40:26Z, khi #221 chết] — #221 CÒN SỐNG nên CHƯA FINAL-eligible; T2-257 phán khi #221 chết); **POSTBOOT #221 FINAL → T56-256b/257** (poll xác nhận FINAL; (q)-256 bàn giao T56-256b poll POSTBOOT #221 rồi T8-256b chạy O8); **Replay #221 → T5-257** (kiểm FULL hay chưa — dpkg 1.679 dòng, entry cuối 08:07:31Z; T56-256b/257 poll xác nhận); **ENOSPC #221 → T2-257** (mở 10 lúc 08:40:39Z — xem §3; T2 đếm lại đầy đủ mở + mid + close); **POSTBOOT #220 FINAL → T56-257** (đã FINAL theo (g)-256 — T56-257 không phán lại); **watcher-257 → T56-257** (T01 KHÔNG spawn); yên #122 → T4-257; N2a lần 59 → P4-257; CA #89 MỚI → T7-257 (lưu ý: parent đã phán CA #88 KHÔNG TÍNH ở (h)-256 — T7-257 KHÔNG phán lại); O8 trên #221 → T8-256b/257 (chỉ chạy sau khi poll PASS; chạy harness trên bundle cuối `5f134995`, xác minh lại md5 lúc chạy; fixture default boot → #221 — chỉ thị (q)-256 "#217 → #218" ĐÃ LỖI THỜI, sửa thẳng sang #221; theo dõi stall 85m4 P1-phaseA có tái diễn không); P1-257: kiểm lại time-33 trên máy yên + đo skip từng snapshot; P2-257: tone chuỗi 11 → 12 + copy cả `*.py` khi setup kit postfix + parent quyết estimator v2 có thành phương pháp đứng cho volkey từ 257; P3-257: sampler v2 với kit ĐÃ KIỂM bằng `comm` + kiểm đường dẫn Chrome trước smoke; (m) #56 attempt 96 / Evidence #119 / Blind #96 / EPERM #172 / Hole #52 → T2-257; dọn/tăng disk quota trước 257 + KHÔNG copy chrome-userdata (theo (n)-256 điểm (14) — EDQUOT 07:49:20–07:51:44Z đợt 256); file oversize 6,4 MB chưa quyết; DR VẪN TẮT; mẫu 169.860 kB đợt 210 chưa quyết record-or-not; backfill claimed lần đọc #6 → T1-257 (quy tắc R1–R6 đứng).
- **GAP §184 ĐÃ APPEND 09:21Z** (xem §6) — GAP nay **2120167 B / `081404e988393b53173ec679b19210f2`**, 3398 dòng, tới §184. T10-257 dùng GAP sau append. KHÔNG còn nợ đứng §184.
- **Cell #221 ĐÃ REPLAY XONG tính đến lúc đo (lib 5/6 — chỉ libEGL.so.1 MISS; GST 119 .so, gst-inspect CÓ; dpkg 1.679 dòng, entry cuối 08:07:31Z; history.log CÓ; cache 172 .deb; MemAvailable 1.665.072 kB; Balloon 4.741.300 kB, headroom ~1,7 GB):** T8-257 chạy O8/harness trên #221 chỉ sau khi poll PASS của T56-256b/257; T56-257 phán POSTBOOT #221 FINAL (T01-257 chỉ ghi nhận quan sát). POSTBOOT #220 = PASS FINAL (parent quyết ở (g)-256 — T56-257 không phán lại). POSTBOOT #219 = FAIL — FINAL (parent quyết ở (g)-256 — T56-257 không phán lại).
- **Provenance (đính chính cho T10-257):** kit `round256-parent-close-REAL/` ff256-* là **của parent** ((q)-256 + log "ĐÓNG HẲN" xác nhận: ff256-* đếm độc lập, KHÔNG phải kit giả; T10-256 dùng script cc256-* RIÊNG CỦA NÓ trong `round256-t10/`). KHÔNG TỒN TẠI `round256-parent-close/` hay `round256-parent-verify/` — không có kit worker mạo danh đợt 256. Mọi số đếm đợt 256 dùng trong LIMITS này đều lấy từ §14.2-256 bản parent thật (agg `730ab427`) + LIMITS T01-256. §14.2-256 bản parent thật ĐÃ CÓ trên đĩa (xác minh trực tiếp 08:39Z) — T10-257 dùng GAP sau §184 (2120167 B / `081404e988393b53173ec679b19210f2`).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #220: **ĐÃ CHẾT ~07:40:26Z, sống 7.219 s**; reboot #220→#221 **lần 40** (GIỮA đợt 256; giết watcher-256 pid 14572 + click-test cuối P1 + batch DECODE/W1 đầu T4 + chromium JSON O8 #220 — xem (c)-256); **KHÔNG có boot xen giữa #220 và #221** (journal chỉ idx 0 = #221; `last reboot` 1 dòng; wtmp begins 07:40:43Z; chuỗi btime liên tục + (c)-256 của parent; caveat journal/wtmp volatile — xem §1). **#220 CHƯA TỪNG survey 12/12** (journal đã mất theo reboot #40) — T01-257 KHÔNG tự cộng #220 vào marker (parent phán ở §14.2-257).
- Boot #221: **12/12 nguồn khớp** (btime 1796715626 = 07:40:26Z, boot_id `f881ee35-…`); sống 3.325 s lúc mở đợt, 3.561 s lúc đo 08:39:47Z; **cell ĐÃ REPLAY XONG (lib 5/6 — chỉ libEGL.so.1 MISS; GST 119 .so, gst-inspect CÓ; dpkg 1.679 dòng, entry cuối 08:07:31Z; history.log CÓ; cache 172 .deb — mẫu cache-sống NỐI LẠI; MemAvailable 1.665.072 kB; Balloon 4.741.300 kB, headroom ~1,7 GB)** — khác hẳn #219 lúc đo (lib 0/6, GST 0 .so, dpkg 2 dòng mốc muộn, cache 0, Balloon sát CEIL); watcher-256 CHẾT theo reboot #40 — watcher-257 là việc của T56-257, T01 KHÔNG spawn; REPLAY/POSTBOOT #221 thuộc T56-256b/257.
- Marker: **parent ĐÃ QUYẾT 145 → 146 (chỉ +#219) ở (g)-256; đề xuất đợt 257: 146 → 147 (chỉ +#221)** — T56-257 chưa nộp LIMITS lúc T01-257 viết nên chưa đối chiếu (STALE theo parent-256: GIỮ 21); **#221 là ứng viên mới DUY NHẤT của đợt 257** (survey 12/12 §2), parent quyết ở §14.2-257; #220 KHÔNG cộng (chưa từng survey 12/12, journal đã mất); #218 KHÔNG cộng (chưa từng survey 12/12 — parent đã KHÔNG tính ở (g)-256); #210/#211/#212/#213/#214/#215/#216/#217/#219 không cộng lại; #209/#206/#203/#202/#190/#189 không cộng.
- GAP: **§184 ĐÃ APPEND 09:21Z** (HOÃN qua cửa DECODE D1, xem §6); GAP nay **2120167 B / `081404e988393b53173ec679b19210f2`**, 3398 dòng, tới §184.
- ENOSPC: **#221 mở 10 lần lúc 08:40:39Z** (home-assistant-ensure.service inotify — xem §3) → T2-257; **close-256 thuộc T2-257** (theo bàn giao (q)-256) — T01-257 không kiểm (ngoài phạm vi survey boot).
- Gate: (1) 08:39:47Z CLEAR (survey — chỉ đọc); (2) 08:40:39Z CLEAR (selfcheck — chỉ đọc); (3) 08:43Z CLEAR (draft GAP §184 + draft LIMITS vào kit dir — trước S1 ~08:48:06Z); (4) 09:21:37Z CLEAR (append GAP §184 thành công 09:21Z; D1 đã đóng ~09:20:21Z); (5) 09:21:58Z CLEAR (LIMITS này vào repo-1 docs — viết ngay sau exec kiểm gate); (6) ~09:22Z CLEAR (nộp cờ — tạo `.done` + paths trong cùng exec, SAU khi LIMITS chốt). **T01-257: 0 lần ghi trong cửa W1/DECODE — 0 vi phạm gate.**
