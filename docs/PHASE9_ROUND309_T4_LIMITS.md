# T4-309 — Yên #173 + W1 + DECODE — LIMITS

Đợt 309 mở sched 20:35:51Z 15/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo: aggregate 308 §14.2(l)(o)(q) + §11 T4-308 (yên #172 0 attempt cửa không mở, chuỗi 0-valid GIỮ 37, P3' GIỮ 82, bar tickCost GIỮ 60 ms; W1 0 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm GIỮ 2, vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; DECODE GIỮ 304; (q) giao T4-309 yên #173 + W1, gate0 check-only dự phòng, kiểm cờ T56 sớm, nộp đủ 3 cờ trước FREEZE); T4-308 LIMITS mẫu.

## §0. Verdict (parent phán FINAL)

- **Yên #173: 0 ATTEMPT — cửa yên KHÔNG MỞ trước hạn cắt poller 22:12Z.** Boot đầu đợt `4c389910-0d7c-46a3-9169-79290fef5c4e` uptime -s 20:34:59Z (boot mới ngay trước mở đợt, sau fb8d0a5b uptime -s 19:55:15Z ghi ở §14.2(b)-308 — reboot quanh mở đợt, parent/T01 phán số thứ tự); **reboot tiếp trong đợt**: poll cuối trên boot cũ #90 21:57:23Z, boot hiện tại `045ef44a-4982-4e85-897f-82c21b6484ce` uptime -s 21:57:00Z (kiểm trực tiếp; poller/monitor chết theo reboot, T4 resume poller POLL_RESUME=90 POLL_INST=i2 + monitor lúc 22:00:14Z sau gate CLEAR, poll #91–#104 trên boot mới). Kit `round309-t4/` clone từ round308-t4 (25 file, sed 308→309 + fallback round306-t56→round307-t56 + #172→#173, deadline poller 22:12Z, monitor END 22:22Z, khe tách-pha 20:45:51Z); check-files Đủ file/md5 đúng trước attempt (setup, preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 20:45:22Z, monitor full-path ngay sau; 104 poll (checkpoint ~/.cache + poll-t4.log xả đủ), poller verdict `HET HAN CHO 22:12Z — 0 attempt`, thoát 22:12:38Z; monitor không khởi lại poller có verdict (22:13:17Z). Cờ T56 `chua-co` 104/104 poll (kiểm sớm từ poll #1, tới lúc chốt chỉ có POSTBOOT_FINAL-bc0490d0-T56-309, không có POSTBOOT_PASS); gate0 dự phòng check-only KHÔNG PASS lần nào (postboot_exit=1 mọi poll có chạy, dpkg_lines=2 suốt đợt — khác đợt 308 dpkg_lines 1.569) nên gate0=khong-dat 104/104, gate A cũng đỏ đồng thời (DECODE 20:51–21:56Z, load/blockers/lock t8/t56 sau GO/reboot). Poll cuối #104 22:11:53Z: gate0=khong-dat, RAM 2.290MB, load1 6,19, load5 6,16, blockers 2, lock-co t56-round309, decode-flag=0. tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất GIỮ 37** (0 attempt cửa không mở, tiền lệ đợt 303/305/306/307/308; parent quyết); sổ/median chain GIỮ; labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (không attempt mới).
- **W1-309: 0 CỬA** (0 attempt nên marker W1-ACTIVE không đặt lần nào; vá 5 đường + monitor full-path + timeout 3.600 s giữ trên đĩa nhưng không có cửa thật để kiểm chứng đợt này, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất GIỮ 2** (0 cửa; parent quyết FINAL). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-309: khung poll T4 smoke flag=1 poll #9 20:51:25Z → flag=0 poll #13 20:54:26Z; driver flag=1 poll #14 20:55:52Z → flag=0 poll #89 21:56:38Z (GO giữa poll #88 21:55:53Z flag=1 và poll #89)** (decode-windows-309.txt, poller trích lúc thoát 22:12:38Z). **0 file T4 mtime trong hai cửa [20:51:25Z, 20:54:26Z] và [20:55:52Z, 21:56:38Z]** (scan python trực tiếp round309-t4; log poll đệm RAM trong DECODE, xả sau GO — poll-t4.log birth trước smoke, mtime 22:12:38Z sau GO; postboot check-only log i1-13 mtime 20:55:06Z nằm giữa hai cửa theo khung poll). Không ứng viên daemon-append/ghi-trong-cửa của T4 tự khai đợt này. Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot đầu đợt: `4c389910-0d7c-46a3-9169-79290fef5c4e`, uptime -s 20:34:59Z 15/12** (kiểm trực tiếp; khác fb8d0a5b uptime -s 19:55:15Z ghi ở §14.2(b)-308 — có reboot sau đóng 308, ngay trước mở 309). **Reboot trong đợt:** poll #90 21:57:23Z là poll cuối trên 4c389910; boot hiện tại `045ef44a-4982-4e85-897f-82c21b6484ce` uptime -s 21:57:00Z (kiểm trực tiếp lúc resume + lúc chốt), poll #91–#104 trên boot mới. Poller/monitor chết theo reboot; T4 resume 22:00:14Z (POLL_RESUME=90, gate CLEAR trước khi khởi). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot.

## §2. Poller / kit

- Kit clone 20:44Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate309 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/resume sau reboot/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; không cửa W1 thật đợt này.
- Poller 20:45:22Z + monitor ngay sau; reboot ~21:57Z giết cả hai; resume poller POLL_RESUME=90 POLL_INST=i2 + monitor 22:00:14Z; poller verdict hết hạn cắt 22:12Z (poll cuối #104 22:11:53Z: gate0=khong-dat, RAM 2.290MB, load1 6,19, load5 6,16, blockers 2, lock-co t56-round309, decode-flag=0), thoát 22:12:38Z; monitor không khởi lại poller có verdict (22:13:17Z).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM, 0 file T4 mtime trong các cửa DECODE theo scan trực tiếp.

## §3. Attempt — 0/3, cửa không mở

Gate0 chính không đạt (cờ T56 chua-co 104/104 poll), gate0 dự phòng check-only không PASS lần nào (postboot_exit=1, dpkg_lines=2 suốt đợt), và gate A không bao giờ xanh đồng thời (DECODE 20:51–21:56Z, reboot ~21:57Z, load/blockers/lock t8/t56 sau GO) nên 0 attempt, ngân sách 3/3 không tiêu. Đề xuất: chuỗi 0-valid GIỮ 37 (tiền lệ 303/305/306/307/308); bar GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ/median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 attempt).

## §5. W1 — 0 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường không đặt lần nào (0 attempt); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất GIỮ 2, parent quyết. Không vi phạm W1 (không cửa).

## §6. DECODE — khung poll/driver + tự khai

- Poll T4: smoke flag=1 poll #9 20:51:25Z → flag=0 poll #13 20:54:26Z; driver flag=1 poll #14 20:55:52Z → flag=0 poll #89 21:56:38Z, GO giữa poll #88/#89 (decode-windows-309.txt, poller trích lúc thoát 22:12:38Z).
- 0 file T4 mtime trong smoke/driver (scan python trực tiếp). Không ứng viên daemon-append/ghi-trong-cửa của T4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS: T01, T1, T2, T5, T7, T9 (6 lane). Chưa thấy lúc chốt: T4 (file này), P1, P2, P3, P4, T56, T8, T10. Suppressed +0 khớp không cửa W1 đợt này.

## §8. Chuỗi / neo

Yên #173: 0 attempt cửa không mở, P3' GIỮ 82, 0-valid đề xuất GIỮ 37; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất GIỮ 2. DECODE GO giữa 21:55:53–21:56:38Z, 0 file T4 trong cửa. Preview.tsx GIỮ 0160a9e2. Boot 4c389910 uptime -s 20:34:59Z → reboot trong đợt → 045ef44a uptime -s 21:57:00Z.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa DECODE/W1 của T4; mọi ghi tay qua gate309 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên, không kích hoạt timeout, không cửa thật để kiểm chứng đợt này.
- Reboot trong đợt (~21:57Z) giết poller/monitor; T4 resume poller+monitor 22:00:14Z sau gate CLEAR và tiếp tục tới verdict hết hạn cắt 22:12Z — không kết thúc giữa chừng.
- Nộp trước FREEZE 22:35Z: GO ~21:56Z + poller hết hạn cắt 22:12Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round309-t4.txt (LIMITS này + .done).
