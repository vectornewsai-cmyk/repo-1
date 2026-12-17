# PHASE9 ROUND 312 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT TRƯỚC FREEZE 10:35Z — Harness 5/5 exit=0 verdict đầy đủ cả 5 pha trên boot resume fa341ec0 (webkit 84l10 W2 PASS playhead 30 Δ=0 E4 PASS 4→4; webkit 85m4 P2 reset 1.383 ms P4 +1/+1/+1 P5 PASS seek kẹt 41 mẫu ~8,2 s; chromium 84l10 exit=0 W2 PASS Δ=0 W1-lần3 delta +2 artifact ended; chromium 85m4 P2 645 ms P4 +1/+1/+1 P5 0 mẫu; chromium 86n2 P4 +1/+1/+1 P5 0 mẫu P6 trọn playhead/ct 30), O8 attempt1 FULL 21/21 CẢ HAI lane nhưng T8 attempt2 exit=2 harness lỗi page.goto + gate T8 harness-6/6 (không poll-PASS (iii)), T56 attempt1+attempt2+Chromium 21/21 gate poll-PASS (iii) DONE 10:04:00Z đọc đĩa. F-268 KHÔNG tái hiện (P4 9/9 delta +1), P2 W7 không tái hiện cả hai engine. Reboot ngay sau GO (boot 8be502ea chết 09:37:57Z, harness lần 1 bị giết lúc lock-acquire webkit 84l10, boot mới fa341ec0) — resume chạy lại trọn harness/O8/suite trên boot mới. Đề xuất parent: 84l10-clean 1 → 2; 86n2-clean 52 → 53; stall 85m4 3 → 4 kèm caveat seek kẹt webkit 41 mẫu ~8,2 s; F-268 chuỗi đợt sạch 0 → 1; O8 chuỗi GIỮ 2 (attempt1 FULL cả hai lane nhưng gate/attempt2 phía T8 có caveat — parent phán FINAL).**
> Đợt mở sched 08:35:51Z 16/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. T8 nộp đủ 3 cờ TRƯỚC FREEZE. Boot mở đợt 8be502ea-dd30-44e9-9f03-391b3f9988a2 (uptime -s 08:35:01Z, btime 1797410101); reboot trong đợt 09:37:57Z → boot fa341ec0-d60d-4487-aa79-e5616dd9c125 (btime 1797413877). Số boot/reboot parent phán.

## §1. Verdict — ĐO MỚI 312 (parent quyết FINAL)

- **Kit dựng sớm + suite tiền-DECODE chỉ suite ngắn:** gate PASS 08:39:23–08:39:28Z, kit `round312-t8/` dựng từ round311-t8 trước marker; syntax OK (bash -n + ast.parse + node --check). Selfcheck tiền-DECODE 08:39:52Z exit=0 (lib 6/6 CÓ, gst 269, inspect 1624, dpkg 1569); suite ngắn drivergo 5 PASS xong 08:40:54Z — cả hai xong TRƯỚC marker (waiter thấy marker 08:44:44Z). O8 glob bổ sung round312-t56/t5 + giữ round311-t56/t5 ở CẢ HAI danh sách dir (suite o8gate-glob 9 PASS, 122 dir).
- **Chờ GO đúng luật:** waiter start 08:41:14Z; marker thấy 08:44:44Z (`/tmp/DECODE-MEASURING`), dòng `MARKER DECODE-MEASURING GO (driver-312 ket thuc binh thuong)` thấy 09:36:18Z, waiter GO 09:37:18Z sau 3 poll vắng, gate PASS, selfcheck/fixtures exit=0, harness launch lần 1 09:38:20Z trên boot 8be502ea.
- **Reboot ngay sau GO / đầu harness lần 1:** máy reboot 09:37:57Z (boot mới fa341ec0) — harness lần 1 bị giết lúc webkit 84l10 lock-acquire 09:38:24Z, chưa pha nào có verdict. Resume 09:39:18Z gate PASS: waiter thấy dòng GO bình thường có sẵn + marker vắng 3 poll → GO 09:40:18Z, selfcheck/fixtures exit=0, harness launch lại 09:41:17Z trên boot fa341ec0 (EXPECT-BOOT-LIVE). Verdict dưới đây là của lượt resume trọn vẹn; lượt 1 chỉ ghi làm bằng chứng reboot, không tính verdict.
- **Harness resume — 5/5 exit=0, verdict đầy đủ 5/5 pha** (09:41:17–09:56:22Z, boot fa341ec0; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 84l10=0/85m4=0/86n2=-1 chromium 84l10=0/85m4=0/86n2=0):
  - webkit 84l10 **exit=0** (09:41:21–09:43:46Z, acquire 0 s): W1 +1×3 (0→1, 1→2, 2→3), **W2 PASS playhead cuối 30 Δ=0**, E4 PASS 4→4, live_diags=0.
  - webkit 85m4 **exit=0, CÓ verdict — không lock-skip** (acquire 15 s, chạy 09:44:02–09:47:43Z): P1/P3 PASS, **P2 PASS reset 1.383 ms extraEvents=[] (W7 không tái hiện phía webkit)**, P4 **delta +1/+1/+1** (đồng bộ 16,7/18,8/15,7 s), **P5 PASS seek kẹt dài nhất 41 mẫu (~8,2 s)**.
  - chromium 84l10 **exit=0** (09:47:58–09:49:21Z): W1-lần1/lần2 delta +1/+1, W1-lần3 delta +2 (ghi chú artifact bắn lặp do ghi đè ended còn bật trong log), **W2 PASS playhead 30 Δ=0**, E4 PASS 6→6.
  - chromium 85m4 exit=0 (09:49:37–09:52:01Z): P1/P3 PASS, **P2 PASS reset 645 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +1/+1/+1**, P5 PASS seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (09:52:16–09:56:22Z): P3 PASS, P4 **delta +1/+1/+1**, **P5 PASS 0 mẫu**, P6 trọn (playhead 30/ct 30).
- **O8 attempt1 FULL cả hai lane, nhưng phía T8 có caveat gate + attempt2:** T8 pre-o8 gate PASS 09:56:30Z, lock acquired 09:56:37Z; **O8-GATE poll=1 PASS qua harness-6/6-on-boot (F-245-T8-1) gst_so=269 gst_deb=269 inspect=0 dpkg=2** — không phải poll-PASS (iii) hệ thống thật như 311 (boot mới chưa khôi phục lib hệ thống lúc selfcheck resume). WebKit attempt1 **21/21 exit=0** (09:56:37–09:58:26Z), attempt2 **exit=2** (09:58:26–09:58:45Z, `[o8w] HARNESS LỖI: page.goto: WebKit encountered an internal error`), Chromium **21/21 exit=0** (09:58:45–10:00:04Z); O8 DONE 10:00:04Z webkit1=0 webkit2=2 chromium=0, phase-gate O8 kiem=8 hold=0. **T56-312 O8 attempt1 21/21 exit=0 (10:00:08–10:01:43Z, gate poll=1 poll-PASS (iii) qua `t5-postboot-poll0-fa341ec0.log` gst_so=269 inspect=0 dpkg=889) → attempt2 21/21 + Chromium 21/21, DONE 10:04:00Z (đọc đĩa `round312-t56/o8-312t56.log`) — attempt1 FULL cả hai lane, nhưng T8 gate không poll-PASS (iii) + attempt2 lỗi harness, đề xuất chuỗi O8 GIỮ 2, parent phán FINAL có tính FULL-attempt1 hay không.**
- **F-268 KHÔNG tái hiện:** P4 delta +1 ở 9/9 lần (webkit 85m4 +1/+1/+1, chromium 85m4 +1/+1/+1, chromium 86n2 +1/+1/+1). Chuỗi đợt sạch đề xuất **0 → 1**, parent phán. (Delta +2 ở chromium 84l10 W1-lần3 là artifact ended của W1, không phải P4/F-268.)
- **P2 W7:** không tái hiện cả hai engine (webkit 1.383 ms, chromium 645 ms, extraEvents=[] cả hai).
- **Đề xuất chuỗi:** 84l10-clean **1 → 2** (cả hai engine exit=0, W2 Δ=0 cả hai; caveat chromium W1-lần3 delta +2 artifact ended — parent phán có phá clean hay không); 86n2-clean **52 → 53**; stall 85m4 **3 → 4** kèm caveat seek kẹt webkit 41 mẫu ~8,2 s (P5 PASS; tiền lệ 310 seek 13 mẫu / 311 seek 6 mẫu vẫn tính stall — 41 mẫu dài hơn hẳn, parent phán ngưỡng); F-268 **0 → 1**; O8 **GIỮ 2** (attempt1 FULL cả hai lane nhưng gate/attempt2 phía T8 caveat).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-311 §14.2 (m),(q)

- Đợt 311 (parent §14.2 (m)): harness 5/5 exit=0 verdict đầy đủ, O8 FULL attempt1 cả hai lane gate poll-PASS thật, chuỗi O8 1 → 2; **84l10-clean 0 → 1, 86n2-clean 51 → 52, stall 85m4 2 → 3 caveat seek kẹt 6 mẫu, F-268 tái hiện 1/9 chuỗi đợt sạch 1 → 0, W7 không tái hiện cả hai engine**. (q)-311 bàn giao T8-312: harness/O8 verdict đầy đủ 5/5 pha — ĐẠT (verdict 5/5 pha exit=0 cả 5, nộp trước FREEZE) dù reboot ngay sau GO buộc resume; O8 attempt1 FULL nhưng attempt2/gate phía T8 caveat.
- **Boot:** 8be502ea mở đợt (uptime -s 08:35:01Z, btime 1797410101), reboot 09:37:57Z → fa341ec0 (btime 1797413877) ngay sau GO/đầu harness lần 1; harness resume/O8/suite/nộp trên fa341ec0, kiểm lại trước nộp. Số boot/reboot parent phán.

## §3. Kit

- Kit `round312-t8/` dựng 08:39:23Z TRƯỚC marker (gate-check mọi đường marker 311+312 `|| exit 1` cùng lệnh) từ round311-t8: script .sh + .py/.mjs + smoke/*.sh, sed round311→312/311t8→312t8/driver-311→312, boot 8be502ea, btime 1797410101, waiter deadline 11:10Z epoch 1797419400, wait-gate 10:35; O8 glob bổ sung round312-t56/t5 + giữ round311-t56/t5 ở cả hai danh sách dir (122 dir); bash -n + ast.parse + node --check OK.
- Lock-retry webkit 85m4 giữ từ 310/311 — không kích hoạt (acquire 15 s).
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh. Resume sau reboot dùng EXPECT-BOOT-LIVE của run-after-go (boot mới tự nhận, không vá kit giữa đợt).

## §4. POSTBOOT

- Selfcheck tiền-DECODE 08:39:52Z (boot 8be502ea): lib 6/6 CÓ, gst 269, inspect 1624, dpkg 1569. Selfcheck post-GO lần 1 09:37:24Z (boot 8be502ea) exit=0 cùng số; resume 09:40:23Z (boot fa341ec0) exit=0 nhưng lib 6/6 THIẾU, plugin dir 0, dpkg 2 — hệ thống chưa khôi phục sau reboot. O8 gate T8 poll=1 harness-6/6-on-boot gst_so=269 inspect=0 dpkg=2 lúc 09:56:37Z; T56 gate poll-PASS (iii) gst_so=269 inspect=0 dpkg=889 lúc 10:00:08Z (debroot). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker thấy 08:44:44Z, dòng GO bình thường 09:36:18Z, waiter GO 09:37:18Z. T8 0 launch harness/fixtures trong cửa.
- Reboot 09:37:57Z giết harness lần 1 lúc lock-acquire webkit 84l10 (chưa pha nào có verdict); resume 09:39:18Z chạy lại trọn harness 5/5 trên boot mới — verdict tính lượt resume.
- Lock: mọi pha acquire ≤15 s, 0 lock-skip; O8 T8 acquired 09:56:37Z (không chờ lock T56 — T56 chạy sau, acquired 10:00:07Z).
- Src lúc O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-DsQD9ZZ3.js` (đã flip từ Dv4FYc5Y của 311 — build của lane khác, không phải T8).

## §6. O8 — attempt1 FULL cả hai lane, caveat phía T8

- T8 gate **harness-6/6-on-boot** gst_so=269 inspect=0 dpkg=2; WebKit attempt1 **21/21**, attempt2 **exit=2 harness lỗi page.goto internal error**, Chromium **21/21**, DONE 10:00:04Z. T56-312 gate **poll-PASS (iii)** gst_so=269 inspect=0 dpkg=889; attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 10:04:00Z. Chuỗi O8 đề xuất GIỮ 2, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit verdict đầy đủ P1–P5 PASS, P5 seek kẹt 41 mẫu (~8,2 s), chromium P5 0 mẫu — đề xuất **3 → 4 kèm caveat**, parent phán ngưỡng seek kẹt.
- 84l10 **1 → 2 đề xuất** (cả hai engine exit=0 W2 Δ=0; caveat chromium W1-lần3 delta +2 artifact ended); 86n2 **52 → 53** (P5 0 mẫu, P6 trọn); F-268 **không tái hiện 0/9, chuỗi đề xuất 0 → 1**; P2 W7 không tái hiện cả hai engine (1.383/645 ms).

## §8. Bundle + src

- Bundle `index-DsQD9ZZ3.js` (flip từ Dv4FYc5Y đợt 311); preview.tsx `0160a9e2` — không đổi.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log, boot fa341ec0 (drivergo cũng đã chạy tiền-DECODE 08:40Z 5 PASS):

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (10:00:10–10:01:06Z; gồm D5 resume) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (10:01:11–10:05:17Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (10:05:22–10:05:32Z; 122 dir, G5b hai danh sách đồng nhất) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (10:05:37–10:05:52Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (10:05:57–10:07:08Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log. ALL-T8-312-DONE 10:07:08Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-312 O8 cross-check:** attempt1 21/21 exit=0 (10:00:08–10:01:43Z) → attempt2 21/21 + Chromium 21/21, DONE 10:04:00Z, gate poll=1 poll-PASS (iii) 10:00:08Z gst_so=269 inspect=0 dpkg=889 (`round312-t56/o8-312t56.log`) — T56 FULL attempt1+attempt2, T8 FULL attempt1 nhưng attempt2 exit=2, đề xuất chuỗi GIỮ 2. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 08:39:23Z, selfcheck 08:39:52Z, drivergo xong 08:40:54Z — tất cả trước marker waiter thấy 08:44:44Z; GO thật 09:37:18Z sau dòng GO bình thường 09:36:18Z + 3 poll vắng. **0 ứng viên ghi-trong-cửa phía T8 theo gate log** (chỉ suite ngắn tiền-DECODE; log waiter giữ ở session buffer, không ghi file trong cửa).
- W1: không cửa W1 nào chặn T8 đợt này theo gate log (phase-gate harness kiem=17 hold=0 mid-window=0, O8 kiem=8 hold=0; mọi gate-check PASS); 0 ứng viên ghi-trong-W1 của T8 theo gate log.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round312-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 312

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round312-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND312_T8_LIMITS.md` | gate-check PASS ngay trước ghi; TRƯỚC FREEZE |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round312-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND312_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round312-t8.txt` | NUL-delimited, 1 entry |

- Boot harness resume/O8/nộp phía T8: **fa341ec0** (boot mở đợt 8be502ea chết ngay sau GO); kiểm lại trước `.done`.
- Harness **5/5 exit=0, verdict đầy đủ 5/5 pha**; O8 **attempt1 21/21 + attempt2 exit=2 harness lỗi + Chromium 21/21, gate harness-6/6 phía T8 (T56 FULL attempt1+attempt2 gate poll-PASS (iii))**; **F-268 không tái hiện 0/9; P2 W7 không tái hiện cả hai engine; waiter MARKER GO giữ.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND312_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round312-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Reboot ngay sau GO** (09:37:57Z, harness lần 1 bị giết lúc lock-acquire webkit 84l10 trên boot 8be502ea, chưa pha nào có verdict) — resume gate-checked chạy lại trọn harness/O8/suite trên boot fa341ec0, verdict 5/5 đầy đủ, vẫn nộp trước FREEZE. EXPECT-BOOT-LIVE của run-after-go giúp resume không cần vá kit.
- **O8 attempt2 phía T8 exit=2** (`page.goto: WebKit encountered an internal error`, 19 s) sau attempt1 21/21 — lỗi harness, không phải fail click-test; kèm gate harness-6/6 thay poll-PASS (iii) vì boot mới chưa khôi phục lib hệ thống. Chuỗi O8 đề xuất GIỮ 2, parent phán.
- **Seek kẹt webkit 85m4 P5 dài 41 mẫu (~8,2 s)** — dài hơn hẳn 310 (13 mẫu) / 311 (6 mẫu) dù P5 PASS; stall đề xuất 3 → 4 kèm caveat, parent phán ngưỡng.
- **F-268 không tái hiện** (P4 9/9 delta +1) sau đợt 311 tái hiện 1/9 — chuỗi đề xuất 0 → 1.
- **P2 W7 không tái hiện cả hai engine** (webkit 1.383 ms, chromium 645 ms).
- Tên đường scratch giữ hậu tố `t8-295-run`/`t8-303-drivergo-test` trong log như các đợt trước — chỉ là tên, nội dung/thời gian thuộc đợt 312/boot ghi rõ trong log.
