# PHASE9_ROUND296_T56_LIMITS.md — T56 đợt 296: POSTBOOT / watcher / STALE / O8 / suites

Đợt 296 mở 23:35:51Z 13/12/2026 (06:35:51 +07 14/12); FREEZE 01:35Z; hạn cứng
02:35Z. Neo aggregate 295 §14.2(q): T56-296 = POSTBOOT #297 FINAL (replay
stall) + watcher gen kế + O8 cross-check trọn + STALE. Boot mở đợt
1e9f2640-91b8-4579-b140-72df87a49d6c btime 23:35:08Z (43 s trước đợt mở, khả
năng #299); **reboot giữa đợt 00:13:17Z** (đúng giây DECODE GO) sang
056eaa41-7eae-42a8-8e18-42232f0e93e5 btime 1797207197 (khả năng #300).
DECODE-296: marker birth 23:41:24Z (3 đường), driver DAT 23:44:50Z, long OK
23:50:02Z, a 23:55:34Z, b 00:00:37Z, c 00:06:55Z, d 00:13:17Z, **GO
00:13:17Z** (driver-296.log). W1: không thấy marker W1 ở mọi đường kiểm tới
lúc chốt (~00:44Z). KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock, không
binary trong batch. Mọi ghi của T56 có gate-check `gate-check-296t56.sh
<label> || exit 1` kiểm MỌI đường marker DECODE/W1 + biến thể
-MEASURING/-ACTIVE (repo-1, hidden_files, /tmp, repo-1/hidden_files,
round296/295/294/293/292-t4/p3 + lịch sử) trước khi ghi. Tự khai process
redirect stdout còn sống khi marker lên 23:41:24Z: watcher gen61 (pid 6626,
log tự nuốt trong cửa DECODE/W1, 109 dòng poll bỏ ghi); không process ghi nào
khác của T56 trong cửa (waiter suite chạy dở bị marker cắt — 17/0/4 SKIP,
chạy lại trọn sau GO).

## §1. TÓM TẮT
- **POSTBOOT #297 = KHÔNG PASS FINAL (đề xuất, parent phán FINAL)**
  (affda28f, btime 20:35:01Z, chết ~22:09:39Z theo btime boot kế, sống
  ~5.678 s; gen60 49 poll ghi + 252 poll bỏ ghi trong DECODE, TẤT CẢ
  dpkg_lines=2/gst_sys=0, STALL-OBSERVED 21:50:20Z, selfcheck lib 0/6;
  không REPLAY_DONE/poll-PASS/POSTBOOT_PASS ở mọi đường). Verdict
  `round296-t56/POSTBOOT_FINAL-affda28f-T56-296.txt` 791 B / `0d3070ee`.
  Lệch ghi rõ: poll cuối gen60 22:09:57Z + T4 #122 22:10:02Z vẫn ghi
  affda28f sau btime boot kế 22:09:39Z (~20 s lệch đồng hồ/btime).
- **Boot #298 (865e7e35, btime 22:09:39Z, chết 23:35:08Z, sống 5.129 s):
  không watcher, bằng chứng duy nhất T4 poll #123/#124 22:11Z dpkg_lines=2
  postboot_exit=1 — đề xuất KHÔNG PASS, FINAL thuộc parent.** Boot #299
  (1e9f2640, 23:35:08Z→00:13:17Z, sống 2.289 s): gen61 poll dpkg 2/gst_sys 0
  trọn đời, STALL-OBSERVED 00:13:29Z (boot_age 2.301 s) — đề xuất KHÔNG
  PASS. Boot hiện tại 056eaa41 (khả năng #300): replay ĐANG TIẾN thật
  (dpkg 2→406, gst_sys 2, cache 36, lists 28 lúc 00:44Z), CHƯA PASS —
  FINAL thuộc T56-297.
- **Watcher: gen60** log cuối 22:09:57Z không END (chết cùng boot #297);
  **gen61** (pid 6626, spawn 23:37:50Z trên 1e9f2640 trước marker, END
  02:35:51Z) chết cùng reboot 00:13:17Z, log cuối 00:13:29Z STALL +
  W1-SKIP-SUMMARY 109 dòng; **gen62** (pid 2445, spawn 00:14:45Z trên
  056eaa41, END 02:35:51Z) đang chạy. Khoảng không-watcher ghi được
  gen60→gen61: 22:09:57Z→23:37:50Z = **87m53s** (5.273 s; gồm trọn đời
  #298 không watcher); gen61→gen62: 00:13:29Z→00:14:45Z = **76 s**.
- **O8 cross-check T56: CHẠY, KHÔNG FULL — khớp T8.** Gate PASS poll=1
  00:34:41Z thay-thế-chuẩn harness-6/6-on-boot (F-245-T8-1, summary T8
  attempt1 ALL DONE 5/5 trên 056eaa41; gst_so=269 debroot, dpkg=226 replay
  đang tiến, chưa POSTBOOT_PASS thật). WebKit attempt1 **exit=124**
  (timeout 480 s, S1 treo/crash), probe exit=5, attempt2 **exit=2** S1
  không đo được rect checkbox auto-proxy; Chromium **21/21**. O8 DONE
  00:44:11Z webkit1=124 webkit2=2 chromium=0. T8: webkit 2/2, chromium
  21/21 — hai lane khớp KHÔNG FULL, chuỗi O8 đề xuất GIỮ 0. Bundle
  `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` không đổi; preview.tsx
  md5 `0160a9e2` không đổi.
- **STALE: 32 → 33** (23:38:32Z trước marker: ACQ 1.737/REL 1.704/orphans
  33, possible-running 0 → **33 thật**, orphan mới `t8-round295`
  22:07:35Z 13/12 port 5490; re-check sau GO 00:44:20Z ACQ 1.744/REL 1.711
  orphans 33 giữ nguyên). Prune: **1 xóa** `cooldown-t8-round246` (mtime
  01:29:17Z 07/12 trong bounds 06/12 23:35:51 → 07/12 02:35:51;
  python=find khớp sau sửa lỗi sed bounds của chính T56 — lần chạy đầu
  assert MISMATCH, 0 xóa, sửa rồi chạy lại); queue 117 → 116; overdue
  >168h 36.
- **Suites: 75 PASS / 0 FAIL / 0 SKIP** (fail-loud 29/0/0 + o8gate-glob
  9/0 trước marker; waiter-glob sau GO **21/0/0**; bootcheck-waiter sau GO
  **16/0/0** sau re-baseline EXPECT_BOOT sang 056eaa41 — lần chạy đầu trên
  boot mới 14/2 FAIL W2/C2 do EXPECT_BOOT cũ 1e9f2640, ghi rõ).
- **DECODE-296: marker 23:41:24Z, GO 00:13:17Z.** T56 mọi ghi trước marker
  hoặc sau GO với gate mọi đường marker `|| exit 1`; watcher gen61 tự nuốt
  log trong cửa (109 dòng). **Ứng viên caveat/F của T56: 0** (mtime log
  gen61 cuối trước marker 23:41:21Z).

## §2. POSTBOOT
### §2.1. Boot #297 — KHÔNG PASS FINAL đề xuất (chết ~22:09:39Z)
- affda28f-930b-458b-aa1e-c78c310f5299, btime 20:35:01Z, sống ~5.678 s.
  Gen60 spawn 20:38:19Z init dpkg 2/gst_sys 0/cache 0/lists 3 frozen từ
  20:35:48Z; 49 poll ghi + 252 bỏ ghi tất cả 2/0; STALL-OBSERVED
  21:50:20Z MONITOR-ONLY; selfcheck lib 0/6 plugin 0; T4 gate0
  postboot_exit=1 suốt 124 poll. Verdict 791 B / `0d3070ee`.
### §2.2. Boot #298 / #299 / hiện tại
- #298 865e7e35 (22:09:39Z→23:35:08Z): không watcher; T4 #123/#124 dpkg=2
  postboot_exit=1 — đề xuất KHÔNG PASS. #299 1e9f2640
  (23:35:08Z→00:13:17Z): gen61 dpkg 2/gst_sys 0 trọn đời,
  STALL-OBSERVED 00:13:29Z — đề xuất KHÔNG PASS. #300 khả năng 056eaa41
  (btime 00:13:17Z): gen62 init dpkg 2/gst_sys 0, replay tiến thật tới
  dpkg 406/gst_sys 2/cache 36/lists 28 lúc 00:44Z — CHƯA PASS, FINAL
  thuộc T56-297.
### §2.3. Boot cũ — giữ nguyên
- #296 PASS FINAL, #295 PASS FINAL, #294 PASS FINAL, #293 KHÔNG PASS
  FINAL, #292 KHÔNG PASS FINAL (aggregate 295 §14.2(g)). Không phán lại.

## §3. WATCHER
- **Gen60** (#297): log cuối 22:09:57Z không END. **Gen61** (pid 6626,
  23:37:50Z trên 1e9f2640, trước marker): chết cùng reboot, log cuối
  00:13:29Z, 109 dòng bỏ ghi trong DECODE. **Gen62** (pid 2445,
  00:14:45Z trên 056eaa41): đang chạy, END 02:35:51Z. Khoảng
  không-watcher gen60→61 **87m53s**, gen61→62 **76 s**.

## §4. KIT round296-t56
- Copy scripts từ round295-t56 (26 file .sh/.py/.mjs + smoke); re-baseline
  EXPECT_BOOT 1e9f2640 + btime 1797204908 ở o8-driver + run-webkit/
  chromium/5pha, sau reboot re-baseline tiếp sang 056eaa41/1797207197
  (+ bootcheck extracts); END watcher 02:35:51Z 14/12; bounds prune OPEN
  13/12 23:35:51, CLOSE 14/12 02:35:51, LO/HI 06/12 23:35:51 / 07/12
  02:35:51; gate-check + watcher W1_PATHS + prune script bổ sung
  round296 + giữ round295 + lịch sử; o8-driver glob POSTBOOT round296-t56/t5
  + giữ round295/294/293/292, summary harness bổ sung round296-t8; lock O8
  t56-round296, TMP8 /tmp/t56-296-run. bash -n + py_compile OK. Kit dựng
  23:37:20Z, trước marker 23:41:24Z, mọi ghi gate-check `|| exit 1`.

## §5. O8 / BUNDLE / SUITES
### §5.1. O8 cross-check T56 — CHẠY, KHÔNG FULL (khớp T8)
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`** không đổi;
  preview.tsx `0160a9e2` không đổi.
- Gate: POSTBOOT_PASS/poll-PASS cho 056eaa41 không có; thay-thế-chuẩn
  harness T8 ALL DONE 5/5 (webkit 84l10=0 85m4=0 86n2=-1; chromium
  84l10=0 85m4=0 86n2=0, BOOT-CHECK-OK 056eaa41) + selfcheck T56 boot
  056eaa41 → O8-GATE-PASS poll=1 00:34:41Z gst_so=269/dpkg=226.
- WebKit attempt1 exit=124 (timeout, S1), probe exit=5, attempt2 exit=2
  S1 rect checkbox; Chromium 21/21. **KHÔNG FULL**; T8 cùng kết luận
  (2/2 + 21/21) — chuỗi O8 đề xuất GIỮ 0 thuộc T8/parent.
### §5.2. Suites — 75/0/0
- fail-loud **29/0/0** + o8gate-glob **9/0** (trước marker); waiter-glob
  sau GO **21/0/0** (lần dở trong cửa 17/0/4 SKIP); bootcheck-waiter sau
  GO **16/0/0** (lần đầu boot mới 14/2 do EXPECT_BOOT cũ, re-baseline rồi
  chạy lại). Tổng **75/0/0** (stdout /tmp/t56-296-run/).

## §6. STALE / PRUNE
- 23:38:32Z (trước marker): ACQ 1.737/REL 1.704/orphans 33,
  possible-running 0, newest orphan t8-round295 22:07:35Z 13/12 port 5490
  → **STALE thật 33 (32 → 33)**. Re-check 00:44:20Z: 1.744/1.711/33 giữ.
- Prune: bounds OK (06/12 23:35:51 → 07/12 02:35:51); queue 117 → 116;
  candidates python=find=[cooldown-t8-round246]; **DELETED 1**; overdue
  36. Lần chạy đầu assert MISMATCH do lỗi sed bounds của T56 (0 xóa),
  sửa + chạy lại khớp.

## §7. DECODE-296 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Cửa P3: marker birth 23:41:24Z (hidden_files + repo-1 + /tmp), driver
  DAT 23:44:50Z, long OK 23:50:02Z, a 23:55:34Z, b 00:00:37Z, c
  00:06:55Z, d 00:13:17Z, **GO 00:13:17Z** (driver-296.log).
- T56: mọi ghi trước marker 23:41:24Z hoặc sau GO 00:13:17Z, mỗi ghi
  gate-check mọi đường marker `|| exit 1`; watcher gen61 tự nuốt log
  trong cửa (109 dòng). **Ứng viên caveat/F của T56: 0.**
- W1: không thấy W1-ACTIVE/-MEASURING ở /tmp, repo-1, hidden_files,
  round296-t4 tới lúc chốt ~00:44Z; cửa yên/W1 chính thức thuộc T4/parent.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#298→#299 khả năng 23:35:08Z** (43 s trước đợt mở; #298 sống 5.129 s).
  **#299→#300 khả năng 00:13:17Z** đúng giây DECODE GO (#299 sống
  2.289 s; gen61 + waiter T8 bị giết, harness/O8/suites trên boot mới).
  POSTBOOT: #297 KHÔNG PASS FINAL đề xuất; #298/#299 đề xuất KHÔNG PASS;
  056eaa41 replay đang tiến dpkg 406/gst_sys 2, CHƯA PASS.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt ~00:44Z)
- **8/12 lane còn lại đã có LIMITS** (P1/P3/T01/T1/T2/T5/T7/T8; P2/P4/T4/T10
  chưa thấy). O8: T56 KHÔNG FULL (124/2 + 21/21) khớp T8 (2/2 + 21/21);
  harness T8 trọn 5/5 là route gate của cả hai lane.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-affda28f (791 B/`0d3070ee`) trong
  `round296-t56/`.
- `replay-watch-296-gen61.log` (spawn 23:37:50Z, STALL 00:13:29Z, 109
  dòng bỏ ghi DECODE); `replay-watch-296-gen62.log` (spawn 00:14:45Z,
  dpkg 2→406); selfcheck 1e9f2640 + 056eaa41 (`smoke/`).
- O8: gate PASS poll=1 00:34:41Z harness-6/6 gst_so=269 dpkg=226;
  webkit1=124 webkit2=2 chromium=21/21; bundle Dv4FYc5Y
  1.863.604 B/`42d07fbf`; preview.tsx `0160a9e2`; log `o8-296t56.log`.
- STALE/prune: queue 117 → 116, xóa 1; stale296-check.txt (33 orphans).
- Suites 29/21/9/16 = 75/0/0.

## §11. SỐ NỘP
- Nộp trước FREEZE 01:35Z. POSTBOOT #297 KHÔNG PASS FINAL đề xuất (replay
  stall trọn đời, dpkg 2/gst_sys 0); #298/#299 đề xuất KHÔNG PASS;
  056eaa41 replay đang tiến, CHƯA PASS.
- Watcher gen60 cuối 22:09:57Z; gen61 23:37:50Z chết cùng reboot
  00:13:17Z; gen62 00:14:45Z đang chạy; khoảng không-watcher 87m53s + 76 s.
- O8 T56 CHẠY KHÔNG FULL (webkit 124/2, chromium 21/21) khớp T8; chuỗi
  đề xuất GIỮ 0.
- STALE 32 → 33; prune xóa 1 queue 117 → 116. Suites 75/0/0. DECODE GO
  00:13:17Z; T56 ứng viên caveat/F: 0.
- 3 cờ: (1) `docs/PHASE9_ROUND296_T56_LIMITS.md`; (2) `.done` cùng tên;
  (3) paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round296-t56.txt`.
