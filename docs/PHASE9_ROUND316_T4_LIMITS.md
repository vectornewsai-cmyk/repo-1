# T4-316 — Yên #180 + W1 + DECODE — LIMITS

Đợt 316 mở sched 20:35:51Z 16/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo 315: aggregate 41.789 B / 4f7fefd2, §14.2-315: yên #179 3 attempt 0 hợp lệ tickCost 84,0/69,0/66,0 > 60, chuỗi 0-valid 39 → 40, P3' GIỮ 82, bar GIỮ 60 ms; W1 3 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm 4 → 5; (q)-315 giao T4-316 yên #180 + W1 (vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; gate0 check-only dự phòng, kiểm cờ T56 sớm), clone kit round315-t4 → round316-t4.

## §0. Verdict (mọi phán ĐỀ XUẤT, parent FINAL)

- **Yên #180: 1 ATTEMPT, 0 HỢP LỆ — attempt1 20/20 nhưng Lớp B VI PHẠM B5 (RAM min 488 MB, 2/109 mẫu <500 MB) + tickCost median 71,0 ms > bar 60.** Boot đầu đợt `740a2fac-081b-453c-b4db-f4429f5b23aa` uptime -s 20:34:29Z; **reboot giữa đợt**: boot mới `8374009b-73c9-40d2-94d0-f78325967aee` uptime -s 21:22:40Z (poller chết ở poll #42 21:22:37Z decode-flag=1, T4 relaunch POLL_RESUME=42 + monitor 21:24:36Z; attempt chạy trên boot mới). Kit `round316-t4/` clone từ round315-t4 (25 file, sed 315→316 + fallback round314-t56→round315-t56 + #179→#180, deadline poller 22:12Z, monitor END 22:22Z, khe tách-pha 20:45:51Z); check-files Đủ file/md5 đúng trước khi khởi poller (setup, preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 20:51:39Z, monitor full-path ngay sau; 103 poll (42 trước reboot + resume tới #103). Cờ T56 `chua-co` mọi poll (kiểm sớm từ poll #1, round316-t56 lúc setup chưa tồn tại); gate0 dự phòng check-only: PASS lần đầu poll #81 21:53:38Z (postboot_exit=0, dpkg_lines=1.173). Cửa yên mở poll #103 22:10:23Z (RAM 1.136MB, blockers=0, lock trống), attempt1 22:10:23–22:14:18Z, poller thoát 22:15:02Z exit 11 hết hạn chờ retry (han cat 22:12Z) — chỉ 1/3 ngân sách dùng vì cửa mở sát deadline. Attempt1 20/20, Lớp B B1/B2/B3/B4 đạt, B5 vi phạm (RAM min 488 MB); tickCost median 71,0 ms (n=483, p90 98,0) > bar 60 — không lượt hợp lệ, không dùng verdict. tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82 ((c2)=0, không seq kiểm); **chuỗi 0-valid đề xuất 40 → 41** (1 attempt 0 hợp lệ; parent quyết); sổ/median chain GIỮ. Số đo phụ attempt không hợp lệ (chỉ ghi, không vào chuỗi): labellag (b) >=10f: 0; lag5 (b) lag>=+5f: 0 occurrence — parent phán chuỗi labellag/lag5.
- **W1-316: 1 CỬA** (attempt1 marker 22:10:23Z → done 22:14:18Z; marker 5 đường đặt/gỡ, vá + monitor full-path + timeout 3.600 s giữ, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9, mtime 22:02:21Z) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất 5 → 6** (1 cửa, T4 không ứng viên ghi-trong-cửa; parent quyết sau scan toàn cục). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-316: khung poll T4 — flag=1 poll #7 20:56:13Z (boot 740a2fac) → reboot 21:22:40Z giữa cửa → flag=1 tiếp poll #43–#57 (boot 8374009b) → flag=0 poll #58 21:35:51Z; GO giữa poll #57 21:35:05Z flag=1 và poll #58** (decode-windows-316.txt của poller chỉ trích đoạn sau reboot #43–#58; đoạn trước reboot ở checkpoint log). **0 file T4 mtime trong cửa 20:56:13–21:35:51Z** (scan python trực tiếp round316-t4). Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot

- **Hai boot trong đợt: `740a2fac` uptime -s 20:34:29Z (sched) → reboot → `8374009b` uptime -s 21:22:40Z** (poll #42 cuối boot cũ 21:22:37Z, poll #43 boot mới 21:24:31Z sau relaunch; kiểm trực tiếp lúc chốt vẫn boot 8374009b). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot/boot.

## §2. Poller / kit

- Kit clone ~20:51Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup + trước attempt: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate316 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/LIMITS/paths/.done; relaunch sau reboot redirect /dev/null, không truncate file khi marker DECODE còn hiện).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường mỗi attempt), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; 1 cửa W1 đợt này.
- Poller 20:51:39Z + monitor ngay sau; reboot giết cả hai ~21:22:40Z; relaunch POLL_RESUME=42 POLL_INST=i3 + monitor 21:24:36Z; cửa mở poll #103, 1 attempt, poller thoát 22:15:02Z exit 11 (hết hạn chờ retry, trước FREEZE).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM/checkpoint; 0 file T4 mtime trong cửa DECODE theo scan trực tiếp — xem §6.

## §3. Attempt — 1/3, 0 hợp lệ (Lớp B B5 + tickCost > 60)

Gate0 chính không đạt (cờ T56 chua-co mọi poll), gate0 dự phòng check-only PASS từ poll #81 21:53:38Z nhưng blockers/lock/RAM giữ cửa đóng tới poll #103 22:10:23Z. Attempt1 (22:10:23–22:14:18Z): 20/20, Lớp B B1/B2/B3/B4 đạt, B5 VI PHẠM (RAM min 488 MB, 2/109 mẫu <500 MB, 92/109 mẫu <1.024 MB), tickCost median 71,0 ms (n=483, p90 98,0) > bar 60 (cổng F-146-T4-1) — không lượt hợp lệ. Retry không kịp: poller hết hạn cat 22:12Z khi chờ gate mở lại, exit 11. Đề xuất: chuỗi 0-valid 40 → 41; bar GIỮ 60 ms. (c2)=0: P3' GIỮ 82, coverage không có seq.

## §4. Sổ P3' / labellag — GIỮ đề xuất

P3' GIỮ 82 ((c2)=0, stall analyzer không có seq để kiểm; baseline P(stall>=2) 0,386 ghi tham khảo); sổ/median chain GIỮ. Labellag (b) >=10f: 0; lag5 (b) lag>=+5f: 0 occurrence — attempt không hợp lệ nên T4 đề xuất chuỗi labellag/lag5 GIỮ, parent phán. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 1 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường đặt/gỡ 1 lần (22:10:23–22:14:18Z); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304; file mtime 22:02:21Z); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất 5 → 6, parent quyết sau scan toàn cục. Tự khai: T4 không có ứng viên ghi-trong-cửa W1.

## §6. DECODE — khung poll + tự khai

- Poll T4: flag=1 poll #7 20:56:13Z → reboot giữa cửa 21:22:40Z → flag=1 poll #43–#57 → flag=0 poll #58 21:35:51Z, GO giữa 21:35:05–21:35:51Z.
- 0 file T4 mtime trong cửa 20:56:13–21:35:51Z theo scan python trực tiếp round316-t4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS trên đĩa: P1, P3, T01, T1, T2, T5, T56, T7, T8 (9 lane). Chưa thấy lúc chốt: T4 (file này), P2, P4, T9, T10. Suppressed +0 khớp b2-spikes.log không có dòng mới.

## §8. Chuỗi / neo

Yên #180: 1 attempt 0 hợp lệ (Lớp B B5 RAM min 488 MB; tickCost 71,0 > 60), P3' GIỮ 82, 0-valid đề xuất 40 → 41; bar tickCost GIỮ 60. W1 1 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất 5 → 6. DECODE GO giữa 21:35:05–21:35:51Z, 0 file T4 mtime trong cửa. Preview.tsx GIỮ 0160a9e2. Boot 740a2fac 20:34:29Z → reboot → 8374009b 21:22:40Z.

## §9. F tự báo

- Không ứng viên F tự báo: 0 file T4 mtime trong cửa DECODE, 1 cửa W1 không ứng viên ghi-trong-cửa, không timeout chờ-marker. Mọi ghi tay qua gate316 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên.
- Nộp trước FREEZE 22:35Z: GO ~21:35Z + poller thoát 22:15:02Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round316-t4.txt (LIMITS này + .done).
