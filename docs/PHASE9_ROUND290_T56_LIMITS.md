# PHASE9_ROUND290_T56_LIMITS.md — T56 đợt 290: POSTBOOT / watcher / STALE / O8 / suites

Đợt 290 mở 05:35:51Z 13/12/2026 (12:35:51 +07); FREEZE 07:35Z; hạn cứng 08:35Z.
Neo aggregate 289 §12+§14.2 (g)(m): POSTBOOT #287 PASS/OBSERVE-ONLY (f2190a67),
watcher gen 53 đang chạy, O8 FULL PASS cả hai lane chuỗi 0→1, STALE GIỮ 32;
(q) parent-289 = 111, giao T56-290: POSTBOOT #287 FINAL/STALL + watcher gen kế
+ O8 cross-check trọn + STALE. Boot mở đợt: btime 05:32:39Z (3m12s trước đợt mở),
boot_id `8342a40f-2f18-4727-a2e5-d5da3771fc1c`, kernel 7.0.0-56-generic GIỮ —
khả năng #288/reboot #107 (#287 chết), parent phán số. DECODE-290 (P3
driver-290.log): marker 05:43:58Z, long OK 05:49:12Z, normal-a OK 05:58:01Z,
b OK 06:05:09Z, c OK 06:10:42Z, d OK 06:17:30Z, **GO 06:17:30Z**. W1: không
thấy marker W1-ACTIVE ở mọi đường kiểm tới lúc chốt (06:39Z; cửa yên thuộc T4).
KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không binary trong batch.
BÀI HỌC F-289-T56-1: mọi lần ghi của T56 đợt này đều có gate-check
`gate-check-290t56.sh <label> || exit 1` kiểm MỌI đường marker (/tmp + repo-1 +
hidden_files + round290/289/288-t4/p3 + lịch sử) trước khi ghi — kể cả sed kit,
verdict, LIMITS/.done/paths; suite/O8 chỉ launch trước marker hoặc sau DECODE GO
+ gate CLEAR; stdout suite ra /tmp.

## §1. TÓM TẮT
- **POSTBOOT: #287 = PASS FINAL** (chết 05:32:39Z, sống 7.628 s; gen 53
  REPLAY_DONE 03:51:46Z dpkg 1.569/gst_sys 269/cache 180/lists 37, poll0
  exit=0 03:51:48Z, 102 poll ghi được đứng yên 1.569/269, poll cuối
  04:42:45Z không END — watcher dừng trước END 05:35:51Z, nguyên nhân không
  quan sát được, đuôi mù 2.994 s tới giờ chết; PASS trên chuẩn đầy đủ đã ghi);
  **#288 khả năng (8342a40f, hiện tại) = PASS/OBSERVE-ONLY** (gen 54 spawn
  05:37:31Z init dpkg 2/gst_sys 0/cache 180/lists 3, apt update đang chạy;
  log bị nuốt 123 dòng trong DECODE; REPLAY_DONE 06:17:42Z dpkg 1.569/
  gst_sys 269/cache 180/lists 62, postboot poll0 exit=0, OBSERVE-ONLY
  06:17:42Z; selfcheck 06:23:09Z lib 6/6, plugin 269, inspect 1.624,
  dpkg.log 1.569). Boot cũ giữ nguyên (§2.3).
- **Watcher: gen 53** poll cuối 04:42:45Z trên #287 (không END), chết theo
  reboot 05:32:39Z; **gen 54** (pid 5370, spawn 05:37:31Z trên #288 khả năng,
  gate PASS) đang chạy, END 08:35:51Z; 123 dòng log bị nuốt trong DECODE
  (W1-SKIP-SUMMARY 06:17:42Z). Khoảng không-watcher (poll ghi được):
  gen 53 → gen 54: 04:42:45Z → 05:37:31Z = **54m46s** (3.286 s); chết boot →
  spawn gen 54: 292 s.
- **O8 cross-check T56: KHÔNG FULL PASS** (gate qua poll=1 nhờ POSTBOOT
  8342a40f PASS). Driver launch 06:23:28Z (BOOT-CHECK-OK 8342a40f, sau GO,
  W1 vắng), O8-GATE-PASS 06:23:28Z postboot=1 gst_so=269 inspect=1.624
  dpkg=1.569; WebKit attempt1 exit=1 06:24:24Z **8/11** (S3 hình học mask
  không thấy nhãn Rộng/Cao, S7 không thấy clip B, E0 WebSocket
  ws://127.0.0.1:5560 connection refused ×2); S1 probe exit=0; WebKit
  attempt2 exit=1 06:26:41Z **20/21** (chỉ E0 WebSocket refused ×3);
  Chromium control exit=0 06:27:49Z **21/21**; **O8 DONE 06:27:49Z
  webkit1=1 webkit2=1 chromium=0**, phase-gate kiem=10 hold=0 mid-window=0.
  Cross-check T8: gate poll=1 postboot=1 06:35:45Z (cùng poll-PASS
  8342a40f), **O8 DONE 06:39:17Z webkit1=0 webkit2=0 chromium=0 — T8 FULL
  PASS, T56 KHÔNG; hai lane lệch nhau đợt này**, chuỗi O8 (đang 1) thuộc
  T8/parent phán.
  Bundle dist `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` không đổi
  (mtime 05:38Z); preview.tsx md5 `0160a9e2` (đổi từ `412344ed` đợt 289 —
  lane khác sửa trong đợt, T56 chỉ ghi nhận).
- **STALE: GIỮ 32** (05:37:57Z trước marker: ACQ 1.693/REL 1.661/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282`
  06:53:48Z 12/12 port 5560; ACQ/REL cùng +8 so với 289). Prune-150:
  **1 xóa** (`cooldown-t8-round243` mtime 06/12 07:11:21Z; python = find;
  bounds 06/12 05:35:51 → 06/12 08:35:51; queue 109 → 108; overdue >168h 36).
  Lần chạy đầu assert python≠find do bounds find bị sed đè LO=HI — sửa rồi
  chạy lại, STALE không đổi, chỉ 1 xóa ở lần chạy đúng.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0
  trước marker; waiter-glob lần 1 20/0/1 bị marker DECODE cắt ở W8c
  05:41:40Z — chạy lại sau GO **21/0/0**; bootcheck-waiter sau GO **16/0/0**;
  xem §5.3).
- **DECODE-290: marker 05:43:58Z, GO 06:17:30Z.** T56: mọi ghi trước marker
  hoặc sau GO với gate mọi đường marker `|| exit 1`. **Ứng viên caveat/F của
  T56: 0** (không ghi kit trong cửa W1/DECODE đợt này).

## §2. POSTBOOT
### §2.1. Boot #287 — PASS FINAL (chết 05:32:39Z)
- btime 1797132331 = 03:25:31Z 13/12; boot_id
  `f2190a67-2e7b-4a26-a46e-33a72198d70c`; sống 7.628 s; kernel GIỮ. Gen 53
  spawn 03:26:39Z; REPLAY_DONE 03:51:46Z dpkg 1.569/gst_sys 269/cache
  180/lists 37, poll0 exit=0, OBSERVE-ONLY 03:51:48Z; 102 poll ghi được
  đứng yên 1.569/269 (md5 01c3e48c), poll cuối 04:42:45Z không END —
  watcher dừng ~53 phút trước END dự kiến 05:35:51Z, nguyên nhân không quan
  sát được (không claim); đuôi mù 2.994 s tới giờ chết.
- Verdict: **PASS FINAL** (chuẩn đầy đủ + poll0 exit=0 đã ghi; đuôi mù ghi rõ).
  `round290-t56/POSTBOOT_FINAL-f2190a67-T56-290.txt` 570 B / `767da21d`.
### §2.2. Boot #288 khả năng (8342a40f, hiện tại) — PASS/OBSERVE-ONLY
- btime 1797139959 = 05:32:39Z; boot_id
  `8342a40f-2f18-4727-a2e5-d5da3771fc1c`; kernel GIỮ. Gen 54 spawn 05:37:31Z
  init dpkg 2/md5 30a959f2/cache 180/lists 3/gst_sys 0, apt update pid 819
  đang chạy; 6 poll ghi được dpkg 2 tới 05:40:32Z, sau đó log bị nuốt
  trong cửa DECODE (marker 05:43:58Z, 123 dòng skipped); REPLAY_DONE
  06:17:42Z dpkg 1.569/gst_sys 269/cache 180/lists 62, postboot poll0
  exit=0 (06:17:42Z, `t5-postboot-poll0-8342a40f.log`), OBSERVE-ONLY
  06:17:42Z (monitor-only, không ghi cờ). Selfcheck 06:23:09Z: lib 6/6,
  plugin dir 269, gst-inspect 1.624, dpkg.log 1.569, cache 180, lists 62,
  Balloon 3.968.220 kB; gst-plugin-scanner VANG (ghi rõ). Boot còn sống —
  FINAL thuộc T56-291.
### §2.3. Boot cũ — giữ nguyên
- #286 KHÔNG PASS FINAL-trên-quan-sát, #285 FAIL/STALL FINAL, #284
  FAIL/STALL FINAL, #283 PASS FINAL, #282/#281 FAIL/STALL FINAL,
  #280/#279/#278 PASS FINAL, #277/#276/#275 KHÔNG PASS FINAL,
  #274/#273/#272/#271 PASS FINAL, #270 FAIL/STALL FINAL, #269 PASS FINAL,
  #268 KHÔNG PASS FINAL, #267 FAIL/STALL FINAL (aggregate 289 §14.2 (g)).
  Không phán lại.

## §3. WATCHER
- **Gen 53** (#287): poll cuối 04:42:45Z, không END — dừng giữa đời boot,
  chết theo reboot khả năng #107 05:32:39Z.
- **Gen 54** (pid 5370, spawn 05:37:31Z trên #288 khả năng, gate PASS):
  START init_lines=2 cache=180 lists=3 gst_sys=0; 123 dòng nuốt trong
  DECODE; REPLAY_DONE + poll0 exit=0 + OBSERVE-ONLY 06:17:42Z; đang chạy;
  END 08:35:51Z. Log `replay-watch-290-gen54.log`.
- Khoảng không-watcher (poll ghi được): gen53→54 **54m46s** (3.286 s).

## §4. KIT round290-t56
- Copy scripts từ round289-t56 (chỉ scripts .sh/.py/.mjs); re-baseline
  EXPECT_BOOT #288 khả năng 8342a40f + btime 1797139959 ở o8-driver +
  run-webkit/chromium/5pha; giờ mở 05:35:51, FREEZE 07:35:51, hạn cứng
  08:35:51 13/12. Gate-check/phase-gate/marker-gate/wait-gate/watcher
  W1_PATHS bổ sung round290 + round289 + /tmp/W1-ACTIVE + /tmp/DECODE-MEASURING
  bên cạnh lịch sử (bài học F-289-T56-1: gate mọi đường marker, `|| exit 1`
  trước mọi ghi kể cả sed kit); o8-driver glob POSTBOOT bổ sung
  round290-t56/t5 + giữ round289-t56/t5 ở CẢ HAI danh sách đồng nhất
  (o8gate-glob 9/0 ngay lần đầu); đường summary harness bổ sung round290-t8
  giữ round289-t8; header watcher gen 54; waiter deadline 08:35; lock O8
  t56-round290, TMP8 /tmp/t56-290-run. Bounds prune-150: OPEN 13/12 05:35:51,
  CLOSE 13/12 08:35:51, LO/HI 06/12 05:35:51 / 06/12 08:35:51 + find-strings
  khớp (lần chạy đầu assert python≠find do LO bị đè =HI — sửa rồi chạy lại).
  bash -n + py_compile OK. Kit dựng ~05:37Z, trước marker 05:43:58Z, mọi ghi
  có gate-check mọi đường marker `|| exit 1` cùng lệnh.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check T56 — KHÔNG FULL PASS
- Bundle: `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** không đổi;
  preview.tsx `0160a9e2` (đổi từ 412344ed).
- T56: driver launch 06:23:28Z (BOOT-CHECK-OK 8342a40f, sau DECODE GO,
  W1 vắng ở mọi đường), O8-GATE poll=1 postboot=1 (poll-PASS (iii)
  `t5-postboot-poll0-8342a40f.log`) gst_so=269 gst_deb=269 inspect=1.624
  dpkg=1.569, O8-GATE-PASS 06:23:28Z; WebKit attempt1 exit=1 06:24:24Z
  **8/11** (S3 không thấy nhãn Rộng/Cao, S7 không thấy clip B, E0
  WebSocket refused ×2); S1 probe exit=0 06:24:46Z; WebKit attempt2
  exit=1 06:26:41Z **20/21** (chỉ E0 WebSocket refused ×3); Chromium
  exit=0 06:27:49Z **21/21**; **O8 DONE 06:27:49Z webkit1=1 webkit2=1
  chromium=0**; phase-gate kiem=10 hold=0 mid-window=0. **T56 claim KHÔNG
  FULL PASS** (WebKit fail cả hai attempt, attempt2 chỉ E0); chuỗi O8
  thuộc T8/parent phán (cross-check §9).
### §5.2. Harness 5 pha — không chạy lại
- T8 O8 driver: gate poll=1 postboot=1 06:35:45Z (cùng poll-PASS
  8342a40f), **O8 DONE 06:39:17Z webkit1=0 webkit2=0 chromium=0** — T8 FULL
  PASS, lệch T56 (webkit1=1 webkit2=1 chromium=0). Harness chi tiết thuộc T8.
### §5.3. Suites — 75/0/0 (waiter chạy lại sau GO)
- fail-loud **29/0/0** (05:38:16Z, trước marker); o8gate-glob **9/0**
  (05:38:28Z, hai danh sách đồng nhất ngay lần đầu); waiter-glob lần 1
  **20/0/1** (marker DECODE lên giữa suite, W8c SKIP 05:41:40Z — chỉ stdout
  /tmp); waiter-glob chạy lại sau GO **21/0/0** (06:28:11–06:32:13Z);
  bootcheck-waiter sau GO **16/0/0** (06:32:18–06:33:25Z). Tổng **75/0/0**.
  Stdout suites ra /tmp/t56-290-run/.

## §6. STALE / PRUNE-150
- 05:37:57Z (trước marker): ACQ 1.693/REL 1.661/orphans 32, possible-running
  0, newest orphan t56-round282 06:53:48Z 12/12 port 5560 → **STALE thật 32 GIỮ**.
- Prune-150: bounds OK (06/12 05:35:51 → 06/12 08:35:51); queue 109 → 108;
  candidates 1 = `cooldown-t8-round243` (python = find); overdue 36; DELETED 1.

## §7. DECODE-290 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker 05:43:58Z, long OK 05:49:12Z, normal-a OK 05:58:01Z,
  b OK 06:05:09Z, c OK 06:10:42Z, d OK 06:17:30Z, GO **06:17:30Z**
  (driver-290.log, att1 5/5).
- T56: mọi ghi trước marker 05:43:58Z hoặc sau GO 06:17:30Z, mỗi ghi có
  gate-check mọi đường marker `|| exit 1`; watcher gen 54 log bị nuốt 123
  dòng trong DECODE. **Ứng viên caveat/F của T56: 0.**
- W1: không thấy W1-ACTIVE ở /tmp, repo-1, hidden_files, round290-t4 tới
  lúc chốt 06:39Z (kiểm trực tiếp nhiều mốc, gồm 5 phút chờ sau GO
  06:17:56–06:23:01Z); cửa yên/W1 chính thức thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#107 (khả năng): #287 → #288, 05:32:39Z 13/12** (3m12s trước đợt mở;
  #287 sống 7.628 s; boot_id 8342a40f…; kernel giữ; giết watcher gen 53 vốn
  dừng từ 04:42:45Z). Nhịp #106→#107: 2h07m08s. Nguyên nhân chưa xác minh.
  POSTBOOT: #287 PASS FINAL; #288 khả năng PASS/OBSERVE-ONLY
  (1.569/269, poll0 exit=0).

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **6/12 lane còn lại đã nộp đủ cờ** (P3/T01/T1/T2/T5/T7; P1/P2/P4/T4/T8/T9
  chưa thấy cờ lúc chốt 06:39Z). O8 cross-check: T8 O8 DONE 06:39:17Z
  webkit1=0 webkit2=0 chromium=0 (FULL PASS) vs T56 O8 DONE 06:27:49Z
  webkit1=1 webkit2=1 chromium=0 (KHÔNG FULL PASS, WebKit attempt2 chỉ fail
  E0 WebSocket refused) — **hai lane lệch**, cùng gate postboot=1 8342a40f;
  chuỗi O8 thuộc T8/parent.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-f2190a67 (570 B/`767da21d`) trong `round290-t56/`.
- `replay-watch-290-gen54.log` (REPLAY_DONE/poll0 exit=0/OBSERVE-ONLY
  06:17:42Z, 123 dòng skipped); selfcheck-8342a40f lib 6/6 plugin 269;
  `t5-postboot-poll0-8342a40f.log` PASS.
- O8: gate poll=1 PASS 06:23:28Z; webkit1 8/11, webkit2 20/21, chromium
  21/21; O8 DONE 06:27:49Z webkit1=1 webkit2=1 chromium=0; `o8-290t56.log`
  + `o8-lock.log` trong kit.
- STALE/prune: prune-candidates/deleted/time (queue 109 → 108, 1 xóa
  cooldown-t8-round243); stale290-check.txt (32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (stdout /tmp/t56-290-run/).
- Bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx `0160a9e2`.

## §11. SỐ NỘP
- Nộp trước FREEZE 07:35Z. POSTBOOT #287 PASS FINAL (102 poll, đứng yên
  1.569/269, mù 2.994 s); #288 khả năng PASS/OBSERVE-ONLY (1.569/269,
  poll0 exit=0).
- Watcher gen 53 dừng giữa đời #287; gen 54 đang chạy trên 8342a40f;
  khoảng không-watcher gen53→54 54m46s.
- O8 cross-check lệch hai lane: T56 KHÔNG FULL PASS (O8 DONE 06:27:49Z
  webkit1=1 webkit2=1 chromium=0) vs T8 FULL PASS (O8 DONE 06:39:17Z
  0/0/0) — chuỗi thuộc T8/parent.
- STALE GIỮ 32; prune-150 1 xóa queue 109 → 108. Suites 75/0/0.
  DECODE GO 06:17:30Z; T56 ứng viên caveat/F: 0 (gate mọi đường marker
  `|| exit 1` mọi ghi).
- 3 cờ: (1) `docs/PHASE9_ROUND290_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round290-t56.txt`.
