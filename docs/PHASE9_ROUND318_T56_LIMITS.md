# PHASE9_ROUND318_T56_LIMITS.md — T56 đợt 318: POSTBOOT / watcher / STALE / O8

Đợt 318 mở sched 02:35:51Z 17/12/2026; FREEZE 04:35Z; hạn cứng
05:35Z. Neo aggregate 317 §14.2(q): T56-318 = POSTBOOT #339
0fda70d7 khi boot đã chết + watcher gen86 + O8 cross-check trọn
gate poll-PASS + STALE 36 + tự khai ứng viên đối chiếu scan.
**Hai reboot trong đợt: boot mở đợt 96442d6f-563f-4777-9c6f-
134b5e2c1318 btime 02:30:51Z chết sang boot hiện tại
06009125-8309-4163-aca1-a1bde15ff1ed btime 03:25:24Z** (T56 kiểm
trực tiếp boot_id/uptime; số thứ tự parent phán). KHÔNG push,
KHÔNG release/tag, KHÔNG code giả/mock, không binary trong batch.
Mọi ghi chủ động của lane có gate-check
`gate-check-318t56.sh <label> || exit 1` thật trong cùng lệnh
trước khi ghi (bootstrap kit dùng gate-check-317 + kiểm marker
round318 riêng, cùng lệnh `|| exit 1`). Chỉ đề xuất, parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #339 0fda70d7 = PASS FINAL qua replay quan sát
  (đề xuất, parent phán FINAL)** — verdict
  `POSTBOOT_FINAL-0fda70d7-T56-318.txt` 981 B / md5 `12a78597`
  (btime 23:34:48Z 16/12, chết sang 96442d6f btime 02:30:51Z
  17/12, sống 10.563 s; gen85 spawn 23:40:41Z init dpkg
  1.514/gst 269/cache 183/lists 37; REPLAY_DONE 23:42:13Z dpkg
  1.569/gst 269/cache 184/lists 37, poll0 exit=0 DU DIEU KIEN;
  O8 gate poll-PASS 23:43:11Z + O8 FULL attempt1 hai lane cùng
  boot; poll ổn định 1.569/269 tới poll cuối ghi được
  01:35:36Z, log dừng tại đó không END — đuôi mù
  01:35:36Z→02:30:51Z (55m15s) không quan sát, ghi nguyên làm
  caveat; đối chiếu T5-318: toàn bộ lan dừng ghi ~01:35Z).
- **Boot 96442d6f (mở đợt): KHÔNG PASS quan sát** — dpkg=2/
  gst_sys=0 suốt đời quan sát, system replay không chạy, watcher
  gen86 STALL-OBSERVED 03:12:47Z (boot_age 2.516 s, frozen
  2.227 s, monitor-only không repair); T56 chạy repair tay sau
  DECODE GO (verify exit=1 CHUA DU 03:14:54Z, apt-get update
  mirror chậm) nhưng reboot 03:25:24Z cắt ngang trước poll1 —
  không poll-PASS nào cho boot này. Sống 02:30:51→03:25:24Z
  (3.273 s).
- **Boot hiện tại 06009125: replay đang chạy, chưa PASS lúc
  chốt** — system replay apt-get update 03:26Z, lists 3→37
  ~03:40Z, dpkg 2→67 (03:42Z)→127→259→347→488→541→640
  (04:04Z, đứng 640 tới 04:12Z, gst_sys 33, cache 95, apt còn
  chạy). FINAL thuộc T56-319/parent khi boot chết.
- **Watcher gen86:** spawn 02:40:04Z pid 5701 trên 96442d6f,
  END 05:35:51Z, monitor-only; DECODE nuốt 114 dòng poll
  (W1-SKIP-SUMMARY 03:12:47Z); chết theo reboot, respawn
  03:26:54Z pid 2037 trên 06009125, đang chạy lúc chốt.
  Khoảng không-watcher ghi được: gen85 poll cuối 01:35:36Z →
  gen86 spawn 02:40:04Z = 64m28s.
- **O8 cross-check T56: KHÔNG CHẠY (GATE-FAIL, không phải FAIL
  sản phẩm).** Driver lần 1 start 03:14:36Z trên 96442d6f
  (lock t56-round318 acquire 03:14:38Z, gate poll postboot=0
  dpkg=2), chết theo reboot 03:25:24Z. Driver lần 2 start
  03:26:55Z trên 06009125 (EXPECT_BOOT/btime khớp, lock acquire
  03:26:56Z, lock stale của driver lần 1 được dọn đúng luật),
  gate poll 1→45 (03:26:57→04:11:23Z) postboot=0 suốt,
  gst_so=269 (debroot) dpkg 2→640; **O8-GATE-FAIL 04:12:23Z
  sau 45 phút — ABORT không chạy O8 (F-217-T8-1)**, lock nhả
  04:12:23Z giữ 2.727 s. Không attempt WebKit/Chromium nào.
  Chuỗi O8 thuộc T8/parent phán (đợt 317 chuỗi 1 → 2; đợt này
  phía T56 không FULL). Bundle giữ `index-Y0EnfW16.js`
  1.863.809 B / md5 `59198dc7`; preview.tsx `0160a9e2` không
  đổi (kiểm 02:40Z + 04:12Z).
- **STALE: GIỮ 36 (đề xuất, parent FINAL)** (check 02:40:21Z:
  ACQ 1.931/REL 1.895/orphans 36, unmatched REL 0,
  possible-running 0, orphan mới nhất theo scan lane
  t8-round311 ACQ 06:38:25Z 16/12 port 5490). Prune cửa sổ
  đợt 318 [02:35:51Z, 05:35:51Z) 17/12: **xóa 2**
  (cooldown-t56-round269 mtime 03:59:40Z 10/12 +
  cooldown-t8-round269 04:14:45Z 10/12; python=find khớp,
  bounds assert open/close−168h PASS), queue 131 → 129,
  overdue >168h 40.
- **Suites: KHÔNG CHẠY đợt này** — ưu tiên POSTBOOT/watcher/
  O8 gate + nộp 3 cờ trước FREEZE. Ghi trung thực.
- **DECODE-318:** marker /tmp/DECODE-MEASURING hiện từ trước
  02:41:34Z (poll watcher cuối ghi được; birth lại 02:45Z),
  GO trước 03:12:47Z (watcher resume + summary; P3 thẩm quyền
  khung cửa). **W1-318:** chưa quan sát cửa nào phía T56 tới
  lúc chốt 04:12Z. **Ứng viên tự khai đối chiếu scan P3:
  daemon-append** — `replay-watch-318-gen86.log` (birth
  02:40:04Z trước marker, im trong cửa, chỉ summary
  03:12:47Z). Mọi ghi chủ động của T56 trước marker
  (kit/spawn gen86/STALE/prune/verdict #339 02:38–02:40Z)
  hoặc sau GO với gate-check `|| exit 1` (repair, O8 driver
  ×2, LIMITS/paths/.done); phase-gate O8 PASS 8/8 vắng cả
  acquire lẫn release/flush, mid-window không có ghi O8 nào
  (driver chỉ poll gate trong /tmp).

## §2. POSTBOOT
### §2.1. #339 0fda70d7 PASS FINAL qua replay (đề xuất)
- REPLAY_DONE 23:42:13Z, poll0 exit=0, ổn định 1.569/269 tới
  01:35:36Z, đuôi mù 55m15s caveat. Verdict 981 B / `12a78597`.
### §2.2. 96442d6f (boot mở đợt, đã chết)
- KHÔNG PASS quan sát: dpkg=2/gst=0, STALL-OBSERVED
  03:12:47Z, repair tay bị reboot cắt trước poll1, 0 poll-PASS.
### §2.3. 06009125 (boot hiện tại)
- Replay đang chạy, dpkg 640/gst_sys 33 lúc 04:12Z, chưa PASS.
  FINAL T56-319/parent khi boot chết.

## §3. WATCHER
- **Gen85** poll cuối 01:35:36Z, không END. **Gen86**: spawn
  02:40:04Z pid 5701 trên 96442d6f, bỏ 114 dòng trong DECODE,
  chết theo reboot 03:25:24Z, respawn 03:26:54Z pid 2037 trên
  06009125, đang chạy, END 05:35:51Z, monitor-only. Khoảng
  không-watcher ghi được 64m28s.

## §4. KIT round318-t56
- Kit dựng 02:38Z trước marker (copy kit 317, sed
  317→318/gen85→gen86/END 05:35:51Z 17/12, lock t56-round318,
  TMP8 /tmp/t56-318-run; bổ sung marker round318 cạnh round317
  trong gate-check/watcher/phase-gate/marker-gate/prune
  script, gồm DECODE round317/318 t4+p3 trong phase/marker-
  gate; script STALE/prune cửa sổ đợt 318, bounds assert PASS;
  bash -n + py_compile PASS). O8 re-baseline qua env
  T8_EXPECT_BOOT/T8_EXPECT_BTIME từng boot, không sửa kit.

## §5. O8 / BUNDLE
- Bundle giữ `index-Y0EnfW16.js` **1.863.809 B / md5
  `59198dc7`**; preview.tsx `0160a9e2` không đổi.
- **O8 KHÔNG CHẠY**: driver ×2 (96442d6f chết theo reboot;
  06009125 gate poll 45/45 postboot=0 → GATE-FAIL 04:12:23Z
  ABORT F-217-T8-1). Không attempt nào; chuỗi O8 T8/parent.
- Suites không chạy — xem §1.

## §6. STALE / PRUNE
- 02:40:21Z: ACQ 1.931/REL 1.895/orphans 36, possible 0
  → **STALE thật 36 (GIỮ 36, orphan mới nhất t8-round311
  06:38:25Z 16/12 theo scan lane)**.
- Prune: queue 131 → 129; candidates python=find=
  [cooldown-t56-round269, cooldown-t8-round269];
  **DELETED 2**; overdue 40.

## §7. DECODE-318 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- DECODE marker hiện trước 02:41:34Z, birth lại 02:45Z, GO
  trước 03:12:47Z; watcher bỏ 114 dòng poll có summary. W1
  chưa quan sát cửa nào tới 04:12Z phía T56.
- T56: mọi ghi chủ động trước marker hoặc sau GO,
  gate-check `|| exit 1` thật trong cùng lệnh. **Ứng viên tự
  khai: daemon-append** (watcher log im trong cửa) — P3/T4
  đối chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **#339 0fda70d7 btime 23:34:48Z 16/12 chết sang 96442d6f
  btime 02:30:51Z 17/12, trước sched đợt 318 5 phút.**
- **96442d6f chết sang 06009125 btime 03:25:24Z 17/12, giữa
  đợt** (repair apt-get update + O8 driver lần 1 + watcher
  gen86 lần 1 chết theo). POSTBOOT: #339 PASS FINAL qua
  replay đề xuất (caveat đuôi mù); 96442d6f KHÔNG PASS quan
  sát; 06009125 replay đang chạy chưa PASS lúc chốt.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- Verdict #339 khớp log gen85 + poll0 đợt 317 trên đĩa +
  T5-318 (Replay #339 FULL, lan dừng ~01:35Z). STALL gen86
  khớp dpkg=2/gst=0 quan sát trực tiếp + verify exit=1.
  Replay 06009125 khớp watcher poll + O8-GATE poll dpkg
  2→640. Bundle Y0EnfW16 + preview.tsx không đổi lúc kiểm
  02:40Z/04:12Z. Lock nhả t56-round318 04:12:23Z trong
  o8-lock.log.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-0fda70d7 (981 B/`12a78597`) trong
  `round318-t56/`.
- `replay-watch-318-gen86.log` (spawn 02:40:04Z dpkg 2/gst 0,
  STALL 03:12:47Z, bỏ 114 poll trong DECODE + summary,
  respawn 03:26:54Z, replay dpkg→640/gst_sys 33);
  `t5-postboot-verify-96442d6f.log` exit=1 CHUA DU.
- O8: driver ×2, gate poll 45/45 postboot=0, GATE-FAIL
  04:12:23Z; bundle Y0EnfW16 1.863.809 B/`59198dc7`;
  preview.tsx `0160a9e2`; log `o8-318t56.log`, phase-gate
  PASS 8/8 vắng acquire/release/flush.
- STALE/prune: queue 131 → 129, xóa 2;
  stale318-check.txt + prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- POSTBOOT #339 PASS FINAL qua replay đề xuất (caveat đuôi
  mù 55m15s); 96442d6f KHÔNG PASS quan sát (stall, repair bị
  reboot cắt); 06009125 replay đang chạy chưa PASS.
- Watcher gen86 spawn 02:40:04Z + respawn 03:26:54Z đang
  chạy; khoảng không-watcher ghi được 64m28s.
- O8 T56 **KHÔNG CHẠY (GATE-FAIL 45 poll, replay chưa xong —
  không phải FAIL sản phẩm)**; chuỗi O8 parent/T8 phán.
- STALE GIỮ 36; prune xóa 2 queue 131 → 129. Suites không
  chạy. DECODE GO trước 03:12:47Z, W1 chưa quan sát; T56 ứng
  viên tự khai: daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND318_T56_LIMITS.md`; (2)
  `.done` cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round318-t56.txt`.
