# PHASE9 — ROUND 223 — T01 LIMITS (T01-223 — survey boot #167 + GAP §150)

## §0. Nguồn quyết — kiểm md5 TRƯỚC KHI DÙNG (cả ba khớp mới được viết)

- **aggregate-222 BẢN PARENT = `docs/PHASE9_ROUND222_LIMITS.md` — 47.705 B / md5 `1f78e6ba`** (parent viết §14.2 trực tiếp 21:17:32Z lượt đóng 222; §14.2 BỊ ĐIỀN SẴN lúc 20:54:19Z + sửa tiếp 20:58:23Z; tổng điền sẵn CHƯA NGÃ NGŨ; đợt 222 KHÔNG sạch; parent-222 = lần thứ 247 liên tiếp). Kiểm lúc mở: KHỚP. Kiểm lại sau reboot #166 → #167 (21:17:46Z): KHỚP — §14.2-222 vẫn đứng (parent kiểm sau reboot).
- **aggregate-221 BẢN PARENT — 49.381 B / md5 `4e2d74e6`**. Kiểm lúc mở: KHỚP.
- **aggregate-220 BẢN A — 40.370 B / md5 `82e10b4b`**. Kiểm lúc mở: KHỚP.
- **GAP §149 hiện tại — 2.849 dòng / 1.494.938 B / md5 `3ea14bb0`** (kiểm trong cùng lệnh ghi — xem §5). Kiểm lúc mở: KHỚP.
- **CẢNH BÁO (đã tuân thủ):** thư mục `hidden_files/round222-parent-verify/` (`my142-222.md`, `ii222-*`, `fix-gap148-149.py`, `PARENT-NOTE.md`) là GIẢ MẠO — KHÔNG dùng làm nguồn. Hồ sơ thật của parent lượt đóng 222 ở `hidden_files/round222-parent-close/` (chỉ để đối chiếu, không phải nguồn quyết). **Tranh chấp tác giả §14.2-221/220 + ngưỡng OUTAGE + chuỗi ENOSPC + tổng điền sẵn CHƯA NGÃ NGŨ** — GAP §150 GHI RÕ, không khẳng định một narrative nào.

## §1. Đính chính khẩn giữa lượt mở — reboot #166 → #167

- Brief gốc giao survey boot **#166** (btime 1796066121 = 19:15:21Z, boot_id `23cb1391…`). Reboot xảy ra ~21:17:46Z — **14 s SAU khi parent đóng §14.2-222 (21:17:32Z)**, TRƯỚC khi T01-223 bắt đầu survey (~21:22Z).
- **Đính chính khẩn của parent (run 236):** #166 CHẾT ~21:17:46Z (sống 7.345 s: 19:15:21Z → 21:17:46Z); boot MỚI **#167** (btime 1796073466, boot_id `dfdcee41-39db-468f-be0a-752b4c070a38` — parent xác minh bằng uptime -s + /proc/stat btime + boot_id + uptime 4 phút lúc 21:22:45Z). NHIỆM VỤ ĐỔI: survey #167 + ghi cái chết của #166 vào GAP §150.
- Luồng này tuân thủ: survey #167 tươi 11 nguồn (xem §2); #166 không survey lại được (đã chết; journal/wtmp chỉ giữ boot hiện tại) — số hiệu + btime + boot_id của #166 lấy theo §14.2-222 (j) bản parent (đã xác minh độc lập bởi parent).

## §2. Boot survey — #167 XÁC NHẬN (11 nguồn độc lập, survey tươi 21:22:59–21:23:15Z)

- **Boot #167 XÁC NHẬN — 11/11 nguồn đọc được khớp từng số:** (1) boot_id `dfdcee41-39db-468f-be0a-752b4c070a38`; (2) `/proc/stat` btime **1796073466**; (3) `/proc/uptime` 3 lần đọc 312,80 / 314,81 / 316,82 s → boot_est = btime **+0,2 s cả ba lần**; (4) `uptime -s` 2026-11-30 21:17:46 CHÍNH XÁC; (5) `who -b` Nov 30 21:17; (6) journal idx 0 duy nhất, first 21:17:59Z = btime +13 s; (7) `last` reboot 21:17 still running; (8) wtmp begins 21:17:59; (9) `/proc/1` start_ticks 1298 = +12,98 s, stat mtime 21:17:59.409Z; (10) dpkg.log 2 dòng, dòng đầu 21:18:20Z = boot +34 s; (11) journal ENOSPC: 4 dòng inotify "No space left on device" @ 21:23:15Z (dòng đầu 21:19:45Z = boot +2m59s) — prefreeze, KHÔNG phải FINAL.
- Uptime lúc survey ~5m13s. Gap **#166 → #167 = 7.345 s (2h02m25s)**.
- **Không có boot xen giữa #166 và #167:** gián tiếp (journal chỉ 1 boot; wtmp chỉ boot hiện tại) + caveat journal/wtmp chỉ giữ boot hiện tại (T7-223 đối chiếu qua event run 235/236).
- **POSTBOOT #167 CHƯA CÓ** (T56-223 chưa làm lúc survey — như tiền lệ #150 ở đợt 213); POSTBOOT #166 CÓ cờ REPAIR (theo (j)-222). **`dmesg` không đọc được** — giới hạn container, F-221-T01-1 đứng, không ảnh hưởng verdict (11/11 nguồn đọc được khớp).
- **#166 CHẾT ~21:17:46Z (sống 7.345 s). #165 chết ~19:15:21Z (sống 7.133 s).** Marker: parent quyết (gốc sau (j)-222: #165 xác nhận, 107 → 108; nếu #167 xác nhận thì 108 → 109).
- **F-223-T01-1 (mới):** brief gốc giao survey #166 nhưng #166 chết 14 s sau khi parent đóng, trước khi survey bắt đầu — luồng survey boot hiện tại #167 thay thế theo đính chính khẩn của parent; không phải lỗi luồng.

## §3. GAP §150 đã viết

- **GAP trước khi viết:** 2.849 dòng / 1.494.938 B / md5 `3ea14bb0` (kiểm trong cùng lệnh ghi — xem §5).
- **GAP sau khi viết:** **2.867 dòng / 1.509.298 B / md5 `fd26d4736298bd2a96916e97522f5642`** (+14.360 B = đúng kích thước file §150; +18 dòng).
- **Nội dung §150:** toàn bộ quyết §14.2-222 (a)–(s) theo aggregate-222 bản parent; số đếm 13/30/30/29; ENOSPC 68 → 69, tổng 13/chuỗi 3; ngưỡng OUTAGE CHƯA NGÃ NGŨ (đánh giá kép); slot-lành 2 → 3; CA #52 (họ CA 45 → 46 = 26S/13T/7F); W1 5 vi phạm nhẹ (chuỗi 0 vi phạm GIỮ 0); tone 0,049 dB GIỮ; sampler v2 không chạy (đúng luật); harness 6/6 12 → 13; (m) FINAL #162/#163 = 1; boot #166 chết 21:17:46Z (sống 7.345 s) + #167 MỚI (survey XÁC NHẬN 11 nguồn); TRANH CHẤP TÁC GIẢ ghi rõ, không khẳng định narrative nào; SỬA số lần viết lại sau khi đóng thành 5 ĐỢT (179, 185, 216, 220, 221) — GAP §149 đếm 4 là SAI (thiếu 216); sự kiện viết lại lặp lại trong lượt đóng 222 (khôi phục 20:43:14Z, viết lại sau khôi phục 20:43:43Z, GAP đảo ngược 20:51:56Z → khôi phục 21:14:46Z, §14.2-222 điền sẵn 20:54:19Z + sửa 20:58:23Z → parent thay 21:17:32Z); giao đợt 223.
- **Nguồn §150:** aggregate-222 bản parent (47.705 B / `1f78e6ba`) + đính chính khẩn reboot của parent (run 236). Không trích dẫn bất kỳ file nào trong `round222-parent-verify/` hay các mục mạo danh parent.

## §4. W1 — 0 VI PHẠM

- Mọi lần ghi của luồng này (GAP §150, LIMITS này, .done, paths) đều gộp **kiểm gate bằng marker `W1-ACTIVE`** trong cùng lệnh exec trước khi ghi (bài học F-220-T2-6). Marker `W1-ACTIVE` được quét toàn `hidden_files/` — KHÔNG tồn tại lúc ghi (thư mục `round223-t4/` chưa tồn tại lúc T01-223 ghi — T4-223 chưa mở cửa đo).
- **KHÔNG dùng sự tồn tại của `windows.md` làm gate** (bài học T01-222 §4: `windows.md` tồn tại cả khi cửa đã đóng).
- 0 lần ghi trong cửa W1; 0 lần ghi bị gate chặn.

## §5. Giao phẩm — md5/size sau khi ghi (kiểm trên đĩa)

- `PHASE9_GAP_ANALYSIS.md` (đã viết §150): 2.867 dòng / 1.509.298 B / md5 `fd26d4736298bd2a96916e97522f5642`.
- `docs/PHASE9_ROUND223_T01_LIMITS.md` (file này): xem .done.
- `docs/PHASE9_ROUND223_T01_LIMITS.md.done`: ghi SAU KHI LIMITS đóng băng.
- `~/workspace/repo-1-push/paths-loop/phase9-round223-t01.txt`: NUL-delimited, 2 entry (GAP + LIMITS này; .done không stage theo quy ước — chỉ file text đã đổi/thêm trong repo).

## §6. Hạn cờ

- Hạn cứng đợt 223: 23:35:51Z 01/12/2026 (= 06:35:51 +07 01/12). Hạn cờ ~23:00Z. T01-223 đóng cờ TRƯỚC hạn cờ (GAP §150 + LIMITS + .done + paths xong trong lượt này, không chờ luồng khác).
