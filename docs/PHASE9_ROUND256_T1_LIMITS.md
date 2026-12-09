# PHASE9 ROUND 256 — T1 LIMITS (backfill claimed: lần đọc #5, theo quy tắc đứng R1–R6)

- Luồng: T1 — đọc mới backfill claimed (bàn giao parent-255 (g)-255; quy tắc R1–R6 đã CHẤP NHẬN).
- Đọc mới: **05:40Z 08/12/2026** (muse.db trực tiếp, `scheduler.job_runs` + kiểm phụ `scheduled_for_utc = 1796416551`).
- Boot hiện tại #219 (btime 1796704963 = 04:42:43Z). Đợt 256 mở 05:35:51Z. REBOOT #38 (#218 → #219, 04:42:43Z) đã được parent-255 ghi nhận trong bối cảnh bàn giao; không liên quan tới trio.
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #5**; không có lần điền lại nào kể từ FILL #2 (đợt 253). Phantom GIỮ 21; sub-60 GIỮ 27 run / tổng cf 250; `claimed = finished` = 0 hàng trong toàn bảng.
- **KHÔNG đổi verdict CA nào** (R5 — trio cf không xác định, < 60, ngoài A, ngoài F-218/(c2); không có bằng chứng worker/dispatch mới).

## §1. Đọc mới trực tiếp (05:40Z 08/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run, giống hệt lần đọc #4 (02:40Z).
- So với T1-255 (đọc 02:40Z): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 255 → 256 (khoảng 02:40Z → 05:40Z, ~3h00m, không có lần điền lại).
- **KHÔNG flip → KHÔNG cần đọc lại xác nhận (R4 chỉ kích hoạt khi số lật).** Một lần đọc tươi là đủ cho lần này.

## §2. Dòng thời gian cập nhật — revert đứng qua lần đọc #5

| Giai đoạn | Trạng thái claimed 3 run | Số đọc | Phantom | Sub-60 (run / tổng cf) |
|---|---|---|---|---|
| ≤ đợt 228 (~04/12) → đợt 245 (đọc ~17:47Z 06/12) | **ĐIỀN** (= finished, cf 0) | ≥ 18 lần đọc, ổn định ~2+ ngày | 18 | 24 (gồm trio cf 0) |
| Đợt 246 (đọc ~23:44Z 06/12) | **NULL — REVERT #1** | 1 | 21 | 22 |
| Đợt 247 → 252 (đến đọc 17:44Z 07/12) | **NULL**, ổn định ~18h | 7 lần đọc | 21 | — (252: 24 / —) |
| Đợt 253 (đọc 20:39Z 07/12) | **ĐIỀN LẠI** (= finished, cf 0) — FILL #2 | 1 lần đọc duy nhất | 18 | 28 |
| Đợt 254 (đọc 23:44Z 07/12) | **NULL — REVERT #2** | 1 | 21 | 26 / 233 |
| Đợt 255 (đọc 02:40Z 08/12 — lần #4) | **NULL, vẫn đứng** | 1 | 21 | 27 / 250 |
| **Đợt 256 (đọc 05:40Z 08/12 — LẦN NÀY, #5)** | **NULL, vẫn đứng** | 1 | **21** | **27 / 250** |

- Lần đọc #5 là lần thứ hai liên tiếp ghi NULL ổn định sau REVERT #2 (255 → 256). Chưa có FILL #3. Giả thuyết H1/H2/H3 ở T1-255 §5 vẫn đứng nguyên — không có bằng chứng mới nào về cơ chế trong lần đọc này (không kiểm lại events/markers vì không có thay đổi trạng thái để giải thích; R1–R6 chỉ yêu cầu đọc mới + ghi nhận).

## §3. Đếm lại bằng lần đọc mới nhất (05:40Z 08/12) — KHÔNG trộn số đọc cũ

- **Phantom: 21** (GIỮ so với 254, 255). started-NULL succeeded = 23 hàng = 21 phantom (claimed NULL) + 2 claim thật (210e4d88, 68223e3e — claimed = sched, có dispatch event, KHÔNG phải phantom). Danh sách phantom đầy đủ, giống hệt 255: 221634a3, 7fd9227a, b49c280f, c74077bf, ab6aece3, 5e330e79, 4568858f, 553a569c, 0e2286e3, e1ff514b, fa7639b2, 3847d82f, **356a3fa1, add274a7, 99f456df** (trio), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7.
- **`claimed = finished`: 0 hàng** trong toàn bảng — không còn dấu vết nào của giá trị điền ở bất kỳ run nào.
- **Sub-60: 27 run / tổng cf 250** (GIỮ nguyên cả số run lẫn tổng so với 255; danh sách giống hệt 255, từng cf khớp). Cộng tay kiểm lại: 18+8+9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17 = **250** — KHỚP query.
- Danh sách sub-60 đầy đủ (27 run, theo sched): 2b7decfc 18, c51c499b 8, c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17.
- **Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG** (0 hàng, đọc tươi 05:40Z) — như cũ, không phải phantom, không chiếm số CA.
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255 để số so sánh được.

## §4. Quan sát mới trong lần đọc này (không đổi verdict)

- **Run đợt 256 (0ba28ac4-2970-4577-a82a-ae8851ac5c1c, sched 1796708151 = 05:35:51Z) ĐANG CHẠY lúc đọc:** claimed = started = sched, finished NULL — bình thường, không liên quan tới trio.
- **Hai run khác có claimed NULL nhưng started ĐÃ CÓ** (không phải phantom theo định nghĩa started-NULL; cũng không thuộc trio):
  - af6f2803-a1da-4154-8f4f-833379df61a9: sched 1796707250, started = finished = 1796708136 (= 05:35:36Z), claimed NULL, succeeded.
  - daaf854f-58c9-4330-9f16-f0d70f16538c: sched 1796705450, started = finished = 1796705134, claimed NULL, succeeded.
  - Ghi nhận: claimed-NULL cũng xảy ra ở run có started (started = finished cùng giây) — hiện tượng claimed thiếu không chỉ giới hạn ở phantom. Cả hai đều không phải run vcut-build-loop đợt này (sched lệch) và không ảnh hưởng bất kỳ verdict nào; chỉ ghi để T7 các đợt sau khỏi nhầm thành phantom mới.
- Không có run mới nào rơi vào sub-60 kể từ lần đọc #4 (danh sách 27 run khớp từng cf).

## §5. Verdict — KHÔNG ĐỔI (R5)

- Trio cf không xác định (claimed NULL) — KHÔNG đếm vào sub-60, KHÔNG vào CA/F-218/(c2). CA #87 (run fa6949e4, cf 7) đã được parent-255 PHÁN TÍNH — T1 không phán lại. Không có bằng chứng worker/dispatch mới cho trio (không kiểm lại events vì trạng thái không đổi; lần kiểm events gần nhất ở T1-255: chỉ 3 event `succeeded` gốc, 0 dispatch).
- Nếu lần đọc sau (#6) thấy flip (điền lại), T7/T1 khi đó đọc lại xác nhận theo R4 rồi mới ghi; flip một mình không đổi verdict (R5).

## §6. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~05:40Z).
- Query 2 (started-NULL succeeded): 23 hàng = 21 NULL claimed + 2 claimed = sched.
- Query 3 (claimed = finished): **0 hàng**.
- Query 4 (sub-60): 27 hàng, cf 5–18, tổng 250 (cộng tay khớp).
- Query 5 (job_runs mới nhất): 6 hàng — run 256 đang chạy; af6f2803 + daaf854f claimed NULL có started.
- Query 6 (run 268): 0 hàng.
- Dòng thời gian các đợt trước lấy từ T1-255 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-255 bản parent thật).
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler.
- **Marker check trước mọi lần ghi vào repo-1:** không có marker DECODE/W1 nào đang mở (chỉ còn file log cũ `round255-t9/marker-watch.log`); không có `round-in-progress.md`; parent đã gate-check toàn bộ marker lúc 05:08:01Z — tất cả VẮNG. Nộp cờ lúc ~05:41Z, **TRƯỚC cửa S1 (~05:48:06Z)**. 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc, chỉ-đọc đối với claimed — R6).
