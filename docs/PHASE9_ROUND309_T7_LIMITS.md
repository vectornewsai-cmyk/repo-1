# ROUND 309 — T7 LIMITS (CA #148 KHÔNG TÍNH NHẠY cf 8 SUCCEEDED, (c2) 43 → 44; TRIPWIRE ĐẾM #37 = 0; SUB-60 SỐNG 56/511)

Đợt 309 mở sched 20:35:51Z 15/12/2026; FREEZE 22:35Z; hạn cứng
23:35Z. Boot lúc T7 đọc (~20:42Z): btime 1797366899 =
20:34:59Z 15/12, boot_id `4c389910-0d7c-46a3-9169-79290fef5c4e`
(uptime -s + boot_id + /proc/stat btime kiểm trực tiếp).
Aggregate §14.2-308 (b) ghi boot đã đổi tiếp sau khi T10 viết
(fb8d0a5b, uptime -s 19:55:15Z) — boot hiện tại 4c389910 là
boot kế tiếp nữa; đánh số reboot/boot chính thức thuộc
T01/T2/parent, T7 chỉ đo. Nguồn: muse.db đọc tươi
~20:42–20:44Z 15/12/2026 (scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND308_LIMITS.md §14.2(h)(q) + §5 (parent phán
FINAL #146/#147 KHÔNG TÍNH nhạy cf 36/5 SUCCEEDED, (c2) 42 → 43,
nhạy 60, SUCCEEDED 11, F-218 100, worker 59, họ 57, backfill
ĐÓNG tripwire #36 = 0, W308 FINAL 56/536, sổ sống 56/526 caveat
prune ec9fe94c cf 23 → 55/503 trên FINAL; (q) parent-308 = 149;
giao T7-309 phán CA #148 + tripwire đếm #37) +
docs/PHASE9_ROUND308_T7_LIMITS.md (hồ sơ #148 chưa phán,
tripwire #36 = 0, sub-60 sống 56/526) + tự kiểm
`hidden_files/round309-t7/appendix309.py` (14 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #148 KHÔNG TÍNH (NHẠY cf 8 SUCCEEDED); #149 ĐANG CHẠY; TRIPWIRE #37 = 0; SUB-60 SỐNG 56/511

- **CA #148 — RUN SCHED 17:35:51Z KHÔNG TÍNH (NHẠY,
  cf-final 8 s, SUCCEEDED) — ĐỀ XUẤT parent phán FINAL.**
  rid `21d6038a-e089-41a5-98dd-6e50a869b740`; sched
  1797356151 = 17:35:51Z 15/12; started-cuối 1797364760 =
  19:59:20Z (requeue sau restart, xem §2); claimed-cuối
  1797364855 = 20:00:55Z; finished 1797364863 =
  20:01:03Z; **cf-final = 8 s** (< 60 → KHÔNG TÍNH;
  ∈ [5,9] → (c2) 43 → 44); cf không-viết-lại = finished −
  sched = 8.712 s (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #148 — ĐỀ XUẤT:** nhạy **60 → 61**;
  SUCCEEDED **11 → 12**; F-218 **100 → 101** (0 event ±2 s
  quanh claimed-cuối, đếm trực tiếp từ danh sách event);
  (c2) **43 → 44** (cf 8 ∈ [5,9]); worker đổi muộn
  **59 → 60** (đúng mẫu tiền lệ: hist created = sched,
  worker created = claimed-cuối, khác nhau, root/shutdown);
  họ CA **GIỮ đóng băng 57**.
- **CA #146/#147 — KHÔNG TÍNH (NHẠY, cf-final 36/5 s,
  SUCCEEDED) — XÁC NHẬN khớp phán FINAL parent
  §14.2(h)-308** (neo chuỗi ở đầu §1: nhạy 60, SUCCEEDED 11,
  F-218 100, (c2) 43, worker 59, họ 57, W308 FINAL 56/536 —
  T7 dùng làm neo, không phán lại).
- **CA #149 — RUN SCHED 20:35:51Z (đợt 309) ĐANG CHẠY,
  CHƯA PHÁN.** rid `ee563a51-7e82-433a-840d-8bf8a2bdc099`;
  sched 1797366951 = 20:35:51Z 15/12; started = claimed =
  1797367127 = 20:38:47Z (sched +176, ghi nguyên số đo);
  finished NULL; status running; attempt 1;
  worker `e6609563-8fd8-4244-bbc0-53e7366a8935` (created =
  claimed, running lúc đọc); hist NULL.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #37:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 57 hàng; oldest sched 1796762151,
  newest 1797366951 = run sched-20:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: W308 FINAL = 56/536 — XÁC NHẬN khớp
  §14.2(h)-308.** Đếm sống lúc T7-309 đọc (~20:43Z, query
  count/sum trực tiếp): **56/511** = sổ sống 308 56/526 +
  run sched-17:35 cf-final 8 (1/8) − prune ec9fe94c cf 23
  (1/23, đúng caveat §14.2(h)-308). Run sched-20:35 chưa
  finished nên chưa vào sub-60. W309 thuộc T1-309/parent.
- **Prune giữa hai đợt:** tổng GIỮ 57 dù +1 run
  (sched 20:35) kể từ lần đọc T7-308, oldest sched
  1796751351 → 1796762151 (+10.800 = 1 bước) — **1 hàng đã
  prune: ec9fe94c cf 23 thuộc sub-60 (đúng caveat
  §14.2(h)-308)**. Hàng cũ nhất nay là 5a986a49 (sched
  1796762151, cf 12, THUỘC sub-60) — prune tiếp chạm
  5a986a49 sẽ trừ sub-60 sống −1/−12; hai hàng kế cf 18
  (31032eed) / cf 14 (73bcb82d) đều thuộc sub-60.
- **Spawn đợt 309 = 13** (sid 3591–3603, parent worker
  e6609563; created đầu 1797367287 = claimed +160 s; kiểm
  ~20:43Z, spawn sau đó thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-309-T7-* = 0 tự báo.** Xem §5.
- **Boot lúc nộp (btime 20:34:59Z, 4c389910) CÒN SỐNG lúc
  ghi; reboot ngay trước sched 309, sau boot fb8d0a5b mà
  parent ghi ở §14.2(b)-308.**

## §2. Phán CA #148 (đề xuất)

- **#148** rid `21d6038a-e089-41a5-98dd-6e50a869b740`;
  sched 1797356151 = 17:35:51Z 15/12; status **succeeded**;
  started-cuối 1797364760 = 19:59:20Z; claimed-cuối
  1797364855 = 20:00:55Z; finished 1797364863 =
  20:01:03Z; **cf-final = 8 s** (< 60 → KHÔNG TÍNH;
  ∈ [5,9] → (c2) 43 → 44); cf không-viết-lại =
  finished − sched = 8.712 s (≥ 60 → NHẠY);
  worker_execution_timed_out **false**; attempt 1.
  Events (8): dispatched eid 15944 @1797356151 (= sched);
  requeued_after_restart eid 15946 @1797356758 =
  17:45:58Z "daemon startup recovery"; dispatched
  eid 15949 @1797356758; reattached_after_restart
  eid 15951 @1797356759 "execute turn already complete
  (model-output evidence)"; requeued_after_restart
  eid 15972 @1797364760 = 19:59:20Z "daemon startup
  recovery"; dispatched eid 15973 @1797364760;
  reattached_after_restart eid 15974 @1797364760
  "re-keyed waiter on active execute turn"; succeeded
  eid 15975 @1797364864 (= finished +1). Event epoch
  ∈ [claimed−2, claimed+2] = [1797364853, 1797364857] =
  **0** → F-218 cộng. hist
  `2280ef32-4374-4a33-b4ad-1a446b423ca2` (created
  1797356151 = sched, updated 1797364855 = claimed-cuối,
  root/shutdown) ≠ worker
  `43dc387d-98df-4e16-b391-ee8411104426` (created =
  claimed-cuối 1797364855, updated = finished 1797364863,
  root/shutdown) → worker đổi muộn cộng (đúng mẫu tiền
  lệ). Terminal signal `notify_main_agent` @1797364863
  (= finished), producer = worker 43dc387d.
- **Chuỗi cộng dồn đề xuất (neo parent-308):** nhạy
  60→61; SUCCEEDED 11→12; F-218 100→101; (c2) 43→44
  (cf 8); worker đổi muộn 59→60; họ CA GIỮ đóng băng 57
  (caveat họ ở T7-282 §4 vẫn để parent, parent giữ 57 ở
  §14.2(h)-308).

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-17:35 21d6038a (1797356151) →
  sched-20:35 ee563a51 (1797366951), cách đúng 10.800 s.
  (q)-308 giao "T7-309: phán CA #148 + tripwire đếm #37";
  run #148 đã succeeded trước khi đợt 309 mở nên T7 phán
  đề xuất FINAL ở §1–§2, ghi hồ sơ #149 chưa phán.
  Gán số xác minh từ DB.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-308
  cho #101–#147; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-309) |
  |---|---|
  | #146/#147 | run sched-11:35/14:35 SUCCEEDED cf 36/5 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-308, T7 xác nhận neo |
  | #148 | run sched-17:35 SUCCEEDED cf 8 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #149 | run sched-20:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 61 |
  | SUCCEEDED | 12 |
  | F-218 | 101 |
  | (c2) | 44 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 60 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 60 đề xuất ở §2: #148 đúng mẫu tiền lệ
  (hist created = sched, worker created = claimed-cuối,
  khác nhau, root/shutdown) — không caveat lệch mẫu như
  #146 (+6 s, parent đã phán cộng ở §14.2(h)-308).
  Run sched-20:35: hist NULL lúc đang chạy; worker hiện
  tại created = claimed. Nếu khi kết thúc worker ≠ hist
  và worker created = claimed-cuối → chuỗi cộng tiếp;
  parent quyết. Giới hạn đứng: không bảng audit, không
  suy diễn cơ chế.
- (m) boot bc0490d0/fb8d0a5b/boot hiện tại thuộc T2-309
  theo (q)-308. Run sched-17:35: claimed-cuối 20:00:55Z
  sau requeue 19:59:20Z (ghi nguyên số đo, không suy cơ
  chế). T7 chỉ đo, không phán.
- **Boot lúc ghi: btime 1797366899 = 20:34:59Z 15/12,
  boot_id `4c389910-0d7c-46a3-9169-79290fef5c4e`** — sau
  boot fb8d0a5b (uptime -s 19:55:15Z, parent ghi
  §14.2(b)-308), ngay trước sched 309; còn sống lúc ghi.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (32 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round309-t4
  + hidden_files/round309-p3 + hidden_files/round308-t4 +
  hidden_files/round308-p3, mỗi nơi DECODE-ACTIVE +
  W1-ACTIVE + DECODE-MEASURING + W1-MEASURING) — kiểm vắng
  mặt trong cùng lệnh ghi ở mọi lần ghi của T7-309 bằng
  vòng lặp `{ [ ! -e "$m" ] || exit 1; }` từng marker
  (không in cảnh báo rồi ghi tiếp):
  - Gate #0: quét đọc marker ~20:44Z — 0 marker PRESENT.
  - Gate #1: cùng exec ghi appendix309.py + LIMITS này —
    CLEAR 32/32 (thời điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths — CLEAR 32/32
    (mtime ở báo cáo cuối); nếu bị chặn thì chờ GO bằng
    poll đọc (không waiter) rồi ghi lại dưới gate.
  T7-309 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-309 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-309: hidden_files/round309-t7/appendix309.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND309_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-309-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #37 + prune + sub-60

- **Tripwire (a) đếm #37 (~20:43Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (57 hàng; oldest sched
  1796762151, newest 1797366951 = run sched-20:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 308 #36 = 0
  (chuỗi đầy đủ ở T7-300 §6 + T7-301 §6 + T7-302 §6 +
  T7-303 §6 + T7-304 §6 + T7-305 §6 + T7-306 §6 + T7-307
  §6 + T7-308 §6), đợt này #37 = 0. Lane backfill ĐÓNG;
  phantom GIỮ 3 chỉ xu hướng (không đếm lại, không đọc
  trio).
- **Prune:** tổng GIỮ 57 dù +1 run kể từ lần đọc T7-308,
  oldest sched 1796751351 → 1796762151 (+10.800) — 1 hàng
  bị prune, thuộc sub-60 (ec9fe94c cf 23, đúng caveat
  §14.2(h)-308). Hàng cũ nhất nay là 5a986a49 cf 12
  thuộc sub-60 — prune tiếp sẽ chạm sub-60 −1/−12; hai
  hàng kế cf 18/cf 14 đều thuộc sub-60.
- **Sub-60:** W308 FINAL **56/536** xác nhận khớp
  §14.2(h)-308. Đếm sống nay **56/511** (query count/sum
  cf < 60 trực tiếp) = sổ sống 308 56/526 + run
  sched-17:35 cf-final 8 (1/8) − prune ec9fe94c cf 23
  (1/23), run sched-20:35 chưa finished. W309 thuộc
  T1-309/parent (công thức: sống 56/511, run sched-20:35
  cf-final Z < 60 → 57/(511+Z); Z ≥ 60 → 56/511; trừ
  prune nếu chạm hàng sub-60 trước lúc chốt — hàng cũ
  nhất 5a986a49 cf 12 thuộc sub-60 nên prune kế tiếp trừ
  1/12).

## §7. Nguồn + bàn giao

- Aggregate 308 §14.2 bản parent: neo chuỗi nhạy 60 /
  SUCCEEDED 11 / F-218 100 / (c2) 43 / worker 59 / họ 57 /
  tripwire #36 = 0 / W308 FINAL 56/536 / sổ sống 56/526 /
  (q) parent-308 = 149 — T7-309 dùng làm neo và xác nhận
  sổ sống bằng muse.db tươi (56/511 sau +cf8 −prune cf23,
  0 lệch).
- T7-308 LIMITS: hồ sơ #148 chưa phán lúc đó + tripwire
  #36 — nay #148 phán đề xuất ở §1–§2.
- **Bàn giao đợt 310:** T7-310/parent phán CA #149 (run
  sched 20:35:51Z, rid
  `ee563a51-7e82-433a-840d-8bf8a2bdc099`, sched
  1797366951, hồ sơ §1) khi kết thúc theo phương án A +
  tripwire (a) đếm #38 + theo dõi chuỗi đề xuất (nhạy 61,
  SUCCEEDED 12, F-218 101, (c2) 44, worker 60, họ 57) +
  sub-60 sống 56/511 (5a986a49 cf 12 nay là hàng cũ nhất
  toàn bảng, prune tiếp chạm sub-60 −1/−12).
- Kit: hidden_files/round309-t7/appendix309.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND309_T7_LIMITS.md) +
  PHASE9_ROUND309_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round309-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
