# PHASE9 ROUND 284 — T1 LIMITS (W283 FINAL 53/649 neo lịch sử — run 283 cf-final 5; 917d0ef6 ĐÃ BỊ PRUNE, đếm sống 52/642; W284 TẠM 52/642; hàng cũ nhất nay 8bdc2bf4)

- Luồng: T1 — xác minh W283 FINAL + sub-60 W284 (bàn giao (q)-283: "T1-284 chốt W283"; §14.1 (q)-283: "T1-284: chốt W283 (cf-final run 283 + prune 917d0ef6)").
- Đọc mới: **~11:36–11:37Z 12/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema guide + querying + table guides đã đọc trước khi query). Đợt 284 mở 11:35:51Z, FREEZE ~13:35:51Z, hạn cứng 14:35:51Z (theo brief).
- Aggregate đợt 283 lúc T1 đọc: `docs/PHASE9_ROUND283_LIMITS.md` 38.184 B / md5 `fd47f7f8fead2a2f7d2035dc5b54cbda`, mtime 10:25:37Z; **§14.2-283 ĐÃ CÓ quyết parent** — (h)-283: "Sub-60 W283 FINAL = 53/649 (từ W283 TẠM 52/644 + run 283 cf-final 5 < 60; c1d8e8b8 đã prune, 917d0ef6 còn nguyên)"; (q)-283: "(q) parent-283 = 99".
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~11:36Z: `uptime -s` 11:33:29Z, btime 1797075209 = 11:33:29Z, boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1`. Boot này bắt đầu 142 giây TRƯỚC khi đợt mở (brief: khả năng #279/reboot #98). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (W283): **W283 FINAL = 53 run / tổng cf 649 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-283 về run 283.** Run 283 (79fe2f1d) đã kết thúc với cf-final **Z = 5** (< 60) nên theo công thức T1-283: 53/(644+5) = **53/649**. **Nhưng 917d0ef6 (cf 7) nay ĐÃ BỊ PRUNE** (COUNT theo rid8 = 0 lúc đọc ~11:36Z; (h)-283 ghi còn nguyên lúc parent chốt ~10:24Z, nên prune xảy ra trong (10:24Z, 11:36Z]) — theo caveat snapshot (cùng họ F-275-T1-1, tiền lệ c1d8e8b8 đợt 283) **neo W283 FINAL GIỮ 53/649, không sửa ngược; đếm sống nay 52/642, không còn tái hiện được 53/649.**
- Kết quả chính (prune): **917d0ef6 ĐÃ BỊ PRUNE THẬT** — cảnh báo §1-283/T1-283 đã xảy ra. Hàng cũ nhất nay là **8bdc2bf4** (sched 1796470551 = 11:35:51Z 05/12, cf 17, timeout — cũng là thành viên sub-60). Đúng 1 hàng bị prune kể từ neo: 53/649 → 52/642 = −1 run / −7 cf, khớp cf 7 của 917d0ef6. **Cảnh báo mới cho lúc parent chốt W284: lần prune kế tiếp chạm 8bdc2bf4 (cf 17) — nếu prune tới trước lúc chốt, W284 giảm thêm 1 run / 17 cf so với công thức dưới (52/(625+Z) nếu Z < 60; 51/625 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W284): **W284 TẠM = 52/642 — CHƯA CHỐT** (run 284 đang chạy, finished NULL). Khi run 284 xong với cf-final Z: nếu Z < 60 thì W284 = **53/(642+Z)**, nếu Z ≥ 60 thì W284 = **52/642** — trừ prune thêm 8bdc2bf4 (−1/−17) nếu xảy ra; parent cộng Z lúc đóng (cùng mẫu (h)-283).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, **W283 FINAL 53/649 (neo lịch sử; đếm sống sau prune 917d0ef6 = 52/642)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận bằng tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~11:36Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới, không mở lại lane. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-284 (đếm #12 theo §14.1 (q)-283); số 0 của T1-284 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 284 = 14 spawn, sid 3196–3209** (worker run 284 e6b65298…, COUNT = 14, min 3196, max 3209, created 1797075385). Sau sid 3181–3193 của đợt 283 có 2 sid trống giữa hai đợt: sid 3194 (parent 0ab8f854…, created 1797070944) và sid 3195 (parent e033d2dd…, created 1797071102) — không thuộc đợt 284.
- **KHÔNG phán CA nào** (CA #121 của run 283 parent đã phán ở (h)-283: KHÔNG TÍNH, NHẠY; CA của run 284 thuộc T7-284/parent; T1 chỉ ghi số đo trực tiếp ở §3/§4). Không có triple (m) mới đo được trong lần đọc này (run 284: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §210 thuộc T01-284 theo (q)-283). **KHÔNG sửa code.** Paths đợt này: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-283):** "Tripwire (a) đếm #11 = 0; backfill ĐÃ ĐÓNG"; (q)-283: "T1-284 chốt W283".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~11:36Z). Đây là đếm tripwire xác nhận đóng, KHÔNG phải lần đọc backfill mới: T1-284 KHÔNG query trio, KHÔNG đếm phantom. Nếu tripwire > 0 đã phải báo ngay parent (FILL tiềm năng) — kết quả 0 nên không có FILL mới.
- **Trạng thái đóng ghi nhận lần cuối (từ đọc #20, T1-272 — không đo lại):** trio 0/3; phantom GIỮ 3 (chỉ còn là xu hướng, không đếm riêng). Mọi khẳng định trio/phantom trong file này là TRÍCH LẠI từ (h)-272/(h)-283, không phải số đo mới, trừ tripwire COUNT ở trên.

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
| **Đợt 284 (LẦN NÀY — LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0)** | **(không đọc trio — chuỗi dừng ở #20)** | — | **(không đếm riêng)** | **917d0ef6 đã prune → 52/642 TẠM — CHƯA CHỐT (run 284 đang chạy; hàng cũ nhất nay 8bdc2bf4)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~11:36Z 12/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 52 run / tổng cf 642** (SUM query trực tiếp = 52/642; cộng tay python3 trên 52 số hạng = 642). **W284 TẠM = 52/642; W283 FINAL neo lịch sử = 53/649 theo (h)-283** (chênh đúng prune 917d0ef6: −1/−7).
- Danh sách sub-60 đầy đủ (52 run, theo sched): 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, **79fe2f1d 5**.
- **Đối chiếu thay đổi so với W283 TẠM (52/644, T1-283) — từng số có bằng chứng đọc trực tiếp lần này:**
  - **Run 283 (79fe2f1d-137a-44d2-b699-846a0ddad2b9) ĐÃ KẾT THÚC, cf-final Z = 5 < 60 — vào sub-60.** Kiểm trực tiếp run 283: sched 1797064551 = 08:35:51Z 12/12, started 1797066121 = 09:02:01Z, claimed 1797071091 = 10:24:51Z, finished 1797071096 = 10:24:56Z, cf 5, status **succeeded**, worker e8d405ba-cccd-4ee7-9005-c01211044b72, hist 0ab8f854-f3ee-41fd-98f7-d881b1ea00d1, attempt 1, timeout false. Events run 283 (5): dispatched 15182 @08:35:51.049358Z; requeued_after_restart 15189 @09:02:01.493143Z; dispatched 15190 @09:02:01.657419Z; reattached_after_restart 15191 @09:02:01.737331Z; succeeded 15204 @10:24:56.31039Z. **CA #121 của run 283 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-283 — T1 chỉ ghi số đo, khớp (h)-283 từng số (claimed/finished/cf/hist/worker).**
  - Danh sách sống = đúng 52 run của snapshot 2 T1-283 (thứ tự + cf từng run khớp) trừ 917d0ef6 7 ở đầu, cộng 79fe2f1d 5 ở cuối. Kiểm số học: 644 + 5 = **649** (neo W283 FINAL 53/649); 649 − 7 = **642**, 53 − 1 = **52** (sống sau prune) — KHỚP.
  - Prune: **917d0ef6 ĐÃ BỊ PRUNE** (COUNT rid8 917d0ef6 = 0; 8 hàng cũ nhất nay: 8bdc2bf4 1796470551 cf 17 timeout / 4b8f96db 1796481351 / 7d25f2d2 1796492151 / fd0e55a1 1796502951 / 7b70952e 1796513751 / e3573788 1796524551 / 73f196fd 1796535351 / 91a1de22 1796546151). (h)-283 ghi 917d0ef6 còn nguyên lúc parent chốt nên prune trong (10:24Z, 11:36Z] 12/12 — thời điểm chính xác không khoanh hẹp hơn được. **Cảnh báo mới: lần prune kế tiếp chạm 8bdc2bf4 (cf 17, thành viên sub-60); nếu prune tới trước khi parent chốt W284, W284 giảm thêm 1 run / 17 cf so với công thức dưới (52/(625+Z) nếu Z < 60; 51/625 nếu Z ≥ 60), cần kiểm lại hàng cũ nhất lúc chốt. Caveat snapshot: W283 FINAL 53/649 giữ làm neo lịch sử, đếm sống nay 52/642.**
  - **Không có run trung gian nào giữa run 283 và run 284** (sched trong (1797064551, 1797075351] chỉ có run 284).
  - **W284 TẠM = 52/642. W284 CHƯA CHỐT:** run 284 đang chạy (xem dưới). Khi xong với cf-final Z: Z < 60 → **53/(642+Z)**; Z ≥ 60 → **52/642** — trừ prune thêm (8bdc2bf4: −1/−17 nếu prune tới); parent chốt lúc đóng. Nộp số TẠM + công thức trước FREEZE đúng mẫu 271–283; T1 kiểm lại run 284 ngay trước .done (§7), nếu đã xong thì đọc lại và chốt FINAL.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3; cf = finished − claimed, 0 ≤ cf < 60): 52 hàng (47 succeeded + 3 timeout 8bdc2bf4/b02b0c7d/d06e2124 cf 17/14/13 + 2 failed 3f94e90c cf 9 và 8c0d9544 cf 53).
- **Run 284 (c7298b76-14a9-4802-ae8b-c64c1d86fe2c, sched 1797075351 = 11:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched 1797075351, finished NULL, status running, worker_agent_id e6b65298-dd55-4569-b7ee-996bb42fe381 (parent/main agent của lượt này — khớp requester id trong brief T1), hist NULL, attempt 1, worker_execution_timed_out = false. 1 event lúc đọc: dispatched 15211 @11:35:51.032922Z. Run 284 là run DUY NHẤT của job còn finished NULL lúc đọc.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-284 KHÔNG kiểm dist đợt này (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-283.
- **Neo 283 đối chiếu (aggregate đã xác minh md5 trên đĩa):** 38.184 B / `fd47f7f8`; W283 FINAL = 53/649 theo §14.2 (h)-283; (q) T10-283 = 98, (q) parent-283 = 99.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797075209 = 11:33:29Z, boot_id 397c96f1-ff17-4079-bb4c-c9fa08d296e1 (kiểm trực tiếp `uptime -s` + /proc/stat + boot_id lúc ~11:36Z). Boot bắt đầu 142 giây trước sched run 284 11:35:51Z, sau khi run 283 finished 10:24:56Z và aggregate 283 mtime 10:25:37Z. Brief ghi khả năng #279/reboot #98. T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — T1 chỉ ghi số đo, KHÔNG phán chuỗi (T7-284/parent quyết):** run 283 worker cuối e8d405ba… / hist 0ab8f854… (worker gốc lúc T1-283 đọc khi đang chạy) — hist NON-NULL sau khi kết thúc, cùng mẫu các đợt trước. Run 284 worker e6b65298… / hist NULL lúc đang chạy. Không suy diễn cơ chế.
- **(m) — KHÔNG có triple mới đo được:** run 284 chỉ dispatched 15211 lúc đọc; 0 event requeue/reattach của run 284. (m) thuộc T2-284/parent.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc này ngoài run 284 (còn chạy, chưa vào danh sách).

## §5. Kiểm các đính chính (p)-283 liên quan T1

- **(h)-283 W283 FINAL 53/649 — XÁC MINH TRỰC TIẾP run 283, NEO LỊCH SỬ ĐỨNG:** run 283 cf-final 5 (< 60), succeeded, sched/started/claimed/finished/worker/hist kiểm trực tiếp lần này (§3); 644 + 5 = 649. 917d0ef6 còn nguyên lúc parent chốt theo (h)-283 nhưng nay đã prune nên đếm sống 52/642 — không sửa ngược neo. **Không còn nợ.**
- **(h)-283 tripwire đếm #11 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire COUNT của T1-284 = 0 (§1). Lane backfill ĐÃ ĐÓNG đứng.
- **§14.1 (q)-283 "prune 917d0ef6" — ĐÃ XẢY RA THẬT trong (10:24Z, 11:36Z] 12/12** (COUNT rid8 = 0; sống 52/642, hàng cũ nhất nay 8bdc2bf4 cf 17). Cảnh báo chuyển sang 8bdc2bf4 cho lúc parent chốt W284 (nếu prune tới: −1 run / −17 cf).
- Các đính chính (p)-283 khác không thuộc lane T1 — T1-284 không kiểm lại (ngoài brief).

## §6. Spawn đợt 284 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 284 = 14 (sid 3196–3209).** Worker run 284 (e6b65298-dd55-4569-b7ee-996bb42fe381) spawn 14 lần (`agent.subagent_spawns` COUNT = 14 theo parent_agent_id, min 3196, max 3209, created 1797075385). Sau 3181–3193 của đợt 283 có 2 sid trống: sid 3194 (parent 0ab8f854…, created 1797070944) và sid 3195 (parent e033d2dd…, created 1797071102), không thuộc đợt 284. T1-284 là một trong 14 spawn (chỉ đếm + min/max, không đọc tên từng spawn).
- Query 1 (run 283 + 284): `scheduler.job_runs WHERE scheduled_for_utc IN (1797064551, 1797075351)` — run 283 succeeded cf 5; run 284 c7298b76 running (started = claimed = sched, finished NULL, hist NULL, worker e6b65298).
- Query 2 (sub-60, KHÔNG lọc status, 0 ≤ cf < 60): 52 hàng, cf 3–53, tổng 642 (python3 cộng tay khớp: 52 số hạng, tổng 642).
- Query 2b (SUM độc lập): count 52, sum cf 642 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0 hàng.
- Query 4 (events run 283 + 284): run 283 5 event (dispatched/requeued_after_restart/dispatched/reattached_after_restart/succeeded, §3); run 284 dispatched 15211 @11:35:51.032922Z.
- Query 5 (run sched trong (1797064551, 1797075351] + run finished NULL): chỉ run 284.
- Query 6 (8 hàng cũ nhất job): 8bdc2bf4 1796470551 → 91a1de22 1796546151 (§3); COUNT rid8 917d0ef6 = 0.
- Query 7 (spawn): COUNT 14, min 3196, max 3209; kiểm sid 3193–3210 xác nhận sid 3194/3195 thuộc parent khác.
- Giờ kiểm trực tiếp bằng python3 datetime UTC từ epoch: sched run 284 11:35:51Z; btime boot mở đợt 11:33:29Z; claimed/finished run 283 10:24:51Z/10:24:56Z.
- Giới hạn: muse.db chỉ SELECT; không có bảng audit/version history cho job_runs; không đọc code scheduler. Cơ chế worker_history không xác định được — chỉ ghi số đo. Thời điểm prune 917d0ef6 chỉ khoanh được trong (10:24Z, 11:36Z].
- **Gate trước mọi lần ghi:** mọi lần ghi file của T1-284 vào repo/paths chạy trong cùng lệnh shell với gate-check marker DECODE/W1 (repo-1/W1-ACTIVE, repo-1/DECODE-MEASURING, hidden_files/W1-ACTIVE, hidden_files/DECODE-MEASURING) nối bằng `|| exit 1` thật sự — gate BLOCKED thì lệnh ghi không chạy. Kiểm lúc bắt đầu ~11:36Z: cả 4 marker absent, round-in-progress.md không tồn tại. Chi tiết từng lần ghi ở §7. KHÔNG PUSH. KHÔNG sửa code sản phẩm. KHÔNG sửa GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS bản này): gate-check trong cùng lệnh `|| exit 1` trước và sau khi ghi; kết quả size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 nào lúc ghi — LIMITS không rơi vào cửa DECODE/W1 (nếu gate BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: T1 đọc lại sub-60/run 284/hàng cũ nhất/tripwire/spawn ngay trước paths/.done; nếu số đổi (prune 8bdc2bf4 hoặc run 284 đã xong), T1 sửa LIMITS trong lệnh gate-check `|| exit 1` riêng rồi mới ghi paths/.done sau sửa cuối (kết quả ở báo cáo cuối của T1).**
- **Lần ghi cuối (paths + .done): ghi SAU lần sửa LIMITS cuối cùng, trong lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau khi ghi (kết quả ở báo cáo cuối của T1).**
- **Trạng thái chốt: W283 FINAL 53/649 neo lịch sử (run 283 cf-final 5; 917d0ef6 còn nguyên lúc parent chốt, đã prune trước ~11:36Z); W284 TẠM 52/642 (run 284 đang chạy lúc nộp) — công thức 53/(642+Z) nếu Z < 60, 52/642 nếu Z ≥ 60, trừ prune 8bdc2bf4 (−1/−17) nếu xảy ra trước lúc chốt; parent chốt lúc đóng (cùng mẫu (h)-283). Backfill lane ĐÃ ĐÓNG, tripwire claimed=finished = 0. Nộp TRƯỚC FREEZE ~13:35:51Z. KHÔNG có F tự báo đợt này nếu mọi lần ghi đều CLEAR như gate-check đã ghi.**
