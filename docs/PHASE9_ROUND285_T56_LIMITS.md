# PHASE9_ROUND285_T56_LIMITS.md — T56 đợt 285: POSTBOOT / watcher / STALE / O8 / suites

Đợt 285 mở 14:35:51Z 12/12/2026 (21:35:51 +07); FREEZE ~16:35:51Z; hạn cứng 17:35:51Z.
Neo đợt 284: aggregate §14.2 (g) POSTBOOT #278 PASS FINAL, #279 PASS QUAN SÁT, STALE GIỮ 32;
(m) O8 FULL PASS cả hai lane, chuỗi 20 → 21; (q) parent-284 = 101, giao T56-285:
POSTBOOT #279 FINAL + watcher gen 46 + O8 cross-check trọn + STALE.
Đã đọc LIMITS T56-284 + aggregate §14.2 (g)/(m)/(q).
Boot đổi hai lần: 14:35:07Z boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f` btime 1797086107
(khả năng #280/reboot #99, #279 chết); rồi 15:36:29Z boot_id
`8f7fdd54-5585-4ae5-a80b-2292bd30a20b` btime 1797089789 (khả năng #281/reboot #100, #280 chết
giữa đợt, sau GO). Kernel 7.0.0-56-generic GIỮ cả hai. Tự xác minh trực tiếp; parent phán số.
DECODE-285 (P3): marker 14:43:35Z, driver 14:46:51Z, GO **15:18:20Z** (5/5 OK att1).
W1: KHÔNG MỞ tính tới lúc chốt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock,
không binary trong batch. Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự
cùng lệnh; suite/O8 stdout ra /tmp, không ghi log vào cây khi marker lên.

## §1. TÓM TẮT
- **POSTBOOT: #279 = PASS FINAL** (chết 14:35:07Z, sống 10.898 s; gen 45 REPLAY_DONE +
  poll0 exit=0 11:42:21–23Z, 107 poll dpkg 1.569/gst 269 tới poll cuối ghi được
  13:19:30Z, đuôi mù 4.537 s do lan dừng giữa đời boot lần thứ bảy (T5-285) — PASS đã
  chứng minh trước đó; khớp T5-285 Replay #279 FULL FINAL-trên-quan-sát);
  **#280 = PASS FINAL** (chết 15:36:29Z giữa đợt, sống 3.682 s; gen 46 spawn 14:37:47Z
  init dpkg 2/cache 180/lists 3/gst_sys 0, REPLAY_DONE + poll0 exit=0 15:18:29–30Z
  dpkg 1.569/gst 269/cache 180/lists 39, selfcheck 15:20:00Z lib 6/6 plugin 269
  inspect 1.624; 50 poll tới 15:36:46Z — 17 s sau btime boot kế, lệch đồng hồ/ghi log
  ghi nhận nguyên văn);
  **#281 (hiện tại) = CHƯA PASS / STALL quan sát** (gen 47 spawn 15:46:56Z init dpkg 2/
  cache 0/lists 5/gst_sys 0, apt không chạy; STALL-OBSERVED 15:51:58Z boot_age 929 s
  frozen 880 s, MONITOR-ONLY không repair; replay chưa bắt đầu tính tới lúc chốt).
  Boot cũ giữ nguyên (§2.4).
- **Watcher: gen 45** dừng ghi 13:19:30Z trên #279 (không END), chết theo reboot khả
  năng #99; **gen 46** (pid 7397, spawn 14:37:47Z trên #280, gate PASS 2/2) poll cuối
  15:36:46Z, không END, chết theo reboot khả năng #100; **gen 47** (pid 8143, spawn
  15:46:56Z trên #281, gate PASS 2/2, ps kiểm trước spawn không watcher nào chạy)
  đang chạy, END 17:35:51Z. Khoảng không-watcher (poll ghi được):
  gen 45 → gen 46: 13:19:30Z → 14:37:47Z = **1h18m17s** (4.697 s);
  gen 46 → gen 47: 15:36:46Z → 15:46:56Z = **10m10s** (610 s).
- **O8 cross-check: KHÔNG HOÀN TẤT — reboot giữa đợt + replay #281 stall.**
  T8 harness ALL DONE 15:35:26Z (webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0) trên
  #280; T8 O8 lock 15:36:59Z, O8-GATE start rồi release 15:37:01Z (hold 2 s, không
  poll line, không att nào) — boot đã đổi 15:36:29Z. T56 chờ T8 tới 15:46Z không thấy
  retry; gate-check 15:46:45Z phát hiện boot #281, O8 không chạy được (gst_sys 0,
  replay stall). Chuẩn FULL PASS/chuỗi O8 thuộc T8/parent phán; T56 không phán chuỗi,
  không claim PASS. Bundle dist `index-81gEgalN.js` 1.863.861 B / md5 `05fd5eb7`
  (đổi từ DXaPSjKo đợt 284); preview.tsx md5 `412344ed`.
- **STALE: GIỮ 32** (14:38:21Z trước marker: ACQ 1.652/REL 1.620/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282` 06:53:48Z
  port 5560). Prune-149: **0 candidate, 0 xóa** (python = find; bounds
  05/12 14:35:51 → 05/12 17:35:51; queue 103 → 103; overdue >168h 36).
  Assert bounds bắt lỗi LO/HI chưa dịch ở lần chạy đầu — không xóa gì, sửa rồi chạy lại.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0 +
  waiter-glob 21/0/0 trước marker; bootcheck-waiter bị marker cắt 14:44:00Z
  (11/0/4 SKIP marker-hold), chạy lại sau GO trên #280: **16/0/0**; xem §5.3).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 ALL DONE 15:35:26Z, xem §5.2).
- **DECODE-285: marker 14:43:35Z, driver 14:46:51Z, GO 15:18:20Z (5/5 OK).**
  T56: mọi ghi trước marker hoặc sau GO; bootcheck hoãn sau GO; watcher gen 46 log
  bị nuốt trong cửa (112 dòng skipped). **Ứng viên caveat/F của T56: 0**
  (số F do P3/T10/parent quyết).

## §2. POSTBOOT
### §2.1. Boot #279 — PASS FINAL (chết 14:35:07Z)
- btime 1797075209 = 11:33:29Z; boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1`;
  sống 10.898 s; kernel GIỮ. Gen 45 spawn 11:37:49Z giữa replay, REPLAY_DONE + poll0
  exit=0 11:42:21–23Z (PASS libs, GST 269/269, PASS isomp4+libav, PASS apt 13,
  KẾT LUẬN ĐỦ ĐIỀU KIỆN; dpkg md5 `5305ddbc`, lists 39); selfcheck 11:40:51Z lib 6/6
  plugin 269; O8-GATE 12:45:42Z inspect 1.624. 107 poll tới 13:19:30Z, đuôi mù
  4.537 s (lan dừng giữa đời boot lần thứ bảy — T5-285). Khớp T5-285 từng số.
- Verdict: **PASS FINAL**. `round285-t56/POSTBOOT_FINAL-397c96f1-T56-285.txt`
  955 B / `8ab51930`.
### §2.2. Boot #280 — PASS FINAL (chết 15:36:29Z giữa đợt)
- btime 1797086107 = 14:35:07Z; boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f`;
  sống 3.682 s; kernel GIỮ. Gen 46 spawn 14:37:47Z init dpkg 2/md5 `930519fc`/
  cache 180/lists 3/gst_sys 0, apt đang chạy; log bị nuốt trong cửa DECODE
  14:43:35Z–15:18:20Z (112 dòng skipped); REPLAY_DONE + poll0 exit=0 15:18:29–30Z
  (`t5-postboot-poll0-c5dd0fcf.log`, dpkg 1.569/gst 269/cache 180/lists 39);
  selfcheck 15:20:00Z lib 6/6, plugin 269, inspect 1.624, dpkg 1.569, lists 39,
  Balloon 4.144.864 kB. 50 poll, poll cuối 15:36:46Z dpkg 1.569/md5 `51484b59`/
  gst 269 — 17 s sau btime #281 (lệch đồng hồ/ghi log, ghi nguyên văn).
- Verdict: **PASS FINAL** (PASS chứng minh đầy đủ trước khi chết).
  `round285-t56/POSTBOOT_FINAL-c5dd0fcf-T56-285.txt` 748 B / `fcd86e00`.
### §2.3. Boot #281 (hiện tại) — CHƯA PASS, STALL quan sát
- btime 1797089789 = 15:36:29Z; boot_id `8f7fdd54-5585-4ae5-a80b-2292bd30a20b`;
  kernel GIỮ. Gen 47 spawn 15:46:56Z init dpkg 2/md5 `f0105c1a`/cache 0/lists 5/
  gst_sys 0, apt không chạy; STALL-OBSERVED 15:51:58Z (boot_age 929 s, frozen
  880 s, MONITOR-ONLY không repair); dpkg vẫn 2/gst 0 tính tới lúc chốt.
  #281 còn sống — FINAL thuộc T56-286.
### §2.4. Boot cũ — giữ nguyên
- #278 PASS FINAL, #277/#276 KHÔNG PASS FINAL, #275 KHÔNG PASS FINAL,
  #274/#273 PASS FINAL, #272/#271 PASS FINAL, #270 FAIL/STALL FINAL,
  #269 PASS FINAL, #268 KHÔNG PASS FINAL, #267 FAIL/STALL FINAL
  (aggregate 284 §14.2 (g)). Không phán lại.

## §3. WATCHER
- **Gen 45** (pid 7869, #279): poll cuối 13:19:30Z, không END — dừng cùng lan
  ~13:19Z giữa đời boot (lần thứ bảy), chết theo reboot khả năng #99 14:35:07Z.
- **Gen 46** (pid 7397, spawn 14:37:47Z trên #280, gate PASS 2/2): START
  init_lines=2 cache=180 lists=3 gst_sys=0; REPLAY_DONE + poll0 exit=0
  15:18:29–30Z; W1-SKIP-SUMMARY 112 dòng trong cửa DECODE; poll cuối 15:36:46Z,
  không END, chết theo reboot khả năng #100. Log `round285-t56/replay-watch-285.log`.
- **Gen 47** (pid 8143, spawn 15:46:56Z trên #281, gate PASS 2/2): START
  init_lines=2 cache=0 lists=5 gst_sys=0; STALL-OBSERVED 15:51:58Z; đang chạy;
  END 17:35:51Z. Log `round285-t56/replay-watch-285b.log`.
- Khoảng không-watcher: gen45→46 **1h18m17s**; gen46→47 **10m10s**.

## §4. KIT round285-t56
- Copy scripts từ round284-t56 (chỉ scripts); re-baseline EXPECT_BOOT #280 rồi
  #281 sau reboot giữa đợt ở o8-driver + run-webkit/chromium/5pha; giờ mở
  14:35:51, FREEZE 16:35:51, hạn cứng 17:35:51. Gate-check/phase-gate/marker-gate/
  wait-gate/watcher W1_PATHS bổ sung round285 bên cạnh round284 + lịch sử;
  o8-driver glob POSTBOOT bổ sung round285-t56/t5 + giữ round284-t56/t5 (hai danh
  sách đồng nhất, o8gate-glob 9/0 xác nhận); header watcher viết lại gen 46/47;
  waiter deadline 17:35; lock O8 t56-round285, TMP8 /tmp/t56-285-run.
  Bounds prune-149: OPEN 12/12 14:35:51, CLOSE 12/12 17:35:51,
  LO/HI 05/12 14:35:51 / 05/12 17:35:51 + find-strings khớp, assert qua
  (assert bắt lỗi LO/HI ở lần chạy đầu, sửa trước khi xóa bất cứ thứ gì).
  bash -n + py_compile OK. Kit dựng ~14:37Z, trước marker 14:43:35Z;
  mọi sửa kit đều gate PASS 2/2 trước ghi. Nhãn gate-check in "284T56" (chuỗi
  cứng trong script) nhưng danh sách marker đã là round285/284 — chỉ nhãn.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — KHÔNG HOÀN TẤT (reboot giữa đợt + replay stall)
- Bundle: `index-81gEgalN.js` **1.863.861 B / md5 `05fd5eb7`** (đổi từ
  DXaPSjKo 1.863.178 B đợt 284); preview.tsx `412344ed`.
- T8 harness ALL DONE 15:35:26Z trên #280; T8 O8 lock 15:36:59Z port 5560,
  O8-GATE start, release 15:37:01Z hold 2 s, không poll line/att — boot đã đổi
  15:36:29Z (#280→#281). T56 chờ tới 15:46Z không thấy T8 retry; gate-check
  15:46:45Z thấy boot #281; replay #281 stall (dpkg 2, gst_sys 0, cache 0) nên
  O8-GATE không thể PASS. **T56 không chạy O8, không claim PASS**; chuỗi O8
  thuộc T8/parent phán trên bằng chứng này.
### §5.2. Harness 5 pha — không chạy lại
- T8 ALL DONE 15:35:26Z: webkit 84l10=0 85m4=0 86n2=-1; chromium 84l10=0
  85m4=0 86n2=0 (summary round285-t8, trên #280).
### §5.3. Suites — 75/0/0 (bootcheck hoãn sau GO)
- fail-loud **29/0/0** (14:38Z, trước marker); o8gate-glob **9/0**;
  waiter-glob **21/0/0** (boot test=c5dd0fcf, xong 14:42:49Z);
  bootcheck-waiter chạy 14:42:59Z, **marker DECODE lên 14:43:35Z giữa suite** —
  marker-hold tự chặn ghi, 11 PASS / 0 FAIL / 4 SKIP, chỉ in stdout — chạy lại
  sau GO trên #280: **16/0/0** (xong 15:20:00Z). Tổng **75/0/0**.
  Stdout suites ra /tmp (bài học F-277 đã áp).

## §6. STALE / PRUNE-149
- 14:38:21Z (trước marker): ACQ 1.652/REL 1.620/orphans 32, possible-running 0,
  newest orphan t56-round282 06:53:48Z port 5560 → **STALE thật 32 GIỮ**.
- Prune-149: bounds OK (05/12 14:35:51 → 05/12 17:35:51); queue 103 → 103;
  candidates 0 (python = find); overdue 36; DELETED 0.
  Lần chạy đầu assert LO/HI fail (chưa dịch) — dừng trước mọi xóa, sửa, chạy lại.

## §7. DECODE-285 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: marker 14:43:35Z, driver 14:46:51Z, long OK 14:52:06Z, a 14:59:10Z,
  b 15:04:12Z, c 15:12:15Z, d/GO **15:18:20Z** (5/5 OK att1, P3-285).
- T56: mọi ghi đều trước marker 14:43:35Z hoặc sau GO 15:18:20Z; bootcheck bị
  marker-hold chặn ghi và chạy lại sau GO; watcher gen 46 log bị nuốt trong cửa
  (112 dòng). **Ứng viên tự báo: không có.**
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime
  LIMITS/.done/paths đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#99 (khả năng): #279 → #280, 14:35:07Z 12/12** (44 s trước đợt mở; #279 sống
  10.898 s; boot_id c5dd0fcf…; kernel giữ; giết watcher gen 45 vốn dừng từ
  13:19:30Z). Nhịp #98→#99? 3h01m38s.
- **#100 (khả năng): #280 → #281, 15:36:29Z 12/12** (giữa đợt, sau GO; #280 sống
  3.682 s; boot_id 8f7fdd54…; kernel giữ; giết watcher gen 46, cắt O8 của T8).
  Nhịp #99→#100? 1h01m22s. Nguyên nhân cả hai chưa xác minh.

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **10/12 lane còn lại đã nộp** (P1/P2/P3/P4/T01/T1/T2/T5/T7/T9; còn T4/T8 chưa
  thấy cờ lúc chốt — T8 harness/O8-attempt đã xong trên đĩa). T8 harness khớp
  §5.2 từng số; T2/T5 đánh số #280/reboot khả năng #99 + #279 sống 10.898 s +
  gen 45 dừng 13:19:30Z khớp §2/§3/§8; P3 DECODE/GO khớp §7. Reboot #100 khả
  năng xảy ra sau khi T2/T5/P3 nộp nên các lane đó chưa ghi — parent đối chiếu.
  Chi tiết từng lane thuộc T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-397c96f1 (955 B/`8ab51930`) +
  POSTBOOT_FINAL-c5dd0fcf (748 B/`fcd86e00`) trong `round285-t56/`.
- `replay-watch-285.log` gen 46 (REPLAY_DONE + poll0 exit=0 15:18:29–30Z,
  112 dòng skipped trong cửa); `t5-postboot-poll0-c5dd0fcf.log`;
  selfcheck-c5dd0fcf lib 6/6 plugin 269 inspect 1.624;
  `replay-watch-285b.log` gen 47 (STALL-OBSERVED 15:51:58Z).
- O8: T8 harness ALL DONE 15:35:26Z webkit 0/0/-1 chromium 0/0/0; T8 O8 hold
  2 s không att; T56 O8 không chạy (replay #281 stall, gst_sys 0).
- STALE/prune: prune-candidates/deleted/time (queue 103 → 103, 0 xóa);
  stale284-check.txt (32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (stdout /tmp/t56-285-run/ — /tmp mất sau reboot
  #100, số đã ghi §5.3; log smoke/ còn trên đĩa).
- Bundle 81gEgalN 1.863.861 B/`05fd5eb7`; preview.tsx `412344ed`.

## §11. SỐ NỘP
- Nộp trước FREEZE ~16:35:51Z. POSTBOOT #279 PASS FINAL (poll0 exit=0, 107 poll,
  mù 4.537 s); #280 PASS FINAL (poll0 exit=0 15:18:29Z, chết giữa đợt);
  #281 CHƯA PASS/STALL (dpkg 2, gst 0, cache 0).
- Watcher gen 45 dừng cùng lan 13:19Z; gen 46 chết theo reboot #100 khả năng;
  gen 47 đang chạy trên #281; khoảng không-watcher 1h18m17s + 10m10s.
- O8 cross-check KHÔNG HOÀN TẤT (T8 harness xong, O8 cắt bởi reboot; T56 không
  chạy được vì replay stall) — không claim PASS.
- STALE GIỮ 32; prune-149 0 xóa queue 103 → 103. Suites 75/0/0.
  DECODE GO 15:18:20Z; T56 0 ứng viên caveat/F. W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND285_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round285-t56.txt`.
