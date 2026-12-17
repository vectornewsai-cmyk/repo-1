# ROUND 314 — T7 LIMITS (CA #154 KHÔNG TÍNH NHẠY cf-final 5 SUCCEEDED; TRIPWIRE ĐẾM #42 = 0; SUB-60 SỐNG 56/485)

Đợt 314 mở sched 14:35:51Z 16/12/2026; FREEZE 16:35Z; hạn cứng
17:35Z. Boot lúc T7 đọc (~14:38Z):
`041842c6-b9e0-41b7-9e31-7d8c3ce1eec2`, uptime -s 14:35:08Z
16/12, btime 1797431708 (kiểm trực tiếp boot_id + uptime -s +
/proc/stat). Nguồn: muse.db đọc tươi ~14:38–14:39Z 16/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND313_LIMITS.md §14.2(h)(q) (parent phán FINAL
#153 KHÔNG TÍNH nhạy cf 7 SUCCEEDED; neo chuỗi: nhạy 65,
SUCCEEDED 3, F-218 105, (c2) 47, worker đổi muộn 64, họ CA
GIỮ 58, tripwire #41 = 0, phantom GIỮ 3, W313 FINAL 55/485,
W314 = 55/479, W315 = 55/480, caveat prune b02b0c7d cf 14
→ 54/466 theo thước W; (q) parent-313 = 159; giao T7-314
phán CA #154 + tripwire đếm #42) +
docs/PHASE9_ROUND313_T7_LIMITS.md (hồ sơ run sched-11:35
chưa phán, sổ sống 57/498) + tự kiểm
`hidden_files/round314-t7/appendix314.py` (16 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #154 KHÔNG TÍNH NHẠY cf 5; TRIPWIRE #42 = 0; SUB-60 SỐNG 56/485

- **CA #154 — RUN SCHED 11:35:51Z 16/12 (đợt 313) KHÔNG TÍNH
  (NHẠY, cf-final 5 s, SUCCEEDED) — ĐỀ XUẤT parent phán
  FINAL.** rid `4d0cb5df-7fcc-464a-9d91-3b4e488ccd7a`; sched
  1797420951 = 11:35:51Z; claimed-cuối 1797427015 =
  13:16:55Z; finished 1797427020 = 13:17:00Z;
  **cf-final = 5 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2) cộng);
  cf không-viết-lại = finished − sched = 6.069 s (≥ 60 →
  NHẠY). Chi tiết §2.
- **Chuỗi sau #154 — ĐỀ XUẤT (neo parent-313):** nhạy
  **65 → 66**; SUCCEEDED **3 → 4**; F-218 **105 → 106**
  (0 event ±2 s quanh claimed-cuối, đếm trực tiếp từ danh
  sách event); (c2) **47 → 48** (cf 5 ∈ [5,9]); worker đổi
  muộn **64 → 65** (hist ≠ worker, hist created = sched,
  worker created = claimed-cuối); họ CA **GIỮ 58**
  (KHÔNG TÍNH không cộng họ).
- **CA #155 — RUN SCHED 14:35:51Z 16/12 (đợt 314) ĐANG CHẠY,
  CHƯA PHÁN.** rid `fe0c06bb-4d1b-4c30-8578-e8c673882ff8`;
  sched 1797431751 = 14:35:51Z; started = sched; claimed =
  sched; finished NULL; status running; attempt 1; worker
  `e7795021-8ecd-4f12-944a-7b68c92108c6` (created = claimed,
  running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #42:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 58 hàng; oldest sched 1796816151,
  newest 1797431751 = run sched-14:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: sổ sống lúc T7-314 đọc (~14:38Z, query count/sum
  trực tiếp): 56/485** = sổ sống 313 57/498 + #154 cf-final 5
  (1/5) − prune 2 hàng cf 12 + cf 6 (−2/−18). Run
  sched-14:35 chưa finished nên chưa vào sub-60. W314 chốt
  thuộc T1-314/parent (neo §14.2(h)-313: W314 = 55/479,
  W315 = 55/480 — thước W khác sổ sống, ghi cả hai).
- **Prune giữa hai đợt: CÓ prune 2 hàng.** Tổng 59 → 58
  (= +1 run sched-14:35 − 2 prune), oldest sched
  1796794551 → 1796816151 (+21.600 s = 2 bước sched). Hai
  hàng bị prune là hai hàng cũ nhất phía T7-313: 4cc87e3e
  cf 12 + hàng kế cf 6, cả hai thuộc sub-60. Hàng cũ nhất
  nay là b02b0c7d cf 14 (THUỘC sub-60, đúng caveat
  §14.2(h)-313) — prune tiếp chạm b02b0c7d trừ sổ sống
  −1/−14 (→ 55/471); bốn hàng kế cf 3 / cf 13 / cf 13 /
  cf 11 đều thuộc sub-60.
- **Spawn đợt 314 = 13** (sid 3666–3678, parent worker
  e7795021; created đầu 1797431839 = claimed +88 s; kiểm
  ~14:38Z, spawn sau đó thuộc T10/parent; sid 3665 không
  thuộc worker này — ghi nhận, không suy). Spawn của
  hist-worker đợt 313 b4befb32 = 14 (sid 3651–3664; T7-313
  đọc lúc còn 13, sid 3664 sinh sau); spawn của worker-cuối
  #154 f414093c = 0.
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-314-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 14:35:08Z, 041842c6) CÒN SỐNG lúc
  ghi; ít nhất một reboot giữa hai đợt (boot đóng đợt 313
  1ad079bb đã chết) — đánh số reboot/boot chính thức thuộc
  T01/T2/parent, T7 chỉ đo.**

## §2. Phán CA #154 + hồ sơ #155 (đề xuất)

- **#154** rid `4d0cb5df-7fcc-464a-9d91-3b4e488ccd7a`;
  sched 1797420951 = 11:35:51Z 16/12; status **succeeded**;
  started hiện tại 1797425562 = 12:52:42Z (epoch requeue sau
  restart, đã viết lại so với started ban đầu = sched mà
  T7-313 ghi); claimed-cuối 1797427015 = 13:16:55Z;
  finished 1797427020 = 13:17:00Z; **cf-final = 5 s**
  (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2) 47 → 48); cf
  không-viết-lại = 6.069 s (≥ 60 → NHẠY);
  worker_execution_timed_out **false**; attempt 1. Events
  (5): dispatched eid 16116 @1797420951 (= sched, detail
  "scheduled"); requeued_after_restart eid 16131
  @1797425563 (detail "daemon startup recovery"); dispatched
  eid 16132 @1797425563 (detail "scheduled");
  reattached_after_restart eid 16133 @1797425563 (detail
  "execute turn already complete (model-output evidence)");
  succeeded eid 16134 @1797427021 (= finished +1). Event
  epoch ∈ [claimed−2, claimed+2] = [1797427013, 1797427017]
  = **0** → F-218 cộng. hist
  `b4befb32-89d5-45f6-b46e-b6544fc7b01a` (created = sched
  1797420951, updated = claimed-cuối 1797427015,
  root/shutdown, spawn 14) ≠ worker
  `f414093c-086f-4846-b46a-86ee85aa3fae` (created =
  claimed-cuối 1797427015, updated = finished 1797427020,
  root/shutdown, spawn 0) → worker đổi muộn cộng (lần này
  worker created khớp claimed-cuối đúng epoch, không lệch
  +1 s như #153). Terminal signal `notify_main_agent`
  @1797427020 (= finished), producer = worker f414093c.
- **#155** rid `fe0c06bb-4d1b-4c30-8578-e8c673882ff8`;
  sched 1797431751 = 14:35:51Z 16/12; status **running**;
  started = sched; claimed = sched; finished NULL;
  worker_execution_timed_out **false**; attempt 1; hist
  NULL; worker duy nhất hiện tại
  `e7795021-8ecd-4f12-944a-7b68c92108c6` (created = claimed,
  root/running, spawn 13 lúc đọc). Events (1): dispatched
  eid 16143 @1797431751 (= claimed đúng epoch, detail
  "scheduled"). Chưa có hàng terminal_signals lúc đọc.
  CHƯA PHÁN — phán khi kết thúc thuộc T7-315/parent.
- **Chuỗi cộng dồn đề xuất (neo parent-313):** sau #154:
  nhạy 65→66; SUCCEEDED 3→4; F-218 105→106; (c2) 47→48;
  worker 64→65; họ GIỮ 58.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-08:35 09a0c201 (1797410151) →
  sched-11:35 4d0cb5df (1797420951) → sched-14:35 fe0c06bb
  (1797431751), mỗi bước đúng 10.800 s, không run trung gian
  nào khác (8 hàng mới nhất kiểm trực tiếp). §14.2(q)-313
  giao "T7-314: phán CA #154 + tripwire đếm #42" — khớp
  phương án A, không lệch đánh số đợt này. Gán số xác minh
  từ DB, không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-313
  cho #101–#153; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-314) |
  |---|---|
  | #153 | run sched-08:35 SUCCEEDED cf 7 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-313, T7 xác nhận neo |
  | #154 | run sched-11:35 SUCCEEDED cf 5 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #155 | run sched-14:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 66 |
  | SUCCEEDED | 4 |
  | F-218 | 106 |
  | (c2) | 48 |
  | Họ CA | GIỮ 58 |
  | Worker đổi muộn | 65 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 65 đề xuất ở §2: #154 hist ≠ worker (hist
  created = sched, updated = claimed-cuối; worker created =
  claimed-cuối, updated = finished; cả hai root/shutdown).
  Run sched-14:35: hist NULL lúc đang chạy; worker hiện tại
  created = claimed. Giới hạn đứng: không bảng audit, không
  suy diễn cơ chế.
- (m) boot hiện tại thuộc T2-314 theo (q)-313. Run
  sched-11:35: claimed-cuối 13:16:55Z, finished 13:17:00Z;
  run sched-14:35: claimed = sched. T7 chỉ đo, không phán.
- **Boot lúc ghi: btime 1797431708 = 14:35:08Z 16/12,
  boot_id `041842c6-b9e0-41b7-9e31-7d8c3ce1eec2`** — sau boot
  đóng đợt 313 1ad079bb (uptime -s 12:51:57Z 16/12), trước
  sched 314; còn sống lúc ghi. Đánh số reboot/boot chính
  thức thuộc T01/T2/parent.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (40 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round314-t4
  + hidden_files/round314-p3 + hidden_files/round313-t4
  + hidden_files/round313-p3 + hidden_files/round314-t7
  + workspace, mỗi nơi DECODE-ACTIVE + W1-ACTIVE +
  DECODE-MEASURING + W1-MEASURING) — kiểm vắng mặt trong
  cùng lệnh ghi ở mọi lần ghi của T7-314 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` từng marker (không in cảnh
  báo rồi ghi tiếp):
  - Gate #0: quét đọc marker 14:38:11Z — 0 marker PRESENT
    (40/40).
  - Gate #1: cùng exec ghi appendix314.py + chạy tự kiểm
    14:39:12Z — CLEAR 40/40, 16 check 0 FAIL.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 40/40 (thời
    điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 40/40
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-314 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-314 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-314: hidden_files/round314-t7/appendix314.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND314_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-314-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #42 + prune + sub-60

- **Tripwire (a) đếm #42 (~14:38Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (58 hàng; oldest sched
  1796816151, newest 1797431751 = run sched-14:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 313 #41 = 0
  (chuỗi đầy đủ ở T7-300 §6 + … + T7-313 §6), đợt này
  #42 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune: CÓ prune 2 hàng giữa hai đợt** — tổng 59 → 58
  (= +1 run mới − 2 prune), oldest sched 1796794551 →
  1796816151 (+21.600 s). Hai hàng bị prune: 4cc87e3e cf 12
  + hàng kế cf 6 (theo thứ tự cũ nhất T7-313 §6), cả hai
  thuộc sub-60. Hàng cũ nhất nay b02b0c7d cf 14 thuộc
  sub-60 — prune tiếp trừ sổ sống 1/14; bốn hàng kế
  cf 3/cf 13/cf 13/cf 11 đều thuộc sub-60.
- **Sub-60:** W313 FINAL **55/485** + W314 = 55/479 +
  W315 = 55/480 neo §14.2(h)-313 (chốt W314 thuộc
  T1-314/parent; caveat prune b02b0c7d cf 14 → 54/466 theo
  thước W). Đếm sống nay **56/485** (query count/sum cf < 60
  trực tiếp) = sổ sống 313 57/498 + #154 cf-final 5 (1/5)
  − prune cf 12 − prune cf 6 (−2/−18), run sched-14:35 chưa
  finished. Công thức từ sổ sống: run sched-14:35 cf-final
  Z < 60 → 57/(485+Z); Z ≥ 60 → 56/485; trừ prune nếu chạm
  hàng sub-60 trước lúc chốt — hàng cũ nhất b02b0c7d cf 14
  thuộc sub-60 nên prune kế tiếp trừ 1/14 (→ 55/471 theo
  sổ sống).

## §7. Nguồn + bàn giao

- Aggregate 313 §14.2 bản parent: neo chuỗi nhạy 65 /
  SUCCEEDED 3 / F-218 105 / (c2) 47 / worker 64 / họ 58 /
  tripwire #41 = 0 / W313 FINAL 55/485 / W314 = 55/479 /
  W315 = 55/480 / (q) parent-313 = 159 — T7-314 dùng làm
  neo và xác nhận sổ sống bằng muse.db tươi (56/485 sau
  +cf5 −prune cf12/cf6, khớp từng số).
- T7-313 LIMITS: hồ sơ run sched-11:35 chưa phán lúc đó +
  tripwire #41 + sổ sống 57/498 — nay run đó phán đề xuất
  #154 ở §1–§2.
- **Bàn giao đợt 315:** T7-315/parent phán CA #155 (run
  sched 14:35:51Z 16/12, rid
  `fe0c06bb-4d1b-4c30-8578-e8c673882ff8`, sched 1797431751,
  hồ sơ §2) khi kết thúc theo phương án A + tripwire (a)
  đếm #43 + theo dõi chuỗi đề xuất (nhạy 66, SUCCEEDED 4,
  F-218 106, (c2) 48, worker 65, họ 58) + sub-60 sống
  56/485 (b02b0c7d cf 14 là hàng cũ nhất toàn bảng, prune
  tiếp chạm sổ sống −1/−14).
- Kit: hidden_files/round314-t7/appendix314.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND314_T7_LIMITS.md) +
  PHASE9_ROUND314_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round314-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
