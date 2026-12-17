# PHASE9 ROUND 280 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot sống #271 (5621a351, btime 1797032105 = 23:35:05Z 11/12; khả năng reboot #90, parent phán số). O8 FULL PASS 3/3 21/21 (webkit att1+att2 + chromium, gate poll-PASS route (iii) ngay poll 1). P2 W7 KHÔNG tái hiện (webkit 85m4 P2 PASS extraEvents=[]). F-268-T8-3 KHÔNG tái hiện đợt này — 0 lần delta +2 trong 15 lần đo (đợt đầu sạch sau 5 đợt liên tiếp tái hiện 275–279; KHÔNG đóng hẳn, tiếp tục theo dõi theo (q)-279). Đề xuất O8 17 → 18, 84l10-clean 9 → 10, 86n2-clean 23 → 24, stall 85m4 sạch đợt 25.**
> Đợt mở 23:35:51Z 11/12/2026 (06:35:51 +07 12/12); FREEZE ~01:35:51Z; hạn cứng 02:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~00:38Z).

## §1. Verdict — ĐO MỚI 280 (parent quyết FINAL ở §14.2-280)

- **Harness 5/5 exit=0** (launch 00:18:18Z sau DECODE GO 00:15:40Z; ALL DONE 00:34:03Z): webkit 84l10=0 (E4 PASS), webkit 85m4=0 (P2 PASS — **W7 không tái hiện**; P5 5 mẫu PASS), chromium 84l10=0 (E4 PASS), chromium 85m4=0 (P5 0 mẫu), chromium 86n2=0 (P6 chờ 90 s không restart dư). `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags.
- **O8 FULL PASS 3/3:** gate PASS poll 1 (00:34:20Z, postboot poll-PASS route (iii) `round280-t56/t5-postboot-poll0-5621a351.log`, gst_so=269, inspect=1624, dpkg=1569); webkit att1 exit=0 21/21 (00:34:20–00:35:54Z), att2 exit=0 21/21 (00:35:54–00:36:58Z), chromium exit=0 21/21 (00:36:58–00:38:09Z). O8 DONE webkit1=0 webkit2=0 chromium=0; phase-gate O8 8/0/0. Câu hỏi load project mẫu WebKit (kẹt ở 278, NOT RUN 279) **đã đo lại: PASS cả hai attempt** trên boot có POSTBOOT đầy đủ.
- **F-268-T8-3 — KHÔNG tái hiện:** 0/15 lần đo delta +2 (webkit W1 ×3 + P4 ×3, chromium W1 ×3 + P4 85m4 ×3 + P4 86n2 ×3 — tất cả +1, hạ-cánh-về-target=true, errors=0). Đợt đầu không tái hiện sau 5 đợt liên tiếp (275: 1, 276: 2, 277: 2, 278: 1, 279: 2). Đề xuất: **KHÔNG đóng hẳn** (một đợt sạch chưa đủ; (q)-279 giao tiếp tục theo dõi).
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện:** webkit 85m4 P2 PASS, reset xong 1180 ms, extraEvents=[] (279 tái hiện sau 6 đợt sạch; 280 sạch lại — mẫu gián đoạn, tiếp tục theo dõi).
- **Đề xuất chuỗi (parent quyết):** O8 **17 → 18** (FULL PASS 3/3); 84l10-clean **9 → 10** (E4 PASS cả hai engine); 86n2-clean **23 → 24** (chromium 86n2 exit=0, P6 không restart dư); stall 85m4 **sạch đợt thứ 25** theo thước P5 (wk 5 mẫu ~1,0 s PASS extraEvents=[]; cr 0 mẫu extraEvents=[]; không caveat tiền-reboot đợt này).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-279 (aggregate-279 47.362 B / `dbf31c97`, ĐỢT KHÔNG SẠCH, chuỗi sạch dừng #52)

- Đợt 279: r279 = 14/33/33/30; 204–279 = 972/3.698/3.441/3.394. O8 GIỮ 17 (NOT RUN cả hai lane, gate POSTBOOT #270 không đạt); 84l10-clean 8 → 9; 86n2-clean 22 → 23; stall 85m4 sạch đợt 24 kèm caveat run 1. DECODE GIỮ 302 (0 F); W1 0 cửa, chuỗi 0-vi-phạm GIỮ 1. OUTAGE #35 (tổng 35). Bundle CALLX-R9; preview.tsx `27b6205a`.
- Bàn giao (q)-279 cho T8-280: "harness/O8 trên boot sống (POSTBOOT #270 stall — kiểm POSTBOOT trước; P2 W7 tái hiện, F-268-T8-3 tái hiện 2 lần — tiếp tục theo dõi, không đóng hẳn)". Boot khi đợt mở là **5621a351** (btime 1797032105 = 23:35:05Z 11/12, khả năng #271/reboot #90 — parent/T2/T56 phán số; #270 991811fd đã chết). Không reboot giữa đợt tính tới lúc nộp.

## §3. Boot sống — kit dựng trước S1

- Kit `round280-t8/` dựng từ round279-t8 bằng `build-kit-280t8.py` (chỉ copy script; sed 279→280, boot 5621a351/btime 1797032105; waiter deadline 02:35; O8 driver GIỮ glob cũ + BỔ SUNG round280-t56/t5 lên đầu cả 2 danh sách; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round279-t8/279t8/1fec3d06). Build xong ~23:38Z, trước S1 (23:44:14Z), gate-check PASS ngay trước (kiểm marker 2 lần thủ công cùng đường với gate-check, vì kit chưa tồn tại lúc kiểm đầu).
- Fixture rebuild sau GO **4/4 VERIFY-OK** (hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549). Vite lock ticket `t8-round280`; claim :199 theo boot (claim-t8-280-5621a351).

## §4. POSTBOOT — boot sống PASS (replay xong trong DECODE)

- **Selfcheck đầu đợt 23:38:21Z (boot +3 phút):** 6/6 lib CO nhưng gst-inspect VẮNG, plugin dir 32, dpkg 548 dòng, cache 58, lists 37 — replay đang chạy dở.
- **Selfcheck sau GO 00:16:55Z:** **6/6 lib CO**, gst-inspect có (1624 dòng), plugin dir hệ thống 269, dpkg **1569 dòng**, cache 180, lists 37 — replay đã chạy xong trong lúc DECODE đo (cùng mẫu #269 đợt 279, trái ngược #270 stall).
- Poll-PASS `round280-t56/t5-postboot-poll0-5621a351.log`: "KET LUAN: DU DIEU KIEN chay WebKit" (269 plugin hệ thống, đủ isomp4+libav, đủ 13 package). O8 gate dùng chính file này route (iii) poll 1. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5 exit=0 (00:18:18–00:34:03Z)

### §5.0 Driver — launch sau GO

- **Launch 00:18:18Z** (gate-check PASS 00:18:17Z, `|| exit 1`). DECODE GO 00:15:40Z (driver-280: marker 23:47:14Z, long OK 23:52:10Z, normal-a 23:58:49Z, b 00:03:40Z, c 00:09:18Z, d 00:15:40Z, 5/5 OK att1). Marker W1 không xuất hiện trong các lần T8 kiểm.
- Src lúc chạy: preview.tsx **`3bff56a0`** (đổi từ `27b6205a` của 279, mtime 23:41:58Z, giữ nguyên qua harness/O8), styles.css `6252a9a3` không đổi, stabilizePreview.ts đổi trong đợt (mtime 00:31:33Z, md5 `a93b6507` lúc nộp — lane khác sửa giữa chromium 86n2; harness serve vite dev src trực tiếp). Summary `smoke/run-webkit-summary.txt` md5 `04558dfe`.

### §5.1 WebKit 84l10 — PASS (E4 PASS; W1 +1 cả ba) — exit=0 end 00:21:52Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 1→2, 2→3), hạ-cánh-về-target=true, errors=0 — **không +2**.
- W2 PASS (playhead cuối=30, restart tự nhiên Δ=0), **E4 PASS** (restartEndedVideo 3→3 sau 3 s, ct cuối=4, ended=true).

### §5.2 WebKit 85m4 — PASS (P2 PASS, W7 không tái hiện; P5 5 mẫu) — exit=0 end 00:25:35Z

- P1 PASS extraEvents=[]; **P2 PASS** — reset xong 1180 ms, extraEvents=[] (**W7 không tái hiện**); P3 PASS 0 restart; P4-lần1/2/3 PASS delta +1 cả ba — **không +2**; **P5 PASS — seek kẹt dài nhất 5 mẫu (~1,0 s), extraEvents=[]**.

### §5.3 Chromium 84l10 — PASS (E4 PASS) — exit=0 end 00:27:03Z

- W1 PASS delta +1 cả ba lần đo (0→1, 2→3, 4→5 — baseline nhảy +1 giữa các lần, ghi nhận như tiền lệ 279; delta từng lần đo vẫn +1, **không +2 chính thức**); W2 PASS (30, Δ=0); **E4 PASS** (6→6, ct=3,709).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu) — exit=0 end 00:29:42Z

- P1 PASS, P2 PASS (reset 706 ms, extraEvents=[]), P3 PASS; P4-lần1/2/3 PASS delta +1 cả ba — **không +2** (279 F-268-T8-3 ở đúng P4-lần1 pha này); **P5 PASS 0 mẫu extraEvents=[]**.

### §5.5 Chromium 86n2 — PASS — exit=0 end 00:34:03Z

- P3 PASS; P4-lần1/2/3 PASS delta +1 cả ba — **không +2** (279 F-268-T8-3 ở P4-lần3 pha này); P5 PASS 0 mẫu; P6 chờ 90 s (HB128 P6-wait tới elapsed 95 s, playhead=ct=30, paused=true) và pha exit=0 — không restart dư ghi nhận.

## §6. O8 — FULL PASS 3/3 21/21 (00:34:15–00:38:09Z)

- Driver start 00:34:15Z (gate-check PASS ngay trước `|| exit 1`, preview.tsx `3bff56a0`, lock acquire sạch). O8-GATE poll 1 PASS ngay: `postboot=1 (round280-t56/t5-postboot-poll0-5621a351.log (poll-PASS, (iii))) gst_so=269 gst_deb=269 inspect=1624 dpkg=1569`.
- **WebKit att1 exit=0, 21/21 pass, 0 fail, 0 note** (00:34:20–00:35:54Z; JSON 10.253 B giữ riêng). **WebKit att2 exit=0, 21/21** (00:35:54–00:36:58Z; JSON 10.254 B). **Chromium exit=0, 21/21** (00:36:58–00:38:09Z; JSON 12.609 B). O8 DONE webkit1=0 webkit2=0 chromium=0; phase-gate O8 8 kiểm / 0 hold / 0 mid-window.
- Đây là FULL PASS đầu tiên kể từ đợt 275 (276 owner 2/3, 277–278 owner không FULL, 279 NOT RUN). Đề xuất **O8 17 → 18**, parent phán. T56 cross-check đợt này T8 chưa kiểm lúc viết.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 25 theo thước P5.** wk P5 5 mẫu PASS, cr P5 0 mẫu, extraEvents=[] cả hai; không caveat tiền-reboot, không W7.
- **86n2-clean: 23 → 24 (đề xuất).** Chromium 86n2 exit=0.
- **84l10-clean: 9 → 10 (đề xuất).** E4 PASS webkit + chromium.

## §8. Bundle + src — bundle MỚI index-DtJ4oPfW.js; preview đổi, stabilize đổi giữa đợt

- **Bundle dist/: `apps/web/dist/assets/index-DtJ4oPfW.js`** 1.863.147 B, md5 `9f3ebdd6`, mtime 23:39:44Z — bundle mới trong đợt (CALLX-R9 không còn hiện tại). Harness không serve bundle (vite dev src); O8 serve src hiện tại.
- **Src drift:** preview.tsx `27b6205a` (279) → **`3bff56a0`** (mtime 23:41:58Z, giữ nguyên qua harness/O8); styles.css `6252a9a3` không đổi; stabilizePreview.ts md5 `a93b6507` lúc nộp, mtime 00:31:33Z (đổi giữa chromium 86n2 — verdict harness gắn với src như đã serve từng pha). T8 không rebuild bundle.

## §9. Suite kiểm kit — 4/4 trước S1, stdout ra /tmp

| Suite | Kết quả |
|---|---|
| test-o8gate-glob | **9/9** (23:38:31Z–) |
| test-fail-loud | **48/0/0** |
| test-bootcheck-waiter | **16/16** (xong 23:40:13Z) |
| test-waiter-glob | **21/0/0** (23:40:23–23:44:24Z, boot test=5621a351; S1 marker lên 23:44:14Z trong lúc suite đang chạy — stdout ra /tmp, kit 0 file ghi trong cửa, xem §11) |

- RAM sampler harness: `smoke/ram-280t8-webkit.log` 34 dòng, avail min **501 MB**.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~00:38Z) đã có LIMITS + .done P3, T01, T1, T2, T5, T7 trên đĩa. Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — 0 F tự khai

- DECODE-280: marker S1 lên **23:44:14Z** (cả hai đường, mtime kiểm trực tiếp), driver-280 đặt marker 23:47:14Z, long OK 23:52:10Z, normal-a OK 23:58:49Z, b OK 00:03:40Z, c OK 00:09:18Z, d OK + **GO 00:15:40Z** (5/5 OK att1). T8 xác minh GO bằng driver log thật + marker vắng + gate-check PASS trước mọi ghi/launch sau đó.
- **0 file kit ghi trong cửa DECODE:** `find round280-t8 -newermt 23:44:14Z ! -newermt 00:15:40Z` rỗng (kiểm sau GO). Suite waiter-glob chạy xuyên qua thời điểm S1 marker lên (23:40:23–23:44:24Z) nhưng stdout ra /tmp và không ghi file kit nào trong cửa — ghi rõ để parent/T4 đối chiếu (khác 279 suite xong ngay trước S1).
- **W1:** marker W1 không xuất hiện trong mọi lần T8 kiểm (gate-check trước mọi launch/ghi: pre-selfcheck, pre-suites, pre-failloud, pre-bootcheck, pre-waiter-glob, post-go, pre-fixtures, pre-harness, pre-o8, pre-limits — đều PASS 2/2 với `|| exit 1` thật; phase-gate harness 17/0/0, O8 8/0/0).

## §12. Bảng nộp đợt 280

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND280_T8_LIMITS.md` | viết ~00:38Z, gate-check PASS ngay trước khi ghi |
| 2. `.done` | `docs/PHASE9_ROUND280_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round280-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: **5621a351** (khả năng #271) toàn bộ harness + O8; kiểm lại trước `.done`.
- Harness: **5/5 exit=0**. O8: **FULL PASS 3/3 21/21**. Chuỗi đề xuất: O8 **17 → 18**; 84l10-clean **9 → 10**; 86n2-clean **23 → 24**; stall 85m4 **sạch đợt 25**. **F-268-T8-3 KHÔNG tái hiện (0/15); P2 W7 KHÔNG tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND280_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round280-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-268-T8-3 (cũ): KHÔNG TÁI HIỆN Ở ĐỢT 280 — 0/15 lần đo delta +2.** Đợt đầu sạch sau 5 đợt liên tiếp tái hiện (275–279). Một đợt sạch chưa đủ đóng hẳn (tiền lệ W7: 6 đợt sạch rồi tái hiện 279); đề xuất tiếp tục theo dõi, không đóng hẳn.
- **P2 W7 không tái hiện** (webkit 85m4 P2 extraEvents=[]) — mẫu gián đoạn sau tái hiện 279; tiếp tục theo dõi cùng F-268-T8-3.
- **O8 FULL PASS trở lại** khi POSTBOOT boot sống đầy đủ + harness 5/5: cả hai route gate đều mở (poll-PASS (iii) dùng thật; thay thế chuẩn F-245-T8-1 cũng thỏa vì harness 5/5). Bài học 279 giữ nguyên: một fail harness nhỏ trên boot lạnh vẫn có thể làm O8 NOT RUN.
- **POSTBOOT replay xong trong DECODE** (dpkg 548 → 1569, plugin 32 → 269) — cùng mẫu #269; boot sống này không stall như #270.
- **Suite waiter-glob xuyên S1:** suite bắt đầu trước S1, kết thúc 10 s sau marker lên; 0 file kit ghi trong cửa (stdout /tmp) — ghi rõ, parent/T4 phán caveat nếu cần. Đợt sau nên chạy waiter-glob sớm hơn hoặc bỏ qua khi sát S1.
- **Baseline nhảy:** chromium 84l10 W1 baseline nhảy +1 giữa các lần đo (0→1, 2→3, 4→5) — delta từng lần +1, script PASS, không tính +2 chính thức.
- **Src đổi trong đợt:** preview `3bff56a0`, stabilize đổi 00:31:33Z giữa chromium 86n2, bundle mới DtJ4oPfW — verdict gắn với src hiện tại.
