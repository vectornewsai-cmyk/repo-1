# T4-318 — Yên #182 + W1 + DECODE — LIMITS

Đợt 318 mở sched 02:35:51Z 17/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo 317: aggregate 40.558 B / dc11947a, §14.2-317: yên #181 0 attempt cửa không mở, chuỗi 0-valid GIỮ 41, P3' GIỮ 82, bar GIỮ 60 ms; W1 0 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm GIỮ 6; (q)-317 giao T4-318 yên #182 + W1 (vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; gate0 check-only dự phòng, kiểm cờ T56 sớm), clone kit round317-t4 → round318-t4.

## §0. Verdict (mọi phán ĐỀ XUẤT, parent FINAL)

- **Yên #182: 0 ATTEMPT — cửa yên không mở suốt 122 poll tới hạn cắt 04:12Z.** Hai boot trong đợt: mở đợt `96442d6f-563f-4777-9c6f-134b5e2c1318` uptime -s 02:30:51Z; **reboot giữa đợt: boot mới `06009125-8309-4163-aca1-a1bde15ff1ed` uptime -s 03:25:24Z** (poll cuối boot cũ #63 03:26:07Z — timestamp sau btime boot mới, ghi nguyên cho parent phán; poller/monitor chết theo reboot, resume POLL_RESUME=63 POLL_INST=i2 lúc 03:27:15Z, BOOT-DOI 96442d6f → 06009125 ghi trong log; kiểm trực tiếp lúc chốt vẫn boot 06009125). Kit `round318-t4/` clone từ round317-t4 (25 file, sed 317→318 + fallback round317-t56 giữ nguyên + #181→#182, deadline poller 04:12Z, monitor END 04:22Z, khe tách-pha 02:45:51Z); sed làm hỏng 1 md5 trong check-files (skiplatest 0a317020 → 0a318020) — check-files setup FAIL bắt được, sửa lại đúng md5 gốc, setup PASS (preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 02:39:10Z, monitor full-path ngay sau; 122 poll, poller thoát 04:12:01Z hết hạn chờ (log: "HET HAN CHO 04:12Z 17/12 — GATE DO LUC HET HAN (poll cuoi #122): gate0(co-T5=chua-co,postboot_exit=1) gateA-RAM(450MB<1024) lock-co" + "0 attempt — dong theo brief dot 274"); monitor không khởi lại poller hết hạn (04:12:19Z). Cờ T56 `chua-co` 122/122 poll (kiểm sớm từ poll #1, round318-t56 lúc setup chưa có POSTBOOT_PASS, fallback round317-t56 cũng chưa-co; tới lúc chốt trên đĩa chỉ có POSTBOOT_FINAL-0fda70d7-T56-318); gate0 dự phòng check-only: postboot_exit=1 mọi lần chạy từ poll #46 03:13:06Z sau GO (trước đó check-only bị bỏ qua do khe tách-pha/DECODE), dpkg_lines=2 suốt boot cũ và đầu boot mới, lên 640 ở cuối đợt nhưng chưa PASS — gate0=khong-dat 122/122 poll, 0/3 ngân sách dùng, không attempt nào chạy, không số đo tickCost/Lớp B đợt này. tree preview.tsx YES md5=0160a9e2 mọi poll (122/122).
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82 ((c2)=0, không seq kiểm); **chuỗi 0-valid đề xuất GIỮ 41** (0 attempt — không cộng, cùng tiền lệ đợt 317; parent quyết); sổ/median chain GIỮ. Không số đo phụ (0 attempt).
- **W1-318: 0 CỬA** (0 attempt nên marker 5 đường không đặt lần nào; vá + monitor full-path + timeout 3.600 s giữ, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9, mtime 04:13:36Z 17/12) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất GIỮ 6** (0 cửa, T4 không ứng viên ghi-trong-cửa; parent quyết sau scan toàn cục). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-318: khung poll T4 — flag=1 poll #5 02:42:10Z → flag=0 poll #46 03:13:06Z; GO giữa poll #45 03:12:21Z flag=1 và poll #46** (decode-windows-318.txt: mở giữa 02:41:25Z–02:42:10Z, đóng giữa 03:12:21Z–03:13:06Z, dài ~1.856 s theo poll). **0 file T4 mtime trong cửa 02:42:10–03:13:06Z** (scan python trực tiếp round318-t4). Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot

- **Hai boot trong đợt: mở đợt `96442d6f` uptime -s 02:30:51Z → reboot giữa đợt → `06009125` uptime -s 03:25:24Z** (poll cuối boot cũ #63 03:26:07Z, timestamp sau btime boot mới — ghi nguyên; poller resume 03:27:15Z POLL_RESUME=63, BOOT-DOI trong log; kiểm trực tiếp lúc chốt 04:13Z vẫn 06009125, không reboot thêm). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot/boot.

## §2. Poller / kit

- Kit clone ~02:38Z (25 file; bash -n + py_compile OK; sed hỏng 1 md5 check-files đã sửa sau khi setup FAIL bắt được — xem §0). Check-files bắt buộc (quyết đợt 158) lúc setup: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate318 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/relaunch sau reboot/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường mỗi attempt — đợt này 0 attempt nên không đặt), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; 0 cửa W1 đợt này.
- Poller 02:39:10Z + monitor ngay sau; reboot giết cả hai ~03:25:24Z; relaunch POLL_RESUME=63 POLL_INST=i2 + monitor 03:27:15Z; 122 poll; poller thoát 04:12:01Z hết hạn chờ (trước FREEZE), monitor không khởi lại (04:12:19Z).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM/checkpoint; 0 file T4 mtime trong cửa DECODE theo scan trực tiếp — xem §6.

## §3. Attempt — 0/3, cửa không mở

Gate0 chính không đạt (cờ T56 chua-co 122/122 poll), gate0 dự phòng check-only postboot_exit=1 mọi lần chạy (thiếu libs/GST sau reboot, dpkg_lines=2 → 640 cuối đợt, chưa PASS) — gate0 đỏ suốt đợt, đồng thời gate A (RAM ≥1.024 MB / load5 / blockers / lock t56) cũng không xanh đồng thời; poll cuối #122 04:11:15Z: RAM 450 MB <1.024, load5 1,32, blockers=0, lock t56-round318. 0 attempt chạy, 0/3 ngân sách dùng. Đề xuất: chuỗi 0-valid GIỮ 41 (0 attempt); bar GIỮ 60 ms. (c2)=0: P3' GIỮ 82, coverage không có seq.

## §4. Sổ P3' / labellag — GIỮ đề xuất

P3' GIỮ 82 ((c2)=0, stall analyzer không có seq để kiểm); sổ/median chain GIỮ. Labellag/lag5: không số đo (0 attempt) — T4 đề xuất chuỗi labellag/lag5 GIỮ, parent phán. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường không đặt lần nào (0 attempt); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304; file mtime 04:13:36Z 17/12); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất GIỮ 6, parent quyết sau scan toàn cục. Tự khai: T4 không có ứng viên ghi-trong-cửa W1.

## §6. DECODE — khung poll + tự khai

- Poll T4: flag=1 poll #5 02:42:10Z → flag=0 poll #46 03:13:06Z, GO giữa 03:12:21–03:13:06Z.
- 0 file T4 mtime trong cửa 02:42:10–03:13:06Z theo scan python trực tiếp round318-t4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS trên đĩa: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T9 (11 lane). Chưa thấy lúc chốt: T4 (file này), T8, T10. Suppressed +0 khớp b2-spikes.log không có dòng mới.

## §8. Chuỗi / neo

Yên #182: 0 attempt (cửa không mở, gate0 đỏ suốt đợt + gate A đỏ tới hạn cắt 04:12Z), P3' GIỮ 82, 0-valid đề xuất GIỮ 41; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất GIỮ 6. DECODE GO giữa 03:12:21–03:13:06Z, 0 file T4 mtime trong cửa. Preview.tsx GIỮ 0160a9e2. Boot 96442d6f 02:30:51Z → reboot giữa đợt → 06009125 03:25:24Z.

## §9. F tự báo

- Không ứng viên F tự báo: 0 file T4 mtime trong cửa DECODE, 0 cửa W1 không ứng viên ghi-trong-cửa, không timeout chờ-marker. Mọi ghi tay qua gate318 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên. Sed clone làm hỏng 1 md5 check-files, setup FAIL bắt được và đã sửa trước khi khởi poller (không attempt nào chạy với kit sai).
- Nộp trước FREEZE 04:35Z: GO ~03:13Z + poller thoát 04:12:01Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round318-t4.txt (LIMITS này + .done).
