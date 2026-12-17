# PHASE9 ROUND 305 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT (SAU FREEZE 07:35Z, trước hạn cứng 08:35Z — DECODE GO muộn 07:05:43Z + O8 chờ lock T56 tới 07:35:14Z + reboot 07:41:17Z giết waiter lúc launch suite, suite chạy tay sau reboot) — Waiter MARKER GO giữ nguyên (test 4/4; GO thật 07:05:43Z chỉ sau dòng GO bình thường 07:04:43Z), Harness 3/5 exit=0 một boot ac2d010b (webkit 84l10=0/85m4=1, chromium 84l10=1/85m4=0/86n2=0), O8 FULL attempt1 gate poll-PASS THẬT phía T8 (21/21 + attempt2 21/21 + Chromium 21/21; T56-305 cũng FULL attempt1 poll-PASS — parent phán chuỗi O8, neo 304 = 6), F-268-T8-3 KHÔNG tái hiện (mọi P4 delta=+1) + caveat baseline chromium W1 (0→1, 2→3 rồi FAIL lần3 paused), P2 W7 TÁI HIỆN webkit (reset 6313 ms, extraEvent ended-at-duration; chromium 593 ms sạch). Đề xuất parent: 84l10-clean GIỮ 7 hay đứt — parent phán (webkit W2 PASS playhead 30 Δ=1 tự nhiên, chromium 84l10 FAIL W1-lần3 video paused trước ép ended); 86n2-clean 46 → 47 (P5 0 mẫu không restart, P6 trọn KHÔNG-KẸT); stall 85m4 0 → 1 đề xuất (không timeout 124; webkit P4-lần3 sync 53,3 s + watchdog evaluate >60 s nhưng probe 1+1 sống, P4 PASS, P5 PASS — exit=1 do P2 W7, không do stall chết); F-268 chuỗi đợt sạch 0 → 1 đề xuất (0 tái hiện, caveat baseline giữ); O8 đề xuất 6 → 7 (FULL attempt1 cả hai lane).**
> Đợt mở 05:35:51Z 15/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. T8 nộp SAU FREEZE, trước hạn cứng (lý do trên, ghi trung thực). Harness+O8 trên boot ac2d010b (btime 05:27:46Z 15/12); reboot 07:41:17Z sang boot 1ae901f7 trong lúc waiter launch suite (SIGTERM) — suite chạy tay trên boot mới.

## §1. Verdict — ĐO MỚI 305 (parent quyết FINAL)

- **Waiter MARKER GO giữ nguyên:** `run-after-go-305t8.sh` chỉ GO khi `round305-p3/driver-305.log` có dòng `MARKER DECODE-MEASURING GO (driver-305 ket thuc binh thuong)` VÀ marker DECODE vắng 3 poll VÀ W1 vắng; trap-only không GO. Test `test-waiter-drivergo-305t8.sh` **4 PASS / 0 FAIL** trước DECODE 05:39:15–05:39:59Z và lại trong suite sau reboot 07:45:27–07:46:12Z. Chạy thật: waiter start 05:40:07Z, marker seen 05:44:38Z (/tmp/DECODE-MEASURING; driver-305 bắt đầu 05:48:26Z, pass a xong 06:29:06Z chậm bất thường), dòng GO bình thường 07:04:43Z, DRIVER-GO-LINE-SEEN 07:04:43Z, GO 07:05:43Z, fixtures 07:06:46Z, harness 07:06:51Z — không GO sớm, không GO-EARLY-BLOCKED.
- **Harness — 3/5 exit=0** (07:06:51–07:27:27Z; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 84l10=0/85m4=1/86n2=-1 chromium 84l10=1/85m4=0/86n2=0):
  - webkit 84l10 exit=0 (07:06:57–07:11:39Z): W1 +1×3 (0→1→2→3); **W2 PASS playhead cuối 30 (tới cuối) Δ=1 restart tự nhiên**; E4 PASS 4→4 ct 4 ended=true.
  - webkit 85m4 **exit=1** (07:11:55–07:18:23Z): P1/P3 PASS, **P2 W7-TÁI-HIỆN (+1) reset 6313 ms, extraEvent ended-at-duration ct=30/30 dtResetMs=7930**, P4 +1,+1,+1 (lần3 sync 53,3 s; watchdog evaluate im >60 s 07:17:14Z, probe 1+1 trả 2 — kênh evaluate còn sống, P4-lần3 PASS 07:17:29Z), P5 PASS seek kẹt 12 mẫu (~2,4 s). Exit=1 do P2 W7, KHÔNG timeout/stall chết như 304 (124).
  - chromium 84l10 **exit=1** (07:18:40–07:19:33Z): W1-lần1 0→1, lần2 2→3 (caveat baseline nhảy giữa lần), **W1-lần3 HARNESS/FAIL video chưa phát thật trước ép ended (paused=true ct=1,56 readyState=4)**; W2/E4 không tới.
  - chromium 85m4 exit=0 (07:19:49–07:22:37Z): P2 PASS reset 593 ms extraEvents=[], P4 +1×3, P5 0 mẫu.
  - chromium 86n2 exit=0 (07:22:54–07:27:23Z): P3 PASS, P4 **+1,+1,+1**, **P5 PASS không restart, 0 mẫu**, P6 trọn KHÔNG-KẸT.
- **O8 FULL attempt1 gate poll-PASS THẬT phía T8:** pre-o8 gate-check PASS 07:27:32Z, O8 launch 07:27:32Z nhưng chờ vite lock của T56 (owner t56-round305 từ 07:27:25Z) tới lock acquired 07:35:14Z; **O8-GATE poll=1 poll-PASS (iii)** qua `round305-t56/t56-postboot-poll0b-ac2d010b.log` gst_so=269 gst_deb=269 inspect=0 dpkg=889 — KHÔNG phải chuẩn F-245 (inspect=0 vì gst-inspect vắng, gate theo poll-PASS+gst_so). WebKit attempt1 exit=0 (07:35:15–07:37:10Z) **21/21**, attempt2 exit=0 (07:37:10–07:39:38Z) **21/21**, Chromium exit=0 (07:39:38–07:41:15Z) **21/21**; O8 DONE 07:41:26Z, phase-gate O8 kiem=8 hold=0. **T56-305 O8 FULL attempt1 gate poll-PASS (21/21 + 21/21 + 21/21, DONE 07:34:58Z, đọc đĩa) — hai lane khớp FULL attempt1, đề xuất chuỗi O8 6 → 7, parent phán FINAL.**
- **F-268-T8-3 KHÔNG tái hiện** (mọi P4 webkit+chromium delta=+1; không +2 nào) + caveat baseline chromium W1; chuỗi đợt sạch đề xuất **0 → 1**, parent phán.
- **P2 W7:** TÁI HIỆN webkit (6313 ms, ended-at-duration); chromium sạch (593 ms).
- **Đề xuất chuỗi:** 84l10-clean **GIỮ 7 hay đứt — parent phán** (webkit W2 PASS Δ=1, chromium FAIL W1-lần3); 86n2-clean **46 → 47**; stall 85m4 **0 → 1 đề xuất** (không timeout, watchdog probe sống); F-268 **0 → 1 đề xuất**; O8 **6 → 7 đề xuất** (FULL attempt1 cả hai lane, gate poll-PASS cả hai).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-304 §14.2 (m),(q)

- Đợt 304 (parent §14.2 (m)): O8 FULL attempt1 hai lane gate poll-PASS thật, chuỗi 5 → 6; harness 4/5 một boot — **84l10-clean GIỮ 7 (W2 INCONCLUSIVE), 86n2-clean 45 → 46, stall 85m4 đứt 47 → 0 (webkit timeout 124)**; F-268-T8-3 tái hiện 1/15 + caveat baseline, chuỗi GIỮ 0; waiter MARKER GO giữ. (q)-304 bàn giao T8-305: harness/O8 (F-268 tái hiện 1/15 + caveat baseline + stall đứt/84l10 INCONCLUSIVE theo dõi + P2 W7 theo dõi; waiter MARKER GO giữ; suite log không flush vào DECODE/W1; ghi rõ gate O8 + attempt1).
- **Boot:** harness+O8 **ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7** (btime 1797312466, 05:27:46Z 15/12); reboot **07:41:17Z** sang **1ae901f7-c731-496e-a1a4-78fdb1062bbb** (btime 1797320477) giết waiter (SIGTERM) ngay sau O8 DONE lúc launch suite đầu + EDQUOT mkdir o8-probe trong stderr; suite chạy tay trên boot mới 07:45:27Z. Số boot/reboot parent phán.

## §3. Kit

- Kit `round305-t8/` dựng từ round304-t8 05:39Z trước marker DECODE (marker-scan vắng 05:38:55Z; 26 script, sed round304→305/304t8→305t8/304T8→305T8/driver-304→305, boot ac2d010b, btime 1797312466, waiter deadline 07:10Z epoch 1797318600, wait-gate 07:35; O8 glob giữ lịch sử + bổ sung round305/304-t56/t5; bash -n + py_compile + node --check OK 05:39:09Z, 0 leftover ngoài glob O8/history).
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên 304. Suite log không flush vào DECODE/W1: O8/suite chỉ launch sau GO + gate-check/marker-gate `|| exit 1`; suite sau reboot cũng gate từng suite + marker-gate trước ghi log.

## §4. POSTBOOT

- Selfcheck 05:40:06Z: lib 0/6, plugin dir 0, gst-inspect VẮNG, dpkg.log 2 (replay chưa chạy). Selfcheck post-GO 07:05:48Z: vẫn lib thiếu/plugin 0/dpkg 2 phía selfcheck T8, nhưng O8 gate poll-PASS (iii) qua poll0b T56 gst_so=269 dpkg=889 lúc 07:35:15Z (replay xong trong lúc harness/O8 chờ lock). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE driver chậm: marker 05:44:38Z, driver bắt đầu 05:48:26Z, long xong 05:54:07Z, normal-a 06:29:06Z, b 06:41:51Z, c 06:54:29Z, GO line 07:04:43Z — GO muộn là nguyên nhân chính nộp sau FREEZE.
- Src lúc O8: preview.tsx `0160a9e2` không đổi (O8 log 07:27:34Z); bundle dist `index-Dv4FYc5Y.js` không flip phía T8.

## §6. O8 — FULL attempt1, gate poll-PASS thật

- Gate **poll-PASS (iii)** gst_so=269 inspect=0 dpkg=889. WebKit attempt1 **21/21 exit=0**, attempt2 **21/21**, Chromium **21/21**. T56-305 FULL attempt1 poll-PASS. Chuỗi O8 đề xuất 6 → 7, parent phán FINAL.
- O8 chờ vite lock T56 07:27:35–07:35:14Z (queue vị trí 1) — không ghi/launch trong lúc chờ ngoài log /tmp; mọi launch gate-check/marker-gate `|| exit 1` cùng lệnh.

## §7. Stall + chuỗi

- Stall 85m4: webkit P4-lần3 sync 53,3 s + watchdog evaluate >60 s, probe sống, hoàn thành không timeout — đề xuất **0 → 1**; chromium P5 0 mẫu.
- 84l10 **GIỮ 7 hay đứt parent phán** (webkit W2 PASS Δ=1; chromium FAIL W1-lần3); 86n2 **46 → 47** (P5 0 mẫu, P6 trọn); F-268 **0 tái hiện + caveat baseline, chuỗi đề xuất 0 → 1**; P2 W7 tái hiện webkit.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js`; preview.tsx `0160a9e2` — không đổi từ 304.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Waiter bị reboot giết 07:41:42Z lúc launch suite đầu; suite chạy tay sau reboot trên boot 1ae901f7, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log:

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **4 PASS / 0 FAIL / 0 SKIP** exit=0 (07:45:27–07:46:12Z; cũng 4/4 trước DECODE 05:39Z) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (07:46:17–07:50:19Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (07:50:24–07:50:32Z) |
| test-fail-loud | **49 PASS / 0 FAIL / 0 SKIP** exit=0 (07:50:37–07:50:50Z; 304 là 50 — chênh do môi trường Xvfb sau reboot, ghi trung thực) |
| test-bootcheck-waiter | **14 PASS / 2 FAIL** exit=1 (07:50:55–07:52:02Z; FAIL W2/C2 bootcheck đúng boot vì boot đã đổi ac2d010b → 1ae901f7 sau reboot — kỳ vọng kit là boot harness, không sửa kit giữa chừng) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log — log suite không flush vào DECODE/W1. ALL-SUITES-DONE 07:52:02Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-305 O8 cross-check:** FULL attempt1 gate poll-PASS (21/21 + 21/21 + 21/21, DONE 07:34:58Z) — khớp T8 FULL attempt1, đề xuất chuỗi 6 → 7. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit + test drivergo + selfcheck đầu 05:38–05:40Z trước marker (marker seen 05:44:38Z); waiter chỉ stdout suốt cửa; fixtures/harness chỉ launch sau dòng MARKER GO bình thường 07:04:43Z + gate PASS. **0 ghi repo/goals của T8 trong cửa DECODE phía waiter quan sát.**
- W1: không cửa W1 nào chặn T8 đợt này theo gate log (pre-o8 PASS 07:27:32Z; phase-gate hold=0 cả harness lẫn O8); 0 ứng viên ghi-trong-W1 của T8 theo gate log.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round305-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 305

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round305-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND305_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi; SAU FREEZE, trước hạn cứng |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round305-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND305_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round305-t8.txt` | NUL-delimited, 1 entry |

- Boot kit + harness + O8: **ac2d010b**; suite + nộp: **1ae901f7** (reboot 07:41:17Z); kiểm lại trước `.done`.
- Harness **3/5 exit=0 (webkit 85m4 exit=1 P2 W7, chromium 84l10 exit=1 W1-lần3 paused)**; O8 **FULL attempt1 gate poll-PASS thật, 21/21 + 21/21 + 21/21 (T56 FULL attempt1)**; **F-268-T8-3 không tái hiện + caveat baseline; P2 W7 tái hiện webkit 6313 ms; waiter MARKER GO giữ + test 4/4.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND305_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round305-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **DECODE GO muộn 07:04:43Z** (driver pass a 35 phút) + **O8 chờ lock T56 tới 07:35:14Z** + **reboot 07:41:17Z giết waiter lúc launch suite** — ba nguyên nhân nộp sau FREEZE, vẫn trước hạn cứng; suite chạy tay sau reboot, bootcheck suite FAIL 2 đúng kỳ vọng boot cũ.
- **P2 W7 tái hiện webkit** (reset 6313 ms, ended-at-duration) sau đợt 304 không tái hiện; chromium sạch 593 ms.
- **Chromium 84l10 FAIL W1-lần3 paused** + caveat baseline 0→1, 2→3 — 84l10 parent phán GIỮ/đứt.
- **Webkit stall nhẹ**: P4-lần3 sync 53,3 s + watchdog >60 s nhưng probe sống, không timeout như 304 — stall đề xuất 0 → 1.
- **O8 FULL attempt1 cả hai lane** đợt thứ hai liên tiếp — đề xuất chuỗi 6 → 7.
- **F-268 không tái hiện** (mọi P4 +1) — chuỗi đợt sạch đề xuất 0 → 1.
- Tên đường scratch giữ hậu tố `t8-295-run`/`claim-t8-291-*`/`t8-303-drivergo-test` trong tên file như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 305/boot ghi rõ trong log.
