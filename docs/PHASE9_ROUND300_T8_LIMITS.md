# PHASE9 ROUND 300 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness TRỌN 5/5 exit=0 (webkit 84l10 W1 +1×3, W2 PASS playhead 30 Δ=0, E4 PASS ct cuối 4 ended=true; webkit 85m4 P1–P5 PASS, P2 W7 không tái hiện reset 1573 ms, P4 delta +1×3, P5 6 mẫu ~1,2 s; chromium 84l10 W1 delta báo +1×3 nhưng baseline nhảy 0→1, 2→3, 4→5 (caveat), W2 PASS Δ=0, E4 PASS; chromium 85m4 P1–P5 PASS, P2 reset 600 ms, P4 +1×3, P5 0 mẫu; chromium 86n2 exit=0, P2 reset 521 ms, P4 +2,+1,+1, P5 0 mẫu, P6 trọn), O8 FULL TRỌN attempt1 (gate poll-PASS thật poll=1, gst_so=269 inspect=1624 dpkg=1569; WebKit attempt1 exit=0 21/21, attempt2 xác nhận exit=0 21/21; Chromium 21/21; khớp T56 FULL attempt1), F-268-T8-3 TÁI HIỆN 1/15 theo delta báo cáo (chromium P4-lần1 86n2 delta +2; 14 delta còn lại +1) + caveat baseline chromium W1, P2 W7 không tái hiện cả ba lượt. Đề xuất parent: 84l10-clean 4 → 5; 86n2-clean 42 → 43; stall 85m4 sạch đợt 43 → 44 (cả hai engine đo trọn); O8 2 → 3 (FULL trọn attempt1); F-268 chuỗi đợt sạch GIỮ 0.**
> Đợt mở 14:35:51Z 14/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. T8 nộp TRƯỚC FREEZE. Harness/O8 đo trên boot 172c9691; reboot 16:15:26Z sang boot e3604290 giữa suite đầu — suite chạy lại trên boot mới (§9).

## §1. Verdict — ĐO MỚI 300 (parent quyết FINAL)

- **Harness 5/5 pha exit=0** (boot đo 172c9691, launch 15:44:58Z sau DECODE GO thật 15:44:38Z, không reboot trong lúc đo):
  - webkit 84l10 exit=0 (15:45:02–15:47:47Z): W1 delta +1 cả ba (0→1→2→3); **W2 PASS** (playhead cuối 30, tới cuối=true, Δ=0, errors=0); **E4 PASS** (3→3, ct cuối 4, ended=true).
  - webkit 85m4 exit=0 (15:48:02–15:51:53Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 1573 ms, extraEvents=[]), P4 delta +1 cả ba (đồng bộ 6,2/8,9/11,5 s), **P5 PASS 6 mẫu (~1,2 s)** extraEvents=[].
  - chromium 84l10 exit=0 (15:52:08–15:53:32Z): W1 delta báo **+1,+1,+1** nhưng counter đi **0→1, 2→3, 4→5** (baseline nhảy +1 giữa các lần — caveat §5), W2 PASS (playhead 30, Δ=0), E4 PASS (5→5, ct cuối 3,95, ended=false).
  - chromium 85m4 exit=0 (16:00:19–16:02:43Z, chờ lock T56 O8 từ 15:53:33Z): P1/P3 PASS, **P2 PASS reset 600 ms**, P4 delta **+1,+1,+1**, P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (16:02:58–16:07:04Z): P1/P3 PASS, P2 PASS reset 521 ms, P4 delta **+2,+1,+1**, P5 PASS 0 mẫu, P6 trọn (KHÔNG-KẸT). ALL DONE ec webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0; phase-gate kiem=17 hold=0 mid-window=0.
- **O8 FULL TRỌN attempt1:** gate poll=1 **poll-PASS thật** (round300-t56/t5-postboot-poll0-172c9691.log, (iii); gst_so=269, gst_deb=269, inspect=1624, dpkg=1569). **WebKit attempt1 exit=0 (16:07:20–16:09:11Z) 21/21**, S1 PASS (checked true→false, mouse click lần 2), probe bỏ qua vì attempt1 PASS. **Attempt2 xác nhận exit=0 (16:09:11–16:10:55Z) 21/21.** Chromium control exit=0 (16:10:55–16:12:04Z) **21/21**. O8 DONE 16:12:04Z webkit1=0 webkit2=0 chromium=0, phase-gate kiem=8 hold=0 — chuỗi O8 đề xuất **2 → 3** (parent quyết FINAL).
- **F-268-T8-3 TÁI HIỆN 1/15 theo delta báo cáo:** 15 delta = W1 webkit×3 + W1 chromium×3 + P4 webkit×3 + P4 chromium 85m4×3 + P4 chromium 86n2×3; 1 delta +2 (chromium P4-lần1 86n2), 14 delta +1 (299: 2/15) — chuỗi đợt sạch đề xuất **GIỮ 0**. Caveat thêm: baseline chromium W1 nhảy giữa các lần (§5) nên số delta báo cáo có thể là cận dưới.
- **P2 W7:** không tái hiện ở cả ba lượt đo (webkit 1573 ms, chromium 600 ms, chromium 86n2 521 ms; extraEvents=[] hết) — theo dõi lại từ đầu theo (q)-299, đợt này sạch.
- **Đề xuất chuỗi:** 84l10-clean **4 → 5**; 86n2-clean **42 → 43**; stall 85m4 **43 → 44**; O8 **2 → 3**; F-268 **GIỮ 0**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-299 §14.2 (m),(q)

- Đợt 299 (parent §14.2 (m)): O8 FULL trọn attempt1 cả hai lane, chuỗi 1 → 2; harness trọn 5/5, 84l10-clean 3 → 4; 86n2-clean 41 → 42; stall 85m4 sạch đợt 43; F-268-T8-3 tái hiện 2/15, chuỗi đợt sạch 1 → 0; P2 W7 không tái hiện. (q)-299 bàn giao T8-300: harness/O8 (F-268-T8-3 tái hiện 2/15 + P2 W7 theo dõi lại từ đầu); brief đợt này thêm: suite log không flush vào W1.
- **Boot:** boot mở đợt = boot đo harness/O8 **172c9691-d270-419a-8492-5756ebadc2ef** (btime 14:35:08Z, 43 s trước đợt mở). **Reboot 16:15:26Z** (sau O8, giữa suite đầu) sang **e3604290-3b93-4ee0-b748-600fdecd7708** (btime 1797264926); suite chạy lại + nộp trên boot mới (kiểm lại trước `.done`); parent phán số thứ tự reboot.

## §3. Kit

- Kit `round300-t8/` dựng từ round299-t8 14:39:36Z trên boot 172c9691 (25 file script; sed round299→300, 299t8→300t8, ROUND298→ROUND299 cho tên .done T4, boot 172c9691, btime 1797258908, waiter deadline 16:10Z epoch 1797264600, wait-gate 16:35; O8 glob GIỮ round299-t56/t5 + BỔ SUNG round300-t56/t5; bash -n + py_compile + node --check OK, 0 leftover ngoài glob O8 cố ý giữ 299). Pre-kit gate CLEAR 2/2 14:39:36Z, trước marker DECODE.
- **Suite log không flush vào W1/DECODE (vá mới đợt này theo brief):** run-after-go capture stdout suite/selfcheck/fixtures vào biến; nếu marker mở trong lúc chạy thì **LOG-HOLD** (chỉ stdout, poll 30 s) tới khi marker vắng, rồi gate-check + marker-gate sát trước khi ghi log — không redirect process còn sống, không exit mất log. Vá này đã cứu log fixtures đợt này (§5/§11).

## §4. POSTBOOT — replay tiến xa, poll-PASS thật

- Selfcheck kit đầu 14:41:17Z (boot 172c9691): **6/6 lib CÓ**, plugin dir 269, libgst* 79, dpkg **1569**, gst-inspect **CÓ (1624)**, scanner VẮNG. Selfcheck post-GO-sớm 14:54:46Z cùng số. O8 gate 16:07:20Z poll-PASS thật (iii). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1 + GO sớm giả

- Waiter start 14:41:41Z (chỉ stdout); DECODE-MARKER-SEEN 14:43:11Z (cửa smoke S1/G1), absent 14:46:11Z; W1 yên mở ngay sau, waiter GO-BUT-W1 lặp; **GO-BEN giả 14:54:41Z** trong khe giữa W1 attempt2/3 (DECODE mới qua smoke, cửa D chưa mở, W1 vắng đúng lúc poll thứ 3) — selfcheck ghi 14:54:52Z (gate PASS, trước marker), fixtures launch 14:54:57Z (gate PASS) ghi **chỉ /tmp**, W1 attempt3 mở trong lúc fixtures chạy (~20 s, file /tmp cuối 14:55:16Z) — **log fixtures bị LOG-HOLD trong biến 14:55:17–15:44:18Z, không flush vào W1/DECODE**, harness KHÔNG launch sớm. DECODE cửa D 14:58:53–15:44:38Z (driver-300.log); hold thả 15:44:53Z sau gate PASS, harness launch 15:44:58Z. **Ứng viên tự khai cho parent phán:** ffmpeg fixtures (CPU + ghi /tmp) chồng đầu W1 attempt3 tối đa ~20 s dù launch khi gate sạch; 0 ghi repo/goals trong cửa nhờ hold. Đề xuất vá waiter đợt sau: GO chỉ khi driver-300.log có dòng MARKER GO bình thường hoặc DECODE seen tích lũy dài (smoke 3 phút không đủ).
- Điểm đáng ghi: W2 PASS cả hai engine Δ=0; **F-268 tái hiện 1/15** (chromium P4-lần1 86n2 +2); **caveat baseline chromium W1** counter 0→1, 2→3, 4→5 — restart tăng giữa các lần đo ngoài delta báo cáo (giống caveat 298), parent phán cách tính. Chromium 85m4 chờ lock T56 O8 15:53:33–16:00:19Z (T56 O8 DONE 16:00:16Z khớp).
- Src lúc nộp: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` 1.863.604 B md5 `42d07fbf` không flip.

## §6. O8 — FULL TRỌN attempt1

- Launch 16:07:13Z sau gate-check PASS; lock acquired 16:07:19Z; O8-GATE-PASS poll=1 poll-PASS thật. WebKit attempt1 **21/21 exit=0**, attempt2 xác nhận **21/21 exit=0**; Chromium 21/21. Tiến triển: 298 FULL-trên-attempt2 → 299 FULL trọn attempt1 → 300 FULL trọn attempt1. Đề xuất chuỗi 2 → 3, parent quyết FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit P5 6 mẫu ~1,2 s PASS; chromium P5 0 mẫu PASS — cả hai engine trọn, đề xuất **43 → 44**.
- 84l10-clean đề xuất **4 → 5**; 86n2-clean **42 → 43**; F-268-T8-3 **1/15 + caveat baseline, chuỗi đề xuất GIỮ 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` / `42d07fbf`; preview.tsx `0160a9e2` — không đổi từ 299 (kiểm lại 16:22Z trên boot mới).

## §9. Suite kiểm kit — reboot giữa suite, chạy lại boot e3604290

- Suite lượt đầu launch 16:12:10Z trên boot 172c9691, **reboot 16:15:26Z giết test-waiter-glob giữa chừng** (capture mất, không log). Chạy lại toàn bộ trên boot e3604290, capture-then-write + hold (§3):
| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (chạy lại trọn 16:22:26–16:26:32Z; lượt chạy lại đầu bị timeout 180 s của người chạy cắt ở W8b exit=124, 19 PASS — không tính) |
| test-o8gate-glob | **9/9** exit=0 (16:20:05Z) |
| test-fail-loud | **49 PASS / 0 FAIL / 0 SKIP** exit=0 (16:20:27Z; 299: 50 PASS — chênh 1 case, 0 FAIL) |
| test-bootcheck-waiter | **14 PASS / 2 FAIL / 0 SKIP** exit=1 (16:21:44Z) — 2 FAIL W2/C2 là **stale boot kỳ vọng 172c9691 trong driver sau reboot** (BOOT-MISMATCH đúng thiết kế), không phải lỗi kit trên boot đo |

- Mọi suite capture-then-write + gate-check `|| exit 1` trước/sau + LOG-HOLD — log suite không flush vào W1/DECODE.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS+.done ở docs: T01, T1, T2, T5, P1, P3 (6 lane) + T56_LIMITS ở hidden. **T56-300 O8 cross-check khớp T8**: FULL cả attempt1 (webkit1=0 webkit2=0 chromium=0, 21/21, DONE 16:00:16Z — khớp lock chờ chromium 85m4 của T8). Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit + selfcheck đầu 14:39–14:41Z trước marker; waiter chỉ stdout session suốt cửa smoke + W1 + cửa D, không redirect file; log fixtures HOLD trong biến suốt W1 attempt3 + DECODE D, ghi 15:44:53Z sau GO + gate PASS. **0 ghi repo/goals của T8 trong cửa DECODE.**
- W1: selfcheck post-GO-sớm ghi 14:54:52Z khi gate PASS (trước W1 attempt3); **ứng viên tự khai §5**: fixtures ffmpeg ghi /tmp + CPU chồng đầu W1 attempt3 ~20 s (launch khi gate sạch 14:54:57Z, marker mở giữa chừng) — log không flush nhờ hold, harness/O8/suite chỉ launch sau gate PASS khi W1 vắng; phase-gate harness kiem=17 hold=0, O8 kiem=8 hold=0. Parent phán F/caveat cho ứng viên fixtures.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round300-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 300

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round300-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND300_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round300-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND300_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round300-t8.txt` | NUL-delimited, 1 entry |

- Boot kit + đo harness/O8: **172c9691**; reboot 16:15:26Z, suite chạy lại + nộp: **e3604290**; kiểm lại trước `.done`.
- Harness **5/5 exit=0 (W2 Δ=0 cả hai engine, E4 PASS)**; O8 **FULL TRỌN attempt1 (WebKit 21/21 + 21/21, Chromium 21/21, gate poll-PASS thật)**; 84l10-clean đề xuất **4 → 5**; 86n2-clean **42 → 43**; stall **43 → 44**; **F-268-T8-3 tái hiện 1/15 + caveat baseline chromium W1; P2 W7 không tái hiện cả ba lượt.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND300_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round300-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **GO sớm giả của waiter (14:54:41Z):** DECODE smoke xong + khe giữa W1 attempt2/3 làm waiter tưởng GO trước cửa D. Vá LOG-HOLD capture-then-write (brief đợt này) giữ log fixtures trong biến suốt W1+DECODE, harness không launch sớm — nhưng fixtures ffmpeg vẫn chồng đầu W1 attempt3 ~20 s (ứng viên §5/§11). Bài học: waiter phải đòi bằng chứng DECODE driver xong (dòng MARKER GO trong driver log) chứ không chỉ marker vắng 90 s.
- **F-268-T8-3 tái hiện 1/15** sau 2/15 đợt 299 + caveat baseline chromium W1 nhảy giữa lần — chuỗi đợt sạch GIỮ 0.
- **Reboot 16:15:26Z giữa suite:** harness/O8 đã xong trên boot cũ; suite chạy lại trên boot mới, bootcheck 2 FAIL stale-boot đúng thiết kế. Nộp vẫn trước FREEZE.
- Tên đường scratch trong log giữ hậu tố `t8-295-run` và claim Xvfb giữ tên `claim-t8-291-*` như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 300.
