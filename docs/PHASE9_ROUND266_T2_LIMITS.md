# PHASE9_ROUND266_T2_LIMITS.md
# T2-266 — (m) / ENOSPC / OUTAGE — ĐỢT 266
# Mở đợt: 11:35:51Z 09/12/2026 (18:35:51 +07 09/12). Hạn cứng: 14:35:51Z (21:35:51 +07).
# Nộp: ~12:33Z, SAU GO DECODE-266 (~12:31Z, xem §0/§9).
# Boot lúc nộp: #240, btime 1796817232 = 11:53:52Z, boot_id 09416c60-d2ad-48d9-bf85-4e96d0104f2d
#   (#239 ĐÃ CHẾT 11:53:52Z theo reboot #59, TRONG cửa DECODE-266 S1 — xem §0;
#   (m) #239 / ENOSPC #239 / POSTBOOT #239 đều thành FINAL-eligible nhờ #59.)
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-266.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Kiểm MARKER trước MỌI lần ghi (6 đường: check-gate266.sh của P3-266);
# mọi lần ghi trong đợt này đều sau GO DECODE-266 (gate CLEAR 12:32:11Z).
# Neo parent-265 (§14.2-265, agg T10-đóng 69.063 B / `87299fcd`, ĐỢT SẠCH #46;
# T2 đối chiếu trực tiếp kit parent `round265-parent-close-REAL-PARENT/`:
# oo265-count.out + write142-265-parent.py — KHỚP từng số):
# r265 = 14/33/33/31; 204–265 = 790/3.260/3.059/3.015; (q) parent-265 = 65;
# (d) (m) #237 = 1 FINAL, (m) #238 RAW = 1; n (m) 123/147 → 124/148;
# (e) ENOSPC #237 = UNDETERMINED FINAL; chuỗi 139 → 140; set 84 → 85; liên tiếp 74 → 75;
# (h) CA #97 = KHÔNG TÍNH (cf-final 6 s); F-218 49 → 50; (c2) 11 → 12;
# OUTAGE KHÔNG MỚI (gap max cửa sổ 264 = 1.800,191 s; tổng GIỮ 23; global gap max 1.800,191 s);
# (b) #58 = THẬT; (g) Marker 154 → 155; STALE 25 → 26; POSTBOOT #237/#238 FINAL;
# POSTBOOT #239 = PASS, CHƯA FINAL (cờ 1.298 B / `7988b1df`).
# KHÔNG PHÁN LẠI (parent (d)/(e)/(h)-265 đã phán FINAL): (m) #237 = 1,
# ENOSPC #237 = UNDETERMINED, CA #97 = KHÔNG TÍNH — T2-266 chỉ
# xác minh độc lập + ghi nhận (§1/§4/§7).

## §0. BOOT #240 ĐANG SỐNG + REBOOT #59 + DECODE-266 GATE (BỐI CẢNH NỘP)
- **Boot #240 ĐANG SỐNG lúc nộp:** `uptime -s` = 11:53:52Z, `/proc/stat` btime
  1796817232, boot_id `09416c60-d2ad-48d9-bf85-4e96d0104f2d` — kiểm 11:55:06Z,
  11:55:45Z, 12:01:08Z, 12:11:41Z, 12:21:55Z, 12:32:04Z, 12:32:11Z và lại ngay
  trước khi ghi (12:33:05Z), không đổi → không có reboot #60 tới lúc nộp.
- **REBOOT #59 — #239 CHẾT 11:53:52Z, TRONG cửa DECODE-266 S1** (marker
  `DECODE-MEASURING` birth 11:49:20Z — xem dưới). Bằng chứng độc lập 3 nguồn:
  (1) boot_id đổi `41c46b4e` → `09416c60`, `uptime -s` 09:50:45Z → 11:53:52Z
  (kiểm trực tiếp 11:55:06Z); (2) muse.db triple (m) #240 cho run b02b0c7d:
  eid 14497/14498/14499 @11:54:53.093230Z/.285355Z/.397757Z (xem §5);
  (3) phiên làm việc của chính T2-266: lệnh `sleep 600` (pid 468223) bị giết
  SIGTERM đúng lúc reboot — bằng chứng trực tiếp từ session này.
  #239 sống **7.387 s** (09:50:45Z → 11:53:52Z = 2h03m07s) — KHỚP parent (b)-265
  về btime #239 (1796809845) + T9-266 `START-266.txt` (boot #239, uptime 1:48
  lúc 11:38:54Z). #59 giết daemon lan 2 của T9-265 (driver-239 đã xong trước
  đó 11:30:18Z nên không mất dữ kiện), driver-266-239 của T9-266 (chỉ kịp
  relaunch @11:40:53Z — mid ~12:11Z / close ~13:17Z KHÔNG BAO GIỜ chạy),
  watcher kiếp 11 của T56-265, và probe long att1 của P3-266 đang chạy dở
  (P3 khởi động lại driver 11:56:38Z trên #240 — xem dưới). T7-266/T56-266
  phán #59 THẬT/KHÔNG (parent (b)-266 quyết); T2 chỉ ghi giờ chết + hệ quả
  cho (m)/ENOSPC/POSTBOOT #239 (§2/§4/§5).
- **DECODE-266 — T2 KHÔNG ghi gì trong cửa:** marker `DECODE-MEASURING` birth
  **11:49:20.043Z** (cả 2 bản hidden_files/ + repo-1/), P3 driver-266 khởi động
  lại **11:56:38Z** trên #240 sau #59 ("marker DECODE da co truoc... dat lai,
  tiep tuc"), các pass: long OK 12:02:14Z, normal-a OK 12:11:44Z, normal-b OK
  12:19:13Z, normal-c chạy 12:21Z; marker biến mất **~12:31Z** (marker-watch
  CLEAR đầu 12:31:24Z; T56 replay-watch cũng ghi postboot poll #240 xong
  12:31:00Z). Nháp + script xác minh trong kit có mtime **11:41:13Z /
  11:41:14Z / 11:43:30Z (nháp: tạo 11:43:12Z, sửa lần cuối 11:43:30Z)** — TRƯỚC cả mốc S1 dự kiến
  11:46:28Z (brief) lẫn marker birth 11:49:20Z (an toàn theo cả hai cách tính
  cửa S1). LIMITS viết SAU GO, gate CLEAR **12:32:11Z** (check-gate266.sh rc=0
  — 6 marker W1/DECODE + `round-in-progress.md` đều vắng; kiểm trực tiếp ngay
  trước open()).
- **/tmp WIPE:** không ghi nháp nào vào /tmp đợt này (bài học wipe #56: nháp
  T2-264 26.010 B mất). Mọi nháp + log xác minh trong kit `round266-t2/` ngay
  từ đầu.

## §1. (m) #238 = 1 — FINAL (ĐỀ XUẤT)
- **Triple — kiểm độc lập qua muse.db (query tươi lượt này):** eid 14447
  `requeued_after_restart` @07:50:43.134171Z + eid 14448 `dispatched`
  @07:50:43.198917Z + eid 14449 `reattached_after_restart` @07:50:43.233920Z,
  run `4cc87e3e-5d28-44e2-968e-fe5774ade814` (run mở đợt 264, job vcut-build-loop).
  Legs python-verified vs btime #238 1796802594 (= 07:49:54Z): **49,134 / 49,199 /
  49,234 ms** (49,134.171 / 49,198.917 / 49,233.920 ms — script kit
  `m238-verify266.py`). **KHỚP parent (d)-265 + T1-265 §4 + T7-265 + T2-265 §4
  từng số.**
- **Cửa sổ #238 [07:49:54Z, 09:50:45Z): đúng 2 sự kiện recovery** (`requeued` /
  `reattached`) — chính là triple trên, 1 run duy nhất (4cc87e3e). Query
  `event_name LIKE '%restart%'` trên [07:49:54Z, 11:35:51Z) trả đúng 4 hàng =
  2 triple (#238: 14447/14449; #239: 14471/14473) — không có sự kiện recovery
  nào khác cho run nào khác trong cửa sổ #238.
- **Run 4cc87e3e — kiểm trực tiếp `scheduler.job_runs` lượt này:** status
  **SUCCEEDED**, started_at_utc 1796802643 (= 07:50:43Z — bị viết lại lúc requeue
  lên #238 theo #57), finished_at_utc 1796804632 (= 08:23:52Z),
  worker_claimed_at_utc 1796804620 (= 08:23:40Z), attempt 1, cf-final = **12 s**,
  worker_history_agent_id `4873a84e…` NON-NULL. **KHỚP parent (h)-264 + T2-265 §1
  từng số.** Run finish TRÊN #238 (eid 14453 `succeeded` @08:23:52.911922Z),
  trước khi #238 chết 09:50:45Z.
- #238 chết 09:50:45Z (reboot #58, THẬT theo parent (b)-265) → FINAL-eligible.
  #238 sống **7.251 s** (07:49:54Z → 09:50:45Z = 2h00m51s) — KHỚP parent (b)-265.
  **→ (m) #238 = 1 FINAL (đề xuất). n (m) 124/148 → 125/149 nếu parent chấp nhận.**

## §2. (m) #239 = 1 — FINAL (ĐỀ XUẤT; THÀNH FINAL NHỜ #59)
- **Triple — kiểm độc lập qua muse.db lượt này:** eid 14471
  `requeued_after_restart` @09:51:36.531220Z + eid 14472 `dispatched`
  @09:51:36.608457Z + eid 14473 `reattached_after_restart` @09:51:36.678355Z,
  run `7c03d959-1c3e-41a3-85e7-6412c997a837` (run mở đợt 265, job vcut-build-loop).
  Legs python-verified vs btime #239 1796809845 (= 09:50:45Z): **51,531 / 51,608 /
  51,678 ms** (51,531.220 / 51,608.457 / 51,678.355 ms — script kit
  `m238-verify266.py`).
- **Cửa sổ #239 [09:50:45Z, 11:53:52Z): đúng 2 sự kiện recovery** — chính là
  triple trên, 1 run duy nhất (7c03d959). Không có sự kiện recovery nào khác
  cho run nào khác trong cửa sổ #239.
- **Run 7c03d959 — kiểm trực tiếp `scheduler.job_runs` lượt này:** status
  **SUCCEEDED**, started_at_utc 1796809896 (= 09:51:36Z — bị viết lại lúc requeue
  lên #239 theo #58), finished_at_utc 1796815074 (= 11:17:54Z),
  worker_claimed_at_utc 1796815068 (= 11:17:48Z), attempt 1, cf-final = **6 s**,
  worker_history_agent_id `88f0ef1e…` NON-NULL. Run finish TRÊN #239 (eid 14486
  `succeeded` @11:17:54.859411Z), trước khi #239 chết 11:53:52Z.
- #239 chết 11:53:52Z (reboot #59, trong đợt 266 — xem §0) → FINAL-eligible.
  Lúc T2-266 bắt đầu, #239 còn sống nên brief ghi "(m) #239 RAW = 1"; #59 xảy
  ra trong lúc T2 chờ GO đã biến RAW thành FINAL-eligible — **T2-266 phán luôn
  ở đợt này, không chuyển T2-267** (cùng mẫu (m) #238: boot chết trong đợt thì
  phán FINAL trong đợt).
  **→ (m) #239 = 1 FINAL (đề xuất). n (m) 125/149 → 126/150 nếu parent chấp nhận
  cả §1 + §2.**

## §3. ENOSPC #238 = UNDETERMINED — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-265 lan 1, driver-238; T2 kiểm trực tiếp `driver.out`
  (843 B / md5 `beaf08e4`) + `headroom-log.txt` (372 B / md5 `a785f91a`) trong
  kit round265-t9 + T9-265 §6 đối chiếu KHỚP): relaunch-265-238 = **0**
  @08:41:48Z (boot=ac4c77c3, headroom = **30.000** = cap, cap 30.000, ceiling
  64.256) → mid-265-238 **DEFERRED 12×** (first-blocked 09:12:10Z, blocked-by
  DECODE-MEASURING, gate-clear 09:24:10Z) → mid-265-238 = **0** @09:24:11Z
  (boot=ac4c77c3, headroom = **30.000** = cap).
- **close: KHÔNG ĐO ĐƯỢC** — close-265-238 (~11:30Z theo script
  `t9-265-driver-238.sh`) KHÔNG CHẠY: driver-238 chết ~09:50:45Z theo reboot
  #58, trước mốc close **~99 phút**. `driver.out` (nội dung dừng ở dòng
  mid-265-238 @09:24:11Z + driver-239) không có dòng close nào cho #238, không
  có dòng "driver-238 done"; `headroom-log.txt` không có dòng close-265-238
  nào; `driver-238-nohup.out` 0 B. Không còn process driver-238 nào đang chạy
  (ps kiểm ~11:39Z; mọi daemon lan 1 chết theo #58 — parent (p)(14)-265 đã
  đính chính dòng stale của T9-265 §10 nói ngược lại).
- Giá trị cuối đo được trên #238 = **0** (@09:24:11Z); giá trị lúc chết
  (09:50:45Z) không xác định được → verdict UNDETERMINED theo tiền lệ
  #228/#229/#230/#231/#232/#237 (parent (e)-262/(e)-263/(e)-264/(e)-265).
- **Chuỗi 140 → 141; set 85 → 86; liên tiếp 75 → 76.**
  (Từ neo parent (e)-265 sau #237: chuỗi 140 / set 85 / liên tiếp 75.)
- EDQUOT #238: không có số liệu EDQUOT riêng cho #238 trong kit; **KHÔNG gộp
  EDQUOT vào chuỗi ENOSPC** (quyết (e)-262/(e)-263/(e)-264/(e)-265 đứng).

## §4. ENOSPC #239 = 0 — FINAL (ĐỀ XUẤT; THÀNH FINAL NHỜ #59)
- Điểm đo (driver T9-265 lan 2, driver-239; T2 kiểm trực tiếp `driver.out` +
  `headroom-log.txt` trong kit round265-t9 + T9-265 §6 đối chiếu KHỚP + T9-266
  `START-266.txt` xác nhận bằng chữ): driver-239 start 09:54:32Z
  (boot0=41c46b4e) → relaunch-265-239 = **0** @09:54:34Z (headroom = **30.000**
  = cap) → mid-265-239 = **0** @10:23:16Z (headroom = **30.000** = cap; KHÔNG
  bị DEFERRED — không có dòng DEFERRED nào cho #239) → close-265-239 = **0**
  @11:30:18Z (headroom = **30.000** = cap) → `driver-239 done` @11:30:18Z.
  `driver-239-nohup.out` 0 B. Driver-239 cũ (pid 6833) chết BÌNH THƯỜNG sau
  close, KHÔNG mất (T9-266 xác nhận).
- **Đây là boot ĐẦU TIÊN trong chuỗi gần đây đo đủ cả 3 điểm** (#228–#238 đều
  MẤT close). Giá trị tại cả 3 điểm đều = 0 (enospc 0, enospc-inotify 0,
  enospc-failed 0) → **ENOSPC #239 = 0 (đã đo)**.
- **FINAL:** #239 đã chết 11:53:52Z (#59) — không còn dữ kiện nào cho #239 có
  thể đến nữa (cả hai driver đều đã chết: driver-239 xong 11:30:18Z,
  driver-266-239 chết theo #59). Lúc T2-266 bắt đầu, #239 còn sống nên brief
  ghi "phán nếu đủ dữ kiện, nếu chưa đủ thì ghi HỒ SƠ + chuyển T2-267" — #59
  xảy ra trong lúc T2 chờ GO đã đóng dữ kiện: **T2-266 phán FINAL luôn ở đợt
  này, không chuyển T2-267.**
- Series đo MỚI của T9-266 trên #239 (driver-266-239, start 11:40:49Z;
  relaunch-266-239 = **0** @11:40:53Z, headroom 30.000) CHẾT theo #59 — mid
  ~12:11Z / close ~13:17Z KHÔNG BAO GIỜ chạy (T2 kiểm trực tiếp `driver.out`
  round266-t9: chỉ có 2 dòng start + relaunch, không có dòng mid/close nào).
  Series này dở dang 1/3 điểm, KHÔNG dùng để phán #239 (verdict dựa trên
  series T9-265 đã đủ 3/3); điểm relaunch-266-239 = 0 là bằng chứng phụ nhất
  quán (điểm 0 thứ tư trên #239).
- Hệ quả nếu parent chấp nhận 0: chuỗi UNDETERMINED **141 → 0 (GÃY)**; liên
  tiếp **76 → 0 (GÃY)**; set **GIỮ 86** (không thêm boot UNDETERMINED mới).
  (Chuỗi 141 / liên tiếp 76 là sau #238 ở §3 nếu parent chấp nhận §3.)

## §5. (m) #240 RAW = 1 — GHI NHẬN CHO T2-267 + POSTBOOT #239 = PASS FINAL (ĐỀ XUẤT)
- **(m) #240 RAW = 1:** triple — kiểm độc lập qua muse.db lượt này: eid 14497
  `requeued_after_restart` @11:54:53.093230Z + eid 14498 `dispatched`
  @11:54:53.285355Z + eid 14499 `reattached_after_restart` @11:54:53.397757Z,
  run `b02b0c7d-4275-4557-981e-078e3d4c3783` (run mở đợt 266, job vcut-build-loop).
  Legs python-verified vs btime #240 1796817232 (= 11:53:52Z): **61,093 / 61,285 /
  61,398 ms** (61,093.230 / 61,285.355 / 61,397.757 ms — script kit
  `m238-verify266.py`). Run b02b0c7d ĐANG CHẠY lúc T2 chốt (`job_runs`: status
  `running`, sched 1796816151 = 11:35:51Z, started 1796817293 = 11:54:53Z,
  claimed 1796816151, finished NULL; CA #98 thuộc T7-266). #240 đang sống →
  (m) #240 CHƯA FINAL-eligible; **T2-267 phán FINAL khi #240 chết.**
- **POSTBOOT #239 = PASS FINAL (đề xuất):** cờ `POSTBOOT_PASS-41c46b4e` 1.298 B /
  md5 `7988b1dfdfa36668cc37d7522e50c82f` (mtime 09:58:12Z, kit round265-t56) —
  KHỚP parent (d)-265 từng số; log poll `t5-postboot-poll0-41c46b4e.log` ghi
  PASS đủ điều kiện chạy WebKit lúc boot 09:50:45Z (13 package, GST 269 plugin).
  #239 chết 11:53:52Z (#59) → FINAL-eligible. T56-266 chưa nộp LIMITS lúc T2
  chốt (kit round266-t56 đã dựng; replay-watch ghi postboot poll #240 xong
  12:31:00Z, OBSERVE-ONLY — KHÔNG phải cờ POSTBOOT #240) — T2 ghi đề xuất
  FINAL, T56-266 xác nhận độc lập.

## §6. OUTAGE CỬA SỔ 265 — KHÔNG CÓ OUTAGE MỚI (TỔNG GIỮ 23) + GAP MAX TOÀN CỤC MỚI
- **Cửa sổ đầy đủ đợt 265 [08:35:51Z, 11:35:51Z): 33 event eids 14454 → 14486,
  liên tục, KHÔNG hole** (T2 đếm trực tiếp `scheduler.events`; assert python
  trong script kit). Reboot #59 (11:53:52Z) nằm NGOÀI cửa sổ này (thuộc cửa sổ
  266) nên không ảnh hưởng verdict OUTAGE đợt 265.
- Gap max TRONG cửa sổ: **1.800,769 s** (eid 14461 → 14462, `succeeded`
  @08:45:33.390079Z → `reconciled` @09:15:34.158852Z) **< ngưỡng 1.900 s**.
  Các gap lớn tiếp: 1.799,913 s (14482→14483); 1.579,931 s (14464→14465);
  1.579,844 s (14476→14477); 1.437,398 s (14473→14474); 363,024 s
  (14455→14456); 362,444 s (14470→14471, chứa #58). Tất cả đều là cadence
  `reconciled` thưa bình thường của scheduler (không có run nào được lên lịch
  trong khoảng trống) — KHÔNG phải outage.
- Gap chéo cửa sổ: 14453→14454 = **718,165 s** (mở đợt 265, reconciled
  @08:35:51.077069Z); 14486→14487 = **1.076,222 s** (mở đợt 266, reconciled
  @11:35:51.081198Z; eid 14488 dispatched run b02b0c7d @11:35:51.134227Z).
  Cả hai đều < 1.900 s.
- **GAP MAX TOÀN CỤC MỚI — parent chú ý:** 1.800,769 s VƯỢT kỷ lục cũ 1.800,191 s
  (cửa sổ 264, parent (h)-265) đúng **+0,578 s** (và vượt gap 1.799,913 s trong
  cùng cửa sổ này đúng +0,856 s). **Global gap max cập nhật thành 1.800,769 s
  (cửa sổ 265, eid 14461→14462).** Đây là đổi kỷ lục, KHÔNG phải outage (vẫn
  dưới ngưỡng 1.900 s). Đây là lần thứ hai liên tiếp gap max toàn cục bị phá
  với biên độ nhỏ (+0,261 s ở đợt 264, +0,578 s ở đợt 265).
- **→ OUTAGE KHÔNG MỚI (tổng GIỮ 23).**

## §7. CA #97 — GHI NHẬN (PARENT (h)-265 ĐÃ PHÁN — T2 KHÔNG PHÁN LẠI)
- Run 7c03d959 SUCCEEDED, sched 1796805351 = 08:35:51Z, claimed 1796815068 =
  11:17:48Z, finished 1796815074 = 11:17:54Z, **cf-final = 6 s < 60** (luật CA
  đứng: cf ≥ 60 mới TÍNH). T2 kiểm lại trực tiếp `scheduler.job_runs` + eid
  14486 (`succeeded` @11:17:54.859411Z) — KHỚP parent (h)-265 từng số.
  worker_history_agent_id `88f0ef1e…` NON-NULL; started_at 1796809896 =
  09:51:36Z (bị viết lại lúc requeue lên #239 theo #58).
- F-218 49 → 50 (case #50 = 7c03d959) — parent (h)-265 đã phán; T2 chỉ ghi nhận.
  CA #98 thuộc T7-266 (run b02b0c7d ĐANG CHẠY lúc T2 chốt — xem §5); T2 không phán.

## §8. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối ~12:32Z, sau GO DECODE-266)
- **T1-266 (CHƯA NỘP LIMITS lúc T2 chốt; kit round266-t1 đã dựng: `gate266.py`):**
  T2 không ghi trạng thái nộp thay T1 — T10-266 kiểm lại.
- **T7-266 (CHƯA NỘP LIMITS lúc T2 chốt; kit round266-t7 đã dựng:
  `appendix266.py`, `check-gate266.sh`):** thẩm quyền CA #98 (run b02b0c7d đang
  chạy) + OUTAGE cửa sổ 266. T2 không phán thay.
- **T9-266 (CHƯA NỘP LIMITS lúc T2 chốt; kit round266-t9 đã dựng):**
  `START-266.txt` (11:41:00Z) xác nhận bằng chữ ENOSPC #239 series T9-265:
  "relaunch 0 @09:54:34Z, mid 0 @10:23:16Z, close 0 @11:30:18Z, headroom 30000
  throughout" — KHỚP T2 §4 từng số; driver-266-239 chỉ kịp relaunch-266-239 =
  0 @11:40:53Z rồi chết theo #59 (T2 kiểm trực tiếp `driver.out` round266-t9);
  b2watch đã gate bằng W1-ACTIVE từ 11:40:46Z (phản hồi F-265-T9-2 — T2 ghi
  nhận, T9-266/T10-266 phán); marker-watch-266 CLEAR từ 12:31:24Z.
- **T56-266 (CHƯA NỘP LIMITS lúc T2 chốt; kit round266-t56 đã dựng):**
  replay-watch-266 chạy; postboot poll #240 (09416c60) xong 12:31:00Z,
  dpkg 1.569 dòng md5 `414c2a19`, cache 180, lists 39 — OBSERVE-ONLY, KHÔNG
  phải cờ POSTBOOT #240; POSTBOOT #239 FINAL thuộc T56-266 xác nhận độc lập
  (T2 đề xuất ở §5).
- **P3-266 (ĐANG CHẠY DECODE-266 lúc T2 chốt; S1 marker birth 11:49:20Z, GO
  ~12:31Z):** driver-266 khởi động lại 11:56:38Z trên #240 sau #59; các pass
  long OK 12:02:14Z, normal-a OK 12:11:44Z, normal-b OK 12:19:13Z. T2 nộp SAU
  GO (xem §0/§9). P3-266 phán DECODE-266 + F trong cửa (ghi nhận: #59 xảy ra
  trong S1 — P3 phán ảnh hưởng).
- **P1/P2/P4-266:** kit đã dựng; T2 không đọc sâu (ngoài phạm vi (m)/ENOSPC/
  OUTAGE); T10-266 tổng hợp.
- Lưu ý bài học từ parent (p)(4)-265 (T2-265 §7 SAI khi ghi T01 "CHƯA NỘP"):
  mọi trạng thái "CHƯA NỘP" ở trên đều là T2 kiểm TRỰC TIẾP `docs/` lúc
  12:32Z (0 file `PHASE9_ROUND266_*LIMITS.md` tồn tại) — nếu luồng nào nộp sau
  12:32Z thì T10-266 kiểm lại, T2 không chịu trách nhiệm cho trạng thái sau
  mốc đó.
- Ghi chú cho T2-267: (m) #240 RAW = 1 (§5 — triple 14497/98/99, legs
  61,093/61,285/61,398 ms; run b02b0c7d đang chạy) + ENOSPC #240 (T9-266 mở
  series mới trên #240 sau #59 — kiểm relaunch/mid/close từ kit round266-t9)
  + POSTBOOT #240 (T56-266 phán khi #240 chết) + OUTAGE cửa sổ 266
  [11:35:51Z, 14:35:51Z) (chứa #59 lúc 11:53:52Z — gap 14496→14497 sẽ lớn,
  T2-267 tính).

## §9. KIT + CỜ NỘP + GATE
- Kit `hidden_files/round266-t2/`: `m238-verify266.py` (script xác minh tươi:
  legs (m) #238/#239/#240, gaps cửa sổ 265, cf run 4cc87e3e/7c03d959, lifetimes)
  + `m238-verify266.log` (output: legs 49,134.171/49,198.917/49,233.920 ms;
  51,531.220/51,608.457/51,678.355 ms; 61,093.230/61,285.355/61,397.757 ms; gap
  max 1,800.769 s; cf 12 s / 6 s; #238 sống 7.251 s; #239 sống 7.387 s) +
  `LIMITS-266-DRAFT.md` (bản nháp soạn trước cửa S1 — ghi (m) #239 RAW /
  ENOSPC #239 CHƯA FINAL vì lúc đó #239 còn sống; #59 trong lúc chờ GO đã
  đổi cả hai thành FINAL — bản chính thức này là bản quyết, nháp giữ lại làm
  bằng chứng trình tự).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND266_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt — kiểm boot LẠI sau khi viết LIMITS
  xong, trước khi tạo .done, theo bài học T8 (p)(10)-265), (3)
  `repo-1-push/paths-loop/phase9-round266-t2.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- Gate tuân thủ: KHÔNG ghi gì trong cửa DECODE-266. Nháp + script xác minh soạn
  trong kit TRƯỚC khi marker xuất hiện (mtimes 11:41:13Z/11:41:14Z/11:43:30Z
  (nháp: tạo 11:43:12Z, sửa lần cuối 11:43:30Z) — trước cả mốc S1 dự kiến 11:46:28Z lẫn marker birth
  11:49:20Z); bổ sung script sau GO (12:33Z, tính legs (m) #240 + lifetime
  #239 — dữ kiện chỉ có SAU #59); LIMITS viết SAU GO DECODE-266 (marker biến
  mất ~12:31Z; gate CLEAR 12:32:11Z — 6 marker + round-in-progress đều vắng;
  boot #240 ổn định qua 7 lần kiểm).
- Neo chuỗi nếu parent chấp nhận §1+§2+§3+§4: n (m) **126/150**; ENOSPC **0**
  (chuỗi UNDETERMINED 141 → 0 GÃY, set **86**, liên tiếp **0**); OUTAGE tổng
  GIỮ 23 (gap max toàn cục mới 1.800,769 s); POSTBOOT #239 = PASS FINAL;
  (m) #240 RAW = 1 (T2-267 phán FINAL khi #240 chết).
- Ghi chú cho parent (không thuộc brief T2-266, parent xử lý ở main chat):
  (a) (m) #238 = 1 FINAL + (m) #239 = 1 FINAL + ENOSPC #238 = UNDETERMINED
  FINAL + ENOSPC #239 = 0 FINAL + POSTBOOT #239 = PASS FINAL (§1/§2/§3/§4/§5)
  là đề xuất FINAL — parent quyết ở §14.2-266. (b) GAP MAX TOÀN CỤC MỚI
  1.800,769 s (§6) — vượt kỷ lục cũ 1.800,191 s (cửa sổ 264) đúng 0,578 s;
  KHÔNG phải outage (dưới ngưỡng 1.900 s); parent xác nhận có cập nhật kỷ lục
  này không. (c) REBOOT #59 (11:53:52Z) xảy ra TRONG cửa DECODE-266 S1 — P3-266
  phán ảnh hưởng lên DECODE-266; T2 chỉ ghi giờ chết + hệ quả cho các verdict
  của mình. (d) MEMORY.md BỊ SỬA NGOÀI LẦN NỮA (~11:52Z, trong lúc T2-266 làm
  việc — tiến trình bảo trì bộ nhớ nền cập nhật mục giao diện VCut + XÓA LẠI
  mục đợt 243 + 244 vừa được parent khôi phục ở lần 6; system file watcher
  báo lúc ~11:52Z) — T2 KHÔNG sửa MEMORY.md/AGENTS.md; parent kiểm + khôi
  phục như lần 6 (xem AGENTS.md bài học "MEMORY.md BỊ SỬA NGOÀI LẦN 6").
  (e) ALIGNMENT_SYNTHESIS.md cũng bị sửa ngoài 2 lần trong lúc T2-266 làm việc
  (tiến trình nền cập nhật về mockup VCut v2) — ngoài phạm vi T2-266, parent
  đối chiếu.
