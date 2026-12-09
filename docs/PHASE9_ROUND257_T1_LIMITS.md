# PHASE9 ROUND 257 — T1 LIMITS (backfill claimed: lần đọc #6, theo quy tắc đứng R1–R6)

- Luồng: T1 — đọc mới backfill claimed (bàn giao parent-256 (n)(3)-256; quy tắc R1–R6 đã CHẤP NHẬN ở §14.2-255).
- Đọc mới: **08:40Z 08/12/2026** (muse.db trực tiếp, `scheduler.job_runs`; các query chạy ~08:39–08:40Z).
- Boot hiện tại #221 (btime 1796715626 = 07:40:26Z, boot_id f881ee35-0a9c-43a0-89a6-27e500ad62c3). Đợt 257 mở 08:35:51Z.
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #6**; không có lần điền lại nào kể từ FILL #2 (đợt 253). Phantom GIỮ 21; `claimed = finished` = 0 hàng trong toàn bảng. Sub-60 đo trực tiếp lần này: **26 run / tổng cf 236** (thay đổi so với T1-256 là do prune bảng + 1 run mới finish — xem §3, đối chiếu đầy đủ).
- **KHÔNG phán CA nào** (theo bàn giao: CA thuộc parent/T7; T1 chỉ ghi số đo trực tiếp). Đính chính (n)(3)-256 đã được kiểm lại bằng đọc trực tiếp: CA #87 = run 31ae1aea, cf 64 (xem §3 cuối) — T1-256 ghi "fa6949e4 cf 7" là SAI; fa6949e4 cf 7 chỉ là một run sub-60 thường, không phải run của CA #87.

## §1. Đọc mới trực tiếp (08:40Z 08/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run, giống hệt lần đọc #5 (05:40Z).
- So với T1-256 (đọc 05:40Z): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 256 → 257 (khoảng 05:40Z → 08:40Z, ~3h00m, không có lần điền lại).
- **KHÔNG flip → KHÔNG cần đọc lại xác nhận (R4 chỉ kích hoạt khi số lật).** Một lần đọc tươi là đủ cho lần này.

## §2. Dòng thời gian cập nhật — revert đứng qua lần đọc #6

| Giai đoạn | Trạng thái claimed 3 run | Số đọc | Phantom | Sub-60 (run / tổng cf) |
|---|---|---|---|---|
| ≤ đợt 228 (~04/12) → đợt 245 (đọc ~17:47Z 06/12) | **ĐIỀN** (= finished, cf 0) | ≥ 18 lần đọc, ổn định ~2+ ngày | 18 | 24 (gồm trio cf 0) |
| Đợt 246 (đọc ~23:44Z 06/12) | **NULL — REVERT #1** | 1 | 21 | 22 |
| Đợt 247 → 252 (đến đọc 17:44Z 07/12) | **NULL**, ổn định ~18h | 7 lần đọc | 21 | — (252: 24 / —) |
| Đợt 253 (đọc 20:39Z 07/12) | **ĐIỀN LẠI** (= finished, cf 0) — FILL #2 | 1 lần đọc duy nhất | 18 | 28 |
| Đợt 254 (đọc 23:44Z 07/12) | **NULL — REVERT #2** | 1 | 21 | 26 / 233 |
| Đợt 255 (đọc 02:40Z 08/12 — lần #4) | **NULL, vẫn đứng** | 1 | 21 | 27 / 250 |
| Đợt 256 (đọc 05:40Z 08/12 — lần #5) | **NULL, vẫn đứng** | 1 | 21 | 27 / 250 |
| **Đợt 257 (đọc 08:40Z 08/12 — LẦN NÀY, #6)** | **NULL, vẫn đứng** | 1 | **21** | **26 / 236** |

- Lần đọc #6 là lần thứ ba liên tiếp ghi NULL ổn định sau REVERT #2 (255 → 256 → 257). Chưa có FILL #3. Giả thuyết H1/H2/H3 ở T1-255 §5 vẫn đứng nguyên — không có bằng chứng mới nào về cơ chế trong lần đọc này (không kiểm lại events/markers vì không có thay đổi trạng thái để giải thích; R1–R6 chỉ yêu cầu đọc mới + ghi nhận).

## §3. Đếm lại bằng lần đọc mới nhất (08:40Z 08/12) — KHÔNG trộn số đọc cũ

- **Phantom: 21** (GIỮ so với 254, 255, 256). started-NULL succeeded = 23 hàng = 21 phantom (claimed NULL) + 2 claim thật (210e4d88, 68223e3e — claimed = sched, có dispatch event, KHÔNG phải phantom). Danh sách phantom đầy đủ, giống hệt 255/256: 221634a3, 7fd9227a, b49c280f, c74077bf, ab6aece3, 5e330e79, 4568858f, 553a569c, 0e2286e3, e1ff514b, fa7639b2, 3847d82f, **356a3fa1, add274a7, 99f456df** (trio), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7.
- **`claimed = finished`: 0 hàng** trong toàn bảng — không còn dấu vết nào của giá trị điền ở bất kỳ run nào.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 26 run / tổng cf 236.** Cộng tay kiểm lại: 9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17+12 = **236** — KHỚP query (kiểm bằng python3, 26 số hạng).
- Danh sách sub-60 đầy đủ (26 run, theo sched): c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12.
- **Đối chiếu thay đổi so với T1-256 (27 / 250, đọc 05:40Z) — giải thích đầy đủ, từng số đều có bằng chứng đọc trực tiếp lần này:**
  - − **2b7decfc (cf 18): hàng ĐÃ BỊ PRUNE khỏi `job_runs`** (query theo run_id = 0 hàng lúc 08:40Z).
  - − **c51c499b (cf 8): hàng ĐÃ BỊ PRUNE khỏi `job_runs`** (query theo run_id = 0 hàng lúc 08:40Z).
  - \+ **0ba28ac4 (cf 12): run của đợt 256, finish SAU lần đọc của T1-256** — sched 1796708151, started 1796715672, claimed 1796718284, finished 1796718296 (= 08:24:56Z), succeeded. Run bình thường có worker, cf 12.
  - Kiểm số học: 250 − 18 − 8 + 12 = **236**; 27 − 2 + 1 = **26** — KHỚP. Thay đổi sub-60 đợt này là do **prune bảng + run mới finish**, KHÔNG phải do trio lật (trio vẫn NULL, đóng góp 0).
  - Đối chiếu với W256 của T7 (26 / 232): 232 − 8 (c51c499b prune) + 12 (0ba28ac4 finish) = **236** — KHỚP với số đo lần này. Hai số khác nhau vì giờ đọc khác nhau (R2: số đếm phải kèm giờ đọc thì mới so sánh được); không có mâu thuẫn số học nào còn lại.
- **Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG** (0 hàng, đọc tươi 08:40Z) — như cũ, không phải phantom, không chiếm số CA.
- **Đính chính (n)(3)-256, kiểm lại bằng đọc trực tiếp lần này:** run **31ae1aea** (đợt 255, sched 1796697351): started 1796701317, claimed 1796705927, finished 1796705991, **cf 64**, succeeded. T1-256 ghi "CA #87 = fa6949e4 cf 7" là SAI — fa6949e4 (cf 7) chỉ là một run sub-60 thường trong danh sách trên. T1 KHÔNG phán CA #87 (thuộc parent); chỉ ghi số đo trực tiếp để sửa hồ sơ.
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255/T1-256 để số so sánh được.

## §4. Quan sát mới trong lần đọc này (không đổi verdict)

- **Run đợt 257 (d617361b-e8c1-4821-9ce9-1b606cd227ed, sched 1796718951 = 08:35:51Z) ĐANG CHẠY lúc đọc:** claimed = started = sched, finished NULL — bình thường, không liên quan tới trio.
- **Run đợt 256 (0ba28ac4) đã finish 08:24:56Z** (xem §3) — cf 12, vào sub-60 lần này. Started 1796715672 (= 07:41:12Z) nằm sau boot #221 (btime 1796715626 = 07:40:26Z) — khớp bối cảnh boot.
- **Claimed-NULL ở run có started vẫn xảy ra ngoài phantom** (như T1-256 §4 đã ghi): 3 run mới nhất ngoài vcut-build-loop đều claimed NULL dù started = finished — b8f0b6ca + c473df0c (job `heartbeat`), cf51193e (job `feed-pulse-14`). Hiện tượng claimed thiếu không chỉ giới hạn ở phantom; các run này không phải run vcut-build-loop và không ảnh hưởng bất kỳ verdict nào.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc #5 ngoài 0ba28ac4.

## §5. Verdict — KHÔNG ĐỔI (R5)

- Trio cf không xác định (claimed NULL) — KHÔNG đếm vào sub-60, KHÔNG vào CA/F-218/(c2). Không có bằng chứng worker/dispatch mới cho trio (trạng thái không đổi; lần kiểm events gần nhất ở T1-255: chỉ 3 event `succeeded` gốc, 0 dispatch).
- T1 KHÔNG phán CA nào trong đợt này (theo bàn giao). CA #87 thuộc parent — số đo trực tiếp ở §3 chỉ để sửa hồ sơ, không phải phán mới.
- Nếu lần đọc sau (#7) thấy flip (điền lại), T7/T1 khi đó đọc lại xác nhận theo R4 rồi mới ghi; flip một mình không đổi verdict (R5).

## §6. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~08:40Z).
- Query 2 (started-NULL succeeded): 23 hàng = 21 NULL claimed + 2 claimed = sched.
- Query 3 (claimed = finished): **0 hàng**.
- Query 4 (sub-60): 26 hàng, cf 4–18, tổng 236 (cộng tay + python3 khớp).
- Query 5 (2b7decfc / c51c499b / 0ba28ac4): 1 hàng duy nhất (0ba28ac4) — 2 run cũ 0 hàng (đã prune).
- Query 6 (run 268): 0 hàng.
- Query 7 (job_runs mới nhất): 6 hàng — run 257 đang chạy; 3 run heartbeat/feed-pulse claimed NULL có started.
- Query 8 (31ae1aea): 1 hàng, cf 64 — xác nhận đính chính (n)(3)-256.
- Dòng thời gian các đợt trước lấy từ T1-255 §2 + T1-256 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-255/§14.2-256 bản parent thật).
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Cơ chế revert vẫn theo H1 (khả thi nhất, chưa chứng minh) ở T1-255 §5 — không có bằng chứng mới trong lần đọc này, không kết luận cơ chế mới.
- **Marker check trước mọi lần ghi vào repo-1:** không có `round-in-progress.md`; không có marker DECODE/W1 nào đang mở trong hidden_files (chỉ có các thư mục round257-* của các luồng đang chạy); không có file marker-watch mới. Nộp cờ lúc ~08:41Z, **TRƯỚC cửa S1 (~08:48:06Z)**. 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc, chỉ-đọc đối với claimed — R6).
