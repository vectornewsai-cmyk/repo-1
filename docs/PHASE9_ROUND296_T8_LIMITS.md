# PHASE9 ROUND 296 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness TRỌN 5/5 exit=0 (webkit 84l10 E4 PASS ct cuối 4 ended=true + W2 PASS; webkit 85m4 P1–P5 PASS, P2 W7 không tái hiện reset 4323 ms, P5 4 mẫu ~0,8 s; chromium 84l10 W1 +1×3/W2/E4 PASS; chromium 85m4 P1–P5 PASS, P2 reset 588 ms, P5 0 mẫu; chromium 86n2 exit=0, P2 reset 604 ms, P4 +1×3, P5 0 mẫu, P6 trọn), O8 CHẠY nhưng KHÔNG FULL (gate thay-thế-chuẩn harness-6/6 F-245-T8-1, gst_so=269 dpkg=121; WebKit attempt1+2 exit=2 S1 Target crashed/PAGE-CRASH, Chromium 21/21), F-268-T8-3 TÁI HIỆN 2/15 (chromium P4 85m4 delta +2,+2; 13 delta còn lại +1), P2 W7 không tái hiện cả webkit lẫn chromium. Đề xuất parent: 84l10-clean 0 → 1; 86n2-clean 38 → 39; stall 85m4 sạch đợt 39 → 40 (cả hai engine đo trọn); O8 GIỮ 0 (không full); F-268 chuỗi đợt sạch 1 → 0.**
> Đợt mở 23:35:51Z 13/12/2026; FREEZE 01:35Z 14/12; hạn cứng 02:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 296 (parent quyết FINAL)

- **Harness 5/5 pha exit=0** (boot 056eaa41, launch 00:15:27Z sau DECODE GO 00:13:17Z + reboot cùng giây, resume 00:14:42Z):
  - webkit 84l10 exit=0 (00:15:32–00:18:06Z): W1 delta +1 cả ba (0→1→2→3); **W2 PASS** (playhead cuối 30, Δ=0, errors=0); **E4 PASS** (3→3, ct cuối 4, ended=true) — E4 webkit hồi phục sau FAIL đợt 295.
  - webkit 85m4 exit=0 (00:18:22–00:22:34Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 4323 ms, extraEvents=[]), P4 delta +1 cả ba (đồng bộ 11,0/9,8/4,3 s — tốt hơn hẳn 295: 31,2/22,4/~67 s), **P5 PASS 4 mẫu (~0,8 s)** extraEvents=[].
  - chromium 84l10 exit=0 (00:22:49–00:24:12Z): W1 +1 cả ba (0→1, 1→2, 3→4 — bộ đếm nhảy 2→3 giữa lần2/lần3 ngoài cửa sổ delta, ghi nhận ở §14), W2 PASS, E4 PASS (5→5, ct cuối 3,909, ended=false).
  - chromium 85m4 exit=0 (00:24:28–00:26:43Z): P1/P3 PASS, **P2 PASS reset 588 ms**, **P4 delta +2,+2,+1** (đồng bộ 0,7 s cả ba), P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (00:26:59–00:31:05Z): P1/P3 PASS, P2 PASS reset 604 ms, P4 delta +1 cả ba (đồng bộ 0,6/1,0/1,1 s), P5 PASS 0 mẫu, P6 trọn. ALL DONE ec webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0; phase-gate kiem=17 hold=0 mid-window=0.
- **O8 CHẠY, KHÔNG FULL:** gate poll=1 PASS thay-thế-chuẩn harness-6/6-on-boot (F-245-T8-1; gst_so=269, gst_deb=269, inspect=0, dpkg=121 — replay đang tiến, chưa POSTBOOT_PASS thật). WebKit attempt1 exit=2 (00:31:37Z) + attempt2 exit=2 (00:32:05Z): S1 FAIL không đo được rect checkbox auto-proxy, `page.setInputFiles: Target crashed`; S1 probe exit=5, PAGE-CRASH, browserVersion 27.2. Chromium control exit=0 **21/21**. O8 DONE 00:33:19Z webkit1=2 webkit2=2 chromium=0 — chuỗi O8 đề xuất **GIỮ 0**.
- **F-268-T8-3 TÁI HIỆN 2/15:** 15 delta = W1 webkit×3 + W1 chromium×3 + P4 webkit×3 + P4 chromium 85m4×3 + P4 chromium 86n2×3; 13 delta +1, 2 delta +2 (chromium P4-lần1/lần2 của 85m4) — chuỗi đợt sạch đề xuất **1 → 0**, chưa đóng.
- **P2 W7:** không tái hiện ở cả ba lượt đo (webkit 4323 ms, chromium 588 ms, chromium 86n2 604 ms; extraEvents=[] hết).
- **Đề xuất chuỗi:** 84l10-clean **0 → 1**; 86n2-clean **38 → 39**; stall 85m4 **39 → 40**; O8 **GIỮ 0**; F-268 **1 → 0**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-295 §14.2 (m),(q)

- Đợt 295 (parent §14.2 (m)): O8 NOT RUN cả hai lane chuỗi 1 → 0; harness không trọn, 84l10-clean 6 → 0; 86n2-clean GIỮ 38; stall 85m4 không tăng (sạch đợt 39); F-268-T8-3 7/15 đo được +1 hết, chuỗi đợt sạch GIỮ 1; P2 W7 webkit không tái hiện. (q)-295 bàn giao T8-296: harness/O8 (E4 webkit + F-268-T8-3 7/15 + P2 W7 theo dõi lại từ đầu; suite log không flush vào W1).
- Boot khi đợt mở: **1e9f2640-91b8-4579-b140-72df87a49d6c** (btime 1797204908 = 23:35:08Z, 43 s trước khi đợt mở). **Reboot 00:13:17Z** sang **056eaa41-7eae-42a8-8e18-42232f0e93e5** (btime 1797207197) — đúng giây DECODE GO (P3 driver normal-d exit=0 + MARKER GO 00:13:17Z), giết waiter T8 sau absent-poll 1/3; harness/O8/suite/nộp trên boot 056eaa41 (kiểm lại trước `.done`).

## §3. Kit

- Kit `round296-t8/` dựng từ round295-t8 23:37:38Z (25 file script; sed round295→296, 295t8→296t8, boot 1e9f2640, btime 1797204908, waiter deadline 01:10Z epoch 1797210600, wait-gate 01:35; O8 glob GIỮ round295-t56/t5 + BỔ SUNG round296-t56/t5; bash -n + py_compile + node --check OK). Pre-kit marker CLEAR 23:37:38Z, trước marker DECODE thấy 23:41:53Z. Lần dựng đầu exit=1 do lỗi logic gate của chính T8 (loop exit status) — 0 ghi xảy ra, dựng lại ngay cùng phút.
- **Suite log không flush vào W1 (giữ vá (q)-295):** run-after-go/resume capture stdout suite vào biến, gate-check lại sau suite rồi mới ghi log — không redirect process còn sống. Selfcheck kit cũng capture-then-write.
- Waiter lấy boot sống sau GO (vá 294/295 giữ nguyên); sau reboot waiter chết nên T8 dựng `run-resume-296t8.sh` từ đuôi run-after-go (gate-check PASS 00:14:34Z trước khi ghi script).

## §4. POSTBOOT — replay đóng băng đầu cả hai boot, tiến ở boot mới

- Selfcheck kit 23:37:48Z (boot 1e9f2640) + post-GO 00:14:42Z (boot 056eaa41): cả hai **0/6 lib**, plugin dir 0, libgst* 0, dpkg **2**, cache 0, gst-inspect/scanner VẮNG. Tới O8 gate 00:31:21Z replay đã tiến: gst_so=269, dpkg=121, inspect vẫn 0 — chưa POSTBOOT_PASS thật, gate qua thay-thế-chuẩn harness. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- Waiter start 23:37:53Z (chỉ stdout, không redirect file); DECODE-MARKER-SEEN 23:41:53Z (`/tmp/DECODE-MEASURING`); absent-poll 1/3 00:13:24Z rồi session chết vì reboot 00:13:17Z; P3 driver log xác nhận GO thật 00:13:17Z (normal-d exit=0) nên resume launch 00:15:27Z là sau GO hợp lệ, không phải marker mất vì /tmp bị xóa. Fixtures exit=0 00:15:22Z.
- Điểm đáng ghi: E4/W2 webkit PASS trọn (khác 295 kẹt seek); P4 webkit đồng bộ cải thiện mạnh; chromium P4 85m4 delta +2×2 là tái hiện F-268 duy nhất của đợt; bộ đếm restartEndedVideo chromium W1 nhảy 2→3 giữa lần2/lần3 (delta từng lần vẫn +1). Load5 2,95–4,89 suốt harness.
- Src lúc nộp: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` md5 `42d07fbf` không flip.

## §6. O8 — CHẠY, KHÔNG FULL

- Launch 00:31:14Z sau gate-check PASS; O8-GATE-PASS poll=1 thay-thế-chuẩn harness-6/6 (không poll-PASS thật). WebKit S1 crash cả hai attempt (Target crashed/PAGE-CRASH, probe exit=5), Chromium 21/21 — cùng cơ chế WebKit S1 như các đợt 291–293. Ghi KHÔNG FULL trung thực, không mạo nhận PASS.

## §7. Stall + chuỗi

- Stall 85m4: webkit P5 4 mẫu ~0,8 s PASS; chromium P5 0 mẫu PASS — cả hai engine trọn, đề xuất **39 → 40**.
- 84l10-clean đề xuất **0 → 1**; 86n2-clean **38 → 39**; F-268-T8-3 **2/15 tái hiện, chuỗi 1 → 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` / `42d07fbf`; preview.tsx `0160a9e2` — không đổi từ 295.

## §9. Suite kiểm kit — boot 056eaa41

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (00:37:30Z) |
| test-o8gate-glob | **9/9** exit=0 (00:37:46Z) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (00:38:07Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (00:39:23Z, fake lấy boot sống 056eaa41) |

- Mọi suite capture-then-write + gate-check `|| exit 1` trước/sau (§3). ALL-T8-296-DONE 00:39:23Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS+.done P1, P3, T01, T1, T2, T5, T7 (7 lane). T56 chưa nộp lúc T8 chốt nên O8 cross-check chưa đối chiếu được — parent/T10 đối chiếu khi T56 nộp. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE: marker 23:41:53Z → GO 00:13:17Z; waiter chỉ stdout session, không redirect file (tự khai process còn sống khi marker lên: waiter poll stdout tới absent-poll 1/3 rồi chết vì reboot). Kit + selfcheck đầu trước marker. **0 ghi của T8 trong cửa DECODE.**
- W1: không thấy marker W1 tới lúc nộp (gate-check PASS mọi lần kiểm, phase-gate harness kiem=17 hold=0, O8 kiem=10 hold=0); suite capture-then-write nên không có process redirect flush vào cửa. **0 ghi của T8 trong cửa W1** tới lúc nộp.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round296-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 296

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND296_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND296_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round296-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc chờ DECODE: **1e9f2640**; boot lúc đo harness/O8 + nộp: **056eaa41** (reboot 00:13:17Z); kiểm lại trước `.done`.
- Harness **5/5 exit=0 (E4 webkit PASS)**; O8 **CHẠY KHÔNG FULL (WebKit exit=2×2 S1 crash, Chromium 21/21)**; 84l10-clean đề xuất **0 → 1**; 86n2-clean **38 → 39**; stall **39 → 40**; **F-268-T8-3 tái hiện 2/15; P2 W7 không tái hiện cả hai engine.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND296_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round296-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Reboot đúng giây DECODE GO:** boot 1e9f2640 chết 00:13:17Z cùng lúc P3 GO; waiter T8 bị giết sau absent-poll 1/3. Resume chỉ launch sau khi kiểm P3 driver log (normal-d exit=0 + MARKER GO) — phân biệt GO thật với marker mất vì /tmp bị xóa sau reboot.
- **F-268-T8-3 tái hiện 2/15** ở chromium P4 85m4 (delta +2,+2) dù harness 5/5 PASS — delta +2 không làm pha FAIL nhưng tính tái hiện; chuỗi đợt sạch đề xuất 1 → 0. Kèm bộ đếm W1 chromium nhảy 2→3 giữa lần2/lần3 ngoài cửa sổ delta.
- **O8 WebKit S1 crash quay lại** khi gate mở được nhờ thay-thế-chuẩn (295 NOT RUN nên không biết S1 còn/hết; nay xác nhận còn trên boot 056eaa41, gst_so=269/dpkg=121 replay chưa trọn).
- Tên file JSON attempt1 giữ hậu tố `boot1e9f2640` (template sed từ kit đầu đợt) dù đo trên boot 056eaa41 — chỉ là tên file, nội dung/thời gian thuộc boot mới; claim Xvfb cũng giữ tên `claim-t8-291-*` như các đợt trước.
