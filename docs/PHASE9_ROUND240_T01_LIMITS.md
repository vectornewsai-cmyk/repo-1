# T01-240 — KHẢO SÁT BOOT #191 + TÁI DỰNG #190 + GAP §166/§167

**Đợt 240** (đợt thứ 48 thực chạy theo hướng mới; số thứ tự 240 — đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 03:35 +07 06/12/2026 (run `fd0e55a1-38cc-420c-8f63-7d4b3b00a075`).
**HẠN CỨNG 23:35:51Z 06/12/2026 (06:35:51 +07).** Nộp cờ ~20:45Z (trước mục tiêu ~23:00Z).
Nền: aggregate-231 `2b4fdcbf`, agg-232 `cfb24880`, agg-233 `e2b8822a`, agg-234 `006b7c5d`, agg-235 `bb7c312c` (bản parent), agg-236 `414df610` (bản parent, 17 bullet), agg-237 `53e243bd` (98.487 B, 811 dòng, 17 bullet (a)–(q), parent đóng, ĐỢT SẠCH #23, tổng điền sẵn GIỮ 38, (q) parent-237 = 13); GAP `dec055a5` (1.692.759 B, 3.057 dòng, tới §165) — tất cả đã xác minh trực tiếp trước khi làm việc (xem §7).

## §1. Survey boot #191 — 12/12 nguồn KHỚP

Boot hiện tại là **#191**: btime **1796502339 = 2026-12-05 20:25:39Z**, boot_id **`360415f3-bbac-4cfc-bccf-27a701b07ad0`** — khớp brief parent. Reboot #190→#191 lúc 20:25:39Z, không lên kế hoạch, lần thứ 10 liên tiếp (xem §3); xảy ra TRƯỚC khi đợt 240 mở (20:35:51Z); đợt 240 chạy trên #191 suốt từ lúc mở.

| # | Nguồn | Giá trị quan sát (lúc đo 20:41–20:42Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796502339` | ✓ = 20:25:39Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `360415f3-bbac-4cfc-bccf-27a701b07ad0` | ✓ |
| 3 | `uptime -s` | `2026-12-05 20:25:39` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 5 20:25` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 20:25:56 UTC | ✓ |
| 6 | `/proc/uptime` | 978,59 s lúc 20:41:58Z → tính ngược 20:25:39,41Z; 987,94 s lúc 20:42:07Z → 20:25:39,06Z | ✓ (lệch ≤0,41 s, trong độ bất định đọc) |
| 7 | `stat /proc/1` | `2026-12-05 20:25:56.231337314 +0000` | ✓ (+17,23 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1638 ticks = 16,38 s sau boot → 20:25:55,38Z | ✓ khớp nguồn 7 (lệch 0,85 s — xem §9) |
| 9 | `systemd-analyze` | userspace 1,912 s; default.target sau 121 ms | ✓ (nhất quán với PID1 20:25:56Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Sat Dec 5 20:25 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Sat Dec 5 20:25:56 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-05T20:25:56+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG CÓ OUTPUT** (`read kernel buffer failed: Operation not permitted` — hạn chế quyền trong VM); không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu.

**Kết luận §1: boot #191 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Không có boot nào khác trong journal (chỉ idx 0 — journal volatile, không giữ boot cũ; không phải bằng chứng thiếu boot).

## §2. Tái dựng boot #190 (đã chết) — sống 10.257 s

**#190: btime 1796492082 = 2026-12-05 17:34:42Z, boot_id `5bfb02f8-…`** (parent kiểm `uptime -s` + boot_id trực tiếp trong lượt cron 00:35 +07 06/12, ghi tại nhật ký ngày 2026-12-06.md dòng 6). Chết 20:25:39Z (btime #191). **Sống 10.257 s** (1796502339 − 1796492082 = 10.257). Reboot #189→#190 KHÔNG lên kế hoạch, lần thứ 9 liên tiếp (xem §3).

**Nguồn còn tra được sau khi boot chết (hồ sơ đóng băng):**
- Nhật ký ngày 2026-12-06.md dòng 6: btime + boot_id (tiền tố) #190, reboot lần 9 — parent xác minh trực tiếp lúc #190 còn sống.
- Nhật ký ngày 2026-12-06.md dòng 21 + build-loop-log dòng 12084: #191 MỚI (btime 1796502339, boot_id `360415f3-…`), reboot #190→#191 lần thứ 10, **#190 sống 10.257 s** — khớp phép trừ btime của lượt này.
- (g)-237: #189 MỚI (btime 1796477142, boot_id `f81f02ed-…` — T10-237 xác minh trực tiếp 14:07:15Z); #189 sống 14.940 s (1796492082 − 1796477142 = 14.940; 13:25:42Z → 17:34:42Z).
- (m)-237 + build-loop-log dòng 12087 (bàn giao chính đợt 240): POSTBOOT #188/#189/#190 + survey #190/#191 → T56; survey #190/#191 + GAP §166/§167 → T01 (chính lượt này).

**Giới hạn tái dựng (ghi rõ, không giấu):**
- Chỉ có **tiền tố boot_id** `5bfb02f8-…` trên đĩa — full boot_id #190 không còn tra được (journal/wtmp chỉ giữ #191).
- **KHÔNG có bằng chứng đo đạc nào trên #190**: đợt 238 + 239 đều mất lượt (0 file, 0 luồng chạy — xem §167), nên không có harness/O8/yên/ENOSPC/replay nào chạy trên #190. #190 chỉ được xác minh qua btime/boot_id trực tiếp của parent + phép trừ btime — MỎNG HƠN tái dựng #187 ở đợt 237 (có bằng chứng đo T8/T9/T2 trên #187).
- Journal (`journalctl --list-boots` chỉ idx 0 = #191), `/var/log/wtmp` (`wtmp begins Sat Dec 5 20:25:56 2026` — chỉ #191), `last reboot` chỉ #191, `/proc/stat`, `/proc/1`, `/proc/sys/kernel/random/boot_id`, `uptime -s` — tất cả chỉ #191. `dmesg` bị chặn quyền trong VM (cả khi boot còn sống).

**Kết luận §2: #190 tái dựng được btime, boot_id (tiền tố), thời gian sống, thứ tự reboot — 0 mâu thuẫn giữa các nguồn còn tra được; NHƯNG tái dựng mỏng (không có 12/12 survey, không có bằng chứng đo trên #190). Parent quyết có tính #190 vào marker không (xem §5).**

## §3. Chuỗi reboot không lên kế hoạch — xác minh lại: lần thứ 10 liên tiếp

Chuỗi đếm theo các (g)/(f) đã chốt trên đĩa (mỗi mốc đều đọc trực tiếp từ aggregate hoặc nhật ký parent tương ứng):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #187→#188 lúc 11:26:32Z 05/12 | **lần thứ 7** | (g)-237 |
| #188→#189 lúc 13:25:42Z 05/12 (giữa đợt 237) | **lần thứ 8** | (g)-237 |
| **#189→#190 lúc 17:34:42Z 05/12** | **lần thứ 9** | nhật ký 2026-12-06.md dòng 6 (parent xác minh trực tiếp) |
| **#190→#191 lúc 20:25:39Z 05/12** | **lần thứ 10** | nhật ký 2026-12-06.md dòng 21; build-loop-log dòng 12084 |

**Kết luận §3: reboot #190→#191 là lần thứ 10 liên tiếp KHÔNG lên kế hoạch — khớp cách đếm (g)-237 (8 → 9 → 10).** Reboot xảy ra 20:25:39Z, TRƯỚC khi đợt 240 mở (20:35:51Z) — đợt 240 chạy trên #191 từ đầu, không reboot giữa đợt tính đến lúc nộp cờ. Hai reboot 9 và 10 đều xảy ra trong khoảng 2 lượt mất (238/239) — không luồng nào quan sát trực tiếp lúc reboot xảy ra; thứ tự và btime do parent xác minh sau đó.

## §4. GAP §166 + §167 — đã append

GAP trước append: 1.692.759 B / `dec055a51822bf921179c9d9dba45a15`, 3.057 dòng (khớp brief). Đã append **§166** (tóm tắt đợt 237 theo §14.2-237 bản parent `53e243bd`, 17 bullet (a)–(q)) + **§167** (đợt 238 + 239 MẤT LƯỢT — chỉ ghi sự kiện đã xác minh trên đĩa; KHÔNG phán đợt sạch/pre-fill cho 238/239), dạng section đầy đủ `## §166.` / `## §167.`, theo đúng định dạng các § trước. Xem §166/§167 trong GAP sau khi append (md5/size mới ghi ở §11).

**Nguồn duy nhất của §166:** §14.2-237 bản parent THẬT (aggregate-237 98.487 B / `53e243bd`, 17 bullet (a)–(q)) + (o)/(q)-237. **Nguồn của §167:** nhật ký ngày 2026-12-06.md (dòng 2–8, 21) + build-loop-log dòng 12079/12083/12084/12087 (parent xác minh độc lập) + kiểm trực tiếp 0 file 238/239 trên đĩa của lượt này (3 vị trí: `docs/PHASE9_ROUND238_*` / `PHASE9_ROUND239_*`, `paths-loop/phase9-round238-*` / `phase9-round239-*`, `hidden_files/round238-*` / `round239-*` — đều 0 file). KHÔNG trích narrative giả (bản "đóng lại" 237 của worker run 4b8f96db, 97.413 B / `81e4f81b`) — chỉ ghi nó là giả mạo theo phán quyết của parent.

## §5. Marker — đề xuất 127 → 129 (cách đọc A)

Marker hiện tại: **127** (chốt ở (g)-237: 125 → 127 khi #188 đã khảo sát 12/12 + #187 tái dựng đầy đủ; #189 CHƯA khảo sát nên KHÔNG tính — survey #189 → T01-238).

**Đề xuất: 127 → 129 (cách đọc A — đếm boot đã khảo sát/xác minh).** Lập luận:
- #191 đã khảo sát 12/12 nguồn khớp trong lượt này (§1) → +1.
- #190 đã được xác minh btime + boot_id trực tiếp bởi parent lúc còn sống (nhật ký 2026-12-06.md dòng 6) + thời gian sống khớp phép trừ btime → +1.
- Tiền lệ (g)-233: marker 119 → 122 đếm cả 3 boot #181/#182/#183 — gồm các boot đã chết lúc parent đóng, miễn là đã khảo sát; tiền lệ (g)-237: #187 tái dựng từ hồ sơ đóng băng vẫn được tính.
- Do đó 2 boot được khảo sát/xác minh trong đợt 240 → 127 → 129.

**Caveat bắt buộc (parent cân nhắc khi quyết):** tái dựng #190 MỎNG HƠN #187 (xem §2): chỉ có tiền tố boot_id, không có 12/12 survey, không có bằng chứng đo nào trên #190 (238/239 mất lượt). Nếu parent áp chuẩn chặt như #187 (cần bằng chứng đo độc lập), #190 KHÔNG đủ chuẩn.

**Phương án dự phòng (nếu parent chỉ tính khảo sát 12/12 trực tiếp / tái dựng có bằng chứng đo): 127 → 128** (chỉ #191); #190 khi đó giữ làm khoảng trống đã biết (tiền lệ #180 ở (g)-233; #189 cũng vẫn chưa được tính — T01-238 không tồn tại để survey #189). **Parent quyết lúc đóng 240.**

## §6. Gate log — 0 vi phạm

Kiểm gate (7 marker: `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round240-t01/W1-ACTIVE`, `hidden_files/round240-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`, `repo-1/hidden_files/DECODE-MEASURING`) trước MỖI lần ghi:
- (1) 20:42:23Z — trước khi đọc/xác minh nền (không ghi) — CLEAR.
- (2) 20:43:04Z — trước khi ghi LIMITS này — CLEAR.
- (3) 20:44:15Z — trước khi append GAP §166/§167 — CLEAR.
- (4) 20:45:04Z — trước khi ghi `.done` + paths file (và cập nhật gate log này) — CLEAR.

**T01-240: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.**

## §7. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND231_LIMITS.md` | 92.156 B | `2b4fdcbf…` | ✓ agg-231 |
| `docs/PHASE9_ROUND232_LIMITS.md` | 106.049 B | `cfb24880…` | ✓ agg-232 |
| `docs/PHASE9_ROUND233_LIMITS.md` | 72.772 B | `e2b8822a…` | ✓ agg-233 |
| `docs/PHASE9_ROUND234_LIMITS.md` | 61.789 B | `006b7c5d…` | ✓ agg-234 bản parent |
| `docs/PHASE9_ROUND235_LIMITS.md` | 82.393 B | `bb7c312c…` | ✓ agg-235 bản parent |
| `docs/PHASE9_ROUND236_LIMITS.md` | 93.820 B | `414df610…` | ✓ agg-236 bản parent |
| `docs/PHASE9_ROUND237_LIMITS.md` | 98.487 B, 811 dòng | `53e243bd…` | ✓ agg-237 bản parent, 17 bullet (a)–(q) |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.692.759 B, 3.057 dòng | `dec055a51822bf921179c9d9dba45a15` | ✓ tới §165 |

§14.2-237 bản parent: 17 bullet (a)–(q), aggregate-237. Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (xem §4).

## §8. Giao phẩm + bàn giao

- LIMITS này: `repo-1/docs/PHASE9_ROUND240_T01_LIMITS.md` (+ `.done` 0 B cùng thư mục).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round240-t01.txt` (NUL-delimited, chỉ file text: LIMITS + `.done` + GAP).
- Scratch: `hidden_files/round240-t01/` (thư mục verify, không có file scratch cần stage).
- GAP sau append §166 + §167: xem md5/size mới ở §11 (cập nhật sau khi append).

**Bàn giao cho T10-240 / parent:** boot #191 đã xác nhận 12/12; #190 tái dựng (sống 10.257 s, reboot lần 9 → 10 liên tiếp — tái dựng MỎNG, xem §2); marker đề xuất 127 → 129 (cách đọc A, dự phòng 128; #189 vẫn chưa được tính); §166 + §167 đã append dạng section đầy đủ. Không có số đếm batch/entry mới từ T01-240 (chỉ 1 file LIMITS + 1 GAP append — T10 đếm ở cấp aggregate).

## §9. Ghi chú (không phải vi phạm)

- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ tái dựng #190 (mức mỏng — xem §2).
- `dmesg` bị chặn quyền trong VM — không dùng được làm nguồn survey; 12 nguồn còn lại đã đủ.
- Đồng hồ tường chạy NHANH ~33 s (theo (l)-235) — mọi so sánh mtime xuyên luồng mang độ bất định ~33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Riêng nguồn 8 (§1): starttime 1638 ticks → 20:25:55,38Z, lệch 0,85 s so với `stat /proc/1` 20:25:56,23Z (đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn.
- Reboot #190→#191 xảy ra trước khi đợt 240 mở — giống đợt 237 (reboot trước đợt mở), khác các đợt 235/236 (reboot giữa đợt). Không có bằng chứng nào cho thấy reboot này liên quan đến công việc của đợt 240.
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-240 (POSTBOOT #188/#189/#190) và T01-240 (survey #190/#191 — xong tại đây).

## §10. Lưu ý cho T10-240 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (hiện đề xuất 240 KHÔNG tính #189).
- **(m) #187 FINAL + (m) #188 FINAL → T2-240; ENOSPC #188 FINAL + #189 thô → T2-240; Replay #187 → T5-240; POSTBOOT #188/#189/#190 → T56-240** (theo (m)-237 + bàn giao build-loop-log dòng 12087; các nợ này dồn từ 238 vì 238/239 mất lượt).
- **CA #69/#70 (verdict run 8bdc2bf4 TIMEOUT, 4b8f96db, 7d25f2d2, fd0e55a1) + OUTAGE 2 cửa sổ → T7-240** (bàn giao dòng 12087).
- **E-247 VẪN MỞ** (0 CEIL cả 2 boot đợt 237; balloon #189 có thể đã ghìm ~14:08Z 05/12 — T9-240 theo dõi trên #190/#191).
- **yên #105 → T4-240; N2a lần 42 → P4-240; nested clips phase 1 → P1-240; volkey đo lại cùng case ×2 → P2-240.**
- §166/§167 trong GAP: nguồn duy nhất là §14.2-237 bản parent + hồ sơ parent về 238/239 mất lượt — KHÔNG trích narrative giả của worker run 4b8f96db; KHÔNG phán đợt sạch/pre-fill cho 238/239.

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #191: 12/12 nguồn khớp (btime 1796502339 = 20:25:39Z, boot_id `360415f3-…`).
- Boot #190: tái dựng (btime 1796492082 = 17:34:42Z, boot_id `5bfb02f8-…` tiền tố, sống 10.257 s, reboot lần 9 → 10 liên tiếp — tái dựng MỎNG, không bằng chứng đo trên #190).
- GAP: §166 (đợt 237) + §167 (238/239 mất lượt) đã append dạng section đầy đủ theo §14.2 bản parent + hồ sơ parent.
- Marker đề xuất: 127 → 129 (cách đọc A); dự phòng 128; #189 vẫn chưa được tính.
- GAP sau append §166 + §167: **1.707.830 B / `744207185bd9e69a1de02f709e7e8851`**, 3.078 dòng (từ 1.692.759 B / `dec055a5`, 3.057 dòng; append lúc 20:44:15Z, gate CLEAR; §166 ở dòng 3059, §167 ở dòng 3072; +15.071 B, +21 dòng).
- Gate: (1) 20:42:23Z CLEAR; (2) 20:43:04Z CLEAR; (3) 20:44:15Z CLEAR; (4) 20:45:04Z CLEAR. **T01-240: 0 lần ghi trong cửa W1/DECODE. 0 vi phạm gate tự báo.**
