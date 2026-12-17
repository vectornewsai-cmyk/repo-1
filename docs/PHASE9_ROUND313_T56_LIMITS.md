# PHASE9_ROUND313_T56_LIMITS.md — T56 đợt 313: POSTBOOT / watcher / STALE / O8

Đợt 313 mở sched 11:35:51Z 16/12/2026; FREEZE 13:35Z; hạn cứng
14:35Z. Neo aggregate 312 §14.2(g)(q): T56-313 = POSTBOOT #330
khi boot đã chết + watcher gen81 + O8 cross-check trọn gate
poll-PASS + STALE 36 + tự khai ứng viên đối chiếu scan.
**Boot hiện tại 186daf4c-3b63-4a1e-8c56-174db0c7865a, uptime -s
11:23:24Z 16/12** (T56 kiểm trực tiếp 11:37Z; #330 fa341ec0 đã
chết). KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock,
không binary trong batch. Mọi ghi chủ động của lane có
gate-check `gate-check-313t56.sh <label> || exit 1` trước khi
ghi. Chỉ đề xuất, parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #330 fa341ec0 = PASS FINAL qua repair quan sát
  (đề xuất, parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-fa341ec0-T56-313.txt` 968 B / md5 `2913ac40`
  (btime 09:37:57Z 16/12, gen80 respawn 09:39:17Z init dpkg
  2/gst_sys 0/cache 0/lists 3 — replay hệ thống KHÔNG chạy,
  STALL-OBSERVED 09:52:59Z boot_age 902 s frozen 854 s,
  check-only exit=1 09:54:42Z, repair exit=0 09:59:09Z,
  poll0 exit=0 09:59:38Z DU DIEU KIEN, O8-GATE-PASS poll=1
  10:00:08Z dpkg 889/gst 269, gen80 poll cuối ghi được
  10:29:11Z dpkg 889/gst_sys 269/cache 123/lists 75, không
  END; sống ghi được 09:37:57Z→10:29:11Z = 3.074 s; lý do
  watcher dừng ghi sau 10:29:11Z chưa xác minh, boot chết
  trước 11:23:24Z).
- **Boot hiện tại 186daf4c: PASS qua replay hệ thống đầy đủ
  quan sát** (gen81 spawn 11:40:20Z pid 8017 init dpkg
  1.569/gst_sys 269 thư mục thật/cache 180/lists 37 — replay
  đã xong trước spawn, REPLAY_DONE 11:40:20Z, poll0 exit=0
  11:40:20Z OBSERVE-ONLY, O8-GATE-PASS poll=1 11:41:52Z
  gst_so=269 dpkg=1.569 inspect=1.624). FINAL thuộc
  T56-314/parent khi boot chết.
- **Watcher gen81:** spawn 11:40:20Z pid 8017 trên 186daf4c,
  đang chạy, END 14:35:51Z, monitor-only. Khoảng
  không-watcher ghi được: gen80 poll cuối 10:29:11Z → gen81
  spawn 11:40:20Z = 71m09s (4.269 s; gen80 END dự kiến
  11:35:51Z nhưng reboot 11:23:24Z cắt trước, và poll đã
  dừng từ 10:29:11Z chưa rõ lý do).
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 — gate
  poll-PASS thật.** Driver start 11:41:52Z (gate-check PASS
  2/2, EXPECT_BOOT 186daf4c/btime 1797420204, BOOT-CHECK-OK),
  lock t56-round313 acquire 11:41:52Z; **O8-GATE-PASS poll=1
  11:41:52Z** (poll0-186daf4c, gst_so=269 dpkg=1.569
  inspect=1.624). WebKit **attempt1 exit=0 21/21** 11:43:08Z,
  attempt2 exit=0 **21/21** 11:44:45Z, Chromium **21/21**
  exit=0 11:48:59Z; **O8 DONE 12:19:02Z webkit1=0 webkit2=0
  chromium=0** (DONE muộn do phase-gate hold flush trong cửa
  DECODE, xem §7); phase-gate kiem=79 hold=72. Trước FREEZE
  13:35Z. Chuỗi O8 (312: GIỮ 2) phía T56 đề xuất tăng nếu T8
  cũng FULL attempt1 trọn — parent/T8 phán. Bundle FLIP:
  `index-DsQD9ZZ3.js` → `index-Y0EnfW16.js` 1.863.809 B /
  md5 `59198dc7` (mtime 11:41Z, rebuild bởi lane khác, T56
  kiểm trực tiếp 11:41Z + 12:22Z); preview.tsx `0160a9e2`
  không đổi.
- **STALE: GIỮ 36 (đề xuất, parent FINAL)** (check đầu
  11:41:25Z: ACQ 1.889/REL 1.853/orphans 36, unmatched REL
  0, possible-running 0, orphan mới nhất vẫn t8-round311 ACQ
  06:38:25Z port 5490; re-check stale-only 12:23:25Z: ACQ
  1.890/REL 1.854/orphans 36, possible-running 0 → STALE
  thật vẫn 36). Prune: **2 xóa** (cooldown-t56-round266 +
  cooldown-t8-round266; candidates python=find khớp; queue
  130 → 128; overdue >168h 40).
- **Suites: KHÔNG CHẠY đợt này** — ưu tiên O8 trọn + nộp 3
  cờ trước FREEZE (cửa DECODE giữ flush O8 tới 12:22Z). Ghi
  trung thực, không suy số suite.
- **DECODE-313:** marker DECODE-MEASURING xuất hiện trước
  11:44:45Z (phase-gate hold đầu tiên lúc flush attempt2
  11:44:45Z; gate-check 11:41:52Z còn PASS 2/2); watcher bỏ
  7 + 67 = 74 dòng poll (summary 11:47:53Z + 12:22:04Z); GO
  trước 12:22:04Z (gate-check post-o8 12:22:44Z PASS).
  **Ứng viên tự khai đối chiếu scan P3: 1 file
  daemon-append** — `replay-watch-313-gen81.log` birth
  11:40:20Z trước marker, watcher im suốt cửa (không ghi,
  chỉ summary sau khi cửa đóng). O8: attempt1+attempt2 xong
  trước/sát lúc marker xuất hiện; Chromium chạy 11:47:45Z
  trong cửa nhưng scratch ở /tmp/t56-313-run, flush về cây
  bị phase-gate hold (hold=72) tới sau GO — P3/T4/parent
  phán theo scan. Mọi ghi chủ động của T56 trước marker
  (kit/spawn gen81/verdict #330/STALE/prune/O8 start
  11:39–11:41Z) hoặc sau GO với gate-check `|| exit 1`
  (re-check/LIMITS/paths/.done).

## §2. POSTBOOT
### §2.1. #330 fa341ec0 PASS FINAL qua repair quan sát (đề xuất)
- STALL-OBSERVED 09:52:59Z, repair exit=0 09:59:09Z, poll0
  exit=0 09:59:38Z, dpkg 889/gst symlink 269. Verdict 968 B /
  `2913ac40`.
### §2.2. 186daf4c PASS qua replay đầy đủ quan sát
- REPLAY_DONE 11:40:20Z (trước spawn gen81), poll0 exit=0
  11:40:20Z, dpkg 1.569/269 thư mục thật. FINAL T56-314 khi
  boot chết.
- Boot cũ giữ nguyên (aggregate 312 §14.2(g): #328/#329 PASS
  FINAL qua replay đầy đủ, #330 repair quan sát — nay đề
  xuất PASS FINAL).

## §3. WATCHER
- **Gen80** poll cuối 10:29:11Z, không END. **Gen81**:
  spawn 11:40:20Z pid 8017 trên 186daf4c, đang chạy, END
  14:35:51Z, monitor-only. Khoảng không-watcher ghi được
  71m09s.

## §4. KIT round313-t56
- Kit dựng 11:39Z trước marker (copy kit 312, sed
  312→313/gen80→gen81/END 14:35:51Z 16/12, lock
  t56-round313, TMP8 /tmp/t56-313-run; script STALE/prune cửa
  sổ đợt 313 [11:35:51Z, 14:35:51Z) 16/12, bounds assert
  open/close−168h PASS; bash -n + py_compile PASS). O8
  re-baseline qua env T8_EXPECT_BOOT/T8_EXPECT_BTIME, không
  sửa kit.

## §5. O8 / BUNDLE
- Bundle FLIP `index-Y0EnfW16.js` **1.863.809 B / md5
  `59198dc7`** (từ DsQD9ZZ3 1.863.699 B/`6e67c686`);
  preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) poll=1** 11:41:52Z gst_so=269
  dpkg=1.569 inspect=1.624; WebKit **attempt1 exit=0 21/21**,
  attempt2 exit=0 21/21, Chromium 21/21; O8 DONE 12:19:02Z
  webkit1=0 webkit2=0 chromium=0 — FULL attempt1 phía T56;
  chuỗi O8 thuộc T8/parent.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 11:41:25Z: ACQ 1.889/REL 1.853/orphans 36, possible 0 →
  **STALE thật 36 (GIỮ 36, orphan mới nhất vẫn
  t8-round311 06:38:25Z)**; re-check 12:23:25Z orphans 36
  possible 0 → thật vẫn 36.
- Prune: queue 130 → 128; candidates python=find=
  [cooldown-t56-round266, cooldown-t8-round266]; **DELETED
  2**; overdue 40.

## §7. DECODE-313 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Marker xuất hiện trước 11:44:45Z (phase-gate hold đầu
  tiên), GO trước 12:22:04Z; watcher bỏ 74 dòng poll.
- T56: mọi ghi chủ động trước marker hoặc sau GO, gate-check
  `|| exit 1`. **Ứng viên tự khai: 1 daemon-append**
  (`replay-watch-313-gen81.log`, birth trước marker, im
  trong cửa DECODE) + O8 Chromium scratch /tmp trong cửa,
  flush hold tới sau GO — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#330 fa341ec0 chết trước 11:23:24Z, 186daf4c btime
  11:23:24Z hiện tại.** POSTBOOT: #330 PASS FINAL qua repair
  quan sát đề xuất; 186daf4c PASS qua replay đầy đủ quan
  sát.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Poll-PASS file t5-postboot-poll0-186daf4c.log khớp O8-GATE
  poll=1 cùng boot + REPLAY_DONE/OBSERVE-ONLY cùng dpkg
  1.569/gst 269. Verdict #330 khớp log gen80 đợt 312 trên
  đĩa. Bundle flip Y0EnfW16 ổn định qua hai lần kiểm 11:41Z
  + 12:22Z, preview.tsx không đổi.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-fa341ec0 (968 B/`2913ac40`) trong
  `round313-t56/`.
- `replay-watch-313-gen81.log` (spawn 186daf4c REPLAY_DONE
  + OBSERVE-ONLY 1.569/269, bỏ 74 dòng DECODE);
  `t5-postboot-poll0-186daf4c.log` exit=0 (poll-PASS O8
  gate).
- O8: gate poll-PASS poll=1 11:41:52Z gst_so=269 dpkg=1.569
  inspect=1.624; webkit attempt1=0 (21/21) attempt2=0
  (21/21) chromium=21/21; bundle Y0EnfW16 1.863.809
  B/`59198dc7`; preview.tsx `0160a9e2`; log `o8-313t56.log`,
  phase-gate kiem=79 hold=72.
- STALE/prune: queue 130 → 128, xóa 2; stale313-check.txt +
  prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 12:19:02Z trước FREEZE 13:35Z. POSTBOOT #330 PASS
  FINAL qua repair quan sát đề xuất; 186daf4c PASS qua
  replay đầy đủ quan sát.
- Watcher gen81 spawn 11:40:20Z đang chạy; khoảng
  không-watcher ghi được 71m09s.
- O8 T56 CHẠY TRỌN gate **poll-PASS thật**, FULL **attempt1**
  (webkit 0/0, chromium 21/21); chuỗi O8 parent/T8 phán.
- STALE GIỮ 36; prune xóa 2 queue 130 → 128. Suites không
  chạy. DECODE marker trước 11:44:45Z, GO trước 12:22:04Z;
  watcher bỏ 74 dòng poll; T56 ứng viên tự khai: 1
  daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND313_T56_LIMITS.md`; (2) `.done`
  cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round313-t56.txt`.
