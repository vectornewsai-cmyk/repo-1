# PHASE9 ROUND 275 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness run 1 HOÀN CHỈNH 5/5 exit=0 trên #262 (webkit 84l10 E4 PASS, webkit 85m4 P5 2 mẫu, chromium 84l10 E4 PASS, chromium 85m4 P5 0 mẫu, chromium 86n2 P6 KHÔNG-KẸT) + O8 3/3 run pass 21/21 (webkit att1 + att2 + chromium) — OBJECT-FIT FIX TÁI-VERIFY O8 LẦN 3. F-268-T8-3 TÁI HIỆN: 1 lần delta +2 (chromium 85m4 P4-lần2) sau 1 đợt HẾT ở 274 — KHÔNG đóng hẳn. Reboot #81 (#261→#262) 09:07:30Z GIỮA cửa DECODE D1a — driver P3 chạy lại toàn bộ trên #262, GO 09:38:36Z. T8: 0 F trong cửa DECODE-275/W1 (margin sát nhất: suite cuối xong 08:46:11Z, marker S1 lên 08:46:12Z — 1 s).**
> Đợt mở 08:35:51Z 11/12/2026 (15:35:51 +07); FREEZE ~10:35:51Z; hạn cứng 11:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~10:15Z).

## §1. Verdict — ĐO MỚI 275 (parent quyết FINAL ở §14.2-275)

- **Harness 5 pha (run 1 DUY NHẤT, boot #262): 5/5 exit=0, HOÀN CHỈNH** — webkit 84l10 exit=0 (E4 PASS, W1 [1,1,1]), webkit 85m4 exit=0 (P2 W7 KHÔNG tái hiện lần 3 liên tiếp; P5 2 mẫu ~0,4 s), chromium 84l10 exit=0 (E4 PASS, W1 [1,1,1]), chromium 85m4 exit=0 (P5 0 mẫu; **P4-lần2 delta +2 — F-268-T8-3 tái hiện**), chromium 86n2 exit=0 (P6 KHÔNG-KẸT). ALL DONE 10:08:42Z, phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags ở pha nào; không WATCHDOG-137; không dòng DRIVER-EXIT. `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0` (webkit 86n2=-1 = skip theo thiết kế).
- **O8 — 3/3 run pass, FULL PASS:** webkit att1 **exit=0 (21/21)**, webkit att2 **exit=0 (21/21)**, chromium **exit=0 (21/21)**. O8 DONE 10:13:28Z. Gate PASS poll 1 qua route (i) `POSTBOOT_PASS-8dabb4a4` của T56. S2 `MaskPanel + TrackPanel đều hiện` cả 3 run; E0 sạch cả 3 run. **Object-fit fix TÁI-VERIFY O8 lần 3** — fix files preview.tsx `fc77a247` + styles.css `6252a9a3` byte-identical với 273/274 (xem §6.2 + §8).
- **F-268-T8-3 — TÁI HIỆN (headline đợt này):** 1 lần delta +2 trong 15 lần đo (chromium 85m4 P4-lần2, 10:03:46Z; 14 lần còn lại đều +1) — sau đúng 1 đợt HẾT ở 274, đúng cảnh báo của T8-274 ("artifact từng biến mất 1 pha rồi quay lại; theo dõi thêm 1 đợt trước khi đóng hẳn"). Đề xuất: **KHÔNG đóng hẳn; ghi tái hiện, tiếp tục theo dõi**. Xem §5.4 + §14.
- **Đề xuất chuỗi (parent quyết):** O8 **16 → 17** (FULL PASS 3/3 của OWNER, lần tăng thứ 3 liên tiếp); 84l10-clean **4 → 5** (E4 PASS cả hai engine); 86n2-clean **18 → 19** (cr 86n2 P6 KHÔNG-KẸT); stall 85m4 **sạch đợt thứ 20** (wk P5 2 mẫu + cr P5 0 mẫu; 0 restart do stall).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-274 (aggregate-274 78.178 B / `f7f587fd`, ĐỢT SẠCH #52)

- Đợt 274 = ĐỢT SẠCH #52; r274 = 13/28/28/27; 204–274 = 902/3.535/3.292/3.245. O8 15 → 16 (owner 3/3 FULL PASS 21/21 + T56 cross-check 3/3 PASS 21/21 khớp từng số — object-fit fix TÁI-VERIFY O8 lần 2); 84l10-clean 3 → 4; 86n2-clean 17 → 18; stall 85m4 sạch đợt thứ 19. DECODE 294 → 299 (5 F); W1 1 vi phạm kỷ luật F-274-P3-1, chuỗi 0-vi-phạm GIỮ 0. OUTAGE GIỮ 32. CA #112 KHÔNG TÍNH (nhạy); F-218 64 → 65; (c2) GIỮ 16. (m) #259 = 1 FINAL (n → 140/170); #260 = 0 QUAN SÁT. E-247 GIỮ 24. Reboot #79/#80 THẬT. (q) parent-274 = 81.
- Bàn giao (q)-274 cho T8-275: "harness/O8 trên boot sống; theo dõi F-268-T8-3 (HẾT đợt 274 — theo dõi thêm 1 đợt trước khi đóng hẳn)". Brief đợt này giao boot #261 — T8 dựng kit cho #261, nhưng reboot #81 giữa cửa DECODE đổi boot sống thành **#262**; mọi đo harness/O8 đợt này trên **#262** (xem §3).
- **Đính chính (p)(3)-274 ghi nhận:** T8-274 ghi T56 O8 cross-check att2 bị reboot #80 cắt là SAI — T56 DONE 07:06:30Z, reboot #80 lúc 07:06:48Z, 18 s SAU khi cross-check xong; cross-check 274 đủ 3/3 PASS. T8-275 không lặp lại lỗi suy đoán trạng thái lane khác từ mtime log.

## §3. Boot — kit dựng trên #261; reboot #81 giữa DECODE; đo trên #262

| Boot | boot_id (8 ký tự đầu) | btime (Z) | Sống | T8 đo gì |
|---|---|---|---|---|
| #261 | eab773e5 | 07:06:48 (1796972808) | sống 7.242 s (chết 09:07:30Z, reboot #81) | kit build + selfcheck + fixtures 4/4 + 4/4 suite test (trước S1) |
| #262 | 8dabb4a4 | 09:07:30 (1796980050) | đang sống (kiểm 09:08Z → 10:14Z) | selfcheck + fixtures 4/4 (lại) + harness run 1 (5/5) + fail-loud sau harness 50/0/0 + O8 3/3 |

- **Reboot #81 #261→#262 lúc 09:07:30Z — GIỮA cửa DECODE D1a** (driver-275 lượt 1 start 08:49:09Z trên #261: long att1 OK 08:54:06Z, normal-a OK 08:59:40Z, normal-b OK 09:04:32Z; normal-c bị reboot cắt). Marker DECODE sót từ #261; driver lượt 2 start 09:08:50Z trên #262, cảnh báo marker stale, đặt lại marker, chạy lại TOÀN BỘ (long OK 09:14:01Z, normal-a OK 09:19:55Z, normal-b OK 09:26:34Z, normal-c OK 09:32:56Z, normal-d OK 09:38:36Z), **GO 09:38:36Z** (`MARKER DECODE-MEASURING GO (driver-275 ket thuc binh thuong)` trong driver-275.log). /tmp WIPE sau reboot #81 — fixture rebuild lại trên #262.
- Watcher của T8 (chỉ in stdout, không ghi file; GO chỉ grep DLOG `driver-275.log` — sửa F-274-T8-0) bị service restart giết lúc ~09:07:55Z cùng reboot; T8 dựng watcher mới trên #262. Gate-check trước mọi lần ghi đều in boot hiện tại — re-point kit sang #262 chỉ làm sau GO + W1 đóng (09:52:28Z).
- Đánh số reboot theo chuẩn P4: #81 = #261→#262. Kernel 7.0.0-56-generic xuyên suốt.

## §4. Đối chiếu các lane đã nộp (đọc, không phải số của T8)

- **T56-275: POSTBOOT #262 ĐÃ CÓ (route i cho O8 của T8).** `POSTBOOT_PASS-8dabb4a4` 1.752 B, mtime 09:52:42Z ("POSTBOOT #262 PASS", btime 1796980050). T5 poll0 cho #262 (`t5-postboot-poll0-8dabb4a4.log`, `KET LUAN: DU DIEU KIEN chay WebKit`, replay xong trước poll0: dpkg 1569, GST 269) nằm trong dir round275-t56 — route (iii) cũng sẵn. Poll0 cho #261 trước đó là `CHUA DU` (apt replay chưa xong lúc 07:06:48Z).
- **P1-275: ĐÃ NỘP LIMITS** (đóng 10:08Z): arm P BÁC theo prereg, H1 VẪN MỞ; patch sub-pixel đã áp vào stabilizePreview.ts (xem §8 — src đổi 2 lần trong đợt). Bundle dist/ nay là `index-C8GarxbG.js` (build 08:43Z).
- **P3-275 / T4-275 / các lane khác:** lúc T8 viết (~10:15Z) đã có LIMITS của P1, P3, P4, T01, T1, T2, T4, T5, T7, T9 trên đĩa. T56 cross-check O8 đợt này: T8 chưa kiểm trạng thái lúc viết — đối chiếu là việc của T10/parent lúc đóng (bài học đính chính (p)(3)-274: không suy đoán).

## §5. Harness 5 pha — run 1 DUY NHẤT, 5/5 exit=0, HOÀN CHỈNH, trên #262

### §5.0 Driver — launch sau GO + sau W1 đóng, BOOT-CHECK-OK #262, claim :199 mới

- **Driver launch 09:53:35Z (gate-check PASS 09:53:35Z, sau khi W1 đóng ~09:50:43Z + xác nhận vắng 3 lần cách 30 s lúc 09:51:13/09:51:43/09:52:13Z), BOOT-CHECK-OK (#262)** — kit re-point sang #262 lúc 09:52:28Z (sed eab773e5→8dabb4a4, btime 1796972808→1796980050; grep sau re-point: 0 sót eab773e5 trong kit scripts ngoài build-kit). CHECK-FRESH-OK (smoke: `OK maxspan=0s wd=0 maxgap=0s`). **XVFB-199-CLAIM-OK ngay**: claim `claim-t8-275-8dabb4a4.txt` — nhãn round ĐÚNG.
- **ALL DONE 10:08:42Z: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** PHASE-GATE-TONG-KET: kiểm=17 hold=0 mid-window=0. Không live_diags ở pha nào; không WATCHDOG-137; không dòng DRIVER-EXIT. Vite lock nhả sau mỗi pha (release_gate_rc=0 cả 5 pha).
- Src lúc chạy: preview.tsx **fc77a247** + styles.css **6252a9a3** KHÔNG ĐỔI cả đợt; stabilizePreview.ts **a90bb552** lúc launch → **bf510ba3** (mtime 10:00:02Z, giữa pha webkit 85m4 — P1 sửa src giữa harness, xem §8). Harness chạy trên vite dev (serve src trực tiếp).
- Summary `smoke/run-webkit-summary.txt` 24.706 B / md5 `9de3d952` (không đổi sau fail-loud).

### §5.1 WebKit 84l10 — PASS (E4 PASS; W1 [1,1,1]) — acquire 09:53:39Z, exit=0 end 09:56:04Z

- **W1 3/3 PASS** — lần1 delta +1 (0→1); lần2 delta +1 (1→2); lần3 delta +1 (2→3). Hạ-cánh-về-target=true cả ba; errors=0. **KHÔNG +2**.
- **W2 PASS** — playhead cuối=30 (tới cuối=true), restart tự nhiên Δ=0, errors=0.
- **E4 PASS — `reachedEnd=true`** (tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0). JSON ok=True.

### §5.2 WebKit 85m4 — PASS (P2 W7 KHÔNG tái hiện lần 3 liên tiếp; P5 2 mẫu) — exit=0 end 10:00:27Z, live_diags=0

- P1 PASS (extraEvents=[]); P2 **PASS** — reset xong 1.590 ms, extraEvents=[] (**W7-TÁI-HIỆN KHÔNG xảy ra — đợt thứ 3 liên tiếp sạch** sau 273/274); P3 PASS (0 restart); P4-lần1/2/3 PASS (delta +1 cả ba); **P5 PASS — seek kẹt dài nhất 2 mẫu (~0,4 s), extraEvents=[] — 0 restart do stall**. JSON ok=True.

### §5.3 Chromium 84l10 — PASS (E4 PASS; W1 [1,1,1]) — exit=0 end 10:02:05Z

- W1-lần1 PASS (delta +1, 0→1); W1-lần2 PASS (delta +1, 2→3); W1-lần3 PASS (delta +1, 4→5). **KHÔNG +2**. Hạ-cánh-về-target=true cả ba.
- W2 PASS (playhead cuối=29,933, Δ=0, errors=0); **E4 PASS** (tới cuối=true, playing cuối=false, restartEndedVideo 6→6 sau 3 s, ct cuối=4, ended=false, errors=0). JSON ok=True.

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu; **F-268-T8-3 TÁI HIỆN ở P4-lần2**) — exit=0 end 10:04:33Z, live_diags=0

- P1 PASS (extraEvents=[]), P2 PASS (reset xong 518 ms, extraEvents=[]), P3 PASS (0 restart), P4-lần1 PASS (delta +1), P4-lần2 PASS (**delta +2** — **F-268-T8-3 TÁI HIỆN**, 10:03:46Z, ct=2,24, hạ-cánh-về-target=true, errors=0), P4-lần3 PASS (delta +1), **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s)**, extraEvents=[]. JSON ok=True.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT; F-268-T8-3 không tái hiện ở pha này) — exit=0 end 10:08:41Z, live_diags=0

- P3 PASS (extraEvents=[]), P4-lần1/2/3 PASS (delta +1 cả ba), P5 PASS (seek kẹt dài nhất 0 mẫu), **P6 KHÔNG-KẸT** (element phát thường suốt 90 s chờ — 0 restart; playhead=30, ct=30, paused=true suốt; after-landing 10 s n=48/50, ct=30, seeking=false). JSON ok=True.

## §6. O8 — 3/3 run pass, FULL PASS (tái-verify object-fit fix)

### §6.0 O8 — trạng thái + gate (PASS poll 1, route i)

- **O8 DONE 10:13:28Z, webkit1=0 webkit2=0 chromium=0 (3/3 run pass).** Driver start 10:10:14Z, BOOT-CHECK-OK (#262); **O8-GATE PASS poll 1 (10:10:16Z)** qua route (i) — `POSTBOOT_PASS-8dabb4a4` của T56 (1.752 B, mtime 09:52:42Z), gst_so=269, gst_deb=269, inspect=1624, dpkg=1569. Route (iii) cũng sẵn (T5 poll0-8dabb4a4, `DU DIEU KIEN`). Lock acquire 10:10:14Z, release 10:13:28Z (vite sau release curl5560=000000 curl5554=000000). Att1 10:10:16–10:11:20Z; att2 10:11:21–10:12:26Z; chromium 10:12:26–10:13:28Z. Không chạy probe S1 (cả 2 att webkit PASS — driver bỏ qua theo thiết kế).
- Src lúc chạy: preview.tsx **fc77a247**, styles.css **6252a9a3**, stabilizePreview.ts **bf510ba3** (bản sau sửa 10:00:02Z).

### §6.1 O8 — giá trị đo (att1 vs att2 WebKit + Chromium) — 21/21 cả 3 run

- **WebKit att1 (exit=0): 21/21 True.** JSON `o8w-clicktest-report-attempt1.json` 10.253 B (`run.bootId=8dabb4a4`, pid 43321). S2 `MaskPanel + TrackPanel đều hiện` PASS; **E0 PASS**.
- **WebKit att2 (exit=0): 21/21 True.** JSON `o8w-clicktest-report-attempt2.json` 10.254 B (pid 44058). Cùng danh sách 21 bước, tất cả True.
- **Chromium (exit=0): 21/21 True.** JSON `o8-clicktest-report-chromium.json` 12.618 B (pid 44761). Precheck: `previewFix=True` (preview.tsx có marker 'đợt 87'), hint 8/8 keys merged. **E0 PASS**.

### §6.2 O8 — verdict tái-verify object-fit fix (parent quyết): FIX TÁI-VERIFY LẦN 3

- **Kết luận:** object-fit fix **TÁI-VERIFY O8 lần 3** (3/3 run 21/21). Phạm vi đo chính xác:
  - (a) O8 serve vite dev src trực tiếp, KHÔNG serve file dist. Fix files **preview.tsx `fc77a247` + styles.css `6252a9a3` byte-identical với src đã verify ở 273 + tái-verify ở 274** (kiểm trước harness + trước O8 + sau O8 — không đổi).
  - (b) Bundle dist/ đợt này là `index-C8GarxbG.js` (1.861.705 B, md5 `748c70b4`, mtime 08:43Z — P1 build sau khi áp patch arm P; không còn DA3R7cKv trong dist/). O8 không serve bundle này; verdict gắn với fix files ở (a), không gắn với bundle.
  - (c) Src lúc O8 chạy có stabilizePreview.ts `bf510ba3` — khác bản lúc verify 273/274 (`29f227e4`) do patch arm P của P1-275; file này không thuộc fix, không nằm trên đường O8 kiểm (mask/track).
- **Đề xuất: O8 16 → 17.** 3/3 run pass của OWNER lần thứ 3 liên tiếp (273: 14 → 15; 274: 15 → 16; 275: 16 → 17).

### §6.3 O8 — S2 TrackPanel vẫn hiện (không hồi quy F-268-T8-4)

- S2 `MaskPanel + TrackPanel đều hiện` PASS 3/3 run O8 độc lập đợt này. F-268-T8-4 vẫn sửa gốc (P1-269); cộng dồn thêm 3/3 run đợt này. Không có bằng chứng hồi quy.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi (run hoàn chỉnh duy nhất của owner)

- **Stall 85m4: SẠCH đợt thứ 20 (đề xuất).** wk P5 2 mẫu (~0,4 s) + cr P5 0 mẫu — cả hai PASS, 0 restart do stall (extraEvents=[] cả hai; wk P2 W7 không tái hiện lần 3 liên tiếp).
- **86n2-clean: 18 → 19 (đề xuất).** cr 86n2 P6 KHÔNG-KẸT (0 restart trong 90 s chờ + 10 s after-landing).
- **84l10-clean: 4 → 5 (đề xuất).** wk E4 PASS + cr E4 PASS.

## §8. Bundle + src — bundle mới C8GarxbG (P1); stabilizePreview đổi 2 lần trong đợt

- **Bundle dist/: `index-C8GarxbG.js`** 1.861.705 B, md5 `748c70b480895a605de6b97a09fb2c82`, mtime 08:43Z (P1-275 build sau patch arm P). DA3R7cKv không còn trong dist/.
- **Src drift trong đợt 275:** preview.tsx `fc77a247` + styles.css `6252a9a3` không đổi. stabilizePreview.ts: `29f227e4` (cuối 274) → **`a90bb552`** (mtime 08:38:09Z, patch arm P của P1) → **`bf510ba3`** (mtime 10:00:02Z, giữa pha webkit 85m4 của harness). Hệ quả đo lường: pha webkit 84l10 + phần lớn webkit 85m4 đo trên a90bb552; các pha chromium + O8 đo trên bf510ba3. Fix files không đổi nên verdict O8/harness về object-fit không bị ảnh hưởng; ghi rõ để parent đối chiếu.
- **T8 không rebuild bundle đợt này** (như 274).

## §9. Postboot + selfcheck — kiểm trực tiếp trên #261 và #262

- **Selfcheck #261** (08:39:18Z, 986 B): **3/6 lib** (thiếu libgstreamer/libEGL/libdw), gst-inspect VANG, plugin dir 0, dpkg 1608, cache 154, lists 19, MemAvailable 703 MB, Balloon 4.764.752 kB — apt replay chưa xong trên #261 lúc đó (khớp poll0 `CHUA DU` của T5). Debroot nguyên vẹn (269 plugin, 79 libgst*) nên WebKit qua debroot vẫn sẵn sàng.
- **Selfcheck #262** (09:52:48Z, 928 B): **6/6 lib CÓ**, gst-inspect 1624, plugin dir 269, libgst* 79, dpkg 1569, cache 210, lists 37, MemAvailable 1.486 MB, Balloon 4.645.024 kB — replay đã xong trước poll0 (khớp T56 POSTBOOT_PASS-8dabb4a4: selfcheck của họ 6/6, GST 1624/269, dpkg 1569).

## §10. Suite + sức khỏe cell

### §10.1 Suite kiểm kit — 4/4 CHẠY ĐƯỢC trên #261 (trước S1) + fail-loud sau harness trên #262

| Suite | Kết quả |
|---|---|
| test-fail-loud | **48/0/0** (08:40Z, #261, trước harness) + **50/0/0 SAU harness** (10:09:52Z, #262 — live $SUM branch lần thứ 5 liên tiếp; md5 summary `9de3d952` không đổi sau test) |
| test-bootcheck-waiter | **16/16** (08:41Z, #261) |
| test-waiter-glob | **21/0/0** (boot test=eab773e5; gate-check 08:41:59Z, xong ~08:45Z — trước S1 08:46:12Z) |
| test-o8gate-glob | **9/9** (gate-check 08:46:06Z, xong 08:46:11Z — **1 s trước khi marker S1 lên 08:46:12Z**, xem §11) |

### §10.2 Kit — build cho #261 đầu đợt, re-point sang #262 sau reboot #81

- Kit `round275-t8/` dựng từ round274-t8 bằng `build-kit-275t8.sh` (chỉ copy script; sed 274→275, boot #261 eab773e5; waiter deadline 08:35 → 11:35; O8 driver GIỮ round cũ + BỔ SUNG round275-t56/t5; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round274-t8/274t8/274T8/claim t8-274/f4abdf9b ngoài build-kit; POSTBOOT_PASS* glob ×9; 0 pkill trong 3 driver). Build xong ~08:39Z, trước S1.
- **Re-point #262** (09:52:28Z, sau GO + W1 đóng, gate-check PASS trước): sed eab773e5→8dabb4a4 + btime trong kit scripts (kể cả run-webkit-275t8-5pha.sh — glob `*275t8.sh` không chạm file `-5pha`, T8 bắt được qua grep và sửa riêng); grep sau re-point: 0 sót eab773e5/1796972808 ngoài build-kit + smoke extract cũ.
- Fixture rebuild 2 lần (F-269-T8-1: `set -e` + verify sau mỗi encode): trên #261 08:39Z **4/4 VERIFY-OK** + trên #262 09:53Z **4/4 VERIFY-OK** (hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549 — khớp kỳ vọng đợt 125 cả hai lần).
- Vite lock: ticket `t8-round275` (harness acquire/release bình thường cả 5 pha; O8 acquire 10:10:14Z, nhả 10:13:28Z). Claim :199 `claim-t8-275-8dabb4a4.txt` đã release — thư mục claim sạch (chỉ còn PROTOCOL.md + 2 script).

### §10.3 RAM sampler trong harness (run 1, #262)

- `smoke/ram-275t8-webkit.log`: **31 mẫu** (09:53:35–10:08:37Z). MemAvailable min **552 MB** (10:08:07Z, pha chromium 86n2), đầu 1.607 MB, cuối 2.267 MB; balloon ~4,06–4,68 triệu kB; load5 cuối 3,59.

## §11. Tự kiểm DECODE/W1 — T8: 0 F

- DECODE-275: S1 marker lên **08:46:12Z** (cả hai đường); D1a lượt 1 driver-275 start 08:49:09Z trên #261, bị reboot #81 cắt 09:07:30Z; D1a lượt 2 start 09:08:50Z trên #262; **GO 09:38:36Z** (DLOG driver-275.log, normal-d att1 exit=0). T8 xác minh GO bằng DLOG thật + marker vắng + gate-check PASS trước khi ghi/launch (watcher chỉ grep DLOG — sửa F-274-T8-0; watcher không ghi file, chỉ in stdout).
- **Sát cửa nhất đợt này:** test-o8gate-glob xong 08:46:11Z, marker S1 lên 08:46:12Z — **margin 1 s**. Gate-check của test (08:46:06Z) thấy marker vắng đúng sự thật; mọi lần ghi của test đều trước khi marker lên. Không lần ghi nào của T8 rơi vào cửa DECODE (cả hai lượt D1a).
- **W1 (T4, 3 attempt trên #262, theo watcher 30 s của T8):** att1 ~09:39:12–09:42:12Z, att2 ~09:43:12–09:46:42Z, att3 ~09:47:42–09:50:43Z (khoảng hở ~30–60 s giữa các attempt là marker gỡ tạm). Mọi lần ghi của T8 đều ngoài cửa W1: kit/suite xong trước S1; re-point + selfcheck + fixtures + harness launch 09:53:35Z (sau khi W1 đóng + xác nhận vắng 3 lần); O8 10:10:14Z.
- **T8: 0 F.** Phase-gate harness: 17 kiểm / 0 hold / 0 mid-window. Mọi ghi file qua gate-check với `|| exit 1` thật sự (bài học F-274-P3-1/T9).

## §12. Bảng nộp đợt 275 (số cuối xem báo cáo nộp của T8, parent kiểm lại)

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND275_T8_LIMITS.md` | viết ~10:15Z, gate-check PASS ngay trước khi ghi |
| 2. `.done` | `docs/PHASE9_ROUND275_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round275-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo harness/O8: **#262** (8dabb4a4, btime 1796980050); boot lúc chốt nộp kiểm lại trước khi tạo `.done`.
- Harness 275: **5/5 pha exit=0**. O8: **3/3 run pass 21/21**. Chuỗi đề xuất: O8 **16 → 17**; 84l10-clean **4 → 5**; 86n2-clean **18 → 19**; stall 85m4 **sạch đợt thứ 20**. **F-268-T8-3 TÁI HIỆN** (1 lần +2).

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND275_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round275-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-268-T8-3 (cũ): TÁI HIỆN Ở ĐỢT 275 — 1 lần delta=+2 (chromium 85m4 P4-lần2, 10:03:46Z) trong 15 lần đo; 14 lần còn lại +1.** Sau 5 đợt tái hiện liên tiếp (269–273), 1 đợt HẾT (274), nay tái hiện lại đúng pha chromium 85m4 như 273. Script vẫn PASS (hạ-cánh-về-target=true). Đề xuất: **không đóng hẳn**; ghi tái hiện sau 1 đợt hết; tiếp tục theo dõi — artifact bắn lặp là tính chất ngắt quãng, 1 đợt sạch không đủ để đóng (đúng cảnh báo T8-274).
- **Reboot #81 giữa DECODE D1a (09:07:30Z):** driver P3 tự khôi phục (cảnh báo marker stale, chạy lại toàn bộ, GO 09:38:36Z). Hệ quả cho T8: kit re-point #261→#262 + fixtures/selfcheck làm lại; harness bắt đầu 09:53Z thay vì ~09:20Z nếu không reboot — vẫn trước FREEZE. Watcher T8 bị giết cùng service restart; watcher mới dựng trên #262, không mất bằng chứng (mọi số đo flush về kit dir).
- **Margin S1 1 s (suite cuối xong 08:46:11Z, marker lên 08:46:12Z):** sát nhất từ trước tới nay (274: 22 s). Nguyên nhân: S1 đợt này mở sớm hơn nhịp thường (~10 phút sau khi đợt mở, thay vì ~17 phút) trong khi test-waiter-glob chạy ~4 phút. Bài học: chạy test-o8gate-glob (nhanh, ~5 s) TRƯỚC test-waiter-glob (chậm), hoặc bỏ suite chậm khi S1 có thể mở sớm; gate-check trước mỗi suite là thứ giữ T8 ở 0 F đợt này.
- **F-274-T8-0 (cũ — GO-watcher match nhầm chữ trong script): ĐÃ SỬA.** Watcher 275 chỉ grep DLOG `driver-275.log` và không ghi file (chỉ stdout); GO xác minh đúng dòng DLOG thật 09:38:36Z.
- **Đính chính (p)(3)-274 ghi nhận** (xem §2): T56 cross-check 274 không bị reboot cắt; T8-275 không suy đoán trạng thái lane khác.
- **F-272-T8-2 (cũ — P2 W7): KHÔNG tái hiện đợt thứ 3 liên tiếp** (273/274/275 đều sạch; wk P2 reset 1.590 ms PASS).
- **Src đổi giữa harness** (stabilizePreview.ts mtime 10:00:02Z, giữa pha webkit 85m4): như 273, khác 274. Fix files không đổi; ghi rõ phạm vi đo ở §8.
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8, ghi để parent nhớ).
