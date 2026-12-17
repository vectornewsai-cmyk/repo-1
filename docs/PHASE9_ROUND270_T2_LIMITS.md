# PHASE9_ROUND270_T2_LIMITS.md
# T2-270 — (m) / ENOSPC / OUTAGE / F-269-T1-1 — ĐỢT 270
# Mở đợt: 08:35:51Z 10/12/2026 (15:35:51 +07). Hạn cứng: 11:35:51Z (18:35:51 +07).
# Nộp: ~09:36Z, TRƯỚC hạn nộp sớm ~10:35:51Z (FREEZE).
# Boot lúc mở đợt: #251 (ĐÃ KIỂM CHỨNG: btime 1796891301 = 08:28:21Z,
#   boot_id 39eb89b3-501f-4915-9adc-a7b80b27f974; reboot #70 #250→#251 ~7m30s
#   TRƯỚC khi đợt mở; kernel 7.0.0-56-generic).
# MỌI phán quyết dưới đây là ĐỀ XUẤT cho parent — parent phán ở §14.2-270.
# Không tự nhận là quyết của parent. Không push GitHub, không release/tag.
# Neo parent-269 (§14.2-269, agg T10-đóng + parent sửa 132.971 B / `52244a9d`,
# ĐỢT SẠCH #48; (q) parent-269 = 71):
# (d) (m) #242 = 0 FINAL; n (m) 128/152 → 128/153; (m) #243–#247 triples đã
#   quan sát, CHƯA phán (giao T2-270; nếu cả 5 chấp nhận, n → 133/158);
#   (m) #248 = 0 (đề xuất T1, T2-270 phán); (m) #249 triple mới eids
#   14664/65/66, legs 50.170/50.245/50.280 ms (T1 đo, T56 xác nhận).
# (e) ENOSPC #242/#247 = KHÔNG CÓ DỮ LIỆU; #248 = UNDETERMINED (1/3 điểm,
#   relaunch 0 duy nhất — T2-270 phán); #249 = 0 FINAL (đề xuất T9, đủ 3/3
#   điểm — T2-270 phán); OUTAGE #25 + #26 TÍNH (tổng 24 → 26; gap max toàn
#   cục GIỮ 4.803,312 s); cửa 3h chính đợt 268 KHÔNG CÓ OUTAGE (gap max
#   1.799,907 s < ngưỡng 1.900 s).
# (h) CA #101 = 25ea70fc, #102 = 9ea808fb, #103 = run 269 a683f8d1 — cả ba
#   SUCCEEDED, cf-final 13/11/8 s → KHÔNG TÍNH (NHẠY); F-218 53 → 56;
#   (c2) 12 → 13; worker đổi muộn 12 → 15; run trio cũ nhất 356a3fa1 ĐÃ BỊ
#   PRUNE (F-269-T1-1); phantom 10 → 7.
# (q) T2-270 phán (m) #243–#249 + ENOSPC #248/#249 + OUTAGE cửa 269.
# LƯU Ý KỶ LUẬT (bài học (n)/(p)(13)-269): T1/T2-269 tự báo "0 lần ghi trong
# cửa DECODE" là SAI trên đĩa (T2 ghi 4 file trong D1a gồm LIMITS + .done).
# T2-270 KHÔNG ghi file nào trong cửa DECODE/W1: mọi kiểm chứng muse.db +
# đọc file làm TRƯỚC khi marker DECODE-270 set (08:51:37Z); LIMITS/.done/
# paths chỉ viết SAU khi GO 270 (~09:33Z) + gate-check 6-marker TRƯỚC MỖI
# lần ghi (xem §9). Marker DECODE-270 set lại ~08:55:4xZ cho D1a — T2 đã
# chờ hết D1a thay vì chen vào khe CLEAR 40 s giữa S1 và D1a (xem §0).

## §0. BOOT #251 LÚC MỞ + REBOOT #70 + KỶ LUẬT GATE
- **Boot #251 ĐANG SỐNG lúc mở đợt:** `uptime -s` = 08:28:21Z, `/proc/stat`
  btime 1796891301, boot_id `39eb89b3-501f-4915-9adc-a7b80b27f974` — kiểm
  08:45:03Z (lúc nhận brief) và kiểm LẠI 09:34:49Z (trước khi viết LIMITS),
  không đổi → không có reboot mới tới lúc nộp. Kernel `7.0.0-56-generic`
  (GIỮ nguyên qua #247/#248/#249/#250/#251 — parent (b)-269 ghi "#250 chưa
  kiểm kernel — T10-270 kiểm"; T2 kiểm #251 là 7.0.0-56-generic).
  #250 chết 08:28:21Z theo #70, sống **12.944 s** (04:52:37Z → 08:28:21Z =
  3h35m44s). #70 ~7m30s TRƯỚC khi đợt mở (08:35:51Z) — KHỚP brief từng số
  (btime + boot_id + "DỰ KIẾN" đã thành KIỂM CHỨNG).
- **REBOOT #70 (#250→#251, 08:28:21Z):** THẬT/KHÔNG thuộc T1-270/T01-270
  (survey #250 12/12 + reboot #70); T2 chỉ ghi giờ chết + hệ quả cho (m)/
  ENOSPC/OUTAGE (§1/§2/§3/§4). #70 xảy ra TRONG gap OUTAGE §4 (xem §4 —
  stall bắt đầu 05:45:34Z, ~2h43m TRƯỚC #70; #70 không gây gap, chỉ chấm
  dứt sự im lặng). /tmp wipe sau #70: T2 KHÔNG đếm lại (ngoài brief; T1-270
  xác nhận tổng wipe — tiền lệ T2-269 §7).
- **DECODE-270 — T2 KHÔNG GHI FILE NÀO TRONG CỬA (kiểm chứng được trên
  đĩa):** marker `DECODE-MEASURING` (cả `hidden_files/` lẫn `repo-1/`) set
  **08:51:37.436Z** (S1-270); T9 marker-watch (20 s/lần): PRESENT 08:51:54Z
  → 08:54:54Z, CLEAR 08:55:14Z, PRESENT LẠI 08:55:54Z → hết D1a (khe CLEAR
  giữa S1 và D1a chỉ ~40 s — T2 KHÔNG chen vào khe này: gate-check 08:55:21Z
  CLEAR nhưng T2 không viết gì, chờ hết D1a). Marker CLEAR hẳn khi GO
  ~09:33Z; waiter 6-marker của T2 báo **GATE CLEAR 6/6 lúc 09:33:47Z**.
  Mọi kiểm chứng muse.db (§1/§2/§4/§5) + đọc file (§3) hoàn tất 08:45–
  08:51Z, TRƯỚC khi marker set. Lần ghi đầu tiên của T2 (kit script
  `m243-verify270.py`) lúc ~09:34:3xZ, SAU gate-check 6/6 lúc 09:34:25Z.
  Thư mục kit `round270-t2/` được `mkdir` lúc ~08:56Z (TRONG cửa D1a) —
  chỉ tạo thư mục RỖNG, không file nào (scan DECODE đếm file, thư mục rỗng
  không tạo F; T2 ghi nhận để parent/P3 đối chiếu, không giấu).
- **W1:** không có marker `W1-ACTIVE` nào trong cả 6 vị trí gate-check ở
  mọi lần kiểm của T2 (08:55:21Z, 09:33:47Z, 09:34:25Z, 09:34:49Z,
  09:35:17Z, 09:35:32Z + trước mỗi lần ghi §9). T4-270 chưa mở cửa W1 lúc
  T2 nộp (ngoài phạm vi T2; T4 phán W1).
- **Bối cảnh cron 05:35:51Z (liên quan §4):** run `3f94e90c` (job
  vcut-build-loop, sched 1796880951 = 05:35:51Z) status `failed`, started
  05:35:51Z, finished 05:39:09Z — lượt cron 12:35:51 +07 CỐ Ý KHÔNG mở đợt
  270 vì parent đang đóng đợt 269 ở main chat (result_summary ghi rõ;
  T2 đọc trực tiếp lượt này). Đây KHÔNG phải stall: scheduler còn sống
  lúc 05:35:51Z, và run 270 thật (`3c285ee6`, sched 08:35:51Z) dispatched
  đúng giờ eid 14707 @08:35:51.086659Z sau khi scheduler tỉnh lại (xem §4).

## §1. (m) #243–#247 = 1 — FINAL (ĐỀ XUẤT, 5 BOOT)
- **5 triple, CÙNG run d06e2124 (CA #100, parent (h)-268 đã phán KHÔNG TÍNH,
  NHẠY, cf-final 13 s) — kiểm độc lập qua muse.db lượt này (query tươi,
  eids + timestamp đầy đủ; legs tính bằng script kit `m243-verify270.py`,
  làm tròn tới ms nguyên — KHỚP T1-269/T2-269 từng số):**
  - #243: eids 14559/14560/14561 @17:53:28.289662/28.635213/28.782651Z,
    legs **62,290 / 62,635 / 62,783 ms** (btime 1796838746 = 17:52:26Z).
  - #244: eids 14565/14566/14567 @18:26:12.556404/12.736576/12.834574Z,
    legs **58,556 / 58,737 / 58,835 ms** (btime 1796840714 = 18:25:14Z).
  - #245: eids 14568/14569/14570 @18:37:10.423185/10.530374/10.605656Z,
    legs **48,423 / 48,530 / 48,606 ms** (btime 1796841382 = 18:36:22Z).
  - #246: eids 14580/14581/14582 @19:27:24.867706/25.074764/25.190499Z,
    legs **61,868 / 62,075 / 62,190 ms** (btime 1796844383 = 19:26:23Z).
  - #247: eids 14589/14590/14591 @19:55:37.821500/37.908660/37.971495Z,
    legs **56,822 / 56,909 / 56,971 ms** (btime 1796846081 = 19:54:41Z).
  Mỗi boot có đúng 1 triple, 1 run duy nhất (d06e2124 — run này bị requeue
  5 LẦN LIÊN TIẾP, lên #243→#244→#245→#246→#247 theo #62→#63→#64→#65→#66).
  Event `requeued_after_restart` + `dispatched` + `reattached_after_restart`
  đủ 3 chân, cùng run_id `d06e2124-b0a9-4b4a-8278-b8aaca5a0121`, thứ tự
  eid liên tiếp — triple đầy đủ theo định nghĩa (m).
- **Cả 5 boot đều ĐÃ CHẾT → FINAL-eligible:** #243 chết 18:25:14Z, #244
  chết 18:36:22Z, #245 chết 19:26:23Z, #246 chết 19:54:41Z, #247 chết
  02:35:07Z (theo #67 — parent (b)-269 đã phán THẬT). **→ (m) #243 = 1,
  #244 = 1, #245 = 1, #246 = 1, #247 = 1 — FINAL (đề xuất).**
- Triple thứ 2 trở đi KHÔNG tạo CA mới (cùng run d06e2124, cùng CA #100 —
  tiền lệ (m) #241 ở (d)-268). T2 KHÔNG phán lại CA #100 (parent đã phán).
- n (m) sau 5 boot này: 128/153 → **133/158** (tử +5, mẫu +5 — khớp dự
  kiến trong (d)-269).

## §2. (m) #248 = 0 — FINAL; (m) #249 = 1 — FINAL (ĐỀ XUẤT)
- **(m) #248 = 0 FINAL (đề xuất):** query tươi lượt này
  `event_name LIKE '%restart%'` trong cửa sổ #248 **[02:35:07Z,
  02:52:04Z) trả 0 HÀNG** — không có `requeued_after_restart` nào, không
  có `reattached_after_restart` nào → không thể có triple. Đối chiếu toàn
  bộ 14 event `%restart%` trong [17:35:06Z, 08:35:51Z): hàng cuối trước
  #248 là eid 14591 @19:55:37Z (#247), hàng đầu sau #248 là eid 14664
  @02:52:54Z (#249) — khoảng trống bao trọn cửa sổ #248. Cơ chế (cùng mẫu
  #242, T1-269 §(m) + T2-269 §2): không run vcut-build-loop nào còn sống
  qua reboot #67 (run gần nhất 9ea808fb đã finished 23:38:38Z 09/12,
  trước #67 02:35:07Z); run 269 `a683f8d1` dispatched TƯƠI trên #248
  (eid 14657 `dispatched` @02:35:51.027265Z, plain dispatch, không phải
  requeue — T2 kiểm trực tiếp eid 14656/14657/14658 lượt này).
  #248 chết 02:52:04Z theo #68, sống **1.017 s** → FINAL-eligible.
  **→ (m) #248 = 0 FINAL (đề xuất).** n (m) 133/158 → **133/159**
  (mẫu +1, tử giữ nguyên — boot không-triple thứ 26).
- **(m) #249 = 1 FINAL (đề xuất):** triple mới — kiểm độc lập qua muse.db
  lượt này: eids **14664/14665/14666** @02:52:54.169642/54.244625/
  54.280067Z (`requeued_after_restart` + `dispatched` +
  `reattached_after_restart`, run `a683f8d1-4528-432d-904d-18d52edac7cd`),
  legs **50,170 / 50,245 / 50,280 ms** (btime 1796871124 = 02:52:04Z —
  KHỚP T1-269 §(m) + T56-269 từng số). #249 chết 04:52:37Z theo #69,
  sống **7.233 s** (parent (b)-269 đã phán THẬT) → FINAL-eligible.
  **→ (m) #249 = 1 FINAL (đề xuất).** n (m) 133/159 → **134/160**.
- **Run a683f8d1 — đối chiếu CA #103 (KHÔNG phán lại):** `scheduler.job_runs`
  lượt này: status `succeeded`, sched 1796870151 = 02:35:51Z,
  started_at_utc 1796878397 = 04:53:17Z (BỊ VIẾT LẠI lần 2 lúc requeue lên
  #250 — xem dưới), finished 1796879811 = 05:16:51Z, claimed-cuối
  1796879803 = 05:16:43Z, worker_history_agent_id
  `1e9bcd41-bbf8-43b7-a3c9-4576651bab54` NON-NULL, timed_out false,
  cf-final **8 s** — KHỚP parent (h)-269 từng số (CA #103 KHÔNG TÍNH,
  NHẠY). T2 chỉ đối chiếu, không phán lại CA.
- **QUAN SÁT THÊM (KHÔNG phán — bàn giao T2-271): (m) #250 triple đầy đủ:**
  run a683f8d1 bị requeue LẦN 2 sau khi #69 giết #249: eids **14685/
  14686/14687** @04:53:17.097523/17.177207/17.284056Z, legs **40,098 /
  40,177 / 40,284 ms** (btime 1796878357 = 04:52:37Z; script kit xác minh
  OK). #250 chết 08:28:21Z theo #70, sống **12.944 s** → FINAL-eligible
  cho T2-271 phán. T2-270 giữ đúng brief (chỉ phán tới #249) theo tiền lệ
  T2-269 §2 (quan sát #243–#247 nhưng không phán ngoài brief). Nếu parent
  chấp nhận #250 = 1 ở đợt sau, n (m) 134/160 → 135/161.

## §3. ENOSPC #248 = UNDETERMINED (1/3); ENOSPC #249 = 0 — FINAL (ĐỀ XUẤT)
- **ENOSPC #248 = UNDETERMINED (1/3 điểm, relaunch 0 duy nhất — đề xuất):**
  T2 đọc trực tiếp file driver lượt này: `round269-t9/driver-248.out`
  (**175 B**, birth 02:45:51.483Z, mtime 02:45:56.474Z): start 02:45:51Z
  boot0=`be72c7f7` → relaunch-269-248 **0** @02:45:56Z (enospc 0 /
  inotify 0 / failed 0); `headroom-248-log.txt` (**77 B**): headroom =
  **30.000** = cap (cap 30.000, ceiling 64.256) tại điểm relaunch DUY NHẤT.
  Mid (~03:11Z) + close (~03:26Z) KHÔNG BAO GIỜ CHẠY — driver chết theo
  #68 (02:52:04Z), file không có thêm dòng nào sau 02:45:56Z (mtime làm
  chứng). 1/3 điểm → **UNDETERMINED** (tiền lệ #245 1/3, parent (e)-268).
  T9-269 §11 + T2-269 §3 dự kiến đúng kết quả này.
- **ENOSPC #249 = 0 FINAL (đề xuất — đủ 3/3 điểm):** T2 đọc trực tiếp
  lượt này: `round269-t9/driver-249.out` (**584 B**, birth 03:30:21.073Z,
  mtime 03:51:10.357Z): relaunch **0** @03:30:22Z, mid **0** @03:36:04Z,
  close **0** @03:51:10Z (enospc 0 / inotify 0 / failed 0 cả 3 điểm;
  "driver-249 done 03:51:10Z"); `headroom-249-log.txt` (**223 B**):
  headroom **30.000** = cap xuyên suốt cả 3 điểm, ceiling 64.256. Lưu ý
  khởi động: driver-249 start bị DEFERRED 20× — first-blocked 03:10:20Z
  bởi `DECODE-MEASURING`, gate-clear 03:30:21Z, relaunch chạy 03:30:22Z
  (1 s SAU khi gate clear — driver tuân gate, không chen vào cửa DECODE;
  xem T9-269 §11). 3/3 điểm đều 0 → **0 FINAL (đề xuất)** — khớp đề xuất
  của T9-269 §11/§14.
- **Chuỗi ENOSPC — đề xuất + câu hỏi mở cho parent:** số đứng theo parent
  (e)-268/(e)-269 (sau #240 = 0 FINAL): chuỗi UNDETERMINED **0**, liên tiếp
  **0**, set **86**. T2-270 đề xuất trên số đứng này: #248 UNDETERMINED →
  chuỗi **0 → 1**, liên tiếp **0 → 1**, set **86 → 87**; #249 = 0 FINAL →
  chuỗi **1 → 0 GÃY**, liên tiếp **1 → 0 GÃY**, set **GIỮ 87**. **Caveat
  ghi rõ:** #245 + #246 đã được parent quyết UNDETERMINED ở (e)-268 nhưng
  KHÔNG BAO GIỜ được gộp vào số chuỗi/set (parent (e)-268 chỉ ghi "chuỗi
  UNDETERMINED GIỮ 0" trong bullet #240; T2-269 §3 cũng giữ GIỮ 0/0/86) —
  nếu parent gộp hồi tố cả #245/#246/#248 thì chuỗi là **0 → 3 → 0** và
  set **86 → 89**. T2 không tự chọn phương án hồi tố thay parent; parent
  quyết ở §14.2-270 (T2 ghi cả hai phương án với số đầy đủ). Không có boot
  UNDETERMINED nào khác trong chuỗi #241–#249 (#241/#242/#243/#244/#247 =
  KHÔNG CÓ DỮ LIỆU — không nối chuỗi, tiền lệ (e)-268 cho #241).
- EDQUOT: không có số liệu EDQUOT riêng; **KHÔNG gộp EDQUOT vào chuỗi
  ENOSPC** (quyết (e)-262/(e)-263/(e)-264/(e)-265/(e)-266/(e)-268 đứng).

## §4. OUTAGE CỬA 269 — 1 ỨNG VIÊN MỚI: OUTAGE #27 (ĐỀ XUẤT; PARENT QUYẾT)
- **Cửa sổ theo brief: cửa 3h chính [02:35:51Z, 05:35:51Z) + cửa qua đêm tới
  khi đợt 270 mở [02:35:51Z, 08:35:51Z).** Đính chính nhãn cửa: brief ghi
  "cửa 9h qua đêm" — đồng hồ thật là **6h00m00s** (02:35:51Z → 08:35:51Z;
  9h là số của đợt 269 vì đợt 267 bị bỏ qua; đợt 270 mở đúng 3h sau hạn
  cứng 269 + 3h). T2 quét toàn bộ cửa 6h + cửa 3h con. Ngưỡng **1.900 s**
  (tiền lệ (e)-229). **50 event, eids 14656 → 14705, LIÊN TỤC, KHÔNG hole**
  (count = max−min+1 = 50 — T2 đếm trực tiếp `scheduler.events` lượt này;
  gap không phải artifact prune: eid liên tiếp, không hàng nào bị xóa).
- **Cửa 3h chính [02:35:51Z, 05:35:51Z) — KHÔNG CÓ OUTAGE:** gap max
  **1.799,212 s** (eid 14675 → 14676, `succeeded` @03:45:34.887318Z →
  `reconciled` @04:15:34.099671Z) < ngưỡng 1.900 s (thiếu 100,788 s).
  Các gap ≥1.500 s khác trong cửa 3h: 1.579,772 s (14678→14679) và
  1.579,590 s (14669→14670) — đều là cadence `reconciled` ~30 phút bình
  thường.
- **ỨNG VIÊN DUY NHẤT — gap 10.206,039 s, VƯỢT ngưỡng 8.306,039 s:**
  eid **14700 → 14701**, `succeeded` @**05:45:34.105252Z** → `reconciled`
  @**08:35:40.144499Z** — scheduler im hoàn toàn **2h50m06s**. Gap lớn
  thứ hai toàn cửa 6h chỉ 1.799,212 s < ngưỡng (xem trên) — chỉ có ĐÚNG 1
  gap vượt ngưỡng. Gap chéo biên cửa: 14655→14656 = 13,483 s (mở đợt 269);
  14705→14706 = 10,695 s (14705 `succeeded` @08:35:40.360604Z → 14706
  `reconciled` @08:35:51.055371Z — mở đợt 270) — cả hai < 1.900 s.
- **Bằng chứng run bị trễ / mất trong gap (kiểm trực tiếp
  `scheduler.job_runs` lượt này) — mẫu stall phía scheduler/host, GIỐNG
  HỆT OUTAGE #24/#25/#26:**
  - Chuẩn bình thường (đếm trực tiếp trong cửa 6h): heartbeat **6/6 run
    dispatched đúng `sched − 316 s`** trước gap (các slot 02:50:50 →
    05:50:50Z, tại nhịp reconcile :15:34/:45:34); feed-pulse **4/4 run
    dispatched đúng `sched`** trước gap (09 @02:41:54Z → 12 @05:41:54Z,
    mỗi giờ một run tại nhịp :41:54).
  - **MẤT HOÀN TOÀN trong gap — 4 slot heartbeat + 1 slot feed-pulse
    KHÔNG CÓ HÀNG `job_runs` nào, KHÔNG CÓ event nào:** heartbeat
    06:20:50Z, 06:50:50Z, 07:20:50Z, 07:50:50Z; feed-pulse-13 (sched
    06:41:54Z theo nhịp mỗi giờ 1796884914). Scheduler chết tới mức không
    tạo cả hàng run — không phải run bị trễ mà là run không bao giờ tồn
    tại (đối chứng: prune chỉ chạm run CŨ NHẤT sau nhiều giờ — xem §5;
    các run này mới 2–3h tuổi, không thể bị prune trong cửa).
  - **Trễ tại wake-up — 2 run xả backlog lúc scheduler tỉnh lại:**
    feed-pulse-14 (sched 1796888514 = 07:41:54Z) dispatched/started
    1796891740 = **08:35:40Z — trễ 3.226 s** (dispatched eid 14702
    @08:35:40.252763Z, succeeded eid 14705 @08:35:40.360604Z);
    heartbeat 8561a7ba (sched 1796890850 = 08:20:50Z) dispatched/started
    08:35:40Z — **trễ 890 s** so với lịch, **trễ 1.206 s** so với nhịp
    bình thường (08:15:34Z = sched − 316 s); nhịp reconcile 08:15:34Z
    KHÔNG BAO GIỜ xảy ra. (Song song OUTAGE #26 gap 2: heartbeat trễ
    887 s, nhịp 02:15:34Z không xảy ra — chữ ký gần như giống hệt.)
  - **Wake-up lệch mẫu, đúng trước nhịp mở đợt:** reconciled @08:35:40.144Z
    — **11 s TRƯỚC** nhịp mở đợt 270 (08:35:51Z); run 270 `3c285ee6`
    dispatched đúng giờ eid 14707 @08:35:51.086659Z ngay sau đó; heartbeat
    62fed5ea dispatched eid 14712 @08:45:34.139516Z (= sched − 316 s cho
    slot 08:50:50Z — cadence bình thường trở lại ngay). Cùng mẫu #25/#26
    (wake-up đúng 14 s trước nhịp tiếp theo).
  - **Scheduler còn sống ngay trước gap:** run cron 3f94e90c sched
    05:35:51Z (FAILED có chủ ý — parent đang đóng 269, finished 05:39:09Z);
    feed-pulse-12 succeeded đúng giờ 05:41:54Z; heartbeat 262c4868
    (sched 05:50:50Z) dispatched ĐÚNG `sched − 316 s` lúc 05:45:34Z —
    succeeded eid **14700** @05:45:34.105252Z chính là mép trái của gap.
- **Gap 2 và reboot #70:** wake-up 08:35:40Z xảy ra **439 s SAU #70**
  (08:28:21Z) — scheduler mới trên #251 reconcile và xả backlog. NHƯNG
  stall đã bắt đầu 05:45:34Z, **9.767 s (~2h42m47s) TRƯỚC #70**: #70
  KHÔNG gây ra gap, nó chỉ CHẤM DỨT sự im lặng (cùng mẫu #67 chấm dứt
  gap 2 của OUTAGE #26). Gap không dính reboot nào khác (#250 sống xuyên
  suốt 04:52:37Z → 08:28:21Z trong lúc scheduler im).
- **→ Đề xuất: OUTAGE #27 TÍNH** (gap 10.206,039 s, eids 14700→14701,
  trong khoảng liên-đợt sau hạn cứng 269 [05:35:51Z, 08:35:51Z)); tổng
  **26 → 27**; **gap max toàn cục 4.803,312 s → 10.206,039 s (KỶ LỤC MỚI,
  +5.402,727 s — gấp hơn 2 lần kỷ lục cũ)**. Ghi vào §14.2-270 kèm chú
  thích rõ gap thuộc khoảng liên-đợt sau hạn cứng 269 (tiền lệ (e)-268 ghi
  OUTAGE #24 vào §14.2-268 kèm chú thích gap thuộc cửa 267 bị bỏ qua;
  (e)-269 ghi #25/#26 kèm chú thích gap thuộc khoảng qua đêm không giám
  sát). Nếu parent chỉ tính gap khi nằm trong cửa 3h chính thì tổng GIỮ
  26 — T2 ghi rõ phương án thay thế này để parent chọn (tiền lệ các đợt
  trước đều tính event thật trong cửa bị bỏ qua/khoảng liên-đợt).

## §5. F-269-T1-1 (PRUNE TRIO 356a3fa1) — KHÔNG ẢNH HƯỞNG GÌ TỚI (m)
- **356a3fa1 là gì:** run trio dùng cho backfill/revert của T1 (claimed-
  NULL), sched **1796254551 = 2026-12-02T23:35:51Z** — ~7 ngày TRƯỚC mọi
  cửa sổ (m) (#242–#250, 09–10/12). T1-269 §1: lần đọc #17 (~02:43Z
  10/12) chỉ còn 2/3 hàng; đọc lại xác nhận: `job_runs WHERE run_id LIKE
  '356a3fa1%'` = **0 hàng**, `events WHERE run_id LIKE '356a3fa1%'` =
  **0 hàng** — cả events gốc cũng bị prune.
- **T2 kiểm lại trực tiếp lượt này (query tươi):** `job_runs WHERE run_id
  LIKE '356a3fa1%'` = **0 hàng**; `events WHERE run_id LIKE '356a3fa1%'`
  = **0 hàng** — KHỚP T1-269. Prune xảy ra trong khoảng 17:43Z 09/12 →
  02:43Z 10/12 (~9h), theo mẫu cũ-trước (cùng đợt prune thêm 3847d82f +
  320439ef — phantom 10 → 7).
- **Vì sao KHÔNG ảnh hưởng (m):** (1) 356a3fa1 là run PHANTOM
  (started-NULL, succeeded, claimed NULL — T1-269 §2): run chưa từng chạy
  thì không thể có event `requeued_after_restart`/`reattached_after_restart`
  — nó không thuộc về bất kỳ triple (m) nào; (2) sched của nó
  (02/12) nằm ngoài mọi cửa sổ (m) #242–#250 (09–10/12); (3) mọi triple
  (m) đã phán/quan sát (#243–#247 của d06e2124, #249/#250 của a683f8d1)
  CÒN NGUYÊN trên đĩa với eids liên tiếp (§1/§2 — T2 đếm lại lượt này,
  không hàng nào mất); (4) "trio" trong F-269-T1-1 là trio BACKFILL của
  T1 (3 run claimed-NULL), KHÔNG phải triple (m) (3 event requeue/
  dispatched/reattach) — hai đối tượng khác nhau, không trùng lắp.
  **Kết luận: F-269-T1-1 KHÔNG ảnh hưởng gì tới (m)** — không triple nào
  mất, không verdict (m) nào phải sửa. Verdict "revert vẫn đứng" từ nay
  chỉ áp cho 2 run còn quan sát được (add274a7 + 99f456df) theo T1-269 —
  T1-270 theo dõi prune tiếp theo (add274a7, sched 1796276151, là ứng
  viên prune tiếp theo theo mẫu cũ-trước).

## §6. ĐỐI CHIẾU CÁC LUỒNG KHÁC (đọc lần cuối ~09:34Z)
- **T1-270 / T01-270:** chưa có kit `round270-t1/` lúc T2 nộp (09:34Z) —
  thẩm quyền reboot #70 THẬT/KHÔNG + survey boot #250 12/12 + prune
  trio tiếp theo. T2 không phán thay. T01-270 append GAP §196 từ
  §14.2-269 bản parent-thật (parent (q)-269 giao).
- **T7-270:** kit `round270-t7/` đã dựng — thẩm quyền CA #104 (run 270
  `3c285ee6`, đang chạy) + worker đổi muộn sau #103. T2 không phán thay.
- **T9-270:** kit `round270-t9/` đã dựng; `driver-251.out` đã có (ENOSPC
  #251 thuộc T9-270/T2-271). Daemon lan mới trên #251 sau #70 (T9-270
  theo dõi lan 269b có chết giữa đời #249 không — xem T9-269 §14).
- **T56-270:** kit đã dựng — xác nhận POSTBOOT #250 + watcher gen 20/21
  + harness/STALE + theo dõi F-269-T9-1/2/3 + F-269-T4-1/2/3.
  **T5-270:** pin #249 FINAL + E-247 + Replay #249 + RAM-min 269 ĐẦY ĐỦ +
  POSTBOOT #249 FINAL (parent đã phán POSTBOOT #249 ở (g)-269 — T5 chỉ
  kiểm lại). **T4-270:** yên #134 + W1 + sửa F-269-T4-2/3.
  **P1/P2/P3/P4/T8/T10-270:** kit đã dựng (P3 đang DECODE — xem §0);
  T10-270 tổng hợp.
- Lưu ý bài học parent (p)(4)-265 (ghi "CHƯA NỘP" sai): mọi trạng thái kit
  ở trên đều là T2 kiểm TRỰC TIẾP `hidden_files/` lúc ~09:34Z — nếu luồng
  nào nộp sau mốc đó thì T10-270 kiểm lại.

## §7. BÀN GIAO T2-271 (NGOÀI BRIEF ĐỢT NÀY — GHI RÕ ĐỂ KHÔNG MẤT)
- (m) #250 = 1 (triple 14685/86/87, legs 40,098/40,177/40,284 ms — §2):
  #250 ĐÃ CHẾT 08:28:21Z theo #70 → FINAL-eligible; T2-271 phán (nếu
  chấp nhận, n (m) 134/160 → 135/161).
- ENOSPC #250: chưa có driver (T9-270 khởi driver mới trên #251? — T2-271
  kiểm `driver-250.out`/`driver-251.out` + headroom tương ứng; #250 chết
  trước khi T9-270 mở đợt nên khả năng cao KHÔNG CÓ DỮ LIỆU như #247 —
  T2-271 kiểm trực tiếp, đừng suy diễn).
- ENOSPC #251: driver-251 đã chạy trên #251 (T9-270) — T2-271 phán khi
  #251 chết.
- OUTAGE cửa 270: cửa 3h chính [08:35:51Z, 11:35:51Z) + cửa qua đêm tới
  đợt 271 mở — quét toàn bộ như §4 (ngưỡng 1.900 s; liệt kê mọi gap
  ≥1.800 s kèm eids + heartbeat).
- F-269-T1-1 tiếp diễn: T1-271 kiểm add274a7 (sched 1796276151) còn hàng
  không; nếu bị prune thì trio backfill chỉ còn 1 run.
- /tmp wipe sau #70: T1-271/T2-271 xác nhận tổng wipe (T2-270 không đếm).

## §8. KIT + CỜ NỘP + GATE
- Kit `hidden_files/round270-t2/`: `m243-verify270.py` (script xác minh:
  legs (m) #243–#247/#249/#250, gap OUTAGE 10.206,039 s, 3h max
  1.799,212 s, trễ feed-pulse-14 3.226 s / heartbeat 890 s / 1.206 s,
  n (m) 133/158 → 133/159 → 134/160, lifetimes #248/#249/#250) +
  `m243-verify270.log` (output: TẤT CẢ OK — xem §9). LƯU Ý SỬA SCRIPT:
  bản chạy đầu tiên báo MISMATCH toàn bộ legs vì `fmt()` in sai đơn vị
  (in 62.289,662 thay vì làm tròn ms nguyên 62,290) — T2 sửa `fmt()` làm
  tròn tới ms nguyên TRƯỚC khi chạy lại; bản chạy lại ALL OK. Số legs
  trong LIMITS này là ms nguyên đã làm tròn (chuẩn T1/T2 các đợt trước).
- Nộp 3 cờ: (1) `repo-1/docs/PHASE9_ROUND270_T2_LIMITS.md`, (2) cùng tên +
  `.done` (0 B, tạo SAU khi LIMITS chốt — kiểm boot + gate LẠI sau khi
  viết LIMITS xong, trước khi tạo .done, theo bài học T8 (p)(10)-265;
  boot lúc tạo .done là #251, xem §0), (3)
  `repo-1-push/paths-loop/phase9-round270-t2.txt` (NUL-delimited, trailing
  NUL, chỉ file text — LIMITS + .done).
- Gate tuân thủ (xem §0/§9): KHÔNG ghi file nào trong cửa DECODE/W1 —
  T2 chờ hết D1a-270 (~09:33Z) mới viết; gate-check 6-marker NGAY TRƯỚC
  MỖI lần ghi; KHÔNG push, KHÔNG release/tag.
- Neo chuỗi nếu parent chấp nhận §1+§2+§3+§4: n (m) **134/160** ((m)
  #243–#247 = 1, #248 = 0, #249 = 1); ENOSPC chuỗi UNDETERMINED **1 → 0
  GÃY**, liên tiếp **1 → 0 GÃY**, set **87** (phương án trên số đứng —
  xem §3; phương án hồi tố #245/#246: chuỗi 0 → 3 → 0, set 89); OUTAGE
  tổng **26 → 27** (#27; gap max toàn cục **4.803,312 s → 10.206,039 s**);
  F-269-T1-1 **KHÔNG ảnh hưởng (m)**.

## §9. GATE LOG + TRẠNG THÁI NỘP (GHI SAU KHI VIẾT XONG — KIỂM LẠI TRƯỚC .done)
- Gate-check 6-marker (P3-270 `check-gate270.sh`: repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round270-t4/W1-ACTIVE,
  round270-t4/DECODE-MEASURING, hidden_files/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — kết quả từng lần: 08:55:21Z CLEAR (khe 40 s
  giữa S1/D1a — KHÔNG viết gì); ~08:56Z BLOCKED (marker set lại cho D1a
  ~08:55:4xZ — T2 chỉ mkdir kit rỗng, không file); waiter 6-marker báo
  GATE CLEAR 6/6 09:33:47Z (GO ~09:33Z); 09:34:25Z CLEAR → viết kit
  script; 09:34:49Z CLEAR → chạy script (ALL OK) + kiểm boot lại (#251,
  btime 1796891301, boot_id 39eb89b3 — không đổi); 09:35:17Z CLEAR → sửa
  `fmt()` script; 09:35:32Z CLEAR → chạy lại script (ALL OK).
- Trạng thái nộp (ghi lúc 09:38Z, TRƯỚC lần tạo lại .done cuối): LIMITS
  26.942 B / md5 `d1f9b0756ff30c2ebe58a2ec78bf3332`, birth = mtime =
  09:37:31.304Z; `.done` 0 B, birth = mtime = 09:37:44.620Z (tạo SAU lần
  sửa LIMITS cuối lúc đó, boot #251 — uptime 08:28:21Z, btime 1796891301);
  paths `phase9-round270-t2.txt` **73 B**, mtime 09:37:59.826Z, 2 entry
  NUL-delimited + trailing NUL (`docs/PHASE9_ROUND270_T2_LIMITS.md` +
  `docs/PHASE9_ROUND270_T2_LIMITS.md.done`). SAU khi điền mục §9 này,
  T2 tạo LẠI `.done` (gate-check 6/6 trước khi tạo) để `.done` nằm sau lần
  sửa LIMITS cuối cùng — trạng thái cuối (size/md5/mtime) parent kiểm độc
  lập; xem báo cáo nộp của T2-270. Kit: `m243-verify270.py` + `.log`
  (ALL OK), viết 09:34:3xZ sau gate-check 09:34:25Z/09:34:49Z.
