# T4-317 — Yên #181 + W1 + DECODE — LIMITS

Đợt 317 mở sched 23:35:51Z 16/12/2026; FREEZE 01:35Z 17/12; hạn cứng 02:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo 316: aggregate 40.612 B / a07c71a0, §14.2-316: yên #180 1 attempt 0 hợp lệ (Lớp B B5 RAM min 488 MB + tickCost 71,0 > 60), chuỗi 0-valid 40 → 41, P3' GIỮ 82, bar GIỮ 60 ms; W1 1 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm 5 → 6; (q)-316 giao T4-317 yên #181 + W1 (vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; gate0 check-only dự phòng, kiểm cờ T56 sớm), clone kit round316-t4 → round317-t4.

## §0. Verdict (mọi phán ĐỀ XUẤT, parent FINAL)

- **Yên #181: 0 ATTEMPT — cửa yên không mở suốt 120 poll tới hạn cắt 01:12Z.** Boot duy nhất cả đợt `0fda70d7-4802-487c-bba8-96b691f10c86` uptime -s 23:34:48Z 16/12 (kiểm trực tiếp lúc mở + lúc chốt, không reboot giữa đợt). Kit `round317-t4/` clone từ round316-t4 (25 file, sed 316→317 + fallback round315-t56→round316-t56 + #180→#181, deadline poller 01:12Z 17/12, monitor END 01:22Z, khe tách-pha 23:45:51Z); check-files Đủ file/md5 đúng trước khi khởi poller (setup, preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 23:39:53Z, monitor full-path ngay sau; 120 poll, poller thoát 01:12:03Z hết hạn chờ (log: "HET HAN CHO 01:12Z 17/12 — GATE DO LUC HET HAN (poll cuoi #120): gateA-RAM(945MB<1024) load5(2.45)" + "0 attempt — dong theo brief dot 274"). Cờ T56 `chua-co` mọi poll (kiểm sớm từ poll #1, round317-t56 lúc setup chưa tồn tại, fallback round316-t56 cũng chưa-co); gate0 dự phòng check-only: PASS lần đầu poll #57 00:22:32Z (postboot_exit=0, dpkg_lines=1.569) và giữ PASS tới hết, nhưng blockers/lock/RAM/load5 giữ cửa đóng suốt đợt — 0/3 ngân sách dùng, không attempt nào chạy, không số đo tickCost/Lớp B đợt này. tree preview.tsx YES md5=0160a9e2 mọi poll (120/120).
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82 ((c2)=0, không seq kiểm); **chuỗi 0-valid đề xuất GIỮ 41** (0 attempt — không cộng, khác tiền lệ attempt-thật-không-hợp-lệ đợt 316; parent quyết); sổ/median chain GIỮ. Không số đo phụ (0 attempt).
- **W1-317: 0 CỬA** (0 attempt nên marker 5 đường không đặt lần nào; vá + monitor full-path + timeout 3.600 s giữ, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9, mtime 01:09:55Z 17/12) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất GIỮ 6** (0 cửa, T4 không ứng viên ghi-trong-cửa; parent quyết sau scan toàn cục). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-317: khung poll T4 — flag=1 poll #7 23:44:27Z → flag=0 poll #57 00:22:32Z; GO giữa poll #56 00:21:47Z flag=1 và poll #57** (decode-windows-317.txt: mở giữa 23:43:41Z–23:44:27Z, đóng giữa 00:21:47Z–00:22:32Z, dài ~2.285 s theo poll). **0 file T4 mtime trong cửa 23:44:27–00:22:32Z** (scan python trực tiếp round317-t4). Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot

- **Một boot duy nhất: `0fda70d7` uptime -s 23:34:48Z 16/12** (kiểm trực tiếp lúc mở đợt + lúc chốt 01:16Z, không reboot giữa đợt). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot/boot.

## §2. Poller / kit

- Kit clone ~23:39Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate317 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường mỗi attempt — đợt này 0 attempt nên không đặt), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; 0 cửa W1 đợt này.
- Poller 23:39:53Z + monitor ngay sau; 120 poll; poller thoát 01:12:03Z hết hạn chờ (trước FREEZE), monitor dừng theo verdict. Không relaunch (boot không chết, poller không chết sớm).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM/checkpoint; 0 file T4 mtime trong cửa DECODE theo scan trực tiếp — xem §6.

## §3. Attempt — 0/3, cửa không mở

Gate0 chính không đạt (cờ T56 chua-co mọi poll), gate0 dự phòng check-only PASS từ poll #57 00:22:32Z nhưng gate A (RAM ≥1.024 MB / load5 / blockers / lock) không đạt ở bất kỳ poll nào tới hạn cắt 01:12Z — poll cuối #120 01:11:17Z: RAM 945 MB <1.024, load5 2,45, blockers=0, lock trống. 0 attempt chạy, 0/3 ngân sách dùng. Đề xuất: chuỗi 0-valid GIỮ 41 (0 attempt); bar GIỮ 60 ms. (c2)=0: P3' GIỮ 82, coverage không có seq.

## §4. Sổ P3' / labellag — GIỮ đề xuất

P3' GIỮ 82 ((c2)=0, stall analyzer không có seq để kiểm); sổ/median chain GIỮ. Labellag/lag5: không số đo (0 attempt) — T4 đề xuất chuỗi labellag/lag5 GIỮ, parent phán. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường không đặt lần nào (0 attempt); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304; file mtime 01:09:55Z 17/12); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất GIỮ 6, parent quyết sau scan toàn cục. Tự khai: T4 không có ứng viên ghi-trong-cửa W1.

## §6. DECODE — khung poll + tự khai

- Poll T4: flag=1 poll #7 23:44:27Z → flag=0 poll #57 00:22:32Z, GO giữa 00:21:47–00:22:32Z.
- 0 file T4 mtime trong cửa 23:44:27–00:22:32Z theo scan python trực tiếp round317-t4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS trên đĩa: P1, P2, P3, T01, T1, T2, T5, T56, T7, T8 (10 lane). Chưa thấy lúc chốt: T4 (file này), P4, T9, T10. Suppressed +0 khớp b2-spikes.log không có dòng mới.

## §8. Chuỗi / neo

Yên #181: 0 attempt (cửa không mở, gate A đỏ tới hạn cắt 01:12Z), P3' GIỮ 82, 0-valid đề xuất GIỮ 41; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất GIỮ 6. DECODE GO giữa 00:21:47–00:22:32Z, 0 file T4 mtime trong cửa. Preview.tsx GIỮ 0160a9e2. Boot 0fda70d7 23:34:48Z duy nhất cả đợt.

## §9. F tự báo

- Không ứng viên F tự báo: 0 file T4 mtime trong cửa DECODE, 0 cửa W1 không ứng viên ghi-trong-cửa, không timeout chờ-marker. Mọi ghi tay qua gate317 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên.
- Nộp trước FREEZE 01:35Z: GO ~00:22Z + poller thoát 01:12:03Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round317-t4.txt (LIMITS này + .done).
