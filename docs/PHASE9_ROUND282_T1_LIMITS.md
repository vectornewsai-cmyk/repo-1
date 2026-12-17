# PHASE9 ROUND 282 — T1 LIMITS (W281 FINAL 52/657 — run 281 cf-final 53, c1d8e8b8 CHƯA bị prune; sub-60 W282 TẠM 52/657; 7f614cad đã prune, c1d8e8b8 nay là hàng cũ nhất)

- Luồng: T1 — sub-60 W282 + chốt W281 nếu đủ dữ kiện (bàn giao (q)-281: "T1-282: sub-60 W282 (W281 TẠM 51/604, công thức ở (h); c1d8e8b8 sắp bị prune)").
- Đọc mới: **~05:36–05:38Z 12/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema guide + querying + table guides job_runs/events/subagent_spawns đã đọc trước khi query).
- Đợt 282 mở 05:35:51Z 12/12/2026, FREEZE ~07:35:51Z, hạn cứng 08:35:51Z (theo brief). Aggregate đợt 281 lúc T1 đọc: `docs/PHASE9_ROUND281_LIMITS.md` 35.454 B / md5 `18bfb3bbc5b4b453dd9c4326472ee3af`, mtime 04:12:44Z; **§14.2-281 còn TRỐNG (chỉ có tiêu đề)** — quyết parent đợt 281 chưa viết lúc T1-282 đọc; W281 chốt dưới đây là chốt của T1 theo brief + công thức (h)-281, parent/T10 xác nhận FINAL.
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~05:36Z: `uptime -s` 05:30:43Z, btime 1797053443 = 05:30:43Z, boot_id `7b13ed33-1a54-44d1-8d40-53171bbbfcc9`, kernel 7.0.0-56-generic. Boot này bắt đầu 308 giây TRƯỚC khi đợt mở và khác boot #274 lúc aggregate 281 đóng (btime 03:11:46Z, boot_id `7b3f9312-19cc-42e9-8785-934d0c16a00c` theo §14.1-281). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (chốt W281): **W281 FINAL = 52 run / tổng cf 657 — ĐỦ DỮ KIỆN CHỐT.** Run 281 (8c0d9544) đã kết thúc với cf-final **Z = 53** (< 60) nên theo công thức (h)-281: 52/(604+53) = **52/657**. **c1d8e8b8 (cf 18) CHƯA bị prune** lúc đọc (~05:37Z) — nó nay là hàng cũ nhất toàn bảng, vẫn nằm trong danh sách sub-60; nhánh trừ prune (−1/−18) KHÔNG áp dụng cho W281. Đếm sống độc lập lần này = **52/657**, khớp công thức từng số.
- Kết quả chính (sub-60 W282): **W282 TẠM = 52/657 — CHƯA CHỐT** (run 282 đang chạy, finished NULL). Khi run 282 xong với cf-final Z: nếu Z < 60 thì W282 = **53/(657+Z)**, nếu Z ≥ 60 thì W282 = **52/657** — trừ prune thêm nếu có (xem caveat dưới); parent cộng Z lúc đóng (cùng mẫu (h)-280/(h)-281).
- **Prune kể từ T1-281 — ĐÃ PRUNE đúng 1 hàng đầu bảng, KHÔNG phải thành viên sub-60:** 7f614cad (sched 1796438151, cf 138, succeeded — hàng cũ nhất lúc T1-281) không còn trong bảng; hàng cũ nhất nay là **c1d8e8b8** (sched 1796448951, cf 18, timeout) — chính là thành viên sub-60 đầu tiên mà (q)-281 cảnh báo "sắp bị prune". Prune 7f614cad không đổi số sub-60. **Cảnh báo cho lúc parent chốt W282: lần prune kế tiếp sẽ chạm thẳng c1d8e8b8 — nếu nó bị prune trước lúc chốt, W282 giảm thêm 1 run / 18 cf so với công thức trên (52/(639+Z) nếu Z < 60; 51/639 nếu Z ≥ 60) — phải kiểm lại hàng cũ nhất lúc chốt.** Caveat snapshot (cùng họ F-275-T1-1): W281 FINAL 52/657 là snapshot lúc chốt này; nếu c1d8e8b8 bị prune sau đó, đếm sống sẽ không còn tái hiện được 52/657 — neo GIỮ 52/657, không sửa ngược. Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, **W281 FINAL 52/657**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận bằng tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (1 COUNT trực tiếp lần này, xem §1). Không query trio, không đếm phantom — không phải lần đọc backfill mới, không mở lại lane. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-282 theo (q)-281; số 0 của T1-282 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 282 = 14 spawn, sid 3166–3179** (kiểm lần 1 ~05:37Z, kiểm lại lần 2 trước khi ghi — không đổi; kiểm lại trước .done, xem §7). Nối tiếp liên tục sau sid 3152–3165 của đợt 281, không có sid trống giữa hai đợt lần này.
- **KHÔNG phán CA nào** (CA #119 của run 281 thuộc T7-282/parent theo (q)-281; T1 chỉ ghi số đo trực tiếp ở §3/§4). Không có triple (m) mới đo được trong lần đọc này (run 282: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §208 thuộc T01-282 theo (q)-281). **KHÔNG sửa code.** Paths đợt này: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-272; nhắc lại (h)-281):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #9 = 0 (phantom GIỮ 3 chỉ xu hướng)" — aggregate `docs/PHASE9_ROUND281_LIMITS.md` §14.1 (h) (§14.2-281 còn trống lúc đọc); (q)-281: "T7-282 phán CA #119 (run 281) + theo dõi phương án A; giữ tripwire backfill (a) `claimed = finished` bằng 1 COUNT mỗi lần đọc CA" và "T1-282: sub-60 W282 (W281 TẠM 51/604, công thức ở (h); c1d8e8b8 sắp bị prune)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~05:37Z). Đây là đếm tripwire xác nhận đóng, KHÔNG phải lần đọc backfill mới: T1-282 KHÔNG query trio, KHÔNG đếm phantom. Nếu tripwire > 0 đã phải báo ngay parent (FILL tiềm năng) — kết quả 0 nên không có FILL mới.
- **Trạng thái đóng ghi nhận lần cuối (từ đọc #20, T1-272 — không đo lại):** trio 0/3; phantom GIỮ 3 (chỉ còn là xu hướng, không đếm riêng). Mọi khẳng định trio/phantom trong file này là TRÍCH LẠI từ (h)-272/(h)-281, không phải số đo mới, trừ tripwire COUNT ở trên.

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
| Đợt 281 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #9 = 0) | 51/604 TẠM (c2d2b185 đã prune; **FINAL 52/657 chốt ở đợt 282 — run 281 cf-final 53**) |
| **Đợt 282 (LẦN NÀY — LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0)** | **(không đọc trio — chuỗi dừng ở #20)** | — | **(không đếm riêng)** | **52/657 TẠM — CHƯA CHỐT (run 282 đang chạy; c1d8e8b8 còn nguyên, nay là hàng cũ nhất)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~05:37Z 12/12) — KHÔNG trộn số đọc cũ

- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60/CA thuộc T7): 52 run / tổng cf 657 (W282 TẠM — CHƯA CHỐT; đồng thời là W281 FINAL vì run 281 đã xong và run 282 chưa vào danh sách).** SUM query trực tiếp trong muse.db = **52 / 657**; cộng tay kiểm lại bằng python3 trên 52 số hạng = **657** — KHỚP. Kiểm lại lần 2 trước khi ghi: **52/657 — không đổi**.
- Danh sách sub-60 đầy đủ (52 run, theo sched): c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, **8c0d9544 53**.
- **Đối chiếu thay đổi so với W281 TẠM (51/604, (h)-281) — từng số có bằng chứng đọc trực tiếp lần này:**
  - **Run 281 (8c0d9544-850e-4108-9ac1-2d4a09c3738f) ĐÃ KẾT THÚC, cf-final Z = 53 < 60 — vào sub-60.** Kiểm trực tiếp run 281: sched 1797042951 = 02:35:51Z 12/12, started 1797045149 = 03:12:29Z, claimed 1797049516 = 04:25:16Z, finished 1797049569 = 04:26:09Z, cf 53, status **failed**, worker 0543e442-081d-48e9-b585-0aa3927af2af, hist 69df74f9-a32a-44f1-804a-71725bf79b23, attempt 1, timeout false. Events run 281 (5): dispatched 15103 @02:35:51.030866Z; requeued_after_restart 15113 @03:12:29.703511Z; dispatched 15114 @03:12:29.761313Z; reattached_after_restart 15115 @03:12:29.807628Z; failed 15137 @04:26:09.395292Z. **CA #119 của run 281 thuộc T7-282/parent ((q)-281) — T1 chỉ ghi số đo.**
  - Danh sách lần này = đúng 51 run của T1-281 (thứ tự + cf từng run khớp) + 8c0d9544 53. Kiểm số học: 604 + 53 = **657**; 51 + 1 = **52** — KHỚP. **W281 FINAL = 52/657** theo công thức (h)-281 (Z = 53 < 60 → 52/(604+Z)).
  - Prune: **đúng 1 hàng đầu bảng bị prune kể từ T1-281 — 7f614cad cf 138 (không thuộc sub-60, prune không đổi số).** 8 hàng cũ nhất còn lại nay: c1d8e8b8 1796448951 (cf 18, timeout) / 917d0ef6 1796459751 / 8bdc2bf4 1796470551 / 4b8f96db 1796481351 / 7d25f2d2 1796492151 / fd0e55a1 1796502951 / 7b70952e 1796513751 / e3573788 1796524551. **c1d8e8b8 CHƯA bị prune** — cảnh báo (q)-281 chưa xảy ra tính tới ~05:37Z, nhưng nó nay đứng đầu bảng: **lần prune kế tiếp chạm thẳng nó; nếu prune tới trước khi parent chốt W282, W282 giảm thêm 1 run / 18 cf so với công thức (52/(639+Z) nếu Z < 60; 51/639 nếu Z ≥ 60), cần kiểm lại hàng cũ nhất lúc chốt. Caveat snapshot: W281 FINAL 52/657 giữ làm neo lịch sử kể cả khi c1d8e8b8 bị prune sau lúc chốt này.**
  - **Không có run trung gian nào giữa run 281 và run 282** (sched trong (1797042951, 1797053751] chỉ có run 282).
  - **W282 TẠM = 52/657. W282 CHƯA CHỐT:** run 282 đang chạy (xem dưới). Khi xong với cf-final Z: Z < 60 → **53/(657+Z)**; Z ≥ 60 → **52/657** — trừ prune thêm (c1d8e8b8: −1/−18 nếu prune tới); parent chốt lúc đóng. Nộp số TẠM + công thức trước FREEZE đúng mẫu 271–281; T1 kiểm lại run 282 ngay trước .done (§7), nếu đã xong thì đọc lại và chốt FINAL.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3; cf = finished − claimed, 0 ≤ cf < 60): 52 hàng (46 succeeded + 4 timeout c1d8e8b8/8bdc2bf4/b02b0c7d/d06e2124 cf 18/17/14/13 + 2 failed 3f94e90c cf 9 và 8c0d9544 cf 53).
- **Run 282 (9f3be5bc-288f-4a1c-9b9d-914950f23554, sched 1797053751 = 05:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched 1797053751, finished NULL, status running, worker_agent_id 27d36679-9cf3-42fc-95c0-9bdccb29e55d (parent/main agent của lượt này — khớp requester id trong brief T1), hist NULL, attempt 1, worker_execution_timed_out = false. 1 event lúc đọc: dispatched 15147 @05:35:51.040954Z. Run 282 là run DUY NHẤT của job còn finished NULL lúc đọc.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-282 KHÔNG kiểm dist đợt này (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-281.
- **Neo 281 đối chiếu (aggregate đã xác minh md5 trên đĩa):** 35.454 B / `18bfb3bb`; W281 TẠM = 51/604 theo §14.1 (h)-281, §14.2-281 còn trống lúc đọc; (q) T10-281 = 94, (q) parent-281 đề xuất 95 (chưa có quyết parent trên đĩa lúc đọc).

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt khác boot lúc aggregate 281 đóng:** btime 1797053443 = 05:30:43Z, boot_id 7b13ed33-1a54-44d1-8d40-53171bbbfcc9 (kiểm trực tiếp `uptime -s` + /proc/stat + boot_id lúc ~05:36Z). Boot #274 (bắt đầu 03:11:46Z theo aggregate 281) đã kết thúc; boot mới bắt đầu 05:30:43Z — sau khi run 281 finished 04:26:09Z và aggregate 281 đóng 04:12:44Z, trước sched run 282 05:35:51Z (trước 308 giây). T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — T1 chỉ ghi số đo, KHÔNG phán chuỗi (T7-282/parent quyết):** run 281 worker cuối 0543e442… / hist 69df74f9… (worker gốc lúc T1-281 đọc khi đang chạy) — hist NON-NULL sau khi kết thúc, cùng mẫu các đợt trước. Run 282 worker 27d36679… / hist NULL lúc đang chạy. Không suy diễn cơ chế.
- **(m) — KHÔNG có triple mới đo được:** run 282 chỉ dispatched 15147 lúc đọc; 0 event requeue/reattach của run 282. (m) thuộc T2-282/parent.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc này ngoài run 282 (còn chạy, chưa vào danh sách).

## §5. Kiểm các đính chính (p)-281 liên quan T1

- **(h)-281 W281 TẠM 51/604 + công thức — XÁC MINH TRỰC TIẾP VÀ CHỐT:** run 281 cf-final 53 (< 60), failed, sched/started/claimed/finished/worker/hist kiểm trực tiếp lần này (§3); 604 + 53 = 657; **W281 FINAL = 52/657**. c1d8e8b8 chưa bị prune nên không trừ −1/−18. **Không còn nợ.**
- **(h)-281 tripwire đếm #9 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire COUNT của T1-282 = 0 (§1). Lane backfill ĐÃ ĐÓNG đứng.
- **(q)-281 "c1d8e8b8 sắp bị prune" — CHƯA XẢY RA, NHƯNG SÁT HƠN:** tính tới ~05:37Z c1d8e8b8 còn nguyên và nay là hàng cũ nhất toàn bảng (7f614cad cf 138 đã prune kể từ T1-281); cảnh báo giữ nguyên cho lúc parent chốt W282 (nếu prune tới: −1 run / −18 cf).
- **(p)(10)-281 "c2d2b185 đã prune; parent kiểm hàng cũ nhất (c1d8e8b8) lúc chốt W281" — ĐÃ KIỂM:** c1d8e8b8 còn nguyên lúc chốt W281 ở §3.
- Các đính chính (p)-281 khác không thuộc lane T1 — T1-282 không kiểm lại (ngoài brief).

## §6. Spawn đợt 282 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 282 = 14 (sid 3166–3179; kiểm lần 1 ~05:37Z, lần 2 trước khi ghi — không đổi; kiểm lại trước .done, xem §7).** Worker run 282 (27d36679-9cf3-42fc-95c0-9bdccb29e55d) spawn 14 lần (`agent.subagent_spawns` COUNT = 14 theo parent_agent_id, min 3166, max 3179). Nối tiếp liên tục sau 3152–3165 của đợt 281 (không sid trống giữa hai đợt lần này). T1-282 là một trong 14 spawn (chỉ đếm + min/max, không đọc tên từng spawn).
- Query 1 (run 281 + 282): `scheduler.job_runs WHERE scheduled_for_utc IN (1797042951, 1797053751)` — run 281 failed cf 53; run 282 9f3be5bc running (started = claimed = sched, finished NULL, hist NULL, worker 27d36679).
- Query 2 (sub-60, KHÔNG lọc status, 0 ≤ cf < 60): 52 hàng, cf 3–53, tổng 657 (python3 cộng tay khớp: 52 số hạng, tổng 657).
- Query 2b (SUM độc lập, đọc 2 lần): count 52, sum cf 657 — khớp Query 2 cả hai lần.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0 hàng.
- Query 4 (events run 281 + 282): run 281 5 event (dispatched/requeued_after_restart/dispatched/reattached_after_restart/failed, §3); run 282 dispatched 15147 @05:35:51.040954Z.
- Query 5 (run sched trong (1797042951, 1797053751] + run finished NULL): chỉ run 282.
- Query 6 (8 hàng cũ nhất job): c1d8e8b8 1796448951 → e3573788 1796524551 (xem §3) — 7f614cad đã prune, c1d8e8b8 còn nguyên; kiểm lại 3 hàng cũ nhất lần 2: c1d8e8b8/917d0ef6/8bdc2bf4 — không đổi.
- Query 7 (spawn, đọc 2 lần): COUNT 14, min 3166, max 3179 — không đổi.
- Giờ kiểm trực tiếp bằng python3 datetime UTC từ epoch: sched run 282 05:35:51Z; btime boot mở đợt 05:30:43Z; claimed/finished run 281 04:25:16Z/04:26:09Z.
- Giới hạn: muse.db chỉ SELECT; không có bảng audit/version history cho job_runs; không đọc code scheduler. Cơ chế worker_history không xác định được — chỉ ghi số đo.
- **Gate trước mọi lần ghi:** mọi lần ghi file của T1-282 vào repo/paths chạy trong cùng lệnh shell với gate-check marker DECODE/W1 (repo-1/W1-ACTIVE, repo-1/DECODE-MEASURING, hidden_files/W1-ACTIVE, hidden_files/DECODE-MEASURING) nối bằng `|| exit 1` thật sự — gate BLOCKED thì lệnh ghi không chạy. Kiểm lúc bắt đầu ~05:36Z: cả 4 marker absent, round-in-progress.md không tồn tại. Chi tiết từng lần ghi ở §7. KHÔNG PUSH. KHÔNG sửa code sản phẩm. KHÔNG sửa GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS): gate-check 05:37:38Z — CLEAR (trước và sau khi ghi, cùng lệnh `|| exit 1`; cả 4 marker absent sau ghi); mtime 05:37:38.878745023Z, size 19.094 B, md5 `57578b1d2dc162bd1c341e649cf4bf56` (trước lần sửa §7 này). Không marker DECODE/W1 nào — LIMITS không rơi vào cửa DECODE/W1.**
- **Lần ghi 2 (sửa §7 — mục này): gate-check ngay trước khi sửa trong cùng lệnh `|| exit 1`. Kiểm cuối trước sửa (~05:38Z): run 282 vẫn running (finished NULL); sub-60 đọc lại lần 3: 52/657 — KHÔNG đổi; tripwire đọc lại: 0 — KHÔNG đổi; spawn kiểm lần 3: 14, sid 3166–3179 — KHÔNG đổi; hàng cũ nhất vẫn c1d8e8b8 (chưa prune). .done tạo SAU lần sửa LIMITS cuối cùng này.**
- **Lần ghi 3 (paths + .done): ghi SAU lần sửa §7 cuối cùng này, trong lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau khi ghi (kết quả ở báo cáo cuối của T1).**
- **Trạng thái chốt: W281 FINAL 52/657 (run 281 cf-final 53; c1d8e8b8 chưa prune lúc chốt); W282 TẠM 52/657 (run 282 đang chạy lúc nộp) — công thức 53/(657+Z) nếu Z < 60, 52/657 nếu Z ≥ 60, trừ prune c1d8e8b8 (−1/−18) nếu xảy ra trước lúc chốt; parent chốt lúc đóng (cùng mẫu (h)-281). Backfill lane ĐÃ ĐÓNG, tripwire claimed=finished = 0. Nộp TRƯỚC FREEZE ~07:35:51Z. KHÔNG có F tự báo đợt này nếu cả 3 lần ghi đều CLEAR như gate-check đã ghi.**
- 0 TBD trong file này sau khi §7 được điền ở lần sửa cuối.
