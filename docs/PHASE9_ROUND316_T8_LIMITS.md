# PHASE9 ROUND 316 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT TRƯỚC FREEZE 22:35Z — Harness 5/5 exit=0, verdict đầy đủ 5/5 pha (webkit 84l10 exit=0 W1 +1×3, W2 PASS playhead 30 Δ=1, E4 PASS 4→4; webkit 85m4 P2 reset 2.090 ms, P4 +1/+1/+1, P5 PASS seek kẹt 5 mẫu ~1,0 s; chromium 84l10 exit=0 W1 +1×3, W2 PASS 29,933 Δ=0, E4 PASS 6→6; chromium 85m4 P2 595 ms, P4 +1/+1/+1, P5 0 mẫu; chromium 86n2 P4 +1/+1/+1, P5 0 mẫu, P6 trọn playhead 30/ct 29,957), O8 FULL attempt1 cả hai lane gate poll-PASS (iii) poll=1 thật (T8 attempt1 21/21 + attempt2 21/21 + Chromium 21/21 DONE 22:03:45Z; T56 attempt1 21/21 + attempt2 21/21 + Chromium 21/21 DONE 22:00:23Z đọc đĩa). F-268 KHÔNG tái hiện 0/9, P2 W7 không tái hiện cả hai engine. Reboot giữa DECODE sang boot 8374009b — harness/O8 đo trên boot mới sau GO resume. Đề xuất parent: 84l10-clean 1 → 2; 86n2-clean 56 → 57; stall 85m4 7 → 8 kèm caveat seek kẹt webkit 5 mẫu; F-268 chuỗi đợt sạch 0 → 1; O8 chuỗi 0 → 1.**
> Đợt mở sched 20:35:51Z 16/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. T8 nộp đủ 3 cờ TRƯỚC FREEZE. Boot mở đợt 740a2fac-081b-453c-b4db-f4429f5b23aa (uptime -s 20:34:29Z, btime 1797453269); reboot giữa cửa DECODE sang 8374009b-73c9-40d2-94d0-f78325967aee (uptime -s 21:22:40Z, btime 1797456160) — kit/selfcheck/drivergo tiền-DECODE trên 740a2fac, GO/harness/O8/suite/nộp trên 8374009b, kiểm lại trước nộp. Số boot/reboot parent phán.

## §1. Verdict — ĐO MỚI 316 (parent quyết FINAL)

- **Kit dựng sớm + suite tiền-DECODE chỉ suite ngắn:** kit `round316-t8/` dựng 20:50:49Z từ round315-t8 (26 file script, gate inline PASS trước ghi), transform 315→316/314→315/313→314, boot 740a2fac, btime 1797453269, waiter deadline 23:10Z epoch 1797462600, wait-gate 22:35; syntax OK (bash -n + ast.parse + node --check). Selfcheck tiền-DECODE 20:51:17Z exit=0 (lib 0/6 CÓ, gst .so 0, gst-inspect VẮNG, dpkg.log 52 — replay chưa xong trên boot mở đợt); suite ngắn drivergo 5 PASS xong 20:52:23Z — cả hai xong TRƯỚC marker waiter thấy 20:56:15Z. Gate/marker-gate/phase-gate kiểm đường marker round316 + round315 (t4/p3, -ACTIVE/-MEASURING).
- **Chờ GO + reboot giữa cửa:** waiter start 20:52:45Z; marker thấy 20:56:15Z (`/tmp/DECODE-MEASURING`), driver-316 đặt marker 20:59:08Z; **reboot 21:22:40Z sang 8374009b giữa pass c** (waiter chết theo reboot, 0 ghi trong cửa phía T8); P3 resume c/d 21:24:38Z đặt lại marker, dòng GO bình thường resume 21:35:39Z; T8 relaunch waiter sau GO (gate PASS 21:37:10Z), GO thật 21:38:10Z sau 3 poll vắng, gate PASS, selfcheck/fixtures exit=0, harness launch 21:39:09Z trên boot 8374009b.
- **Harness — 5/5 exit=0, verdict đầy đủ 5/5 pha** (21:39:09–21:55:35Z, boot 8374009b; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 84l10=0/85m4=0/86n2=-1 chromium 84l10=0/85m4=0/86n2=0):
  - webkit 84l10 **exit=0** (21:39:15–21:42:48Z): W1 **delta +1×3 PASS**, **W2 PASS playhead cuối 30 Δ=1** (restart tự nhiên Δ=1 — ghi rõ, khác Δ=0 đợt 315), E4 PASS restart 4→4, live_diags=0.
  - webkit 85m4 **exit=0, CÓ verdict — không lock-skip** (acquire 21:42:49–21:43:04Z, chạy 21:43:04–21:47:03Z): P1/P3 PASS, **P2 PASS reset 2.090 ms extraEvents=[] (W7 không tái hiện phía webkit)**, P4 **delta +1/+1/+1** (đồng bộ 8,1/8,0/11,2 s), **P5 PASS seek kẹt dài nhất 5 mẫu (~1,0 s)**.
  - chromium 84l10 **exit=0** (21:47:19–21:48:30Z): W1 **delta +1×3 PASS**, **W2 PASS playhead cuối 29,933 Δ=0**, E4 PASS restart 6→6.
  - chromium 85m4 exit=0 (21:48:45–21:50:59Z): P1/P3 PASS, **P2 PASS reset 595 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +1/+1/+1**, P5 PASS seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (21:51:15–21:55:32Z): P3 PASS, P4 **delta +1/+1/+1**, **P5 PASS 0 mẫu**, P6 trọn (playhead 30/ct 29,957).
- **O8 FULL attempt1 cả hai lane, gate poll-PASS (iii) thật:** T8 pre-o8 gate PASS 21:55:40Z, lock acquired 22:00:25Z (chờ T56 release), **O8-GATE poll=1 PASS qua poll-PASS (iii)** (`round316-t56/t5-postboot-poll1-8374009b.log`) **gst_so=269 gst_deb=269 inspect=1624 dpkg=1173**. WebKit attempt1 **21/21 exit=0** (22:00:26–22:01:34Z), attempt2 **21/21 exit=0** (22:01:34–22:02:35Z), Chromium **21/21 exit=0** (22:02:35–22:03:44Z); O8 DONE 22:03:45Z webkit1=0 webkit2=0 chromium=0, phase-gate O8 kiem=8 hold=0 mid-window=0. **T56-316 O8 attempt1 21/21 (21:55:42–21:57:37Z) + attempt2 21/21 (21:57:37–21:59:17Z) + Chromium 21/21, DONE 22:00:23Z, gate poll=1 poll-PASS (iii) 21:55:42Z gst_so=269 inspect=1624 dpkg=1173 (đọc đĩa `round316-t56/o8-316t56.log`). Đề xuất chuỗi O8 0 → 1, parent phán FINAL.**
- **F-268 KHÔNG tái hiện 0/9:** cả 9 P4 delta +1. Chuỗi đợt sạch đề xuất **0 → 1**, parent phán.
- **P2 W7:** không tái hiện cả hai engine (webkit 2.090 ms, chromium 595 ms, extraEvents=[] cả hai).
- **Đề xuất chuỗi:** 84l10-clean **1 → 2** (cả hai engine exit=0, W1/W2/E4 PASS trọn, caveat W2 webkit Δ=1); 86n2-clean **56 → 57**; stall 85m4 **7 → 8** (P5 PASS, seek kẹt webkit 5 mẫu ~1,0 s); F-268 **0 → 1**; O8 **0 → 1**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-315 §14.2 (m),(q)

- Đợt 315 (parent §14.2 (m)): O8 attempt1 KHÔNG FULL cả hai lane, chuỗi O8 4 → 0; harness 5/5 exit=0 verdict 5/5, **84l10-clean 0 → 1, 86n2-clean 55 → 56, stall 85m4 6 → 7 caveat seek kẹt 16 mẫu, F-268 tái hiện 1/9 chuỗi đợt sạch GIỮ 0, W7 không tái hiện cả hai engine**. (q)-315 bàn giao T8-316: harness/O8 verdict đầy đủ + nộp trước FREEZE — harness ĐẠT trọn 5/5, O8 FULL attempt1 cả hai lane, nộp trước FREEZE.
- **Boot:** 740a2fac mở đợt (uptime -s 20:34:29Z, btime 1797453269), kit/selfcheck/drivergo/waiter đầu trên boot này; reboot 21:22:40Z sang 8374009b (btime 1797456160) giữa DECODE; GO/harness/O8/suite/nộp trên 8374009b, kiểm lại trước nộp. Số boot/reboot parent phán.

## §3. Kit

- Kit `round316-t8/` dựng 20:50:49Z TRƯỚC marker (gate inline mọi đường marker 316+315 `|| exit 1` cùng lệnh) từ round315-t8: 26 script .sh/.py/.mjs, transform 315→316/314→315/313→314, marker/waiter đường round316 + round315, boot 740a2fac, btime 1797453269, waiter deadline 23:10Z epoch 1797462600, wait-gate 22:35; O8 glob 124 dir (round316-t56/t5 + round315-t56/t5 ở cả hai danh sách — ghi rõ); bash -n + ast.parse + node --check OK. Sau reboot, EXPECT-BOOT lấy live 8374009b qua run-after-go (không sửa kit trong cửa).
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh.

## §4. POSTBOOT

- Selfcheck tiền-DECODE 20:51:17Z exit=0 trên 740a2fac: lib 0/6 CÓ, gst .so 0, gst-inspect VẮNG, dpkg.log 52 (replay chưa xong). Selfcheck post-GO 21:38:16Z exit=0 trên 8374009b: lib 4/6 CÓ (gstreamer/EGL/dw/libevent CÓ; avif/evdev THIẾU), gst-inspect VẮNG, plugin .so 2, dpkg.log 268, gst-plugin-scanner VẮNG (replay chưa trọn lúc GO). O8 gate T8 poll=1 poll-PASS (iii) gst_so=269 inspect=1624 dpkg=1173 lúc 22:00:26Z; T56 gate poll=1 poll-PASS (iii) cùng số lúc 21:55:42Z (đọc đĩa). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker thấy 20:56:15Z, driver đặt 20:59:08Z, reboot 21:22:40Z, resume đặt lại 21:24:38Z, GO resume bình thường 21:35:39Z, GO thật phía T8 21:38:10Z. T8 0 launch harness/fixtures trong cửa.
- Lock: mọi pha acquire ≤15 s, 0 lock-skip; O8 T8 acquired 22:00:25Z sau khi chờ lock T56 từ 21:55:41Z.
- Src lúc O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-Y0EnfW16.js` 1.863.809 B (mtime 22:02Z lúc kiểm, cùng tên/size bundle 315, không flip).

## §6. O8 — FULL attempt1 cả hai lane

- T8 gate **poll-PASS (iii) poll=1** gst_so=269 inspect=1624 dpkg=1173; WebKit attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 22:03:45Z. T56-316 gate **poll-PASS (iii) poll=1** cùng số; attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 22:00:23Z (đọc đĩa). Chuỗi O8 đề xuất 0 → 1, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit verdict đầy đủ P1–P5 PASS, P5 seek kẹt 5 mẫu (~1,0 s), chromium P5 0 mẫu — đề xuất **7 → 8** kèm caveat.
- 84l10 **1 → 2 đề xuất** (cả hai engine exit=0 trọn, caveat W2 webkit Δ=1); 86n2 **56 → 57** (P5 0 mẫu, P6 trọn); F-268 **không tái hiện 0/9, chuỗi đề xuất 0 → 1**; P2 W7 không tái hiện cả hai engine (2.090/595 ms).

## §8. Bundle + src

- Bundle `index-Y0EnfW16.js` 1.863.809 B (không flip từ 315); preview.tsx `0160a9e2` — không đổi.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log (drivergo cũng đã chạy tiền-DECODE 20:51Z 5 PASS). Cửa W1 mở giữa suite bootcheck-waiter (marker-hold 22:10:35Z, LOG-HOLD tới 22:14:40Z) — 4 khối SKIP ghi rõ, chạy lại sau khi cửa đóng:

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (22:03:50–22:04:44Z; gồm D5 resume) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (22:04:49–22:08:54Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (22:08:59–22:09:10Z; 124 dir, G5b hai danh sách đồng nhất) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (22:09:15–22:09:30Z) |
| test-bootcheck-waiter | lần 1 **11 PASS / 0 FAIL / 4 SKIP** exit=2 (22:09:35–22:10:35Z, W1 marker-hold G5/G6/H1/M1, LOG-HOLD tới 22:14:40Z) → chạy lại thiếu env EXPECT **14 PASS / 2 FAIL** exit=1 (22:15:38–22:16:43Z, W2/C2 FAIL vì EXPECT mặc định boot 740a2fac đã chết — ghi rõ, không giấu) → chạy lại với EXPECT-BOOT-LIVE 8374009b **16 PASS / 0 FAIL / 0 SKIP** exit=0 (22:18:25–22:19:31Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log. ALL-T8-316 suite xong 22:14:40Z; bootcheck chạy lại trọn xong 22:19:31Z, ghi rõ từng lần, không giấu lần SKIP/FAIL.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-316 O8 cross-check:** attempt1 21/21 (21:55:42–21:57:37Z) + attempt2 21/21 (21:57:37–21:59:17Z) + Chromium 21/21 (21:59:17–22:00:23Z), DONE 22:00:23Z, gate poll=1 poll-PASS (iii) 21:55:42Z gst_so=269 inspect=1624 dpkg=1173 (`round316-t56/o8-316t56.log`). FULL attempt1 cả hai lane, đề xuất chuỗi 0 → 1. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 20:50:49Z, selfcheck 20:51:17Z, drivergo xong 20:52:23Z, waiter launch 20:52:45Z — tất cả trước marker waiter thấy 20:56:15Z; reboot 21:22:40Z giết waiter giữa cửa (0 ghi phía T8 trong cửa, log waiter giữ ở session buffer); relaunch waiter chỉ sau GO resume 21:35:39Z với gate PASS 21:37:10Z, GO thật 21:38:10Z. **0 ứng viên ghi-trong-cửa DECODE phía T8 theo gate log.**
- W1: cửa W1 mở giữa suite bootcheck-waiter (marker-hold 22:10:35Z, LOG-HOLD 22:10:35–22:14:40Z, 4 khối SKIP không ghi). **Tự khai ứng viên ghi-trong-W1 để parent phán:** (1) test-bootcheck-waiter lần 1 launch 22:09:35Z gate PASS, W1 mở trong lúc suite chạy (marker-hold từ 22:10:35Z), ghi nội bộ của suite trước thời điểm hold không xác định được thời điểm mở cửa chính xác từ phía T8 là ứng viên. Ngoài ứng viên tự khai này: log suite LOG-HOLD không flush trong cửa, phase-gate harness kiem=17 hold=0 mid-window=0, O8 kiem=8 hold=0 mid-window=0.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round316+315-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 316

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round316-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND316_T8_LIMITS.md` | gate-check PASS ngay trước ghi; TRƯỚC FREEZE |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round316-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND316_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round316-t8.txt` | NUL-delimited, 1 entry |

- Boot kit/tiền-DECODE phía T8: **740a2fac**; GO/harness/O8/suite/nộp: **8374009b** (reboot giữa DECODE); kiểm lại trước `.done`.
- Harness **5/5 exit=0, verdict đầy đủ 5/5 pha**; O8 **FULL attempt1 cả hai lane, gate poll-PASS (iii)**; **F-268 không tái hiện 0/9; P2 W7 không tái hiện cả hai engine; waiter MARKER GO giữ.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND316_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round316-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Reboot giữa DECODE** (21:22:40Z, 740a2fac → 8374009b) giết waiter T8; relaunch chỉ sau GO resume + gate PASS — harness/O8 đo trọn trên boot mới, verdict đầy đủ 5/5 pha + O8 FULL.
- **W2 webkit Δ=1** (restart tự nhiên 1 lần, W2 vẫn PASS playhead 30) so với Δ=0 đợt 315 — ghi caveat kèm đề xuất 84l10-clean 1 → 2, parent phán.
- **F-268 không tái hiện 0/9** sau đợt 315 tái hiện 1/9 — chuỗi đề xuất 0 → 1.
- **Seek kẹt webkit 85m4 P5 giảm 5 mẫu (~1,0 s)** so với 16 mẫu đợt 315, P5 PASS — stall đề xuất 7 → 8 kèm caveat, parent phán.
- **Một cửa W1** giữa suite bootcheck (LOG-HOLD/SKIP đúng luật, chạy lại trọn 16/0/0 sau khi cấp EXPECT-BOOT-LIVE; lần chạy lại thiếu env 14/2 FAIL ghi rõ) — một ứng viên ghi-trong-W1 tự khai ở §11 để parent phán.
- **P2 W7 không tái hiện cả hai engine** (webkit 2.090 ms, chromium 595 ms).
- Tên đường scratch giữ hậu tố `t8-295-run`/`t8-303-drivergo-test` trong log như các đợt trước — chỉ là tên, nội dung/thời gian thuộc đợt 316/boot ghi rõ trong log.
