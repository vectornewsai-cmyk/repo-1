# PHASE9_ROUND311_T56_LIMITS.md — T56 đợt 311: POSTBOOT / watcher / STALE / O8

Đợt 311 mở sched 05:35:51Z 16/12/2026; FREEZE 07:35Z; hạn cứng
08:35Z. Neo aggregate 310 §14.2(g)(m)(q): T56-311 = POSTBOOT
#326 khi boot đã chết + watcher gen79 + O8 cross-check trọn
gate poll-PASS + STALE 35 + tự khai ứng viên đối chiếu scan.
**Boot mở đợt a3cc344b-c4a8-4d20-9b72-60f7cb5fb020, uptime -s
05:14:59Z 16/12** (worker mở đợt + T56 kiểm trực tiếp 05:37Z;
#326 11f004e3 đã chết). **Reboot giữa đợt:** a3cc344b chết
~06:41Z giữa repair, boot hiện tại
9fa6ae32-2ca3-4428-b39c-2253dab5e86a btime 06:41:02Z (số thứ
tự parent phán). DECODE-311: marker /tmp/DECODE-MEASURING
birth 05:45:14Z, watcher bỏ 3 + 93 dòng poll trong các cửa
(summary 05:46:22Z và 06:33:32Z), GO ~06:33:32Z. KHÔNG push,
KHÔNG release/tag, KHÔNG code giả/mock, không binary trong
batch. Mọi ghi chủ động của lane có gate-check
`gate-check-311t56.sh <label> || exit 1` trước khi ghi; trong
cửa DECODE lane chỉ đọc/chờ GO; repair/O8 chỉ chạy SAU GO.
Chỉ đề xuất, parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #326 11f004e3 = PASS FINAL qua repair quan sát
  (đề xuất, parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-11f004e3-T56-311.txt` 962 B / md5
  `c65de16a` (btime 01:53:24Z 16/12, gen78 spawn 02:39:06Z
  init dpkg 2/gst_sys 0/cache 0/lists 3, STALL-OBSERVED ngay
  spawn, T56-310 repair 03:38:20Z→03:57:28Z exit=0 dpkg
  889/gst_sys 269, poll0 exit=0 03:57:42Z DU DIEU KIEN đủ 13
  package, O8-GATE-PASS poll=1 03:58:03Z, gen78 poll cuối ghi
  được 05:15:02Z dpkg 889/gst 269/cache 123/lists 75, không
  END; sống ghi được 01:53:24Z→05:15:02Z = 12.098 s). PASS
  qua repair, KHÔNG phải replay hệ thống.
- **POSTBOOT a3cc344b = KHÔNG PASS FINAL (đề xuất, parent
  phán FINAL + số thứ tự)** — verdict
  `POSTBOOT_FINAL-a3cc344b-T56-311.txt` 940 B / md5
  `3e5a4126` (btime 05:14:59Z, gen79 spawn 05:40:21Z pid
  19108 init dpkg 2/gst_sys 0/cache 0/lists 3,
  STALL-OBSERVED 05:46:22Z boot_age 1.883 s frozen 642 s,
  check-only 05:40:54Z exit=1 CHUA DU, repair sau GO bắt đầu
  06:34:26Z: GST symlink debroot 269 xong, đang apt-get
  update thì reboot ~06:41Z cắt ngang — không RE-CHECK/poll0
  DU; gen79 poll cuối ghi được 06:41:35Z dpkg 2/gst_sys 269
  symlink/cache 0/lists 3, không END; sống ghi được
  05:14:59Z→06:41:35Z = 5.196 s). Replay không chạy suốt
  đời boot, repair không hoàn tất.
- **Boot hiện tại 9fa6ae32: replay hệ thống CHẠY ĐẦY ĐỦ**
  (gen79 respawn 06:42:37Z pid 2102 init dpkg 2/gst_sys
  0/cache 0/lists 3 apt replay đang chạy; dpkg 2→1.569,
  gst_sys 0→269 thư mục thật apt; REPLAY_DONE 06:58:25Z
  dpkg 1.569/gst_sys 269/cache 180/lists 71, poll0 watcher
  exit=0 06:58:26Z OBSERVE-ONLY; T56 poll0 check-only
  exit=0 06:58:19Z DU DIEU KIEN đủ 13 package, GST hệ thống
  269). PASS qua replay hệ thống quan sát — FINAL thuộc
  T56-312/parent khi boot chết.
- **Watcher gen79:** spawn 05:40:21Z pid 19108 trên
  a3cc344b, respawn 06:42:37Z pid 2102 trên 9fa6ae32, END
  08:35:51Z, monitor-only, poll hiện dpkg 1.569/gst_sys 269.
  Khoảng không-watcher: gen78 poll cuối ghi được 05:15:02Z →
  gen79 spawn 05:40:21Z = 25m19s (1.519 s); gen79 a3cc344b
  poll cuối 06:41:35Z → respawn 06:42:37Z = 62 s.
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 cả hai lượt —
  gate poll-PASS thật.** Driver start 06:58:30Z (gate-check
  PASS 2/2, re-baseline EXPECT_BOOT 9fa6ae32/btime
  1797403262, BOOT-CHECK-OK), lock t56-round311 acquire
  07:01:03Z; **O8-GATE-PASS poll=1 07:01:05Z**
  (poll0-9fa6ae32 sau replay đầy đủ, gst_so=269 dpkg=1.569
  inspect=1.624). WebKit **attempt1 exit=0 21/21** 07:02:27Z,
  attempt2 exit=0 **21/21** 07:03:51Z, Chromium **21/21**
  exit=0 07:04:57Z; **O8 DONE 07:04:57Z webkit1=0 webkit2=0
  chromium=0**; phase-gate kiem=8 hold=0. Trước FREEZE
  07:35Z. Chuỗi O8 (310: 0 → 1 FULL attempt1 hai lane) phía
  T56 đề xuất 1 → 2 nếu T8 cũng FULL attempt1 — parent/T8
  phán. Bundle `index-Dv4FYc5Y.js` 1.863.604 B / md5
  `42d07fbf` không đổi; preview.tsx `0160a9e2` không đổi.
- **STALE: GIỮ 35** (check đầu 05:40:46Z: ACQ 1.871/REL
  1.836/orphans 35, unmatched REL 0, possible-running 0,
  orphan mới nhất t56-round302 21:36:26Z 14/12; re-check
  stale-only 07:05:25Z: ACQ 1.880/REL 1.843/orphans 37,
  possible-running 2 đều t8-round311 đang chạy → STALE thật
  35). Prune: **2 xóa** (cooldown-t56-round264 +
  cooldown-t8-round264; candidates python=find khớp; queue
  130 → 128; overdue >168h 40).
- **Suites: KHÔNG CHẠY đợt này** — DECODE GO ~06:33Z +
  reboot giữa repair + chờ replay; ưu tiên O8 trọn + nộp 3
  cờ trước FREEZE. Ghi trung thực, không suy số suite.
- **DECODE-311:** marker birth 05:45:14Z; watcher bỏ 3 dòng
  (summary 05:46:22Z) + 93 dòng (summary 06:33:32Z); GO
  ~06:33:32Z. **Ứng viên tự khai đối chiếu scan P3: 1 file
  daemon-append** — `replay-watch-311-gen79.log` birth
  05:40:21Z trước marker, watcher im suốt các cửa (không
  ghi, chỉ summary sau khi cửa đóng). Mọi ghi chủ động của
  T56 trước marker (kit/spawn gen79/verdict #326/STALE/
  prune/check-only 05:40Z) hoặc sau GO với gate-check
  `|| exit 1` (repair/respawn/poll0/O8/verdict
  a3cc344b/LIMITS/paths/.done). Trong cửa lane chỉ đọc/chờ.
  P3/T4/parent phán theo scan.

## §2. POSTBOOT
### §2.1. #326 11f004e3 PASS FINAL qua repair (đề xuất)
- Repair exit=0 03:57:28Z, poll0 exit=0 03:57:42Z DU DIEU
  KIEN, dpkg 889/gst_sys 269 (GST symlink debroot). Không
  phải replay hệ thống. Verdict 962 B / `c65de16a`.
### §2.2. a3cc344b KHÔNG PASS FINAL (đề xuất)
- Replay không chạy (dpkg giữ 2, STALL-OBSERVED), repair bị
  reboot cắt ngang lúc apt-get update. Verdict 940 B /
  `3e5a4126`.
### §2.3. 9fa6ae32 PASS qua replay hệ thống đầy đủ (quan sát)
- REPLAY_DONE 06:58:25Z dpkg 1.569/gst_sys 269 thư mục thật,
  poll0 exit=0 06:58:19Z (T56) + 06:58:26Z (watcher)
  DU DIEU KIEN. FINAL T56-312 khi boot chết.
- Boot cũ giữ nguyên (#309 KHÔNG PASS FINAL, #310/#312/#313/
  #314/#315/#318/#320/#321 PASS FINAL, #311 KHÔNG PASS
  FINAL, #322 bc0490d0 PASS FINAL, #324 KHÔNG PASS FINAL,
  #325 PASS FINAL qua repair — aggregate 310 §14.2(g)).

## §3. WATCHER
- **Gen78** poll cuối 05:15:02Z, không END. **Gen79**: spawn
  05:40:21Z pid 19108 trên a3cc344b, respawn 06:42:37Z pid
  2102 trên 9fa6ae32, đang chạy, END 08:35:51Z,
  monitor-only. Khoảng không-watcher 25m19s + 62 s.

## §4. KIT round311-t56
- Kit dựng 05:40Z trước marker (copy kit 310, sed
  310→311/gen78→gen79/END 08:35:51Z 16/12, lock
  t56-round311, TMP8 /tmp/t56-311-run; marker 311 bổ sung
  vào gate/marker/phase-gate/watcher/verify; script
  STALE/prune cửa sổ đợt 311 [05:35:51Z, 08:35:51Z) 16/12,
  bounds assert open/close−168h PASS; bash -n + py_compile
  PASS). O8 re-baseline qua env T8_EXPECT_BOOT/T8_EXPECT_BTIME
  cho boot 9fa6ae32, không sửa kit.

## §5. O8 / BUNDLE
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`**
  không đổi; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) poll=1 07:01:05Z** gst_so=269
  dpkg=1.569 inspect=1.624 (sau replay đầy đủ); WebKit
  **attempt1 exit=0 21/21**, attempt2 exit=0 21/21, Chromium
  21/21; O8 DONE 07:04:57Z webkit1=0 webkit2=0 chromium=0 —
  FULL attempt1 phía T56; chuỗi O8 đề xuất 1 → 2 nếu T8
  khớp, thuộc T8/parent.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 05:40:46Z: ACQ 1.871/REL 1.836/orphans 35, possible 0 →
  **STALE thật 35 (GIỮ 35)**; re-check 07:05:25Z orphans 37
  possible 2 (t8-round311 chạy) → thật vẫn 35.
- Prune: queue 130 → 128; candidates python=find=
  [cooldown-t56-round264, cooldown-t8-round264]; **DELETED
  2**; overdue 40.

## §7. DECODE-311 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Marker birth 05:45:14Z; watcher bỏ 3 + 93 dòng poll,
  summary 05:46:22Z + 06:33:32Z; GO ~06:33:32Z.
- T56: mọi ghi chủ động trước marker hoặc sau GO, gate-check
  `|| exit 1`; repair/O8 sau GO. **Ứng viên tự khai: 1
  daemon-append** (`replay-watch-311-gen79.log`, birth trước
  marker, im trong cửa DECODE) — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#326 11f004e3 chết (gen78 poll cuối 05:15:02Z, không
  END), a3cc344b btime 05:14:59Z chết ~06:41Z giữa repair,
  9fa6ae32 btime 06:41:02Z hiện tại.** POSTBOOT: #326 PASS
  FINAL qua repair đề xuất; a3cc344b KHÔNG PASS FINAL đề
  xuất; 9fa6ae32 PASS qua replay đầy đủ quan sát.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Poll-PASS file t5-postboot-poll0-9fa6ae32.log khớp O8-GATE
  poll=1 cùng boot + REPLAY_DONE/OBSERVE-ONLY gen79 cùng
  dpkg 1.569/gst 269. Verdict #326 khớp log gen78 đợt 310
  trên đĩa. Bundle không flip qua hai reboot.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-11f004e3 (962 B/`c65de16a`) +
  POSTBOOT_FINAL-a3cc344b (940 B/`3e5a4126`) trong
  `round311-t56/`.
- `replay-watch-311-gen79.log` (spawn a3cc344b
  STALL-OBSERVED, bỏ 3+93 dòng DECODE, respawn 9fa6ae32,
  REPLAY_DONE + OBSERVE-ONLY 1.569/269);
  `t5-postboot-checkonly-a3cc344b.log` exit=1 CHUA DU;
  `t5-postboot-repair-a3cc344b.log` dở dang lúc reboot (GST
  symlink xong, apt-get update chưa xong);
  `t5-postboot-poll0-9fa6ae32.log` exit=0 DU DIEU KIEN
  (poll-PASS O8 gate).
- O8: gate poll-PASS poll=1 07:01:05Z gst_so=269 dpkg=1.569;
  webkit attempt1=0 (21/21) attempt2=0 (21/21) chromium=21/21;
  bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx
  `0160a9e2`; log `o8-311t56.log`, phase-gate kiem=8 hold=0.
- STALE/prune: queue 130 → 128, xóa 2; stale311-check.txt +
  prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 07:04:57Z trước FREEZE 07:35Z (GO ~06:33Z, reboot
  giữa repair, replay đầy đủ boot mới). POSTBOOT #326 PASS
  FINAL qua repair đề xuất; a3cc344b KHÔNG PASS FINAL đề
  xuất; 9fa6ae32 PASS qua replay đầy đủ quan sát.
- Watcher gen79 spawn 05:40:21Z + respawn 06:42:37Z đang
  chạy; khoảng không-watcher 25m19s + 62 s.
- O8 T56 CHẠY TRỌN gate **poll-PASS thật**, FULL **attempt1**
  (webkit 0/0, chromium 21/21); chuỗi O8 đề xuất 1 → 2 nếu
  T8 khớp, parent/T8 phán.
- STALE GIỮ 35; prune xóa 2 queue 130 → 128. Suites không
  chạy. DECODE marker 05:45:14Z, GO ~06:33Z; watcher bỏ
  3+93 dòng poll; T56 ứng viên tự khai: 1 daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND311_T56_LIMITS.md`; (2) `.done`
  cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round311-t56.txt`.
