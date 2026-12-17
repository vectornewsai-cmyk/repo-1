# PHASE9_ROUND307_T56_LIMITS.md — T56 đợt 307: POSTBOOT / watcher / STALE / O8

Đợt 307 mở sched 14:35:51Z 15/12/2026; FREEZE 16:35Z; hạn cứng
17:35Z. Neo aggregate 306 §14.2(g)(m)(q) + §12 T56-306: T56-307 =
POSTBOOT #318 86e9300e khi boot đã chết + watcher gen75 + O8
cross-check trọn gate poll-PASS + STALE 35 + tự khai ứng viên đối
chiếu scan P3. **Kế thừa trung thực:** lane T56 trước error
database timeout ~14:55Z chưa nộp cờ; kit round307-t56, verdict
POSTBOOT, stale/prune check 14:45:25Z, watcher gen75 spawn
14:44:32Z pid 16132 trên boot 9d3ee1eb (uptime -s 12:57:39Z) là
của lane trước — lane tiếp nối kiểm đĩa trực tiếp 14:55:51Z,
KHÔNG spawn trùng watcher/O8 khi process cũ còn chạy. **Reboot
giữa DECODE:** boot 9d3ee1eb chết, boot hiện tại
796822de-8975-4ca2-8c89-70a87a16e152 uptime -s 15:41:19Z
(btime 1797349279) — số thứ tự boot/reboot parent phán.
DECODE-307: driver marker 14:51:15Z (long att1 OK 14:56:58Z,
a OK 15:11:23Z, b OK 15:21:57Z, c OK 15:33:13Z, d dở dang lúc
reboot) → resume d sau reboot → GO 15:57:31Z (driver P3 log).
W1: watcher bỏ 6 dòng poll trong cửa W1 (W1-SKIP-SUMMARY
14:50:35Z). KHÔNG push, KHÔNG release/tag, KHÔNG code
giả/mock, không binary trong batch. Mọi ghi chủ động của lane
tiếp nối có gate-check `gate-check-307t56.sh <label> || exit 1`
trước khi ghi; trong cửa DECODE lane chỉ đọc/chờ GO; O8 chỉ
chạy SAU GO. Chỉ đề xuất, parent FINAL.

## §1. TÓM TẮT
- **POSTBOOT #318 86e9300e = PASS FINAL (đề xuất, parent phán
  FINAL)** — verdict kế thừa lane trước
  `POSTBOOT_FINAL-86e9300e-T56-307.txt` 1.080 B / md5 `eb700b5f`
  (watcher gen74 respawn 11:05:30Z REPLAY_DONE dpkg 1.569/
  gst_sys 269/cache 180/lists 37, check-only exit=0,
  OBSERVE-ONLY 11:05:37Z; poll0b T56 11:05:36Z exit=0 DU DIEU
  KIEN đủ 13 package; gen74 poll giữ 1.569/269 tới 11:35:33Z,
  END 11:36:04Z; O8 T56+T8 đợt 306 FULL attempt1 trên boot
  này; boot chết trong (11:36:04Z, 11:43:19Z], sống ghi được
  09:34:43Z→11:36:04Z = 7.281 s, tối đa 7.716 s). PASS qua
  replay hệ thống đầy đủ.
- **Boot 9d3ee1eb (đầu đợt): POSTBOOT PASS quan sát** — watcher
  gen75 spawn 14:44:32Z pid 16132 REPLAY_DONE ngay (dpkg
  1.569/gst_sys 269/cache 180/lists 73, đóng băng từ
  13:15:19Z), check-only exit=0 14:44:33Z, OBSERVE-ONLY;
  t56/t5-postboot-poll0-9d3ee1eb.log exit=0 DU DIEU KIEN.
  Watcher poll giữ 1.569/269, bỏ 6 dòng trong cửa W1, poll
  cuối ghi được 14:51:05Z rồi im trong cửa DECODE + chết cùng
  boot (reboot 15:41:19Z), không END. FINAL thuộc T56-308.
- **Boot hiện tại 796822de: POSTBOOT PASS quan sát qua replay
  đầy đủ** — watcher gen75 respawn sau GO 15:58:29Z pid 7209
  (cùng gen75, END 17:35:51Z), init dpkg 134/gst_sys 0,
  REPLAY_DONE 16:06:33Z dpkg 1.569/gst_sys 269/cache 180/
  lists 71, t5-postboot-poll0-796822de.log DU DIEU KIEN đủ 13
  package. Đang chạy monitor-only, poll 1.569/269. FINAL
  thuộc T56-308 khi boot chết.
- **Watcher gen75:** spawn 14:44:32Z pid 16132 trên 9d3ee1eb,
  chết cùng boot; respawn 15:58:29Z pid 7209 trên 796822de.
  Khoảng không-watcher ghi được: poll cuối 14:51:05Z →
  respawn 15:58:29Z = 1h07m24s (DECODE + reboot). Không spawn
  trùng: lane tiếp nối kiểm ps thấy pid 16132 còn chạy
  14:55:51Z.
- **O8 cross-check T56: CHẠY TRỌN, FULL attempt1 — gate
  poll-PASS thật.** O8 driver start 15:58:51Z (gate-check PASS
  2/2, re-baseline EXPECT_BOOT 796822de/btime 1797349279 qua
  env, BOOT-CHECK-OK), lock t56-round307; gate poll 1→9
  dpkg 292→1.569, **O8-GATE-PASS poll-PASS (iii) 16:07:31Z**
  (t5-postboot-poll0-796822de.log, gst_so=269 inspect=1624
  dpkg=1.569). WebKit **attempt1 exit=0, 21/21** (16:11:30Z),
  attempt2 exit=0, 21/21 (16:14:34Z), Chromium **21/21**
  exit=0 (16:16:34Z); **O8 DONE 16:16:35Z webkit1=0
  webkit2=0 chromium=0**; phase-gate kiem=8 hold=0
  mid-window=0. Trước FREEZE 16:35Z. Chuỗi O8 (306: 8) đề
  xuất 8 → 9 nếu T8 khớp attempt1 — parent/T8 phán, T56
  không tự tăng. Bundle `index-Dv4FYc5Y.js` 1.863.604 B /
  md5 `42d07fbf` không đổi; preview.tsx md5 `0160a9e2`
  không đổi.
- **STALE: GIỮ 35** (kế thừa check lane trước 14:45:25Z: ACQ
  1.845/REL 1.810/orphans 35, possible-running 0, orphan mới
  nhất t56-round302 21:36:26Z 14/12). Prune: **1 xóa**
  (cooldown-t8-round259; candidates python=find khớp; queue
  129 → 128; overdue >168h 38).
- **Suites: KHÔNG CHẠY đợt này** — GO muộn 15:57:31Z (reboot
  giữa DECODE) + O8 DONE 16:16:35Z; ưu tiên O8 trọn + nộp 3
  cờ trước FREEZE. Ghi trung thực, không suy số suite.
- **DECODE-307:** driver marker 14:51:15Z → reboot giữa
  driver (d) → resume → GO 15:57:31Z. **Ứng viên tự khai đối
  chiếu scan P3: 1 file daemon-append** —
  `replay-watch-307-gen75.log` birth 14:44:32Z trước marker,
  watcher bỏ 6 dòng poll trong cửa W1 (summary 14:50:35Z),
  poll cuối 14:51:05Z trước marker 14:51:15Z, im suốt cửa
  DECODE (không ghi), chết cùng boot, respawn ghi tiếp sau
  GO 15:58:29Z. Mọi ghi chủ động của T56 trước marker
  (kit/poll0/STALE/prune/verdict 14:42–14:45Z, lane trước)
  hoặc sau GO với gate-check `|| exit 1` (lane tiếp nối:
  respawn watcher, O8, LIMITS/paths/.done); trong cửa lane
  tiếp nối chỉ đọc/chờ. P3/T4/parent phán theo scan.

## §2. POSTBOOT
### §2.1. #318 86e9300e PASS FINAL (đề xuất)
- 86e9300e: PASS qua replay đầy đủ 1.569/269, poll0b exit=0
  11:05:36Z — PASS FINAL đề xuất. Verdict 1.080 B / `eb700b5f`.
### §2.2. 9d3ee1eb PASS quan sát / 796822de PASS quan sát
- 9d3ee1eb: replay đầy đủ 1.569/269, poll0 exit=0 — PASS
  quan sát, chết reboot 15:41:19Z, FINAL T56-308.
- 796822de: replay đầy đủ 1.569/269 REPLAY_DONE 16:06:33Z,
  poll0 DU DIEU KIEN — PASS quan sát, FINAL T56-308.
- Boot cũ giữ nguyên (#309 KHÔNG PASS FINAL, #310 PASS
  FINAL, #311 KHÔNG PASS FINAL, #312 PASS FINAL, #313 PASS
  FINAL, #314 PASS FINAL, #315 PASS FINAL, #316 không bằng
  chứng PASS, #317 CHUA DU — aggregate 306 §14.2(g)).

## §3. WATCHER
- **Gen74** (86e9300e): END 11:36:04Z đợt 306. **Gen75**:
  spawn 14:44:32Z pid 16132 trên 9d3ee1eb, poll cuối
  14:51:05Z, chết cùng boot; respawn 15:58:29Z pid 7209 trên
  796822de, đang chạy, END 17:35:51Z 15/12, monitor-only,
  poll hiện 1.569/269. Khoảng không-watcher ghi được
  1h07m24s (DECODE + reboot).

## §4. KIT round307-t56 (kế thừa lane trước)
- Kit dựng 14:42–14:44Z trước marker 14:51:15Z (gate/marker/
  phase-gate/o8-driver/watcher gen75 END 17:35:51Z, lock
  t56-round307, TMP8 /tmp/t56-307-run). Lane tiếp nối chỉ
  re-baseline O8 qua env T8_EXPECT_BOOT/T8_EXPECT_BTIME cho
  boot 796822de, không sửa kit.

## §5. O8 / BUNDLE
- Bundle `index-Dv4FYc5Y.js` **1.863.604 B / md5 `42d07fbf`**
  không đổi; preview.tsx `0160a9e2` không đổi.
- Gate **poll-PASS (iii) 16:07:31Z** gst_so=269 inspect=1624
  dpkg=1.569; WebKit **attempt1 exit=0 21/21**, attempt2
  exit=0 21/21, Chromium 21/21; O8 DONE 16:16:35Z
  webkit1=0 webkit2=0 chromium=0 — FULL trọn attempt1;
  chuỗi O8 đề xuất 8 → 9 nếu T8 khớp attempt1, thuộc
  T8/parent.
- Suites không chạy (GO muộn) — xem §1.

## §6. STALE / PRUNE (kế thừa lane trước)
- 14:45:25Z: ACQ 1.845/REL 1.810/orphans 35, possible 0 →
  **STALE thật 35 (GIỮ 35)**.
- Prune: queue 129 → 128; candidates python=find=
  [cooldown-t8-round259]; **DELETED 1**; overdue 38.

## §7. DECODE-307 / W1 (đối chiếu P3/T4 — số F do P3/T4/T10/parent quyết)
- Driver marker 14:51:15Z; long/a/b/c OK att1; reboot giữa
  d; resume d; GO 15:57:31Z. W1: watcher bỏ 6 dòng poll,
  summary 14:50:35Z (cửa W1 trước DECODE).
- T56: mọi ghi chủ động trước marker hoặc sau GO, gate-check
  `|| exit 1`; O8 sau GO. **Ứng viên tự khai: 1
  daemon-append** (`replay-watch-307-gen75.log`, birth trước
  marker, im trong cửa DECODE, ghi tiếp sau GO) — P3/T4 đối
  chiếu scan.

## §8. REBOOT (chỉ báo cáo sự kiện — parent quyết THẬT/KHÔNG + số)
- **9d3ee1eb chết giữa DECODE, boot mới 796822de btime
  15:41:19Z.** POSTBOOT: #318 PASS FINAL đề xuất (replay đầy
  đủ); 9d3ee1eb PASS quan sát; 796822de PASS quan sát qua
  replay đầy đủ 1.569/269.

## §9. ĐỐI CHIẾU CHÉO (lúc T56 chốt)
- DECODE khung khớp driver P3 trên đĩa (marker/long/a/b/c/
  resume/GO). Poll-PASS file t5-postboot-poll0-796822de.log
  (watcher respawn check-only) khớp O8-GATE poll 9 cùng
  boot. Bundle không flip qua reboot.

## §10. EVIDENCE
- Verdict: POSTBOOT_FINAL-86e9300e (1.080 B/`eb700b5f`) trong
  `round307-t56/`.
- `replay-watch-307-gen75.log` (spawn 9d3ee1eb + respawn
  796822de, bỏ 6 dòng W1, im trong DECODE);
  `t56/t5-postboot-poll0-9d3ee1eb.log` exit=0,
  `t5-postboot-poll0-796822de.log` DU DIEU KIEN (poll-PASS
  O8 gate).
- O8: gate poll-PASS 16:07:31Z gst_so=269 dpkg=1.569;
  webkit attempt1=0 (21/21) attempt2=0 (21/21) chromium=
  21/21; bundle Dv4FYc5Y 1.863.604 B/`42d07fbf`;
  preview.tsx `0160a9e2`; log `o8-307t56.log`,
  phase-gate kiem=8 hold=0 mid-window=0.
- STALE/prune: queue 129 → 128, xóa 1; stale307-check.txt +
  prune-candidates/deleted/time.txt.

## §11. SỐ NỘP
- O8 DONE 16:16:35Z trước FREEZE 16:35Z (GO 15:57:31Z vì
  reboot giữa DECODE). POSTBOOT #318 PASS FINAL đề xuất
  (replay đầy đủ 1.569/269); 9d3ee1eb + 796822de PASS quan
  sát.
- Watcher gen75 spawn 14:44:32Z trên 9d3ee1eb, chết cùng
  boot, respawn 15:58:29Z trên 796822de đang chạy; khoảng
  không-watcher ghi được 1h07m24s.
- O8 T56 CHẠY TRỌN FULL **attempt1** gate **poll-PASS thật**
  (webkit 0/0, chromium 21/21) trên 796822de; chuỗi O8 đề
  xuất 8 → 9 nếu T8 khớp attempt1, parent/T8 phán.
- STALE GIỮ 35; prune xóa 1 queue 129 → 128. Suites không
  chạy (GO muộn). DECODE GO 15:57:31Z; W1 bỏ 6 dòng poll;
  T56 ứng viên tự khai: 1 daemon-append.
- 3 cờ: (1) `docs/PHASE9_ROUND307_T56_LIMITS.md`; (2) `.done`
  cùng tên; (3) paths NUL-delimited
  `~/workspace/repo-1-push/paths-loop/phase9-round307-t56.txt`.
