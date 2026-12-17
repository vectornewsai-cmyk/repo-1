# PHASE9 ROUND 281 — T7 LIMITS (CA #119 = RUN 281 CHƯA PHÁN FINAL — ĐANG CHẠY, claimed = sched + CA #118 KIỂM LẠI KHỚP PARENT cf 5 s + TRIPWIRE (a) ĐẾM #9 = 0)

Đợt 281 mở 02:35:51Z 12/12/2026 (09:35:51 +07); FREEZE ~04:35:51Z;
hạn cứng 05:35:51Z. Boot hiện tại: btime 1797042906 = 02:35:06Z,
boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f`, kernel
7.0.0-56-generic — T7 xác minh trực tiếp uptime -s + boot_id +
/proc/stat btime lúc ~02:37Z, KHÔNG ĐỔI tới lúc nộp. Đây là boot mới
sau #272 (btime 00:51:41Z theo aggregate 280 §14.2 (b), parent kiểm
còn sống lúc đóng 280) — reboot giữa hai đợt, 45 s trước sched run
281; #272 sống 6.205 s nếu btime hiện tại là mốc chết của nó. Đánh số
boot/reboot chính thức thuộc T01-281/T2-281, T7 chỉ ghi số đo (nếu đếm
tiếp: #273 / reboot #92).
Nguồn: muse.db đọc tươi ~02:36–02:37Z 12/12/2026 (scheduler.job_runs /
scheduler.events / scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) + kiểm trực
tiếp trên đĩa (boot, marker) + docs/PHASE9_ROUND280_T7_LIMITS.md +
aggregate 280 §14.2 (h)(q) bản parent (agg 47.391 B / `b9d99d1a`;
(h): CA #118 KHÔNG TÍNH cf-final 5 s NHẠY, nhạy 30→31, SUCCEEDED
13→14, F-218 70→71, (c2) 21→22, worker đổi muộn 29→30, họ CA GIỮ đóng
băng 57, tripwire đếm #8 = 0, W280 FINAL 52/612; (q): parent-280 = 93,
giao T7-281 phán CA #119 (run 281) + tripwire (a) 1 COUNT) + T1-281
LIMITS (W281 TẠM 51/604, c2d2b185 đã prune — đối chiếu §9) + tự kiểm
`hidden_files/round281-t7/appendix281.py` (12 check, 0 FAIL).
Phạm vi brief T7-281: (1) CA #119 — run 281 ĐANG CHẠY nên T7 KHÔNG
phán cf-final trong file này (parent/T7-282 phán khi run kết thúc,
cùng mẫu #111–#118); ghi hồ sơ TẠM sched/claimed + theo dõi phương
án A; (2) kiểm lại CA #118 khớp parent (h)-280; (3) tripwire backfill
(a) đếm #9 — đúng 1 COUNT claimed = finished (neo đếm #8 = 0 đợt 280,
lane backfill ĐÃ ĐÓNG, phantom GIỮ 3 chỉ xu hướng); (4) spawn đợt 281.
Sub-60 W281 thuộc T1-281 theo (q)-280 — T7 không đếm lại, chỉ đối
chiếu prune từ chính query tripwire (§9).

## §1. Verdict — CA #119 CHƯA PHÁN FINAL (ĐANG CHẠY); CA #118 KHỚP PARENT; TRIPWIRE (a) #9 = 0

- **CA #119 — RUN 281 (8c0d9544) CHƯA PHÁN FINAL (RUN ĐANG CHẠY;
  cf-final CHƯA TỒN TẠI).** rid `8c0d9544-850e-4108-9ac1-2d4a09c3738f`;
  sched 1797042951 = **02:35:51Z 12/12**; status **running**; finished
  NULL; **claimed = started = sched = 1797042951** (dispatch đúng giờ
  trên boot hiện tại, chưa viết lại); hist NULL; worker
  `69df74f9-a32a-44f1-804a-71725bf79b23` (created 1797042951 = sched,
  kind root, depth 0, parent NULL, status running lúc T7 đọc). T7
  KHÔNG dùng cf-chưa-final suy đoán verdict, KHÔNG bịa cf.
  Parent/T7-282 phán khi run kết thúc. Số **#119 theo đếm cơ học
  phương án A**: query job vcut-build-loop sched >= 1797032151 trả
  ĐÚNG 2 hàng (run 280, run 281), cách nhau đúng 10.800 s — không run
  trung gian.
- **CA #118 — RUN 280 (51027edb) KIỂM LẠI KHỚP PARENT (h)-280 TỪNG SỐ,
  KHÔNG PHÁN LẠI.** SUCCEEDED, cf-final **5 s** < 60 → KHÔNG TÍNH; cf
  không-viết-lại **6.584 s** ≥ 60 → NHẠY; (c2) cf 5 ∈ [5,9] → (c2)
  21→22; worker đổi muộn 29→30; **F-218 case #71 = run 280** (0 event
  ±2 s quanh claimed-cuối, T7 kiểm trực tiếp) → F-218 70→71. Xem §3.
- **Chuỗi sau parent phán #118 (T7 kiểm lại số học):** nhạy **31**;
  SUCCEEDED **14**; F-218 **71**; (c2) **22**; worker đổi muộn **30**;
  họ CA **GIỮ 57** (đóng băng). #119 chưa cộng vào chuỗi nào.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #9: `claimed = finished` = 0 hàng**
  toàn bảng job vcut-build-loop (tổng 57 hàng; oldest sched
  1796438151, newest 1797042951 = run 281). Lane backfill vẫn ĐÓNG —
  chỉ đếm bằng đúng 1 COUNT, không đọc trio/phantom (phantom GIỮ 3
  chỉ xu hướng). Xem §9.
- **Prune giữa hai đợt (từ chính query tripwire):** tổng hàng GIỮ 57
  dù +run 281, oldest sched 1796427351 → 1796438151 (+10.800) — đúng
  1 hàng cũ nhất bị prune. Khớp T1-281: c2d2b185 (cf 8) đã prune,
  W281 TẠM 51/604 (T1 owner; T7 không đếm lại sub-60). Xem §9.
- **Spawn đợt 281 = 14** (sid 3152–3165, parent worker 69df74f9; 7
  spawn @1797042982 = 02:36:22Z = sched +31 s, 7 spawn @1797042995 =
  02:36:35Z = sched +44 s; kiểm ~02:37Z, spawn sau đó thuộc
  T10/parent). sid 3151 thuộc parent khác (e033d2dd, @1797038742) —
  không phải spawn đợt 281 bị thiếu.
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-281-T7-* = 0 tự báo.** Xem §8.
- **Boot hiện tại (btime 02:35:06Z) CÒN SỐNG lúc T7 nộp** — không
  reboot mới trong đợt tới lúc nộp.

## §2. Run 281 (8c0d9544) — ĐANG CHẠY; CA #119 CHƯA PHÁN FINAL

- rid `8c0d9544-850e-4108-9ac1-2d4a09c3738f`; sched 1797042951 =
  02:35:51Z 12/12; status running; attempt 1;
  `worker_execution_timed_out` false; worker
  `69df74f9-a32a-44f1-804a-71725bf79b23` (created = sched, kind root,
  running); worker_history_agent_id NULL; error_text NULL;
  result_summary rỗng (length 0).
- claimed = started = sched = 1797042951 (dispatch đúng giờ trên boot
  hiện tại btime 02:35:06Z, chưa viết lại — chưa reboot nào trong đợt
  281 tới lúc đọc).
- Events: 1 event — dispatched eid 15103 @02:35:51.031Z (detail
  "scheduled") = sched +0,031 s. Terminal signal: chưa có (query 2 run
  chỉ trả signal của run 280).
- Spawn: worker 69df74f9 spawn 14 lần, sid 3152–3165 (@sched +31 s ×7,
  +44 s ×7). Caveat spawn sau ~02:37Z: T10/parent.
- **Theo dõi phương án A:** #119 là run cron tiếp theo theo sched sau
  #118, không run trung gian — đánh số cơ học đứng. Khi run kết thúc,
  parent/T7-282 đo cf-final, cf không-viết-lại, (c2) [5,9], worker đổi
  muộn (hist khi kết thúc), F-218 (0 event ±2 s quanh claimed-cuối)
  rồi mới cộng chuỗi.

## §3. CA #118 — KIỂM LẠI KHỚP PARENT (h)-280, KHÔNG PHÁN LẠI

- Run 51027edb: rid `51027edb-8834-40f6-b2eb-2624f3bdd0a2`; sched
  1797032151 = 23:35:51Z 11/12; status succeeded; attempt 1; timed_out
  false; error NULL; result_summary length 1214. claimed-cuối
  1797038730 = **01:25:30Z**; finished 1797038735 = **01:25:35Z**;
  **cf-final = 5 s** < 60 → KHÔNG TÍNH — khớp parent. cf
  không-viết-lại = 1797038735 − 1797032151 = **6.584 s** ≥ 60 → NHẠY
  — khớp parent. (c2): 5 ∈ [5,9] → 21→22 — khớp parent. started_at_utc
  nay 1797036755 = 00:52:35Z (requeue sau reboot #91, btime #272
  00:51:41Z — started = btime + 54 s).
- worker `44aafb4b-53d0-44df-9d9b-1c5f0e6c7eef` (created 1797038730 =
  claimed-cuối, root, shutdown); hist
  `75f2bc5b-a02b-42bb-8e6b-76a5e2095755` (created 1797032151 = sched,
  root, shutdown) — worker đổi muộn #118, chuỗi 29→30 khớp parent.
- Events run 280 (5): dispatched eid 15082 @23:35:51.045Z;
  requeued_after_restart eid 15092 @00:52:35.897Z ("daemon startup
  recovery"); dispatched eid 15093 @00:52:35.993Z;
  reattached_after_restart eid 15094 @00:52:36.056Z ("execute turn
  already complete (model-output evidence)"); succeeded eid 15098
  @01:25:35.649Z = finished +0,649 s. 1 requeue duy nhất.
- Terminal signal: created_at_utc 1797038735 = 01:25:35Z = finished;
  producer worker 44aafb4b; signal_type notify_main_agent. (Khác mẫu
  #117: signal = finished − 1 s; parent (h)-280 không nêu điểm này —
  T7 ghi số đo, không suy diễn.)
- **0 event ±2 s quanh claimed-cuối** (query epoch [1797038728,
  1797038732] = 0 hàng, kiểm trực tiếp) → F-218 case #71 = run 280;
  F-218 70→71 khớp parent. Event gần nhất sau claimed: succeeded eid
  15098 (+5,649 s, ngoài cửa).

## §4. Đánh số CA — phương án A (cơ học) đứng; không run trung gian

- Thứ tự sched sau run 280: chỉ run 281 8c0d9544 (1797042951, đang
  chạy). Query job vcut-build-loop sched >= 1797032151 = đúng 2 hàng.
  (q)-280 giao "T7-281 phán CA #119 (run 281)" — gán ĐÚNG, T7 xác minh
  từ DB không tin brief suông.
- Tiền lệ phương án A parent đã chọn liên tục (h)-269…(h)-280 cho
  #101–#118; mọi run cron theo sched đều là case CA.

  | | Phương án A (đã chọn) |
  |---|---|
  | #119 | run 281 — CHƯA PHÁN FINAL (đang chạy) |
  | Nhạy | 31 (sau #118; #119 chưa cộng) |
  | SUCCEEDED | 14 |
  | F-218 | 71 |
  | (c2) | 22 |
  | Họ CA | GIỮ 57 (đóng băng; T7 không tự mở băng) |
  | Worker đổi muộn | 30 |

## §5. Worker đổi muộn — chuỗi 30 (parent đã phán tới #118) + run 281 theo dõi

- #118 kiểm trực tiếp đợt này: hist 75f2bc5b (created = sched), worker
  44aafb4b (created = claimed-cuối), khác nhau, cả hai root/shutdown
  — nối chuỗi 29→30 khớp parent. Bảng các case trước ở T7-280 §5 trở
  về trước (parent đã phán từng đợt); T7-281 không đọc lại từng agent
  cũ, ghi rõ giới hạn.
- Run 281: hist NULL lúc đang chạy (cùng mẫu mọi run trước: hist điền
  khi kết thúc); worker hiện tại created = sched. Nếu khi kết thúc
  worker ≠ hist và worker created = claimed-cuối → chuỗi thành 31;
  parent quyết.
- Giới hạn đứng: không bảng audit, không suy diễn cơ chế/nguyên nhân
  đổi worker ngoài bằng chứng created_at.

## §6. (m) — ghi nhận, T7 không phán

- (m) #271 FINAL + #272 + boot hiện tại thuộc T2-281 theo (q)-280.
  Run 281 dispatched tươi trên boot hiện tại @02:35:51.031Z, không
  requeue tới lúc nộp; boot hiện tại còn sống nên chưa
  FINAL-eligible. T7 chỉ đo, không phán.

## §7. Boot hiện tại — xác minh trực tiếp (0 reboot trong đợt tới lúc nộp)

- **Boot hiện tại: btime 1797042906 = 02:35:06Z 12/12, boot_id
  `af33f0dc-9e15-49fc-b835-2fa70720de9f`, kernel 7.0.0-56-generic**
  (boot_id + btime + uptime -s kiểm ~02:37Z). Boot này mở 45 s trước
  sched run 281; boot trước #272 (btime 00:51:41Z, aggregate 280
  §14.2 (b)) sống 6.205 s nếu btime hiện tại là mốc chết của nó. Đánh
  số chính thức (#273/reboot #92 nếu đếm tiếp) thuộc T01-281/T2-281.
  Boot còn sống lúc nộp.

## §8. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm 12 đường dẫn (repo-1/, hidden_files/, round281-t4/,
  round281-p3/, round280-t4/, round280-p3/ × DECODE-MEASURING/
  W1-ACTIVE):
  - Gate #1 02:37:26Z: CLEAR (12/12 absent) — trong cùng exec có
    `|| exit 1` thật sự (không phải in cảnh báo) ngay trước mkdir kit
    + ghi check-gate281.py + appendix281.py (12 check, 0 FAIL).
    T7-281 KHÔNG chạy waiter (tránh log daemon-append trong cửa như
    caveat 271/272/275/276).
  - Gate #2: CLEAR — check-gate281.py `|| exit 1` trong cùng exec ngay
    trước lệnh ghi LIMITS này (thời điểm ở báo cáo cuối).
  - Gate cuối: check-gate281.py `|| exit 1` trong cùng exec tạo .done
    + paths, sau lần sửa LIMITS cuối (mtime ở báo cáo cuối).
- Sổ ghi T7-281: hidden_files/round281-t7/ (check-gate281.py +
  appendix281.py, sau gate #1 CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round281-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-281-T7-* = 0.**
  Cửa mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL. T7 không tự
  ghi chuỗi 0-vi-phạm.

## §9. Tripwire (a) đếm #9 + prune đối chiếu T1-281

- **Tripwire (a) đếm #9 (~02:36Z, muse.db trực tiếp, đúng 1 COUNT):
  claimed = finished = 0 hàng** toàn bảng job vcut-build-loop (57
  hàng; oldest sched 1796438151, newest 1797042951 = run 281). Đợt
  273 đếm #1 = 0, 274 #2 = 0, 275 #3 = 0, 276 #4 = 0, 277 #5 = 0,
  278 #6 = 0, 279 #7 = 0, 280 #8 = 0, đợt này #9 = 0. Lane backfill
  ĐÓNG; phantom GIỮ 3 chỉ xu hướng (không đếm lại, không đọc trio).
- **Prune:** tổng 57 → 57 dù +run 281 và oldest +10.800 s — đúng 1
  hàng đầu bảng bị prune kể từ lần đọc T7-280. Khớp T1-281 (đã nộp
  trước lúc T7 viết): hàng bị prune là c2d2b185 cf 8, W281 TẠM
  51/604, công thức chốt 52/(604+Z) nếu cf-final Z của run 281 < 60,
  51/604 nếu Z ≥ 60, trừ prune thêm (cảnh báo c1d8e8b8 −1/−18 của
  T1). Sub-60 thuộc T1 — T7 ghi đối chiếu, không đếm lại.

## §10. Nguồn + bàn giao

- Aggregate 280 §14.2 (h)(q) bản parent (47.391 B / `b9d99d1a`, ĐỢT
  KHÔNG SẠCH, §14.2 trống thật khi parent đọc): neo chuỗi nhạy 31 /
  SUCCEEDED 14 / F-218 71 / (c2) 22 / worker 30 / họ 57 / W280 FINAL
  52/612 / tripwire #8 = 0 / (q) parent-280 = 93.
- T7-280 LIMITS: hồ sơ #118 chưa phán + W280 TẠM 51/607 + tripwire
  #8 — T7-281 kiểm lại #118 khớp parent từng số (§3).
- **Bàn giao đợt 282:** T7-282/parent phán CA #119 (run 281) khi kết
  thúc theo phương án A + tripwire (a) đếm #10 + theo dõi chuỗi (nhạy
  31, SUCCEEDED 14, F-218 71, (c2) 22, worker 30).
- Kit: hidden_files/round281-t7/ (check-gate281.py + appendix281.py).
  Nộp 3 cờ: LIMITS này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2
  lần) + paths-loop/phase9-round281-t7.txt (NUL-delimited, trailing
  NUL, chỉ text: LIMITS + .done).
