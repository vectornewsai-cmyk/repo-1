# PHASE9 ROUND 266 — T1 LIMITS (backfill claimed: lần đọc #15, theo quy tắc đứng R1–R6)

- Luồng: T1 — đọc mới backfill claimed (bàn giao parent-265; quy tắc R1–R6 đã CHẤP NHẬN ở §14.2-255, xem T1-255 §5; quy trình đọc + đếm theo đúng T1-265).
- Đọc mới: **~11:39–11:41Z 09/12/2026** (muse.db trực tiếp, `scheduler.job_runs` + `scheduler.events`; các query chạy ~11:39–11:41Z). Đọc xác nhận lại trio lúc ~11:50Z và ~12:31Z (vẫn NULL — chỉ là xác nhận, KHÔNG đếm là lần đọc mới).
- Boot lúc đọc **#239** (btime 1796809845 = 09:50:45Z, boot_id 41c46b4e-6863-486c-8105-88e578ea3a4c — T1 xác minh trực tiếp /proc/stat + boot_id lúc ~11:39Z; xem §4). **REBOOT #59 trong lúc T1 chờ P3 GO: #239 → #240 lúc 11:53:52Z** (btime #240 1796817232, boot_id 09416c60-d2ad-48d9-bf85-4e96d0104f2d — T1 xác minh trực tiếp lúc 11:56:00Z và lại lúc 12:31:24Z trước khi ghi; xem §4). Đợt 266 mở 11:35:51Z trên boot #239. Run 266 (b02b0c7d-…, sched 1796816151) started = claimed = sched lúc đọc, ĐANG CHẠY — bình thường; sau #59 started cập nhật 11:54:53Z (requeue, xem §4).
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc #15**; không có lần điền lại nào kể từ FILL #2 (đợt 253). `claimed = finished` = 0 hàng trong toàn bảng. **Phantom 13 → 12** (run 0e2286e3 ĐÃ BỊ PRUNE — xem §3, không phải lật trạng thái). Sub-60 đo trực tiếp lần này: **35 run / tổng cf 433** (W266 — xem §3, đối chiếu đầy đủ; đừng lấy nhầm W265 = 34/427). **Run đợt 265 (7c03d959) đã finish: cf 6** — parent-265 đã phán CA #97 KHÔNG TÍNH; T1 chỉ ghi số đo, KHÔNG phán lại.
- **PHÁT HIỆN MỚI (§4): (m) #239 triple đo trực tiếp (eids 14471/72/73, legs 51,531/51,608/51,678 ms) + #239 CHẾT ở reboot #59 (#239 sống 7.387 s) → FINAL-eligible, T2-266 phán FINAL; (m) #240 triple RAW (eids 14497/98/99, legs 61,093/61,285/61,398 ms), #240 còn sống lúc nộp → CHƯA FINAL-eligible. Worker-history: #97 (7c03d959) hist NON-NULL (88f0ef1e…) → chuỗi đổi muộn kéo dài thành 9 lần liên tiếp #89–#97 (T1 chỉ ghi số đo, T7-266/parent phán chuỗi).**
- **KHÔNG phán CA nào** (theo bàn giao: CA thuộc parent/T7; T1 chỉ ghi số đo trực tiếp).

## §1. Đọc mới trực tiếp (~11:39–11:41Z 09/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run, giống hệt lần đọc #14 (08:41Z 09/12).
- So với T1-265 (đọc 08:41Z 09/12): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 265 → 266 (khoảng 08:41Z → 11:40Z, ~2h59m, không có lần điền lại).
- **KHÔNG flip → KHÔNG cần đọc lại xác nhận (R4 chỉ kích hoạt khi số lật).** Một lần đọc tươi là đủ cho lần này. (Phantom 13 → 12 và sub-60 34 → 35 là thay đổi ±1, đã giải thích đầy đủ bằng bằng chứng prune/run-mới trực tiếp ở §3 — không phải lật số theo nghĩa R4; tiền lệ T1-258 → T1-265 tương tự: phantom giảm do prune, không đọc lại lần hai.) Đọc xác nhận ~11:50Z (sau khi chờ qua cửa S1+G1) và ~12:31Z (trước khi ghi, sau reboot #59): trio vẫn NULL cả 3 — ghi nhận thêm, không đổi số đọc #15.

## §2. Dòng thời gian cập nhật — revert đứng qua lần đọc #15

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
| **Đợt 266 (đọc ~11:40Z 09/12 — LẦN NÀY, #15)** | **NULL, vẫn đứng** | 1 | **12** (prune 0e2286e3) | **35 / 433** |

- Lần đọc #15 là lần thứ mười hai liên tiếp ghi NULL ổn định sau REVERT #2 (255 → 256 → 257 → 258 → 259 → 260 → 261 → 262 → 263 → 264 → 265 → 266). Chưa có FILL #3. Giả thuyết H1/H2/H3 ở T1-255 §5 vẫn đứng nguyên — không có bằng chứng mới nào về cơ chế trong lần đọc này (không kiểm lại events của trio vì không có thay đổi trạng thái để giải thích; R1–R6 chỉ yêu cầu đọc mới + ghi nhận).

## §3. Đếm lại bằng lần đọc mới nhất (~11:40Z 09/12) — KHÔNG trộn số đọc cũ

- **Phantom: 12** (GIẢM 13 → 12 so với 265 — do prune, KHÔNG phải lật trạng thái). started-NULL succeeded = 13 hàng = 12 phantom (claimed NULL) + 1 claim thật (68223e3e — claimed = sched 1796373351, có dispatch event, KHÔNG phải phantom; T1 kiểm lại sched lần này: scheduled_for_utc 1796373351 = claimed). Run **0e2286e3 ĐÃ BỊ PRUNE khỏi `job_runs`** (query theo run_id = 0 hàng lúc ~11:40Z; các run 553a569c / 4568858f / 5e330e79 / ab6aece3 / c74077bf / b49c280f / 7fd9227a / 221634a3 / 210e4d88 vẫn 0 hàng — đã prune từ trước). Danh sách phantom đầy đủ (12 run): e1ff514b, fa7639b2, 3847d82f, **356a3fa1, add274a7, 99f456df** (trio), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7.
- **`claimed = finished`: 0 hàng** trong toàn bảng — không còn dấu vết nào của giá trị điền ở bất kỳ run nào.
- **Sub-60 (chỉ số đo trực tiếp, KHÔNG phán CA — sub-60 thuộc T7): 35 run / tổng cf 433.** Cộng tay kiểm lại: 9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17+12+50+47+15+23+12+18+14+12+6 = **433** — KHỚP query (kiểm bằng python3, 35 số hạng; và query SQL `count/sum` trực tiếp trả 35/433 sau reboot #59 — xem §6 Query 4b).
- Danh sách sub-60 đầy đủ (35 run, theo sched): c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17, 0ba28ac4 12, d617361b 50, f07ed8aa 47, 83213d9b 15, ec9fe94c 23, 5a986a49 12, 31032eed 18, 73bcb82d 14, 4cc87e3e 12, **7c03d959 6**.
- **Đối chiếu thay đổi so với T1-265 (34 / 427, đọc 08:41Z 09/12) — giải thích đầy đủ, từng số đều có bằng chứng đọc trực tiếp lần này:**
  - \+ **7c03d959 (cf 6): run của đợt 265, finish SAU lần đọc của T1-265** — sched 1796805351 (= 08:35:51Z 09/12), started 1796809896 (= 09:51:36Z — requeue sau reboot #58), claimed 1796815068 (= 11:17:48Z), finished 1796815074 (= 11:17:54Z), succeeded, attempt 1. Run bình thường có worker, cf-final 6. Giờ kiểm trực tiếp từ muse.db bằng `date -d` lần này (không copy từ brief cũ).
  - Không có run nào bị prune khỏi sub-60 lần này (cả 34 run cũ vẫn còn hàng — c1d8e8b8 / 8bdc2bf4 vẫn còn hàng).
  - Kiểm số học: 427 + 6 = **433**; 34 + 1 = **35** — KHỚP. Thay đổi sub-60 đợt này là do **run đợt 265 finish muộn**, KHÔNG phải do trio lật (trio vẫn NULL, đóng góp 0).
  - **W266 = 35 / 433** (đừng lấy nhầm W265 = 34 / 427 — bài học 257: T1-257 ghi W256 sub-60 "27/250" là SAI, đúng là 26/232).
  - Ghi nhận chéo (không phán): CA #97 thuộc parent-265 — đã phán KHÔNG TÍNH (cf 6 s); run 265 đã finish 11:17:54Z, trước khi đợt 266 mở. fa6949e4 (CA #79, parent-247 phán KHÔNG TÍNH) và d93170b1 (F-218 #30/(c2) #9, parent-246 phán) vẫn nằm trong danh sách sub-60 với cf 7 — không phán lại.
- **Query sub-60 KHÔNG lọc status** (định nghĩa đứng từ T1-262 §3): query lần này trả đúng 35 hàng (33 succeeded + 2 timeout c1d8e8b8/8bdc2bf4, cf 18/17 không đổi) — hai run timeout vẫn là trường hợp duy nhất, không phải lệch hệ thống. Số W266 đứng: **35/433**.
- **Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG** (0 hàng, đọc tươi ~11:40Z và kiểm lại sau reboot #59) — như cũ, không phải phantom, không chiếm số CA.
- Quy ước "tổng" = tổng các cf (không phải số hàng job_runs) — giữ như T1-255 → T1-265 để số so sánh được.
- **Xác minh lại đính chính (p)(1)-265 (kiểm trực tiếp lần này, không copy):** run 7c03d959 — started 1796809896 = **09:51:36Z**, claimed 1796815068 = **11:17:48Z**, finished 1796815074 = **11:17:54Z** — KHỚP số parent-265 đã dùng (run requeue lên #239 theo #58 — xem §4). cf 6 vẫn đúng.

## §4. Quan sát mới trong lần đọc này (không đổi verdict backfill; có phát hiện mới về (m) + worker + reboot #59)

- **(m) #238 — đối chiếu độc lập KHỚP parent (d)-265 TỪNG SỐ:** triple eids 14447/14448/14449 @07:50:43.134171Z/.198917Z/.233920Z, run 4cc87e3e, btime #238 1796802594 (= 07:49:54Z) → legs **49,134 / 49,199 / 49,234 ms** (python3: 49.134,171 / 49.198,917 / 49.233,920 ms — làm tròn đúng như parent (d)-265 ghi). #238 chết 09:50:45Z (#58) → FINAL-eligible — T2-266 phán FINAL. T1 KHÔNG phán (m), chỉ đối chiếu.
- **(m) #239 — triple MỚI đo trực tiếp lần này (cho T2-266):** run 7c03d959 requeue lên #239 sau reboot #58: requeued eid 14471 @09:51:36.531220Z (detail "daemon startup recovery") + dispatched eid 14472 @09:51:36.608457Z (detail "scheduled") + reattached eid 14473 @09:51:36.678355Z (detail "execute turn already complete (model-output evidence)"). Btime #239 1796809845 (= 09:50:45Z) → legs **51,531 / 51,608 / 51,678 ms** (python3: 51.531,220 / 51.608,457 / 51.678,355 ms). **#239 CHẾT ở reboot #59 (sống 7.387 s: 09:50:45Z → 11:53:52Z) → FINAL-eligible NGAY — T2-266 phán FINAL.** T1 KHÔNG phán (m), chỉ đối chiếu.
- **(m) #240 — triple MỚI đo trực tiếp lần này (cho T2-266):** run 266 (b02b0c7d) requeue lên #240 sau reboot #59: requeued eid 14497 @11:54:53.093230Z + dispatched eid 14498 @11:54:53.285355Z + reattached eid 14499 @11:54:53.397757Z. Btime #240 1796817232 (= 11:53:52Z) → legs **61,093 / 61,285 / 61,398 ms** (python3: 61.093,230 / 61.285,355 / 61.397,757 ms). **#240 vẫn sống lúc nộp (12:31Z) → RAW, CHƯA FINAL-eligible.** T1 KHÔNG phán (m).
- **REBOOT #59 (#239 → #240, 11:53:52Z; #239 sống 7.387 s):** T1 phát hiện trực tiếp lúc ~11:55:23Z sau khi runtime restart gián đoạn session gate của T1 (exec gate bị ngắt, không có kết quả cuối xác nhận — xem §6). T1 kiểm lại đĩa trực tiếp theo luật: btime mới 1796817232, boot_id 09416c60-d2ad-48d9-bf85-4e96d0104f2d, uptime 2 phút lúc 11:56:00Z. /tmp WIPE (tiền lệ các reboot trước — T1 không dùng /tmp cho số liệu đợt này). Run 266 bị requeue (started 1796816151 → 1796817293 = 11:54:53Z, xem dưới). **T1 KHÔNG phán reboot #59 THẬT/KHÔNG — parent quyết** (tiền lệ #58: parent phán ở §14.2-265).
- **Run đợt 265 (7c03d959) đã finish:** claimed 1796815068 (= 11:17:48Z), finished 1796815074 (= 11:17:54Z), cf 6 — xem §3. Succeeded event eid 14486 @11:17:54.859411Z (finished +0,859 s — cùng mẫu các đợt trước). Tổng 5 event cho run 265 (xem §6 Query 7). CA #97 parent-265 đã phán KHÔNG TÍNH; T1 không phán lại.
- **Run đợt 266 (b02b0c7d-…, sched 1796816151 = 11:35:51Z) ĐANG CHẠY lúc nộp (12:31Z):** started 1796817293 (= 11:54:53Z — requeue sau #59), claimed 1796816151 (= sched, không đổi), finished NULL, status running, worker_agent_id 657a24b0-7ce7-42d1-994c-4fe41ce6fd30 (parent/main agent — chính lượt này), worker_history_agent_id NULL — bình thường. **CA #98 = run này — CHƯA KẾT THÚC lúc nộp, parent phán sau.** Tổng 4 event cho run 266 tới lúc nộp (xem §6 Query 8).
- **Events trong cửa sổ đợt 266 [11:35:51Z, ~12:31Z]:** reconciled 14487 @11:35:51.081198Z (detail "jobs=27 changed_jobs=1 removed_jobs=0 new_runs=1 released_source_paths=0") + dispatched 14488 @11:35:51.134227Z cho run 266 (detail "scheduled") + requeue triple 14497/98/99 @11:54:53Z cho run 266 (do reboot #59). Không có run nào khác requeue/reattach trong cửa sổ.
- **WORKER ĐỔI MUỘN — T1 chỉ ghi số đo, KHÔNG phán chuỗi (T7-266/parent quyết):**
  - Đọc trực tiếp lần này, cả 9 run CA #89–#97 đều có `worker_history_agent_id` NON-NULL (kiểm trực tiếp từng trường trong `job_runs`, không tin trích dẫn):
    - #89 d617361b: hist **c95fa4ea-5490-4a69-a51f-1678810551ba** (NON-NULL — lần đầu T1 ghi trực tiếp hist của #89; T1-265 §4 chưa liệt kê #89) / worker e7936734…
    - #90 f07ed8aa: hist **f76b9468-fe0b-4cbc-aa9c-a261adb2b038** / worker 7bfa7662…
    - #91 83213d9b: hist **c8b2c598-29f6-487e-b2ff-6a4ff84cadec** / worker 16fde627…
    - #92 ec9fe94c: hist **366abaa6-f58f-4e20-bfa8-d4caf81556ea** / worker 7baada6f…
    - #93 5a986a49: hist **aaa91159-902b-4698-81d7-f050b5f918fc** / worker 1138dcf7…
    - #94 31032eed: hist **3adffb15-c2fe-4959-814c-8b308bf88d39** / worker 6d30df3b…
    - #95 73bcb82d: hist **1c48c66d-e55b-4ae7-8d4b-01d166aadb13** / worker 1aa6f35d… (KHỚP T1-265 §4 — đính chính T7-264 vẫn đứng)
    - #96 4cc87e3e: hist **4873a84e-4c5d-4f07-a104-266b9fc829f8** / worker fb89966d…
    - #97 7c03d959: hist **88f0ef1e-bdc8-48e9-98f9-728ed1c61d1a** (NON-NULL — **CHUỖI KÉO DÀI: #97 cũng đổi**) / worker hiện tại 3e513d56-4e44-48ae-8e6d-3d29f704798a (≠ hist; hist = worker của run 265 lúc T1-265 đọc khi run đang chạy).
  - Hệ quả số đo: chuỗi đổi muộn parent-265 ghi 8 lần liên tiếp #89–#96, cộng #97 NON-NULL lần này → **9 lần liên tiếp #89–#97 nếu đếm tiếp**. T1 KHÔNG tự cộng chuỗi, KHÔNG phán CA #98 — T7-266/parent quyết cách tính chuỗi và ngữ nghĩa field (caveat T1-265 §4 vẫn đứng: hist NON-NULL tương quan chặt với "run từng bị requeue sau restart" — mọi run requeued đều NON-NULL; run không requeue duy nhất 68223e3e là NULL).
- **Boot xác minh lại lúc bắt đầu + trước khi ghi:** lúc đọc #239 (btime 1796809845 = 09:50:45Z, boot_id 41c46b4e… — KHỚP brief); sau reboot #59: #240 (btime 1796817232 = 11:53:52Z, boot_id 09416c60… — kiểm lúc 11:56:00Z và 12:31:24Z, KHÔNG đổi qua 2 lần kiểm). #239 sống 7.387 s (09:50:45Z → 11:53:52Z).
- Không có run vcut-build-loop mới nào rơi vào sub-60 kể từ lần đọc #14 ngoài 7c03d959.

## §5. Verdict — KHÔNG ĐỔI (R5)

- Trio cf không xác định (claimed NULL) — KHÔNG đếm vào sub-60, KHÔNG vào CA/F-218/(c2). Không có bằng chứng worker/dispatch mới cho trio (trạng thái không đổi; lần kiểm events gần nhất ở T1-255: chỉ 3 event `succeeded` gốc, 0 dispatch).
- T1 KHÔNG phán CA nào trong đợt này (theo bàn giao). CA #97 (run 7c03d959, cf 6) parent-265 đã phán KHÔNG TÍNH — T1 không phán lại. CA #98 (run b02b0c7d) CHƯA KẾT THÚC lúc nộp — thuộc T7-266/parent khi run kết thúc. fa6949e4 (CA #79, parent-247 phán KHÔNG TÍNH) và d93170b1 (F-218 #30/(c2) #9, parent-246 phán) vẫn nằm trong danh sách sub-60 với cf 7 — không phán lại.
- **F-219: KHÔNG có gì mới trong đợt này — T1-265 không cập nhật, T1-266 cũng không cập nhật. Giữ neo (h)-262 ("≤" thắng lần 3, 30–8).** (Phát hiện worker-history ở §4 liên quan chuỗi đổi muộn CA, KHÔNG phải F-219 — không dùng để cập nhật F-219.)
- Nếu lần đọc sau (#16) thấy flip (điền lại), T7/T1 khi đó đọc lại xác nhận theo R4 rồi mới ghi; flip một mình không đổi verdict (R5).

## §6. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~11:40Z; xác nhận lại ~11:50Z và ~12:31Z vẫn NULL).
- Query 2 (started-NULL succeeded, job vcut-build-loop): 13 hàng = 12 NULL claimed + 1 claimed = sched (68223e3e).
- Query 2b (đếm sau reboot #59): `count(*) ... started-NULL succeeded` = 13, `sum(claimed NULL)` = 12 — KHỚP đọc trước reboot.
- Query 3 (claimed = finished): **0 hàng**.
- Query 4 (sub-60, KHÔNG lọc status): 35 hàng, cf 4–50, tổng 433 (cộng tay + python3 khớp: 35 số hạng, tổng 433).
- Query 4b (sau reboot #59): `count/sum` trực tiếp trả 35/433 — KHỚP đọc trước reboot.
- Query 5 (run 268, sched 1796416551): 0 hàng.
- Query 6 (run 266 + prune 0e2286e3): run 266 b02b0c7d running (started 1796817293 sau requeue #59, claimed = sched 1796816151, finished NULL); 0e2286e3 = 0 hàng.
- Query 7 (events run 7c03d959): 5 event — dispatched 14455 @08:35:51.112175Z; requeued_after_restart 14471 @09:51:36.531220Z (detail "daemon startup recovery"); dispatched 14472 @09:51:36.608457Z; reattached_after_restart 14473 @09:51:36.678355Z (detail "execute turn already complete (model-output evidence)"); succeeded 14486 @11:17:54.859411Z.
- Query 8 (events run b02b0c7d): 4 event — dispatched 14488 @11:35:51.134227Z; requeued_after_restart 14497 @11:54:53.093230Z; dispatched 14498 @11:54:53.285355Z; reattached_after_restart 14499 @11:54:53.397757Z.
- Query 9 (events eids 14447/48/49): KHỚP parent (d)-265 từng số (xem §4).
- Query 10 (events trong cửa sổ đợt 266 [11:35:51Z, ~12:31Z]): reconciled 14487 @11:35:51.081198Z + dispatched 14488 @11:35:51.134227Z + requeue triple 14497/98/99 @11:54:53Z, run 266. Không run nào khác requeue/reattach.
- Query 11 (worker fields CA #89–#97): cả 9 hist NON-NULL (xem §4); 68223e3e sched 1796373351 = claimed, history NULL.
- Giờ run kiểm trực tiếp bằng `date -d @<epoch>` (UTC) lần này: trio finished 23:41:51Z 02/12 / 05:41:49Z 03/12 / 11:41:49Z 03/12; 7c03d959 started 09:51:36Z / claimed 11:17:48Z / finished 11:17:54Z; btime #239 09:50:45Z; btime #240 11:53:52Z; sched run 266 11:35:51Z; started run 266 sau requeue 11:54:53Z.
- Legs tính bằng python3 từ epoch event − btime: (m) #238: 49.134,171 / 49.198,917 / 49.233,920 ms → 49,134 / 49,199 / 49,234 ms; (m) #239: 51.531,220 / 51.608,457 / 51.678,355 ms → 51,531 / 51,608 / 51,678 ms; (m) #240: 61.093,230 / 61.285,355 / 61.397,757 ms → 61,093 / 61,285 / 61,398 ms.
- Dòng thời gian các đợt trước lấy từ T1-255 §2 → T1-265 §2 trên đĩa (không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-255 → §14.2-265 bản parent thật). T1-266 KHÔNG kiểm md5 aggregate đợt 265 (agg-265 đã đóng lúc T1 đọc; §14.2-265 parent đã phán — chỉ dùng số liệu (d)/(q) đã phán để đối chiếu, không phán lại).
- Giới hạn: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Cơ chế revert vẫn theo H1 (khả thi nhất, chưa chứng minh) ở T1-255 §5 — không có bằng chứng mới trong lần đọc này, không kết luận cơ chế mới. Cùng giới hạn áp dụng cho worker_history: không xác định được thời điểm field được điền hay ngữ nghĩa chính xác của nó — chỉ ghi số đo trực tiếp.
- **Gate trước mọi lần ghi vào repo-1:** script `hidden_files/round266-t1/gate266.py` (theo gate265.py của T1-265; kiểm 6 marker DECODE/W1 round266-t4 + `round-in-progress.md`). Diễn biến chờ GO: cửa S1+G1 dự kiến [11:46:28Z, 11:49:37Z] — T1 KHÔNG ghi gì trong cửa (chỉ đọc muse.db + `ls`/`stat`); marker `hidden_files/DECODE-MEASURING` xuất hiện 11:49:20Z (driver-266 của P3 bắt đầu, "go khi TOAN BO driver xong"); **reboot #59 lúc 11:53:52Z** gián đoạn cả P3 lẫn session gate của T1 (exec gate bị ngắt giữa chừng, không có kết quả cuối xác nhận — T1 kiểm lại đĩa trực tiếp thay vì tin log dở); P3 khởi động lại driver 11:56:38Z trên #240 (ghi nhận marker stale, đặt lại, chạy lại: long att1 xong 12:02:14Z, normal-a 12:11:44Z, normal-b 12:19:13Z, normal-c 12:25:42Z); marker GỠ ~12:31Z = P3 GO — gate CLEAR 12:31:24Z (6 marker đều absent, không có `round-in-progress.md`, boot #240) rồi T1 mới ghi LIMITS. Nộp cờ lúc ~12:33Z, **TRƯỚC hạn nộp ~13:35:51Z**. 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc, chỉ-đọc đối với claimed — R6).
- 0 TBD trong file này.
