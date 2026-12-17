# T4-315 — Yên #179 + W1 + DECODE — LIMITS

Đợt 315 mở sched 17:35:51Z 16/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo 314: aggregate 39.026 B / 86c2d65b, §14.2-314: yên #178 3 attempt 0 hợp lệ tickCost 72,0/71,0/72,0 > 60, chuỗi 0-valid 38 → 39, P3' GIỮ 82, bar GIỮ 60 ms; W1 3 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm 3 → 4; (q)-314 giao T4-315 yên #179 + W1 (vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; gate0 check-only dự phòng, kiểm cờ T56 sớm), clone kit round314-t4 → round315-t4.

## §0. Verdict (mọi phán ĐỀ XUẤT, parent FINAL)

- **Yên #179: 3 ATTEMPT, 0 HỢP LỆ — tickCost median 84,0 / 69,0 / 66,0 ms > bar 60 cả ba.** Boot `54ee29a0-2f49-45cc-993f-fd5ec29f3704` uptime -s 17:34:16Z 16/12, không reboot giữa đợt (kiểm trực tiếp lúc chốt vẫn boot này). Kit `round315-t4/` clone từ round314-t4 (25 file, sed 314→315 + fallback round313-t56→round314-t56 + #178→#179, deadline poller 19:12Z, monitor END 19:22Z, khe tách-pha 17:45:51Z); check-files Đủ file/md5 đúng trước khi khởi poller (setup, preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 17:38:07Z, monitor full-path ngay sau; 100 poll. Cờ T56 `chua-co` 100/100 poll (kiểm sớm từ poll #1, round315-t56 lúc setup chưa tồn tại); gate0 dự phòng check-only: PASS lần đầu poll #55 18:18:55Z (postboot_exit=0, dpkg_lines=1.569). Cửa yên mở poll #90 18:45:52Z (RAM 1.672MB), attempt1/2/3 ở poll #90/#99/#100, poller thoát 19:06:10Z hết ngân sách 3/3. Cả ba attempt 20/20 + Lớp B đạt 5/5 nhưng tickCost median >60 (cổng F-146-T4-1) — không lượt hợp lệ, không dùng verdict. tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82 ((c2)=0 cả ba attempt, không seq kiểm); **chuỗi 0-valid đề xuất 39 → 40** (3 attempt 0 hợp lệ — tiền lệ đợt 314; parent quyết); sổ/median chain GIỮ. Số đo phụ attempt không hợp lệ (chỉ ghi, không vào chuỗi): labellag (b) >=10f: 6/0/0; lag5 (b) lag>=+5f: 10/0/0 occurrence — parent phán chuỗi labellag/lag5.
- **W1-315: 3 CỬA** (attempt1 marker 18:45:53Z → done 18:49:59Z; attempt2 18:56:47Z → 19:00:43Z; attempt3 19:01:33Z → 19:05:21Z; marker 5 đường đặt/gỡ mỗi attempt, vá + monitor full-path + timeout 3.600 s giữ, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9, mtime 18:38:51Z) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất 4 → 5** (3 cửa, T4 không ứng viên ghi-trong-cửa; parent quyết sau scan toàn cục). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-315: một khung poll T4 — flag=1 poll #7 17:42:38Z → flag=0 poll #55 18:18:55Z (~2.177 s theo poll); GO giữa poll #54 18:18:10Z flag=1 và poll #55** (decode-windows-315.txt của poller). **0 file T4 mtime trong cửa** (scan python trực tiếp round315-t4 theo khung poll). Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot

- **Boot: `54ee29a0-2f49-45cc-993f-fd5ec29f3704`, uptime -s 17:34:16Z 16/12, không reboot giữa đợt** (poll boot không đổi, kiểm trực tiếp lúc chốt vẫn boot này). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot/boot.

## §2. Poller / kit

- Kit clone 17:37Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup + trước mỗi attempt: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate315 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường mỗi attempt), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; 3 cửa W1 đợt này.
- Poller 17:38:07Z + monitor ngay sau; cửa mở poll #90, 3 attempt, poller thoát 19:06:10Z hết ngân sách 3/3 (trước deadline 19:12Z).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM/checkpoint; 0 file T4 mtime trong cửa DECODE theo scan trực tiếp — xem §6.

## §3. Attempt — 3/3, 0 hợp lệ (tickCost > 60)

Gate0 chính không đạt (cờ T56 chua-co 100/100 poll), gate0 dự phòng check-only PASS từ poll #55 18:18:55Z. Cửa mở poll #90 18:45:52Z sau khi gate A xanh đồng thời. Attempt1 (18:45:53–18:49:59Z): 20/20 + Lớp B 5/5, tickCost median 84,0 ms (n=425, p90 108,0). Attempt2 (18:56:47–19:00:43Z): 20/20 + Lớp B 5/5, tickCost median 69,0 ms (n=483, p90 97,0). Attempt3 (19:01:33–19:05:21Z): 20/20 + Lớp B 5/5, tickCost median 66,0 ms (n=498, p90 95,0). Cả ba > bar 60 (cổng F-146-T4-1) — không lượt hợp lệ. Đề xuất: chuỗi 0-valid 39 → 40; bar GIỮ 60 ms. (c2)=0 cả ba: P3' GIỮ 82, coverage không có seq.

## §4. Sổ P3' / labellag — GIỮ đề xuất

P3' GIỮ 82 ((c2)=0 cả ba attempt, stall analyzer không có seq để kiểm; baseline P(stall>=2) 0,431/0,399/0,321 ghi tham khảo); sổ/median chain GIỮ. Labellag (b) >=10f: 6/0/0; lag5 (b) lag>=+5f: 10/0/0 occurrence (attempt1 có occurrence, attempt2/3 sạch) — attempt không hợp lệ nên T4 đề xuất chuỗi labellag/lag5 GIỮ, parent phán. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 3 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường đặt/gỡ 3 lần (18:45:53–18:49:59Z, 18:56:47–19:00:43Z, 19:01:33–19:05:21Z); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304; file mtime 18:38:51Z); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất 4 → 5, parent quyết sau scan toàn cục. Tự khai: T4 không có ứng viên ghi-trong-cửa W1.

## §6. DECODE — khung poll + tự khai

- Poll T4: flag=1 poll #7 17:42:38Z → flag=0 poll #55 18:18:55Z, GO giữa poll #54/#55 (decode-windows-315.txt).
- 0 file T4 mtime trong cửa theo scan python trực tiếp round315-t4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS trên đĩa: P1, P3, T01, T1, T2, T5, T56, T7, T8, T9 (10 lane). Chưa thấy lúc chốt: T4 (file này), P2, P4, T10. Suppressed +0 khớp b2-spikes.log không có dòng mới.

## §8. Chuỗi / neo

Yên #179: 3 attempt 0 hợp lệ (tickCost 84,0/69,0/66,0 > 60), P3' GIỮ 82, 0-valid đề xuất 39 → 40; bar tickCost GIỮ 60. W1 3 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất 4 → 5. DECODE GO giữa 18:18:10–18:18:55Z, 0 file T4 mtime trong cửa. Preview.tsx GIỮ 0160a9e2. Boot 54ee29a0 uptime -s 17:34:16Z, không reboot giữa đợt.

## §9. F tự báo

- Không ứng viên F tự báo: 0 file T4 mtime trong cửa DECODE, 3 cửa W1 không ứng viên ghi-trong-cửa, không timeout chờ-marker. Mọi ghi tay qua gate315 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên.
- Nộp trước FREEZE 19:35Z: GO ~18:18Z + poller thoát 19:06:10Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round315-t4.txt (LIMITS này + .done).
