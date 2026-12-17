# T4-312 — Yên #176 + W1 + DECODE — LIMITS

Đợt 312 mở sched 08:35:51Z 16/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. Lane T4 tiếp tục sau GO DECODE (không kết thúc giữa chừng, bài học đợt 274), nộp đủ 3 cờ trước FREEZE. Neo 311: aggregate 40.211 B / ca666ad5, §14.2(l)/(o)-311: yên #175 0 attempt cửa không mở, chuỗi 0-valid GIỮ 37, W1 0 cửa chuỗi 0-vi-phạm GIỮ 2, suppressed GIỮ 199; (q)-311 giao T4-312 yên #176 + W1 (vá marker 5 đường + monitor full-path + timeout 3.600 s giữ; gate0 check-only dự phòng, kiểm cờ T56 sớm), clone kit round311-t4 → round312-t4.

## §0. Verdict (mọi phán ĐỀ XUẤT, parent FINAL)

- **Yên #176: 1 ATTEMPT, 0 HỢP LỆ — tickCost median 71,0 ms > bar 60 ms.** Boot mở đợt `8be502ea-dd30-44e9-9f03-391b3f9988a2` uptime -s 08:35:01Z 16/12; **reboot giữa đợt: boot mới `fa341ec0-d60d-4487-aa79-e5616dd9c125` uptime -s 09:37:57Z** (poll cuối boot cũ #78 09:37:49Z, poller/monitor chết theo reboot, resume POLL_RESUME=78 lúc 09:39:22Z, BOOT-DOI trong log; kiểm trực tiếp lúc chốt vẫn fa341ec0). Kit `round312-t4/` clone từ round311-t4 (25 file, sed 311→312 + fallback round310-t56→round311-t56 + #175→#176, deadline poller 10:12Z, monitor END 10:22Z, khe tách-pha 08:45:51Z); check-files Đủ file/md5 đúng trước attempt (setup + attempt1, preview.tsx 0160a9e2); bash -n + py_compile OK. **Vá marker 5 đường + monitor pgrep full-path + timeout chờ-marker 3.600 s giữ nguyên** (kiểm grep trên đĩa lúc setup). Poller khởi 08:39:37Z, monitor full-path ngay sau; 120 poll (checkpoint ~/.cache + poll-t4.log xả đủ). Cờ T56 `chua-co` 120/120 poll (kiểm sớm từ poll #1; trên đĩa chỉ có POSTBOOT_FINAL-9fa6ae32/8be502ea-T56-312, không có POSTBOOT_PASS); gate0 dự phòng check-only: PASS lần đầu poll #12 08:47:58Z trên boot cũ (postboot_exit=0, dpkg_lines=1.569), sau reboot postboot_exit=1 poll #79–#104 (dpkg_lines=2, lên 321 ở #104), **PASS lại poll #105 09:59:23Z** (dpkg_lines=889) và giữ gate0=T4-check-only tới poll #120. **Cửa yên MỞ poll #120 10:10:45Z** (gate0=T4-check-only pb_age=3, load1 1,28, load5 1,97, RAM 1.124MB, blockers 0, lock khong, decode-flag=0) — attempt1-fa341ec0 chạy ngay, run-attempt exit=0, attempt-done 10:14:39Z, analyzers xong 10:15:07Z, poller thoát exit 11 lúc 10:15:22Z (hết hạn cắt 10:12Z trong lúc chờ retry attempt2, ngân sách dùng 1/3); monitor không khởi lại poller có verdict (10:15:26Z). Kết quả attempt1: **20/20 + lớp B ĐẠT 5/5 nhưng tickCost median=71,0 ms (n=502, p90=99,0, max=182, min=52; hậu flip+2000ms median=70,0) > 60 — lượt KHÔNG hợp lệ, không dùng verdict** (cổng F-146-T4-1). (c2)=0 nên P3'/coverage không có seq để kiểm. tree preview.tsx YES md5=0160a9e2 mọi poll.
  - Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82; **chuỗi 0-valid đề xuất 37 → 38** (1 attempt, 0 hợp lệ; parent quyết); sổ/median chain GIỮ; labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (attempt này lag>=+5f: 0 occurrence).
- **W1-312: 1 CỬA** (attempt1, marker-t4 10:10:45Z → attempt-done 10:14:39Z; marker 5 đường đặt/gỡ theo run-attempt-312, vá + monitor full-path + timeout 3.600 s giữ, không timeout nào kích hoạt). Suppressed: b2-spikes.log (round265-t9, mtime 10:04Z — trước cửa) không có dòng GATE-SUPPRESSED mới sau dòng count=2 cửa a2 đợt 304 (03:53:58Z 15/12) — **+0, tổng đề xuất GIỮ 199**. **Chuỗi 0-vi-phạm đề xuất 2 → 3** (1 cửa, T4 không tự khai ứng viên ghi-trong-cửa của mình; parent/T9/T10 đối chiếu scan toàn cục rồi FINAL — ps-before/after của attempt có process lane khác đang chạy sẵn từ trước cửa, xem §5). Gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này.
- **DECODE-312: hai khung poll T4 — flag=1 poll #8 08:44:56Z → flag=0 poll #12 08:47:58Z (~182 s theo poll), rồi flag=1 poll #13 08:48:44Z → flag=0 poll #76 09:36:18Z (~2.854 s theo poll); GO giữa poll #75 09:35:33Z flag=1 và poll #76** (decode-windows-312.txt, poller trích lúc thoát 10:15:22Z). **0 file T4 mtime trong cả hai cửa** (scan python trực tiếp round312-t4; log poll đệm RAM trong DECODE, xả sau GO). Không ứng viên daemon-append/ghi-trong-cửa của T4 tự khai đợt này. Khung S1/G1/D + ứng viên ghi-trong-cửa thuộc P3/T10 đối chiếu — T4 không tự phán DECODE.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (mọi poll + kiểm trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot mở đợt: `8be502ea-dd30-44e9-9f03-391b3f9988a2`, uptime -s 08:35:01Z 16/12. Reboot giữa đợt: boot `fa341ec0-d60d-4487-aa79-e5616dd9c125`, uptime -s 09:37:57Z** (poll cuối boot cũ #78 09:37:49Z; poller resume 09:39:22Z POLL_RESUME=78, BOOT-DOI 8be502ea → fa341ec0 trong log; kiểm trực tiếp lúc chốt vẫn fa341ec0, không reboot thêm). Cờ T56 `chua-co` suốt đợt — T56/parent phán FINAL. T4 chỉ báo cáo sự kiện + btime/boot_id; parent/T01 phán số thứ tự reboot/boot.

## §2. Poller / kit

- Kit clone 08:39Z (25 file; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) lúc setup và trước attempt1: **ĐỦ FILE, md5 đúng** (probe/b.json/vite config + 10 analyzer + lock/postboot/media + preview.tsx 0160a9e2). Gate312 20 marker CLEAR trước mọi ghi tay của lane (`|| exit 1` thật cùng lệnh: clone/sed/khởi poller+monitor/resume sau reboot/LIMITS/paths/.done).
- Vá giữ nguyên: marker 5 đường (run-attempt đặt/gỡ cả 5 đường), monitor pgrep full-path, timeout chờ-marker 3.600 s (poller/run-analyzers). Không timeout chờ-marker nào kích hoạt; 1 cửa W1 thật đợt này (attempt1).
- Poller 08:39:37Z + monitor ngay sau; reboot 09:37:57Z giết poller/monitor, resume 09:39:22Z; cửa mở poll #120 10:10:45Z, attempt1 xong, poller verdict hết hạn cắt 10:12Z trong lúc chờ retry (exit 11, 10:15:22Z); monitor không khởi lại poller có verdict (10:15:26Z).
- Tự khai process redirect stdout: poller/monitor khởi trước DECODE; trong DECODE log poll đệm RAM, 0 file T4 mtime trong hai cửa DECODE theo scan trực tiếp.

## §3. Attempt — 1/3, không hợp lệ (tickCost)

Gate0 chính không đạt (cờ T56 chua-co 120/120 poll), gate0 dự phòng check-only PASS poll #12 trên boot cũ và từ poll #105 09:59:23Z trên boot mới; gate A xanh đồng thời lần đầu ở poll #120 10:10:45Z (load5 1,97 <2, RAM 1.124MB, blockers 0, lock khong) nên attempt1-fa341ec0 chạy. Kết quả: 20/20, lớp B 5/5 (B5 RAM min 669MB, 44/109 mẫu <1024MB cảnh báo không vi phạm; B4 dpkg delta=0), tickCost median 71,0 ms > bar 60 → không hợp lệ; retry attempt2 không kịp vì hạn cắt 10:12Z. Đề xuất: chuỗi 0-valid 37 → 38; bar GIỮ 60 ms. (c2)=0: P3' GIỮ 82, coverage không có seq.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82 ((c2)=0, stall analyzer không có seq để kiểm); sổ/median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0 (attempt1 lag>=+5f: 0 occurrence, skiplatest pixel-verified 100%). Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 1 cửa, suppressed đề xuất GIỮ 199

Marker 5 đường đặt 1 lần (attempt1, 10:10:45–10:14:39Z); gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 kiểm trực tiếp trên b2-spikes.log (dòng GATE-SUPPRESSED mới nhất vẫn count=2 trong cửa a2 đợt 304; file mtime 10:04Z, trước cửa W1 đợt này); tổng đề xuất GIỮ 199. Chuỗi 0-vi-phạm đề xuất 2 → 3, parent quyết sau scan toàn cục. Tự khai: T4 không có ứng viên ghi-trong-cửa ngoài artifact attempt của chính lane (marker/JSON/log/sampler trong round312-t4). Lưu ý đối chiếu: ps-before/after attempt ghi process lane khác đang chạy sẵn từ trước cửa (sampler-autotrigger round265-t9, shell driver T9-312, raf312-probe của P2) — T4 không phán các process này; T9/T10/parent đối chiếu ghi-trong-cửa.

## §6. DECODE — khung poll + tự khai

- Poll T4: cửa 1 flag=1 poll #8 08:44:56Z → flag=0 poll #12 08:47:58Z; cửa 2 flag=1 poll #13 08:48:44Z → flag=0 poll #76 09:36:18Z, GO giữa poll #75/#76 (decode-windows-312.txt, poller trích lúc thoát 10:15:22Z).
- 0 file T4 mtime trong cả hai cửa (scan python trực tiếp). Không ứng viên daemon-append/ghi-trong-cửa của T4. Khung S1/G1/D + scan ứng viên thuộc P3/T10; T4 không tự phán DECODE GIỮ/+1.

## §7. Đối chiếu lane (đĩa lúc T4 chốt)

Đã có LIMITS+.done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa thấy lúc chốt: T4 (file này), T10. Suppressed +0 khớp b2-spikes.log không đổi trong cửa W1.

## §8. Chuỗi / neo

Yên #176: 1 attempt, 0 hợp lệ (tickCost 71,0 > 60), P3' GIỮ 82, 0-valid đề xuất 37 → 38; bar tickCost GIỮ 60. W1 1 cửa, suppressed đề xuất GIỮ 199 (+0), chuỗi 0-vi-phạm đề xuất 2 → 3. DECODE GO giữa 09:35:33–09:36:18Z, 0 file T4 trong hai cửa. Preview.tsx GIỮ 0160a9e2. Boot 8be502ea uptime -s 08:35:01Z → reboot giữa đợt → boot fa341ec0 uptime -s 09:37:57Z.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa DECODE/W1 của T4; mọi ghi tay qua gate312 20 marker `|| exit 1` thật cùng lệnh; vá marker 5 đường + monitor full-path + timeout 3.600 s giữ nguyên, không kích hoạt timeout, 1 cửa W1 thật đã chạy trọn attempt1.
- Nộp trước FREEZE 10:35Z: GO ~09:36Z + attempt1/poller thoát 10:15Z là mốc chốt; lane tiếp tục sau GO, không kết thúc giữa chừng.

---
Batch stage: phase9-round312-t4.txt (LIMITS này + .done).
