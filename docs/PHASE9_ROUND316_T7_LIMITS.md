# ROUND 316 — T7 LIMITS (CA #156 KHÔNG TÍNH NHẠY cf-final 6 SUCCEEDED; TRIPWIRE ĐẾM #44 = 0; SUB-60 SỐNG 58/494)

Đợt 316 mở sched 20:35:51Z 16/12/2026; FREEZE 22:35Z; hạn cứng
23:35Z. Boot lúc T7 đọc (~20:50Z):
`740a2fac-081b-453c-b4db-f4429f5b23aa`, uptime -s 20:34:29Z
16/12, btime 1797453269 (kiểm trực tiếp boot_id + uptime -s +
/proc/stat; boot đợt 315 54ee29a0 đã chết — đánh số
boot/reboot chính thức thuộc T01/T2/parent).
Nguồn: muse.db đọc tươi ~20:50Z 16/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con +
querying.md) + kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND315_LIMITS.md §14.2(h)(q) (parent phán FINAL
#155 KHÔNG TÍNH nhạy cf 3 SUCCEEDED; neo chuỗi: nhạy 67,
SUCCEEDED 5, F-218 107, (c2) 48, worker đổi muộn 66, họ CA
GIỮ 58, tripwire #43 = 0, phantom GIỮ 3, W315 FINAL 55/480,
W316 tạm 56/485, W317 tạm 57/488, caveat prune b02b0c7d cf 14;
(q) parent-315 = 163; giao T7-316 phán CA #156 + tripwire
đếm #44) + docs/PHASE9_ROUND315_T7_LIMITS.md (hồ sơ run
sched-17:35 chưa phán, sổ sống 57/488) + tự kiểm
`hidden_files/round316-t7/appendix316.py` (20 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #156 KHÔNG TÍNH NHẠY cf 6; TRIPWIRE #44 = 0; SUB-60 SỐNG 58/494

- **CA #156 — RUN SCHED 17:35:51Z 16/12 (đợt 315) KHÔNG TÍNH
  (NHẠY, cf-final 6 s, SUCCEEDED) — ĐỀ XUẤT parent phán
  FINAL.** rid `af632542-a4fe-4ffd-8a83-f8d9c8e3e9af`; sched
  1797442551 = 17:35:51Z; claimed-cuối 1797448653 =
  19:17:33Z; finished 1797448659 = 19:17:39Z;
  **cf-final = 6 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2)
  cộng); cf không-viết-lại = finished − sched =
  6.108 s (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #156 — ĐỀ XUẤT (neo parent-315):** nhạy
  **67 → 68**; SUCCEEDED **5 → 6**; F-218 **107 → 108**
  (0 event ±2 s quanh claimed-cuối, đếm trực tiếp từ danh
  sách event); (c2) **48 → 49** (cf 6 ∈ [5,9]); worker đổi
  muộn **66 → 67** (hist ≠ worker, hist created = sched + 1,
  worker created = claimed-cuối); họ CA **GIỮ 58**
  (KHÔNG TÍNH không cộng họ).
- **CA #157 — RUN SCHED 20:35:51Z 16/12 (đợt 316) ĐANG CHẠY,
  CHƯA PHÁN.** rid `cceab5d7-ea6f-4257-96ff-74291158a841`;
  sched 1797453351 = 20:35:51Z; started = sched; claimed =
  sched + 3 = 1797453354; finished NULL; status running;
  attempt 1; worker
  `9dbd894e-ce88-4499-a4f0-9827fd64ff1f` (created = claimed,
  running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #44:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 60 hàng; oldest sched 1796816151,
  newest 1797453351 = run sched-20:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: sổ sống lúc T7-316 đọc (~20:50Z, query count/sum
  trực tiếp): 58/494** = sổ sống 315 57/488 + #156 cf-final 6
  (1/6), không prune giữa hai đợt. Run sched-20:35 chưa
  finished nên chưa vào sub-60. Chốt W316 thuộc T1-316/parent
  (neo §14.2(h)-315: W315 FINAL 55/480, W316 tạm 56/485,
  W317 tạm 57/488 — thước W khác sổ sống, ghi cả hai; sổ
  sống nay đã gồm cf 6 của #156, tức W318 tạm 58/494 theo
  cùng phép bước).
- **Prune giữa hai đợt: KHÔNG prune.** Tổng 59 → 60
  (= +1 run sched-20:35 − 0 prune), oldest sched GIỮ
  1796816151. Hàng cũ nhất vẫn là b02b0c7d cf 14 (THUỘC
  sub-60, đúng caveat §14.2(h)-315) — prune tiếp chạm
  b02b0c7d trừ sổ sống −1/−14 (→ 57/480); năm hàng kế
  cf 3 / cf 13 / cf 13 / cf 11 / cf 8 đều thuộc sub-60.
- **Spawn đợt 316 = 13** (sid 3696–3708, parent worker
  9dbd894e; created đầu 1797453735 = claimed +381 s; kiểm
  ~20:50Z, spawn sau đó thuộc T10/parent; sid 3695 không
  thuộc worker này — ghi nhận, không suy). Spawn của
  hist-worker đợt 315 2fba9b79 = 14 (sid 3681–3694; T7-315
  đọc lúc còn 13, sid 3694 sinh sau); spawn của worker-cuối
  #156 a9c21932 = 0.
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-316-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 20:34:29Z, 740a2fac) CÒN SỐNG lúc
  ghi; boot đợt 315 54ee29a0 đã chết — đánh số reboot/boot
  chính thức thuộc T01/T2/parent, T7 chỉ đo.**

## §2. Phán CA #156 + hồ sơ #157 (đề xuất)

- **#156** rid `af632542-a4fe-4ffd-8a83-f8d9c8e3e9af`;
  sched 1797442551 = 17:35:51Z 16/12; status **succeeded**;
  started 1797442551 = sched (không viết lại); claimed-cuối
  1797448653 = 19:17:33Z; finished 1797448659 = 19:17:39Z;
  **cf-final = 6 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2)
  48 → 49); cf không-viết-lại = 6.108 s (≥ 60 → NHẠY);
  worker_execution_timed_out **false**; attempt 1. Events
  (2): dispatched eid 16165 @1797442551 (= sched, detail
  "scheduled"); succeeded eid 16181 @1797448660 (= finished
  +1 = claimed-cuối +7). Event epoch ∈ [claimed−2, claimed+2]
  = [1797448651, 1797448655] = **0** → F-218 cộng. hist
  `2fba9b79-081b-4605-b579-71a38888e6cd` (created = sched + 1
  1797442552, updated = claimed-cuối 1797448653,
  root/shutdown, spawn 14) ≠ worker
  `a9c21932-1635-43b7-90ee-b7c2ee4e6e73` (created =
  claimed-cuối 1797448653, updated = finished 1797448659,
  root/shutdown, spawn 0) → worker đổi muộn cộng (worker
  created khớp claimed-cuối đúng epoch). Terminal signal
  `notify_main_agent` @1797448659 (= finished), producer =
  worker a9c21932.
- **#157** rid `cceab5d7-ea6f-4257-96ff-74291158a841`;
  sched 1797453351 = 20:35:51Z 16/12; status **running**;
  started = sched; claimed = sched + 3; finished NULL;
  worker_execution_timed_out **false**; attempt 1; hist
  NULL; worker duy nhất hiện tại
  `9dbd894e-ce88-4499-a4f0-9827fd64ff1f` (created = claimed,
  root/running, spawn 13 lúc đọc). Events (1): dispatched
  eid 16189 @1797453351 (= sched, claimed −3, detail
  "scheduled"). Chưa có hàng terminal_signals lúc đọc.
  CHƯA PHÁN — phán khi kết thúc thuộc T7-317/parent.
- **Chuỗi cộng dồn đề xuất (neo parent-315):** sau #156:
  nhạy 67→68; SUCCEEDED 5→6; F-218 107→108; (c2) 48→49;
  worker 66→67; họ GIỮ 58.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-14:35 fe0c06bb (1797431751) →
  sched-17:35 af632542 (1797442551) → sched-20:35 cceab5d7
  (1797453351), mỗi bước đúng 10.800 s, không run trung gian
  nào khác (8 hàng mới nhất kiểm trực tiếp). §14.2(q)-315
  giao "T7-316: phán CA #156 + tripwire đếm #44" — khớp
  phương án A, không lệch đánh số đợt này. Gán số xác minh
  từ DB, không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-315
  cho #101–#155; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-316) |
  |---|---|
  | #155 | run sched-14:35 SUCCEEDED cf 3 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-315, T7 xác nhận neo |
  | #156 | run sched-17:35 SUCCEEDED cf 6 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #157 | run sched-20:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 68 |
  | SUCCEEDED | 6 |
  | F-218 | 108 |
  | (c2) | 49 |
  | Họ CA | GIỮ 58 |
  | Worker đổi muộn | 67 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 67 đề xuất ở §2: #156 hist ≠ worker (hist
  created = sched + 1, updated = claimed-cuối; worker
  created = claimed-cuối, updated = finished; cả hai
  root/shutdown). Run sched-20:35: hist NULL lúc đang chạy;
  worker hiện tại created = claimed. Giới hạn đứng: không
  bảng audit, không suy diễn cơ chế.
- (m) boot hiện tại thuộc T2-316 theo (q)-315. Run
  sched-17:35: claimed-cuối 19:17:33Z, finished 19:17:39Z;
  run sched-20:35: claimed = sched + 3. T7 chỉ đo, không phán.
- **Boot lúc ghi: btime 1797453269 = 20:34:29Z 16/12,
  boot_id `740a2fac-081b-453c-b4db-f4429f5b23aa`** — sau boot
  đợt 315 54ee29a0 (uptime -s 17:34:16Z 16/12), trước
  sched 316; còn sống lúc ghi. Đánh số reboot/boot chính
  thức thuộc T01/T2/parent.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (40 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round316-t4
  + hidden_files/round316-p3 + hidden_files/round315-t4
  + hidden_files/round315-p3 + hidden_files/round316-t7
  + workspace, mỗi nơi DECODE-ACTIVE + W1-ACTIVE +
  DECODE-MEASURING + W1-MEASURING) — kiểm vắng mặt trong
  cùng lệnh ghi ở mọi lần ghi của T7-316 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` từng marker (không in cảnh
  báo rồi ghi tiếp):
  - Gate #0: quét đọc marker ~20:50Z — 0 marker PRESENT
    (40/40).
  - Gate #1: cùng exec ghi appendix316.py + chạy tự kiểm
    20:51:04Z — CLEAR 40/40, 20 check 0 FAIL.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 40/40 (thời
    điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 40/40
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-316 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-316 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-316: hidden_files/round316-t7/appendix316.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND316_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-316-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #44 + prune + sub-60

- **Tripwire (a) đếm #44 (~20:50Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (60 hàng; oldest sched
  1796816151, newest 1797453351 = run sched-20:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 315 #43 = 0
  (chuỗi đầy đủ ở T7-300 §6 + … + T7-315 §6), đợt này
  #44 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune: KHÔNG prune giữa hai đợt** — tổng 59 → 60
  (= +1 run mới − 0 prune), oldest sched GIỮ 1796816151.
  Hàng cũ nhất b02b0c7d cf 14 thuộc sub-60 — prune tiếp trừ
  sổ sống 1/14; năm hàng kế cf 3/cf 13/cf 13/cf 11/cf 8
  đều thuộc sub-60.
- **Sub-60:** W315 FINAL **55/480** + W316 tạm 56/485 +
  W317 tạm 57/488 neo §14.2(h)-315 (chốt W316 thuộc
  T1-316/parent; caveat prune b02b0c7d cf 14). Đếm sống nay
  **58/494** (query count/sum cf < 60 trực tiếp) = sổ sống
  315 57/488 + #156 cf-final 6 (1/6), không prune, run
  sched-20:35 chưa finished; theo phép bước W thì đây là
  W318 tạm 58/494. Công thức từ sổ sống: run
  sched-20:35 cf-final Z < 60 → 59/(494+Z); Z ≥ 60 →
  58/494; trừ prune nếu chạm hàng sub-60 trước lúc chốt —
  hàng cũ nhất b02b0c7d cf 14 thuộc sub-60 nên prune kế
  tiếp trừ 1/14 (→ 57/480 theo sổ sống).

## §7. Nguồn + bàn giao

- Aggregate 315 §14.2 bản parent: neo chuỗi nhạy 67 /
  SUCCEEDED 5 / F-218 107 / (c2) 48 / worker 66 / họ 58 /
  tripwire #43 = 0 / W315 FINAL 55/480 / W316 tạm 56/485 /
  W317 tạm 57/488 / (q) parent-315 = 163 — T7-316 dùng làm
  neo và xác nhận sổ sống bằng muse.db tươi (58/494 sau
  +cf6, không prune, khớp từng số).
- T7-315 LIMITS: hồ sơ run sched-17:35 chưa phán lúc đó +
  tripwire #43 + sổ sống 57/488 — nay run đó phán đề xuất
  #156 ở §1–§2.
- **Bàn giao đợt 317:** T7-317/parent phán CA #157 (run
  sched 20:35:51Z 16/12, rid
  `cceab5d7-ea6f-4257-96ff-74291158a841`, sched 1797453351,
  hồ sơ §2) khi kết thúc theo phương án A + tripwire (a)
  đếm #45 + theo dõi chuỗi đề xuất (nhạy 68, SUCCEEDED 6,
  F-218 108, (c2) 49, worker 67, họ 58) + sub-60 sống
  58/494 (b02b0c7d cf 14 là hàng cũ nhất toàn bảng, prune
  tiếp chạm sổ sống −1/−14).
- Kit: hidden_files/round316-t7/appendix316.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND316_T7_LIMITS.md) +
  PHASE9_ROUND316_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round316-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
