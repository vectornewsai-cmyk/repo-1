# PHASE9 ROUND 274 — T1 LIMITS (backfill lane ĐÃ ĐÓNG — KHÔNG đọc mới + sub-60 W274 TẠM 46/567 CHƯA CHỐT + F-274-T1-1)

- Luồng: T1 — backfill lane ĐÃ ĐÓNG (parent quyết ở (h)-272) + sub-60 W274 + spawn đợt 274.
- Đọc mới: **~05:41–05:44Z 11/12/2026** (muse.db trực tiếp, `scheduler.job_runs` + `scheduler.events` + `agent.subagent_spawns`).
- Boot lúc mở đợt **#260 ĐÃ KIỂM CHỨNG** (btime 1796965661 = 05:07:41Z, boot_id f4abdf9b-baed-40e1-aa40-66cfa48b0f25 — T1 xác minh trực tiếp /proc/stat + uptime -s + boot_id lúc ~05:41Z, KHỚP brief từng ký tự boot_id; reboot #79 #259→#260 ~28 phút TRƯỚC khi đợt mở). **T1 KHÔNG phán reboot #79 THẬT/KHÔNG — parent quyết** (tiền lệ #58–#78: parent phán ở §14.2).
- Kết quả chính (backfill): **LANE ĐÃ ĐÓNG — KHÔNG đọc backfill mới đợt này** (không query trio, không đếm phantom, không đếm `claimed = finished` — xem §1). Chuỗi lần đọc backfill dừng ở #20 (đợt 272). Tripwire (a) đã giao T7 từ đợt 273; đếm tripwire #1 ở (h)-273 = 0.
- Kết quả chính (sub-60): **W274 TẠM = 46 run / tổng cf 567 — CHƯA CHỐT** (run 274 đang chạy, finished NULL). Thành phần đổi so với W273-FINAL (47/572, (h)-273): **−94cbe5fa (cf 5, ĐÃ BỊ PRUNE)**. Khi run 274 xong với cf-final Z: nếu Z < 60 thì W274 = 47/(567+Z), nếu Z ≥ 60 thì W274 = 46/567 — trừ prune thêm nếu có.
- **F-274-T1-1 (CAVEAT — snapshot W273-FINAL không xác minh được thời điểm prune):** 94cbe5fa bị prune trong cửa ~02:44Z (T1-273 đọc, còn hàng) → ~05:41Z (T1-274 đọc, 0 hàng) — cửa này BAO TRÙM giờ parent đóng 273 (~05:31Z, aggregate mtime 05:31:31Z). Nếu prune xảy ra TRƯỚC khi parent tính W273 FINAL thì snapshot thật lúc đóng là **46/567**; nếu prune xảy ra SAU thì **47/572** của parent đứng. Không xác định được (prune không để lại dấu vết). Neo W273 GIỮ 47/572 theo (h)-273 trừ khi parent quyết khác.
- Kết quả chính (spawn): **đợt 274 = 14 spawn, sid 3047–3060** (kiểm lần 1 ~05:42Z — kiểm lại trước .done, xem §7).
- **KHÔNG phán CA nào** (CA thuộc T7/parent; T1 chỉ ghi số đo trực tiếp). Không có triple (m) mới đo được trong lần đọc này (run 274: chỉ dispatched).
- **GAP §112: KHÔNG sửa.** §112 vẫn là snapshot lịch sử đợt 183; không số nào đổi theo đợt 274; việc đóng lane backfill đã ghi trong aggregate (h)-272, không phải số GAP. Paths đợt này: 1 entry (chỉ LIMITS).

## §1. Backfill lane ĐÃ ĐÓNG — ghi nhận trạng thái, KHÔNG đọc mới

- **Quyết định (parent, (h)-272 — T1 kiểm trực tiếp trên đĩa đợt 273; T1-274 trích lại, không đo lại):** aggregate `docs/PHASE9_ROUND272_LIMITS.md` 96.674 B / md5 `d112fe09ed0aad9d0d468a5dd2c014a8`, dòng 177: "**Backfill: parent ĐÓNG LANE sau đọc #20** (chấp nhận đề xuất T1 — trio 0/3, xác nhận lần thứ 2 liên tiếp; claimed = finished = 0 hàng toàn bảng; revert không còn kiểm chứng được trên bất kỳ run trio nào; phantom GIỮ 3 chỉ còn là xu hướng, không đếm riêng)". (q)-272 nhắc lại: "T1-273: backfill lane ĐÃ ĐÓNG (xem (h)); tripwire giao T7."
- **Tripwire đã giao T7 (từ đợt 273):** T7 thêm `SELECT count(*) ... WHERE worker_claimed_at_utc = finished_at_utc` (1 COUNT của `claimed = finished`) vào mỗi lần đọc CA; nếu > 0 thì báo ngay parent (FILL #3 tiềm năng). Đếm tripwire #1 ở (h)-273 = **0** (claimed = finished = 0 hàng toàn bảng; phantom GIỮ 3 chỉ còn là xu hướng). T1-274 KHÔNG tự đếm lại tripwire này — đó là việc của T7-274 từ đợt này.
- **KHÔNG đọc backfill mới đợt này (theo brief T1-274):** T1-274 KHÔNG query trio (356a3fa1/add274a7/99f456df), KHÔNG đếm phantom, KHÔNG đếm `claimed = finished` toàn bảng. Các query job_runs/events đợt này chỉ phục vụ sub-60 + prune của thành viên sub-60 (94cbe5fa) + run 274 — không phải lần đọc backfill #21. Không mở lại lane.
- **Trạng thái đóng ghi nhận lần cuối (từ đọc #20, T1-272 — không đo lại):** trio 0/3; `claimed = finished` = 0 hàng toàn bảng; phantom GIỮ 3 (chỉ còn là xu hướng, không đếm riêng từ đợt này). Mọi khẳng định về trio/phantom/`claimed = finished` trong file này đều là TRÍCH LẠI từ (h)-272/(h)-273/T1-272, không phải số đo mới của T1-274.

## §2. Dòng thời gian cập nhật — chuỗi lần đọc backfill dừng ở #20

| Giai đoạn | Trạng thái claimed trio | Số đọc | Phantom | Sub-60 (run / tổng cf) |
|---|---|---|---|---|
| ≤ đợt 228 (~04/12) → đợt 245 (đọc ~17:47Z 06/12) | **ĐIỀN** (= finished, cf 0) | ≥ 18 lần đọc, ổn định ~2+ ngày | 18 | 24 (gồm trio cf 0) |
| Đợt 246 (đọc ~23:44Z 06/12) | **NULL — REVERT #1** | 1 | 21 | 22 |
| Đợt 247 → 252 (đến đọc 17:44Z 07/12) | **NULL**, ổn định ~18h | 7 lần đọc | 21 | — (252: 24 / —) |
| Đợt 253 (đọc 20:39Z 07/12) | **ĐIỀN LẠI** (= finished, cf 0) — FILL #2 | 1 lần đọc duy nhất | 18 | 28 |
| Đợt 254 (đọc 23:44Z 07/12) | **NULL — REVERT #2** | 1 | 21 | 26 / 233 |
| Đợt 255 → 266 (đọc #4 → #15) | **NULL, vẫn đứng** | 12 lần đọc | 21 → 12 | 27/250 → 35/433 |
| Đợt 267 (không có file T1-267 trên đĩa — lần đọc T1 đợt 267 không nộp cờ) | (không đo được) | — | — | — |
| Đợt 268 (đọc ~17:43Z 09/12 — lần #16) | **NULL, vẫn đứng** | 1 | **10** (prune e1ff514b + fa7639b2) | **37 / 450** |
| Đợt 269 (đọc ~02:43Z 10/12 — lần #17) | **NULL trên 2 run còn lại; 356a3fa1 ĐÃ PRUNE** | 1 | **7** (prune 3847d82f + 356a3fa1 + 320439ef) | **40 / 487** (lúc đọc; cuối đợt thật 41 / 495) |
| Đợt 270 (đọc ~08:52Z 10/12 — lần #18) | **NULL trên 1 run còn lại; add274a7 ĐÃ PRUNE** | 1 | **5** (prune add274a7 + e0389492) | **42 / 504** (lúc đọc; cuối đợt thật 43 / 517) |
| Đợt 271 (đọc ~14:41Z 10/12 — lần #19) | **KHÔNG KIỂM CHỨNG ĐƯỢC (trio 0/3; 99f456df ĐÃ PRUNE)** | 1 | **3** (prune 99f456df + 54b0e78e) | **44 / 529** (lúc đọc; cuối đợt parent-final 45 / 543) |
| Đợt 272 (đọc ~20:42Z 10/12 — LẦN #20, LẦN CUỐI) | **KHÔNG KIỂM CHỨNG ĐƯỢC (trio 0/3, xác nhận lần 2) — T1 ĐỀ XUẤT ĐÓNG, parent CHẤP NHẬN ở (h)-272** | 1 | **3** (GIỮ — prune c3b5a9be, không phải phantom) | **45 / 543 TẠM** (lúc đọc; cuối đợt parent-final **46 / 554**) |
| **Đợt 273 (LANE ĐÃ ĐÓNG, KHÔNG ĐỌC BACKFILL MỚI)** | **(không đọc — chuỗi dừng ở #20)** | — | **(không đếm riêng; tripwire giao T7, đếm #1 = 0)** | **46 / 555 TẠM** (lúc đọc; cuối đợt parent-final **47 / 572**) |
| **Đợt 274 (LẦN NÀY — LANE ĐÃ ĐÓNG, KHÔNG ĐỌC BACKFILL MỚI)** | **(không đọc — chuỗi dừng ở #20)** | — | **(không đếm riêng; tripwire giao T7)** | **46 / 567 TẠM — CHƯA CHỐT (run 274 đang chạy)** |

- Dòng thời gian các đợt trước lấy từ T1-273 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-273 bản parent thật đã xác minh md5).

## §3. Đếm lại sub-60 bằng lần đọc mới nhất (~05:41–05:44Z 11/12) — KHÔNG trộn số đọc cũ

- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 46 run / tổng cf 567 (TẠM — CHƯA CHỐT).** Cộng tay kiểm lại bằng python3 trên 46 số hạng = **567** — KHỚP query; SUM query trực tiếp trong muse.db cũng ra **46 / 567** (xác nhận độc lập, không phụ thuộc chép tay).
- Danh sách sub-60 đầy đủ (46 run, theo sched): 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, b02b0c7d 14, 51ca0c5c 3, d06e2124 13, 25ea70fc 13, 9ea808fb 11, a683f8d1 8, 3f94e90c 9, 3c285ee6 13, 8b061543 12, c96e34e4 14, 02af67d7 9, 3cd3efbc 11, 1c04f90e 9, 99c0263c 17.
- **Đối chiếu thay đổi so với W273-FINAL (47 / 572, (h)-273) — giải thích đầy đủ, từng số đều có bằng chứng đọc trực tiếp lần này:**
  - − **94cbe5fa (cf 5): ĐÃ BỊ PRUNE khỏi `job_runs`** (query theo run_id = 0 hàng lúc ~05:42Z; kiểm thêm events = 0 hàng — cả events gốc cũng bị prune). 94cbe5fa là hàng CŨ NHẤT còn lại của job lúc T1-273 đọc (sched 1796351751) — prune đi theo thứ tự cũ-trước, đúng mẫu các đợt trước. Hàng cũ nhất còn lại nay là 70303ecd (sched 1796362551). Prune xảy ra trong khoảng ~02:44Z 11/12 → ~05:41Z 11/12 (~2h57m) — cửa này BAO TRÙM giờ parent đóng 273 (~05:31Z, aggregate mtime 05:31:31Z) nên không xác định được prune trước hay sau giờ đóng (xem F-274-T1-1).
  - Kiểm số học: 572 − 5 = **567**; 47 − 1 = **46** — KHỚP.
  - **Không có run trung gian nào giữa run 273 và run 274** (kiểm trực tiếp: sched trong (1796956551, 1796967351] chỉ có run 274) — khác đợt 273 có 1c04f90e chen giữa.
  - **W274 TẠM = 46 / 567** (đừng lấy nhầm W273-FINAL = 47/572 — hai số gần nhau nhưng thành phần khác: W274-tạm = W273-FINAL − 94cbe5fa).
  - **W274 CHƯA CHỐT:** run 274 (3616131d, sched 1796967351) đang chạy (started = claimed = sched, finished NULL, status running — xem §4). Khi run 274 xong với cf-final Z: nếu Z < 60 thì **W274 = 47/(567+Z)**, nếu Z ≥ 60 thì **W274 = 46/567** — trừ prune thêm nếu có; parent cộng Z lúc đóng (cùng mẫu parent cộng run 273 cf 17 vào W273 ở (h)-273).
  - **Về chỉ dẫn "nộp đủ 3 cờ TRƯỚC FREEZE" trong brief T1-274 (xung đột với việc đọc sau khi run 274 đã xong):** theo mẫu 271/272/273, run N chỉ xong ~2 phút SAU khi T10-N đóng — tức SAU khi T1 nộp — nên không thể vừa đọc sau khi run xong vừa nộp trước FREEZE ~07:35:51Z. T1 nộp số TẠM + công thức chốt ở đây để parent cộng Z lúc đóng, đúng mẫu (h)-273; T1 kiểm lại trạng thái run 274 ngay trước khi tạo .done (§7) và nếu run xong trước giờ đó thì đọc lại toàn bộ và chốt FINAL trong file này.
  - **F-274-T1-1 (CAVEAT — xem đầu file):** snapshot W273-FINAL lúc parent đóng không xác định được (94cbe5fa bị prune trong cửa bao trùm giờ đóng); W273 = 47/572 của parent ĐÚNG theo định nghĩa đã dùng (T1-273 đọc tạm 46/555 + run 273 cf 17). T10-274 dùng neo W273 = **47/572** theo (h)-273; nếu parent quyết snapshot thật lúc đóng là 46/567 (hoặc khác) thì neo đổi — T1 ghi rõ để parent quyết, KHÔNG tự sửa neo.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3): query lần này trả đúng 46 hàng (41 succeeded + 4 timeout c1d8e8b8/8bdc2bf4/b02b0c7d/d06e2124, cf 18/17/14/13 + 1 failed 3f94e90c cf 9). Số W274-tạm đứng: **46/567**.
- **Run 274 (3616131d-350d-49b2-9db0-b6fde5995f67, sched 1796967351 = 05:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched 1796967351, finished NULL, status running, worker_agent_id a23cbea9-e0fb-4de6-a699-22451277a042 (parent/main agent — chính lượt này, khớp session context của T1), worker_history_agent_id NULL, attempt 1, worker_execution_timed_out = false. 1 event lúc đọc: dispatched 14897 @05:35:51.207Z. **CA của run 274 thuộc T7-274/parent khi run kết thúc ((q)-273 giao T7-274 phán CA #112).** Run 274 là run DUY NHẤT của job còn finished NULL lúc đọc (kiểm trực tiếp — không có run treo/kẹt nào khác).
- **6 hàng cũ nhất còn lại của job (theo sched — chỉ để xác nhận thứ tự prune cũ-trước, KHÔNG phải đếm phantom):** 70303ecd 1796362551 / 68223e3e 1796373351 / 9b388b86 1796384151 / 7fc40a80 1796394951 / e0a643e7 1796405751 / c2d2b185 1796427351. T1-274 KHÔNG kiểm claimed/finished của các hàng này và KHÔNG đếm phantom (lane backfill đã đóng).
- **F-273-T1-2 (caveat W272 — ĐÃ ĐƯỢC PARENT GHI NHẬN ở (h)-273, KHÔNG còn nợ mới):** neo W272 GIỮ 46/554 theo (h)-272. F-274-T1-1 là caveat cùng mẫu cho W273 — parent quyết.
- **F-269-T1-3 (guard QY2RDq0S lỗi thời — THEO DÕI):** parent (j)-270 quyết guard bundle MỚI là DSS_eF7i (thay QY2RDq0S); T1-274 KHÔNG kiểm lại dist đợt này (ngoài brief — thuộc P4-274). **F-269-T1-3 VẪN MỞ (theo dõi).**
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255 → T1-273 để số so sánh được.
- **Neo 273 đối chiếu (theo brief + aggregate đã xác minh md5):** r273 = 14/31/31/29; 204–273 = 889/3.507/3.265/3.218; (q) parent-273 = 79 — T1 dùng đúng các số này làm neo (lấy từ §14.2-273 parent thật, aggregate 91.204 B / md5 `2785ec8d`, kiểm trực tiếp trên đĩa trước khi đọc).

## §4. Quan sát mới trong lần đọc này (boot + worker + reboot #79)

- **REBOOT #79 (#259 → #260, btime 1796965661 = 05:07:41Z; #259 sống 03:06:26Z → 05:07:41Z = 7.275 s):** boot lúc mở đợt theo brief là #260 — T1 xác minh trực tiếp lúc ~05:41Z: btime 1796965661, boot_id f4abdf9b-baed-40e1-aa40-66cfa48b0f25, `uptime -s` 05:07:41, `who -b` "Dec 11 05:07" (làm tròn phút) — KHỚP brief (boot_id từng ký tự; btime đo trực tiếp 05:07:41Z, brief ghi "05:07:41Z" — khớp từng giây; boot_id là định danh quyết định). Reboot #79 xảy ra ~28 phút trước khi đợt 274 mở (05:35:51Z). **T1 KHÔNG phán reboot #79 THẬT/KHÔNG — parent quyết** (tiền lệ #58–#78: parent phán ở §14.2). (p)(21)-273 đã ghi reboot #79 xảy ra sau khi T10-273 đóng (05:00:50Z); T1-274 xác minh boot #260 vẫn sống lúc mở đợt 274.
- **/tmp WIPE #26 sau #79:** /tmp lúc ~05:42Z chỉ còn 4 thư mục hệ thống (.ICE-unix, .X11-unix, .XIM-unix, .font-unix — đều tạo 05:07Z, theo boot) + rr273-count-draft.py (10.293 B, tạo 05:19Z — do chính parent tạo SAU boot trong lúc đóng 273). Không còn file nào từ boot #259 trở về trước.
- **WORKER ĐỔI MUỘN — T1 chỉ ghi số đo, KHÔNG phán chuỗi (T7-274/parent quyết):**
  - Run 274 (3616131d): worker **a23cbea9…** (parent/main agent) / hist **NULL** lúc đang chạy — giống run 269/270/271/272/273 lúc T1 đọc khi chúng đang chạy (hist NULL khi đang chạy, NON-NULL sau khi kết thúc — mẫu "hist được điền lúc run KẾT THÚC" được củng cố thêm một quan sát, vẫn chỉ ghi nhận, KHÔNG kết luận cơ chế).
  - T1 KHÔNG suy diễn cơ chế (không có bảng audit/version history; không đọc được code scheduler — cùng giới hạn như T1-255 §6), KHÔNG tự nối chuỗi.
- **(m) — KHÔNG có triple mới đo được:** run 274 chỉ có dispatched 14897 lúc đọc; 0 event requeue/reattach. (m) thuộc T2-274/parent.
- **Events trong cửa sổ đợt 274 [05:35:51Z, ~05:44Z] (lúc đọc):** dispatched 14897 @05:35:51Z cho run 274. Không có run vcut-build-loop nào khác requeue/reattach trong cửa sổ. Không có run nào khác có sched trong (1796956551, 1796967351] ngoài run 274 (kiểm trực tiếp — Query 5).
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc này ngoài run 274 (run 274 còn chạy, chưa vào danh sách).

## §5. Kiểm các đính chính (p)-273 liên quan T1

- **(p)(11)-273 (W273 TẠM 46/555 — FINAL 47/572) — XÁC MINH TRỰC TIẾP:** run 273 (99c0263c) trong danh sách sub-60 lần này với cf-final 17, status succeeded — KHỚP (h)-273; công thức 555 + 17 = 572 đứng (trừ prune 94cbe5fa cf 5 xảy ra trong cửa sau đó — xem F-274-T1-1). **Không còn nợ.**
- **(p)(21)-273 (reboot #79 sau khi T10-273 đóng) — XÁC MINH TRỰC TIẾP:** boot #260 (btime 1796965661 = 05:07:41Z, boot_id f4abdf9b…) vẫn sống lúc T1 đọc ~05:41Z; /tmp WIPE #26 xác nhận. **Không còn nợ.**
- **(p)(17)-272 / (p)(9)-272 (caveat F-272-T1-2) — ĐÃ ĐƯỢC PARENT GHI NHẬN ở (h)-273, KHÔNG còn nợ mới;** F-274-T1-1 là caveat cùng mẫu cho W273 — parent quyết.
- Các đính chính (p)-273 khác không thuộc lane T1 (T2 (m) 139/169, trigger đồng hồ (f)-266, lệch FPS P1/P4, gen 25, GAP §199, gap 1.802,720 s, 4 tự báo ghi-trong-cửa, P3 >3×/>4×, E-247, W1-head, manifest P1 thiếu midresO, T56 §10.1, T4 §10, P1 dist/, T10-273 không spawn closer đua, .done sau LIMITS, P4 footer stale, nháp prep head2, (q)-273 giao sai, reboot #79) — T1-274 không kiểm lại (ngoài brief).

## §6. Spawn đợt 274 + bằng chứng + phương pháp (để parent/T10 kiểm lại)

- **Spawn đợt 274 = 14 (sid 3047–3060; kiểm lần 1 ~05:42Z — kiểm lại trước .done, xem §7).** Worker run 274 (a23cbea9-e0fb-4de6-a699-22451277a042) spawn 14 lần (`agent.subagent_spawns` COUNT = 14 theo parent_agent_id, min 3047, max 3060). sid 3046 thuộc parent khác (không phải worker đợt 274) — khoảng trống 1 sid giữa 273 (3032–3045) và 274 (3047–3060), cùng mẫu đợt 272→273 (3031 trống). T1-274 = một trong 14 spawn (sid trong khoảng 3047–3060 — T1 chỉ đếm + kiểm min/max, không đọc tên từng spawn, theo tiền lệ T7-270).
- Query 1 (run 274): `scheduler.job_runs WHERE scheduled_for_utc = 1796967351` — 1 hàng: 3616131d running (started = claimed = sched, finished NULL, hist NULL, worker a23cbea9).
- Query 2 (sub-60, KHÔNG lọc status): 46 hàng, cf 3–50, tổng 567 (python3 khớp: 46 số hạng, tổng 567).
- Query 2b (SUM độc lập): `sum(finished-claimed) = 567, count = 46` — khớp Query 2.
- Query 3 (prune 94cbe5fa): `WHERE run_id LIKE '94cbe5fa%'` — 0 hàng job_runs; events = 0 hàng.
- Query 4 (events run 274): dispatched 14897 @05:35:51.207Z.
- Query 5 (run sched trong (1796956551, 1796967351]): chỉ run 274.
- Query 6 (6 hàng cũ nhất job vcut-build-loop): 70303ecd 1796362551 / 68223e3e 1796373351 / 9b388b86 1796384151 / 7fc40a80 1796394951 / e0a643e7 1796405751 / c2d2b185 1796427351 — hàng cũ nhất còn lại SAU 94cbe5fa (1796351751) → prune chạm đúng 1 hàng cũ nhất, mẫu cũ-trước.
- Query 7 (run finished NULL của job): chỉ run 274 (3616131d, running).
- Query 8 (spawn): `agent.subagent_spawns WHERE parent_agent_id = 'a23cbea9-...'` — COUNT 14, min 3047, max 3060 (kiểm lần 1 ~05:42Z; kiểm lại trước .done).
- Query 9 (xác minh neo 273): aggregate 91.204 B / md5 `2785ec8d` — (h)-273 (W273 FINAL 47/572; backfill ĐÓNG; tripwire (a) đếm #1 = 0; CA #110/#111 KHÔNG TÍNH), (q)-273 ((q) parent-273 = 79; T7-274 phán CA #112; T1-274: sub-60 W274 + backfill lane ĐÃ ĐÓNG); (p)(21)-273 (reboot #79, boot #260).
- Giờ run kiểm trực tiếp bằng `date -d @<epoch>` (UTC) lần này: sched run 274 05:35:51Z; btime #260 05:07:41Z; sched run 273 02:35:51Z.
- Dòng thời gian các đợt trước lấy từ T1-273 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-273 bản parent thật đã xác minh md5). Btime #259 lấy từ (b)-273/T1-273 (03:06:26Z) — T1 ghi rõ đây là số đo trực tiếp đợt trước, không đo lại.
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Cơ chế prune không xác định được (chỉ ghi mẫu cũ-trước); cơ chế revert vẫn theo H1 (khả thi nhất, chưa chứng minh) ở T1-255 §5 — nay không còn kiểm chứng được qua trio (lane đã đóng), không kết luận cơ chế mới. Cùng giới hạn áp dụng cho worker_history: không xác định được thời điểm field được điền hay ngữ nghĩa chính xác của nó — chỉ ghi số đo trực tiếp. Thời điểm prune 94cbe5fa không xác định được (không để lại dấu vết) — xem F-274-T1-1.
- **Gate trước mọi lần ghi vào repo-1:** kiểm trực tiếp đĩa lúc 05:40:30Z (lúc bắt đầu — chưa có marker DECODE/W1 sống; round-in-progress.md KHÔNG tồn tại; find maxdepth 2 không thấy file DECODE-MEASURING/W1-ACTIVE nào) và 05:46:37Z (ngay trước khi ghi LIMITS — CLEAR, không có file DECODE-MEASURING nào; round-in-progress.md KHÔNG tồn tại). **Lần ghi 1 (LIMITS): gate-check 05:46:37Z — CLEAR; kiểm lại marker ngay sau khi ghi (xem §7).** Lần ghi 2 (sửa §7 chốt — mục này): gate-check trước khi sửa, xem §7. Lần ghi 3 (paths + .done) chỉ ghi SAU lần sửa §7 cuối cùng + kiểm lại marker ngay sau khi ghi. Mọi đo đạc dùng muse.db trực tiếp (chỉ đọc). KHÔNG PUSH. KHÔNG sửa code sản phẩm.
## §7. Gate-check sau khi ghi LIMITS + trạng thái chốt (cập nhật ở lần kiểm cuối trước .done)

- **Lần ghi 1 (LIMITS): gate-check 05:46:37Z — CLEAR; birth 05:47:52.077844387Z, mtime 05:47:52.077844387Z, size 22.981 B, md5 `e263f8bc634046911cc3b8f1dae78e0b`. Kiểm lại marker ngay sau khi ghi (05:47:58Z): KHÔNG có file DECODE-MEASURING nào; round-in-progress.md KHÔNG tồn tại — LIMITS này KHÔNG rơi vào cửa DECODE nào.**
- **Lần ghi 2 (sửa §7 — mục này): gate-check 05:48:30Z — CLEAR. Kiểm cuối ~05:48Z: run 274 vẫn running (finished NULL); sub-60 đọc lại lần 2: 46/567 — KHÔNG đổi; spawn kiểm lần 2 (~05:48Z): 14, sid 3047–3060 — KHÔNG đổi. .done tạo SAU lần sửa LIMITS cuối cùng này.**
- **Lần ghi 3 (paths + .done): ghi SAU lần sửa §7 cuối cùng này; kiểm lại marker ngay sau khi ghi (xem cuối §7).**
- **Trạng thái chốt: W274 TẠM 46/567 (run 274 đang chạy lúc nộp ~05:49Z) — công thức 47/(567+Z) nếu Z < 60 đứng, parent chốt lúc đóng (cùng mẫu (h)-273). Nộp TRƯỚC FREEZE ~07:35:51Z (~1h47m dự phòng). KHÔNG có F tự báo đợt này:** 0 file trong cửa DECODE (LIMITS + sửa §7 + paths + .done đều ngoài cửa, đã xác nhận bằng kiểm marker trước và sau mỗi lần ghi).
- **Kiểm lại marker sau khi ghi paths + .done (05:49:08Z): CLEAR — không có file DECODE-MEASURING nào (cả 2 vị trí), W1-ACTIVE không tồn tại, round-in-progress.md không tồn tại; 3 cờ không rơi vào cửa DECODE nào. .done touch lại SAU lần sửa LIMITS cuối cùng này (mtime 3 cờ xem báo cáo cuối của T1).**

- 0 TBD trong file này.
