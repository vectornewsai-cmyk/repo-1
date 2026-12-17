# T4-305 — Yên #169 + W1 + DECODE — LIMITS

Đợt 305 mở sched 05:35:51Z 15/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. Lane T4 nộp đủ 3 cờ TRƯỚC FREEZE, tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274). Neo: aggregate 304 §14.2(l)(o)(q) (yên #168 3 attempt 0 hợp lệ median 70/67/66, chuỗi 0-valid 36 → 37, bar tickCost GIỮ 60 ms; W1 3 cửa, suppressed 197 → 199, chuỗi 0-vi-phạm 1 → 2, vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; DECODE GIỮ 304; (q) giao T4-305 yên #169 + W1, gate0 check-only dự phòng, nộp đủ 3 cờ trước FREEZE); T4-304 LIMITS mẫu (hidden round304-t4/T4_LIMITS.md).

## §0. Verdict (parent phán FINAL)

- **Yên #169: 0 ATTEMPT — cửa yên KHÔNG MỞ trước hạn cắt poller 07:12Z.** Boot suốt đợt `ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7`, btime 05:27:46Z 15/12 (trước đợt mở; boot 9657dc45 của đợt 304 đã chết — reboot giữa hai đợt, T01/parent phán số). Kit `round305-t4/` clone từ round304-t4 (25 file, sed 304→305, deadline poller 07:12Z, monitor END 07:22Z, khe tách-pha 05:45:51Z); check-files Đủ file/md5 đúng; bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 05:39:27Z, monitor ngay sau; 119 poll, poller thoát 07:12:26Z verdict `HET HAN CHO 07:12Z — 0 attempt`. Gate0 không đạt suốt đợt: cờ T56 `chua-co` mọi poll; check-only dự phòng (quyết 143(j)) bỏ qua trong DECODE (F-227-T4-2), chạy sau GO từ poll #110 07:04:34Z cho postboot_exit=1 (apt replay chưa xong: dpkg_lines=2 mọi poll, thiếu libevent/libEGL/libavif/libdw/libevdev + GST hệ thống, apt=1 từ poll #113). Gate A cuối đợt cũng đỏ: poll #119 load1 13,02/load5 8,91/blockers 1. tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất GIỮ 37** (0 attempt cửa không mở, tiền lệ đợt 303 GIỮ; parent quyết); sổ/median chain GIỮ; labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (không attempt mới).
- **W1-305: 0 CỬA** (0 attempt nên marker W1-ACTIVE không đặt lần nào; vá 5 đường + monitor full-path + timeout 3.600 s giữ trên đĩa nhưng không có cửa thật để kiểm chứng đợt này, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất GIỮ 2** (0 cửa; parent quyết FINAL). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-305: khung poll T4 flag=1 từ poll #8 05:45:07Z tới poll #109 07:03:48Z, flag=0 lại poll #110 07:04:34Z; driver P3 marker DECODE-MEASURING đặt 05:48:26Z, GO 07:04:34Z** (driver-305.log trên đĩa; long/a/b/c/d xong exit=0). **0 file T4 mtime trong cửa [05:44Z, 07:04:34Z]** (find trực tiếp round305-t4; log poll đệm RAM/checkpoint ngoài cây quét trong DECODE, xả sau GO). Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3 §13/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll).

## §1. Boot / reboot

- **Boot suốt đợt: `ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7`, btime 05:27:46Z 15/12** (trước đợt mở 05:35:51Z; boot 9657dc45 đợt 304 đã chết — reboot giữa hai đợt). Apt replay chưa hoàn tất trong khung poller: dpkg_lines=2 từ poll #1 tới #119, apt=1 từ poll #113 07:06:50Z; POSTBOOT check-only exit=1 (thiếu libs/GST hệ thống, xem postboot-t4-305-gate0wait-i1-110.log). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot.

## §2. Poller / kit

- Kit clone 05:39Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup: **ĐỦ FILE, md5 đúng**. Gate305 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; không cửa W1 thật đợt này.
- Poller 05:39:27Z + monitor ngay sau; poller thoát 07:12:26Z hết hạn cắt (verdict HET HAN CHO, gate đỏ poll cuối #119: gate0 postboot_exit=1, load1 13,02, load5 8,91, blockers 1); monitor ghi 0 attempt-done, không khởi lại poller có verdict.
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM (checkpoint ngoài cây quét), 0 file T4 mtime trong cửa DECODE theo find trực tiếp.

## §3. Attempt — 0/3, cửa không mở

Gate0 không đạt (cờ T56 chua-co; check-only sau GO postboot_exit=1, apt replay chưa xong dpkg_lines=2) và gate A đỏ cuối đợt (load/blockers) nên 0 attempt, ngân sách 3/3 không tiêu. Đề xuất: chuỗi 0-valid GIỮ 37 (tiền lệ 303); bar GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ/median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 attempt).

## §5. W1 — 0 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường không đặt lần nào (0 attempt); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất GIỮ 2, parent quyết. Không vi phạm W1 (không cửa).

## §6. DECODE — khung poll/driver + tự khai

- Poll T4: flag=1 poll #8 05:45:07Z → poll #109 07:03:48Z, flag=0 poll #110 07:04:34Z (decode-windows-305.txt, poller trích lúc thoát 07:12:26Z). Driver P3: marker đặt 05:48:26Z, GO 07:04:34Z, long/a/b/c/d exit=0 (driver-305.log).
- 0 file T4 mtime trong [05:44Z, 07:04:34Z] (find trực tiếp). Khung S1/G1/D + scan ứng viên thuộc P3 §13/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS: T01, T1, T2, T5, T7, T9 (6 lane). Chưa thấy lúc chốt: T4 (file này), P1, P2, P3, P4, T56, T8, T10. Suppressed +0 khớp không cửa W1 đợt này.

## §8. Chuỗi / neo

Yên #169: 0 attempt cửa không mở, P3' GIỮ 82, 0-valid đề xuất GIỮ 37; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất GIỮ 2. DECODE GO 07:04:34Z, 0 file T4 trong cửa. Preview.tsx GIỮ 0160a9e2. Boot ac2d010b btime 05:27:46Z 15/12 suốt đợt.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa DECODE/W1 của T4; mọi ghi tay qua gate305 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên, không kích hoạt timeout, không cửa thật để kiểm chứng đợt này.
- Nộp trước FREEZE: 3 cờ T4-305 nộp trước FREEZE 07:35Z (tiếp tục sau GO 07:04:34Z, không kết thúc giữa chừng).

---
Batch stage: phase9-round305-t4.txt (LIMITS này + .done).
