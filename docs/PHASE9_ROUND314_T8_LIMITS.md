# PHASE9 ROUND 314 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT TRƯỚC FREEZE 16:35Z — Harness 4/5 exit=0, verdict đầy đủ 5/5 pha trên boot 1e5edbca (webkit 84l10 exit=1 W1-lần1 FAIL delta +2, W2 PASS playhead 30 Δ=0, E4 PASS 4→4; webkit 85m4 P2 reset 1.604 ms, P4 +1/+1/+1, P5 PASS seek kẹt 6 mẫu ~1,2 s; chromium 84l10 exit=0 W1 +1×3 W2 PASS 30 E4 4→4; chromium 85m4 P2 673 ms P4 +1/+1/+2 P5 0 mẫu; chromium 86n2 P4 +2/+1/+1 P5 0 mẫu P6 trọn playhead 30/ct 30), O8 FULL attempt1+attempt2+Chromium 21/21 CẢ HAI lane gate poll-PASS (iii) thật (T8 DONE 15:44:30Z poll=4, T56 DONE 15:47:50Z poll=1 đọc đĩa). F-268 TÁI HIỆN 2/9 (chromium 85m4 P4-lần3 +2, chromium 86n2 P4-lần1 +2), P2 W7 không tái hiện cả hai engine. Reboot giữa DECODE (boot mở 041842c6 chết, boot mới 1e5edbca uptime -s 15:10:27Z) — waiter relaunch, GO thật 15:18:56Z, harness/O8/suite trên boot mới. Đề xuất parent: 84l10-clean GIỮ 0 (webkit exit=1); 86n2-clean 54 → 55; stall 85m4 5 → 6; F-268 chuỗi đợt sạch GIỮ 0; O8 chuỗi 3 → 4 (FULL attempt1 cả hai lane, gate poll-PASS thật cả hai).**
> Đợt mở sched 14:35:51Z 16/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. T8 nộp đủ 3 cờ TRƯỚC FREEZE. Boot mở đợt 041842c6-b9e0-41b7-9e31-7d8c3ce1eec2 (uptime -s 14:35:08Z, btime 1797431708); reboot giữa DECODE → boot 1e5edbca-ff51-4713-946b-27596ff1679a (uptime -s 15:10:27Z, btime 1797433827). Số boot/reboot parent phán.

## §1. Verdict — ĐO MỚI 314 (parent quyết FINAL)

- **Kit dựng sớm + suite tiền-DECODE chỉ suite ngắn:** gate PASS 14:38:40–14:39:17Z, kit `round314-t8/` dựng từ round313-t8 trước marker; syntax OK (bash -n + ast.parse + node --check). Selfcheck tiền-DECODE 14:39:41Z exit=0 nhưng lib 6/6 THIẾU/gst 0 (boot mở mới, repair chưa xong); suite ngắn drivergo 5 PASS xong 14:40:55Z — cả hai xong TRƯỚC marker (waiter thấy marker 14:43:38Z). Gate/marker-gate kiểm cả đường marker round313 + round314 (t4/p3, -ACTIVE/-MEASURING).
- **Chờ GO đúng luật + reboot giữa cửa:** waiter start 14:41:08Z; marker thấy 14:43:38Z (`/tmp/DECODE-MEASURING`), absent-poll 1/3 14:46:38Z rồi marker hiện lại; reboot 15:10:27Z giết waiter (boot 041842c6 → 1e5edbca); relaunch 15:11:55Z (marker hiện ở hidden_files/DECODE-MEASURING, waiter không ghi file), dòng GO bình thường thấy 15:17:55Z, waiter GO 15:18:56Z sau 3 poll vắng, gate PASS, selfcheck/fixtures exit=0, harness launch 15:20:04Z trên boot 1e5edbca.
- **Harness — 4/5 exit=0, verdict đầy đủ 5/5 pha** (15:20:04–15:37:55Z, boot 1e5edbca; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 84l10=1/85m4=0/86n2=-1 chromium 84l10=0/85m4=0/86n2=0):
  - webkit 84l10 **exit=1** (15:20:11–15:23:53Z, acquire 0 s): **W1-lần1 FAIL delta +2 (0→2, hạ-cánh-về-target=false)**, W1-lần2/lần3 PASS delta +1, **W2 PASS playhead cuối 30 Δ=0**, E4 PASS 4→4, live_diags=0. Verdict đầy đủ nhưng không clean.
  - webkit 85m4 **exit=0, CÓ verdict — không lock-skip** (acquire 15 s, chạy 15:24:09–15:28:12Z): P1/P3 PASS, **P2 PASS reset 1.604 ms extraEvents=[] (W7 không tái hiện phía webkit)**, P4 **delta +1/+1/+1** (đồng bộ 8,8/10,2/12,5 s), **P5 PASS seek kẹt dài nhất 6 mẫu (~1,2 s)**.
  - chromium 84l10 **exit=0** (15:28:28–15:30:16Z): W1 **delta +1×3 PASS**, **W2 PASS playhead cuối 30 Δ=0**, E4 PASS 4→4.
  - chromium 85m4 exit=0 (15:30:31–15:33:07Z): P1/P3 PASS, **P2 PASS reset 673 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +1/+1/+2**, P5 PASS seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (15:33:23–15:37:51Z): P3 PASS, P4 **delta +2/+1/+1**, **P5 PASS 0 mẫu**, P6 trọn (playhead 30/ct 30).
- **O8 FULL cả hai lane, gate poll-PASS (iii) thật cả hai:** T8 pre-o8 gate PASS 15:38:00Z, lock acquired 15:38:07Z; **O8-GATE poll=4 PASS qua poll-PASS (iii)** (`round314-t56/t5-postboot-poll0-1e5edbca.log`, poll 1–3 postboot=0 trong lúc repair hoàn tất: gst_so 269, inspect 0→1624, dpkg 1462→1549→1569) **gst_so=269 gst_deb=269 inspect=1624 dpkg=1569**. WebKit attempt1 **21/21 exit=0** (15:41:10–15:42:25Z), attempt2 **21/21 exit=0** (15:42:25–15:43:27Z), Chromium **21/21 exit=0** (15:43:27–15:44:30Z); O8 DONE 15:44:30Z webkit1=0 webkit2=0 chromium=0, phase-gate O8 kiem=8 hold=0. **T56-314 O8 attempt1 21/21 + attempt2 21/21 + Chromium 21/21, gate poll=1 poll-PASS (iii) 15:44:31Z gst_so=269 inspect=1624 dpkg=1569, DONE 15:47:50Z (đọc đĩa `round314-t56/o8-314t56.log`) — FULL attempt1 cả hai lane trọn vẹn, đề xuất chuỗi O8 3 → 4, parent phán FINAL.**
- **F-268 TÁI HIỆN 2/9:** P4 delta +2 ở chromium 85m4 P4-lần3 và chromium 86n2 P4-lần1; 7/9 còn lại delta +1. Chuỗi đợt sạch đề xuất **GIỮ 0**, parent phán.
- **P2 W7:** không tái hiện cả hai engine (webkit 1.604 ms, chromium 673 ms, extraEvents=[] cả hai).
- **Đề xuất chuỗi:** 84l10-clean **GIỮ 0** (chromium sạch trọn nhưng webkit exit=1 W1-lần1); 86n2-clean **54 → 55**; stall 85m4 **5 → 6** (P5 PASS, seek kẹt webkit 6 mẫu ~1,2 s); F-268 **GIỮ 0**; O8 **3 → 4**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-313 §14.2 (m),(q)

- Đợt 313 (parent §14.2 (m)): O8 FULL attempt1 cả hai lane gate poll-PASS thật, chuỗi O8 2 → 3; harness 4/5 exit=0 verdict 4/5 (chromium 84l10 exit=1), **84l10-clean 2 → 0, 86n2-clean 53 → 54, stall 85m4 4 → 5 caveat seek kẹt 5 mẫu, F-268 tái hiện 1/9 chuỗi đợt sạch 1 → 0, W7 không tái hiện cả hai engine**. (q)-313 bàn giao T8-314: harness/O8 verdict đầy đủ + nộp trước FREEZE — O8 ĐẠT trọn (FULL cả hai lane), harness verdict đầy đủ 5/5 pha nhưng 4/5 exit=0 (webkit 84l10 exit=1), nộp trước FREEZE.
- **Boot:** 041842c6 mở đợt (uptime -s 14:35:08Z, btime 1797431708), kit/selfcheck/drivergo/waiter đầu trên boot này; reboot giữa DECODE (boot mới 1e5edbca, uptime -s 15:10:27Z, btime 1797433827), GO/harness/O8/suite/nộp trên boot mới, kiểm lại trước nộp. Số boot/reboot parent phán.

## §3. Kit

- Kit `round314-t8/` dựng 14:39:03Z TRƯỚC marker (gate-check mọi đường marker 313+314 `|| exit 1` cùng lệnh) từ round313-t8: script .sh + .py/.mjs + smoke/*.sh, transform 313t8→314t8/round313-t8→round314-t8/driver-313→314, marker/waiter đường round314 + round313, boot 041842c6, btime 1797431708, waiter deadline 17:10Z epoch 1797441000, wait-gate 16:35; O8 glob 124 dir (round314-t56/t5 + round313-t56/t5 ở cả hai danh sách, round312-t56/t5 không còn trong danh sách sau transform thay thế — ghi rõ, không giấu); bash -n + ast.parse + node --check OK; test↔waiter nhất quán (fake round313-t4/t56, waiter chấp nhận round314+313) — waiter-glob 21/0 ngay lần đầu, không lặp lỗi transform 313.
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh (trừ relaunch waiter sau reboot lúc marker hiện: waiter không ghi file, chỉ stdout — ghi rõ §11).

## §4. POSTBOOT

- Selfcheck tiền-DECODE 14:39:41Z (boot 041842c6) và post-GO 15:19:01Z (boot 1e5edbca) exit=0 nhưng lib 6/6 THIẾU, gst 0, dpkg 2 — repair chưa xong ở cả hai thời điểm; repair hoàn tất trong lúc O8 gate poll (15:38–15:41Z: gst_so=269, inspect 0→1624, dpkg 1462→1569). O8 gate T8 poll=4 poll-PASS (iii) gst_so=269 inspect=1624 dpkg=1569 lúc 15:41:10Z; T56 gate poll=1 poll-PASS (iii) cùng số lúc 15:44:31Z. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker thấy 14:43:38Z, reboot 15:10:27Z giữa cửa, dòng GO bình thường thấy 15:17:55Z, GO thật 15:18:56Z. T8 0 launch harness/fixtures trong cửa.
- Lock: mọi pha acquire ≤15 s, 0 lock-skip; O8 T8 acquired 15:38:07Z, T56 chạy ngay sau (DONE 15:47:50Z).
- Src lúc O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-Y0EnfW16.js` 1.863.809 B (mtime 14:40:46Z, rebuild cùng bundle 313, không flip).

## §6. O8 — FULL cả hai lane

- T8 gate **poll-PASS (iii) poll=4** gst_so=269 inspect=1624 dpkg=1569; WebKit attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 15:44:30Z. T56-314 gate **poll-PASS (iii) poll=1** cùng số; attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 15:47:50Z. Chuỗi O8 đề xuất 3 → 4, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit verdict đầy đủ P1–P5 PASS, P5 seek kẹt 6 mẫu (~1,2 s), chromium P5 0 mẫu — đề xuất **5 → 6**.
- 84l10 **GIỮ 0 đề xuất** (webkit exit=1 W1-lần1 delta +2, dù chromium sạch trọn + W2/E4 PASS cả hai engine); 86n2 **54 → 55** (P5 0 mẫu, P6 trọn); F-268 **tái hiện 2/9, chuỗi đề xuất GIỮ 0**; P2 W7 không tái hiện cả hai engine (1.604/673 ms).

## §8. Bundle + src

- Bundle `index-Y0EnfW16.js` 1.863.809 B (không flip từ 313, rebuild mtime 14:40:46Z trước marker); preview.tsx `0160a9e2` — không đổi.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log (drivergo cũng đã chạy tiền-DECODE 14:40Z 5 PASS). Hai cửa W1 mở giữa suite (15:49:52Z và 15:55:23Z) — LOG-HOLD giữ log, suite bị chặn/skip ghi rõ, chạy lại sau khi cửa đóng:

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (15:44:35–15:45:30Z; gồm D5 resume) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (15:45:36–15:49:42Z) |
| test-o8gate-glob | lần 1 **gate-blocked exit=1** 15:49:52Z (W1 mở giữa gate-check lần 2, không ghi file giả/log; LOG-HOLD tới 15:53:57Z) → rerun 15:58:58Z W1 mở lại giữa chừng, log giữ không flush được → chạy lại **9 PASS / 0 FAIL** exit=0 (16:03:10–16:03:21Z; 124 dir, G5b hai danh sách đồng nhất) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (15:54:02–15:54:17Z) |
| test-bootcheck-waiter | lần 1 **11 PASS / 0 FAIL / 4 SKIP** exit=2 (15:54:22–15:58:28Z; W2/C2 PASS với EXPECT-BOOT-LIVE, G5/G6/H1/M1 SKIP marker-hold khi W1 mở 15:55:23Z, LOG-HOLD tới 15:58:28Z) → chạy lại EXPECT-BOOT-LIVE **16 PASS / 0 FAIL / 0 SKIP** exit=0 (16:03:33–16:04:44Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log. ALL-T8-314 suite xong 15:58:28Z; hai suite chạy lại xong 16:04:44Z, ghi rõ từng lần, không giấu lần bị chặn/skip.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-314 O8 cross-check:** attempt1 21/21 + attempt2 21/21 + Chromium 21/21, DONE 15:47:50Z, gate poll=1 poll-PASS (iii) 15:44:31Z gst_so=269 inspect=1624 dpkg=1569 (`round314-t56/o8-314t56.log`) — T56 FULL, T8 FULL, đề xuất chuỗi 3 → 4. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 14:39:03Z, selfcheck 14:39:41Z, drivergo xong 14:40:55Z — tất cả trước marker waiter thấy 14:43:38Z; reboot 15:10:27Z giữa cửa giết waiter, relaunch 15:11:55Z lúc marker hiện (waiter không ghi file, chỉ stdout; gate-check relaunch lần đầu FAIL đúng luật và không chạy); GO thật 15:18:56Z sau dòng GO bình thường + 3 poll vắng. **0 ứng viên ghi-trong-cửa DECODE phía T8 theo gate log** (chỉ suite ngắn tiền-DECODE; log waiter giữ ở session buffer, không ghi file trong cửa).
- W1: hai cửa W1 mở giữa suite (marker thấy 15:49:52Z và 15:55:23Z, đóng trước 15:53:57Z và 15:58:28Z) + một lần mở lại lúc rerun o8gate 15:58:58–16:02:56Z. **Tự khai ứng viên ghi-trong-W1 để parent phán:** (1) test-bootcheck-waiter chạy 15:54:22–15:55:23Z, ghi nội bộ của suite trước thời điểm marker-hold 15:55:23Z không xác định được thời điểm mở cửa chính xác từ phía T8 — các khối sau hold đều SKIP không ghi; (2) rerun o8gate 15:58:58Z gate PASS lúc launch, W1 mở lại trong lúc suite chạy (post-gate FAIL 15:59:03Z), ghi nội bộ của suite trong khoảng đó là ứng viên. Ngoài hai ứng viên tự khai này: o8gate lần 1 gate-blocked không ghi, mọi log suite LOG-HOLD không flush trong cửa, phase-gate harness kiem=17 hold=0 mid-window=0, O8 kiem=8 hold=0.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round313+314-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 314

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round314-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND314_T8_LIMITS.md` | gate-check PASS ngay trước ghi; TRƯỚC FREEZE |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round314-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND314_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round314-t8.txt` | NUL-delimited, 1 entry |

- Boot kit/tiền-DECODE phía T8: **041842c6**; boot GO/harness/O8/suite/nộp: **1e5edbca** (reboot giữa DECODE); kiểm lại trước `.done`.
- Harness **4/5 exit=0, verdict đầy đủ 5/5 pha** (webkit 84l10 exit=1); O8 **attempt1+attempt2+Chromium 21/21, gate poll-PASS (iii) phía T8 (T56 FULL tương tự)**; **F-268 tái hiện 2/9; P2 W7 không tái hiện cả hai engine; waiter MARKER GO giữ.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND314_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round314-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Webkit 84l10 exit=1 ở W1-lần1** (delta +2, 0→2, hạ-cánh-về-target=false) dù W2/E4 PASS và chromium 84l10 sạch trọn — 84l10-clean đề xuất GIỮ 0. Không chạy lại pha này (giữ số đo thật một lần như các đợt trước, parent phán).
- **F-268 tái hiện 2/9** (chromium 85m4 P4-lần3 +2, chromium 86n2 P4-lần1 +2) sau đợt 313 tái hiện 1/9 — chuỗi đề xuất GIỮ 0.
- **Reboot giữa DECODE** (boot 041842c6 → 1e5edbca, uptime -s 15:10:27Z, waiter bị giết) — relaunch waiter không ghi file lúc marker hiện, GO thật vẫn đòi dòng GO bình thường + 3 poll vắng; harness/O8/suite trọn trên boot mới.
- **Repair postboot hoàn tất muộn:** lib/gst thiếu ở selfcheck tiền-DECODE lẫn post-GO, chỉ đủ số (269/1624/1569) trong O8 gate poll 15:38–15:41Z — harness webkit vẫn chạy được trước repair xong, O8 gate poll đúng luật chờ poll-PASS thật.
- **Hai cửa W1 giữa suite + một lần mở lại lúc rerun** — LOG-HOLD/gate-block/SKIP hoạt động đúng, hai suite chạy lại trọn (o8gate 9/0, bootcheck 16/0); hai ứng viên ghi-trong-W1 tự khai ở §11 để parent phán.
- **P2 W7 không tái hiện cả hai engine** (webkit 1.604 ms, chromium 673 ms).
- Tên đường scratch giữ hậu tố `t8-295-run`/`t8-303-drivergo-test` trong log như các đợt trước — chỉ là tên, nội dung/thời gian thuộc đợt 314/boot ghi rõ trong log.
