# PHASE9 ROUND 255 — T1 LIMITS (backfill claimed: đọc mới + điều tra cơ chế revert + đề xuất quy tắc đứng)

- Luồng: T1 — điều tra/backfill claimed (bàn giao parent-254 (c)/(m)-254).
- Đọc mới: **02:40Z 08/12/2026** (muse.db trực tiếp, `scheduler.job_runs` + `scheduler.events` + `runtime.maintenance_markers` + `scheduler.terminal_signals`).
- Boot hiện tại #217 (btime 1796694214 = 01:43:34Z). Đợt 255 mở 02:35:51Z.
- Kết quả chính: **revert VẪN ĐỨNG — cả 3 run vẫn NULL claimed ở lần đọc mới nhất**; không có lần điền lại nào trong đợt 255. Cơ chế điền/revert **KHÔNG xác định được từ bằng chứng chỉ-đọc** — không có audit trail nào ghi lại việc điền hay xóa; chỉ có tương quan thời gian với restart-recovery, mà tần suất restart cao làm tương quan này không có sức phân biệt. Đề xuất quy tắc đứng ở §6 — parent quyết FINAL ở §14.2-255.
- KHÔNG đổi verdict CA nào (cả 3 run cf 0 / không xác định, < 60, ngoài A, ngoài F-218/(c2)).

## §1. Đọc mới trực tiếp (02:40Z 08/12/2026) — 3 run vẫn NULL

| run | sched | started_at | finished_at | worker_claimed_at | status |
|---|---|---|---|---|---|
| 356a3fa1-8cad-444c-bf4a-c59a079c1548 | 1796254551 | NULL | 1796254911 (= 02/12 23:41:51Z) | **NULL** | succeeded |
| add274a7-748a-488d-9fc4-e3271fb619d9 | 1796276151 | NULL | 1796276509 (= 03/12 05:41:49Z) | **NULL** | succeeded |
| 99f456df-6133-47e9-bbc0-909e6808b355 | 1796297751 | NULL | 1796298109 (= 03/12 11:41:49Z) | **NULL** | succeeded |

- finished KHÔNG ĐỔI so với mọi lần đọc trước (1796254911 / 1796276509 / 1796298109); started_at VẪN NULL; attempt = 1; worker_boot_generation = NULL; job_definition_id = NULL; request_id = NULL — cả 3 run.
- So với T7-254 (đọc 23:44Z 07/12): KHÔNG THAY ĐỔI gì — revert đã đứng yên qua 254 → 255 (khoảng 23:44Z → 02:40Z, ~2h56m, không có lần điền lại).
- Run 255 của chính đợt này (31ae1aea, sched 1796697351 = 02:35:51Z) ĐANG CHẠY lúc đọc: claimed = started = sched, finished NULL — bình thường, không liên quan.

## §2. Dòng thời gian đầy đủ — dao động 2 chu kỳ (tổng hợp từ T7-228 → T7-254 + lần đọc này)

| Giai đoạn | Trạng thái claimed 3 run | Số đọc | Phantom | Sub-60 (run / tổng cf) |
|---|---|---|---|---|
| ≤ đợt 228 (~04/12) → đợt 245 (đọc ~17:47Z 06/12) | **ĐIỀN** (= finished, cf 0) | ≥ 18 lần đọc, ổn định ~2+ ngày | 18 | 24 (gồm trio cf 0) |
| Đợt 246 (đọc ~23:44Z 06/12) | **NULL — REVERT #1** (cửa sổ 17:47–23:44Z 06/12) | 1 | 21 | 22 |
| Đợt 247 → 252 (đến đọc 17:44Z 07/12) | **NULL**, ổn định ~18h | 7 lần đọc | 21 | — (252: 24 / —) |
| Đợt 253 (đọc 20:39Z 07/12) | **ĐIỀN LẠI** (= finished, cf 0) — FILL #2 (cửa sổ 17:44–20:39Z 07/12) | 1 lần đọc duy nhất | 18 | 28 |
| Đợt 254 (đọc 23:44Z 07/12) | **NULL — REVERT #2** (cửa sổ 20:39–23:44Z 07/12) | 1 | 21 | 26 / 233 |
| **Đợt 255 (đọc 02:40Z 08/12 — LẦN NÀY)** | **NULL, vẫn đứng** | 1 | **21** | **27 / 250** |

- LƯU Ý QUAN TRỌNG về "điền" lần đầu: claimed = finished đã có từ ít nhất đợt 228 (T7-228 đã ghi "18 RUN PHANTOM 241–258" — trio KHÔNG nằm trong số phantom vì đã có claimed), tức giá trị điền tồn tại từ trước đợt 228, có thể là giá trị GỐC từ lúc run kết thúc (02–03/12), không nhất thiết là một lần "backfill" sau đó. T7-245 là lần đầu ghi nhận rõ giá trị này (~17:47Z 06/12); T7-246 là lần đầu ghi nhận nó BỊ XÓA. Nói "backfill bị revert" là cách gọi theo quan sát 253 → 254; nói chính xác hơn: **giá trị claimed của 3 run dao động giữa `= finished` và `NULL` qua 2 chu kỳ quan sát được**.
- FILL #2 chỉ được quan sát trong ĐÚNG 1 lần đọc (T7-253, 20:39Z 07/12) rồi mất ở lần đọc kế (T7-254, 23:44Z) — không loại trừ khả năng lần đọc 253 gặp snapshot/projection lệch (xem H2 ở §5).

## §3. Điều tra cơ chế — những gì đã kiểm (và kết quả)

### (a) Event ledger (`scheduler.events`) — KHÔNG có event nào ghi việc điền/xóa
- Query theo run_id của 3 run: chỉ có **3 event `succeeded` gốc** (eid 13033 @02/12 23:41:51Z; 13061 @03/12 05:41:49Z; 13080 @03/12 11:41:49Z — mỗi event ≈ finished +0,5–0,7 s). **Không có** event `dispatched`, `reconciled`, `requeued_after_restart`, `reattached_after_restart`, hay bất kỳ event nào khác cho 3 run, trong toàn bộ lịch sử.
- Toàn bộ 21 phantom (claimed NULL, started NULL, succeeded): chỉ có event `succeeded` — **21 event succeeded, 0 dispatch**. Phantom = succeeded mà không có dispatch event — đã xác minh trên toàn tập, không chỉ 3 run.
- Hai run started-NULL nhưng KHÔNG phải phantom (210e4d88, 68223e3e — claimed = sched): CÓ đủ `dispatched` + `requeued_after_restart` + `succeeded` — claimed = sched là claim thật (lúc dispatch), phân biệt rõ với trio (không dispatch event nào).

### (b) Maintenance markers (`runtime.maintenance_markers`, 30 marker mới nhất) — KHÔNG có gì về claimed
- Toàn marker `proactivity_look`, `maintenance-readiness:self_improvement_*`, `feed_unit_action:*`, `weather_idea_timing_window:backfilled`. Không marker nào nhắc `job_runs`, `claimed`, `backfill` hay `scheduler`. (Marker `weather_idea_timing_window:backfilled` 05/12 là backfill của ideas, không liên quan.)

### (c) Terminal signals (`scheduler.terminal_signals`) — 0 hàng cho 3 run
- Không có tín hiệu terminal nào ghi quyết định claim cho trio.

### (d) Restart-recovery — tương quan CÓ trong mọi cửa sổ chuyển trạng thái, NHƯNG không có sức phân biệt
- Sự kiện bất thường DUY NHẤT trong mỗi cửa sổ chuyển trạng thái đều là cặp `requeued_after_restart` + `reattached_after_restart` của run đang chạy lúc đó:
  - REVERT #1 (17:47–23:44Z 06/12): 661f01ed @18:02:14Z và @19:43:29Z (2 cặp).
  - FILL #2 (17:44–20:39Z 07/12): 572f86ef @19:37:12Z (1 cặp).
  - REVERT #2 (20:39–23:44Z 07/12): 5d8d1aaa @21:39:31Z (1 cặp).
- NHƯNG tần suất nền: **15 lần `requeued_after_restart` trong 48h (06–07/12) ≈ 1 lần / 3,2h** — mọi cửa sổ 3–6h đều CHẮC CHẮN chứa ≥ 1 cặp recovery. Tương quan này là điều kỳ vọng do ngẫu nhiên, KHÔNG phải bằng chứng cơ chế. Mọi lần requeue đều nhắm vào run đang chạy lúc đó, KHÔNG BAO GIỜ nhắm vào trio.
- T7-254 đã ghi đúng: "TƯƠNG QUAN THỜI GIAN, KHÔNG PHẢI BẰNG CHỨNG CƠ CHẾ" — T1-255 xác nhận lại bằng đếm tần suất nền.

### (e) Bộ chọn (selector) — lần điền chỉ chạm đúng 3 run này, và KHÔNG có đặc điểm phân biệt nào đọc được
- Hiện tại **0 run trong toàn bảng** có claimed = finished (query `claimed = finished`: 0 hàng) — không còn dấu vết nào của giá trị điền ở bất kỳ run nào khác.
- 18 phantom còn lại KHÔNG BAO GIỜ được quan sát thấy điền (kể cả trong các đợt trio đang điền: 241–245 phantom vẫn 18).
- Mọi cột đọc được đều giống hệt nhau giữa trio và 18 phantom còn lại: `job_definition_id` NULL, `request_id` NULL, `worker_boot_generation` NULL, `attempt` = 1, `started_at` NULL, `status` = succeeded, chỉ có event `succeeded`.
- Điểm khác DUY NHẤT: `finished − sched`: trio +358/+360/+358 s; 17 phantom khác +0 s; 7fc40a80 +1.056 s. Nhưng finished-muộn KHÔNG phải bộ chọn đủ: các phantom 253/255/257 (đã bị prune) cũng có finished muộn +358/+360 s (T7-246) mà VẪN NULL trong khi trio đang điền. Vậy **không xác định được bộ chọn từ dữ liệu đọc được** — hoặc bộ chọn nằm ngoài muse.db (ví dụ: danh sách run được flag thủ công ở đợt 246), hoặc lần điền không theo bộ chọn có quy luật mà theo một trigger khác.

### (f) Ngữ nghĩa giá trị điền — cả hai giá trị đều là "tổng hợp", không phải claim thật
- Giá trị điền claimed = finished CHÍNH XÁC (cf 0) cho cả 3 run — không bao giờ là giá trị dispatch/sched. Một claim thật luôn kèm event `dispatched` và claimed ≈ thời điểm dispatch (xem 210e4d88/68223e3e: claimed = sched, có dispatch event; xem các run requeue bình thường: claimed ≈ finished − 12 s, có event requeue).
- Cả hai hướng (điền `:= finished`, xóa `:= NULL`) đều không để lại event nào. Điều này phù hợp với: một tiến trình bảo trì/scheduler-side ghi trực tiếp vào `job_runs` mà không ghi event (cả hai chiều), HOẶC một lớp projection/read-path suy diễn giá trị khác với hàng lưu trữ.

## §4. Đếm lại bằng lần đọc mới nhất (02:40Z 08/12) — KHÔNG trộn số đọc cũ

- **Phantom: 21** (GIỮ so với 254). Danh sách đầy đủ (claimed NULL, started NULL, succeeded — đọc tươi lần này): 221634a3, 7fd9227a, b49c280f, c74077bf, ab6aece3, 5e330e79, 4568858f, 553a569c, 0e2286e3, e1ff514b, fa7639b2, 3847d82f, **356a3fa1, add274a7, 99f456df** (3 run revert), 320439ef, e0389492, 54b0e78e, 9b388b86, 7fc40a80, e0a643e7. Tổng số hàng started-NULL succeeded = 23 = 21 phantom + 2 claim thật (210e4d88, 68223e3e — claimed = sched, có dispatch event, KHÔNG phải phantom).
- **Sub-60: 27 run / tổng cf 250** (was 26 / 233 ở 254). +1 run duy nhất: **88536d4e cf 17** (run của đợt 254: sched 1796686551, claimed 1796695988, finished 1796696005 = 02:33:25Z 08/12 — finished SAU lần đọc của T7-254 (23:44Z), TRƯỚC khi đợt 255 mở (02:35:51Z); là run bình thường có worker, cf 17). 3 run revert đóng góp 0 (claimed NULL → cf không xác định → loại). Tổng cf kiểm bằng cộng tay: 18+8+9+8+5+5+8+18+7+17+8+14+6+9+7+5+4+8+11+4+7+7+6+10+12+12+17 = **250** — KHỚP query.
- Danh sách sub-60 đầy đủ (27 run, theo sched): 2b7decfc 18, c51c499b 8, c3b5a9be 9, d7b65d91 8, 94cbe5fa 5, 70303ecd 5, c2d2b185 8, c1d8e8b8 18, 917d0ef6 7, 8bdc2bf4 17, 4b8f96db 8, 7d25f2d2 14, fd0e55a1 6, 7b70952e 9, e3573788 7, 73f196fd 5, 91a1de22 4, 3568b51d 8, 661f01ed 11, 01f9f23f 4, d93170b1 7, fa6949e4 7, be881850 6, 141d2dde 10, 572f86ef 12, 5d8d1aaa 12, 88536d4e 17.
- GHI CHÚ PHƯƠNG PHÁP: "tổng" ở đây = **tổng các cf** (không phải số hàng job_runs — bảng chỉ còn giữ 57 hàng do prune; số hàng sub-60 = 27, tổng cf = 250). T7 các đợt sau dùng chung quy ước này thì số mới so sánh được.
- **Run 268 (sched 1796416551): VẪN KHÔNG CÓ HÀNG** (query `scheduled_for_utc = 1796416551` = 0 hàng, đọc tươi 02:40Z) — ghi nhận như cũ, không phải phantom, không chiếm số CA.
- **KHÔNG đổi verdict CA nào**: trio cf 0/không xác định < 60, ngoài chuỗi A, ngoài F-218/(c2). CA #86 (run 88536d4e, cf 17) đã được parent-254 PHÁN KHÔNG TÍNH ở (c)-254 — T1 không phán lại.

## §5. Cơ chế revert — kết luận điều tra (đề xuất, parent quyết FINAL)

**Kết luận: KHÔNG XÁC ĐỊNH ĐƯỢC cơ chế từ bằng chứng chỉ-đọc mà T1 có.** Không có audit trail (không event, không maintenance marker, không terminal signal) ghi lại bất kỳ lần điền hay xóa nào. Ba giả thuyết còn đứng, xếp theo độ khả thi:

- **H1 (khả thi nhất — hai pass bảo trì ngược chiều):** một pass backfill đặt `claimed := finished_at` cho các hàng succeeded thiếu claimed (đánh dấu "đã claim lúc kết thúc"), và một pass kiểm chứng đặt `claimed := NULL` cho các hàng không có dispatch event (phantom validation). Hai pass chạy độc lập, không đồng bộ; trạng thái quan sát được tại mỗi lần đọc = pass nào chạy sau cùng. Phù hợp với: giá trị điền luôn đúng `= finished` (không phải giá trị dispatch thật); lần xóa không để lại event; dao động 2 chu kỳ; chỉ 3 run bị chạm (pass chỉ quét một tập hẹp — có thể là các run từng được flag ở đợt 246 — nhưng bộ chọn không đọc được từ DB).
- **H2 (không loại trừ — lệch read-path):** lần đọc T7-253 (FILL #2, đúng 1 lần đọc) có thể gặp snapshot/projection lệch, trong khi giá trị lưu trữ thật vẫn NULL suốt 246 → 255. Phù hợp với: FILL #2 chỉ xuất hiện 1 lần đọc; nhưng KHÔNG giải thích được FILL #1 kéo dài ≥ 18 lần đọc (đợt 228 → 245) — trừ khi cả chuỗi đọc đó cùng gặp một projection lệch ổn định, khả năng thấp.
- **H3 (yếu — restart-recovery tự ghi claimed):** recovery sau restart ghi claimed cho hàng nó chạm. Phù hợp về mặt thời gian (mọi cửa sổ chuyển trạng thái đều có recovery), nhưng tần suất nền (~1/3,2h) làm tương quan này không có sức phân biệt, và mọi lần requeue đều nhắm run đang chạy chứ không phải trio. Chỉ giữ làm giả thuyết phụ, không dùng làm kết luận.
- Điều CHẮC CHẮN: (1) giá trị claimed của 3 run này là **KHÔNG ỔN ĐỊNH theo thời gian** — đã lật 2 chu kỳ trong 2 ngày; (2) cả hai giá trị đều là tổng hợp (không có dispatch event đỡ lưng); (3) hiện tượng chỉ chạm đúng 3 run này, không phải mẫu chung của toàn bộ phantom.

## §6. Đề xuất quy tắc đứng (parent quyết FINAL ở §14.2-255)

- **(R1) Đọc tươi bắt buộc:** T7 (và mọi luồng dùng claimed/finished) PHẢI đọc lại `claimed/finished/started_at` từ `scheduler.job_runs` trong chính đợt của mình trước khi phán — KHÔNG dùng số đọc của đợt trước, theo CẢ HAI CHIỀU (điền và revert đều xảy ra; số cũ có thể lệch theo hướng nào cũng được).
- **(R2) Đóng dấu giờ đọc:** mọi số đếm phantom/sub-60 phải kèm giờ đọc UTC + câu query đã dùng; số đếm không có giờ đọc thì không được trích dẫn sang đợt sau.
- **(R3) Gắn cờ cf 0 tổng hợp:** run nào có claimed = finished (cf 0) mà KHÔNG có dispatch event thì ghi cờ "cf 0 synthetic, no dispatch" — vẫn đếm vào sub-60 (cf 0 < 60) nhưng KHÔNG được coi là claim thật cho CA/F-218/(c2), và không được dùng để kết luận run "có worker".
- **(R4) Đọc lại khi số lật:** nếu phantom/sub-60 lật so với đợt trước (vd phantom ±3), T7 phải đọc lại tập lật lần thứ hai trong cùng đợt (cách lần đầu ≥ 30 phút nếu được) và báo cả hai lần đọc kèm giờ; chỉ khi hai lần đọc khớp nhau mới chốt số.
- **(R5) Lật số không đổi verdict:** dao động claimed của 3 run (hoặc bất kỳ phantom nào) KHÔNG tự nó đổi verdict CA/F-218/(c2) — verdict chỉ đổi khi có bằng chứng worker/dispatch mới (event `dispatched`/`requeued`/`claimed` thật). Ghi lật số như quan sát có ngày giờ, không như thay đổi verdict.
- **(R6) Chỉ đọc, không sửa:** KHÔNG ai được ghi đè `worker_claimed_at_utc` trong `job_runs` để "sửa" số liệu — T1/T7 chỉ đọc. Nếu parent muốn cố định giá trị, đó là quyết riêng, ghi vào aggregate, không ghi vào DB.

## §7. Bằng chứng + phương pháp (để parent/T10 kiểm lại)

- Query 1 (3 run): `SELECT ... FROM scheduler.job_runs WHERE run_id LIKE '356a3fa1%' OR ...` — 3 hàng, claimed NULL cả 3 (đọc ~02:40Z).
- Query 2 (started-NULL succeeded): 23 hàng = 21 NULL claimed + 2 claimed = sched.
- Query 3 (claimed = finished): **0 hàng** trong toàn bảng.
- Query 4 (events của 3 run): chỉ 3 event `succeeded` (eid 13033/13061/13080).
- Query 5 (events của 21 phantom): chỉ event `succeeded` (21 event, 0 dispatch).
- Query 6 (sub-60): 27 hàng, cf 5–18, tổng 250 (cộng tay khớp).
- Query 7 (events phi-routine 17:44–23:44Z 07/12): chỉ 4 event — 2 cặp requeue/reattach (572f86ef @19:37:12Z; 5d8d1aaa @21:39:31Z).
- Query 8 (events phi-routine 11:00–23:44Z 06/12): 9 event — 4 cặp requeue/reattach (8ca661ca @11:49/@13:41Z; 661f01ed @18:02/@19:43Z) + 1 `timeout` (8ca661ca @14:40:50Z).
- Query 9 (tần suất nền): 15 `requeued_after_restart` trong 48h (06–07/12) ≈ 1/3,2h.
- Query 10 (maintenance markers mới nhất): 30 marker, không gì về claimed.
- Query 11 (terminal signals của 3 run): 0 hàng.
- Query 12 (run 268): 0 hàng.
- Query 13 (fs 300–1200): 5 hàng — trio (358/360/358), 7fc40a80 (1.056), 7d25f2d2 (453, claimed thật).
- Query 14 (job_runs mới nhất): run 255 (31ae1aea) đang chạy; 88536d4e finished 02:33:25Z.
- Dòng thời gian các đợt trước lấy từ T7-228/234/236/240/241/242/243/244/245/246/252/253/254 trên đĩa (phantom 18 từ ≤228 → 245; 21 ở 246–252; 18 ở 253; 21 ở 254) — không tin bất kỳ khẳng định "parent" nào trong file khác ngoài §14.2-254 bản parent thật.
- Giới hạn điều tra: `muse.db` chỉ cho SELECT; không có bảng audit/version history cho `job_runs`; không đọc được code scheduler. Mọi giả thuyết cơ chế ở §5 đều là suy luận từ tương quan + ngữ nghĩa giá trị, không phải bằng chứng trực tiếp — parent quyết.
- T1 KHÔNG ghi file nào vào repo-1 trong cửa S1/D1 (LIMITS viết vào scratch trước, nộp sau khi cửa đóng — xem log nộp). 0 lần ghi trong S1/D1. KHÔNG PUSH. KHÔNG sửa code sản phẩm (đợt điều tra/đo đạc).
