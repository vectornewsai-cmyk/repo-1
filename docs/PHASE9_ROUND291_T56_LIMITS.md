# PHASE9_ROUND291_T56_LIMITS.md — T56 đợt 291: POSTBOOT / watcher / STALE / O8 / suites

Đợt 291 mở 08:35:51Z 13/12/2026 (15:35:51 +07); FREEZE 10:35Z; hạn cứng 11:35Z.
Neo aggregate 290 §12+§14.2 (g)(q): POSTBOOT #287 PASS FINAL, #288
PASS/OBSERVE-ONLY (chết cuối đợt 290), #289 chưa watcher, O8 lệch lane
(T8 FULL, T56 không, chuỗi 1→0), STALE GIỮ 32; (q) parent-290 = 113, giao
T56-291: POSTBOOT #288 FINAL/STALL + #289 + watcher gen kế + O8 cross-check
trọn (E0 WebSocket) + STALE. Boot mở đợt: btime 08:35:06Z (45 s trước đợt
mở), boot_id `0fb50db0-77ee-47e0-ba54-75d1565067ac`, kernel 7.0.0-56-generic
GIỮ — khả năng #290/reboot #109 (#289 chết), parent phán số. DECODE-291:
marker /tmp birth 08:40:55Z, driver-291 marker 08:44:01Z, long OK 08:49:13Z,
normal-a OK 08:54:45Z, b OK 09:01:31Z, c OK 09:08:22Z, d OK 09:13:57Z,
**GO 09:13:57Z**. W1: không thấy marker W1-ACTIVE ở mọi đường kiểm tới lúc
chốt (09:46Z; cửa yên thuộc T4). KHÔNG push, KHÔNG release/tag, KHÔNG code
giả/mock, không binary trong batch. Mọi lần ghi của T56 đợt này đều có
gate-check `gate-check-291t56.sh <label> || exit 1` kiểm MỌI đường marker
(/tmp + repo-1 + hidden_files + round291/290/289-t4/p3 + lịch sử) trước khi
ghi — kể cả kit, verdict, LIMITS/.done/paths; suite/O8 chỉ launch trước
marker hoặc sau DECODE GO + gate CLEAR; stdout suite ra /tmp.

## §1. TÓM TẮT
- **POSTBOOT: #288 = PASS FINAL** (chết 07:11:12Z, sống 5.913 s; gen 54
  REPLAY_DONE 06:17:42Z dpkg 1.569/gst_sys 269/cache 180/lists 62, poll0
  exit=0 06:17:42Z, 108 poll ở 1.569/269, poll cuối 07:11:02Z — đuôi mù
  ~10 s; một dòng poll timestamp 07:11:32Z trong log, 20 s sau btime boot
  kế, ghi nhận lệch đồng hồ không claim); **#289 = KHÔNG PASS
  FINAL-trên-quan-sát** (60392758, btime 07:11:12Z, chết 08:35:06Z, sống
  5.034 s; không watcher gen nào trên boot này trong hồ sơ, không log
  postboot-poll cho 60392758 trong round290-t56/t5/t9 — grep chỉ thấy
  parent-close nhắc boot_id; không bằng chứng STALL nên không phán
  FAIL/STALL); **#290 khả năng (0fb50db0, hiện tại) = STALL-OBSERVED**
  (gen 55 spawn 08:37:52Z init dpkg 2/cache 0/lists 5/gst_sys 0, không apt
  chạy; STALL-OBSERVED 09:14:01Z boot_age 2.335 s frozen 2.301 s
  dpkg_lines 2 — MONITOR-ONLY không repair; selfcheck 09:14:46Z lib 0/6,
  plugin 0, gst-inspect VANG, dpkg.log 2, cache 0, lists 5; boot còn sống —
  FINAL thuộc T56-292). Boot cũ giữ nguyên (§2.3).
- **Watcher: gen 54** poll cuối 07:11:02Z (dòng cuối 07:11:32Z) trên #288,
  chết theo reboot #108; không gen trên #289; **gen 55** (pid 7901, spawn
  08:37:52Z trên #290 khả năng sau một lần spawn 08:37:37Z pid 6872 bị kill
  để vá W1_PATHS bổ sung round291-t4/p3 rồi respawn — cả hai trước marker)
  đang chạy, END 11:35:51Z; 112 dòng log bị nuốt trong DECODE
  (W1-SKIP-SUMMARY 09:14:01Z). Khoảng không-watcher (poll ghi được):
  gen 54 → gen 55: 07:11:32Z → 08:37:52Z = **86m20s** (5.180 s; tính từ poll
  07:11:02Z là 86m50s); chết #289 → spawn gen 55: 166 s.
- **O8 cross-check T56: KHÔNG FULL PASS** (gate qua thay-thế-chuẩn harness,
  không qua POSTBOOT poll vì boot stall). Driver launch 09:31:04Z
  (BOOT-CHECK-OK 0fb50db0, sau GO, W1 vắng; xếp hàng lock sau T8),
  O8-GATE-PASS 09:39:58Z poll=1 postboot=1 (harness-6/6-on-boot
  F-245-T8-1-standard, summary round291-t8) gst_so=269 gst_deb=269
  inspect=0 dpkg=2; WebKit attempt1 exit=2 09:44:08Z (timeout chờ project
  mẫu tự load, last=null — không tới S1/E0); S1 probe exit=5 09:44:24Z
  (S0 PASS, S1 FAIL không đo được rect checkbox, PAGE-CRASH/Target
  crashed); WebKit attempt2 exit=2 09:44:39Z (S1 FAIL + setInputFiles
  Target crashed — không tới E0, không WebSocket refused đợt này);
  Chromium exit=0 09:45:46Z **21/21** (E0 PASS); **O8 DONE 09:45:46Z
  webkit1=2 webkit2=2 chromium=0**, phase-gate kiem=10 hold=0.
  Cross-check T8: gate poll=1 postboot=1 harness-route 09:30:14Z (cùng
  boot/bundle, gst_so=269 inspect=0 dpkg=2), **O8 DONE 09:39:55Z
  webkit1=2 webkit2=2 chromium=0 — hai lane KHỚP NHAU đợt này, cả hai
  KHÔNG FULL PASS** (khác đợt 290 lệch lane); chuỗi O8 (đang 0) thuộc
  T8/parent phán. Bundle dist `index-Dv4FYc5Y.js` 1.863.604 B / md5
  `42d07fbf` không đổi; preview.tsx md5 `0160a9e2` không đổi.
- **STALE: GIỮ 32** (08:38:04Z trước marker: ACQ 1.700/REL 1.668/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282`
  06:53:48Z 12/12 port 5560; ACQ/REL cùng +7 so với 290). Prune-150:
  **0 xóa** (bounds 06/12 08:35:51 → 06/12 11:35:51; queue 110 → 110;
  overdue >168h 36; python = find = []). Lần chạy đầu assert python
  open-168h MISMATCH do bounds LO=HI (lỗi transform kit, như đợt 290) —
  sửa LO rồi chạy lại, STALE không đổi.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0
  trước marker; waiter-glob sau GO **21/0/0**; bootcheck-waiter sau GO
  **16/0/0**; xem §5.3).
- **DECODE-291: marker /tmp 08:40:55Z (driver 08:44:01Z), GO 09:13:57Z.**
  T56: mọi ghi trước marker hoặc sau GO với gate mọi đường marker
  `|| exit 1`. **Ứng viên caveat/F của T56: 0** (không ghi kit trong cửa
  W1/DECODE đợt này).

## §2. POSTBOOT
### §2.1. Boot #288 — PASS FINAL (chết 07:11:12Z)
- btime 1797139959 = 05:32:39Z 13/12; boot_id
  `8342a40f-2f18-4727-a2e5-d5da3771fc1c`; sống 5.913 s; kernel GIỮ. Gen 54
  spawn 05:37:31Z; REPLAY_DONE 06:17:42Z dpkg 1.569/gst_sys 269/cache
  180/lists 62, poll0 exit=0, OBSERVE-ONLY 06:17:42Z; 108 poll ở
  1.569/269, poll cuối 07:11:02Z (dòng cuối log timestamp 07:11:32Z —
  chồng 20 s lên btime boot kế, không claim); đuôi mù ~10 s tới giờ chết.
- Verdict: **PASS FINAL**. `round291-t56/POSTBOOT_FINAL-8342a40f-T56-291.txt`
  734 B / `5fdec0a5`.
### §2.2. Boot #289 — KHÔNG PASS FINAL-trên-quan-sát (chết 08:35:06Z)
- btime 07:11:12Z 13/12; boot_id `60392758-ac92-4867-b7c0-26ea4b55e695`;
  sống 5.034 s; kernel GIỮ. Không watcher gen trên boot này (gen 54 chết
  theo #288, gen 55 spawn trên boot kế); không file postboot-poll cho
  60392758 trong round290-t56/t5/t9 (grep 08:39Z đợt 291: chỉ
  round290-parent-close nhắc boot_id); không REPLAY_DONE/poll0.
- Verdict: **KHÔNG PASS FINAL-trên-quan-sát** (không quan sát được, KHÔNG
  phải FAIL/STALL — không bằng chứng stall).
  `round291-t56/POSTBOOT_FINAL-60392758-T56-291.txt` 570 B / `ca26dcc8`.
### §2.3. Boot #290 khả năng (0fb50db0, hiện tại) — STALL-OBSERVED
- btime 1797150906 = 08:35:06Z; boot_id
  `0fb50db0-77ee-47e0-ba54-75d1565067ac`; kernel GIỮ. Gen 55 spawn
  08:37:52Z init dpkg 2/md5 5924e4ce/cache 0/lists 5/gst_sys 0, không apt
  chạy ở mọi poll ghi được; 112 dòng nuốt trong DECODE;
  STALL-OBSERVED 09:14:01Z boot_age 2.335 s frozen 2.301 s dpkg_lines 2
  (MONITOR-ONLY, không repair). Selfcheck 09:14:46Z: lib 0/6, plugin dir
  0, gst-inspect VANG, gst-plugin-scanner VANG, dpkg.log 2, cache 0,
  lists 5, Balloon 4.745.320 kB. Debroot gst vẫn 269 .so (O8 gate
  gst_deb=269). Boot còn sống — FINAL thuộc T56-292; repair thuộc
  T5/parent quyết (watcher monitor-only theo luật đứng).
### §2.4. Boot cũ — giữ nguyên
- #287 PASS FINAL, #286 KHÔNG PASS FINAL-trên-quan-sát, #285 FAIL/STALL
  FINAL, #284 FAIL/STALL FINAL, #283 PASS FINAL, #282/#281 FAIL/STALL
  FINAL, #280/#279/#278 PASS FINAL, #277/#276/#275 KHÔNG PASS FINAL,
  #274/#273/#272/#271 PASS FINAL, #270 FAIL/STALL FINAL, #269 PASS FINAL,
  #268 KHÔNG PASS FINAL, #267 FAIL/STALL FINAL (aggregate 290 §14.2 (g)).
  Không phán lại.

## §3. WATCHER
- **Gen 54** (#288): poll cuối 07:11:02Z, chết theo reboot #108 07:11:12Z.
- **Không gen trên #289** (07:11:12Z–08:35:06Z không watcher trong hồ sơ).
- **Gen 55** (pid 7901, spawn 08:37:52Z trên #290 khả năng; spawn đầu
  08:37:37Z pid 6872 bị kill 08:37:51Z để vá W1_PATHS round291 rồi
  respawn, cả hai trước marker 08:40:55Z): START init_lines=2 cache=0
  lists=5 gst_sys=0; 112 dòng nuốt trong DECODE; STALL-OBSERVED
  09:14:01Z; đang chạy; END 11:35:51Z. Log `replay-watch-291-gen55.log`.
- Khoảng không-watcher (poll ghi được): gen54→55 **86m20s** (5.180 s).

## §4. KIT round291-t56
- Copy scripts từ round290-t56 (chỉ scripts .sh/.py/.mjs); re-baseline
  EXPECT_BOOT #290 khả năng 0fb50db0 + btime 1797150906 ở o8-driver +
  run-webkit/chromium/5pha; giờ mở 08:35:51, FREEZE 10:35:51, hạn cứng
  11:35:51 13/12. Gate-check/phase-gate/marker-gate/wait-gate/watcher/
  verify-prune W1_PATHS bổ sung round291 + round290 + /tmp/W1-ACTIVE +
  /tmp/DECODE-MEASURING bên cạnh lịch sử (watcher vá riêng sau spawn đầu —
  xem §3; verify-prune bổ sung /tmp còn thiếu); o8-driver glob POSTBOOT bổ
  sung round291-t56/t5 + giữ round290/289-t56/t5 ở CẢ HAI danh sách đồng
  nhất (o8gate-glob 9/0 ngay lần đầu); đường summary harness bổ sung
  round291-t8 giữ round290-t8; wait-gate poll bổ sung round291-t56/t5;
  waiter deadline mặc định sửa 05:35 → 11:35; header watcher gen 55;
  lock O8 t56-round291, TMP8 /tmp/t56-291-run. Bounds prune-150: OPEN
  13/12 08:35:51, CLOSE 13/12 11:35:51, LO/HI 06/12 08:35:51 / 06/12
  11:35:51 + find-strings khớp (lần chạy đầu assert LO=HI — sửa rồi chạy
  lại). bash -n + py_compile OK. Kit dựng ~08:37Z, trước marker
  08:40:55Z, mọi ghi có gate-check mọi đường marker `|| exit 1` cùng lệnh.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check T56 — KHÔNG FULL PASS
- Bundle: `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** không đổi;
  preview.tsx `0160a9e2` không đổi.
- T56: driver launch 09:31:04Z (BOOT-CHECK-OK 0fb50db0, sau DECODE GO,
  W1 vắng ở mọi đường; xếp hàng lock sau T8 O8), O8-GATE poll=1
  postboot=1 (thay-thế-chuẩn harness-6/6-on-boot, summary round291-t8
  ALL DONE 09:29:59Z webkit 84l10=0 85m4=0 86n2=-1, chromium 0/0/0;
  selfcheck T56 boot 0fb50db0 tồn tại) gst_so=269 gst_deb=269 inspect=0
  dpkg=2, O8-GATE-PASS 09:39:58Z; WebKit attempt1 exit=2 09:44:08Z
  (timeout project mẫu tự load); S1 probe exit=5 09:44:24Z (S1 FAIL,
  PAGE-CRASH); WebKit attempt2 exit=2 09:44:39Z (S1 FAIL, Target
  crashed); Chromium exit=0 09:45:46Z **21/21** (E0 PASS); **O8 DONE
  09:45:46Z webkit1=2 webkit2=2 chromium=0**; phase-gate kiem=10 hold=0.
  **T56 claim KHÔNG FULL PASS** (WebKit crash cả hai attempt ở S1/setup,
  không tới E0; E0 WebSocket refused của đợt 290 không tái hiện — WebKit
  chết trước E0, Chromium E0 PASS); chuỗi O8 thuộc T8/parent phán
  (cross-check §9). Gate không qua POSTBOOT poll thật (boot stall
  dpkg=2/inspect=0) — thay-thế-chuẩn ghi rõ, không mạo nhận POSTBOOT PASS.
### §5.2. Harness 5 pha — không chạy lại
- T8 harness ALL DONE 09:29:59Z trên boot 0fb50db0 (webkit 0/0/-1,
  chromium 0/0/0). T8 O8 driver: gate poll=1 postboot=1 harness-route
  09:30:14Z, **O8 DONE 09:39:55Z webkit1=2 webkit2=2 chromium=0** —
  khớp T56, cả hai KHÔNG FULL PASS. Harness chi tiết thuộc T8.
### §5.3. Suites — 75/0/0
- fail-loud **29/0/0** (08:38:30Z, trước marker); o8gate-glob **9/0**
  (08:38:41Z, hai danh sách đồng nhất ngay lần đầu); waiter-glob sau GO
  **21/0/0** (09:14:56–09:18:58Z, boot test 0fb50db0); bootcheck-waiter
  sau GO **16/0/0** (09:19:07–09:20:15Z). Tổng **75/0/0**. Stdout suites
  ra /tmp/t56-291-run/.

## §6. STALE / PRUNE-150
- 08:38:04Z (trước marker): ACQ 1.700/REL 1.668/orphans 32,
  possible-running 0, newest orphan t56-round282 06:53:48Z 12/12 port
  5560 → **STALE thật 32 GIỮ**.
- Prune-150: bounds OK (06/12 08:35:51 → 06/12 11:35:51); queue 110 →
  110; candidates 0 (python = find); overdue 36; DELETED 0.

## §7. DECODE-291 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker /tmp birth 08:40:55Z, driver marker 08:44:01Z, long OK
  08:49:13Z, normal-a OK 08:54:45Z, b OK 09:01:31Z, c OK 09:08:22Z,
  d OK 09:13:57Z, GO **09:13:57Z** (driver-291.log, att1 5/5).
- T56: mọi ghi trước marker 08:40:55Z hoặc sau GO 09:13:57Z, mỗi ghi có
  gate-check mọi đường marker `|| exit 1`; watcher gen 55 log bị nuốt
  112 dòng trong DECODE. **Ứng viên caveat/F của T56: 0.**
- W1: không thấy W1-ACTIVE ở /tmp, repo-1, hidden_files, round291-t4 tới
  lúc chốt 09:46Z (kiểm trực tiếp nhiều mốc); cửa yên/W1 chính thức
  thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#109 (khả năng): #289 → #290, 08:35:06Z 13/12** (45 s trước đợt mở;
  #289 sống 5.034 s; boot_id 0fb50db0…; kernel giữ; không watcher nào
  chết theo vì #289 không có gen). Nhịp #108→#109: 5.034 s. Nguyên nhân
  chưa xác minh. POSTBOOT: #288 PASS FINAL; #289 KHÔNG PASS
  FINAL-trên-quan-sát; #290 khả năng STALL-OBSERVED (dpkg 2/gst_sys 0,
  không apt, selfcheck lib 0/6).

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **8/12 lane còn lại đã nộp đủ cờ** (P1/P3/T01/T1/T2/T5/T7/T9; P2/P4/T4/T8
  chưa thấy LIMITS lúc chốt 09:46Z — T8 harness/O8 đã xong trên đĩa).
  O8 cross-check: T8 O8 DONE 09:39:55Z webkit1=2 webkit2=2 chromium=0 vs
  T56 O8 DONE 09:45:46Z webkit1=2 webkit2=2 chromium=0 — **hai lane khớp,
  cả hai KHÔNG FULL PASS**, cùng gate harness-route trên boot stall
  0fb50db0; chuỗi O8 thuộc T8/parent.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-8342a40f (734 B/`5fdec0a5`) +
  POSTBOOT_FINAL-60392758 (570 B/`ca26dcc8`) trong `round291-t56/`.
- `replay-watch-291-gen55.log` (STALL-OBSERVED 09:14:01Z, 112 dòng
  skipped); selfcheck-0fb50db0 lib 0/6 plugin 0
  (`smoke/selfcheck-postboot-291t56-boot0fb50db0.txt` 990 B).
- O8: gate poll=1 PASS harness-route 09:39:58Z; webkit1 exit2, probe
  exit5 PAGE-CRASH, webkit2 exit2, chromium 21/21; O8 DONE 09:45:46Z
  webkit1=2 webkit2=2 chromium=0; `o8-291t56.log` + `o8-lock.log` +
  `phase-gate-291t56.log` trong kit.
- STALE/prune: prune-candidates/deleted/time (queue 110 → 110, 0 xóa);
  stale291-check.txt (32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (stdout /tmp/t56-291-run/).
- Bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx `0160a9e2`.

## §11. SỐ NỘP
- Nộp trước FREEZE 10:35Z. POSTBOOT #288 PASS FINAL (108 poll, đứng yên
  1.569/269, mù ~10 s); #289 KHÔNG PASS FINAL-trên-quan-sát (không
  watcher/poll); #290 khả năng STALL-OBSERVED (dpkg 2/gst_sys 0).
- Watcher gen 54 chết theo #288; không gen trên #289; gen 55 đang chạy
  trên 0fb50db0; khoảng không-watcher gen54→55 86m20s.
- O8 cross-check khớp hai lane, cả hai KHÔNG FULL PASS: T56 O8 DONE
  09:45:46Z webkit1=2 webkit2=2 chromium=0 vs T8 O8 DONE 09:39:55Z
  2/2/0 — chuỗi thuộc T8/parent. E0: WebKit không tới E0 (crash S1),
  Chromium E0 PASS, không WebSocket refused đợt này.
- STALE GIỮ 32; prune-150 0 xóa queue 110 → 110. Suites 75/0/0.
  DECODE GO 09:13:57Z; T56 ứng viên caveat/F: 0 (gate mọi đường marker
  `|| exit 1` mọi ghi).
- 3 cờ: (1) `docs/PHASE9_ROUND291_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round291-t56.txt`.
