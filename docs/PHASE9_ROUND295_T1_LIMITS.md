# PHASE9 ROUND 295 — T1 LIMITS (W294 FINAL 54/626 neo lịch sử — run 294 cf-final 5; 661f01ed + 01f9f23f ĐÃ BỊ PRUNE, đếm sống 52/611; W295 TẠM 52/611; hàng cũ nhất nay d93170b1 cf 7)

- Luồng: T1 — chốt W295 (bàn giao §14.2(q)-294: "T1-295: chốt W295 (W294 FINAL 54/626; 661f01ed sắp bị prune)").
- Đọc mới: **~20:37Z 13/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema/table/querying guides đã đọc trước khi query). Đợt 295 mở 20:35:51Z 13/12 (03:35:51 +07 14/12), FREEZE 22:35Z, hạn cứng 23:35Z (theo brief).
- Aggregate đợt 294 lúc T1 đọc: `docs/PHASE9_ROUND294_LIMITS.md` 56.803 B / md5 `29f25138ff49f3c8e849dbb1e9c519fc`, mtime 19:17:54Z 13/12, **§14.2-294 ĐÃ CÓ quyết parent** — (h)-294: "Sub-60 W294 FINAL = 54/626 (từ W294 TẠM 53/621 + run 294 cf-final 5 < 60; 3568b51d + 8ca661ca đã prune, 661f01ed còn nguyên)"; (p)(14)-294 cùng số; (q) parent-294 = 121.
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~20:37Z: `uptime -s` 20:35:01Z 13/12, btime 1797194101 = 20:35:01Z, boot_id `affda28f-930b-458b-aa1e-c78c310f5299`, kernel 7.0.0-56-generic. Boot bắt đầu 50 giây TRƯỚC khi đợt mở (sau aggregate 294 mtime 19:17:54Z; boot trước `2f5e76e4-e24c-4dfe-9fa9-439bab7fa5c9` bắt đầu 18:00:21Z theo aggregate 294 — nếu chết đúng 20:35:01Z thì sống 9.280 s). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (W294): **W294 FINAL = 54 run / tổng cf 626 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-294 về run 294** (cf-final 5, xem §3). Đếm sống lúc đọc KHÔNG còn tái hiện neo vì prune (dưới đây) — neo lịch sử giữ nguyên theo tiền lệ.
- Kết quả chính (prune): **661f01ed (cf 11, trong sub-60) ĐÃ BỊ PRUNE** — cảnh báo (q)-294 ĐÃ XẢY RA trong khoảng (lúc parent chốt W294, aggregate mtime 19:17:54Z, còn nguyên theo (h)-294; lúc T1-295 đọc ~20:37Z đã mất). Hàng cũ nhất lúc đọc đầu ~20:37Z là 01f9f23f (sched 1796589351, cf 4, sub-60), nhưng **01f9f23f cũng ĐÃ BỊ PRUNE ngay trong lúc T1 viết LIMITS** (kiểm cuối trước .done ~20:39Z: sống 52/611, hàng cũ nhất d93170b1) — hai prune liên tiếp trong một đợt đọc. Hàng cũ nhất nay là **d93170b1 (sched 1796600151, cf 7, sub-60)**. **Cảnh báo cho lúc parent chốt W295: prune kế tiếp chạm thẳng d93170b1 (cf 7, TRONG sub-60) — nếu trước lúc chốt, W295 giảm thêm 1 run / 7 cf so với công thức dưới (52/(604+Z) nếu Z < 60; 51/604 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W295): **W295 TẠM = 52/611 — CHƯA CHỐT** (run 295 đang chạy, finished NULL). Số học: W294 FINAL 54/626 − prune 661f01ed (1 run / cf 11) − prune 01f9f23f (1 run / cf 4, xảy ra giữa lúc T1 đọc đầu 53/615 và kiểm cuối) = **52/611** — khớp đếm sống trực tiếp lần kiểm cuối (SUM + script viết mới đã cập nhật, §3/§6). Khi run 295 xong cf-final Z: Z < 60 → **53/(611+Z)**; Z ≥ 60 → **52/611** — trừ prune thêm d93170b1 (−1/−7) nếu xảy ra trước lúc chốt; parent cộng Z lúc đóng (mẫu (h)-294).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, W284 FINAL 53/646, W285 FINAL 53/634, W286 FINAL 53/631, W287 FINAL 53/622, W288 FINAL 53/623, W289 FINAL 53/622, W290 FINAL 53/619, W291 FINAL 52/616, W292 FINAL 53/620, W293 FINAL 54/629, **W294 FINAL 54/626 (neo lịch sử; sống 52/611 sau prune 661f01ed + 01f9f23f)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~20:37Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-295 (đếm #23 theo (q)-294); số 0 của T1-295 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 295 = 13 spawn, sid 3368–3380** (worker run 295 2322a61a…, COUNT = 13, min 3368, max 3380, created đều 1797194195 = 20:36:35Z). Sau sid 3353–3365 của đợt 294 có 2 sid giữa hai đợt: 3366 (parent fc70cee4…, 1797189122 = 19:12:02Z), 3367 (parent e033d2dd…, 1797189372 = 19:16:12Z) — không thuộc đợt 295.
- **KHÔNG phán CA nào** (CA #132 run 294 parent đã phán (h)-294: KHÔNG TÍNH, NHẠY; CA #133 run 295 thuộc T7-295/parent). Không triple (m) mới đo được (run 295: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §221 thuộc T01-295). **KHÔNG sửa code.** Paths: 1 entry (chỉ LIMITS).
- **Tự khai process redirect stdout:** T1-295 không có process nền/redirect stdout nào còn sống; chỉ các lệnh exec foreground ngắn (đã kết thúc) + script đếm `/tmp/count-295-t1.py` chạy foreground, kết thúc trước khi ghi LIMITS. Không file nào của T1 sinh trước marker rồi ghi tiếp trong cửa.

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-294):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #22 = 0 (phantom GIỮ 3 chỉ xu hướng)".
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
| 287 | tripwire đếm #15 = 0 | 52/617 TẠM (7d25f2d2 prune) → FINAL 53/622 (run 287 cf-final 5; fd0e55a1 còn nguyên lúc chốt) |
| 288 | tripwire đếm #16 = 0 | 52/616 TẠM (fd0e55a1 prune) → FINAL 53/623 (run 288 cf-final 7; 7b70952e còn nguyên lúc chốt) |
| 289 | tripwire đếm #17 = 0 | 52/614 TẠM (7b70952e prune) → FINAL 53/622 (run 289 cf-final 8; e3573788 còn nguyên lúc chốt) |
| 290 | tripwire đếm #18 = 0 | 52/615 TẠM (e3573788 prune) → FINAL 53/619 (run 290 cf-final 4; 73f196fd còn nguyên lúc chốt) |
| 291 | tripwire đếm #19 = 0 | 51/610 TẠM (73f196fd + 91a1de22 prune) → FINAL 52/616 (run 291 cf-final 6; 3568b51d còn nguyên lúc chốt) |
| 292 | tripwire đếm #20 = 0 | 52/616 TẠM (3568b51d + 8ca661ca chưa prune) → FINAL 53/620 (run 292 cf-final 4; 3568b51d + 8ca661ca còn nguyên lúc chốt) |
| 293 | tripwire đếm #21 = 0 | 53/620 TẠM (3568b51d + 8ca661ca chưa prune) → FINAL 54/629 (run 293 cf-final 9; 3568b51d + 8ca661ca còn nguyên lúc chốt) |
| 294 | tripwire đếm #22 = 0 | 53/621 TẠM (3568b51d + 8ca661ca ĐÃ prune) → FINAL 54/626 (run 294 cf-final 5; 661f01ed còn nguyên lúc chốt) |
| **295 (LẦN NÀY)** | **tripwire T1 xác nhận = 0, không đọc trio** | **661f01ed + 01f9f23f ĐÃ prune → 52/611 TẠM — CHƯA CHỐT (run 295 đang chạy; hàng cũ nhất nay d93170b1 cf 7 trong sub-60)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~20:37Z 13/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 52 run / tổng cf 611** (SUM trực tiếp lần kiểm cuối ~20:39Z + script viết mới `/tmp/count-295-t1.py` cộng tay danh sách cf khớp: n 52, sum 611, min 3, max 53; lần đọc đầu ~20:37Z là 53/615 trước prune 01f9f23f). **W295 TẠM = 52/611; W294 FINAL neo lịch sử = 54/626 theo (h)-294** (chênh −2 run / −15 cf = đúng prune 661f01ed cf 11 + 01f9f23f cf 4).
- Danh sách sub-60 đầy đủ (52 run, theo sched; 01f9f23f 4 đã prune giữa lúc viết): d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, c7298b76 4, 07a1bc28 5, e0593b53 5, d320a4d1 5, 2537804f 7, b8267478 8, 82753cbd 4, 15156ec9 6, f8806ca7 4, 6ba26380 9, **e1de9f3d 5**.
- **Đối chiếu so với W294 TẠM (53/621, T1-294):**
  - **Run 294 (e1de9f3d-f816-461e-99f3-d65f879d0e5e) ĐÃ KẾT THÚC, cf-final Z = 5 < 60 — vào sub-60.** Trực tiếp: sched 1797183351 = 17:35:51Z 13/12, started 1797184870 = 18:01:10Z (sau reboot giữa đợt), claimed-final 1797189355 = 19:15:55Z, finished 1797189360 = 19:16:00Z, cf 5, status **succeeded**, worker bc08032f-61e5-4832-8ceb-711f995e3515, hist fc70cee4-708b-48ba-aacd-93bd259c5537, attempt 1, timeout false. Events run 294 (5): dispatched 15487 @17:35:51.035743Z; requeued_after_restart 15491 @18:01:09.945159Z; dispatched 15492 @18:01:10.091486Z; reattached_after_restart 15493 @18:01:10.164578Z; succeeded 15506 @19:16:00.855669Z. **CA #132 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-294 — khớp từng số (sched/claimed/finished/cf/worker/hist).**
  - Danh sách sống = 53 run của T1-294 trừ 661f01ed 11 + 01f9f23f 4 (prune) cộng e1de9f3d 5 ở cuối. Số học: 621 − 11 − 4 + 5 = **611**, 53 − 2 + 1 = **52**; neo W294 FINAL = 621 + 5 = 626 / 54 run (trước prune) — KHỚP.
  - Prune: **661f01ed ĐÃ BỊ PRUNE** (còn nguyên lúc parent chốt W294 theo (h)-294, aggregate mtime 19:17:54Z; đã mất lúc T1-295 đọc đầu ~20:37Z) và **01f9f23f ĐÃ BỊ PRUNE ngay sau đó** (còn ở lần đọc đầu 53/615, đã mất ở kiểm cuối ~20:39Z 52/611; thời điểm prune chính xác không đo được từ muse.db). 12 hàng cũ nhất ở kiểm cuối: d93170b1 1796600151 cf 7 / fa6949e4 1796610951 cf 7 / be881850 1796621751 cf 6 / 22eb6192 1796632551 cf 65 / 3e98bcf4 1796643351 cf 76 / 141d2dde 1796654151 cf 10 / 572f86ef 1796664951 cf 12 / 5d8d1aaa 1796675751 cf 12 / 88536d4e 1796686551 cf 17 / 31ae1aea 1796697351 cf 64 / 0ba28ac4 1796708151 cf 12 / d617361b 1796718951 cf 50. **Cảnh báo: prune kế tiếp chạm d93170b1 (cf 7, trong sub-60); nếu trước lúc parent chốt W295: −1 run / −7 cf (52/(604+Z) nếu Z < 60; 51/604 nếu Z ≥ 60). Caveat snapshot: W294 FINAL 54/626 giữ neo lịch sử dù prune đã xảy ra.**
  - **Không run trung gian giữa 294 và 295** (sched ≥ 1797183351 chỉ có run 294 + run 295).
  - **W295 TẠM = 52/611, CHƯA CHỐT:** run 295 đang chạy. Z < 60 → **53/(611+Z)**; Z ≥ 60 → **52/611** — trừ prune d93170b1 (−1/−7) nếu tới trước lúc chốt; parent chốt lúc đóng. T1 kiểm lại ngay trước .done (§7).
- **Query sub-60 KHÔNG lọc status** (cf = finished − claimed, 0 ≤ cf < 60): 52 hàng (48 succeeded + 2 timeout b02b0c7d/d06e2124 cf 14/13 + 2 failed 3f94e90c cf 9, 8c0d9544 cf 53).
- **Run 295 (86df5424-f4df-457f-918a-9a67de8cf5c9, sched 1797194151 = 20:35:51Z 13/12) ĐANG CHẠY lúc nộp:** started = sched 20:35:51Z, claimed 1797194151 = 20:35:51Z, finished NULL, status running, worker_agent_id 2322a61a-e726-469f-a0c4-5ccc4ba14f20 (khớp requester id brief T1), hist NULL, attempt 1, timeout false. 1 event: dispatched 15517 @20:35:51.060748Z.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-295 KHÔNG kiểm dist (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-294.
- **Neo 294 đối chiếu (md5 trên đĩa):** 56.803 B / `29f25138`; W294 FINAL = 54/626 theo §14.2 (h)-294; (q) T10-294 = 120, (q) parent-294 = 121.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797194101 = 20:35:01Z, boot_id affda28f-930b-458b-aa1e-c78c310f5299 (kiểm trực tiếp `uptime -s` + /proc/stat btime + boot_id ~20:37Z). Boot bắt đầu 50 giây trước sched run 295, sau aggregate 294 mtime 19:17:54Z — tức boot trước (2f5e76e4, btime 18:00:21Z theo aggregate 294) đã chết trong (19:17:54Z, 20:35:01Z]; nếu chết đúng 20:35:01Z thì sống 9.280 s. T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — chỉ ghi số đo, KHÔNG phán chuỗi (T7-295/parent quyết):** run 294 worker cuối bc08032f… / hist fc70cee4… (worker gốc lúc T1-294 đọc); run 295 worker 2322a61a… / hist NULL lúc chạy.
- **(m) — KHÔNG triple mới:** run 295 chỉ dispatched 15517; 0 requeue/reattach. Thuộc T2-295/parent.
- Không run vcut-build-loop mới nào vào sub-60 kể từ lần đọc này ngoài run 295 (còn chạy).

## §5. Kiểm các đính chính (p)-294 liên quan T1

- **(h)-294/(p)(14)-294 W294 FINAL 54/626 — XÁC MINH TRỰC TIẾP run 294, NEO ĐỨNG:** cf-final 5, succeeded, sched/claimed/finished/worker/hist khớp (§3); 621 + 5 = 626. Sống nay 52/611 do hai prune sau chốt — không phải sai neo. **Không còn nợ.**
- **(h)-294 tripwire đếm #22 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire T1-295 = 0 (§1). Lane ĐÃ ĐÓNG đứng.
- **(q)-294 "661f01ed sắp bị prune" — ĐÃ XẢY RA** (§3). 01f9f23f cũng đã prune ngay trong lúc T1 viết; cảnh báo kế tiếp: d93170b1 cf 7 (§3).
- **(p)(12)-294 gate mọi đường marker — T1-295 GIỮ theo brief:** mọi lần ghi gate-check `|| exit 1` kiểm **20 đường marker** (5 gốc × DECODE/W1 × ACTIVE/MEASURING) trong cùng lệnh (§6).
- **(p)(8)-294 tự khai process redirect stdout — T1-295 ĐÃ KHAI** (đầu file): không process nền/redirect nào còn sống.
- Đính chính (p)-294 khác không thuộc T1 — không kiểm lại (ngoài brief).

## §6. Spawn đợt 295 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 295 = 13 (sid 3368–3380).** Worker run 295 (2322a61a-e726-469f-a0c4-5ccc4ba14f20) COUNT = 13, min 3368, max 3380, created đều 1797194195 = 20:36:35Z. Sau 3353–3365 của đợt 294 có 2 sid giữa hai đợt: 3366 (parent fc70cee4…, 1797189122 = 19:12:02Z), 3367 (parent e033d2dd…, 1797189372 = 19:16:12Z), không thuộc đợt 295. T1-295 là một trong 13 spawn (chỉ đếm + min/max).
- Query 1 (run sched ≥ 1797183351): run 294 succeeded cf 5; run 295 86df5424 running (started = claimed = sched, finished/hist NULL, worker 2322a61a).
- Query 2 (sub-60, không lọc status, 0 ≤ cf < 60): lần đọc đầu 53 hàng tổng 615; kiểm cuối sau prune 01f9f23f còn 52 hàng, cf 3–53, tổng 611 (script viết mới `/tmp/count-295-t1.py` đã cập nhật cộng tay khớp: n 52, sum 611).
- Query 2b (SUM độc lập): lần đầu count 53, sum cf 615; kiểm cuối count 52, sum cf 611, min 3, max 53 — khớp Query 2 kiểm cuối và script đã cập nhật.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0.
- Query 4 (events run 294 + 295): run 294 dispatched 15487 + requeued 15491 + dispatched 15492 + reattached 15493 + succeeded 15506; run 295 dispatched 15517 (§3).
- Query 5 (12 hàng cũ nhất): lần đầu 01f9f23f 1796589351 → 0ba28ac4 1796708151 (661f01ed đã mất); kiểm cuối d93170b1 1796600151 → d617361b 1796718951 (01f9f23f cũng đã mất) (§3).
- Query 6 (spawn): COUNT 13, min 3368, max 3380; sid 3363–3380 xác nhận 2 sid 3366–3367 thuộc parent khác.
- Giờ kiểm bằng script python3 datetime UTC từ epoch. Giới hạn: muse.db chỉ SELECT; không audit history cho job_runs; prune sau lúc đọc không thấy được — kiểm lại ngay trước .done (§7).
- **Gate trước mọi lần ghi:** mọi lần ghi của T1-295 chạy trong cùng lệnh shell với gate-check kiểm **20 đường marker** DECODE/W1 (`{repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round295-t4} × {DECODE,W1} × {ACTIVE,MEASURING}`, hidden_files = `~/workspace/goals/capcut-clone-video-editor/hidden_files`) với `|| exit 1` thật sự (bài học đợt 274 + 289 (p)(9)). Kiểm lúc bắt đầu ~20:37Z: cả 20 marker absent, round-in-progress.md không tồn tại. KHÔNG PUSH. KHÔNG sửa code/GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (script đếm /tmp/count-295-t1.py + LIMITS bản này): gate-check 20 marker `|| exit 1` trước khi ghi trong cùng lệnh; size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 lúc ghi (nếu BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: xem báo cáo cuối của T1 (sub-60/run 295/hàng cũ nhất/tripwire/spawn kiểm lại; nếu số đổi LIMITS sẽ sửa trong lệnh gate-check `|| exit 1` riêng trước paths/.done).**
- **Lần ghi cuối (paths + .done): SAU lần sửa LIMITS cuối, lệnh gate-check 20 marker `|| exit 1` riêng; kiểm lại marker ngay sau ghi (kết quả ở báo cáo cuối).**
- **Trạng thái chốt: W294 FINAL 54/626 neo lịch sử (run 294 cf-final 5; 661f01ed + 01f9f23f ĐÃ prune sau chốt, sống 52/611); W295 TẠM 52/611 (run 295 đang chạy lúc nộp) — công thức 53/(611+Z) nếu Z < 60, 52/611 nếu Z ≥ 60, trừ prune d93170b1 (−1/−7) nếu xảy ra trước lúc chốt; parent chốt lúc đóng. Backfill lane ĐÃ ĐÓNG, tripwire = 0. Nộp TRƯỚC FREEZE 22:35Z. KHÔNG có F tự báo nếu mọi lần ghi CLEAR như gate-check đã ghi.**
