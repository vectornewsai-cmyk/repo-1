# PHASE9 ROUND 295 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness KHÔNG trọn: webkit 84l10 exit=1 (W2 INCONCLUSIVE playhead cuối 25,667 Δ=0; E4 FAIL ct cuối 3,4 ended=false — E4 webkit đứt sau 6 đợt PASS), webkit 85m4 exit=0 (P1/P2/P3/P4/P5 PASS, P2 W7 không tái hiện reset 2520 ms, P5 8 mẫu ~1,6 s), chromium 84l10 exit=1 (W1-lần2 video chưa phát thật, paused ct=1,374), chromium 85m4 bị REBOOT giết giữa pha 22:09:39Z (boot affda28f → 865e7e35), chromium 86n2 + O8 KHÔNG chạy. O8 NOT RUN — GATE-FAIL như T56 (POSTBOOT/replay boot affda28f đóng băng dpkg=2, 0/6 lib, gst 0 suốt đợt; harness không 5/5 nên thay-thế-chuẩn không thỏa) — không phải FAIL sản phẩm O8. F-268-T8-3: 7/15 delta đo được đều +1 (webkit W1×3 + P4×3, chromium W1-lần1), 8 delta còn lại không đo được (fail/reboot) — không kết luận 0/15 trọn. Đề xuất parent: 84l10-clean 6 → 0; 86n2-clean GIỮ 38 (không chạy); stall 85m4 không tăng (webkit P5 PASS, chromium không đo); O8 chuỗi 1 → 0 (NOT RUN, parent quyết); F-268 chuỗi đợt sạch GIỮ 1 không tăng.**
> Đợt mở 20:35:51Z 13/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 295 (parent quyết FINAL)

- **Harness 2/5 pha trọn exit=0, 2 pha exit=1, 1 pha bị reboot giết, 86n2 không tới lượt** (boot affda28f, launch 21:52:47Z sau DECODE GO bền 21:50:52Z):
  - webkit 84l10 exit=1 (21:52:55–21:58:21Z): W1 delta +1 cả ba (0→1→2→3); **W2 INCONCLUSIVE** (playhead cuối 25,667, Δ=0, errors=0); **E4 FAIL** (3→3, ct cuối 3,4, ended=false, playing cuối=false) — kẹt seek dài, load5 ~4,6.
  - webkit 85m4 exit=0 (21:58:38–22:05:55Z): P1 PASS (đồng bộ 36,3 s), **P2 PASS — W7 không tái hiện** (reset 2520 ms, extraEvents=[]), P3 PASS, P4 delta +1 cả ba (đồng bộ 31,2/22,4/~67 s), **P5 PASS 8 mẫu (~1,6 s)** extraEvents=[].
  - chromium 84l10 exit=1 (22:06:12–22:07:18Z): W1-lần1 +1 (0→1); W1-lần2 HARNESS/FAIL video chưa phát thật (paused, ct=1,374, playhead=0,967).
  - chromium 85m4 start 22:07:35Z, **reboot 22:09:39Z giết giữa pha** (boot mới 865e7e35-9019-4b5b-bb02-093885132c26); chromium 86n2 không chạy.
- **O8 NOT RUN (GATE-FAIL, không chạy trên boot lạnh):** replay/POSTBOOT boot affda28f đóng băng toàn đợt (selfcheck kit 20:38Z + post-GO 21:50Z đều 0/6 lib, plugin dir 0, dpkg=2, cache=0; watcher gen60 T56 STALL-OBSERVED frozen=4472 s lúc 21:50:20Z); harness không 5/5 nên thay-thế-chuẩn F-245-T8-1 không thỏa; T56 cross-check cũng NOT RUN GATE-FAIL. Không poll 45 phút vì reboot + FREEZE 22:35Z — ghi rõ NOT RUN, parent phán chuỗi O8 (đề xuất 1 → 0).
- **F-268-T8-3:** 7/15 delta đo được đều +1, 0 tái hiện trong phần đo được; 8 delta không đo (chromium W1-lần2/3 fail, P4 chromium ×6 reboot/không chạy) — đề xuất chuỗi đợt sạch GIỮ 1, không tăng, chưa đóng.
- **P2 W7:** webkit không tái hiện; chromium P2 không đo được (reboot trong 85m4).
- **Đề xuất chuỗi:** 84l10-clean **6 → 0**; 86n2-clean **GIỮ 38**; stall 85m4 **không tăng** (sạch đợt 39 giữ nguyên số, chromium thiếu); O8 **1 → 0** đề xuất.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-294 §14.2 (m),(q)

- Đợt 294 (parent §14.2 (m)): harness 5/5 (webkit E4 PASS đợt sáu, 84l10-clean 5→6); O8 FULL PASS cả hai lane chuỗi 0→1; 86n2-clean 37→38; stall sạch đợt 39; F-268-T8-3 0/15 chuỗi đợt sạch 0→1; P2 W7 không tái hiện. (q)-294 bàn giao T8-295: harness/O8 (E4 webkit + F-268-T8-3 0/15 + P2 W7 theo dõi lại từ đầu; suite log không flush vào W1).
- Boot khi đợt mở: **affda28f-930b-458b-aa1e-c78c310f5299** (btime 1797194101 = 20:35:01Z, 50 s trước khi đợt mở). **Reboot giữa đợt 22:09:39Z** sang **865e7e35-9019-4b5b-bb02-093885132c26** (btime 1797199779) — giết chromium 85m4 + waiter; /tmp bị xóa. Suite + nộp trên boot 865e7e35 (kiểm lại trước `.done`).

## §3. Kit

- Kit `round295-t8/` dựng từ round294-t8 20:37:38Z (25 file script; sed round294→295, 294t8→295t8, boot affda28f, btime 1797194101, waiter deadline 22:10Z epoch 1797199800, wait-gate 22:35; O8 glob GIỮ round294-t56/t5 + BỔ SUNG round295-t56/t5; bash -n + py_compile + node --check OK). Pre-kit marker CLEAR 20:37:38Z, trước marker DECODE thấy 20:43:49Z.
- **Suite log không flush vào W1 (vá theo (q)-294):** run-after-go capture stdout suite vào biến, gate-check lại sau suite rồi mới ghi log — không redirect process còn sống. Selfcheck kit cũng capture-then-write.
- Waiter lấy boot sống sau GO (vá 294 giữ nguyên).

## §4. POSTBOOT — replay đóng băng toàn đợt

- Selfcheck kit 20:38:02Z + post-GO 21:50:58Z (boot affda28f): **0/6 lib**, plugin dir 0, libgst* 0, dpkg **2**, cache 0, lists 3, gst-inspect/scanner VẮNG cả hai lần. Khác 294 (6/6, dpkg 1569). Verdict POSTBOOT thuộc T56/T5/parent; T56 watcher gen60 STALL-OBSERVED frozen=4472 s.

## §5. Harness — chi tiết §1

- Waiter start 20:38:19Z (chỉ stdout, không redirect file); DECODE-MARKER-SEEN 20:43:49Z (`/tmp/DECODE-MEASURING`); absent poll 21:49:52/21:50:22/21:50:52Z, **GO bền 21:50:52Z**; fixtures exit=0 21:52:42Z; launch 21:52:47Z. DECODE cửa ~67 phút (dài hơn 294).
- Điểm đáng ghi: webkit E4 FAIL + W2 INCONCLUSIVE cùng cơ chế kẹt seek (ct đứng 3,333 nhiều mẫu); P4 webkit đồng bộ xấu đi mạnh (31,2/22,4/~67 s so 294: 7,0/4,8/19,2 s); chromium 84l10 fail sớm paused. Load5 4,6–9,8 suốt harness.
- Src lúc nộp: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` md5 `42d07fbf` không flip.

## §6. O8 — NOT RUN

- Không launch O8 driver: gate POSTBOOT/poll-PASS cho affda28f không có (T56 GATE-FAIL), thay-thế-chuẩn harness không thỏa (2 pha exit=1), reboot 22:09:39Z + FREEZE 22:35Z không cho poll 45 phút. Ghi NOT RUN trung thực, không mạo nhận FAIL/PASS sản phẩm.

## §7. Stall + chuỗi

- Stall 85m4: webkit P5 8 mẫu ~1,6 s PASS; chromium không đo — đề xuất không tăng chuỗi.
- 84l10-clean đề xuất **6 → 0**; 86n2-clean **GIỮ 38**; F-268-T8-3 **7/15 đo được +1 hết, chuỗi GIỮ 1**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` / `42d07fbf`; preview.tsx `0160a9e2` — không đổi từ 294.

## §9. Suite kiểm kit — sau reboot, boot 865e7e35

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **không trọn** — chạy >4 phút không ra kết quả sau reboot, T8 kill 22:15Z để kịp FREEZE (capture stdout mất khi kill) |
| test-o8gate-glob | **9/9** exit=0 (22:15:33Z) |
| test-fail-loud | **48 PASS / 1 FAIL / 0 SKIP** exit=1 — FAIL duy nhất T2 pidfile Xvfb đổi sau reboot (trước='50341' sau=''), hệ quả reboot giết Xvfb, không phải lỗi kit |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (22:17:16Z, fake lấy boot sống 865e7e35) |

- Mọi suite capture-then-write + gate-check `|| exit 1` trước/sau (§3).

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS+.done T01, T1, T2, T5, T7, T56 (6 lane). T56: O8 NOT RUN GATE-FAIL khớp T8; POSTBOOT #296 PASS FINAL đề xuất. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE: marker 20:43:49Z → GO bền 21:50:52Z; waiter chỉ stdout session, không redirect file (tự khai process còn sống khi marker lên: waiter poll stdout tới GO). Kit + selfcheck đầu trước marker. **0 ghi của T8 trong cửa DECODE.**
- W1: không thấy marker W1 tới lúc nộp (gate-check PASS mọi lần kiểm); suite capture-then-write nên không có process redirect flush vào cửa. **0 ghi của T8 trong cửa W1** tới lúc nộp.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round295-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 295

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND295_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND295_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round295-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo harness: **affda28f**; boot lúc nộp: **865e7e35** (reboot 22:09:39Z); kiểm lại trước `.done`.
- Harness **không trọn (webkit 84l10 FAIL E4, chromium 84l10 FAIL, chromium 85m4 reboot giết, 86n2 không chạy)**; O8 **NOT RUN GATE-FAIL**; 84l10-clean đề xuất **6 → 0**; 86n2-clean **GIỮ 38**; **F-268-T8-3 7/15 đo được +1 hết; P2 W7 webkit không tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND295_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round295-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Replay đóng băng + reboot cuối đợt:** boot affda28f không replay suốt ~95 phút (dpkg=2) làm O8 gate không thể qua; reboot 22:09:39Z giết chromium 85m4. Harness vẫn đo được webkit trọn 2 pha nhờ debroot.
- **E4 webkit FAIL lần đầu sau 6 đợt PASS** (ct kẹt 3,333→3,4) + W2 INCONCLUSIVE + P4 đồng bộ xấu đi mạnh — cùng dấu kẹt seek dưới load cao; 84l10-clean đề xuất về 0, parent phán có tính hồi quy sản phẩm hay nhiễu tải.
- **F-268-T8-3 không kết luận trọn được** (7/15) — không mạo nhận 0/15.
- Suite waiter-glob treo >4 phút sau reboot (kill để kịp FREEZE); fail-loud 1 FAIL là hệ quả reboot pidfile.
