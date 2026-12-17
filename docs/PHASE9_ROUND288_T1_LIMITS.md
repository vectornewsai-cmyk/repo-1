# PHASE9 ROUND 288 — T1 LIMITS (W287 FINAL 53/622 neo lịch sử — run 287 cf-final 5; fd0e55a1 ĐÃ BỊ PRUNE, đếm sống 52/616; W288 TẠM 52/616; hàng cũ nhất nay 7b70952e)

- Luồng: T1 — xác minh W287 FINAL + sub-60 W288 (bàn giao (q)-287: "T1-288: chốt W288 (W287 FINAL 53/622; fd0e55a1 sắp bị prune)").
- Đọc mới: **~23:37Z 12/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema/query/table guides đã đọc trước khi query). Đợt 288 mở 23:35:51Z 12/12, FREEZE 01:35Z 13/12, hạn cứng 02:35Z (theo brief).
- Aggregate đợt 287 lúc T1 đọc: `docs/PHASE9_ROUND287_LIMITS.md` 43.164 B / md5 `7d892b2b49ec05bc8c9c448a12ae886e`, mtime 22:18:55Z, **§14.2-287 ĐÃ CÓ quyết parent** — (h)-287: "Sub-60 W287 FINAL = 53/622 (từ W287 TẠM 52/617 + run 287 cf-final 5 < 60; 7d25f2d2 đã prune, fd0e55a1 còn nguyên)"; (q) parent-287 = 107.
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~23:37Z: `uptime -s` 23:34:27Z, btime 1797118467 = 23:34:27Z, boot_id `2111f9e5-5dac-460f-86ab-2495887b8207`, kernel 7.0.0-56-generic. Boot bắt đầu 84 giây TRƯỚC khi đợt mở (sau aggregate 287 mtime 22:18:55Z). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG (brief ghi khả năng #104) — thuộc T2/T5/T56/parent.**
- Kết quả chính (W287): **W287 FINAL = 53 run / tổng cf 622 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-287 về run 287.** Run 287 (d320a4d1) kết thúc cf-final **Z = 5** (< 60): 52/(617+5) = **53/622**. **Nhưng fd0e55a1 (cf 6) nay ĐÃ BỊ PRUNE** (COUNT theo rid8 = 0 lúc đọc ~23:37Z; (h)-287 ghi còn nguyên lúc parent chốt, aggregate mtime 22:18:55Z, nên prune trong (22:18:55Z, 23:37Z]) — theo caveat snapshot (tiền lệ 917d0ef6/8bdc2bf4/4b8f96db/7d25f2d2) **neo W287 FINAL GIỮ 53/622, không sửa ngược; đếm sống nay 52/616, không còn tái hiện được 53/622.**
- Kết quả chính (prune): **fd0e55a1 ĐÃ BỊ PRUNE THẬT** — cảnh báo (q)-287 đã xảy ra. Hàng cũ nhất nay **7b70952e** (sched 1796513751 = 23:35:51Z 05/12, cf 9, succeeded — thành viên sub-60). Đúng 1 hàng prune kể từ neo: 53/622 → 52/616 = −1 run / −6 cf, khớp cf 6 của fd0e55a1. **Cảnh báo mới cho lúc parent chốt W288: lần prune kế tiếp chạm 7b70952e (cf 9) — nếu prune trước lúc chốt, W288 giảm thêm 1 run / 9 cf so với công thức dưới (52/(607+Z) nếu Z < 60; 51/607 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W288): **W288 TẠM = 52/616 — CHƯA CHỐT** (run 288 đang chạy, finished NULL). Khi run 288 xong cf-final Z: Z < 60 → **53/(616+Z)**; Z ≥ 60 → **52/616** — trừ prune thêm 7b70952e (−1/−9) nếu xảy ra; parent cộng Z lúc đóng (mẫu (h)-287).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, W284 FINAL 53/646, W285 FINAL 53/634, W286 FINAL 53/631, **W287 FINAL 53/622 (neo lịch sử; đếm sống sau prune fd0e55a1 = 52/616)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~23:37Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-288 (đếm #16 theo (q)-287); số 0 của T1-288 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 288 = 13 spawn, sid 3259–3271** (worker run 288 057b4a12…, COUNT = 13, min 3259, max 3271, created 1797118618 = 23:36:58Z, cả 13 cùng giây). Sau sid 3244–3256 của đợt 287 có 2 sid trống giữa hai đợt: 3257 (parent e835079a…, created 1797113695 = 22:14:55Z), 3258 (parent e033d2dd…, created 1797113887 = 22:18:07Z) — không thuộc đợt 288.
- **KHÔNG phán CA nào** (CA #125 run 287 parent đã phán (h)-287: KHÔNG TÍNH, NHẠY; CA #126 run 288 thuộc T7-288/parent). Không triple (m) mới đo được (run 288: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §214 thuộc T01-288). **KHÔNG sửa code.** Paths: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-287):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #15 = 0 (phantom GIỮ 3 chỉ xu hướng)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~23:37Z). Đếm xác nhận đóng, KHÔNG phải lần đọc backfill mới: không query trio/phantom. Tripwire > 0 đã phải báo ngay parent — kết quả 0, không FILL mới.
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
| **288 (LẦN NÀY)** | **tripwire T1 xác nhận = 0, không đọc trio** | **fd0e55a1 đã prune → 52/616 TẠM — CHƯA CHỐT (run 288 đang chạy; hàng cũ nhất nay 7b70952e)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~23:37Z 12/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 52 run / tổng cf 616** (SUM query trực tiếp = 52/616; cộng tay python3 trên 52 số hạng = 616). **W288 TẠM = 52/616; W287 FINAL neo lịch sử = 53/622 theo (h)-287** (chênh đúng prune fd0e55a1: −1/−6).
- Danh sách sub-60 đầy đủ (52 run, theo sched): 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, c7298b76 4, 07a1bc28 5, e0593b53 5, **d320a4d1 5**.
- **Đối chiếu so với W287 TẠM (52/617, T1-287):**
  - **Run 287 (d320a4d1-042b-4d83-a700-9cc4ec1bd859) ĐÃ KẾT THÚC, cf-final Z = 5 < 60 — vào sub-60.** Trực tiếp: sched 1797107751 = 20:35:51Z 12/12, started_at_utc 1797111011 = 21:30:11Z (sau requeue/reattach vì reboot #103 giữa đợt), claimed-final 1797113875 = 22:17:55Z, finished 1797113880 = 22:18:00Z, cf 5, status **succeeded**, worker 6338e6a0-40be-4ed9-adab-6f24e0fca572, hist e835079a-13a2-4e02-ad72-0d79aa250809, attempt 1, timeout false. Events run 287 (5): dispatched 15286 @20:35:51.043969Z; requeued_after_restart 15299 @21:30:11.365037Z; dispatched 15300 @21:30:11.473817Z; reattached_after_restart 15301 @21:30:11.521227Z; succeeded 15314 @22:18:00.780925Z. **CA #125 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-287 — khớp từng số (sched/claimed/finished/cf/hist).**
  - Danh sách sống = đúng 52 run của T1-287 trừ fd0e55a1 6 ở đầu, cộng d320a4d1 5 ở cuối. Số học: 617 + 5 = **622** (neo W287 FINAL 53/622); 622 − 6 = **616**, 53 − 1 = **52** (sống sau prune) — KHỚP.
  - Prune: **fd0e55a1 ĐÃ BỊ PRUNE** (COUNT rid8 = 0; 8 hàng cũ nhất nay: 7b70952e 1796513751 cf 9 succeeded / e3573788 1796524551 / 73f196fd 1796535351 / 91a1de22 1796546151 / 8ca661ca 1796556951 cf 188 timeout / 3568b51d 1796567751 cf 8 / 661f01ed 1796578551 cf 11 / 01f9f23f 1796589351). Prune trong (22:18:55Z, 23:37Z] 12/12 — không khoanh hẹp hơn được. **Cảnh báo mới: prune kế tiếp chạm 7b70952e (cf 9); nếu trước lúc parent chốt W288: −1 run / −9 cf (52/(607+Z) nếu Z < 60; 51/607 nếu Z ≥ 60). Caveat snapshot: W287 FINAL 53/622 giữ neo lịch sử, sống nay 52/616.**
  - **Không run trung gian giữa 287 và 288** (sched trong (1797107751, 1797118551] chỉ có run 288).
  - **W288 TẠM = 52/616, CHƯA CHỐT:** run 288 đang chạy. Z < 60 → **53/(616+Z)**; Z ≥ 60 → **52/616** — trừ prune 7b70952e (−1/−9) nếu tới; parent chốt lúc đóng. T1 kiểm lại ngay trước .done (§7).
- **Query sub-60 KHÔNG lọc status** (cf = finished − claimed, 0 ≤ cf < 60): 52 hàng (48 succeeded + 2 timeout b02b0c7d/d06e2124 cf 14/13 + 2 failed 3f94e90c cf 9, 8c0d9544 cf 53).
- **Run 288 (2537804f-425b-4dc1-a241-511ac2d3bc39, sched 1797118551 = 23:35:51Z) ĐANG CHẠY lúc nộp:** started = sched 23:35:51Z, claimed 1797118552 = 23:35:52Z, finished NULL, status running, worker_agent_id 057b4a12-f1e8-4b97-a9de-d49c84d28689 (khớp requester id brief T1), hist NULL, attempt 1, timeout false. 1 event: dispatched 15319 @23:35:51.026973Z.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-288 KHÔNG kiểm dist (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-287.
- **Neo 287 đối chiếu (md5 trên đĩa):** 43.164 B / `7d892b2b`; W287 FINAL = 53/622 theo §14.2 (h)-287; (q) T10-287 = 106, (q) parent-287 = 107.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797118467 = 23:34:27Z, boot_id 2111f9e5-5dac-460f-86ab-2495887b8207 (kiểm trực tiếp `uptime -s` + /proc/stat btime + boot_id ~23:37Z). Boot bắt đầu 84 giây trước sched run 288, sau aggregate 287 mtime 22:18:55Z — tức boot #284 (btime 21:29:25Z theo §14.2-287) đã chết trong (22:18:55Z, 23:34:27Z]; nếu chết đúng 23:34:27Z thì #284 sống 7.502 s. T1 không đánh số/phán reboot này (brief: khả năng #104); thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — chỉ ghi số đo, KHÔNG phán chuỗi (T7-288/parent quyết):** run 287 worker cuối 6338e6a0… / hist e835079a… (worker gốc lúc T1-287 đọc); run 288 worker 057b4a12… / hist NULL lúc chạy.
- **(m) — KHÔNG triple mới:** run 288 chỉ dispatched 15319; 0 requeue/reattach. Thuộc T2-288/parent.
- Không run vcut-build-loop mới nào vào sub-60 kể từ lần đọc này ngoài run 288 (còn chạy).

## §5. Kiểm các đính chính (p)-287 liên quan T1

- **(h)-287 W287 FINAL 53/622 — XÁC MINH TRỰC TIẾP run 287, NEO ĐỨNG:** cf-final 5, succeeded, sched/claimed/finished/worker/hist khớp (§3); 617 + 5 = 622. fd0e55a1 còn nguyên lúc parent chốt, nay đã prune → sống 52/616, không sửa ngược neo. **Không còn nợ.**
- **(h)-287 tripwire đếm #15 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire T1-288 = 0 (§1). Lane ĐÃ ĐÓNG đứng.
- **(q)-287 "fd0e55a1 sắp bị prune" — ĐÃ XẢY RA trong (22:18:55Z, 23:37Z] 12/12.** Cảnh báo chuyển sang 7b70952e (cf 9) cho lúc chốt W288.
- Đính chính (p)-287 khác không thuộc T1 — không kiểm lại (ngoài brief).

## §6. Spawn đợt 288 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 288 = 13 (sid 3259–3271).** Worker run 288 (057b4a12-f1e8-4b97-a9de-d49c84d28689) COUNT = 13, min 3259, max 3271, created 1797118618 = 23:36:58Z (cả 13 cùng giây). Sau 3244–3256 của đợt 287 có 2 sid trống: 3257 (parent e835079a…, 22:14:55Z), 3258 (parent e033d2dd…, 22:18:07Z), không thuộc đợt 288. T1-288 là một trong 13 spawn (chỉ đếm + min/max).
- Query 1 (run 287 + 288 theo sched): run 287 succeeded cf 5; run 288 2537804f running (started = sched, claimed = sched+1, finished/hist NULL, worker 057b4a12).
- Query 2 (sub-60, không lọc status, 0 ≤ cf < 60): 52 hàng, cf 3–53, tổng 616 (python3 cộng tay khớp).
- Query 2b (SUM độc lập): count 52, sum cf 616 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0.
- Query 4 (events run 287 + 288): run 287 5 event, run 288 dispatched 15319 (§3).
- Query 5 (run sched trong (1797107751, 1797118551]): chỉ run 288.
- Query 6 (8 hàng cũ nhất): 7b70952e 1796513751 → 01f9f23f 1796589351 (§3); COUNT rid8 fd0e55a1 = 0.
- Query 7 (spawn): COUNT 13, min 3259, max 3271; sid 3255–3271 xác nhận 2 sid 3257–3258 thuộc parent khác.
- Giờ kiểm bằng python3 datetime UTC từ epoch. Giới hạn: muse.db chỉ SELECT; không audit history cho job_runs; thời điểm prune fd0e55a1 chỉ khoanh trong (22:18:55Z, 23:37Z].
- **Gate trước mọi lần ghi:** mọi lần ghi của T1-288 chạy trong cùng lệnh shell với gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` thật sự (bài học đợt 274). Kiểm lúc bắt đầu ~23:37Z: cả 2 marker absent, round-in-progress.md không tồn tại. KHÔNG PUSH. KHÔNG sửa code/GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS bản này): gate-check `|| exit 1` trước và sau khi ghi trong cùng lệnh; size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 lúc ghi (nếu BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: T1 đọc lại sub-60/run 288/hàng cũ nhất/tripwire/spawn ngay trước paths/.done; nếu số đổi (prune 7b70952e hoặc run 288 đã xong), sửa LIMITS trong lệnh gate-check `|| exit 1` riêng rồi mới ghi paths/.done sau sửa cuối (kết quả ở báo cáo cuối).**
- **Lần ghi cuối (paths + .done): SAU lần sửa LIMITS cuối, lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau ghi (kết quả ở báo cáo cuối).**
- **Trạng thái chốt: W287 FINAL 53/622 neo lịch sử (run 287 cf-final 5; fd0e55a1 còn nguyên lúc parent chốt, đã prune trước ~23:37Z); W288 TẠM 52/616 (run 288 đang chạy lúc nộp) — công thức 53/(616+Z) nếu Z < 60, 52/616 nếu Z ≥ 60, trừ prune 7b70952e (−1/−9) nếu xảy ra trước lúc chốt; parent chốt lúc đóng. Backfill lane ĐÃ ĐÓNG, tripwire = 0. Nộp TRƯỚC FREEZE 01:35Z. KHÔNG có F tự báo nếu mọi lần ghi CLEAR như gate-check đã ghi.**
