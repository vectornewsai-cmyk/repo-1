# PHASE9 ROUND 269 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — O8 3/3 FULL PASS (21/21 × 3, exit=0 cả ba) trên boot #249, bundle DSS_eF7i (P1 sửa gốc F-268-T8-4 xong, verify độc lập).** Harness 5 pha HOÀN CHỈNH 5/5 trên #249 (ALL DONE 04:10:56Z, phase-gate 17/0/0). Cơ chế báo hiệu :199 đã cứu 1 lần chạy harness (chờ T56 ~9 phút thay vì FAIL như run 4 đợt 268); T56 đã dùng chung cơ chế.
> Đợt mở 02:35:51Z 10/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z (12:35:51 +07). FREEZE ~04:35:51Z.

## §1. Verdict — ĐO MỚI 269 (parent quyết FINAL ở §14.2-269)

- **Harness 5 pha (run 1 DUY NHẤT, HOÀN CHỈNH, boot #249): 5/5 KHÔNG FAIL** — webkit 84l10 ec=0 (E4 PASS), webkit 85m4 ec=0 (P5 5 mẫu ~1,0 s; +3 restart đều `ended-at-duration` tự nhiên, không phải stall), chromium 84l10 ec=0 (E4 PASS), chromium 85m4 ec=0 (P5 0 mẫu), chromium 86n2 ec=0 (P6 KHÔNG-KẸT, 0 restart). ALL DONE 04:10:56Z, DRIVER-EXIT=0, phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags ở pha nào; không WATCHDOG-137.
- **O8 — 3/3 run pass, FULL PASS (21/21 × 3, exit=0 cả ba):** webkit att1 exit=0 (04:11:45–04:12:44Z), webkit att2 exit=0 (04:12:44–04:13:44Z), chromium exit=0 (04:13:44–04:14:45Z). S2 `{"maskPanel":true,"trackPanel":true}` cả 3 run; S3 Bật mask + hình học mask PASS cả 3 run; S5 gắn quỹ đạo 13 điểm + mask bám track PASS; S7 chẩn đoán PASS; E0 sạch cả 3 run. Probe S1 bỏ qua (att1 PASS). F-268-T8-4 ĐÃ SỬA GỐC (xem §6.3). T56 đối chiếu độc lập: att1 20/21 (FAIL duy nhất E0 WebSocket HMR — teardown artifact), att2 21/21, chromium 21/21 (xem §4 — KHỚP §6.0, bài học (p)-268).
- **Đề xuất chuỗi (parent quyết):** O8 **13 → 14 (FULL PASS)**; 84l10-clean **4 → 5** (run hoàn chỉnh PASS cả hai engine); 86n2-clean **12 → 13** (cr 86n2 P6 KHÔNG-KẸT); stall 85m4 **sạch đợt thứ 14** (wk P5 5 mẫu + cr P5 0 mẫu; +3 restart wk đều ended-at-duration, không phải stall).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-268 (aggregate-268 123.625 B / `7ce42729`)

- Đợt 268 = KHÔNG SẠCH; r268 = 14/32/32/29; 204–268 = 818/3.324/3.117/3.073. O8 GIỮ 13 (T8 0/3, T56 0/3 giống hệt — F-268-T8-4 TÍNH: TrackPanel vắng, hồi quy thật v4 UI). 84l10-clean 3 → 4; 86n2-clean 11 → 12; stall 85m4 sạch đợt thứ 13. OUTAGE #24 TÍNH (tổng 23 → 24). CA #99 + #100 đều KHÔNG TÍNH (nhạy). F-218 51 → 53. (m) #240/#241 = 1 FINAL (n → 128/152). DECODE 139 → 142 (3 F). Marker 157 → 161; STALE 27 → 29. Yên #132: 0 lượt hợp lệ. Reboot #61–#66 đều THẬT. Bundle guard cập nhật sang QY2RDq0S (1.859.263 B, md5 7e086c23).

## §3. Boot — 2 boot trong đợt (kiểm trực tiếp /proc/sys/kernel/random/boot_id + /proc/stat btime)

| Boot | boot_id (8 ký tự đầu) | btime (Z) | Sống | Chết (reboot) | T8 đo gì |
|---|---|---|---|---|---|
| #248 | be72c7f7 | 02:35:07 | 1.017 s = 16m57s | #68 02:52:04Z | kit build + fixture rebuild lần 1 + selfcheck (chỉ /tmp, MARKER-HOLD) |
| #249 | bb895581 | 02:52:04 | đang sống (kiểm 04:15:57Z) | — | kit re-baseline + fixture rebuild lần 2 + suite kit + harness run 1 HOÀN CHỈNH + O8 3/3 |

- **Đánh số reboot CHƯA NGÃ NGŨ:** T8 đếm reboot vào #248 là #67, reboot 02:52:04Z (#248→#249) là **#68** (tiếp sau #66 đợt 268 lúc 19:54:41Z). P3-269 ghi reboot 02:52:04Z là **#67** (§5 P3 LIMITS) — có thể P3 không đếm reboot vào #248 lúc 02:35:07Z. T10/parent phán số chuẩn; T8 ghi cả hai.
- Reboot 02:52:04Z giết phiên exec chạy smoke của P3 NGAY SAU khi smoke JSON đã ghi xong (02:52:13Z giờ cũ — lệch đồng hồ giữa hai boot ~9–40 s, giờ cũ chạy nhanh hơn; xem P3 §13.2). /tmp bị wipe theo reboot (fixture rebuild lần 1 mất, phải rebuild lại trên #249). Ổ đĩa KHÔNG đầy (/home 7%, còn 6,8G — P3 kiểm 02:41Z); nguyên nhân reboot chưa rõ, không phải ENOSPC.
- Boot lúc mở đợt #248 đã xác minh 02:41Z (be72c7f7-f8fc-4e1b-89f4-3b987929946e, btime 1796870107) — khớp brief.

## §4. Đối chiếu T56-269 — harness GIỐNG HỆT T8; O8 20/21 + 21/21 + 21/21 (KHỚP §6.0)

- **T56 harness 5 pha trên #249: 5/5 ec=0 (HOÀN CHỈNH, độc lập).** ALL DONE 03:53:16Z: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0` — KHỚP TỪNG SỐ với run 1 của T8 (§5). PHASE-GATE-TONG-KET T56: kiểm=17 hold=0 mid-window=0 — giống hệt T8. T56 chạy trước T8 (chiếm :199 lúc 03:38:40Z; T8 chờ bằng claim rồi chạy ngay sau khi T56 xong — xem §5.0/F-269-T8-2).
- **T56 O8 cross-check trên #249 (cùng src/bundle với T8): att1 20/21, att2 21/21, chromium 21/21.** Att1 (03:55:31Z): FAIL duy nhất E0 `WebSocket connection to 'ws://127.0.0.1:5560/' failed: Connection refused` — teardown artifact (HMR ws refused sau khi trang đóng; cùng họ E0 đợt 266 att2), S0–S7 đều PASS. Att2 (03:57:32Z): 21/21 PASS. Chromium (03:58:32Z): 21/21 PASS. S2 cả 3 run: `{"maskPanel":true,"trackPanel":true}` — khớp T8 (§6.1). Kết luận chung: lỗi TrackPanel đã hết; E0 của T56 att1 không phải lỗi sản phẩm.
- **T56 POSTBOOT cho #249: CÓ — `POSTBOOT_PASS-bb895581`** (trong `round269-t56/`; gate O8 của T8 dùng chính file này, route (i) — xem §6.0). T56 selfcheck #249 (03:32Z) tồn tại. T56 đã re-baseline kit sang #249 (EXPECT boot bb895581).
- T56 suites (đọc log của họ, đối chiếu chéo, không phải số của T8): bootcheck-waiter 16/16; waiter-glob 21/21 (boot test=bb895581); o8gate-glob **9/9**; fail-loud **29 PASS / 1 FAIL** (chi tiết chờ T56 nộp LIMITS — T8 chỉ đối chiếu tổng).
- **T56 ĐÃ DÙNG cơ chế claim :199** (xem §14/F-269-T8-2): claim `claim-t56-round269-bb895581.txt`, xvfb_pid=32054, driver_pid=31976, started 03:38:40Z, expect_end 04:08:40Z. Đây là lần đầu tiên cơ chế dùng chung chạy thật cả hai chiều.

## §5. Harness 5 pha — run 1 DUY NHẤT, HOÀN CHỈNH 5/5 trên #249

### §5.0 Driver — chờ :199 bằng claim (không FAIL như run 4 đợt 268)

- **Start 03:44:14Z, BOOT-CHECK-OK (#249), CHECK-FRESH-OK.** RAM sampler pgid 40990, Balloon lúc start 4.109.324 kB, MemAvailable 1.637 MB. **XVFB-199-CLAIM: T56 đang giữ :199 (claim-t56-round269-bb895581, xvfb pid 32054) — driver CHỜ** (poll 15 s, log `CHO` mỗi 60 s), **acquire được claim riêng 03:53:17Z** ngay sau khi T56 ALL DONE 03:53:16Z (claim `claim-t8-269-bb895581.txt`), Xvfb :199 pid 51453. Tổng chờ 9m03s — lần đầu tiên xung đột :199 được giải quyết bằng chờ thay vì FAIL (xem §14).
- **ALL DONE 04:10:56Z, DRIVER-EXIT=0: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** PHASE-GATE-TONG-KET: kiểm=17 hold=0 mid-window=0. Không live_diags ở pha nào; không WATCHDOG-137. Vite lock nhả sau mỗi pha (release_gate_rc=0 cả 5 pha).
- **Chờ lock vite ở webkit 85m4:** lock-acquire 03:55:25Z → acquire exit=0 03:59:41Z (~4m16s — T56/T4 đang giữ lock; driver chờ đúng luật, không chạy không lock).
- Src ổn định suốt lần chạy: preview.tsx fde1482c từ 03:01:30Z (không đổi trong cửa 03:44–04:10Z); dist rebuild 04:03:12Z (a5iXP8B5 → DSS_eF7i) không ảnh hưởng run dev-served (xem §8).
- Summary live `smoke/run-webkit-summary.txt` — run 1 duy nhất, không nối run cũ.

### §5.1 WebKit 84l10 — PASS (E4 PASS)

- **(03:53:21–03:55:24Z, exit=0):** W1 3/3 PASS (0→1, 1→2, 2→3; delta +1 mỗi lần); W2 PASS (playhead cuối=30, restart tự nhiên Δ=0, errors=0 — W2 mất ~55 s cho video 30 s, ~0,55×, máy tải nặng); **E4 PASS (tới cuối=true, playing cuối=false, restartEndedVideo 4→4 sau 3 s, ct cuối=4, ended=true, errors=0)** — script verdict "KHÔNG FAIL". JSON `webkit-84l10-bootbb895581-l10-webkit-loop-w1-report.json` 35.168 B, ok=True.

### §5.2 WebKit 85m4 — PASS (P5 5 mẫu; +3 restart ended-at-duration, không phải stall)

- **(03:59:41–04:02:55Z, exit=0, live_diags=0):** P1 PASS (không restart dư), P2 PASS (reset 04:00:44.665Z, xong 729 ms), P3 PASS (0 restart), P4-lần1/2/3 PASS (delta +1 cả ba; đồng bộ sau 8,4 s / 5,7 s / 3,1 s), **P5 CÓ-RESTART (+3) — xem trace: cả 3 event đều `causeTag=ended-at-duration` (video chạm cuối 30 s tự nhiên trong 40 s sau reset; ct=30, ended lật true) — KHÔNG phải restart do stall; seek kẹt dài nhất 5 mẫu (~1,0 s)**, extraEvents=[3 event ended-at-duration]. Script verdict "KHÔNG FAIL". JSON `webkit-85m4-bootbb895581-m4-webkit-w7-report.json` 104.375 B, ok=True.

### §5.3 Chromium 84l10 — PASS (E4 PASS)

- **(04:03:11–04:04:21Z, exit=0):** W1-lần1 PASS (0→1, +1); W1-lần2 PASS (2→3, +1; có restart tự nhiên xen giữa); W1-lần3 PASS (4→5, +1); W2 PASS (playhead cuối=29,967, Δ=0, errors=0); **E4 PASS (tới cuối=true, playing cuối=false, restartEndedVideo 6→6 sau 3 s, ct cuối=4, ended=true, errors=0)**. JSON `chromium-84l10-bootbb895581-...json` 45.827 B, ok=True.

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu)

- **(04:04:36–04:06:49Z, exit=0, live_diags=0):** P1 PASS, P2 PASS (reset 04:05:13.071Z, xong 591 ms), P3 PASS (0 restart), P4-lần1/2/3 PASS (delta +1; đồng bộ sau 1,0 s / 1,0 s / 0,6 s), **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s)**, extraEvents=[]. JSON `chromium-85m4-bootbb895581-m4-webkit-w7-report.json` 179.221 B, ok=True.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT) — BẰNG CHỨNG CỦA T8

- **(04:07:04–04:10:56Z, exit=0, live_diags=0):** P1/P2/P3 PASS, P4-lần1 PASS (delta +1, đồng bộ 0,5 s, ct=2,102), P4-lần2 PASS (**delta=+2**, đồng bộ 1,0 s, ct=2,629 — artifact bắn lặp F-268-T8-3, xem §14), P4-lần3 PASS (**delta=+2**, đồng bộ 0,5 s, ct=2,251 — cùng họ artifact), P5 PASS (seek kẹt dài nhất 0 mẫu), **P6 KHÔNG-KẸT (element phát thường suốt 90 s chờ — 0 restart)**; trong 90 s chờ playhead=30, ct=30, paused=true, playing=false suốt; 10 s after-landing n=49/50, ct=30, playhead=30, seeking=false. JSON `chromium-86n2-hb128-bootbb895581-n2-webkit-w7-report.json` 219.849 B, ok=True.

## §6. O8 — 3/3 run pass, FULL PASS 21/21 × 3 (exit=0 cả ba)

### §6.0 O8 — trạng thái + gate

- **O8 DONE 04:14:45Z, webkit1=0 webkit2=0 chromium=0 (3/3 run pass).** Driver start 04:11:44Z, BOOT-CHECK-OK (#249); vite lock acquire ngay 04:11:44Z (lock TRỐNG); **O8-GATE PASS poll 1 (04:11:45Z)** qua route (i) — `POSTBOOT_PASS-bb895581` của T56, gst_so=269, inspect=1624, dpkg=1569. PHASE-GATE-TONG-KET O8: kiểm=8 hold=0 mid-window=0. DRIVER-EXIT=0. Att1 04:11:45–04:12:44Z; att2 04:12:44–04:13:44Z; chromium 04:13:44–04:14:45Z. Lock nhả sau DONE (vite sau release curl5560=000000 curl5554=000000). Probe S1 bỏ qua (att1 PASS).
- O8 driver: `o8-driver-269t8.sh` (đã re-baseline #249, bash -n OK); lock ticket `t8-round269`; WebKit port 5560 / debug 9658, Chromium port 5554 / debug 9656, displays :189 (wk) / :197 (cr); mỗi node run bọc `timeout 480`; fixture từ `round87-o8/headed` (o8-white-720p-6s.mp4, o8-ball-720p-6s.mp4, o8-track-35-65.json).
- Bundle/source lúc chạy (kiểm trước khi chạy, xem §8): dist `index-DSS_eF7i.js` (md5 2fd52e17, 1.861.653 B, mtime 04:03:12Z — bản chứa fix); src `preview.tsx` fde1482c (không đổi từ 03:01:30Z); o8w script md5 4994b4fc (không đổi từ 268).

### §6.1 O8 — giá trị đo (att1 vs att2 WebKit + Chromium) — cả ba 21/21

- **WebKit att1: exit=0 (04:11:45–04:12:44Z), 21/21 PASS.** S0 setup (3 clip, project 1280x720); S1 tắt auto-proxy (checked=true → false); S2 import clip W + thêm lên timeline + cô lập + chọn; **S2 MaskPanel + TrackPanel đều hiện — `{"maskPanel":true,"trackPanel":true}`** (đợt 268 là `trackPanel:false` — nay đã hiện); **S3 bấm "Bật mask" — mask mặc định `{"shape":"rect","x":0.5,"y":0.5,"w":1,"h":1,"feather":0}`**; **S3 hình học mask — `{"shape":"ellipse","x":0.35,"y":0.5,"w":0.3,"h":0.3,"feather":0}`**; S4 mask tĩnh đúng vị trí 2 thời điểm (blob 0,3546/0,5002 = kỳ vọng 0,3544/0,5); S5 gắn quỹ đạo 13 điểm qua TrackPanel + mask bám track (Δx=0,194 = kỳ vọng 0,194; lúc đang phát blob x=0,3788 = kỳ vọng 0,3787 ±0,03); S6 gợi ý O5 (b1/b2a/b2b/b3/b4 đều PASS); S7 chẩn đoán bóng nằm giữa mask 2 thời điểm (mask Δx=0,194, bóng Δx=0,195); E0 sạch. JSON `o8-webkit/o8w-clicktest-report-attempt1.json` 10.280 B.
- **WebKit att2: exit=0 (04:12:44–04:13:44Z), 21/21 PASS — GIỐNG HỆT att1** (cùng từng giá trị đo: blob x=0,4031/0,5972, Δx=0,194; deterministic). JSON `o8-webkit/o8w-clicktest-report-attempt2.json` 10.280 B.
- **Chromium (đối chứng): exit=0 (04:13:44–04:14:45Z), 21/21 PASS.** S2 `{"maskPanel":true,"trackPanel":true}`; S3 Bật mask (mask mặc định rect + `"kf":0`); S3 hình học ellipse cx 35%, w/h 30%; S5 gắn quỹ đạo qua file input thật — 13 điểm (first t=0 x=0,35, last t=6 x=0,65); S5 (a) mask bám track (Δx=0,10; blob 0,446/0,5538); S7 chẩn đoán (mask Δx=0,108, bóng Δx=0,108); E0 sạch (không JS/unhandledrejection). JSON `o8-chromium/o8-clicktest-report-chromium.json` 12.626 B.
- **Ghi chú đếm:** "21/21" là đủ 21 bước (khác đợt 268 chỉ chạy 10 bước rồi dừng ở S8). "3/3 run pass" là verdict run.

### §6.2 O8 — verdict (parent quyết): FULL PASS, 13 → 14

- **Đề xuất: O8 13 → 14 (FULL PASS).** 3/3 run pass (att1 + att2 + chromium, 21/21 × 3, exit=0). Lần FULL PASS đầu tiên của T8-owner kể từ trước đợt 266 (266: T8 chỉ 1/3; T56 FULL PASS 21/21×3 trên #240 nhưng chuỗi theo owner). Chuỗi O8 sang đợt 270 là 14 (parent quyết FINAL).
- F-268-T8-4 đã sửa gốc (xem §6.3): 6/6 run O8 độc lập (T8 3 + T56 3, hai engine) đều S2 TrackPanel=true; T56 att1 chỉ FAIL E0 teardown artifact (HMR ws refused), S0–S7 đều PASS — không phải lỗi sản phẩm.

### §6.3 O8 — sửa gốc ở đâu (theo P1-269 LIMITS, T8 đối chiếu bằng đo độc lập)

- **Nguyên nhân 1 (sửa trước đợt, 01:53:54Z — tác giả chưa xác minh):** TrackPanel chỉ mount ở tab Animation (`Inspector.tsx` dòng ~1028–1030), không có ở tab Video; O8-268 S2 chọn clip video → tab Video → không có TrackPanel. P1 ghi: đã thêm `<TrackPanel />` ở dòng 639 trong tab Video (`Inspector.tsx` cfa30cda, mtime 01:53:54Z). T8 đo độc lập: S2 PASS cả 6/6 run (T8 3 + T56 3).
- **Nguyên nhân 2 (P1-269 tìm ra + sửa 03:14:56Z):** xung đột class `.mask-panel` giữa MotionPanel/EnhancePanel và MaskPanel thật — S3 vẫn FAIL ở P1 verify attempt 1 (03:10:30Z, 9/12) rồi PASS ở attempt 2 (03:17:28Z, 21/21) sau khi sửa class. T8 đo độc lập: S3 PASS cả 6/6 run.
- P1 verify độc lập của họ: attempt 1 9/12 (S3 FAIL như 268), attempt 2 21/21 exit=0 — khớp hướng với T8 (T8 không dùng số của P1 làm số của mình; số §6.1 là T8 đo).

## §7. Stall 85m4 + 86n2-clean — tổng hợp chuỗi (run hoàn chỉnh duy nhất)

- **Stall 85m4: SẠCH đợt thứ 14 (đề xuất).** Run 1: wk P5 5 mẫu (~1,0 s) + cr P5 0 mẫu — cả hai đều PASS, không restart do stall. +3 restart ở wk P5 đều `ended-at-duration` (video chạm cuối tự nhiên) — không tính là stall. Không có stall thật nào trong đợt.
- **86n2-clean: 12 → 13 (đề xuất).** Run 1 cr 86n2 P6 KHÔNG-KẸT (0 restart trong 90 s chờ + 10 s after-landing; base=end=30).
- **84l10-clean: 4 → 5 (đề xuất).** Run 1: wk E4 PASS + cr E4 PASS. Không có caveat run dở đợt này (chỉ 1 run, hoàn chỉnh).

## §8. Bundle — DSS_eF7i.js, build 04:03:12Z (chứa fix; đổi 1 lần trong đợt)

- Dist bundle: `apps/web/dist/assets/index-DSS_eF7i.js` — md5 `2fd52e1706bd350bf65c1642c08ed715`, 1.861.653 B, mtime 04:03:12Z (P1 rebuild sau khi sửa gốc; khớp P1 LIMITS §0/§7.3). Trước đó index-a5iXP8B5.js (md5 7e02af2e, 1.861.463 B, mtime 01:54:25Z — bản Polish trước đợt, chưa có fix class `.mask-panel`). CSS `index-BecjykzA.css` 96.397 B, md5 5b581580, mtime 04:03:12Z.
- Src md5 (kiểm 04:11:32Z, trước khi chạy O8 — không đổi suốt harness + O8): `apps/web/src/preview.tsx` `fde1482c3864ae85d6eee6a5f3459c22` (đổi 03:01:30Z so với 6b1aec47 đợt 268); `apps/web/src/Inspector.tsx` `cfa30cda9dcbd944b19ebc2468bd3875` (mtime 01:53:54Z — bản Polish, không đổi trong đợt); `apps/web/src/lib/stabilizePreview.ts` `0592855a929252f03928177423fa91d8` (không đổi từ 268).
- O8 script `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` md5 4994b4fc (không đổi từ 268).
- Lưu ý thời gian: dist rebuild 04:03:12Z rơi vào giữa harness run 1 (chromium 84l10 bắt đầu 04:03:11Z) — nhưng harness/O8 chạy trên vite dev (serve src trực tiếp), src ổn định từ 03:16:04Z (file đổi cuối là test `stabilizePreview269P1.test.ts`, không phải src chạy) nên số đo không bị ảnh hưởng. Dist mới chỉ là bản build lại từ cùng src đã đo.

## §9. Postboot + selfcheck — kiểm trực tiếp (T8 tự chạy)

- **Selfcheck #249** (03:52:52Z, 928 B, đã ghi kit): **6/6 lib CÓ**, gst-inspect 1624, plugin dir 269, libgst* 79, libgstreamer-1.0.so.0 CÓ, gst-plugin-scanner VANG (chưa cài — chỉ là công cụ chẩn đoán), gst-inspect-1.0 CÓ, dpkg 1569, cache 180, lists 39, MemAvailable 1.223 MB, Balloon 3.136.128 kB. Replay ĐÃ XONG (dpkg 1569 = đầy đủ).
- **Selfcheck #248** (02:53:03Z, chỉ /tmp `selfcheck-l9qhcO.txt` — MARKER-HOLD nên không ghi kit): 6/6 lib THIEU, GST 0 (plugin dir 0, libgst* 0, gst-inspect VANG), dpkg 2, cache 180, lists 3, MemAvailable 1.496 MB, Balloon 5.009.440 kB — replay chưa xong lúc đó; boot chết 02:52:04Z trước khi replay xong.
- POSTBOOT T56: chỉ có POSTBOOT_PASS-bb895581 (#249, T56-269). Không có POSTBOOT cho #248 (chết sau 1.017 s); gate O8 trên #249 dùng route (i) file này (xem §6.0). Harness run 1 trên #249 không cần POSTBOOT riêng (gate O8 dùng thay thế chuẩn vẫn thỏa: harness ALL DONE trên #249 + selfcheck #249 tồn tại).
- Debroot `/home/hatch/workspace/tmp-q6r3-debroot/` nguyên vẹn (269 GST plugin, libs đủ) — WebKit chạy qua debroot (F-197-T8-1).

## §10. Suite + sức khỏe cell

### §10.1 Suite kiểm kit

- `test-bootcheck-waiter-269t8.sh`: **16/16 PASS** một lần, trên #249 (03:48:22Z, boot test=bb895581). Fake POSTBOOT trong test đã cập nhật sang boot #249 (re-baseline — xem §10.2).
- `test-waiter-glob-269t8.sh`: **PASS=21 FAIL=0 SKIP=0** một lần, trên #249 (03:52:30Z, boot test=bb895581).
- `test-o8gate-glob-269t8.sh`: **CHƯA CHẠY đợt này** — bị W1 chặn lúc 04:15:38Z (gate-check FAIL lan1: W1-ACTIVE hiện ở cả 3 đường — T4 đang chạy attempt yên; test từ chối ghi file giả đúng luật). **G5 kiểm tay (không ghi file):** driver có glob `POSTBOOT_PASS*` (4 chỗ) + danh sách dir đủ round244/246/269/252/251/250-t56 (xem §14). T56 chạy lại được **9/9** trên kit của họ — chỉ để đối chiếu, không phải số của T8.
- `test-fail-loud-269t8.sh`: **CHƯA CHẠY đợt này** (hết thời gian trước FREEZE — như đợt 268; thứ tự đợt 266 là chạy sau O8). T56 chạy lại được **29 PASS / 1 FAIL** — chỉ để đối chiếu, không phải số của T8.

### §10.2 Kit — build cho #248, re-baseline sang #249

- Kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round269-t8/` dựng từ round268-t8 bằng `build-kit-269t8.sh` (chỉ copy script, không scratch/log/JSON; sed 268→269, boot #248; waiter deadline 20:35 → 05:35; O8 driver GIỮ round268-t56/t5 + BO SUNG round269-t56/t5 theo F-245-T8-16; G3 SKIP glob F-268-T8-1 còn nguyên; bash -n + python ast + node --check đều OK).
- Re-baseline sau reboot #68 bằng `/tmp/update-kit-249.sh` (EXPECT boot/btime → bb895581/1796871124 trong 4 driver + comment boot; fake POSTBOOT trong test-bootcheck-waiter cập nhật sang bb895581 — waiter grep nội dung file theo BOOT_PREFIX hiện tại nên file giả boot cũ sẽ làm G1 FAIL).
- Fixture rebuild 2 lần (script `rebuild-fixtures-269t8.sh` đã sửa F-268-T8-2 — xem §14): lần 1 trên #248 (xong, md5 đúng) bị wipe theo reboot #68; lần 2 trên #249: hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549 — khớp kỳ vọng đợt 125, **4/4 VERIFY-OK, exit 0**.
- Vite lock: ticket `t8-round269` (harness acquire/release bình thường cả 5 pha; O8 acquire ngay 04:11:44Z, nhả 04:14:45Z).
- Claim :199: xem §14/F-269-T8-2 (file claim trong `hidden_files/xvfb-199/`; kit không giữ claim).

### §10.3 RAM sampler trong harness (run 1)

- `smoke/ram-269t8-webkit.log`: 56 mẫu (03:44:14–04:10:47Z). MemAvailable 1.168–1.637 MB (đầu 1.637, cuối 1.168); balloon 4.109.324–4.714.128 kB; load5 lúc cuối 2,52.
- RAM-min của đợt là việc của T5/T9; T8 chỉ ghi số trong cửa sổ harness.

## §11. Tự kiểm DECODE — T8: 0 F (ghi nhận)

- DECODE-269 (P3) HOÀN THÀNH: S1 [02:50:04Z, 02:52:13Z] (smoke att1 exit=0 trên #248; reboot #67/#68 cắt script ngay sau khi JSON ghi xong); **GO 03:29:41Z, 5/5 OK att1** (driver duy nhất trên #249, không reboot giữa chừng — khác 268 phải chạy 3 lần). D1a [02:54:02Z, 03:29:41Z]. DECODE 142 → 219 (77 F — parent phán FINAL, theo P3 LIMITS §1).
- T8 kiểm marker vắng lúc 03:42:29Z (13 phút sau GO) rồi mới chạy harness (driver-start 03:44:14Z) — không rơi bẫy GO giả như đợt 268 (22 s hở S1→D1). Phase-gate run 1: 17 kiểm / 0 hold / 0 mid-window; O8: 8 kiểm / 0 hold / 0 mid-window.
- T8: 0 F. Ghi chú clock-skew: lệch đồng hồ giữa hai boot ~9–40 s (giờ cũ chạy nhanh hơn — P3 §13.2); T8 dùng giờ boot mới (btime) làm chuẩn cho mọi timestamp sau 02:52:04Z.

## §12. Bảng nộp đợt 269 (kiểm trên đĩa lúc 04:21:28Z — trước khi điền §12; số cuối xem báo cáo nộp của T8, parent kiểm lại)

| Cờ | Đường dẫn | Kích thước | md5 | mtime (Z) |
|---|---|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND269_T8_LIMITS.md` | 27.344 B (lúc kiểm) | `96ce429971cfcf93ca32cc8a0f2db591` (lúc kiểm) | 04:21:24 |
| 2. `.done` | `docs/PHASE9_ROUND269_T8_LIMITS.md.done` | 0 B | — (file rỗng) | tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round269-t8.txt` | 34 B (1 entry + NUL) | xem báo cáo nộp | tạo sau khi LIMITS chốt |

- Boot lúc chốt: #249 (bb895581, btime 1796871124) — kiểm lại sau khi viết LIMITS, trước khi tạo `.done` (bài học §14.11-265).
- O8 269: **3/3 run pass** (webkit1=0, webkit2=0, chromium=0; 21/21 mỗi run). Chuỗi đề xuất: O8 **13 → 14 (FULL PASS)**; 84l10-clean **4 → 5**; 86n2-clean **12 → 13**; stall 85m4 **sạch đợt thứ 14**.

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND269_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round269-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-269-T8-1 (mới — SỬA F-268-T8-2): rebuild-fixtures nay có `set -e` + verify sau mỗi encode.** `verify_mp4` kiểm ffprobe đọc được duration + md5 khớp kỳ vọng đợt 125; lỗi dừng ngay (exit 1). Chứng live đợt này: rebuild lần 2 trên #249 4/4 VERIFY-OK exit 0; kiểm đối chứng: file hevc cắt ngắn 100 KB bị VERIFY-FAIL (md5 82b47774 ≠ ba0c7c62, exit 1) — cùng lỗi đợt 268 nay sẽ bị bắt. Blend-media check ở cuối được guard `|| true` để `set -e` không giết script khi file ngoài vắng.
- **F-269-T8-2 (mới — cơ chế báo hiệu :199, bàn giao (q)-268): ĐÃ TRIỂN KHAI + ĐÃ DÙNG THẬT CẢ HAI CHIỀU.** Helper `hidden_files/xvfb-199/xvfb-199-claim.sh` (acquire/release/status) + `PROTOCOL.md` + `test-claim.sh` (6/6 PASS: acquire → acquire lần 2 timeout → release → acquire lại OK). T56-269 ĐÃ ÁP DỤNG (claim `claim-t56-round269-bb895581.txt`, xvfb_pid=32054, driver_pid=31976, 03:38:40Z–04:08:40Z). Driver harness của T8 chờ T56 9m03s (03:44:14Z → 03:53:17Z, log `CHO` mỗi 60 s) rồi acquire claim riêng (`claim-t8-269-bb895581.txt`, Xvfb pid 51453) và chạy đủ 5 pha — KHÔNG còn FAIL khởi động như run 4 đợt 268. Cả hai claim đều được release sau khi xong (thư mục claim sạch lúc 04:11:32Z). Hạn chế còn lại: T56 tích hợp claim nhưng driver của họ vẫn dùng Xvfb :199 cho harness; O8 hai bên dùng :189/:197 riêng nên không tranh. Đề xuất: giữ cơ chế này làm chuẩn cho các đợt sau (T8+T56 cùng acquire trước khi chiếm :199).
- **F-268-T8-1 (cũ): ĐÃ SỬA từ 268, CÒN HIỆU LỰC ở 269.** G3 SKIP trong `test-o8gate-glob-269t8.sh` dùng glob `POSTBOOT_PASS*` (kiểm bằng grep sau build-kit: còn nguyên). Test o8gate-glob đợt này CHƯA CHẠY được (W1 chặn — xem §10.1) nên hiệu lực thực tế chưa được chứng lại bằng chạy test; G5 kiểm tay OK.
- **F-268-T8-3 (cũ): CÒN MỞ — artifact bắn lặp delta=+2 TÁI HIỆN đợt này.** Chromium 86n2 P4-lần2 (+2) + P4-lần3 (+2) run 1 (cùng họ với W1-lần1 chromium 84l10 + P4-lần2 chromium 86n2 đợt 268). Script vẫn PASS (hạ-cánh-về-target=true). T8 không sửa script đo chung của repo khi chưa có phán T10 — ghi nhận đúng bản chất, không sửa số.
- **F-268-T8-4 (cũ): ĐÃ SỬA GỐC (P1-269) — O8 3/3 FULL PASS.** Hai nguyên nhân gốc theo P1 LIMITS: (a) TrackPanel chỉ mount ở tab Animation (sửa trước đợt 01:53:54Z, tác giả chưa xác minh); (b) xung đột class `.mask-panel` (P1 sửa 03:14:56Z). T8 đo độc lập 3/3 (21/21 × 3); T56 đối chiếu 20/21 + 21/21 + 21/21 (E0 teardown duy nhất). ĐÓNG F này ở phía T8; parent/T10 phán FINAL.
- **Đánh số reboot chưa ngã ngũ** (xem §3): T8 đếm reboot 02:52:04Z là #68; P3 ghi #67 cho cùng reboot. T10/parent phán số chuẩn cho aggregate.
- **Dist rebuild giữa harness** (04:03:12Z, a5iXP8B5 → DSS_eF7i): không ảnh hưởng số đo dev-served vì src ổn định từ 03:16:04Z; ghi rõ để parent không nhầm bundle lúc đo.
- **W1 chặn test-o8gate-glob** (04:15:38Z): test từ chối ghi file giả đúng luật khi W1-ACTIVE hiện — hành vi đúng, không phải lỗi. G5 đã kiểm tay thay thế.
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8, ghi để parent nhớ).
