# PHASE9 ROUND 285 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot c5dd0fcf (btime 1797086107 = 14:35:07Z 12/12). O8 KHÔNG CHẠY ĐƯỢC (NOT RUN, không phải FAIL sản phẩm): reboot giữa đợt 15:36:29Z sang boot 8f7fdd54 ngay trước O8, replay boot mới STALL (dpkg 2 dòng, gst_sys 0 tới 16:04Z) nên O8-GATE không thể PASS — đề xuất chuỗi O8 GIỮ 21. F-268-T8-3 TÁI HIỆN 2/15 (chromium 86n2 P4-lần1 + P4-lần3 delta +2) — theo dõi lại từ đầu, chưa đóng. P2 W7 không tái hiện. Đề xuất: 84l10-clean 14 → 15, 86n2-clean 28 → 29, stall 85m4 sạch đợt 30. Suite chỉ launch SAU DECODE GO (bài học F-282-T8-1); bootcheck fake lấy boot sống 16/16. 0 ghi trong cửa DECODE; W1 chưa mở khi T8 nộp.**
> Đợt mở 14:35:51Z 12/12/2026 (21:35:51 +07); FREEZE ~16:35:51Z; hạn cứng 17:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~16:05Z).

## §1. Verdict — ĐO MỚI 285 (parent quyết FINAL ở §14.2-285)

- **Harness 5/5 exit=0** (launch 15:19:39Z sau DECODE GO 15:18:20Z; ALL DONE 15:35:26Z): webkit 84l10=0 (E4 PASS, W2 PASS Δ=1), webkit 85m4=0 (P2 PASS — **W7 không tái hiện**, reset 1222 ms; P5 9 mẫu PASS), chromium 84l10=0 (E4 PASS, W2 Δ=0), chromium 85m4=0 (P5 0 mẫu), chromium 86n2=0 (P6 chờ tới elapsed 95 s, playhead=30, ct=30). `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Phase-gate harness 17 kiểm / 0 hold / 0 mid-window. Không live_diags.
- **O8 — NOT RUN (reboot + replay stall):** O8 driver launch ~15:36:59Z trên boot cũ c5dd0fcf, lock acquire + O8-GATE start rồi release 15:37:01Z (giữ 2 s, 0 poll line, 0 attempt) — máy đã reboot 15:36:29Z sang boot **8f7fdd54** (btime 1797089789). Replay boot mới STALL: selfcheck 15:37:41Z / 15:48:00Z / 15:54:14Z / 16:04:41Z đều 0/6 lib, gst-inspect VẮNG, plugin dir 0, dpkg 2 dòng, apt cache 0 (T56 replay-watch: STALL-OBSERVED 15:51:58Z, frozen 880 s). Không POSTBOOT_PASS/poll-PASS cho 8f7fdd54, harness đo trên boot cũ nên thay-thế-chuẩn F-245-T8-1 không thỏa — O8-GATE không thể PASS, T8 không claim PASS/FAIL. **Đề xuất chuỗi O8 GIỮ 21** (không FULL PASS, không gãy vì không chạy — parent phán). T56 cross-check cùng kết luận NOT RUN.
- **F-268-T8-3 — TÁI HIỆN 2/15:** chromium 86n2 P4-lần1 delta +2, P4-lần3 delta +2 (hạ-cánh-về-target=true, errors=0); 13 lần còn lại (W1 6 + P4 7) delta +1. Sau tái hiện 1/15 đợt 284, đợt này 2/15 — **chưa đóng hẳn, theo dõi lại từ đầu**; chuỗi đợt sạch F-268 GIỮ 0.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện:** webkit 85m4 P2 PASS, reset xong 1222 ms, extraEvents=[] (280–285 sạch liên tiếp sau tái hiện 279).
- **W2 PASS cả hai engine** (webkit playhead cuối=30 Δ=1; chromium 30 Δ=0).
- **Đề xuất chuỗi (parent quyết):** O8 **GIỮ 21** (NOT RUN); 84l10-clean **14 → 15** (tiền lệ 281/282/284: F-268 tái hiện không chặn chuỗi khi harness PASS); 86n2-clean **28 → 29**; stall 85m4 **sạch đợt thứ 30** theo thước P5 (wk 9 mẫu ~1,8 s PASS extraEvents=[]; cr 0 mẫu extraEvents=[]).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo aggregate-284 §14.2 (m),(n),(q)

- Đợt 284 (parent §14.2): (m) O8 FULL PASS cả hai lane, **O8 20 → 21**; 84l10-clean 13 → 14; 86n2-clean 27 → 28; stall 85m4 sạch đợt 29; F-268-T8-3 tái hiện 1/15. (n) DECODE GIỮ 303 (0 F). (q)-284 bàn giao T8-285: "harness/O8 (F-268-T8-3 theo dõi lại từ đầu)".
- Boot khi đợt mở: **c5dd0fcf** (btime 1797086107 = 14:35:07Z, 44 giây trước khi đợt mở; khả năng boot #280/reboot #99 — parent phán số thứ tự). Harness + suite đo trọn trên c5dd0fcf; **reboot giữa đợt 15:36:29Z** sang 8f7fdd54 (khả năng #281/reboot #100) ngay sau harness, trước O8.

## §3. Kit — dựng trước S1, suite chờ GO, fake lấy boot sống

- Kit `round285-t8/` dựng từ round284-t8 (sed 284→285, boot 397c96f1 → c5dd0fcf, btime → 1797086107; waiter deadline 17:35; O8 driver GIỮ glob cũ + BỔ SUNG round285-t56/t5, giữ round284; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round284-t8/284t8/397c96f1). Gate-check thủ công 2/2 PASS 14:37:12Z trước khi dựng; build xong trước S1 (marker DECODE thấy 14:43:41Z).
- **Lỗi kit tự bắt:** sed prefix boot để lại hậu tố UUID cũ (`c5dd0fcf-ff17-...`) — harness launch đầu 15:19:18Z BOOT-MISMATCH exit=1, không pha nào chạy; sửa full UUID c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f (gate pre-bootfix 15:19:32Z) rồi launch lại 15:19:39Z. Sau reboot, kit cập nhật sang 8f7fdd54/1797089789 (gate pre-bootfix2 15:37:48Z).
- **Suite fake lấy boot sống:** bootcheck **16/16 PASS trọn một lượt** (§9) trên boot 8f7fdd54.
- **Bài học F-282-T8-1 áp dụng:** KHÔNG suite nào launch trước DECODE GO — cả 4 suite chạy sau GO/harness (§9). Fixture rebuild sau GO exit=0 (15:18:38Z, md5 khớp kỳ vọng đợt 125 cả 4 fixture). Vite lock ticket `t8-round285`.

## §4. POSTBOOT — boot lạnh lúc mở, replay xong trước GO; boot mới stall

- **Selfcheck 14:37:31Z (boot c5dd0fcf +2 phút):** 0/6 lib, gst-inspect **VẮNG**, plugin dir **0**, dpkg **2 dòng**, apt cache 0, lists 3 — replay chưa chạy.
- **Selfcheck sau GO 15:18:30Z:** **6/6 lib CO**, gst-inspect **1624**, plugin dir 269, libgst* 79, dpkg **1569 dòng**, cache 180, lists 39 — replay đã xong trên c5dd0fcf.
- **Boot mới 8f7fdd54:** selfcheck 15:37:41Z → 16:04:41Z không đổi (0/6 lib, plugin 0, dpkg 2, cache 0) — replay STALL, nguyên nhân thuộc T56/T5/parent. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5 exit=0 (15:19:39–15:35:26Z, boot c5dd0fcf)

### §5.0 Driver — launch sau GO

- **Launch 15:19:39Z** (gate-check PASS ngay trước, `|| exit 1`; launch đầu 15:19:18Z BOOT-MISMATCH do lỗi kit §3, 0 pha chạy). DECODE GO 15:18:20Z (driver-285 log: marker đặt 14:46:51Z, long OK 14:52:06Z, a OK 14:59:10Z, b OK 15:04:12Z, c OK 15:12:15Z, d OK + GO 15:18:20Z, kết thúc bình thường).
- Src lúc chạy: preview.tsx **`412344ed`** (mtime 14:41:05Z, trước S1; 284: `8cba2399`), styles.css `6252a9a3` không đổi, stabilizePreview.ts (src/lib/) `006eae69` sau GO → `af3ea477` lúc nộp (mtime 15:33:54Z, đổi giữa chromium 86n2; harness serve vite dev src trực tiếp). Summary `smoke/run-webkit-summary.txt`.

### §5.1 WebKit 84l10 — PASS (E4 PASS; W2 PASS Δ=1) — exit=0 end 15:22:18Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 1→2, 2→3) — **không +2**.
- **W2 PASS** (playhead cuối=30, restart tự nhiên Δ=1, errors=0). **E4 PASS** (restartEndedVideo 4→4 sau 3 s, ct cuối=4, ended=true).

### §5.2 WebKit 85m4 — PASS (P2 PASS, W7 không tái hiện; P5 9 mẫu) — exit=0 end 15:26:43Z

- P1 PASS extraEvents=[]; **P2 PASS** — reset xong 1222 ms, extraEvents=[] (**W7 không tái hiện**); P3 PASS 0 restart; P4-lần1/2/3 PASS delta +1 cả ba — **không +2**; **P5 PASS — seek kẹt dài nhất 9 mẫu (~1,8 s), extraEvents=[]**.

### §5.3 Chromium 84l10 — PASS (E4 PASS) — exit=0 end 15:28:21Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 2→3, 3→4) — **không +2**.
- W2 PASS (30, Δ=0); **E4 PASS** (5→5, ct=3,79).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu) — exit=0 end 15:31:03Z

- P1 PASS, P2 PASS (reset 603 ms, extraEvents=[]), P3 PASS; P4-lần1/2/3 delta +1 cả ba — **không +2**; **P5 PASS 0 mẫu extraEvents=[]**.

### §5.5 Chromium 86n2 — PASS (F-268 tái hiện 2/3 P4) — exit=0 end 15:35:25Z

- P3 PASS; **P4-lần1 delta +2, P4-lần2 delta +1, P4-lần3 delta +2** (hạ-cánh-về-target=true, errors=0) — **F-268-T8-3 tái hiện 2/15 toàn đợt**; P5 PASS 0 mẫu; P6 chờ (HB128 P6-wait tới elapsed 95 s, playhead=30, ct=30, paused=true) — không restart dư ghi nhận.

## §6. O8 — NOT RUN (reboot 15:36:29Z + replay stall)

- Driver start ~15:36:59Z (gate-check PASS ngay trước `|| exit 1`, preview.tsx `412344ed`, lock acquire sạch), O8-GATE start, release 15:37:01Z — **0 poll line, 0 attempt, 0 JSON**. Boot đã đổi sang 8f7fdd54 (btime 15:36:29Z); replay stall tới lúc nộp (16:04Z: dpkg 2, gst_sys 0, 0/6 lib) nên không POSTBOOT_PASS/poll-PASS cho boot mới và thay-thế-chuẩn F-245-T8-1 không thỏa (harness trên boot cũ). T8 không chạy O8 trên boot lạnh, không claim PASS/FAIL.
- Đề xuất O8 **GIỮ 21** — NOT RUN do reboot/replay, parent phán chuỗi. T56 cross-check cùng NOT RUN.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 30 theo thước P5.** wk P5 9 mẫu PASS, cr P5 0 mẫu, extraEvents=[] cả hai; không W7.
- **86n2-clean: 28 → 29 (đề xuất).** Chromium 86n2 exit=0; F-268 tái hiện ở P4 nhưng harness PASS (tiền lệ 281/282/284).
- **84l10-clean: 14 → 15 (đề xuất).** E4 PASS webkit + chromium; W2 PASS cả hai.

## §8. Bundle + src — bundle đổi DXaPSjKo → 81gEgalN; preview/stabilize đổi trong đợt

- **Bundle dist/: `apps/web/dist/assets/index-81gEgalN.js`** 1.863.861 B, md5 `05fd5eb7` (mtime 14:43:32Z — đổi từ DXaPSjKo của 282–284). Harness không serve bundle (vite dev src). T8 không rebuild bundle.
- **Src drift:** preview.tsx `8cba2399` → `412344ed` (mtime 14:41:05Z, trước S1); styles.css `6252a9a3` không đổi; stabilizePreview.ts `f9229867` (284) → `006eae69` sau GO → `af3ea477` (mtime 15:33:54Z, đổi giữa harness) — verdict gắn với src như đã serve từng pha.

## §9. Suite kiểm kit — chạy SAU GO (bài học F-282-T8-1)

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=8f7fdd54, gate 15:48:08Z) |
| test-o8gate-glob | **9/9** (gate 15:52:32Z) |
| test-fail-loud | **49/0/0** (gate 15:52:43Z; 284: 50/0/0) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (gate 15:53:01Z, xong ~15:54Z) — fake POSTBOOT lấy boot sống 8f7fdd54 |

- RAM sampler harness: `smoke/ram-285t8-webkit.log` 34 dòng, avail min **541 MB**.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~16:05Z) đã có LIMITS + .done P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T9 trên đĩa (11 lane). T56 O8 cross-check NOT RUN cùng nguyên nhân reboot/replay stall. Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE-285: marker thấy 14:43:41Z (S1), driver-285 đặt marker 14:46:51Z, long OK 14:52:06Z, a OK 14:59:10Z, b OK 15:04:12Z, c OK 15:12:15Z, d OK + **GO 15:18:20Z**. T8 không launch suite/harness/O8 trước GO; kit dựng 14:37Z trước S1; selfcheck 14:37:31Z trước S1. **0 ghi của T8 trong cửa DECODE.**
- **W1:** chưa mở khi T8 nộp (~16:05Z; marker W1 vắng cả ba đường ở mọi gate-check). Mọi launch/ghi đều có gate-check `|| exit 1` ngay trước cùng lệnh: pre-syntax, pre-selfcheck, post-go, pre-fixtures, pre-harness, pre-bootfix, pre-harness2, pre-o8, post-reboot, pre-bootfix2, pre-suite-waiter, pre-suite-o8gate, pre-suite-failloud, pre-suite-bootcheck, pre-o8-selfcheck, pre-final-checks, pre-limits — phase-gate harness 17/0/0.

## §12. Bảng nộp đợt 285

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND285_T8_LIMITS.md` | viết ~16:05Z, gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND285_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round285-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo harness: **c5dd0fcf**; suite trên **8f7fdd54** sau reboot; kiểm lại trước `.done`.
- Harness: **5/5 exit=0**. O8: **NOT RUN** (reboot + replay stall). Chuỗi đề xuất: O8 **GIỮ 21**; 84l10-clean **14 → 15**; 86n2-clean **28 → 29**; stall 85m4 **sạch đợt 30**. **F-268-T8-3 TÁI HIỆN 2/15; P2 W7 KHÔNG tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND285_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round285-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **Reboot giữa đợt 15:36:29Z** (c5dd0fcf → 8f7fdd54) ngay sau harness ALL DONE 15:35:26Z, cắt O8 ở gate (lock giữ 2 s, 0 attempt). Replay boot mới STALL tới lúc nộp (dpkg 2, gst_sys 0) — O8 NOT RUN cả hai lane, không phải FAIL sản phẩm.
- **F-268-T8-3 (cũ): TÁI HIỆN Ở ĐỢT 285 — 2/15 delta +2** (chromium 86n2 P4-lần1 + P4-lần3), sau 1/15 đợt 284 và đợt sạch đầu 283 (0/15). Chưa đóng hẳn, theo dõi lại từ đầu.
- **Lỗi kit sed prefix boot:** hậu tố UUID cũ sót lại gây BOOT-MISMATCH ở launch đầu — fail-loud đúng thiết kế, sửa full UUID rồi chạy; bài học: sed boot phải thay full UUID, không chỉ prefix 8 ký tự.
- **P2 W7 không tái hiện** (webkit 85m4 P2 extraEvents=[]) — 6 đợt sạch liên tiếp sau tái hiện 279.
- **Suite fake lấy boot sống:** bootcheck 16/16 trọn một lượt trên boot mới sau reboot.
- **F-282-T8-1 không lặp lại:** suite chỉ launch sau GO; 0 ghi trong cửa DECODE, W1 chưa mở khi nộp.
- **POSTBOOT:** boot mở đợt lạnh (dpkg 2, plugin 0), replay xong trước GO (dpkg 1569, inspect 1624, 6/6 lib); boot mới sau reboot replay stall.
- **Src/bundle đổi trong đợt:** preview đổi trước S1, bundle DXaPSjKo → 81gEgalN (14:43Z), stabilize đổi giữa harness — verdict gắn với src hiện tại.
