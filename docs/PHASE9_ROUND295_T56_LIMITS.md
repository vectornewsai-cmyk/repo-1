# PHASE9_ROUND295_T56_LIMITS.md — T56 đợt 295: POSTBOOT / watcher / STALE / O8 / suites

Đợt 295 mở 20:35:51Z 13/12/2026 (03:35:51 +07 14/12); FREEZE 22:35Z; hạn cứng
23:35Z. Neo aggregate 294 §14.2(q): T56-295 = POSTBOOT #296 FINAL + watcher
gen kế + O8 cross-check trọn + STALE. Boot mở đợt affda28f-930b-458b-aa1e-
c78c310f5299 btime 20:35:01Z (50 s trước đợt mở, khả năng #297, reboot khả
năng #116 — GAP §221). DECODE-295: marker birth 20:43:21Z (3 đường), driver
20:47:56Z, long OK 20:55:21Z, a 21:20:52Z, b 21:29:53Z, c 21:39:14Z,
d 21:49:51Z, **GO 21:49:51Z** (driver-295.log). W1: không thấy marker W1 ở
mọi đường kiểm tới lúc chốt (~22:07Z). KHÔNG push, KHÔNG release/tag, KHÔNG
code giả/mock, không binary trong batch. Mọi ghi của T56 có gate-check
`gate-check-295t56.sh <label> || exit 1` kiểm MỌI đường marker DECODE/W1 +
biến thể -MEASURING/-ACTIVE (repo-1, hidden_files, /tmp, repo-1/hidden_files,
round295/294/293/292-t4/p3 + lịch sử) trước khi ghi. Tự khai process redirect
stdout còn sống khi marker lên 20:43:21Z: watcher gen60 (pid 5633, log tự
nuốt trong cửa DECODE/W1, 252 dòng poll bỏ ghi); không process ghi nào khác
của T56 trong cửa.

## §1. TÓM TẮT
- **POSTBOOT #296 = PASS FINAL (đề xuất, parent phán FINAL)** (2f5e76e4,
  btime 18:00:21Z, chết 20:35:01Z, sống 9.280 s; gen59 REPLAY_DONE +
  poll0 exit=0 18:23:54Z dpkg 1.569/gst_sys 269/cache 180/lists 37, GST
  isomp4+libav PASS, apt đủ 13 gói; 88/88 poll FULL tới dòng cuối
  19:19:16Z, log dừng không END — đuôi mù 19:19:16Z→20:35:01Z, khớp T5-295
  Replay #296 FULL; O8-294 gate poll-PASS thật 18:25:06Z trên boot này).
  Verdict `round295-t56/POSTBOOT_FINAL-2f5e76e4-T56-295.txt` 655 B /
  `dc632e44`.
- **Boot hiện tại affda28f (khả năng #297): CHƯA PASS — REPLAY STALL.**
  Gen60 spawn 20:38:19Z init dpkg 2/gst_sys 0/cache 0/lists 3; dpkg giữ
  nguyên 2 dòng, gst_sys 0 tới lúc chốt ~22:07Z (boot_age >5.500 s);
  STALL-OBSERVED 21:50:20Z (boot_age 4.519 s, frozen 4.472 s) MONITOR-ONLY
  không repair theo luật đứng; selfcheck 20:39:00Z lib 0/6, plugin dir 0,
  gst-inspect VẮNG. T4 gate0 poll cùng kết luận CHUA DU (thiếu 13 gói).
  FINAL thuộc T56-296 khi boot chết / replay xong.
- **Watcher: gen59** log cuối 19:19:16Z không END (END kế hoạch 20:35:51Z;
  lan dừng cùng sampler/marker-watch ~19:19Z khi boot còn sống — T5-295);
  **gen60** (pid 5633, spawn 20:38:19Z trên affda28f trước marker) đang
  chạy, END 23:35:51Z, log `replay-watch-295-gen60.log`, 252 dòng poll bỏ
  ghi trong DECODE (W1-SKIP-SUMMARY 21:50:20Z). Khoảng không-watcher ghi
  được gen59→gen60: 19:19:16Z→20:38:19Z = **79m03s** (4.743 s).
- **O8 cross-check T56: NOT RUN — GATE-FAIL (không chạy trên boot lạnh,
  F-217-T8-1).** Gate trọn ba route đều đóng tới lúc chốt: (i) không
  POSTBOOT_PASS* cho affda28f; (ii) không poll-PASS `*-postboot-poll*-
  affda28f.log` (poll0 chưa chạy vì replay stall, gst_sys=0 dù debroot
  269); (iii) thay-thế-chuẩn harness đóng — T8 harness webkit 84l10
  exit=1 21:58:21Z (E4 FAIL) trên chính boot affda28f, không ALL DONE
  0/0/0. Bundle `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` không
  đổi; preview.tsx md5 `0160a9e2` không đổi. Chuỗi O8 (0→1 đợt 294) thuộc
  T8/parent phán với NOT RUN này; T56 không claim PASS/FAIL sản phẩm.
  Không launch o8-driver poll 45 phút giữ vite-lock qua FREEZE chặn lane
  khác — gate poll read-only 21:59–22:07Z dpkg=2/gst_sys=0 không đổi.
- **STALE: GIỮ 32** (20:38:41Z trước marker: ACQ 1.733/REL 1.701/orphans
  32, possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282`
  06:53:48Z 12/12 port 5560; ACQ/REL cùng +10 so với 294). Prune: **0
  xóa** (bounds 06/12 20:35:51 → 06/12 23:35:51; queue 116 → 116;
  candidate python=find=[]; overdue >168h 36).
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob
  9/0 trước marker; waiter-glob sau GO **21/0/0**; bootcheck-waiter sau GO
  **16/0/0**).
- **DECODE-295: marker 20:43:21Z, GO 21:49:51Z.** T56 mọi ghi trước marker
  hoặc sau GO với gate mọi đường marker `|| exit 1`; watcher gen60 tự nuốt
  log trong cửa. **Ứng viên caveat/F của T56: 0** (mtime log gen60 cuối
  trước marker 20:42:53Z).

## §2. POSTBOOT
### §2.1. Boot #296 — PASS FINAL đề xuất (chết 20:35:01Z)
- 2f5e76e4-e24c-4dfe-9fa9-439bab7fa5c9, btime 18:00:21Z, sống 9.280 s.
  Gen59 spawn 18:23:52Z init dpkg 1.569/gst_sys 269; REPLAY_DONE ngay,
  poll0 exit=0 18:23:54Z OBSERVE-ONLY (`round294-t56/t5-postboot-poll0-
  2f5e76e4.log` PASS toàn bộ); 88 poll ghi 88/88 FULL + 23 poll bỏ ghi
  trong W1; dòng cuối 19:19:16Z không END. Verdict 655 B / `dc632e44`.
### §2.2. Boot hiện tại affda28f (khả năng #297) — CHƯA PASS, STALL
- btime 1797194101 = 20:35:01Z. Gen60 spawn 20:38:19Z init dpkg 2/gst_sys
  0/cache 0/lists 3, frozen từ 20:35:48Z; poll giữ nguyên tới chốt;
  STALL-OBSERVED 21:50:20Z MONITOR-ONLY. Selfcheck 20:39:00Z lib 0/6
  plugin 0. Boot còn sống — FINAL thuộc T56-296.
### §2.3. Boot cũ — giữ nguyên
- #295 PASS FINAL, #294 PASS FINAL, #293 KHÔNG PASS FINAL, #292 KHÔNG
  PASS FINAL (aggregate 294 §14.2(g) + T56-294). Không phán lại.

## §3. WATCHER
- **Gen59** (#296): log cuối 19:19:16Z không END. **Gen60** (pid 5633,
  20:38:19Z trên affda28f, trước marker): đang chạy, END 23:35:51Z, 252
  dòng bỏ ghi trong DECODE. Khoảng không-watcher gen59→60 **79m03s**.

## §4. KIT round295-t56
- Copy scripts từ round294-t56 (29 file .sh/.py/.mjs + smoke); re-baseline
  EXPECT_BOOT affda28f + btime 1797194101 ở o8-driver + run-webkit/
  chromium/5pha + bootcheck extracts; END watcher 23:35:51Z; bounds prune
  OPEN 13/12 20:35:51, CLOSE 13/12 23:35:51, LO/HI 06/12 20:35:51 /
  06/12 23:35:51; gate-check + watcher W1_PATHS + prune script bổ sung
  round294-t4/p3 bên cạnh round295 + lịch sử; o8-driver glob POSTBOOT
  round295-t56/t5 + giữ round294/293/292; header watcher gen60; lock O8
  t56-round295, TMP8 /tmp/t56-295-run. bash -n + py_compile OK. Kit dựng
  20:37:55Z, trước marker 20:43:21Z, mọi ghi gate-check `|| exit 1`.

## §5. O8 / BUNDLE / SUITES
### §5.1. O8 cross-check T56 — NOT RUN (GATE-FAIL)
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** không đổi;
  preview.tsx `0160a9e2` không đổi.
- Gate: postboot=0 (không cờ/poll-PASS affda28f), gst_sys=0, gst_deb=269,
  dpkg=2, harness thay-thế-chuẩn đóng (T8 webkit 84l10 exit=1 21:58:21Z
  E4 FAIL, summary `round295-t8/smoke/run-webkit-summary.txt` BOOT-CHECK-OK
  affda28f nhưng không ALL DONE 0/0/0). Poll read-only 21:59–22:07Z không
  đổi. **O8 NOT RUN — không phải FAIL sản phẩm**; chuỗi O8 thuộc
  T8/parent. T8 O8 chưa có LIMITS lúc T56 chốt (~22:07Z).
### §5.2. Suites — 75/0/0
- fail-loud **29/0/0** + o8gate-glob **9/0** (trước marker); waiter-glob
  sau GO **21/0/0**; bootcheck-waiter sau GO **16/0/0**. Tổng **75/0/0**
  (stdout /tmp/t56-295-run/).

## §6. STALE / PRUNE
- 20:38:41Z (trước marker): ACQ 1.733/REL 1.701/orphans 32,
  possible-running 0, newest orphan t56-round282 06:53:48Z 12/12 port 5560
  → **STALE thật 32 GIỮ**.
- Prune: bounds OK (06/12 20:35:51 → 06/12 23:35:51); queue 116 → 116;
  candidates python=find=[]; **DELETED 0**; overdue 36.

## §7. DECODE-295 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker birth 20:43:21Z (hidden_files + repo-1 + /tmp), driver
  20:47:56Z, long OK 20:55:21Z, a 21:20:52Z, b 21:29:53Z, c 21:39:14Z,
  d 21:49:51Z, **GO 21:49:51Z** (driver-295.log).
- T56: mọi ghi trước marker 20:43:21Z hoặc sau GO 21:49:51Z, mỗi ghi
  gate-check mọi đường marker `|| exit 1`; watcher gen60 tự nuốt log
  trong cửa (252 dòng). **Ứng viên caveat/F của T56: 0.**
- W1: không thấy W1-ACTIVE/-MEASURING ở /tmp, repo-1, hidden_files,
  round295-t4 tới lúc chốt ~22:07Z; cửa yên/W1 chính thức thuộc T4/parent
  (T4 gate0 đang chờ POSTBOOT GST).

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#296→affda28f 20:35:01Z** (50 s trước đợt mở; #296 sống 9.280 s).
  Không reboot giữa đợt tới lúc chốt. POSTBOOT: #296 PASS FINAL đề xuất;
  affda28f CHƯA PASS (replay stall dpkg 2/gst_sys 0).

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt ~22:07Z)
- **5/12 lane còn lại đã có LIMITS** (T01/T1/T2/T5/T7; P1/P2/P3/P4/T4/T8/T10
  chưa thấy). O8: T56 NOT RUN GATE-FAIL; T8 harness webkit exit=1 — đối
  chiếu hai lane thuộc T10/parent. Replay #296 FULL của T5 khớp POSTBOOT
  #296 PASS của T56.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-2f5e76e4 (655 B/`dc632e44`) trong
  `round295-t56/`.
- `replay-watch-295-gen60.log` (spawn 20:38:19Z, STALL-OBSERVED
  21:50:20Z, 252 dòng bỏ ghi DECODE); selfcheck affda28f lib 0/6 plugin 0
  (`smoke/`).
- O8: gate postboot=0/gst_sys=0/gst_deb=269/dpkg=2; T8 webkit 84l10
  exit=1 21:58:21Z; bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx
  `0160a9e2`.
- STALE/prune: queue 116 → 116, 0 xóa; stale295-check.txt (32 orphans).
- Suites 29/21/9/16 = 75/0/0.

## §11. SỐ NỘP
- Nộp trước FREEZE 22:35Z. POSTBOOT #296 PASS FINAL đề xuất (poll0 exit=0
  18:23:54Z, 88/88 poll FULL); affda28f CHƯA PASS replay stall (dpkg
  2/gst_sys 0, STALL-OBSERVED 21:50:20Z).
- Watcher gen59 cuối 19:19:16Z; gen60 20:38:19Z trên affda28f đang chạy;
  khoảng không-watcher 79m03s.
- O8 T56 NOT RUN GATE-FAIL (postboot=0, harness webkit exit=1); chuỗi
  thuộc T8/parent.
- STALE GIỮ 32; prune 0 xóa queue 116 → 116. Suites 75/0/0. DECODE GO
  21:49:51Z; T56 ứng viên caveat/F: 0.
- 3 cờ: (1) `docs/PHASE9_ROUND295_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round295-t56.txt`.
