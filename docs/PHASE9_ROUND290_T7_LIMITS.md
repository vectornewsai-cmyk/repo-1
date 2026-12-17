# PHASE9 ROUND 290 — T7 LIMITS (CA #127 RUN 289 KHÔNG TÍNH NHẠY cf 8 s — XÁC NHẬN PHÁN FINAL PARENT §14.2 (h)-289; CA #128 RUN 290 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) ĐẾM #18 = 0)

Đợt 290 mở 05:35:51Z 13/12/2026 (12:35:51 +07); FREEZE 07:35Z;
hạn cứng 08:35Z. Boot hiện tại: btime 1797139959 = 05:32:39Z
13/12, boot_id `8342a40f-2f18-4727-a2e5-d5da3771fc1c`, kernel
7.0.0-56-generic — T7 xác minh trực tiếp uptime -s + boot_id +
/proc/stat btime lúc ~05:36–05:37Z, KHÔNG ĐỔI tới lúc nộp. Boot
này mở 192 s trước sched run 290; boot trước theo aggregate 289
§14.2 (b) là #287 (btime 03:25:31Z 13/12, boot_id
`f2190a67-2e7b-4a26-a46e-33a72198d70c`) — nếu chuyển thẳng
#287→boot hiện tại thì #287 sống 7.628 s, boot hiện tại là khả
năng #288 / reboot #107. Đánh số boot/reboot chính thức thuộc
T01-290/T2-290/parent, T7 chỉ ghi số đo, không tự đánh số, không
loại trừ boot trung gian không ghi nhận.
Nguồn: muse.db đọc tươi ~05:37Z 13/12/2026
(scheduler.job_runs / scheduler.events / scheduler.terminal_signals /
agent.agents / agent.subagent_spawns, chỉ SELECT; schema đọc trước
tại /opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND289_T7_LIMITS.md (hồ sơ #127 chưa phán lúc đó,
tripwire #17 = 0) +
docs/PHASE9_ROUND289_LIMITS.md §5+§14.2 (h)(q) (agg 50.110 B / md5
`69b609e7`, parent đã phán FINAL #127 KHÔNG TÍNH nhạy cf 8 s ở
§14.2 (h); (q) giao "T7-290: phán CA #128 (run 290) + tripwire
đếm #18") +
tự kiểm `hidden_files/round290-t7/appendix290.py` (22 check, 0 FAIL).
Phạm vi brief T7-290: (1) CA #127 (run 289) xác nhận khớp phán
parent §14.2 (h)-289 bằng số đo độc lập; (2) CA #128 = run 290
đang chạy — ghi rid/sched, CHƯA phán FINAL (đúng tiền lệ
#126/#127 các đợt trước; run đang chạy nên chưa phán được);
(3) tripwire backfill (a) đếm #18 — đúng 1 COUNT hợp lệ
`claimed = finished` (lane backfill ĐÃ ĐÓNG, phantom GIỮ 3 chỉ xu
hướng); (4) chuỗi F-218/(c2)/nhạy/SUCCEEDED/worker đổi muộn/họ CA.
Sub-60 W290 thuộc T1-290 theo (q)-289 — T7 không đếm lại, chỉ ghi
prune quan sát từ chính query tripwire (§6). Mọi xác nhận dưới
đây đối chiếu phán FINAL của parent ở §14.2 (h)-289, không tự
phán lại khác parent. KHÔNG PUSH.

## §1. Verdict — #127 KHÔNG TÍNH (NHẠY) KHỚP §14.2 (h)-289; #128 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) #18 = 0

- **CA #127 — RUN 289 KHÔNG TÍNH (NHẠY, cf-final 8 s, SUCCEEDED)
  — XÁC NHẬN khớp phán FINAL parent §14.2 (h)-289 từng số.**
  rid `b8267478-4b63-4273-b3eb-d04909436c5a`; sched 1797129351 =
  02:35:51Z 13/12; claimed-cuối 1797136853 = 04:40:53Z;
  finished 1797136861 = 04:41:01Z; **cf-final = 8 s** (< 60 →
  KHÔNG TÍNH; ∈ [5,9] → (c2) 28→29); cf không-viết-lại = 7.510 s
  (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #127 — XÁC NHẬN KHỚP §14.2 (h)-289:** nhạy **40**;
  SUCCEEDED **8**; F-218 **80**; (c2) **29**; worker đổi muộn
  **39**; họ CA **GIỮ đóng băng 57**. Kiểm độc lập từng thước ở
  §2–§3.
- **CA #128 — RUN 290 ĐANG CHẠY, CHƯA PHÁN FINAL.**
  rid `82753cbd-65c5-461c-8391-df462bd31db0`; sched 1797140151 =
  05:35:51Z 13/12; started = sched; claimed 1797140151 = sched;
  finished NULL; status running; attempt 1; worker
  `6b308ff3-71aa-4cd3-8978-a0e60c056524` (created = claimed, root,
  depth 0, running lúc T7 đọc); hist NULL; dispatched eid 15385
  @05:35:51.039Z ("scheduled", sched +0,039 s); chưa requeue,
  chưa terminal signal tới lúc đọc. Số #128 theo đếm cơ học
  phương án A: query job vcut-build-loop sched >= 1797118551 trả
  ĐÚNG 3 hàng (run 288, 289, 290), cách nhau đúng 10.800 s mỗi
  cặp — không run trung gian. Parent/T7-291 phán khi run kết
  thúc.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #18: `claimed = finished` = 0
  hàng** toàn bảng job vcut-build-loop (tổng 57 hàng; oldest sched
  1796535351, newest 1797140151 = run 290). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom. Xem §6.
- **Prune giữa hai đợt (từ chính query tripwire):** tổng GIỮ 57
  dù +run 290, oldest sched 1796524551 → 1796535351 (+10.800) —
  đúng 1 hàng cũ nhất bị prune. Sub-60 W290 thuộc T1-290
  ((q)-289: W289 FINAL 53/622); T7 không đếm lại.
- **Spawn đợt 290 = 13** (sid 3289–3301, parent worker 6b308ff3;
  tất cả @1797140187 = sched +36 s; kiểm ~05:37Z, spawn sau đó
  thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-290-T7-* = 0 tự báo.** Xem §5.
- **Boot hiện tại (btime 05:32:39Z) CÒN SỐNG lúc T7 nộp.**

## §2. Xác nhận CA #127 (run 289) — khớp §14.2 (h)-289 từng số

- **#127 run 289** rid `b8267478-4b63-4273-b3eb-d04909436c5a`;
  sched 1797129351 = 02:35:51Z 13/12; status **succeeded**;
  started_at_utc 1797132375 = 03:26:15Z (viết lại sau reboot giữa
  đợt — sched +3.024 s, khớp requeue dưới đây; cf không-viết-lại
  theo định nghĩa parent = finished − sched = 7.510 s);
  claimed-cuối 1797136853 = 04:40:53Z; finished 1797136861 =
  04:41:01Z; **cf-final = 8 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] →
  (c2) 28→29); cf không-viết-lại = 7.510 s (≥ 60 → NHẠY);
  timeout false; 0 event ±2 s quanh claimed-cuối (kiểm trực tiếp:
  5 event của run — dispatched eid 15337 @02:35:51.088Z
  "scheduled", requeued_after_restart eid 15353 @03:26:15.883Z
  "daemon startup recovery", dispatched eid 15354 @03:26:15.956Z
  "scheduled", reattached_after_restart eid 15355 @03:26:16.001Z,
  succeeded eid 15377 @04:41:01.344Z = finished +0,344 s; không
  event nào trong cửa [1797136851, 1797136855] → F-218 cộng);
  hist `b3d917a9-854b-465e-83d2-5b5ba86af046` (created 1797129351
  = sched, updated = claimed-cuối, root/shutdown) ≠ worker
  `ac715be2-9dde-460e-873c-520638524d62` (created = claimed-cuối,
  updated = finished, root/shutdown) → worker đổi muộn cộng;
  terminal signal `notify_main_agent` @1797136861 (= finished),
  producer = worker ac715be2.
- **Chuỗi cộng dồn kiểm lại:** nhạy 39→40 (#127); SUCCEEDED
  7→8 (#127 SUCCEEDED); F-218 79→80; (c2) 28→29; worker đổi
  muộn 38→39; họ CA GIỮ đóng băng 57 (caveat họ ở T7-282 §4 vẫn
  để parent, parent giữ 57 ở §14.2 (h)-289). Khớp từng số với
  §14.2 (h)-289 — 0 lệch.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched sau run 289: chỉ run 290 82753cbd (1797140151,
  đang chạy). Query sched >= 1797118551 = đúng 3 hàng.
  (q)-289 giao "T7-290: phán CA #128 (run 290)"; brief đợt này
  chốt #128 chưa phán FINAL vì run đang chạy, #127 là case xác
  nhận của đợt — T7 ghi hồ sơ #128, parent/T7-291 phán khi kết
  thúc. Gán số ĐÚNG, xác minh từ DB không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-289 cho
  #101–#127; mọi run cron theo sched đều là case CA.

  | | Phương án A (xác nhận T7-290) |
  |---|---|
  | #127 | run 289 SUCCEEDED cf 8 — KHÔNG TÍNH (NHẠY) — FINAL §14.2 (h)-289 |
  | #128 | run 290 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 40 |
  | SUCCEEDED | 8 |
  | F-218 | 80 |
  | (c2) | 29 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 39 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 39 đã xác nhận ở §2 (#127 hist created =
  sched, worker created = claimed-cuối, khác nhau,
  root/shutdown). Run 290: hist NULL lúc đang chạy; worker hiện
  tại created = claimed (= sched). Nếu khi kết thúc worker ≠ hist
  và worker created = claimed-cuối → chuỗi thành 40; parent
  quyết. Giới hạn đứng: không bảng audit, không suy diễn cơ chế.
- (m) boot #287/#288-khả-năng thuộc T2-290 theo (q)-289. Run 290
  dispatched tươi trên boot hiện tại @05:35:51.039Z (eid 15385),
  không requeue tới lúc nộp; boot hiện tại còn sống nên chưa
  FINAL-eligible. T7 chỉ đo, không phán.
- **Boot hiện tại: btime 1797139959 = 05:32:39Z 13/12, boot_id
  `8342a40f-2f18-4727-a2e5-d5da3771fc1c`, kernel
  7.0.0-56-generic** (boot_id + btime + uptime -s kiểm ~05:36Z).
  Boot mở 192 s trước sched run 290. Boot trước theo §14.2 (b)-289
  là #287 (btime 03:25:31Z 13/12) — nếu chuyển thẳng thì #287
  sống 7.628 s, boot hiện tại là khả năng #288/reboot #107;
  đánh số chính thức thuộc T01/T2/parent. Boot còn sống lúc nộp;
  0 reboot trong đợt tới lúc nộp.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (12 đường: /tmp + repo-1 + repo-1/hidden_files
  + hidden_files + hidden_files/round290-t4 + hidden_files/round289-t4,
  mỗi nơi W1-ACTIVE + DECODE-MEASURING) — kiểm vắng mặt ~05:37Z và
  trong cùng lệnh ghi ở mọi lần ghi của T7-290 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` cho từng marker (không phải in
  cảnh báo rồi ghi tiếp; bài học đợt 289: gate chỉ kiểm /tmp là
  lỗ hổng chung):
  - Gate #1: cùng exec mkdir kit + ghi appendix290.py + chạy
    appendix (22 check, 0 FAIL) 05:37:20Z — CLEAR 12/12.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 12/12 (thời điểm ở
    báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths, sau lần sửa LIMITS
    cuối (mtime ở báo cáo cuối).
  T7-290 KHÔNG chạy waiter (tránh log daemon-append trong cửa
  như caveat 271/272/275/276).
- Sổ ghi T7-290: hidden_files/round290-t7/appendix290.py (sau
  gate #1 CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round290-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-290-T7-* =
  0.** Cửa mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL.
  T7 không tự ghi chuỗi 0-vi-phạm.

## §6. Tripwire (a) đếm #18 + prune

- **Tripwire (a) đếm #18 (~05:37Z, muse.db trực tiếp, đúng 1
  COUNT hợp lệ): claimed = finished = 0 hàng** toàn bảng job
  vcut-build-loop (57 hàng; oldest sched 1796535351 = 05:35:51Z
  06/12, newest 1797140151 = run 290), COUNT với
  `FILTER (WHERE worker_claimed_at_utc = finished_at_utc)` = 0.
  Đợt 273 đếm #1 = 0, 274 #2 = 0, 275 #3 = 0, 276 #4 = 0,
  277 #5 = 0, 278 #6 = 0, 279 #7 = 0, 280 #8 = 0, 281 #9 = 0,
  282 #10 = 0, 283 #11 = 0, 284 #12 = 0, 285 #13 = 0, 286
  #14 = 0, 287 #15 = 0, 288 #16 = 0, 289 #17 = 0, đợt này
  #18 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng (không
  đếm lại, không đọc trio).
- **Prune:** tổng 57 → 57 dù +run 290 và oldest +10.800 s — đúng
  1 hàng đầu bảng bị prune kể từ lần đọc T7-289. Sub-60 W290
  thuộc T1-290 ((q)-289: W289 FINAL 53/622) — T7 ghi đối chiếu,
  không đếm lại.

## §7. Nguồn + bàn giao

- Aggregate 289 §5+§14.2 bản parent (50.110 B / md5 `69b609e7`):
  neo chuỗi nhạy 40 / SUCCEEDED 8 / F-218 80 / (c2) 29 / worker
  39 / họ 57 / tripwire #17 = 0 / (q) parent-289 = 111 — T7-290
  xác nhận khớp từng số bằng muse.db tươi, 0 lệch.
- T7-289 LIMITS: hồ sơ #127 chưa phán lúc đó + tripwire #17 —
  nay #127 đã FINAL ở §14.2 (h)-289 và được T7-290 xác nhận độc
  lập ở §2.
- **Bàn giao đợt 291:** T7-291/parent phán CA #128 (run 290,
  rid `82753cbd-65c5-461c-8391-df462bd31db0`, sched 1797140151)
  khi kết thúc theo phương án A + tripwire (a) đếm #19 + theo
  dõi chuỗi (nhạy 40, SUCCEEDED 8, F-218 80, (c2) 29, worker
  39, họ 57).
- Kit: hidden_files/round290-t7/appendix290.py. Nộp 3 cờ: LIMITS
  này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2 lần) +
  paths-loop/phase9-round290-t7.txt (NUL-delimited, trailing NUL,
  chỉ text: LIMITS + .done). KHÔNG PUSH.
