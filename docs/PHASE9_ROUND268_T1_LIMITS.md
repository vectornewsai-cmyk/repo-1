# PHASE9 ROUND 268 — T1 LIMITS (backfill claimed: lần đọc #16, theo quy tắc đứng R1–R6)

- Luồng: T1 — đọc mới backfill claimed (bàn giao parent-267; quy tắc R1–R6 đã CHẤP NHẬN ở §14.2-255, xem T1-255 §5; quy trình đọc + đếm theo đúng T1-265/T1-266).
- Đọc mới: **~17:42–17:44Z 09/12/2026** (muse.db trực tiếp, `scheduler.job_runs` + `scheduler.events`; các query chạy ~17:42–17:44Z).
- Boot lúc đọc **#242** (btime 1796837706 = 17:35:06Z, boot_id b062a815-f7c5-41fe-a1a7-28f72747e7d8 — T1 xác minh trực tiếp /proc/stat + boot_id lúc 17:41:18Z và lại lúc 17:43:28Z, KHỚP brief; xem §4). **Reboot #61 (#241 → #242) lúc 17:35:06Z, ~45 s TRƯỚC khi đợt 268 mở (17:35:51Z)** — T1 KHÔNG phán reboot #61 THẬT/KHÔNG, parent quyết.
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #16**; không có lần điền lại nào kể từ FILL #2 (đợt 253). `claimed = finished` = 0 hàng trong toàn bảng. **Phantom 12 → 10** (HAI run ĐÃ BỊ PRUNE — e1ff514b + fa7639b2, xem §3, không phải lật trạng thái). Sub-60 đo trực tiếp lần này: **37 run / tổng cf 450** (W268 — xem §3, đối chiếu đầy đủ; đừng lấy nhầm W266 = 35/433). **Run đợt 266 (b02b0c7d) đã TIMEOUT: cf 14** — CA #98 thuộc parent/T7, T1 chỉ ghi số đo. **Run đợt 267 (51ca0c5c) đã SUCCEEDED: cf 3** — CA #99 thuộc parent/T7, T1 chỉ ghi số đo.
- **LƯU Ý VỀ SỐ THỨ TỰ LẦN ĐỌC:** không có file T1-267 nào trên đĩa lúc đọc (không có `docs/PHASE9_ROUND267_T1_LIMITS.md`, không có thư mục `hidden_files/round267-*`) — lần đọc T1 của đợt 267 (nếu có) đã không nộp cờ. Lần đọc này vẫn đếm là **#16 theo bàn giao**; khoảng trống đó giải thích vì sao các delta so với T1-266 trải qua HAI đợt (267 + 268): phantom −2 (mỗi đợt prune ~1, đúng mẫu một-per-đợt) và sub-60 +2 (mỗi đợt thêm 1 run mới). T1 KHÔNG tự gán prune nào cho đợt 267 hay 268 riêng — chỉ ghi cả hai đều prune trong khoảng 11:40Z → 17:42Z 09/12.
- **PHÁT HIỆN MỚI (§4): (m) #241 triple đo trực tiếp (eids 14518/19/20, legs 51,167/51,249/51,281 ms) + #241 CHẾT ở reboot #61 (#241 sống 13.485 s) → FINAL-eligible, T2-268 phán FINAL; (m) #242 CHƯA CÓ triple (run 268 đang chạy, chưa reboot kể từ lúc mở). Worker-history: #98 (b02b0c7d) hist NON-NULL + #99 (51ca0c5c) hist NON-NULL — NHƯNG run 267 có hist NON-NULL mà KHÔNG CÓ event requeue/reattach nào (chỉ 2 event: dispatched + succeeded), và hist 10f35c97 không phải worker của bất kỳ run nào trong bảng — PHÁ VỠ tương quan "hist NON-NULL ↔ từng bị requeue" ở T1-265 §4. T1 chỉ ghi số đo, KHÔNG tự nối chuỗi, KHÔNG phán CA. F-268-T1-1: T1-266 Query 5 dùng sched sai cho run 268 (1796416551 — không phải sched của đợt 268; đúng là 1796837751, run d06e2124 ĐANG CHẠY).**
- **KHÔNG phán CA nào** (theo bàn giao: CA thuộc parent/T7; T1 chỉ ghi số đo trực tiếp).
- **GAP §112: KHÔNG còn nợ cập nhật nào — KHÔNG sửa GAP đợt này.** F-184-T1-1 (ĐÃ ĐÓNG đợt 184) + F-185-T1-1 (ĐÃ ĐÓNG đợt 185); rà lại §112 thấy mọi số vẫn là số sau gộp muộn T7 đợt 183, đúng sau đợt 266 (xem §3 cuối). Paths đợt này: 1 entry (chỉ LIMITS).

## §1. Đọc mới trực tiếp (~17:42–17:44Z 09/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run, giống hệt lần đọc #15 (11:40Z 09/12).
- So với T1-266 (đọc 11:40Z 09/12): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 266 → 268 (khoảng 11:40Z → 17:43Z, ~6h03m, không có lần điền lại).
- **KHÔNG flip → KHÔNG cần đọc lại xác nhận (R4 chỉ kích hoạt khi số lật).** Một lần đọc tươi là đủ cho lần này. (Phantom 12 → 10 và sub-60 35 → 37 là thay đổi ±2, đã giải thích đầy đủ bằng bằng chứng prune/run-mới trực tiếp ở §3 — không phải lật số theo nghĩa R4; tiền lệ T1-258 → T1-266 tương tự: phantom giảm do prune, không đọc lại lần hai.)

## §2. Dòng thời gian cập nhật — revert đứng qua lần đọc #16

| Giai đoạn | Trạng thái claimed 3 run | Số đọc | Phantom | Sub-60 (run / tổng cf) |
|---|---|---|---|---|
| ≤ đợt 228 (~04/12) → đợt 245 (đọc ~17:47Z 06/12) | **ĐIỀN** (= finished, cf 0) | ≥ 18 lần đọc, ổn định ~2+ ngày | 18 | 24 (gồm trio cf 0) |
| Đợt 246 (đọc ~23:44Z 06/12) | **NULL — REVERT #1** | 1 | 21 | 22 |
| Đợt 247 → 252 (đến đọc 17:44Z 07/12) | **NULL**, ổn định ~18h | 7 lần đọc | 21 | — (252: 24 / —) |
| Đợt 253 (đọc 20:39Z 07/12) | **ĐIỀN LẠI** (= finished, cf 0) — FILL #2 | 1 lần đọc duy nhất | 18 | 28 |
| Đợt 254 (đọc 23:44Z 07/12) | **NULL — REVERT #2** | 1 | 21 | 26 / 233 |
| Đợt 255 (đọc 02:40Z 08/12 — lần #4) | **NULL, vẫn đứng** | 1 | 21 | 27 / 250 |
| Đợt 256 (đọc 05:40Z 08/12 — lần #5) | **NULL, vẫn đứng** | 1 | 21 | 27 / 250 |
| Đợt 257 (đọc 08:40Z 08/12 — lần #6) | **NULL, vẫn đứng** | 1 | 20 (prune 221634a3) | 26 / 236 |
| Đợt 258 (đọc 11:40Z 08/12 — lần #7) | **NULL, vẫn đứng** | 1 | 19 (prune 7fd9227a) | 27 / 286 |
| Đợt 259 (đọc 14:40Z 08/12 — lần #8) | **NULL, vẫn đứng** | 1 | 19 (prune b49c280f — xem đính chính ở T1-260 §3) | 28 / 333 |
| Đợt 260 (đọc 17:40Z 08/12 — lần #9) | **NULL, vẫn đứng** | 1 | **18** (prune b49c280f) | **29 / 348** |
| Đợt 261 (đọc ~20:40Z 08/12 — lần #10) | **NULL, vẫn đứng** | 1 | **17** (prune c74077bf) | **30 / 371** |
| Đợt 262 (đọc ~23:41Z 08/12 — lần #11) | **NULL, vẫn đứng** | 1 | **16** (prune ab6aece3) | **31 / 383** |
| Đợt 263 (đọc ~02:39Z 09/12 — lần #12) | **NULL, vẫn đứng** | 1 | **15** (prune 5e330e79) | **32 / 401** |
| Đợt 264 (đọc ~05:40Z 09/12 — lần #13) | **NULL, vẫn đứng** | 1 | **14** (prune 4568858f) | **33 / 415** |
| Đợt 265 (đọc ~08:41Z 09/12 — lần #14) | **NULL, vẫn đứng** | 1 | **13** (prune 553a569c) | **34 / 427** |
| Đợt 266 (đọc ~11:40Z 09/12 — lần #15) | **NULL, vẫn đứng** | 1 | **12** (prune 0e2286e3) | **35 / 433** |
| Đợt 267 (không có file T1-267 trên đĩa — lần đọc T1 đợt 267 không nộp cờ) | (không đo được) | — | — | — |
| **Đợt 268 (đọc ~17:43Z 09/12 — LẦN NÀY, #16)** | **NULL, vẫn đứng** | 1 | **10** (prune e1ff514b + fa7639b2) | **37 / 450** |

- Lần đọc #16 là lần thứ mười ba liên tiếp ghi NULL ổn định sau REVERT #2 (255 → 256 → 257 → 258 → 259 → 260 → 261 → 262 → 263 → 264 → 265 → 266 → 268; đợt 267 không có lần đọc T1 trên đĩa). Chưa có FILL #3. Giả thuyết H1/H2/H3 ở T1-255 §5 vẫn đứng nguyên — không có bằng chứng mới nào về cơ chế trong lần đọc này (không kiểm lại events của trio vì không có thay đổi trạng thái để giải thích; R1–R6 chỉ yêu cầu đọc mới + ghi nhận).

## §3. Đếm lại bằng lần đọc mới nhất (~17:43Z 09/12) — KHÔNG trộn số đọc cũ

- **Phantom: 10** (GIẢM 12 → 10 so với 266 — do prune HAI run, KHÔNG phải lật trạng thái). started-NULL succeeded = 11 hàng = 10 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed = sched 1796373351, có dispatch event, KHÔNG phải phantom; T1 kiểm lại sched lần này: scheduled_for_utc 1796373351 = claimed). Hai run **e1ff514b VÀ fa7639b2 ĐÃ BỊ PRUNE khỏi `job_runs`** (query theo run_id = 0 hàng cả hai lúc ~17:43Z; các run 0e2286e3 / 553a569c / 4568858f / 5e330e79 / ab6aece3 / c74077bf / b49c280f / 7fd9227a / 221634a3 / 210e4d88 vẫn 0 hàng — đã prune từ trước). Cả hai đều là hai phantom CŨ NHẤT (sched đều trước 1796243751 — sched của 3847d82f, phantom cũ nhất còn lại) — prune đi theo thứ tự cũ-trước, đúng mẫu các đợt trước. Danh sách phantom đầy đủ (10 run): 3847d82f, **356a3fa1, add274a7, 99f456df** (trio), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7.
- **`claimed = finished`: 0 hàng** trong toàn bảng — không còn dấu vết nào của giá trị điền ở bất kỳ run nào.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 37 run / tổng cf 450.** Cộng tay kiểm lại: 9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17+12+50+47+15+23+12+18+14+12+6+14+3 = **450** — KHỚP query (kiểm bằng python3, 37 số hạng).
- Danh sách sub-60 đầy đủ (37 run, theo sched): c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, 7c03d959 6, **b02b0c7d 14, 51ca0c5c 3**.
- **Đối chiếu thay đổi so với T1-266 (35 / 433, đọc 11:40Z 09/12) — giải thích đầy đủ, từng số đều có bằng chứng đọc trực tiếp lần này:**
  - \+ **b02b0c7d (cf 14): run của đợt 266, TIMEOUT SAU lần đọc của T1-266** — sched 1796816151 (= 11:35:51Z 09/12), started 1796817293 (= 11:54:53Z — requeue sau reboot #59), claimed 1796827002 (= 14:36:42Z), finished 1796827016 (= 14:36:56Z), status timeout, attempt 1. Event timeout eid 14525 @14:36:56.058526Z (detail "Ran out of its 10800s time budget before finishing; steps it finished stand, the rest did not run") — finished +0,059 s sau event, cùng mẫu các đợt trước. CA #98 thuộc parent/T7 — T1 chỉ ghi số đo.
  - \+ **51ca0c5c (cf 3): run của đợt 267, SUCCEEDED** — sched 1796826951 (= 14:35:51Z 09/12), started 1796827016 (= 14:36:56Z), claimed 1796827071 (= 14:37:51Z), finished 1796827074 (= 14:37:54Z), succeeded, attempt 1. Event succeeded eid 14527 @14:37:54.499396Z (finished +0,499 s). CA #99 thuộc parent/T7 — T1 chỉ ghi số đo.
  - Không có run nào bị prune khỏi sub-60 lần này (cả 35 run cũ vẫn còn hàng — c1d8e8b8 / 8bdc2bf4 vẫn còn hàng).
  - Kiểm số học: 433 + 14 + 3 = **450**; 35 + 2 = **37** — KHỚP. Thay đổi sub-60 đợt này là do **hai run đợt 266/267 kết thúc sau lần đọc T1-266**, KHÔNG phải do trio lật (trio vẫn NULL, đóng góp 0). Hai run mới = đúng hai đợt đã trôi qua kể từ lần đọc #15 (đợt 267 không có lần đọc T1 riêng).
  - **W268 = 37 / 450** (đừng lấy nhầm W266 = 35 / 433 — bài học 257: T1-257 ghi W256 sub-60 "27/250" là SAI, đúng là 26/232).
  - Ghi nhận chéo (không phán): CA #98 (run b02b0c7d, cf 14, TIMEOUT) và CA #99 (run 51ca0c5c, cf 3, SUCCEEDED) — kết cục + verdict thuộc T7/parent. fa6949e4 (CA #79, parent-247 phán KHÔNG TÍNH) và d93170b1 (F-218 #30/(c2) #9, parent-246 phán) vẫn nằm trong danh sách sub-60 với cf 7 — không phán lại.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3): query lần này trả đúng 37 hàng (34 succeeded + 3 timeout c1d8e8b8/8bdc2bf4/b02b0c7d, cf 18/17/14) — ba run timeout, không phải lệch hệ thống. Số W268 đứng: **37/450**.
- **Run 268 (d06e2124-…, sched 1796837751 = 17:35:51Z) ĐANG CHẠY lúc nộp:** started = claimed = sched, finished NULL, status running, worker_agent_id 52422882-9b18-48f5-bfa1-93f2ebb2856f (parent/main agent — chính lượt này), worker_history_agent_id NULL — bình thường. **CA #100 = run này — CHƯA KẾT THÚC lúc nộp, parent phán sau.**
- **F-268-T1-1 (T1-266 Query 5 dùng sched SAI cho run 268):** T1-266 §3/§6 ghi "Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG" — sched 1796416551 KHÔNG phải sched của đợt 268 (lệch ~2,4 ngày trước giờ mở đợt). Sched đúng là **1796837751** (= 17:35:51Z 09/12), run **d06e2124** ĐANG CHẠY (đọc tươi lần này). Lỗi này KHÔNG ảnh hưởng verdict T1-266 (lúc T1-266 đọc ~11:40Z, đợt 268 chưa mở nên run chưa tồn tại với sched nào) — ghi nhận để T10/T1 sau không copy sched sai.
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255 → T1-266 để số so sánh được.
- **GAP §112 — rà lại, KHÔNG sửa:** §112 vẫn ghi đúng số sau gộp muộn T7 đợt 183: đợt 183 = 10/15/15/14; lũy kế 111–183 = 718/1.244/1.082/904; chờ push 166–183 = 180/265/244/240; tổng 1–183 = 1.366/7.114/3.887; chuỗi 9/9 = 5 (sau gộp muộn); prose T1 verify 182 "chuỗi 9/9 = 4" là số của riêng đợt 182, đúng lịch sử. F-184-T1-1 (số trước gộp muộn) ĐÃ ĐÓNG đợt 184; F-185-T1-1 (prose snapshot) ĐÃ ĐÓNG đợt 185. §112 là snapshot lịch sử đợt 183 — không có số nào trong đó đổi theo đợt 266, nên **KHÔNG còn nợ cập nhật nào từ các đợt trước đối với §112**. Paths đợt này: 1 entry (chỉ LIMITS, không có GAP).

## §4. Quan sát mới trong lần đọc này (không đổi verdict backfill; có phát hiện mới về (m) + worker + reboot #61)

- **(m) #241 — triple MỚI đo trực tiếp lần này (cho T2-268):** run 266 (b02b0c7d) requeue lên #241 sau reboot #60: requeued eid 14518 @13:51:12.166893Z (detail "daemon startup recovery") + dispatched eid 14519 @13:51:12.249364Z (detail "scheduled") + reattached eid 14520 @13:51:12.280887Z (detail "execute turn already complete (model-output evidence)"). Btime #241 1796824221 (= 13:50:21Z — T1 lấy từ hồ sơ parent trong nhật ký ngày 09/12 (dòng 505/551: "reboot #60 lúc 13:50:21Z", "boot vẫn #241 (btime 1796824221)"); **caveat: #241 đã chết nên T1 KHÔNG tự đo btime bằng /proc/stat được — số btime này là trích hồ sơ parent, không phải đo trực tiếp của T1**) → legs **51,167 / 51,249 / 51,281 ms** (python3: 51.166,893 / 51.249,364 / 51.280,887 ms). **#241 CHẾT ở reboot #61 (sống 13.485 s: 13:50:21Z → 17:35:06Z) → FINAL-eligible NGAY — T2-268 phán FINAL.** T1 KHÔNG phán (m), chỉ đo.
- **(m) #240 — đối chiếu chéo (không đo mới):** T1-266 ghi triple 14497/98/99 legs 61,093/61,285/61,398 ms; theo hồ sơ parent (nhật ký ngày 09/12 dòng 505) reboot #60 lúc 13:50:21Z đã giết #240 → #240 cũng đã chết trước lần đọc này (sống 11:53:52Z → 13:50:21Z = 6.989 s) → FINAL-eligible. Verdict (m) #240 thuộc T2-267/parent (đợt 267 không có file T1 để đối chiếu) — T1 chỉ ghi nhận sự kiện boot-chết từ hồ sơ, KHÔNG tự phán.
- **(m) #242 — CHƯA CÓ triple:** run 268 (d06e2124) dispatched @17:35:51.028268Z trên #242, chưa có event requeue/reattach nào tới lúc nộp (17:44Z) — chưa đo được legs; T2-268 xử lý khi có requeue hoặc khi #242 chết. T1 KHÔNG phán (m).
- **REBOOT #61 (#241 → #242, 17:35:06Z; #241 sống 13.485 s):** boot lúc mở đợt theo brief là #242 (DỰ KIẾN) — T1 xác minh trực tiếp: btime 1796837706, boot_id b062a815-f7c5-41fe-a1a7-28f72747e7d8, uptime 6 phút lúc 17:41:18Z, `uptime -s` 17:35:06 — KHỚP brief từng số. Reboot #61 xảy ra ~45 s trước khi đợt 268 mở (17:35:51Z). **T1 KHÔNG phán reboot #61 THẬT/KHÔNG — parent quyết** (tiền lệ #58/#59/#60: parent phán ở §14.2).
- **Run đợt 266 (b02b0c7d) đã TIMEOUT:** claimed 1796827002 (= 14:36:42Z), finished 1796827016 (= 14:36:56Z), cf 14 — xem §3. Tổng 8 event cho run 266 (xem §6 Query 7): dispatched 14488 + requeue triple #240 (14497/98/99) + requeue triple #241 (14518/19/20) + timeout 14525. Run 266 bị requeue HAI lần (lên #240 rồi lên #241) trước khi timeout — T1 chỉ ghi sự kiện, không phán nguyên nhân timeout.
- **Run đợt 267 (51ca0c5c) đã SUCCEEDED:** claimed 1796827071 (= 14:37:51Z), finished 1796827074 (= 14:37:54Z), cf 3 — xem §3. Tổng 2 event cho run 267 (xem §6 Query 8): dispatched 14526 @14:36:56.102973Z + succeeded 14527 @14:37:54.499396Z. **KHÔNG có event requeue/reattach nào** — run 267 chạy thẳng trên #241, không qua restart.
- **Run đợt 268 (d06e2124) ĐANG CHẠY lúc nộp (17:44Z):** started = claimed = sched 1796837751, finished NULL, worker 52422882 (parent/main agent), hist NULL. Tổng 1 event cho run 268 tới lúc nộp (xem §6 Query 9).
- **Events trong cửa sổ đợt 268 [17:35:51Z, ~17:44Z]:** reconciled 14551 @17:35:51.019219Z (detail "jobs=27 changed_jobs=1 removed_jobs=0 new_runs=1 released_source_paths=0") + dispatched 14552 @17:35:51.028268Z cho run 268 (detail "scheduled") + reconciled 14553 @17:41:54.042343Z + dispatched 14554 @17:41:54.070023Z cho run 6eedc3ab (job **feed-pulse-00**, KHÔNG phải vcut-build-loop — ngoài phạm vi T1) + succeeded 14555 @17:41:54.377647Z. Không có run vcut-build-loop nào khác requeue/reattach trong cửa sổ.
- **WORKER ĐỔI MUỘN — T1 chỉ ghi số đo, KHÔNG phán chuỗi (T7-268/parent quyết):**
  - Đọc trực tiếp lần này, cả 11 run CA #89–#99 đều có `worker_history_agent_id` NON-NULL — trong đó #89–#97 kiểm lại trực tiếp từng trường, KHỚP T1-266 §4 từng giá trị (không đổi); #98/#99 đo mới lần này:
    - #89 d617361b: hist **c95fa4ea-5490-4a69-a51f-1678810551ba** / worker e7936734…
    - #90 f07ed8aa: hist **f76b9468-fe0b-4cbc-aa9c-a261adb2b038** / worker 7bfa7662…
    - #91 83213d9b: hist **c8b2c598-29f6-487e-b2ff-6a4ff84cadec** / worker 16fde627…
    - #92 ec9fe94c: hist **366abaa6-f58f-4e20-bfa8-d4caf81556ea** / worker 7baada6f…
    - #93 5a986a49: hist **aaa91159-902b-4698-81d7-f050b5f918fc** / worker 1138dcf7…
    - #94 31032eed: hist **3adffb15-c2fe-4959-814c-8b308bf88d39** / worker 6d30df3b…
    - #95 73bcb82d: hist **1c48c66d-e55b-4ae7-8d4b-01d166aadb13** / worker 1aa6f35d…
    - #96 4cc87e3e: hist **4873a84e-4c5d-4f07-a104-266b9fc829f8** / worker fb89966d…
    - #97 7c03d959: hist **88f0ef1e-bdc8-48e9-98f9-728ed1c61d1a** / worker 3e513d56…
    - #98 b02b0c7d: hist **657a24b0-7ce7-42d1-994c-4fe41ce6fd30** (NON-NULL — bằng đúng worker_agent_id của run 266 lúc T1-266 đọc khi run đang chạy; worker hiện tại 4f4d416c… ≠ hist) / worker 4f4d416c…
    - #99 51ca0c5c: hist **10f35c97-00a0-48e7-9d84-96835533cde0** (NON-NULL) / worker 61e47c7e…
  - **PHÁT HIỆN LỆCH TIỀN LỆ — run 267 (#99):** hist NON-NULL nhưng run CHỈ CÓ 2 event (dispatched + succeeded), **0 event requeue/reattach**; và hist 10f35c97 **không phải `worker_agent_id` của bất kỳ run nào** trong `job_runs` (query trực tiếp = 0 hàng). Điều này PHÁ VỠ tương quan T1-265 §4 ("hist NON-NULL tương quan chặt với run từng bị requeue sau restart — mọi run requeued đều NON-NULL; run không requeue duy nhất 68223e3e là NULL"): run 267 là run KHÔNG requeue mà hist vẫn NON-NULL, và giá trị hist không trỏ tới worker của run nào đã biết. T1 KHÔNG suy diễn cơ chế (không có bảng audit/version history; không đọc được code scheduler — cùng giới hạn như T1-255 §6), KHÔNG tự nối chuỗi "11 lần liên tiếp #89–#99" — cách tính chuỗi và ngữ nghĩa field thuộc T7-268/parent. Ghi nhận thêm: run 268 (d06e2124) hist NULL — như 68223e3e, là run đang chạy chưa requeue.
- **Boot xác minh lúc bắt đầu + trước khi ghi:** lúc đọc #242 (btime 1796837706 = 17:35:06Z, boot_id b062a815… — KHỚP brief); kiểm lại lúc 17:43:28Z trước khi ghi: btime + boot_id KHÔNG đổi qua 2 lần kiểm. #241 sống 13.485 s (13:50:21Z → 17:35:06Z).
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc #15 ngoài b02b0c7d và 51ca0c5c.

## §5. Verdict — KHÔNG ĐỔI (R5)

- Trio cf không xác định (claimed NULL) — KHÔNG đếm vào sub-60, KHÔNG vào CA/F-218/(c2). Không có bằng chứng worker/dispatch mới cho trio (trạng thái không đổi; lần kiểm events gần nhất ở T1-255: chỉ 3 event `succeeded` gốc, 0 dispatch).
- T1 KHÔNG phán CA nào trong đợt này (theo bàn giao). CA #98 (run b02b0c7d, cf 14, TIMEOUT) và CA #99 (run 51ca0c5c, cf 3, SUCCEEDED) thuộc T7-268/parent. CA #100 (run d06e2124) CHƯA KẾT THÚC lúc nộp — thuộc T7-268/parent khi run kết thúc. fa6949e4 (CA #79, parent-247 phán KHÔNG TÍNH) và d93170b1 (F-218 #30/(c2) #9, parent-246 phán) vẫn nằm trong danh sách sub-60 với cf 7 — không phán lại.
- **F-219: KHÔNG có gì mới trong đợt này — T1-267 không có file trên đĩa để đối chiếu, T1-268 cũng không cập nhật. Giữ neo (h)-262 ("≤" thắng lần 3, 30–8).** (Phát hiện worker-history ở §4 liên quan chuỗi đổi muộn CA, KHÔNG phải F-219 — không dùng để cập nhật F-219.)
- Nếu lần đọc sau (#17) thấy flip (điền lại), T7/T1 khi đó đọc lại xác nhận theo R4 rồi mới ghi; flip một mình không đổi verdict (R5).

## §6. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~17:43Z).
- Query 2 (started-NULL succeeded, job vcut-build-loop): 11 hàng = 10 NULL claimed + 1 claimed = sched (68223e3e).
- Query 2b (prune e1ff514b/fa7639b2): `WHERE run_id LIKE 'e1ff514b%' OR run_id LIKE 'fa7639b2%'` — 0 hàng cả hai.
- Query 3 (claimed = finished): **0 hàng**.
- Query 4 (sub-60, KHÔNG lọc status): 37 hàng, cf 3–50, tổng 450 (cộng tay + python3 khớp: 37 số hạng, tổng 450; 433+14+3=450).
- Query 5 (run 267 + run 268): sched 1796826951 → 51ca0c5c succeeded (cf 3); sched 1796837751 → d06e2124 running (started = claimed = sched, finished NULL, hist NULL).
- Query 6 (run 266 + worker fields): b02b0c7d timeout (claimed 1796827002, finished 1796827016, cf 14); worker b02b0c7d 4f4d416c… / hist 657a24b0…; 51ca0c5c worker 61e47c7e… / hist 10f35c97…; d06e2124 worker 52422882… / hist NULL.
- Query 7 (events run b02b0c7d): 8 event — dispatched 14488 @11:35:51.134227Z; requeued_after_restart 14497 @11:54:53.093230Z (detail "daemon startup recovery"); dispatched 14498 @11:54:53.285355Z; reattached_after_restart 14499 @11:54:53.397757Z (detail "execute turn already complete (model-output evidence)"); requeued_after_restart 14518 @13:51:12.166893Z; dispatched 14519 @13:51:12.249364Z; reattached_after_restart 14520 @13:51:12.280887Z; timeout 14525 @14:36:56.058526Z (detail "Ran out of its 10800s time budget before finishing; steps it finished stand, the rest did not run.").
- Query 8 (events run 51ca0c5c): 2 event — dispatched 14526 @14:36:56.102973Z (detail "scheduled"); succeeded 14527 @14:37:54.499396Z. 0 requeue/reattach.
- Query 9 (events run d06e2124): 1 event — dispatched 14552 @17:35:51.028268Z (detail "scheduled").
- Query 10 (events trong cửa sổ đợt 268 [17:35:51Z, ~17:44Z]): reconciled 14551 @17:35:51.019219Z (detail "jobs=27 changed_jobs=1 removed_jobs=0 new_runs=1 released_source_paths=0") + dispatched 14552 @17:35:51.028268Z run 268 + reconciled 14553 @17:41:54.042343Z + dispatched 14554 @17:41:54.070023Z run 6eedc3ab (job feed-pulse-00) + succeeded 14555 @17:41:54.377647Z. Không run vcut-build-loop nào khác requeue/reattach.
- Query 11 (worker fields CA #89–#99): cả 11 hist NON-NULL (xem §4); #89–#97 KHỚP T1-266 §4 từng giá trị; 68223e3e sched 1796373351 = claimed, history NULL (kiểm lại lần này).
- Query 12 (hist 10f35c97 làm worker): `WHERE worker_agent_id = '10f35c97-00a0-48e7-9d84-96835533cde0'` — 0 hàng.
- Query 13 (run 6eedc3ab): job feed-pulse-00, sched = started = finished = 1796838114, claimed NULL, succeeded — ngoài phạm vi T1.
- Giờ run kiểm trực tiếp bằng `date -d @<epoch>` (UTC) lần này: trio finished 23:41:51Z 02/12 / 05:41:49Z 03/12 / 11:41:49Z 03/12; b02b0c7d claimed 14:36:42Z / finished 14:36:56Z; 51ca0c5c started 14:36:56Z / claimed 14:37:51Z / finished 14:37:54Z; btime #241 13:50:21Z; btime #242 17:35:06Z; sched run 268 17:35:51Z.
- Legs tính bằng python3 từ epoch event − btime: (m) #241: 51.166,893 / 51.249,364 / 51.280,887 ms → 51,167 / 51,249 / 51,281 ms.
- Dòng thời gian các đợt trước lấy từ T1-255 §2 → T1-266 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-255 → §14.2-266 bản parent thật). Btime #241 lấy từ hồ sơ parent trong nhật ký ngày 09/12 (dòng 505/551) — T1 ghi rõ caveat ở §4, không mạo nhận là đo trực tiếp. T1-268 KHÔNG kiểm md5 aggregate đợt 267 (không có file T1-267/aggregate 267 trên đĩa lúc đọc; §14.2-266 parent đã phán — chỉ dùng số liệu (d)/(q) đã phán để đối chiếu khi cần, không phán lại).
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Cơ chế revert vẫn theo H1 (khả thi nhất, chưa chứng minh) ở T1-255 §5 — không có bằng chứng mới trong lần đọc này, không kết luận cơ chế mới. Cùng giới hạn áp dụng cho worker_history: không xác định được thời điểm field được điền hay ngữ nghĩa chính xác của nó — chỉ ghi số đo trực tiếp; phát hiện run 267 (§4) cho thấy tương quan cũ không còn đủ để suy diễn.
- **Gate trước mọi lần ghi vào repo-1:** kiểm trực tiếp đĩa lúc 17:44:45Z — không có `round-in-progress.md`, không có marker DECODE/W1 nào của đợt 268 đang mở trong hidden_files (chỉ còn file W1 cũ đợt 69/95, không phải marker live) — gate CLEAR rồi T1 mới ghi LIMITS. Nộp cờ lúc ~17:45Z, **TRƯỚC hạn nộp ~19:35:51Z** (hạn cứng 20:35:51Z). 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc, chỉ-đọc đối với claimed — R6).
- 0 TBD trong file này.
