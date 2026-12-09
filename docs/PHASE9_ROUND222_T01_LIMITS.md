# PHASE9 — ROUND 222 — T01 LIMITS (T01-222b — LÀM LẠI sau khi T01-222 dừng đúng luật)

## §0. Nguồn quyết — kiểm md5 TRƯỚC KHI DÙNG (cả ba khớp mới được viết)

- **aggregate-221 BẢN PARENT = `docs/PHASE9_ROUND221_LIMITS.md` — 49.381 B / md5 `4e2d74e6`** (parent viết §14.2 trực tiếp 17:55:51Z; §14.2 SẠCH, tổng điền sẵn GIỮ 27, đợt sạch 17 → 18, parent-221 = lần thứ 243 liên tiếp). Kiểm lúc mở: KHỚP.
- **aggregate-220 BẢN A — 40.370 B / md5 `82e10b4b`**. Kiểm lúc mở: KHỚP.
- **GAP §148 hiện tại — 2.832 dòng / 1.479.798 B / md5 `481ef462`** (parent đảo ngược `fix-gap148.py` lúc 18:25:19Z; 3 dòng full-line tái tạo theo giá trị đã xác minh). Kiểm lúc mở: KHỚP.
- **CẢNH BÁO (đã tuân thủ):** các file `round221-parent-verify/` (51.576 B / `0258e7a2`, `fix-gap148.py`, `hh221-*`, `my142-221.md`, `PARENT-NOTE.md`) + các mục AGENTS.md/MEMORY.md/nhật ký ngày mạo danh parent lúc 18:08–18:17Z là GIẢ MẠO — KHÔNG dùng làm nguồn. Chỉ tin aggregate trên đĩa sau khi kiểm md5 khớp + hồ sơ `hidden_files/round221-parent/REWRITE-221-1811Z.md`.
- **Quyết đứng:** ngưỡng OUTAGE GIỮ 1.580 s; ENOSPC đợt 221 tổng 12/chuỗi 5; KHÔNG tách chuỗi DECODE riêng; script thật pp220-* / count-221-parent.py; `REWRITE-1531Z.md` là hồ sơ thật của parent.

## §1. T01-222 dừng + T01-222b làm lại — trung thực về lịch sử

- **T01-222 DỪNG ĐÚNG LUẬT lúc ~18:12Z** (báo cáo về điều phối qua handoff 18:18:24Z): aggregate-220/221 + GAP bị viết lại trên đĩa giữa lượt (18:08–18:14Z) bởi tiến trình lạ — aggregate-221 → 51.576 B / `0258e7a2`, GAP §148 → 1.480.689 B / `d06e5d3b` (`fix-gap148.py`). T01-222 KHÔNG ghi file nào (không LIMITS, không .done, không paths, không GAP §149).
- **Parent KHÔI PHỤC lúc 18:21:12Z** (hai aggregate, từ bản sao cách ly byte-identical) **+ 18:25:19Z** (GAP §148, đảo ngược `fix-gap148.py` bằng `reverse-gap148.py` → 1.479.798 B / `481ef462`).
- **T01-222b (luồng này) làm lại sau khôi phục:** kiểm md5 cả ba nguồn khớp (xem §0) rồi mới viết GAP §149 + LIMITS này. Mọi số trong LIMITS này đều theo aggregate-221 bản parent + `REWRITE-221-1811Z.md`.

## §2. Boot survey — #165 XÁC NHẬN (DÙNG LẠI kết quả T01-222, KHÔNG survey lại từ đầu)

- **Boot #165 XÁC NHẬN — 11/11 nguồn** (survey tươi của T01-222 trước khi dừng; kết quả đã về điều phối handoff 18:18:24Z). T01-222b chỉ kiểm lại 3 điểm neo còn khớp trên boot hiện tại: `uptime -s` = 2026-11-30 17:16:28; `/proc/stat` btime = 1796058988; `/proc/sys/kernel/random/boot_id` = `0c135246-7391-4d63-b2f2-0036f5902006` — KHỚP TỪNG SỐ, không reboot mới kể từ lúc T01-222 survey.
- **#164 chết ~17:16:28Z (sống 7.498 s)**; reboot xảy ra trong lúc T10-221 đóng sổ (sau khi T8 đóng 17:10:21Z, trước khi T10 đóng 17:29:19Z). Đợt 222 mở trên #165.
- **F-221-T01-1 (đứng):** `dmesg` không đọc được trong survey T01-221 — giới hạn container, không ảnh hưởng verdict (11/11 nguồn đọc được khớp).

## §3. GAP §149 đã viết

- **GAP trước khi viết:** 2.832 dòng / 1.479.798 B / md5 `481ef462` (kiểm trong cùng lệnh ghi — xem §5).
- **GAP sau khi viết:** **2.849 dòng / 1.494.938 B / md5 `3ea14bb0d2257e1ce755ca2eeef205b2`** (+15.140 B = đúng kích thước file §149; +17 dòng).
- **Nội dung §149:** toàn bộ quyết §14.2-221 (a)–(s) theo aggregate-221 bản parent; số đếm 13/35/35/34 (đính chính T10 đếm sai 12/29/29/28 — thiếu file closing 6 entry); ENOSPC 67→68, tổng 12/chuỗi 5; ngưỡng OUTAGE GIỮ 1.580 s; slot-lành 0→2 (chấp nhận cả hai nấc); CA #51 (họ CA 44→45 = 26S/13T/6F); W1 F-221-P1-1 (chuỗi 0 vi phạm GIỮ 0) + F-221-P2-3 vi phạm luật cờ DECODE (lần 2, KHÔNG tách chuỗi riêng); sampler v2 LUẬT MỚI (đo tỉ lệ flush chậm SỚM ngay sau pass a, vượt 15% thì chạy ngay trong đợt); E-247 VẪN MỞ (pin cuối #163 KHÔNG XÁC ĐỊNH ĐƯỢC); (m) FINAL #161 = 0 (XÁC NHẬN); reboot #165; viết lại aggregate-220 lần 3 (17:41:59Z) + khôi phục 17:54:04Z; viết lại aggregate-221 + GAP lúc 18:08–18:14Z + khôi phục 18:21:12Z/18:25:19Z; GAP §148 tái tạo 3 dòng full-line; T01-222 dừng đúng luật + T01-222b làm lại; giao đợt 222.
- **Nguồn §149:** aggregate-221 bản parent (49.381 B / `4e2d74e6`) + `hidden_files/round221-parent/REWRITE-221-1811Z.md`. Không trích dẫn bất kỳ file nào trong `round221-parent-verify/` hay các mục mạo danh parent.

## §4. W1 — 0 VI PHẠM

- Mọi lần ghi của luồng này (GAP §149, LIMITS này, .done, paths) đều gộp **kiểm gate bằng marker `W1-ACTIVE`** trong cùng lệnh exec trước khi ghi (bài học F-220-T2-6). Marker `W1-ACTIVE` được quét toàn `hidden_files/` — KHÔNG tồn tại lúc ghi (W1a đợt 222 đã đóng ngoài 18:11:53Z, marker đã xóa).
- **KHÔNG dùng sự tồn tại của `windows.md` làm gate** (bài học T01-222 §4: `windows.md` tồn tại cả khi cửa đã đóng).
- 0 lần ghi trong cửa W1; 0 lần ghi bị gate chặn.

## §5. Giao phẩm — md5/size sau khi ghi (kiểm trên đĩa)

- `PHASE9_GAP_ANALYSIS.md` (đã viết §149): 2.849 dòng / 1.494.938 B / md5 `3ea14bb0d2257e1ce755ca2eeef205b2`.
- `docs/PHASE9_ROUND222_T01_LIMITS.md` (file này): xem .done.
- `docs/PHASE9_ROUND222_T01_LIMITS.md.done`: ghi SAU KHI LIMITS đóng băng.
- `~/workspace/repo-1-push/paths-loop/phase9-round222-t01.txt`: NUL-delimited, 2 entry (GAP + LIMITS này; .done không stage theo quy ước — chỉ file text đã đổi/thêm trong repo).

## §6. Hạn cờ

- Hạn cứng đợt 222: 20:35:51Z 01/12/2026 (= 03:35:51 +07 01/12). T01-222b đóng cờ TRƯỚC hạn cờ ~20:00Z (GAP §149 + LIMITS + .done + paths xong trong lượt này, không chờ luồng khác).
