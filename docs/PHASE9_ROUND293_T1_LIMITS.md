# PHASE9 ROUND 293 — T1 LIMITS (W292 FINAL 53/620 neo lịch sử — run 292 cf-final 4; 3568b51d + 8ca661ca CHƯA bị prune, đếm sống vẫn 53/620; W293 TẠM 53/620; hàng cũ nhất vẫn 8ca661ca)

- Luồng: T1 — chốt W293 (bàn giao §14.2(q)-292: "T1-293: chốt W293 (W292 FINAL 53/620; 3568b51d sắp bị prune)").
- Đọc mới: **~14:36–14:37Z 13/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema/table/querying guides đã đọc trước khi query). Đợt 293 mở 14:35:51Z 13/12, FREEZE 16:35Z, hạn cứng 17:35Z (theo brief).
- Aggregate đợt 292 lúc T1 đọc: `docs/PHASE9_ROUND292_LIMITS.md` 50.558 B / md5 `9741763a819aa5b65d47adfb68c7c81c`, mtime 13:21:47Z, **§14.2-292 ĐÃ CÓ quyết parent** — (h)-292: "Sub-60 W292 FINAL = 53/620 (từ W292 TẠM 52/616 + run 292 cf-final 4 < 60; 3568b51d + 8ca661ca chưa prune)"; (q) parent-292 = 117.
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~14:36Z: `uptime -s` 14:35:08Z, btime 1797172508 = 14:35:08Z, boot_id `002c376c-8ae0-4905-9939-3da91723111d`, kernel 7.0.0-56-generic. Boot bắt đầu 43 giây TRƯỚC khi đợt mở (sau aggregate 292 mtime 13:21:47Z). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG (khả năng boot #293; #292 33648f3b btime 11:33:42Z theo §14.2(b)-292 đã chết — nếu chết đúng 14:35:08Z thì #292 sống 10.886 s) — thuộc T2/T5/T56/parent.**
- Kết quả chính (W292): **W292 FINAL = 53 run / tổng cf 620 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-292 về run 292, VÀ đếm sống lúc đọc vẫn tái hiện nguyên vẹn 53/620** (SUM trực tiếp + cộng tay python3 khớp). Run 292 (f8806ca7) kết thúc cf-final **Z = 4** (< 60): 52/(616+4) = **53/620**.
- Kết quả chính (prune): **3568b51d (cf 8) CHƯA BỊ PRUNE** — cảnh báo (q)-292 chưa xảy ra lúc đọc ~14:36Z; **8ca661ca (cf 188, ngoài sub-60) cũng CHƯA prune và vẫn là hàng cũ nhất**. 0 hàng sub-60 prune kể từ neo W292 FINAL. **Cảnh báo giữ nguyên cho lúc parent chốt W293: prune kế tiếp chạm 8ca661ca (cf 188, ngoài sub-60 — không đổi số); prune sub-60 kế tiếp chạm 3568b51d (cf 8) — nếu trước lúc chốt, W293 giảm thêm 1 run / 8 cf so với công thức dưới (53/(612+Z) nếu Z < 60; 52/612 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W293): **W293 TẠM = 53/620 — CHƯA CHỐT** (run 293 đang chạy, finished NULL). Khi run 293 xong cf-final Z: Z < 60 → **54/(620+Z)**; Z ≥ 60 → **53/620** — trừ prune thêm 3568b51d (−1/−8) nếu xảy ra trước lúc chốt (prune 8ca661ca ngoài sub-60 không đổi số); parent cộng Z lúc đóng (mẫu (h)-292).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, W284 FINAL 53/646, W285 FINAL 53/634, W286 FINAL 53/631, W287 FINAL 53/622, W288 FINAL 53/623, W289 FINAL 53/622, W290 FINAL 53/619, W291 FINAL 52/616, **W292 FINAL 53/620 (neo lịch sử; đếm sống = neo, 0 prune kể từ neo)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~14:36Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-293 (đếm #21 theo (q)-292); số 0 của T1-293 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 293 = 13 spawn, sid 3334–3346** (worker run 293 e9b00ea1…, COUNT = 13, min 3334, max 3346, created đều 1797172599 = 14:36:39Z). Sau sid 3319–3331 của đợt 292 có 2 sid giữa hai đợt: 3332 (parent 4a54b41c…, created 1797167818 = 13:16:58Z), 3333 (parent e033d2dd…, created 1797168020 = 13:20:20Z) — không thuộc đợt 293.
- **KHÔNG phán CA nào** (CA #130 run 292 parent đã phán (h)-292: KHÔNG TÍNH, NHẠY; CA #131 run 293 thuộc T7-293/parent). Không triple (m) mới đo được (run 293: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §219 thuộc T01-293). **KHÔNG sửa code.** Paths: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-292):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #20 = 0 (phantom GIỮ 3 chỉ xu hướng)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~14:36Z). Đếm xác nhận đóng, KHÔNG phải lần đọc backfill mới: không query trio/phantom. Tripwire > 0 đã phải báo ngay parent — kết quả 0, không FILL mới.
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
| 290 | tripwire đếm #18 = 0 | 52/615 TẠM (e3573788 prune) → FINAL 53/619 (run 290 cf-final 4; 73f196fd còn nguyên lúc chốt) |
| 291 | tripwire đếm #19 = 0 | 51/610 TẠM (73f196fd + 91a1de22 prune) → FINAL 52/616 (run 291 cf-final 6; 3568b51d còn nguyên lúc chốt) |
| 292 | tripwire đếm #20 = 0 | 52/616 TẠM (3568b51d + 8ca661ca chưa prune) → FINAL 53/620 (run 292 cf-final 4; 3568b51d + 8ca661ca còn nguyên lúc chốt) |
| **293 (LẦN NÀY)** | **tripwire T1 xác nhận = 0, không đọc trio** | **3568b51d + 8ca661ca CHƯA prune → 53/620 TẠM — CHƯA CHỐT (run 293 đang chạy; hàng cũ nhất vẫn 8ca661ca ngoài sub-60)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~14:36Z 13/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 53 run / tổng cf 620** (SUM trực tiếp + cộng tay python3 khớp). **W293 TẠM = 53/620; W292 FINAL neo lịch sử = 53/620 theo (h)-292** (chênh 0 — 0 prune kể từ neo, neo tái hiện nguyên vẹn).
- Danh sách sub-60 đầy đủ (53 run, theo sched): 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, c7298b76 4, 07a1bc28 5, e0593b53 5, d320a4d1 5, 2537804f 7, b8267478 8, 82753cbd 4, 15156ec9 6, **f8806ca7 4**.
- **Đối chiếu so với W292 TẠM (52/616, T1-292):**
  - **Run 292 (f8806ca7-3ba4-4961-a157-99be1a43f2d1) ĐÃ KẾT THÚC, cf-final Z = 4 < 60 — vào sub-60.** Trực tiếp: sched 1797161751 = 11:35:51Z 13/12, started_at_utc 1797161751 = 11:35:51Z, claimed-final 1797168007 = 13:20:07Z, finished 1797168011 = 13:20:11Z, cf 4, status **succeeded**, worker b1c63796-bbc4-46a7-a222-36c39d9289ae, hist 4a54b41c-9adf-4b3d-ab46-7ac06a1e187f, attempt 1, timeout false. Events run 292 (2): dispatched 15440 @11:35:51.054091Z; succeeded 15458 @13:20:11.616521Z. **CA #130 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-292 — khớp từng số (sched/claimed/finished/cf/hist).**
  - Danh sách sống = đúng 52 run của T1-292 cộng f8806ca7 4 ở cuối, 0 hàng nào rời danh sách. Số học: 616 + 4 = **620**, 52 + 1 = **53** (neo W292 FINAL 53/620 = sống lúc đọc) — KHỚP.
  - Prune: **3568b51d CHƯA BỊ PRUNE** (còn nguyên trong danh sách sub-60 + hàng cũ nhất thứ hai; cảnh báo (q)-292 chưa xảy ra) **và 8ca661ca CHƯA prune**. 12 hàng cũ nhất: 8ca661ca 1796556951 cf 188 timeout / 3568b51d 1796567751 cf 8 / 661f01ed 1796578551 cf 11 / 01f9f23f 1796589351 cf 4 / d93170b1 1796600151 cf 7 / fa6949e4 1796610951 cf 7 / be881850 1796621751 cf 6 / 22eb6192 1796632551 cf 65 / 3e98bcf4 1796643351 cf 76 / 141d2dde 1796654151 cf 10 / 572f86ef 1796664951 cf 12 / 5d8d1aaa 1796675751 cf 12. **Cảnh báo giữ nguyên: prune kế tiếp chạm 8ca661ca (cf 188, ngoài sub-60, không đổi số); prune sub-60 kế tiếp chạm 3568b51d (cf 8); nếu trước lúc parent chốt W293: −1 run / −8 cf (53/(612+Z) nếu Z < 60; 52/612 nếu Z ≥ 60). Caveat snapshot: W292 FINAL 53/620 giữ neo lịch sử dù prune sau này.**
  - **Không run trung gian giữa 292 và 293** (sched trong (1797161751, 1797172551] chỉ có run 293).
  - **W293 TẠM = 53/620, CHƯA CHỐT:** run 293 đang chạy. Z < 60 → **54/(620+Z)**; Z ≥ 60 → **53/620** — trừ prune 3568b51d (−1/−8) nếu tới trước lúc chốt; parent chốt lúc đóng. T1 kiểm lại ngay trước .done (§7).
- **Query sub-60 KHÔNG lọc status** (cf = finished − claimed, 0 ≤ cf < 60): 53 hàng (49 succeeded + 2 timeout b02b0c7d/d06e2124 cf 14/13 + 2 failed 3f94e90c cf 9, 8c0d9544 cf 53).
- **Run 293 (6ba26380-3ba1-4330-978a-1c15785a5207, sched 1797172551 = 14:35:51Z) ĐANG CHẠY lúc nộp:** started = sched 14:35:51Z, claimed 1797172552 = 14:35:52Z, finished NULL, status running, worker_agent_id e9b00ea1-ed4f-432c-9b68-a7aa3b1e9e81 (khớp requester id brief T1), hist NULL, attempt 1, timeout false. 1 event: dispatched 15466 @14:35:51.061164Z.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-293 KHÔNG kiểm dist (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-292.
- **Neo 292 đối chiếu (md5 trên đĩa):** 50.558 B / `9741763a`; W292 FINAL = 53/620 theo §14.2 (h)-292; (q) T10-292 = 116, (q) parent-292 = 117.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797172508 = 14:35:08Z, boot_id 002c376c-8ae0-4905-9939-3da91723111d (kiểm trực tiếp `uptime -s` + /proc/stat btime + boot_id ~14:36Z). Boot bắt đầu 43 giây trước sched run 293, sau aggregate 292 mtime 13:21:47Z — tức boot #292 (btime 11:33:42Z theo §14.2(b)-292) đã chết trong (13:21:47Z, 14:35:08Z]; nếu chết đúng 14:35:08Z thì #292 sống 10.886 s. T1 không đánh số/phán reboot này (khả năng boot #293); thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — chỉ ghi số đo, KHÔNG phán chuỗi (T7-293/parent quyết):** run 292 worker cuối b1c63796… / hist 4a54b41c… (worker gốc lúc T1-292 đọc); run 293 worker e9b00ea1… / hist NULL lúc chạy.
- **(m) — KHÔNG triple mới:** run 293 chỉ dispatched 15466; 0 requeue/reattach. Thuộc T2-293/parent.
- Không run vcut-build-loop mới nào vào sub-60 kể từ lần đọc này ngoài run 293 (còn chạy).

## §5. Kiểm các đính chính (p)-292 liên quan T1

- **(h)-292/(p)(14)-292 W292 FINAL 53/620 — XÁC MINH TRỰC TIẾP run 292, NEO ĐỨNG VÀ TÁI HIỆN SỐNG:** cf-final 4, succeeded, sched/claimed/finished/worker/hist khớp (§3); 616 + 4 = 620; 3568b51d + 8ca661ca còn nguyên cả lúc parent chốt lẫn lúc T1-293 đọc → sống 53/620. **Không còn nợ.**
- **(h)-292 tripwire đếm #20 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire T1-293 = 0 (§1). Lane ĐÃ ĐÓNG đứng.
- **(q)-292 "3568b51d sắp bị prune" — CHƯA XẢY RA tính tới ~14:36Z 13/12** (3568b51d + 8ca661ca đều còn nguyên). Cảnh báo giữ nguyên cho lúc chốt W293 (§3).
- **(p)(12)-292 gate mọi đường marker — T1-293 GIỮ:** mọi lần ghi gate-check `|| exit 1` kiểm 10 đường marker (repo-1/, hidden_files/, /tmp/, repo-1/hidden_files/, round293-t4/ — mỗi nơi W1-ACTIVE + DECODE-MEASURING) trong cùng lệnh (§6).
- Đính chính (p)-292 khác không thuộc T1 — không kiểm lại (ngoài brief).

## §6. Spawn đợt 293 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 293 = 13 (sid 3334–3346).** Worker run 293 (e9b00ea1-ed4f-432c-9b68-a7aa3b1e9e81) COUNT = 13, min 3334, max 3346, created đều 1797172599 = 14:36:39Z. Sau 3319–3331 của đợt 292 có 2 sid giữa hai đợt: 3332 (parent 4a54b41c…, 13:16:58Z), 3333 (parent e033d2dd…, 13:20:20Z), không thuộc đợt 293. T1-293 là một trong 13 spawn (chỉ đếm + min/max).
- Query 1 (run 292 + 293 theo sched): run 292 succeeded cf 4; run 293 6ba26380 running (started = sched, claimed = sched+1, finished/hist NULL, worker e9b00ea1).
- Query 2 (sub-60, không lọc status, 0 ≤ cf < 60): 53 hàng, cf 3–53, tổng 620 (python3 cộng tay khớp).
- Query 2b (SUM độc lập): count 53, sum cf 620 — khớp Query 2.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0.
- Query 4 (events run 292 + 293): run 292 dispatched 15440 + succeeded 15458, run 293 dispatched 15466 (§3).
- Query 5 (run sched trong (1797161751, 1797172551]): chỉ run 293.
- Query 6 (12 hàng cũ nhất): 8ca661ca 1796556951 → 5d8d1aaa 1796675751; 3568b51d còn nguyên ở vị trí thứ hai (§3).
- Query 7 (spawn): COUNT 13, min 3334, max 3346; sid 3330–3346 xác nhận 2 sid 3332–3333 thuộc parent khác.
- Giờ kiểm bằng python3 datetime UTC từ epoch. Giới hạn: muse.db chỉ SELECT; không audit history cho job_runs; prune sau lúc đọc không thấy được — kiểm lại ngay trước .done (§7).
- **Gate trước mọi lần ghi:** mọi lần ghi của T1-293 chạy trong cùng lệnh shell với gate-check kiểm **10 đường marker** DECODE/W1 (`/tmp/W1-ACTIVE`, `/tmp/DECODE-MEASURING`, `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`, `hidden_files/round293-t4/W1-ACTIVE`, `hidden_files/round293-t4/DECODE-MEASURING`, `repo-1/W1-ACTIVE`, `repo-1/DECODE-MEASURING`, `repo-1/hidden_files/W1-ACTIVE`, `repo-1/hidden_files/DECODE-MEASURING`) với `|| exit 1` thật sự (bài học đợt 274 + 289 (p)(9)). Kiểm lúc bắt đầu ~14:36Z: cả 10 marker absent, round-in-progress.md không tồn tại. KHÔNG PUSH. KHÔNG sửa code/GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS bản này): gate-check 10 marker `|| exit 1` trước khi ghi trong cùng lệnh; size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 lúc ghi (nếu BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: xem báo cáo cuối của T1 (sub-60/run 293/hàng cũ nhất/tripwire/spawn kiểm lại; nếu số đổi LIMITS sẽ sửa trong lệnh gate-check `|| exit 1` riêng trước paths/.done).**
- **Lần ghi cuối (paths + .done): SAU lần sửa LIMITS cuối, lệnh gate-check 10 marker `|| exit 1` riêng; kiểm lại marker ngay sau ghi (kết quả ở báo cáo cuối).**
- **Trạng thái chốt: W292 FINAL 53/620 neo lịch sử (run 292 cf-final 4; 3568b51d + 8ca661ca chưa prune, sống = neo); W293 TẠM 53/620 (run 293 đang chạy lúc nộp) — công thức 54/(620+Z) nếu Z < 60, 53/620 nếu Z ≥ 60, trừ prune 3568b51d (−1/−8) nếu xảy ra trước lúc chốt; parent chốt lúc đóng. Backfill lane ĐÃ ĐÓNG, tripwire = 0. Nộp TRƯỚC FREEZE 16:35Z. KHÔNG có F tự báo nếu mọi lần ghi CLEAR như gate-check đã ghi.**
