# ROUND 317 — T7 LIMITS (CA #157 KHÔNG TÍNH NHẠY cf-final 6 SUCCEEDED; TRIPWIRE ĐẾM #45 = 0; SUB-60 SỐNG 59/500)

Đợt 317 mở sched 23:35:51Z 16/12/2026; FREEZE 01:35Z 17/12; hạn
cứng 02:35Z. Boot lúc T7 đọc (~23:38Z):
`0fda70d7-4802-487c-bba8-96b691f10c86`, uptime -s 23:34:48Z
16/12, btime 1797464088 (kiểm trực tiếp boot_id + uptime -s +
/proc/stat; boot đợt 316 lúc aggregate ghi 8374009b đã chết —
đánh số boot/reboot chính thức thuộc T01/T2/parent).
Nguồn: muse.db đọc tươi ~23:38Z 16/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con +
querying.md) + kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND316_LIMITS.md §14.2(h)(q) (parent phán FINAL
#156 KHÔNG TÍNH nhạy cf 6 SUCCEEDED; neo chuỗi: nhạy 68,
SUCCEEDED 6, F-218 108, (c2) 49, worker đổi muộn 67, họ CA
GIỮ 58, tripwire #44 = 0, phantom GIỮ 3, W316 tạm 56/485 chưa
FINAL chờ prune, W317 tạm 57/488, W318 tạm 58/494, sổ sống
58/494, caveat prune b02b0c7d cf 14; (q) parent-316 = 165;
giao T7-317 phán CA #157 + tripwire đếm #45) +
docs/PHASE9_ROUND316_T7_LIMITS.md (hồ sơ run sched-20:35 chưa
phán, sổ sống 58/494) + tự kiểm
`hidden_files/round317-t7/appendix317.py` (22 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #157 KHÔNG TÍNH NHẠY cf 6; TRIPWIRE #45 = 0; SUB-60 SỐNG 59/500

- **CA #157 — RUN SCHED 20:35:51Z 16/12 (đợt 316) KHÔNG TÍNH
  (NHẠY, cf-final 6 s, SUCCEEDED) — ĐỀ XUẤT parent phán
  FINAL.** rid `cceab5d7-ea6f-4257-96ff-74291158a841`; sched
  1797453351 = 20:35:51Z; claimed-cuối 1797460476 =
  22:34:36Z; finished 1797460482 = 22:34:42Z;
  **cf-final = 6 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2)
  cộng); cf không-viết-lại = finished − sched =
  7.131 s (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #157 — ĐỀ XUẤT (neo parent-316):** nhạy
  **68 → 69**; SUCCEEDED **6 → 7**; F-218 **108 → 109**
  (0 event ±2 s quanh claimed-cuối, đếm trực tiếp từ danh
  sách event); (c2) **49 → 50** (cf 6 ∈ [5,9]); worker đổi
  muộn **67 → 68** (hist ≠ worker, hist created = sched + 3,
  worker created = claimed-cuối); họ CA **GIỮ 58**
  (KHÔNG TÍNH không cộng họ).
- **CA #158 — RUN SCHED 23:35:51Z 16/12 (đợt 317) ĐANG CHẠY,
  CHƯA PHÁN.** rid `68ac5481-f034-4bc4-8baf-703844626fec`;
  sched 1797464151 = 23:35:51Z; started = sched; claimed =
  sched + 0 = 1797464151; finished NULL; status running;
  attempt 1; worker
  `6ca05f1d-6ecc-47d7-a303-eb76af4396a7` (created = claimed,
  running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #45:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 61 hàng; oldest sched 1796816151,
  newest 1797464151 = run sched-23:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: sổ sống lúc T7-317 đọc (~23:38Z, query count/sum
  trực tiếp): 59/500** = sổ sống 316 58/494 + #157 cf-final 6
  (1/6), không prune giữa hai đợt. Run sched-23:35 chưa
  finished nên chưa vào sub-60. Chốt W316/W317 thuộc
  T1-317/parent (neo §14.2(h)-316: W316 tạm 56/485 chưa
  FINAL chờ prune, W317 tạm 57/488, W318 tạm 58/494 — thước
  W khác sổ sống, ghi cả hai; sổ sống nay đã gồm cf 6 của
  #157, tức W319 tạm 59/500 theo cùng phép bước, khớp ghi
  chú §14.1-316 run cceab5d7 thuộc W319).
- **Prune giữa hai đợt: KHÔNG prune.** Tổng 60 → 61
  (= +1 run sched-23:35 − 0 prune), oldest sched GIỮ
  1796816151. Hàng cũ nhất vẫn là b02b0c7d cf 14 (THUỘC
  sub-60, đúng caveat §14.2(h)-316) — prune tiếp chạm
  b02b0c7d trừ sổ sống −1/−14 (→ 58/486); năm hàng kế
  cf 3 / cf 13 / cf 13 / cf 11 / cf 8 đều thuộc sub-60.
- **Spawn đợt 317 = 13** (sid 3711–3723, parent worker
  6ca05f1d; created đầu 1797464233 = claimed +82 s, cả 13
  cùng epoch lúc đọc; kiểm ~23:38Z, spawn sau đó thuộc
  T10/parent; sid 3710 không thuộc worker này — ghi nhận,
  không suy). Spawn của hist-worker đợt 316 9dbd894e = 14
  (sid 3696–3709; T7-316 đọc lúc còn 13, sid 3709 sinh sau
  @1797460239); spawn của worker-cuối #157 7c30978b = 0.
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-317-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 23:34:48Z, 0fda70d7) CÒN SỐNG lúc
  ghi; boot đợt 316 lúc aggregate ghi 8374009b đã chết —
  đánh số reboot/boot chính thức thuộc T01/T2/parent, T7
  chỉ đo.**

## §2. Phán CA #157 + hồ sơ #158 (đề xuất)

- **#157** rid `cceab5d7-ea6f-4257-96ff-74291158a841`;
  sched 1797453351 = 20:35:51Z 16/12; status **succeeded**;
  started-cuối 1797456211 = 21:23:31Z (viết lại, sched +
  2.860; T7-316 đọc lúc started = sched, claimed = sched +
  3); claimed-cuối 1797460476 = 22:34:36Z; finished
  1797460482 = 22:34:42Z; **cf-final = 6 s** (< 60 → KHÔNG
  TÍNH; ∈ [5,9] → (c2) 49 → 50); cf không-viết-lại =
  7.131 s (≥ 60 → NHẠY); worker_execution_timed_out
  **false**; attempt 1. Events (5): dispatched eid 16189
  @1797453351 (= sched, detail "scheduled");
  requeued_after_restart eid 16199 @1797456211 (= started-
  cuối, detail "daemon startup recovery"); dispatched eid
  16200 @1797456211 (detail "scheduled");
  reattached_after_restart eid 16201 @1797456211 (detail
  "execute turn already complete (model-output evidence)");
  succeeded eid 16217 @1797460483 (= finished +1 =
  claimed-cuối +7). Event epoch ∈ [claimed−2, claimed+2]
  = [1797460474, 1797460478] = **0** → F-218 cộng. hist
  `9dbd894e-ce88-4499-a4f0-9827fd64ff1f` (created = sched + 3
  1797453354, updated = claimed-cuối 1797460476,
  root/shutdown, spawn 14) ≠ worker
  `7c30978b-8806-4d8f-9b64-136b3b3d7db1` (created =
  claimed-cuối 1797460476, updated = finished 1797460482,
  root/shutdown, spawn 0) → worker đổi muộn cộng (worker
  created khớp claimed-cuối đúng epoch). Terminal signal
  `notify_main_agent` @1797460482 (= finished), producer =
  worker 7c30978b.
- **#158** rid `68ac5481-f034-4bc4-8baf-703844626fec`;
  sched 1797464151 = 23:35:51Z 16/12; status **running**;
  started = sched; claimed = sched + 0; finished NULL;
  worker_execution_timed_out **false**; attempt 1; hist
  NULL; worker duy nhất hiện tại
  `6ca05f1d-6ecc-47d7-a303-eb76af4396a7` (created = claimed,
  root/running, spawn 13 lúc đọc). Events (1): dispatched
  eid 16223 @1797464151 (= sched = claimed, detail
  "scheduled"). Chưa có hàng terminal_signals lúc đọc.
  CHƯA PHÁN — phán khi kết thúc thuộc T7-318/parent.
- **Chuỗi cộng dồn đề xuất (neo parent-316):** sau #157:
  nhạy 68→69; SUCCEEDED 6→7; F-218 108→109; (c2) 49→50;
  worker 67→68; họ GIỮ 58.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-17:35 af632542 (1797442551) →
  sched-20:35 cceab5d7 (1797453351) → sched-23:35 68ac5481
  (1797464151), mỗi bước đúng 10.800 s, không run trung gian
  nào khác (8 hàng mới nhất kiểm trực tiếp). §14.2(q)-316
  giao "T7-317: phán CA #157 + tripwire đếm #45" — khớp
  phương án A, không lệch đánh số đợt này. Gán số xác minh
  từ DB, không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-316
  cho #101–#156; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-317) |
  |---|---|
  | #156 | run sched-17:35 SUCCEEDED cf 6 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-316, T7 xác nhận neo |
  | #157 | run sched-20:35 SUCCEEDED cf 6 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #158 | run sched-23:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 69 |
  | SUCCEEDED | 7 |
  | F-218 | 109 |
  | (c2) | 50 |
  | Họ CA | GIỮ 58 |
  | Worker đổi muộn | 68 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 68 đề xuất ở §2: #157 hist ≠ worker (hist
  created = sched + 3, updated = claimed-cuối; worker
  created = claimed-cuối, updated = finished; cả hai
  root/shutdown). Run sched-23:35: hist NULL lúc đang chạy;
  worker hiện tại created = claimed. Giới hạn đứng: không
  bảng audit, không suy diễn cơ chế.
- (m) boot hiện tại thuộc T2-317 theo (q)-316. Run
  sched-20:35: started-cuối 21:23:31Z (requeue/reattach sau
  restart, event eid 16199–16201), claimed-cuối 22:34:36Z,
  finished 22:34:42Z; run sched-23:35: claimed = sched + 0.
  T7 chỉ đo, không phán.
- **Boot lúc ghi: btime 1797464088 = 23:34:48Z 16/12,
  boot_id `0fda70d7-4802-487c-bba8-96b691f10c86`** (63 s
  trước sched 317) — sau boot đợt 316 lúc aggregate ghi
  8374009b (uptime -s 21:22:40Z 16/12 theo aggregate 316),
  trước sched 317; còn sống lúc ghi. Đánh số reboot/boot
  chính thức thuộc T01/T2/parent.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (40 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round317-t4
  + hidden_files/round317-p3 + hidden_files/round316-t4
  + hidden_files/round316-p3 + hidden_files/round317-t7
  + workspace, mỗi nơi DECODE-ACTIVE + W1-ACTIVE +
  DECODE-MEASURING + W1-MEASURING) — kiểm vắng mặt trong
  cùng lệnh ghi ở mọi lần ghi của T7-317 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` từng marker (không in cảnh
  báo rồi ghi tiếp):
  - Gate #0: quét đọc marker ~23:38:54Z — 0 marker PRESENT
    (40/40).
  - Gate #1: cùng exec ghi appendix317.py + chạy tự kiểm
    23:39:12Z — CLEAR 40/40, 22 check 0 FAIL.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 40/40 (thời
    điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 40/40
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-317 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-317 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-317: hidden_files/round317-t7/appendix317.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND317_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-317-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #45 + prune + sub-60

- **Tripwire (a) đếm #45 (~23:38Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (61 hàng; oldest sched
  1796816151, newest 1797464151 = run sched-23:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 316 #44 = 0
  (chuỗi đầy đủ ở T7-300 §6 + … + T7-316 §6), đợt này
  #45 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune: KHÔNG prune giữa hai đợt** — tổng 60 → 61
  (= +1 run mới − 0 prune), oldest sched GIỮ 1796816151.
  Hàng cũ nhất b02b0c7d cf 14 thuộc sub-60 — prune tiếp trừ
  sổ sống 1/14; năm hàng kế cf 3/cf 13/cf 13/cf 11/cf 8
  đều thuộc sub-60.
- **Sub-60:** W316 tạm **56/485** chưa FINAL + W317 tạm
  57/488 + W318 tạm 58/494 neo §14.2(h)-316 (chốt W316/W317
  thuộc T1-317/parent; caveat prune b02b0c7d cf 14). Đếm
  sống nay **59/500** (query count/sum cf < 60 trực tiếp)
  = sổ sống 316 58/494 + #157 cf-final 6 (1/6), không
  prune, run sched-23:35 chưa finished; theo phép bước W
  thì đây là W319 tạm 59/500. Công thức từ sổ sống: run
  sched-23:35 cf-final Z < 60 → 60/(500+Z); Z ≥ 60 →
  59/500; trừ prune nếu chạm hàng sub-60 trước lúc chốt —
  hàng cũ nhất b02b0c7d cf 14 thuộc sub-60 nên prune kế
  tiếp trừ 1/14 (→ 58/486 theo sổ sống).

## §7. Nguồn + bàn giao

- Aggregate 316 §14.2 bản parent: neo chuỗi nhạy 68 /
  SUCCEEDED 6 / F-218 108 / (c2) 49 / worker 67 / họ 58 /
  tripwire #44 = 0 / W316 tạm 56/485 / W317 tạm 57/488 /
  W318 tạm 58/494 / (q) parent-316 = 165 — T7-317 dùng làm
  neo và xác nhận sổ sống bằng muse.db tươi (59/500 sau
  +cf6, không prune, khớp từng số).
- T7-316 LIMITS: hồ sơ run sched-20:35 chưa phán lúc đó +
  tripwire #44 + sổ sống 58/494 — nay run đó phán đề xuất
  #157 ở §1–§2 (started/claimed đã viết lại sau restart,
  ghi rõ ở §2).
- **Bàn giao đợt 318:** T7-318/parent phán CA #158 (run
  sched 23:35:51Z 16/12, rid
  `68ac5481-f034-4bc4-8baf-703844626fec`, sched 1797464151,
  hồ sơ §2) khi kết thúc theo phương án A + tripwire (a)
  đếm #46 + theo dõi chuỗi đề xuất (nhạy 69, SUCCEEDED 7,
  F-218 109, (c2) 50, worker 68, họ 58) + sub-60 sống
  59/500 (b02b0c7d cf 14 là hàng cũ nhất toàn bảng, prune
  tiếp chạm sổ sống −1/−14).
- Kit: hidden_files/round317-t7/appendix317.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND317_T7_LIMITS.md) +
  PHASE9_ROUND317_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round317-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
