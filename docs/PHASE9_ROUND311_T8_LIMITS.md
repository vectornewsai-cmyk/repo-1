# PHASE9 ROUND 311 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT TRƯỚC FREEZE 07:35Z — Harness 5/5 exit=0 verdict đầy đủ cả 5 pha trên boot resume 9fa6ae32 (webkit 84l10 W2 PASS playhead 30 Δ=0 E4 PASS; webkit 85m4 P2 reset 1.202 ms P4 +1/+1/+1 P5 PASS seek kẹt 6 mẫu; chromium 84l10 exit=0 W2 PASS Δ=0 — không FAIL như 310; chromium 85m4 P2 715 ms P4 +1/+1/+1 P5 0 mẫu; chromium 86n2 P4 +1/+1/+2 P5 0 mẫu P6 trọn playhead/ct 30), O8 FULL attempt1 CẢ HAI lane gate poll-PASS thật (T8 attempt1 21/21 + attempt2 21/21 + Chromium 21/21 DONE 07:08:20Z; T56-311 attempt1 21/21 + attempt2 21/21 + Chromium 21/21 DONE 07:04:57Z đọc đĩa). F-268 TÁI HIỆN 1/9 delta +2 (chromium 86n2 P4-lần3), P2 W7 không tái hiện cả hai engine. Reboot giữa harness lần 1 (boot a3cc344b chết 06:41:02Z lúc webkit 85m4, boot mới 9fa6ae32) — resume chạy lại trọn harness/O8/suite trên boot mới. Đề xuất parent: 84l10-clean 0 → 1; 86n2-clean 51 → 52; stall 85m4 2 → 3 kèm caveat seek kẹt webkit 6 mẫu ~1,2 s; F-268 chuỗi đợt sạch 1 → 0; O8 chuỗi FULL-attempt1 1 → 2.**
> Đợt mở sched 05:35:51Z 16/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. T8 nộp đủ 3 cờ TRƯỚC FREEZE. Boot mở đợt a3cc344b-c4a8-4d20-9b72-60f7cb5fb020 (uptime -s 05:14:59Z, btime 1797398099); reboot trong đợt 06:41:02Z → boot 9fa6ae32-2ca3-4428-b39c-2253dab5e86a (btime 1797403262). Số boot/reboot parent phán.

## §1. Verdict — ĐO MỚI 311 (parent quyết FINAL)

- **Kit dựng sớm + suite tiền-DECODE chỉ suite ngắn:** gate PASS 05:40:00Z, kit `round311-t8/` dựng từ round310-t8 trước marker; syntax OK 05:40:07Z (bash -n + ast.parse + node --check). Selfcheck tiền-DECODE 05:40:28Z exit=0; suite ngắn drivergo 5 PASS xong 05:41:45Z — cả hai xong TRƯỚC marker (waiter thấy marker 05:45:26Z). O8 glob bổ sung round311-t56/t5 + giữ round310-t56/t5 ở CẢ HAI danh sách dir (bài học G5b đợt 310; suite o8gate-glob 9 PASS, 120 dir).
- **Chờ GO đúng luật:** waiter start 05:41:56Z; marker thấy 05:45:26Z, khe vắng 05:50:27Z (go_line=0, waiter chặn GO sớm), dòng `MARKER DECODE-MEASURING GO (driver-311 ket thuc binh thuong)` thấy 06:33:29Z, waiter GO 06:34:29Z sau 3 poll vắng, gate PASS, selfcheck/fixtures exit=0, harness launch lần 1 06:35:13Z trên boot a3cc344b.
- **Reboot giữa harness lần 1:** webkit 84l10 PASS trọn trên a3cc344b (06:35:17–06:38:10Z, W2 PASS playhead 29,967 Δ=0, E4 PASS); webkit 85m4 start 06:38:25Z thì máy reboot 06:41:02Z (boot mới 9fa6ae32), waiter/harness bị giết. Resume 06:42:56Z gate PASS: waiter thấy dòng GO bình thường có sẵn + marker vắng 3 poll → GO 06:43:56Z, selfcheck/fixtures exit=0, harness launch lại 06:44:50Z trên boot 9fa6ae32 (EXPECT-BOOT-LIVE). Verdict dưới đây là của lượt resume trọn vẹn; lượt 1 chỉ ghi làm bằng chứng reboot, không tính verdict.
- **Harness resume — 5/5 exit=0, verdict đầy đủ 5/5 pha** (06:44:50–07:01:05Z, boot 9fa6ae32; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 84l10=0/85m4=0/86n2=-1 chromium 84l10=0/85m4=0/86n2=0):
  - webkit 84l10 **exit=0** (06:44:59–06:48:19Z): W1 +1×3 (0→1, 1→2, 2→3), **W2 PASS playhead cuối 30 Δ=0**, E4 PASS 3→3, live_diags=0.
  - webkit 85m4 **exit=0, CÓ verdict — không lock-skip** (acquire 15 s, chạy 06:48:34–06:52:22Z): P1/P3 PASS, **P2 PASS reset 1.202 ms extraEvents=[] (W7 không tái hiện phía webkit)**, P4 **delta +1/+1/+1** (đồng bộ 25,1/11,7/7,8 s), **P5 PASS seek kẹt dài nhất 6 mẫu (~1,2 s)**.
  - chromium 84l10 **exit=0** (06:52:37–06:54:01Z) — **không FAIL W1-lần2 như 310**: W1-lần1 PASS delta +2 (ghi chú artifact bắn lặp do ghi đè ended còn bật trong log), W1-lần2/lần3 delta +1/+1, **W2 PASS playhead 30 Δ=0**, E4 PASS 6→6.
  - chromium 85m4 exit=0 (06:54:17–06:56:41Z): P1/P3 PASS, **P2 PASS reset 715 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +1/+1/+1**, P5 PASS seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (06:56:56–07:01:02Z): P3 PASS, P4 **delta +1/+1/+2**, **P5 PASS 0 mẫu**, P6 trọn (playhead 30/ct 30).
- **O8 FULL attempt1 CẢ HAI lane, gate poll-PASS thật:** T8 pre-o8 gate PASS 07:01:10Z, chờ lock T56 tới khi acquired 07:04:58Z; **O8-GATE poll=1 poll-PASS (iii)** qua `round311-t56/t5-postboot-poll0-9fa6ae32.log` gst_so=269 gst_deb=269 inspect=1624 dpkg=1569. WebKit attempt1 **21/21 exit=0** (07:04:58–07:06:00Z), attempt2 **21/21 exit=0** (07:06:01–07:07:13Z), Chromium **21/21 exit=0** (07:07:13–07:08:20Z); O8 DONE 07:08:20Z webkit1=0 webkit2=0 chromium=0, phase-gate O8 kiem=8 hold=0. **T56-311 O8 attempt1 21/21 exit=0 (07:01:05–07:02:27Z, gate poll=1 poll-PASS (iii) gst_so=269 inspect=1624 dpkg=1569) → attempt2 21/21 + Chromium 21/21, DONE 07:04:57Z (đọc đĩa `round311-t56/o8-311t56.log`) — hai lane CÙNG FULL attempt1 gate poll-PASS thật, đề xuất chuỗi O8 1 → 2, parent phán FINAL.**
- **F-268 TÁI HIỆN:** P4 delta +2 ở 1/9 lần (chromium 86n2 P4-lần3 delta=+2; 8 lần còn lại +1). Chuỗi đợt sạch đề xuất **1 → 0**, parent phán.
- **P2 W7:** không tái hiện cả hai engine (webkit 1.202 ms, chromium 715 ms, extraEvents=[] cả hai).
- **Đề xuất chuỗi:** 84l10-clean **0 → 1** (cả hai engine exit=0, W2 Δ=0 cả hai; caveat chromium W1-lần1 delta +2 artifact ended — parent phán có phá clean hay không); 86n2-clean **51 → 52**; stall 85m4 **2 → 3** kèm caveat seek kẹt webkit 6 mẫu ~1,2 s (P5 PASS; tiền lệ 310 seek 13 mẫu vẫn tính stall); F-268 **1 → 0**; O8 **1 → 2** (cả hai lane FULL attempt1 gate poll-PASS thật).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-310 §14.2 (m),(q)

- Đợt 310 (parent §14.2 (m)): O8 FULL attempt1 cả hai lane gate poll-PASS thật, chuỗi O8 0 → 1; harness 4/5 exit=0 verdict đầy đủ (chromium 84l10 FAIL) — **84l10-clean 9 → 0, 86n2-clean 50 → 51, stall 85m4 1 → 2 caveat seek kẹt 13 mẫu, F-268 không tái hiện chuỗi đợt sạch 0 → 1, W7 không tái hiện cả hai engine**. (q)-310 bàn giao T8-311: harness/O8 verdict đầy đủ + nộp trước FREEZE — ĐẠT (verdict 5/5 pha exit=0 cả 5, nộp trước FREEZE) dù reboot giữa harness buộc resume.
- **Boot:** a3cc344b mở đợt (uptime -s 05:14:59Z, btime 1797398099), reboot 06:41:02Z → 9fa6ae32 (btime 1797403262) giữa harness lần 1; harness resume/O8/suite/nộp trên 9fa6ae32, kiểm lại trước nộp. Số boot/reboot parent phán.

## §3. Kit

- Kit `round311-t8/` dựng 05:40:00Z TRƯỚC marker (gate PASS cùng lệnh) từ round310-t8: script .sh + .py/.mjs + smoke/*.sh, sed round310→311/310t8→311t8/driver-310→311, boot a3cc344b, btime 1797398099, waiter deadline 08:10Z epoch 1797408600, wait-gate 07:35; O8 glob bổ sung round311-t56/t5 + giữ round310-t56/t5 ở cả hai danh sách dir (120 dir); bash -n + ast.parse + node --check OK 05:40:07Z.
- Lock-retry webkit 85m4 giữ từ 310 — không kích hoạt (acquire 15 s cả hai lượt).
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh. Resume sau reboot dùng EXPECT-BOOT-LIVE của run-after-go (boot mới tự nhận, không vá kit giữa đợt).

## §4. POSTBOOT

- Selfcheck tiền-DECODE 05:40:28Z (boot a3cc344b): lib hệ thống 6/6 THIẾU, plugin dir hệ thống 0. Selfcheck post-GO lần 1 06:34:39Z + resume 06:44:07Z (boot 9fa6ae32) exit=0. O8 gate poll-PASS (iii) qua poll0 T56/T5 gst_so=269 inspect=1624 dpkg=1569 lúc 07:04:58Z (hệ thống thật, không còn debroot 889 như 310). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker thấy 05:45:26Z, khe vắng 05:50:27Z go_line=0 (waiter chặn GO sớm), dòng GO bình thường 06:33:29Z, waiter GO 06:34:29Z. T8 0 launch harness/fixtures trong cửa.
- Reboot 06:41:02Z giết harness lần 1 lúc webkit 85m4 (webkit 84l10 đã PASS trọn trên boot cũ); resume 06:42:56Z chạy lại trọn harness 5/5 trên boot mới — verdict tính lượt resume.
- Lock: mọi pha acquire ≤15 s, 0 lock-skip; O8 chờ lock T56 07:01:10–07:04:58Z.
- Src lúc O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` không flip phía T8.

## §6. O8 — FULL attempt1 cả hai lane, gate poll-PASS thật

- Gate **poll-PASS (iii)** gst_so=269 inspect=1624 dpkg=1569 cả hai lane. T8 WebKit attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 07:08:20Z. T56-311 attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 07:04:57Z. Chuỗi O8 đề xuất 1 → 2, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit verdict đầy đủ P1–P5 PASS, P5 seek kẹt 6 mẫu (~1,2 s), chromium P5 0 mẫu — đề xuất **2 → 3 kèm caveat**, parent phán ngưỡng seek kẹt.
- 84l10 **0 → 1 đề xuất** (cả hai engine exit=0 W2 Δ=0; caveat chromium W1-lần1 delta +2 artifact ended); 86n2 **51 → 52** (P5 0 mẫu, P6 trọn); F-268 **tái hiện 1/9 delta +2 (chromium 86n2 P4-lần3), chuỗi đề xuất 1 → 0**; P2 W7 không tái hiện cả hai engine (1.202/715 ms).

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js`; preview.tsx `0160a9e2` — không đổi từ 310.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log, boot 9fa6ae32 (drivergo cũng đã chạy tiền-DECODE 05:41Z 5 PASS):

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (07:08:25–07:09:19Z; gồm D5 resume) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (07:09:24–07:13:30Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (07:13:35–07:13:45Z; 120 dir, G5b hai danh sách đồng nhất) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (07:13:50–07:14:05Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (07:14:10–07:15:20Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log. ALL-T8-311-DONE 07:15:20Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-311 O8 cross-check:** attempt1 21/21 exit=0 (07:01:05–07:02:27Z) → attempt2 21/21 + Chromium 21/21, DONE 07:04:57Z, gate poll=1 poll-PASS (iii) 07:01:05Z gst_so=269 inspect=1624 dpkg=1569 (`round311-t56/o8-311t56.log`) — T56 FULL attempt1, T8 FULL attempt1, đề xuất chuỗi 1 → 2. Lock T56 giữ 07:01:03–07:04:57Z giải thích O8 T8 chờ lock tới 07:04:58Z. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 05:40:00Z, selfcheck 05:40:28Z, drivergo xong 05:41:45Z — tất cả trước marker waiter thấy 05:45:26Z; waiter chặn GO sớm ở khe vắng 05:50:27Z (go_line=0), GO thật 06:34:29Z sau dòng GO bình thường 06:33:29Z + 3 poll vắng. **0 ứng viên ghi-trong-cửa phía T8 theo gate log** (chỉ suite ngắn tiền-DECODE; log waiter là daemon-append của tiến trình chờ, birth trước marker).
- W1: không cửa W1 nào chặn T8 đợt này theo gate log (phase-gate harness kiem=17 hold=0 mid-window=0, O8 kiem=8 hold=0; mọi gate-check PASS); 0 ứng viên ghi-trong-W1 của T8 theo gate log.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round311-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 311

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round311-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND311_T8_LIMITS.md` | gate-check PASS ngay trước ghi; TRƯỚC FREEZE |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round311-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND311_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round311-t8.txt` | NUL-delimited, 1 entry |

- Boot harness resume/O8/nộp phía T8: **9fa6ae32** (boot mở đợt a3cc344b chết giữa harness lần 1); kiểm lại trước `.done`.
- Harness **5/5 exit=0, verdict đầy đủ 5/5 pha (chromium 84l10 không FAIL như 310, webkit 85m4 có verdict không lock-skip)**; O8 **attempt1 21/21 + attempt2 21/21 + Chromium 21/21, gate poll-PASS thật cả hai lane (T56 FULL attempt1)**; **F-268 tái hiện 1/9 delta +2; P2 W7 không tái hiện cả hai engine; waiter MARKER GO giữ.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND311_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round311-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Reboot giữa harness lần 1** (06:41:02Z, lúc webkit 85m4 trên boot a3cc344b; webkit 84l10 đã PASS trọn) — resume gate-checked chạy lại trọn harness/O8/suite trên boot 9fa6ae32, verdict 5/5 đầy đủ, vẫn nộp trước FREEZE. EXPECT-BOOT-LIVE của run-after-go giúp resume không cần vá kit.
- **Chromium 84l10 exit=0** sau FAIL W1-lần2 đợt 310 — 84l10-clean đề xuất 0 → 1 kèm caveat W1-lần1 delta +2 artifact ended, parent phán.
- **F-268 tái hiện** (chromium 86n2 P4-lần3 delta +2, 1/9) sau đợt 310 không tái hiện — chuỗi đề xuất 1 → 0.
- **O8 cả hai lane FULL attempt1 gate poll-PASS thật** đợt thứ hai liên tiếp — chuỗi đề xuất 1 → 2, parent phán. Gate nay hệ thống thật (inspect=1624 dpkg=1569) thay debroot 889 của 310.
- **P2 W7 không tái hiện cả hai engine** (webkit 1.202 ms, chromium 715 ms). Stall đề xuất 2 → 3 caveat seek kẹt webkit 6 mẫu.
- Tên đường scratch giữ hậu tố `t8-295-run`/`t8-303-drivergo-test` trong log như các đợt trước — chỉ là tên, nội dung/thời gian thuộc đợt 311/boot ghi rõ trong log.
