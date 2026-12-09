# T01-236 — KHẢO SÁT BOOT #186 + GAP §164

**Đợt 236** (đợt thứ 46 theo hướng mới; Editing Core — Audio Mixer). Mở lượt cron 15:35 +07 05/12/2026 (run `917d0ef6-5398-4096-bcf1-039ed19162f5`) trên boot #186.
**HẠN CỨNG 11:35:51Z 05/12/2026 (18:35:51 +07).** Nộp cờ 09:00Z (trước mục tiêu ~11:00Z).
Nền: `docs/PHASE9_ROUND235_LIMITS.md` §14.2 parent chốt (79.738 B / `69282eb7`); GAP 1.662.337 B / `917a7a44` (3.020 dòng) trước khi append §164.

## §1. Survey boot #186 — 12/12 nguồn KHỚP

Boot hiện tại là **#186**: btime **1796455733 = 2026-12-05 07:28:53Z**, boot_id **`ab53b4ba-7a62-4d75-98a8-f228ee4920fb`** — khớp brief parent (f)-235 (`ab53b4ba-…`, btime 1796455733). Reboot #185→#186 lúc 07:28:53Z, không lên kế hoạch, lần thứ 5 liên tiếp; xảy ra giữa đợt 235. #185 sống 7.819 s (05:18:34Z → 07:28:53Z) — khớp (f)-235.

| # | Nguồn | Giá trị quan sát (lúc đo 08:58–08:59Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796455733` | ✓ = 07:28:53Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `ab53b4ba-7a62-4d75-98a8-f228ee4920fb` | ✓ |
| 3 | `uptime -s` | `2026-12-05 07:28:53` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 5 07:29` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 07:29:09Z | ✓ |
| 6 | `/proc/uptime` | 5.395,64 s lúc 08:58:48Z → tính ngược 07:28:52,36Z | ✓ (sai 0,64 s, trong độ bất định đọc) |
| 7 | `stat /proc/1` | `2026-12-05 07:29:09.449808573 +0000` | ✓ (+16 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1622 ticks = 16,22 s sau boot → 07:29:09Z | ✓ khớp nguồn 7 |
| 9 | `systemd-analyze` | userspace 1,952 s; default.target sau 108 ms | ✓ (nhất quán với PID1 07:29:09Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Sat Dec 5 07:29 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Sat Dec 5 07:29:09 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-05T07:29:09+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG CÓ OUTPUT** (`read kernel buffer failed: Operation not permitted` — hạn chế quyền trong VM); không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu.

**Kết luận §1: boot #186 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Không có boot nào khác trong journal (chỉ idx 0 — journal volatile, không giữ boot cũ; không phải bằng chứng thiếu boot).

## §2. GAP §164 — đã append

GAP trước append: 1.662.337 B / `917a7a44`, 3.020 dòng (khớp (r)-235). Đã append §164 = phân công đợt 236 + tóm tắt đợt 235 theo §14.2-235 (chỉ số parent đã chốt, không viết lại số chưa kiểm) + đề xuất marker cho 237 + trạng thái chờ push. Xem §164 trong GAP sau khi append (md5/size mới ghi ở §5).

## §3. Marker — đề xuất 124 → 125 (cách đọc A)

Parent đã chốt ở (f)-235: marker **123 → 124** (#185 được đếm khi khảo sát). #186 nay đã khảo sát 12/12 nguồn khớp → **đề xuất marker 124 → 125 cho đợt 237** (cách đọc A — đếm boot mới khi khảo sát). Parent quyết lúc đóng 236.

## §4. Gate log — 0 vi phạm

Kiểm gate (7 marker: `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round236-t01/W1-ACTIVE`, `hidden_files/round236-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`, `repo-1/hidden_files/DECODE-MEASURING`) trước MỖI lần ghi:
- (1) 08:59:01Z — trước khi đọc/xác minh (không ghi) — CLEAR.
- (2) 08:59:23Z — trước khi ghi LIMITS này — CLEAR.
- (3) 08:59:44Z — trước khi append GAP §164 — CLEAR.
- (4) 08:59:51Z — trước khi ghi `.done` + paths file — CLEAR.

**T01-236: 0 lần ghi trong cửa W1/DECODE. 0 vi phạm gate tự báo.**

## §5. Giao phẩm + bàn giao

- LIMITS này: `repo-1/docs/PHASE9_ROUND236_T01_LIMITS.md` (+ `.done` 0 B cùng thư mục).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round236-t01.txt` (NUL-delimited, chỉ file text).
- Scratch: `hidden_files/round236-t01/` (không có file scratch cần stage).
- GAP sau append §164: **1.664.426 B / `c191d6fce1da0a9abd1e930c21169965`**, 3.021 dòng (từ 1.662.337 B / `917a7a44`, 3.020 dòng; append lúc 08:59:44Z, gate CLEAR).

**Bàn giao cho T10-236 / parent:** boot #186 đã xác nhận; marker đề xuất 124 → 125 (cách đọc A); §164 đã append. Không có số đếm batch/entry mới từ T01-236 (chỉ 1 file LIMITS + 1 GAP append — T10 đếm ở cấp aggregate).

## §6. Ghi chú (không phải vi phạm)

- Journal chỉ giữ boot hiện tại (volatile) — không khảo sát được boot cũ từ journal; btime/boot_id/uptime vẫn đủ xác nhận #186.
- `dmesg` bị chặn quyền trong VM — không dùng được làm nguồn survey; 12 nguồn còn lại đã đủ.
- Đồng hồ tường chạy NHANH ~33 s (theo (l)-235) — mọi so sánh mtime xuyên luồng mang độ bất định ~33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng.
