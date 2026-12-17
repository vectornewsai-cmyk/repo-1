# T4-307 — Yên #171 + W1 + DECODE — LIMITS

Đợt 307 mở sched 14:35:51Z 15/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo: aggregate 306 §14.2(l)(o)(q) + §11 T4-306 (yên #170 0 attempt cửa không mở, chuỗi 0-valid GIỮ 37, P3' GIỮ 82, bar tickCost GIỮ 60 ms; W1 0 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm GIỮ 2, vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; DECODE GIỮ 304; (q) giao T4-307 yên #171 + W1, gate0 check-only dự phòng, kiểm cờ T56 sớm, kit clone + check-files đủ/md5 đúng quy tắc đợt 158, nộp đủ 3 cờ trước FREEZE); T4-306 LIMITS mẫu.

## §0. Verdict (parent phán FINAL)

- **Yên #171: 0 ATTEMPT — cửa yên KHÔNG MỞ trước hạn cắt poller 16:12Z.** Hai boot trong đợt: `9d3ee1eb-e967-463f-bba9-25ac317702d7` uptime -s 12:57:39Z đầu đợt, **reboot giữa đợt 15:41:19Z → `796822de-8975-4ca2-8c89-70a87a16e152`** (giết poller/monitor/driver DECODE; T4 resume poller 15:53:44Z POLL_RESUME=74 POLL_INST=i2). Kit `round307-t4/` clone từ round306-t4 (25 file, sed 306→307 + fallback round304-t56→round305-t56 + #170→#171, deadline poller 16:12Z, monitor END 16:22Z, khe tách-pha 14:45:51Z); check-files Đủ file/md5 đúng trước attempt (setup, preview.tsx 0160a9e2); bash -n 8/8 + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 14:43:31Z, monitor full-path ngay sau; 98 poll ghi được ở checkpoint ~/.cache (poll #1–#74 boot cũ, #75–#98 boot mới; poll-t4.log xả được #1–#11 + #75–#98, đoạn đệm RAM #12–#74 mất khi reboot, checkpoint giữ đủ 98), poller verdict `HET HAN CHO 16:12Z — 0 attempt`, thoát 16:12:42Z. Cờ T56 `chua-co` 98/98 poll (kiểm sớm từ poll #1, tới lúc chốt vẫn chưa có POSTBOOT_PASS round307-t56, chỉ có POSTBOOT_FINAL-86e9300e); gate0 dự phòng check-only PASS boot cũ từ poll #5 14:46:31Z (postboot_exit=0), boot mới postboot_exit=1 suốt apt replay (dpkg_lines 2→1.569) tới poll #93 16:07:58Z mới PASS lại — nhưng gate A không bao giờ xanh đồng thời (DECODE/load/blockers/lock t56-round307 từ poll #82). Poll cuối #98 16:11:55Z: gate0=T4-check-only, RAM 4.115MB, load1 6,40, load5 4,59, blockers 5, lock-co, decode-flag=0. tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất GIỮ 37** (0 attempt cửa không mở, tiền lệ đợt 303/305/306; parent quyết); sổ/median chain GIỮ; labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (không attempt mới).
- **W1-307: 0 CỬA** (0 attempt nên marker W1-ACTIVE không đặt lần nào; vá 5 đường + monitor full-path + timeout 3.600 s giữ trên đĩa nhưng không có cửa thật để kiểm chứng đợt này, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất GIỮ 2** (0 cửa; parent quyết FINAL). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-307: khung poll T4 smoke flag=1 poll #7 14:48:03Z → flag=0 poll #11 14:51:04Z; driver marker đặt 14:51:15Z, reboot 15:41:19Z giết driver, marker đặt lại 15:44:42Z (resume d theo driver-307.log), GO 15:57:31Z** (normal-d resume xong exit=0; poll flag=0 lại poll #81 15:58:16Z). **0 file T4 mtime trong cửa smoke [14:48:03Z, 14:51:04Z], driver boot cũ [14:51:15Z, 15:41:19Z] và driver resume [15:44:42Z, 15:57:31Z]** (find trực tiếp round307-t4; log poll đệm RAM trong DECODE, xả sau GO). Ứng viên tự khai: poll-t4.err.log mtime 15:42:04Z trong khe reboot (birth 14:43:31Z trước smoke, nội dung duy nhất "Terminated" của daemon poller bị reboot giết — họ daemon-append, P3/T10/parent đối chiếu). Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot đầu đợt: `9d3ee1eb-e967-463f-bba9-25ac317702d7`, uptime -s 12:57:39Z 15/12** (theo brief + kiểm trực tiếp). **Reboot giữa đợt 15:41:19Z → `796822de-8975-4ca2-8c89-70a87a16e152`**, giết poller i1/monitor/driver DECODE; poll đệm RAM #12–#74 không xả được vào poll-t4.log (checkpoint ~/.cache giữ đủ 98 poll). T4 resume poller 15:53:44Z (POLL_RESUME=74, POLL_INST=i2, stderr /dev/null để không truncate trong DECODE) + monitor full-path ngay sau (log /dev/null). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot.

## §2. Poller / kit

- Kit clone 14:42Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate307 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/LIMITS/paths/.done); resume poller/monitor sau reboot là waiter có cổng (log đệm RAM khi marker bật, stderr /dev/null).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; không cửa W1 thật đợt này.
- Poller 14:43:31Z + monitor ngay sau; reboot 15:41:19Z giết cả hai; resume 15:53:44Z; poller verdict hết hạn cắt 16:12Z (poll cuối #98 16:11:55Z: gate0=T4-check-only, RAM 4.115MB, load1 6,40, load5 4,59, blockers 5, lock-co t56-round307, decode-flag=0), thoát 16:12:42Z; monitor không khởi lại poller có verdict.
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM, 0 file T4 mtime trong các cửa DECODE theo find trực tiếp (trừ ứng viên poll-t4.err.log ở khe reboot, §0/§6).

## §3. Attempt — 0/3, cửa không mở

Gate0 chính không đạt (cờ T56 chua-co 98/98 poll) dù gate0 dự phòng check-only PASS ở cả hai boot (boot cũ poll #5, boot mới poll #93 sau apt replay), và gate A không bao giờ xanh đồng thời (DECODE 14:48–15:57Z trừ khe reboot, load/blockers/lock t56 sau GO) nên 0 attempt, ngân sách 3/3 không tiêu. Đề xuất: chuỗi 0-valid GIỮ 37 (tiền lệ 303/305/306); bar GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ/median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 attempt).

## §5. W1 — 0 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường không đặt lần nào (0 attempt); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất GIỮ 2, parent quyết. Không vi phạm W1 (không cửa).

## §6. DECODE — khung poll/driver + tự khai

- Poll T4: smoke flag=1 poll #7 14:48:03Z → flag=0 poll #11 14:51:04Z; driver boot cũ marker 14:51:15Z (poll đệm #12–#74 mất khỏi poll-t4.log do reboot, checkpoint giữ đủ); resume flag=1 từ poll #75 15:53:44Z tới poll #80 15:57:31Z, flag=0 poll #81 15:58:16Z, GO 15:57:31Z (decode-windows-307.txt, poller trích lúc thoát 16:12:42Z). Driver P3: marker đặt lại 15:44:42Z resume d, GO 15:57:31Z (driver-307.log).
- 0 file T4 mtime trong smoke/driver/resume (find trực tiếp). Ứng viên tự khai poll-t4.err.log mtime 15:42:04Z khe reboot, birth trước smoke, nội dung "Terminated". Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS: T01, T1, T2, T5, T7, T9 (6 lane). Chưa thấy lúc chốt: T4 (file này), P1, P2, P3, P4, T56, T8, T10. Suppressed +0 khớp không cửa W1 đợt này.

## §8. Chuỗi / neo

Yên #171: 0 attempt cửa không mở, P3' GIỮ 82, 0-valid đề xuất GIỮ 37; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất GIỮ 2. DECODE GO 15:57:31Z, 0 file T4 trong cửa (ứng viên khe reboot tự khai). Preview.tsx GIỮ 0160a9e2. Hai boot: 9d3ee1eb uptime -s 12:57:39Z → reboot 15:41:19Z → 796822de.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa DECODE/W1 của T4 ngoài poll-t4.err.log khe reboot tự khai ở §0/§6; mọi ghi tay qua gate307 20 marker `|| exit 1` thật cùng lệnh (resume poller/monitor sau reboot là waiter có cổng, stderr /dev/null, không truncate file trong DECODE); vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên, không kích hoạt timeout, không cửa thật để kiểm chứng đợt này.
- Poll đệm RAM #12–#74 không xả được vào poll-t4.log khi reboot 15:41:19Z (checkpoint ~/.cache giữ đủ 98 poll, đối chiếu được); phase-gate-307.log chỉ ghi poll decode=0.
- Nộp trước FREEZE 16:35Z: GO 15:57:31Z + poller hết hạn cắt 16:12Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round307-t4.txt (LIMITS này + .done).
