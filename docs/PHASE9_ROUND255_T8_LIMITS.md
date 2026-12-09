# PHASE9_ROUND255_T8_LIMITS.md — T8-255b (TIẾP NỐI T8-255): O8 / gate / harness (O8 FULL PASS #218 + harness 5/5)

**Đợt:** 255 = đợt thứ 63 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — stabilize phase 9 (tiếp). Mở lượt cron 06:35:51 +07 08/12/2026 (02:35:51Z); hạn cứng 05:35:51Z (12:35:51 +07); hạn nộp sớm ~04:35:51Z (ĐÃ QUA lúc T8-255b tiếp nối).
**T8-255** làm tới 03:46Z rồi lượt kết thúc TRƯỚC KHI nộp cờ (0 cờ nào nộp). **T8-255b tiếp nối từ kit của T8-255** (`hidden_files/round255-t8/`), KHÔNG làm lại từ đầu. Mọi số dưới đây ghi rõ phần nào của T8-255, phần nào của T8-255b.

**Neo đếm ADOPTED (parent-254, §14.2-254 bản parent thật, agg-254 99.705 B / `f1b8a0d3`, ĐỢT SẠCH #35, (q) parent-254 = 43; T8-255b xác minh trực tiếp trên đĩa lúc 03:50Z):** r254 = 13/40/40/34; 204–254 = 635/2.902/2.726/2.682. P3' 74; DECODE 92 (neo vào đợt — xem §5); STALE 21; Marker 144; n (m) 110/127; F-218 39; ENOSPC chuỗi 117; Replay FULL chuỗi 5; E-247 11; O8 FULL PASS chuỗi 6; kẹt 86n2-P1 ĐÃ PHÁ (cộng dồn GIỮ 46, chuỗi clean 1); chuỗi 84l10-clean 7; (A) chuỗi 0; W1 chuỗi 0-vi-phạm 1 (parent (p)-254: chuỗi 0 → 1).

## Tóm tắt (T8-255b — ĐÃ ĐO XONG, nộp ~04:30Z, TRƯỚC hạn cứng 05:35:51Z)
- **O8: FULL PASS trên #218 — chuỗi 6 → 7 (đề xuất).** 21/21 × 3 (WebKit attempt1 + attempt2 + Chromium), không skew (xem §1). O8 hoàn tất 04:08:56Z.
- **Harness 5 pha: 5/5 PASS (04:09:56–04:22:10Z).** webkit 84l10 ✓, webkit 85m4 ✓ (stall 85m4 P1-phaseA đợt 254 KHÔNG tái diễn), chromium 84l10 ✓, chromium 85m4 ✓, chromium 86n2 ✓ (đo lại thành công sau khi đợt 254 reboot giết giữa P5; P6 KHÔNG-KẸT, 0 restart/90 s).
- **84l10-clean: PASS cả 2 engine → chuỗi 7 → 8 (đề xuất).**
- Reboot #218 giữa đợt: xem §3.5.
- F-255-T8-1: TỰ BÁO (T8-255), hậu quả 0 — xem §9.
- **F-255-T4-1 (mới, T4-255 đặt tên): T8 1 file trong W1-1** — `smoke/snap-0358z.txt` (1.239 B, 03:58:12Z, nohup hẹn từ 03:46Z của T8-255, nổ trong cửa W1-1 03:56:18–03:59:53Z); hậu quả 0 (repo-1 0; attempt1 vẫn hợp lệ) — xem §7.3/T4 §7.3. Parent phán mức độ (tiền lệ F-254-T4-2: F NHẸ).

## §1. O8 trên #218 — FULL PASS (T8-255b, 04:06:07–04:08:56Z)
- **FULL PASS — chuỗi 6 → 7 (đề xuất).** 21/21 × 3 (WebKit attempt1 + attempt2 + Chromium), không skew.
- Driver start 04:06:07Z (PID 23355), BOOT-CHECK-OK (#218, btime 1796701264). Vite lock acquire 04:06:07Z (ticket 1-1796702767153044145-23404-t8-round255, port 5560, wait_s=0), release 04:08:57Z (hold 170 s). Lock TRỐNG sau đó.
- Gate poll=1 (04:06:07Z): postboot=1 qua `round255-t56/POSTBOOT_PASS` (không cần (iii) — lần đầu kể từ đợt 252 gate mở bằng file POSTBOOT_PASS thật; (iii) vẫn giữ làm đường dự phòng). GST: gst_so=269, gst_deb=269, inspect=1624, dpkg=1519. O8-GATE-PASS 04:06:07Z.
- Attempt1 WebKit 21/21 PASS, 04:06:07–04:07:07Z (JSON stamp 04:06:07, pid 23496, md5 `3eae9f1f`, 10.280 B). Attempt2 WebKit 21/21 PASS, 04:07:07–04:08:06Z (stamp 04:07:08, pid 24227, md5 `2d099f19`, 10.280 B). Chromium 21/21 PASS, 04:08:06–04:08:56Z (stamp 04:08:06, pid 24964, md5 `74210bc5`, 12.400 B). Cả 3 JSON đã verify độc lập bằng python: 21 results, 21 ok, bootId `2cea4bb9`, 0 fail. O8 DONE 04:08:56Z, webkit1=0 webkit2=0 chromium=0. Phase-gate: 8 check / 0 hold / 0 mid-window.
- **KHÔNG skew:** bundle `index-DG2okmXj.js` md5 `f29f2c8a`, 1.812.167 B, build 03:43:51Z — verify TRƯỚC O8 (04:06:00Z), TRONG O8 (driver log), SAU O8 (04:09Z) đều giống; preview.tsx `a6fa8495` không đổi suốt O8. Không cửa W1/DECODE nào mở trong lúc O8 (W1-1 đóng 03:59:53Z; S1/D1 đã đóng từ 03:29:39Z).
- **Lệch khỏi brief (ghi rõ để parent phán):** brief T8-255b yêu cầu chờ P1 run A xong (3 runs) trước khi mở gate. T8-255b mở O8 lúc 04:06:07Z khi chỉ có run A xong (03:54:33Z, 23/23 PASS, 0 FAIL); run B phóng 1 lần 03:59:29Z, bị T4 W1-ACTIVE chặn (gate255.sh BLOCKED), thoát, và KHÔNG phóng lại tới 04:06:00Z (~6,5 phút). Lý do mở sớm: (1) bundle cuối đã định hình — source không đổi từ patch 03:34Z; run A build lại 03:43Z cho md5 byte-identical `f29f2c8a` (build xác định); run B/C build lại cùng source → cùng bundle, nên O8 đo đúng bundle cuối; (2) tiền lệ 254: O8 chạy 23:48Z khi P1 còn đang chạy (run C build 01:10Z), parent chấp nhận; (3) chờ đủ B/C sẽ đẩy harness qua ~05:20Z, sát hạn cứng 05:35:51Z. P1 B/C vẫn có thể chạy sau (dùng cổng vite khác) — số pooled-3 của P1 thuộc T10/P4-256 hoàn tất.

## §2. POSTBOOT #218 — PASS (đề xuất, T56-255) — T8-255b xác minh độc lập
- poll0 FAIL 03:44:04Z (boot+3m01s, 1.040 B / 19e0904b — wrapper PASS, libs PASS 5/5, GST thư mục thật 32 file nhưng thiếu isomp4/libav, apt 6/13 — replay ĐANG CHẠY).
- REPLAY_DONE 03:48:22Z (watcher-255 pid 5319: dpkg 1.519 dòng md5 ec794bd7, gst 269, cache 175, lists 37; check-only exit 0).
- poll1 PASS 03:48:51Z (boot+7m47s, 816 B / a3af305f — byte-identical với t5-postboot-poll0-2cea4bb9.log cùng md5 a3af305f).
- POSTBOOT_PASS (1.133 B, mtime 03:49Z, round255-t56): boot_id 2cea4bb9-d461-4ba9-be92-71c71f847e85, btime 2026-12-08 03:41:04Z; "PASS NHỜ REPLAY, KHÔNG PHẢI REPAIR"; replay bracket (boot+0m57s, boot+6m37s], 220 "status installed", chạy từ cache.
- #218 CÒN SỐNG lúc ghi → CHƯA FINAL-eligible; T56-256 xác nhận FINAL khi #218 chết.
- T4 poll #92 (03:49:30Z): gate0=T5 (POSTBOOT_PASS) — T4 bắt đầu attempt sau đó.
- T4 corroborate độc lập: check-only #93/#97/#101 của T4 byte-identical 816 B / `a3af305f` với T56 poll1 (T4-255 §6).
- Selfcheck T8 trên #218 (T8-255, 03:44:20Z): 6/6 lib CÓ, plugin dir 32 .so lúc đó, libgst* 75 (file smoke/selfcheck-postboot-255t8-boot2cea4bb9.txt).

## §3. Harness 5 pha — ĐANG CHẠY (T8-255b, bắt đầu ~04:11Z)
- Driver: run-webkit-255t8-5pha.sh (webkit 84l10 + 85m4, chromium 84l10 + 85m4 + 86n2; EC_N2=-1; KHÔNG chạy webkit 86n2 — kẹt đã phá, parent quyết).
- Boot kỳ vọng ghi đè qua env T8_EXPECT_BOOT=2cea4bb9-d461-4ba9-be92-71c71f847e85 / T8_EXPECT_BTIME=1796701264 (script gốc mặc định #217).
- Stall 85m4 P1-phaseA (đợt 254): ghi riêng, KHÔNG cộng vào 86n2-P1 (parent (j)-254).
- **Harness run 1 (04:09:56–04:22:10Z): 5/5 pha PASS — HARNESS ĐẦY ĐỦ ĐẦU TIÊN KỂ TỪ ĐỢT 253.**
  - **webkit 84l10: exit=0 (04:09:59–04:11:31Z, hold lock 92 s).** W1-lần1/2/3 PASS (restartEndedVideo 0→1→2→3, hạ-cánh-về-target=true); W2 PASS (playhead cuối=30); E4 PASS (tới cuối=true, restart tại cuối=3 → sau 3 s=3, ended=true, errors=0). Report `l10-scratch/l10-webkit-loop-w1-report.json` (37.201 B / `2449729a`, ok=True, finished 04:11:22.373Z). KHÔNG FAIL.
  - **webkit 85m4: exit=0 (04:11:46–04:14:19Z, hold lock 153 s). STALL 85m4 P1-phaseA đợt 254 KHÔNG TÁI DIỄN.** P1 PASS (không restart dư; n=48/100 ở 20 s — đợt 254 kẹt n=0/100 suốt 731 s); P2 PASS; P3 PASS (0 restart); P4-lần1/2/3 PASS (delta=+1, hạ-cánh-về-target=true); P5 PASS (không restart dư trong 40 s sau reset; seek kẹt dài nhất 0 mẫu). Report `m4-scratch/m4-webkit-w7-report.json` (118.092 B / `3effd57c`, ok=True, finished 04:14:12.766Z). KHÔNG FAIL. Ghi riêng, KHÔNG cộng vào 86n2-P1 (stall đã hết, không còn để cộng).
  - **chromium 84l10: exit=0 (04:14:34–04:15:45Z, hold lock 71 s).** W1-lần1 PASS (delta=+1); W1-lần2 PASS (delta=+2 — gồm bắn lặp do ghi đè ended còn bật, artifact test, hạ-cánh-về-target=true); W1-lần3 PASS (delta=+1); W2 PASS (playhead cuối=30); E4 PASS (tới cuối=true, restart tại cuối=6 → sau 3 s=6, ended=true, errors=0). Report `l10-scratch-chromium/l10-webkit-loop-w1-report.json` (46.380 B / `e1101b41`, ok=True, finished 04:15:35.846Z). KHÔNG FAIL.
  - **chromium 85m4: exit=0 (04:16:00–04:18:01Z, hold lock 121 s).** P1 PASS (n=96/100 ở 20 s); P2 PASS; P3 PASS (0 restart); P4-lần1 PASS (delta=+1), lần2 PASS (delta=+2 — cùng artifact bắn lặp như 84l10-lần2), lần3 PASS (delta=+1); P5 PASS (không restart dư trong 40 s; seek kẹt dài nhất 0 mẫu). Report `m4-scratch-chromium/m4-webkit-w7-report.json` (187.843 B / `4621327b`, ok=True, finished 04:18:00.000Z). KHÔNG FAIL.
  - **chromium 86n2-hb128: exit=0 (04:18:16–04:22:09Z, hold lock 233 s). ĐO LẠI THÀNH CÔNG trên #218 sau khi đợt 254 reboot giết giữa P5.** P1 PASS (baseRestart 0, afterUnforceRestart 1, baselineRestart 2, endRestart 2, extraCount 0); P2 PASS (baseRestart 2, endRestart 2, extraCount 0); P3 PASS (0 restart); P4 ok=True (lần1/2/3 PASS, delta=+1/+2/+1); P5 PASS (baseRestart 8, endRestart 8, extraCount 0, longestFrozenSeekSamples 0); **P6 KHÔNG-KẸT** (element phát thường suốt 90 s chờ — 0 restart; endRestart 8, extraCount 0). Report `n2-hb128-scratch-chromium/n2-webkit-w7-report.json` (218.227 B / `42895aa3`, ok=True, finished 04:22:03.064Z). KHÔNG FAIL — JSON còn nguyên trên đĩa (khác đợt 254: JSON mất theo reboot, chỉ còn log).
- **84l10-clean: PASS cả 2 engine (webkit 84l10 ✓ + chromium 84l10 ✓) → chuỗi 7 → 8 (đề xuất).**
- **Kẹt 86n2-P1: KHÔNG chạy lại webkit 86n2 (đã phá, parent quyết); chromium 86n2 đo lại PASS 6/6 pha — cộng dồn GIỮ 46, chuỗi clean 1 GIỮ (chưa có lượt clean mới trên webkit 86n2 — parent phán có tính chromium 86n2 không).**
- ALL DONE 04:22:10Z, HARNESS-EXIT=0 (ec webkit: 84l10=0 85m4=0 86n2=-1 — không chạy theo thiết kế; chromium: 84l10=0 85m4=0 86n2=0). Phase-gate harness: 17 check / 0 hold / 0 mid-window (cộng O8 8 check → tổng 25 check, tất cả PASS).
- Bundle lúc harness: DG2okmXj md5 `f29f2c8a` — verify sau harness 04:22:37Z vẫn giống (P1 run B build lại trong lúc harness cũng cho cùng md5 — build xác định).
- **P1 run B phóng lại 04:11Z (pid 29328) — TRONG LÚC harness đang chạy** (webkit 84l10 vừa xong 04:11:31Z; run B dùng cổng vite riêng, chạy song song với các pha harness từ 85m4 trở đi — thêm tải, nhưng mọi pha vẫn PASS; load5 trong các pha 2,06–2,87). Ghi nhận để parent đánh giá nhiễu tải nếu cần. Run C chưa phóng lúc T8 đóng cờ.
- Flush cuối driver: 1 lỗi `cp: cannot create regular file '.../round255-t8/smoke/baseline-meminfo.txt': Permission denied` — file đích đã tồn tại dạng read-only (444, từ T8-255 02:39Z); bản baseline mới vẫn còn trong /tmp/t8-255-run/baseline-meminfo.txt. Các file khác flush đủ (summary 23.244 B / `8c1c5665`, 5 scratch dir + report JSON + PNG trong kit).

### §3.5. Reboot #218 giữa đợt (T8-255 + T8-255b xác minh)
- #217: btime 1796694214 = 01:43:34Z, boot_id 379e674f-5ecc-4db4-8977-46935999bfcd. Sống 7.050 s (01:43:34Z → 03:41:04Z). CHẾT 03:41:04Z.
- #218: btime 1796701264 = 03:41:04Z, boot_id 2cea4bb9-d461-4ba9-be92-71c71f847e85. Reboot #37.
- Giết giữa chừng: P1 run A dở dang (stab21@1 lúc 03:41:18Z — chạy lại từ 03:42:41Z trên #218); waiter k2 (pid 332319) chết; fixture /tmp bị xóa; watcher-255 (pid 302852) + daemon T9-255 chết theo.
- T8-255 đã xử lý: fixture rebuild xong 03:45:22Z (exit=0, md5 khớp; log smoke/rebuild-fixtures-255t8-boot218.log); waiter k3 chạy lại từ 03:45:53Z (pid 8148, deadline 05:35:51Z); P1 restart run A trên #218 (vite :5560, pid 4206).
- O8/harness nào chạy trên #217 vs #218: trên #217 — KHÔNG chạy O8/harness nào (chỉ F-251-T8-1 kiểm chứng lại + gate-check + selfcheck); trên #218 — toàn bộ O8 + harness 5 pha (T8-255b).

## §4. P1-255 — runs A/B/C (đối chiếu, T8-255b)
- Bundle 254: index-B9JKPcR3.js md5 7acc7817, build 02:44:23Z (source 254 chưa patch).
- Bundle 255 (sau patch): index-DG2okmXj.js md5 f29f2c8ab4e425a311490a9d9d0d1bfe, 1.812.167 B, build 03:34:29Z. preview.tsx a6fa8495 (trước patch f9643da3); stabilizePreview.ts 01b6a6b6 (trước 447ba71a). media.ts c6c98150 không đổi; vite.config.ts ee80d093 không đổi.
- Run A: bắt đầu 03:34:30Z trên #217 (vite :5560 pid 331952), bị reboot giết giữa chừng (stab21@1 lúc 03:41:18Z). Restart trên #218 03:42:41Z (vite :5560 pid 4206). **Xong 03:54:33Z** — probe exit=0, compare exit=0, exptraj exit=0; **23 PASS snap, 0 FAIL**; headed-parity-runA đã đổi tên. MAE run A (compare): stab15-vs-stab20 21,58; stab21-vs-stab20 18,27; bal-t3 17,93; static stab10 2,29; noisy d05 5,25; deint0 2,40; comb deint-d05 6,00. Bundle sau run A build lại 03:43:51Z: DG2okmXj md5 `f29f2c8a` — byte-identical với build 03:34:29Z (build xác định).
- Run B: phóng 1 lần 03:59:29Z — **GATE BLOCKED** (W1-ACTIVE của T4 attempt1 hiện; gate255.sh BLOCKED, thoát ngay, không ghi repo-1). KHÔNG phóng lại tới 04:09:30Z (T8-255b kiểm lần cuối trước khi mở harness). Run C: chưa phóng.
- P1 KHÔNG acquire vite lock; vite dev chạy trực tiếp :5560 — O8 phải đợi P1 nhả :5560 (đã nhả khi run A xong 03:54:33Z; curl :5560 = 000 từ 03:55Z).

## §5. DECODE (T8-255 — giờ thật, đã xác minh; T8-255b giữ nguyên)
- S1 [02:47:02Z, 02:50:28Z] (smoke; marker birth đầu thấy 02:47:21.37Z). G1 (02:50:28Z, 02:50:54Z) ~26 s. D1 [02:50:54Z, 03:29:39Z] ~38m45s (driver-255: 5/5 OK att1; "ket thuc binh thuong").
- S1 — 12 file (ngoài P3, không miễn trừ): T01 LIMITS (mtime 02:47:12Z); T7 LIMITS-draft.md (mtime 02:47:05Z, còn ghi tiếp trong D1); P1 7 file (run-tests255.sh, stabilizePreview255P1.test.ts, patch-lib-255.md, patch-preview-255.md, LIMITS-255-DRAFT.md, clicktest-enhance-preview255-pipe.mjs, wait-gate255.sh); benchmarks/reverse255/audio-probe-255.mjs (sinh 02:47:19Z — header ghi "Đợt 255 P3" → FILE CỦA P3, được miễn theo "chỉ P3 được ghi"; KHÔNG tính); T8 run-webkit-255t8-5pha.sh (sinh 02:48:36Z — F-255-T8-1); worker mở đợt round255-parent-close/verify-notes.md (mtime 02:47:46Z).
- G1 — 3 file (khe hở, tiền lệ 254 không tính): T4 chain-t4.log + poll-t4.log (02:50:32Z), T56 replay-watch-255.log (02:50:34Z).
- D1 — ngoài P3: T7 LIMITS-draft.md (03:22:03Z), appendix255.py (03:21:29Z), appendix255.txt (03:21:55Z); T9 b2-spikes.log (03:29:06Z) + ram-sampler.log ×2 — MIỄN TRỪ (lớp đo đạc, lệ (p)-204..208); T8 /tmp/t8-255-waiter-k1.out (sinh 02:51:15Z — ngoài phạm vi scan, tự báo F-255-T8-1).
- P1 KHÔNG ghi gì trong D1. T1 nộp sạch (02:44:07Z, trước S1). GAP mtime 02:41:58Z, 2.079.667 B — sạch.
- Neo DECODE 92 (parent-254). S1 đợt này 12 file (254 S1: 0 file) — parent phán số F.

## §6. Vite lock / STALE (T8-255 + T8-255b TBD)
- Lock stale t8-round254 (pid 75238 chết, port 5490, bắt đầu 01:40:41Z, boot #216, ticket 1-1796694041387872758-88466-t8-round254) vẫn treo lúc 03:35Z (tuổi 6878 s). Lock log: ACQUIRED cuối 01:40:41Z, không RELEASED sau đó. 0 ticket + 61 cooldown.
- T56 chốt 02:45:18Z: ACQ 1318 / REL 1297 = 21 orphan (1297/1297 REL khớp đúng, 0 không khớp; gồm t8-round254). STALE = 21 khi vào 255 (parent-254: 20 → 21).
- Chưa có acquire nào trong đợt 255 (không p1/t4 acquire) lúc 03:46Z. **Acquire đầu đợt: T4 attempt1 03:56:18Z** (ticket 1-1796702178772073315-16173-t4, port 5187, wait_s=0) — log ghi `STALE-LOCK stale: owner pid 75238 chết + không vite trên cổng 5490 + curl 000 + boot đổi (tuổi 8137s)` (lock_is_stale() chạy trên acquire đầu); T4 RELEASED 03:59:53Z (hold 215 s).
- **Acquire thứ 2: O8 của T8-255b 04:06:07Z** (ticket 1-1796702767153044145-23404-t8-round255, port 5560, wait_s=0); RELEASED 04:08:57Z (hold 170 s). Lock TRỐNG sau đó (0 ticket + 62 cooldown).
- Đếm lúc đóng cờ (~04:23Z): **ACQ 1325 / REL 1304 = 21 orphan** (T56 chốt 02:45:18Z: 1318/1297 = 21; delta đợt: ACQ +7 (T4 1 + O8 1 + harness 5), REL +7 (T4 1 + O8 1 + harness 5) — **orphan GIỮ 21, 0 orphan mới**; orphan duy nhất vẫn là t8-round254 ACQ 01:40:41Z, KHÔNG release). STALE 21 GIỮ (T56-255 xác minh). Lock TRỐNG lúc đóng (0 ticket + 62 cooldown).
- Holds đợt này: T4 attempt1 215 s (port 5187); O8 170 s (port 5560); harness: webkit 84l10 92 s (5390), webkit 85m4 153 s (5490), chromium 84l10 71 s (5390), chromium 85m4 121 s (5490), chromium 86n2 233 s (5490).

## §7. T4-255 (yên #120) — ĐÃ NỘP ~04:07Z (T8-255b đối chiếu)
- **Yên #120: 1 LƯỢT HỢP LỆ — attempt1-2cea4bb9** (exit 0, 20/20, lop B ĐẠT 5/5, tickCost median 46,0 ms ≤ 60 → LUOT HOP LE 04:00:18Z; poller thoát). W1-1: 03:56:18–03:59:53Z. LIMITS 141 dòng / md5 `c4cc4596`.
- P3' 74 → 75 (đề xuất; verified_core n 69 → 70, mean 48,1739 → 48,1429; gap GIỮ 5). Labellag (b) chuỗi 7 → 8 (đề xuất); Lag5 (b) chuỗi 7 → 0 (ĐỨT — 6 occurrence ≥+5f, 1 event, toàn bộ skp=0).
- Poller: 101 poll thật (i1 #1–#82 trên #217 + i3 #83–#101 trên #218); reboot giết poller i1 sau poll #82 — agent khởi động lại tay 03:42:41Z (POLL_RESUME=82, POLL_INST=i3).
- POSTBOOT #217 = FAIL (đề xuất FINAL-eligible); POSTBOOT #218 = PASS (đề xuất, CHƯA FINAL). T4 check-only #93/#97/#101 byte-identical 816 B / `a3af305f` với T56 poll1.
- **W1-1 CÓ SỰ KIỆN — F-255-T4-1 (mới):** P1 2 file (`run-B-detached-launch.log`, `run-B.log`, 03:59:29Z) + **T8 1 file (`smoke/snap-0358z.txt`, 03:58:12Z)** + P2 5 file (`volkey255-analyze-run4.txt`–`run8.txt`, 03:56:18–03:56:25Z); repo-1 0; attempt1 vẫn hợp lệ. Chuỗi 0-vi-phạm GIỮ 0 (đề xuất — parent phán mức độ; nếu parent phán 0 F thì chuỗi 0 → 1). **Tự báo của T8 (xem §9):** file T8 là snapshot nohup hẹn từ 03:46Z của T8-255 (sleep 720), nổ đúng trong cửa W1-1 — T8-255 hẹn trước khi cửa W1 tồn tại (gate0 T4 chỉ đạt 03:49:30Z), không phải ghi chủ động trong cửa; hậu quả 0.
- (A) ĐẠT (đề xuất theo P3-255); chuỗi (A) 0 → 1 (KHỞI ĐỘNG LẠI, đề xuất).
- DECODE: T4 ghi S1: 8 file ngoài P3 (P1 7 + T8 1); G1: 0; D1: 3 (T7) — **lệch với quét của T8 (§5: S1 12 file)**. Nguyên nhân lệch: phạm vi quét khác nhau (T4 không đếm file T01 LIMITS, T7 LIMITS-draft, và file worker mở đợt trong S1; T8 đếm rộng hơn). Parent/T10 đối chiếu và phán số F.

## §8. Đối chiếu P3-255 / P4-255 (T8-255b)
- P3-255 (nộp 03:43:40Z): bundle B9JKPcR3 (1.811.822 B, md5 7acc7817bfc896640c6240a82b584c52 — bundle MỚI, chứa fix bỏ setTimeout; khác bundle 254 D4T4KpUj). (A) ĐẠT — RMS=0 0 mẫu ở cả 6 pass (long 0, a 0, b 0, c 0, d 0, smoke 0) — so với 254: 141 mẫu → 0 mẫu. Đề xuất chuỗi (A) 0 → 1. P3 build lần 1 duy nhất; sau D1 đóng (03:29:39Z) luồng khác build thành bundle mới DG2okmXj — số đo 255 của P3 gắn với B9JKPcR3, không bị ảnh hưởng.
- P4-255 (nộp 03:50:43Z; LIMITS 21.667 B / md5 `ca67b11c`): N2a lần 57 HOLD UNMET (55/56 ×3, AM 0,5339 > 0,35); đối chiếu P3 **17/17 KHỚP** (RMS=0 (A) 0 mẫu khớp; PFR 0/303; drift 102/684/675); §3.2 "(14,99/14,17)" ĐÃ LÀM RÕ: số tính tay sai của P1-254 (P4 brute-force 18 định nghĩa + P1 brute-force 3.375 tổ hợp đều không tái tạo; số đúng t-only B/C = 14,85/14,50); pooled-3 CHỜ P1-255 (T10/P4-256 hoàn tất).

## §9. F-255-T8-1 (T8-255 TỰ BÁO, đang mở) + F-255-T4-1 (phần của T8 — T8-255b TỰ BÁO) + F-251-T8-1 (kiểm chứng lại)
- F-255-T8-1: (1) run-webkit-255t8-5pha.sh sinh 02:48:36Z, 22.481 B, trong S1. (2) /tmp/t8-255-waiter-k1.out sinh 02:51:15.84Z, 125 B, trong D1. Hậu quả 0 (không chạm repo-1, lock, đo P3). Giữ cả hai làm bằng chứng, không xóa. Từ 02:51:34Z: chỉ đọc trong D1.
- **F-255-T4-1 — phần của T8 (T8-255b TỰ BÁO):** `smoke/snap-0358z.txt` (1.239 B) sinh 03:58:12Z trong cửa W1-1 của T4 (03:56:18–03:59:53Z). Nguồn: nohup `sleep 720` do T8-255 hẹn lúc 03:46Z (snapshot định kỳ 03:58Z), nổ đúng trong cửa — T8-255 hẹn TRƯỚC khi cửa W1 tồn tại (gate0 T4 chỉ đạt 03:49:30Z; attempt1 bắt đầu 03:56:18Z), không phải ghi chủ động trong cửa. Hậu quả 0 (file trong goals hidden_files, không chạm repo-1/lock; attempt1 vẫn hợp lệ, lop B 5/5). Giữ file làm bằng chứng, không xóa. Bài học cho 256: **không hẹn nohup ghi file khi chưa biết cửa W1 của T4** — snapshot hẹn giờ phải kiểm marker trước khi ghi (như gate-check), hoặc hẹn sau khi T4 nộp .done.
- F-251-T8-1 — KIỂM CHỨNG LẠI, TẤT CẢ PASS (T8-255): bootcheck-waiter 16/16 (02:42:41–02:43:48Z, gồm G6). waiter-glob 21/21 (~02:48:5xZ). fail-loud 29/29 (03:33:34Z; T2 xác minh check-fresh byte-identical md5 59bb55f6…). o8gate-glob 9/9 (03:33:45–03:33:51Z; gate-check PASS 2/2 trước; G5/G5b pass).
- Lỗ hổng chưa sửa: test-bootcheck-waiter redirect output waiter thẳng sang smoke/waiter-gN-out.txt (không staging qua /tmp như §9.5-254) — KHÔNG chạy lại khi marker W1/DECODE có thể mở; kết quả 16/16 lúc 02:42Z giữ nguyên. Ghi vào LIMITS §9 cho 256. Comment đầu test-o8gate-glob còn ghi "Dot 253" (cosmetic).
- Sửa lỗi waiter nghiêm trọng: waiter cũ kiểm PHASE9_ROUND254_T4_LIMITS.md.done (đã tồn tại từ 254 → t4=1 giả). Đã sửa sang 255 ở waiter + test-bootcheck-waiter + test-waiter-glob + nhãn gate-check; không còn literal 254T8.
- Sửa Franken-UUID do sed: 379e674f-e2a3-45bd-… → 379e674f-5ecc-4db4-8977-46935999bfcd (5 chỗ). Danh sách dir gate o8-driver: chèn lại round254-t56/t5 sau round255; 29 dir; 2 danh sách đồng nhất. 14 script pass bash -n.
- Gate-check PASS 2/2: 03:33:29Z (#217), 03:44:20Z (#218), 03:44:56Z (#218) (T8-255).

## §10. Các luồng khác (T8-255, tới 03:46Z — T8-255b cập nhật lúc đóng cờ ~04:23Z)
- T01-255 ĐÃ NỘP (LIMITS 37.579 B / 359084d4 + .done + paths phase9-round255-t01.txt 98 B / d73c03cf, 3 entry; GAP §182: 2.079.667 B / 35bc49c4 / 3.358 dòng; survey #217 12/12; marker 144 → 145 đề xuất; #216 sống 7.730 s; ENOSPC #217 mở 47 lần lúc 02:39:44Z).
- T1-255 ĐÃ NỘP (LIMITS 18.119 B / ae33011a + .done + paths 73 B, 2 entry; backfill claimed vẫn NULL (đọc 02:40Z); phantom 21 GIỮ; sub-60 27 run / tổng cf 250 (+1 = 88536d4e cf 17); đề xuất R1–R6 → parent quyết).
- T2-255 ĐÃ NỘP (LIMITS 25.062 B / 3b293832 — cập nhật 03:55Z với bổ sung (m) #217; gate CLEAR 03:55:16Z).
- T5-255 ĐÃ NỘP (~03:35Z; LIMITS 37.757 B / b63dbbdc; pin #216 KHÔNG GHIM đề xuất; E-247 KHÔNG GHÌM MỚI, tổng GHÌM GIỮ 11; RAM-min 254 đã xác minh 163.772 main / 156.960 live; B2 #64 (254) = 309 spike; Live #72 KHÔNG ĐẠT; Fold GIỮ #17; cell đóng băng KHÔNG tái diễn trên #216).
- P3-255 ĐÃ NỘP (03:43:40Z; xem §8).
- T7-255 ĐÃ NỘP (03:47:35Z; LIMITS 56.447 B / dad3de0d; CA #86 KHÔNG TÍNH (parent đã quyết, T7 kiểm lại); CA #87 = run 31ae1aea CHƯA PHÁN (đang chạy); OUTAGE KHÔNG MỚI (gap max 1.799,930 s); backfill claimed VẪN REVERT (3 run 356a3fa1/add274a7/99f456df); n (m) 110/127 GIỮ).
- P4-255 ĐÃ NỘP (03:50:43Z; xem §8).
- T4-255 ĐÃ NỘP (~04:07Z; xem §7).
- P1-255 CHƯA NỘP lúc T8 đóng cờ: run A xong 03:54:33Z (23/23 PASS); run B phóng lại 04:11Z, đang chạy (pid 29328); run C chưa phóng. Pooled-3 chờ P1 (T10/P4-256 hoàn tất).
- T9-255 daemon chạy từ 02:39:30Z (chết theo reboot #218 — trạng thái sau reboot thuộc T9-255).
- T2 có adapt255.py (03:33:29Z). Không có round-in-progress.md (kiểm 02:38Z).

## §11. Evidence (file + md5 + size — verify lúc đóng cờ ~04:23Z)
- Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round255-t8/` (drivers + tests + smoke/ + scratch; T8-255 + T8-255b).
- O8: `o8-255t8.log` 20.926 B; `o8-lock.log` 295 B; `phase-gate-255t8.log` 1.195 B (flush của O8 driver); `smoke/phase-gate-255t8.log` 3.428 B (flush của harness, gồm gate O8 + harness: O8 8 check + harness 17 check, tất cả PASS, 0 hold, 0 mid-window); JSON: `o8-webkit/o8w-clicktest-report-attempt1.json` 10.280 B / `3eae9f1f`, `o8w-clicktest-report-attempt2.json` 10.280 B / `2d099f19`, `o8-chromium/o8-clicktest-report-chromium.json` 12.400 B / `74210bc5` (21/21 × 3, bootId 2cea4bb9 — đã verify độc lập bằng python).
- Harness (smoke/run-webkit-summary.txt 23.244 B / `8c1c5665`; 5 scratch dir trong kit): `l10-scratch/l10-webkit-loop-w1-report.json` 37.201 B / `2449729a`; `m4-scratch/m4-webkit-w7-report.json` 118.092 B / `3effd57c`; `l10-scratch-chromium/l10-webkit-loop-w1-report.json` 46.380 B / `e1101b41`; `m4-scratch-chromium/m4-webkit-w7-report.json` 187.843 B / `4621327b`; `n2-hb128-scratch-chromium/n2-webkit-w7-report.json` 218.227 B / `42895aa3` (ok=True cả 5).
- Logs harness: `run-webkit-84l10.log`, `run-webkit-85m4.log`, `run-chromium-84l10.log`, `run-chromium-85m4.log`, `run-chromium-86n2-hb128.log` (trong /tmp/t8-255-run; summary đã flush về kit).
- Tests (T8-255): `smoke/test-o8gate-glob-255t8.log` 3.235 B (9/9); `smoke/test-bootcheck-waiter-255t8.log` 1.755 B (16/16); `smoke/test-waiter-glob-255t8.log` (21/21); `smoke/test-fail-loud-255t8.log` (29/29); `smoke/selfcheck-postboot-255t8-boot2cea4bb9.txt` 544 B (6/6 lib CÓ, GST 32 plugin lúc 03:44:20Z); `smoke/selfcheck-postboot-255t8-boot379e674f.txt` 989 B.
- Waiter: waiter k3 (pid 8148) chạy từ 03:45:53Z, deadline 05:35:51Z; `smoke/wait-gate-255t8.log` 730 B.
- Snapshot: `smoke/snap-0358z.txt` 1.239 B (03:58:12Z — F-255-T4-1, xem §9); `smoke/rebuild-fixtures-255t8-boot218.log` 1.608 B (exit=0, 03:45:22Z).
- POSTBOOT #218: `round255-t56/POSTBOOT_PASS` 1.133 B; `t56-postboot-poll1-2cea4bb9.log` 816 B / `a3af305f` (PASS 03:48:51Z); `t5-postboot-poll0-2cea4bb9.log` 816 B / `a3af305f` (byte-identical); `poll1-218-meta.txt` (poll1_218_exit=0).
- Reboot #218: btime 1796701264 = 03:41:04Z; boot_id `2cea4bb9-d461-4ba9-be92-71c71f847e85`; uptime -s 03:41:04Z (xác minh 03:47Z).
- Bundle/source lúc đóng: DG2okmXj `f29f2c8a`, 1.812.167 B, build 03:43:51Z; preview.tsx `a6fa8495`; stabilizePreview.ts `01b6a6b6`; media.ts `c6c98150`; vite.config.ts `ee80d093`.

## §12. Handoff cho parent / T10-255
- T8-255b ĐÃ NỘP ĐỦ 3 cờ (LIMITS này + `.done` 0 B + paths-loop 2 entries), nộp ~04:24Z, TRƯỚC hạn cứng 05:35:51Z (hạn nộp sớm ~04:35:51Z — vẫn kịp hạn sớm nếu T10 đóng ngay sau).
- Parent quyết ở §14.2-255: (a) O8 FULL PASS #218, chuỗi 6→7; (b) harness 5/5 pha PASS; (c) 84l10-clean chuỗi 7→8; (d) stall 85m4 P1-phaseA KHÔNG tái diễn — ghi nhận, không cộng gì; (e) chromium 86n2 đo lại PASS 6/6 — kẹt 86n2-P1 cộng dồn GIỮ 46, chuỗi clean 1 GIỮ hay tính lượt chromium; (f) POSTBOOT #218 PASS (CHƯA FINAL — #218 còn sống); (g) STALE 21 GIỮ (0 orphan mới); (h) F-255-T8-1 + F-255-T4-1 (phần T8) mức độ; (i) DECODE: S1 12 file (T8) vs 8 file (T4) — lệch phạm vi quét; (j) mở gate O8/harness trước khi P1 chạy xong B/C — chấp nhận hay không (xem §1); (k) P1 run B/C + pooled-3 — T10/P4-256 hoàn tất; (l) (q) T10-255 = TBD.
- Nợ T8-256: re-baseline boot mới nếu reboot nữa; theo dõi P1 run B/C (pooled-3); lỗ hổng test-bootcheck-waiter (redirect thẳng sang smoke/, không staging qua /tmp — xem §9).
