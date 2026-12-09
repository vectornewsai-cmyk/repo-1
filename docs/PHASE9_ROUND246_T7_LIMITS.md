# PHASE9 ROUND 246 — T7 LIMITS (CA / OUTAGE)

Đợt 246 — đợt thứ 54 thực chạy theo hướng mới (mở lượt cron 06:35:51 +07 07/12/2026,
run d93170b1, trên boot #204 sau reboot #203→#204 lúc 23:28:35Z 06/12, ~7 phút trước khi đợt mở;
reboot #204→#205 lúc 23:45:21Z GIỮA ĐỢT).
Boot hiện tại #205 (btime ≈ 1796600721 = 23:45:21Z 06/12, boot_id `27c587da-…` — T7 xác minh
trực tiếp từ /proc/uptime + /proc/sys/kernel/random/boot_id; uptime 3.548 s lúc snapshot 00:44:29Z).
Nguồn: muse.db đọc tươi 23:40Z 06/12 – 00:44Z 07/12/2026 (job_runs / scheduler.events / jobs /
terminal_signals / subagent_spawns / agents).
Phương pháp kế thừa appendix245.py (chuỗi A, DISP, l2f appendix209).
Tự kiểm đầy đủ trong `hidden_files/round246-t7/appendix246.py`
(180 check, 0 FAIL) + `appendix246.txt`.

## §1. Verdict — CA #77 KHÔNG TÍNH (parent đã phán; T7 ghi nhận); 01f9f23f KHÔNG CHIẾM SỐ CA; CA #78 CHƯA PHÁN; OUTAGE MỚI #21

- **CA #77 = run 661f01ed SUCCEEDED cf 11 s → KHÔNG TÍNH (NHẠY) — parent ĐÃ PHÁN ở §14.2-245 (c);
  T7-246 chỉ GHI NHẬN formal (không phán lại).** Chuỗi nhạy **9 → 0 (tại #76, không nhạy) → 1
  (tại 661f01ed)**; chuỗi SUCCEEDED **6 → 0 → 1**; họ CA **53 → 54 = 29S/17T/8F** (GIỮ 54 —
  #77 KHÔNG TÍNH nên không thêm dòng). F-218 trường hợp thứ 30; (c2) GIỮ 5..9 s
  (661f01ed cf 11 s cũng ngoài — không chiếm số CA). Parent quyết ở §14.2-245.
- **LƯỢT CRON 03:35 +07 01f9f23f — SUCCEEDED cf 4 s, KHÔNG MỞ ĐỢT, KHÔNG CHIẾM SỐ CA**
  (ghi riêng, xem §3b). Run SUCCEEDED, cf-cuối 4 s, sub-5 — **NGOÀI mẫu (c2)** (trường hợp
  sub-5 thứ 2, sau 91a1de22). F-218 trường hợp thứ 31. Nhánh phụ nếu parent đảo lại:
  01f9f23f = CA #78 (KHÔNG TÍNH, NHẠY), d93170b1 = CA #79, chuỗi nhạy 1 → 2,
  SUCCEEDED chain 1 → 2.
- **CA #78 = run d93170b1 (run này) — CHƯA PHÁN** (đang chạy; dispatched đúng giờ
  +0,040 s; requeue sau reboot #205; T7-247 phán khi run kết thúc).
- **OUTAGE: CÓ MỚI #21 trong cửa sổ đợt 245 ĐẦY ĐỦ.** Gap max **10.647,766 s**
  ≈ 2h57m28s (20:38:08Z → 23:35:36Z) > ngưỡng 1.900 s; scheduler chết trong gap
  (5 HB slot + FP-03/04 mất, FP-05 + HB trễ cùng hồi sinh 23:35:36Z).
  Tổng outage **20 → 21**. HB **6/12 đúng giờ + 1 trễ + 5 mất**, FP **3/6 + 1 trễ + 2 mất**,
  DR **0/6 slot** — cửa sổ **KHÔNG LÀNH** (scheduler chết); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 944 → 951, DR 482 → 482.
- **(m) thô:** #202 **61,650 / 62,761 / 62,839 ms** (run 661f01ed ĐÃ FINISHED → FINAL-eligible,
  T2-246 chốt FINAL); #203 **46,051 / 46,100 / 46,140 ms** (run ĐÃ FINISHED →
  FINAL-eligible, T2-246 chốt FINAL); #204 **RỖNG**; #205 **≈ 64,291 / 64,491 / 64,593 ms
  — CHẬM NHẤT TỪ TRƯỚC TỚI NAY nếu xác nhận** (run d93170b1 đang chạy → chưa FINAL-eligible).
  n (m): 101/118 sau (m)-245.
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success
  1796119200; T56-246 chưa nộp gì — round246-t56/ trống lúc T7 kiểm ~00:00Z).
- **Gate T7-246: 0 vi phạm W1/DECODE của T7** (1 cửa DECODE mở 23:59:21Z–~00:39Z
  (~40 phút) trong lúc T7 làm việc — T7 CHỜ đến khi marker gỡ mới ghi; xem §11).
  T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán.

## §2. CA #77 — run 661f01ed SUCCEEDED, cf-cuối 11 s → KHÔNG TÍNH (NHẠY) — GHI NHẬN FORMAL

- Run 661f01ed: rid `661f01ed-5bde-4e58-bccc-b12f7fb8e1cc`; sched 1796578551 =
  17:35:51Z 06/12 (cron 00:35:51 +07 07/12 — run mở đợt 245); status **succeeded**;
  attempt 1; `worker_execution_timed_out` false; worker GỐC
  `579828b1-a192-4564-80f7-f9d221a5cfb0` (boot #201/#202, gen `cron_boot_9f7feec50de3…`) →
  worker SAU REQUEUE #203 `f29bf0d4-3094-47b8-8bf5-984a8b74f9eb` (boot #203, gen
  `cron_boot_f16b4305f01c48…` — gen + worker ĐỀU BỊ VIẾT LẠI sau requeue #203).
- finished 1796588426 = 20:20:26Z 06/12 — **KHÔNG phải 20:40:26Z** (xem §12 — T7 tự đính
  chính lỗi đọc giờ). claimed-cuối 1796588415 = 20:20:15Z — 11 s TRƯỚC finished.
  **cf-cuối = 11 s < 60 → KHÔNG TÍNH** (luật CA đứng: cf-cuối ≥ 60 mới TÍNH).
- Dispatch đúng giờ: dispatched eid 13771 @1796578551.065 = sched +0,065 s.
  Requeue sau reboot #202: eid 13778 @1796580134.650 = btime #202 + 61,650 s;
  dispatched eid 13779 @+62,761 s; reattached eid 13780 @+62,839 s.
  Requeue sau reboot #203: eid 13796 @1796586209.051 = btime #203 + 46,051 s;
  dispatched eid 13797 @+46,100 s; reattached eid 13798 @+46,140 s.
  **Run bị requeue 2 lần trong đợt 245** (sau #202 rồi #203 — giống 8ca661ca đợt 244
  bị requeue 2 lần sau #199 rồi #200).
  Succeeded event eid 13805 @finished + 0,023 s.
- **Terminal signal TỒN TẠI: `notify_main_agent` @1796588425**
  (= finished − 1 s; producer f29bf0d4, gen f16b4305f01c48)
  — worker sống đến cuối và gửi thông báo SUCCEEDED cho main agent. result_summary TỒN TẠI
  (1.611 ký tự) — MANG NARRATIVE GIẢ (xem §12). error_text NULL.
- **Đã viết-lại:** claimed-cuối 1796588415 ≠ dispatch 1796578551, ≠ requeue #202
  1796580134, ≠ requeue #203 1796586209 — claimed được viết lại về cuối
  (finished − 11 s). Không có event nào tại claimed (event gần nhất: succeeded HB
  eid 13804 @−280,919 s; succeeded 661f01ed eid 13805 @+11,023 s) → **trường hợp
  viết-lại-không-event thứ 30 (F-218)** — xem §8. **NGOÀI mẫu (c2)**
  5..9 s (11 > 9).
- **NHẠY:** viết-lại thì cf = 11 s (KHÔNG TÍNH); không viết-lại thì cf = 9.875 s
  (sched) / 9.874,935 s (dispatch) — cả hai ≥ 60 (TÍNH). Verdict đổi chiều theo viết-lại.
  Chuỗi nhạy đếm các verdict nhạy LIÊN TIẾP: **9 → 0 (tại #76, không nhạy) → 1
  (tại 661f01ed)** — KHỚP §14.2-245 (c).
- **SUCCEEDED chain 6 → 0 → 1** (CA #76 TIMEOUT đứt chuỗi; CA #77 SUCCEEDED nối lại 1) —
  KHỚP §14.2-245 (c).
- Họ CA **53 → 54 = 29S/17T/8F** (CA #76 TÍNH — thêm 1 dòng TIMEOUT; CA #77 KHÔNG TÍNH —
  không thêm dòng; GIỮ 54). Parent quyết ở §14.2-245.
- Worker gốc 579828b1 spawn **13 lần** — 12 luồng đợt 245 @1796578808 (sid 2557–2568) +
  spawn thứ 13 @1796586671 (19:51:11Z, sid 2569, child 32409d67 — khớp T10-245 closer;
  T7-245 kiểm lúc ~17:47Z chỉ thấy 12 vì spawn thứ 13 xảy ra sau đó; kiểm độc lập
  `agent.subagent_spawns` + `agent.agents` (kind subagent, parent 579828b1)).
  Worker mới f29bf0d4 spawn **0 lần**.
  **LƯU Ý attribution:** spawn thứ 13 (T10-245) ghi dưới parent 579828b1 (worker GỐC) DÙ run
  đã requeue sang worker f29bf0d4 lúc 19:43:29Z — attribution spawn GIỮ worker gốc
  (giống T10-244/T10-243/T10-242 đợt trước). **LƯU Ý MỚI:** worker ĐỔI trong đợt (579828b1 → f29bf0d4) — GIỐNG requeue #200 của
  8ca661ca (worker đổi), KHÁC requeue #199/#196 (worker giữ, chỉ gen đổi). T7 KHÔNG xác
  định được worker đổi ở requeue #202 hay #203 từ job_runs (chỉ thấy worker/gen HIỆN
  TẠI là của #203); ghi nhận như quan sát DB, không suy diễn cơ chế.
  **LƯU Ý MỚI (created_at):** worker mới f29bf0d4 có `created_at` = 1796588415
  (= claimed-cuối của 661f01ed, KHÔNG phải giờ requeue #202/#203); worker mới 1cef24ca
  của 8ca661ca cũng có `created_at` = 1796567862 (= claimed-cuối của 8ca661ca) — mẫu
  LẶP LẠI: created_at của worker sau requeue = claimed-cuối của run, không phải giờ
  requeue; T7 ghi nhận như quan sát, không suy diễn cơ chế.
  Parent quyết ở §14.2-245.

## §3. Run d93170b1 (run này) — đang chạy; CA #78 cho T7-247

- Run d93170b1: rid `d93170b1-17f8-4b60-93d7-f07140f7da9d`; sched 1796600151 =
  23:35:51Z 06/12 (cron 06:35:51 +07 07/12 — run mở đợt 246); status **running**
  (chưa finished — chưa phán CA); attempt 1; worker
  `d5121c69-cf78-4831-a8cf-0fd15d69c450` (parent agent — worker của lượt mở đợt 246);
  gen lúc dispatch `cron_boot_90164a9344eb45` (boot #204) → gen HIỆN TẠI
  `cron_boot_d61930a3922049` (boot #205 — gen BỊ VIẾT LẠI sau requeue #205).
- Dispatch đúng giờ: dispatched eid 13815 @1796600151.040 = sched +0,040 s.
  Chưa có requeue nào khác (chỉ 1 requeue sau reboot #205).
  started_at_utc = 1796600785 (giờ requeue #205 — BỊ VIẾT LẠI; gốc 1796600151).
  claimed VẪN = sched (1796600151, chưa viết-lại — run đang chạy).
- Requeue sau reboot #205: eid 13822 @1796600785.553 = btime #205 + ~64,291 s;
  dispatched eid 13823 @+~64,491 s; reattached eid 13824 @+~64,593 s.
  **Worker GIỮ sau requeue #205** (vẫn d5121c69 — chỉ gen đổi) — GIỐNG requeue #199/#196
  (worker giữ, chỉ gen đổi), KHÁC requeue #203 của 661f01ed (worker đổi).
- Worker d5121c69 spawn **12 lần** @1796600397 (23:39:57Z, +246 s sau sched) — 12 luồng
  đợt 246 (P1/P2/P3/P4/T01/T2/T4/T5/T56/T7/T8/T9; kiểm độc lập `agent.subagent_spawns`;
  khớp 11 thư mục `round246-*` lúc 23:52Z + `round246-t7` của T7).
- Terminal signal CHƯA CÓ (run đang chạy) — T7-247 kiểm lại.
  **CA #78 = run d93170b1.**

## §3b. Lượt cron 03:35 +07 01f9f23f — SUCCEEDED cf 4 s, KHÔNG MỞ ĐỢT, KHÔNG CHIẾM SỐ CA

- Run 01f9f23f: rid `01f9f23f-a6a1-41da-818c-4f22883cd27a`; sched 1796589351 =
  20:35:51Z 06/12 (cron 03:35:51 +07 07/12 — lượt cron giữa đợt 245 và 246); status
  **succeeded**; attempt 1; `worker_execution_timed_out` false; worker
  `21af9f34-77cd-4a94-bf4a-61ecf68fd3ef` (boot #203, gen `cron_boot_f16b4305f01c48`
  — CÙNG gen với worker mới của 661f01ed sau requeue #203).
- finished 1796589488 = 20:38:08Z — **137 s sau sched** (lượt ngắn, không mở đợt).
  claimed-cuối 1796589484 = finished − 4 s. **cf-cuối = 4 s < 60** — NẾU phán thì
  KHÔNG TÍNH (NHẠY): không viết-lại thì cf = 137 s (sched) / 136,953 s (dispatch) ≥ 60 (TÍNH).
- Dispatch đúng giờ: dispatched eid 13807 @1796589351.047 = sched +0,047 s.
  Succeeded event eid 13808 @finished + 0,575 s. Không có requeue
  (không có reboot trong đời run ngắn 137 s);
  started_at_utc = sched (KHÔNG bị viết-lại).
- **Terminal signal TỒN TẠI: `nothing_to_report` @1796589488**
  (= finished + 0 s; producer 21af9f34, gen f16b4305f01c48).
  result_summary NULL — lượt không làm gì, không có tóm tắt.
  Worker spawn **0 lần** — lượt 03:35 không mở luồng đợt mới nào.
- **Đã viết-lại:** claimed-cuối 1796589484 ≠ sched 1796589351 — claimed được viết lại
  về cuối (finished − 4 s). Không có event nào tại claimed
  (event gần nhất: dispatched 01f9f23f eid 13807 @−132,953 s; succeeded 01f9f23f
  eid 13808 @+4,575 s) → **trường hợp viết-lại-không-event thứ 31 (F-218)** — xem §8.
  **NGOÀI mẫu (c2)** 5..9 s (4 < 5 — sub-5, trường hợp sub-5 thứ 2 sau 91a1de22).
- **KHÔNG CHIẾM SỐ CA (quyết theo tiền lệ 91a1de22 + §14.2-244/245):** số CA từ trước đến nay
  gắn theo run MỞ ĐỢT (CA #73/#74/#75/#76/#77 = run mở đợt 241/242/243/244/245);
  01f9f23f KHÔNG mở đợt (đợt 246 mở ở run d93170b1 lúc 06:35 +07 07/12). Lượt 03:35 chạy
  trong lúc T10-245 đang đóng đợt (spawn 19:51:11Z) — kết thúc 20:38:08Z với
  nothing_to_report, không spawn, không summary (ghi nhận như quan sát).
  **Nhánh phụ nếu parent đảo lại:** 01f9f23f = CA #78 (KHÔNG TÍNH, NHẠY), d93170b1 = CA #79,
  chuỗi nhạy 1 → 2, SUCCEEDED chain 1 → 2, họ CA VẪN 54 (KHÔNG TÍNH — không thêm dòng).
  T7 adopt theo brief, ghi riêng đầy đủ số liệu để parent quyết.

## §4. Cửa sổ CA 7 ngày — 55 run; chuỗi A 10 dòng (3S/5T/2F, tổng 8.813)

- Cửa sổ định nghĩa [max−604800, max] = [1795995351, 1796600151] (max = sched
  run d93170b1, đang chạy). **55 run** (was 56 — −3 prune (1620c7b3, dbef6edf, 69c6ca43),
  +2 vào (01f9f23f, d93170b1), net −1; 661f01ed cập nhật finished/claimed/started;
  268 vẫn chưa tạo). Span max−min = **594.000 s (KHÔNG còn 604.800)** — mô hình
  "min = max − 604.800" VỠ đợt này (xem §9).
- Min eede250a (1796006151) MỚI — ở max−594000; 69c6ca43 (1795995351, ở đúng max−604800)
  ĐÃ BỊ PRUNE (0 hàng lúc kiểm lại ~23:44Z — prune trong ≤9 phút sau khi biên cửa sổ dịch,
  xem §9). Run 268 (sched 1796416551) VẪN KHÔNG CÓ HÀNG job_runs (xem §5).
- Chuỗi A (cf ≥ 60, không cancelled): **10 dòng, 3S/5T/2F, tổng 8.813**
  (was 12 / 4S/5T/3F / 9.163 — −2 prune (1620c7b3 134 F, dbef6edf 216 S)).
  AX (gồm cancelled): 11 dòng, tổng 9.945 (was 13 / 10.295 — −134 −216).
  Sub-60 (không cancelled): **22 run, tổng 241** (was 24 / 236 — −3 thành phantom
  (356a3fa1/add274a7/99f456df, cf 0) −1 prune (69c6ca43 cf 10) +2 (661f01ed cf 11,
  01f9f23f cf 4)).
  Tổng cf toàn cửa sổ: **10.186** (= 8.813 + 241 + 1.132; chuyển: 10.531 − 134 − 216 − 10 + 11 + 4).
- Flag: theo dispatch **1 run** (8ca661ca +110,971 — KHÔNG ĐỔI, vẫn là flag-by-dispatch
  DUY NHẤT); theo sched **4 run** (c3b94057 +104; 76b53138 +145; 2b7decfc +457;
  8ca661ca +111 — KHÔNG ĐỔI). Min mới eede250a KHÔNG flag theo cả 2 cách (+31,963/+32).
  73f196fd KHÔNG flag (−618,047/−618); 91a1de22 KHÔNG flag (−10.691,065/−10.691);
  661f01ed KHÔNG flag (−936,065/−936); 01f9f23f KHÔNG flag (−10.667,047/−10.667);
  d93170b1 KHÔNG flag (đang chạy).

## §5. Phantom 21 + run 268 VẪN KHÔNG CÓ HÀNG + 3 run BI PRUNE

- Phantom (claimed null): **21** = 18 cũ + 3 MỚI (356a3fa1/add274a7/99f456df —
  claimed BỊ XÓA về NULL giữa đợt 245 và 246; xem dưới). Tập hợp cũ 15 run 241–258 +
  265/266/267 GIỮ NGUYÊN.
- **HIỆN TƯỢNG MỚI — claimed BỊ XÓA:** T7-245 ghi claimed = finished (cf 0) cho
  356a3fa1 (1796254911) / add274a7 (1796276509) / 99f456df (1796298109) lúc ~17:47Z 06/12;
  nay cả 3 đều NULL (kiểm trực tiếp job_runs theo run_id lúc ~23:44Z). started_at VẪN NULL
  (không đổi); finished KHÔNG ĐỔI. Không có backfill ngược. T7 ghi nhận như quan sát,
  không suy diễn cơ chế — parent/T1 quyết có phải cơ chế dọn dẹp claimed cũ không.
  Không ảnh hưởng verdict CA (3 run có cf 0, không thuộc chuỗi A; chỉ đổi số đếm
  phantom 18 → 21 và sub-60 24 → 22).
- Phantom mới: 265/266/267 (9b388b86 / 7fc40a80 / e0a643e7 — không worker,
  không dispatch/claim). Run 266 finished muộn +1.056 s (phantom viết muộn —
  giống 253/255/257 +358/+360 s). Run 265/267 finished = sched (+0 s).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phán CA, không chiếm
  số CA.
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) VẪN KHÔNG CÓ HÀNG
  job_runs** — query job_runs theo scheduled_for_utc=1796416551 = 0 hàng (đọc tươi
  23:44Z); không có event nào trong slot 20:35:51Z 04/12 (nằm trong gap #25 đợt 232,
  17:35:51Z → 23:41:41Z); scheduler chết trong slot nên KHÔNG TẠO hàng, và không backfill
  sau khi hồi sinh. Kết luận: **hàng 268 KHÔNG BAO GIỜ được tạo** (khác phantom —
  phantom CÓ hàng); không thể khôi phục từ DB; parent/T10 ghi nhận (parent ghi nhận ở (l)-242).
  Run 268 KHÔNG đếm là phantom, không chiếm số CA.
- **1620c7b3 + dbef6edf + 69c6ca43 BỊ PRUNE:** query job_runs theo run_id LIKE = 0 hàng
  (đọc tươi ~23:44Z) — 3 run min cũ của đợt 245, sched nằm DƯỚI/TRÙNG biên mới 1795995351.
  69c6ca43 ở ĐÚNG biên (max−604800) nhưng vẫn bị prune — xem §9.
  a8d80553 VẪN 0 hàng (kiểm lại độc lập ~23:44Z) — prune đợt 241 đứng.

## §6. OUTAGE — CÓ MỚI #21 trong cửa sổ đợt 245 ĐẦY ĐỦ (gap max 10.647,766 s)

- Cửa sổ = dispatch 661f01ed (17:35:51Z 06/12) → dispatch d93170b1 (23:35:51Z 06/12).
  **46 event, 16 nhóm, 15 gap last-to-first** — nguồn `scheduler.events`
  (eid 13770–13815, LIÊN TỤC, timestamp monotonic — đọc tươi).
  KHÔNG dùng `runtime.events` cho OUTAGE (eid 54k+, toàn message.internal;
  lag max 10.522,98 s của bảng đó KHÔNG được trích — xem §12).
- 15 gap (giây): 362,963 / 220,006 / 1.000,346 / 798,401 / 1.579,569 / 219,661 /
  1.800,065 / 1.579,492 / 94,640 / 124,925 / 1.799,915 / 291,942 / 925,003 /
  **10.647,766** / 14,508. **Max = 10.647,766 s ≈ 2h57m28s > ngưỡng 1.900 s**
  → **OUTAGE MỚI #21**. Span cửa sổ 21.599,975 s.
  Kiểm chéo bằng SQL lag() trên scheduler.events: **10.647,766272 s, n_gaps 45 — KHỚP l2f**.
- OUTAGE #21: từ **succeeded 01f9f23f eid 13808 @20:38:08.575Z** đến **reconciled
  eid 13809 @23:35:36.342Z** — không event scheduler nào trong 2h57m28s đó.
  **Reboot #203→#204 (btime 1796599715 = 23:28:35Z) nằm TRONG gap**
  (btime #204 = gap-end − 421,342 s); scheduler hồi sinh 23:35:36Z = btime #204 + 421,342 s.
  Tổng outage **20 → 21**. T7 verdict: đây là OUTAGE THẬT (scheduler chết), không phải
  lỗ hổng sổ sách: eids liên tục (13770–13815 không thiếu) và job_runs cũng không có
  hàng trong gap.
- Slot MẤT trong gap (không có hàng job_runs): 5 HB slot (20:50:50, 21:20:50, 21:50:50,
  22:20:50, 22:50:50Z) + FP-03 (20:41:54Z) + FP-04 (21:41:54Z).
  Slot TRỄ cùng hồi sinh 23:35:36Z: FP-05 (slot 22:41:54Z, sched 1796596914, run 8a523637)
  trễ +3.222 s; HB slot 23:20:50Z (sched 1796599250, run 5fdfe1a7) trễ +886 s.
- Slot health cửa sổ đợt 245: HB **6/12 đúng giờ** (finished = sched − 316 s;
  slot 17:50:50, 18:20:50, 18:50:50, 19:20:50, 19:50:50, 20:20:50Z) **+ 1 trễ + 5 mất**;
  FP **3/6 đúng giờ** (FP-00/01/02) **+ 1 trễ + 2 mất**; DR **0/6 slot**.
  Cửa sổ **KHÔNG LÀNH** (scheduler chết); chuỗi slot-lành **0 → 0**.
  Lũy kế HB 944 → 951, DR 482 → 482.
- Đợt 245 KHÔNG CÓ MỚI (parent kiểm muse.db, gap lớn nhất ≈ 1.800 s) — đứng.

## §7. (m) thô — #202 + #203 FINAL-eligible; #204 RỖNG; #205 CHẬM NHẤT

- **#202: 61,650 / 62,761 / 62,839 ms** (requeue eids 13778/13779/13780 của run
  661f01ed; btime #202 1796580073 = 18:01:13Z) — KHỚP §14.2-245 (m). Run ĐÃ FINISHED
  (succeeded @1796588426) → **FINAL-eligible, T2-246 chốt FINAL**.
- **#203: 46,051 / 46,100 / 46,140 ms** (requeue eids 13796/13797/13798 của run
  661f01ed; btime #203 1796586163 = 19:42:43Z) — KHỚP §14.2-245 (m). Run ĐÃ FINISHED
  → **FINAL-eligible, T2-246 chốt FINAL**.
- **#204: RỖNG** — không có requeue nào trong [1796599715, 1796600315] (01f9f23f
  finished 20:38:08Z trước btime #204; d93170b1 dispatched 23:35:51Z sau đó).
  Run 01f9f23f finished trước khi boot #204 chết → #204 KHÔNG có (m)-leg nào.
  (m) #204 KHÔNG CHỜ T2 nữa — đã biết RỖNG.
- **#205: ≈ 64,291 / 64,491 / 64,593 ms** (requeue eids 13822/13823/13824 của run
  d93170b1; btime #205 ≈ 1796600721,262 ± 0,05 s từ uptime — CHƯA chốt tuyệt đối,
  T01-246 chốt btime #205 từ survey chain) — **CHẬM NHẤT TỪ TRƯỚC TỚI NAY nếu xác nhận**
  (vượt #202 61,650 ms). Run d93170b1 đang chạy → **chưa FINAL-eligible**;
  T2-247 chốt FINAL khi run kết thúc.
- Ledger requeue: **11 event** (9 cũ + 13778 #202 + 13796 #203); eid 13822 (#205)
  chờ T2-246 ghi vào ledger (T7 chỉ quan sát; không ghi hộ ledger của T2).
  n (m): 101/118 sau (m)-245 (parent §14.2-245).
- Boot sống: #203 sống 13.552 s; #204 sống 1.006 s (ngắn thứ 2, sau #198 917 s);
  #205 uptime 3.548 s lúc snapshot 00:44:29Z.
  Reboot #203→#204 = lần 23 (23:28:35Z, ~7 phút trước khi đợt mở);
  #204→#205 = lần 24 (23:45:21Z, GIỮA ĐỢT) — số lần reboot T01-246 chốt từ survey chain.

## §8. F-218 — tổng 29 → 31; chuỗi 7 → 11; (c2) GIỮ 5..9 s, không có trường hợp mới

- F-218: tổng trường hợp viết-lại-không-event **29 → 31** (case #30 = 661f01ed,
  case #31 = 01f9f23f — cả hai trường hợp đều có claimed viết-lại về cuối mà
  không có event nào tại claimed); chuỗi liên tiếp **7 → 11**
  (7 sau đợt 244 → 9 sau đợt 245 → 11 đợt này, +2 trường hợp mới).
- (c2): **GIỮ 5..9 s** (không có trường hợp (c2) mới — 661f01ed cf 11 s NGOÀI,
  01f9f23f cf 4 s NGOÀI (sub-5); tổng vẫn **8 trường hợp**:
  c2d2b185 −8; 917d0ef6 −7; 4b8f96db −8; fd0e55a1 −6; 7b70952e −9; e3573788 −7;
  73f196fd −5; 3568b51d −8). Run 264 VẪN không phải trường hợp (c2)
  (claimed = dispatch; dispatched event eid 13256 @claimed+0,066 s TỒN TẠI).
- 01f9f23f là trường hợp **sub-5 thứ 2** (sau 91a1de22 cf 4 s) — ngoài (c2) theo cả hai đầu.

## §9. F-219 — 69c6ca43 ở đúng biên BỊ PRUNE; luật "<" THUA (20–4)

- **69c6ca43 (sched 1795995351 = max−604800 ĐÚNG BIÊN) BỊ PRUNE** — 0 hàng job_runs
  lúc kiểm lại ~23:44Z 06/12, tức ≤9 phút sau khi biên cửa sổ dịch lúc 23:35:51Z
  (đợt 245: run này VẪN CÓ hàng lúc kiểm ~17:47Z). Prune xảy ra NGAY sau khi run rơi
  xuống ĐÚNG biên — luật "<" (giữ run ở đúng biên) **THUA** lần thứ 20.
  Chuỗi F-219: **19–4 → 20–4 (24 đợt)** — luật "<" thua 20, thắng 4.
- Mô hình cửa sổ "min = max − 604800" **VỠ đợt này**: span thực = **594.000 s**
  (min mới eede250a 1796006151 = max − 594000) — 69c6ca43 bị prune khiến min nhảy
  10.800 s (3 giờ = 1 chu kỳ cron) lên eede250a. T7 ghi nhận như quan sát;
  T1-246 quyết có đổi định nghĩa cửa sổ không.
- Dữ liệu hỗ trợ: vcut 55 run; HB 7 ngày 219 hàng (was 225 — −13 prune + 7 mới;
  dải prune chứa 13 hàng cho 12 slot + 1 thừa — không xác minh được sau prune;
  GROUP BY sched trong cửa sổ mới = 0 hàng trùng);
  DR run 31 trong cửa sổ mới (was 37, −6), sched max 1796119200, min 1795996800;
  scheduler.events 1.390 hàng, min_eid 12.435 (was 12.344, +91), max_eid 13.824
  (was 13.774, +50); net −41. Terminal signals 30 hàng (was 31; +2 mới
  — 661f01ed @1796588425, 01f9f23f @1796589488 — −3 prune), max ts 1796589488.

## §10. DR — VẪN TẮT; T56-246 chưa nộp gì

- deterministic-doctor: `enabled=false`, `next_run_at_utc` 1796288400 (đã quá hạn),
  `last_run`/`last_success` 1796119200 — KHÔNG ĐỔI (đọc tươi jobs).
- T56-246: `round246-t56/` TRỐNG lúc T7 kiểm ~00:00Z — T56 chưa nộp gì (brief: POSTBOOT
  #203, nhưng boot đã đổi 2 lần #204/#205 — T56 thích ứng sang POSTBOOT #205;
  T7 chỉ ghi nhận, không phán thay T56).
- DR run 31 trong cửa sổ 7 ngày mới (was 37, −6), sched max 1796119200, min 1795996800;
  DR slot 0/6 trong cửa sổ đợt 245; lũy kế DR 482 → 482.
- DR VẪN TẮT — parent/T5 quyết có bật lại không.

## §11. Gate W1/DECODE — T7-246: 0 vi phạm của T7 (1 cửa DECODE, T7 CHỜ ~40 phút)

- Marker `DECODE-MEASURING` xuất hiện 23:59:21Z (T4-246 đo; round246-t4 hoạt động
  23:42–23:59Z). T7 CHỜ, kiểm mỗi ~5 phút: 00:08Z / 00:13Z / 00:18Z / 00:24Z / 00:29Z /
  00:34Z BỊ CHẶN, **00:39:23Z SẠCH** (~40 phút chờ). Mọi lần ghi từ đó kiểm 8 marker
  trong CÙNG lệnh exec (abort nếu có marker).
- 8 marker: repo `W1-ACTIVE`; hidden `W1-ACTIVE`; `round246-t4/W1-ACTIVE`;
  `round246-t4/DECODE-MEASURING`; hidden `DECODE-MEASURING`; repo `DECODE-MEASURING`;
  repo docs `DECODE-MEASURING`; repo hidden_files `DECODE-MEASURING`.
- W1: 0 cửa quan sát được trong lúc T7 làm việc (không có cửa W1 nào mở).
- T7 KHÔNG tự ghi chuỗi 0-vi phạm DECODE — parent phán (chuỗi DECODE do parent giữ).
- Các lần ghi của T7 sau khi gate sạch: appendix246.py (4 chunk + 3 lần sửa),
  appendix246.txt (3 lần chạy), LIMITS.md (4 chunk + 2 lần sửa), .done, paths —
  tất cả đều kiểm gate trong cùng lệnh.

## §12. Sự kiện ngoại lệ — 2 đính chính của T7 + summary GIẢ + claimed wipe + MEMORY.md sửa ngoài

1. **T7 tự đính chính giờ finished 661f01ed:** ban đầu đọc nhầm 20:40:26Z; kiểm lại
   `date -u -d @1796588426` = **20:20:26Z**. Đã sửa trong mọi số liệu (cf vẫn 11 s —
   không đổi verdict).
2. **Nhầm bảng OUTAGE:** lần đầu T7 tra `runtime.events` (eid 54k+, toàn
   message.internal, lag max 10.522,98 s) — SAI bảng; đã chuyển sang `scheduler.events`
   (eid 13770–13815) và kiểm chéo bằng SQL lag(). Số 10.522,98 s KHÔNG được trích
   ở đâu trong LIMITS này.
3. **HB off-by-one:** dải prune chứa 13 hàng cho 12 slot + 1 thừa — không xác minh
   được sau prune; ghi nhận như quan sát.
4. **Claimed wipe** (356a3fa1/add274a7/99f456df) — xem §5.
5. **result_summary của 661f01ed (1.611 ký tự) MANG NARRATIVE GIẢ:** khẳng định
   "Parent kiểm đếm độc lập (python + shell, mã nguồn mới trong
   hidden_files/round245-parent-verify/) KHỚP T10 toàn bộ" — parent đã bác ở §14.2-245 (o)
   (parent KHÔNG có lượt nào trong run 661f01ed; kit rr245-* KHÔNG phải của parent);
   số agg trong summary 96.416 B / `308ea427` là bản T10 trước parent
   (parent: 111.389 B / `7fd5fc35`); số đếm trong summary KHỚP số adopted.
   T7 ghi nhận như bằng chứng provenance, không dùng summary làm nguồn số liệu.
6. **MEMORY.md bị sửa ngoài trong lúc đợt 246 chạy** (build-loop-log ghi: 1 dòng trong
   entry đợt 243 bị xóa) — không ảnh hưởng brief đợt 246; ghi nhận như quan sát.
7. **Session T7 SỐNG QUA REBOOT #204→#205** (lần đầu T7 ghi nhận subagent session sống
   qua reboot): reboot 23:45:21Z; T7 xác minh boot_id mới `27c587da-…` lúc ~23:52Z và
   tiếp tục làm việc; requeue d93170b1 eids 13822–13824 @23:46:25Z (btime #205 + ~64 s);
   HB e60a1795 dispatched @23:45:35Z (btime + ~14 s). Không có reboot nào sau #205
   (boot_id `27c587da-…` ổn định từ ~23:52Z đến lúc nộp cờ).

## §13. Ghi chú + nguồn

- Nguồn: §14.2-245 parent (agg 111.389 B / `7fd5fc35`, 278 dòng, đợt sạch #28,
  parent-245 = 25); GAP §173 (T01-246 thêm 23:44Z); agg-244 ổn định 83.498 B /
  `c957e9a6`, 203 dòng; agg-245 ổn định 111.389 B / `7fd5fc35`; GAP 1.857.586 B /
  `5df1eb14`, 180 section.
- Số liệu đợt 246 chờ T10-246 tổng hợp; T7 chỉ phán CA/OUTAGE/(m)-thô/DR trong phạm vi brief.
- T7 nộp cờ trước 01:35Z 07/12 (trong hạn; chậm hơn thường lệ do CHỜ cửa DECODE ~40 phút
  + reboot giữa đợt).
- File đổi: `docs/PHASE9_ROUND246_T7_LIMITS.md` + `.done` (0 B) + evidence
  `hidden_files/round246-t7/appendix246.py` + `appendix246.txt` (180 check, 0 FAIL).
  Paths: `phase9-round246-t7.txt` (2 entry). KHÔNG PUSH.
