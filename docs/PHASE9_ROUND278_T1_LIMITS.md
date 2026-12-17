# PHASE9 ROUND 278 — T1 LIMITS (sub-60 W278 TẠM 49/594 CHƯA CHỐT + backfill lane ĐÃ ĐÓNG)

- Luồng: T1 — sub-60 W278 (bàn giao (q)-277: "T1-278: sub-60 W278 (W277 FINAL là 49/594 theo (h)-277)") + backfill lane ĐÃ ĐÓNG, tripwire thuộc T7.
- Đọc mới: **~17:37Z 11/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema guide + table guides job_runs/events/subagent_spawns đã đọc trước khi query).
- Đợt 278 mở 17:35:51Z, FREEZE ~19:35:51Z, hạn cứng 20:35:51Z (theo brief). Boot mở đợt **ĐÃ KIỂM CHỨNG trực tiếp**: `uptime -s` 17:32:23Z, btime 1797010343 = 17:32:23Z, boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b`. Boot này bắt đầu 3 phút 28 giây TRƯỚC khi đợt mở, sau khi run 277 finished 16:38:38Z, và khác boot #266 lúc aggregate 277 ghi (reboot #85 15:10:56Z giữa cửa DECODE-277). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (sub-60): **W278 TẠM = 49 run / tổng cf 594 — CHƯA CHỐT** (run 278 đang chạy, finished NULL). Bằng đúng W277 FINAL 49/594 theo (h)-277: run 277 (385dba0e, cf-final 6) đã nằm trong W277 FINAL và vẫn nằm trong danh sách lần này; **không thành viên sub-60 nào bị prune** kể từ lần đọc T1-277 (danh sách 49 = 48 của T1-277 + 385dba0e cf 6; 588 + 6 = 594). Khi run 278 xong với cf-final Z: nếu Z < 60 thì W278 = **50/(594+Z)**, nếu Z ≥ 60 thì W278 = **49/594** — trừ prune thêm nếu có; parent cộng Z lúc đóng (cùng mẫu (h)-277).
- **Prune kể từ T1-277 — CÓ prune 2 hàng cũ nhất, nhưng KHÔNG thành viên sub-60 nào bị prune, KHÔNG tạo caveat kiểu F-275-T1-1:** 2 hàng cũ nhất lúc T1-277 đọc (7fc40a80 sched 1796394951, e0a643e7 sched 1796405751) nay đã biến mất khỏi bảng; hàng cũ nhất còn lại là c2d2b185 sched 1796427351 — chính là thành viên sub-60 đầu tiên, vẫn còn nguyên với cf 8. Cả 7fc40a80 lẫn e0a643e7 đều KHÔNG nằm trong danh sách sub-60 của T1-277, nên prune này không đổi W277 FINAL 49/594 của parent bất kể thời điểm prune xảy ra trước hay sau lúc parent chốt. Caveat F-275-T1-1 về snapshot W274-FINAL vẫn đứng theo (h)-275/(h)-276/(h)-277; neo W274 GIỮ 47/579, W275 GIỮ 47/582, W276 GIỮ 48/588, W277 GIỮ 49/594.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận bằng tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (1 COUNT trực tiếp lần này, xem §1). Không query trio, không đếm phantom — không phải lần đọc backfill mới, không mở lại lane. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-278 theo (q)-277; số 0 của T1-278 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 278 = 14 spawn, sid 3107–3120** (kiểm lần 1 ~17:37Z — kiểm lại trước .done, xem §7). sid 3106 trống giữa 277 (3092–3105) và 278 (3107–3120), cùng mẫu các đợt trước.
- **KHÔNG phán CA nào** (CA #116 của run 278 thuộc T7-278/parent theo (q)-277; T1 chỉ ghi số đo trực tiếp). Không có triple (m) mới đo được trong lần đọc này (run 278: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §204 thuộc T01-278 theo (q)-277). **KHÔNG sửa code.** Paths đợt này: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-272; nhắc lại (h)-277):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #5 = 0 (phantom GIỮ 3 chỉ xu hướng)" — aggregate `docs/PHASE9_ROUND277_LIMITS.md` 45.347 B / md5 `f440b31ed67c9570e82972778ce82a0c`, §14.2 (h) dòng 142; (q)-277 dòng 151: "T7-278 phán CA #116 (run 278); tripwire backfill (a) 1 COUNT" và "T1-278: sub-60 W278 (W277 FINAL là 49/594 theo (h)-277)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~17:37Z). Đây là đếm tripwire xác nhận đóng, KHÔNG phải lần đọc backfill mới: T1-278 KHÔNG query trio, KHÔNG đếm phantom. Nếu tripwire > 0 đã phải báo ngay parent (FILL tiềm năng) — kết quả 0 nên không có FILL mới.
- **Trạng thái đóng ghi nhận lần cuối (từ đọc #20, T1-272 — không đo lại):** trio 0/3; phantom GIỮ 3 (chỉ còn là xu hướng, không đếm riêng). Mọi khẳng định trio/phantom trong file này là TRÍCH LẠI từ (h)-272/(h)-277, không phải số đo mới, trừ tripwire COUNT ở trên.

## §2. Dòng thời gian cập nhật — chuỗi lần đọc backfill dừng ở #20

| Giai đoạn | Trạng thái claimed trio | Số đọc | Phantom | Sub-60 (run / tổng cf) |
|---|---|---|---|---|
| Đợt 272 (đọc ~20:42Z 10/12 — LẦN #20, LẦN CUỐI) | KHÔNG KIỂM CHỨNG ĐƯỢC (trio 0/3) — parent ĐÓNG LANE ở (h)-272 | 1 | 3 (GIỮ) | 45/543 TẠM (cuối đợt parent-final 46/554) |
| Đợt 273 (LANE ĐÃ ĐÓNG) | (không đọc) | — | (tripwire T7 đếm #1 = 0) | 46/555 TẠM (parent-final 47/572) |
| Đợt 274 (LANE ĐÃ ĐÓNG) | (không đọc) | — | (tripwire T7 đếm #2 = 0) | 46/567 TẠM (parent-final 47/579) |
| Đợt 275 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio) | — | (tripwire T7 đếm #3 = 0) | 46/574 TẠM (parent-final 47/582) |
| Đợt 276 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #4 = 0) | 47/582 TẠM (parent-final 48/588) |
| Đợt 277 (LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0) | (không đọc trio — chuỗi dừng ở #20) | — | (tripwire T7 đếm #5 = 0) | 48/588 TẠM (parent-final **49/594**) |
| **Đợt 278 (LẦN NÀY — LANE ĐÃ ĐÓNG, tripwire T1 xác nhận = 0)** | **(không đọc trio — chuỗi dừng ở #20)** | — | **(không đếm riêng)** | **49/594 TẠM — CHƯA CHỐT (run 278 đang chạy)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~17:37Z 11/12) — KHÔNG trộn số đọc cũ

- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60/CA thuộc T7): 49 run / tổng cf 594 (TẠM — CHƯA CHỐT).** SUM query trực tiếp trong muse.db = **49 / 594**; cộng tay kiểm lại bằng python3 trên 49 số hạng = **594** — KHỚP.
- Danh sách sub-60 đầy đủ (49 run, theo sched): c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6.
- **Đối chiếu thay đổi so với W277 FINAL (49/594, (h)-277) — từng số có bằng chứng đọc trực tiếp lần này:**
  - Run 277 (385dba0e-e917-4b44-9b8f-612a69dea656, cf-final 6) đã nằm trong danh sách lần này và đã nằm trong W277 FINAL của parent — KHÔNG cộng hai lần. Kiểm trực tiếp run 277: sched 1796999751 = 14:35:51Z, claimed 1797007112 = 16:38:32Z, finished 1797007118 = 16:38:38Z, cf 6, status succeeded, worker 8a35cc8f-83c9-4463-a9ea-0ad88d4830a4, hist 827885ef-fd18-4b38-81a2-17dc5a064bc4, timeout false — KHỚP (h)-277 từng số (claimed/finished/cf/hist/worker).
  - **Không thành viên sub-60 nào bị prune:** danh sách lần này = đúng 48 run của T1-277 (thứ tự + cf từng run khớp) + 385dba0e 6. Kiểm số học: 588 + 6 = **594**; 48 + 1 = **49** — KHỚP.
  - Prune: **2 hàng cũ nhất đã bị prune kể từ T1-277, cả hai đều KHÔNG thuộc sub-60** — 8 hàng cũ nhất còn lại nay: c2d2b185 1796427351 / 7f614cad 1796438151 / c1d8e8b8 1796448951 / 917d0ef6 1796459751 / 8bdc2bf4 1796470551 / 4b8f96db 1796481351 / 7d25f2d2 1796492151 / fd0e55a1 1796502951. So với T1-277 §3 (7fc40a80 1796394951 / e0a643e7 1796405751 / c2d2b185 … / 4b8f96db 1796481351): đúng 2 hàng đầu biến mất, 6 hàng còn lại của danh sách cũ giữ nguyên thứ tự, 2 hàng kế tiếp (7d25f2d2, fd0e55a1) trượt vào cuối danh sách 8. Vì không thành viên sub-60 nào bị prune, thời điểm prune không ảnh hưởng W277 FINAL — không có caveat mới kiểu F-275-T1-1 đợt này; F-275-T1-1 (snapshot W274) vẫn đứng, neo W274 GIỮ 47/579. **Lưu ý cho các đợt sau: prune đang tiến dần tới thành viên sub-60 đầu tiên (c2d2b185 là hàng cũ nhất còn lại toàn bảng) — khi c2d2b185 bị prune, W278/W279 sẽ giảm 1 run / 8 cf so với neo, cần ghi rõ lúc đó.**
  - **Không có run trung gian nào giữa run 277 và run 278** (sched trong (1796999751, 1797010551] chỉ có run 278).
  - **W278 TẠM = 49/594** (bằng W277 FINAL vì chưa có run mới kết thúc và chưa prune sub-60). **W278 CHƯA CHỐT:** run 278 đang chạy (xem §4). Khi xong với cf-final Z: Z < 60 → **50/(594+Z)**; Z ≥ 60 → **49/594** — trừ prune thêm; parent chốt lúc đóng. Nộp số TẠM + công thức trước FREEZE đúng mẫu 271–277; T1 kiểm lại run 278 ngay trước .done (§7), nếu đã xong thì đọc lại và chốt FINAL.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3; cf = finished − claimed, 0 ≤ cf < 60): 49 hàng (44 succeeded + 4 timeout c1d8e8b8/8bdc2bf4/b02b0c7d/d06e2124 cf 18/17/14/13 + 1 failed 3f94e90c cf 9).
- **Run 278 (8b3e3733-9210-4474-8a52-70e0ed080ab6, sched 1797010551 = 17:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched 1797010551, finished NULL, status running, worker_agent_id ecd3de3b-9dda-434c-9fc3-d00906e26470 (parent/main agent của lượt này — khớp requester id trong brief T1), hist NULL, attempt 1, worker_execution_timed_out = false. 1 event lúc đọc: dispatched 15013 @17:35:51.026354Z. **CA #116 của run 278 thuộc T7-278/parent ((q)-277).** Run 278 là run DUY NHẤT của job còn finished NULL lúc đọc.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-278 KHÔNG kiểm dist đợt này (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-277.
- **Neo 277 đối chiếu (aggregate đã xác minh md5 trên đĩa):** 45.347 B / `f440b31e`; W277 FINAL = 49/594 theo §14.2 (h)-277; (q) parent-277 = 87.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt khác boot lúc aggregate 277 đóng:** btime 1797010343 = 17:32:23Z, boot_id e5d35a51-1acd-4b96-956c-f88ba71f604b (kiểm trực tiếp `uptime -s` + /proc/stat + boot_id lúc ~17:37Z). Boot #266 (bắt đầu 15:10:56Z theo aggregate 277, reboot #85) đã kết thúc; boot mới bắt đầu 17:32:23Z — sau khi run 277 finished 16:38:38Z, trước sched run 278 17:35:51Z (trước 3 phút 28 giây). T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — T1 chỉ ghi số đo, KHÔNG phán chuỗi (T7-278/parent quyết):** run 278 worker ecd3de3b… / hist NULL lúc đang chạy — cùng mẫu run 269–277 lúc T1 đọc khi đang chạy (hist NULL khi đang chạy, NON-NULL sau khi kết thúc; run 277 hist 827885ef NON-NULL sau khi xong, kiểm trực tiếp lần này). Không suy diễn cơ chế.
- **(m) — KHÔNG có triple mới đo được:** run 278 chỉ dispatched 15013 lúc đọc; 0 event requeue/reattach của run 278. (m) thuộc T2-278/parent.
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc này ngoài run 278 (còn chạy, chưa vào danh sách).

## §5. Kiểm các đính chính (p)-277 liên quan T1

- **(h)-277 W277 FINAL 49/594 — XÁC MINH TRỰC TIẾP:** run 277 trong danh sách sub-60 lần này cf-final 6, succeeded, claimed/finished/worker/hist khớp (h)-277 từng số; 588 + 6 = 594 đứng và không thành viên sub-60 nào bị prune sau đó (danh sách 49 khớp từng run; prune 2 hàng cũ nhất không chạm sub-60). **Không còn nợ.**
- **(h)-277 tripwire đếm #5 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire COUNT của T1-278 = 0 (§1). Lane backfill ĐÃ ĐÓNG đứng.
- Các đính chính (p)-277 khác không thuộc lane T1 — T1-278 không kiểm lại (ngoài brief).

## §6. Spawn đợt 278 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 278 = 14 (sid 3107–3120; kiểm lần 1 ~17:37Z — kiểm lại trước .done, xem §7).** Worker run 278 (ecd3de3b-9dda-434c-9fc3-d00906e26470) spawn 14 lần (`agent.subagent_spawns` COUNT = 14 theo parent_agent_id, min 3107, max 3120). sid 3106 thuộc parent khác/không phải worker đợt 278 — khoảng trống 1 sid, cùng mẫu 277→278 (3106 trống; trước đó 3091 trống). T1-278 là một trong 14 spawn (chỉ đếm + min/max, không đọc tên từng spawn).
- Query 1 (run 277 + 278): `scheduler.job_runs WHERE scheduled_for_utc IN (1796999751, 1797010551)` — run 277 succeeded cf 6; run 278 8b3e3733 running (started = claimed = sched, finished NULL, hist NULL, worker ecd3de3b).
- Query 2 (sub-60, KHÔNG lọc status, 0 ≤ cf < 60): 49 hàng, cf 3–50, tổng 594 (python3 cộng tay khớp: 49 số hạng, tổng 594).
- Query 2b (SUM độc lập): count 49, sum cf 594 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0 hàng.
- Query 4 (events run 278): dispatched 15013 @17:35:51.026354Z.
- Query 5 (run sched trong (1796999751, 1797010551] + run finished NULL): chỉ run 278.
- Query 6 (8 hàng cũ nhất job): c2d2b185 1796427351 → fd0e55a1 1796502951 (xem §3) — prune 2 hàng cũ nhất kể từ T1-277, không chạm sub-60.
- Query 7 (spawn): COUNT 14, min 3107, max 3120 (kiểm lần 1; kiểm lại trước .done).
- Giờ kiểm trực tiếp bằng `date -u -d @<epoch>`: sched run 278 17:35:51Z; btime boot mở đợt 17:32:23Z; claimed/finished run 277 16:38:32Z/16:38:38Z.
- Giới hạn: muse.db chỉ SELECT; không có bảng audit/version history cho job_runs; không đọc code scheduler. Cơ chế worker_history không xác định được — chỉ ghi số đo.
- **Gate trước mọi lần ghi:** mọi lần ghi file của T1-278 chạy trong cùng lệnh shell với gate-check marker DECODE/W1 (repo-1/W1-ACTIVE, repo-1/DECODE-MEASURING, hidden_files/W1-ACTIVE, hidden_files/DECODE-MEASURING + find maxdepth 2 hidden_files) nối bằng `|| exit 1` thật sự — gate BLOCKED thì lệnh ghi không chạy. Kiểm lúc bắt đầu ~17:37Z: cả 4 marker absent, round-in-progress.md không tồn tại. Chi tiết từng lần ghi ở §7. KHÔNG PUSH. KHÔNG sửa code sản phẩm. KHÔNG sửa GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS): gate-check 17:38:15Z — CLEAR (trước và sau khi ghi, cùng lệnh `|| exit 1`); mtime 17:38:15.067Z, size 15.505 B, md5 `97fe91e7063a1a6f49dda3b7ed733b55` (trước lần sửa §7 này). Không marker DECODE/W1 nào — LIMITS không rơi vào cửa DECODE/W1.**
- **Lần ghi 2 (sửa §7 — mục này): gate-check ngay trước khi sửa trong cùng lệnh `|| exit 1`. Kiểm cuối trước sửa (~17:38Z): run 278 vẫn running (finished NULL); sub-60 đọc lại lần 2: 49/594 — KHÔNG đổi; tripwire đọc lại: 0 — KHÔNG đổi; spawn kiểm lần 2: 14, sid 3107–3120 — KHÔNG đổi. .done tạo SAU lần sửa LIMITS cuối cùng này.**
- **Lần ghi 3 (paths + .done): ghi SAU lần sửa §7 cuối cùng này, trong lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau khi ghi (kết quả ở báo cáo cuối của T1).**
- **Trạng thái chốt: W278 TẠM 49/594 (run 278 đang chạy lúc nộp) — công thức 50/(594+Z) nếu Z < 60 đứng, parent chốt lúc đóng (cùng mẫu (h)-277). Backfill lane ĐÃ ĐÓNG, tripwire claimed=finished = 0. Prune 2 hàng cũ nhất không chạm sub-60. Nộp TRƯỚC FREEZE ~19:35:51Z. KHÔNG có F tự báo đợt này nếu cả 3 lần ghi đều CLEAR như gate-check đã ghi.**
- 0 TBD trong file này.
