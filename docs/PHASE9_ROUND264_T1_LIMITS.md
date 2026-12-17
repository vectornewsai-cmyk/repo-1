# PHASE9 ROUND 264 — T1 LIMITS (backfill claimed: lần đọc #13, theo quy tắc đứng R1–R6)

- Luồng: T1 — đọc mới backfill claimed (bàn giao parent-263; quy tắc R1–R6 đã CHẤP NHẬN ở §14.2-255, xem T1-255 §5; quy trình đọc + đếm theo đúng T1-263).
- Đọc mới: **~05:40Z 09/12/2026** (muse.db trực tiếp, `scheduler.job_runs`; các query chạy ~05:40Z).
- Boot hiện tại **#236** (reboot #55 ~05:23:52Z, boot_id 93a78179-24fb-4e81-b172-28d6d37c8005 — T1 xác minh trực tiếp /proc/stat + boot_id lúc ~05:39Z; xem §4). Đợt 264 mở 05:35:51Z trên boot #236. Run 264 (4cc87e3e-5d28-44e2-968e-fe5774ade814, sched 1796794551) started = claimed = sched, ĐANG CHẠY lúc đọc — bình thường.
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #13**; không có lần điền lại nào kể từ FILL #2 (đợt 253). `claimed = finished` = 0 hàng trong toàn bảng. **Phantom 15 → 14** (run 4568858f ĐÃ BỊ PRUNE — xem §3, không phải lật trạng thái). Sub-60 đo trực tiếp lần này: **33 run / tổng cf 415** (W264 — xem §3, đối chiếu đầy đủ; đừng lấy nhầm W263 = 32/401). **Run đợt 263 (73bcb82d) đã finish: cf 14** — khớp verdict CA #95 của parent-263 (KHÔNG TÍNH, cf 14 s); T1 chỉ ghi số đo, không phán lại.
- **KHÔNG phán CA nào** (theo bàn giao: CA thuộc parent/T7; T1 chỉ ghi số đo trực tiếp).

## §1. Đọc mới trực tiếp (~05:40Z 09/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run, giống hệt lần đọc #12 (02:39Z 09/12).
- So với T1-263 (đọc 02:39Z 09/12): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 263 → 264 (khoảng 02:39Z → 05:40Z, ~3h01m, không có lần điền lại).
- **KHÔNG flip → KHÔNG cần đọc lại xác nhận (R4 chỉ kích hoạt khi số lật).** Một lần đọc tươi là đủ cho lần này. (Phantom 15 → 14 và sub-60 32 → 33 là thay đổi ±1, đã giải thích đầy đủ bằng bằng chứng prune/run-mới trực tiếp ở §3 — không phải lật số theo nghĩa R4; tiền lệ T1-258/T1-259/T1-260/T1-261/T1-262/T1-263 tương tự: phantom giảm do prune, không đọc lại lần hai.)

## §2. Dòng thời gian cập nhật — revert đứng qua lần đọc #13

| Giai đoạn | Trạng thái claimed 3 run | Số đọc | Phantom | Sub-60 (run / tổng cf) |
|---|---|---|---|---|
| ≤ đợt 228 (~04/12) → đợt 245 (đọc ~17:47Z 06/12) | **ĐIỀN** (= finished, cf 0) | ≥ 18 lần đọc, ổn định ~2+ ngày | 18 | 24 (gồm trio cf 0) |
| Đợt 246 (đọc ~23:44Z 06/12) | **NULL — REVERT #1** | 1 | 21 | 22 |
| Đợt 247 → 252 (đến đọc 17:44Z 07/12) | **NULL**, ổn định ~18h | 7 lần đọc | 21 | — (252: 24 / —) |
| Đợt 253 (đọc 20:39Z 07/12) | **ĐIỀN LẠI** (= finished, cf 0) — FILL #2 | 1 lần đọc duy nhất | 18 | 28 |
| Đợt 254 (đọc 23:44Z 07/12) | **NULL — REVERT #2** | 1 | 21 | 26 / 233 |
| Đợt 255 (đọc 02:40Z 08/12 — lần #4) | **NULL, vẫn đứng** | 1 | 21 | 27 / 250 |
| Đợt 256 (đọc 05:40Z 08/12 — lần #5) | **NULL, vẫn đứng** | 1 | 21 | 27 / 250 |
| Đợt 257 (đọc 08:40Z 08/12 — lần #6) | **NULL, vẫn đứng** | 1 | 20 (prune 221634a3) | 26 / 236 |
| Đợt 258 (đọc 11:40Z 08/12 — lần #7) | **NULL, vẫn đứng** | 1 | 19 (prune 7fd9227a) | 27 / 286 |
| Đợt 259 (đọc 14:40Z 08/12 — lần #8) | **NULL, vẫn đứng** | 1 | 19 (prune b49c280f — xem đính chính ở T1-260 §3: thực tế 19 là sau khi b49c280f đã prune; đọc #9 ghi 18) | 28 / 333 |
| Đợt 260 (đọc 17:40Z 08/12 — lần #9) | **NULL, vẫn đứng** | 1 | **18** (prune b49c280f) | **29 / 348** |
| Đợt 261 (đọc ~20:40Z 08/12 — lần #10) | **NULL, vẫn đứng** | 1 | **17** (prune c74077bf) | **30 / 371** |
| Đợt 262 (đọc ~23:41Z 08/12 — lần #11) | **NULL, vẫn đứng** | 1 | **16** (prune ab6aece3) | **31 / 383** |
| Đợt 263 (đọc ~02:39Z 09/12 — lần #12) | **NULL, vẫn đứng** | 1 | **15** (prune 5e330e79) | **32 / 401** |
| **Đợt 264 (đọc ~05:40Z 09/12 — LẦN NÀY, #13)** | **NULL, vẫn đứng** | 1 | **14** (prune 4568858f) | **33 / 415** |

- Lần đọc #13 là lần thứ mười liên tiếp ghi NULL ổn định sau REVERT #2 (255 → 256 → 257 → 258 → 259 → 260 → 261 → 262 → 263 → 264). Chưa có FILL #3. Giả thuyết H1/H2/H3 ở T1-255 §5 vẫn đứng nguyên — không có bằng chứng mới nào về cơ chế trong lần đọc này (không kiểm lại events của trio vì không có thay đổi trạng thái để giải thích; R1–R6 chỉ yêu cầu đọc mới + ghi nhận).

## §3. Đếm lại bằng lần đọc mới nhất (~05:40Z 09/12) — KHÔNG trộn số đọc cũ

- **Phantom: 14** (GIẢM 15 → 14 so với 263 — do prune, KHÔNG phải lật trạng thái). started-NULL succeeded = 15 hàng = 14 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed = sched, có dispatch event, KHÔNG phải phantom). Run **4568858f ĐÃ BỊ PRUNE khỏi `job_runs`** (query theo run_id = 0 hàng lúc ~05:40Z; các run 5e330e79 / ab6aece3 / c74077bf / b49c280f / 7fd9227a / 221634a3 / 210e4d88 vẫn 0 hàng — đã prune từ trước). Danh sách phantom đầy đủ (14 run): 553a569c, 0e2286e3, e1ff514b, fa7639b2, 3847d82f, **356a3fa1, add274a7, 99f456df** (trio), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7.
- **`claimed = finished`: 0 hàng** trong toàn bảng — không còn dấu vết nào của giá trị điền ở bất kỳ run nào.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 33 run / tổng cf 415.** Cộng tay kiểm lại: 9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17+12+50+47+15+23+12+18+14 = **415** — KHỚP query (kiểm bằng python3, 33 số hạng).
- Danh sách sub-60 đầy đủ (33 run, theo sched): c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, **73bcb82d 14**.
- **Đối chiếu thay đổi so với T1-263 (32 / 401, đọc 02:39Z 09/12) — giải thích đầy đủ, từng số đều có bằng chứng đọc trực tiếp lần này:**
  - \+ **73bcb82d (cf 14): run của đợt 263, finish SAU lần đọc của T1-263** — sched 1796783751 (= 02:35:51Z 09/12), started 1796788483 (= 03:54:43Z — requeue sau reboot #54), claimed 1796792836 (= 05:07:16Z), finished 1796792850 (= 05:07:30Z), succeeded, attempt 1. Run bình thường có worker, cf-final 14. Giờ kiểm trực tiếp từ muse.db bằng `date -d` lần này (không copy từ brief cũ).
  - Không có run nào bị prune khỏi sub-60 lần này (cả 32 run cũ vẫn còn hàng — c1d8e8b8 / 8bdc2bf4 vẫn còn hàng).
  - Kiểm số học: 401 + 14 = **415**; 32 + 1 = **33** — KHỚP. Thay đổi sub-60 đợt này là do **run đợt 263 finish muộn**, KHÔNG phải do trio lật (trio vẫn NULL, đóng góp 0).
  - **W264 = 33 / 415** (đừng lấy nhầm W263 = 32 / 401 — bài học 257: T1-257 ghi W256 sub-60 "27/250" là SAI, đúng là 26/232).
  - Ghi nhận chéo (không phán): parent-263 đã phán CA #95 = KHÔNG TÍNH cho run 263 (cf 14 < 60) — khớp run mới này (cf 14 đo trực tiếp lần này); T1 chỉ ghi số đo, không phán lại.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3): query lần này trả đúng 33 hàng (31 succeeded + 2 timeout c1d8e8b8/8bdc2bf4, cf 18/17 không đổi) — hai run timeout vẫn là trường hợp duy nhất, không phải lệch hệ thống. Số W264 đứng: **33/415**.
- **Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG** (0 hàng, đọc tươi ~05:40Z) — như cũ, không phải phantom, không chiếm số CA.
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255/T1-256/T1-257/T1-258/T1-259/T1-260/T1-261/T1-262/T1-263 để số so sánh được.
- **Xác minh lại đính chính (p)(1)-263 (kiểm trực tiếp lần này, không copy):** run 31032eed — started 1796780887 = **01:48:07Z**, claimed 1796781378 = **01:56:18Z**, finished 1796781396 = **01:56:36Z** — KHỚP đính chính của parent-263 (T1-263 §3 ghi +40 phút là SAI). cf 18 vẫn đúng. Run này requeue sau reboot **#52** (btime #233 1796780841 = 01:47:21Z; started 46 s sau btime #233), không phải sau #53 — KHỚP nhãn đúng của parent.

## §4. Quan sát mới trong lần đọc này (không đổi verdict)

- **Reboot #55 (#235→#236, ~05:23:52Z) — PHÁT HIỆN MỚI CỦA T1-264, trình parent phán THẬT/KHÔNG (T1 KHÔNG phán):** btime hiện tại 1796793832 = 05:23:52Z (đọc trực tiếp /proc/stat lúc ~05:39Z); boot_id `93a78179-24fb-4e81-b172-28d6d37c8005` (đọc trực tiếp /proc/sys/kernel/random/boot_id). **#235 sống 5.405 s** (03:53:47Z → 05:23:52Z). Xảy ra SAU kiểm không-#55 cuối của đợt 263 (T10 04:56:37Z) và TRƯỚC khi đợt 264 mở (05:35:51Z) — tức trong lúc parent đóng đợt 263 (sau khi parent đọc §14.2 lúc 05:07:47Z). Không run nào đang chạy lúc #55: run 263 73bcb82d đã SUCCEEDED 05:07:30Z; 0 event requeue/reattach trong [05:07:30Z, 05:35:51Z) (chỉ có event `succeeded` 14414 lúc 05:07:30Z tại biên trái); run 264 dispatched 05:35:51Z, SAU #55. **(m) #235 nay FINAL-eligible** (triple 14402/03/04 @03:54:43.240219Z/.360121Z/.431048Z, run 73bcb82d, legs 56,240/56,360/56,431 ms vs btime #235 1796788427 — T1 kiểm lại events trực tiếp lần này, KHỚP parent (d)-263; T2-264 phán FINAL khi #235 chết — nay #235 đã chết).
- **Run đợt 263 (73bcb82d) đã finish:** claimed 1796792836 (= 05:07:16Z), finished 1796792850 (= 05:07:30Z), cf 14 — xem §3. Parent-263 đã phán CA #95 KHÔNG TÍNH; T1 không phán lại.
- **Run đợt 264 (4cc87e3e-5d28-44e2-968e-fe5774ade814, sched 1796794551 = 05:35:51Z) ĐANG CHẠY lúc đọc:** started = claimed = sched, finished NULL — bình thường, không liên quan tới trio.
- **0 event requeue/reattach trong cửa sổ đợt 264 [05:35:51Z, ~05:40Z]:** query `scheduler.events` trong cửa sổ chỉ trả 1 event — `dispatched` 14419 lúc 05:35:51.125665Z cho run 264 (detail "scheduled"). Không có run nào khác requeue/reattach trong cửa sổ.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc #12 ngoài 73bcb82d.

## §5. Verdict — KHÔNG ĐỔI (R5)

- Trio cf không xác định (claimed NULL) — KHÔNG đếm vào sub-60, KHÔNG vào CA/F-218/(c2). Không có bằng chứng worker/dispatch mới cho trio (trạng thái không đổi; lần kiểm events gần nhất ở T1-255: chỉ 3 event `succeeded` gốc, 0 dispatch).
- T1 KHÔNG phán CA nào trong đợt này (theo bàn giao). CA #95 parent-263 đã phán KHÔNG TÍNH — KHÔNG phán lại. fa6949e4 (CA #79, parent-247 phán KHÔNG TÍNH) và d93170b1 (F-218 #30/(c2) #9, parent-246 phán) vẫn nằm trong danh sách sub-60 với cf 7 — không phán lại.
- **F-219: KHÔNG có gì mới trong đợt này — T1-263 không cập nhật, T1-264 cũng không cập nhật. Giữ neo (h)-262 ("≤" thắng lần 3, 30–8).**
- Nếu lần đọc sau (#14) thấy flip (điền lại), T7/T1 khi đó đọc lại xác nhận theo R4 rồi mới ghi; flip một mình không đổi verdict (R5).

## §6. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~05:40Z).
- Query 2 (started-NULL succeeded, job vcut-build-loop): 15 hàng = 14 NULL claimed + 1 claimed = sched (68223e3e).
- Query 3 (claimed = finished): **0 hàng**.
- Query 4 (sub-60, KHÔNG lọc status): 33 hàng, cf 4–50, tổng 415 (cộng tay + python3 khớp: 33 số hạng, tổng 415).
- Query 5 (run 268, sched 1796416551): 0 hàng.
- Query 6 (run 263 + run 264): 73bcb82d finished 1796792850 cf 14 succeeded; run 264 4cc87e3e running (started = claimed = sched, finished NULL).
- Query 7 (prune check): 4568858f / 5e330e79 / ab6aece3 / c74077bf / b49c280f / 7fd9227a / 221634a3 / 210e4d88 = 0 hàng; c1d8e8b8 / 8bdc2bf4 = còn hàng (2 hàng).
- Query 8 (events run 73bcb82d): 5 event — dispatched 14386 @02:35:51.08436Z; requeued_after_restart 14402 @03:54:43.240219Z (detail "daemon startup recovery"); dispatched 14403 @03:54:43.360121Z; reattached_after_restart 14404 @03:54:43.431048Z (detail "execute turn already complete (model-output evidence)"); succeeded 14414 @05:07:30.460032Z.
- Query 9 (events trong cửa sổ đợt 264 [05:35:51Z, ~05:40Z]): 1 event — dispatched 14419 @05:35:51.125665Z, run 264, detail "scheduled". 0 requeue/reattach.
- Query 10 (events trong [05:07:30Z, 05:35:51Z)): 1 event — succeeded 14414 @05:07:30.460032Z (biên trái). 0 requeue/reattach.
- Giờ run kiểm trực tiếp bằng `date -d @<epoch>` (UTC) lần này: trio finished 23:41:51Z 02/12 / 05:41:49Z 03/12 / 11:41:49Z 03/12; 31032eed 01:48:07Z/01:56:18Z/01:56:36Z; 73bcb82d 03:54:43Z/05:07:16Z/05:07:30Z; run 264 sched 05:35:51Z; btime #235 03:53:47Z; btime #236 05:23:52Z.
- Dòng thời gian các đợt trước lấy từ T1-255 §2 + T1-256 §2 + T1-257 §2 + T1-258 §2 + T1-259 §2 + T1-260 §2 + T1-261 §2 + T1-262 §2 + T1-263 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-255/§14.2-256/§14.2-257/§14.2-258/§14.2-259/§14.2-260/§14.2-261/§14.2-262/§14.2-263 bản parent thật). Agg-263 md5 đã kiểm f6d26ea0 (66.356 B, khớp MEMORY.md + bàn giao) trước khi đọc.
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Cơ chế revert vẫn theo H1 (khả thi nhất, chưa chứng minh) ở T1-255 §5 — không có bằng chứng mới trong lần đọc này, không kết luận cơ chế mới.
- **Gate trước mọi lần ghi vào repo-1:** script `hidden_files/round264-t1/gate264.py` (theo gate263.py của T1-263; kiểm 6 marker DECODE/W1 round264-t4 + `round-in-progress.md`); gate CLEAR trước khi ghi LIMITS; không có `round-in-progress.md`; không có marker DECODE/W1 nào đang mở trong hidden_files lúc ghi. Nộp cờ lúc ~05:41Z, **TRƯỚC cửa S1 của P3** (S1 dự kiến ~05:45:29Z). 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc, chỉ-đọc đối với claimed — R6).
- 0 TBD trong file này.
