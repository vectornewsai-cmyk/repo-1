# PHASE9 ROUND 285 — T1 LIMITS (W284 FINAL 53/646 neo lịch sử — run 284 cf-final 4; 8bdc2bf4 ĐÃ BỊ PRUNE, đếm sống 52/629; W285 TẠM 52/629; hàng cũ nhất nay 4b8f96db)

- Luồng: T1 — xác minh W284 FINAL + sub-60 W285 (bàn giao (q)-284: "T1-285: chốt W285 (W284 FINAL 53/646; 8bdc2bf4 sắp bị prune)"; §14.1 (q)-284: "T1-285: chốt W284 (cf-final run 284 + prune 8bdc2bf4)").
- Đọc mới: **~14:36–14:37Z 12/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema guide + querying + table guides đã đọc trước khi query). Đợt 285 mở 14:35:51Z, FREEZE ~16:35:51Z, hạn cứng 17:35:51Z (theo brief).
- Aggregate đợt 284 lúc T1 đọc: `docs/PHASE9_ROUND284_LIMITS.md` 41.972 B / md5 `769ee67fdefa23709dce575073f36f90`, mtime 13:19:13Z; **§14.2-284 ĐÃ CÓ quyết parent** — (h)-284: "Sub-60 W284 FINAL = 53/646 (từ W284 TẠM 52/642 + run 284 cf-final 4 < 60; 917d0ef6 đã prune, 8bdc2bf4 còn nguyên)"; (q)-284: "(q) parent-284 = 101".
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~14:36Z: `uptime -s` 14:35:07Z, btime 1797086107 = 14:35:07Z, boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f`. Boot này bắt đầu 44 giây TRƯỚC khi đợt mở (brief: khả năng #280/reboot #99). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (W284): **W284 FINAL = 53 run / tổng cf 646 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-284 về run 284.** Run 284 (c7298b76) đã kết thúc với cf-final **Z = 4** (< 60) nên theo công thức T1-284: 53/(642+4) = **53/646**. **Nhưng 8bdc2bf4 (cf 17) nay ĐÃ BỊ PRUNE** (COUNT theo rid8 = 0 lúc đọc ~14:36Z; (h)-284 ghi còn nguyên lúc parent chốt ~13:18–13:19Z, nên prune xảy ra trong (13:19Z, 14:36Z]) — theo caveat snapshot (cùng họ F-275-T1-1, tiền lệ 917d0ef6 đợt 284) **neo W284 FINAL GIỮ 53/646, không sửa ngược; đếm sống nay 52/629, không còn tái hiện được 53/646.**
- Kết quả chính (prune): **8bdc2bf4 ĐÃ BỊ PRUNE THẬT** — cảnh báo §3-284/T1-284 đã xảy ra. Hàng cũ nhất nay là **4b8f96db** (sched 1796481351 = 14:35:51Z 05/12, cf 8, succeeded — cũng là thành viên sub-60). Đúng 1 hàng bị prune kể từ neo: 53/646 → 52/629 = −1 run / −17 cf, khớp cf 17 của 8bdc2bf4. **Cảnh báo mới cho lúc parent chốt W285: lần prune kế tiếp chạm 4b8f96db (cf 8) — nếu prune tới trước lúc chốt, W285 giảm thêm 1 run / 8 cf so với công thức dưới (52/(621+Z) nếu Z < 60; 51/621 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W285): **W285 TẠM = 52/629 — CHƯA CHỐT** (run 285 đang chạy, finished NULL). Khi run 285 xong với cf-final Z: nếu Z < 60 thì W285 = **53/(629+Z)**, nếu Z ≥ 60 thì W285 = **52/629** — trừ prune thêm 4b8f96db (−1/−8) nếu xảy ra; parent cộng Z lúc đóng (cùng mẫu (h)-284).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, **W284 FINAL 53/646 (neo lịch sử; đếm sống sau prune 8bdc2bf4 = 52/629)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận bằng tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~14:36Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới, không mở lại lane. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-285 (đếm #13 theo (q)-284); số 0 của T1-285 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 285 = 14 spawn, sid 3211–3224** (worker run 285 17e6a12a…, COUNT = 14, min 3211, max 3224, created 1797086179). Sau sid 3196–3209 của đợt 284 có 1 sid trống giữa hai đợt: sid 3210 (parent e033d2dd…, created 1797081503) — không thuộc đợt 285.
- **KHÔNG phán CA nào** (CA #122 của run 284 parent đã phán ở (h)-284: KHÔNG TÍNH, NHẠY; CA #123 của run 285 thuộc T7-285/parent theo (q)-284; T1 chỉ ghi số đo trực tiếp ở §3/§4). Không có triple (m) mới đo được trong lần đọc này (run 285: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §211 thuộc T01-285 theo (q)-284). **KHÔNG sửa code.** Paths đợt này: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-284):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #12 = 0"; (q)-284: "T1-285: chốt W285 (W284 FINAL 53/646; 8bdc2bf4 sắp bị prune)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~14:36Z). Đây là đếm tripwire xác nhận đóng, KHÔNG phải lần đọc backfill mới: T1-285 KHÔNG query trio, KHÔNG đếm phantom. Nếu tripwire > 0 đã phải báo ngay parent (FILL tiềm năng) — kết quả 0 nên không có FILL mới.
- **Trạng thái đóng ghi nhận lần cuối (từ đọc #20, T1-272 — không đo lại):** trio 0/3; phantom GIỮ 3 (chỉ còn là xu hướng, không đếm riêng). Mọi khẳng định trio/phantom trong file này là TRÍCH LẠI từ (h)-272/(h)-284, không phải số đo mới, trừ tripwire COUNT ở trên.

## §2. Dòng thời gian cập nhật — chuỗi lần đọc backfill dừng ở #20

| Giai đoạn | Trạng thái claimed trio | Số đọc | Phantom | Sub-60 (run / tổng cf) |
|---|---|---|---|---|
| Đợt 272 (đọc ~20:42Z 10/12 — LẦN #20, LẦN CUỐI) | KHÔNG KIỂM CHỨNG ĐƯỢC (trio 0/3) — parent ĐÓNG LANE ở (h)-272 | 1 | 3 (GIỮ) | 45/543 TẠM (cuối đợt parent-final 46/554) |
| Đợt 273 (LANE ĐÃ ĐÓNG) | (không đọc) | — | (tripwire T7 đếm #1 = 0) | 46/555 TẠM (parent-final 47/572) |
| Đợt 274 (LANE ĐÃ ĐÓNG) | (không đọc) | — | (tripwire T7 đếm #2 = 0) | 46/567 TẠM (parent-final 47/579) |
| Đợt 275 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio) | — | (tripwire T7 đếm #3 = 0) | 46/574 TẠM (parent-final 47/582) |
| Đợt 276 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #4 = 0) | 47/582 TẠM (parent-final 48/588) |
| Đợt 277 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #5 = 0) | 48/588 TẠM (parent-final 49/594) |
| Đợt 278 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #6 = 0) | 49/594 TẠM (parent-final 50/600) |
| Đợt 279 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #7 = 0) | 50/600 TẠM (parent-final 51/607) |
| Đợt 280 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (không đếm riêng) | 51/607 TẠM (parent-final 52/612) |
| Đợt 281 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #9 = 0) | 51/604 TẠM (c2d2b185 đã prune; FINAL 52/657 chốt ở đợt 282) |
| Đợt 282 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire đếm #10 = 0 theo (h)-282) | 52/657 TẠM (FINAL 53/662 parent chốt ở (h)-282 — run 282 cf-final 5; c1d8e8b8 prune ~08:37Z 12/12) |
| Đợt 283 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire đếm #11 = 0 theo (h)-283) | 52/644 TẠM (FINAL 53/649 parent chốt ở (h)-283 — run 283 cf-final 5; 917d0ef6 còn nguyên lúc chốt) |
| Đợt 284 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire đếm #12 = 0 theo (h)-284) | 52/642 TẠM (FINAL 53/646 parent chốt ở (h)-284 — run 284 cf-final 4; 8bdc2bf4 còn nguyên lúc chốt) |
| **Đợt 285 (LẦN NÀY — LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0)** | **(không đọc trio — chuỗi dừng ở #20)** | — | **(không đếm riêng)** | **8bdc2bf4 đã prune → 52/629 TẠM — CHƯA CHỐT (run 285 đang chạy; hàng cũ nhất nay 4b8f96db)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~14:36Z 12/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 52 run / tổng cf 629** (SUM query trực tiếp = 52/629; cộng tay python3 trên 52 số hạng = 629). **W285 TẠM = 52/629; W284 FINAL neo lịch sử = 53/646 theo (h)-284** (chênh đúng prune 8bdc2bf4: −1/−17).
- Danh sách sub-60 đầy đủ (52 run, theo sched): 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, **c7298b76 4**.
- **Đối chiếu thay đổi so với W284 TẠM (52/642, T1-284) — từng số có bằng chứng đọc trực tiếp lần này:**
  - **Run 284 (c7298b76-14a9-4802-ae8b-c64c1d86fe2c) ĐÃ KẾT THÚC, cf-final Z = 4 < 60 — vào sub-60.** Kiểm trực tiếp run 284: sched 1797075351 = 11:35:51Z 12/12, started 1797075351 = 11:35:51Z, claimed 1797081493 = 13:18:13Z, finished 1797081497 = 13:18:17Z, cf 4, status **succeeded**, worker 61ecd350-8acd-4b91-ba62-3871d30471f8, hist e6b65298-dd55-4569-b7ee-996bb42fe381, attempt 1, timeout false. Events run 284 (2): dispatched 15211 @11:35:51.032922Z; succeeded 15229 @13:18:17.037053Z. **CA #122 của run 284 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-284 — T1 chỉ ghi số đo, khớp (h)-284 từng số (sched/claimed/finished/cf/hist).**
  - Danh sách sống = đúng 52 run của T1-284 (thứ tự + cf từng run khớp) trừ 8bdc2bf4 17 ở đầu, cộng c7298b76 4 ở cuối. Kiểm số học: 642 + 4 = **646** (neo W284 FINAL 53/646); 646 − 17 = **629**, 53 − 1 = **52** (sống sau prune) — KHỚP.
  - Prune: **8bdc2bf4 ĐÃ BỊ PRUNE** (COUNT rid8 8bdc2bf4 = 0; 8 hàng cũ nhất nay: 4b8f96db 1796481351 cf 8 succeeded / 7d25f2d2 1796492151 / fd0e55a1 1796502951 / 7b70952e 1796513751 / e3573788 1796524551 / 73f196fd 1796535351 / 91a1de22 1796546151 / 8ca661ca 1796556951 cf 188 timeout). (h)-284 ghi 8bdc2bf4 còn nguyên lúc parent chốt nên prune trong (13:19Z, 14:36Z] 12/12 — thời điểm chính xác không khoanh hẹp hơn được. **Cảnh báo mới: lần prune kế tiếp chạm 4b8f96db (cf 8, thành viên sub-60); nếu prune tới trước khi parent chốt W285, W285 giảm thêm 1 run / 8 cf so với công thức dưới (52/(621+Z) nếu Z < 60; 51/621 nếu Z ≥ 60), cần kiểm lại hàng cũ nhất lúc chốt. Caveat snapshot: W284 FINAL 53/646 giữ làm neo lịch sử, đếm sống nay 52/629.**
  - **Không có run trung gian nào giữa run 284 và run 285** (sched trong (1797075351, 1797086151] chỉ có run 285).
  - **W285 TẠM = 52/629. W285 CHƯA CHỐT:** run 285 đang chạy (xem dưới). Khi xong với cf-final Z: Z < 60 → **53/(629+Z)**; Z ≥ 60 → **52/629** — trừ prune thêm (4b8f96db: −1/−8 nếu prune tới); parent chốt lúc đóng. Nộp số TẠM + công thức trước FREEZE đúng mẫu 271–284; T1 kiểm lại run 285 ngay trước .done (§7), nếu đã xong thì đọc lại và chốt FINAL.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3; cf = finished − claimed, 0 ≤ cf < 60): 52 hàng (48 succeeded + 2 timeout b02b0c7d/d06e2124 cf 14/13 + 2 failed 3f94e90c cf 9 và 8c0d9544 cf 53).
- **Run 285 (07a1bc28-e54b-48e1-b5ef-7bf7aa827e42, sched 1797086151 = 14:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched 1797086151, finished NULL, status running, worker_agent_id 17e6a12a-9cd8-45a0-a890-63f81bb89bf3 (parent/main agent của lượt này — khớp requester id trong brief T1), hist NULL, attempt 1, worker_execution_timed_out = false. 1 event lúc đọc: dispatched 15234 @14:35:51.028187Z.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-285 KHÔNG kiểm dist đợt này (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-284.
- **Neo 284 đối chiếu (aggregate đã xác minh md5 trên đĩa):** 41.972 B / `769ee67f`; W284 FINAL = 53/646 theo §14.2 (h)-284; (q) T10-284 = 100, (q) parent-284 = 101.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797086107 = 14:35:07Z, boot_id c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f (kiểm trực tiếp `uptime -s` + /proc/stat + boot_id lúc ~14:36Z). Boot bắt đầu 44 giây trước sched run 285 14:35:51Z, sau khi run 284 finished 13:18:17Z và aggregate 284 mtime 13:19:13Z. Brief ghi khả năng #280/reboot #99. T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — T1 chỉ ghi số đo, KHÔNG phán chuỗi (T7-285/parent quyết):** run 284 worker cuối 61ecd350… / hist e6b65298… (worker gốc lúc T1-284 đọc khi đang chạy) — hist NON-NULL sau khi kết thúc, cùng mẫu các đợt trước. Run 285 worker 17e6a12a… / hist NULL lúc đang chạy. Không suy diễn cơ chế.
- **(m) — KHÔNG có triple mới đo được:** run 285 chỉ dispatched 15234 lúc đọc; 0 event requeue/reattach của run 285. (m) thuộc T2-285/parent.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc này ngoài run 285 (còn chạy, chưa vào danh sách).

## §5. Kiểm các đính chính (p)-284 liên quan T1

- **(h)-284 W284 FINAL 53/646 — XÁC MINH TRỰC TIẾP run 284, NEO LỊCH SỬ ĐỨNG:** run 284 cf-final 4 (< 60), succeeded, sched/started/claimed/finished/worker/hist kiểm trực tiếp lần này (§3); 642 + 4 = 646. 8bdc2bf4 còn nguyên lúc parent chốt theo (h)-284 nhưng nay đã prune nên đếm sống 52/629 — không sửa ngược neo. **Không còn nợ.**
- **(h)-284 tripwire đếm #12 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire COUNT của T1-285 = 0 (§1). Lane backfill ĐÃ ĐÓNG đứng.
- **(q)-284 "8bdc2bf4 sắp bị prune" — ĐÃ XẢY RA THẬT trong (13:19Z, 14:36Z] 12/12** (COUNT rid8 = 0; sống 52/629, hàng cũ nhất nay 4b8f96db cf 8). Cảnh báo chuyển sang 4b8f96db cho lúc parent chốt W285 (nếu prune tới: −1 run / −8 cf).
- Các đính chính (p)-284 khác không thuộc lane T1 — T1-285 không kiểm lại (ngoài brief).

## §6. Spawn đợt 285 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 285 = 14 (sid 3211–3224).** Worker run 285 (17e6a12a-9cd8-45a0-a890-63f81bb89bf3) spawn 14 lần (`agent.subagent_spawns` COUNT = 14 theo parent_agent_id, min 3211, max 3224, created 1797086179). Sau 3196–3209 của đợt 284 có 1 sid trống: sid 3210 (parent e033d2dd-59b9-46f1-ac13-c851d51657ac, created 1797081503), không thuộc đợt 285. T1-285 là một trong 14 spawn (chỉ đếm + min/max, không đọc tên từng spawn).
- Query 1 (run 284 + 285): `scheduler.job_runs WHERE scheduled_for_utc IN (1797075351, 1797086151)` — run 284 succeeded cf 4; run 285 07a1bc28 running (started = claimed = sched, finished NULL, hist NULL, worker 17e6a12a).
- Query 2 (sub-60, KHÔNG lọc status, 0 ≤ cf < 60): 52 hàng, cf 3–53, tổng 629 (python3 cộng tay khớp: 52 số hạng, tổng 629).
- Query 2b (SUM độc lập): count 52, sum cf 629 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0 hàng.
- Query 4 (events run 284 + 285): run 284 2 event (dispatched 15211 / succeeded 15229, §3); run 285 dispatched 15234 @14:35:51.028187Z.
- Query 5 (run sched trong (1797075351, 1797086151]): chỉ run 285.
- Query 6 (8 hàng cũ nhất job): 4b8f96db 1796481351 → 8ca661ca 1796556951 (§3); COUNT rid8 8bdc2bf4 = 0.
- Query 7 (spawn): COUNT 14, min 3211, max 3224; kiểm sid 3209–3212 xác nhận sid 3210 thuộc parent khác.
- Giờ kiểm trực tiếp bằng python3 datetime UTC từ epoch: sched run 285 14:35:51Z; btime boot mở đợt 14:35:07Z; claimed/finished run 284 13:18:13Z/13:18:17Z.
- Giới hạn: muse.db chỉ SELECT; không có bảng audit/version history cho job_runs; không đọc code scheduler. Cơ chế worker_history không xác định được — chỉ ghi số đo. Thời điểm prune 8bdc2bf4 chỉ khoanh được trong (13:19Z, 14:36Z].
- **Gate trước mọi lần ghi:** mọi lần ghi file của T1-285 vào repo/paths chạy trong cùng lệnh shell với gate-check marker DECODE/W1 (repo-1/W1-ACTIVE, repo-1/DECODE-MEASURING, hidden_files/W1-ACTIVE, hidden_files/DECODE-MEASURING) nối bằng `|| exit 1` thật sự — gate BLOCKED thì lệnh ghi không chạy. Kiểm lúc bắt đầu ~14:36Z: cả 4 marker absent, round-in-progress.md không tồn tại. Chi tiết từng lần ghi ở §7. KHÔNG PUSH. KHÔNG sửa code sản phẩm. KHÔNG sửa GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS bản này): gate-check trong cùng lệnh `|| exit 1` trước và sau khi ghi; kết quả size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 nào lúc ghi — LIMITS không rơi vào cửa DECODE/W1 (nếu gate BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: T1 đọc lại sub-60/run 285/hàng cũ nhất/tripwire/spawn ngay trước paths/.done; nếu số đổi (prune 4b8f96db hoặc run 285 đã xong), T1 sửa LIMITS trong lệnh gate-check `|| exit 1` riêng rồi mới ghi paths/.done sau sửa cuối (kết quả ở báo cáo cuối của T1).**
- **Lần ghi cuối (paths + .done): ghi SAU lần sửa LIMITS cuối cùng, trong lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau khi ghi (kết quả ở báo cáo cuối của T1).**
- **Trạng thái chốt: W284 FINAL 53/646 neo lịch sử (run 284 cf-final 4; 8bdc2bf4 còn nguyên lúc parent chốt, đã prune trước ~14:36Z); W285 TẠM 52/629 (run 285 đang chạy lúc nộp) — công thức 53/(629+Z) nếu Z < 60, 52/629 nếu Z ≥ 60, trừ prune 4b8f96db (−1/−8) nếu xảy ra trước lúc chốt; parent chốt lúc đóng (cùng mẫu (h)-284). Backfill lane ĐÃ ĐÓNG, tripwire claimed=finished = 0. Nộp TRƯỚC FREEZE ~16:35:51Z. KHÔNG có F tự báo đợt này nếu mọi lần ghi đều CLEAR như gate-check đã ghi.**
