# ROUND 313 — T7 LIMITS (CA #153 KHÔNG TÍNH NHẠY cf-final 7 SUCCEEDED; TRIPWIRE ĐẾM #41 = 0; SUB-60 SỐNG 57/498)

Đợt 313 mở sched 11:35:51Z 16/12/2026; FREEZE 13:35Z; hạn cứng
14:35Z. Boot lúc T7 đọc (~11:38Z):
`186daf4c-3b63-4a1e-8c56-174db0c7865a`, uptime -s 11:23:24Z
16/12, btime 1797420204 (kiểm trực tiếp boot_id + uptime -s +
/proc/stat). Nguồn: muse.db đọc tươi ~11:38–11:39Z 16/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND312_LIMITS.md §14.2(h)(q) (parent phán FINAL
#152 KHÔNG TÍNH nhạy cf 6 SUCCEEDED; neo chuỗi: nhạy 64,
SUCCEEDED 2, F-218 104, (c2) 46, worker đổi muộn 63, họ CA
GIỮ 58, tripwire #40 = 0, phantom GIỮ 3, W312 FINAL 55/492,
W313 = 55/485, sổ sống 56/491, caveat prune 4cc87e3e cf 12;
(q) parent-312 = 157; giao T7-313 phán CA #153 + tripwire
đếm #41) + docs/PHASE9_ROUND312_T7_LIMITS.md (hồ sơ run
sched-08:35 chưa phán) + tự kiểm
`hidden_files/round313-t7/appendix313.py` (16 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #153 KHÔNG TÍNH NHẠY cf 7; TRIPWIRE #41 = 0; SUB-60 SỐNG 57/498

- **CA #153 — RUN SCHED 08:35:51Z 16/12 (đợt 312) KHÔNG TÍNH
  (NHẠY, cf-final 7 s, SUCCEEDED) — ĐỀ XUẤT parent phán
  FINAL.** rid `09a0c201-06fe-4692-bffc-a543e88d790e`; sched
  1797410151 = 08:35:51Z; claimed-cuối 1797416623 =
  10:23:43Z; finished 1797416630 = 10:23:50Z;
  **cf-final = 7 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2) cộng);
  cf không-viết-lại = finished − sched = 6.479 s (≥ 60 →
  NHẠY). Chi tiết §2.
- **Chuỗi sau #153 — ĐỀ XUẤT (neo parent-312):** nhạy
  **64 → 65**; SUCCEEDED **2 → 3**; F-218 **104 → 105**
  (0 event ±2 s quanh claimed-cuối, đếm trực tiếp từ danh
  sách event); (c2) **46 → 47** (cf 7 ∈ [5,9]); worker đổi
  muộn **63 → 64** (hist ≠ worker, hist created = sched,
  worker created = claimed-cuối +1); họ CA **GIỮ 58**
  (KHÔNG TÍNH không cộng họ).
- **CA #154 — RUN SCHED 11:35:51Z 16/12 (đợt 313) ĐANG CHẠY,
  CHƯA PHÁN.** rid `4d0cb5df-7fcc-464a-9d91-3b4e488ccd7a`;
  sched 1797420951 = 11:35:51Z; started = sched; claimed =
  sched; finished NULL; status running; attempt 1; worker
  `b4befb32-89d5-45f6-b46e-b6544fc7b01a` (created = claimed,
  running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #41:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 59 hàng; oldest sched 1796794551,
  newest 1797420951 = run sched-11:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: sổ sống lúc T7-313 đọc (~11:38Z, query count/sum
  trực tiếp): 57/498** = sổ sống 312 56/491 + #153 cf-final 7
  (1/7), không prune giữa hai đợt. Run sched-11:35 chưa
  finished nên chưa vào sub-60. W313 chốt thuộc
  T1-313/parent (neo §14.2(h)-312: W313 = 55/485).
- **Prune giữa hai đợt: KHÔNG prune.** Tổng 58 → 59 đúng
  +1 run (sched 11:35) kể từ lần đọc T7-312, oldest sched
  GIỮ 1796794551. Hàng cũ nhất vẫn là 4cc87e3e (sched
  1796794551, cf 12, THUỘC sub-60) — prune tiếp chạm
  4cc87e3e sẽ trừ sub-60 sống −1/−12 (→ 56/486); bốn hàng
  kế cf 6 / cf 14 / cf 3 / cf 13 đều thuộc sub-60.
- **Spawn đợt 313 = 13** (sid 3651–3663, parent worker
  b4befb32; created đầu 1797421037 = claimed +86 s; kiểm
  ~11:38Z, spawn sau đó thuộc T10/parent; sid 3650 không
  thuộc worker này — ghi nhận, không suy). Spawn của
  hist-worker đợt 312 87f3a4ba = 14 (sid 3636–3649; T7-312
  đọc lúc còn 13, sid 3649 sinh sau); spawn của worker-cuối
  #153 6fd3ecb4 = 0.
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-313-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 11:23:24Z, 186daf4c) CÒN SỐNG lúc
  ghi; ít nhất một reboot giữa hai đợt (boot đóng đợt 312
  fa341ec0 đã chết) — đánh số reboot/boot chính thức thuộc
  T01/T2/parent, T7 chỉ đo.**

## §2. Phán CA #153 + hồ sơ #154 (đề xuất)

- **#153** rid `09a0c201-06fe-4692-bffc-a543e88d790e`;
  sched 1797410151 = 08:35:51Z 16/12; status **succeeded**;
  started hiện tại 1797413922 = 09:38:42Z (epoch requeue sau
  restart, đã viết lại so với started ban đầu = sched mà
  T7-312 ghi); claimed-cuối 1797416623 = 10:23:43Z;
  finished 1797416630 = 10:23:50Z; **cf-final = 7 s**
  (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2) 46 → 47); cf
  không-viết-lại = 6.479 s (≥ 60 → NHẠY);
  worker_execution_timed_out **false**; attempt 1. Events
  (5): dispatched eid 16084 @1797410151 (= sched, detail
  "scheduled"); requeued_after_restart eid 16094
  @1797413923 (detail "daemon startup recovery"); dispatched
  eid 16095 @1797413923 (detail "scheduled");
  reattached_after_restart eid 16096 @1797413923 (detail
  "execute turn already complete (model-output evidence)");
  succeeded eid 16106 @1797416630 (= finished). Event
  epoch ∈ [claimed−2, claimed+2] = [1797416621, 1797416625]
  = **0** → F-218 cộng. hist
  `87f3a4ba-e1b3-4919-a647-2f0b5f3a066e` (created = sched
  1797410151, updated = claimed-cuối 1797416623,
  root/shutdown, spawn 14) ≠ worker
  `6fd3ecb4-fb8b-4e5c-b647-5a4e8096a634` (created =
  claimed-cuối +1 1797416624, updated = finished −1
  1797416629, root/shutdown, spawn 0) → worker đổi muộn
  cộng, caveat worker created lệch +1 s so với claimed-cuối
  (cùng mẫu hist = worker ban đầu). Terminal signal
  `notify_main_agent` @1797416629 (= finished −1), producer =
  worker 6fd3ecb4.
- **#154** rid `4d0cb5df-7fcc-464a-9d91-3b4e488ccd7a`;
  sched 1797420951 = 11:35:51Z 16/12; status **running**;
  started = sched; claimed = sched; finished NULL;
  worker_execution_timed_out **false**; attempt 1; hist
  NULL; worker duy nhất hiện tại
  `b4befb32-89d5-45f6-b46e-b6544fc7b01a` (created = claimed,
  root/running, spawn 13 lúc đọc). Events (1): dispatched
  eid 16116 @1797420951 (= claimed đúng epoch, detail
  "scheduled"). Chưa có hàng terminal_signals lúc đọc.
  CHƯA PHÁN — phán khi kết thúc thuộc T7-314/parent.
- **Chuỗi cộng dồn đề xuất (neo parent-312):** sau #153:
  nhạy 64→65; SUCCEEDED 2→3; F-218 104→105; (c2) 46→47;
  worker 63→64; họ GIỮ 58.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-02:35 fe6c21be (1797388551) →
  sched-05:35 bf9fabfa (1797399351) → sched-08:35 09a0c201
  (1797410151) → sched-11:35 4d0cb5df (1797420951), mỗi bước
  đúng 10.800 s, không run trung gian nào khác (8 hàng mới
  nhất kiểm trực tiếp). §14.2(q)-312 giao "T7-313: phán CA
  #153 + tripwire đếm #41" — khớp phương án A, không lệch
  đánh số đợt này. Gán số xác minh từ DB, không tin brief
  suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-312
  cho #101–#152; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-313) |
  |---|---|
  | #152 | run sched-05:35 SUCCEEDED cf 6 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-312, T7 xác nhận neo |
  | #153 | run sched-08:35 SUCCEEDED cf 7 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #154 | run sched-11:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 65 |
  | SUCCEEDED | 3 |
  | F-218 | 105 |
  | (c2) | 47 |
  | Họ CA | GIỮ 58 |
  | Worker đổi muộn | 64 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 64 đề xuất ở §2: #153 hist ≠ worker (hist
  created = sched, updated = claimed-cuối; worker created =
  claimed-cuối +1, updated = finished −1; cả hai
  root/shutdown) — caveat lệch +1 s ghi rõ ở §2. Run
  sched-11:35: hist NULL lúc đang chạy; worker hiện tại
  created = claimed. Giới hạn đứng: không bảng audit, không
  suy diễn cơ chế.
- (m) boot hiện tại thuộc T2-313 theo (q)-312. Run
  sched-08:35: claimed-cuối 10:23:43Z, finished 10:23:50Z;
  run sched-11:35: claimed = sched. T7 chỉ đo, không phán.
- **Boot lúc ghi: btime 1797420204 = 11:23:24Z 16/12,
  boot_id `186daf4c-3b63-4a1e-8c56-174db0c7865a`** — sau boot
  đóng đợt 312 fa341ec0 (uptime -s 09:37:57Z 16/12), trước
  sched 313; còn sống lúc ghi. Đánh số reboot/boot chính
  thức thuộc T01/T2/parent.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (40 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round313-t4
  + hidden_files/round313-p3 + hidden_files/round312-t4
  + hidden_files/round312-p3 + hidden_files/round313-t7
  + workspace, mỗi nơi DECODE-ACTIVE + W1-ACTIVE +
  DECODE-MEASURING + W1-MEASURING) — kiểm vắng mặt trong
  cùng lệnh ghi ở mọi lần ghi của T7-313 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` từng marker (không in cảnh
  báo rồi ghi tiếp):
  - Gate #0: quét đọc marker 11:38:55Z — 0 marker PRESENT
    (40/40).
  - Gate #1: cùng exec ghi appendix313.py + chạy tự kiểm
    11:39:28Z — CLEAR 40/40, 16 check 0 FAIL.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 40/40 (thời
    điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 40/40
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-313 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-313 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-313: hidden_files/round313-t7/appendix313.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND313_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-313-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #41 + prune + sub-60

- **Tripwire (a) đếm #41 (~11:38Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (59 hàng; oldest sched
  1796794551, newest 1797420951 = run sched-11:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 312 #40 = 0
  (chuỗi đầy đủ ở T7-300 §6 + … + T7-312 §6), đợt này
  #41 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune: không prune giữa hai đợt** — tổng 58 → 59 đúng
  +1 run mới, oldest sched GIỮ 1796794551. Hàng cũ nhất
  vẫn là 4cc87e3e cf 12 thuộc sub-60 — prune tiếp sẽ chạm
  sub-60 −1/−12; bốn hàng kế cf 6/cf 14/cf 3/cf 13 đều
  thuộc sub-60.
- **Sub-60:** W312 FINAL **55/492** + W313 = 55/485 neo
  §14.2(h)-312 (chốt W313 thuộc T1-313/parent). Đếm sống nay
  **57/498** (query count/sum cf < 60 trực tiếp) = sổ sống
  312 56/491 + #153 cf-final 7 (1/7), không prune, run
  sched-11:35 chưa finished. Công thức từ sổ sống: run
  sched-11:35 cf-final Z < 60 → 58/(498+Z); Z ≥ 60 →
  57/498; trừ prune nếu chạm hàng sub-60 trước lúc chốt —
  hàng cũ nhất 4cc87e3e cf 12 thuộc sub-60 nên prune kế
  tiếp trừ 1/12 (→ 56/486).

## §7. Nguồn + bàn giao

- Aggregate 312 §14.2 bản parent: neo chuỗi nhạy 64 /
  SUCCEEDED 2 / F-218 104 / (c2) 46 / worker 63 / họ 58 /
  tripwire #40 = 0 / W312 FINAL 55/492 / W313 = 55/485 /
  sổ sống 56/491 / (q) parent-312 = 157 — T7-313 dùng làm
  neo và xác nhận sổ sống bằng muse.db tươi (57/498 sau
  +cf7, không prune, 0 lệch).
- T7-312 LIMITS: hồ sơ run sched-08:35 chưa phán lúc đó +
  tripwire #40 — nay run đó phán đề xuất #153 ở §1–§2.
- **Bàn giao đợt 314:** T7-314/parent phán CA #154 (run
  sched 11:35:51Z 16/12, rid
  `4d0cb5df-7fcc-464a-9d91-3b4e488ccd7a`, sched 1797420951,
  hồ sơ §2) khi kết thúc theo phương án A + tripwire (a)
  đếm #42 + theo dõi chuỗi đề xuất (nhạy 65, SUCCEEDED 3,
  F-218 105, (c2) 47, worker 64, họ 58) + sub-60 sống
  57/498 (4cc87e3e cf 12 vẫn là hàng cũ nhất toàn bảng,
  prune tiếp chạm sub-60 −1/−12).
- Kit: hidden_files/round313-t7/appendix313.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND313_T7_LIMITS.md) +
  PHASE9_ROUND313_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round313-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
