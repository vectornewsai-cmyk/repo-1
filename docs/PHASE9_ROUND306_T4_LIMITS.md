# T4-306 — Yên #170 + W1 + DECODE — LIMITS

Đợt 306 mở sched 08:35:51Z 15/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ SAU FREEZE trước hạn cứng vì GO muộn 10:56:50Z + reboot giữa đợt. Neo: aggregate 305 §14.2(l)(o)(q) (yên #169 0 attempt cửa không mở, chuỗi 0-valid GIỮ 37, bar tickCost GIỮ 60 ms; W1 0 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm GIỮ 2, vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; DECODE GIỮ 304; (q) giao T4-306 yên #170 + W1, gate0 check-only dự phòng, kiểm cờ T56 sớm, nộp đủ 3 cờ trước FREEZE); T4-305 LIMITS mẫu.

## §0. Verdict (parent phán FINAL)

- **Yên #170: 0 ATTEMPT — cửa yên KHÔNG MỞ trước hạn cắt poller 10:12Z.** Hai boot trong đợt: `5f6c474f-f653-4572-99e8-cb144952544f` btime 08:35:00Z đầu đợt, **reboot giữa đợt 09:34:43Z → `86e9300e-f19e-49e9-8e88-bf482dca3e82`** (giết poller/monitor/driver DECODE; T4 resume poller 09:37:44Z POLL_RESUME=16). Kit `round306-t4/` clone từ round305-t4 (25 file, sed 305→306, deadline poller 10:12Z, monitor END 10:22Z, khe tách-pha 08:45:51Z); check-files Đủ file/md5 đúng trước attempt (setup); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 08:41:36Z, monitor ngay sau; 61 poll ghi được (#1–#16 boot cũ, #17–#61 boot mới), poller verdict `HET HAN CHO 10:12Z — 0 attempt` (gate0: cờ T56 `chua-co` mọi poll + postboot_exit=chua-chay trên boot mới vì check-only bỏ qua trong DECODE; gateA-RAM cuối 714MB<1024), final_flush xả log sau GO, poller thoát 10:56:59Z. Gate0 không đạt suốt đợt: cờ T56 `chua-co` 61/61 poll (kiểm sớm từ poll #1, tới lúc chốt vẫn chưa có POSTBOOT_PASS round306-t56); check-only dự phòng trên boot cũ postboot_exit=1 (apt replay chưa xong, dpkg_lines=2, poll #7/#9), trên boot mới không chạy được vì DECODE marker bật từ lúc resume tới GO (dpkg_lines về 1.569, apt=0 cuối đợt nhưng không có check-only PASS ghi nhận). tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất GIỮ 37** (0 attempt cửa không mở, tiền lệ đợt 303/305; parent quyết); sổ/median chain GIỮ; labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (không attempt mới).
- **W1-306: 0 CỬA** (0 attempt nên marker W1-ACTIVE không đặt lần nào; vá 5 đường + monitor full-path + timeout 3.600 s giữ trên đĩa nhưng không có cửa thật để kiểm chứng đợt này, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất GIỮ 2** (0 cửa; parent quyết FINAL). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-306: smoke marker 08:48:25Z, khung poll T4 flag=1 poll #11 08:49:09Z → flag=0 poll #16 08:52:57Z; driver marker đặt 08:53:22Z, reboot 09:34:43Z giết driver, marker đặt lại 09:37:50Z (resume b/c/d theo driver-306.log), GO 10:56:50Z** (normal-d resume xong exit=0). **0 file T4 mtime trong cửa smoke [08:48:25Z, 08:52:57Z], driver boot cũ [08:53:22Z, 09:34:43Z] và driver resume [09:37:50Z, 10:56:50Z]** (find trực tiếp round306-t4; log poll đệm RAM trong DECODE, xả sau GO; phase-gate-306.log mtime 08:52:58Z là xả sau smoke, nội dung chỉ poll decode=0). Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot đầu đợt: `5f6c474f-f653-4572-99e8-cb144952544f`, btime 08:35:00Z 15/12** (ngay trước sched mở; boot 1ae901f7 của đợt 305 đã chết — reboot giữa hai đợt). **Reboot giữa đợt 09:34:43Z → `86e9300e-f19e-49e9-8e88-bf482dca3e82`**, giết poller i1/monitor/driver DECODE; poll đệm RAM boot cũ sau poll #16 mất (checkpoint ~/.cache không tạo được vì quota home đầy cho file mới — tự khai §9). T4 resume poller 09:37:44Z (POLL_RESUME=16, POLL_INST=i2, stderr /dev/null để không truncate trong DECODE) + monitor full-path ngay sau; monitor hết vòng canh 10:22Z. Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot.

## §2. Poller / kit

- Kit clone 08:41Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate306 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/LIMITS/paths/.done); resume poller/monitor sau reboot là waiter có cổng (log đệm RAM khi marker bật, stderr /dev/null).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; không cửa W1 thật đợt này.
- Poller 08:41:36Z + monitor ngay sau (monitor log ra /tmp vì quota home — §9); reboot 09:34:43Z giết cả hai; resume 09:37:44Z; poller verdict hết hạn cắt 10:12Z (poll cuối #61 10:11:52Z: gate0 chua-co/chua-chay, RAM 714MB, load1 1,64, blockers 0, dpkg_lines=1.569, decode-flag=1), final_flush chờ marker sạch rồi xả log, thoát 10:56:59Z sau GO 10:56:50Z; monitor không khởi lại poller có verdict.
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM, 0 file T4 mtime trong các cửa DECODE theo find trực tiếp.

## §3. Attempt — 0/3, cửa không mở

Gate0 không đạt (cờ T56 chua-co 61/61 poll; check-only boot cũ exit=1 apt replay chưa xong, boot mới không chạy trong DECODE) và gateA-RAM đỏ cuối đợt (714MB<1024) nên 0 attempt, ngân sách 3/3 không tiêu. Đề xuất: chuỗi 0-valid GIỮ 37 (tiền lệ 303/305); bar GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ/median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 attempt).

## §5. W1 — 0 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường không đặt lần nào (0 attempt); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất GIỮ 2, parent quyết. Không vi phạm W1 (không cửa).

## §6. DECODE — khung poll/driver + tự khai

- Poll T4: smoke flag=1 poll #11 08:49:09Z → flag=0 poll #16 08:52:57Z; driver boot cũ marker 08:53:22Z (poll đệm mất do reboot, không có khung poll ghi được); resume flag=1 từ poll #17 09:37:44Z tới poll cuối #61 10:11:52Z, GO 10:56:50Z (decode-windows-306.txt, poller trích lúc thoát 10:56:59Z). Driver P3: marker đặt lại 09:37:50Z resume b/c/d, GO 10:56:50Z (driver-306.log).
- 0 file T4 mtime trong smoke/driver/resume (find trực tiếp). Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS: T01, T1, T2, T5, T7 (5 lane). Chưa thấy lúc chốt: T4 (file này), P1, P2, P3, P4, T56, T8, T10. Suppressed +0 khớp không cửa W1 đợt này.

## §8. Chuỗi / neo

Yên #170: 0 attempt cửa không mở, P3' GIỮ 82, 0-valid đề xuất GIỮ 37; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất GIỮ 2. DECODE GO 10:56:50Z, 0 file T4 trong cửa. Preview.tsx GIỮ 0160a9e2. Hai boot: 5f6c474f btime 08:35:00Z → reboot 09:34:43Z → 86e9300e.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa DECODE/W1 của T4; mọi ghi tay qua gate306 20 marker `|| exit 1` thật cùng lệnh (resume poller/monitor sau reboot là waiter có cổng, stderr /dev/null, không truncate file trong DECODE); vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên, không kích hoạt timeout, không cửa thật để kiểm chứng đợt này.
- Quota home đầy cho file mới lúc setup: monitor-306.out.log không tạo được trong round306-t4 (monitor chạy log /tmp, sau reboot log /dev/null) và checkpoint ~/.cache round306 không tạo được — poll đệm RAM boot cũ sau #16 mất khi reboot 09:34:43Z. Append file có sẵn vẫn chạy (poll-t4.log xả đủ #1–#61 ghi được).
- Nộp sau FREEZE trước hạn cứng: GO 10:56:50Z (sau FREEZE 10:35Z) + reboot giữa đợt là nguyên nhân; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round306-t4.txt (LIMITS này + .done).
