# PHASE9 ROUND 304 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Waiter MARKER GO giữ nguyên (test 4/4; GO thật 03:14:21Z chỉ sau dòng GO bình thường 03:13:21Z), Harness 4/5 exit=0 một boot 9657dc45 (webkit 85m4 TIMEOUT 124 stall evaluate chết ở P4-lần3), O8 FULL attempt1 gate poll-PASS THẬT phía T8 (21/21 + attempt2 21/21 + Chromium 21/21; T56-304 cũng FULL attempt1 poll-PASS — parent phán chuỗi O8, neo 303 GIỮ 5), F-268-T8-3 tái hiện 1/15 (chromium 86n2 P4-lần1 +2) + caveat baseline chromium W1, P2 W7 không tái hiện. Đề xuất parent: 84l10-clean GIỮ 7 (webkit W2 INCONCLUSIVE playhead 27,633 Δ=0, chromium W2 PASS Δ=0); 86n2-clean 45 → 46 (P5 không restart, 0 mẫu, P6 trọn); stall 85m4 47 → 0 (webkit timeout 124); F-268 chuỗi đợt sạch GIỮ 0; O8 đề xuất 5 → 6 (FULL attempt1 cả hai lane).**
> Đợt mở 02:35:51Z 15/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. T8 nộp TRƯỚC FREEZE. Boot 9657dc45 (btime 00:12:28Z 15/12) suốt đợt, không reboot giữa đợt phía T8.

## §1. Verdict — ĐO MỚI 304 (parent quyết FINAL)

- **Waiter MARKER GO giữ nguyên:** `run-after-go-304t8.sh` chỉ GO khi `round304-p3/driver-304.log` có dòng `MARKER DECODE-MEASURING GO (driver-304 ket thuc binh thuong)` VÀ marker DECODE vắng 3 poll VÀ W1 vắng; trap-only không GO. Test `test-waiter-drivergo-304t8.sh` **4 PASS / 0 FAIL** trước DECODE 02:37:24–02:38:09Z và lại trong suite 04:06:46–04:07:36Z. Chạy thật: waiter start 02:38:18Z, marker seen 02:41:19Z (/tmp/DECODE-MEASURING), dòng GO bình thường 03:13:21Z, DRIVER-GO-LINE-SEEN 03:13:21Z, GO 03:14:21Z, fixtures 03:15:36Z, harness 03:15:41Z — không GO sớm, không GO-EARLY-BLOCKED đợt này (marker hiện suốt cửa DECODE).
- **Harness — 4/5 exit=0, webkit 85m4 exit=124** (03:15:41–03:48:47Z; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 0/124/-1 chromium 0/0/0):
  - webkit 84l10 exit=0 (lock-acquire chờ 03:15:44–03:21:20Z; chạy 03:21:20–03:25:33Z): W1 +1×3 (0→1→2→3); **W2 INCONCLUSIVE playhead cuối 27,633 (không tới cuối) Δ=0**; E4 PASS 3→3 ct 4 ended=true.
  - webkit 85m4 **exit=124 TIMEOUT** (03:25:49–03:40:56Z): P1/P3 PASS, **P2 PASS reset 3385 ms W7 không tái hiện**, P4 +1,+1 rồi **stall ở P4-lần3: evaluate im lặng >60 s 03:29:37Z, probe 1+1 TIMEOUT 30 s 03:30:07Z (kênh evaluate kẹt cứng / page JS chết), silence 123 s → 366 s (diag-stall 2 lần), HARNESS/FAIL page closed 03:40:50Z**; P5 không tới được.
  - chromium 84l10 exit=0 (03:41:11–03:42:12Z): W1 +1×3 nhưng counter 0→1, 2→3, 4→5 (caveat baseline nhảy giữa lần), W2 PASS playhead 30 Δ=0, E4 PASS 6→6 ct 3,89 ended=false.
  - chromium 85m4 exit=0 (03:42:27–03:44:39Z): P2 reset 524 ms, P4 +1×3, P5 0 mẫu.
  - chromium 86n2 exit=0 (03:44:54–03:48:47Z): P3 PASS, P4 **+2,+1,+1**, **P5 PASS không restart, 0 mẫu**, P6 trọn KHÔNG-KẸT.
- **O8 FULL attempt1 gate poll-PASS THẬT phía T8:** waiter exit=1 ở pre-o8 03:48:56Z vì W1 mở (gate-check FAIL lan2 — không launch, không ghi); retry 03:57:58Z gate FAIL lan2 (W1 attempt3 mở lại); launch thật 04:03:39Z gate-check PASS, **O8-GATE poll=1 poll-PASS (iii)** qua `round304-t56/t5-postboot-poll0-9657dc45.log` gst_so=269 gst_deb=269 inspect=1624 dpkg=1569 — KHÔNG phải chuẩn F-245. WebKit attempt1 exit=0 (04:03:40–04:04:42Z) **21/21**, attempt2 exit=0 (04:04:42–04:05:40Z) **21/21**, Chromium exit=0 (04:05:40–04:06:41Z) **21/21**; phase-gate O8 kiem=8 hold=0. **T56-304 O8 FULL attempt1 gate poll-PASS (21/21 + 21/21 + 21/21, đọc đĩa) — hai lane khớp FULL attempt1, đề xuất chuỗi O8 5 → 6, parent phán FINAL.**
- **F-268-T8-3 TÁI HIỆN 1/15** (chromium P4 86n2-lần1 +2) + caveat baseline chromium W1; chuỗi đợt sạch đề xuất **GIỮ 0**.
- **P2 W7:** không tái hiện (webkit 3385 ms; chromium 524 ms; extraEvents=[] hết).
- **Đề xuất chuỗi:** 84l10-clean **GIỮ 7** (webkit W2 INCONCLUSIVE không tới cuối — không tăng, Δ=0 nên không đứt; parent phán); 86n2-clean **45 → 46**; stall 85m4 **47 → 0** (webkit timeout 124); F-268 **GIỮ 0**; O8 **5 → 6 đề xuất** (FULL attempt1 cả hai lane, gate poll-PASS cả hai).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-303 §14.2 (m),(q)

- Đợt 303 (parent §14.2 (m)): O8 lệch attempt1 hai lane gate poll-PASS thật (T56 FULL attempt1, T8 attempt1 20/21 → attempt2), chuỗi GIỮ 5; harness trọn 5/5 một boot — **84l10-clean 6 → 7, 86n2-clean 44 → 45, stall 85m4 sạch đợt 47**; F-268-T8-3 tái hiện 1/15 + caveat baseline, chuỗi GIỮ 0; waiter MARKER GO giữ. (q)-303 bàn giao T8-304: harness/O8 (F-268 tái hiện 1/15 + caveat baseline + 84l10/86n2/stall tăng theo dõi + P2 W7 theo dõi; waiter MARKER GO giữ; suite log không flush vào DECODE/W1; ghi rõ gate O8 + attempt1).
- **Boot:** **9657dc45-e658-4513-a30d-6e7c653c7850** (btime 1797293548, 00:12:28Z 15/12 — sau boot b1fccf62 của 303; số boot/reboot parent phán); không reboot giữa đợt phía T8 (kiểm lại trước `.done`).

## §3. Kit

- Kit `round304-t8/` dựng từ round303-t8 02:36:59Z trước marker DECODE (gate pre-kit PASS; 26 script, sed round303→304/303t8→304t8/303T8→304T8/driver-303→driver-304, boot 9657dc45, btime 1797293548, waiter deadline 04:10Z epoch 1797307800, wait-gate 04:35; O8 glob giữ lịch sử + bổ sung round304/303-t56/t5; bash -n + py_compile + node --check OK, 0 leftover ngoài glob O8/history).
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên 303. Suite log không flush vào DECODE/W1: O8/suite chỉ launch sau GO + gate-check/marker-gate `|| exit 1`; cơ chế hold kiểm bằng test-waiter-glob/drivergo D4.

## §4. POSTBOOT

- Selfcheck 02:38:16Z: lib 6/6 CÓ, plugin dir 32, gst-inspect VẮNG, dpkg.log 621 (POSTBOOT đang chạy). Selfcheck post-GO 03:14:26Z: lib 6/6, plugin dir 269, inspect=1624, dpkg=1569 → O8 gate poll-PASS thật. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- Webkit 84l10 lock-acquire chờ 03:15:44–03:21:20Z; webkit 85m4 stall evaluate chết kéo harness tới 03:48:47Z, 4/5 exit=0 + 1 timeout 124, phase-gate kiem=17 hold=0.
- Src lúc O8: preview.tsx `0160a9e2` không đổi (O8 log 04:03:39Z); bundle dist `index-Dv4FYc5Y.js` không flip phía T8.

## §6. O8 — FULL attempt1, gate poll-PASS thật

- Gate **poll-PASS (iii)** gst_so=269 inspect=1624 dpkg=1569. WebKit attempt1 **21/21 exit=0**, attempt2 **21/21**, Chromium **21/21**. T56-304 FULL attempt1 poll-PASS. Tiến triển: 303 lệch attempt1 → 304 FULL attempt1 cả hai lane. Chuỗi O8 đề xuất 5 → 6, parent phán FINAL.
- Waiter bị W1 chặn ở pre-o8 (03:48:56Z + retry 03:57:58Z gate FAIL lan2) — O8/suite chạy tay sau khi W1 vắng, mọi launch gate-check/marker-gate `|| exit 1` cùng lệnh; không ghi/launch trong cửa W1.

## §7. Stall + chuỗi

- Stall 85m4: webkit P4-lần3 evaluate chết, timeout 124 — đề xuất **47 → 0**; chromium P5 0 mẫu.
- 84l10 **GIỮ 7 đề xuất** (webkit W2 INCONCLUSIVE 27,633 Δ=0; chromium W2 PASS Δ=0); 86n2 **45 → 46** (P5 0 mẫu không restart, P6 trọn); F-268-T8-3 **1/15 + caveat baseline, chuỗi đề xuất GIỮ 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js`; preview.tsx `0160a9e2` — không đổi từ 303.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **4 PASS / 0 FAIL / 0 SKIP** exit=0 (04:06:46–04:07:36Z; cũng 4/4 trước DECODE 02:37Z) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (04:07:41–04:11:46Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (04:11:51–04:12:02Z) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (04:12:07–04:12:22Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (04:12:27–04:13:37Z) |

- Mọi suite capture stdout + hold tới khi marker vắng + gate-check/marker-gate `|| exit 1` trước khi ghi log — log suite không flush vào DECODE/W1. ALL-T8-304-DONE 04:13:37Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-304 O8 cross-check:** FULL attempt1 gate poll-PASS (21/21 + 21/21 + 21/21) — khớp T8 FULL attempt1, đề xuất chuỗi 5 → 6. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit + test drivergo + selfcheck đầu 02:36–02:38Z trước marker (marker seen 02:41:19Z); waiter chỉ stdout suốt cửa; fixtures/harness chỉ launch sau dòng MARKER GO bình thường 03:13:21Z + gate PASS. **0 ghi repo/goals của T8 trong cửa DECODE phía waiter quan sát.**
- W1: cửa W1 mở 03:48Z chặn O8 (waiter exit=1 pre-o8, retry 03:57:58Z gate FAIL) — không launch/ghi trong W1; O8/suite chỉ chạy sau W1 vắng + gate PASS từng lệnh; phase-gate hold=0 cả harness lẫn O8; 0 ứng viên ghi-trong-W1 của T8 theo gate log.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round304-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 304

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round304-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND304_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round304-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND304_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round304-t8.txt` | NUL-delimited, 1 entry |

- Boot kit + harness + O8 + suite + nộp: **9657dc45**; kiểm lại trước `.done`.
- Harness **4/5 exit=0 (webkit 85m4 timeout 124 stall evaluate)**; O8 **FULL attempt1 gate poll-PASS thật, 21/21 + 21/21 + 21/21 (T56 FULL attempt1)**; **F-268-T8-3 tái hiện 1/15 + caveat baseline; P2 W7 không tái hiện; waiter MARKER GO giữ + test 4/4.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND304_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round304-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Webkit 85m4 stall evaluate chết (timeout 124):** P4-lần3 evaluate im lặng, probe 1+1 timeout, silence tới 366 s — stall chain 47 → 0 đề xuất; chromium đối chứng sạch hoàn toàn cùng boot/bundle.
- **Webkit W2 INCONCLUSIVE** (playhead 27,633 không tới cuối, Δ=0) — 84l10 không tăng đề xuất, parent phán GIỮ/đứt.
- **O8 FULL attempt1 cả hai lane** sau đợt 303 lệch attempt1 — đề xuất chuỗi 5 → 6.
- **W1 chặn O8 hai lần** (03:48:56Z, 03:57:58Z gate FAIL lan2) — gate `|| exit 1` hoạt động đúng, không ghi trong cửa; O8 chạy 04:03:39Z sau W1 vắng.
- **F-268-T8-3 tái hiện 1/15** (chromium 86n2 P4-lần1 +2) + caveat baseline chromium W1 — chuỗi đợt sạch GIỮ 0.
- Tên đường scratch giữ hậu tố `t8-295-run`/`claim-t8-291-*`/`t8-303-drivergo-test` trong tên file như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 304/boot ghi rõ trong log.
