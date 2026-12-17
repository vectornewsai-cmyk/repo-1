# PHASE9_ROUND297_T56_LIMITS.md — T56 đợt 297: POSTBOOT / watcher / STALE / O8 / suites

Đợt 297 mở 02:35:51Z 14/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. Neo
aggregate 296 §14.2(g)/(q): T56-297 = POSTBOOT #300 FINAL + watcher gen kế
+ O8 cross-check trọn + STALE (brief mở rộng thêm #301 + boot hiện tại).
Boot mở đợt 428fff07-6846-4a84-8cb0-b5ad27c3e683 btime 02:34:56Z (55 s
trước đợt mở, khả năng #302; #301 223f5341 chết cùng giây đó). Không reboot
trong đợt tới lúc chốt (~04:06Z, kiểm trực tiếp boot_id/btime 1797215696).
DECODE-297: marker smoke birth 02:40:29Z (3 đường), driver DAT 02:43:36Z,
long OK 02:48:50Z, a 02:55:23Z, b 03:01:44Z, c 03:08:18Z, d 03:13:23Z,
**GO 03:13:23Z** (driver-297.log). W1: không thấy marker W1 ở mọi đường
kiểm tới lúc chốt. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock,
không binary trong batch. Mọi ghi của T56 có gate-check
`gate-check-297t56.sh <label> || exit 1` kiểm MỌI đường marker DECODE/W1 +
biến thể -MEASURING/-ACTIVE (repo-1, hidden_files, /tmp, repo-1/hidden_files,
round297/296/295/...-t4/p3 + lịch sử) trước khi ghi. Tự khai process
redirect stdout còn sống khi marker lên 02:40:29Z: watcher gen63 (pid 3556,
log tự nuốt trong cửa DECODE/W1, 65 dòng poll bỏ ghi); waiter suite chạy dở
bị marker cắt (17/0/4 SKIP, chạy lại trọn sau GO); không process ghi nào
khác của T56 trong cửa.

## §1. TÓM TẮT
- **POSTBOOT #300 = KHÔNG PASS FINAL (đề xuất, parent phán FINAL)**
  (056eaa41, btime 00:13:17Z, chết 01:18:54Z, sống 3.937 s; gen62 129 poll
  ghi, dpkg tiến thật 2→406/gst_sys 0→2/cache 36/lists 28, REPLAY_DONE
  00:41:33Z ở 406/2 nhưng postboot poll0 exit=1 — thiếu
  libEGL/libavif/libevdev, GST thiếu isomp4/libav, thiếu 11 package; đóng
  băng 406/2 tới chết; không poll-PASS/POSTBOOT_PASS ở mọi đường). Verdict
  `round297-t56/POSTBOOT_FINAL-056eaa41-T56-297.txt` 739 B / `2404b48d`.
  Lệch ghi rõ: poll cuối gen62 01:19:09Z vẫn ghi 056eaa41 sau btime boot kế
  01:18:54Z (15 s lệch đồng hồ/btime). Khớp T5-297 Replay #300
  FAIL/KHÔNG FULL từng số.
- **POSTBOOT #301 (223f5341, btime 01:18:54Z, chết 02:34:56Z, sống 4.562 s)
  = KHÔNG PASS / KHÔNG QUAN SÁT FINAL-trên-quan-sát (đề xuất):** không
  watcher nào trên boot này (gen62 chết cùng reboot, T56-296 đã nộp trước
  reboot, không ai spawn gen kế), 0 poll, không bằng chứng dpkg/gst nào
  trên đĩa (grep 223f5341 chỉ thấy aggregate 296 + parent-close); không
  REPLAY_DONE/poll-PASS/POSTBOOT_PASS. Khác #298 (dpkg=2 quan sát trực
  tiếp) — trạng thái không được quan sát lẫn không bị bác trực tiếp, không
  đủ bằng chứng ghi PASS. Verdict `POSTBOOT_FINAL-223f5341-T56-297.txt`
  699 B / `db6d5d0e`. Khớp T5-297 Replay #301 KHÔNG QUAN SÁT.
- **Boot hiện tại 428fff07 (khả năng #302): replay tiến xa nhất nhiều đợt
  nhưng CHƯA PASS** — gen63 init dpkg 2/gst_sys 0, tới dpkg 1.770/gst_sys
  119/cache 180/lists 37, REPLAY_DONE 03:57:54Z nhưng postboot poll0
  exit=1 (libs đủ 6/6, GST thiếu libav, thiếu gstreamer1.0-plugins-bad +
  gstreamer1.0-libav) — FINAL thuộc T56-298.
- **Watcher: gen62** log cuối 01:19:09Z không END (chết cùng boot #300);
  **gen63** (pid 3556, spawn 02:37:49Z trên 428fff07 trước marker, END
  05:35:51Z) đang chạy, 65 dòng bỏ ghi trong DECODE. Khoảng không-watcher
  gen62→gen63: 01:19:09Z→02:37:49Z = **78m40s** (4.720 s; gồm trọn đời
  #301 không watcher).
- **O8 cross-check T56: CHẠY, KHÔNG FULL — khớp T8 từng số.** Gate PASS
  poll=1 03:51:27Z thay-thế-chuẩn harness-6/6-on-boot (F-245-T8-1, summary
  T8 ALL DONE 5/5 trên 428fff07; gst_so=269 debroot, dpkg=1.589, chưa
  POSTBOOT_PASS thật). WebKit attempt1 **exit=1, 17/21** (S1 PASS, 4 fail
  STALE seek S4(c)/S5(a)/S5(a2)/S7), probe exit=0, attempt2 **exit=124**
  timeout sau S1 PASS; Chromium **21/21**. O8 DONE 04:05:02Z webkit1=1
  webkit2=124 chromium=0. T8: webkit1=1 17/21, probe 0, webkit2=124,
  chromium 21/21 — hai lane khớp KHÔNG FULL, chuỗi O8 đề xuất GIỮ 0.
  Bundle `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` không đổi;
  preview.tsx md5 `0160a9e2` không đổi. Tự khai quy trình: lượt O8 đầu
  03:21Z giữ vite lock trong lúc gate poll chờ harness T8, chặn pha
  chromium của harness (deadlock gate/lock) — T56 kill attempt đó 03:29:25Z
  (exit 143, trap nhả lock, gate CLEAR trước/sau, 0 ghi trong cửa), chờ
  harness trọn rồi chạy lại 03:39Z; ứng viên quy trình tự khai, đề xuất 0 F
  (parent phán).
- **STALE: GIỮ 33** (02:38:18Z trước marker: ACQ 1.744/REL 1.711/orphans
  33, possible-running 0, newest orphan t8-round295 22:07:35Z 13/12 port
  5490; re-check 03:23:20Z orphans 34 nhưng 1 possible-running t8-round297
  đang giữ lock → thật 33; re-check cuối 04:06:37Z ACQ 1.752/REL 1.719
  orphans 33, possible-running 0). Prune: **1 xóa** `cooldown-t8-round247`
  (mtime 04:11:48Z 07/12 trong bounds 07/12 02:35:51 → 07/12 05:35:51;
  python=find khớp); queue 118 → 117; overdue >168h 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob
  9/0 trước marker; waiter-glob sau GO **21/0/0** — lần dở trong cửa
  17/0/4 SKIP; bootcheck-waiter sau GO **16/0/0**).
- **DECODE-297: marker 02:40:29Z, GO 03:13:23Z.** T56 mọi ghi trước marker
  hoặc sau GO với gate mọi đường marker `|| exit 1`; watcher gen63 tự nuốt
  log trong cửa (65 dòng). **Ứng viên caveat/F của T56: 1 ứng viên quy
  trình tự khai (O8 deadlock lock ở trên, đề xuất 0 F); 0 ứng viên
  ghi-trong-cửa.**

## §2. POSTBOOT
### §2.1. Boot #300 — KHÔNG PASS FINAL đề xuất (chết 01:18:54Z)
- 056eaa41-7eae-42a8-8e18-42232f0e93e5, btime 00:13:17Z, sống 3.937 s.
  Gen62 spawn 00:14:45Z init dpkg 2/gst_sys 0; 129 poll ghi dpkg 2→406,
  gst_sys 0→2; REPLAY_DONE 00:41:33Z nhưng postboot poll0 exit=1 (thiếu
  libEGL/libavif/libevdev + isomp4/libav + 11 package), đóng băng 406/2
  tới chết. Verdict 739 B / `2404b48d`.
### §2.2. Boot #301 / hiện tại
- #301 223f5341 (01:18:54Z→02:34:56Z, 4.562 s): không watcher, 0 poll,
  không bằng chứng trạng thái — đề xuất KHÔNG PASS/KHÔNG QUAN SÁT. Boot
  hiện tại 428fff07 khả năng #302 (btime 02:34:56Z): gen63 dpkg 2→1.770,
  gst_sys 0→119, REPLAY_DONE 03:57:54Z nhưng postboot exit=1 (thiếu libav
  + plugins-bad) — CHƯA PASS, FINAL thuộc T56-298.
### §2.3. Boot cũ — giữ nguyên
- #297/#298/#299 KHÔNG PASS (aggregate 296 §14.2(g)); #296/#295/#294 PASS
  FINAL. Không phán lại.

## §3. WATCHER
- **Gen62** (#300): log cuối 01:19:09Z không END. **Gen63** (pid 3556,
  02:37:49Z trên 428fff07, trước marker): đang chạy, END 05:35:51Z, 65
  dòng bỏ ghi trong DECODE, REPLAY_DONE 03:57:54Z poll0 exit=1. Khoảng
  không-watcher gen62→gen63 **78m40s**.

## §4. KIT round297-t56
- Copy scripts từ round296-t56 (26 file .sh/.py/.mjs + smoke); re-baseline
  EXPECT_BOOT 428fff07 + btime 1797215696 ở o8-driver + run-webkit/
  chromium/5pha + bootcheck extracts; END watcher 05:35:51Z 14/12; bounds
  prune OPEN 14/12 02:35:51, CLOSE 14/12 05:35:51, LO/HI 07/12 02:35:51 /
  07/12 05:35:51; gate-check + watcher W1_PATHS + prune script bổ sung
  round297 + giữ round296 + lịch sử; o8-driver glob POSTBOOT round297-t56/t5
  + giữ round296/295/..., summary harness bổ sung round297-t8; lock O8
  t56-round297, TMP8 /tmp/t56-297-run. bash -n + py_compile OK. Kit dựng
  02:37:16Z, trước marker 02:40:29Z, mọi ghi gate-check `|| exit 1`.

## §5. O8 / BUNDLE / SUITES
### §5.1. O8 cross-check T56 — CHẠY, KHÔNG FULL (khớp T8)
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** không đổi;
  preview.tsx `0160a9e2` không đổi.
- Gate: POSTBOOT_PASS/poll-PASS cho 428fff07 không có; thay-thế-chuẩn
  harness T8 ALL DONE 5/5 (webkit 84l10=0 85m4=0 86n2=-1; chromium
  84l10=0 85m4=0 86n2=0, BOOT-CHECK-OK 428fff07) + selfcheck T56 boot
  428fff07 (03:14:58Z, lib 6/6, plugin dir 32, dpkg 638) → O8-GATE-PASS
  poll=1 03:51:27Z gst_so=269/dpkg=1.589.
- Lượt O8 đầu 03:21Z bị T56 kill 03:29:25Z do deadlock lock/gate với
  harness T8 (tự khai §1); lượt chạy lại 03:39Z: WebKit attempt1 exit=1
  17/21, probe exit=0, attempt2 exit=124, Chromium 21/21. **KHÔNG FULL**;
  T8 cùng kết luận từng số — chuỗi O8 đề xuất GIỮ 0 thuộc T8/parent.
### §5.2. Suites — 75/0/0
- fail-loud **29/0/0** + o8gate-glob **9/0** (trước marker); waiter-glob
  sau GO **21/0/0** (lần dở trong cửa 17/0/4 SKIP); bootcheck-waiter sau
  GO **16/0/0**. Tổng **75/0/0** (stdout /tmp/t56-297-run/).

## §6. STALE / PRUNE
- 02:38:18Z (trước marker): ACQ 1.744/REL 1.711/orphans 33,
  possible-running 0 → **STALE thật 33 (GIỮ 33)**. Re-check 03:23:20Z:
  1.746/1.712/34 với 1 possible-running (t8-round297) → thật 33; cuối
  04:06:37Z: 1.752/1.719/33, possible-running 0.
- Prune: bounds OK (07/12 02:35:51 → 07/12 05:35:51); queue 118 → 117;
  candidates python=find=[cooldown-t8-round247]; **DELETED 1**; overdue 36.

## §7. DECODE-297 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker smoke birth 02:40:29Z (hidden_files + repo-1 + /tmp),
  driver DAT 02:43:36Z, long OK 02:48:50Z, a 02:55:23Z, b 03:01:44Z, c
  03:08:18Z, d 03:13:23Z, **GO 03:13:23Z** (driver-297.log).
- T56: mọi ghi trước marker 02:40:29Z hoặc sau GO 03:13:23Z, mỗi ghi
  gate-check mọi đường marker `|| exit 1`; watcher gen63 tự nuốt log trong
  cửa (65 dòng). **Ứng viên ghi-trong-cửa của T56: 0; 1 ứng viên quy trình
  O8 deadlock lock tự khai (§1/§5.1), đề xuất 0 F.**
- W1: không thấy W1-ACTIVE/-MEASURING ở /tmp, repo-1, hidden_files,
  round297-t4 tới lúc chốt ~04:06Z; cửa yên/W1 chính thức thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#300→#301 01:18:54Z** (aggregate 296, #300 sống 3.937 s). **#301→boot
  hiện tại 428fff07 02:34:56Z**, 55 s trước đợt mở (#301 sống 4.562 s).
  Không reboot trong đợt 297 tới lúc chốt. POSTBOOT: #300 KHÔNG PASS
  FINAL đề xuất; #301 KHÔNG PASS/KHÔNG QUAN SÁT đề xuất; 428fff07 replay
  dpkg 1.770/gst_sys 119, CHƯA PASS (thiếu libav).

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt ~04:06Z)
- **10/12 lane còn lại đã có LIMITS** (P1/P2/P3/P4/T01/T2/T5/T7/T8/T9;
  T4/T10 chưa thấy). O8: T56 KHÔNG FULL (1/124 + 21/21) khớp T8 (1/124 +
  21/21, 17/21 cả hai); POSTBOOT/Replay #300/#301 khớp T5 từng số.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-056eaa41 (739 B/`2404b48d`) +
  POSTBOOT_FINAL-223f5341 (699 B/`db6d5d0e`) trong `round297-t56/`.
- `replay-watch-297-gen63.log` (spawn 02:37:49Z, 65 dòng bỏ ghi DECODE,
  REPLAY_DONE 03:57:54Z poll0 exit=1, dpkg 1.770/gst_sys 119);
  `t5-postboot-poll0-428fff07.log`; selfcheck 428fff07 (`smoke/`).
- O8: gate PASS poll=1 03:51:27Z harness-6/6 gst_so=269 dpkg=1.589;
  webkit1=1 (17/21) probe=0 webkit2=124 chromium=21/21; bundle Dv4FYc5Y
  1.863.604 B/`42d07fbf`; preview.tsx `0160a9e2`; log `o8-297t56.log`.
- STALE/prune: queue 118 → 117, xóa 1; stale297-check.txt (33 orphans).
- Suites 29/21/9/16 = 75/0/0.

## §11. SỐ NỘP
- Nộp trước FREEZE 04:35Z. POSTBOOT #300 KHÔNG PASS FINAL đề xuất (replay
  406/2, postboot exit=1); #301 KHÔNG PASS/KHÔNG QUAN SÁT đề xuất (0
  watcher/poll); 428fff07 replay 1.770/119, CHƯA PASS (thiếu libav).
- Watcher gen62 cuối 01:19:09Z; gen63 02:37:49Z đang chạy; khoảng
  không-watcher 78m40s.
- O8 T56 CHẠY KHÔNG FULL (webkit 1/124, chromium 21/21) khớp T8; chuỗi đề
  xuất GIỮ 0.
- STALE GIỮ 33; prune xóa 1 queue 118 → 117. Suites 75/0/0. DECODE GO
  03:13:23Z; T56 ứng viên ghi-trong-cửa: 0 (+1 quy trình O8 deadlock tự
  khai, đề xuất 0 F).
- 3 cờ: (1) `docs/PHASE9_ROUND297_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round297-t56.txt`.
