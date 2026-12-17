# PHASE9 ROUND 284 — T7 LIMITS (CA #122 = RUN 284 ĐANG CHẠY, CHƯA PHÁN FINAL; XÁC NHẬN CHUỖI SAU #121; TRIPWIRE (a) ĐẾM #12 = 0)

Đợt 284 mở 11:35:51Z 12/12/2026 (18:35:51 +07); FREEZE ~13:35:51Z;
hạn cứng 14:35:51Z. Boot hiện tại: btime 1797075209 = 11:33:29Z,
boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1`, kernel
7.0.0-56-generic — T7 xác minh trực tiếp uptime -s + boot_id +
/proc/stat btime lúc ~11:36–11:37Z, KHÔNG ĐỔI tới lúc nộp. Boot
này mở 142 s trước sched run 284; boot trước theo aggregate 283
§14.2 (b) là #278 (btime 09:01:13Z, boot_id `0fdc00b1…`) — nếu
chuyển thẳng #278→boot hiện tại thì #278 sống 9.136 s, boot hiện
tại là khả năng #279 / reboot #98. Đánh số boot/reboot chính thức
thuộc T01-284/T2-284/parent, T7 chỉ ghi số đo, không tự đánh số,
không loại trừ boot trung gian không ghi nhận.
Nguồn: muse.db đọc tươi ~11:37Z 12/12/2026
(scheduler.job_runs / scheduler.events / scheduler.terminal_signals /
agent.agents / agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) + kiểm trực
tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND283_T7_LIMITS.md (hồ sơ #121 chưa phán lúc đó,
tripwire #11 = 0) +
docs/PHASE9_ROUND283_LIMITS.md §14.2 (h)(q) (agg 38.184 B /
md5 `fd47f7f8`, parent đã phán FINAL #121 KHÔNG TÍNH nhạy cf 5 s) +
tự kiểm `hidden_files/round284-t7/appendix284.py` (10 check, 0 FAIL).
Phạm vi brief T7-284: (1) CA #122 = run 284 đang chạy — ghi
rid/sched, CHƯA phán FINAL; (2) xác nhận chuỗi sau #121 theo
§14.2 (h)-283 bằng số đo độc lập; (3) tripwire backfill (a) đếm
tiếp — đúng 1 COUNT `claimed = finished` (lane backfill ĐÃ ĐÓNG,
phantom GIỮ 3 chỉ xu hướng). Sub-60 W284 thuộc T1-284 theo
(q)-283 — T7 không đếm lại, chỉ ghi prune quan sát từ chính query
tripwire (§6). Mọi xác nhận dưới đây đối chiếu phán FINAL của
parent ở §14.2 (h)-283, không tự phán lại.

## §1. Verdict — CA #122 ĐANG CHẠY CHƯA PHÁN; CHUỖI SAU #121 KHỚP §14.2 (h)-283; TRIPWIRE (a) #12 = 0

- **CA #122 — RUN 284 ĐANG CHẠY, CHƯA PHÁN FINAL.**
  rid `c7298b76-14a9-4802-ae8b-c64c1d86fe2c`; sched 1797075351 =
  11:35:51Z 12/12; claimed = started = sched; finished NULL;
  status running; attempt 1; worker
  `e6b65298-dd55-4569-b7ee-996bb42fe381` (created = sched, root,
  depth 0, running lúc T7 đọc); hist NULL; dispatched eid 15211
  @11:35:51.033Z ("scheduled", sched +0,033 s); chưa requeue,
  chưa terminal signal tới lúc đọc. Số #122 theo đếm cơ học
  phương án A: query job vcut-build-loop sched >= 1797053751 trả
  ĐÚNG 3 hàng (run 282, 283, 284), cách nhau đúng 10.800 s mỗi
  cặp — không run trung gian. Parent/T7-285 phán khi run kết
  thúc.
- **Chuỗi sau #121 — XÁC NHẬN KHỚP phán FINAL parent
  §14.2 (h)-283:** nhạy **34**; SUCCEEDED **2**; F-218 **74**;
  (c2) **24**; worker đổi muộn **33**; họ CA **GIỮ đóng băng 57**.
  Kiểm độc lập từng thước ở §2–§3.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #12: `claimed = finished` = 0
  hàng** toàn bảng job vcut-build-loop (tổng 57 hàng; oldest sched
  1796470551, newest 1797075351 = run 284). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT, không đọc trio/phantom. Xem §6.
- **Prune giữa hai đợt (từ chính query tripwire):** tổng GIỮ 57
  dù +run 284, oldest sched 1796459751 → 1796470551 (+10.800) —
  đúng 1 hàng cũ nhất bị prune. Sub-60 W284 thuộc T1-284
  ((q)-283: W283 FINAL 53/649); T7 không đếm lại.
- **Spawn đợt 284 = 14** (sid 3196–3209, parent worker e6b65298;
  tất cả @1797075385 = sched +34 s; kiểm ~11:37Z, spawn sau đó
  thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-284-T7-* = 0 tự báo.** Xem §5.
- **Boot hiện tại (btime 11:33:29Z) CÒN SỐNG lúc T7 nộp.**

## §2. Xác nhận CA #121 (run 283) — khớp §14.2 (h)-283 từng số

- **#121 run 283** rid `79fe2f1d-137a-44d2-b699-846a0ddad2b9`;
  sched 1797064551 = 08:35:51Z; status **succeeded**;
  claimed-cuối 1797071091 = 10:24:51Z; finished 1797071096 =
  10:24:56Z; **cf-final = 5 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] →
  (c2) 23→24); cf không-viết-lại = 6.545 s (≥ 60 → NHẠY);
  timeout false; 0 event ±2 s quanh claimed-cuối (kiểm trực
  tiếp, cửa [1797071089, 1797071093] = 0 hàng → F-218 cộng);
  hist `0ab8f854-f3ee-41fd-98f7-d881b1ea00d1` (created = sched,
  updated = claimed-cuối, root/shutdown) ≠ worker
  `e8d405ba-cccd-4ee7-9005-c01211044b72` (created = claimed-cuối,
  updated = finished, root/shutdown) → worker đổi muộn cộng;
  terminal signal `notify_main_agent` @1797071096 = finished,
  producer = worker e8d405ba. Events: dispatched eid 15182
  @08:35:51.049Z; requeued_after_restart eid 15189
  @09:02:01.493Z ("daemon startup recovery", sau reboot #97
  09:01:13Z); dispatched eid 15190 @09:02:01.657Z;
  reattached_after_restart eid 15191 @09:02:01.737Z
  ("execute turn already complete (model-output evidence)");
  succeeded eid 15204 @10:24:56.310Z = finished +0,310 s.
  started_at_utc nay 1797066121 = 09:02:01Z (viết lại sau
  requeue, cùng mẫu run 281/282).
- **Chuỗi cộng dồn kiểm lại:** nhạy 33→34 (#121); SUCCEEDED
  1→2 (#121 SUCCEEDED); F-218 73→74; (c2) 23→24; worker đổi
  muộn 32→33; họ CA GIỮ đóng băng 57 (caveat họ ở T7-282 §4 vẫn
  để parent, parent giữ 57 ở §14.2 (h)-283). Khớp từng số với
  §14.2 (h)-283 — 0 lệch.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched sau run 283: chỉ run 284 c7298b76 (1797075351,
  đang chạy). Query sched >= 1797053751 = đúng 3 hàng.
  (q)-283 giao "T7-284: phán CA #121 (run 283)"; brief đợt này
  chốt #122 chưa phán FINAL vì run đang chạy — T7 ghi hồ sơ,
  parent/T7-285 phán khi kết thúc. Gán số ĐÚNG, xác minh từ DB
  không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-283 cho
  #101–#121; mọi run cron theo sched đều là case CA.

  | | Phương án A (xác nhận T7-284) |
  |---|---|
  | #121 | run 283 SUCCEEDED cf 5 — KHÔNG TÍNH (NHẠY) — FINAL §14.2 (h)-283 |
  | #122 | run 284 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 34 |
  | SUCCEEDED | 2 |
  | F-218 | 74 |
  | (c2) | 24 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 33 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 33 đã xác nhận ở §2 (#121 hist created =
  sched, worker created = claimed-cuối, khác nhau, root/shutdown).
  Run 284: hist NULL lúc đang chạy; worker hiện tại created =
  sched. Nếu khi kết thúc worker ≠ hist và worker created =
  claimed-cuối → chuỗi thành 34; parent quyết. Giới hạn đứng:
  không bảng audit, không suy diễn cơ chế.
- (m) boot #278/#279-khả-năng thuộc T2-284 theo (q)-283. Run 284
  dispatched tươi trên boot hiện tại @11:35:51.033Z (eid 15211),
  không requeue tới lúc nộp; boot hiện tại còn sống nên chưa
  FINAL-eligible. T7 chỉ đo, không phán.
- **Boot hiện tại: btime 1797075209 = 11:33:29Z 12/12, boot_id
  `397c96f1-ff17-4079-bb4c-c9fa08d296e1`, kernel
  7.0.0-56-generic** (boot_id + btime + uptime -s kiểm
  ~11:36–11:37Z). Boot mở 142 s trước sched run 284. Boot trước
  theo §14.2 (b)-283 là #278 (btime 09:01:13Z) — nếu chuyển
  thẳng thì #278 sống 9.136 s, boot hiện tại là khả năng
  #279/reboot #98; đánh số chính thức thuộc T01/T2/parent. Boot
  còn sống lúc nộp; 0 reboot trong đợt tới lúc nộp.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm 12 đường dẫn (repo-1/, hidden_files/,
  round284-t4/, round284-p3/, round283-t4/, round283-p3/ ×
  DECODE-MEASURING/W1-ACTIVE):
  - Gate #1 11:36:51Z: CLEAR (12/12 absent) — `|| exit 1` thật sự
    trong cùng exec (không phải in cảnh báo), trước mọi ghi của
    T7-284.
  - Gate #2 11:37:13Z: CLEAR — cùng exec `|| exit 1` ngay trước
    mkdir kit + ghi check-gate284.py + appendix284.py (10 check,
    0 FAIL). T7-284 KHÔNG chạy waiter (tránh log daemon-append
    trong cửa như caveat 271/272/275/276).
  - Gate #3: check-gate284.py `|| exit 1` trong cùng exec ngay
    trước lệnh ghi LIMITS này (thời điểm ở báo cáo cuối).
  - Gate cuối: check-gate284.py `|| exit 1` trong cùng exec tạo
    .done + paths, sau lần sửa LIMITS cuối (mtime ở báo cáo cuối).
- Sổ ghi T7-284: hidden_files/round284-t7/ (check-gate284.py +
  appendix284.py, sau gate #2 CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round284-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-284-T7-* =
  0.** Cửa mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL.
  T7 không tự ghi chuỗi 0-vi-phạm.

## §6. Tripwire (a) đếm #12 + prune

- **Tripwire (a) đếm #12 (~11:37Z, muse.db trực tiếp, đúng 1
  COUNT): claimed = finished = 0 hàng** toàn bảng job
  vcut-build-loop (57 hàng; oldest sched 1796470551 = 11:35:51Z
  05/12, newest 1797075351 = run 284). Đợt 273 đếm #1 = 0,
  274 #2 = 0, 275 #3 = 0, 276 #4 = 0, 277 #5 = 0, 278 #6 = 0,
  279 #7 = 0, 280 #8 = 0, 281 #9 = 0, 282 #10 = 0, 283 #11 = 0,
  đợt này #12 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu
  hướng (không đếm lại, không đọc trio).
- **Prune:** tổng 57 → 57 dù +run 284 và oldest +10.800 s — đúng
  1 hàng đầu bảng bị prune kể từ lần đọc T7-283. Sub-60 W284
  thuộc T1-284 ((q)-283: W283 FINAL 53/649) — T7 ghi đối chiếu,
  không đếm lại.

## §7. Nguồn + bàn giao

- Aggregate 283 §14.2 (h)(q) bản parent (38.184 B / md5
  `fd47f7f8`): neo chuỗi nhạy 34 / SUCCEEDED 2 / F-218 74 /
  (c2) 24 / worker 33 / họ 57 / tripwire #11 = 0 / (q)
  parent-283 = 99 — T7-284 xác nhận khớp từng số bằng muse.db
  tươi, 0 lệch.
- T7-283 LIMITS: hồ sơ #121 chưa phán lúc đó + tripwire #11 —
  nay #121 đã FINAL ở §14.2 (h)-283.
- **Bàn giao đợt 285:** T7-285/parent phán CA #122 (run 284,
  rid `c7298b76-14a9-4802-ae8b-c64c1d86fe2c`, sched 1797075351)
  khi kết thúc theo phương án A + tripwire (a) đếm #13 + theo
  dõi chuỗi (nhạy 34, SUCCEEDED 2, F-218 74, (c2) 24, worker
  33, họ 57).
- Kit: hidden_files/round284-t7/ (check-gate284.py +
  appendix284.py). Nộp 3 cờ: LIMITS này + .md.done (0 B, sau lần
  sửa cuối, kiểm tên 2 lần) + paths-loop/phase9-round284-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
