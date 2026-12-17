# PHASE9 ROUND 303 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Waiter MARKER GO giữ nguyên (test 4/4; GO thật 00:34:53Z chỉ sau dòng GO bình thường 00:33:36Z, GO-EARLY-BLOCKED suốt 23:42–00:02Z khi marker vắng mà chưa có dòng GO), Harness TRỌN 5/5 exit=0 một boot b1fccf62, O8 gate poll-PASS THẬT nhưng WebKit attempt1 20/21 exit=1 — attempt2 21/21 + Chromium 21/21 (KHÔNG trọn attempt1 phía T8; T56-303 FULL attempt1 poll-PASS — parent phán chuỗi O8), F-268-T8-3 tái hiện 1/15 + caveat baseline chromium W1, P2 W7 không tái hiện. Đề xuất parent: 84l10-clean 6 → 7 (W2 Δ=0 cả hai engine); 86n2-clean 44 → 45 (P5 không restart, 0 mẫu); stall 85m4 46 → 47; F-268 chuỗi đợt sạch GIỮ 0; O8 parent phán (T8 attempt2 vs T56 attempt1).**
> Đợt mở 23:35:51Z 14/12/2026; FREEZE 01:35Z; hạn cứng 02:35Z 15/12. T8 nộp TRƯỚC FREEZE. Boot b1fccf62 (btime 23:28:55Z 14/12) suốt đợt, không reboot giữa đợt phía T8.

## §1. Verdict — ĐO MỚI 303 (parent quyết FINAL)

- **Waiter MARKER GO giữ nguyên:** `run-after-go-303t8.sh` chỉ GO khi `round303-p3/driver-303.log` có dòng `MARKER DECODE-MEASURING GO (driver-303 ket thuc binh thuong)` VÀ marker DECODE vắng 3 poll VÀ W1 vắng; trap-only không GO. Test `test-waiter-drivergo-303t8.sh` **4 PASS / 0 FAIL** trước DECODE 23:37:43–23:38:28Z và lại trong suite 01:07:05–01:07:54Z. Chạy thật: waiter start 23:38:51Z, marker seen 23:41:21Z (/tmp/DECODE-MEASURING) rồi vắng — **GO-EARLY-BLOCKED lặp lại 23:42:51–00:02:21Z** (marker vắng 3 poll, chưa có dòng GO, không launch); driver-303 chạy 00:05:41–00:33:36Z (long/normal-a/b/c/d att1 OK), dòng GO bình thường 00:33:36Z, DRIVER-GO-LINE-SEEN 00:33:53Z, GO 00:34:53Z, fixtures 00:35:41Z, harness 00:35:46Z — không GO sớm.
- **Harness — TRỌN 5/5 exit=0** (00:35:46–01:01:28Z; phase-gate kiem=17 hold=0 mid-window=0; ALL DONE webkit 0/0/-1 chromium 0/0/0):
  - webkit 84l10 exit=0 (00:35:51–00:39:12Z): W1 +1×3 (0→1→2→3); **W2 PASS playhead 30 Δ=0** (hết Δ=1 của 302); E4 PASS 3→3 ct 4 ended=true.
  - webkit 85m4 exit=0 (lock-acquire chờ 00:39:13–00:48:15Z; chạy 00:48:15–00:52:47Z): P1/P3 PASS, **P2 PASS reset 2396 ms W7 không tái hiện**, P4 +1×3 (đồng bộ 10,4/6,7/15,0 s), P5 PASS 4 mẫu ~0,8 s.
  - chromium 84l10 exit=0 (00:53:02–00:54:24Z): W1 +1×3 nhưng counter 0→1, 2→3, 4→5 (caveat baseline nhảy giữa lần), W2 PASS Δ=0, E4 PASS 6→6 ct 4 ended=true.
  - chromium 85m4 exit=0 (00:54:40–00:57:06Z): P2 reset 879 ms, P4 **+1,+2,+1**, P5 0 mẫu.
  - chromium 86n2 exit=0 (00:57:22–01:01:28Z): P3 PASS, P4 +1×3, **P5 PASS không restart, 0 mẫu** (hết P5 +1 ended-at-duration của 302), P6 trọn KHÔNG-KẸT.
- **O8 gate poll-PASS THẬT, KHÔNG trọn attempt1 phía T8:** launch 01:01:37Z gate-check PASS, **O8-GATE poll=1 poll-PASS (iii)** qua `round303-t56/t5-postboot-poll0-b1fccf62.log` gst_so=269 gst_deb=269 inspect=1624 dpkg=1569 — KHÔNG phải chuẩn F-245. WebKit attempt1 exit=1 (01:01:46–01:03:37Z) **20/21** (S1 mouse click lần 2 PASS trong log; 1 fail khác — chi tiết JSON attempt1 giữ riêng), S1 probe exit=0 01:03:37–01:03:58Z, attempt2 exit=0 (01:03:58–01:05:39Z) **21/21**, Chromium exit=0 (01:05:39–01:06:59Z) **21/21**; phase-gate O8 kiem=10 hold=0. **T56-303 O8 FULL attempt1 gate poll-PASS (21/21 + 21/21 + 21/21, đọc đĩa) — hai lane lệch attempt1, parent phán chuỗi O8 (302: 5).**
- **F-268-T8-3 TÁI HIỆN 1/15** (chromium P4 85m4-lần2 +2) + caveat baseline chromium W1; chuỗi đợt sạch đề xuất **GIỮ 0**.
- **P2 W7:** không tái hiện (webkit 2396 ms; chromium 879 ms; extraEvents=[] hết).
- **Đề xuất chuỗi:** 84l10-clean **6 → 7**; 86n2-clean **44 → 45**; stall 85m4 **46 → 47**; F-268 **GIỮ 0**; O8 **parent phán** (T8 attempt1 20/21, T56 FULL attempt1, gate poll-PASS cả hai).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-302 §14.2 (m),(q)

- Đợt 302 (parent §14.2 (m)): O8 FULL trọn attempt1 cả hai lane gate poll-PASS thật, chuỗi 4 → 5; harness trọn 5/5 cả hai boot — **84l10-clean GIỮ 6 (webkit W2 boot2 Δ=1), 86n2-clean GIỮ 44 (chromium P5 boot2 CÓ-RESTART +1 ended-at-duration), stall 85m4 sạch đợt 46**; F-268-T8-3 tái hiện 2/15 boot1 + 4/15 boot2 + caveat baseline, chuỗi GIỮ 0; waiter MARKER GO giữ. (q)-302 bàn giao T8-303: harness/O8 (F-268 2/15 + 4/15 + caveat baseline + 84l10 Δ=1/86n2 P5 +1 theo dõi + P2 W7 theo dõi; waiter MARKER GO giữ; suite log không flush vào DECODE/W1; ghi rõ gate O8).
- **Boot:** **b1fccf62-1889-4fd0-983e-2637c601f4b3** (btime 1797290935, 23:28:55Z 14/12 — sau boot 22cd3e57 của 302; số boot/reboot parent phán); không reboot giữa đợt phía T8 (kiểm lại trước `.done`).

## §3. Kit

- Kit `round303-t8/` dựng từ round302-t8 23:37:29Z trước marker DECODE (gate pre-kit PASS; 26 script, sed round302→303/302t8→303t8/ROUND302→ROUND303/driver-302→driver-303, boot b1fccf62, btime 1797290935, waiter deadline 01:10Z epoch 1797297000, wait-gate 01:35; O8 glob giữ lịch sử + bổ sung round303/302-t56/t5; bash -n + py_compile + node --check OK, 0 leftover ngoài glob O8/history).
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên 302. Suite log không flush vào DECODE/W1: O8/suite chỉ launch sau GO + gate-check/marker-gate `|| exit 1`; cơ chế hold kiểm bằng test-waiter-glob/drivergo D4.

## §4. POSTBOOT

- Selfcheck 23:38:43Z: lib 6/6 CÓ, plugin dir 32, gst-inspect VẮNG, dpkg.log 632 (POSTBOOT đang chạy). Selfcheck post-GO 00:34:58Z: lib 6/6, plugin dir 269, inspect=1624, dpkg=1569 → O8 gate poll-PASS thật. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- Driver DECODE muộn (00:05:41Z) + webkit 85m4 lock-acquire chờ ~9m02s (00:39:13–00:48:15Z) làm harness kéo dài 00:35:46–01:01:28Z nhưng trọn 5/5 exit=0, phase-gate kiem=17 hold=0.
- Src lúc O8: preview.tsx `0160a9e2` không đổi (O8 log 01:01:37Z); bundle dist `index-Dv4FYc5Y.js` theo T56-303, không flip phía T8.

## §6. O8 — gate poll-PASS thật, attempt1 20/21 phía T8

- Gate **poll-PASS (iii)** gst_so=269 inspect=1624 dpkg=1569. WebKit attempt1 **20/21 exit=1**, attempt2 **21/21 exit=0**, Chromium **21/21**. T56-303 FULL attempt1 poll-PASS. Tiến triển: 302 FULL attempt1 cả hai lane → 303 T56 FULL attempt1, T8 attempt2. Chuỗi O8 parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit P5 4 mẫu ~0,8 s PASS, chromium P5 0 mẫu — đề xuất **46 → 47**.
- 84l10 **6 → 7** (W2 Δ=0 cả hai engine, hết Δ=1-302); 86n2 **44 → 45** (P5 không restart, hết +1-302); F-268-T8-3 **1/15 + caveat baseline, chuỗi đề xuất GIỮ 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` (T56-303); preview.tsx `0160a9e2` — không đổi từ 302.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **4 PASS / 0 FAIL / 0 SKIP** exit=0 (01:07:05–01:07:54Z; cũng 4/4 trước DECODE 23:37Z) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (01:07:59–01:12:05Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (01:12:10–01:12:21Z) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (01:12:26–01:12:41Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (01:12:46–01:13:57Z) |

- Mọi suite capture stdout + hold tới khi marker vắng + gate-check/marker-gate `|| exit 1` trước khi ghi log — log suite không flush vào DECODE/W1. ALL-T8-303-DONE 01:13:57Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-303 O8 cross-check:** FULL attempt1 gate poll-PASS (21/21 + 21/21 + 21/21) — lệch T8 attempt1 20/21, parent phán. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit + test drivergo + selfcheck đầu 23:37–23:38Z trước marker (marker seen 23:41:21Z); waiter chỉ stdout suốt cửa (GO-EARLY-BLOCKED 23:42–00:02Z không ghi/launch); fixtures/harness chỉ launch sau dòng MARKER GO bình thường 00:33:36Z + gate PASS. **0 ghi repo/goals của T8 trong cửa DECODE phía waiter quan sát.**
- W1: không cửa W1 nào chặn harness/O8/suite phía T8 (mọi gate-check/marker-gate PASS, phase-gate hold=0 cả harness lẫn O8); 0 ứng viên ghi-trong-W1 của T8 theo gate log.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round303-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 303

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round303-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND303_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round303-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND303_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round303-t8.txt` | NUL-delimited, 1 entry |

- Boot kit + harness + O8 + suite + nộp: **b1fccf62**; kiểm lại trước `.done`.
- Harness **TRỌN 5/5 exit=0**; O8 **gate poll-PASS thật, T8 attempt1 20/21 → attempt2 21/21 + Chromium 21/21 (T56 FULL attempt1)**; **F-268-T8-3 tái hiện 1/15 + caveat baseline; P2 W7 không tái hiện; waiter MARKER GO giữ + test 4/4 + GO-EARLY-BLOCKED thật.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND303_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round303-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **GO-EARLY-BLOCKED thật kéo dài ~20 phút:** marker DECODE vắng từ 23:41Z nhưng driver-303 mãi 00:05:41Z mới chạy, GO bình thường 00:33:36Z — waiter MARKER GO chặn đúng, không launch sớm như GO giả 300. Đây là kiểm chứng thật mạnh nhất của vá MARKER GO.
- **O8 attempt1 20/21 phía T8 vs FULL attempt1 phía T56** cùng gate poll-PASS/boot — ghi rõ, parent phán chuỗi; không chạy lại chọn lọc ngoài attempt2 của driver.
- **F-268-T8-3 tái hiện 1/15** (nhẹ hơn 2/15 + 4/15 của 302) + caveat baseline chromium W1 — chuỗi đợt sạch GIỮ 0.
- **84l10 Δ=1 và 86n2 P5 +1 của 302 đều hết** (W2 Δ=0 cả hai engine; P5 0 mẫu không restart) — đề xuất chuỗi 6 → 7 / 44 → 45.
- Tên đường scratch giữ hậu tố `t8-295-run`/`claim-t8-291-*` trong tên file như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 303/boot ghi rõ trong log.
