# PHASE9 ROUND 276 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness run 1 HOÀN CHỈNH 5/5 exit=0 trên #263 (webkit 84l10 E4 PASS, webkit 85m4 P5 4 mẫu, chromium 84l10 E4 PASS, chromium 85m4 P5 CÓ-RESTART ended-at-duration seek 0 mẫu, chromium 86n2 P6 KHÔNG-KẸT) + O8 2/3 run pass 21/21 (webkit att1 TIMEOUT exit=124 kẹt S2 import; att2 + chromium 21/21) — KHÔNG FULL PASS, đề xuất O8 GIỮ 17. F-268-T8-3 TÁI HIỆN 2 lần delta +2/15 (chromium 84l10 W1-lần2 + chromium 86n2 P4-lần3) — KHÔNG đóng hẳn. POSTBOOT #263 chưa PASS (poll0 CHUA DU, thiếu libEGL) — O8 gate qua thay thế chuẩn harness-6/6-on-boot (F-245-T8-1). T8: 0 F trong DECODE-276/W1.**
> Đợt mở 11:35:51Z 11/12/2026 (18:35:51 +07); FREEZE ~13:35:51Z; hạn cứng 14:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~13:00Z).

## §1. Verdict — ĐO MỚI 276 (parent quyết FINAL ở §14.2-276)

- **Harness 5 pha (run 1 DUY NHẤT, boot #263): 5/5 exit=0, HOÀN CHỈNH** — webkit 84l10 exit=0 (E4 PASS, W1 [1,1,1]), webkit 85m4 exit=0 (P2 W7 KHÔNG tái hiện lần 4 liên tiếp; P5 4 mẫu ~0,8 s), chromium 84l10 exit=0 (E4 PASS; **W1-lần2 delta +2 — F-268-T8-3**), chromium 85m4 exit=0 (P5 **CÓ-RESTART +1 ended-at-duration**, seek kẹt 0 mẫu — xem §5.4), chromium 86n2 exit=0 (P6 KHÔNG-KẸT; **P4-lần3 delta +2 — F-268-T8-3**). ALL DONE 12:47:19Z, phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags; không WATCHDOG-137. `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.
- **O8 — 2/3 run pass, KHÔNG FULL PASS:** webkit att1 **exit=124 TIMEOUT** (kẹt ở S2 import `page.setInputFiles` từ 12:48:25Z, timeout 480 s lúc 12:56:11Z; JSON 1.861 B), webkit att2 **exit=0 (21/21)**, chromium **exit=0 (21/21)**. O8 DONE 12:58:51Z. Probe S1 sau att1 exit=0 (S1 ok, storeAlive, 0 pageErrs) — att2 chạy ngay sau đó PASS trọn, nên att1 là hang thoáng qua ở import WebKit, không phải hồi quy S1/S2/mask-track (S2 `MaskPanel + TrackPanel đều hiện` + E0 sạch ở cả 2 run hoàn thành). Gate PASS poll 1 qua thay thế chuẩn `harness-6/6-on-boot (F-245-T8-1-standard)` vì chưa có `POSTBOOT_PASS-1dedbcc6` (xem §4/§6.0).
- **F-268-T8-3 — TÁI HIỆN 2 lần (headline):** 2 lần delta +2 trong 15 lần đo (chromium 84l10 W1-lần2 12:40:06Z + chromium 86n2 P4-lần3 12:44:48Z; 13 lần còn lại +1) — đợt thứ 2 liên tiếp tái hiện sau 275 (1 lần), sau 1 đợt HẾT ở 274. Đề xuất: **KHÔNG đóng hẳn; tiếp tục theo dõi**. Xem §5.3/§5.5/§14.
- **Đề xuất chuỗi (parent quyết):** O8 **GIỮ 17** (2/3, không FULL PASS — chuỗi tăng 3 đợt liên tiếp dừng, không gãy về 0 vì 2 run hoàn thành đều 21/21; parent phán); 84l10-clean **5 → 6** (E4 PASS cả hai engine); 86n2-clean **19 → 20** (cr 86n2 P6 KHÔNG-KẸT); stall 85m4 **sạch đợt thứ 21 với caveat** (wk P5 4 mẫu PASS; cr P5 có restart ended-at-duration nhưng seek kẹt 0 mẫu — không phải stall; parent phán có tính sạch hay không, xem §7).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-275 (aggregate-275 45.819 B / `d995ea40`, ĐỢT KHÔNG SẠCH, chuỗi sạch dừng #52)

- Đợt 275: r275 = 14/31/31/29; 204–275 = 916/3.566/3.321/3.274. O8 16 → 17 (owner 3/3 FULL PASS 21/21 + T56 cross-check 3/3 — object-fit fix TÁI-VERIFY lần 3); 84l10-clean 4 → 5; 86n2-clean 18 → 19; stall 85m4 sạch đợt 20. DECODE 299 → 299 (0 F); W1 1 vi phạm F-275-P3-1, chuỗi 0-vi-phạm GIỮ 0. OUTAGE GIỮ 32. (m) #260 = 0 FINAL (n → 140/171). Bundle C8GarxbG; preview.tsx `fc77a247` + styles.css `6252a9a3`.
- Bàn giao (q)-275 cho T8-276: "harness/O8 trên boot sống; F-268-T8-3 tái hiện — tiếp tục theo dõi, không đóng hẳn". Boot sống khi đợt mở là **#263** (1dedbcc6, btime 1796988626 = 11:30:26Z) — #262 (8dabb4a4) đã chết trước khi đợt mở (reboot #82 theo đánh số nối tiếp #81; #262 sống 8.576 s). Brief giao đúng boot này; T8 tự xác minh `uptime -s` 11:30:26Z + boot_id khớp, kit dựng thẳng cho #263, không re-point giữa đợt. Kernel kiểm qua selfcheck/driver xuyên suốt cùng boot.

## §3. Boot #263 — kit dựng thẳng, đo toàn bộ trên #263

| Boot | boot_id (8 ký tự đầu) | btime (Z) | Sống | T8 đo gì |
|---|---|---|---|---|
| #262 | 8dabb4a4 | 09:07:30 (1796980050) | chết trước đợt 276 (sống 8.576 s) | — (POSTBOOT_FINAL của T56-276 ghi nhận) |
| #263 | 1dedbcc6 | 11:30:26 (1796988626) | đang sống (kiểm 11:37Z → 12:59Z, không reboot giữa đợt) | kit + selfcheck ×2 + fixtures 4/4 + 4/4 suite + harness run 1 (5/5) + fail-loud sau harness 50/0/0 + O8 2/3 |

- Kit `round276-t8/` dựng từ round275-t8 bằng `build-kit-276t8.sh` (chỉ copy script; sed 275→276, boot #263 1dedbcc6/btime 1796988626; waiter deadline 11:35 → 14:35; O8 driver GIỮ round cũ + BỔ SUNG round276-t56/t5 lên đầu cả 2 danh sách; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round275-t8/275t8/8dabb4a4/1796980050/t8-275/275T8 ngoài build-kit; POSTBOOT_PASS* glob ×9; 0 pkill trong 3 driver). Build xong ~11:39Z, trước S1.
- Fixture rebuild trên #263 11:40Z **4/4 VERIFY-OK** (hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549 — khớp kỳ vọng đợt 125). Vite lock ticket `t8-round276`; claim :199 `claim-t8-276-1dedbcc6.txt` đã release sau harness.

## §4. POSTBOOT #263 — CHƯA PASS lúc T8 đo (gate O8 qua thay thế chuẩn)

- **Selfcheck #263 lần 1** (11:39:34Z, 991 B): **0/6 lib** (thiếu cả 6), gst-inspect VANG, plugin dir 0, dpkg.log 2 dòng, cache 210, lists 3, MemAvailable 1.073 MB — apt replay chưa chạy lúc boot +9 phút.
- **Selfcheck #263 lần 2** (12:27:01Z, 931 B): **5/6 lib** (chỉ thiếu libEGL), gst-inspect 1.266 dòng, plugin dir hệ thống 119, libgst* 36, dpkg.log 1.729 dòng, cache 203, lists 30, MemAvailable 934 MB — replay gần xong nhưng libEGL vẫn thiếu.
- **T56-276:** `t5-postboot-poll0-1dedbcc6.log` (896 B) = `KET LUAN: CHUA DU` (FAIL libs libEGL.so.1; FAIL apt chưa cài gstreamer1.0-plugins-bad/gl, libwebkitgtk-6.0-4, libgtk-4-media-gstreamer; GST debroot 269 đủ isomp4+libav). Không có `POSTBOOT_PASS-1dedbcc6` trong round276-t56/t5 lúc O8 chạy (12:48Z) — chỉ có `POSTBOOT_FINAL-8dabb4a4-T56-276.txt` cho boot cũ. T4 poll cũng ghi `postboot_exit=1, gate0=khong-dat` xuyên suốt tới 12:58Z.
- Hệ quả: O8 gate không qua route (i)/(iii), qua **thay thế chuẩn F-245-T8-1** (harness 5/5 exit=0 trên chính boot này + selfcheck boot này tồn tại) — đúng cơ chế đã cài trong driver, không tự mở rộng. WebKit harness/O8 chạy qua debroot (GST 269) nên vẫn đo được; verdict POSTBOOT #263 thuộc T56/T5/parent.

## §5. Harness 5 pha — run 1 DUY NHẤT, 5/5 exit=0, HOÀN CHỈNH, trên #263

### §5.0 Driver — launch sau GO, W1 chưa từng xuất hiện, BOOT-CHECK-OK #263

- **Driver launch 12:33:41Z** (gate-check PASS 12:33:40Z). DECODE GO 12:22:19Z; T8 chờ W1 từ 12:22Z tới 12:33Z — **marker W1 không xuất hiện lần nào** (T4 gate0 không đạt do POSTBOOT, poll #73 12:32Z vẫn `gate0=khong-dat`). Để kịp FREEZE, T8 launch harness thay vì chờ T4 .done vô hạn; phase-gate từng pha + vite lock queue bảo vệ kỷ luật (phase-gate tổng kết 17 kiểm / 0 hold / 0 mid-window; mọi pha GATE-CHECK đều ghi "T4 khong giu lock"). Đây là lệch nhịp so với 275 (launch sau W1 đóng) — ghi rõ để parent/T4 đối chiếu; không ghi nào của T8 rơi vào cửa W1 vì cửa chưa mở (xem §11).
- **ALL DONE 12:47:19Z: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** Không live_diags; không WATCHDOG-137; vite lock nhả sau mỗi pha (release_gate_rc=0 cả 5 pha). CHECK-FRESH-OK; XVFB-199-CLAIM-OK nhãn round đúng.
- Src lúc chạy: preview.tsx **230e9209** (đổi từ `fc77a247` của 275 — P1-276 sửa trước harness), styles.css **6252a9a3** không đổi, stabilizePreview.ts **3cc654bd** lúc launch (đã đổi trong đợt: `7d77ff14` lúc kiểm 11:44Z → `3cc654bd` lúc 12:33Z). Harness chạy vite dev (serve src trực tiếp).
- Summary `smoke/run-webkit-summary.txt` 24.641 B / md5 `0699fecf` (không đổi sau fail-loud). Cả 5 JSON pha `ok=True`.

### §5.1 WebKit 84l10 — PASS (E4 PASS; W1 [1,1,1]) — start 12:33:45Z, exit=0 end 12:36:19Z

- **W1 3/3 PASS** — delta +1 cả ba (0→1, 1→2, 2→3), hạ-cánh-về-target=true, errors=0. **KHÔNG +2**.
- **W2 PASS** — playhead cuối=30, restart tự nhiên Δ=0, errors=0.
- **E4 PASS — tới cuối=true**, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0.

### §5.2 WebKit 85m4 — PASS (P2 W7 KHÔNG tái hiện lần 4 liên tiếp; P5 4 mẫu) — exit=0 end 12:39:27Z, live_diags=0

- P1 PASS (extraEvents=[]); P2 **PASS** — reset xong 822 ms, extraEvents=[] (**W7 không tái hiện đợt thứ 4 liên tiếp** 273–276); P3 PASS (0 restart); P4-lần1/2/3 PASS (delta +1 cả ba); **P5 PASS — seek kẹt dài nhất 4 mẫu (~0,8 s), extraEvents=[] — 0 restart do stall**.

### §5.3 Chromium 84l10 — PASS (E4 PASS; **F-268-T8-3 ở W1-lần2**) — exit=0 end 12:40:54Z

- W1-lần1 PASS (delta +1, 0→1); W1-lần2 PASS (**delta +2, 2→4** — **F-268-T8-3 TÁI HIỆN**, 12:40:06Z, hạ-cánh-về-target=true, errors=0; log tự ghi "gồm bắn lặp do ghi đè ended còn bật — artifact test"); W1-lần3 PASS (delta +1, 4→5).
- W2 PASS (playhead cuối=29,967, restart tự nhiên Δ=1, errors=0); **E4 PASS** (tới cuối=true, playing cuối=false, restartEndedVideo 7→7 sau 3 s, ct cuối=3,934, ended=false, errors=0).

### §5.4 Chromium 85m4 — exit=0 (P5 CÓ-RESTART ended-at-duration; seek 0 mẫu) — end 12:43:11Z, live_diags=0

- P1 PASS, P2 PASS (reset xong 529 ms), P3 PASS (0 restart), P4-lần1/2/3 PASS (delta +1 cả ba — **không +2 ở pha này**, khác 275).
- **P5 CÓ-RESTART (+1)** 12:43:10Z: extraEvents 1 event `causeTag=ended-at-duration, ct=30, dur=30, dtResetMs=30030, ticksSinceSeekLanded=301, endedFlippedThisTick=true, seekJustLanded=false` — restart khi phát chạm cuối duration, **seek kẹt dài nhất 0 mẫu (~0,0 s)**. Đây không phải stall-seek như P5 đo; script vẫn exit=0/KHÔNG FAIL. Ghi rõ để parent phán chuỗi stall (xem §7).

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT; **F-268-T8-3 ở P4-lần3**) — exit=0 end 12:47:19Z, live_diags=0

- P3 PASS, P4-lần1/2 PASS (delta +1), P4-lần3 PASS (**delta +2** — **F-268-T8-3 TÁI HIỆN lần 2 trong đợt**, 12:44:48Z, ct=2,224, hạ-cánh-về-target=true, errors=0), P5 PASS (seek kẹt 0 mẫu), **P6 KHÔNG-KẸT** (0 restart trong 90 s chờ + 10 s after-landing n=49/50, ct=30).

## §6. O8 — 2/3 run pass 21/21 (att1 timeout; att2 + chromium FULL)

### §6.0 O8 — trạng thái + gate (PASS poll 1, thay thế chuẩn F-245-T8-1)

- **O8 DONE 12:58:51Z, webkit1=124 webkit2=0 chromium=0 (2/3 run pass).** Driver start 12:48:09Z, BOOT-CHECK-OK (#263), preview.tsx `230e9209` ghi trong log driver; lock acquire 12:48:09Z. **O8-GATE PASS poll 1 (12:48:10Z)** qua `harness-6/6-on-boot (F-245-T8-1-standard)`, gst_so=269 (debroot), inspect=1.266, dpkg=1.729 — route (i) POSTBOOT_PASS và (iii) poll-PASS đều chưa có cho #263 (xem §4). Phase-gate O8: 10 kiểm / 0 hold / 0 mid-window.
- Att1 12:48:10–12:56:11Z (timeout 124); probe S1 12:56:11–12:56:29Z exit=0; att2 12:56:29–12:57:48Z; chromium 12:57:48–12:58:51Z.

### §6.1 O8 — giá trị đo từng run

- **WebKit att1 (exit=124 TIMEOUT):** S0 PASS 12:48:21Z, S1 PASS 12:48:24Z, S2 import clip W PASS 12:48:25Z rồi **kẹt ở `page.setInputFiles`** tới timeout 480 s; JSON `o8w-clicktest-report-attempt1.json` 1.861 B, harness lỗi "Target page, context or browser has been closed" (hệ quả timeout giết browser). Không có verdict 21 bước cho att1.
- **Probe S1 (exit=0):** s1.ok=true, pageErrs=[], storeAlive (3 clip/2 media), pageClosed=false, WebKit 27.2 — trang/store sống bình thường ngay sau att1.
- **WebKit att2 (exit=0): 21/21 True.** JSON `o8w-clicktest-report-attempt2.json` 10.253 B. S2 `MaskPanel + TrackPanel đều hiện` PASS 12:56:54Z; **E0 PASS** 12:57:47Z.
- **Chromium (exit=0): 21/21 True.** JSON `o8-clicktest-report-chromium.json` 12.609 B. Precheck previewFix=True (marker 'đợt 87'), hint 8/8 keys; S2 MaskPanel+TrackPanel PASS; **E0 PASS**.

### §6.2 O8 — verdict (parent quyết): GIỮ 17, không FULL PASS đợt này

- Phạm vi đo: O8 serve vite dev src trực tiếp. Fix files đợt này: preview.tsx **`230e9209`** (ĐÃ ĐỔI so với bản verify 273–275 `fc77a247`) + styles.css `6252a9a3` không đổi. Cả 2 run hoàn thành (att2 WebKit + chromium) đều 21/21 trên preview mới — object-fit/mask/track không hồi quy trên src hiện tại; nhưng att1 timeout nên **không đủ 3/3 FULL PASS** như chuẩn chuỗi 273–275.
- **Đề xuất: O8 GIỮ 17** (không tăng 18, không gãy về 0 — att1 là hang import thoáng qua, probe + att2 ngay sau PASS trọn; parent phán theo tiền lệ att-fail infra). T56 cross-check đợt này T8 chưa kiểm lúc viết — đối chiếu thuộc T10/parent (bài học (p)(3)-274: không suy đoán trạng thái lane khác).

### §6.3 O8 — S2 TrackPanel vẫn hiện (không hồi quy F-268-T8-4)

- S2 `MaskPanel + TrackPanel đều hiện` PASS ở cả 2 run hoàn thành (att2 + chromium). F-268-T8-4 vẫn sửa gốc; không bằng chứng hồi quy.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 21 với caveat parent phán.** wk P5 4 mẫu (~0,8 s) PASS 0 restart; cr P5 seek kẹt 0 mẫu nhưng có 1 restart ended-at-duration (chạm cuối duration sau 301 tick từ seek-landed, không phải seek-stall). Nếu parent tính mọi restart P5 là phá sạch thì chuỗi gãy 20 → 0; T8 đề xuất giữ sạch vì cơ chế đo của P5 là seek-stall và seek=0 cả hai engine. W7 không tái hiện lần 4 liên tiếp.
- **86n2-clean: 19 → 20 (đề xuất).** cr 86n2 P6 KHÔNG-KẸT.
- **84l10-clean: 5 → 6 (đề xuất).** wk E4 PASS + cr E4 PASS (delta +2 ở cr W1 không phá E4).

## §8. Bundle + src — bundle MỚI CFSnJYnR (P1 build); preview + stabilize đổi trong đợt

- **Bundle dist/: `index-CFSnJYnR.js`** 1.861.806 B, md5 `d642632c7f490603a639ba9907c68ef2`, mtime 11:39Z — P1-276 đã build bundle mới, C8GarxbG không còn là bundle hiện tại. O8/harness không serve bundle này (vite dev src); ghi rõ theo brief.
- **Src drift:** preview.tsx `fc77a247` (275) → **`230e9209`** (kiểm 11:44Z, giữ nguyên tới sau O8 12:59Z); styles.css `6252a9a3` không đổi; stabilizePreview.ts `bf510ba3` (cuối 275) → `7d77ff14` (11:44Z) → **`3cc654bd`** (12:33Z, giữ tới sau O8). T8 không rebuild bundle.

## §9. Suite kiểm kit — 4/4 trước S1 + fail-loud sau harness

| Suite | Kết quả |
|---|---|
| test-o8gate-glob | **9/9** (gate-check 11:39:17Z, xong 11:39:23Z — chạy TRƯỚC suite chậm theo bài học margin 275) |
| test-fail-loud | **48/0/0** (11:40Z, trước harness) + **50/0/0 SAU harness** (12:47:59Z — live $SUM branch; md5 summary `0699fecf` không đổi sau test) |
| test-bootcheck-waiter | **16/16** (xong 11:41:46Z, boot test #263) |
| test-waiter-glob | **21/0/0** (gate-check 11:42:01Z, xong 11:46:02Z, boot test=1dedbcc6; ghi cuối 11:45:02Z — trước marker S1 46 s, xem §11) |

- RAM sampler harness: `smoke/ram-276t8-webkit.log` **30 mẫu** (12:33:41–12:47:12Z), MemAvailable min **615 MB**, đầu 942 MB, cuối 1.098 MB.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~13:00Z) đã có LIMITS P1, P3, T01, T1, T2, T5, T7, T9 trên đĩa; T4 chưa nộp (poll vẫn chạy, gate0 không đạt), T56 chưa nộp LIMITS (POSTBOOT_FINAL boot cũ đã có). Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — T8: 0 F

- DECODE-276: marker S1 lên **11:45:48Z** (cả hai đường, birth kiểm trực tiếp); D1a driver-276 start 11:48:55Z (long OK 11:54:02Z, normal-a OK 12:03:23Z, normal-b OK 12:10:50Z, normal-c OK 12:17:26Z, normal-d OK 12:22:19Z), **GO 12:22:19Z** (dòng DLOG "MARKER DECODE-MEASURING GO (driver-276 ket thuc binh thuong)"). T8 xác minh GO bằng DLOG thật + marker vắng + gate-check PASS trước mọi ghi/launch sau đó.
- **Margin S1:** suite cuối (test-waiter-glob) ghi cuối 11:45:02Z, marker lên 11:45:48Z — **margin 46 s** (275: 1 s; thứ tự suite nhanh-trước đã phát huy). Suite kết thúc 11:46:02Z nhưng không ghi nào sau marker (kiểm `find round276-t8 -newermt 11:45:48Z` rỗng; per-block marker_gate trong suite giữ kỷ luật). Mọi ghi kit/suite/fixtures đều trước S1 hoặc sau GO.
- **W1:** marker W1 **không xuất hiện** từ GO 12:22Z tới hết O8 12:58Z trong các lần T8 kiểm (watcher 30 s tới 12:33Z + gate-check/phase-gate sau đó; T4 gate0 không đạt do POSTBOOT nên attempt chưa mở). Harness launch 12:33Z + O8 12:48Z đều gate-check PASS `|| exit 1` thật sự. Phase-gate harness 17/0/0 + O8 10/0/0.
- **T8: 0 F.**

## §12. Bảng nộp đợt 276

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND276_T8_LIMITS.md` | viết ~13:00Z, gate-check PASS ngay trước khi ghi |
| 2. `.done` | `docs/PHASE9_ROUND276_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round276-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo harness/O8: **#263** (1dedbcc6, btime 1796988626); kiểm lại trước `.done`.
- Harness 276: **5/5 pha exit=0**. O8: **2/3 run pass 21/21** (att1 timeout). Chuỗi đề xuất: O8 **GIỮ 17**; 84l10-clean **5 → 6**; 86n2-clean **19 → 20**; stall 85m4 **sạch đợt 21 (caveat cr P5 ended-at-duration)**. **F-268-T8-3 TÁI HIỆN 2 lần +2.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND276_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round276-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-268-T8-3 (cũ): TÁI HIỆN 2 LẦN Ở ĐỢT 276 — delta=+2 ở chromium 84l10 W1-lần2 (12:40:06Z) + chromium 86n2 P4-lần3 (12:44:48Z), 2/15 lần đo.** Sau 5 đợt tái hiện (269–273), 1 đợt HẾT (274), 1 lần (275), nay 2 lần ở 2 pha chromium khác nhau (không còn khu trú chromium 85m4). Script vẫn PASS cả hai (hạ-cánh-về-target=true). Đề xuất: **không đóng hẳn**; artifact bắn lặp ngắt quãng, tần suất đợt này cao hơn 275.
- **O8 att1 timeout S2 import (exit=124):** kẹt `page.setInputFiles` 7m46s sau S2 PASS, trong khi probe + att2 + chromium ngay sau đều PASS trọn 21/21 trên cùng src/boot. Mẫu hang thoáng qua WebKit import; hệ quả duy nhất là mất FULL PASS 3/3 (O8 GIỮ 17 đề xuất). Nếu att1-hang lặp lại đợt sau thì cần điều tra import path WebKit riêng.
- **POSTBOOT #263 chưa PASS:** libEGL thiếu tới ít nhất 12:27Z, poll0 CHUA DU, T4 gate0 không đạt suốt đợt tới 12:58Z — W1 chưa mở, T8 launch harness sau GO + 11 phút chờ W1 để kịp FREEZE (lệch nhịp chờ-T4-done của các đợt trước, ghi ở §5.0/§11). O8 gate qua thay thế chuẩn F-245-T8-1 đúng cơ chế cài sẵn.
- **cr 85m4 P5 ended-at-duration restart:** lần đầu ghi nhận dạng này trong chuỗi stall gần đây (275: cr P5 0 mẫu extraEvents=[]); seek=0 nên T8 đề xuất không phá chuỗi stall, parent phán.
- **Margin S1 46 s** (suite ghi cuối 11:45:02Z, marker 11:45:48Z) — tốt hơn hẳn 1 s của 275 nhờ chạy o8gate nhanh trước waiter-glob chậm; giữ thứ tự này.
- **F-272-T8-2 (P2 W7): KHÔNG tái hiện đợt thứ 4 liên tiếp** (wk P2 reset 822 ms PASS).
- **Src đổi trong đợt:** preview.tsx + stabilizePreview.ts đều đổi so với 275 (xem §8); bundle mới CFSnJYnR. Verdict O8 gắn với preview `230e9209` hiện tại, không còn byte-identical với bản verify 273–275 — parent lưu ý khi phán chuỗi O8.
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8).
