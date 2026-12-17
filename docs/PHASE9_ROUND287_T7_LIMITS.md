# PHASE9 ROUND 287 — T7 LIMITS (CA #124 RUN 286 KHÔNG TÍNH NHẠY cf 5 s — XÁC NHẬN PHÁN FINAL PARENT §14.2 (h)-286; CA #125 RUN 287 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) ĐẾM #15 = 0)

Đợt 287 mở 20:35:51Z 12/12/2026 (03:35:51 +07 13/12); FREEZE
22:35Z; hạn cứng 23:35Z. Boot hiện tại: btime 1797107707 =
20:35:07Z, boot_id `63cc1f8f-d52a-4889-b51f-37b4a5075ba1`, kernel
7.0.0-56-generic — T7 xác minh trực tiếp uptime -s + boot_id +
/proc/stat btime lúc ~20:36Z, KHÔNG ĐỔI tới lúc nộp. Boot này mở
44 s trước sched run 287; boot trước theo aggregate 286 §14.2 (b)
là #282 (btime 17:33:51Z, boot_id `192c7eb0…`) — nếu chuyển thẳng
#282→boot hiện tại thì #282 sống 10.876 s, boot hiện tại là khả
năng #283 / reboot #102. Đánh số boot/reboot chính thức thuộc
T01-287/T2-287/parent, T7 chỉ ghi số đo, không tự đánh số, không
loại trừ boot trung gian không ghi nhận.
Nguồn: muse.db đọc tươi ~20:36–20:37Z 12/12/2026
(scheduler.job_runs / scheduler.events / scheduler.terminal_signals /
agent.agents / agent.subagent_spawns, chỉ SELECT; schema đọc trước
tại /opt/muse/skills/muse_db/references/schema.md + bảng con) +
kiểm trực tiếp trên đĩa (boot, marker) +
docs/PHASE9_ROUND286_T7_LIMITS.md (hồ sơ #124 chưa phán lúc đó,
tripwire #14 = 0) +
docs/PHASE9_ROUND286_LIMITS.md §5+§14 (agg 43.119 B / md5
`d559dfbe`, parent đã phán FINAL #124 KHÔNG TÍNH nhạy cf 5 s ở
§14.2 (h)) +
tự kiểm `hidden_files/round287-t7/appendix287.py` (19 check, 0 FAIL).
Phạm vi brief T7-287: (1) CA #124 (run 286) phán/xác nhận theo số
đo độc lập; (2) CA #125 = run 287 đang chạy — ghi rid/sched, CHƯA
phán FINAL (đúng tiền lệ #123/#124 các đợt trước; (q)-286 ghi
"phán CA #125 (run 287)" nhưng run đang chạy nên chưa phán được,
brief đợt này đã chốt lại đúng như vậy); (3) tripwire backfill
(a) đếm tiếp — đúng 1 COUNT hợp lệ `claimed = finished` (lane
backfill ĐÃ ĐÓNG, phantom GIỮ 3 chỉ xu hướng); (4) chuỗi
F-218/(c2)/nhạy/SUCCEEDED/worker đổi muộn/họ CA. Sub-60 W287 thuộc
T1-287 theo (q)-286 — T7 không đếm lại, chỉ ghi prune quan sát từ
chính query tripwire (§6). Mọi xác nhận dưới đây đối chiếu phán
FINAL của parent ở §14.2 (h)-286, không tự phán lại khác parent.
KHÔNG PUSH.

## §1. Verdict — #124 KHÔNG TÍNH (NHẠY) KHỚP §14.2 (h)-286; #125 ĐANG CHẠY CHƯA PHÁN; TRIPWIRE (a) #15 = 0

- **CA #124 — RUN 286 KHÔNG TÍNH (NHẠY, cf-final 5 s, SUCCEEDED)
  — XÁC NHẬN khớp phán FINAL parent §14.2 (h)-286 từng số.**
  rid `e0593b53-e11f-4f74-9eeb-79c0fc5fb779`; sched 1797096951 =
  17:35:51Z 12/12; claimed-cuối 1797103164 = 19:19:24Z; finished
  1797103169 = 19:19:29Z; **cf-final = 5 s** (< 60 → KHÔNG TÍNH;
  ∈ [5,9] → (c2) 25→26); cf không-viết-lại = 6.218 s (≥ 60 →
  NHẠY). Chi tiết §2.
- **Chuỗi sau #124 — XÁC NHẬN KHỚP §14.2 (h)-286:** nhạy **37**;
  SUCCEEDED **5**; F-218 **77**; (c2) **26**; worker đổi muộn
  **36**; họ CA **GIỮ đóng băng 57**. Kiểm độc lập từng thước ở
  §2–§3.
- **CA #125 — RUN 287 ĐANG CHẠY, CHƯA PHÁN FINAL.**
  rid `d320a4d1-042b-4d83-a700-9cc4ec1bd859`; sched 1797107751 =
  20:35:51Z 12/12; claimed = started = sched; finished NULL;
  status running; attempt 1; worker
  `e835079a-13a2-4e02-ad72-0d79aa250809` (created = sched, root,
  depth 0, running lúc T7 đọc); hist NULL; dispatched eid 15286
  @20:35:51.044Z ("scheduled", sched +0,044 s); chưa requeue,
  chưa terminal signal tới lúc đọc. Số #125 theo đếm cơ học
  phương án A: query job vcut-build-loop sched >= 1797086151 trả
  ĐÚNG 3 hàng (run 285, 286, 287), cách nhau đúng 10.800 s mỗi
  cặp — không run trung gian. Parent/T7-288 phán khi run kết
  thúc.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #15: `claimed = finished` = 0
  hàng** toàn bảng job vcut-build-loop (tổng 57 hàng; oldest sched
  1796502951, newest 1797107751 = run 287). Lane backfill vẫn
  ĐÓNG — đúng 1 COUNT hợp lệ, không đọc trio/phantom. Xem §6.
- **Prune giữa hai đợt (từ chính query tripwire):** tổng GIỮ 57
  dù +run 287, oldest sched 1796492151 → 1796502951 (+10.800) —
  đúng 1 hàng cũ nhất bị prune. Sub-60 W287 thuộc T1-287
  ((q)-286: W286 FINAL 53/631); T7 không đếm lại.
- **Spawn đợt 287 = 13** (sid 3244–3256, parent worker e835079a;
  tất cả @1797107790 = sched +39 s; kiểm ~20:37Z, spawn sau đó
  thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-287-T7-* = 0 tự báo.** Xem §5.
- **Boot hiện tại (btime 20:35:07Z) CÒN SỐNG lúc T7 nộp.**

## §2. Xác nhận CA #124 (run 286) — khớp §14.2 (h)-286 từng số

- **#124 run 286** rid `e0593b53-e11f-4f74-9eeb-79c0fc5fb779`;
  sched 1797096951 = 17:35:51Z; status **succeeded**;
  started_at_utc 1797096951 = sched (KHÔNG viết lại — không
  requeue, không reboot giữa đợt 286; khớp §14.2 (b)-286);
  claimed-cuối 1797103164 = 19:19:24Z; finished 1797103169 =
  19:19:29Z; **cf-final = 5 s** (< 60 → KHÔNG TÍNH; ∈ [5,9] →
  (c2) 25→26); cf không-viết-lại = 6.218 s (≥ 60 → NHẠY);
  timeout false; 0 event ±2 s quanh claimed-cuối (kiểm trực
  tiếp, cửa epoch [1797103162, 1797103166] = 0 hàng → F-218
  cộng); hist `622a6216-0f80-43a5-b89f-b3f66882af0b` (created =
  sched, updated = claimed-cuối, root/shutdown) ≠ worker
  `5c374350-08e6-4133-8be9-875d4f249b06` (created = claimed-cuối,
  updated = finished, root/shutdown) → worker đổi muộn cộng;
  terminal signal `notify_main_agent` @1797103169 (= finished),
  producer = worker 5c374350. Events: dispatched eid 15258
  @17:35:51.032Z ("scheduled"); succeeded eid 15277
  @19:19:29.937Z = finished +0,937 s. Không event requeue nào.
- **Chuỗi cộng dồn kiểm lại:** nhạy 36→37 (#124); SUCCEEDED
  4→5 (#124 SUCCEEDED); F-218 76→77; (c2) 25→26; worker đổi
  muộn 35→36; họ CA GIỮ đóng băng 57 (caveat họ ở T7-282 §4 vẫn
  để parent, parent giữ 57 ở §14.2 (h)-286). Khớp từng số với
  §14.2 (h)-286 — 0 lệch.

## §3. Đánh số CA — phương án A (cơ học) đứng

- Thứ tự sched sau run 286: chỉ run 287 d320a4d1 (1797107751,
  đang chạy). Query sched >= 1797086151 = đúng 3 hàng.
  (q)-286 giao "T7-287: phán CA #125 (run 287)"; brief đợt này
  chốt #125 chưa phán FINAL vì run đang chạy, #124 là case phán/
  xác nhận của đợt — T7 ghi hồ sơ #125, parent/T7-288 phán khi
  kết thúc. Gán số ĐÚNG, xác minh từ DB không tin brief suông.
- Tiền lệ phương án A parent chọn liên tục (h)-269…(h)-286 cho
  #101–#124; mọi run cron theo sched đều là case CA.

  | | Phương án A (xác nhận T7-287) |
  |---|---|
  | #124 | run 286 SUCCEEDED cf 5 — KHÔNG TÍNH (NHẠY) — FINAL §14.2 (h)-286 |
  | #125 | run 287 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 37 |
  | SUCCEEDED | 5 |
  | F-218 | 77 |
  | (c2) | 26 |
  | Họ CA | GIỮ 57 (đóng băng) |
  | Worker đổi muộn | 36 |

## §4. Worker đổi muộn + (m) + boot — ghi nhận, T7 không phán

- Worker đổi muộn 36 đã xác nhận ở §2 (#124 hist created =
  sched, worker created = claimed-cuối, khác nhau, root/shutdown).
  Run 287: hist NULL lúc đang chạy; worker hiện tại created =
  sched. Nếu khi kết thúc worker ≠ hist và worker created =
  claimed-cuối → chuỗi thành 37; parent quyết. Giới hạn đứng:
  không bảng audit, không suy diễn cơ chế.
- (m) boot #282/#283-khả-năng thuộc T2-287 theo (q)-286. Run 287
  dispatched tươi trên boot hiện tại @20:35:51.044Z (eid 15286),
  không requeue tới lúc nộp; boot hiện tại còn sống nên chưa
  FINAL-eligible. T7 chỉ đo, không phán.
- **Boot hiện tại: btime 1797107707 = 20:35:07Z 12/12, boot_id
  `63cc1f8f-d52a-4889-b51f-37b4a5075ba1`, kernel
  7.0.0-56-generic** (boot_id + btime + uptime -s kiểm ~20:36Z).
  Boot mở 44 s trước sched run 287. Boot trước theo §14.2 (b)-286
  là #282 (btime 17:33:51Z) — nếu chuyển thẳng thì #282 sống
  10.876 s, boot hiện tại là khả năng #283/reboot #102; đánh số
  chính thức thuộc T01/T2/parent. Boot còn sống lúc nộp; 0 reboot
  trong đợt tới lúc nộp.

## §5. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker brief: `/tmp/W1-ACTIVE` + `/tmp/DECODE-MEASURING` —
  kiểm vắng mặt ~20:36Z và trong cùng lệnh ghi ở mọi lần ghi
  của T7-287 bằng gate
  `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1`
  (không phải in cảnh báo rồi ghi tiếp):
  - Gate #1: cùng exec mkdir kit + ghi appendix287.py + chạy
    appendix (19 check, 0 FAIL) ~20:37:01Z — CLEAR.
  - Gate #2: cùng exec ghi LIMITS này — CLEAR (thời điểm ở báo
    cáo cuối).
  - Gate cuối: cùng exec tạo .done + paths, sau lần sửa LIMITS
    cuối (mtime ở báo cáo cuối).
  T7-287 KHÔNG chạy waiter (tránh log daemon-append trong cửa
  như caveat 271/272/275/276).
- Sổ ghi T7-287: hidden_files/round287-t7/appendix287.py (sau
  gate #1 CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round287-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-287-T7-* =
  0.** Cửa mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL.
  T7 không tự ghi chuỗi 0-vi-phạm.

## §6. Tripwire (a) đếm #15 + prune

- **Tripwire (a) đếm #15 (~20:36Z, muse.db trực tiếp, đúng 1
  COUNT hợp lệ): claimed = finished = 0 hàng** toàn bảng job
  vcut-build-loop (57 hàng; oldest sched 1796502951 = 20:35:51Z
  05/12, newest 1797107751 = run 287), COUNT với
  `FILTER (WHERE worker_claimed_at_utc = finished_at_utc)` = 0.
  Đợt 273 đếm #1 = 0, 274 #2 = 0, 275 #3 = 0, 276 #4 = 0,
  277 #5 = 0, 278 #6 = 0, 279 #7 = 0, 280 #8 = 0, 281 #9 = 0,
  282 #10 = 0, 283 #11 = 0, 284 #12 = 0, 285 #13 = 0, 286
  #14 = 0, đợt này #15 = 0. Lane backfill ĐÓNG; phantom GIỮ 3
  chỉ xu hướng (không đếm lại, không đọc trio).
- **Prune:** tổng 57 → 57 dù +run 287 và oldest +10.800 s — đúng
  1 hàng đầu bảng bị prune kể từ lần đọc T7-286. Sub-60 W287
  thuộc T1-287 ((q)-286: W286 FINAL 53/631) — T7 ghi đối chiếu,
  không đếm lại.

## §7. Nguồn + bàn giao

- Aggregate 286 §5+§14 bản parent (43.119 B / md5 `d559dfbe`):
  neo chuỗi nhạy 37 / SUCCEEDED 5 / F-218 77 / (c2) 26 / worker
  36 / họ 57 / tripwire #14 = 0 / (q) parent-286 = 105 — T7-287
  xác nhận khớp từng số bằng muse.db tươi, 0 lệch.
- T7-286 LIMITS: hồ sơ #124 chưa phán lúc đó + tripwire #14 —
  nay #124 đã FINAL ở §14.2 (h)-286 và được T7-287 xác nhận độc
  lập ở §2.
- **Bàn giao đợt 288:** T7-288/parent phán CA #125 (run 287,
  rid `d320a4d1-042b-4d83-a700-9cc4ec1bd859`, sched 1797107751)
  khi kết thúc theo phương án A + tripwire (a) đếm #16 + theo
  dõi chuỗi (nhạy 37, SUCCEEDED 5, F-218 77, (c2) 26, worker
  36, họ 57).
- Kit: hidden_files/round287-t7/appendix287.py. Nộp 3 cờ: LIMITS
  này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2 lần) +
  paths-loop/phase9-round287-t7.txt (NUL-delimited, trailing NUL,
  chỉ text: LIMITS + .done). KHÔNG PUSH.
