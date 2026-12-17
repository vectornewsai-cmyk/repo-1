# PHASE9 ROUND 297 — T1 LIMITS (lane T1-297b RETRY, NỘP MUỘN sau hạn cứng — W296 FINAL 54/622 neo lịch sử; d93170b1 + fa6949e4 + be881850 ĐÃ PRUNE; run 297 timeout cf-final 4; W297 = 52/606 theo số sống, đề xuất FINAL — parent quyết)

- Luồng: T1-297b (retry) — chốt W297 (bàn giao §14.2(q)-296: "T1-297: chốt W297 (W296 FINAL 54/622; d93170b1 sắp bị prune)").
- **NỘP MUỘN, ghi rõ trung thực:** đợt 297 mở 02:35:51Z 14/12/2026, FREEZE 04:35Z, hạn cứng 05:35Z — cả hai đã qua khi lane này đọc/ghi (~07:33Z). Lane T1 gốc bị cron timeout cắt trước khi nộp 3 cờ (không có file `PHASE9_ROUND297_T1_LIMITS.md` trên đĩa khi T1-297b kiểm ~07:33Z); 11/13 lane khác đã nộp. Lane retry này nộp trong run hiện tại (run 298, xem §3) chỉ để chốt sổ W297, không đo lại việc của đợt 297.
- Đọc mới: **~07:33Z 14/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema/table guides đã đọc trước khi query). Mọi số dưới đây tự kiểm lại trên muse.db/đĩa, không chép gợi ý chưa kiểm chứng của lane gốc — gợi ý "d93170b1 có thể đã bị prune" **ĐÚNG và còn prune thêm 2 hàng nữa** (§3).
- Aggregate đợt 296 lúc T1 đọc: `docs/PHASE9_ROUND296_LIMITS.md` 57.970 B / md5 `7651759f431e5544ae9d3b3dff986b3f`, mtime 01:22:43Z 14/12, **§14.2-296 ĐÃ CÓ quyết parent** — (h)-296: "Sub-60 W296 FINAL = 54/622 (từ W296 TẠM 53/616 + run 296 cf-final 6 < 60; d93170b1 còn nguyên)"; (p)(14)-296 cùng số; (q) parent-296 = 125.
- Boot hiện tại lúc đọc **ĐÃ KIỂM CHỨNG trực tiếp** ~07:33Z: `uptime -s` 07:31:52Z 14/12, btime 1797233512 = 07:31:52Z, boot_id `ae1de9bb-28a8-4c53-9a11-74a359003bb7`. **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent của đợt 298.**
- Kết quả chính (W296): **W296 FINAL = 54 run / tổng cf 622 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-296 về run 296** (cf-final 6, xem §3). Đếm sống nay KHÔNG còn tái hiện neo vì đã prune 3 hàng sub-60 kể từ lúc parent chốt (§3) — neo lịch sử giữ nguyên theo caveat snapshot các đợt trước.
- Kết quả chính (prune): **d93170b1 (cf 7) ĐÃ PRUNE, cùng fa6949e4 (cf 7) và be881850 (cf 6)** — cả ba đều trong sub-60, tổng −3 run / −20 cf so với neo W296 FINAL. Hàng cũ nhất toàn bảng nay là 22eb6192 (sched 1796632551, cf 65, NGOÀI sub-60); prune kế tiếp chạm 22eb6192 (cf 65) rồi 3e98bcf4 (cf 76) — cả hai ngoài sub-60 nên không đổi sổ; hàng sub-60 cũ nhất còn lại là 141d2dde (cf 10), chỉ khi prune tới nó sổ mới giảm thêm −1/−10.
- Kết quả chính (sub-60 W297): **W297 = 52/606 — đề xuất FINAL, parent quyết** (khác tiền lệ TẠM vì nộp muộn: run 297 ĐÃ KẾT THÚC, cf-final đã biết, không còn Z chờ cộng). Số học: W296 FINAL 54/622 − prune 3 hàng/20 cf + run 297 cf-final 4 (< 60, vào sub-60) = **52/606** — khớp đếm sống trực tiếp (SUM + cộng tay danh sách cf, §3/§6). Caveat duy nhất: nếu prune chạm 141d2dde (cf 10) trước lúc parent chốt, W297 giảm còn 51/596; hai prune kế tiếp (22eb6192/3e98bcf4) không ảnh hưởng.
- Ảnh hưởng run hiện tại: **run 298 (sched 05:35:51Z) đang chạy, finished NULL — KHÔNG vào W297**; cf-final của nó thuộc W298 (T1-298/parent chốt: Z < 60 → 53/(606+Z) nếu không prune sub-60 thêm; Z ≥ 60 → 52/606; trừ prune nếu chạm 141d2dde). Không run trung gian nào giữa 297 và 298.
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, W284 FINAL 53/646, W285 FINAL 53/634, W286 FINAL 53/631, W287 FINAL 53/622, W288 FINAL 53/623, W289 FINAL 53/622, W290 FINAL 53/619, W291 FINAL 52/616, W292 FINAL 53/620, W293 FINAL 54/629, W294 FINAL 54/626, W295 FINAL 53/616, **W296 FINAL 54/622 (neo lịch sử; sống nay 52/606 sau prune 3 hàng + run 297 cf 4)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~07:33Z; toàn bảng 56 hàng). Không query trio, không đếm phantom — không phải lần đọc backfill mới. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7 (đợt 297 đếm #25 theo (q)-296); số 0 của T1-297b là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 297 = 13 spawn, sid 3402–3414** (worker gốc run 297 d1a208e3…, COUNT = 13, min 3402, max 3414, created đều 1797215799 = 02:36:39Z). Giữa đợt 296 (sid 3383–3395) và đợt 297 có 6 sid: 3396 (parent 7221accc…), 3397–3400 (parent 81ab13e0…), 3401 (parent e033d2dd…) — không thuộc đợt 297. T1-297b là spawn của run 298 (sid 3416–3417 thuộc worker 117b7e9f… lúc kiểm; T1-297b là một trong số đó).
- **KHÔNG phán CA nào** (CA #134 run 296 parent đã phán (h)-296: KHÔNG TÍNH, NHẠY; CA run 297 thuộc T7-297/parent). Không triple (m) mới đo được ngoài events ghi ở §3 (thuộc T2/parent).
- **GAP: KHÔNG sửa. KHÔNG sửa code.** Paths: 1 entry (chỉ LIMITS).
- **Tự khai process redirect stdout:** T1-297b không có process nền/redirect stdout nào còn sống; chỉ các lệnh exec foreground ngắn đã kết thúc. Không file nào của T1-297b sinh trước marker rồi ghi tiếp trong cửa.

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-296):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #24 = 0 (phantom GIỮ 3 chỉ xu hướng)".
- **Tripwire xác nhận lần này:** `SELECT count(*) FROM scheduler.job_runs WHERE job_id='vcut-build-loop' AND worker_claimed_at_utc = finished_at_utc` = **0** (~07:33Z; toàn bảng 56 hàng — so với 57 hàng lúc T1-296 đọc: +2 hàng run 297/298, −3 hàng prune = 56, khớp §3). Đếm xác nhận đóng, KHÔNG phải lần đọc backfill mới: không query trio/phantom. Tripwire > 0 đã phải báo ngay parent — kết quả 0, không FILL mới.
- **Trạng thái đóng ghi nhận lần cuối (đọc #20, T1-272 — không đo lại):** trio 0/3; phantom GIỮ 3 (chỉ xu hướng).

## §2. Dòng thời gian cập nhật — chuỗi lần đọc backfill dừng ở #20

| Đợt | Trạng thái | Sub-60 (run / tổng cf) |
|---|---|---|
| 292 | tripwire đếm #20 = 0 | 52/616 TẠM → FINAL 53/620 (run 292 cf-final 4) |
| 293 | tripwire đếm #21 = 0 | 53/620 TẠM → FINAL 54/629 (run 293 cf-final 9) |
| 294 | tripwire đếm #22 = 0 | 53/621 TẠM (3568b51d + 8ca661ca ĐÃ prune) → FINAL 54/626 (run 294 cf-final 5) |
| 295 | tripwire đếm #23 = 0 | 52/611 TẠM (661f01ed + 01f9f23f ĐÃ prune) → FINAL 53/616 (run 295 cf-final 5; d93170b1 còn nguyên lúc chốt) |
| 296 | tripwire đếm #24 = 0 | 53/616 TẠM (d93170b1 còn nguyên) → FINAL 54/622 (run 296 cf-final 6; d93170b1 còn nguyên lúc chốt) |
| **297 (LẦN NÀY, T1-297b nộp muộn)** | **tripwire T1 xác nhận = 0, không đọc trio** | **d93170b1 + fa6949e4 + be881850 ĐÃ prune (−3/−20); run 297 timeout cf-final 4 → 52/606, đề xuất FINAL (parent quyết); hàng cũ nhất 22eb6192 cf 65 ngoài sub-60** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~07:33Z 14/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 52 run / tổng cf 606** (SUM trực tiếp + cộng tay danh sách cf khớp: n 52, sum 606, min 3, max 53). **W297 = 52/606 đề xuất FINAL; W296 FINAL neo lịch sử = 54/622 theo (h)-296** (chênh −2 run/−16 cf = prune −3/−20 + run 297 +1/+4).
- Danh sách sub-60 đầy đủ (52 run, theo sched): 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, c7298b76 4, 07a1bc28 5, e0593b53 5, d320a4d1 5, 2537804f 7, b8267478 8, 82753cbd 4, 15156ec9 6, f8806ca7 4, 6ba26380 9, e1de9f3d 5, 86df5424 5, 2821d419 6, **6d974375 4**.
- **Đối chiếu so với W296 FINAL (54/622, (h)-296):**
  - **Run 296 (2821d419-7545-4b02-ae26-2189b006dea5) cf-final 6 < 60 — đã vào sub-60, khớp (h)-296 từng số:** sched 1797204951 = 23:35:51Z 13/12, claimed-final 1797211266 = 01:21:06Z 14/12, finished 1797211272 = 01:21:12Z, cf 6, status **succeeded**, worker 299b7102-5dee-4b89-8ade-4c166ac88b76, hist 7221accc-a0fa-48ef-8eb6-21f56a3e80c7, attempt 1, timeout false. Events run 296 (8): dispatched 15546 @23:35:51.043190Z; requeued_after_restart 15550 @00:14:00.268877Z; dispatched 15551; reattached_after_restart 15552; requeued_after_restart 15565 @01:19:36.556619Z; dispatched 15566; reattached_after_restart 15567; succeeded 15568 @01:21:12.809430Z. **CA #134 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-296 — khớp.**
  - **Run 297 (6d974375-41e2-4be5-b842-994cb2411efb) ĐÃ KẾT THÚC TIMEOUT, cf-final Z = 4 < 60 — vào sub-60.** Trực tiếp: sched 1797215751 = 02:35:51Z 14/12, started-final 1797233548 = 07:32:28Z (sau reboot), claimed-final 1797233562 = 07:32:42Z, finished 1797233566 = 07:32:46Z, cf 4, status **timeout**, worker 9e9c99cb-9441-43ac-98ac-2f9ada51b9c5, hist d1a208e3-9663-4ca2-a250-49f7fe207545 (worker gốc), attempt 1, timeout true. Events run 297 (5): dispatched 15575 @02:35:51.036970Z; requeued_after_restart 15601 @07:32:28.623142Z; dispatched 15605 @07:32:28.805305Z; reattached_after_restart 15607 @07:32:28.907963Z; timeout 15612 @07:32:46.538211Z. Đây là cơ chế lane T1 gốc bị cắt: run 297 bị timeout đóng lúc 07:32:46Z trước khi T1 nộp 3 cờ.
  - Prune: **d93170b1 (sched 1796600151, cf 7) + fa6949e4 (1796610951, cf 7) + be881850 (1796621751, cf 6) ĐÃ PRUNE** — cả ba còn nguyên lúc T1-296 đọc và lúc parent chốt W296, nay vắng mặt. 12 hàng cũ nhất nay: 22eb6192 1796632551 cf 65 / 3e98bcf4 1796643351 cf 76 / 141d2dde 1796654151 cf 10 / 572f86ef 1796664951 cf 12 / 5d8d1aaa 1796675751 cf 12 / 88536d4e 1796686551 cf 17 / 31ae1aea 1796697351 cf 64 / 0ba28ac4 1796708151 cf 12 / d617361b 1796718951 cf 50 / f07ed8aa 1796729751 cf 47 / 83213d9b 1796740551 cf 15 / ec9fe94c 1796751351 cf 23. Toàn bảng 56 hàng = 57 (lúc T1-296) + 2 (run 297/298) − 3 prune — khớp. **Caveat snapshot: W296 FINAL 54/622 giữ neo lịch sử dù prune đã xảy ra sau chốt. Prune kế tiếp chạm 22eb6192 (cf 65) và 3e98bcf4 (cf 76), đều ngoài sub-60 — sổ W297 chỉ đổi nếu prune tới 141d2dde (cf 10) trước lúc parent chốt (−1/−10 → 51/596).**
  - **Không run trung gian giữa 296 và 297, cũng không giữa 297 và 298** (sched ≥ 1797204951 chỉ có run 296 + 297 + 298).
  - **W297 = 52/606, đề xuất FINAL (parent quyết):** run 297 đã xong nên không còn công thức Z như tiền lệ TẠM; số sống đã gồm run 297 và prune. T1 kiểm lại ngay trước .done (§7).
- **Query sub-60 KHÔNG lọc status** (cf = finished − claimed, 0 ≤ cf < 60): 52 hàng (47 succeeded + 3 timeout b02b0c7d/d06e2124/6d974375 cf 14/13/4 + 2 failed 3f94e90c cf 9, 8c0d9544 cf 53).
- **Run hiện tại 298 (25e2ded5-1ac1-4409-a62c-719e22a8434c, sched 1797226551 = 05:35:51Z 14/12) ĐANG CHẠY lúc nộp:** started = claimed = 1797233566 = 07:32:46Z (đúng giây run 297 timeout đóng), finished NULL, status running, worker_agent_id 117b7e9f-1215-4609-93a4-529b21c85fca, hist NULL, attempt 1, timeout false. 1 event: dispatched 15613 @07:32:46.571663Z. Run này KHÔNG vào W297; thuộc W298.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-297b KHÔNG kiểm dist (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-296.
- **Neo 296 đối chiếu (md5 trên đĩa):** 57.970 B / `7651759f`; W296 FINAL = 54/622 theo §14.2 (h)-296; (q) T10-296 = 124, (q) parent-296 = 125.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot hiện tại:** btime 1797233512 = 07:31:52Z 14/12, boot_id ae1de9bb-28a8-4c53-9a11-74a359003bb7 (kiểm trực tiếp `uptime -s` + /proc/stat btime + boot_id ~07:33Z). Boot bắt đầu ~54 giây trước khi run 297 bị requeue/timeout đóng (07:32:28–07:32:46Z) và run 298 dispatched (07:32:46Z). T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent đợt 298.
- **WORKER ĐỔI MUỘN — chỉ ghi số đo, KHÔNG phán chuỗi (T7/parent quyết):** run 297 worker cuối 9e9c99cb… / hist d1a208e3… (worker gốc spawn 13 lane đợt 297); run 298 worker 117b7e9f… / hist NULL lúc chạy.
- **(m) — KHÔNG triple mới do T1 đo:** events requeue/reattach của run 296/297 ghi ở §3 chỉ để đối chiếu cf; phán (m) thuộc T2/parent.
- Không run vcut-build-loop mới nào vào sub-60 kể từ lần đọc này ngoài run 298 (còn chạy, thuộc W298).

## §5. Kiểm các đính chính (p)-296 liên quan T1

- **(h)-296/(p)(14)-296 W296 FINAL 54/622 — XÁC MINH TRỰC TIẾP run 296, NEO ĐỨNG:** cf-final 6, succeeded, sched/claimed/finished/worker/hist khớp (§3). Sống nay 52/606 do prune 3 hàng + run 297 cf 4 — chênh lệch giải thích trọn, không phải sai neo. **Không còn nợ.**
- **(h)-296 tripwire đếm #24 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire T1-297b = 0 (§1). Lane ĐÃ ĐÓNG đứng.
- **(q)-296 "d93170b1 sắp bị prune" — ĐÃ XẢY RA, prune cả fa6949e4 + be881850** (§3); cảnh báo mới: prune kế tiếp ngoài sub-60, hàng sub-60 cũ nhất còn lại 141d2dde cf 10 (§3).
- **(p)(12)-296 gate mọi đường marker — T1-297b GIỮ theo brief:** mọi lần ghi gate-check `|| exit 1` kiểm **32 đường marker** (8 gốc × DECODE/W1 × ACTIVE/MEASURING, theo quy ước lane T7-297) trong cùng lệnh (§6).
- **(p)(8)-296 tự khai process redirect stdout — T1-297b ĐÃ KHAI** (đầu file): không process nền/redirect nào còn sống.
- Đính chính (p)-296 khác không thuộc T1 — không kiểm lại (ngoài brief).

## §6. Spawn đợt 297 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 297 = 13 (sid 3402–3414).** Worker gốc run 297 (d1a208e3-9663-4ca2-a250-49f7fe207545) COUNT = 13, min 3402, max 3414, created đều 1797215799 = 02:36:39Z. Giữa 3383–3395 của đợt 296 và 3402 có 6 sid 3396–3401 thuộc parent khác (§đầu file); sau 3414 có 3415 (parent e033d2dd…) rồi 3416–3417 của run 298. T1 gốc đợt 297 là một trong 13 spawn nhưng không nộp cờ; T1-297b thuộc run 298.
- Query 1 (run sched ≥ 1797204951): run 296 succeeded cf 6; run 297 6d974375 timeout cf 4; run 298 25e2ded5 running (started = claimed 07:32:46Z, finished/hist NULL, worker 117b7e9f).
- Query 2 (sub-60, không lọc status, 0 ≤ cf < 60): 52 hàng, cf 3–53, tổng 606 (cộng tay danh sách cf khớp: n 52, sum 606).
- Query 2b (SUM độc lập): count 52, sum cf 606, min 3, max 53 — khớp Query 2 và cộng tay. Số học neo: 622 − 7 − 7 − 6 + 4 = 606; 54 − 3 + 1 = 52.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0; toàn bảng 56 hàng.
- Query 4 (events run 296 + 297 + 298): run 296 dispatched 15546 + requeued 15550 + dispatched 15551 + reattached 15552 + requeued 15565 + dispatched 15566 + reattached 15567 + succeeded 15568; run 297 dispatched 15575 + requeued 15601 + dispatched 15605 + reattached 15607 + timeout 15612; run 298 dispatched 15613 (§3).
- Query 5 (12 hàng cũ nhất): 22eb6192 1796632551 → ec9fe94c 1796751351 (§3) — d93170b1/fa6949e4/be881850 vắng mặt, prune xác nhận.
- Query 6 (spawn): COUNT 13, min 3402, max 3414 cho worker gốc run 297; sid 3396–3417 xác nhận 6 sid giữa hai đợt + 3415/3416–3417 sau đợt 297.
- Giờ kiểm bằng python3 datetime UTC từ epoch. Giới hạn: muse.db chỉ SELECT; không audit history cho job_runs; prune sau lúc đọc không thấy được — kiểm lại ngay trước .done (§7).
- **Gate trước mọi lần ghi:** mọi lần ghi của T1-297b chạy trong cùng lệnh shell với gate-check kiểm **32 đường marker** DECODE/W1 (`{repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round297-t4, hidden_files/round297-p3, hidden_files/round296-t4, hidden_files/round296-p3} × {DECODE,W1} × {ACTIVE,MEASURING}`, hidden_files = `~/workspace/goals/capcut-clone-video-editor/hidden_files`, tên marker `DECODE-ACTIVE`/`W1-ACTIVE`/`DECODE-MEASURING`/`W1-MEASURING` theo quy ước T7-297) với `|| exit 1` thật sự (bài học đợt 274 + 289 (p)(9)). Kiểm lúc bắt đầu ~07:33Z: cả 32 marker absent, round-in-progress.md không tồn tại. KHÔNG PUSH. KHÔNG sửa code/GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS bản này): gate-check 32 marker `|| exit 1` trước khi ghi trong cùng lệnh; size/md5/mtime ở báo cáo cuối của T1-297b. Không marker DECODE/W1 lúc ghi (nếu BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: xem báo cáo cuối của T1-297b (sub-60/run 297/298/hàng cũ nhất/tripwire kiểm lại; nếu số đổi LIMITS sẽ sửa trong lệnh gate-check `|| exit 1` riêng trước paths/.done).**
- **Lần ghi cuối (paths + .done): SAU lần sửa LIMITS cuối, lệnh gate-check 32 marker `|| exit 1` riêng; kiểm lại marker ngay sau ghi (kết quả ở báo cáo cuối).**
- **Trạng thái chốt: W296 FINAL 54/622 neo lịch sử (run 296 cf-final 6; d93170b1 + fa6949e4 + be881850 đã prune sau chốt); W297 = 52/606 đề xuất FINAL (run 297 timeout cf-final 4 đã gồm trong số sống; parent quyết; chỉ đổi nếu prune chạm 141d2dde cf 10 trước lúc chốt → 51/596). Run 298 đang chạy thuộc W298. Backfill lane ĐÃ ĐÓNG, tripwire = 0. Nộp MUỘN sau FREEZE 04:35Z và hạn cứng 05:35Z do lane T1 gốc bị cron timeout cắt (run 297 timeout đóng 07:32:46Z). KHÔNG có F tự báo nếu mọi lần ghi CLEAR như gate-check đã ghi.**
