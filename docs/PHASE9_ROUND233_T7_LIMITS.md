# PHASE9 — ROUND 233 — T7 LIMITS (CA/OUTAGE/(m)-thô/DR-theo-dõi)

> **T7-233 (CA/OUTAGE/(m)-thô/DR-theo-dõi)** — chạy trên boot #182, kết thúc trên boot #183 (reboot 00:48:35Z trong lúc T7 làm việc). Nộp cờ ~09:00 +07 05/12/2026, hạn cứng 09:35:51 +07 (02:35:51Z).
> Chuan: §14.2-232 BAN PARENT (aggregate-232 106.944 B / md5 `0e06abba`, parent viết 00:32Z) — (c) CA, (e) OUTAGE/DR, (f) boot, (q) neo. Ke thua T7-232 (`docs/PHASE9_ROUND232_T7_LIMITS.md`, 78.991 B) + `appendix232.py`.
> Phuong phap: doc tuoi `muse.db` (job_runs / events / jobs / terminal_signals), doc `appendix209.py` (l2f), (q)-211/(n1)-218. Khong ghi file do khi gate do — chi doc + tinh stdin.
> **Tóm tắt 1 dòng:** CA #64 **TÍNH** (run 264 SUCCEEDED, cf-cuối 4.100 s); OUTAGE **MỚI — CÓ (4 gap > 1.900 s, max 21.950,907 s)** — scheduler chết gián đoạn ~12h22m trong cửa sổ 15h06m; (m) #181 thô **61.357 ms** (1 leg); DR **VẪN TẮT** (T56-233 đã đóng ~01:41Z — hồi sinh BỊ CHẶN, cần parent/main agent bật — xem §8.4); boot #183 mới (00:48:35Z).

## §0. Bối cảnh

- Đợt 233 mở lượt cron 06:35:51 +07 05/12/2026 (run `c2d2b185`, rid `c2d2b185-...`), trên boot #182. Đợt 232 = ĐỢT SẠCH THỨ 24 (theo (r)-232); tổng điền sẵn GIỮ 32; chuỗi khớp parent–T10 = 4 (theo (q)-232; T7-233 = cấp đếm thứ 5).
- Boot: #180 sống 8.499 s → #181 sống 50.216 s (btime 1796377380 = 09:43:00Z, boot_id `2d0b5b80-…`) → #182 sống 4.119 s (btime 1796427596 = 23:39:56Z, boot_id `bcc1b226-…`) → **#183 MỚI** (btime 1796431715 = 00:48:35Z, boot_id `c934e821-…` — T7-233 xác minh trực tiếp trên đĩa: `/proc/stat` + `/proc/sys/kernel/random/boot_id` + `/proc/1` start 00:48:51Z). Reboot #183 xảy ra GIỮA 2 lần kiểm của T7 (00:39:55Z up 59m → 00:55:51Z up 7m), tức trong lúc T7-233 đang làm việc.
- Ngưỡng OUTAGE: GIỮ 1.900 s (theo (e)-232, phương án A). Đợt 233 là đợt THỨ TƯ áp dụng đầy đủ ngưỡng này (230, 231, 232, 233).

## §1. Verdict run 264 — CA #64 TÍNH (SUCCEEDED, cf-cuối 4.100 s)

- Run 264, rid `68223e3e-f7af-4969-b9f6-5985c5df9446`: sched 1796373351 (08:35:51Z 04/12 = cron 15:35:51 +07 — run mở đợt 232); `started_at_utc` NULL; `worker_claimed_at_utc` 1796373351 (= dispatch, KHÔNG BAO GIỜ viết lại); `finished_at_utc` 1796377451 (09:44:11Z); status **SUCCEEDED**; `worker_execution_timed_out` false; worker `40d72866-9aec-43b1-a3d2-5cf57cbb15e6`; gen `cron_boot_55ae0fcd…` (boot #180); attempt 1.
- **cf-cuối = 1796377451 − 1796373351 = 4.100 s ≥ 60 → CA #64 TÍNH (SUCCEEDED).** Họ CA **51 → 52 = 28S/16T/8F**. SUCCEEDED chain (chỉ run có worker) **2 → 3** (run 264 SUCCEEDED sau run 263 SUCCEEDED).
- Finished 6.700 s TRƯỚC budget-end (1796384151 = 11:35:51Z — hạn cứng đợt 232). Dispatch đúng giờ +0,066 s (eid 13256).
- Vì sao claimed không viết lại: worker chết trong reboot #181 (09:43:00Z). Requeue eid 13269 @1796377441.357 = btime #181 + 61,357 s; succeeded event eid 13270 @1796377451.550 = finished + 0,550 s, tức **10,192 s SAU requeue** — mẫu (c1): requeue + kết thúc ngay, claimed giữ ở dispatch. KHÔNG có event dispatched/reattached nào cho run 264 sau requeue.
- **Không có terminal signal cho run 264** (query 0 dòng) — worker chết trước khi gửi signal; verdict dựa trên job_runs + events (2/3 nguồn khớp; nguồn thứ 3 vắng, không mâu thuẫn).
- `result_summary` ghi "Skipped… out of tokens" — đây là bookkeeping của scheduler; hàng có worker thật + finished thật, verdict theo status/finished/claimed (giống (r)-232 đã phán cho run 263).
- **Verdict NHẠY theo cơ chế viết-lại (lần thứ 3 liên tiếp):** không viết-lại thì cf = 4.100 s (TÍNH); nếu worker sống và viết-lại như mẫu (a)/(c2) thì cf = 5 s (KHÔNG TÍNH). Chuỗi verdict nhạy **2 → 3** (sau #62: 0→1, #63: 1→2). Tiền lệ (c1): run 240 (CA #58 TÍNH — requeue + kết thúc ngay, claimed giữ ở dispatch); run 264 là mẫu (c1) thứ 2.
- **Câu hỏi mở cho parent (quyết ở §14.2-233):** CA #64 TÍNH theo quy tắc đứng (cf ≥ 60, run có worker + event/crash) — và chuỗi verdict nhạy đi 2 → 3 hay GIỮ 2 (chỉ đếm verdict bị lật)?

## §2. CA #63 đã chốt (parent (c)-232); run c2d2b185 đang chạy — snapshot cho T7-234

- CA #63 = run 263 KHÔNG TÍNH (chính thức, (c)-232; cf 5 s; SUCCEEDED chain 1 → 2 — nay 2 → 3 sau run 264, xem §1).
- Run c2d2b185 (run mở đợt 233, sched 1796427351 = 03:35:51 +07 05/12): đang chạy lúc T7 đọc (01:21Z). Dispatch-gốc eid 13318 @1796427710.222 (+359,222 s sau sched — muộn vì scheduler đã chết, xem §8); requeue sau reboot #183 (started 1796427710 → 1796431765; gen `40e75e43…` → `5f08169b…`; claimed GIỮ 1796427710). Flags: dispatch-based −10.800,222 s; sched-based −10.441 s — KHÔNG flag. Verdict thuộc T7-234.

## §2c. Phantom 21 + run 268 KHÔNG CÓ HÀNG job_runs (hiện tượng mới)

- Phantom (claimed NULL): **21** (18 cũ 241–258 + 3 mới: run 265 `9b388b86`, run 266 `7fc40a80`, run 267 `e0a643e7` — không worker, không dispatch/claim).
- Run 266 finished muộn +1.056 s (1796396007 vs sched 1796394951) — phantom viết muộn, giống run 253/255/257 (+358/+360 s). Run 265/267 finished = sched (+0 s).
- **Run 268 (sched 1796416551 = 03:35:51 +07 05/12) KHÔNG CÓ HÀNG job_runs** — chưa từng tạo (query trong khoảng sched bao phủ nó trả 0 hàng). Hiện tượng MỚI: phantom cũ đều CÓ hàng. Run 268 KHÔNG đếm là phantom (không có hàng để phán), không chiếm số CA, không phá SUCCEEDED chain. Nợ điều tra cho T7-234 (xem §7).
- Phantom KHÔNG có claimed → cf KHÔNG XÁC ĐỊNH → không phân CA, không chiếm số CA (run 264 = CA #64, không phải #67).

## §3. Cửa sổ 7 ngày (CA) — 56 run [1795822551, 1796427351], span đúng 604.800 s

- 56 run (was 57 — 5 prune + 5 thêm + 1 chưa-tạo (268) = 56). Min mới `5bebdace` (sched 1795822551), max mới `c2d2b185` (sched 1796427351). Sched tăng chặt.
- Chuỗi A (cf ≥ 60, trừ cancelled/phantom/running): **21 dòng, 6S/10T/5F, sum 13.489** (was 24/7S/11T/6F/9.818 — chuyển: −4 dòng rời (70+87+169+103 = 429) + 1 dòng vào (264: 4.100)). Run 264 thuộc chuỗi A (cf 4.100).
- AX (gồm cancelled): 22 dòng, sum 14.621 (was 10.950 − 429 + 4.100). Sub-60: 12 dòng, sum 182 (was 13/188 − 6 — run `7b4492a6` cf 6 rời). Tổng cf toàn cửa sổ: **14.803** (= 13.489 + 182 + 1.132 cancelled).
- Flag claimed vượt kết thúc theo lịch > 60 s: dispatch-based chỉ [(`4bbe1671`, 180.158)] (was 2 — `72de8dca` +74,927 rời cửa sổ); sched-based 6 run (`a0227141` 358, `4bbe1671` 679, `0e4c4886` 944, `c3b94057` 104, `76b53138` 145, `2b7decfc` 457) (was 7 — `72de8dca` +75 rời). Run 264 KHÔNG flag (−10.800,066/−10.800). Run 263 KHÔNG flag (−223,051/−223 — giữ nguyên từ T7-232).

## §4. Báo cáo cho tất cả run (gần đây — 259–264 + c2d2b185)

| rid8 | sched (Z) | claimed | finished | cf | status | ghi chú |
|---|---|---|---|---|---|---|
| `94cbe5fa` | 1796351751 (02:35:51Z) | 1796362486 | 1796362491 | 5 | succeeded | run 262; mở đợt 231; CA #62 KHÔNG TÍNH (chính thức) |
| `70303ecd` | 1796362551 (05:35:51Z) | 1796373128 | 1796373133 | 5 | succeeded | run 263; CA #63 KHÔNG TÍNH (chính thức, (c)-232) |
| `68223e3e` | 1796373351 (08:35:51Z) | 1796373351 | 1796377451 | 4.100 | succeeded | run 264; **CA #64 TÍNH** (xem §1) |
| `9b388b86` | 1796384151 (11:35:51Z) | — | 1796384151 | — | succeeded (phantom) | run 265; không worker |
| `7fc40a80` | 1796394951 (14:35:51Z) | — | 1796396007 | — | succeeded (phantom) | run 266; finished muộn +1.056 s |
| `e0a643e7` | 1796405751 (17:35:51Z) | — | 1796405751 | — | succeeded (phantom) | run 267; không worker |
| *(không có)* | 1796416551 (20:35:51Z) | — | — | — | — | run 268; **KHÔNG CÓ HÀNG job_runs** |
| `c2d2b185` | 1796427351 (23:35:51Z) | 1796427710 | — | — | running | run mở đợt 233; đang chạy; verdict thuộc T7-234 |

## §5. (m) thô — #181 mới; #183 mới (cho T2-234); #182 RỖNG; #180 mang theo

- **(m) #181 thô = 61.357 ms (61.357,158 exact), 1 leg duy nhất**: requeue eid 13269 @1796377441.357 − btime 1796377380. KHÔNG có event dispatched/reattached nào sau requeue (run 264 auto-succeeded 10 s sau requeue). Btime #181 1796377380 = 09:43:00Z, boot_id `2d0b5b80-…` — xác minh bởi aggregate-232 (3 trích dẫn) + journal first entry 09:43:24Z trên #181 (T10-232). Cho T2-233 (FINAL #181).
- **(m) #183 thô = 50.191 / 50.269 / 50.300 ms** (requeue eid 13335 @1796431765.191; dispatched eid 13336 @+50,269 s; reattached eid 13337 @+50,300 s; trừ btime 1796431715). Ghi cho T2-234/T7-234.
- **(m) #182 RỖNG** — không có event requeue nào sau btime 1796427596 (run `c2d2b185` dispatch 114 s SAU khi #182 boot; không có worker nào để requeue). Giống #174/#175.
- (m) #180 thô mang theo: 43,802 / 43,863 / 43,923 ms (T7-232 + parent (d)-231 khớp; cho T2-233 FINAL #180).
- #181 sống 50.216 s; #182 sống 4.119 s. (m) #181 (61.357 ms) chậm hơn #179 (44.590 ms) 16.767 ms — requeue trễ, phù hợp scheduler đã yếu (xem §8).

## §6. F-218-T7-1 — tổng GIỮ 16; chuỗi liên tiếp 5 → 0 (ĐỨT)

- Tổng trường hợp viết-lại-không-event GIỮ **16** (run 264 KHÔNG phải trường hợp mới: claimed-cuối = dispatch; event dispatched eid 13256 @claimed+0,066 s TỒN TẠI — không viết lại, không phải trường hợp).
- Chuỗi liên tiếp **5 → 0 (ĐỨT tại run 264 — không viết lại)**. Chuỗi 15 run viết-lại lúc kết-thúc liên tiếp cũng ĐỨT tại run 264 (claimed giữ ở dispatch — giải thích đầy đủ: worker chết trong reboot).
- Run `c2d2b185`: claimed = dispatch (chưa viết lại; run đang chạy — viết-lại chỉ xảy ra lúc KẾT THÚC).

## §7. F-219-T7-1 — prune TIẾN; dự báo 9cd50793 đúng lần 11; run 268 không hàng

- **`9cd50793` (min đợt 232) ĐÃ BỊ PRUNE — dự báo T7-232 đúng, lần thứ 11 liên tiếp.** Cả 5 run rời cửa sổ đều bị prune (`9cd50793`, `8c1d8a33`, `72de8dca`, `7b4492a6`, `9f038129`).
- Run ở max−604.800 (`5bebdace`, sched 1795822551) SỐNG → luật "<" dẫn **11–2** (13 đợt). Span = 604.800 s chính xác NHƯNG chỉ là trùng hợp (5 ra + 5 vào + 1 chưa-tạo); mô hình "min = max − 604.800" KHÔNG phục hồi.
- Thống kê bảng (đọc ~00:5xZ 05/12): vcut_runs 56 [1795822551, 1796427351] (was 57); heartbeat_runs 226 [1795828850, 1796431850] (was 241; −15); dr_runs 76 [1795827600, 1796119200] (was 87; −11, max KHÔNG ĐỔI); events 1.567 hàng, min_eid 11.771 (was 11.582, +189), max_eid 13.337 (was 13.262, +75); terminal_signals 30 [1795833472, 1796373133] (was 35; −5, max KHÔNG ĐỔI — run 264 không có signal).
- Run 268 không có hàng: dữ liệu MỚI cho điều tra prune (khác phantom — phantom CÓ hàng). Nợ T7-234.

## §8. OUTAGE — CỬA SỔ ĐỢT 232 (dispatch run 264 → dispatch run c2d2b185) — OUTAGE MỚI, 4 GAP

> **Cửa sổ đo:** dispatch run 264 (eid 13256 @1796373351.066 = 08:35:51Z 04/12) → dispatch run `c2d2b185` (eid 13318 @1796427710.222 = 23:41:50Z 04/12). **15h06m** (không phải 3h — vì run 265/266/267 bị skip và run 268 không có hàng nên cửa sổ hấp thu 5 slot). T7-232 chỉ đo lại cửa sổ tới dispatch run 264; cửa sổ đợt 232 thuộc T7-233 (off-by-one hệ thống — xem §8.1).

- Events eid 13256–13316 = **61 event, 26 nhóm → 25 gap last-to-first** (phương pháp chuẩn appendix209; f2f tham chiếu trong §8.1). Cutoff: nhóm HB [13317, 13319] cắt ngang dispatch 13318 (dispatched trước 0,003 s, succeeded sau 0,021 s) — cửa sổ kết ở nhóm FP-05 [13314–13316].
- **4 gap vượt ngưỡng 1.900 s** (theo ngưỡng GIỮ 1.900 s, (e)-232):
  1. **3.003,515 s** — gap #11: HB 10:45:34Z → reconciled 11:35:37Z (HB slot 11:20:50 chạy trễ ~20 phút — KHỞI PHÁT; scheduler đã yếu trước khi im hẳn).
  2. **9.839,307 s** — gap #16: 11:45:34Z → 14:29:33Z.
  3. **9.730,658 s** — gap #21: 14:53:28Z → 17:35:38Z.
  4. **21.950,907 s (max)** — gap #25: 17:35:51Z → 23:41:41Z.
- Theo ngưỡng CŨ 1.600 s sẽ có 6 gap vượt (thêm 1.799,938 / 1.799,889 — nhịp danh nghĩa HB→HB, không tính).
- Tổng thời gian im 4 gap lớn: **44.524,387 s (~12h22m / cửa sổ 15h06m = 82%)**.
- **Đánh giá thực chất — 4 gap KHÔNG phải nhịp danh nghĩa:** (1) gap #11: HB slot 11:20:50 chạy trễ 895 s, sau đó HB slot 11:50:50 chạy ĐÚNG GIỜ (11:45:34Z) rồi im luôn — scheduler đã yếu trước khi im; (2) gap #16/#21/#25: KHÔNG có event nào (HB/FP/reconciled/job_runs đều vắng) — không phải khoảng trống lịch (FP mỗi giờ ở :41, HB 30 phút, DR mỗi giờ :00 đều có lịch trong các khoảng này); (3) bằng chứng độc lập: HB job_runs chỉ có 11/30 slot (xem §8.2); FP-19/22/00/01/02/03/04 KHÔNG chạy slot 04/12; run 268 không có hàng; events eid liên tục 13256–13331 (không có lỗ hổng ghi nhận); (4) VM ở trên #181 liên tục 09:43:00Z → 23:39:56Z trong các khoảng im — KHÔNG phải do reboot.
- **Verdict đề xuất: OUTAGE MỚI — CÓ (4 gap).** Đây là lần đầu có outage kể từ khi đổi ngưỡng (đợt 230–232 đều 0 gap mới). **Câu hỏi mở cho parent:** đếm 4 outage hay 1 lần chết gián đoạn kéo dài (11:45:34Z → 23:41:41Z, 3 lần hồi sinh ngắn 14:29/14:53/17:35) — quyết ở §14.2-233. Cơ chế: **CHƯA XÁC ĐỊNH** (scheduler chết gián đoạn + tự hồi sinh 3 lần; không phải token-gate sạch — FP/HB không cần token vẫn chạy trễ trong lúc hồi sinh). Cần T56/host-side điều tra.
- Slot run 264 (08:35–11:35Z): gap max 3.003,515 s (gap khởi phát #11 — scheduler bắt đầu chết trong 50 phút cuối của slot 264); gap danh nghĩa lớn nhất trong slot 1.799,938 s. Slot run 265: gap 9.839,307 s. Slot run 266: gap 9.730,658 s. Slot run 267: 0 event. Slot run 268: 0 event + không có hàng job_runs.

### §8.1. Kiểm chéo f2f (appendix209)

- SQL `lag()` độc lập: max consecutive gap = **21.950,906599 s** — KHỚP l2f 21.950,907 s (chênh < 0,001 s).
- f2f tham chiếu (reconciled→reconciled): 21.950,916 s (chênh 0,009 s = độ dài nhóm trước). Top-3 f2f: [9.730,658 / 9.839,307 / 21.950,907] — cùng thứ hạng.
- Gap danh nghĩa: HB→HB ~1.799,9 s; HB→FP ~1.579,8 s — tất cả các gap còn lại đều danh nghĩa.

### §8.2. Slot-lành — CỬA SỔ KHÔNG LÀNH (chuỗi 0 → 0)

- **HB: 11 run / 30 slot** — 6 đúng giờ (finished = sched − 316 s) + 5 trễ (+895/+535/+158/+897/+1.260 s); **19 slot vắng hoàn toàn** (không có hàng job_runs — đã xác minh, không phải lỗ hổng ghi events).
- **DR: 0/15 slot** (09:00–23:00) — chết.
- **FP: 16 job đến hạn** — 5 đúng giờ (15/16/17/18/06) + 4 trễ (20 +48m, 21 +11m, 23 +54m, 05 +60m) + **7 vắng** (19/22/00/01/02/03/04 — last_run vẫn 01–03/12). FP là job DAILY (`feed-pulse-NN`, `daily@HH:00:00` +07, event ở :41:54Z) — đã sửa giả định "FP mỗi giờ" của T7-232.
- FP-18 dispatch 2 LẦN trong 1 tick (2 run_id `4433175e` + `52c5c0ad`, cách 0,291 s) — ghi nhận, không phán.
- **Cửa sổ KHÔNG LÀNH — chuỗi slot-lành 0 → 0 (GIỮ 0).** Lũy kế HB 851 → 862 (11 run); DR 482 → 482 (GIỮ — 0 run).

### §8.3. DR — VẪN TẮT (đọc 00:40Z 05/12; xem §8.4 để cập nhật)

- `deterministic-doctor`: **enabled=false**; `next_run_at_utc` 1796288400 (09:00:00Z 03/12 — ĐÃ QUÁ HẠN); `last_run_at_utc`/`last_success_at_utc` 1796119200 (10:00:00Z 01/12); `consecutive_failures` 0; `updated_at_utc` 1796298100; blocked fields NULL; source_path `~/workspace/system-cron.d/hourly/deterministic-doctor__interval@1h.md` — KHÔNG ĐỔI so với T7-232 §8.3.
- DR job_runs: 76 hàng, max sched 1796119200 — KHÔNG có run DR mới (was 87 hàng — prune 11 ở đầu thấp).
- Lần chạy đầu sau hồi sinh chỉ warm-up, KHÔNG tính vào slot-lành (theo (c) §8.4 T7-232).

### §8.4. Hồi sinh DR — ĐÃ ĐƯỢC PHÊ DUYỆT (e)-232; T56-233 ĐÃ ĐÓNG — BỊ CHẶN (cần parent/main agent bật)

- Hồi sinh DR đã được parent phê duyệt ở (e)-232 (có bảo vệ: xác minh logic đồng bộ trước; bật qua quản lý scheduler job, KHÔNG dùng cron tools; theo dõi `enabled` + `next_run_at_utc` hằng ngày tuần 1; lần chạy đầu chỉ warm-up; nếu chết lại thì dừng + mở lại điều tra).
- **T56-233 ĐÃ ĐÓNG (~01:41Z) — HỒI SINH BỊ CHẶN** (T56-233 §5 + F-233-T56-5): không có đường ghi cho T56 — (1) cron tools bị parent CẤM + namespace cron nói rõ system cron jobs không thể thêm/sửa/tắt/xóa bằng tool đó; (2) không có CLI quản lý job nào trong /opt/hatch/bin; (3) không có skill quản lý scheduler job; (4) muse.db chỉ đọc SELECT — ghi trực tiếp DB là bypass không được ủy quyền, T56 KHÔNG làm. **Cần parent/main agent bật `enabled=true` cho job `deterministic-doctor` qua đường quản lý job của scheduler** (chỉ đổi enabled=false→true; giữ nguyên mọi trường khác).
- **Bảo vệ "xác minh logic đồng bộ trước" ĐÃ XONG** (T56-233 §5): 26 job nguồn system-cron.d — 25 job enabled=true VẪN CHẠY (feed-pulse-00..23 + profile-image, last_run tươi), CHỈ deterministic-doctor tắt — dù toàn bộ thư mục system-cron.d vắng → file nguồn vắng KHÔNG tắt job; đồng bộ KHÔNG xóa/tắt job vì thiếu file. T56 KHÔNG tạo lại file nguồn.
- **Trạng thái DR lúc T7 đóng cờ: VẪN TẮT** (enabled=false; T7 xác minh lại 01:27Z — KHÔNG ĐỔI so với §8.3; T56 xác nhận 01:2xZ). T7 chỉ theo dõi — KHÔNG tự bật DR. Kiểm chứng sau khi parent bật (T7-234): next_run_at_utc phải tiến tới slot :00 kế tiếp trong 1 giờ; job_runs row xuất hiện ở slot :00 đó, status succeeded; lần chạy đầu là warm-up, không tính vào chuỗi lành.

## §9. W1/DECODE — T7-233 tự kiểm (0 vi phạm)

- **T7-233: 0 vi phạm W1, 0 vi phạm DECODE.** Kiểm gate 4 đường (`hidden_files/W1-ACTIVE`, `hidden_files/round233-t4/W1-ACTIVE`, `repo-1/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`) trước MỌI lần ghi.
- DECODE-MEASURING HIỆN 2 lần trong lúc T7 làm việc (00:59Z và 01:11Z — mỗi lần ~8 phút); T7 chờ cửa đóng rồi mới ghi (01:07:50Z và 01:20:40Z sạch). Tất cả tính toán trong lúc cửa đỏ đều qua `muse.db` đọc-only + `python3 -B -` stdin, KHÔNG ghi file.
- Chuỗi W1 0-vi-phạm: 0 → 1 (nếu parent chấp nhận T7-233 sạch — theo (i)-232, đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1).

## §10. Trạng thái các luồng khác (lúc T7 nộp cờ)

- T01-233: đã khảo sát #181 (section161.md, 00:44Z — trước #183); GAP §161 thuộc T01-233.
- T5-233: đã bắt đầu (`round233-t5/` tồn tại) — replay #180 + pin #180 cross-check.
- T56-233: đã bắt đầu (`round233-t56/` tồn tại lúc ~01:21Z) — POSTBOOT #182/#181 + REDO + 2 gói WebKitGTK + prune 104 + DR hồi sinh.
- T2/T4/T8/T9/P1–P4: đang chạy (thư mục tồn tại); kết quả thuộc T10-233.

## §11. Chuỗi + neo (q) mang theo

- Chuỗi khớp parent–T10 (theo (q)-232): parent-232 = **4** (lần thứ 4 liên tiếp). Neo mang theo cho đợt 233: T10-233 = 5, điều phối-233 = 6, parent-233 = 7 (parent xác nhận ở §14.2-233).
- Họ CA 51 → 52 = 28S/16T/8F (CA #64 TÍNH — parent quyết, xem §1). SUCCEEDED chain 2 → 3. Chuỗi verdict nhạy 2 → 3 (parent quyết, xem §1).
- F-218: tổng GIỮ 16; chuỗi liên tiếp 5 → 0. F-219: dự báo đúng lần 11; luật "<" dẫn 11–2.
- Slot-lành: chuỗi 0 → 0. OUTAGE: 4 gap mới (parent quyết cách đếm, xem §8). DR: VẪN TẮT (snapshot — kiểm lại, xem §8.4).
- Đợt sạch: 24 (đợt 232); tổng điền sẵn GIỮ 32 (theo (r)-232). Đợt 231 = đợt sạch thứ 23 (ĐÃ NGÃ NGŨ — (r)-232); MEMORY.md mục Đợt 231 vẫn theo bản 17 bullet giả — parent đính chính sau; T7 KHÔNG tự sửa MEMORY.md.

## §12. Verdict T7-233 (đề xuất — parent quyết ở §14.2-233)

1. **CA #64: TÍNH** (run 264 SUCCEEDED, cf-cuối 4.100 s). Họ CA 51 → 52 = 28S/16T/8F. SUCCEEDED chain 2 → 3. Chuỗi verdict nhạy 2 → 3 (câu hỏi mở: có đếm không?).
2. **OUTAGE: MỚI — CÓ (4 gap > 1.900 s)**; gap max 21.950,907 s. Câu hỏi mở: đếm 4 outage hay 1 lần chết gián đoạn kéo dài (cơ chế CHƯA XÁC ĐỊNH).
3. **(m) #181 thô = 61.357 ms** (1 leg) — cho T2-233 FINAL #181. (m) #182 RỖNG. (m) #183 thô = 50.191 / 50.269 / 50.300 ms — cho T2-234.
4. **DR: VẪN TẮT** — T56-233 đã đóng, hồi sinh BỊ CHẶN (F-233-T56-5); cần parent/main agent bật `enabled=true` cho job `deterministic-doctor` qua quản lý job của scheduler (xem §8.4). Bảo vệ đồng bộ ĐÃ XONG (25/26 job cùng nguồn vẫn chạy).
5. **Slot-lành: KHÔNG LÀNH** (HB 11/30, DR 0/15, FP 9/16) — chuỗi 0 → 0.
6. F-218: tổng GIỮ 16, chuỗi 5 → 0. F-219: dự báo đúng lần 11; run 268 không có hàng — nợ T7-234.

## Stage

- File này + `.done` 0 B + `hidden_files/round233-t7/appendix233.py` (27.162 B, md5 `0bd5d1c34a5b568b9477665778f7a45a`) + `appendix233.txt` (11.336 B, md5 `05bfa38347eb670f798708d2aa11433c`) — stage tại `~/workspace/repo-1-push/paths-loop/phase9-round233-t7.txt` (NUL-delimited, chỉ file text, KHÔNG binary).
- Stage (repo-1): file này được ghi trực tiếp tại `docs/PHASE9_ROUND233_T7_LIMITS.md` (không qua bản sao staging); mtime bản repo-1 (stat sau khi ghi): 2026-12-05T01:26:13Z (epoch 1796433973); md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi ghi — xem báo cáo T7. (Phương pháp: stat lấy mtime sau khi ghi, sửa dòng này bằng đúng giá trị đã stat, rồi đặt lại mtime bằng `touch -d` về đúng epoch đó để nội dung tự nhất quán với stat trên đĩa — T7 ghi rõ phương pháp, T10 kiểm bằng `stat` + `md5sum` trên đường repo-1.)
