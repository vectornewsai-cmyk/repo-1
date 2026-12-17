# PHASE9 ROUND 308 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT (SAU FREEZE 19:35Z, trước hạn cứng 20:35Z — DECODE mở 18:01Z trước khi T8 kịp dựng kit, GO thật 19:06:36Z nên harness/O8/suite chạy 19:11–19:50Z) — Harness 5/5 exit=0 (webkit 84l10 CÓ verdict lần này: exit=0 W2 PASS playhead 29,933 Δ=1 E4 PASS; webkit 85m4 exit=0 KHÔNG stall, P4 +1/+1/+1; chromium 84l10/85m4/86n2 exit=0, P4 +1/+1/+1 cả hai), O8 KHÔNG FULL attempt1 (attempt1 20/21 exit=1 FAIL E0 WebSocket refused, attempt2 21/21, Chromium 21/21; T56-308 cũng attempt1 20/21 → attempt2 21/21 DONE 19:18:27Z), F-268-T8-3 KHÔNG tái hiện (0/6 delta +2), P2 W7 KHÔNG tái hiện (webkit reset 1.403 ms, chromium 777 ms, extraEvents=[]). Đề xuất parent: 84l10-clean 7 → 8 (webkit verdict PASS + chromium W2 Δ=0); 86n2-clean 48 → 49; stall 85m4 0 → 1 (không stall); F-268 chuỗi đợt sạch 0 → 1; O8 chuỗi FULL-attempt1 9 → 0 (attempt1 20/21 cả hai lane, parent phán).**
> Đợt mở sched 17:35:51Z 15/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. T8 nộp SAU FREEZE, trước hạn cứng, đủ 3 cờ — không đạt yêu cầu nộp trước FREEZE vì DECODE GO 19:06:36Z + chờ lock 6,5 phút; ghi trung thực. Boot đầu đợt 796822de (uptime -s 15:41:19Z lúc T8 bắt đầu 17:38Z) → reboot 17:43:11Z sang bc0490d0-a2c8-4653-b068-a3a74516fc37 (btime 1797356591) trước khi T8 ghi bất cứ thứ gì; kit + harness + O8 + suite + nộp trên boot bc0490d0. Số boot/reboot parent phán.

## §1. Verdict — ĐO MỚI 308 (parent quyết FINAL)

- **Chờ GO đúng luật, 0 ghi trong cửa:** marker DECODE hiện 18:01Z (kiểm 18:03:19Z) trước khi kit tồn tại — lệnh dựng kit đầu tiên bị gate chặn `exit 1` (marker /tmp + hidden_files + repo-1), round308-t8 chưa tồn tại, 0 ghi. Khe marker vắng ~18:06Z (giữa smoke/long) KHÔNG GO sớm: chỉ chờ dòng `MARKER DECODE-MEASURING GO (driver-308 ket thuc binh thuong)` trong `round308-p3/driver-308.log` (long OK 18:13:20Z, normal-a 18:32:16Z, b 18:46:30Z, c 18:57:08Z, d xong, GO bình thường + trap 19:06:36Z) + marker DECODE/W1 vắng. Kit dựng 19:07:35Z sau gate PASS; waiter start 19:07:59Z, DRIVER-GO-LINE-SEEN ngay, GO 19:08:59Z sau 3 poll vắng — không launch fixtures trước GO thật.
- **Harness — 5/5 exit=0** (19:11:48–19:36:55Z, boot bc0490d0; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 84l10=0/85m4=0/86n2=-1 chromium 84l10=0/85m4=0/86n2=0):
  - webkit 84l10 **exit=0, CÓ verdict** (lock-acquire 19:11:54Z chờ 6,5 phút tới 19:18:29Z — T56-308 O8 giữ lock, DONE 19:18:27Z; chạy 19:18:29–19:22:20Z): W1 +1×3 (0→1, 1→2, 2→3), **W2 PASS playhead cuối 29,933 restart tự nhiên Δ=1**, E4 PASS 5→5. Khác đợt 307 lock-skip không verdict.
  - webkit 85m4 **exit=0 KHÔNG stall** (19:22:37–19:26:25Z): P1/P3 PASS, **P2 PASS reset 1.403 ms extraEvents=[] (W7 không tái hiện)**, P4 **delta +1/+1/+1** (đồng bộ 9,1/14,2/11,4 s), P5 PASS seek kẹt dài nhất 5 mẫu (~1,0 s).
  - chromium 84l10 exit=0 (19:26:41–19:29:26Z): W1 +1×3 (0→1, 1→2, 3→4 — caveat baseline nhảy +1 giữa lần2/lần3 như 307), **W2 PASS playhead cuối 30 Δ=0**, E4 PASS 5→5.
  - chromium 85m4 exit=0 (19:29:42–19:32:17Z): P1/P3 PASS, **P2 PASS reset 777 ms extraEvents=[]**, P4 **delta +1/+1/+1**, P5 0 mẫu.
  - chromium 86n2 exit=0 (19:32:33–19:36:49Z): P3 PASS, P4 **delta +1/+1/+1**, **P5 PASS 0 mẫu**, P6 trọn KHÔNG-KẸT (playhead 30/ct 29,973).
- **O8 KHÔNG FULL attempt1 phía T8:** pre-o8 gate-check PASS 19:37:00Z, lock acquired 19:37:05Z; **O8-GATE poll=1 poll-PASS (iii)** qua `round308-t56/t5-postboot-poll0-bc0490d0.log` gst_so=269 gst_deb=269 inspect=1624 dpkg=1569. WebKit attempt1 **20/21 exit=1** (19:37:07–19:39:19Z, FAIL duy nhất E0: WebSocket ws://127.0.0.1:5560/ connection refused ×3), S1 probe exit=0, attempt2 **21/21 exit=0** (19:39:41–19:41:41Z), Chromium **21/21 exit=0** (19:41:41–19:43:01Z); O8 DONE 19:43:01Z webkit1=1 webkit2=0 chromium=0, phase-gate O8 kiem=10 hold=0. **T56-308 O8 cũng attempt1 20/21 exit=1 (FAIL S7 STALE seek) → attempt2 21/21 + Chromium 21/21, DONE 19:18:27Z (đọc đĩa `round308-t56/o8-308t56.log`) — hai lane khớp KHÔNG FULL attempt1, đề xuất chuỗi O8 9 → 0, parent phán FINAL.**
- **F-268-T8-3 KHÔNG tái hiện:** P4 delta +1 ở 9/9 lần (webkit 85m4 +1/+1/+1; chromium 85m4 +1/+1/+1, 86n2 +1/+1/+1), 0 lần +2; caveat baseline chromium W1 vẫn còn. Chuỗi đợt sạch đề xuất **0 → 1**, parent phán.
- **P2 W7:** KHÔNG tái hiện cả hai engine (webkit 1.403 ms, chromium 777 ms).
- **Đề xuất chuỗi:** 84l10-clean **7 → 8**; 86n2-clean **48 → 49**; stall 85m4 **0 → 1**; F-268 **0 → 1**; O8 **9 → 0** (attempt1 20/21 cả hai lane).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-307 §14.2 (m),(q)

- Đợt 307 (parent §14.2 (m)): O8 FULL attempt1 hai lane gate poll-PASS thật, chuỗi 8 → 9; harness 3/5 (webkit 84l10 lock-skip không verdict, webkit 85m4 stall timeout 124, F-268 tái hiện chromium) — **84l10-clean GIỮ 7, 86n2-clean 48, stall 85m4 = 0, F-268 chuỗi đợt sạch = 0, W7 không tái hiện**. (q)-307 bàn giao T8-308: harness/O8 verdict đầy đủ (84l10 webkit lock-skip) + nộp trước FREEZE — verdict đầy đủ ĐẠT, nộp trước FREEZE KHÔNG đạt (GO muộn).
- **Boot:** lúc T8 bắt đầu 796822de (btime 15:41:19Z); **reboot 17:43:11Z** sang **bc0490d0-a2c8-4653-b068-a3a74516fc37** (btime 1797356591) trước mọi lần ghi của T8; toàn bộ kit/harness/O8/suite/nộp trên boot mới. Số boot/reboot parent phán.

## §3. Kit

- Kit `round308-t8/` dựng 19:07:35Z SAU GO (gate PASS cùng lệnh) từ round307-t8: 17 script .sh + .py/.mjs + smoke/*.sh, sed round307→308/307t8→308t8/driver-307→308, boot bc0490d0, btime 1797356591, waiter deadline 20:10Z epoch 1797365400, wait-gate 19:35; O8 glob giữ lịch sử + bổ sung round308-t56/t5 và khôi phục round307-t56/t5 (114 dir, test-o8gate-glob G5/G5b PASS); bash -n + py_compile + node --check OK, 0 leftover 307 ngoài glob lịch sử.
- Thêm case D5 resume vào test-waiter-drivergo (bài học 307: pattern GO-resume) — suite drivergo **5 PASS / 0 FAIL**.
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên 307. Mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh.

## §4. POSTBOOT

- Selfcheck 19:07:49Z và post-GO 19:09:05Z (boot bc0490d0): lib 6/6, plugin dir 269, gst-inspect CÓ (1624), dpkg.log 1569. O8 gate poll-PASS (iii) qua poll0 T56/T5 gst_so=269 inspect=1624 dpkg=1569 lúc 19:37:07Z. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker 18:01Z, driver 18:07:20Z, long 18:13:20Z, a 18:32:16Z, b 18:46:30Z, c 18:57:08Z, GO 19:06:36Z; T8 0 ghi/0 launch trong cửa, kit chỉ dựng sau GO.
- Lock: webkit 84l10 chờ lock T56-308 O8 19:11:54–19:18:29Z (6,5 phút, trong trần 900 s nên không lock-skip như 307); các pha còn lại acquire 15–16 s/pha.
- Src lúc O8: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` không flip phía T8.

## §6. O8 — KHÔNG FULL attempt1, gate poll-PASS thật

- Gate **poll-PASS (iii)** gst_so=269 inspect=1624 dpkg=1569. WebKit attempt1 **20/21 exit=1** (E0 WebSocket refused ×3), attempt2 **21/21**, Chromium **21/21**. T56-308 attempt1 20/21 (S7 STALE) → attempt2 21/21, DONE 19:18:27Z. Chuỗi O8 đề xuất 9 → 0, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit exit=0 trọn P1–P5, không đóng băng ct — đề xuất **0 → 1**; chromium P5 0 mẫu.
- 84l10 **7 → 8 đề xuất** (webkit verdict PASS W2 Δ=1 + chromium W2 PASS Δ=0, E4 PASS cả hai); 86n2 **48 → 49** (P5 0 mẫu, P6 trọn); F-268 **không tái hiện 0/9 delta +2, chuỗi đề xuất 0 → 1**; P2 W7 không tái hiện.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js`; preview.tsx `0160a9e2` — không đổi từ 307.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy trong waiter sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log, boot bc0490d0:

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **5 PASS / 0 FAIL / 0 SKIP** exit=0 (19:43:07–19:44:00Z; gồm D5 resume mới) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (19:44:06–19:48:12Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (19:48:17–19:48:30Z; 114 dir) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (19:48:35–19:48:50Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (19:48:55–19:50:05Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log — log suite không flush vào DECODE/W1. ALL-T8-308-DONE 19:50:05Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-308 O8 cross-check:** attempt1 20/21 exit=1 (FAIL S7 STALE seek chưa xác nhận sau 30 s) → attempt2 21/21 + Chromium 21/21, DONE 19:18:27Z (`round308-t56/o8-308t56.log`) — khớp T8 KHÔNG FULL attempt1, đề xuất chuỗi 9 → 0. Lock T56 giữ tới 19:18:27Z giải thích chờ lock webkit 84l10 của T8. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: T8 bắt đầu đọc đĩa 17:38Z, reboot 17:43:11Z, marker hiện 18:01Z trước khi kit tồn tại; lệnh dựng kit đầu bị gate chặn `exit 1`, 0 ghi repo/goals trong cửa phía T8 (chỉ poll stdout/đọc driver log); khe marker vắng ~18:06Z không GO sớm; kit/harness chỉ sau dòng GO bình thường 19:06:36Z + gate PASS. **0 ứng viên ghi-trong-cửa của T8 tự khai.**
- W1: không cửa W1 nào chặn T8 đợt này theo gate log (phase-gate harness kiem=17 hold=0, O8 kiem=10 hold=0; mọi gate-check PASS); 0 ứng viên ghi-trong-W1 của T8 theo gate log.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round308-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 308

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round308-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND308_T8_LIMITS.md` | gate-check PASS ngay trước ghi; SAU FREEZE, trước hạn cứng |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round308-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND308_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round308-t8.txt` | NUL-delimited, 1 entry |

- Boot toàn đợt phía T8: **bc0490d0** (reboot 17:43:11Z trước mọi ghi); kiểm lại trước `.done`.
- Harness **5/5 exit=0 (webkit 84l10 verdict PASS, webkit 85m4 không stall)**; O8 **attempt1 20/21 → attempt2 21/21 + Chromium 21/21, gate poll-PASS thật (T56 attempt1 20/21)**; **F-268 không tái hiện; P2 W7 không tái hiện; waiter MARKER GO giữ + test drivergo 5/5 gồm resume.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND308_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round308-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **DECODE mở trước khi T8 dựng kit** (marker 18:01Z, kit chưa tồn tại) — gate chặn đúng luật, 0 ghi trong cửa, nhưng hệ quả là nộp sau FREEZE lần thứ hai liên tiếp phía T8. Bài học: dựng kit ngay phút đầu lượt, trước khi đọc sâu LIMITS đợt trước.
- **Reboot 17:43:11Z** (796822de → bc0490d0) ngay đầu đợt, trước mọi ghi của T8 — không mất dữ kiện phía T8.
- **Webkit 84l10 có verdict** sau đợt 307 lock-skip: chờ lock 6,5 phút trong trần 900 s, W2 PASS Δ=1 (chromium Δ=0) — 84l10 đề xuất 7 → 8, parent phán Δ=1 webkit có tính sạch không.
- **Webkit 85m4 không stall** sau timeout 124 đợt 307 — stall đề xuất 0 → 1.
- **F-268 không tái hiện** (9/9 delta +1) sau tái hiện 4/6 chromium đợt 307 — chuỗi đề xuất 0 → 1; caveat baseline chromium W1 vẫn còn.
- **O8 attempt1 20/21 cả hai lane** (T8 E0 WebSocket refused; T56 S7 STALE) sau 4 đợt FULL attempt1 — chuỗi đề xuất 9 → 0, parent phán.
- **P2 W7 không tái hiện** cả hai engine.
- Tên đường scratch giữ hậu tố `t8-295-run`/`claim-t8-291-*`/`t8-303-drivergo-test` trong tên file như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 308/boot ghi rõ trong log.
