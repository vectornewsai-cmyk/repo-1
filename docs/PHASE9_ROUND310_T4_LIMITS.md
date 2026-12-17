# T4-310 — Yên #174 + W1 + DECODE — LIMITS

Đợt 310 mở sched 02:35:51Z 16/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo: aggregate 309 §14.2(l)(o)(q) + §11 T4-309 (yên #173 0 attempt cửa không mở, chuỗi 0-valid GIỮ 37, P3' GIỮ 82, bar tickCost GIỮ 60 ms; W1 0 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm GIỮ 2, vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; DECODE GIỮ 304; (q) giao T4-310 yên #174 + W1, gate0 check-only dự phòng, kiểm cờ T56 sớm, nộp đủ 3 cờ trước FREEZE); T4-309 LIMITS mẫu.

## §0. Verdict (parent phán FINAL)

- **Yên #174: 0 ATTEMPT — cửa yên KHÔNG MỞ trước hạn cắt poller 04:12Z.** Boot suốt đợt `11f004e3-7921-444b-8888-b805e0310888` uptime -s 01:53:24Z 16/12 (kiểm trực tiếp lúc mở + lúc chốt, không reboot trong đợt). Kit `round310-t4/` clone từ round309-t4 (25 file, sed 309→310 + fallback round307-t56→round308-t56 + #173→#174, deadline poller 04:12Z, monitor END 04:22Z, khe tách-pha 02:45:51Z); check-files Đủ file/md5 đúng trước attempt (setup, preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 02:37:41Z, monitor full-path ngay sau; 117 poll (checkpoint ~/.cache + poll-t4.log xả đủ), poller verdict `HET HAN CHO 04:12Z — 0 attempt`, thoát 04:12:07Z; monitor không khởi lại poller có verdict (04:12:46Z). Cờ T56 `chua-co` 117/117 poll (kiểm sớm từ poll #1, tới lúc chốt chỉ có POSTBOOT_FINAL-045ef44a/4c389910-T56-310, không có POSTBOOT_PASS); gate0 dự phòng check-only: postboot_exit=1 ở các poll có chạy trước, **PASS lần đầu poll #101 03:59:08Z** (postboot_exit=0, dpkg_lines đã lên 889 sau replay; trước đó dpkg_lines=2 ở 97 poll, 60 ở 1 poll) và giữ gate0=T4-check-only poll #101–#117 (17 poll), nhưng gate A không bao giờ xanh đồng thời (DECODE 02:42–03:37Z, sau GO load/blockers/lock t8/t56, cuối đợt load5 còn 2,19 ở poll cuối). Poll cuối #117 04:11:21Z: gate0=T4-check-only(pb_age=0), RAM 3.045MB, load1 0,45, load5 2,19, blockers 0, lock khong, decode-flag=0; verdict hết hạn ghi rõ gate đỏ do load5(2,19). tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất GIỮ 37** (0 attempt cửa không mở, tiền lệ đợt 303/305/306/307/308/309; parent quyết); sổ/median chain GIỮ; labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (không attempt mới).
- **W1-310: 0 CỬA** (0 attempt nên marker W1-ACTIVE không đặt lần nào; vá 5 đường + monitor full-path + timeout 3.600 s giữ trên đĩa nhưng không có cửa thật để kiểm chứng đợt này, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất GIỮ 2** (0 cửa; parent quyết FINAL). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-310: khung poll T4 smoke flag=1 poll #7 02:42:13Z → flag=0 poll #11 02:45:43Z; driver flag=1 poll #12 02:46:29Z → flag=0 poll #76 03:37:54Z (GO giữa poll #75 03:37:09Z flag=1 và poll #76)** (decode-windows-310.txt, poller trích lúc thoát 04:12:07Z). **0 file T4 mtime trong hai cửa [02:42:13Z, 02:45:43Z] và [02:46:29Z, 03:37:54Z]** (scan python trực tiếp round310-t4; log poll đệm RAM trong DECODE, xả sau GO — poll-t4.log birth trước smoke, mtime 04:12:07Z sau GO). Không ứng viên daemon-append/ghi-trong-cửa của T4 tự khai đợt này. Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot suốt đợt: `11f004e3-7921-444b-8888-b805e0310888`, uptime -s 01:53:24Z 16/12** (kiểm trực tiếp lúc mở đợt, các lần chờ, và lúc chốt; không reboot trong đợt, poller/monitor không chết). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot/boot.

## §2. Poller / kit

- Kit clone 02:37Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate310 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; không cửa W1 thật đợt này.
- Poller 02:37:41Z + monitor ngay sau; poller verdict hết hạn cắt 04:12Z (poll cuối #117 04:11:21Z: gate0=T4-check-only, RAM 3.045MB, load1 0,45, load5 2,19, blockers 0, lock khong, decode-flag=0), thoát 04:12:07Z; monitor không khởi lại poller có verdict (04:12:46Z).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM, 0 file T4 mtime trong các cửa DECODE theo scan trực tiếp.

## §3. Attempt — 0/3, cửa không mở

Gate0 chính không đạt (cờ T56 chua-co 117/117 poll), gate0 dự phòng check-only chỉ PASS từ poll #101 03:59:08Z (dpkg_lines 2→889 sau replay), và gate A không bao giờ xanh đồng thời (DECODE 02:42–03:37Z, load/blockers/lock t8/t56 sau GO, load5 2,19 ở poll cuối) nên 0 attempt, ngân sách 3/3 không tiêu. Đề xuất: chuỗi 0-valid GIỮ 37 (tiền lệ 303/305/306/307/308/309); bar GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ/median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 attempt).

## §5. W1 — 0 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường không đặt lần nào (0 attempt); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất GIỮ 2, parent quyết. Không vi phạm W1 (không cửa).

## §6. DECODE — khung poll/driver + tự khai

- Poll T4: smoke flag=1 poll #7 02:42:13Z → flag=0 poll #11 02:45:43Z; driver flag=1 poll #12 02:46:29Z → flag=0 poll #76 03:37:54Z, GO giữa poll #75/#76 (decode-windows-310.txt, poller trích lúc thoát 04:12:07Z).
- 0 file T4 mtime trong smoke/driver (scan python trực tiếp). Không ứng viên daemon-append/ghi-trong-cửa của T4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS+.done: T01, T1, T2, T5, T7, T9, P1, P3, T56 (9 lane). Chưa thấy lúc chốt: T4 (file này), P2, P4, T8, T10. Suppressed +0 khớp không cửa W1 đợt này.

## §8. Chuỗi / neo

Yên #174: 0 attempt cửa không mở, P3' GIỮ 82, 0-valid đề xuất GIỮ 37; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất GIỮ 2. DECODE GO giữa 03:37:09–03:37:54Z, 0 file T4 trong cửa. Preview.tsx GIỮ 0160a9e2. Boot 11f004e3 uptime -s 01:53:24Z suốt đợt, không reboot.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa DECODE/W1 của T4; mọi ghi tay qua gate310 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên, không kích hoạt timeout, không cửa thật để kiểm chứng đợt này.
- Nộp trước FREEZE 04:35Z: GO ~03:37Z + poller hết hạn cắt 04:12Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round310-t4.txt (LIMITS này + .done).
