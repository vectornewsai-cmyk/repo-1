# ROUND 311 — T7 LIMITS (CA #151 KHÔNG TÍNH NHẠY cf-final 7 SUCCEEDED; TRIPWIRE ĐẾM #39 = 0; SUB-60 SỐNG 55/485)

Đợt 311 mở sched 05:35:51Z 16/12/2026; FREEZE 07:35Z; hạn cứng
08:35Z. Boot lúc worker mở đợt / T7 đọc (~05:37–05:40Z):
`a3cc344b-c4a8-4d20-9b72-60f7cb5fb020`, uptime -s 05:14:59Z
16/12, btime 1797398099 (kiểm trực tiếp boot_id + uptime -s +
/proc/stat). Nguồn: muse.db đọc tươi ~05:38–05:39Z 16/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND310_LIMITS.md §14.2(h)(q) (parent phán FINAL
#149 KHÔNG TÍNH nhạy cf 11 SUCCEEDED; #150 TÍNH cf 166 FAILED;
neo chuỗi: nhạy 62, SUCCEEDED 0 sau gãy, F-218 102, (c2) 44,
worker đổi muộn 61, họ CA 58, tripwire #38 = 0, W310 FINAL
56/511, W311 = 56/510, sổ sống 55/492, caveat prune 73bcb82d
cf 14; (q) parent-310 = 153; giao T7-311 phán CA #151 +
tripwire đếm #39) + docs/PHASE9_ROUND310_T7_LIMITS.md (hồ sơ
run sched-02:35 chưa phán) + tự kiểm
`hidden_files/round311-t7/appendix311.py` (12 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

**ĐÍNH CHÍNH ĐÁNH SỐ SO VỚI BRIEF:** brief ghi "CA #151 (run
sched 05:35:51Z này)", nhưng §14.2(q)-310 giao "T7-311: phán
CA #151" ngay sau #150 (sched 23:35:51Z 15/12) và phương án A
cơ học (mọi run cron theo thứ tự sched đều là case CA) cho
#151 = run sched 02:35:51Z 16/12 (đợt 310, nay đã kết thúc),
#152 = run sched 05:35:51Z 16/12 (đợt 311, đang chạy). T7 phán
đề xuất #151 theo số cơ học + ghi hồ sơ #152 chưa phán ở §2;
nội dung phán không phụ thuộc nhãn số, parent quyết FINAL kể
cả đánh số.

## §1. Verdict đề xuất — #151 KHÔNG TÍNH NHẠY cf 7; TRIPWIRE #39 = 0; SUB-60 SỐNG 55/485

- **CA #151 — RUN SCHED 02:35:51Z 16/12 (đợt 310) KHÔNG TÍNH
  (NHẠY, cf-final 7 s, SUCCEEDED) — ĐỀ XUẤT parent phán
  FINAL.** rid `fe6c21be-20bf-4693-843e-ff5a529a2a73`; sched
  1797388551 = 02:35:51Z; started = sched; claimed-cuối
  1797395188 = 04:26:28Z; finished 1797395195 = 04:26:35Z;
  **cf-final = 7 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2) cộng);
  cf không-viết-lại = finished − sched = 6.644 s (≥ 60 →
  NHẠY). Chi tiết §2.
- **Chuỗi sau #151 — ĐỀ XUẤT (neo parent-310):** nhạy
  **62 → 63**; SUCCEEDED **0 → 1** (chuỗi mới sau gãy #150);
  F-218 **102 → 103** (0 event ±2 s quanh claimed-cuối, đếm
  trực tiếp từ danh sách event); (c2) **44 → 45** (cf 7 ∈
  [5,9]); worker đổi muộn **61 → 62** (hist ≠ worker, mẫu
  chuẩn hist created = sched, worker created = claimed-cuối);
  họ CA **GIỮ 58** (KHÔNG TÍNH không cộng họ).
- **CA #152 — RUN SCHED 05:35:51Z 16/12 (đợt 311) ĐANG CHẠY,
  CHƯA PHÁN.** rid `bf9fabfa-1318-447e-91d9-26286e26045c`;
  sched 1797399351 = 05:35:51Z; started 1797399356 =
  05:35:56Z (sched +5); claimed 1797399357 = 05:35:57Z
  (sched +6); finished NULL; status running; attempt 1;
  worker `b7232784-8943-48fd-9306-72da9cb173fc` (created =
  claimed, running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #39:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 57 hàng; oldest sched 1796794551,
  newest 1797399351 = run sched-05:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: sổ sống lúc T7-311 đọc (~05:38Z, query count/sum
  trực tiếp): 55/485** = sổ sống 310 55/492 + #151 cf-final 7
  (1/7) − 1 hàng prune cf 14 (73bcb82d, đúng caveat
  §14.2(h)-310). Run sched-05:35 chưa finished nên chưa vào
  sub-60. W311 chốt thuộc T1-311/parent (neo §14.2(h)-310:
  W311 = 56/510).
- **Prune giữa hai đợt:** tổng GIỮ 57 dù +1 run (sched 05:35)
  kể từ lần đọc T7-310, oldest sched 1796783751 → 1796794551
  (+10.800 = 1 bước) — **1 hàng đã prune, thuộc sub-60:
  73bcb82d cf 14 (đúng caveat §14.2(h)-310)**. Hàng cũ nhất
  nay là 4cc87e3e (sched 1796794551, cf 12, THUỘC sub-60) —
  prune tiếp chạm 4cc87e3e sẽ trừ sub-60 sống −1/−12
  (→ 54/473); ba hàng kế cf 6 / cf 14 / cf 3 đều thuộc
  sub-60.
- **Spawn đợt 311 = 13** (sid 3621–3633, parent worker
  b7232784; created đầu 1797399429 = claimed +72 s; kiểm
  ~05:39Z, spawn sau đó thuộc T10/parent; sid 3620 không
  thuộc worker này — ghi nhận, không suy). Spawn của
  hist-worker đợt 310 feb64360 = 14 (sid 3606–3619; T7-310
  đọc lúc còn 13, sid 3619 sinh sau); spawn của worker-cuối
  #151 2726f9b4 = 0.
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-311-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 05:14:59Z, a3cc344b) CÒN SỐNG lúc
  ghi; boot đợt 310 11f004e3 (uptime -s 01:53:24Z) đã chết
  trước sched 311 — ít nhất một reboot giữa hai đợt, đánh số
  reboot/boot chính thức thuộc T01/T2/parent, T7 chỉ đo.**

## §2. Phán CA #151 + hồ sơ #152 (đề xuất)

- **#151** rid `fe6c21be-20bf-4693-843e-ff5a529a2a73`;
  sched 1797388551 = 02:35:51Z 16/12; status **succeeded**;
  started 1797388551 = sched; claimed-cuối 1797395188 =
  04:26:28Z; finished 1797395195 = 04:26:35Z;
  **cf-final = 7 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2)
  44 → 45); cf không-viết-lại = 6.644 s (≥ 60 → NHẠY);
  worker_execution_timed_out **false**; attempt 1. Events
  (2): dispatched eid 16023 @1797388551 (= sched, detail
  "scheduled"); succeeded eid 16042 @1797395195
  (= finished). Event epoch ∈ [claimed−2, claimed+2] =
  [1797395186, 1797395190] = **0** → F-218 cộng. hist
  `feb64360-e7fa-4e04-8bc9-a8e0f14ab01e` (created =
  sched 1797388551, updated = claimed-cuối 1797395188,
  root/shutdown, spawn 14) ≠ worker
  `2726f9b4-56c7-488e-b13c-1a65b51ba52d` (created =
  claimed-cuối 1797395188, updated = finished 1797395195,
  root/shutdown, spawn 0) → worker đổi muộn cộng, mẫu chuẩn
  không caveat. Terminal signal `notify_main_agent`
  @1797395195 (= finished), producer = worker 2726f9b4.
- **#152** rid `bf9fabfa-1318-447e-91d9-26286e26045c`;
  sched 1797399351 = 05:35:51Z 16/12; status **running**;
  started 1797399356 (sched +5); claimed 1797399357
  (sched +6); finished NULL; worker_execution_timed_out
  **false**; attempt 1; hist NULL; worker duy nhất hiện tại
  `b7232784-8943-48fd-9306-72da9cb173fc` (created = claimed,
  root/running, spawn 13 lúc đọc). Events (1): dispatched
  eid 16053 @1797399357 (= claimed đúng epoch, detail
  "scheduled"). Chưa có hàng terminal_signals lúc đọc.
  CHƯA PHÁN — phán khi kết thúc thuộc T7-312/parent.
- **Chuỗi cộng dồn đề xuất (neo parent-310):** sau #151:
  nhạy 62→63; SUCCEEDED 0→1; F-218 102→103; (c2) 44→45;
  worker 61→62; họ GIỮ 58.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-20:35 ee563a51 (1797366951) →
  sched-23:35 83721f46 (1797377751) → sched-02:35 fe6c21be
  (1797388551) → sched-05:35 bf9fabfa (1797399351), mỗi bước
  đúng 10.800 s, không run trung gian nào khác (8 hàng mới
  nhất kiểm trực tiếp). §14.2(q)-310 giao "T7-311: phán CA
  #151 + tripwire đếm #39" — theo thứ tự sched #151 là run
  02:35; brief đợt này ghi #151 là run 05:35, lệch một số so
  với phương án A — T7 ghi rõ lệch này và phán theo số cơ
  học, parent quyết FINAL kể cả đánh số. Gán số xác minh từ
  DB, không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-310
  cho #101–#150; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-311) |
  |---|---|
  | #150 | run sched-23:35 FAILED cf 166 — TÍNH — FINAL §14.2(h)-310, T7 xác nhận neo |
  | #151 | run sched-02:35 SUCCEEDED cf 7 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #152 | run sched-05:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 63 |
  | SUCCEEDED | 1 (chuỗi mới sau gãy #150) |
  | F-218 | 103 |
  | (c2) | 45 |
  | Họ CA | GIỮ 58 |
  | Worker đổi muộn | 62 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 62 đề xuất ở §2: #151 hist ≠ worker, mẫu
  chuẩn đầy đủ (hist created = sched, updated = claimed-cuối;
  worker created = claimed-cuối, updated = finished; cả hai
  root/shutdown) — không caveat lệch như #149 (+176 s).
  Run sched-05:35: hist NULL lúc đang chạy; worker hiện tại
  created = claimed. Giới hạn đứng: không bảng audit, không
  suy diễn cơ chế.
- (m) boot hiện tại thuộc T2-311 theo (q)-310. Run
  sched-02:35: claimed-cuối 04:26:28Z, finished 04:26:35Z;
  run sched-05:35: claimed sched +6 s. T7 chỉ đo, không phán.
- **Boot lúc ghi: btime 1797398099 = 05:14:59Z 16/12,
  boot_id `a3cc344b-c4a8-4d20-9b72-60f7cb5fb020`** — sau boot
  11f004e3 (uptime -s 01:53:24Z 16/12, aggregate 310 ghi),
  trước sched 311; còn sống lúc ghi. Đánh số reboot/boot
  chính thức thuộc T01/T2/parent.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (32 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round311-t4
  + hidden_files/round311-p3 + hidden_files/round310-t4 +
  hidden_files/round310-p3, mỗi nơi DECODE-ACTIVE +
  W1-ACTIVE + DECODE-MEASURING + W1-MEASURING; thư mục
  round311-p3 chưa tồn tại lúc kiểm nên 4 đường đó vắng mặt
  hiển nhiên) — kiểm vắng mặt trong cùng lệnh ghi ở mọi lần
  ghi của T7-311 bằng vòng lặp `{ [ ! -e "$m" ] || exit 1; }`
  từng marker (không in cảnh báo rồi ghi tiếp):
  - Gate #0: quét đọc marker 05:39:41Z — 0 marker PRESENT.
  - Gate #1: cùng exec ghi appendix311.py + chạy tự kiểm
    05:40:12Z — CLEAR 32/32.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 32/32 (thời
    điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 32/32
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-311 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-311 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-311: hidden_files/round311-t7/appendix311.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND311_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-311-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #39 + prune + sub-60

- **Tripwire (a) đếm #39 (~05:38Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (57 hàng; oldest sched
  1796794551, newest 1797399351 = run sched-05:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 310 #38 = 0
  (chuỗi đầy đủ ở T7-300 §6 + … + T7-310 §6), đợt này
  #39 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune:** tổng GIỮ 57 dù +1 run kể từ lần đọc T7-310,
  oldest sched 1796783751 → 1796794551 (+10.800) — 1 hàng bị
  prune, thuộc sub-60 (73bcb82d cf 14 đúng caveat
  §14.2(h)-310). Hàng cũ nhất nay là 4cc87e3e cf 12 thuộc
  sub-60 — prune tiếp sẽ chạm sub-60 −1/−12; ba hàng kế
  cf 6/cf 14/cf 3 đều thuộc sub-60.
- **Sub-60:** W310 FINAL **56/511** + W311 = 56/510 neo
  §14.2(h)-310 (chốt W311 thuộc T1-311/parent). Đếm sống nay
  **55/485** (query count/sum cf < 60 trực tiếp) = sổ sống
  310 55/492 + #151 cf-final 7 (1/7) − prune 73bcb82d cf 14
  (1/14), run sched-05:35 chưa finished. Công thức từ sổ
  sống: run sched-05:35 cf-final Z < 60 → 56/(485+Z);
  Z ≥ 60 → 55/485; trừ prune nếu chạm hàng sub-60 trước lúc
  chốt — hàng cũ nhất 4cc87e3e cf 12 thuộc sub-60 nên prune
  kế tiếp trừ 1/12 (→ 54/473).

## §7. Nguồn + bàn giao

- Aggregate 310 §14.2 bản parent: neo chuỗi nhạy 62 /
  SUCCEEDED 0 / F-218 102 / (c2) 44 / worker 61 / họ 58 /
  tripwire #38 = 0 / W310 FINAL 56/511 / W311 = 56/510 /
  sổ sống 55/492 / (q) parent-310 = 153 — T7-311 dùng làm neo
  và xác nhận sổ sống bằng muse.db tươi (55/485 sau +cf7
  −prune cf14, 0 lệch).
- T7-310 LIMITS: hồ sơ run sched-02:35 chưa phán lúc đó +
  tripwire #38 — nay run đó phán đề xuất #151 ở §1–§2, kèm
  đính chính đánh số so với brief.
- **Bàn giao đợt 312:** T7-312/parent phán CA #152 (run
  sched 05:35:51Z 16/12, rid
  `bf9fabfa-1318-447e-91d9-26286e26045c`, sched 1797399351,
  hồ sơ §2) khi kết thúc theo phương án A + tripwire (a)
  đếm #40 + theo dõi chuỗi đề xuất (nhạy 63, SUCCEEDED 1,
  F-218 103, (c2) 45, worker 62, họ 58) + sub-60 sống 55/485
  (4cc87e3e cf 12 nay là hàng cũ nhất toàn bảng, prune tiếp
  chạm sub-60 −1/−12).
- Kit: hidden_files/round311-t7/appendix311.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND311_T7_LIMITS.md) +
  PHASE9_ROUND311_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round311-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
