# PHASE9 ROUND 279 — T1 LIMITS (sub-60 W279 TẠM 50/600 CHƯA CHỐT + backfill lane ĐÃ ĐÓNG)

- Luồng: T1 — sub-60 W279 (bàn giao (q)-278: "T1-279: sub-60 W279 (W278 FINAL là 50/600 theo (h)-278; c2d2b185 sắp bị prune)") + backfill lane ĐÃ ĐÓNG, không mở lại.
- Đọc mới: **~20:37Z 11/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema guide + table guides job_runs/events/subagent_spawns đã đọc trước khi query).
- Đợt 279 mở 20:35:51Z, FREEZE ~22:35:51Z, hạn cứng 23:35:51Z (theo brief). Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~20:37Z: `uptime -s` 20:31:53Z, btime 1797021113 = 20:31:53Z, boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec`. Boot này bắt đầu 3 phút 58 giây TRƯỚC khi đợt mở và khác boot #268 lúc aggregate 278 ghi (btime 19:37:36Z, boot_id `afd2460e-b2cb-497c-9be3-041fd24e4cca` theo §14.2 (b)-278). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (sub-60): **W279 TẠM = 50 run / tổng cf 600 — CHƯA CHỐT** (run 279 đang chạy, finished NULL). Bằng đúng W278 FINAL 50/600 theo §14.2 (h)-278: run 278 (8b3e3733, cf-final 6) đã nằm trong W278 FINAL và vẫn nằm trong danh sách lần này; **không thành viên sub-60 nào bị prune** kể từ lần đọc T1-278 (danh sách 50 = 49 của T1-278 + 8b3e3733 cf 6; 594 + 6 = 600). Khi run 279 xong với cf-final Z: nếu Z < 60 thì W279 = **51/(600+Z)**, nếu Z ≥ 60 thì W279 = **50/600** — trừ prune thêm nếu có (xem caveat c2d2b185 dưới); parent cộng Z lúc đóng (cùng mẫu (h)-278).
- **Prune kể từ T1-278 — KHÔNG prune hàng nào, KHÔNG caveat mới kiểu F-275-T1-1:** 8 hàng cũ nhất toàn bảng lần này GIỐNG HỆT T1-278 §3 từng hàng (c2d2b185 1796427351 đứng đầu). **c2d2b185 (thành viên sub-60 đầu tiên, cf 8) VẪN CÒN, vẫn là hàng cũ nhất toàn bảng — chưa bị prune** như (q)-278 cảnh báo "sắp bị prune". Caveat F-275-T1-1 về snapshot W274-FINAL vẫn đứng; neo W274 GIỮ 47/579, W275 GIỮ 47/582, W276 GIỮ 48/588, W277 GIỮ 49/594, W278 GIỮ 50/600. **Cảnh báo cho lúc parent chốt W279: nếu c2d2b185 bị prune trước lúc chốt, W279 giảm 1 run / 8 cf so với công thức trên (51/(592+Z) nếu Z < 60; 49/592 nếu Z ≥ 60) — phải kiểm lại hàng cũ nhất lúc chốt.**
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận bằng tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (1 COUNT trực tiếp lần này, xem §1). Không query trio, không đếm phantom — không phải lần đọc backfill mới, không mở lại lane. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-279 theo (q)-278; số 0 của T1-279 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 279 = 14 spawn, sid 3122–3135** (kiểm lần 1 ~20:37Z — kiểm lại trước .done, xem §7). sid 3121 trống giữa 278 (3107–3120) và 279 (3122–3135), cùng mẫu các đợt trước.
- **KHÔNG phán CA nào** (CA #117 của run 279 thuộc T7-279/parent theo (q)-278; T1 chỉ ghi số đo trực tiếp). Không có triple (m) mới đo được trong lần đọc này (run 279: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §205 thuộc T01-279 theo (q)-278). **KHÔNG sửa code.** Paths đợt này: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-272; nhắc lại (h)-278):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #6 = 0 (phantom GIỮ 3 chỉ xu hướng)" — aggregate `docs/PHASE9_ROUND278_LIMITS.md` 46.261 B / md5 `f27969a7a5fdfbbd1129cb752aa89725` (kiểm trực tiếp trên đĩa lần này), §14.2 (h); (q)-278: "T7-279 phán CA #117 (run 279); tripwire backfill (a) 1 COUNT" và "T1-279: sub-60 W279 (W278 FINAL là 50/600 theo (h)-278; c2d2b185 sắp bị prune)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~20:37Z). Đây là đếm tripwire xác nhận đóng, KHÔNG phải lần đọc backfill mới: T1-279 KHÔNG query trio, KHÔNG đếm phantom. Nếu tripwire > 0 đã phải báo ngay parent (FILL tiềm năng) — kết quả 0 nên không có FILL mới.
- **Trạng thái đóng ghi nhận lần cuối (từ đọc #20, T1-272 — không đo lại):** trio 0/3; phantom GIỮ 3 (chỉ còn là xu hướng, không đếm riêng). Mọi khẳng định trio/phantom trong file này là TRÍCH LẠI từ (h)-272/(h)-278, không phải số đo mới, trừ tripwire COUNT ở trên.

## §2. Dòng thời gian cập nhật — chuỗi lần đọc backfill dừng ở #20

| Giai đoạn | Trạng thái claimed trio | Số đọc | Phantom | Sub-60 (run / tổng cf) |
|---|---|---|---|---|
| Đợt 272 (đọc ~20:42Z 10/12 — LẦN #20, LẦN CUỐI) | KHÔNG KIỂM CHỨNG ĐƯỢC (trio 0/3) — parent ĐÓNG LANE ở (h)-272 | 1 | 3 (GIỮ) | 45/543 TẠM (cuối đợt parent-final 46/554) |
| Đợt 273 (LANE ĐÃ ĐÓNG) | (không đọc) | — | (tripwire T7 đếm #1 = 0) | 46/555 TẠM (parent-final 47/572) |
| Đợt 274 (LANE ĐÃ ĐÓNG) | (không đọc) | — | (tripwire T7 đếm #2 = 0) | 46/567 TẠM (parent-final 47/579) |
| Đợt 275 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio) | — | (tripwire T7 đếm #3 = 0) | 46/574 TẠM (parent-final 47/582) |
| Đợt 276 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #4 = 0) | 47/582 TẠM (parent-final 48/588) |
| Đợt 277 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #5 = 0) | 48/588 TẠM (parent-final 49/594) |
| Đợt 278 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #6 = 0) | 49/594 TẠM (parent-final **50/600**) |
| **Đợt 279 (LẦN NÀY — LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0)** | **(không đọc trio — chuỗi dừng ở #20)** | — | **(không đếm riêng)** | **50/600 TẠM — CHƯA CHỐT (run 279 đang chạy)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~20:37Z 11/12) — KHÔNG trộn số đọc cũ

- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60/CA thuộc T7): 50 run / tổng cf 600 (TẠM — CHƯA CHỐT).** SUM query trực tiếp trong muse.db = **50 / 600**; cộng tay kiểm lại bằng python3 trên 50 số hạng = **600** — KHỚP.
- Danh sách sub-60 đầy đủ (50 run, theo sched): c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6.
- **Đối chiếu thay đổi so với W278 FINAL (50/600, (h)-278) — từng số có bằng chứng đọc trực tiếp lần này:**
  - Run 278 (8b3e3733-9210-4474-8a52-70e0ed080ab6, cf-final 6) đã nằm trong danh sách lần này và đã nằm trong W278 FINAL của parent — KHÔNG cộng hai lần. Kiểm trực tiếp run 278: sched 1797010551 = 17:35:51Z, started 1797017895 = 19:38:15Z, claimed 1797018236 = 19:43:56Z, finished 1797018242 = 19:44:02Z, cf 6, status succeeded, worker d71632d2-376f-4baa-93ad-9af032d40fb0, hist ecd3de3b-9dda-434c-9fc3-d00906e26470, timeout false — KHỚP (h)-278 từng số (sched/claimed/finished/cf/worker/hist).
  - **Không thành viên sub-60 nào bị prune:** danh sách lần này = đúng 49 run của T1-278 (thứ tự + cf từng run khớp) + 8b3e3733 6. Kiểm số học: 594 + 6 = **600**; 49 + 1 = **50** — KHỚP.
  - Prune: **KHÔNG prune hàng nào kể từ T1-278** — 8 hàng cũ nhất còn lại nay giống hệt T1-278 §3: c2d2b185 1796427351 (cf 8, succeeded) / 7f614cad 1796438151 (cf 138) / c1d8e8b8 1796448951 / 917d0ef6 1796459751 / 8bdc2bf4 1796470551 / 4b8f96db 1796481351 / 7d25f2d2 1796492151 / fd0e55a1 1796502951. **c2d2b185 vẫn còn nguyên, vẫn là hàng cũ nhất toàn bảng** — cảnh báo "sắp bị prune" của (q)-278 chưa xảy ra tính tới ~20:37Z. Không có caveat mới kiểu F-275-T1-1 đợt này; F-275-T1-1 (snapshot W274) vẫn đứng, neo W274 GIỮ 47/579. **Lưu ý cho lúc chốt: prune đang đứng ngay trước thành viên sub-60 đầu tiên — nếu c2d2b185 bị prune trước khi parent chốt W279, W279 giảm 1 run / 8 cf so với công thức (51/(592+Z) nếu Z < 60; 49/592 nếu Z ≥ 60), cần ghi rõ lúc đó.**
  - **Không có run trung gian nào giữa run 278 và run 279** (sched trong (1797010551, 1797021351] chỉ có run 279).
  - **W279 TẠM = 50/600** (bằng W278 FINAL vì chưa có run mới kết thúc và chưa prune sub-60). **W279 CHƯA CHỐT:** run 279 đang chạy (xem §4). Khi xong với cf-final Z: Z < 60 → **51/(600+Z)**; Z ≥ 60 → **50/600** — trừ prune thêm (c2d2b185: −1/−8); parent chốt lúc đóng. Nộp số TẠM + công thức trước FREEZE đúng mẫu 271–278; T1 kiểm lại run 279 ngay trước .done (§7), nếu đã xong thì đọc lại và chốt FINAL.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3; cf = finished − claimed, 0 ≤ cf < 60): 50 hàng (45 succeeded + 4 timeout c1d8e8b8/8bdc2bf4/b02b0c7d/d06e2124 cf 18/17/14/13 + 1 failed 3f94e90c cf 9).
- **Run 279 (d9d86a1a-affe-4060-8829-65b04ecb7667, sched 1797021351 = 20:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched 1797021351, finished NULL, status running, worker_agent_id 119e0bda-bbf1-47b8-9ddf-d3541ac64ecd (parent/main agent của lượt này — khớp requester id trong brief T1), hist NULL, attempt 1, worker_execution_timed_out = false. 1 event lúc đọc: dispatched 15049 @20:35:51.046257Z. **CA #117 của run 279 thuộc T7-279/parent ((q)-278).** Run 279 là run DUY NHẤT của job còn finished NULL lúc đọc.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-279 KHÔNG kiểm dist đợt này (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-278.
- **Neo 278 đối chiếu (aggregate đã xác minh md5 trên đĩa):** 46.261 B / `f27969a7`; W278 FINAL = 50/600 theo §14.2 (h)-278; (q) parent-278 = 89.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt khác boot lúc aggregate 278 đóng:** btime 1797021113 = 20:31:53Z, boot_id 1fec3d06-4dcc-441b-87ed-747bb9e39aec (kiểm trực tiếp `uptime -s` + /proc/stat + boot_id lúc ~20:37Z). Boot #268 (bắt đầu 19:37:36Z theo aggregate 278, reboot #87) đã kết thúc; boot mới bắt đầu 20:31:53Z — sau khi run 278 finished 19:44:02Z, trước sched run 279 20:35:51Z (trước 3 phút 58 giây). T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — T1 chỉ ghi số đo, KHÔNG phán chuỗi (T7-279/parent quyết):** run 279 worker 119e0bda… / hist NULL lúc đang chạy — cùng mẫu run 269–278 lúc T1 đọc khi đang chạy (hist NULL khi đang chạy, NON-NULL sau khi kết thúc; run 278 hist ecd3de3b NON-NULL sau khi xong, kiểm trực tiếp lần này). Không suy diễn cơ chế.
- **(m) — KHÔNG có triple mới đo được:** run 279 chỉ dispatched 15049 lúc đọc; 0 event requeue/reattach của run 279. (m) thuộc T2-279/parent.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc này ngoài run 279 (còn chạy, chưa vào danh sách).

## §5. Kiểm các đính chính (p)-278 liên quan T1

- **(h)-278 W278 FINAL 50/600 — XÁC MINH TRỰC TIẾP:** run 278 trong danh sách sub-60 lần này cf-final 6, succeeded, sched/claimed/finished/worker/hist khớp (h)-278 từng số; 594 + 6 = 600 đứng và không thành viên sub-60 nào bị prune sau đó (danh sách 50 khớp từng run; 8 hàng cũ nhất không đổi, c2d2b185 còn nguyên). **Không còn nợ.**
- **(h)-278 tripwire đếm #6 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire COUNT của T1-279 = 0 (§1). Lane backfill ĐÃ ĐÓNG đứng.
- **(q)-278 "c2d2b185 sắp bị prune" — ĐÃ KIỂM:** tính tới ~20:37Z chưa bị prune, vẫn là hàng cũ nhất toàn bảng với cf 8; cảnh báo giữ nguyên cho lúc parent chốt W279 (nếu prune xảy ra trước lúc chốt: −1 run / −8 cf).
- Các đính chính (p)-278 khác không thuộc lane T1 — T1-279 không kiểm lại (ngoài brief).

## §6. Spawn đợt 279 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 279 = 14 (sid 3122–3135; kiểm lần 1 ~20:37Z — kiểm lại trước .done, xem §7).** Worker run 279 (119e0bda-bbf1-47b8-9ddf-d3541ac64ecd) spawn 14 lần (`agent.subagent_spawns` COUNT = 14 theo parent_agent_id, min 3122, max 3135). sid 3121 thuộc parent khác/không phải worker đợt 279 — khoảng trống 1 sid, cùng mẫu 278→279 (3121 trống; trước đó 3106 trống). T1-279 là một trong 14 spawn (chỉ đếm + min/max, không đọc tên từng spawn).
- Query 1 (run 278 + 279): `scheduler.job_runs WHERE scheduled_for_utc IN (1797010551, 1797021351)` — run 278 succeeded cf 6; run 279 d9d86a1a running (started = claimed = sched, finished NULL, hist NULL, worker 119e0bda).
- Query 2 (sub-60, KHÔNG lọc status, 0 ≤ cf < 60): 50 hàng, cf 3–50, tổng 600 (python3 cộng tay khớp: 50 số hạng, tổng 600).
- Query 2b (SUM độc lập): count 50, sum cf 600 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0 hàng.
- Query 4 (events run 279): dispatched 15049 @20:35:51.046257Z.
- Query 5 (run sched trong (1797010551, 1797021351] + run finished NULL): chỉ run 279.
- Query 6 (8 hàng cũ nhất job): c2d2b185 1796427351 → fd0e55a1 1796502951 (xem §3) — KHÔNG prune kể từ T1-278, c2d2b185 còn nguyên.
- Query 7 (spawn): COUNT 14, min 3122, max 3135 (kiểm lần 1; kiểm lại trước .done).
- Giờ kiểm trực tiếp bằng `date -u -d @<epoch>`: sched run 279 20:35:51Z; btime boot mở đợt 20:31:53Z; claimed/finished run 278 19:43:56Z/19:44:02Z.
- Giới hạn: muse.db chỉ SELECT; không có bảng audit/version history cho job_runs; không đọc code scheduler. Cơ chế worker_history không xác định được — chỉ ghi số đo.
- **Gate trước mọi lần ghi:** mọi lần ghi file của T1-279 chạy trong cùng lệnh shell với gate-check marker DECODE/W1 (repo-1/W1-ACTIVE, repo-1/DECODE-MEASURING, hidden_files/W1-ACTIVE, hidden_files/DECODE-MEASURING) nối bằng `|| exit 1` thật sự — gate BLOCKED thì lệnh ghi không chạy. Kiểm lúc bắt đầu ~20:37Z: cả 4 marker absent, round-in-progress.md không tồn tại. Chi tiết từng lần ghi ở §7. KHÔNG PUSH. KHÔNG sửa code sản phẩm. KHÔNG sửa GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS): gate-check 20:38:42Z — CLEAR (trước và sau khi ghi, cùng lệnh `|| exit 1`); mtime 20:38:42.608Z, size 17.211 B, md5 `55d4427723be3965507e6663eb58a044` (trước lần sửa §7 này). Không marker DECODE/W1 nào — LIMITS không rơi vào cửa DECODE/W1.**
- **Lần ghi 2 (sửa §7 — mục này): gate-check ngay trước khi sửa trong cùng lệnh `|| exit 1`. Kiểm cuối trước sửa (~20:39Z): run 279 vẫn running (finished NULL); sub-60 đọc lại lần 2: 50/600 — KHÔNG đổi; tripwire đọc lại: 0 — KHÔNG đổi; spawn kiểm lần 2: 14, sid 3122–3135 — KHÔNG đổi; hàng cũ nhất vẫn c2d2b185. .done tạo SAU lần sửa LIMITS cuối cùng này.**
- **Lần ghi 3 (paths + .done): ghi SAU lần sửa §7 cuối cùng này, trong lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau khi ghi (kết quả ở báo cáo cuối của T1).**
- **Trạng thái chốt: W279 TẠM 50/600 (run 279 đang chạy lúc nộp) — công thức 51/(600+Z) nếu Z < 60, 50/600 nếu Z ≥ 60, trừ prune c2d2b185 (−1/−8) nếu xảy ra trước lúc chốt; parent chốt lúc đóng (cùng mẫu (h)-278). Backfill lane ĐÃ ĐÓNG, tripwire claimed=finished = 0. Không prune kể từ T1-278, c2d2b185 còn nguyên. Nộp TRƯỚC FREEZE ~22:35:51Z. KHÔNG có F tự báo đợt này nếu cả 3 lần ghi đều CLEAR như gate-check đã ghi.**
- 0 TBD trong file này.
