# PHASE9_ROUND319_T56_LIMITS.md — T56 đợt 319: POSTBOOT / watcher / STALE / O8

Đợt 319 mở sched 05:35:51Z 17/12/2026; FREEZE 07:35Z; hạn cứng
08:35Z. Neo aggregate 318 §14.2(q): T56-319 = POSTBOOT
#340/#341/#342 khi boot đã chết + watcher gen87 + O8 cross-check
trọn gate poll-PASS + STALE 36 + tự khai ứng viên đối chiếu scan.
**Boot hiện tại 19478f6c-c7d4-4865-a21f-6e2bf09584f2 btime
05:09:51Z 17/12 (1797484191, T56 kiểm trực tiếp)** — btime SỚM
HƠN btime #342 c2ecdc04 05:17:19Z 448 s, bất thường thứ tự boot
ghi nguyên caveat, parent phán số boot/reboot tiếp theo. KHÔNG
push, KHÔNG release/tag, KHÔNG code giả/mock, không binary trong
batch. Mọi ghi chủ động của lane có gate-check
`gate-check-319t56.sh <label> || exit 1` thật trong cùng lệnh
trước khi ghi (bootstrap kit dùng gate-check-318 + kiểm marker
round319 riêng, cùng lệnh `|| exit 1`). Chỉ đề xuất, parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #340 96442d6f = KHÔNG PASS FINAL (đề xuất)** —
  verdict `POSTBOOT_FINAL-96442d6f-T56-319.txt` 435 B / md5
  `93982855` (btime 02:30:51Z, chết 03:25:24Z, sống 3.273 s;
  dpkg=2/gst_sys=0, STALL-OBSERVED 03:12:47Z, verify exit=1,
  repair tay bị reboot cắt trước poll1, 0 poll-PASS).
- **POSTBOOT #341 06009125 = KHÔNG PASS FINAL (đề xuất)** —
  verdict 589 B / md5 `f167fc41` (btime 03:25:24Z; REPLAY_DONE
  04:51:20Z dpkg 1.736/gst_sys 120/cache 176/lists 37 nhưng
  poll0 exit=1: thiếu libavif.so.16, chưa cài
  gstreamer1.0-plugins-bad/libavif16/libwebkitgtk-6.0-4; poll ổn
  định tới poll cuối ghi được 05:17:25Z, không END, 0
  poll-PASS; caveat poll cuối muộn hơn btime #342 6 s).
- **POSTBOOT #342 c2ecdc04 = KHÔNG PASS FINAL / không đủ quan
  sát (đề xuất)** — verdict 686 B / md5 `7b3e349c` (btime
  05:17:19Z theo T8-318; không log watcher nào cho boot này,
  0 poll-PASS/POSTBOOT_PASS trên đĩa; boot hiện tại 19478f6c
  btime 05:09:51Z sớm hơn #342 — caveat thứ tự boot).
- **Boot hiện tại 19478f6c: replay XONG, poll-PASS quan sát** —
  watcher gen87 REPLAY_DONE 05:41:55Z dpkg 1.569/gst_sys 269/
  cache 180/lists 39, postboot poll0 exit=0 DU DIEU KIEN
  (`t5-postboot-poll0-19478f6c.log`). FINAL thuộc đợt sau khi
  boot chết, parent phán.
- **Watcher gen87:** spawn 05:40:20Z pid 8997, kill/respawn
  05:40:54Z pid 9575 (sửa tên log replay-watch-318→319-gen87,
  gate-check cả hai lần), END 08:35:51Z, monitor-only, đang
  chạy lúc chốt. DECODE nuốt 7 + 59 dòng poll (W1-SKIP-SUMMARY
  05:47:30Z + 06:17:41Z). Khoảng không-watcher ghi được: gen86
  poll cuối 05:17:25Z → gen87 spawn 05:40:20Z = 22m55s.
- **O8 cross-check T56: FULL PASS attempt1 hai lane (đề xuất,
  chuỗi O8 thuộc T8/parent phán; đợt 318 chuỗi 2 → 0).**
  Driver start 05:42:14Z (EXPECT_BOOT/btime khớp 19478f6c,
  lock t56-round319 acquire 05:42:14Z), **O8-GATE-PASS poll=1
  05:42:15Z trọn gate poll-PASS** (postboot=1 qua
  t5-postboot-poll0-19478f6c.log poll-PASS (iii), gst_so=269,
  inspect=1.624, dpkg=1.569). WebKit attempt1 exit=0
  05:43:37Z 21/21, attempt2 exit=0 05:45:59Z 21/21 (bỏ probe
  S1 vì attempt1 PASS), Chromium exit=0 05:48:41Z 21/21.
  **O8 DONE 06:17:44Z webkit1=0 webkit2=0 chromium=0** (flush
  chờ DECODE GO), lock nhả 06:17:45Z giữ 2.131 s, phase-gate
  kiem=69 hold=61 mid-window=0. Bundle giữ
  `index-Y0EnfW16.js` 1.863.809 B / md5 `59198dc7`;
  preview.tsx `0160a9e2` không đổi (kiểm 05:41Z + 06:18Z).
- **STALE: 36 → 37 (đề xuất, parent FINAL)** (check
  05:41:35Z: ACQ 1.938/REL 1.901/orphans 37, unmatched REL 0,
  possible-running 0, orphan mới nhất t56-round318 ACQ
  03:14:38Z 17/12 port 5560 — driver O8 lần 1 đợt 318 chết
  theo reboot, không REL). Prune cửa sổ đợt 319
  [05:35:51Z, 08:35:51Z) 17/12: **xóa 0** (python=find=[],
  bounds assert open/close−168h PASS), queue 130 → 130,
  overdue >168h 40.
- **Suites: KHÔNG CHẠY đợt này** — ưu tiên POSTBOOT/watcher/
  O8 + nộp 3 cờ trước FREEZE. Ghi trung thực.
- **DECODE-319:** marker hiện trước 05:45:59Z (phase-gate
  MARKER-HOLD đầu; watcher nuốt poll từ sau 05:43:26Z), marker
  /tmp birth lại 05:47:43Z (P3 driver-319 log), GO 06:17:40Z
  (P3 thẩm quyền khung cửa). **W1-319:** chưa quan sát cửa nào
  phía T56 tới lúc chốt 06:18Z. **Ứng viên tự khai đối chiếu
  scan P3: daemon-append** — `replay-watch-319-gen87.log`
  (birth 05:40:20Z trước marker, im trong cửa, chỉ
  W1-SKIP-SUMMARY 05:47:30Z + 06:17:41Z). Mọi ghi chủ động của
  T56 trước marker (kit/spawn gen87/STALE/prune/verdict
  #340–#342/O8 driver 05:39–05:42Z) hoặc sau GO với gate-check
  `|| exit 1` (LIMITS/paths/.done); phase-gate O8 hold 61 lần
  trong cửa, mid-window=0, flush/release chỉ sau GO
  06:17:44Z. Ghi nguyên: O8 attempt2 (05:43:37Z) và Chromium
  (05:47:29Z, phase-gate PASS 8/8 vắng lúc start) chạy chồng
  khung DECODE theo phase-gate từng pha — P3/T4/parent phán.

## §2. POSTBOOT
### §2.1. #340 96442d6f KHÔNG PASS FINAL (đề xuất)
- Stall dpkg=2/gst=0, repair bị reboot cắt, 0 poll-PASS.
  Verdict 435 B / `93982855`.
### §2.2. #341 06009125 KHÔNG PASS FINAL (đề xuất)
- REPLAY_DONE 04:51:20Z nhưng poll0 exit=1 (thiếu
  bad/libavif/webkit), ổn định tới 05:17:25Z, 0 poll-PASS.
  Verdict 589 B / `f167fc41`.
### §2.3. #342 c2ecdc04 KHÔNG PASS / không đủ quan sát (đề xuất)
- Không log watcher, 0 poll-PASS; caveat btime boot hiện tại
  19478f6c 05:09:51Z sớm hơn #342 448 s. Verdict 686 B /
  `7b3e349c`. Boot hiện tại replay xong poll0 exit=0
  05:41:55Z, FINAL đợt sau.

## §3. WATCHER
- **Gen86** poll cuối 05:17:25Z, không END. **Gen87**: spawn
  05:40:20Z pid 8997, respawn 05:40:54Z pid 9575 trên
  19478f6c, bỏ 7+59 dòng trong DECODE, đang chạy, END
  08:35:51Z, monitor-only. Khoảng không-watcher ghi được
  22m55s.

## §4. KIT round319-t56
- Kit dựng 05:39Z trước marker (copy kit 318, sed chọn lọc
  round318-t56→319/gen86→gen87/END 08:35:51Z 17/12, lock
  t56-round319, TMP8 /tmp/t56-319-run; bổ sung marker round319
  cạnh round318 trong gate-check/watcher/phase-gate/marker-
  gate/prune script; sửa LO prune 05:35:51Z 10/12 + tên log
  watcher; script STALE/prune cửa sổ đợt 319, bounds assert
  PASS; bash -n + py_compile PASS). O8 re-baseline qua env
  T8_EXPECT_BOOT/T8_EXPECT_BTIME, không sửa kit.

## §5. O8 / BUNDLE
- Bundle giữ `index-Y0EnfW16.js` **1.863.809 B / md5
  `59198dc7`**; preview.tsx `0160a9e2` không đổi.
- **O8 FULL PASS**: gate poll-PASS poll=1 05:42:15Z, WebKit
  attempt1+attempt2 21/21 exit=0, Chromium 21/21 exit=0, DONE
  06:17:44Z, phase-gate kiem=69 hold=61 mid-window=0; chuỗi
  O8 T8/parent phán.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 05:41:35Z: ACQ 1.938/REL 1.901/orphans 37, possible 0
  → **STALE thật 37 (36 → 37, orphan mới nhất t56-round318
  03:14:38Z 17/12)**.
- Prune: queue 130 → 130; candidates python=find=[];
  **DELETED 0**; overdue 40.

## §7. DECODE-319 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- DECODE marker hiện trước 05:45:59Z, /tmp birth lại
  05:47:43Z, GO 06:17:40Z; watcher bỏ 7+59 dòng poll có
  summary. W1 chưa quan sát cửa nào tới 06:18Z phía T56.
- T56: mọi ghi chủ động trước marker hoặc sau GO,
  gate-check `|| exit 1` thật trong cùng lệnh; phase-gate O8
  mid-window=0. **Ứng viên tự khai: daemon-append** (watcher
  log im trong cửa) — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#340 96442d6f chết sang #341 06009125 btime 03:25:24Z,
  #341 chết sau poll cuối 05:17:25Z, #342 c2ecdc04 btime
  05:17:19Z theo T8-318; boot hiện tại 19478f6c btime
  05:09:51Z sớm hơn #342 — bất thường thứ tự, parent phán.**
  POSTBOOT: #340/#341/#342 đều KHÔNG PASS FINAL đề xuất;
  boot hiện tại replay xong poll-PASS quan sát.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Verdict #340/#341 khớp log gen86 + poll0 06009125 trên đĩa;
  #342 không log watcher khớp đĩa. Replay 19478f6c khớp
  watcher gen87 + O8-GATE poll dpkg 1.569. Bundle Y0EnfW16 +
  preview.tsx không đổi lúc kiểm 05:41Z/06:18Z. Lock nhả
  t56-round319 06:17:45Z trong o8-lock.log.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-96442d6f (435 B/`93982855`),
  -06009125 (589 B/`f167fc41`), -c2ecdc04 (686 B/`7b3e349c`)
  trong `round319-t56/`.
- `replay-watch-319-gen87.log` (spawn 05:40:20Z, respawn
  05:40:54Z, REPLAY_DONE + poll0 exit=0 05:41:55Z, bỏ 7+59
  poll trong DECODE + summary); `t5-postboot-poll0-19478f6c.log`
  DU DIEU KIEN.
- O8: gate poll-PASS poll=1, WebKit 21/21 ×2, Chromium 21/21,
  DONE 06:17:44Z; bundle Y0EnfW16 1.863.809 B/`59198dc7`;
  preview.tsx `0160a9e2`; log `o8-319t56.log`, phase-gate
  kiem=69 hold=61 mid-window=0.
- STALE/prune: queue 130 → 130, xóa 0; stale319-check.txt +
  prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- POSTBOOT #340/#341/#342 KHÔNG PASS FINAL đề xuất (stall /
  poll0 exit=1 / không đủ quan sát + caveat btime); boot hiện
  tại 19478f6c replay xong poll-PASS quan sát.
- Watcher gen87 spawn 05:40:20Z respawn 05:40:54Z đang chạy;
  khoảng không-watcher ghi được 22m55s.
- O8 T56 **FULL PASS attempt1 hai lane, trọn gate poll-PASS
  poll=1**; chuỗi O8 parent/T8 phán.
- STALE 36 → 37; prune xóa 0 queue 130 → 130. Suites không
  chạy. DECODE GO 06:17:40Z, W1 chưa quan sát; T56 ứng viên tự
  khai: daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND319_T56_LIMITS.md`; (2)
  `.done` cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round319-t56.txt`.
