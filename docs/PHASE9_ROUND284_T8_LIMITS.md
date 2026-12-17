# PHASE9 ROUND 284 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 + O8 FULL PASS 3/3 (webkit att1+att2 21/21, chromium 21/21) trên boot sống 397c96f1 (btime 1797075209 = 11:33:29Z 12/12). F-268-T8-3 TÁI HIỆN 1/15 (chromium W1-lần1 delta +2; 14 lần còn lại +1) — KHÔNG phải đợt sạch thứ hai, chưa đóng. P2 W7 không tái hiện. Đề xuất: O8 20 → 21, 84l10-clean 13 → 14, 86n2-clean 27 → 28, stall 85m4 sạch đợt 29. Suite chỉ launch SAU DECODE GO (bài học F-282-T8-1); suite fake lấy boot sống — bootcheck 16/16 trọn một lượt. 0 ghi trong cửa DECODE; W1 chưa mở khi T8 nộp.**
> Đợt mở 11:35:51Z 12/12/2026 (18:35:51 +07); FREEZE ~13:35:51Z; hạn cứng 14:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~12:50Z).

## §1. Verdict — ĐO MỚI 284 (parent quyết FINAL ở §14.2-284)

- **Harness 5/5 exit=0** (launch 12:24:27Z sau DECODE GO 12:20:31Z; ALL DONE 12:40:10Z): webkit 84l10=0 (E4 PASS, W2 PASS Δ=1), webkit 85m4=0 (P2 PASS — **W7 không tái hiện**, reset 1084 ms; P5 6 mẫu PASS), chromium 84l10=0 (E4 PASS; **W1-lần1 delta +2**), chromium 85m4=0 (P5 0 mẫu), chromium 86n2=0 (P6 chờ tới elapsed 90 s, playhead=30, ct=30). `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags.
- **O8 FULL PASS 3/3:** gate poll 1 PASS ngay (12:40:26Z, poll-PASS round284-t56/t5-postboot-poll0-397c96f1.log, gst_so=269, gst_deb=269, inspect=1624, dpkg=1569); **webkit att1 exit=0 21/21** (12:40:26–12:41:37Z, JSON 10.253 B), **webkit att2 exit=0 21/21** (12:41:37–12:42:42Z, JSON 10.253 B), **chromium exit=0 21/21** (12:42:42–12:43:44Z, JSON 12.618 B). O8 DONE webkit1=0 webkit2=0 chromium=0; phase-gate O8 8/0/0.
- **F-268-T8-3 — TÁI HIỆN 1/15:** chromium 84l10 W1-lần1 restartEndedVideo 0→2 (delta +2, hạ-cánh-về-target=true, errors=0); 14 lần còn lại (W1 5 + P4 9) delta +1. Sau đợt sạch đầu 283 (0/15), đợt này không sạch — **chưa đóng hẳn**, tiếp tục theo dõi; chuỗi đợt sạch F-268 về 0.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện:** webkit 85m4 P2 PASS, reset xong 1084 ms, extraEvents=[] (280–284 sạch liên tiếp sau tái hiện 279).
- **W2 PASS cả hai engine** (webkit playhead cuối=30 Δ=1 — khác 283 Δ=0, vẫn PASS theo thước harness; chromium 30 Δ=0).
- **Đề xuất chuỗi (parent quyết):** O8 **20 → 21** (FULL PASS 3/3); 84l10-clean **13 → 14** (tiền lệ 281/282: F-268 tái hiện không chặn chuỗi khi harness PASS); 86n2-clean **27 → 28**; stall 85m4 **sạch đợt thứ 29** theo thước P5 (wk 6 mẫu ~1,2 s PASS extraEvents=[]; cr 0 mẫu extraEvents=[]).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo aggregate-283 §14.2 (m),(n),(q)

- Đợt 283 (parent §14.2): O8 FULL PASS cả hai lane, **O8 19 → 20**; 84l10-clean 12 → 13; 86n2-clean 26 → 27; stall 85m4 sạch đợt 28; F-268-T8-3 không tái hiện 0/15 (đợt sạch đầu); DECODE GIỮ 303 (0 F). (q)-283 bàn giao T8-284: "harness/O8 (F-268-T8-3 theo dõi đợt sạch thứ hai; suite fake lấy boot sống)".
- Boot khi đợt mở: **397c96f1** (btime 1797075209 = 11:33:29Z, 2 phút 22 giây trước khi đợt mở; khả năng boot #279/reboot #98 — parent phán số thứ tự). Không reboot trong cửa DECODE đợt này; harness + O8 + suite đo trọn trên 397c96f1.

## §3. Kit — dựng trước S1, suite chờ GO, fake lấy boot sống

- Kit `round284-t8/` dựng từ round283-t8 (sed 283→284, boot fbb07eeb → 397c96f1, btime → 1797075209; waiter deadline 14:35; O8 driver GIỮ glob cũ + BỔ SUNG round284-t56/t5; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round283-t8/283t8/fbb07eeb). Gate-check thủ công 2 lần PASS ngay trước khi dựng (11:37:22Z). Build xong trước S1 (marker DECODE lên ~11:43Z).
- **Suite fake lấy boot sống (bàn giao (q)-283):** `test-bootcheck-waiter-284t8.sh` nay derive `LIVE_BOOT/LIVE_PREF/LIVE_BTIME` từ `/proc` lúc chạy cho fake POSTBOOT (không hard-code boot lúc dựng kit — sửa gốc vụ treo G1/G6 đợt 283). Kết quả: bootcheck **16/16 PASS trọn một lượt** (§9).
- **Bài học F-282-T8-1 áp dụng:** KHÔNG suite nào launch trước DECODE GO — cả 4 suite chạy sau GO/harness/O8 (§9). Fixture rebuild sau GO exit=0 (12:23:30–12:24:20Z, md5 khớp kỳ vọng đợt 125 cả 4 fixture). Vite lock ticket `t8-round284`.

## §4. POSTBOOT — boot lạnh lúc mở, replay xong trước GO

- **Selfcheck 11:37:33Z (boot 397c96f1 +4 phút):** 6/6 lib CO, gst-inspect **VẮNG**, plugin dir **32**, libgst* 75, dpkg **415 dòng**, cache 180, lists 39 — replay đang chạy dở.
- **Selfcheck sau GO 12:23:22Z:** **6/6 lib CO**, gst-inspect **1624**, plugin dir 269, libgst* 79, dpkg **1569 dòng**, cache 180, lists 39 — replay đã xong. O8 gate poll-PASS thật.
- **Selfcheck sau O8/suite 12:49:43Z:** không đổi (6/6, inspect 1624, plugin 269, dpkg 1569). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5 exit=0 (12:24:27–12:40:10Z)

### §5.0 Driver — launch sau GO

- **Launch 12:24:27Z** (gate-check PASS ngay trước, `|| exit 1`). DECODE GO 12:20:31Z (driver-284 log: marker đặt 11:46:39Z, long OK 11:51:50Z, a OK 12:00:41Z, b OK 12:06:27Z, c OK 12:13:17Z, d OK + GO 12:20:31Z, kết thúc bình thường).
- Src lúc chạy: preview.tsx **`8cba2399`** (đổi 11:39:35Z trước S1, từ `e6ebd44b` của 283), styles.css `6252a9a3` không đổi, stabilizePreview.ts (src/lib/) `6f9c5401` lúc mở đợt → `ec607a57` lúc sau GO → `f9229867` lúc nộp (mtime 12:35:24Z, đổi giữa chromium 85m4; harness serve vite dev src trực tiếp). Summary `smoke/run-webkit-summary.txt`.

### §5.1 WebKit 84l10 — PASS (E4 PASS; W2 PASS Δ=1) — exit=0 end 12:28:12Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 1→2, 2→3) — **không +2**.
- **W2 PASS** (playhead cuối=30, restart tự nhiên Δ=1, errors=0 — Δ khác 283 nhưng trong thước PASS). **E4 PASS** (restartEndedVideo 4→4 sau 3 s, ct cuối=4, ended=true).

### §5.2 WebKit 85m4 — PASS (P2 PASS, W7 không tái hiện; P5 6 mẫu) — exit=0 end 12:32:03Z

- P1 PASS extraEvents=[]; **P2 PASS** — reset xong 1084 ms, extraEvents=[] (**W7 không tái hiện**); P3 PASS 0 restart; P4-lần1/2/3 PASS delta +1 cả ba — **không +2**; **P5 PASS — seek kẹt dài nhất 6 mẫu (~1,2 s), extraEvents=[]**.

### §5.3 Chromium 84l10 — PASS (E4 PASS; W1-lần1 delta +2 — F-268 tái hiện) — exit=0 end 12:33:31Z

- **W1-lần1 PASS delta +2 (0→2**, gồm bắn lặp do ghi đè ended còn bật theo log harness, hạ-cánh-về-target=true, errors=0) — **F-268-T8-3 tái hiện**; W1-lần2/3 delta +1 (2→3, 4→5).
- W2 PASS (30, Δ=0); **E4 PASS** (6→6, ct=4).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu) — exit=0 end 12:35:59Z

- P1 PASS, P2 PASS (reset 514 ms, extraEvents=[]), P3 PASS; P4-lần1/2/3 delta +1 cả ba — **không +2**; **P5 PASS 0 mẫu extraEvents=[]**.

### §5.5 Chromium 86n2 — PASS — exit=0 end 12:40:10Z

- P3 PASS; P4-lần1/2/3 delta +1 cả ba — **không +2**; P5 PASS 0 mẫu; P6 chờ (HB128 P6-wait tới elapsed 90 s, playhead=30, ct=30, paused=true) — không restart dư ghi nhận.

## §6. O8 — FULL PASS 3/3 (12:40:18–12:43:45Z)

- Driver start 12:40:19Z (gate-check PASS ngay trước `|| exit 1`, preview.tsx `8cba2399`, lock acquire sạch). O8-GATE poll 1 PASS ngay: `postboot=1 (round284-t56/t5-postboot-poll0-397c96f1.log poll-PASS) gst_so=269 gst_deb=269 inspect=1624 dpkg=1569`.
- **WebKit att1 exit=0, 21/21** (12:40:26–12:41:37Z; JSON 10.253 B), **att2 exit=0, 21/21** (12:41:37–12:42:42Z; JSON 10.253 B), **chromium exit=0, 21/21** (12:42:42–12:43:44Z; JSON 12.618 B). O8 DONE webkit1=0 webkit2=0 chromium=0; phase-gate O8 8 kiểm / 0 hold / 0 mid-window.
- Đề xuất O8 **20 → 21** — FULL PASS trọn cả hai engine.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 29 theo thước P5.** wk P5 6 mẫu PASS, cr P5 0 mẫu, extraEvents=[] cả hai; không W7.
- **86n2-clean: 27 → 28 (đề xuất).** Chromium 86n2 exit=0; P4 delta +1 cả ba.
- **84l10-clean: 13 → 14 (đề xuất).** E4 PASS webkit + chromium; W2 PASS cả hai; F-268 tái hiện 1/15 nhưng harness PASS (tiền lệ 281/282 chuỗi vẫn tăng khi F-268 tái hiện 2/15).

## §8. Bundle + src — bundle DXaPSjKo giữ nguyên; preview/stabilize đổi trong đợt

- **Bundle dist/: `apps/web/dist/assets/index-DXaPSjKo.js`** 1.863.178 B, md5 `d756f41b` (mtime 11:39Z — cùng hash/size như 282/283). Harness không serve bundle (vite dev src); O8 serve src hiện tại.
- **Src drift:** preview.tsx `e6ebd44b` → `8cba2399` (mtime 11:39:35Z, trước S1); styles.css `6252a9a3` không đổi; stabilizePreview.ts `6f9c5401` → `ec607a57` → `f9229867` (mtime cuối 12:35:24Z, đổi giữa harness — verdict gắn với src như đã serve từng pha). T8 không rebuild bundle.

## §9. Suite kiểm kit — chạy SAU GO (bài học F-282-T8-1)

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=397c96f1, gate 12:43:54Z) |
| test-o8gate-glob | **9/9** (gate 12:48:00Z) |
| test-fail-loud | **50/0/0** (gate 12:48:11Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (gate 12:48:28Z, xong 12:49:34Z) — fake POSTBOOT lấy boot sống, không treo G1/G6 như 283 |

- RAM sampler harness: `smoke/ram-284t8-webkit.log` 34 dòng, avail min **351 MB**.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~12:50Z) đã có LIMITS + .done P1, P3, T01, T1, T2, T5, T7, T9 trên đĩa. Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE-284: marker lên ~11:43Z (S1), driver-284 đặt marker 11:46:39Z, long OK 11:51:50Z, a OK 12:00:41Z, b OK 12:06:27Z, c OK 12:13:17Z, d OK + **GO 12:20:31Z**. T8 không launch suite/harness/O8 trước GO; kit dựng 11:37Z trước S1; selfcheck 11:37:33Z trước S1. **0 ghi của T8 trong cửa DECODE.**
- **W1:** chưa mở khi T8 nộp (~12:50Z; marker W1 vắng cả ba đường ở mọi gate-check). Mọi launch/ghi đều có gate-check `|| exit 1` ngay trước cùng lệnh: pre-kit, pre-selfcheck, post-go, pre-fixtures, pre-harness, pre-o8, pre-suite-waiter, pre-suite-o8gate, pre-suite-failloud, pre-suite-bootcheck, pre-final-checks, pre-limits — phase-gate harness 17/0/0, O8 8/0/0.

## §12. Bảng nộp đợt 284

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND284_T8_LIMITS.md` | viết ~12:50Z, gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND284_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round284-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo harness/O8/suite: **397c96f1** toàn bộ; kiểm lại trước `.done`.
- Harness: **5/5 exit=0**. O8: **FULL PASS 3/3 (21/21 ×3)**. Chuỗi đề xuất: O8 **20 → 21**; 84l10-clean **13 → 14**; 86n2-clean **27 → 28**; stall 85m4 **sạch đợt 29**. **F-268-T8-3 TÁI HIỆN 1/15; P2 W7 KHÔNG tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND284_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round284-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-268-T8-3 (cũ): TÁI HIỆN Ở ĐỢT 284 — 1/15 delta +2** (chromium W1-lần1), sau đợt sạch đầu 283 (0/15) và 2 đợt 2/15 (281, 282). Không phải đợt sạch thứ hai; chưa đóng hẳn, tiếp tục theo dõi.
- **W2 webkit Δ=1** (283: Δ=0) — vẫn PASS theo thước harness, ghi nhận để parent đối chiếu xu hướng.
- **P2 W7 không tái hiện** (webkit 85m4 P2 extraEvents=[]) — 5 đợt sạch liên tiếp sau tái hiện 279.
- **Suite fake lấy boot sống đã sửa gốc:** bootcheck 16/16 trọn một lượt (283 treo G1/G6 do fake hard-code boot cũ).
- **F-282-T8-1 không lặp lại:** suite chỉ launch sau GO; 0 ghi trong cửa DECODE, W1 chưa mở khi nộp.
- **POSTBOOT:** boot lạnh lúc mở (dpkg 415, gst-inspect vắng, plugin 32), replay xong trước GO (dpkg 1569, inspect 1624, 6/6 lib) — O8 gate poll-PASS thật.
- **Src đổi trong đợt:** preview đổi trước S1, stabilize đổi 2 lần (lần cuối giữa harness), bundle DXaPSjKo giữ nguyên hash — verdict gắn với src hiện tại.
