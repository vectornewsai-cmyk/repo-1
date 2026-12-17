# T4-308 — Yên #172 + W1 + DECODE — LIMITS

Đợt 308 mở sched 17:35:51Z 15/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo: aggregate 307 §14.2(l)(o)(q) + §11 T4-307 (yên #171 0 attempt cửa không mở, chuỗi 0-valid GIỮ 37, P3' GIỮ 82, bar tickCost GIỮ 60 ms; W1 0 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm GIỮ 2, vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; DECODE GIỮ 304; (q) giao T4-308 yên #172 + W1, gate0 check-only dự phòng, kiểm cờ T56 sớm, nộp đủ 3 cờ trước FREEZE); T4-307 LIMITS mẫu.

## §0. Verdict (parent phán FINAL)

- **Yên #172: 0 ATTEMPT — cửa yên KHÔNG MỞ trước hạn cắt poller 19:12Z.** Boot đợt này `bc0490d0-a2c8-4653-b068-a3a74516fc37` uptime -s 17:43:11Z (boot mới sau boot #321 796822de của đợt 307 — reboot quanh/giữa mở đợt, parent/T01 phán số thứ tự; không reboot thêm trong lúc poller chạy). Kit `round308-t4/` clone từ round307-t4 (25 file, sed 307→308 + fallback round305-t56→round306-t56 + #171→#172, deadline poller 19:12Z, monitor END 19:22Z, khe tách-pha 17:45:51Z); check-files Đủ file/md5 đúng trước attempt (setup, preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 17:55:37Z, monitor full-path ngay sau; 94 poll (checkpoint ~/.cache + poll-t4.log xả đủ), poller verdict `HET HAN CHO 19:12Z — 0 attempt`, thoát 19:12:22Z; monitor không khởi lại poller có verdict (19:12:42Z). Cờ T56 `chua-co` 94/94 poll (kiểm sớm từ poll #1, tới lúc chốt chỉ có POSTBOOT_FINAL-796822de/9d3ee1eb round308-t56, không có POSTBOOT_PASS); gate0 dự phòng check-only chỉ PASS từ poll #89 19:07:14Z (sau GO, postboot_exit=0, dpkg_lines 1.569) — nhưng gate A đỏ đồng thời (load/blockers/lock t56-round308). Poll cuối #94 19:11:11Z: gate0=T4-check-only, RAM 4.752MB, load1 12,02, load5 7,91, blockers 6, lock-co, decode-flag=0. tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất GIỮ 37** (0 attempt cửa không mở, tiền lệ đợt 303/305/306/307; parent quyết); sổ/median chain GIỮ; labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (không attempt mới).
- **W1-308: 0 CỬA** (0 attempt nên marker W1-ACTIVE không đặt lần nào; vá 5 đường + monitor full-path + timeout 3.600 s giữ trên đĩa nhưng không có cửa thật để kiểm chứng đợt này, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất GIỮ 2** (0 cửa; parent quyết FINAL). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-308: khung poll T4 smoke flag=1 poll #9 18:02:01Z → flag=0 poll #15 18:06:34Z; driver flag=1 poll #17 18:08:04Z → flag=0 poll #89 19:07:14Z (GO giữa poll #88 19:06:29Z flag=1 và poll #89)** (decode-windows-308.txt, poller trích lúc thoát 19:12:22Z). **0 file T4 mtime trong hai cửa [18:02:01Z, 18:06:34Z] và [18:08:04Z, 19:07:14Z]** (scan python trực tiếp round308-t4; log poll đệm RAM trong DECODE, xả sau GO — poll-t4.log birth 17:55:37Z trước smoke, mtime 19:12:22Z sau GO). Không ứng viên daemon-append/ghi-trong-cửa của T4 tự khai đợt này. Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot đợt này: `bc0490d0-a2c8-4653-b068-a3a74516fc37`, uptime -s 17:43:11Z 15/12** (kiểm trực tiếp; khác boot #321 796822de uptime -s 15:41:19Z cuối đợt 307 — có reboot sau đóng 307, quanh lúc mở 308). Không reboot thêm trong khung poller 17:55:37–19:12:22Z (boot_id không đổi mọi poll + kiểm trực tiếp lúc chốt). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot.

## §2. Poller / kit

- Kit clone 17:53Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate308 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; không cửa W1 thật đợt này.
- Poller 17:55:37Z + monitor ngay sau; poller verdict hết hạn cắt 19:12Z (poll cuối #94 19:11:11Z: gate0=T4-check-only, RAM 4.752MB, load1 12,02, load5 7,91, blockers 6, lock-co t56-round308, decode-flag=0), thoát 19:12:22Z; monitor không khởi lại poller có verdict.
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM, 0 file T4 mtime trong các cửa DECODE theo scan trực tiếp.

## §3. Attempt — 0/3, cửa không mở

Gate0 chính không đạt (cờ T56 chua-co 94/94 poll), gate0 dự phòng check-only chỉ PASS từ poll #89 19:07:14Z sau GO, và gate A không bao giờ xanh đồng thời (DECODE 18:02–19:07Z, load/blockers/lock t56 sau GO) nên 0 attempt, ngân sách 3/3 không tiêu. Đề xuất: chuỗi 0-valid GIỮ 37 (tiền lệ 303/305/306/307); bar GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ/median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 attempt).

## §5. W1 — 0 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường không đặt lần nào (0 attempt); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất GIỮ 2, parent quyết. Không vi phạm W1 (không cửa).

## §6. DECODE — khung poll/driver + tự khai

- Poll T4: smoke flag=1 poll #9 18:02:01Z → flag=0 poll #15 18:06:34Z; driver flag=1 poll #17 18:08:04Z → flag=0 poll #89 19:07:14Z, GO giữa poll #88/#89 (decode-windows-308.txt, poller trích lúc thoát 19:12:22Z).
- 0 file T4 mtime trong smoke/driver (scan python trực tiếp). Không ứng viên daemon-append/ghi-trong-cửa của T4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS: T01, T1, T2, T5, T7, T9 (6 lane). Chưa thấy lúc chốt: T4 (file này), P1, P2, P3, P4, T56, T8, T10. Suppressed +0 khớp không cửa W1 đợt này.

## §8. Chuỗi / neo

Yên #172: 0 attempt cửa không mở, P3' GIỮ 82, 0-valid đề xuất GIỮ 37; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất GIỮ 2. DECODE GO giữa 19:06:29–19:07:14Z, 0 file T4 trong cửa. Preview.tsx GIỮ 0160a9e2. Boot bc0490d0 uptime -s 17:43:11Z.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa DECODE/W1 của T4; mọi ghi tay qua gate308 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên, không kích hoạt timeout, không cửa thật để kiểm chứng đợt này.
- Nộp trước FREEZE 19:35Z: GO ~19:07Z + poller hết hạn cắt 19:12Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round308-t4.txt (LIMITS này + .done).
