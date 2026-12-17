# PHASE9 ROUND 278 — T7 LIMITS (CA #116 = RUN 278 CHƯA PHÁN — ĐANG CHẠY + CA #115 KIỂM LẠI KHỚP PARENT cf 6 s + TRIPWIRE (a) ĐẾM #6 = 0 + SUB-60 W278 TẠM 49/594)

Đợt 278 mở 17:35:51Z 11/12/2026 (00:35:51 +07 12/12); FREEZE ~19:35:51Z;
hạn cứng 20:35:51Z. Boot hiện tại: btime 1797010343 = 17:32:23Z, boot_id
`e5d35a51-1acd-4b96-956c-f88ba71f604b`, kernel 7.0.0-56-generic — T7 xác minh
trực tiếp uptime -s + /proc/sys/kernel/random/boot_id + /proc/stat btime lúc
17:37:27Z, KHÔNG ĐỔI tới lúc nộp. Đây là boot mới sau #266 (btime 15:10:56Z
theo aggregate 277 §14.2 (b), parent kiểm còn sống lúc đóng 277) — reboot
giữa hai đợt, 208 s trước sched run 278; #266 sống 8.487 s nếu btime hiện
tại là mốc chết của nó. Đánh số boot/reboot chính thức thuộc T01-278/T2-278,
T7 chỉ ghi số đo (nếu đếm tiếp: #267 / reboot #86).
Nguồn: muse.db đọc tươi ~17:37Z 11/12/2026 (scheduler.job_runs /
scheduler.events / scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md) + kiểm trực tiếp trên đĩa
(boot, marker) + docs/PHASE9_ROUND277_T7_LIMITS.md + aggregate 277 §14.2
(h)(q) bản parent (agg 45.347 B / `f440b31e`; (h): CA #115 KHÔNG TÍNH
cf-final 6 s NHẠY, nhạy 27→28, SUCCEEDED 10→11, F-218 67→68, (c2) 18→19,
worker đổi muộn 26→27, họ CA GIỮ đóng băng 57, tripwire đếm #5 = 0,
W277 FINAL 49/594; (q): parent-277 = 87, giao T7-278 phán CA #116
(run 278) + tripwire (a) 1 COUNT) + tự kiểm
`hidden_files/round278-t7/appendix278.py` (19 check, 0 FAIL).
Phạm vi brief T7-278: (1) CA #116 — run 278 ĐANG CHẠY nên T7 KHÔNG phán
cf-final trong file này (parent/T7-279 phán khi run kết thúc, cùng mẫu
#111–#115); ghi hồ sơ TẠM + theo dõi phương án A; (2) kiểm lại CA #115
khớp parent (h)-277; (3) tripwire backfill (a) đếm #6 — 1 COUNT
claimed = finished (neo đếm #5 = 0 đợt 277, phantom GIỮ 3); (4) sub-60
W278 TẠM đối chiếu T1 (neo W277 FINAL 49/594; T1-278 chưa nộp lúc T7 đọc
17:37:55Z — không có file đối chiếu, ghi rõ giới hạn); (5) spawn đợt 278.

## §1. Verdict — CA #116 CHƯA PHÁN (ĐANG CHẠY); CA #115 KHỚP PARENT; TRIPWIRE (a) #6 = 0

- **CA #116 — RUN 278 (8b3e3733) CHƯA PHÁN (RUN ĐANG CHẠY; cf-final CHƯA
  TỒN TẠI).** rid `8b3e3733-9210-4474-8a52-70e0ed080ab6`; sched 1797010551 =
  **17:35:51Z 11/12**; status **running**; finished NULL; claimed = started =
  sched (chưa viết lại); hist NULL; worker
  `ecd3de3b-9dda-434c-9fc3-d00906e26470` (created 1797010551 = sched, kind
  root, depth 0, parent NULL, status running lúc T7 đọc). T7 KHÔNG dùng
  cf-chưa-final suy đoán verdict, KHÔNG bịa cf. Parent/T7-279 phán khi run
  kết thúc. Số **#116 theo đếm cơ học phương án A**: query job vcut-build-loop
  sched >= 1796999751 trả ĐÚNG 2 hàng (run 277, run 278), cách nhau đúng
  10.800 s — không run trung gian.
- **CA #115 — RUN 277 (385dba0e) KIỂM LẠI KHỚP PARENT (h)-277 TỪNG SỐ,
  KHÔNG PHÁN LẠI.** SUCCEEDED, cf-final **6 s** < 60 → KHÔNG TÍNH; cf
  không-viết-lại **7.367 s** ≥ 60 → NHẠY; (c2) cf 6 ∈ [5,9] → (c2) 18→19;
  worker đổi muộn 26→27; **F-218 case #68 = run 277** (0 event ±2 s quanh
  claimed-cuối, T7 kiểm trực tiếp) → F-218 67→68. Xem §3.
- **Chuỗi sau parent phán #115 (T7 kiểm lại số học):** nhạy **28**;
  SUCCEEDED **11**; F-218 **68**; (c2) **19**; worker đổi muộn **27**; họ CA
  **GIỮ 57** (đóng băng). #116 chưa cộng vào chuỗi nào.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #6: `claimed = finished` = 0 hàng**
  toàn bảng job vcut-build-loop (tổng 55 hàng; oldest sched 1796427351,
  newest 1797010551 = run 278). Lane backfill vẫn ĐÓNG — chỉ đếm, không đọc
  trio/phantom (phantom GIỮ 3 chỉ xu hướng). Xem §9.
- **SUB-60 W278 TẠM = 49 run / tổng cf 594** (đo trực tiếp: 44 succeeded
  (523) + 4 timeout (62) + 1 failed (9) = 49/594). Bằng đúng W277 FINAL
  49/594: run 278 đang chạy chưa vào danh sách, không thành viên sub-60
  nào bị prune (dù 2 hàng tổng bị prune, §9). Công thức chốt: cf-final Z
  của run 278 < 60 → W278 = 50/(594+Z); Z ≥ 60 → 49/594; trừ prune thêm
  nếu có. T1-278 chưa nộp lúc T7 đọc — chưa đối chiếu độc lập. §9.
- **Spawn đợt 278 = 14** (sid 3107–3120, parent worker ecd3de3b, tất cả
  created 1797010619 = 17:36:59Z = sched +68 s; T7-278 là sid 3119; kiểm
  ~17:37Z, spawn sau đó thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-278-T7-* = 0 tự báo.** Xem §8.
- **Boot hiện tại (btime 17:32:23Z) CÒN SỐNG lúc T7 nộp** — không reboot
  mới trong đợt tới lúc nộp.

## §2. Run 278 (8b3e3733) — ĐANG CHẠY; CA #116 CHƯA PHÁN

- rid `8b3e3733-9210-4474-8a52-70e0ed080ab6`; sched 1797010551 =
  17:35:51Z 11/12; status running; attempt 1; `worker_execution_timed_out`
  false; worker `ecd3de3b-9dda-434c-9fc3-d00906e26470` (created = sched,
  kind root, running); worker_history_agent_id NULL; error_text NULL;
  result_summary rỗng (length 0).
- claimed = started = sched (dispatch đúng giờ trên boot hiện tại, chưa
  viết lại — chưa reboot nào trong đợt 278 tới lúc đọc).
- Events: 1 event — dispatched eid 15013 @17:35:51.026Z (detail
  "scheduled") = sched +0,026 s. Terminal signal: chưa có (query 2 run chỉ
  trả signal của run 277).
- Spawn: worker ecd3de3b spawn 14 lần, sid 3107–3120, tất cả @1797010619
  (17:36:59Z); T7-278 là sid 3119 (child db8b75c0). Caveat spawn sau
  ~17:37Z: T10/parent.
- **Theo dõi phương án A:** #116 là run cron tiếp theo theo sched sau #115,
  không run trung gian — đánh số cơ học đứng. Khi run kết thúc,
  parent/T7-279 đo cf-final, cf không-viết-lại, (c2) [5,9], worker đổi
  muộn (hist khi kết thúc), F-218 (0 event ±2 s quanh claimed-cuối) rồi mới
  cộng chuỗi.

## §3. CA #115 — KIỂM LẠI KHỚP PARENT (h)-277, KHÔNG PHÁN LẠI

- Run 385dba0e: rid `385dba0e-e917-4b44-9b8f-612a69dea656`; sched 1796999751
  = 14:35:51Z; status succeeded; attempt 1; timed_out false; error NULL.
  claimed-cuối 1797007112 = **16:38:32Z**; finished 1797007118 =
  **16:38:38Z**; **cf-final = 6 s** < 60 → KHÔNG TÍNH — khớp parent.
  cf không-viết-lại = 1797007118 − 1796999751 = **7.367 s** ≥ 60 → NHẠY —
  khớp parent. (c2): 6 ∈ [5,9] → 18→19 — khớp parent.
  started_at_utc nay 1797001903 = 15:11:43Z (requeue sau reboot #85, btime
  #266 15:10:56Z — started = btime + 47 s).
- worker `8a35cc8f-83c9-4463-a9ea-0ad88d4830a4` (created 1797007112 =
  claimed-cuối, root, shutdown); hist `827885ef-fd18-4b38-81a2-17dc5a064bc4`
  (created 1796999751 = sched, root, shutdown) — worker đổi muộn #115,
  chuỗi 26→27 khớp parent.
- Events run 277 (5): dispatched eid 14992 @14:35:51.131Z;
  requeued_after_restart eid 14996 @15:11:43.300Z ("daemon startup
  recovery"); dispatched eid 14997 @15:11:43.363Z; reattached_after_restart
  eid 14998 @15:11:43.394Z ("execute turn already complete (model-output
  evidence)"); succeeded eid 15008 @16:38:38.597Z = finished +0,597 s.
  1 requeue duy nhất.
- Terminal signal: created_at_utc 1797007118 = finished; producer worker
  8a35cc8f; signal_type notify_main_agent.
- **0 event ±2 s quanh claimed-cuối** (query epoch [1797007110, 1797007114]
  = 0 hàng, kiểm trực tiếp) → F-218 case #68 = run 277; F-218 67→68 khớp
  parent. Event gần nhất sau claimed: succeeded eid 15008 (+6,597 s, ngoài
  cửa).

## §4. Đánh số CA — phương án A (cơ học) đứng; không run trung gian

- Thứ tự sched sau run 277: chỉ run 278 8b3e3733 (1797010551, đang chạy).
  Query job vcut-build-loop sched >= 1796999751 = đúng 2 hàng. (q)-277 giao
  "T7-278 phán CA #116 (run 278)" — gán ĐÚNG, T7 xác minh từ DB không tin
  brief suông.
- Tiền lệ phương án A parent đã chọn liên tục (h)-269…(h)-277 cho
  #101–#115; mọi run cron theo sched đều là case CA.

  | | Phương án A (đã chọn) |
  |---|---|
  | #116 | run 278 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 28 (sau #115; #116 chưa cộng) |
  | SUCCEEDED | 11 |
  | F-218 | 68 |
  | (c2) | 19 |
  | Họ CA | GIỮ 57 (đóng băng; T7 không tự mở băng) |
  | Worker đổi muộn | 27 |

## §5. Worker đổi muộn — chuỗi 27 (parent đã phán tới #115) + run 278 theo dõi

- #115 kiểm trực tiếp đợt này: hist 827885ef (created = sched), worker
  8a35cc8f (created = claimed-cuối), khác nhau, cả hai root/shutdown — nối
  chuỗi 26→27 khớp parent. Bảng các case trước ở T7-277 §5 trở về trước
  (parent đã phán từng đợt); T7-278 không đọc lại từng agent cũ, ghi rõ
  giới hạn.
- Run 278: hist NULL lúc đang chạy (cùng mẫu mọi run trước: hist điền khi
  kết thúc); worker hiện tại created = sched. Nếu khi kết thúc worker ≠
  hist và worker created = claimed-cuối → chuỗi thành 28; parent quyết.
- Giới hạn đứng: không bảng audit, không suy diễn cơ chế/nguyên nhân đổi
  worker ngoài bằng chứng created_at.

## §6. (m) — ghi nhận, T7 không phán

- (m) #265 FINAL + #266 + boot hiện tại thuộc T2-278 theo (q)-277. Run 278
  dispatched tươi trên boot hiện tại @17:35:51.026Z, không requeue tới lúc
  nộp; boot hiện tại còn sống nên chưa FINAL-eligible. T7 chỉ đo, không
  phán.

## §7. Boot hiện tại — xác minh trực tiếp (0 reboot trong đợt tới lúc nộp)

- **Boot hiện tại: btime 1797010343 = 17:32:23Z 11/12, boot_id
  `e5d35a51-1acd-4b96-956c-f88ba71f604b`, kernel 7.0.0-56-generic**
  (boot_id + btime + uptime -s kiểm 17:37:27Z). Boot này mở 208 s trước
  sched run 278; boot trước #266 (btime 15:10:56Z, aggregate 277 §14.2 (b))
  sống 8.487 s nếu btime hiện tại là mốc chết của nó. Đánh số chính thức
  (#267/reboot #86 nếu đếm tiếp) thuộc T01-278/T2-278. Boot còn sống lúc
  nộp.

## §8. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm 8 đường dẫn (repo-1/, hidden_files/, round278-t4/,
  round278-p3/ × DECODE-MEASURING/W1-ACTIVE):
  - Gate #1 17:37:22Z: CLEAR (8/8 absent) — trước mọi ghi của T7.
  - Gate #2 17:37:27Z: CLEAR — trong cùng exec có `|| exit 1` thật sự
    (không phải in cảnh báo) ngay trước mkdir kit + ghi check-gate278.py.
  - Gate #3 17:37:55Z: CLEAR (check-gate278.py, exit 1 nếu BLOCKED) —
    trước appendix278.py (19 check, 0 FAIL). T7-278 KHÔNG chạy waiter
    (tránh log daemon-append trong cửa như caveat 271/272/275/276).
  - Gate #4 17:37:58Z: CLEAR — ngay trước lệnh ghi LIMITS này.
  - Gate cuối: check-gate278.py `|| exit 1` trong cùng exec tạo .done +
    paths, sau lần sửa LIMITS cuối (mtime ở báo cáo cuối).
- Sổ ghi T7-278: hidden_files/round278-t7/ (check-gate278.py +
  appendix278.py, ~17:37Z sau gate CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round278-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-278-T7-* = 0.** Cửa
  mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL. T7 không tự ghi
  chuỗi 0-vi-phạm.

## §9. Tripwire (a) đếm #6 + sub-60 W278 TẠM

- **Tripwire (a) đếm #6 (~17:37Z, muse.db trực tiếp): claimed = finished =
  0 hàng** toàn bảng job vcut-build-loop (55 hàng; oldest sched 1796427351,
  newest 1797010551 = run 278). Đợt 273 đếm #1 = 0, đợt 274 #2 = 0, đợt
  275 #3 = 0, đợt 276 #4 = 0, đợt 277 #5 = 0, đợt này #6 = 0. Lane
  backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng (không đếm lại).
- **Sub-60 W278 TẠM = 49/594** (query trực tiếp: 49 hàng cf ∈ [0,60),
  SUM = 594; breakdown 44 succeeded (523) + 4 timeout (62) + 1 failed (9)
  = 49/594). Bằng đúng W277 FINAL 49/594 (parent (h)-277): W277 TẠM
  48/588 + run 277 cf 6 = 49/594, và không thành viên sub-60 nào bị prune
  sau đó. Tổng hàng 56 → 55 (+run 278, 2 hàng bị prune: oldest sched
  1796394951 → 1796427351, dịch +32.400 s; hàng bị prune không thuộc
  sub-60 vì breakdown khớp W277 FINAL từng số). Query sub-60 không lọc
  status (định nghĩa đứng T1-262 §3). T1-278 chưa nộp lúc T7 đọc
  (17:37:55Z không có file) nên chưa có xác nhận độc lập — T10/parent đối
  chiếu khi T1 nộp.
- **W278 chưa chốt:** run 278 đang chạy; cf-final Z < 60 → 50/(594+Z);
  Z ≥ 60 → 49/594; trừ prune thêm. Parent cộng Z lúc đóng (mẫu (h)-277).

## §10. Nguồn + bàn giao

- Aggregate 277 §14.2 (h)(q) bản parent (45.347 B / `f440b31e`, ĐỢT KHÔNG
  SẠCH, §14.2 từng bị điền sẵn PRE-FILL #42 — parent kiểm chứng + đính
  chính nguồn gốc): neo chuỗi nhạy 28 / SUCCEEDED 11 / F-218 68 / (c2) 19 /
  worker 27 / họ 57 / W277 FINAL 49/594 / tripwire #5 = 0 / (q) parent-277
  = 87.
- T7-277 LIMITS: hồ sơ #115 chưa phán + W277 TẠM 48/588 + tripwire #5 —
  T7-278 kiểm lại #115 khớp parent từng số (§3).
- **Bàn giao đợt 279:** T7-279/parent phán CA #116 (run 278) khi kết thúc
  theo phương án A + tripwire (a) đếm #7 + sub-60 W279 (W278 chốt theo §9)
  + theo dõi chuỗi (nhạy 28, SUCCEEDED 11, F-218 68, (c2) 19, worker 27).
- Kit: hidden_files/round278-t7/ (check-gate278.py + appendix278.py).
  Nộp 3 cờ: LIMITS này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2 lần)
  + paths-loop/phase9-round278-t7.txt (NUL-delimited, trailing NUL, chỉ
  text: LIMITS + .done).
