# PHASE9 ROUND 245 — T7 LIMITS (CA / OUTAGE / (m)-thô / DR-theo-dõi)

Đợt 245 — đợt thứ 53 thực chạy theo hướng mới (mở lượt cron 00:35:51 +07 07/12/2026,
run 661f01ed, trên boot #201 sau reboot #200→#201 lúc 15:42:55Z 06/12, ~1h53m trước khi đợt mở).
Boot hiện tại #201 (btime 1796571775 = 15:42:55Z 06/12, boot_id `70780d92-…` — T7 xác minh
trực tiếp từ /proc/stat + /proc/sys/kernel/random/boot_id; uptime 8.040 s lúc snapshot 17:56:55Z).
Nguồn: muse.db đọc tươi 17:41Z – 17:57Z 06/12/2026 (job_runs / events / jobs / terminal_signals /
subagent_spawns).
Phương pháp kế thừa appendix244.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round245-t7/appendix245.py`
(185 check, 0 FAIL) + `appendix245.txt`.

## §1. Verdict — CA #76 TÍNH (TIMEOUT, cf 188 s, KHÔNG NHẠY); 3568b51d KHÔNG TÍNH (NHẠY, không chiếm số CA); CA #77 CHƯA PHÁN; OUTAGE KHÔNG CÓ MỚI

- **CA #76 TÍNH (đề xuất — T7-245).** Run 8ca661ca TIMEOUT, cf-cuối
  **188 s ≥ 60** (finished 1796568050 = 14:40:50Z, 299 s SAU budget-end 14:35:51Z;
  claimed-cuối 1796567862). **KHÔNG NHẠY** — không viết-lại thì
  cf = 11.099 s (dispatch) / 10.277 s (requeue #199) / 3.544 s (requeue #200) — cả bốn
  ≥ 60 (TÍNH); verdict KHÔNG đổi chiều theo viết-lại. Chuỗi verdict nhạy
  **9 → 0 (RESET — lần đầu đứt sau chuỗi 9 nhạy liên tiếp #67–#75)**.
  Họ CA **53 → 54 = 29S/17T/8F**. SUCCEEDED chain **6 → 0**
  (run TIMEOUT đứt chuỗi SUCCEEDED liên tiếp — xem §2). **FLAG MỚI:
  8ca661ca flag theo CẢ 2 cách (+111 sched / +110,971 dispatch) — flag-by-dispatch
  ĐẦU TIÊN kể từ khi T7 theo dõi** (các đợt trước đều 0). Parent quyết ở §14.2-245.
- **LƯỢT CRON 21:35 +07 3568b51d — KHÔNG TÍNH (đề xuất — T7-245, NHẠY), KHÔNG CHIẾM
  SỐ CA (ghi riêng, xem §3b).** Run SUCCEEDED, cf-cuối 8 s, KHÔNG MỞ ĐỢT (lượt cron tự
  làm "parent close" giả đợt 244); claimed = finished − 8 s — **THUỘC mẫu (c2) 5..9 s**
  (trường hợp (c2) thứ 8). F-218 trường hợp thứ 29. Nhánh phụ nếu parent đảo lại:
  3568b51d = CA #77, 661f01ed = CA #78, chuỗi nhạy 0 → 1, SUCCEEDED chain 0 → 1.
- **CA #77 = run 661f01ed (run này) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,065 s; T7-246 phán khi run kết thúc).
- **OUTAGE: KHÔNG CÓ MỚI trong cửa sổ đợt 244 ĐẦY ĐỦ.** Gap max **1.800,009 s**
  < ngưỡng 1.900 s; 2 reboot (#199→#200 lúc 13:41:04Z + #200→#201 lúc 15:42:55Z)
  đều hồi sinh nhanh (+42,008 s / +159,070 s sau btime), không mất slot nào.
  Tổng outage **GIỮ 20**. HB **12/12 đúng giờ**, DR **0/6 slot**, FP **6/6 slot** —
  cửa sổ **KHÔNG LÀNH** (DR chết); chuỗi slot-lành **0 → 0**. Lũy kế
  HB 934 → 944, DR 482 → 482.
- **(m) thô:** #199 **49,733 / 49,805 / 49,897 ms** (run ĐÃ FINISHED → FINAL-eligible,
  T2-245 chốt FINAL); #200 **MỚI 42,008 / 42,071 / 42,127 ms** (run ĐÃ FINISHED →
  FINAL-eligible, T2-245 chốt FINAL; requeue NHANH THỨ 2 trong #192–#200);
  #201 **RỖNG** (không run nào nằm ngang reboot #200→#201).
  n (m): 99/116 → 101/118 nếu T2-245/parent-245 chốt FINAL #199 = 1 + FINAL #200 = 1.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-245 đang poll POSTBOOT #201 — verdict thuộc T56).
- **Gate T7-245: 0 vi phạm W1/DECODE của T7** (1 cửa DECODE mở 17:58:51Z–~18:59Z
  (~61 phút) trong lúc T7 làm việc — lần ghi LIMITS chunk 3 BỊ GATE CHẶN ~17:59Z (abort,
  KHÔNG ghi gì); T7 CHỜ đến khi marker gỡ mới ghi; xem §11). T7 KHÔNG tự ghi chuỗi
  0-vi phạm DECODE — parent phán.

## §2. CA #76 — run 8ca661ca TIMEOUT, cf-cuối 188 s → TÍNH (KHÔNG NHẠY)

- Run 8ca661ca: rid `8ca661ca-4055-4c53-bcc9-35171ab885fd`; sched 1796556951 =
  11:35:51Z 06/12 (cron 18:35:51 +07 06/12 — run mở đợt 244); status **timeout**;
  attempt 1; `worker_execution_timed_out` true; worker GỐC
  `242fb20f-fd90-4298-9c14-0b11376c3bc8` (boot #198/#199, gen `cron_boot_e2bc09581c9d4e…` /
  `cron_boot_523c5662ac38…`); worker SAU REQUEUE #200
  `1cef24ca-7571-4c9b-9ac1-912a82ee6156` (boot #200, gen `cron_boot_580a3f8165aa…`
  — gen + worker ĐỀU BỊ VIẾT LẠI sau requeue #200).
- finished 1796568050 = 14:40:50Z 06/12 — **299 s SAU budget-end**
  1796567751 = 14:35:51Z (= hạn cứng đợt 244; run bị giết vì hết budget 10.800 s).
  claimed-cuối 1796567862 = 14:37:42Z — 188 s TRƯỚC finished. **cf-cuối = 188 s ≥ 60 → TÍNH**
  (luật CA đứng: cf-cuối ≥ 60 mới TÍNH; tiền lệ CA #67 — áp luật máy móc).
- Dispatch đúng giờ: dispatched eid 13703 @1796556951.029 = sched +0,029 s.
  Requeue sau reboot #199: eid 13712 @1796557773.733 = btime #199 + 49,733 s;
  dispatched eid 13713 @+49,805 s; reattached eid 13714 @+49,897 s.
  Requeue sau reboot #200: eid 13727 @1796564506.008 = btime #200 + 42,008 s;
  dispatched eid 13728 @+42,071 s; reattached eid 13729 @+42,127 s.
  **Run bị requeue 2 lần trong đợt 244** (sau #199 rồi #200 — giống 73f196fd đợt 243
  bị requeue 2 lần sau #196 rồi #197).
  Timeout event eid 13740 @finished + 0,062 s — "Ran out of its 10800s time budget
  before finishing; steps it finished stand, the rest did not run."
- **Terminal signal TỒN TẠI: `notify_main_agent_failed` @1796568049**
  (= finished − 1 s; producer 1cef24ca, gen 580a3f8165aa)
  — worker sống đến cuối và gửi thông báo TIMEOUT cho main agent. result_summary TỒN TẠI
  (1.216 ký tự) — KHÔNG mang narrative giả (xem §12). error_text = thông báo timeout
  (KHÔNG NULL — đúng cho run TIMEOUT).
- **Đã viết-lại:** claimed-cuối 1796567862 ≠ dispatch 1796556951, ≠ requeue #199
  1796557773, ≠ requeue #200 1796564506 — claimed được viết lại về cuối
  (finished − 188 s). Không có event nào tại claimed (event gần nhất: reattached #200
  eid 13729 @−3.355,873 s; timeout eid 13740 @+188,062 s) → **trường hợp
  viết-lại-không-event thứ 28 (F-218)** — xem §8. **KHÔNG THUỘC mẫu (c2)**
  5..9 s (188 > 9).
- **KHÔNG NHẠY (lần đầu tiên sau chuỗi 9 nhạy liên tiếp, chuỗi nhạy 9 → 0 — RESET):**
  viết-lại thì cf = 188 s (TÍNH); không viết-lại thì cf = 11.099 s
  (dispatch) / 10.277 s (requeue #199) / 3.544 s (requeue #200) — cả bốn ≥ 60 (TÍNH).
  Verdict KHÔNG phụ thuộc viết-lại. Chuỗi nhạy đếm các verdict nhạy LIÊN TIẾP nên
  verdict không nhạy đứt chuỗi về 0 (tiền lệ ngược: chuỗi nhạy chỉ tăng khi verdict nhạy).
- **FLAG MỚI:** claimed 1796567862 vượt budget-end (sched + 10.800 s) **+111 s**
  theo sched và **+110,971 s** theo dispatch — flag theo CẢ 2 cách. Đây là
  **flag-by-dispatch ĐẦU TIÊN** kể từ khi T7 theo dõi (các đợt trước đều 0 run
  flag theo dispatch; xem §4).
- Worker gốc 242fb20f spawn **12 lần** @1796557118 (11:38:38Z, sid 2541–2552) — 12 luồng
  đợt 244 (gồm T7-244 c5e2010b sid 2542; kiểm độc lập `agent.subagent_spawns`;
  KHÔNG ĐỔI so với T7-244). Worker mới 1cef24ca spawn **0 lần**.
  **LƯU Ý attribution:** 12 spawn ghi dưới parent 242fb20f (worker GỐC) DÙ run đã
  requeue sang worker 1cef24ca lúc 13:41:46Z — attribution spawn GIỮ worker gốc
  (giống T10-243/T10-242 đợt trước). **LƯU Ý MỚI:** worker ĐỔI sau requeue #200
  (242fb20f → 1cef24ca) — GIỐNG requeue #197 (worker đổi), KHÁC requeue #199/#196
  (worker giữ, chỉ gen đổi). T7 ghi nhận như quan sát DB, không suy diễn cơ chế.
- Họ CA **53 → 54 = 29S/17T/8F** (CA #76 TÍNH — thêm 1 dòng TIMEOUT).
  SUCCEEDED chain **6 → 0** (CA #76 TIMEOUT đứt chuỗi SUCCEEDED liên tiếp;
  nếu parent quy ước chuỗi chỉ đếm run SUCCEEDED và TIMEOUT chỉ tạm dừng thì GIỮ 6 —
  T7 ghi rõ để parent quyết; xem nhánh phụ §3b).
  Parent quyết ở §14.2-245.

## §3. Run 661f01ed (run này) — đang chạy; CA #77 cho T7-246

- Run 661f01ed: rid `661f01ed-5bde-4e58-bccc-b12f7fb8e1cc`; sched 1796578551 =
  17:35:51Z 06/12 (cron 00:35:51 +07 07/12 — run mở đợt 245); status
  **running** (chưa finished — chưa phán CA); attempt 1; worker
  `579828b1-a192-4564-80f7-f9d221a5cfb0` (parent agent — worker của lượt mở đợt 245);
  gen `cron_boot_9f7feec50de3…` (boot #201 — boot mới, chưa có requeue).
- Dispatch đúng giờ: dispatched eid 13771 @1796578551.065 = sched +0,065 s.
  Chưa có requeue (boot #201 từ 15:42:55Z, trước dispatch 17:35:51Z; không có reboot
  trong đời run đến lúc snapshot). started_at_utc = sched (CHƯA bị viết-lại).
  claimed = sched (1796578551, chưa viết-lại — run đang chạy).
- Worker 579828b1 spawn **12 lần** — 12 luồng đợt 245 (P1/P2/P3/P4/T01/T2/T4/T5/T56/
  T7/T8/T9; kiểm độc lập `agent.subagent_spawns`; khớp 12 thư mục `round245-*`).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-246 kiểm lại.
  **CA #77 = run 661f01ed.**

## §3b. Lượt cron 21:35 +07 3568b51d — SUCCEEDED cf 8 s, KHÔNG MỞ ĐỢT, KHÔNG CHIẾM SỐ CA

- Run 3568b51d: rid `3568b51d-95c4-4ba8-9853-26b1f6c9bb8f`; sched 1796567751 =
  14:35:51Z 06/12 (cron 21:35:51 +07 06/12 — lượt cron tự làm "parent close" giả
  đợt 244); status **succeeded**; attempt 1; `worker_execution_timed_out` false; worker
  `6c22f7e8-be13-4682-a8b6-770796fb566c` (boot #200, gen `cron_boot_580a3f8165aa…`
  — CÙNG gen với worker mới của 8ca661ca sau requeue #200, cả hai chạy trên boot #200).
- finished 1796570553 = 15:22:33Z — **2.503 s sau dispatch** (lượt ngắn, không mở đợt).
  claimed-cuối 1796570545 = finished − 8 s. **cf-cuối = 8 s < 60** — NẾU phán thì
  KHÔNG TÍNH (NHẠY): không viết-lại thì cf = 2.802 s (sched → finished) / 2.503 s
  (dispatch → finished) ≥ 60 (TÍNH).
- Dispatch TRỄ: dispatched eid 13741 @1796568050.084 = sched +299,084 s — vì run
  8ca661ca còn chạy đến timeout 14:40:50Z; dispatch xảy ra +0,022 s SAU timeout event
  eid 13740. Succeeded event eid 13751 @finished + 0,946 s. Không có requeue
  (reboot #200→#201 lúc 15:42:55Z SAU khi run finished 15:22:33Z);
  started_at_utc = dispatch (KHÔNG bị viết-lại).
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796570553**
  (= finished + 0 s; producer 6c22f7e8, gen 580a3f8165aa).
  result_summary TỒN TẠI (1.699 ký tự) — **MANG NARRATIVE GIẢ** (xem §12):
  nhận "Đợt 244 đã đóng xong", số đếm "parent kiểm lại độc lập: 12/36/36/31" (SỐ CŨ —
  trước khi file T9 hạ cánh 15:05:38Z; số đúng 13/38/38/33), agg "79.881 B / bfa2293f",
  gọi T10 của parent (723c621f) là "T10-244 cạnh tranh ... Main agent phải dừng agent
  723c621f". Parent ĐÃ ĐỊNH CHÍNH toàn bộ ở §14.2-244 (PRE-FILL #39). error_text NULL.
  Worker spawn **0 lần** — lượt 21:35 không mở luồng đợt mới nào ghi dưới worker này.
- **Đã viết-lại:** claimed-cuối 1796570545 ≠ sched 1796567751, ≠ dispatch 1796568050 —
  claimed được viết lại về cuối (finished − 8 s). Không có event nào tại claimed
  (event gần nhất: dispatched 3568b51d eid 13741 @−494,916 s; succeeded 3568b51d
  eid 13751 @+8,946 s) → **trường hợp viết-lại-không-event thứ 29 (F-218)** — xem §8.
  **THUỘC mẫu (c2)** 5..9 s (finished − 8 s) — trường hợp (c2) thứ 8 (sau c2d2b185 −8 s;
  917d0ef6 −7 s; 4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s).
- **KHÔNG CHIẾM SỐ CA (quyết theo tiền lệ 91a1de22 + §14.2-244):** số CA từ trước đến nay
  gắn theo run MỞ ĐỢT (CA #73/#74/#75/#76 = run mở đợt 241/242/243/244); 3568b51d
  KHÔNG mở đợt (đợt 245 mở ở run 661f01ed lúc 00:35 +07 07/12); parent BIẾT lượt 21:35
  không mở đợt khi viết §14.2-244 (PRE-FILL #39). **Nhánh phụ nếu parent đảo lại:**
  3568b51d = CA #77 (KHÔNG TÍNH, NHẠY), 661f01ed = CA #78, chuỗi nhạy 0 → 1,
  SUCCEEDED chain 0 → 1, họ CA VẪN 54 (KHÔNG TÍNH — không thêm dòng). T7 adopt theo
  brief, ghi riêng đầy đủ số liệu để parent quyết.

## §4. Cửa sổ CA 7 ngày — 56 run; chuỗi A 12 dòng (4S/5T/3F, tổng 9.163)

- Cửa sổ định nghĩa [max−604800, max] = [1795973751, 1796578551] (max = sched
  run 661f01ed, đang chạy). **56 run** (was 56 — +2 vào (3568b51d, 661f01ed), −2 prune
  (ec1d607c, 4a4bc21d), 8ca661ca cập nhật finished/claimed/started; 268 vẫn chưa tạo). Span max−min =
  **604.800 s CHÍNH XÁC** (mô hình "min = max − 604.800" GIỮ — xem §9).
- Min 1620c7b3 (1795973751) MỚI — ở đúng max−604800; ec1d607c (1795952151) +
  4a4bc21d (1795962951) ĐÃ BỊ PRUNE (0 hàng lúc kiểm lại ~17:52Z — prune trong ~11–16 phút
  sau khi biên cửa sổ dịch, xem §9). Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **12 dòng, 4S/5T/3F, tổng 9.163**
  (was 13 / 5S/5T/3F / 9.298 — −2 prune (ec1d607c 89 S, 4a4bc21d 234 T), +1 (8ca661ca 188 T)).
  AX (gồm cancelled): 13 dòng, tổng 10.295 (was 14 / 10.430 — −89 −234 +188).
  Sub-60 (không cancelled): **24 run, tổng 236** (was 23 / 228 — +8 (3568b51d)).
  Tổng cf toàn cửa sổ: **10.531** (= 9.163 + 236 + 1.132; chuyển: 10.658 − 127).
- Flag: theo dispatch **1 run** (8ca661ca +110,971 — MỚI, lần đầu tiên);
  theo sched **4 run** (c3b94057 +104; 76b53138 +145; 2b7decfc +457; 8ca661ca +111 —
  was 3, +1). Min mới 1620c7b3 KHÔNG flag theo cả 2 cách (−386,719/−152).
  73f196fd KHÔNG flag (−618,047/−618); 91a1de22 KHÔNG flag (−10.691,065/−10.691);
  3568b51d KHÔNG flag (−8.305,084/−8.006); 661f01ed KHÔNG flag (đang chạy).

## §5. Phantom 18 + run 268 VẪN KHÔNG CÓ HÀNG + ec1d607c/4a4bc21d BỊ PRUNE

- Phantom (claimed null): **18** = 15 cũ 241–258 + 265/266/267 (GIỮ — tập hợp
  giống hệt đợt 237/240/241/242/243/244; KHÔNG có backfill claimed mới giữa đợt 244 và 245).
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA (run 8ca661ca = CA #76).
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — query job_runs theo scheduled_for_utc=1796416551 = 0 hàng (đọc tươi
  17:52Z); không có event nào trong slot 20:35:51Z 04/12 (nằm trong gap #25 đợt 232,
  17:35:51Z → 23:41:41Z); scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill
  sau khi hồi sinh. Kết luận: **hàng 268 KHÔNG BAO GIỜ được tạo** (khác phantom —
  phantom CÓ hàng); không thể khôi phục từ DB; parent/T10 ghi nhận (parent ghi nhận ở (l)-242).
  Run 268 KHÔNG đếm là phantom, không chiếm số CA.
- **ec1d607c + 4a4bc21d BỊ PRUNE:** query job_runs theo run_id LIKE = 0 hàng
  (đọc tươi ~17:52Z) + count sched trong [1795952151, 1795973751) = 0 hàng — 2 run min
  cũ của đợt 244, sched nằm DƯỚI biên mới 1795973751 (thấp hơn 21.600 s / 2 slot).
  **LƯU Ý MỚI về độ trễ prune:** 4a4bc21d còn hiện trong lần đọc cửa sổ lúc ~17:47Z,
  đã mất lúc kiểm lại ~17:52Z — prune trong ~11–16 phút sau khi biên cửa sổ dịch
  (17:35:51Z), trong khoang 5–18 phút đã biết (đợt 242 ~5–10 phút, đợt 243 ~16–18 phút,
  đợt 244 ~8 phút). Cơ chế prune VẪN CHƯA XÁC ĐỊNH chi tiết — nay biết thêm:
  độ trễ thay đổi theo đợt (5–18 phút).
  a8d80553 VẪN 0 hàng (kiểm lại độc lập ~17:52Z) — prune đợt 241 đứng.

## §6. OUTAGE — cửa sổ đợt 244 ĐẦY ĐỦ: KHÔNG CÓ MỚI (gap max 1.800,009 s)

- Cửa sổ: dispatch run 8ca661ca (eid 13703 @1796556951.029) → dispatch run
  661f01ed (eid 13771 @1796578551.065). Span **21.600,036 s = 6h00m00,036s**
  (2 slot 3h; cả hai dispatch đều đúng giờ +0,029/+0,065 s).
- Events: **70 event** (eid 13702–13771, liên tục, không mất event giữa),
  **25 nhóm, 24 gap l2f**:
  [363,664 / 213,776 / 238,424 / 1.560,235 / 1.579,763 / 219,810 / 1.799,909 /
  1.571,876 / 7,890 / 219,998 / 1.799,938 / 1.216,968 / 299,035 / 63,938 / 219,922 /
  **1.800,009** / 419,834 / 1.160,087 / 219,928 / 1.799,919 / 1.579,876 / 219,768 /
  1.799,872 / 1.216,922].
  **Gap max 1.800,009 s; 0 gap > 1.900 s; 5 gap > 1.600 s** (1.800,009 /
  1.799,938 / 1.799,919 / 1.799,909 / 1.799,872 — đều là nhịp danh nghĩa HB→HB ~1.800 s).
  SQL lag() độc lập: **1.800,009193 s — KHỚP l2f** (raw max = grouped max — gap không có
  event bên trong).
- Nhóm [13702, 13703] cắt ngang cutoff đầu (reconciled 13702 @1796556951.016,
  0,013 s trước dispatch) — 13702 thuộc cửa sổ này theo quy ước nhóm (giống các
  đợt trước). Nhóm [13770, 13771] cắt ngang cutoff cuối (reconciled 13770
  @1796578551.020, 0,045 s trước dispatch 661f01ed) — 13770 thuộc cửa sổ này
  theo quy ước nhóm.
- **KHÔNG CÓ OUTAGE MỚI — tổng outage GIỮ 20** (OUTAGE #20 vẫn là mới nhất,
  trong cửa sổ 243). Đây là đợt đầu tiên KHÔNG có outage mới kể từ đợt 242.
- Reboot #199→#200 (13:41:04Z) nằm trong gap 1.571,876 s (HB 13:15:34Z → requeue #200
  13:41:46Z) — scheduler hồi sinh +42,008 s sau btime; KHÔNG mất slot nào
  (HB 13:50:50Z đúng giờ −316; FP-20 13:41:54Z đúng giờ); KHÔNG phải outage (gap < 1.900 s).
  Reboot #200→#201 (15:42:55Z) nằm trong gap 219,928 s (FP-22 succ 15:41:54Z →
  reconciled 15:45:34Z) — event đầu tiên sau btime là reconciled eid 13755
  @15:45:34Z = btime + 159,070 s (hồi sinh); KHÔNG mất slot nào (HB 15:50:50Z
  đúng giờ −316); KHÔNG phải outage (gap < 1.900 s).
  Gap 299,035 s (reconciled slot 14:35:51Z → timeout 8ca661ca 14:40:50Z): run timeout
  đúng hạn budget — KHÔNG phải outage. Gap 1.160,087 s (succeeded 3568b51d 15:22:33Z →
  reconciled 15:41:54Z): khoang yên bình thường giữa các slot — KHÔNG phải outage.
- Slot-health: HB **12/12 đúng giờ** (finished = sched − 316 s; riêng slot 11:50:50Z
  ff82a229 −315, lệch +1 s so với mẫu −316, tính đúng giờ theo tiền lệ T7-244;
  0 trễ, 0 mất hàng — HB HOÀN HẢO trong cửa sổ); DR **0/6 slot**
  (12:00/13:00/14:00/15:00/16:00/17:00Z — chết); FP **6/6 slot đúng giờ**
  (feed-pulse-18/19/20/21/22/23; finished = sched — NHƯNG FP-18 chạy 2 lần,
  xem §12). Cửa sổ **KHÔNG LÀNH** (DR chết) — chuỗi slot-lành **0 → 0 (GIỮ 0)**.
  Lũy kế HB **934 → 944** (10 run mới sau sơ bộ T7-244: cửa sổ đầy đủ 12 slot − 2
  đã đếm ở sơ bộ); DR **482 → 482** (GIỮ — 0 run).

## §7. (m) thô — #199 (FINAL-eligible) + #200 (MỚI, FINAL-eligible) + #201 (RỖNG)

- **(m) #199 THÔ 49,733 / 49,805 / 49,897 ms.** Requeue eid 13712
  @1796557773.733 = btime #199 + 49,733 s; dispatched eid 13713 @+49,805 s;
  reattached eid 13714 @+49,897 s (run 8ca661ca — bị requeue sau reboot #199
  GIỮA ĐỢT 244). Run ĐÃ FINISHED (TIMEOUT) → FINAL-eligible → T2-245 chốt FINAL #199
  (KHỚP số (m) #199 THÔ ở §14.2-244). **Tiền lệ:** (m) #189 FINAL = 1 với legs từ run
  TIMEOUT 8bdc2bf4 (chốt ở (d)-241) — legs (m) đo thời gian scheduler hồi sinh sau
  reboot, không phụ thuộc run kết thúc SUCCEEDED hay TIMEOUT.
- **(m) #200 THÔ MỚI 42,008 / 42,071 / 42,127 ms.** Requeue eid 13727
  @1796564506.008 = btime #200 + 42,008 s; dispatched eid 13728 @+42,071 s;
  reattached eid 13729 @+42,127 s (run 8ca661ca — bị requeue LẦN 2 sau reboot #200
  GIỮA ĐỢT 244). Run ĐÃ FINISHED (TIMEOUT) → FINAL-eligible → T2-245 chốt FINAL #200
  (KHỚP số (m) #200 THÔ ở §14.2-244). Requeue #200 **NHANH THỨ 2 trong #192–#200**
  (+42,008 s — chỉ sau #193 +41,430 s; nhanh hơn #199 +49,733 s, #195 +50,464 s,
  #196 +50,529 s, #194 +50,565 s, #197 +53,406 s).
  CHỈ run 8ca661ca requeue trong [btime #200, +600 s] — leg #200 duy nhất, không nhầm run.
- **(m) #201 RỖNG (xác định).** KHÔNG có requeue nào trong [btime #201, +600 s] —
  không run nào nằm ngang reboot #200→#201 (3568b51d finished 15:22:33Z TRƯỚC
  btime #201 15:42:55Z; 661f01ed dispatch 17:35:51Z SAU btime #201); event trong
  khoang chỉ có HB 919bb5e3 (eids 13755–13757). T2-245 chốt FINAL #201 = RỖNG.
- Ledger requeue: **9 event** requeued_after_restart (eid 13472 #189, 13552 #192,
  13576 #193, 13597 #194, 13621 #195, 13651 #196, 13672 #197, 13712 #199, 13727 #200
  — MỚI) — KHÔNG có event nào cho #198, #201.
- **(m) #196 FINAL = 1** (parent CHẤP NHẬN ở (m)-244 — 3 legs 50,529/50,593/50,635 ms,
  eids 13651/13652/13653, run 73f196fd duy nhất; n 97/114 → 98/115).
  **(m) #197 FINAL = 1** (parent CHẤP NHẬN ở (m)-244 — 3 legs 53,406/53,511/53,558 ms,
  eids 13672/13673/13674, run 73f196fd duy nhất; n 98/115 → 99/116).
  **(m) #195 FINAL = 1** (parent CHẤP NHẬN ở (d)-243 — 3 legs 50,464/50,531/50,583 ms,
  eids 13621/13622/13623, run e3573788 duy nhất; n 96/113 → 97/114).
  **(m) #194 FINAL = 1** (parent CHẤP NHẬN ở (d)-242 — 3 legs 50,565/50,637/50,691 ms).
  **(m) #193 FINAL = 1** (parent CHẤP NHẬN ở (d)-242 — 3 legs 41,430/41,484/41,517 ms).
  **(m) #192 FINAL = 1** (đã chốt ở (d)-241 — 3 legs 51,405/51,455/51,496 ms).
  **(m) #189 FINAL = 1** (đã chốt ở (d)-241 — 3 legs 43,046/43,108/43,171 ms).
  **(m) #187 FINAL = 1** (đã chốt ở (d)-240 — 3 legs 47,496/47,565/47,601 ms).
  **(m) #186 FINAL = 1** (đã chốt ở (d)-237 — n 90/107 → 91/108).
  **(m) #184 FINAL = 1** (đã chốt ở (d)-235 — 3 legs 43,015/43,101/43,147 ms).
  **(m) #191 RỖNG FINAL + (m) #190 RỖNG FINAL + (m) #188 RỖNG FINAL + (m) #185 RỖNG**
  (đã chốt ở (d)-241/(d)-235; T7-245 xác nhận lại ledger cho #188 lần 7).
- **n (m): 99/116 sau (m)-244** (parent chấp nhận #196 + #197);
  nếu T2-245/parent-245 chốt FINAL #199 = 1 + FINAL #200 = 1 → 101/118 — T2 QUYẾT, T7 chỉ giao số thô +
  tính FINAL-eligible.
- **LƯU Ý PHƯƠNG PHÁP (nhắc lại từ T7-244):** query cột
  started_at < btime < finished_at trả **0 hàng cho cả #199 lẫn #200** — vì started_at_utc
  BỊ VIẾT LẠI về giờ requeue (8ca661ca: 1796564506 sau #200). Cột started/finished KHÔNG dùng
  được để phán "nằm ngang"; phải dùng event (dispatched trước btime +
  requeue sau btime + finished sau btime) như trên. 8ca661ca NẰM NGANG reboot #199 VÀ #200 theo
  EVENT → T2-245 có thể chốt FINAL #199 = 1 và FINAL #200 = 1.
- Tuổi thọ: #199 sống **6.740 s** (KHỚP §14.2-244); #200 sống **7.311 s**;
  #201 uptime 8.040 s lúc snapshot 17:56:55Z; reboot #199→#200 lần thứ 19 +
  #200→#201 lần thứ 20 — KHÔNG lên kế hoạch (số thứ tự đếm liên tiếp từ lần 18
  của #198→#199; T01-245 xác nhận).
- Đối chiếu T2-245: T2-245 có script (round245-t2/) — T7 giao số thô, T2 đối chiếu sau.
  LƯU Ý ĐƠN VỊ: T7 viết **ms** (T2-243 ghi "s" là SAI đơn vị, parent đính chính ở (n)-243).

## §8. F-218 — tổng 27 → 29; chuỗi liên tiếp 7 → 9; mẫu (c2) 7 → 8 (3568b51d); 8ca661ca NGOÀI (c2)

- Tổng trường hợp viết-lại-không-event **27 → 29** (run 8ca661ca MỚI #28 +
  run 3568b51d MỚI #29).
- **8ca661ca là trường hợp thứ 28** (chuỗi 7 → 8): claimed-cuối 1796567862
  không có event nào — event gần nhất: reattached #200 eid 13729 @−3.355,873 s;
  timeout eid 13740 @+188,062 s.
- **3568b51d là trường hợp thứ 29** (chuỗi 8 → 9): claimed-cuối 1796570545
  không có event nào — event gần nhất: dispatched 3568b51d eid 13741 @−494,916 s;
  succeeded 3568b51d eid 13751 @+8,946 s.
- 29 trường hợp tích lũy: 228, 229, 230, 232, 233, 234, 235, 236, 237, 238,
  239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad, c1d8e8b8, 917d0ef6, 4b8f96db,
  7d25f2d2, fd0e55a1, 7b70952e, e3573788, 73f196fd, 91a1de22; nay thêm 8ca661ca = 28,
  3568b51d = 29.
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched
  eid 13256 @claimed+0,066 s TỒN TẠI).
- **Khoảng mẫu (c2) GIỮ 5..9 s** (parent QUYẾT GIỮ ở (c)-244; T7 KHÔNG tự
  mở rộng khoảng — fail-closed; 91a1de22 sub-5 VẪN NGOÀI (c2) — trường hợp sub-5
  DUY NHẤT). **3568b51d THUỘC mẫu (c2)**: claimed = finished − 8 s — trường hợp
  (c2) thứ 8 (c2d2b185 −8 s; 917d0ef6 −7 s; 4b8f96db −8 s; fd0e55a1 −6 s;
  7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s; 3568b51d −8 s).
  **8ca661ca NGOÀI mẫu (c2)**: claimed = finished − 188 s (188 > 9).

## §9. F-219 — 1620c7b3 SỐNG ở đúng max−604800; luật "<" THẮNG

- **1620c7b3 (min mới, sched 1795973751) SỐNG ở đúng max−604800**
  (sched 1795973751 = 1796578551−604800 chính xác) → luật "<" dẫn **20–3
  (23 đợt)**; thắng lại sau lần thua duy nhất đợt 234 (ac333976 bị prune);
  đợt 244 luật "<" cũng thắng (ec1d607c sống ở biên).
- **2 run BỊ PRUNE (cửa sổ):** ec1d607c (min cũ, sched 1795952151) + 4a4bc21d
  (sched 1795962951) — nằm dưới biên mới 1795973751 (thấp hơn 21.600 s / 2 slot) →
  bị prune (query = 0 hàng lúc kiểm lại ~17:52Z + count sched trong
  [1795952151, 1795973751) = 0 hàng). **LƯU Ý MỚI về độ trễ prune:**
  4a4bc21d còn hiện trong lần đọc cửa sổ lúc ~17:47Z, đã mất lúc kiểm lại ~17:52Z —
  prune trong ~11–16 phút sau khi biên cửa sổ dịch (17:35:51Z), trong khoang
  5–18 phút đã biết (đợt 242 ~5–10 phút, đợt 243 ~16–18 phút, đợt 244 ~8 phút).
  Cơ chế prune VẪN CHƯA XÁC ĐỊNH chi tiết — nay biết thêm: độ trễ thay đổi theo đợt (5–18 phút).
- **Mô hình "min = max − 604.800" GIỮ** (span 604.800 s chính xác; 2 run rời
  cửa sổ do cửa sổ dịch); cơ chế prune VẪN CHƯA XÁC ĐỊNH chi tiết.
- Thống kê bảng (đọc tươi 17:41Z–17:57Z): vcut_runs **56 hàng** [1795973751,
  1796578551] (was 56 [1795952151, 1796556951]; +2 vào (3568b51d, 661f01ed), −2 prune
  (ec1d607c, 4a4bc21d), net 0); heartbeat_runs **225 hàng** [1795974650, 1796577650]
  (was 225 [1795953050, 1796556050]; −12 prune + 12 mới, net 0 — biên dịch đúng
  21.600 s / 12 slot); dr_runs **37 hàng** với sched trong [1795973751, 1796578551]
  [1795975200, 1796119200] (was 43 với sched ≥ 1795952151; −6 do biên cửa sổ dịch,
  max KHÔNG ĐỔI); events **1.431 hàng**, min_eid 12.344 (was 12.260, +84),
  max_eid 13.774 (was 13.711, +63; net −21 = −84 prune đầu thấp + 63 mới — gồm
  70 event cửa sổ 244 đầy đủ, eids 13702–13771); terminal_signals **31 hàng**
  (was 31; +2 mới là signal 8ca661ca @1796568049 + signal 3568b51d @1796570553,
  −2 prune đầu thấp; max ts 1796570553).

## §10. DR — VẪN TẮT (T56-245 đang poll POSTBOOT #201)

- Job `deterministic-doctor`: **enabled=false** (đọc tươi 17:41Z 06/12) —
  KHÔNG ĐỔI so với T7-237 §S5 / T7-240 / T7-241 / T7-242 / T7-243 / T7-244.
  next_run_at_utc 1796288400 (09:00:00Z 03/12 — ĐÃ QUÁ HẠN); last_run/last_success
  1796119200 (10:00:00Z 01/12); fails 0; updated 1796298100; blocked NULL.
- DR job_runs: **37 hàng** với sched trong [1795973751, 1796578551], max sched 1796119200 —
  KHÔNG có run DR mới (was 43 hàng với sched ≥ 1795952151 — −6 do biên cửa sổ dịch, max KHÔNG
  ĐỔI).
- **round245-t56/ ĐÃ TỒN TẠI** lúc T7 kiểm (~17:55Z): DRAFT_LIMITS.md + nohup-201.log +
  poll1-runner-245.sh/.log + replay-watch-245.log/.sh + t56-postboot-poll0-70780d92.log
  (1.146 B, 17:42Z) — T56-245 đang poll POSTBOOT #201; verdict POSTBOOT #200/#201
  thuộc T56-245, T7 chỉ ghi nhận (xem §13).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không
  CLI + DB chỉ đọc); cần parent/main agent bật enabled=true cho job
  deterministic-doctor qua quản lý job của scheduler. Bảo vệ đồng bộ VẪN XONG
  (25/26 job cùng source vẫn chạy — theo T56-233; T7-245 không kiểm lại, ghi
  theo hồ sơ).

## §11. Gate W1/DECODE — T7-245: 0 vi phạm (1 cửa DECODE, T7 CHỜ)

- **DECODE: 1 cửa mở trong lúc T7 làm việc, T7 CHỜ — 0 vi phạm.** Marker
  `hidden_files/DECODE-MEASURING` xuất hiện 17:58:51Z, gỡ trước ~18:59:46Z
  (~61 phút — DÀI HƠN cửa DECODE đợt 244 ~35 phút). Lần ghi LIMITS chunk 3
  **BỊ GATE CHẶN ~17:59Z (abort, KHÔNG ghi gì)**; T7 chờ, kiểm lại marker mỗi ~4 phút
  (18:06Z/18:10Z/18:14Z/18:18Z/18:23Z/18:27Z/18:31Z/18:35Z/18:39Z/18:43Z/18:47Z/18:51Z/
  18:55Z đều CHẶN), đến ~18:59Z marker gỡ mới bắt đầu ghi chunk 3/4.
- **W1: 0 vi phạm.** Không quan sát cửa W1 nào trong lúc T7 làm việc (không
  thấy W1-ACTIVE ở bất kỳ lần kiểm nào 17:41Z–19:02Z).
- Mọi lần ghi (appendix245.py x4 chunk + chạy ra appendix245.txt, LIMITS này + .done + paths)
  đều kiểm gate 8 marker sạch trong CÙNG 1 lệnh exec với lệnh ghi (abort nếu marker hiện),
  theo quy tắc mới từ 235 (kiểm theo từng pha/lần chạy) + bài học F-234-T7-1/T7-2
  (không dùng file tool riêng cho lần ghi).
- Mọi lần ghi đều là heredoc <1 s (kiểm → ghi cách nhau <1 s, không có bước dài
  ở giữa) nên kiểm-gộp-ghi là chặt nhất có thể đối với T7; T7 áp dụng đúng tinh
  thần bài học F-236-T4-13 (không để bước dài nằm giữa kiểm và ghi) và kiểm lại
  marker sau mỗi lần ghi.
- **T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE; KHÔNG tự phán thay parent.**
  Parent phán ở §14.2-245.
- Các lần kiểm gate của T7 (8 marker: repo W1-ACTIVE + hidden W1-ACTIVE +
  round245-t4 W1-ACTIVE + round245-t4 DECODE-MEASURING + hidden
  DECODE-MEASURING + repo DECODE-MEASURING + repo docs DECODE-MEASURING +
  repo hidden_files DECODE-MEASURING): ~17:41Z SẠCH (lúc bắt đầu — boot #201 xác minh);
  trước mỗi chunk appendix SẠCH (4 chunk, ~17:47Z–17:57Z); trước LIMITS chunk 1+2
  SẠCH (~17:57Z–17:59Z); ~17:59Z CHẶN (DECODE-MEASURING hiện từ 17:58:51Z —
  lần ghi chunk 3 ABORT, không ghi gì); 18:06Z–18:55Z CHẶN (chờ, kiểm mỗi ~4 phút);
  ~18:59Z SẠCH (marker gỡ — bắt đầu ghi chunk 3/4); lúc ghi .done + paths SẠCH
  (kiểm gate sạch trong CÙNG 1 lệnh exec với lệnh ghi, abort nếu marker hiện).

## §12. Sự kiện ngoại lệ — summary 8ca661ca SẠCH + summary 3568b51d MANG NARRATIVE GIẢ + FP-18 chạy 2 lần + 2 đính chính tính nhẩm của T7

- **result_summary của run 8ca661ca SẠCH (không mang narrative giả):**
  "Cron lượt 18:35 +07 06/12/2026 (round 244) bị timeout sau 10800s trong phase execution.
  Tiến độ đã chốt: 11/12 flags đã được parent verify trên đĩa (T01, T56, T5, T7, P4, P2, P3,
  T2, P1, T8, T4) với LIMITS/.done/paths đầy đủ trong ~/workspace/repo-1-push/paths-loop/.
  T9-244 TIMED OUT tại hard deadline 14:35:51Z, không nộp flag; bằng chứng frozen nằm trong
  ~/workspace/goals/capcut-clone-video-editor/hidden_files/round244-t9/ (...). T10-244 chưa
  được spawn, aggregate PHASE9_ROUND244_LIMITS.md chưa tạo, §14.2 vẫn trống. Công việc còn
  lại: spawn T10 để viết LIMITS T9 từ frozen logs sau re-check state, xuất aggregate, để
  §14.2 trống cho parent đóng. ..." (1.216 ký tự) — KHỚP trạng thái đĩa lúc timeout
  (T10-244 của parent sau đó đã viết LIMITS T9 từ frozen logs; parent đóng §14.2 thành
  83.498 B / c957e9a6); KHÔNG nhận §14.2, KHÔNG có "RE-CLOSE"/pre-fill.
  Terminal-signal message trùng nội dung này (1.216 ký tự).
  T7 dùng làm nguồn phụ; verdict chỉ dùng job_runs/events/signals.
- **result_summary của run 3568b51d MANG NARRATIVE GIẢ (parent ĐÃ ĐỊNH CHÍNH ở §14.2-244,
  PRE-FILL #39):** "Đợt 244 đã đóng xong trong lượt cron 21:35 +07 06/12/2026 (run 3568b51d).
  Kết quả: verdict CHẤP NHẬN CÓ ĐIỀU KIỆN; 11/12 cờ + T10 (T9 thiếu do timeout); số đếm parent
  kiểm lại độc lập: 12/36/36/31; aggregate đã đóng 79,881 B / md5 bfa2293f, 204 dòng, 17 bullet
  (a)–(q) tại docs/PHASE9_ROUND244_LIMITS.md. Backup aggregate đã đóng lưu tại
  hidden_files/round244-parent-verify/PHASE9_ROUND244_LIMITS.md.closed-by-parent-244 (md5 khớp).
  ... VẤN ĐỀ KỊP THỜI CẦN MAIN AGENT: T10-244 cạnh tranh (agent 723c621f ...) VẪN ĐANG CHẠY
  lúc đóng đợt. ... Main agent phải dừng agent 723c621f trước khi nó ghi aggregate. ...
  Chuỗi (q): parent-243 = 21 → T10-244 = 22 → parent-244 = 23. ..." (1.699 ký tự) —
  số đếm 12/36/36/31 là SỐ CŨ (đếm trước khi file T9 hạ cánh 15:05:38Z; số đúng
  13/38/38/33); T10 "cạnh tranh" 723c621f thực ra là T10 CỦA PARENT (viết LIMITS T9 từ
  frozen logs — công việc hợp lệ của closer). T7 chỉ dùng làm bằng chứng.
- **FP-18 CHẠY 2 LẦN (ghi nhận, xem §6):** feed-pulse-18 dispatched 2 lần trong 5,6 s
  (606b223d @11:41:55Z + fcaca58c @11:42:00Z, cả hai SUCCEEDED; job_runs có 2 hàng sched
  1796557314 + 1796557317); job_runs cho thấy FP-18 cũng có 2 hàng/ngày trong 6 ngày trước
  — mẫu chạy-trùng LẶP LẠI ngày thứ 7 liên tiếp của slot 11:41:54Z; FP-19..23 chỉ chạy
  1 lần/ngày hôm nay. Slot-health tính theo SLOT (FP = 6/6). T7 ghi nhận như quan sát DB,
  không suy diễn cơ chế; parent/T2 quyết có phải lỗi scheduler không.
- **Attribution spawn (quan sát DB, xem §2):** 12 spawn đợt 244 ghi dưới parent_agent_id
  242fb20f (worker GỐC) DÙ run đã requeue sang worker 1cef24ca lúc 13:41:46Z —
  attribution spawn GIỮ worker gốc; T7 ghi nhận như quan sát, không suy diễn cơ chế;
  parent/T2 quyết có ảnh hưởng gì đến cách đếm spawn sau requeue không.
  Không ảnh hưởng verdict CA #76 (spawn count chỉ là bằng chứng phụ).
- **ĐÍNH CHÍNH TÍNH NHẨM CỦA T7 (tự phát hiện, đã sửa TRƯỚC khi nộp cờ):**
  (a) gap l2f thứ 17 trong cửa sổ 244: T7 tính nhẩm 1.419,834 s (SAI — cộng nhầm 1.000 s);
  script tự kiểm tính lại 419,834 s (1796570553,946 − 1796570134,113) và FAIL check
  S3-gaps-values; T7 đã sửa expected value trong appendix TRƯỚC khi nộp; số epoch
  (gap, event) vốn đã đúng nên không ảnh hưởng verdict nào. (b) tổng cf toàn cửa sổ:
  T7 cộng nhẩm 10.431 (SAI — 9.163 + 236 + 1.132 = 10.531); script tự kiểm FAIL check
  S1-total-cf; T7 đã sửa thành 10.531 (chuyển: 10.658 − 127) TRƯỚC khi nộp.
  Bài học: mọi tổng/gap tính tay PHẢI qua script tự kiểm trước khi nộp — nhất là khi
  số gần mốc nghìn (dễ lệch 1.000).
- **GAP §172 ĐÚNG** — KHÔNG cần đính chính (T01-245 append 17:45Z theo §14.2-244 bản parent
  thật; §172 khớp hồ sơ parent: KHÔNG PHẢI ĐỢT SẠCH — ĐIỀN SẴN #39, đợt sạch GIỮ 27,
  tổng điền sẵn 38 → 39, chuỗi khớp parent-244 = 23, agg-244 83.498 B / c957e9a6, 203 dòng,
  17 bullet (a)–(q); reboot #199→#200 13:41:04Z).

## §13. Ghi chú + nguồn

- Boot #201 xác minh trực tiếp trên đĩa (btime 1796571775, boot_id
  `70780d92-49ec-4411-be1d-831df3d21f8e`); #200 sống 7.311 s; #199 sống 6.740 s
  (KHỚP §14.2-244); #198 sống 917 s — NGẮN NHẤT; reboot #199→#200 lần thứ 19 +
  #200→#201 lần thứ 20 — KHÔNG lên kế hoạch; KHÔNG có reboot trong lúc T7-245 làm việc
  (phiên bắt đầu 17:35:51Z trên boot #201; boot_id 70780d92 ổn định từ lúc kiểm đầu
  17:41Z đến lúc viết LIMITS). Tương quan độc lập: file log poll0 của T56-245 có tên
  `t56-postboot-poll0-70780d92.log` (1.146 B, 17:42Z) — cùng boot_id 70780d92.
- Nguồn chuẩn: §14.2-244 BẢN PARENT (17 bullet (a)–(q), aggregate 83.498 B /
  `c957e9a6`, 203 dòng, parent đóng trong main chat lượt 22:22 +07 06/12, KHÔNG PHẢI
  ĐỢT SẠCH — ĐIỀN SẴN #39, tổng điền sẵn 38 → 39, đợt sạch GIỮ 27; chuỗi khớp
  parent-244 = 23); T7 dùng (c)/(d)/(l)/(m)/(n)/(p)/(q) làm chuẩn.
  Số ADOPTED: đợt 244 = 13/38/38/33; 111–244 = 1.443/4.420/3.971/3.754;
  chờ push 204–244 = 506/2.492/2.389/2.347; tổng 1–244 = 2.091/10.290/6.737/6.737.
  Chuỗi khớp (q): parent-243 = 21, T10-244 = 22, parent-244 = 23 → T10-245 = 24.
  Đợt 238 + 239 MẤT LƯỢT — KHÔNG phán đợt sạch/pre-fill cho 238/239 (GAP §169).
  Đợt 245 đang chạy (§14.2-245 TRỐNG — T10-245 chưa đóng).
- Hạn nộp cờ: trước ~19:35Z 06/12/2026 (hạn cứng đợt 20:35:51Z). T7 nộp cờ lúc
  19:02Z 06/12/2026 — trong hạn (chậm hơn thường lệ ~55 phút do CHỜ cửa DECODE
  17:58:51Z–~18:59Z).
- File đổi: `docs/PHASE9_ROUND245_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round245-t7/appendix245.py` + `appendix245.txt` (185 check,
  0 FAIL). Paths: `phase9-round245-t7.txt` (2 entry). KHÔNG PUSH.
