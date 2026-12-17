# PHASE9 ROUND 281 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot sống 7b3f9312 (btime 1797045106 = 03:11:46Z 12/12; khả năng #274 sau reboot giữa DECODE, parent phán số). O8 FULL PASS 3/3 21/21 (webkit att1+att2 + chromium, gate poll-PASS route (iii) ngay poll 1). P2 W7 KHÔNG tái hiện (webkit 85m4 P2 PASS extraEvents=[]). F-268-T8-3 TÁI HIỆN 2 lần delta +2 (chromium 84l10 W1-lần1 + W1-lần3) sau 1 đợt sạch 280 — KHÔNG đóng hẳn, tiếp tục theo dõi. Đề xuất O8 18 → 19, 84l10-clean 10 → 11, 86n2-clean 24 → 25, stall 85m4 sạch đợt 26.**
> Đợt mở 02:35:51Z 12/12/2026 (09:35:51 +07); FREEZE ~04:35:51Z; hạn cứng 05:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~03:44Z).

## §1. Verdict — ĐO MỚI 281 (parent quyết FINAL ở §14.2-281)

- **Harness 5/5 exit=0** (launch 03:21:55Z sau DECODE GO 03:19:57Z; ALL DONE 03:38:28Z): webkit 84l10=0 (E4 PASS, W2 INCONCLUSIVE — xem §5.1), webkit 85m4=0 (P2 PASS — **W7 không tái hiện**; P5 5 mẫu PASS), chromium 84l10=0 (E4 PASS; **W1 delta +2 hai lần**), chromium 85m4=0 (P5 0 mẫu), chromium 86n2=0 (P6 chờ 90 s không restart dư). `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags.
- **O8 FULL PASS 3/3:** gate PASS poll 1 (03:40:00Z, poll-PASS route (iii) `round281-t56/t5-postboot-poll0-7b3f9312.log`, gst_so=269, inspect=1624, dpkg=1569); webkit att1 exit=0 21/21 (03:40:00–03:41:12Z), att2 exit=0 21/21 (03:41:12–03:42:26Z), chromium exit=0 21/21 (03:42:26–03:43:31Z). O8 DONE webkit1=0 webkit2=0 chromium=0; phase-gate O8 8/0/0.
- **F-268-T8-3 — TÁI HIỆN 2 lần:** 2/15 lần đo delta +2, cả hai ở chromium 84l10 W1 (lần1 0→2 ct=2,064; lần3 3→5 ct=2,546; hạ-cánh-về-target=true, errors=0, script PASS kèm nhãn artifact test). 13 lần còn lại +1. Sau đợt 280 sạch 0/15 (đợt đầu sạch sau 5 đợt tái hiện 275–279), đợt 281 tái hiện lại — mẫu gián đoạn, **KHÔNG đóng hẳn**, tiếp tục theo dõi theo (q)-280.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện:** webkit 85m4 P2 PASS, reset xong 1397 ms, extraEvents=[] (279 tái hiện, 280 + 281 sạch — tiếp tục theo dõi).
- **Đề xuất chuỗi (parent quyết):** O8 **18 → 19** (FULL PASS 3/3); 84l10-clean **10 → 11** (E4 PASS cả hai engine; ghi rõ W2 webkit INCONCLUSIVE đợt này); 86n2-clean **24 → 25** (chromium 86n2 exit=0, P6 không restart dư); stall 85m4 **sạch đợt thứ 26** theo thước P5 (wk 5 mẫu ~1,0 s PASS extraEvents=[]; cr 0 mẫu extraEvents=[]).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-280 (aggregate-280 47.391 B / `b9d99d1a`, ĐỢT KHÔNG SẠCH, chuỗi sạch dừng #52)

- Đợt 280: r280 = 14/33/33/30; 204–280 = 986/3.731/3.471/3.424. O8 17 → 18 FULL PASS 3/3; 84l10-clean 9 → 10; 86n2-clean 23 → 24; stall 85m4 sạch đợt 25. DECODE GIỮ 302 (0 F); W1 1 vi phạm F-280-P2-1, chuỗi 0-vi-phạm 1 → 0. OUTAGE #36. Bundle DtJ4oPfW.
- Bàn giao (q)-280 cho T8-281: "harness/O8 (F-268-T8-3 + P2 W7 không tái hiện đợt 280 — tiếp tục theo dõi, không đóng hẳn)". Boot khi đợt mở là **af33f0dc** (btime 1797042906 = 02:35:06Z, khả năng #273/reboot #92 — parent phán số); **reboot giữa DECODE 03:11:46Z → 7b3f9312** (btime 1797045106, khả năng #274) trước khi harness launch — harness + O8 chạy trọn trên boot mới, không phải rerun pha nào (xem §3).

## §3. Boot / reboot giữa DECODE — kit dựng trước S1, sửa boot sau GO

- Kit `round281-t8/` dựng từ round280-t8 bằng `build-kit-281t8.py` (chỉ copy script; sed 280→281, boot af33f0dc/btime 1797042906; waiter deadline 05:35; O8 driver GIỮ glob cũ + BỔ SUNG round281-t56/t5 lên đầu cả 2 danh sách; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round280-t8/280t8/5621a351). Build xong ~02:37Z, trước S1 (02:44:34Z), gate-check PASS ngay trước (kiểm marker 2 lần thủ công cùng đường với gate-check, vì kit chưa tồn tại lúc kiểm đầu).
- **Reboot 03:11:46Z giữa DECODE** (driver-281: normal-c OK ghi 03:12:05Z, marker đặt lại 03:13:05Z "resume pass d sau reboot, boot 7b3f9312", normal-d resume xong + GO 03:19:57Z). Harness chưa launch nên không pha nào bị giết; sau GO, T8 sửa chuỗi boot/btime trong kit scripts af33f0dc/1797042906 → 7b3f9312/1797045106 (gate-check PASS ngay trước, bash -n lại OK, 0 sót boot cũ trong .sh) rồi mới launch — đúng luật reboot giữa pha thì đo trọn trên boot sống, ghi rõ.
- Fixture rebuild sau GO **4/4 VERIFY-OK** (hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549). Vite lock ticket `t8-round281`; claim :199 theo boot (claim-t8-281-7b3f9312).

## §4. POSTBOOT — hai boot: af33 replay xong trong ~9 phút; 7b3f lạnh lúc GO, replay xong trong harness

- **af33f0dc selfcheck 02:37:40Z (boot +2 phút):** 6/6 lib CO, gst-inspect VẮNG, plugin dir 32, dpkg 462 dòng, cache 50, lists 37 — replay đang chạy. Replay-watch T56: dpkg 1569 + gst_sys 269 lúc 02:44:19Z — replay xong trước/trong đầu DECODE.
- **7b3f9312 selfcheck sau GO 03:20:39Z:** **0/6 lib**, gst-inspect VẮNG, plugin dir 0, dpkg **2 dòng**, cache 180, lists 3 — boot lạnh, replay chưa chạy (cùng mẫu #270 đợt 279 lúc đầu). Harness vẫn launch theo tiền lệ 279 run 2 (webkit dùng debroot GST).
- **7b3f9312 selfcheck sau O8 03:44:26Z:** **6/6 lib CO**, gst-inspect có (1624 dòng), plugin dir hệ thống 269, dpkg **1569 dòng**, cache 180, lists 37 — replay đã chạy xong trong lúc harness đo. Poll-PASS `round281-t56/t5-postboot-poll0-7b3f9312.log` (birth 03:33:45Z): "KET LUAN: DU DIEU KIEN chay WebKit" (269 plugin hệ thống, đủ isomp4+libav, đủ 13 package). O8 gate dùng chính file này route (iii) poll 1. Verdict POSTBOOT thuộc T56/T5/parent. (File selfcheck 7b3f bị ghi đè bởi lần đo sau; số lạnh 03:20 ghi ở trên từ stdout trực tiếp.)

## §5. Harness — 5/5 exit=0 (03:21:55–03:38:28Z)

### §5.0 Driver — launch sau GO

- **Launch 03:21:55Z** (gate-check PASS 03:21:55Z, `|| exit 1`). DECODE GO 03:19:57Z (driver-281: marker S1 02:44:34Z, driver đặt marker 02:47:41Z, long OK 02:52:56Z, normal-a 03:00:01Z, b 03:05:33Z, c 03:12:05Z, reboot 03:11:46Z giữa c/d, marker đặt lại 03:13:05Z, d resume OK + GO 03:19:57Z). Marker W1 không xuất hiện trong các lần T8 kiểm.
- Src lúc chạy: preview.tsx **`e6ebd44b`** (đổi từ `3bff56a0` của 280, mtime 02:40:25Z, giữ nguyên qua harness/O8), styles.css `6252a9a3` không đổi, stabilizePreview.ts (src/lib/) md5 `14a0cc02` lúc nộp, mtime 03:36:50Z (đổi giữa chromium 86n2; harness serve vite dev src trực tiếp). Summary `smoke/run-webkit-summary.txt` md5 `18eca74e`.

### §5.1 WebKit 84l10 — PASS (E4 PASS; W2 INCONCLUSIVE) — exit=0 end 03:25:43Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 1→2, 2→3), hạ-cánh-về-target=true, errors=0 — **không +2**.
- **W2 INCONCLUSIVE** (playhead cuối=29,3, tới cuối=false, restart tự nhiên Δ=0, errors=0) — khác 280 W2 PASS (30, Δ=0); script vẫn KHÔNG FAIL. **E4 PASS** (restartEndedVideo 3→3 sau 3 s, ct cuối=3,133).

### §5.2 WebKit 85m4 — PASS (P2 PASS, W7 không tái hiện; P5 5 mẫu) — exit=0 end 03:29:37Z

- P1 PASS extraEvents=[]; **P2 PASS** — reset xong 1397 ms, extraEvents=[] (**W7 không tái hiện**); P3 PASS 0 restart; P4-lần1/2/3 PASS delta +1 cả ba — **không +2**; **P5 PASS — seek kẹt dài nhất 5 mẫu (~1,0 s), extraEvents=[]**.

### §5.3 Chromium 84l10 — PASS (E4 PASS; F-268-T8-3 tái hiện 2 lần) — exit=0 end 03:31:16Z

- **W1-lần1 delta +2** (0→2, ct=2,064) và **W1-lần3 delta +2** (3→5, ct=2,546), W1-lần2 +1 (2→3); cả ba hạ-cánh-về-target=true, errors=0, script PASS kèm nhãn "artifact test". Đây là **F-268-T8-3 tái hiện 2 lần** theo thước delta chính thức (khác 280 baseline nhảy nhưng delta từng lần +1).
- W2 PASS (29,967, Δ=0); **E4 PASS** (5→5, ct=3,905).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu) — exit=0 end 03:34:08Z

- P1 PASS, P2 PASS (reset 703 ms, extraEvents=[]), P3 PASS; P4-lần1/2/3 PASS delta +1 cả ba — **không +2**; **P5 PASS 0 mẫu extraEvents=[]**.

### §5.5 Chromium 86n2 — PASS — exit=0 end 03:38:27Z

- P3 PASS; P4-lần1/2/3 PASS delta +1 cả ba — **không +2**; P5 PASS 0 mẫu; P6 chờ 90 s (HB128 P6-wait tới elapsed 95 s, playhead=ct=30, paused=true) và pha exit=0 — không restart dư ghi nhận.

## §6. O8 — FULL PASS 3/3 21/21 (03:39:58–03:43:32Z)

- Driver start 03:39:58Z (gate-check PASS ngay trước `|| exit 1`, preview.tsx `e6ebd44b`, lock acquire sạch). O8-GATE poll 1 PASS ngay: `postboot=1 (round281-t56/t5-postboot-poll0-7b3f9312.log (poll-PASS, (iii))) gst_so=269 gst_deb=269 inspect=1624 dpkg=1569`.
- **WebKit att1 exit=0, 21/21 pass, 0 fail, 0 note** (03:40:00–03:41:12Z; JSON 10.253 B giữ riêng). **WebKit att2 exit=0, 21/21** (03:41:12–03:42:26Z; JSON 10.253 B). **Chromium exit=0, 21/21** (03:42:26–03:43:31Z; JSON 12.618 B). O8 DONE webkit1=0 webkit2=0 chromium=0; phase-gate O8 8 kiểm / 0 hold / 0 mid-window.
- FULL PASS thứ hai liên tiếp (280 + 281). Đề xuất **O8 18 → 19**, parent phán. T56 cross-check đợt này T8 chưa kiểm lúc viết.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 26 theo thước P5.** wk P5 5 mẫu PASS, cr P5 0 mẫu, extraEvents=[] cả hai; không W7.
- **86n2-clean: 24 → 25 (đề xuất).** Chromium 86n2 exit=0.
- **84l10-clean: 10 → 11 (đề xuất).** E4 PASS webkit + chromium; caveat ghi rõ: W2 webkit INCONCLUSIVE (29,3) và F-268-T8-3 tái hiện 2 lần ở chromium W1 — parent phán chuỗi có giữ nghĩa hay không.

## §8. Bundle + src — bundle DtJ4oPfW giữ nguyên; preview đổi trong đợt

- **Bundle dist/: `apps/web/dist/assets/index-DtJ4oPfW.js`** 1.863.147 B, md5 `9f3ebdd6`, mtime 02:39:24Z — cùng bundle 280 (rebuild trong đợt, cùng hash). Harness không serve bundle (vite dev src); O8 serve src hiện tại.
- **Src drift:** preview.tsx `3bff56a0` (280) → **`e6ebd44b`** (mtime 02:40:25Z, giữ nguyên qua harness/O8); styles.css `6252a9a3` không đổi; stabilizePreview.ts md5 `14a0cc02` lúc nộp, mtime 03:36:50Z (đổi giữa chromium 86n2 — verdict harness gắn với src như đã serve từng pha). T8 không rebuild bundle.

## §9. Suite kiểm kit — 4/4 trước S1, stdout ra /tmp

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (02:37:49–02:41:50Z, boot test=af33f0dc — chạy ĐẦU TIÊN theo bài học 280, xong trước S1) |
| test-o8gate-glob | **9/9** (02:41:58Z–) |
| test-fail-loud | **48/0/0** |
| test-bootcheck-waiter | **16/16** (xong 02:43:24Z, trước S1 02:44:34Z) |

- RAM sampler harness: `smoke/ram-281t8-webkit.log` 35 dòng, avail min **700 MB**.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~03:44Z) đã có LIMITS + .done P3, T01, T1, T2, T5, T7 trên đĩa. Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — 0 F tự khai

- DECODE-281: marker S1 lên **02:44:34Z** (cả hai đường, birth/mtime kiểm trực tiếp), driver-281 đặt marker 02:47:41Z, long OK 02:52:56Z, normal-a OK 03:00:01Z, b OK 03:05:33Z, c OK 03:12:05Z, **reboot 03:11:46Z giữa c/d**, marker đặt lại 03:13:05Z, d resume OK + **GO 03:19:57Z**. T8 xác minh GO bằng driver log thật + marker vắng + gate-check PASS trước mọi ghi/launch sau đó.
- **0 file kit ghi trong cửa DECODE:** `find round281-t8 -newermt 02:44:34Z ! -newermt 03:19:57Z` rỗng (kiểm sau O8). Suite 4/4 xong 02:43:24Z, trước S1 — không còn suite xuyên S1 như 280.
- **W1:** marker W1 không xuất hiện trong mọi lần T8 kiểm (gate-check trước mọi launch/ghi: pre-kit thủ công 2 lần, pre-selfcheck, pre-waiter-glob, pre-suites, post-go, pre-reboot-kit-fix, post-go-selfcheck, pre-fixtures, pre-harness, pre-harness-launch, pre-o8, post-o8-selfcheck, pre-limits — đều PASS 2/2 với `|| exit 1` thật; phase-gate harness 17/0/0, O8 8/0/0).

## §12. Bảng nộp đợt 281

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND281_T8_LIMITS.md` | viết ~03:44Z, gate-check PASS ngay trước khi ghi |
| 2. `.done` | `docs/PHASE9_ROUND281_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round281-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo harness/O8: **7b3f9312** (khả năng #274) toàn bộ; kiểm lại trước `.done`.
- Harness: **5/5 exit=0**. O8: **FULL PASS 3/3 21/21**. Chuỗi đề xuất: O8 **18 → 19**; 84l10-clean **10 → 11**; 86n2-clean **24 → 25**; stall 85m4 **sạch đợt 26**. **F-268-T8-3 TÁI HIỆN 2/15; P2 W7 KHÔNG tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND281_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round281-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-268-T8-3 (cũ): TÁI HIỆN Ở ĐỢT 281 — 2/15 lần đo delta +2** (chromium 84l10 W1-lần1 + lần3), ngay sau đợt 280 sạch 0/15. Mẫu gián đoạn như W7 (sạch dài rồi tái hiện); đề xuất tiếp tục theo dõi, không đóng hẳn.
- **P2 W7 không tái hiện** (webkit 85m4 P2 extraEvents=[]) — 2 đợt sạch liên tiếp sau tái hiện 279; tiếp tục theo dõi cùng F-268-T8-3.
- **Reboot giữa DECODE, không giữa harness:** af33f0dc → 7b3f9312 lúc 03:11:46Z, driver P3 resume pass d, GO 03:19:57Z. Kit sửa boot sau GO, harness/O8 đo trọn trên boot mới — không rerun, không caveat tiền-reboot cho stall.
- **POSTBOOT hai boot:** af33 replay xong ~02:44Z (dpkg 1569); 7b3f lạnh lúc GO (0/6, dpkg 2) rồi replay xong trong harness (poll-PASS 03:33:45Z, dpkg 1569) — O8 gate poll 1 PASS route (iii), không cần route thay thế F-245-T8-1 dù harness 5/5 cũng thỏa.
- **W2 webkit INCONCLUSIVE** (playhead 29,3/30, Δ=0) — lần đầu ghi nhận gần đây (280 PASS 30); E4 vẫn PASS, pha exit=0. Ghi caveat cho 84l10-clean, parent phán.
- **Src đổi trong đợt:** preview `e6ebd44b`, stabilize đổi 03:36:50Z giữa chromium 86n2, bundle DtJ4oPfW giữ nguyên — verdict gắn với src hiện tại.
