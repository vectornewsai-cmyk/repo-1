# ROUND 315 — T7 LIMITS (CA #155 KHÔNG TÍNH NHẠY cf-final 3 SUCCEEDED; TRIPWIRE ĐẾM #43 = 0; SUB-60 SỐNG 57/488)

Đợt 315 mở sched 17:35:51Z 16/12/2026; FREEZE 19:35Z; hạn cứng
20:35Z. Boot lúc T7 đọc (~17:37Z):
`54ee29a0-2f49-45cc-993f-fd5ec29f3704`, uptime -s 17:34:16Z
16/12, btime 1797442456 (kiểm trực tiếp boot_id + uptime -s +
/proc/stat; kernel 7.0.0-57-generic; boot #334 1e5edbca đã
chết — đánh số boot/reboot chính thức thuộc T01/T2/parent).
Nguồn: muse.db đọc tươi ~17:37Z 16/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con +
querying.md) + kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND314_LIMITS.md §14.2(h)(q) (parent phán FINAL
#154 KHÔNG TÍNH nhạy cf 5 SUCCEEDED; neo chuỗi: nhạy 66,
SUCCEEDED 4, F-218 106, (c2) 48, worker đổi muộn 65, họ CA
GIỮ 58, tripwire #42 = 0, phantom GIỮ 3, W314 FINAL 55/479,
W315 = 55/480, W316 tạm 56/485, caveat prune b02b0c7d cf 14;
(q) parent-314 = 161; giao T7-315 phán CA #155 + tripwire
đếm #43) + docs/PHASE9_ROUND314_T7_LIMITS.md (hồ sơ run
sched-14:35 chưa phán, sổ sống 56/485) + tự kiểm
`hidden_files/round315-t7/appendix315.py` (18 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #155 KHÔNG TÍNH NHẠY cf 3; TRIPWIRE #43 = 0; SUB-60 SỐNG 57/488

- **CA #155 — RUN SCHED 14:35:51Z 16/12 (đợt 314) KHÔNG TÍNH
  (NHẠY, cf-final 3 s, SUCCEEDED) — ĐỀ XUẤT parent phán
  FINAL.** rid `fe0c06bb-4d1b-4c30-8578-e8c673882ff8`; sched
  1797431751 = 14:35:51Z; claimed-cuối 1797437782 =
  16:16:22Z; finished 1797437785 = 16:16:25Z;
  **cf-final = 3 s** (< 60 → KHÔNG TÍNH; ∉ [5,9] → (c2)
  KHÔNG cộng); cf không-viết-lại = finished − sched =
  6.034 s (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #155 — ĐỀ XUẤT (neo parent-314):** nhạy
  **66 → 67**; SUCCEEDED **4 → 5**; F-218 **106 → 107**
  (0 event ±2 s quanh claimed-cuối, đếm trực tiếp từ danh
  sách event); (c2) **GIỮ 48** (cf 3 ∉ [5,9]); worker đổi
  muộn **65 → 66** (hist ≠ worker, hist created = sched,
  worker created = claimed-cuối); họ CA **GIỮ 58**
  (KHÔNG TÍNH không cộng họ).
- **CA #156 — RUN SCHED 17:35:51Z 16/12 (đợt 315) ĐANG CHẠY,
  CHƯA PHÁN.** rid `af632542-a4fe-4ffd-8a83-f8d9c8e3e9af`;
  sched 1797442551 = 17:35:51Z; started = sched; claimed =
  sched + 1 = 1797442552; finished NULL; status running;
  attempt 1; worker
  `2fba9b79-081b-4605-b579-71a38888e6cd` (created = claimed,
  running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #43:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 59 hàng; oldest sched 1796816151,
  newest 1797442551 = run sched-17:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: sổ sống lúc T7-315 đọc (~17:37Z, query count/sum
  trực tiếp): 57/488** = sổ sống 314 56/485 + #155 cf-final 3
  (1/3), không prune giữa hai đợt. Run sched-17:35 chưa
  finished nên chưa vào sub-60. Chốt W315 thuộc T1-315/parent
  (neo §14.2(h)-314: W314 FINAL 55/479, W315 = 55/480,
  W316 tạm 56/485 — thước W khác sổ sống, ghi cả hai; sổ
  sống nay đã gồm cf 3 của #155).
- **Prune giữa hai đợt: KHÔNG prune.** Tổng 58 → 59
  (= +1 run sched-17:35 − 0 prune), oldest sched GIỮ
  1796816151. Hàng cũ nhất vẫn là b02b0c7d cf 14 (THUỘC
  sub-60, đúng caveat §14.2(h)-314) — prune tiếp chạm
  b02b0c7d trừ sổ sống −1/−14 (→ 56/474); năm hàng kế
  cf 3 / cf 13 / cf 13 / cf 11 / cf 8 đều thuộc sub-60.
- **Spawn đợt 315 = 13** (sid 3681–3693, parent worker
  2fba9b79; created đầu 1797442607 = claimed +55 s; kiểm
  ~17:37Z, spawn sau đó thuộc T10/parent; sid 3680 không
  thuộc worker này — ghi nhận, không suy). Spawn của
  hist-worker đợt 314 e7795021 = 14 (sid 3666–3679; T7-314
  đọc lúc còn 13, sid 3679 sinh sau); spawn của worker-cuối
  #155 937d9309 = 0.
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-315-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 17:34:16Z, 54ee29a0) CÒN SỐNG lúc
  ghi; boot #334 1e5edbca đã chết — đánh số reboot/boot
  chính thức thuộc T01/T2/parent, T7 chỉ đo.**

## §2. Phán CA #155 + hồ sơ #156 (đề xuất)

- **#155** rid `fe0c06bb-4d1b-4c30-8578-e8c673882ff8`;
  sched 1797431751 = 14:35:51Z 16/12; status **succeeded**;
  started hiện tại 1797433874 = 15:11:14Z (epoch requeue sau
  restart, đã viết lại so với started ban đầu = sched mà
  T7-314 ghi); claimed-cuối 1797437782 = 16:16:22Z;
  finished 1797437785 = 16:16:25Z; **cf-final = 3 s**
  (< 60 → KHÔNG TÍNH; ∉ [5,9] → (c2) GIỮ 48); cf
  không-viết-lại = 6.034 s (≥ 60 → NHẠY);
  worker_execution_timed_out **false**; attempt 1. Events
  (5): dispatched eid 16143 @1797431751 (= sched, detail
  "scheduled"); requeued_after_restart eid 16147
  @1797433875 (detail "daemon startup recovery"); dispatched
  eid 16148 @1797433875 (detail "scheduled");
  reattached_after_restart eid 16149 @1797433875 (detail
  "execute turn already complete (model-output evidence)");
  succeeded eid 16159 @1797437786 (= finished +1 =
  claimed-cuối +4). Event epoch ∈ [claimed−2, claimed+2] =
  [1797437780, 1797437784] = **0** → F-218 cộng. hist
  `e7795021-8ecd-4f12-944a-7b68c92108c6` (created = sched
  1797431751, updated = claimed-cuối 1797437782,
  root/shutdown, spawn 14) ≠ worker
  `937d9309-7be1-4304-86c6-58494c5d123f` (created =
  claimed-cuối 1797437782, updated = finished 1797437785,
  root/shutdown, spawn 0) → worker đổi muộn cộng (worker
  created khớp claimed-cuối đúng epoch). Terminal signal
  `notify_main_agent` @1797437785 (= finished), producer =
  worker 937d9309.
- **#156** rid `af632542-a4fe-4ffd-8a83-f8d9c8e3e9af`;
  sched 1797442551 = 17:35:51Z 16/12; status **running**;
  started = sched; claimed = sched + 1; finished NULL;
  worker_execution_timed_out **false**; attempt 1; hist
  NULL; worker duy nhất hiện tại
  `2fba9b79-081b-4605-b579-71a38888e6cd` (created = claimed,
  root/running, spawn 13 lúc đọc). Events (1): dispatched
  eid 16165 @1797442551 (= sched, claimed −1, detail
  "scheduled"). Chưa có hàng terminal_signals lúc đọc.
  CHƯA PHÁN — phán khi kết thúc thuộc T7-316/parent.
- **Chuỗi cộng dồn đề xuất (neo parent-314):** sau #155:
  nhạy 66→67; SUCCEEDED 4→5; F-218 106→107; (c2) GIỮ 48;
  worker 65→66; họ GIỮ 58.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-11:35 4d0cb5df (1797420951) →
  sched-14:35 fe0c06bb (1797431751) → sched-17:35 af632542
  (1797442551), mỗi bước đúng 10.800 s, không run trung gian
  nào khác (8 hàng mới nhất kiểm trực tiếp). §14.2(q)-314
  giao "T7-315: phán CA #155 + tripwire đếm #43" — khớp
  phương án A, không lệch đánh số đợt này. Gán số xác minh
  từ DB, không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-314
  cho #101–#154; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-315) |
  |---|---|
  | #154 | run sched-11:35 SUCCEEDED cf 5 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-314, T7 xác nhận neo |
  | #155 | run sched-14:35 SUCCEEDED cf 3 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #156 | run sched-17:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 67 |
  | SUCCEEDED | 5 |
  | F-218 | 107 |
  | (c2) | GIỮ 48 |
  | Họ CA | GIỮ 58 |
  | Worker đổi muộn | 66 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 66 đề xuất ở §2: #155 hist ≠ worker (hist
  created = sched, updated = claimed-cuối; worker created =
  claimed-cuối, updated = finished; cả hai root/shutdown).
  Run sched-17:35: hist NULL lúc đang chạy; worker hiện tại
  created = claimed. Giới hạn đứng: không bảng audit, không
  suy diễn cơ chế.
- (m) boot hiện tại thuộc T2-315 theo (q)-314. Run
  sched-14:35: claimed-cuối 16:16:22Z, finished 16:16:25Z;
  run sched-17:35: claimed = sched + 1. T7 chỉ đo, không phán.
- **Boot lúc ghi: btime 1797442456 = 17:34:16Z 16/12,
  boot_id `54ee29a0-2f49-45cc-993f-fd5ec29f3704`** — sau boot
  đóng đợt 314 1e5edbca (uptime -s 15:10:27Z 16/12), trước
  sched 315; còn sống lúc ghi. Đánh số reboot/boot chính
  thức thuộc T01/T2/parent.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (40 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round315-t4
  + hidden_files/round315-p3 + hidden_files/round314-t4
  + hidden_files/round314-p3 + hidden_files/round315-t7
  + workspace, mỗi nơi DECODE-ACTIVE + W1-ACTIVE +
  DECODE-MEASURING + W1-MEASURING) — kiểm vắng mặt trong
  cùng lệnh ghi ở mọi lần ghi của T7-315 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` từng marker (không in cảnh
  báo rồi ghi tiếp):
  - Gate #0: quét đọc marker ~17:37Z — 0 marker PRESENT
    (40/40).
  - Gate #1: cùng exec ghi appendix315.py + chạy tự kiểm
    17:37:59Z — CLEAR 40/40, 18 check 0 FAIL.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 40/40 (thời
    điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 40/40
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-315 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-315 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-315: hidden_files/round315-t7/appendix315.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND315_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-315-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #43 + prune + sub-60

- **Tripwire (a) đếm #43 (~17:37Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (59 hàng; oldest sched
  1796816151, newest 1797442551 = run sched-17:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 314 #42 = 0
  (chuỗi đầy đủ ở T7-300 §6 + … + T7-314 §6), đợt này
  #43 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune: KHÔNG prune giữa hai đợt** — tổng 58 → 59
  (= +1 run mới − 0 prune), oldest sched GIỮ 1796816151.
  Hàng cũ nhất b02b0c7d cf 14 thuộc sub-60 — prune tiếp trừ
  sổ sống 1/14; năm hàng kế cf 3/cf 13/cf 13/cf 11/cf 8
  đều thuộc sub-60.
- **Sub-60:** W314 FINAL **55/479** + W315 = 55/480 +
  W316 tạm 56/485 neo §14.2(h)-314 (chốt W315 thuộc
  T1-315/parent; caveat prune b02b0c7d cf 14). Đếm sống nay
  **57/488** (query count/sum cf < 60 trực tiếp) = sổ sống
  314 56/485 + #155 cf-final 3 (1/3), không prune, run
  sched-17:35 chưa finished. Công thức từ sổ sống: run
  sched-17:35 cf-final Z < 60 → 58/(488+Z); Z ≥ 60 →
  57/488; trừ prune nếu chạm hàng sub-60 trước lúc chốt —
  hàng cũ nhất b02b0c7d cf 14 thuộc sub-60 nên prune kế
  tiếp trừ 1/14 (→ 56/474 theo sổ sống).

## §7. Nguồn + bàn giao

- Aggregate 314 §14.2 bản parent: neo chuỗi nhạy 66 /
  SUCCEEDED 4 / F-218 106 / (c2) 48 / worker 65 / họ 58 /
  tripwire #42 = 0 / W314 FINAL 55/479 / W315 = 55/480 /
  W316 tạm 56/485 / (q) parent-314 = 161 — T7-315 dùng làm
  neo và xác nhận sổ sống bằng muse.db tươi (57/488 sau
  +cf3, không prune, khớp từng số).
- T7-314 LIMITS: hồ sơ run sched-14:35 chưa phán lúc đó +
  tripwire #42 + sổ sống 56/485 — nay run đó phán đề xuất
  #155 ở §1–§2.
- **Bàn giao đợt 316:** T7-316/parent phán CA #156 (run
  sched 17:35:51Z 16/12, rid
  `af632542-a4fe-4ffd-8a83-f8d9c8e3e9af`, sched 1797442551,
  hồ sơ §2) khi kết thúc theo phương án A + tripwire (a)
  đếm #44 + theo dõi chuỗi đề xuất (nhạy 67, SUCCEEDED 5,
  F-218 107, (c2) 48, worker 66, họ 58) + sub-60 sống
  57/488 (b02b0c7d cf 14 là hàng cũ nhất toàn bảng, prune
  tiếp chạm sổ sống −1/−14).
- Kit: hidden_files/round315-t7/appendix315.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND315_T7_LIMITS.md) +
  PHASE9_ROUND315_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round315-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
