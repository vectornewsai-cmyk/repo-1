# PHASE9 ROUND 285 — T7 LIMITS (CA #123 = RUN 285 ĐANG CHẠY, CHƯA PHÁN FINAL; XÁC NHẬN CHUỖI SAU #122; TRIPWIRE (a) ĐẾM #13 = 0)

Đợt 285 mở 14:35:51Z 12/12/2026 (21:35:51 +07); FREEZE ~16:35:51Z;
hạn cứng 17:35:51Z. Boot hiện tại: btime 1797086107 = 14:35:07Z,
boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f`, kernel
7.0.0-56-generic — T7 xác minh trực tiếp uptime -s + boot_id +
/proc/stat btime lúc ~14:36Z, KHÔNG ĐỔI tới lúc nộp. Boot này mở
44 s trước sched run 285; boot trước theo aggregate 284 §14.2 (b)
là #279 (btime 11:33:29Z, boot_id `397c96f1…`) — nếu chuyển thẳng
#279→boot hiện tại thì #279 sống 10.898 s, boot hiện tại là khả
năng #280 / reboot #99 (khớp brief). Đánh số boot/reboot chính
thức thuộc T01-285/T2-285/parent, T7 chỉ ghi số đo, không tự đánh
số, không loại trừ boot trung gian không ghi nhận.
Nguồn: muse.db đọc tươi ~14:36–14:37Z 12/12/2026
(scheduler.job_runs / scheduler.events / scheduler.terminal_signals /
agent.agents / agent.subagent_spawns, chỉ SELECT; schema đọc trước
tại /opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND284_T7_LIMITS.md (hồ sơ #122 chưa phán lúc đó,
tripwire #12 = 0) +
docs/PHASE9_ROUND284_LIMITS.md §14.2 (h)(q) (agg 41.972 B /
md5 `769ee67f`, parent đã phán FINAL #122 KHÔNG TÍNH nhạy cf 4 s) +
tự kiểm `hidden_files/round285-t7/appendix285.py` (16 check, 0 FAIL).
Phạm vi brief T7-285: (1) CA #123 = run 285 đang chạy — ghi
rid/sched, CHƯA phán FINAL (lưu ý (q)-284 ghi "phán CA #123" nhưng
run đang chạy nên chưa phán được, đúng tiền lệ #122 đợt 284);
(2) xác nhận chuỗi sau #122 theo §14.2 (h)-284 bằng số đo độc lập;
(3) tripwire backfill (a) đếm tiếp — đúng 1 COUNT hợp lệ
`claimed = finished` (lane backfill ĐÃ ĐÓNG, phantom GIỮ 3 chỉ xu
hướng). Sub-60 W285 thuộc T1-285 theo (q)-284 — T7 không đếm lại,
chỉ ghi prune quan sát từ chính query tripwire (§6). Mọi xác nhận
dưới đây đối chiếu phán FINAL của parent ở §14.2 (h)-284, không tự
phán lại.

## §1. Verdict — CA #123 ĐANG CHẠY CHƯA PHÁN; CHUỖI SAU #122 KHỚP §14.2 (h)-284; TRIPWIRE (a) #13 = 0

- **CA #123 — RUN 285 ĐANG CHẠY, CHƯA PHÁN FINAL.**
  rid `07a1bc28-e54b-48e1-b5ef-7bf7aa827e42`; sched 1797086151 =
  14:35:51Z 12/12; claimed = started = sched; finished NULL;
  status running; attempt 1; worker
  `17e6a12a-9cd8-45a0-a890-63f81bb89bf3` (created = sched, root,
  depth 0, running lúc T7 đọc); hist NULL; dispatched eid 15234
  @14:35:51.028Z ("scheduled", sched +0,028 s); chưa requeue,
  chưa terminal signal tới lúc đọc. Số #123 theo đếm cơ học
  phương án A: query job vcut-build-loop sched >= 1797064551 trả
  ĐÚNG 3 hàng (run 283, 284, 285), cách nhau đúng 10.800 s mỗi
  cặp — không run trung gian. Parent/T7-286 phán khi run kết
  thúc.
- **Chuỗi sau #122 — XÁC NHẬN KHỚP phán FINAL parent
  §14.2 (h)-284:** nhạy **35**; SUCCEEDED **3**; F-218 **75**;
  (c2) **24**; worker đổi muộn **34**; họ CA **GIỮ đóng băng 57**.
  Kiểm độc lập từng thước ở §2–§3.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #13: `claimed = finished` = 0
  hàng** toàn bảng job vcut-build-loop (tổng 57 hàng; oldest sched
  1796481351, newest 1797086151 = run 285). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom. Xem §6.
- **Prune giữa hai đợt (từ chính query tripwire):** tổng GIỮ 57
  dù +run 285, oldest sched 1796470551 → 1796481351 (+10.800) —
  đúng 1 hàng cũ nhất bị prune. Sub-60 W285 thuộc T1-285
  ((q)-284: W284 FINAL 53/646); T7 không đếm lại.
- **Spawn đợt 285 = 14** (sid 3211–3224, parent worker 17e6a12a;
  tất cả @1797086179 = sched +28 s; kiểm ~14:37Z, spawn sau đó
  thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-285-T7-* = 0 tự báo.** Xem §5.
- **Boot hiện tại (btime 14:35:07Z) CÒN SỐNG lúc T7 nộp.**

## §2. Xác nhận CA #122 (run 284) — khớp §14.2 (h)-284 từng số

- **#122 run 284** rid `c7298b76-14a9-4802-ae8b-c64c1d86fe2c`;
  sched 1797075351 = 11:35:51Z; status **succeeded**;
  claimed-cuối 1797081493 = 13:18:13Z; finished 1797081497 =
  13:18:17Z; **cf-final = 4 s** (< 60 → KHÔNG TÍNH; ∉ [5,9] →
  (c2) GIỮ 24); cf không-viết-lại = 6.146 s (≥ 60 → NHẠY);
  timeout false; 0 event ±2 s quanh claimed-cuối (kiểm trực
  tiếp, cửa [13:18:11Z, 13:18:15Z] = 0 hàng → F-218 cộng);
  hist `e6b65298-dd55-4569-b7ee-996bb42fe381` (created = sched,
  updated = claimed-cuối, root/shutdown) ≠ worker
  `61ecd350-8acd-4b91-ba62-3871d30471f8` (created = claimed-cuối,
  updated 1797081496, root/shutdown) → worker đổi muộn cộng;
  terminal signal `notify_main_agent` @1797081496 (finished −1 s),
  producer = worker 61ecd350. Events: dispatched eid 15211
  @11:35:51.033Z ("scheduled"); succeeded eid 15229
  @13:18:17.037Z = finished +0,037 s. started_at_utc GIỮ
  1797075351 = sched (không viết lại — khác mẫu run 281/282/283
  có requeue sau reboot).
- **Chuỗi cộng dồn kiểm lại:** nhạy 34→35 (#122); SUCCEEDED
  2→3 (#122 SUCCEEDED); F-218 74→75; (c2) GIỮ 24; worker đổi
  muộn 33→34; họ CA GIỮ đóng băng 57 (caveat họ ở T7-282 §4 vẫn
  để parent, parent giữ 57 ở §14.2 (h)-284). Khớp từng số với
  §14.2 (h)-284 — 0 lệch.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched sau run 284: chỉ run 285 07a1bc28 (1797086151,
  đang chạy). Query sched >= 1797064551 = đúng 3 hàng.
  (q)-284 giao "T7-285: phán CA #123 (run 285)"; brief đợt này
  chốt #123 chưa phán FINAL vì run đang chạy — T7 ghi hồ sơ,
  parent/T7-286 phán khi kết thúc. Gán số ĐÚNG, xác minh từ DB
  không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-284 cho
  #101–#122; mọi run cron theo sched đều là case CA.

  | | Phương án A (xác nhận T7-285) |
  |---|---|
  | #122 | run 284 SUCCEEDED cf 4 — KHÔNG TÍNH (NHẠY) — FINAL §14.2 (h)-284 |
  | #123 | run 285 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 35 |
  | SUCCEEDED | 3 |
  | F-218 | 75 |
  | (c2) | 24 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 34 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 34 đã xác nhận ở §2 (#122 hist created =
  sched, worker created = claimed-cuối, khác nhau, root/shutdown).
  Run 285: hist NULL lúc đang chạy; worker hiện tại created =
  sched. Nếu khi kết thúc worker ≠ hist và worker created =
  claimed-cuối → chuỗi thành 35; parent quyết. Giới hạn đứng:
  không bảng audit, không suy diễn cơ chế.
- (m) boot #279/#280-khả-năng thuộc T2-285 theo (q)-284. Run 285
  dispatched tươi trên boot hiện tại @14:35:51.028Z (eid 15234),
  không requeue tới lúc nộp; boot hiện tại còn sống nên chưa
  FINAL-eligible. T7 chỉ đo, không phán.
- **Boot hiện tại: btime 1797086107 = 14:35:07Z 12/12, boot_id
  `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f`, kernel
  7.0.0-56-generic** (boot_id + btime + uptime -s kiểm ~14:36Z).
  Boot mở 44 s trước sched run 285. Boot trước theo §14.2 (b)-284
  là #279 (btime 11:33:29Z) — nếu chuyển thẳng thì #279 sống
  10.898 s, boot hiện tại là khả năng #280/reboot #99; đánh số
  chính thức thuộc T01/T2/parent. Boot còn sống lúc nộp; 0 reboot
  trong đợt tới lúc nộp.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm 12 đường dẫn (repo-1/, hidden_files/,
  round285-t4/, round285-p3/, round284-t4/, round284-p3/ ×
  DECODE-MEASURING/W1-ACTIVE):
  - Gate #1 14:36:36Z: CLEAR (12/12 absent) — `|| exit 1` thật sự
    trong cùng exec (không phải in cảnh báo), trước mọi ghi của
    T7-285.
  - Gate #2 14:36:57Z: CLEAR — cùng exec `|| exit 1` ngay trước
    mkdir kit + ghi check-gate285.py + appendix285.py (16 check,
    0 FAIL). T7-285 KHÔNG chạy waiter (tránh log daemon-append
    trong cửa như caveat 271/272/275/276).
  - Gate #3: check-gate285.py `|| exit 1` trong cùng exec ngay
    trước lệnh ghi LIMITS này (thời điểm ở báo cáo cuối).
  - Gate cuối: check-gate285.py `|| exit 1` trong cùng exec tạo
    .done + paths, sau lần sửa LIMITS cuối (mtime ở báo cáo cuối).
- Sổ ghi T7-285: hidden_files/round285-t7/ (check-gate285.py +
  appendix285.py, sau gate #2 CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round285-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-285-T7-* =
  0.** Cửa mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL.
  T7 không tự ghi chuỗi 0-vi-phạm.

## §6. Tripwire (a) đếm #13 + prune

- **Tripwire (a) đếm #13 (~14:37Z, muse.db trực tiếp, đúng 1
  COUNT hợp lệ): claimed = finished = 0 hàng** toàn bảng job
  vcut-build-loop (57 hàng; oldest sched 1796481351 = 14:35:51Z
  05/12, newest 1797086151 = run 285). Khai trung thực: query
  đầu tiên T7 viết thiếu điều kiện lọc nên đếm toàn bảng (57) —
  đã bỏ, không dùng; COUNT hợp lệ với
  `FILTER (WHERE worker_claimed_at_utc = finished_at_utc)` = 0
  mới là lần đếm #13. Đợt 273 đếm #1 = 0, 274 #2 = 0, 275 #3 = 0,
  276 #4 = 0, 277 #5 = 0, 278 #6 = 0, 279 #7 = 0, 280 #8 = 0,
  281 #9 = 0, 282 #10 = 0, 283 #11 = 0, 284 #12 = 0, đợt này
  #13 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng (không
  đếm lại, không đọc trio).
- **Prune:** tổng 57 → 57 dù +run 285 và oldest +10.800 s — đúng
  1 hàng đầu bảng bị prune kể từ lần đọc T7-284. Sub-60 W285
  thuộc T1-285 ((q)-284: W284 FINAL 53/646) — T7 ghi đối chiếu,
  không đếm lại.

## §7. Nguồn + bàn giao

- Aggregate 284 §14.2 (h)(q) bản parent (41.972 B / md5
  `769ee67f`): neo chuỗi nhạy 35 / SUCCEEDED 3 / F-218 75 /
  (c2) 24 / worker 34 / họ 57 / tripwire #12 = 0 / (q)
  parent-284 = 101 — T7-285 xác nhận khớp từng số bằng muse.db
  tươi, 0 lệch.
- T7-284 LIMITS: hồ sơ #122 chưa phán lúc đó + tripwire #12 —
  nay #122 đã FINAL ở §14.2 (h)-284.
- **Bàn giao đợt 286:** T7-286/parent phán CA #123 (run 285,
  rid `07a1bc28-e54b-48e1-b5ef-7bf7aa827e42`, sched 1797086151)
  khi kết thúc theo phương án A + tripwire (a) đếm #14 + theo
  dõi chuỗi (nhạy 35, SUCCEEDED 3, F-218 75, (c2) 24, worker
  34, họ 57).
- Kit: hidden_files/round285-t7/ (check-gate285.py +
  appendix285.py). Nộp 3 cờ: LIMITS này + .md.done (0 B, sau lần
  sửa cuối, kiểm tên 2 lần) + paths-loop/phase9-round285-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
