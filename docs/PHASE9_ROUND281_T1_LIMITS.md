# PHASE9 ROUND 281 — T1 LIMITS (sub-60 W281 TẠM 51/604 CHƯA CHỐT; c2d2b185 ĐÃ BỊ PRUNE −1/−8; backfill lane ĐÃ ĐÓNG)

- Luồng: T1 — sub-60 W281 (bàn giao (q)-280: "T1-281: sub-60 W281 (W280 FINAL là 52/612 theo (h)-280; c2d2b185 sắp bị prune)") + backfill lane ĐÃ ĐÓNG, không mở lại.
- Đọc mới: **~02:36Z 12/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema guide + querying + table guides job_runs/events/subagent_spawns đã đọc trước khi query).
- Đợt 281 mở 02:35:51Z 12/12/2026, FREEZE ~04:35:51Z, hạn cứng 05:35:51Z (theo brief). Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~02:36Z: `uptime -s` 02:35:06Z, btime 1797042906 = 02:35:06Z, boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f`. Boot này bắt đầu 45 giây TRƯỚC khi đợt mở và khác boot #272 lúc aggregate 280 đóng (btime 00:51:41Z, boot_id `75f3a05a-3cde-419f-9dab-52b74b9ce455` theo §14.2 (b)-280). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (sub-60): **W281 TẠM = 51 run / tổng cf 604 — CHƯA CHỐT** (run 281 đang chạy, finished NULL). Đối chiếu W280 FINAL 52/612 theo §14.2 (h)-280: **c2d2b185 (cf 8) ĐÃ BỊ PRUNE** kể từ lần đọc T1-280/parent chốt W280, nên đếm sống lần này = 52 − 1 = **51** run, 612 − 8 = **604** cf. Run 280 (51027edb, cf-final 5) đã nằm trong W280 FINAL và vẫn nằm trong danh sách lần này — KHÔNG cộng hai lần. Khi run 281 xong với cf-final Z: nếu Z < 60 thì W281 = **52/(604+Z)**, nếu Z ≥ 60 thì W281 = **51/604** — trừ prune thêm nếu có (xem caveat dưới); parent cộng Z lúc đóng (cùng mẫu (h)-280).
- **Prune kể từ T1-280 — ĐÃ PRUNE đúng 1 hàng đầu bảng, là thành viên sub-60:** hàng cũ nhất toàn bảng nay là 7f614cad 1796438151 (cf 138, succeeded) — chính là hàng thứ hai trong danh sách 8 hàng cũ nhất của T1-280 §3; 7 hàng tiếp theo giống hệt T1-280. **c2d2b185 (sched 1796427351, cf 8) KHÔNG CÒN trong bảng** (query trực tiếp theo sched = 0 hàng) — cảnh báo "sắp bị prune" của (q)-279/(q)-280 đã xảy ra. **Caveat snapshot (cùng họ F-275-T1-1): W280 FINAL 52/612 là snapshot lúc parent chốt, GIỮ NGUYÊN làm neo lịch sử — đếm sống từ nay không còn tái hiện được 52/612 vì c2d2b185 đã mất; không sửa ngược neo.** Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612. **Cảnh báo cho lúc parent chốt W281: hàng cũ nhất nay 7f614cad cf 138 KHÔNG thuộc sub-60 (prune nó không đổi số), nhưng thành viên sub-60 đầu tiên còn lại là c1d8e8b8 cf 18 — nếu prune chạy tới nó trước lúc chốt, W281 giảm thêm 1 run / 18 cf so với công thức trên (51/(586+Z) nếu Z < 60; 50/586 nếu Z ≥ 60) — phải kiểm lại hàng cũ nhất lúc chốt.**
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận bằng tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (1 COUNT trực tiếp lần này, xem §1). Không query trio, không đếm phantom — không phải lần đọc backfill mới, không mở lại lane. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-281 theo (q)-280; số 0 của T1-281 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 281 = 14 spawn, sid 3152–3165** (kiểm lần 1 ~02:36Z — kiểm lại trước .done, xem §7). sid 3151 trống giữa 280 (3137–3150) và 281 (3152–3165), cùng mẫu các đợt trước.
- **KHÔNG phán CA nào** (CA #119 của run 281 thuộc T7-281/parent theo (q)-280; T1 chỉ ghi số đo trực tiếp). Không có triple (m) mới đo được trong lần đọc này (run 281: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §207 thuộc T01-281 theo (q)-280). **KHÔNG sửa code.** Paths đợt này: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-272; nhắc lại (h)-280):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #8 = 0 (phantom GIỮ 3 chỉ xu hướng)" — aggregate `docs/PHASE9_ROUND280_LIMITS.md` 47.391 B / md5 `b9d99d1a02d6840a579ae2e291f09686` (kiểm trực tiếp trên đĩa lần này), §14.2 (h); (q)-280: "T7-281 phán CA #119 (run 281); tripwire backfill (a) 1 COUNT" và "T1-281: sub-60 W281 (W280 FINAL là 52/612 theo (h)-280; c2d2b185 sắp bị prune)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~02:36Z). Đây là đếm tripwire xác nhận đóng, KHÔNG phải lần đọc backfill mới: T1-281 KHÔNG query trio, KHÔNG đếm phantom. Nếu tripwire > 0 đã phải báo ngay parent (FILL tiềm năng) — kết quả 0 nên không có FILL mới.
- **Trạng thái đóng ghi nhận lần cuối (từ đọc #20, T1-272 — không đo lại):** trio 0/3; phantom GIỮ 3 (chỉ còn là xu hướng, không đếm riêng). Mọi khẳng định trio/phantom trong file này là TRÍCH LẠI từ (h)-272/(h)-280, không phải số đo mới, trừ tripwire COUNT ở trên.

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
| **Đợt 281 (LẦN NÀY — LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0)** | **(không đọc trio — chuỗi dừng ở #20)** | — | **(không đếm riêng)** | **51/604 TẠM — CHƯA CHỐT (run 281 đang chạy; c2d2b185 đã prune −1/−8 so với W280 FINAL)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~02:36Z 12/12) — KHÔNG trộn số đọc cũ

- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60/CA thuộc T7): 51 run / tổng cf 604 (TẠM — CHƯA CHỐT).** SUM query trực tiếp trong muse.db = **51 / 604**; cộng tay kiểm lại bằng python3 trên 51 số hạng = **604** — KHỚP.
- Danh sách sub-60 đầy đủ (51 run, theo sched): c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5.
- **Đối chiếu thay đổi so với W280 FINAL (52/612, (h)-280) — từng số có bằng chứng đọc trực tiếp lần này:**
  - Run 280 (51027edb-8834-40f6-b2eb-2624f3bdd0a2, cf-final 5) đã nằm trong danh sách lần này và đã nằm trong W280 FINAL của parent — KHÔNG cộng hai lần. Kiểm trực tiếp run 280: sched 1797032151 = 23:35:51Z 11/12, claimed 1797038730 = 01:25:30Z, finished 1797038735 = 01:25:35Z, cf 5, status succeeded, worker 44aafb4b-53d0-44df-9d9b-1c5f0e6c7eef, hist 75f2bc5b-a02b-42bb-8e6b-76a5e2095755, timeout false — KHỚP (h)-280 từng số (sched/claimed/finished/cf/worker/hist).
  - **Một thành viên sub-60 bị prune: c2d2b185 cf 8.** Danh sách lần này = đúng 51 run của T1-280 trừ c2d2b185 (thứ tự + cf từng run khớp) + 51027edb 5. Kiểm số học: 607 − 8 + 5 = **604**; 51 − 1 + 1 = **51** — KHỚP. Cũng khớp đường neo FINAL: 612 − 8 = 604; 52 − 1 = 51.
  - Prune: **đúng 1 hàng đầu bảng bị prune kể từ T1-280** — 8 hàng cũ nhất còn lại nay: 7f614cad 1796438151 (cf 138, succeeded) / c1d8e8b8 1796448951 / 917d0ef6 1796459751 / 8bdc2bf4 1796470551 / 4b8f96db 1796481351 / 7d25f2d2 1796492151 / fd0e55a1 1796502951 / 7b70952e 1796513751. Query trực tiếp sched 1796427351 (c2d2b185) = **0 hàng** — đã mất thật, không phải lỗi lọc. **Caveat snapshot mới (cùng họ F-275-T1-1): W280 FINAL 52/612 không còn tái hiện được bằng đếm sống; neo GIỮ 52/612, ghi rõ lý do prune.** Hàng cũ nhất nay 7f614cad cf 138 không thuộc sub-60; thành viên sub-60 đầu tiên còn lại c1d8e8b8 cf 18 — **nếu prune chạy tới c1d8e8b8 trước khi parent chốt W281, W281 giảm thêm 1 run / 18 cf so với công thức (51/(586+Z) nếu Z < 60; 50/586 nếu Z ≥ 60), cần kiểm lại hàng cũ nhất lúc chốt.**
  - **Không có run trung gian nào giữa run 280 và run 281** (sched trong (1797032151, 1797042951] chỉ có run 281).
  - **W281 TẠM = 51/604. W281 CHƯA CHỐT:** run 281 đang chạy (xem §4). Khi xong với cf-final Z: Z < 60 → **52/(604+Z)**; Z ≥ 60 → **51/604** — trừ prune thêm (c1d8e8b8: −1/−18 nếu prune tới); parent chốt lúc đóng. Nộp số TẠM + công thức trước FREEZE đúng mẫu 271–280; T1 kiểm lại run 281 ngay trước .done (§7), nếu đã xong thì đọc lại và chốt FINAL.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3; cf = finished − claimed, 0 ≤ cf < 60): 51 hàng (46 succeeded + 4 timeout c1d8e8b8/8bdc2bf4/b02b0c7d/d06e2124 cf 18/17/14/13 + 1 failed 3f94e90c cf 9).
- **Run 281 (8c0d9544-850e-4108-9ac1-2d4a09c3738f, sched 1797042951 = 02:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched 1797042951, finished NULL, status running, worker_agent_id 69df74f9-a32a-44f1-804a-71725bf79b23 (parent/main agent của lượt này — khớp requester id trong brief T1), hist NULL, attempt 1, worker_execution_timed_out = false. 1 event lúc đọc: dispatched 15103 @02:35:51.030866Z. **CA #119 của run 281 thuộc T7-281/parent ((q)-280).** Run 281 là run DUY NHẤT của job còn finished NULL lúc đọc.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-281 KHÔNG kiểm dist đợt này (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-280.
- **Neo 280 đối chiếu (aggregate đã xác minh md5 trên đĩa):** 47.391 B / `b9d99d1a`; W280 FINAL = 52/612 theo §14.2 (h)-280; (q) parent-280 = 93.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt khác boot lúc aggregate 280 đóng:** btime 1797042906 = 02:35:06Z, boot_id af33f0dc-9e15-49fc-b835-2fa70720de9f (kiểm trực tiếp `uptime -s` + /proc/stat + boot_id lúc ~02:36Z). Boot #272 (bắt đầu 00:51:41Z theo aggregate 280, reboot #91) đã kết thúc; boot mới bắt đầu 02:35:06Z — sau khi run 280 finished 01:25:35Z, trước sched run 281 02:35:51Z (trước 45 giây). T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — T1 chỉ ghi số đo, KHÔNG phán chuỗi (T7-281/parent quyết):** run 281 worker 69df74f9… / hist NULL lúc đang chạy — cùng mẫu run 269–280 lúc T1 đọc khi đang chạy (hist NULL khi đang chạy, NON-NULL sau khi kết thúc; run 280 hist 75f2bc5b NON-NULL sau khi xong, kiểm trực tiếp lần này). Không suy diễn cơ chế.
- **(m) — KHÔNG có triple mới đo được:** run 281 chỉ dispatched 15103 lúc đọc; 0 event requeue/reattach của run 281. (m) thuộc T2-281/parent.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc này ngoài run 281 (còn chạy, chưa vào danh sách).

## §5. Kiểm các đính chính (p)-280 liên quan T1

- **(h)-280 W280 FINAL 52/612 — XÁC MINH TRỰC TIẾP (trừ prune):** run 280 trong danh sách sub-60 lần này cf-final 5, succeeded, sched/claimed/finished/worker/hist khớp (h)-280 từng số; 607 + 5 = 612 đứng tại thời điểm chốt, nhưng c2d2b185 cf 8 đã bị prune sau đó nên đếm sống nay 51/604 — caveat snapshot ghi ở §3, neo W280 GIỮ 52/612. **Không còn nợ.**
- **(h)-280 tripwire đếm #8 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire COUNT của T1-281 = 0 (§1). Lane backfill ĐÃ ĐÓNG đứng.
- **(q)-280 "c2d2b185 sắp bị prune" — ĐÃ XẢY RA:** tính tới ~02:36Z c2d2b185 không còn trong bảng (0 hàng theo sched), hàng cũ nhất nay 7f614cad; cảnh báo chuyển sang c1d8e8b8 cf 18 cho lúc parent chốt W281 (nếu prune tới: −1 run / −18 cf).
- Các đính chính (p)-280 khác không thuộc lane T1 — T1-281 không kiểm lại (ngoài brief).

## §6. Spawn đợt 281 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 281 = 14 (sid 3152–3165; kiểm lần 1 ~02:36Z — kiểm lại trước .done, xem §7).** Worker run 281 (69df74f9-a32a-44f1-804a-71725bf79b23) spawn 14 lần (`agent.subagent_spawns` COUNT = 14 theo parent_agent_id, min 3152, max 3165). sid 3151 thuộc parent khác/không phải worker đợt 281 — khoảng trống 1 sid, cùng mẫu 280→281 (3151 trống; trước đó 3136 trống). T1-281 là một trong 14 spawn (chỉ đếm + min/max, không đọc tên từng spawn).
- Query 1 (run 280 + 281): `scheduler.job_runs WHERE scheduled_for_utc IN (1797032151, 1797042951)` — run 280 succeeded cf 5; run 281 8c0d9544 running (started = claimed = sched, finished NULL, hist NULL, worker 69df74f9).
- Query 2 (sub-60, KHÔNG lọc status, 0 ≤ cf < 60): 51 hàng, cf 3–50, tổng 604 (python3 cộng tay khớp: 51 số hạng, tổng 604).
- Query 2b (SUM độc lập): count 51, sum cf 604 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0 hàng.
- Query 4 (events run 281): dispatched 15103 @02:35:51.030866Z.
- Query 5 (run sched trong (1797032151, 1797042951] + run finished NULL): chỉ run 281.
- Query 6 (8 hàng cũ nhất job): 7f614cad 1796438151 → 7b70952e 1796513751 (xem §3) — c2d2b185 đã prune; query sched 1796427351 = 0 hàng.
- Query 7 (spawn): COUNT 14, min 3152, max 3165 (kiểm lần 1; kiểm lại trước .done).
- Giờ kiểm trực tiếp bằng python3 datetime UTC từ epoch: sched run 281 02:35:51Z; btime boot mở đợt 02:35:06Z; claimed/finished run 280 01:25:30Z/01:25:35Z.
- Giới hạn: muse.db chỉ SELECT; không có bảng audit/version history cho job_runs; không đọc code scheduler. Cơ chế worker_history không xác định được — chỉ ghi số đo.
- **Gate trước mọi lần ghi:** mọi lần ghi file của T1-281 vào repo/paths chạy trong cùng lệnh shell với gate-check marker DECODE/W1 (repo-1/W1-ACTIVE, repo-1/DECODE-MEASURING, hidden_files/W1-ACTIVE, hidden_files/DECODE-MEASURING) nối bằng `|| exit 1` thật sự — gate BLOCKED thì lệnh ghi không chạy. Kiểm lúc bắt đầu ~02:36Z: cả 4 marker absent, round-in-progress.md không tồn tại. Chi tiết từng lần ghi ở §7. KHÔNG PUSH. KHÔNG sửa code sản phẩm. KHÔNG sửa GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS): gate-check 02:37:21Z — CLEAR (trước và sau khi ghi, cùng lệnh `|| exit 1`); mtime 02:37:21.422836311Z, size 18.215 B, md5 `776b950aaca10980524cd83fed9512c3` (trước lần sửa §7 này). Không marker DECODE/W1 nào — LIMITS không rơi vào cửa DECODE/W1.**
- **Lần ghi 2 (sửa §7 — mục này): gate-check ngay trước khi sửa trong cùng lệnh `|| exit 1`. Kiểm cuối trước sửa (~02:37Z): run 281 vẫn running (finished NULL); sub-60 đọc lại lần 2: 51/604 — KHÔNG đổi; tripwire đọc lại: 0 — KHÔNG đổi; spawn kiểm lần 2: 14, sid 3152–3165 — KHÔNG đổi; hàng cũ nhất vẫn 7f614cad (c2d2b185 đã prune). .done tạo SAU lần sửa LIMITS cuối cùng này.**
- **Lần ghi 3 (paths + .done): ghi SAU lần sửa §7 cuối cùng này, trong lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau khi ghi (kết quả ở báo cáo cuối của T1).**
- **Trạng thái chốt: W281 TẠM 51/604 (run 281 đang chạy lúc nộp; c2d2b185 đã prune −1/−8 so với W280 FINAL 52/612) — công thức 52/(604+Z) nếu Z < 60, 51/604 nếu Z ≥ 60, trừ prune c1d8e8b8 (−1/−18) nếu xảy ra trước lúc chốt; parent chốt lúc đóng (cùng mẫu (h)-280). Backfill lane ĐÃ ĐÓNG, tripwire claimed=finished = 0. Nộp TRƯỚC FREEZE ~04:35:51Z. KHÔNG có F tự báo đợt này nếu cả 3 lần ghi đều CLEAR như gate-check đã ghi.**
- 0 TBD trong file này.
