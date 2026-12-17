# T4-299 — Yên #163 + W1 + DECODE — LIMITS

Đợt 299 mở 11:35:51Z 14/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. Lane T4 nộp đủ 3 cờ TRƯỚC FREEZE. Neo: aggregate 298 §14.2(o)(q) (W1 3 cửa, suppressed GIỮ 179, F-298-P2-1 chuỗi 0-vi-phạm 2 → 0; (q) giao T4-299 yên #163 + W1, vá marker 5 đường + monitor full-path giữ, gate0 check-only dự phòng, nộp đủ 3 cờ trước FREEZE); T4-298 LIMITS (yên #162 3 attempt 0 hợp lệ median 70/70/69 ms, chuỗi 0-valid đề xuất 31 → 32 — parent-298 phán ở aggregate; DECODE GIỮ 303 đề xuất).

## §0. Verdict (parent phán FINAL)

- **Yên #163: 3 ATTEMPT, 0 LƯỢT HỢP LỆ.** Poller khởi 11:37:50Z trên boot 716b1899 (kit `round299-t4/` clone từ round298-t4, deadline tự đặt 13:12Z, poll 45 s); **reboot 11:43:35Z** (boot mới 2675acc6) giết poller+monitor sau poll #8 11:43:09Z; T4 relaunch poller POLL_RESUME=8/POLL_INST=i2 lúc 11:44:52Z + monitor 11:45:01Z, redirect /dev/null (DECODE-MEASURING đang bật, không ghi file nào; log đệm bộ nhớ + checkpoint ngoài cây quét). Tổng **57 poll (#1 11:37:50Z → #57 12:28:29Z)**. Gate0: khong-dat 54/57, **T4-check-only ĐẠT 3/57 (poll #55/#56/#57, postboot_exit=0)**; cờ T5 `chua-co` 57/57 — gate0 đạt bằng dự phòng check-only của chính T4 theo quyết 143(j). POSTBOOT trên boot 2675acc6 PASS thật: log check-only poll #55 plugin hệ thống 269, đủ isomp4 + libav, dpkg_lines 1.569. Cửa yên mở ngay poll đầu sau GO DECODE: attempt1 poll #55 12:19:33Z, attempt2 poll #56 12:24:01Z, attempt3 poll #57 12:28:30Z (retry poll lại gate, quyết 149(h)). RAMavail poll 605–2.820 MB; tree preview.tsx YES md5=0160a9e2 ở 57/57 poll.
  - attempt1-2675acc6 [12:19:33Z, 12:23:19Z] exit=0, 20/20: tickCost total n=478 **median 72,0 ms**, p90 97,0, max 174, min 53; hậu flip+2000ms n=346 median 71,5; lớp B ĐẠT 5/5 (RAM min 732 MB).
  - attempt2-2675acc6 [12:24:01Z, 12:27:48Z] exit=0, 20/20: n=486 **median 74,0 ms**, p90 100,0, max 180, min 51; hậu flip n=372 median 73,0; lớp B ĐẠT 5/5 (RAM min 1.016 MB).
  - attempt3-2675acc6 [12:28:30Z, 12:31:29Z] **exit=2, PAGE-WEDGED sau pass 15/20** (3 fetch writePartial tickCost/blendTick/c2DrawLog đều TIMEOUT 30 s sau pass 15, partial JSON giữ n=326/267/634): tickCost n=326 median 74,0 ms (số partial, không phải verdict); lớp B ĐẠT 5/5 trên phần đã chạy (RAM min 763 MB).
  - Poller thoát có verdict 12:32:12Z "DA HET NGAN SACH 3 ATTEMPT/DT"; monitor (full-path) thấy verdict, không restart thừa. Bar tickCost GIỮ 60 ms (không hạ) — median 72/74 ms vượt bar ổn định, tiếp nối 70/70/69 đợt 298. P3' GIỮ 82 ((c2)=0 cả 3 attempt); chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất +1 so với số parent-298 đã phán** (3 attempt, 0 hợp lệ; parent quyết); sổ/median chain GIỮ (0 lượt hợp lệ, không chạy build-median-chain/distinct-seq); labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (lag>=+5f: 0 occurrence cả 3 attempt).
- **W1-299: 3 CỬA** (marker 5 đường: round299-t4/ + hidden_files/ + repo-1/ + /tmp/ + repo-1/hidden_files/, đặt/gỡ đúng 3 attempt ở trên, gỡ sạch rc=0/0/2 theo exit attempt). Vá marker 5 đường + monitor pgrep full-path giữ nguyên, kiểm chứng bằng cửa thật. Suppressed: b2-spikes.log (round265-t9) thêm **1 dòng GATE-SUPPRESSED count=18, first=2026-12-14T12:21:01Z last=12:21:36Z** — trong cửa W1 attempt1; **+18 đợt này, tổng đề xuất 179 → 197** (T9-299 xác nhận; T4 kiểm trực tiếp). **Chuỗi 0-vi-phạm đề xuất 0 → 1** (3 cửa thật; scan độc lập T4 dưới đây 0 ứng viên ghi-trong-cửa của lane khác; parent phán FINAL).
  - **Scan độc lập W1 (mtime, 372.570 file repo-1 + hidden_files): cả 3 cửa repo-1 = 0 file, hidden_files ngoài round299-t4 = 0 file** — không ứng viên kiểu F-298-P2-1 đợt này (lưu ý bài học 282: scan mtime không bác được ghi-rồi-ghi-đè; tự khai lane khác + parent quyết). Dòng GATE-SUPPRESSED là daemon sampler T9 ghi log trong cửa attempt1 — caveat daemon theo tiền lệ, không tính F (parent phán).
- **DECODE-299 (khung poll T4): marker DECODE-MEASURING birth 11:43:52Z (3 đường repo-1/hidden_files/repo-1-hidden_files, stat trực tiếp); poll #9 11:44:52Z flag=0, poll #10 11:45:37Z flag=1 → đóng giữa poll #54 12:18:47Z (flag=1) và poll #55 12:19:32Z (flag=0); decode-flag=1 ở 45 poll #10–#54; dài ~2.035 s theo poll** (`decode-windows-299.txt`). Khớp driver P3 trên đĩa: MARKER DAT 11:48:23Z, GO 12:19:08Z (driver-299.log; P3 chưa nộp LIMITS lúc T4 chốt nên khung S1/G1/D chi tiết chờ P3 §13). **T4 scan độc lập** (mtime, 372.570 file): cửa tạm S1 [11:43:52Z, 11:44:52Z] repo 0/hidden 1 (round299-t9); cửa chính [11:45:37Z, 12:19:08Z] repo 0/hidden 16 (15 round299-p3 + 1 round299-t9) — 0 ứng viên ngoài P3/daemon T9. **Đề xuất T4: DECODE GIỮ 303 (0 F) — parent quyết FINAL** (số 303 theo neo T4-298 đề xuất/parent-298; nếu parent-298 phán khác thì theo số đó).
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (57/57 poll; kiểm lại trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot mở đợt: `716b1899-9988-4fd2-88d1-9bab6ff0ea8d`, btime 11:35:01Z** (50 s trước đợt mở; khả năng #305 theo chuỗi #304 = a9b2b1fe đợt 298 — parent/T01 phán số thứ tự). **Reboot trong đợt: boot mới `2675acc6-16c3-45bf-9afe-d6b84b92c104`, btime 11:43:35Z** (khả năng #306); boot 716b1899 chết trong khung (11:43:09Z poll #8, 11:43:35Z btime mới). Cả 3 attempt đo trên boot 2675acc6, không reboot trong cửa đo; kiểm trực tiếp `uptime -s` + boot_id lúc chốt không đổi. POSTBOOT boot 716b1899 chưa kịp PASS (apt đang chạy, dpkg_lines 637 → 1.569 ở poll #6, gate0 chưa đạt trước reboot); POSTBOOT boot 2675acc6 PASS quan sát qua check-only (269 plugin/1.569 dòng) — T56 phán FINAL.

## §2. Poller / kit

- Kit `round299-t4/` clone từ round298-t4 lúc 11:37Z (26 file script/analyzer/probe/b.json/vite config/tree-md5; sed 298→299, fallback T5FLAG giữ round298-t56, deadline 13:12Z, monitor END 13:22Z, khe tách-pha 11:45:51Z, #162→#163; bash -n + py_compile (compile trong bộ nhớ, không sinh __pycache__) OK). Check-files bắt buộc (quyết đợt 158) chạy trước khi khởi poller và trước mỗi attempt: **ĐỦ FILE, md5 đúng** cả 4 lần. Gate299 20 marker CLEAR trước mọi ghi tay của lane (clone/sed/khởi poller+monitor/LIMITS/paths/.done đều kiểm gate cùng lệnh `|| exit 1` thật).
- Poller khởi 11:37:50Z trước marker DECODE (11:43:52Z), monitor khởi 11:37:52Z; reboot 11:43:35Z giết cả hai; relaunch 11:44:52Z/11:45:01Z với redirect /dev/null vì DECODE-MEASURING đang bật (không truncate/ghi log trong cửa; poller đệm LOG_BUF + checkpoint ~/.cache ngoài cây quét, xả sau GO). `poll-t4.log` 33.914 B, `chain-t4.log` 139.551 B, `phase-gate-299.log` 1.257 B, err log poller 11 B/monitor 0 B.
- Tự khai process redirect stdout: poller/monitor khởi lần đầu trước DECODE; relaunch trong DECODE chỉ với /dev/null; trong DECODE poller không ghi snapshot blocker/log postboot (log postboot đầu tiên poll #55 12:19:32Z, sau GO 12:19:08Z); trong W1 chỉ file attempt của chính T4 trong kit.

## §3. Attempt — 3/3, 0 hợp lệ

Gate0 đạt poll #55 bằng check-only dự phòng (cờ T56 không xuất hiện suốt 57 poll; check-only PASS thật: GST 269 plugin, isomp4+libav đủ). Attempt1/2 sạch lớp B nhưng median tickCost 72/74 ms > bar 60; attempt3 PAGE-WEDGED 15/20 exit=2 (fetch timeout cả 3 kênh sau pass 15 — trang wedged, không phải reboot/apt). Ngân sách 3/3 hết, poller thoát trước deadline tự đặt. Đề xuất: chuỗi 0-valid +1; bar GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82 ((c2)=0 cả 3 attempt, không seq kiểm P3'); sổ/median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 3 cửa, suppressed đề xuất 179 → 197

Marker 5 đường đặt/gỡ đúng 3 attempt (§0), gỡ sạch, gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +18 (count=18, 12:21:01–12:21:36Z trong cửa attempt1) kiểm trực tiếp trên b2-spikes.log; tổng đề xuất 197, chờ T9-299 xác nhận. Scan độc lập W1: 0 ứng viên lane khác cả 3 cửa; chuỗi 0-vi-phạm đề xuất 0 → 1. Vá 5 đường + monitor full-path đã kiểm chứng bằng cửa thật.

## §6. DECODE — khung poll T4 + scan độc lập

- Khung poll: marker birth 11:43:52Z; poll #9 11:44:52Z flag=0 → poll #10 11:45:37Z flag=1; đóng (12:18:47Z, 12:19:32Z]; ~2.035 s theo poll, 45 poll flag=1. Driver P3 trên đĩa: DAT 11:48:23Z, GO 12:19:08Z; P3 chưa nộp lúc chốt, khung S1/G1/D chi tiết chờ P3.
- Scan độc lập T4 (mtime, 372.570 file): S1-tạm repo 0/hidden 1 (T9), cửa chính repo 0/hidden 16 (15 P3 + 1 T9) — 0 ứng viên mới.
- **Đề xuất: DECODE GIỮ 303 (0 F) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc T4 chốt ~12:39Z)

Đã có LIMITS: T01, T1, T2, T5, T7 (5 lane). Chưa thấy lúc chốt: P1, P2, P3, P4, T4 (file này), T56, T8, T9, T10. DECODE khớp driver P3 trên đĩa (chưa có P3 LIMITS); suppressed kiểm trực tiếp, chờ T9; W1 scan 0 ứng viên (P2 chưa nộp lúc chốt).

## §8. Chuỗi / neo

Yên #163: 3 attempt, 0 lượt hợp lệ (median 72/74 ms > bar 60 attempt1/2; attempt3 wedged 15/20 exit=2), P3' GIỮ 82, 0-valid đề xuất +1; bar tickCost GIỮ 60. W1 3 cửa, suppressed đề xuất 179 → 197 (+18), chuỗi 0-vi-phạm đề xuất 0 → 1. DECODE đề xuất GIỮ 303 (scan độc lập 0 ứng viên ngoài P3/daemon T9). Preview.tsx GIỮ 0160a9e2. Boot mở 716b1899 btime 11:35:01Z, reboot 11:43:35Z → 2675acc6, attempt trên boot mới.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa/W1 của T4: poller/monitor khởi trước DECODE; relaunch sau reboot trong DECODE với redirect /dev/null, log đệm bộ nhớ; trong DECODE không ghi snapshot/log postboot; trong W1 chỉ file attempt của chính lane; mọi ghi tay qua gate299 20 marker `|| exit 1` thật cùng lệnh.
- Nộp trước FREEZE: 3 cờ T4-299 nộp ~12:40Z < FREEZE 13:35Z.

---
Batch stage: phase9-round299-t4.txt (LIMITS này + .done).
