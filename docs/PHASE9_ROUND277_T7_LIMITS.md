# PHASE9 ROUND 277 — T7 LIMITS (CA #115 = RUN 277 CHƯA PHÁN — ĐANG CHẠY + CA #114 KIỂM LẠI KHỚP PARENT cf 6 s + TRIPWIRE (a) ĐẾM #5 = 0 + SUB-60 W277 TẠM 48/588)

Đợt 277 mở 14:35:51Z 11/12/2026 (21:35:51 +07); FREEZE ~16:35:51Z; hạn cứng
17:35:51Z. Boot hiện tại: btime 1796999699 = 14:34:59Z, boot_id
`04d6cb04-1ded-4095-b59a-3db2c07b84c9`, kernel 7.0.0-56-generic — T7 xác minh
trực tiếp uptime -s + /proc/sys/kernel/random/boot_id + /proc/stat btime lúc
14:36:45Z và 14:37:36Z, KHÔNG ĐỔI tới lúc nộp. Đây là boot mới sau #264
(btime 13:10:24Z theo aggregate 276 §14.2 (b)) — reboot giữa hai đợt, 52 s
trước sched run 277; đánh số boot/reboot chính thức thuộc T01-277/T2-277,
T7 chỉ ghi số đo (nếu đếm tiếp: #265 / reboot #84, #264 sống 5.075 s).
Nguồn: muse.db đọc tươi ~14:37Z 11/12/2026 (scheduler.job_runs /
scheduler.events / scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md) + kiểm trực tiếp trên đĩa
(boot, marker) + docs/PHASE9_ROUND276_T7_LIMITS.md + aggregate 276 §14.2
(h)(q) bản parent (agg 47.614 B / `fea28d53`; (h): CA #114 KHÔNG TÍNH
cf-final 6 s NHẠY, nhạy 26→27, SUCCEEDED 9→10, F-218 66→67, (c2) 17→18,
worker đổi muộn 25→26, họ CA GIỮ đóng băng 57, tripwire đếm #4 = 0,
W276 FINAL 48/588; (q): parent-276 = 85, giao T7-277 phán CA #115
(run 277) + theo dõi phương án A + tripwire (a) 1 COUNT mỗi lần đọc CA)
+ tự kiểm `hidden_files/round277-t7/appendix277.py` (17 check, 0 FAIL).
Phạm vi brief T7-277: (1) CA #115 — run 277 ĐANG CHẠY nên T7 KHÔNG phán
cf-final trong file này (parent/T7-278 phán khi run kết thúc, cùng mẫu
#111–#114); ghi hồ sơ TẠM + theo dõi phương án A; (2) kiểm lại CA #114
khớp parent (h)-276; (3) tripwire backfill (a) đếm #5 — 1 COUNT
claimed = finished (neo đếm #4 = 0 đợt 276, phantom GIỮ 3); (4) sub-60
W277 TẠM (neo W276 FINAL 48/588; T1-277 chưa nộp lúc T7 đọc — không có
file đối chiếu, ghi rõ giới hạn).

## §1. Verdict — CA #115 CHƯA PHÁN (ĐANG CHẠY); CA #114 KHỚP PARENT; TRIPWIRE (a) #5 = 0

- **CA #115 — RUN 277 (385dba0e) CHƯA PHÁN (RUN ĐANG CHẠY; cf-final CHƯA
  TỒN TẠI).** rid `385dba0e-e917-4b44-9b8f-612a69dea656`; sched 1796999751 =
  **14:35:51Z 11/12**; status **running**; finished NULL; claimed = started =
  sched (chưa viết lại); hist NULL; worker
  `827885ef-fd18-4b38-81a2-17dc5a064bc4` (created 1796999751 = sched, kind
  root, depth 0, parent NULL, status running lúc T7 đọc). T7 KHÔNG dùng
  cf-chưa-final suy đoán verdict, KHÔNG bịa cf. Parent/T7-278 phán khi run
  kết thúc. Số **#115 theo đếm cơ học phương án A**: query sched >=
  1796988951 trả ĐÚNG 2 hàng (run 276, run 277) — không run trung gian.
- **CA #114 — RUN 276 (a8fcddf4) KIỂM LẠI KHỚP PARENT (h)-276 TỪNG SỐ,
  KHÔNG PHÁN LẠI.** SUCCEEDED, cf-final **6 s** < 60 → KHÔNG TÍNH; cf
  không-viết-lại **9.697 s** ≥ 60 → NHẠY; (c2) cf 6 ∈ [5,9] → (c2) 17→18;
  worker đổi muộn 25→26; **F-218 case #67 = run 276** (0 event ±2 s quanh
  claimed-cuối, T7 kiểm trực tiếp) → F-218 66→67. Xem §3.
- **Chuỗi sau parent phán #114 (T7 kiểm lại số học):** nhạy **27**;
  SUCCEEDED **10**; F-218 **67**; (c2) **18**; worker đổi muộn **26**; họ CA
  **GIỮ 57** (đóng băng). #115 chưa cộng vào chuỗi nào.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #5: `claimed = finished` = 0 hàng**
  toàn bảng job vcut-build-loop (tổng 56 hàng; oldest sched 1796394951,
  newest 1796999751 = run 277). Lane backfill vẫn ĐÓNG — chỉ đếm, không đọc
  trio/phantom (phantom GIỮ 3 chỉ xu hướng). Xem §9.
- **SUB-60 W277 TẠM = 48 run / tổng cf 588** (đo trực tiếp: 43 succeeded
  (517) + 4 timeout (62) + 1 failed (9) = 48/588). Bằng đúng W276 FINAL
  48/588: run 277 đang chạy chưa vào danh sách, không thành viên sub-60
  nào bị prune. Công thức chốt: cf-final Z của run 277 < 60 → W277 =
  49/(588+Z); Z ≥ 60 → 48/588; trừ prune thêm nếu có. §9.
- **Spawn đợt 277 = 14** (sid 3092–3105, parent worker 827885ef, tất cả
  created 1796999800 = 14:36:40Z = sched +49 s; T7-277 là sid 3100; kiểm
  ~14:37Z, spawn sau đó thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-277-T7-* = 0 tự báo.** Xem §8.
- **Boot hiện tại (btime 14:34:59Z) CÒN SỐNG lúc T7 nộp** — không reboot
  mới trong đợt tới lúc nộp.

## §2. Run 277 (385dba0e) — ĐANG CHẠY; CA #115 CHƯA PHÁN

- rid `385dba0e-e917-4b44-9b8f-612a69dea656`; sched 1796999751 =
  14:35:51Z 11/12; status running; attempt 1; `worker_execution_timed_out`
  false; worker `827885ef-fd18-4b38-81a2-17dc5a064bc4` (created = sched,
  kind root, running); worker_history_agent_id NULL; error_text NULL;
  result_summary rỗng (length 0).
- claimed = started = sched (dispatch đúng giờ trên boot hiện tại, chưa
  viết lại — chưa reboot nào trong đợt 277 tới lúc đọc).
- Events: 1 event — dispatched eid 14992 @14:35:51.131Z (detail
  "scheduled") = sched +0,131 s. Terminal signal: chưa có (query 2 run chỉ
  trả signal của run 276).
- Spawn: worker 827885ef spawn 14 lần, sid 3092–3105, tất cả @1796999800
  (14:36:40Z); T7-277 là sid 3100 (child debc130c). Caveat spawn sau
  ~14:37Z: T10/parent.
- **Theo dõi phương án A:** #115 là run cron tiếp theo theo sched sau #114,
  không run trung gian — đánh số cơ học đứng. Khi run kết thúc,
  parent/T7-278 đo cf-final, cf không-viết-lại, (c2) [5,9], worker đổi
  muộn (hist khi kết thúc), F-218 (0 event ±2 s quanh claimed-cuối) rồi mới
  cộng chuỗi.

## §3. CA #114 — KIỂM LẠI KHỚP PARENT (h)-276, KHÔNG PHÁN LẠI

- Run a8fcddf4: rid `a8fcddf4-152e-4ce0-bd6f-6d41286e4730`; sched 1796988951
  = 11:35:51Z; status succeeded; attempt 1; timed_out false; error NULL.
  claimed-cuối 1796998642 = **14:17:22Z**; finished 1796998648 =
  **14:17:28Z**; **cf-final = 6 s** < 60 → KHÔNG TÍNH — khớp parent.
  cf không-viết-lại = 1796998648 − 1796988951 = **9.697 s** ≥ 60 → NHẠY —
  khớp parent. (c2): 6 ∈ [5,9] → 17→18 — khớp parent.
  started_at_utc nay 1796994678 = 13:11:18Z (requeue sau reboot #83, btime
  #264 13:10:24Z — started = btime + 54 s).
- worker `e4283dd1-9492-4aa9-88b9-056ddc5f135a` (created 1796998642 =
  claimed-cuối, root, shutdown); hist `9e25365c-86d2-4874-aac8-d4e2961c6848`
  (created 1796988951 = sched, root, shutdown) — worker đổi muộn #114,
  chuỗi 25→26 khớp parent.
- Events run 276 (5): dispatched eid 14963 @11:35:51.022Z;
  requeued_after_restart eid 14978 @13:11:18.682Z ("daemon startup
  recovery"); dispatched eid 14979 @13:11:18.857Z; reattached_after_restart
  eid 14980 @13:11:18.924Z ("execute turn already complete (model-output
  evidence)"); succeeded eid 14990 @14:17:28.804Z = finished +0,804 s.
  1 requeue duy nhất.
- Terminal signal: created_at_utc 1796998648 = finished; producer worker
  e4283dd1; signal_type notify_main_agent.
- **0 event ±2 s quanh claimed-cuối** (query epoch [1796998640, 1796998644]
  = 0 hàng, kiểm trực tiếp) → F-218 case #67 = run 276; F-218 66→67 khớp
  parent. Event gần nhất sau claimed: succeeded eid 14990 (+6,804 s, ngoài
  cửa).

## §4. Đánh số CA — phương án A (cơ học) đứng; không run trung gian

- Thứ tự sched sau run 276: chỉ run 277 385dba0e (1796999751, đang chạy).
  Query sched >= 1796988951 = đúng 2 hàng. (q)-276 giao "T7-277 phán CA
  #115 (run 277)" — gán ĐÚNG, T7 xác minh từ DB không tin brief suông.
- Tiền lệ phương án A parent đã chọn liên tục (h)-269…(h)-276 cho
  #101–#114; mọi run cron theo sched đều là case CA.

  | | Phương án A (đã chọn) |
  |---|---|
  | #115 | run 277 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 27 (sau #114; #115 chưa cộng) |
  | SUCCEEDED | 10 |
  | F-218 | 67 |
  | (c2) | 18 |
  | Họ CA | GIỮ 57 (đóng băng; T7 không tự mở băng) |
  | Worker đổi muộn | 26 |

## §5. Worker đổi muộn — chuỗi 26 (parent đã phán tới #114) + run 277 theo dõi

- #114 kiểm trực tiếp đợt này: hist 9e25365c (created = sched), worker
  e4283dd1 (created = claimed-cuối), khác nhau, cả hai root/shutdown — nối
  chuỗi 25→26 khớp parent. Bảng các case trước ở T7-276 §5 trở về trước
  (parent đã phán từng đợt); T7-277 không đọc lại từng agent cũ, ghi rõ
  giới hạn.
- Run 277: hist NULL lúc đang chạy (cùng mẫu mọi run trước: hist điền khi
  kết thúc); worker hiện tại created = sched. Nếu khi kết thúc worker ≠
  hist và worker created = claimed-cuối → chuỗi thành 27; parent quyết.
- Giới hạn đứng: không bảng audit, không suy diễn cơ chế/nguyên nhân đổi
  worker ngoài bằng chứng created_at.

## §6. (m) — ghi nhận, T7 không phán

- (m) #263 FINAL + boot hiện tại thuộc T2-277 theo (q)-276. Run 277
  dispatched tươi trên boot hiện tại @14:35:51.131Z, không requeue tới lúc
  nộp; boot hiện tại còn sống nên chưa FINAL-eligible. T7 chỉ đo, không
  phán.

## §7. Boot hiện tại — xác minh trực tiếp (0 reboot trong đợt tới lúc nộp)

- **Boot hiện tại: btime 1796999699 = 14:34:59Z 11/12, boot_id
  `04d6cb04-1ded-4095-b59a-3db2c07b84c9`, kernel 7.0.0-56-generic**
  (boot_id + btime + uptime -s kiểm 14:36:45Z và 14:37:36Z, không đổi).
  Boot này mở 52 s trước sched run 277; boot trước #264 (btime 13:10:24Z,
  aggregate 276 §14.2 (b)) sống 5.075 s nếu btime hiện tại là mốc chết của
  nó. Đánh số chính thức (#265/reboot #84 nếu đếm tiếp) thuộc
  T01-277/T2-277. Boot còn sống lúc nộp.

## §8. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm 8 đường dẫn (repo-1/, hidden_files/, round277-t4/,
  round277-p3/ × DECODE-MEASURING/W1-ACTIVE):
  - Gate #1 14:36:59Z: CLEAR (8/8 absent) — trước mọi ghi của T7.
  - Gate #2 14:37:39Z: CLEAR — trong cùng exec có `|| exit 1` thật sự
    (không phải in cảnh báo) ngay trước mkdir kit + ghi check-gate277.sh.
  - Gate #3 14:37:44Z: CLEAR (check-gate277.sh, exit 1 nếu BLOCKED) —
    trước appendix277.py (17 check, 0 FAIL). T7-277 KHÔNG chạy waiter
    (tránh log daemon-append trong cửa như caveat 271/272/275/276).
  - Gate #4 14:37:54Z: CLEAR — ngay trước lệnh ghi LIMITS này.
  - Gate cuối: check-gate277.sh `|| exit 1` trong cùng exec tạo .done +
    paths, sau lần sửa LIMITS cuối (mtime ở báo cáo cuối).
- Sổ ghi T7-277: hidden_files/round277-t7/ (check-gate277.sh +
  appendix277.py, ~14:37Z sau gate CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round277-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-277-T7-* = 0.** Cửa
  mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL. T7 không tự ghi
  chuỗi 0-vi-phạm.

## §9. Tripwire (a) đếm #5 + sub-60 W277 TẠM

- **Tripwire (a) đếm #5 (~14:37Z, muse.db trực tiếp): claimed = finished =
  0 hàng** toàn bảng job vcut-build-loop (56 hàng; oldest sched 1796394951
  = 04/12 14:35:51Z, newest 1796999751 = run 277). Đợt 273 đếm #1 = 0, đợt
  274 #2 = 0, đợt 275 #3 = 0, đợt 276 #4 = 0, đợt này #5 = 0. Lane
  backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng (không đếm lại).
- **Sub-60 W277 TẠM = 48/588** (query trực tiếp: 48 hàng cf ∈ [0,60),
  SUM = 588; breakdown 43 succeeded (517) + 4 timeout (62) + 1 failed (9)
  = 48/588). Bằng đúng W276 FINAL 48/588 (parent (h)-276): W276 TẠM
  47/582 + run 276 cf 6 = 48/588, và không thành viên sub-60 nào bị prune
  sau đó. Tổng hàng 55 → 56 (+run 277, 0 hàng bị prune: oldest sched giữ
  nguyên 1796394951). Query sub-60 không lọc status (định nghĩa đứng
  T1-262 §3). T1-277 chưa nộp lúc T7 đọc nên chưa có xác nhận độc lập —
  T10/parent đối chiếu khi T1 nộp.
- **W277 chưa chốt:** run 277 đang chạy; cf-final Z < 60 → 49/(588+Z);
  Z ≥ 60 → 48/588; trừ prune thêm. Parent cộng Z lúc đóng (mẫu (h)-276).

## §10. Nguồn + bàn giao

- Aggregate 276 §14.2 (h)(q) bản parent (47.614 B / `fea28d53`, ĐỢT KHÔNG
  SẠCH): neo chuỗi nhạy 27 / SUCCEEDED 10 / F-218 67 / (c2) 18 / worker 26
  / họ 57 / W276 FINAL 48/588 / tripwire #4 = 0 / (q) parent-276 = 85.
- T7-276 LIMITS: hồ sơ #114 chưa phán + W276 TẠM 47/582 + tripwire #4 —
  T7-277 kiểm lại #114 khớp parent từng số (§3).
- **Bàn giao đợt 278:** T7-278/parent phán CA #115 (run 277) khi kết thúc
  theo phương án A + tripwire (a) đếm #6 + sub-60 W278 (W277 chốt theo §9)
  + theo dõi chuỗi (nhạy 27, SUCCEEDED 10, F-218 67, (c2) 18, worker 26).
- Kit: hidden_files/round277-t7/ (check-gate277.sh + appendix277.py).
  Nộp 3 cờ: LIMITS này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2 lần)
  + paths-loop/phase9-round277-t7.txt (NUL-delimited, trailing NUL, chỉ
  text: LIMITS + .done).
