# ROUND 312 — T7 LIMITS (CA #152 KHÔNG TÍNH NHẠY cf-final 6 SUCCEEDED; TRIPWIRE ĐẾM #40 = 0; SUB-60 SỐNG 56/491)

Đợt 312 mở sched 08:35:51Z 16/12/2026; FREEZE 10:35Z; hạn cứng
11:35Z. Boot lúc worker mở đợt / T7 đọc (~08:38Z):
`8be502ea-dd30-44e9-9f03-391b3f9988a2`, uptime -s 08:35:01Z
16/12, btime 1797410101 (kiểm trực tiếp boot_id + uptime -s +
/proc/stat). Nguồn: muse.db đọc tươi ~08:38–08:39Z 16/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND311_LIMITS.md §14.2(h)(q) (parent phán FINAL
#151 KHÔNG TÍNH nhạy cf 7 SUCCEEDED; neo chuỗi: nhạy 63,
SUCCEEDED 1, F-218 103, (c2) 45, worker đổi muộn 62, họ CA
GIỮ 58, tripwire #39 = 0, phantom GIỮ 3, W311 FINAL 56/510,
W312 = 55/492, sổ sống 55/485, caveat prune 4cc87e3e cf 12;
(q) parent-311 = 155; giao T7-312 phán CA #152 + tripwire
đếm #40) + docs/PHASE9_ROUND311_T7_LIMITS.md (hồ sơ run
sched-05:35 chưa phán) + tự kiểm
`hidden_files/round312-t7/appendix312.py` (15 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #152 KHÔNG TÍNH NHẠY cf 6; TRIPWIRE #40 = 0; SUB-60 SỐNG 56/491

- **CA #152 — RUN SCHED 05:35:51Z 16/12 (đợt 311) KHÔNG TÍNH
  (NHẠY, cf-final 6 s, SUCCEEDED) — ĐỀ XUẤT parent phán
  FINAL.** rid `bf9fabfa-1318-447e-91d9-26286e26045c`; sched
  1797399351 = 05:35:51Z; claimed-cuối 1797406151 =
  07:29:11Z; finished 1797406157 = 07:29:17Z;
  **cf-final = 6 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2) cộng);
  cf không-viết-lại = finished − sched = 6.806 s (≥ 60 →
  NHẠY). Chi tiết §2.
- **Chuỗi sau #152 — ĐỀ XUẤT (neo parent-311):** nhạy
  **63 → 64**; SUCCEEDED **1 → 2**; F-218 **103 → 104**
  (0 event ±2 s quanh claimed-cuối, đếm trực tiếp từ danh
  sách event); (c2) **45 → 46** (cf 6 ∈ [5,9]); worker đổi
  muộn **62 → 63** (hist ≠ worker, hist created = sched +6,
  worker created = claimed-cuối); họ CA **GIỮ 58** (KHÔNG
  TÍNH không cộng họ).
- **CA #153 — RUN SCHED 08:35:51Z 16/12 (đợt 312) ĐANG CHẠY,
  CHƯA PHÁN.** rid `09a0c201-06fe-4692-bffc-a543e88d790e`;
  sched 1797410151 = 08:35:51Z; started = sched; claimed =
  sched; finished NULL; status running; attempt 1; worker
  `87f3a4ba-e1b3-4919-a647-2f0b5f3a066e` (created = claimed,
  running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #40:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 58 hàng; oldest sched 1796794551,
  newest 1797410151 = run sched-08:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: sổ sống lúc T7-312 đọc (~08:39Z, query count/sum
  trực tiếp): 56/491** = sổ sống 311 55/485 + #152 cf-final 6
  (1/6), không prune giữa hai đợt. Run sched-08:35 chưa
  finished nên chưa vào sub-60. W312 chốt thuộc
  T1-312/parent (neo §14.2(h)-311: W312 = 55/492).
- **Prune giữa hai đợt: KHÔNG prune.** Tổng 57 → 58 đúng
  +1 run (sched 08:35) kể từ lần đọc T7-311, oldest sched
  GIỮ 1796794551. Hàng cũ nhất vẫn là 4cc87e3e (sched
  1796794551, cf 12, THUỘC sub-60) — prune tiếp chạm
  4cc87e3e sẽ trừ sub-60 sống −1/−12 (→ 55/479); bốn hàng
  kế cf 6 / cf 14 / cf 3 / cf 13 đều thuộc sub-60.
- **Spawn đợt 312 = 13** (sid 3636–3648, parent worker
  87f3a4ba; created đầu 1797410260 = claimed +109 s; kiểm
  ~08:39Z, spawn sau đó thuộc T10/parent; sid 3635 không
  thuộc worker này — ghi nhận, không suy). Spawn của
  hist-worker đợt 311 b7232784 = 14 (sid 3621–3634; T7-311
  đọc lúc còn 13, sid 3634 sinh sau); spawn của worker-cuối
  #152 9b445ac7 = 0.
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-312-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 08:35:01Z, 8be502ea) CÒN SỐNG lúc
  ghi; ít nhất một reboot giữa hai đợt (boot mở đợt 311
  a3cc344b đã chết) — đánh số reboot/boot chính thức thuộc
  T01/T2/parent, T7 chỉ đo.**

## §2. Phán CA #152 + hồ sơ #153 (đề xuất)

- **#152** rid `bf9fabfa-1318-447e-91d9-26286e26045c`;
  sched 1797399351 = 05:35:51Z 16/12; status **succeeded**;
  started hiện tại 1797403320 = 06:42:00Z (epoch requeue sau
  restart, đã viết lại so với started ban đầu sched +5 mà
  T7-311 ghi); claimed-cuối 1797406151 = 07:29:11Z;
  finished 1797406157 = 07:29:17Z; **cf-final = 6 s**
  (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2) 45 → 46); cf
  không-viết-lại = 6.806 s (≥ 60 → NHẠY);
  worker_execution_timed_out **false**; attempt 1. Events
  (5): dispatched eid 16053 @1797399357 (= sched +6, detail
  "scheduled"); requeued_after_restart eid 16066
  @1797403320 (detail "daemon startup recovery"); dispatched
  eid 16067 @1797403320 (detail "scheduled");
  reattached_after_restart eid 16068 @1797403320 (detail
  "execute turn already complete (model-output evidence)");
  succeeded eid 16075 @1797406158 (= finished +1). Event
  epoch ∈ [claimed−2, claimed+2] = [1797406149, 1797406153]
  = **0** → F-218 cộng. hist
  `b7232784-8943-48fd-9306-72da9cb173fc` (created =
  sched +6 1797399357, updated = claimed-cuối 1797406151,
  root/shutdown, spawn 14) ≠ worker
  `9b445ac7-d2d3-4448-bcae-382ad21a460f` (created =
  claimed-cuối 1797406151, updated = finished 1797406157,
  root/shutdown, spawn 0) → worker đổi muộn cộng, caveat
  hist created lệch +6 s so với sched (nhỏ hơn caveat #149
  +176 s, cùng mẫu hist = worker ban đầu). Terminal signal
  `notify_main_agent` @1797406157 (= finished), producer =
  worker 9b445ac7.
- **#153** rid `09a0c201-06fe-4692-bffc-a543e88d790e`;
  sched 1797410151 = 08:35:51Z 16/12; status **running**;
  started = sched; claimed = sched; finished NULL;
  worker_execution_timed_out **false**; attempt 1; hist
  NULL; worker duy nhất hiện tại
  `87f3a4ba-e1b3-4919-a647-2f0b5f3a066e` (created = claimed,
  root/running, spawn 13 lúc đọc). Events (1): dispatched
  eid 16084 @1797410151 (= claimed đúng epoch, detail
  "scheduled"). Chưa có hàng terminal_signals lúc đọc.
  CHƯA PHÁN — phán khi kết thúc thuộc T7-313/parent.
- **Chuỗi cộng dồn đề xuất (neo parent-311):** sau #152:
  nhạy 63→64; SUCCEEDED 1→2; F-218 103→104; (c2) 45→46;
  worker 62→63; họ GIỮ 58.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-23:35 83721f46 (1797377751) →
  sched-02:35 fe6c21be (1797388551) → sched-05:35 bf9fabfa
  (1797399351) → sched-08:35 09a0c201 (1797410151), mỗi bước
  đúng 10.800 s, không run trung gian nào khác (8 hàng mới
  nhất kiểm trực tiếp). §14.2(q)-311 giao "T7-312: phán CA
  #152 + tripwire đếm #40" — khớp phương án A, không lệch
  đánh số đợt này. Gán số xác minh từ DB, không tin brief
  suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-311
  cho #101–#151; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-312) |
  |---|---|
  | #151 | run sched-02:35 SUCCEEDED cf 7 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-311, T7 xác nhận neo |
  | #152 | run sched-05:35 SUCCEEDED cf 6 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #153 | run sched-08:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 64 |
  | SUCCEEDED | 2 |
  | F-218 | 104 |
  | (c2) | 46 |
  | Họ CA | GIỮ 58 |
  | Worker đổi muộn | 63 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 63 đề xuất ở §2: #152 hist ≠ worker (hist
  created = sched +6, updated = claimed-cuối; worker created
  = claimed-cuối, updated = finished; cả hai root/shutdown)
  — caveat lệch +6 s ghi rõ ở §2. Run sched-08:35: hist NULL
  lúc đang chạy; worker hiện tại created = claimed. Giới
  hạn đứng: không bảng audit, không suy diễn cơ chế.
- (m) boot hiện tại thuộc T2-312 theo (q)-311. Run
  sched-05:35: claimed-cuối 07:29:11Z, finished 07:29:17Z;
  run sched-08:35: claimed = sched. T7 chỉ đo, không phán.
- **Boot lúc ghi: btime 1797410101 = 08:35:01Z 16/12,
  boot_id `8be502ea-dd30-44e9-9f03-391b3f9988a2`** — sau boot
  mở đợt 311 a3cc344b (uptime -s 05:14:59Z 16/12), trước
  sched 312; còn sống lúc ghi. Đánh số reboot/boot chính
  thức thuộc T01/T2/parent.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (40 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round312-t4
  + hidden_files/round312-p3 + hidden_files/round311-t4
  + hidden_files/round311-p3 + hidden_files/round312-t7
  + workspace, mỗi nơi DECODE-ACTIVE + W1-ACTIVE +
  DECODE-MEASURING + W1-MEASURING; thư mục round312-t4
  chưa tồn tại lúc kiểm nên 4 đường đó vắng mặt hiển
  nhiên) — kiểm vắng mặt trong cùng lệnh ghi ở mọi lần
  ghi của T7-312 bằng vòng lặp `{ [ ! -e "$m" ] || exit 1; }`
  từng marker (không in cảnh báo rồi ghi tiếp):
  - Gate #0: quét đọc marker 08:38:54Z — 0 marker PRESENT
    (40/40).
  - Gate #1: cùng exec ghi appendix312.py + chạy tự kiểm
    08:39:38Z — CLEAR 40/40.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 40/40 (thời
    điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 40/40
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-312 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-312 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-312: hidden_files/round312-t7/appendix312.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND312_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-312-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #40 + prune + sub-60

- **Tripwire (a) đếm #40 (~08:39Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (58 hàng; oldest sched
  1796794551, newest 1797410151 = run sched-08:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 311 #39 = 0
  (chuỗi đầy đủ ở T7-300 §6 + … + T7-311 §6), đợt này
  #40 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune: không prune giữa hai đợt** — tổng 57 → 58 đúng
  +1 run mới, oldest sched GIỮ 1796794551. Hàng cũ nhất
  vẫn là 4cc87e3e cf 12 thuộc sub-60 — prune tiếp sẽ chạm
  sub-60 −1/−12; bốn hàng kế cf 6/cf 14/cf 3/cf 13 đều
  thuộc sub-60.
- **Sub-60:** W311 FINAL **56/510** + W312 = 55/492 neo
  §14.2(h)-311 (chốt W312 thuộc T1-312/parent). Đếm sống nay
  **56/491** (query count/sum cf < 60 trực tiếp) = sổ sống
  311 55/485 + #152 cf-final 6 (1/6), không prune, run
  sched-08:35 chưa finished. Công thức từ sổ sống: run
  sched-08:35 cf-final Z < 60 → 57/(491+Z); Z ≥ 60 →
  56/491; trừ prune nếu chạm hàng sub-60 trước lúc chốt —
  hàng cũ nhất 4cc87e3e cf 12 thuộc sub-60 nên prune kế
  tiếp trừ 1/12 (→ 55/479).

## §7. Nguồn + bàn giao

- Aggregate 311 §14.2 bản parent: neo chuỗi nhạy 63 /
  SUCCEEDED 1 / F-218 103 / (c2) 45 / worker 62 / họ 58 /
  tripwire #39 = 0 / W311 FINAL 56/510 / W312 = 55/492 /
  sổ sống 55/485 / (q) parent-311 = 155 — T7-312 dùng làm
  neo và xác nhận sổ sống bằng muse.db tươi (56/491 sau
  +cf6, không prune, 0 lệch).
- T7-311 LIMITS: hồ sơ run sched-05:35 chưa phán lúc đó +
  tripwire #39 — nay run đó phán đề xuất #152 ở §1–§2.
- **Bàn giao đợt 313:** T7-313/parent phán CA #153 (run
  sched 08:35:51Z 16/12, rid
  `09a0c201-06fe-4692-bffc-a543e88d790e`, sched 1797410151,
  hồ sơ §2) khi kết thúc theo phương án A + tripwire (a)
  đếm #41 + theo dõi chuỗi đề xuất (nhạy 64, SUCCEEDED 2,
  F-218 104, (c2) 46, worker 63, họ 58) + sub-60 sống
  56/491 (4cc87e3e cf 12 vẫn là hàng cũ nhất toàn bảng,
  prune tiếp chạm sub-60 −1/−12).
- Kit: hidden_files/round312-t7/appendix312.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND312_T7_LIMITS.md) +
  PHASE9_ROUND312_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round312-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
