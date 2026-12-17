# ROUND 318 — T7 LIMITS (CA #158 KHÔNG TÍNH NHẠY cf-final 9 SUCCEEDED; TRIPWIRE ĐẾM #46 = 0; SUB-60 SỐNG 60/509; ĐÍNH CHÍNH §14.2(h)-317)

Đợt 318 mở sched 02:35:51Z 17/12/2026; FREEZE 04:35Z; hạn
cứng 05:35Z. Boot lúc T7 đọc (~02:39Z):
`96442d6f-563f-4777-9c6f-134b5e2c1318`, uptime -s 02:30:51Z
17/12, btime 1797474651 (kiểm trực tiếp boot_id + uptime -s +
/proc/stat; boot đợt 317 0fda70d7 đã chết — đánh số
boot/reboot chính thức thuộc T01/T2/parent).
Nguồn: muse.db đọc tươi ~02:38–02:39Z 17/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con +
querying.md) + kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND317_LIMITS.md §14.2(h)(p)(q) (parent ghi
#157 KHÔNG TÍNH nhạy cf-final 9 SUCCEEDED, chuỗi nhạy 69,
SUCCEEDED 7, F-218 109, (c2) 50, worker đổi muộn 68, họ CA
GIỮ 58, tripwire #45 = 0, phantom GIỮ 3, W316 tạm 56/485 +
W317 tạm 57/488 chưa FINAL chờ prune, W318 tạm 58/494,
W319 tạm 59/500, sổ sống 59/500, caveat prune b02b0c7d
cf 14; (q) parent-317 = 167; giao T7-318 phán CA #158 +
tripwire đếm #46) + docs/PHASE9_ROUND317_T7_LIMITS.md (hồ sơ
run sched-23:35 chưa phán, #157 cf-final 6, sổ sống 59/500)
+ tự kiểm `hidden_files/round318-t7/appendix318.py`
(24 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #158 KHÔNG TÍNH NHẠY cf 9; TRIPWIRE #46 = 0; SUB-60 SỐNG 60/509

- **CA #158 — RUN SCHED 23:35:51Z 16/12 (đợt 317) KHÔNG TÍNH
  (NHẠY, cf-final 9 s, SUCCEEDED) — ĐỀ XUẤT parent phán
  FINAL.** rid `68ac5481-f034-4bc4-8baf-703844626fec`; sched
  1797464151 = 23:35:51Z; claimed-cuối 1797470895 =
  01:28:15Z 17/12; finished 1797470904 = 01:28:24Z;
  **cf-final = 9 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2)
  cộng); cf không-viết-lại = finished − sched =
  6.753 s (≥ 60 → NHẠY). Chi tiết §2.
- **ĐÍNH CHÍNH §14.2(h)(p)-317 — ĐỀ XUẤT parent ghi nhận:**
  số parent kiểm trực tiếp ở (h)-317 (sched epoch
  1797464151, claimed 1797470895, finished 1797470904,
  cf-final 9, hist 6ca05f1d) là số của **#158 (sched
  23:35:51Z)**, không phải #157 (sched 20:35:51Z =
  1797453351, claimed-cuối 1797460476, finished
  1797460482, **cf-final 6** theo DB tươi đợt này, khớp
  T7-317). (p)(4)-317 "cf-final parent kiểm 9 s (lane ghi
  6 s — parent số thắng)" vì vậy trộn hai run: cả hai số
  đều đúng, mỗi số một run. Hệ quả chuỗi: (h)-317 đã cộng
  **một** bước (nhạy 68 → 69, SUCCEEDED 6 → 7, F-218
  108 → 109, (c2) 49 → 50, worker 67 → 68, họ GIỮ 58)
  bằng số của #158 dưới nhãn #157; cộng thêm bước còn
  lại của run kia thì tổng đúng sau **cả #157 + #158** là
  nhạy **70**, SUCCEEDED **8**, F-218 **110**, (c2)
  **51**, worker đổi muộn **69**, họ CA **GIỮ 58**
  (neo parent-316: 68/6/108/49/67/58; mỗi run +1 mọi
  chuỗi trừ họ). T7-318 **không** đề xuất cộng hai bước
  nữa từ mốc parent-317 đã ghi — chỉ +1 mỗi chuỗi (trừ
  họ) từ mốc đó, kèm sửa nhãn/cf ở trên. Parent phán
  FINAL cách ghi đính chính.
- **CA #159 — RUN SCHED 02:35:51Z 17/12 (đợt 318) ĐANG CHẠY,
  CHƯA PHÁN.** rid `1395210d-81cd-42f4-bce2-cdbd71776fb2`;
  sched 1797474951 = 02:35:51Z; started = sched; claimed =
  sched + 0; finished NULL; status running; attempt 1;
  worker `b591e522-a152-4f49-abc1-1c359dcb07f3` (created =
  claimed, running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #46:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 62 hàng; oldest sched 1796816151,
  newest 1797474951 = run sched-02:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: sổ sống lúc T7-318 đọc (~02:38Z, query count/sum
  trực tiếp): 60/509** = sổ sống 317 59/500 + #158 cf-final
  9 (1/9), không prune giữa hai đợt. Run sched-02:35 chưa
  finished nên chưa vào sub-60. Chốt W316/W317/W318 thuộc
  T1-318/parent (neo §14.2(h)-317: W316 tạm 56/485 + W317
  tạm 57/488 chưa FINAL chờ prune, W318 tạm 58/494, W319
  tạm 59/500 — thước W khác sổ sống, ghi cả hai; sổ sống
  nay đã gồm cf 9 của #158, tức W320 tạm 60/509 theo cùng
  phép bước).
- **Prune giữa hai đợt: KHÔNG prune.** Tổng 61 → 62
  (= +1 run sched-02:35 − 0 prune), oldest sched GIỮ
  1796816151. Hàng cũ nhất vẫn là b02b0c7d cf 14 (THUỘC
  sub-60, đúng caveat §14.2(h)-317) — prune tiếp chạm
  b02b0c7d trừ sổ sống −1/−14 (→ 59/495); năm hàng kế
  cf 3 / cf 13 / cf 13 / cf 11 / cf 8 đều thuộc sub-60.
- **Spawn đợt 318 = 13** (sid 3726–3738, parent worker
  b591e522; created đầu 1797475011 = claimed +60 s, cả 13
  cùng epoch lúc đọc; kiểm ~02:38Z, spawn sau đó thuộc
  T10/parent; sid 3725 không thuộc worker này — ghi nhận,
  không suy). Spawn của hist-worker đợt 317 6ca05f1d = 14
  (sid 3711–3724; T7-317 đọc lúc còn 13, sid 3724 sinh sau
  @1797470591); spawn của worker-cuối #158 5542dd0f = 0.
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-318-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 02:30:51Z, 96442d6f) CÒN SỐNG lúc
  ghi; boot đợt 317 0fda70d7 đã chết — đánh số reboot/boot
  chính thức thuộc T01/T2/parent, T7 chỉ đo.**

## §2. Phán CA #158 + hồ sơ #159 (đề xuất)

- **#158** rid `68ac5481-f034-4bc4-8baf-703844626fec`;
  sched 1797464151 = 23:35:51Z 16/12; status **succeeded**;
  started 1797464151 = sched (không viết lại ở cột started;
  claimed bị viết lại); claimed-cuối 1797470895 =
  01:28:15Z 17/12; finished 1797470904 = 01:28:24Z;
  **cf-final = 9 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2)
  cộng một bước); cf không-viết-lại = 6.753 s (≥ 60 →
  NHẠY); worker_execution_timed_out **false**; attempt 1.
  Events (2): dispatched eid 16223 @1797464151 (= sched,
  detail "scheduled"); succeeded eid 16239 @1797470904
  (= finished = claimed-cuối +9). Event epoch ∈
  [claimed−2, claimed+2] = [1797470893, 1797470897] = **0**
  → F-218 cộng một bước. hist
  `6ca05f1d-6ecc-47d7-a303-eb76af4396a7` (created = sched
  1797464151, updated = claimed-cuối 1797470895,
  root/shutdown, spawn 14) ≠ worker
  `5542dd0f-c8e3-4ee8-934c-9d3d0ce5d2a1` (created =
  claimed-cuối 1797470895, updated = finished 1797470904,
  root/shutdown, spawn 0) → worker đổi muộn cộng một bước
  (worker created khớp claimed-cuối đúng epoch). Terminal
  signal `notify_main_agent` @1797470903 (= finished −1 =
  claimed-cuối +8), producer = worker 5542dd0f.
- **Đối chiếu #157 (để đính chính §1):** rid
  `cceab5d7-ea6f-4257-96ff-74291158a841`; sched 1797453351
  = 20:35:51Z 16/12; claimed-cuối 1797460476; finished
  1797460482; **cf-final = 6 s**; status succeeded; hist
  9dbd894e ≠ worker 7c30978b; terminal @1797460482
  (= finished). DB tươi đợt này khớp T7-317 từng số —
  cf 9 của (h)-317 không thuộc run này.
- **#159** rid `1395210d-81cd-42f4-bce2-cdbd71776fb2`;
  sched 1797474951 = 02:35:51Z 17/12; status **running**;
  started = sched; claimed = sched + 0; finished NULL;
  worker_execution_timed_out **false**; attempt 1; hist
  NULL; worker duy nhất hiện tại
  `b591e522-a152-4f49-abc1-1c359dcb07f3` (created = claimed,
  root/running, spawn 13 lúc đọc). Events (1): dispatched
  eid 16245 @1797474951 (= sched = claimed, detail
  "scheduled"). Chưa có hàng terminal_signals lúc đọc.
  CHƯA PHÁN — phán khi kết thúc thuộc T7-319/parent.
- **Chuỗi cộng dồn đề xuất:** neo parent-316
  68/6/108/49/67/58 → sau #157 (cf 6) + #158 (cf 9):
  nhạy **70**; SUCCEEDED **8**; F-218 **110**; (c2)
  **51**; worker **69**; họ GIỮ **58**. Từ mốc parent-317
  đã ghi (69/7/109/50/68/58, một bước đã cộng bằng số
  #158 dưới nhãn #157) delta còn lại là +1 mỗi chuỗi trừ
  họ — parent phán FINAL, tránh cộng trùng.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-20:35 cceab5d7 (1797453351) →
  sched-23:35 68ac5481 (1797464151) → sched-02:35 1395210d
  (1797474951), mỗi bước đúng 10.800 s, không run trung
  gian nào khác (8 hàng mới nhất kiểm trực tiếp).
  §14.2(q)-317 giao "T7-318: phán CA #158 + tripwire đếm
  #46" — khớp phương án A, không lệch đánh số đợt này;
  lệch duy nhất là nhãn/cf trong (h)(p)-317 (xem §1–§2).
  Gán số xác minh từ DB, không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-317
  cho #101–#157; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-318) |
  |---|---|
  | #157 | run sched-20:35 SUCCEEDED cf 6 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-317 về verdict/chuỗi một bước, cf/nhãn số đề xuất đính chính ở §1 |
  | #158 | run sched-23:35 SUCCEEDED cf 9 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #159 | run sched-02:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 70 (sau cả #157 + #158) |
  | SUCCEEDED | 8 |
  | F-218 | 110 |
  | (c2) | 51 |
  | Họ CA | GIỮ 58 |
  | Worker đổi muộn | 69 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 69 đề xuất ở §2: #158 hist ≠ worker (hist
  created = sched, updated = claimed-cuối; worker created
  = claimed-cuối, updated = finished; cả hai
  root/shutdown). Run sched-02:35: hist NULL lúc đang chạy;
  worker hiện tại created = claimed. Giới hạn đứng: không
  bảng audit, không suy diễn cơ chế.
- (m) boot hiện tại thuộc T2-318 theo (q)-317. Run
  sched-23:35: claimed-cuối 01:28:15Z, finished 01:28:24Z;
  run sched-02:35: claimed = sched + 0. T7 chỉ đo, không
  phán.
- **Boot lúc ghi: btime 1797474651 = 02:30:51Z 17/12,
  boot_id `96442d6f-563f-4777-9c6f-134b5e2c1318`** (300 s
  trước sched 318) — sau boot đợt 317 0fda70d7 (uptime -s
  23:34:48Z 16/12 theo aggregate 317), trước sched 318;
  còn sống lúc ghi. Đánh số reboot/boot chính thức thuộc
  T01/T2/parent.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (40 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round318-t4
  + hidden_files/round318-p3 + hidden_files/round317-t4
  + hidden_files/round317-p3 + hidden_files/round318-t7
  + workspace, mỗi nơi DECODE-ACTIVE + W1-ACTIVE +
  DECODE-MEASURING + W1-MEASURING) — kiểm vắng mặt trong
  cùng lệnh ghi ở mọi lần ghi của T7-318 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` từng marker (không in cảnh
  báo rồi ghi tiếp):
  - Gate #0: quét đọc marker ~02:39:02Z — 0 marker PRESENT
    (40/40).
  - Gate #1: cùng exec ghi appendix318.py + chạy tự kiểm
    02:39:25Z — CLEAR 40/40, 24 check 0 FAIL.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 40/40 (thời
    điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 40/40
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-318 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-318 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-318: hidden_files/round318-t7/appendix318.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND318_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-318-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #46 + prune + sub-60

- **Tripwire (a) đếm #46 (~02:38Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (62 hàng; oldest sched
  1796816151, newest 1797474951 = run sched-02:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 317 #45 = 0
  (chuỗi đầy đủ ở T7-300 §6 + … + T7-317 §6), đợt này
  #46 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune: KHÔNG prune giữa hai đợt** — tổng 61 → 62
  (= +1 run mới − 0 prune), oldest sched GIỮ 1796816151.
  Hàng cũ nhất b02b0c7d cf 14 thuộc sub-60 — prune tiếp trừ
  sổ sống 1/14; năm hàng kế cf 3/cf 13/cf 13/cf 11/cf 8
  đều thuộc sub-60.
- **Sub-60:** W316 tạm **56/485** + W317 tạm 57/488 chưa
  FINAL, W318 tạm 58/494, W319 tạm 59/500 neo §14.2(h)-317
  (chốt W316/W317/W318 thuộc T1-318/parent; caveat prune
  b02b0c7d cf 14). Đếm sống nay **60/509** (query count/sum
  cf < 60 trực tiếp) = sổ sống 317 59/500 + #158 cf-final
  9 (1/9), không prune, run sched-02:35 chưa finished;
  theo phép bước W thì đây là W320 tạm 60/509. Công thức
  từ sổ sống: run sched-02:35 cf-final Z < 60 →
  61/(509+Z); Z ≥ 60 → 60/509; trừ prune nếu chạm hàng
  sub-60 trước lúc chốt — hàng cũ nhất b02b0c7d cf 14 thuộc
  sub-60 nên prune kế tiếp trừ 1/14 (→ 59/495 theo sổ
  sống).

## §7. Nguồn + bàn giao

- Aggregate 317 §14.2 bản parent: neo chuỗi đã ghi nhạy 69 /
  SUCCEEDED 7 / F-218 109 / (c2) 50 / worker 68 / họ 58 /
  tripwire #45 = 0 / W316 tạm 56/485 / W317 tạm 57/488 /
  W318 tạm 58/494 / W319 tạm 59/500 / (q) parent-317 = 167
  — T7-318 dùng làm neo, xác nhận sổ sống bằng muse.db tươi
  (60/509 sau +cf9, không prune), và đề xuất đính chính
  nhãn/cf (h)(p)-317 ở §1–§2 (số cf 9 thuộc #158, #157
  cf 6; tổng sau cả hai run 70/8/110/51/69/58).
- T7-317 LIMITS: hồ sơ run sched-23:35 chưa phán lúc đó +
  tripwire #45 + sổ sống 59/500 — nay run đó phán đề xuất
  #158 ở §1–§2 (claimed đã viết lại, ghi rõ ở §2).
- **Bàn giao đợt 319:** T7-319/parent phán CA #159 (run
  sched 02:35:51Z 17/12, rid
  `1395210d-81cd-42f4-bce2-cdbd71776fb2`, sched 1797474951,
  hồ sơ §2) khi kết thúc theo phương án A + tripwire (a)
  đếm #47 + theo dõi chuỗi đề xuất sau cả #157 + #158
  (nhạy 70, SUCCEEDED 8, F-218 110, (c2) 51, worker 69,
  họ 58 — chờ parent FINAL đính chính §1, tránh cộng
  trùng bước đã ghi ở (h)-317) + sub-60 sống 60/509
  (b02b0c7d cf 14 là hàng cũ nhất toàn bảng, prune tiếp
  chạm sổ sống −1/−14).
- Kit: hidden_files/round318-t7/appendix318.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND318_T7_LIMITS.md) +
  PHASE9_ROUND318_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round318-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
