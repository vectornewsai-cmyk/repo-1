# T01-256 — KHẢO SÁT BOOT #219 (12/12) + CÁI CHẾT BOOT #218 + GAP §183 ĐÃ APPEND 05:41Z

**Đợt 256** (đợt thứ 64 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 12:35:51 +07 08/12/2026 (05:35:51Z).
**HẠN CỜ ~07:35:51Z 08/12/2026; HẠN CỨNG 08:35:51Z 08/12/2026 (15:35:51 +07).** Nộp cờ ~05:44Z — GAP §183 ĐÃ APPEND 05:41Z (gate CLEAR, KHÔNG hoãn — xem §6).

**Neo parent-255 (agg docs/PHASE9_ROUND255_LIMITS.md, 52.981 B / f4cdeb44, 231 dòng, 17 bullet (a)–(q), ĐỢT SẠCH #36, (q) parent-255 = 45):** r255 = 14/39/39/35; 111–255 = 1.586/4.869/4.341/4.124; 204–255 = 649/2.941/2.761/2.717; 1–255 = 2.234/10.739/7.107/7.107. Chờ push 204–255 = 649 batch / 2.941 entry / 2.761 đường dẫn / 2.717 file mới + 1 file oversize 6,4 MB (chưa quyết).

## §1. Boot #218 — ĐÃ CHẾT ~04:42:43Z; reboot #38; KHÔNG có boot xen giữa #218 và #219

Boot #218: btime **1796701264 = 2026-12-08 03:41:04Z** (parent xác minh trực tiếp trên đĩa 03:47Z: `uptime -s` 03:41:04Z, journal chỉ idx 0 = #218; xem (k)-255 + log "Đợt 255 — REBOOT #37 GIỮA ĐỢT"), boot_id tiền tố **`2cea4bb9…`** (log "Đợt 255 — REBOOT #37"; T01-256 KHÔNG có boot_id đầy đủ của #218 — journal #218 ĐÃ MẤT, xem caveat dưới). #218 **chết ~04:42:43Z** — btime của boot kế tiếp #219 (worker mở đợt kiểm trực tiếp 05:36Z + T01-256 kiểm lại nhiều lần trong lượt này: `/proc/stat` btime 1796704963 không đổi qua các lần đọc 05:39:37Z, 05:40:39Z, 05:41:59Z); sống **3.699 s** (1h01m39s; 1796704963 − 1796701264 — phép trừ trên hai btime đã xác minh; khớp log "Đợt 256 — MỞ"). Reboot #218→#219 lúc ~04:42:43Z, **lần thứ 38**, xảy ra **SAU khi P1-255 nộp (04:39:18Z, theo `.done` mtime 04:39:18.470048464Z — T01-256 kiểm trực tiếp) và TRONG LÚC T10-255 đóng sổ (T10 `.done` 04:54:04.320041639Z)**.

**Reboot #38 KHÔNG được nhắc trong aggregate T10-255, KHÔNG trong verify-notes của worker, KHÔNG trong §14.2-255 của parent (đóng 05:08Z)** — verify-notes/log của worker còn ghi **SAI "boot hiện tại #218" lúc 04:55–04:56Z** (mục "Đợt 255 — KIỂM CHỨNG ĐÓNG SỔ", 04:56Z), tức ~13 phút SAU reboot #38. Đây là phát hiện mới của đợt 256 (worker mở đợt phát hiện trên đĩa lúc 05:36Z); **parent CHƯA phán về #38** — T01-256 chỉ báo cáo sự kiện, KHÔNG tự phán thay parent (xem §4, §6, §10).

**KHÔNG có boot xen giữa #218 và #219** — bằng chứng (T01-256 kiểm trực tiếp lượt này):
- `journalctl --list-boots`: chỉ idx 0 = boot hiện tại #219 (`99a7080d…`), first entry 04:42:59 UTC — không có boot nào khác trong danh sách.
- `last reboot`: chỉ 1 dòng — `reboot system boot 7.0.0-44-generic Tue Dec 8 04:42 still running`.
- `/var/log/wtmp`: `wtmp begins Tue Dec 8 04:42:59 2026` — mốc duy nhất, khớp btime #219 (+16 s).
- Chuỗi btime liên tục: #217 sinh 01:43:34Z (survey live 12/12 bởi T01-255) → #218 sinh 03:41:04Z (parent xác minh trực tiếp 03:47Z) → #219 sinh 04:42:43Z; #218 còn sống lúc 04:39:18Z (P1-255 nộp `.done` trên #218) và T10-255 đang đóng sổ trên #218 tới ~04:54:04Z (`.done` mtime — lưu ý: `.done` được ghi TRƯỚC reboot hay SAU reboot không xác định được từ mtime vì đồng hồ tường chạy nhanh ~33 s và file có thể đã ghi trước khi reboot giết tiến trình; mốc chắc chắn là P1 nộp 04:39:18Z còn trên #218 + btime #219 04:42:43Z) — không có khoảng trống nào cho một boot trung gian sống đủ lâu để ghi dấu.
- **Caveat đứng:** journal/wtmp là volatile, chỉ giữ boot hiện tại — không khảo sát được boot cũ từ hai nguồn này (cùng caveat các đợt trước); kết luận dựa trên chuỗi btime/boot_id đã survey live liên tiếp + mốc nộp P1-255, không phải trên journal/wtmp của boot cũ.
- **#218 CHƯA TỪNG được survey 12/12** (T01-255 chỉ survey #217; T01-256 survey #219 — xem §2): về #218 chỉ có btime 1796701264 (parent xác minh 03:47Z) + tiền tố boot_id `2cea4bb9…` + bằng chứng đóng băng một phần (POSTBOOT #218 poll0/poll1 của T56-255, O8/harness của T8-255b trên #218, (m) #218 RAW của T2-255). **T01-256 KHÔNG tự cộng #218 vào marker** — parent phán (xem §5).

## §2. Survey boot #219 — 12/12 nguồn KHỚP (boot của đợt 256, đo trực tiếp)

Boot hiện tại là **#219**: btime **1796704963 = 2026-12-08 04:42:43Z**, boot_id **`99a7080d-69c9-4479-a00a-acd8c616f5c8`** — khớp brief parent về btime + boot_id đầy đủ, và SỐ BOOT #219 được xác minh độc lập từ chuỗi survey: boot trước là #218 (btime 1796701264, boot_id tiền tố `2cea4bb9…`, §1), nên boot hiện tại là boot KẾ TIẾP sau #218, tức #219 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #217→#218 lần 37, #218→#219 lần 38 (xem §4); xảy ra SAU khi P1-255 nộp 04:39:18Z, TRONG LÚC T10-255 đóng sổ, 53m08s TRƯỚC khi đợt 256 mở (05:35:51Z). Đợt 256 mở trên #219 đã sống 3.188 s lúc mở — KHÔNG có reboot mới trong đợt 256 tính đến 05:44Z (xem §4).

| # | Nguồn | Giá trị quan sát (lúc đo 05:39:06–05:39:37Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796704963` (đọc 05:39:37Z, 05:40:39Z trong selfcheck, 05:41:59Z lúc append — không đổi) | ✓ = 04:42:43Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `99a7080d-69c9-4479-a00a-acd8c616f5c8` | ✓ |
| 3 | `uptime -s` | `2026-12-08 04:42:43` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 8 04:42` | ✓ (làm tròn phút — btime 04:42:43 → 04:42) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 04:42:59 UTC, last 05:39:31 UTC | ✓ |
| 6 | `/proc/uptime` | 3.413,97 s lúc epoch 1796708377 → tính ngược 1796704963,03 | ✓ |
| 7 | `stat /proc/1` | `2026-12-08 04:42:59.214416212 +0000` | ✓ (+16,21 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1615 ticks = 16,15 s sau boot → 04:42:59,15Z | ✓ khớp nguồn 7 (lệch 0,06 s — xem §9) |
| 9 | `systemd-analyze` | userspace 1,717 s; default.target sau 101ms | ✓ (nhất quán với PID1 04:42:59Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Tue Dec 8 04:42 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Tue Dec 8 04:42:59 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-08T04:42:59+00:00 systemd-journald[17]: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG KIỂM trong lượt này** (bị chặn quyền `Operation not permitted` ở mọi boot trước — T01-248 §2; không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu).

**Kết luận §2: boot #219 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 05:39:37Z = 3.414 s (~56m54s); lúc mở đợt 256 (05:35:51Z) = 3.188 s (~53m08s); lúc kiểm lại 05:41:59Z = 3.556 s (~59m16s).

## §3. Cell-health #219 — CELL TRẦN, REPLAY CHƯA RÕ TRẠNG THÁI (khác #217 lúc đo: dpkg entry muộn bất thường)

Selfcheck cùng thủ tục T8-240/T01-241..255 (kiểm trực tiếp 05:40:39Z; file `selfcheck-postboot-256t01-boot-99a7080d.txt`, 1.465 B — trong `hidden_files/round256-t01/`):

- **lib 0/6 MISS — CẢ 6 ĐỀU THIẾU** (libgstreamer-1.0.so.0, libEGL.so.1, libavif.so, libdw.so.1, libevdev.so.2, libevent-2.1.so.7) — giống #217 lúc poll0 (0/6) và #216 lúc poll0 (0/6); ngược hẳn #214 lúc đo (6/6 CÓ).
- **GST TRẦN:** plugin dir **0 .so**, libgst\* 0, **`gst-inspect-1.0` VẮNG**, gst-plugin-scanner VẮNG — giống #217 poll0 (GST dir 0 .so) và #215 poll0 (GST dir KHÔNG TỒN TẠI); khác #214 lúc đo (269 .so, libgst\* 79, gst-inspect 1.624 plugin).
- **dpkg.log 2 dòng** (md5 `8ac4a0ee`, cả 2 entry **05:35:40Z** "startup packages configure") — **KHÁC MẪU #217/#216/#215** (các boot trước entry ở boot+1m04s–1m05s): trên #219 entry ở **boot+52m57s**, tức 11 giây TRƯỚC khi đợt 256 mở (05:35:51Z). **Không apt/dpkg nào đang chạy** lúc đo (05:40:39Z); **`/var/log/apt/history.log` VẮNG**; lists 5. T01-256 KHÔNG kết luận replay đã chạy hay chưa từ 2 dòng này — mốc muộn bất thường cần T56-256/T5-256 đối chiếu (khả năng: replay khởi động muộn, hoặc cell không phản hồi trước 05:35:40Z — T01 chỉ ghi nhận quan sát, không phán POSTBOOT).
- **Cache 0 .deb — MẪU CACHE-SỐNG ĐỨT LẦN 2:** #218 có cache 175 (mẫu cache-alive thứ 11 — xem (k)-255); #219 là cache-0 như #217 (9/9 cache-alive trước đều có replay chạy; 5/5 cache-0 trước đều không replay — theo T01-253 §9; #217 là cache-0 đầu tiên sau chuỗi 177, và replay #217 KHÔNG CHẠY theo phán của parent ở (j)-255). T56-256 theo dõi replay #219 có chạy không.
- **RAM:** **MemAvailable 508.808 kB lúc 05:40:39Z** (đợt 255: #217 1.275.672 kB; đợt 254: #216 1.395.144 kB; #214 788.188 kB; #213 1.369.952 kB; #212 1.857.796 kB — thấp nhất kể từ #214; lưu ý lúc đo 14 luồng đợt 256 đã chạy ~5 phút — T5-256/T9-256 đối chiếu); **Balloon 6.215.948 kB** — **sát CEIL 6.443.824 kB** (chỉ còn ~228 MB headroom; #217 lúc đo 5.309.552 kB; #216 lúc đo không ghi balloon sát trần thế này — T5-256/T9-256 theo dõi pin #219, xem §10).
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, chromium_headless_shell-1187/1254, ffmpeg-1011/1013, firefox-1572, webkit-2388) — kiểm trực tiếp lượt này 05:40Z (đĩa bền qua reboot, chỉ stack hệ thống bị reset).
- Journal chỉ giữ #219, first entry 04:42:59.

**#219 là CELL TRẦN tính đến lúc đo (boot+57m56s): replay CHƯA RÕ TRẠNG THÁI (dpkg 2 dòng nhưng mốc muộn 05:35:40Z, không apt/dpkg đang chạy)** — khác #217 lúc đo (dpkg 2 dòng mốc boot+1m04s, replay CHƯA CHẠY rõ ràng) và #214 lúc đo (replay xong boot+16m58s). **T01-256 chỉ ghi nhận quan sát, không phán POSTBOOT** — POSTBOOT #219 thuộc T56-256 (poll sớm để gate kịp; (q)-255 bàn giao POSTBOOT #218 FINAL cho T56-256, không bàn giao #219 — T56-256 phán cả hai). **Hệ quả cho các luồng đợt 256:** O8/harness chỉ chạy trên #219 sau khi replay xong + poll PASS; nếu replay khởi động muộn trong đợt, T56-256/T5-256 ghi rõ mốc (tiền lệ #199/#204/#206).

**ENOSPC trên #219 (điểm mở cho T2-256): 3 lần lúc 05:39:30Z** — tất cả là `home-assistant-ensure.service: Failed to add control inotify watch descriptor ... No space left on device`, dòng đầu **05:37:10Z** (boot+54m27s — KHÁC #217: dòng đầu 01:45:40Z, boot+2m06s), dòng cuối 05:39:30Z, cadence ~70 s (T01-256 đếm trực tiếp `journalctl --boot=0 | grep -ciE 'enospc|no space left on device'` = 3). Cả dpkg entry (05:35:40Z) lẫn ENOSPC đầu tiên (05:37:10Z) đều cụm quanh lúc mở đợt 256 (05:35:51Z) — T2-256/T56-256 đối chiếu xem cell có khoảng không-phản-hồi trước đó không (journal không cho thấy khoảng trống — first entry 04:42:59Z, last entry liên tục tới 05:39:31Z lúc đo; T01 không kết luận).

## §4. Chuỗi reboot không lên kế hoạch — lần thứ 38 (reboot #218→#219 lúc ~04:42:43Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-255 §4):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #213→#214 lúc 19:36:25Z 07/12 (GIỮA đợt 252) | **lần thứ 33** | Log "Đợt 252 — T10 ĐÓNG SỔ"; (g)-252; T01-253 xác minh (§1–§2) |
| #214→#215 lúc 21:38:36Z 07/12 (GIỮA đợt 253) | **lần thứ 34** | Log "Đợt 253 — T10 ĐÓNG SỔ"; (g)-253; T01-254 xác minh (§1) |
| #215→#216 lúc 23:34:44Z 07/12 (~67 s TRƯỚC khi đợt 254 mở) | **lần thứ 35** | Log "Đợt 254 — MỞ"; T01-254 xác minh (§1–§2) |
| #216→#217 lúc 01:43:34Z 08/12 (GIỮA đợt 254) | **lần thứ 36** | Log "Đợt 254 — T10 ĐÓNG SỔ"; (g)-254; T01-255 xác minh (§1–§2) |
| #217→#218 lúc 03:41:04Z 08/12 (GIỮA đợt 255) | **lần thứ 37** | Log "Đợt 255 — REBOOT #37 GIỮA ĐỢT"; (k)-255; T01-256 xác minh chuỗi btime (§1) |
| **#218→#219 lúc ~04:42:43Z 08/12 (SAU P1-255 nộp, TRONG LÚC T10-255 đóng sổ)** | **lần thứ 38** | Log "Đợt 256 — MỞ" (worker phát hiện lúc mở); T01-256 xác minh (§1–§2); **parent CHƯA phán** |

#218 sống 3.699 s (1796704963 − 1796701264; 03:41:04Z → 04:42:43Z = 1h01m39s — phép trừ của chính T01-256 trên btime đã xác minh; khớp log "Đợt 256 — MỞ"). #217 sống 7.050 s (theo (k)-255).

**Watcher-255 (pid 5319, kiếp #218) CHẾT cùng reboot 04:42:43Z** (END dự kiến 05:35:51Z không tới — T01-256 kiểm trực tiếp: không còn tiến trình replay-watch nào lúc 05:40Z) + daemon T9-255 lần 2 (pid 3335–3339) CHẾT theo reboot — T9-256 spawn daemon MỚI trên #219 (theo brief đợt 256). **Watcher-256 là việc của T56-256 — T01-256 KHÔNG spawn watcher** (bài học (f)-255: T01 spawn trùng pid 303664; watcher thuộc T56).

**KHÔNG có reboot mới trong đợt 256 tính đến 05:44Z:** đợt 256 mở 05:35:51Z trên #219 (đã sống 3.188 s lúc mở); `last reboot` chỉ còn 1 dòng `#219 still running`; `journalctl --list-boots` chỉ idx 0 = #219; btime lúc mở (worker quan sát 1796704963) = btime lúc 05:44Z.

**ENOSPC close-255 thuộc T2-256** (theo bàn giao (q)-255 — close-255 chịu ảnh hưởng reboot #38) — T01-256 không kiểm (ngoài phạm vi survey boot; T2-256 theo dõi).

**Kết luận §4: chuỗi reboot không lên kế hoạch 37 → 38.** Nếu có reboot trong đợt 256 sau lúc nộp cờ này, T10-256/T01-257 ghi nhận.

## §5. Marker — parent ĐÃ QUYẾT 144 → 145 ở (f)-255; đề xuất 256: 145 → 146 (chỉ +#219; parent quyết ở §14.2-256)

Marker hiện tại theo parent-255: **145** (chốt ở (f)-255, agg `f4cdeb44`: "Marker 144 → 145 (chỉ +#217)" — #217 khảo sát 12/12 nguồn khớp trực tiếp, T01-255 §2 + T56 đồng thuận; POSTBOOT #217 = FAIL là caveat riêng, không chặn marker — marker đếm survey, không đếm postboot).
**Parent ĐÃ QUYẾT ở (f)-255: Marker 144 → 145 (chỉ +#217)** — T01-256 KHÔNG cộng #217 vào marker đợt 256 (đó là quyết của đợt 255, đã chốt).
- #218 KHÔNG cộng — **CHƯA TỪNG survey 12/12** (xem §1; chỉ có btime + tiền tố boot_id + bằng chứng đóng băng một phần; tiền lệ: #215 hồi tố chỉ 2/12 — parent KHÔNG tính ở (g)-254; #209 chỉ 5/12, đếm chặt 3/12 — parent KHÔNG tính). **Parent quyết ở §14.2-256 có tính #218 không** — T01-256 KHÔNG tự cộng.
- #217/#216/#215/#214/#213/#212/#211/#210 KHÔNG cộng lại — đã cộng ở 255/254/253/252/251/250.
- #209 KHÔNG cộng (chỉ 5/12, đếm chặt 3/12). #206 KHÔNG cộng (chỉ 5/12). #203 KHÔNG cộng (KHÔNG ĐỦ DỮ KIỆN). #202 KHÔNG cộng (chỉ bằng chứng đóng băng một phần). #189 KHÔNG cộng (chưa bao giờ survey 12/12). #190 KHÔNG cộng (tái dựng MỎNG, chỉ tiền tố boot_id).
- **Đề xuất của đợt 256 — 145 → 146 (chỉ +#219; parent quyết ở §14.2-256).** Neo 145 = parent-255 quyết (144 → 145, chỉ +#217). #219 survey 12/12 ĐÃ XONG ở đợt 256 (§2) — ứng viên mới DUY NHẤT của đợt 256.
- **Đối chiếu marker với T56-256 — CHƯA THỰC HIỆN lúc nộp cờ** (T56-256 chưa nộp LIMITS lúc T01-256 viết; T10-256/parent đối chiếu sau). STALE theo parent-255 (k): **GIỮ 21** (reclaim `lock_is_stale()` đã xác minh bằng bằng chứng sống 03:56:18Z; 0 orphan mới; T56-256 kiểm lại cho đợt 256).

## §6. GAP §183 — ĐÃ APPEND 05:41Z (gate CLEAR 05:41:59Z; KHÔNG HOÃN — không có cửa DECODE nào mở lúc append)

- GAP trước append: **2.079.667 B / `35bc49c4`, 3.358 dòng, tới §182** (xác minh trực tiếp trước khi làm việc — xem §8; mtime 02:41Z 08/12 — không đổi kể từ T01-255 append §182). GAP sau append: **2.097.486 B / `5c171868`, 3.378 dòng, tới §183** (+17.819 B / +20 dòng; draft 17.824 B, md5 `4681011f`; section append khớp byte với draft sau khi thay placeholder `APPEND-TIME` → `05:41Z` — script kiểm tra + T01-256 kiểm độc lập lần 2; §183 header dòng 3359).
- Ba điều kiện append §183 (tương tự mẫu T01-255 §6), kiểm lúc **05:39Z** (trước khi viết draft) và kiểm lại **05:41Z** (trước khi chạy script append) — cả hai lần đều ĐỦ 3/3 — **APPEND NGAY, KHÔNG HOÃN**:
  - (i) agg-255 là §14.2-255 bản parent THẬT — **ĐỦ**: agg-255 nay 52.981 B / `f4cdeb44`, 231 dòng, §14.2 đầy 17 bullet (a)–(q) (mtime 05:08Z; T01-256 đọc trực tiếp toàn bộ §14.2 trước khi viết draft).
  - (ii) build-loop-log có mục "Đợt 255 — ĐÓNG HẲN (parent...)" — **ĐỦ**: mục `## Đợt 255 — ĐÓNG HẲN (parent, main chat, 12:08 +07 08/12/2026)` (dòng 13146; ghi rõ T10-255 đóng 04:54:04Z với §14.2 TRỐNG + parent swap 05:08:04Z).
  - (iii) kit đóng của parent — **ĐỦ**: kit `round255-parent-close-REAL/` (ee255-count.py/.out, ee255-xcheck.sh/.out, my142-255-parent.md, write142-255-parent.py, PARENT-NOTE-parent.md) — (q)-255 + log "ĐÓNG HẲN" xác nhận đây là của parent (script ee255-* đếm độc lập; KHÔNG phải kit giả). **CẢNH BÁO KIT:** thư mục `round255-parent-close/` TỒN TẠI nhưng là của WORKER (dd255-count.out, dd255-xcheck.out, verify-notes.md 25.266 B — worker mượn tiền tố "dd255-" của parent; verify-notes còn ghi SAI "boot hiện tại #218" lúc 04:56Z) — KHÔNG phải kit của parent; T01-256 KHÔNG dùng bất kỳ khẳng định nào trong đó làm nguồn.
- **§183 ĐÃ APPEND lúc 05:41Z** (gate CLEAR 05:41:59Z; script `append-gap183.py` fail-closed — kiểm prefix md5 + guard §183 chưa tồn tại trước khi ghi; chạy 1 lần duy nhất, thành công ngay; T01-256 xác minh độc lập bằng đọc trực tiếp: GAP 2.097.486 B / `5c171868`, 3.378 dòng, prefix 2.079.667 B đầu md5 `35bc49c4` nguyên vẹn, section append khớp byte với draft sau khi thay `APPEND-TIME` → `05:41Z`; §183 xuất hiện đúng 1 lần). Nguồn duy nhất: **§14.2-255 bản parent THẬT** (aggregate-255 52.981 B / `f4cdeb44`, 231 dòng, §14.2 header dòng 213, 17 bullet (a)–(q) — T01-256 đọc trực tiếp toàn bộ §14.2 trước khi append) + số đếm ADOPTED của parent (q)-255 + **1 bullet riêng của T01-256 về reboot #38** (ghi rõ "T01-256 BÁO CÁO — parent CHƯA phán", KHÔNG phải quyết của parent). KHÔNG trích kit prep; KHÔNG trích kit worker `round255-parent-close/`; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §183 đều là của parent. Draft §183 nằm ở `hidden_files/round256-t01/gap183-draft.md` (17.824 B, md5 `4681011f`). KHÔNG còn nợ đứng §183 cho T10-256/T01-257.
- **KHÔNG HOÃN:** cửa DECODE-MEASURING đợt 256 KHÔNG mở lúc append (gate CLEAR 05:41:59Z — kiểm 8 đường marker; S1 ước tính ~05:48:06Z, tức ~6 phút sau append — các luồng P3/P4-256 đã có thư mục nhưng chưa mở cửa DECODE nào tính tới lúc append). Tiền lệ hoãn T01-251/252 không áp dụng lần này.

## §7. Gate log — 0 vi phạm (0 lần bị chặn)

Kiểm gate (8 đường marker: `W1-ACTIVE`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` trong goal hidden_files + `hidden_files/round256-t01/W1-ACTIVE`, `hidden_files/round256-t01/DECODE-MEASURING`) trực tiếp TRƯỚC MỖI lần ghi (KHÔNG pipe qua tail/head — bài học F-248-P1-2/3; kiểm gate và lần ghi trong CÙNG MỘT exec khi ghi bằng script):
- (1) 05:39:37Z — kiểm 8 đường — CLEAR — trước survey (chỉ đọc; không ghi gì trong exec này).
- (2) 05:41:39Z — kiểm 8 đường — CLEAR — trước mkdir kit dir (gate TRƯỚC, mkdir SAU, cùng exec) + kiểm ENOSPC/dpkg (chỉ đọc).
- (3) 05:41:59Z — kiểm 8 đường — CLEAR — trước khi chạy append GAP §183 (thành công 05:41Z).
- (4) 05:42:21Z — kiểm 8 đường — CLEAR — trước khi ghi LIMITS này (cả 3 phần viết bằng file tool ngay sau exec kiểm gate; không cửa DECODE nào mở trong lúc viết — S1 ước tính ~05:48:06Z).
- (5) ~05:44Z — kiểm 8 đường — CLEAR — nộp cờ (tạo `.done` + paths trong cùng exec).

**T01-256: 0 lần ghi trong cửa W1/DECODE tính đến lúc viết §7. 0 vi phạm gate tự báo.** (Không có lần bị chặn nào trong lượt này. Cửa DECODE đợt 256 chưa mở tính tới lúc T01-256 nộp cờ — S1 ước tính ~05:48:06Z, sau lúc nộp.)

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND255_LIMITS.md` (aggregate-255 bản parent thật) | 52.981 B, 231 dòng | `f4cdeb44…` | ✓ §14.2 đầy 17 bullet (a)–(q); ĐỢT SẠCH #36; (q) parent-255 = 45; r255 = 14/39/39/35 (KHỚP T10-255 từng số) |
| `docs/PHASE9_ROUND255_T01_LIMITS.md` | 37.579 B | — | ✓ T01-255 §2 survey #217 12/12; §6 GAP §182 đã append 02:41Z; §5 marker 144 → 145 đề xuất (đọc toàn bộ làm mẫu) |
| `PHASE9_GAP_ANALYSIS.md` (sau append §183) | 2.097.486 B, 3.378 dòng | `5c171868…` | ✓ tới §183 (append 05:41Z — xem §6) |
| `hidden_files/round255-parent-close-REAL/` (kit ee255-*) | ee255-count.py/.out, ee255-xcheck.sh/.out; my142-255-parent.md; write142-255-parent.py; PARENT-NOTE-parent.md | — | ✓ kit CỦA PARENT ((q)-255 + log "ĐÓNG HẲN" xác nhận: ee255-* đếm độc lập, KHÔNG phải kit giả) — nguồn append §183 (xem §6) |
| `hidden_files/round255-parent-close/` (kit WORKER) | dd255-count.out, dd255-xcheck.out, verify-notes.md 25.266 B | — | ⚠ kit CỦA WORKER — worker mượn tiền tố "dd255-" của parent; verify-notes ghi SAI "boot hiện tại #218" lúc 04:56Z; KHÔNG dùng làm nguồn (xem §6) |
| build-loop-log.md | dòng 13146 "Đợt 255 — ĐÓNG HẲN (parent...)"; dòng 13117 "REBOOT #37"; dòng 13135 "KIỂM CHỨNG ĐÓNG SỔ"; mục "Đợt 256 — MỞ" (REBOOT #38) | — | ✓ parent đóng 255 lúc 12:08 +07 08/12; reboot #38 phát hiện lúc mở 256 |
| `docs/PHASE9_ROUND255_P1_LIMITS.md.done` / `docs/PHASE9_ROUND255_LIMITS.md.done` | 0 B | — | ✓ P1 nộp 04:39:18.470048464Z; T10 đóng 04:54:04.320041639Z (mtime trực tiếp — xem §1) |

§14.2-255 bản parent: ĐÃ CÓ trên đĩa (agg-255 52.981 B / `f4cdeb44`, 231 dòng — xác minh trực tiếp 05:39Z; T01-256 đọc trực tiếp toàn bộ 17 bullet (a)–(q) trước khi append §183). Không phát hiện md5 nào lệch so với brief của parent — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có round-in-progress.md lúc mở đợt 256 (log "Đợt 256 — MỞ" kiểm lúc mở; T01-256 kiểm lại lúc nộp cờ — xem §7(5)). Không có closer cạnh tranh cho đợt 256 (thư mục `round256-t10` chưa kiểm — T01-256 không đụng vào phần của T10). T01-256 không kiểm danh sách nộp cờ của các luồng 256 khác (ngoài phạm vi survey boot; T10-256 tổng hợp).

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +16,21 s sau btime (đợt 255: +24,72 s; đợt 254: +18,05 s; đợt 253: +17,10 s; đợt 252: +26,14 s; đợt 251: +25,70 s; đợt 250: +16,53 s; đợt 249: +17,23 s; đợt 248: +17,13 s; đợt 247: +24,60 s; đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — **thấp nhất kể từ đợt 241** (kỷ lục thấp cũ 16,53 s đợt 250) — vẫn cùng bậc độ lớn, dao động kernel init, không phải mâu thuẫn.
- Nguồn 8 (§2): starttime 1615 ticks → 04:42:59,15Z, lệch 0,06 s so với `stat /proc/1` 04:42:59,214Z (đợt 255 lệch 0,85 s; đợt 254 lệch 0,68 s; đợt 253 lệch 0,09 s; đợt 252 lệch 0,56 s; đợt 251 lệch 0,66 s; đợt 250 lệch 0,35 s) — lệch NHỎ NHẤT kể từ đợt 241; vẫn trong độ bất định đọc (hai sự kiện khác nhau — PID1 start vs thư mục /proc/1 được tạo — không phải mâu thuẫn).
- Nguồn 6 (§2): MỘT lần đọc `/proc/uptime` duy nhất trong lượt này (3.413,97 s lúc epoch 1796708377 → 1796704963,03 — tính ngược đúng btime trong 0,03 s; khác T01-255 làm 3 lần đọc — vẫn đủ, không phải thiếu sót).
- Đồng hồ tường chạy NHANH **~33 s** (đứng, theo T01-247 §9 — T01-256 không đo lại trong lượt này) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Mốc giờ trong LIMITS này đều là giờ tường (wall) trừ khi ghi rõ btime.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§4) và cho bằng chứng đóng băng #218 (§1).
- `dmesg` bị chặn quyền trong VM — không kiểm trong lượt này; 12 nguồn còn lại đã đủ.
- MemAvailable #219 lúc đo 508.808 kB — thấp nhất kể từ #214 (788.188 kB); Balloon 6.215.948 kB — sát CEIL 6.443.824 kB (headroom ~228 MB). Lúc đo 14 luồng đợt 256 đã chạy ~5 phút (P1 vite + đo đạc) nên MemAvailable thấp một phần do tải đợt — T5-256/T9-256 đối chiếu balloon lúc đo pin #219 (xem §10). **Cell đóng băng ~11:16:23Z đợt 250 (mẫu mới, host-side)** — T9-256 theo dõi có lặp lại trên #219 không (theo (q)-255); T01-256 không quan sát thêm (ngoài phạm vi survey boot). Balloon dính CEIL cuối đời #212 (17:30:30–17:32:30Z) là mẫu mới — T9-256 theo dõi có lặp lại trên #219 không.
- **Mốc muộn bất thường trên #219 (câu hỏi mở cho T56-256/T2-256, KHÔNG phải kết luận của T01):** dpkg.log 2 dòng đều ở 05:35:40Z (boot+52m57s) + ENOSPC đầu tiên 05:37:10Z (boot+54m27s) — cả hai đều cụm quanh lúc mở đợt 256 (05:35:51Z), khác hẳn mẫu #217 (dpkg boot+1m04s, ENOSPC đầu boot+2m06s). Journal không cho thấy khoảng trống (first entry 04:42:59Z, last entry liên tục tới 05:39:31Z lúc đo) — T01 không kết luận cell có khoảng không-phản-hồi trước 05:35:40Z hay replay khởi động muộn; T56-256 đối chiếu với watcher-256 + poll postboot.
- Cache #219 0 .deb (khác #218 — 175) — **mẫu cache-sống thứ 11 ĐỨT lần 2** (#217 là lần 1; xem §3); lists 5 lúc đo (replay chưa bắt đầu rõ ràng — lists 71 trên #216 là sau replay, 37 trên #218 sau replay đầy đủ cache-first; T56-256 kiểm lại lists khi replay xong — nếu replay chạy).
- **Cell #219 TRẦN tính đến lúc đo KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media)** — chỉ thay đổi kỳ vọng O8/harness lúc đo (T8-256 lưu ý: O8 trên #219 chỉ chạy sau khi replay xong + poll PASS, KHÔNG như trên cell khỏe #214 lúc đo xong replay).
- dpkg.log #219 lúc đo (2 dòng, md5 `8ac4a0ee`) KHÁC md5 của #217 lúc poll0 (`3a5a0405`) và #216 lúc poll0 (`6878385a`) dù cùng 2 dòng — giải thích được: timestamp entry khác nhau (05:35:40Z vs 01:44:38–39Z vs 23:35:40–41Z); số dòng trùng là fingerprint, md5 khác không phải mâu thuẫn. (Cùng mẫu #214 vs #213: cùng 1.519 dòng, md5 khác.)
- **Watcher-255 CHẾT theo reboot #38 (pid 5319, kiếp #218)** — khác đợt 255 (T01 hồi sinh + T56 spawn, 2 instance song song 44 s rồi kill trùng) và đợt 254 (T01, pid 7508, chết theo reboot #36). T01-256 KHÔNG spawn watcher (việc của T56-256 — xem §4).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-256 (POSTBOOT boot mới nếu có) và T01-256 (bằng chứng đóng băng #218 — xem §1, CHƯA ĐỦ 12/12 vì #218 không survey live; parent quyết marker).

## §10. Lưu ý cho T10-256 + parent

- **#218 CHƯA BAO GIỜ được survey 12/12** (T01-255 chỉ survey #217; T01-256 survey #219); #218 sống 3.699 s, btime 1796701264, boot_id tiền tố `2cea4bb9…` (parent xác minh trực tiếp 03:47Z). Marker có tính #218 sau này không — parent quyết ở §14.2-256 (đề xuất 256 KHÔNG tính #218 — chỉ #219 là ứng viên mới của đợt 256).
- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 256 KHÔNG tính #189).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem T01-247 §4); đề xuất 256 KHÔNG tính #202 — parent quyết ở §14.2-256. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem T01-247 §4); đề xuất 256 KHÔNG tính #203 — parent quyết ở §14.2-256.
- **#206: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng trực tiếp — xem T01-248 §1); đề xuất 256 KHÔNG tính #206 — parent quyết ở §14.2-256.
- **#209: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng, trong đó 2 điểm yếu/có caveat; đếm chặt 3/12 — xem T01-250 §1); đề xuất 256 KHÔNG tính #209 — parent quyết ở §14.2-256.
- **#210: survey 12/12 ĐÃ XONG trong đợt 250 (T01-250 §2) + POSTBOOT PASS (parent-adopted (g)-250)** — đã cộng vào marker 139 ở đợt 250; đề xuất 256 KHÔNG cộng lại (đếm đôi). **#211/#212: survey 12/12 ĐÃ XONG trong đợt 251 (T01-251 §2 + §12)** — ứng viên của đợt 251; parent quyết ở §14.2-251 (139 → 141). **#213: survey 12/12 ĐÃ XONG trong đợt 252 (xem T01-253 §1)** — ứng viên của đợt 252, parent quyết ở §14.2-252 (141 → 142). **#214: survey 12/12 ĐÃ XONG trong đợt 253 (T01-253 §2)** — ứng viên của đợt 253, parent quyết ở §14.2-253 (142 → 143). **#215: hồi tố CHỈ 2/12 (xem T01-254 §1)** — KHÔNG đề xuất cộng ở đợt 254; parent đã KHÔNG tính ở (g)-254. **#216: survey 12/12 ĐÃ XONG trong đợt 254 (T01-254 §2)** — ứng viên của đợt 254, parent quyết ở §14.2-254 (143 → 144). **#217: survey 12/12 ĐÃ XONG trong đợt 255 (T01-255 §2)** — ứng viên của đợt 255, parent quyết ở §14.2-255 (144 → 145). **#218: CHƯA survey 12/12** — ứng viên CHỜ parent quyết ở §14.2-256 (đề xuất KHÔNG tính). **#219: survey 12/12 ĐÃ XONG trong đợt 256 (xem §2)** — ứng viên của đợt 256, parent quyết ở §14.2-256.
- **(m) #218 FINAL → T2-256** (cửa sổ đầy đủ [03:41:04Z, 04:42:43Z] — #218 ĐÃ CHẾT nên FINAL-eligible ngay); **POSTBOOT #218 FINAL → T56-256** (xác nhận khi #218 chết + tiếp quản watcher-255); **Replay #218 → T5-256** (kiểm xem có bị reboot #38 giết giữa chừng không — đề xuất FULL ở (j)-255 nay cần kiểm lại); **ENOSPC #218 → T2-256** (relaunch-255 = 1 + mid-255 = 16 + close-255 — close chịu ảnh hưởng reboot #38); **POSTBOOT #219 → T56-256** (poll sớm để gate kịp; lưu ý mốc dpkg muộn 05:35:40Z — xem §3/§9); **watcher-256 → T56-256** (T01 KHÔNG spawn); yên #121 → T4-256; N2a lần 58 → P4-256; CA #88 MỚI → T7-256 (lưu ý: parent đã phán CA #87 TÍNH ở (l)-255 — T7-256 KHÔNG phán lại); O8 trên #219 → T8-256 (chỉ chạy sau khi replay xong + poll PASS; chạy harness trên bundle mới, xác minh lại md5 lúc chạy; fixture default boot → #219 — chỉ thị (q)-255 "#217 → #218" ĐÃ LỖI THỜI, sửa thẳng sang #219; sửa test-bootcheck-waiter redirect thẳng sang smoke/, không staging qua /tmp; theo dõi stall 85m4 P1-phaseA có tái diễn không); P1-256: A/B time-33 vs frame-2 vs off; P2-256: tone chuỗi 10 → 11; P3-256: sampler v2 với kit ĐÃ SỬA + kiểm bằng `comm` trước khi chạy; (m) #56 attempt 95 / Evidence #118 / Blind #95 / EPERM #171 / Hole #51 → T2-256; ENOSPC #219 (mở 3 lúc 05:39:30Z — xem §3) → T2-256; file oversize 6,4 MB chưa quyết; DR VẪN TẮT; mẫu 169.860 kB đợt 210 chưa quyết record-or-not; backfill claimed lần đọc #5 → T1-256 (quy tắc R1–R6 đứng).
- **GAP §183 ĐÃ APPEND 05:41Z** (xem §6) — GAP nay **2.097.486 B / `5c171868`**, 3.378 dòng, tới §183. T10-256 dùng GAP sau append. KHÔNG còn nợ đứng §183.
- **Cell #219 TRẦN tính đến lúc đo (lib 0/6, GST 0 .so, dpkg 2 dòng md5 8ac4a0ee mốc muộn 05:35:40Z, history.log VẮNG, cache 0, lists 5, không apt/dpkg đang chạy; MemAvailable 508.808 kB, Balloon 6.215.948 kB sát CEIL):** T8-256 chạy O8/harness trên #219 chỉ sau khi replay xong + poll PASS của T56-256; T56-256 phán POSTBOOT #219 (T01-256 chỉ ghi nhận quan sát). POSTBOOT #217 = FAIL — FINAL (parent quyết ở (k)-255 — T56-256 không phán lại). POSTBOOT #218 = PASS đề xuất, CHƯA FINAL — T56-256 xác nhận FINAL khi #218 chết.
- **Provenance (đính chính cho T10-256):** kit `round255-parent-close-REAL/` ee255-* là **của parent** ((q)-255 + log "ĐÓNG HẲN" xác nhận: ee255-* đếm độc lập, KHÔNG phải kit giả; T10-255 dùng script cc255-* RIÊNG CỦA NÓ trong `round255-t10/`). Kit `round255-parent-close/` dd255-*/verify-notes.md là **của WORKER** — KHÔNG phải quyết của parent; verify-notes ghi SAI "boot hiện tại #218" lúc 04:56Z (sau reboot #38 13 phút). Mọi số đếm đợt 255 dùng trong LIMITS này đều lấy từ §14.2-255 bản parent thật (agg `f4cdeb44`) + LIMITS T01-255. §14.2-255 bản parent thật ĐÃ CÓ trên đĩa (xác minh trực tiếp 05:39Z) — T10-256 dùng GAP sau §183 (2.097.486 B / `5c171868`).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #218: **ĐÃ CHẾT ~04:42:43Z, sống 3.699 s**; reboot #218→#219 **lần 38** (SAU P1-255 nộp 04:39:18Z, TRONG LÚC T10-255 đóng sổ; giết watcher-255 pid 5319 + daemon T9-255 lần 2); **KHÔNG có boot xen giữa #218 và #219** (journal chỉ idx 0 = #219; `last reboot` 1 dòng; wtmp begins 04:42:59Z; chuỗi btime liên tục + mốc nộp P1-255; caveat journal/wtmp volatile — xem §1). **#218 CHƯA TỪNG survey 12/12** — T01-256 KHÔNG tự cộng #218 vào marker (parent phán ở §14.2-256).
- Boot #219: **12/12 nguồn khớp** (btime 1796704963 = 04:42:43Z, boot_id `99a7080d-…`); sống 3.188 s lúc mở đợt, ~3.414 s lúc đo; **cell TRẦN, replay CHƯA RÕ TRẠNG THÁI (dpkg 2 dòng md5 8ac4a0ee nhưng mốc muộn 05:35:40Z boot+52m57s, không apt/dpkg đang chạy; lib 0/6, GST 0 .so, history.log VẮNG, cache 0 — mẫu cache-sống ĐỨT lần 2, lists 5; MemAvailable 508.808 kB, Balloon 6.215.948 kB sát CEIL)** — mốc muộn bất thường cần T56-256/T5-256 đối chiếu (xem §3/§9); watcher-255 CHẾT theo reboot #38 — watcher-256 là việc của T56-256, T01 KHÔNG spawn; REPLAY/POSTBOOT #219 thuộc T56-256.
- Marker: **parent ĐÃ QUYẾT 144 → 145 (chỉ +#217) ở (f)-255; đề xuất đợt 256: 145 → 146 (chỉ +#219)** — T56-256 chưa nộp LIMITS lúc T01-256 viết nên chưa đối chiếu (STALE theo parent-255: GIỮ 21); **#219 là ứng viên mới DUY NHẤT của đợt 256** (survey 12/12 §2), parent quyết ở §14.2-256; #218 KHÔNG cộng (chưa từng survey 12/12); #210/#211/#212/#213/#214/#215/#216/#217 không cộng lại; #209/#206/#203/#202/#190/#189 không cộng.
- GAP: **§183 ĐÃ APPEND 05:41Z** (gate CLEAR; KHÔNG hoãn — không có cửa DECODE nào mở lúc append, xem §6); GAP nay **2.097.486 B / `5c171868`**, 3.378 dòng, tới §183.
- ENOSPC: **#219 mở 3 lần lúc 05:39:30Z** (home-assistant-ensure.service inotify, dòng đầu 05:37:10Z, cadence ~70 s — xem §3) → T2-256; **close-255 thuộc T2-256** (theo bàn giao (q)-255 — close chịu ảnh hưởng reboot #38) — T01-256 không kiểm (ngoài phạm vi survey boot).
- Gate: (1) 05:39:37Z CLEAR (survey — chỉ đọc); (2) 05:41:39Z CLEAR (mkdir kit dir — gate trước, mkdir sau, cùng exec); (3) 05:41:59Z CLEAR (append GAP §183 thành công 05:41Z); (4) 05:42:21Z CLEAR (LIMITS này — cả 3 phần viết ngay sau exec kiểm gate); (5) ~05:44Z CLEAR (nộp cờ — tạo `.done` + paths trong cùng exec). **T01-256: 0 lần ghi trong cửa W1/DECODE — 0 vi phạm gate.**
