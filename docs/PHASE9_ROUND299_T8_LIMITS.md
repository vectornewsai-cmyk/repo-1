# PHASE9 ROUND 299 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness TRỌN 5/5 exit=0 (webkit 84l10 W1 +1×3, W2 PASS playhead 30 Δ=1, E4 PASS ct cuối 4 ended=true; webkit 85m4 P1–P5 PASS, P2 W7 không tái hiện reset 1389 ms, P4 delta +1×3, P5 6 mẫu ~1,2 s; chromium 84l10 W1 +1,+2,+1/W2 PASS/E4 PASS; chromium 85m4 P1–P5 PASS, P2 reset 718 ms, P4 +1,+1,+2, P5 0 mẫu; chromium 86n2 exit=0, P2 reset 584 ms, P4 +1×3, P5 0 mẫu, P6 trọn), O8 FULL TRỌN attempt1 (gate poll-PASS thật poll=1, gst_so=269 inspect=1624 dpkg=1569; WebKit attempt1 exit=0 21/21 — E0 WebSocket của 298 KHÔNG tái hiện, attempt2 xác nhận exit=0 21/21; Chromium 21/21; khớp T56 FULL attempt1), F-268-T8-3 TÁI HIỆN 2/15 (chromium W1-lần2 delta +2 + chromium P4-lần3 85m4 delta +2; 13 delta còn lại +1), P2 W7 không tái hiện cả webkit lẫn chromium. Đề xuất parent: 84l10-clean 3 → 4; 86n2-clean 41 → 42; stall 85m4 sạch đợt 42 → 43 (cả hai engine đo trọn); O8 1 → 2 (FULL trọn attempt1, không caveat E0); F-268 chuỗi đợt sạch 1 → 0.**
> Đợt mở 11:35:51Z 14/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 299 (parent quyết FINAL)

- **Harness 5/5 pha exit=0** (boot đo 2675acc6, launch 12:32:45Z sau DECODE GO + W1 đóng, không reboot trong lúc đo):
  - webkit 84l10 exit=0 (12:32:49–12:35:34Z): W1 delta +1 cả ba (0→1→2→3); **W2 PASS** (playhead cuối 30, tới cuối=true, Δ=1, errors=0); **E4 PASS** (4→4, ct cuối 4, ended=true).
  - webkit 85m4 exit=0 (12:35:50–12:40:23Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 1389 ms, extraEvents=[]), P4 delta +1 cả ba (đồng bộ 15,8/11,2/13,0 s), **P5 PASS 6 mẫu (~1,2 s)** extraEvents=[].
  - chromium 84l10 exit=0 (12:40:39–12:42:14Z): W1 delta **+1,+2,+1** (0→1, 1→3, 3→4), W2 PASS (playhead 29,9, Δ=0), E4 PASS (5→5, ct cuối 3,783, ended=false).
  - chromium 85m4 exit=0 (12:42:29–12:44:54Z): P1/P3 PASS, **P2 PASS reset 718 ms**, P4 delta **+1,+1,+2** (đồng bộ 1,0/0,7/0,7 s), P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (12:45:10–12:49:26Z): P1/P3 PASS, P2 PASS reset 584 ms, P4 delta +1 cả ba (đồng bộ 1,1/0,5/0,7 s), P5 PASS 0 mẫu, P6 trọn. ALL DONE ec webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0; phase-gate kiem=17 hold=0 mid-window=0.
- **O8 FULL TRỌN attempt1:** gate poll=1 **poll-PASS thật** (round299-t56/t5-postboot-poll0-2675acc6.log, (iii); gst_so=269, gst_deb=269, inspect=1624, dpkg=1569). Lock acquire chờ 12:49:35→12:53:55Z. **WebKit attempt1 exit=0 (12:53:56–12:55:45Z) 21/21** — E0 WebSocket refused của 298 không tái hiện, S1 PASS (checked true→false, mouse click lần 2), probe bỏ qua vì attempt1 PASS. **Attempt2 xác nhận exit=0 (12:55:45–12:57:20Z) 21/21.** Chromium control exit=0 **21/21**. O8 DONE 12:58:28Z webkit1=0 webkit2=0 chromium=0 — chuỗi O8 đề xuất **1 → 2** (parent quyết FINAL, không caveat).
- **F-268-T8-3 TÁI HIỆN 2/15:** 15 delta = W1 webkit×3 + W1 chromium×3 + P4 webkit×3 + P4 chromium 85m4×3 + P4 chromium 86n2×3; 2 delta +2 (chromium W1-lần2 84l10, chromium P4-lần3 85m4), 13 delta +1 (298: 0/15) — chuỗi đợt sạch đề xuất **1 → 0**.
- **P2 W7:** không tái hiện ở cả ba lượt đo (webkit 1389 ms, chromium 718 ms, chromium 86n2 584 ms; extraEvents=[] hết).
- **Đề xuất chuỗi:** 84l10-clean **3 → 4**; 86n2-clean **41 → 42**; stall 85m4 **42 → 43**; O8 **1 → 2**; F-268 **1 → 0**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-298 §14.2 (m),(q)

- Đợt 298 (parent §14.2 (m)): O8 FULL-trên-attempt2 cả hai lane (attempt1 E0 WebSocket), chuỗi 0 → 1; harness trọn 5/5, 84l10-clean 2 → 3; 86n2-clean 40 → 41; stall 85m4 sạch đợt 42; F-268-T8-3 không tái hiện 0/15 (caveat baseline chromium W1-lần3), chuỗi đợt sạch 0 → 1; P2 W7 không tái hiện. (q)-298 bàn giao T8-299: harness/O8 (E0 WebSocket attempt1 + F-268-T8-3 0/15 caveat baseline + P2 W7 theo dõi lại từ đầu).
- **Hai reboot đầu đợt:** boot mở đợt 716b1899-9988-4fd2-88d1-9bab6ff0ea8d (btime 11:35:01Z, 50 s trước đợt mở) chết 11:43:35Z giữa lúc waiter1 chờ (marker DECODE chưa thấy) → boot đo **2675acc6-16c3-45bf-9afe-d6b84b92c104** (btime 11:43:35Z). Waiter lấy boot sống sau GO (vá 294–298 giữ nguyên) nên harness/O8/suite/nộp trên cùng boot 2675acc6 (kiểm lại trước `.done`); parent phán số thứ tự reboot.

## §3. Kit

- Kit `round299-t8/` dựng từ round298-t8 11:39:48Z trên boot 716b1899 (25 file script; sed round298→299, 298t8→299t8, ROUND297→ROUND298 cho tên .done T4, boot 716b1899, btime 1797248101, waiter deadline 13:10Z epoch 1797253800, wait-gate 13:35; O8 glob GIỮ round298-t56/t5 + BỔ SUNG round299-t56/t5; bash -n + py_compile + node --check OK, 0 leftover). Pre-kit marker CLEAR 11:39:16Z, trước marker DECODE.
- **Suite log không flush vào W1/DECODE (giữ vá (q)-296):** run-after-go capture stdout suite vào biến, gate-check lại sau suite rồi mới ghi log — không redirect process còn sống. Selfcheck kit cũng capture-then-write.
- Sau reboot 11:43:35Z waiter resume trên boot 2675acc6 (11:44:40Z, marker DECODE đã hiện — chỉ stdout, không ghi); lần thử selfcheck resume 11:44:37Z bị marker-gate chặn đúng luật (`|| exit 1`, DECODE hiện) — **không ghi gì**.

## §4. POSTBOOT — replay tiến xa, poll-PASS thật

- Selfcheck kit đầu 11:40:08Z (boot 716b1899): **6/6 lib CÓ**, plugin dir 269, libgst* 79, dpkg **1325**, gst-inspect/scanner VẮNG. Selfcheck post-GO 12:32:16Z (boot 2675acc6): **6/6 lib**, plugin dir 269, dpkg **1569**, gst-inspect **CÓ (1624)**, scanner vẫn VẮNG. O8 gate 12:53:56Z poll-PASS thật (iii). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- Waiter1 start 11:40:17Z (boot 716b1899, chỉ stdout); reboot 11:43:35Z giết waiter1 trước khi thấy marker. Waiter2 start 11:44:40Z (boot 2675acc6), DECODE-MARKER-SEEN ngay 11:44:40Z; absent-poll 1/3 11:48:10Z rồi marker hiện lại (cửa D); absent 1/3 12:19:11Z, 2/3 12:19:41Z, 3/3 12:20:11Z nhưng **W1 đã mở** (/tmp/W1-ACTIVE) — waiter chờ qua các cửa W1 (GO-BUT-W1 lặp mỗi 90 s) tới GO-BEN 12:32:11Z khi W1 vắng; harness launch 12:32:45Z sau gate-check PASS. Fixtures exit=0 12:32:40Z.
- Điểm đáng ghi: W2 webkit PASS trọn; E4 webkit PASS; **F-268 tái hiện 2/15** — cả hai delta +2 đều phía chromium (W1-lần2 84l10 có ghi chú artifact ghi-đè-ended trong log, P4-lần3 85m4 không ghi chú); không còn caveat baseline như 298 (counter chromium đi 0→1→3→4 khớp delta báo cáo). Load5 1,41–6,92 suốt harness.
- Src lúc nộp: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` md5 `42d07fbf` không flip.

## §6. O8 — FULL TRỌN attempt1; E0 hết

- Launch 12:49:34Z sau gate-check PASS; lock acquired 12:53:55Z; O8-GATE-PASS poll=1 poll-PASS thật. WebKit attempt1 **21/21 exit=0** (E0 của 298 không tái hiện), attempt2 xác nhận **21/21 exit=0**; Chromium 21/21. Tiến triển: 297 STALE seek 17/21 + timeout 124 → 298 FULL-trên-attempt2 (attempt1 E0) → 299 FULL trọn cả attempt1 lẫn attempt2. Đề xuất chuỗi 1 → 2, parent quyết FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit P5 6 mẫu ~1,2 s PASS; chromium P5 0 mẫu PASS — cả hai engine trọn, đề xuất **42 → 43**.
- 84l10-clean đề xuất **3 → 4**; 86n2-clean **41 → 42**; F-268-T8-3 **2/15, chuỗi đề xuất 1 → 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` / `42d07fbf`; preview.tsx `0160a9e2` — không đổi từ 298.

## §9. Suite kiểm kit — boot 2675acc6

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (13:02:39Z) |
| test-o8gate-glob | **9/9** exit=0 (13:02:54Z) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (13:03:14Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (13:04:29Z, fake lấy boot sống 2675acc6) |

- Mọi suite capture-then-write + gate-check `|| exit 1` trước/sau (§3) — log suite không flush vào W1/DECODE. ALL-T8-299-DONE 13:04:29Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS+.done T01, T1, T2, T4, T5, T7, T56, P1, P3 (9 lane) + T9 LIMITS chưa .done. **T56-299 O8 cross-check khớp T8**: FULL cả attempt1 (webkit1=0 webkit2=0 chromium=0, 21/21) — T56 DONE 12:53:51Z trước T8 (lock T8 chờ tới 12:53:55Z khớp). Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE: kit + selfcheck đầu 11:39–11:40Z trước marker; waiter1/waiter2 chỉ stdout session, không redirect file (tự khai process còn sống khi marker lên: waiter poll stdout suốt cửa; waiter1 chết theo reboot 11:43:35Z). Lần ghi thử 11:44:37Z bị marker-gate chặn (`|| exit 1`) — không ghi. **0 ghi của T8 trong cửa DECODE.**
- W1: cửa W1 mở ngay sau DECODE GO (marker /tmp/W1-ACTIVE thấy 12:20:11Z) — waiter chờ GO-BUT-W1 tới 12:32:11Z, harness/O8/suite chỉ launch sau gate-check PASS khi W1 vắng; phase-gate harness kiem=17 hold=0, O8 kiem=8 hold=0. Suite capture-then-write nên không có process redirect flush vào cửa. **0 ghi của T8 trong cửa W1.**
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round299-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 299

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND299_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND299_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round299-t8.txt` | NUL-delimited, 1 entry |

- Boot kit đầu 716b1899 (chết 11:43:35Z); boot chờ DECODE + đo harness/O8 + nộp: **2675acc6**; kiểm lại trước `.done`.
- Harness **5/5 exit=0 (W2 webkit PASS, E4 PASS)**; O8 **FULL TRỌN attempt1 (WebKit 21/21 + 21/21, Chromium 21/21, gate poll-PASS thật)**; 84l10-clean đề xuất **3 → 4**; 86n2-clean **41 → 42**; stall **42 → 43**; **F-268-T8-3 tái hiện 2/15; P2 W7 không tái hiện cả hai engine.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND299_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round299-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **O8 FULL trọn attempt1 lần đầu:** E0 WebSocket của 298 không tái hiện; cả hai attempt WebKit 21/21 + Chromium 21/21, gate poll-PASS thật (inspect=1624, dpkg=1569). Chuỗi đề xuất 1 → 2 không caveat.
- **F-268-T8-3 tái hiện 2/15** sau 0/15 đợt 298 — cả hai delta +2 phía chromium; chuỗi đợt sạch đề xuất 1 → 0. Không caveat baseline đợt này.
- **Reboot giữa lúc chờ DECODE (716b1899 → 2675acc6, 11:43:35Z):** waiter resume lấy boot sống, marker-gate chặn ghi thử trong cửa, đo trọn trên boot mới — vá waiter/boot-sống hoạt động đúng.
- **W1 mở ngay sau DECODE GO** (12:20Z) — waiter GO-BUT-W1 chờ tới 12:32:11Z mới launch; nộp vẫn trước FREEZE.
- Tên đường scratch trong log giữ hậu tố `t8-295-run` và claim Xvfb giữ tên `claim-t8-291-*` như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 299 boot 2675acc6.
