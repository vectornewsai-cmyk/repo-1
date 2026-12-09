# T01-242 — KHẢO SÁT BOOT #194 + GAP §169 (ĐÃ APPEND)

**Đợt 242** (đợt thứ 50 thực chạy theo hướng mới; số thứ tự 242 — đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 09:35 +07 06/12/2026 (02:35:51Z 06/12).
**HẠN CỜ ~05:00Z 06/12/2026; HẠN CỨNG 05:35:51Z 06/12/2026 (12:35:51 +07).** Nộp cờ ~02:44Z (trước mục tiêu ~05:00Z) — §169 đã append sau khi parent viết §14.2-241 (xem §4).
Nền lúc mở lượt: aggregate-241 `30bba8a5` (73.372 B, 317 dòng; §14.2 bản parent, 17 bullet (a)–(q), **ĐỢT SẠCH #25**, tổng điền sẵn GIỮ 38, (q) parent-241 = 17); agg-240 `f22e49f2` (85.735 B, 325 dòng, ĐỢT SẠCH #24, (q) parent-240 = 15); agg-237 `53e243bd` (98.487 B, 811 dòng, ĐỢT SẠCH #23, (q) parent-237 = 13); agg-236 `414df610`; agg-235 `bb7c312c`; agg-234 `006b7c5d`; GAP `09cc6649` trước append (1.722.760 B, 3.096 dòng, tới §168) — tất cả đã xác minh trực tiếp trước khi làm việc (xem §7).

## §1. Survey boot #194 — 12/12 nguồn KHỚP

Boot hiện tại là **#194**: btime **1796521068 = 2026-12-06 01:37:48Z**, boot_id **`de6cc120-d853-483f-a8d5-50a5f5f49377`** — khớp brief parent. Reboot #193→#194 lúc 01:37:48Z, không lên kế hoạch, lần thứ 13 liên tiếp (xem §3); xảy ra GIỮA đợt 241 (sau khi T10-241 đóng 02:24Z? KHÔNG — 01:37:48Z là TRƯỚC khi T10-241 đóng 02:24Z; xem §3). Đợt 242 mở 02:35:51Z trên #194 đã sống ~58 phút — KHÔNG có reboot mới trong đợt 242 tính đến lúc nộp cờ (xem §3).

| # | Nguồn | Giá trị quan sát (lúc đo 02:38:58–02:40:42Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796521068` | ✓ = 01:37:48Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `de6cc120-d853-483f-a8d5-50a5f5f49377` | ✓ |
| 3 | `uptime -s` | `2026-12-06 01:37:48` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 6 01:38` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 01:38:13 UTC | ✓ |
| 6 | `/proc/uptime` | 3.669,33 s lúc 02:38:58Z → tính ngược 01:37:48,67Z; 3.774,04 s lúc 02:40:42Z → 01:37:47,96Z | ✓ (lệch ≤0,67 s, trong độ bất định đọc) |
| 7 | `stat /proc/1` | `2026-12-06 01:38:12.750351528 +0000` | ✓ (+24,75 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 2398 ticks = 23,98 s sau boot → 01:38:11,98Z | ✓ khớp nguồn 7 (lệch 0,77 s — xem §9) |
| 9 | `systemd-analyze` | userspace 2,820 s; default.target sau 192 ms | ✓ (nhất quán với PID1 01:38:12Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Sun Dec 6 01:38 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Sun Dec 6 01:38:12 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-06T01:38:13+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG CÓ OUTPUT** (`read kernel buffer failed: Operation not permitted` — hạn chế quyền trong VM); không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu.

**Kết luận §1: boot #194 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Không có boot nào khác trong journal (chỉ idx 0 — journal volatile, không giữ boot cũ; không phải bằng chứng thiếu boot). Thời gian sống lúc đo 02:38:58Z ≈ 3.670 s (~1h01m); lúc nộp cờ ~02:45Z ≈ 4.030 s (~1h07m).

## §2. Cell-health #194 — CELL KHỎE (LẦN ĐẦU KỂ TỪ #189) — provisioning ngay sau boot

Selfcheck cùng thủ tục T8-240/T01-241 (script `selfcheck-postboot-242t01.sh`, chạy 02:40:21Z; file `smoke/selfcheck-postboot-242t01-bootde6cc120.txt`):

- **lib 6/6 CÓ** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7) — ĐỔI so với #193/#192/#187 (6/6 THIẾU).
- **GST hệ thống ĐẦY ĐỦ:** gst-inspect-1.0 CÓ (1.624 plugin liệt kê), plugin dir **269 .so**, libgst\* 79, libgstreamer-1.0.so.0 CÓ — ĐỔI so với #193 (0 plugin, gst-inspect VANG).
- **gst-plugin-scanner VẪN VANG** — điểm thiếu DUY NHẤT còn lại của cell khỏe.
- **dpkg.log 1.519 dòng** (vs 2 dòng trên #193) — TẤT CẢ 1.519 dòng đều ghi ngày 2026-12-06.
- **apt cache 175 .deb, lists 37** (vs 0/5 trên #193).
- **RAM:** total 7.934 MB, avail 2.051 MB lúc đo; **Balloon 4.558.084 kB** (02:40:21Z — đã xả khỏi CEIL 6.443.824 kB của lần ghìm E-247; xem §9).
- `journalctl -k`: không entry; dmesg bị chặn quyền (như mọi boot).
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot`, 269 plugin GST) + Playwright browsers còn nguyên (chromium-1254, webkit-2388, firefox-1572, ffmpeg) + vite bin OK.

**Nguyên nhân cell khỏe — provisioning ngay đầu đời #194 (bằng chứng trực tiếp từ dpkg.log):** log bắt đầu **01:38:47Z** (59 s sau boot) với `startup packages configure`, rồi `startup archives unpack` 01:39:32Z; **200 gói `status installed` trong cửa 01:38–01:45Z**, gồm libgstreamer1.0-0 (01:40:04Z), plugins-base/gl/bad/good (01:40:04–01:42:43Z), libwebkitgtk-6.0-4 (01:45:36Z). File .so có mtime 2026-11-13 (ngày build image) nhưng dpkg ghi nhận CÀI ĐẶT lúc 01:38–01:45Z 06/12 — tức host/provisioning đã cài stack media/GUI ngay sau khi boot #194 lên. Đây KHÔNG phải artefact đo: script selfcheck là bản sao y thủ tục T8-241 (chỉ đổi đường dẫn round), chạy trên cùng các đường dẫn hệ thống.

**Hệ quả cho T8-242:** #194 là cell khỏe đầu tiên kể từ #189 — O8 WebKit trên #194 là phép thử then chốt của giả thuyết cell trần ↔ O8 FAIL (đang 2/2 FAIL trên trần #187/#192 vs 1/1 PASS trên khỏe #189 theo (g)-241/T01-241 §1; #193 trần, O8 WebKit FAIL ×2). Nếu O8 WebKit PASS trên #194, giả thuyết mạnh lên thành 2/2; nếu vẫn FAIL, giả thuyết bị bác bỏ. T8-242 KHÔNG cần debroot cho WebKit lần này (nhưng debroot vẫn còn nguyên làm dự phòng).

## §3. Chuỗi reboot không lên kế hoạch — lần thứ 13 (không reboot mới trong đợt 242)

Chuỗi đếm theo các (g) đã chốt trên đĩa:

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #187→#188 lúc 11:26:32Z 05/12 | **lần thứ 7** | (g)-237 |
| #188→#189 lúc 13:25:42Z 05/12 (giữa đợt 237) | **lần thứ 8** | (g)-237 |
| #189→#190 lúc 17:34:42Z 05/12 | **lần thứ 9** | nhật ký 2026-12-06.md dòng 6 |
| #190→#191 lúc 20:25:39Z 05/12 | **lần thứ 10** | nhật ký 2026-12-06.md dòng 21 |
| #191→#192 lúc 21:34:33Z 05/12 (GIỮA đợt 240) | **lần thứ 11** | agg-240 dòng 5/19; nhật ký dòng 27 |
| #192→#193 lúc 23:36:34Z 05/12 (43 s sau khi đợt 241 mở) | **lần thứ 12** | nhật ký dòng 46; (g)-241 |
| **#193→#194 lúc 01:37:48Z 06/12 (GIỮA đợt 241, trước khi T10-241 đóng 02:24Z)** | **lần thứ 13** | (g)-241; nhật ký 2026-12-06.md dòng 109–110; survey lượt này (§1) |

#193 sống 7.274 s (1796521068 − 1796513794 = 7.274; 23:36:34Z → 01:37:48Z). Reboot giết daemon T9-241 đợt 1 + driver harness T8 giữa pha 85m4 (theo (g)-241); daemon T9 relaunch 01:40:19–01:40:29Z, vẫn chạy sau nộp cờ (pid 2773/2774/2775 — T9-242 kill trước khi khởi động sampler của mình, theo bàn giao (m)-241).

**KHÔNG có reboot mới trong đợt 242 tính đến lúc nộp cờ:** đợt 242 mở 02:35:51Z trên #194 (đã sống ~58 phút lúc mở); `last reboot` chỉ còn 1 dòng `#194 still running`; `journalctl --list-boots` chỉ idx 0 = #194. Không có bằng chứng nào cho thấy reboot #193→#194 liên quan đến công việc của đợt 242 (xảy ra trước khi đợt mở gần 1 giờ).

**Kết luận §3: chuỗi reboot không lên kế hoạch DỪNG ở lần thứ 13 (chưa có lần thứ 14).** Nếu có reboot trong đợt 242 sau lúc nộp cờ này, T10-242/T01-243 ghi nhận.

## §4. GAP §169 — ĐÃ APPEND (sau khi parent viết §14.2-241)

**§14.2-241 ĐÃ CÓ trên đĩa lúc kiểm.** Aggregate-241: 73.372 B / `30bba8a5`, 317 dòng (từ 49.051 B / `ea592598`, 283 dòng lúc T10 đóng 02:24Z), mtime 02:34Z, 17 bullet (a)–(q). Parent viết trong main chat lượt 09:25 +07 06/12 (02:25Z). T01-242 kiểm lại agg-241 trên đĩa trước khi append (gate CLEAR — xem §6) rồi append §169 lúc ~02:44Z.

**Nội dung §169 đã append:** tóm tắt đợt 241 theo §14.2-241 bản parent + số đếm **ADOPTED của parent (q)-241: đợt 241 = 14/46/46/33**; lũy kế 111–241 = **1.404/4.302/3.872/3.657**; chờ push 204–241 = **467/2.374/2.289/2.250**; tổng 1–241 = **2.052/10.172/6.640/6.640**; chuỗi khớp (q): parent-240 = 15, T10-241 = 16, parent-241 = 17. **LƯU Ý SỐ ĐẾM:** brief lượt này ghi đúng số ADOPTED của parent (14/46/46/33 — KHỚP T10-241 từng số, không có chênh lệch PLAIN/ADOPTED đợt này); P2-postfix tính là batch RIÊNG. §169 dùng số ADOPTED của parent. Dạng section đầy đủ `## §169.` theo đúng định dạng các § trước. **Nguồn duy nhất: §14.2-241 bản parent THẬT + số đếm ADOPTED của parent — KHÔNG trích narrative giả, KHÔNG tự phán đợt sạch/pre-fill.**

**ĐÍNH CHÍNH marker DECODE (theo (n)(11) §14.2-241 — append trong §169, KHÔNG viết lại §168):** GAP §168 (o)-240 + AGENTS.md (l)-240 ghi gỡ marker DECODE đợt 240 lúc **00:36:40Z — SAI**; marker gỡ lúc **00:26:51Z** (driver log GO + poll T4 #55/#56 + poll T8 + vòng chờ T2 + gate P2 + waiter T7 đều khớp); 00:36:40Z là giờ parent gate-check xác nhận marker VẮNG rồi swap agg-240 lúc 00:36:56Z. Chênh 9m49s, VƯỢT xa độ bất định đồng hồ ~33 s — không phải lỗi làm tròn.

**GAP sau append §169: 1.745.240 B / `8e0c1d64…`, 3.114 dòng** (từ 1.722.760 B / `09cc6649`, 3.096 dòng; +22.480 B, +18 dòng; append lúc 02:44Z, gate CLEAR).

## §5. Marker — đề xuất 130 → 131

Marker hiện tại: **130** (chốt ở (g)-241: 128 → 130 — parent CHẤP NHẬN đề xuất của T01-241, cách đọc A: #193 khảo sát 12/12 (+1) + #192 tái dựng ĐẦY ĐỦ (+1)).
**Đề xuất của lượt này — 130 → 131.** Lập luận:
- #194 đã khảo sát 12/12 nguồn khớp trong lượt này (§1) → +1.
- #193 đã được tính ở (g)-241 (128 → 130) — KHÔNG tính lại.
- Tiền lệ (g)-233: marker đếm boot đã khảo sát; tiền lệ (g)-237: #187 tái dựng từ hồ sơ đóng băng vẫn được tính.

**#189/#190 giữ làm khoảng trống đã biết** (chưa bao giờ được tính; #189 chưa survey 12/12, #190 tái dựng mỏng — xem §10). **Parent quyết lúc đóng 242.**

**Caveat bắt buộc:** #194 khảo sát 12/12 trực tiếp, không có caveat về độ mạnh. Cell #194 KHỎE (khác #187/#192/#193 trần) — không ảnh hưởng chuẩn khảo sát boot, chỉ ảnh hưởng giả thuyết O8 (xem §2).

## §6. Gate log — 0 vi phạm

Kiểm gate (7 marker: `W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round242-t01/W1-ACTIVE`, `hidden_files/round242-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `DECODE-MEASURING` trong repo-1 + kiểm goal hidden_files) trước MỖI lần ghi:
- (1) 02:41:25Z — trước khi ghi LIMITS này — CLEAR.
- (2) 02:42:49Z — trước khi append GAP §169 — CLEAR.
- (3) 02:44:08Z — trước khi ghi `.done` + paths file — CLEAR.

**T01-242: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.**

## §7. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND234_LIMITS.md` | 61.789 B | `006b7c5d…` | ✓ agg-234 bản parent |
| `docs/PHASE9_ROUND235_LIMITS.md` | 82.393 B | `bb7c312c…` | ✓ agg-235 bản parent |
| `docs/PHASE9_ROUND236_LIMITS.md` | 93.820 B | `414df610…` | ✓ agg-236 bản parent |
| `docs/PHASE9_ROUND237_LIMITS.md` | 98.487 B, 811 dòng | `53e243bd…` | ✓ agg-237 bản parent, 17 bullet (a)–(q) |
| `docs/PHASE9_ROUND240_LIMITS.md` | 85.735 B | `f22e49f2…` | ✓ agg-240 bản parent, 17 bullet (a)–(q) |
| `docs/PHASE9_ROUND241_LIMITS.md` | 73.372 B, 317 dòng | `30bba8a5…` | ✓ agg-241 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #25 |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.722.760 B, 3.096 dòng | `09cc6649bb0bcc3f61651c0e49d5aa55` | ✓ tới §168 |

§14.2-241 bản parent: ĐÃ CÓ (parent viết lượt 09:25 +07 06/12, 17 bullet (a)–(q) — đọc toàn văn ở dòng 283–317 agg-241 trước khi append §169). Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy).

## §8. Giao phẩm + bàn giao

- LIMITS này: `repo-1/docs/PHASE9_ROUND242_T01_LIMITS.md` (+ `.done` 0 B cùng thư mục).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round242-t01.txt` (NUL-delimited, chỉ file text: LIMITS + `.done` + GAP — 3 entry).
- Scratch: `hidden_files/round242-t01/` (goal hidden_files; script `selfcheck-postboot-242t01.sh` + `smoke/selfcheck-postboot-242t01-bootde6cc120.txt` — không stage, chỉ là bằng chứng đo).
- GAP sau lượt này: **1.745.240 B / `8e0c1d64…`, 3.114 dòng, tới §169** (§169 đã append dạng section đầy đủ lúc 02:44Z, dòng 3097; xem §4).

**Bàn giao cho T10-242 / parent:** boot #194 đã xác nhận 12/12 + **CELL KHỎE (lần đầu kể từ #189)** — provisioning 200 gói 01:38–01:45Z ngay đầu đời #194 (libgstreamer, plugins, libwebkitgtk); gst-plugin-scanner vẫn VANG là điểm thiếu duy nhất; marker đề xuất 130 → 131 (chỉ +#194; #189/#190 giữ làm khoảng trống đã biết); §169 ĐÃ APPEND theo §14.2-241 bản parent (số ADOPTED (q)-241: 14/46/46/33) + đính chính mốc gỡ marker DECODE 00:26:51Z (không viết lại §168); không reboot mới trong đợt 242 tính đến lúc nộp cờ; chuỗi reboot dừng ở lần 13. Không có số đếm batch/entry mới từ T01-242 (chỉ 1 file LIMITS + 1 GAP append — T10 đếm ở cấp aggregate).

## §9. Ghi chú (không phải vi phạm)

- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§3).
- `dmesg` bị chặn quyền trong VM — không dùng được làm nguồn survey; 12 nguồn còn lại đã đủ.
- Đồng hồ tường chạy NHANH ~33 s (theo (l)-235) — mọi so sánh mtime xuyên luồng mang độ bất định ~33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Riêng nguồn 8 (§1): starttime 2398 ticks → 01:38:11,98Z, lệch 0,77 s so với `stat /proc/1` 01:38:12,75Z (đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn. Riêng nguồn 7: PID1 ở +24,75 s sau btime (đợt 241: +17,72 s) — kernel init dài hơn, nhất quán với userspace 2,820 s (đợt 241: 1,848 s).
- E-247: parent đã CHẤP NHẬN ở (f)-241 — **GHÌM MỚI lần thứ 6 trên #194** (10 mẫu CEIL liên tiếp cả hai sampler, 01:52:20–02:01:20Z, load1 0,00–0,10, vẫn ghìm lúc freeze; kiểm lại 02:10:10Z balloon vẫn ở CEIL). Selfcheck lượt này 02:40:21Z ghi Balloon 4.558.084 kB — đã xả khỏi CEIL (6.443.824 kB); độ dài thật của lần ghìm + thời điểm xả thuộc T9-242 (daemon T9-241 vẫn chạy sau nộp cờ).
- Cell khỏe #194 KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media) — chỉ thay đổi kỳ vọng O8 (xem §2) và có thể thay đổi kết quả đo yên/kẹt (T4/T8-242 lưu ý khi so sánh với các đợt trên cell trần).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-242 (POSTBOOT #193/#194) và T01-242 (survey #194 — xong tại đây).

## §10. Lưu ý cho T10-242 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 242 KHÔNG tính #189).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **(m) #193 FINAL + ENOSPC #193/#194 thô → T2-242; Replay #193/#194 + pin #192/#193 FINAL → T5-242/T9-242; POSTBOOT #193/#194 → T56-242** (theo bàn giao (m)-241; POSTBOOT #193 = FAIL đã chốt ở (g)-241 — T56-242 xác nhận lại trên hồ sơ, không đo lại boot đã chết).
- **E-247 VẪN MỞ** (ghìm lần 6 trên #194 đã chốt ở (f)-241; T9-242 theo dõi tiếp trên #194 + kill daemon T9-241 pid 2773/2774/2775 trước khi khởi động sampler của mình).
- **yên #107 → T4-242; N2a lần 44 → P4-242; CA #73 = run 7b70952e → T7-242; playFalse hướng sửa (A) đã duyệt → P3/P4-242; tree-md5.txt cập nhật lên db710dee → T4-242.**
- **§169 ĐÃ APPEND** (xem §4) — T01-243 không cần append lại; nếu parent đính chính §14.2-241 sau này thì GAP §169 đính chính theo.
- **Cell khỏe #194:** T8-242 chạy O8/harness trên #194 KHÔNG cần debroot; nếu O8 WebKit PASS thì giả thuyết cell trần ↔ O8 FAIL mạnh lên 2/2 (khỏe PASS) vs 2/2 (trần FAIL); ghi rõ cell khỏe trong LIMITS T8-242 để parent đối chiếu.

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #194: 12/12 nguồn khớp (btime 1796521068 = 01:37:48Z, boot_id `de6cc120-…`); sống ~3.670 s lúc đo; KHÔNG reboot mới trong đợt 242; chuỗi reboot dừng ở lần thứ 13.
- Cell #194: **KHỎE — lần đầu kể từ #189** (lib 6/6 CÓ, GST 1.624 plugin / 269 .so, dpkg.log 1.519 dòng, apt 175/37; provisioning 200 gói 01:38–01:45Z ngay đầu đời #194; chỉ gst-plugin-scanner còn VANG).
- GAP: **§169 ĐÃ APPEND** lúc 02:44Z (sau khi parent viết §14.2-241 lượt 09:25 +07 06/12 — agg-241 73.372 B / `30bba8a5`, 17 bullet (a)–(q), ĐỢT SẠCH #25); GAP sau append: **1.745.240 B / `8e0c1d64…`, 3.114 dòng** (+22.480 B, +18 dòng, §169 ở dòng 3097); số ADOPTED (q)-241: 14/46/46/33; đính chính mốc gỡ marker DECODE 00:26:51Z (không viết lại §168).
- Marker đề xuất: **130 → 131** (chỉ +#194; #189/#190 giữ làm khoảng trống đã biết).
- Gate: (1) 02:41:25Z CLEAR; (2) 02:42:49Z CLEAR; (3) 02:44:08Z CLEAR. **T01-242: 0 lần ghi trong cửa W1/DECODE. 0 vi phạm gate tự báo.**
