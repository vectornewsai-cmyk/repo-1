# PHASE9 ROUND 286 — T1 LIMITS (W285 FINAL 53/634 neo lịch sử — run 285 cf-final 5; 4b8f96db ĐÃ BỊ PRUNE, đếm sống 52/626; W286 TẠM 52/626; hàng cũ nhất nay 7d25f2d2)

- Luồng: T1 — xác minh W285 FINAL + sub-60 W286 (bàn giao (q)-285: "T1-286: chốt W286 (W285 FINAL 53/634; 4b8f96db sắp bị prune)").
- Đọc mới: **~17:37–17:38Z 12/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema/table guides đã đọc trước khi query). Đợt 286 mở 17:35:51Z, FREEZE 19:35Z, hạn cứng 20:35Z (theo brief).
- Aggregate đợt 285 lúc T1 đọc: `docs/PHASE9_ROUND285_LIMITS.md` 43.298 B / md5 `e191a4d73572934f3b1ce002b0510caf`, **§14.2-285 ĐÃ CÓ quyết parent** — (h)-285: "Sub-60 W285 FINAL = 53/634 (từ W285 TẠM 52/629 + run 285 cf-final 5 < 60; 8bdc2bf4 đã prune, 4b8f96db còn nguyên)"; (q) parent-285 = 103.
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~17:37Z: `uptime -s` 17:33:51Z, btime 1797096831 = 17:33:51Z, boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860`. Boot này bắt đầu 120 giây TRƯỚC khi đợt mở (sau aggregate 285 mtime 16:17:01Z). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (W285): **W285 FINAL = 53 run / tổng cf 634 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-285 về run 285.** Run 285 (07a1bc28) kết thúc cf-final **Z = 5** (< 60): 52/(629+5) = **53/634**. **Nhưng 4b8f96db (cf 8) nay ĐÃ BỊ PRUNE** (COUNT theo rid8 = 0 lúc đọc ~17:37Z; (h)-285 ghi còn nguyên lúc parent chốt ~16:15–16:17Z, nên prune trong (16:17Z, 17:37Z]) — theo caveat snapshot (tiền lệ 917d0ef6/8bdc2bf4) **neo W285 FINAL GIỮ 53/634, không sửa ngược; đếm sống nay 52/626, không còn tái hiện được 53/634.**
- Kết quả chính (prune): **4b8f96db ĐÃ BỊ PRUNE THẬT** — cảnh báo (q)-285 đã xảy ra. Hàng cũ nhất nay **7d25f2d2** (sched 1796492151 = 17:35:51Z 05/12, cf 14, succeeded — thành viên sub-60). Đúng 1 hàng prune kể từ neo: 53/634 → 52/626 = −1 run / −8 cf, khớp cf 8 của 4b8f96db. **Cảnh báo mới cho lúc parent chốt W286: lần prune kế tiếp chạm 7d25f2d2 (cf 14) — nếu prune trước lúc chốt, W286 giảm thêm 1 run / 14 cf so với công thức dưới (52/(612+Z) nếu Z < 60; 51/612 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W286): **W286 TẠM = 52/626 — CHƯA CHỐT** (run 286 đang chạy, finished NULL). Khi run 286 xong cf-final Z: Z < 60 → **53/(626+Z)**; Z ≥ 60 → **52/626** — trừ prune thêm 7d25f2d2 (−1/−14) nếu xảy ra; parent cộng Z lúc đóng (mẫu (h)-285).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, W284 FINAL 53/646, **W285 FINAL 53/634 (neo lịch sử; đếm sống sau prune 4b8f96db = 52/626)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~17:37Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-286 (đếm #14 theo (q)-285); số 0 của T1-286 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 286 = 13 spawn, sid 3226–3238** (worker run 286 622a6216…, COUNT = 13, min 3226, max 3238, created 1797097025 = 17:37:05Z). Sau sid 3211–3224 của đợt 285 có 1 sid trống giữa hai đợt: sid 3225 (parent e033d2dd…, created 1797092159 = 16:15:59Z) — không thuộc đợt 286.
- **KHÔNG phán CA nào** (CA #123 run 285 parent đã phán (h)-285: KHÔNG TÍNH, NHẠY; CA #124 run 286 thuộc T7-286/parent). Không triple (m) mới đo được (run 286: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §212 thuộc T01-286). **KHÔNG sửa code.** Paths: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-285):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #13 = 0 (phantom GIỮ 3 chỉ xu hướng)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~17:37Z). Đếm xác nhận đóng, KHÔNG phải lần đọc backfill mới: không query trio/phantom. Tripwire > 0 đã phải báo ngay parent — kết quả 0, không FILL mới.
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
| **286 (LẦN NÀY)** | **tripwire T1 xác nhận = 0, không đọc trio** | **4b8f96db đã prune → 52/626 TẠM — CHƯA CHỐT (run 286 đang chạy; hàng cũ nhất nay 7d25f2d2)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~17:37Z 12/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 52 run / tổng cf 626** (SUM query trực tiếp = 52/626; cộng tay python3 trên 52 số hạng = 626). **W286 TẠM = 52/626; W285 FINAL neo lịch sử = 53/634 theo (h)-285** (chênh đúng prune 4b8f96db: −1/−8).
- Danh sách sub-60 đầy đủ (52 run, theo sched): 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, c7298b76 4, **07a1bc28 5**.
- **Đối chiếu so với W285 TẠM (52/629, T1-285):**
  - **Run 285 (07a1bc28-e54b-48e1-b5ef-7bf7aa827e42) ĐÃ KẾT THÚC, cf-final Z = 5 < 60 — vào sub-60.** Trực tiếp: sched 1797086151 = 14:35:51Z 12/12, started_at_utc 1797089834 = 15:37:14Z (sau reboot giữa đợt #100 15:36:29Z — started bị ghi lại lúc re-dispatch), claimed-final 1797092144 = 16:15:44Z, finished 1797092149 = 16:15:49Z, cf 5, status **succeeded**, worker a530d375-d175-4ef8-aeb1-d65ccb905aa5, hist 17e6a12a-9cd8-45a0-a890-63f81bb89bf3, attempt 1, timeout false. Events run 285 (5): dispatched 15234 @14:35:51.028187Z; requeued_after_restart 15244 @15:37:14.557638Z; dispatched 15245 @15:37:14.685752Z; reattached_after_restart 15246 @15:37:14.739831Z; succeeded 15253 @16:15:49.586729Z. **CA #123 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-285 — khớp từng số (sched/claimed/finished/cf/hist).**
  - Danh sách sống = đúng 52 run của T1-285 trừ 4b8f96db 8 ở đầu, cộng 07a1bc28 5 ở cuối. Số học: 629 + 5 = **634** (neo W285 FINAL 53/634); 634 − 8 = **626**, 53 − 1 = **52** (sống sau prune) — KHỚP.
  - Prune: **4b8f96db ĐÃ BỊ PRUNE** (COUNT rid8 = 0; 8 hàng cũ nhất nay: 7d25f2d2 1796492151 cf 14 succeeded / fd0e55a1 1796502951 / 7b70952e 1796513751 / e3573788 1796524551 / 73f196fd 1796535351 / 91a1de22 1796546151 / 8ca661ca 1796556951 cf 188 timeout / 3568b51d 1796567751 cf 8). Prune trong (16:17Z, 17:37Z] 12/12 — không khoanh hẹp hơn được. **Cảnh báo mới: prune kế tiếp chạm 7d25f2d2 (cf 14); nếu trước lúc parent chốt W286: −1 run / −14 cf (52/(612+Z) nếu Z < 60; 51/612 nếu Z ≥ 60). Caveat snapshot: W285 FINAL 53/634 giữ neo lịch sử, sống nay 52/626.**
  - **Không run trung gian giữa 285 và 286** (sched trong (1797086151, 1797096951] chỉ có run 286).
  - **W286 TẠM = 52/626, CHƯA CHỐT:** run 286 đang chạy. Z < 60 → **53/(626+Z)**; Z ≥ 60 → **52/626** — trừ prune 7d25f2d2 (−1/−14) nếu tới; parent chốt lúc đóng. T1 kiểm lại ngay trước .done (§7).
- **Query sub-60 KHÔNG lọc status** (cf = finished − claimed, 0 ≤ cf < 60): 52 hàng (48 succeeded + 2 timeout b02b0c7d/d06e2124 cf 14/13 + 2 failed 3f94e90c cf 9, 8c0d9544 cf 53).
- **Run 286 (e0593b53-e11f-4f74-9eeb-79c0fc5fb779, sched 1797096951 = 17:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched, finished NULL, status running, worker_agent_id 622a6216-0f80-43a5-b89f-b3f66882af0b (khớp requester id brief T1), hist NULL, attempt 1, timeout false. 1 event: dispatched 15258 @17:35:51.032037Z.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-286 KHÔNG kiểm dist (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-285.
- **Neo 285 đối chiếu (md5 trên đĩa):** 43.298 B / `e191a4d7`; W285 FINAL = 53/634 theo §14.2 (h)-285; (q) T10-285 = 102, (q) parent-285 = 103.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797096831 = 17:33:51Z, boot_id 192c7eb0-a3a7-4c87-9c7a-da60deec0860 (kiểm trực tiếp `uptime -s` + /proc/stat btime + boot_id ~17:37Z). Boot bắt đầu 120 giây trước sched run 286, sau aggregate 285 mtime 16:17:01Z — tức boot #281 (btime 15:36:29Z theo §14.2-285) đã chết trong (16:17Z, 17:33:51Z]. T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — chỉ ghi số đo, KHÔNG phán chuỗi (T7-286/parent quyết):** run 285 worker cuối a530d375… / hist 17e6a12a… (worker gốc lúc T1-285 đọc); run 286 worker 622a6216… / hist NULL lúc chạy.
- **(m) — KHÔNG triple mới:** run 286 chỉ dispatched 15258; 0 requeue/reattach. Thuộc T2-286/parent.
- Không run vcut-build-loop mới nào vào sub-60 kể từ lần đọc này ngoài run 286 (còn chạy).

## §5. Kiểm các đính chính (p)-285 liên quan T1

- **(h)-285 W285 FINAL 53/634 — XÁC MINH TRỰC TIẾP run 285, NEO ĐỨNG:** cf-final 5, succeeded, sched/claimed/finished/worker/hist khớp (§3); 629 + 5 = 634. 4b8f96db còn nguyên lúc parent chốt, nay đã prune → sống 52/626, không sửa ngược neo. **Không còn nợ.**
- **(h)-285 tripwire đếm #13 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire T1-286 = 0 (§1). Lane ĐÃ ĐÓNG đứng.
- **(q)-285 "4b8f96db sắp bị prune" — ĐÃ XẢY RA trong (16:17Z, 17:37Z] 12/12.** Cảnh báo chuyển sang 7d25f2d2 (cf 14) cho lúc chốt W286.
- Đính chính (p)-285 khác không thuộc T1 — không kiểm lại (ngoài brief).

## §6. Spawn đợt 286 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 286 = 13 (sid 3226–3238).** Worker run 286 (622a6216-0f80-43a5-b89f-b3f66882af0b) COUNT = 13, min 3226, max 3238, created 1797097025 = 17:37:05Z (cả 13 cùng giây). Sau 3211–3224 của đợt 285 có 1 sid trống: sid 3225 (parent e033d2dd…, created 1797092159 = 16:15:59Z), không thuộc đợt 286. T1-286 là một trong 13 spawn (chỉ đếm + min/max).
- Query 1 (run 285 + 286 theo sched): run 285 succeeded cf 5; run 286 e0593b53 running (started = claimed = sched, finished/hist NULL, worker 622a6216).
- Query 2 (sub-60, không lọc status, 0 ≤ cf < 60): 52 hàng, cf 3–53, tổng 626 (python3 cộng tay khớp).
- Query 2b (SUM độc lập): count 52, sum cf 626 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0.
- Query 4 (events run 285 + 286): run 285 5 event, run 286 dispatched 15258 (§3).
- Query 5 (run sched trong (1797086151, 1797096951]): chỉ run 286.
- Query 6 (8 hàng cũ nhất): 7d25f2d2 1796492151 → 3568b51d 1796567751 (§3); COUNT rid8 4b8f96db = 0.
- Query 7 (spawn): COUNT 13, min 3226, max 3238; sid 3222–3238 xác nhận sid 3225 thuộc parent khác.
- Giờ kiểm bằng python3 datetime UTC từ epoch. Giới hạn: muse.db chỉ SELECT; không audit history cho job_runs; thời điểm prune 4b8f96db chỉ khoanh trong (16:17Z, 17:37Z].
- **Gate trước mọi lần ghi:** mọi lần ghi của T1-286 chạy trong cùng lệnh shell với gate-check 4 marker DECODE/W1 (repo-1/W1-ACTIVE, repo-1/DECODE-MEASURING, hidden_files/W1-ACTIVE, hidden_files/DECODE-MEASURING) nối `|| exit 1` thật sự. Kiểm lúc bắt đầu ~17:37Z: cả 4 marker absent, round-in-progress.md không tồn tại. KHÔNG PUSH. KHÔNG sửa code/GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS bản này): gate-check `|| exit 1` trước và sau khi ghi trong cùng lệnh; size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 lúc ghi (nếu BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: T1 đọc lại sub-60/run 286/hàng cũ nhất/tripwire/spawn ngay trước paths/.done; nếu số đổi (prune 7d25f2d2 hoặc run 286 đã xong), sửa LIMITS trong lệnh gate-check `|| exit 1` riêng rồi mới ghi paths/.done sau sửa cuối (kết quả ở báo cáo cuối).**
- **Lần ghi cuối (paths + .done): SAU lần sửa LIMITS cuối, lệnh gate-check `|| exit 1` riêng; kiểm lại marker ngay sau ghi (kết quả ở báo cáo cuối).**
- **Trạng thái chốt: W285 FINAL 53/634 neo lịch sử (run 285 cf-final 5; 4b8f96db còn nguyên lúc parent chốt, đã prune trước ~17:37Z); W286 TẠM 52/626 (run 286 đang chạy lúc nộp) — công thức 53/(626+Z) nếu Z < 60, 52/626 nếu Z ≥ 60, trừ prune 7d25f2d2 (−1/−14) nếu xảy ra trước lúc chốt; parent chốt lúc đóng. Backfill lane ĐÃ ĐÓNG, tripwire = 0. Nộp TRƯỚC FREEZE 19:35Z. KHÔNG có F tự báo nếu mọi lần ghi CLEAR như gate-check đã ghi.**
