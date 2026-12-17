# PHASE9 ROUND 280 — T1 LIMITS (sub-60 W280 TẠM 51/607 CHƯA CHỐT + backfill lane ĐÃ ĐÓNG)

- Luồng: T1 — sub-60 W280 (bàn giao (q)-279: "T1-280: sub-60 W280 (W279 FINAL là 51/607 theo (h)-279; c2d2b185 sắp bị prune)") + backfill lane ĐÃ ĐÓNG, không mở lại.
- Đọc mới: **~23:37Z 11/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema guide + querying + table guides job_runs/events/subagent_spawns đã đọc trước khi query).
- Đợt 280 mở 23:35:51Z 11/12/2026, FREEZE ~01:35:51Z 12/12, hạn cứng 02:35:51Z 12/12 (theo brief). Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~23:37Z: `uptime -s` 23:35:05Z, btime 1797032105 = 23:35:05Z, boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`. Boot này bắt đầu 46 giây TRƯỚC khi đợt mở và khác boot #270 lúc aggregate 279 đóng (btime 1797024897 = 21:34:57Z, boot_id `991811fd-7902-4bea-9a2d-07643f51ebdc` theo §14.2 (b)-279). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (sub-60): **W280 TẠM = 51 run / tổng cf 607 — CHƯA CHỐT** (run 280 đang chạy, finished NULL). Bằng đúng W279 FINAL 51/607 theo §14.2 (h)-279: run 279 (d9d86a1a, cf-final 7) đã nằm trong W279 FINAL và vẫn nằm trong danh sách lần này; **không thành viên sub-60 nào bị prune** kể từ lần đọc T1-279 (danh sách 51 = 50 của T1-279 + d9d86a1a cf 7; 600 + 7 = 607). Khi run 280 xong với cf-final Z: nếu Z < 60 thì W280 = **52/(607+Z)**, nếu Z ≥ 60 thì W280 = **51/607** — trừ prune thêm nếu có (xem caveat c2d2b185 dưới); parent cộng Z lúc đóng (cùng mẫu (h)-279).
- **Prune kể từ T1-279 — KHÔNG prune hàng nào, KHÔNG caveat mới kiểu F-275-T1-1:** 8 hàng cũ nhất toàn bảng lần này GIỐNG HỆT T1-279 §3 từng hàng (c2d2b185 1796427351 đứng đầu). **c2d2b185 (thành viên sub-60 đầu tiên, cf 8) VẪN CÒN, vẫn là hàng cũ nhất toàn bảng — chưa bị prune** như (q)-279 cảnh báo "sắp bị prune". Caveat F-275-T1-1 về snapshot W274-FINAL vẫn đứng; neo W274 GIỮ 47/579, W275 GIỮ 47/582, W276 GIỮ 48/588, W277 GIỮ 49/594, W278 GIỮ 50/600, W279 GIỮ 51/607. **Cảnh báo cho lúc parent chốt W280: nếu c2d2b185 bị prune trước lúc chốt, W280 giảm 1 run / 8 cf so với công thức trên (51/(599+Z) nếu Z < 60; 50/599 nếu Z ≥ 60) — phải kiểm lại hàng cũ nhất lúc chốt.**
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận bằng tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (1 COUNT trực tiếp lần này, xem §1). Không query trio, không đếm phantom — không phải lần đọc backfill mới, không mở lại lane. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-280 theo (q)-279; số 0 của T1-280 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 280 = 14 spawn, sid 3137–3150** (kiểm lần 1 ~23:37Z — kiểm lại trước .done, xem §7). sid 3136 trống giữa 279 (3122–3135) và 280 (3137–3150), cùng mẫu các đợt trước.
- **KHÔNG phán CA nào** (CA #118 của run 280 thuộc T7-280/parent theo (q)-279; T1 chỉ ghi số đo trực tiếp). Không có triple (m) mới đo được trong lần đọc này (run 280: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §206 thuộc T01-280 theo (q)-279). **KHÔNG sửa code.** Paths đợt này: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-272; nhắc lại (h)-279):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #7 = 0 (phantom GIỮ 3 chỉ xu hướng)" — aggregate `docs/PHASE9_ROUND279_LIMITS.md` 47.362 B / md5 `dbf31c97d20903a6cc7614e9a9b56fcd` (kiểm trực tiếp trên đĩa lần này), §14.2 (h); (q)-279: "T7-280 phán CA #118 (run 280); tripwire backfill (a) 1 COUNT" và "T1-280: sub-60 W280 (W279 FINAL là 51/607 theo (h)-279; c2d2b185 sắp bị prune)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~23:37Z). Đây là đếm tripwire xác nhận đóng, KHÔNG phải lần đọc backfill mới: T1-280 KHÔNG query trio, KHÔNG đếm phantom. Nếu tripwire > 0 đã phải báo ngay parent (FILL tiềm năng) — kết quả 0 nên không có FILL mới.
- **Trạng thái đóng ghi nhận lần cuối (từ đọc #20, T1-272 — không đo lại):** trio 0/3; phantom GIỮ 3 (chỉ còn là xu hướng, không đếm riêng). Mọi khẳng định trio/phantom trong file này là TRÍCH LẠI từ (h)-272/(h)-279, không phải số đo mới, trừ tripwire COUNT ở trên.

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
| **Đợt 280 (LẦN NÀY — LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0)** | **(không đọc trio — chuỗi dừng ở #20)** | — | **(không đếm riêng)** | **51/607 TẠM — CHƯA CHỐT (run 280 đang chạy)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~23:37Z 11/12) — KHÔNG trộn số đọc cũ

- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60/CA thuộc T7): 51 run / tổng cf 607 (TẠM — CHƯA CHỐT).** SUM query trực tiếp trong muse.db = **51 / 607**; cộng tay kiểm lại bằng python3 trên 51 số hạng = **607** — KHỚP.
- Danh sách sub-60 đầy đủ (51 run, theo sched): c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7.
- **Đối chiếu thay đổi so với W279 FINAL (51/607, (h)-279) — từng số có bằng chứng đọc trực tiếp lần này:**
  - Run 279 (d9d86a1a-affe-4060-8829-65b04ecb7667, cf-final 7) đã nằm trong danh sách lần này và đã nằm trong W279 FINAL của parent — KHÔNG cộng hai lần. Kiểm trực tiếp run 279: sched 1797021351 = 20:35:51Z, claimed 1797028093 = 22:28:13Z, finished 1797028100 = 22:28:20Z, cf 7, status succeeded, worker bb96188d-9e69-40c9-857e-dfdc02a60584, hist 119e0bda-bbf1-47b8-9ddf-d3541ac64ecd, timeout false — KHỚP (h)-279 từng số (sched/claimed/finished/cf/worker/hist).
  - **Không thành viên sub-60 nào bị prune:** danh sách lần này = đúng 50 run của T1-279 (thứ tự + cf từng run khớp) + d9d86a1a 7. Kiểm số học: 600 + 7 = **607**; 50 + 1 = **51** — KHỚP.
  - Prune: **KHÔNG prune hàng nào kể từ T1-279** — 8 hàng cũ nhất còn lại nay giống hệt T1-279 §3: c2d2b185 1796427351 (cf 8, succeeded) / 7f614cad 1796438151 (cf 138) / c1d8e8b8 1796448951 / 917d0ef6 1796459751 / 8bdc2bf4 1796470551 / 4b8f96db 1796481351 / 7d25f2d2 1796492151 / fd0e55a1 1796502951. **c2d2b185 vẫn còn nguyên, vẫn là hàng cũ nhất toàn bảng** — cảnh báo "sắp bị prune" của (q)-279 chưa xảy ra tính tới ~23:37Z. Không có caveat mới kiểu F-275-T1-1 đợt này; F-275-T1-1 (snapshot W274) vẫn đứng, neo W274 GIỮ 47/579. **Lưu ý cho lúc chốt: prune đang đứng ngay trước thành viên sub-60 đầu tiên — nếu c2d2b185 bị prune trước khi parent chốt W280, W280 giảm 1 run / 8 cf so với công thức (51/(599+Z) nếu Z < 60; 50/599 nếu Z ≥ 60), cần ghi rõ lúc đó.**
  - **Không có run trung gian nào giữa run 279 và run 280** (sched trong (1797021351, 1797032151] chỉ có run 280).
  - **W280 TẠM = 51/607** (bằng W279 FINAL vì chưa có run mới kết thúc và chưa prune sub-60). **W280 CHƯA CHỐT:** run 280 đang chạy (xem §4). Khi xong với cf-final Z: Z < 60 → **52/(607+Z)**; Z ≥ 60 → **51/607** — trừ prune thêm (c2d2b185: −1/−8); parent chốt lúc đóng. Nộp số TẠM + công thức trước FREEZE đúng mẫu 271–279; T1 kiểm lại run 280 ngay trước .done (§7), nếu đã xong thì đọc lại và chốt FINAL.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3; cf = finished − claimed, 0 ≤ cf < 60): 51 hàng (46 succeeded + 4 timeout c1d8e8b8/8bdc2bf4/b02b0c7d/d06e2124 cf 18/17/14/13 + 1 failed 3f94e90c cf 9).
- **Run 280 (51027edb-8834-40f6-b2eb-2624f3bdd0a2, sched 1797032151 = 23:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched 1797032151, finished NULL, status running, worker_agent_id 75f2bc5b-a02b-42bb-8e6b-76a5e2095755 (parent/main agent của lượt này — khớp requester id trong brief T1), hist NULL, attempt 1, worker_execution_timed_out = false. 1 event lúc đọc: dispatched 15082 @23:35:51.045352Z. **CA #118 của run 280 thuộc T7-280/parent ((q)-279).** Run 280 là run DUY NHẤT của job còn finished NULL lúc đọc.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-280 KHÔNG kiểm dist đợt này (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-279.
- **Neo 279 đối chiếu (aggregate đã xác minh md5 trên đĩa):** 47.362 B / `dbf31c97`; W279 FINAL = 51/607 theo §14.2 (h)-279; (q) parent-279 = 91.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt khác boot lúc aggregate 279 đóng:** btime 1797032105 = 23:35:05Z, boot_id 5621a351-a246-4e1f-8f0a-1a7bbb9f6239 (kiểm trực tiếp `uptime -s` + /proc/stat + boot_id lúc ~23:37Z). Boot #270 (bắt đầu 21:34:57Z theo aggregate 279, reboot #89) đã kết thúc; boot mới bắt đầu 23:35:05Z — sau khi run 279 finished 22:28:20Z, trước sched run 280 23:35:51Z (trước 46 giây). T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — T1 chỉ ghi số đo, KHÔNG phán chuỗi (T7-280/parent quyết):** run 280 worker 75f2bc5b… / hist NULL lúc đang chạy — cùng mẫu run 269–279 lúc T1 đọc khi đang chạy (hist NULL khi đang chạy, NON-NULL sau khi kết thúc; run 279 hist 119e0bda NON-NULL sau khi xong, kiểm trực tiếp lần này). Không suy diễn cơ chế.
- **(m) — KHÔNG có triple mới đo được:** run 280 chỉ dispatched 15082 lúc đọc; 0 event requeue/reattach của run 280. (m) thuộc T2-280/parent.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc này ngoài run 280 (còn chạy, chưa vào danh sách).

## §5. Kiểm các đính chính (p)-279 liên quan T1

- **(h)-279 W279 FINAL 51/607 — XÁC MINH TRỰC TIẾP:** run 279 trong danh sách sub-60 lần này cf-final 7, succeeded, sched/claimed/finished/worker/hist khớp (h)-279 từng số; 600 + 7 = 607 đứng và không thành viên sub-60 nào bị prune sau đó (danh sách 51 khớp từng run; 8 hàng cũ nhất không đổi, c2d2b185 còn nguyên). **Không còn nợ.**
- **(h)-279 tripwire đếm #7 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire COUNT của T1-280 = 0 (§1). Lane backfill ĐÃ ĐÓNG đứng.
- **(q)-279 "c2d2b185 sắp bị prune" — ĐÃ KIỂM:** tính tới ~23:37Z chưa bị prune, vẫn là hàng cũ nhất toàn bảng với cf 8; cảnh báo giữ nguyên cho lúc parent chốt W280 (nếu prune xảy ra trước lúc chốt: −1 run / −8 cf).
- Các đính chính (p)-279 khác không thuộc lane T1 — T1-280 không kiểm lại (ngoài brief).

## §6. Spawn đợt 280 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 280 = 14 (sid 3137–3150; kiểm lần 1 ~23:37Z — kiểm lại trước .done, xem §7).** Worker run 280 (75f2bc5b-a02b-42bb-8e6b-76a5e2095755) spawn 14 lần (`agent.subagent_spawns` COUNT = 14 theo parent_agent_id, min 3137, max 3150). sid 3136 thuộc parent khác/không phải worker đợt 280 — khoảng trống 1 sid, cùng mẫu 279→280 (3136 trống; trước đó 3121 trống). T1-280 là một trong 14 spawn (chỉ đếm + min/max, không đọc tên từng spawn).
- Query 1 (run 279 + 280): `scheduler.job_runs WHERE scheduled_for_utc IN (1797021351, 1797032151)` — run 279 succeeded cf 7; run 280 51027edb running (started = claimed = sched, finished NULL, hist NULL, worker 75f2bc5b).
- Query 2 (sub-60, KHÔNG lọc status, 0 ≤ cf < 60): 51 hàng, cf 3–50, tổng 607 (python3 cộng tay khớp: 51 số hạng, tổng 607).
- Query 2b (SUM độc lập): count 51, sum cf 607 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0 hàng.
- Query 4 (events run 280): dispatched 15082 @23:35:51.045352Z.
- Query 5 (run sched trong (1797021351, 1797032151] + run finished NULL): chỉ run 280.
- Query 6 (8 hàng cũ nhất job): c2d2b185 1796427351 → fd0e55a1 1796502951 (xem §3) — KHÔNG prune kể từ T1-279, c2d2b185 còn nguyên.
- Query 7 (spawn): COUNT 14, min 3137, max 3150 (kiểm lần 1; kiểm lại trước .done).
- Giờ kiểm trực tiếp bằng `date -u -d @<epoch>`: sched run 280 23:35:51Z; btime boot mở đợt 23:35:05Z; claimed/finished run 279 22:28:13Z/22:28:20Z.
- Giới hạn: muse.db chỉ SELECT; không có bảng audit/version history cho job_runs; không đọc code scheduler. Cơ chế worker_history không xác định được — chỉ ghi số đo.
- **Gate trước mọi lần ghi:** mọi lần ghi file của T1-280 vào repo/paths chạy trong cùng lệnh shell với gate-check marker DECODE/W1 (repo-1/W1-ACTIVE, repo-1/DECODE-MEASURING, hidden_files/W1-ACTIVE, hidden_files/DECODE-MEASURING) nối bằng `|| exit 1` thật sự — gate BLOCKED thì lệnh ghi không chạy. Kiểm lúc bắt đầu ~23:37Z: cả 4 marker absent, round-in-progress.md không tồn tại. Chi tiết từng lần ghi ở §7. KHÔNG PUSH. KHÔNG sửa code sản phẩm. KHÔNG sửa GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS): gate-check 23:38:39Z — CLEAR (trước và sau khi ghi, cùng lệnh `|| exit 1`); mtime 23:38:39.707Z, size 16.890 B, md5 `52b0ba5585b1596af774a48074d441e3` (trước lần sửa §7 này). Không marker DECODE/W1 nào — LIMITS không rơi vào cửa DECODE/W1.**
- **Lần ghi 2 (sửa §7 — mục này): gate-check ngay trước khi sửa trong cùng lệnh `|| exit 1`. Kiểm cuối trước sửa (~23:39Z): run 280 vẫn running (finished NULL); sub-60 đọc lại lần 2: 51/607 — KHÔNG đổi; tripwire đọc lại: 0 — KHÔNG đổi; spawn kiểm lần 2: 14, sid 3137–3150 — KHÔNG đổi; hàng cũ nhất vẫn c2d2b185. .done tạo SAU lần sửa LIMITS cuối cùng này.**
- **Lần ghi 3 (paths + .done): ghi SAU lần sửa §7 cuối cùng này, trong lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau khi ghi (kết quả ở báo cáo cuối của T1).**
- **Trạng thái chốt: W280 TẠM 51/607 (run 280 đang chạy lúc nộp) — công thức 52/(607+Z) nếu Z < 60, 51/607 nếu Z ≥ 60, trừ prune c2d2b185 (−1/−8) nếu xảy ra trước lúc chốt; parent chốt lúc đóng (cùng mẫu (h)-279). Backfill lane ĐÃ ĐÓNG, tripwire claimed=finished = 0. Không prune kể từ T1-279, c2d2b185 còn nguyên. Nộp TRƯỚC FREEZE ~01:35:51Z. KHÔNG có F tự báo đợt này nếu cả 3 lần ghi đều CLEAR như gate-check đã ghi.**
- 0 TBD trong file này.
