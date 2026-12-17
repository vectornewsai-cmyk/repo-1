# PHASE9 ROUND 279 — T7 LIMITS (CA #117 = RUN 279 CHƯA PHÁN — ĐANG CHẠY + CA #116 KIỂM LẠI KHỚP PARENT cf 6 s + TRIPWIRE (a) ĐẾM #7 = 0 + SUB-60 W279 TẠM 50/600)

Đợt 279 mở 20:35:51Z 11/12/2026 (03:35:51 +07 12/12); FREEZE ~22:35:51Z;
hạn cứng 23:35:51Z. Boot hiện tại: btime 1797021113 = 20:31:53Z, boot_id
`1fec3d06-4dcc-441b-87ed-747bb9e39aec`, kernel 7.0.0-56-generic — T7 xác minh
trực tiếp uptime -s + /proc/sys/kernel/random/boot_id + /proc/stat btime lúc
20:37:42Z, KHÔNG ĐỔI tới lúc nộp. Đây là boot mới sau #268 (btime 19:37:36Z
theo aggregate 278 §14.2 (b), parent kiểm còn sống lúc đóng 278) — reboot
giữa hai đợt, 238 s trước sched run 279; #268 sống 3.257 s nếu btime hiện
tại là mốc chết của nó. Đánh số boot/reboot chính thức thuộc T01-279/T2-279,
T7 chỉ ghi số đo (nếu đếm tiếp: #269 / reboot #88).
Nguồn: muse.db đọc tươi ~20:37–20:38Z 11/12/2026 (scheduler.job_runs /
scheduler.events / scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md) + kiểm trực tiếp trên đĩa
(boot, marker) + docs/PHASE9_ROUND278_T7_LIMITS.md + aggregate 278 §14.2
(h)(q) bản parent (agg 46.261 B / `f27969a7`; (h): CA #116 KHÔNG TÍNH
cf-final 6 s NHẠY, nhạy 28→29, SUCCEEDED 11→12, F-218 68→69, (c2) 19→20,
worker đổi muộn 27→28, họ CA GIỮ đóng băng 57, tripwire đếm #6 = 0,
W278 FINAL 50/600; (q): parent-278 = 89, giao T7-279 phán CA #117
(run 279) + tripwire (a) 1 COUNT) + tự kiểm
`hidden_files/round279-t7/appendix279.py` (19 check, 0 FAIL).
Phạm vi brief T7-279: (1) CA #117 — run 279 ĐANG CHẠY nên T7 KHÔNG phán
cf-final trong file này (parent/T7-280 phán khi run kết thúc, cùng mẫu
#111–#116); ghi hồ sơ TẠM + theo dõi phương án A; (2) kiểm lại CA #116
khớp parent (h)-278; (3) tripwire backfill (a) đếm #7 — 1 COUNT
claimed = finished (neo đếm #6 = 0 đợt 278, phantom GIỮ 3); (4) sub-60
W279 TẠM đối chiếu T1 (neo W278 FINAL 50/600; T1-279 nộp 20:38:55Z,
W279 TẠM 50/600 — đối chiếu KHỚP, §9); (5) spawn đợt 279.

## §1. Verdict — CA #117 CHƯA PHÁN (ĐANG CHẠY); CA #116 KHỚP PARENT; TRIPWIRE (a) #7 = 0

- **CA #117 — RUN 279 (d9d86a1a) CHƯA PHÁN (RUN ĐANG CHẠY; cf-final CHƯA
  TỒN TẠI).** rid `d9d86a1a-affe-4060-8829-65b04ecb7667`; sched 1797021351 =
  **20:35:51Z 11/12**; status **running**; finished NULL; claimed = started =
  sched (chưa viết lại); hist NULL; worker
  `119e0bda-bbf1-47b8-9ddf-d3541ac64ecd` (created 1797021351 = sched, kind
  root, depth 0, parent NULL, status running lúc T7 đọc). T7 KHÔNG dùng
  cf-chưa-final suy đoán verdict, KHÔNG bịa cf. Parent/T7-280 phán khi run
  kết thúc. Số **#117 theo đếm cơ học phương án A**: query job vcut-build-loop
  sched >= 1797010551 trả ĐÚNG 2 hàng (run 278, run 279), cách nhau đúng
  10.800 s — không run trung gian.
- **CA #116 — RUN 278 (8b3e3733) KIỂM LẠI KHỚP PARENT (h)-278 TỪNG SỐ,
  KHÔNG PHÁN LẠI.** SUCCEEDED, cf-final **6 s** < 60 → KHÔNG TÍNH; cf
  không-viết-lại **7.691 s** ≥ 60 → NHẠY; (c2) cf 6 ∈ [5,9] → (c2) 19→20;
  worker đổi muộn 27→28; **F-218 case #69 = run 278** (0 event ±2 s quanh
  claimed-cuối, T7 kiểm trực tiếp) → F-218 68→69. Xem §3.
- **Chuỗi sau parent phán #116 (T7 kiểm lại số học):** nhạy **29**;
  SUCCEEDED **12**; F-218 **69**; (c2) **20**; worker đổi muộn **28**; họ CA
  **GIỮ 57** (đóng băng). #117 chưa cộng vào chuỗi nào.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #7: `claimed = finished` = 0 hàng**
  toàn bảng job vcut-build-loop (tổng 56 hàng; oldest sched 1796427351,
  newest 1797021351 = run 279). Lane backfill vẫn ĐÓNG — chỉ đếm, không đọc
  trio/phantom (phantom GIỮ 3 chỉ xu hướng). Xem §9.
- **SUB-60 W279 TẠM = 50 run / tổng cf 600** (đo trực tiếp: 45 succeeded
  (529) + 4 timeout (62) + 1 failed (9) = 50/600). Bằng đúng W278 FINAL
  50/600: run 279 đang chạy chưa vào danh sách, không thành viên sub-60
  nào bị prune (tổng hàng 55 → 56 = +run 279, oldest không đổi, §9). Công
  thức chốt: cf-final Z của run 279 < 60 → W279 = 51/(600+Z); Z ≥ 60 →
  50/600; trừ prune thêm nếu có. **Đối chiếu T1-279 KHỚP** (nộp
  20:38:55Z: W279 TẠM 50/600, cùng breakdown, tripwire 0). §9.
- **Spawn đợt 279 = 14** (sid 3122–3135, parent worker 119e0bda, tất cả
  created 1797021433 = 20:37:13Z = sched +82 s; T7-279 là sid 3129; kiểm
  ~20:38Z, spawn sau đó thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-279-T7-* = 0 tự báo.** Xem §8.
- **Boot hiện tại (btime 20:31:53Z) CÒN SỐNG lúc T7 nộp** — không reboot
  mới trong đợt tới lúc nộp.

## §2. Run 279 (d9d86a1a) — ĐANG CHẠY; CA #117 CHƯA PHÁN

- rid `d9d86a1a-affe-4060-8829-65b04ecb7667`; sched 1797021351 =
  20:35:51Z 11/12; status running; attempt 1; `worker_execution_timed_out`
  false; worker `119e0bda-bbf1-47b8-9ddf-d3541ac64ecd` (created = sched,
  kind root, running); worker_history_agent_id NULL; error_text NULL;
  result_summary rỗng (length 0).
- claimed = started = sched (dispatch đúng giờ trên boot hiện tại, chưa
  viết lại — chưa reboot nào trong đợt 279 tới lúc đọc).
- Events: 1 event — dispatched eid 15049 @20:35:51.046Z (detail
  "scheduled") = sched +0,046 s. Terminal signal: chưa có (query 2 run chỉ
  trả signal của run 278).
- Spawn: worker 119e0bda spawn 14 lần, sid 3122–3135, tất cả @1797021433
  (20:37:13Z); T7-279 là sid 3129 (child 3193d6e7). Caveat spawn sau
  ~20:38Z: T10/parent.
- **Theo dõi phương án A:** #117 là run cron tiếp theo theo sched sau #116,
  không run trung gian — đánh số cơ học đứng. Khi run kết thúc,
  parent/T7-280 đo cf-final, cf không-viết-lại, (c2) [5,9], worker đổi
  muộn (hist khi kết thúc), F-218 (0 event ±2 s quanh claimed-cuối) rồi mới
  cộng chuỗi.

## §3. CA #116 — KIỂM LẠI KHỚP PARENT (h)-278, KHÔNG PHÁN LẠI

- Run 8b3e3733: rid `8b3e3733-9210-4474-8a52-70e0ed080ab6`; sched 1797010551
  = 17:35:51Z; status succeeded; attempt 1; timed_out false; error NULL.
  claimed-cuối 1797018236 = **19:43:56Z**; finished 1797018242 =
  **19:44:02Z**; **cf-final = 6 s** < 60 → KHÔNG TÍNH — khớp parent.
  cf không-viết-lại = 1797018242 − 1797010551 = **7.691 s** ≥ 60 → NHẠY —
  khớp parent. (c2): 6 ∈ [5,9] → 19→20 — khớp parent.
  started_at_utc nay 1797017895 = 19:38:15Z (requeue sau reboot #87, btime
  #268 19:37:36Z — started = btime + 39 s).
- worker `d71632d2-376f-4baa-93ad-9af032d40fb0` (created 1797018236 =
  claimed-cuối, root, shutdown); hist `ecd3de3b-9dda-434c-9fc3-d00906e26470`
  (created 1797010551 = sched, root, shutdown) — worker đổi muộn #116,
  chuỗi 27→28 khớp parent.
- Events run 278 (5): dispatched eid 15013 @17:35:51.026Z;
  requeued_after_restart eid 15032 @19:38:15.550Z ("daemon startup
  recovery"); dispatched eid 15033 @19:38:15.608Z; reattached_after_restart
  eid 15034 @19:38:15.648Z ("execute turn already complete (model-output
  evidence)"); succeeded eid 15041 @19:44:02.288Z = finished +0,288 s.
  1 requeue duy nhất.
- Terminal signal: created_at_utc 1797018242 = finished; producer worker
  d71632d2; signal_type notify_main_agent.
- **0 event ±2 s quanh claimed-cuối** (query epoch [1797018234, 1797018238]
  = 0 hàng, kiểm trực tiếp) → F-218 case #69 = run 278; F-218 68→69 khớp
  parent. Event gần nhất sau claimed: succeeded eid 15041 (+6,288 s, ngoài
  cửa).

## §4. Đánh số CA — phương án A (cơ học) đứng; không run trung gian

- Thứ tự sched sau run 278: chỉ run 279 d9d86a1a (1797021351, đang chạy).
  Query job vcut-build-loop sched >= 1797010551 = đúng 2 hàng. (q)-278 giao
  "T7-279 phán CA #117 (run 279)" — gán ĐÚNG, T7 xác minh từ DB không tin
  brief suông.
- Tiền lệ phương án A parent đã chọn liên tục (h)-269…(h)-278 cho
  #101–#116; mọi run cron theo sched đều là case CA.

  | | Phương án A (đã chọn) |
  |---|---|
  | #117 | run 279 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 29 (sau #116; #117 chưa cộng) |
  | SUCCEEDED | 12 |
  | F-218 | 69 |
  | (c2) | 20 |
  | Họ CA | GIỮ 57 (đóng băng; T7 không tự mở băng) |
  | Worker đổi muộn | 28 |

## §5. Worker đổi muộn — chuỗi 28 (parent đã phán tới #116) + run 279 theo dõi

- #116 kiểm trực tiếp đợt này: hist ecd3de3b (created = sched), worker
  d71632d2 (created = claimed-cuối), khác nhau, cả hai root/shutdown — nối
  chuỗi 27→28 khớp parent. Bảng các case trước ở T7-278 §5 trở về trước
  (parent đã phán từng đợt); T7-279 không đọc lại từng agent cũ, ghi rõ
  giới hạn.
- Run 279: hist NULL lúc đang chạy (cùng mẫu mọi run trước: hist điền khi
  kết thúc); worker hiện tại created = sched. Nếu khi kết thúc worker ≠
  hist và worker created = claimed-cuối → chuỗi thành 29; parent quyết.
- Giới hạn đứng: không bảng audit, không suy diễn cơ chế/nguyên nhân đổi
  worker ngoài bằng chứng created_at.

## §6. (m) — ghi nhận, T7 không phán

- (m) #267 FINAL + #268 + boot hiện tại thuộc T2-279 theo (q)-278. Run 279
  dispatched tươi trên boot hiện tại @20:35:51.046Z, không requeue tới lúc
  nộp; boot hiện tại còn sống nên chưa FINAL-eligible. T7 chỉ đo, không
  phán.

## §7. Boot hiện tại — xác minh trực tiếp (0 reboot trong đợt tới lúc nộp)

- **Boot hiện tại: btime 1797021113 = 20:31:53Z 11/12, boot_id
  `1fec3d06-4dcc-441b-87ed-747bb9e39aec`, kernel 7.0.0-56-generic**
  (boot_id + btime + uptime -s kiểm 20:37:42Z). Boot này mở 238 s trước
  sched run 279; boot trước #268 (btime 19:37:36Z, aggregate 278 §14.2 (b))
  sống 3.257 s nếu btime hiện tại là mốc chết của nó. Đánh số chính thức
  (#269/reboot #88 nếu đếm tiếp) thuộc T01-279/T2-279. Boot còn sống lúc
  nộp.

## §8. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm 8 đường dẫn (repo-1/, hidden_files/, round279-t4/,
  round279-p3/ × DECODE-MEASURING/W1-ACTIVE):
  - Gate #1 20:37:42Z: CLEAR (8/8 absent, kiểm cả round278-t4/p3) — trước
    mọi ghi của T7.
  - Gate #2 20:38:25Z: CLEAR — trong cùng exec có `|| exit 1` thật sự
    (không phải in cảnh báo) ngay trước mkdir kit + ghi check-gate279.py +
    appendix279.py (19 check, 0 FAIL). T7-279 KHÔNG chạy waiter (tránh log
    daemon-append trong cửa như caveat 271/272/275/276).
  - Gate #3: CLEAR — check-gate279.py `|| exit 1` trong cùng exec ngay
    trước lệnh ghi LIMITS này (thời điểm ở báo cáo cuối).
  - Gate cuối: check-gate279.py `|| exit 1` trong cùng exec tạo .done +
    paths, sau lần sửa LIMITS cuối (mtime ở báo cáo cuối).
- Sổ ghi T7-279: hidden_files/round279-t7/ (check-gate279.py +
  appendix279.py, 20:38:25Z sau gate CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round279-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-279-T7-* = 0.** Cửa
  mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL. T7 không tự ghi
  chuỗi 0-vi-phạm.

## §9. Tripwire (a) đếm #7 + sub-60 W279 TẠM

- **Tripwire (a) đếm #7 (~20:37Z, muse.db trực tiếp): claimed = finished =
  0 hàng** toàn bảng job vcut-build-loop (56 hàng; oldest sched 1796427351,
  newest 1797021351 = run 279). Đợt 273 đếm #1 = 0, đợt 274 #2 = 0, đợt
  275 #3 = 0, đợt 276 #4 = 0, đợt 277 #5 = 0, đợt 278 #6 = 0, đợt này
  #7 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng (không đếm lại).
- **Sub-60 W279 TẠM = 50/600** (query trực tiếp: 50 hàng cf ∈ [0,60),
  SUM = 600; breakdown 45 succeeded (529) + 4 timeout (62) + 1 failed (9)
  = 50/600). Bằng đúng W278 FINAL 50/600 (parent (h)-278): W278 TẠM
  49/594 + run 278 cf 6 = 50/600, và không thành viên sub-60 nào bị prune
  sau đó. Tổng hàng 55 → 56 (+run 279, oldest sched giữ nguyên 1796427351
  — 0 hàng bị prune đợt này; succeeded breakdown 44/523 → 45/529 đúng
  +1/+6 của run 278). Query sub-60 không lọc status (định nghĩa đứng
  T1-262 §3). **Đối chiếu T1-279 (nộp 20:38:55Z, sau lần đọc đầu của T7):
  W279 TẠM 50/600 KHỚP từng số, cùng breakdown 45/4/1, tripwire
  claimed = finished = 0 KHỚP, c2d2b185 (cf 8, hàng cũ nhất) chưa bị
  prune — cảnh báo prune −1/−8 lúc chốt giữ nguyên theo T1.**
- **W279 chưa chốt:** run 279 đang chạy; cf-final Z < 60 → 51/(600+Z);
  Z ≥ 60 → 50/600; trừ prune thêm. Parent cộng Z lúc đóng (mẫu (h)-278).

## §10. Nguồn + bàn giao

- Aggregate 278 §14.2 (h)(q) bản parent (46.261 B / `f27969a7`, ĐỢT KHÔNG
  SẠCH, §14.2 trống thật khi parent đọc): neo chuỗi nhạy 29 / SUCCEEDED 12
  / F-218 69 / (c2) 20 / worker 28 / họ 57 / W278 FINAL 50/600 / tripwire
  #6 = 0 / (q) parent-278 = 89.
- T7-278 LIMITS: hồ sơ #116 chưa phán + W278 TẠM 49/594 + tripwire #6 —
  T7-279 kiểm lại #116 khớp parent từng số (§3).
- **Bàn giao đợt 280:** T7-280/parent phán CA #117 (run 279) khi kết thúc
  theo phương án A + tripwire (a) đếm #8 + sub-60 W280 (W279 chốt theo §9)
  + theo dõi chuỗi (nhạy 29, SUCCEEDED 12, F-218 69, (c2) 20, worker 28).
- Kit: hidden_files/round279-t7/ (check-gate279.py + appendix279.py).
  Nộp 3 cờ: LIMITS này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2 lần)
  + paths-loop/phase9-round279-t7.txt (NUL-delimited, trailing NUL, chỉ
  text: LIMITS + .done).
