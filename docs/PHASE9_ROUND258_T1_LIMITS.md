# PHASE9 ROUND 258 — T1 LIMITS (backfill claimed: lần đọc #7, theo quy tắc đứng R1–R6)

- Luồng: T1 — đọc mới backfill claimed (bàn giao parent-257; quy tắc R1–R6 đã CHẤP NHẬN ở §14.2-255).
- Đọc mới: **11:40Z 08/12/2026** (muse.db trực tiếp, `scheduler.job_runs`; các query chạy ~11:39–11:40Z).
- Boot hiện tại #223 (btime 1796728219 = 11:10:19Z, boot_id 01d82b30-8cbf-4717-8637-dcf1f78bb85f; reboot #42 #222→#223 lúc 11:10:19Z). Đợt 258 mở 11:35:51Z.
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #7**; không có lần điền lại nào kể từ FILL #2 (đợt 253). `claimed = finished` = 0 hàng trong toàn bảng. **Phantom 21 → 20** (run 221634a3 ĐÃ BỊ PRUNE — xem §3, không phải lật trạng thái). Sub-60 đo trực tiếp lần này: **27 run / tổng cf 286** (W258 — xem §3, đối chiếu đầy đủ; đừng lấy nhầm W257 = 26/236).
- **KHÔNG phán CA nào** (theo bàn giao: CA thuộc parent/T7; T1 chỉ ghi số đo trực tiếp).

## §1. Đọc mới trực tiếp (11:40Z 08/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run, giống hệt lần đọc #6 (08:40Z).
- So với T1-257 (đọc 08:40Z): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 257 → 258 (khoảng 08:40Z → 11:40Z, ~3h00m, không có lần điền lại).
- **KHÔNG flip → KHÔNG cần đọc lại xác nhận (R4 chỉ kích hoạt khi số lật).** Một lần đọc tươi là đủ cho lần này.

## §2. Dòng thời gian cập nhật — revert đứng qua lần đọc #7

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
| **Đợt 258 (đọc 11:40Z 08/12 — LẦN NÀY, #7)** | **NULL, vẫn đứng** | 1 | **20** (prune 221634a3) | **27 / 286** |

- Lần đọc #7 là lần thứ tư liên tiếp ghi NULL ổn định sau REVERT #2 (255 → 256 → 257 → 258). Chưa có FILL #3. Giả thuyết H1/H2/H3 ở T1-255 §5 vẫn đứng nguyên — không có bằng chứng mới nào về cơ chế trong lần đọc này (không kiểm lại events/markers vì không có thay đổi trạng thái để giải thích; R1–R6 chỉ yêu cầu đọc mới + ghi nhận).

## §3. Đếm lại bằng lần đọc mới nhất (11:40Z 08/12) — KHÔNG trộn số đọc cũ

- **Phantom: 20** (GIẢM 21 → 20 so với 254–257 — do prune, KHÔNG phải lật trạng thái). started-NULL succeeded = 21 hàng = 20 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed = sched, có dispatch event, KHÔNG phải phantom). Run **221634a3 ĐÃ BỊ PRUNE khỏi `job_runs`** (query theo run_id = 0 hàng lúc 11:40Z) — phantom lâu đời nhất trong danh sách đã mất khỏi bảng. Run claim thật **210e4d88 cũng ĐÃ BỊ PRUNE** (0 hàng) — số claim thật trong started-NULL succeeded giảm 2 → 1. Danh sách phantom đầy đủ (20 run): 7fd9227a, b49c280f, c74077bf, ab6aece3, 5e330e79, 4568858f, 553a569c, 0e2286e3, e1ff514b, fa7639b2, 3847d82f, **356a3fa1, add274a7, 99f456df** (trio), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7.
- **`claimed = finished`: 0 hàng** trong toàn bảng — không còn dấu vết nào của giá trị điền ở bất kỳ run nào.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 27 run / tổng cf 286.** Cộng tay kiểm lại: 9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17+12+50 = **286** — KHỚP query (kiểm bằng python3, 27 số hạng).
- Danh sách sub-60 đầy đủ (27 run, theo sched): c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, **d617361b 50**.
- **Đối chiếu thay đổi so với T1-257 (26 / 236, đọc 08:40Z) — giải thích đầy đủ, từng số đều có bằng chứng đọc trực tiếp lần này:**
  - \+ **d617361b (cf 50): run của đợt 257, finish SAU lần đọc của T1-257** — sched 1796718951, started 1796722913 (= 09:41:53Z), claimed 1796728104, finished 1796728154 (= 11:09:14Z), succeeded, attempt 1, worker_boot_generation cron_boot_484f95bf1d3d40418216f26e77f26a69. Run bình thường có worker, cf 50.
  - Không có run nào bị prune khỏi sub-60 lần này (cả 26 run cũ vẫn còn hàng; 0ba28ac4 đã kiểm lại, vẫn còn).
  - Kiểm số học: 236 + 50 = **286**; 26 + 1 = **27** — KHỚP. Thay đổi sub-60 đợt này là do **run đợt 257 finish muộn**, KHÔNG phải do trio lật (trio vẫn NULL, đóng góp 0).
  - **W258 = 27 / 286** (đừng lấy nhầm W257 = 26 / 236 — bài học 257: T1-257 ghi W256 sub-60 "27/250" là SAI, đúng là 26/232).
- **Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG** (0 hàng, đọc tươi 11:40Z) — như cũ, không phải phantom, không chiếm số CA.
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255/T1-256/T1-257 để số so sánh được.

## §4. Quan sát mới trong lần đọc này (không đổi verdict)

- **Run đợt 257 (d617361b) finish 11:09:14Z, cf 50** (xem §3). Started 1796722913 = 09:41:53Z — trùng đúng thời điểm triple requeue của reboot #41 (09:41:53Z, theo parent-257); T1-257 lúc 08:40Z ghi run này "claimed = started = sched" (đang chạy), nay started đã là 09:41:53Z — run được (re)start sau reboot #41 rồi finish 65 s trước reboot #42 (11:10:19Z). Chỉ ghi nhận trực tiếp từ hàng hiện tại; không suy diễn cơ chế scheduler ngoài H1/H2/H3.
- **Run đợt 258 (f07ed8aa-8649-4d67-90c0-c38ed206bd59, sched 1796729751 = 11:35:51Z) ĐANG CHẠY lúc đọc:** started = sched, claimed = sched+1 (1796729752), finished NULL — bình thường, không liên quan tới trio.
- **Claimed-NULL ở run có started vẫn xảy ra ngoài phantom** (như T1-256 §4, T1-257 §4 đã ghi): 7 run mới nhất ngoài vcut-build-loop đều claimed NULL dù started = finished — 32cc80b8, 1c41a881, aa8ae34a, e58580e3, 3629e038 (job `heartbeat`), 102ec133 (job `feed-pulse-17`), 5e04bb4e (job `feed-pulse-16`). Hiện tượng claimed thiếu không chỉ giới hạn ở phantom; các run này không phải run vcut-build-loop và không ảnh hưởng bất kỳ verdict nào.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc #6 ngoài d617361b.

## §5. Verdict — KHÔNG ĐỔI (R5)

- Trio cf không xác định (claimed NULL) — KHÔNG đếm vào sub-60, KHÔNG vào CA/F-218/(c2). Không có bằng chứng worker/dispatch mới cho trio (trạng thái không đổi; lần kiểm events gần nhất ở T1-255: chỉ 3 event `succeeded` gốc, 0 dispatch).
- T1 KHÔNG phán CA nào trong đợt này (theo bàn giao). CA #89 thuộc parent — T1 chỉ ghi số đo trực tiếp.
- Nếu lần đọc sau (#8) thấy flip (điền lại), T7/T1 khi đó đọc lại xác nhận theo R4 rồi mới ghi; flip một mình không đổi verdict (R5).

## §6. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~11:39Z).
- Query 2 (started-NULL succeeded): 21 hàng = 20 NULL claimed + 1 claimed = sched (68223e3e).
- Query 3 (claimed = finished): **0 hàng**.
- Query 4 (sub-60): 27 hàng, cf 4–50, tổng 286 (cộng tay + python3 khớp).
- Query 5 (221634a3 / 210e4d88 / 0ba28ac4): 1 hàng duy nhất (0ba28ac4) — 2 run cũ 0 hàng (đã prune).
- Query 6 (run 268): 0 hàng.
- Query 7 (job_runs mới nhất): 8 hàng — run 258 đang chạy; 7 run heartbeat/feed-pulse claimed NULL có started.
- Query 8 (d617361b): 1 hàng, cf 50, attempt 1, boot gen cron_boot_484f95bf1d3d40418216f26e77f26a69.
- Dòng thời gian các đợt trước lấy từ T1-255 §2 + T1-256 §2 + T1-257 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-255/§14.2-256/§14.2-257 bản parent thật).
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Cơ chế revert vẫn theo H1 (khả thi nhất, chưa chứng minh) ở T1-255 §5 — không có bằng chứng mới trong lần đọc này, không kết luận cơ chế mới.
- **Marker check trước mọi lần ghi vào repo-1:** không có `round-in-progress.md`; không có marker DECODE/W1 nào đang mở trong hidden_files (chỉ có các file round69/round95 cũ); không có file marker-watch mới. Nộp cờ lúc ~11:40Z, **TRƯỚC cửa S1 của P3** (đợt này P3 mở cửa sau 11:35:51Z). 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc, chỉ-đọc đối với claimed — R6).
