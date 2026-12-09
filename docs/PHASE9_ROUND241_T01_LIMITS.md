# T01-241 — KHẢO SÁT BOOT #193 + TÁI DỰNG #192 + GAP §168 (ĐÃ APPEND)

**Đợt 241** (đợt thứ 49 thực chạy theo hướng mới; số thứ tự 241 — đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 06:35 +07 06/12/2026 (23:35:51Z 05/12).
**HẠN CỜ ~02:00Z 06/12/2026; HẠN CỨNG 02:35:51Z 06/12/2026 (09:35:51 +07).** Nộp cờ ~00:52Z (trước mục tiêu ~02:00Z) — §168 đã append sau khi parent viết §14.2-240 (xem §4).
Nền lúc mở lượt: aggregate-240 `c727609c` (57.457 B, 292 dòng; §14.2 TRỐNG — parent đang đóng trong main chat); parent viết §14.2 lúc 00:36:56Z → aggregate-240 `f22e49f2` (85.735 B, 325 dòng, 17 bullet (a)–(q), **ĐỢT SẠCH #24**, tổng điền sẵn GIỮ 38, (q) parent-240 = 15); agg-237 `53e243bd` (98.487 B, 811 dòng, 17 bullet (a)–(q), parent đóng, ĐỢT SẠCH #23, tổng điền sẵn GIỮ 38, (q) parent-237 = 13); agg-236 `414df610`; agg-235 `bb7c312c`; agg-234 `006b7c5d`; GAP `74420718` trước append (1.707.830 B, 3.078 dòng, tới §167) — tất cả đã xác minh trực tiếp trước khi làm việc (xem §7).

## §1. Survey boot #193 — 12/12 nguồn KHỚP

Boot hiện tại là **#193**: btime **1796513794 = 2026-12-05 23:36:34Z**, boot_id **`08813499-8b50-4d93-9c66-53719ca7cbf2`** — khớp brief parent. Reboot #192→#193 lúc 23:36:34Z, không lên kế hoạch, lần thứ 12 liên tiếp (xem §3); xảy ra 43 s SAU khi đợt 241 mở (23:35:51Z) — đợt 241 chạy trên #193 gần như từ đầu.

| # | Nguồn | Giá trị quan sát (lúc đo 23:42–23:44Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796513794` | ✓ = 23:36:34Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `08813499-8b50-4d93-9c66-53719ca7cbf2` | ✓ |
| 3 | `uptime -s` | `2026-12-05 23:36:34` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 5 23:36` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 23:36:51 UTC | ✓ |
| 6 | `/proc/uptime` | 346,45 s lúc 23:42:20Z → tính ngược 23:36:33,55Z; 379,44 s lúc 23:42:53Z → 23:36:33,56Z; 384,45 s lúc 23:42:58Z → 23:36:33,55Z | ✓ (lệch ≤0,45 s, trong độ bất định đọc) |
| 7 | `stat /proc/1` | `2026-12-05 23:36:51.724737192 +0000` | ✓ (+17,72 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1741 ticks = 17,41 s sau boot → 23:36:51,41Z | ✓ khớp nguồn 7 (lệch 0,31 s — xem §9) |
| 9 | `systemd-analyze` | userspace 1,848 s; default.target sau 110 ms | ✓ (nhất quán với PID1 23:36:51Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Sat Dec 5 23:36 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Sat Dec 5 23:36:51 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-05T23:36:51+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG CÓ OUTPUT** (`read kernel buffer failed: Operation not permitted` — hạn chế quyền trong VM); không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu.

**Kết luận §1: boot #193 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Không có boot nào khác trong journal (chỉ idx 0 — journal volatile, không giữ boot cũ; không phải bằng chứng thiếu boot).

**Cell-health #193 (selfcheck, 23:44:34Z — cùng thủ tục T8-240): CELL TRẦN** như #192/#187: lib 6/6 THIẾU (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7 — tất cả THIẾU); GST hệ thống 0 plugin, gst-inspect-1.0 VANG, gst-plugin-scanner VANG, plugin dir 0 .so; dpkg.log 2 dòng; apt cache 0 .deb, lists 5; Balloon 3.624.880 kB, avail 2.789 MB (lúc đo); `journalctl -k` không entry. Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot`, 269 plugin GST) + Playwright browsers còn nguyên (chromium-1254, webkit-2388, firefox-1572, ffmpeg) + vite bin OK → harness WebKit chạy NHỜ debroot (tiền lệ F-197-T8-1 trên #187, F-240-T8-2 trên #192). Chi tiết đầy đủ: `hidden_files/round241-t01/smoke/selfcheck-postboot-241t01-boot08813499.txt`. **Hệ quả cho T8-241:** tương quan cell trần ↔ O8 WebKit FAIL đang 2/2 (#187, #192) vs 1/1 PASS trên cell khỏe (#189) — #193 trần nên O8 WebKit trên #193 là phép thử thứ 3 của giả thuyết này.

## §2. Tái dựng boot #192 (đã chết) — sống 7.321 s — TÁI DỰNG MẠNH

**#192: btime 1796506473 = 2026-12-05 21:34:33Z, boot_id `1dfd773f-9817-4575-93ec-6f84d5c759b1`** (T10-240 kiểm trực tiếp `uptime -s` + `/proc/sys/kernel/random/boot_id` lúc #192 còn sống, ghi tại agg-240 dòng 5; nhật ký ngày 2026-12-06.md dòng 27 + dòng 36 xác nhận lại). Chết 23:36:34Z (btime #193). **Sống 7.321 s** (1796513794 − 1796506473 = 7.321; 21:34:33Z → 23:36:34Z). Reboot #191→#192 KHÔNG lên kế hoạch, lần thứ 11 liên tiếp, GIỮA đợt 240 (xem §3).

**Bằng chứng đo đạc TRÊN #192 (đầy đủ — khác hẳn tái dựng mỏng của #190):**
- **Harness T8 6/6 ĐẠT trên #192** (21:42:02–21:58:07Z, tất cả exit 0, live_diags=0, 0 FAIL; WebKit 84l10/85m4/86n2-hb128 + Chromium 84l10/85m4/86n2-hb128) — agg-240 dòng 176.
- **O8 trên #192 — WebKit FAIL ×2, Chromium 21/21 PASS** (O8 DONE 22:00:05Z; WebKit S0 PASS → S1 FAIL "không đo được rect checkbox tự tạo proxy" → `page.setInputFiles: Target crashed`, cả 2 attempt y hệt; chuỗi O8 1 → 0) — agg-240 dòng 177.
- **E-247: 3 mẫu CEIL rời rạc trên #192** (22:41:26Z, 22:45:26Z, 22:47:26Z; load1 0,23 / 0,15 / 0,03 — máy nhàn; mỗi lần chạm trần xong balloon xả về đúng SAG−1 kB (6.247.216) trong ~1 phút; 46/84 mẫu #192 có bal ≥ 6M) — đề xuất GHÌM MỚI lần thứ 6, parent quyết — agg-240 dòng 122.
- **ENOSPC #192 thô: 1 @21:38:59Z → 9 @22:00:20Z → 9 @23:00:02Z** (0 tăng trong 60 phút cuối; FINAL → T2-241) — agg-240 dòng 130.
- **B2 #49: 25 spike trên #192** (tổng đợt 253; #191: 228); 0 spike sau 21:47:44Z (máy nhàn) — agg-240 dòng 127.
- **RAM min đợt 240 = 327.708 kB** (main, #192 @22:50:26Z, bal 6.407.988, load1 0,03); kỷ lục 196.692 kB VẪN GIỮ — agg-240 dòng 129.
- **Đồng hồ kfvol case B trên #192 mới reboot: 0,99–1,00×** (lần 1 endCt 7,94/8,00 s wall; lần 2 7,91/7,89 s) — bằng chứng đối chứng cho F-227-P2-2 — agg-240 dòng 39 + P2-240 §6.20.
- **Cell trần:** lib 6/6 THIẾU, GST hệ thống 0 plugin, gst-inspect VANG, dpkg.log 2 dòng, Balloon 3.286.760 kB (selfcheck T8-240 21:41:12Z) — agg-240 dòng 185.
- **Reboot giết 4 daemon T9** (relaunch 21:38:24–21:38:59Z, gate sạch); /tmp bị xóa (P1 mất 6 log stdout; P2 mất bằng chứng watcher lần 1 — cả hai đã chạy lại/đính chính) — agg-240 dòng 19/132.

**Nguồn còn tra được sau khi boot chết (hồ sơ đóng băng):**
- agg-240 (57.457 B / `c727609c`, T10-240 đóng 23:17:51Z): dòng 5 (btime/boot_id #192, T10 kiểm trực tiếp), dòng 101 (#191 UNDETERMINED — journal #191 ĐÃ MẤT, `journalctl --list-boots` 21:45:22Z chỉ còn #192), dòng 122/127/129/130/132/176/177/179/182/183/185/216/229/231 (mọi số đo trên #192, xem trên).
- P1-240/P2-240/T8-240/T9-240 LIMITS: btime #192 1796506473 + boot_id `1dfd773f-…` khớp từng số qua T01/T2/T4/T56/P1/P2/P4/T8 + T10 kiểm trực tiếp (agg-240 dòng 216).
- Nhật ký ngày 2026-12-06.md dòng 27 (reboot #191→#192 21:34:33Z, lần 11; #191 sống 4.134 s) + dòng 36 (prep agent parent kiểm lại: boot #192 `uptime -s` = 2026-12-05 21:34:33, boot_id `1dfd773f-…`) + dòng 46 (reboot #192→#193 23:36:34Z, lần 12; #192 sống 7.321 s).
- Build-loop-log: mục reboot giữa đợt 240 (worker, 21:36Z) + mục T10 đóng sổ 240 (run fd0e55a1) — khớp từng số.

**Giới hạn tái dựng (ghi rõ, không giấu):**
- Journal/wtmp/`last reboot`/`/proc/*` hiện tại chỉ còn #193 — không tra lại được journal #192 (đã mất theo reboot, như journal #191 đã mất trước đó).
- POSTBOOT #192 CHƯA TỒN TẠI trong đợt 240 (thuộc T56-241 theo bàn giao; T8-240 dùng thay thế chuẩn F-240-T8-1: harness 6/6 trên chính #192 + selfcheck-postboot #192).
- ENOSPC #192 FINAL + (m) #189 FINAL → T2-241 (theo bàn giao T10-240); pin #191 + Replay #192 + POSTBOOT #192 → T5-241/T56-241.
- NHƯNG: tái dựng #192 MẠNH HƠN NHIỀU so với #190 (chỉ có tiền tố boot_id + phép trừ btime, 0 bằng chứng đo — T01-240 §2): #192 có btime + boot_id ĐẦY ĐỦ do T10 kiểm trực tiếp lúc còn sống, cộng bằng chứng đo đạc độc lập của T8/T9/T2/P2 trên chính #192 trong đợt 240. Mức này tương đương hoặc mạnh hơn tái dựng #187 ở đợt 237 (đã được tính vào marker 125 → 127 ở (g)-237).

**Kết luận §2: #192 tái dựng ĐẦY ĐỦ từ hồ sơ đóng băng (btime, boot_id đầy đủ, thời gian sống, bằng chứng đo đạc trên #192) — 0 mâu thuẫn giữa các nguồn còn tra được. Parent quyết có tính #192 vào marker không (xem §5).**

## §3. Chuỗi reboot không lên kế hoạch — xác minh lại: lần thứ 12 liên tiếp

Chuỗi đếm theo các (g)/(f) đã chốt trên đĩa (mỗi mốc đều đọc trực tiếp từ aggregate hoặc nhật ký parent tương ứng):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #187→#188 lúc 11:26:32Z 05/12 | **lần thứ 7** | (g)-237 |
| #188→#189 lúc 13:25:42Z 05/12 (giữa đợt 237) | **lần thứ 8** | (g)-237 |
| #189→#190 lúc 17:34:42Z 05/12 | **lần thứ 9** | nhật ký 2026-12-06.md dòng 6 (parent xác minh trực tiếp) |
| #190→#191 lúc 20:25:39Z 05/12 | **lần thứ 10** | nhật ký 2026-12-06.md dòng 21; build-loop-log dòng 12084 |
| **#191→#192 lúc 21:34:33Z 05/12 (GIỮA đợt 240)** | **lần thứ 11** | agg-240 dòng 5/19; nhật ký dòng 27 |
| **#192→#193 lúc 23:36:34Z 05/12 (SAU khi T10-240 đóng 23:17:51Z; 43 s sau khi đợt 241 mở 23:35:51Z)** | **lần thứ 12** | nhật ký dòng 46; build-loop-log mục mở đợt 241; survey lượt này (§1) |

#191 sống 4.134 s (20:25:39Z → 21:34:33Z) — NGẮN NHẤT trong chuỗi (agg-240 dòng 132). #192 sống 7.321 s (21:34:33Z → 23:36:34Z).

**Kết luận §3: reboot #192→#193 là lần thứ 12 liên tiếp KHÔNG lên kế hoạch — khớp cách đếm (g)-237 (8 → 9 → 10 → 11 → 12).** Reboot xảy ra 23:36:34Z, SAU khi T10-240 đóng (23:17:51Z) và 43 s SAU khi đợt 241 mở (23:35:51Z) — đợt 241 chạy trên #193 gần như từ đầu, không reboot giữa đợt tính đến lúc nộp cờ. Không có bằng chứng nào cho thấy reboot này liên quan đến công việc của đợt 241 (chưa có luồng nào chạy đo lúc đó — lượt mở vừa spawn).

## §4. GAP §168 — ĐÃ APPEND (sau khi parent viết §14.2-240)

**§14.2-240 ĐÃ CÓ trên đĩa lúc checkpoint 00:47:25Z.** Aggregate-240: 85.735 B / `f22e49f2`, 325 dòng (từ 57.457 B / `c727609c`, 292 dòng lúc T10 đóng 23:17:51Z), mtime 00:36:56Z, 17 bullet (a)–(q). Parent viết trong main chat (lượt 06:37 +07 06/12; swap hoãn ~46 phút vì DECODE-MEASURING của đợt 241 — P3-241 đo longA, marker 23:50:48Z → gỡ 00:36:40Z — parent chờ marker gỡ rồi gate-check lại VẮNG mới swap, đúng luật (i)-230). T01-241 kiểm lại agg-240 trên đĩa trước khi append (gate CLEAR — xem §6) rồi append §168 lúc 00:48Z.

**Nội dung §168 đã append:** tóm tắt đợt 240 theo §14.2-240 bản parent + số đếm **ADOPTED của parent (q)-240: đợt 240 = 13/32/31/28**; lũy kế 111–240 = **1.390/4.256/3.831/3.624**; chờ push 204–240 = **453/2.328/2.248/2.217**; tổng 1–240 = **2.038/10.126/6.607/6.607**; chuỗi khớp (q): parent-237 = 13, T10-240 = 14, parent-240 = 15. **LƯU Ý SỐ ĐẾM:** brief lượt này ghi số T10-240 (13/32/32/29; 1.390/4.256/3.832/3.625; 453/2.328/2.249/2.218) — đó là số PLAIN của T10; **parent KHÔNG nhận số PLAIN này**, parent nhận số ADOPTED (31/28) — chênh lệch đúng 1 đường dẫn / 1 mới: **entry hỏng của T2** (loại trừ thứ 5, MỚI đợt này — 1 entry NUL = dòng log gate + newline thật + đường dẫn LIMITS; loại khỏi paths/new theo lệ r228). §168 dùng số ADOPTED của parent. Dạng section đầy đủ `## §168.` (dòng 3080), theo đúng định dạng các § trước. **Nguồn duy nhất: §14.2-240 bản parent THẬT + số đếm ADOPTED của parent — KHÔNG trích narrative giả, KHÔNG tự phán đợt sạch/pre-fill.**

**GAP sau append §168: 1.722.760 B / `09cc6649bb0bcc3f61651c0e49d5aa55`, 3.096 dòng** (từ 1.707.830 B / `74420718`, 3.078 dòng; +14.930 B, +18 dòng; append lúc 00:48Z, gate CLEAR).

## §5. Marker — đề xuất 128 → 130 (cách đọc A)

Marker hiện tại: **128** (chốt ở (g)-240: 127 → 128 — parent CHẤP NHẬN đề xuất của prep, **KHÔNG nhận đề xuất 127 → 129 của T01-240**: #190 tái dựng MỎNG HƠN #189 (chỉ tiền tố boot_id, 0 bằng chứng đo trên #190, 238/239 mất lượt) nên KHÔNG đủ chuẩn; chỉ #191 (khảo sát 12/12 nguồn khớp) được tính. #189 vẫn chưa được tính — T01-238 không tồn tại).
**Đề xuất của lượt này — 128 → 130 (cách đọc A).** Lập luận:
- #193 đã khảo sát 12/12 nguồn khớp trong lượt này (§1) → +1.
- #192 đã được xác minh btime + boot_id ĐẦY ĐỦ trực tiếp bởi T10 lúc còn sống (agg-240 dòng 5) + bằng chứng đo đạc độc lập của T8/T9/T2/P2 trên chính #192 trong đợt 240 (§2) → +1. Mức tái dựng này MẠNH HƠN #190 (chỉ tiền tố boot_id, 0 bằng chứng đo) và tương đương #187 (đã được tính ở (g)-237).
- Tiền lệ (g)-233: marker 119 → 122 đếm cả 3 boot #181/#182/#183 — gồm các boot đã chết lúc parent đóng, miễn là đã khảo sát; tiền lệ (g)-237: #187 tái dựng từ hồ sơ đóng băng vẫn được tính.
- Do đó 2 boot được khảo sát/xác minh trong đợt 241 → 128 → 130.

**#190 giữ làm khoảng trống đã biết** (tiền lệ #180 ở (g)-233; #189 cũng vẫn chưa được tính). **Parent quyết lúc đóng 241 (cho #192/#193).**

**Caveat bắt buộc (parent cân nhắc khi quyết):** nếu parent áp chuẩn chặt như #187 (cần bằng chứng đo độc lập) thì #192 ĐỦ chuẩn (harness 6/6 + O8 + ENOSPC + E-247 + B2 + RAM min đều đo trên #192); #193 đủ chuẩn 12/12 trực tiếp. Không có caveat nào về độ mạnh tái dựng của #192/#193.

## §6. Gate log — 0 vi phạm

Kiểm gate (7 marker: `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round241-t01/W1-ACTIVE`, `hidden_files/round241-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`, `repo-1/hidden_files/DECODE-MEASURING`) trước MỖI lần ghi:
- (1) 23:44:23Z — trước khi ghi scratch/selfcheck — CLEAR.
- (2) 23:45:31Z — trước khi ghi LIMITS này — CLEAR.
- (3) 00:48:18Z — trước khi append GAP §168 — CLEAR.
- (4) 00:52:37Z — trước khi ghi `.done` + paths file — CLEAR.

**T01-241: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.**

## §7. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND234_LIMITS.md` | 61.789 B | `006b7c5d…` | ✓ agg-234 bản parent |
| `docs/PHASE9_ROUND235_LIMITS.md` | 82.393 B | `bb7c312c…` | ✓ agg-235 bản parent |
| `docs/PHASE9_ROUND236_LIMITS.md` | 93.820 B | `414df610…` | ✓ agg-236 bản parent |
| `docs/PHASE9_ROUND237_LIMITS.md` | 98.487 B, 811 dòng | `53e243bd…` | ✓ agg-237 bản parent, 17 bullet (a)–(q) |
| `docs/PHASE9_ROUND240_LIMITS.md` | 57.457 B → 85.735 B, 292 → 325 dòng | `c727609c…` → `f22e49f2…` | ✓ agg-240: §14.2 TRỐNG lúc mở lượt, parent viết 00:36:56Z (17 bullet (a)–(q), ĐỢT SẠCH #24) |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.707.830 B, 3.078 dòng | `744207185bd9e69a1de02f709e7e8851` | ✓ tới §167 |

§14.2-240 bản parent: ĐÃ CÓ (parent viết 00:36:56Z, 17 bullet (a)–(q) — đọc toàn văn ở dòng 291–325 agg-240 trước khi append §168). Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên).

## §8. Giao phẩm + bàn giao

- LIMITS này: `repo-1/docs/PHASE9_ROUND241_T01_LIMITS.md` (+ `.done` 0 B cùng thư mục).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round241-t01.txt` (NUL-delimited, chỉ file text: LIMITS + `.done` + GAP — 3 entry).
- Scratch: `hidden_files/round241-t01/` (selfcheck cell #193: `smoke/selfcheck-postboot-241t01-boot08813499.txt` — không stage, chỉ là bằng chứng đo).
- GAP sau lượt này: **1.722.760 B / `09cc6649bb0bcc3f61651c0e49d5aa55`, 3.096 dòng, tới §168** (§168 đã append dạng section đầy đủ lúc 00:48Z, dòng 3080; xem §4).

**Bàn giao cho T10-241 / parent:** boot #193 đã xác nhận 12/12 + CELL TRẦN (như #192/#187); #192 tái dựng ĐẦY ĐỦ (btime 1796506473, boot_id `1dfd773f-…` đầy đủ, sống 7.321 s, reboot lần 11 → 12 liên tiếp, bằng chứng đo đầy đủ trên #192); marker đề xuất 128 → 130 (cách đọc A; #189 vẫn chưa được tính; #190 giữ làm khoảng trống đã biết); §168 ĐÃ APPEND theo §14.2-240 bản parent (số ADOPTED (q)-240: 13/32/31/28). Không có số đếm batch/entry mới từ T01-241 (chỉ 1 file LIMITS + 1 GAP append — T10 đếm ở cấp aggregate).

## §9. Ghi chú (không phải vi phạm)

- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ tái dựng #192 (mức MẠNH — xem §2).
- `dmesg` bị chặn quyền trong VM — không dùng được làm nguồn survey; 12 nguồn còn lại đã đủ.
- Đồng hồ tường chạy NHANH ~33 s (theo (l)-235) — mọi so sánh mtime xuyên luồng mang độ bất định ~33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Riêng nguồn 8 (§1): starttime 1741 ticks → 23:36:51,41Z, lệch 0,31 s so với `stat /proc/1` 23:36:51,72Z (đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn.
- Reboot #192→#193 xảy ra 43 s sau khi đợt 241 mở — giống đợt 237/240 (reboot TRƯỚC/SAU sát lúc mở, không giữa lúc đo chính), khác đợt 240 (reboot #191→#192 GIỮA đợt). Không có bằng chứng nào cho thấy reboot này liên quan đến công việc của đợt 241.
- #193 là CELL TRẦN — T8-241 chạy harness/O8 trên #193 cần debroot (269 plugin GST còn nguyên) như #192; O8 WebKit trên #193 là phép thử thứ 3 của giả thuyết cell trần ↔ O8 FAIL (đang 2/2 FAIL trên trần vs 1/1 PASS trên khỏe).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-241 (POSTBOOT #191/#192/#193) và T01-241 (survey #192/#193 — xong tại đây).

## §10. Lưu ý cho T10-241 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 241 KHÔNG tính #189).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính).
- **(m) #189 FINAL + ENOSPC #192 thô → T2-241; pin #191 + Replay #192 + POSTBOOT #192 → T5-241/T56-241** (theo bàn giao T10-240; POSTBOOT #193 cũng thuộc T56-241).
- **E-247 VẪN MỞ** (ghìm lần 6 trên #192 là ĐỀ XUẤT — parent quyết có tính 3 mẫu CEIL rời rạc là một lần ghìm không; T9-241 theo dõi trên #193).
- **yên #106 → T4-241; N2a lần 43 → P4-241; CA #72 (run fd0e55a1) + OUTAGE cửa sổ reboot #192→#193 → T7-241; O8 trên #193 → T8-241.**
- **§168 ĐÃ APPEND** (xem §4) — T01-242 không cần append lại; nếu parent đính chính §14.2-240 sau này thì GAP §168 đính chính theo.
- **Khiếm khuyết nộp cờ của T9-240** (sửa trước khi push — T9-241 xử lý theo bàn giao đợt 241): `.done` sai tên (`PHASE9_ROUND240_T9_LIMITS.done` thay vì `PHASE9_ROUND240_T9_LIMITS.md.done`) + paths file thừa tiền tố `repo-1/` — T10-240 đã ghi rõ, T01-241 không tự sửa file của luồng khác.

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #193: 12/12 nguồn khớp (btime 1796513794 = 23:36:34Z, boot_id `08813499-…`); CELL TRẦN (lib 6/6 THIẾU, GST 0, dpkg.log 2 dòng, Balloon 3.624.880 kB; debroot 269 plugin + Playwright + vite còn nguyên).
- Boot #192: tái dựng ĐẦY ĐỦ (btime 1796506473 = 21:34:33Z, boot_id `1dfd773f-…` đầy đủ, sống 7.321 s, reboot lần 11 → 12 liên tiếp — bằng chứng đo đầy đủ trên #192: harness 6/6, O8 WebKit FAIL ×2 / Chromium 21/21, E-247 3 CEIL rời rạc, ENOSPC 1→9, B2 25 spike, RAM min 327.708 kB).
- GAP: **§168 ĐÃ APPEND** lúc 00:48Z (sau khi parent viết §14.2-240 00:36:56Z — agg-240 85.735 B / `f22e49f2`, 17 bullet (a)–(q), ĐỢT SẠCH #24); GAP sau append: **1.722.760 B / `09cc6649bb0bcc3f61651c0e49d5aa55`, 3.096 dòng**, §168 ở dòng 3080 (+14.930 B, +18 dòng; số ADOPTED (q)-240: 13/32/31/28).
- Marker đề xuất: **128 → 130** (cách đọc A — parent đã chốt 127 → 128 ở (g)-240, KHÔNG nhận đề xuất 127 → 129 của T01-240); #189 vẫn chưa được tính; #190 giữ làm khoảng trống đã biết.
- Gate: (1) 23:44:23Z CLEAR; (2) 23:45:31Z CLEAR; (3) 00:48:18Z CLEAR; (4) 00:52:37Z CLEAR. **T01-241: 0 lần ghi trong cửa W1/DECODE. 0 vi phạm gate tự báo.**
