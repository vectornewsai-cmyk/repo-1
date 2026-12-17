# T4-319 — Yên #183 + W1 + DECODE — LIMITS

Đợt 319 mở sched 05:35:51Z 17/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo 318: aggregate 43.518 B / ee63ef1b, §14.2-318: yên #182 0 attempt cửa không mở, chuỗi 0-valid GIỮ 41, P3' GIỮ 82, bar tickCost GIỮ 60 ms; W1 0 cửa, suppressed GIỮ 199, chuỗi 0-vi-phạm GIỮ 6; (q)-318 giao T4-319 yên #183 + W1 (vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; gate0 check-only dự phòng, kiểm cờ T56 sớm), clone kit round318-t4 → round319-t4.

## §0. Verdict (mọi phán ĐỀ XUẤT, parent FINAL)

- **Yên #183: 3/3 ATTEMPT CHẠY, 0 LƯỢT HỢP LỆ — tickCost median vượt bar cả 3 attempt.** Một boot suốt đợt: `19478f6c-c7d4-4865-a21f-6e2bf09584f2` uptime -s 05:09:51Z (kiểm trực tiếp lúc mở lane và lúc chốt 07:02Z, không reboot trong đợt; quan hệ với boot #342 c2ecdc04 btime 05:17:19Z của §14.2-318 — btime 19478f6c sớm hơn — T4 chỉ báo sự kiện, parent/T01 phán). Kit `round319-t4/` clone từ round318-t4 (25 file, sed 318→319 + fallback round317-t56→round318-t56 + #182→#183, deadline poller 07:12Z, monitor END 07:22Z, khe tách-pha 05:45:51Z); sed lần đầu biến fallback thành round319-t56 (thứ tự sed), bắt được khi kiểm grep và sửa lại round318-t56 trước khi khởi poller; bash -n + py_compile OK, check-files setup PASS (preview.tsx 0160a9e2). **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 05:40:05Z, monitor full-path 05:40:08Z; 92 poll; poller thoát 07:01:25Z có verdict hết ngân sách, monitor không khởi lại (07:02:12Z, F-246-T4-20). Cờ T56 `chua-co` 92/92 poll (kiểm sớm từ poll #1; round319-t56 lúc setup chưa tồn tại, sau có POSTBOOT_FINAL các boot cũ nhưng không POSTBOOT_PASS; fallback round318-t56 cũng chưa-co). **Gate0 dự phòng check-only ĐẠT**: postboot_exit=0 từ poll #11 05:47:41Z (chạy trong khe giữa hai cửa DECODE), gate0=T4-check-only xanh 44 poll (pb_age 0–3 luân phiên, check-only chạy lại định kỳ sau GO), khong-dat 48 poll (khe tách-pha/DECODE/pb hết tuổi). Cửa yên mở 3 lần khi gate A xanh đồng thời (RAM ≥1.024, load, blockers=0, không lock): attempt1 poll #90 06:47:58Z RAM 1.525 MB, attempt2 poll #91 06:52:35Z RAM 2.497 MB, attempt3 poll #92 06:56:57Z RAM 2.109 MB. Cả 3 attempt: 20/20 + Lớp B ĐẠT 5/5, nhưng **tickCost median attempt1 71,0 ms (n=493, p90 98, max 169), attempt2 69,0 ms (n=501, p90 93, max 165), attempt3 70,0 ms (n=496, p90 95, max 178) — đều > bar 60 ms (cổng F-146-T4-1), lượt KHÔNG hợp lệ, không dùng verdict**. tree preview.tsx YES md5=0160a9e2 mọi poll (92/92).
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82 ((c2)=0 cả 3 attempt, không seq kiểm; baseline P(stall≥2) 0,333/0,395/0,357 chỉ chẩn đoán); **chuỗi 0-valid đề xuất 41 → 42** (3 attempt chạy, 0 lượt hợp lệ — khác tiền lệ 317/318 cửa không mở GIỮ; parent quyết); sổ/median chain GIỮ (không lượt hợp lệ).
- **W1-319: 3 CỬA** (marker 5 đường đặt/gỡ mỗi attempt: cửa1 06:47:58–06:51:51Z, cửa2 06:52:35–06:56:22Z, cửa3 06:56:57–07:00:41Z; vá + monitor full-path + timeout 3.600 s giữ, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9) có dòng GATE-SUPPRESSED mới count=3 trong cửa2 (first 06:54:19Z, last 06:54:23Z, load1=3,18) — **+3, tổng đề xuất 199 → 202**. **Chuỗi 0-vi-phạm đề xuất GIỮ 6** (T4 không ứng viên ghi-trong-cửa; parent quyết sau scan toàn cục). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-319: khung poll T4 — hai cửa: flag=1 poll #6 05:43:52Z → flag=0 poll #11 05:47:41Z (mở giữa 05:43:07–05:43:52Z, đóng giữa 05:46:56–05:47:41Z, ~229 s theo poll); flag=1 lại poll #12 05:48:26Z → flag=0 poll #51 06:17:55Z (mở giữa 05:47:41–05:48:26Z, đóng giữa 06:17:10–06:17:55Z, ~1.769 s theo poll) — GO giữa 06:17:10–06:17:55Z** (decode-windows-319.txt). **0 file T4 mtime trong cả hai cửa** (scan python trực tiếp round319-t4). Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + check-files từng attempt).

## §1. Boot

- **Một boot suốt đợt: `19478f6c` uptime -s 05:09:51Z** (kiểm lúc mở lane ~05:37Z và lúc chốt 07:02Z, không reboot trong đợt, poller không ghi REBOOT). Lưu ý btime 05:09:51Z sớm hơn btime boot #342 c2ecdc04 05:17:19Z ghi ở §14.2-318 — T4 chỉ báo sự kiện + btime/boot_id kiểm trực tiếp; parent/T01 phán số thứ tự reboot/boot. Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL.

## §2. Poller / kit

- Kit clone ~05:39Z (25 file; bash -n + py_compile OK; lỗi thứ tự sed ở fallback T5FLAG bắt + sửa trước khi khởi — xem §0). Check-files bắt buộc (quyết đợt 158) lúc setup và trước từng attempt: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate319 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường mỗi attempt — đợt này đặt/gỡ 3 lần, giờ ở §5), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers/run-attempt). Không timeout chờ-marker nào kích hoạt.
- Poller 05:40:05Z + monitor 05:40:08Z; 92 poll; 3 attempt 06:47:58–07:00:41Z; poller thoát 07:01:25Z hết ngân sách 3/3 (trước FREEZE), monitor không khởi lại (07:02:12Z).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM/checkpoint; 0 file T4 mtime trong hai cửa DECODE theo scan trực tiếp — xem §6.

## §3. Attempt — 3/3, 0 hợp lệ (tickCost vượt bar)

Gate0 chính không đạt (cờ T56 chua-co 92/92 poll) nhưng gate0 dự phòng check-only ĐẠT (postboot_exit=0, xanh 44 poll) — khác đợt 318 gate0 đỏ suốt đợt. Gate A chỉ xanh đồng thời từ poll #90 06:47:58Z (trước đó lock t56/t8, blockers, RAM, load, DECODE thay nhau chặn). Attempt1 06:47:58Z RAM 1.525: 20/20, Lớp B 5/5, tickCost median 71,0 ms n=493 p90 98 max 169. Attempt2 06:52:35Z RAM 2.497: 20/20, Lớp B 5/5, tickCost median 69,0 ms n=501 p90 93 max 165. Attempt3 06:56:57Z RAM 2.109: 20/20, Lớp B 5/5, tickCost median 70,0 ms n=496 p90 95 max 178. Cả ba > bar 60 ms (cổng F-146-T4-1) — không lượt hợp lệ, không dùng verdict, ngân sách 3/3 đã dùng. Đề xuất: chuỗi 0-valid 41 → 42; bar GIỮ 60 ms. (c2)=0 cả 3: P3' GIỮ 82, coverage không có seq.

## §4. Sổ P3' / labellag — GIỮ đề xuất

P3' GIỮ 82 ((c2)=0 cả 3 attempt, stall analyzer không có seq để kiểm; baseline P(stall≥2) chẩn đoán 0,333/0,395/0,357); sổ/median chain GIỮ. Labellag/lag5: analyzer đã chạy từng attempt nhưng lượt không hợp lệ — T4 đề xuất chuỗi labellag/lag5 GIỮ, parent phán. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 3 cửa, suppressed đề xuất 199 → 202

Marker 5 đường đặt/gỡ 3 lần (phase-gate-319.log): cửa1 đặt 06:47:58Z gỡ 06:51:51Z, cửa2 đặt 06:52:35Z gỡ 06:56:22Z, cửa3 đặt 06:56:57Z gỡ 07:00:41Z (rc=0 cả 3). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +3 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới count=3, first 06:54:19Z last 06:54:23Z trong cửa2, load1=3,18; dòng trước vẫn count=2 cửa a2 đợt 304); tổng đề xuất 199 → 202. Chuỗi 0-vi-phạm đề xuất GIỮ 6, parent quyết sau scan toàn cục. Tự khai: T4 không có ứng viên ghi-trong-cửa W1 (ghi của chính attempt/analyzer trong cửa của mình theo thiết kế kit).

## §6. DECODE — khung poll + tự khai

- Poll T4: cửa1 flag=1 poll #6 05:43:52Z → flag=0 poll #11 05:47:41Z; cửa2 flag=1 poll #12 05:48:26Z → flag=0 poll #51 06:17:55Z, GO giữa 06:17:10–06:17:55Z.
- 0 file T4 mtime trong cả hai cửa (05:43:52–05:47:41Z và 05:48:26–06:17:55Z) theo scan python trực tiếp round319-t4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS trên đĩa: P1, P3, T01, T1, T2, T5, T56, T7, T9 (9 lane). Chưa thấy lúc chốt: T4 (file này), P2, P4, T8, T10. Suppressed +3 khớp b2-spikes.log dòng mới trong cửa2.

## §8. Chuỗi / neo

Yên #183: 3/3 attempt, 0 hợp lệ (tickCost median 71/69/70 ms > bar 60), P3' GIỮ 82, 0-valid đề xuất 41 → 42; bar tickCost GIỮ 60. W1 3 cửa, suppressed đề xuất 199 → 202 (+3), chuỗi 0-vi-phạm đề xuất GIỮ 6. DECODE hai cửa, GO giữa 06:17:10–06:17:55Z, 0 file T4 mtime trong cửa. Preview.tsx GIỮ 0160a9e2. Boot 19478f6c 05:09:51Z suốt đợt.

## §9. F tự báo

- Không ứng viên F tự báo: 0 file T4 mtime trong cửa DECODE, 0 ứng viên ghi-trong-cửa W1 ngoài kit của chính lane, không timeout chờ-marker. Mọi ghi tay qua gate319 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên. Lỗi thứ tự sed clone (fallback T5FLAG thành round319-t56) bắt khi kiểm grep và sửa trước khi khởi poller (không attempt nào chạy với kit sai).
- Nộp trước FREEZE 07:35Z: GO ~06:17Z + poller thoát 07:01:25Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round319-t4.txt (LIMITS này + .done).
