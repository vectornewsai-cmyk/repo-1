# PHASE9 ROUND 310 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT TRƯỚC FREEZE 04:35Z — Harness 4/5 exit=0 với verdict đầy đủ cả 5 pha (webkit 84l10 exit=0 W2 PASS playhead 30 Δ=1 E4 PASS; webkit 85m4 exit=0 CÓ verdict, KHÔNG lock-skip — acquire 15 s, P2 reset 1.703 ms, P4 delta +1/+1/+1, P5 PASS seek kẹt 13 mẫu; chromium 84l10 exit=1 FAIL W1-lần2 kẹt ended ct=30 sau 60 s; chromium 85m4 exit=0 P2 593 ms P4 +1/+1/+1 P5 0 mẫu; chromium 86n2 exit=0 P4 +1/+1/+1 P5 0 mẫu P6 trọn), O8 FULL attempt1 CẢ HAI lane gate poll-PASS thật (T8 attempt1 21/21 + attempt2 21/21 + Chromium 21/21 DONE 04:06:52Z; T56-310 attempt1 21/21 + attempt2 21/21 + Chromium 21/21 DONE 04:03:20Z đọc đĩa). F-268 KHÔNG tái hiện (0/9 delta +2), P2 W7 không tái hiện cả hai engine. Đề xuất parent: 84l10-clean 9 → 0 (chromium FAIL); 86n2-clean 50 → 51; stall 85m4 1 → 2 kèm caveat seek kẹt webkit 13 mẫu ~2,6 s; F-268 chuỗi đợt sạch 0 → 1; O8 chuỗi FULL-attempt1 0 → 1.**
> Đợt mở sched 02:35:51Z 16/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. T8 nộp đủ 3 cờ TRƯỚC FREEZE. Boot suốt đợt 11f004e3-7921-444b-8888-b805e0310888 (uptime -s 01:53:24Z, btime 1797386004), không reboot trong đợt phía T8. Số boot/reboot parent phán.

## §1. Verdict — ĐO MỚI 310 (parent quyết FINAL)

- **Kit dựng sớm + suite tiền-DECODE chỉ suite ngắn (đúng (q)-309):** gate PASS 02:37:36Z, kit `round310-t8/` dựng từ round309-t8 trước marker; syntax OK 02:37:38Z (bash -n + ast.parse + node --check). Selfcheck tiền-DECODE 02:37:46Z exit=0; suite ngắn drivergo 5 PASS xong 02:38:44Z — cả hai xong TRƯỚC marker (waiter thấy marker 02:41:53Z). Không chạy suite dài tiền-DECODE, 0 ứng viên ghi-trong-cửa phía T8 (xem §11). Bổ sung kit đợt này: lock-retry riêng webkit 85m4 (acquire fail → thử lại 1 lần 900 s, tránh lock-skip 309) — không cần dùng, acquire thật 15 s.
- **Chờ GO đúng luật:** waiter start 02:38:53Z; marker thấy 02:41:53Z (smoke P3), driver-310 đặt marker 02:46:06Z, long OK 02:51:21Z, normal-a 03:04:35Z, b 03:15:29Z, c 03:27:25Z, d + dòng `MARKER DECODE-MEASURING GO (driver-310 ket thuc binh thuong)` 03:37:31Z; waiter GO 03:38:55Z sau 3 poll vắng, gate PASS, selfcheck/fixtures exit=0, harness launch 03:39:51Z. Không launch fixtures/harness trước GO thật, cùng boot 11f004e3.
- **Harness — 4/5 exit=0, verdict đầy đủ 5/5 pha** (03:39:51–03:57:58Z, boot 11f004e3; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 84l10=0/85m4=0/86n2=-1 chromium 84l10=1/85m4=0/86n2=0):
  - webkit 84l10 **exit=0, CÓ verdict** (03:39:55–03:44:15Z): W1 +1×3 (0→1, 1→2, 2→3), **W2 PASS playhead cuối 30 Δ=1**, E4 PASS 4→4, live_diags=0. Setup xong 03:41:49Z (~114 s sau start, không diag-stall live).
  - webkit 85m4 **exit=0, CÓ verdict — KHÔNG lock-skip** (lock-acquire 03:44:15Z, acquire exit=0 sau 15 s, chạy 03:44:30–03:48:18Z): P1/P3 PASS, **P2 PASS reset 1.703 ms extraEvents=[] (W7 không tái hiện phía webkit)**, P4 **delta +1/+1/+1** (đồng bộ 7,8/9,9/20,2 s), **P5 PASS seek kẹt dài nhất 13 mẫu (~2,6 s)**.
  - chromium 84l10 **exit=1 FAIL** (03:48:33–03:50:46Z): W1-lần1 PASS delta +1; **W1-lần2 FAIL — element không phát thật được sau 60 s chờ đồng bộ, ct=30 paused=true ended=true playhead=30** (WATCHDOG-137 evaluate im lặng >60 s, probe 1+1 trả 2 — kênh evaluate còn sống, evaluate gốc kẹt media pipeline/JS).
  - chromium 85m4 exit=0 (03:51:01–03:53:26Z): P1/P3 PASS, **P2 PASS reset 593 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +1/+1/+1**, P5 PASS seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (03:53:42–03:57:58Z): P3 PASS, P4 **delta +1/+1/+1**, **P5 PASS 0 mẫu**, P6 trọn (playhead 30/ct 30).
- **O8 FULL attempt1 CẢ HAI lane, gate poll-PASS thật:** T8 pre-o8 gate PASS 03:58:07Z, chờ lock T56 tới khi acquired 04:03:25Z; **O8-GATE poll=1 poll-PASS (iii)** qua `round310-t56/t5-postboot-poll0-11f004e3.log` gst_so=269 gst_deb=269 inspect=0 dpkg=889. WebKit attempt1 **21/21 exit=0** (04:03:25–04:04:46Z), attempt2 **21/21 exit=0** (04:04:46–04:05:50Z), Chromium **21/21 exit=0** (04:05:50–04:06:52Z); O8 DONE 04:06:52Z webkit1=0 webkit2=0 chromium=0, phase-gate O8 kiem=8 hold=0. **T56-310 O8 attempt1 21/21 exit=0 (03:58:03–04:00:16Z, gate poll=1 poll-PASS (iii) gst_so=269 dpkg=889) → attempt2 21/21 + Chromium 21/21, DONE 04:03:20Z (đọc đĩa `round310-t56/o8-driver-310.spawn.log`) — hai lane CÙNG FULL attempt1 gate poll-PASS thật, đề xuất chuỗi O8 0 → 1, parent phán FINAL.**
- **F-268 KHÔNG tái hiện:** P4 delta +1 ở 9/9 lần (webkit 85m4 3/3, chromium 85m4 3/3, chromium 86n2 3/3), 0 delta +2. Chuỗi đợt sạch đề xuất **0 → 1**, parent phán.
- **P2 W7:** không tái hiện cả hai engine (webkit 1.703 ms, chromium 593 ms, extraEvents=[] cả hai).
- **Đề xuất chuỗi:** 84l10-clean **9 → 0** (webkit verdict PASS Δ=1 nhưng chromium 84l10 FAIL W1-lần2); 86n2-clean **50 → 51**; stall 85m4 **1 → 2** kèm caveat seek kẹt webkit 13 mẫu ~2,6 s (P5 PASS, không đóng băng ct; tiền lệ 308 seek 5 mẫu tính không stall — parent phán ngưỡng); F-268 **0 → 1**; O8 **0 → 1** (cả hai lane FULL attempt1 gate poll-PASS thật).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-309 §14.2 (m),(q)

- Đợt 309 (parent §14.2 (m)): O8 KHÔNG FULL attempt1 cả hai lane gate poll-PASS thật (T56 attempt1 exit=2, T8 FULL), chuỗi O8 GIỮ 0; harness 4/5 exit=0 (webkit 85m4 lock-skip không verdict) — **84l10-clean 8 → 9, 86n2-clean 49 → 50, stall 85m4 GIỮ 1, F-268 tái hiện chuỗi đợt sạch 1 → 0, W7 không tái hiện phía chromium**. (q)-309 bàn giao T8-310: harness/O8 verdict đầy đủ (tránh lock-skip webkit 85m4, suite tiền-DECODE chỉ suite ngắn) + nộp trước FREEZE — cả ba ĐẠT đợt này (verdict 5/5 pha, webkit 85m4 acquire 15 s, chỉ drivergo tiền-DECODE, nộp trước FREEZE), dù chromium 84l10 FAIL làm harness 4/5 exit=0.
- **Boot:** 11f004e3-7921-444b-8888-b805e0310888 suốt đợt (uptime -s 01:53:24Z, btime 1797386004), kiểm lại trước nộp. Số boot/reboot parent phán.

## §3. Kit

- Kit `round310-t8/` dựng 02:37:36Z TRƯỚC marker (gate PASS cùng lệnh) từ round309-t8: script .sh + .py/.mjs + smoke/*.sh, sed round309→310/309t8→310t8/driver-309→310, boot 11f004e3, btime 1797386004, waiter deadline 05:10Z epoch 1797397800, wait-gate 04:35; O8 glob giữ lịch sử + bổ sung round310-t56/t5 và khôi phục round309-t56/t5 (118 dir); bash -n + ast.parse + node --check OK 02:37:38Z.
- Bổ sung: lock-retry webkit 85m4 trong run-webkit-310t8-5pha.sh (acquire fail → thử lại 1 lần 900 s) — không kích hoạt đợt này (acquire 15 s).
- Lỗi kit tự bắt: bản dựng đầu chỉ khôi phục round309-t56/t5 ở danh sách dir thứ nhất của o8-driver, danh sách thứ hai (iii) thiếu → suite test-o8gate-glob FAIL G5b (8 PASS/1 FAIL, 04:12:18Z). Vá danh sách thứ hai gate-checked 04:14:13Z, chạy lại suite 9 PASS/0 FAIL exit=0 04:14:24Z. O8 thật không bị ảnh hưởng (gate poll-PASS qua round310-t56, cả hai danh sách đều có round310).
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên 309. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh.

## §4. POSTBOOT

- Selfcheck tiền-DECODE 02:37:46Z: lib hệ thống 6/6 THIẾU, plugin dir hệ thống 0, dpkg.log 2 dòng. Selfcheck post-GO 03:39:06Z: plugin dir 269, dpkg.log 2 dòng. O8 gate poll-PASS (iii) qua poll0 T56/T5 gst_so=269 inspect=0 dpkg=889 lúc 04:03:25Z (debroot). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker smoke 02:41:53Z, driver đặt marker 02:46:06Z, long 02:51:21Z, a 03:04:35Z, b 03:15:29Z, c 03:27:25Z, d + GO bình thường 03:37:31Z; waiter GO 03:38:55Z. T8 0 launch harness/fixtures trong cửa.
- Lock: mọi pha acquire 15 s/pha (webkit 84l10 0 s, còn lại 15 s), 0 lock-skip; O8 chờ lock T56 03:58:08–04:03:25Z.
- Src lúc O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` không flip phía T8.

## §6. O8 — FULL attempt1 cả hai lane, gate poll-PASS thật

- Gate **poll-PASS (iii)** gst_so=269 inspect=0 dpkg=889 cả hai lane. T8 WebKit attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 04:06:52Z. T56-310 attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**, DONE 04:03:20Z. Chuỗi O8 đề xuất 0 → 1, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit verdict đầy đủ P1–P5 PASS, P5 seek kẹt 13 mẫu (~2,6 s), chromium P5 0 mẫu — đề xuất **1 → 2 kèm caveat**, parent phán ngưỡng seek kẹt.
- 84l10 **9 → 0 đề xuất** (webkit W2 PASS Δ=1 + E4 PASS nhưng chromium FAIL W1-lần2 kẹt ended); 86n2 **50 → 51** (P5 0 mẫu, P6 trọn); F-268 **không tái hiện 0/9 delta +2, chuỗi đề xuất 0 → 1**; P2 W7 không tái hiện cả hai engine (1.703/593 ms).

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js`; preview.tsx `0160a9e2` — không đổi từ 309.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log, boot 11f004e3 (drivergo cũng đã chạy tiền-DECODE 02:38Z 5 PASS):

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (04:06:58–04:07:51Z; gồm D5 resume) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (04:07:56–04:12:02Z) |
| test-o8gate-glob | lần 1 **8 PASS / 1 FAIL** exit=1 (04:12:07–04:12:18Z, G5b hai danh sách dir lệch — lỗi kit §3); vá + chạy lại **9 PASS / 0 FAIL** exit=0 (04:14:18–04:14:24Z; 118 dir) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (04:12:23–04:12:38Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (04:12:43–04:13:54Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log. ALL-T8-310-DONE 04:13:54Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-310 O8 cross-check:** attempt1 21/21 exit=0 (03:58:03–04:00:16Z) → attempt2 21/21 + Chromium 21/21, DONE 04:03:20Z, gate poll=1 poll-PASS (iii) 03:58:03Z gst_so=269 inspect=0 dpkg=889 (`round310-t56/o8-driver-310.spawn.log`) — T56 FULL attempt1, T8 FULL attempt1, đề xuất chuỗi 0 → 1. Lock T56 giữ 03:58:03–04:03:20Z giải thích O8 T8 chờ lock tới 04:03:25Z. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 02:37:36Z, selfcheck 02:37:46Z, drivergo xong 02:38:44Z — tất cả trước marker waiter thấy 02:41:53Z và trước driver đặt marker 02:46:06Z; waiter chờ GO bình thường 03:37:31Z, GO 03:38:55Z sau 3 poll vắng. **0 ứng viên ghi-trong-cửa phía T8 theo gate log** (không suite dài tiền-DECODE như 309).
- W1: không cửa W1 nào chặn T8 đợt này theo gate log (phase-gate harness kiem=17 hold=0 mid-window=0, O8 kiem=8 hold=0; mọi gate-check PASS); 0 ứng viên ghi-trong-W1 của T8 theo gate log.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round310-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 310

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round310-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND310_T8_LIMITS.md` | gate-check PASS ngay trước ghi; TRƯỚC FREEZE |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round310-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND310_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round310-t8.txt` | NUL-delimited, 1 entry |

- Boot harness/O8/nộp phía T8: **11f004e3** suốt đợt; kiểm lại trước `.done`.
- Harness **4/5 exit=0, verdict đầy đủ 5/5 pha (chromium 84l10 FAIL, webkit 85m4 có verdict không lock-skip)**; O8 **attempt1 21/21 + attempt2 21/21 + Chromium 21/21, gate poll-PASS thật cả hai lane (T56 FULL attempt1)**; **F-268 không tái hiện; P2 W7 không tái hiện cả hai engine; waiter MARKER GO giữ.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND310_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round310-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **(q)-309 đạt cả ba:** verdict đầy đủ 5/5 pha, webkit 85m4 không lock-skip (acquire 15 s; lock-retry bổ sung không cần dùng), suite tiền-DECODE chỉ drivergo ngắn xong trước marker, nộp trước FREEZE.
- **Chromium 84l10 FAIL W1-lần2** kẹt ended ct=30 sau 60 s (evaluate gốc kẹt media pipeline/JS, probe còn sống) trong khi webkit 84l10 PASS trọn — 84l10-clean đề xuất 9 → 0, parent phán.
- **Webkit 85m4 verdict trở lại** sau lock-skip 309: P2 reset 1.703 ms, P4 +1/+1/+1, P5 PASS seek kẹt 13 mẫu (~2,6 s) — stall đề xuất 1 → 2 kèm caveat, parent phán ngưỡng.
- **F-268 không tái hiện** (0/9 delta +2 cả hai engine) sau đợt 309 tái hiện phía chromium — chuỗi đề xuất 0 → 1.
- **O8 cả hai lane FULL attempt1 gate poll-PASS thật** lần đầu sau chuỗi GIỮ 0 (303/308/309 lệch lane) — chuỗi đề xuất 0 → 1, parent phán.
- **P2 W7 không tái hiện cả hai engine** (webkit 1.703 ms, chromium 593 ms).
- **Lỗi kit o8gate G5b tự bắt bằng suite:** danh sách dir thứ hai của o8-driver thiếu round309-t56/t5 do vá count=1 lúc dựng kit — vá gate-checked + chạy lại 9 PASS; bài học: khôi phục lịch sử glob phải vá CẢ HAI danh sách dir.
- Tên đường scratch giữ hậu tố `t8-295-run`/`claim-t8-291-*`/`t8-303-drivergo-test` trong log như các đợt trước — chỉ là tên, nội dung/thời gian thuộc đợt 310/boot ghi rõ trong log.
