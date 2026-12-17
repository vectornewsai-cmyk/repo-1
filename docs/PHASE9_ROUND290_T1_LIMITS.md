# PHASE9 ROUND 290 — T1 LIMITS (W289 FINAL 53/622 neo lịch sử — run 289 cf-final 8; e3573788 ĐÃ BỊ PRUNE, đếm sống 52/615; W290 TẠM 52/615; hàng cũ nhất nay 73f196fd)

- Luồng: T1 — chốt W290 (bàn giao (q)-289: "T1-290: chốt W290 (W289 FINAL 53/622; e3573788 sắp bị prune)").
- Đọc mới: **~05:37Z 13/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema/table guides đã đọc trước khi query). Đợt 290 mở 05:35:51Z 13/12, FREEZE 07:35Z, hạn cứng 08:35Z (theo brief).
- Aggregate đợt 289 lúc T1 đọc: `docs/PHASE9_ROUND289_LIMITS.md` 50.110 B / md5 `69b609e79cc749b07203574d35a87cc1`, mtime 04:42:05Z, **§14.2-289 ĐÃ CÓ quyết parent** — (h)-289: "Sub-60 W289 FINAL = 53/622 (từ W289 TẠM 52/614 + run 289 cf-final 8 < 60; 7b70952e đã prune, e3573788 còn nguyên)"; (q) parent-289 = 111.
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~05:36Z: `uptime -s` 05:32:39Z, btime 1797139959 = 05:32:39Z, boot_id `8342a40f-2f18-4727-a2e5-d5da3771fc1c`, kernel 7.0.0-56-generic. Boot bắt đầu 192 giây TRƯỚC khi đợt mở (sau aggregate 289 mtime 04:42:05Z). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG (brief ghi khả năng boot #288; #287 f2190a67 đã chết — nếu chết đúng 05:32:39Z thì #287 sống 7.628 s) — thuộc T2/T5/T56/parent.**
- Kết quả chính (W289): **W289 FINAL = 53 run / tổng cf 622 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-289 về run 289.** Run 289 (b8267478) kết thúc cf-final **Z = 8** (< 60): 52/(614+8) = **53/622**. **Nhưng e3573788 (cf 7) nay ĐÃ BỊ PRUNE** (COUNT theo rid8 = 0 lúc đọc ~05:37Z; (h)-289 ghi còn nguyên lúc parent chốt, nên prune trong (lúc parent chốt W289, ~05:37Z]) — theo caveat snapshot (tiền lệ 917d0ef6/8bdc2bf4/4b8f96db/7d25f2d2/fd0e55a1/7b70952e) **neo W289 FINAL GIỮ 53/622, không sửa ngược; đếm sống nay 52/615, không còn tái hiện được 53/622.**
- Kết quả chính (prune): **e3573788 ĐÃ BỊ PRUNE THẬT** — cảnh báo (q)-289 đã xảy ra. Hàng cũ nhất nay **73f196fd** (sched 1796535351 = 05:35:51Z 06/12, cf 5, succeeded — thành viên sub-60). Đúng 1 hàng prune kể từ neo: 53/622 → 52/615 = −1 run / −7 cf, khớp cf 7 của e3573788. **Cảnh báo mới cho lúc parent chốt W290: lần prune kế tiếp chạm 73f196fd (cf 5) — nếu prune trước lúc chốt, W290 giảm thêm 1 run / 5 cf so với công thức dưới (52/(610+Z) nếu Z < 60; 51/610 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W290): **W290 TẠM = 52/615 — CHƯA CHỐT** (run 290 đang chạy, finished NULL). Khi run 290 xong cf-final Z: Z < 60 → **53/(615+Z)**; Z ≥ 60 → **52/615** — trừ prune thêm 73f196fd (−1/−5) nếu xảy ra; parent cộng Z lúc đóng (mẫu (h)-289).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, W284 FINAL 53/646, W285 FINAL 53/634, W286 FINAL 53/631, W287 FINAL 53/622, W288 FINAL 53/623, **W289 FINAL 53/622 (neo lịch sử; đếm sống sau prune e3573788 = 52/615)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~05:37Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-290 (đếm #18 theo (q)-289); số 0 của T1-290 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 290 = 13 spawn, sid 3289–3301** (worker run 290 6b308ff3…, COUNT = 13, min 3289, max 3301, created 1797140187 = 05:36:27Z, cả 13 cùng giây). Sau sid 3274–3286 của đợt 289 có 2 sid trống giữa hai đợt: 3287 (parent b3d917a9…, created 1797136556 = 04:35:56Z), 3288 (parent e033d2dd…, created 1797136868 = 04:41:08Z) — không thuộc đợt 290.
- **KHÔNG phán CA nào** (CA #127 run 289 parent đã phán (h)-289: KHÔNG TÍNH, NHẠY; CA #128 run 290 thuộc T7-290/parent). Không triple (m) mới đo được (run 290: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §216 thuộc T01-290). **KHÔNG sửa code.** Paths: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-289):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #17 = 0 (phantom GIỮ 3 chỉ xu hướng)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~05:37Z). Đếm xác nhận đóng, KHÔNG phải lần đọc backfill mới: không query trio/phantom. Tripwire > 0 đã phải báo ngay parent — kết quả 0, không FILL mới.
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
| 289 | tripwire đếm #17 = 0 | 52/614 TẠM (7b70952e prune) → FINAL 53/622 (run 289 cf-final 8; e3573788 còn nguyên lúc chốt) |
| **290 (LẦN NÀY)** | **tripwire T1 xác nhận = 0, không đọc trio** | **e3573788 đã prune → 52/615 TẠM — CHƯA CHỐT (run 290 đang chạy; hàng cũ nhất nay 73f196fd)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~05:37Z 13/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 52 run / tổng cf 615** (SUM query trực tiếp = 52/615; cộng tay python3 trên 52 số hạng = 615). **W290 TẠM = 52/615; W289 FINAL neo lịch sử = 53/622 theo (h)-289** (chênh đúng prune e3573788: −1/−7).
- Danh sách sub-60 đầy đủ (52 run, theo sched): 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, c7298b76 4, 07a1bc28 5, e0593b53 5, d320a4d1 5, 2537804f 7, **b8267478 8**.
- **Đối chiếu so với W289 TẠM (52/614, T1-289):**
  - **Run 289 (b8267478-4b63-4273-b3eb-d04909436c5a) ĐÃ KẾT THÚC, cf-final Z = 8 < 60 — vào sub-60.** Trực tiếp: sched 1797129351 = 02:35:51Z 13/12, started_at_utc 1797132375 = 03:26:15Z (ghi lại sau requeue/reattach qua reboot giữa đợt), claimed-final 1797136853 = 04:40:53Z, finished 1797136861 = 04:41:01Z, cf 8, status **succeeded**, worker ac715be2-9dde-460e-873c-520638524d62, hist b3d917a9-854b-465e-83d2-5b5ba86af046, attempt 1, timeout false. Events run 289 (5): dispatched 15337 @02:35:51.087976Z; requeued_after_restart 15353 @03:26:15.883434Z; dispatched 15354 @03:26:15.955837Z; reattached_after_restart 15355 @03:26:16.001081Z; succeeded 15377 @04:41:01.343983Z. **CA #127 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-289 — khớp từng số (sched/claimed/finished/cf/hist).**
  - Danh sách sống = đúng 52 run của T1-289 trừ e3573788 7 ở đầu, cộng b8267478 8 ở cuối. Số học: 614 + 8 = **622** (neo W289 FINAL 53/622); 622 − 7 = **615**, 53 − 1 = **52** (sống sau prune) — KHỚP.
  - Prune: **e3573788 ĐÃ BỊ PRUNE** (COUNT rid8 = 0; 8 hàng cũ nhất nay: 73f196fd 1796535351 cf 5 succeeded / 91a1de22 1796546151 / 8ca661ca 1796556951 cf 188 timeout / 3568b51d 1796567751 cf 8 / 661f01ed 1796578551 cf 11 / 01f9f23f 1796589351 / d93170b1 1796600151 / fa6949e4 1796610951). Prune trong (lúc parent chốt W289, ~05:37Z] 13/12 — không khoanh hẹp hơn được. **Cảnh báo mới: prune kế tiếp chạm 73f196fd (cf 5); nếu trước lúc parent chốt W290: −1 run / −5 cf (52/(610+Z) nếu Z < 60; 51/610 nếu Z ≥ 60). Caveat snapshot: W289 FINAL 53/622 giữ neo lịch sử, sống nay 52/615.**
  - **Không run trung gian giữa 289 và 290** (sched trong (1797129351, 1797140151] chỉ có run 290).
  - **W290 TẠM = 52/615, CHƯA CHỐT:** run 290 đang chạy. Z < 60 → **53/(615+Z)**; Z ≥ 60 → **52/615** — trừ prune 73f196fd (−1/−5) nếu tới; parent chốt lúc đóng. T1 kiểm lại ngay trước .done (§7).
- **Query sub-60 KHÔNG lọc status** (cf = finished − claimed, 0 ≤ cf < 60): 52 hàng (48 succeeded + 2 timeout b02b0c7d/d06e2124 cf 14/13 + 2 failed 3f94e90c cf 9, 8c0d9544 cf 53).
- **Run 290 (82753cbd-65c5-461c-8391-df462bd31db0, sched 1797140151 = 05:35:51Z) ĐANG CHẠY lúc nộp:** started = sched 05:35:51Z, claimed 1797140151 = 05:35:51Z, finished NULL, status running, worker_agent_id 6b308ff3-71aa-4cd3-8978-a0e60c056524 (khớp requester id brief T1), hist NULL, attempt 1, timeout false. 1 event: dispatched 15385 @05:35:51.039002Z.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-290 KHÔNG kiểm dist (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-289.
- **Neo 289 đối chiếu (md5 trên đĩa):** 50.110 B / `69b609e7`; W289 FINAL = 53/622 theo §14.2 (h)-289; (q) T10-289 = 110, (q) parent-289 = 111.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797139959 = 05:32:39Z, boot_id 8342a40f-2f18-4727-a2e5-d5da3771fc1c (kiểm trực tiếp `uptime -s` + /proc/stat btime + boot_id ~05:36Z). Boot bắt đầu 192 giây trước sched run 290, sau aggregate 289 mtime 04:42:05Z — tức boot #287 (btime 03:25:31Z theo §14.2-289) đã chết trong (04:42:05Z, 05:32:39Z]; nếu chết đúng 05:32:39Z thì #287 sống 7.628 s. T1 không đánh số/phán reboot này (brief: khả năng boot #288); thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — chỉ ghi số đo, KHÔNG phán chuỗi (T7-290/parent quyết):** run 289 worker cuối ac715be2… / hist b3d917a9… (worker gốc lúc T1-289 đọc); run 290 worker 6b308ff3… / hist NULL lúc chạy.
- **(m) — KHÔNG triple mới:** run 290 chỉ dispatched 15385; 0 requeue/reattach. Thuộc T2-290/parent.
- Không run vcut-build-loop mới nào vào sub-60 kể từ lần đọc này ngoài run 290 (còn chạy).

## §5. Kiểm các đính chính (p)-289 liên quan T1

- **(h)-289 W289 FINAL 53/622 — XÁC MINH TRỰC TIẾP run 289, NEO ĐỨNG:** cf-final 8, succeeded, sched/claimed/finished/worker/hist khớp (§3); 614 + 8 = 622. e3573788 còn nguyên lúc parent chốt, nay đã prune → sống 52/615, không sửa ngược neo. **Không còn nợ.**
- **(h)-289 tripwire đếm #17 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire T1-290 = 0 (§1). Lane ĐÃ ĐÓNG đứng.
- **(q)-289 "e3573788 sắp bị prune" — ĐÃ XẢY RA trong (lúc parent chốt W289, ~05:37Z] 13/12.** Cảnh báo chuyển sang 73f196fd (cf 5) cho lúc chốt W290.
- **(p)(9)-289 gate chỉ kiểm /tmp là lỗ hổng — T1-290 ĐÃ VÁ:** mọi lần ghi gate-check `|| exit 1` kiểm 10 đường marker (superset của gate289 6 marker + /tmp 2 + repo-1/DECODE-MEASURING + round290-t4/DECODE-MEASURING) trong cùng lệnh (§6).
- Đính chính (p)-289 khác không thuộc T1 — không kiểm lại (ngoài brief).

## §6. Spawn đợt 290 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 290 = 13 (sid 3289–3301).** Worker run 290 (6b308ff3-71aa-4cd3-8978-a0e60c056524) COUNT = 13, min 3289, max 3301, created 1797140187 = 05:36:27Z (cả 13 cùng giây). Sau 3274–3286 của đợt 289 có 2 sid trống: 3287 (parent b3d917a9…, 04:35:56Z), 3288 (parent e033d2dd…, 04:41:08Z), không thuộc đợt 290. T1-290 là một trong 13 spawn (chỉ đếm + min/max).
- Query 1 (run 289 + 290 theo sched): run 289 succeeded cf 8; run 290 82753cbd running (started = sched, claimed = sched, finished/hist NULL, worker 6b308ff3).
- Query 2 (sub-60, không lọc status, 0 ≤ cf < 60): 52 hàng, cf 3–53, tổng 615 (python3 cộng tay khớp).
- Query 2b (SUM độc lập): count 52, sum cf 615 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0.
- Query 4 (events run 289 + 290): run 289 5 event, run 290 dispatched 15385 (§3).
- Query 5 (run sched trong (1797129351, 1797140151]): chỉ run 290.
- Query 6 (8 hàng cũ nhất): 73f196fd 1796535351 → fa6949e4 1796610951 (§3); COUNT rid8 e3573788 = 0.
- Query 7 (spawn): COUNT 13, min 3289, max 3301; sid 3287–3301 xác nhận 2 sid 3287–3288 thuộc parent khác.
- Giờ kiểm bằng python3 datetime UTC từ epoch. Giới hạn: muse.db chỉ SELECT; không audit history cho job_runs; thời điểm prune e3573788 chỉ khoanh trong (lúc parent chốt W289, ~05:37Z].
- **Gate trước mọi lần ghi:** mọi lần ghi của T1-290 chạy trong cùng lệnh shell với gate-check kiểm **10 đường marker** DECODE/W1 (`/tmp/W1-ACTIVE`, `/tmp/DECODE-MEASURING`, `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`, `hidden_files/round290-t4/W1-ACTIVE`, `hidden_files/round290-t4/DECODE-MEASURING`, `repo-1/W1-ACTIVE`, `repo-1/DECODE-MEASURING`, `repo-1/hidden_files/W1-ACTIVE`, `repo-1/hidden_files/DECODE-MEASURING`) với `|| exit 1` thật sự (bài học đợt 274 + 289 (p)(9): gate chỉ /tmp gây 2 vi phạm W1). Kiểm lúc bắt đầu ~05:37Z: cả 10 marker absent, round-in-progress.md không tồn tại. KHÔNG PUSH. KHÔNG sửa code/GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS bản này): gate-check 10 marker `|| exit 1` trước và sau khi ghi trong cùng lệnh; size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 lúc ghi (nếu BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: T1 đọc lại sub-60/run 290/hàng cũ nhất/tripwire/spawn ngay trước paths/.done; nếu số đổi (prune 73f196fd hoặc run 290 đã xong), sửa LIMITS trong lệnh gate-check `|| exit 1` riêng rồi mới ghi paths/.done sau sửa cuối (kết quả ở báo cáo cuối).**
- **Lần ghi cuối (paths + .done): SAU lần sửa LIMITS cuối, lệnh gate-check 10 marker `|| exit 1` riêng; kiểm lại marker ngay sau ghi (kết quả ở báo cáo cuối).**
- **Trạng thái chốt: W289 FINAL 53/622 neo lịch sử (run 289 cf-final 8; e3573788 còn nguyên lúc parent chốt, đã prune trước ~05:37Z); W290 TẠM 52/615 (run 290 đang chạy lúc nộp) — công thức 53/(615+Z) nếu Z < 60, 52/615 nếu Z ≥ 60, trừ prune 73f196fd (−1/−5) nếu xảy ra trước lúc chốt; parent chốt lúc đóng. Backfill lane ĐÃ ĐÓNG, tripwire = 0. Nộp TRƯỚC FREEZE 07:35Z. KHÔNG có F tự báo nếu mọi lần ghi CLEAR như gate-check đã ghi.**
