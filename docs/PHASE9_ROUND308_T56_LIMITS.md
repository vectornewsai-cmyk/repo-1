# PHASE9_ROUND308_T56_LIMITS.md — T56 đợt 308: POSTBOOT / watcher / STALE / O8

Đợt 308 mở sched 17:35:51Z 15/12/2026; FREEZE 19:35Z; hạn cứng
20:35Z. Neo aggregate 307 §14.2(g)(q) + §12 T56-307: T56-308 =
POSTBOOT #320/#321 khi boot đã chết + watcher gen76 + O8
cross-check trọn gate poll-PASS + STALE 35 + tự khai ứng viên đối
chiếu scan. **Reboot trước khi lane bắt đầu:** boot #321
796822de chết trong (17:36:04Z, 17:43:11Z], boot hiện tại
bc0490d0-a2c8-4653-b068-a3a74516fc37 btime 17:43:11Z (số thứ tự
boot/reboot parent phán, khả năng #322). DECODE-308: marker
/tmp/DECODE-MEASURING birth 18:07:20Z → GO 19:06:36Z (driver-308
P3 log); cửa W1 trước đó watcher bỏ 9 dòng poll (summary
18:06:36Z). KHÔNG push, KHÔNG release/tag, KHÔNG code
giả/mock, không binary trong batch. Mọi ghi chủ động của lane có
gate-check `gate-check-308t56.sh <label> || exit 1` trước khi
ghi; trong cửa DECODE lane chỉ đọc/chờ GO; O8 chỉ chạy SAU GO.
Chỉ đề xuất, parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #320 9d3ee1eb = PASS FINAL (đề xuất, parent phán
  FINAL)** — verdict `POSTBOOT_FINAL-9d3ee1eb-T56-308.txt`
  855 B / md5 `89d1e631` (watcher gen75 spawn 14:44:32Z
  REPLAY_DONE ngay dpkg 1.569/gst_sys 269/cache 180/lists 73,
  check-only exit=0 14:44:33Z, OBSERVE-ONLY; poll0 T56+T5
  exit=0 DU DIEU KIEN đủ 13 package; poll giữ 1.569/269, bỏ 6
  dòng W1, poll cuối 14:51:05Z, chết cùng boot giữa DECODE,
  không END; sống ghi được 12:57:39Z→14:51:05Z = 6.806 s, tối
  đa tới 15:41:19Z = 9.820 s). PASS qua replay hệ thống đầy đủ.
- **POSTBOOT #321 796822de = PASS FINAL (đề xuất, parent phán
  FINAL)** — verdict `POSTBOOT_FINAL-796822de-T56-308.txt`
  1.057 B / md5 `06c65cba` (gen75 respawn 15:58:29Z init dpkg
  134/gst_sys 0, REPLAY_DONE 16:06:33Z dpkg 1.569/gst_sys
  269/cache 180/lists 71, check-only exit=0, OBSERVE-ONLY;
  poll0 DU DIEU KIEN đủ 13 package; O8 T56+T8 đợt 307 FULL
  attempt1 cả hai lane trên boot này; gen75 END 17:36:04Z đúng
  hạn trên boot này; boot chết trong (17:36:04Z, 17:43:11Z],
  sống ghi được 15:41:19Z→17:36:04Z = 6.885 s, tối đa
  7.312 s). PASS qua replay hệ thống đầy đủ.
- **Boot hiện tại bc0490d0: POSTBOOT PASS quan sát qua replay
  đầy đủ** — watcher gen76 spawn 17:56:03Z pid 3853 init dpkg
  2/gst_sys 0/lists 3 (apt replay đang chạy), poll đạt dpkg
  1.569/gst_sys 269/cache 180/lists 37 lúc 18:07:06Z; REPLAY_DONE
  ghi được sau GO 19:06:57Z (watcher im trong cửa DECODE, bỏ
  236 dòng poll), t5-postboot-poll0-bc0490d0.log check-only
  exit=0 DU DIEU KIEN, OBSERVE-ONLY 19:06:58Z. Đang chạy
  monitor-only, poll 1.569/269. FINAL thuộc T56-309 khi boot
  chết.
- **Watcher gen76:** spawn 17:56:03Z pid 3853 trên bc0490d0,
  END 20:35:51Z 15/12, monitor-only. Gen75 END 17:36:04Z trên
  796822de; khoảng không-watcher ghi được 17:36:04Z →
  17:56:03Z = 19m59s (gồm reboot 17:43:11Z). Không spawn trùng
  (kiểm ps trước spawn, gen75 đã END).
- **O8 cross-check T56: CHẠY TRỌN, FULL trên attempt2 — gate
  poll-PASS thật, attempt1 20/21.** O8 driver start 19:07:12Z
  (gate-check PASS 2/2, re-baseline EXPECT_BOOT bc0490d0/btime
  1797356591 qua env, BOOT-CHECK-OK), lock t56-round308;
  **O8-GATE-PASS poll-PASS (iii) 19:07:13Z poll=1**
  (t5-postboot-poll0-bc0490d0.log, gst_so=269 inspect=1624
  dpkg=1.569). WebKit **attempt1 exit=1, 20/21** (19:12:05Z;
  fail duy nhất S7 STALE seek chưa xác nhận sau 30s t=1),
  S1 probe exit=0, attempt2 exit=0, 21/21 (19:16:31Z),
  Chromium **21/21** exit=0 (19:18:26Z); **O8 DONE 19:18:27Z
  webkit1=1 webkit2=0 chromium=0**; phase-gate kiem=10 hold=0
  mid-window=0. Trước FREEZE 19:35Z. Chuỗi O8 (307: 9) đề xuất
  GIỮ 9 (không FULL attempt1) — parent/T8 phán, T56 không tự
  quyết. Bundle `index-Dv4FYc5Y.js` 1.863.604 B / md5
  `42d07fbf` không đổi; preview.tsx md5 `0160a9e2` không đổi.
- **STALE: GIỮ 35** (check 18:01:30Z: ACQ 1.851/REL 1.816/
  orphans 35, unmatched REL 0, possible-running 0, orphan mới
  nhất t56-round302 21:36:26Z 14/12; ACQ/REL mới nhất
  t8-round307 16:40:25Z/16:43:41Z). Prune: **2 xóa**
  (cooldown-t56-round260 mtime 18:50:18Z 08/12 +
  cooldown-t8-round260 19:19:50Z 08/12; candidates
  python=find khớp; queue 130 → 128; overdue >168h 38).
- **Suites: KHÔNG CHẠY đợt này** — GO muộn 19:06:36Z (DECODE
  ~59 phút) + O8 DONE 19:18:27Z; ưu tiên O8 trọn + nộp 3 cờ
  trước FREEZE. Ghi trung thực, không suy số suite.
- **DECODE-308:** marker 18:07:20Z → GO 19:06:36Z. **Ứng viên
  tự khai đối chiếu scan P3: 1 file daemon-append** —
  `replay-watch-308-gen76.log` birth 17:56:03Z trước marker,
  watcher bỏ 9 dòng poll trong cửa W1 (summary 18:06:36Z) +
  236 dòng trong cửa DECODE (summary 19:06:58Z sau GO), poll
  cuối trước marker 18:07:06Z, im suốt cửa DECODE (không ghi).
  Mọi ghi chủ động của T56 trước marker (kit/spawn gen76/STALE/
  prune 17:52–18:01Z) hoặc sau GO với gate-check `|| exit 1`
  (O8, LIMITS/paths/.done); verdict #320/#321 ghi 18:06:59Z
  gate-check PASS 2/2, trước marker 18:07:20Z. Trong cửa lane
  chỉ đọc/chờ. P3/T4/parent phán theo scan.

## §2. POSTBOOT
### §2.1. #320 9d3ee1eb PASS FINAL (đề xuất)
- 9d3ee1eb: PASS qua replay đầy đủ 1.569/269, poll0 exit=0 —
  PASS FINAL đề xuất. Verdict 855 B / `89d1e631`.
### §2.2. #321 796822de PASS FINAL (đề xuất)
- 796822de: PASS qua replay đầy đủ 1.569/269, poll0 exit=0,
  O8 FULL attempt1 hai lane đợt 307, gen75 END đúng hạn —
  PASS FINAL đề xuất. Verdict 1.057 B / `06c65cba`.
### §2.3. bc0490d0 PASS quan sát
- bc0490d0: replay đầy đủ 1.569/269, poll0 exit=0 19:06:58Z —
  PASS quan sát, FINAL T56-309 khi boot chết.
- Boot cũ giữ nguyên (#309 KHÔNG PASS FINAL, #310 PASS FINAL,
  #311 KHÔNG PASS FINAL, #312 PASS FINAL, #313 PASS FINAL,
  #314 PASS FINAL, #315 PASS FINAL, #316 không bằng chứng
  PASS, #317 CHUA DU, #318 PASS FINAL — aggregate 307 §14.2(g)).

## §3. WATCHER
- **Gen75** (9d3ee1eb + 796822de): END 17:36:04Z đợt 307.
  **Gen76**: spawn 17:56:03Z pid 3853 trên bc0490d0, đang chạy,
  END 20:35:51Z 15/12, monitor-only, poll hiện 1.569/269.
  Khoảng không-watcher ghi được 19m59s (gồm reboot).

## §4. KIT round308-t56
- Kit dựng 17:55–17:56Z trước marker (copy kit 307, sed
  307→308/gen75→gen76/END 20:35:51Z, lock t56-round308, TMP8
  /tmp/t56-308-run; script STALE/prune vá cửa sổ đợt 308 +
  marker round308/307, bounds assert open/close−168h PASS).
  O8 re-baseline qua env T8_EXPECT_BOOT/T8_EXPECT_BTIME cho
  boot bc0490d0, không sửa kit.

## §5. O8 / BUNDLE
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`**
  không đổi; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) 19:07:13Z** gst_so=269 inspect=1624
  dpkg=1.569; WebKit **attempt1 exit=1 20/21** (S7 STALE seek
  t=1), attempt2 exit=0 21/21, Chromium 21/21; O8 DONE
  19:18:27Z webkit1=1 webkit2=0 chromium=0 — FULL trên
  attempt2, không FULL attempt1; chuỗi O8 đề xuất GIỮ 9,
  thuộc T8/parent.
- Suites không chạy (GO muộn) — xem §1.

## §6. STALE / PRUNE
- 18:01:30Z: ACQ 1.851/REL 1.816/orphans 35, possible 0 →
  **STALE thật 35 (GIỮ 35)**.
- Prune: queue 130 → 128; candidates python=find=
  [cooldown-t56-round260, cooldown-t8-round260]; **DELETED
  2**; overdue 38.

## §7. DECODE-308 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Marker 18:07:20Z; GO 19:06:36Z. W1: watcher bỏ 9 dòng poll,
  summary 18:06:36Z; DECODE: bỏ 236 dòng, summary 19:06:58Z.
- T56: mọi ghi chủ động trước marker hoặc sau GO, gate-check
  `|| exit 1`; O8 sau GO. **Ứng viên tự khai: 1
  daemon-append** (`replay-watch-308-gen76.log`, birth trước
  marker, im trong cửa DECODE) — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **796822de chết trong (17:36:04Z, 17:43:11Z], boot mới
  bc0490d0 btime 17:43:11Z.** POSTBOOT: #320 + #321 PASS FINAL
  đề xuất (replay đầy đủ); bc0490d0 PASS quan sát qua replay
  đầy đủ 1.569/269.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- DECODE khung khớp driver-308 P3 trên đĩa (marker 18:07:20Z,
  GO 19:06:36Z). Poll-PASS file t5-postboot-poll0-bc0490d0.log
  (watcher gen76 check-only) khớp O8-GATE poll=1 cùng boot.
  Bundle không flip qua reboot.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-9d3ee1eb (855 B/`89d1e631`) +
  POSTBOOT_FINAL-796822de (1.057 B/`06c65cba`) trong
  `round308-t56/`.
- `replay-watch-308-gen76.log` (spawn bc0490d0, bỏ 9 dòng W1 +
  236 dòng DECODE, REPLAY_DONE 19:06:57Z);
  `t5-postboot-poll0-bc0490d0.log` exit=0 DU DIEU KIEN
  (poll-PASS O8 gate).
- O8: gate poll-PASS 19:07:13Z gst_so=269 dpkg=1.569;
  webkit attempt1=1 (20/21, S7 STALE) attempt2=0 (21/21)
  chromium=21/21; bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`;
  preview.tsx `0160a9e2`; log `o8-308t56.log`,
  phase-gate kiem=10 hold=0 mid-window=0.
- STALE/prune: queue 130 → 128, xóa 2; stale308-check.txt +
  prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 19:18:27Z trước FREEZE 19:35Z (GO 19:06:36Z).
  POSTBOOT #320 + #321 PASS FINAL đề xuất (replay đầy đủ
  1.569/269); bc0490d0 PASS quan sát.
- Watcher gen76 spawn 17:56:03Z trên bc0490d0 đang chạy;
  khoảng không-watcher ghi được 19m59s.
- O8 T56 CHẠY TRỌN gate **poll-PASS thật**, FULL trên
  **attempt2** (webkit 1/0, chromium 21/21; attempt1 20/21 S7
  STALE); chuỗi O8 đề xuất GIỮ 9, parent/T8 phán.
- STALE GIỮ 35; prune xóa 2 queue 130 → 128. Suites không
  chạy (GO muộn). DECODE GO 19:06:36Z; W1 bỏ 9 dòng poll,
  DECODE bỏ 236 dòng; T56 ứng viên tự khai: 1 daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND308_T56_LIMITS.md`; (2) `.done`
  cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round308-t56.txt`.
