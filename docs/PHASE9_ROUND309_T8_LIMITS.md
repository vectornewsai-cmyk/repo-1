# PHASE9 ROUND 309 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT (SAU FREEZE 22:35Z, trước hạn cứng 23:35Z — DECODE GO bình thường 21:56:16Z, reboot 21:57:00Z giết waiter, resume trên boot mới; harness chờ lock T56 O8 15 phút nên webkit 85m4 lock-skip) — Harness 4/5 exit=0 (webkit 84l10 exit=0 W2 PASS Δ=0 E4 PASS nhưng im lặng setup 170 s; webkit 85m4 LOCK-SKIP acquire exit=1 sau 900 s, không verdict; chromium 84l10/85m4/86n2 exit=0), O8 FULL attempt1 phía T8 (attempt1 21/21, attempt2 21/21, Chromium 21/21, DONE 22:40:13Z, gate poll-PASS thật) nhưng T56-309 attempt1 exit=2 → attempt2 21/21 DONE 22:26:45Z nên KHÔNG FULL attempt1 cả hai lane. F-268 tái hiện phía chromium (P4 delta +2 ở 2/6 lần), P2 W7 không tái hiện phía chromium (542 ms), webkit 85m4 không đo. Đề xuất parent: 84l10-clean 8 → 9; 86n2-clean 49 → 50; stall 85m4 GIỮ 1 (webkit không verdict); F-268 chuỗi đợt sạch 1 → 0; O8 chuỗi FULL-attempt1 GIỮ 0 (T8 FULL, T56 lệch attempt1).**
> Đợt mở sched 20:35:51Z 15/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. T8 nộp SAU FREEZE, trước hạn cứng, đủ 3 cờ — không đạt nộp trước FREEZE vì DECODE GO 21:56:16Z + reboot 21:57:00Z + chờ lock 15 phút; ghi trung thực. Boot đầu đợt 4c389910-0d7c-46a3-9169-79290fef5c4e (uptime -s 20:34:59Z) → reboot 21:57:00Z sang 045ef44a-4982-4e85-897f-82c21b6484ce (btime 1797371820); kit dựng trên boot đầu, harness/O8/suite/nộp trên boot mới. Số boot/reboot parent phán.

## §1. Verdict — ĐO MỚI 309 (parent quyết FINAL)

- **Kit dựng sớm đúng bài học 308:** gate PASS 20:44:53Z, kit `round309-t8/` dựng ngay từ round308-t8 trước khi marker hiện; syntax OK 20:45:40Z. Selfcheck + suite drivergo chạy trước DECODE (20:46–20:47Z, drivergo 5 PASS); suite waiter-glob bắt đầu 20:47:14Z, DECODE marker hiện ~20:50Z giữa suite — log capture-then-write bị LOG-HOLD 20:51:20Z, T8 giết vòng suite tiền-DECODE để không flush/launch trong khe marker, chuyển sang waiter chờ GO thật (xem §11 ứng viên tự khai).
- **Chờ GO đúng luật:** waiter start 20:55:25Z, marker thấy 20:55:55Z, driver-309 long OK 21:01:07Z, normal-a 21:23:16Z, b 21:33:01Z, c 21:45:35Z, d + dòng `MARKER DECODE-MEASURING GO (driver-309 ket thuc binh thuong)` 21:56:16Z; waiter GO 21:57:28Z sau 3 poll vắng — nhưng **reboot 21:57:00Z** (4c389910 → 045ef44a) giết waiter lúc selfcheck. Resume 22:00:17Z trên boot mới: GO-line đã có + marker vắng 3 poll → GO 22:01:17Z, gate PASS, selfcheck/fixtures exit=0, harness launch 22:02:08Z. Không launch fixtures/harness trước GO thật.
- **Harness — 4/5 exit=0** (22:02:08–22:34:23Z, boot 045ef44a; phase-gate kiem=15 hold=0 mid-window=0; ALL DONE webkit 84l10=0/85m4=1/86n2=-1 chromium 84l10=0/85m4=0/86n2=0):
  - webkit 84l10 **exit=0, CÓ verdict** (22:02:13–22:07:29Z): W1 +1×3 (0→1, 1→2, 2→3), **W2 PASS playhead cuối 30 Δ=0**, E4 PASS 4→4. Caveat: im lặng setup 170 s (22:02:24–22:05:14Z, B1/FRESH trigger, diag-stall live 1 lần) trước khi setup xong — verdict PASS nhưng có stall setup, parent phán tính sạch.
  - webkit 85m4 **LOCK-SKIP, không verdict**: lock-acquire 22:07:29Z, chờ đủ trần 900 s, acquire exit=1 22:22:31Z — T56-309 O8 giữ lock (acquired 22:07:30Z, gate poll tới 22:23:27Z, DONE 22:26:45Z). Không chạy không lock, đúng luật.
  - chromium 84l10 exit=0 (22:26:47–22:27:48Z, chờ lock tới khi T56 O8 xong): W1 +1/+1/**+2** (4→6 lần 3, baseline nhảy), **W2 PASS playhead 30 Δ=0**, E4 PASS 6→6.
  - chromium 85m4 exit=0 (22:28:03–22:30:15Z): P1/P3 PASS, **P2 PASS reset 542 ms extraEvents=[] (W7 không tái hiện phía chromium)**, P4 **delta +1/+1/+2**, P5 CÓ-RESTART +1 ended-at-duration, seek kẹt 0 mẫu.
  - chromium 86n2 exit=0 (22:30:30–22:34:23Z): P3 PASS, P4 **delta +1/+2/+1**, **P5 PASS 0 mẫu**, P6 trọn KHÔNG-KẸT (playhead 30/ct 30).
- **O8 FULL attempt1 phía T8:** pre-o8 gate PASS 22:34:31Z, lock acquired 22:34:38Z; **O8-GATE poll=1 poll-PASS (iii)** qua `round309-t56/t5-postboot-poll0-045ef44a.log` gst_so=269 gst_deb=269 inspect=0 dpkg=889. WebKit attempt1 **21/21 exit=0** (22:34:39–22:37:49Z), attempt2 **21/21 exit=0** (22:37:49–22:39:11Z), Chromium **21/21 exit=0** (22:39:11–22:40:13Z); O8 DONE 22:40:13Z webkit1=0 webkit2=0 chromium=0, phase-gate O8 kiem=8 hold=0. **T56-309 O8 attempt1 exit=2 (22:23:52Z, JSON 758 B) → S1 probe exit=0 → attempt2 21/21 + Chromium 21/21, DONE 22:26:45Z (đọc đĩa `round309-t56/o8-driver-309.spawn.log`) — hai lane KHÔNG cùng FULL attempt1, đề xuất chuỗi O8 GIỮ 0, parent phán FINAL.**
- **F-268-T8-3 TÁI HIỆN phía chromium:** P4 delta +2 ở 2/6 lần (85m4 lần3, 86n2 lần2), còn lại +1; webkit 85m4 không đo (lock-skip) nên không có delta webkit. Chuỗi đợt sạch đề xuất **1 → 0**, parent phán.
- **P2 W7:** không tái hiện phía chromium (542 ms); webkit không đo.
- **Đề xuất chuỗi:** 84l10-clean **8 → 9** (webkit verdict PASS Δ=0 + chromium W2 PASS Δ=0, caveat stall setup webkit 170 s); 86n2-clean **49 → 50**; stall 85m4 **GIỮ 1** (webkit lock-skip không verdict); F-268 **1 → 0**; O8 **GIỮ 0** (T8 FULL attempt1, T56 lệch).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-308 §14.2 (m),(q)

- Đợt 308 (parent §14.2 (m)): O8 KHÔNG FULL attempt1 cả hai lane gate poll-PASS thật, chuỗi 9 → 0; harness 5/5 exit=0 — **84l10-clean 7 → 8, 86n2-clean 48 → 49, stall 85m4 0 → 1, F-268 chuỗi đợt sạch 0 → 1, W7 không tái hiện**. (q)-308 bàn giao T8-309: harness/O8 verdict đầy đủ + nộp trước FREEZE — verdict đầy đủ phía O8 ĐẠT, harness thiếu webkit 85m4 (lock-skip), nộp trước FREEZE KHÔNG đạt (GO muộn + reboot + chờ lock).
- **Boot:** đầu đợt 4c389910 (btime 1797366899, up 20:34:59Z); **reboot 21:57:00Z** sang **045ef44a-4982-4e85-897f-82c21b6484ce** (btime 1797371820) ngay sau GO; kit/selfcheck tiền-DECODE trên boot đầu, harness/O8/suite/nộp trên boot mới. Số boot/reboot parent phán.

## §3. Kit

- Kit `round309-t8/` dựng 20:44:53Z TRƯỚC marker (gate PASS cùng lệnh) từ round308-t8: script .sh + .py/.mjs + smoke/*.sh, sed round308→309/308t8→309t8/driver-308→309, boot 4c389910, btime 1797366899, waiter deadline 23:10Z epoch 1797376200, wait-gate 22:35; O8 glob giữ lịch sử + bổ sung round309-t56/t5 và khôi phục round308-t56/t5 (116 dir, test-o8gate-glob 9 PASS); bash -n + ast.parse + node --check OK.
- Sau reboot 21:57:00Z, cập nhật EXPECT_BOOT/BTIME mặc định sang 045ef44a/1797371820 (gate PASS 22:00:11Z, marker-gate trước mỗi ghi) rồi resume waiter.
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên 308. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh.

## §4. POSTBOOT

- Selfcheck tiền-DECODE 20:46:05Z (boot 4c389910) và post-GO 22:01:23Z (boot 045ef44a): lib hệ thống 6/6 THIẾU, plugin dir hệ thống 0, dpkg.log 2 dòng (boot mới chưa replay lúc selfcheck). O8 gate poll-PASS (iii) qua poll0 T56/T5 gst_so=269 inspect=0 dpkg=889 lúc 22:34:39Z (debroot). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker ~20:50Z, driver 20:55:50Z, long 21:01:07Z, a 21:23:16Z, b 21:33:01Z, c 21:45:35Z, d + GO bình thường 21:56:16Z; reboot 21:57:00Z; resume GO 22:01:17Z. T8 0 launch harness/fixtures trong cửa.
- Lock: webkit 85m4 chờ lock T56-309 O8 đủ 900 s rồi lock-skip; chromium 84l10 chờ tới 22:26:47Z (T56 O8 DONE 22:26:45Z); các pha còn lại acquire 7–15 s/pha.
- Src lúc O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` không flip phía T8.

## §6. O8 — FULL attempt1 phía T8, gate poll-PASS thật

- Gate **poll-PASS (iii)** gst_so=269 inspect=0 dpkg=889. WebKit attempt1 **21/21**, attempt2 **21/21**, Chromium **21/21**. T56-309 attempt1 exit=2 → attempt2 21/21, DONE 22:26:45Z. Chuỗi O8 đề xuất GIỮ 0, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit lock-skip không verdict — đề xuất **GIỮ 1**; chromium P5 0 mẫu (có restart ended-at-duration).
- 84l10 **8 → 9 đề xuất** (webkit verdict PASS W2 Δ=0 + chromium W2 PASS Δ=0, E4 PASS cả hai; caveat im lặng setup webkit 170 s); 86n2 **49 → 50** (P5 0 mẫu, P6 trọn); F-268 **tái hiện 2/6 delta +2 phía chromium, chuỗi đề xuất 1 → 0**; P2 W7 không tái hiện phía chromium, webkit không đo.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js`; preview.tsx `0160a9e2` — không đổi từ 308.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log, boot 045ef44a (drivergo cũng đã chạy tiền-DECODE 20:46Z 5 PASS):

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (22:40:19–22:41:12Z; gồm D5 resume) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (22:41:17–22:45:23Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (22:45:28–22:45:39Z; 116 dir) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (22:45:44–22:45:58Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (22:46:03–22:47:14Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log. ALL-T8 DONE 22:47:14Z (nhãn log còn ghi ALL-T8-308-DONE — sót sed, chỉ là nhãn).

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-309 O8 cross-check:** attempt1 exit=2 (22:23:52Z) → S1 probe exit=0 → attempt2 21/21 + Chromium 21/21, DONE 22:26:45Z, gate poll-PASS (iii) 22:23:27Z gst_so=269 inspect=0 dpkg=889 (`round309-t56/o8-driver-309.spawn.log`) — T56 lệch attempt1, T8 FULL attempt1, đề xuất chuỗi GIỮ 0. Lock T56 giữ 22:07:30–22:26:45Z giải thích webkit 85m4 lock-skip + chromium chờ lock của T8. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit dựng 20:44:53Z trước marker; selfcheck + drivergo xong trước marker; **suite waiter-glob bắt đầu 20:47:14Z (gate PASS) và còn đang chạy khi marker hiện ~20:50Z — log suite capture-then-write bị LOG-HOLD từ 20:51:20Z, không flush vào cửa; T8 giết vòng suite tiền-DECODE (~20:53Z) thay vì chờ khe marker, nên không launch suite kế trong khe. ỨNG VIÊN TỰ KHAI: bất kỳ ghi scratch nội bộ nào của test-waiter-glob trong khoảng marker hiện 20:50–20:53Z (nếu có) là ứng viên ghi-trong-cửa phía T8 — chờ parent phán, không tự kết luận FINAL.** Harness/fixtures chỉ sau GO bình thường 21:56:16Z + resume gate PASS trên boot mới.
- W1: không cửa W1 nào chặn T8 đợt này theo gate log (phase-gate harness kiem=15 hold=0, O8 kiem=8 hold=0; mọi gate-check PASS); 0 ứng viên ghi-trong-W1 của T8 theo gate log.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round309-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 309

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round309-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND309_T8_LIMITS.md` | gate-check PASS ngay trước ghi; SAU FREEZE, trước hạn cứng |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round309-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND309_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round309-t8.txt` | NUL-delimited, 1 entry |

- Boot harness/O8/nộp phía T8: **045ef44a** (reboot 21:57:00Z sau GO); kiểm lại trước `.done`.
- Harness **4/5 exit=0 (webkit 85m4 lock-skip)**; O8 **attempt1 21/21 + attempt2 21/21 + Chromium 21/21, gate poll-PASS thật (T56 attempt1 exit=2)**; **F-268 tái hiện phía chromium; P2 W7 không tái hiện phía chromium; waiter MARKER GO giữ.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND309_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round309-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Kit dựng sớm thành công** (20:44:53Z, trước marker) nhưng **suite tiền-DECODE chạy quá dài**: waiter-glob (~4 phút) bị marker bắt giữa chừng, phải giết vòng suite + tự khai ứng viên. Bài học: tiền-DECODE chỉ chạy suite ngắn (drivergo) hoặc không chạy suite nào; suite đầy đủ để sau O8 như cũ.
- **Reboot 21:57:00Z ngay sau GO** giết waiter lúc selfcheck — resume trên boot mới bằng GO-line đã có + cập nhật EXPECT_BOOT gate-checked, không mất verdict.
- **Webkit 85m4 lock-skip** vì T56 O8 giữ lock qua gate poll dài (22:07:30–22:26:45Z) — stall 85m4 không verdict, chuỗi đề xuất GIỮ 1.
- **Webkit 84l10 verdict PASS Δ=0** nhưng im lặng setup 170 s — 84l10 đề xuất 8 → 9 kèm caveat, parent phán.
- **F-268 tái hiện phía chromium** (2/6 delta +2) sau đợt 308 sạch — chuỗi đề xuất 1 → 0.
- **O8 T8 FULL attempt1, T56 attempt1 exit=2** — chuỗi đề xuất GIỮ 0, parent phán.
- **P2 W7 không tái hiện phía chromium** (542 ms); webkit không đo.
- Tên đường scratch giữ hậu tố `t8-295-run`/`claim-t8-291-*`/`t8-303-drivergo-test` và nhãn ALL-T8-308-DONE trong log như các đợt trước — chỉ là tên/nhãn, nội dung/thời gian thuộc đợt 309/boot ghi rõ trong log.
