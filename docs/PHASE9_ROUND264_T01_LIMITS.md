# PHASE9_ROUND264_T01_LIMITS.md — T01-264 (boot survey + GAP §191)

Đợt 264 — lượt cron 12:35:51 +07 09/12/2026 (mở 05:35:51Z). Nộp sớm trước cửa DECODE S1 của T9 (ước tính ~05:45:23Z). 0 TBD.

## §0. Tóm tắt

- **Reboot MỚI #55 (#235→#236, 05:23:52Z) — T01 xác minh ĐỘC LẬP, KHÔNG phán THẬT/KHÔNG (parent phán ở §14.2-264).** Btime #236 1796793832 = 05:23:52Z, boot_id `93a78179-24fb-4e81-b172-28d6d37c8005`. #235 sống 5.405 s (03:53:47Z → 05:23:52Z). Kernel GIỮ 7.0.0-56-generic. Xảy ra TRƯỚC khi đợt 264 mở (05:35:51Z), sau khi parent đóng 263 (~05:07Z).
- **Boot #234: đã chết ~03:53:47Z (#54); #235: đã chết ~05:23:52Z (#55).** Boot hiện tại là #236 (đang sống, đo 05:38–05:39Z).
- **GAP §191 ĐÃ APPEND ~05:40:25Z** — GAP nay 2.301.153 B / md5 `225a8a37`, 3.543 dòng, header dòng 3523, 20 dòng "- **" trong 3524–3543 = 17 bullet (a)–(q) + 2 bullet T01 + 1 dòng nguồn; §190 nguyên vẹn (chỉ đính chính TRONG §191, không sửa/xóa).
- **0 lần ghi repo-1 trong cửa DECODE** — mọi ghi (GAP append + LIMITS này) hoàn thành trước S1.

## §1. Survey boot #236 (đang sống — đo 05:38:10–05:39:00Z)

Đọc trực tiếp, KHÔNG qua trung gian:

| Nguồn | Giá trị |
|---|---|
| `/proc/stat` btime | 1796793832 = 05:23:52Z |
| `/proc/sys/kernel/random/boot_id` | 93a78179-24fb-4e81-b172-28d6d37c8005 |
| `uptime -s` | 2026-12-09 05:23:52 |
| `uptime` | up 14 min @05:38:10Z (khớp 05:23:52Z) |
| `/proc/uptime` | 894,64 s @05:38:46Z (khớp 05:23:52Z) |
| `stat /proc/1` | 2026-12-09 05:24:09.129499794 +0000 |
| `uname -r` | 7.0.0-56-generic (GIỮ) |
| `journalctl --list-boots` | chỉ idx 0 = 93a78179… (#236); journal #235 mất/reset (`journalctl -b -1` trống) |
| Journal entry sớm nhất #236 | 05:24:09Z "Journal started" |
| `last reboot` | 1 dòng: system boot 7.0.0-56-generic Wed Dec 9 05:24 still running |
| wtmp begins | Wed Dec 9 05:24:09 2026 |

## §2. Reboot #55 (#235→#236, 05:23:52Z) — T01 xác minh, KHÔNG phán

- Btime #236 1796793832; boot_id 93a78179-24fb-4e81-b172-28d6d37c8005.
- #235 sống 5.405 s: 1796793832 − 1796788427 = 5.405 s (03:53:47Z → 05:23:52Z).
- Kernel GIỮ 7.0.0-56-generic (không đổi — khác #49).
- Journal #235 mất/reset (giống #234 sau #54 — mẫu lặp lại: journal reset mỗi reboot).
- /tmp WIPE lần 3 trong đợt (chỉ còn file mới sau btime; `ls /tmp` còn rất ít entry cũ — T01 không liệt kê chi tiết vì nộp sớm).
- Xảy ra TRƯỚC khi đợt 264 mở (05:35:51Z), sau khi parent đóng 263 (~05:07Z, đọc §14.2 lúc 05:07:47Z).
- ENOSPC #235 close ~05:30Z (theo (e)-263) có thể đã MẤT theo #55 — T2-264 xác minh (T01 không phán).
- (m) #235 RAW = 1 đã phán ở (d)-263 (triple eids 14402/14403/14404 @03:54:43Z, run 73bcb82d, legs 56,240/56,360/56,431 ms); T2-264 phán FINAL khi #235 chết — nay #235 đã chết (~05:23:52Z), T2-264 phán được.
- Không có run nào của đợt 264 đang chạy lúc #55 (đợt 264 chưa mở). Run nào của đợt 263 còn chạy lúc 05:23:52Z (nếu có — ví dụ driver ENOSPC #235 close, heartbeat) — T01 KHÔNG kiểm muse.db trong lượt nộp sớm này; T2-264 kiểm.
- Parent CHƯA phán #55. T01 chỉ xác minh độc lập btime/boot_id/kernel/journal.

## §3. Boot #234 (đã chết) và #235 (đã chết) — đối chiếu đĩa

- **#234:** btime 1796781794 = 02:03:14Z, boot_id 1590cd9a-6ab3-4870-b090-83fc54fbc5d7 (số đã được parent xác minh ở (b)-263). Chết ~03:53:47Z (#54). Sống 6.633 s. Cờ POSTBOOT #234 trên đĩa: 1.489 B (khớp (p)(10)-263: 1.489 B / `02a7f4c0`).
- **#235:** btime 1796788427 = 03:53:47Z, boot_id a7258278-1fa8-4bb8-a2e3-01990d43d69f (parent xác minh ở (b)-263). Chết ~05:23:52Z (#55). Sống 5.405 s. Cờ POSTBOOT #235 trên đĩa: 1.328 B / md5 `46300636` (khớp (p)(10)-263 — T01 kiểm lại trực tiếp 05:38:46Z).
- **#235 survey 12/12 KHÔNG đầy đủ:** journal #235 mất sau #55 (journalctl -b -1 trống) — giống #230 ở đợt 262 (chỉ 8/12 live, journal mất). Marker: #235 CHƯA cộng (parent (g)-263: chưa survey 12/12) — parent quyết ở §14.2-264.
- **Không có kit mạo danh parent đợt 264** (kiểm 05:38Z: không có thư mục `round264-parent*` nào trong hidden_files).

## §4. GAP §191 — đã append và xác minh

- Nguồn DUY NHẤT: §14.2-263 bản parent THẬT (aggregate-263 66.356 B / `f6d26ea0`, 225 dòng, 17 bullet (a)–(q); parent ĐÓNG trong main chat lượt 12:xx +07 09/12, đọc §14.2 lúc 05:07:47Z). KHÔNG trích §14.1 đề xuất của T10. KHÔNG tự phán đợt sạch/pre-fill.
- Append ~05:40:25Z (trước cửa DECODE S1 ~05:45:23Z).
- Xác minh sau append (05:40:25Z): GAP 2.301.153 B / md5 `225a8a37f057a9f09bfcc889724a1549`, 3.543 dòng; header §191 dòng 3523; 20 dòng "- **" trong 3524–3543 = 17 bullet (a)–(q) + 2 bullet T01 + 1 dòng nguồn; `grep -c "^## §191"` = 1; `grep -c "^## §190"` = 1 (không trùng).
- §190 NGUYÊN VẸN: dòng 3519/3520 vẫn ghi nguyên văn cũ ("B2 #72 / live #80", "#233 sống 5.833 s") — parent đã quyết GAP không viết lại, chỉ đính chính.
- **Đính chính TRONG §191 (theo quyết (p)(3)/(p)(16)-263):** (i) §190 dòng 3520 ghi "#233 sống 5.833 s" — SAI, đúng là **953 s** (01:47:21Z → 02:03:14Z). (ii) §190 dòng 3519 ghi "B2 #72 / live #80" — SAI, đúng cho bàn giao 263 là **B2 #73 / live #81** (số chép từ handoff (q)-262, vốn là số đợt 261).

## §5. Ghi chú khác (quan sát, không phán)

- `/tmp/count-264-draft.py` (8.108 B, mtime 05:38Z) tồn tại trong /tmp — T01 thấy lúc 05:38:59Z, KHÔNG đọc nội dung trong lượt nộp sớm này (không đủ thời gian trước S1); T10-264 kiểm nguồn gốc (đối chiếu mẫu kit mạo danh các đợt trước — xem (p)(1)-262: kit worker `count-262-parent.py`).
- T01-264 KHÔNG kiểm muse.db (không đủ thời gian trước S1) — mọi phán (m)/CA/OUTAGE/ENOSPC thuộc T2/T7-264 theo bàn giao (q)-263.
- T01-264 KHÔNG viết §14.2, không mạo danh parent, không push, không release/tag, không code giả/mock, không copy `chrome-userdata`.

## §6. Cờ nộp

1. `docs/PHASE9_ROUND264_T01_LIMITS.md` (file này).
2. `docs/PHASE9_ROUND264_T01_LIMITS.md.done` — 0 byte.
3. `~/workspace/repo-1-push/paths-loop/phase9-round264-t01.txt` — NUL-delimited, trailing NUL, 2 entry text: `docs/PHASE9_ROUND264_T01_LIMITS.md`, `PHASE9_GAP_ANALYSIS.md`.
