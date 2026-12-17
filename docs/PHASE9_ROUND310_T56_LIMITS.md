# PHASE9_ROUND310_T56_LIMITS.md — T56 đợt 310: POSTBOOT / watcher / STALE / O8

Đợt 310 mở sched 02:35:51Z 16/12/2026; FREEZE 04:35Z; hạn cứng
05:35Z. Neo aggregate 309 §14.2(g)(m)(q) + §12 T56-309: T56-310 =
POSTBOOT #324/#325 khi boot đã chết + watcher gen78 + O8
cross-check trọn gate poll-PASS thật + STALE 35 + tự khai ứng
viên đối chiếu scan P3. **Boot mở đợt 11f004e3-7921-444b-8888-
b805e0310888, uptime -s 01:53:24Z 16/12** (worker mở đợt + T56
kiểm trực tiếp 02:37Z; 045ef44a đã chết). DECODE-310: marker
/tmp/DECODE-MEASURING birth 02:41:41Z, watcher bỏ 7 + 103 dòng
poll trong các cửa (summary 02:45:37Z và 03:37:47Z), GO trước
03:38:10Z (marker vắng lúc kiểm). KHÔNG push, KHÔNG
release/tag, KHÔNG code giả/mock, không binary trong batch.
Mọi ghi chủ động của lane có gate-check `gate-check-310t56.sh
<label> || exit 1` trước khi ghi; trong cửa DECODE lane chỉ
đọc/chờ GO; repair/O8 chỉ chạy SAU GO. Chỉ đề xuất, parent
FINAL.

## §1. TÓM TẮT
- **POSTBOOT #324 4c389910 = KHÔNG PASS FINAL (đề xuất, parent
  phán FINAL)** — verdict `POSTBOOT_FINAL-4c389910-T56-310.txt`
  889 B / md5 `b1af2924` (btime 20:34:59Z 15/12, gen77 spawn
  20:47:10Z init dpkg 2/gst_sys 0/cache 0/lists 3,
  STALL-OBSERVED 20:50:10Z, poll giữ 2/0 tới poll cuối
  21:57:21Z, bỏ 120 dòng poll trong cửa DECODE-309, không
  REPLAY_DONE/OBSERVE-ONLY/poll0 DU DIEU KIEN/END; sống ghi
  được 20:34:59Z→21:57:21Z = 4.942 s). Replay không chạy suốt
  đời boot.
- **POSTBOOT #325 045ef44a = PASS FINAL qua repair quan sát
  (đề xuất, parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-045ef44a-T56-310.txt` 1.191 B / md5
  `c9718961` (btime 21:57:00Z 15/12, gen77 respawn 22:00:15Z
  init dpkg 2/gst 0, check-only exit=1, T56-309 repair
  22:08:56Z→22:22:56Z exit=0 dpkg 889/gst_sys 269, poll0
  exit=0 22:23:07Z DU DIEU KIEN đủ 13 package, O8-GATE-PASS
  poll=15 22:23:27Z, OBSERVE-ONLY 22:23:54Z, poll cuối ghi
  được 23:00:36Z dpkg 889/gst 269, không END; sống ghi được
  21:57:00Z→23:00:36Z = 3.816 s). PASS qua repair, KHÔNG phải
  replay hệ thống.
- **Boot hiện tại 11f004e3: replay hệ thống cũng không tự
  chạy** (gen78 spawn 02:39:06Z pid 11231 init dpkg 2/gst_sys
  0/cache 0/lists 3, STALL-OBSERVED ngay lúc spawn boot_age
  2.742 s frozen 1.515 s; check-only 02:39:56Z exit=1 CHUA
  DU). Sau GO, T56 chạy `--repair` 03:38:20Z→03:57:28Z exit=0
  (GST symlink debroot 269 + apt-get update + cài 13 package,
  dpkg 889, RE-CHECK DU DIEU KIEN); poll0 check-only exit=0
  03:57:42Z DU DIEU KIEN. PASS qua repair quan sát — FINAL
  thuộc T56-311/parent khi boot chết.
- **Watcher gen78:** spawn 02:39:06Z pid 11231 trên 11f004e3,
  END 05:35:51Z, monitor-only, poll hiện dpkg 889/gst_sys 269.
  Khoảng không-watcher: gen77 poll cuối ghi được 23:00:36Z
  15/12 → gen78 spawn 02:39:06Z 16/12 = 3h38m30s (gồm cuối
  045ef44a + đầu 11f004e3; neo gen77 spawn 20:47:10Z respawn
  22:00:15Z, khoảng không-watcher đợt 309 là 51m23s).
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 cả hai lượt —
  gate poll-PASS thật.** Driver start 03:57:52Z (gate-check
  PASS 2/2, re-baseline EXPECT_BOOT 11f004e3/btime 1797386004,
  BOOT-CHECK-OK), lock t56-round310 chờ T8 11 s, acquire
  03:58:03Z; **O8-GATE-PASS poll=1 03:58:03Z** (poll0-11f004e3
  sau repair, gst_so=269 dpkg=889). WebKit **attempt1 exit=0
  21/21** 04:00:16Z, attempt2 exit=0 **21/21** 04:02:11Z,
  Chromium **21/21** exit=0 04:03:19Z; **O8 DONE 04:03:20Z
  webkit1=0 webkit2=0 chromium=0**; phase-gate kiem=8 hold=0.
  Trước FREEZE 04:35Z. Chuỗi O8 (309: GIỮ 0, T56 attempt1
  exit=2 → attempt2) phía T56 đề xuất 0 → 1 nếu T8 cũng FULL
  attempt1 — parent/T8 phán. Bundle `index-Dv4FYc5Y.js`
  1.863.604 B / md5 `42d07fbf` không đổi; preview.tsx
  `0160a9e2` không đổi.
- **STALE: GIỮ 35** (check 02:39:31Z: ACQ 1.864/REL 1.829/
  orphans 35, unmatched REL 0, possible-running 0, orphan mới
  nhất t56-round302 21:36:26Z 14/12; ACQ/REL mới nhất
  t8-round309 22:34:38Z/22:40:14Z 15/12). Prune: **2 xóa**
  (cooldown-t56-round263 + cooldown-t8-round263; candidates
  python=find khớp; queue 130 → 128; overdue >168h 40).
- **Suites: KHÔNG CHẠY đợt này** — DECODE GO ~03:37Z + repair
  19 phút; ưu tiên O8 trọn + nộp 3 cờ trước FREEZE. Ghi trung
  thực, không suy số suite.
- **DECODE-310:** marker birth 02:41:41Z; watcher bỏ 7 dòng
  (summary 02:45:37Z) + 103 dòng (summary 03:37:47Z); GO
  trước 03:38:10Z. **Ứng viên tự khai đối chiếu scan P3: 1
  file daemon-append** — `replay-watch-310-gen78.log` birth
  02:39:06Z trước marker, watcher im suốt các cửa (không ghi,
  chỉ summary sau khi cửa đóng). Mọi ghi chủ động của T56
  trước marker (kit/spawn gen78/verdict/STALE/prune/check-only
  02:37–02:40Z) hoặc sau GO với gate-check `|| exit 1`
  (repair/poll0/O8/LIMITS/paths/.done). Trong cửa lane chỉ
  đọc/chờ. P3/T4/parent phán theo scan.

## §2. POSTBOOT
### §2.1. #324 4c389910 KHÔNG PASS FINAL (đề xuất)
- Replay không chạy suốt đời boot, dpkg 2/gst 0, STALL-OBSERVED
  — KHÔNG PASS FINAL đề xuất. Verdict 889 B / `b1af2924`.
### §2.2. #325 045ef44a PASS FINAL qua repair (đề xuất)
- Repair exit=0 22:22:56Z, poll0 exit=0 22:23:07Z DU DIEU
  KIEN, dpkg 889/gst_sys 269 (GST symlink debroot). Không phải
  replay hệ thống. Verdict 1.191 B / `c9718961`.
### §2.3. 11f004e3 PASS qua repair (quan sát)
- Repair exit=0 03:57:28Z, poll0 exit=0 03:57:42Z DU DIEU
  KIEN, dpkg 889/gst_sys 269. Không phải replay hệ thống;
  FINAL T56-311 khi boot chết.
- Boot cũ giữ nguyên (#309 KHÔNG PASS FINAL, #310/#312/#313/
  #314/#315/#318/#320/#321 PASS FINAL, #311 KHÔNG PASS FINAL,
  #322 bc0490d0 PASS FINAL, fb8d0a5b không-watcher — aggregate
  309 §14.2(g)).

## §3. WATCHER
- **Gen77** poll cuối 23:00:36Z 15/12, không END. **Gen78**:
  spawn 02:39:06Z pid 11231 trên 11f004e3, đang chạy, END
  05:35:51Z, monitor-only. Khoảng không-watcher 3h38m30s.

## §4. KIT round310-t56
- Kit dựng 02:37–02:39Z trước marker (copy kit 309, sed
  309→310/gen77→gen78/END 05:35:51Z 16/12, lock t56-round310,
  TMP8 /tmp/t56-310-run; marker 310 bổ sung vào gate/marker/
  phase-gate/watcher/verify; script STALE/prune cửa sổ đợt
  310 [02:35:51Z, 05:35:51Z) 16/12, bounds assert
  open/close−168h PASS). O8 re-baseline qua env
  T8_EXPECT_BOOT/T8_EXPECT_BTIME cho boot 11f004e3, không sửa
  kit.

## §5. O8 / BUNDLE
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`**
  không đổi; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) poll=1 03:58:03Z** gst_so=269
  dpkg=889 (sau repair); WebKit **attempt1 exit=0 21/21**,
  attempt2 exit=0 21/21, Chromium 21/21; O8 DONE 04:03:20Z
  webkit1=0 webkit2=0 chromium=0 — FULL attempt1 phía T56;
  chuỗi O8 đề xuất 0 → 1 nếu T8 khớp, thuộc T8/parent.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 02:39:31Z: ACQ 1.864/REL 1.829/orphans 35, possible 0 →
  **STALE thật 35 (GIỮ 35)**.
- Prune: queue 130 → 128; candidates python=find=
  [cooldown-t56-round263, cooldown-t8-round263]; **DELETED
  2**; overdue 40.

## §7. DECODE-310 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Marker birth 02:41:41Z; watcher bỏ 7 + 103 dòng poll,
  summary 02:45:37Z + 03:37:47Z; GO trước 03:38:10Z.
- T56: mọi ghi chủ động trước marker hoặc sau GO, gate-check
  `|| exit 1`; repair/O8 sau GO. **Ứng viên tự khai: 1
  daemon-append** (`replay-watch-310-gen78.log`, birth trước
  marker, im trong cửa DECODE) — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#324 4c389910 chết, #325 045ef44a chết (poll cuối gen77
  23:00:36Z, không END), 11f004e3 btime 01:53:24Z hiện tại.**
  POSTBOOT: #324 KHÔNG PASS FINAL đề xuất; #325 PASS FINAL
  qua repair đề xuất; 11f004e3 PASS qua repair quan sát.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Poll-PASS file t5-postboot-poll0-11f004e3.log khớp O8-GATE
  poll=1 cùng boot. Verdict #324/#325 khớp log gen77 đợt 309
  trên đĩa. Bundle không flip qua reboot.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-4c389910 (889 B/`b1af2924`) +
  POSTBOOT_FINAL-045ef44a (1.191 B/`c9718961`) trong
  `round310-t56/`.
- `replay-watch-310-gen78.log` (spawn 11f004e3, STALL-OBSERVED,
  bỏ 7+103 dòng DECODE); `t5-postboot-checkonly-11f004e3.log`
  exit=1 CHUA DU; `t5-postboot-repair-11f004e3.log` exit=0 DU
  DIEU KIEN; `t5-postboot-poll0-11f004e3.log` exit=0 DU DIEU
  KIEN (poll-PASS O8 gate).
- O8: gate poll-PASS poll=1 03:58:03Z gst_so=269 dpkg=889;
  webkit attempt1=0 (21/21) attempt2=0 (21/21) chromium=21/21;
  bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx
  `0160a9e2`; log `o8-310t56.log`, phase-gate kiem=8 hold=0.
- STALE/prune: queue 130 → 128, xóa 2; stale310-check.txt +
  prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 04:03:20Z trước FREEZE 04:35Z (GO ~03:37Z).
  POSTBOOT #324 KHÔNG PASS FINAL đề xuất (replay không chạy);
  #325 PASS FINAL qua repair đề xuất; 11f004e3 PASS qua repair
  quan sát.
- Watcher gen78 spawn 02:39:06Z đang chạy; khoảng
  không-watcher 3h38m30s.
- O8 T56 CHẠY TRỌN gate **poll-PASS thật**, FULL **attempt1**
  (webkit 0/0, chromium 21/21); chuỗi O8 đề xuất 0 → 1 nếu T8
  khớp, parent/T8 phán.
- STALE GIỮ 35; prune xóa 2 queue 130 → 128. Suites không
  chạy. DECODE marker 02:41:41Z, GO ~03:37Z; watcher bỏ
  7+103 dòng poll; T56 ứng viên tự khai: 1 daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND310_T56_LIMITS.md`; (2) `.done`
  cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round310-t56.txt`.
