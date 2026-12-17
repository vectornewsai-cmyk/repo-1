# T4-314 — Yên #178 + W1 + DECODE — LIMITS

Đợt 314 mở sched 14:35:51Z 16/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo 313: aggregate 35.433 B / d48bac39, §14.2-313: yên #177 0 attempt, chuỗi 0-valid GIỮ 38, W1 0 cửa chuỗi 0-vi-phạm GIỮ 3, suppressed GIỮ 199; (q)-313 giao T4-314 yên #178 + W1 (vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; gate0 check-only dự phòng, kiểm cờ T56 sớm), clone kit round313-t4 → round314-t4.

## §0. Verdict (mọi phán ĐỀ XUẤT, parent FINAL)

- **Yên #178: 3 ATTEMPT, 0 HỢP LỆ — tickCost median 72,0 / 71,0 / 72,0 ms > bar 60 cả ba.** Boot mở đợt `041842c6-b9e0-41b7-9e31-7d8c3ce1eec2` uptime -s 14:35:08Z 16/12; **reboot giữa đợt: boot mới `1e5edbca-ff51-4713-946b-27596ff1679a` uptime -s 15:10:27Z** (poll cuối boot cũ #43 15:10:56Z trong checkpoint, poller/monitor chết theo reboot, resume POLL_RESUME=43 POLL_INST=i2 lúc 15:12:10Z, BOOT-DOI trong log; kiểm trực tiếp lúc chốt vẫn 1e5edbca). Kit `round314-t4/` clone từ round313-t4 (25 file, sed 313→314 + fallback round312-t56→round313-t56 + #177→#178, deadline poller 16:12Z, monitor END 16:22Z, khe tách-pha 14:45:51Z); check-files Đủ file/md5 đúng trước khi khởi poller (setup, preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 14:39:15Z, monitor full-path ngay sau; 95 poll (checkpoint ~/.cache đủ 95, poll-t4.log xả 58 — phần poll #7–#43 trước reboot chỉ còn trong checkpoint, xem §6). Cờ T56 `chua-co` 95/95 poll (kiểm sớm từ poll #1; trên đĩa round314-t56 chỉ có POSTBOOT_FINAL-186daf4c/1ad079bb, không có POSTBOOT_PASS); gate0 dự phòng check-only: PASS lần đầu poll #81 15:40:42Z trên boot mới (postboot_exit=0, dpkg_lines=1.569). Cửa yên mở poll #93 15:49:49Z (RAM 1.641MB), attempt1/2/3 chạy liên tiếp poll #93/#94/#95, poller thoát 16:03:40Z hết ngân sách 3/3. Cả ba attempt 20/20 + Lớp B đạt 5/5 nhưng tickCost median >60 (cổng F-146-T4-1) — không lượt hợp lệ, không dùng verdict. tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82 ((c2)=0 cả ba attempt, không seq kiểm); **chuỗi 0-valid đề xuất 38 → 39** (3 attempt 0 hợp lệ — tiền lệ đợt 312 yên #176 1 attempt 0 hợp lệ chuỗi 37 → 38; parent quyết); sổ/median chain GIỮ; labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (lag>=+5f: 0 occurrence cả ba attempt).
- **W1-314: 3 CỬA** (attempt1 marker 15:49:49Z → done 15:53:45Z; attempt2 15:54:28Z → 15:58:21Z; attempt3 15:59:00Z → 16:02:54Z; marker 5 đường đặt/gỡ mỗi attempt, vá + monitor full-path + timeout 3.600 s giữ, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9, mtime 15:43:53Z) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất 3 → 4** (3 cửa, T4 không ứng viên ghi-trong-cửa; parent quyết sau scan toàn cục). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-314: một khung poll T4 — flag=1 poll #7 14:43:46Z → flag=0 poll #52 15:18:12Z (~2.066 s theo poll); GO giữa poll #51 15:17:27Z flag=1 và poll #52** (checkpoint đủ 95 poll; decode-windows-314.txt của poller chỉ trích đoạn sau resume 15:12:10Z→15:18:12Z vì buffer trước reboot không xả vào poll-t4.log — khung đầy đủ lấy từ checkpoint, ghi rõ để T10/P3 đối chiếu). **1 file T4 mtime trong cửa: poll-t4.err.log 15:11:00Z (11 B, nội dung "Terminated") — ứng viên daemon-append tự khai** (stderr redirect của poller khởi trước DECODE, ghi lúc reboot giết poller; tiền lệ caveat daemon-append, parent phán). Ngoài file đó 0 file T4 mtime trong cửa (scan python trực tiếp round314-t4). Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot mở đợt: `041842c6-b9e0-41b7-9e31-7d8c3ce1eec2`, uptime -s 14:35:08Z 16/12. Reboot giữa đợt: boot `1e5edbca-ff51-4713-946b-27596ff1679a`, uptime -s 15:10:27Z** (poll cuối boot cũ #43 15:10:56Z trong checkpoint; poller resume 15:12:10Z POLL_RESUME=43, BOOT-DOI 041842c6 → 1e5edbca trong log; kiểm trực tiếp lúc chốt vẫn 1e5edbca, không reboot thêm). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot/boot.

## §2. Poller / kit

- Kit clone 14:38Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup + trước mỗi attempt: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate314 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/LIMITS/paths/.done). Riêng resume sau reboot 15:12:10Z: DECODE-MEASURING đang bật nên không gate-check ghi tay được — poller/monitor khởi lại với stdout/stderr → /dev/null (không truncate/ghi file lane), poller tự đệm RAM/checkpoint như thiết kế; tự khai ở §6/§9.
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường mỗi attempt), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; 3 cửa W1 đợt này.
- Poller 14:39:15Z + monitor ngay sau; reboot 15:10:27Z giết poller/monitor, resume 15:12:10Z; cửa mở poll #93, 3 attempt liên tiếp, poller thoát 16:03:40Z hết ngân sách 3/3 (trước deadline 16:12Z).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM/checkpoint; 1 file T4 mtime trong cửa DECODE (poll-t4.err.log, daemon-append) theo scan trực tiếp — xem §6.

## §3. Attempt — 3/3, 0 hợp lệ (tickCost > 60)

Gate0 chính không đạt (cờ T56 chua-co 95/95 poll), gate0 dự phòng check-only PASS từ poll #81 15:40:42Z trên boot mới. Cửa mở poll #93 15:49:49Z sau khi gate A xanh đồng thời. Attempt1 (15:49:49–15:53:45Z): 20/20 + Lớp B 5/5, tickCost median 72,0 ms (n=459, p90 101,0). Attempt2 (15:54:28–15:58:21Z): 20/20 + Lớp B 5/5, tickCost median 71,0 ms (n=492, p90 97,0). Attempt3 (15:59:00–16:02:54Z): 20/20 + Lớp B 5/5, tickCost median 72,0 ms (n=489, p90 100,2). Cả ba > bar 60 (cổng F-146-T4-1) — không lượt hợp lệ. Đề xuất: chuỗi 0-valid 38 → 39; bar GIỮ 60 ms. (c2)=0 cả ba: P3' GIỮ 82, coverage không có seq.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82 ((c2)=0 cả ba attempt, stall analyzer không có seq để kiểm; baseline P(stall>=2) 0,372/0,356/0,347 ghi tham khảo); sổ/median chain GIỮ; labellag (b) GIỮ 10 (>=10f: 0 cả ba); lag5 (b) GIỮ 0 (lag>=+5f: 0 occurrence cả ba). Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 3 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường đặt/gỡ 3 lần (15:49:49–15:53:45Z, 15:54:28–15:58:21Z, 15:59:00–16:02:54Z); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304; file mtime 15:43:53Z); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất 3 → 4, parent quyết sau scan toàn cục. Tự khai: T4 không có ứng viên ghi-trong-cửa W1.

## §6. DECODE — khung poll + tự khai

- Poll T4 (checkpoint đủ 95 poll): flag=1 poll #7 14:43:46Z → flag=0 poll #52 15:18:12Z, GO giữa poll #51/#52. decode-windows-314.txt chỉ có đoạn sau resume (15:12:10Z→15:18:12Z) vì buffer poll #7–#43 trước reboot không xả vào poll-t4.log — khung đầy đủ ở checkpoint ~/.cache/vcut-t4-checkpoints/round314-t4-log-checkpoint.log.
- 1 file T4 mtime trong cửa: poll-t4.err.log 15:11:00Z "Terminated" — ứng viên daemon-append tự khai (stderr poller khởi trước DECODE, reboot giết poller giữa DECODE). Resume 15:12:10Z khởi poller/monitor stdout/stderr → /dev/null, không ghi tay file lane trong cửa. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS+.done+paths: P1, P3, T01, T1, T2, T5, T56, T7 (8 lane). Chưa thấy lúc chốt: T4 (file này), P2, P4, T8, T9, T10. Suppressed +0 khớp b2-spikes.log không có dòng mới.

## §8. Chuỗi / neo

Yên #178: 3 attempt 0 hợp lệ (tickCost 72,0/71,0/72,0 > 60), P3' GIỮ 82, 0-valid đề xuất 38 → 39; bar tickCost GIỮ 60. W1 3 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất 3 → 4. DECODE GO giữa 15:17:27–15:18:12Z, 1 ứng viên daemon-append tự khai (poll-t4.err.log). Preview.tsx GIỮ 0160a9e2. Boot 041842c6 uptime -s 14:35:08Z → reboot giữa đợt → boot 1e5edbca uptime -s 15:10:27Z.

## §9. F tự báo

- Ứng viên daemon-append DECODE: poll-t4.err.log mtime 15:11:00Z trong cửa (stderr poller, reboot) — tự khai, parent phán caveat/F. Resume poller/monitor trong DECODE với redirect /dev/null, không ghi tay. Mọi ghi tay khác qua gate314 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên, không kích hoạt timeout, 3 cửa W1 không ứng viên ghi-trong-cửa.
- Nộp trước FREEZE 16:35Z: GO ~15:18Z + poller thoát 16:03:40Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round314-t4.txt (LIMITS này + .done).
