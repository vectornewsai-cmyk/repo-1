# PHASE9 ROUND 289 — T7 LIMITS (CA #126 RUN 288 KHÔNG TÍNH NHẠY cf 7 s — XÁC NHẬN PHÁN FINAL PARENT §14.2 (h)-288; CA #127 RUN 289 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) ĐẾM #17 = 0)

Đợt 289 mở 02:35:51Z 13/12/2026 (09:35:51 +07); FREEZE 04:35Z;
hạn cứng 05:35Z. Boot hiện tại: btime 1797129292 = 02:34:52Z
13/12, boot_id `7af61380-9d95-448a-a6ae-2663c1148d9c`, kernel
7.0.0-56-generic — T7 xác minh trực tiếp uptime -s + boot_id +
/proc/stat btime lúc ~02:36–02:37Z, KHÔNG ĐỔI tới lúc nộp. Boot
này mở 59 s trước sched run 289; boot trước theo aggregate 288
§14.2 (b) là #285 (btime 23:34:27Z 12/12, boot_id `2111f9e5…`) —
nếu chuyển thẳng #285→boot hiện tại thì #285 sống 10.825 s, boot
hiện tại là khả năng #286 / reboot #105. Đánh số boot/reboot
chính thức thuộc T01-289/T2-289/parent, T7 chỉ ghi số đo, không
tự đánh số, không loại trừ boot trung gian không ghi nhận.
Nguồn: muse.db đọc tươi ~02:37Z 13/12/2026
(scheduler.job_runs / scheduler.events / scheduler.terminal_signals /
agent.agents / agent.subagent_spawns, chỉ SELECT; schema đọc trước
tại /opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND288_T7_LIMITS.md (hồ sơ #126 chưa phán lúc đó,
tripwire #16 = 0) +
docs/PHASE9_ROUND288_LIMITS.md §5+§14.2 (h)(q) (agg 44.525 B / md5
`c52924f1`, parent đã phán FINAL #126 KHÔNG TÍNH nhạy cf 7 s ở
§14.2 (h); (q) giao "T7-289: phán CA #127 (run 289) + tripwire
đếm #17") +
tự kiểm `hidden_files/round289-t7/appendix289.py` (21 check, 0 FAIL).
Phạm vi brief T7-289: (1) CA #126 (run 288) xác nhận khớp phán
parent §14.2 (h)-288 bằng số đo độc lập; (2) CA #127 = run 289
đang chạy — ghi rid/sched, CHƯA phán FINAL (đúng tiền lệ
#125/#126 các đợt trước; run đang chạy nên chưa phán được);
(3) tripwire backfill (a) đếm #17 — đúng 1 COUNT hợp lệ
`claimed = finished` (lane backfill ĐÃ ĐÓNG, phantom GIỮ 3 chỉ xu
hướng); (4) chuỗi F-218/(c2)/nhạy/SUCCEEDED/worker đổi muộn/họ CA.
Sub-60 W289 thuộc T1-289 theo (q)-288 — T7 không đếm lại, chỉ ghi
prune quan sát từ chính query tripwire (§6). Mọi xác nhận dưới
đây đối chiếu phán FINAL của parent ở §14.2 (h)-288, không tự
phán lại khác parent. KHÔNG PUSH.

## §1. Verdict — #126 KHÔNG TÍNH (NHẠY) KHỚP §14.2 (h)-288; #127 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) #17 = 0

- **CA #126 — RUN 288 KHÔNG TÍNH (NHẠY, cf-final 7 s, SUCCEEDED)
  — XÁC NHẬN khớp phán FINAL parent §14.2 (h)-288 từng số.**
  rid `2537804f-425b-4dc1-a241-511ac2d3bc39`; sched 1797118551 =
  23:35:51Z 12/12; claimed-cuối 1797124928 = 01:22:08Z 13/12;
  finished 1797124935 = 01:22:15Z; **cf-final = 7 s** (< 60 →
  KHÔNG TÍNH; ∈ [5,9] → (c2) 27→28); cf không-viết-lại = 6.384 s
  (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #126 — XÁC NHẬN KHỚP §14.2 (h)-288:** nhạy **39**;
  SUCCEEDED **7**; F-218 **79**; (c2) **28**; worker đổi muộn
  **38**; họ CA **GIỮ đóng băng 57**. Kiểm độc lập từng thước ở
  §2–§3.
- **CA #127 — RUN 289 ĐANG CHẠY, CHƯA PHÁN FINAL.**
  rid `b8267478-4b63-4273-b3eb-d04909436c5a`; sched 1797129351 =
  02:35:51Z 13/12; started = sched; claimed 1797129351 = sched;
  finished NULL; status running; attempt 1; worker
  `b3d917a9-854b-465e-83d2-5b5ba86af046` (created = claimed, root,
  depth 0, running lúc T7 đọc); hist NULL; dispatched eid 15337
  @02:35:51.088Z ("scheduled", sched +0,088 s); chưa requeue,
  chưa terminal signal tới lúc đọc. Số #127 theo đếm cơ học
  phương án A: query job vcut-build-loop sched >= 1797107751 trả
  ĐÚNG 3 hàng (run 287, 288, 289), cách nhau đúng 10.800 s mỗi
  cặp — không run trung gian. Parent/T7-290 phán khi run kết
  thúc.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #17: `claimed = finished` = 0
  hàng** toàn bảng job vcut-build-loop (tổng 57 hàng; oldest sched
  1796524551, newest 1797129351 = run 289). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom. Xem §6.
- **Prune giữa hai đợt (từ chính query tripwire):** tổng GIỮ 57
  dù +run 289, oldest sched 1796513751 → 1796524551 (+10.800) —
  đúng 1 hàng cũ nhất bị prune. Sub-60 W289 thuộc T1-289
  ((q)-288: W288 FINAL 53/623); T7 không đếm lại.
- **Spawn đợt 289 = 13** (sid 3274–3286, parent worker b3d917a9;
  tất cả @1797129386 = sched +35 s; kiểm ~02:37Z, spawn sau đó
  thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-289-T7-* = 0 tự báo.** Xem §5.
- **Boot hiện tại (btime 02:34:52Z) CÒN SỐNG lúc T7 nộp.**

## §2. Xác nhận CA #126 (run 288) — khớp §14.2 (h)-288 từng số

- **#126 run 288** rid `2537804f-425b-4dc1-a241-511ac2d3bc39`;
  sched 1797118551 = 23:35:51Z 12/12; status **succeeded**;
  started_at_utc 1797118551 = sched (KHÔNG viết lại); claimed-cuối
  1797124928 = 01:22:08Z 13/12; finished 1797124935 = 01:22:15Z;
  **cf-final = 7 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2) 27→28);
  cf không-viết-lại = 6.384 s (≥ 60 → NHẠY); timeout false;
  0 event ±2 s quanh claimed-cuối (kiểm trực tiếp: chỉ 2 event
  của run — dispatched eid 15319 @23:35:51.027Z "scheduled" và
  succeeded eid 15332 @01:22:15.605Z = finished +0,605 s; không
  event nào trong cửa [1797124926, 1797124930] → F-218 cộng);
  hist `057b4a12-f1e8-4b97-a9de-d49c84d28689` (created 1797118552
  = sched+1, updated = claimed-cuối, root/shutdown) ≠ worker
  `2c2cb167-ccd8-430a-8293-69a91076f9b3` (created = claimed-cuối,
  updated = finished, root/shutdown) → worker đổi muộn cộng;
  terminal signal `notify_main_agent` @1797124935 (= finished),
  producer = worker 2c2cb167.
- **Chuỗi cộng dồn kiểm lại:** nhạy 38→39 (#126); SUCCEEDED
  6→7 (#126 SUCCEEDED); F-218 78→79; (c2) 27→28; worker đổi
  muộn 37→38; họ CA GIỮ đóng băng 57 (caveat họ ở T7-282 §4 vẫn
  để parent, parent giữ 57 ở §14.2 (h)-288). Khớp từng số với
  §14.2 (h)-288 — 0 lệch.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched sau run 288: chỉ run 289 b8267478 (1797129351,
  đang chạy). Query sched >= 1797107751 = đúng 3 hàng.
  (q)-288 giao "T7-289: phán CA #127 (run 289)"; brief đợt này
  chốt #127 chưa phán FINAL vì run đang chạy, #126 là case xác
  nhận của đợt — T7 ghi hồ sơ #127, parent/T7-290 phán khi kết
  thúc. Gán số ĐÚNG, xác minh từ DB không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-288 cho
  #101–#126; mọi run cron theo sched đều là case CA.

  | | Phương án A (xác nhận T7-289) |
  |---|---|
  | #126 | run 288 SUCCEEDED cf 7 — KHÔNG TÍNH (NHẠY) — FINAL §14.2 (h)-288 |
  | #127 | run 289 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 39 |
  | SUCCEEDED | 7 |
  | F-218 | 79 |
  | (c2) | 28 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 38 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 38 đã xác nhận ở §2 (#126 hist created =
  sched+1, worker created = claimed-cuối, khác nhau,
  root/shutdown). Run 289: hist NULL lúc đang chạy; worker hiện
  tại created = claimed (= sched). Nếu khi kết thúc worker ≠ hist
  và worker created = claimed-cuối → chuỗi thành 39; parent
  quyết. Giới hạn đứng: không bảng audit, không suy diễn cơ chế.
- (m) boot #285/#286-khả-năng thuộc T2-289 theo (q)-288. Run 289
  dispatched tươi trên boot hiện tại @02:35:51.088Z (eid 15337),
  không requeue tới lúc nộp; boot hiện tại còn sống nên chưa
  FINAL-eligible. T7 chỉ đo, không phán.
- **Boot hiện tại: btime 1797129292 = 02:34:52Z 13/12, boot_id
  `7af61380-9d95-448a-a6ae-2663c1148d9c`, kernel
  7.0.0-56-generic** (boot_id + btime + uptime -s kiểm ~02:36Z).
  Boot mở 59 s trước sched run 289. Boot trước theo §14.2 (b)-288
  là #285 (btime 23:34:27Z 12/12) — nếu chuyển thẳng thì #285
  sống 10.825 s, boot hiện tại là khả năng #286/reboot #105;
  đánh số chính thức thuộc T01/T2/parent. Boot còn sống lúc nộp;
  0 reboot trong đợt tới lúc nộp.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker brief: `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING` —
  kiểm vắng mặt ~02:36Z và trong cùng lệnh ghi ở mọi lần ghi
  của T7-289 bằng gate
  `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  (không phải in cảnh báo rồi ghi tiếp):
  - Gate #1: cùng exec mkdir kit + ghi appendix289.py + chạy
    appendix (21 check, 0 FAIL) 02:37:05Z — CLEAR.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR (thời điểm ở báo
    cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths, sau lần sửa LIMITS
    cuối (mtime ở báo cáo cuối).
  T7-289 KHÔNG chạy waiter (tránh log daemon-append trong cửa
  như caveat 271/272/275/276).
- Sổ ghi T7-289: hidden_files/round289-t7/appendix289.py (sau
  gate #1 CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round289-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-289-T7-* =
  0.** Cửa mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL.
  T7 không tự ghi chuỗi 0-vi-phạm.

## §6. Tripwire (a) đếm #17 + prune

- **Tripwire (a) đếm #17 (~02:37Z, muse.db trực tiếp, đúng 1
  COUNT hợp lệ): claimed = finished = 0 hàng** toàn bảng job
  vcut-build-loop (57 hàng; oldest sched 1796524551 = 02:35:51Z
  06/12, newest 1797129351 = run 289), COUNT với
  `FILTER (WHERE worker_claimed_at_utc = finished_at_utc)` = 0.
  Đợt 273 đếm #1 = 0, 274 #2 = 0, 275 #3 = 0, 276 #4 = 0,
  277 #5 = 0, 278 #6 = 0, 279 #7 = 0, 280 #8 = 0, 281 #9 = 0,
  282 #10 = 0, 283 #11 = 0, 284 #12 = 0, 285 #13 = 0, 286
  #14 = 0, 287 #15 = 0, 288 #16 = 0, đợt này #17 = 0. Lane
  backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng (không đếm lại,
  không đọc trio).
- **Prune:** tổng 57 → 57 dù +run 289 và oldest +10.800 s — đúng
  1 hàng đầu bảng bị prune kể từ lần đọc T7-288. Sub-60 W289
  thuộc T1-289 ((q)-288: W288 FINAL 53/623) — T7 ghi đối chiếu,
  không đếm lại.

## §7. Nguồn + bàn giao

- Aggregate 288 §5+§14.2 bản parent (44.525 B / md5 `c52924f1`):
  neo chuỗi nhạy 39 / SUCCEEDED 7 / F-218 79 / (c2) 28 / worker
  38 / họ 57 / tripwire #16 = 0 / (q) parent-288 = 109 — T7-289
  xác nhận khớp từng số bằng muse.db tươi, 0 lệch.
- T7-288 LIMITS: hồ sơ #126 chưa phán lúc đó + tripwire #16 —
  nay #126 đã FINAL ở §14.2 (h)-288 và được T7-289 xác nhận độc
  lập ở §2.
- **Bàn giao đợt 290:** T7-290/parent phán CA #127 (run 289,
  rid `b8267478-4b63-4273-b3eb-d04909436c5a`, sched 1797129351)
  khi kết thúc theo phương án A + tripwire (a) đếm #18 + theo
  dõi chuỗi (nhạy 39, SUCCEEDED 7, F-218 79, (c2) 28, worker
  38, họ 57).
- Kit: hidden_files/round289-t7/appendix289.py. Nộp 3 cờ: LIMITS
  này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2 lần) +
  paths-loop/phase9-round289-t7.txt (NUL-delimited, trailing NUL,
  chỉ text: LIMITS + .done). KHÔNG PUSH.
