# PHASE9 ROUND 283 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 + O8 FULL PASS 3/3 (webkit att1+att2 21/21, chromium 21/21) trên boot sống 0fdc00b1 (btime 1797066073 = 09:01:13Z 12/12; reboot giữa cửa DECODE từ fbb07eeb). F-268-T8-3 KHÔNG tái hiện (0/15 delta +2, cả 15 lần +1) — đợt sạch đầu sau 2 đợt liên tiếp 2/15, chưa đóng hẳn. P2 W7 không tái hiện. Đề xuất: O8 GIỮ 19 → 20, 84l10-clean 12 → 13, 86n2-clean 26 → 27, stall 85m4 sạch đợt 28. Suite chỉ launch SAU DECODE GO (bài học F-282-T8-1) — 0 ghi trong cửa DECODE/W1.**
> Đợt mở 08:35:51Z 12/12/2026 (15:35:51 +07); FREEZE ~10:35:51Z; hạn cứng 11:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~10:19Z).

## §1. Verdict — ĐO MỚI 283 (parent quyết FINAL ở §14.2-283)

- **Harness 5/5 exit=0** (launch 09:30:07Z sau DECODE GO 09:28:07Z; ALL DONE 09:47:49Z): webkit 84l10=0 (E4 PASS, W2 PASS Δ=0), webkit 85m4=0 (P2 PASS — **W7 không tái hiện**, reset 1385 ms; P5 5 mẫu PASS), chromium 84l10=0 (E4 PASS; W1 delta +1 cả ba, baseline nhảy), chromium 85m4=0 (P5 0 mẫu), chromium 86n2=0 (P6 chờ tới elapsed 90 s, playhead=30, ct=29,856). `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags.
- **O8 FULL PASS 3/3:** gate poll 1 PASS ngay (09:49:29Z, poll-PASS round283-t56, gst_so=269, gst_deb=269, inspect=1624, dpkg=1569); **webkit att1 exit=0 21/21** (09:49:29–09:50:31Z, JSON 10.253 B), **webkit att2 exit=0 21/21** (09:50:31–09:51:40Z, JSON 10.253 B), **chromium exit=0 21/21** (09:51:40–09:52:41Z, JSON 12.609 B). O8 DONE webkit1=0 webkit2=0 chromium=0; phase-gate O8 8/0/0. Khác đợt 282 (att1 exit 124) — đợt này không timeout.
- **F-268-T8-3 — KHÔNG tái hiện:** 0/15 lần đo delta +2 (W1 6 lần + P4 9 lần, tất cả delta +1, hạ-cánh-về-target=true, errors=0). Sau 2 đợt liên tiếp tái hiện 2/15 (281, 282), đây là đợt sạch đầu — **chưa đóng hẳn**, tiếp tục theo dõi.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện:** webkit 85m4 P2 PASS, reset xong 1385 ms, extraEvents=[] (280+281+282+283 sạch liên tiếp sau tái hiện 279).
- **W2 PASS cả hai engine** (webkit playhead cuối=30 Δ=0; chromium 30 Δ=0).
- **Đề xuất chuỗi (parent quyết):** O8 **19 → 20** (FULL PASS 3/3); 84l10-clean **12 → 13**; 86n2-clean **26 → 27**; stall 85m4 **sạch đợt thứ 28** theo thước P5 (wk 5 mẫu ~1,0 s PASS extraEvents=[]; cr 0 mẫu extraEvents=[]).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo aggregate-282 §14.2 (m),(n),(q)

- Đợt 282 (parent §14.2): O8 KHÔNG FULL PASS (att1 124), **O8 GIỮ 19**; 84l10-clean 11 → 12; 86n2-clean 25 → 26; stall 85m4 sạch đợt 27; F-268-T8-3 tái hiện 2/15; DECODE 302 → 303 (F-282-T8-1 TÍNH — suite bootcheck ghi trong cửa). (q)-282 bàn giao T8-283: "harness/O8 (att1 124 + F-268-T8-3 theo dõi; suite không ghi trong cửa DECODE — bài học F-282-T8-1)".
- Boot khi đợt mở: **fbb07eeb** (btime 1797064499 = 08:34:59Z, 52 s trước khi đợt mở); **reboot giữa cửa DECODE 09:01:13Z → boot 0fdc00b1** (btime 1797066073) — parent phán số thứ tự. Harness + O8 đo trọn trên 0fdc00b1.

## §3. Kit — dựng trước S1, suite chờ GO

- Kit `round283-t8/` dựng từ round282-t8 bằng `build-kit-283t8.py` (sed 282→283, boot 7b13ed33 → fbb07eeb, btime → 1797064499; waiter deadline 11:35; O8 driver GIỮ glob cũ + BỔ SUNG round283-t56/t5; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round282-t8/282t8/7b13ed33). Gate-check thủ công 2 lần PASS ngay trước khi dựng (08:37:15Z). Build xong trước S1 (08:44:02Z).
- **Bài học F-282-T8-1 áp dụng:** KHÔNG suite nào launch trước DECODE GO — cả 4 suite chạy sau GO/harness/O8 (§9). Fixture rebuild sau GO exit=0 (09:29:28–09:30:05Z). Vite lock ticket `t8-round283`.
- Reboot giữa cửa làm kit lệch boot kỳ vọng (fbb07eeb) so với boot sống (0fdc00b1): harness/O8/bootcheck launch với env override `T8_EXPECT_BOOT/BTIME` trỏ boot sống, không sửa file kit trong cửa.

## §4. POSTBOOT — boot lạnh lúc mở, replay xong trên boot mới

- **Selfcheck 08:37:28Z (boot fbb07eeb +2,5 phút):** 0/6 lib, gst-inspect VẮNG, plugin dir 0, dpkg **2 dòng**, cache 0, lists 5 — boot lạnh, replay chưa chạy.
- **Selfcheck sau GO 09:29:21Z (boot 0fdc00b1):** **6/6 lib CO**, gst-inspect **1624**, plugin dir 269, libgst* 79, dpkg **1569 dòng**, cache 180, lists 37 — replay đã xong trên boot mới. O8 gate poll-PASS thật (không cần route harness-6/6 như 282).
- **Selfcheck sau O8/suite 10:18:42Z:** không đổi (6/6, inspect 1624, plugin 269, dpkg 1569). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5 exit=0 (09:30:07–09:47:49Z)

### §5.0 Driver — launch sau GO

- **Launch 09:30:07Z** (gate-check PASS ngay trước, `|| exit 1`). DECODE GO 09:28:07Z (driver-283 log: S1 08:44:02Z, driver đặt marker 08:47:14Z, long OK 08:52:55Z, reboot 09:01:13Z, resume 09:02:20Z, a OK 09:11:10Z, b OK 09:17:27Z, c OK 09:23:04Z, d OK + GO 09:28:07Z).
- Src lúc chạy: preview.tsx **`e6ebd44b`** (không đổi từ 281/282), styles.css `6252a9a3` không đổi, stabilizePreview.ts (src/lib/) md5 `c92e6281` lúc mở đợt → `6f9c5401` lúc nộp (mtime 09:42:33Z, đổi giữa chromium 85m4/86n2; harness serve vite dev src trực tiếp). Summary `smoke/run-webkit-summary.txt`.

### §5.1 WebKit 84l10 — PASS (E4 PASS; W2 PASS) — exit=0 end 09:35:50Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 1→2, 2→3) — **không +2**.
- **W2 PASS** (playhead cuối=30, restart tự nhiên Δ=0, errors=0). **E4 PASS** (restartEndedVideo 3→3 sau 3 s, ct cuối=4, ended=true).

### §5.2 WebKit 85m4 — PASS (P2 PASS, W7 không tái hiện; P5 5 mẫu) — exit=0 end 09:39:33Z

- P1 PASS extraEvents=[]; **P2 PASS** — reset xong 1385 ms, extraEvents=[] (**W7 không tái hiện**); P3 PASS 0 restart; P4-lần1/2/3 PASS delta +1 cả ba — **không +2**; **P5 PASS — seek kẹt dài nhất 5 mẫu (~1,0 s), extraEvents=[]**.

### §5.3 Chromium 84l10 — PASS (E4 PASS; W1 delta +1, baseline nhảy) — exit=0 end 09:41:00Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 2→3, 4→5), errors=0 — **không delta +2 ở W1**.
- W2 PASS (30, Δ=0); **E4 PASS** (6→6, ct=4).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu) — exit=0 end 09:43:29Z

- P1 PASS, P2 PASS (reset 584 ms, extraEvents=[]), P3 PASS; P4-lần1/2/3 delta +1 cả ba — **không +2** (khác 282: P4-lần3 +2); **P5 PASS 0 mẫu extraEvents=[]**.

### §5.5 Chromium 86n2 — PASS — exit=0 end 09:47:49Z

- P3 PASS; P4-lần1/2/3 delta +1 cả ba — **không +2** (khác 282: P4-lần1 +2); P5 PASS 0 mẫu; P6 chờ (HB128 P6-wait tới elapsed 90 s, playhead=30, ct=29,856, paused=true) — không restart dư ghi nhận.

## §6. O8 — FULL PASS 3/3 (09:49:27–09:52:42Z)

- Driver start 09:49:27Z (gate-check PASS ngay trước `|| exit 1`, preview.tsx `e6ebd44b`, lock acquire sạch). O8-GATE poll 1 PASS ngay: `postboot=1 (round283-t56/t5-postboot-poll0-0fdc00b1.log poll-PASS) gst_so=269 gst_deb=269 inspect=1624 dpkg=1569`.
- **WebKit att1 exit=0, 21/21** (09:49:29–09:50:31Z; JSON 10.253 B), **att2 exit=0, 21/21** (09:50:31–09:51:40Z; JSON 10.253 B), **chromium exit=0, 21/21** (09:51:40–09:52:41Z; JSON 12.609 B). O8 DONE webkit1=0 webkit2=0 chromium=0; phase-gate O8 8 kiểm / 0 hold / 0 mid-window.
- Đề xuất O8 **19 → 20** — FULL PASS trọn cả hai engine, không att timeout như 282.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 28 theo thước P5.** wk P5 5 mẫu PASS, cr P5 0 mẫu, extraEvents=[] cả hai; không W7.
- **86n2-clean: 26 → 27 (đề xuất).** Chromium 86n2 exit=0; P4 delta +1 cả ba (không caveat +2 như 282).
- **84l10-clean: 12 → 13 (đề xuất).** E4 PASS webkit + chromium; W2 PASS cả hai; F-268 không tái hiện ở bất kỳ pha nào.

## §8. Bundle + src — bundle DXaPSjKo giữ nguyên; preview không đổi

- **Bundle dist/: `apps/web/dist/assets/index-DXaPSjKo.js`** 1.863.178 B, md5 `d756f41b` (mtime 08:41:31Z — rebuild trong đợt cho cùng hash/size như 282). Harness không serve bundle (vite dev src); O8 serve src hiện tại.
- **Src drift:** preview.tsx `e6ebd44b` không đổi; styles.css `6252a9a3` không đổi; stabilizePreview.ts `c92e6281` → `6f9c5401` (mtime 09:42:33Z, đổi giữa harness — verdict gắn với src như đã serve từng pha). T8 không rebuild bundle.

## §9. Suite kiểm kit — chạy SAU GO (bài học F-282-T8-1)

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=0fdc00b1) |
| test-o8gate-glob | **9/9** |
| test-fail-loud | **50/0/0** |
| test-bootcheck-waiter | lần 1 treo ở G1 (fake POSTBOOT fbb07eeb vs waiter prefix boot sống 0fdc00b1 sau reboot — W2/C2 FAIL do kit lệch boot, đã kill ~10:02Z trong cửa W1, 0 ghi kit trong cửa); rerun sau W1 với env override: **W1/W2/W3/C1/C2/G1–G5 PASS**, G6 treo do xung đột env prefix (fake poll 0fdc00b1 vs prefix fbb07eeb) — kiểm tay G6 GATE-MET exit=0, H1 gate-check PASS, M1a/M1b PASS. Tổng thực chất 13/13 khối PASS, nhưng suite không chạy trọn một lượt — ghi trung thực, không gọi 16/16. |

- RAM sampler harness: `smoke/ram-283t8-webkit.log` 38 dòng, avail min **590 MB**.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~10:19Z) đã có LIMITS + .done P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T9 trên đĩa (T4 chưa). Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE-283: S1 lên **08:44:02Z** (cả hai đường), driver-283 đặt marker 08:47:14Z, long OK 08:52:55Z, **reboot 09:01:13Z giữa cửa** (fbb07eeb → 0fdc00b1), resume 09:02:20Z, a OK 09:11:10Z, b OK 09:17:27Z, c OK 09:23:04Z, d OK + **GO 09:28:07Z**. T8 không launch suite/harness/O8 trước GO; kit dựng 08:37Z trước S1; selfcheck 08:37:28Z trước S1. **0 ghi của T8 trong cửa DECODE.**
- **W1:** cửa W1 thật 10:01:32Z–~10:12Z (marker cả ba đường; T8 kiểm thấy lúc gate-check pre-bootcheck-rerun 10:02:39Z FAIL đúng luật, không ghi). Suite bootcheck lần 1 đang treo ở G1 khi W1 mở — kiểm find mtime: **0 file kit T8 đổi trong cửa W1**; suite bị kill ~10:02Z (kill không phải ghi). Rerun chỉ sau khi W1 xuống (gate-check PASS 10:13:51Z+). Mọi launch/ghi đều có gate-check `|| exit 1` ngay trước: pre-kit, pre-selfcheck, post-go, pre-fixtures, pre-harness, pre-o8, pre-suites, pre-bootcheck-rerun (FAIL trong W1 → dừng), pre-g6h1m1, pre-limits — phase-gate harness 17/0/0, O8 8/0/0.

## §12. Bảng nộp đợt 283

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND283_T8_LIMITS.md` | viết ~10:19Z, gate-check PASS ngay trước khi ghi |
| 2. `.done` | `docs/PHASE9_ROUND283_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round283-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo harness/O8: **0fdc00b1** toàn bộ; kiểm lại trước `.done`.
- Harness: **5/5 exit=0**. O8: **FULL PASS 3/3 (21/21 ×3)**. Chuỗi đề xuất: O8 **19 → 20**; 84l10-clean **12 → 13**; 86n2-clean **26 → 27**; stall 85m4 **sạch đợt 28**. **F-268-T8-3 KHÔNG tái hiện 0/15; P2 W7 KHÔNG tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND283_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round283-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **Reboot giữa cửa DECODE** (09:01:13Z, fbb07eeb → 0fdc00b1): driver-283 resume a/b/c/d, GO 09:28:07Z. Kit T8 lệch boot kỳ vọng — env override `T8_EXPECT_BOOT/BTIME` cho harness/O8/bootcheck; fake POSTBOOT trong bootcheck suite vẫn mang boot cũ nên G1/G6 treo khi prefix không khớp — bài học: suite fake phải lấy boot sống, không hard-code boot lúc dựng kit.
- **F-268-T8-3 (cũ): KHÔNG TÁI HIỆN Ở ĐỢT 283 — 0/15 delta +2**, đợt sạch đầu sau 2 đợt liên tiếp 2/15. Chưa đóng hẳn; cần thêm đợt sạch nữa mới cân nhắc đóng.
- **P2 W7 không tái hiện** (webkit 85m4 P2 extraEvents=[]) — 4 đợt sạch liên tiếp sau tái hiện 279.
- **O8 att1 không timeout** (khác 282 exit 124) — FULL PASS 3/3, đề xuất O8 19 → 20.
- **F-282-T8-1 không lặp lại:** suite chỉ launch sau GO; 0 ghi trong cửa DECODE và cửa W1 (kiểm mtime trực tiếp).
- **POSTBOOT:** boot lạnh lúc mở (dpkg 2), replay xong trên boot mới sau reboot (dpkg 1569, inspect 1624, 6/6 lib) — O8 gate poll-PASS thật.
- **Src đổi trong đợt:** stabilize đổi 09:42:33Z giữa harness, bundle DXaPSjKo giữ nguyên hash, preview giữ nguyên — verdict gắn với src hiện tại.
