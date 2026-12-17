# PHASE9 ROUND 287 — T1 LIMITS (W286 FINAL 53/631 neo lịch sử — run 286 cf-final 5; 7d25f2d2 ĐÃ BỊ PRUNE, đếm sống 52/617; W287 TẠM 52/617; hàng cũ nhất nay fd0e55a1)

- Luồng: T1 — xác minh W286 FINAL + sub-60 W287 (bàn giao (q)-286: "T1-287: chốt W287 (W286 FINAL 53/631; 7d25f2d2 sắp bị prune)").
- Đọc mới: **~20:36–20:37Z 12/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema/query/table guides đã đọc trước khi query). Đợt 287 mở 20:35:51Z, FREEZE 22:35Z, hạn cứng 23:35Z (theo brief).
- Aggregate đợt 286 lúc T1 đọc: `docs/PHASE9_ROUND286_LIMITS.md` 43.119 B / md5 `d559dfbe3d504a79d37c4b3f5777cac0`, mtime 19:20:10Z, **§14.2-286 ĐÃ CÓ quyết parent** — (h)-286: "Sub-60 W286 FINAL = 53/631 (từ W286 TẠM 52/626 + run 286 cf-final 5 < 60; 4b8f96db đã prune, 7d25f2d2 còn nguyên)"; (q) parent-286 = 105.
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~20:36Z: `uptime -s` 20:35:07Z, btime 1797107707 = 20:35:07Z, boot_id `63cc1f8f-d52a-4889-b51f-37b4a5075ba1`. Boot này bắt đầu 44 giây TRƯỚC khi đợt mở (sau aggregate 286 mtime 19:20:10Z). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (W286): **W286 FINAL = 53 run / tổng cf 631 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-286 về run 286.** Run 286 (e0593b53) kết thúc cf-final **Z = 5** (< 60): 52/(626+5) = **53/631**. **Nhưng 7d25f2d2 (cf 14) nay ĐÃ BỊ PRUNE** (COUNT theo rid8 = 0 lúc đọc ~20:37Z; (h)-286 ghi còn nguyên lúc parent chốt, aggregate mtime 19:20:10Z, nên prune trong (19:20Z, 20:37Z]) — theo caveat snapshot (tiền lệ 917d0ef6/8bdc2bf4/4b8f96db) **neo W286 FINAL GIỮ 53/631, không sửa ngược; đếm sống nay 52/617, không còn tái hiện được 53/631.**
- Kết quả chính (prune): **7d25f2d2 ĐÃ BỊ PRUNE THẬT** — cảnh báo (q)-286 đã xảy ra. Hàng cũ nhất nay **fd0e55a1** (sched 1796502951 = 20:35:51Z 05/12, cf 6, succeeded — thành viên sub-60). Đúng 1 hàng prune kể từ neo: 53/631 → 52/617 = −1 run / −14 cf, khớp cf 14 của 7d25f2d2. **Cảnh báo mới cho lúc parent chốt W287: lần prune kế tiếp chạm fd0e55a1 (cf 6) — nếu prune trước lúc chốt, W287 giảm thêm 1 run / 6 cf so với công thức dưới (52/(611+Z) nếu Z < 60; 51/611 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W287): **W287 TẠM = 52/617 — CHƯA CHỐT** (run 287 đang chạy, finished NULL). Khi run 287 xong cf-final Z: Z < 60 → **53/(617+Z)**; Z ≥ 60 → **52/617** — trừ prune thêm fd0e55a1 (−1/−6) nếu xảy ra; parent cộng Z lúc đóng (mẫu (h)-286).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, W284 FINAL 53/646, W285 FINAL 53/634, **W286 FINAL 53/631 (neo lịch sử; đếm sống sau prune 7d25f2d2 = 52/617)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~20:37Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-287 (đếm #15 theo (q)-286); số 0 của T1-287 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 287 = 13 spawn, sid 3244–3256** (worker run 287 e835079a…, COUNT = 13, min 3244, max 3256, created 1797107790 = 20:36:30Z, cả 13 cùng giây). Sau sid 3226–3238 của đợt 286 có 5 sid trống giữa hai đợt: 3239 (parent 622a6216…, created 1797102998 = 19:16:38Z), 3240–3242 (parent 55c2d6ac…, created 1797103009 = 19:16:49Z), 3243 (parent e033d2dd…, created 1797103175 = 19:19:35Z) — không thuộc đợt 287.
- **KHÔNG phán CA nào** (CA #124 run 286 parent đã phán (h)-286: KHÔNG TÍNH, NHẠY; CA #125 run 287 thuộc T7-287/parent). Không triple (m) mới đo được (run 287: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §213 thuộc T01-287). **KHÔNG sửa code.** Paths: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-286):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #14 = 0 (phantom GIỮ 3 chỉ xu hướng)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~20:37Z). Đếm xác nhận đóng, KHÔNG phải lần đọc backfill mới: không query trio/phantom. Tripwire > 0 đã phải báo ngay parent — kết quả 0, không FILL mới.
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
| **287 (LẦN NÀY)** | **tripwire T1 xác nhận = 0, không đọc trio** | **7d25f2d2 đã prune → 52/617 TẠM — CHƯA CHỐT (run 287 đang chạy; hàng cũ nhất nay fd0e55a1)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~20:37Z 12/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 52 run / tổng cf 617** (SUM query trực tiếp = 52/617; cộng tay python3 trên 52 số hạng = 617). **W287 TẠM = 52/617; W286 FINAL neo lịch sử = 53/631 theo (h)-286** (chênh đúng prune 7d25f2d2: −1/−14).
- Danh sách sub-60 đầy đủ (52 run, theo sched): fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, c7298b76 4, 07a1bc28 5, **e0593b53 5**.
- **Đối chiếu so với W286 TẠM (52/626, T1-286):**
  - **Run 286 (e0593b53-e11f-4f74-9eeb-79c0fc5fb779) ĐÃ KẾT THÚC, cf-final Z = 5 < 60 — vào sub-60.** Trực tiếp: sched 1797096951 = 17:35:51Z 12/12, started_at_utc 1797096951 = 17:35:51Z, claimed-final 1797103164 = 19:19:24Z, finished 1797103169 = 19:19:29Z, cf 5, status **succeeded**, worker 5c374350-08e6-4133-8be9-875d4f249b06, hist 622a6216-0f80-43a5-b89f-b3f66882af0b, attempt 1, timeout false. Events run 286 (2): dispatched 15258 @17:35:51.032037Z; succeeded 15277 @19:19:29.937434Z. **CA #124 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-286 — khớp từng số (sched/claimed/finished/cf/hist).**
  - Danh sách sống = đúng 52 run của T1-286 trừ 7d25f2d2 14 ở đầu, cộng e0593b53 5 ở cuối. Số học: 626 + 5 = **631** (neo W286 FINAL 53/631); 631 − 14 = **617**, 53 − 1 = **52** (sống sau prune) — KHỚP.
  - Prune: **7d25f2d2 ĐÃ BỊ PRUNE** (COUNT rid8 = 0; 8 hàng cũ nhất nay: fd0e55a1 1796502951 cf 6 succeeded / 7b70952e 1796513751 / e3573788 1796524551 / 73f196fd 1796535351 / 91a1de22 1796546151 / 8ca661ca 1796556951 cf 188 timeout / 3568b51d 1796567751 cf 8 / 661f01ed 1796578551 cf 11). Prune trong (19:20Z, 20:37Z] 12/12 — không khoanh hẹp hơn được. **Cảnh báo mới: prune kế tiếp chạm fd0e55a1 (cf 6); nếu trước lúc parent chốt W287: −1 run / −6 cf (52/(611+Z) nếu Z < 60; 51/611 nếu Z ≥ 60). Caveat snapshot: W286 FINAL 53/631 giữ neo lịch sử, sống nay 52/617.**
  - **Không run trung gian giữa 286 và 287** (sched trong (1797096951, 1797107751] chỉ có run 287).
  - **W287 TẠM = 52/617, CHƯA CHỐT:** run 287 đang chạy. Z < 60 → **53/(617+Z)**; Z ≥ 60 → **52/617** — trừ prune fd0e55a1 (−1/−6) nếu tới; parent chốt lúc đóng. T1 kiểm lại ngay trước .done (§7).
- **Query sub-60 KHÔNG lọc status** (cf = finished − claimed, 0 ≤ cf < 60): 52 hàng (48 succeeded + 2 timeout b02b0c7d/d06e2124 cf 14/13 + 2 failed 3f94e90c cf 9, 8c0d9544 cf 53).
- **Run 287 (d320a4d1-042b-4d83-a700-9cc4ec1bd859, sched 1797107751 = 20:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched, finished NULL, status running, worker_agent_id e835079a-13a2-4e02-ad72-0d79aa250809 (khớp requester id brief T1), hist NULL, attempt 1, timeout false. 1 event: dispatched 15286 @20:35:51.043969Z.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-287 KHÔNG kiểm dist (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-286.
- **Neo 286 đối chiếu (md5 trên đĩa):** 43.119 B / `d559dfbe`; W286 FINAL = 53/631 theo §14.2 (h)-286; (q) T10-286 = 104, (q) parent-286 = 105.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797107707 = 20:35:07Z, boot_id 63cc1f8f-d52a-4889-b51f-37b4a5075ba1 (kiểm trực tiếp `uptime -s` + /proc/stat btime + boot_id ~20:36Z). Boot bắt đầu 44 giây trước sched run 287, sau aggregate 286 mtime 19:20:10Z — tức boot #282 (btime 17:33:51Z theo §14.2-286) đã chết trong (19:20Z, 20:35:07Z]. T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — chỉ ghi số đo, KHÔNG phán chuỗi (T7-287/parent quyết):** run 286 worker cuối 5c374350… / hist 622a6216… (worker gốc lúc T1-286 đọc); run 287 worker e835079a… / hist NULL lúc chạy.
- **(m) — KHÔNG triple mới:** run 287 chỉ dispatched 15286; 0 requeue/reattach. Thuộc T2-287/parent.
- Không run vcut-build-loop mới nào vào sub-60 kể từ lần đọc này ngoài run 287 (còn chạy).

## §5. Kiểm các đính chính (p)-286 liên quan T1

- **(h)-286 W286 FINAL 53/631 — XÁC MINH TRỰC TIẾP run 286, NEO ĐỨNG:** cf-final 5, succeeded, sched/claimed/finished/worker/hist khớp (§3); 626 + 5 = 631. 7d25f2d2 còn nguyên lúc parent chốt, nay đã prune → sống 52/617, không sửa ngược neo. **Không còn nợ.**
- **(h)-286 tripwire đếm #14 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire T1-287 = 0 (§1). Lane ĐÃ ĐÓNG đứng.
- **(q)-286 "7d25f2d2 sắp bị prune" — ĐÃ XẢY RA trong (19:20Z, 20:37Z] 12/12.** Cảnh báo chuyển sang fd0e55a1 (cf 6) cho lúc chốt W287.
- Đính chính (p)-286 khác không thuộc T1 — không kiểm lại (ngoài brief).

## §6. Spawn đợt 287 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 287 = 13 (sid 3244–3256).** Worker run 287 (e835079a-13a2-4e02-ad72-0d79aa250809) COUNT = 13, min 3244, max 3256, created 1797107790 = 20:36:30Z (cả 13 cùng giây). Sau 3226–3238 của đợt 286 có 5 sid trống: 3239 (parent 622a6216…, 19:16:38Z), 3240–3242 (parent 55c2d6ac…, 19:16:49Z), 3243 (parent e033d2dd…, 19:19:35Z), không thuộc đợt 287. T1-287 là một trong 13 spawn (chỉ đếm + min/max).
- Query 1 (run 286 + 287 theo sched): run 286 succeeded cf 5; run 287 d320a4d1 running (started = claimed = sched, finished/hist NULL, worker e835079a).
- Query 2 (sub-60, không lọc status, 0 ≤ cf < 60): 52 hàng, cf 3–53, tổng 617 (python3 cộng tay khớp).
- Query 2b (SUM độc lập): count 52, sum cf 617 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0.
- Query 4 (events run 286 + 287): run 286 2 event, run 287 dispatched 15286 (§3).
- Query 5 (run sched trong (1797096951, 1797107751]): chỉ run 287.
- Query 6 (8 hàng cũ nhất): fd0e55a1 1796502951 → 661f01ed 1796578551 (§3); COUNT rid8 7d25f2d2 = 0.
- Query 7 (spawn): COUNT 13, min 3244, max 3256; sid 3236–3256 xác nhận 5 sid 3239–3243 thuộc parent khác.
- Giờ kiểm bằng python3 datetime UTC từ epoch. Giới hạn: muse.db chỉ SELECT; không audit history cho job_runs; thời điểm prune 7d25f2d2 chỉ khoanh trong (19:20Z, 20:37Z].
- **Gate trước mọi lần ghi:** mọi lần ghi của T1-287 chạy trong cùng lệnh shell với gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` thật sự (bài học đợt 274). Kiểm lúc bắt đầu ~20:36Z: cả 2 marker absent (kiểm thêm 4 marker repo-1/hidden_files cũng absent), round-in-progress.md không tồn tại. KHÔNG PUSH. KHÔNG sửa code/GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS bản này): gate-check `|| exit 1` trước và sau khi ghi trong cùng lệnh; size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 lúc ghi (nếu BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: T1 đọc lại sub-60/run 287/hàng cũ nhất/tripwire/spawn ngay trước paths/.done; nếu số đổi (prune fd0e55a1 hoặc run 287 đã xong), sửa LIMITS trong lệnh gate-check `|| exit 1` riêng rồi mới ghi paths/.done sau sửa cuối (kết quả ở báo cáo cuối).**
- **Lần ghi cuối (paths + .done): SAU lần sửa LIMITS cuối, lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau ghi (kết quả ở báo cáo cuối).**
- **Trạng thái chốt: W286 FINAL 53/631 neo lịch sử (run 286 cf-final 5; 7d25f2d2 còn nguyên lúc parent chốt, đã prune trước ~20:37Z); W287 TẠM 52/617 (run 287 đang chạy lúc nộp) — công thức 53/(617+Z) nếu Z < 60, 52/617 nếu Z ≥ 60, trừ prune fd0e55a1 (−1/−6) nếu xảy ra trước lúc chốt; parent chốt lúc đóng. Backfill lane ĐÃ ĐÓNG, tripwire = 0. Nộp TRƯỚC FREEZE 22:35Z. KHÔNG có F tự báo nếu mọi lần ghi CLEAR như gate-check đã ghi.**
