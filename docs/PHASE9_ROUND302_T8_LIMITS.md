# PHASE9 ROUND 302 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Waiter MARKER GO giữ nguyên (test 4/4; GO thật 21:14:52Z chỉ sau dòng GO bình thường 21:13:31Z), Harness TRỌN 5/5 exit=0 trên CẢ HAI boot (boot1 5077fc1e xong trước reboot 21:35:56Z giết O8 WebKit attempt1; boot2 22cd3e57 chạy lại trọn), O8 FULL TRỌN attempt1 trên boot2 gate poll-PASS THẬT (21/21 + attempt2 21/21 + Chromium 21/21; boot1 gate chuẩn F-245 dở vì reboot), F-268-T8-3 TÁI HIỆN 2/15 boot1 + 4/15 boot2 + caveat baseline chromium W1, P2 W7 không tái hiện. Hai điểm parent phán chuỗi: webkit W2 boot2 Δ=1 (boot1 Δ=0) và chromium 86n2 boot2 P5 CÓ-RESTART +1 ended-at-duration (exit=0 KHÔNG FAIL). Đề xuất parent: O8 4 → 5 (poll-PASS); 84l10/86n2/stall parent phán theo hai điểm trên (nếu tính sạch: 6→7 / 44→45 / 45→46); F-268 chuỗi đợt sạch GIỮ 0.**
> Đợt mở 20:35:51Z 14/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. T8 nộp TRƯỚC FREEZE. Boot1 5077fc1e (btime 18:59:34Z); reboot 21:35:56Z sang boot2 22cd3e57 — harness chạy lại trọn + O8 + suite trên boot2.

## §1. Verdict — ĐO MỚI 302 (parent quyết FINAL)

- **Waiter MARKER GO giữ nguyên:** `run-after-go-302t8.sh` chỉ GO khi `round302-p3/driver-302.log` có dòng `MARKER DECODE-MEASURING GO (driver-302 ket thuc binh thuong)` VÀ marker DECODE vắng 3 poll VÀ W1 vắng; trap-only không GO. Test `test-waiter-drivergo-302t8.sh` **4 PASS / 0 FAIL** trước DECODE 20:37:37–20:38:22Z và lại trong suite 22:18:15–22:19:04Z. Chạy thật: waiter start 20:38:50Z, marker seen 20:41:50Z, driver 20:44:31–21:13:31Z (long/normal-a/b/c/d att1 OK), dòng GO bình thường 21:13:31Z, DRIVER-GO-LINE-SEEN 21:13:52Z, GO 21:14:52Z, fixtures 21:15:46Z, harness 21:15:51Z — không GO sớm. Lượt boot2 waiter start 21:36:58Z thấy dòng GO có sẵn, GO 21:37:58Z.
- **Harness boot1 5077fc1e — TRỌN 5/5 exit=0** (21:15:51–21:32:41Z; phase-gate kiem=17 hold=0 mid-window=0):
  - webkit 84l10 exit=0 (21:15:56–21:18:52Z): W1 +1×3 (0→1→2→3); W2 PASS playhead 30 Δ=0; E4 PASS 3→3 ct 4 ended=true.
  - webkit 85m4 exit=0 (21:19:08–21:23:32Z): P1/P3 PASS, **P2 PASS reset 1704 ms W7 không tái hiện**, P4 +1×3 (đồng bộ 18,1/13,8/7,8 s), P5 PASS 7 mẫu ~1,4 s.
  - chromium 84l10 exit=0 (21:23:48–21:25:23Z): W1 +1×3 nhưng counter 0→1, 1→2, 3→4 (caveat baseline nhảy 2→3 giữa lần), W2 PASS Δ=0, E4 PASS 5→5 ct 3,925 ended=true.
  - chromium 85m4 exit=0 (21:25:39–21:28:14Z): P2 reset 704 ms, P4 **+2,+1,+1**, P5 0 mẫu.
  - chromium 86n2 exit=0 (21:28:30–21:32:38Z): P3 PASS, P4 **+1,+2,+1**, P5 PASS 0 mẫu, P6 trọn KHÔNG-KẸT.
  - O8 boot1 launch 21:32:46Z gate chuẩn F-245 (gst_so=269 gst_deb=269 inspect=0 dpkg=2, POSTBOOT chưa đủ), WebKit attempt1 start 21:32:53Z, **reboot 21:35:56Z giết giữa attempt1** — không kết quả O8 boot1.
- **Harness boot2 22cd3e57 — TRỌN 5/5 exit=0** (launch 21:38:54Z; webkit 84l10 lock-acquire chờ 21:39:00–21:49:41Z; ALL DONE 22:01:50Z webkit 0/0/-1 chromium 0/0/0; phase-gate kiem=17 hold=0 mid-window=0):
  - webkit 84l10 exit=0 (21:49:41–21:51:33Z): W1 +1×3 (0→1→2→3); **W2 PASS playhead 30 nhưng Δ=1** (restart tự nhiên 1 — khác Δ=0 boot1/mọi đợt gần; parent phán 84l10-clean); E4 PASS 4→4 ct 4 ended=true.
  - webkit 85m4 exit=0 (21:51:49–21:54:11Z): P1/P3 PASS, **P2 PASS reset 932 ms W7 không tái hiện**, P4 +1×3 (1,9/1,8/3,5 s), P5 PASS 0 mẫu.
  - chromium 84l10 exit=0 (21:54:26–21:55:26Z): W1 **+1,+2,+1** (counter 0→1, 2→4, 4→5 — caveat baseline), W2 PASS Δ=0, E4 PASS 6→6 ct 3,999 ended=false.
  - chromium 85m4 exit=0 (21:55:42–21:57:43Z): P2 reset 511 ms, P4 **+2,+2,+2**, P5 0 mẫu.
  - chromium 86n2 exit=0 (21:57:58–22:01:50Z): P3 PASS, P4 +1×3, **P5 CÓ-RESTART (+1) ended-at-duration** (ct=30 dur=30, extraEvents 1, seek kẹt 0 mẫu; KẾT QUẢ KHÔNG FAIL), P6 trọn. Parent phán 86n2-clean/stall.
- **O8 FULL TRỌN attempt1 (boot2) gate poll-PASS THẬT:** W1 mở ngay khi harness boot2 xong (marker-gate pre-O8 HOLD 22:01:53Z, run-after-go exit=1 đúng luật — không ghi/launch trong W1); W1 vắng ~22:14:47Z (attempt birth 22:06:27Z, 22:10:50Z quan sát), O8 relaunch gate-check PASS 22:15:00Z, **O8-GATE poll=1 poll-PASS (iii)** qua `round302-t56/t5-postboot-poll0-22cd3e57.log` gst_so=269 gst_deb=269 inspect=1624 dpkg=1569 — KHÔNG phải chuẩn F-245 như boot1/301. WebKit attempt1 exit=0 (22:15:01–22:16:03Z) **21/21** S1 mouse click lần 2, attempt2 exit=0 (22:16:03–22:17:08Z) **21/21**, Chromium exit=0 (22:17:08–22:18:09Z) **21/21**; phase-gate O8 kiem=8 hold=0. Khớp T56-302 O8 FULL attempt1 poll-PASS (đọc đĩa).
- **F-268-T8-3 TÁI HIỆN 2/15 boot1 + 4/15 boot2** (boot1: chromium P4 85m4-lần1 +2, P4 86n2-lần2 +2; boot2: chromium W1-lần2 +2, P4 85m4 cả 3 lần +2) + caveat baseline chromium W1 cả hai boot; chuỗi đợt sạch đề xuất **GIỮ 0**.
- **P2 W7:** không tái hiện mọi lượt có log P2 (boot1 1704/704 ms; boot2 932/511 ms; extraEvents=[] hết).
- **Đề xuất chuỗi:** O8 **4 → 5** (poll-PASS thật); 84l10-clean **6 → 7 nếu Δ=1 W2 boot2 được tính sạch, GIỮ 6 nếu không**; 86n2-clean **44 → 45 nếu P5 +1 ended-at-duration được tính sạch, GIỮ 44 nếu không**; stall 85m4 **45 → 46** (85m4 cả hai boot sạch; P5 +1 thuộc 86n2 — parent gộp); F-268 **GIỮ 0**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-301 §14.2 (m),(o),(q)

- Đợt 301 (parent §14.2 (m)): O8 FULL trọn attempt1 cả hai lane gate chuẩn F-245 (POSTBOOT poll0 cả hai boot CHƯA ĐỦ), chuỗi 3 → 4 kèm caveat; harness trọn 5/5 boot2, 84l10-clean 5 → 6; 86n2-clean 43 → 44; stall 85m4 sạch đợt 45; F-268-T8-3 tái hiện 2/15 + caveat baseline, chuỗi GIỮ 0; waiter vá MARKER GO kiểm chứng 4/4. (o)-301: W1 3 cửa, vi phạm P2_LIMITS birth trong cửa, chuỗi 0-vi-phạm 2 → 0. (q)-301 bàn giao T8-302: harness/O8 (F-268 2/15 + caveat baseline + P2 W7 theo dõi; waiter MARKER GO giữ; suite log không flush vào W1; ghi rõ gate O8 poll-PASS hay F-245).
- **Boot:** boot1 **5077fc1e-67ed-435b-a25a-80dbc626946a** (btime 1797274774, 18:59:34Z — sau boot 22840421 của 301; T56-302 suy ra #311/reboot #130, parent phán); **reboot 21:35:56Z** sang boot2 **22cd3e57-ba42-49ed-ae17-73e3f4181805** (btime 1797284156) giữa O8 WebKit attempt1 boot1; harness chạy lại trọn + O8 + suite + nộp trên boot2 (kiểm lại trước `.done`).

## §3. Kit

- Kit `round302-t8/` dựng từ round301-t8 20:37:28Z trên boot1 trước marker DECODE (pre-kit gate PASS 2 lần; 26 script, sed round301→302/301t8→302t8/ROUND301→ROUND302, boot 5077fc1e, btime 1797274774, waiter deadline 22:10Z epoch 1797286200, wait-gate 22:35; O8 glob giữ lịch sử + bổ sung round302/301-t56/t5; **sửa tay driver-301→driver-302 trong run-after-go/test-drivergo** — sed vòng không bắt `driver-301.log`/dòng GO; bash -n + py_compile + node --check OK, 0 leftover ngoài glob O8).
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên 301. Suite log không flush vào W1: O8/suite chỉ launch sau W1 vắng + gate-check/marker-gate `|| exit 1`; cơ chế hold kiểm bằng test-waiter-glob/drivergo D4.

## §4. POSTBOOT

- Selfcheck boot1 20:38:39Z + post-GO 21:14:57Z: 6/6 lib THIẾU, plugin dir 0, gst-inspect VẮNG, dpkg.log 2 dòng → O8 gate boot1 qua chuẩn F-245. Selfcheck boot2 21:38:03Z: lib 3/6 CÓ, plugin dir 3, dpkg 225 (POSTBOOT đang chạy); tới O8 relaunch 22:15:01Z poll-PASS thật (inspect=1624 dpkg=1569). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- Reboot 21:35:56Z giết O8 WebKit attempt1 boot1 (harness boot1 đã trọn 5/5, log còn nguyên trong stdout/smoke). Lượt boot2 chạy lại trọn không chọn lọc; webkit 84l10 lock-acquire chờ ~10m41s (21:39:00–21:49:41Z) rồi 5 pha exit=0 liên tục. W1 mở 22:01:53Z ngay sau harness — marker-gate chặn O8 launch đúng luật, không ứng viên ghi-trong-W1 của T8.
- Src lúc nộp: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` md5 `42d07fbf` không flip (kiểm 22:25Z).

## §6. O8 — FULL TRỌN attempt1, gate poll-PASS thật

- Boot1 gate chuẩn F-245 dở vì reboot; boot2 gate **poll-PASS (iii)** gst_so=269 inspect=1624 dpkg=1569. WebKit attempt1 **21/21 exit=0**, attempt2 **21/21 exit=0**, Chromium **21/21**. Tiến triển: 301 FULL gate F-245 → 302 FULL gate poll-PASS thật. Đề xuất chuỗi §1, parent quyết FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit P5 boot1 7 mẫu ~1,4 s PASS, boot2 0 mẫu; chromium P5 0 mẫu cả hai boot — đề xuất **45 → 46** (parent gộp P5 +1 của 86n2 boot2).
- 84l10/86n2 đề xuất có điều kiện §1 (W2 Δ=1 webkit boot2; P5 +1 86n2 boot2); F-268-T8-3 **2/15 boot1 + 4/15 boot2 + caveat baseline, chuỗi đề xuất GIỮ 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` / `42d07fbf`; preview.tsx `0160a9e2` — không đổi từ 301.

## §9. Suite kiểm kit — boot2, capture-then-write + LOG-HOLD

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **4 PASS / 0 FAIL / 0 SKIP** exit=0 (22:18:15–22:19:04Z; cũng 4/4 trước DECODE 20:37Z) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (22:19:09–22:23:15Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (22:23:20–22:23:30Z) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (22:23:35–22:23:50Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (22:23:55–22:25:06Z) |

- Mọi suite capture stdout + hold tới khi marker vắng + gate-check/marker-gate `|| exit 1` trước khi ghi log — log suite không flush vào W1/DECODE. ALL-T8-302-DONE 22:25:06Z boot2.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS+.done ở docs: P1, P3, P4, T2, T5 (+ P2/T01/T1 LIMITS chưa .done) và T56_LIMITS+.done ở hidden. **T56-302 O8 cross-check khớp T8**: FULL attempt1 gate poll-PASS. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit + test drivergo + selfcheck đầu 20:37–20:38Z trước marker (marker seen 20:41:50Z); waiter chỉ stdout suốt cửa DECODE; fixtures/harness chỉ launch sau dòng MARKER GO bình thường + gate PASS. **0 ghi repo/goals của T8 trong cửa DECODE.**
- W1: harness boot2 xong 22:01:53Z đúng lúc W1 mở — marker-gate HOLD chặn O8 launch (run-after-go exit=1), T8 chỉ đọc poll marker trong các cửa W1 (birth quan sát 22:06:27Z/22:10:50Z, vắng ~22:14:47Z), không ghi; O8/suite/LIMITS chỉ sau W1 vắng + gate-check/marker-gate PASS `|| exit 1` cùng lệnh.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round302-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 302

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round302-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND302_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round302-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND302_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round302-t8.txt` | NUL-delimited, 1 entry |

- Boot kit + harness boot1: **5077fc1e**; reboot 21:35:56Z, harness trọn + O8 + suite + nộp: **22cd3e57**; kiểm lại trước `.done`.
- Harness **TRỌN 5/5 exit=0 cả hai boot**; O8 **FULL TRỌN attempt1 (21/21 + 21/21 + 21/21, gate poll-PASS thật)**; **F-268-T8-3 tái hiện 2/15 + 4/15 + caveat baseline; P2 W7 không tái hiện; waiter MARKER GO giữ + test 4/4; W2 Δ=1 + P5 +1 parent phán chuỗi.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND302_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round302-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Reboot 21:35:56Z giữa O8 attempt1 boot1:** harness chạy lại trọn trên boot2 thay vì ghép pha hai boot; số boot1 giữ làm bằng chứng phụ (F-268 2/15, W2 Δ=0), verdict trọn lấy boot2 + O8 poll-PASS.
- **W1 mở đúng giây harness boot2 xong:** marker-gate `|| exit 1` chặn O8 launch, relaunch sau W1 vắng — cơ chế gate hoạt động đúng, 0 ứng viên.
- **F-268-T8-3 tái hiện 4/15 boot2** (nặng nhất gần đây: chromium P4 85m4 +2 cả 3 lần) + 2/15 boot1 + caveat baseline — chuỗi đợt sạch GIỮ 0.
- **W2 Δ=1 webkit boot2 + P5 +1 ended-at-duration 86n2 boot2:** cả hai exit=0 KHÔNG FAIL nhưng khác mẫu sạch thường lệ — ghi rõ, parent phán chuỗi 84l10/86n2/stall.
- **Sed kit không bắt `driver-301`:** sửa tay + kiểm grep trước waiter — nếu không waiter sẽ chờ dòng GO của đợt cũ tới deadline.
- Tên đường scratch giữ hậu tố `t8-295-run`/`claim-t8-291-*`/`boot5077fc1e` trong tên file attempt1 như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 302/boot ghi rõ trong log.
