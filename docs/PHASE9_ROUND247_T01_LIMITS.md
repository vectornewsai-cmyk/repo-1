# T01-247 — KHẢO SÁT BOOT #205 + GAP §174

**Đợt 247** (đợt thứ 55 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 09:35:51 +07 07/12/2026 (02:35:51Z).
**HẠN CỜ ~04:35Z 07/12/2026; HẠN CỨNG 05:35:51Z 07/12/2026 (12:35:51 +07).** Nộp cờ ~02:44Z — §174 ĐÃ append (xem §6): §14.2-246 bản parent CÓ trên đĩa lúc làm việc (aggregate-246 115.686 B / `6da42b56`, 313 dòng, 17 bullet (a)–(q), ĐỢT SẠCH #29, (q) parent-246 = 27).
Nền lúc mở lượt: agg-245 `7fd5fc35` (111.389 B, 278 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #28**, (q) parent-245 = 25); agg-246 `6da42b56` (115.686 B, 313 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #29**, tổng điền sẵn GIỮ 39, (q) parent-246 = 27); GAP `5df1eb14` (1.857.586 B, 3.187 dòng, tới §173) — tất cả đã xác minh trực tiếp trước khi làm việc (xem §8).

## §1. Survey boot #205 — 12/12 nguồn KHỚP

Boot hiện tại là **#205**: btime **1796600721 = 2026-12-06 23:45:21Z**, boot_id **`27c587da-14c8-4d8a-8c44-e6455b2fd292`** — khớp brief parent về btime/boot_id, và SỐ BOOT #205 được xác minh độc lập từ chuỗi survey (xem §3): boot trước là #204 (btime 1796599715, boot_id `a7d0401f-4110-4479-873b-b7f0dada0c61`, T01-246 xác minh trực tiếp 12/12), nên boot hiện tại là boot KẾ TIẾP sau #204, tức #205 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #204→#205 lúc 23:45:21Z, không lên kế hoạch, lần thứ 24 (xem §3); xảy ra 9m30s SAU khi đợt 246 mở (23:35:51Z) và ~2h50m TRƯỚC khi đợt 247 mở 02:35:51Z. Đợt 247 mở trên #205 đã sống 10.230 s lúc mở — KHÔNG có reboot mới trong đợt 247 tính đến lúc nộp cờ (xem §3).

| # | Nguồn | Giá trị quan sát (lúc đo 02:40:15–02:41:42Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796600721` | ✓ = 23:45:21Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `27c587da-14c8-4d8a-8c44-e6455b2fd292` | ✓ |
| 3 | `uptime -s` | `2026-12-06 23:45:21` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 6 23:45` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 23:45:46 UTC | ✓ |
| 6 | `/proc/uptime` | 10.525,02 s lúc epoch 1796611246 → tính ngược 1796600721; đọc lại 10.536,48 s lúc epoch 1796611257 → tính ngược 1796600721 | ✓ (cả hai lần đọc đều ra đúng btime, không lệch giây nào — tốt hơn đợt 246 cũng 0 lệch; đợt 245 lệch 0,5 s) |
| 7 | `stat /proc/1` | `2026-12-06 23:45:45.599186880 +0000` | ✓ (+24,60 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 2434 ticks = 24,34 s sau boot → 23:45:45,34Z | ✓ khớp nguồn 7 (lệch 0,26 s — xem §9) |
| 9 | `systemd-analyze` | userspace 3,157 s; default.target sau 203 ms | ✓ (nhất quán với PID1 23:45:45Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Sun Dec 6 23:45 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Sun Dec 6 23:45:45 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-06T23:45:46+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG CÓ OUTPUT** (`read kernel buffer failed: Operation not permitted` — hạn chế quyền trong VM); không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu.

**Kết luận §1: boot #205 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 02:40:15Z = 10.494 s (~2h54m54s); lúc mở đợt 247 (02:35:51Z) = 10.230 s (~2h50m30s); lúc nộp cờ ~02:44Z ≈ 10.690 s (~2h58m10s).

## §2. Cell-health #205 — KHỎE LÚC ĐO (replay ĐÃ HOÀN THÀNH trước khi đợt 247 mở — khác #204)

Selfcheck cùng thủ tục T8-240/T01-241..246 (script `selfcheck-postboot-247t01.sh`, thích ứng từ bản 246 bằng sed 246→247, chạy 02:41:42Z; file `smoke/selfcheck-postboot-247t01-boot27c587da.txt`, 928 B, md5 `1b33791a`):

- **lib 6/6 CÓ** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7) — ngược hẳn #201/#202/#204 lúc đo (0/6 THIẾU).
- **GST hệ thống CÓ ĐẦY ĐỦ:** gst-inspect-1.0 CÓ (1.624 dòng), plugin dir **269 .so**, libgst\* 79, libgstreamer-1.0.so.0 CÓ.
- **gst-plugin-scanner VANG** (dù gst-inspect CÓ — ghi nhận; không ảnh hưởng kết luận khỏe vì gst-inspect + plugin dir đầy đủ).
- **dpkg.log 1.519 dòng** (bắt đầu 23:46:32Z boot+71s — bước configure lúc boot; kết thúc 23:54:15Z).
- **`/var/log/apt/history.log` CÓ** (39.177 B) — End-Date 23:54:15Z, cài `libwebkitgtk-6.0-4` + `xdg-dbus-proxy`.
- **apt cache 175 .deb, lists 37** — mẫu cache-175 thứ 3 (#199, #204, #205).
- **RAM:** total 7.934 MB, avail 1.601 MB lúc đo 02:41:42Z; **Balloon 4.792.596 kB** (02:41:42Z — dưới CEIL 6.443.824 kB; lúc ~02:41Z đọc trước là 5.775.636 kB — giảm ~983 MB trong ~1 phút, xem §9).
- `journalctl -k`: không entry; dmesg bị chặn quyền (như mọi boot).
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, webkit-2388, firefox-1572, ffmpeg) — kiểm trực tiếp lượt này 02:41Z.

**#205 là CELL KHỎE lúc đo 02:41:42Z.** Replay os-intent ĐÃ HOÀN THÀNH 23:54:15Z (boot+~9 phút: `dpkg --configure -a` 23:46:32Z → cài libwebkitgtk 23:54:15Z) — tức KHỎE từ trước khi đợt 247 mở (02:35:51Z) gần 2h42m, không phải mới khỏe trong đợt. Đây là lần đầu kể từ #199 một boot khỏe SỚM (boot+9 phút) thay vì trần lúc đo rồi khỏe dần: #204 trần lúc đo 23:41Z với replay đang chạy; #205 khỏe hoàn toàn lúc T01-247 đo. Tiền lệ #199 (trần lúc boot+~1m, replay 11:50–11:54Z, khỏe lúc O8) nay có thêm mẫu #205 (khỏe từ boot+9m, giữ khỏe tới boot+2h58m).

**Hệ quả cho T8-247/T56-247:** #205 khỏe lúc đo + POSTBOOT #205 = PASS (parent đã phán ở (g)-246: poll0 + poll1 byte-identical 816 B / `72235df2` + watcher check-only + T4 check-only PASS 15/15; boot PASS đầu tiên kể từ #199) — T8-247 chạy O8/harness trên cell khỏe, không cần theo dõi replay (đã xong). **POSTBOOT #205 KHÔNG cần phán lại** — đã FINAL ở (g)-246; T56-247 chỉ theo dõi boot MỚI nếu có reboot trong đợt.

**Giả thuyết cache (nợ (g)-245 giao T5-246/T01-246 — có dữ kiện mới):** cache **175 .deb** trên #205 — mẫu cache-sống thứ 3 (sau #199, #204), مقابل 3 mẫu cache-0 (#196, #201, #202). Tương quan đứng vững: **cả ba boot cache-175 (#199/#204/#205) đều có replay chạy; cả ba boot cache-0 (#196/#201/#202) đều không có replay nào lúc đo.** #205 củng cố giả thuyết "cache được populate cùng lúc với provisioning/replay" — replay trên #205 hoàn thành 23:54:15Z và cache 175 vẫn còn lúc đo 02:41:42Z (gần 3 giờ sau). T5-247/T01-247 đối chiếu thêm nếu có boot mới.

## §3. Chuỗi reboot không lên kế hoạch — lần thứ 24 (reboot #204→#205 lúc 23:45:21Z)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-246 §3):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #202→#203 lúc 19:42:43Z 06/12 (TRONG LÚC T10-245 ĐÓNG) | **lần thứ 22** | (g)-245 |
| #203→#204 lúc 23:28:35Z 06/12 (SAU khi parent đóng 245 lúc 20:20Z; TRƯỚC khi đợt 246 mở 23:35:51Z) | **lần thứ 23** | (g)-246; T01-246 §3 |
| **#204→#205 lúc 23:45:21Z 06/12 (GIỮA đợt 246, 9m30s sau khi mở)** | **lần thứ 24** | (g)-246; T01-247 xác minh lại lượt này (§1) |

#204 sống 1.006 s (1796600721 − 1796599715; 23:28:35Z → 23:45:21Z = 16m46s — phép trừ của chính T01-247 trên btime đã xác minh; khớp (g)-246). #203 sống 13.552 s (theo (g)-245/(g)-246). Reboot #204→#205 giết daemon của vòng lặp đang chạy? Đợt 246 đã mở (23:35:51Z) — T9-246/T56-246 đã khởi động trước reboot; các daemon T9-245 (sampler 3837, live 3850, b2watch 3863, driver 3907) đã chết cùng reboot lần 23 (T01-246 §9 xác minh). **4 daemon pid của T9-246 (sampler 10421, live 10422, b2watch 10423, driver 10424 — theo (m)-246) — ĐÃ CHẾT** (kiểm trực tiếp 02:41Z: cả 4 pid đều không còn; chết cùng reboot #204→#205 23:45:21Z hoặc đã thoát trước đó — không phân biệt được, chỉ ghi nhận đã chết). **T9-247 KHÔNG cần kill thêm** — bàn giao (m)-246 "kill 4 pid trước khi chạy sampler" đã tự thỏa bởi reboot/cái chết của daemon; ghi rõ để T9-247 khỏi kill nhầm pid tái sử dụng.

**KHÔNG có reboot mới trong đợt 247 tính đến lúc nộp cờ:** đợt 247 mở 02:35:51Z trên #205 (đã sống 10.230 s lúc mở); `last reboot` chỉ còn 1 dòng `#205 still running`; `journalctl --list-boots` chỉ idx 0 = #205; btime lúc mở (parent quan sát 1796600721) = btime lúc nộp cờ.

**Kết luận §3: chuỗi reboot không lên kế hoạch GIỮ lần thứ 24.** Nếu có reboot trong đợt 247 sau lúc nộp cờ này, T10-247/T01-248 ghi nhận.

## §4. Survey #202/#203 — VẪN KHÔNG ĐỦ DỮ KIỆN cho survey 12/12 (chỉ bằng chứng đóng băng một phần)

**#202 và #203 VẪN KHÔNG survey được 12/12 — ghi rõ "không đủ dữ kiện", KHÔNG đoán, KHÔNG cộng marker.** Tình trạng không đổi so với T01-246 §4: cả hai boot đã chết; journal volatile, wtmp, dpkg.log, history.log đều reset theo reboot — nay là log của #205. Điều kiện brief "(m)-246: survey #205 12/12 → T01-247" ĐÃ thỏa cho #205 (§1); #202/#203 không có trong brief 247 và vẫn không đủ dữ kiện — parent quyết marker ở §14.2-247 trên cơ sở này.

**Cái còn cho #202 (GIÁN TIẾP qua hồ sơ đóng băng đợt 245 — T01-247 không đo trực tiếp, không đổi so với T01-246 §4):**
- btime **1796580073 = 2026-12-06 18:01:13Z** — T8-245 xác minh trực tiếp.
- boot_id **`f6fe816f-…`** — cùng lần xác minh trên (chỉ tiền tố được ghi).
- Tuổi thọ suy ra: 6.090 s (1796586163 − 1796580073; 18:01:13Z → 19:42:43Z).
- Cell-health TẠI LÚC đo (không phải survey 12/12 của T01): selfcheck T8-245 #202 lần 1 (19:02:54Z) + lần 2 (19:31:04Z) Y HỆT nhau: lib **0/6 THIẾU**, GST **0**, dpkg.log **2 dòng**, cache **0**, lists 5 — **CELL TRẦN**.

**Cái còn cho #203 (GIÁN TIẾP qua hồ sơ đóng băng — T01-247 không đo trực tiếp, không đổi so với T01-246 §4):**
- btime **1796586163 = 2026-12-06 19:42:43Z** — T10-245 kiểm trực tiếp lúc đóng sổ.
- boot_id **`8b01a539-2ef7-4e8d-8af6-ca49654dc780`** — cùng lần xác minh trên.
- Tuổi thọ suy ra: 13.552 s (1796599715 − 1796586163; 19:42:43Z → 23:28:35Z).
- KHÔNG có selfcheck nào cho #203 trên đĩa — cell-health #203 là KHÔNG BIẾT từ góc selfcheck.

**Kết luận §4: cell-health #202 lúc đo là TRẦN (bằng chứng đóng băng T8-245 + T56-245, KHÔNG phải survey 12/12 của T01); cell-health #203 là KHÔNG BIẾT (không selfcheck). Cả hai KHÔNG được cộng vào marker (xem §5).**

## §5. Marker — đề xuất 135 → 136 (chỉ +#205; parent quyết ở §14.2-247)

Marker hiện tại: **135** (chốt ở (g)-246: 134 → 135 — parent CHẤP NHẬN đề xuất của T01-246, chỉ +#204).
**Đề xuất của đợt 247 — 135 → 136 (ghi nhận, KHÔNG tự phán).** Lập luận:
- #205 đã khảo sát 12/12 nguồn khớp trực tiếp trong lượt này (§1) → +1.
- #202 KHÔNG cộng — chưa survey 12/12 (chỉ bằng chứng đóng băng một phần: selfcheck T8-245 trần lúc đo + btime/boot_id đã xác minh; theo đúng tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01", selfcheck của T8 không thay thế survey của T01).
- #203 KHÔNG cộng — không đủ dữ kiện (§4: chỉ btime/boot_id qua T10-245; 0 selfcheck).
- #204 đã tính ở (g)-246 — KHÔNG tính lại.
- **#189/#190 giữ làm khoảng trống đã biết** (chưa bao giờ được tính; #189 chưa survey 12/12, #190 tái dựng mỏng — xem §10). **Parent quyết lúc đóng 247 (135 → 136 hay giữ 135).**

## §6. GAP §174 — ĐÃ APPEND theo §14.2-246 bản parent THẬT

- GAP trước append: **1.857.586 B / `5df1eb14`, 3.187 dòng, tới §173** (xác minh trực tiếp trước khi làm việc — xem §8).
- Append lúc **02:43Z** (gate CLEAR 02:43:15Z — xem §7): **+16.389 B / +19 dòng** → GAP nay **1.873.975 B / `4c052e57`, 3.206 dòng, tới §174** (xác minh bằng md5 sau append; section append khớp byte với draft — script kiểm tra).
- Nguồn duy nhất: **§14.2-246 bản parent THẬT** (aggregate-246 115.686 B / `6da42b56`, 313 dòng, 17 bullet (a)–(q); parent đóng trong main chat lượt 09:10 +07 07/12) + số đếm ADOPTED của parent (q)-246. KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §174 đều là của parent.
- Draft §174 nằm ở `hidden_files/round247-t01/gap174-draft.md` (16.394 B) — nội dung append khớp byte với draft sau khi thay placeholder giờ append (`APPEND-TIME` 11 ký tự → `02:43Z` 5 ký tự, nên delta +16.389 B thay vì +16.394 B — script `append-gap174.py` kiểm tra header + trailing newline trước khi ghi; md5 GAP sau append xác minh độc lập). Không có đính chính nào sau append.

## §7. Gate log — 0 vi phạm

Kiểm gate (8 đường marker: `W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round247-t01/W1-ACTIVE`, `hidden_files/round247-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE` + `hidden_files/DECODE-MEASURING` trong repo-1 + kiểm goal hidden_files) trước MỖI lần ghi:
- (1) 02:41:30Z — trước khi bắt đầu làm việc (mkdir + ghi script selfcheck) — CLEAR.
- (2) 02:41:42Z — trước khi chạy script selfcheck `selfcheck-postboot-247t01.sh` (ghi file output) — CLEAR.
- (3) 02:42:30Z — trước khi ghi script `append-gap174.py` — CLEAR.
- (4) 02:42:40Z — trước khi ghi draft GAP §174 — CLEAR.
- (5) 02:43:15Z — trước khi append GAP §174 — CLEAR.
- (6) 02:43:31Z — trước khi ghi LIMITS này — CLEAR.
- (7) trước khi ghi `.done` + paths — CLEAR (xem §11).

**T01-247: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.**

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND245_LIMITS.md` | 111.389 B, 278 dòng | `7fd5fc35…` | ✓ agg-245 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #28 |
| `docs/PHASE9_ROUND246_LIMITS.md` | 115.686 B, 313 dòng | `6da42b56…` | ✓ agg-246 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #29 |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.857.586 B, 3.187 dòng | `5df1eb14…` | ✓ tới §173 |
| `PHASE9_GAP_ANALYSIS.md` (sau append §174) | 1.873.975 B, 3.206 dòng | `4c052e57…` | ✓ tới §174 (đổi hợp lệ duy nhất trong lượt) |

§14.2-246 bản parent: CÓ trên đĩa (agg-246 115.686 B / `6da42b56` — đã đọc trực tiếp §14.2 đầy đủ 17 bullet (a)–(q) trước khi append §174). Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy). Thư mục `hidden_files/round245-parent-verify/` (rr245-*) CÓ trên đĩa — KHÔNG phải của parent (xem §6/§10); T01-247 KHÔNG dùng gì từ đó. Không tồn tại thư mục `round246-parent-verify/` (khớp (o)-246: không có kit mạo danh đợt 246).

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +24,60 s sau btime (đợt 246: +16,71 s; đợt 245: +24,02 s; đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — trong khoảng đã quan sát; userspace 3,157 s (đợt 246: 1,734 s; đợt 245: 3,256 s; đợt 244: 1,709 s; đợt 243: 1,864 s; đợt 242: 2,820 s; đợt 241: 1,848 s) — nhất quán với PID1 chậm hơn #204.
- Nguồn 8 (§1): starttime 2434 ticks → 23:45:45,34Z, lệch 0,26 s so với `stat /proc/1` 23:45:45,60Z (đợt 246 lệch 0,32 s; đợt 245 lệch 0,16 s; đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn.
- Nguồn 6 (§1): hai lần đọc `/proc/uptime` cách nhau ~11 s đều tính ngược đúng btime 1796600721 (không lệch giây nào — tốt như đợt 246, tốt hơn đợt 245 lệch 0,5 s).
- Balloon giảm nhanh: 5.775.636 kB lúc ~02:41Z → 4.792.596 kB lúc 02:41:42Z (giảm ~983 MB trong ~1 phút); MemAvailable tương ứng tăng 681.856 kB → 1.601 MB. Không rõ nguyên nhân đơn lần đo (có thể do tiến trình đo/harness của luồng khác giải phóng bộ nhớ, hoặc host điều chỉnh balloon) — ghi nhận cả hai giá trị kèm mốc giờ, không suy đoán; cả hai đều dưới CEIL 6.443.824 kB. T5-247/T9-247 đối chiếu balloon lúc đo pin #205 nếu thấy dao động tương tự.
- Đồng hồ tường chạy NHANH **~33 s** (đứng) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Ghi chú (n)(7)-245: parent GIỮ ghi chú đứng ±33 s.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§3) nhưng KHÔNG đủ cho survey 12/12 của #202/#203 (§4).
- `dmesg` bị chặn quyền trong VM — không dùng được làm nguồn survey; 12 nguồn còn lại đã đủ.
- E-247: không có thông tin mới từ T01 (T9-247 theo dõi #205; daemon T9-246 đã chết cùng reboot #204→#205 — xem §3).
- **4 daemon pid của T9-246 (sampler 10421, live 10422, b2watch 10423, driver 10424) — ĐÃ CHẾT** (kiểm trực tiếp 02:41Z). T9-247 KHÔNG cần kill thêm — bàn giao (m)-246 "kill 4 pid trước khi chạy sampler" đã tự thỏa; ghi rõ để T9-247 khỏi kill nhầm pid tái sử dụng.
- Cell khỏe #205 KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media) — chỉ thay đổi kỳ vọng O8 (xem §2) và có thể thay đổi kết quả đo yên/kẹt (T4/T8-247 lưu ý khi so sánh với các đợt trên cell trần).
- **Replay trên #205 hoàn thành 23:54:15Z, TRƯỚC khi đợt 247 mở (02:35:51Z) gần 2h42m** — GAP §174 append sau khi replay xong, không bị ảnh hưởng bởi replay. Nếu có reboot trong đợt 247 và replay mới chạy, T4/T8-247 ghi rõ mốc (tiền lệ #199/#204).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-247 (POSTBOOT boot mới nếu có) và T01-247 (survey #202/#203 — xem §4).
- dpkg.log #205 (1.519 dòng, 23:46:32–23:54:15Z) KHÁC mẫu #204 về mốc giờ (boot+71s thay vì boot+425s) — giải thích được: 2 dòng đầu là bước `dpkg --configure -a` lúc boot, 1.517 dòng sau là replay cài gói (kết thúc 23:54:15Z); mốc giờ theo replay, không theo boot.

## §10. Lưu ý cho T10-247 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 247 KHÔNG tính #189 — chỉ #205 là ứng viên mới).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#202: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo — xem §4); đề xuất 247 KHÔNG tính #202 — parent quyết ở §14.2-247. **#203: KHÔNG ĐỦ DỮ KIỆN** (xem §4); đề xuất 247 KHÔNG tính #203 — parent quyết ở §14.2-247.
- **(m) #203 FINAL + #205 FINAL → T2-247; ENOSPC #204/#205 FINAL → T2-247; Replay #205 + pin #205 → T5-247/T9-247; survey #205 12/12 → T01-247 (ĐÃ XONG — xem §1); yên #112 → T4-247; N2a lần 49 → P4-247; CA #78 đã phán ở 246 (T7-247 chỉ ghi nhận, không phán lại); ngưỡng tone 0,055 dB + chuẩn đồng hồ (ii) → P2-247; P1-247: smoothing window theo thời gian cho stabilize; (m) #56 attempt 86 / Evidence #109 / Blind #86 / EPERM #162 / Hole #42 → T2-247; tree-md5.txt 7b2fc204 (cây mới cho 247); (A) GIỮ; F-243-P2-1 ĐÃ ĐÓNG; PFR lệ pha-1-only GIỮ; T9-247 KHÔNG cần kill 4 daemon pid 10421–10424 (đã chết — xem §3); oversize 6,4 MB VẪN CHƯA QUYẾT; DR VẪN TẮT; mẫu 169.860 kB đợt 210 chưa quyết record-or-not.**
- **GAP §174 ĐÃ APPEND** (xem §6) — T10-247 dùng GAP sau append (1.873.975 B / `4c052e57`, 3.206 dòng, tới §174).
- **Cell #205 KHỎE lúc đo (replay xong 23:54:15Z, trước đợt 247 gần 2h42m):** T8-247 chạy O8/harness trên #205 KHÔNG cần theo dõi replay. Tương quan cell↔O8 nay là khỏe PASS 3/3 vs trần FAIL 4/4 — nếu O8 WebKit PASS trên #205 thì đó là điểm dữ liệu khỏe thứ 4. POSTBOOT #205 = PASS đã FINAL ở (g)-246 — T56-247 không phán lại.
- **Provenance (cảnh báo lại cho T10-247):** thư mục `hidden_files/round245-parent-verify/` (rr245-count.py + rr245-xcheck.sh) KHÔNG phải của parent — parent KHÔNG có lượt nào trong run 661f01ed; lời tuyên bố "Parent kiểm đếm độc lập... KHỚP T10 toàn bộ" trong handoff lượt cron 00:35 là SAI. Mọi số đếm đợt 246 dùng trong §174 đều lấy từ §14.2-246 bản parent THẬT (agg `6da42b56`), không từ kit đó. Không có kit mạo danh mới trong đợt 247 tính đến lúc nộp cờ.

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #205: 12/12 nguồn khớp (btime 1796600721 = 23:45:21Z, boot_id `27c587da-…`); sống 10.230 s lúc mở đợt, 10.494 s lúc đo, ~10.690 s lúc nộp cờ; KHÔNG reboot mới trong đợt 247; chuỗi reboot GIỮ lần thứ 24 (reboot #204→#205 23:45:21Z, giữa đợt 246).
- Cell #205: **KHỎE LÚC ĐO** (lib 6/6 CÓ, GST đầy đủ 1.624 dòng / 269 .so, dpkg.log 1.519 dòng, history.log CÓ, lists 37; Balloon 4.792.596 kB; replay hoàn thành 23:54:15Z, trước đợt 247 gần 2h42m; **cache 175 .deb — mẫu cache-sống thứ 3 sau #199/#204**, مقابل 3 mẫu cache-0 #196/#201/#202).
- Boot #202: **KHÔNG ĐỦ DỮ KIỆN cho survey 12/12** (chỉ btime/boot_id đã xác minh + selfcheck T8-245 trần lúc đo: lib 0/6, GST 0, dpkg 2, cache 0, lists 5) — KHÔNG cộng marker. Boot #203: **KHÔNG ĐỦ DỮ KIỆN** (chỉ btime/boot_id qua T10-245; 0 selfcheck) — KHÔNG cộng marker.
- Marker đề xuất: **135 → 136** (chỉ +#205; #202/#203 không survey được 12/12, #189/#190 giữ làm khoảng trống đã biết).
- GAP: **§174 ĐÃ APPEND** (theo §14.2-246 bản parent THẬT); GAP nay **1.873.975 B / `4c052e57`**, 3.206 dòng, tới §174.
- Gate: (1) 02:41:30Z CLEAR; (2) 02:41:42Z CLEAR; (3) 02:42:30Z CLEAR; (4) 02:42:40Z CLEAR; (5) 02:43:15Z CLEAR; (6) 02:43:31Z CLEAR; (7) trước khi ghi `.done` + paths — CLEAR (xem dưới). **T01-247: 0 lần ghi trong cửa W1/DECODE. 0 vi phạm gate tự báo.**
