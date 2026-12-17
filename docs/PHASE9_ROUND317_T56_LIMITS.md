# PHASE9_ROUND317_T56_LIMITS.md — T56 đợt 317: POSTBOOT / watcher / STALE / O8

Đợt 317 mở sched 23:35:51Z 16/12/2026; FREEZE 01:35Z 17/12;
hạn cứng 02:35Z. Neo aggregate 316 §14.2(q): T56-317 =
POSTBOOT #338 khi boot đã chết + watcher gen85 + O8
cross-check trọn gate poll-PASS + STALE 36 + tự khai ứng
viên đối chiếu scan. **Boot hiện tại
0fda70d7-4802-487c-bba8-96b691f10c86, uptime -s
23:34:48Z 16/12** (T56 kiểm trực tiếp lúc mở lane và lúc
chốt; #338 8374009b đã chết sang boot này). KHÔNG push,
KHÔNG release/tag, KHÔNG code giả/mock, không binary trong
batch. Mọi ghi chủ động của lane có gate-check
`gate-check-317t56.sh <label> || exit 1` thật trong cùng
lệnh trước khi ghi (bootstrap kit dùng gate-check-316 +
kiểm marker round317 riêng, cùng lệnh `|| exit 1`). Chỉ
đề xuất, parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #338 8374009b = PASS FINAL qua repair quan sát
  (đề xuất, parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-8374009b-T56-317.txt` 1.194 B / md5
  `6937ba6f` (btime 21:22:40Z 16/12, chết sang 0fda70d7
  btime 23:34:48Z, sống 7.928 s; gen84 respawn 21:37:00Z
  init dpkg 156/gst 2/cache 115/lists 28; REPLAY_DONE
  21:45:42Z dpkg 419/gst 2 poll0 exit=1; repair exit=0
  21:49Z RE-CHECK đủ libs/GST/13 package; poll1 exit=0
  21:53Z DU DIEU KIEN gst 269/dpkg 1.173; O8 gate
  poll-PASS 21:55:42Z + O8 FULL attempt1 hai lane cùng
  boot; poll ổn định 1.173/269 tới poll cuối ghi được
  22:39:32Z, log dừng tại đó không END — đuôi mù
  22:39:32Z→23:34:48Z (55m16s) không quan sát, chưa giải
  thích, ghi nguyên làm caveat).
- **Boot hiện tại 0fda70d7: PASS qua replay hệ thống đầy
  đủ quan sát** (gen85 spawn 23:40:41Z pid 9032 init dpkg
  1.514/gst 269/cache 183/lists 37, apt đang chạy;
  REPLAY_DONE 23:42:13Z dpkg 1.569/gst 269/cache 184/
  lists 37, poll0 exit=0 DU DIEU KIEN, libs/GST/apt đủ
  hệ thống thật). Số thứ tự boot + FINAL thuộc
  parent/T56-318 khi boot chết.
- **Watcher gen85:** spawn 23:40:41Z pid 9032 trên
  0fda70d7, đang chạy lúc chốt, END 02:35:51Z 17/12,
  monitor-only. Khoảng không-watcher ghi được: gen84 poll
  cuối 22:39:32Z → gen85 spawn 23:40:41Z = 61m09s (gồm
  đuôi mù #338 + 5m53s đầu boot mới).
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 — gate
  poll-PASS thật.** Driver start 23:43:10Z (gate-check
  PASS, EXPECT_BOOT 0fda70d7/btime 1797464088), lock
  t56-round317 acquire 23:43:10Z; **O8-GATE-PASS poll=1
  23:43:11Z** (poll0-0fda70d7, gst_so=269 dpkg=1.569
  inspect=1.624). WebKit **attempt1 exit=0 21/21**
  23:45:35Z; attempt2 start 23:48:36Z trong khe gate
  PASS, exit=0 **21/21** 23:51:18Z; flush attempt2
  MARKER-HOLD tới TIMEOUT-1800s (scratch giữ /tmp, flush
  cuối đợt đủ file); Chromium chờ phase-gate, start
  00:22:22Z sau GO, **21/21** exit=0; **O8 DONE
  00:23:44Z webkit1=0 webkit2=0 chromium=0**, lock nhả
  00:23:46Z giữ 2.436 s (phần lớn chờ DECODE). Trước
  FREEZE 01:35Z. Chuỗi O8 phía T56 đề xuất tăng nếu T8
  cũng FULL attempt1 trọn — parent/T8 phán (đợt 316
  chuỗi 0 → 1). Bundle giữ `index-Y0EnfW16.js`
  1.863.809 B / md5 `59198dc7`; preview.tsx `0160a9e2`
  không đổi (kiểm 23:41Z + driver start).
- **STALE: GIỮ 36 (đề xuất, parent FINAL)** (check
  23:41:01Z: ACQ 1.924/REL 1.888/orphans 36, unmatched
  REL 0, possible-running 0, orphan mới nhất t8-round311
  ACQ 06:38:25Z port 5490). Prune cửa sổ đợt 317
  [23:35:51Z 16/12, 02:35:51Z 17/12): **xóa 0**
  (python=find khớp, bounds assert open/close−168h PASS),
  queue 130 → 130, overdue >168h 40.
- **Suites: KHÔNG CHẠY đợt này** — ưu tiên O8 trọn qua
  cửa DECODE + nộp 3 cờ trước FREEZE. Ghi trung thực,
  không suy số suite.
- **DECODE-317:** marker hiện từ trước 23:45:36Z
  (phase-gate MARKER-HOLD đầu; watcher poll cuối ghi
  được 23:44:15Z, bỏ 75 dòng poll, summary 00:22:37Z),
  khe gate PASS ~23:48:36Z (attempt2 launch), marker
  /tmp birth lại 23:48:44Z, GO trước 00:22:22Z
  (chromium phase-gate PASS; P3 thẩm quyền khung cửa).
  **W1-317:** chưa quan sát cửa nào phía T56 tới lúc
  chốt 00:24Z. **Ứng viên tự khai đối chiếu scan P3:
  daemon/driver-append** — `replay-watch-317-gen85.log`
  (birth 23:40:41Z trước marker, im trong cửa, chỉ
  summary), phase-gate log MARKER-HOLD append trong cửa
  (scratch /tmp, flush 00:23:45Z sau GO), O8 driver
  log/scratch attempt2 append xuyên cửa (launch trong
  khe PASS, flush/chromium hold đúng luật, tổng kết
  driver mid-window=0). Mọi ghi chủ động của T56 trước
  marker (kit/spawn gen85/STALE/prune/verdict #338/O8
  start 23:39–23:43Z) hoặc sau GO với gate-check
  `|| exit 1` (LIMITS/paths/.done).

## §2. POSTBOOT
### §2.1. #338 8374009b PASS FINAL qua repair (đề xuất)
- Repair exit=0, poll1 exit=0 gst 269/dpkg 1.173, poll
  ổn định tới 22:39:32Z, đuôi mù 55m16s caveat. Verdict
  1.194 B / `6937ba6f`.
### §2.2. 0fda70d7 (boot hiện tại)
- PASS qua replay đầy đủ quan sát (REPLAY_DONE
  23:42:13Z dpkg 1.569/gst 269, poll0 exit=0). FINAL
  T56-318/parent khi boot chết.

## §3. WATCHER
- **Gen84** poll cuối 22:39:32Z, không END. **Gen85**:
  spawn 23:40:41Z pid 9032 trên 0fda70d7, đang chạy,
  END 02:35:51Z 17/12, monitor-only. Khoảng
  không-watcher ghi được 61m09s.

## §4. KIT round317-t56
- Kit dựng 23:39Z trước marker (copy kit 316, sed
  316→317/gen84→gen85/END 02:35:51Z 17/12, lock
  t56-round317, TMP8 /tmp/t56-317-run; bổ sung marker
  round316 cạnh round317 trong gate-check/watcher/
  phase-gate/marker-gate/prune script; script
  STALE/prune cửa sổ đợt 317, bounds assert PASS;
  bash -n + py_compile PASS). O8 re-baseline qua env
  T8_EXPECT_BOOT/T8_EXPECT_BTIME, không sửa kit.

## §5. O8 / BUNDLE
- Bundle giữ `index-Y0EnfW16.js` **1.863.809 B / md5
  `59198dc7`**; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) poll=1** 23:43:11Z gst_so=269
  dpkg=1.569 inspect=1.624; WebKit **attempt1 exit=0
  21/21**, attempt2 exit=0 21/21 (launch khe gate PASS
  23:48:36Z, flush hold TIMEOUT-1800s scratch giữ,
  flush cuối đủ), Chromium 21/21 sau GO; O8 DONE
  00:23:44Z webkit1=0 webkit2=0 chromium=0 — FULL
  attempt1 phía T56; chuỗi O8 thuộc T8/parent.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 23:41:01Z: ACQ 1.924/REL 1.888/orphans 36, possible 0
  → **STALE thật 36 (GIỮ 36, orphan mới nhất
  t8-round311 06:38:25Z)**.
- Prune: queue 130 → 130; candidates python=find=[];
  **DELETED 0**; overdue 40.

## §7. DECODE-317 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- DECODE marker hiện trước 23:45:36Z, khe PASS
  ~23:48:36Z, marker birth lại 23:48:44Z, GO trước
  00:22:22Z; watcher bỏ 75 dòng poll có summary. W1
  chưa quan sát cửa nào tới 00:24Z phía T56.
- T56: mọi ghi chủ động trước marker hoặc sau GO,
  gate-check `|| exit 1` thật trong cùng lệnh. **Ứng
  viên tự khai: daemon/driver-append** (watcher log im
  trong cửa; phase-gate MARKER-HOLD append; O8 attempt2
  log/scratch append xuyên cửa, launch khe PASS,
  mid-window=0) — P3/T4 đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#338 8374009b btime 21:22:40Z chết sang 0fda70d7
  btime 23:34:48Z 16/12, trước sched đợt 317 63 s.**
  POSTBOOT: #338 PASS FINAL qua repair đề xuất (caveat
  đuôi mù 55m16s); 0fda70d7 PASS qua replay đầy đủ
  quan sát.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Poll0 file t5-postboot-poll0-0fda70d7.log khớp O8-GATE
  poll=1 cùng boot + REPLAY_DONE gen85 cùng dpkg
  1.569/gst 269. Verdict #338 khớp log gen84 + poll1/
  repair đợt 316 trên đĩa. Bundle Y0EnfW16 +
  preview.tsx không đổi lúc kiểm 23:41Z. Lock nhả
  t56-round317 00:23:46Z trong o8-lock.log.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-8374009b (1.194 B/`6937ba6f`)
  trong `round317-t56/`.
- `replay-watch-317-gen85.log` (spawn init 1.514/269,
  REPLAY_DONE 23:42:13Z 1.569/269 poll0 exit=0, bỏ 75
  poll trong DECODE + summary 00:22:37Z);
  `t5-postboot-poll0-0fda70d7.log` exit=0 DU DIEU KIEN.
- O8: gate poll-PASS poll=1 23:43:11Z gst_so=269
  dpkg=1.569 inspect=1.624; webkit attempt1=0 (21/21)
  attempt2=0 (21/21) chromium=21/21; bundle Y0EnfW16
  1.863.809 B/`59198dc7`; preview.tsx `0160a9e2`; log
  `o8-317t56.log`, phase-gate hold 68/tổng kết
  mid-window=0.
- STALE/prune: queue 130 → 130, xóa 0;
  stale317-check.txt + prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 00:23:44Z trước FREEZE 01:35Z. POSTBOOT #338
  PASS FINAL qua repair đề xuất (caveat đuôi mù);
  0fda70d7 PASS qua replay đầy đủ quan sát.
- Watcher gen85 spawn 23:40:41Z đang chạy; khoảng
  không-watcher ghi được 61m09s.
- O8 T56 CHẠY TRỌN gate **poll-PASS thật**, FULL
  **attempt1** (webkit 0/0, chromium 21/21); chuỗi O8
  parent/T8 phán.
- STALE GIỮ 36; prune xóa 0 queue 130 → 130. Suites
  không chạy. DECODE GO trước 00:22:22Z, W1 chưa quan
  sát; T56 ứng viên tự khai: daemon/driver-append.
- 3 cờ: (1) `docs/PHASE9_ROUND317_T56_LIMITS.md`; (2)
  `.done` cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round317-t56.txt`.
