# PHASE9 ROUND 313 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT TRƯỚC FREEZE 13:35Z — Harness 4/5 exit=0, verdict đầy đủ 4/5 pha trên boot 186daf4c (webkit 84l10 W2 PASS playhead 29,9 Δ=0 E4 PASS 3→3; webkit 85m4 P2 reset 1.634 ms P4 +1/+1/+1 P5 PASS seek kẹt 5 mẫu ~1,0 s; chromium 84l10 exit=1 FAIL harness ở W1-lần2 — video chưa phát thật, paused ct=1,555 playhead=1,433, không có verdict W2/E4; chromium 85m4 P2 882 ms P4 +2/+1/+1 P5 0 mẫu; chromium 86n2 P4 +1/+1/+1 P5 0 mẫu P6 trọn playhead 30/ct 29,937), O8 FULL attempt1+attempt2+Chromium 21/21 CẢ HAI lane gate poll-PASS (iii) thật (T8 DONE 12:44:08Z, T56 DONE 12:19:02Z đọc đĩa). F-268 TÁI HIỆN 1/9 (chromium 85m4 P4-lần1 delta +2), P2 W7 không tái hiện cả hai engine. Reboot trong suite cuối (boot 186daf4c chết, boot mới 1ad079bb uptime -s 12:51:57Z) — harness/O8 đã xong trước reboot; suite waiter-glob/bootcheck chạy lại trọn trên boot mới sau khi vá kit. Đề xuất parent: 84l10-clean 2 → 0 (chromium exit=1); 86n2-clean 53 → 54; stall 85m4 4 → 5; F-268 chuỗi đợt sạch 1 → 0; O8 chuỗi 2 → 3 (FULL attempt1 cả hai lane, gate poll-PASS thật cả hai).**
> Đợt mở sched 11:35:51Z 16/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. T8 nộp đủ 3 cờ TRƯỚC FREEZE. Boot mở đợt 186daf4c-3b63-4a1e-8c56-174db0c7865a (uptime -s 11:23:24Z, btime 1797420204); reboot trong suite cuối → boot 1ad079bb-bfa1-4324-b60f-59cddad27ec7 (uptime -s 12:51:57Z, btime 1797425517). Số boot/reboot parent phán.

## §1. Verdict — ĐO MỚI 313 (parent quyết FINAL)

- **Kit dựng sớm + suite tiền-DECODE chỉ suite ngắn:** gate PASS 11:39:23–11:39:54Z, kit `round313-t8/` dựng từ round312-t8 trước marker; syntax OK (bash -n + ast.parse + node --check). Selfcheck tiền-DECODE 11:40:26Z exit=0 (lib 6/6 CÓ, gst 269, inspect 1624, dpkg 1569); suite ngắn drivergo 5 PASS xong 11:41:47Z — cả hai xong TRƯỚC marker (waiter thấy marker 11:44:29Z). O8 glob bổ sung round313-t56/t5 + giữ round312-t56/t5 ở CẢ HAI danh sách dir (suite o8gate-glob 9 PASS, 124 dir). Gate/marker-gate kiểm cả đường marker round312 + round313 (t4/p3, -ACTIVE/-MEASURING).
- **Chờ GO đúng luật:** waiter start 11:41:59Z; marker thấy 11:44:29Z (`/tmp/DECODE-MEASURING`), dòng `MARKER DECODE-MEASURING GO (driver-313 ket thuc binh thuong)` thấy 12:22:01Z, waiter GO 12:23:01Z sau 3 poll vắng, gate PASS, selfcheck/fixtures exit=0, harness launch 12:23:47Z trên boot 186daf4c.
- **Harness — 4/5 exit=0, verdict đầy đủ 4/5 pha** (12:23:47–12:38:58Z, boot 186daf4c; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 84l10=0/85m4=0/86n2=-1 chromium 84l10=1/85m4=0/86n2=0):
  - webkit 84l10 **exit=0** (12:23:50–12:26:04Z, acquire 0 s): W1 +1×3 (0→1, 1→2, 2→3), **W2 PASS playhead cuối 29,9 Δ=0**, E4 PASS 3→3, live_diags=0.
  - webkit 85m4 **exit=0, CÓ verdict — không lock-skip** (acquire 15 s, chạy 12:26:20–12:30:42Z): P1/P3 PASS, **P2 PASS reset 1.634 ms extraEvents=[] (W7 không tái hiện phía webkit)**, P4 **delta +1/+1/+1** (đồng bộ 18,3/19,2/15,6 s), **P5 PASS seek kẹt dài nhất 5 mẫu (~1,0 s)**.
  - chromium 84l10 **exit=1** (12:30:58–12:31:41Z): W1-lần1 delta +1 PASS, **W1-lần2 FAIL harness: video chưa phát thật trước khi ép ended (paused=true, ct=1,555, playhead=1,433, readyState=4)** — không có verdict W2/E4 phía chromium. Đây là fail điều kiện tiên quyết của harness dưới load (load5=5,61 lúc acquire), không phải verdict sản phẩm; nhưng pha không trọn nên 84l10 không clean đợt này.
  - chromium 85m4 exit=0 (12:31:58–12:34:36Z): P1/P3 PASS, **P2 PASS reset 882 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +2/+1/+1**, P5 PASS seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (12:34:52–12:38:57Z): P3 PASS, P4 **delta +1/+1/+1**, **P5 PASS 0 mẫu**, P6 trọn (playhead 30/ct 29,937).
- **O8 FULL cả hai lane, gate poll-PASS (iii) thật cả hai:** T8 pre-o8 gate PASS 12:39:06Z, lock acquired 12:39:13Z; **O8-GATE poll=1 PASS qua poll-PASS (iii)** (`round313-t56/t5-postboot-poll0-186daf4c.log`) **gst_so=269 gst_deb=269 inspect=1624 dpkg=1569**. WebKit attempt1 **21/21 exit=0** (12:39:15–12:41:06Z), attempt2 **21/21 exit=0** (12:41:06–12:42:50Z), Chromium **21/21 exit=0** (12:42:50–12:44:08Z); O8 DONE 12:44:08Z webkit1=0 webkit2=0 chromium=0, phase-gate O8 kiem=8 hold=0. **T56-313 O8 attempt1 21/21 + attempt2 21/21 + Chromium 21/21, gate poll=1 poll-PASS (iii) 11:41:52Z gst_so=269 inspect=1624 dpkg=1569, DONE 12:19:02Z (đọc đĩa `round313-t56/o8-313t56.log` + T56 LIMITS §5) — FULL attempt1 cả hai lane trọn vẹn, đề xuất chuỗi O8 2 → 3, parent phán FINAL.**
- **F-268 TÁI HIỆN 1/9:** P4 delta +2 ở chromium 85m4 P4-lần1; 8/9 còn lại delta +1. Chuỗi đợt sạch đề xuất **1 → 0**, parent phán.
- **P2 W7:** không tái hiện cả hai engine (webkit 1.634 ms, chromium 882 ms, extraEvents=[] cả hai).
- **Đề xuất chuỗi:** 84l10-clean **2 → 0** (webkit sạch nhưng chromium exit=1, không verdict W2/E4); 86n2-clean **53 → 54**; stall 85m4 **4 → 5** (P5 PASS, seek kẹt webkit 5 mẫu ~1,0 s); F-268 **1 → 0**; O8 **2 → 3**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-312 §14.2 (m),(q)

- Đợt 312 (parent §14.2 (m)): harness 5/5 exit=0 verdict đầy đủ, O8 attempt1 FULL cả hai lane nhưng attempt2 phía T8 exit=2 + gate harness-6/6 nên chuỗi O8 GIỮ 2; **84l10-clean 1 → 2, 86n2-clean 52 → 53, stall 85m4 3 → 4 caveat seek kẹt 41 mẫu, F-268 không tái hiện chuỗi đợt sạch 0 → 1, W7 không tái hiện cả hai engine**. (q)-312 bàn giao T8-313: harness/O8 verdict đầy đủ + nộp trước FREEZE — O8 ĐẠT trọn (FULL cả hai lane), harness verdict 4/5 pha (chromium 84l10 exit=1), nộp trước FREEZE.
- **Boot:** 186daf4c mở đợt (uptime -s 11:23:24Z, btime 1797420204), harness/O8 trên boot này; reboot trong suite cuối (boot mới 1ad079bb, uptime -s 12:51:57Z, btime 1797425517), suite chạy lại + nộp trên boot mới, kiểm lại trước nộp. Số boot/reboot parent phán.

## §3. Kit

- Kit `round313-t8/` dựng 11:39:54Z TRƯỚC marker (gate-check mọi đường marker 312+313 `|| exit 1` cùng lệnh) từ round312-t8: script .sh + .py/.mjs + smoke/*.sh, sed 312t8→313t8/round312-t8→round313-t8/driver-312→313, boot 186daf4c, btime 1797420204, waiter deadline 14:10Z epoch 1797430200, wait-gate 13:35; O8 glob bổ sung round313-t56/t5 + giữ round312-t56/t5 ở cả hai danh sách dir (124 dir); bash -n + ast.parse + node --check OK.
- **Lỗi transform kit của T8-313 (tự khai):** bản dựng đầu wait-gate chỉ kiểm `round313-t4/.done` + poll round313, trong khi test-waiter-glob dùng thư mục giả round312 → suite waiter-glob lần 1 **19 PASS / 2 FAIL** (W0 grep + W8a timeout 124). Vá 12:54:45Z gate-checked: wait-gate chấp nhận cả round313 + round312 (.done + poll), test W0 grep round313; chạy lại **21 PASS / 0 FAIL** (12:55:10–12:59:10Z, boot mới). Không ảnh hưởng harness/O8 (wait-gate không nằm trên đường harness).
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh.

## §4. POSTBOOT

- Selfcheck tiền-DECODE 11:40:26Z và post-GO 12:23:06Z (boot 186daf4c) exit=0: lib 6/6 CÓ, gst 269, inspect 1624, dpkg 1569. O8 gate T8 poll=1 poll-PASS (iii) gst_so=269 inspect=1624 dpkg=1569 lúc 12:39:15Z; T56 gate poll-PASS (iii) cùng số lúc 11:41:52Z. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker thấy 11:44:29Z, dòng GO bình thường 12:22:01Z, waiter GO 12:23:01Z. T8 0 launch harness/fixtures trong cửa.
- Lock: mọi pha acquire ≤15 s, 0 lock-skip; O8 T8 acquired 12:39:13Z (T56 đã chạy trước, DONE 12:19:02Z).
- Src lúc O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-Y0EnfW16.js` (mtime 11:41:14Z — flip từ DsQD9ZZ3 của 312 trước marker DECODE, build của lane khác, không phải T8; harness/O8 đo trên bundle này).

## §6. O8 — FULL cả hai lane

- T8 gate **poll-PASS (iii)** gst_so=269 inspect=1624 dpkg=1569; WebKit attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 12:44:08Z. T56-313 gate **poll-PASS (iii)** cùng số; attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 12:19:02Z. Chuỗi O8 đề xuất 2 → 3, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit verdict đầy đủ P1–P5 PASS, P5 seek kẹt 5 mẫu (~1,0 s), chromium P5 0 mẫu — đề xuất **4 → 5**.
- 84l10 **2 → 0 đề xuất** (chromium exit=1 W1-lần2, không verdict W2/E4); 86n2 **53 → 54** (P5 0 mẫu, P6 trọn); F-268 **tái hiện 1/9, chuỗi đề xuất 1 → 0**; P2 W7 không tái hiện cả hai engine (1.634/882 ms).

## §8. Bundle + src

- Bundle `index-Y0EnfW16.js` (flip từ DsQD9ZZ3 đợt 312, mtime 11:41:14Z trước marker); preview.tsx `0160a9e2` — không đổi.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log (drivergo cũng đã chạy tiền-DECODE 11:41Z 5 PASS). Reboot giữa suite bootcheck lần 1 (process SIGTERM, boot 186daf4c → 1ad079bb); waiter-glob + bootcheck chạy lại trên boot mới:

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (12:44:14–12:45:07Z; gồm D5 resume) |
| test-waiter-glob | lần 1 **19 PASS / 2 FAIL** exit=1 (12:45:12–12:51:18Z, lỗi transform kit §3) → vá kit → chạy lại **21 PASS / 0 FAIL / 0 SKIP** exit=0 (12:55:10–12:59:10Z, boot 1ad079bb) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (12:51:23–12:51:34Z; 124 dir, G5b hai danh sách đồng nhất) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (12:51:39–12:51:54Z) |
| test-bootcheck-waiter | lần 1 bị reboot cắt giữa chừng (log dở tới G3) → chạy lại **14 PASS / 2 FAIL** exit=1 (12:59:15–13:00:20Z, W2/C2 expect boot cũ 186daf4c hard-code trong smoke extract) → chạy lại EXPECT-BOOT-LIVE (boot 1ad079bb/btime 1797425517) **16 PASS / 0 FAIL / 0 SKIP** exit=0 (13:01:23–13:02:29Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log. ALL-T8-313 suite xong 13:02:29Z (sau reboot + 2 lần chạy lại, ghi rõ từng lần, không giấu lần FAIL).

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-313 O8 cross-check:** attempt1 21/21 + attempt2 21/21 + Chromium 21/21, DONE 12:19:02Z, gate poll=1 poll-PASS (iii) 11:41:52Z gst_so=269 inspect=1624 dpkg=1569 (`round313-t56/o8-313t56.log`, T56 LIMITS §5) — T56 FULL, T8 FULL, đề xuất chuỗi 2 → 3. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 11:39:54Z, selfcheck 11:40:26Z, drivergo xong 11:41:47Z — tất cả trước marker waiter thấy 11:44:29Z; GO thật 12:23:01Z sau dòng GO bình thường 12:22:01Z + 3 poll vắng. **0 ứng viên ghi-trong-cửa phía T8 theo gate log** (chỉ suite ngắn tiền-DECODE; log waiter giữ ở session buffer, không ghi file trong cửa).
- W1: không cửa W1 nào chặn T8 đợt này theo gate log (phase-gate harness kiem=17 hold=0 mid-window=0, O8 kiem=8 hold=0; mọi gate-check PASS); 0 ứng viên ghi-trong-W1 của T8 theo gate log.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round312+313-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 313

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round313-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND313_T8_LIMITS.md` | gate-check PASS ngay trước ghi; TRƯỚC FREEZE |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round313-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND313_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round313-t8.txt` | NUL-delimited, 1 entry |

- Boot harness/O8 phía T8: **186daf4c**; boot suite chạy lại/nộp: **1ad079bb** (reboot trong suite cuối); kiểm lại trước `.done`.
- Harness **4/5 exit=0, verdict đầy đủ 4/5 pha** (chromium 84l10 exit=1); O8 **attempt1+attempt2+Chromium 21/21, gate poll-PASS (iii) phía T8 (T56 FULL tương tự)**; **F-268 tái hiện 1/9; P2 W7 không tái hiện cả hai engine; waiter MARKER GO giữ.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND313_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round313-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Chromium 84l10 exit=1 ở W1-lần2** (video chưa phát thật, paused ct=1,555) dưới load5=5,61 — fail điều kiện harness, không verdict W2/E4; 84l10-clean đề xuất 2 → 0 dù webkit sạch trọn. Không chạy lại pha này (giữ số đo thật một lần như các đợt trước, parent phán).
- **F-268 tái hiện 1/9** (chromium 85m4 P4-lần1 delta +2) sau đợt 312 sạch 0/9 — chuỗi đề xuất 1 → 0.
- **Reboot trong suite cuối** (boot 186daf4c → 1ad079bb, uptime -s 12:51:57Z, process suite SIGTERM) — harness/O8 đã xong trước reboot nên verdict không đổi; suite bootcheck chạy lại 2 lần (14/2 do expect boot cũ hard-code → 16/0 với EXPECT-BOOT-LIVE), ghi rõ cả hai.
- **Lỗi transform kit waiter-glob** (19/2 FAIL lần 1) do dựng kit chọn lọc thay vì blanket sed như các đợt trước — vá wait-gate chấp nhận cả round312+313 rồi chạy lại 21/0. Bài học: sau khi dựng kit, kiểm tính nhất quán test↔waiter (thư mục giả trong test phải khớp đường waiter kiểm) trước DECODE.
- **P2 W7 không tái hiện cả hai engine** (webkit 1.634 ms, chromium 882 ms).
- Tên đường scratch giữ hậu tố `t8-295-run`/`t8-303-drivergo-test` trong log như các đợt trước — chỉ là tên, nội dung/thời gian thuộc đợt 313/boot ghi rõ trong log.
