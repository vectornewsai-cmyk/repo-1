# PHASE9_ROUND315_T56_LIMITS.md — T56 đợt 315: POSTBOOT / watcher / STALE / O8

Đợt 315 mở sched 17:35:51Z 16/12/2026; FREEZE 19:35Z; hạn cứng
20:35Z. Neo aggregate 314 §14.2(g)(m)(q): T56-315 = POSTBOOT
#333/#334 khi boot đã chết + watcher gen83 + O8 cross-check
trọn gate poll-PASS + STALE 36 + tự khai ứng viên đối chiếu
scan. **Boot hiện tại 54ee29a0-2f49-45cc-993f-fd5ec29f3704,
uptime -s 17:34:16Z** (T56 kiểm trực tiếp 17:36Z + 18:21Z;
boot #334 1e5edbca đã chết). KHÔNG push, KHÔNG release/tag,
KHÔNG code giả/mock, không binary trong batch. Mọi ghi chủ
động của lane có gate-check `gate-check-315t56.sh <label> ||
exit 1` thật trong cùng lệnh trước khi ghi. Chỉ đề xuất,
parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #333 041842c6 = KHÔNG PASS FINAL (đề xuất,
  parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-041842c6-T56-315.txt` 602 B / md5
  `69a88abd` (btime 14:35:08Z, chết sang #334 15:10:27Z,
  sống 2.119 s; gen82 spawn 14:40:10Z init dpkg 2/gst_sys
  0/cache 0/lists 3, 8 poll ghi được 14:40:10Z–14:46:42Z
  đều 2/0, sau đó DECODE nuốt poll tới khi chết; không
  REPLAY_DONE, không poll-PASS, không repair quan sát).
- **POSTBOOT #334 1e5edbca = PASS FINAL qua replay hệ thống
  đầy đủ quan sát (đề xuất, parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-1e5edbca-T56-315.txt` 903 B / md5
  `564e238b` (btime 15:10:27Z, chết sang 54ee29a0
  17:34:16Z, sống 8.629 s theo btime; REPLAY_DONE
  15:40:14Z dpkg 1.569/gst_sys 269/cache 180/lists 71,
  poll0 exit=0; poll ổn định tới poll cuối ghi được
  16:18:52Z, sau đó watcher im không END — khoảng
  4.524 s cuối đời không quan sát, ghi rõ caveat; O8 gate
  poll-PASS 15:44:31Z cùng boot đối chiếu khớp).
- **Boot hiện tại 54ee29a0: PASS qua replay hệ thống đầy đủ
  quan sát** (gen83 spawn 17:39:04Z pid 7013 init dpkg
  1.347/gst_sys 269/cache 180/lists 37 — replay đang chạy
  lúc spawn; dpkg 1.569 lúc 17:40:34Z, **REPLAY_DONE
  17:41:04Z dpkg 1.569/gst_sys 269/cache 180/lists 37,
  poll0 exit=0 OBSERVE-ONLY DU DIEU KIEN**). FINAL thuộc
  T56-316/parent khi boot chết.
- **Watcher gen83:** spawn 17:39:04Z pid 7013 trên
  54ee29a0, đang chạy, END 20:35:51Z, monitor-only.
  Khoảng không-watcher ghi được: gen82 poll cuối
  16:18:52Z → gen83 spawn 17:39:04Z = 80m12s (4.812 s),
  gồm 4.524 s cuối đời #334 + 288 s đầu boot hiện tại.
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 — gate
  poll-PASS thật.** Driver start 17:41:33Z (gate-check
  PASS 2/2, EXPECT_BOOT 54ee29a0/btime 1797442456,
  BOOT-CHECK-OK), lock t56-round315 acquire 17:41:33Z;
  **O8-GATE-PASS poll=1 17:41:33Z** (poll0-54ee29a0,
  gst_so=269 dpkg=1.569 inspect=1.624). WebKit **attempt1
  exit=0 21/21** 17:43:15Z; DECODE marker mở ngay sau đó,
  phase-gate MARKER-HOLD đúng luật (attempt1-flush
  TIMEOUT-1800s 18:13:19Z, scratch giữ /tmp; attempt2
  hold tiếp tới GO ~18:18:17Z; tổng kiem=77 hold=70
  mid-window=0), attempt2 exit=0 **21/21** 18:19:28Z,
  Chromium **21/21** exit=0 18:20:56Z; **O8 DONE
  18:20:56Z webkit1=0 webkit2=0 chromium=0**, lock nhả
  18:20:57Z giữ 2.364 s. Trước FREEZE 19:35Z. Chuỗi O8
  (314: 4) phía T56 đề xuất tăng nếu T8 cũng FULL
  attempt1 trọn — parent/T8 phán. Bundle giữ
  `index-Y0EnfW16.js` 1.863.809 B / md5 `59198dc7`
  (mtime 17:39Z rebuild bởi lane khác, hash/size không
  đổi, T56 kiểm trực tiếp 18:21Z); preview.tsx
  `0160a9e2` không đổi.
- **STALE: GIỮ 36 (đề xuất, parent FINAL)** (check đầu
  17:39:33Z: ACQ 1.906/REL 1.870/orphans 36, unmatched
  REL 0, possible-running 0, orphan mới nhất t8-round311
  ACQ 06:38:25Z port 5490; re-check stale-only
  18:21:27Z: ACQ 1.908/REL 1.871/orphans 37,
  possible-running 1 = t8-round312 ACQ 18:21:00Z đang
  giữ → STALE thật vẫn 36). Prune cửa sổ đợt 315
  [17:35:51Z, 20:35:51Z): **xóa 2**
  (cooldown-t56-round268 mtime 09/12 20:16:59Z +
  cooldown-t8-round268 09/12 20:19:56Z; python=find
  khớp), queue 130 → 128, overdue >168h 40.
- **Suites: KHÔNG CHẠY đợt này** — ưu tiên O8 trọn + nộp
  3 cờ trước FREEZE (DECODE giữ attempt2 tới 18:18Z).
  Ghi trung thực, không suy số suite.
- **DECODE-315:** marker xuất hiện sau poll gen83
  17:41:35Z (watcher im suốt cửa, summary bỏ 72 dòng
  poll 18:18:17Z), GO ~18:18:17Z; phase-gate O8 hold
  70 lần, không ghi/launch trong cửa. **W1-315:** chưa
  quan sát cửa nào tới lúc chốt 18:21Z. **Ứng viên tự
  khai đối chiếu scan P3: 1 file daemon-append** —
  `replay-watch-315-gen83.log` birth 17:39:04Z trước
  marker, watcher im suốt cửa DECODE (chỉ summary khi
  GO). Mọi ghi chủ động của T56 trước marker
  (kit/spawn gen83/verdict #333/#334/STALE/prune/O8
  attempt1 17:38–17:43Z) hoặc sau GO với gate-check
  `|| exit 1` (attempt2/Chromium/re-check/LIMITS/paths/
  .done); O8 driver tự phase-gate hold trong cửa.

## §2. POSTBOOT
### §2.1. #333 041842c6 KHÔNG PASS FINAL (đề xuất)
- dpkg 2/gst 0 suốt quan sát, không replay/poll-PASS/
  repair. Verdict 602 B / `69a88abd`.
### §2.2. #334 1e5edbca PASS FINAL qua replay đầy đủ (đề xuất)
- REPLAY_DONE 15:40:14Z 1.569/269, poll0 exit=0; caveat
  watcher im 16:18:52Z→chết 17:34:16Z. Verdict 903 B /
  `564e238b`.
### §2.3. 54ee29a0 (boot hiện tại)
- PASS qua replay đầy đủ quan sát (REPLAY_DONE
  17:41:04Z 1.569/269, poll0 exit=0). FINAL T56-316 khi
  boot chết.
- Boot cũ giữ nguyên (aggregate 314 §14.2(g): #331 PASS
  FINAL, #332 KHÔNG PASS FINAL — nay #333 đề xuất KHÔNG
  PASS FINAL, #334 đề xuất PASS FINAL qua replay).

## §3. WATCHER
- **Gen82** poll cuối 16:18:52Z, không END (nguyên nhân
  im chưa xác minh). **Gen83**: spawn 17:39:04Z pid 7013
  trên 54ee29a0, đang chạy, END 20:35:51Z, monitor-only.
  Khoảng không-watcher ghi được 80m12s.

## §4. KIT round315-t56
- Kit dựng 17:38Z trước marker (copy kit 314, sed
  314→315/gen82→gen83/END 20:35:51Z 16/12, lock
  t56-round315, TMP8 /tmp/t56-315-run; vá gate-check
  tách chuỗi marker gộp `"round315-t4/... $G/round313..."`
  thành 2 đường riêng + bổ sung marker round314 cạnh
  round315 trong gate-check/watcher/phase-gate/
  marker-gate; script STALE/prune cửa sổ đợt 315
  [17:35:51Z, 20:35:51Z) 16/12, bounds assert
  open/close−168h PASS; bash -n + py_compile PASS). O8
  re-baseline qua env T8_EXPECT_BOOT/T8_EXPECT_BTIME,
  không sửa kit.

## §5. O8 / BUNDLE
- Bundle giữ `index-Y0EnfW16.js` **1.863.809 B / md5
  `59198dc7`**; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) poll=1** 17:41:33Z gst_so=269
  dpkg=1.569 inspect=1.624; WebKit **attempt1 exit=0
  21/21** 17:43:15Z, DECODE hold đúng luật, attempt2
  exit=0 21/21 18:19:28Z, Chromium 21/21; O8 DONE
  18:20:56Z webkit1=0 webkit2=0 chromium=0 — FULL
  attempt1 phía T56; chuỗi O8 thuộc T8/parent.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 17:39:33Z: ACQ 1.906/REL 1.870/orphans 36, possible 0
  → **STALE thật 36 (GIỮ 36, orphan mới nhất
  t8-round311 06:38:25Z)**; re-check 18:21:27Z orphans
  37 possible 1 (t8 đang giữ) → thật vẫn 36.
- Prune: queue 130 → 128; candidates python=find=
  [cooldown-t56-round268, cooldown-t8-round268];
  **DELETED 2**; overdue 40.

## §7. DECODE-315 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- DECODE marker sau 17:41:35Z, GO ~18:18:17Z; watcher
  bỏ 72 dòng poll; O8 phase-gate hold 70, flush
  TIMEOUT-1800s đúng luật, mid-window=0. W1 chưa quan
  sát cửa nào tới 18:21Z.
- T56: mọi ghi chủ động trước marker hoặc sau GO,
  gate-check `|| exit 1` thật trong cùng lệnh.
  **Ứng viên tự khai: 1 daemon-append**
  (`replay-watch-315-gen83.log`, birth trước marker, im
  trong cửa DECODE) — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#333 041842c6 chết sang #334 1e5edbca 15:10:27Z
  (§14.2-314(b)); #334 chết trước boot hiện tại
  54ee29a0 btime 17:34:16Z.** POSTBOOT: #333 KHÔNG PASS
  FINAL đề xuất; #334 PASS FINAL qua replay đầy đủ đề
  xuất; 54ee29a0 PASS qua replay đầy đủ quan sát.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Poll-PASS file t5-postboot-poll0-54ee29a0.log khớp
  O8-GATE poll=1 cùng boot + REPLAY_DONE/OBSERVE-ONLY
  cùng dpkg 1.569/gst 269. Verdict #333 khớp log gen82
  đợt 314 trên đĩa; verdict #334 khớp REPLAY_DONE +
  poll0 đợt 314 + O8 gate 15:44:31Z. Bundle Y0EnfW16 +
  preview.tsx không đổi lúc kiểm 18:21Z. STALE re-check
  khớp lock nhả t56-round315 18:20:57Z trong vite-lock
  log (REL mới nhất).

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-041842c6 (602 B/`69a88abd`) +
  POSTBOOT_FINAL-1e5edbca (903 B/`564e238b`) trong
  `round315-t56/`.
- `replay-watch-315-gen83.log` (spawn 54ee29a0 init
  1.347/269, REPLAY_DONE + OBSERVE-ONLY 1.569/269, bỏ
  72 dòng DECODE); `t5-postboot-poll0-54ee29a0.log`
  exit=0 (poll-PASS O8 gate).
- O8: gate poll-PASS poll=1 17:41:33Z gst_so=269
  dpkg=1.569 inspect=1.624; webkit attempt1=0 (21/21)
  attempt2=0 (21/21) chromium=21/21; bundle Y0EnfW16
  1.863.809 B/`59198dc7`; preview.tsx `0160a9e2`; log
  `o8-315t56.log`, phase-gate kiem=77 hold=70
  mid-window=0.
- STALE/prune: queue 130 → 128, xóa 2;
  stale315-check.txt + prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 18:20:56Z trước FREEZE 19:35Z. POSTBOOT #333
  KHÔNG PASS FINAL đề xuất; #334 PASS FINAL qua replay
  đầy đủ đề xuất; 54ee29a0 PASS qua replay đầy đủ quan
  sát.
- Watcher gen83 spawn 17:39:04Z đang chạy; khoảng
  không-watcher ghi được 80m12s.
- O8 T56 CHẠY TRỌN gate **poll-PASS thật**, FULL
  **attempt1** (webkit 0/0, chromium 21/21); chuỗi O8
  parent/T8 phán.
- STALE GIỮ 36; prune xóa 2 queue 130 → 128. Suites
  không chạy. DECODE GO ~18:18:17Z, W1 chưa quan sát;
  T56 ứng viên tự khai: 1 daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND315_T56_LIMITS.md`; (2)
  `.done` cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round315-t56.txt`.
