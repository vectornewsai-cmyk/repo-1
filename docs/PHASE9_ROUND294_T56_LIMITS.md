# PHASE9_ROUND294_T56_LIMITS.md — T56 đợt 294: POSTBOOT / watcher / STALE / O8 / suites

Đợt 294 mở 17:35:51Z 13/12/2026 (00:35:51 +07 14/12); FREEZE 19:35Z; hạn cứng
20:35Z. Neo aggregate 293 §14.2(g)(q): POSTBOOT #292 KHÔNG PASS FINAL, #293
replay tiến chưa REPLAY_DONE/poll0 lúc đóng 293, #294 chưa watcher, STALE GIỮ
32, O8 hai lane KHÔNG FULL chuỗi GIỮ 0; (q) giao T56-294: POSTBOOT #293 FINAL
+ #294 + watcher gen kế + O8 cross-check trọn + STALE. Boot mở đợt:
`d67b0731-22cb-4518-9e6b-0ed344bd6fcf` btime 17:35:05Z (46 s trước đợt mở,
khả năng #295); **reboot giữa đợt 18:00:21Z** sang
`2f5e76e4-e24c-4dfe-9fa9-439bab7fa5c9` (khả năng #296) giữa DECODE pass b.
DECODE-294: marker DECODE-MEASURING birth 17:42:08Z (3 đường), driver
17:45:16Z, long OK 17:50:29Z, normal-a 17:56:35Z, reboot giết pass b,
resume b/c/d 18:01:38Z trên boot mới, b 18:09:47Z, c 18:15:34Z, d 18:20:36Z,
**GO 18:20:36Z**. W1: không thấy marker W1 ở mọi đường kiểm tới lúc chốt
(~18:37Z). KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không binary
trong batch. Mọi ghi của T56 có gate-check `gate-check-294t56.sh <label> ||
exit 1` kiểm MỌI đường marker DECODE/W1 + biến thể -MEASURING (repo-1,
hidden_files, /tmp, repo-1/hidden_files, round294-t4/p3 + lịch sử) trước khi
ghi. Tự khai process redirect stdout còn sống khi marker lên 17:42:08Z:
watcher gen58 (pid 10037, log tự nuốt trong cửa DECODE/W1) + suite
waiter-glob stdout /tmp/t56-294-run/ (kết thúc 17:42:13Z, W8c SKIP marker-hold,
không ghi khối đó); không process ghi nào khác của T56.

## §1. TÓM TẮT
- **POSTBOOT #293 = KHÔNG PASS FINAL (đề xuất, parent phán FINAL)**
  (002c376c, btime 14:35:08Z, chết 16:02:12Z, sống 5.224 s; gen57
  REPLAY_DONE 16:01:56Z dpkg 1.768/gst_sys 109/cache 180/lists 39 nhưng poll0
  exit=1 FAIL apt thiếu gstreamer1.0-plugins-bad/-ugly/-gl, GST isomp4+libav
  PASS plugin sys 109/debroot 269; replay tiến thật nên không FAIL/STALL —
  tiền lệ #292). Brief (q) ghi "chưa REPLAY_DONE/poll0" là trạng thái lúc
  đóng 293; bằng chứng đầy đủ có sau đó trong log gen57.
- **POSTBOOT #294 = PASS FINAL (đề xuất)** (c97ba2d7, btime 16:02:12Z, chết
  17:35:05Z, sống 5.573 s; không watcher gen trên boot này; bằng chứng T4
  poll #114 16:03:11Z dpkg 2/exit=1 → #117 16:05:27Z dpkg 1.569/apt=0/
  postboot_exit=0, #118/#119 giữ exit=0; check-only i2-117 GST sys=269=
  debroot, isomp4+libav PASS, apt đủ 13 gói, DU DIEU KIEN WebKit).
- **POSTBOOT d67b0731 (khả năng #295) = PASS FINAL (đề xuất)** (btime
  17:35:05Z, chết 18:00:21Z, sống 1.516 s; gen58 spawn 17:38:05Z init dpkg
  1.402/gst_sys 269, OBSERVE-ONLY 17:40:37Z dpkg 1.569 postboot exit 0
  poll=0; selfcheck 17:39:03Z lib 6/6 plugin 269 gst-inspect VẮNG).
- **Boot hiện tại 2f5e76e4 (khả năng #296, btime 18:00:21Z): PASS-trên-quan-
  sát** (gen59 spawn 18:23:52Z sau GO, init dpkg 1.569/gst_sys 269,
  REPLAY_DONE + poll0 exit=0 18:23:54Z OBSERVE-ONLY; boot còn sống, FINAL
  thuộc T56-295).
- **Watcher: gen57** log cuối 16:02:26Z không END (chết theo #293); **không
  gen trên #294**; **gen58** (pid 10037, spawn 17:38:05Z trên d67b0731 trước
  marker 17:42:08Z) log cuối 17:42:08Z (nuốt trong DECODE, chết theo boot
  18:00:21Z); **gen59** (pid 14112, spawn 18:23:52Z trên 2f5e76e4 sau GO)
  đang chạy, END 20:35:51Z. Khoảng không-watcher (poll ghi được):
  gen57→gen58 16:02:26Z→17:38:05Z = **95m39s** (5.739 s, gồm trọn đời #294);
  gen58→gen59 17:42:08Z→18:23:52Z = **41m44s** (DECODE + reboot).
- **O8 cross-check T56: FULL PASS** (gate poll thật, không thay-thế-chuẩn).
  Driver launch 18:24:13Z (BOOT-CHECK-OK 2f5e76e4 sau re-baseline, sau GO,
  W1 vắng), lock 18:25:00Z, O8-GATE-PASS 18:25:06Z poll=1 postboot=1
  (poll-PASS t5-postboot-poll0-2f5e76e4.log) gst_so=269 gst_deb=269
  inspect=1624 dpkg=1.569; WebKit attempt1 exit=0 18:27:35Z **21/21**,
  attempt2 exit=0 18:30:01Z **21/21** (bỏ probe S1 vì attempt1 PASS),
  Chromium exit=0 18:31:39Z **21/21**; **O8 DONE 18:31:39Z webkit1=0
  webkit2=0 chromium=0**. T8 O8 chưa DONE lúc T56 chốt (~18:37Z, chưa có
  LIMITS T8) — cross-check hai lane thuộc T10/parent khi T8 nộp; chuỗi O8
  thuộc T8/parent phán. Bundle `index-Dv4FYc5Y.js` 1.863.604 B / md5
  `42d07fbf` không đổi; preview.tsx md5 `0160a9e2` không đổi.
- **STALE: GIỮ 32** (17:38:26Z trước marker: ACQ 1.723/REL 1.691/orphans 32,
  possible-running 0 → **32 thật**, orphan mới nhất vẫn `t56-round282`
  06:53:48Z 12/12 port 5560; ACQ/REL cùng +9 so với 293). Prune: **1 xóa**
  (bounds 06/12 17:35:51 → 06/12 20:35:51; queue 115 → 114; candidate
  python=find=[cooldown-t8-round245 06/12 19:25:02Z]; overdue >168h 36).
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob 9/0
  trước marker; waiter-glob lần 1 20/0/1 SKIP W8c marker-hold 17:42:13Z,
  chạy lại sau GO **21/0/0**; bootcheck-waiter sau GO **16/0/0**).
- **DECODE-294: marker 17:42:08Z, GO 18:20:36Z** (reboot 18:00:21Z giữa pass
  b, resume b/c/d). T56 mọi ghi trước marker hoặc sau GO với gate mọi đường
  marker `|| exit 1`; lần ghi thử spawn gen59 lúc 18:01:22Z bị gate chặn
  (marker stale còn hiện) và KHÔNG ghi gì. **Ứng viên caveat/F của T56: 0.**

## §2. POSTBOOT
### §2.1. Boot #293 — KHÔNG PASS FINAL đề xuất (chết 16:02:12Z)
- 002c376c, btime 14:35:08Z 13/12, sống 5.224 s. Gen57 spawn 14:37:54Z init
  dpkg 2/gst_sys 0; REPLAY_DONE 16:01:56Z dpkg 1.768/gst_sys 109/cache
  180/lists 39; poll0 exit=1 FAIL apt thiếu bad/ugly/gl
  (`round293-t56/t5-postboot-poll0-002c376c.log`); log gen57 dừng 16:02:26Z
  không END. Verdict file `round294-t56/POSTBOOT_FINAL-002c376c-T56-294.txt`
  616 B / `74f3ef7a`.
### §2.2. Boot #294 — PASS FINAL đề xuất (chết 17:35:05Z)
- c97ba2d7-0ea9-4f66-a524-e965911b5ee0, btime 16:02:12Z, sống 5.573 s.
  Không watcher gen. T4 poll #114–#119 (16:03:11–16:10:32Z): dpkg 2→327→
  1.238→1.569, postboot_exit 1→0 từ #117 16:05:27Z, apt=0; check-only
  `round293-t4/postboot-t4-293-gate0wait-i2-117.log` GST 269/269 + apt đủ 13.
  Verdict `POSTBOOT_FINAL-c97ba2d7-T56-294.txt` 600 B / `05b15fae`.
### §2.3. Boot d67b0731 (khả năng #295) — PASS FINAL đề xuất (chết 18:00:21Z)
- btime 17:35:05Z, sống 1.516 s. Gen58 spawn 17:38:05Z init dpkg
  1.402/gst_sys 269/cache 180/lists 37; OBSERVE-ONLY 17:40:37Z dpkg 1.569
  exit 0 poll=0; selfcheck 17:39:03Z lib 6/6 plugin 269. Verdict
  `POSTBOOT_FINAL-d67b0731-T56-294.txt` 464 B / `2bfb6a5f`.
### §2.4. Boot hiện tại 2f5e76e4 (khả năng #296) — PASS-trên-quan-sát
- btime 1797184821 = 18:00:21Z. Gen59 spawn 18:23:52Z (sau GO) init dpkg
  1.569/gst_sys 269, REPLAY_DONE ngay, poll0 exit=0 18:23:54Z OBSERVE-ONLY;
  poll giữ 1.569/269 tới lúc chốt. Boot còn sống — FINAL thuộc T56-295.
### §2.5. Boot cũ — giữ nguyên
- #292 KHÔNG PASS FINAL, #291/#289 KHÔNG PASS FINAL-trên-quan-sát, #290
  FAIL/STALL FINAL, #288/#287 PASS FINAL, #286 KHÔNG PASS
  FINAL-trên-quan-sát, #285/#284 FAIL/STALL FINAL, #283 PASS FINAL,
  #282/#281 FAIL/STALL FINAL, #280/#279/#278 PASS FINAL, #277/#276/#275
  KHÔNG PASS FINAL, #274/#273/#272/#271 PASS FINAL, #270 FAIL/STALL FINAL,
  #269 PASS FINAL, #268 KHÔNG PASS FINAL, #267 FAIL/STALL FINAL (aggregate
  293 §14.2(g)). Không phán lại.

## §3. WATCHER
- **Gen57** (#293): log cuối 16:02:26Z không END. **#294: không gen.**
  **Gen58** (pid 10037, 17:38:05Z trên d67b0731, trước marker): log cuối
  17:42:08Z, phần còn lại nuốt trong DECODE + chết theo boot 18:00:21Z.
  **Gen59** (pid 14112, 18:23:52Z trên 2f5e76e4 sau GO): đang chạy, END
  20:35:51Z, log `replay-watch-294-gen59.log`.
- Khoảng không-watcher: gen57→58 **95m39s**; gen58→59 **41m44s**.

## §4. KIT round294-t56
- Copy scripts từ round293-t56 (27 file .sh/.py/.mjs); re-baseline
  EXPECT_BOOT d67b0731 + btime 1797183305, sau reboot re-baseline
  2f5e76e4 + 1797184821 ở o8-driver + run-webkit/chromium/5pha; giờ mở
  17:35:51, FREEZE 19:35:51, hạn cứng 20:35:51 13/12. Gate-check bổ sung
  DECODE-ACTIVE/W1-MEASURING mọi đường (repo-1, hidden_files, /tmp,
  repo-1/hidden_files, round294-t4) bên cạnh lịch sử round293/292;
  o8-driver glob POSTBOOT round294-t56/t5 + giữ round293/292-t56/t5;
  summary harness round294-t8 giữ round293-t8; header watcher gen58→gen59;
  lock O8 t56-round294, TMP8 /tmp/t56-294-run. Bounds prune: OPEN 13/12
  17:35:51, CLOSE 13/12 20:35:51, LO/HI 06/12 17:35:51 / 06/12 20:35:51 +
  find-strings khớp. bash -n + py_compile OK. Kit dựng 17:37:42Z, trước
  marker 17:42:08Z, mọi ghi gate-check mọi đường marker `|| exit 1`.

## §5. O8 / BUNDLE / SUITES
### §5.1. O8 cross-check T56 — FULL PASS
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** không đổi;
  preview.tsx `0160a9e2` không đổi.
- Driver 18:24:13Z BOOT-CHECK-OK 2f5e76e4 (sau GO, W1 vắng; lần launch đầu
  18:24:04Z hỏng vì /tmp/t56-294-run bị reboot xóa — không chạy O8, launch
  lại sau mkdir), lock 18:25:00Z, O8-GATE poll=1 postboot=1 poll-PASS thật
  gst_so=269 gst_deb=269 inspect=1624 dpkg=1.569, PASS 18:25:06Z; WebKit
  attempt1 21/21 exit=0 18:27:35Z, attempt2 21/21 exit=0 18:30:01Z,
  Chromium 21/21 exit=0 18:31:39Z; **O8 DONE 18:31:39Z 0/0/0 — T56 claim
  FULL PASS**. T8 O8 chưa DONE lúc chốt (~18:37Z) nên chưa đối chiếu hai
  lane; chuỗi O8 thuộc T8/parent.
### §5.2. Suites — 75/0/0
- fail-loud **29/0/0** + o8gate-glob **9/0** (trước marker); waiter-glob
  lần 1 20/0/1 (W8c SKIP marker-hold khi DECODE lên 17:42:13Z), chạy lại
  sau GO **21/0/0**; bootcheck-waiter sau GO **16/0/0**. Tổng **75/0/0**
  (stdout /tmp/t56-294-run/, phần trước reboot đã mất theo /tmp — số ghi từ
  output trực tiếp lúc chạy).

## §6. STALE / PRUNE
- 17:38:26Z (trước marker): ACQ 1.723/REL 1.691/orphans 32,
  possible-running 0, newest orphan t56-round282 06:53:48Z 12/12 port 5560
  → **STALE thật 32 GIỮ**.
- Prune: bounds OK (06/12 17:35:51 → 06/12 20:35:51); queue 115 → 114;
  candidates python=find=[cooldown-t8-round245]; **DELETED 1**; overdue 36.

## §7. DECODE-294 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker birth 17:42:08Z (hidden_files + repo-1 + /tmp), driver
  17:45:16Z, long OK 17:50:29Z, normal-a 17:56:35Z, reboot 18:00:21Z giữa
  pass b (marker workspace stale còn hiện, /tmp bị xóa), resume b/c/d
  18:01:38Z, b 18:09:47Z, c 18:15:34Z, d 18:20:36Z, **GO 18:20:36Z**
  (driver-294.log).
- T56: mọi ghi trước marker 17:42:08Z hoặc sau GO 18:20:36Z, mỗi ghi
  gate-check mọi đường marker `|| exit 1`; thử spawn gen59 18:01:22Z bị gate
  chặn, không ghi; watcher gen58 tự nuốt log trong cửa; suite waiter-glob
  stdout /tmp tự khai ở đầu file. **Ứng viên caveat/F của T56: 0.**
- W1: không thấy W1-ACTIVE/-MEASURING ở /tmp, repo-1, hidden_files,
  round294-t4 tới lúc chốt ~18:37Z; cửa yên/W1 chính thức thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#294→d67b0731 17:35:05Z** (46 s trước đợt mở; #294 sống 5.573 s).
  **d67b0731→2f5e76e4 18:00:21Z giữa đợt** (sống 1.516 s; giết DECODE pass b
  + watcher gen58). Nguyên nhân chưa xác minh. POSTBOOT: #293 KHÔNG PASS
  FINAL đề xuất, #294 PASS FINAL đề xuất, d67b0731 PASS FINAL đề xuất,
  2f5e76e4 PASS-trên-quan-sát (poll0 exit=0 18:23:54Z).

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt ~18:37Z)
- **6/12 lane còn lại đã có LIMITS** (P3/T01/T1/T2/T5/T7; P1/P2/P4/T4/T8/T10
  chưa thấy). O8: T56 FULL PASS 0/0/0; T8 chưa DONE — đối chiếu hai lane
  chờ T8 nộp, thuộc T10/parent.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-002c376c (616 B/`74f3ef7a`), -c97ba2d7 (600 B/
  `05b15fae`), -d67b0731 (464 B/`2bfb6a5f`) trong `round294-t56/`.
- `replay-watch-294-gen58.log` (spawn 17:38:05Z, OBSERVE-ONLY exit0
  17:40:37Z) + `replay-watch-294-gen59.log` (spawn 18:23:52Z, poll0 exit=0);
  selfcheck d67b0731 lib 6/6 plugin 269 (`smoke/`).
- O8: gate poll=1 PASS poll-PASS thật 18:25:06Z; webkit1/2 + chromium đều
  21/21; O8 DONE 18:31:39Z 0/0/0; `o8-294t56.log` + `o8-lock.log` +
  `phase-gate-294t56.log` trong kit.
- STALE/prune: queue 115 → 114, 1 xóa; stale294-check.txt (32 orphans).
- Suites 29/21/9/16 = 75/0/0. Bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`;
  preview.tsx `0160a9e2`.

## §11. SỐ NỘP
- Nộp trước FREEZE 19:35Z. POSTBOOT #293 KHÔNG PASS FINAL đề xuất
  (REPLAY_DONE 16:01:56Z nhưng poll0 FAIL apt bad/ugly/gl); #294 PASS FINAL
  đề xuất (exit=0 từ 16:05:27Z, dpkg 1.569); d67b0731 PASS FINAL đề xuất
  (exit 0 17:40:37Z); 2f5e76e4 PASS-trên-quan-sát (poll0 exit=0 18:23:54Z).
- Watcher gen57 cuối 16:02:26Z; không gen trên #294; gen58 17:38:05Z trên
  d67b0731; gen59 18:23:52Z trên 2f5e76e4 đang chạy; khoảng không-watcher
  95m39s + 41m44s.
- O8 T56 FULL PASS: DONE 18:31:39Z webkit1=0 webkit2=0 chromium=0 (21/21 cả
  ba, gate poll-PASS thật); T8 chưa DONE lúc chốt — chuỗi thuộc T8/parent.
- STALE GIỮ 32; prune 1 xóa queue 115 → 114. Suites 75/0/0. DECODE GO
  18:20:36Z (reboot giữa pass b); T56 ứng viên caveat/F: 0.
- 3 cờ: (1) `docs/PHASE9_ROUND294_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round294-t56.txt`.
