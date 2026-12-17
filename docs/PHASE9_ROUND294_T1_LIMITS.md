# PHASE9 ROUND 294 — T1 LIMITS (W293 FINAL 54/629 neo lịch sử — run 293 cf-final 9; 3568b51d + 8ca661ca ĐÃ BỊ PRUNE, đếm sống 53/621; W294 TẠM 53/621; hàng cũ nhất nay 661f01ed cf 11)

- Luồng: T1 — chốt W294 (bàn giao §14.2(q)-293: "T1-294: chốt W294 (W293 FINAL 54/629; 3568b51d sắp bị prune)").
- Đọc mới: **~17:36–17:37Z 13/12/2026** (muse.db trực tiếp, chỉ SELECT: `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`; schema/table/querying guides đã đọc trước khi query). Đợt 294 mở 17:35:51Z 13/12 (00:35:51 +07 14/12), FREEZE 19:35Z, hạn cứng 20:35Z (theo brief; brief ghi "17:35:51Z 14/12" — epoch sched run 294 = 1797183351 = 17:35:51Z 13/12, T1 ghi theo epoch thật).
- Aggregate đợt 293 lúc T1 đọc: `docs/PHASE9_ROUND293_LIMITS.md` 54.961 B / md5 `7f4485767ca44520d01529a92172966d`, mtime 16:33:56Z 13/12, **§14.2-293 ĐÃ CÓ quyết parent** — (h)-293: "Sub-60 W293 FINAL = 54/629 (từ W293 TẠM 53/620 + run 293 cf-final 9 < 60; 3568b51d + 8ca661ca chưa prune)"; (q) parent-293 = 119.
- Boot hiện tại lúc mở đợt **ĐÃ KIỂM CHỨNG trực tiếp** ~17:36Z: `uptime -s` 17:35:05Z 13/12, btime 1797183305 = 17:35:05Z, boot_id `d67b0731-22cb-4518-9e6b-0ed344bd6fcf`, kernel 7.0.0-56-generic. Boot bắt đầu 46 giây TRƯỚC khi đợt mở (sau aggregate 293 mtime 16:33:56Z; boot trước `c97ba2d7-0ea9-4f66-a524-e965911b5ee0` bắt đầu 16:02:12Z theo aggregate 293 — nếu chết đúng 17:35:05Z thì sống 5.573 s). **T1 KHÔNG đánh số/phán reboot này THẬT/KHÔNG — thuộc T2/T5/T56/parent.**
- Kết quả chính (W293): **W293 FINAL = 54 run / tổng cf 629 — neo lịch sử, XÁC MINH KHỚP TỪNG SỐ với (h)-293 về run 293** (cf-final 9, xem §3). Đếm sống lúc đọc KHÔNG còn tái hiện neo vì prune (dưới đây) — neo lịch sử giữ nguyên theo tiền lệ.
- Kết quả chính (prune): **3568b51d (cf 8) ĐÃ BỊ PRUNE** — cảnh báo (q)-293 ĐÃ XẢY RA trong khoảng (lúc parent chốt W293, 16:33Z, 14:36Z T1-293 còn thấy nguyên; lúc T1-294 đọc ~17:37Z đã mất); **8ca661ca (cf 188, ngoài sub-60, hàng cũ nhất cũ) cũng ĐÃ prune**. Hàng cũ nhất nay là **661f01ed (sched 1796578551, cf 11, sub-60)**. **Cảnh báo cho lúc parent chốt W294: prune kế tiếp chạm thẳng 661f01ed (cf 11, TRONG sub-60) — nếu trước lúc chốt, W294 giảm thêm 1 run / 11 cf so với công thức dưới (53/(610+Z) nếu Z < 60; 52/610 nếu Z ≥ 60).**
- Kết quả chính (sub-60 W294): **W294 TẠM = 53/621 — CHƯA CHỐT** (run 294 đang chạy, finished NULL). Số học: W293 FINAL 54/629 − prune 3568b51d (1 run / cf 8) = **53/621** (prune 8ca661ca ngoài sub-60 không đổi số) — khớp đếm sống trực tiếp (SUM + script viết mới, §3/§6). Khi run 294 xong cf-final Z: Z < 60 → **54/(621+Z)**; Z ≥ 60 → **53/621** — trừ prune thêm 661f01ed (−1/−11) nếu xảy ra trước lúc chốt; parent cộng Z lúc đóng (mẫu (h)-293).
- Neo cũ giữ: W274 47/579, W275 47/582, W276 48/588, W277 49/594, W278 50/600, W279 51/607, W280 FINAL 52/612, W281 FINAL 52/657, W282 FINAL 53/662, W283 FINAL 53/649, W284 FINAL 53/646, W285 FINAL 53/634, W286 FINAL 53/631, W287 FINAL 53/622, W288 FINAL 53/623, W289 FINAL 53/622, W290 FINAL 53/619, W291 FINAL 52/616, W292 FINAL 53/620, **W293 FINAL 54/629 (neo lịch sử; sống 53/621 sau prune 3568b51d + 8ca661ca)**.
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — xác nhận tripwire: `claimed = finished` = 0 hàng toàn bảng job `vcut-build-loop`** (COUNT trực tiếp ~17:37Z). Không query trio, không đếm phantom — không phải lần đọc backfill mới. Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire chính thức thuộc T7-294 (đếm #22 theo (q)-293); số 0 của T1-294 là xác nhận độc lập cùng định nghĩa.
- Kết quả chính (spawn): **đợt 294 = 13 spawn, sid 3353–3365** (worker run 294 fc70cee4…, COUNT = 13, min 3353, max 3365, created đều 1797183407 = 17:36:47Z). Sau sid 3334–3346 của đợt 293 có 6 sid giữa hai đợt: 3347 (parent e9b00ea1…, 16:01:06Z), 3348–3351 (parent 95f38fa4…, 16:01:22Z), 3352 (parent e033d2dd…, 16:32:38Z) — không thuộc đợt 294.
- **KHÔNG phán CA nào** (CA #131 run 293 parent đã phán (h)-293: KHÔNG TÍNH, NHẠY; CA #132 run 294 thuộc T7-294/parent). Không triple (m) mới đo được (run 294: chỉ dispatched).
- **GAP: KHÔNG sửa** (append GAP §220 thuộc T01-294). **KHÔNG sửa code.** Paths: 1 entry (chỉ LIMITS).
- **Tự khai process redirect stdout:** T1-294 không có process nền/redirect stdout nào còn sống; chỉ các lệnh exec foreground ngắn (đã kết thúc) + script đếm `/tmp/count-294-t1.py` chạy foreground, kết thúc trước khi ghi LIMITS. Không file nào của T1 sinh trước marker rồi ghi tiếp trong cửa.

## §1. Backfill lane ĐÃ ĐÓNG — xác nhận tripwire, KHÔNG đọc backfill mới

- **Quyết định (parent, (h)-293):** "Backfill: lane ĐÃ ĐÓNG; tripwire (a) đếm #21 = 0 (phantom GIỮ 3 chỉ xu hướng)".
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
| 286 | tripwire đếm #14 = 0 | 52/626 TẠM (4b8f96db prune) → FINAL 53/631 (run 286 cf-final 5; 7d25f2d2 còn nguyên lúc chốt) |
| 287 | tripwire đếm #15 = 0 | 52/617 TẠM (7d25f2d2 prune) → FINAL 53/622 (run 287 cf-final 5; fd0e55a1 còn nguyên lúc chốt) |
| 288 | tripwire đếm #16 = 0 | 52/616 TẠM (fd0e55a1 prune) → FINAL 53/623 (run 288 cf-final 7; 7b70952e còn nguyên lúc chốt) |
| 289 | tripwire đếm #17 = 0 | 52/614 TẠM (7b70952e prune) → FINAL 53/622 (run 289 cf-final 8; e3573788 còn nguyên lúc chốt) |
| 290 | tripwire đếm #18 = 0 | 52/615 TẠM (e3573788 prune) → FINAL 53/619 (run 290 cf-final 4; 73f196fd còn nguyên lúc chốt) |
| 291 | tripwire đếm #19 = 0 | 51/610 TẠM (73f196fd + 91a1de22 prune) → FINAL 52/616 (run 291 cf-final 6; 3568b51d còn nguyên lúc chốt) |
| 292 | tripwire đếm #20 = 0 | 52/616 TẠM (3568b51d + 8ca661ca chưa prune) → FINAL 53/620 (run 292 cf-final 4; 3568b51d + 8ca661ca còn nguyên lúc chốt) |
| 293 | tripwire đếm #21 = 0 | 53/620 TẠM (3568b51d + 8ca661ca chưa prune) → FINAL 54/629 (run 293 cf-final 9; 3568b51d + 8ca661ca còn nguyên lúc chốt) |
| **294 (LẦN NÀY)** | **tripwire T1 xác nhận = 0, không đọc trio** | **3568b51d + 8ca661ca ĐÃ prune → 53/621 TẠM — CHƯA CHỐT (run 294 đang chạy; hàng cũ nhất nay 661f01ed cf 11 trong sub-60)** |

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~17:37Z 13/12) — KHÔNG trộn số đọc cũ

- **Sub-60 sống = 53 run / tổng cf 621** (SUM trực tiếp + script viết mới `/tmp/count-294-t1.py` cộng tay danh sách cf khớp: n 53, sum 621, min 3, max 53). **W294 TẠM = 53/621; W293 FINAL neo lịch sử = 54/629 theo (h)-293** (chênh −1 run / −8 cf = đúng prune 3568b51d; prune 8ca661ca ngoài sub-60 không đổi số).
- Danh sách sub-60 đầy đủ (53 run, theo sched): 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17, 3616131d 12, b5bba3b2 8, a8fcddf4 6, 385dba0e 6, 8b3e3733 6, d9d86a1a 7, 51027edb 5, 8c0d9544 53, 9f3be5bc 5, 79fe2f1d 5, c7298b76 4, 07a1bc28 5, e0593b53 5, d320a4d1 5, 2537804f 7, b8267478 8, 82753cbd 4, 15156ec9 6, f8806ca7 4, **6ba26380 9**.
- **Đối chiếu so với W293 TẠM (53/620, T1-293):**
  - **Run 293 (6ba26380-3ba1-4330-978a-1c15785a5207) ĐÃ KẾT THÚC, cf-final Z = 9 < 60 — vào sub-60.** Trực tiếp: sched 1797172551 = 14:35:51Z 13/12, claimed-final 1797179540 = 16:32:20Z, finished 1797179549 = 16:32:29Z, cf 9, status **succeeded**, worker cd28cae8-ac13-4471-9ce2-5f183265b229, hist e9b00ea1-ed4f-432c-9b68-a7aa3b1e9e81, attempt 1, timeout false. Events run 293 (5): dispatched 15466 @14:35:51.061164Z; requeued_after_restart 15476 @16:02:56.320724Z; dispatched 15477 @16:02:56.428504Z; reattached_after_restart 15478 @16:02:56.474980Z; succeeded 15482 @16:32:29.995598Z. **CA #131 parent đã phán KHÔNG TÍNH (NHẠY) ở (h)-293 — khớp từng số (sched/claimed/finished/cf/hist).**
  - Danh sách sống = 53 run của T1-293 trừ 3568b51d 8 (prune) cộng 6ba26380 9 ở cuối. Số học: 620 − 8 + 9 = **621**, 53 − 1 + 1 = **53**; neo W293 FINAL = 620 + 9 = 629 / 54 run (trước prune) — KHỚP.
  - Prune: **3568b51d ĐÃ BỊ PRUNE và 8ca661ca ĐÃ prune** (cả hai còn nguyên lúc parent chốt W293 16:33Z theo (h)-293, đã mất lúc T1-294 đọc ~17:37Z; thời điểm prune chính xác không đo được từ muse.db). 12 hàng cũ nhất: 661f01ed 1796578551 cf 11 / 01f9f23f 1796589351 cf 4 / d93170b1 1796600151 cf 7 / fa6949e4 1796610951 cf 7 / be881850 1796621751 cf 6 / 22eb6192 1796632551 cf 65 / 3e98bcf4 1796643351 cf 76 / 141d2dde 1796654151 cf 10 / 572f86ef 1796664951 cf 12 / 5d8d1aaa 1796675751 cf 12 / 88536d4e 1796686551 cf 17 / 31ae1aea 1796697351 cf 64. **Cảnh báo: prune kế tiếp chạm 661f01ed (cf 11, trong sub-60); nếu trước lúc parent chốt W294: −1 run / −11 cf (53/(610+Z) nếu Z < 60; 52/610 nếu Z ≥ 60). Caveat snapshot: W293 FINAL 54/629 giữ neo lịch sử dù prune đã xảy ra.**
  - **Không run trung gian giữa 293 và 294** (sched ≥ 1797172551 chỉ có run 293 + run 294).
  - **W294 TẠM = 53/621, CHƯA CHỐT:** run 294 đang chạy. Z < 60 → **54/(621+Z)**; Z ≥ 60 → **53/621** — trừ prune 661f01ed (−1/−11) nếu tới trước lúc chốt; parent chốt lúc đóng. T1 kiểm lại ngay trước .done (§7).
- **Query sub-60 KHÔNG lọc status** (cf = finished − claimed, 0 ≤ cf < 60): 53 hàng (49 succeeded + 2 timeout b02b0c7d/d06e2124 cf 14/13 + 2 failed 3f94e90c cf 9, 8c0d9544 cf 53).
- **Run 294 (e1de9f3d-f816-461e-99f3-d65f879d0e5e, sched 1797183351 = 17:35:51Z 13/12) ĐANG CHẠY lúc nộp:** started = sched 17:35:51Z, claimed 1797183351 = 17:35:51Z, finished NULL, status running, worker_agent_id fc70cee4-708b-48ba-aacd-93bd259c5537 (khớp requester id brief T1), hist NULL, attempt 1, timeout false. 1 event: dispatched 15487 @17:35:51.035743Z.
- **F-269-T1-3 (guard bundle lỗi thời — THEO DÕI):** T1-294 KHÔNG kiểm dist (ngoài brief). **VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf — giữ như T1-255 → T1-293.
- **Neo 293 đối chiếu (md5 trên đĩa):** 54.961 B / `7f448576`; W293 FINAL = 54/629 theo §14.2 (h)-293; (q) T10-293 = 118, (q) parent-293 = 119.

## §4. Quan sát mới trong lần đọc này (boot + worker)

- **Boot mở đợt:** btime 1797183305 = 17:35:05Z, boot_id d67b0731-22cb-4518-9e6b-0ed344bd6fcf (kiểm trực tiếp `uptime -s` + /proc/stat btime + boot_id ~17:36Z). Boot bắt đầu 46 giây trước sched run 294, sau aggregate 293 mtime 16:33:56Z — tức boot trước (c97ba2d7, btime 16:02:12Z theo aggregate 293) đã chết trong (16:33:56Z, 17:35:05Z]; nếu chết đúng 17:35:05Z thì sống 5.573 s. T1 không đánh số/phán reboot này; thuộc T2/T5/T56/parent.
- **WORKER ĐỔI MUỘN — chỉ ghi số đo, KHÔNG phán chuỗi (T7-294/parent quyết):** run 293 worker cuối cd28cae8… / hist e9b00ea1… (worker gốc lúc T1-293 đọc); run 294 worker fc70cee4… / hist NULL lúc chạy.
- **(m) — KHÔNG triple mới:** run 294 chỉ dispatched 15487; 0 requeue/reattach. Thuộc T2-294/parent.
- Không run vcut-build-loop mới nào vào sub-60 kể từ lần đọc này ngoài run 294 (còn chạy).

## §5. Kiểm các đính chính (p)-293 liên quan T1

- **(h)-293/(p)(14)-293 W293 FINAL 54/629 — XÁC MINH TRỰC TIẾP run 293, NEO ĐỨNG:** cf-final 9, succeeded, sched/claimed/finished/worker/hist khớp (§3); 620 + 9 = 629. Sống nay 53/621 do prune sau chốt — không phải sai neo. **Không còn nợ.**
- **(h)-293 tripwire đếm #21 = 0 — XÁC NHẬN ĐỘC LẬP:** tripwire T1-294 = 0 (§1). Lane ĐÃ ĐÓNG đứng.
- **(q)-293 "3568b51d sắp bị prune" — ĐÃ XẢY RA** (kèm 8ca661ca; §3). Cảnh báo kế tiếp: 661f01ed cf 11 (§3).
- **(p)(12)-293 gate mọi đường marker — T1-294 GIỮ VÀ MỞ RỘNG theo brief:** mọi lần ghi gate-check `|| exit 1` kiểm **20 đường marker** (5 gốc × DECODE/W1 × ACTIVE/MEASURING) trong cùng lệnh (§6).
- **(p)(8)-293 tự khai process redirect stdout — T1-294 ĐÃ KHAI** (đầu file): không process nền/redirect nào còn sống.
- Đính chính (p)-293 khác không thuộc T1 — không kiểm lại (ngoài brief).

## §6. Spawn đợt 294 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 294 = 13 (sid 3353–3365).** Worker run 294 (fc70cee4-708b-48ba-aacd-93bd259c5537) COUNT = 13, min 3353, max 3365, created đều 1797183407 = 17:36:47Z. Sau 3334–3346 của đợt 293 có 6 sid giữa hai đợt: 3347 (parent e9b00ea1…, 1797178866 = 16:01:06Z), 3348–3351 (parent 95f38fa4…, 1797178882 = 16:01:22Z), 3352 (parent e033d2dd…, 1797179558 = 16:32:38Z), không thuộc đợt 294. T1-294 là một trong 13 spawn (chỉ đếm + min/max).
- Query 1 (run sched ≥ 1797172551): run 293 succeeded cf 9; run 294 e1de9f3d running (started = claimed = sched, finished/hist NULL, worker fc70cee4).
- Query 2 (sub-60, không lọc status, 0 ≤ cf < 60): 53 hàng, cf 3–53, tổng 621 (script viết mới `/tmp/count-294-t1.py` cộng tay khớp: n 53, sum 621).
- Query 2b (SUM độc lập): count 53, sum cf 621, min 3, max 53 — khớp Query 2 và script.
- Query 3 (tripwire): `claimed = finished` toàn bảng job = 0.
- Query 4 (events run 293 + 294): run 293 dispatched 15466 + requeued 15476 + dispatched 15477 + reattached 15478 + succeeded 15482; run 294 dispatched 15487 (§3).
- Query 5 (12 hàng cũ nhất): 661f01ed 1796578551 → 31ae1aea 1796697351; 3568b51d + 8ca661ca đã mất (§3).
- Query 6 (spawn): COUNT 13, min 3353, max 3365; sid 3340–3365 xác nhận 6 sid 3347–3352 thuộc parent khác.
- Giờ kiểm bằng script python3 datetime UTC từ epoch. Giới hạn: muse.db chỉ SELECT; không audit history cho job_runs; prune sau lúc đọc không thấy được — kiểm lại ngay trước .done (§7).
- **Gate trước mọi lần ghi:** mọi lần ghi của T1-294 chạy trong cùng lệnh shell với gate-check kiểm **20 đường marker** DECODE/W1 (`{repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round294-t4} × {DECODE,W1} × {ACTIVE,MEASURING}`, hidden_files = `~/workspace/goals/capcut-clone-video-editor/hidden_files`) với `|| exit 1` thật sự (bài học đợt 274 + 289 (p)(9)). Kiểm lúc bắt đầu ~17:37Z: cả 20 marker absent, round-in-progress.md không tồn tại. KHÔNG PUSH. KHÔNG sửa code/GAP.

## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (script đếm /tmp/count-294-t1.py + LIMITS bản này): gate-check 20 marker `|| exit 1` trước khi ghi trong cùng lệnh; size/md5/mtime ở báo cáo cuối của T1. Không marker DECODE/W1 lúc ghi (nếu BLOCKED lệnh ghi đã không chạy).**
- **Kiểm cuối trước .done: xem báo cáo cuối của T1 (sub-60/run 294/hàng cũ nhất/tripwire/spawn kiểm lại; nếu số đổi LIMITS sẽ sửa trong lệnh gate-check `|| exit 1` riêng trước paths/.done).**
- **Lần ghi cuối (paths + .done): SAU lần sửa LIMITS cuối, lệnh gate-check 20 marker `|| exit 1` riêng; kiểm lại marker ngay sau ghi (kết quả ở báo cáo cuối).**
- **Trạng thái chốt: W293 FINAL 54/629 neo lịch sử (run 293 cf-final 9; 3568b51d + 8ca661ca ĐÃ prune sau chốt, sống 53/621); W294 TẠM 53/621 (run 294 đang chạy lúc nộp) — công thức 54/(621+Z) nếu Z < 60, 53/621 nếu Z ≥ 60, trừ prune 661f01ed (−1/−11) nếu xảy ra trước lúc chốt; parent chốt lúc đóng. Backfill lane ĐÃ ĐÓNG, tripwire = 0. Nộp TRƯỚC FREEZE 19:35Z. KHÔNG có F tự báo nếu mọi lần ghi CLEAR như gate-check đã ghi.**
