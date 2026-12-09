# PHASE9 ROUND 259 — T1 LIMITS (backfill claimed: lần đọc #8, theo quy tắc đứng R1–R6)

- Luồng: T1 — đọc mới backfill claimed (bàn giao parent-258; quy tắc R1–R6 đã CHẤP NHẬN ở §14.2-255, xem T1-255 §5).
- Đọc mới: **14:40Z 08/12/2026** (muse.db trực tiếp, `scheduler.job_runs`; các query chạy ~14:39–14:40Z).
- Boot hiện tại #225 (btime 1796740064 = 14:27:44Z, boot_id ba3acf6f-f3e2-4f26-bbb2-c992b06803ec; reboot #44 #224→#225 lúc 14:27:44Z). Đợt 259 mở 14:35:51Z.
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #8**; không có lần điền lại nào kể từ FILL #2 (đợt 253). `claimed = finished` = 0 hàng trong toàn bảng. **Phantom 20 → 19** (run 7fd9227a ĐÃ BỊ PRUNE — xem §3, không phải lật trạng thái). Sub-60 đo trực tiếp lần này: **28 run / tổng cf 333** (W259 — xem §3, đối chiếu đầy đủ; đừng lấy nhầm W258 = 27/286).
- **KHÔNG phán CA nào** (theo bàn giao: CA thuộc parent/T7; T1 chỉ ghi số đo trực tiếp).

## §1. Đọc mới trực tiếp (14:40Z 08/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run, giống hệt lần đọc #7 (11:40Z).
- So với T1-258 (đọc 11:40Z): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 258 → 259 (khoảng 11:40Z → 14:40Z, ~3h00m, không có lần điền lại).
- **KHÔNG flip → KHÔNG cần đọc lại xác nhận (R4 chỉ kích hoạt khi số lật).** Một lần đọc tươi là đủ cho lần này. (Phantom 20 → 19 và sub-60 27 → 28 là thay đổi ±1, đã giải thích đầy đủ bằng bằng chứng prune/run-mới trực tiếp ở §3 — không phải lật số theo nghĩa R4; tiền lệ T1-258 tương tự: phantom 21 → 20 do prune, không đọc lại lần hai.)

## §2. Dòng thời gian cập nhật — revert đứng qua lần đọc #8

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
| **Đợt 259 (đọc 14:40Z 08/12 — LẦN NÀY, #8)** | **NULL, vẫn đứng** | 1 | **19** (prune 7fd9227a) | **28 / 333** |

- Lần đọc #8 là lần thứ năm liên tiếp ghi NULL ổn định sau REVERT #2 (255 → 256 → 257 → 258 → 259). Chưa có FILL #3. Giả thuyết H1/H2/H3 ở T1-255 §5 vẫn đứng nguyên — không có bằng chứng mới nào về cơ chế trong lần đọc này (không kiểm lại events/markers vì không có thay đổi trạng thái để giải thích; R1–R6 chỉ yêu cầu đọc mới + ghi nhận).

## §3. Đếm lại bằng lần đọc mới nhất (14:40Z 08/12) — KHÔNG trộn số đọc cũ

- **Phantom: 19** (GIẢM 20 → 19 so với 258 — do prune, KHÔNG phải lật trạng thái). started-NULL succeeded = 20 hàng = 19 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed = sched, có dispatch event, KHÔNG phải phantom). Run **7fd9227a ĐÃ BỊ PRUNE khỏi `job_runs`** (query theo run_id = 0 hàng lúc 14:40Z) — phantom lâu đời nhất trong danh sách đã mất khỏi bảng. Run 221634a3 / 210e4d88 vẫn 0 hàng (đã prune từ trước). Danh sách phantom đầy đủ (19 run): b49c280f, c74077bf, ab6aece3, 5e330e79, 4568858f, 553a569c, 0e2286e3, e1ff514b, fa7639b2, 3847d82f, **356a3fa1, add274a7, 99f456df** (trio), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7.
- **`claimed = finished`: 0 hàng** trong toàn bảng — không còn dấu vết nào của giá trị điền ở bất kỳ run nào.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 28 run / tổng cf 333.** Cộng tay kiểm lại: 9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17+12+50+47 = **333** — KHỚP query (kiểm bằng python3, 28 số hạng).
- Danh sách sub-60 đầy đủ (28 run, theo sched): c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, **f07ed8aa 47**.
- **Đối chiếu thay đổi so với T1-258 (27 / 286, đọc 11:40Z) — giải thích đầy đủ, từng số đều có bằng chứng đọc trực tiếp lần này:**
  - \+ **f07ed8aa (cf 47): run của đợt 258, finish SAU lần đọc của T1-258** — sched 1796729751, started 1796730225 (= 11:43:45Z), claimed 1796737308 (= 13:41:48Z), finished 1796737355 (= 13:42:35Z), succeeded, attempt 1, worker_boot_generation cron_boot_93e175f1e95944c5acf92ec9fc32957c. Run bình thường có worker, cf 47.
  - Không có run nào bị prune khỏi sub-60 lần này (cả 27 run cũ vẫn còn hàng; 0ba28ac4 và d617361b đã kiểm lại, vẫn còn).
  - Kiểm số học: 286 + 47 = **333**; 27 + 1 = **28** — KHỚP. Thay đổi sub-60 đợt này là do **run đợt 258 finish muộn**, KHÔNG phải do trio lật (trio vẫn NULL, đóng góp 0).
  - **W259 = 28 / 333** (đừng lấy nhầm W258 = 27 / 286 — bài học 257: T1-257 ghi W256 sub-60 "27/250" là SAI, đúng là 26/232).
- **Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG** (0 hàng, đọc tươi 14:40Z) — như cũ, không phải phantom, không chiếm số CA.
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255/T1-256/T1-257/T1-258 để số so sánh được.

## §4. Quan sát mới trong lần đọc này (không đổi verdict)

- **Run đợt 258 (f07ed8aa) đổi hàng so với lần đọc của T1-258:** T1-258 lúc 11:40Z ghi run này "started = sched, claimed = sched+1, finished NULL" (đang chạy); nay started = 1796730225 (= 11:43:45Z, SAU lần đọc của T1-258), claimed = 1796737308, finished = 1796737355 (= 13:42:35Z). Chỉ ghi nhận trực tiếp từ hàng hiện tại; không suy diễn cơ chế scheduler ngoài H1/H2/H3.
- **Run đợt 259 (83213d9b-0d64-4c8f-b163-2eb090206984, sched 1796740551 = 14:35:51Z) ĐANG CHẠY lúc đọc:** started = claimed = sched, finished NULL — bình thường, không liên quan tới trio.
- **Claimed-NULL ở run có started vẫn xảy ra ngoài phantom** (như T1-256 §4, T1-257 §4, T1-258 §4 đã ghi): các run mới nhất ngoài vcut-build-loop đều claimed NULL dù started = finished — 7781067f, cf5a14e1, 6625fb1e, f7a50876, 0c45c06c, 84b8a475 (job `heartbeat`), 1e79a4be (job `feed-pulse-20`), 37c86a1a (job `feed-pulse-19`), ddbc7fe6 (job `feed-pulse-18`). Hiện tượng claimed thiếu không chỉ giới hạn ở phantom; các run này không phải run vcut-build-loop và không ảnh hưởng bất kỳ verdict nào.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc #7 ngoài f07ed8aa.

## §5. Verdict — KHÔNG ĐỔI (R5)

- Trio cf không xác định (claimed NULL) — KHÔNG đếm vào sub-60, KHÔNG vào CA/F-218/(c2). Không có bằng chứng worker/dispatch mới cho trio (trạng thái không đổi; lần kiểm events gần nhất ở T1-255: chỉ 3 event `succeeded` gốc, 0 dispatch).
- T1 KHÔNG phán CA nào trong đợt này (theo bàn giao). CA #90 parent-258 đã phán KHÔNG TÍNH — KHÔNG phán lại.
- Nếu lần đọc sau (#9) thấy flip (điền lại), T7/T1 khi đó đọc lại xác nhận theo R4 rồi mới ghi; flip một mình không đổi verdict (R5).

## §6. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~14:39Z).
- Query 2 (started-NULL succeeded): 20 hàng = 19 NULL claimed + 1 claimed = sched (68223e3e).
- Query 3 (claimed = finished): **0 hàng**.
- Query 4 (sub-60): 28 hàng, cf 4–50, tổng 333 (cộng tay + python3 khớp).
- Query 5 (7fd9227a / 221634a3 / 210e4d88 / 0ba28ac4 / d617361b): 2 hàng duy nhất (0ba28ac4, d617361b) — 3 run cũ 0 hàng (đã prune).
- Query 6 (run 268): 0 hàng.
- Query 7 (job_runs mới nhất): 10 hàng — run 259 đang chạy; 9 run heartbeat/feed-pulse claimed NULL có started.
- Query 8 (f07ed8aa): 1 hàng, cf 47, attempt 1, boot gen cron_boot_93e175f1e95944c5acf92ec9fc32957c.
- Dòng thời gian các đợt trước lấy từ T1-255 §2 + T1-256 §2 + T1-257 §2 + T1-258 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-255/§14.2-256/§14.2-257/§14.2-258 bản parent thật). T1-258 LIMITS md5 đã kiểm aa8795c7 (khớp bàn giao) trước khi đọc.
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Cơ chế revert vẫn theo H1 (khả thi nhất, chưa chứng minh) ở T1-255 §5 — không có bằng chứng mới trong lần đọc này, không kết luận cơ chế mới.
- **Marker check trước mọi lần ghi vào repo-1:** không có `round-in-progress.md`; không có marker DECODE/W1 nào đang mở trong hidden_files (chỉ có các file vite-lock/xcheck cũ); không có file marker-watch mới. Nộp cờ lúc ~14:40Z, **TRƯỚC cửa S1 của P3** (đợt này P3 mở cửa sau 14:35:51Z). 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc, chỉ-đọc đối với claimed — R6).
