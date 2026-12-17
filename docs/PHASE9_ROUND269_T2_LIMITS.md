# PHASE9_ROUND269_T2_LIMITS.md
# T2-269 — (m) / ENOSPC / OUTAGE / POSTBOOT — ĐỢT 269
# Mở đợt: 02:35:51Z 10/12/2026 (09:35:51 +07). Hạn cứng: 05:35:51Z (12:35:51 +07).
# Nộp: ~02:59Z, TRƯỚC hạn nộp sớm ~04:35:51Z (FREEZE).
# Boot lúc mở đợt: #248 (ĐÃ KIỂM CHỨNG: btime 1796870107 = 02:35:07Z,
#   boot_id be72c7f7-f8fc-4e1b-89f4-3b987929946e; #247 chết 02:35:07Z theo #67,
#   đúng 44 s TRƯỚC khi đợt mở — KHỚP brief).
# LƯU Ý: reboot #68 (#248→#249, 02:52:04Z) xảy ra TRONG lúc T2 viết LIMITS,
#   SAU khi mọi kiểm chứng cho #67 hoàn tất (~02:49Z) — xem §0/§7.
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-269.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Neo parent-268 (§14.2-268, agg T10-đóng + parent sửa 123.625 B / `7ce42729`,
# KHÔNG SẠCH; (q) parent-268 = 69):
# r268 = 14/32/32/29; 204–268 = 818/3.324/3.117/3.073; (d) (m) #240 = 1 FINAL;
# (m) #241 = 1 FINAL; n (m) 126/150 → 128/152;
# (e) ENOSPC #240 = 0 FINAL; #241 = KHÔNG CÓ DỮ LIỆU; #245 = UNDETERMINED (1/3
#   điểm, relaunch 0 duy nhất); #246 = UNDETERMINED (2/3 điểm, relaunch 0 +
#   mid 0); #247 chưa có driver (T9-269); OUTAGE cửa 266 KHÔNG MỚI (tổng 23);
#   OUTAGE #24 TÍNH (gap 4.803,312 s cửa 267, eids 14545→14546), tổng 23 → 24,
#   gap max toàn cục 1.800,769 s → 4.803,312 s;
# (g) POSTBOOT #242 = PASS FINAL (cờ 1.231 B / `29d9f5aa`, viết 17:51:35Z);
#   POSTBOOT #247 = PASS, CHƯA FINAL (cờ 1.278 B / `0c077354`, viết 20:15:13Z;
#   Replay DONE 20:05:14Z, poll0 20:05:15Z; T56-269 phán FINAL khi #247 chết);
#   /tmp WIPE tổng 13 sau #66 (T4 + T56 nhất trí; T5 đếm 14 là ngoại lệ);
# (h) CA #99 = KHÔNG TÍNH (NHẠY, cf-final 3 s); CA #100 = KHÔNG TÍNH (NHẠY,
#   cf-final 13 s); F-218 51 → 53; CA #101 = run 269 — T7-269 phán khi run kết
#   thúc; (q) T2-269 phán (m) #242 FINAL + ENOSPC #242/#247 + OUTAGE cửa 268.

## §0. BOOT #248 LÚC MỞ + REBOOT #67 + REBOOT #68 (XẢY RA TRONG LÚC VIẾT)
- **Boot #248 ĐANG SỐNG lúc mở đợt:** `uptime -s` = 02:35:07Z, `/proc/stat`
  btime 1796870107, boot_id `be72c7f7-f8fc-4e1b-89f4-3b987929946e` — kiểm
  02:41:32Z, khớp brief từng số (btime + boot_id + "DỰ KIẾN" đã thành KIỂM
  CHỨNG). #247 chết 02:35:07Z theo #67, 44 s TRƯỚC khi đợt mở.
- **REBOOT #68 (#248→#249, 02:52:04Z) XẢY RA TRONG LÚC T2 VIẾT LIMITS.**
  Phát hiện lúc chạy lại script xác minh ~02:52Z: `uptime -s` đổi 02:35:07Z →
  02:52:04Z, btime 1796870107 → 1796871124, boot_id đổi `be72c7f7` →
  `bb895581-e9fb-434c-bca7-c4625ccea1d0` (kiểm lại 02:56:55Z, không đổi). #248
  sống **1.017 s** (02:35:07Z → 02:52:04Z = 16m57s) — boot ngắn nhất trong
  chuỗi gần đây (#242: 1.040 s; #244: 668 s). Mọi kiểm chứng cho #67 (§1–§7)
  hoàn tất TRƯỚC #68 (~02:49Z) nên không bị ảnh hưởng; #68 chỉ tác động tới
  §7 (wipe #15) và §8 (run 269 bị requeue — xem dưới). THẬT/KHÔNG của #67 và
  #68 thuộc T1-269/T01-269; T2 chỉ ghi giờ chết + hệ quả cho (m)/ENOSPC/
  OUTAGE/POSTBOOT (§1/§3/§4/§6/§7).
- **Run 269 (CA #101) bị #68 cắt:** run `a683f8d1` (job vcut-build-loop, sched
  1796870151 = 02:35:51Z, status `running` lúc T2 kiểm) dispatched eid 14657
  @02:35:51.027Z trên #248; `started_at_utc` 1796871174 = 02:52:54Z — 50 s SAU
  btime #249 (02:52:04Z), mẫu viết-lại lúc requeue (như d06e2124 ở §1) →
  run gần chắc đã requeue lên #249 sau #68. Triple trên #249 + (m) #248 là
  việc của T2-270/T7-269 (T2 chỉ ghi nhận; xem §2).
- **KHÔNG có cửa DECODE/W1 nào đang mở lúc T2 viết LIMITS:** T2 không đo
  DECODE/W1 (ngoài phạm vi (m)/ENOSPC/OUTAGE/POSTBOOT); mọi ghi chép của T2
  nằm trong kit `round269-t2/` (ngoài cây quét), không ghi nháp nào vào /tmp
  (bài học wipe #56 — và /tmp vừa bị wipe 2 lần trong đợt này, §7).
- **/tmp:** kiểm wipe #14 lúc ~02:49Z trên #248 + wipe #15 lúc ~02:56Z trên
  #249 (xem §7). Mọi nháp + log xác minh trong kit `round269-t2/` ngay từ đầu.

## §1. (m) #242 = 0 — FINAL (ĐỀ XUẤT)
- **KHÔNG CÓ triple nào trên #242 — kiểm độc lập qua muse.db (query tươi lượt
  này):** `event_name LIKE '%restart%'` trên [17:35:06Z, 02:35:51Z) trả đúng
  10 hàng = 5 cặp requeue/reattach, TẤT CẢ thuộc run d06e2124, hàng đầu tiên
  eid 14559 @17:53:28.290Z — tức là SAU khi #62 đã giết #242 (17:52:26Z).
  Trong cửa sổ #242 [17:35:06Z, 17:52:26Z): **0 sự kiện `requeued_after_restart`,
  0 sự kiện `reattached_after_restart`** — không thể có triple (triple đòi
  đủ 3: requeued + dispatched + reattached). Query toàn bộ 105 event trong
  cửa sổ 268 (eids 14551→14655, §4) đối chiếu: trong cửa sổ #242 chỉ có
  reconciled + dispatched + succeeded (eids 14546–14558), không có event
  recovery nào.
- **Vì sao không có triple — cơ chế, không phải lỗi recovery:** khi #61 giết
  #241 lúc 17:35:06Z, KHÔNG có run nào đang chạy giữa chừng để requeue: run
  b02b0c7d (CA #98) đã finish timeout 14:36:56Z, run 51ca0c5c (CA #99, cron
  267 guard-skip) đã finish succeeded 14:37:54Z — cả hai đều ~3h trước #61.
  Run mở đợt 268 d06e2124 được lên lịch 17:35:51Z, tức 45 s SAU khi #242 đã
  boot — nên nó dispatched TƯƠI trên #242 (eid 14552 `dispatched`
  @17:35:51.028268Z, plain dispatch, không restart) thay vì requeue. Run
  feed-pulse-23 7986fdb8 cũng dispatched tươi trên #242 (eid 14547
  @17:35:37.658682Z; started = finished = 1796837737 = 17:35:37Z, succeeded
  ngay trong giây đó — kiểm trực tiếp `scheduler.job_runs` lượt này, KHỚP
  parent (e)-268 từng số). Requeue ĐẦU TIÊN của d06e2124 chỉ xảy ra sau khi
  #62 giết #242 (eid 14559 @17:53:28.290Z, lên #243 — xem §2).
- **Run d06e2124 — kiểm trực tiếp `scheduler.job_runs` lượt này (đối chiếu
  CA #100, parent (h)-268 ĐÃ PHÁN — T2 KHÔNG phán lại):** status `timeout`,
  sched 1796837751 = 17:35:51Z, started_at_utc 1796846137 = 19:55:37Z (bị
  viết lại lần 5 lúc requeue lên #247, eid 14589/14590), claimed-cuối
  1796848622 = 20:37:02Z, finished 1796848635 = 20:37:15Z, attempt 1,
  worker_execution_timed_out true, worker_history_agent_id `52422882…`
  NON-NULL, cf-final = **13 s**. KHỚP parent (h)-268 từng số.
- #242 chết 17:52:26Z (reboot #62, THẬT theo parent (b)-268) → FINAL-eligible.
  #242 sống **1.040 s** (17:35:06Z → 17:52:26Z = 17m20s) — KHỚP parent (b)-268.
  **→ (m) #242 = 0 FINAL (đề xuất). n (m) 128/152 → 128/153 nếu parent chấp
  nhận §1** (mẫu số +1 vì #242 đã chết và được đếm; tử số giữ nguyên — 24
  boot không-triple trong 152 boot trước đó, #242 là boot không-triple thứ 25).
  T2 ghi rõ: (m) = 0 ở đây là "không có sự kiện recovery nào trên boot", không
  phải "recovery thất bại" — scheduler không có gì để khôi phục lên #242.

## §2. TRIPLE #243–#247 — QUAN SÁT ĐƯỢC, T2-269 KHÔNG PHÁN (BÀN GIAO T2-270)
- **5 triple, CÙNG run d06e2124 (CA #100, parent đã phán KHÔNG TÍNH) — kiểm
  độc lập qua muse.db lượt này, legs python-verified vs btime từng boot
  (script kit `m242-verify269.py`):**
  - #243: eids 14559/14560/14561 @17:53:28.290/17:53:28.635/17:53:28.783Z,
    legs **62,290 / 62,635 / 62,783 ms** (btime 1796838746 = 17:52:26Z).
  - #244: eids 14565/14566/14567 @18:26:12.556/18:26:12.737/18:26:12.835Z,
    legs **58,556 / 58,737 / 58,835 ms** (btime 1796840714 = 18:25:14Z).
  - #245: eids 14568/14569/14570 @18:37:10.423/18:37:10.530/18:37:10.606Z,
    legs **48,423 / 48,530 / 48,606 ms** (btime 1796841382 = 18:36:22Z).
  - #246: eids 14580/14581/14582 @19:27:24.868/19:27:25.075/19:27:25.190Z,
    legs **61,868 / 62,075 / 62,190 ms** (btime 1796844383 = 19:26:23Z).
  - #247: eids 14589/14590/14591 @19:55:37.822/19:55:37.909/19:55:37.971Z,
    legs **56,822 / 56,909 / 56,971 ms** (btime 1796846081 = 19:54:41Z).
  Mỗi boot có đúng 1 triple, 1 run duy nhất (d06e2124 — run này bị requeue
  5 LẦN LIÊN TIẾP, lên #243→#244→#245→#246→#247 theo #62→#63→#64→#65→#66).
- **T2-269 KHÔNG phán (m) #243–#247** vì brief chỉ giao (m) #242 (cùng mẫu
  T2-268: brief giao (m) #240, #241 là ngoài-brief; ở đây T2 giữ đúng brief
  để parent phân công rõ ràng). Bàn giao T2-270: 5 triple trên đều đủ điều
  kiện (m) = 1 từng boot khi boot chết (cả 5 boot #243–#247 đều đã chết:
  #243 18:25:14Z, #244 18:36:22Z, #245 19:26:23Z, #246 19:54:41Z, #247
  02:35:07Z) — nếu parent chấp nhận cả 5, n (m) 128/153 → 133/158. Triple
  thứ 2 trở đi KHÔNG tạo CA mới (cùng run d06e2124, cùng CA #100 — tiền lệ
  (m) #241 ở (d)-268).
- Hệ quả cho (m) #248 (dự kiến, T2-270 kiểm): run 269 a683f8d1 dispatched
  tươi trên #248 (eid 14657 @02:35:51.027Z) rồi #68 giết #248 lúc 02:52:04Z;
  started_at 02:52:54Z gợi ý requeue lên #249 — nếu đúng, (m) #248 = 0
  (cùng mẫu #242) và (m) #249 = 1. T2-270 kiểm trực tiếp `%restart%` trong
  cửa sổ #248 [02:35:07Z, 02:52:04Z) + cửa sổ #249.

## §3. ENOSPC #242 = KHÔNG CÓ DỮ LIỆU; ENOSPC #247 = KHÔNG CÓ DỮ LIỆU (ĐỀ XUẤT)
- **ENOSPC #242 — KHÔNG CÓ DỮ LIỆU (0/3 điểm, không driver nào từng chạy):**
  (1) T9-268 §11 (T2 đọc trực tiếp): "#242/#243/#244: không driver nào khởi
  (boot chết trong DECODE; T9 chỉ relaunch daemon)"; (2) `find` toàn
  `hidden_files/` + `repo-1/` theo mẫu `*driver-24[27]*` / `*headroom-24[27]*`
  lượt này chỉ trả file của đợt 242/247 CŨ (round242-p3/driver-242.log,
  round247-p3/driver-247.log — các đợt cũ, không phải boot #242/#247 của
  chuỗi này) — **không tồn tại driver-242/headroom-242 nào của đợt 268**;
  (3) không có headroom/relaunch/mid/close nào cho #242 trong kit round268-t9.
  Không driver → không có bất kỳ điểm đo nào (không phải 1/3 hay 2/3) →
  **KHÔNG CÓ DỮ LIỆU** (tiền lệ #241, parent (e)-268), KHÔNG phải
  UNDETERMINED (UNDETERMINED dành cho boot có driver nhưng thiếu điểm đo,
  như #245 1/3 và #246 2/3 — parent (e)-268 đã phán, T2 không phán lại).
- **ENOSPC #247 — KHÔNG CÓ DỮ LIỆU (0/3 điểm, không driver nào từng chạy):**
  (1) T9-268 §11: "ENOSPC #247: KHÔNG khởi driver — T9-268 quyết không khởi
  driver-247 lúc 20:0xZ (đợt đang đóng; close sẽ rơi sau hạn cứng 20:35:51Z
  và boot #247 có thể chết trước đó như #243/#244/#245; T9-269 khởi driver
  mới sạch sẽ trong cửa đợt 269)"; (2) `find` như trên: **không tồn tại
  driver-247/headroom-247 nào của đợt 268/269**; (3) T9-269 KHÔNG THỂ khởi
  driver trên #247: đợt 269 mở 02:35:51Z, SAU khi #247 đã chết 02:35:07Z
  (44 s) — driver đầu tiên của T9-269 chạy trên #248, xem dưới. Không có
  probe journalctl nào cho #247 trong kit (T9-268 không chạy probe tích lũy
  cho #247; T9-269 theo dõi pin #247 chứ không phải ENOSPC #247).
- **ENOSPC #248 (ghi nhận, thuộc T9-269/T2-270):** T9-269 đã khởi driver-248
  trên #248 (kit round269-t9, T2 kiểm trực tiếp lượt này): `driver-248.out`
  (175 B): start 02:45:51Z boot0=be72c7f7 → relaunch-269-248 = **0**
  @02:45:56Z (enospc 0 / inotify 0 / failed 0); `headroom-248-log.txt`
  (77 B): headroom = **30.000** = cap (cap 30.000, ceiling 64.256). Mid
  (~03:10Z) + close (~03:26Z) CHƯA tới lúc T2 chốt — driver-248 chết theo
  #68 (02:52:04Z) TRƯỚC mid, nên ENOSPC #248 gần chắc chỉ có 1/3 điểm
  (relaunch 0) → UNDETERMINED khi T2-270 phán (trừ khi T9-269 khởi driver
  mới trên #249 và parent quy điểm đo theo driver — T2 không phán thay).
- Hệ quả nếu parent chấp nhận §3: chuỗi UNDETERMINED **GIỮ 0**, liên tiếp
  **GIỮ 0**, set **GIỮ 86** (không thêm boot UNDETERMINED mới — #242/#247 là
  NO DATA, không nối chuỗi; tiền lệ (e)-268 cho #241). ENOSPC #245/#246 giữ
  nguyên UNDETERMINED theo parent (e)-268 (không thuộc brief T2-269).
- EDQUOT #242/#247: không có số liệu EDQUOT riêng; **KHÔNG gộp EDQUOT vào
  chuỗi ENOSPC** (quyết (e)-262/(e)-263/(e)-264/(e)-265/(e)-266/(e)-268 đứng).

## §4. OUTAGE CỬA SỔ 268 — 2 ỨNG VIÊN MỚI: #25 + #26 (ĐỀ XUẤT; PARENT QUYẾT)
- **Cửa sổ theo brief: [17:35:51Z 09/12, 02:35:51Z 10/12) — 9h, 105 event
  eids 14551 → 14655, LIÊN TỤC, KHÔNG hole** (T2 đếm trực tiếp
  `scheduler.events`; assert python trong script kit `m242-verify269.py`).
  Ngưỡng 1.900 s (tiền lệ (e)-229). **Đúng 2 gap VƯỢT ngưỡng:**
  - **Gap 1: 3.365,925 s** (eid 14643 → 14644, `succeeded` @00:45:34.101522Z
    → `reconciled` @01:41:40.026764Z) — vượt ngưỡng 1.465,925 s.
  - **Gap 2: 3.003,196 s** (eid 14652 → 14653, `succeeded` @01:45:34.185674Z
    → `reconciled` @02:35:37.381588Z) — vượt ngưỡng 1.103,196 s.
  Gap lớn tiếp theo: 1.801,504 s (14634→14635) — DƯỚI ngưỡng; rồi 1.799,967 s
  (14622→14623), 1.799,936 s (14613→14614), 1.799,907 s (14576→14577),
  1.799,867 s (14604→14605) — tất cả đều là cadence `reconciled` ~30 phút
  bình thường. Gap chéo cửa sổ: 14550→14551 = **13,283 s** (mở đợt 268);
  14655→14656 = **13,483 s** (14656 reconciled @02:35:51.017Z + 14657
  dispatched run 269 @02:35:51.027Z — mở đợt 269, đúng giờ). Cả hai đều
  < 1.900 s.
- **Cửa sổ 3h chính của đợt 268 [17:35:51Z, 20:35:51Z) — KHÔNG CÓ OUTAGE:**
  gap max **1.799,907 s** (eid 14576→14577, `succeeded` @18:45:34.319Z →
  `reconciled` @19:15:34.227Z) < ngưỡng 1.900 s. Cả hai ứng viên đều nằm
  trong khoảng SAU hạn cứng [20:35:51Z, 02:35:51Z) — khoảng không được giám
  sát qua đêm (đợt 268 đóng ~23:xxZ, đợt 269 mở 02:35:51Z). T7-268 không thể
  thấy hai gap này (T7 nộp trước 20:35Z; §4 của T7 chỉ quét cửa 267).
- **Bằng chứng run bị trễ trong từng gap (kiểm trực tiếp `scheduler.job_runs`
  lượt này) — mẫu stall phía scheduler/host, giống hệt OUTAGE #24:**
  - Chuẩn bình thường (đếm trực tiếp 30 run lên lịch trong cửa sổ): heartbeat
    **16/18 run dispatched đúng `sched − 316 s`** (tại nhịp reconcile
    :15:34/:45:34 ngay trước slot :20:50/:50:50); feed-pulse **9/9 run
    dispatched đúng `sched`** (tại nhịp :41:54). Hai ngoại lệ duy nhất là
    hai run trong hai gap dưới đây.
  - **Gap 1 — heartbeat 708832b0:** sched 1796865650 = 01:20:50Z (GIỮA gap),
    dispatched/started 1796866900 = 01:41:40Z — trễ **1.250 s** so với lịch,
    trễ **1.566 s** so với nhịp bình thường (01:15:34Z = sched − 316 s).
    Nhịp reconcile 01:15:34Z (nhịp dispatch bình thường của run này) KHÔNG
    BAO GIỜ xảy ra; scheduler im hoàn toàn 00:45:34Z → 01:41:40Z (56 phút,
    mất 1 nhịp reconcile + 1 run heartbeat). Wake-up 01:41:40Z lệch mẫu
    (reconciled lúc :40, không phải :41:54/:45:34/:15:34) — đúng 14 s TRƯỚC
    nhịp feed-pulse-08 (01:41:54Z), và feed-pulse-08 dispatched ĐÚNG GIỜ
    @01:41:54.035Z (eid 14648) ngay sau wake-up: scheduler "tỉnh lại" và xả
    backlog, rồi cadence bình thường trở lại (01:41:54Z + 01:45:34Z đều có
    mặt). Chữ ký 14-s này GIỐNG HỆT wake-up của OUTAGE #24 (17:35:37Z, 14 s
    trước nhịp mở đợt 268 17:35:51Z).
  - **Gap 2 — heartbeat 215cc894:** sched 1796869250 = 02:20:50Z (GIỮA gap),
    dispatched/started 1796870137 = 02:35:37Z — trễ **887 s** so với lịch,
    trễ **1.203 s** so với nhịp bình thường (02:15:34Z = sched − 316 s).
    Nhịp reconcile 02:15:34Z KHÔNG BAO GIỜ xảy ra; scheduler im hoàn toàn
    01:45:34Z → 02:35:37Z (50 phút). Wake-up 02:35:37Z lệch mẫu (reconciled
    lúc :37) — đúng 14 s TRƯỚC nhịp mở đợt 269 (02:35:51Z); run 269 a683f8d1
    dispatched đúng giờ @02:35:51.027Z (eid 14657) ngay sau đó.
  - Đối chứng scheduler còn sống ngoài hai gap: vcut-build-loop 25ea70fc
    (sched 20:35:51Z, dispatched 20:37:15Z — trễ 84 s vì run 268 còn giữ
    lock tới khi timeout, succeeded 20:43:59Z) và 9ea808fb (sched 23:35:51Z,
    dispatched đúng giờ, succeeded 23:38:38Z) đều chạy bình thường.
- **Gap 2 và reboot #67:** wake-up 02:35:37Z xảy ra 30 s SAU #67 (02:35:07Z)
  — scheduler mới trên #248 reconcile và xả backlog (heartbeat trễ 887 s).
  NHƯNG stall đã bắt đầu 01:45:34Z, ~50 phút TRƯỚC #67: #67 KHÔNG gây ra
  gap, nó chỉ CHẤM DỨT sự im lặng (scheduler mới tỉnh dậy). Gap 1 không
  dính reboot nào (#247 sống xuyên suốt 19:54:41Z → 02:35:07Z) — stall tự
  tỉnh lúc 01:41:40Z. Cả hai gap đều là stall thật của scheduler/host, không
  phải cadence thưa bình thường (trong cadence bình thường, reconciled vẫn
  xuất hiện mỗi ~30 phút như 16 lần trước đó trong cửa sổ).
- **→ Đề xuất: OUTAGE #25 TÍNH (gap 1: 3.365,925 s, eids 14643→14644) +
  OUTAGE #26 TÍNH (gap 2: 3.003,196 s, eids 14652→14653); tổng 24 → 26.**
  Hai gap tách biệt bởi ~4 phút cadence bình thường (01:41:40Z–01:45:34Z, 3
  nhịp reconcile + feed-pulse-08 đúng giờ) nên là HAI sự kiện stall riêng,
  không phải một. **Gap max toàn cục GIỮ NGUYÊN 4.803,312 s** (OUTAGE #24,
  parent (e)-268): cả hai gap mới đều THẤP HƠN kỷ lục đứng (3.365,925 s thấp
  hơn 1.437,387 s; 3.003,196 s thấp hơn 1.800,116 s) — không phá kỷ lục.
  T2 ghi nhận: cả hai gap đều nằm ngoài cửa sổ 3h chính của đợt 268; parent
  quyết có ghi vào §14.2-269 theo cửa sổ 9h của brief T2-269 hay tách riêng
  cho khoảng liên-đợt (tiền lệ (e)-268 ghi OUTAGE #24 vào §14.2-268 kèm chú
  thích rõ gap thuộc cửa sổ 267 bị bỏ qua).

## §5. POSTBOOT #242 = PASS — FINAL (XÁC NHẬN LẠI; PARENT (g)-268 ĐÃ PHÁN)
- **Cờ — kiểm trực tiếp stat + md5sum + cat lượt này:**
  `round268-t56/POSTBOOT_PASS-b062a815` **1.231 B / md5
  `29d9f5aa4a3409d55270e523cfb09a17`**, birth = mtime =
  **17:51:35.134968868Z** — KHỚP parent (g)-268 + T01-268 (birth+mtime
  17:51:35.135Z) + T56-268 §1 từng số. Cờ viết TRƯỚC S1-268 mở (17:51:55Z)
  20 s.
- Nội dung cờ (T2 đọc trực tiếp): poll0 PASS (t56-postboot-poll0-b062a815.log
  816 B / md5 `be086b1f`, 17:50:57Z, exit 0, boot+15m51s; replay ĐÃ XONG
  trước poll0: dpkg 1.569 dòng, GST 269, cache 180, lists 39); poll2
  byte-identical poll0 (17:51:07Z, exit 0); selfcheck 6/6 lib
  (929 B / md5 `36a8e00a`, 17:51:10Z); watcher gen 15 REPLAY_DONE 17:49:58Z
  (poll 1, ổn định ngay) + OBSERVE-ONLY 17:49:59Z; replay dpkg 17:35:42Z
  (boot+36s) → 1.569 dòng 17:38:14Z (2m32s), gói cuối libc-bin
  2.39-0ubuntu8.13, md5 `d3696407`, KHÔNG repair, KHÔNG dính trễ.
- #242 chết 17:52:26Z theo #62 (btime #243 1796838746, kiểm `date -d` lượt
  này; THẬT theo parent (b)-268) → FINAL-eligible. T56-268 §1 xác nhận độc
  lập PASS FINAL; T01-268 §1 survey 12/12 đầy đủ. **Parent (g)-268 ĐÃ phán
  POSTBOOT #242 = PASS FINAL — T2 chỉ xác nhận lại điều kiện FINAL-eligible
  theo brief, không phán thay.**

## §6. POSTBOOT #247 = PASS — FINAL (ĐỀ XUẤT)
- **Cờ — kiểm trực tiếp stat + md5sum + cat lượt này:**
  `round268-t56/POSTBOOT_PASS-9018aeb3` **1.278 B / md5
  `0c07735428183b8236cf324614b6be6e`**, birth = mtime =
  **20:15:13.986851217Z** — KHỚP parent (g)-268 ("viết 20:15:13Z") + T56-268
  §2 từng số. Lưu ý: dòng "written by T56-268 2026-12-09T20:14Z" TRONG cờ
  là phút bắt đầu viết (poll0 20:14:30Z); giờ viết của file theo
  birth/mtime là 20:15:13.987Z — T2 dùng mốc birth/mtime (chuẩn T01 đã dùng
  cho cờ #242).
- Nội dung cờ (T2 đọc trực tiếp): poll0 PASS (t56-postboot-poll0-9018aeb3.log
  816 B / md5 `594c8a57`, 20:14:30Z, exit 0, boot+19m49s; replay ĐÃ XONG
  trước poll0: dpkg 1.569 dòng, GST 269, cache 180, lists 37); poll2
  byte-identical poll0 (20:14:09Z, exit 0 — chạy TRƯỚC poll0 21 s, cả hai
  sau khi replay xong 20:05:14Z); selfcheck 6/6 lib (929 B / md5 `6eca4b0c`,
  20:14:30Z); watcher gen 19 REPLAY_DONE 20:05:14Z + postboot poll0 exit=0
  (hoàn tất 20:05:15Z) + OBSERVE-ONLY 20:05:15Z; replay dpkg 19:55:41Z
  (boot+60s) → 1.569 dòng 20:04:16Z (8m35s), gói cuối libc-bin
  2.39-0ubuntu8.13, md5 `30033a70`, KHÔNG repair, KHÔNG stall.
- #247 chết 02:35:07Z theo #67 (btime #248 1796870107 — T2 kiểm trực tiếp
  `uptime -s` + `/proc/stat` + boot_id `be72c7f7` lúc 02:41:32Z, trước khi
  #68 xảy ra) → FINAL-eligible. #247 sống **24.026 s** (19:54:41Z →
  02:35:07Z = 6h40m26s) — boot sống lâu nhất trong chuỗi gần đây (#241:
  13.485 s; #240: 6.989 s; #245: 3.001 s).
  **→ POSTBOOT #247 = PASS FINAL (đề xuất).** Ghi chú phân công: (q)-268 giao
  POSTBOOT #247 FINAL cho T5-269 (phán) + T56-269 (xác nhận); brief T2-269
  cũng giao T2 phán — T2 làm xác minh độc lập theo brief của mình, parent
  đối chiếu ba nguồn (T2/T5/T56) ở §14.2-269.

## §7. REBOOT #67 + /tmp WIPE — TỔNG 14 SAU #67; #68 XẢY RA SAU ĐÓ (WIPE #15)
- **REBOOT #67 (#247→#248, 02:35:07Z):** btime #247 1796846081 = 19:54:41Z
  → btime #248 1796870107 = 02:35:07Z (kiểm `date -d` lượt này); boot_id
  #247 `9018aeb3-3a0e-4a0e-9709-98e82104ac5d` (T9-268 §13 + cờ POSTBOOT
  #247) → #248 `be72c7f7-f8fc-4e1b-89f4-3b987929946e` (kiểm trực tiếp lúc
  02:41:32Z). #247 sống **24.026 s** (6h40m26s). THẬT/KHÔNG thuộc T1-269/
  T01-269 (survey #247 12/12 + reboot #67); T2 chỉ đối chiếu số.
- **/tmp WIPE #14 sau #67 — kiểm trực tiếp lúc ~02:49Z trên #248:**
  `find /tmp -maxdepth 2 ! -newermt '2026-12-10 02:35:07 UTC'` trả RỖNG —
  KHÔNG entry nào trong /tmp còn từ trước 02:35:07Z; entry cũ nhất là các
  thư mục socket hệ thống (.X11-unix/.ICE-unix/.XIM-unix/.font-unix) tạo lại
  lúc **02:35:24.400Z** (17 s sau btime #248); 16 entry lúc đó tất cả đều
  02:35Z–02:49Z (file đợt 269: jarvis-tool-output-*.json 02:36Z,
  edit269.py 02:48Z, waiter269.sh 02:44Z...). /tmp đã bị xóa sạch theo #67.
  **Tổng wipe 13 → 14 sau #67** (neo parent (g)-268: tổng 13 sau #66; T4 +
  T56 nhất trí 13).
- **REBOOT #68 (#248→#249, 02:52:04Z) — quan sát thêm trong lúc viết:**
  #248 sống 1.017 s; boot #249 btime 1796871124, boot_id
  `bb895581-e9fb-434c-bca7-c4625ccea1d0` (kiểm 02:56:55Z). **/tmp WIPE #15
  sau #68 — kiểm trực tiếp lúc ~02:56Z trên #249:** `find /tmp -maxdepth 2
  ! -newermt '2026-12-10 02:52:04 UTC'` trả RỖNG; entry cũ nhất là socket
  dirs tạo lại 02:52:22Z (18 s sau btime #249); toàn bộ file đợt 269 viết
  02:36Z–02:49Z (edit269.py, agg-bullets.txt, jarvis-tool-output-*.json,
  parity269-*, waiter269.*) đã BIẾN MẤT — wipe #15 sạch. T2 ghi nhận wipe
  #15 làm bằng chứng cơ chế wipe (mỗi reboot xóa /tmp), nhưng TỔNG CHÍNH
  THỨC theo brief là **14 sau #67**; tổng 15 sau #68 thuộc T1-269/T2-270
  xác nhận (T2 không đếm lại vì brief neo ở #67).

## §8. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối ~02:57Z)
- **T1-269 / T01-269 (kit round269-t1 / round269-t01 đã dựng):** thẩm quyền
  reboot #67 (+ #68 — xảy ra trong lúc viết) THẬT/KHÔNG + survey boot #247
  12/12 + #248 12/12. T2 không phán thay. T10-269 kiểm lại trạng thái nộp.
- **T7-269 (kit round269-t7 đã dựng):** thẩm quyền CA #101 (run a683f8d1 đang
  chạy; sched 02:35:51Z, dispatched eid 14657 @02:35:51.027Z trên #248,
  started_at 02:52:54Z gợi ý requeue lên #249 sau #68 — T7 kiểm triple khi
  run kết thúc) + worker đổi muộn sau #100. T2 không phán thay.
- **T9-269 (kit round269-t9 đã dựng):** daemon trên #247 (pin #247: 296 mẫu
  main tới 00:53:06Z — đuôi mù ~1h42m tới lúc #247 chết 02:35:07Z, T5-269/
  T9-269 xử lý) + pin #247 FINAL + ENOSPC #248 (driver-248 đã chạy, §3) +
  gate b2watch. T2 không phán thay.
- **T56-269 (kit round269-t56 đã dựng):** xác nhận POSTBOOT #247 FINAL (§6)
  + watcher gen 19/20 + harness/STALE + F-268-T56-1/2. T5-269: pin #241–#246
  FINAL + E-247 + Replay #242 + RAM-min 268 đầy đủ + POSTBOOT #247 FINAL.
  T2 không phán thay; parent đối chiếu T2/T5/T56 ở §14.2-269.
- **T4-269 (kit round269-t4 đã dựng):** yên #133 + W1 + checkpoint /var/tmp
  (F-264-T4-1). **P1/P2/P3/P4/T8/T10-269 (kit đã dựng):** T2 không đọc sâu
  (ngoài phạm vi (m)/ENOSPC/OUTAGE/POSTBOOT); T10-269 tổng hợp.
- Lưu ý bài học từ parent (p)(4)-265 (ghi "CHƯA NỘP" sai): mọi trạng thái kit
  ở trên đều là T2 kiểm TRỰC TIẾP `hidden_files/` lúc ~02:57Z — nếu luồng
  nào nộp sau mốc đó thì T10-269 kiểm lại.
- Ghi chú cho T2-270: (m) #243–#247 (triple + legs ở §2 — phán FINAL khi
  parent phân công) + (m) #248 (dự kiến 0 — kiểm `%restart%` trong cửa sổ
  #248 [02:35:07Z, 02:52:04Z)) + (m) #249 (triple sẽ xuất hiện khi #249
  chết — run a683f8d1 requeue lần đầu lên #249?) + ENOSPC #248 (driver-248
  chỉ có relaunch 0 trước khi chết theo #68 — dự kiến UNDETERMINED 1/3) +
  ENOSPC #249 (T9-270 khởi driver mới) + OUTAGE cửa 269 [02:35:51Z,
  05:35:51Z) + POSTBOOT #248 (chưa có cờ — T56-269 kiểm; #248 chết 02:52:04Z
  theo #68, sống 1.017 s) + POSTBOOT #249 (T56-270 phán khi #249 chết) +
  /tmp wipe tổng 15 sau #68 (T2 đã kiểm wipe #15 sạch lúc ~02:56Z — T1-270/
  T2-270 xác nhận lại số tổng) + CA #101 (T7-269).

## §9. KIT + CỜ NỘP + GATE
- Kit `hidden_files/round269-t2/`: `m242-verify269.py` (script xác minh tươi:
  btimes #242–#248, legs (m) #243–#247, gaps cửa sổ 268 (105 event), lifetimes
  #242/#247, cf run d06e2124, heartbeat delays 2 gap) +
  `m242-verify269.log` (output: legs 62,290/62,635/62,783 ms; 58,556/58,737/
  58,835 ms; 48,423/48,530/48,606 ms; 61,868/62,075/62,190 ms; 56,822/56,909/
  56,971 ms; gap max 3.365,925 s + 3.003,196 s; sub-window 3h max 1.799,907 s;
  cf 13 s; #242 sống 1.040 s; #247 sống 24.026 s; heartbeat trễ 1.250 s /
  887 s).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND269_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt — kiểm boot LẠI sau khi viết LIMITS
  xong, trước khi tạo .done, theo bài học T8 (p)(10)-265; boot lúc tạo .done
  là #249, xem §0), (3) `repo-1-push/paths-loop/phase9-round269-t2.txt`
  (NUL-delimited, trailing NUL, chỉ file text — LIMITS + .done).
- Gate tuân thủ: KHÔNG ghi gì trong cửa DECODE/W1 nào (T2 không đo DECODE/W1;
  mọi ghi chép trong kit ngoài cây quét); KHÔNG push, KHÔNG release/tag.
- Neo chuỗi nếu parent chấp nhận §1+§3+§4+§5+§6: n (m) **128/153** ((m) #242
  = 0); ENOSPC **0** (chuỗi UNDETERMINED GIỮ 0, set **86**, liên tiếp GIỮ 0);
  OUTAGE tổng **24 → 26** (#25 + #26; gap max toàn cục GIỮ 4.803,312 s);
  POSTBOOT #242 = PASS FINAL (parent đã phán (g)-268, T2 xác nhận lại);
  POSTBOOT #247 = PASS FINAL; /tmp wipe tổng **14** sau #67 (15 sau #68 —
  quan sát thêm, xem §7).
- Ghi chú cho parent (không thuộc brief T2-269, parent xử lý ở main chat):
  (a) (m) #242 = 0 FINAL + ENOSPC #242/#247 = KHÔNG CÓ DỮ LIỆU + OUTAGE
  #25/#26 + POSTBOOT #247 = PASS FINAL (§1/§3/§4/§6) là đề xuất FINAL —
  parent quyết ở §14.2-269. (b) **2 GAP VƯỢT NGƯỠNG TRONG CỬA 268 (§4) —
  T2 đề xuất TÍNH CẢ HAI** (tổng 24 → 26); nếu parent chỉ tính 1 trong 2
  thì ghi rõ lý do (ngưỡng? bằng chứng run trễ? phạm vi cửa sổ 9h vs 3h?).
  (c) REBOOT #68 xảy ra 02:52:04Z TRONG lúc T2 viết LIMITS — mọi số của T2
  đều kiểm TRƯỚC #68 (trừ wipe #15, kiểm sau #68 và ghi riêng); T1-269/
  T01-269 phán THẬT/KHÔNG cho #67 + #68. (d) (m) #243–#247 (§2) T2 chỉ
  quan sát, KHÔNG phán — parent phân công T2-270 (n (m) dự kiến 128/153 →
  133/158 nếu chấp nhận cả 5).
