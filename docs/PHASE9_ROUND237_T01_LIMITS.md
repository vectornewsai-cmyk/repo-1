# T01-237 — KHẢO SÁT BOOT #188 + TÁI DỰNG #187 + GAP §164/§165

**Đợt 237** (đợt thứ 47 theo hướng mới; Editing Core — Audio Mixer). Mở lượt cron 18:35 +07 05/12/2026 (run `8bdc2bf4-4576-4476-899f-70087e82053e`) trên boot #188.
**HẠN CỨNG 14:35:51Z 05/12/2026 (21:35:51 +07).** Nộp cờ 11:44Z (trước mục tiêu ~14:00Z).
Nền: aggregate-236 = 93.820 B / `414df610` (bản parent ĐÓNG LẠI, 17 bullet (a)–(q), pre-fill #38, tổng điền sẵn = 38, đợt sạch GIỮ 22, (q) parent-236 = 11); agg-234 = `006b7c5d`; agg-235 = `bb7c312c`; GAP = 1.668.249 B / `5f602483`, 3.031 dòng — tất cả đã xác minh trực tiếp trước khi làm việc (xem §7).

## §1. Survey boot #188 — 12/12 nguồn KHỚP

Boot hiện tại là **#188**: btime **1796469992 = 2026-12-05 11:26:32Z**, boot_id **`c46bc7b6-ea81-4391-a1fd-c8ac37e7e260`** — khớp brief parent (btime 1796469992, boot_id `c46bc7b6-…`). Reboot #187→#188 lúc 11:26:32Z, không lên kế hoạch, lần thứ 7 liên tiếp (xem §3); xảy ra giữa đợt 237 (sau khi đợt mở 11:35:51Z? — KHÔNG: reboot 11:26:32Z xảy ra TRƯỚC khi đợt 237 mở (11:35:51Z); đợt 237 chạy trên #188 suốt từ lúc mở).

| # | Nguồn | Giá trị quan sát (lúc đo 11:41–11:42Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796469992` | ✓ = 11:26:32Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `c46bc7b6-ea81-4391-a1fd-c8ac37e7e260` | ✓ |
| 3 | `uptime -s` | `2026-12-05 11:26:32` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 5 11:26` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 11:26:57 UTC | ✓ |
| 6 | `/proc/uptime` | 917,52 s lúc 11:41:49Z → tính ngược 11:26:31,48Z | ✓ (lệch 0,52 s, trong độ bất định đọc) |
| 7 | `stat /proc/1` | `2026-12-05 11:26:56.543941633 +0000` | ✓ (+24,54 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 2403 ticks = 24,03 s sau boot → 11:26:56,03Z | ✓ khớp nguồn 7 (lệch 0,51 s) |
| 9 | `systemd-analyze` | userspace 3,048 s; default.target sau 227 ms | ✓ (nhất quán với PID1 11:26:56Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Sat Dec 5 11:26 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Sat Dec 5 11:26:56 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-05T11:26:57+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG CÓ OUTPUT** (`read kernel buffer failed: Operation not permitted` — hạn chế quyền trong VM); không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu.

**Kết luận §1: boot #188 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Không có boot nào khác trong journal (chỉ idx 0 — journal volatile, không giữ boot cũ; không phải bằng chứng thiếu boot).

## §2. Tái dựng boot #187 (đã chết) — sống 7.006 s

**#187: btime 1796462986 = 2026-12-05 09:29:46Z, boot_id `d41699ba-d4d8-48df-bc43-8e76beb67bc0`** (theo (g)-236 — T10-236 xác minh trực tiếp qua `/proc/sys/kernel/random/boot_id` lúc 11:12:53Z, khi #187 còn sống). Chết 11:26:32Z (btime #188). **Sống 7.006 s** (1796469992 − 1796462986 = 7.006). Reboot #187→#188 KHÔNG lên kế hoạch, lần thứ 7 liên tiếp (xem §3).

**Nguồn còn tra được sau khi boot chết (hồ sơ đóng băng đợt 236):**
- (g)-236: btime + boot_id #187 (T10 xác minh trực tiếp lúc còn sống) + reboot #186→#187 lần thứ 6 liên tiếp.
- T8-236 LIMITS: harness 6/6 + O8 chạy trên #187 (10:45:59–11:01:53Z); F-236-T8-6 (O8 WebKit FAIL trên cell mới #187); F-236-T8-7 (reboot #186→#187, #186 sống 7.253 s).
- T9-236 LIMITS: E-247 ghìm 23 mẫu CEIL liên tiếp cả 2 sampler trên #187 (10:23:19–10:45:20Z, load1 0,07–0,18); n=82/sampler; RAM min 229.268 kB (#187 @10:27:19Z).
- T2-236: ENOSPC #187 thô 25 @09:59:18Z → 26 @10:00:18Z → 69 @10:50:19Z (FINAL → T2-237).
- (m)-236: POSTBOOT #187 KHÔNG TỒN TẠI trong đợt 236 → T56-237; survey #187 → T01-237 (chính lượt này).

**Nguồn KHÔNG tra được sau khi boot chết (volatile, chỉ giữ boot hiện tại):**
- journal (`journalctl --list-boots` chỉ idx 0 = #188; entry sớm nhất 11:26:57Z).
- `/var/log/wtmp` (`wtmp begins Sat Dec 5 11:26:56 2026` — chỉ #188); `last reboot` chỉ #188.
- `/proc/stat`, `/proc/1`, `/proc/sys/kernel/random/boot_id`, `uptime -s` — tất cả chỉ #188.
- `dmesg` — bị chặn quyền trong VM (cả khi boot còn sống).

**Kết luận §2: #187 tái dựng ĐẦY ĐỦ từ hồ sơ đóng băng (btime, boot_id, thời gian sống, bằng chứng đo đạc trên #187) — 0 mâu thuẫn giữa các nguồn còn tra được. Không có nguồn nào còn tra được mâu thuẫn với (g)-236.**

## §3. Chuỗi reboot không lên kế hoạch — xác minh lại: lần thứ 7 liên tiếp

Chuỗi đếm theo các (g)/(f) đã chốt trên đĩa (mỗi mốc đều đọc trực tiếp từ aggregate tương ứng):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #179→#180 | lần thứ 1 (ngầm — (g)-232 ghi #180→#181 là lần 2) | (g)-232 |
| #180→#181 lúc 09:43:00Z 04/12 | **lần thứ 2** | (g)-232 |
| #181→#182 | (không ghi số riêng; (g)-233 đếm tiếp) | — |
| #182→#183 lúc 00:48:35Z 05/12 | **lần thứ 3** | (g)-233 |
| #183→#184 lúc 02:55:35Z 05/12 | **lần thứ 4** | (g)-233 |
| #184→#185 lúc 05:18:34Z 05/12 | LOẠI KHỎI CHUỖI (xảy ra sau khi mọi cờ đã nộp, trước khi T10 đóng — (f)-235/(g)-236) | (f)-235, (g)-236 |
| #185→#186 lúc 07:28:53Z 05/12 | **lần thứ 5** | (f)-235, (g)-235 |
| #186→#187 lúc 09:29:46Z 05/12 | **lần thứ 6** | (g)-236 |
| **#187→#188 lúc 11:26:32Z 05/12** | **lần thứ 7** | **lượt này (§2)** |

**Kết luận §3: reboot #187→#188 là lần thứ 7 liên tiếp KHÔNG lên kế hoạch — khớp cách đếm (g)-236 (6 → 7).** Reboot xảy ra 11:26:32Z, TRƯỚC khi đợt 237 mở (11:35:51Z) — đợt 237 chạy trên #188 từ đầu, không reboot giữa đợt tính đến lúc nộp cờ.

## §4. GAP §164 + §165 — đã append

GAP trước append: 1.668.249 B / `5f602483`, 3.031 dòng (khớp brief). Đã append **§164** (tóm tắt đợt 235 theo §14.2-235 bản parent `bb7c312c`, 17 bullet (a)–(q)) + **§165** (tóm tắt đợt 236 theo §14.2-236 bản parent `414df610`, 17 bullet (a)–(q)), dạng section đầy đủ `## §164.` / `## §165.`, theo đúng định dạng các § trước. Đoạn văn §164 do T01-236 append (không có header section, cuối §163) GIỮ NGUYÊN làm bằng chứng — không sửa, không viết lại; §164 dạng section tại đây là bản tóm tắt đầy đủ theo §14.2 bản parent. Xem §164/§165 trong GAP sau khi append (md5/size mới ghi ở §8).

**Đính chính bắt buộc trong §164/§165 (theo (n)(5)-236, parent đã chấp nhận):** CA #67 là verdict của run `c1d8e8b8` (mở đợt 235); run `917d0ef6` mở đợt 236 nên verdict CA của nó là **CA #68 ở đợt 237** — KHÔNG phải CA #67. §164 bản đoạn văn của T01-236 ghi "T7-236 verdict run 917d0ef6 + CA #67?" là SAI ở phần gán số (đã được parent đính chính ở (n)(5)-236; ghi nhận, KHÔNG sửa GAP).

## §5. Marker — đề xuất 125 → 127 (cách đọc A)

Marker hiện tại: **125** (chốt ở (g)-236: 124 → 125 khi #186 đã khảo sát 12/12 nguồn khớp).

**Đề xuất: 125 → 127 (cách đọc A — đếm boot đã khảo sát).** Lập luận:
- #188 đã khảo sát 12/12 nguồn khớp trong lượt này (§1) → +1.
- #187 CHƯA TỪNG được đếm trong marker: #187 sinh 09:29:46Z trong đợt 236, SAU khi T01-236 survey #186 xong; marker 124 → 125 ở (g)-236 chỉ tính #186. #187 nay đã được tái dựng đầy đủ trong lượt này (§2): btime/boot_id do T10-236 xác minh trực tiếp lúc còn sống, cộng bằng chứng đo đạc độc lập của T8/T9/T2 trên #187 trong đợt 236 — tương đương một khảo sát đã xác minh, chỉ khác là tra từ hồ sơ đóng băng thay vì /proc trực tiếp.
- Tiền lệ (g)-233: marker 119 → 122 đếm cả 3 boot #181/#182/#183 — gồm các boot đã chết lúc parent đóng, miễn là đã khảo sát 12/12. Việc #187 đã chết không ngăn đếm, miễn là khảo sát đã xác minh.
- Do đó 2 boot được khảo sát/xác minh trong đợt 237 → 125 → 127.

**Phương án dự phòng (nếu parent chỉ tính khảo sát trực tiếp /proc lúc boot còn sống): 125 → 126** (chỉ #188); #187 khi đó giữ làm khoảng trống đã biết (tiền lệ #180 ở (g)-233: đã khảo sát lúc còn sống nhưng (f)-232 không tăng marker). **Parent quyết lúc đóng 237.**

## §6. Gate log — 0 vi phạm

Kiểm gate (7 marker: `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round237-t01/W1-ACTIVE`, `hidden_files/round237-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`, `repo-1/hidden_files/DECODE-MEASURING`) trước MỖI lần ghi:
- (1) 11:41:49Z — trước khi đọc/xác minh nền (không ghi) — CLEAR.
- (2) 11:42:43Z — trước khi ghi LIMITS này — CLEAR.
- (3) 11:44:03Z — trước khi append GAP §164/§165 — CLEAR.
- (4) 11:44:51Z — trước khi ghi `.done` + paths file (và cập nhật gate log này) — CLEAR.

**T01-237: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.**

## §7. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND234_LIMITS.md` | 61.789 B | `006b7c5d0fea58101591c6427a2ff814` | ✓ agg-234 bản parent |
| `docs/PHASE9_ROUND235_LIMITS.md` | 82.393 B | `bb7c312c69b5ca6697722fd68d8c6236` | ✓ agg-235 bản parent |
| `docs/PHASE9_ROUND236_LIMITS.md` | 93.820 B | `414df610787728e5f3afdb7cb9a29236` | ✓ agg-236 bản parent |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.668.249 B, 3.031 dòng | `5f6024830f438ed15fd4730a666af65d` | ✓ |

§14.2-235 bản parent: 17 bullet (a)–(q), dòng 294–324 agg-235. §14.2-236 bản parent: 17 bullet (a)–(q), dòng 730–~800 agg-236. Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền.

## §8. Giao phẩm + bàn giao

- LIMITS này: `repo-1/docs/PHASE9_ROUND237_T01_LIMITS.md` (+ `.done` 0 B cùng thư mục).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round237-t01.txt` (NUL-delimited, chỉ file text: LIMITS + `.done` + GAP).
- Scratch: `hidden_files/round237-t01/` (không có file scratch cần stage).
- GAP sau append §164 + §165: xem md5/size mới ở §11 (cập nhật sau khi append).

**Bàn giao cho T10-237 / parent:** boot #188 đã xác nhận 12/12; #187 tái dựng đầy đủ (sống 7.006 s, reboot lần 7 liên tiếp); marker đề xuất 125 → 127 (cách đọc A, dự phòng 126); §164 + §165 đã append dạng section đầy đủ. Không có số đếm batch/entry mới từ T01-237 (chỉ 1 file LIMITS + 1 GAP append — T10 đếm ở cấp aggregate).

## §9. Ghi chú (không phải vi phạm)

- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ tái dựng #187.
- `dmesg` bị chặn quyền trong VM — không dùng được làm nguồn survey; 12 nguồn còn lại đã đủ.
- Đồng hồ tường chạy NHANH ~33 s (theo (l)-235) — mọi so sánh mtime xuyên luồng mang độ bất định ~33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Riêng nguồn 6 (§1): lệch 0,52 s nằm trong độ bất định đọc, không phải do đồng hồ nhanh.
- Reboot #187→#188 xảy ra trước khi đợt 237 mở — khác các đợt 235/236 (reboot giữa đợt). Không có bằng chứng nào cho thấy reboot này liên quan đến công việc của đợt 237.

## §10. Lưu ý cho T10-237 + parent

- **CA #68:** run `917d0ef6` (mở đợt 236) chờ verdict CA ở đợt 237 — CA #67 đã chốt là verdict run `c1d8e8b8` (mở đợt 235), KHÔNG TÍNH. T7-237 xác minh muse.db độc lập, đừng lấy số CA từ §164 bản đoạn văn của T01-236.
- **POSTBOOT #187 → T56-237; (m) #187 thô → T7-237; (m) #186 FINAL + ENOSPC #186 FINAL + ENOSPC #187 thô → T2-237; Replay #186 → T5-237** (theo (m)-236).
- **E-247 đã MỞ LẠI** (ghìm lần 5 trên #187) → T9-237 theo dõi trên #188.
- **F-236-T8-6** (O8 WebKit FAIL trên #187) → T8-237 điều tra sâu; **F-236-P1-1** (`stepOf`) → P1-237.
- §164 bản đoạn văn của T01-236 (cuối §163, không header) + các mục ĐÍNH CHÍNH §163/§164 trong GAP giữ nguyên làm bằng chứng — T01-237 không sửa nội dung § nào khác ngoài việc append §164/§165 dạng section đầy đủ.

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #188: 12/12 nguồn khớp (btime 1796469992 = 11:26:32Z, boot_id `c46bc7b6-…`).
- Boot #187: tái dựng đầy đủ (btime 1796462986 = 09:29:46Z, boot_id `d41699ba-…`, sống 7.006 s, reboot lần 7 liên tiếp).
- GAP: §164 (đợt 235) + §165 (đợt 236) đã append dạng section đầy đủ theo §14.2 bản parent.
- Marker đề xuất: 125 → 127 (cách đọc A); dự phòng 126.
- GAP sau append §164 + §165: **1.692.759 B / `dec055a51822bf921179c9d9dba45a15`**, 3.057 dòng (từ 1.668.249 B / `5f602483`, 3.031 dòng; append lúc 11:44:03Z, gate CLEAR; §164 ở dòng 3033, §165 ở dòng 3046; +24.510 B, +26 dòng).
- Gate: (1) 11:41:49Z CLEAR; (2) 11:42:43Z CLEAR; (3) 11:44:03Z CLEAR; (4) 11:44:51Z CLEAR. **T01-237: 0 lần ghi trong cửa W1/DECODE. 0 vi phạm gate tự báo.**
