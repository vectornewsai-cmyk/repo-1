# PHASE9 ROUND 315 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT TRƯỚC FREEZE 19:35Z — Harness 5/5 exit=0, verdict đầy đủ 5/5 pha trên boot 54ee29a0 (webkit 84l10 exit=0 W1 +1×3, W2 PASS playhead 30 Δ=0, E4 PASS 3→3; webkit 85m4 P2 reset 1.308 ms, P4 +1/+1/+1, P5 PASS seek kẹt 16 mẫu ~3,2 s; chromium 84l10 exit=0 W1 +1×3, W2 PASS 29,9 Δ=0, E4 PASS 6→6; chromium 85m4 P2 621 ms, P4 +1/+2/+1, P5 0 mẫu; chromium 86n2 P4 +1/+1/+1, P5 0 mẫu, P6 trọn playhead 30/ct 30), O8 phía T8 KHÔNG FULL attempt1 (attempt1 20/21 exit=1 FAIL E0 WebSocket refused ×3, attempt2 21/21, Chromium 21/21, gate poll-PASS (iii) poll=1 thật); T56-315 đọc đĩa attempt1+attempt2+Chromium 21/21 (attempt1 chạy 17:41:33–17:43:15Z, chồng thời điểm marker DECODE phía T8 thấy 17:42:05Z — đối chiếu để parent phán). F-268 TÁI HIỆN 1/9 (chromium 85m4 P4-lần2 +2), P2 W7 không tái hiện cả hai engine. Đề xuất parent: 84l10-clean 0 → 1; 86n2-clean 55 → 56; stall 85m4 6 → 7 kèm caveat seek kẹt webkit 16 mẫu; F-268 chuỗi đợt sạch GIỮ 0; O8 chuỗi 4 → 0 (T8 attempt1 không FULL).**
> Đợt mở sched 17:35:51Z 16/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. T8 nộp đủ 3 cờ TRƯỚC FREEZE. Boot 54ee29a0-2f49-45cc-993f-fd5ec29f3704 (uptime -s 17:34:16Z, btime 1797442456) suốt đợt phía T8, kiểm lại trước nộp. Số boot/reboot parent phán.

## §1. Verdict — ĐO MỚI 315 (parent quyết FINAL)

- **Kit dựng sớm + suite tiền-DECODE chỉ suite ngắn:** kit `round315-t8/` dựng 17:38:56Z từ round314-t8 (26 file script, gate inline PASS trước ghi), syntax OK (bash -n + ast.parse + node --check). Selfcheck tiền-DECODE 17:39:19Z exit=0, lib 6/6 CÓ, gst .so 269 nhưng gst-inspect VẮNG, dpkg.log 1.379; suite ngắn drivergo 5 PASS xong 17:40:26Z — cả hai xong TRƯỚC marker (waiter thấy marker 17:42:05Z). Gate/marker-gate/phase-gate kiểm đường marker round315 + round314 (t4/p3, -ACTIVE/-MEASURING).
- **Chờ GO đúng luật:** waiter start 17:40:35Z; marker thấy 17:42:05Z (`/tmp/DECODE-MEASURING`); dòng GO bình thường thấy 18:18:37Z, waiter GO 18:19:37Z sau 3 poll vắng, gate PASS, selfcheck/fixtures exit=0, harness launch 18:20:40Z trên boot 54ee29a0.
- **Harness — 5/5 exit=0, verdict đầy đủ 5/5 pha** (18:20:40–18:37:09Z, boot 54ee29a0; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 84l10=0/85m4=0/86n2=-1 chromium 84l10=0/85m4=0/86n2=0):
  - webkit 84l10 **exit=0** (18:21:00–18:23:59Z): W1 **delta +1×3 PASS**, **W2 PASS playhead cuối 30 Δ=0**, E4 PASS restart 3→3, live_diags=0.
  - webkit 85m4 **exit=0, CÓ verdict — không lock-skip** (acquire 18:24:00–18:24:15Z, chạy 18:24:15–18:28:26Z): P1/P3 PASS, **P2 PASS reset 1.308 ms extraEvents=[] (W7 không tái hiện phía webkit)**, P4 **delta +1/+1/+1** (đồng bộ 17,4/13,0/14,4 s), **P5 PASS seek kẹt dài nhất 16 mẫu (~3,2 s)**.
  - chromium 84l10 **exit=0** (18:28:42–18:30:06Z): W1 **delta +1×3 PASS**, **W2 PASS playhead cuối 29,9 Δ=0**, E4 PASS restart 6→6.
  - chromium 85m4 exit=0 (18:30:22–18:32:47Z): P1/P3 PASS, **P2 PASS reset 621 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +1/+2/+1**, P5 PASS seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (18:33:03–18:37:09Z): P3 PASS, P4 **delta +1/+1/+1**, **P5 PASS 0 mẫu**, P6 trọn (playhead 30/ct 30).
- **O8 phía T8 KHÔNG FULL attempt1, gate poll-PASS (iii) thật:** T8 pre-o8 gate PASS 18:37:18Z, lock acquired 18:37:25Z; **O8-GATE poll=1 PASS qua poll-PASS (iii)** (`round315-t56/t5-postboot-poll0-54ee29a0.log`) **gst_so=269 gst_deb=269 inspect=1624 dpkg=1569**. WebKit attempt1 **20/21 exit=1** (18:37:27–18:39:14Z; FAIL duy nhất E0 18:39:12Z: WebSocket `ws://127.0.0.1:5560/` connection refused ×3), S1 probe exit=0 18:39:31Z, attempt2 **21/21 exit=0** (18:39:31–18:40:54Z), Chromium **21/21 exit=0** (18:40:55–18:42:00Z); O8 DONE 18:42:00Z webkit1=1 webkit2=0 chromium=0, phase-gate O8 kiem=10 hold=0 mid-window=0. Driver O8-EXIT=0 dù attempt1 exit=1 — ghi rõ, không giấu. **T56-315 O8 attempt1 21/21 + attempt2 21/21 + Chromium 21/21, gate poll=1 poll-PASS (iii) 17:41:33Z gst_so=269 inspect=1624 dpkg=1569, DONE 18:20:56Z (đọc đĩa `round315-t56/o8-315t56.log`); attempt1 T56 chạy 17:41:33–17:43:15Z chồng thời điểm marker DECODE phía T8 thấy 17:42:05Z và có dòng flush TIMEOUT — T56 tự khai/parent phán, T8 chỉ đối chiếu. Vì T8 attempt1 không FULL, đề xuất chuỗi O8 4 → 0, parent phán FINAL.**
- **F-268 TÁI HIỆN 1/9:** P4 delta +2 ở chromium 85m4 P4-lần2; 8/9 còn lại delta +1. Chuỗi đợt sạch đề xuất **GIỮ 0**, parent phán.
- **P2 W7:** không tái hiện cả hai engine (webkit 1.308 ms, chromium 621 ms, extraEvents=[] cả hai).
- **Đề xuất chuỗi:** 84l10-clean **0 → 1** (cả hai engine exit=0, W1/W2/E4 PASS trọn); 86n2-clean **55 → 56**; stall 85m4 **6 → 7** (P5 PASS, seek kẹt webkit 16 mẫu ~3,2 s); F-268 **GIỮ 0**; O8 **4 → 0**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-314 §14.2 (m),(q)

- Đợt 314 (parent §14.2 (m)): O8 FULL attempt1 cả hai lane gate poll-PASS thật, chuỗi O8 3 → 4; harness 4/5 exit=0 verdict 5/5 (webkit 84l10 exit=1), **84l10-clean GIỮ 0, 86n2-clean 54 → 55, stall 85m4 5 → 6 caveat seek kẹt 6 mẫu, F-268 tái hiện 2/9 chuỗi đợt sạch GIỮ 0, W7 không tái hiện cả hai engine**. (q)-314 bàn giao T8-315: harness/O8 verdict đầy đủ + nộp trước FREEZE — harness ĐẠT trọn 5/5, O8 verdict đầy đủ nhưng T8 attempt1 20/21, nộp trước FREEZE.
- **Boot:** 54ee29a0 mở đợt (uptime -s 17:34:16Z, btime 1797442456), kit/selfcheck/drivergo/waiter/GO/harness/O8/suite/nộp trên cùng boot, kiểm lại trước nộp. Số boot/reboot parent phán.

## §3. Kit

- Kit `round315-t8/` dựng 17:38:56Z TRƯỚC marker (gate inline mọi đường marker 315+314 `|| exit 1` cùng lệnh) từ round314-t8: 26 script .sh/.py/.mjs, transform 314→315/313→314, marker/waiter đường round315 + round314, boot 54ee29a0, btime 1797442456, waiter deadline 20:10Z epoch 1797451800, wait-gate 19:35; vá phase-gate bổ sung đường `$G_PHASE/round315-t4/p3` (bản 314 chỉ có round313 ở danh sách G_PHASE — ghi rõ); O8 glob 124 dir (round315-t56/t5 + round314-t56/t5 ở cả hai danh sách, round313/312-t56/t5 không còn trong danh sách sau transform thay thế — ghi rõ, không giấu); bash -n + ast.parse + node --check OK.
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh.

## §4. POSTBOOT

- Selfcheck tiền-DECODE 17:39:19Z exit=0: lib 6/6 CÓ, gst .so 269, gst-inspect VẮNG, dpkg.log 1.379. Selfcheck post-GO 18:19:49Z exit=0: lib 6/6 CÓ, gst-inspect 1624, plugin .so 269, dpkg.log 1569, gst-plugin-scanner VẮNG. O8 gate T8 poll=1 poll-PASS (iii) gst_so=269 inspect=1624 dpkg=1569 lúc 18:37:27Z; T56 gate poll=1 poll-PASS (iii) cùng số lúc 17:41:33Z (đọc đĩa). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker thấy 17:42:05Z, dòng GO bình thường thấy 18:18:37Z, GO thật 18:19:37Z. T8 0 launch harness/fixtures trong cửa.
- Lock: mọi pha acquire ≤16 s, 0 lock-skip; O8 T8 acquired 18:37:25Z.
- Src lúc O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-Y0EnfW16.js` 1.863.809 B (mtime 17:39:32Z, cùng bundle 314, không flip).

## §6. O8 — T8 không FULL attempt1, T56 FULL theo đĩa

- T8 gate **poll-PASS (iii) poll=1** gst_so=269 inspect=1624 dpkg=1569; WebKit attempt1 **20/21 exit=1** (FAIL E0 WebSocket refused ×3), attempt2 **21/21**, Chromium **21/21**, DONE 18:42:00Z. T56-315 gate **poll-PASS (iii) poll=1** cùng số; attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 18:20:56Z (attempt1 17:41:33–17:43:15Z chồng marker DECODE phía T8 — đối chiếu §1/§10). Chuỗi O8 đề xuất 4 → 0 vì T8 attempt1 không FULL, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit verdict đầy đủ P1–P5 PASS, P5 seek kẹt 16 mẫu (~3,2 s), chromium P5 0 mẫu — đề xuất **6 → 7** kèm caveat.
- 84l10 **0 → 1 đề xuất** (cả hai engine exit=0 trọn); 86n2 **55 → 56** (P5 0 mẫu, P6 trọn); F-268 **tái hiện 1/9, chuỗi đề xuất GIỮ 0**; P2 W7 không tái hiện cả hai engine (1.308/621 ms).

## §8. Bundle + src

- Bundle `index-Y0EnfW16.js` 1.863.809 B (không flip từ 314, mtime 17:39:32Z trước marker phía T8 thấy 17:42:05Z); preview.tsx `0160a9e2` — không đổi.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log (drivergo cũng đã chạy tiền-DECODE 17:39Z 5 PASS). Cửa W1 mở giữa suite waiter-glob (marker-hold 18:46:05Z, LOG-HOLD tới 18:50:10Z) và giữa lần chạy lại (LOG-HOLD 18:57:01–19:01:06Z) — log giữ, khối bị chặn/skip ghi rõ, chạy lại sau khi cửa đóng:

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (18:42:06–18:42:59Z; gồm D5 resume) |
| test-waiter-glob | lần 1 **20 PASS / 0 FAIL / 1 SKIP** exit=2 (18:43:04–18:46:05Z, W8c SKIP marker-hold W1, LOG-HOLD tới 18:50:10Z) → chạy lại **21 PASS / 0 FAIL / 0 SKIP** exit=0 (launch 18:53:01Z, LOG-HOLD 18:57:01–19:01:06Z khi W1 mở lại giữa chừng) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (18:50:15–18:50:26Z; 124 dir, G5b hai danh sách đồng nhất) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (18:50:32–18:50:46Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (18:50:51–18:52:02Z; EXPECT-BOOT-LIVE từ run-after-go) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log. ALL-T8-315 suite xong 18:52:02Z; suite chạy lại xong 19:01:06Z, ghi rõ từng lần, không giấu lần bị chặn/skip.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-315 O8 cross-check:** attempt1 21/21 (17:41:33–17:43:15Z) + attempt2 21/21 (18:18:19–18:19:28Z) + Chromium 21/21 (18:19:28–18:20:56Z), DONE 18:20:56Z, gate poll=1 poll-PASS (iii) 17:41:33Z gst_so=269 inspect=1624 dpkg=1569 (`round315-t56/o8-315t56.log`); log có dòng flush TIMEOUT sau attempt1. Attempt1 T56 chồng thời điểm marker DECODE phía T8 thấy 17:42:05Z — ghi đối chiếu, T56 tự khai ứng viên của mình, parent phán. T8 attempt1 20/21 nên không FULL cả hai lane, đề xuất chuỗi 4 → 0. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 17:38:56Z, selfcheck 17:39:19Z, drivergo xong 17:40:26Z, waiter launch 17:40:35Z — tất cả trước marker waiter thấy 17:42:05Z; GO thật 18:19:37Z sau dòng GO bình thường + 3 poll vắng. **0 ứng viên ghi-trong-cửa DECODE phía T8 theo gate log** (chỉ suite ngắn tiền-DECODE; log waiter giữ ở session buffer, không ghi file trong cửa).
- W1: cửa W1 mở giữa suite waiter-glob (marker-hold 18:46:05Z, đóng trước 18:50:10Z), mở lại giữa lần chạy lại (LOG-HOLD 18:57:01–19:01:06Z), và mở lần ba lúc ghi LIMITS (marker-hold 19:02:21Z, gate FAIL đúng luật, KHÔNG ghi; ghi lại sau khi cửa đóng trước 19:06:11Z). **Tự khai ứng viên ghi-trong-W1 để parent phán:** (1) test-waiter-glob lần 1 chạy 18:43:04–18:46:05Z, ghi nội bộ của suite trước thời điểm marker-hold 18:46:05Z không xác định được thời điểm mở cửa chính xác từ phía T8 — khối W8c sau hold SKIP không ghi; (2) lần chạy lại launch 18:53:01Z gate PASS, W1 mở lại trong lúc suite chạy (LOG-HOLD từ 18:57:01Z), ghi nội bộ của suite trong khoảng đó là ứng viên. Ngoài hai ứng viên tự khai này: mọi log suite LOG-HOLD không flush trong cửa, lần ghi LIMITS 19:02:21Z bị gate chặn không ghi, phase-gate harness kiem=17 hold=0 mid-window=0, O8 kiem=10 hold=0 mid-window=0.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round315+314-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 315

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round315-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND315_T8_LIMITS.md` | gate-check PASS ngay trước ghi; TRƯỚC FREEZE |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round315-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND315_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round315-t8.txt` | NUL-delimited, 1 entry |

- Boot kit/tiền-DECODE/GO/harness/O8/suite/nộp phía T8: **54ee29a0** suốt đợt; kiểm lại trước `.done`.
- Harness **5/5 exit=0, verdict đầy đủ 5/5 pha**; O8 **attempt1 20/21 exit=1 + attempt2 21/21 + Chromium 21/21, gate poll-PASS (iii) phía T8 (T56 FULL theo đĩa)**; **F-268 tái hiện 1/9; P2 W7 không tái hiện cả hai engine; waiter MARKER GO giữ.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND315_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round315-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **O8 T8 attempt1 20/21 exit=1** (FAIL E0 WebSocket `ws://127.0.0.1:5560/` connection refused ×3 ở 18:39:12Z, cuối attempt1) dù attempt2 + Chromium 21/21 và gate poll-PASS thật — chuỗi O8 đề xuất 4 → 0. Không chạy lại attempt1 ngoài attempt2 xác nhận sẵn của driver (giữ số đo thật, parent phán).
- **Harness 5/5 exit=0** sau đợt 314 webkit 84l10 exit=1 — 84l10-clean đề xuất 0 → 1.
- **F-268 tái hiện 1/9** (chromium 85m4 P4-lần2 +2) sau đợt 314 tái hiện 2/9 — chuỗi đề xuất GIỮ 0.
- **Seek kẹt webkit 85m4 P5 tăng 16 mẫu (~3,2 s)** so với 6 mẫu đợt 314, P5 vẫn PASS — stall đề xuất 6 → 7 kèm caveat, parent phán.
- **Ba cửa W1** (waiter-glob lần 1 + lần chạy lại + lúc ghi LIMITS bị gate chặn) — LOG-HOLD/SKIP/gate-block hoạt động đúng, suite chạy lại trọn 21/0; hai ứng viên ghi-trong-W1 tự khai ở §11 để parent phán.
- **P2 W7 không tái hiện cả hai engine** (webkit 1.308 ms, chromium 621 ms).
- Tên đường scratch giữ hậu tố `t8-295-run`/`t8-303-drivergo-test` trong log như các đợt trước — chỉ là tên, nội dung/thời gian thuộc đợt 315/boot ghi rõ trong log.
