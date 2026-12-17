# PHASE9_ROUND265_T01_LIMITS.md — T01-265 (boot survey + O8/verify + GAP §192)

Đợt 265 — lượt cron 15:35:51 +07 09/12/2026 (mở 08:35:51Z). Hạn cứng 11:35:51Z. Nộp trước hạn nộp sớm. 0 TBD.

## §0. Tóm tắt

- **Boot #238: survey 12/12 ĐẦY ĐỦ, đo trực tiếp 08:40–08:42Z.** Btime 1796802594 = 07:49:54Z, boot_id `ac4c77c3-3eb6-431c-82e1-d8d05983e932`, kernel GIỮ 7.0.0-56-generic. Marker: #238 ĐỦ ĐIỀU KIỆN cộng — parent quyết ở §14.2-265.
- **Boot #237: survey KHÔNG đầy đủ 12/12 trên đĩa hiện tại** (journal/wtmp/proc đã reset theo #57): **8/12 nguồn xác minh được** (7 ghi live độc lập bởi ≥2 luồng đợt 264 + cờ POSTBOOT trên đĩa nay) + 1 gián tiếp (uptime duration, T8 xác minh nhiều lần nhưng không ghi số) + **3 mất/không ghi** (/proc/uptime, last reboot, wtmp). Marker: **#237 CHƯA cộng** (tiền lệ #235 ở (g)-263, #230 ở 262 chỉ 8/12 live) — parent quyết ở §14.2-265.
- **Boot #236:** T01-264 đã survey 12/12; (g)-264 đề xuất marker 154 → 155 (chỉ +#236). T01-265 không survey lại #236 (đã chết, journal mất) — chỉ ghi nhận đề xuất đó.
- **Reboot #55/#56/#57 — T01 ĐỀ XUẤT THẬT cả 3** (bằng chứng độc lập dưới đây); **T01 KHÔNG tự phán** — parent phán cuối ở §14.2-265.
- **GAP §192: KHÔNG APPEND — §14.2-264 bản parent thật CHƯA CÓ trên đĩa** (aggregate-264 vẫn 62.985 B / `e1f1621e`, §14.2 TRỐNG dòng 144, kiểm 08:42Z). Ghi rõ "chờ §14.2-264 bản parent", để cho T01-266. TUYỆT ĐỐI không trích §14.1 đề xuất của T10 làm nguồn, không tự phán.
- **Không có kit mạo danh parent đợt 265** (kiểm 08:42Z — xem §5).

## §1. Survey boot #238 (đang sống — đo trực tiếp 08:40:23–08:42:08Z)

Đọc trực tiếp, KHÔNG qua trung gian. 12/12 nguồn khớp nhau:

| # | Nguồn | Giá trị |
|---|---|---|
| 1 | `/proc/stat` btime | 1796802594 = 07:49:54Z (kiểm 3 lần: 08:40:23Z, 08:41:45Z, 08:42:08Z — không đổi, KHÔNG có reboot #58) |
| 2 | `/proc/sys/kernel/random/boot_id` | ac4c77c3-3eb6-431c-82e1-d8d05983e932 |
| 3 | `uptime -s` | 2026-12-09 07:49:54 |
| 4 | `uptime` | up 50 min @08:40:23Z (khớp 07:49:54Z, làm tròn phút) |
| 5 | `/proc/uptime` | 3046,10 s @08:40:38Z → 07:49:52Z; 3110,99 s @08:41:45Z → **07:49:54Z chính xác** |
| 6 | `stat /proc/1` | Modify 2026-12-09 07:50:12.423049006 +0000 (+18,4 s sau btime — cùng mẫu #236 +17 s, #237 +24,5 s) |
| 7 | `uname -r` | 7.0.0-56-generic (GIỮ) |
| 8 | `journalctl --list-boots` | chỉ idx 0 = ac4c77c3… (#238); `journalctl -b -1` trống ("No journal boot entry found") |
| 9 | Journal entry sớm nhất #238 | 07:50:12Z "Journal started" |
| 10 | `last reboot` | 1 dòng: system boot 7.0.0-56-generic Wed Dec 9 07:50 still running |
| 11 | wtmp begins | Wed Dec 9 07:50:12 2026 |
| 12 | Daemon T9-265 trên #238 | sampler.sh start 08:41:45Z; mẫu đầu `2026-12-09T08:41:45Z boot=ac4c77c3-... avail_kB=573184 balloon_kB=5564088 load1=3.96`; driver-238 relaunch ENOSPC=0 @08:41:48Z (kit `round265-t9/ram-sampler.log`, `driver.out`) |

- Cờ POSTBOOT #238: CHƯA CÓ lúc kiểm (kit `round265-t56` chưa tồn tại 08:42Z — T56-265 tạo sau; nguồn 12 của survey này là daemon sampler, KHÔNG phải cờ POSTBOOT).
- Đối chiếu độc lập: parent kiểm trực tiếp /proc/stat + boot_id + uptime -s lúc 07:52:27Z; T10-264 kiểm btime 1796802594 lúc 07:52:57Z; T8-264 xác minh 07:51:10Z + kiểm lại 07:54:14Z — KHỚP từng số với survey này.

## §2. Survey boot #237 (đã chết 07:49:54Z theo #57) — 8/12 xác minh + 1 gián tiếp + 3 mất

#237 sống 7.210 s = 1796802594 − 1796795384 (05:49:44Z → 07:49:54Z = 2h00m10s). Các nguồn live đã mất theo #57 (journal/wtmp/proc nay là #238); bảng dưới phân loại từng nguồn:

| # | Nguồn | Trạng thái |
|---|---|---|
| 1 | btime 1796795384 = 05:49:44Z | ✓ GHI LIVE — T5 phát hiện 05:51:16Z, T2/T8/T9/T56 đồng thuận, parent kiểm trực tiếp /proc/stat 07:21:40Z ("btime vẫn #237") |
| 2 | boot_id 992b3191-8f8b-4345-87d9-e8898dd6fe56 | ✓ GHI LIVE — cùng 5 luồng + parent (T5/T2/T8/T9/T56) |
| 3 | `uptime -s` 05:49:44Z | ✓ GHI LIVE — T5, T8, T9 |
| 4 | `uptime` (thời lượng) | ~ GIÁN TIẾP — T8 xác minh boot #237 nhiều lần, lần cuối 07:40Z; không có số phút ghi lại trong LIMITS 264 |
| 5 | `/proc/uptime` | ✗ MẤT — không có số ghi lại trong LIMITS 264; nay là #238 |
| 6 | `stat /proc/1` 05:50:08.482Z (+24,5 s sau btime) | ✓ GHI LIVE — T8 |
| 7 | `uname -r` 7.0.0-56-generic | ✓ GHI LIVE — T8, T2 |
| 8 | `journalctl --list-boots` chỉ idx 0 = #237 | ✓ GHI LIVE — T2 (first entry 05:50:08Z), T8; NAY journal #237 ĐÃ MẤT theo #57 (kiểm trực tiếp 08:40Z: chỉ idx 0 = #238, `-b -1` trống) |
| 9 | Journal entry sớm nhất #237 05:50:08Z | ✓ GHI LIVE — T2; nay mất theo #57 |
| 10 | `last reboot` | ✗ MẤT — không có dòng ghi lại riêng cho #237 trong LIMITS 264; nay wtmp chỉ còn #238 |
| 11 | wtmp begins | ✗ MẤT — không ghi lại; nay wtmp begins 07:50:12Z (#238) |
| 12 | Cờ POSTBOOT | ✓ TRÊN ĐĨA NAY — kiểm trực tiếp 08:40Z: `round264-t56/POSTBOOT_PASS-992b3191` **1.832 B / md5 `8c8c2827`**, viết 07:15Z (khớp (g)-264 + T56-264 §1) |

- Bằng chứng phụ trên đĩa nay (không tính trong 12 nguồn): log daemon lan 2 đóng băng `round264-t9/ram-sampler-264FROZEN.log` có **104 mẫu boot=992b3191** (05:52:14Z–07:35:24Z; mẫu đầu avail 1.347.040, balloon 4.100.872 = 63,64% CEIL; mẫu cuối frozen 07:35:24Z avail 1.200.896) + 12 mẫu boot=93a78179 (#236).
- **Cách đọc marker (ghi rõ theo brief): #237 CHƯA cộng** — chưa đủ 12/12 (8 xác minh + 1 gián tiếp + 3 mất), cùng tiền lệ #235 ở (g)-263 và #230 ở 262 (chỉ 8/12 live). **#238 ĐỦ ĐIỀU KIỆN cộng** (12/12 live). Đề xuất marker: **154 → 155 (+#236 theo (g)-264) → 156 (+#238 theo survey này); #237 CHƯA cộng** — parent quyết FINAL ở §14.2-265 (parent chưa phán (g)-264 nên T01 chỉ đề xuất, không tự cộng).

## §3. Reboot #55 / #56 / #57 — bằng chứng độc lập + ĐỀ XUẤT verdict (parent phán cuối)

### #55 (#235→#236, 05:23:52Z) — ĐỀ XUẤT: THẬT
- Btime #236 1796793832, boot_id `93a78179-24fb-4e81-b172-28d6d37c8005` (T01-264 xác minh độc lập 05:38–05:39Z; parent kiểm trực tiếp /proc/stat).
- #235 sống 5.405 s: 1796793832 − 1796788427 (03:53:47Z → 05:23:52Z).
- Kernel GIỮ 7.0.0-56-generic (không đổi). Journal #235 mất/reset (journalctl -b -1 trống sau #55).
- /tmp WIPE lần 3 trong đợt (chỉ còn file mới sau btime).
- Xảy ra TRƯỚC khi đợt 264 mở (05:35:51Z), sau khi parent đóng 263 (~05:07Z). Không có run nào của đợt 264 đang chạy lúc #55 (đợt chưa mở).
- Xác minh độc lập: T1/T01/T7/T8/T9/T2/T56 + parent.

### #56 (#236→#237, 05:49:44Z) — ĐỀ XUẤT: THẬT
- Btime #237 1796795384, boot_id `992b3191-8f8b-4345-87d9-e8898dd6fe56` (T5 phát hiện đầu tiên 05:51:16Z đọc trực tiếp /proc/stat; T2/T8/T9/T56/P3 đồng thuận; parent kiểm trực tiếp /proc/stat + boot_id + uptime -s lúc 07:21:40Z).
- #236 sống 1.552 s: 1796795384 − 1796793832 (05:23:52Z → 05:49:44Z) — boot NGẮN NHẤT kể từ #233 (953 s).
- Xảy ra GIỮA đợt 264, TRONG cửa DECODE: S1 [05:47:35Z, 05:49:32Z] bị ngắt; #56 rơi trong G1 [05:49:32Z, 05:51:25Z] lúc 05:49:44Z.
- Giết: driver S1 của P3, daemon lan 1 của T9, watcher kiếp 9 của T56 (pid 82913), waiter của T2/T5, exec session của P4 (runtime restart ~05:51Z).
- /tmp WIPE lần 4 (nháp T2/T5, JSON N2a của P4, script đối chiếu của T8 — đều viết lại + kiểm lại toàn bộ số).
- Journal #236 mất/reset (T2: journalctl chỉ idx 0 = #237, first entry 05:50:08Z). Daemon lan 1 linger +33 s lệch đồng hồ (mẫu cuối #236 timestamped 05:50:17Z old-clock, btime #237 = 05:49:44Z new-clock) — lệch đồng hồ, KHÔNG phải đóng băng (T9-264 §7; T5-264 §2e).

### #57 (#237→#238, 07:49:54Z) — ĐỀ XUẤT: THẬT
- Btime #238 1796802594, boot_id `ac4c77c3-3eb6-431c-82e1-d8d05983e932` (parent kiểm trực tiếp /proc/stat + boot_id + uptime -s lúc 07:52:27Z; T10 kiểm btime lúc 07:52:57Z; T8 xác minh 07:51:10Z + kiểm lại 07:54:14Z; **T01-265 kiểm lại trực tiếp 08:40–08:42Z: btime vẫn 1796802594 — KHÔNG có reboot #58**).
- #237 sống 7.210 s (05:49:44Z → 07:49:54Z = 2h00m10s).
- Xảy ra GIỮA đợt 264, SAU FREEZE 07:35:51Z, sau khi P2-264b nộp (07:49:19Z).
- Giết: harness T8 giữa pha cr 86n2 (launch 07:48:03Z, chết ~07:49:54Z, ~1m51s trong pha), exec session của T8 (SIGTERM), poller i4 của T4.
- /tmp WIPE lần 5 (log chạy + scratch lần 2 của T8, phase-gate log của T4). Journal #237 mất/reset (T01-265 kiểm trực tiếp 08:40Z: journal chỉ idx 0 = #238). dpkg.log reset 2 dòng.
- Ghi nhận mâu thuẫn (không phán thêm): P4-264 kiểm "07:50:14Z vẫn #237" — mâu thuẫn timeline (#57 lúc 07:49:54Z; parent kiểm #238 lúc 07:52:27Z); xem (p)(13)-264. Lệnh kiểm của P4 phải chạy TRƯỚC #57 hoặc nhãn giờ sai.

### Lưu ý chung
- T01-265 chỉ xác minh độc lập btime/boot_id/kernel/journal/wtmp/daemon-log + đối chiếu các luồng; **KHÔNG tự phán THẬT/KHÔNG** — parent phán ở §14.2-265.
- (m) #237 RAW = 1 (triple 14426/27/28 @05:50:47Z, legs 63,786/64,025/64,109 ms — T2/T5-264) nay FINAL-eligible (#237 đã chết) — T2-265 phán. POSTBOOT #237 PASS (cờ 1.832 B / `8c8c2827`) nay FINAL-eligible — T56-265 xác nhận.

## §4. GAP §192 — KHÔNG APPEND (chờ §14.2-264 bản parent thật)

- Điều kiện append (theo brief): §14.2-264 BẢN PARENT THẬT đã có trên đĩa lúc viết (aggregate-264 md5 khác `e1f1621e`, đủ 17 bullet (a)–(q)).
- Kiểm trực tiếp 08:42Z: aggregate-264 **vẫn 62.985 B / md5 `e1f1621e`**, 148 dòng, **§14.2 TRỐNG** (dòng 144: "§14.2 TRỐNG — để trống cho parent"). Điều kiện CHƯA đủ.
- Parent prep đã chạy kiểm đếm độc lập (`nn264-count.py` + `nn264-xcheck.sh` trong `hidden_files/round264-parent-close-REAL-PARENT/`, khớp T10-264 từng số theo ~/memory/2026-12-09.md) nhưng **§14.2-264 bản parent thật CHƯA CÓ trên đĩa** — prep đang soạn nháp, parent chưa phán.
- → **KHÔNG append §192. GAP giữ nguyên 2.301.153 B / md5 `225a8a37`, 3.543 dòng, tới §191** (header §191 dòng 3523; `grep -c "^## §192"` = 0). Để cho T01-266 khi §14.2-264 bản parent đã có.
- TUYỆT ĐỐI không trích §14.1 đề xuất của T10 làm nguồn, không tự phán đợt sạch/pre-fill.

## §5. Không có kit mạo danh parent đợt 265 (kiểm 08:42Z)

- Không có thư mục `round265-parent*` nào trong `hidden_files/` (chỉ có `round265-p3`, `round265-t1`, `round265-t4`, `round265-t8`, `round265-t9`, `round265-t10`).
- `build-loop-log.md`: chỉ có mục "Đợt 265 — MỞ" (parent mở, lượt cron 15:35:51 +07); KHÔNG có mục "Đợt 265 — ĐÓNG" mạo danh.
- `~/memory/2026-12-09.md`: chỉ có mục "Đợt 265 — MỞ" hợp lệ; KHÔNG có mục đóng mạo danh.
- T01-265 KHÔNG đụng `hidden_files/round264-parent-close-REAL-PARENT/`.

## §6. Ghi chú khác (quan sát, không phán)

- /tmp WIPE lần 5 theo #57: lúc kiểm 08:42Z chỉ còn 11 entry, toàn file sau 07:50Z (vcut-server.log, vcut-chrome-profile, chrome-err.log…). T01-265 KHÔNG ghi log daemon vào /tmp.
- T9-265 daemon đã chạy trên #238 (sampler 08:41:45Z — xem §1 nguồn 12). T56-265 chưa tạo kit POSTBOOT #238 lúc kiểm (không có `round265-t56`).
- Không có reboot #58 tới 08:42:08Z.
- T01-265 KHÔNG viết §14.2, không sửa MEMORY.md, không push, không release/tag, không code giả/mock, không copy `chrome-userdata`.

## §7. Cờ nộp

1. `docs/PHASE9_ROUND265_T01_LIMITS.md` (file này).
2. `docs/PHASE9_ROUND265_T01_LIMITS.md.done` — 0 byte.
3. `~/workspace/repo-1-push/paths-loop/phase9-round265-t01.txt` — NUL-delimited, trailing NUL, 1 entry text: `docs/PHASE9_ROUND265_T01_LIMITS.md` (GAP KHÔNG append nên không có trong paths).
