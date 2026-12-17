# PHASE9_ROUND268_T2_LIMITS.md
# T2-268 — (m) / ENOSPC / OUTAGE / POSTBOOT — ĐỢT 268
# Mở đợt: 17:35:51Z 09/12/2026 (00:35:51 +07 10/12). Hạn cứng: 20:35:51Z (03:35:51 +07 10/12).
# Nộp: ~17:47Z, TRƯỚC hạn nộp sớm ~19:35:51Z.
# Boot lúc mở đợt: #242 (DỰ KIẾN theo brief — ĐÃ KIỂM CHỨNG: btime 1796837706
#   = 17:35:06Z, boot_id b062a815-f7c5-41fe-a1a7-28f72747e7d8; #241 chết 17:35:06Z
#   theo reboot #61, đúng 45 s TRƯỚC khi đợt mở).
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-268.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Neo parent-266 (§14.2-266, agg T10-đóng 107.942 B / `85af5269`, ĐỢT SẠCH #47;
# tổng điền sẵn GIỮ 41):
# r266 = 14/32/32/29; 204–266 = 804/3.292/3.088/3.044; (q) parent-266 = 67;
# (d) (m) #238 = 1 FINAL; (m) #239 = 1 FINAL; (m) #240 RAW = 1;
#   n (m) 124/148 → 126/150;
# (e) ENOSPC #238 = UNDETERMINED FINAL (chuỗi 140 → 141, set 85 → 86,
#   liên tiếp 75 → 76); ENOSPC #239 = 0 FINAL (chuỗi 141 → 0 GÃY,
#   liên tiếp 76 → 0 GÃY, set GIỮ 86); OUTAGE cửa 265 KHÔNG MỚI (tổng GIỮ 23;
#   gap max 1.800,769 s (14461→14462) — GAP MAX TOÀN CỤC MỚI; cửa 266 gap max
#   1.783,728 s tại event 14509, dưới ngưỡng);
# (g) POSTBOOT #239 = PASS FINAL (cờ 1.298 B / `7988b1df`); POSTBOOT #240 = PASS,
#   CHƯA FINAL (cờ 1.288 B / `3755a245`, viết 12:32Z; #240 chết 13:50:21Z (#60)
#   → FINAL-eligible); POSTBOOT #241: chưa có cờ (postboot_exit=1 suốt poll
#   #151–#179 của T4; dpkg 2 dòng; chưa apt replay); Marker 155 → 157;
#   STALE 26 → 27;
# (h) CA #97 = KHÔNG TÍNH; CA #98 = KHÔNG TÍNH (cf-final 14 s; NHẠY — verdict
#   đổi chiều theo viết-lại); F-218 50 → 51; (c2) GIỮ 12; họ CA GIỮ 57;
#   worker đổi muộn 10 LẦN LIÊN TIẾP #89–#98.
# Đợt 267 ĐÃ BỎ QUA HOÀN TOÀN (lượt cron 267 bỏ qua vì chốt chặn
# `round-in-progress.md` còn tồn tại — đợt main-chat triển khai giao diện v4;
# T2 xác minh trực tiếp: KHÔNG kit round267-* nào tồn tại trong hidden_files;
# chốt chặn hiện VẮNG lúc 17:45:42Z nên đợt 268 chạy bình thường). Vì 267 bị
# bỏ qua, T2-268 hấp thụ toàn bộ bàn giao (q)-266 vốn dành cho T2-267.

## §0. BOOT #242 ĐANG SỐNG + REBOOT #61 + BỐI CẢNH NỘP
- **Boot #242 ĐANG SỐNG lúc nộp:** `uptime -s` = 17:35:06Z, `/proc/stat` btime
  1796837706, boot_id `b062a815-f7c5-41fe-a1a7-28f72747e7d8` — kiểm 17:41:18Z,
  17:45:42Z và lại ngay trước khi ghi (~17:47Z), không đổi → không có reboot
  #62 tới lúc nộp.
- **REBOOT #61 — #241 CHẾT 17:35:06Z, 45 s TRƯỚC khi đợt mở.** Bằng chứng độc
  lập 2 nguồn: (1) boot_id đổi `fde9d008` → `b062a815`, `uptime -s`
  13:50:21Z → 17:35:06Z (kiểm trực tiếp 17:41:18Z); (2) muse.db triple (m)
  #241 cho run b02b0c7d: eid 14518/14519/14520 @13:51:12Z (xem §2) — run này
  chỉ có thể requeue lên #241 sau khi #60 giết #240, và #241 phải chết thì
  boot mới #242 mới xuất hiện. #241 sống **13.485 s** (13:50:21Z → 17:35:06Z
  = 3h44m45s) — dài nhất trong các boot gần đây (#238: 7.251 s; #239: 7.387 s;
  #240: 6.989 s). #61 THẬT/KHÔNG thuộc T1-268/T01-268 survey; T2 chỉ ghi giờ
  chết + hệ quả cho (m)/ENOSPC/POSTBOOT #240/#241 (§1/§2/§3/§6).
  #61 giết daemon lan 4 của T9-266 trên #241 (sampler 3487, b2watch-gated
  3498, marker-watch 3508/3513, autotrigger-live 3520 — relaunch 13:56:35Z;
  lần ghi cuối quan sát được của T9-266 là mẫu đầu #241, không có quan sát
  nào sau 14:20Z vì T4 đóng poll lúc đó và đợt 267 bị bỏ qua).
- **KHÔNG có cửa DECODE/W1 nào đang mở lúc T2-268 viết LIMITS:** gate-check
  17:45:42Z — `DECODE-MEASURING`/`W1-ACTIVE` đều vắng ở cả repo-1/ và
  hidden_files/; `round-in-progress.md` vắng. P3-268 chưa mở DECODE lúc T2
  nộp (T2 nộp sớm, ~17:47Z — trước mọi cửa đo của đợt 268).
- **/tmp:** không ghi nháp nào vào /tmp đợt này (bài học wipe #56). Mọi nháp +
  log xác minh trong kit `round268-t2/` ngay từ đầu.

## §1. (m) #240 = 1 — FINAL (ĐỀ XUẤT)
- **Triple — kiểm độc lập qua muse.db (query tươi lượt này):** eid 14497
  `requeued_after_restart` @11:54:53.093230Z + eid 14498 `dispatched`
  @11:54:53.285355Z + eid 14499 `reattached_after_restart` @11:54:53.397757Z,
  run `b02b0c7d-4275-4557-981e-078e3d4c3783` (run mở đợt 266, job vcut-build-loop).
  Legs python-verified vs btime #240 1796817232 (= 11:53:52Z): **61,093 / 61,285 /
  61,398 ms** (61,093.230 / 61,285.355 / 61,397.757 ms — script kit
  `m240-verify268.py`). **KHỚP T2-266 §5 + parent (d)-266 từng số.**
- **Cửa sổ #240 [11:53:52Z, 13:50:21Z): đúng 2 sự kiện recovery** (`requeued` /
  `reattached`) — chính là triple trên, 1 run duy nhất (b02b0c7d). Query
  `event_name LIKE '%restart%'` trên [11:53:52Z, 17:35:51Z) trả đúng 4 hàng =
  2 triple (#240: 14497/14499; #241: 14518/14520 — xem §2) — không có sự kiện
  recovery nào khác cho run nào khác trong cửa sổ #240.
- **Run b02b0c7d — kiểm trực tiếp `scheduler.job_runs` lượt này:** status
  **timeout**, scheduled_for_utc 1796816151 (= 11:35:51Z — run mở đợt 266),
  started_at_utc 1796824272 (= 13:51:12Z — BỊ VIẾT LẠI LẦN 2 lúc requeue lên
  #241 theo #60, xem §2; lúc T2-266 kiểm là 1796817293 = 11:54:53Z),
  finished_at_utc 1796827016 (= 14:36:56Z), worker_claimed_at_utc 1796827002
  (= 14:36:42Z), attempt 1, worker_execution_timed_out true,
  worker_history_agent_id `657a24b0…` NON-NULL, cf-final = **14 s**
  (1796827016 − 1796827002). **KHỚP parent (h)-266 từng số** (parent đã phán
  CA #98 = KHÔNG TÍNH từ cf-final 14 s — T2 KHÔNG phán lại, chỉ ghi nhận ở §7).
  Run TIMEOUT không làm mất triple (m): (m) đếm sự kiện recovery (requeue +
  reattach) trên boot, không đếm trạng thái cuối của run — tiền lệ (m) đếm
  mọi boot có triple, bất kể run kết thúc ra sao; run finish TRÊN #241
  (eid 14525 `timeout` @14:36:56.058526Z), sau khi #240 đã chết.
- #240 chết 13:50:21Z (reboot #60, THẬT theo parent (b)-266) → FINAL-eligible.
  #240 sống **6.989 s** (11:53:52Z → 13:50:21Z = 1h56m29s) — KHỚP parent (b)-266.
  **→ (m) #240 = 1 FINAL (đề xuất). n (m) 126/150 → 127/151 nếu parent chấp nhận
  §1 (chưa tính §2).**

## §2. (m) #241 = 1 — FINAL (ĐỀ XUẤT; NGOÀI BRIEF — CÙNG RUN, TRIPLE THỨ 2)
- **Triple — kiểm độc lập qua muse.db (query tươi lượt này):** eid 14518
  `requeued_after_restart` @13:51:12.166893Z + eid 14519 `dispatched`
  @13:51:12.249364Z + eid 14520 `reattached_after_restart` @13:51:12.280887Z,
  run `b02b0c7d-4275-4557-981e-078e3d4c3783` (CÙNG run mở đợt 266 — run này bị
  requeue HAI LẦN: lần 1 lên #240 theo #59, lần 2 lên #241 theo #60).
  Legs python-verified vs btime #241 1796824221 (= 13:50:21Z): **51,167 / 51,249 /
  51,281 ms** (51,166.893 / 51,249.364 / 51,280.887 ms — script kit
  `m240-verify268.py`). **SỐ MỚI — chưa từng xuất hiện ở đợt nào trước** (T2-266
  đóng 12:33Z, trước khi triple này xảy ra 13:51:12Z; T2-267 không tồn tại vì
  đợt 267 bị bỏ qua).
- **Cửa sổ #241 [13:50:21Z, 17:35:06Z): đúng 2 sự kiện recovery** — chính là
  triple trên, 1 run duy nhất (b02b0c7d). Không có sự kiện recovery nào khác
  cho run nào khác trong cửa sổ #241 (query `%restart%` trên [11:53:52Z,
  17:35:51Z) chỉ trả 4 hàng = 2 triple, xem §1).
- **Btime #241 dùng để tính legs là 1796824221 = 13:50:21Z** — số ĐÃ ĐƯỢC T4
  TỰ SỬA trong §1 cuối của T4-266 (dòng 22) + parent (p)(1)-266 xác nhận
  ("ĐÍNH CHÍNH CỦA T10 ĐÃ LỖI THỜI... btime đúng là 1796824221"). T2-268 kiểm
  lại độc lập: `date -d @1796824221` = 13:50:21Z, khớp `uptime -s` của T4-266
  và T9-266 (13:54:52Z). Số nháp sai cũ 1796821821 (= 13:10:21Z) KHÔNG được
  dùng ở đâu trong file này (bài học brief mục 5).
- Run b02b0c7d finish TRÊN #241 (eid 14525 `timeout` @14:36:56.058526Z, trước
  khi #241 chết 17:35:06Z); started_at bị viết lại thành 13:51:12Z đúng bằng
  mốc requeue lần 2 — nhất quán với triple này.
- #241 chết 17:35:06Z (reboot #61, 45 s trước khi đợt 268 mở) → FINAL-eligible.
  **→ (m) #241 = 1 FINAL (đề xuất). n (m) 127/151 → 128/152 nếu parent chấp nhận
  cả §1 + §2.** T2 ghi rõ đây là đề xuất NGOÀI brief (brief chỉ giao (m) #240):
  cùng mẫu tiền lệ (m) #239 ở đợt 266 (T2-266 phán FINAL trong đợt boot chết),
  và T2-268 là luồng T2 ĐẦU TIÊN tồn tại sau khi #241 chết (267 bị bỏ qua) —
  nếu parent muốn giữ (m) #241 cho T2-269 thì bác §2, giữ §1; số n (m) khi đó
  là 127/151.
- Hệ quả cho CA: run b02b0c7d là CA #98 (parent (h)-266 đã phán KHÔNG TÍNH);
  triple thứ 2 KHÔNG tạo CA mới (cùng run, cùng CA #98). Worker đổi muộn:
  hist `657a24b0` NON-NULL, worker hiện tại `4f4d416c` ≠ hist — chuỗi 10 liên
  tiếp #89–#98 đã được parent phán ở (h)-266; (m) #241 không đổi chuỗi này
  (chuỗi đếm theo CA/run, không đếm theo triple).

## §3. ENOSPC #240 = 0 — FINAL (ĐỀ XUẤT)
- Điểm đo (driver T9-266 lan 3, driver-266-240, pid 44314; T2 kiểm trực tiếp
  `driver-240.out` (392 B / md5 `f4f9b838`) + `headroom-240-log.txt` (223 B /
  md5 `bbdd902b`) trong kit round266-t9 + T9-266 §6/§114 đối chiếu KHỚP từng
  số): driver-240 start 12:47:15Z (boot0=09416c60) → relaunch-266-240 = **0**
  @12:47:34Z (headroom = **30.000** = cap, cap 30.000, ceiling 64.256) →
  mid-266-240 = **0** @13:10:15Z (headroom = **30.000** = cap; KHÔNG bị
  DEFERRED — không có dòng DEFERRED nào cho #240) → close-266-240 = **0**
  @13:28:19Z (headroom = **30.000** = cap) → `driver-240 done` @13:28:19Z
  (thoát bình thường sau close, TRƯỚC FREEZE 13:35:51Z 7m32s).
  `driver-240-nohup.out` 0 B. Cả 3 điểm đều enospc = 0, enospc-inotify = 0,
  enospc-failed = 0.
- **Đây là boot THỨ HAI liên tiếp đo đủ cả 3 điểm** (#239 đủ 3/3 ở đợt 266;
  #228–#238 đều MẤT close). Giá trị tại cả 3 điểm đều = 0 → **ENOSPC #240
  = 0 (đã đo)**.
- **FINAL:** #240 đã chết 13:50:21Z (#60, THẬT theo parent (b)-266) — driver
  đã thoát bình thường 13:28:19Z, không còn dữ kiện nào cho #240 có thể đến
  nữa (daemon lan 3 chết theo #60; driver-240 không chạy lại sau close).
- Hệ quả nếu parent chấp nhận 0: chuỗi UNDETERMINED **GIỮ 0** (đã về 0 sau
  #239 = 0 ở (e)-266 — boot đo được 0 không nối chuỗi UNDETERMINED);
  liên tiếp **GIỮ 0**; set **GIỮ 86** (không thêm boot UNDETERMINED mới).
  (Chuỗi 0 / liên tiếp 0 / set 86 là sau #239 ở (e)-266 nếu parent giữ
  nguyên (e)-266 — T2-268 không đổi.)
- EDQUOT #240: không có số liệu EDQUOT riêng cho #240 trong kit; **KHÔNG gộp
  EDQUOT vào chuỗi ENOSPC** (quyết (e)-262/(e)-263/(e)-264/(e)-265/(e)-266 đứng).
- ENOSPC #241: KHÔNG CÓ DỮ KIỆN — T9-266 KHÔNG khởi động driver-266-241
  ("T9-267 khởi động driver của mình lúc mở đợt 267" — T9-266 §6; đợt 267 bị
  bỏ qua nên driver không bao giờ chạy). T9-268 khởi động driver mới trên
  #242; ENOSPC #241 chờ T9-268 phán theo probe tích lũy (journalctl) nếu có,
  nếu không thì ghi UNDETERMINED/HỒ SƠ theo tiền lệ — T2-268 không phán thay
  (xem §8).

## §4. OUTAGE CỬA SỔ 266 — KHÔNG CÓ OUTAGE MỚI (TỔNG GIỮ 23) (ĐỀ XUẤT)
- **Cửa sổ đầy đủ đợt 266 [11:35:51Z, 14:35:51Z): 37 event eids 14487 → 14523,
  liên tục, KHÔNG hole** (T2 đếm trực tiếp `scheduler.events`; assert python
  trong script kit `m240-verify268.py`). Reboot #60 (13:50:21Z) nằm TRONG cửa
  sổ này (triple #241 14518/19/20 @13:51:12Z là hệ quả trực tiếp) nhưng không
  tạo gap vượt ngưỡng (xem dưới). Reboot #61 (17:35:06Z) nằm NGOÀI cửa sổ này
  (thuộc cửa sổ 268).
- Gap max TRONG cửa sổ: **1.783,728 s** (eid 14508 → 14509, `succeeded`
  @12:45:50.562247Z → `reconciled` @13:15:34.290107Z) **< ngưỡng 1.900 s**.
  **KHỚP parent (e)-266 từng số** ("cửa 266 gap max 1.783,728 s tại event
  14509"). Các gap lớn tiếp: 1.579,501 s (14502→14503); 1.579,408 s
  (14511→14512); 1.461,832 s (14520→14521, chứa #60 — requeue #241 xong mới
  có reconciled tiếp); 1.240,954 s (14499→14500, chứa #59); 558,250 s
  (14496→14497, chứa triple #240). Tất cả đều là cadence `reconciled` thưa
  bình thường của scheduler (không có run nào được lên lịch trong khoảng
  trống) — KHÔNG phải outage.
- Gap chéo cửa sổ: 14486→14487 = **1.076,222 s** (mở đợt 266, reconciled
  @11:35:51.081198Z; eid 14486 `succeeded` @11:17:54.859411Z — KHỚP T2-266 §6);
  14523→14524 = **1.216,782 s** (mở đợt 267 — cửa sổ bị bỏ qua, reconciled
  @14:35:51.033777Z). Cả hai đều < 1.900 s.
- **GAP MAX TOÀN CỤC GIỮ NGUYÊN 1.800,769 s** (cửa sổ 265, eid 14461→14462,
  parent (e)-266): gap max cửa 266 (1.783,728 s) THẤP HƠN kỷ lục đứng đúng
  17,041 s — không phá kỷ lục.
- **→ OUTAGE KHÔNG MỚI (tổng GIỮ 23).**

## §5. QUAN SÁT NGOÀI CỬA SỔ 266 — GAP 4.803,312 s TRONG CỬA SỔ 267 (BỊ BỎ QUA):
##   ỨNG VIÊN OUTAGE #24 — T2-268 KHÔNG PHÁN, CHUYỂN PARENT QUYẾT
- **Cửa sổ 267 [14:35:51Z, 17:35:51Z) (đợt 267 BỊ BỎ QUA, không có T2-267):
  27 event eids 14524 → 14550, liên tục, KHÔNG hole** (T2 đếm trực tiếp
  `scheduler.events`; assert python trong script kit). Gap max:
  **4.803,312 s** (eid 14545 → 14546, `succeeded` @16:15:34.285429Z →
  `reconciled` @17:35:37.597737Z) — **VƯỢT ngưỡng 1.900 s đúng 2.903,312 s**.
  Các gap lớn tiếp trong cửa 267: 1.800,020 s (14533→14534); 1.799,990 s
  (14542→14543); 1.579,838 s (14536→14537) — đều là cadence reconciled bình
  thường (~30 phút); chỉ gap 14545→14546 là bất thường (80 phút không có
  BẤT KỲ event nào).
- **Bằng chứng run bị trễ trong gap:** query `scheduler.job_runs` trên
  scheduled_for_utc ∈ [16:15:00Z, 17:36:40Z] — run `7986fdb8` (job
  `feed-pulse-23`) scheduled_for_utc 1796834514 = **16:41:54Z** nhưng
  dispatched (eid 14547) + started_at_utc 1796837737 = **17:35:37Z** — trễ
  **3.223 s** so với lịch. Run `fbe185b2` (job `heartbeat`) sched 17:34:10Z,
  dispatched 17:35:37Z (trễ 87 s — trong biên bình thường). Run mở đợt 268
  `d06e2124` (job vcut-build-loop) sched 1796837751 = 17:35:51Z, status
  `running` lúc T2 kiểm — chính lượt cron này. Scheduler "tỉnh lại" lúc
  17:35:37Z và xả backlog (feed-pulse + heartbeat cùng giây) — mẫu này
  giống stall phía scheduler/host hơn là cadence thưa bình thường (trong
  cadence bình thường, reconciled vẫn xuất hiện mỗi ~30 phút như 8 lần
  trước đó trong cửa 267).
- **T2-268 KHÔNG PHÁN OUTAGE cho cửa 267** vì: (a) ngoài cửa sổ brief giao
  (cửa 266); (b) không có T2-267, không có tiền lệ phán OUTAGE cho cửa sổ
  của đợt bị bỏ qua; (c) T2 chưa kiểm được nguyên nhân phía host (scheduler
  stall vs host suspend vs không có job nào được lên lịch — riêng feed-pulse
  trễ 3.223 s là bằng chứng mạnh nhưng chưa đủ để tự kết luận). **Chuyển
  parent quyết ở §14.2-268:** (i) cửa 267 có tính OUTAGE MỚI #24 không
  (tổng 23 → 24)? (ii) gap max toàn cục có cập nhật thành 4.803,312 s không
  (vượt kỷ lục đứng 1.800,769 s đúng 3.002,543 s)? (iii) T10-268 có ghi
  OUTAGE này vào §14.2-268 hay để riêng cho đợt 267-bỏ-qua? T2 ghi nhận:
  nếu parent phán TÍNH, đây là OUTAGE đầu tiên kể từ #23 (đợt 256) và là
  gap lớn nhất từng quan sát (vượt xa kỷ lục cũ).
- Lưu ý: gap 14545→14546 KHÔNG thuộc cửa 266 nên KHÔNG ảnh hưởng verdict
  OUTAGE cửa 266 ở §4 (KHÔNG MỚI, tổng GIỮ 23 theo §4 nếu parent chưa phán
  §5).

## §6. POSTBOOT #240 = PASS — FINAL (ĐỀ XUẤT); POSTBOOT #241 = KHÔNG PASS (ĐỀ XUẤT, ĐÃ ĐÓNG)
- **POSTBOOT #240 = PASS FINAL (đề xuất):** cờ
  `round266-t56/POSTBOOT_PASS-09416c60` **1.288 B / md5 `3755a24523372ed4e5361eff6022dda3`**
  (mtime 12:32:32Z, kit round266-t56 — T2 kiểm trực tiếp stat + md5sum +
  cat lượt này) — **KHỚP brief + parent (g)-266 từng số.** Nội dung cờ:
  poll0 PASS (t56-postboot-poll0-09416c60.log 816 B / md5 `95cece84`,
  12:02:45Z, exit 0, boot+8m53s; replay ĐÃ XONG trước poll0: dpkg 1.569 dòng,
  GST 269, cache 180, lists 39); poll2 byte-identical poll0; selfcheck 6/6 lib;
  watcher gen 14 REPLAY_DONE 12:30:59Z. #240 chết 13:50:21Z (#60, THẬT theo
  parent (b)-266) → FINAL-eligible. T56-268 xác nhận độc lập (T56 là owner
  cờ); T2 đề xuất FINAL, không phán thay T56.
- **POSTBOOT #241 = KHÔNG PASS — CHƯA CÓ CỜ (đề xuất, ĐÃ ĐÓNG vì #241 đã chết):**
  (1) `find` tên `*fde9d008*` trên toàn `hidden_files/` + `repo-1/` (kể cả
  `repo-1/hidden_files/`) trả RỖNG — **không tồn tại file cờ nào cho #241**;
  (2) T4-266 §1/§11 (T2 đọc trực tiếp, dùng số §1 CUỐI đã tự sửa):
  postboot_exit=1 suốt poll #151–#179 (tới 14:19:20Z), dpkg **2 dòng**,
  apt=0, dpkgx=0, không process apt/dpkg, không cờ POSTBOOT_PASS-fde9d008,
  RAM avail 426–808 MB (< 1024); watcher gen 14 chết theo #60, chưa relaunch
  lúc T4 đóng; (3) T56-266 LIMITS: KHÔNG nhắc #241 lần nào (T56-266 đóng
  13:39Z, trước #60); (4) đợt 267 BỊ BỎ QUA → không có T56-267/T5-267 nào
  làm postboot/replay trên #241; (5) #241 đã chết 17:35:06Z (#61) → không
  còn dữ kiện postboot nào cho #241 có thể đến nữa. **→ POSTBOOT #241 =
  KHÔNG PASS (không đủ điều kiện chạy WebKit lúc boot; chưa từng có cờ),
  verdict ĐÃ ĐÓNG.** T5-268/T56-268 chỉ cần xác nhận độc lập (đọc lại poll
  T4 #151–#179 + find cờ), không cần đo thêm trên #241 vì boot đã chết.
  Caveat: T2 không kiểm được đợt main-chat (triển khai v4) có apt replay
  trên #241 trong [14:20Z, 17:35:06Z) hay không — nhưng replay (nếu có) mà
  không để lại cờ POSTBOOT_PASS-fde9d008 thì verdict "chưa có cờ" vẫn đứng;
  nếu main-chat có cờ ở nơi khác ngoài phạm vi find thì T56-268 kiểm lại.

## §7. CA #98 — GHI NHẬN (PARENT (h)-266 ĐÃ PHÁN — T2 KHÔNG PHÁN LẠI)
- Run b02b0c7d SUCCEEDED? KHÔNG — status **timeout**,
  worker_execution_timed_out true, sched 1796816151 = 11:35:51Z, claimed-cuối
  1796827002 = 14:36:42Z, finished 1796827016 = 14:36:56Z, **cf-final = 14 s
  < 60** (luật CA đứng: cf ≥ 60 mới TÍNH). T2 kiểm lại trực tiếp
  `scheduler.job_runs` + eid 14525 (`timeout` @14:36:56.058526Z) — KHỚP parent
  (h)-266 từng số. worker_history_agent_id `657a24b0…` NON-NULL;
  started_at 1796824272 = 13:51:12Z (bị viết lại LẦN 2 lúc requeue lên #241
  theo #60 — xem §1/§2).
- CA #98 = KHÔNG TÍNH (parent đã phán); F-218 50 → 51 (case #51 = b02b0c7d);
  (c2) GIỮ 12; họ CA GIỮ 57; worker đổi muộn 10 LẦN LIÊN TIẾP #89–#98 —
  parent (h)-266 đã phán; T2 chỉ ghi nhận. CA #99 thuộc T7-268 (run mở đợt
  268 `d06e2124` ĐANG CHẠY lúc T2 chốt — xem §9); T2 không phán.

## §8. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối ~17:46Z)
- **T1-268 / T01-268 (kit round268-t1 / round268-t01 đã dựng; CHƯA NỘP LIMITS
  lúc T2 chốt):** thẩm quyền reboot #61 THẬT/KHÔNG + survey boot #242 12/12.
  T2 không phán thay. T10-268 kiểm lại trạng thái nộp.
- **T7-268 (kit round268-t7 đã dựng; CHƯA NỘP LIMITS lúc T2 chốt):** thẩm
  quyền CA #99 (run `d06e2124` đang chạy) + OUTAGE cửa sổ 268 + worker đổi
  muộn sau #98. T2 không phán thay.
- **T9-268 (kit round268-t9 đã dựng; CHƯA NỘP LIMITS lúc T2 chốt):** ENOSPC
  #241 (không driver nào từng chạy — xem §3) + ENOSPC #242 (driver mới trên
  #242) + pin #241 (hồ sơ từ daemon lan 4: mẫu đầu #241 13:56:35Z avail
  828.852, balloon 5.875.532 = 91,18% CEIL — T9-266 §7) + gate b2watch.
  T2 không phán thay.
- **T56-268 (kit round268-t56 đã dựng; CHƯA NỘP LIMITS lúc T2 chốt):** xác
  nhận POSTBOOT #240 FINAL + POSTBOOT #241 KHÔNG PASS (§6) + watcher gen 15
  (relaunch trên #242) + harness/STALE. T2 không phán thay.
- **T5-268 (kit round268-t5 chưa thấy lúc T2 kiểm 17:46Z — T10 kiểm lại):**
  pin #240 FINAL + pin #241 + Replay #240 FINAL + RAM-min 266 đầy đủ
  (phán kỷ lục main 145.280 kB) — bàn giao (q)-266 vốn dành cho T5-267.
- **T4-268 (kit round268-t4 đã dựng; CHƯA NỘP LIMITS lúc T2 chốt):** yên
  #132 + W1-268 + gate-check trước khi viết LIMITS (bài học F-266-P2-1).
- **P1/P2/P3/P4-268 (kit đã dựng):** T2 không đọc sâu (ngoài phạm vi
  (m)/ENOSPC/OUTAGE/POSTBOOT); T10-268 tổng hợp. P3-268 chưa mở DECODE lúc
  T2 nộp (gate CLEAR §0).
- Lưu ý bài học từ parent (p)(4)-265 (T2-265 §7 SAI khi ghi T01 "CHƯA NỘP"):
  mọi trạng thái "CHƯA NỘP" ở trên đều là T2 kiểm TRỰC TIẾP `docs/` lúc
  17:46Z (0 file `PHASE9_ROUND268_*LIMITS.md` tồn tại) — nếu luồng nào nộp
  sau 17:46Z thì T10-268 kiểm lại, T2 không chịu trách nhiệm cho trạng thái
  sau mốc đó.
- Ghi chú cho T2-269: (m) #242 (triple sẽ xuất hiện khi #242 chết — kiểm
  `%restart%` trong cửa sổ #242 [17:35:06Z, ...)) + ENOSPC #242 (T9-268 mở
  series mới trên #242 — kiểm relaunch/mid/close từ kit round268-t9) +
  POSTBOOT #242 (T56-268 phán khi #242 chết) + OUTAGE cửa sổ 268
  [17:35:51Z, 20:35:51Z) + OUTAGE cửa 267 (§5 — nếu parent chưa phán ở 268
  thì chuyển tiếp) + CA #99 (T7-268).

## §9. KIT + CỜ NỘP + GATE
- Kit `hidden_files/round268-t2/`: `m240-verify268.py` (script xác minh tươi:
  legs (m) #240/#241, gaps cửa sổ 266/267, cf run b02b0c7d, lifetimes) +
  `m240-verify268.log` (output: legs 61,093.230/61,285.355/61,397.757 ms;
  51,166.893/51,249.364/51,280.887 ms; gap max 266 = 1,783.728 s;
  gap max 267 = 4,803.312 s; cf 14 s; #240 sống 6.989 s; #241 sống 13.485 s).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND268_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt — kiểm boot LẠI sau khi viết LIMITS
  xong, trước khi tạo .done, theo bài học T8 (p)(10)-265), (3)
  `repo-1-push/paths-loop/phase9-round268-t2.txt` (NUL-delimited, trailing NUL,
  chỉ file text — LIMITS + .done).
- Gate tuân thủ: KHÔNG ghi gì trong cửa DECODE/W1 nào (không cửa nào mở lúc
  T2 viết — gate CLEAR 17:45:42Z, kiểm trực tiếp ngay trước khi viết LIMITS;
  boot #242 ổn định qua 3 lần kiểm 17:41:18Z/17:45:42Z/~17:47Z).
- Neo chuỗi nếu parent chấp nhận §1+§2+§3+§4+§6: n (m) **128/152** (chỉ §1:
  127/151); ENOSPC **0** (chuỗi UNDETERMINED GIỮ 0, set **86**, liên tiếp
  GIỮ 0); OUTAGE cửa 266 KHÔNG MỚI (tổng GIỮ 23 — chưa tính §5);
  POSTBOOT #240 = PASS FINAL; POSTBOOT #241 = KHÔNG PASS (đã đóng);
  (m) #242 chờ T2-269.
- Ghi chú cho parent (không thuộc brief T2-268, parent xử lý ở main chat):
  (a) (m) #240 = 1 FINAL + (m) #241 = 1 FINAL + ENOSPC #240 = 0 FINAL +
  POSTBOOT #240 = PASS FINAL + POSTBOOT #241 = KHÔNG PASS (§1/§2/§3/§6)
  là đề xuất FINAL — parent quyết ở §14.2-268. (b) **GAP 4.803,312 s TRONG
  CỬA 267 (§5) — ứng viên OUTAGE #24, T2 KHÔNG PHÁN** — parent quyết có
  tính OUTAGE + có cập nhật gap max toàn cục thành 4.803,312 s không.
  (c) REBOOT #61 (17:35:06Z) xảy ra 45 s TRƯỚC khi đợt 268 mở — T1/T01
  phán THẬT/KHÔNG; T2 chỉ ghi giờ chết + hệ quả. (d) Đợt 267 BỊ BỎ QUA hoàn
  toàn (không kit nào) — mọi bàn giao (q)-266 cho 267 đều dồn sang 268;
  parent kiểm T10-268 có tổng hợp đủ các bàn giao dồn này không.
