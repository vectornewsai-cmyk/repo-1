# ROUND 319 — T7 LIMITS (CA #159 KHÔNG TÍNH NHẠY cf-final 6 SUCCEEDED; TRIPWIRE ĐẾM #47 = 0; SUB-60 SỐNG 61/515)

Đợt 319 mở sched 05:35:51Z 17/12/2026; FREEZE 07:35Z; hạn
cứng 08:35Z. Boot lúc T7 đọc (~05:38–05:40Z):
`19478f6c-c7d4-4865-a21f-6e2bf09584f2`, btime 1797484191 =
05:09:51Z 17/12 (kiểm trực tiếp boot_id + /proc/stat; đánh
số boot/reboot chính thức thuộc T01/T2/parent).
Nguồn: muse.db đọc tươi ~05:38–05:39Z 17/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con +
querying.md) + kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND318_T7_LIMITS.md + §14.2(h)(p)(q)
docs/PHASE9_ROUND318_LIMITS.md (parent-318: nhạy 70,
SUCCEEDED 8, F-218 110, (c2) 51, worker đổi muộn 69, họ CA
GIỮ 58, tripwire #46 = 0, W316 tạm 56/485 + W317 tạm
57/488 + W318 tạm 58/494 CHƯA FINAL chờ prune, W319 tạm
59/500, W320 tạm 60/509, sổ sống 60/509, caveat prune
b02b0c7d cf 14; (q) parent-318 = 169, giao T7-319 phán
CA #159 + tripwire đếm #47) + tự kiểm
`hidden_files/round319-t7/appendix319.py` (18 check,
0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #159 KHÔNG TÍNH NHẠY cf 6; TRIPWIRE #47 = 0; SUB-60 SỐNG 61/515

- **CA #159 — RUN SCHED 02:35:51Z 17/12 (đợt 318) KHÔNG
  TÍNH (NHẠY, cf-final 6 s, SUCCEEDED) — ĐỀ XUẤT parent
  phán FINAL.** rid `1395210d-81cd-42f4-bce2-cdbd71776fb2`;
  sched 1797474951 = 02:35:51Z; claimed-cuối 1797485188 =
  05:26:28Z; finished 1797485194 = 05:26:34Z;
  **cf-final = 6 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] → (c2)
  cộng); cf không-viết-lại = finished − sched =
  10.243 s (≥ 60 → NHẠY). Chi tiết §2.
- **Ghi nhận trùng số với §14.2(h)-318 — parent phán
  FINAL cách ghi:** (h)-318 đã ghi đúng các số của run
  này (sched 1797474951, claimed 1797485188, finished
  1797485194, cf-final 6, hist b591e522) dưới nhãn
  "#158 (run sched 23:35:51Z)", đồng thời ghi rõ
  "CA #159 (run sched 02:35:51Z) chưa phán" và (q)-318
  giao T7-319 phán #159. T7-319 theo đúng bàn giao đó:
  bước chuỗi đề xuất ở §2 là bước #159 từ neo parent-318
  (70/8/110/51/69/58), không tự sửa nhãn/số của (h)-318
  và không đề xuất đính chính mới — parent quyết FINAL
  kể cả việc bước này có cộng hay không.
- **CA #160 — RUN SCHED 05:35:51Z 17/12 (đợt 319) ĐANG
  CHẠY, CHƯA PHÁN** (đánh số cơ học tiếp theo; parent
  quyết đánh số FINAL). rid
  `d1a4f0e8-3b08-4b25-bd3b-2a76e11645e8`; sched 1797485751
  = 05:35:51Z; started = sched; claimed = sched + 0;
  finished NULL; status running; attempt 1; worker
  `b42dcfa6-da30-47a8-8a1c-a1d48dd689e5` (created =
  claimed, running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #47:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 63 hàng; oldest sched 1796816151,
  newest 1797485751 = run sched-05:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: sổ sống lúc T7-319 đọc (~05:39Z, query
  count/sum trực tiếp): 61/515** = sổ sống 318 60/509 +
  #159 cf-final 6 (1/6), không prune giữa hai đợt. Run
  sched-05:35 chưa finished nên chưa vào sub-60. Đối
  chiếu T1: T1-319 LIMITS trên đĩa lúc T7 kiểm lại
  (~05:41Z) ghi sổ sống **61/515**, W321 tạm 61/515
  (+ run 1395210d cf-final 6), không prune, tripwire
  xác nhận = 0 — **khớp T7 từng số**; neo
  W316 tạm 56/485 + W317 tạm 57/488 + W318 tạm 58/494
  CHƯA FINAL, W319 tạm 59/500, W320 tạm 60/509 (§14.2(h)
  -318) — theo phép bước W, sổ sống nay là W321 tạm
  61/515 (T1-318 §1 đã ghi run 1395210d thuộc W321).
  Chốt W316–W321 thuộc T1-319/parent.
- **Prune giữa hai đợt: KHÔNG prune.** Tổng 62 → 63
  (= +1 run sched-05:35 − 0 prune), oldest sched GIỮ
  1796816151. Hàng cũ nhất vẫn là b02b0c7d cf 14 (THUỘC
  sub-60, đúng caveat §14.2(h)-318) — prune tiếp chạm
  b02b0c7d trừ sổ sống −1/−14 (→ 60/501); năm hàng kế
  cf 3 / cf 13 / cf 13 / cf 11 / cf 8 đều thuộc sub-60.
- **Spawn đợt 319 = 13 lúc đọc** (sid 3741–3753, parent
  worker b42dcfa6; cả 13 created 1797485857 = claimed
  +106 s; kiểm ~05:39Z, spawn sau đó thuộc T10/parent;
  sid 3740 không thuộc worker này — ghi nhận, không suy).
  Spawn của hist-worker đợt 318 b591e522 = 14
  (sid 3726–3739; T7-318 đọc lúc còn 13, sid 3739 sinh
  sau, last_created 1797484833); spawn của worker-cuối
  #159 64085a18 = 0 (không hàng nào trong
  subagent_spawns).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-319-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 05:09:51Z, 19478f6c) CÒN SỐNG lúc
  ghi — đánh số reboot/boot chính thức thuộc
  T01/T2/parent, T7 chỉ đo.**

## §2. Phán CA #159 + hồ sơ run sched-05:35 (đề xuất)

- **#159** rid `1395210d-81cd-42f4-bce2-cdbd71776fb2`;
  sched 1797474951 = 02:35:51Z 17/12; status
  **succeeded**; started-cuối 1797484681 = 05:18:01Z
  (started đã bị viết lại — T7-318 đọc lúc đang chạy ghi
  started = sched; claimed cũng bị viết lại);
  claimed-cuối 1797485188 = 05:26:28Z; finished
  1797485194 = 05:26:34Z; **cf-final = 6 s** (< 60 →
  KHÔNG TÍNH; ∈ [5,9] → (c2) cộng một bước); cf
  không-viết-lại = 10.243 s (≥ 60 → NHẠY);
  worker_execution_timed_out **false**; attempt 1.
  Events (8): dispatched eid 16245 @1797474951 (= sched,
  detail "scheduled"); requeued_after_restart eid 16255
  @1797477981 (03:26:21Z, "daemon startup recovery");
  dispatched eid 16256 @1797477982; reattached_after_
  restart eid 16257 @1797477983; requeued_after_restart
  eid 16282 @1797484682 (05:18:02Z); dispatched eid
  16284 @1797484682; reattached_after_restart eid 16286
  @1797484682; succeeded eid 16288 @1797485194
  (= finished = claimed-cuối +6). Event epoch ∈
  [claimed−2, claimed+2] = [1797485186, 1797485190] =
  **0** → F-218 cộng một bước. hist
  `b591e522-a152-4f49-abc1-1c359dcb07f3` (created = sched
  1797474951, updated = claimed-cuối 1797485188,
  root/shutdown, spawn 14) ≠ worker
  `64085a18-6b0c-4613-bfdd-e0e189fce10e` (created =
  claimed-cuối 1797485188, updated = finished
  1797485194, root/shutdown, spawn 0) → worker đổi muộn
  cộng một bước (worker created khớp claimed-cuối đúng
  epoch). Terminal signal `notify_main_agent`
  @1797485194 (= finished = claimed-cuối +6), producer =
  worker 64085a18.
- **Run sched-05:35 (ứng viên #160)** rid
  `d1a4f0e8-3b08-4b25-bd3b-2a76e11645e8`; sched 1797485751
  = 05:35:51Z 17/12; status **running**; started = sched;
  claimed = sched + 0; finished NULL;
  worker_execution_timed_out **false**; attempt 1; hist
  NULL; worker duy nhất hiện tại
  `b42dcfa6-da30-47a8-8a1c-a1d48dd689e5` (created =
  claimed, root/running, spawn 13 lúc đọc). Events (1):
  dispatched eid 16290 @1797485751 (= sched = claimed,
  detail "scheduled"). Chưa có hàng terminal_signals lúc
  đọc. CHƯA PHÁN — phán khi kết thúc thuộc T7-320/parent.
- **Chuỗi cộng dồn đề xuất:** neo parent-318
  70/8/110/51/69/58 → sau #159 (cf 6): nhạy **71**;
  SUCCEEDED **9**; F-218 **111**; (c2) **52**; worker
  **70**; họ GIỮ **58**. Parent phán FINAL, gồm cả ghi
  nhận trùng số với (h)-318 ở §1.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-23:35 68ac5481 (1797464151) →
  sched-02:35 1395210d (1797474951) → sched-05:35
  d1a4f0e8 (1797485751), mỗi bước đúng 10.800 s, không
  run trung gian nào khác (8 hàng mới nhất kiểm trực
  tiếp). §14.2(h)-318 ghi "CA #159 (run sched
  02:35:51Z) chưa phán" + (q)-318 giao "T7-319: phán
  CA #159 + tripwire đếm #47" — khớp brief đợt này,
  không lệch đánh số; ghi nhận trùng số (h)-318 ở §1.
  Gán số xác minh từ DB, không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục
  (h)-269…(h)-318; mọi run cron theo sched đều là
  case CA.

  | | Phương án A (đề xuất T7-319) |
  |---|---|
  | #159 | run sched-02:35 SUCCEEDED cf 6 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #160 | run sched-05:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 71 |
  | SUCCEEDED | 9 |
  | F-218 | 111 |
  | (c2) | 52 |
  | Họ CA | GIỮ 58 |
  | Worker đổi muộn | 70 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 70 đề xuất ở §2: #159 hist ≠ worker
  (hist created = sched, updated = claimed-cuối; worker
  created = claimed-cuối, updated = finished; cả hai
  root/shutdown). Run sched-05:35: hist NULL lúc đang
  chạy; worker hiện tại created = claimed. Giới hạn
  đứng: không bảng audit, không suy diễn cơ chế.
- (m) boot hiện tại thuộc T2-319 theo (q)-318. Run
  sched-02:35: claimed-cuối 05:26:28Z, finished
  05:26:34Z, có 2 lần requeued/reattached_after_restart
  (03:26:21Z và 05:18:02Z, §2); run sched-05:35:
  claimed = sched + 0. T7 chỉ đo, không phán.
- **Boot lúc ghi: btime 1797484191 = 05:09:51Z 17/12,
  boot_id `19478f6c-c7d4-4865-a21f-6e2bf09584f2`** —
  còn sống lúc ghi. Đánh số reboot/boot chính thức
  thuộc T01/T2/parent.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (40 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round319-t4
  + hidden_files/round319-p3 + hidden_files/round318-t4
  + hidden_files/round318-p3 + hidden_files/round319-t7
  + workspace, mỗi nơi DECODE-ACTIVE + W1-ACTIVE +
  DECODE-MEASURING + W1-MEASURING) — kiểm vắng mặt trong
  cùng lệnh ghi ở mọi lần ghi của T7-319 bằng vòng lặp
  `{ [ ! -e "$m" ] || exit 1; }` từng marker (không in
  cảnh báo rồi ghi tiếp):
  - Gate #1: cùng exec ghi appendix319.py + chạy tự kiểm
    05:40:02Z — CLEAR 40/40, 18 check 0 FAIL.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR 40/40
    (thời điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 40/40
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-319 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-319 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh
  chạy tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-319: hidden_files/round319-t7/appendix319.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND319_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-319-T7-* = 0 tự báo.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #47 + prune + sub-60

- **Tripwire (a) đếm #47 (~05:39Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (63 hàng; oldest sched
  1796816151, newest 1797485751 = run sched-05:35),
  COUNT với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 318 #46 =
  0 (chuỗi đầy đủ ở T7-300 §6 + … + T7-318 §6), đợt này
  #47 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại, không đọc trio).
- **Prune: KHÔNG prune giữa hai đợt** — tổng 62 → 63
  (= +1 run mới − 0 prune), oldest sched GIỮ 1796816151.
  Hàng cũ nhất b02b0c7d cf 14 thuộc sub-60 — prune tiếp
  trừ sổ sống 1/14; năm hàng kế cf 3/cf 13/cf 13/cf 11/
  cf 8 đều thuộc sub-60.
- **Sub-60:** W316 tạm **56/485** + W317 tạm 57/488 +
  W318 tạm 58/494 CHƯA FINAL, W319 tạm 59/500, W320 tạm
  60/509 neo §14.2(h)-318 (chốt thuộc T1-319/parent;
  caveat prune b02b0c7d cf 14). Đếm sống nay **61/515**
  (query count/sum cf < 60 trực tiếp) = sổ sống 318
  60/509 + #159 cf-final 6 (1/6), không prune, run
  sched-05:35 chưa finished; theo phép bước W thì đây
  là W321 tạm 61/515 — khớp T1-319 (sổ sống 61/515,
  W321 tạm 61/515, kiểm lại ~05:41Z). Công thức từ sổ sống: run sched-05:35
  cf-final Z < 60 → 62/(515+Z); Z ≥ 60 → 61/515; trừ
  prune nếu chạm hàng sub-60 trước lúc chốt — hàng cũ
  nhất b02b0c7d cf 14 thuộc sub-60 nên prune kế tiếp
  trừ 1/14 (→ 60/501 theo sổ sống).

## §7. Nguồn + bàn giao

- Aggregate 318 §14.2 bản parent: neo chuỗi nhạy 70 /
  SUCCEEDED 8 / F-218 110 / (c2) 51 / worker 69 / họ 58 /
  tripwire #46 = 0 / W316 tạm 56/485 / W317 tạm 57/488 /
  W318 tạm 58/494 / W319 tạm 59/500 / W320 tạm 60/509 /
  sổ sống 60/509 / (q) parent-318 = 169 — T7-319 dùng
  làm neo, xác nhận sổ sống bằng muse.db tươi (61/515
  sau +cf6, không prune), ghi nhận trùng số (h)-318 ở
  §1 cho parent phán FINAL.
- T7-318 LIMITS: hồ sơ run sched-02:35 chưa phán lúc đó
  + tripwire #46 + sổ sống 60/509 — nay run đó phán đề
  xuất #159 ở §1–§2 (claimed/started đã viết lại, ghi rõ
  ở §2).
- **Bàn giao đợt 320:** T7-320/parent phán CA #160 (run
  sched 05:35:51Z 17/12, rid
  `d1a4f0e8-3b08-4b25-bd3b-2a76e11645e8`, sched
  1797485751, hồ sơ §2) khi kết thúc theo phương án A +
  tripwire (a) đếm #48 + theo dõi chuỗi đề xuất sau
  #159 (nhạy 71, SUCCEEDED 9, F-218 111, (c2) 52,
  worker 70, họ 58 — chờ parent FINAL, gồm ghi nhận
  trùng số (h)-318) + sub-60 sống 61/515 (b02b0c7d
  cf 14 là hàng cũ nhất toàn bảng, prune tiếp chạm sổ
  sống −1/−14); T1-319 đã khớp sổ 61/515 đợt này.
- Kit: hidden_files/round319-t7/appendix319.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND319_T7_LIMITS.md) +
  PHASE9_ROUND319_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round319-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS +
  .done). KHÔNG PUSH.
