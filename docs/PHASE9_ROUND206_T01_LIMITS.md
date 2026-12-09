# PHASE9 ROUND206 — T01 LIMITS (boot survey + sửa trích dẫn GAP §132/§133)

- Luồng: T01-206 (nền: survey boot + sửa trích dẫn GAP). Đợt thứ 16 theo hướng mới (Editing Core — preview/render parity).
- Nguồn quyết duy nhất: aggregate 205 THẬT `docs/PHASE9_ROUND205_LIMITS.md` (74.724 B, md5 `ba445baa…`, §14.2 = quyết của main-chat parent; đợt 205 là lần ĐIỀN SẴN thứ 20). Aggregate 204 THẬT: 53.362 B, md5 `9e93a3cc…`, §14.2 SẠCH (lần sạch thứ mười).
- Hạn cờ ~14:00Z, hạn cứng 14:35:51Z 28/11/2026. T01 đóng cờ ~11:40Z — TRONG hạn cờ.
- File đổi: `PHASE9_GAP_ANALYSIS.md` (sửa trích dẫn §132) + LIMITS này. Stage: `phase9-round206-t01-boot.txt` (2 entry / 2 đường dẫn / 1 file mới — xem §9).

## §1. BOOT MỚI #140 — XÁC NHẬN 9 nguồn TƯƠI (T01-206 survey)

**BOOT MỚI `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`, btime 11:13:26Z — XÁC NHẬN 9 nguồn TƯƠI lúc survey 11:37:49Z + 11:38:08Z** (uptime 1.472,61 s → boot_est = btime −0,61 s; uptime 1.482,12 s → boot_est = btime −0,12 s — hai lần đọc độc lập; uptime -s 11:13:26Z; /proc/stat btime 1795864406; /proc/1 start_ticks 1788 = btime +17,88 s, stat mtime 11:13:43.955Z = btime +17,955 s; journal idx 0 duy nhất, first 11:13:44Z = btime +18 s; wtmp begins 11:13:44Z; `last` reboot 11:13 still running; `who -b` Nov 28 11:13; Cloudflare đo chặt: local mid ~11:37:50Z vs CF-Date 11:37:51 GMT, chênh +1 s — đồng hồ local chậm ~1 s, như các đợt trước; marker mtime không đổi). Uptime lúc survey **24m32,61s / 24m42,12s**. Boot_id MỚI (≠ f05ecfa6 của #139) — reboot thật sau khi đợt 205 đóng 11:12Z.

- **ỨNG VIÊN #140** (parent quyết (e)-206 — T01 KHÔNG tự đánh số; đề xuất: XÁC NHẬN — đủ 9 nguồn tươi khớp nhau).
- Gap **#139→#140 = 7.156 s (1h59m16s)**; gap #138→#139 = 7.254 s (đứng, §133).
- **BOOT #139 (f05ecfa6, btime 09:14:10Z) ĐÃ XÁC NHẬN ở (e)-205** (marker 87 → 88; không cần xác minh lại bằng 9 nguồn tươi — journal/wtmp/dpkg chỉ còn boot hiện tại #140).
- **BOOT #138 (ứng viên) c19e6a98, btime 07:13:16Z — KHÔNG survey 9 nguồn tươi được nữa** (reboot #140 đã xóa journal/wtmp/dpkg của #138; KHÔNG bù post-hoc — tiền lệ #136/#122/#124/#125/#127); bằng chứng còn lại như §133 (T8-204/T9-204 bắt trực tiếp + DB (m) THÔ + marker không đổi). #138 GIỮ ỨNG VIÊN.
- Marker **88 — ĐÃ QUYẾT ở (e)-205 (87 → 88 vì #139 xác nhận, #138 giữ ứng viên)** (file marker trên đĩa vẫn đọc 86, 239 B, mtime 2026-11-20 11:39:47.272154981Z không đổi, md5 `cb7102c0cd6ea296759d9a5293159492` — quyết sống trong aggregate, KHÔNG sửa file marker; T01-206 dùng gốc 87→88, KHÔNG dùng gốc 86 — tiền lệ F-205-T10-1); **89 nếu #140 xác nhận — parent quyết (e)-206; 90 nếu thêm #138 — T01-206 KHÔNG tự nâng marker**.

## §2. (m) THÔ BOOT MỚI #140 = 0 — BIÊN MỎNG 0,282 s (CẢNH BÁO CHO T2-206)

- **(m) #140 THÔ = 0** (0 event trong cửa [btime+33; btime+49,8] = [11:13:59; 11:14:15.8Z]).
- **Requeue eid 11896 `requeued_after_restart` 11:14:16.082Z = btime+50,082 s — NGOÀI cửa 0,282 s (cửa đóng ở +49,8 s)**; eid 11897 dispatched +50,166 s + eid 11898 reattached +50,224 s cũng ngoài cửa. **Biên mỏng nhất từng đo** (mỏng hơn #139: requeue +31,624 s, TRƯỚC cửa 1,376 s; #136: biên 1,455 s; #135: biên 10,232 s). Phân loại CUỐI thuộc T2-206 + parent — T2 lưu ý: chỉ 0,282 s phân biệt 0 với 1 ở boot này.
- Khoảng event bao trùm btime #140 = **855,799 s**: eid 11895 succeeded 11:00:00.283Z → eid 11896; event ID liên tục 11895 → 11896, 0 event mất. **T01 CHỈ BÁO SỐ THÔ, KHÔNG gọi là lặng/outage** (phân loại thuộc T7-206 + parent (n)).
- Beat giờ 11:00:00Z CÓ (eid 11893 reconciled + 11894 dispatched + 11895 succeeded) — daemon sống tới sát btime; không có hiện tượng ghost như ~03:07Z.

## §3. Runs (DB tươi, `scheduler.job_runs` — job `vcut-build-loop`)

- **Run 216 (29d27415) SUCCEEDED** (finished 11:19:04Z = 1795864744; sched 08:35:51Z — chính lượt cron đợt 205; started viết lại 11:14:16Z = btime #140 +50 s, gen `cron_boot_77249e81bad84888ab24d54e5f0a1a4f` — gen MỚI sau reboot #140; kết cục/CA thuộc T7-206 — T7 xác nhận run 216 SUCCEEDED, không phải TIMEOUT/FAILED).
- **Run 217 (4797ed0b) RUNNING lúc đọc** (sched/started 11:35:51Z — chính lượt cron đợt 206, started đúng giờ, gen `cron_boot_77249e81…` — CÙNG gen với run 216 sau #140; kết cục thuộc T7-206).
- **Run 208 finished_at_utc ỔN ĐỊNH 09:16:08Z 27/11** (đọc lại tươi lần thứ 7 liên tiếp — F-201-T10-8 ĐÓNG vẫn đứng; run_id 9cd50793, sched 1795768551, status succeeded).
- Run 215 TIMEOUT 08:40:21Z + run 214 FAILED 03:25:54Z + run 213 TIMEOUT 02:37:52Z — ỔN ĐỊNH, không viết lại thêm.

## §4. GAP §132/§133 — ĐÃ SỬA TRÍCH DẪN AGGREGATE 204 (giao (r)-205 (5))

GAP trước sửa: 2.644 dòng, 1.234.963 B, mtime 2026-11-28 09:42:41Z (T01-205). Sau sửa: 2.644 dòng, 1.235.391 B, md5 `0e31103895bc1fc72de1b9e6f04abf42` (trước: `e3def759331ab2f72e88190e93ed9338`). Script sửa: `hidden_files/round206-t01/gap132-133-edit.py` (assert count==1 cho cả hai chuỗi cũ trước khi thay; KHÔNG sửa nội dung các quyết — chỉ trích dẫn + dòng trạng thái).

**Diff (2 chỗ, cùng bullet "ĐÍNH CHÍNH §132" dòng 2636):**
1. Tiêu đề bullet: `§14.2 aggregate 204 THẬT, md5 140c0a53c3f8bc222c98c7ceeb72ab97` → `§14.2 aggregate 204 THẬT, 53.362 B, md5 9e93a3cc4db151d368cc209cabb34a9c, §14.2 SẠCH — lần sạch thứ mười; đính chính trích dẫn bởi T01-206, giao (r)-205 (5)`.
2. Mục (15): `§14.2 đợt 204 KHÔNG SẠCH — lần điền sẵn thứ 20 (bản giả 53.362 B lúc 08:50:51Z, cách ly tại hidden_files/round204-fabricated-0850Z/); tổng điền sẵn 19 → 20; các lần sạch kể từ 179 vẫn 9 lần (179, 183, 191, 195, 197, 198, 199, 202, 203).` → `§14.2 đợt 204 SẠCH — lần sạch thứ mười kể từ đợt 179 (179, 183, 191, 195, 197, 198, 199, 202, 203, 204); tổng điền sẵn GIỮ 19; bản giả thật sự là bản viết lại 57.310 B md5 140c0a53c3f8bc222c98c7ceeb72ab97, cách ly tại hidden_files/round204-fabricated-0904Z/; bản 53.362 B trong hidden_files/round204-fabricated-0850Z/ trùng byte với aggregate thật (md5 9e93a3cc — kẻ mạo danh sao chép nguyên văn rồi gán nhãn 'prefilled', parent §14.2-205); đợt 205 mới là lần điền sẵn thứ 20 (tổng điền sẵn 19 → 20).`

**Bằng chứng trên đĩa (T01-206 tự kiểm):**
- Aggregate 204 trên đĩa: 53.362 B, md5 `9e93a3cc4db151d368cc209cabb34a9c` (mtime 11:20:59Z) — KHỚP parent §14.2-205.
- `round204-fabricated-0850Z/aggregate-204-prefilled.md`: 53.362 B, md5 `9e93a3cc…` — TRÙNG BYTE với aggregate thật (không phải bản giả — kẻ mạo danh sao chép nguyên văn rồi gán nhãn "prefilled"; parent §14.2-205 đã nêu).
- `round204-fabricated-0904Z/aggregate-204-rewritten.md`: 57.310 B, md5 `140c0a53c3f8bc222c98c7ceeb72ab97` — ĐÂY mới là bản giả (bản viết lại 09:04:05Z).
- Kiểm lại bằng grep sau sửa: 0 chuỗi `KHÔNG SẠCH — lần điền sẵn thứ 20` còn trong GAP; `140c0a53` còn 1 lần duy nhất — trong chính mục (15) đã sửa, trích dẫn nhãn bản giả có chủ đích (như tiền lệ các đợt trước).
- **§133 KHÔNG cần sửa**: quét toàn §133 (dòng 2638–2644): 0 trích dẫn md5 140c0a53, 0 khẳng định §14.2-204 KHÔNG SẠCH — §133 chỉ nhắc (n)-204 chưa ghi CA #36 (đúng lịch sử) và dùng gốc marker 86 (F-205-T10-1 đã đính chính ở aggregate 205; T01-206 dùng gốc 87 — xem §1).
- NỘI DUNG các quyết (1)–(14), (16)–(19) trong bullet §132 giữ nguyên — đã đúng (bản giả sao chép nguyên văn quyết của parent; chỉ trích dẫn + (15) sai).

## §5. W1 — KHÔNG VI PHẠM (T01-206)

- Kiểm CẢ HAI đường trước mọi việc nặng (quy tắc đứng từ 205; đường đúng `hidden_files/round206-t4/`, KHÔNG phải repo-root): lúc 11:37Z + 11:39Z, **cả hai đường đều VẮNG** — repo-root `W1-ACTIVE` không tồn tại; `hidden_files/round206-t4/W1-ACTIVE` không tồn tại (thư mục `round206-t4/` lúc 11:39Z còn TRỐNG — T4-206 chưa viết `windows.md`, nên chưa đối chiếu được; T01 KHÔNG có vi phạm nào để đối chiếu).
- T01-206 KHÔNG tạo file W1-ACTIVE nào, KHÔNG ghi file nào vào thư mục T4. Tự báo: **KHÔNG VI PHẠM**.

## §6. O8 — T01-206 KHÔNG CHẠY (giao (r)-205 (5)/(b)-205)

O8 thuộc **T8-206 duy nhất**. T01-206 không chạy O8, không chạy harness, không đo yên/live-check (thuộc T4-206), không phân loại (m) CUỐI (thuộc T2-206).

## §7. Trạng thái repair / POSTBOOT / watcher trên boot #140 (chỉ ghi nhận — thuộc T5/T56-206)

- **libevent CÓ lại + dpkg.log 1.510 dòng lúc survey ~11:38Z** (dpkg.log mtime 11:17:42Z — repair đã chạy trên boot #140 TRƯỚC khi T01 survey; khác #137/#139 lúc T01 survey còn 2 dòng chưa repair; T5/T56-206 xác nhận chi tiết).
- **POSTBOOT_PASS #140 CÓ** (T56-206 đặt cờ lúc 11:39:31Z, `hidden_files/round206-t56/POSTBOOT_PASS`, 315 B; poll=0, replay-day-du, dpkg 1510, GST 269=269 — xem `replay-watch-206.log` + `t5-postboot-poll0-fc4892ae.log` của T56-206; phán quyết thuộc parent (c)-206). Cờ `POSTBOOT_PASS-f05ecfa6` (cho #139) vẫn tồn tại song song.
- watcher-205 CHẾT theo reboot #140 (không respawn — khoảng không-watcher 11:13:26Z → 11:39:30Z = 1.564 s = 26m04s); **watcher-206 ĐÃ SPAWN (T56-206, replay-watch-206.sh pid 49109, START 11:39Z, boot fc4892ae — gap sau boot mới = 1.564 s)**.
- Cây lúc T01 đóng (md5 kiểm trên đĩa): **preview.tsx 881dfad9 — KHÔNG đổi so với đợt 205**; **media.ts ac89aeb2 — KHÔNG đổi**.

## §8. GHI CHÚ NGUỒN ĐÚNG cho các điểm T01 chưa kịp thấy khi đóng cờ

Các luồng đã có thư mục làm việc lúc T01 đóng (~11:40Z) ngoài T01: T2 (drift206.py, m-check206.py — T2-206 có thể đo (m) độc lập, KHỚP hay không thuộc T2-206 + parent), T4 (thư mục TRỐNG lúc 11:39Z — chưa viết gì), T9 (driver/sampler đang chạy), T56 (POSTBOOT_PASS + watcher-206 đã spawn — xem §7), T10 (thư mục mới tạo), P4. Chưa có `.done` nào của đợt 206 lúc T01 đóng; chưa có LIMITS nào khác để đối chiếu. Thư mục làm việc chỉ chứng minh đang làm, không chứng minh nội dung; các điểm thuộc các luồng đó trong LIMITS này CHƯA CÓ hoặc chỉ là giao việc từ (r)-205; T10-206 đính chính nếu LIMITS T01-206 sai; nguồn đúng cho các điểm đó là LIMITS từng luồng — tiền lệ T10-193 đính chính 2 khẳng định sai trong GAP §120 bản T01.

## §9. Đếm T01-206 (tạm — đếm CUỐI thuộc T10-206)

T01-206 KHÔNG đếm CUỐI đợt 206 — chỉ stage batch T01: **GAP + LIMITS, 2 entry / 2 đường dẫn / 1 file mới** (GAP đã có từ trước — không mới; LIMITS này là file mới). File paths: `phase9-round206-t01-boot.txt` (NUL-delimited, chỉ file text, không binary).

## §10. Findings T01-206

- **F-206-T01-1 — (m) #140 biên mỏng kỷ lục 0,282 s:** requeue +50,082 s, ngoài cửa [33; 49,8] chỉ 0,282 s. T2-206 + parent lưu ý khi phân loại CUỐI — sai số đồng hồ local (~1 s chậm so với CF) lớn hơn biên này; nếu T2 dùng mốc btime khác (vd. uptime -s vs /proc/stat btime lệch ~0,6 s) thì kết quả có thể đảo. T01 báo số thô theo /proc/stat btime 1795864406 (chuẩn các đợt trước).
- **F-206-T01-2 — Bản 0850Z không phải bản giả:** `round204-fabricated-0850Z/aggregate-204-prefilled.md` trùng byte với aggregate 204 thật (md5 9e93a3cc) — nhãn "prefilled" trên thư mục đó là sai sự thật; bản giả thật sự là bản viết lại 0904Z (57.310 B, md5 140c0a53). GAP §132 đã sửa theo hướng này (xem §4). T10-206 + parent lưu ý khi đối chiếu các thư mục cách ly.
- **F-206-T01-3 — Repair #140 xong trước survey:** dpkg.log đã 1.510 dòng + libevent CÓ lúc T01 survey 11:38Z (khác #137/#139) — T5/T56-206 làm việc rất sớm sau reboot; POSTBOOT_PASS đặt 11:39:31Z. Không ảnh hưởng survey 9 nguồn (journal/wtmp/btime độc lập với repair).
- **F-206-T01-4 — T4-206 chưa viết `windows.md` lúc T01 đóng (11:39Z):** không đối chiếu W1 được với T4; T01 tự báo KHÔNG VI PHẠM trên cơ sở cả hai đường W1-ACTIVE đều vắng + T01 không tạo file W1 nào.
- **F-206-T01-5 — T01-206 KHÔNG viết §134:** giao (r)-205 (5) chỉ giao survey boot + sửa trích dẫn §132/§133 — KHÔNG giao viết mục GAP mới cho đợt 206. GAP sau sửa dừng ở §133 (mục đợt 205) + bullet đính chính §132 đã sửa. Việc viết §134 (mục đợt 206) thuộc T10-206/parent quyết — T01-206 KHÔNG tạo § trùng, KHÔNG ghi đè § nào.

## §11. Checklist đóng cờ

- [x] Boot #140 survey 9 nguồn tươi, 2 lần đọc độc lập (§1)
- [x] (m) THÔ #140 = 0 + biên 0,282 s (§2)
- [x] Run 216 SUCCEEDED / 217 RUNNING / 208 ổn định (§3)
- [x] GAP §132 sửa trích dẫn + (15); §133 quét 0 sai (§4)
- [x] W1 kiểm cả hai đường, KHÔNG VI PHẠM (§5)
- [x] O8 KHÔNG chạy — thuộc T8-206 (§6)
- [x] LIMITS < 37.768 B; stage paths NUL; .done viết SAU KHI LIMITS đóng băng (tiền lệ F-205-T10-3)
