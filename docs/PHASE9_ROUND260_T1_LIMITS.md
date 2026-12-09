# PHASE9 ROUND 260 — T1 LIMITS (backfill claimed: lần đọc #9, theo quy tắc đứng R1–R6)

- Luồng: T1 — đọc mới backfill claimed (bàn giao parent-259; quy tắc R1–R6 đã CHẤP NHẬN ở §14.2-255, xem T1-255 §5).
- Đọc mới: **17:40Z 08/12/2026** (muse.db trực tiếp, `scheduler.job_runs`; các query chạy ~17:39–17:40Z).
- Boot hiện tại #226 (btime 1796745142 = 15:52:22Z, boot_id 86e54f40-e21d-45a5-a8e8-a037757c5afb; reboot #45 #225→#226 lúc 15:52:22Z — theo bàn giao parent-259; run 259 started 15:53:07Z, sau btime #226, phù hợp). Đợt 260 mở 17:35:51Z.
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #9**; không có lần điền lại nào kể từ FILL #2 (đợt 253). `claimed = finished` = 0 hàng trong toàn bảng. **Phantom 19 → 18** (run b49c280f ĐÃ BỊ PRUNE — xem §3, không phải lật trạng thái). Sub-60 đo trực tiếp lần này: **29 run / tổng cf 348** (W260 — xem §3, đối chiếu đầy đủ; đừng lấy nhầm W259 = 28/333).
- **KHÔNG phán CA nào** (theo bàn giao: CA thuộc parent/T7; T1 chỉ ghi số đo trực tiếp).

## §1. Đọc mới trực tiếp (17:40Z 08/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run, giống hệt lần đọc #8 (14:40Z).
- So với T1-259 (đọc 14:40Z): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 259 → 260 (khoảng 14:40Z → 17:40Z, ~3h00m, không có lần điền lại).
- **KHÔNG flip → KHÔNG cần đọc lại xác nhận (R4 chỉ kích hoạt khi số lật).** Một lần đọc tươi là đủ cho lần này. (Phantom 19 → 18 và sub-60 28 → 29 là thay đổi ±1, đã giải thích đầy đủ bằng bằng chứng prune/run-mới trực tiếp ở §3 — không phải lật số theo nghĩa R4; tiền lệ T1-258/T1-259 tương tự: phantom giảm do prune, không đọc lại lần hai.)

## §2. Dòng thời gian cập nhật — revert đứng qua lần đọc #9

| Giai đoạn | Trạng thái claimed 3 run | Số đọc | Phantom | Sub-60 (run / tổng cf) |
|---|---|---|---|---|
| ≤ đợt 228 (~04/12) → đợt 245 (đọc ~17:47Z 06/12) | **ĐIỀN** (= finished, cf 0) | ≥ 18 lần đọc, ổn định ~2+ ngày | 18 | 24 (gồm trio cf 0) |
| Đợt 246 (đọc ~23:44Z 06/12) | **NULL — REVERT #1** | 1 | 21 | 22 |
| Đợt 247 → 252 (đến đọc 17:44Z 07/12) | **NULL**, ổn định ~18h | 7 lần đọc | 21 | — (252: 24 / —) |
| Đợt 253 (đọc 20:39Z 07/12) | **ĐIỀN LẠI** (= finished, cf 0) — FILL #2 | 1 lần đọc duy nhất | 18 | 28 |
| Đợt 254 (đọc 23:44Z 07/12) | **NULL — REVERT #2** | 1 | 21 | 26 / 233 |
| Đợt 255 (đọc 02:40Z 08/12 — lần #4) | **NULL, vẫn đứng** | 1 | 21 | 27 / 250 |
| Đợt 256 (đọc 05:40Z 08/12 — lần #5) | **NULL, vẫn đứng** | 1 | 21 | 27 / 250 |
| Đợt 257 (đọc 08:40Z 08/12 — lần #6) | **NULL, vẫn đứng** | 1 | 21 | 26 / 236 |
| Đợt 258 (đọc 11:40Z 08/12 — lần #7) | **NULL, vẫn đứng** | 1 | 20 (prune 221634a3) | 27 / 286 |
| Đợt 259 (đọc 14:40Z 08/12 — lần #8) | **NULL, vẫn đứng** | 1 | 19 (prune 7fd9227a) | 28 / 333 |
| **Đợt 260 (đọc 17:40Z 08/12 — LẦN NÀY, #9)** | **NULL, vẫn đứng** | 1 | **18** (prune b49c280f) | **29 / 348** |

- Lần đọc #9 là lần thứ sáu liên tiếp ghi NULL ổn định sau REVERT #2 (255 → 256 → 257 → 258 → 259 → 260). Chưa có FILL #3. Giả thuyết H1/H2/H3 ở T1-255 §5 vẫn đứng nguyên — không có bằng chứng mới nào về cơ chế trong lần đọc này (không kiểm lại events/markers vì không có thay đổi trạng thái để giải thích; R1–R6 chỉ yêu cầu đọc mới + ghi nhận).

## §3. Đếm lại bằng lần đọc mới nhất (17:40Z 08/12) — KHÔNG trộn số đọc cũ

- **Phantom: 18** (GIẢM 19 → 18 so với 259 — do prune, KHÔNG phải lật trạng thái). started-NULL succeeded = 19 hàng = 18 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed = sched, có dispatch event, KHÔNG phải phantom). Run **b49c280f ĐÃ BỊ PRUNE khỏi `job_runs`** (query theo run_id = 0 hàng lúc 17:40Z) — phantom lâu đời nhất còn lại trong danh sách đã mất khỏi bảng. Run 7fd9227a / 221634a3 / 210e4d88 vẫn 0 hàng (đã prune từ trước). Danh sách phantom đầy đủ (18 run): c74077bf, ab6aece3, 5e330e79, 4568858f, 553a569c, 0e2286e3, e1ff514b, fa7639b2, 3847d82f, **356a3fa1, add274a7, 99f456df** (trio), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7.
- **`claimed = finished`: 0 hàng** trong toàn bảng — không còn dấu vết nào của giá trị điền ở bất kỳ run nào.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 29 run / tổng cf 348.** Cộng tay kiểm lại: 9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17+12+50+47+15 = **348** — KHỚP query (kiểm bằng python3, 29 số hạng).
- Danh sách sub-60 đầy đủ (29 run, theo sched): c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, **83213d9b 15**.
- **Đối chiếu thay đổi so với T1-259 (28 / 333, đọc 14:40Z) — giải thích đầy đủ, từng số đều có bằng chứng đọc trực tiếp lần này:**
  - \+ **83213d9b (cf 15): run của đợt 259, finish SAU lần đọc của T1-259** — sched 1796740551 (= 14:35:51Z), started 1796745187 (= 15:53:07Z, sau btime boot #226 15:52:22Z — phù hợp reboot #45), claimed 1796750492 (= 17:21:32Z), finished 1796750507 (= 17:21:47Z), succeeded, attempt 1. Run bình thường có worker, cf 15.
  - Không có run nào bị prune khỏi sub-60 lần này (cả 28 run cũ vẫn còn hàng; 0ba28ac4 và d617361b đã kiểm lại, vẫn còn trong danh sách sub-60).
  - Kiểm số học: 333 + 15 = **348**; 28 + 1 = **29** — KHỚP. Thay đổi sub-60 đợt này là do **run đợt 259 finish muộn**, KHÔNG phải do trio lật (trio vẫn NULL, đóng góp 0).
  - **W260 = 29 / 348** (đừng lấy nhầm W259 = 28 / 333 — bài học 257: T1-257 ghi W256 sub-60 "27/250" là SAI, đúng là 26/232).
  - Ghi nhận chéo (không phán): parent-259 đã ghi F-218 case #44 = 83213d9b — khớp run mới này (cf 15); T1 chỉ ghi số đo, không phán lại.
- **Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG** (0 hàng, đọc tươi 17:40Z) — như cũ, không phải phantom, không chiếm số CA.
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255/T1-256/T1-257/T1-258/T1-259 để số so sánh được.

## §4. Quan sát mới trong lần đọc này (không đổi verdict)

- **Run đợt 259 (83213d9b) đổi hàng so với lần đọc của T1-259:** T1-259 lúc 14:40Z ghi run này "started = claimed = sched, finished NULL" (đang chạy); nay started = 1796745187 (= 15:53:07Z, SAU lần đọc của T1-259 — run khởi động lại sau reboot #45), claimed = 1796750492, finished = 1796750507 (= 17:21:47Z). Chỉ ghi nhận trực tiếp từ hàng hiện tại; không suy diễn cơ chế scheduler ngoài H1/H2/H3.
- **Run đợt 260 (ec9fe94c-3f65-4eb6-8a36-098cd57d456b, sched 1796751351 = 17:35:51Z) ĐANG CHẠY lúc đọc:** started = claimed = sched, finished NULL — bình thường, không liên quan tới trio.
- **Claimed-NULL ở run có started vẫn xảy ra ngoài phantom** (như T1-256 §4, T1-257 §4, T1-258 §4, T1-259 §4 đã ghi): các run mới nhất đều claimed NULL dù started = finished — ca3b2fe7, 6de7b99f, 0f2b8925, ab75ab6c, 4bb2bbd3, dca21573, 4f4ad4be, 0bdcf926, cf272ab5. Hiện tượng claimed thiếu không chỉ giới hạn ở phantom; các run này không phải run vcut-build-loop và không ảnh hưởng bất kỳ verdict nào.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc #8 ngoài 83213d9b.

## §5. Verdict — KHÔNG ĐỔI (R5)

- Trio cf không xác định (claimed NULL) — KHÔNG đếm vào sub-60, KHÔNG vào CA/F-218/(c2). Không có bằng chứng worker/dispatch mới cho trio (trạng thái không đổi; lần kiểm events gần nhất ở T1-255: chỉ 3 event `succeeded` gốc, 0 dispatch).
- T1 KHÔNG phán CA nào trong đợt này (theo bàn giao). CA #91 parent-259 đã phán KHÔNG TÍNH — KHÔNG phán lại. fa6949e4 (CA #79, parent-247 phán KHÔNG TÍNH) và d93170b1 (F-218 #30/(c2) #9, parent-246 phán) vẫn nằm trong danh sách sub-60 với cf 7 — không phán lại.
- Nếu lần đọc sau (#10) thấy flip (điền lại), T7/T1 khi đó đọc lại xác nhận theo R4 rồi mới ghi; flip một mình không đổi verdict (R5).

## §6. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~17:39Z).
- Query 2 (started-NULL succeeded): 19 hàng = 18 NULL claimed + 1 claimed = sched (68223e3e).
- Query 3 (claimed = finished): **0 hàng**.
- Query 4 (sub-60): 29 hàng, cf 4–50, tổng 348 (cộng tay + python3 khớp).
- Query 5 (b49c280f / 7fd9227a / 221634a3 / 210e4d88): 0 hàng — cả 4 run đã prune.
- Query 6 (run 268 + job_runs mới nhất): run 268 0 hàng; run 260 đang chạy (started = claimed = sched, finished NULL); 9 run mới nhất claimed NULL có started.
- Query 7 (83213d9b): 1 hàng, cf 15, started 1796745187, finished 1796750507.
- Dòng thời gian các đợt trước lấy từ T1-255 §2 + T1-256 §2 + T1-257 §2 + T1-258 §2 + T1-259 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-255/§14.2-256/§14.2-257/§14.2-258/§14.2-259 bản parent thật). T1-259 LIMITS md5 đã kiểm 33dc354263af0b05cc417d53a9a3fca8 (khớp trên đĩa) trước khi đọc.
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Cơ chế revert vẫn theo H1 (khả thi nhất, chưa chứng minh) ở T1-255 §5 — không có bằng chứng mới trong lần đọc này, không kết luận cơ chế mới.
- **Marker check trước mọi lần ghi vào repo-1:** không có `round-in-progress.md`; không có marker DECODE/W1 nào đang mở trong hidden_files (chỉ có các file vite-lock/xcheck cũ); không có file marker-watch mới. Nộp cờ lúc ~17:41Z, **TRƯỚC cửa S1 của P3** (đợt này P3 mở cửa sau 17:35:51Z). 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc, chỉ-đọc đối với claimed — R6).
