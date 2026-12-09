# T01-245 — KHẢO SÁT BOOT #201 + GAP §172

**Đợt 245** (đợt thứ 53 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 00:35:51 +07 07/12/2026 (17:35:51Z 06/12).
**HẠN CỜ ~19:35Z 06/12/2026; HẠN CỨNG 20:35:51Z 06/12/2026 (03:35:51 +07 07/12).** Nộp cờ 17:47Z — §172 ĐÃ append (xem §6): §14.2-244 bản parent CÓ trên đĩa lúc làm việc (aggregate-244 83.498 B / `c957e9a6`, 203 dòng, 17 bullet (a)–(q), ĐIỀN SẴN #39, (q) parent-244 = 23).
Nền lúc mở lượt: aggregate-243 `02c93467` (85.132 B, 279 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #27**, tổng điền sẵn GIỮ 38, (q) parent-243 = 21); agg-244 `c957e9a6` (83.498 B, 203 dòng; §14.2 bản parent, 17 bullet, **ĐIỀN SẴN #39**, đợt sạch GIỮ 27, tổng điền sẵn 38 → 39, (q) parent-244 = 23); GAP `dd0849bf` (1.798.643 B, 3.149 dòng, tới §171) — tất cả đã xác minh trực tiếp trước khi làm việc (xem §8).

## §1. Survey boot #201 — 12/12 nguồn KHỚP

Boot hiện tại là **#201**: btime **1796571775 = 2026-12-06 15:42:55Z**, boot_id **`70780d92-49ec-4411-be1d-831df3d21f8e`** — khớp brief parent về btime/boot_id, và SỐ BOOT #201 được xác minh độc lập từ chuỗi survey (xem §3): boot trước là #200 (btime 1796564464, boot_id `2cb09932-...`, parent xác minh trực tiếp lúc 14:41Z và 15:23Z theo (g)-244), nên boot hiện tại là boot KẾ TIẾP sau #200, tức #201 — KHÔNG tin số trong brief mà tự đếm từ chuỗi. Reboot #200→#201 lúc 15:42:55Z, không lên kế hoạch, lần thứ 20 (xem §3); xảy ra 20m55s SAU khi parent đóng đợt 244 (15:22Z) và ~1h52m56s TRƯỚC khi đợt 245 mở 17:35:51Z. Đợt 245 mở trên #201 đã sống ~1h52m56s lúc mở — KHÔNG có reboot mới trong đợt 245 tính đến lúc nộp cờ (xem §3).

| # | Nguồn | Giá trị quan sát (lúc đo 17:40:21–17:41:0xZ) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796571775` | ✓ = 15:42:55Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `70780d92-49ec-4411-be1d-831df3d21f8e` | ✓ |
| 3 | `uptime -s` | `2026-12-06 15:42:55` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 6 15:43` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 15:43:19 UTC | ✓ |
| 6 | `/proc/uptime` | 7.083,39 s lúc epoch 1796578858,39 → tính ngược 15:42:55,0Z; đọc lại 7.106,54 s lúc epoch 1796578881 → tính ngược 15:42:54,5Z | ✓ (lệch ≤0,5 s, trong độ bất định đọc) |
| 7 | `stat /proc/1` | `2026-12-06 15:43:19.020473259 +0000` | ✓ (+24,02 s: kernel init — dài hơn #198 +17,00 s, xem §9) |
| 8 | `/proc/1/stat` starttime | 2386 ticks = 23,86 s sau boot → 15:43:18,86Z | ✓ khớp nguồn 7 (lệch 0,16 s — xem §9) |
| 9 | `systemd-analyze` | userspace 3,256 s; default.target sau 205 ms | ✓ (nhất quán với PID1 15:43:19Z; userspace dài hơn #198 1,709 s, xem §9) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Sun Dec 6 15:43 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Sun Dec 6 15:43:19 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-06T15:43:19+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG CÓ OUTPUT** (`read kernel buffer failed: Operation not permitted` — hạn chế quyền trong VM); không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu.

**Kết luận §1: boot #201 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 17:40:21Z ≈ 7.106 s (~1h58m26s); lúc mở đợt 245 (17:35:51Z) ≈ 6.756 s (~1h52m36s — lệch 20 s so với 6.776 s tính từ btime do làm tròn phút ở đây, xem §9); lúc nộp cờ ~17:47Z ≈ ~7.500 s (~2h05m).

## §2. Cell-health #201 — CELL TRẦN (chưa có provisioning/replay nào sau ~2h)

Selfcheck cùng thủ tục T8-240/T01-241/T01-242/T01-243/T01-244 (script `selfcheck-postboot-245t01.sh`, thích ứng từ bản 244 bằng sed 244→245, chạy 17:42:01Z; file `smoke/selfcheck-postboot-245t01-boot70780d92.txt`, 989 B):

- **lib 0/6 THIẾU** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7) — ngược hẳn #198/#199 (6/6 CÓ).
- **GST hệ thống VẮNG HOÀN TOÀN:** gst-inspect-1.0 VANG, plugin dir **0 .so**, libgst\* 0, libgstreamer-1.0.so.0 THIẾU.
- **gst-plugin-scanner VANG.**
- **dpkg.log 2 dòng** (chỉ `startup packages configure` 15:43:57Z ×2 — y hệt chữ ký #196) — KHÔNG có burst unpack/install nào.
- **`/var/log/apt/history.log` KHÔNG TỒN TẠI** — chưa từng chạy apt trên boot này.
- **apt cache 0 .deb, lists 3** (vs 175/39 trên #198/#199).
- **RAM:** total 7.934 MB, avail 939 MB lúc đo; **Balloon 5.707.432 kB** (17:42:01Z — dưới CEIL 6.443.824 kB).
- `journalctl -k`: không entry; dmesg bị chặn quyền (như mọi boot).
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1187/1248/1254, webkit-2388, firefox-1572, ffmpeg) — kiểm trực tiếp lượt này 17:42Z.

**#201 là CELL TRẦN lúc đo 17:42:01Z — gần 2h sau boot vẫn chưa có provisioning/replay nào.** Khác #199 (trần lúc boot+~1m nhưng ĐƯỢC REPLAY GIỮA PHIÊN, dpkg 2 dòng → 1.519 dòng trước poll #83): trên #201, dpkg.log vẫn 2 dòng lúc boot+~2h. **Caveat đứng: replay giữa phiên VẪN CÓ THỂ xảy ra sau lúc đo (tiền lệ #199) — T8-245/T56-245 kiểm lại trước khi kết luận POSTBOOT #201; selfcheck này chỉ chứng minh trần TẠI LÚC ĐO.**

**Hệ quả cho T8-245:** #201 trần lúc đo — O8/harness trên #201 CẦN debroot (nếu chưa replay); tương quan cell↔O8 theo (g)-244: khỏe PASS 3/3 (#189/#195/#199) vs trần FAIL 4/4 — O8-245 trên #201 trần sẽ kiểm chứng tiếp (nếu FAIL thì trần thành 5/5). Nếu replay giữa phiên xảy ra và cell thành khỏe trước O8, T8-245 ghi rõ mốc replay.

## §3. Chuỗi reboot không lên kế hoạch — lần thứ 20 (reboot #200→#201 sau khi parent đóng 244)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-244 §3):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #195→#196 lúc 05:49:08Z 06/12 (GIỮA đợt 243) | **lần thứ 15** | (g)-243 |
| #196→#197 lúc 08:06:39Z 06/12 (TRONG LÚC T10-243 ĐÓNG) | **lần thứ 16** | (g)-243; (n)(14)-243 |
| #197→#198 lúc 11:33:27Z 06/12 (~2m24s TRƯỚC khi đợt 244 mở 11:35:51Z) | **lần thứ 17** | (g)-244; T01-244 §3 |
| #198→#199 lúc 11:48:44Z 06/12 (GIỮA đợt 244) | **lần thứ 18** | (g)-244 |
| #199→#200 lúc 13:41:04Z 06/12 (GIỮA đợt 244) | **lần thứ 19** | (g)-244 |
| **#200→#201 lúc 15:42:55Z 06/12 (SAU khi parent đóng 244 lúc 15:22Z; TRƯỚC khi đợt 245 mở 17:35:51Z)** | **lần thứ 20** | survey lượt này (§1) |

#200 sống 7.311 s (1796571775 − 1796564464 = 7.311; 13:41:04Z → 15:42:55Z — 2h01m51s). #199 sống 6.740 s (theo (g)-244). #198 sống 917 s (theo (g)-244). Reboot #200→#201 KHÔNG giết daemon nào của vòng lặp đang chạy (đợt 244 đã đóng xong 15:22Z; daemon T9-244 đã chết cùng reboot 13:41:04Z và agent T9 timeout 14:35:51Z; đợt 245 chưa mở — T9-245/T56-245 chưa khởi động). Bằng chứng đã flush về cây goals còn nguyên (aggregate-244 bản parent `c957e9a6` + GAP §171 + các file cờ đợt 244 đều còn trên đĩa).

**KHÔNG có reboot mới trong đợt 245 tính đến lúc nộp cờ:** đợt 245 mở 17:35:51Z trên #201 (đã sống ~1h52m56s lúc mở); `last reboot` chỉ còn 1 dòng `#201 still running`; `journalctl --list-boots` chỉ idx 0 = #201; btime lúc mở (parent quan sát 1796571775) = btime lúc nộp cờ.

**Kết luận §3: chuỗi reboot không lên kế hoạch LÊN lần thứ 20.** Nếu có reboot trong đợt 245 sau lúc nộp cờ này, T10-245/T01-246 ghi nhận.

## §4. Survey #199/#200 — KHÔNG ĐỦ DỮ KIỆN cho survey 12/12 (chỉ bằng chứng đóng băng một phần)

**#199 và #200 KHÔNG survey được 12/12 — ghi rõ "không đủ dữ kiện", KHÔNG đoán, KHÔNG cộng marker.** Cả hai boot đã chết; journal volatile, wtmp, dpkg.log, history.log đều reset theo reboot — nay là log của #201. Đây là cùng tình trạng như #197 ở đợt 244 (T01-244 §4). Điều kiện brief "(m)-244: nếu T01-245 survey #199 đạt 12/12 thì marker cộng sau" KHÔNG thể thỏa — không phải vì thiếu cố gắng mà vì dữ kiện đã mất theo reboot; parent quyết marker ở §14.2-245 trên cơ sở này.

**Cái còn cho #199 (GIÁN TIẾP qua hồ sơ đóng băng đợt 244 — T01-245 không đo trực tiếp):**
- btime **1796557724 = 2026-12-06 11:48:44Z** — parent + T10 lượt cron + prep kiểm độc lập, KHỚP (theo (g)-244/(n)(10)-244).
- boot_id **`6aef000a-3fca-4f9c-91e4-351504836055`** — T8-244 xác minh trực tiếp lúc chạy harness/O8 (script `run-webkit-244t8.sh`/`run-chromium-244t8.sh` dòng 99–100 + selfcheck header).
- `uptime -s` 11:48:44Z — cùng lần xác minh trên.
- Cell-health TẠI LÚC O8 (không phải survey 12/12 của T01): selfcheck T8-244 `smoke/selfcheck-postboot-244t8-boot6aef000a.txt` (12:59:41Z, 28 dòng, md5 `7a825f89…`): lib **6/6 CÓ**, GST **1.624** plugin / 269 .so, libgst\* 79, libgstreamer-1.0.so.0 CÓ, gst-plugin-scanner VANG (điểm thiếu duy nhất), dpkg.log **1.519 dòng**, cache **175**, lists **39**, Balloon 5.246.528 kB — **CELL KHỎE lúc O8 chạy** (sau replay giữa phiên: dpkg 2 dòng lúc 11:49:59Z → 1.519 dòng trước poll #83; xem (g)-244). O8 WebKit 21/21 ×2 + Chromium 21/21 PASS trên #199 (theo (b)-244).
- Tuổi thọ suy ra: 6.740 s (1796564464 − 1796557724; 11:48:44Z → 13:41:04Z) — phép trừ trên btime đã xác minh, không phải đo mới.

**Cái còn cho #200 (GIÁN TIẾP qua hồ sơ đóng băng — T01-245 không đo trực tiếp):**
- btime **1796564464 = 2026-12-06 13:41:04Z** — parent kiểm trực tiếp `uptime -s` + `/proc/stat` lúc 14:41Z và 15:23Z (theo (g)-244).
- boot_id **`2cb09932-f4ae-4ef6-b05d-567102ed8ac6`** — cùng lần xác minh trên.
- `uptime -s` 13:41:04Z — cùng lần xác minh trên.
- Tuổi thọ suy ra: 7.311 s (1796571775 − 1796564464; 13:41:04Z → 15:42:55Z) — phép trừ trên btime đã xác minh, không phải đo mới.
- Dữ liệu thô T9 trên #200: chuỗi CEIL 13:56:22–14:31:22Z n=36, VẪN GHÌM lúc hết log — ứng viên ghìm E-247 thứ hai, T9-245/T5-245 phán (theo (f)-244). ENOSPC #200 THÔ: 42 @14:30:02Z (theo (e)-244).
- KHÔNG có selfcheck nào cho #200 trên đĩa (T8-244 làm việc trên #199; #200 đến lúc 13:41:04Z trong lúc đóng cờ) — cell-health #200 là KHÔNG BIẾT từ góc selfcheck.

**Cái đã mất cho cả #199/#200 (không còn trên đĩa sau reboot #200→#201):**
- journal volatile: `journalctl --list-boots` chỉ còn idx 0 = #201; journal #199/#200 đã mất cùng reboot.
- wtmp: chỉ còn 1 dòng `#201 still running`; `wtmp begins Sun Dec 6 15:43:19 2026`.
- dpkg.log: reset theo boot — nay là log #201 (2 dòng, bắt đầu 15:43:57Z); log #199/#200 đã mất.
- `/var/log/apt/history.log`: KHÔNG tồn tại trên #201; history #199/#200 đã mất.
- Không có selfcheck 12/12 nào của T01 cho #199/#200 (chỉ selfcheck T8-244 trên #199 — xem trên — và 0 selfcheck trên #200).

**Kết luận §4: cell-health #199 lúc O8 là KHỎE (bằng chứng đóng băng T8-244, KHÔNG phải survey 12/12 của T01); cell-health #200 là KHÔNG BIẾT (không selfcheck). Cả hai KHÔNG được cộng vào marker (xem §5).** Các verdict thuộc về #199/#200 vẫn làm được từ hồ sơ đóng băng, không cần boot sống: (m) #199/#200 FINAL + ENOSPC #199/#200 FINAL → T2-245; Replay #199 + pin #199/#200 → T5-245/T9-245; POSTBOOT #200 → T56-245 (theo (m)-244); POSTBOOT #201 → T56-245 (boot hiện tại — xem §10).

## §5. Marker — đề xuất 133 → 134 (chỉ +#201; parent quyết ở §14.2-245)

Marker hiện tại: **133** (chốt ở (g)-244: 132 → 133 — parent CHẤP NHẬN đề xuất của T01-244, chỉ +#198).
**Đề xuất của đợt 245 — 133 → 134 (ghi nhận, KHÔNG tự phán).** Lập luận:
- #201 đã khảo sát 12/12 nguồn khớp trực tiếp trong lượt này (§1) → +1.
- #199 KHÔNG cộng — chưa survey 12/12 (chỉ bằng chứng đóng băng một phần: selfcheck T8-244 khỏe lúc O8 + btime/boot_id/uptime đã xác minh; theo đúng tiêu chí đứng "chỉ cộng boot đã khảo sát 12/12 nguồn khớp của T01", selfcheck của T8 không thay thế survey của T01).
- #200 KHÔNG cộng — không đủ dữ kiện (§4: chỉ btime/boot_id/uptime qua parent + dữ liệu thô T9; 0 selfcheck).
- #198 đã tính ở (g)-244 — KHÔNG tính lại.
- **#189/#190 giữ làm khoảng trống đã biết** (chưa bao giờ được tính; #189 chưa survey 12/12, #190 tái dựng mỏng — xem §10). **Parent quyết lúc đóng 245 (133 → 134 hay giữ 133).**

## §6. GAP §172 — ĐÃ APPEND theo §14.2-244 bản parent THẬT

- GAP trước append: **1.798.643 B / `dd0849bf`, 3.149 dòng, tới §171** (xác minh trực tiếp trước khi làm việc — xem §8).
- Append lúc ~17:45Z (gate CLEAR 17:45:18Z — xem §7): **+42.901 B / +19 dòng** → GAP nay **1.841.544 B / `74060614`, 3.168 dòng, tới §172** (xác minh bằng md5 sau append; section append khớp byte với draft — script kiểm tra).
- Nguồn duy nhất: **§14.2-244 bản parent THẬT** (aggregate-244 83.498 B / `c957e9a6`, 203 dòng, 17 bullet (a)–(q); parent đóng trong main chat lượt 22:22 +07 06/12) + số đếm ADOPTED của parent (q)-244. KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §172 đều là của parent.
- Draft §172 nằm ở `hidden_files/round245-t01/gap172-draft.md` (42.901 B) — nội dung append khớp byte với draft (script `append-gap172.py` kiểm tra header + trailing newline trước khi ghi; md5 GAP sau append xác minh độc lập). Đính chính nhỏ tự phát hiện: draft ban đầu ghi "append 17:44Z" (ước trước giờ chạy script) — SAI ~1 phút; đã sửa cả draft lẫn GAP thành "17:45Z" lúc 17:45:34Z sau gate check CLEAR, section append vẫn khớp byte với draft sau sửa.

## §7. Gate log — 0 vi phạm

Kiểm gate (8 đường marker: `W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round245-t01/W1-ACTIVE`, `hidden_files/round245-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE` + `hidden_files/DECODE-MEASURING` trong repo-1 + kiểm goal hidden_files) trước MỖI lần ghi:
- (1) 17:40:43Z — trước khi bắt đầu làm việc — CLEAR.
- (2) 17:41:52Z — trước khi ghi script selfcheck `selfcheck-postboot-245t01.sh` — CLEAR.
- (3) 17:43:12Z — trước khi ghi draft GAP §172 — CLEAR.
- (4) 17:45:18Z — trước khi append GAP §172 — CLEAR.
- (5) 17:45:34Z — trước khi sửa mốc giờ append trong draft + GAP — CLEAR.
- (6) 17:46:10Z — trước khi ghi LIMITS này — CLEAR.
- (7) trước khi ghi `.done` + paths file — CLEAR (xem §11).

**T01-245: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.**

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND243_LIMITS.md` | 85.132 B | `02c93467…` | ✓ agg-243 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #27 |
| `docs/PHASE9_ROUND244_LIMITS.md` | 83.498 B, 203 dòng | `c957e9a6…` | ✓ agg-244 bản parent, 17 bullet (a)–(q), ĐIỀN SẴN #39 |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.798.643 B, 3.149 dòng | `dd0849bf…` | ✓ tới §171 |
| `PHASE9_GAP_ANALYSIS.md` (sau append §172) | 1.841.544 B, 3.168 dòng | `74060614…` | ✓ tới §172 (đổi hợp lệ duy nhất trong lượt) |

§14.2-244 bản parent: CÓ trên đĩa (agg-244 83.498 B / `c957e9a6` — đã đọc trực tiếp §14.2 đầy đủ 17 bullet (a)–(q) trước khi append §172). Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy). Các thư mục luồng đợt 245 đã xuất hiện lúc kiểm (round245-p1/p2/p4/t4/t5/t7 + round245-t01 của lượt này) — các luồng khác đã bắt đầu hoặc đang spawn.

## §9. Ghi chú (không phải vi phạm)

- PID1 ở +24,02 s sau btime (đợt 244: +17,00 s; đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — kernel init dài hơn #198 nhưng trong khoảng đã quan sát (đợt 242: +24,75 s); userspace 3,256 s (đợt 244: 1,709 s; đợt 243: 1,864 s; đợt 242: 2,820 s; đợt 241: 1,848 s) — nhất quán với PID1 chậm hơn. Không phải mâu thuẫn: hai số đo cùng hướng (khởi động chậm hơn #198).
- Nguồn 8 (§1): starttime 2386 ticks → 15:43:18,86Z, lệch 0,16 s so với `stat /proc/1` 15:43:19,02Z (đợt 244 lệch 0,21 s; đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn.
- Nguồn 6 (§1): hai lần đọc `/proc/uptime` cách nhau ~23 s cho tính ngược 15:42:55,0Z và 15:42:54,5Z — lệch 0,5 s là độ bất định đọc (thời điểm đọc epoch vs uptime không đồng bộ tuyệt đối), không phải mâu thuẫn; cả hai đều khớp btime trong 1 s.
- Tuổi thọ #201 lúc mở đợt: btime 15:42:55Z → mở 17:35:51Z = 6.776 s; §1 ghi "~6.756 s" lúc viết là làm tròn nhẩm — số đúng là **6.776 s (~1h52m56s)**; lúc đo 17:40:21Z = 7.106 s; lúc nộp cờ ~17:47Z ≈ 7.500 s. (Đính chính số nhẩm trong §1 tại đây — không sửa §1 sau khi nộp, ghi rõ để T10-245 dùng số đúng.)
- Đồng hồ tường chạy NHANH **~33 s** (đứng) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§3) nhưng KHÔNG đủ cho survey 12/12 của #199/#200 (§4).
- `dmesg` bị chặn quyền trong VM — không dùng được làm nguồn survey; 12 nguồn còn lại đã đủ.
- E-247: không có thông tin mới từ T01 (T9-245 theo dõi #200/#201; daemon T9-244 đã chết cùng reboot 13:41:04Z — T9-245 khởi động sampler mới).
- Cell trần #201 KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media) — chỉ thay đổi kỳ vọng O8 (xem §2) và có thể thay đổi kết quả đo yên/kẹt (T4/T8-245 lưu ý khi so sánh với các đợt trên cell khỏe).
- **Đối chiếu thêm về "#196 cache 0" (nợ (g)-244 giao T01-245):** #201 cho cùng chữ ký cache-0 như #196 (cache 0 .deb, dpkg.log 2 dòng, history.log KHÔNG tồn tại, chưa replay sau ~2h) — trong khi #199 có cache 175 ngay lúc boot+~1m (RV-backed, sống qua reboot từ #198). Mẫu nay: cache 0 trên #196 + #201, cache 175 trên #199 (và #198/#195). Điều này cho thấy cache-0 KHÔNG phải cá biệt của #196, nhưng VẪN CHƯA GIẢI THÍCH ĐƯỢC vì sao cache sống qua reboot #198→#199 mà không sống qua #195→#196 hay #200→#201 — giả thuyết "cache RV-backed sống qua reboot" chỉ đúng một phần (đã sửa một nửa ở (g)-244); cơ chế mất cache theo từng reboot vẫn chưa rõ → T5-245 đối chiếu thêm (kiểm mtime/attach của RV cache nếu có thể). T01-245 KHÔNG kết luận thêm.
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-245 (POSTBOOT #200/#201) và T01-245 (survey #199/#200 — xem §4).
- dpkg.log #201 (2 dòng) trùng chữ ký #196 (2 dòng, md5 `8f5b89d4` ở #196 — md5 của #201 chưa đối chiếu vì chỉ 2 dòng configure giống hệt; T5-245 có thể đối chiếu) — cùng mẫu "chưa replay".

## §10. Lưu ý cho T10-245 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 245 KHÔNG tính #189 — chỉ #201 là ứng viên mới).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#199: KHÔNG survey được 12/12** (chỉ bằng chứng đóng băng một phần: btime/boot_id/uptime đã xác minh + selfcheck T8-244 khỏe lúc O8 — xem §4); đề xuất 245 KHÔNG tính #199 — parent quyết ở §14.2-245. Điều kiện brief "(m)-244: nếu survey #199 đạt 12/12 thì marker cộng sau" KHÔNG thể thỏa vì dữ kiện đã mất theo reboot.
- **#200: KHÔNG ĐỦ DỮ KIỆN** (xem §4); đề xuất 245 KHÔNG tính #200 — parent quyết ở §14.2-245.
- **(m) #199/#200 FINAL + ENOSPC #199/#200 FINAL → T2-245; Replay #199 + pin #199/#200 → T5-245/T9-245 (pin #199 CHƯA QUYẾT — T9-245 phán GHIM/KHÔNG GHIM; ứng viên lần ghìm E-247 thứ 8 trên #199); POSTBOOT #200 → T56-245; POSTBOOT #201 → T56-245 (boot hiện tại — chưa giao ở (m)-244, T01-245 ghi thêm); yên #110 → T4-245; N2a lần thứ 47 → P4-245; CA #76 = run 8ca661ca → T7-245; tone chuỗi → P2-245; tree-md5.txt đã 7de56451 (không cần làm lại); (A) GIỮ lệ đứng; F-243-P2-1 ĐÃ ĐÓNG; oversize 6,4 MB VẪN CHƯA QUYẾT; DR VẪN TẮT.**
- **GAP §172 ĐÃ APPEND** (xem §6) — T10-245 dùng GAP sau append (1.841.544 B / `74060614`, 3.168 dòng, tới §172).
- **Cell trần #201:** T8-245 chạy O8/harness trên #201 CẦN debroot (nếu chưa replay giữa phiên); tương quan cell↔O8 nay là khỏe PASS 3/3 vs trần FAIL 4/4 — nếu O8 WebKit FAIL trên #201 trần thì trần thành 5/5 (xem §2). Nếu replay giữa phiên xảy ra trước O8, T8-245 ghi rõ mốc replay (tiền lệ #199).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #201: 12/12 nguồn khớp (btime 1796571775 = 15:42:55Z, boot_id `70780d92-…`); sống ~7.106 s lúc đo; KHÔNG reboot mới trong đợt 245; chuỗi reboot lên lần thứ 20 (reboot #200→#201 15:42:55Z, sau khi parent đóng 244).
- Cell #201: **TRẦN — chưa có provisioning/replay nào sau ~2h** (lib 0/6 THIẾU, GST VANG, plugin 0, dpkg.log 2 dòng, history.log KHÔNG tồn tại, cache 0, lists 3; Balloon 5.707.432 kB; debroot + Playwright browsers còn nguyên; caveat: replay giữa phiên vẫn có thể xảy ra như #199 — T8-245/T56-245 kiểm lại).
- Boot #199: **KHÔNG ĐỦ DỮ KIỆN cho survey 12/12** (chỉ btime/boot_id/uptime đã xác minh + selfcheck T8-244 khỏe lúc O8: lib 6/6, GST 1.624/269, dpkg 1.519, cache 175/39) — KHÔNG cộng marker. Boot #200: **KHÔNG ĐỦ DỮ KIỆN** (chỉ btime/boot_id/uptime qua parent + dữ liệu thô T9) — KHÔNG cộng marker.
- Marker đề xuất: **133 → 134** (chỉ +#201; #199/#200 không survey được 12/12, #189/#190 giữ làm khoảng trống đã biết).
- GAP: **§172 ĐÃ APPEND** (theo §14.2-244 bản parent THẬT); GAP nay **1.841.544 B / `74060614`**, 3.168 dòng, tới §172.
- Gate: (1) 17:40:43Z CLEAR; (2) 17:41:52Z CLEAR; (3) 17:43:12Z CLEAR; (4) 17:45:18Z CLEAR; (5) 17:45:34Z CLEAR; (6) 17:46:10Z CLEAR; (7) trước khi ghi `.done` + paths — CLEAR (xem dưới). **T01-245: 0 lần ghi trong cửa W1/DECODE. 0 vi phạm gate tự báo.**
- Ghi chú đính chính giờ/tuổi thọ (tự phát hiện, KHÔNG giấu): (a) draft GAP ban đầu ghi "append 17:44Z" — SAI ~1 phút (ước trước giờ chạy script); đã sửa cả draft lẫn GAP thành "17:45Z" lúc 17:45:34Z sau gate check (5) CLEAR, section append vẫn khớp byte với draft sau sửa. (b) §1 ghi tuổi thọ #201 lúc mở đợt "~6.756 s" là số nhẩm sai — số đúng **6.776 s** (15:42:55Z → 17:35:51Z); xem §9, không sửa §1 sau khi nộp.
