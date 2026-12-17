# PHASE9 ROUND 289 — T1 LIMITS (W288 FINAL 53/623 neo lịch sử — run 288 cf-final 7; 7b70952e ĐÃ BỊ PRUNE, đếm sống 52/614; W289 TẠM 52/614; hàng cũ nhất nay e3573788)

- Luồng: T1 — xác minh W288 FINAL + sub-60 W289 (bàn giao (q)-288: "T1-289: chốt W289 (W288 FINAL 53/623; 7b70952e sắp bị prune)").
- Đọc mới: **~02:37Z 13/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema/query/table guides đã đọc trước khi query). Đợt 289 mở 02:35:51Z 13/12, FREEZE 04:35Z, hạn cứng 05:35Z (theo brief).
- Aggregate đợt 288 lúc T1 đọc: `docs/PHASE9_ROUND288_LIMITS.md` 44.525 B / md5 `c52924f1781109b9ed373efab55a3051`, mtime 01:23:22Z, **§14.2-288 ĐÃ CÓ quyết parent** — (h)-288: "Sub-60 W288 FINAL = 53/623 (từ W288 TẠM 52/616 + run 288 cf-final 7 < 60; fd0e55a1 đã prune, 7b70952e còn nguyên)"; (q) parent-288 = 109.
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~02:37Z: `uptime -s` 02:34:52Z, btime 1797129292 = 02:34:52Z, boot_id `7af61380-9d95-448a-a6ae-2663c1148d9c`, kernel 7.0.0-56-generic. Boot bắt đầu 59 giây TRƯỚC khi đợt mở (sau aggregate 288 mtime 01:23:22Z). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG (brief ghi khả năng boot #286; #285 2111f9e5 đã chết) — thuộc T2/T5/T56/parent.**
- Kết quả chính (W288): **W288 FINAL = 53 run / tổng cf 623 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-288 về run 288.** Run 288 (2537804f) kết thúc cf-final **Z = 7** (< 60): 52/(616+7) = **53/623**. **Nhưng 7b70952e (cf 9) nay ĐÃ BỊ PRUNE** (COUNT theo rid8 = 0 lúc đọc ~02:37Z; (h)-288 ghi còn nguyên lúc parent chốt, aggregate mtime 01:23:22Z, nên prune trong (01:23:22Z, 02:37Z]) — theo caveat snapshot (tiền lệ 917d0ef6/8bdc2bf4/4b8f96db/7d25f2d2/fd0e55a1) **neo W288 FINAL GIỮ 53/623, không sửa ngược; đếm sống nay 52/614, không còn tái hiện được 53/623.**
- Kết quả chính (prune): **7b70952e ĐÃ BỊ PRUNE THẬT** — cảnh báo (q)-288 đã xảy ra. Hàng cũ nhất nay **e3573788** (sched 1796524551 = 02:35:51Z 06/12, cf 7, succeeded — thành viên sub-60). Đúng 1 hàng prune kể từ neo: 53/623 → 52/614 = −1 run / −9 cf, khớp cf 9 của 7b70952e. **Cảnh báo mới cho lúc parent chốt W289: lần prune kế tiếp chạm e3573788 (cf 7) — nếu prune trước lúc chốt, W289 giảm thêm 1 run / 7 cf so với công thức dưới (52/(607+Z) nếu Z < 60; 51/607 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W289): **W289 TẠM = 52/614 — CHƯA CHỐT** (run 289 đang chạy, finished NULL). Khi run 289 xong cf-final Z: Z < 60 → **53/(614+Z)**; Z ≥ 60 → **52/614** — trừ prune thêm e3573788 (−1/−7) nếu xảy ra; parent cộng Z lúc đóng (mẫu (h)-288).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, W284 FINAL 53/646, W285 FINAL 53/634, W286 FINAL 53/631, W287 FINAL 53/622, **W288 FINAL 53/623 (neo lịch sử; đếm sống sau prune 7b70952e = 52/614)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~02:37Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-289 (đếm #17 theo (q)-288); số 0 của T1-289 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 289 = 13 spawn, sid 3274–3286** (worker run 289 b3d917a9…, COUNT = 13, min 3274, max 3286, created 1797129386 = 02:36:26Z, cả 13 cùng giây). Sau sid 3259–3271 của đợt 288 có 2 sid trống giữa hai đợt: 3272 (parent 057b4a12…, created 1797124522 = 01:15:22Z), 3273 (parent e033d2dd…, created 1797124944 = 01:22:24Z) — không thuộc đợt 289.
- **KHÔNG phán CA nào** (CA #126 run 288 parent đã phán (h)-288: KHÔNG TÍNH, NHẠY; CA #127 run 289 thuộc T7-289/parent). Không triple (m) mới đo được (run 289: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §215 thuộc T01-289). **KHÔNG sửa code.** Paths: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-288):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #16 = 0 (phantom GIỮ 3 chỉ xu hướng)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~02:37Z). Đếm xác nhận đóng, KHÔNG phải lần đọc backfill mới: không query trio/phantom. Tripwire > 0 đã phải báo ngay parent — kết quả 0, không FILL mới.
- **Trạng thái đóng ghi nhận lần cuối (đọc #20, T1-272 — không đo lại):** trio 0/3; phantom GIỮ 3 (chỉ xu hướng).

## §2. Dòng thời gian cập nhật — chuỗi lần đọc backfill dừng ở #20

| Đợt | Trạng thái | Sub-60 (run / tổng cf) |
|---|---|---|
| 272 (đọc #20, LẦN CUỐI) | trio 0/3, parent ĐÓNG LANE (h)-272 | 45/543 TẠM (parent-final 46/554) |
| 273–280 (LANE ĐÃ ĐÓNG, tripwire T1/T7 = 0) | không đọc trio | parent-final lần lượt 47/572, 47/579, 47/582, 48/588, 49/594, 50/600, 51/607, 52/612 |
| 281 | tripwire = 0 | 51/604 TẠM (c2d2b185 prune; FINAL 52/657 chốt đợt 282) |
| 282 | tripwire đếm #10 = 0 | FINAL 53/662 (run 282 cf-final 5; c1d8e8b8 prune) |
| 283 | tripwire đếm #11 = 0 | FINAL 53/649 (run 283 cf-final 5; 917d0ef6 còn nguyên lúc chốt) |
| 284 | tripwire đếm #12 = 0 | FINAL 53/646 (run 284 cf-final 4; 8bdc2bf4 còn nguyên lúc chốt) |
| 285 | tripwire đếm #13 = 0 | 52/629 TẠM (8bdc2bf4 prune) → FINAL 53/634 (run 285 cf-final 5; 4b8f96db còn nguyên lúc chốt) |
| 286 | tripwire đếm #14 = 0 | 52/626 TẠM (4b8f96db prune) → FINAL 53/631 (run 286 cf-final 5; 7d25f2d2 còn nguyên lúc chốt) |
| 287 | tripwire đếm #15 = 0 | 52/617 TẠM (7d25f2d2 prune) → FINAL 53/622 (run 287 cf-final 5; fd0e55a1 còn nguyên lúc chốt) |
| 288 | tripwire đếm #16 = 0 | 52/616 TẠM (fd0e55a1 prune) → FINAL 53/623 (run 288 cf-final 7; 7b70952e còn nguyên lúc chốt) |
| **289 (LẦN NÀY)** | **tripwire T1 xác nhận = 0, không đọc trio** | **7b70952e đã prune → 52/614 TẠM — CHƯA CHỐT (run 289 đang chạy; hàng cũ nhất nay e3573788)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~02:37Z 13/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 52 run / tổng cf 614** (SUM query trực tiếp = 52/614; cộng tay python3 trên 52 số hạng = 614). **W289 TẠM = 52/614; W288 FINAL neo lịch sử = 53/623 theo (h)-288** (chênh đúng prune 7b70952e: −1/−9).
- Danh sách sub-60 đầy đủ (52 run, theo sched): e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, c7298b76 4, 07a1bc28 5, e0593b53 5, d320a4d1 5, **2537804f 7**.
- **Đối chiếu so với W288 TẠM (52/616, T1-288):**
  - **Run 288 (2537804f-425b-4dc1-a241-511ac2d3bc39) ĐÃ KẾT THÚC, cf-final Z = 7 < 60 — vào sub-60.** Trực tiếp: sched 1797118551 = 23:35:51Z 12/12, started_at_utc 1797118551 = 23:35:51Z, claimed-final 1797124928 = 01:22:08Z 13/12, finished 1797124935 = 01:22:15Z, cf 7, status **succeeded**, worker 2c2cb167-ccd8-430a-8293-69a91076f9b3, hist 057b4a12-f1e8-4b97-a9de-d49c84d28689, attempt 1, timeout false. Events run 288 (2): dispatched 15319 @23:35:51.026973Z; succeeded 15332 @01:22:15.604636Z. **CA #126 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-288 — khớp từng số (sched/claimed/finished/cf/hist).**
  - Danh sách sống = đúng 52 run của T1-288 trừ 7b70952e 9 ở đầu, cộng 2537804f 7 ở cuối. Số học: 616 + 7 = **623** (neo W288 FINAL 53/623); 623 − 9 = **614**, 53 − 1 = **52** (sống sau prune) — KHỚP.
  - Prune: **7b70952e ĐÃ BỊ PRUNE** (COUNT rid8 = 0; 8 hàng cũ nhất nay: e3573788 1796524551 cf 7 succeeded / 73f196fd 1796535351 / 91a1de22 1796546151 / 8ca661ca 1796556951 cf 188 timeout / 3568b51d 1796567751 cf 8 / 661f01ed 1796578551 cf 11 / 01f9f23f 1796589351 / d93170b1 1796600151). Prune trong (01:23:22Z, 02:37Z] 13/12 — không khoanh hẹp hơn được. **Cảnh báo mới: prune kế tiếp chạm e3573788 (cf 7); nếu trước lúc parent chốt W289: −1 run / −7 cf (52/(607+Z) nếu Z < 60; 51/607 nếu Z ≥ 60). Caveat snapshot: W288 FINAL 53/623 giữ neo lịch sử, sống nay 52/614.**
  - **Không run trung gian giữa 288 và 289** (sched trong (1797118551, 1797129351] chỉ có run 289).
  - **W289 TẠM = 52/614, CHƯA CHỐT:** run 289 đang chạy. Z < 60 → **53/(614+Z)**; Z ≥ 60 → **52/614** — trừ prune e3573788 (−1/−7) nếu tới; parent chốt lúc đóng. T1 kiểm lại ngay trước .done (§7).
- **Query sub-60 KHÔNG lọc status** (cf = finished − claimed, 0 ≤ cf < 60): 52 hàng (48 succeeded + 2 timeout b02b0c7d/d06e2124 cf 14/13 + 2 failed 3f94e90c cf 9, 8c0d9544 cf 53).
- **Run 289 (b8267478-4b63-4273-b3eb-d04909436c5a, sched 1797129351 = 02:35:51Z) ĐANG CHẠY lúc nộp:** started = sched 02:35:51Z, claimed 1797129351 = 02:35:51Z, finished NULL, status running, worker_agent_id b3d917a9-854b-465e-83d2-5b5ba86af046 (khớp requester id brief T1), hist NULL, attempt 1, timeout false. 1 event: dispatched 15337 @02:35:51.087976Z.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-289 KHÔNG kiểm dist (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-288.
- **Neo 288 đối chiếu (md5 trên đĩa):** 44.525 B / `c52924f1`; W288 FINAL = 53/623 theo §14.2 (h)-288; (q) T10-288 = 108, (q) parent-288 = 109.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797129292 = 02:34:52Z, boot_id 7af61380-9d95-448a-a6ae-2663c1148d9c (kiểm trực tiếp `uptime -s` + /proc/stat btime + boot_id ~02:37Z). Boot bắt đầu 59 giây trước sched run 289, sau aggregate 288 mtime 01:23:22Z — tức boot #285 (btime 23:34:27Z theo §14.2-288) đã chết trong (01:23:22Z, 02:34:52Z]; nếu chết đúng 02:34:52Z thì #285 sống 10.825 s. T1 không đánh số/phán reboot này (brief: khả năng boot #286); thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — chỉ ghi số đo, KHÔNG phán chuỗi (T7-289/parent quyết):** run 288 worker cuối 2c2cb167… / hist 057b4a12… (worker gốc lúc T1-288 đọc); run 289 worker b3d917a9… / hist NULL lúc chạy.
- **(m) — KHÔNG triple mới:** run 289 chỉ dispatched 15337; 0 requeue/reattach. Thuộc T2-289/parent.
- Không run vcut-build-loop mới nào vào sub-60 kể từ lần đọc này ngoài run 289 (còn chạy).

## §5. Kiểm các đính chính (p)-288 liên quan T1

- **(h)-288 W288 FINAL 53/623 — XÁC MINH TRỰC TIẾP run 288, NEO ĐỨNG:** cf-final 7, succeeded, sched/claimed/finished/worker/hist khớp (§3); 616 + 7 = 623. 7b70952e còn nguyên lúc parent chốt, nay đã prune → sống 52/614, không sửa ngược neo. **Không còn nợ.**
- **(h)-288 tripwire đếm #16 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire T1-289 = 0 (§1). Lane ĐÃ ĐÓNG đứng.
- **(q)-288 "7b70952e sắp bị prune" — ĐÃ XẢY RA trong (01:23:22Z, 02:37Z] 13/12.** Cảnh báo chuyển sang e3573788 (cf 7) cho lúc chốt W289.
- Đính chính (p)-288 khác không thuộc T1 — không kiểm lại (ngoài brief).

## §6. Spawn đợt 289 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 289 = 13 (sid 3274–3286).** Worker run 289 (b3d917a9-854b-465e-83d2-5b5ba86af046) COUNT = 13, min 3274, max 3286, created 1797129386 = 02:36:26Z (cả 13 cùng giây). Sau 3259–3271 của đợt 288 có 2 sid trống: 3272 (parent 057b4a12…, 01:15:22Z), 3273 (parent e033d2dd…, 01:22:24Z), không thuộc đợt 289. T1-289 là một trong 13 spawn (chỉ đếm + min/max).
- Query 1 (run 288 + 289 theo sched): run 288 succeeded cf 7; run 289 b8267478 running (started = sched, claimed = sched, finished/hist NULL, worker b3d917a9).
- Query 2 (sub-60, không lọc status, 0 ≤ cf < 60): 52 hàng, cf 3–53, tổng 614 (python3 cộng tay khớp).
- Query 2b (SUM độc lập): count 52, sum cf 614 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0.
- Query 4 (events run 288 + 289): run 288 2 event, run 289 dispatched 15337 (§3).
- Query 5 (run sched trong (1797118551, 1797129351]): chỉ run 289.
- Query 6 (8 hàng cũ nhất): e3573788 1796524551 → d93170b1 1796600151 (§3); COUNT rid8 7b70952e = 0.
- Query 7 (spawn): COUNT 13, min 3274, max 3286; sid 3272–3286 xác nhận 2 sid 3272–3273 thuộc parent khác.
- Giờ kiểm bằng python3 datetime UTC từ epoch. Giới hạn: muse.db chỉ SELECT; không audit history cho job_runs; thời điểm prune 7b70952e chỉ khoanh trong (01:23:22Z, 02:37Z].
- **Gate trước mọi lần ghi:** mọi lần ghi của T1-289 chạy trong cùng lệnh shell với gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` thật sự (bài học đợt 274). Kiểm lúc bắt đầu ~02:37Z: cả 2 marker absent, round-in-progress.md không tồn tại. KHÔNG PUSH. KHÔNG sửa code/GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS bản này): gate-check `|| exit 1` trước và sau khi ghi trong cùng lệnh; size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 lúc ghi (nếu BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: T1 đọc lại sub-60/run 289/hàng cũ nhất/tripwire/spawn ngay trước paths/.done; nếu số đổi (prune e3573788 hoặc run 289 đã xong), sửa LIMITS trong lệnh gate-check `|| exit 1` riêng rồi mới ghi paths/.done sau sửa cuối (kết quả ở báo cáo cuối).**
- **Lần ghi cuối (paths + .done): SAU lần sửa LIMITS cuối, lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau ghi (kết quả ở báo cáo cuối).**
- **Trạng thái chốt: W288 FINAL 53/623 neo lịch sử (run 288 cf-final 7; 7b70952e còn nguyên lúc parent chốt, đã prune trước ~02:37Z); W289 TẠM 52/614 (run 289 đang chạy lúc nộp) — công thức 53/(614+Z) nếu Z < 60, 52/614 nếu Z ≥ 60, trừ prune e3573788 (−1/−7) nếu xảy ra trước lúc chốt; parent chốt lúc đóng. Backfill lane ĐÃ ĐÓNG, tripwire = 0. Nộp TRƯỚC FREEZE 04:35Z. KHÔNG có F tự báo nếu mọi lần ghi CLEAR như gate-check đã ghi.**
