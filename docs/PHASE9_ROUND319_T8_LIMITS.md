# PHASE9 ROUND 319 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **NỘP TRƯỚC FREEZE 07:35Z (ALL-T8-319-DONE 06:52:10Z, bootcheck rerun 16/16 xong 07:02:11Z) — Harness verdict ĐẦY ĐỦ 5/5 pha exit=0: webkit 84l10 exit=0 (W1 +1/+1/+1, W2 PASS playhead 30 Δ=1, E4 PASS 4→4 ct cuối 3,667); webkit 85m4 exit=0 (P2 reset xong 4.215 ms, P4 +1/+1/+1 đồng bộ 4,6/10,2/9,1 s, P5 PASS seek kẹt 6 mẫu ~1,2 s); chromium 84l10 exit=0 (W1 +1/+1/+1, W2 PASS 29,967 Δ=0, E4 PASS 6→6 ct 4); chromium 85m4 exit=0 (P2 619 ms, P4 +1/+1/+1, P5 0 mẫu); chromium 86n2 exit=0 (P4 +1/+1/+1, P5 0 mẫu, P6 playhead 30/ct 29,971). O8 T8: GATE-PASS poll1, attempt1 20/21 exit=1 (E0 WebSocket connection refused ×3), attempt2 21/21 exit=0, chromium 21/21 exit=0 — FULL nhưng KHÔNG attempt1 phía T8; T56 đọc đĩa attempt1 21/21 exit=0 FULL, O8 DONE webkit1=0/webkit2=0/chromium=0 — chuỗi O8 đề xuất GIỮ 0 (không FULL attempt1 cả hai lane), parent phán. F-268: 0/9 P4 delta ≠ +1 — đề xuất chuỗi 0 → 1. Đề xuất chuỗi: 84l10-clean 0 → 1; 86n2-clean 59 → 60; stall 85m4 10 → 11 caveat seek kẹt webkit 6 mẫu; F-268 0 → 1; O8 GIỮ 0. Tự khai 1 ứng viên W1 (bootcheck suite chồng đầu cửa W1, §11), parent phán.**
> Đợt mở sched 05:35:51Z 17/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. Boot mở đợt 19478f6c-c7d4-4865-a21f-6e2bf09584f2 (uptime -s 05:09:51Z, btime 1797484191), không reboot quan sát phía T8 tới lúc ghi. Số boot/reboot parent phán. Mọi phán ĐỀ XUẤT, parent FINAL.

## §1. Verdict — ĐO MỚI 319 (parent quyết FINAL)

- **Kit + tiền-DECODE:** kit `round319-t8/` dựng 05:38:52Z từ round318-t8 (26 script, gate inline 48 đường marker 319+318 PASS trước ghi), transform 318→319/317→318/316→317, boot 19478f6c, btime 1797484191, waiter deadline 08:10Z epoch 1797495000, wait-gate 07:35; bash -n + ast.parse + node --check OK. Selfcheck tiền-DECODE 05:39:05Z exit=0, lib 6/6 CO, gst-inspect VANG lúc đó, plugin .so 269, dpkg.log 1.259. Suite ngắn drivergo 5 PASS xong 05:40:05Z — trước marker. Waiter launch 05:40:17Z.
- **Chờ GO:** marker thấy 05:43:47Z (`/tmp/DECODE-MEASURING`); dòng GO bình thường thấy 06:17:50Z, GO thật 06:18:50Z sau 3 poll vắng. Selfcheck post-GO 06:19:01Z exit=0, lib 6/6 CO, gst-inspect CO inspect=1.624, plugin .so 269, dpkg 1.569. Fixtures exit=0 06:19:50Z. Harness launch 06:19:55Z.
- **Harness — verdict đầy đủ 5/5 pha exit=0** (ALL DONE 06:36:58Z webkit 84l10=0/85m4=0/86n2=-1 chromium 84l10=0/85m4=0/86n2=0; phase-gate kiem=17 hold=0 mid-window=0; mọi acquire ≤16 s, không lock-skip):
  - webkit 84l10 **exit=0** (06:20:02–06:23:44Z): W1 **delta +1/+1/+1 PASS**, **W2 PASS playhead cuối 30 Δ=1**, **E4 PASS restart 4→4 ct cuối 3,667** (E4 webkit đo được, PASS — khác lock-skip 318 và FAIL 317).
  - webkit 85m4 **exit=0** (06:24:00–06:27:40Z): P1/P3 PASS, **P2 PASS reset xong 4.215 ms extraEvents=[] (W7 không tái hiện phía webkit)**, P4 **delta +1/+1/+1** (đồng bộ 4,6/10,2/9,1 s), **P5 PASS seek kẹt dài nhất 6 mẫu (~1,2 s)**.
  - chromium 84l10 **exit=0** (06:27:57–06:29:32Z): W1 **delta +1/+1/+1 PASS**, **W2 PASS playhead cuối 29,967 Δ=0**, E4 PASS restart 6→6 ct cuối 4.
  - chromium 85m4 exit=0 (06:29:48–06:32:24Z): P1/P3 PASS, **P2 PASS reset xong 619 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +1/+1/+1** (đồng bộ 0,9/1,1/0,7 s), P5 PASS seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (06:32:40–06:36:57Z): P3 PASS, P4 **delta +1/+1/+1**, **P5 PASS 0 mẫu**, P6 trọn (playhead 30/ct 29,971).
- **O8 T8 FULL attempt2, không FULL attempt1:** pre-o8 gate PASS 06:37:06Z, lock acquired 06:37:13Z, **O8-GATE-PASS poll1 06:37:16Z** (postboot poll-PASS `round319-t56/t5-postboot-poll0-19478f6c.log`, gst_so=269 gst_deb=269 inspect=1.624 dpkg=1.569). **Attempt1 20/21 exit=1** (06:37:16–06:39:02Z; fail duy nhất E0: WebSocket `ws://127.0.0.1:5560/` connection refused ×3), S1 probe exit=0, **attempt2 21/21 exit=0** (06:39:21–06:40:38Z), **chromium 21/21 exit=0** (06:40:38–06:41:44Z), **O8 DONE webkit1=1 webkit2=0 chromium=0**, phase-gate O8 kiem=10 hold=0. **T56-319 O8 đọc đĩa:** O8-GATE-PASS poll1 05:42:15Z cùng poll postboot, **attempt1 21/21 exit=0 05:43:37Z, attempt2 21/21 exit=0, O8 DONE 06:17:44Z webkit1=0 webkit2=0 chromium=0** (`round319-t56/o8-319t56.log`). Không FULL attempt1 cả hai lane (phía T8 attempt1 fail) — **chuỗi O8 đề xuất GIỮ 0, parent phán FINAL.**
- **F-268:** 9 P4 delta đều +1 (webkit 85m4, chromium 85m4, chromium 86n2 mỗi pha +1/+1/+1) — **0/9 delta ≠ +1**. Chuỗi đợt sạch đề xuất **0 → 1**, parent phán.
- **P2 W7:** không tái hiện cả hai engine (webkit reset xong 4.215 ms, chromium 619 ms, extraEvents=[] cả hai).
- **Đề xuất chuỗi:** 84l10-clean **0 → 1** (5/5 verdict, E4 PASS cả hai engine); 86n2-clean **59 → 60**; stall 85m4 **10 → 11** (P5 PASS, seek kẹt webkit 6 mẫu); F-268 **0 → 1 đề xuất**; O8 **GIỮ 0 đề xuất**.
- **Nộp trước FREEZE:** ALL-T8-319-DONE 06:52:10Z, bootcheck rerun 16/16 ghi log 07:02:11Z, cờ ghi trước FREEZE 07:35Z (§12).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-318 §14.2 (m),(q)

- Đợt 318 (parent §14.2): **O8 KHÔNG CHẠY cả hai lane GATE-FAIL, chuỗi O8 2 → 0; harness verdict 4/5 pha webkit 84l10 lock-skip, 84l10-clean GIỮ 0, 86n2-clean 58 → 59, stall 85m4 9 → 10 caveat seek kẹt webkit 2 mẫu, F-268 delta +2 một lần chuỗi 2 → 0; T8 nộp sau FREEZE trước hạn cứng.** (q)-318 bàn giao T8-319: harness/O8 verdict đầy đủ (webkit 84l10 E4) + nộp trước FREEZE — **đạt cả hai phần harness/nộp** (5/5 verdict, E4 webkit PASS, nộp trước FREEZE); O8 verdict đầy đủ nhưng attempt1 phía T8 20/21 nên chuỗi O8 đề xuất GIỮ 0.
- **Boot:** 19478f6c mở đợt (uptime -s 05:09:51Z), toàn bộ kit/GO/harness/O8/suite trên cùng boot, kiểm lại trước nộp. Số boot/reboot parent phán.

## §3. Kit

- Kit `round319-t8/` dựng 05:38:52Z TRƯỚC marker (gate inline 48 đường marker 319+318 `|| exit 1` cùng lệnh) từ round318-t8: 26 script .sh/.py/.mjs, transform 318→319/317→318/316→317, boot 19478f6c, btime 1797484191, waiter deadline 08:10Z epoch 1797495000, wait-gate 07:35; O8 glob 124 dir (round319-t56/t5 + round318-t56/t5 ở cả hai danh sách); bash -n + ast.parse + node --check OK.
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh, trừ ứng viên W1 tự khai §11 (suite đã launch khi gate PASS, marker mở giữa suite).

## §4. POSTBOOT

- Selfcheck tiền-DECODE 05:39:05Z: lib 6/6 CO, gst-inspect VANG, plugin .so 269, dpkg 1.259. Post-GO 06:19:01Z: lib 6/6 CO, gst-inspect CO inspect=1.624, plugin .so 269, dpkg 1.569. O8-GATE T8 PASS poll1 (postboot poll-PASS T56, gst_so=269, inspect=1.624, dpkg=1.569). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker thấy 05:43:47Z, GO bình thường thấy 06:17:50Z, GO thật phía T8 06:18:50Z. T8 0 launch harness/fixtures trong cửa.
- Lock: mọi acquire exit=0 ≤16 s (webkit 84l10 06:20:00–06:20:02Z), không lock-skip đợt này.
- Src lúc harness/O8/nộp: preview.tsx `0160a9e2` không đổi; bundle dist `index-Y0EnfW16.js` 1.863.809 B / `59198dc7` (kiểm 07:02Z, cùng tên/size/md5 bundle 318, không flip).

## §6. O8 — FULL attempt2 phía T8

- T8 gate PASS poll1 → attempt1 20/21 (E0 WebSocket refused ×3) → attempt2 21/21 + chromium 21/21. T56 đọc đĩa attempt1 21/21 FULL. Chuỗi O8 đề xuất GIỮ 0 (không FULL attempt1 cả hai lane), parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit verdict đầy đủ P1–P5 PASS, P5 seek kẹt 6 mẫu (~1,2 s) — tăng so với 2 mẫu đợt 318, vẫn P5 PASS; chromium P5 0 mẫu — đề xuất **10 → 11** kèm caveat.
- 84l10 **0 → 1 đề xuất** (E4 PASS cả hai engine); 86n2 **59 → 60** (P5 0 mẫu, P6 playhead 30/ct 29,971); F-268 **0/9 delta ≠ +1, chuỗi đề xuất 0 → 1**; P2 W7 không tái hiện cả hai engine (4.215/619 ms).

## §8. Bundle + src

- Bundle `index-Y0EnfW16.js` 1.863.809 B / `59198dc7` (không flip từ 318); preview.tsx `0160a9e2` — không đổi.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log (drivergo cũng đã chạy tiền-DECODE 05:40Z 5 PASS). Cửa W1 mở 06:47:58Z giữa suite bootcheck (§11): LOG-HOLD thật 06:48:35–06:52:10Z, log giữ trong biến, không flush trong cửa; bootcheck rerun sau khi W1 vắng 16/16:

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (06:41:50–06:42:44Z; gồm D5 resume) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (06:42:49–06:46:54Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (06:46:59–06:47:10Z; 124 dir, G5b hai danh sách đồng nhất) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (06:47:15–06:47:30Z) |
| test-bootcheck-waiter | lần1 **11 PASS / 0 FAIL / 4 SKIP** exit=2 (06:47:35–06:48:35Z, MARKER-HOLD W1, LOG-HOLD tới 06:52:10Z); rerun **16 PASS / 0 FAIL / 0 SKIP** exit=0 (07:01:01–07:02:11Z, gate PASS trước/sau) |

- Hai lần thử rerun bootcheck bị gate chặn đúng luật (06:52:41Z và 06:57:04Z, W1 hiện, `|| exit 1`, không chạy không ghi). ALL-T8-319-DONE 06:52:10Z boot 19478f6c.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-319 O8 cross-check:** O8-GATE-PASS poll1 05:42:15Z, attempt1 21/21 exit=0 05:43:37Z, attempt2 21/21 exit=0, **O8 DONE 06:17:44Z webkit1=0 webkit2=0 chromium=0** (`round319-t56/o8-319t56.log`). FULL attempt1 phía T56, không FULL attempt1 phía T8 theo số đo, đề xuất chuỗi O8 GIỮ 0, parent phán FINAL. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 05:38:52Z, selfcheck 05:39:05Z, drivergo xong 05:40:05Z, waiter launch 05:40:17Z — tất cả trước marker waiter thấy 05:43:47Z; GO thật 06:18:50Z sau dòng GO bình thường + 3 poll vắng. **0 ứng viên ghi-trong-cửa DECODE phía T8 theo gate log.**
- W1: **1 ứng viên tự khai** — suite test-bootcheck-waiter launch 06:47:35Z sau gate-check PASS 2/2, cửa W1 mở 06:47:58Z (`/tmp/W1-ACTIVE` W1-START attempt1) giữa suite; per-block marker-gate chặn các khối G5/G6/H1/M1 từ 06:48:35Z (SKIP, MARKER-HOLD), log suite giữ trong biến LOG-HOLD 06:48:35–06:52:10Z không flush trong cửa, nhưng các ghi nội bộ của suite trong khoảng 06:47:58–06:48:35Z (trước khối hold đầu tiên) là ứng viên ghi-trong-W1 — **tự khai, parent phán caveat/vi phạm, không tự kết luận**. Harness/O8 phase-gate hold=0 mid-window=0 (trước cửa W1). Hai lần rerun bị gate chặn 06:52:41Z/06:57:04Z không ghi gì; rerun thành công 07:01:01Z gate PASS.
- Mọi launch/ghi còn lại gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round319+318-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 319

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round319-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND319_T8_LIMITS.md` | gate-check PASS ngay trước ghi; TRƯỚC FREEZE 07:35Z |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round319-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND319_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round319-t8.txt` | NUL-delimited, 1 entry |

- Boot nộp: **19478f6c-c7d4-4865-a21f-6e2bf09584f2** (uptime -s 05:09:51Z, btime 1797484191 — cùng boot mở đợt, kiểm trực tiếp lúc ghi).
- Harness **verdict đầy đủ 5/5 pha exit=0, E4 webkit PASS**; O8 **FULL attempt2 phía T8 (attempt1 20/21), FULL attempt1 phía T56 đọc đĩa**; **F-268 0/9; P2 W7 không tái hiện cả hai engine; waiter MARKER GO giữ; 1 ứng viên W1 tự khai.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND319_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round319-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **E4 webkit PASS trở lại** (4→4, ct 3,667) sau FAIL 317 + lock-skip 318 — 84l10-clean đề xuất 0 → 1, parent phán.
- **O8 attempt1 phía T8 20/21** vì E0 WebSocket connection refused ×3 (vite ws 127.0.0.1:5560), attempt2 21/21 sạch — FULL nhưng chuỗi O8 đề xuất GIỮ 0 vì không FULL attempt1 cả hai lane (T56 attempt1 FULL đọc đĩa).
- **Seek kẹt webkit 85m4 P5 tăng 6 mẫu (~1,2 s)** so với 2 mẫu đợt 318, P5 vẫn PASS — stall đề xuất 10 → 11 kèm caveat; P4 đồng bộ webkit chậm 4,6/10,2/9,1 s, P2 reset webkit xong 4.215 ms (chậm hơn chromium 619 ms, extraEvents=[] cả hai).
- **Cửa W1 mở giữa suite bootcheck** (launch gate PASS 06:47:35Z, W1-START 06:47:58Z): per-block MARKER-HOLD + LOG-HOLD hoạt động đúng (11 PASS/4 SKIP, log không flush trong cửa), rerun 16/16 sau khi vắng; ứng viên ghi nội bộ 06:47:58–06:48:35Z tự khai §11, parent phán.
- **Nộp trước FREEZE** (ALL DONE 06:52:10Z, FREEZE 07:35Z) — sửa được lỗi nộp muộn đợt 318.
- Tên đường scratch giữ hậu tố `t8-295-run`/`t8-303-drivergo-test` trong log như các đợt trước — chỉ là tên, nội dung/thời gian thuộc đợt 319/boot ghi rõ trong log.
