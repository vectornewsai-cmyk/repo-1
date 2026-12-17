# PHASE9_ROUND316_T56_LIMITS.md — T56 đợt 316: POSTBOOT / watcher / STALE / O8

Đợt 316 mở sched 20:35:51Z 16/12/2026; FREEZE 22:35Z; hạn cứng
23:35Z. Neo aggregate 315 §14.2(g)(q): T56-316 = POSTBOOT
#335 khi boot đã chết + watcher gen84 + O8 cross-check trọn
gate poll-PASS + STALE 36 + tự khai ứng viên đối chiếu scan
P3. **Boot hiện tại 8374009b-73c9-40d2-94d0-f78325967aee,
uptime -s 21:22:40Z** (T56 kiểm trực tiếp 22:00Z; hai reboot
giữa đợt: 740a2fac 20:34:29Z chết → 8374009b 21:22:40Z).
KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không
binary trong batch. Mọi ghi chủ động của lane có gate-check
`gate-check-316t56.sh <label> || exit 1` thật trong cùng lệnh
trước khi ghi (một lần FAIL đúng luật 21:24Z khi marker
DECODE còn tồn sau reboot — không ghi). Chỉ đề xuất,
parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #335 54ee29a0 = PASS FINAL qua replay hệ thống
  đầy đủ quan sát (đề xuất, parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-54ee29a0-T56-316.txt` 1.075 B / md5
  `28905e28` (btime 17:34:16Z; gen83 spawn 17:39:04Z init
  dpkg 1.347/gst_sys 269/cache 180/lists 37, REPLAY_DONE
  17:41:04Z dpkg 1.569/gst 269, poll0 exit=0; poll ổn định
  1.569/269 tới poll cuối ghi được 19:19:17Z, mtime log
  19:19:18Z, không END; parent-315 ghi boot kế 78772dfa
  btime 19:18:31Z — lệch 47 s so poll cuối, ghi cả hai,
  chưa giải thích; O8 gate poll-PASS 17:41:33Z cùng boot
  đối chiếu khớp).
- **POSTBOOT 740a2fac (ứng viên #337, parent đánh số) =
  KHÔNG PASS FINAL (đề xuất)** — verdict
  `POSTBOOT_FINAL-740a2fac-T56-316.txt` 657 B / md5
  `eaa2f80d` (btime 20:34:29Z, chết sang 8374009b
  21:22:40Z, sống 2.891 s; gen84 spawn 20:52:56Z init dpkg
  73/gst 0/cache 9/lists 37; replay chậm, poll ghi được
  tới 20:58:59Z dpkg 265/gst 32, dpkg.log đạt 737 lúc
  ~21:14Z rồi đứng yên; không REPLAY_DONE/poll-PASS khi
  boot chết). Boot 78772dfa (#336) không có watcher quan
  sát phía T56 — parent phán trên bằng chứng lane khác.
- **Boot hiện tại 8374009b: PASS qua repair quan sát**
  (gen84 respawn 21:37:00Z pid 7543 init dpkg 156/gst 2/
  cache 115/lists 28; replay hệ thống kết thúc dở:
  REPLAY_DONE 21:45:42Z dpkg 419/gst 2/cache 51, poll0
  exit=1 FAIL libs/GST/apt; T56 chạy postboot --repair
  gate-check PASS 21:49:22Z, repair exit=0, RE-CHECK đủ
  libs/GST/13 package; poll1 check-only exit=0 21:53Z
  DU DIEU KIEN, gst 269, dpkg 1.173). FINAL thuộc
  T56-317/parent khi boot chết.
- **Watcher gen84:** spawn 20:52:56Z pid 5870 trên 740a2fac
  (chết theo boot 21:22:40Z, không END), respawn
  21:37:00Z pid 7543 trên 8374009b, đang chạy, END
  23:35:51Z, monitor-only. Khoảng không-watcher ghi được:
  gen83 poll cuối 19:19:17Z → gen84 spawn 20:52:56Z =
  93m39s; và 21:22:40Z → 21:37:00Z = 14m20s (DECODE marker
  còn tồn, gate-check FAIL đúng luật 21:24Z, chờ GO).
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 — gate
  poll-PASS thật.** Driver start 21:55:36Z (gate-check
  PASS, EXPECT_BOOT 8374009b/btime 1797456160), lock
  t56-round316 acquire 21:55:36Z; **O8-GATE-PASS poll=1
  21:55:42Z** (poll1-8374009b, gst_so=269 dpkg=1.173
  inspect=1.624). WebKit **attempt1 exit=0 21/21**
  21:57:37Z, attempt2 exit=0 **21/21**, Chromium **21/21**
  exit=0; **O8 DONE 22:00:23Z webkit1=0 webkit2=0
  chromium=0**, lock nhả 22:00:23Z giữ 287 s. Trước FREEZE
  22:35Z. Chuỗi O8 phía T56 đề xuất tăng nếu T8 cũng FULL
  attempt1 trọn — parent/T8 phán (đợt 315 chuỗi về 0).
  Bundle giữ `index-Y0EnfW16.js` 1.863.809 B / md5
  `59198dc7`; preview.tsx `0160a9e2` không đổi (kiểm
  21:53Z).
- **STALE: GIỮ 36 (đề xuất, parent FINAL)** (check
  20:53:49Z: ACQ 1.916/REL 1.880/orphans 36, unmatched
  REL 0, possible-running 0, orphan mới nhất t8-round311
  ACQ 06:38:25Z port 5490). Prune cửa sổ đợt 316
  [20:35:51Z, 23:35:51Z): **xóa 0** (python=find khớp,
  bounds assert open/close−168h PASS), queue 129 → 129,
  overdue >168h 40.
- **Suites: KHÔNG CHẠY đợt này** — ưu tiên O8 trọn + nộp
  3 cờ trước FREEZE (DECODE + 2 reboot + repair ăn hết
  cửa). Ghi trung thực, không suy số suite.
- **DECODE-316:** marker /tmp birth 20:55:53Z (watcher im,
  summary bỏ 6 dòng poll 20:58:59Z), marker tồn qua reboot
  21:22:40Z, GO ~21:35Z (marker vắng lúc kiểm 21:36Z).
  **W1-316:** chưa quan sát cửa nào phía T56 tới lúc chốt
  22:00Z. **Ứng viên tự khai đối chiếu scan P3: 1 file
  daemon-append** — `replay-watch-316-gen84.log` birth
  20:52:56Z trước marker, watcher im trong cửa DECODE
  (chỉ summary). Mọi ghi chủ động của T56 trước marker
  (kit/spawn gen84/verdict #335/STALE/prune 20:51–20:53Z)
  hoặc sau GO với gate-check `|| exit 1` (respawn/verdict
  740a/repair/poll1/O8/LIMITS/paths/.done); lần gate-check
  FAIL 21:24Z không ghi gì.

## §2. POSTBOOT
### §2.1. #335 54ee29a0 PASS FINAL qua replay đầy đủ (đề xuất)
- REPLAY_DONE 17:41:04Z 1.569/269, poll0 exit=0; poll cuối
  19:19:17Z. Verdict 1.075 B / `28905e28`.
### §2.2. 740a2fac KHÔNG PASS FINAL (đề xuất)
- Replay dở dpkg 737/gst 32 khi boot chết 21:22:40Z.
  Verdict 657 B / `eaa2f80d`.
### §2.3. 8374009b (boot hiện tại)
- PASS qua repair quan sát (repair exit=0 21:49Z, poll1
  exit=0, gst 269/dpkg 1.173). FINAL T56-317 khi boot chết.

## §3. WATCHER
- **Gen83** poll cuối 19:19:17Z, không END. **Gen84**:
  spawn 20:52:56Z trên 740a2fac, respawn 21:37:00Z pid
  7543 trên 8374009b, đang chạy, END 23:35:51Z,
  monitor-only. Khoảng không-watcher 93m39s + 14m20s.

## §4. KIT round316-t56
- Kit dựng 20:51Z trước marker (copy kit 315, sed
  315→316/gen83→gen84/END 23:35:51Z 16/12, lock
  t56-round316, TMP8 /tmp/t56-316-run; bổ sung marker
  round316 cạnh round315 trong gate-check/watcher/
  phase-gate/marker-gate/prune script + tách chuỗi marker
  gộp ở phase/marker; script STALE/prune cửa sổ đợt 316
  [20:35:51Z, 23:35:51Z), bounds assert PASS; bash -n +
  py_compile PASS). O8 re-baseline qua env
  T8_EXPECT_BOOT/T8_EXPECT_BTIME, không sửa kit.

## §5. O8 / BUNDLE
- Bundle giữ `index-Y0EnfW16.js` **1.863.809 B / md5
  `59198dc7`**; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) poll=1** 21:55:42Z gst_so=269
  dpkg=1.173 inspect=1.624; WebKit **attempt1 exit=0
  21/21**, attempt2 exit=0 21/21, Chromium 21/21; O8 DONE
  22:00:23Z webkit1=0 webkit2=0 chromium=0 — FULL
  attempt1 phía T56; chuỗi O8 thuộc T8/parent.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 20:53:49Z: ACQ 1.916/REL 1.880/orphans 36, possible 0
  → **STALE thật 36 (GIỮ 36, orphan mới nhất
  t8-round311 06:38:25Z)**.
- Prune: queue 129 → 129; candidates python=find=[];
  **DELETED 0**; overdue 40.

## §7. DECODE-316 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- DECODE marker 20:55:53Z, tồn qua reboot, GO ~21:35Z;
  watcher bỏ 6 dòng poll có summary. W1 chưa quan sát
  cửa nào tới 22:00Z phía T56.
- T56: mọi ghi chủ động trước marker hoặc sau GO,
  gate-check `|| exit 1` thật trong cùng lệnh; gate-check
  FAIL 21:24Z không ghi. **Ứng viên tự khai: 1
  daemon-append** (`replay-watch-316-gen84.log`, birth
  trước marker, im trong cửa DECODE) — P3/T4 đối chiếu
  scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#335 54ee29a0 chết sang 78772dfa (parent-315 ghi btime
  19:18:31Z, poll cuối gen83 19:19:17Z); 740a2fac btime
  20:34:29Z chết sang 8374009b btime 21:22:40Z giữa đợt
  316.** POSTBOOT: #335 PASS FINAL qua replay đề xuất;
  740a2fac KHÔNG PASS FINAL đề xuất; 8374009b PASS qua
  repair quan sát.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Poll1 file t5-postboot-poll1-8374009b.log khớp O8-GATE
  poll=1 cùng boot + repair RE-CHECK cùng gst 269.
  Verdict #335 khớp log gen83 đợt 315 trên đĩa; verdict
  740a khớp log gen84 + dpkg 737 quan sát. Bundle
  Y0EnfW16 + preview.tsx không đổi lúc kiểm 21:53Z.
  Lock nhả t56-round316 22:00:23Z trong vite-lock log.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-54ee29a0 (1.075 B/`28905e28`) +
  POSTBOOT_FINAL-740a2fac (657 B/`eaa2f80d`) trong
  `round316-t56/`.
- `replay-watch-316-gen84.log` (spawn 740a2fac init
  73/0, respawn 8374009b init 156/2, REPLAY_DONE FAIL
  poll0 exit=1, poll ổn định 1.173/269 sau repair);
  `t5-postboot-poll0-8374009b.log` exit=1,
  `t5-postboot-repair-8374009b.log` exit=0,
  `t5-postboot-poll1-8374009b.log` exit=0 (poll-PASS O8
  gate).
- O8: gate poll-PASS poll=1 21:55:42Z gst_so=269
  dpkg=1.173 inspect=1.624; webkit attempt1=0 (21/21)
  attempt2=0 (21/21) chromium=21/21; bundle Y0EnfW16
  1.863.809 B/`59198dc7`; preview.tsx `0160a9e2`; log
  `o8-316t56.log`.
- STALE/prune: queue 129 → 129, xóa 0;
  stale316-check.txt + prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 22:00:23Z trước FREEZE 22:35Z. POSTBOOT #335
  PASS FINAL qua replay đề xuất; 740a2fac KHÔNG PASS
  FINAL đề xuất; 8374009b PASS qua repair quan sát.
- Watcher gen84 respawn 21:37:00Z đang chạy; khoảng
  không-watcher ghi được 93m39s + 14m20s.
- O8 T56 CHẠY TRỌN gate **poll-PASS thật**, FULL
  **attempt1** (webkit 0/0, chromium 21/21); chuỗi O8
  parent/T8 phán.
- STALE GIỮ 36; prune xóa 0 queue 129 → 129. Suites
  không chạy. DECODE GO ~21:35Z, W1 chưa quan sát;
  T56 ứng viên tự khai: 1 daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND316_T56_LIMITS.md`; (2)
  `.done` cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round316-t56.txt`.
