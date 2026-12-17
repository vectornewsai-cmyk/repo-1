# PHASE9 ROUND 291 — T7 LIMITS (CA #128 RUN 290 KHÔNG TÍNH NHẠY cf 4 s — XÁC NHẬN PHÁN FINAL PARENT §14.2 (h)-290; CA #129 RUN 291 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) ĐẾM #19 = 0)

Đợt 291 mở 08:35:51Z 13/12/2026 (15:35:51 +07); FREEZE 10:35Z;
hạn cứng 11:35Z. Boot hiện tại: btime 1797150906 = 08:35:06Z
13/12, boot_id `0fb50db0-77ee-47e0-ba54-75d1565067ac`, kernel
7.0.0-56-generic — T7 xác minh trực tiếp uptime -s + boot_id +
/proc/stat btime lúc ~08:36–08:37Z, KHÔNG ĐỔI tới lúc nộp. Boot
này mở 45 s trước sched run 291; boot trước theo aggregate 290
§14.2 (b) là #289 (btime 07:11:12Z 13/12, boot_id
`60392758-ac92-4867-b7c0-26ea4b55e695`) — nếu chuyển thẳng
#289→boot hiện tại thì #289 sống 5.034 s, boot hiện tại là khả
năng #290 / reboot #109. Đánh số boot/reboot chính thức thuộc
T01-291/T2-291/parent, T7 chỉ ghi số đo, không tự đánh số, không
loại trừ boot trung gian không ghi nhận.
Nguồn: muse.db đọc tươi ~08:37Z 13/12/2026
(scheduler.job_runs / scheduler.events / scheduler.terminal_signals /
agent.agents / agent.subagent_spawns, chỉ SELECT; schema đọc trước
tại /opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND290_T7_LIMITS.md (hồ sơ #128 chưa phán lúc đó,
tripwire #18 = 0) +
docs/PHASE9_ROUND290_LIMITS.md §5+§14.2 (h)(q) (agg 51.561 B / md5
`cf596f67`, parent đã phán FINAL #128 KHÔNG TÍNH nhạy cf 4 s ở
§14.2 (h); (q) parent-290 = 113) +
tự kiểm `hidden_files/round291-t7/appendix291.py` (22 check, 0 FAIL).
Phạm vi brief T7-291: (1) CA #128 (run 290) xác nhận khớp phán
parent §14.2 (h)-290 bằng số đo độc lập; (2) CA #129 = run 291
đang chạy — ghi rid/sched, CHƯA phán FINAL (đúng tiền lệ
#127/#128 các đợt trước; run đang chạy nên chưa phán được — ghi
chú: (q)-290 viết "T7-291: phán CA #129 (run 291)", brief đợt này
chốt lại là xác nhận #128 + #129 chưa phán, T7 theo brief);
(3) tripwire backfill (a) đếm #19 — đúng 1 COUNT hợp lệ
`claimed = finished` (lane backfill ĐÃ ĐÓNG, phantom GIỮ 3 chỉ xu
hướng); (4) chuỗi F-218/(c2)/nhạy/SUCCEEDED/worker đổi muộn/họ CA.
Sub-60 W291 thuộc T1-291 theo (q)-290 (W290 FINAL 53/619 ở
§14.2 (h)-290) — T7 không đếm lại, chỉ ghi prune quan sát từ
chính query tripwire (§6). Mọi xác nhận dưới đây đối chiếu phán
FINAL của parent ở §14.2 (h)-290, không tự phán lại khác parent.
KHÔNG PUSH.

## §1. Verdict — #128 KHÔNG TÍNH (NHẠY) KHỚP §14.2 (h)-290; #129 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) #19 = 0

- **CA #128 — RUN 290 KHÔNG TÍNH (NHẠY, cf-final 4 s, SUCCEEDED)
  — XÁC NHẬN khớp phán FINAL parent §14.2 (h)-290 từng số.**
  rid `82753cbd-65c5-461c-8391-df462bd31db0`; sched 1797140151 =
  05:35:51Z 13/12; claimed-cuối 1797146850 = 07:27:30Z;
  finished 1797146854 = 07:27:34Z; **cf-final = 4 s** (< 60 →
  KHÔNG TÍNH; ∉ [5,9] → (c2) GIỮ 29); cf không-viết-lại = 6.703 s
  (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #128 — XÁC NHẬN KHỚP §14.2 (h)-290:** nhạy **41**;
  SUCCEEDED **9**; F-218 **81**; (c2) **29**; worker đổi muộn
  **40**; họ CA **GIỮ đóng băng 57**. Kiểm độc lập từng thước ở
  §2–§3.
- **CA #129 — RUN 291 ĐANG CHẠY, CHƯA PHÁN FINAL.**
  rid `15156ec9-dd53-4505-8064-bc1d163a58e7`; sched 1797150951 =
  08:35:51Z 13/12; started = sched; claimed 1797150951 = sched;
  finished NULL; status running; attempt 1; worker
  `15c750e7-bb71-4bce-9b76-c19f08d965c9` (created = claimed, root,
  depth 0, running lúc T7 đọc); hist NULL; dispatched eid 15414
  @08:35:51.028Z ("scheduled", sched +0,028 s); chưa requeue,
  chưa terminal signal tới lúc đọc. Số #129 theo đếm cơ học
  phương án A: query job vcut-build-loop sched >= 1797129351 trả
  ĐÚNG 3 hàng (run 289, 290, 291), cách nhau đúng 10.800 s mỗi
  cặp — không run trung gian. Parent/T7-292 phán khi run kết
  thúc.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #19: `claimed = finished` = 0
  hàng** toàn bảng job vcut-build-loop (tổng 57 hàng; oldest sched
  1796546151, newest 1797150951 = run 291). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom. Xem §6.
- **Prune giữa hai đợt (từ chính query tripwire):** tổng GIỮ 57
  dù +run 291, oldest sched 1796535351 → 1796546151 (+10.800) —
  đúng 1 hàng cũ nhất bị prune. Sub-60 W291 thuộc T1-291
  ((q)-290: W290 FINAL 53/619); T7 không đếm lại.
- **Spawn đợt 291 = 13** (sid 3304–3316, parent worker 15c750e7;
  tất cả @1797150990 = sched +39 s; kiểm ~08:37Z, spawn sau đó
  thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-291-T7-* = 0 tự báo.** Xem §5.
- **Boot hiện tại (btime 08:35:06Z) CÒN SỐNG lúc T7 nộp.**

## §2. Xác nhận CA #128 (run 290) — khớp §14.2 (h)-290 từng số

- **#128 run 290** rid `82753cbd-65c5-461c-8391-df462bd31db0`;
  sched 1797140151 = 05:35:51Z 13/12; status **succeeded**;
  started_at_utc 1797145911 = 07:11:51Z (viết lại sau reboot cuối
  đợt 290 lúc 07:11:12Z — sched +5.760 s, khớp requeue dưới đây;
  cf không-viết-lại theo định nghĩa parent = finished − sched =
  6.703 s); claimed-cuối 1797146850 = 07:27:30Z; finished
  1797146854 = 07:27:34Z; **cf-final = 4 s** (< 60 → KHÔNG TÍNH;
  ∉ [5,9] → (c2) GIỮ 29); cf không-viết-lại = 6.703 s (≥ 60 →
  NHẠY); timeout false; 0 event ±2 s quanh claimed-cuối (kiểm
  trực tiếp: 5 event của run — dispatched eid 15385
  @05:35:51.039Z "scheduled", requeued_after_restart eid 15401
  @07:11:50.910Z "daemon startup recovery", dispatched eid 15402
  @07:11:51.210Z "scheduled", reattached_after_restart eid 15403
  @07:11:51.289Z "execute turn already complete (model-output
  evidence)", succeeded eid 15407 @07:27:34.813Z = finished
  +0,813 s; không event nào trong cửa [1797146848, 1797146852] →
  F-218 cộng); hist `6b308ff3-71aa-4cd3-8978-a0e60c056524`
  (created 1797140151 = sched, updated = claimed-cuối,
  root/shutdown) ≠ worker `895a5ade-bcbe-4c6d-80ec-84741e0f5499`
  (created = claimed-cuối, updated = finished, root/shutdown) →
  worker đổi muộn cộng; terminal signal `notify_main_agent`
  @1797146854 (= finished), producer = worker 895a5ade.
- **Chuỗi cộng dồn kiểm lại:** nhạy 40→41 (#128); SUCCEEDED
  8→9 (#128 SUCCEEDED); F-218 80→81; (c2) GIỮ 29 (cf 4 ∉ [5,9]);
  worker đổi muộn 39→40; họ CA GIỮ đóng băng 57 (caveat họ ở
  T7-282 §4 vẫn để parent, parent giữ 57 ở §14.2 (h)-290). Khớp
  từng số với §14.2 (h)-290 — 0 lệch.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched sau run 290: chỉ run 291 15156ec9 (1797150951,
  đang chạy). Query sched >= 1797129351 = đúng 3 hàng.
  Brief đợt này chốt #129 chưa phán FINAL vì run đang chạy,
  #128 là case xác nhận của đợt — T7 ghi hồ sơ #129,
  parent/T7-292 phán khi kết thúc. Gán số ĐÚNG, xác minh từ DB
  không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-290 cho
  #101–#128; mọi run cron theo sched đều là case CA.

  | | Phương án A (xác nhận T7-291) |
  |---|---|
  | #128 | run 290 SUCCEEDED cf 4 — KHÔNG TÍNH (NHẠY) — FINAL §14.2 (h)-290 |
  | #129 | run 291 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 41 |
  | SUCCEEDED | 9 |
  | F-218 | 81 |
  | (c2) | 29 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 40 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 40 đã xác nhận ở §2 (#128 hist created =
  sched, worker created = claimed-cuối, khác nhau,
  root/shutdown). Run 291: hist NULL lúc đang chạy; worker hiện
  tại created = claimed (= sched). Nếu khi kết thúc worker ≠ hist
  và worker created = claimed-cuối → chuỗi thành 41; parent
  quyết. Giới hạn đứng: không bảng audit, không suy diễn cơ chế.
- (m) boot #289/#290-khả-năng thuộc T2-291 theo (q)-290. Run 291
  dispatched tươi trên boot hiện tại @08:35:51.028Z (eid 15414),
  không requeue tới lúc nộp; boot hiện tại còn sống nên chưa
  FINAL-eligible. T7 chỉ đo, không phán.
- **Boot hiện tại: btime 1797150906 = 08:35:06Z 13/12, boot_id
  `0fb50db0-77ee-47e0-ba54-75d1565067ac`, kernel
  7.0.0-56-generic** (boot_id + btime + uptime -s kiểm ~08:36Z).
  Boot mở 45 s trước sched run 291. Boot trước theo §14.2 (b)-290
  là #289 (btime 07:11:12Z 13/12) — nếu chuyển thẳng thì #289
  sống 5.034 s, boot hiện tại là khả năng #290/reboot #109;
  đánh số chính thức thuộc T01/T2/parent. Boot còn sống lúc nộp;
  0 reboot trong đợt tới lúc nộp.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (16 đường: /tmp + repo-1 +
  repo-1/hidden_files + hidden_files + hidden_files/round291-t4 +
  hidden_files/round290-t4 + hidden_files/round291-p3 +
  hidden_files/round290-p3, mỗi nơi W1-ACTIVE + DECODE-MEASURING)
  — kiểm vắng mặt ~08:36Z và trong cùng lệnh ghi ở mọi lần ghi
  của T7-291 bằng vòng lặp `{ [ ! -e "$m" ] || exit 1; }` cho
  từng marker (không phải in cảnh báo rồi ghi tiếp; bài học đợt
  289: gate chỉ kiểm /tmp là lỗ hổng chung):
  - Gate #1: cùng exec mkdir kit + ghi appendix291.py + chạy
    appendix (22 check, 0 FAIL) 08:37:05Z — CLEAR 16/16.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 16/16 (thời điểm ở
    báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths, sau lần sửa LIMITS
    cuối (mtime ở báo cáo cuối).
  T7-291 KHÔNG chạy waiter (tránh log daemon-append trong cửa
  như caveat 271/272/275/276).
- Sổ ghi T7-291: hidden_files/round291-t7/appendix291.py (sau
  gate #1 CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round291-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-291-T7-* =
  0.** Cửa mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL.
  T7 không tự ghi chuỗi 0-vi-phạm.

## §6. Tripwire (a) đếm #19 + prune

- **Tripwire (a) đếm #19 (~08:37Z, muse.db trực tiếp, đúng 1
  COUNT hợp lệ): claimed = finished = 0 hàng** toàn bảng job
  vcut-build-loop (57 hàng; oldest sched 1796546151 = 08:35:51Z
  06/12, newest 1797150951 = run 291), COUNT với
  `FILTER (WHERE worker_claimed_at_utc = finished_at_utc)` = 0.
  Đợt 273 đếm #1 = 0, 274 #2 = 0, 275 #3 = 0, 276 #4 = 0,
  277 #5 = 0, 278 #6 = 0, 279 #7 = 0, 280 #8 = 0, 281 #9 = 0,
  282 #10 = 0, 283 #11 = 0, 284 #12 = 0, 285 #13 = 0, 286
  #14 = 0, 287 #15 = 0, 288 #16 = 0, 289 #17 = 0, 290 #18 = 0,
  đợt này #19 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu
  hướng (không đếm lại, không đọc trio).
- **Prune:** tổng 57 → 57 dù +run 291 và oldest +10.800 s — đúng
  1 hàng đầu bảng bị prune kể từ lần đọc T7-290. Sub-60 W291
  thuộc T1-291 ((q)-290: W290 FINAL 53/619) — T7 ghi đối chiếu,
  không đếm lại.

## §7. Nguồn + bàn giao

- Aggregate 290 §5+§14.2 bản parent (51.561 B / md5 `cf596f67`):
  neo chuỗi nhạy 41 / SUCCEEDED 9 / F-218 81 / (c2) 29 / worker
  40 / họ 57 / tripwire #18 = 0 / (q) parent-290 = 113 — T7-291
  xác nhận khớp từng số bằng muse.db tươi, 0 lệch.
- T7-290 LIMITS: hồ sơ #128 chưa phán lúc đó + tripwire #18 —
  nay #128 đã FINAL ở §14.2 (h)-290 và được T7-291 xác nhận độc
  lập ở §2.
- **Bàn giao đợt 292:** T7-292/parent phán CA #129 (run 291,
  rid `15156ec9-dd53-4505-8064-bc1d163a58e7`, sched 1797150951)
  khi kết thúc theo phương án A + tripwire (a) đếm #20 + theo
  dõi chuỗi (nhạy 41, SUCCEEDED 9, F-218 81, (c2) 29, worker
  40, họ 57).
- Kit: hidden_files/round291-t7/appendix291.py. Nộp 3 cờ: LIMITS
  này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2 lần) +
  paths-loop/phase9-round291-t7.txt (NUL-delimited, trailing NUL,
  chỉ text: LIMITS + .done). KHÔNG PUSH.
