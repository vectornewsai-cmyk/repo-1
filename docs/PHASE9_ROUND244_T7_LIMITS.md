# PHASE9 ROUND 244 — T7 LIMITS (CA / OUTAGE / (m)-thô / DR-theo-dõi)

Đợt 244 — đợt thứ 52 thực chạy theo hướng mới (mở lượt cron 18:35 +07 06/12/2026,
run 8ca661ca, trên boot #198 sau reboot #197→#198 lúc 11:33:27Z, ~2 phút trước khi đợt mở).
Boot hiện tại #199 (btime 1796557724 = 11:48:44Z 06/12, boot_id `6aef000a-…` — T7 xác minh
trực tiếp từ /proc/stat + /proc/sys/kernel/random/boot_id; reboot #198→#199 XẢY RA TRONG
LÚC T7 chờ gate, lần thứ 18 liên tiếp không lên kế hoạch; #198 chỉ sống 917 s — NGẮN NHẤT).
Nguồn: muse.db đọc tươi 11:38Z – 12:26Z 06/12/2026 (job_runs / events / jobs / terminal_signals /
subagent_spawns).
Phương pháp kế thừa appendix243.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round244-t7/appendix244.py`
(211 check, 0 FAIL) + `appendix244.txt`.

## §1. Verdict — CA #75 KHÔNG TÍNH (đề xuất, NHẠY); OUTAGE MỚI #20; CA #76 CHƯA PHÁN

- **CA #75 KHÔNG TÍNH (đề xuất — T7-244).** Run 73f196fd SUCCEEDED, cf-cuối
  **5 s < 60** (finished 1796545538 = 08:25:38Z, 613 s TRƯỚC budget-end 08:35:51Z;
  claimed-cuối 1796545533). **NHẠY** — không viết-lại thì
  cf = 10.187 s (dispatch) / 9.340 s (requeue #196) / 1.086 s (requeue #197) → TÍNH;
  chuỗi verdict nhạy **8 → 9 (dài nhất từ trước đến nay)**. Họ CA **GIỮ 53 = 29S/16T/8F**.
  SUCCEEDED chain **5 → 6**. **claimed = finished − 5 s — THUỘC mẫu (c2) 5..9 s**
  (trường hợp (c2) thứ 7). **F-218 tổng 25 → 27, chuỗi liên tiếp 5 → 7**
  (73f196fd là trường hợp thứ 26 + 91a1de22 là trường hợp thứ 27).
  **KHỚP PARENT:** parent (c)-243 kiểm độc lập: SUCCEEDED, cf-cuối 5 s → sẽ KHÔNG TÍNH
  (NHẠY) — T7 kiểm lại độc lập KHỚP CHÍNH XÁC từng số. Parent quyết ở §14.2-244.
- **CA #76 = run 8ca661ca (run này) — CHƯA PHÁN** (đang chạy; đã requeue #199 sau reboot
  #198→#199 lúc 11:48:44Z; T7-245 phán khi run kết thúc).
- **LƯỢT HOÃN 91a1de22 — KHÔNG CHIẾM SỐ CA (ghi riêng, xem §3b).** Run SUCCEEDED,
  cf-cuối 4 s, KHÔNG MỞ ĐỢT (lượt cron 15:35 +07 hoãn mở đợt 244 sang 18:35),
  0 spawn. claimed = finished − 4 s — **NGOÀI mẫu (c2) 5..9 s** (trường hợp sub-5
  ĐẦU TIÊN — parent quyết có mở (c2) thành 4..9 s không; T7 KHÔNG tự mở rộng).
  Nhánh phụ nếu parent đảo lại: 91a1de22 = CA #76, 8ca661ca = CA #77, chuỗi nhạy 9 → 10,
  SUCCEEDED chain 6 → 7.
- **OUTAGE: CÓ MỚI #20 trong cửa sổ đợt 243 ĐẦY ĐỦ.** Gap max **6.597,722 s**
  (HB succ 09:45:40Z → reconciled 11:35:38Z, chứa reboot #197→#198 lúc 11:33:27Z);
  2 slot HB mất (10:20:50Z + 10:50:50Z); FP-17 trễ 3.224 s; HB 09:50:50Z trễ 6 s
  (HB trễ đầu tiên kể từ đợt 236). Tổng outage **19 → 20**.
  Cửa sổ đợt 244 SƠ BỘ: **KHÔNG CÓ MỚI** (gap max 1.560,235 s — gồm reboot #198→#199
  lúc 11:48:44Z; scheduler hồi sinh +49,733 s sau btime).
  Slot-lành KHÔNG LÀNH cả 2 cửa sổ (DR 0/6 + 0/1; chuỗi 0 → 0). Lũy kế
  HB 923 → 932 → 934, DR 482 → 482.
- **(m) thô:** #196 **50,529 / 50,593 / 50,635 ms** (run ĐÃ FINISHED → FINAL-eligible,
  T2-244 chốt FINAL); #197 **MỚI 53,406 / 53,511 / 53,558 ms** (run ĐÃ FINISHED →
  FINAL-eligible, T2-244 chốt FINAL; requeue #197 CHẬM NHẤT trong #192–#197);
  #198 **RỖNG** (không run nào nằm ngang reboot #198); #199 **MỚI 49,733 / 49,805 /
  49,897 ms** (run 8ca661ca ĐANG CHẠY, chưa FINAL-eligible → T2-245 chốt FINAL);
  #195 FINAL = 1 (parent CHẤP NHẬN ở (d)-243; n 97/114).
  → T2-244 (FINAL #196 + FINAL #197) / T2-245 (FINAL #199).
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-244 đang poll POSTBOOT #198 — poll0 SƠ BỘ PASS; POSTBOOT #196 = FAIL +
  #197 = UNDETERMINED theo DRAFT T56-244; hồi sinh BỊ CHẶN đối với T7, cần parent/main agent bật).
- **Gate T7-244: 0 vi phạm W1/DECODE của T7** (1 cửa DECODE mở 11:50Z–12:26Z, ~35 phút —
  T7 bị gate chặn ở lần ghi đầu (11:50Z, abort, KHÔNG ghi gì) và CHỜ đến khi marker gỡ
  mới ghi; xem §12). T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #75 — run 73f196fd SUCCEEDED, cf-cuối 5 s → KHÔNG TÍNH (NHẠY)

- Run 73f196fd: rid `73f196fd-3fcf-46e2-8fe8-60afd1fa607a`; sched 1796535351 =
  05:35:51Z 06/12 (cron 12:35:51 +07 06/12 — run mở đợt 243); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `ee0bdf64-1612-4e1a-b66e-bc0026cdfbaf` (boot #195/#196, gen `cron_boot_705574efa42d…` /
  `cron_boot_66133b3960bc…`); worker SAU REQUEUE #197
  `d5e4bca4-f594-43cf-80d1-bed5078ba23e` (boot #197, gen `cron_boot_f874a7a1b7f742…`
  — gen + worker ĐỀU BỊ VIẾT LẠI sau requeue #197).
- finished 1796545538 = 08:25:38Z 06/12 — **613 s TRƯỚC budget-end**
  1796546151 = 08:35:51Z (= hạn cứng đợt 243). claimed-cuối 1796545533 —
  5 s TRƯỚC finished. **cf-cuối = 5 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH;
  tiền lệ CA #67 — áp luật máy móc).
- Dispatch đúng giờ: dispatched eid 13644 @1796535351.047 = sched +0,047 s.
  Requeue sau reboot #196: eid 13651 @1796536198.529 = btime #196 + 50,529 s;
  dispatched eid 13652 @+50,593 s; reattached eid 13653 @+50,635 s.
  Requeue sau reboot #197: eid 13672 @1796544452.406 = btime #197 + 53,406 s;
  dispatched eid 13673 @+53,511 s; reattached eid 13674 @+53,558 s.
  **Run bị requeue 2 lần trong đợt 243** (sau #196 rồi #197).
  Succeeded event eid 13678 @finished + 0,349 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796545538**
  (= finished + 0 s; created_at_utc = finished; producer d5e4bca4, gen f874a7a1b7f742)
  — worker sống đến cuối và gửi thông báo THÀNH CÔNG cho main agent. result_summary TỒN TẠI
  (888 ký tự) — KHÔNG mang narrative giả (xem §13). error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796545533 ≠ dispatch 1796535351, ≠ requeue #196
  1796536198, ≠ requeue #197 1796544452 — claimed được viết lại về cuối
  (finished − 5 s). Không có event nào tại claimed (event gần nhất: HB succeeded
  eid 13677 @−598,873 s; succeeded 73f196fd eid 13678 @+5,349 s) → **trường hợp
  viết-lại-không-event thứ 26 (F-218)** — xem §9. **THUỘC mẫu (c2)**
  5..9 s (finished − 5 s) — trường hợp (c2) thứ 7 (sau c2d2b185 −8 s; 917d0ef6 −7 s;
  4b8f96db −8 s; fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s).
- **NHẠY (lần thứ 9 liên tiếp nhạy, chuỗi nhạy 8 → 9 — dài nhất từ trước đến
  nay):** viết-lại thì cf = 5 s (KHÔNG TÍNH); không viết-lại thì cf = 10.187 s
  (dispatch) / 9.340 s (requeue #196) / 1.086 s (requeue #197) — cả ba ≥ 60 (TÍNH).
  Verdict phụ thuộc viết-lại.
- Worker gốc ee0bdf64 spawn **15 lần** — 12 luồng đợt 243 @1796535703 (05:41:43Z,
  sid 2525–2536) + **T01-243-GAP @1796536758 (sid 2537, child 818b151a)** +
  **P1-243-redo @1796538950 (sid 2538, child 4abbb81a)** +
  **T10-243 @1796544460 (sid 2539, child 2a3f9782 — 8 s SAU requeue #197)**;
  T7-243 chỉ thấy 12 lần vì snapshot 05:54Z trước khi 3 spawn sau xuất hiện.
  **LƯU Ý attribution:** spawn T10-243 ghi dưới parent ee0bdf64 (worker GỐC) DÙ run đã
  requeue sang worker d5e4bca4 lúc 08:07:32Z — attribution spawn GIỮ worker gốc
  (giống T10-242 đợt trước). Worker mới d5e4bca4 spawn **0 lần**.
- Flag: KHÔNG (flag_disp −618,047 s; flag_sched −618 s — claimed 618 s trước
  budget-end). Họ CA GIỮ 53 = 29S/16T/8F. SUCCEEDED chain 5 → 6 (tiền lệ CA #65:
  run SUCCEEDED KHÔNG TÍNH VẪN NỐI CHUỖI). Parent quyết ở §14.2-244.

## §3. Run 8ca661ca (run này) — đang chạy; CA #76 cho T7-245

- Run 8ca661ca: rid `8ca661ca-4055-4c53-bcc9-35171ab885fd`; sched 1796556951 =
  11:35:51Z 06/12 (cron 18:35:51 +07 06/12 — run mở đợt 244); status
  **running** (chưa finished — chưa phán CA); attempt 1; worker
  `242fb20f-fd90-4298-9c14-0b11376c3bc8` (parent agent — worker của lượt mở đợt 244);
  gen HIỆN TẠI `cron_boot_523c5662ac38…` (boot #199 — gen BỊ VIẾT LẠI sau requeue #199;
  lúc mở gen `cron_boot_e2bc09581c9d4e…` của boot #198).
- Dispatch đúng giờ: dispatched eid 13703 @1796556951.029 = sched +0,029 s.
  Requeue sau reboot #199: eid 13712 @1796557773.733 = btime #199 + 49,733 s;
  dispatched eid 13713 @+49,805 s; reattached eid 13714 @+49,897 s.
  started_at_utc = 1796557773 (giờ requeue #199 — BỊ VIẾT LẠI; gốc 1796556951).
  claimed = sched (1796556951, chưa viết-lại — run đang chạy).
- **LƯU Ý MỚI:** worker_agent_id KHÔNG ĐỔI sau requeue #199 — vẫn 242fb20f
  (chỉ gen đổi) — GIỐNG requeue #196 (worker giữ ee0bdf64, chỉ gen đổi),
  KHÁC requeue #197 (worker đổi ee0bdf64 → d5e4bca4). T7 ghi nhận như quan sát DB,
  không suy diễn cơ chế; parent/T2 quyết có ảnh hưởng gì đến cách đếm worker sau requeue không.
- Worker 242fb20f spawn **12 lần** @1796557118 (11:38:38Z, sid 2541–2552) — 12 luồng
  đợt 244 (gồm T7-244 c5e2010b sid 2542; kiểm độc lập `agent.subagent_spawns`).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-245 kiểm lại.
  **CA #76 = run 8ca661ca.**

## §3b. Lượt hoãn 91a1de22 — SUCCEEDED cf 4 s, KHÔNG MỞ ĐỢT, KHÔNG CHIẾM SỐ CA

- Run 91a1de22: rid `91a1de22-a7e3-4c63-9006-3831ce412c32`; sched 1796546151 =
  08:35:51Z 06/12 (cron 15:35:51 +07 06/12 — lượt cron hoãn mở đợt 244 sang 18:35);
  status **succeeded**; attempt 1; `worker_execution_timed_out` false; worker
  `2867eb11-e940-4865-b497-436bcf12017e` (boot #197, gen `cron_boot_f874a7a1b7f742…`
  — CÙNG gen với worker mới của 73f196fd sau requeue #197).
- finished 1796546264 = 08:37:44Z — **113 s sau dispatch** (lượt ngắn, không mở đợt).
  claimed-cuối 1796546260 = finished − 4 s. **cf-cuối = 4 s < 60** — NẾU phán thì
  KHÔNG TÍNH (NHẠY): không viết-lại thì cf = 113 s (dispatch → finished) ≥ 60 (TÍNH).
- Dispatch đúng giờ: dispatched eid 13680 @1796546151.065 = sched +0,065 s.
  Succeeded event eid 13681 @finished + 0,074 s. Không có requeue (không có reboot
  trong 113 s chạy: #197 lúc 08:06:39Z trước dispatch, #198 lúc 11:33:27Z sau finished);
  started_at_utc = sched (KHÔNG bị viết-lại).
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796546263**
  (= finished − 1 s; producer 2867eb11, gen f874a7a1b7f742) — giống 7b70952e
  (signal @finished − 1 s), khác 73f196fd/e3573788 (@finished + 0 s).
  result_summary TỒN TẠI (719 ký tự) — KHÔNG mang narrative giả (xem §13).
  error_text NULL. Worker spawn **0 lần** — lượt hoãn, không mở luồng nào.
- **Đã viết-lại:** claimed-cuối 1796546260 ≠ dispatch/sched 1796546151 — claimed
  được viết lại về cuối (finished − 4 s). Không có event nào tại claimed (event gần nhất:
  dispatched 91a1de22 eid 13680 @−108,935 s; succeeded 91a1de22 eid 13681 @+4,074 s)
  → **trường hợp viết-lại-không-event thứ 27 (F-218)** — xem §9 (F-218 tính theo
  định nghĩa mẫu, không gắn với số CA).
- **claimed = finished − 4 s — NGOÀI mẫu (c2) 5..9 s** (4 < 5 — trường hợp sub-5
  ĐẦU TIÊN; T7 KHÔNG tự mở rộng khoảng — fail-closed). Parent quyết ở §14.2-244
  có mở (c2) thành 4..9 s không.
- **KHÔNG CHIẾM SỐ CA (quyết theo brief + aggregate):** số CA từ trước đến nay gắn theo
  run MỞ ĐỢT (CA #73/#74/#75 = run mở đợt 241/242/243); brief T7-244 + aggregate
  §14.2-243 (m) đều ghi "CA #76 = run mở đợt 244"; parent BIẾT lượt 15:35 không mở đợt
  (hoãn sang 18:35) khi viết brief. Run không mở đợt thì không có tiền lệ chiếm số
  (phantom không chiếm số vì cf không xác định — lý do khác, nhưng cùng cho thấy không phải
  mọi run đều chiếm số). **Nhánh phụ nếu parent đảo lại:** 91a1de22 = CA #76
  (KHÔNG TÍNH, NHẠY), 8ca661ca = CA #77, chuỗi nhạy 9 → 10, SUCCEEDED chain 6 → 7,
  họ CA VẪN GIỮ 53 (cả hai đều KHÔNG TÍNH). T7 adopt theo brief, ghi riêng đầy đủ
  số liệu để parent quyết.

## §4. Cửa sổ CA 7 ngày — 56 run; chuỗi A 13 dòng (5S/5T/3F, tổng 9.298)

- Cửa sổ định nghĩa [max−604800, max] = [1795952151, 1796556951] (max = sched
  run 8ca661ca, đang chạy). **56 run** (was 56 — +2 vào (91a1de22, 8ca661ca), −2 prune
  (0e4c4886, 1d108d63), 73f196fd cập nhật finished/claimed/started; 268 vẫn chưa tạo). Span max−min =
  **604.800 s CHÍNH XÁC** (mô hình "min = max − 604.800" GIỮ — xem §10).
- Min ec1d607c (1795952151) MỚI — ở đúng max−604800; 0e4c4886 (1795930551) +
  1d108d63 (1795941351) ĐÃ BỊ PRUNE (0 hàng lúc kiểm lại ~11:44Z — prune trong ~8 phút
  sau khi biên cửa sổ dịch, NHANH HƠN đợt 243 ~16–18 phút, xem §10). Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **13 dòng, 5S/5T/3F, tổng 9.298**
  (KHÔNG ĐỔI so với đợt 243 — prune chỉ mất 2 run sub-60; 73f196fd cf 5 + 91a1de22 cf 4
  đều sub-60, không vào A). AX (gồm cancelled): 14 dòng, tổng 10.430 (KHÔNG ĐỔI).
  Sub-60 (không cancelled): **23 run, tổng 228** (was 23 / 264 — −8 (0e4c4886) −37 (1d108d63)
  +5 (73f196fd) +4 (91a1de22)). Tổng cf toàn cửa sổ: **10.658** (= 9.298 + 228 + 1.132;
  chuyển: 10.694 − 36).
- Flag: theo dispatch 0 run (GIỮ); theo sched 3 run
  (c3b94057 +104; 76b53138 +145; 2b7decfc +457 — was 4, −1: 0e4c4886 +944 bị prune).
  Min mới ec1d607c KHÔNG flag theo cả 2 cách (−137,131/−137 — KHÁC 0e4c4886 trước:
  flag theo sched +944). 73f196fd KHÔNG flag (−618,047/−618); 91a1de22 KHÔNG flag
  (−10.691,065/−10.691); 8ca661ca KHÔNG flag (đang chạy).

## §5. Phantom 18 + run 268 VẪN KHÔNG CÓ HÀNG + 0e4c4886/1d108d63 BỊ PRUNE

- Phantom (claimed null): **18** = 15 cũ 241–258 + 265/266/267 (GIỮ — tập hợp
  giống hệt đợt 237/240/241/242/243; KHÔNG có backfill claimed mới giữa đợt 243 và 244).
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA (run 73f196fd = CA #75).
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — query job_runs theo scheduled_for_utc=1796416551 trên MỌI
  job_id = 0 hàng (đọc tươi 11:38Z); không có event nào trong slot
  20:35:51Z 04/12 (nằm trong gap #25 đợt 232, 17:35:51Z → 23:41:41Z);
  scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill sau khi
  hồi sinh (run c2d2b185 sched 23:35:51Z CÓ hàng). Kết luận: **hàng 268
  KHÔNG BAO GIỜ được tạo** (khác phantom — phantom CÓ hàng); không thể khôi
  phục từ DB; parent/T10 ghi nhận (parent ghi nhận ở (l)-242). Run 268 KHÔNG đếm là phantom, không
  chiếm số CA.
- **0e4c4886 + 1d108d63 BỊ PRUNE:** query job_runs theo run_id LIKE = 0 hàng
  (đọc tươi ~11:44Z) — 2 run min cũ của đợt 243, sched nằm DƯỚI biên
  mới 1795952151 (thấp hơn 10.800 s / 1 slot). **LƯU Ý MỚI về độ trễ prune:**
  biên cửa sổ dịch lúc 11:35:51Z, hàng đã mất lúc kiểm ~11:44Z — prune trong ~8 phút,
  NHANH HƠN đợt 243 (~16–18 phút) và ngang đợt 242 (~5–10 phút). Cơ chế prune
  VẪN CHƯA XÁC ĐỊNH chi tiết — nay biết thêm: độ trễ thay đổi theo đợt (5–18 phút).
  a8d80553 VẪN 0 hàng (kiểm lại độc lập ~11:44Z) — prune đợt 241 đứng.

## §6. OUTAGE — cửa sổ đợt 243 ĐẦY ĐỦ: CÓ MỚI #20 (gap max 6.597,722 s)

- Cửa sổ: dispatch run 73f196fd (eid 13644 @1796535351.047) → dispatch run
  8ca661ca (eid 13703 @1796556951.029). Span **21.599,982 s = 5h59m59,982s**
  (6h — 2 slot 3h vì đợt 244 hoãn 1 slot; cả hai dispatch đều đúng giờ +0,047/+0,029 s,
  chênh nhau −0,018 s).
- Events: **60 event** (eid 13644–13703), **22 nhóm, 21 gap l2f**:
  [362,998 / 219,891 / 264,362 / 1.535,495 / 1.579,779 / 219,777 / 1.800,037 /
  1.579,861 / 219,903 / 1.318,294 / 481,490 / 604,222 / 612,682 / 113,009 / 249,953 /
  219,841 / 1.799,999 / 1.579,860 / 225,704 / **6.597,722** / 12,684].
  **Gap max 6.597,722 s; 1 gap > 1.900 s; 3 gap > 1.600 s** (1.800,037 /
  1.799,999 — nhịp danh nghĩa HB→HB ~1.800 s; 6.597,722 — OUTAGE MỚI). SQL lag()
  độc lập: **6.597,721613 s — KHỚP l2f** (raw max = grouped max — gap không có
  event bên trong; eid liên tục 13644–13703, không mất event giữa).
- Nhóm [13643, 13644] cắt ngang cutoff đầu (reconciled 13643 @1796535351.023,
  0,024 s trước dispatch) — 13643 thuộc cửa sổ đợt 242 theo quy ước nhóm (giống các
  đợt trước). Nhóm [13702, 13703] cắt ngang cutoff cuối (reconciled 13702
  @1796556951.016, 0,013 s trước dispatch 8ca661ca) — 13702 thuộc cửa sổ này
  theo quy ước nhóm.
- **OUTAGE MỚI #20:** gap 6.597,722 s (HB succeeded eid 13696 @09:45:40Z →
  reconciled eid 13697 @11:35:38Z) — vượt ngưỡng 1.900 s gấp 3,47 lần. Reboot
  #197→#198 lúc 11:33:27Z nằm trong gap: VM chết trong khoang (09:45:40Z, 11:33:27Z]
  — bằng chứng sống cuối trên #197: HB succ 09:45:40Z (event) + T10-243 viết aggregate
  08:24:31Z + run 91a1de22 finished 08:37:44Z; scheduler hồi sinh +131,193 s sau btime
  #198 (event đầu 11:35:38Z). Downtime ước tính: event cuối → btime #198 =
  6.466,528 s (~1h47m47s không event). Đây KHÔNG phải reboot-thường (reboot #195/#196
  hồi sinh trong ~50 s, gap quanh reboot < 1.300 s).
- Hậu quả trong cửa sổ: **2 slot HB MẤT** (không có hàng job_runs: 10:20:50Z +
  10:50:50Z); FP-17 (sched 10:41:54Z) trễ 3.224 s (finished 11:35:38Z — chạy bù sau khi
  scheduler hồi sinh); HB 09:50:50Z trễ 6 s (finished = sched − 310 thay vì −316 —
  HB TRỄ ĐẦU TIÊN kể từ đợt 236, báo hiệu VM sắp chết); HB 11:20:50Z trễ 888 s
  (finished 11:35:38Z = sched + 888).
- Tương quan độc lập (DRAFT T56-244, đọc lúc 11:49Z): POSTBOOT #197 = UNDETERMINED
  (không có poll nào từng chạy trên #197; apt history 0 Start-Date + dpkg.log 0 dòng
  trong đời #197; 0 file round243-*/ có mtime trong đời #197) — #197 gần như chắc chắn
  trần/không hoạt động phần lớn đời; watcher-243 chết 08:06:39Z cùng reboot #196→#197,
  không watcher nào trong đời #197 — phù hợp gap event 09:45:40Z → 11:35:38Z là
  downtime THẬT, không phải thiếu event.
- Reboot #196→#197 (08:06:39Z) nằm trong gap 1.318,294 s (HB 07:45:34Z → requeue #197
  08:07:32Z) — scheduler hồi sinh +53,406 s sau btime; KHÔNG mất slot nào
  (HB 08:15:34Z đúng giờ, FP-15 08:41:54Z đúng giờ); KHÔNG phải outage (gap < 1.900 s).
  Reboot #195→#196 (05:49:08Z) nằm trong gap 264,362 s — đã phán đợt 243: KHÔNG phải outage.
- Slot-health: HB **8/12 đúng giờ** (−316 s) + 1 trễ 6 s + 1 trễ 888 s + 2 mất;
  DR **0/6 slot** (06:00/07:00/08:00/09:00/10:00/11:00Z — chết); FP
  **5/6 slot đúng giờ** (feed-pulse-12/13/14/15/16; finished = sched) + 1 trễ 3.224 s (FP-17).
  Cửa sổ **KHÔNG LÀNH** — chuỗi slot-lành **0 → 0 (GIỮ 0)**. Lũy kế
  HB **923 → 932** (9 run mới sau sơ bộ); DR **482 → 482** (GIỮ — 0 run).
  **Tổng outage 19 → 20.**

## §7. OUTAGE — cửa sổ đợt 244 SƠ BỘ: KHÔNG CÓ MỚI (gap max 1.560,235 s)

- Cửa sổ SƠ BỘ: dispatch run 8ca661ca (eid 13703 @1796556951.029) → event mới
  nhất lúc snapshot 12:26Z (eid 13717 @1796559334.295). Span **2.383,266 s =
  39m43,266s** (đợt 244 vẫn đang chạy; T7-245 hoàn thiện cửa sổ này).
- Events: **15 event** (eid 13703–13717), **5 nhóm, 4 gap l2f**:
  [363,664 / 213,776 / 238,424 / 1.560,235].
  **Gap max 1.560,235 s; 0 gap > 1.900 s.** Gap 238,424 s (HB 11:45:35Z →
  requeue #199 11:49:33Z) chứa reboot #198→#199 lúc 11:48:44Z — scheduler hồi
  sinh +49,733 s sau btime; KHÔNG mất slot nào tới lúc snapshot (HB 12:15:34Z
  đúng giờ −316; FP-18 11:41:54Z đúng giờ).
- Slot-health SƠ BỘ: HB **2/2** (slot 11:50:50Z ff82a229 finished = sched − 315 —
  lệch +1 s so với mẫu −316, tính đúng giờ; slot 12:20:50Z d69517e3 finished =
  sched − 316 chính xác); DR **0/1** (slot 12:00Z — chết);
  FP **1/1 slot đúng giờ** (feed-pulse-18; finished = sched — NHƯNG chạy 2 lần,
  xem §13). Cửa sổ **KHÔNG LÀNH** (DR chết — 0 slot sống kể từ 01/12; cửa sổ chưa đầy đủ
  — T7-245 hoàn thiện). Lũy kế HB **932 → 934** (2 run mới trong cửa sổ sơ bộ);
  DR **482 → 482** (GIỮ — 0 run).
- **Tổng outage GIỮ 20** (19 → 20 do OUTAGE MỚI trong cửa sổ 243 ĐẦY ĐỦ; cửa sổ 244
  SƠ BỘ KHÔNG CÓ MỚI).

## §8. (m) thô — #196 (FINAL-eligible) + #197 (MỚI, FINAL-eligible) + #198 (RỖNG) + #199 (MỚI, chưa FINAL-eligible)

- **(m) #196 THÔ 50,529 / 50,593 / 50,635 ms.** Requeue eid 13651
  @1796536198.529 = btime #196 + 50,529 s; dispatched eid 13652 @+50,593 s;
  reattached eid 13653 @+50,635 s (run 73f196fd — bị requeue sau reboot #196
  GIỮA ĐỢT 243). Run ĐÃ FINISHED SUCCEEDED → FINAL-eligible → T2-244 chốt FINAL #196
  (parent (m)-243 đã giao).
- **(m) #197 THÔ MỚI 53,406 / 53,511 / 53,558 ms.** Requeue eid 13672
  @1796544452.406 = btime #197 + 53,406 s; dispatched eid 13673 @+53,511 s;
  reattached eid 13674 @+53,558 s (run 73f196fd — bị requeue LẦN 2 sau reboot #197
  TRONG LÚC T10-243 đóng). Run ĐÃ FINISHED SUCCEEDED → FINAL-eligible → T2-244 chốt
  FINAL #197. Requeue #197 **CHẬM NHẤT trong #192–#197** (+53,406 s — chậm hơn #192
  +51,405 s, #194 +50,565 s, #196 +50,529 s, #195 +50,464 s; #193 +41,430 s nhanh nhất).
  CHỈ run 73f196fd requeue trong [btime #197, +600 s] — leg #197 duy nhất, không nhầm run.
- **(m) #198 RỖNG.** KHÔNG có requeue nào trong [btime #198, +600 s] — không run nào
  nằm ngang reboot #198 (73f196fd finished 08:25:38Z, 91a1de22 finished 08:37:44Z, đều
  TRƯỚC btime #198 11:33:27Z; 8ca661ca dispatch 11:35:51Z SAU btime #198). Ledger xác nhận:
  event requeue gần nhất trước #198 là eid 13672 (#197), tiếp theo là eid 13712 (#199).
- **(m) #199 THÔ MỚI 49,733 / 49,805 / 49,897 ms.** Requeue eid 13712
  @1796557773.733 = btime #199 + 49,733 s; dispatched eid 13713 @+49,805 s;
  reattached eid 13714 @+49,897 s (run 8ca661ca — bị requeue sau reboot #199
  TRONG LÚC T7 chờ gate). Run ĐANG CHẠY (chưa finished) → CHƯA FINAL-eligible → T2-245
  chốt FINAL #199 sau khi run kết thúc. CHỈ run 8ca661ca requeue trong
  [btime #199, +600 s] — leg #199 duy nhất, không nhầm run.
- Ledger requeue: **8 event** requeued_after_restart (eid 13472 #189, 13552 #192,
  13576 #193, 13597 #194, 13621 #195, 13651 #196, 13672 #197, 13712 #199) —
  KHÔNG có event nào cho #198.
- **(m) #195 FINAL = 1** (parent CHẤP NHẬN ở (d)-243 — 3 legs 50,464/50,531/50,583 ms,
  eids 13621/13622/13623, run e3573788 duy nhất; n 96/113 → 97/114).
  **(m) #194 FINAL = 1** (parent CHẤP NHẬN ở (d)-242 — 3 legs 50,565/50,637/50,691 ms,
  eids 13597/13598/13599, run 7b70952e duy nhất).
  **(m) #193 FINAL = 1** (parent CHẤP NHẬN ở (d)-242 — 3 legs 41,430/41,484/41,517 ms,
  eids 13576/13577/13578, run 7b70952e duy nhất).
  **(m) #192 FINAL = 1** (đã chốt ở (d)-241 — 3 legs 51,405/51,455/51,496 ms,
  eids 13552/13553/13554, run fd0e55a1 duy nhất).
  **(m) #191 RỖNG FINAL + (m) #190 RỖNG FINAL + (m) #188 RỖNG FINAL** (đã chốt
  ở (d)-241; T7-244 xác nhận lại ledger lần 6 cho #188).
- **LƯU Ý PHƯƠNG PHÁP (quan trọng cho T2-244/T2-245):** query cột
  started_at < btime < finished_at trả **0 hàng cho cả #196, #197 lẫn #199** — vì started_at_utc
  BỊ VIẾT LẠI về giờ requeue (73f196fd: 1796544452 sau #197; 8ca661ca: 1796557773 sau #199).
  Cột started/finished KHÔNG dùng được để phán "nằm ngang"; phải dùng event (dispatched trước btime +
  requeue sau btime + finished sau btime) như trên. 73f196fd NẰM NGANG reboot #196 VÀ #197 theo
  EVENT → T2-244 có thể chốt FINAL #196 = 1 và FINAL #197 = 1. 8ca661ca NẰM NGANG reboot #199
  theo EVENT (dispatched trước btime + requeue sau btime + chưa finished) → T2-245
  xác minh finished trước khi chốt FINAL #199.
- **n (m): 97/114 sau (d)-243** (parent chấp nhận #195: 96/113 → 97/114);
  nếu T2-244/parent-244 chốt FINAL #196 = 1 + FINAL #197 = 1 → 99/116 — T2 QUYẾT, T7 chỉ giao số thô +
  tính FINAL-eligible.
- **(m) #189 FINAL = 1** (đã chốt ở (d)-241 — 3 legs 43,046/43,108/43,171 ms,
  eids 13472/13473/13474, run 8bdc2bf4 duy nhất). **(m) #187 FINAL = 1**
  (đã chốt ở (d)-240 — 3 legs 47,496/47,565/47,601 ms).
  **(m) #186 FINAL = 1** (đã chốt ở (d)-237 — n 90/107 → 91/108).
  **(m) #185 RỖNG** (đã có từ T7-235 — FINAL #185 = RỖNG ở (d)-235).
  **(m) #184 FINAL = 1** (đã chốt ở (d)-235 — 3 legs 43,015/43,101/43,147 ms).
- Tuổi thọ: #195 sống **7.969 s**; #196 sống **8.251 s**; #197 btime-span **12.408 s**
  (CAVEAT: VM không phản hồi ~6.467 s cuối đời — uptime THẬT không xác định);
  #198 sống **917 s — NGẮN NHẤT từ trước đến nay** (trước đó ngắn nhất #194: 7.111 s);
  #199 uptime 2.274 s lúc snapshot 12:26:38Z; reboot #198→#199 lần thứ 18 — KHÔNG lên kế hoạch.
- Đối chiếu T2-244: T2-244 có script (round244-t2/, 11:41–11:42Z) nhưng CHƯA công bố số
  (m) lúc T7 kiểm (~11:44Z, grep 0 kết quả) — T7 giao số thô, T2 đối chiếu sau.
  LƯU Ý ĐƠN VỊ: T7 viết **ms** (T2-243 ghi "s" là SAI đơn vị, parent đính chính ở (n)-243).

## §9. F-218 — tổng 25 → 27; chuỗi liên tiếp 5 → 7; mẫu (c2) 6 → 7 (73f196fd); 91a1de22 NGOÀI (c2)

- Tổng trường hợp viết-lại-không-event **25 → 27** (run 73f196fd MỚI #26 +
  run 91a1de22 MỚI #27).
- **73f196fd là trường hợp thứ 26** (chuỗi 5 → 6): claimed-cuối 1796545533
  không có event nào — event gần nhất: HB succ eid 13677 @−598,873 s;
  succeeded 73f196fd eid 13678 @+5,349 s.
- **91a1de22 là trường hợp thứ 27** (chuỗi 6 → 7): claimed-cuối 1796546260
  không có event nào — event gần nhất: dispatched 91a1de22 eid 13680 @−108,935 s;
  succeeded 91a1de22 eid 13681 @+4,074 s.
- 27 trường hợp tích lũy: 228, 229, 230, 232, 233, 234, 235, 236, 237, 238,
  239, 259, 260, 261, 262, 263, c2d2b185, 7f614cad, c1d8e8b8, 917d0ef6, 4b8f96db,
  7d25f2d2, fd0e55a1, 7b70952e, e3573788; nay thêm 73f196fd = 26, 91a1de22 = 27.
- Run 264 VẪN KHÔNG phải trường hợp (claimed = dispatch; event dispatched
  eid 13256 @claimed+0,066 s TỒN TẠI).
- **Khoảng mẫu (c2) GIỮ 5..9 s** (parent MỞ RỘNG ở (c)-242; T7 KHÔNG tự
  mở rộng khoảng là đúng — fail-closed). **73f196fd THUỘC mẫu (c2)**: claimed =
  finished − 5 s — trường hợp (c2) thứ 7 (c2d2b185 −8 s; 917d0ef6 −7 s; 4b8f96db −8 s;
  fd0e55a1 −6 s; 7b70952e −9 s; e3573788 −7 s; 73f196fd −5 s).
  **91a1de22 NGOÀI mẫu (c2)**: claimed = finished − 4 s (4 < 5 — trường hợp sub-5
  ĐẦU TIÊN); parent quyết có mở (c2) thành 4..9 s không. 8ca661ca chưa có claimed-cuối
  (đang chạy) — T7-245 kiểm.

## §10. F-219 — ec1d607c SỐNG ở đúng max−604800; luật "<" THẮNG

- **ec1d607c (min mới, sched 1795952151) SỐNG ở đúng max−604800**
  (sched 1795952151 = 1796556951−604800 chính xác) → luật "<" dẫn **19–3
  (22 đợt)**; thắng lại sau lần thua duy nhất đợt 234 (ac333976 bị prune);
  đợt 243 luật "<" cũng thắng (0e4c4886 sống ở biên).
- **2 run BỊ PRUNE (cửa sổ):** 0e4c4886 (min cũ, sched 1795930551) + 1d108d63
  (sched 1795941351) — nằm dưới biên mới 1795952151 (thấp hơn 10.800 s / 1 slot) →
  bị prune (query = 0 hàng lúc kiểm lại ~11:44Z). **LƯU Ý MỚI về độ trễ prune:**
  biên cửa sổ dịch lúc 11:35:51Z, hàng đã mất lúc kiểm ~11:44Z — prune trong ~8 phút,
  NHANH HƠN đợt 243 (~16–18 phút) và ngang đợt 242 (~5–10 phút). Cơ chế prune
  VẪN CHƯA XÁC ĐỊNH chi tiết — nay biết thêm: độ trễ thay đổi theo đợt (5–18 phút).
- **Mô hình "min = max − 604.800" GIỮ** (span 604.800 s chính xác; 2 run rời
  cửa sổ do cửa sổ dịch); cơ chế prune VẪN CHƯA XÁC ĐỊNH chi tiết.
- Thống kê bảng (đọc tươi 11:38Z–11:48Z): vcut_runs **56 hàng** [1795952151,
  1796556951] (was 56 [1795930551, 1796535351]; +2 vào (91a1de22, 8ca661ca), −2 prune
  (0e4c4886, 1d108d63), net 0); heartbeat_runs **225 hàng** [1795953050, 1796556050]
  (was 228 [1795931450, 1796536250]; −12 prune + 9 mới, net −3 — biên dịch đúng
  10.800 s / 6 slot, +9 slot mới (10:20/10:50Z mất hàng — xem §6)); dr_runs **43 hàng**
  với sched trong [1795952151, 1796556951] [1795953600, 1796119200] (was 49 với sched ≥
  1795930551; −6 do biên cửa sổ dịch, max KHÔNG ĐỔI); events **1.452 hàng**,
  min_eid 12.260 (was 12.171, +89), max_eid 13.711 (was 13.653, +58; net −31 =
  −89 prune đầu thấp + 58 mới — đọc trước 6 event mới 13712–13717; max lúc snapshot
  12:26Z là 13.717); terminal_signals **31 hàng** (was 32; +2 mới là signal
  73f196fd @1796545538 + signal 91a1de22 @1796546263, −3 prune đầu thấp; max ts 1796546263).

## §11. DR — VẪN TẮT (T56-244 đang poll POSTBOOT #198)

- Job `deterministic-doctor`: **enabled=false** (đọc tươi 11:38Z 06/12) —
  KHÔNG ĐỔI so với T7-237 §S5 / T7-240 / T7-241 / T7-242 / T7-243. next_run_at_utc 1796288400 (09:00:00Z
  03/12 — ĐÃ QUÁ HẠN); last_run/last_success 1796119200 (10:00:00Z 01/12);
  fails 0; updated 1796298100; blocked NULL.
- DR job_runs: **43 hàng** với sched trong [1795952151, 1796556951], max sched 1796119200 —
  KHÔNG có run DR mới (was 49 hàng với sched ≥ 1795930551 — −6 do biên cửa sổ dịch, max KHÔNG
  ĐỔI).
- **round244-t56/ ĐÃ TỒN TẠI** lúc T7 kiểm (~11:43Z): DRAFT_LIMITS.md + nohup-198.log +
  replay-watch-244.log/.sh + t5/t56-postboot-poll0-3ac284a3.log (816 B) — T56-244 đang poll
  POSTBOOT #198; replay-watch poll dpkg_lines=1519, md5 c794a6a5 ổn định 11:43–11:45Z trên #198.
  **POSTBOOT #198 poll0 SƠ BỘ PASS** (theo DRAFT T56-244, đọc lúc 11:49Z): watcher-244 check-only
  11:39:15Z (boot+5m48s) exit 0, 816 B / `58dec6f0` + poll0 tay T56 ~11:40Z exit 0,
  byte-identical — PASS wrapper K1 + PASS libs đủ 5 lib + PASS GST 269 plugin isomp4 + libav +
  PASS apt đủ 13 package; poll1 chính thức chạy ~12:10Z — verdict thuộc T56-244, T7 chỉ ghi nhận.
  **POSTBOOT #196 = FAIL + #197 = UNDETERMINED** (theo DRAFT T56-244 — verdict của T56;
  #196: poll0 sơ bộ FAIL + corroboration toàn diện; #197: không có poll nào từng chạy trên #197).
- Hồi sinh VẪN BỊ CHẶN đối với T7 (không có đường ghi: cron tools cấm + không
  CLI + DB chỉ đọc); cần parent/main agent bật enabled=true cho job
  deterministic-doctor qua quản lý job của scheduler. Bảo vệ đồng bộ VẪN XONG
  (25/26 job cùng source vẫn chạy — theo T56-233; T7-244 không kiểm lại, ghi
  theo hồ sơ).

## §12. Gate W1/DECODE — T7-244: 0 vi phạm (1 cửa DECODE, T7 CHỜ)

- **DECODE: 1 cửa mở trong lúc T7 làm việc, T7 CHỜ — 0 vi phạm.** Marker
  `hidden_files/DECODE-MEASURING` xuất hiện ~11:50Z (mtime 11:51Z), gỡ trước 12:26:15Z
  (~35 phút). Lần ghi đầu của T7 (appendix244.py chunk 1) **BỊ GATE CHẶN 11:50Z
  (abort, KHÔNG ghi gì)**; T7 chờ, kiểm lại marker mỗi 5 phút (11:55Z/12:00Z/12:06Z/
  12:11Z/12:16Z/12:21Z đều CHẶN), đến 12:26Z marker gỡ mới bắt đầu ghi. Reboot #198→#199
  lúc 11:48:44Z rơi vào 2 phút TRƯỚC khi cửa mở (marker xuất hiện 11:50Z, sau reboot) —
  cửa mở trên boot #199; T7 ghi nhận như quan sát, không suy diễn ai đo.
- **W1: 0 vi phạm.** Không quan sát cửa W1 nào trong lúc T7 làm việc (không
  thấy W1-ACTIVE ở bất kỳ lần kiểm nào 11:38Z–12:27Z).
- Mọi lần ghi (appendix244.py x4 chunk + chạy ra appendix244.txt, LIMITS này + .done + paths)
  đều kiểm gate 8 marker sạch trong CÙNG 1 lệnh exec với lệnh ghi (abort nếu marker hiện),
  theo quy tắc mới từ 235 (kiểm theo từng pha/lần chạy) + bài học F-234-T7-1/T7-2
  (không dùng file tool riêng cho lần ghi).
- Mọi lần ghi đều là heredoc <1 s (kiểm → ghi cách nhau <1 s, không có bước dài
  ở giữa) nên kiểm-gộp-ghi là chặt nhất có thể đối với T7; T7 áp dụng đúng tinh
  thần bài học F-236-T4-13 (không để bước dài nằm giữa kiểm và ghi) và kiểm lại
  marker sau mỗi lần ghi.
- **T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE; KHÔNG tự phán thay parent.**
  Parent phán ở §14.2-244.
- Các lần kiểm gate của T7 (8 marker: repo W1-ACTIVE + hidden W1-ACTIVE +
  round244-t4 W1-ACTIVE + round244-t4 DECODE-MEASURING + hidden
  DECODE-MEASURING + repo DECODE-MEASURING + repo docs DECODE-MEASURING +
  repo hidden_files DECODE-MEASURING): 11:38Z SẠCH (lúc bắt đầu — boot #198 xác minh);
  11:50Z CHẶN (DECODE-MEASURING hiện — abort, không ghi); 11:55Z/12:00Z/12:06Z/12:11Z/
  12:16Z/12:21Z CHẶN (chờ); 12:26Z SẠCH (marker gỡ — bắt đầu ghi; boot #199 xác minh);
  lúc ghi LIMITS này SẠCH (kiểm gate sạch trong CÙNG 1 lệnh exec với lệnh ghi,
  abort nếu marker hiện).

## §13. Sự kiện ngoại lệ — summary 73f196fd + 91a1de22 SẠCH + FP-18 chạy 2 lần + đính chính giờ btime #199

- **result_summary của run 73f196fd SẠCH (không mang narrative giả):**
  "Đợt 243 VCut đã đóng hoàn chỉnh ở cấp cron: 12/12 cờ đã xác minh trên đĩa, T10-243 tổng hợp
  aggregate 56.653 B / `90e6ca38`, 261 dòng với §14.2 để trống cho parent. Kiểm đếm độc lập khớp số
  T10: 13/39/39/34, lũy kế 1.430/4.382/3.937/3.721, chờ push 204–243 = 493/2.454/2.354/2.314,
  tổng 1–243 = 2.078/10.252/6.704/6.704. ... Reboot mới #196→#197 xảy ra 08:06:39Z trong lúc
  T10 đóng (btime 1796544399, boot_id `dfaf90ba-...`), lần thứ 16 liên tiếp; số đếm không ảnh
  hưởng. agg-242 và GAP không đổi. ..." — KHỚP hồ sơ T10-243 + agg-243 TRƯỚC khi parent viết
  §14.2 (56.653 B / 90e6ca38, 261 dòng, §14.2 TRỐNG — đúng trạng thái lúc T10 đóng 08:24:31Z;
  parent sau đó đóng thành 85.132 B / 02c93467, 279 dòng, 17 bullet); KHÔNG nhận §14.2,
  KHÔNG có "RE-CLOSE"/pre-fill. Terminal-signal message trùng nội dung này (888 ký tự).
  T7 dùng làm nguồn phụ; verdict chỉ dùng job_runs/events/signals.
- **result_summary của run 91a1de22 SẠCH (không mang narrative giả):**
  "Lượt cron 15:35 +07 06/12: Đợt 243 đã đóng ở cấp vòng lặp (aggregate 56.653 B / `90e6ca38`,
  13/39/39/34, chờ push 204–243 = 493 batch). §14.2-243 vẫn trống — parent đang đóng đợt 243 ở
  main chat (prep agent `cb1850a2` đang chạy; script đếm đã có nhưng bản nháp quyết định chưa về).
  Đợt 244 không mở trong lượt này: kiểm đĩa thấy agg-243/GAP không đổi, không có thư mục
  `round244-*`, không có closer cạnh tranh, không có `round-in-progress.md`; hoãn mở sang lượt
  18:35 để brief đợt 244 có thể trích quyết định ADOPTED từ §14.2-243 và tránh va chạm với swap.
  Boot hiện tại #197 (btime 1796544399). ..." (719 ký tự) — KHỚP trạng thái đĩa lúc đó
  (lúc 15:35 +07 chưa có thư mục round244-* nào; prep cb1850a2 đúng là agent của parent);
  KHÔNG nhận §14.2, KHÔNG có "RE-CLOSE"/pre-fill. T7 dùng làm nguồn phụ.
- **FP-18 CHẠY 2 LẦN (ghi nhận, xem §7):** feed-pulse-18 dispatched 2 lần trong 5,6 s
  (606b223d @11:41:55Z + fcaca58c @11:42:00Z, cả hai SUCCEEDED; job_runs có 2 hàng sched
  1796557314 + 1796557317); job_runs cho thấy FP-18 cũng có 2 hàng/ngày trong 6 ngày trước
  — mẫu chạy-trùng LẶP LẠI của slot 11:41:54Z; FP-12..17 chỉ chạy 1 lần/ngày hôm nay.
  Slot-health tính theo SLOT (FP-18 = 1/1). T7 ghi nhận như quan sát DB, không suy diễn
  cơ chế; parent/T2 quyết có phải lỗi scheduler không.
- **Attribution spawn T10-243 + T01-243-GAP + P1-243-redo (quan sát DB, xem §2):** 3 spawn
  sau 12 luồng đợt 243 ghi dưới parent_agent_id ee0bdf64 (worker GỐC) DÙ run đã requeue
  (sang d5e4bca4 lúc 08:07:32Z) — attribution spawn GIỮ worker gốc; T7 ghi nhận như quan sát,
  không suy diễn cơ chế; parent/T2 quyết có ảnh hưởng gì đến cách đếm spawn sau requeue không.
  Không ảnh hưởng verdict CA #75 (spawn count chỉ là bằng chứng phụ).
- **ĐÍNH CHÍNH GIỜ BTIME #199 (T7 tự phát hiện, đã sửa TRƯỚC khi nộp cờ):** lúc snapshot
  lại 12:26Z, T7 tính nhẩm btime #199 = 1796557724 thành "12:08:44Z" (SAY — cộng nhầm ~20 phút);
  kiểm lại bằng python từ epoch: 1796557724 − 1796556951 (11:35:51Z) = 773 s = 12m53s →
  **11:48:44Z mới đúng** (khớp requeue #199 @11:49:33Z = btime + 49,733 s và uptime #199
  2.274 s lúc 12:26:38Z). T7 đã sửa mọi chỗ ghi "12:08:44Z"/"12:09:33Z"/"~876 s" trong
  appendix + LIMITS này TRƯỚC khi nộp; số epoch (btime, legs (m), gap) vốn đã đúng nên
  không ảnh hưởng verdict nào. Bài học: giờ wall-clock tính từ epoch PHẢI kiểm bằng python,
  không tính nhẩm — nhất là khi epoch gần mốc giờ.
- **GAP §171 ĐÚNG** — KHÔNG cần đính chính (T01-244 append 11:42Z theo §14.2-243 bản parent
  thật; §171 khớp hồ sơ parent: ĐỢT SẠCH #27, tổng điền sẵn GIỮ 38, chuỗi khớp parent-243 = 21,
  agg-243 85.132 B / 02c93467, 279 dòng, 17 bullet (a)–(q)).

## §14. Ghi chú + nguồn

- Boot #199 xác minh trực tiếp trên đĩa (btime 1796557724, boot_id
  `6aef000a-3fca-4f9c-91e4-351504836055`); #198 sống 917 s — NGẮN NHẤT; #197 btime-span
  12.408 s (CAVEAT downtime cuối đời); #196 sống 8.251 s;
  reboot #198→#199 lần thứ 18 — KHÔNG lên kế hoạch;
  reboot xảy ra 2 phút TRƯỚC khi T7 bị gate chặn lần đầu (11:50Z) — T7 phát hiện khi
  snapshot lại lúc 12:26Z; phiên T7 tự sống sót qua reboot (reattach trên #199).
  boot_id #198 `3ac284a3-…` do T7 xác minh trực tiếp lúc 11:38Z (khớp selfcheck T01-244 11:39:02Z);
  boot_id #197 `dfaf90ba-…` do T10-243 xác minh trực tiếp lúc 08:16Z;
  boot_id #196 `a8b69959-…` do T7-243 xác minh trực tiếp;
  boot_id #195 `9356c9d6-…` do T7-243 xác minh trực tiếp lúc 05:42:15Z.
- Nguồn chuẩn: §14.2-243 BẢN PARENT (17 bullet (a)–(q), aggregate 85.132 B /
  `02c93467`, 279 dòng, parent đóng trong main chat lượt 15:25 +07 06/12, ĐỢT SẠCH #27,
  tổng điền sẵn GIỮ 38); T7 dùng (c)/(d)/(l)/(m)/(n)/(p)/(q) làm chuẩn.
  Số ADOPTED: đợt 243 = 13/39/39/34; 111–243 = 1.430/4.382/3.937/3.721;
  chờ push 204–243 = 493/2.454/2.354/2.314; tổng 1–243 = 2.078/10.252/6.704/6.704.
  Chuỗi khớp (q): parent-242 = 19, T10-243 = 20, parent-243 = 21 → T10-244 = 22.
  Đợt 238 + 239 MẤT LƯỢT — KHÔNG phán đợt sạch/pre-fill cho 238/239 (GAP §169).
  Đợt 244 đang chạy (§14.2-244 TRỐNG — T10-244 chưa đóng).
- Hạn nộp cờ: trước ~14:35Z 06/12/2026 (hạn cứng đợt 14:35:51Z). T7 nộp cờ lúc
  ~12:32Z 06/12/2026 — trong hạn (chậm hơn thường lệ ~25 phút do CHỜ cửa DECODE 11:50Z–12:26Z).
- File đổi: `docs/PHASE9_ROUND244_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round244-t7/appendix244.py` + `appendix244.txt` (211 check,
  0 FAIL). Paths: `phase9-round244-t7.txt` (2 entry). KHÔNG PUSH.
