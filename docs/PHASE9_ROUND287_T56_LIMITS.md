# PHASE9_ROUND287_T56_LIMITS.md — T56 đợt 287: POSTBOOT / watcher / STALE / O8 / suites

Đợt 287 mở 20:35:51Z 12/12/2026 (03:35:51 +07 13/12); FREEZE 22:35Z; hạn cứng 23:35Z.
Neo đợt 286: aggregate §14.2 (g) POSTBOOT #281 FAIL/STALL FINAL, #282 CHƯA PASS/STALL,
STALE GIỮ 32; (m) O8 KHÔNG FULL PASS, gãy 21→0; (q) parent-286 = 105, giao T56-287:
POSTBOOT #282 FINAL/STALL + watcher gen 49 + O8 cross-check trọn + STALE.
Đã đọc LIMITS T56-286 + aggregate 286 §12+§14.
Boot mở đợt: btime 20:35:07Z (44 s trước đợt mở), boot_id
`63cc1f8f-d52a-4889-b51f-37b4a5075ba1`, kernel 7.0.0-56-generic GIỮ — khả năng
#283/reboot #102 (#282 chết), parent phán số. Tự xác minh trực tiếp.
**Reboot giữa đợt:** boot hiện tại lúc chốt btime 21:29:25Z, boot_id
`2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938` — khả năng #284/reboot #103, parent phán.
DECODE-287 (P3): marker 20:41:13Z, driver 20:44:34Z, GO **21:16:31Z**.
W1: KHÔNG MỞ tính tới lúc chốt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock,
không binary trong batch. Mọi lần ghi của T56 đều có gate-check `|| exit 1` thật sự
cùng lệnh; suite/O8 stdout ra /tmp, không ghi log vào cây khi marker lên.

## §1. TÓM TẮT
- **POSTBOOT: #282 = FAIL/STALL FINAL** (chết 20:35:07Z, sống 10.876 s; gen 48
  141/141 poll dpkg 2/gst_sys 0, không REPLAY_DONE/poll0, watcher dừng 19:23:55Z,
  đuôi mù 4.272 s — FAIL trên quan sát; khớp T5-287 Replay #282 FAIL từng số);
  **#283 = PASS FINAL** (chết 21:29:25Z, sống 3.258 s; replay hoàn tất trong cửa
  DECODE, REPLAY_DONE 21:16:44Z dpkg 1.569/gst_sys 269/cache 180/lists 71,
  poll0 exit=0 21:16:45Z, OBSERVE-ONLY; selfcheck lib 6/6);
  **#284 (hiện tại) = CHƯA PASS / replay dở dang** (gen 50 spawn 21:30:36Z init
  dpkg 2/cache 180/lists 3/gst_sys 0; apt update treo tới ~21:38Z rồi cài nhanh,
  dừng ở dpkg 419/gst_sys 2/cache 56/lists 28 từ 21:41:44Z, poll0 exit=1;
  selfcheck 21:44:51Z lib 4/6 — thiếu libavif/libevdev). Boot cũ giữ nguyên (§2.4).
- **Watcher: gen 48** dừng ghi 19:23:55Z trên #282 (không END, giữa đời boot);
  **gen 49** (pid 5076, spawn 20:37:32Z trên #283, gate PASS 2/2) chết theo reboot
  khả năng #103 (poll cuối 21:29:58Z, không END); **gen 50** (pid 1964, spawn
  21:30:36Z trên #284, gate PASS 2/2) đang chạy, END 23:35:51Z.
  Khoảng không-watcher (poll ghi được): gen 48 → gen 49:
  19:23:55Z → 20:37:32Z = **1h13m37s** (4.417 s); gen 49 → gen 50:
  21:29:58Z → 21:30:36Z = **38 s**.
- **O8 cross-check: HOÀN TẤT cả hai lane — KHÔNG FULL PASS (WebKit crash cả hai).**
  T8 O8 DONE 21:51:10Z webkit1=2 webkit2=2 chromium=0 (21/21).
  T56 O8 DONE 21:57:21Z webkit1=2 webkit2=2 chromium=0 (21/21) — khớp T8 từng số.
  WebKit fail cùng dạng cả 4 attempt hai lane: S1 tắt auto-proxy không đo được
  rect checkbox + `page.setInputFiles: Target crashed`. Chuẩn FULL PASS/chuỗi O8
  thuộc T8/parent phán; T56 không phán chuỗi, không claim PASS.
  Bundle dist `index-CsOB1g06.js` 1.863.532 B / md5 `fc256ef8` (đổi từ CipW6z0L
  đợt 286); preview.tsx md5 `412344ed` không đổi.
- **STALE: GIỮ 32** (20:37:44Z trước marker: ACQ 1.667/REL 1.635/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282` 06:53:48Z
  port 5560; ACQ/REL cùng +9 so với 286). Prune-149: **1 xóa**
  (`cooldown-t8-round240` mtime 05/12 22:00:05Z; python = find; bounds
  05/12 20:35:51 → 05/12 23:35:51; queue 106 → 105; overdue >168h 36).
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0 +
  waiter-glob 21/0/0 trước marker; bootcheck-waiter bị marker-hold chặn
  20:42:04Z — suite KHÔNG chạy, không ghi — chạy lại sau GO: **16/0/0**; xem §5.3).
- **Harness 5 pha: KHÔNG CHẠY LẠI** (T8 harness trên #283 bị reboot cắt giữa chừng
  — 4 pha released tới chromium 85m4 21:29:50Z — rồi T8 chạy lại trên #284,
  summary attempt1 6/6 dùng làm chuẩn O8-GATE; xem §5.2).
- **DECODE-287: marker 20:41:13Z, driver 20:44:34Z, GO 21:16:31Z.**
  T56: mọi ghi trước marker hoặc sau GO; bootcheck hoãn sau GO; watcher gen 49
  log bị nuốt trong cửa (114 dòng skipped). **Ứng viên caveat/F của T56: 0**
  (số F do P3/T10/parent quyết).

## §2. POSTBOOT
### §2.1. Boot #282 — FAIL/STALL FINAL (chết 20:35:07Z)
- btime 1797096831 = 17:33:51Z; boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860`;
  sống 10.876 s; kernel GIỮ. Gen 48 spawn 17:38:17Z init dpkg 2/md5 `f172a5b3`/
  cache 0/lists 3/gst_sys 0, apt-get update pid 826 treo 0 CPU; 141/141 poll
  dpkg_lines=2/gst_sys=0 tới poll cuối 19:23:55Z (+70 dòng bị nuốt trong cửa
  DECODE-286), không END/REPLAY_DONE/poll0/STALL-OBSERVED; đuôi mù 4.272 s tới
  giờ chết (watcher + cả hai sampler T5 cùng dừng quanh 19:24Z giữa đời boot).
  Khớp T5-287 từng số (Replay #282 FAIL/KHÔNG FULL, 141 poll, mù 4.272 s).
- Verdict: **FAIL/STALL FINAL** (trên quan sát; đuôi mù ghi rõ).
  `round287-t56/POSTBOOT_FINAL-192c7eb0-T56-287.txt` 849 B / `a77d19f1`.
### §2.2. Boot #283 — PASS FINAL (chết 21:29:25Z, giữa đợt)
- btime 1797107707 = 20:35:07Z; boot_id `63cc1f8f-d52a-4889-b51f-37b4a5075ba1`;
  sống 3.258 s; kernel GIỮ. Gen 49 spawn 20:37:32Z init dpkg 2/md5 `8a558f2f`/
  cache 0/lists 3/gst_sys 0, apt-get update pid 822; 9 poll ghi được trước marker
  đều dpkg 2/gst_sys 0; replay hoàn tất trong cửa DECODE (114 dòng skipped —
  gồm các lần log REPLAY_DONE bị nuốt); poll ghi được đầu tiên sau GO
  21:16:44Z: dpkg 1.569/md5 `6d5ffa5a`/apt []/gst_sys 269/cache 180/lists 71;
  REPLAY_DONE 21:16:44Z, postboot poll0 exit=0 (21:16:45Z), OBSERVE-ONLY;
  ổn định 1.569/269 tới poll cuối 21:29:58Z (sau btime boot kế 21:29:25Z —
  lệch đồng hồ btime/poll 33 s, ghi rõ; watcher chết theo reboot, không END).
  Selfcheck 21:18:48Z: lib 6/6, gst plugin 269, gst-inspect CÓ, dpkg 1.569,
  cache 180, lists 71, Balloon 4.271.436 kB.
- Verdict: **PASS FINAL** (REPLAY_DONE + poll0 exit 0 quan sát trực tiếp).
  `round287-t56/POSTBOOT_FINAL-63cc1f8f-T56-287.txt` 954 B / `896be48a`.
### §2.3. Boot #284 (hiện tại) — CHƯA PASS, replay dở dang
- btime 1797110965 = 21:29:25Z; boot_id `2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938`;
  kernel GIỮ. Gen 50 spawn 21:30:36Z init dpkg 2/md5 `133583fc`/cache 180/
  lists 3/gst_sys 0; apt-get update pid 831 treo dpkg 2/gst_sys 0 tới ~21:38Z,
  rồi cài nhanh (21:38:12Z dpkg 37/lists 28; 21:40:43Z dpkg 388) và dừng hẳn ở
  dpkg 419/gst_sys 2/cache 56/lists 28 từ 21:41:44Z — REPLAY_DONE kích hoạt
  sớm khi apt vắng giữa hai transaction, poll0 exit=1 (thiếu isomp4/libav +
  11 package WebKit/GST), watcher latch done nên không observe lại; poll sau đó
  đứng yên 419/2 tới lúc chốt (54 poll ghi được). Selfcheck 21:44:51Z:
  lib 4/6 (thiếu libavif/libevdev), gst plugin 2, gst-inspect CÓ, dpkg 419,
  cache 56, lists 28, Balloon 4.552.096 kB. #284 còn sống — FINAL thuộc T56-288.
### §2.4. Boot cũ — giữ nguyên
- #281 FAIL/STALL FINAL, #280/#279/#278 PASS FINAL, #277/#276/#275 KHÔNG PASS
  FINAL, #274/#273/#272/#271 PASS FINAL, #270 FAIL/STALL FINAL, #269 PASS FINAL,
  #268 KHÔNG PASS FINAL, #267 FAIL/STALL FINAL (aggregate 286 §14.2 (g)).
  Không phán lại.

## §3. WATCHER
- **Gen 48** (pid 6880, #282): poll cuối 19:23:55Z, không END — dừng giữa đời
  boot, chết theo reboot khả năng #102 20:35:07Z.
- **Gen 49** (pid 5076, spawn 20:37:32Z trên #283, gate PASS 2/2): START
  init_lines=2 cache=0 lists=3 gst_sys=0; W1-SKIP-SUMMARY 114 dòng trong cửa
  DECODE; REPLAY_DONE + OBSERVE-ONLY 21:16:44–45Z; poll cuối 21:29:58Z,
  không END — chết theo reboot khả năng #103 21:29:25Z.
- **Gen 50** (pid 1964, spawn 21:30:36Z trên #284, gate PASS 2/2): START
  init_lines=2 cache=180 lists=3 gst_sys=0; REPLAY_DONE sớm 21:41:44Z poll0
  exit=1; đang chạy; END 23:35:51Z. Log `round287-t56/replay-watch-287.log`
  (gen 49 + gen 50 cùng file, hai dòng START).
- Khoảng không-watcher: gen48→49 **1h13m37s** (4.417 s); gen49→50 **38 s**.

## §4. KIT round287-t56
- Copy scripts từ round286-t56 (chỉ scripts); re-baseline EXPECT_BOOT #283 ở
  o8-driver + run-webkit/chromium/5pha, rồi re-baseline lại #284 sau reboot
  giữa đợt (21:41:19Z, gate PASS trước ghi — gồm cả replay-watch-287.sh đang
  chạy gen 50, chỉ đổi chuỗi cùng độ dài trong header); giờ mở 20:35:51,
  FREEZE 22:35:51, hạn cứng 23:35:51. Gate-check/phase-gate/marker-gate/
  wait-gate/watcher/verify-prune W1_PATHS bổ sung round287 + round286 bên cạnh
  lịch sử; o8-driver glob POSTBOOT bổ sung round287-t56/t5 + round286-t56/t5
  ở CẢ HAI danh sách đồng nhất (bài học G5b đợt 286 — o8gate-glob 9/0 ngay
  lần đầu); đường summary harness trong o8-driver round287-t8 (attempt1 +
  smoke) + round286-t8; header watcher gen 49; waiter deadline 23:35;
  lock O8 t56-round287, TMP8 /tmp/t56-287-run (/tmp bị wipe theo reboot #103,
  tạo lại trước selfcheck #284).
  Bounds prune-149: OPEN 12/12 20:35:51, CLOSE 12/12 23:35:51,
  LO/HI 05/12 20:35:51 / 05/12 23:35:51 + find-strings khớp, assert qua.
  bash -n + py_compile OK. Kit dựng ~20:37Z, trước marker 20:41:13Z;
  mọi sửa kit đều gate PASS 2/2 trước ghi. Nhãn gate-check in "284T56" (chuỗi
  cứng trong script) nhưng danh sách marker đã là round287/286 — chỉ nhãn.

## §5. O8 / BUNDLE / HARNESS / SUITES
### §5.1. O8 cross-check — HOÀN TẤT, KHÔNG FULL PASS (WebKit crash cả hai lane)
- Bundle: `index-CsOB1g06.js` **1.863.532 B / md5 `fc256ef8`** (đổi từ
  CipW6z0L 1.863.611 B đợt 286); preview.tsx `412344ed` không đổi.
- T8: O8 DONE 21:51:10Z webkit1=2 webkit2=2 chromium=0 (21/21).
- T56: O8-GATE PASS 21:51:44Z (chuẩn harness-6/6-on-boot, summary attempt1
  của T8 trên #284, gst_so=269 debroot, inspect=32, dpkg=419);
  webkit att1 exit=2 21:51:58Z, S1-probe exit=5 21:52:11Z, att2 exit=2,
  chromium 21/21 exit=0 21:57:21Z;
  **O8 DONE 21:57:21Z webkit1=2 webkit2=2 chromium=0 — khớp T8 từng số.**
- Dạng fail WebKit giống hệt cả 4 attempt: S1 tắt auto-proxy
  `không đo được rect checkbox tự tạo proxy` + `page.setInputFiles: Target
  crashed`. **T56 không claim PASS**; chuỗi O8 thuộc T8/parent phán.
### §5.2. Harness 5 pha — không chạy lại
- T8 harness trên #283: webkit 84l10 released 21:21:06Z, 85m4 21:25:43Z,
  chromium 84l10 21:27:21Z, 85m4 21:29:50Z — bị reboot khả năng #103 cắt
  trước 86n2. T8 chạy lại trên #284: webkit 84l10 21:33:36Z, 85m4 21:36:46Z,
  chromium 84l10 21:38:13Z, 85m4 21:40:52Z, 86n2-hb128 21:45:00Z (summary
  attempt1 6/6 là chuẩn O8-GATE cả hai lane). Exit code từng pha thuộc T8.
### §5.3. Suites — 75/0/0 (bootcheck hoãn sau GO)
- fail-loud **29/0/0** (20:37:47Z, trước marker); o8gate-glob **9/0**
  (20:37:54Z, hai danh sách đồng nhất ngay lần đầu); waiter-glob **21/0/0**
  (boot test=63cc1f8f, xong 20:42:02Z — marker lên 20:41:13Z giữa suite nhưng
  suite chỉ ghi /tmp fake, kiểm đĩa kit 0 file mới sau marker);
  bootcheck-waiter chạy 20:42:04Z bị **marker-hold chặn ngay** (rc=2, suite
  không chạy, không ghi) — chạy lại sau GO: **16/0/0** (xong ~21:18:48Z).
  Tổng **75/0/0**. Stdout suites ra /tmp (bài học F-277 đã áp).

## §6. STALE / PRUNE-149
- 20:37:44Z (trước marker): ACQ 1.667/REL 1.635/orphans 32, possible-running 0,
  newest orphan t56-round282 06:53:48Z port 5560 → **STALE thật 32 GIỮ**.
- Prune-149: bounds OK (05/12 20:35:51 → 05/12 23:35:51); queue 106 → 105;
  candidates 1 = `cooldown-t8-round240` (python = find); overdue 36; DELETED 1.

## §7. DECODE-287 / W1 (đối chiếu P3 — số F do P3/T10/parent quyết)
- Cửa P3: marker 20:41:13Z, driver 20:44:34Z, long OK 20:50:02Z, a 20:57:52Z,
  b 21:05:10Z, c 21:11:26Z, GO **21:16:31Z** (driver-287.log).
- T56: mọi ghi đều trước marker 20:41:13Z hoặc sau GO 21:16:31Z; bootcheck bị
  marker-hold chặn và chạy lại sau GO; waiter-glob xong sau marker nhưng chỉ
  ghi /tmp (0 file kit mới sau 20:41:13Z, kiểm find trực tiếp); watcher gen 49
  log bị nuốt trong cửa (114 dòng). **Ứng viên tự báo: không có.**
- W1 không mở tính tới lúc chốt; nếu W1 mở sau khi T56 nộp, mtime
  LIMITS/.done/paths đối chiếu marker attempt thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG)
- **#102 (khả năng): #282 → #283, 20:35:07Z 12/12** (44 s trước đợt mở;
  #282 sống 10.876 s; boot_id 63cc1f8f…; kernel giữ; giết watcher gen 48 vốn
  dừng từ 19:23:55Z). Nhịp #101→#102: 3h01m16s. Nguyên nhân chưa xác minh.
- **#103 (khả năng): #283 → #284, 21:29:25Z 12/12 — GIỮA ĐỢT** (#283 sống
  3.258 s; boot_id 2e3fa8ba…; kernel giữ; giết watcher gen 49 + harness T8
  đang chạy + /tmp bị wipe). Nhịp #102→#103: 54m18s. Nguyên nhân chưa xác minh.
  Replay #283 PASS trước khi chết; replay #284 dở dang ở dpkg 419/gst_sys 2.

## §9. ĐỐI CHIẾU CHÉO (đã nộp LIMITS +.done lúc T56 chốt)
- **10/12 lane còn lại đã nộp** (P1/P2/P3/P4/T01/T1/T2/T5/T7/T9; còn T4/T8
  chưa thấy cờ lúc chốt — T8 harness/O8 đã xong trên đĩa).
  T8 O8 DONE 21:51:10Z khớp §5.1 từng số; T5 Replay #282 FAIL + #282 sống
  10.876 s + gen 48 dừng 19:23:55Z khớp §2.1/§3/§8. Chi tiết từng lane thuộc
  T10 đối chiếu.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-192c7eb0 (849 B/`a77d19f1`) + POSTBOOT_FINAL-63cc1f8f
  (954 B/`896be48a`) trong `round287-t56/`.
- `replay-watch-287.log` gen 49 (REPLAY_DONE/OBSERVE-ONLY 21:16:44–45Z trên
  #283, 114 dòng skipped trong cửa DECODE) + gen 50 (REPLAY_DONE sớm
  21:41:44Z poll0 exit=1 trên #284, đứng yên 419/2);
  selfcheck-63cc1f8f lib 6/6 plugin 269; selfcheck-2e3fa8ba lib 4/6 plugin 2.
- O8: T8 DONE 21:51:10Z + T56 DONE 21:57:21Z, cả hai webkit1=2 webkit2=2
  chromium=0 (21/21); `o8-287t56.log` + `o8-lock.log` trong kit.
- STALE/prune: prune-candidates/deleted/time (queue 106 → 105, 1 xóa
  cooldown-t8-round240); stale284-check.txt (32 orphans, 0 possible-running).
- Suites: 29/21/9/16 = 75/0/0 (stdout /tmp/t56-287-run/; phần trước reboot
  #103 đã bị wipe cùng /tmp, số ghi từ output trực tiếp lúc chạy).
- Bundle CsOB1g06 1.863.532 B/`fc256ef8`; preview.tsx `412344ed`.

## §11. SỐ NỘP
- Nộp trước FREEZE 22:35Z. POSTBOOT #282 FAIL/STALL FINAL (141 poll dpkg 2/gst 0,
  mù 4.272 s); #283 PASS FINAL (REPLAY_DONE 21:16:44Z, poll0 exit 0);
  #284 CHƯA PASS/replay dở dang (dpkg 419/gst_sys 2, poll0 exit=1).
- Watcher gen 48 dừng giữa đời #282; gen 49 chết theo reboot giữa đợt;
  gen 50 đang chạy trên #284; khoảng không-watcher 1h13m37s + 38 s.
- O8 cross-check HOÀN TẤT cả hai lane, KHÔNG FULL PASS (WebKit crash 4/4 attempt
  hai lane, chromium 21/21 cả hai) — không claim PASS.
- STALE GIỮ 32; prune-149 1 xóa queue 106 → 105. Suites 75/0/0.
  DECODE GO 21:16:31Z; T56 0 ứng viên caveat/F. W1 không mở tính tới lúc chốt.
- 3 cờ: (1) `docs/PHASE9_ROUND287_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round287-t56.txt`.
