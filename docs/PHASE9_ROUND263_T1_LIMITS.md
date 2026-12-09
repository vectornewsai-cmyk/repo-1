# PHASE9 ROUND 263 — T1 LIMITS (backfill claimed: lần đọc #12, theo quy tắc đứng R1–R6)

- Luồng: T1 — đọc mới backfill claimed (bàn giao parent-262; quy tắc R1–R6 đã CHẤP NHẬN ở §14.2-255, xem T1-255 §5; quy trình đọc + đếm theo đúng T1-262).
- Đọc mới: **~02:39Z 09/12/2026** (muse.db trực tiếp, `scheduler.job_runs`; các query chạy ~02:39Z).
- Boot hiện tại #234 (reboot #53 ~02:03:14Z, boot_id 1590cd9a-... — theo bàn giao; T01-263 đang survey, dự kiến #234; T1 KHÔNG phán lại #53). Đợt 263 mở 02:35:51Z. Run 263 (73bcb82d-ad5d-4173-9871-5c10f0d7b092, sched 1796783751) started = claimed = sched, ĐANG CHẠY lúc đọc — bình thường.
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #12**; không có lần điền lại nào kể từ FILL #2 (đợt 253). `claimed = finished` = 0 hàng trong toàn bảng. **Phantom 16 → 15** (run 5e330e79 ĐÃ BỊ PRUNE — xem §3, không phải lật trạng thái). Sub-60 đo trực tiếp lần này: **32 run / tổng cf 401** (W263 — xem §3, đối chiếu đầy đủ; đừng lấy nhầm W262 = 31/383). **Run đợt 262 (31032eed) đã finish: cf 18** — khớp verdict CA #94 của parent-262 (KHÔNG TÍNH, cf 18 s); T1 chỉ ghi số đo, không phán lại.
- **KHÔNG phán CA nào** (theo bàn giao: CA thuộc parent/T7; T1 chỉ ghi số đo trực tiếp).

## §1. Đọc mới trực tiếp (~02:39Z 09/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run, giống hệt lần đọc #11 (23:41Z 08/12).
- So với T1-262 (đọc 23:41Z 08/12): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 262 → 263 (khoảng 23:41Z → 02:39Z, ~2h58m, không có lần điền lại).
- **KHÔNG flip → KHÔNG cần đọc lại xác nhận (R4 chỉ kích hoạt khi số lật).** Một lần đọc tươi là đủ cho lần này. (Phantom 16 → 15 và sub-60 31 → 32 là thay đổi ±1, đã giải thích đầy đủ bằng bằng chứng prune/run-mới trực tiếp ở §3 — không phải lật số theo nghĩa R4; tiền lệ T1-258/T1-259/T1-260/T1-261/T1-262 tương tự: phantom giảm do prune, không đọc lại lần hai.)

## §2. Dòng thời gian cập nhật — revert đứng qua lần đọc #12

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
| **Đợt 263 (đọc ~02:39Z 09/12 — LẦN NÀY, #12)** | **NULL, vẫn đứng** | 1 | **15** (prune 5e330e79) | **32 / 401** |

- Lần đọc #12 là lần thứ chín liên tiếp ghi NULL ổn định sau REVERT #2 (255 → 256 → 257 → 258 → 259 → 260 → 261 → 262 → 263). Chưa có FILL #3. Giả thuyết H1/H2/H3 ở T1-255 §5 vẫn đứng nguyên — không có bằng chứng mới nào về cơ chế trong lần đọc này (không kiểm lại events của trio vì không có thay đổi trạng thái để giải thích; R1–R6 chỉ yêu cầu đọc mới + ghi nhận).

## §3. Đếm lại bằng lần đọc mới nhất (~02:39Z 09/12) — KHÔNG trộn số đọc cũ

- **Phantom: 15** (GIẢM 16 → 15 so với 262 — do prune, KHÔNG phải lật trạng thái). started-NULL succeeded = 16 hàng = 15 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed = sched, có dispatch event, KHÔNG phải phantom). Run **5e330e79 ĐÃ BỊ PRUNE khỏi `job_runs`** (query theo run_id = 0 hàng lúc ~02:39Z; các run ab6aece3 / c74077bf / b49c280f / 7fd9227a / 221634a3 / 210e4d88 vẫn 0 hàng — đã prune từ trước). Danh sách phantom đầy đủ (15 run): 4568858f, 553a569c, 0e2286e3, e1ff514b, fa7639b2, 3847d82f, **356a3fa1, add274a7, 99f456df** (trio), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7.
- **`claimed = finished`: 0 hàng** trong toàn bảng — không còn dấu vết nào của giá trị điền ở bất kỳ run nào.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 32 run / tổng cf 401.** Cộng tay kiểm lại: 9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17+12+50+47+15+23+12+18 = **401** — KHỚP query (kiểm bằng python3, 32 số hạng).
- Danh sách sub-60 đầy đủ (32 run, theo sched): c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, **31032eed 18**.
- **Đối chiếu thay đổi so với T1-262 (31 / 383, đọc 23:41Z 08/12) — giải thích đầy đủ, từng số đều có bằng chứng đọc trực tiếp lần này:**
  - \+ **31032eed (cf 18): run của đợt 262, finish SAU lần đọc của T1-262** — sched 1796772951 (= 23:35:51Z 08/12), started 1796780887 (= 02:28:07Z 09/12 — requeue sau reboot #53), claimed 1796781378 (= 02:36:18Z), finished 1796781396 (= 02:36:36Z), succeeded, attempt 1. Run bình thường có worker, cf-final 18.
  - Không có run nào bị prune khỏi sub-60 lần này (cả 31 run cũ vẫn còn hàng — c1d8e8b8 / 8bdc2bf4 vẫn còn hàng, xem Query 7).
  - Kiểm số học: 383 + 18 = **401**; 31 + 1 = **32** — KHỚP. Thay đổi sub-60 đợt này là do **run đợt 262 finish muộn**, KHÔNG phải do trio lật (trio vẫn NULL, đóng góp 0).
  - **W263 = 32 / 401** (đừng lấy nhầm W262 = 31 / 383 — bài học 257: T1-257 ghi W256 sub-60 "27/250" là SAI, đúng là 26/232).
  - Ghi nhận chéo (không phán): parent-262 đã phán CA #94 = KHÔNG TÍNH cho run 262 (cf 18 < 60) — khớp run mới này (cf 18 đo trực tiếp lần này); T1 chỉ ghi số đo, không phán lại.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3): query lần này trả đúng 32 hàng (30 succeeded + 2 timeout c1d8e8b8/8bdc2bf4, cf 18/17 không đổi) — hai run timeout vẫn là trường hợp duy nhất, không phải lệch hệ thống. Số W263 đứng: **32/401**.
- **Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG** (0 hàng, đọc tươi ~02:39Z) — như cũ, không phải phantom, không chiếm số CA.
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255/T1-256/T1-257/T1-258/T1-259/T1-260/T1-261/T1-262 để số so sánh được.

## §4. Quan sát mới trong lần đọc này (không đổi verdict)

- **Run đợt 262 (31032eed) đã finish:** claimed 1796781378, finished 1796781396, cf 18 — xem §3. Parent-262 đã phán CA #94 KHÔNG TÍNH; T1 không phán lại.
- **Run đợt 263 (73bcb82d-ad5d-4173-9871-5c10f0d7b092, sched 1796783751 = 02:35:51Z) ĐANG CHẠY lúc đọc:** started = claimed = sched, finished NULL — bình thường, không liên quan tới trio.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc #11 ngoài 31032eed.

## §5. Verdict — KHÔNG ĐỔI (R5)

- Trio cf không xác định (claimed NULL) — KHÔNG đếm vào sub-60, KHÔNG vào CA/F-218/(c2). Không có bằng chứng worker/dispatch mới cho trio (trạng thái không đổi; lần kiểm events gần nhất ở T1-255: chỉ 3 event `succeeded` gốc, 0 dispatch).
- T1 KHÔNG phán CA nào trong đợt này (theo bàn giao). CA #94 parent-262 đã phán KHÔNG TÍNH — KHÔNG phán lại. fa6949e4 (CA #79, parent-247 phán KHÔNG TÍNH) và d93170b1 (F-218 #30/(c2) #9, parent-246 phán) vẫn nằm trong danh sách sub-60 với cf 7 — không phán lại.
- **F-219: KHÔNG có gì mới trong đợt này — T1-262 không cập nhật, T1-263 cũng không cập nhật. Giữ neo (h)-260 ("≤" thắng lần 3, 30–8).**
- Nếu lần đọc sau (#13) thấy flip (điền lại), T7/T1 khi đó đọc lại xác nhận theo R4 rồi mới ghi; flip một mình không đổi verdict (R5).

## §6. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~02:39Z).
- Query 2 (started-NULL succeeded, job vcut-build-loop): 16 hàng = 15 NULL claimed + 1 claimed = sched (68223e3e).
- Query 3 (claimed = finished): **0 hàng**.
- Query 4 (sub-60, KHÔNG lọc status): 32 hàng, cf 4–50, tổng 401 (cộng tay + python3 khớp).
- Query 5 (run 268, sched 1796416551): 0 hàng.
- Query 6 (run 262 + run 263): 31032eed finished 1796781396 cf 18 succeeded; run 263 73bcb82d running (started = claimed = sched, finished NULL).
- Query 7 (prune check): 5e330e79 / ab6aece3 / c74077bf / b49c280f / 7fd9227a / 221634a3 / 210e4d88 = 0 hàng; c1d8e8b8 / 8bdc2bf4 = còn hàng (2 hàng).
- Dòng thời gian các đợt trước lấy từ T1-255 §2 + T1-256 §2 + T1-257 §2 + T1-258 §2 + T1-259 §2 + T1-260 §2 + T1-261 §2 + T1-262 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-255/§14.2-256/§14.2-257/§14.2-258/§14.2-259/§14.2-260/§14.2-261/§14.2-262 bản parent thật). Agg-262 md5 đã kiểm b89f5c74 (58.449 B, khớp MEMORY.md + bàn giao) trước khi đọc.
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Cơ chế revert vẫn theo H1 (khả thi nhất, chưa chứng minh) ở T1-255 §5 — không có bằng chứng mới trong lần đọc này, không kết luận cơ chế mới.
- **Gate trước mọi lần ghi vào repo-1:** script `hidden_files/round263-t1/gate263.py` (theo gate262.py của T1-262; kiểm 6 marker DECODE/W1 round263-t4 + `round-in-progress.md`); gate CLEAR trước khi ghi LIMITS; không có `round-in-progress.md`; không có marker DECODE/W1 nào đang mở trong hidden_files lúc ghi. Nộp cờ lúc ~02:44Z, **TRƯỚC cửa S1 của P3** (S1 dự kiến ~02:45:29Z). 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc, chỉ-đọc đối với claimed — R6).
- 0 TBD trong file này.
