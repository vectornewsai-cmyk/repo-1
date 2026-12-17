# PHASE9 ROUND 279 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness run 1 trên #269 (1fec3d06) BỊ REBOOT GIẾT giữa webkit 85m4 (stall im lặng 127 s, diag-stall gọi 21:32:09Z; reboot 21:34:57Z → #270 991811fd). Harness run 2 trên #270: 4/5 exit=0 (webkit 85m4 exit=1 — P2 W7 TÁI HIỆN sau 6 đợt sạch; P5 stall vẫn sạch cả hai engine). O8 NOT RUN — gate không đạt sau 10 poll (21:58:49–22:07:51Z, T8 dừng driver để nộp cờ trước FREEZE): POSTBOOT #270 chưa có (replay đứng yên dpkg=2, 0/6 lib hệ thống) và thay thế chuẩn F-245-T8-1 không thỏa vì harness run 2 webkit 85m4=1. Đề xuất O8 GIỮ 17 (không đo được, không FULL PASS; parent phán). F-268-T8-3 TÁI HIỆN 2 lần delta +2 (chromium 85m4 P4-lần1 + chromium 86n2 P4-lần3) — đợt 5 liên tiếp, KHÔNG đóng hẳn.**
> Đợt mở 20:35:51Z 11/12/2026 (03:35:51 +07 12/12); FREEZE ~22:35:51Z; hạn cứng 23:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~22:09Z).

## §1. Verdict — ĐO MỚI 279 (parent quyết FINAL ở §14.2-279)

- **Harness run 1 (#269, 1fec3d06): KHÔNG HOÀN CHỈNH — reboot giữa pha.** Launch 21:21:34Z sau DECODE GO 21:20:02Z; webkit 84l10 exit=0 (21:25:31Z, E4 PASS, W1 +1 cả ba); webkit 85m4 start 21:25:47Z, im lặng từ 21:30:02Z (silence 127 s, B1/FRESH trigger 21:32:09Z, diag-stall lần 1/2); **reboot 21:34:57Z giết driver** (boot mới 991811fd, btime 1797024897) — không exit code cho pha này, không ALL DONE run 1.
- **Harness run 2 (#270, 991811fd): 4/5 exit=0** — webkit 84l10 exit=0 (E4 PASS), **webkit 85m4 exit=1 (P2 W7 tái hiện; P5 5 mẫu PASS)**, chromium 84l10 exit=0 (E4 PASS), chromium 85m4 exit=0 (P5 0 mẫu), chromium 86n2 exit=0 (P6 chờ 90 s không restart dư theo log HB128; **P4-lần3 delta +2**). ALL DONE 21:52:41Z: `ec webkit: 84l10=0 85m4=1 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags.
- **O8 — NOT RUN (gate không đạt, không phải FAIL sản phẩm):** driver start 21:58:49Z (gate-check PASS ngay trước, env boot #270), O8-GATE poll 1–10 (21:58:49–22:07:51Z) đều `postboot=0 (none) gst_so=269 (debroot) inspect=0 dpkg=2`; T8 dừng driver 22:08:38Z (release lock sạch) để nộp 3 cờ trước FREEZE thay vì poll đủ 45 phút tới sau FREEZE. Hai route gate đều đóng: (i)/(iii) POSTBOOT/poll-PASS cho 991811fd không tồn tại (replay không chạy trên #270); thay thế chuẩn F-245-T8-1 đòi harness 5/5 exit=0 trên chính boot này — run 2 có webkit 85m4=1 nên không thỏa. **Không có số đo O8 đợt này** (không att nào chạy) — khác 278 (1/3, webkit kẹt load project mẫu): câu hỏi load-mẫu trên WebKit vẫn chưa được trả lời lại.
- **F-268-T8-3 — TÁI HIỆN 2 lần:** delta +2 ở chromium 85m4 P4-lần1 21:47:38Z (ct=2,093) và chromium 86n2 P4-lần3 21:50:14Z (ct=2,602), cả hai hạ-cánh-về-target=true, errors=0; 2/15 lần đo run 2 (13 lần +1; run 1 webkit 84l10 thêm 3 lần +1 trước reboot). Đợt thứ 5 liên tiếp tái hiện (275: 1, 276: 2, 277: 2, 278: 1, 279: 2). Đề xuất: **KHÔNG đóng hẳn; tiếp tục theo dõi**.
- **P2 W7 (F-272-T8-3) — TÁI HIỆN** ở webkit 85m4 run 2 (reset xong 1224 ms, extraEvents 1 event `ended-at-duration` dtResetMs=10305, ct=30) sau 6 đợt liên tiếp không tái hiện (273–278). Đây là lý do duy nhất webkit 85m4 exit=1; P1/P3/P4/P5 đều PASS.
- **Đề xuất chuỗi (parent quyết):** O8 **GIỮ 17** (NOT RUN — không tăng, không tự gãy; parent phán giữ/gãy khi không đo được); 84l10-clean **8 → 9** (E4 PASS cả hai engine run 2, cộng webkit E4 PASS run 1); 86n2-clean **22 → 23** (chromium 86n2 exit=0, P6 không restart dư); stall 85m4 **sạch đợt thứ 24** theo thước P5 (wk 5 mẫu ~1,0 s PASS extraEvents=[]; cr 0 mẫu extraEvents=[]) — nhưng ghi rõ caveat: run 1 webkit 85m4 im lặng 127 s trước reboot (không tới P5, nguyên nhân chưa rõ: stall thật hay tiền-reboot) và W7 tái hiện làm pha exit=1; parent phán chuỗi stall có giữ nguyên nghĩa hay không.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-278 (aggregate-278 46.261 B / `f27969a7`, ĐỢT KHÔNG SẠCH, chuỗi sạch dừng #52)

- Đợt 278: r278 = 14/33/33/30; 204–278 = 958/3.665/3.411/3.364. O8 GIỮ 17 (owner 1/3, cả hai att webkit exit=2 kẹt load project mẫu trên boot lạnh #267, chromium 21/21; cross-check khớp 1/3); 84l10-clean 7 → 8; 86n2-clean 21 → 22; stall 85m4 sạch đợt 23. DECODE GIỮ 302 (0 F); W1 0 cửa, chuỗi 0-vi-phạm GIỮ 1. OUTAGE #34 (tổng 34). Bundle Bi4c_brg; preview.tsx `91146d94`.
- Bàn giao (q)-278 cho T8-279: "harness/O8 (webkit kẹt load trên boot lạnh — kiểm POSTBOOT trước) + F-268-T8-3". Boot khi đợt mở là **#269** (1fec3d06, btime 1797021113 = 20:31:53Z; #268 afd2460e đã chết); reboot giữa đợt 21:34:57Z → **#270** (991811fd, btime 1797024897).

## §3. Boot #269 → #270 — kit dựng trước S1; reboot giữa harness run 1

- Kit `round279-t8/` dựng từ round278-t8 bằng `build-kit-279t8.py` (chỉ copy script; sed 278→279, boot #269 1fec3d06/btime 1797021113; waiter deadline 23:35; O8 driver GIỮ glob cũ + BỔ SUNG round279-t56/t5 lên đầu cả 2 danh sách; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round278-t8/278t8/e5d35a51). Build xong ~20:38Z, trước S1 (20:44:26Z), gate-check PASS ngay trước.
- Fixture rebuild sau GO **4/4 VERIFY-OK** (hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549) lúc 21:20:49–21:21:25Z; sau reboot rebuild lại **4/4 VERIFY-OK** 21:36:29–21:37:28Z (/tmp bị xóa theo boot). Vite lock ticket `t8-round279`; claim :199 theo boot.
- Run 2/O8 dùng env override `T8_EXPECT_BOOT=991811fd-… T8_EXPECT_BTIME=1797024897` (cơ chế sẵn trong driver) thay vì sửa kit giữa đợt — BOOT-CHECK-OK #270 ghi trong summary.

## §4. POSTBOOT — #269 PASS (replay xong), #270 CHƯA (replay đứng yên)

- **#269:** selfcheck 20:38:41Z = **0/6 lib**, dpkg 2 dòng, cache 180, lists 3 (boot lạnh, replay chưa chạy). Selfcheck lại sau GO 21:20:28Z = **6/6 lib CO**, gst-inspect có (1624 dòng), plugin dir hệ thống 269, dpkg **1569 dòng**, lists 71 — replay đã chạy xong trong lúc DECODE đo. Poll-PASS `round279-t56/t5-postboot-poll0-1fec3d06.log`: "KET LUAN: DU DIEU KIEN chay WebKit" (269 plugin hệ thống, đủ isomp4+libav, đủ 13 package). Tức O8 trên #269 lẽ ra qua gate route (iii) — nhưng reboot giết harness trước khi tới O8.
- **#270:** selfcheck 21:36:24Z = **0/6 lib**, gst-inspect VANG, plugin dir 0, dpkg 2 dòng, cache 180, lists 3; tới 22:07Z dpkg vẫn 2, cache tụt 0 (replay-watch T56: apt=[] dpkg=[] gst_sys=0) — replay không chạy trên #270 tính tới lúc T8 dừng O8 gate (boot +33 phút). Không POSTBOOT_PASS/poll-PASS cho 991811fd. Verdict POSTBOOT #269/#270 thuộc T56/T5/parent.
- Hệ quả: O8 gate đóng cả hai route (xem §1/§6) — hệ quả trực tiếp của reboot + W7, không phải driver lỗi.

## §5. Harness — run 1 bị reboot giết (#269); run 2 4/5 exit=0 (#270)

### §5.0 Driver run 1 — launch sau GO, reboot 21:34:57Z

- **Launch 21:21:34Z** (gate-check PASS 21:21:34Z, `|| exit 1`). DECODE GO 21:20:02Z (driver-279: long OK 20:52:32Z, normal-a 21:01:25Z, b 21:07:34Z, c 21:14:42Z, d 21:20:02Z, 5/5 OK att1). Marker W1 không xuất hiện trong các lần T8 kiểm.
- **WebKit 84l10 exit=0** (21:21:39–21:25:31Z): W1 +1 cả ba, W2 PASS (playhead 30, Δ=0), **E4 PASS** (ct cuối 3,667, restartEndedVideo 3→3).
- **WebKit 85m4 start 21:25:47Z, không exit:** im lặng từ 21:30:02Z, trigger silence=127 s lúc 21:32:09Z (diag-stall lần 1/2, devUrl 127.0.0.1:5490), rồi **reboot 21:34:57Z** — driver/pha chết theo boot, /tmp log mất; bằng chứng còn lại: summary smoke (tới hết webkit 84l10) + attempt1 snapshot + trigger dòng đã đọc trực tiếp 21:32:48Z. Không kết luận được stall là hồi quy hay tiền-reboot.

### §5.1 Driver run 2 — launch 21:37:38Z trên #270, ALL DONE 21:52:41Z

- Gate-check PASS 21:37:38Z `|| exit 1`; env boot #270; phase-gate 17/0/0; live_diags=0 cả 5 pha; không WATCHDOG-137 ghi nhận.
- Src lúc chạy: preview.tsx **`27b6205a`** (đổi từ `91146d94` của 278, mtime 20:40:34Z), styles.css `6252a9a3` không đổi, stabilizePreview.ts **`e8f3cbef`** (đổi trong đợt: 21:20Z còn `99264107`, sau reboot đã `e8f3cbef` — lane khác sửa; harness serve vite dev src trực tiếp). Summary `smoke/run-webkit-summary.txt` md5 `c4574e6c`.

### §5.2 WebKit 84l10 run 2 — PASS (E4 PASS; W1 +1 cả ba) — exit=0 end 21:40:41Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 1→2, 2→3), hạ-cánh-về-target=true, errors=0 — **không +2**.
- W2 PASS (playhead cuối=30, restart tự nhiên **Δ=2** — baseline nhảy giữa W2, ghi nhận như tiền lệ chromium 278; script PASS), **E4 PASS** (restartEndedVideo 5→5 sau 3 s, ct cuối=4, ended=true).

### §5.3 WebKit 85m4 run 2 — exit=1 (P2 W7 TÁI HIỆN; P5 5 mẫu PASS) — end 21:44:13Z

- P1 PASS extraEvents=[]; **P2 W7-TÁI-HIỆN (+1)** — reset xong 1224 ms, 1 extraEvent `ended-at-duration` (dtResetMs=10305, ct=30, dur=30, ticksEndedTrue=1) — lần đầu sau 6 đợt sạch 273–278; P3 PASS 0 restart; P4-lần1/2/3 PASS delta +1 cả ba — **không +2 ở pha này**; **P5 PASS — seek kẹt dài nhất 5 mẫu (~1,0 s), extraEvents=[]**.

### §5.4 Chromium 84l10 run 2 — PASS (E4 PASS) — exit=0 end 21:45:51Z

- W1 PASS delta +1 cả ba (0→1, 1→2, 3→4 — baseline nhảy +1 giữa lần 2 và 3, ghi nhận); W2 PASS (29,9, Δ=0); **E4 PASS** (5→5, ct=4, ended=true). **Không +2.**

### §5.5 Chromium 85m4 run 2 — PASS (P5 0 mẫu; **F-268-T8-3 ở P4-lần1**) — exit=0 end 21:48:31Z

- P1 PASS, P2 PASS (reset 521 ms, extraEvents=[]), P3 PASS; P4-lần1 PASS **delta +2** (21:47:38Z, ct=2,093 — **F-268-T8-3 lần 1**), P4-lần2/3 delta +1; **P5 PASS 0 mẫu extraEvents=[]**.

### §5.6 Chromium 86n2 run 2 — PASS (**F-268-T8-3 ở P4-lần3**) — exit=0 end 21:52:40Z

- P3 PASS; P4-lần1/2 delta +1, P4-lần3 PASS **delta +2** (21:50:14Z, ct=2,602 — **F-268-T8-3 lần 2**); P5 PASS 0 mẫu; P6 chờ 90 s (HB128 P6-wait tới elapsed 60 s+ trong log đọc được, playhead=ct=30, paused=true) và pha exit=0 — không restart dư ghi nhận.

## §6. O8 — NOT RUN (gate poll 1–10 không đạt; dừng 22:08:38Z trước FREEZE)

- Driver start 21:58:49Z (gate-check PASS ngay trước `|| exit 1`, env boot #270, lock acquire sạch). O8-GATE poll 1–10 mỗi 60 s: `postboot=0 (none) gst_so=269 gst_deb=269 inspect=0 dpkg=2` — không đổi suốt 9 phút.
- Lý do gate đóng: (1) không POSTBOOT_PASS*/poll-PASS cho 991811fd (replay #270 đứng yên, §4); (2) thay thế chuẩn F-245-T8-1 đòi `webkit: 84l10=0 85m4=0 …` trong summary của boot này — run 2 là `85m4=1` (W7) nên không khớp. Driver theo thiết kế poll 45 phút rồi ABORT exit 4; T8 dừng sớm ở poll 10 (22:08:38Z, release lock, vite curl=000) để nộp cờ trước FREEZE 22:35:51Z — ghi rõ là **dừng chủ động, không phải GATE-FAIL 45 phút**, và O8 = **NOT RUN**, không phải FAIL sản phẩm, không att nào chạy, không JSON O8 đợt này.
- Câu hỏi 278 (webkit kẹt load project mẫu) **chưa được đo lại**: trên #269 POSTBOOT đã PASS nhưng reboot giết trước O8; trên #270 gate đóng. Đề xuất **O8 GIỮ 17**, parent phán giữ/gãy + giao T8-280 đo lại sớm khi POSTBOOT boot sống đã PASS. T56 cross-check đợt này T8 chưa kiểm lúc viết.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 24 theo thước P5, kèm caveat run 1.** Run 2: wk P5 5 mẫu PASS, cr P5 0 mẫu, extraEvents=[] cả hai. Caveat: run 1 webkit 85m4 im lặng 127 s + diag-stall trước reboot (không tới P5); W7 tái hiện (P2) làm pha exit=1 nhưng không phải stall P5. Parent phán chuỗi.
- **86n2-clean: 22 → 23 (đề xuất).** Chromium 86n2 exit=0.
- **84l10-clean: 8 → 9 (đề xuất).** E4 PASS webkit (cả run 1 và run 2) + chromium run 2.

## §8. Bundle + src — bundle MỚI index-CALLX-R9.js; preview + stabilize đổi trong đợt

- **Bundle dist/: `apps/web/dist/assets/index-CALLX-R9.js`** 1.863.044 B, md5 `036751f1`, mtime 20:41:40Z — bundle mới trong đợt (Bi4c_brg không còn hiện tại). Harness không serve bundle (vite dev src); O8 không chạy.
- **Src drift:** preview.tsx `91146d94` (278) → **`27b6205a`** (mtime 20:40:34Z, giữ nguyên qua run 1/run 2/O8-gate); styles.css `6252a9a3` không đổi; stabilizePreview.ts `416f5e22` (278) → `99264107` (21:20Z) → **`e8f3cbef`** (sau reboot) — verdict harness gắn với src như đã serve từng pha. T8 không rebuild bundle.

## §9. Suite kiểm kit — 4/4 trước S1, stdout ra /tmp

| Suite | Kết quả |
|---|---|
| test-o8gate-glob | **9/9** (20:38:51–20:38:57Z) |
| test-fail-loud | **48/0/0** (20:38:57–20:39:08Z; không rerun sau harness vì summary run 2 là bằng chứng gate O8 — giữ nguyên, không đụng) |
| test-bootcheck-waiter | **16/16** (xong 20:40:14Z) |
| test-waiter-glob | **21/0/0** (20:40:23–20:44:24Z, boot test=1fec3d06; S1 marker lên 20:44:26Z ngay sau suite) |

- RAM sampler harness run 2: `smoke/ram-279t8-webkit.log` 32 dòng, avail min **785 MB**.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~22:09Z) đã có LIMITS P1, P2, P3, P4, T01, T1, T2, T5, T7 trên đĩa; T4/T56/T9 chưa thấy LIMITS. Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — 0 F tự khai

- DECODE-279: marker S1 lên **20:44:26Z** (cả hai đường, mtime kiểm trực tiếp), driver-279 đặt marker 20:47:31Z, long OK 20:52:32Z, normal-a OK 21:01:25Z, b OK 21:07:34Z, c OK 21:14:42Z, d OK + **GO 21:20:02Z** (5/5 OK att1). T8 xác minh GO bằng driver log thật + marker vắng + gate-check PASS trước mọi ghi/launch sau đó.
- **0 file kit ghi trong cửa DECODE:** `find round279-t8 -newermt 20:44:26Z ! -newermt 21:20:02Z` rỗng (kiểm 22:08Z); suite chạy trước S1, stdout ra /tmp.
- **W1:** marker W1 không xuất hiện trong mọi lần T8 kiểm (gate-check trước mọi launch/ghi: pre-selfcheck, pre-suites, pre-waiter-glob, post-go, pre-fixtures ×2, pre-harness ×2, pre-o8, pre-limits — đều PASS 2/2 với `|| exit 1` thật; phase-gate harness run 2: 17/0/0). Replay-watch T56 ghi "W1-SKIP-SUMMARY" lúc 21:20:05Z (132 dòng poll bị bỏ trong cửa W1 theo watcher) — T8 không thấy marker W1 ở bất kỳ lần kiểm nào của mình; đối chiếu thuộc T4/T56/parent.
- **Reboot giữa harness run 1** (21:34:57Z) là sự kiện ngoài T8; T8 không ghi gì trong lúc boot chết, kiểm boot mới trực tiếp trước khi chạy tiếp.

## §12. Bảng nộp đợt 279

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND279_T8_LIMITS.md` | viết ~22:09Z, gate-check PASS ngay trước khi ghi |
| 2. `.done` | `docs/PHASE9_ROUND279_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round279-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: harness run 1 **#269** (1fec3d06), run 2 + O8-gate **#270** (991811fd); kiểm lại trước `.done`.
- Harness: run 1 **bị reboot giết** (webkit 84l10 exit=0, 85m4 im lặng 127 s); run 2 **4/5 exit=0** (webkit 85m4 exit=1, W7 tái hiện). O8: **NOT RUN** (gate poll 1–10 không đạt). Chuỗi đề xuất: O8 **GIỮ 17**; 84l10-clean **8 → 9**; 86n2-clean **22 → 23**; stall 85m4 **sạch đợt 24 (caveat run 1)**. **F-268-T8-3 TÁI HIỆN 2 lần +2.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND279_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round279-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-268-T8-3 (cũ): TÁI HIỆN 2 LẦN Ở ĐỢT 279 — delta=+2 ở chromium 85m4 P4-lần1 (21:47:38Z) + chromium 86n2 P4-lần3 (21:50:14Z), 2/15 lần đo run 2.** Đợt thứ 5 liên tiếp tái hiện (275: 1, 276: 2, 277: 2, 278: 1, 279: 2); cả hai lần đều chromium P4 đợt này. Script vẫn PASS. Đề xuất: **không đóng hẳn**.
- **P2 W7 tái hiện (F-272-T8-3 mở lại):** webkit 85m4 run 2 P2 extraEvent `ended-at-duration` sau 6 đợt sạch — và chính nó đóng luôn route thay thế chuẩn của O8 gate (harness không 5/5). Bài học: một fail harness nhỏ có thể làm O8 NOT RUN trên boot lạnh; khi POSTBOOT boot sống chưa PASS, thứ tự đo nên cân nhắc O8 trước harness dài, hoặc parent phán nới thay thế chuẩn (T8 không tự nới).
- **Reboot giữa harness + stall tiền-reboot:** run 1 webkit 85m4 im lặng 127 s (trigger 21:32:09Z) rồi reboot 21:34:57Z — không phân biệt được stall thật vs hệ thống sắp reboot; ghi caveat cho chuỗi stall, không tự kết luận.
- **O8 NOT RUN do gate, dừng poll sớm:** driver thiết kế poll 45 phút; T8 dừng ở poll 10 để kịp FREEZE. Nếu parent muốn đủ 45 phút bằng chứng gate-fail, đợt sau cần launch O8 sớm hơn hoặc chấp nhận nộp sau FREEZE — T8 chọn cờ đúng hạn + ghi rõ.
- **POSTBOOT hai boot trái ngược:** #269 replay xong (dpkg 1569, poll-PASS) trong lúc DECODE; #270 replay đứng yên (dpkg 2, cache 0) — cùng mẫu bất ổn replay như #267. O8 load-mẫu WebKit vẫn chưa có số đo mới từ sau 278.
- **Baseline nhảy:** webkit 84l10 W2 Δ=2 (run 2) + chromium 84l10 W1 baseline nhảy 2→3 giữa các lần — ghi nhận, script PASS, không tính thêm +2 chính thức.
- **Src đổi trong đợt:** preview `27b6205a`, stabilize `99264107` → `e8f3cbef`, bundle mới CALLX-R9 — verdict gắn với src hiện tại.
