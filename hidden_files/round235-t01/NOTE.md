# T01-235 — NOTE (evidence)

## Survey boot #185 (06:41–06:42Z 05/12/2026)

- btime 1796447914 = 05:18:34Z; boot_id `ec88db68-5a85-4c0b-8450-d31d546227b4`
- `uptime -s` 2026-12-05 05:18:34 CHÍNH XÁC; /proc/uptime cặp 5.003,40 s @ 1796452918,36 và 5.018,48 s @ 1796452933,44 → boot 1796447914,96 (+0,96 s cả hai)
- `uptime` 1:22 @ 06:41:13Z; `who -b` Dec 5 05:18; `last reboot` 05:18 still running, wtmp begins 05:18:53
- /var/log/wtmp 384 B, mtime 05:18:53
- journalctl --list-boots idx 0 DUY NHẤT, `ec88db68…`, first 05:18:53, last 06:41:06
- journalctl -b entry đầu 05:18:53 "Journal started" = btime +19 s
- systemd-analyze: Startup finished in 1.954s (userspace)
- /proc/1 stat 05:18:53,28; ps lstart Sat Dec 5 05:18:52 (btime +18 s)
- /run/systemd/system mtime 05:18:53,48; /run/log/journal mtime 05:18:53,64
- ENOSPC raw: 14 dòng home-assistant-ensure.service @ 06:42Z (đầu 05:36:46, cuối 05:51:27)
- #184 sống 8.579 s (1796447914 − 1796439335); reboot #184 → #185 không lên kế hoạch, sau mọi cờ 234 đã nộp, trước khi T10-234 đóng

## Nguồn đã xác minh (trước khi append §163, 06:43:20Z)

- aggregate-234: 61.380 B / `3ecd4bd9a8ba6d99bb467adbc5975117`, mtime 06:37:11Z — §14.2 bản parent THẬT (19 bullet (a)–(s))
- aggregate-231: 92.156 B / `2b4fdcbf4b11821f86158e2435abce73` (bản parent đã khôi phục)
- aggregate-232: 106.049 B / `cfb2488056bcb6f2d70cd916bac590ac` (bản parent đóng lại)
- aggregate-233: 72.772 B / `e2b8822afb20c3a954779984e13c4bdd` (bản parent đóng lại)
- GAP pre-§163: 1.645.807 B / `9d54ac360c7dcbfccfe8820048c131a4` / 3.007 dòng, mtime 06:08:13Z (Đính chính §160/§161/§162 của parent, dòng 3000)
- GAP post-§163: (ghi sau khi append — xem dưới)

## GAP §163

- Append lúc 06:44:35Z 05/12/2026, dòng 3009 (sau dòng Đính chính 3000–3006).
- Nguồn duy nhất: §14.2-234 THẬT + (o)/(q)-234 + Đính chính dòng 3000. KHÔNG trích số từ §160/§161/§162.
- GAP post-§163: 1.662.337 B / `227730db5edebc4e1b5b8d470d061124` / 3.020 dòng (+16.530 B, +13 dòng).

## Gate checks (6 marker, trước MỖI lần ghi)

1. 06:40:58Z — trước khi đọc nguồn (6/6 VẮNG)
2. 06:42:28Z — trước khi ghi LIMITS (6/6 VẮNG)
3. 06:43:20Z — trước khi tạo thư mục evidence (6/6 VẮNG)
4. 06:43:29Z — trước khi ghi NOTE.md này (6/6 VẮNG)
5. 06:43:53Z — trước khi append GAP §163 (6/6 VẮNG)
6. 06:44:59Z — trước khi ghi .done + stage paths (6/6 VẮNG)
7. 06:45:13Z — trước khi copy NOTE.md sang repo-1/hidden_files (6/6 VẮNG)
8. 06:45:30Z — trước khi sửa lần cuối LIMITS/NOTE.md (6/6 VẮNG)

0 lần chờ, 0 lần abort, 0 vi phạm tự báo.

## Ổn định nguồn lúc nộp cờ

- Kiểm lại 06:44:42Z (sau khi append §163): aggregate-234 61.380 B / `3ecd4bd9` KHÔNG ĐỔI; aggregate-231 92.156 B / `2b4fdcbf`, aggregate-232 106.049 B / `cfb24880`, aggregate-233 72.772 B / `e2b8822a` KHÔNG ĐỔI; GAP 1.662.337 B / `227730db` / 3.020 dòng.
- LIMITS T01-235: 10.192 B / `f49e9305` (trước khi sửa lần cuối §5); .done 0 B; paths phase9-round235-t01.txt 132 B, 4 entry NUL-delimited.
- NOTE.md này IDENTICAL ở cả hai vị trí (repo-1/hidden_files/round235-t01/ + goal hidden_files/round235-t01/), md5 `c6ca4cd7…` lúc stage (bản cuối sau sửa §5 có thể đổi md5 — kiểm lại ở LIMITS nếu cần).
