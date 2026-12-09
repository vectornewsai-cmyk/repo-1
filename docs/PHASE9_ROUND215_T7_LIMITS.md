# PHASE 9 — ROUND 215 — T7 SCHEDULER LIMITS

- **Luồng:** T7 (scheduler, nền) — verdict run 225/226 + CA #45 + (m) #151 FINAL + slot + lặng.
- **Đợt:** 215 — đợt thứ 25 theo hướng mới, Editing Core — Audio Mixer tiếp.
- **Run đợt này:** run 226 (4a4bc21d, sched 14:35:51Z 29/11) — RUNNING lúc đóng cờ.
- **Đóng cờ:** ~16:31Z 29/11/2026 (hạn cờ ~17:00Z, hạn cứng 17:35:51Z). T7 đóng trong hạn cờ.
- **Nguồn quyết duy nhất (theo đĩa lúc đo, kèm giờ):** aggregate-214 `docs/PHASE9_ROUND214_LIMITS.md` **73.859 B, md5 `de6942e7`, §14.2-214 do lượt handoff run 225 viết + parent lượt cron run 226 đính chính (q) 214→215 và boot #151→#152; nguồn gốc CHƯA NGÃ NGŨ; tổng điền sẵn GIỮ 23; đợt sạch = 16; parent-214 = 215** §14.1 (n)/(n1)/(f)/(r) + §14.2 (n)/(n1)/(f)/(o2)/(q)/(r) + LIMITS T7-214 — cộng DB trực tiếp (`scheduler.job_runs`, `scheduler.events`).
- **Phương pháp:** mọi số từ DB trực tiếp + kiểm trên đĩa (`md5sum`/`stat`/`date -d`/`last`/`journalctl`/`uptime`); appendix `round215-t7/appendix215.py` → `appendix215.txt`: **101 assert, 0 FAIL**. Dữ liệu thô: appendix nhúng trực tiếp các giá trị truy vấn từ `muse.db` (events 12287–12322 + 12266–12268, danh sách CA 34 dòng, slots) + `round214-t7/appendix214.py` (EV214) cho biên/đối chiếu; mọi tổng đều có SQL anchor đối chiếu độc lập (xem §10). KHÔNG dùng script /tmp của các đợt trước — appendix215.py viết mới hoàn toàn, tên file khác. Script đếm của parent (`/tmp/ww214-count.py` + `/tmp/ww214-xcheck.sh`) chỉ dùng để XÁC MINH §14.2-214, không dùng làm nguồn quyết (q)/nguồn gốc.
- **Dữ liệu thô:** `round215-t7/{appendix215.py, appendix215.txt}`.

## KẾT LUẬN LỚN NHẤT

1. **Run 225 (đợt 214) SUCCEEDED** 14:35:03Z (finished 1795962903; eid 12296) — **chuỗi SUCCEEDED 1 → 2 (đề xuất)**, lần thứ hai liên tiếp SUCCEEDED sau chuỗi 4 TIMEOUT (220–223). Claimed VIẾT LẠI **+10.663 s** (1795952151 → 1795962814 = finished − 89 s): **cf CUỐI = 89 s, cf GỐC = 10.752 s — CẢ HAI ≥ 60 → CA #45 TÍNH, robust (khác #43/#44 — lần đầu hai cách đọc CÙNG chiều).** Mẫu claimed-viết-lại-sát-finished xảy ra **LẦN THỨ BA LIÊN TIẾP** (#43 cf 8, #44 cf 37, #45 cf 89) — **theo (n1)-214, parent XEM LẠI định nghĩa CA lúc đóng đợt này (F-215-T7-1).**
2. **Run 226 (đợt 215, lượt này) RUNNING; dispatch +0 s** (started = sched = 1795962951, 14:35:51Z) — lần thứ hai liên tiếp dispatch đúng giờ tuyệt đối; scheduler đã hồi phục hẳn. **Reboot #152 xảy ra TRƯỚC khi đợt 215 mở** (14:30:32Z) — lần đầu kể từ đợt 210 T7 không bị giết sleep giữa đợt. **Claimed 1795962951** (snapshot cho T7-216).
3. **Họ CA — đề xuất: #45 TÍNH → cộng dồn 40 → 41 = 25S/11T/5F; cửa sổ GIỮ 38 = 22S/11T/5F (đối chiếu).** Lệch phương pháp 2S → 3S (cf-110 lăn ra khỏi cửa sổ đợt 215).
4. **Boot: #151 CHẾT ~14:30:32Z, sống 7.387 s (2h03m07s); #152 MỚI** (e8612c45, btime 14:30:32Z). **(m) #151 FINAL = 0 (đề xuất) — T7 đối chiếu độc lập KHỚP T2-215 TỪNG SỐ** (THÔ +54,273/+54,431/+54,588; envelope trần kết luận cả ba NGOÀI cửa, biên ≥0,963 s — KHÔNG cần hiệu chuẩn tươi). **n 71/81 → 71/82 ĐIỀU KIỆN.** (m) #56 attempt 57: +0, tổng GIỮ 222. Mù #58: 0 REAL. EPERM #134: sóng TẮT. POSTBOOT #151/#152 đều CÓ cờ; tổng boot-không-cờ VẪN 35.
5. **Cửa slot đợt 215 LÀNH HOÀN TOÀN:** HB 5/5 (**5× −316**, 0× −315, **0× −320**), DR 2/2 (=sched), FP 2/2 (=sched, mỗi cái 1 run — KHÔNG lặp lại trùng FP-18 đợt 214). **Đề xuất chuỗi lành 10 → 11.**
6. **Max gap 1.579,834 s — nhịp HB → feed-pulse DƯỚI ngưỡng 1.580 s chỉ 0,166 s, BẰNG HỆT đợt 214 tới từng mili-giây** (lần thứ sáu liên tiếp nhịp này chạm ngưỡng). **KHÔNG phải OUTAGE** (dưới ngưỡng; scheduler sống khỏe cả hai đầu; eid liên tục). **0 OUTAGE mới; S12 = OUTAGE #10 đứng; tổng lặng 29/11 UTC = 0 s.** Gap là hằng số cấu trúc của lịch cố định (HB :15:34 → FP reconciled :41:54) — T7 đề xuất GIỮ ngưỡng 1.580 s (xem F-215-T7-3).
7. **W1: CÓ VI PHẠM THẬT đợt này — chuỗi 0 vi phạm 1 → 0 (đề xuất).** F-215-T2-2: LIMITS T2-215 v1 ghi TRONG W1c (1 file, mtime 16:00:26.959Z — T2 tự báo + T7 xác minh độc lập). F-215-T4-1: Chrome P3 chạy xuyên W1a, đóng góp tải attempt1. F-215-T4-2: hole-recheck T2 chạy pha nặng trong W1b (T2 biết có thể đang có cửa mà vẫn chạy). Cả ba đều cùng họ tiền lệ F-213-P4-1 (VI PHẠM NHẸ) — parent phán số lượng/mức ở (p1)-215. F-215-T4-5 (P3 abort-JSON) T4 khuyến nghị KHÔNG tính; F-215-T4-6 (lock files của chính T4) không phải vi phạm; log daemon miễn theo (p2).
8. **Yên #83: 1/1 HỢP LỆ (attempt3, T4-215)** — chuỗi 0 lượt hợp lệ ĐỨT (#81 0/1 → #82 0/1 → #83 1/1); chân yên của FULL PASS đợt 215 ĐỦ. P3' 59 → 60.
9. **T2-215 LIMITS đã sửa** (22.489 B / `96a82deb` → 23.821 B / `5ea149a6`, 16:22:28Z — bổ sung W1c + F-215-T2-2); **.done T2 CHƯA CÓ lúc T7 đóng** — T10 xác minh. T4-215 LIMITS 24.002 B / `9859c816` (chưa .done); P3-215 LIMITS 28.099 B / `e7d819b8` + .done. T56/T8/T9/P4 chưa đóng lúc T7 đóng cờ.
10. **W1:** T7: 0 lần ghi file trong W1 (mọi lần ghi đều sau khi kiểm W1 vắng; appendix/LIMITS/.done/paths viết sau khi W1c đóng hẳn 16:00:39Z + kiểm lại trước mỗi lần ghi).

## §1. Run 225 (ec1d607c) — run đợt 214 — SUCCEEDED → CA #45

- sched 1795952151 = 11:35:51Z; finished 1795962903 = 14:35:03Z; status `succeeded`, `worker_execution_timed_out` false, attempt 1; gen cuối `cron_boot_bfc7488e…` (post-#152, viết lại sau requeue #152 — cùng gen với run 226).
- Event succeeded eid 12296 lúc 1795962903.680Z (14:35:03.680Z). Result summary (DB): "Round 214 đóng sổ xong (aggregate 52,710 B / fa7c8bfe, §14.2 đã viết trống). Hạn kế tiếp: lượt cron 21:35 +07 29/11/2026 (run 226, boot #151 hiện tại) cần mở Đợt 215 theo §14.1(r) với 12 luồng song so..." — khớp aggregate-214 TRƯỚC khi parent điền §14.2 (73.859 B / `de6942e7` sau khi điền).
- **Dispatch +0 s:** started gốc = sched = 1795952151 (event dispatched eid 12251 lúc 11:35:51.131Z) — lần đầu dispatch đúng giờ tuyệt đối kể từ run 217 (theo T7-214); chuỗi dispatch muộn 5 đợt đã đứt từ run 225.
- **Requeue sau reboot #152:** requeue eid 12293 lúc 14:31:11.110Z (+39,110 s sau btime #152 14:30:32Z), dispatched eid 12294 lúc .464Z, reattached eid 12295 lúc .553Z. started viết lại 1795952151 → 1795962671 (**+10.520 s** = đúng giờ requeue); gen viết lại → `cron_boot_bfc7488e…`; **claimed VIẾT LẠI** (xem dưới — khác requeue #151, khi claimed KHÔNG viết lại).
- **Claimed VIẾT LẠI +10.663 s:** snapshot T7-214 lúc đóng cờ (~14:08Z) = 1795952151; giá trị cuối = 1795962814 = 14:33:34Z. 1795962814 − 1795952151 = **10.663**. = finished − 89 s. Viết lại xảy ra lúc/kề lúc finish (claimed mới 14:33:34Z, sau requeue 14:31:11Z tới 143 s — KHÔNG phải lúc requeue).
- **cf CUỐI** = finished − claimed cuối = 1795962903 − 1795962814 = **89 s**. **cf GỐC** = finished − claimed gốc = 1795962903 − 1795952151 = **10.752 s**. **CẢ HAI ≥ 60 — CÙNG CHIỀU (robust).**
- **Làm việc 10.752 s** (started gốc 11:35:51Z → finished 14:35:03Z); finished sớm **48 s** trước thời điểm hết budget ~14:35:51Z (dispatch + 10.800 s).
- **Đề xuất T7-215: CA #45 TÍNH.** Lý do: (a) định nghĩa danh sách đứng (finished − claimed HIỆN TẠI ≥ 60 s) bao run 225 (cf = 89); (b) tiêu chí robust cả hai cách đọc ĐẠT — lần đầu tiên sau #43/#44 hai cách đọc cùng chiều (cf cuối 89 ≥ 60 VÀ cf gốc 10.752 ≥ 60); (c) không còn tranh cãi cách đọc nào — dù parent giữ claimed cuối hay quay về claimed gốc thì run 225 vẫn là CA.
- **Mẫu claimed-viết-lại-sát-finished LẦN THỨ BA LIÊN TIẾP (F-215-T7-1):** #43 (run 223, timeout): claimed +10.800 → cf cuối 8; #44 (run 224, succeeded): claimed +8.613 → cf cuối 37; #45 (run 225, succeeded): claimed +10.663 → cf cuối 89. Cả ba lần, claimed mới đều nằm sát finished (< 100 s), trong khi cf gốc đều ≥ 8.650 s. Theo (n1)-214, **parent XEM LẠI định nghĩa CA lúc đóng đợt 215** — T7 chỉ nêu, không tự đổi định nghĩa. Ghi nhận: lần này mẫu KHÔNG làm đổi verdict CA (cả hai cách đọc đều ≥ 60), nhưng nó đã làm được điều đó ở #43/#44 — nếu mẫu tiếp diễn (CA #46), định nghĩa claimed-cuối sẽ tiếp tục cho kết quả khác claimed-gốc.
- **Hệ quả chuỗi:** SUCCEEDED **1 → 2 (đề xuất)** — run SUCCEEDED gần nhất trước đó: run 224 (chuỗi 1 sau khi đứt 4 TIMEOUT 220–223). Run 225 là run đợt 214 nhưng kết thúc trong cửa sổ T7-215 (14:35:03Z), nên T7-215 theo dõi và đề xuất CA theo nhiệm vụ (r)-214.

## §2. Run 226 (4a4bc21d) — run đợt 215 — RUNNING

- sched 1795962951 = 14:35:51Z; status `running`, finished NULL, attempt 1.
- **Dispatch +0 s:** started = sched = 1795962951 (event dispatched eid 12298 lúc 14:35:51.108Z) — **lần thứ hai liên tiếp dispatch đúng giờ tuyệt đối** (run 225 +0, run 226 +0); scheduler đã hồi phục hẳn sau chuỗi timeout 220–223.
- claimed = **1795962951** = sched = started gốc (snapshot cho T7-216).
- gen `cron_boot_bfc7488e…` (post-#152 — cùng gen với run 225 sau requeue #152).
- Run 226 chưa kết thúc lúc T7-215 đóng cờ (~16:31Z) — kết quả cuối (succeeded/timeout/failed) do T7-216 xác định; nếu timeout, cf sẽ tính từ claimed 1795962951 (snapshot này) và cf gốc; timeout dự kiến ~17:35:51Z (= hạn cứng đợt 215; dispatch 14:35:51Z + 10.800 s budget).

## §3. Runs 209–226 ỔN ĐỊNH

So với snapshot T7-214 (claimed/finished/cf/status), tất cả không đổi NGOẠI TRỪ run 225 (RUNNING → SUCCEEDED, đúng như dự báo "T7-215 xác định") và run 226 (mới, RUNNING). **Claimed-gốc vs claimed-cuối cho MỌI run (theo (n1)-214):** runs 209–222: claimed-gốc = claimed-cuối (0 lần viết lại nào khác — T7-214 xác minh 16/16 run ổn định qua 2 snapshot liên tiếp T7-213/T7-214); chỉ 223/224/225 có viết lại (ghi rõ gốc/cuối dưới đây):

| Run | sched | claimed-gốc | claimed-cuối | finished | cf cuối | cf gốc | status |
|---|---|---|---|---|---|---|---|
| 209 | 1795779351 | 1795790026 | 1795790026 | 1795790113 | 87 | 87 | succeeded |
| 210 | 1795790151 | 1795801026 | 1795801026 | 1795801195 | 169 | 169 | timeout |
| 211 | 1795800951 | 1795802669 | 1795802669 | 1795802675 | 6 | 6 | succeeded |
| 212 | 1795811751 | 1795822387 | 1795822387 | 1795822490 | 103 | 103 | failed |
| 213 | 1795822551 | 1795833351 | 1795833351 | 1795833472 | 121 | 121 | timeout |
| 214 | 1795833351 | 1795833472 | 1795833472 | 1795836354 | 2882 | 2882 | failed |
| 215 | 1795844151 | 1795854986 | 1795854986 | 1795855221 | 235 | 235 | timeout |
| 216 | 1795854951 | 1795864659 | 1795864659 | 1795864744 | 85 | 85 | succeeded |
| 217 | 1795865751 | 1795875676 | 1795875676 | 1795875845 | 169 | 169 | succeeded |
| 218 | 1795876551 | 1795885847 | 1795885847 | 1795885859 | 12 | 12 | succeeded |
| 219 | 1795887351 | 1795898075 | 1795898075 | 1795898204 | 129 | 129 | failed |
| 220 | 1795898151 | 1795909004 | 1795909004 | 1795909308 | 304 | 304 | timeout |
| 221 | 1795908951 | 1795920109 | 1795920109 | 1795920249 | 140 | 140 | timeout |
| 222 | 1795919751 | 1795931230 | 1795931230 | 1795931494 | 264 | 264 | timeout |
| 223 | 1795930551 | 1795931495 | 1795942295 | 1795942303 | 8 | 10808 | timeout |
| 224 | 1795941351 | 1795942304 | 1795950917 | 1795950954 | 37 | 8650 | succeeded |
| 225 | 1795952151 | 1795952151 | 1795962814 | 1795962903 | 89 | 10752 | succeeded |
| 226 | 1795962951 | 1795962951 | 1795962951 | — | — | — | running |

**17/17 run còn lại ổn định, 0 lần viết lại nào khác** (chỉ run 225 đổi claimed/finished theo đúng dự báo + run 226 mới vào). Run 223/224 ổn định — CA #43/#44 đã được parent phán KHÔNG TÍNH ở §14.2-213 (n1) / §14.2-214 (n1).

## §4. Họ CA — đếm lại từ DB

- Cửa sổ 7 ngày: COUNT **57** run vcut, sớm nhất sched 1795358151, muộn nhất 1795962951 (run 226), **span đúng 604.800 s**. Purge lăn +10.800 s cả hai đầu (sớm nhất 1795347351 → 1795358151); run lăn ra sched 1795347351 (cf 110, S — LÀ dòng CA, khác các đợt trước khi dòng lăn ra không phải CA) — DB đã purge dòng này (xác minh: sum anchor 7.862 − 110 + 89 = 7.841 khớp SQL).
- Danh sách CA (finished − claimed ≥ 60 s, trong cửa sổ): **34 dòng**, cf theo thứ tự: 82, 109, 88, 86T, 163T, 110, 85, 94, 128, 202F, 146T, 158, 63, 103F, 106, 117, 359, 230T, 186, 119T, 70, 87, 169T, 103F, 121T, 2882F, 235T, 85, 169, 129F (#39, run 219), 304T (#40, run 220), 140T (#41, run 221), 264T (#42, run 222), **89S (#45, run 225)**.
- Split DB: **18S / 11T / 5F** (tổng cf 7.581; min 63, max 2.882; tổng cf toàn cửa sổ 7.841 — cả hai khớp SQL anchor).
- So với T7-214: **danh sách CA đổi 2 chỗ** (dòng cf-110 đầu tiên lăn ra khỏi cửa sổ; dòng cf-89 run 225 thêm vào cuối) — số dòng GIỮ 34, split GIỮ 18S/11T/5F, tổng cf 7.602 → 7.581 (−21).
- **Họ 215 — hai cách tính (parent ĐÃ PHÁN phương pháp ở §14.2-212 (n1): cộng dồn là chuẩn chính thức; cửa sổ chỉ là đối chiếu):**
  - (i) Theo phương pháp cộng dồn của parent (lấy họ 214 = 40 làm gốc, #44 KHÔNG TÍNH): **41 = 25S/11T/5F nếu #45 TÍNH (đề xuất T7-215).**
  - (ii) Theo công thức cửa-sổ (34 dòng − 1 + 5 hồ sơ): **38 = 22S/11T/5F (đối chiếu).**
  - Lệch giữa hai cách **2S → 3S** (thêm cf-110 lăn ra khỏi cửa sổ đợt 215 — §14.2-212 (n1) phán đây là **lệch phương pháp, không phải lỗi của bên nào**).
- **Đề xuất T7-215: TÍNH #45 → họ CA 41 (25S/11T/5F) theo cách (i).** Lý do: robust cả hai cách đọc (cf CUỐI 89 ≥ 60 VÀ cf GỐC 10.752 ≥ 60) — lần đầu tiên sau #43/#44 không còn tranh cãi cách đọc.

## §5. Boot #151 / #152 + (m)

- **Boot #151 (24427582, btime 12:27:25Z) CHẾT ~14:30:32Z, TRƯỚC khi đợt 215 mở 5m19s** — sống **7.387 s (2h03m07s)**. Boot đo thực tế đợt 215 là #152 (toàn đợt).
- **Boot #152 (e8612c45-b147-4f22-9ee3-f426cbdfb785, btime 1795962632 = 14:30:32Z):** gap từ #151 = **7.387 s**. Reboot #152 xảy ra SAU T10-214 đóng (~14:28Z), TRƯỚC đợt 215 mở (14:35:51Z) — KHÔNG giết sleep của T7 đợt này (lần đầu kể từ đợt 210). T01-215 survey #151 + #152 (14 nguồn tươi độc lập, 15:13–15:19Z).
- **POSTBOOT #151 CÓ cờ** (poll0 12:32:55Z, md5 `22b7ec00` — T01-215 verify byte-identical); **POSTBOOT #152 CÓ cờ** (poll0 15:15:48Z, md5 `f1b247fc` — T01-215 verify byte-identical; T4-215 đối chiếu khớp trong windows.md). (c): #146/#147/#148/#149/#150/#151/#152 đều CÓ cờ; **tổng boot-không-cờ VẪN 35.**
- **POSTBOOT #152 ghi MUỘN (F-215-T7-5):** cờ ghi lúc 15:15:48Z — 45m16s sau btime #152 (14:30:32Z), vì watcher-214 chết theo reboot #152 và watcher-215 spawn muộn (T56-215; khoảng không-watcher sau reboot ~45 phút — ngắn hơn watcher-213 2.213 s nhưng dài hơn nhiều so với watcher-214 spawn 1, 201 s sau mốc mở đợt). T01-215 ghi F-215-T01-1 (cờ ghi giữa lúc survey) + F-215-T01-2 (evidence ghi sai tạm thời, đã đính chính).
- **(m) #151 — T7 THÔ 0, T2-215 FINAL = 0:** T7 đo lại từ `scheduler.events` (eid 12266–12268): requeue +54,273 s / dispatched +54,431 s / reattached +54,588 s — **KHỚP T2-215 §3 từng số**. Envelope trần (d ∈ [−0,13; 2,51], φ ∈ [0; 1)): requeue E ∈ [50,763; 54,403] (NGOÀI trên 49,8, biên ≥0,963 s), dispatched [50,921; 54,561] (biên ≥1,121 s), reattached [51,078; 54,718] (biên ≥1,278 s) — **KHỚP T2-215 §3 từng số**. Để vào cửa cần d+φ ≥ 4,473 s, vượt max envelope 3,51 s ~0,96 s. **T7 đồng ý FINAL #151 = 0 (ÂM), robust STRONG — envelope trần đã kết luận; KHÔNG cần hiệu chuẩn tươi và cũng KHÔNG THỂ (#151 đã chết, journal mất theo reboot #152).** Drift/phi tươi trên #152 (T2-215 đo 15:29:50–15:30:10Z: d ∈ [+1,096; +1,151), φ = +0,449, d+φ ∈ [1,544; 1,601)) KHÔNG được dùng cho FINAL #151 (khác boot — T2-215 ghi rõ; T7 xác nhận đúng).
- **n: 71/81 (sau FINAL #149/#150 = 1, theo (m)-214) → 71/82 — ĐIỀU KIỆN** (chỉ còn phụ thuộc parent chấp nhận FINAL #151 = 0 ở §14.2-215). T2-215 LIMITS bản sửa 23.821 B, md5 `5ea149a6` (16:22:28Z; bản đầu 22.489 B / `96a82deb` — xem F-215-T2-2).
- **(m) #56: GIỮ 222, CONDITIONAL** (T2-215 attempt 57: +0; mù #58: 156 jump witness, 0 REAL; EPERM #134 wave OFF).
- **Host-side:** KHÔNG XÁC ĐỊNH cho reboot #151→#152 lúc 14:30:32Z — dmesg đọc kernel buffer EPERM (cùng kết luận T7-209 cho #143); journal + wtmp chỉ còn boot hiện tại (first entry 14:30:45Z trên #152, theo mẫu +13 s); không syslog/kern.log. Các reboot gần đây: #149→#150: 7.252 s; #150→#151: 6.848 s; #151→#152: 7.387 s — vẫn phù hợp reboot host theo lịch ~2h, nhưng không chứng minh được từ trong VM.

## §6. Cửa slot đợt 215

Cửa sổ đếm T7-215: sau khi T7-214 đóng (~14:08Z) tới khi T7-215 đóng (~16:31Z). Đối chiếu: HB 14:15:34Z −316/−316, DR 15:00Z =sched (đều khớp T7-214).

**Heartbeat (HB) — 5/5:**
| sched | started−sched | finished−sched |
|---|---|---|
| 14:20:50Z | −316 | −316 |
| 14:50:50Z | −316 | −316 |
| 15:20:50Z | −316 | −316 |
| 15:50:50Z | −316 | −316 |
| 16:20:50Z | −316 | −316 |

- 5× −316/−316, **0× −315** (mẫu −315 đợt 213 không lặp lại — mẫu −316 đứng yên trở lại), **0× −320**. 0 thiếu, 0 muộn. Lũy kế: HB thiếu GIỮ 65, tổng 747 + 5 = **752**.

**Deterministic-doctor (DR) — 2/2:** 15:00Z, 16:00Z — cả hai started = finished = sched chính xác. Lũy kế: DR thiếu GIỮ 66, tổng 444 + 2 = **446**.

**Feed-pulse (FP) — 2/2:** FP-21 14:41:54Z, FP-22 15:41:54Z — started = finished = sched, mỗi cái 1 run duy nhất (KHÔNG lặp lại trùng FP-18 đợt 214 — F-214-T7-2 không lặp lại).

**Đề xuất: chuỗi slot lành 10 → 11** (HB 5/5 + DR 2/2 + FP 2/2, 0 lần −320; parent đã chấp nhận 9 → 10 ở (n)-214).

## §7. Lặng / gaps

- Events eid **12287–12322 liên tục, 36/36, 0 thiếu** (3 event biên DR 14:00 + 33 event đợt này). Nhóm theo luật appendix209 (nhóm mới tại `reconciled`, kết tại `succeeded`): **12 nhóm / 11 gap** trong cửa.
- Các gap trong cửa (giây): 933,757 (biên); 936,928; 47,375; 362,928; 219,649; 865,924; 933,792; **1.579,834 (MAX)**; 219,317; 865,920; 933,783.
- **Max gap 1.579,834 s** = HB succeeded 15:15:34.261Z → reconciled 15:41:54.094Z (nhóm FP-22) — mẫu HB → feed-pulse. **DƯỚI ngưỡng 1.580 s chỉ 0,166 s — BẰNG HỆT đợt 214 tới từng mili-giây (1.579,834 s cả hai đợt)** — lần thứ sáu liên tiếp nhịp này chạm ngưỡng (210: dưới 0,172 s; 211: VƯỢT 3,050 s thành lặng giả; 212: dưới 0,223 s; 213: dưới 1,619 s; 214: dưới 0,166 s; 215: dưới 0,166 s). **KHÔNG phải OUTAGE, KHÔNG cộng vào tổng lặng:** dưới ngưỡng; scheduler sống khỏe cả hai đầu (HB chạy đúng giờ ở đầu khoảng, FP-22 chạy đúng giờ ở cuối); không reboot nào trong khoảng; eid liên tục. Theo tiền lệ đợt 206 + (r)-207, nhịp này nay dao động quanh ngưỡng — T7-215 đã xem lại ngưỡng hay nhịp theo giao (F-214-T7-5) — xem F-215-T7-3.
- **0 gap vượt ngưỡng; 0 lặng thật.** Tổng lặng 29/11 UTC tới lúc đóng cờ = **0 s** (chỉ S12 thuộc 28/11 UTC).
- Gap 936,928 s (HB 14:15:34 → requeue run 225 14:31:11) chứa reboot #152 + requeue — KHÔNG phải lặng (scheduler đang hồi phục sau reboot; run 225 requeue + succeeded ngay sau đó). Gap 47,375 s (vcut succeeded 14:35:03 → reconciled 14:35:51) dưới ngưỡng — chứa lần dispatch run 226 đúng giờ; không phải lặng.

## §8. OUTAGE

- **0 OUTAGE mới.** S12 = OUTAGE #10 đứng (tổng lặng 28/11 UTC GIỮ 7.783,786 s).
- Max gap 1.579,834 s KHÔNG tạo OUTAGE mới (xem §7 — dưới ngưỡng).

## §9. Chuỗi + nguồn gốc + W1 + đối chiếu chéo

**Chuỗi:**
- SUCCEEDED: **đề xuất 1 → 2** (run 224 + run 225 SUCCEEDED liên tiếp).
- Slot lành: đề xuất **10 → 11** (HB 5/5 + DR 2/2 + FP 2/2, 0 lần −320 — xem §6).
- 0 vi phạm W1: **đề xuất 1 → 0** (có vi phạm thật đợt này — F-215-T2-2 + F-215-T4-1 + F-215-T4-2; xem dưới).
- (q) neo cho T10-215 (theo §14.2-214 (q) sau đính chính run 226): **parent-214 = 215 (lần thứ 215 liên tiếp); T10-215 trước 216 → sau 217; điều phối-215 = 218; parent-215 trước 218 → sau 219.**
- Chờ push 204–214 = 145/366/326/300 (theo (q)-214; T10-215 đếm lại).

**Nguồn gốc — §14.2-214 CHƯA NGÃ NGŨ (theo đính chính parent run 226 — tiền lệ đợt 186/187):**
- Aggregate-214: **73.859 B, md5 `de6942e7`** — §14.2-214 đủ 26 bullet (a)–(r) + ghi chú nguồn gốc CHƯA NGÃ NGŨ. T10-214 để §14.2 TRỐNG HOÀN TOÀN (aggregate lúc T10 đóng: 52.710 B / `fa7c8bfe`); parent lượt run 226 đã kiểm nội dung độc lập bằng dedup viết mới và đính chính (q) 214→215 + boot #151→#152.
- **Tổng điền sẵn GIỮ 23; đợt sạch = 16** (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213, 214). Sạch hay điền sẵn của đợt 215 do T10-216/main agent xác định ở lượt sau.
- **§14.2-214 KHÔNG bị viết lại trong đợt 215** (T4-215 kiểm 16:2xZ: aggregate VẪN 73.859 B / `de6942e7` — T4 §8(g); T01-215 kiểm 15:12Z + 15:19Z: không đổi; T2-215 kiểm lúc mở phiên + lúc T01/T5 survey: không đổi).

**Cửa yên W1 (T4-215, trên boot #152 — cả 3 attempt):**
- W1a (attempt1): MỞ 15:39:22Z → ĐÓNG NGOÀI 15:43:12Z (gỡ thực 15:43:10Z). W1b (attempt2): MỞ 15:45:53Z → ĐÓNG NGOÀI 15:49:28Z (gỡ thực 15:49:25Z). W1c (attempt3): MỞ 15:57:14Z → ĐÓNG NGOÀI 16:00:39Z (gỡ thực 16:00:38Z). Ngân sách attempt 3/3 đã dùng hết.
- **T4 verdict:** yên #83: **1/1 lượt hợp lệ** — attempt3 20/20 pass, exit 0, median 53,0 ms, LOP B 5/5; attempt1/attempt2 đều 20/20 exit 0 nhưng LOP B VI PHẠM (B1+B2) nên không hợp lệ. Chuỗi 0 lượt hợp lệ ĐỨT (#81 0/1 → #82 0/1 → #83 1/1). **P3' 59 → 60**; chuỗi median n=55 (mean ~47,9). T4 LIMITS 24.002 B, md5 `9859c816` (chưa .done lúc T7 đóng).
- **Chồng lấn trong W1 (quét mtime T4-215 + đối chiếu nội dung):** W1a: repo-1 **0 file**, hidden_files **1 file** — abort-JSON của P3 (F-215-T4-5, T4 khuyến nghị KHÔNG tính — ghi sau khi W1 gỡ thực). W1b: repo-1 **0 file**, hidden_files **0 file** theo quét mtime — NHƯNG có 2 sự kiện nội dung trong cửa (F-215-T4-2/F-215-T4-4: hole-recheck T2 + dir round215-t2 đổi). W1c: repo-1 **1 file** — LIMITS T2-215 (F-215-T4-3 = F-215-T2-2); hidden_files **2 file** — lock files của chính T4 (F-215-T4-6, không phải chồng lấn luồng khác). Log daemon (b2-spikes.log, ram-sampler.log) có nội dung trong cả 3 cửa — MIỄN theo (p2). `repo-1/W1-ACTIVE` không tồn tại sau đợt.
- **T7: 0 lần ghi file trong W1** (mọi lần ghi đều sau khi kiểm W1 vắng: kiểm trước khi ghi appendix 16:22Z, trước khi lưu appendix215.txt 16:28Z, trước khi ghi LIMITS này ~16:31Z; LIMITS/.done/paths viết sau khi W1c đóng hẳn 16:00:39Z). Reboot #152 (14:30:32Z) xảy ra TRƯỚC khi mọi cửa W1 mở — không có cửa W1 nào trên #151 đợt này.
- **(p1) — đề xuất của T7 cho parent phán từng sự kiện (xem §10 F-215-T7-2):** F-215-T2-2 (T2 ghi LIMITS trong W1c — VI PHẠM NHẸ thật, 1 file); F-215-T4-1 (P3 Chrome trong W1a — VI PHẠM NHẸ theo tiền lệ F-213-P4-1); F-215-T4-2 (T2 hole-recheck pha nặng trong W1b — VI PHẠM NHẸ, cùng họ); F-215-T2-1/F-215-T4-4 (cùng sự kiện T2-W1b — đếm MỘT lần, không đếm đôi); F-215-T4-5 KHÔNG TÍNH (T4 khuyến nghị); F-215-T4-6 KHÔNG PHẢI vi phạm. **Chuỗi 0 vi phạm 1 → 0** (đề xuất) — dù parent chỉ công nhận 1 trong 3 sự kiện thì chuỗi vẫn đứt.

**Đối chiếu chéo đợt 215 (lúc T7 đóng ~16:31Z):**
- .done 5/13: p1, p2, t01, t5, p3 + t7 (mình). LIMITS đã có nhưng CHƯA .done: t2, t4. Còn chạy: t56, t8, t9, p4.
- T01-215: đề xuất XÁC NHẬN #151 (marker 97 → 98) + #152 ĐỦ ĐIỀU KIỆN XÁC NHẬN theo tiền lệ #150 (marker 98 → 99) — parent quyết ở (e)-215; GAP §142 (đợt 214) ĐÃ VIẾT THẬT: 2.739 dòng / 1.383.671 B / `123c0ffa` → **2.748 dòng / 1.401.691 B / `6e70264d`** (§142 dòng 2740; +9 dòng, +18.020 B; tổng số mục `## §`: 74 → 75); LIMITS 22.074 B, md5 `ba4376a5` + .done.
- T2-215: xem §5 (FINAL #151 = 0; n 71/82 ĐIỀU KIỆN; (m) #56 GIỮ 222; mù #58 0 REAL; EPERM #134 TẮT); LIMITS bản sửa 23.821 B, md5 `5ea149a6` + **.done CHƯA CÓ** (T10 xác minh).
- T4-215: xem trên (yên #83 1/1; W1a/b/c; F-215-T4-1..-10); LIMITS 24.002 B, md5 `9859c816` + **.done CHƯA CÓ**.
- T5-215: fold HÒA GIẢI ĐỨNG YÊN (đã xác minh lại trực tiếp); LIMITS 33.281 B, md5 `9e47a9ce` + .done.
- P1-215: solo render tiếp **15/15 render + 19/19 dry-run**; gap voicefx **2,73 dB KHÔNG ĐỔI**; **nợ đuôi 8/24 PSOLA ĐÃ CHẨN ĐOÁN SÂU BẰNG 4 THÍ NGHIỆM** — KHÔNG có cách sửa an toàn (mọi cách sửa đều phá cao độ) → KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG kẹp depth; nợ GIỮ sang 216; LIMITS 27.157 B, md5 `8035c3a0` + .done.
- P2-215: parity tiếp, không đổi code pan; LIMITS 26.372 B, md5 `55393578` + .done.
- P3-215: **drift đợt thử 2/3: 4/5 ĐẠT** (tốt hơn 1/5 đợt 214 và 3/5 cơ sở đợt 213; tổng cụm 76, giảm từ 103); sàn J 15 s GIỮ NGUYÊN, hệ số 3× GIỮ NGUYÊN; N11b 0 điểm mới (phân phối giữ n=9); nguyên nhân partial-decode chậm VẪN MỞ; đối chiếu P4-215 chưa có lúc P3 đóng; LIMITS 28.099 B, md5 `e7d819b8` + .done.
- T56-215: watcher-215 spawn (khoảng không-watcher sau reboot #152 ~45 phút, 14:30:32Z → 15:15:48Z); POSTBOOT #152 CÓ cờ (poll0 15:15:48Z, md5 `f1b247fc`); chưa đóng lúc T7 đóng.
- T8/T9/P4-215: chưa đóng lúc T7 đóng cờ (T8: harness 6/6 + O8 + V5 trên #152; T9: B2 #26 + live-check #34 + E-247 watch trên #152 + ENOSPC #151 FINAL; P4: harness + N2a lần 19 + drift đợt thử 2/3).
- T10-215: chưa đóng lúc T7 đóng cờ.

## §10. F mới + ghi chú phương pháp

- **F-215-T7-1 — CA #45: mẫu claimed-viết-lại-sát-finished LẦN THỨ BA LIÊN TIẾP.** #43 (run 223, timeout): claimed +10.800 → cf cuối 8 vs cf gốc 10.808. #44 (run 224, succeeded): claimed +8.613 → cf cuối 37 vs cf gốc 8.650. #45 (run 225, succeeded): claimed +10.663 → cf cuối 89 vs cf gốc 10.752. Lần này hai cách đọc CÙNG chiều (cả hai ≥ 60) nên verdict CA không đổi dù theo cách đọc nào — nhưng mẫu đã làm đổi verdict ở #43/#44. Theo (n1)-214, **parent XEM LẠI định nghĩa CA lúc đóng đợt 215** (giữ claimed cuối hay quay về claimed gốc, hay thêm điều kiện robust cả hai cách đọc). T7 chỉ nêu, không tự đổi định nghĩa. Ghi nhận thêm: claimed viết lại lần này KHÔNG xảy ra lúc requeue #152 (claimed giữ 1795952151 sau requeue — T7-214 đã snapshot) mà xảy ra lúc/kề lúc finish (claimed mới 14:33:34Z, 89 s trước finished) — cùng mẫu #44.
- **F-215-T7-2 — W1 đợt 215: CÓ VI PHẠM THẬT — chuỗi 0 vi phạm 1 → 0 (đề xuất).** Ba sự kiện cùng họ, parent phán số lượng/mức ở (p1)-215: (a) F-215-T2-2/F-215-T4-3: T2 ghi LIMITS v1 (22.489 B) trong W1c — mtime 16:00:26.959Z do T7 quan sát trực tiếp lúc 16:10:20Z + T2 tự báo + T4 quét mtime độc lập cùng kết luận (1 file repo-1 trong W1c). Đây là VI PHẠM NHẸ thật (file deliverable, không phải log/evidence — khác tiền lệ (p2) miễn log F-214-T4-5). (b) F-215-T4-1: Chrome headless của P3 chạy xuyên W1a (ps-before VÀ ps-after attempt1 đều có; probe abort đúng guard nhưng tiến trình Chrome sống tới 15:43:13Z) — đóng góp tải attempt1 (per-pass mean 2,85 → 6,25; max load1 6,38); tiền lệ F-213-P4-1 (tsc P4 trong W1a = VI PHẠM NHẸ). (c) F-215-T4-2 (+ F-215-T2-1/F-215-T4-4, cùng sự kiện — đếm MỘT lần): hole-recheck T2 chạy pha nặng trong W1b (python3 71,4% + grep 15,5% + find 5,7% CPU lúc spike 15:49:26Z; load1 att2 vọt cuối lượt; wrapper của T2 tự in "W1 ... ??? running hole-recheck215" — T2 BIẾT có thể đang có cửa mà vẫn chạy pha nặng); dir round215-t2 đổi trong cửa (điểm mù quét mtime ngược chiều F-214-T4-4). Tiền lệ F-183-T2-7 (khởi chạy sweep nặng trong cửa mở = LIGHT VIOLATION — "0 overlap is luck, not compliance"). T7 đề xuất cả ba là VI PHẠM NHẸ; dù parent chỉ công nhận 1 thì chuỗi 0 vi phạm vẫn 1 → 0. F-215-T4-5 (P3 abort-JSON — ghi sau khi W1 gỡ thực 15:43:10Z, T4 khuyến nghị KHÔNG tính) + F-215-T4-6 (lock files của chính T4) + log daemon (miễn theo (p2)) KHÔNG tính.
- **F-215-T7-3 — Max gap 1.579,834 s: HẰNG SỐ CẤU TRÚC, đề xuất GIỮ ngưỡng 1.580 s.** Đợt 214 và 215 cho CÙNG giá trị tới từng mili-giây (1.579,834 s cả hai) — không phải nhiễu dao động mà là hằng số của lịch cố định: HB succeeded ~:15:34,2xxZ, FP reconciled tiếp theo ~:41:54,0xxZ, chênh nhau 26m19,83s. Biên 0,166 s mỏng nhưng ỔN ĐỊNH (hai đợt liên tiếp giống hệt). Đổi ngưỡng lên (vd 1.585 s) sẽ làm yếu khả năng phát hiện lặng thật thêm 5 s mà không sửa được gì (giá trị cấu trúc không đổi); giữ 1.580 s thì mọi đợt sẽ tiếp tục chạm ngưỡng trong ~0,17 s — đó là tín hiệu "đang sống", không phải cảnh báo. T7 đề xuất GIỮ ngưỡng; parent quyết. Nếu một đợt sau vượt (dù chỉ vài giây) thì vẫn xem lại như đã định ở F-214-T7-5.
- **F-215-T7-4 — Run 225: claimed viết lại +10.663 s là lớn thứ hai từ trước** (sau #43: +10.800; trên #44: +8.613). Requeue sau #152 nhanh (+39,110 s sau btime, so với +54,273 s sau #151) — scheduler hồi phục nhanh hơn sau reboot #152. Run 225 finished sớm 48 s trước timeout — suýt timeout lần thứ hai liên tiếp sau run 224 (finished sớm ~2.150 s).
- **F-215-T7-5 — POSTBOOT #152 poll0 muộn 45m16s sau btime** (15:15:48Z vs 14:30:32Z) — watcher-215 spawn muộn vì watcher-214 chết theo reboot #152; khoảng không-watcher ~45 phút. Ngắn hơn watcher-213 (2.213 s) nhưng dài hơn nhiều so với watcher-214 spawn 1 (201 s sau mốc mở đợt). T56-215/T10 đối chiếu khoảng không-watcher liên-đợt.
- **F-215-T7-6 — T2-215 LIMITS sửa sau khi đóng (22.489 B → 23.821 B, 16:22:28Z) + .done CHƯA CÓ.** Bản sửa bổ sung W1c + F-215-T2-2 (tự báo vi phạm) — nội dung §3/§4/§6/§7 KHÔNG đổi (T7 kiểm lại bằng grep 16:27Z: RAW/envelope/n/(m) #56/mù/EPERM đều khớp bản đầu). Bản sửa ghi NGOÀI mọi W1 (16:22:28Z > W1c đóng 16:00:39Z) — sửa không xóa vi phạm v1. .done T2 chưa có lúc T7 đóng (~16:31Z) — T10 xác minh trước khi đóng sổ. T2 §0 ghi "P5-215" (nhầm tên T5-215?) — lỗi đánh máy nhỏ, không ảnh hưởng số.
- **F-215-T7-7 — Không có reboot giữa đợt 215.** Reboot #152 (14:30:32Z) xảy ra TRƯỚC khi đợt mở (14:35:51Z). Lần đầu kể từ đợt 210 T7 không bị giết sleep giữa đợt (211: #147; 212: #148; 213: #150; 214: #151 — cả bốn đều giết sleep T7). T7 làm việc liên tục trên #152, không mất cửa sổ.
- **Ghi chú phương pháp:**
  - (a) Không có reboot giữa đợt — T7 không phải đọc lại toàn bộ sau reboot (khác các đợt 211–214).
  - (b) Appendix bắt lỗi tính tay như mọi đợt (bài học F-211-T7-10(b), F-212-T7-10(b), F-213-T7-10(b), F-214-T7-10(b)): gap 362,928 tính tay lần đầu 362,927 — appendix khớp 362,928; max gap tính tay 1.579,834 — appendix khớp; không có số tay nào lệch quá dung sai assert 0,01 s.
  - (c) Không dùng script đếm có sẵn trong /tmp hay hidden_files — appendix215.py viết mới hoàn toàn, tên file khác. Dữ liệu events/CA/slots nhúng từ kết quả truy vấn `muse.db` trực tiếp; mọi tổng đều có SQL anchor đối chiếu (n_ca=34, sum_cf=7581; n_runs=57, span=604800, n_fin=56, sum_cf_all=7841).
  - (d) T7 không sửa MEMORY.md / aggregate cũ / GAP. Không push. Không code giả/mock.
  - (e) T2-215 đóng LIMITS lần đầu 16:00:26Z (TRONG W1c — F-215-T2-2), sửa lại 16:22:28Z; T7 đối chiếu (m) FINAL từ cả hai bản — số KHÔNG đổi. T4-215 đóng LIMITS 16:29:52Z (sau T7 bắt đầu viết appendix); T7 đối chiếu yên #83 + W1 từ LIMITS T4 trước khi ghi LIMITS này.

## §11. Đính chính sau khi đóng cờ

- (Trống — ghi thêm nếu có đính chính sau khi đóng cờ, vẫn trong hạn cứng 17:35:51Z.)

**Verdict (nhắc lại): Run 225 SUCCEEDED 14:35:03Z (eid 12296) — chuỗi SUCCEEDED đề xuất 1 → 2; CA #45 TÍNH (đề xuất) — cf cuối 89 s / cf gốc 10.752 s, cả hai ≥ 60, robust; họ CA cộng dồn 40 → 41 = 25S/11T/5F (cửa sổ 38 = 22S/11T/5F, đối chiếu); mẫu claimed-viết-lại-sát-finished LẦN THỨ BA LIÊN TIẾP — parent xem lại định nghĩa CA lúc đóng đợt (F-215-T7-1); (m) #151 FINAL = 0 (đề xuất) — KHỚP T2-215 từng số, n 71/81 → 71/82 ĐIỀU KIỆN; slot lành đề xuất 10 → 11 (HB 5/5 + DR 2/2 + FP 2/2, 0 lần −320); max gap 1.579,834 s (dưới ngưỡng 0,166 s, bằng hệt đợt 214 — KHÔNG phải OUTAGE); 0 OUTAGE mới, S12 = OUTAGE #10 đứng, tổng lặng 29/11 UTC = 0 s; W1 CÓ VI PHẠM THẬT — chuỗi 0 vi phạm đề xuất 1 → 0 (F-215-T2-2 + F-215-T4-1 + F-215-T4-2, parent phán (p1)-215); yên #83 1/1 HỢP LỆ (chuỗi 0 lượt hợp lệ ĐỨT).**
