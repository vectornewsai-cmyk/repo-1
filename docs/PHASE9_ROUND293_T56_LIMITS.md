# PHASE9_ROUND293_T56_LIMITS.md — T56 đợt 293: POSTBOOT / watcher / STALE / O8 / suites

Đợt 293 mở 14:35:51Z 13/12/2026 (21:35:51 +07); FREEZE 16:35Z; hạn cứng 17:35Z.
Neo aggregate 292 §12+§14.2(g)(q): POSTBOOT #290 FAIL/STALL FINAL, #291 KHÔNG
PASS FINAL-trên-quan-sát, #292 REPLAY_DONE nhưng poll0 FAIL GST (boot còn sống
lúc đóng 292, T56-293 phán FINAL), watcher gen 56 trên #292, O8 không full cả
hai lane chuỗi GIỮ 0, STALE GIỮ 32; (q) parent-292 = 117, giao T56-293:
POSTBOOT #292 FINAL + watcher gen kế + O8 cross-check trọn + STALE.
Boot mở đợt: btime 14:35:08Z (43 s trước đợt mở), boot_id
`002c376c-8ae0-4905-9939-3da91723111d`, kernel giữ — khả năng #293/reboot #112
(#292 chết), parent phán số. DECODE-293: marker /tmp birth 14:41:33Z, vắng
thoáng qua ~14:44:49Z rồi marker mới birth 14:44:51Z (driver), long OK
14:50:05Z, normal-a 14:55:20Z, b 15:00:24Z, c 15:07:13Z, d 15:13:07Z,
**GO 15:13:07Z** (driver-293.log att1 5/5). W1: không thấy marker W1-ACTIVE ở
mọi đường kiểm tới lúc chốt (15:43Z). KHÔNG push, KHÔNG release/tag, KHÔNG
code giả/mock, không binary trong batch. Mọi ghi của T56 đợt này có gate-check
`gate-check-293t56.sh <label> || exit 1` kiểm MỌI đường marker (/tmp + repo-1 +
hidden_files + round293/292/291-t4/p3 + lịch sử) trước khi ghi.

## §1. TÓM TẮT
- **POSTBOOT #292 = KHÔNG PASS FINAL** (33648f3b, btime 11:33:42Z, chết
  14:35:08Z, sống 10.886 s; gen 56 REPLAY_DONE 13:07:46Z dpkg 1.688/gst_sys
  118/cache 177/lists 30 nhưng poll0 exit=1 FAIL GST thiếu isomp4, chưa cài
  gstreamer1.0-plugins-bad/-gl/-libav; log gen 56 dừng 13:21:55Z không END,
  spawn log rỗng; không poll PASS nào sau poll0 trong round292-t56/t5 —
  không phải FAIL/STALL vì replay tiến thật). **#293 khả năng (002c376c, hiện
  tại): replay đang tiến, chưa REPLAY_DONE/poll0 lúc chốt** (gen 57 spawn
  14:37:54Z init dpkg 2/gst_sys 0 apt đang chạy; 63 dòng nuốt trong DECODE;
  dpkg 547/gst_sys 31 lúc GO 15:13Z → 646 lúc O8-GATE 15:36Z → 826/gst_sys 109
  lúc 15:43Z; selfcheck 15:19:39Z lib 6/6, plugin dir 31, gst-inspect VẮNG,
  dpkg 547 — FINAL thuộc T56-294). Boot cũ giữ nguyên (§2.3).
- **Watcher: gen 56** log cuối 13:21:55Z trên #292 (không END — dừng ghi
  trước reboot #112 khả năng, nguyên nhân không xác minh); **gen 57** (pid
  6738, spawn 14:37:54Z trên #293 khả năng, trước marker 14:41:33Z) đang
  chạy, END 17:35:51Z. Khoảng không-watcher (poll ghi được): gen 56 → gen 57:
  13:21:55Z → 14:37:54Z = **75m59s** (4.559 s); chết #292 → spawn gen 57:
  166 s.
- **O8 cross-check T56: KHÔNG FULL PASS** (gate thay-thế-chuẩn harness, không
  POSTBOOT poll thật). Driver launch 15:31:05Z (BOOT-CHECK-OK 002c376c, sau
  GO, W1 vắng; xếp hàng lock sau T8 O8 tới 15:36:35Z), O8-GATE-PASS 15:36:35Z
  poll=1 postboot=1 (harness-6/6-on-boot, summary round293-t8 ALL DONE
  15:30:27Z webkit 84l10=0 85m4=0 86n2=-1, chromium 0/0/0) gst_so=269
  gst_deb=269 inspect=0 dpkg=646; WebKit attempt1 exit=2 15:40:43Z **HARNESS
  LỖI timeout chờ project mẫu tự load** (results rỗng); S1 probe exit=0
  15:40:59Z (S1 PASS); WebKit attempt2 exit=0 15:42:10Z **21/21** (E0 PASS);
  Chromium exit=0 15:43:15Z **21/21** (E0 PASS); **O8 DONE 15:43:15Z
  webkit1=2 webkit2=0 chromium=0**. Cross-check T8: gate poll=1 harness-route
  15:30:43Z (cùng boot/bundle, gst_so=269 dpkg=646), **O8 DONE 15:36:30Z
  webkit1=2 webkit2=2 chromium=0 — hai lane KHỚP verdict KHÔNG FULL PASS,
  khác cơ chế WebKit** (T8 S1 FAIL + Target crashed cả hai attempt, T56
  attempt1 harness timeout nhưng attempt2 21/21 trọn); chuỗi O8 thuộc
  T8/parent phán. Bundle dist `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf`
  không đổi; preview.tsx md5 `0160a9e2` không đổi.
- **STALE: GIỮ 32** (14:38:09Z trước marker: ACQ 1.714/REL 1.682/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282`
  06:53:48Z 12/12 port 5560; ACQ/REL cùng +7 so với 292). Prune: **0 xóa**
  (bounds 06/12 14:35:51 → 06/12 17:35:51; queue 113 → 113; overdue >168h
  36; python = find = []).
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0
  trước marker; waiter-glob sau GO **21/0/0**; bootcheck-waiter sau GO
  **16/0/0**).
- **DECODE-293: marker /tmp 14:41:33Z (driver 14:44:51Z), GO 15:13:07Z.**
  T56 mọi ghi trước marker hoặc sau GO với gate mọi đường marker `|| exit 1`.
  **Ứng viên caveat/F của T56: 0.**

## §2. POSTBOOT
### §2.1. Boot #292 — KHÔNG PASS FINAL (chết 14:35:08Z)
- btime 11:33:42Z 13/12; boot_id `33648f3b-0c5e-43fe-9449-fb08ae65fc72`;
  sống 10.886 s. Gen 56 spawn 11:38:14Z, REPLAY_DONE 13:07:46Z dpkg
  1.688/gst_sys 118, poll0 exit=1 FAIL GST isomp4 thiếu + chưa cài
  gstreamer1.0-plugins-bad/-gl/-libav; log gen 56 dừng 13:21:55Z (poll cuối
  dpkg 1.688/gst_sys 118), không END, spawn log rỗng; không bằng chứng poll
  PASS sau đó.
- Verdict: **KHÔNG PASS FINAL** (REPLAY_DONE nhưng poll0 FAIL; không
  FAIL/STALL). `round293-t56/POSTBOOT_FINAL-33648f3b-T56-293.txt` 871 B /
  `796c64a2`.
### §2.2. Boot #293 khả năng (002c376c, hiện tại) — replay đang tiến
- btime 1797172508 = 14:35:08Z; boot_id
  `002c376c-8ae0-4905-9939-3da91723111d`. Gen 57 spawn 14:37:54Z init dpkg
  2/md5 18d2de1a/cache 0/lists 3/gst_sys 0, apt đang chạy; 63 dòng nuốt trong
  DECODE; dpkg 547/gst_sys 31 (15:13Z) → 646 (15:36Z) → 826/gst_sys 109/cache
  137 (15:43Z), apt vẫn chạy, chưa REPLAY_DONE/poll0 lúc chốt. Selfcheck
  15:19:39Z: lib 6/6, plugin dir 31, gst-inspect/scanner VẮNG, dpkg 547,
  cache 78, lists 39, Balloon 3.351.384 kB. Debroot gst 269 .so. Boot còn
  sống — FINAL thuộc T56-294.
### §2.3. Boot cũ — giữ nguyên
- #291/#289 KHÔNG PASS FINAL-trên-quan-sát, #290 FAIL/STALL FINAL, #288/#287
  PASS FINAL, #286 KHÔNG PASS FINAL-trên-quan-sát, #285/#284 FAIL/STALL
  FINAL, #283 PASS FINAL, #282/#281 FAIL/STALL FINAL, #280/#279/#278 PASS
  FINAL, #277/#276/#275 KHÔNG PASS FINAL, #274/#273/#272/#271 PASS FINAL,
  #270 FAIL/STALL FINAL, #269 PASS FINAL, #268 KHÔNG PASS FINAL, #267
  FAIL/STALL FINAL (aggregate 292 §14.2(g)). Không phán lại.

## §3. WATCHER
- **Gen 56** (#292): log cuối 13:21:55Z, không END (dừng ghi ~73 phút trước
  reboot khả năng; nguyên nhân không xác minh — không claim).
- **Gen 57** (pid 6738, spawn 14:37:54Z trên #293 khả năng, trước marker
  14:41:33Z): START init_lines=2 cache=0 lists=3 gst_sys=0; 63 dòng nuốt
  trong DECODE (W1-SKIP-SUMMARY 15:13:33Z); đang chạy; END 17:35:51Z. Log
  `replay-watch-293-gen57.log`.
- Khoảng không-watcher (poll ghi được): gen56→57 **75m59s** (4.559 s).

## §4. KIT round293-t56
- Copy scripts từ round292-t56 (chỉ scripts .sh/.py/.mjs, 27 file);
  re-baseline EXPECT_BOOT #293 khả năng 002c376c + btime 1797172508 ở
  o8-driver + run-webkit/chromium/5pha; giờ mở 14:35:51, FREEZE 16:35:51, hạn
  cứng 17:35:51 13/12. Gate-check/phase-gate/marker-gate/wait-gate/watcher/
  verify-prune W1_PATHS round293 + round292/291 + /tmp/W1-ACTIVE +
  /tmp/DECODE-MEASURING bên cạnh lịch sử; o8-driver glob POSTBOOT
  round293-t56/t5 + giữ round292/291-t56/t5 ở CẢ HAI danh sách đồng nhất
  (o8gate-glob 9/0 ngay lần đầu); đường summary harness round293-t8 giữ
  round292-t8; wait-gate poll round293-t56/t5; waiter deadline mặc định
  17:35; header watcher gen 57; lock O8 t56-round293, TMP8 /tmp/t56-293-run.
  Bounds prune: OPEN 13/12 14:35:51, CLOSE 13/12 17:35:51, LO/HI 06/12
  14:35:51 / 06/12 17:35:51 + find-strings khớp. bash -n + py_compile OK.
  Kit dựng ~14:37Z, trước marker 14:41:33Z, mọi ghi gate-check mọi đường
  marker `|| exit 1` cùng lệnh.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check T56 — KHÔNG FULL PASS
- Bundle: `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** không đổi;
  preview.tsx `0160a9e2` không đổi.
- T56: driver launch 15:31:05Z (BOOT-CHECK-OK 002c376c, sau DECODE GO, W1
  vắng; xếp hàng lock sau T8 O8, gate 15:36:35Z), O8-GATE poll=1 postboot=1
  (thay-thế-chuẩn harness-6/6-on-boot, summary round293-t8 ALL DONE 15:30:27Z
  webkit 0/0/-1, chromium 0/0/0; selfcheck T56 boot 002c376c tồn tại)
  gst_so=269 gst_deb=269 inspect=0 dpkg=646, O8-GATE-PASS 15:36:35Z; WebKit
  attempt1 exit=2 15:40:43Z HARNESS LỖI timeout project mẫu (results rỗng);
  S1 probe exit=0 15:40:59Z; WebKit attempt2 exit=0 15:42:10Z **21/21** (E0
  PASS); Chromium exit=0 15:43:15Z **21/21** (E0 PASS); **O8 DONE 15:43:15Z
  webkit1=2 webkit2=0 chromium=0**. **T56 claim KHÔNG FULL PASS** (attempt1
  harness lỗi — không mạo nhận full dù attempt2/chromium trọn 21/21); chuỗi
  O8 thuộc T8/parent. Gate không qua POSTBOOT poll thật (chưa REPLAY_DONE)
  — thay-thế-chuẩn ghi rõ.
### §5.2. Harness 5 pha — không chạy lại
- T8 harness ALL DONE 15:30:27Z trên boot 002c376c (webkit 0/0/-1, chromium
  0/0/0). T8 O8: gate poll=1 harness-route 15:30:43Z, **O8 DONE 15:36:30Z
  webkit1=2 webkit2=2 chromium=0 (Chromium 21/21)** — khớp verdict KHÔNG FULL
  với T56, khác cơ chế WebKit (T8 S1 FAIL + Target crashed ×2, T56 attempt1
  timeout project mẫu + attempt2 21/21). Harness chi tiết thuộc T8.
### §5.3. Suites — 75/0/0
- fail-loud **29/0/0** (14:38:19Z, trước marker); o8gate-glob **9/0**
  (14:38:29Z); waiter-glob sau GO **21/0/0** (15:14:15–15:18:21Z, boot test
  002c376c); bootcheck-waiter sau GO **16/0/0** (15:18:21–15:19:28Z). Tổng
  **75/0/0**. Stdout suites ra /tmp/t56-293-run/.

## §6. STALE / PRUNE
- 14:38:09Z (trước marker): ACQ 1.714/REL 1.682/orphans 32,
  possible-running 0, newest orphan t56-round282 06:53:48Z 12/12 port 5560
  → **STALE thật 32 GIỮ**.
- Prune: bounds OK (06/12 14:35:51 → 06/12 17:35:51); queue 113 → 113;
  candidates 0 (python = find = []); overdue 36; DELETED 0.

## §7. DECODE-293 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker /tmp birth 14:41:33Z, vắng thoáng qua ~14:44:49Z, marker
  driver birth 14:44:51Z, long OK 14:50:05Z, normal-a 14:55:20Z, b
  15:00:24Z, c 15:07:13Z, d 15:13:07Z, GO **15:13:07Z** (driver-293.log,
  att1 5/5).
- T56: mọi ghi trước marker 14:41:33Z hoặc sau GO 15:13:07Z, mỗi ghi
  gate-check mọi đường marker `|| exit 1`; watcher gen 57 log nuốt 63 dòng
  trong DECODE. **Ứng viên caveat/F của T56: 0.**
- W1: không thấy W1-ACTIVE ở /tmp, repo-1, hidden_files, round293-t4 tới lúc
  chốt 15:43Z; cửa yên/W1 chính thức thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#112 (khả năng): #292 → #293, 14:35:08Z 13/12** (43 s trước đợt mở; #292
  sống 10.886 s; boot_id 002c376c…; kernel giữ). Nhịp #111→#112: 10.886 s.
  Nguyên nhân chưa xác minh. POSTBOOT: #292 KHÔNG PASS FINAL (REPLAY_DONE
  nhưng poll0 FAIL GST); #293 khả năng replay đang tiến (dpkg 826/gst_sys 109
  lúc 15:43Z), chưa REPLAY_DONE.

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **9/12 lane còn lại đã nộp đủ cờ lúc chốt** (P1/P3/T01/T1/T2/T5/T7/T8/T9;
  P2/P4/T4 chưa thấy LIMITS lúc chốt 15:43Z). O8 cross-check: T8 O8 DONE
  15:36:30Z webkit1=2 webkit2=2 chromium=0 vs T56 O8 DONE 15:43:15Z
  webkit1=2 webkit2=0 chromium=0 — **hai lane khớp verdict KHÔNG FULL PASS,
  khác cơ chế WebKit**, cùng gate harness-route trên boot 002c376c; chuỗi O8
  thuộc T8/parent.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-33648f3b (871 B/`796c64a2`) trong `round293-t56/`.
- `replay-watch-293-gen57.log` (spawn 14:37:54Z, 63 dòng skipped, dpkg 826
  lúc 15:43Z); selfcheck-002c376c lib 6/6 plugin 31
  (`smoke/selfcheck-postboot-293t56-boot002c376c.txt`).
- O8: gate poll=1 PASS harness-route 15:36:35Z; webkit1 exit2 harness
  timeout, probe exit0, webkit2 21/21, chromium 21/21; O8 DONE 15:43:15Z
  webkit1=2 webkit2=0 chromium=0; `o8-293t56.log` + `o8-lock.log` +
  `phase-gate-293t56.log` trong kit.
- STALE/prune: prune-candidates/deleted/time (queue 113 → 113, 0 xóa);
  stale293-check.txt (32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (stdout /tmp/t56-293-run/).
- Bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx `0160a9e2`.

## §11. SỐ NỘP
- Nộp trước FREEZE 16:35Z. POSTBOOT #292 KHÔNG PASS FINAL (REPLAY_DONE
  13:07:46Z nhưng poll0 FAIL GST isomp4); #293 khả năng replay đang tiến,
  chưa REPLAY_DONE/poll0.
- Watcher gen 56 log cuối 13:21:55Z không END; gen 57 đang chạy trên
  002c376c; khoảng không-watcher gen56→57 75m59s.
- O8 cross-check khớp verdict hai lane, cả hai KHÔNG FULL PASS: T56 O8 DONE
  15:43:15Z webkit1=2 webkit2=0 chromium=0 (attempt2 + Chromium 21/21) vs T8
  O8 DONE 15:36:30Z 2/2/0 — chuỗi thuộc T8/parent.
- STALE GIỮ 32; prune 0 xóa queue 113 → 113. Suites 75/0/0. DECODE GO
  15:13:07Z; T56 ứng viên caveat/F: 0 (gate mọi đường marker `|| exit 1`
  mọi ghi).
- 3 cờ: (1) `docs/PHASE9_ROUND293_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round293-t56.txt`.
