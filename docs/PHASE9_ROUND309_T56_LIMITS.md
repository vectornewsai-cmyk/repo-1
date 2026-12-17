# PHASE9_ROUND309_T56_LIMITS.md — T56 đợt 309: POSTBOOT / watcher / STALE / O8

Đợt 309 mở sched 20:35:51Z 15/12/2026; FREEZE 22:35Z; hạn cứng
23:35Z. Neo aggregate 308 §14.2(g)(q) + §12 T56-308: T56-309 =
POSTBOOT bc0490d0 khi boot đã chết + watcher gen77 + O8
cross-check trọn gate poll-PASS + STALE 35 + tự khai ứng viên đối
chiếu scan. **Hai reboot trong đời đợt:** boot mở đợt 4c389910
btime 20:34:59Z chết, boot hiện tại 045ef44a btime 21:57:00Z
(T56 kiểm trực tiếp; số thứ tự boot/reboot parent phán).
DECODE-309: marker /tmp/DECODE-MEASURING birth 20:55:50Z → GO
21:56:16Z (driver-309 P3 log, trap). KHÔNG push, KHÔNG
release/tag, KHÔNG code giả/mock, không binary trong batch. Mọi
ghi chủ động của lane có gate-check `gate-check-309t56.sh
<label> || exit 1` trước khi ghi; trong cửa DECODE lane chỉ
đọc/chờ GO; O8 chỉ chạy SAU GO. Chỉ đề xuất, parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT bc0490d0 = PASS FINAL (đề xuất, parent phán
  FINAL)** — verdict `POSTBOOT_FINAL-bc0490d0-T56-309.txt`
  1.133 B / md5 `d05bbba2` (gen76 spawn 17:56:03Z, replay đầy đủ
  dpkg 1.569/gst_sys 269/cache 180/lists 37, REPLAY_DONE
  19:06:57Z, check-only exit=0 19:06:58Z OBSERVE-ONLY, poll0
  DU DIEU KIEN đủ 13 package, O8 hai lane đợt 308 FULL attempt2
  trên boot này, poll cuối 19:55:47Z FULL, không END; sống ghi
  được 17:43:11Z→19:55:47Z = 7.956 s). PASS qua replay đầy đủ.
- **fb8d0a5b (btime 19:55:15Z): KHÔNG bằng chứng POSTBOOT** —
  gen76 chết theo reboot, không watcher/poll nào trong đời boot
  (khớp T5-309 0/0 mẫu); đề xuất ghi không-watcher/không mẫu như
  #319, parent FINAL cách tính chuỗi.
- **4c389910 (btime 20:34:59Z): replay KHÔNG chạy suốt đời
  boot** — gen77 spawn 20:47:10Z pid 8755 init dpkg 2/gst_sys
  0/cache 0/lists 3, STALL-OBSERVED 20:50:10Z, poll giữ 2/0 tới
  poll cuối 21:57:21Z, bỏ 120 dòng poll trong cửa DECODE
  (summary 21:56:20Z), không REPLAY_DONE/END. POSTBOOT đề xuất:
  KHÔNG PASS (không replay), parent FINAL khi boot đã chết.
- **045ef44a (btime 21:57:00Z, boot hiện tại): replay hệ thống
  cũng không tự chạy** (dpkg 2/gst 0 lúc respawn gen77
  22:00:15Z pid 3463; check-only 22:08:44Z exit=1 CHUA DU).
  T56 chạy `--repair` 22:08:56Z→22:22:56Z exit=0 (GST symlink
  debroot 269 + apt-get update + cài 13 package, dpkg 889,
  RE-CHECK DU DIEU KIEN); poll0 check-only exit=0 22:23:07Z
  DU DIEU KIEN. Đây là PASS qua repair, KHÔNG phải replay hệ
  thống — FINAL thuộc T56-310/parent khi boot chết.
- **Watcher gen77:** spawn 20:47:10Z trên 4c389910, chết theo
  reboot, respawn 22:00:15Z pid 3463 trên 045ef44a, END
  23:35:51Z, monitor-only, poll hiện dpkg 889/gst_sys 269.
  Khoảng không-watcher: gen76 poll cuối 19:55:47Z → gen77 spawn
  20:47:10Z = 51m23s (gồm fb8d0a5b + đầu 4c389910); respawn gap
  poll cuối 21:57:21Z → 22:00:15Z = 2m54s.
- **O8 cross-check T56: CHẠY TRỌN, FULL trên attempt2 — gate
  poll-PASS thật.** Driver start 22:04:24Z (gate-check PASS 2/2,
  re-baseline EXPECT_BOOT 045ef44a/btime 1797371820, BOOT-CHECK-OK),
  lock t56-round309 chờ T8 183 s, acquire 22:07:30Z; gate poll
  1–14 postboot=0 (replay stall), **O8-GATE-PASS poll=15
  22:23:27Z** (poll0-045ef44a sau repair, gst_so=269 dpkg=889).
  WebKit **attempt1 exit=2** 22:23:52Z (harness page.goto
  Connection refused 127.0.0.1:5560, chưa vào test), S1 probe
  ok, attempt2 exit=0 **21/21** 22:25:34Z, Chromium **21/21**
  exit=0 22:26:45Z; **O8 DONE 22:26:45Z webkit1=2 webkit2=0
  chromium=0**; phase-gate kiem=10 hold=0. Trước FREEZE 22:35Z.
  Chuỗi O8 (308: 0) đề xuất GIỮ 0 (không FULL attempt1) —
  parent/T8 phán. Bundle `index-Dv4FYc5Y.js` 1.863.604 B / md5
  `42d07fbf` không đổi; preview.tsx `0160a9e2` không đổi.
- **STALE: GIỮ 35** (check 20:48:17Z: ACQ 1.858/REL 1.823/
  orphans 35, unmatched REL 0, possible-running 0, orphan mới
  nhất t56-round302 21:36:26Z 14/12; ACQ/REL mới nhất
  t8-round308 19:37:05Z/19:43:02Z). Prune: **2 xóa**
  (cooldown-t56-round261 + cooldown-t8-round261; candidates
  python=find khớp sau khi vá find-bounds; queue 130 → 128;
  overdue >168h 38).
- **Suites: KHÔNG CHẠY đợt này** — DECODE GO muộn 21:56:16Z +
  reboot + replay stall/repair; ưu tiên O8 trọn + nộp 3 cờ
  trước FREEZE. Ghi trung thực, không suy số suite.
- **DECODE-309:** marker 20:55:50Z → GO 21:56:16Z. **Ứng viên
  tự khai đối chiếu scan P3: 1 file daemon-append** —
  `replay-watch-309-gen77.log` birth 20:47:10Z trước marker,
  watcher bỏ 120 dòng poll trong cửa DECODE (summary 21:56:20Z
  sau GO), im suốt cửa (không ghi). Mọi ghi chủ động của T56
  trước marker (kit/spawn gen77/verdict/STALE/prune
  20:46–20:48Z) hoặc sau GO với gate-check `|| exit 1`
  (respawn/repair/O8/LIMITS/paths/.done). Trong cửa lane chỉ
  đọc/chờ. P3/T4/parent phán theo scan.

## §2. POSTBOOT
### §2.1. bc0490d0 PASS FINAL (đề xuất)
- bc0490d0: PASS qua replay đầy đủ 1.569/269, poll0 exit=0 —
  PASS FINAL đề xuất. Verdict 1.133 B / `d05bbba2`.
### §2.2. fb8d0a5b / 4c389910 không replay
- fb8d0a5b: 0 poll/0 mẫu — không-watcher đề xuất.
- 4c389910: gen77 chứng kiến dpkg 2/gst 0 suốt đời boot,
  STALL-OBSERVED — KHÔNG PASS đề xuất, parent FINAL.
### §2.3. 045ef44a PASS qua repair (quan sát)
- Repair exit=0 22:22:56Z, poll0 exit=0 22:23:07Z DU DIEU KIEN,
  dpkg 889/gst_sys 269 (GST symlink debroot). Không phải replay
  hệ thống; FINAL T56-310 khi boot chết.
- Boot cũ giữ nguyên (#309 KHÔNG PASS FINAL, #310/#312/#313/
  #314/#315/#318/#320/#321 PASS FINAL, #311 KHÔNG PASS FINAL —
  aggregate 308 §14.2(g)).

## §3. WATCHER
- **Gen76** chết theo reboot cuối 308. **Gen77**: spawn
  20:47:10Z pid 8755 trên 4c389910, respawn 22:00:15Z pid 3463
  trên 045ef44a, đang chạy, END 23:35:51Z, monitor-only.
  Khoảng không-watcher 51m23s + respawn gap 2m54s.

## §4. KIT round309-t56
- Kit dựng 20:46Z trước marker (copy kit 308, sed 308→309/
  gen76→gen77/END 23:35:51Z, lock t56-round309, TMP8
  /tmp/t56-309-run; script STALE/prune vá cửa sổ đợt 309 +
  find-bounds, bounds assert open/close−168h PASS). O8
  re-baseline qua env T8_EXPECT_BOOT/T8_EXPECT_BTIME cho boot
  045ef44a, không sửa kit.

## §5. O8 / BUNDLE
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`**
  không đổi; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) poll=15 22:23:27Z** gst_so=269
  dpkg=889 (sau repair); WebKit **attempt1 exit=2** (Connection
  refused, harness), attempt2 exit=0 21/21, Chromium 21/21; O8
  DONE 22:26:45Z webkit1=2 webkit2=0 chromium=0 — FULL trên
  attempt2, không FULL attempt1; chuỗi O8 đề xuất GIỮ 0,
  thuộc T8/parent.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 20:48:17Z: ACQ 1.858/REL 1.823/orphans 35, possible 0 →
  **STALE thật 35 (GIỮ 35)**.
- Prune: queue 130 → 128; candidates python=find=
  [cooldown-t56-round261, cooldown-t8-round261]; **DELETED
  2**; overdue 38.

## §7. DECODE-309 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Marker 20:55:50Z; GO 21:56:16Z. Watcher bỏ 120 dòng poll,
  summary 21:56:20Z.
- T56: mọi ghi chủ động trước marker hoặc sau GO, gate-check
  `|| exit 1`; O8/repair sau GO. **Ứng viên tự khai: 1
  daemon-append** (`replay-watch-309-gen77.log`, birth trước
  marker, im trong cửa DECODE) — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **bc0490d0 chết, fb8d0a5b btime 19:55:15Z chết không watcher,
  4c389910 btime 20:34:59Z chết sau GO, 045ef44a btime
  21:57:00Z hiện tại.** POSTBOOT: bc0490d0 PASS FINAL đề xuất;
  fb8d0a5b không-watcher; 4c389910 KHÔNG PASS đề xuất (replay
  stall suốt đời); 045ef44a PASS qua repair quan sát.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- DECODE khung khớp driver-309 P3 trên đĩa (marker 20:55:50Z,
  GO 21:56:16Z). Poll-PASS file t5-postboot-poll0-045ef44a.log
  khớp O8-GATE poll=15 cùng boot. Replay bc0490d0 khớp T5-309.
  Bundle không flip qua các reboot.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-bc0490d0 (1.133 B/`d05bbba2`) trong
  `round309-t56/`.
- `replay-watch-309-gen77.log` (spawn 4c389910 + respawn
  045ef44a, bỏ 120 dòng DECODE, STALL-OBSERVED);
  `t5-postboot-repair-045ef44a.log` exit=0 DU DIEU KIEN;
  `t5-postboot-poll0-045ef44a.log` exit=0 DU DIEU KIEN
  (poll-PASS O8 gate).
- O8: gate poll-PASS poll=15 22:23:27Z gst_so=269 dpkg=889;
  webkit attempt1=2 (Connection refused) attempt2=0 (21/21)
  chromium=21/21; bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`;
  preview.tsx `0160a9e2`; log `o8-309t56.log`,
  phase-gate kiem=10 hold=0.
- STALE/prune: queue 130 → 128, xóa 2; stale309-check.txt +
  prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 22:26:45Z trước FREEZE 22:35Z (GO 21:56:16Z).
  POSTBOOT bc0490d0 PASS FINAL đề xuất (replay đầy đủ
  1.569/269); fb8d0a5b không-watcher; 4c389910 KHÔNG PASS đề
  xuất (replay stall); 045ef44a PASS qua repair quan sát.
- Watcher gen77 spawn 20:47:10Z + respawn 22:00:15Z đang chạy;
  khoảng không-watcher 51m23s + 2m54s.
- O8 T56 CHẠY TRỌN gate **poll-PASS thật**, FULL trên
  **attempt2** (webkit 2/0, chromium 21/21; attempt1 harness
  Connection refused); chuỗi O8 đề xuất GIỮ 0, parent/T8 phán.
- STALE GIỮ 35; prune xóa 2 queue 130 → 128. Suites không
  chạy. DECODE GO 21:56:16Z; watcher bỏ 120 dòng poll; T56 ứng
  viên tự khai: 1 daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND309_T56_LIMITS.md`; (2) `.done`
  cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round309-t56.txt`.
