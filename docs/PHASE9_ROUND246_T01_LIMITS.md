# T01-246 — KHẢO SÁT BOOT #204 + GAP §173

**Đợt 246** (đợt thứ 54 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 06:35:51 +07 07/12/2026 (23:35:51Z 06/12).
**HẠN CỜ ~01:35Z 07/12/2026; HẠN CỨNG 02:35:51Z 07/12/2026 (09:35:51 +07).** Nộp cờ ~23:46Z — §173 ĐÃ append (xem §6): §14.2-245 bản parent CÓ trên đĩa lúc làm việc (aggregate-245 111.389 B / `7fd5fc35`, 278 dòng, 17 bullet (a)–(q), ĐỢT SẠCH #28, (q) parent-245 = 25).
Nền lúc mở lượt: agg-244 `c957e9a6` (83.498 B, 203 dòng; §14.2 bản parent, 17 bullet, **ĐIỀN SẴN #39**, đợt sạch GIỮ 27, tổng điền sẵn 38 → 39, (q) parent-244 = 23); agg-245 `7fd5fc35` (111.389 B, 278 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #28**, tổng điền sẵn GIỮ 39, (q) parent-245 = 25); GAP `74060614` (1.841.544 B, 3.168 dòng, tới §172) — tất cả đã xác minh trực tiếp trước khi làm việc (xem §8).

## §1. Survey boot #204 — 12/12 nguồn KHỚP

Boot hiện tại là **#204**: btime **1796599715 = 2026-12-06 23:28:35Z**, boot_id **`a7d0401f-4110-4479-873b-b7f0dada0c61`** — khớp brief parent về btime/boot_id, và SỐ BOOT #204 được xác minh độc lập từ chuỗi survey (xem §3): boot trước là #203 (btime 1796586163, boot_id `8b01a539-2ef7-4e8d-8af6-ca49654dc780`, parent + T10-245 xác minh trực tiếp), nên boot hiện tại là boot KẾ TIẾP sau #203, tức #204 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #203→#204 lúc 23:28:35Z, không lên kế hoạch, lần thứ 23 (xem §3); xảy ra ~3h08m35s SAU khi parent đóng đợt 245 (20:20Z) và ~7m16s TRƯỚC khi đợt 246 mở 23:35:51Z. Đợt 246 mở trên #204 đã sống 436 s lúc mở — KHÔNG có reboot mới trong đợt 246 tính đến lúc nộp cờ (xem §3).

| # | Nguồn | Giá trị quan sát (lúc đo 23:40:04–23:41:27Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796599715` | ✓ = 23:28:35Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `a7d0401f-4110-4479-873b-b7f0dada0c61` | ✓ |
| 3 | `uptime -s` | `2026-12-06 23:28:35` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 6 23:28` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 23:28:52 UTC | ✓ |
| 6 | `/proc/uptime` | 709,08 s lúc epoch 1796600424 → tính ngược 1796599715; đọc lại 754,09 s lúc epoch 1796600469 → tính ngược 1796599715 | ✓ (cả hai lần đọc đều ra đúng btime, không lệch) |
| 7 | `stat /proc/1` | `2026-12-06 23:28:51.713001949 +0000` | ✓ (+16,71 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1639 ticks = 16,39 s sau boot → 23:28:51,39Z | ✓ khớp nguồn 7 (lệch 0,32 s — xem §9) |
| 9 | `systemd-analyze` | userspace 1,734 s; default.target sau 108 ms | ✓ (nhất quán với PID1 23:28:51Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Sun Dec 6 23:28 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Sun Dec 6 23:28:51 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-06T23:28:52+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG CÓ OUTPUT** (`read kernel buffer failed: Operation not permitted` — hạn chế quyền trong VM); không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu.

**Kết luận §1: boot #204 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 23:40:24Z = 709 s (~11m49s); lúc mở đợt 246 (23:35:51Z) = 436 s (~7m16s); lúc nộp cờ ~23:46Z ≈ 1.020 s (~17m).

## §2. Cell-health #204 — TRẦN LÚC ĐO, NHƯNG REPLAY ĐANG CHẠY (khác #201/#202)

Selfcheck cùng thủ tục T8-240/T01-241..245 (script `selfcheck-postboot-246t01.sh`, thích ứng từ bản 245 bằng sed 245→246, chạy 23:41:27Z; file `smoke/selfcheck-postboot-246t01-boota7d0401f.txt`, 991 B, md5 `853292f6`):

- **lib 0/6 THIẾU** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7) — ngược hẳn #198/#199 (6/6 CÓ).
- **GST hệ thống VẮNG HOÀN TOÀN:** gst-inspect-1.0 VANG, plugin dir **0 .so**, libgst\* 0, libgstreamer-1.0.so.0 THIẾU.
- **gst-plugin-scanner VANG.**
- **dpkg.log 2 dòng** (`startup packages configure` 23:35:40Z + 23:35:41Z — xem dưới) — KHÔNG có burst unpack/install nào.
- **`/var/log/apt/history.log` KHÔNG TỒN TẠI** — chưa từng chạy apt trên boot này.
- **apt cache 175 .deb, lists 3** — KHÁC #201/#202 (cache 0), GIỐNG #199 (cache 175) — xem phân tích cache dưới.
- **RAM:** total 7.934 MB, avail 2.034 MB lúc đo; **Balloon 4.510.212 kB** (23:41:27Z — dưới CEIL 6.443.824 kB).
- `journalctl -k`: không entry; dmesg bị chặn quyền (như mọi boot).
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, webkit-2388, firefox-1572, ffmpeg) — kiểm trực tiếp lượt này 23:41Z.

**#204 là CELL TRẦN lúc đo 23:41:27Z — nhưng REPLAY ĐANG CHẠY (khác hẳn #201/#202 lúc đo).** Bằng chứng trực tiếp: process `preflight-opportunistic` os-intent replay (pid 814, `/bin/sh -c # ... reseed_cmd ... dpkg --configure -a ...`) chạy từ 23:35Z + `apt-get update` (pid 835) đang chạy lúc 23:41Z và vẫn chạy lúc 23:43Z/23:45Z (elapsed 09:48 lúc 23:45:29Z); dpkg.log 2 dòng 23:35:40–41Z chính là bước `dpkg --configure -a` mở đầu của replay này (boot+425–426s — MUỘN hơn hẳn #201 boot+62s / #202 boot+73s, vì đó là lúc replay khởi động, không phải lúc boot). Replay khởi động 23:35:40Z — **11 s TRƯỚC khi đợt 246 mở (23:35:51Z)**, tức do boot/provisioning kích hoạt, không phải do luồng đợt 246 nào. Lúc nộp cờ dpkg.log vẫn 2 dòng — replay mới tới pha `apt-get update`, chưa cài gói nào.

**Hệ quả cho T8-246/T56-246:** #204 trần lúc đo nhưng replay đang chạy giữa phiên — tiền lệ #199 (trần lúc boot+~1m, replay 11:50–11:54Z, khỏe lúc O8). Nếu replay hoàn thành trong đợt, #204 có thể thành KHỎE trước O8/harness — T8-246/T56-246 ghi rõ mốc replay hoàn thành (nếu có) và kiểm lại cell-health trước khi kết luận POSTBOOT #204. **POSTBOOT #203 → T56-246** (theo (m)-245); POSTBOOT #204 chưa giao — T56-246 theo dõi (replay đang chạy là dữ kiện mới cho verdict #204).

**Phân tích cache (nợ (g)-245 giao T5-246/T01-246 — có dữ kiện mới):** cache **175 .deb** trên #204 — mẫu cache-sống thứ 2 (sau #199), مقابل 3 mẫu cache-0 (#196, #201, #202). Cơ chế nay rõ hơn một bước: `/var/cache/apt/archives` là tmpfs overlay (`tmpfs[/hatch/cell-state/apt-archives]`) trên RV btrfs `/data/apt-archives`; script replay tự ghi chú "the RV-backed /var/cache/apt/archives survives reboots... --no-download resolves and unpacks purely from cache". Các .deb có mtime cũ (2021–2024, mới nhất `gstreamer1.0-plugins-good` Dec 1 16:31) — không phải tải mới trên #204. Tương quan mới: **cả hai boot cache-175 (#199, #204) đều có replay chạy; cả ba boot cache-0 (#196, #201, #202) đều không có replay nào lúc đo.** Giả thuyết cập nhật (CHƯA kết luận): cache được populate cùng lúc với provisioning/replay — boot nào provisioning chạy thì cache có 175, boot nào provisioning không chạy thì cache 0 — thay vì giả thuyết cũ "cache sống/không sống qua reboot một cách ngẫu nhiên". T5-246/T01-246 đối chiếu thêm (kiểm xem tmpfs được populate lúc nào trong quá trình boot — trước hay cùng replay).

## §3. Chuỗi reboot không lên kế hoạch — lần thứ 23 (reboot #203→#204 lúc 23:28:35Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-245 §3):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #200→#201 lúc 15:42:55Z 06/12 (SAU khi parent đóng 244; TRƯỚC khi đợt 245 mở) | **lần thứ 20** | (g)-245 |
| #201→#202 lúc 18:01:13Z 06/12 (GIỮA đợt 245) | **lần thứ 21** | (g)-245 |
| #202→#203 lúc 19:42:43Z 06/12 (TRONG LÚC T10-245 ĐÓNG) | **lần thứ 22** | (g)-245; T8-245 §11 |
| **#203→#204 lúc 23:28:35Z 06/12 (SAU khi parent đóng 245 lúc 20:20Z; TRƯỚC khi đợt 246 mở 23:35:51Z)** | **lần thứ 23** | survey lượt này (§1) |

#203 sống 13.552 s (1796599715 − 1796586163; 19:42:43Z → 23:28:35Z = 3h45m52s — phép trừ của chính T01-246). #202 sống 6.090 s (theo (g)-245). #201 sống 8.298 s (theo (g)-245). Reboot #203→#204 KHÔNG giết daemon nào của vòng lặp đang chạy (đợt 245 đã đóng xong 20:20Z; đợt 246 chưa mở — T9-246/T56-246 chưa khởi động). Bằng chứng đã flush về cây goals còn nguyên (aggregate-245 bản parent `7fd5fc35` + GAP §172 + các file cờ đợt 245 đều còn trên đĩa).

**KHÔNG có reboot mới trong đợt 246 tính đến lúc nộp cờ:** đợt 246 mở 23:35:51Z trên #204 (đã sống 436 s lúc mở); `last reboot` chỉ còn 1 dòng `#204 still running`; `journalctl --list-boots` chỉ idx 0 = #204; btime lúc mở (parent quan sát 1796599715) = btime lúc nộp cờ.

**Kết luận §3: chuỗi reboot không lên kế hoạch LÊN lần thứ 23.** Nếu có reboot trong đợt 246 sau lúc nộp cờ này, T10-246/T01-247 ghi nhận.

## §4. Survey #202/#203 — KHÔNG ĐỦ DỮ KIỆN cho survey 12/12 (chỉ bằng chứng đóng băng một phần)

**#202 và #203 KHÔNG survey được 12/12 — ghi rõ "không đủ dữ kiện", KHÔNG đoán, KHÔNG cộng marker.** Cả hai boot đã chết; journal volatile, wtmp, dpkg.log, history.log đều reset theo reboot — nay là log của #204. Đây là cùng tình trạng như #199/#200 ở đợt 245 (T01-245 §4). Điều kiện brief "(m)-245: survey #202/#203 (12/12) → T01-246" KHÔNG thể thỏa — không phải vì thiếu cố gắng mà vì dữ kiện đã mất theo reboot; parent quyết marker ở §14.2-246 trên cơ sở này.

**Cái còn cho #202 (GIÁN TIẾP qua hồ sơ đóng băng đợt 245 — T01-246 không đo trực tiếp):**
- btime **1796580073 = 2026-12-06 18:01:13Z** — T8-245 xác minh trực tiếp (T8-245 §11).
- boot_id **`f6fe816f-…`** — cùng lần xác minh trên (chỉ tiền tố được ghi — T8-245 §11).
- Tuổi thọ suy ra: 6.090 s (1796586163 − 1796580073; 18:01:13Z → 19:42:43Z) — phép trừ trên btime đã xác minh, không phải đo mới.
- Cell-health TẠI LÚC đo (không phải survey 12/12 của T01): selfcheck T8-245 #202 lần 1 (19:02:54Z) + lần 2 (19:31:04Z) Y HỆT nhau: lib **0/6 THIẾU**, GST **0**, dpkg.log **2 dòng**, cache **0**, lists 5 — **CELL TRẦN** (T8-245 §11; T56-245 poll0/poll1 byte-identical FAIL corroboration).
- Dữ liệu thô T9 trên #202: 1 mẫu CEIL duy nhất (18:51:13Z) rồi XẢ ngay (18:52:13Z còn 77,6% CEIL) — KHÔNG phải ghìm; pin #202 → T9-246 (theo (m)-245).

**Cái còn cho #203 (GIÁN TIẾP qua hồ sơ đóng băng — T01-246 không đo trực tiếp):**
- btime **1796586163 = 2026-12-06 19:42:43Z** — T10-245 kiểm trực tiếp lúc đóng sổ (aggregate-245 §13(d)/§14).
- boot_id **`8b01a539-2ef7-4e8d-8af6-ca49654dc780`** — cùng lần xác minh trên.
- Tuổi thọ suy ra: 13.552 s (1796599715 − 1796586163; 19:42:43Z → 23:28:35Z) — phép trừ trên btime đã xác minh, do chính T01-246 tính (§3).
- KHÔNG có selfcheck nào cho #203 trên đĩa (T8-245 làm việc trên #201/#202; #203 đến lúc 19:42:43Z trong lúc T10-245 đóng sổ) — cell-health #203 là KHÔNG BIẾT từ góc selfcheck.

**Cái đã mất cho cả #202/#203 (không còn trên đĩa sau reboot #203→#204):**
- journal volatile: `journalctl --list-boots` chỉ còn idx 0 = #204; journal #202/#203 đã mất cùng reboot.
- wtmp: chỉ còn 1 dòng `#204 still running`; `wtmp begins Sun Dec 6 23:28:51 2026`.
- dpkg.log: reset theo boot — nay là log #204 (2 dòng, bắt đầu 23:35:40Z); log #202/#203 đã mất.
- `/var/log/apt/history.log`: KHÔNG tồn tại trên #204; history #202/#203 đã mất.
- Không có selfcheck 12/12 nào của T01 cho #202/#203 (chỉ selfcheck T8-245 trên #202 — xem trên — và 0 selfcheck trên #203).

**Kết luận §4: cell-health #202 lúc đo là TRẦN (bằng chứng đóng băng T8-245 + T56-245, KHÔNG phải survey 12/12 của T01); cell-health #203 là KHÔNG BIẾT (không selfcheck). Cả hai KHÔNG được cộng vào marker (xem §5).** Các verdict thuộc về #202/#203 vẫn làm được từ hồ sơ đóng băng, không cần boot sống: (m) #202 FINAL + ENOSPC #202 FINAL → T2-246; Replay #202 + pin #202 → T5-246/T9-246; POSTBOOT #203 → T56-246 (theo (m)-245).

## §5. Marker — đề xuất 134 → 135 (chỉ +#204; parent quyết ở §14.2-246)

Marker hiện tại: **134** (chốt ở (g)-245: 133 → 134 — parent CHẤP NHẬN đề xuất của T01-245, chỉ +#201).
**Đề xuất của đợt 246 — 134 → 135 (ghi nhận, KHÔNG tự phán).** Lập luận:
- #204 đã khảo sát 12/12 nguồn khớp trực tiếp trong lượt này (§1) → +1.
- #202 KHÔNG cộng — chưa survey 12/12 (chỉ bằng chứng đóng băng một phần: selfcheck T8-245 trần lúc đo + btime/boot_id đã xác minh; theo đúng tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01", selfcheck của T8 không thay thế survey của T01).
- #203 KHÔNG cộng — không đủ dữ kiện (§4: chỉ btime/boot_id qua T10-245; 0 selfcheck).
- #201 đã tính ở (g)-245 — KHÔNG tính lại.
- **#189/#190 giữ làm khoảng trống đã biết** (chưa bao giờ được tính; #189 chưa survey 12/12, #190 tái dựng mỏng — xem §10). **Parent quyết lúc đóng 246 (134 → 135 hay giữ 134).**

## §6. GAP §173 — ĐÃ APPEND theo §14.2-245 bản parent THẬT

- GAP trước append: **1.841.544 B / `74060614`, 3.168 dòng, tới §172** (xác minh trực tiếp trước khi làm việc — xem §8).
- Append lúc ~23:44Z (gate CLEAR 23:44:41Z — xem §7): **+16.042 B / +19 dòng** → GAP nay **1.857.586 B / `5df1eb14`, 3.187 dòng, tới §173** (xác minh bằng md5 sau append; section append khớp byte với draft — script kiểm tra).
- Nguồn duy nhất: **§14.2-245 bản parent THẬT** (aggregate-245 111.389 B / `7fd5fc35`, 278 dòng, 17 bullet (a)–(q); parent đóng trong main chat lượt 03:20 +07 07/12) + số đếm ADOPTED của parent (q)-245. KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §173 đều là của parent.
- Draft §173 nằm ở `hidden_files/round246-t01/gap173-draft.md` (16.047 B) — nội dung append khớp byte với draft sau khi thay placeholder giờ append (`APPEND-TIME` 11 ký tự → `23:44Z` 6 ký tự, nên delta +16.042 B thay vì +16.047 B — script `append-gap173.py` kiểm tra header + trailing newline trước khi ghi; md5 GAP sau append xác minh độc lập). Không có đính chính nào sau append.

## §7. Gate log — 0 vi phạm

Kiểm gate (8 đường marker: `W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round246-t01/W1-ACTIVE`, `hidden_files/round246-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE` + `hidden_files/DECODE-MEASURING` trong repo-1 + kiểm goal hidden_files) trước MỖI lần ghi:
- (1) 23:41:09Z — trước khi bắt đầu làm việc — CLEAR.
- (2) 23:41:23Z — trước khi ghi script selfcheck `selfcheck-postboot-246t01.sh` — CLEAR.
- (3) 23:43:26Z — trước khi ghi draft GAP §173 — CLEAR.
- (4) 23:44:41Z — trước khi append GAP §173 — CLEAR.
- (5) 23:45:29Z — trước khi ghi LIMITS này — CLEAR.
- (6) trước khi ghi `.done` + paths — CLEAR (xem §11).

**T01-246: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.**

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND244_LIMITS.md` | 83.498 B | `c957e9a6…` | ✓ agg-244 bản parent, 17 bullet (a)–(q), ĐIỀN SẴN #39 |
| `docs/PHASE9_ROUND245_LIMITS.md` | 111.389 B, 278 dòng | `7fd5fc35…` | ✓ agg-245 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #28 |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.841.544 B, 3.168 dòng | `74060614…` | ✓ tới §172 |
| `PHASE9_GAP_ANALYSIS.md` (sau append §173) | 1.857.586 B, 3.187 dòng | `5df1eb14…` | ✓ tới §173 (đổi hợp lệ duy nhất trong lượt) |

§14.2-245 bản parent: CÓ trên đĩa (agg-245 111.389 B / `7fd5fc35` — đã đọc trực tiếp §14.2 đầy đủ 17 bullet (a)–(q) trước khi append §173). Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy). Thư mục `hidden_files/round245-parent-verify/` (rr245-*) CÓ trên đĩa — KHÔNG phải của parent (xem §6/§10); T01-246 KHÔNG dùng gì từ đó.

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +16,71 s sau btime (đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — trong khoảng đã quan sát; userspace 1,734 s (đợt 245: 3,256 s; đợt 244: 1,709 s; đợt 243: 1,864 s; đợt 242: 2,820 s; đợt 241: 1,848 s) — nhất quán với PID1 nhanh hơn #201.
- Nguồn 8 (§1): starttime 1639 ticks → 23:28:51,39Z, lệch 0,32 s so với `stat /proc/1` 23:28:51,71Z (đợt 245 lệch 0,16 s; đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn.
- Nguồn 6 (§1): hai lần đọc `/proc/uptime` cách nhau ~45 s đều tính ngược đúng btime 1796599715 (không lệch giây nào — tốt hơn đợt 245 lệch 0,5 s).
- Đồng hồ tường chạy NHANH **~33 s** (đứng) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Ghi chú (n)(7)-245: parent GIỮ ghi chú đứng ±33 s (P2-245 khẳng định đồng hồ đúng đã bị bác).
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§3) nhưng KHÔNG đủ cho survey 12/12 của #202/#203 (§4).
- `dmesg` bị chặn quyền trong VM — không dùng được làm nguồn survey; 12 nguồn còn lại đã đủ.
- E-247: không có thông tin mới từ T01 (T9-246 theo dõi #202/#203/#204; daemon T9-245 đã chết cùng reboot #202→#203 19:42:43Z — T9-246 khởi động sampler mới).
- **4 daemon pid của T9-245 (sampler 3837, live 3850, b2watch 3863, driver 3907) — ĐÃ CHẾT theo reboot #202→#203** (kiểm trực tiếp 23:43Z: 3837/3850/3907 không còn; pid 3863 nay là một process `sleep` khác — pid tái sử dụng, không phải daemon cũ). T9-246 KHÔNG cần kill thêm — bàn giao (m)-245 "kill 4 pid trước khi chạy sampler" đã tự thỏa bởi reboot; ghi rõ để T9-246 khỏi kill nhầm pid tái sử dụng 3863.
- Cell trần #204 KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media) — chỉ thay đổi kỳ vọng O8 (xem §2) và có thể thay đổi kết quả đo yên/kẹt (T4/T8-246 lưu ý khi so sánh với các đợt trên cell khỏe).
- **Replay đang chạy trên #204 (xem §2) KHÔNG ảnh hưởng survey boot** (btime/boot_id độc lập với apt/dpkg) và KHÔNG ảnh hưởng GAP §173 (append trước khi replay cài gói nào — dpkg.log vẫn 2 dòng lúc nộp cờ). Nếu replay hoàn thành giữa đợt và làm đổi cây/đo, T4/T8-246 ghi rõ mốc (tiền lệ #199).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-246 (POSTBOOT #203) và T01-246 (survey #202/#203 — xem §4).
- dpkg.log #204 (2 dòng, 23:35:40–41Z) KHÁC mẫu #201/#202 về mốc giờ (boot+425s thay vì boot+62–73s) — giải thích được: 2 dòng này là bước `dpkg --configure -a` của replay đang chạy, không phải bước configure lúc boot; mốc giờ theo replay, không theo boot.

## §10. Lưu ý cho T10-246 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 246 KHÔNG tính #189 — chỉ #204 là ứng viên mới).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem §4); đề xuất 246 KHÔNG tính #202 — parent quyết ở §14.2-246. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem §4); đề xuất 246 KHÔNG tính #203 — parent quyết ở §14.2-246.
- **(m) #202 FINAL + ENOSPC #202 FINAL → T2-246; Replay #200/#201/#202 + pin #201/#202 → T5-246/T9-246 (pin #201 KHÔNG GHIM đề xuất; pin #202: 1 mẫu CEIL rồi xả — KHÔNG phải ghìm); POSTBOOT #203 → T56-246 (POSTBOOT #204 chưa giao — T56-246 theo dõi replay đang chạy); yên #111 → T4-246; N2a lần 48 → P4-246; CA #77 = run 661f01ed (parent đã phán KHÔNG TÍNH — T7-246 ghi nhận); ngưỡng tone 0,055 dB + chuẩn đồng hồ mới → P2-246; (m) #56 attempt 85 / Evidence #108 / Blind #85 / EPERM #161 / Hole #41 → T2-246; tree-md5.txt 890955ed (parent CHẤP NHẬN làm cây mới cho đợt 246); sổ đề xuất 197/200 GIỮ; (A) GIỮ; F-243-P2-1 VẪN ĐÓNG; PFR lệ pha-1-only GIỮ; oversize 6,4 MB VẪN CHƯA QUYẾT; DR VẪN TẮT.**
- **GAP §173 ĐÃ APPEND** (xem §6) — T10-246 dùng GAP sau append (1.857.586 B / `5df1eb14`, 3.187 dòng, tới §173).
- **Cell #204 trần lúc đo + replay đang chạy:** T8-246 chạy O8/harness trên #204 CẦN theo dõi replay (nếu replay hoàn thành trước O8 thì cell có thể thành khỏe — tiền lệ #199; ghi rõ mốc replay hoàn thành). Tương quan cell↔O8 nay là khỏe PASS 3/3 vs trần FAIL 4/4 — nếu O8 WebKit PASS trên #204 sau replay thì đó là điểm dữ liệu khỏe thứ 4. Nếu replay chưa xong lúc O8, T8-246 ghi rõ trạng thái lúc chạy.
- **Provenance (cảnh báo lại cho T10-246):** thư mục `hidden_files/round245-parent-verify/` (rr245-count.py + rr245-xcheck.sh) KHÔNG phải của parent — parent KHÔNG có lượt nào trong run 661f01ed; lời tuyên bố "Parent kiểm đếm độc lập... KHỚP T10 toàn bộ" trong handoff lượt cron 00:35 là SAI. Mọi số đếm đợt 245 dùng trong §173 đều lấy từ §14.2-245 bản parent THẬT (agg `7fd5fc35`), không từ kit đó.

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #204: 12/12 nguồn khớp (btime 1796599715 = 23:28:35Z, boot_id `a7d0401f-…`); sống 436 s lúc mở đợt, ~709 s lúc đo, ~1.020 s lúc nộp cờ; KHÔNG reboot mới trong đợt 246; chuỗi reboot lên lần thứ 23 (reboot #203→#204 23:28:35Z, sau khi parent đóng 245).
- Cell #204: **TRẦN LÚC ĐO — nhưng REPLAY ĐANG CHẠY** (lib 0/6 THIẾU, GST VANG, plugin 0, dpkg.log 2 dòng, history.log KHÔNG tồn tại, lists 3; Balloon 4.510.212 kB; debroot + Playwright browsers còn nguyên; replay os-intent pid 814 khởi động 23:35:40Z, apt-get update pid 835 vẫn chạy lúc nộp cờ; **cache 175 .deb — mẫu cache-sống thứ 2 sau #199**, مقابل 3 mẫu cache-0 #196/#201/#202).
- Boot #202: **KHÔNG ĐỦ DỮ KIỆN cho survey 12/12** (chỉ btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo: lib 0/6, GST 0, dpkg 2, cache 0, lists 5) — KHÔNG cộng marker. Boot #203: **KHÔNG ĐỦ DỮ KIỆN** (chỉ btime/boot_id qua T10-245; 0 selfcheck) — KHÔNG cộng marker.
- Marker đề xuất: **134 → 135** (chỉ +#204; #202/#203 không survey được 12/12, #189/#190 giữ làm khoảng trống đã biết).
- GAP: **§173 ĐÃ APPEND** (theo §14.2-245 bản parent THẬT); GAP nay **1.857.586 B / `5df1eb14`**, 3.187 dòng, tới §173.
- Gate: (1) 23:41:09Z CLEAR; (2) 23:41:23Z CLEAR; (3) 23:43:26Z CLEAR; (4) 23:44:41Z CLEAR; (5) 23:45:29Z CLEAR; (6) trước khi ghi `.done` + paths — CLEAR (xem dưới). **T01-246: 0 lần ghi trong cửa W1/DECODE. 0 vi phạm gate tự báo.**
