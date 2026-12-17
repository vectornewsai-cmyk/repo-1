# PHASE9 ROUND 291 — T1 LIMITS (W290 FINAL 53/619 neo lịch sử — run 290 cf-final 4; 73f196fd + 91a1de22 ĐÃ BỊ PRUNE, đếm sống 51/610; W291 TẠM 51/610; hàng cũ nhất nay 8ca661ca)

- Luồng: T1 — chốt W291 (bàn giao (q)-290: "T1-291: chốt W291 (W290 FINAL 53/619; 73f196fd sắp bị prune)").
- Đọc mới: **~08:37Z 13/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema/table guides đã đọc trước khi query). Đợt 291 mở 08:35:51Z 13/12, FREEZE 10:35Z, hạn cứng 11:35Z (theo brief).
- Aggregate đợt 290 lúc T1 đọc: `docs/PHASE9_ROUND290_LIMITS.md` 51.561 B / md5 `cf596f6783d2975a9ef4ee2e909aa0f5`, mtime 07:28:46Z, **§14.2-290 ĐÃ CÓ quyết parent** — (h)-290: "Sub-60 W290 FINAL = 53/619 (từ W290 TẠM 52/615 + run 290 cf-final 4 < 60; e3573788 đã prune, 73f196fd còn nguyên)"; (q) parent-290 = 113.
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~08:37Z: `uptime -s` 08:35:06Z, btime 1797150906 = 08:35:06Z, boot_id `0fb50db0-77ee-47e0-ba54-75d1565067ac`, kernel 7.0.0-56-generic. Boot bắt đầu 45 giây TRƯỚC khi đợt mở (sau aggregate 290 mtime 07:28:46Z). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG (khả năng boot #290; #289 60392758 đã chết — nếu chết đúng 08:35:06Z thì #289 sống 5.034 s) — thuộc T2/T5/T56/parent.**
- Kết quả chính (W290): **W290 FINAL = 53 run / tổng cf 619 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-290 về run 290.** Run 290 (82753cbd) kết thúc cf-final **Z = 4** (< 60): 52/(615+4) = **53/619**. **Nhưng 73f196fd (cf 5) nay ĐÃ BỊ PRUNE** (COUNT theo rid8 = 0 lúc đọc ~08:37Z; (h)-290 ghi còn nguyên lúc parent chốt, nên prune trong (lúc parent chốt W290, ~08:37Z]) — theo caveat snapshot (tiền lệ 917d0ef6/8bdc2bf4/4b8f96db/7d25f2d2/fd0e55a1/7b70952e/e3573788) **neo W290 FINAL GIỮ 53/619, không sửa ngược; đếm sống lúc đọc đầu 52/614, kiểm cuối ~08:38Z còn 51/610 (91a1de22 prune tiếp, xem dưới), không còn tái hiện được 53/619.**
- Kết quả chính (prune): **73f196fd ĐÃ BỊ PRUNE THẬT** — cảnh báo (q)-290 đã xảy ra; **91a1de22 (cf 4) CŨNG ĐÃ BỊ PRUNE giữa lần đọc đầu ~08:37Z và kiểm cuối ~08:38Z** (COUNT rid8 = 0 ở kiểm cuối; còn nguyên ở lần đọc đầu). Hàng cũ nhất nay **8ca661ca** (sched 1796556951 = 11:35:51Z 06/12, cf 188, timeout — KHÔNG thuộc sub-60). Đúng 2 hàng sub-60 prune kể từ neo: 53/619 → 52/614 (−1/−5, cf 73f196fd) → **51/610** (−1/−4, cf 91a1de22). **Cảnh báo mới cho lúc parent chốt W291: prune kế tiếp chạm 8ca661ca (cf 188, ngoài sub-60 — không đổi số); prune sub-60 kế tiếp chạm 3568b51d (cf 8) — nếu trước lúc chốt, W291 giảm thêm 1 run / 8 cf so với công thức dưới (51/(602+Z) nếu Z < 60; 50/602 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W291): **W291 TẠM = 51/610 — CHƯA CHỐT** (kiểm cuối ~08:38Z; run 291 đang chạy, finished NULL). Khi run 291 xong cf-final Z: Z < 60 → **52/(610+Z)**; Z ≥ 60 → **51/610** — trừ prune thêm 3568b51d (−1/−8) nếu xảy ra trước lúc chốt (prune 8ca661ca ngoài sub-60 không đổi số); parent cộng Z lúc đóng (mẫu (h)-290).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, W284 FINAL 53/646, W285 FINAL 53/634, W286 FINAL 53/631, W287 FINAL 53/622, W288 FINAL 53/623, W289 FINAL 53/622, **W290 FINAL 53/619 (neo lịch sử; đếm sống sau 2 prune 73f196fd+91a1de22 = 51/610)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~08:37Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-291 (đếm #19 theo (q)-290); số 0 của T1-291 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 291 = 13 spawn, sid 3304–3316** (worker run 291 15c750e7…, COUNT = 13, min 3304, max 3316, created 1797150990 = 08:36:30Z, cả 13 cùng giây). Sau sid 3289–3301 của đợt 290 có 2 sid trống giữa hai đợt: 3302 (parent 6b308ff3…, created 1797146589 = 07:23:09Z), 3303 (parent e033d2dd…, created 1797146862 = 07:27:42Z) — không thuộc đợt 291.
- **KHÔNG phán CA nào** (CA #128 run 290 parent đã phán (h)-290: KHÔNG TÍNH, NHẠY; CA #129 run 291 thuộc T7-291/parent). Không triple (m) mới đo được (run 291: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §217 thuộc T01-291). **KHÔNG sửa code.** Paths: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-290):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #18 = 0 (phantom GIỮ 3 chỉ xu hướng)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~08:37Z). Đếm xác nhận đóng, KHÔNG phải lần đọc backfill mới: không query trio/phantom. Tripwire > 0 đã phải báo ngay parent — kết quả 0, không FILL mới.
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
| **291 (LẦN NÀY)** | **tripwire T1 xác nhận = 0, không đọc trio** | **73f196fd + 91a1de22 đã prune → 51/610 TẠM — CHƯA CHỐT (run 291 đang chạy; hàng cũ nhất nay 8ca661ca ngoài sub-60)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~08:37Z 13/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 51 run / tổng cf 610 ở kiểm cuối ~08:38Z** (lần đọc đầu ~08:37Z: 52/614, SUM trực tiếp + cộng tay python3 khớp; kiểm cuối SUM trực tiếp = 51/610 sau khi 91a1de22 prune). **W291 TẠM = 51/610; W290 FINAL neo lịch sử = 53/619 theo (h)-290** (chênh đúng 2 prune: −2/−9).
- Danh sách sub-60 đầy đủ ở kiểm cuối (51 run, theo sched; lần đọc đầu có thêm 91a1de22 4 ở đầu): 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, c7298b76 4, 07a1bc28 5, e0593b53 5, d320a4d1 5, 2537804f 7, b8267478 8, **82753cbd 4**.
- **Đối chiếu so với W290 TẠM (52/615, T1-290):**
  - **Run 290 (82753cbd-65c5-461c-8391-df462bd31db0) ĐÃ KẾT THÚC, cf-final Z = 4 < 60 — vào sub-60.** Trực tiếp: sched 1797140151 = 05:35:51Z 13/12, started_at_utc 1797145911 = 07:11:51Z (ghi lại sau requeue/reattach qua reboot cuối đợt), claimed-final 1797146850 = 07:27:30Z, finished 1797146854 = 07:27:34Z, cf 4, status **succeeded**, worker 895a5ade-bcbe-4c6d-80ec-84741e0f5499, hist 6b308ff3-71aa-4cd3-8978-a0e60c056524, attempt 1, timeout false. Events run 290 (5): dispatched 15385 @05:35:51.039002Z; requeued_after_restart 15401 @07:11:50.910472Z; dispatched 15402 @07:11:51.210341Z; reattached_after_restart 15403 @07:11:51.289471Z; succeeded 15407 @07:27:34.812862Z. **CA #128 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-290 — khớp từng số (sched/claimed/finished/cf/hist).**
  - Danh sách sống = đúng 52 run của T1-290 trừ 73f196fd 5 ở đầu, cộng 82753cbd 4 ở cuối. Số học: 615 + 4 = **619** (neo W290 FINAL 53/619); 619 − 5 = **614**, 53 − 1 = **52** (sống lúc đọc đầu); 614 − 4 = **610**, 52 − 1 = **51** (kiểm cuối, sau prune 91a1de22) — KHỚP.
  - Prune: **73f196fd ĐÃ BỊ PRUNE** (COUNT rid8 = 0; prune trong (lúc parent chốt W290, ~08:37Z] 13/12 — không khoanh hẹp hơn được) **và 91a1de22 ĐÃ BỊ PRUNE trong (~08:37Z, ~08:38Z]** (còn nguyên ở lần đọc đầu, COUNT rid8 = 0 ở kiểm cuối). 8 hàng cũ nhất ở kiểm cuối: 8ca661ca 1796556951 cf 188 timeout / 3568b51d 1796567751 cf 8 / 661f01ed 1796578551 cf 11 / 01f9f23f 1796589351 / d93170b1 1796600151 / fa6949e4 1796610951 / be881850 1796621751 / 22eb6192 1796632551 cf 65. **Cảnh báo mới: prune kế tiếp chạm 8ca661ca (cf 188, ngoài sub-60, không đổi số); prune sub-60 kế tiếp chạm 3568b51d (cf 8); nếu trước lúc parent chốt W291: −1 run / −8 cf (51/(602+Z) nếu Z < 60; 50/602 nếu Z ≥ 60). Caveat snapshot: W290 FINAL 53/619 giữ neo lịch sử, sống nay 51/610.**
  - **Không run trung gian giữa 290 và 291** (sched trong (1797140151, 1797150951] chỉ có run 291).
  - **W291 TẠM = 51/610, CHƯA CHỐT:** run 291 đang chạy. Z < 60 → **52/(610+Z)**; Z ≥ 60 → **51/610** — trừ prune 3568b51d (−1/−8) nếu tới trước lúc chốt; parent chốt lúc đóng. T1 đã kiểm lại ngay trước .done (§7) và bắt được prune 91a1de22.
- **Query sub-60 KHÔNG lọc status** (cf = finished − claimed, 0 ≤ cf < 60): 51 hàng ở kiểm cuối (47 succeeded + 2 timeout b02b0c7d/d06e2124 cf 14/13 + 2 failed 3f94e90c cf 9, 8c0d9544 cf 53); lần đọc đầu 52 hàng (48 succeeded).
- **Run 291 (15156ec9-dd53-4505-8064-bc1d163a58e7, sched 1797150951 = 08:35:51Z) ĐANG CHẠY lúc nộp:** started = sched 08:35:51Z, claimed 1797150951 = 08:35:51Z, finished NULL, status running, worker_agent_id 15c750e7-bb71-4bce-9b76-c19f08d965c9 (khớp requester id brief T1), hist NULL, attempt 1, timeout false. 1 event: dispatched 15414 @08:35:51.028392Z.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-291 KHÔNG kiểm dist (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-290.
- **Neo 290 đối chiếu (md5 trên đĩa):** 51.561 B / `cf596f67`; W290 FINAL = 53/619 theo §14.2 (h)-290; (q) T10-290 = 112, (q) parent-290 = 113.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797150906 = 08:35:06Z, boot_id 0fb50db0-77ee-47e0-ba54-75d1565067ac (kiểm trực tiếp `uptime -s` + /proc/stat btime + boot_id ~08:37Z). Boot bắt đầu 45 giây trước sched run 291, sau aggregate 290 mtime 07:28:46Z — tức boot #289 (btime 07:11:12Z theo §14.2-290) đã chết trong (07:28:46Z, 08:35:06Z]; nếu chết đúng 08:35:06Z thì #289 sống 5.034 s. T1 không đánh số/phán reboot này (khả năng boot #290); thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — chỉ ghi số đo, KHÔNG phán chuỗi (T7-291/parent quyết):** run 290 worker cuối 895a5ade… / hist 6b308ff3… (worker gốc lúc T1-290 đọc); run 291 worker 15c750e7… / hist NULL lúc chạy.
- **(m) — KHÔNG triple mới:** run 291 chỉ dispatched 15414; 0 requeue/reattach. Thuộc T2-291/parent.
- Không run vcut-build-loop mới nào vào sub-60 kể từ lần đọc này ngoài run 291 (còn chạy).

## §5. Kiểm các đính chính (p)-290 liên quan T1

- **(h)-290/(p)(14)-290 W290 FINAL 53/619 — XÁC MINH TRỰC TIẾP run 290, NEO ĐỨNG:** cf-final 4, succeeded, sched/claimed/finished/worker/hist khớp (§3); 615 + 4 = 619. 73f196fd còn nguyên lúc parent chốt, nay đã prune (91a1de22 cũng đã prune ở kiểm cuối) → sống 51/610, không sửa ngược neo. **Không còn nợ.**
- **(h)-290 tripwire đếm #18 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire T1-291 = 0 (§1). Lane ĐÃ ĐÓNG đứng.
- **(q)-290 "73f196fd sắp bị prune" — ĐÃ XẢY RA trong (lúc parent chốt W290, ~08:37Z] 13/12; 91a1de22 cũng đã prune trong (~08:37Z, ~08:38Z].** Cảnh báo chuyển sang 3568b51d (cf 8, sub-60 kế tiếp; 8ca661ca cf 188 prune trước nhưng ngoài sub-60) cho lúc chốt W291.
- **(p)(12)-290 gate mọi đường marker — T1-291 GIỮ:** mọi lần ghi gate-check `|| exit 1` kiểm 10 đường marker (repo-1/, hidden_files/, /tmp/, repo-1/hidden_files/, round291-t4/ — mỗi nơi W1-ACTIVE + DECODE-MEASURING) trong cùng lệnh (§6).
- Đính chính (p)-290 khác không thuộc T1 — không kiểm lại (ngoài brief).

## §6. Spawn đợt 291 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 291 = 13 (sid 3304–3316).** Worker run 291 (15c750e7-bb71-4bce-9b76-c19f08d965c9) COUNT = 13, min 3304, max 3316, created 1797150990 = 08:36:30Z (cả 13 cùng giây). Sau 3289–3301 của đợt 290 có 2 sid trống: 3302 (parent 6b308ff3…, 07:23:09Z), 3303 (parent e033d2dd…, 07:27:42Z), không thuộc đợt 291. T1-291 là một trong 13 spawn (chỉ đếm + min/max).
- Query 1 (run 290 + 291 theo sched): run 290 succeeded cf 4; run 291 15156ec9 running (started = sched, claimed = sched, finished/hist NULL, worker 15c750e7).
- Query 2 (sub-60, không lọc status, 0 ≤ cf < 60): lần đọc đầu 52 hàng, cf 3–53, tổng 614 (python3 cộng tay khớp); kiểm cuối ~08:38Z 51 hàng, tổng 610.
- Query 2b (SUM độc lập): lần đọc đầu count 52, sum cf 614 — khớp Query 2; kiểm cuối count 51, sum cf 610.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0.
- Query 4 (events run 290 + 291): run 290 5 event, run 291 dispatched 15414 (§3).
- Query 5 (run sched trong (1797140151, 1797150951]): chỉ run 291.
- Query 6 (8 hàng cũ nhất): lần đọc đầu 91a1de22 1796546151 → be881850 1796621751, COUNT rid8 73f196fd = 0; kiểm cuối 8ca661ca 1796556951 → 22eb6192 1796632551, COUNT rid8 91a1de22 = 0 (§3).
- Query 7 (spawn): COUNT 13, min 3304, max 3316; sid 3302–3316 xác nhận 2 sid 3302–3303 thuộc parent khác.
- Giờ kiểm bằng python3 datetime UTC từ epoch. Giới hạn: muse.db chỉ SELECT; không audit history cho job_runs; thời điểm prune 73f196fd chỉ khoanh trong (lúc parent chốt W290, ~08:37Z], 91a1de22 trong (~08:37Z, ~08:38Z].
- **Gate trước mọi lần ghi:** mọi lần ghi của T1-291 chạy trong cùng lệnh shell với gate-check kiểm **10 đường marker** DECODE/W1 (`/tmp/W1-ACTIVE`, `/tmp/DECODE-MEASURING`, `hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`, `hidden_files/round291-t4/W1-ACTIVE`, `hidden_files/round291-t4/DECODE-MEASURING`, `repo-1/W1-ACTIVE`, `repo-1/DECODE-MEASURING`, `repo-1/hidden_files/W1-ACTIVE`, `repo-1/hidden_files/DECODE-MEASURING`) với `|| exit 1` thật sự (bài học đợt 274 + 289 (p)(9)). Kiểm lúc bắt đầu ~08:37Z: cả 10 marker absent, round-in-progress.md không tồn tại. KHÔNG PUSH. KHÔNG sửa code/GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS bản này): gate-check 10 marker `|| exit 1` trước và sau khi ghi trong cùng lệnh; size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 lúc ghi (nếu BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done (~08:38Z): sub-60 51/610 (91a1de22 VỪA PRUNE — số ĐÃ ĐỔI so với lần đọc đầu 52/614, LIMITS đã sửa trong lệnh gate-check `|| exit 1` riêng này), run 291 vẫn running/finished NULL, hàng cũ nhất 8ca661ca, tripwire = 0, spawn 13 sid 3304–3316 — không đổi khác. Paths/.done ghi SAU lần sửa này.**
- **Lần ghi cuối (paths + .done): SAU lần sửa LIMITS cuối, lệnh gate-check 10 marker `|| exit 1` riêng; kiểm lại marker ngay sau ghi (kết quả ở báo cáo cuối).**
- **Trạng thái chốt: W290 FINAL 53/619 neo lịch sử (run 290 cf-final 4; 73f196fd + 91a1de22 đã prune); W291 TẠM 51/610 (run 291 đang chạy lúc nộp) — công thức 52/(610+Z) nếu Z < 60, 51/610 nếu Z ≥ 60, trừ prune 3568b51d (−1/−8) nếu xảy ra trước lúc chốt; parent chốt lúc đóng. Backfill lane ĐÃ ĐÓNG, tripwire = 0. Nộp TRƯỚC FREEZE 10:35Z. KHÔNG có F tự báo nếu mọi lần ghi CLEAR như gate-check đã ghi.**
