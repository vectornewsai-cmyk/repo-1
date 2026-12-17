# PHASE9_ROUND314_T56_LIMITS.md — T56 đợt 314: POSTBOOT / watcher / STALE / O8

Đợt 314 mở sched 14:35:51Z 16/12/2026; FREEZE 16:35Z; hạn cứng
17:35Z. Neo aggregate 313 §14.2(g)(q): T56-314 = POSTBOOT
#331/#332 khi boot đã chết + watcher gen82 + O8 cross-check
trọn gate poll-PASS + STALE 36 + tự khai ứng viên đối chiếu
scan. **Boot mở đợt 041842c6-b9e0-41b7-9e31-7d8c3ce1eec2,
uptime -s 14:35:08Z** (T56 kiểm trực tiếp 14:37Z); reboot
giữa đợt 15:10:27Z → **boot hiện tại
1e5edbca-ff51-4713-946b-27596ff1679a, uptime -s 15:10:27Z**
(kiểm trực tiếp 15:11Z + 15:18Z). KHÔNG push, KHÔNG
release/tag, KHÔNG code giả/mock, không binary trong batch.
Mọi ghi chủ động của lane có gate-check
`gate-check-314t56.sh <label> || exit 1` trước khi ghi. Chỉ
đề xuất, parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #331 186daf4c = PASS FINAL qua replay hệ thống
  đầy đủ quan sát (đề xuất, parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-186daf4c-T56-314.txt` 869 B / md5
  `919e7f5b` (btime 11:23:24Z, gen81 spawn 11:40:20Z init
  dpkg 1.569/gst_sys 269 thư mục thật/cache 180/lists 37,
  REPLAY_DONE + poll0 exit=0 11:40:20Z, O8-GATE-PASS poll=1
  11:41:52Z; gen81 poll cuối 12:52:28Z dpkg 1.569/gst 269,
  không END; sống theo btime 11:23:24Z→12:51:57Z = 5.313 s).
- **POSTBOOT #332 1ad079bb = KHÔNG PASS FINAL (đề xuất,
  parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-1ad079bb-T56-314.txt` 786 B / md5
  `b685753a` (btime 12:51:57Z, không watcher bao phủ: gen81
  chết theo reboot, poll cuối 12:52:28Z trên 186daf4c, không
  NEWBOOT; T4-313 poll #119–121 13:10:29Z–13:11:59Z
  dpkg_lines=2 postboot_exit=1 gate0=khong-dat — replay
  không chạy, không repair quan sát, không poll-PASS; sống
  theo btime 12:51:57Z→14:35:08Z = 6.191 s nếu không boot
  trung gian không ghi nhận).
- **Boot mở đợt 041842c6:** dpkg 2/gst_sys 0 suốt quan sát,
  gen82 spawn 14:40:10Z pid 5420 init dpkg 2/gst 0/cache
  0/lists 3, chết theo reboot 15:10:27Z (sống theo btime
  2.119 s) — POSTBOOT thuộc T56-315/parent, dữ kiện: replay
  chưa chạy khi chết quan sát được.
- **Boot hiện tại 1e5edbca: PASS qua replay hệ thống đầy đủ
  quan sát** (gen82 respawn 15:18:15Z pid 4654 init dpkg
  2/gst 0/cache 0/lists 3; replay hệ thống chạy thật dpkg
  2→1.569 trong 15:22Z–15:39Z, **REPLAY_DONE 15:40:14Z
  dpkg 1.569/gst_sys 269/cache 180/lists 71, poll0 exit=0
  OBSERVE-ONLY DU DIEU KIEN**). FINAL thuộc T56-315/parent
  khi boot chết.
- **Watcher gen82:** spawn 14:40:10Z pid 5420 trên 041842c6,
  chết theo reboot 15:10:27Z; respawn 15:18:15Z pid 4654
  trên 1e5edbca, đang chạy, END 17:35:51Z, monitor-only.
  Khoảng không-watcher ghi được: gen81 poll cuối 12:52:28Z
  → gen82 spawn 14:40:10Z = 107m42s (6.462 s); gen82 chết
  15:10:27Z → respawn 15:18:15Z = 7m48s (DECODE marker còn
  trên đĩa tới GO 15:18:03Z, gate-check respawn 15:11:42Z
  FAIL đúng luật, không ghi).
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 — gate
  poll-PASS thật.** Driver start 15:41:35Z (gate-check PASS
  2/2, EXPECT_BOOT 1e5edbca/btime 1797433827,
  BOOT-CHECK-OK), lock t56-round314 acquire 15:41:36Z;
  **O8-GATE-PASS poll=1 15:44:31Z** (poll0-1e5edbca,
  gst_so=269 dpkg=1.569 inspect=1.624). WebKit **attempt1
  exit=0 21/21** 15:45:41Z, attempt2 exit=0 **21/21**
  15:46:47Z, Chromium **21/21** exit=0 15:47:50Z; **O8
  DONE 15:47:50Z webkit1=0 webkit2=0 chromium=0**. Trước
  FREEZE 16:35Z. Chuỗi O8 (313: 3) phía T56 đề xuất tăng
  nếu T8 cũng FULL attempt1 trọn — parent/T8 phán. Bundle
  giữ `index-Y0EnfW16.js` 1.863.809 B / md5 `59198dc7`
  (mtime 14:40Z, rebuild bởi lane khác, T56 kiểm trực tiếp
  15:49Z); preview.tsx `0160a9e2` không đổi.
- **STALE: GIỮ 36 (đề xuất, parent FINAL)** (check đầu
  14:41:18Z: ACQ 1.896/REL 1.860/orphans 36, unmatched REL
  0, possible-running 0, orphan mới nhất vẫn t8-round311
  ACQ 06:38:25Z port 5490; re-check stale-only 15:49:07Z:
  ACQ 1.903/REL 1.867/orphans 36, possible-running 0 →
  STALE thật vẫn 36). Prune: **0 xóa** (candidates
  python=find=[]; queue 129 → 129; overdue >168h 40).
- **Suites: KHÔNG CHẠY đợt này** — ưu tiên O8 trọn + nộp 3
  cờ trước FREEZE (reboot giữa đợt + DECODE tới 15:18Z).
  Ghi trung thực, không suy số suite.
- **DECODE-314:** marker xuất hiện sau poll gen82 14:43:11Z
  (watcher im, summary bỏ 6 dòng poll 14:46:42Z; marker D1
  mtime 14:46:43Z trên đĩa), GO 15:18:03Z (marker gỡ; qua
  reboot 15:10:27Z marker trên đĩa vẫn còn, gate-check
  15:11:42Z FAIL, T56 không ghi). **W1-314:** các cửa
  marker từ 15:49:49Z (15:49:49Z→GO 15:54:08Z,
  15:54:28Z→GO 15:58:34Z, cửa tiếp theo→GO 16:03:02Z),
  watcher bỏ dòng poll trong cửa (summary cửa đầu 7 dòng
  15:53:48Z; các cửa sau summary sau chốt), gate-check ghi
  LIMITS 15:49:56Z/15:54:58Z/15:59:32Z FAIL đúng luật,
  không ghi, chờ GO. **Ứng viên tự khai đối chiếu scan P3:
  1 file daemon-append** — `replay-watch-314-gen82.log`
  birth 14:40:10Z trước marker, watcher im suốt cửa
  DECODE/W1 (chỉ summary khi marker tạm vắng/GO). Mọi ghi
  chủ động của T56 trước marker (kit/spawn gen82/verdict
  #331/#332/STALE/prune 14:39–14:41Z) hoặc sau GO với
  gate-check `|| exit 1` (respawn/O8/re-check/LIMITS/
  paths/.done).

## §2. POSTBOOT
### §2.1. #331 186daf4c PASS FINAL qua replay đầy đủ (đề xuất)
- REPLAY_DONE/poll0 11:40:20Z dpkg 1.569/269, gen81 poll
  cuối 12:52:28Z. Verdict 869 B / `919e7f5b`.
### §2.2. #332 1ad079bb KHÔNG PASS FINAL (đề xuất)
- dpkg_lines=2 + postboot_exit=1 (T4-313 poll #119–121),
  không watcher/repair/poll-PASS. Verdict 786 B / `b685753a`.
### §2.3. 041842c6 / 1e5edbca
- 041842c6 dpkg 2/gst 0 khi chết 15:10:27Z; 1e5edbca PASS
  qua replay đầy đủ quan sát (REPLAY_DONE 15:40:14Z
  1.569/269, poll0 exit=0). FINAL T56-315 khi boot chết.
- Boot cũ giữ nguyên (aggregate 313 §14.2(g): #330 PASS
  FINAL qua repair, #331 replay quan sát — nay đề xuất PASS
  FINAL, #332 đề xuất KHÔNG PASS FINAL).

## §3. WATCHER
- **Gen81** poll cuối 12:52:28Z, không END. **Gen82**:
  spawn 14:40:10Z pid 5420 trên 041842c6, chết theo reboot
  15:10:27Z; respawn 15:18:15Z pid 4654 trên 1e5edbca,
  đang chạy, END 17:35:51Z, monitor-only. Khoảng
  không-watcher ghi được 107m42s + 7m48s.

## §4. KIT round314-t56
- Kit dựng 14:39Z trước marker (copy kit 313, sed
  313→314/gen81→gen82/END 17:35:51Z 16/12, lock
  t56-round314, TMP8 /tmp/t56-314-run, khôi phục đường
  marker round313 cạnh round314; script STALE/prune cửa sổ
  đợt 314 [14:35:51Z, 17:35:51Z) 16/12, bounds assert
  open/close−168h PASS; bash -n + py_compile PASS). O8
  re-baseline qua env T8_EXPECT_BOOT/T8_EXPECT_BTIME,
  không sửa kit.

## §5. O8 / BUNDLE
- Bundle giữ `index-Y0EnfW16.js` **1.863.809 B / md5
  `59198dc7`**; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) poll=1** 15:44:31Z gst_so=269
  dpkg=1.569 inspect=1.624; WebKit **attempt1 exit=0
  21/21**, attempt2 exit=0 21/21, Chromium 21/21; O8 DONE
  15:47:50Z webkit1=0 webkit2=0 chromium=0 — FULL attempt1
  phía T56; chuỗi O8 thuộc T8/parent.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 14:41:18Z: ACQ 1.896/REL 1.860/orphans 36, possible 0 →
  **STALE thật 36 (GIỮ 36, orphan mới nhất vẫn
  t8-round311 06:38:25Z)**; re-check 15:49:07Z orphans 36
  possible 0 → thật vẫn 36.
- Prune: queue 129 → 129; candidates python=find=[];
  **DELETED 0**; overdue 40.

## §7. DECODE-314 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- DECODE marker sau 14:43:11Z, D1 mtime 14:46:43Z, GO
  15:18:03Z; W1 các cửa từ 15:49:49Z, GO cuối quan sát
  16:03:02Z; watcher bỏ 6 dòng DECODE + 7 dòng W1 cửa đầu
  (các cửa sau summary sau chốt).
- T56: mọi ghi chủ động trước marker hoặc sau GO,
  gate-check `|| exit 1` (respawn thử 15:11:42Z + ghi
  LIMITS thử 15:49:56Z/15:54:58Z/15:59:32Z đều FAIL —
  không ghi). **Ứng viên tự khai: 1 daemon-append**
  (`replay-watch-314-gen82.log`, birth trước marker, im
  trong cửa DECODE/W1) — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#331 186daf4c chết sang #332 1ad079bb 12:51:57Z
  (§14.2-313(b)); #332 chết trước 041842c6 btime
  14:35:08Z; 041842c6 chết sang 1e5edbca btime 15:10:27Z
  giữa đợt.** POSTBOOT: #331 PASS FINAL qua replay đầy đủ
  đề xuất; #332 KHÔNG PASS FINAL đề xuất; 1e5edbca PASS
  qua replay đầy đủ quan sát.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Poll-PASS file t5-postboot-poll0-1e5edbca.log khớp
  O8-GATE poll=1 cùng boot + REPLAY_DONE/OBSERVE-ONLY cùng
  dpkg 1.569/gst 269. Verdict #331 khớp log gen81 đợt 313
  trên đĩa; verdict #332 khớp T4-313 poll dpkg_lines=2/
  postboot_exit=1. Bundle Y0EnfW16 + preview.tsx không đổi
  lúc kiểm 15:49Z.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-186daf4c (869 B/`919e7f5b`) +
  POSTBOOT_FINAL-1ad079bb (786 B/`b685753a`) trong
  `round314-t56/`.
- `replay-watch-314-gen82.log` (spawn 041842c6 init 2/0,
  bỏ dòng DECODE/W1 như §7, respawn 1e5edbca REPLAY_DONE +
  OBSERVE-ONLY 1.569/269); `t5-postboot-poll0-1e5edbca.log`
  exit=0 (poll-PASS O8 gate).
- O8: gate poll-PASS poll=1 15:44:31Z gst_so=269
  dpkg=1.569 inspect=1.624; webkit attempt1=0 (21/21)
  attempt2=0 (21/21) chromium=21/21; bundle Y0EnfW16
  1.863.809 B/`59198dc7`; preview.tsx `0160a9e2`; log
  `o8-314t56.log`, phase-gate kiem=8 hold=0.
- STALE/prune: queue 129 → 129, xóa 0; stale314-check.txt
  + prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 15:47:50Z trước FREEZE 16:35Z. POSTBOOT #331
  PASS FINAL qua replay đầy đủ đề xuất; #332 KHÔNG PASS
  FINAL đề xuất; 1e5edbca PASS qua replay đầy đủ quan sát.
- Watcher gen82 spawn 14:40:10Z + respawn 15:18:15Z đang
  chạy; khoảng không-watcher ghi được 107m42s + 7m48s.
- O8 T56 CHẠY TRỌN gate **poll-PASS thật**, FULL
  **attempt1** (webkit 0/0, chromium 21/21); chuỗi O8
  parent/T8 phán.
- STALE GIỮ 36; prune xóa 0 queue 129 → 129. Suites không
  chạy. DECODE GO 15:18:03Z, W1 GO cuối quan sát
  16:03:02Z; T56 ứng viên tự khai: 1 daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND314_T56_LIMITS.md`; (2)
  `.done` cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round314-t56.txt`.
