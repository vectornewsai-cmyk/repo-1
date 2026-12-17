# PHASE9 ROUND 273 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness run 1 HOÀN CHỈNH 5/5 exit=0 trên #259 (webkit 84l10 E4 PASS, webkit 85m4 PASS — W7 KHÔNG tái hiện, chromium 84l10 E4 PASS, chromium 85m4 PASS, chromium 86n2 P6 KHÔNG-KẸT) + O8 3/3 run pass 21/21 (webkit att1 + att2 + chromium) — OBJECT-FIT FIX ĐÃ VERIFY O8. Reboot #78 (#258→#259) TRONG cửa DECODE 03:06:26Z — mọi đo T8 chuyển sang #259 (kit re-point sau GO, selfcheck + fixtures + 4/4 suite test chạy lại đủ trên #259). T8: 0 F trong cửa DECODE-273.**
> Đợt mở 02:35:51Z 11/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z (12:35:51 +07). FREEZE ~04:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~04:15–04:19Z).

## §1. Verdict — ĐO MỚI 273 (parent quyết FINAL ở §14.2-273)

- **Harness 5 pha (run 1 DUY NHẤT, boot #259): 5/5 exit=0, HOÀN CHỈNH** — webkit 84l10 exit=0 (E4 PASS, W1 [1,1,1]), webkit 85m4 exit=0 (P5 PASS 4 mẫu ~0,8 s; P2 W7-TÁI-HIỆN KHÔNG xảy ra), chromium 84l10 exit=0 (E4 PASS, W1 [1,1,1]), chromium 85m4 exit=0 (P5 0 mẫu), chromium 86n2 exit=0 (P6 KHÔNG-KẸT). ALL DONE 04:07:07Z, phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags ở pha nào; không WATCHDOG-137. Không có dòng DRIVER-EXIT trong log/summary. `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0` (webkit 86n2=-1 = skip theo thiết kế).
- **O8 — 3/3 run pass, FULL PASS:** webkit att1 **exit=0 (21/21 SẠCH)**, webkit att2 **exit=0 (21/21 SẠCH)**, chromium **exit=0 (21/21 SẠCH)**. O8 DONE 04:11:51Z. Gate PASS poll 1 qua route (i) `POSTBOOT_PASS-efb47299` của T56. S2 `MaskPanel + TrackPanel đều hiện` cả 3 run; S3/S5/S7 PASS cả 3 run; E0 sạch cả 3 run. **Object-fit fix ĐÃ VERIFY O8** — xem §6.2 (phạm vi chính xác: fix files byte-identical với src của DA3R7cKv; bundle DA3R7cKv đã được tái hiện độc lập, xem §8).
- **Đề xuất chuỗi (parent quyết):** O8 **14 → 15** (FULL PASS 3/3 của OWNER — lần đầu tăng kể từ khi chuỗi đứng 14; tiền lệ 271: T56 3/3 cross-check KHÔNG tăng vì owner chỉ 2/3 — đợt này owner 3/3 nên tăng); 84l10-clean **2 → 3** (E4 PASS cả hai engine); 86n2-clean **16 → 17** (cr 86n2 P6 KHÔNG-KẸT); stall 85m4 **sạch đợt thứ 18** (wk P5 4 mẫu + cr P5 0 mẫu; 0 restart do stall).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-272 (aggregate-272 96.674 B / `d112fe09`, ĐỢT SẠCH #50)

- Đợt 272 = ĐỢT SẠCH #50; r272 = 14/31/31/28; 204–272 = 875/3.476/3.236/3.189. O8 GIỮ 14 (T8 0/3 NOT RUN; T56 cross-check 3/3 PASS 21/21 trên DpsjYYVi — bằng chứng sản phẩm, không tăng chuỗi owner); 84l10-clean 1 → 2; 86n2-clean 15 → 16; stall 85m4 sạch đợt thứ 17. DECODE 291 → 292 (1 F). OUTAGE #30 TÍNH (tổng 29 → 30). CA #108/#109 đều KHÔNG TÍNH (nhạy); F-218 60 → 62; (c2) 14 → 15; backfill lane ĐÓNG. (m) #251 = 0, #252 = 1, #253 = 0, #254 = 1, #255 = 0, #256 = 1 FINAL (n → 138/167). W1: 0 vi phạm, chuỗi 0 → 1. (q) parent-272 = 77.
- Bàn giao (q)-272 cho T8-273: "verify O8 trên bundle DA3R7cKv (object-fit fix); harness/O8 trên #257" — **#257 ĐÃ CHẾT trước khi đợt mở** (reboot #77 #257→#258 02:33:53Z, ~2 phút trước khi đợt mở 02:35:51Z); brief đợt này đính chính: harness/O8 trên **#258**. **#258 cũng CHẾT giữa đợt** (reboot #78 #258→#259 03:06:26Z, TRONG cửa DECODE — xem §3). T8 đo trên **#259** (boot sống cuối cùng), đúng quy tắc "đo trên boot sống" như 271 (#253) và 272 (#256).

## §3. Boot — 3 boot trong đợt (reboot #77 TRƯỚC mở đợt, #78 TRONG cửa DECODE)

| Boot | boot_id (8 ký tự đầu) | btime (Z) | Sống | T8 đo gì |
|---|---|---|---|---|
| #257 | 255405e3 | 23:06:25 (1796943985) | 12.448 s (chết 02:33:53Z, reboot #77) | KHÔNG đo gì (chết trước khi đợt mở) — T56 viết POSTBOOT_FINAL-255405e3 PASS FINAL 02:48Z (xem §4) |
| #258 | 2829eaa7 | 02:33:53 (1796956433) | 1.953 s (chết 03:06:26Z, reboot #78) | kit build + selfcheck + fixtures 4/4 + fail-loud 48/0/0 + bootcheck-waiter 16/16 + waiter-glob 17/0/4 (S1 mở giữa chừng) + o8gate-glob TỪ CHỐI (S1) — TẤT CẢ TRƯỚC S1 03:05Z hoặc đúng luật marker-hold |
| #259 | efb47299 | 03:06:26 (1796958386) | đang sống (kiểm 03:16Z, 03:42Z, 04:07Z, 04:11Z, 04:14Z) | kit RE-POINT boot (sed 5 file, xem §10.2) + selfcheck + fixtures 4/4 + 4/4 suite test + harness run 1 (5/5) + O8 3/3 + fail-loud sau harness 50/0/0 |

- **Reboot #77 #257→#258 lúc 02:33:53Z, TRƯỚC khi đợt mở 2 phút** (đợt mở 02:35:51Z). /tmp WIPE #24 (fixture + vite lock + staging /tmp/dist272-final của P1 mất hết — bundle DA3R7cKv chỉ còn trong staging của P1-273 sau khi build lại, xem §8).
- **Reboot #78 #258→#259 lúc 03:06:26Z, TRONG cửa DECODE-273** (S1 mở 03:05Z, GO 03:40:34Z). #258 sống 1.953 s. /tmp WIPE #25 (fixture T8 vừa rebuild 02:48Z + /tmp/t8-273-run + selfcheck tạm mất hết — rebuild lại sau GO, xem §10.2). Kernel 7.0.0-56-generic xuyên suốt.
- Đánh số reboot theo chuẩn P4 (parent (b)-270): #76 = #256→#257, #77 = #257→#258, #78 = #258→#259.
- **GO GIẢ không xuất hiện đợt này:** marker hiện liên tục 03:05Z → 03:11:26Z (driver-273 đặt lại sau khi khởi động trên #259) → GO 03:40:34Z; waiter GO của T8 xác nhận 2 lần cách 60 s (03:40:43Z + 03:41:43Z) + GO trong log P3 + gate-check PASS 03:42:00Z. Bài học (o)-270 đứng.

## §4. Đối chiếu T56-273 / T5-273 / P1-273 / các lane đã nộp (đọc, không phải số của T8)

- **T56-273: POSTBOOT #259 ĐÃ CÓ (route i cho O8 của T8).** `POSTBOOT_PASS-efb47299` 1.941 B / `560a3510`, mtime 03:44:00Z. `POSTBOOT_PASS-2829eaa7` 1.572 B, mtime 03:03:42Z ("POSTBOOT #258 PASS" — cho boot đã chết, chỉ còn giá trị lịch sử). `POSTBOOT_FINAL-255405e3-T56-273.txt` (PASS FINAL #257, viết 02:48Z, gate CLEAR). Poll0 của T5 cho #259 (`t5-postboot-poll0-efb47299.log`, 816 B, 03:11:22Z, `KET LUAN: DU DIEU KIEN`) nằm trong dir round273-t56 — route (iii) cũng sẵn.
- **T5-273 ĐÃ NỘP** (LIMITS + .done): poll0 #258 (02:48:59Z, `KET LUAN: DU DIEU KIEN`) + poll0 #259 (03:11:22Z, cùng kết luận).
- **P1-273 ĐÃ NỘP** (LIMITS + .done): **B-verify build tái hiện DA3R7cKv chính xác** (build ~03:05Z, `index-DA3R7cKv.js` md5 `2ae285d9c9916a07b478cbd5914fb3ab` — khớp từng ký tự với P1-272; xem §8). Arm O rep1/rep2 đang chạy (stabilizePreview.ts đổi 03:45:44Z + 03:59:06Z — xem §8).
- **Các lane khác đã nộp lúc T8 kiểm 04:13Z:** P1, P3, T01, T1, T2, T5, T7, T9 (LIMITS + .done); **P2 LIMITS đã có, chưa .done**. T4, T56, P4 chưa nộp LIMITS (T56 đang chạy — giữ vite lock + Xvfb :189 từ 04:13Z, xem §6.0).

## §5. Harness 5 pha — run 1 DUY NHẤT, 5/5 exit=0, HOÀN CHỈNH, trên #259

### §5.0 Driver — launch sau GO, BOOT-CHECK-OK #259, claim :199 mới

- **Driver launch 03:53:05Z (gate-check PASS 03:42:00Z), start 03:53:06Z, BOOT-CHECK-OK (#259)** — kit đã re-point boot (xem §10.2). CHECK-FRESH-OK (smoke: `OK maxspan=0s wd=0 maxgap=0s`). RAM sampler pgid riêng, Balloon lúc start 4.133.552 kB, MemAvailable 1.882 MB. **XVFB-199-CLAIM-OK ngay** (claim dir trống sau wipe #25): claim `claim-t8-273-efb47299.txt` — nhãn round ĐÚNG (F-271-T8-1 đã sửa `t8-272` → `t8-273`, xem §10.2). Xvfb :199 pid riêng của driver. Không chờ vite lock ở pha 1 (T4 không giữ, T56 chưa chạy).
- **ALL DONE 04:07:07Z: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** PHASE-GATE-TONG-KET: kiểm=17 hold=0 mid-window=0. Không live_diags ở pha nào; không WATCHDOG-137. Vite lock nhả sau mỗi pha (release_gate_rc=0 cả 5 pha; lock cuối nhả 04:07:07Z). **KHÔNG có dòng DRIVER-EXIT** (grep 0 kết quả cả log lẫn summary) — như 271/272.
- Src lúc chạy: preview.tsx **fc77a247** + styles.css **6252a9a3** KHÔNG ĐỔI cả 5 pha; stabilizePreview.ts ĐỔI GIỮA CHỪNG 03:59:06Z (3b2a5f0b → 29f227e4, +3 B, P1 arm O rep2 — xem §8): webkit 84l10 + 85m4 chạy trên `3b2a5f0b`, chromium 84l10/85m4/86n2 chạy trên `29f227e4`. Harness chạy trên vite dev (serve src trực tiếp).

### §5.1 WebKit 84l10 — PASS (E4 PASS; W1 [1,1,1]) — run 03:53:10–03:55:56Z, exit=0

- **W1 3/3 PASS** — lần1 delta +1 (0→1); lần2 delta +1 (1→2); lần3 delta +1 (2→3). Hạ-cánh-về-target=true cả ba; pause/resume PASS. **KHÔNG +2 đợt này** (như 272 webkit).
- **W2 PASS** — playhead cuối=29,933 (tới cuối=true), restart tự nhiên Δ=1, errors=0.
- **E4 PASS — `reachedEnd=true`** (tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=4 → sau 3 s=4, ct cuối=4, ended=true, errors=0). JSON `l10-webkit-loop-w1-report.json` ok=True.

### §5.2 WebKit 85m4 — PASS (P2 W7 KHÔNG tái hiện; P5 4 mẫu) — run 03:56:12–03:59:06Z, exit=0, live_diags=0

- P1 PASS (không restart dư, extraEvents=[]); P2 **PASS** — reset xong 3.204 ms, extraEvents=[] (**W7-TÁI-HIỆN KHÔNG xảy ra đợt này** — khác 272: P2 +1 natural-end làm exit=1; đợt này video không chạm cuối trong cửa reset); P3 PASS (0 restart); P4-lần1/2/3 PASS (delta +1 cả ba); **P5 PASS — seek kẹt dài nhất 4 mẫu (~0,8 s), extraCount=0, extraEvents=[] — 0 restart do stall**. Script verdict "KẾT QUẢ: KHÔNG FAIL". JSON `m4-webkit-w7-report.json` ok=True.
- Ghi chú: P2 reset 3.204 ms (272: 897 ms) — chậm hơn nhưng PASS, không phải stall (P5 mới là probe stall thật).

### §5.3 Chromium 84l10 — PASS (E4 PASS; W1 [1,1,1]) — run 03:59:21–04:00:32Z, exit=0

- W1-lần1 PASS (delta +1, 0→1); W1-lần2 PASS (delta +1, 2→3 — counter đã là 2 lúc bắt đầu lần2, +1 trôi giữa hai lần); W1-lần3 PASS (delta +1, 4→5). **KHÔNG +2 ở W1-lần3 đợt này** (khác 269–272: lần3 +2 — F-268-T8-3 không tái hiện ở pha này, nhưng tái hiện ở 2 pha chromium khác, xem §5.4/§5.5). Hạ-cánh-về-target=true cả ba.
- W2 PASS (playhead cuối=30, Δ=0, errors=0); **E4 PASS** (tới cuối=true, playing cuối=false, restartEndedVideo 6→6 sau 3 s, ct cuối=3,996, ended=true, errors=0). JSON `l10-webkit-loop-w1-report.json` ok=True.

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu) — run 04:00:48–04:02:59Z, exit=0, live_diags=0

- P1 PASS (extraCount=0), P2 PASS (reset xong 512 ms, 0), P3 PASS (0), P4-lần1 PASS (delta +1), P4-lần2 PASS (**delta +2** — "gồm bắn lặp do ghi đè ended còn bật — artifact test", **F-268-T8-3 TÁI HIỆN**), P4-lần3 PASS (delta +1), **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s)**, extraEvents=[]. JSON `m4-webkit-w7-report.json` ok=True.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT) — run 04:03:14–04:07:07Z, exit=0, live_diags=0

- P1/P2/P3 PASS (extraCount=0), P4-lần1 PASS (delta +1), P4-lần2 PASS (delta +1), P4-lần3 PASS (**delta +2** — **F-268-T8-3 TÁI HIỆN lần 2 trong đợt**), P5 PASS (seek kẹt dài nhất 0 mẫu), **P6 KHÔNG-KẸT** (element phát thường suốt 90 s chờ — 0 restart; trong 90 s chờ playhead=30, ct=30, paused=true, playing=false suốt; 10 s after-landing n=49/50, ct=30, playhead=30, seeking=false). JSON `n2-webkit-w7-report.json` ok=True.

## §6. O8 — 3/3 run pass, FULL PASS (verify object-fit fix / bundle DA3R7cKv)

### §6.0 O8 — trạng thái + gate (PASS poll 1, route i)

- **O8 DONE 04:11:51Z, webkit1=0 webkit2=0 chromium=0 (3/3 run pass).** Driver start 04:08:33Z, BOOT-CHECK-OK (#259); **O8-GATE PASS poll 1 (04:08:35Z)** qua route (i) — `POSTBOOT_PASS-efb47299` của T56 (1.941 B / `560a3510`, mtime 03:44:00Z), gst_so=269, gst_deb=269, inspect=1624, dpkg=1569. Route (iii) cũng sẵn (T5 poll0-efb47299, 816 B, 03:11:22Z, `KET LUAN: DU DIEU KIEN`) nhưng gate dừng ở route (i). PHASE-GATE-TONG-KET O8: kiểm=8 hold=0 mid-window=0. Lock acquire 04:08:33Z, release 04:11:51Z (vite sau release curl5560=000000 curl5554=000000). Att1 04:08:35–04:09:43Z; att2 04:09:44–04:10:49Z; chromium 04:10:49–04:11:50Z. Không chạy probe S1 (cả 2 att webkit PASS — driver bỏ qua theo thiết kế).
- O8 driver: `o8-driver-273t8.sh` (bash -n OK); lock ticket `t8-round273`; WebKit port 5560 / debug 9658, Chromium port 5554 / debug 9656, displays :189 (wk) / :197 (cr); mỗi node run bọc `timeout 480`; fixture từ `round87-o8/headed` (o8-white-720p-6s.mp4, o8-ball-720p-6s.mp4, o8-track-35-65.json). Xvfb :189/:197 đã dọn sau khi xong (không còn socket X197/X199; X189 pid 45186 start 04:13Z là của T56 — họ giữ vite lock lúc T8 kiểm 04:13Z, không phải sót của T8).
- Src lúc chạy (kiểm trước khi chạy + sau khi xong, không đổi trong lúc chạy): preview.tsx **fc77a247**, styles.css **6252a9a3**, stabilizePreview.ts **29f227e4**; o8w script md5 4994b4fc (không đổi từ 268).

### §6.1 O8 — giá trị đo (att1 vs att2 WebKit + Chromium) — 21/21 cả 3 run

- **WebKit att1 (exit=0, 04:08:35–04:09:43Z): 21/21 True.** JSON `o8w-clicktest-report-attempt1.json` 10.253 B (`run.bootId=efb47299`, pid 41817). S0 setup PASS; S1 tắt auto-proxy PASS; S2 import + thêm clip + cô lập + chọn clip PASS, **S2 `MaskPanel + TrackPanel đều hiện khi chọn clip video` PASS**; S3 bật mask + đặt hình học PASS; S4 mask tĩnh đúng vị trí 2 thời điểm PASS; S5 gắn quỹ đạo + mask bám track (2 thời điểm + lúc đang phát) PASS; S6 (b1/b2a/b2b/b3/b4) gợi ý O5 PASS; S7 cô lập clip B + bóng nằm giữa mask 2 thời điểm PASS; **E0 PASS** (không lỗi JS/pageerror/crash).
- **WebKit att2 (exit=0, 04:09:44–04:10:49Z): 21/21 True.** JSON `o8w-clicktest-report-attempt2.json` 10.253 B (pid 42421). Cùng danh sách 21 bước, tất cả True — giống hệt att1.
- **Chromium (exit=0, 04:10:49–04:11:50Z): 21/21 True.** JSON `o8-clicktest-report-chromium.json` 12.618 B (pid 43205). Cùng cấu trúc 21 bước (bản headed: S3 ellipse cx 35% w/h 30%; S5 file input thật; S7 video đứng yên, mask bám track). Precheck: `previewFix=True` (preview.tsx có marker 'đợt 87'), hint 8/8 keys merged. **E0 PASS** (không lỗi JS/unhandledrejection).

### §6.2 O8 — verdict verify object-fit fix (parent quyết): FIX ĐÃ VERIFY — phạm vi chính xác

- **Kết luận:** object-fit fix **ĐÃ VERIFY O8** (3/3 run 21/21 trên src có fix). Phạm vi đo chính xác như sau:
  - (a) O8 serve vite dev src trực tiếp, KHÔNG serve file dist (tiền lệ mọi đợt). Fix files **preview.tsx `fc77a247` + styles.css `6252a9a3` byte-identical với src mà P1-272 build ra DA3R7cKv** (P1-272 LIMITS §4.4 ghi đúng 2 md5 này; T8 kiểm trực tiếp trước harness 03:53Z + trước O8 04:08Z + sau O8 04:11Z — không đổi).
  - (b) Bundle file DA3R7cKv đã được **tái hiện độc lập**: P1-273 build B-verify ~03:05Z cho `index-DA3R7cKv.js` md5 `2ae285d9c9916a07b478cbd5914fb3ab`, 1.861.794 B — khớp từng ký tự với P1-272 (xem §8).
  - (c) Điểm KHÔNG tuyệt đối: src lúc O8 chạy có stabilizePreview.ts `29f227e4` (arm O, đổi 03:45:44Z + 03:59:06Z sau GO), khác baseline `fd553a32` của DA3R7cKv. File này KHÔNG thuộc fix (fix chỉ chạm preview.tsx + styles.css) và KHÔNG nằm trên đường O8 kiểm (hit-test/toProject + object-fit canvas) — nhưng nói chặt thì O8 đo trên src mới hơn DA3R7cKv 1 file. T8 ghi rõ để parent phán mức "xong": nếu parent yêu cầu O8 trên đúng từng byte src của DA3R7cKv thì cần revert stabilizePreview.ts về baseline rồi chạy lại (không làm trong đợt này — P1 đang dùng file đó cho arm O).
- **Đề xuất: O8 14 → 15.** 3/3 run pass của OWNER (khác 271: owner 2/3 + T56 3/3 → GIỮ 14; khác 272: owner 0/3 NOT RUN → GIỮ 14). Lần đầu chuỗi O8 tăng kể từ khi đứng 14.

### §6.3 O8 — S2 TrackPanel vẫn hiện (không hồi quy F-268-T8-4)

- S2 `MaskPanel + TrackPanel đều hiện` PASS 3/3 run O8 độc lập đợt này (T8 att1 + att2 + chromium). F-268-T8-4 vẫn sửa gốc (P1-269); cộng dồn: 5/5 run đợt 271 (T8 2 + T56 3) + 3/3 run T56 đợt 272 + 3/3 run T8 đợt này. Không có bằng chứng hồi quy.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi (run hoàn chỉnh duy nhất của owner)

- **Stall 85m4: SẠCH đợt thứ 18 (đề xuất).** Run 1: wk P5 4 mẫu (~0,8 s) + cr P5 0 mẫu — cả hai đều PASS, 0 restart do stall (extraCount=0 cả hai; wk P2 KHÔNG +1 đợt này). Chuỗi tính theo P5 (probe stall thật), như 271/272.
- **86n2-clean: 16 → 17 (đề xuất).** Run 1 cr 86n2 P6 KHÔNG-KẸT (0 restart trong 90 s chờ + 10 s after-landing).
- **84l10-clean: 2 → 3 (đề xuất).** Run 1: wk E4 PASS + cr E4 PASS (cả hai tới cuối, restart không đổi sau 3 s).

## §8. Bundle + src — DA3R7cKv tái hiện độc lập (P1-273); rebuild của T8 cho bundle mới do arm O

- **Bundle DA3R7cKv — tái hiện độc lập bởi P1-273 (không phải T8):** P1-273 build B-verify ~03:05Z (log `build273-bverify.log`, build 10,93 s) cho `index-DA3R7cKv.js` md5 **`2ae285d9c9916a07b478cbd5914fb3ab`**, 1.861.794 B — khớp từng ký tự với P1-272 LIMITS §4.4. Build chạy từ src lúc đó: preview.tsx `fc77a247` + styles.css `6252a9a3` + stabilizePreview.ts `fd553a32` (baseline; T8 kiểm 02:51Z). Staging build nằm tại `round273-p1/dist273-bverify/` (T8 chỉ đọc, không copy). **KHÔNG copy dist/** (dist/ trên đĩa vẫn là DpsjYYVi từ 272 — P1-273 chưa copy bundle mới vào dist/, giống quyết định của P1-272).
- **Rebuild của T8 từ src HIỆN TẠI (03:52:21Z):** tsc --noEmit exit=0; vite build --outDir `round273-t8/dist-staging273` exit=0 (built 29,02 s) cho bundle mới `index-CLLd2B_0.js` md5 **`7eccf65e43ab2156f79ab3ca923a226a`**, 1.861.552 B (nhỏ hơn DA3R7cKv 242 B). KHÁC DA3R7cKv là đúng kỳ vọng — src đã đổi sau build của P1-273.
- **Src drift kể từ build DA3R7cKv (22:19Z 10/12 → nay), kiểm bằng find mtime trên `apps/web/src`:** chỉ 2 file đổi — (1) `apps/web/src/lib/stabilizePreview.ts`: `fd553a32` (78.780 B) → `3b2a5f0b` (79.794 B, 03:45:44Z, arm O rep1) → `29f227e4` (79.797 B, 03:59:06Z, arm O rep2 — đúng lúc webkit 85m4 nhả lock / chromium 84l10 acquire); (2) `apps/web/src/lib/reverseAudio273P3.test.ts` (34.496 B, 02:45:20Z, test của P3) — **KHÔNG import bởi file src nào khác** (grep 0 kết quả ngoài chính nó) nên không ship trong bundle. Kết luận: **chỉ stabilizePreview.ts làm đổi bundle**; preview.tsx + styles.css (fix files) không đổi từ 22:18Z 10/12.
- **Kết luận đo lường:** harness 5 pha chạy trên vite dev với preview.tsx `fc77a247` + styles.css `6252a9a3` (cả 5 pha) + stabilizePreview.ts `3b2a5f0b` (2 pha webkit) / `29f227e4` (3 pha chromium); O8 chạy trên preview.tsx `fc77a247` + styles.css `6252a9a3` + stabilizePreview.ts `29f227e4` (cả 3 run — không đổi trong lúc O8 chạy). O8 script `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` md5 4994b4fc (không đổi từ 268); headed script c8acd72e.

## §9. Postboot + selfcheck — kiểm trực tiếp (T8 tự chạy, cả hai boot sống)

- **Selfcheck #258** (02:47:57Z, 928 B, `selfcheck-postboot-273t8-boot2829eaa7.txt`): **6/6 lib CÓ**, gst-inspect 1624, plugin dir 269, libgst* 79, libgstreamer-1.0.so.0 CÓ, gst-plugin-scanner VANG (chưa cài — chỉ là công cụ chẩn đoán), gst-inspect-1.0 CÓ, dpkg 1569, cache 182, lists 37, MemAvailable 1.668 MB, Balloon 4.877.168 kB. (Boot đã chết — chỉ còn giá trị lịch sử.)
- **Selfcheck #259** (03:42:48Z, 928 B, `selfcheck-postboot-273t8-bootefb47299.txt`): **6/6 lib CÓ** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7), gst-inspect 1624, plugin dir 269, libgst* 79, libgstreamer-1.0.so.0 CÓ, gst-plugin-scanner VANG, gst-inspect-1.0 CÓ, dpkg 1569, cache 182, lists **37**, MemAvailable **1.205 MB**, Balloon **5.202.460 kB**.
- T5 poll0 #258 (02:48:59Z) + poll0 #259 (03:11:22Z), đều 816 B, đều `KET LUAN: DU DIEU KIEN` — route (iii) cho cả hai boot. T56 POSTBOOT_PASS-2829eaa7 (1.572 B, 03:03:42Z) + POSTBOOT_PASS-efb47299 (1.941 B / `560a3510`, 03:44:00Z) — route (i) cho cả hai boot (O8-273 dùng file #259).
- Debroot `/home/hatch/workspace/tmp-q6r3-debroot/` nguyên vẹn (269 GST plugin, libs đủ) — WebKit chạy qua debroot (F-197-T8-1).

## §10. Suite + sức khỏe cell

### §10.1 Suite kiểm kit — 4/4 CHẠY ĐƯỢC (trên #258 trước S1 + chạy lại đủ 4 trên #259 sau GO)

| Suite | #258 (trước S1 03:05Z) | #259 (sau GO 03:40:34Z) |
|---|---|---|
| test-fail-loud | **48/0/0** (02:48Z, trước harness) | **48/0/0** (trước harness) + **50/0/0 SAU harness** (04:07:49Z, xem dưới) |
| test-bootcheck-waiter | **16/16** (03:04:02Z, xong trước S1 03:05Z) — lần chạy đầu 11/0/4 SKIP do W1 hold, chạy lại đủ sau khi W1 đóng | **16/16** (sau GO) |
| test-waiter-glob | **17/0/4 SKIP** (03:04–03:06Z — S1 mở giữa chừng, W8c skip đúng luật) | **21/0/0** (boot test=efb47299, sau GO) |
| test-o8gate-glob | TỪ CHỐI chạy (gate-check FAIL — W1 hold 02:50Z, rồi S1 03:06Z; đúng luật, không ghi file giả) | **9/9** (G1/G2/G5/G5b/G6/G7/G8 + G3'/G4' iso) |

- **T2 live-$SUM branch — ĐÃ CHỨNG LIVE lần 2 liên tiếp (đóng nợ 271 §10.1, chứng lại 272):** test-fail-loud chạy SAU harness (04:07:49Z, live $SUM tồn tại) đạt **50/0/0** — hơn 48 là 2 check T2 nhánh live (backup + khôi phục live $SUM + kiểm md5). md5 kit summary `33afafc2…` (23.780 B) không đổi sau test (khôi phục byte-identical — kiểm trong fail-loud T1).
- Check-fresh khôi phục byte-identical (smoke: `OK maxspan=0s wd=0 maxgap=0s` — như 271/272; kiểm trong fail-loud T1).

### §10.2 Kit — build cho #258 rồi RE-POINT sang #259 sau GO (F-271-T8-1 đã sửa trong build-kit)

- Kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round273-t8/` dựng từ round272-t8 bằng `build-kit-273t8.sh` (chỉ copy script, không scratch/log/JSON; sed 272→273, boot #258; waiter deadline 23:35 → 05:35; O8 driver GIỮ round cũ + BỔ SUNG round273-t56/t5 theo F-245-T8-16; G3 SKIP glob F-268-T8-1 còn nguyên; bash -n + python ast + node --check đều OK). Build 02:44–02:45Z (gate-check PASS 02:44:12Z trước khi build — S1 mở 03:05Z, sau khi build xong).
- **F-273-T8-0 (mới — T8 TỰ SỬA trong build-kit): nhãn stale `257T8` trong gate-check/wait-gate (mang từ đợt 257, chưa sửa ở 258–272) → `273T8`.** Chứng: grep `257T8` sau build = 0 (ngoài build-kit). Label này chỉ là text log, không ảnh hưởng logic — sửa để log đợt sau khỏi gây nhầm.
- **F-271-T8-1 (cũ): ĐÃ SỬA trong build-kit + chứng bằng grep sau build.** Thêm quy tắc `round272-t8` → `round273-t8` + grep kiểm `round272-t8` sau build (kết quả: 0 sót ngoài build-kit) + sửa claim label `acquire t8-272` → `acquire t8-273` (chứng live: claim file harness là `claim-t8-273-efb47299.txt` — nhãn round đúng). 0 `pkill` trong 3 driver (F-270-T8-2); kill theo pgid cả 3 driver; POSTBOOT_PASS* glob ×9 trong test-o8gate-glob (F-268-T8-1).
- **Re-point boot #258 → #259 sau GO (03:42Z, gate PASS 03:42:00Z):** sed 5 file (o8-driver, run-chromium, run-webkit-5pha, run-webkit, test-bootcheck-waiter): full UUID 2829eaa7-… → efb47299-…, prefix 2829eaa7 → efb47299, btime 1796956433 → 1796958386, boot #258 → #259, reboot #77 → #78, "#257 sống 12.448 s" → "#258 sống 1.953 s". Verify: 0 sót 2829eaa7/1796956433 trong script kit (ngoại trừ build-kit-273t8.sh là bản ghi lịch sử + 2 file smoke extract của lần chạy #258 — sẽ ghi đè khi test chạy lại trên #259); bash -n 5/5 OK. Lưu ý: python bước (4) assert `dung boot #258` count=2 THẤT BẠI (count=0) vì sed `boot #258 → boot #259` đã đổi luôn 2 chỗ đó trước — không phải lỗi, comment đã đúng; 3 boot-comment harness vẫn được python sửa đúng.
- Fixture rebuild 2 lần (F-269-T8-1: `set -e` + verify sau mỗi encode): #258 02:48Z 4/4 VERIFY-OK; **#259 03:42–03:43Z 4/4 VERIFY-OK** (hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549 — khớp kỳ vọng đợt 125; /tmp wipe #25 đã xóa bản #258).
- Vite lock: ticket `t8-round273` (harness acquire/release bình thường cả 5 pha; O8 acquire 04:08:33Z, nhả 04:11:51Z sau khi xong — trap nhả lock đúng).
- Claim :199: file claim `claim-t8-273-efb47299.txt` (nhãn đúng); claim đã release sau khi xong — thư mục claim sạch (chỉ còn PROTOCOL.md + 2 script).

### §10.3 RAM sampler trong harness (run 1, #259)

- `smoke/ram-273t8-webkit.log` (thực ra /tmp/t8-273-run/ram-273t8-webkit.log): **29 mẫu có timestamp** (03:53:06–04:07:07Z, run 1 duy nhất; 31 dòng gồm header). MemAvailable 658–2.898 MB (đầu 1.887, cuối 2.276); balloon 3.915.104–4.621.124 kB; load5 lúc cuối 2,86. Avail min 658 MB — máy tải nặng suốt đợt (reboot giữa đợt + 13 lane song song + P1 rebuild + P3 DECODE).
- RAM-min của đợt là việc của T5/T9; T8 chỉ ghi số trong cửa sổ harness.

## §11. Tự kiểm DECODE — T8: 0 F (GO xác minh 3 nguồn; W1 xác minh riêng)

- DECODE-273: S1 mở 03:05Z (marker cả hai đường, 0 B); D1a driver-273 chạy trên #259 (start 03:11:26Z, long + normal-a/b/c/d att1 đều exit=0); **GO 03:40:34Z** (`MARKER DECODE-MEASURING GO (driver-273 ket thuc binh thuong)` trong driver-273.log + dòng trap cùng giờ). T8 xác minh GO bằng 3 nguồn: GO trong log P3 + marker vắng 2 lần cách 60 s (xác nhận 03:41:43Z) + gate-check PASS 03:42:00Z.
- **Reboot #78 trong cửa DECODE (03:06:26Z, S1→D1a):** #258 chết 1 phút sau khi S1 mở; driver-273 khởi động lại trên #259 03:11:26Z và ĐẶT LẠI marker (mtime marker 03:11Z). T8 không ghi gì trong cửa (chỉ đọc marker/log — waiter GO chỉ poll, không tạo file).
- **W1 (T4 attempt1 + attempt2 trên #258):** attempt1 ~02:50–02:54Z (~4 phút), attempt2 02:54–03:02:39Z (~8 phút). Mọi lần ghi của T8 đều ngoài cửa W1: kit build/selfcheck/fixtures/tests #258 xong trước S1 (trừ 2 lần chạy test bị marker-hold đúng luật — xem §10.1); kit re-point/selfcheck/fixtures/tests #259/harness/O8/bundle-rebuild đều sau GO 03:40:34Z. Test waiter-glob #258 (17/0/4) bắt đầu trước S1, S1 mở giữa chừng → W8c skip đúng luật, không ghi trong cửa. O8gate-glob #258 TỪ CHỐI chạy 2 lần (W1, rồi S1) — đúng luật.
- **T8: 0 F.** Phase-gate harness run 1: 17 kiểm / 0 hold / 0 mid-window; O8: 8 kiểm / 0 hold / 0 mid-window.
- DECODE tổng đợt này là việc của P3 (T8 không đếm). Repo-1 đổi trong cửa là việc của P3/P1 (T8 không đóng góp file repo-1 nào trong cửa; rebuild bundle của T8 ghi staging trong kit dir của mình, không chạm repo).

## §12. Bảng nộp đợt 273 (kiểm trên đĩa lúc viết LIMITS — số cuối xem báo cáo nộp của T8, parent kiểm lại)

| Cờ | Đường dẫn | Kích thước | md5 | mtime (Z) |
|---|---|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND273_T8_LIMITS.md` | (xem báo cáo nộp) | (xem báo cáo nộp) | viết ~04:15–04:19Z, gate-check PASS ngay trước khi viết |
| 2. `.done` | `docs/PHASE9_ROUND273_T8_LIMITS.md.done` | 0 B | — (file rỗng) | tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round273-t8.txt` | 34 B (1 entry + NUL) | xem báo cáo nộp | tạo sau khi LIMITS chốt |

- Boot lúc chốt: #259 (efb47299, btime 1796958386) — kiểm lại sau khi viết LIMITS, trước khi tạo `.done` (bài học §14.11-265).
- Harness 273: **5/5 pha exit=0** (webkit 84l10=0, webkit 85m4=0, chromium 84l10=0, chromium 85m4=0, chromium 86n2=0). O8: **3/3 run pass 21/21** (webkit1=0, webkit2=0, chromium=0). Chuỗi đề xuất: O8 **14 → 15**; 84l10-clean **2 → 3**; 86n2-clean **16 → 17**; stall 85m4 **sạch đợt thứ 18**.

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND273_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round273-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-273-T8-0 (mới — T8 TỰ SỬA, nhãn log stale):** `257T8` trong gate-check/wait-gate mang từ đợt 257 qua 16 đợt không ai sửa; đã sửa → `273T8` trong build-kit-273t8.sh (grep sau build 0 sót). Chỉ là text log — không ảnh hưởng logic, ghi để đợt sau khỏi mang tiếp.
- **F-268-T8-3 (cũ): CÒN MỞ — artifact bắn lặp delta=+2 TÁI HIỆN lần thứ 5 liên tiếp (2 lần trong đợt này).** Chromium 85m4 P4-lần2 (+2) + chromium 86n2 P4-lần3 (+2); chromium 84l10 W1-lần3 đợt này +1 (KHÔNG +2 — khác 269–272). Webkit 84l10/85m4 đợt này [1,1,1] toàn bộ (không +2). Script vẫn PASS (hạ-cánh-về-target=true). T8 không sửa script đo chung — ghi nhận đúng bản chất, không sửa số.
- **F-271-T8-1 (cũ): ĐÃ SỬA ở 272, CHỨNG LẠI ở 273 — chứng bằng grep + claim live.** build-kit-273t8.sh có quy tắc `round272-t8` → `round273-t8` + grep kiểm sau build (0 sót); claim label `t8-272` → `t8-273` (claim harness thật là `claim-t8-273-efb47299.txt`).
- **F-270-T8-2 (cũ): ĐÃ SỬA ở 271, CHỨNG LIVE LẠI ở 273.** (a) 0 `pkill` trong 3 driver (kill theo pgid); chứng live: O8 driver nhả vite lock đúng sau khi xong (trap nhả lock 04:11:51Z, curl 000000/000000). (b) T2 live-$SUM branch nay ĐÃ CHẠY LIVE lần 2 liên tiếp (fail-loud sau harness 50/0/0; md5 summary không đổi sau test — xem §10.1).
- **F-269-T8-1 (cũ): CÒN HIỆU LỰC.** rebuild-fixtures có `set -e` + verify sau mỗi encode. Chứng live đợt này: rebuild trên #259 4/4 VERIFY-OK exit 0 (sau wipe #25).
- **F-269-T8-2 (cũ): CÒN HIỆU LỰC — cơ chế báo hiệu :199 dùng thật lần thứ 5.** T8 claim 03:53Z, chạy đủ 5 pha, release sau khi xong; thư mục claim sạch. Không xung đột :199 đợt này (T56 claim sau, lúc 04:13Z — sau khi T8 xong).
- **F-268-T8-1 (cũ): CÒN HIỆU LỰC — chứng lại bằng test.** G3 SKIP trong `test-o8gate-glob-273t8.sh` dùng glob `POSTBOOT_PASS*`; test o8gate-glob chạy được đợt này trên #259: **9/9 PASS** (G5/G5b kiểm trực tiếp driver có glob + 2 danh sách dir DONG NHAT, đã bổ sung round273-t56).
- **F-268-T8-4 (cũ): ĐÃ SỬA GỐC (P1-269), THÊM BẰNG CHỨNG đợt này.** O8 3/3 run S2 TrackPanel=true (xem §6.3).
- **F-272-T8-1 (mới 272 — O8 không chạy được do thiếu postboot sau reboot giữa đợt): ĐÃ ĐƯỢC GIẢI QUYẾT VỀ PHÍA QUY TRÌNH đợt này.** T56 tạo POSTBOOT_PASS-efb47299 cho boot mới (03:44:00Z) + T5 poll0 #259 (03:11:22Z) — O8 gate của T8 PASS ngay poll 1 (04:08:35Z). Khác 272 (không lane nào tạo bằng chứng cho #256). Bài học đứng: sau reboot giữa đợt, lane O8 cần xác nhận bằng chứng postboot cho boot mới TRƯỚC khi launch O8 — đợt này T56/T5 đã làm đúng.
- **F-272-T8-2 (mới 272 — P2 W7 tái hiện làm FAIL pha): KHÔNG tái hiện đợt này.** Webkit 85m4 P2 PASS (reset 3.204 ms, extraEvents=[]) — video không chạm cuối trong cửa reset. Đề xuất cũ (loại event ended-at-duration khỏi đếm P2) vẫn để parent/T10 quyết — đợt này không có dữ kiện mới ủng hộ hay bác.
- **Src đổi giữa chừng (stabilizePreview.ts 03:59:06Z):** 3b2a5f0b → 29f227e4 sau GO (P1 arm O rep2), đúng ranh giới webkit/chromium của harness. Harness đo trên 2 phiên bản stabilizePreview.ts (webkit 3b2a5f0b, chromium 29f227e4); O8 đo trên `29f227e4` (cả 3 run — không đổi trong lúc O8). Người đổi: P1 (arm O) — T10/parent đối chiếu với P1. Không phải lỗi T8 (vite dev serve src hiện tại lúc launch); fix files không đổi nên verdict O8 không bị ảnh hưởng (xem §6.2).
- **Reboot #78 trong cửa DECODE + wipe #25:** ghi nhận sự kiện (P3/T10 phán về reboot; T8 chỉ ghi những gì tự kiểm: btime, boot_id, /tmp trống sau reboot). /tmp WIPE tổng 25 (#24 sau #77, #25 sau #78).
- **Xvfb :189 của T56 (pid 45186, start 04:13Z):** KHÔNG phải sót của T8 (O8 T8 xong 04:11:51Z, đã nhả lock + dọn :189/:197 của mình). T56 giữ vite lock lúc T8 kiểm — họ đang chạy O8 cross-check trên DA3R7cKv theo (q)-272 (sau khi T8 verify).
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8, ghi để parent nhớ).
