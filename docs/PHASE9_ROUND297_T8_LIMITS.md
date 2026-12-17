# PHASE9 ROUND 297 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness TRỌN 5/5 exit=0 (webkit 84l10 W1 +1×3, W2 INCONCLUSIVE playhead 27,2 Δ=0 errors=0, E4 PASS ct cuối 4 ended=true; webkit 85m4 P1–P5 PASS, P2 W7 không tái hiện reset 1589 ms, P4 delta +1,+2,+1, P5 5 mẫu ~1,0 s; chromium 84l10 W1 +2,+1,+1/W2 PASS/E4 PASS; chromium 85m4 P1–P5 PASS, P2 reset 514 ms, P4 +1×3, P5 0 mẫu; chromium 86n2 exit=0, P2 reset 510 ms, P4 +1×3, P5 0 mẫu, P6 trọn), O8 CHẠY nhưng KHÔNG FULL (gate thay-thế-chuẩn harness-6/6 F-245-T8-1, gst_so=269 dpkg=886; WebKit S1 KHÔNG crash nữa cả hai attempt — attempt1 exit=1 17/21, 4 fail đều STALE seek-chưa-xác-nhận S4(c)/S5(a)/S5(a2)/S7, probe exit=0; attempt2 exit=124 timeout sau S1 PASS; Chromium 21/21), F-268-T8-3 TÁI HIỆN 2/15 (webkit P4-lần2 85m4 delta +2 + chromium W1-lần1 84l10 delta +2; 13 delta còn lại +1), P2 W7 không tái hiện cả webkit lẫn chromium. Đề xuất parent: 84l10-clean 1 → 2 (caveat W2 webkit INCONCLUSIVE, parent quyết FINAL); 86n2-clean 39 → 40; stall 85m4 sạch đợt 40 → 41 (cả hai engine đo trọn); O8 GIỮ 0 (không full); F-268 chuỗi đợt sạch GIỮ 0.**
> Đợt mở 02:35:51Z 14/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 297 (parent quyết FINAL)

- **Harness 5/5 pha exit=0** (boot 428fff07 suốt đợt, launch 03:15:18Z sau DECODE GO 03:14:38Z, không reboot trong đợt):
  - webkit 84l10 exit=0 (03:15:23–03:19:17Z): W1 delta +1 cả ba (0→1→2→3); **W2 INCONCLUSIVE** (playhead cuối 27,2, tới cuối=false, Δ=0, errors=0 — không FAIL nhưng không PASS như 296); **E4 PASS** (4→4, ct cuối 4, ended=true).
  - webkit 85m4 exit=0 (03:19:33–03:23:54Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 1589 ms, extraEvents=[]), P4 delta +1,+2,+1 (đồng bộ 9,9/10,7/9,1 s), **P5 PASS 5 mẫu (~1,0 s)** extraEvents=[].
  - chromium 84l10 exit=0 (acquire chờ lock/load 03:23:54→03:29:27Z, start 03:29:27–03:30:40Z): W1 delta **+2,+1,+1** (0→2→3→4; lần1 log ghi gồm bắn lặp do ghi đè ended còn bật — artifact test), W2 PASS (playhead 29,967), E4 PASS (4→4, ct cuối 3,969, ended=false).
  - chromium 85m4 exit=0 (03:30:55–03:33:08Z): P1/P3 PASS, **P2 PASS reset 514 ms**, P4 delta +1 cả ba (đồng bộ 0,5/0,5/1,6 s), P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (03:33:23–03:37:16Z): P1/P3 PASS, P2 PASS reset 510 ms, P4 delta +1 cả ba (đồng bộ 0,5/1,0/0,5 s), P5 PASS 0 mẫu, P6 trọn. ALL DONE ec webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0; phase-gate kiem=17 hold=0 mid-window=0.
- **O8 CHẠY, KHÔNG FULL:** gate poll=1 PASS thay-thế-chuẩn harness-6/6-on-boot (F-245-T8-1; gst_so=269, gst_deb=269, inspect=0, dpkg=886 — replay tiến xa hơn hẳn 296 dpkg=121, vẫn chưa POSTBOOT_PASS thật). **WebKit S1 crash KHÔNG tái hiện:** attempt1 exit=1 (03:37:32–03:41:57Z) **17/21 pass, 4 fail** — S1 PASS (checked true→false, mouse click lần 2), 4 fail đều STALE seek-chưa-xác-nhận sau 30 s/15 s: S4(c) mask tĩnh, S5(a) mask bám track, S5(a2) mask bám lúc phát, S7 bóng giữa mask; S1 probe exit=0 (ok=true, pageClosed=false, browserVersion 27.2). Attempt2 exit=124 timeout (03:42:11–03:50:14Z): S1 PASS lại, rồi `page.screenshot: Target page, context or browser has been closed` + FAIL S2/S3 ở cuối cửa timeout. Chromium control exit=0 **21/21**. O8 DONE 03:51:26Z webkit1=1 webkit2=124 chromium=0 — chuỗi O8 đề xuất **GIỮ 0**.
- **F-268-T8-3 TÁI HIỆN 2/15:** 15 delta = W1 webkit×3 + W1 chromium×3 + P4 webkit×3 + P4 chromium 85m4×3 + P4 chromium 86n2×3; 13 delta +1, 2 delta +2 (webkit P4-lần2 của 85m4 + chromium W1-lần1 của 84l10) — chuỗi đợt sạch đề xuất **GIỮ 0**, chưa đóng.
- **P2 W7:** không tái hiện ở cả ba lượt đo (webkit 1589 ms, chromium 514 ms, chromium 86n2 510 ms; extraEvents=[] hết).
- **Đề xuất chuỗi:** 84l10-clean **1 → 2** (caveat W2 webkit INCONCLUSIVE — parent quyết FINAL); 86n2-clean **39 → 40**; stall 85m4 **40 → 41**; O8 **GIỮ 0**; F-268 **GIỮ 0**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-296 §14.2 (m),(q)

- Đợt 296 (parent §14.2 (m)): O8 chạy cả hai lane không FULL (WebKit S1 crash), chuỗi GIỮ 0; harness trọn 5/5, 84l10-clean 0 → 1; 86n2-clean 38 → 39; stall 85m4 sạch đợt 40; F-268-T8-3 tái hiện 2/15, chuỗi đợt sạch 1 → 0; P2 W7 không tái hiện. (q)-296 bàn giao T8-297: harness/O8 (WebKit S1 crash + F-268-T8-3 2/15 + P2 W7 theo dõi lại từ đầu; suite log không flush vào W1).
- Boot khi đợt mở: **428fff07-6846-4a84-8cb0-b5ad27c3e683** (btime 1797215696 = 02:34:56Z, 55 s trước khi đợt mở). Không reboot trong đợt tới lúc nộp; harness/O8/suite/nộp trên cùng boot 428fff07 (kiểm lại trước `.done`).

## §3. Kit

- Kit `round297-t8/` dựng từ round296-t8 02:37:21Z (25 file script; sed round296→297, 296t8→297t8, ROUND295→ROUND296 cho tên .done T4, boot 428fff07, btime 1797215696, waiter deadline 04:10Z epoch 1797221400, wait-gate 04:35; O8 glob GIỮ round296-t56/t5 + BỔ SUNG round297-t56/t5; bash -n + py_compile + node --check OK, 0 leftover). Pre-kit marker CLEAR 02:37:21Z, trước marker DECODE thấy 02:40:37Z.
- **Suite log không flush vào W1 (giữ vá (q)-296):** run-after-go capture stdout suite vào biến, gate-check lại sau suite rồi mới ghi log — không redirect process còn sống. Selfcheck kit cũng capture-then-write.
- Waiter lấy boot sống sau GO (vá 294/295/296 giữ nguyên); đợt này không reboot nên không cần resume.

## §4. POSTBOOT — replay đóng băng đầu đợt, tiến mạnh trong cửa DECODE

- Selfcheck kit 02:37:30Z: **0/6 lib**, plugin dir 0, libgst* 0, dpkg **2**, cache 0, gst-inspect/scanner VẮNG. Selfcheck post-GO 03:14:43Z (cùng boot): **6/6 lib CÓ**, plugin dir 32, libgst* 34, dpkg **638**, gst-inspect/scanner vẫn VẮNG. Tới O8 gate 03:37:32Z: gst_so=269, dpkg=886, inspect vẫn 0 — chưa POSTBOOT_PASS thật, gate qua thay-thế-chuẩn harness. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- Waiter start 02:37:36Z (chỉ stdout, không redirect file); DECODE-MARKER-SEEN 02:40:37Z (`/tmp/DECODE-MEASURING`); absent-poll 1/3 03:13:38Z, 2/3 03:14:08Z, 3/3 + GO 03:14:38Z; harness launch 03:15:18Z sau gate-check PASS. Fixtures exit=0 03:15:13Z.
- Điểm đáng ghi: W2 webkit INCONCLUSIVE (playhead 27,2/30 sau 65 s — webkit phát chậm dưới load, Δ=0, errors=0; khác 296 W2 PASS playhead 30); E4 webkit PASS trọn; F-268 tái hiện ở webkit P4-lần2 (+2) và chromium W1-lần1 (+2, log tự ghi artifact ghi đè ended); chromium 84l10 acquire chờ ~5,5 phút vì lock/load (load5 4,89–6,01 đầu harness). Load5 2,22–6,01 suốt harness.
- Src lúc nộp: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` md5 `42d07fbf` không flip.

## §6. O8 — CHẠY, KHÔNG FULL; S1 crash hết, còn STALE seek

- Launch 03:37:25Z sau gate-check PASS; O8-GATE-PASS poll=1 thay-thế-chuẩn harness-6/6 (không poll-PASS thật). WebKit attempt1 17/21 (4 fail STALE seek S4(c)/S5(a)/S5(a2)/S7), attempt2 exit=124 timeout sau S1 PASS; Chromium 21/21. Khác hẳn 291–296 S1 crash ngay đầu: nay S1 PASS cả hai attempt + probe, WebKit đi trọn gần hết suite — tương quan với replay tiến xa (dpkg 886/gst_so 269 so với 121/269 ở 296), nhưng 4 STALE + timeout attempt2 nên vẫn KHÔNG FULL trung thực, không mạo nhận PASS.

## §7. Stall + chuỗi

- Stall 85m4: webkit P5 5 mẫu ~1,0 s PASS; chromium P5 0 mẫu PASS — cả hai engine trọn, đề xuất **40 → 41**.
- 84l10-clean đề xuất **1 → 2** (caveat W2 INCONCLUSIVE); 86n2-clean **39 → 40**; F-268-T8-3 **2/15 tái hiện, chuỗi GIỮ 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` / `42d07fbf`; preview.tsx `0160a9e2` — không đổi từ 296.

## §9. Suite kiểm kit — boot 428fff07

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (03:55:37Z) |
| test-o8gate-glob | **9/9** exit=0 (03:55:53Z) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (03:56:13Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (03:57:29Z, fake lấy boot sống 428fff07) |

- Mọi suite capture-then-write + gate-check `|| exit 1` trước/sau (§3). ALL-T8-297-DONE 03:57:29Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS+.done P1, P2, P3, T01, T2, T5, T7, T9 (8 lane). T56 chưa nộp lúc T8 chốt nên O8 cross-check chưa đối chiếu được — parent/T10 đối chiếu khi T56 nộp. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE: marker thấy 02:40:37Z → GO 03:14:38Z; waiter chỉ stdout session, không redirect file (tự khai process còn sống khi marker lên: waiter poll stdout suốt cửa). Kit + selfcheck đầu trước marker. **0 ghi của T8 trong cửa DECODE.**
- W1: không thấy marker W1 tới lúc nộp (gate-check PASS mọi lần kiểm, phase-gate harness kiem=17 hold=0, O8 kiem=10 hold=0); suite capture-then-write nên không có process redirect flush vào cửa. **0 ghi của T8 trong cửa W1** tới lúc nộp.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round297-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 297

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND297_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND297_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round297-t8.txt` | NUL-delimited, 1 entry |

- Boot chờ DECODE + đo harness/O8 + nộp: **428fff07** (không reboot trong đợt); kiểm lại trước `.done`.
- Harness **5/5 exit=0 (W2 webkit INCONCLUSIVE, E4 PASS)**; O8 **CHẠY KHÔNG FULL (WebKit 17/21 + timeout 124, S1 không crash, Chromium 21/21)**; 84l10-clean đề xuất **1 → 2**; 86n2-clean **39 → 40**; stall **40 → 41**; **F-268-T8-3 tái hiện 2/15; P2 W7 không tái hiện cả hai engine.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND297_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round297-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **O8 WebKit S1 crash hết lần đầu sau nhiều đợt:** attempt1 đi trọn 17/21, attempt2 S1 PASS rồi timeout 124 ở screenshot/target-closed cuối cửa. 4 fail attempt1 đều STALE seek-chưa-xác-nhận (S4(c)/S5(a)/S5(a2)/S7) — cơ chế mới thay S1 crash, cần T56 cross-check + theo dõi đợt sau; chưa đủ FULL.
- **W2 webkit INCONCLUSIVE** (playhead 27,2/30, Δ=0, errors=0) dưới load5 tới 6,01 — pha exit=0 không FAIL nhưng không PASS; đề xuất chuỗi 84l10-clean kèm caveat cho parent quyết, không tự mạo nhận PASS.
- **F-268-T8-3 tái hiện 2/15** ở webkit P4-lần2 (+2) và chromium W1-lần1 (+2, log tự ghi artifact ghi đè ended còn bật) dù harness 5/5 exit=0 — delta +2 không làm pha FAIL nhưng tính tái hiện; chuỗi đợt sạch đề xuất GIỮ 0.
- Tên đường scratch trong log giữ hậu tố `t8-295-run` và claim Xvfb giữ tên `claim-t8-291-*` như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 297 boot 428fff07.
