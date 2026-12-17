# PHASE9_ROUND288_T56_LIMITS.md — T56 đợt 288: POSTBOOT / watcher / STALE / O8 / suites

Đợt 288 mở 23:35:51Z 12/12/2026 (06:35:51 +07 13/12); FREEZE 01:35Z; hạn cứng 02:35Z 13/12.
Neo đợt 287: aggregate §14.2 (g) POSTBOOT #282 FAIL/STALL FINAL, #283 PASS FINAL,
#284 CHƯA PASS/replay dở dang (dpkg 419/gst_sys 2, poll0 exit=1), STALE GIỮ 32;
(m) O8 KHÔNG FULL PASS cả hai lane, GIỮ 0; (q) parent-287 = 107, giao T56-288:
POSTBOOT #284 FINAL/STALL + watcher gen 51 + O8 cross-check trọn + STALE.
Boot mở đợt: btime 23:34:27Z 12/12 (84 s trước đợt mở), boot_id
`2111f9e5-5dac-460f-86ab-2495887b8207`, kernel 7.0.0-56-generic GIỮ — khả năng
#285/reboot #104 (#284 chết), parent phán số. Tự xác minh trực tiếp.
DECODE-288 (P3 driver-288.log): marker 23:44:55Z, GO **00:14:59Z** 13/12 (5/5 att1).
W1: KHÔNG MỞ tính tới lúc chốt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock,
không binary trong batch. Mọi lần ghi của T56 đều có gate-check
`{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` cùng lệnh;
suite chỉ launch trước marker hoặc sau DECODE GO; stdout suite ra /tmp.

## §1. TÓM TẮT
- **POSTBOOT: #284 = FAIL/STALL FINAL** (chết 23:34:27Z, sống 7.502 s; gen 50
  99 poll ghi được, đứng yên dpkg 419/gst_sys 2/cache 56/lists 28 từ 21:41:44Z,
  REPLAY_DONE sớm + poll0 exit=1, không OBSERVE-ONLY/PASS; poll cuối 22:19:53Z,
  không END, đuôi mù 4.474 s tới giờ chết);
  **#285 (hiện tại) = CHƯA PASS / replay thiếu** (gen 51 spawn 23:38:35Z init
  dpkg 2/cache 56/lists 3/gst_sys 0; replay cài dần trong cửa DECODE, REPLAY_DONE
  00:40:04Z ở dpkg 1.750/gst_sys 120/cache 180/lists 37, poll0 exit=1 — chỉ thiếu
  `gstreamer1.0-plugins-bad`; apt rỗng, dpkg đứng 1.750 từ 00:40Z tới lúc chốt;
  selfcheck 00:20:40Z lib 6/6, gst plugin hệ thống 33 lúc đó, dpkg 709).
  Boot cũ giữ nguyên (§2.3).
- **Watcher: gen 50** poll cuối 22:19:53Z trên #284 (không END, dừng giữa đời
  boot — trước cả FREEZE 287); **gen 51** (pid 7305, spawn 23:38:35Z trên #285,
  gate PASS) đang chạy, END 02:35:51Z; 66 dòng log bị nuốt trong cửa DECODE
  (W1-SKIP-SUMMARY 00:15:18Z). Khoảng không-watcher (poll ghi được):
  gen 50 → gen 51: 22:19:53Z → 23:38:35Z = **1h18m42s** (4.722 s).
- **O8 cross-check: NOT RUN cả hai lane — gate không qua (không phải FAIL sản
  phẩm, không FULL PASS).** T8: harness 4/5 (webkit 84l10=1 E4 FAIL, còn lại 0,
  ALL DONE 00:31:00Z), O8-GATE poll 25 lần 00:31:15–00:55:23Z postboot=0, T8 dừng
  driver 00:55:52Z. T56: driver launch 00:33:23Z, chờ lock 5560 (T8 giữ) tới
  00:55:53Z, O8-GATE poll=1..11 (00:55:53–01:05:55Z) đều
  `postboot=0 (none) gst_so=269 gst_deb=269 inspect=1315 dpkg=1750`; T56 chủ động
  dừng driver 01:06:44Z (SIGTERM, lock nhả) để nộp trước FREEZE thay vì poll đủ
  45 phút tới ~01:40Z — ghi rõ là cắt poll, không mạo nhận gate-fail tự nhiên,
  không tự áp thay-thế mở rộng. Hai đường qua gate đều đóng: POSTBOOT #285 chưa
  PASS (thiếu plugins-bad, gst hệ thống 120) + thay-thế-chuẩn F-245-T8-1 đòi
  harness 5/5 (webkit 84l10=1). Chuẩn/chuỗi O8 thuộc T8/parent phán (T8 đề xuất
  GIỮ 0); T56 không claim PASS/FAIL O8.
  Bundle dist MỚI `index-DkcwVePQ.js` 1.863.593 B / md5 `fded71f6` (đổi từ
  CsOB1g06 đợt 287, mtime 23:39Z); preview.tsx md5 `412344ed` không đổi.
- **STALE: GIỮ 32** (23:38:41Z trước marker: ACQ 1.678/REL 1.646/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282`
  06:53:48Z port 5560; ACQ/REL cùng +11 so với 287). Prune-150: **1 xóa**
  (`cooldown-t8-round241` mtime 06/12 00:53:12Z; python = find; bounds
  05/12 23:35:51 → 06/12 02:35:51; queue 107 → 106; overdue >168h 36).
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0
  trước marker; waiter-glob lần 1 bị marker cắt W8c SKIP 20/0/1 — chạy lại sau
  GO **21/0/0**; bootcheck-waiter sau GO **16/0/0**; xem §5.3).
- **DECODE-288: marker 23:44:55Z, GO 00:14:59Z.** T56: mọi ghi trước marker
  hoặc sau GO; watcher gen 51 log bị nuốt trong cửa (66 dòng). **Ứng viên
  caveat/F của T56: 0** (số F do P3/T10/parent quyết).

## §2. POSTBOOT
### §2.1. Boot #284 — FAIL/STALL FINAL (chết 23:34:27Z)
- btime 1797110965 = 21:29:25Z; boot_id `2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938`;
  sống 7.502 s; kernel GIỮ. Gen 50 spawn 21:30:36Z init dpkg 2/cache 180/lists
  3/gst_sys 0; apt update treo tới ~21:38Z, cài nhanh, dừng hẳn dpkg
  419/gst_sys 2/cache 56/lists 28 từ 21:41:44Z; REPLAY_DONE sớm 21:41:44Z,
  poll0 exit=1 (thiếu isomp4/libav + 11 package WebKit/GST), không
  OBSERVE-ONLY/PASS; 99 poll ghi được, poll cuối 22:19:53Z không END; đuôi mù
  4.474 s tới giờ chết. Selfcheck 21:44:51Z (T56-287): lib 4/6, gst plugin 2.
- Verdict: **FAIL/STALL FINAL** (trên quan sát; đuôi mù ghi rõ).
  `round288-t56/POSTBOOT_FINAL-2e3fa8ba-T56-288.txt` 921 B / `77a87793`.
### §2.2. Boot #285 (hiện tại) — CHƯA PASS, replay thiếu 1 package
- btime 1797118467 = 23:34:27Z; boot_id `2111f9e5-5dac-460f-86ab-2495887b8207`;
  kernel GIỮ. Gen 51 spawn 23:38:35Z init dpkg 2/md5 `74ed8e1d`/cache 56/lists
  3/gst_sys 0, apt pid 833; poll ghi được trước marker đều dpkg 2/gst_sys 0;
  replay cài dần trong cửa DECODE (66 dòng skipped; dpkg 53 lúc 23:49Z, 709/gst
  33 lúc GO, 1.750/gst_sys 120 lúc 00:40Z); REPLAY_DONE 00:40:04Z dpkg
  1.750/gst_sys 120/cache 180/lists 37, poll0 exit=1 — PASS libs/GST
  isomp4+libav, FAIL apt chỉ `gstreamer1.0-plugins-bad` chưa cài
  (`t5-postboot-poll0-2111f9e5.log`); apt rỗng, dpkg đứng 1.750 tới lúc chốt
  (110 poll ghi được). Selfcheck 00:20:40Z: lib 6/6, gst plugin hệ thống 33,
  gst-inspect VANG lúc đó (sau đó inspect=1.315 ở O8-GATE), dpkg 709, cache
  136, lists 37, Balloon 3.385.992 kB. #285 còn sống — FINAL thuộc T56-289;
  repair thuộc T5/parent (monitor-only, không tự repair).
### §2.3. Boot cũ — giữ nguyên
- #283 PASS FINAL, #282 FAIL/STALL FINAL, #281 FAIL/STALL FINAL,
  #280/#279/#278 PASS FINAL, #277/#276/#275 KHÔNG PASS FINAL,
  #274/#273/#272/#271 PASS FINAL, #270 FAIL/STALL FINAL, #269 PASS FINAL,
  #268 KHÔNG PASS FINAL, #267 FAIL/STALL FINAL (aggregate 287 §14.2 (g)).
  Không phán lại.

## §3. WATCHER
- **Gen 50** (pid 1964, #284): poll cuối 22:19:53Z, không END — dừng giữa đời
  boot (trước FREEZE 287), chết theo reboot khả năng #104 23:34:27Z.
- **Gen 51** (pid 7305, spawn 23:38:35Z trên #285, gate PASS): START
  init_lines=2 cache=56 lists=3 gst_sys=0; W1-SKIP-SUMMARY 66 dòng trong cửa
  DECODE; REPLAY_DONE + poll0 exit=1 00:40:04Z; đang chạy; END 02:35:51Z.
  Log `round288-t56/replay-watch-288.log`.
- Khoảng không-watcher: gen50→51 **1h18m42s** (4.722 s).

## §4. KIT round288-t56
- Copy scripts từ round287-t56 (chỉ scripts .sh/.py/.mjs); re-baseline
  EXPECT_BOOT #285 + btime 1797118467 ở o8-driver + run-webkit/chromium/5pha;
  giờ mở 23:35:51 12/12, FREEZE 01:35:51, hạn cứng 02:35:51 13/12.
  Gate-check/phase-gate/marker-gate/wait-gate/watcher W1_PATHS bổ sung round288
  bên cạnh round287 + lịch sử; o8-driver glob POSTBOOT bổ sung round288-t56/t5
  ở CẢ HAI danh sách đồng nhất (o8gate-glob 9/0 ngay lần đầu); đường summary
  harness bổ sung round288-t8 (attempt1 + smoke) giữ round287-t8; header watcher
  gen 51; waiter deadline 02:35; lock O8 t56-round288, TMP8 /tmp/t56-288-run.
  Bounds prune-150: OPEN 12/12 23:35:51, CLOSE 13/12 02:35:51,
  LO/HI 05/12 23:35:51 / 06/12 02:35:51 + find-strings khớp, assert qua.
  bash -n + py_compile OK. Kit dựng ~23:38Z, trước marker 23:44:55Z;
  mọi sửa kit đều gate PASS trước ghi.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — NOT RUN cả hai lane (gate không qua)
- Bundle: `index-DkcwVePQ.js` **1.863.593 B / md5 `fded71f6`** (đổi từ
  CsOB1g06 1.863.532 B đợt 287); preview.tsx `412344ed` không đổi.
- T8: harness ALL DONE 00:31:00Z `webkit: 84l10=1 85m4=0 86n2=-1 ; chromium:
  84l10=0 85m4=0 86n2=0`; O8-GATE poll 25 lần postboot=0, dừng driver
  00:55:52Z — O8 NOT RUN (LIMITS T8 §6).
- T56: driver launch 00:33:23Z (BOOT-CHECK-OK #285), chờ lock 5560 tới
  00:55:53Z (wait 1.350 s), O8-GATE poll=1..11 (00:55:53–01:05:55Z) đều
  postboot=0, gst_so=269 (debroot), inspect=1.315, dpkg=1.750; dừng driver
  01:06:44Z SIGTERM, lock nhả (hold 651 s) — **O8 NOT RUN**, khớp T8 về
  nguyên nhân gate (POSTBOOT chưa PASS + harness không 5/5). Không attempt
  WebKit/Chromium nào chạy; không kết luận S1 crash còn/hết đợt này.
  **T56 không claim PASS/FAIL**; chuỗi O8 thuộc T8/parent phán.
### §5.2. Harness 5 pha — không chạy lại
- T8 harness trên #285: launch 00:15:33Z sau GO, ALL DONE 00:31:00Z, 4/5
  exit=0 (webkit 84l10 E4 FAIL). Exit code từng pha thuộc T8.
### §5.3. Suites — 75/0/0 (waiter chạy lại sau GO)
- fail-loud **29/0/0** (23:38:53Z, trước marker); o8gate-glob **9/0**
  (23:39:01Z, hai danh sách đồng nhất ngay lần đầu); waiter-glob lần 1
  **20/0/1** (marker lên giữa suite, W8c SKIP — suite chỉ ghi /tmp fake);
  bootcheck-waiter sau GO **16/0/0** (00:16:14Z); waiter-glob chạy lại sau GO
  **21/0/0** (00:20:21Z, boot test=2111f9e5). Tổng **75/0/0**.
  Stdout suites ra /tmp/t56-288-run/.

## §6. STALE / PRUNE-150
- 23:38:41Z (trước marker): ACQ 1.678/REL 1.646/orphans 32, possible-running 0,
  newest orphan t56-round282 06:53:48Z port 5560 → **STALE thật 32 GIỮ**.
- Prune-150: bounds OK (05/12 23:35:51 → 06/12 02:35:51); queue 107 → 106;
  candidates 1 = `cooldown-t8-round241` (python = find); overdue 36; DELETED 1.

## §7. DECODE-288 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: marker 23:44:55Z, long OK 23:50:07Z, a 23:56:44Z, b 00:01:48Z,
  c 00:07:54Z, d 00:14:59Z, GO **00:14:59Z** (driver-288.log).
- T56: mọi ghi đều trước marker 23:44:55Z hoặc sau GO 00:14:59Z; waiter lần 1
  xong sau marker nhưng chỉ ghi /tmp fake (W8c SKIP); watcher gen 51 log bị
  nuốt trong cửa (66 dòng). **Ứng viên tự báo: không có.**
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime
  LIMITS/.done/paths đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#104 (khả năng): #284 → #285, 23:34:27Z 12/12** (84 s trước đợt mở;
  #284 sống 7.502 s; boot_id 2111f9e5…; kernel giữ; giết watcher gen 50 vốn
  dừng từ 22:19:53Z). Nhịp #103→#104: 2h05m02s. Nguyên nhân chưa xác minh.
  Replay #284 FAIL/STALL FINAL; replay #285 thiếu plugins-bad ở dpkg 1.750.

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **11/12 lane còn lại đã nộp** (P1/P2/P3/P4/T01/T1/T2/T5/T7/T8/T9; còn T4
  chưa thấy cờ lúc chốt).
  T8 O8 NOT RUN + harness 4/5 khớp §5.1/§5.2; poll POSTBOOT FAIL plugins-bad
  của T56 được T8 trích khớp từng số. Chi tiết từng lane thuộc T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-2e3fa8ba (921 B/`77a87793`) trong `round288-t56/`.
- `replay-watch-288.log` gen 51 (REPLAY_DONE/poll0 exit=1 00:40:04Z trên #285,
  66 dòng skipped trong cửa DECODE); selfcheck-2111f9e5 lib 6/6 plugin 33;
  `t5-postboot-poll0-2111f9e5.log` FAIL apt plugins-bad.
- O8: T8 gate poll 25 + dừng 00:55:52Z; T56 gate poll 11 + dừng 01:06:44Z,
  cả hai NOT RUN; `o8-288t56.log` + `o8-lock.log` trong kit.
- STALE/prune: prune-candidates/deleted/time (queue 107 → 106, 1 xóa
  cooldown-t8-round241); stale288-check.txt (32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (stdout /tmp/t56-288-run/).
- Bundle DkcwVePQ 1.863.593 B/`fded71f6`; preview.tsx `412344ed`.

## §11. SỐ NỘP
- Nộp trước FREEZE 01:35Z. POSTBOOT #284 FAIL/STALL FINAL (99 poll, đứng yên
  419/2, mù 4.474 s); #285 CHƯA PASS/replay thiếu plugins-bad (dpkg 1.750/
  gst_sys 120, poll0 exit=1).
- Watcher gen 50 dừng giữa đời #284; gen 51 đang chạy trên #285;
  khoảng không-watcher 1h18m42s.
- O8 cross-check NOT RUN cả hai lane (gate postboot=0; T8 poll 25, T56 poll 11,
  cả hai chủ động dừng driver để kịp FREEZE) — không claim PASS/FAIL.
- STALE GIỮ 32; prune-150 1 xóa queue 107 → 106. Suites 75/0/0.
  DECODE GO 00:14:59Z; T56 0 ứng viên caveat/F. W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND288_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round288-t56.txt`.
