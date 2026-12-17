# PHASE9 ROUND 296 — T7 LIMITS (CA #133 RUN 295 KHÔNG TÍNH NHẠY cf 5 s — XÁC NHẬN PHÁN FINAL PARENT §14.2 (h)-295; CA #134 RUN 296 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) ĐẾM #24 = 0)

Đợt 296 mở 23:35:51Z 13/12/2026 (06:35:51 +07 14/12); FREEZE
01:35Z; hạn cứng 02:35Z. Boot hiện tại: btime 1797204908 =
23:35:08Z 13/12, boot_id `1e9f2640-91b8-4579-b140-72df87a49d6c`,
kernel 7.0.0-56-generic — T7 xác minh trực tiếp uptime -s +
boot_id + /proc/stat btime lúc ~23:36–23:37Z, KHÔNG ĐỔI tới lúc
nộp. Boot này mở 43 s trước sched run 296; boot trước theo
aggregate 295 §14.2 (b) là #298 (btime 22:09:39Z 13/12, boot_id
`865e7e35-9019-4b5b-bb02-093885132c26`, reboot #117 THẬT) — nếu
chuyển thẳng #298→boot hiện tại thì #298 sống 5.129 s, boot hiện
tại là khả năng #299 / reboot #118. Đánh số boot/reboot chính
thức thuộc T01-296/T2-296/parent, T7 chỉ ghi số đo, không tự
đánh số, không loại trừ boot trung gian không ghi nhận.
Nguồn: muse.db đọc tươi ~23:36–23:37Z 13/12/2026
(scheduler.job_runs / scheduler.events / scheduler.terminal_signals /
agent.agents / agent.subagent_spawns, chỉ SELECT; schema đọc trước
tại /opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND295_T7_LIMITS.md (hồ sơ #133 chưa phán lúc đó,
tripwire #23 = 0) +
docs/PHASE9_ROUND295_LIMITS.md §14.2 (b)(h)(q) (agg 55.040 B,
parent đã phán FINAL #133 KHÔNG TÍNH nhạy cf 5 s ở §14.2 (h);
(q) parent-295 = 123) +
PHASE9_GAP_ANALYSIS.md §221 (phần liên quan; §222 thuộc T01-296) +
tự kiểm `hidden_files/round296-t7/appendix296.py` (21 check, 0 FAIL).
Phạm vi brief T7-296 theo (q)-295: (1) CA #134 (run 296, run của
chính đợt này, sched 23:35:51Z) — run chưa kết thúc lúc nộp nên
ghi trạng thái quan sát, KHÔNG phán FINAL (đúng tiền lệ
#132/#133 các đợt trước); (2) xác nhận CA #133 (run 295) khớp
phán FINAL parent §14.2 (h)-295 bằng số đo độc lập, để chuỗi
đứng trên hồ sơ lane; (3) tripwire backfill (a) đếm #24 — đúng
1 COUNT hợp lệ `claimed = finished` (lane backfill ĐÃ ĐÓNG,
phantom GIỮ 3 chỉ xu hướng); (4) chuỗi
F-218/(c2)/nhạy/SUCCEEDED/worker đổi muộn/họ CA.
Sub-60 W296 thuộc T1-296 theo (q)-295 (W295 FINAL 53/616 ở
§14.2 (h)-295) — T7 không đếm lại, chỉ ghi prune quan sát từ
chính query tripwire (§6). Mọi xác nhận dưới đây đối chiếu phán
FINAL của parent ở §14.2 (h)-295, không tự phán lại khác parent.
KHÔNG PUSH.

## §1. Verdict — #133 KHÔNG TÍNH (NHẠY) KHỚP §14.2 (h)-295; #134 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) #24 = 0

- **CA #133 — RUN 295 KHÔNG TÍNH (NHẠY, cf-final 5 s, SUCCEEDED)
  — XÁC NHẬN khớp phán FINAL parent §14.2 (h)-295 từng số.**
  rid `86df5424-f4df-457f-918a-9a67de8cf5c9`; sched 1797194151 =
  20:35:51Z 13/12; claimed-cuối 1797201611 = 22:40:11Z;
  finished 1797201616 = 22:40:16Z; **cf-final = 5 s** (< 60 →
  KHÔNG TÍNH; ∈ [5,9] → (c2) 32 → 33); cf không-viết-lại =
  7.465 s (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #133 — XÁC NHẬN KHỚP §14.2 (h)-295:** nhạy **46**;
  SUCCEEDED **14**; F-218 **86**; (c2) **33**; worker đổi muộn
  **45**; họ CA **GIỮ đóng băng 57**. Kiểm độc lập từng thước ở
  §2–§3.
- **CA #134 — RUN 296 ĐANG CHẠY, CHƯA PHÁN FINAL.**
  rid `2821d419-7545-4b02-ae26-2189b006dea5`; sched 1797204951 =
  23:35:51Z 13/12; started = sched; claimed 1797204951 = sched
  (+0 s); finished NULL; status running; attempt 1; worker
  `7221accc-a0fa-48ef-8eb6-21f56a3e80c7` (created = sched, root,
  depth 0, running lúc T7 đọc); hist NULL; dispatched eid 15546
  @23:35:51.043Z ("scheduled", sched +0,043 s); chưa requeue,
  chưa terminal signal tới lúc đọc. Số #134 theo đếm cơ học
  phương án A: query job vcut-build-loop sched >= 1797183351 trả
  ĐÚNG 3 hàng (run 294, 295, 296), cách nhau đúng 10.800 s mỗi
  cặp — không run trung gian. Parent/T7-297 phán khi run kết
  thúc.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #24: `claimed = finished` = 0
  hàng** toàn bảng job vcut-build-loop (tổng 57 hàng; oldest sched
  1796600151, newest 1797204951 = run 296). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom. Xem §6.
- **Prune giữa hai đợt (từ chính query tripwire):** tổng GIỮ 57
  dù +run 296, oldest sched 1796589351 → 1796600151 (+10.800 =
  1 bước sched) — **1 hàng đã bị prune** kể từ lần đọc T7-295.
  Hàng nào bị prune không còn trong bảng nên T7 không xác định
  được từ query này; sub-60 W296 thuộc T1-296 ((q)-295: W295
  FINAL 53/616, d93170b1 sắp bị prune) — T7 ghi đối chiếu,
  không đếm lại.
- **Spawn đợt 296 = 13** (sid 3383–3395, parent worker 7221accc;
  tất cả @1797204996 = sched +45 s; kiểm ~23:37Z, spawn sau đó
  thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-296-T7-* = 0 tự báo.** Xem §5.
- **Boot hiện tại (btime 23:35:08Z) CÒN SỐNG lúc T7 nộp.**

## §2. Xác nhận CA #133 (run 295) — khớp §14.2 (h)-295 từng số

- **#133 run 295** rid `86df5424-f4df-457f-918a-9a67de8cf5c9`;
  sched 1797194151 = 20:35:51Z 13/12; status **succeeded**;
  claimed-cuối 1797201611 = 22:40:11Z; finished 1797201616 =
  22:40:16Z; **cf-final = 5 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] →
  (c2) 32 → 33); cf không-viết-lại theo định nghĩa parent =
  finished − sched = 7.465 s (≥ 60 → NHẠY); timeout false;
  0 event ±2 s quanh claimed-cuối (kiểm trực tiếp: 5 event của
  run — dispatched eid 15517 @20:35:51.061Z "scheduled",
  requeued_after_restart eid 15533 @22:10:40.051Z "daemon startup
  recovery", dispatched eid 15534 @22:10:40.847Z,
  reattached_after_restart eid 15535 @22:10:40.968Z, succeeded
  eid 15539 @22:40:16.819Z = finished +0,819 s; không event nào
  trong cửa [1797201609, 1797201613] → F-218 cộng; ba event
  22:10:40Z khớp reboot #117 giữa đợt ở §14.2 (b)-295); hist
  `2322a61a-e726-469f-a0c4-5ccc4ba14f20` (created = sched,
  updated = claimed-cuối, root/shutdown) ≠ worker
  `cc0a6aa4-e6fd-44eb-96ed-645da40dd7b3` (created = claimed-cuối,
  updated = finished, root/shutdown) → worker đổi muộn cộng;
  terminal signal `notify_main_agent` @1797201616 (= finished),
  producer = worker cc0a6aa4.
- **Chuỗi cộng dồn kiểm lại:** nhạy 45→46 (#133); SUCCEEDED
  13→14 (#133 SUCCEEDED); F-218 85→86; (c2) 32→33 (cf 5 ∈
  [5,9]); worker đổi muộn 44→45; họ CA GIỮ đóng băng 57 (caveat
  họ ở T7-282 §4 vẫn để parent, parent giữ 57 ở §14.2 (h)-295).
  Khớp từng số với §14.2 (h)-295 — 0 lệch.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched sau run 295: chỉ run 296 2821d419 (1797204951,
  đang chạy). Query sched >= 1797183351 = đúng 3 hàng.
  (q)-295 giao "T7-296: phán CA #134 (run 296)"; run chưa kết
  thúc lúc nộp nên T7 ghi hồ sơ #134 chưa phán FINAL, đồng thời
  xác nhận #133 đã FINAL ở §14.2 (h)-295 — parent/T7-297 phán
  #134 khi kết thúc. Gán số ĐÚNG, xác minh từ DB không tin brief
  suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-295 cho
  #101–#133; mọi run cron theo sched đều là case CA.

  | | Phương án A (xác nhận T7-296) |
  |---|---|
  | #133 | run 295 SUCCEEDED cf 5 — KHÔNG TÍNH (NHẠY) — FINAL §14.2 (h)-295 |
  | #134 | run 296 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 46 |
  | SUCCEEDED | 14 |
  | F-218 | 86 |
  | (c2) | 33 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 45 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 45 đã xác nhận ở §2 (#133 hist created =
  sched, worker created = claimed-cuối, khác nhau,
  root/shutdown). Run 296: hist NULL lúc đang chạy; worker hiện
  tại created = claimed (= sched). Nếu khi kết thúc worker
  ≠ hist và worker created = claimed-cuối → chuỗi thành 46;
  parent quyết. Giới hạn đứng: không bảng audit, không suy diễn
  cơ chế.
- (m) boot #298/#299-khả-năng thuộc T2-296 theo (q)-295. Run 296
  dispatched tươi trên boot hiện tại @23:35:51.043Z (eid 15546),
  không requeue tới lúc nộp; boot hiện tại còn sống nên chưa
  FINAL-eligible. T7 chỉ đo, không phán.
- **Boot hiện tại: btime 1797204908 = 23:35:08Z 13/12, boot_id
  `1e9f2640-91b8-4579-b140-72df87a49d6c`, kernel
  7.0.0-56-generic** (boot_id + btime + uptime -s kiểm ~23:36Z).
  Boot mở 43 s trước sched run 296. Boot trước theo §14.2 (b)-295
  là #298 (btime 22:09:39Z 13/12) — nếu chuyển thẳng thì #298
  sống 5.129 s, boot hiện tại là khả năng #299/reboot #118;
  đánh số chính thức thuộc T01/T2/parent. Boot còn sống lúc nộp;
  0 reboot trong đợt tới lúc nộp.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (32 đường: repo-1 + hidden_files + /tmp +
  repo-1/hidden_files + hidden_files/round296-t4 +
  hidden_files/round296-p3 + hidden_files/round295-t4 +
  hidden_files/round295-p3, mỗi nơi DECODE-ACTIVE + W1-ACTIVE +
  DECODE-MEASURING + W1-MEASURING) — kiểm vắng mặt ~23:36Z và
  trong cùng lệnh ghi ở mọi lần ghi của T7-296 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` cho từng marker (không phải in
  cảnh báo rồi ghi tiếp; bài học đợt 289: gate chỉ kiểm /tmp là
  lỗ hổng chung):
  - Gate #1: cùng exec mkdir kit + ghi appendix296.py + chạy
    appendix (21 check, 0 FAIL) 23:37:27Z — CLEAR 32/32.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 32/32 (thời điểm ở
    báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths, sau lần sửa LIMITS
    cuối (mtime ở báo cáo cuối).
  T7-296 KHÔNG chạy waiter (tránh log daemon-append trong cửa
  như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-296 không khởi process
  nền/redirect stdout nào còn sống; mọi lệnh chạy tiền cảnh và
  kết thúc trong cùng exec (bài học (p)(8)-293: lane phải tự khai
  mọi process redirect stdout còn sống khi marker lên — ở đây
  không có process nào như vậy).
- Sổ ghi T7-296: hidden_files/round296-t7/appendix296.py (sau
  gate #1 CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round296-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-296-T7-* =
  0.** Cửa mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL.
  T7 không tự ghi chuỗi 0-vi-phạm.

## §6. Tripwire (a) đếm #24 + prune

- **Tripwire (a) đếm #24 (~23:36Z, muse.db trực tiếp, đúng 1
  COUNT hợp lệ): claimed = finished = 0 hàng** toàn bảng job
  vcut-build-loop (57 hàng; oldest sched 1796600151 = 23:35:51Z
  06/12, newest 1797204951 = run 296), COUNT với
  `FILTER (WHERE worker_claimed_at_utc = finished_at_utc)` = 0.
  Đợt 273 đếm #1 = 0, 274 #2 = 0, 275 #3 = 0, 276 #4 = 0,
  277 #5 = 0, 278 #6 = 0, 279 #7 = 0, 280 #8 = 0, 281 #9 = 0,
  282 #10 = 0, 283 #11 = 0, 284 #12 = 0, 285 #13 = 0, 286
  #14 = 0, 287 #15 = 0, 288 #16 = 0, 289 #17 = 0, 290 #18 = 0,
  291 #19 = 0, 292 #20 = 0, 293 #21 = 0, 294 #22 = 0, 295
  #23 = 0, đợt này #24 = 0. Lane backfill ĐÓNG; phantom GIỮ 3
  chỉ xu hướng (không đếm lại, không đọc trio).
- **Prune:** tổng GIỮ 57 dù +run 296, oldest sched
  1796589351 → 1796600151 (+10.800) — 1 hàng bị prune kể từ lần
  đọc T7-295. Sub-60 W296 thuộc T1-296 ((q)-295: W295 FINAL
  53/616) — T7 ghi đối chiếu, không đếm lại.

## §7. Nguồn + bàn giao

- Aggregate 295 §14.2 bản parent (55.040 B): neo chuỗi nhạy
  46 / SUCCEEDED 14 / F-218 86 / (c2) 33 / worker 45 / họ 57 /
  tripwire #23 = 0 / (q) parent-295 = 123 — T7-296 xác nhận
  khớp từng số bằng muse.db tươi, 0 lệch.
- T7-295 LIMITS: hồ sơ #133 chưa phán lúc đó + tripwire #23 —
  nay #133 đã FINAL ở §14.2 (h)-295 và được T7-296 xác nhận độc
  lập ở §2.
- **Bàn giao đợt 297:** T7-297/parent phán CA #134 (run 296,
  rid `2821d419-7545-4b02-ae26-2189b006dea5`, sched 1797204951)
  khi kết thúc theo phương án A + tripwire (a) đếm #25 + theo
  dõi chuỗi (nhạy 46, SUCCEEDED 14, F-218 86, (c2) 33, worker
  45, họ 57).
- Kit: hidden_files/round296-t7/appendix296.py. Nộp 3 cờ: LIMITS
  này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2 lần) +
  paths-loop/phase9-round296-t7.txt (NUL-delimited, trailing NUL,
  chỉ text: LIMITS + .done). KHÔNG PUSH.
