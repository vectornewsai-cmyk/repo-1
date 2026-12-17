# PHASE9_ROUND305_T56_LIMITS.md — T56 đợt 305: POSTBOOT / watcher / STALE / O8 / suites

Đợt 305 mở sched 05:35:51Z 15/12/2026; FREEZE 07:35Z; hạn cứng
08:35Z. Neo aggregate 304 §14.2(g)(m)(q): T56-305 = POSTBOOT
9657dc45 (#314) khi boot chết + watcher gen73 + O8 cross-check
trọn gate poll-PASS thật (chuỗi O8 = 6 ở 304) + STALE 35 + tự
khai ứng viên đối chiếu scan. **Boot #314 9657dc45 đã chết**
(gen72 poll cuối 04:21:31Z, không END; boot hiện tại
ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7, btime 1797312466 =
05:27:46Z). DECODE-305: smoke marker 05:44:29Z, driver chính
marker 05:48:26Z → GO 07:04:34Z (long 05:54:07, a 06:29:06,
b 06:41:51, c 06:54:29, d/GO 07:04:34, att1 exit=0 — GO muộn
hơn thường lệ). W1: chưa quan sát cửa nào tính tới lúc chốt.
KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không
binary trong batch. Mọi ghi của T56 có gate-check
`gate-check-305t56.sh <label> || exit 1` kiểm MỌI đường marker
DECODE/W1 (bổ sung round305-t4/p3 + round304, giữ lịch sử)
trước khi ghi; watcher tự bỏ ghi trong cửa DECODE; suites/O8
chỉ chạy SAU GO. Chỉ đề xuất, parent FINAL. Nộp sát FREEZE:
O8 DONE 07:34:58Z, LIMITS ghi ngay sau (gate 07:35:26Z PASS).

## §1. TÓM TẮT
- **POSTBOOT #314 9657dc45 = PASS FINAL (đề xuất, parent phán
  FINAL)** (poll0 02:37:59Z exit=1 trước replay, replay thật
  dpkg 1.569/gst_sys 269, REPLAY_DONE 03:13:28Z, poll0b
  03:14:04Z exit=0 DU DIEU KIEN đủ 13 package, gen72 poll giữ
  1.569/269 tới poll cuối ghi được 04:21:31Z, không END; chết
  sau 04:21:31Z, trước btime boot mới 05:27:46Z; sống ghi được
  ≥6.212 s từ poll0). Verdict
  `POSTBOOT_FINAL-9657dc45-T56-305.txt` 1.004 B / `aab40774`.
- **Boot hiện tại ac2d010b (khả năng #315): POSTBOOT PASS quan
  sát qua repair, KHÔNG qua replay hệ thống** — replay hệ
  thống KHÔNG chạy (dpkg đóng băng 2 dòng từ 05:37:32Z,
  watcher STALL-OBSERVED 05:48:25Z monitor-only); poll0
  ~05:40Z exit=1 CHUA DU (gst_sys 0, thiếu 13 package); sau GO,
  postboot --repair 07:06:07Z → exit=0 07:23:59Z (apt-get
  update + cài 13 package, dpkg 889 dòng, gst_sys 269,
  cache 123, lists 75), poll0b 07:24:11Z exit=0 DU DIEU KIEN đủ
  13 package. FINAL thuộc T56-306 khi boot chết. Lưu ý dpkg
  889 ≠ 1.569 của replay đầy đủ — repair chỉ cài tập package
  postboot, không phải replay toàn hệ thống.
- **Watcher: gen72** (9657dc45) poll cuối 04:21:31Z, không END;
  khoảng không-watcher gen72-cuối → gen73 spawn = 1h18m20s.
  **Gen73** (pid 4678, spawn 05:39:51Z trên ac2d010b, END
  08:35:51Z 15/12) đang chạy monitor-only: init dpkg 2/gst 0,
  STALL-OBSERVED 05:48:25Z, bỏ 8 + 151 dòng poll trong cửa
  DECODE (W1-SKIP-SUMMARY 05:48:25Z + 07:04:55Z), poll hiện
  dpkg 889/gst_sys 269.
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 — gate
  poll-PASS thật (không phải chuẩn F-245).** Gate poll-PASS
  (iii) poll=1 07:27:26Z (file
  `t56-postboot-poll0b-ac2d010b.log`, gst_so=269 inspect=0
  dpkg=889). WebKit attempt1 **exit=0, 21/21** (07:30:50Z),
  attempt2 **exit=0, 21/21** (07:33:22Z), Chromium **21/21**
  exit=0 (07:34:47Z); O8 DONE 07:34:58Z webkit1=0 webkit2=0
  chromium=0; phase-gate kiểm=8 hold=0 mid-window=0. Chuỗi O8
  (304: 6) đề xuất 6 → 7 nếu T8 khớp attempt1 — parent/T8
  phán, T56 không tự tăng. Bundle `index-Dv4FYc5Y.js`
  1.863.604 B / md5 `42d07fbf` không đổi; preview.tsx md5
  `0160a9e2` không đổi.
- **STALE: GIỮ 35** — 05:40:56Z: ACQ 1.831/REL 1.796/orphans
  35, possible-running 0 → thật 35 (orphan mới nhất vẫn
  t56-round302 21:36:26Z 14/12). Re-check --stale-only
  07:22:54Z: ACQ 1.836/REL 1.800/orphans 36, possible 1
  (t8-round305 đang chạy) → thật 35. Prune: **1 xóa**
  (cooldown-t8-round256, mtime 08/12 08:19:40Z trong bounds
  08/12 05:35:51 → 08/12 08:35:51; candidates python=find
  khớp; queue 127 → 126; overdue >168h 37).
- **Suites: 74 PASS / 1 FAIL / 0 SKIP** (fail-loud **28/1/0**
  — FAIL T2 "Xvfb :199 vẫn chạy" là Xvfb của T8 harness pid
  38427 từ 07:06Z, không phải driver T56 để lại; o8gate-glob
  **9/0**; waiter-glob **21/0/0**; bootcheck-waiter
  **16/0/0**). Suites chạy 07:10–07:17Z, toàn bộ SAU GO
  07:04:34Z, gate-check `|| exit 1` trước từng suite.
- **DECODE-305:** smoke marker 05:44:29Z; driver chính marker
  05:48:26Z → GO 07:04:34Z (long/a/b/c/d att1 exit=0).
  **Ứng viên tự khai đối chiếu scan: 1 file daemon-append** —
  `replay-watch-305-gen73.log` birth 05:39:51Z trước smoke
  marker, watcher bỏ 8 dòng poll trong cửa smoke rồi ghi
  STALL-OBSERVED + W1-SKIP-SUMMARY lúc 05:48:25Z (khe giữa
  smoke marker gỡ và driver marker đặt lại 05:48:26Z), và bỏ
  151 dòng trong cửa driver, ghi summary 07:04:55Z sau GO.
  Mọi ghi chủ động của T56 trước smoke marker 05:44:29Z
  (kit/poll0/STALE/prune/verdict 05:39–05:41Z, gate PASS ngay
  trước từng ghi) hoặc sau GO với gate mọi đường marker;
  suites/O8/repair chỉ sau GO. P3/T4/parent phán theo scan.

## §2. POSTBOOT
### §2.1. #314 9657dc45 PASS FINAL (đề xuất)
- 9657dc45: replay xong thật 1.569/269, poll0b exit=0
  03:14:04Z, gen72 poll cuối 04:21:31Z không END — PASS FINAL
  đề xuất. Verdict 1.004 B / `aab40774`.
### §2.2. ac2d010b PASS quan sát (qua repair, replay stall)
- ac2d010b: poll0 exit=1 (dpkg 2, gst_sys 0, replay hệ thống
  không chạy — STALL-OBSERVED 05:48:25Z), repair sau GO
  exit=0 07:23:59Z, poll0b exit=0 07:24:11Z đủ 13 package,
  dpkg 889/gst_sys 269 — PASS quan sát, FINAL T56-306.
### §2.3. Boot cũ — giữ nguyên
- #309 KHÔNG PASS FINAL, #310 PASS FINAL, #311 KHÔNG PASS
  FINAL, #312 PASS FINAL, #313 PASS FINAL (aggregate 304
  §14.2(g)); không phán lại.

## §3. WATCHER
- **Gen72** (9657dc45): poll cuối 04:21:31Z, không END. Khoảng
  không-watcher gen72-cuối→gen73 **1h18m20s**. **Gen73**
  (ac2d010b): 05:39:51Z pid 4678, đang chạy, END 08:35:51Z
  15/12, monitor-only, init 2/0, STALL-OBSERVED 05:48:25Z, bỏ
  8 + 151 dòng trong DECODE, poll hiện 889/269.

## §4. KIT round305-t56
- Copy scripts từ round304-t56; re-baseline EXPECT_BOOT
  ac2d010b/btime 1797312466 (o8-driver + run-webkit/chromium
  ngay từ đầu), END watcher 08:35:51Z 15/12; bounds prune OPEN
  15/12 05:35:51, CLOSE 15/12 08:35:51, LO/HI 08/12 05:35:51 /
  08/12 08:35:51 (assert open/close-168h OK sau sửa LO/HI —
  lần chạy đầu assert FAIL do LO/HI còn của 304, tự khai lỗi
  kit, sửa rồi chạy lại OK); gate/marker bổ sung
  round305-t4/p3 + round304 + giữ lịch sử; o8-driver glob
  POSTBOOT round305-t56/t5 + giữ lịch sử; lock O8
  t56-round305, TMP8 /tmp/t56-305-run. Kit dựng 05:39Z trước
  smoke marker 05:44:29Z; bash -n + py_compile OK.

## §5. O8 / BUNDLE / SUITES
### §5.1. O8 cross-check T56 — CHẠY TRỌN, FULL attempt1, gate poll-PASS
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`**
  không đổi; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) 07:27:26Z** gst_so=269 inspect=0
  dpkg=889; WebKit attempt1 exit=0 21/21, attempt2 exit=0
  21/21, Chromium 21/21; O8 DONE 07:34:58Z webkit1=0
  webkit2=0 chromium=0 — FULL trọn; chuỗi O8 đề xuất 6 → 7
  nếu T8 khớp attempt1, thuộc T8/parent.
### §5.2. Suites — 74/1/0
- fail-loud **28/1/0** (T2 Xvfb :199 của T8 pid 38427 từ
  07:06Z); o8gate-glob **9/0**; waiter-glob **21/0/0**;
  bootcheck-waiter **16/0/0**. Tổng **74/1/0**. Toàn bộ sau
  GO, không flush vào DECODE/W1.

## §6. STALE / PRUNE
- 05:40:56Z: ACQ 1.831/REL 1.796/orphans 35, possible 0 →
  **STALE thật 35 (GIỮ 35)**. Re-check 07:22:54Z:
  1.836/1.800/36, possible 1 → thật 35.
- Prune: bounds OK; queue 127 → 126; candidates python=find=
  [cooldown-t8-round256]; **DELETED 1**; overdue 37.

## §7. DECODE-305 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Smoke marker 05:44:29Z; driver chính 05:48:26Z → GO
  07:04:34Z (long/a/b/c/d att1). W1: chưa quan sát cửa nào
  tới lúc chốt.
- T56: mọi ghi chủ động trước smoke marker hoặc sau GO, gate
  mọi đường marker `|| exit 1`; suites/O8/repair sau GO.
  **Ứng viên tự khai: 1 file daemon-append**
  (`replay-watch-305-gen73.log`, birth trước marker, ghi
  STALL/SUMMARY 05:48:25Z ở khe smoke→driver + summary sau
  GO) — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **9657dc45→ac2d010b, chết sau 04:21:31Z, trước 05:27:46Z**
  (#314 sống ghi được ≥6.212 s từ poll0). POSTBOOT: #314 PASS
  FINAL đề xuất; ac2d010b PASS quan sát qua repair (dpkg
  889/gst_sys 269, poll0b exit=0), replay hệ thống stall —
  không có REPLAY_DONE đợt này.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Harness T8 chạy trên ac2d010b từ 07:06Z (Xvfb :199 pid
  38427) — verdict cuối đối chiếu T8/parent. DECODE khung
  khớp driver P3 trên đĩa. Poll-PASS file poll0b T56 khớp
  repair exit=0 (cùng boot, cùng DU DIEU KIEN).

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-9657dc45 (1.004 B/`aab40774`) trong
  `round305-t56/`.
- `replay-watch-305-gen73.log` (đang chạy, bỏ 8+151 dòng
  DECODE); `t56-postboot-poll0-ac2d010b.log` exit=1,
  `t56-postboot-repair-ac2d010b.log` exit=0,
  `t56-postboot-poll0b-ac2d010b.log` exit=0 (poll-PASS O8
  gate).
- O8: gate poll-PASS 07:27:26Z gst_so=269 dpkg=889;
  webkit1=0 (21/21) webkit2=0 (21/21) chromium=21/21; bundle
  Dv4FYc5Y 1.863.604 B/`42d07fbf`; preview.tsx `0160a9e2`;
  log `o8-driver-out.log`.
- STALE/prune: queue 127 → 126, xóa 1; stale305-check.txt +
  prune-candidates/deleted/time.txt.
- Suites 28/21/9/16 = 74/1/0 (log test-*.out.log trong
  round305-t56/).

## §11. SỐ NỘP
- O8 DONE 07:34:58Z trước FREEZE 07:35Z; LIMITS ghi ngay sau
  FREEZE (GO muộn 07:04:34Z + repair 18 phút). POSTBOOT #314
  PASS FINAL đề xuất; ac2d010b PASS quan sát qua repair
  (889/269, poll0b exit=0), replay stall.
- Watcher gen72 poll cuối 04:21:31Z không END; gen73 đang
  chạy trên ac2d010b; khoảng không-watcher 1h18m20s.
- O8 T56 CHẠY TRỌN FULL attempt1 gate **poll-PASS thật**
  (webkit 0/0, chromium 21/21) trên ac2d010b; chuỗi O8 đề
  xuất 6 → 7 nếu T8 khớp attempt1, parent/T8 phán.
- STALE GIỮ 35; prune xóa 1 queue 127 → 126. Suites 74/1/0
  (fail-loud 28/1 Xvfb :199 của T8). DECODE GO 07:04:34Z; W1
  chưa quan sát tới chốt; T56 ứng viên tự khai: 1 daemon-
  append.
- 3 cờ: (1) `docs/PHASE9_ROUND305_T56_LIMITS.md`; (2) `.done`
  cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round305-t56.txt`.
