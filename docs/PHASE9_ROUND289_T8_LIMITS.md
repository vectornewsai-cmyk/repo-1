# PHASE9 ROUND 289 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot f2190a67 (launch 03:53:06Z sau DECODE GO 03:47:36Z + W1 GO 03:51:48Z, ALL DONE 04:14:23Z): webkit 84l10/85m4 + chromium 84l10/85m4/86n2 đều 0; webkit E4 PASS (ct cuối 4, restart 3→3) — khác FAIL đợt 288; P2 W7 KHÔNG tái hiện cả hai engine (webkit reset 851 ms, chromium 535 ms, extraEvents=[]); P5 webkit 3 mẫu (~0,6 s), chromium 0 mẫu. O8 FULL PASS — gate poll=1 postboot=1 (poll-PASS T56 boot f2190a67, gst_so=269, inspect=1624, dpkg=1569), WebKit attempt1 21/21 + attempt2 21/21 + Chromium 21/21, O8 DONE 04:19:58Z. F-268-T8-3: 1/15 delta +2 (chromium W1-lần1 0→2) — tái hiện, đề xuất chuỗi đợt sạch 1 → 0. Đề xuất: O8 0 → 1; 84l10-clean 0 → 1; 86n2-clean 32 → 33; stall 85m4 sạch đợt 34 theo thước P5. Reboot giữa DECODE: boot mở 7af61380 (02:34:52Z) chết, boot mới f2190a67 (03:25:31Z); suite fake lấy boot sống f2190a67 16/16. 0 ghi trong cửa DECODE/W1.**
> Đợt mở 02:35:51Z 13/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 289 (parent quyết FINAL)

- **Harness 5/5** (boot f2190a67, launch 03:53:06Z, ALL DONE 04:14:23Z, phase-gate 17 kiểm / 0 hold / 0 mid-window): `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Lock vite chờ tới 04:00:00Z mới acquire pha đầu (lane khác giữ).
  - webkit 84l10 exit=0 (04:00:00–04:02:46Z): W1 delta +1 cả ba, W2 PASS Δ=0 (playhead cuối 30), **E4 PASS** (3→3, ct cuối 4, ended=true, errors=0).
  - webkit 85m4 exit=0 (04:03:02–04:06:06Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 851 ms, extraEvents=[]), P4 delta +1 cả ba (đồng bộ 3,2/4,8/8,5 s), **P5 PASS 3 mẫu (~0,6 s)**.
  - chromium 84l10 exit=0 (04:06:21–04:07:33Z): W1-lần1 **delta +2 (0→2)**, lần2/3 +1; W2 PASS Δ=0; E4 PASS (5→5, ct 3,921).
  - chromium 85m4 exit=0 (04:07:49–04:10:01Z): P1/P2 (reset 535 ms)/P3 PASS, P4 +1 cả ba, P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (04:10:17–04:14:23Z): P3/P4 (+1 cả ba)/P5 (0 mẫu) PASS, P6 không-kẹt (playhead 30, ct 29,947 suốt 90 s + after-landing).
- **O8 FULL PASS:** driver launch 04:15:58Z, O8-GATE poll=1 04:16:01Z postboot=1 (`round289-t56/t5-postboot-poll0-f2190a67.log` poll-PASS (iii), gst_so=269, inspect=1624, dpkg=1569) → GATE-PASS ngay. WebKit attempt1 04:16:01–04:17:29Z exit=0 **21/21**, attempt2 04:17:29–04:18:53Z exit=0 **21/21**, Chromium 04:18:53–04:19:58Z exit=0 **21/21**; phase-gate O8 8/0/0. S1 PASS cả hai attempt WebKit (khác crash 286/287, NOT RUN 288). Đề xuất chuỗi O8 **0 → 1**, parent quyết.
- **F-268-T8-3 — 1/15:** delta +2 duy nhất chromium W1-lần1 (0→2); 14 lần còn lại +1 (W1 webkit 3 + chromium 2; P4 9). Tái hiện sau đợt sạch 288 — đề xuất chuỗi đợt sạch **1 → 0**, chưa đóng.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện** cả hai engine, extraEvents=[].
- **Đề xuất chuỗi:** O8 **0 → 1**; 84l10-clean **0 → 1** (E4 PASS cả hai engine, W2 Δ=0); 86n2-clean **32 → 33**; stall 85m4 **sạch đợt 34 theo P5**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-288 §13 + §14.2 (m),(q)

- Đợt 288 (parent §14.2): harness 4/5, webkit 84l10 E4 FAIL, 84l10-clean 17→0; O8 NOT RUN cả hai lane, chuỗi GIỮ 0; 86n2-clean 31→32; stall 85m4 sạch đợt 33; F-268-T8-3 0/15 chuỗi đợt sạch 0→1; P2 W7 không tái hiện. (q)-288 bàn giao T8-289: harness/O8 (E4 webkit + F-268-T8-3 + P2 W7 theo dõi lại từ đầu; suite fake lấy boot sống).
- Boot khi đợt mở: **7af61380-9d95-448a-a6ae-2663c1148d9c** (btime 1797129292 = 02:34:52Z, 59 s trước khi đợt mở). **Reboot giữa đợt:** boot mới **f2190a67-2e7b-4a26-a46e-33a72198d70c** (btime 1797132331 = 03:25:31Z) trong cửa DECODE; waiter T8 phiên 1 chết theo reboot (chỉ có WAITER start 02:37:30Z + DECODE-MARKER-SEEN 02:42:30Z), T8 relaunch waiter 03:26:35Z trên boot mới với env T8_EXPECT_BOOT/BTIME = boot sống. Số thứ tự reboot parent phán.

## §3. Kit — dựng trước S1, suite chờ GO, fake lấy boot sống

- Kit `round289-t8/` dựng từ round288-t8 ~02:37Z (chỉ script top-level .sh/.py/.mjs; sed round288→round289, 288t8→289t8, boot UUID → 7af61380-…, btime → 1797129292; O8 driver GIỮ glob round288-t56/t5 + BỔ SUNG round289-t56/t5; waiter deadline 04:10Z, wait-gate 04:35; bash -n + py_compile + node --check OK; grep 0 sót boot/round cũ). Gate-check pre-kit PASS 02:37:27Z, trước marker DECODE thấy 02:42:30Z.
- Sau reboot, kit hard-code boot mở hết hiệu lực — T8 **không sửa file trong cửa DECODE** mà truyền env `T8_EXPECT_BOOT=f2190a67-… T8_EXPECT_BTIME=1797132331` cho mọi launch sau GO (script đã hỗ trợ env override); BOOT-CHECK-OK khớp boot sống ở harness + O8.
- **Suite fake lấy boot sống:** bootcheck **16/16 PASS trọn một lượt** (§9) trên boot f2190a67; waiter-glob boot test=f2190a67.
- **F-282-T8-1 áp dụng:** không suite/harness/O8 nào launch trước DECODE GO + W1 GO. Fixture rebuild sau GO exit=0 (03:53:00Z). Vite lock ticket `t8-round289`.

## §4. POSTBOOT — selfcheck hai boot

- **Selfcheck boot mở 7af61380 02:37:27Z (+3 phút):** 6/6 lib CÓ, gst-inspect VẮNG, plugin dir 32, libgst* 34, dpkg 340, cache 180, lists 39 — replay đang chạy.
- **Selfcheck boot mới f2190a67 03:51:59Z (sau W1 GO):** 6/6 lib, **gst-inspect CÓ (1624 plugin)**, plugin dir **269**, libgst* 79, dpkg **1569**, cache 180, lists 37, gst-plugin-scanner VẮNG. O8-GATE xác nhận postboot=1 poll-PASS T56 cùng boot. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5

- Waiter phiên 1: start 02:37:30Z, DECODE-MARKER-SEEN 02:42:30Z (`/tmp/DECODE-MEASURING`), chết theo reboot 03:25:31Z. Waiter phiên 2: start 03:26:35Z, marker thấy ngay (`hidden_files/DECODE-MEASURING`, file 02:45Z còn sau reboot), **DECODE-GO 03:47:36Z** nhưng gate-check post-go FAIL vì W1 vừa mở (3 đường W1-ACTIVE) — T8 chờ W1, **W1-GO 03:51:48Z**, gate post-w1-go PASS 03:51:59Z, selfcheck + fixtures + pre-harness PASS, launch 03:53:06Z, ALL DONE 04:14:23Z, phase-gate 17/0/0, không live_diags.
- Chi tiết pha ở §1. Điểm đáng ghi: webkit E4 PASS trở lại sau FAIL 288 (cùng preview.tsx `412344ed`); chromium W1-lần1 delta +2 là lần +2 duy nhất của đợt (F-268-T8-3).
- Src lúc nộp: preview.tsx `412344ed` không đổi, styles.css `6252a9a3` không đổi, stabilizePreview.ts `baa76b74` (02:37Z) → `a32b4238` lúc nộp (đổi trong đợt; harness serve vite dev src). Bundle dist lúc nộp: `index-Dv4FYc5Y.js` 1.863.604 B (mtime 02:39Z — đổi từ DkcwVePQ của 288, không phải T8 rebuild; harness không serve bundle).

## §6. O8 — FULL PASS 21/21 × 3

- Driver 04:15:58–04:19:58Z, gate poll=1 PASS ngay (POSTBOOT thật PASS trên boot f2190a67 — không cần thay-thế-chuẩn F-245-T8-1, dù harness 5/5 cũng thỏa). WebKit attempt1/2 đều 21/21 (S1 PASS, click lần 2), Chromium 21/21. Không probe S1 (attempt1 PASS bỏ qua probe theo driver). Đề xuất O8 **0 → 1**.

## §7. Stall + chuỗi — tổng hợp

- **Stall 85m4: đề xuất SẠCH đợt 34 theo P5** (wk 3 mẫu ~0,6 s, cr 0 mẫu, extraEvents=[]; W7 không tái hiện).
- **86n2-clean 32 → 33; 84l10-clean 0 → 1** (đề xuất).
- **F-268-T8-3: 1/15** — chuỗi đợt sạch đề xuất **1 → 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` 1.863.604 B mtime 02:39Z; preview.tsx/styles.css không đổi từ 288; stabilizePreview.ts đổi trong đợt (`baa76b74` → `a32b4238`). Verdict gắn với src như đã serve từng pha.

## §9. Suite kiểm kit — chạy SAU GO

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=f2190a67, exit 04:25:14Z) |
| test-o8gate-glob | **9/9** (04:25:25Z) |
| test-fail-loud | **50/0/0** (04:25:40Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (04:26:51Z) — fake lấy boot sống f2190a67 |

- RAM sampler harness: `smoke/ram-289t8-webkit.log` 45 dòng.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS P1, P3, P4, T01, T1, T2, T4, T56, T5, T7, T9 (11 lane). O8-GATE dùng poll-PASS của T56 boot f2190a67. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE marker thấy 02:42:30Z, GO 03:47:36Z; W1 mở ngay sau GO, GO 03:51:48Z. T8 không launch suite/harness/O8 trước cả hai GO; waiter chỉ poll stdout, không ghi file khi marker hiện (cả hai phiên). Kit dựng + selfcheck boot mở trước marker. **0 ghi của T8 trong cửa DECODE/W1.**
- Mọi launch/ghi đều có gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` cùng lệnh + gate-check-289t8.sh 2/2 ngay trước: pre-kit, post-w1-go, pre-fixtures, pre-harness, pre-o8, pre-suite ×4, pre-limits — phase-gate harness 17/0/0, O8 8/0/0.

## §12. Bảng nộp đợt 289

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND289_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND289_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round289-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: **f2190a67** (boot mở 7af61380 chết giữa DECODE); kiểm lại trước `.done`.
- Harness **5/5**; O8 **FULL PASS 21/21 ×3**, đề xuất **0 → 1**; 84l10-clean **0 → 1**; 86n2-clean **32 → 33**; stall 85m4 **sạch đợt 34**; **F-268-T8-3 1/15, chuỗi đợt sạch 1 → 0; P2 W7 không tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND289_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round289-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Reboot giữa DECODE** (7af61380 → f2190a67 03:25:31Z): waiter phiên 1 chết, marker `hidden_files/DECODE-MEASURING` sống qua reboot nên waiter phiên 2 vẫn bắt đúng GO; env override boot cứu kit hard-code mà không cần sửa file trong cửa.
- **W1 mở đúng lúc DECODE GO** (03:47:36Z): gate-check post-go FAIL đúng luật, T8 chờ W1 GO 03:51:48Z mới launch — không vi phạm.
- **O8 FULL PASS lần đầu sau chuỗi 0** (21/21 ×3, POSTBOOT thật PASS) — S1 crash 286/287 không tái hiện trên boot f2190a67.
- **WebKit E4 PASS trở lại** sau FAIL 288; **F-268-T8-3 tái hiện 1/15** (chromium W1-lần1 +2) nên chuỗi đợt sạch về 0.
- **P2 W7 không tái hiện**; reset webkit 851 ms (nhanh hơn hẳn 3786 ms đợt 288).
- **Suite fake lấy boot sống:** bootcheck 16/16 trên f2190a67. F-282-T8-1 không lặp lại.
