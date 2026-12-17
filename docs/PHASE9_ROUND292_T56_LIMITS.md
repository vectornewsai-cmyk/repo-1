# PHASE9_ROUND292_T56_LIMITS.md — T56 đợt 292: POSTBOOT / watcher / STALE / O8 / suites

Đợt 292 mở 11:35:51Z 13/12/2026 (18:35:51 +07); FREEZE 13:35Z; hạn cứng 14:35Z.
Neo aggregate 291 §12+§14.2 (g)(q): POSTBOOT #288 PASS FINAL, #289 KHÔNG PASS
FINAL-trên-quan-sát, #290 STALL-OBSERVED (chết cuối đợt 291 10:02:34Z), #291
chưa watcher, O8 không full cả hai lane khớp nhau chuỗi GIỮ 0, STALE GIỮ 32;
(q) parent-291 = 115, giao T56-292: POSTBOOT #290 FINAL/STALL + #291 + watcher
gen kế + O8 cross-check trọn + STALE. Boot mở đợt: btime 11:33:42Z (129 s
trước đợt mở), boot_id `33648f3b-0c5e-43fe-9449-fb08ae65fc72`, kernel
7.0.0-56-generic GIỮ — khả năng #292/reboot #111 (#291 chết), parent phán số.
DECODE-292: marker /tmp birth 11:42:21Z, driver-292 marker 11:45:49Z, long OK
11:51:35Z, normal-a OK 12:01:17Z, b OK 12:10:38Z, c OK 12:18:46Z, d OK
12:25:58Z, **GO 12:25:58Z**. W1: không thấy marker W1-ACTIVE ở mọi đường kiểm
tới lúc chốt (13:15Z; cửa yên thuộc T4, T4 chưa nộp lúc chốt). KHÔNG push,
KHÔNG release/tag, KHÔNG code giả/mock, không binary trong batch. Mọi lần ghi
của T56 đợt này đều có gate-check `gate-check-292t56.sh <label> || exit 1`
kiểm MỌI đường marker (/tmp + repo-1 + hidden_files + round292/291/290-t4/p3 +
lịch sử) trước khi ghi — kể cả kit, verdict, LIMITS/.done/paths; suite/O8 chỉ
launch trước marker hoặc sau DECODE GO + gate CLEAR; stdout suite ra /tmp.

## §1. TÓM TẮT
- **POSTBOOT: #290 = FAIL/STALL FINAL** (chết 10:02:34Z, sống 5.248 s; gen 55
  spawn 08:37:52Z init dpkg 2/gst_sys 0, STALL-OBSERVED 09:14:01Z frozen
  2.301 s, 106 poll ghi được đều dpkg 2/gst_sys 0 + 112 dòng nuốt trong DECODE,
  không apt ở mọi poll, selfcheck lib 0/6, poll cuối 10:02:51Z — 17 s sau btime
  boot kế, lệch đồng hồ không claim; không REPLAY_DONE/poll0 cả đời);
  **#291 = KHÔNG PASS FINAL-trên-quan-sát** (1e4a2f3f, btime 10:02:34Z, chết
  11:33:42Z, sống 5.468 s; không watcher gen nào trên boot này trong hồ sơ,
  không log postboot-poll cho 1e4a2f3f trong round291-t56/t5/t9 + round292-t5 —
  grep 0 hit; không bằng chứng STALL nên không phán FAIL/STALL);
  **#292 khả năng (33648f3b, hiện tại) = REPLAY_DONE nhưng POSTBOOT poll0 FAIL**
  (gen 56 spawn 11:38:14Z init dpkg 2/cache 0/lists 3/gst_sys 0, apt-get update
  đang chạy; replay tiến triển thật: dpkg 643/gst_sys 31 lúc GO 12:26Z →
  1.117/118 lúc 12:46Z → **REPLAY_DONE 13:07:46Z dpkg 1.688/gst_sys 118/cache
  177/lists 30, postboot poll0 exit=1** — FAIL GST thiếu isomp4=0 (libav=1),
  chưa cài gstreamer1.0-plugins-bad/-gl/-libav, plugin hệ thống 118 vs debroot
  269; watcher latch done, không ghi cờ, MONITOR-ONLY không repair; selfcheck
  12:33:01Z lib 6/6, plugin dir 31, gst-inspect VANG, dpkg 643 — boot còn
  sống, FINAL thuộc T56-293). Boot cũ giữ nguyên (§2.4).
- **Watcher: gen 55** poll cuối 10:02:51Z trên #290, chết theo reboot #110;
  không gen trên #291; **gen 56** (pid 6595, spawn 11:38:14Z trên #292 khả
  năng, một lần spawn duy nhất trước marker) đang chạy, END 14:35:51Z; 6+79
  dòng log bị nuốt trong DECODE (W1-SKIP-SUMMARY 11:45:48Z + 12:26:03Z).
  Khoảng không-watcher (poll ghi được): gen 55 → gen 56: 10:02:51Z →
  11:38:14Z = **95m23s** (5.723 s); chết #291 → spawn gen 56: 272 s.
- **O8 cross-check T56: KHÔNG FULL PASS** (gate qua thay-thế-chuẩn harness,
  không qua POSTBOOT poll thật vì poll0 FAIL GST). Driver launch 12:47:27Z
  (BOOT-CHECK-OK 33648f3b, sau GO, W1 vắng; xếp hàng lock sau T8 tới 13:04:51Z),
  O8-GATE-PASS 13:04:52Z poll=1 postboot=1 (harness-6/6-on-boot
  F-245-T8-1-standard, summary round292-t8 ALL DONE 12:46:22Z) gst_so=269
  gst_deb=269 inspect=0 dpkg=1.620; WebKit attempt1 exit=1 13:09:40Z
  **17/21** (S1 PASS, E0 PASS không JS/pageerror/crash; FAIL S4(c)/S5(a)/
  S5(a2)/S7 đều STALE seek chưa xác nhận Q5); S1 probe exit=0 13:10:00Z
  (S1 ok); WebKit attempt2 exit=1 13:14:16Z **17/21** (cùng 4 FAIL STALE,
  E0 PASS); Chromium exit=0 13:15:24Z **21/21** (E0 PASS); **O8 DONE
  13:15:25Z webkit1=1 webkit2=1 chromium=0**, phase-gate kiem=10 hold=0.
  Cross-check T8: gate poll=1 postboot=1 harness-route 12:46:38Z (cùng
  boot/bundle, gst_so=269 inspect=0 dpkg=1.117), **O8 DONE 13:04:45Z
  webkit1=124 webkit2=124 chromium=0 (Chromium 21/21) — hai lane KHỚP verdict
  KHÔNG FULL PASS, khác cơ chế WebKit** (T8 timeout 124 cả hai attempt, T56
  chạy trọn 17/21 exit=1); chuỗi O8 (đang 0) thuộc T8/parent phán. Bundle
  dist `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` không đổi; preview.tsx
  md5 `0160a9e2` không đổi.
- **STALE: GIỮ 32** (11:38:26Z trước marker: ACQ 1.707/REL 1.675/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282`
  06:53:48Z 12/12 port 5560; ACQ/REL cùng +7 so với 291). Prune-150:
  **1 xóa** (`cooldown-t8-round244` 13:02:45Z 06/12; bounds 06/12 11:35:51 →
  06/12 14:35:51; queue 112 → 111; overdue >168h 36; python = find =
  [cooldown-t8-round244]). Lỗi transform LO=HI của kit copy được sửa trước
  khi chạy (bounds đúng ngay lần chạy chính thức, không assert fail đợt này).
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0
  trước marker; waiter-glob sau GO **21/0/0**; bootcheck-waiter sau GO
  **16/0/0**; xem §5.3).
- **DECODE-292: marker /tmp 11:42:21Z (driver 11:45:49Z), GO 12:25:58Z.**
  T56: mọi ghi trước marker hoặc sau GO với gate mọi đường marker
  `|| exit 1`. **Ứng viên caveat/F của T56: 0** (không ghi kit trong cửa
  W1/DECODE đợt này).

## §2. POSTBOOT
### §2.1. Boot #290 — FAIL/STALL FINAL (chết 10:02:34Z)
- btime 08:35:06Z 13/12; boot_id `0fb50db0-77ee-47e0-ba54-75d1565067ac`;
  sống 5.248 s; kernel GIỮ. Gen 55 spawn 08:37:52Z init dpkg 2/md5
  5924e4ce/cache 0/lists 5/gst_sys 0; STALL-OBSERVED 09:14:01Z boot_age
  2.335 s frozen 2.301 s; 106 poll ghi được đều dpkg 2/gst_sys 0, không apt;
  112 dòng nuốt trong DECODE-291; selfcheck lib 0/6 plugin 0; poll cuối
  10:02:51Z (chồng 17 s lên btime boot kế, không claim).
- Verdict: **FAIL/STALL FINAL**. `round292-t56/POSTBOOT_FINAL-0fb50db0-T56-292.txt`
  726 B / `f66d2177`.
### §2.2. Boot #291 — KHÔNG PASS FINAL-trên-quan-sát (chết 11:33:42Z)
- btime 10:02:34Z 13/12; boot_id `1e4a2f3f-d3f8-4544-9763-8e33d4060ecc`;
  sống 5.468 s; kernel GIỮ. Không watcher gen trên boot này (gen 55 chết theo
  #290, gen 56 spawn trên boot kế); không file postboot-poll cho 1e4a2f3f
  trong round291-t56/t5/t9 + round292-t5 (grep đợt 292: 0 hit); không
  REPLAY_DONE/poll0.
- Verdict: **KHÔNG PASS FINAL-trên-quan-sát** (không quan sát được, KHÔNG
  phải FAIL/STALL — không bằng chứng stall).
  `round292-t56/POSTBOOT_FINAL-1e4a2f3f-T56-292.txt` 551 B / `11160388`.
### §2.3. Boot #292 khả năng (33648f3b, hiện tại) — REPLAY_DONE, poll0 FAIL
- btime 1797161622 = 11:33:42Z; boot_id
  `33648f3b-0c5e-43fe-9449-fb08ae65fc72`; kernel GIỮ. Gen 56 spawn 11:38:14Z
  init dpkg 2/md5 cfe44592/cache 0/lists 3/gst_sys 0, apt-get update (pid 826)
  đang chạy; 85 dòng nuốt trong DECODE; replay tiến triển: 12:26:02Z dpkg
  643/gst_sys 31/cache 92, 12:46:04Z 1.117/118/143, 13:03:42Z 1.607/118/170,
  **REPLAY_DONE 13:07:46Z dpkg 1.688/gst_sys 118/cache 177/lists 30; postboot
  poll0 exit=1** (FAIL GST isomp4=0 libav=1; chưa cài
  gstreamer1.0-plugins-bad/-gl/-libav; plugin hệ thống 118 vs debroot 269;
  libs đủ) — watcher không ghi cờ, latch done, MONITOR-ONLY không repair.
  Selfcheck 12:33:01Z: lib 6/6, plugin dir 31, gst-inspect VANG,
  gst-plugin-scanner VANG, dpkg 643, cache 113, lists 30, Balloon 3.420.588
  kB. Debroot gst vẫn 269 .so (O8 gate gst_deb=269). Boot còn sống — FINAL
  thuộc T56-293; repair thuộc T5/parent quyết.
### §2.4. Boot cũ — giữ nguyên
- #289 KHÔNG PASS FINAL-trên-quan-sát, #288 PASS FINAL, #287 PASS FINAL,
  #286 KHÔNG PASS FINAL-trên-quan-sát, #285/#284 FAIL/STALL FINAL, #283 PASS
  FINAL, #282/#281 FAIL/STALL FINAL, #280/#279/#278 PASS FINAL,
  #277/#276/#275 KHÔNG PASS FINAL, #274/#273/#272/#271 PASS FINAL, #270
  FAIL/STALL FINAL, #269 PASS FINAL, #268 KHÔNG PASS FINAL, #267 FAIL/STALL
  FINAL (aggregate 291 §14.2 (g)). Không phán lại.

## §3. WATCHER
- **Gen 55** (#290): poll cuối 10:02:51Z, chết theo reboot #110 10:02:34Z.
- **Không gen trên #291** (10:02:34Z–11:33:42Z không watcher trong hồ sơ).
- **Gen 56** (pid 6595, spawn 11:38:14Z trên #292 khả năng, trước marker
  11:42:21Z): START init_lines=2 cache=0 lists=3 gst_sys=0; 85 dòng nuốt
  trong DECODE; REPLAY_DONE 13:07:46Z + poll0 exit=1; đang chạy; END
  14:35:51Z. Log `replay-watch-292-gen56.log`.
- Khoảng không-watcher (poll ghi được): gen55→56 **95m23s** (5.723 s).

## §4. KIT round292-t56
- Copy scripts từ round291-t56 (chỉ scripts .sh/.py/.mjs, 27 file);
  re-baseline EXPECT_BOOT #292 khả năng 33648f3b + btime 1797161622 ở
  o8-driver + run-webkit/chromium/5pha; giờ mở 11:35:51, FREEZE 13:35:51, hạn
  cứng 14:35:51 13/12. Gate-check/phase-gate/marker-gate/wait-gate/watcher/
  verify-prune W1_PATHS round292 + round290/289 + /tmp/W1-ACTIVE +
  /tmp/DECODE-MEASURING bên cạnh lịch sử; o8-driver glob POSTBOOT round292-t56/t5
  + giữ round290/289-t56/t5 ở CẢ HAI danh sách đồng nhất (o8gate-glob 9/0 ngay
  lần đầu); đường summary harness round292-t8 giữ round290-t8; wait-gate poll
  round292-t56/t5; waiter deadline mặc định 11:35 → 14:35; header watcher gen
  56; lock O8 t56-round292, TMP8 /tmp/t56-292-run. Bounds prune-150: OPEN
  13/12 11:35:51, CLOSE 13/12 14:35:51, LO/HI 06/12 11:35:51 / 06/12 14:35:51
  + find-strings khớp (LO=HI do transform được sửa trước khi chạy). bash -n +
  py_compile OK. Kit dựng ~11:38Z, trước marker 11:42:21Z, mọi ghi có
  gate-check mọi đường marker `|| exit 1` cùng lệnh.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check T56 — KHÔNG FULL PASS
- Bundle: `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** không đổi;
  preview.tsx `0160a9e2` không đổi.
- T56: driver launch 12:47:27Z (BOOT-CHECK-OK 33648f3b, sau DECODE GO, W1
  vắng ở mọi đường; xếp hàng lock sau T8 O8, acquire 13:04:51Z), O8-GATE
  poll=1 postboot=1 (thay-thế-chuẩn harness-6/6-on-boot, summary round292-t8
  ALL DONE 12:46:22Z webkit 84l10=0 85m4=0 86n2=-1, chromium 0/0/0; selfcheck
  T56 boot 33648f3b tồn tại) gst_so=269 gst_deb=269 inspect=0 dpkg=1.620,
  O8-GATE-PASS 13:04:52Z; WebKit attempt1 exit=1 13:09:40Z **17/21** (S1 PASS,
  E0 PASS; FAIL S4(c)/S5(a)/S5(a2)/S7 STALE seek Q5); S1 probe exit=0
  13:10:00Z; WebKit attempt2 exit=1 13:14:16Z **17/21** (cùng 4 FAIL STALE,
  E0 PASS); Chromium exit=0 13:15:24Z **21/21** (E0 PASS); **O8 DONE
  13:15:25Z webkit1=1 webkit2=1 chromium=0**; phase-gate kiem=10 hold=0.
  **T56 claim KHÔNG FULL PASS** (WebKit chạy trọn nhưng 4 FAIL STALE seek cả
  hai attempt — khác đợt 291 crash S1; E0 PASS cả hai engine, không
  WebSocket refused); chuỗi O8 thuộc T8/parent phán (cross-check §9). Gate
  không qua POSTBOOT poll thật (poll0 exit=1 GST isomp4 thiếu) — thay-thế-chuẩn
  ghi rõ, không mạo nhận POSTBOOT PASS.
### §5.2. Harness 5 pha — không chạy lại
- T8 harness ALL DONE 12:46:22Z trên boot 33648f3b (webkit 0/0/-1, chromium
  0/0/0). T8 O8 driver: gate poll=1 postboot=1 harness-route 12:46:38Z,
  **O8 DONE 13:04:45Z webkit1=124 webkit2=124 chromium=0 (Chromium 21/21)** —
  khớp verdict KHÔNG FULL với T56, khác cơ chế WebKit (timeout vs 17/21).
  Harness chi tiết thuộc T8.
### §5.3. Suites — 75/0/0
- fail-loud **29/0/0** (11:38:36Z, trước marker); o8gate-glob **9/0**
  (11:38:49Z, hai danh sách đồng nhất ngay lần đầu); waiter-glob sau GO
  **21/0/0** (12:27:19–12:31:23Z, boot test 33648f3b); bootcheck-waiter sau GO
  **16/0/0** (12:31:32–12:32:41Z). Tổng **75/0/0**. Stdout suites ra
  /tmp/t56-292-run/.

## §6. STALE / PRUNE-150
- 11:38:26Z (trước marker): ACQ 1.707/REL 1.675/orphans 32,
  possible-running 0, newest orphan t56-round282 06:53:48Z 12/12 port 5560
  → **STALE thật 32 GIỮ**.
- Prune-150: bounds OK (06/12 11:35:51 → 06/12 14:35:51); queue 112 → 111;
  candidates 1 (python = find = cooldown-t8-round244); overdue 36; DELETED 1.

## §7. DECODE-292 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker /tmp birth 11:42:21Z, driver marker 11:45:49Z, long OK
  11:51:35Z, normal-a OK 12:01:17Z, b OK 12:10:38Z, c OK 12:18:46Z, d OK
  12:25:58Z, GO **12:25:58Z** (driver-292.log, att1 5/5).
- T56: mọi ghi trước marker 11:42:21Z hoặc sau GO 12:25:58Z, mỗi ghi có
  gate-check mọi đường marker `|| exit 1`; watcher gen 56 log bị nuốt 85
  dòng trong DECODE. **Ứng viên caveat/F của T56: 0.**
- W1: không thấy W1-ACTIVE ở /tmp, repo-1, hidden_files, round292-t4 tới
  lúc chốt 13:15Z (kiểm trực tiếp nhiều mốc); cửa yên/W1 chính thức thuộc
  T4/parent (T4 chưa nộp lúc chốt).

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#111 (khả năng): #291 → #292, 11:33:42Z 13/12** (129 s trước đợt mở;
  #291 sống 5.468 s; boot_id 33648f3b…; kernel giữ; không watcher nào chết
  theo vì #291 không có gen). Nhịp #110→#111: 5.468 s. Nguyên nhân chưa xác
  minh. POSTBOOT: #290 FAIL/STALL FINAL; #291 KHÔNG PASS
  FINAL-trên-quan-sát; #292 khả năng REPLAY_DONE 13:07:46Z nhưng poll0 FAIL
  (GST isomp4 thiếu, gst_sys 118/269).

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **11/12 lane còn lại đã nộp đủ cờ** (P1/P2/P3/P4/T01/T1/T2/T5/T7/T8/T9; T4
  chưa thấy LIMITS lúc chốt 13:15Z). O8 cross-check: T8 O8 DONE 13:04:45Z
  webkit1=124 webkit2=124 chromium=0 vs T56 O8 DONE 13:15:25Z webkit1=1
  webkit2=1 chromium=0 — **hai lane khớp verdict KHÔNG FULL PASS, khác cơ chế
  WebKit** (T8 timeout, T56 17/21 STALE seek), cùng gate harness-route trên
  boot 33648f3b; chuỗi O8 thuộc T8/parent.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-0fb50db0 (726 B/`f66d2177`) + POSTBOOT_FINAL-1e4a2f3f
  (551 B/`11160388`) trong `round292-t56/`.
- `replay-watch-292-gen56.log` (REPLAY_DONE 13:07:46Z poll0 exit=1, 85 dòng
  skipped); `t5-postboot-poll0-33648f3b.log` (FAIL GST isomp4);
  selfcheck-33648f3b lib 6/6 plugin 31
  (`smoke/selfcheck-postboot-292t56-boot33648f3b.txt` 976 B).
- O8: gate poll=1 PASS harness-route 13:04:52Z; webkit1/2 exit1 17/21, probe
  exit0, chromium 21/21; O8 DONE 13:15:25Z webkit1=1 webkit2=1 chromium=0;
  `o8-292t56.log` + `o8-lock.log` + `phase-gate-292t56.log` trong kit.
- STALE/prune: prune-candidates/deleted/time (queue 112 → 111, 1 xóa);
  stale292-check.txt (32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (stdout /tmp/t56-292-run/).
- Bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx `0160a9e2`.

## §11. SỐ NỘP
- Nộp trước FREEZE 13:35Z. POSTBOOT #290 FAIL/STALL FINAL (106 poll dpkg 2
  cả đời); #291 KHÔNG PASS FINAL-trên-quan-sát (không watcher/poll); #292
  khả năng REPLAY_DONE 13:07:46Z dpkg 1.688/gst_sys 118 nhưng poll0 FAIL
  (isomp4 thiếu).
- Watcher gen 55 chết theo #290; không gen trên #291; gen 56 đang chạy trên
  33648f3b; khoảng không-watcher gen55→56 95m23s.
- O8 cross-check khớp verdict hai lane, cả hai KHÔNG FULL PASS: T56 O8 DONE
  13:15:25Z webkit1=1 webkit2=1 chromium=0 (WebKit 17/21, E0 PASS) vs T8 O8
  DONE 13:04:45Z 124/124/0 — chuỗi thuộc T8/parent.
- STALE GIỮ 32; prune-150 1 xóa queue 112 → 111. Suites 75/0/0. DECODE GO
  12:25:58Z; T56 ứng viên caveat/F: 0 (gate mọi đường marker `|| exit 1`
  mọi ghi).
- 3 cờ: (1) `docs/PHASE9_ROUND292_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round292-t56.txt`.
