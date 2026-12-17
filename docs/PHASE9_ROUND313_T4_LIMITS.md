# T4-313 — Yên #177 + W1 + DECODE — LIMITS

Đợt 313 mở sched 11:35:51Z 16/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo 312: aggregate 39.725 B / 7f88227a, §14.2(l)/(o)-312: yên #176 1 attempt 0 hợp lệ (tickCost 71,0 > 60), chuỗi 0-valid 37 → 38, W1 1 cửa chuỗi 0-vi-phạm 2 → 3, suppressed GIỮ 199; (q)-312 giao T4-313 yên #177 + W1 (vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; gate0 check-only dự phòng, kiểm cờ T56 sớm), clone kit round312-t4 → round313-t4.

## §0. Verdict (mọi phán ĐỀ XUẤT, parent FINAL)

- **Yên #177: 0 ATTEMPT — cửa không mở trước hạn cắt 13:12Z.** Boot mở đợt `186daf4c-3b63-4a1e-8c56-174db0c7865a` uptime -s 11:23:24Z 16/12; **reboot giữa đợt: boot mới `1ad079bb-bfa1-4324-b60f-59cddad27ec7` uptime -s 12:51:57Z** (poll cuối boot cũ #95 12:51:48Z, poller/monitor chết theo reboot, resume POLL_RESUME=95 lúc 12:53:09Z, BOOT-DOI trong log; kiểm trực tiếp lúc chốt vẫn 1ad079bb). Kit `round313-t4/` clone từ round312-t4 (25 file, sed 312→313 + fallback round311-t56→round312-t56 + #176→#177, deadline poller 13:12Z, monitor END 13:22Z, khe tách-pha 11:45:51Z); check-files Đủ file/md5 đúng trước khi khởi poller (setup, preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 11:40:15Z, monitor full-path ngay sau; 121 poll (checkpoint ~/.cache + poll-t4.log xả đủ). Cờ T56 `chua-co` 121/121 poll (kiểm sớm từ poll #1; trên đĩa chỉ có POSTBOOT_FINAL-fa341ec0-T56-313, không có POSTBOOT_PASS); gate0 dự phòng check-only: PASS lần đầu poll #11 11:47:49Z trên boot cũ (postboot_exit=0, dpkg_lines=1.569) và giữ tới poll #95 (trừ khung DECODE gate0=khong-dat do check-only bị bỏ qua), sau reboot postboot_exit=1 suốt poll #96–#121 (dpkg_lines=2, không PASS lại). Sau GO (poll #56 12:21:50Z flag=0), gate A không xanh đồng thời lần nào: lock/blockers/load5 chặn phần lớn poll #56–#95, sau reboot gate0 đỏ + RAM <1024MB phần lớn poll #96–#121 (RAM 507MB ở poll cuối #121). Poller hết hạn cắt 13:12Z, thoát 13:12:45Z (0 attempt, ngân sách dùng 0/3); monitor không khởi lại poller hết hạn (13:13:09Z). tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82; **chuỗi 0-valid đề xuất GIỮ 38** (0 attempt, cửa không mở — tiền lệ đợt 311 yên #175 0 attempt chuỗi GIỮ; parent quyết); sổ/median chain GIỮ; labellag (b) GIỮ 10, lag5 (b) GIỮ 0.
- **W1-313: 0 CỬA** (0 attempt, marker 5 đường không đặt lần nào; vá + monitor full-path + timeout 3.600 s giữ, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9, mtime 12:45:53Z) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất GIỮ 3** (0 cửa; parent quyết). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-313: hai khung poll T4 — flag=1 poll #7 11:44:47Z → flag=0 poll #11 11:47:49Z (~182 s theo poll), rồi flag=1 poll #12 11:48:36Z → flag=0 poll #56 12:21:50Z (~1.994 s theo poll); GO giữa poll #55 12:21:05Z flag=1 và poll #56** (decode-windows-313.txt, poller trích lúc thoát 13:12:45Z). **0 file T4 mtime trong cả hai cửa** (scan python trực tiếp round313-t4; log poll đệm RAM/checkpoint trong DECODE, xả sau GO). Không ứng viên daemon-append/ghi-trong-cửa của T4 tự khai đợt này. Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot mở đợt: `186daf4c-3b63-4a1e-8c56-174db0c7865a`, uptime -s 11:23:24Z 16/12. Reboot giữa đợt: boot `1ad079bb-bfa1-4324-b60f-59cddad27ec7`, uptime -s 12:51:57Z** (poll cuối boot cũ #95 12:51:48Z; poller resume 12:53:09Z POLL_RESUME=95, BOOT-DOI 186daf4c → 1ad079bb trong log; kiểm trực tiếp lúc chốt vẫn 1ad079bb, không reboot thêm). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot/boot.

## §2. Poller / kit

- Kit clone 11:39Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate313 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/resume sau reboot/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường — đợt này không chạy attempt nên không đặt), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; 0 cửa W1 đợt này.
- Poller 11:40:15Z + monitor ngay sau; reboot 12:51:57Z giết poller/monitor, resume 12:53:09Z; hết hạn cắt 13:12Z với 0 attempt (poller thoát 13:12:45Z); monitor không khởi lại poller hết hạn (13:13:09Z).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM/checkpoint, 0 file T4 mtime trong hai cửa DECODE theo scan trực tiếp.

## §3. Attempt — 0/3, cửa không mở

Gate0 chính không đạt (cờ T56 chua-co 121/121 poll), gate0 dự phòng check-only PASS từ poll #11 trên boot cũ tới poll #95, sau reboot postboot_exit=1 (dpkg_lines=2) không PASS lại trước hạn cắt. Gate A không xanh đồng thời sau GO: poll #56–#95 bị lock (t56/t8) + blockers + load5 ≥2 chặn; poll #96–#121 gate0 đỏ và RAM <1024MB (507MB ở poll #121). Hết hạn cắt 13:12Z, 0 attempt. Đề xuất: chuỗi 0-valid GIỮ 38; bar GIỮ 60 ms. (c2) không có attempt: P3' GIỮ 82, coverage không có seq.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82 (0 attempt, stall analyzer không có seq để kiểm); sổ/median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường không đặt lần nào (0 attempt); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304; file mtime 12:45:53Z); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất GIỮ 3, parent quyết sau scan toàn cục. Tự khai: T4 không có ứng viên ghi-trong-cửa.

## §6. DECODE — khung poll + tự khai

- Poll T4: cửa 1 flag=1 poll #7 11:44:47Z → flag=0 poll #11 11:47:49Z; cửa 2 flag=1 poll #12 11:48:36Z → flag=0 poll #56 12:21:50Z, GO giữa poll #55/#56 (decode-windows-313.txt, poller trích lúc thoát 13:12:45Z).
- 0 file T4 mtime trong cả hai cửa (scan python trực tiếp). Không ứng viên daemon-append/ghi-trong-cửa của T4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS+.done+paths: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa thấy lúc chốt: T4 (file này), T10. Suppressed +0 khớp b2-spikes.log không có dòng mới.

## §8. Chuỗi / neo

Yên #177: 0 attempt (cửa không mở, hết hạn cắt 13:12Z), P3' GIỮ 82, 0-valid đề xuất GIỮ 38; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất GIỮ 3. DECODE GO giữa 12:21:05–12:21:50Z, 0 file T4 trong hai cửa. Preview.tsx GIỮ 0160a9e2. Boot 186daf4c uptime -s 11:23:24Z → reboot giữa đợt → boot 1ad079bb uptime -s 12:51:57Z.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa DECODE/W1 của T4; mọi ghi tay qua gate313 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên, không kích hoạt timeout, 0 cửa W1.
- Nộp trước FREEZE 13:35Z: GO ~12:21Z + poller hết hạn 13:12:45Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round313-t4.txt (LIMITS này + .done).
