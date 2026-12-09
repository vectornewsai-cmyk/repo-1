# PHASE9 ROUND 261 — T1 LIMITS (backfill claimed: lần đọc #10, theo quy tắc đứng R1–R6)

- Luồng: T1 — đọc mới backfill claimed (bàn giao parent-260; quy tắc R1–R6 đã CHẤP NHẬN ở §14.2-255, xem T1-255 §5).
- Đọc mới: **~20:40Z 08/12/2026** (muse.db trực tiếp, `scheduler.job_runs`; các query chạy ~20:40Z).
- Boot hiện tại #229 (btime 1796762024 = 20:33:44Z, boot_id 4ec0d965-0f3a-4310-a08e-741e07b49a77; reboot #48 #228→#229 lúc ~20:33:44Z — theo bàn giao; run 261 started 20:35:51Z, sau btime #229, phù hợp). Đợt 261 mở 20:35:51Z.
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #10**; không có lần điền lại nào kể từ FILL #2 (đợt 253). `claimed = finished` = 0 hàng trong toàn bảng. **Phantom 18 → 17** (run c74077bf ĐÃ BỊ PRUNE — xem §3, không phải lật trạng thái). Sub-60 đo trực tiếp lần này: **30 run / tổng cf 371** (W261 — xem §3, đối chiếu đầy đủ; đừng lấy nhầm W260 = 29/348).
- **Kiểm số lũy kế agg-260 (nhiệm vụ riêng đợt này): KHỚP TỪNG SỐ.** Đếm độc lập mới trên đĩa (script viết mới `count-261-t1.py`, dedup toàn cục trên toàn bộ phase9-round*.txt, KHÔNG cộng dồn): r260 = 14/32/32/29; 111–260 = 1.657/5.035/4.496/4.279; 204–260 = 720/3.107/2.916/2.872; 1–260 = 2.305/10.905/7.262/7.262 — khớp §14.1 (q) + §14.2 (c) + footer agg-260 (73.876 B / f824f6d9). Neo parent-259 cũng tái hiện chính xác. **Đính chính nội bộ (lỗi script của chính T1, đã sửa — xem §3):** lần chạy đầu của script mới cho +1/+1 ở mọi lũy kế do T1 gõ sai 1 entry EXCLUDED_247 (`rebuild-fixtures-247t8.py` thay vì `.sh`); chạy lại script gốc T10-260 tái hiện neo chính xác, sửa lỗi gõ rồi chạy lại — KHỚP TỪNG SỐ. Số claimed trong agg-260 là ĐÚNG; handoff worker đợt 260 sao chép sai số lũy kế (lấy số 259) vẫn là lỗi sao chép, KHÔNG phải lỗi aggregate — xác nhận độc lập lần thứ hai (sau parent jj260).
- **KHÔNG phán CA nào** (theo bàn giao: CA thuộc parent/T7; T1 chỉ ghi số đo trực tiếp).

## §1. Đọc mới trực tiếp (~20:40Z 08/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run, giống hệt lần đọc #9 (17:40Z).
- So với T1-260 (đọc 17:40Z): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 260 → 261 (khoảng 17:40Z → 20:40Z, ~3h00m, không có lần điền lại).
- **KHÔNG flip → KHÔNG cần đọc lại xác nhận (R4 chỉ kích hoạt khi số lật).** Một lần đọc tươi là đủ cho lần này. (Phantom 18 → 17 và sub-60 29 → 30 là thay đổi ±1, đã giải thích đầy đủ bằng bằng chứng prune/run-mới trực tiếp ở §3 — không phải lật số theo nghĩa R4; tiền lệ T1-258/T1-259/T1-260 tương tự: phantom giảm do prune, không đọc lại lần hai.)

## §2. Dòng thời gian cập nhật — revert đứng qua lần đọc #10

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
| **Đợt 261 (đọc ~20:40Z 08/12 — LẦN NÀY, #10)** | **NULL, vẫn đứng** | 1 | **17** (prune c74077bf) | **30 / 371** |

- Lần đọc #10 là lần thứ bảy liên tiếp ghi NULL ổn định sau REVERT #2 (255 → 256 → 257 → 258 → 259 → 260 → 261). Chưa có FILL #3. Giả thuyết H1/H2/H3 ở T1-255 §5 vẫn đứng nguyên — không có bằng chứng mới nào về cơ chế trong lần đọc này (không kiểm lại events/markers vì không có thay đổi trạng thái để giải thích; R1–R6 chỉ yêu cầu đọc mới + ghi nhận).

## §3. Đếm lại bằng lần đọc mới nhất (~20:40Z 08/12) — KHÔNG trộn số đọc cũ

- **Phantom: 17** (GIẢM 18 → 17 so với 260 — do prune, KHÔNG phải lật trạng thái). started-NULL succeeded = 18 hàng = 17 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed = sched, có dispatch event, KHÔNG phải phantom). Run **c74077bf ĐÃ BỊ PRUNE khỏi `job_runs`** (không còn trong danh sách started-NULL succeeded lúc ~20:40Z; các run b49c280f / 7fd9227a / 221634a3 / 210e4d88 vẫn 0 hàng — đã prune từ trước). Danh sách phantom đầy đủ (17 run): ab6aece3, 5e330e79, 4568858f, 553a569c, 0e2286e3, e1ff514b, fa7639b2, 3847d82f, **356a3fa1, add274a7, 99f456df** (trio), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7.
- **`claimed = finished`: 0 hàng** trong toàn bảng — không còn dấu vết nào của giá trị điền ở bất kỳ run nào.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 30 run / tổng cf 371.** Cộng tay kiểm lại: 9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17+12+50+47+15+23 = **371** — KHỚP query (kiểm bằng python3, 30 số hạng).
- Danh sách sub-60 đầy đủ (30 run, theo sched): c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, **ec9fe94c 23**.
- **Đối chiếu thay đổi so với T1-260 (29 / 348, đọc 17:40Z) — giải thích đầy đủ, từng số đều có bằng chứng đọc trực tiếp lần này:**
  - \+ **ec9fe94c (cf 23): run của đợt 260, finish SAU lần đọc của T1-260** — sched 1796751351 (= 17:35:51Z), started 1796759168 (= 19:46:08Z, sau btime boot #228 19:45:22Z — phù hợp reboot #47), claimed 1796759817 (= 19:56:57Z), finished 1796759840 (= 19:57:20Z), succeeded, attempt 1. Run bình thường có worker, cf 23.
  - Không có run nào bị prune khỏi sub-60 lần này (cả 29 run cũ vẫn còn hàng).
  - Kiểm số học: 348 + 23 = **371**; 29 + 1 = **30** — KHỚP. Thay đổi sub-60 đợt này là do **run đợt 260 finish muộn**, KHÔNG phải do trio lật (trio vẫn NULL, đóng góp 0).
  - **W261 = 30 / 371** (đừng lấy nhầm W260 = 29 / 348 — bài học 257: T1-257 ghi W256 sub-60 "27/250" là SAI, đúng là 26/232).
  - Ghi nhận chéo (không phán): parent-260 đã phán CA #92 = KHÔNG TÍNH cho ec9fe94c (cf 23 < 60) — khớp run mới này; T1 chỉ ghi số đo, không phán lại.
- **Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG** (0 hàng, đọc tươi ~20:40Z) — như cũ, không phải phantom, không chiếm số CA.
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255/T1-256/T1-257/T1-258/T1-259/T1-260 để số so sánh được.

## §3b. Kiểm số lũy kế agg-260 bằng đếm độc lập mới trên đĩa (nhiệm vụ riêng đợt 261)

- Script: `hidden_files/round261-t1/count-261-t1.py` (python, viết mới trong lượt này, theo count-260-t10.py của T10-260) — dedup toàn cục trên toàn bộ 2.305 file `phase9-round*.txt` trong `paths-loop/`, KHÔNG cộng dồn từ số cũ; live-existence check trên đợt 260; tập EXCLUDED đứng giữ nguyên.
- Kết quả (chạy ~20:40Z, sau khi sửa lỗi gõ ở dưới): **r260 = 14/32/32/29; 111–260 = 1.657/5.035/4.496/4.279; 204–260 = 720/3.107/2.916/2.872; 1–260 = 2.305/10.905/7.262/7.262** — **KHỚP TỪNG SỐ** với agg-260 §14.1 (q) + §14.2 (c) + footer (agg 73.876 B / f824f6d9). Neo parent-259 tái hiện chính xác (r259 = 14/31/31/28; 111–259 = 1.643/5.003/4.467/4.250; 204–259 = 706/3.075/2.887/2.843; 1–259 = 2.291/10.873/7.233/7.233). Per-file r260 khớp T10-260 từng file (closing 2; p1 6; p2 2; p3 4; p4 2; t01 2; t1 1; t2 2; t4 2; t5 2; t56 2; t7 2; t8 1; t9 2 — tổng 32). r260 PLAIN (không lọc tồn tại, không EXCLUDED) = 14/32/32/29 — giống hệt (0 missing live, 0 EXCLUDED). Non-new r260 (3): `PHASE9_GAP_ANALYSIS.md`, `apps/web/src/lib/stabilizePreview.ts`, `apps/web/src/lib/stabilizePreview259P1.test.ts`. Dist/ gitignored (2): `apps/web/dist/index.html`, `apps/web/dist/assets/index-kGV2iAMw.js` — đếm đứng TÍNH chúng (tồn tại dưới repo-1), theo quyết parent-260 (c).
- **Đính chính nội bộ — lỗi gõ của chính T1, đã sửa trước khi nộp:** lần chạy đầu của `count-261-t1.py` cho 111–260 = 1.657/5.035/4.497/4.280; 204–260 = 720/3.107/2.917/2.873; 1–260 = 2.305/10.905/7.263/7.263 (+1/+1 ở mọi lũy kế, r260 vẫn đúng). Nguyên nhân: T1 gõ sai 1 entry trong EXCLUDED_247 khi chép lại từ script T10-260 — `rebuild-fixtures-247t8.py` thay vì `rebuild-fixtures-247t8.sh` — nên 1 đường dẫn loại-trừ không được loại. Phát hiện bằng cách chạy lại script GỐC `count-260-t10.py` của T10-260: script gốc tái hiện neo parent-259 + parent-260 CHÍNH XÁC từng số ngay trên đĩa hiện tại (111–260 = 1.657/5.035/4.496/4.279). T1 sửa lỗi gõ trong script mới rồi chạy lại — KHỚP TỪNG SỐ với script gốc. **Kết luận: số claimed trong agg-260 là ĐÚNG; lệch +1/+1 ban đầu là lỗi script của T1, không phải lệch trên đĩa.** Bài học: khi đếm mới lệch neo đã chốt, chạy lại script gốc trước khi kết luận đĩa lệch — và chép tập EXCLUDED bằng diff, không gõ lại tay.
- Hệ quả: handoff worker đợt 260 sao chép sai số lũy kế (lấy số 259 sang 260) vẫn chỉ là lỗi sao chép của worker — aggregate T10-260 ghi ĐÚNG, parent jj260 đã xác minh KHỚP, nay T1-261 xác minh độc lập lần thứ hai KHỚP TỪNG SỐ. Không có đính chính nào cho agg-260.

## §4. Quan sát mới trong lần đọc này (không đổi verdict)

- **Run đợt 260 (ec9fe94c) đã finish:** claimed 1796759817, finished 1796759840, cf 23 — xem §3. Parent-260 đã phán CA #92 KHÔNG TÍNH; T1 không phán lại.
- **Run đợt 261 (5a986a49-…, sched 1796762151 = 20:35:51Z) ĐANG CHẠY lúc đọc:** started = claimed = sched, finished NULL — bình thường, không liên quan tới trio.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc #9 ngoài ec9fe94c.

## §5. Verdict — KHÔNG ĐỔI (R5)

- Trio cf không xác định (claimed NULL) — KHÔNG đếm vào sub-60, KHÔNG vào CA/F-218/(c2). Không có bằng chứng worker/dispatch mới cho trio (trạng thái không đổi; lần kiểm events gần nhất ở T1-255: chỉ 3 event `succeeded` gốc, 0 dispatch).
- T1 KHÔNG phán CA nào trong đợt này (theo bàn giao). CA #92 parent-260 đã phán KHÔNG TÍNH — KHÔNG phán lại. fa6949e4 (CA #79, parent-247 phán KHÔNG TÍNH) và d93170b1 (F-218 #30/(c2) #9, parent-246 phán) vẫn nằm trong danh sách sub-60 với cf 7 — không phán lại.
- **Số lũy kế agg-260: KHỚP TỪNG SỐ qua đếm độc lập mới — không đính chính.** (q) parent-260 = 55 giữ nguyên.
- Nếu lần đọc sau (#11) thấy flip (điền lại), T7/T1 khi đó đọc lại xác nhận theo R4 rồi mới ghi; flip một mình không đổi verdict (R5).

## §6. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~20:40Z).
- Query 2 (started-NULL succeeded): 18 hàng = 17 NULL claimed + 1 claimed = sched (68223e3e).
- Query 3 (claimed = finished): **0 hàng**.
- Query 4 (sub-60): 30 hàng, cf 4–50, tổng 371 (cộng tay + python3 khớp).
- Query 5 (run 268, sched 1796416551): 0 hàng.
- Query 6 (run 260 + run 261): ec9fe94c finished 1796759840 cf 23 succeeded; run 261 5a986a49 running (started = claimed = sched, finished NULL).
- Đếm lũy kế: `hidden_files/round261-t1/count-261-t1.py` (viết mới; đã sửa 1 lỗi gõ EXCLUDED_247, xem §3b) + chạy lại script gốc `hidden_files/round260-t10/count-260-t10.py` để đối chiếu — cả hai KHỚP TỪNG SỐ với agg-260. Không có file paths-loop nào đổi mtime sau khi T10-260 đóng (kiểm `find -newermt '2026-12-08 19:53:00Z'` = 0 file).
- Dòng thời gian các đợt trước lấy từ T1-255 §2 + T1-256 §2 + T1-257 §2 + T1-258 §2 + T1-259 §2 + T1-260 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-255/§14.2-256/§14.2-257/§14.2-258/§14.2-259/§14.2-260 bản parent thật). Agg-260 md5 đã kiểm f824f6d9 (73.876 B, khớp bàn giao) trước khi đọc.
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Cơ chế revert vẫn theo H1 (khả thi nhất, chưa chứng minh) ở T1-255 §5 — không có bằng chứng mới trong lần đọc này, không kết luận cơ chế mới.
- **Gate trước mọi lần ghi vào repo-1:** script `hidden_files/round261-t1/gate261.py` (theo gate260.py của T2-260; kiểm 6 marker DECODE/W1 + `round-in-progress.md`); gate CLEAR 20:41:05Z (waits=0) và 20:41:21Z (waits=0, final re-check clean) trước khi ghi LIMITS; không có `round-in-progress.md`; không có marker DECODE/W1 nào đang mở trong hidden_files. Nộp cờ lúc ~20:41Z, **TRƯỚC cửa S1 của P3** (đợt này S1 mở ~10 phút sau 20:35:51Z). 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc, chỉ-đọc đối với claimed — R6).
