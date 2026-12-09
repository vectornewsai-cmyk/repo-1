# T01-248 — KHẢO SÁT BOOT #206 (5/12 — KHÔNG ĐỦ) + BOOT #207 (12/12) + GAP §175

**Đợt 248** (đợt thứ 56 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 12:35:51 +07 07/12/2026 (05:35:51Z).
**HẠN CỜ ~07:35Z 07/12/2026; HẠN CỨNG 08:35:51Z 07/12/2026 (15:35:51 +07).** Nộp cờ ~06:27Z — §175 ĐÃ append (xem §6): §14.2-247 bản parent CÓ trên đĩa lúc làm việc (aggregate-247 67.431 B / `3014ee52`, 426 dòng, 17 bullet (a)–(q), ĐỢT SẠCH #30, (q) parent-247 = 29).
Nền lúc mở lượt: agg-246 `6da42b56` (115.686 B, 313 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #29**, (q) parent-246 = 27); agg-247 `3014ee52` (67.431 B, 426 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #30**, tổng điền sẵn GIỮ 39, (q) parent-247 = 29); GAP `4c052e57` (1.873.975 B, 3.206 dòng, tới §174) — tất cả đã xác minh trực tiếp trước khi làm việc (xem §8).

## §1. Survey boot #206 — 5/12 ĐIỂM CÓ BẰNG CHỨNG ĐÓNG BĂNG, 7/12 KHÔNG KHÔI PHỤC ĐƯỢC — KHÔNG PHẢI 12/12

Boot #206: btime **1796614270 = 2026-12-07 03:31:10Z**, boot_id **`1f81f691-e3f3-48cb-97a1-e729009265dd`** — chết **05:26:19Z** (btime boot kế tiếp #207, T01-248 kiểm trực tiếp nhiều lần trong lượt này), sống **6.909 s** (1h55m09s; 1796621179 − 1796614270 — phép trừ trên hai btime đã xác minh). Reboot #206→#207 lúc 05:26:19Z, **9m32s TRƯỚC khi đợt 248 mở** (05:35:51Z) — đợt 248 mở trên #207 đã sống 572 s lúc mở.

**Brief giao "Survey boot #206 12/12 (boot đã chết — dữ kiện đầy đủ)" — tiền đề này SAI trên đĩa.** #206 chết trước khi T01-248 bắt đầu; journal volatile, wtmp, dpkg.log, history.log đều reset theo reboot — nay là log của #207. T01-248 KHÔNG thể đo trực tiếp 7/12 điểm cho #206, và KHÔNG bịa dữ kiện để đủ 12/12. Bảng từng điểm dưới đây phân biệt rõ: điểm nào có bằng chứng đóng băng từ phép đo TRỰC TIẾP lúc #206 còn sống (của parent/các luồng đợt 247), điểm nào không còn bản ghi nào.

| # | Nguồn | Bằng chứng cho #206 | Kết luận |
|---|---|---|---|
| 1 | `/proc/stat` btime | Parent kiểm TRỰC TIẾP /proc/stat lúc mở đợt ((g)-247); T56-247 + T2-247 + T5-247 + T8-247 + T10-247 đều ghi `1796614270` | ✓ ĐÓNG BĂNG (6 nguồn độc lập) |
| 2 | `/proc/sys/kernel/random/boot_id` | Parent kiểm TRỰC TIẾP lúc mở đợt ((g)-247); T56-247 §1 + T2-247 + T5-247 + T8-247 §5 ghi đủ `1f81f691-e3f3-48cb-97a1-e729009265dd` (T10-247 chỉ ghi tiền tố SYS1F81 trong aggregate §12 — không tính là ghi đủ boot_id) | ✓ ĐÓNG BĂNG (5 nguồn độc lập) |
| 3 | `uptime -s` | T56-247 §1 đo trực tiếp lúc #206 sống: "`uptime -s` KHỚP 03:31:10Z" | ✓ ĐÓNG BĂNG (T56) |
| 4 | `who -b` | KHÔNG có bản ghi nào (không luồng nào ghi who -b cho #206; utmp đã reset về #207) | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 5 | `journalctl --list-boots` | T2-247 đo trực tiếp lúc #206 sống: "chi con boot hien tai #206" (chỉ idx 0 = #206 — đúng mẫu journal volatile) | ✓ ĐÓNG BĂNG (T2) |
| 6 | `/proc/uptime` | KHÔNG có bản ghi nào (không luồng nào ghi uptime #206; nay là #207) | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 7 | `stat /proc/1` | T56-247 §1 + T8-247 §5 đo trực tiếp: `03:31:28Z`, offset **+18 s** so với btime | ✓ ĐÓNG BĂNG (T56 + T8 khớp nhau) |
| 8 | `/proc/1/stat` starttime | KHÔNG có bản ghi nào | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 9 | `systemd-analyze` | KHÔNG có bản ghi nào | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 10 | `last reboot` | KHÔNG có bản ghi nào (wtmp đã reset: `wtmp begins 05:26:36`, chỉ còn #207) | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 11 | `/var/log/wtmp` | KHÔNG có bản ghi nào (chỉ còn #207) | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |
| 12 | journal entry sớm nhất | KHÔNG có bản ghi nào (journal chỉ giữ #207: idx 0 duy nhất, first entry 05:26:36) | ✗ KHÔNG KHÔI PHỤC ĐƯỢC |

**Kết luận §1: #206 chỉ có 5/12 điểm có bằng chứng (1, 2, 3, 5, 7 — đều là đo trực tiếp lúc boot còn sống, không phải suy diễn); 7/12 điểm (4, 6, 8, 9, 10, 11, 12) KHÔNG CÒN BẢN GHI NÀO.** Hai dữ kiện suy ra thêm (không thuộc 12 điểm): chết 05:26:19Z (btime #207 T01-248 kiểm trực tiếp) và sống 6.909 s (phép trừ hai btime đã xác minh). **#206 KHÔNG ĐẠT survey 12/12 của T01** — cùng vị trí với #202 ở đợt 247 (T01-247 §4: "chỉ bằng chứng đóng băng một phần", parent KHÔNG tính #202 vào marker ở (g)-247). T01-248 ghi rõ "không đủ dữ kiện", KHÔNG đoán, KHÔNG cộng marker cho #206 (xem §5).

**Cell-health #206 lúc còn sống (bằng chứng đóng băng — KHÔNG phải survey 12/12 của T01, nhưng đầy đủ cho T5/T9-248):**
- Watcher T5-247 poll 03:33:38Z/03:34:08Z: dpkg **2 dòng md5 `8e311756`**, apt=[831] đang chạy, gst_sys 0, cache 175, lists 3 — **cell TRẦN, replay mới bắt đầu**.
- Selfcheck T8-247 lúc 03:35:44Z: trần; chạy lại **04:12:00Z = provisioned** (lib 6/6 CÓ, gst-inspect 1.624 dòng, plugin dir 269 .so, libgst\* 79, dpkg.log 1.519 dòng, cache 175, lists 37, Balloon 4.423.280 kB, MemAvailable 2.069 MB) — file `round247-t8/smoke/selfcheck-postboot-247t8-boot1f81f691.txt` còn trên đĩa, T01-248 đã đọc trực tiếp.
- T56-247: replay xong **boot+18m04s** (03:49:14Z, dpkg 2 → 1519, md5 `69231c03`); poll0 03:50:32Z + poll1 03:53:31Z + watcher check-only 03:49:45Z, **3 lần byte-identical 816 B / `a04114de`**; **POSTBOOT #206 = PASS** (parent đã phán ở (g)-247 — boot PASS thứ 2 liên tiếp, lần đầu kể từ #199/#200).
- O8 FULL PASS trên #206 (WebKit 21/21 ×2 + Chromium 21/21); harness 6/6 trên #206 (chạy lại sau reboot giữa đợt).
- **#206 mạnh hơn #202 về bằng chứng** (parent kiểm trực tiếp btime/boot_id + T56 đo uptime -s + T56/T8 đo /proc/1 + POSTBOOT PASS + O8 FULL PASS — #202 chỉ có btime/boot_id qua T8 + selfcheck trần), **nhưng vẫn không phải survey 12/12 của T01** — tiêu chí đứng đếm theo survey của T01, không theo độ mạnh của bằng chứng đóng băng. Parent quyết ở §14.2-248 nếu muốn tính #206 theo tiền lệ mới.

## §2. Survey boot #207 — 12/12 nguồn KHỚP (boot của đợt 248, đo trực tiếp)

Boot hiện tại là **#207**: btime **1796621179 = 2026-12-07 05:26:19Z**, boot_id **`e6adf81d-9fc8-4968-81e2-56c09a163c93`** — khớp brief parent về btime, và SỐ BOOT #207 được xác minh độc lập từ chuỗi survey: boot trước là #206 (btime 1796614270, boot_id `1f81f691-…`, §1), nên boot hiện tại là boot KẾ TIẾP sau #206, tức #207 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #206→#207 lúc 05:26:19Z, không lên kế hoạch, lần thứ 26 (xem §4); xảy ra 9m32s TRƯỚC khi đợt 248 mở (05:35:51Z). Đợt 248 mở trên #207 đã sống 572 s lúc mở — KHÔNG có reboot mới trong đợt 248 tính đến lúc nộp cờ (xem §4).

| # | Nguồn | Giá trị quan sát (lúc đo 05:39:01–05:45:24Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796621179` (đọc 05:39:01Z, 05:39:49Z, 05:42:34Z, 05:45:24Z — không đổi) | ✓ = 05:26:19Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `e6adf81d-9fc8-4968-81e2-56c09a163c93` | ✓ |
| 3 | `uptime -s` | `2026-12-07 05:26:19` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 7 05:26` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 05:26:36 UTC | ✓ |
| 6 | `/proc/uptime` | 809,92 s lúc epoch 1796621989 → tính ngược 1796621179; đọc lại 833,82 s lúc epoch 1796622013 → tính ngược 1796621179; đọc lần 3: 1144,93 s lúc epoch 1796622324 → tính ngược 1796621179 | ✓ (cả ba lần đọc đều ra đúng btime, không lệch giây nào — tốt như #205/#206) |
| 7 | `stat /proc/1` | `2026-12-07 05:26:36.133768680 +0000` | ✓ (+17,13 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1671 ticks = 16,71 s sau boot → 05:26:35,71Z | ✓ khớp nguồn 7 (lệch 0,42 s — xem §9) |
| 9 | `systemd-analyze` | userspace 1,860 s; default.target sau 102 ms | ✓ (nhất quán với PID1 05:26:36Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Mon Dec 7 05:26 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Mon Dec 7 05:26:36 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-07T05:26:36+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG CÓ OUTPUT** (`read kernel buffer failed: Operation not permitted` — hạn chế quyền trong VM); không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu.

**Kết luận §2: boot #207 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 05:39:01Z = 762 s (~12m42s); lúc mở đợt 248 (05:35:51Z) = 572 s (~9m32s); lúc nộp cờ ~06:27Z ≈ 3.686 s (~61m26s).

## §3. Cell-health #207 — KHỎE LÚC ĐO (replay CÓ VẺ XONG boot+11m22s — T56-248 phán POSTBOOT chính thức)

Selfcheck cùng thủ tục T8-240/T01-241..247 (script `selfcheck-postboot-248t01.sh`, chạy 05:42:34Z; file `smoke/selfcheck-postboot-248t01-boot-e6adf81d.txt`, 1.793 B, md5 `0d086dd2` — trong `hidden_files/round248-t01/`):

- **lib 6/6 CÓ** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7) — ngược hẳn #201/#202/#204 lúc đo (0/6 THIẾU).
- **GST hệ thống CÓ ĐẦY ĐỦ:** gst-inspect-1.0 CÓ (1.624 dòng), plugin dir **269 .so**, libgst\* 79, libgstreamer-1.0.so.0 CÓ.
- **gst-plugin-scanner VANG** (dù gst-inspect CÓ — ghi nhận; không ảnh hưởng kết luận khỏe vì gst-inspect + plugin dir đầy đủ; cùng mẫu #205/#206).
- **dpkg.log 1.519 dòng** (md5 `dbbb2b8d`, 05:35:40–05:37:41Z — đóng băng từ 05:37:41Z tới lúc đo 05:42:34Z; cùng số dòng với log replay-hoàn-thành của #205/#206).
- **`/var/log/apt/history.log` CÓ** (39.177 B — cùng kích thước với #205) — End-Date 05:37:41Z, cài `libwebkitgtk-6.0-4` + `xdg-dbus-proxy`.
- **apt cache 175 .deb, lists 39** — mẫu cache-175 thứ 5 (#199, #204, #205, #206, #207).
- **RAM:** total 7.934 MB, avail 2.017.056 kB lúc ~05:41Z → **1.153.028 kB lúc 05:42:34Z**; **Balloon 3.833.844 kB (~05:41Z) → 3.962.080 kB (05:42:34Z)** — cả hai đều dưới CEIL 6.443.824 kB (xem §9 về dao động).
- `journalctl -k`: không entry; dmesg bị chặn quyền (như mọi boot).
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, webkit-2388, firefox-1572, ffmpeg) — kiểm trực tiếp lượt này 05:42Z.
- **Đối chiếu độc lập:** watcher-248 của T56 (log `round248-t56/replay-watch-248.log`, poll 05:43:06–05:45:07Z) ghi dpkg 1519 md5 `dbbb2b8d`, apt=[] (không còn apt chạy), gst_sys 269, cache 175, lists 39 — **KHỚP TỪNG SỐ với selfcheck của T01-248**.

**#207 là CELL KHỎE lúc đo 05:42:34Z.** Replay os-intent CÓ VẺ HOÀN THÀNH 05:37:41Z (boot+11m22s: dpkg đóng băng 1.519 dòng + history.log End-Date 05:37:41Z + watcher poll apt=[] từ 05:43Z) — tức khỏe từ trước khi đợt 248 mở (05:35:51Z) chỉ ~2 phút, khác #205 (khỏe từ boot+9m, trước đợt gần 2h42m). **T56-248 phán POSTBOOT #207 chính thức** (poll0/poll1 — chưa nộp cờ lúc T01-248 nộp); T01-248 chỉ ghi nhận quan sát, không phán POSTBOOT.

**Giả thuyết cache (nợ (g)-245 — có dữ kiện mới):** cache **175 .deb** trên #207 — mẫu cache-sống thứ 5 (sau #199/#204/#205/#206), مقابل 3 mẫu cache-0 (#196/#201/#202). Tương quan đứng vững: **cả năm boot cache-175 đều có replay chạy; cả ba boot cache-0 đều không có replay nào lúc đo.** #207 củng cố giả thuyết "cache được populate cùng lúc với provisioning/replay".

## §4. Chuỗi reboot không lên kế hoạch — lần thứ 26 (reboot #206→#207 lúc 05:26:19Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-247 §3):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #203→#204 lúc 23:28:35Z 06/12 (TRƯỚC khi đợt 246 mở 23:35:51Z) | **lần thứ 23** | (g)-246; T01-246 §3 |
| #204→#205 lúc 23:45:21Z 06/12 (GIỮA đợt 246, 9m30s sau khi mở) | **lần thứ 24** | (g)-246; T01-247 §3 |
| #205→#206 lúc 03:31:10Z 07/12 (GIỮA đợt 247, 55m19s sau khi mở) | **lần thứ 25** | (g)-247; T01-247 §3 |
| **#206→#207 lúc 05:26:19Z 07/12 (TRƯỚC khi đợt 248 mở 9m32s)** | **lần thứ 26** | (g)-247 (dự báo "boot hiện tại #206" lỗi thời lúc mở đợt); T01-248 xác minh lượt này (§1–§2) |

#206 sống 6.909 s (1796621179 − 1796614270; 03:31:10Z → 05:26:19Z = 1h55m09s — phép trừ của chính T01-248 trên btime đã xác minh; khớp brief parent). #205 sống 13.549 s (theo (g)-247). Reboot #206→#207 giết daemon của vòng lặp đang chạy? Đợt 247 đã đóng (parent đóng 11:50 +07 = 04:50Z); **4 daemon pid của T9-247 (sampler 1996, live 1997, b2watch 1998, driver 1999 — theo (m)-247) — ĐÃ CHẾT** (kiểm trực tiếp 05:39Z: cả 4 pid đều không còn; chết cùng reboot #206→#207 05:26:19Z — driver close-247 05:30Z KHÔNG BAO GIỜ CHẠY trên #206 vì driver đã chết 05:26:19Z, trước mốc 05:30Z; ENOSPC close-247 thuộc T9-248 trên #207). **T9-248 KHÔNG cần kill 4 pid 1996–1999** — bàn giao (m)-247 "kill 4 pid trước khi chạy sampler" đã tự thỏa bởi reboot; ghi rõ để T9-248 khỏi kill nhầm pid tái sử dụng. **4 daemon pid của T9-246 (sampler 10421, live 10422, b2watch 10423, driver 10424) — VẪN CHẾT** (kiểm lại trực tiếp 05:39Z; T01-247 đã ghi chết lúc 02:41Z). **Watcher-247 kiếp 2 (pid 2526, T56-247) — ĐÃ CHẾT** (kiểm trực tiếp 05:45Z; chết cùng reboot #206→#207; T56-248 đã spawn watcher-248 mới — log `replay-watch-248.log` đang chạy trên #207).

**KHÔNG có reboot mới trong đợt 248 tính đến lúc nộp cờ:** đợt 248 mở 05:35:51Z trên #207 (đã sống 572 s lúc mở); `last reboot` chỉ còn 1 dòng `#207 still running`; `journalctl --list-boots` chỉ idx 0 = #207; btime lúc mở (parent quan sát 1796621179) = btime lúc nộp cờ (kiểm lại 05:45:24Z).

**Kết luận §4: chuỗi reboot không lên kế hoạch 25 → 26.** Nếu có reboot trong đợt 248 sau lúc nộp cờ này, T10-248/T01-249 ghi nhận.

## §5. Marker — đề xuất 136 → 137 (chỉ +#207; parent quyết ở §14.2-248)

Marker hiện tại: **136** (chốt ở (g)-247: 135 → 136 — parent CHẤP NHẬN đề xuất của T01-247, chỉ +#205).
**Đề xuất của đợt 248 — 136 → 137 (chỉ +#207; ghi nhận, KHÔNG tự phán).** Lập luận:
- #207 đã khảo sát 12/12 nguồn khớp trực tiếp trong lượt này (§2) → +1.
- #206 KHÔNG cộng — chỉ 5/12 điểm có bằng chứng đóng băng (§1); theo đúng tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01" + tiền lệ #202 (parent KHÔNG tính ở (g)-247 dù btime/boot_id đã xác minh + selfcheck T8 trần lúc đo), #206 không đủ điều kiện.
- #189/#190 giữ làm khoảng trống đã biết (chưa bao giờ được tính; #189 chưa survey 12/12, #190 tái dựng mỏng — xem §10).
- **LỆCH SO VỚI BRIEF — parent lưu ý:** brief giao "Marker đề xuất 136 → 137 (chỉ +#206)" với tiền đề "#206 survey 12/12 (boot đã chết — dữ kiện đầy đủ)". Tiền đề này SAI trên đĩa: 7/12 điểm của #206 đã mất theo reboot (journal/wtmp/dpkg/last reboot đều reset về #207; who -b, /proc/uptime, /proc/1/stat, systemd-analyze không còn bản ghi nào — xem §1). T01-248 không thể ký survey 12/12 cho #206 mà không bịa dữ kiện. Boot thực sự survey 12/12 trong lượt này là **#207** (boot của đợt 248, sống 572 s lúc mở đợt) — đúng mẫu #205 ở đợt 247 (survey live trong đợt, tính ngay trong đợt). **Parent quyết ở §14.2-248:** chấp nhận +#207 (đề xuất này), hoặc tính #206 thay thế trên cơ sở parent đã kiểm trực tiếp btime/boot_id + 5 điểm đóng băng, hoặc tính cả hai, hoặc giữ 136.
- **T56-248 CHƯA nộp cờ lúc T01-248 nộp** (kiểm 05:45Z: chưa có `docs/PHASE9_ROUND248_T56_LIMITS.md`; watcher-248 đang chạy, poll 05:43–05:45Z) — **đối chiếu marker với T56-248 chưa thực hiện được**; T56-247 đã đồng thuận với T01 ở đợt 247 (F-247-T56-12: "135 → 136 (chỉ +#205) — ĐỒNG THUẬN với T01-247 §5") và T56-248 dự kiến đồng thuận; parent quyết.

## §6. GAP §175 — ĐÃ APPEND theo §14.2-247 bản parent THẬT

- GAP trước append: **1.873.975 B / `4c052e57`, 3.206 dòng, tới §174** (xác minh trực tiếp trước khi làm việc — xem §8).
- Append lúc **05:45Z** (gate CLEAR 05:44:51Z — xem §7): **+18.508 B / +19 dòng** → GAP nay **1.892.483 B / `d4d7cb17`, 3.225 dòng, tới §175** (xác minh bằng md5 sau append; section append khớp byte với draft — script kiểm tra; delta +18.508 B = draft 18.513 B − 5 B do placeholder `APPEND-TIME` 11 ký tự → `05:45Z` 6 ký tự).
- Nguồn duy nhất: **§14.2-247 bản parent THẬT** (aggregate-247 67.431 B / `3014ee52`, 426 dòng, 17 bullet (a)–(q); parent đóng trong main chat lượt 11:50 +07 07/12) + số đếm ADOPTED của parent (q)-247. KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §175 đều là của parent.
- Draft §175 nằm ở `hidden_files/round248-t01/gap175-draft.md` (18.513 B) — nội dung append khớp byte với draft sau khi thay placeholder giờ append. Script append: `hidden_files/round248-t01/append-gap175.py` (fail-closed: từ chối chạy nếu GAP trước append không khớp 1.873.975 B / `4c052e57` / 3.206 dòng; lần chạy đầu lỗi syntax `bytes can only contain ASCII literal characters` ở kiểm tra `## §175.` — đã sửa dùng `.encode()`, GAP không bị đụng (md5 vẫn `4c052e57` trước lần chạy lại); lần chạy lại 05:45Z thành công). Không có đính chính nào sau append.

## §7. Gate log — 0 vi phạm

Kiểm gate (8 đường marker: `W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round248-t01/W1-ACTIVE`, `hidden_files/round248-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE` + `hidden_files/DECODE-MEASURING` trong repo-1 + kiểm goal hidden_files) trước MỖI lần ghi:
- (1) 05:39:01Z — trước khi bắt đầu làm việc — CLEAR.
- (2) 05:42:17Z — trước khi ghi script selfcheck `selfcheck-postboot-248t01.sh` — CLEAR.
- (3) 05:42:31Z — trước khi chạy script selfcheck (ghi file output) — CLEAR.
- (4) 05:44:10Z — trước khi ghi draft GAP §175 — CLEAR.
- (5) 05:44:43Z — trước khi ghi script `append-gap175.py` — CLEAR.
- (6) 05:44:51Z — trước khi append GAP §175 (lần 1 — lỗi syntax, không ghi) — CLEAR.
- (6b) 05:45:02Z — trước khi chạy lại script append (sau khi sửa syntax) — CLEAR.
- (7) 05:45:24Z — trước khi ghi LIMITS này — CLEAR.
- (8) 05:47:19Z — trước khi ghi `.done` + paths — **BLOCKED: `DECODE-MEASURING` (goal hidden_files) ĐANG LÊN từ 05:46:02Z (P3 S1 smoke)** — KHÔNG GHI .done/paths lúc này; xem §9 (vi phạm tự báo).
- (9) 06:27Z — trước khi sửa LIMITS này (ghi §9/§7/§11) + ghi `.done` + paths — CLEAR.

**T01-248: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.**

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND247_LIMITS.md` | 67.431 B, 426 dòng | `3014ee52…` | ✓ agg-247 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #30 |
| `docs/PHASE9_ROUND246_LIMITS.md` | 115.686 B, 313 dòng | `6da42b56…` | ✓ agg-246 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #29 |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.873.975 B, 3.206 dòng | `4c052e57…` | ✓ tới §174 |
| `PHASE9_GAP_ANALYSIS.md` (sau append §175) | 1.892.483 B, `d4d7cb17…` | ✓ tới §175 (đổi hợp lệ duy nhất trong lượt) |

§14.2-247 bản parent: CÓ trên đĩa (agg-247 67.431 B / `3014ee52` — đã đọc trực tiếp §14.2 đầy đủ 17 bullet (a)–(q) trước khi append §175). Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy). Thư mục `hidden_files/round247-parent-verify/` KHÔNG tồn tại (khớp (o)-247: không có kit mạo danh đợt 247). File làm việc của T01-247 CÒN trên đĩa ở goal hidden_files (`round247-t01/append-gap174.py`, `gap174-draft.md`, `selfcheck-postboot-247t01.sh`, `smoke/selfcheck-postboot-247t01-boot27c587da.txt`) — T01-248 đã xác minh trực tiếp (find toàn workspace); các đường dẫn "hidden_files/…" trong LIMITS-247 hiểu là goal hidden_files, không phải repo-1/hidden_files. Không tồn tại thư mục `round248-parent-verify/` tính đến lúc nộp cờ.

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +17,13 s sau btime (đợt 247: +24,60 s; đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — trong khoảng đã quan sát; userspace 1,860 s (đợt 247: 3,157 s; đợt 246: 1,734 s; đợt 245: 3,256 s; đợt 244: 1,709 s; đợt 243: 1,864 s; đợt 242: 2,820 s; đợt 241: 1,848 s) — nhất quán với PID1 nhanh hơn #205.
- Nguồn 8 (§2): starttime 1671 ticks → 05:26:35,71Z, lệch 0,42 s so với `stat /proc/1` 05:26:36,13Z (đợt 247 lệch 0,26 s; đợt 246 lệch 0,32 s; đợt 245 lệch 0,16 s; đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn.
- Nguồn 6 (§2): ba lần đọc `/proc/uptime` cách nhau ~6 phút đều tính ngược đúng btime 1796621179 (không lệch giây nào — tốt như đợt 247, tốt hơn đợt 245 lệch 0,5 s).
- Balloon dao động nhanh: 3.833.844 kB lúc ~05:41Z → 3.962.080 kB lúc 05:42:34Z (tăng ~128 MB trong ~1,5 phút); MemAvailable tương ứng giảm 2.017.056 kB → 1.153.028 kB. Không rõ nguyên nhân đơn lần đo (có thể do tiến trình đo/harness của luồng khác chiếm bộ nhớ, hoặc host điều chỉnh balloon) — ghi nhận cả hai giá trị kèm mốc giờ, không suy đoán; cả hai đều dưới CEIL 6.443.824 kB. T5-248/T9-248 đối chiếu balloon lúc đo pin #207 nếu thấy dao động tương tự. (Cùng mẫu dao động với #205 ở đợt 247: balloon giảm ~983 MB trong ~1 phút.)
- Đồng hồ tường chạy NHANH **~33 s** (đứng, theo T01-247 §9 — T01-248 không đo lại trong lượt này) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal; `/var/log/journal/` chỉ có 1 file `system.journal` 8,0M của #207) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§4) nhưng KHÔNG đủ cho survey 12/12 của #206 (§1).
- `dmesg` bị chặn quyền trong VM — không dùng được làm nguồn survey; 12 nguồn còn lại đã đủ.
- E-247: không có thông tin mới từ T01 (T9-248 theo dõi #207; daemon T9-247 đã chết cùng reboot #206→#207 — xem §4).
- **VI PHẠM GATE TỰ BÁO — T01-248 ghi trong cửa DECODE (S1):** marker `DECODE-MEASURING` (goal hidden_files) lên 05:46:02Z khi P3-248 bắt đầu chạy smoke S1 (`run-smoke248.sh` đặt marker lúc bắt đầu, gỡ lúc kết thúc); T01-248 KHÔNG kiểm gate trước 2 lần sửa trích dẫn file LIMITS này (~05:47Z — sửa §1: T2-247 §12→§11, T8-247 §4→§5), file có mtime cuối **05:47:14Z nằm trong cửa S1**; lần viết LIMITS đầu (sau gate (7) CLEAR 05:45:24Z, hoàn thành trước 05:46:51Z) có thể sạch nhưng không xác định được chính xác có xong trước 05:46:02Z không. T01-248 tự báo để P3/T4/T56 ghi F và parent quyết ở §14.2-248; `.done` + paths CHƯA ghi lúc vi phạm (chỉ ghi sau khi cửa đóng + gate CLEAR — xem §11). Bài học: kiểm gate trước MỌI lần ghi, kể cả sửa nhỏ.
- **4 daemon pid của T9-247 (sampler 1996, live 1997, b2watch 1998, driver 1999) — ĐÃ CHẾT** (kiểm trực tiếp 05:39Z). T9-248 KHÔNG cần kill thêm — bàn giao (m)-247 đã tự thỏa bởi reboot; ghi rõ để T9-248 khỏi kill nhầm pid tái sử dụng. **ENOSPC close-247 05:30Z KHÔNG CHẠY trên #206** (driver chết 05:26:19Z, trước mốc 05:30Z) — thuộc T9-248 trên #207.
- Cell khỏe #207 KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media) — chỉ thay đổi kỳ vọng O8 (xem §3) và có thể thay đổi kết quả đo yên/kẹt (T4/T8-248 lưu ý khi so sánh với các đợt trên cell trần).
- **Replay trên #207 có vẻ hoàn thành 05:37:41Z, SAU khi đợt 248 mở (05:35:51Z) ~2 phút** — GAP §175 append lúc 05:45Z, sau khi replay xong (theo quan sát dpkg đóng băng + watcher poll apt=[]), không bị ảnh hưởng bởi replay. Nếu có reboot trong đợt 248 và replay mới chạy, T4/T8-248 ghi rõ mốc (tiền lệ #199/#204/#206).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-248 (POSTBOOT boot mới nếu có) và T01-248 (survey #206 — xem §1).
- dpkg.log #207 (1.519 dòng, 05:35:40–05:37:41Z) KHÁC mẫu #206 về mốc giờ (boot+9m21s thay vì boot+~1m) — giải thích được: mốc giờ theo replay, không theo boot; số dòng 1.519 trùng khớp #205/#206 (cùng install set).

## §10. Lưu ý cho T10-248 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 248 KHÔNG tính #189 — chỉ #207 là ứng viên mới).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem T01-247 §4); đề xuất 248 KHÔNG tính #202 — parent quyết ở §14.2-248. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem T01-247 §4); đề xuất 248 KHÔNG tính #203 — parent quyết ở §14.2-248.
- **#206: KHÔNG survey được 12/12** (chỉ 5/12 điểm có bằng chứng đóng băng trực tiếp — xem §1); đề xuất 248 KHÔNG tính #206 — **LỆCH SO VỚI BRIEF** (brief giao +#206 với tiền đề "dữ kiện đầy đủ" — tiền đề sai trên đĩa, xem §5). Parent quyết ở §14.2-248: chấp nhận +#207, hoặc tính #206 thay thế, hoặc cả hai, hoặc giữ 136.
- **(m) #206 FINAL + ENOSPC #206 FINAL → T2-248; Replay #206 + pin #206 → T5-248/T9-248; survey #206 12/12 → T01-248 (ĐÃ XONG — 5/12, xem §1); survey #207 12/12 → T01-248 (ĐÃ XONG — 12/12, xem §2); yên #113 → T4-248; N2a lần 50 → P4-248; CA #79 đã phán ở đợt 247 (KHÔNG TÍNH, cf 7 s); T7-248 chỉ ghi nhận, không phán lại; P1-248 ƯU TIÊN CAO: harness snapshot validity (tracked tại snapshot dao động 1–52; snapshot tracked ≤1 là KHÔNG HỢP LỆ; so sánh MAE ±5 là nhiễu) + sàn ~6,7 MAE sau khớp zoom+shift + lệch pha nhân quả vs có tâm + FPS 0,77× (profile tách chi phí tracking vs transform canvas trước khi nhận mục tiêu ≥1,00×); P2-248: tone/volkey/đồng hồ dưới ngưỡng 0,055 dB + chuẩn (ii) (warmup GIỮ ≥300); (m) #56 attempt 87 / Evidence #110 / Blind #87 / EPERM #163 / Hole #43 → T2-248; tree-md5.txt ff16bbce (cây mới cho 248); (A) GIỮ; F-243-P2-1 ĐÃ ĐÓNG; PFR lệ pha-1-only GIỮ; T9-248 KHÔNG cần kill 4 daemon pid 1996–1999 (đã chết — xem §4); ENOSPC close-247 05:30Z thuộc T9-248 (chưa chạy trên #206 — xem §4); oversize 6,4 MB VẪN CHƯA QUYẾT; DR VẪN TẮT; mẫu 169.860 kB đợt 210 chưa quyết record-or-not.**
- **GAP §175 ĐÃ APPEND** (xem §6) — T10-248 dùng GAP sau append (1.892.483 B / `d4d7cb17`, 3.225 dòng, tới §175).
- **Cell #207 KHỎE lúc đo (replay có vẻ xong 05:37:41Z, sau khi đợt 248 mở ~2 phút):** T8-248 chạy O8/harness trên #207 KHÔNG cần theo dõi replay dài (đã xong theo quan sát; T56-248 phán POSTBOOT #207 chính thức). Tương quan cell↔O8 nay là khỏe PASS 3/3 vs trần FAIL 4/4 — nếu O8 WebKit PASS trên #207 thì đó là điểm dữ liệu khỏe thứ 4. POSTBOOT #206 = PASS đã FINAL ở (g)-247 — T56-248 không phán lại.
- **Provenance (cảnh báo lại cho T10-248):** thư mục `hidden_files/round245-parent-verify/` (rr245-count.py + rr245-xcheck.sh) KHÔNG phải của parent — parent KHÔNG có lượt nào trong run 661f01ed; lời tuyên bố "Parent kiểm đếm độc lập... KHỚP T10 toàn bộ" trong handoff lượt cron 00:35 là SAI. Mọi số đếm đợt 247 dùng trong §175 đều lấy từ §14.2-247 bản parent THẬT (agg `3014ee52`), không từ kit đó. Không có kit mạo danh mới trong đợt 248 tính đến lúc nộp cờ (không tồn tại thư mục `round248-parent-verify/`).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #206: **5/12 điểm có bằng chứng đóng băng trực tiếp, 7/12 không khôi phục được — KHÔNG ĐẠT survey 12/12** (btime 1796614270 = 03:31:10Z, boot_id `1f81f691-…`; chết 05:26:19Z, sống 6.909 s; cell-health đóng băng đầy đủ: T5 watcher trần lúc boot+~2m, T8 selfcheck provisioned 04:12:00Z, T56 poll 3× byte-identical, POSTBOOT PASS đã FINAL, O8 FULL PASS, harness 6/6). Reboot #206→#207 lần 26, 9m32s trước khi đợt 248 mở.
- Boot #207: **12/12 nguồn khớp** (btime 1796621179 = 05:26:19Z, boot_id `e6adf81d-…`); sống 572 s lúc mở đợt, ~3.686 s lúc nộp cờ; KHÔNG reboot mới trong đợt 248; cell **KHỎE LÚC ĐO** (lib 6/6 CÓ, GST đầy đủ 1.624 dòng / 269 .so, dpkg.log 1.519 dòng, history.log CÓ, lists 39; Balloon 3.962.080 kB; replay có vẻ xong 05:37:41Z; **cache 175 .deb — mẫu cache-sống thứ 5 sau #199/#204/#205/#206**, مقابل 3 mẫu cache-0 #196/#201/#202; watcher-248 của T56 KHỚP TỪNG SỐ).
- Marker đề xuất: **136 → 137 (chỉ +#207)** — #206 không đủ điều kiện (5/12); **LỆCH SO VỚI BRIEF** (+#206 — tiền đề "dữ kiện đầy đủ" sai trên đĩa, xem §5); T56-248 chưa nộp cờ lúc T01-248 nộp nên đối chiếu chưa thực hiện được; parent quyết ở §14.2-248.
- GAP: **§175 ĐÃ APPEND** (theo §14.2-247 bản parent THẬT); GAP nay **1.892.483 B / `d4d7cb17`**, 3.225 dòng, tới §175.
- Gate: (1) 05:39:01Z CLEAR; (2) 05:42:17Z CLEAR; (3) 05:42:31Z CLEAR; (4) 05:44:10Z CLEAR; (5) 05:44:43Z CLEAR; (6) 05:44:51Z CLEAR; (6b) 05:45:02Z CLEAR; (7) 05:45:24Z CLEAR; (8) 05:47:19Z BLOCKED (DECODE lên 05:46:02Z); (9) 06:27Z CLEAR (trước khi sửa LIMITS + ghi `.done` + paths). **T01-248: 2 lần ghi trong cửa DECODE (S1) — VI PHẠM TỰ BÁO (xem §7/§9); 0 lần ghi trong cửa W1.**
