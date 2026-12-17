# ROUND 306 — T7 LIMITS (CA #144 RUN SCHED 05:35:51Z ĐỀ XUẤT KHÔNG TÍNH NHẠY cf 6 SUCCEEDED, (c2) 40 → 41; CA #143 XÁC NHẬN PHÁN FINAL PARENT §14.2(h)-305; TRIPWIRE (a) ĐẾM #34 = 0; SUB-60 SỐNG 56/592)

Đợt 306 mở sched 08:35:51Z 15/12/2026; FREEZE 10:35Z; hạn cứng
11:35Z. Boot hiện tại: btime 1797323700 = 08:35:00Z 15/12,
boot_id `5f6c474f-f653-4572-99e8-cb144952544f`, kernel
7.0.0-56-generic — T7 xác minh trực tiếp uptime -s + boot_id +
/proc/stat btime lúc ~08:40Z. Boot đợt 305 cuối là #316
(1ae901f7, §14.2(b)-305) — boot hiện tại khác boot_id và btime
08:35:00Z nằm trước sched 306 (08:35:51Z), nên khả năng
reboot kế/boot kế; đánh số chính thức thuộc T01-306/T2-306/
parent, T7 chỉ ghi số đo, không loại trừ boot trung gian.
Nguồn: muse.db đọc tươi ~08:40Z 15/12/2026
(scheduler.job_runs / scheduler.events /
scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND305_LIMITS.md §14.2(h)(q) + §5 (parent phán
FINAL #143 KHÔNG TÍNH nhạy cf 7 SUCCEEDED, (c2) 39 → 40,
nhạy 56, SUCCEEDED 8, F-218 96, worker đổi muộn 55, họ 57,
backfill ĐÓNG tripwire #33 = 0, W305 FINAL 56/598 caveat
prune chạm 0ba28ac4 cf 12 → 55/586; (q) parent-305 =
143; giao T7-306 phán CA #144 run sched 05:35:51Z + tripwire
đếm #34) + docs/PHASE9_ROUND305_T7_LIMITS.md (hồ sơ #144
chưa phán, tripwire #33 = 0, sub-60 sống 56/598) + tự kiểm
`hidden_files/round306-t7/appendix306.py` (19 check, 0 FAIL).
Mọi phán dưới đây là ĐỀ XUẤT của lane, parent phán FINAL.
KHÔNG PUSH.

## §1. Verdict đề xuất — #144 KHÔNG TÍNH (NHẠY cf 6 SUCCEEDED); #143 KHỚP §14.2(h)-305; #145 ĐANG CHẠY; TRIPWIRE #34 = 0; SUB-60 SỐNG 56/592

- **CA #144 — RUN SCHED 05:35:51Z KHÔNG TÍNH (NHẠY,
  cf-final 6 s, SUCCEEDED) — ĐỀ XUẤT parent phán FINAL.**
  rid `f576c024-d39f-45d8-b0b1-6db077e3c635`; sched
  1797312951 = 05:35:51Z 15/12; started 1797320701 =
  07:45:01Z (requeue sau restart, xem §2); claimed-cuối
  1797322260 = 08:11:00Z; finished 1797322266 =
  08:11:06Z; **cf-final = 6 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] →
  (c2) 40 → 41); cf không-viết-lại = finished − sched =
  9.315 s (≥ 60 → NHẠY). Chi tiết §2.
- **Chuỗi sau #144 — ĐỀ XUẤT:** nhạy **56 → 57**;
  SUCCEEDED **8 → 9**; F-218 **96 → 97**; (c2) **40 → 41**;
  worker đổi muộn **55 → 56**; họ CA **GIỮ đóng băng 57**.
- **CA #143 — KHÔNG TÍNH (NHẠY, cf-final 7 s, SUCCEEDED) —
  XÁC NHẬN khớp phán FINAL parent §14.2(h)-305 từng số.**
  rid `1766dabb-4544-4f61-b057-855ff892d4ce`; sched
  1797302151 = 02:35:51Z 15/12; claimed-cuối 1797308343 =
  04:19:03Z; finished 1797308350 = 04:19:10Z; cf-final 7 s;
  cf không-viết-lại 6.199 s; timeout false; hist
  `1562853d-f74d-4875-ba07-1f0d2393d8b6` ≠ worker
  `e0f566c1-e480-4b42-88fd-d0a89df4dcea`. Chuỗi parent chốt
  sau #143: nhạy 56, SUCCEEDED 8, F-218 96, (c2) 40,
  worker 55, họ 57 — T7 kiểm lại 0 lệch.
- **CA #145 — RUN SCHED 08:35:51Z (đợt 306) ĐANG CHẠY,
  CHƯA PHÁN.** rid `768cabf5-bf2e-43b0-88a6-b53876d1722c`;
  sched 1797323751 = 08:35:51Z 15/12; started 1797323905 =
  sched +154; claimed 1797323905 = sched +154; finished
  NULL; status running; attempt 1; worker
  `314a705e-fe08-4de4-ba85-9bc432f3dcf9` (created = claimed,
  root, depth 0, running lúc đọc); hist NULL. Số #145 theo
  phương án A cơ học: sched 02:35/05:35/08:35 cách nhau
  đúng 10.800 s mỗi cặp, không run trung gian.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #34:
  `claimed = finished` = 0 hàng** toàn bảng job
  vcut-build-loop (tổng 57 hàng; oldest sched 1796718951,
  newest 1797323751 = run sched-08:35). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom.
  Xem §6.
- **SUB-60: W305 FINAL = 56/598 — XÁC NHẬN khớp
  §14.2(h)-305.** Đếm sống lúc T7-306 đọc (~08:40Z):
  **56/592** = 56/598 − prune 0ba28ac4 cf 12 (56−1 = 55,
  598−12 = 586 — đúng caveat §14.2(h)-305) + run
  sched-05:35 cf-final 6 (55+1 = 56, 586+6 = 592); run
  sched-08:35 chưa finished nên chưa vào sub-60. W306
  thuộc T1-306/parent.
- **Prune giữa hai đợt:** tổng GIỮ 57 dù +1 run
  (sched 08:35) kể từ lần đọc T7-305, oldest sched
  1796708151 → 1796718951 (+10.800) — **1 hàng đã prune,
  chính là 0ba28ac4 cf 12 THUỘC sub-60** (hàng cũ nhất toàn
  bảng ở lần đọc trước; prune chạm sub-60 −1/−12 đúng
  caveat §14.2(h)-305). Hàng cũ nhất nay là d617361b
  (sched 1796718951, cf 50, THUỘC sub-60) — prune tiếp
  chạm d617361b sẽ trừ sub-60 sống −1/−50; hai hàng kế
  cf 47 (f07ed8aa) / cf 15 (83213d9b) đều thuộc sub-60.
- **Spawn đợt 306 = 13** (sid 3540–3552, parent worker
  314a705e; created đầu 1797323996 = claimed +91 s; kiểm
  ~08:40Z, spawn sau đó thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi
  trong cửa; F-306-T7-* = 0 tự báo.** Xem §5.
- **Boot hiện tại (btime 08:35:00Z) CÒN SỐNG lúc T7 nộp.**

## §2. Phán CA #144 (run sched 05:35:51Z) + xác nhận CA #143

- **#144** rid `f576c024-d39f-45d8-b0b1-6db077e3c635`;
  sched 1797312951 = 05:35:51Z 15/12; status **succeeded**;
  started 1797320701 = 07:45:01Z (sau requeue, dưới đây);
  claimed-cuối 1797322260 = 08:11:00Z; finished 1797322266
  = 08:11:06Z; **cf-final = 6 s** (< 60 → KHÔNG TÍNH;
  ∈ [5,9] → (c2) 40 → 41); cf không-viết-lại = finished −
  sched = 9.315 s (≥ 60 → NHẠY); timeout false; attempt 1.
  Events (5): dispatched eid 15817 @05:37:40Z
  (epoch 1797313060 = sched +109) "scheduled";
  requeued_after_restart eid 15841 @07:45:01Z "daemon
  startup recovery"; dispatched eid 15842 @07:45:01Z
  "scheduled"; reattached_after_restart eid 15843
  @07:45:02Z "execute turn already complete (model-output
  evidence)"; succeeded eid 15847 @08:11:07Z
  (epoch 1797322267 = finished +1). Query đếm event epoch
  ∈ [claimed−2, claimed+2] = [1797322258, 1797322262] =
  **0** → F-218 cộng. hist
  `638257c2-3f82-46c4-a8fe-f7ff57e959e3` (created
  1797313060 = sched +109, updated = claimed-cuối
  1797322260, root/shutdown) ≠ worker
  `a44bd6cf-f5d8-469e-a117-ab946438603d` (created =
  claimed-cuối, updated = finished, root/shutdown) →
  worker đổi muộn cộng. Terminal signal
  `notify_main_agent` @1797322266 (= finished),
  producer = worker a44bd6cf.
- **Chuỗi cộng dồn #144 đề xuất:** nhạy 56→57;
  SUCCEEDED 8→9; F-218 96→97; (c2) 40→41 (cf 6 ∈ [5,9]);
  worker đổi muộn 55→56; họ CA GIỮ đóng băng 57 (caveat họ
  ở T7-282 §4 vẫn để parent, parent giữ 57 ở
  §14.2(h)-305).
- **#143 xác nhận:** như §1 — khớp §14.2(h)-305 từng số,
  0 lệch.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched: sched-02:35 1766dabb (1797302151) →
  sched-05:35 f576c024 (1797312951) → sched-08:35
  768cabf5 (1797323751), mỗi cặp cách đúng 10.800 s.
  (q)-305 giao "T7-306: phán CA #144 (run sched
  05:35:51Z) + tripwire đếm #34"; run đó đã succeeded
  trước khi đợt 306 mở nên T7 phán đề xuất FINAL ở §1–§2,
  xác nhận #143 đã FINAL ở §14.2(h)-305 và ghi hồ sơ #145
  chưa phán. Gán số xác minh từ DB.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-305
  cho #101–#143; mọi run cron theo sched đều là case CA.

  | | Phương án A (đề xuất T7-306) |
  |---|---|
  | #143 | run sched-02:35 SUCCEEDED cf 7 — KHÔNG TÍNH (NHẠY) — FINAL §14.2(h)-305, T7 xác nhận |
  | #144 | run sched-05:35 SUCCEEDED cf 6 — KHÔNG TÍNH (NHẠY) — đề xuất, parent phán FINAL |
  | #145 | run sched-08:35 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 57 |
  | SUCCEEDED | 9 |
  | F-218 | 97 |
  | (c2) | 41 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 56 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 56 đề xuất ở §2 (#144 hist created =
  sched +109, worker created = claimed-cuối, khác nhau,
  root/shutdown; run có requeue/reattach sau restart
  07:45:01Z ghi nguyên số đo, không suy cơ chế). Run
  sched-08:35: hist NULL lúc đang chạy; worker hiện tại
  created = claimed (= sched +154, không phải sched —
  boot mới btime 08:35:00Z trước sched, claimed trễ 154 s
  ghi nguyên số đo, không suy cơ chế). Nếu khi kết thúc
  worker ≠ hist và worker created = claimed-cuối → chuỗi
  thành 57; parent quyết. Giới hạn đứng: không bảng audit,
  không suy diễn cơ chế.
- (m) boot #315/#316/khả-năng-boot-kế thuộc T2-306 theo
  (q)-305. Run sched-08:35 dispatched trên boot hiện tại
  (btime 08:35:00Z, trước sched), chưa requeue tới lúc
  nộp; boot hiện tại còn sống nên chưa FINAL-eligible.
  T7 chỉ đo, không phán.
- **Boot hiện tại: btime 1797323700 = 08:35:00Z 15/12,
  boot_id `5f6c474f-f653-4572-99e8-cb144952544f`, kernel
  7.0.0-56-generic.** Boot cuối đợt 305 theo §14.2(b)-305
  là #316 (1ae901f7, btime 07:41:17Z) — boot hiện tại khác
  boot_id nên khả năng reboot kế/boot kế, đánh số chính
  thức thuộc T01/T2/parent. Boot còn sống lúc nộp;
  0 reboot trong đợt tới lúc nộp (btime trước sched).

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm MỌI đường (32 đường: repo-1 + hidden_files
  + /tmp + repo-1/hidden_files + hidden_files/round306-t4
  + hidden_files/round306-p3 + hidden_files/round305-t4 +
  hidden_files/round305-p3, mỗi nơi DECODE-ACTIVE +
  W1-ACTIVE + DECODE-MEASURING + W1-MEASURING) — kiểm vắng
  mặt trong cùng lệnh ghi ở mọi lần ghi của T7-306 bằng
  vòng lặp `{ [ ! -e "$m" ] || exit 1; }` từng marker
  (không in cảnh báo rồi ghi tiếp):
  - Gate #1: cùng exec mkdir kit + ghi appendix306.py +
    chạy appendix (19 check, 0 FAIL) 08:41:07Z — CLEAR
    32/32.
  - Gate #2a: cùng exec ghi LIMITS 08:41:59Z — CLEAR
    32/32 nhưng ghi FAIL "Disk quota exceeded" (EDQUOT
    workspace, df còn 48G trống; file không sinh). Probe
    0 B + 20.000 B sau đó (08:43Z, gate CLEAR) ghi/xóa OK
    — quota đã thông, không xóa file của lane khác.
  - Gate #2b: cùng exec ghi LIMITS này — CLEAR 32/32
    (thời điểm ở báo cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths, sau lần sửa
    LIMITS cuối (mtime ở báo cáo cuối).
  T7-306 KHÔNG chạy waiter (tránh log daemon-append trong
  cửa như caveat 271/272/275/276).
- **Tự khai process redirect stdout:** T7-306 không khởi
  process nền/redirect stdout nào còn sống; mọi lệnh chạy
  tiền cảnh và kết thúc trong cùng exec.
- Sổ ghi T7-306: hidden_files/round306-t7/appendix306.py
  (sau gate #1 CLEAR); file LIMITS này
  (docs/PHASE9_ROUND306_T7_LIMITS.md); .done + paths
  tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 —
  F-306-T7-* = 0.** Cửa mở sau khi T7 nộp thuộc
  T10/parent/P3/T4 phán FINAL. T7 không tự ghi chuỗi
  0-vi-phạm.

## §6. Tripwire (a) đếm #34 + prune + sub-60

- **Tripwire (a) đếm #34 (~08:40Z, muse.db trực tiếp,
  đúng 1 COUNT hợp lệ): claimed = finished = 0 hàng**
  toàn bảng job vcut-build-loop (57 hàng; oldest sched
  1796718951, newest 1797323751 = run sched-08:35), COUNT
  với `FILTER (WHERE worker_claimed_at_utc =
  finished_at_utc)` = 0. Đợt 273 đếm #1 = 0 … 305 #33 = 0
  (chuỗi đầy đủ ở T7-300 §6 + T7-301 §6 + T7-302 §6 +
  T7-303 §6 + T7-304 §6 + T7-305 §6), đợt này #34 = 0.
  Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng (không
  đếm lại, không đọc trio).
- **Prune:** tổng GIỮ 57 dù +1 run kể từ lần đọc T7-305,
  oldest sched 1796708151 → 1796718951 (+10.800) — 1 hàng
  bị prune, chính là 0ba28ac4 cf 12 thuộc sub-60 (đúng
  caveat §14.2(h)-305). Hàng cũ nhất nay là d617361b
  cf 50 thuộc sub-60 — prune tiếp sẽ chạm sub-60 −1/−50;
  hai hàng kế cf 47/cf 15 đều thuộc sub-60.
- **Sub-60:** W305 FINAL **56/598** xác nhận khớp
  §14.2(h)-305. Đếm sống nay **56/592** = FINAL − prune
  cf 12 (1/12) + run sched-05:35 cf-final 6 (1/6), run
  sched-08:35 chưa finished. W306 thuộc T1-306/parent
  (công thức: sống 56/592, run sched-08:35 cf-final
  Z < 60 → 57/(592+Z); Z ≥ 60 → 56/592; trừ prune nếu
  chạm hàng sub-60 trước lúc chốt — hàng cũ nhất
  d617361b cf 50 thuộc sub-60 nên prune kế tiếp trừ
  1/50).

## §7. Nguồn + bàn giao

- Aggregate 305 §14.2 bản parent: neo chuỗi nhạy 56 /
  SUCCEEDED 8 / F-218 96 / (c2) 40 / worker 55 / họ 57 /
  tripwire #33 = 0 / W305 FINAL 56/598 / (q) parent-305 =
  143 — T7-306 xác nhận khớp từng số bằng muse.db tươi,
  0 lệch.
- T7-305 LIMITS: hồ sơ #144 chưa phán lúc đó + tripwire
  #33 — nay #144 phán đề xuất ở §1–§2 và #143 đã FINAL ở
  §14.2(h)-305 được T7-306 xác nhận độc lập.
- **Bàn giao đợt 307:** T7-307/parent phán CA #145 (run
  sched 08:35:51Z, rid
  `768cabf5-bf2e-43b0-88a6-b53876d1722c`, sched
  1797323751) khi kết thúc theo phương án A + tripwire (a)
  đếm #35 + theo dõi chuỗi đề xuất (nhạy 57, SUCCEEDED 9,
  F-218 97, (c2) 41, worker 56, họ 57) + sub-60 sống
  56/592 (d617361b cf 50 nay là hàng cũ nhất toàn bảng,
  prune tiếp chạm sub-60 −1/−50).
- Kit: hidden_files/round306-t7/appendix306.py. Nộp 3 cờ:
  LIMITS này (docs/PHASE9_ROUND306_T7_LIMITS.md) +
  PHASE9_ROUND306_T7_LIMITS.md.done (0 B, sau lần sửa
  cuối) + paths-loop/phase9-round306-t7.txt
  (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done).
  KHÔNG PUSH.
