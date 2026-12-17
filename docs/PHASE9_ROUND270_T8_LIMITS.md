# PHASE9 ROUND 270 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness run 1 KHÔNG HOÀN CHỈNH (webkit 84l10 exit=1, E4 FAIL; 4/5 pha còn lại exit=0) + O8 2/3 run pass (att1 20/21 chỉ FAIL E0 teardown, att2 + chromium 21/21).** Boot #251 duy nhất suốt đợt. Cơ chế :199 dùng thật lần nữa (chờ T56 8m50s). Test-o8gate-glob + test-fail-loud CHẠY ĐƯỢC đợt này (lần đầu kể từ 268). 1 F DECODE tự báo (F-270-T8-1: sửa file trong S1) + 1 finding quy trình mới (F-270-T8-2: T2 fail-loud chạy chồng driver live).
> Đợt mở 08:35:51Z 10/12/2026 (15:35:51 +07); hạn cứng 11:35:51Z (18:35:51 +07). FREEZE ~10:35:51Z. T8 nộp SAU FREEZE (LIMITS viết ~10:28–10:33Z, trước hạn cứng).

## §1. Verdict — ĐO MỚI 270 (parent quyết FINAL ở §14.2-270)

- **Harness 5 pha (run 1 DUY NHẤT, relaunched sau sự cố T2 — xem §5.0, boot #251): 4/5 KHÔNG FAIL** — webkit 84l10 **exit=1 (E4 FAIL)**, webkit 85m4 exit=0 (P5 6 mẫu ~1,2 s; +0 restart), chromium 84l10 exit=0 (E4 PASS), chromium 85m4 exit=0 (P5 0 mẫu), chromium 86n2 exit=0 (P6 KHÔNG-KẸT, 0 restart). ALL DONE 10:20:13Z, DRIVER-EXIT=0, phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags ở pha nào; không WATCHDOG-137.
- **O8 — 2/3 run pass, KHÔNG FULL PASS:** webkit att1 **exit=1 (20/21 — FAIL duy nhất E0 WebSocket HMR teardown)**, webkit att2 exit=0 (21/21), chromium exit=0 (21/21). S2 `{"maskPanel":true,"trackPanel":true}` cả 3 run; S3/S5/S7 PASS cả 3 run; E0 sạch ở att2 + chromium. F-268-T8-4 vẫn sửa gốc (S2 TrackPanel=true 6/6 run T8+T56).
- **Đề xuất chuỗi (parent quyết):** O8 **GIỮ 14** (không FULL PASS — att1 E0-only; tiền lệ 268 GIỮ 13 khi 0/3); 84l10-clean **GÃY 4 → 0** (webkit E4 FAIL — run của owner không pass; T56 đối chiếu PASS cùng check 19 phút trước trên cùng boot/bundle nên đây là flake tải/thời gian, không phải hồi quy xác định — xem §5.1); 86n2-clean **13 → 14** (cr 86n2 P6 KHÔNG-KẸT); stall 85m4 **sạch đợt thứ 15** (wk P5 6 mẫu + cr P5 0 mẫu; 0 restart do stall).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-269 (aggregate-269 132.971 B / `52244a9d`, ĐỢT SẠCH #48)

- Đợt 269 = SẠCH #48; r269 = 14/36/36/29; 204–269 = 832/3.360/3.148/3.102. O8 13 → 14 (FULL PASS); 84l10-clean 4 → 5; 86n2-clean 12 → 13; stall 85m4 sạch đợt thứ 14. DECODE 142 → 219 (77 F). OUTAGE #25/#26 TÍNH (tổng 24 → 26). CA #101/#102/#103 đều KHÔNG TÍNH (nhạy); F-218 53 → 56; (c2) 12 → 13. (m) #242 = 0 FINAL (n → 128/153). W1: chuỗi 0-vi-phạm GIỮ 0 (F-269-P2-1 + F-269-T56-1 + **F-269-T8-3 TÍNH** — T8 viết LIMITS + .done trong cửa W1-2 04:22:08Z/04:22:12Z). F-268-T8-4 ĐÃ SỬA GỐC, parent phán ĐÓNG. Bundle cuối 269: index-DSS_eF7i.js (md5 2fd52e17, 1.861.653 B).

## §3. Boot — 1 boot duy nhất trong đợt (kiểm trực tiếp /proc/sys/kernel/random/boot_id + /proc/stat btime)

| Boot | boot_id (8 ký tự đầu) | btime (Z) | Sống | T8 đo gì |
|---|---|---|---|---|
| #250 | 398d5f2e | 04:52:37 (1796878357) | 12.944 s = 3h35m44s | boot trước đợt (chết theo reboot #70) |
| #251 | 39eb89b3 | 08:28:21 (1796891301) | đang sống (kiểm 08:45Z, 09:33Z, 10:21Z) | kit build + fixture rebuild + selfcheck + suite kit + harness run 1 + O8 2/3 |

- **Reboot #70 #250→#251 lúc ~08:28:21Z, ~7m30s TRƯỚC khi đợt mở (08:35:51Z)** — khớp brief. Không có reboot nào khác trong đợt (T8 kiểm boot_id + btime ở 3 mốc: 08:45Z, 09:33Z, 10:21Z — cùng 39eb89b3/1796891301). Kernel 7.0.0-56-generic xuyên suốt. /tmp bị wipe theo #70 (fixture phải rebuild lại — xem §10.2).
- Đánh số reboot theo chuẩn P4 (parent (b)-269): #67 = #247→#248, #68 = #248→#249, #69 = #249→#250, #70 = #250→#251.
- **Reboot #71 #251→#252 lúc ~10:30:29Z — SAU KHI T8 nộp đủ 3 cờ** (LIMITS 10:29:28Z, .done + paths 10:30:23Z — đều trên #251, boot đã verify 39eb89b3 trong cùng lượt tạo .done). Btime #252 = 1796898592 (10:29:52Z theo đồng hồ lúc boot — VM clock lag ~37 s, NTP sửa sau; uptime 2 min lúc 10:32:29Z khớp boot ~10:30:29Z; journald start 10:30:10Z theo clock lag). /tmp (tmpfs) BỊ WIPE theo reboot: mất `/tmp/t8-270-run/` (SUM + ram log + o8 log live), `/tmp/t8-270-run-evidence-t2/` (bằng chứng F-270-T8-2), `/tmp/waiter270.log`. Bản sao kit trong `hidden_files/round270-t8/smoke/` + O8 JSONs còn nguyên (persistent). **Mọi số đo đợt 270 đều trên #251; #252 chỉ xuất hiện sau khi chốt.** Sửa LIMITS lần cuối (số paths 35→34 B + ghi chú này) viết trên #252, .done tạo lại sau đó.

## §4. Đối chiếu T56-270 — harness GIỐNG HỆT về 85m4/86n2; 84l10 KHÁC NHAU (T56 PASS, T8 FAIL)

- **T56 harness 5 pha trên #251: 5/5 ec=0 (HOÀN CHỈNH, độc lập).** ALL DONE 09:53:48Z: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0` — KHÁC T8 ở duy nhất webkit 84l10 (T8 exit=1). T56 chạy trước T8 (chiếm :199 lúc 09:35:09Z; T8 chờ bằng claim rồi chạy ngay sau khi T56 xong — xem §5.0).
- **T56 webkit 84l10 (09:35:17–09:38:42Z, ok=True):** W1 3/3 PASS (delta +1); W2 INCONCLUSIVE giống T8 (finalPlayhead 29,833 < ngưỡng 29,9; Δ=1); **E4 PASS (reachedEnd=true, restart 4→4, finalCt=3,133, ended=false)**. So với T8 (E4 FAIL, reachedEnd=false, restart 11→11, finalCt=4, ended=true) — cùng boot, cùng bundle, cùng src, chỉ khác thời điểm chạy (cách nhau ~19 phút). Kết luận: E4 FAIL của T8 là flake tải/thời gian, không phải hồi quy xác định (xem §5.1).
- **Lưu ý:** JSON của T56 mang nhãn boot `41c46b4e` trong tên file (vd `webkit-84l10-boot41c46b4e-...`) — NHÃN STALE (nội dung + summary của họ xác nhận chạy trên #251, BOOT-CHECK-OK 39eb89b3, start 09:35:09Z). T8 ghi nhận để T10/parent đối chiếu, không dùng nhãn file của T56 làm bằng chứng boot.
- **T56 O8 cross-check trên #251: att1 21/21, att2 20/21, chromium 21/21.** Att2 (10:04:40Z): FAIL duy nhất E0 `Failed to load resource: Could not connect to 127.0.0.1: Connection refused` ×3 — teardown artifact (cùng họ E0 HMR của T56-269 att1 và T8-270 att1), S0–S7 đều PASS. Att1 21/21, chromium 21/21. S2 cả 3 run: `{"maskPanel":true,"trackPanel":true}` — khớp T8 (§6.1). T56 DONE 10:06:16Z (webkit1=0, webkit2=1, chromium=0).
- **T56 POSTBOOT cho #251: CÓ — `POSTBOOT_PASS-39eb89b3`** (1.397 B, 09:34Z, trong `round270-t56/`); gate O8 của T8 dùng chính file này, route (i) — xem §6.0. Poll POSTBOOT của T56 (poll0/poll2) + T5 (poll0) đều `KET LUAN: DU DIEU KIEN` từ 08:28:21Z (route (iii) cũng sẵn).
- T56 suites (đọc log của họ, đối chiếu chéo, không phải số của T8): xem LIMITS T56-270.

## §5. Harness 5 pha — run 1 DUY NHẤT, 4/5 KHÔNG FAIL trên #251 (relaunch sau sự cố T2)

### §5.0 Driver — chờ :199 bằng claim + RELAUNCH sau khi T2 fail-loud giết sampler

- **Driver lần 1 (09:37:17Z) BỊ GIẾT CÓ CHỦ Ý bởi T8 lúc ~09:44:15Z** (kill PID chính xác 184109 helper + 184045 driver, KHÔNG pkill -f): test-fail-loud T2 chạy driver thật chồng lên driver live (xem F-270-T8-2 §14) — truncate live $SUM + giết RAM sampler (pgid 184101, chỉ 5 mẫu 09:37:27–09:39:28Z, driver stderr ghi `184101 Killed`). Driver lần 1 khi bị giết đang chờ claim (CHO 360s/1500s lúc 09:43:32Z), chưa chạy pha nào, chưa acquire lock, chưa khởi động Xvfb — giết sạch, không mất số đo pha nào. Bằng chứng giữ lại: `/tmp/t8-270-run-evidence-t2/` (bản copy $SUM 2 dòng + ram log 5 mẫu + phase-gate log) + kit `smoke/phase-gate-270t8.log` (386 B, gồm cả dòng driver-start của lần 1 + T2). Kit summary của lần 1 (2 dòng CHO) đã xóa sau khi flush — không để lẫn vào run thật.
- **Driver lần 2 (run 1 DUY NHẤT, relaunch 09:44:41Z+): start 09:45:05Z, BOOT-CHECK-OK (#251), CHECK-FRESH-OK.** RAM sampler pgid 199246, Balloon lúc start 2.574.484 kB, MemAvailable 1.498 MB. **XVFB-199-CLAIM: T56 đang giữ :199 (claim-t56-round270-39eb89b3, xvfb pid 181709) — driver CHỜ** (poll 15 s, log `CHO` mỗi 60 s), **acquire được claim riêng ~09:53:5xZ** ngay sau khi T56 ALL DONE 09:53:48Z (claim `claim-t8-270-39eb89b3.txt`), Xvfb :199 pid 215060. Tổng chờ ~8m50s (CHO 0s 09:45:06Z → 480s 09:53:11Z) — lần thứ 2 liên tiếp xung đột :199 được giải quyết bằng chờ thay vì FAIL (xem §14/F-269-T8-2).
- **ALL DONE 10:20:13Z, DRIVER-EXIT=0: `ec webkit: 84l10=1 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** PHASE-GATE-TONG-KET: kiểm=17 hold=0 mid-window=0. Không live_diags ở pha nào; không WATCHDOG-137. Vite lock nhả sau mỗi pha (release_gate_rc=0 cả 5 pha; lock cuối nhả 10:20:12Z, giữ 283 s).
- Src/bundle ổn định suốt lần chạy: preview.tsx fde1482c (không đổi); dist DSS_eF7i md5 2fd52e17 (không đổi — rebuild 08:48:21Z byte-identical, xem §8).
- Summary live `smoke/run-webkit-summary.txt` — run 1 duy nhất (bản relaunch), không nối run bị giết.

### §5.1 WebKit 84l10 — FAIL (E4 FAIL; W1 PASS, W2 INCONCLUSIVE) — run 09:54:01–09:57:07Z, exit=1

- **W1 3/3 PASS** (delta +1 mỗi lần; hạ-cánh-về-target=true cả ba; pause/resume PASS).
- **W2 INCONCLUSIVE** — playhead cuối=29,8 (ngưỡng tới cuối là ≥29,9 theo script dòng 480: `playhead >= CLIP10_DUR - 0.1`; 29,8 < 29,9), restart tự nhiên Δ=6, errors=0. Playhead tiến bình thường tới ~40 s rồi kẹt ở 29,8 từ elapsed 45 s tới 70 s (seeking=true nhấp nháy) — element giãy gần cuối rồi đứng. T56 cũng INCONCLUSIVE (29,833; Δ=1) — W2-inconclusive là kết quả lấy mẫu may rủi ở cả hai lane đợt này (269: T8 W2 PASS với playhead cuối=30).
- **E4 FAIL — `reachedEnd=false`** (script: `playhead >= CLIP4_DUR - 0.05 && !playing`, tức ≥3,95 và không playing, trong 25 s). Mẫu E4: playhead 1,767 (5 s) → 3,567 (10 s) → 3,667 (15 s) → 3,9 (20 s) → 3,9 (25 s) — video chỉ tiến ~0,2× thời gian thực rồi đứng ở 3,9, playing=true suốt; không bao giờ đạt 3,95. Sau 3 s chờ thêm: restartEndedVideo 11→11 (không restart), ct cuối=4, ended=true, errors=0. JSON `webkit-84l10-boot39eb89b3-l10-webkit-loop-w1-report.json` ok=False.
- **Đối chiếu:** T56 E4 PASS 19 phút trước (reachedEnd=true, restart 4→4, finalCt=3,133); chromium E4 của chính T8 PASS (§5.3). RestartEndedVideo là đếm CỘNG DỒN cả run (T8: 3 W1 + 6 W2 + 2 E4 = 11; T56: 3 + 1 + 0 = 4) — con số 11 không phải 11 lần restart trong E4. **Kết luận: E4 FAIL là stall pipeline media dưới tải (playhead tiến 0,2× rồi kẹt ở 3,9), không phải hồi quy xác định** — cùng boot/bundle/src, T56 pass trước đó, chromium pass sau đó. Chuỗi 84l10-clean của owner vẫn GÃY theo luật đếm (run không pass) — xem §7.

### §5.2 WebKit 85m4 — PASS (P5 6 mẫu; +0 restart) — run 10:06:19–10:10:41Z, exit=0, live_diags=0

- P1 PASS (không restart dư), P2 PASS (reset xong, 0 extra), P3 PASS (0 restart), P4-lần1/2/3 PASS (delta +1 cả ba), **P5: longestFrozenSeekSamples=6 (~1,2 s), extraCount=0, extraEvents=[] — 0 restart do stall**. Script verdict "KHÔNG FAIL". JSON `webkit-85m4-boot39eb89b3-m4-webkit-w7-report.json` ok=True.
- Lưu ý thời gian: lock-acquire 10:06:19Z (chờ ~9 phút sau khi wk 84l10 xong 09:57:07Z — T56 O8 + các lane khác giữ lock vite; driver chờ đúng luật, không chạy không lock).

### §5.3 Chromium 84l10 — PASS (E4 PASS) — run 10:10:57–10:12:32Z, exit=0

- W1-lần1/2/3 PASS (delta +1); W2 PASS (playhead cuối=30, Δ=0, errors=0); **E4 PASS (tới cuối=true, playing cuối=false, restartEndedVideo 5→5 sau 3 s, ct cuối=4, ended=true, errors=0)**. JSON `chromium-84l10-boot39eb89b3-l10-webkit-loop-w1-report.json` ok=True.

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu) — run 10:12:48–10:15:13Z, exit=0, live_diags=0

- P1 PASS, P2 PASS (0 extra), P3 PASS (0 restart), P4-lần1/2/3 PASS (delta +1; đồng bộ nhanh), **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s)**, extraEvents=[]. JSON `chromium-85m4-boot39eb89b3-m4-webkit-w7-report.json` ok=True.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT) — run 10:15:29–10:20:11Z, exit=0, live_diags=0

- P1/P2/P3 PASS, P4-lần1 PASS (**delta=+2** — artifact bắn lặp F-268-T8-3, xem §14), P4-lần2/3 PASS (delta +1), P5 PASS (seek kẹt dài nhất 0 mẫu), **P6 KHÔNG-KẸT (element phát thường suốt 90 s chờ — 0 restart; base=end=6)**; trong 90 s chờ playhead=30, ct=29,998, paused=true, playing=false suốt; 10 s after-landing n=43/50, ct=29,998, playhead=30, seeking=false. JSON `chromium-86n2-hb128-boot39eb89b3-n2-webkit-w7-report.json` ok=True.

## §6. O8 — 2/3 run pass, KHÔNG FULL PASS (att1 20/21 chỉ FAIL E0 teardown)

### §6.0 O8 — trạng thái + gate

- **O8 DONE 10:26:53Z, webkit1=1 webkit2=0 chromium=0 (2/3 run pass).** Driver start ~10:21:0xZ, BOOT-CHECK-OK (#251); vite lock acquire ngay (lock TRỐNG); **O8-GATE PASS poll 1 (10:21:21Z)** qua route (i) — `POSTBOOT_PASS-39eb89b3` của T56, gst_so=269, inspect=1624, dpkg=1569. PHASE-GATE-TONG-KET O8: kiểm=10 hold=0 mid-window=0. DRIVER-EXIT=0. Att1 10:21:25–10:23:36Z; att2 10:23:55–10:25:42Z; chromium 10:25:42–10:26:53Z. Lock nhả sau DONE (vite sau release curl5560=000000 curl5554=000000). Probe S1 bỏ qua (att1 20/21 nhưng chỉ FAIL E0 — S1 PASS).
- O8 driver: `o8-driver-270t8.sh` (bash -n OK); lock ticket `t8-round270`; WebKit port 5560 / debug 9658, Chromium port 5554 / debug 9656, displays :189 (wk) / :197 (cr); mỗi node run bọc `timeout 480`; fixture từ `round87-o8/headed` (o8-white-720p-6s.mp4, o8-ball-720p-6s.mp4, o8-track-35-65.json).
- Bundle/source lúc chạy (kiểm trước khi chạy, xem §8): dist `index-DSS_eF7i.js` (md5 2fd52e17, 1.861.653 B — bản chứa fix, không đổi từ 269); src `preview.tsx` fde1482c (không đổi); o8w script md5 4994b4fc (không đổi từ 268); headed script c8acd72e.

### §6.1 O8 — giá trị đo (att1 vs att2 WebKit + Chromium)

- **WebKit att1: exit=1 (10:21:25–10:23:36Z), 20/21 PASS — FAIL duy nhất E0.** S0 setup (3 clip, project 1280x720); S1 tắt auto-proxy; S2 import clip W + thêm lên timeline + cô lập + chọn; **S2 MaskPanel + TrackPanel đều hiện — `{"maskPanel":true,"trackPanel":true}`**; S3 bấm "Bật mask" (mask mặc định rect) + hình học ellipse; S4 mask tĩnh đúng vị trí; S5 gắn quỹ đạo 13 điểm + mask bám track; S6 gợi ý O5 (b1/b2a/b2b/b3/b4 đều PASS); S7 chẩn đoán PASS; **E0 FAIL — `WebSocket connection to 'ws://127.0.0.1:5560/' failed: Could not connect to 127.0.0.1: Connection refused` ×3** (HMR ws refused sau khi trang đóng — teardown artifact, cùng họ E0 của T56-269 att1 và T56-270 att2; S0–S7 đều PASS, không phải lỗi sản phẩm). JSON `o8-webkit/o8w-clicktest-report-attempt1.json` 10.932 B.
- **WebKit att2: exit=0 (10:23:55–10:25:42Z), 21/21 PASS.** S2 `{"maskPanel":true,"trackPanel":true}`; S3/S5/S7 PASS; E0 sạch. JSON `o8-webkit/o8w-clicktest-report-attempt2.json` 10.284 B.
- **Chromium (đối chứng): exit=0 (10:25:42–10:26:53Z), 21/21 PASS.** S2 `{"maskPanel":true,"trackPanel":true}`; S3 Bật mask; S5 gắn quỹ đạo 13 điểm; S7 chẩn đoán; E0 sạch. JSON `o8-chromium/o8-clicktest-report-chromium.json` 12.632 B.
- **Ghi chú đếm:** "21/21" là đủ 21 bước. "2/3 run pass" là verdict run (att1 exit=1 do E0).

### §6.2 O8 — verdict (parent quyết): GIỮ 14, KHÔNG FULL PASS

- **Đề xuất: O8 GIỮ 14.** 2/3 run pass (att2 + chromium 21/21; att1 20/21 chỉ FAIL E0 teardown artifact). Không FULL PASS nên chuỗi không tăng (tiền lệ 268: O8 GIỮ 13 khi 0/3). Chuỗi O8 sang đợt 271 là 14 (parent quyết FINAL).
- F-268-T8-4 vẫn sửa gốc: S2 TrackPanel=true 6/6 run O8 độc lập (T8 3 + T56 3); E0 FAIL ở cả hai lane đều là teardown artifact (HMR ws / resource refused sau khi trang đóng), S0–S7 đều PASS.

### §6.3 O8 — S2 TrackPanel vẫn hiện (không hồi quy F-268-T8-4)

- Cả 3 run của T8 + cả 3 run của T56 đều S2 `{"maskPanel":true,"trackPanel":true}`. Không có run nào trackPanel=false như đợt 268.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi (run hoàn chỉnh duy nhất của owner)

- **Stall 85m4: SẠCH đợt thứ 15 (đề xuất).** Run 1: wk P5 6 mẫu (~1,2 s) + cr P5 0 mẫu — cả hai đều PASS, 0 restart do stall (extraCount=0 cả hai; wk P4/P5 không có extraEvents). Không có stall thật nào trong đợt.
- **86n2-clean: 13 → 14 (đề xuất).** Run 1 cr 86n2 P6 KHÔNG-KẸT (0 restart trong 90 s chờ + 10 s after-landing; base=end=6).
- **84l10-clean: GÃY 4 → 0 (đề xuất).** Run 1: wk E4 FAIL (reachedEnd=false — stall pipeline, xem §5.1) dù cr E4 PASS. Chuỗi đếm run hoàn chỉnh PASS cả hai engine của owner; run này không pass nên chuỗi đứt (tiền lệ 261: GÃY 11 → 0; 263: GÃY 1 → 0). T56 đối chiếu PASS cùng check 19 phút trước — failure là flake, nhưng luật đếm theo run của owner.

## §8. Bundle — DSS_eF7i.js, không đổi nội dung (rebuild 08:48:21Z byte-identical)

- Dist bundle: `apps/web/dist/assets/index-DSS_eF7i.js` — md5 `2fd52e1706bd350bf65c1642c08ed715`, 1.861.653 B, mtime 08:48:21Z (P1 rebuild trong đợt — md5/size GIỐNG HỆT bản 04:03:12Z đợt 269, tức rebuild byte-identical từ cùng src; T8 kiểm md5 ở 08:45Z (mtime cũ 04:03:11Z), 09:36Z, 10:23Z — md5 không đổi suốt đợt). CSS `index-BecjykzA.css` 96.397 B, md5 5b581580 (không đổi từ 269).
- Src md5 (không đổi suốt harness + O8): `apps/web/src/preview.tsx` `fde1482c3864ae85d6eee6a5f3459c22`; `apps/web/src/Inspector.tsx` `cfa30cda9dcbd944b19ebc2468bd3875`; `apps/web/src/lib/stabilizePreview.ts` `0592855a929252f03928177423fa91d8`.
- O8 script `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` md5 4994b4fc (không đổi từ 268); headed script `clicktest-87o8-mask-track-headed.mjs` c8acd72e.
- Harness/O8 chạy trên vite dev (serve src trực tiếp); dist rebuild byte-identical không ảnh hưởng số đo.

## §9. Postboot + selfcheck — kiểm trực tiếp (T8 tự chạy)

- **Selfcheck #251** (09:34:15Z, 928 B, đã ghi kit): **6/6 lib CÓ** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7), gst-inspect 1624, plugin dir 269, libgst* 79, libgstreamer-1.0.so.0 CÓ, gst-plugin-scanner VANG (chưa cài — chỉ là công cụ chẩn đoán), gst-inspect-1.0 CÓ, dpkg 1569, cache 180, lists 37, MemAvailable 1.462 MB, Balloon 5.094.484 kB. Replay ĐÃ XONG (dpkg 1569 = đầy đủ).
- POSTBOOT T56: `POSTBOOT_PASS-39eb89b3` (#251, T56-270, 1.397 B, 09:34Z). Không có POSTBOOT cho #250 (chết trước khi T56 kịp poll — #250 chỉ sống 12.944 s, chết 08:28:21Z theo #70, trước khi đợt mở). Gate O8 trên #251 dùng route (i) file này (xem §6.0); route (iii) poll-PASS cũng sẵn (T56 poll0/poll2 + T5 poll0 đều `KET LUAN: DU DIEU KIEN`).
- Debroot `/home/hatch/workspace/tmp-q6r3-debroot/` nguyên vẹn (269 GST plugin, libs đủ) — WebKit chạy qua debroot (F-197-T8-1).

## §10. Suite + sức khỏe cell

### §10.1 Suite kiểm kit — CẢ 4 CHẠY ĐƯỢC ĐỢT NÀY (lần đầu kể từ 268)

- `test-bootcheck-waiter-270t8.sh`: **16/16 PASS** (09:34–09:39Z, boot test=39eb89b3). Fake POSTBOOT trong test dùng đúng boot #251.
- `test-waiter-glob-270t8.sh`: **PASS=21 FAIL=0 SKIP=0** (boot test=39eb89b3).
- `test-o8gate-glob-270t8.sh`: **PASS=9 FAIL=0** (09:39:46Z; G1/G2/G5/G5b/G6/G7/G8 + G3'/G4' iso; G3/G4 SKIP — POSTBOOT_PASS thật đã tồn tại trong round270-t56 nên không ghi đè/xóa, kiểm cách ly ở G3'/G4'). G5 xác nhận driver có glob `POSTBOOT_PASS*` + đủ round244/246/250/251/252/253/269/270-t56; G5b xác nhận 2 danh sách dir DONG NHAT (38 dir).
- `test-fail-loud-270t8.sh`: **PASS=41 FAIL=0 SKIP=0** (09:39–09:40Z) — NHƯNG T2 của nó chạy driver thật chồng lên driver harness live (xem F-270-T8-2 §14): từ đợt sau, chạy fail-loud TRƯỚC khi launch harness (hoặc sau khi harness xong), KHÔNG chạy chồng.

### §10.2 Kit — build cho #251 (không re-baseline giữa đợt)

- Kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round270-t8/` dựng từ round269-t8 bằng `build-kit-270t8.sh` (chỉ copy script, không scratch/log/JSON; sed 269→270, boot #251; waiter deadline 05:35 → 11:35; O8 driver GIỮ round269-t56/t5 + BO SUNG round270-t56/t5 theo F-245-T8-16; G3 SKIP glob F-268-T8-1 còn nguyên; bash -n + python ast + node --check đều OK). Build 08:50:36–08:50:42Z (gate-check PASS 2/2 trước khi build — S1 mở 08:51:37Z, sau khi build xong).
- Fixture rebuild 1 lần trên #251 (09:33:47Z, sau GO): hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549 — khớp kỳ vọng đợt 125, **4/4 VERIFY-OK, exit 0** (script có `set -e` + verify sau mỗi encode — F-269-T8-1).
- Vite lock: ticket `t8-round270` (harness acquire/release bình thường cả 5 pha; O8 acquire ngay 10:21:22Z, nhả 10:26:53Z).
- Claim :199: xem §14/F-269-T8-2 (file claim trong `hidden_files/xvfb-199/`; kit không giữ claim; cả hai claim đều release sau khi xong — thư mục claim sạch lúc 10:27Z).

### §10.3 RAM sampler trong harness (run relaunch)

- `smoke/ram-270t8-webkit.log`: 70 mẫu (09:45:05–10:19:46Z, driver relaunch). MemAvailable 689–2.866 MB (đầu 1.500, cuối 1.079); balloon 2.054.488–4.262.484 kB; load5 lúc cuối 3,55. Avail min 689 MB — máy tải nặng suốt đợt (8–10 lane song song).
- Sampler của driver lần 1 (bị giết): chỉ 5 mẫu (09:37:27–09:39:28Z) — xem F-270-T8-2; bằng chứng trong `/tmp/t8-270-run-evidence-t2/ram-270t8-webkit.log`.
- RAM-min của đợt là việc của T5/T9; T8 chỉ ghi số trong cửa sổ harness.

## §11. Tự kiểm DECODE — T8: 1 F (F-270-T8-1, tự báo)

- DECODE-270 (P3): S1 [08:51:37Z, ~08:55:0xZ] (smoke att1 exit=0; probe log `exit=0 08:54:55`); khe không-marker ~40 s; D1a [08:55:42Z, 09:33:10Z] (driver-270: normal-a/b/c/d att1 đều exit=0, OK att1); **GO 09:33:10Z** (`MARKER DECODE-MEASURING GO (driver-270 ket thuc binh thuong)` — P3 driver-270.log). T8 xác minh GO bằng 3 nguồn độc lập: marker vắng 2 lần kiểm (09:33:14Z + 09:33:21Z) + waiter270.log (marker P tới 09:32:55Z, vắng từ 09:33:15Z) + dòng GO trong driver-270.log — không rơi bẫy GO giả (khe ~40 s giữa S1 và D1a lúc 08:55Z đã được phát hiện: marker vắng 08:55:08Z nhưng quay lại 08:55:42Z — T8 KHÔNG viết file trong khe đó).
- **T8: 1 F — F-270-T8-1 (xem §14).** Mọi lần ghi khác của T8 đều ngoài cửa DECODE (kit build xong 08:50:42Z trước S1 mở 08:51:37Z; rebuild/selfcheck/tests/harness/O8 đều sau GO 09:33:10Z). Phase-gate run 1: 17 kiểm / 0 hold / 0 mid-window; O8: 10 kiểm / 0 hold / 0 mid-window.
- W1: T8 không quan sát cửa W1 nào trong lúc làm việc (gate-check PASS ở mọi lần ghi; waiter270.log: W1 vắng tới 10:27:30Z). T4-270 chưa mở cửa W1 tính tới lúc T8 chốt — T10/parent đối chiếu với log T4.

## §12. Bảng nộp đợt 270 (kiểm trên đĩa lúc viết LIMITS — số cuối xem báo cáo nộp của T8, parent kiểm lại)

| Cờ | Đường dẫn | Kích thước | md5 | mtime (Z) |
|---|---|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND270_T8_LIMITS.md` | (xem báo cáo nộp) | (xem báo cáo nộp) | viết ~10:28–10:33Z, gate-check PASS ngay trước khi viết |
| 2. `.done` | `docs/PHASE9_ROUND270_T8_LIMITS.md.done` | 0 B | — (file rỗng) | tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round270-t8.txt` | 34 B (1 entry + NUL) | xem báo cáo nộp | tạo sau khi LIMITS chốt |

- Boot lúc chốt: #251 (39eb89b3, btime 1796891301) — kiểm lại sau khi viết LIMITS, trước khi tạo `.done` (bài học §14.11-265). **Reboot #71 #251→#252 ~10:30:29Z, SAU khi .done + paths đã tạo — xem §3.**
- O8 270: **2/3 run pass** (webkit1=1, webkit2=0, chromium=0; att1 20/21 E0-only, att2 21/21, chromium 21/21). Chuỗi đề xuất: O8 **GIỮ 14**; 84l10-clean **GÃY 4 → 0**; 86n2-clean **13 → 14**; stall 85m4 **sạch đợt thứ 15**.

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND270_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round270-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-270-T8-1 (mới — T8 TỰ BÁO, 1 file trong cửa DECODE S1): sửa `test-o8gate-glob-270t8.sh` (1 lần sed, mtime 08:52:15.32Z) trong lúc S1 đang mở [08:51:37Z, ~08:55:0xZ].** Nội dung sửa chỉ là message G5 (thêm `269/270` — đúng nội dung, không ảnh hưởng số đo). Nguyên nhân gốc: lệnh gate-check + sed nối bằng `;` thay vì `&&` — output gate-check ĐÃ hiện marker (08:52:12Z) nhưng sed vẫn chạy vì không có điều kiện dừng. Bài học đứng (mở rộng F-269-P2-1): **gate-check phải ĐIỀU KIỆN HÓA lần ghi bằng `&&`/exit tường minh, không bao giờ nối bằng `;`** — kiểm thấy marker mà lệnh sau vẫn chạy thì kiểm vô nghĩa. T8 đếm 1 F cho file này (1 lần ghi, 1 file).
- **F-270-T8-2 (mới — T8 TỰ BÁO, test-fail-loud T2 chạy chồng driver live):** T8 launch driver harness 09:37:17Z, rồi chạy test-fail-loud 09:39:46Z TRONG LÚC driver đang chờ claim :199. T2 chạy driver thật (run-webkit-270t8.sh, check-fresh tạm ẩn) → (a) driver T2 truncate live $SUM (`: > $SUM` — F-228-T8-2 đã biết; test chỉ backup kit summary `$T8/smoke/run-webkit-summary.txt`, KHÔNG backup live `/tmp/t8-270-run/run-webkit-summary.txt` — dòng start/BOOT-CHECK-OK/RAM-pgid của driver live bị xóa khỏi $SUM); (b) cleanup của driver T2 chạy `pkill -9 -f "ram-270t8-webkit.log"` → giết RAM sampler của driver live (pgid 184101; driver stderr ghi `184101 Killed`; sampler chỉ còn 5 mẫu 09:37:27–09:39:28Z). T8 xử lý: kill driver live bằng PID chính xác (helper 184109 + driver 184045, KHÔNG pkill -f), xóa 2 kit summary của run bị giết (bằng chứng đã giữ trong `/tmp/t8-270-run-evidence-t2/` — **đã mất theo reboot #71, xem §3; kit `smoke/phase-gate-270t8.log` còn giữ dòng interleave**), relaunch driver 09:44:41Z — run relaunch sạch (CHECK-FRESH-OK + BOOT-CHECK-OK + sampler 70 mẫu). Bài học đứng: **chạy test-fail-loud TRƯỚC khi launch driver harness (hoặc sau khi harness xong), KHÔNG BAO GIỜ chạy chồng** — T2 chạy driver thật nên không được chạy song song với driver live cùng $TMP8. Đề xuất sửa test (đợt sau): T2 backup cả live $SUM + đổi `pkill -f "ram-...log"` thành kill theo pgid của chính driver đó (process-scoped).
- **F-269-T8-1 (cũ): CÒN HIỆU LỰC.** rebuild-fixtures có `set -e` + verify sau mỗi encode. Chứng live đợt này: rebuild trên #251 4/4 VERIFY-OK exit 0.
- **F-269-T8-2 (cũ): CÒN HIỆU LỰC — cơ chế báo hiệu :199 dùng thật lần thứ 2.** T56 claim 09:35:09Z–~09:53:5xZ; T8 chờ 8m50s rồi acquire claim riêng (Xvfb pid 215060) và chạy đủ 5 pha — KHÔNG còn FAIL khởi động như run 4 đợt 268. Cả hai claim đều được release sau khi xong (thư mục claim sạch lúc 10:27Z). Giữ cơ chế này làm chuẩn.
- **F-268-T8-1 (cũ): ĐÃ SỬA từ 268, CÒN HIỆU LỰC ở 270 — VÀ ĐƯỢC CHỨNG LẠI BẰNG CHẠY TEST.** G3 SKIP trong `test-o8gate-glob-270t8.sh` dùng glob `POSTBOOT_PASS*`; test o8gate-glob chạy được đợt này: **9/9 PASS** (G5/G5b kiểm trực tiếp driver có glob + 38 dir).
- **F-268-T8-3 (cũ): CÒN MỞ — artifact bắn lặp delta=+2 TÁI HIỆN đợt này.** Chromium 86n2 P4-lần1 (+2) run 1 (cùng họ với P4-lần2/lần3 đợt 269). 85m4 cả hai engine đều [1,1,1] (không +2). Script vẫn PASS (hạ-cánh-về-target=true). T8 không sửa script đo chung của repo khi chưa có phán T10 — ghi nhận đúng bản chất, không sửa số.
- **F-268-T8-4 (cũ): ĐÃ SỬA GỐC (P1-269), KHÔNG TÁI PHÁT.** O8 S2 TrackPanel=true 6/6 run (T8 3 + T56 3); E0 FAIL ở att1 T8 + att2 T56 đều là teardown artifact, S0–S7 đều PASS.
- **GO giả giữa S1 và D1a (khe ~40 s, 08:55:08–08:55:42Z):** marker vắng lúc 08:55:08Z (waiter của T8 báo GO-DETECTED) nhưng quay lại 08:55:42Z — T8 đã KHÔNG viết file trong khe đó (chỉ kiểm tra read-only + xác minh bằng driver-270.log sau này). Bài học: marker vắng 1 lần kiểm CHƯA đủ kết luận GO — cần GO ghi trong log P3 và/hoặc vắng liên tục + scan output.
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8, ghi để parent nhớ).
