# PHASE9 ROUND 297 — T7 LIMITS (CA #134 RUN 296 KHÔNG TÍNH NHẠY cf 6 s — XÁC NHẬN PHÁN FINAL PARENT §14.2 (h)-296; CA #135 RUN 297 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) ĐẾM #25 = 0; SUB-60 W296 FINAL 54/622 XÁC NHẬN)

Đợt 297 mở 02:35:51Z 14/12/2026 (09:35:51 +07); FREEZE
04:35Z; hạn cứng 05:35Z. Boot hiện tại: btime 1797215696 =
02:34:56Z 14/12, boot_id `428fff07-6846-4a84-8cb0-b5ad27c3e683`,
kernel 7.0.0-56-generic — T7 xác minh trực tiếp uptime -s +
boot_id + /proc/stat btime lúc ~02:37Z, KHÔNG ĐỔI tới lúc nộp.
Boot này mở 55 s trước sched run 297; boot trước theo aggregate
296 §14.2 (b) là #301 (btime 01:18:54Z 14/12, boot_id
`223f5341-46f5-4901-a8fd-aeac4c892d83`, reboot #120 THẬT) — nếu
chuyển thẳng #301→boot hiện tại thì #301 sống 4.562 s, boot hiện
tại là khả năng #302 / reboot #121. Đánh số boot/reboot chính
thức thuộc T01-297/T2-297/parent, T7 chỉ ghi số đo, không tự
đánh số, không loại trừ boot trung gian không ghi nhận.
Nguồn: muse.db đọc tươi ~02:37Z 14/12/2026
(scheduler.job_runs / scheduler.events / scheduler.terminal_signals /
agent.agents / agent.subagent_spawns, chỉ SELECT; schema đọc trước
tại /opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND296_T7_LIMITS.md (hồ sơ #134 chưa phán lúc đó,
tripwire #24 = 0) +
docs/PHASE9_ROUND296_LIMITS.md §14.2 (b)(h)(p)(14)(q) (agg
57.970 B, parent đã phán FINAL #134 KHÔNG TÍNH nhạy cf 6 s ở
§14.2 (h), W296 FINAL 54/622 ở (h)/(p)(14); (q) parent-296 =
125) + docs/PHASE9_ROUND296_T1_LIMITS.md (W296 TẠM 53/616,
d93170b1 cf 7 còn nguyên lúc đó) +
tự kiểm `hidden_files/round297-t7/appendix297.py` (24 check, 0 FAIL).
Phạm vi brief T7-297 theo §14.2 (q)-296: (1) xác nhận CA #134
(run 296) khớp phán FINAL parent §14.2 (h)-296 bằng số đo độc
lập, để chuỗi đứng trên hồ sơ lane; (2) CA #135 (run 297, run
của chính đợt này, sched 02:35:51Z) — run chưa kết thúc lúc nộp
nên ghi trạng thái quan sát, KHÔNG phán FINAL (đúng tiền lệ
#133/#134 các đợt trước); (3) tripwire backfill (a) đếm #25 —
đúng 1 COUNT hợp lệ `claimed = finished` (lane backfill ĐÃ
ĐÓNG, phantom GIỮ 3 chỉ xu hướng); (4) xác nhận sub-60 W296
FINAL 54/622; (5) chuỗi
F-218/(c2)/nhạy/SUCCEEDED/worker đổi muộn/họ CA.
Mọi xác nhận dưới đây đối chiếu phán FINAL của parent ở §14.2
(h)-296, không tự phán lại khác parent. KHÔNG PUSH.

## §1. Verdict — #134 KHÔNG TÍNH (NHẠY) KHỚP §14.2 (h)-296; #135 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) #25 = 0; W296 FINAL 54/622 KHỚP

- **CA #134 — RUN 296 KHÔNG TÍNH (NHẠY, cf-final 6 s, SUCCEEDED)
  — XÁC NHẬN khớp phán FINAL parent §14.2 (h)-296 từng số.**
  rid `2821d419-7545-4b02-ae26-2189b006dea5`; sched 1797204951 =
  23:35:51Z 13/12; claimed-cuối 1797211266 = 01:21:06Z 14/12;
  finished 1797211272 = 01:21:12Z; **cf-final = 6 s** (< 60 →
  KHÔNG TÍNH; ∈ [5,9] → (c2) 33 → 34); cf không-viết-lại =
  6.321 s (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #134 — XÁC NHẬN KHỚP §14.2 (h)-296:** nhạy **47**;
  SUCCEEDED **15**; F-218 **87**; (c2) **34**; worker đổi muộn
  **46**; họ CA **GIỮ đóng băng 57**. Kiểm độc lập từng thước ở
  §2–§3.
- **CA #135 — RUN 297 ĐANG CHẠY, CHƯA PHÁN FINAL.**
  rid `6d974375-41e2-4be5-b842-994cb2411efb`; sched 1797215751 =
  02:35:51Z 14/12; started = sched; claimed 1797215751 = sched
  (+0 s); finished NULL; status running; attempt 1; worker
  `d1a208e3-9663-4ca2-a250-49f7fe207545` (created = sched, root,
  depth 0, running lúc T7 đọc); hist NULL; dispatched eid 15575
  @02:35:51.037Z ("scheduled", sched +0,037 s); chưa requeue,
  chưa terminal signal tới lúc đọc. Số #135 theo đếm cơ học
  phương án A: query job vcut-build-loop sched >= 1797194151 trả
  ĐÚNG 3 hàng (run 295, 296, 297), cách nhau đúng 10.800 s mỗi
  cặp — không run trung gian. Parent/T7-298 phán khi run kết
  thúc.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #25: `claimed = finished` = 0
  hàng** toàn bảng job vcut-build-loop (tổng 57 hàng; oldest sched
  1796610951, newest 1797215751 = run 297). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom. Xem §6.
- **SUB-60 W296 FINAL = 54/622 — XÁC NHẬN KHỚP §14.2 (h)/(p)(14)-296.**
  Số học: W296 TẠM 53/616 (T1-296, d93170b1 còn nguyên) + run 296
  cf-final 6 < 60 → 54/(616+6) = **54/622**, đúng công thức parent
  chốt, d93170b1 còn nguyên lúc parent chốt theo (h)-296.
  Đếm sống lúc T7-297 đọc (~02:37Z): sub-60 = **53/615** — chênh
  đúng −1/−7 so với FINAL, vì prune kế tiếp đã chạm d93170b1
  (cf 7, trong sub-60) SAU lúc parent chốt (xem prune dưới);
  run 297 chưa finished nên chưa vào sub-60. FINAL 54/622 là neo
  lịch sử, không đổi vì prune sau chốt (tiền lệ W295).
- **Prune giữa hai đợt (từ chính query tripwire):** tổng GIỮ 57
  dù +run 297, oldest sched 1796600151 → 1796610951 (+10.800 =
  1 bước sched) — **1 hàng đã bị prune** kể từ lần đọc T7-296, và
  hàng đó là d93170b1 (sched 1796600151, cf 7; query
  `run_id LIKE 'd93170b1%'` trả 0 hàng; hàng cũ nhất nay là
  fa6949e4 sched 1796610951 cf 7, trong sub-60 — prune kế tiếp
  chạm nó, −1/−7 cho W297 nếu trước lúc chốt). W297 thuộc
  T1-297/parent; T7 ghi đối chiếu.
- **Spawn đợt 297 = 13** (sid 3402–3414, parent worker d1a208e3;
  tất cả @1797215799 = sched +48 s; kiểm ~02:37Z, spawn sau đó
  thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-297-T7-* = 0 tự báo.** Xem §5.
- **Boot hiện tại (btime 02:34:56Z) CÒN SỐNG lúc T7 nộp.**

## §2. Xác nhận CA #134 (run 296) — khớp §14.2 (h)-296 từng số

- **#134 run 296** rid `2821d419-7545-4b02-ae26-2189b006dea5`;
  sched 1797204951 = 23:35:51Z 13/12; status **succeeded**;
  claimed-cuối 1797211266 = 01:21:06Z 14/12; finished 1797211272
  = 01:21:12Z; **cf-final = 6 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] →
  (c2) 33 → 34); cf không-viết-lại theo định nghĩa parent =
  finished − sched = 6.321 s (≥ 60 → NHẠY); timeout false;
  0 event ±2 s quanh claimed-cuối (kiểm trực tiếp: 8 event của
  run — dispatched eid 15546 @23:35:51.043Z "scheduled",
  requeued_after_restart eid 15550 @00:14:00.269Z "daemon startup
  recovery", dispatched eid 15551 @00:14:00.524Z,
  reattached_after_restart eid 15552 @00:14:00.594Z,
  requeued_after_restart eid 15565 @01:19:36.557Z "daemon startup
  recovery", dispatched eid 15566 @01:19:36.721Z,
  reattached_after_restart eid 15567 @01:19:36.776Z, succeeded
  eid 15568 @01:21:12.809Z = finished +0,809 s; không event nào
  trong cửa [1797211264, 1797211268] → F-218 cộng; hai cụm
  requeue khớp reboot #119 (00:13:17Z) + #120 (01:18:54Z) giữa
  đợt ở §14.2 (b)-296); hist
  `7221accc-a0fa-48ef-8eb6-21f56a3e80c7` (created = sched,
  updated = claimed-cuối, root/shutdown) ≠ worker
  `299b7102-5dee-4b89-8ade-4c166ac88b76` (created = claimed-cuối,
  updated = finished, root/shutdown) → worker đổi muộn cộng;
  terminal signal `notify_main_agent` @1797211272 (= finished),
  producer = worker 299b7102.
- **Chuỗi cộng dồn kiểm lại:** nhạy 46→47 (#134); SUCCEEDED
  14→15 (#134 SUCCEEDED); F-218 86→87; (c2) 33→34 (cf 6 ∈
  [5,9]); worker đổi muộn 45→46; họ CA GIỮ đóng băng 57 (caveat
  họ ở T7-282 §4 vẫn để parent, parent giữ 57 ở §14.2 (h)-296).
  Khớp từng số với §14.2 (h)-296 — 0 lệch.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched sau run 296: chỉ run 297 6d974375 (1797215751,
  đang chạy). Query sched >= 1797194151 = đúng 3 hàng.
  (q)-296 giao "T7-297: phán CA #135 (run 297)"; run chưa kết
  thúc lúc nộp nên T7 ghi hồ sơ #135 chưa phán FINAL, đồng thời
  xác nhận #134 đã FINAL ở §14.2 (h)-296 — parent/T7-298 phán
  #135 khi kết thúc. Gán số ĐÚNG, xác minh từ DB không tin brief
  suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-296 cho
  #101–#134; mọi run cron theo sched đều là case CA.

  | | Phương án A (xác nhận T7-297) |
  |---|---|
  | #134 | run 296 SUCCEEDED cf 6 — KHÔNG TÍNH (NHẠY) — FINAL §14.2 (h)-296 |
  | #135 | run 297 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 47 |
  | SUCCEEDED | 15 |
  | F-218 | 87 |
  | (c2) | 34 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 46 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 46 đã xác nhận ở §2 (#134 hist created =
  sched, worker created = claimed-cuối, khác nhau,
  root/shutdown). Run 297: hist NULL lúc đang chạy; worker hiện
  tại created = claimed (= sched). Nếu khi kết thúc worker
  ≠ hist và worker created = claimed-cuối → chuỗi thành 47;
  parent quyết. Giới hạn đứng: không bảng audit, không suy diễn
  cơ chế.
- (m) boot #301/#302-khả-năng thuộc T2-297 theo (q)-296. Run 297
  dispatched tươi trên boot hiện tại @02:35:51.037Z (eid 15575),
  không requeue tới lúc nộp; boot hiện tại còn sống nên chưa
  FINAL-eligible. T7 chỉ đo, không phán.
- **Boot hiện tại: btime 1797215696 = 02:34:56Z 14/12, boot_id
  `428fff07-6846-4a84-8cb0-b5ad27c3e683`, kernel
  7.0.0-56-generic** (boot_id + btime + uptime -s kiểm ~02:37Z).
  Boot mở 55 s trước sched run 297. Boot trước theo §14.2 (b)-296
  là #301 (btime 01:18:54Z 14/12) — nếu chuyển thẳng thì #301
  sống 4.562 s, boot hiện tại là khả năng #302/reboot #121;
  đánh số chính thức thuộc T01/T2/parent. Boot còn sống lúc nộp;
  0 reboot trong đợt tới lúc nộp.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (32 đường: repo-1 + hidden_files + /tmp +
  repo-1/hidden_files + hidden_files/round297-t4 +
  hidden_files/round297-p3 + hidden_files/round296-t4 +
  hidden_files/round296-p3, mỗi nơi DECODE-ACTIVE + W1-ACTIVE +
  DECODE-MEASURING + W1-MEASURING) — kiểm vắng mặt ~02:37Z và
  trong cùng lệnh ghi ở mọi lần ghi của T7-297 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` cho từng marker (không phải in
  cảnh báo rồi ghi tiếp; bài học đợt 289: gate chỉ kiểm /tmp là
  lỗ hổng chung):
  - Gate #1: cùng exec mkdir kit + ghi appendix297.py + chạy
    appendix (24 check, 0 FAIL) 02:37:18Z — CLEAR 32/32.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 32/32 (thời điểm ở
    báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths, sau lần sửa LIMITS
    cuối (mtime ở báo cáo cuối).
  T7-297 KHÔNG chạy waiter (tránh log daemon-append trong cửa
  như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-297 không khởi process
  nền/redirect stdout nào còn sống; mọi lệnh chạy tiền cảnh và
  kết thúc trong cùng exec (bài học (p)(8)-293: lane phải tự khai
  mọi process redirect stdout còn sống khi marker lên — ở đây
  không có process nào như vậy).
- Sổ ghi T7-297: hidden_files/round297-t7/appendix297.py (sau
  gate #1 CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round297-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-297-T7-* =
  0.** Cửa mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL.
  T7 không tự ghi chuỗi 0-vi-phạm.

## §6. Tripwire (a) đếm #25 + prune + sub-60

- **Tripwire (a) đếm #25 (~02:37Z, muse.db trực tiếp, đúng 1
  COUNT hợp lệ): claimed = finished = 0 hàng** toàn bảng job
  vcut-build-loop (57 hàng; oldest sched 1796610951 = 02:35:51Z
  07/12, newest 1797215751 = run 297), COUNT với
  `FILTER (WHERE worker_claimed_at_utc = finished_at_utc)` = 0.
  Đợt 273 đếm #1 = 0, 274 #2 = 0, 275 #3 = 0, 276 #4 = 0,
  277 #5 = 0, 278 #6 = 0, 279 #7 = 0, 280 #8 = 0, 281 #9 = 0,
  282 #10 = 0, 283 #11 = 0, 284 #12 = 0, 285 #13 = 0, 286
  #14 = 0, 287 #15 = 0, 288 #16 = 0, 289 #17 = 0, 290 #18 = 0,
  291 #19 = 0, 292 #20 = 0, 293 #21 = 0, 294 #22 = 0, 295
  #23 = 0, 296 #24 = 0, đợt này #25 = 0. Lane backfill ĐÓNG;
  phantom GIỮ 3 chỉ xu hướng (không đếm lại, không đọc trio).
- **Prune:** tổng GIỮ 57 dù +run 297, oldest sched
  1796600151 → 1796610951 (+10.800) — 1 hàng bị prune kể từ lần
  đọc T7-296, là d93170b1 (cf 7, trong sub-60; 0 hàng khớp
  `d93170b1%` nay). Hàng cũ nhất nay fa6949e4 (sched 1796610951,
  cf 7, trong sub-60) — prune kế tiếp chạm nó.
- **Sub-60:** W296 FINAL **54/622** xác nhận khớp §14.2
  (h)/(p)(14)-296 (53/616 TẠM + cf-final 6; d93170b1 còn nguyên
  lúc parent chốt). Đếm sống nay 53/615 = FINAL − prune
  d93170b1 (1/7), run 297 chưa finished. W297 thuộc T1-297/
  parent (công thức: sống 53/615, run 297 cf-final Z < 60 →
  54/(615+Z); Z ≥ 60 → 53/615; trừ prune fa6949e4 −1/−7 nếu
  trước lúc chốt).

## §7. Nguồn + bàn giao

- Aggregate 296 §14.2 bản parent (57.970 B): neo chuỗi nhạy
  47 / SUCCEEDED 15 / F-218 87 / (c2) 34 / worker 46 / họ 57 /
  tripwire #24 = 0 / W296 FINAL 54/622 / (q) parent-296 = 125 —
  T7-297 xác nhận khớp từng số bằng muse.db tươi, 0 lệch.
- T7-296 LIMITS: hồ sơ #134 chưa phán lúc đó + tripwire #24 —
  nay #134 đã FINAL ở §14.2 (h)-296 và được T7-297 xác nhận độc
  lập ở §2.
- **Bàn giao đợt 298:** T7-298/parent phán CA #135 (run 297,
  rid `6d974375-41e2-4be5-b842-994cb2411efb`, sched 1797215751)
  khi kết thúc theo phương án A + tripwire (a) đếm #26 + theo
  dõi chuỗi (nhạy 47, SUCCEEDED 15, F-218 87, (c2) 34, worker
  46, họ 57) + sub-60 sống 53/615 (fa6949e4 cf 7 sắp bị prune).
- Kit: hidden_files/round297-t7/appendix297.py. Nộp 3 cờ: LIMITS
  này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2 lần) +
  paths-loop/phase9-round297-t7.txt (NUL-delimited, trailing NUL,
  chỉ text: LIMITS + .done). KHÔNG PUSH.
