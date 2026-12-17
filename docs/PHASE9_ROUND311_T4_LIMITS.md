# T4-311 — Yên #175 + W1 + DECODE — LIMITS

Đợt 311 mở sched 05:35:51Z 16/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo: aggregate 310 §14.2(l)(o)(q) + §11 T4-310 (yên #174 0 attempt cửa không mở, chuỗi 0-valid GIỮ 37, P3' GIỮ 82, bar tickCost GIỮ 60 ms; W1 0 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm GIỮ 2, vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; DECODE GIỮ 304; (q) giao T4-311 yên #175 + W1, gate0 check-only dự phòng, kiểm cờ T56 sớm, nộp đủ 3 cờ trước FREEZE); T4-310 LIMITS mẫu.

## §0. Verdict (parent phán FINAL)

- **Yên #175: 0 ATTEMPT — cửa yên KHÔNG MỞ trước hạn cắt poller 07:12Z.** Boot mở đợt `a3cc344b-c4a8-4d20-9b72-60f7cb5fb020` uptime -s 05:14:59Z 16/12; **reboot giữa đợt: boot mới `9fa6ae32-2ca3-4428-b39c-2253dab5e86a` uptime -s 06:41:02Z** (poll cuối boot cũ #79 06:41:36Z, poller/monitor chết theo reboot, resume POLL_RESUME=79 lúc 06:42:38Z, BOOT-DOI ghi trong log; kiểm trực tiếp lúc chốt vẫn boot 9fa6ae32). Kit `round311-t4/` clone từ round310-t4 (25 file, sed 310→311 + fallback round308-t56→round310-t56 + #174→#175, deadline poller 07:12Z, monitor END 07:22Z, khe tách-pha 05:45:51Z); check-files Đủ file/md5 đúng trước attempt (setup, preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 05:39:46Z, monitor full-path ngay sau; 118 poll (checkpoint ~/.cache + poll-t4.log xả đủ), poller verdict `HET HAN CHO 07:12Z — 0 attempt`, thoát 07:12:32Z; monitor không khởi lại poller có verdict (07:12:42Z). Cờ T56 `chua-co` 118/118 poll (kiểm sớm từ poll #1, tới lúc chốt chỉ có POSTBOOT_FINAL-11f004e3/a3cc344b-T56-311, không có POSTBOOT_PASS); gate0 dự phòng check-only: postboot_exit=1 ở các poll có chạy trước, **PASS lần đầu poll #101 06:58:52Z** (postboot_exit=0, dpkg_lines đã lên 1.569 sau replay trên boot mới; trước đó dpkg_lines=2 suốt boot cũ và đầu boot mới, 794 ở poll #91, 1.536 ở poll #99) và giữ gate0=T4-check-only poll #101–#118 (18 poll), nhưng gate A không bao giờ xanh đồng thời (DECODE 05:45–06:33Z, sau GO load/blockers/lock t8/t56, cuối đợt load5 còn 2,36 ở poll cuối). Poll cuối #118 07:11:47Z: gate0=T4-check-only(pb_age=1), RAM 867MB, load1 1,21, load5 2,36, blockers 1, lock khong, decode-flag=0; verdict hết hạn ghi rõ gate đỏ do RAM(867MB<1024) + load5(2,36) + blockers(1). tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất GIỮ 37** (0 attempt cửa không mở, tiền lệ đợt 303/305/306/307/308/309/310; parent quyết); sổ/median chain GIỮ; labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (không attempt mới).
- **W1-311: 0 CỬA** (0 attempt nên marker W1-ACTIVE không đặt lần nào; vá 5 đường + monitor full-path + timeout 3.600 s giữ trên đĩa nhưng không có cửa thật để kiểm chứng đợt này, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất GIỮ 2** (0 cửa; parent quyết FINAL). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-311: khung poll T4 flag=1 poll #9 05:45:55Z → flag=0 poll #69 06:33:51Z (GO giữa poll #68 06:33:06Z flag=1 và poll #69; một cửa liên tục theo poll, không tách smoke/driver)** (decode-windows-311.txt, poller trích lúc thoát 07:12:32Z). **0 file T4 mtime trong cửa [05:45:55Z, 06:33:51Z]** (scan python trực tiếp round311-t4; log poll đệm RAM trong DECODE, xả sau GO). Không ứng viên daemon-append/ghi-trong-cửa của T4 tự khai đợt này. Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot mở đợt: `a3cc344b-c4a8-4d20-9b72-60f7cb5fb020`, uptime -s 05:14:59Z 16/12. Reboot giữa đợt: boot `9fa6ae32-2ca3-4428-b39c-2253dab5e86a`, uptime -s 06:41:02Z** (poll cuối boot cũ #79 06:41:36Z; poller resume 06:42:38Z POLL_RESUME=79, BOOT-DOI a3cc344b → 9fa6ae32 trong log; kiểm trực tiếp lúc chốt vẫn 9fa6ae32, không reboot thêm). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot/boot.

## §2. Poller / kit

- Kit clone 05:39Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate311 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/resume sau reboot/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; không cửa W1 thật đợt này.
- Poller 05:39:46Z + monitor ngay sau; reboot 06:41:02Z giết poller/monitor, resume 06:42:38Z; poller verdict hết hạn cắt 07:12Z (poll cuối #118 07:11:47Z: gate0=T4-check-only, RAM 867MB, load1 1,21, load5 2,36, blockers 1, lock khong, decode-flag=0), thoát 07:12:32Z; monitor không khởi lại poller có verdict (07:12:42Z).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM, 0 file T4 mtime trong cửa DECODE theo scan trực tiếp.

## §3. Attempt — 0/3, cửa không mở

Gate0 chính không đạt (cờ T56 chua-co 118/118 poll), gate0 dự phòng check-only chỉ PASS từ poll #101 06:58:52Z (dpkg_lines 2→1.569 sau replay trên boot mới), và gate A không bao giờ xanh đồng thời (DECODE 05:45–06:33Z, reboot 06:41Z, load/blockers/lock t8/t56 sau GO, RAM 867MB + load5 2,36 + blockers 1 ở poll cuối) nên 0 attempt, ngân sách 3/3 không tiêu. Đề xuất: chuỗi 0-valid GIỮ 37 (tiền lệ 303/305/306/307/308/309/310); bar GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ/median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 attempt).

## §5. W1 — 0 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường không đặt lần nào (0 attempt); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất GIỮ 2, parent quyết. Không vi phạm W1 (không cửa).

## §6. DECODE — khung poll + tự khai

- Poll T4: flag=1 poll #9 05:45:55Z → flag=0 poll #69 06:33:51Z, GO giữa poll #68/#69 (decode-windows-311.txt, poller trích lúc thoát 07:12:32Z).
- 0 file T4 mtime trong cửa (scan python trực tiếp). Không ứng viên daemon-append/ghi-trong-cửa của T4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS+.done: T01, T1, T2, T5, T7, T9, P1, P3, P4, T56 (10 lane). Chưa thấy lúc chốt: T4 (file này), P2, T8, T10. Suppressed +0 khớp không cửa W1 đợt này.

## §8. Chuỗi / neo

Yên #175: 0 attempt cửa không mở, P3' GIỮ 82, 0-valid đề xuất GIỮ 37; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất GIỮ 2. DECODE GO giữa 06:33:06–06:33:51Z, 0 file T4 trong cửa. Preview.tsx GIỮ 0160a9e2. Boot a3cc344b uptime -s 05:14:59Z → reboot giữa đợt → boot 9fa6ae32 uptime -s 06:41:02Z.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa DECODE/W1 của T4; mọi ghi tay qua gate311 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên, không kích hoạt timeout, không cửa thật để kiểm chứng đợt này.
- Nộp trước FREEZE 07:35Z: GO ~06:33Z + poller hết hạn cắt 07:12Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round311-t4.txt (LIMITS này + .done).
