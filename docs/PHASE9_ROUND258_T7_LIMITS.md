# PHASE9 ROUND 258 — T7 LIMITS (CA / OUTAGE + bằng chứng backfill claimed)

Đợt 258 — đợt thứ 66 thực chạy theo hướng mới (mở lượt cron 18:35:51 +07 08/12/2026,
run f07ed8aa, trên boot #223; reboot #222→#223 lần 42 lúc 11:10:19Z, 25m32s TRƯỚC
khi mở đợt; reboot #223→#224 lần 43 lúc 11:42:49Z, GIỮA ĐỢT 258, sau lần đọc đầu
của T7 — xem §12/§14).
Boot hiện tại #224 (btime 1796730169 = 11:42:49Z, boot_id `246141d5-…` — T7 xác minh
trực tiếp từ /proc/sys/kernel/random/boot_id + /proc/stat btime + journalctl
--list-boots idx 0 lúc ~11:46Z; T01-259/T56-259 sẽ xác minh độc lập).
Boot lúc mở đợt #223 (btime 1796728219 = 11:10:19Z — KHÔNG ĐỔI từ lúc mở đợt đến
lúc T7 đọc lại ~11:46Z; parent (b)-257 + T01-258 xác minh #42 độc lập).
Nguồn: muse.db đọc tươi ~11:39Z – 11:45Z 08/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents) + đọc lại ~11:46Z (run f07ed8aa, cửa sổ OUTAGE 257,
boot — bài học (p)-249) + đọc lại lần cuối ~12:21Z sau khi marker DECODE hết (run f07ed8aa VẪN running;
boot #224 ổn định; KHÔNG có reboot #44; KHÔNG có event mới trong cửa sổ 257) + kiểm trực tiếp trên đĩa
(boot_id, btime, agg-257 BẢN PARENT, GAP §185, T1-258).
Phương pháp kế thừa appendix257.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round258-t7/appendix258.py`
(163 check, 0 FAIL — xem cuối appendix) + `appendix258.txt`.

## §1. Verdict — CA #89 KHÔNG TÍNH (PARENT ĐÃ QUYẾT — T7-258 KIỂM LẠI); CA #90 CHƯA PHÁN; OUTAGE KHÔNG MỚI; BACKFILL CLAIMED VẪN REVERT; F-219 "≤" THẮNG — MÔ HÌNH MIN VỠ; REBOOT #43 GIỮA ĐỢT

- **CA #89 = run d617361b SUCCEEDED cf 50 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT
  ở (h)-257; T7-258 KIỂM LẠI ĐỘC LẬP KHỚP TỪNG SỐ (không phán lại).**
  Họ CA **GIỮ 57 = 32S/17T/8F** (không thêm dòng vì CA #90 chưa phán); chuỗi SUCCEEDED
  **12 → 13** (parent quyết); chuỗi nhạy **1 → 2** (parent quyết; verdict NHẠY lần này —
  cf viết-lại 50 s KHÔNG TÍNH, cf không viết-lại 9.203 s TÍNH — KHÁC #88, cả hai cách đều KHÔNG TÍNH).
  F-218 trường hợp thứ 42 = d617361b (**ADOPTED** ở (h)-257 — KHÔNG phải đề xuất mới);
  (c2) GIỮ 11 (cf 50 s ngoài khoảng 5..9 s). Parent quyết ở §14.2-257.
- **CA #90 = run f07ed8aa (run mở đợt 258) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,098 s; kiểm lại ~11:46Z VẪN running; started bị viết-lại sau reboot #43, claimed
  VẪN = sched + 1 s — T7-259/parent phán khi run kết thúc).
  T7-258 KHÔNG thể phán trong đợt này: run là worker của chính lượt mở đợt 258, chỉ kết
  thúc khi parent đóng đợt 258 (sau hạn nộp sớm của T7) — cùng mẫu như CA #89 ở đợt 257
  (T7-257 ghi CHƯA PHÁN, parent phán ở (h)-257).
  **ĐÍNH CHÍNH BRIEF (quan trọng):** brief T7-258 ghi sched CA #90 = 1796727351 — SAI.
  1796727351 = 10:55:51Z (date -u -d @1796727351), KHÔNG có run nào ở sched đó
  (query IN (1796718951, 1796727351) chỉ trả d617361b; query sched ≥ 1796718951 chỉ trả
  d617361b + f07ed8aa). Run mở đợt 258 thật là f07ed8aa, sched 1796729751 = 11:35:51Z
  (đúng 3h sau d617361b; lệch +2.400 s so với số brief). T7 dùng số thật từ DB.
- **OUTAGE: KHÔNG MỚI trong cửa sổ đợt 257 ĐẦY ĐỦ (parent quyết ở §14.2-258 — T7 đề xuất).**
  Gap max **1.799,957 s < ngưỡng 1.900 s** (dưới ngưỡng 100,043 s); SQL lag() độc lập 1.799,956958 s
  — KHỚP l2f. Gap max là nhịp danh nghĩa HB 30 phút (HB 08:45:34Z → HB 09:15:34Z), KHÔNG phải
  outage. Tổng outage **GIỮ 23**.
  HB **6/6 đúng giờ**, FP **3/3 slot có run**, DR **0/3 slot** — cửa sổ
  **KHÔNG LÀNH** (DR 0/3 — tiền lệ đợt 233/246/248/249/250/251/252/253/254/255/256/257);
  chuỗi slot-lành **0 → 0**. Lũy kế HB 1.017 → 1.023, DR 482 → 482.
  Kiểm lại cả cửa sổ T7-257 (xem §6): cửa sổ 256 hồi tố gap max VẪN 1.799,922 s;
  KHÔNG có event xuất hiện muộn bên trong cửa sổ 256.
  **TIỀN ĐỀ BRIEF ĐÚNG ĐỢT NÀY (PHẦN LỚN):** brief ghi đúng agg-257 bản parent thật (95.228 B /
  `5c22c701`, ĐỢT SẠCH #38, (q) parent-257 = 49) + boot #223 (btime 1796728219 =
  11:10:19Z, boot_id 01d82b30-…) + CA #89 KHÔNG TÍNH (cf 50 s, parent phán ngay) +
  OUTAGE KHÔNG MỚI cửa sổ 256 (gap max 1.799,922 s) — T7 kiểm trên đĩa KHỚP cả 4 (xem §6/§13/§14).
  BỔ SUNG/ĐÍNH CHÍNH CỦA T7 (brief không nhắc hoặc ghi sai — T7 đếm lại từ DB tươi): (1) sched CA #90
  đúng = 1796729751 (brief ghi sai 1796727351); (2) sub-60 W258 đúng = 27 run / 286
  (brief chỉ ghi neo W257 26/236 — T7 đính chính; KHỚP T1-258 từng số); (3) F-219 "≤" THẮNG
  30–5 → 30–6 (đề xuất), mô hình min VỠ lần đầu kể từ 246; (4) (m) #222 thô 45,283/45,388/45,451 ms
  (KHỚP parent (d)-257), (m) #223 = 0, (m) #224 thô 56,510/56,614/56,662 ms; (5) KHÔNG CÓ OUTAGE MỚI
  cửa sổ 257; (6) spawn thứ 15 của worker d617361b @09:46:17Z (sau lần đếm sau D1 của T7-257);
  (7) REBOOT #43 (#223→#224, 11:42:49Z) giữa đợt 258, sau lần đọc đầu của T7.
- **(m) thô:** #221 **= 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-257** (T7-258 không phán lại);
  #222 **thô 45,283 / 45,388 / 45,451 ms** (boot #222 ĐÃ CHẾT 11:10:19Z → FINAL-eligible —
  T2-258 quyết); #223 **= 0** (0 triple trong cửa sổ ĐẦY ĐỦ; boot #223 ĐÃ CHẾT 11:42:49Z →
  FINAL-eligible — T2-258 quyết); #224 **thô 56,510 / 56,614 / 56,662 ms** (boot #224 VẪN SỐNG →
  CHƯA FINAL-eligible — T2-259 quyết khi #224 chết); #218 = 1 FINAL / #219 = 0 FINAL /
  #220 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-256 (T7-258 không phán lại).
  n (m): (d)-257: **114/132 → 115/134 (đề xuất: #222 = 1, #223 = 0)**.
- **BACKFILL CLAIMED VẪN REVERT:** claimed của 3 run 356a3fa1/add274a7/99f456df
  VẪN NULL ở đợt 258 (đọc ~11:40Z; T1-258 đọc #7 11:40Z KHỚP T7) — lần đọc thứ 7 liên tiếp NULL sau khi ĐƯỢC ĐIỀN
  (= finished, cf 0) ở đợt 253 (đọc 20:39Z); KHÔNG có backfill lại trong đợt 258.
  Phantom **21 → 20** (221634a3 bị prune — KHÔNG phải lật trạng thái); sub-60 **27 run / 286**
  (+1 run d617361b cf 50 finish sau lần đọc T7-257). KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
  (xem §5/§14), không suy diễn cơ chế — parent/T1 quyết.
  **ĐÍNH CHÍNH T1-258: KHÔNG CÓ.** T1-258 KHỚP T7 từng số (trio NULL lần #7, phantom 20,
  run 268 VẪN KHÔNG CÓ HÀNG, claimed = finished 0 hàng, sub-60 27/286, 221634a3/210e4d88
  đã prune — xem §13). Lần đầu tiên kể từ 256 không có đính chính T1.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-258 đang làm việc — chưa nộp LIMITS lúc T7 nộp cờ — T7 chỉ ghi nhận).
- **F-218: 41 → 42** (case #42 = d617361b, ADOPTED ở (h)-257 — KHÔNG phải đề xuất mới);
  **chuỗi 21 → 22** (parent quyết); **(c2) GIỮ 11** (không có trường hợp mới).
- **F-219: luật "≤" THẮNG** (221634a3 ở đúng biên max−604800 ĐÃ BỊ PRUNE) —
  **30–5 → 30–6** (đề xuất — parent quyết ở §14.2-258); chấm dứt chuỗi 11 lần thắng liên tiếp
  của luật "<" (đợt 247–257); **mô hình cửa sổ "min = max − 604800" VỠ** (lần đầu kể từ đợt 246;
  span thật 594.000 s, thiếu 10.800 s = đúng 1 slot 3h).
- **REBOOT #43 (#223→#224, 11:42:49Z) — XÁC MINH Ở LẦN ĐỌC LẠI, GIỮA ĐỢT 258**
  (boot #224 btime 1796730169, boot_id `246141d5-…`, journal idx 0; T7 kiểm trực tiếp trên đĩa
  ~11:46Z; triple requeue f07ed8aa @11:43:45Z, btime + 56 s). #223 sống 1.950 s (32m30s —
  NGẮN NHẤT trong chuỗi gần đây). Reboot #41 (#221→#222, 09:41:08Z) + #42 (#222→#223, 11:10:19Z)
  ĐÃ XÁC MINH (parent (b)-257 + T01-258 báo cáo — xem §12).
  **Reboot #38 = DI CHUYỂN PHIÊN (parent (b)-256 đã quyết)** — xem §12.
- **Gate T7-258: 0 lần ghi vào repo-1 trong S1/D1** (marker DECODE-MEASURING xuất hiện
  ~11:46Z — cửa S1 của P3-258 mở; T7 DỪNG GHI repo-1 ngay, chờ marker hết (D1) rồi mới
  nộp cờ — bài học F-256-T7-1; xem §14).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #89 — run d617361b SUCCEEDED, cf-cuối 50 s → KHÔNG TÍNH — PARENT ĐÃ QUYẾT; T7-258 KIỂM LẠI

- Run d617361b: rid `d617361b-e8c1-4821-9ce9-1b606cd227ed`; sched 1796718951 =
  08:35:51Z 08/12 (cron 15:35:51 +07 08/12 — run mở đợt 257); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `c95fa4ea-5490-4a69-a51f-1678810551ba` (parent agent — worker của lượt mở đợt 257,
  chính là worker của T7-257) → worker HIỆN TẠI `e7936734-…` (xem dưới — worker ĐỔI
  SAU reboot #41, NHƯNG KHÔNG đổi ngay tại triple — xem §14); gen HIỆN TẠI
  `cron_boot_484f95bf1d3d40418216f26e77f26a69` (boot #222 — gen ĐỔI sau reboot #41,
  khác 36bcf0de của boot #221).
- finished 1796728154 = **11:09:14Z 08/12** (date -u -d @1796728154) —
  claimed-cuối 1796728104 = 11:08:24Z — 50 s TRƯỚC finished.
  **cf-cuối = 50 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
  **NHẠY:** cf không viết-lại = finished − sched = 9.203 s (≥ 60 → TÍNH) —
  verdict ĐỔI CHIỀU theo viết-lại (KHÁC #88 cf 12 s — verdict KHÔNG TÍNH cả hai cách).
  Chuỗi nhạy 1 → 2 (parent quyết); chuỗi SUCCEEDED 12 → 13; họ CA 57 = 32S/17T/8F GIỮ — TẤT CẢ PARENT ĐÃ QUYẾT ở (h)-257.
- Dispatch đúng giờ: dispatched eid 14180 @1796718951.218 = sched +0,218 s;
  reconciled eid 14179 @+0,188 s (CHẬM HƠN bình thường +0,02–0,07 s — ghi nhận, vẫn < 1 s).
  Requeue sau reboot #41: requeued_after_restart eid 14190 @09:41:53.283Z
  (detail "daemon startup recovery") + dispatched eid 14191 @09:41:53.388Z
  (detail "scheduled") + reattached_after_restart eid 14192 @09:41:53.451Z
  (detail "execute turn already complete (model-output evidence)").
  KHÔNG có requeue nào sau reboot #42 (run ĐÃ FINISHED 11:09:14Z, 65 s TRƯỚC reboot #42 11:10:19Z).
  **ĐỔI WORKER KHÔNG Ở TRIPLE (MẪU MỚI — xem §14):** worker đổi c95fa4ea → e7936734 lúc
  1796728104 (11:08:24Z = claimed-cuối) — 2h26m SAU triple #41 (09:41:53Z); KHÁC 0ba28ac4
  (đổi worker ngay tại triple #40).
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796728154**
  (= finished — KHÔNG phải finished − 1 s như 0ba28ac4; producer e7936734, gen 484f95bf — worker MỚI sau đổi, gen MỚI #222)
  — message = result_summary (xem dưới); signal_type GIỐNG 5d8d1aaa/88536d4e/31ae1aea/0ba28ac4
  (`notify_main_agent`), KHÁC 22eb6192 (`nothing_to_report`).
  result_summary KHÔNG NULL lần này — nội dung mô tả ĐÚNG TRẠNG THÁI T10 của đợt 257 (T10-257 chốt;
  r257 = 15/34/34/33; 204–257 = 678/3.013/2.829/2.785; agg-257 bản T10 69.871 B / `ef423b99`,
  11:02:37Z; "(m) #221 đề xuất FINAL, ENOSPC #220/#221 UNDETERMINED, Replay #220/#221 FULL,
  POSTBOOT #221 PASS FINAL, Marker 146→147, DECODE 99→101" — KHỚP quyết parent (d)/(e)/(f)/(g)/(n)-257;
  "Disk quota 75G/76G" — KHỚP (p)(18)-257).
  Đây là SỐ T10 (trước khi parent viết §14.2 — bản parent 95.228 B / `5c22c701`, 938 dòng,
  §14.2 đầy, (q) = 49) — KHÔNG sai so với trạng thái T10, NGOẠI TRỪ lỗi đếm "13 thread đều nộp .done"
  mà parent đã đính chính ở (p)(1)-257 (đúng: 14 luồng + closing = 15 batch, 15 file .done);
  T7 chỉ dùng summary làm corroboration, KHÔNG dùng làm nguồn số — mọi số đếm lấy từ muse.db + đĩa (xem §13/§14).
  error_text RỖNG (job_runs).
- **Worker ĐỔI MUỘN (MẪU MỚI — xem §14):** requeue sau reboot #41 KHÔNG đổi worker
  (worker vẫn c95fa4ea sau triple 09:41:53Z); worker đổi sang e7936734 lúc 1796728104 (11:08:24Z) +
  viết lại started (1796718951 → 1796722913) + viết lại claimed (sched → 1796728104) + đổi gen
  (36bcf0de → 484f95bf). KHÁC 0ba28ac4 sau reboot #40 (đổi worker NGAY tại triple + viết lại
  started/claimed/gen) và KHÁC 31ae1aea sau reboot #38 (đổi worker + viết lại claimed + KHÔNG event).
  F-218 case #42 chỉ tính PHẦN claimed-cuối không event (1796728104 — KHÔNG có event nào ±1 s);
  triple 09:41:53Z không phải event của claimed-cuối. T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **Spawn:** worker GỐC spawn 15 lần — 14 @1796719159/1796719160 (sched+208/+209 s; 14 luồng đợt 257 —
  khớp agg-257 §14.1 + parent (p)(1)-257; gồm T7-257 child f0a72565) + 1 MUỘN @1796723177
  (09:46:17Z, child a9ac1d1b — SAU lần đếm sau D1 của T7-257 (~09:20:56Z); khả năng cao là T10-257
  (closer) — T10-258 đối chiếu; parent (p)(1)-257: 14 luồng + closing = 15 batch, 15 file .done).
  Worker MỚI spawn 0 lần — đổi worker không sinh luồng mới.
  Cả 15 spawn đều ghi dưới parent c95fa4ea (worker GỐC).
- **F-218 trường hợp thứ 42 = d617361b (ADOPTED ở (h)-257 — KHÔNG phải đề xuất mới):**
  claimed-cuối 1796728104 không có event nào — event gần nhất: succeeded HB eid 14207
  @−1.369,899 s, succeeded eid 14208 @+50,340 s (xem §9).
  **KHÔNG phải trường hợp (c2):** cf 50 s NGOÀI khoảng 5..9 s; (c2) GIỮ 11.

## §3. CA #90 — run f07ed8aa (run mở đợt 258) — ĐANG CHẠY, CHƯA PHÁN

- Run f07ed8aa: rid `f07ed8aa-8649-4d67-90c0-c38ed206bd59` (T1-258 §4); sched 1796729751 =
  11:35:51Z 08/12 (cron 18:35:51 +07 08/12 — run mở đợt 258); status **running**;
  attempt 1; `worker_execution_timed_out` false; worker
  `f76b9468-fe0b-4cbc-aa9c-a261adb2b038` (parent agent — worker của lượt mở đợt 258,
  chính là worker của T7-258); gen `cron_boot_f9da162b46ac402a921c106a62dc48fb`
  (boot #223 — LÚC DISPATCH; gen ĐỔI sang `cron_boot_93e175f1e95944c5acf92ec9fc32957c`
  (boot #224) sau reboot #43 — xem dưới).
- started_at_utc LÚC ĐẦU = sched (KHÔNG bị viết-lại lúc dispatch tươi trên #223);
  claimed = sched + 1 s (1796729752 — worker f76b9468 created_at = 1796729752; KHÁC d617361b
  lúc đọc đầu claimed = sched — xem §14).
- Dispatch đúng giờ: dispatched eid 14213 @1796729751.098 = sched +0,098 s;
  reconciled eid 14212 @+0,044 s.
- Terminal-signal CHƯA CÓ, result_summary NULL (run đang chạy) — T7-259 kiểm lại.
- **ĐỌC LẠI SAU REBOOT #43 (~11:46Z):** run f07ed8aa VẪN running (finished NULL);
  started BỊ VIẾT-LẠI 1796729751 → 1796730225 (11:43:45Z — triple requeue sau #43);
  claimed KHÔNG ĐỔI (1796729752); worker KHÔNG ĐỔI (f76b9468, hist NULL); gen ĐỔI sang
  93e175f1 (boot #224). Triple eid 14219/14220/14221 @11:43:45.510/.614/.662Z
  (btime #224 + 56 s). **MẪU MỚI sau reboot** (KHÁC #40/#41): started viết-lại + gen đổi
  NHƯNG worker KHÔNG đổi + claimed KHÔNG viết-lại — xem §14.
- **CA #90 = run f07ed8aa — CHỜ T7-259/parent phán khi run kết thúc** (số CA tiếp theo sau #89).
  Run KHÔNG flag (−10.799,098/−10.799 — claimed = sched + 1 s).
- Spawn: worker f76b9468 spawn 14 lần — 14 @1796729949/1796729950 (sched+198/+199 s; 14 luồng đợt 258 —
  gồm T7-258 child; đối chiếu agg-258 §14.1 khi T10 nộp).
  Kiểm lại sau reboot #43: VẪN 14 spawn, không có spawn muộn thêm (worker không đổi nên không sinh luồng mới).

## §4. Cửa sổ 7 ngày (CA) — 55 run, span 594.000 s (mô hình min VỠ)

- Cửa sổ [max−604800, max] = [1796124951, 1796729751] (max = sched run f07ed8aa, đang chạy).
  **55 run** (was 56 — −1 ra (210e4d88) − 1 BỊ PRUNE ở biên (221634a3) + 1 vào (f07ed8aa));
  sched tăng chặt; min thật 7fd9227a (sched 1796135751 = max − 594.000, KHÔNG phải max − 604.800 —
  mô hình min VỠ, xem §10).
- Thay đổi so với cửa sổ đợt 257: −1 ra (210e4d88, sched 1796114151 < min mới, rời khỏi
  cửa sổ — VÀ ĐÃ BỊ PRUNE, 0 hàng lúc đọc ~11:40Z) − 1 bị prune ở đúng biên (221634a3,
  sched 1796124951 = max − 604.800 CHÍNH XÁC, 0 hàng) + 1 vào (f07ed8aa, run mở đợt 258);
  d617361b cập nhật finished/claimed/started (SUCCEEDED cf 50 s — PARENT ĐÃ PHÁN KHÔNG TÍNH ở (h)-257, T7-258 KIỂM LẠI ở §2);
  3 run backfill claimed VẪN NULL (356a3fa1/add274a7/99f456df — xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **7 dòng (was 8 — −1: 210e4d88 cf 3.038 rời cửa sổ)**; thành phần **5S/2T/0F** (was 6S/2T);
  tổng cf **4.766** (was 7.804: −3.038).
  AX (= A đợt này — không có cancelled cf ≥ 60 trong cửa sổ): 7 dòng / 4.766.
  A = b2611e28 135T + 68223e3e 4.100S + 7f614cad 138S + 8ca661ca 188T + 22eb6192 65S + 3e98bcf4 76S + 31ae1aea 64S.
- Sub-60: **27 run / 286** (was 26 run / 236 — số lượng +1, tổng +50: +d617361b cf 50 finish sau lần đọc T7-257;
  KHỚP T1-258 từng số — cộng tay 27 số hạng + python3).
- **Tổng cf toàn cửa sổ: 5.052** (= 4.766 + 286; chuyển: 8.040 − 3.038 + 50 + 0).
- Flag: flag-theo-dispatch VẪN chỉ 1 run (8ca661ca +110,971 s — DUY NHẤT, KHÔNG ĐỔI);
  flag-theo-sched **1 run** (chỉ còn 8ca661ca +111).
  7fd9227a (min thật) KHÔNG flag (claimed NULL — phantom); d617361b KHÔNG flag (−1.647,218/−1.647);
  f07ed8aa KHÔNG flag (−10.799,098/−10.799).
  3 run revert CÓ finished NHƯNG KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → loại khỏi
  FD/FS (flag_sched không xác định vì claimed NULL).

## §5. Phantom 20 + run 268 VẪN KHÔNG CÓ HÀNG + 221634a3/210e4d88 ĐÃ BỊ PRUNE + BACKFILL CLAIMED VẪN REVERT

- **20 phantom claimed-null (was 21 — −1: 221634a3 bị prune):**
  15 phantom cũ 241–258 + phantom 265/266/267 (9b388b86/7fc40a80/e0a643e7)
  + 3 run revert (356a3fa1/add274a7/99f456df — chen ở vị trí 12/14/16 trong danh sách phantom)
  − 1 (221634a3, phantom lâu đời nhất, đã bị prune khỏi bảng).
  Run 266 finished muộn +1.056 s; run 265/267 finished = sched (+0 s).
  Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm số CA.
- **BACKFILL CLAIMED VẪN REVERT — BẰNG CHỨNG ĐỢT 258 (cho T1-258/parent):** claimed của 356a3fa1/add274a7/99f456df
  VẪN NULL trong đợt 258 (đọc ~11:40Z; T1-258 đọc #7 11:40Z KHỚP T7) sau khi ĐƯỢC ĐIỀN (= finished, cf 0) ở đợt 253
  (đọc 20:39Z) và VỀ NULL ở đợt 254 (đọc 23:44Z) — KHÔNG có backfill lại trong đợt 258.
  started_at VẪN NULL (không đổi); finished KHÔNG ĐỔI. Chỉ claimed đổi (có → NULL ở đợt 254, rồi GIỮ NULL ở đợt 255/256/257/258).
  Ảnh hưởng đợt 258: phantom 21 → 20 (do prune 221634a3, KHÔNG phải lật trạng thái); sub-60 26 → 27 run / 236 → 286
  (chỉ do d617361b finish — 3 run revert vẫn NULL nên không đổi); KHÔNG đổi verdict CA nào. T7 ghi nhận như quan sát + bằng chứng đầy đủ
  (xem §14), không suy diễn cơ chế — parent/T1 quyết.
- **Bằng chứng revert (đầy đủ — để parent/T1 quyết cơ chế):**
  (1) T7-252 đọc 17:44Z: claimed 3 run = NULL ("claimed BỊ XÓA đợt 246, không backfill");
  (2) T7-253 đọc 20:39Z: claimed = finished (cf 0) — parent (c)-253 ADOPTED
  phantom 21 → 18, sub-60 24 → 28;
  (3) T7-254 đọc 23:44Z: claimed = NULL TRỞ LẠI (finished/started KHÔNG ĐỔI);
  (4) T7-255 đọc ~02:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại;
  (5) T7-256 đọc ~05:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-256 đọc #5 05:40Z KHỚP T7 từng số);
  (6) T7-257 đọc ~08:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-257 đọc #6 08:40Z KHỚP T7 từng số — xem §13);
  (7) T7-258 đọc ~11:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-258 đọc #7 11:40Z KHỚP T7 từng số — xem §13).
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert claimed
  (3 run chỉ có succeeded gốc eid 13033/13061/13080 @finished+0,5–0,7 s). Sự kiện bất thường
  DUY NHẤT trong khoảng revert: requeue/reattach 5d8d1aaa sau reboot #215 (21:38:36Z; eid 14055/14057) — TƯƠNG QUAN
  THỜI GIAN, KHÔNG PHẢI BẰNG CHỨNG CƠ CHẾ. T7 KHÔNG suy diễn — parent/T1 quyết.
- **Run 268 (sched 1796416551, 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG job_runs**
  (query theo scheduled_for_utc = 0 hàng, đọc tươi ~11:40Z; parent GHI NHẬN ở (l)-242; T1-258 KHỚP).
  Run 268 KHÔNG đếm là phantom (không có hàng để phán) — ghi riêng, không chiếm số CA.
- **221634a3 Ở ĐÚNG BIÊN VÀ ĐÃ BỊ PRUNE (lúc đọc đầu):** query job_runs theo run_id = 0 hàng (đọc tươi ~11:40Z) —
  ở đúng biên lý thuyết (sched 1796124951 = max − 604.800 CHÍNH XÁC) NHƯNG prune ĐÃ chạy tới nó
  (KHÁC 210e4d88 ở đợt 257: ở đúng biên và CÒN hàng lúc T7-257 đọc 08:40Z).
  **KIỂM LẠI trước khi nộp cờ: 221634a3 = 0 HÀNG (xem §14).**
  210e4d88 / 2b7decfc / 76b53138 / c3b94057 / 56e6314b / cf2d626f / 5515853a / 3c2d601b / eede250a VẪN 0 hàng — các lần prune đợt 248/249/250/251/252/253/254/255/256/257 đúng.
- started-NULL succeeded = 21 hàng = 20 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed = sched,
  có dispatch event, KHÔNG phải phantom) — KHỚP T1-258 §3 (was 23 = 21 + 2 (210e4d88, 68223e3e); −1 do 210e4d88 bị prune).
- claimed = finished: 0 hàng trong toàn bảng — không còn dấu vết nào của giá trị điền (backfill đã revert hoàn toàn; KHỚP T1-258 Query 3).

## §6. OUTAGE — cửa sổ đợt 257 ĐẦY ĐỦ: KHÔNG MỚI (gap max 1.799,957 s)

- Cửa sổ dispatch đợt 257: [08:35:51Z, 11:35:51Z 08/12) = [1796718951, 1796729751] —
  2h59m59,994s (10.799,994 s; 1 slot 3h; cả hai dispatch đều đúng giờ +0,218/+0,098 s).
- **35 event** (eid 14179–14213, đọc tươi ~11:40Z + đọc lại ~11:46Z); **13 nhóm** (12 TRONG cửa sổ +
  1 nhóm [14212, 14213] cắt cutoff cuối, NẰM NGOÀI — xem dưới);
  eid liên tục 14179–14213, timestamp tăng chặt theo eid — ledger đầy đủ, không mất
  event giữa. Cutoff: nhóm [14179, 14180] cắt ngang cutoff đầu (reconciled 14179
  @1796718951.188, 0,188 s sau dispatch d617361b) — 14179 thuộc cửa sổ này theo quy
  ước nhóm (giống các đợt trước); nhóm [14212, 14213] cắt ngang cutoff cuối
  (reconciled 14212 @1796729751.044, 0,044 s sau 11:35:51Z) — NẰM NGOÀI cửa sổ theo cutoff < 11:35:51Z
  (tiền lệ: reconciled d617361b eid 14179 NẰM NGOÀI cửa sổ 256).
- **11 gap last-to-first:** 362,898 / 219,567 / **1.799,957** / 1.579,134 / 0,574 / 219,996 /
  1.799,928 / 1.579,867 / 219,777 / 1.420,239 / 378,615.
- **Gap max 1.799,957 s < ngưỡng 1.900 s** (dưới ngưỡng 100,043 s) —
  **KHÔNG CÓ OUTAGE MỚI (đề xuất — parent quyết ở §14.2-258).** 0 gap vượt ngưỡng 1.900 s;
  2 gap vượt ngưỡng CŨ 1.600 s (1.799,957 / 1.799,928 — cả 2 là nhịp danh nghĩa HB 30 phút, KHÔNG phải
  outage). SQL lag() độc lập 1.799,956958 s — KHỚP l2f
  (eid 14187, `reconciled` 09:15:34.066Z).
  **Im lặng scheduler dài nhất:** từ succeeded HB eid 14186 @08:45:34.109Z đến reconciled HB eid 14187
  @09:15:34.066Z — 29m59,957s không có event nào (nhịp HB 30 phút — KHÔNG phải outage).
  Im lặng KHÔNG chứa reboot nào (reboot #41 09:41:08Z ở TRONG gap 1.579,134 s sau đó; reboot #42 11:10:19Z
  ở TRONG gap 378,615 s cuối cửa sổ).
- **Tổng outage GIỮ 23.** Đợt 258 là đợt
  THỨ 27 có verdict OUTAGE của T7 (230, 231, 232, 233, 234, 235, 236, 237,
  240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258 — 238/239 mất lượt).
- Reboot #41 (btime 09:41:08Z) NẰM TRONG gap 1.579,134 s (HB succeeded 09:15:34Z →
  requeue triple 09:41:53Z) — scheduler hồi sinh NHANH: event đầu sau reboot là
  requeue eid 14190 @09:41:53Z, chỉ btime + 45 s; HB 09:50:50Z đúng giờ
  (finished = sched − 316 s); KHÔNG có slot HB nào mất quanh reboot #41.
  Reboot #42 (btime 11:10:19Z) NẰM TRONG gap 378,615 s (succeeded d617361b 11:09:14Z →
  HB 11:15:32Z) — KHÔNG có event requeue nào cho #42 (không có run đang chạy);
  HB 11:15:34Z đúng giờ (finished = sched − 317 s — lệch 1 s so với mẫu −316 s, xem §11).
  Gap 1.799,928 s (HB 09:45:34Z → HB 10:15:34Z): nhịp danh nghĩa HB 30 phút.
  Gap 1.579,867 s (HB 10:15:34Z → FP-17 10:41:54Z): khoảng yên trước FP.
  Gap 1.420,239 s (HB 10:45:34Z → succeeded d617361b 11:09:14Z):
  run kết thúc sau HB — KHÔNG phải outage. Gap 362,898 s (dispatch d617361b → FP-15): khoảng yên đầu cửa sổ.
  Gap 219,567 s (FP-15 → HB 08:45:34Z), 219,996 s (FP-16 → HB 09:45:34Z) và 219,777 s (FP-17 → HB 10:45:34Z): khoảng yên FP→HB.
  Gap 0,574 s (triple #41 → FP-16): FP ngay sau requeue.
- **Khe sampler của T9 KHÔNG phải OUTAGE:** T7 KHÔNG phán OUTAGE từ sampler gap của T9
  (bài học đứng ở brief T7-254/T7-255/T7-256/T7-257); T9-258 tự báo cáo sampler gap nếu có —
  đối chiếu khi T9 nộp.
- **Kiểm lại cửa sổ T7-257 (hồi tố):** đọc lại eid 14143–14178 (~11:40Z + ~11:46Z): 36 event,
  event đầu tiên ≥ 08:35:51Z vẫn là eid 14179 — KHÔNG có event xuất hiện muộn bên trong cửa sổ 256;
  SQL lag() max VẪN 1.799,922016 s @eid 14175 — KHỚP appendix257 EV256 từng số.
  Gap max cửa sổ 256 ĐẦY ĐỦ VẪN 1.799,922 s < 1.900 s — KHÔNG CÓ OUTAGE MỚI hồi tố (parent (h)-257 ĐÃ QUYẾT).
  Tổng outage GIỮ 23 (KHÔNG MỚI từ cửa sổ 257 đầy đủ; cửa sổ 256 hồi tố KHÔNG MỚI).
- **Đọc lại cửa sổ 257 lần 2 (~11:46Z, trước khi nộp cờ):** eid 14179–14213, 35 event,
  timestamp KHỚP appendix258 EV257 từng số — KHÔNG có event xuất hiện muộn; gap max VẪN
  1.799,957 s; tổng outage GIỮ 23 — xác nhận lần 2.
  (Lưu ý: lần đọc lại này cũng phát hiện reboot #43 + FP-18 chạy-trung + triple f07ed8aa — TẤT CẢ
  đều SAU cửa sổ 257 (eid ≥ 14214), không ảnh hưởng verdict OUTAGE đợt này — xem §14.)

## §7. (m) thô — #221 = 1 FINAL (parent (d)-257) + #222 THÔ cho T2-258 + #223 = 0 + #224 THÔ cho T2-259

- **(m) #221 THÔ: 46,209 / 46,261 / 46,319 ms** (làm tròn; btime NGUYÊN 1796715626 = 07:40:26Z;
  requeue eid 14166 @07:41:12.209Z / dispatched eid 14167 @07:41:12.261Z / reattached eid 14168 @07:41:12.319Z
  — run 0ba28ac4 ĐÃ FINISHED SUCCEEDED + boot #221 ĐÃ CHẾT 09:41:08Z (reboot #41) →
  **1 FINAL — PARENT ĐÃ QUYẾT ở (d)-257; T7-258 KHÔNG phán lại, chỉ ghi nhận**).
  Cửa sổ #221 ĐẦY ĐỦ [07:40:26Z, 09:41:08Z) chỉ có 1 bộ triple (2 event requeue/reattach
  eid 14166/14168 + 1 dispatched eid 14167, run 0ba28ac4) — KHÔNG có event requeue/reattach
  nào khác trong cửa sổ (query trực tiếp scheduler.events ~11:40Z) — nên (m) #221 = 1 theo số thô.
  Leg 1 46,209 ms — NHANH THỨ 2 trong 4 boot gần nhất (#222: 45,283 ms; #218: 53,755 ms; #220: 57,199 ms).
- **(m) #222 THÔ (cho T2-258): 45,283 / 45,388 / 45,451 ms** (làm tròn; btime NGUYÊN 1796722868 =
  09:41:08Z; requeue eid 14190 @09:41:53.283Z / dispatched eid 14191 @09:41:53.388Z /
  reattached eid 14192 @09:41:53.451Z — run d617361b ĐÃ FINISHED SUCCEEDED + boot #222 ĐÃ CHẾT 11:10:19Z (reboot #42) →
  FINAL-eligible; T2-258 quyết; KHỚP parent (d)-257 từng số).
  Leg 1 45,283 ms — NHANH NHẤT trong 4 boot gần nhất (#219: KHÔNG CÓ TRIPLE; #221: 46,209 ms; #218: 53,755 ms; #220: 57,199 ms).
  Cửa sổ #222 ĐẦY ĐỦ [09:41:08Z, 11:10:19Z) chỉ có 1 bộ triple (eid 14190/14191/14192, run d617361b) —
  KHÔNG có event requeue/reattach nào khác (query trực tiếp scheduler.events ~11:40Z;
  event tiếp theo là FP-16 eid 14193–14195 @09:41:54Z, không phải requeue) — nên (m) #222 RAW = 1 theo số thô.
  LƯU Ý (parent (d)-257): event 14194 @09:41:54.031Z là dispatched của run KHÁC (5e04bb4e) —
  KHÔNG phải phần của (m) #222, T2-258 đừng nhầm.
- **(m) #223 = 0 (cho T2-258): 0 sự kiện requeue/reattach trong cửa sổ ĐẦY ĐỦ [11:10:19Z, 11:42:49Z)**
  (query trực tiếp scheduler.events ~11:46Z: trong khoảng này chỉ có eid 14208–14218 — succeeded d617361b,
  HB, dispatch f07ed8aa, FP-18 — KHÔNG có requeue/reattach nào; triple đầu tiên sau đó là eid 14219/14220/14221
  @11:43:45Z, THUỘC boot #224). Boot #223 ĐÃ CHẾT 11:42:49Z (reboot #43) → FINAL-eligible;
  T2-258 quyết FINAL (= 0). T01-258 (GAP §185) ghi "(m) #223 = 0 requeue, KHÔNG ĐO ĐƯỢC theo cách này" —
  viết LÚC #223 CÒN SỐNG (survey 11:39:18Z); nay #223 ĐÃ CHẾT nên (m) #223 ĐO ĐƯỢC = 0.
  #223 sống 1.950 s (32m30s — NGẮN NHẤT trong chuỗi gần đây).
- **(m) #224 THÔ (cho T2-259): 56,510 / 56,614 / 56,662 ms** (làm tròn; btime NGUYÊN 1796730169 =
  11:42:49Z; requeue eid 14219 @11:43:45.510Z / dispatched eid 14220 @11:43:45.614Z /
  reattached eid 14221 @11:43:45.662Z — run f07ed8aa ĐANG CHẠY + boot #224 VẪN SỐNG →
  CHƯA FINAL-eligible; T2-259 quyết khi #224 chết).
  Leg 1 56,510 ms — CHẬM NHẤT trong 4 boot gần nhất có triple (#222: 45,283 ms; #221: 46,209 ms; #218: 53,755 ms).
  Cửa sổ #224 ĐẾN NAY [11:42:49Z, ...) chỉ có 1 bộ triple (eid 14219/14220/14221, run f07ed8aa) —
  KHÔNG có event requeue/reattach nào khác (query trực tiếp scheduler.events ~11:46Z).
- **LUẬT FINAL CỦA T2 (T2-251 §1 — T7 ÁP DỤNG TỪ ĐỢT 252):** một run đã finished
  KHÔNG đóng cửa sổ boot; chỉ khi boot CHẾT mới đủ điều kiện FINAL.
- **(m) #220 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-256** (triple eids 14145/14146/14147,
  legs 57,199/57,337/57,376 ms LÀM TRÒN). T7-258 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #218 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-256** (triple eids 14122/14124/14125,
  legs 53,755/53,818/53,873 ms LÀM TRÒN; (b)-256: #218 chết ~05:14:19Z theo DI CHUYỂN PHIÊN, không phải 04:42:43Z —
  (m) #218 VẪN = 1 FINAL). T7-258 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #219 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-256** (0 sự kiện requeue/reattach trong
  cửa sổ ĐẦY ĐỦ [04:42:43Z, 05:40:07Z); T7 lưu ý worker đổi + claimed viết lại không event — T2 đã kiểm, vẫn 0).
  T7-258 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #217 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-255** (triple eids 14100/14101/14102,
  legs 57,178/57,258/57,333 ms LÀM TRÒN). T7-258 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #216 = 0 FINAL — PARENT ĐÃ QUYẾT ở (d)-254** (0 sự kiện requeue/reattach trong
  cửa sổ ĐẦY ĐỦ [23:34:44Z, 01:43:34Z); boot #216 ĐÃ CHẾT 01:43:34Z nên FINAL-eligible ngay).
  T7-258 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- **(m) #215 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-254** (triple eids 14055/14056/14057,
  legs 55,879/56,035/56,149 ms LÀM TRÒN). T7-258 KHÔNG phán lại, chỉ ghi nhận quyết parent.
- Ledger requeue: 28 event (was 27 — +1 cho #222: eid 14190; #223: 0 event;
  dispatched/reattached không đếm vào ledger requeue); không có event nào cho #198, #201, #204, #207, #208,
  #210, #213, #216, #219, #223.
- **n (m):** (d)-257: n 113/131 → 114/132 (#221 = 1 FINAL — PARENT ĐÃ QUYẾT);
  **đề xuất đợt này: 114/132 → 115/134 (#222 = 1, #223 = 0 — T2-258 phán FINAL cả hai; parent quyết ở §14.2-258)**.
- Boot: #214 sống 7.331 s (2h02m11s); #215 sống 6.968 s (1h56m08s); #216 sống 7.730 s
  (2h08m50s — DÀI NHẤT trong 6 boot gần nhất); #217 sống 7.050 s (1h57m30s — chết 03:41:04Z
  theo reboot #37); #218 sống ~5.595 s THẬT (DI CHUYỂN PHIÊN — (b)-256; btime #219 04:42:43Z chỉ là
  bản ghi boot mới, không phải mốc chết thật); #219 sống 3.444 s (57m24s — NGẮN NHẤT trong chuỗi gần đây);
  #220 sống 7.219 s (2h00m19s — chết 07:40:26Z theo reboot #40);
  #221 sống 7.242 s (2h00m42s — chết 09:41:08Z theo reboot #41, parent (b)-257);
  #222 sống 5.351 s (1h29m11s — chết 11:10:19Z theo reboot #42, T01-258 báo cáo);
  #223 sống 1.950 s (32m30s — NGẮN NHẤT trong chuỗi gần đây — chết 11:42:49Z theo reboot #43, T7-258 xác minh);
  #224 uptime lúc snapshot xem đầu file appendix.
  Reboot #218→#219 lần 38 (04:42:43Z — DI CHUYỂN PHIÊN) +
  #219→#220 lần 39 (05:40:07Z) + #220→#221 lần 40 (07:40:26Z) + #221→#222 lần 41 (09:41:08Z) +
  #222→#223 lần 42 (11:10:19Z) + #223→#224 lần 43 (11:42:49Z) — KHÔNG lên kế hoạch
  (số thứ tự T10-257/T01-257/T01-258 xác nhận từ chuỗi survey; T7 chỉ xác minh btime + boot_id trực tiếp).

## §8. DR — VẪN TẮT

- deterministic-doctor enabled=false (đọc tươi ~11:40Z 08/12) — KHÔNG ĐỔI so với
  T7-237 §S5 / T7-240 / T7-241 / T7-242 / T7-243 / T7-244 / T7-245 / T7-246 /
  T7-247 / T7-248 / T7-249 / T7-250 / T7-251 / T7-252 / T7-253 / T7-254 / T7-255 / T7-256 / T7-257.
- next_run_at_utc 1796288400 (09:00:00Z 03/12 — ĐÃ QUÁ HẠN); last_run/last_success
  1796119200 (10:00:00Z 01/12); KHỚP snapshot T7-257.
- DR job_runs: 2 hàng với sched trong [1796124951, 1796729751], max sched 1796119200,
  min 1796115600 — KHÔNG có run DR mới (was 2 hàng — KHÔNG ĐỔI; max KHÔNG ĐỔI).
- round258-t56/ ĐÃ TỒN TẠI lúc T7 kiểm (~11:45Z) — T56-258 đang làm việc
  (poll0-223-meta.txt, prune-*.txt, stale258-check.txt, verify-prune-stale-258.py);
  T56-258 chưa nộp LIMITS lúc T7 nộp cờ — đối chiếu sau
  (bàn giao (q)-257: T56-258 xác nhận POSTBOOT #222 FINAL + STALE).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không CLI +
  DB chỉ đọc); cần parent/main agent bật enabled=true cho job deterministic-doctor
  qua quản lý job của scheduler.

## §9. F-218 — 41 → 42 (case #42 = d617361b, ADOPTED ở (h)-257); chuỗi 21 → 22 (parent quyết); (c2) GIỮ 11

- **Tổng trường hợp viết-lại-không-event 41 → 42** (case #42 = d617361b — PARENT ĐÃ QUYẾT
  ở (h)-257; KHÔNG có trường hợp mới đợt này — run f07ed8aa đang chạy, chưa có
  claimed-cuối; T7-259 kiểm lại khi run kết thúc).
- **d617361b là trường hợp thứ 42 (ADOPTED):** claimed-cuối 1796728104 không có event
  nào — event gần nhất: succeeded HB eid 14207 @−1.369,899 s, succeeded eid 14208
  @+50,340 s (xem §2).
- **KHÔNG ĐẾM LẠI d617361b:** parent ĐÃ QUYẾT #42 ở (h)-257; T7-258 chỉ kiểm lại độc lập
  (KHÔNG ĐỔI — xem §1/§4), không đếm thêm.
  Bài học nháp sai đợt 247 + cảnh báo (n)-252: một run không được đếm 2 lần; đối chiếu
  số F-218/(c2) với quyết (c) của đợt TRƯỚC trước khi ghi — T7-258 đối chiếu (h)-257:
  F-218 41 → 42, (c2) GIỮ 11, F-219 29–5 → 30–5.
- 42 trường hợp tích lũy (42 số parent-adopted, KHÔNG còn đề xuất chờ): 228, 229, 230,
  232, 233, 234, 235, 236, 237, 238, 239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad,
  c1d8e8b8, 917d0ef6, 4b8f96db, 7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22,
  8ca661ca = 28, 3568b51d = 29, d93170b1 = 30, 01f9f23f = 31, fa6949e4 = 32, be881850 = 33
  (parent-adopted ở 248), 22eb6192 = 34 (parent-adopted ở (c)-249), 3e98bcf4 = 35
  (parent-adopted ở (c)-250), 141d2dde = 36 (parent-adopted ở (c)-251), 572f86ef = 37
  (parent-adopted ở (c)-252), 5d8d1aaa = 38 (parent-adopted ở (c)-253), 88536d4e = 39
  (parent-adopted ở (c)-254), 31ae1aea = 40 (parent-adopted ở (l)-255), 0ba28ac4 = 41
  (parent-adopted ở (h)-256), d617361b = 42 (parent-adopted ở (h)-257) — 661f01ed KHÔNG được parent tính là trường hợp
  (xem §14 đợt 248).
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched eid 13256
  @claimed+0,066 s TỒN TẠI).
- **Chuỗi liên tiếp 21 → 22** (parent quyết ở (h)-257, tại d617361b; KHÔNG có trường hợp mới
  đợt này nên chuỗi GIỮ 22 cho đến khi có trường hợp mới).
- **(c2) GIỮ 11:** d617361b cf 50 s KHÔNG phải trường hợp (c2) (ngoài khoảng 5..9 s);
  không có trường hợp (c2) mới đợt này. 11 trường hợp (c2): c2d2b185 −8 s; 917d0ef6 −7 s;
  4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s;
  3568b51d −8 s; d93170b1 −7 s; fa6949e4 −7 s; be881850 −6 s (KHÔNG ĐỔI so với T7-257).
  KHOẢNG (c2) GIỮ 5..9 s (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự mở rộng —
  fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2); 01f9f23f sub-5 VẪN NGOÀI (c2);
  d617361b cf 50 VẪN NGOÀI (c2); 0ba28ac4 cf 12 VẪN NGOÀI (c2); 3 run backfill-revert (claimed NULL) VẪN NGOÀI (c2) — revert không
  tạo trường hợp (c2) mới).
- Run f07ed8aa chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp F-218/(c2) lúc
  này; T7-259 kiểm lại khi run kết thúc.

## §10. F-219 — 221634a3 Ở ĐÚNG BIÊN ĐÃ BỊ PRUNE; luật "≤" THẮNG; mô hình min VỠ

- 221634a3 (sched 1796124951) Ở ĐÚNG BIÊN max−604800 (1796729751 − 604.800 = 1796124951,
  CHÍNH XÁC) NHƯNG KHÔNG CÒN HÀNG job_runs (0 hàng — kiểm trực tiếp theo run_id lúc ~11:40Z) —
  ĐÃ BỊ PRUNE (kiểm lại trước khi nộp cờ: VẪN 0 hàng).
- **Luật "≤" THẮNG lần này — dàn 30–5 → 30–6 (ĐỀ XUẤT — parent quyết ở §14.2-258);
  chấm dứt chuỗi 11 lần thắng liên tiếp của luật "<"** (đợt 247 thắng với eede250a; đợt 248 thắng với 3c2d601b;
  đợt 249 thắng với 5515853a; đợt 250 thắng với cf2d626f; đợt 251 thắng với 56e6314b;
  đợt 252 thắng với c3b94057; đợt 253 thắng với 8876fe84; đợt 254 thắng với 76b53138;
  đợt 255 thắng với 2b7decfc; đợt 256 thắng với c51c499b; đợt 257 thắng với 210e4d88;
  đợt 258 "≤" thắng với 221634a3 — lần "≤" thắng đầu tiên kể từ đợt 246, khi mô hình VỠ).
- **Mô hình "min = max − 604.800" VỠ đợt này** (span thật 594.000 s — min thật 7fd9227a
  1796135751 = max − 594.000, thiếu 10.800 s = đúng 1 slot 3h; đợt đầu tiên VỠ kể từ đợt 246).
- 210e4d88 RỜI KHỎI cửa sổ (sched 1796114151 < min mới) VÀ ĐÃ BỊ PRUNE (0 hàng — đọc trực tiếp
  ~11:40Z; T1-258 KHỚP); KHÔNG phải test F-219 đợt này (test đợt này là 221634a3 ở đúng
  biên MỚI).
- **Ghi chú cơ chế (để T1/parent quyết — T7 KHÔNG suy diễn):** tuổi wall-clock KHÔNG giải thích
  được cả hai trường hợp — 210e4d88 ở đợt 257: tuổi ~605.049 s (> 604.800) lúc T7-257 đọc ~08:40Z
  NHƯNG VẪN CÓ HÀNG; 221634a3 ở đợt 258: tuổi ~605.169 s (> 604.800) lúc T7-258 đọc ~11:42Z
  VÀ ĐÃ BỊ PRUNE. Cả hai đều vượt 604.800 s một ít, một giữ một mất — prune có thể chạy theo đợt
  (batch/lag) hoặc theo max-sched với "≤". Cần thêm điểm dữ liệu ở đợt 259 (test 7fd9227a ở biên
  mới 1796135751). T7 chỉ ghi nhận kết quả test, không kết luận cơ chế.
- Thống kê: vcut_runs 55 hàng [1796135751, 1796729751] (was 56 [1796114151, 1796718951];
  −1 ra (210e4d88) − 1 bị prune ở biên (221634a3) + 1 vào (f07ed8aa), net −1; d617361b cập nhật
  finished/claimed/started; 3 run backfill-revert claimed VẪN NULL);
  heartbeat_runs 224 hàng (was 224; +6 mới − 6 rời khỏi cửa sổ, net 0 — xem §11;
  min 1796127650, max 1796728850 trong cửa sổ 258; slot 1796125850 (11:50:50Z 01/12) VẮNG —
  chưa rõ chạy-trượt hay prune sớm, xem §11);
  dr_runs 2 hàng [1796115600, 1796119200] (was 2; KHÔNG ĐỔI, max KHÔNG ĐỔI);
  scheduler.events 1.302 hàng, min_eid 12.912 (was 12.887, +25), max_eid 14.213 (was 14.189, +24);
  net −1 = −25 prune đầu thấp + 24 mới (đọc tươi ~11:40Z — gồm 35 event cửa sổ 257 đầy đủ, eid 14179–14213);
  terminal_signals 33 hàng (was 32; +1 mới = signal d617361b @1796728154, −0 prune, net +1;
  max ts 1796728154).
  **ĐỌC LẠI sau reboot #43 (~11:46Z):** scheduler.events max_eid 14.224 (+11 mới: FP-18 ×2 run,
  triple f07ed8aa, HB 11:45:34Z); terminal_signals VẪN 33 (f07ed8aa chưa có signal — đang chạy).

## §11. Slot-lành — cửa sổ 257 ĐẦY ĐỦ: HB 6/6 đúng giờ / DR 0/3 / FP 3/3 — KHÔNG LÀNH

- **HB cửa sổ 257 ĐẦY ĐỦ: 6 run — 6/6 đúng giờ** (5 run finished = sched − 316 s;
  1 run finished = sched − 317 s — xem dưới; 0 trễ + 0 mất: slot 08:50:50Z edda91ec, 09:20:50Z 3629e038,
  09:50:50Z e58580e3, 10:20:50Z aa8ae34a, 10:50:50Z 1c41a881, 11:20:50Z 32cc80b8).
- **HB slot 11:20:50Z (32cc80b8): finished 1796728533 = sched − 317 s** (LỆCH 1 s so với mẫu −316 s
  của 5 slot kia; event succeeded @1796728533.027Z — ghi nhận, không ảnh hưởng verdict đúng-giờ).
- **DR cửa sổ 257 ĐẦY ĐỦ: 0/3 slot** (09:00/10:00/11:00Z) — chết (DR VẪN TẮT;
  job_runs DR trong cửa sổ = 0 hàng).
- **FP cửa sổ 257 ĐẦY ĐỦ: 3 slot — 3/3 slot có run** (feed-pulse-15/16/17;
  finished = sched cho cả 3; KHÔNG chạy-trung đợt này — mỗi slot chỉ 1 run) + 0 mất.
  FP-16 dispatch +0,03 s ngay sau triple requeue #41 (09:41:53Z) — hồi sinh kịp slot FP.
- **Cửa sổ 257 ĐẦY ĐỦ KHÔNG LÀNH** (HB 6/6 + FP 3/3 + DR 0/3 — DR chết;
  tiền lệ đợt 233/246/248/249/250/251/252/253/254/255/256/257: cùng hồ sơ HB 6/6 + DR 0/3 + FP 3/3, cùng
  KHÔNG LÀNH) — **chuỗi slot-lành 0 → 0 (GIỮ 0)**.
- Lũy kế HB 1.017 → 1.023 (6 run mới trong cửa sổ, cả 6 đúng giờ); DR 482 → 482 (GIỮ — 0 run).
- HB 7 ngày 224 → 224: chuyển +6 mới (6 run HB cửa sổ 257) − 6 rời khỏi cửa sổ
  (6 slot HB có sched trong [1796114151, 1796124951) — 1796115050/1796116850/1796118650/1796120450/
  1796122250/1796124050, suy từ lưới 30 phút; min mới 1796127650, max 1796728850).
  Slot 1796125850 (11:50:50Z 01/12) VẮNG trong DB (min 1796127650, không phải 1796125850) —
  chưa rõ chạy-trượt hay prune sớm; mẫu HB đầu cửa sổ có nhiều khoảng 3h
  (vd 1796134850 → 1796145650) nên chạy-trượt là khả thi; T1 đối chiếu.

## §12. Boot #224 (xác minh trực tiếp trên đĩa) + #223 (1.950 s) + #222 (5.351 s) + #41/#42/#43

- **Boot #224: btime 1796730169 = 11:42:49Z 08/12, boot_id
  `246141d5-b95c-43b6-84c9-afc1d1fd7c54`** (xác minh trực tiếp: /proc/sys/kernel/random/boot_id +
  /proc/stat btime lúc ~11:46Z; journalctl --list-boots idx 0 = 246141d5, first entry 11:43:07Z;
  T01-259/T56-259 sẽ xác minh độc lập).
  boot_id 246141d5 ỔN ĐỊNH từ ~11:46Z đến lúc T7-258 nộp cờ — KHÔNG có reboot nào sau #43.
- **Boot #223: btime 1796728219 = 11:10:19Z 08/12, boot_id
  `01d82b30-8cbf-4717-8637-dcf1f78bb85f`** (T7-258 kiểm trực tiếp lúc #223 còn sống ~11:39Z +
  brief T7-258 KHỚP); **#223 ĐÃ CHẾT 11:42:49Z** (reboot #43);
  sống 1.950 s (32m30s — NGẮN NHẤT trong chuỗi gần đây).
- T7-258 bắt đầu trên boot #223 (11:39Z) và SỐNG QUA reboot #43 (11:42:49Z) sang #224 —
  KHÁC T7-257 (bắt đầu trên #221, không sống qua reboot); T7 kiểm lại trên #224 lúc ~11:46Z.
- **Boot #222: btime 1796722868 = 09:41:08Z 08/12, boot_id
  `3cd0cb61-0e3c-49c0-b450-638e5da2077b`** (parent (b)-257 xác minh trực tiếp + T01-258 báo cáo —
  T7 trích quyết parent, không tự kiểm được boot đã chết); **#222 ĐÃ CHẾT 11:10:19Z** (reboot #42);
  sống 5.351 s (1h29m11s — parent (b)-257 + T01-258 (GAP §185) KHỚP T7).
- **Boot #221: btime 1796715626 = 07:40:26Z 08/12, boot_id
  `f881ee35-0a9c-43a0-89a6-27e500ad62c3`** (T7-257 kiểm trực tiếp + parent (b)-257 xác minh
  độc lập — KHỚP T7); **#221 ĐÃ CHẾT 09:41:08Z** (reboot #41);
  sống 7.242 s (2h00m42s — parent (b)-257).
- **REBOOT #41 (#221→#222, 09:41:08Z) — ĐÃ XÁC MINH, không tranh cãi (parent (b)-257).**
  Bằng chứng reboot THẬT (không phải di chuyển phiên như #38): triple requeue @09:41:53Z cho run d617361b
  (T2 kiểm trực tiếp 09:42:24Z: uptime -s = 09:41:08Z, boot_id MỚI, journal chỉ còn idx 0 = #222) —
  KHỚP T4/P2/T8/T56B từng số. Journal #221 ĐÃ MẤT. #41 giết: attempt đang chạy của P1/P2/P4/T8/T9
  (đã chạy lại trên #222); toàn bộ /tmp (lần 3); 5 daemon T9-257 đợt 1; watcher-257 pid 103311; driver O8 #221.
- **REBOOT #42 (#222→#223, 11:10:19Z) — T01-258 BÁO CÁO (KHÔNG phải quyết của parent;
  parent CHƯA phán — §14.2-257 của parent KHÔNG nhắc tới #42; T7-258 GHI NHẬN báo cáo T01-258).**
  Bằng chứng reboot THẬT (GAP §185): TẤT CẢ tiến trình #222 đều chết — 5 daemon T9 lần 2,
  watcher-257 pid 103311, watcher-257b pid 15967; KHÔNG process nào sống trước 11:10:40Z
  (process cổ nhất là PID 1 systemd, start 11:10:40Z); /tmp bị WIPE hoàn toàn lần 4
  (không file nào cũ hơn 11:10:19Z); journal chỉ còn idx 0 = #223 (journal #222 ĐÃ MẤT);
  wtmp begins 11:10:41Z. KHÔNG có triple requeue cho run nào quanh 11:10:19Z — GIẢI THÍCH ĐƯỢC:
  run d617361b đã SUCCEEDED 11:09:14Z (65 s TRƯỚC reboot), run kế tiếp lên lịch 11:35:51Z —
  KHÔNG run nào đang chạy lúc 11:10:19Z nên scheduler không có gì để requeue (tiền lệ boot #112).
  #42 giết: /tmp lần 4; watcher-257b pid 15967 CHẾT theo #42 — T56-258 spawn watcher-258 mới
  (không còn gì để tiếp quản — bàn giao (q)-257 đã lỗi thời ở điểm này).
- **REBOOT #43 (#223→#224, 11:42:49Z) — T7-258 XÁC MINH TRỰC TIẾP Ở LẦN ĐỌC LẠI
  (KHÔNG phải quyết của parent; parent CHƯA phán — T7-258 xác minh đầu tiên trong đợt 258).**
  Bằng chứng: btime mới 1796730169 + boot_id mới 246141d5-… kiểm trực tiếp trên đĩa lúc ~11:46Z;
  journalctl --list-boots idx 0 = 246141d5, first entry 11:43:07Z; triple requeue f07ed8aa
  @11:43:45Z (btime + 56 s) — scheduler hồi sinh; HB 11:50:50Z đúng giờ (event @11:45:34Z,
  finished = sched − 316 s). #43 giết: /tmp lần 5 (theo reboot; P2/T9-258 đối chiếu mất log);
  run f07ed8aa bị requeue (started viết-lại, xem §3/§14). #223 sống 1.950 s — NGẮN NHẤT
  trong chuỗi gần đây (trước đó #219 3.444 s).
- **DI CHUYỂN PHIÊN #38 (parent (b)-256 ĐÃ QUYẾT — CẢ HAI CÓ THỂ ĐÚNG):** #218 KHÔNG chết 04:42:43Z —
  host #218 chạy mồ côi tới ~05:14:19Z, sống thật ~5.595 s; bằng chứng: 4 daemon + run 31ae1aea
  SUCCEEDED 04:59:51Z không requeue/reattach + không triple sau btime #219; parent kiểm muse.db:
  run 31ae1aea CHỈ CÓ 4 event (dispatch 02:35:51Z + triple 03:41:57Z cho #218) — KHÔNG có requeue
  nào sau 04:42:43Z dù run còn chạy tới 04:59:51Z; nếu #218 chết thật lúc 04:42:43Z thì scheduler
  phải requeue run đang chạy. Hệ quả: (m) #218 = 1 FINAL; mọi timestamp #218 trong LIMITS-255 là giờ thật;
  (m) #219 = 0 FINAL; pin #218 phân tích theo mốc chết ~05:14:19Z; chuỗi reboot VẪN ĐẾM #38
  (có bản ghi boot mới #219 btime 04:42:43Z; #218 sống mồ côi là chồng lấn, tiền lệ đợt 210).
  Số boot #219/#220/#221/#222/#223/#224 KHÔNG tranh cãi; chỉ tranh cãi #218 CHẾT lúc nào — parent đã phán.
  T7-258 GHI NHẬN quyết parent, KHÔNG tranh luận lại; T7-256 ghi "#218 chết 04:42:43Z, sống 3.699 s"
  là SAI VỀ MỐC CHẾT theo parent (b)-256 (bản ghi boot #219 btime 1796704963 = 04:42:43Z vẫn đúng).
  #41/#42/#43 đều là reboot THẬT (có triple requeue hoặc bằng chứng process/tmp/journal đầy đủ) —
  KHÔNG phải di chuyển phiên; parent (b)-257 đã xác minh #41, T01-258 báo cáo #42, T7-258 xác minh #43.
- **Boot #220: btime 1796708407 = 05:40:07Z 08/12, boot_id
  `c913aebb-8dce-4d0b-bde0-46f61e0e716d`** (T7-256 kiểm trực tiếp + parent (c)-256 xác minh độc lập
  — KHỚP T7); **#220 ĐÃ CHẾT 07:40:26Z** (reboot #40);
  sống 7.219 s (2h00m19s — parent (n)(8)-256 đính chính số 7.208 s của T4).
- **Boot #219: btime 1796704963 = 04:42:43Z 08/12, boot_id
  `99a7080d-69c9-4479-a00a-acd8c616f5c8`** (T7-256 kiểm trực tiếp + T01-256 survey 12/12 — KHỚP T7);
  sống 3.444 s (57m24s — NGẮN NHẤT trong chuỗi gần đây, trước khi #223 phá kỷ lục với 1.950 s); chết 05:40:07Z theo reboot #39.
- **Boot #218: btime 1796701264 = 03:41:04Z 08/12, boot_id
  `2cea4bb9-d461-4ba9-be92-71c71f847e85`** (T7-255 kiểm trực tiếp + parent xác minh 03:47Z +
  T01-256 xác minh chuỗi btime — KHỚP T7); sống ~5.595 s THẬT (DI CHUYỂN PHIÊN — (b)-256);
  chết ~05:14:19Z (mồ côi).
- **Boot #217: btime 1796694214 = 01:43:34Z 08/12, boot_id
  `379e674f-5ecc-4db4-8977-46935999bfcd`** (T7-255 kiểm trực tiếp + T01-255 xác minh
  độc lập survey 12/12 — KHỚP T7); sống 7.050 s (1h57m30s); chết 03:41:04Z theo reboot #37.
- **Boot #216: btime 1796686484 = 23:34:44Z 07/12, boot_id
  `0253524d-e2a3-45bd-ae99-398d9197a91c`** (T7-254 kiểm trực tiếp + T01-254 xác minh
  độc lập); sống 7.730 s (2h08m50s — DÀI NHẤT trong 6 boot gần nhất); chết 01:43:34Z theo reboot #36.
- **Boot #215: btime 1796679516 = 21:38:36Z 07/12, boot_id
  `7a958744-835d-497b-a56e-135c2112a270`** (parent (g)-253 kiểm trực tiếp /proc/stat + boot_id lúc đóng;
  T01-254 xác minh độc lập từ bằng chứng đóng băng — KHỚP T7); sống 6.968 s (1h56m08s); chết 23:34:44Z theo reboot #35.
- **Boot #214: btime 1796672185 = 19:36:25Z 07/12, boot_id
  `25a8b073-315b-4b10-996a-8095fa5e5885`** (T7-253 kiểm trực tiếp + T01-253 xác minh
  độc lập); sống 7.331 s (2h02m11s); chết 21:38:36Z theo reboot #34.
- #211 sống 7.250 s; #212 sống 7.107 s (1h58m27s); #213 sống 7.318 s (2h01m58s);
  #214 sống 7.331 s (2h02m11s); #215 sống 6.968 s (1h56m08s);
  #216 sống 7.730 s (2h08m50s — DÀI NHẤT trong 6 boot gần nhất); #217 sống 7.050 s (1h57m30s);
  #218 sống ~5.595 s THẬT (DI CHUYỂN PHIÊN — (b)-256); #219 sống 3.444 s (57m24s);
  #220 sống 7.219 s (2h00m19s); #221 sống 7.242 s (2h00m42s); #222 sống 5.351 s (1h29m11s);
  #223 sống 1.950 s (32m30s — NGẮN NHẤT trong chuỗi gần đây);
  #224 uptime lúc snapshot xem đầu file appendix.
  Reboot #218→#219 lần 38 (04:42:43Z — DI CHUYỂN PHIÊN) +
  #219→#220 lần 39 (05:40:07Z) + #220→#221 lần 40 (07:40:26Z) + #221→#222 lần 41 (09:41:08Z) +
  #222→#223 lần 42 (11:10:19Z) + #223→#224 lần 43 (11:42:49Z) — KHÔNG lên kế hoạch
  (số thứ tự T10-257/T01-257/T01-258 xác nhận).
- KHÔNG có reboot nào sau #43 tính đến lúc T7-258 nộp cờ (boot_id 246141d5 ổn định
  từ ~11:46Z đến lúc nộp cờ; T7 kiểm lại trước khi nộp — xem §14).

## §13. Nguồn + provenance (agg-257 BẢN PARENT + GAP §185 + T1-258 + cảnh báo điền sẵn)

- **agg-257 BẢN PARENT (KHÔNG PHẢI bản T10): 95.228 B / `5c22c701`, 938 dòng,
  §14.2 đầy 17 bullet (a)–(q), ĐỢT SẠCH #38, tổng điền sẵn GIỮ 41, (q) parent-257 = 49**
  — T7 xác minh md5/size/dòng trực tiếp lúc đọc; parent đóng 18:19 +07 08/12 (11:19Z);
  r257 = 15/34/34/33; 111–257 = 1.615/4.941/4.409/4.192; 204–257 = 678/3.013/2.829/2.785;
  1–257 = 2.263/10.811/7.175/7.175.
  agg-257 §14.1: r257 = 15/34/34/33 (14 batch luồng + closing) — khớp 14 spawn
  đầu của worker c95fa4ea; spawn muộn #15 (a9ac1d1b @09:46:17Z) là closer T10-257 (khả năng cao) —
  T10-258 đối chiếu (xem §2).
- **T7 KHÔNG trích bất kỳ khẳng định nào về "parent" trong file khác** — §14.2-257
  là bản parent THẬT (xác minh md5/size trực tiếp); mọi quyết (a)–(q) thuộc parent
  ở §14.2-258, T7 chỉ đề xuất (c)/(d)/(g)/(p)/(q) theo đúng phạm vi.
- result_summary của run d617361b mô tả đúng trạng thái T10 của đợt 257 (xem §2) — KHÔNG SAI
  so với trạng thái T10, NGOẠI TRỪ lỗi đếm "13 thread" mà parent đã đính chính ở (p)(1)-257 —
  T7 chỉ dùng làm corroboration, KHÔNG dùng làm nguồn số; khác summary của 88536d4e ở đợt 254 (4 điểm sai so với quyết parent).
  Summary KHÔNG ghi sai danh số reboot lần này (không nhắc số reboot — khác summary của 0ba28ac4 ở đợt 256,
  ghi sai danh số #39/#40 lệch 1).
- **GAP §185 (đợt 257) — T01-258 append 11:42Z, GAP 2.149.814 B / `9a606af9` (3.418 dòng, tới §185
  — khớp agg-257 parent; §185 trích §14.2-257 bản parent THẬT; KHÔNG có dấu hiệu lật).**
  §185 ghi thêm 2 mục T01-258 BÁO CÁO (KHÔNG phải quyết parent): Reboot #42 (#222 sống 5.351 s;
  KHÔNG có triple requeue cho #42 — GIẢI THÍCH ĐƯỢC, tiền lệ boot #112) + Survey #223 12/12
  (đề xuất marker 147 → 148 — parent quyết ở §14.2-258) — KHỚP T7 từng số
  (#222 sống 5.351 s; 0 requeue cho #42; (m) #222 RAW = 1; (m) #223 = 0 requeue —
  T01 viết lúc #223 còn sống nên ghi "KHÔNG ĐO ĐƯỢC"; nay #223 ĐÃ CHẾT 11:42:49Z → (m) #223 = 0 FINAL-eligible, xem §7).
  GAP §177 nhiễm (trích §14.2-249 bản giả) vẫn ghi nhận — không viết lại.
  GAP ĐỔI trong lúc T7 làm việc (hợp lệ): 2.120.167 B / `081404e9` (§184, lúc T7 bắt đầu ~11:39Z) →
  2.149.814 B / `9a606af9` (§185, T01-258 append 11:42Z — trích §14.2-257 bản parent THẬT).
- **T01-258 ĐÃ nộp LIMITS lúc T7 kiểm** (GAP §185 là bằng chứng; T01-258 survey #223 12/12 + báo cáo #42 —
  đối chiếu đầy đủ đợi T01-258 nộp LIMITS file (T7 chưa thấy file lúc nộp cờ — T10-258 đối chiếu).
- **T1-258 ĐÃ nộp LIMITS ~11:40Z (10.700 B / `aa8795c7`):** revert VẪN ĐỨNG — cả 3 run vẫn NULL
  claimed ở lần đọc #7; phantom 20; run 268 VẪN KHÔNG CÓ HÀNG; claimed = finished 0 hàng;
  sub-60 27 run / 286 — KHỚP T7 từng số.
  **T1-258 KHÔNG CÓ ĐIỂM NÀO SAI** (lần đầu tiên kể từ 256 không có đính chính T1 — xem §1).
  T1-258 cũng ghi nhận: 7 run ngoài vcut-build-loop (5 heartbeat + 2 feed-pulse) có claimed NULL
  nhưng started = finished — claimed-NULL cũng xảy ra ở run có started, không chỉ phantom —
  KHỚP quan sát của T7 (HB/FP runs không có claimed).
- **T2-257 LIMITS:** (m) #221 = 1 FINAL / #222 RAW = 1 (legs 45,283/45,388/45,451 ms) — parent (d)-257 CHẤP NHẬN;
  T7-258 lấy neo (m) từ quyết parent (d)-257.
  T2-258 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T2-258 nộp
  (bàn giao (q)-257: T2-258 phán (m) #222 FINAL + ENOSPC #222 + Replay #222; T7-258 bàn giao thêm: (m) #223 = 0 FINAL-eligible).
- **T56-257 LIMITS:** POSTBOOT #221 PASS FINAL / #222 PASS đề xuất (CHƯA FINAL); STALE 21 → 22 — parent (g)-257 QUYẾT.
  T56-258 ĐANG LÀM VIỆC (round258-t56/ có file, chưa nộp LIMITS) — đối chiếu đầy đủ đợi T56-258 nộp
  (bàn giao (q)-257: T56-258 xác nhận POSTBOOT #222 FINAL + STALE; T7-258 bàn giao thêm: POSTBOOT #223
  FINAL-eligible (chết 11:42:49Z), watcher-257b pid 15967 ĐÃ CHẾT theo #42 — T56-258 spawn watcher-258 mới).
- **T5-257 LIMITS:** pin #221 = KHÔNG GHIM; Replay #220/#221 FULL FINAL — parent (f)-257 QUYET; E-247 GIỮ 11.
  T5-258 CHƯA nộp LIMITS lúc T7 nộp cờ — đối chiếu đầy đủ đợi T5-258 nộp
  (bàn giao (q)-257: T5-258 phán Replay #222 FULL + (m) #222).
- **T7 KHÔNG ĐỤNG tới thư mục round257-parent-close-REAL/ (của parent) hay round257-parent-close/ (của worker);**
  KHÔNG viết aggregate-257, KHÔNG viết §14.2-257, KHÔNG viết §14.2-258, KHÔNG sửa MEMORY.md /
  HEARTBEAT.md, KHÔNG tự xưng parent.
- Bàn giao (m)-257 → đợt 258 (GAP §185 + agg-257 parent): (m) #221 = 1 FINAL — PARENT ĐÃ QUYẾT ở (d)-257
  (không bàn giao lại); CA #89 → T7-258 KIỂM LẠI (run d617361b đã finished lúc kiểm — parent ĐÃ PHÁN KHÔNG TÍNH, T7 chỉ kiểm lại);
  POSTBOOT #221 PASS FINAL — PARENT ĐÃ QUYẾT ở (g)-257; POSTBOOT #222 CHƯA FINAL → T56-258 xác nhận;
  survey #223 → T01-258 (đã báo cáo 12/12, đề xuất marker 147 → 148); backfill claimed 3 run → T1-258/parent
  quyết cơ chế (nay có thêm bằng chứng VẪN REVERT lần đọc #7 — xem §5/§14).
- **Ổn định nền (kiểm trực tiếp trên đĩa):** aggregate-257 ỔN ĐỊNH ở trạng thái parent:
  95.228 B / `5c22c701`, 938 dòng (§14.2 đầy (a)–(q) — khớp brief T7-258; T7 xác minh md5
  trực tiếp; T7 KHÔNG viết vào file này). aggregate-256 ỔN ĐỊNH SAU KHI ĐÓNG:
  102.606 B / `730ab427` (bản parent — khớp (o)-256 + GAP §184).

## §14. Sự kiện ngoại lệ — đổi worker MUỘN + mẫu mới sau reboot #43 + FP-18 chạy-trung + đính chính sched brief + gate chờ D1

- **ĐỔI WORKER MUỘN (d617361b sau reboot #41):** worker c95fa4ea → e7936734 xảy ra 1796728104
  (11:08:24Z) — 2h26m SAU triple eid 14190–14192 @09:41:53Z; KHÁC 0ba28ac4 sau reboot #40
  (đổi worker NGAY tại triple 07:41:12Z) và KHÁC 31ae1aea sau reboot #38 (đổi worker + viết lại claimed + KHÔNG event).
  Lúc 11:08:24Z KHÔNG có event nào (gần nhất: HB succeeded eid 14207 @10:45:34Z, succeeded run eid 14208
  @11:09:14Z) — đổi worker + viết claimed-cuối KHÔNG có event (đúng định nghĩa F-218 case #42).
  F-218 case #42 chỉ tính PHẦN claimed-cuối không event (1796728104 — KHÔNG có event nào ±1 s) —
  triple 09:41:53Z không phải event của claimed-cuối. T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **created_at CỦA WORKER SAU ĐỔI = claimed-cuối CHÍNH XÁC — MẪU LẦN 14, KHỚP:**
  e7936734 created_at = 1796728104, claimed-cuối d617361b = 1796728104 (trước đó 13 lần: 12 lần KHỚP
  CHÍNH XÁC + 1 lần LỆCH 1 s (5dddbee5 = 1796718285 vs claimed-cuối 0ba28ac4 = 1796718284 — xem §2)).
  c95fa4ea updated_at = 1796728104 (= created_at của e7936734) — bàn giao worker xảy ra 1796728104,
  cùng lúc viết claimed-cuối. T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1 quyết.
- **MẪU MỚI SAU REBOOT #43 (f07ed8aa):** started viết-lại (1796729751 → 1796730225) + gen đổi
  (f9da162b → 93e175f1, boot #224) NHƯNG worker KHÔNG đổi (f76b9468, hist NULL) + claimed KHÔNG viết-lại
  (VẪN 1796729752 = sched + 1 s). KHÁC cả 2 mẫu trước: 0ba28ac4 sau #40 (đổi worker + viết claimed +
  viết started + đổi gen) và d617361b sau #41 (đổi worker MUỘN + viết claimed + viết started + đổi gen).
  Đây là lần ĐẦU TIÊN (trong chuỗi T7 quan sát từ đợt 230) một run bị requeue sau reboot mà worker KHÔNG đổi
  và claimed KHÔNG bị viết-lại. T7 ghi nhận như quan sát, không suy diễn cơ chế — parent/T1/T2 quyết.
  Hệ quả cho F-218: f07ed8aa chưa có claimed-cuối (đang chạy) — KHÔNG phải trường hợp lúc này;
  T7-259 kiểm lại khi run kết thúc (claimed-cuối có thể bị viết-lại lúc finish, như 2 run trước).
- **FP-18 CHẠY-TRUNG (cho T7-259/T9-258 — XẢY RA SAU CỬA SỔ 257, không ảnh hưởng verdict OUTAGE đợt này):**
  2 run job feed-pulse-18 — c6d79a4a (sched 1796730114, started 1796730114, finished 1796730114, succeeded)
  + ddbc7fe6 (sched 1796730115, started 1796730115, finished 1796730115, succeeded); dispatched eid 14215
  @11:41:54.328Z + eid 14217 @11:41:55.219Z (cách 0,891 s); cả hai claimed NULL; sched lệch +1 s.
  KHÁC đợt 257 (FP KHÔNG chạy-trung — mỗi slot chỉ 1 run). Đây là cửa sổ 258 (cho T7-259) —
  T7-258 chỉ ghi nhận, không phán OUTAGE từ FP. T9-258 đối chiếu sampler gap nếu có.
- **ĐÍNH CHÍNH BRIEF T7-258 (sched CA #90):** brief ghi sched = 1796727351 — SAI
  (1796727351 = 10:55:51Z; KHÔNG có run nào ở sched đó). Run thật f07ed8aa, sched 1796729751 = 11:35:51Z
  (lệch +2.400 s so với số brief — có lẽ nhầm chữ số "73" ↔ "97"). T7 dùng số thật từ DB
  (query IN + query sched ≥ 1796718951 + dispatch eid 14213 @1796729751.098 + worker f76b9468 created_at 1796729752).
  Các neo khác của brief đều ĐÚNG (agg-257 parent, boot #223, CA #89, OUTAGE #23 — xem §1).
- **BACKFILL CLAIMED VẪN REVERT — BẰNG CHỨNG ĐẦY ĐỦ (để parent/T1 quyết cơ chế):**
  (1) T7-252 đọc 17:44Z: claimed 3 run = NULL;
  (2) T7-253 đọc 20:39Z: claimed = finished (cf 0) — parent (c)-253 ADOPTED
  phantom 21 → 18, sub-60 24 → 28;
  (3) T7-254 đọc 23:44Z: claimed = NULL TRỞ LẠI (finished/started KHÔNG ĐỔI);
  (4) T7-255 đọc ~02:40Z: claimed = VẪN NULL;
  (5) T7-256 đọc ~05:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) + T1-256 đọc #5 05:40Z KHỚP;
  (6) T7-257 đọc ~08:41Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-257 đọc #6 08:40Z KHỚP T7 từng số);
  (7) T7-258 đọc ~11:40Z: claimed = VẪN NULL (finished/started KHÔNG ĐỔI) — KHÔNG có backfill lại
  (T1-258 đọc #7 11:40Z KHỚP T7 từng số).
  Khoảng revert: 20:39Z–23:44Z 07/12. Không có event nào ghi lại việc điền/revert claimed
  (chỉ 3 succeeded gốc eid 13033/13061/13080). claimed = finished: 0 hàng trong toàn bảng.
  T7 KHÔNG suy diễn cơ chế, KHÔNG đổi verdict CA nào — parent/T1 quyết.
- **DI CHUYỂN PHIÊN #38 (parent (b)-256):** T7-256 ghi "#218 chết 04:42:43Z, sống 3.699 s" —
  SAI VỀ MỐC CHẾT theo parent (b)-256 (#218 sống thật ~5.595 s tới ~05:14:19Z); bản ghi boot #219
  btime 1796704963 = 04:42:43Z VẪN ĐÚNG; chuỗi reboot VẪN ĐẾM #38; (m) #218 VẪN = 1 FINAL.
  T7-258 ghi nhận quyết parent, không tranh luận lại — parent phán (b)-256 là chuẩn cho đợt 257 trở đi;
  parent (b)-257 xác nhận #41 là reboot THẬT (không phải di chuyển phiên).
- **COMPACTION PURGE VẪN CHẠY (tiền lệ (p)(13)-257):** scheduler.events min_eid 12.887 → 12.912
  (+25 prune đầu thấp) giữa lần đọc của T7-257 (~09:20Z) và T7-258 (~11:40Z); exec-log/mailbox giảm —
  chỉ ảnh hưởng số đếm, không ảnh hưởng cấu trúc witness/gap (event eid 14179–14213 liên tục,
  không hole mới trong cửa sổ 257).
- **DOC GIO BANG LENH date:** sched f07ed8aa 1796729751 = 11:35:51Z; claimed d617361b 1796728104 = 11:08:24Z;
  finished 1796728154 = 11:09:14Z; triple d617361b sau #41 1796722913 = 09:41:53Z; btime #222 1796722868 = 09:41:08Z;
  btime #223 1796728219 = 11:10:19Z; btime #224 1796730169 = 11:42:49Z; triple f07ed8aa sau #43 1796730225 = 11:43:45Z
  (date -u -d @<epoch> kiểm trực tiếp). Mọi mốc giờ trong LIMITS này đều qua date -u -d @<epoch>, không tính nhẩm
  (bài học đợt 246/247/248/249/250/251/252/253/254/255/256/257).
- **GHI CHU DEM sub-60:** W257 26 run / 236; W258 27 run / 286 (+1 run: d617361b cf 50 finish sau lần đọc T7-257;
  tổng +50; KHỚP T1-258 cộng tay 27 số hạng + python3). Tổng cf 8.040 → 5.052 (−3.038 (210e4d88 rời cửa sổ)
  + 50 (d617361b) + 0). Chuỗi A 8 → 7 (GIỮ thành phần trừ 210e4d88).
- **GHI CHU DEM HB 7 NGAY:** HB 7 ngày 224 → 224 (net 0): +6 mới (6 run HB cửa sổ 257) − 6 rời khỏi cửa sổ
  (6 slot HB có sched trong [1796114151, 1796124951) — 1796115050/1796116850/1796118650/1796120450/1796122250/
  1796124050, suy từ lưới 30 phút; min mới 1796127650, max 1796728850). Slot 1796125850 VẮNG (xem §11) —
  chưa rõ chạy-trượt hay prune sớm.
- **GATE + NỘP CỜ (xem §1):** các lần kiểm gate của T7 (10 marker): ~11:39Z SẠCH (lúc bắt đầu + đọc DB +
  viết appendix); ~11:44Z SẠCH; ~11:46:04Z SẠCH (lần đọc lại); DECODE-MEASURING (goal hidden) XUẤT HIỆN
  giữa 11:46:04Z và 11:47:15Z (0 B, mtime 11:46Z — cửa S1 của P3-258 mở) — T7 DỪNG GHI vào repo-1 ngay,
  CHỜ marker hết (D1) rồi mới viết LIMITS + .done + paths file vào repo-1 và nộp cờ.
  T7 nộp cờ lúc ~12:22Z (marker DECODE hết 12:21:05Z; đọc lại lần cuối ~12:21Z: f07ed8aa VẪN running,
  boot #224 ổn định, KHÔNG có reboot #44, KHÔNG có event mới trong cửa sổ 257).
  0 lần ghi vào repo-1 trong S1/D1.
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
