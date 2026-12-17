# PHASE9 ROUND 317 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT TRƯỚC FREEZE 01:35Z — Harness verdict đầy đủ 5/5 pha nhưng 4/5 exit=0: webkit 84l10 exit=1 E4 FAIL (W1 +1×3, W2 PASS playhead 30 Δ=0, E4 restart 4→5 ct cuối 3,9); webkit 85m4 exit=0 (P2 reset 4.267 ms, P4 +1/+1/+1, P5 PASS seek kẹt 7 mẫu ~1,4 s); chromium 84l10 exit=0 (W1 +1×3, W2 PASS 30 Δ=0, E4 PASS 6→6); chromium 85m4 exit=0 (P2 1.818 ms, P4 +1/+1/+1, P5 0 mẫu); chromium 86n2 exit=0 (P4 +1/+1/+1, P5 0 mẫu, P6 trọn playhead 30/ct 30). O8 FULL attempt1 cả hai lane gate poll-PASS (iii) poll=1 thật (T8 attempt1 21/21 + attempt2 21/21 + Chromium 21/21 DONE 00:50:54Z; T56 attempt1 21/21 + attempt2 21/21 + Chromium 21/21 DONE 00:23:44Z đọc đĩa). F-268 KHÔNG tái hiện 0/9, P2 W7 không tái hiện cả hai engine. Đề xuất parent: 84l10-clean 2 → 0 (E4 FAIL webkit); 86n2-clean 57 → 58; stall 85m4 8 → 9 kèm caveat seek kẹt webkit 7 mẫu; F-268 chuỗi đợt sạch 1 → 2; O8 chuỗi 1 → 2.**
> Đợt mở sched 23:35:51Z 16/12/2026; FREEZE 01:35Z 17/12; hạn cứng 02:35Z. T8 nộp đủ 3 cờ TRƯỚC FREEZE. Boot mở đợt 0fda70d7-4802-487c-bba8-96b691f10c86 (uptime -s 23:34:48Z, btime 1797464088); kit/selfcheck/drivergo/waiter/GO/harness/O8/suite/nộp cùng boot này, kiểm lại trước nộp. Số boot/reboot parent phán.

## §1. Verdict — ĐO MỚI 317 (parent quyết FINAL)

- **Kit dựng sớm + suite tiền-DECODE chỉ suite ngắn:** kit `round317-t8/` dựng 23:38:33Z từ round316-t8 (26 file script, gate inline PASS trước ghi), transform 316→317/315→316/314→315, boot 0fda70d7, btime 1797464088, waiter deadline 02:10Z epoch 1797473400, wait-gate 01:35; syntax OK (bash -n + ast.parse + node --check). Selfcheck tiền-DECODE 23:39:02Z exit=0 (lib 6/6 CÓ, gst .so 269, gst-inspect VẮNG, dpkg.log 1.256); suite ngắn drivergo 5 PASS xong 23:40:09Z — cả hai xong TRƯỚC marker waiter thấy 23:44:53Z. Gate/marker-gate/phase-gate kiểm đường marker round317 + round316 (t4/p3, -ACTIVE/-MEASURING).
- **Chờ GO:** waiter launch 23:40:23Z; marker thấy 23:44:53Z (`/tmp/DECODE-MEASURING`), vắng tạm 1 poll 23:48:24Z go_line=0 (không GO sớm); dòng GO bình thường 00:22:27Z, GO thật 00:23:27Z sau 3 poll vắng, gate PASS, selfcheck/fixtures exit=0, harness launch 00:25:02Z.
- **Harness — verdict đầy đủ 5/5 pha, 4/5 exit=0** (00:25:02–00:43:48Z; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 84l10=1/85m4=0/86n2=-1 chromium 84l10=0/85m4=0/86n2=0):
  - webkit 84l10 **exit=1** (00:25:08–00:29:22Z): W1 **delta +1×3 PASS**, **W2 PASS playhead cuối 30 Δ=0**, **E4 FAIL tới cuối=false, playing cuối=true, restart 4→5, ct cuối 3,9, ended=false, errors=0**, live_diags=0.
  - webkit 85m4 **exit=0, CÓ verdict — không lock-skip** (acquire 00:29:23–00:29:38Z, chạy 00:29:38–00:34:01Z): P1/P3 PASS, **P2 PASS reset 4.267 ms extraEvents=[] (W7 không tái hiện phía webkit)**, P4 **delta +1/+1/+1** (đồng bộ 8,8/8,0/21,4 s), **P5 PASS seek kẹt dài nhất 7 mẫu (~1,4 s)**.
  - chromium 84l10 **exit=0** (00:34:18–00:35:52Z): W1 **delta +1×3 PASS**, **W2 PASS playhead cuối 30 Δ=0**, E4 PASS restart 6→6.
  - chromium 85m4 exit=0 (00:36:09–00:39:11Z): P1/P3 PASS, **P2 PASS reset 1.818 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +1/+1/+1**, P5 PASS seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (00:39:27–00:43:44Z): P3 PASS, P4 **delta +1/+1/+1**, **P5 PASS 0 mẫu**, P6 trọn (playhead 30/ct 30).
- **O8 FULL attempt1 cả hai lane, gate poll-PASS (iii) thật:** T8 pre-o8 gate PASS 00:43:53Z, lock acquired 00:44:00Z, **O8-GATE poll=1 PASS qua poll-PASS (iii)** (`round317-t56/t5-postboot-poll0-0fda70d7.log`) **gst_so=269 gst_deb=269 inspect=1624 dpkg=1569**. WebKit attempt1 **21/21 exit=0** (00:44:04–00:46:55Z), attempt2 **21/21 exit=0** (00:46:56–00:49:31Z), Chromium **21/21 exit=0** (00:49:32–00:50:53Z); O8 DONE 00:50:54Z webkit1=0 webkit2=0 chromium=0, phase-gate O8 kiem=8 hold=0 mid-window=0. **T56-317 O8 attempt1 21/21 (23:43:11–23:45:35Z) + attempt2 21/21 (23:48:36–23:51:18Z) + Chromium 21/21 (00:22:22–00:23:44Z), DONE 00:23:44Z, gate poll=1 poll-PASS (iii) 23:43:11Z gst_so=269 inspect=1624 dpkg=1569 (đọc đĩa `round317-t56/o8-317t56.log`). Đề xuất chuỗi O8 1 → 2, parent phán FINAL (gồm thời điểm đo phía T56).**
- **F-268 KHÔNG tái hiện 0/9:** cả 9 P4 delta +1. Chuỗi đợt sạch đề xuất **1 → 2**, parent phán.
- **P2 W7:** không tái hiện cả hai engine (webkit 4.267 ms, chromium 1.818 ms, extraEvents=[] cả hai).
- **Đề xuất chuỗi:** 84l10-clean **2 → 0** (webkit E4 FAIL, exit=1); 86n2-clean **57 → 58**; stall 85m4 **8 → 9** (P5 PASS, seek kẹt webkit 7 mẫu ~1,4 s); F-268 **1 → 2**; O8 **1 → 2**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-316 §14.2 (m),(q)

- Đợt 316 (parent §14.2): O8 FULL attempt1 cả hai lane chuỗi 0 → 1; harness 5/5 exit=0 verdict 5/5, **84l10-clean 1 → 2 caveat W2 webkit Δ=1, 86n2-clean 56 → 57, stall 85m4 7 → 8 caveat seek kẹt 5 mẫu, F-268 không tái hiện 0/9 chuỗi đợt sạch 0 → 1, W7 không tái hiện cả hai engine**. (q)-316 bàn giao T8-317: harness/O8 verdict đầy đủ + nộp trước FREEZE — harness verdict ĐẠT trọn 5/5 pha nhưng webkit 84l10 exit=1 E4 FAIL, O8 FULL attempt1 cả hai lane, nộp trước FREEZE.
- **Boot:** 0fda70d7 mở đợt (uptime -s 23:34:48Z, btime 1797464088), toàn bộ kit/GO/harness/O8/suite/nộp trên boot này, kiểm lại trước nộp. Số boot/reboot parent phán.

## §3. Kit

- Kit `round317-t8/` dựng 23:38:33Z TRƯỚC marker (gate inline mọi đường marker 317+316 `|| exit 1` cùng lệnh) từ round316-t8: 26 script .sh/.py/.mjs, transform 316→317/315→316/314→315, marker/waiter đường round317 + round316, boot 0fda70d7, btime 1797464088, waiter deadline 02:10Z epoch 1797473400, wait-gate 01:35; O8 glob 124 dir (round317-t56/t5 + round316-t56/t5 ở cả hai danh sách — ghi rõ); bash -n + ast.parse + node --check OK.
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh.

## §4. POSTBOOT

- Selfcheck tiền-DECODE 23:39:02Z exit=0: lib 6/6 CÓ, gst .so 269, gst-inspect VẮNG, dpkg.log 1.256. Selfcheck post-GO 00:23:33Z exit=0: lib 6/6 CÓ, gst-inspect 1624, plugin .so 269, dpkg.log 1.569, gst-plugin-scanner VẮNG. O8 gate T8 poll=1 poll-PASS (iii) gst_so=269 inspect=1624 dpkg=1569 lúc 00:44:04Z; T56 gate poll=1 poll-PASS (iii) cùng số lúc 23:43:11Z (đọc đĩa). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker thấy 23:44:53Z, vắng tạm 1 poll 23:48:24Z, GO bình thường 00:22:27Z, GO thật phía T8 00:23:27Z. T8 0 launch harness/fixtures trong cửa.
- Lock: mọi pha acquire ≤15 s, 0 lock-skip; O8 T8 acquired 00:44:00Z.
- Src lúc O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-Y0EnfW16.js` 1.863.809 B / `59198dc7` (mtime 23:41:38Z lúc kiểm, cùng tên/size/md5 bundle 316, không flip).

## §6. O8 — FULL attempt1 cả hai lane

- T8 gate **poll-PASS (iii) poll=1** gst_so=269 inspect=1624 dpkg=1569; WebKit attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 00:50:54Z. T56-317 gate **poll-PASS (iii) poll=1** cùng số; attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 00:23:44Z (đọc đĩa). Chuỗi O8 đề xuất 1 → 2, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit verdict đầy đủ P1–P5 PASS, P5 seek kẹt 7 mẫu (~1,4 s), chromium P5 0 mẫu — đề xuất **8 → 9** kèm caveat.
- 84l10 **2 → 0 đề xuất** (webkit E4 FAIL exit=1, chromium trọn); 86n2 **57 → 58** (P5 0 mẫu, P6 trọn); F-268 **không tái hiện 0/9, chuỗi đề xuất 1 → 2**; P2 W7 không tái hiện cả hai engine (4.267/1.818 ms).

## §8. Bundle + src

- Bundle `index-Y0EnfW16.js` 1.863.809 B / `59198dc7` (không flip từ 316); preview.tsx `0160a9e2` — không đổi.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log (drivergo cũng đã chạy tiền-DECODE 23:39Z 5 PASS). Không cửa W1/DECODE nào mở giữa suite (0 LOG-HOLD thật; MARKER-HOLD duy nhất là khối test M1 giả lập):

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (00:51:00–00:51:55Z; gồm D5 resume) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (00:52:00–00:56:07Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (00:56:12–00:56:23Z; 124 dir, G5b hai danh sách đồng nhất) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (00:56:28–00:56:44Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (00:56:49–00:58:00Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log. ALL-T8-317-DONE 00:58:00Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-317 O8 cross-check:** attempt1 21/21 (23:43:11–23:45:35Z) + attempt2 21/21 (23:48:36–23:51:18Z) + Chromium 21/21 (00:22:22–00:23:44Z), DONE 00:23:44Z, gate poll=1 poll-PASS (iii) 23:43:11Z gst_so=269 inspect=1624 dpkg=1569 (`round317-t56/o8-317t56.log`). FULL attempt1 cả hai lane theo số đo, đề xuất chuỗi 1 → 2, parent phán FINAL gồm thời điểm đo phía T56. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 23:38:33Z, selfcheck 23:39:02Z, drivergo xong 23:40:09Z, waiter launch 23:40:23Z — tất cả trước marker waiter thấy 23:44:53Z; GO thật 00:23:27Z sau dòng GO bình thường + 3 poll vắng. **0 ứng viên ghi-trong-cửa DECODE phía T8 theo gate log.**
- W1: **0 cửa W1 quan sát phía T8 trong harness/O8/suite** (phase-gate harness kiem=17 hold=0 mid-window=0, O8 kiem=8 hold=0 mid-window=0, suite 0 LOG-HOLD thật). **0 ứng viên ghi-trong-W1 tự khai.**
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round317+316-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 317

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round317-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND317_T8_LIMITS.md` | gate-check PASS ngay trước ghi; TRƯỚC FREEZE |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round317-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND317_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round317-t8.txt` | NUL-delimited, 1 entry |

- Boot toàn đợt phía T8: **0fda70d7**; kiểm lại trước `.done`.
- Harness **verdict đầy đủ 5/5 pha, 4/5 exit=0 (webkit 84l10 E4 FAIL)**; O8 **FULL attempt1 cả hai lane, gate poll-PASS (iii)**; **F-268 không tái hiện 0/9; P2 W7 không tái hiện cả hai engine; waiter MARKER GO giữ.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND317_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round317-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Webkit 84l10 E4 FAIL** (restart 4→5, ct cuối 3,9, playing cuối=true) sau 2 đợt 84l10-clean — chuỗi đề xuất 2 → 0, parent phán; W1/W2 webkit và toàn bộ chromium 84l10 vẫn PASS.
- **F-268 không tái hiện 0/9** đợt hai liên tiếp — chuỗi đề xuất 1 → 2.
- **Seek kẹt webkit 85m4 P5 tăng 7 mẫu (~1,4 s)** so với 5 mẫu đợt 316, P5 PASS — stall đề xuất 8 → 9 kèm caveat, parent phán.
- **P2 reset chậm hơn cả hai engine** (webkit 4.267 ms, chromium 1.818 ms) nhưng extraEvents=[] — W7 không tái hiện.
- Tên đường scratch giữ hậu tố `t8-295-run`/`t8-303-drivergo-test` trong log như các đợt trước — chỉ là tên, nội dung/thời gian thuộc đợt 317/boot ghi rõ trong log.
