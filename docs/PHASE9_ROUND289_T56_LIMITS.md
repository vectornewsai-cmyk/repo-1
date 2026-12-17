# PHASE9_ROUND289_T56_LIMITS.md — T56 đợt 289: POSTBOOT / watcher / STALE / O8 / suites

Đợt 289 mở 02:35:51Z 13/12/2026 (09:35:51 +07); FREEZE 04:35Z; hạn cứng 05:35Z.
Neo aggregate 288 §12+§14.2 (g): POSTBOOT #284 FAIL/STALL FINAL, #285 CHƯA PASS/
replay thiếu `gstreamer1.0-plugins-bad` (dpkg 1.750/gst_sys 120, poll0 exit=1),
STALE GIỮ 32; (m) O8 NOT RUN cả hai lane, GIỮ 0; (q) parent-288 = 109, giao
T56-289: POSTBOOT #285 FINAL/STALL + watcher gen 52 + O8 cross-check trọn + STALE.
Boot mở đợt: btime 02:34:52Z (59 s trước đợt mở), boot_id
`7af61380-9d95-448a-a6ae-2663c1148d9c`, kernel 7.0.0-56-generic GIỮ — khả năng
#286/reboot #105 (#285 chết), parent phán số. **Reboot GIỮA đợt 03:25:31Z** sang
boot `f2190a67-2e7b-4a26-a46e-33a72198d70c` (khả năng #287/reboot #106, parent phán).
DECODE-289 (P3 driver-289.log): marker 02:45:42Z, long OK 02:51:27Z, normal-a OK
03:26:01Z (trước reboot), RESUME 03:31:16Z trên boot mới, b 03:36:23Z,
c 03:41:59Z, d 03:47:33Z, **GO 03:47:33Z**. W1 attempt1 mở 03:47:37Z, đóng
~03:51:1xZ. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không binary
trong batch. Mọi lần ghi của T56 đều có gate-check
`{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` cùng lệnh
(trừ tự báo §7: 1 lần ghi kit trong cửa W1 do gate chỉ kiểm /tmp); suite chỉ
launch trước marker hoặc sau DECODE GO; stdout suite ra /tmp.

## §1. TÓM TẮT
- **POSTBOOT: #285 = FAIL/STALL FINAL** (chết 02:34:52Z, sống 10.825 s; gen 51
  149 poll ghi được, đứng yên dpkg 1.750/gst_sys 120 từ REPLAY_DONE 00:40:04Z,
  poll0 exit=1 thiếu plugins-bad, poll cuối 01:25:42Z không END, đuôi mù 4.150 s);
  **#286 khả năng (7af61380) = KHÔNG PASS FINAL-trên-quan-sát, không STALL**
  (chết 03:25:31Z reboot giữa đợt, sống 3.039 s; gen 52 spawn 02:37:22Z init
  dpkg 340/gst_sys 32, 10 poll ghi được leo nhanh 340→1.423, gst_sys 32→269,
  poll cuối ghi được 02:41:56Z rồi log bị nuốt trong DECODE, không
  REPLAY_DONE/poll0/PASS ghi được, đuôi mù 2.615 s — replay có thể đã xong
  trong đuôi mù nhưng không bằng chứng, không claim PASS);
  **#287 khả năng (f2190a67, hiện tại) = PASS/OBSERVE-ONLY** (gen 53 spawn
  03:26:39Z, log bị nuốt DECODE+W1 97 dòng, REPLAY_DONE 03:51:46Z dpkg
  1.569/gst_sys 269/cache 180/lists 37 = chuẩn đầy đủ, postboot poll0 exit=0,
  OBSERVE-ONLY 03:51:48Z; selfcheck 03:51:37Z lib 6/6, plugin 269, inspect
  1.624, dpkg.log 1.569). Boot cũ giữ nguyên (§2.4).
- **Watcher: gen 51** poll cuối 01:25:42Z trên #285 (không END); **gen 52**
  (pid 4838, spawn 02:37:22Z trên #286 khả năng) chết theo reboot 03:25:31Z;
  **gen 53** (pid 2120, spawn 03:26:39Z trên #287 khả năng, gate PASS) đang
  chạy, END 05:35:51Z; 97 dòng log bị nuốt trong DECODE+W1 (W1-SKIP-SUMMARY
  03:51:48Z). Khoảng không-watcher (poll ghi được): gen 51 → gen 52:
  01:25:42Z → 02:37:22Z = **1h11m40s** (4.300 s); gen 52 → gen 53 (spawn):
  02:41:56Z → 03:26:39Z = 44m43s (log gen 53 ghi được đầu tiên 03:51:46Z).
- **O8 cross-check T56: FULL PASS** (gate qua ngay poll=1 nhờ POSTBOOT f219
  PASS). Driver launch 03:52:24Z (BOOT-CHECK-OK f2190a67), O8-GATE-PASS
  03:52:27Z postboot=1 gst_so=269 inspect=1.624 dpkg=1.569; WebKit attempt1
  exit=0 03:55:33Z **21/21**, attempt2 exit=0 03:58:16Z **21/21**, Chromium
  control exit=0 03:59:56Z **21/21**; **O8 DONE 03:59:58Z webkit1=0 webkit2=0
  chromium=0**, phase-gate kiem=8 hold=0 mid-window=0. Cross-check T8: O8 DONE 04:19:58Z webkit1=0 webkit2=0 chromium=0 (gate poll=1
  postboot=1 cùng poll-PASS f219) — **FULL PASS cả hai lane**; chuỗi O8 thuộc
  T8/parent phán.
  Bundle dist MỚI `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` (đổi từ
  DkcwVePQ đợt 288, mtime 02:39Z); preview.tsx md5 `412344ed` không đổi.
- **STALE: GIỮ 32** (02:37:37Z trước marker: ACQ 1.685/REL 1.653/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282`
  06:53:48Z port 5560; ACQ/REL cùng +7 so với 288). Prune-150: **1 xóa**
  (`cooldown-t8-round242` mtime 06/12 04:10:22Z; python = find; bounds
  06/12 02:35:51 → 06/12 05:35:51; queue 108 → 107; overdue >168h 36).
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0 +
  waiter-glob 21/0/0 trước marker; bootcheck-waiter lần 1 bị marker cắt
  11/0/4 — chạy lại sau GO **16/0/0**; xem §5.3).
- **DECODE-289: marker 02:45:42Z, GO 03:47:33Z** (resume sau reboot giữa đợt).
  T56: mọi ghi trước marker hoặc sau GO, trừ tự báo §7. **Ứng viên caveat/F
  của T56: 1** (ghi kit 03:47:58Z trong cửa W1, §7; số F do T4/T10/parent quyết).

## §2. POSTBOOT
### §2.1. Boot #285 — FAIL/STALL FINAL (chết 02:34:52Z)
- btime 1797118467 = 23:34:27Z 12/12; boot_id `2111f9e5-5dac-460f-86ab-2495887b8207`;
  sống 10.825 s; kernel GIỮ. Gen 51 spawn 23:38:35Z init dpkg 2/cache 56/lists
  3/gst_sys 0; REPLAY_DONE 00:40:04Z dpkg 1.750/gst_sys 120/cache 180/lists 37,
  poll0 exit=1 (chỉ thiếu `gstreamer1.0-plugins-bad`), không OBSERVE-ONLY/PASS;
  149 poll ghi được, đứng yên 1.750/120, poll cuối 01:25:42Z không END; đuôi mù
  4.150 s tới giờ chết. Selfcheck 00:20:40Z (T56-288): lib 6/6, gst plugin 33.
  Khớp T5-289 Replay #285 FAIL/KHÔNG FULL FINAL-trên-quan-sát.
- Verdict: **FAIL/STALL FINAL** (trên quan sát; đuôi mù ghi rõ).
  `round289-t56/POSTBOOT_FINAL-2111f9e5-T56-289.txt` 764 B / `892584be`.
### §2.2. Boot #286 khả năng (7af61380) — KHÔNG PASS FINAL-trên-quan-sát
- btime 1797129292 = 02:34:52Z; boot_id `7af61380-9d95-448a-a6ae-2663c1148d9c`;
  chết 03:25:31Z reboot giữa đợt, sống 3.039 s; kernel GIỮ. Gen 52 spawn
  02:37:22Z init dpkg 340/md5 `ccfbeebb`/cache 180/lists 39/gst_sys 32, apt
  pid 4375; 10 poll ghi được: dpkg 340→508→548→775→1.140→1.238→1.343→1.423,
  gst_sys 32→107→269 (từ 02:40:25Z); poll cuối ghi được 02:41:56Z
  dpkg 1.423/gst_sys 269/cache 180/lists 39; sau đó log bị nuốt trong cửa
  DECODE (marker 02:45:42Z) — không REPLAY_DONE/poll0/OBSERVE-ONLY ghi được.
- Verdict: **KHÔNG PASS FINAL-trên-quan-sát, không STALL** (replay đang tiến
  triển nhanh, không đứng yên; đuôi mù 2.615 s có thể chứa lúc hoàn tất nhưng
  không bằng chứng poll0 — không claim PASS).
  `round289-t56/POSTBOOT_FINAL-7af61380-T56-289.txt` 857 B / `d95dc1f9`.
### §2.3. Boot #287 khả năng (f2190a67, hiện tại) — PASS/OBSERVE-ONLY
- btime 1797132331 = 03:25:31Z; boot_id `f2190a67-2e7b-4a26-a46e-33a72198d70c`;
  kernel GIỮ. Gen 53 spawn 03:26:39Z; log bị nuốt 97 dòng trong DECODE resume
  + W1; REPLAY_DONE 03:51:46Z dpkg 1.569/gst_sys 269/cache 180/lists 37,
  postboot poll0 exit=0 (03:51:48Z, PASS wrapper/libs/GST isomp4+libav/apt đủ
  13 package, `t5-postboot-poll0-f2190a67.log`), OBSERVE-ONLY 03:51:48Z
  (monitor-only, không ghi cờ). Selfcheck 03:51:37Z: lib 6/6, plugin dir 269,
  gst-inspect 1.624, dpkg.log 1.569, cache 180, lists 37, Balloon 5.065.908 kB;
  gst-plugin-scanner VANG (ghi rõ). Boot còn sống — FINAL thuộc T56-290.
### §2.4. Boot cũ — giữ nguyên
- #284 FAIL/STALL FINAL, #283 PASS FINAL, #282 FAIL/STALL FINAL,
  #281 FAIL/STALL FINAL, #280/#279/#278 PASS FINAL, #277/#276/#275 KHÔNG PASS
  FINAL, #274/#273/#272/#271 PASS FINAL, #270 FAIL/STALL FINAL, #269 PASS
  FINAL, #268 KHÔNG PASS FINAL, #267 FAIL/STALL FINAL (aggregate 288 §14.2 (g)
  + §12). Không phán lại.

## §3. WATCHER
- **Gen 51** (pid 7305, #285): poll cuối 01:25:42Z, không END — dừng giữa đời
  boot, chết theo reboot khả năng #105 02:34:52Z.
- **Gen 52** (pid 4838, spawn 02:37:22Z trên #286 khả năng, gate PASS): START
  init_lines=340 cache=180 lists=39 gst_sys=32; 10 poll ghi được tới
  02:41:56Z; chết theo reboot giữa đợt 03:25:31Z. Log `replay-watch-289.log`.
- **Gen 53** (pid 2120, spawn 03:26:39Z trên #287 khả năng, gate PASS):
  97 dòng nuốt trong DECODE+W1; REPLAY_DONE + poll0 exit=0 + OBSERVE-ONLY
  03:51:46–48Z; đang chạy; END 05:35:51Z. Log `replay-watch-289-gen53.log`.
- Khoảng không-watcher (poll ghi được): gen51→52 **1h11m40s** (4.300 s);
  gen52→53 spawn 44m43s, log ghi được 02:41:56Z → 03:51:46Z.

## §4. KIT round289-t56
- Copy scripts từ round288-t56 (chỉ scripts .sh/.py/.mjs); re-baseline
  EXPECT_BOOT #286 khả năng + btime 1797129292 ở o8-driver + run-webkit/
  chromium/5pha, sau reboot giữa đợt re-baseline lại #287 khả năng
  f2190a67/1797132331 (03:47:58Z — trong cửa W1, tự báo §7); giờ mở 02:35:51,
  FREEZE 04:35:51, hạn cứng 05:35:51 13/12. Gate-check/phase-gate/marker-gate/
  wait-gate/watcher W1_PATHS bổ sung round289 bên cạnh round288 + lịch sử;
  o8-driver glob POSTBOOT bổ sung round289-t56/t5 ở CẢ HAI danh sách đồng nhất
  (o8gate-glob 9/0 ngay lần đầu); đường summary harness bổ sung round289-t8
  (attempt1 + smoke) giữ round288-t8; header watcher gen 52 (gen 53 sau
  reboot); waiter deadline 05:35; lock O8 t56-round289, TMP8 /tmp/t56-289-run.
  Bounds prune-150: OPEN 13/12 02:35:51, CLOSE 13/12 05:35:51,
  LO/HI 06/12 02:35:51 / 06/12 05:35:51 + find-strings khớp, assert qua
  (lần chạy đầu assert LO/HI cũ FAIL — sửa rồi chạy lại, STALE không đổi).
  bash -n + py_compile OK. Kit dựng ~02:37Z, trước marker 02:45:42Z.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check T56 — FULL PASS
- Bundle: `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** (đổi từ
  DkcwVePQ 1.863.593 B đợt 288); preview.tsx `412344ed` không đổi.
- T56: driver launch 03:52:24Z (BOOT-CHECK-OK f2190a67, sau W1 đóng), lock
  acquire 03:52:25Z, O8-GATE poll=1 postboot=1 (poll-PASS (iii)
  `t5-postboot-poll0-f2190a67.log`) gst_so=269 gst_deb=269 inspect=1.624
  dpkg=1.569, O8-GATE-PASS 03:52:27Z; WebKit attempt1 exit=0 03:55:33Z
  21/21/0/0, attempt2 exit=0 03:58:16Z 21/21/0/0, Chromium exit=0 03:59:56Z
  21/21/0/0; **O8 DONE 03:59:58Z webkit1=0 webkit2=0 chromium=0**;
  phase-gate kiem=8 hold=0 mid-window=0. **T56 claim FULL PASS**; chuỗi O8
  thuộc T8/parent phán (cross-check §9).
### §5.2. Harness 5 pha — không chạy lại
- T8 harness trên f2190a67: ALL DONE 04:14:23Z `webkit: 84l10=0 85m4=0
  86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0` (summary T8; chi tiết thuộc T8).
  T8 O8 driver: gate poll=1 postboot=1 04:16:01Z, **O8 DONE 04:19:58Z
  webkit1=0 webkit2=0 chromium=0** — khớp T56 FULL PASS.
### §5.3. Suites — 75/0/0 (bootcheck chạy lại sau GO)
- fail-loud **29/0/0** (02:37:48Z, trước marker); o8gate-glob **9/0**
  (02:37:56Z, hai danh sách đồng nhất ngay lần đầu); waiter-glob **21/0/0**
  (02:38:08–02:42:10Z, boot test=7af61380); bootcheck-waiter lần 1
  **11/0/4** (marker DECODE lên 02:43:11Z giữa suite, MARKER-HOLD — chỉ
  stdout /tmp); bootcheck-waiter chạy lại sau GO **16/0/0**
  (04:01:29–04:02:36Z). Tổng **75/0/0**. Stdout suites ra /tmp/t56-289-run/.

## §6. STALE / PRUNE-150
- 02:37:37Z (trước marker): ACQ 1.685/REL 1.653/orphans 32, possible-running 0,
  newest orphan t56-round282 06:53:48Z port 5560 → **STALE thật 32 GIỮ**.
- Prune-150: bounds OK (06/12 02:35:51 → 06/12 05:35:51); queue 108 → 107;
  candidates 1 = `cooldown-t8-round242` (python = find); overdue 36; DELETED 1.

## §7. DECODE-289 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker 02:45:42Z, long OK 02:51:27Z, normal-a OK 03:26:01Z,
  reboot 03:25:31Z giữa cửa (driver chết, marker hidden còn), RESUME
  03:31:16Z marker /tmp đặt lại, b 03:36:23Z, c 03:41:59Z, d 03:47:33Z,
  GO **03:47:33Z** (driver-289.log).
- T56: mọi ghi trước marker 02:45:42Z hoặc sau GO 03:47:33Z; watcher gen 52
  log bị nuốt từ sau 02:41:56Z, gen 53 nuốt 97 dòng DECODE+W1.
  **Tự báo ứng viên caveat/F (1):** 03:47:58Z T56 sed re-baseline EXPECT_BOOT
  trong 4 file kit (o8-driver/run-webkit/run-webkit-5pha/run-chromium)
  trong cửa W1 attempt1 (mở 03:47:37Z ở round289-t4/W1-ACTIVE, đóng
  ~03:51:1xZ) — gate-check của lệnh chỉ kiểm /tmp/W1-ACTIVE (vắng) nên
  không chặn; ghi vào kit hidden_files, không vào repo-1. Số F do T4/parent
  quyết; bài học: gate-check phải kiểm cả round289-t4/W1-ACTIVE.
- W1 attempt1 03:47:37Z → ~03:51:1xZ; các attempt sau (nếu có) mtime
  LIMITS/.done/paths đối chiếu marker thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#105 (khả năng): #285 → #286, 02:34:52Z 13/12** (59 s trước đợt mở;
  #285 sống 10.825 s; boot_id 7af61380…; kernel giữ; giết watcher gen 51 vốn
  dừng từ 01:25:42Z). Nhịp #104→#105: 3h00m25s. Nguyên nhân chưa xác minh.
- **#106 (khả năng): #286 → #287, 03:25:31Z 13/12 GIỮA ĐỢT** (trong cửa
  DECODE, sau normal-a; #286 sống 3.039 s; boot_id f2190a67…; kernel giữ;
  giết watcher gen 52 + DECODE driver, P3 resume b/c/d trên boot mới).
  Nhịp #105→#106: 50m39s. Nguyên nhân chưa xác minh.
  POSTBOOT: #285 FAIL/STALL FINAL; #286 KHÔNG PASS FINAL-trên-quan-sát;
  #287 PASS/OBSERVE-ONLY (1.569/269, poll0 exit=0).

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **8/12 lane còn lại đã nộp đủ cờ** (P1/P3/T01/T1/T2/T4/T5/T7; T9 LIMITS chưa
  .done; P2/P4/T8 chưa thấy cờ lúc chốt). T5-289 Replay #285 FAIL khớp §2.1
  từng số. T4-289 xác nhận cửa W1 [03:47:37Z, ~03:51:25Z], 4 file kit T56
  03:47:58Z trong cửa, đề xuất vi phạm W1 chuỗi 1 → 0 (parent quyết).
  O8 cross-check: T8 O8 DONE 04:19:58Z webkit1=0 webkit2=0 chromium=0 —
  **FULL PASS cả hai lane**, khớp gate postboot=1 f219.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-2111f9e5 (764 B/`892584be`) +
  POSTBOOT_FINAL-7af61380 (857 B/`d95dc1f9`) trong `round289-t56/`.
- `replay-watch-289.log` gen 52 (10 poll, 340→1.423/269); `replay-watch-289-gen53.log`
  (REPLAY_DONE/poll0 exit=0/OBSERVE-ONLY 03:51:46–48Z, 97 dòng skipped);
  selfcheck-f2190a67 lib 6/6 plugin 269; `t5-postboot-poll0-f2190a67.log` PASS.
- O8: gate poll=1 PASS 03:52:27Z; webkit1/2 + chromium 21/21 exit=0;
  O8 DONE 03:59:58Z; `o8-289t56.log` + `o8-lock.log` trong kit.
- STALE/prune: prune-candidates/deleted/time (queue 108 → 107, 1 xóa
  cooldown-t8-round242); stale289-check.txt (32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (stdout /tmp/t56-289-run/).
- Bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx `412344ed`.

## §11. SỐ NỘP
- Nộp trước FREEZE 04:35Z. POSTBOOT #285 FAIL/STALL FINAL (149 poll, đứng yên
  1.750/120, mù 4.150 s); #286 khả năng KHÔNG PASS FINAL-trên-quan-sát
  (10 poll leo 340→1.423/269, mù 2.615 s, reboot giữa đợt); #287 khả năng
  PASS/OBSERVE-ONLY (1.569/269, poll0 exit=0).
- Watcher gen 51 dừng giữa đời #285; gen 52 chết theo reboot giữa đợt;
  gen 53 đang chạy trên f2190a67; khoảng không-watcher gen51→52 1h11m40s.
- O8 cross-check FULL PASS cả hai lane (T56 O8 DONE 03:59:58Z 21/21×3;
  T8 O8 DONE 04:19:58Z webkit1/2/chromium=0) — chuỗi thuộc T8/parent.
- STALE GIỮ 32; prune-150 1 xóa queue 108 → 107. Suites 75/0/0.
  DECODE GO 03:47:33Z (resume sau reboot); T56 tự báo 1 ứng viên caveat/F
  (ghi kit trong W1 03:47:58Z, §7).
- 3 cờ: (1) `docs/PHASE9_ROUND289_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round289-t56.txt`.
