# PHASE9 ROUND 318 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **NỘP SAU FREEZE 04:35Z, TRƯỚC HẠN CỨNG 05:35Z (ALL-T8-318-DONE 05:15:24Z) — Harness verdict KHÔNG đầy đủ 4/5 pha có verdict, 4/4 pha chạy exit=0: webkit 84l10 LOCK-SKIP (acquire exit=1 sau 900 s, T56 giữ vite lock trong O8-GATE poll; E4 webkit KHÔNG đo được đợt này); webkit 85m4 exit=0 (P2 reset 862 ms, P4 +1/+1/+1 đồng bộ 2,5/1,3/6,3 s, P5 PASS seek kẹt 2 mẫu ~0,4 s); chromium 84l10 exit=0 (W1 +2/+1/+1 — lần1 +2 artifact ghi đè ended, W2 PASS playhead 29,9 Δ=0, E4 PASS 6→6 ct cuối 3,983); chromium 85m4 exit=0 (P2 522 ms, P4 +1/+2/+1, P5 0 mẫu); chromium 86n2 exit=0 (P4 +1/+1/+1, P5 0 mẫu, P6 trọn 30/30). O8 KHÔNG CHẠY cả hai lane: T8 O8-GATE-FAIL 05:08:22Z sau 45 poll (postboot=0, inspect 0→1.315, dpkg 640→1.736), T56 O8-GATE-FAIL 04:12:23Z (đọc đĩa) — chuỗi O8 đề xuất 2 → 0 (không FULL), parent phán. F-268: P4 delta +2 một lần (chromium 85m4 lần2) trên 9 P4 — đề xuất chuỗi đợt sạch 2 → 0, parent phán. Đề xuất chuỗi: 84l10-clean GIỮ 0 (webkit không verdict, không tăng); 86n2-clean 58 → 59; stall 85m4 9 → 10 caveat seek kẹt webkit 2 mẫu; F-268 2 → 0 đề xuất; O8 2 → 0 đề xuất.**
> Đợt mở sched 02:35:51Z 17/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. Boot mở đợt 96442d6f-563f-4777-9c6f-134b5e2c1318 (uptime -s 02:30:51Z, btime 1797474651); **reboot giữa đợt sang boot 06009125-8309-4163-aca1-a1bde15ff1ed (uptime -s 03:25:24Z, btime 1797477924)** — harness attempt1 trên boot cũ bị giết ở webkit 84l10 lock-acquire, resume trên boot mới. Số boot/reboot parent phán. Mọi phán ĐỀ XUẤT, parent FINAL.

## §1. Verdict — ĐO MỚI 318 (parent quyết FINAL)

- **Kit + tiền-DECODE:** kit `round318-t8/` dựng 02:38:05Z từ round317-t8 (26 script, gate inline PASS trước ghi), transform 317→318/316→317/315→316, boot 96442d6f, btime 1797474651, waiter deadline 05:10Z epoch 1797484200, wait-gate 04:35; bash -n + ast.parse + node --check OK. Selfcheck tiền-DECODE 02:38:17Z exit=0 nhưng lib 6/6 THIEU, gst-inspect VANG, plugin .so 0, dpkg.log 2 (replay boot mở đợt chưa xong). Suite ngắn drivergo 5 PASS xong 02:39:18Z — trước marker.
- **Chờ GO + reboot:** waiter launch 02:39:28Z; marker thấy 02:41:58Z (`/tmp/DECODE-MEASURING`), vắng tạm 1 poll 02:44:58Z go_line=0 (không GO sớm); dòng GO bình thường thấy 03:13:00Z (driver-318.log: GO bình thường 03:12:44 + trap GO cùng lúc), GO thật 03:14:00Z sau 3 poll vắng. Selfcheck post-GO 03:14:10Z exit=0, lib vẫn THIEU/gst VANG/dpkg 2. Fixtures exit=0 03:14:55Z. Harness attempt1 launch 03:15:00Z, webkit 84l10 lock-acquire 03:15:05Z — **không tiến triển tới reboot ~03:25:24Z sang boot 06009125** (vite lock do T56 giữ trong O8-GATE poll trên cả hai boot). Resume 03:27:11Z gate PASS, GO lại 03:28:11Z (dòng GO bình thường đã có + 3 poll vắng), selfcheck/fixtures exit=0, harness resume launch 03:29:32Z trên boot 06009125.
- **Harness — verdict 4/5 pha, 4/4 pha chạy exit=0** (ALL DONE 04:22:57Z webkit 84l10=1/85m4=0/86n2=-1 chromium 84l10=0/85m4=0/86n2=0; phase-gate kiem=15 hold=0 mid-window=0):
  - webkit 84l10 **LOCK-SKIP**: acquire 03:29:36–03:44:36Z exit=1 (900 s, T56 giữ lock) — **không verdict, E4 webkit không đo được** (không phải E4 FAIL đo được).
  - webkit 85m4 **exit=0** (acquire fail 03:44:37–03:59:39Z, retry acquire exit=0 04:12:24Z ngay sau T56 O8-GATE-FAIL nhả lock, chạy 04:12:24–04:14:56Z): P1/P3 PASS, **P2 PASS reset 862 ms extraEvents=[] (W7 không tái hiện phía webkit)**, P4 **delta +1/+1/+1** (đồng bộ 2,5/1,3/6,3 s), **P5 PASS seek kẹt dài nhất 2 mẫu (~0,4 s)**.
  - chromium 84l10 **exit=0** (04:15:11–04:16:22Z): W1 **delta +2/+1/+1 PASS** (lần1 +2 gồm bắn lặp do ghi đè ended còn bật — artifact test ghi trong log), **W2 PASS playhead cuối 29,9 Δ=0**, E4 PASS restart 6→6 ct cuối 3,983.
  - chromium 85m4 exit=0 (04:16:37–04:18:49Z): P1/P3 PASS, **P2 PASS reset 522 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +1/+2/+1** (đồng bộ 0,5/1,0/0,5 s), P5 PASS seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (04:19:04–04:22:57Z): P3 PASS, P4 **delta +1/+1/+1**, **P5 PASS 0 mẫu**, P6 trọn (playhead 30/ct 30).
- **O8 KHÔNG CHẠY cả hai lane (GATE-FAIL, không phải FAIL sản phẩm):** T8 pre-o8 gate PASS 04:23:05Z, lock acquired 04:23:12Z, **O8-GATE poll 45 lần 04:23:13–05:07:22Z postboot=0 suốt** (gst_so=269 gst_deb=269, inspect 0 → 1.315 từ poll26, dpkg 640 → 1.736), **O8-GATE-FAIL 05:08:22Z exit=4, O8 DONE webkit1=GATE-FAIL webkit2=GATE-FAIL chromium=GATE-FAIL**. Điều kiện thay thế chuẩn không thỏa vì webkit 84l10=1 (lock-skip) nên harness không 5/5 exit=0 trên boot này; poll POSTBOOT của T56 cho boot 06009125 là CHUA DU (thiếu libavif.so.16, đọc đĩa `round318-t56/t5-postboot-poll0-06009125.log`). **T56-318 O8 cũng GATE-FAIL 04:12:23Z** sau 45 poll postboot=0 inspect=0 dpkg=640 (đọc đĩa `round318-t56/o8-318t56.log`; spawn1 trên boot cũ cũng poll tới reboot). **Chuỗi O8 đề xuất 2 → 0, parent phán FINAL.**
- **F-268:** 9 P4 delta: webkit 85m4 +1/+1/+1, chromium 85m4 +1/**+2**/+1, chromium 86n2 +1/+1/+1 — **1/9 delta ≠ +1 (chromium 85m4 lần2 +2)**. Chuỗi đợt sạch đề xuất **2 → 0**, parent phán.
- **P2 W7:** không tái hiện cả hai engine (webkit 862 ms, chromium 522 ms, extraEvents=[] cả hai).
- **Đề xuất chuỗi:** 84l10-clean **GIỮ 0** (webkit lock-skip không verdict — không tăng, đã ở 0 từ 317); 86n2-clean **58 → 59**; stall 85m4 **9 → 10** (P5 PASS, seek kẹt webkit 2 mẫu); F-268 **2 → 0 đề xuất**; O8 **2 → 0 đề xuất**.
- **Nộp sau FREEZE:** ALL-T8-318-DONE 05:15:24Z — sau FREEZE 04:35Z do reboot giữa đợt + T56 giữ vite lock 03:26:56–04:12:23Z trong O8-GATE poll + O8-GATE poll 45 phút phía T8; trước hạn cứng 05:35Z. Parent phán.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-317 §14.2 (m),(q)

- Đợt 317 (parent §14.2): O8 FULL attempt1 cả hai lane chuỗi 1 → 2; harness verdict 5/5 nhưng 4/5 exit=0, **webkit 84l10 E4 FAIL, 84l10-clean 2 → 0, 86n2-clean 57 → 58, stall 85m4 8 → 9 caveat seek kẹt 7 mẫu, F-268 không tái hiện 0/9 chuỗi đợt sạch 1 → 2, W7 không tái hiện cả hai engine**. (q)-317 bàn giao T8-318: harness/O8 verdict đầy đủ (webkit 84l10 E4) + nộp trước FREEZE — **không đạt cả hai**: webkit 84l10 lock-skip không verdict E4, O8 GATE-FAIL cả hai lane, nộp sau FREEZE trước hạn cứng (lý do §1/§14).
- **Boot:** 96442d6f mở đợt, reboot giữa đợt sang 06009125 (03:25:24Z); kit/GO trên boot cũ, harness verdict/O8/suite trên boot mới, kiểm lại trước nộp. Số boot/reboot parent phán.

## §3. Kit

- Kit `round318-t8/` dựng 02:38:05Z TRƯỚC marker (gate inline mọi đường marker 318+317 `|| exit 1` cùng lệnh) từ round317-t8: 26 script .sh/.py/.mjs, transform 317→318/316→317/315→316, boot 96442d6f, btime 1797474651, waiter deadline 05:10Z epoch 1797484200, wait-gate 04:35; O8 glob 124 dir (round318-t56/t5 + round317-t56/t5 ở cả hai danh sách); bash -n + ast.parse + node --check OK. Resume sau reboot dùng EXPECT_BOOT live (06009125) do run-after-go tự đặt.
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh.

## §4. POSTBOOT

- Selfcheck tiền-DECODE 02:38:17Z + post-GO boot cũ 03:14:10Z + post-GO boot mới 03:28:23Z: cả ba exit=0 nhưng lib 6/6 THIEU, gst-inspect VANG, plugin .so 0, dpkg.log 2 — replay chưa xong ở cả ba thời điểm. O8-GATE T8 poll45 postboot=0, inspect 0→1.315, dpkg 640→1.736, gst_so=269 (debroot). Poll POSTBOOT T56 boot 06009125 CHUA DU (thiếu libavif.so.16). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker thấy 02:41:58Z, vắng tạm 1 poll 02:44:58Z, GO bình thường 03:12:44Z (driver log), GO thật phía T8 03:14:00Z; resume GO lại 03:28:11Z. T8 0 launch harness/fixtures trong cửa.
- Lock: webkit 84l10 acquire timeout 900 s lock-skip; webkit 85m4 acquire timeout + retry thành công 04:12:24Z; chromium acquire ≤15 s. T56 giữ vite lock 03:26:56–04:12:23Z (owner file đọc đĩa) trong O8-GATE poll của T56.
- Src lúc harness/O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-Y0EnfW16.js` 1.863.809 B / `59198dc7` (kiểm 04:25Z, cùng tên/size/md5 bundle 317, không flip).

## §6. O8 — GATE-FAIL cả hai lane

- T8 gate poll45 postboot=0 → GATE-FAIL 05:08:22Z exit=4, không attempt nào chạy. T56 gate poll45 postboot=0 → GATE-FAIL 04:12:23Z (đọc đĩa). Chuỗi O8 đề xuất 2 → 0, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit verdict đầy đủ P1–P5 PASS, P5 seek kẹt 2 mẫu (~0,4 s), chromium P5 0 mẫu — đề xuất **9 → 10** kèm caveat.
- 84l10 **GIỮ 0 đề xuất** (webkit lock-skip, chromium trọn); 86n2 **58 → 59** (P5 0 mẫu, P6 trọn); F-268 **1/9 delta +2, chuỗi đề xuất 2 → 0**; P2 W7 không tái hiện cả hai engine (862/522 ms).

## §8. Bundle + src

- Bundle `index-Y0EnfW16.js` 1.863.809 B / `59198dc7` (không flip từ 317); preview.tsx `0160a9e2` — không đổi.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log (drivergo cũng đã chạy tiền-DECODE 02:39Z 5 PASS). Không cửa W1/DECODE nào mở giữa suite (0 LOG-HOLD thật; MARKER-HOLD duy nhất là khối test M1 giả lập):

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (05:08:28–05:09:22Z; gồm D5 resume) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (05:09:27–05:13:32Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (05:13:37–05:13:48Z; 124 dir, G5b hai danh sách đồng nhất) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (05:13:53–05:14:08Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (05:14:13–05:15:24Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log. ALL-T8-318-DONE 05:15:24Z boot 06009125.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-318 O8 cross-check:** spawn1 boot 96442d6f O8-GATE poll tới reboot; spawn2 boot 06009125 lock acquired 03:26:56Z, poll45 postboot=0 inspect=0 dpkg=640, **GATE-FAIL 04:12:23Z, O8 DONE webkit1=GATE-FAIL webkit2=GATE-FAIL chromium=GATE-FAIL** (`round318-t56/o8-318t56.log`). Không FULL cả hai lane theo số đo, đề xuất chuỗi 2 → 0, parent phán FINAL. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 02:38:05Z, selfcheck 02:38:17Z, drivergo xong 02:39:18Z, waiter launch 02:39:28Z — tất cả trước marker waiter thấy 02:41:58Z; GO thật 03:14:00Z sau dòng GO bình thường + 3 poll vắng; resume sau reboot gate PASS trước mọi ghi. **0 ứng viên ghi-trong-cửa DECODE phía T8 theo gate log.**
- W1: **0 cửa W1 quan sát phía T8 trong harness/O8/suite** (phase-gate harness kiem=15 hold=0 mid-window=0, suite 0 LOG-HOLD thật). **0 ứng viên ghi-trong-W1 tự khai.**
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round318+317-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 318

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round318-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND318_T8_LIMITS.md` | gate-check PASS ngay trước ghi; SAU FREEZE, trước hạn cứng |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round318-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND318_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round318-t8.txt` | NUL-delimited, 1 entry |

- Boot nộp: **c2ecdc04-8ed2-44c7-9b4f-60daebfcf649** (uptime -s 05:17:19Z, btime 1797484639 — reboot nữa sau ALL-T8-318-DONE 05:15:24Z trên boot 06009125, trước khi ghi LIMITS/.done 05:19:33–05:19:38Z; boot mở đợt 96442d6f, reboot giữa đợt sang 06009125); kiểm trực tiếp lúc ghi.
- Harness **verdict 4/5 pha (webkit 84l10 lock-skip), 4/4 pha chạy exit=0**; O8 **GATE-FAIL cả hai lane**; **F-268 1/9 delta +2; P2 W7 không tái hiện cả hai engine; waiter MARKER GO giữ.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND318_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round318-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Reboot giữa đợt** 96442d6f → 06009125 (03:25:24Z) giết harness attempt1 ở webkit 84l10 lock-acquire; resume thành công trên boot mới với EXPECT_BOOT live.
- **Webkit 84l10 lock-skip** vì T56 giữ vite lock suốt O8-GATE poll 45 phút của T56 (03:26:56–04:12:23Z) — E4 webkit đợt 317 FAIL không được đo lại đợt này; 84l10-clean giữ 0, không kết luận E4.
- **O8 GATE-FAIL cả hai lane** vì POSTBOOT boot mới không đạt DU DIEU KIEN trong 45 phút poll (thiếu libavif.so.16 theo poll T56; inspect chỉ 1.315 so với 1.624 đợt 317) và điều kiện thay thế chuẩn chết theo webkit 84l10 lock-skip — chuỗi O8 đề xuất 2 → 0, parent phán (không phải FAIL sản phẩm).
- **F-268 delta +2 một lần** (chromium 85m4 P4-lần2) sau 2 đợt 0/9 — chuỗi đề xuất 2 → 0, parent phán; chromium 84l10 W1-lần1 +2 là artifact ghi đè ended ghi trong log, không tính P4.
- **Seek kẹt webkit 85m4 P5 giảm 2 mẫu (~0,4 s)** so với 7 mẫu đợt 317, P5 PASS — stall đề xuất 9 → 10 kèm caveat.
- **Nộp sau FREEZE** (ALL DONE 05:15:24Z, FREEZE 04:35Z) do reboot + lock + O8-GATE poll; trước hạn cứng 05:35Z. **Reboot thứ hai sau ALL DONE** sang c2ecdc04 (05:17:19Z) trước khi ghi cờ 05:19Z — số đo không đổi, parent phán số boot/reboot.
- Tên đường scratch giữ hậu tố `t8-295-run`/`t8-303-drivergo-test` trong log như các đợt trước — chỉ là tên, nội dung/thời gian thuộc đợt 318/boot ghi rõ trong log.
