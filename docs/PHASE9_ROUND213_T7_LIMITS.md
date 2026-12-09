# PHASE 9 — ROUND 213 — T7 SCHEDULER LIMITS

- **Luồng:** T7 (scheduler, nền) — verdict run 223/224 + CA #43 + (m) #148 FINAL + (m) #149/#150 THÔ + slot + lặng.
- **Đợt:** 213 — đợt thứ 23 theo hướng mới, Editing Core — mixer solo + pan parity, J thử hệ số 3×, harness + N2a lần 17.
- **Run đợt này:** run 224 (1d108d63, sched 08:35:51Z 29/11) — RUNNING lúc đóng cờ.
- **Đóng cờ:** ~11:05Z 29/11/2026 (hạn cờ ~11:00Z, hạn cứng 11:35:51Z). T7 đóng sau hạn cờ ~5 phút vì chờ DR 11:00Z + dump cuối, vẫn trong hạn cứng.
- **Nguồn quyết duy nhất (theo đĩa lúc đo, kèm giờ):** aggregate-212 `docs/PHASE9_ROUND212_LIMITS.md` **86.037 B, md5 `2c5e9a1e`, §14.2-212 parent viết trực tiếp — điều phối xác minh độc lập là quyết thật (SẠCH lần thứ mười bốn; tổng điền sẵn GIỮ 23; HOLD ĐÃ ĐƯỢC GIẢI; parent-212 = 207)** §14.1 (n)/(n1)/(r) + §14.2 (n)/(n1)/(f)/(q) + LIMITS T7-212 — cộng DB trực tiếp (`scheduler.job_runs`, `scheduler.events`). **HOLD KHÔNG CÒN** (khác brief mở đợt — xem §9).
- **Phương pháp:** mọi số từ DB trực tiếp + kiểm trên đĩa (`md5sum`/`stat`/`date -d`/`last`/`journalctl`); appendix `round213-t7/appendix213.py` → `appendix213.txt`: **70 assert, 0 FAIL**. Dữ liệu thô: appendix nhúng trực tiếp các giá trị truy vấn từ `muse.db` (events 12159–12245, danh sách CA 34 dòng, slots) + `round212-t7/appendix212.py` (EV212) cho biên/đối chiếu; mọi tổng đều có SQL anchor đối chiếu độc lập (xem §10). KHÔNG dùng script /tmp của các đợt trước (qq*, p209z-*, rr210-*, t10-211-*, uu211-*) — appendix213.py viết mới hoàn toàn, tên file khác. Script `vv212-count.py` / `vv212-xcheck2.sh` của parent chỉ dùng để XÁC MINH §14.2-212 (xem §9), không dùng làm nguồn quyết (q)/nguồn gốc.
- **Dữ liệu thô:** `round213-t7/{appendix213.py, appendix213.txt}`.

## KẾT LUẬN LỚN NHẤT

1. **Run 223 (đợt 212) TIMEOUT** 08:51:43.742Z (eid 12214); claimed VIẾT LẠI **+10.800 s CHÍNH XÁC** (1795931495 → 1795942295) — **trở lại mẫu cổ điển sau #42 phá chuỗi (+10.980)**. Nhưng chính lần viết lại này đẩy claimed lên sát finished: **cf CUỐI = 8 s, cf GỐC = 10.808 s — LẦN ĐẦU TIÊN hai cách đọc cho kết quả trái ngược** (F-213-T7-1). **Đề xuất CA #43 KHÔNG TÍNH** (tiêu chí robust cả hai cách đọc như #39/#40/#41/#42 KHÔNG đạt; định nghĩa danh sách: finished − claimed HIỆN TẠI = 8 s < 60 s). Phương án thay thế ghi rõ để parent phán ở §14.2-213: theo cách đọc claimed gốc của parent ở (n)-211, cf = 10.808 s ≥ 60 s → TÍNH.
2. **Run 224 (đợt 213, lượt này) RUNNING; dispatch muộn +952 s** (08:51:43.777Z — 0,035 s sau timeout run 223; scheduler tuần tự, mẫu F-209-T7-4; chuỗi tăng trưởng CHẬM LẠI: +53 → +358 → +499 → +943 → **+952 s**, chỉ +9 s so với đợt trước). **Reboot #150 giữa đợt:** requeue +6.133 s → started viết lại, gen viết lại → `cron_boot_bceb1b47…`; **claimed KHÔNG viết lại** (giữ 1795942304 = started gốc +1, snapshot cho T7-214). Timeout dự kiến ~11:51:43Z (sau hạn cứng đợt) — T7-214 xác định. Reboot #150 (boot_id `73d18d5a-5c7c-4352-81da-7b7c6dcfaa17`, btime 10:33:17Z; #149 chết ~10:33:17Z, sống 2h00m52s) giết cả 4 daemon T9 lần thứ 2 liên tiếp; T9 khởi động lại 10:34:39Z (mù sampler 74 s chính / 77 s live). Reboot xảy ra SAU timeout run 223 (08:51:43Z) nên KHÔNG ảnh hưởng verdict CA #43 — chỉ requeue run 224 (xem §5).
3. **Họ CA — lấy 40 cộng dồn làm gốc (§14.2-212 (n1) ĐÃ PHÁN: phương pháp cộng dồn là chuẩn chính thức; công thức cửa sổ chỉ là đối chiếu). Đề xuất: #43 KHÔNG TÍNH → họ 213 = 40 = 24S/11T/5F (không đổi); cửa sổ 38 = 22S/11T/5F (đối chiếu).** Nếu parent phán #43 TÍNH (cách đọc claimed gốc): cộng dồn 41 = 24S/12T/5F, cửa sổ 39 = 22S/12T/5F. Cửa sổ 213: 34 dòng CA, GIONG HỆT cửa sổ 212 (không dòng nào lăn ra — dòng sớm nhất lăn ra cf 7, không phải CA; run 223 cf 8 không vào danh sách).
4. **Boot: #148 CHẾT 08:32:25Z; boot đo thực tế đợt 213 là #149 (353ef3b3, btime 08:32:25Z). #150 mới (btime 10:33:17Z, reboot giữa đợt).** (m) #148 — **T2-213 FINAL = 1 (DƯƠNG, robust MẠNH); n 68/78 → 69/79 ĐIỀU KIỆN** (chỉ còn phụ thuộc parent chấp nhận FINAL #148 ở §14.2-213). (m) #149 **THÔ 1** (+36,282/+36,418/+36,593 — SÁT BIÊN DƯỚI NHẤT từ trước, cách 3,282 s); (m) #150 **THÔ 1** (+38,920/+39,056/+39,166 — cách biên dưới 5,920 s). FINAL #149/#150 thuộc T2-214.
5. **Cửa slot đợt 213 LÀNH HOÀN TOÀN:** HB 6/6 (5× −316 + **1× −315, lần đầu tiên có −315** — reconciled trễ ~0,6 s + dispatch trễ 0,465 s; vẫn chạy, vẫn sớm 315 s — KHÔNG tính thiếu/muộn; **0 lần −320**), DR 3/3 (=sched), FP 3/3 (=sched). **Đề xuất chuỗi lành 8 → 9** (parent đã chấp nhận 7 → 8 ở (n)-212).
6. **Max gap 1.578,381 s — nhịp HB → feed-pulse DƯỚI ngưỡng 1,619 s** (lần thứ tư liên tiếp nhịp này chạm ngưỡng: 210 dưới 0,172 s; 211 VƯỢT 3,050 s thành lặng giả; 212 dưới 0,223 s; 213 dưới 1,619 s — biên NỚI RỘNG so với đợt trước). **KHÔNG phải OUTAGE** (dưới ngưỡng; scheduler sống khỏe cả hai đầu; eid liên tục). **0 OUTAGE mới; S12 = OUTAGE #10 đứng; tổng lặng 29/11 UTC = 0 s.** Gap reboot #149: 1.047,164 s; gap reboot #150: 1.101,740 s (chứa reboot, không phải lặng).
7. **§14.2-212 ĐÃ ĐƯỢC ĐIỀN + HOLD ĐÃ ĐƯỢC GIẢI (điều phối xác minh độc lập; T7 xác minh lại):** aggregate 70.669 B/`742eb32b` → 86.037 B/`2c5e9a1e` lúc 09:04:35Z (trong W1a, 29 s sau khi cửa mở — F-213-T4-6); bản nháp `my142-212.md` KHỚP §14.2 từng byte (md5 `b10a27d9`); scripts `vv212-count.py` + `vv212-xcheck2.sh` chạy lại KHỚP T10-212 từng số trên 4 dòng chính (lần thứ 207 liên tiếp). **§14.2-212 SẠCH — lần sạch thứ mười bốn; tổng điền sẵn GIỮ 23.** Chi tiết xác minh + 1 lệch nhỏ (tổng batch shell 4.557 vs (q) ghi 4.555) xem §9.
8. **Reboot #150 giết sleep của T7** (SIGTERM ~10:32:30Z, sau ~39 phút — cùng mẫu T7-211 bị #147 giết sleep, T7-212 bị #148 giết sleep); T7 đọc lại toàn bộ, không mất cửa sổ; mọi số cuối đều từ dump mới sau reboot.
9. **W1:** yên #81: **0/1 lượt hoàn thành HỢP LỆ** (attempt1 89,5 ms KHÔNG HỢP LỆ; attempt2/attempt3 wedged KHÔNG TÍNH lượt). T7: 0 lần ghi file trong W1 (mọi lần ghi đều sau khi kiểm W1 vắng; 2 lần chạy lại script đếm vv212 lúc 09:22Z trong khoảng vắng W1a–W1b).

## §1. Run 223 (0e4c4886) — run đợt 212 — TIMEOUT → CA #43

- sched 1795930551 = 05:35:51Z; finished 1795942303 = 08:51:43Z; status `timeout`, `worker_execution_timed_out` true, attempt 1; gen `cron_boot_e7fb04ec…` (post-#149, viết lại sau requeue #150? KHÔNG — gen này là sau requeue #149; run 223 đã timeout trước #150).
- Event timeout eid 12214 lúc 1795942303.742Z (08:51:43.742Z). Chi tiết: "Ran out of its 10800s time budget before finishing; steps it finished stand, the rest did not run."
- **Claimed VIẾT LẠI +10.800 s CHÍNH XÁC:** snapshot T7-212 lúc đóng cờ (~08:05Z) = 1795931495; giá trị cuối = 1795942295 = 08:51:35Z. 1795942295 − 1795931495 = **10.800**. = dispatch gốc (1795931494.752) + 10.800,248 s. **Trở lại mẫu cổ điển** sau run 222 phá chuỗi bằng +10.980 s (F-212-T7-1) — chuỗi +10.800 nay: #36–#41 (6 lần), #42 phá (+10.980), #43 trở lại (+10.800).
- **cf CUỐI** = finished − claimed cuối = 1795942303 − 1795942295 = **8 s**. **cf GỐC** = finished − claimed gốc = 1795942303 − 1795931495 = **10.808 s**. **Hai cách đọc TRÁI NGƯỢC — lần đầu tiên trong lịch sử CA** (mọi CA trước đó: cả hai cách đọc đều ≥ 60 s hoặc cả hai đều < 60 s).
- **Đề xuất T7-213: CA #43 KHÔNG TÍNH.** Lý do: (a) định nghĩa danh sách đứng (finished − claimed HIỆN TẠI ≥ 60 s) loại run 223 (cf = 8); (b) tiêu chí robust cả hai cách đọc (tiền lệ #39/#40/#41/#42) KHÔNG đạt; (c) chính lần viết lại claimed (+10.800) đã "ăn" toàn bộ cf — claimed mới nằm sát finished (8 s), đúng vào thời điểm budget 10.800 s hết hạn (claimed mới = dispatch gốc + 10.800,248 s ≈ thời điểm hết budget; timeout event chỉ 8,99 s sau đó).
- **Phương án thay thế (ghi rõ để parent phán ở §14.2-213):** theo cách đọc claimed gốc của parent ở (n)-211 (tính cf từ claimed gốc), cf = 10.808 s ≥ 60 s → **TÍNH**. Nếu parent chọn cách đọc này, họ CA 213 = 41 (cộng dồn) / 39 (cửa sổ). T7 không tự chốt — parent phán cuối.
- Run 223 là run đợt 212 nhưng kết thúc trong cửa sổ T7-213 (08:51:43Z), nên T7-213 theo dõi và đề xuất CA theo nhiệm vụ (r)-212. **Hệ quả:** lượt parent đóng đợt 212 (run 223, cron 15:51 +07) TIMEOUT trong lúc T10-212 đã đóng xong (aggregate finalize 08:41:32Z, TRƯỚC timeout run 223 08:51:43Z) — parent viết §14.2-212 trong chính lượt handoff nhận timeout này (09:03–09:04Z); đĩa là nguồn quyết, không phải result_summary (xem F-213-T7-3).

## §2. Run 224 (1d108d63) — run đợt 213 — RUNNING

- sched 1795941351 = 08:35:51Z; status `running`, finished NULL, attempt 1.
- **Dispatch muộn +952 s:** event dispatched eid 12215 lúc 1795942303.777Z = 08:51:43.777Z. Chỉ **0,035 s sau** event timeout run 223 (eid 12214 lúc .742Z) — scheduler xử lý tuần tự. Cùng mẫu F-209-T7-4, quy mô: +53 s (run 220) → +358 s (run 221) → +499 s (run 222) → +943 s (run 223) → **+952 s** (run 224). **Tăng trưởng CHẬM LẠI (+9 s)** — độ trễ nay gần như đứng yên ở ~16 phút, bằng thời gian timeout của run trước trừ đi khoảng cách lịch (F-213-T7-4).
- claimed = **1795942304** = started gốc (1795942303) + 1; = sched + 953 s. Đây là **snapshot cho T7-214** (đối chiếu claimed run 224 ở đợt sau).
- **Requeue sau reboot #150:** requeue eid 12234 lúc 1795948435.920Z (10:33:55.920Z), dispatched eid 12235 lúc .056Z, reattached eid 12236 lúc .166Z. started viết lại 1795942303 → 1795948436 (**+6.133 s**); gen viết lại → `cron_boot_bceb1b47…`; **claimed KHÔNG viết lại** (giữ 1795942304) — cùng mẫu run 223 sau #148 (T7-212) và sau #149 (xem §1: claimed chỉ viết lại khi timeout, không phải khi requeue).
- Run 224 chưa kết thúc lúc T7-213 đóng cờ (~11:01Z) — kết quả cuối (succeeded/timeout/failed) do T7-214 xác định; nếu timeout, cf sẽ tính từ claimed 1795942304 (snapshot này) và cf gốc; timeout dự kiến ~11:51:43Z (dispatch 08:51:43Z + 10.800 s budget + trễ phát hiện ~9 s như run 223).

## §3. Runs 209–224 ỔN ĐỊNH

So với snapshot T7-212 (claimed/finished/cf/status), tất cả không đổi NGOẠI TRỪ run 223 (RUNNING → TIMEOUT, đúng như dự báo) và run 224 (mới, RUNNING):

| Run | sched | claimed | finished | cf | status |
|---|---|---|---|---|---|
| 209 | 1795779351 | 1795790026 | 1795790113 | 87 | succeeded |
| 210 | 1795790151 | 1795801026 | 1795801195 | 169 | timeout |
| 211 | 1795800951 | 1795802669 | 1795802675 | 6 | succeeded |
| 212 | 1795811751 | 1795822387 | 1795822490 | 103 | failed |
| 213 | 1795822551 | 1795833351 | 1795833472 | 121 | timeout |
| 214 | 1795833351 | 1795833472 | 1795836354 | 2882 | failed |
| 215 | 1795844151 | 1795854986 | 1795855221 | 235 | timeout |
| 216 | 1795854951 | 1795864659 | 1795864744 | 85 | succeeded |
| 217 | 1795865751 | 1795875676 | 1795875845 | 169 | succeeded |
| 218 | 1795876551 | 1795885847 | 1795885859 | 12 | succeeded |
| 219 | 1795887351 | 1795898075 | 1795898204 | 129 | failed |
| 220 | 1795898151 | 1795909004 | 1795909308 | 304 | timeout |
| 221 | 1795908951 | 1795920109 | 1795920249 | 140 | timeout |
| 222 | 1795919751 | 1795931230 | 1795931494 | 264 | timeout |
| 223 | 1795930551 | 1795942295 | 1795942303 | 8 | timeout |
| 224 | 1795941351 | 1795942304 | — | — | running |

**15/15 run còn lại ổn định, 0 lần viết lại nào khác** (chỉ run 223 đổi claimed/finished theo đúng dự báo + run 224 mới vào). Run 222 ổn định — CA #42 đã được parent phán TÍNH ở §14.2-212 (n1).

## §4. Họ CA — đếm lại từ DB

- Cửa sổ 7 ngày: COUNT **57** run vcut, sớm nhất sched 1795336551, muộn nhất 1795941351 (run 224), **span đúng 604.800 s**. Purge lăn +10.800 s cả hai đầu (sớm nhất 1795325751 → 1795336551); run lăn ra sched 1795325751 (cf 7, không phải CA) — DB đã purge dòng này (xác minh: truy vấn sched = 1795325751 trả 0 dòng; cf = 7 suy ra từ anchor tổng: 7.859 − 7 + 8 = 7.860).
- Danh sách CA (finished − claimed ≥ 60 s, trong cửa sổ): **34 dòng**, cf theo thứ tự: 110, 82, 109, 88, 86T, 163T, 110, 85, 94, 128, 202F, 146T, 158, 63, 103F, 106, 117, 359, 230T, 186, 119T, 70, 87, 169T, 103F, 121T, 2882F, 235T, 85, 169, 129F (#39, run 219), 304T (#40, run 220), 140T (#41, run 221), 264T (#42, run 222).
- Split DB: **18S / 11T / 5F** (tổng cf 7.602; min 63, max 2.882; tổng cf toàn cửa sổ 7.860 — cả hai khớp SQL anchor).
- So với T7-212: **danh sách CA GIONG HỆT** (34 dòng, từng cf khớp) — không dòng nào lăn ra (dòng lăn ra cf 7 không phải CA), không dòng nào thêm (run 223 cf 8 < 60; run 224 chưa kết thúc).
- **Họ 213 — hai cách tính (parent ĐÃ PHÁN phương pháp ở §14.2-212 (n1): cộng dồn là chuẩn chính thức; cửa sổ chỉ là đối chiếu):**
  - (i) Theo phương pháp cộng dồn của parent (lấy họ 212 = 40 làm gốc): **40 = 24S/11T/5F nếu #43 KHÔNG TÍNH; 41 = 24S/12T/5F nếu #43 TÍNH.**
  - (ii) Theo công thức cửa-sổ (34 dòng − #37 + 5 hồ sơ): **38 = 22S/11T/5F nếu #43 KHÔNG TÍNH; 39 = 22S/12T/5F nếu #43 TÍNH.**
  - Lệch giữa hai cách GIỮ 2 S (cf-64 + cf-108 lăn-ra) — §14.2-212 (n1) phán đây là **lệch phương pháp, không phải lỗi của bên nào**.
- **Đề xuất T7-213: KHÔNG TÍNH #43 → họ CA 40 (24S/11T/5F) theo cách (i).** Lý do: tiêu chí robust cả hai cách đọc KHÔNG đạt (cf CUỐI 8 s < 60 s — lần đầu tiên); định nghĩa danh sách loại run 223. Phương án TÍNH theo cách đọc claimed gốc (cf 10.808 s) ghi rõ để parent phán ở §14.2-213.

## §5. Boot #148 / #149 / #150 + (m)

- **Boot #148 (3e3dcf3d, btime 06:31:37Z) CHẾT ~08:32:25Z, TRƯỚC khi đợt 213 mở 3m26s** — 0 cửa yên nào mở trên #148 đợt này. Boot đo thực tế đợt 213 là #149 (cùng mẫu đợt 212: #147 chết sau khi W1a mở 24 s — nay #148 chết trước khi đợt mở).
- **Boot #149 (353ef3b3, btime 1795941145 = 08:32:25Z):** gap từ #148 = **7.248 s** (2h00m48s). T01-213 survey #149 (12 nguồn tươi, đề xuất XÁC NHẬN — parent quyết (e)-213; marker sau #147 là 95, nếu #149 xác nhận thì 95 → 96). **(m) #149 THÔ 1 (DƯƠNG, ứng viên):** requeue eid 12204 ở +36,282 s sau btime; dispatched +36,418 s; reattached +36,593 s — **cả ba TRONG [33; 49,8]**. Biên: +3,282 s trên trần dưới (requeue) — **SÁT BIÊN DƯỚI NHẤT từ trước** (#146 +47,423; #147 +44,550; #148 +47,999 đều sát biên TRÊN; #149 là lần đầu áp lực dồn về biên dưới). **FINAL thuộc T2-214.**
- **Boot #150 (73d18d5a, btime 1795948397 = 10:33:17Z):** gap từ #149 = **7.252 s** (2h00m52s; #149 chết ~10:33:17Z, sống 2h00m52s). Reboot giữa đợt giết sleep của T7 (SIGTERM ~10:32:30Z) + requeue run 224 + giết cả 4 daemon T9 lần thứ 2 liên tiếp (T9 khởi động lại 10:34:39Z; mù sampler 74 s chính / 77 s live). **(m) #150 THÔ 1 (DƯƠNG, ứng viên):** requeue eid 12234 ở +38,920 s sau btime; dispatched +39,056 s; reattached +39,166 s — **cả ba TRONG [33; 49,8]**. Biên: +5,920 s trên trần dưới. **FINAL thuộc T2-214.** T01-214 survey #150.
- **(m) #148 — T7 THÔ 1, T2-213 FINAL = 1:** T7-212 đo requeue +47,999 s / dispatched +48,178 s / reattached +48,436 s — **T2-213 §3 xác minh tươi qua muse.db, KHỚP TỪNG SỐ**. T2-213 dùng phương pháp envelope (không có drift/φ tươi trên #148 — như #145 đợt 211): E_reattached ∈ [44,926; 48,566] — cả ba trong cửa; bằng chứng chéo drift/φ tươi trên #149 (d+φ ∈ [1,380; 1,466)) cho E_reattached(#148) ∈ [46,970; 47,056) — sâu trong cửa. **FINAL = 1 (DƯƠNG, robust MẠNH); n 68/78 → 69/79 ĐIỀU KIỆN** (chỉ còn phụ thuộc parent chấp nhận FINAL #148 = 1 ở §14.2-213). T7 ghi cả hai, không phán thay T2 — đối chiếu khớp (THÔ 1 = FINAL 1).
- **(m) #56: GIỮ 222, CONDITIONAL** (T2-213 attempt 55: +0; không còn spare đã xác minh; cần ứng viên mới từ schema).
- **Host-side:** KHÔNG XÁC ĐỊNH cho cả hai reboot trong phiên (#148→#149 lúc 08:32:25Z, #149→#150 lúc 10:33:17Z) — dmesg đọc kernel buffer EPERM (cùng kết luận T7-209 cho #143); journal + wtmp chỉ còn boot hiện tại (first entry 10:33:30Z trên #150); không syslog/kern.log. Quan sát thêm (không phải bằng chứng): các reboot gần đây cách nhau ~2h đều đặn (#143→#144: 7.346 s; #144→#145: 7.172 s; #145→#146: 7.405 s; #146→#147: 7.050 s; #147→#148: 7.510 s; #148→#149: 7.248 s; #149→#150: 7.252 s) — phù hợp reboot host theo lịch, nhưng không chứng minh được từ trong VM.

## §6. Cửa slot đợt 213

Cửa sổ đếm T7-213: sau khi T7-212 đóng (~08:05Z) tới khi T7-213 đóng (~11:01Z). Đối chiếu: HB 07:50:50Z −316/−316, DR 08:00Z =sched (đều khớp T7-212).

**Heartbeat (HB) — 6/6:**
| sched | started−sched | finished−sched |
|---|---|---|
| 08:20:50Z | −316 | −316 |
| 08:50:50Z | −316 | −316 |
| 09:20:50Z | −315 | −315 |
| 09:50:50Z | −316 | −316 |
| 10:20:50Z | −316 | −316 |
| 10:50:50Z | −316 | −316 |

- 5× −316/−316 + **1× −315/−315 (09:20:50Z — lần đầu tiên có −315)**, **0× −320**. Lệch 1 s: reconciled eid 12219 lúc 09:15:34.638Z (trễ ~0,6 s so với mẫu ~09:15:34,03–09:15:34,09Z) + dispatch sau reconciled 0,465 s (mẫu thường ~0,03–0,05 s) — tổng trễ ~1,0 s so với mẫu −316. HB vẫn chạy, vẫn sớm 315 s so với lịch — **KHÔNG tính thiếu, KHÔNG tính muộn** (chỉ ghi nhận độ lệch; F-213-T7-2). 0 thiếu, 0 muộn. Lũy kế: HB thiếu GIỮ 65, tổng 735 + 6 = **741**.

**Deterministic-doctor (DR) — 3/3:** 09:00Z, 10:00Z, 11:00Z — cả ba started = sched chính xác; finished = sched (job_runs làm tròn giây; event 11:00Z .193 s — lớp dưới 1 s, KHÔNG tính muộn/thiếu theo tiền lệ F-206-T7-4). Lũy kế: DR thiếu GIỮ 66, tổng 438 + 3 = **441**.

**Feed-pulse (FP) — 3/3:** FP-15 08:41:54Z, FP-16 09:41:54Z, FP-17 10:41:54Z — started = finished = sched.

**Đề xuất: chuỗi slot lành 8 → 9** (HB 6/6 + DR 3/3 + FP 3/3, 0 lần −320; parent đã chấp nhận 7 → 8 ở (n)-212).

## §7. Lặng / gaps

- Events eid **12159–12245 liên tục, 87/87, 0 thiếu** (42 event T7-212 + 45 event đợt này). Nhóm theo luật appendix209 (nhóm mới tại `reconciled`, kết tại `succeeded`): **31 nhóm / 30 gap** toàn luồng; **16 gap trong cửa T7-213** (kể cả gap biên 12200 → 12201).
- Các gap trong cửa (giây): 933,734 (biên); **1.047,164** (reboot #149: HB 08:15:34.117Z → requeue 08:33:01.282Z — chứa reboot, KHÔNG phải lặng); 169,462; 362,971; 219,513; 369,563; 496,249; 934,469; **1.578,381 (MAX)**; 219,459; 865,833; 933,771; **1.101,740** (reboot #150: HB 10:15:34.180Z → requeue 10:33:55.920Z — chứa reboot, KHÔNG phải lặng); 477,911; 219,766; 865,892.
- **Max gap 1.578,381 s** = HB succeeded 09:15:35.732Z → reconciled 09:41:54.113Z (nhóm FP-16) — mẫu HB → feed-pulse. **DƯỚI ngưỡng 1.580 s 1,619 s** — lần thứ tư liên tiếp nhịp này chạm ngưỡng (210: dưới 0,172 s; 211: VƯỢT 3,050 s thành lặng giả; 212: dưới 0,223 s; 213: dưới 1,619 s — **biên NỚI RỘNG so với đợt trước**). **KHÔNG phải OUTAGE, KHÔNG cộng vào tổng lặng:** dưới ngưỡng; scheduler sống khỏe cả hai đầu (HB chạy đúng giờ ở đầu khoảng, FP-16 chạy đúng giờ ở cuối); không reboot nào trong khoảng; eid liên tục. Theo tiền lệ đợt 206 + (r)-207, nhịp này nay dao động quanh ngưỡng — T7-214 tiếp tục theo dõi; nếu vượt xa hơn (vài chục giây) thì xem lại ngưỡng hay nhịp.
- **0 gap vượt ngưỡng; 0 lặng thật.** Tổng lặng 29/11 UTC tới lúc đóng cờ = **0 s** (chỉ S12 thuộc 28/11 UTC).
- Gap 1.101,740 s (reboot #150) lớn hơn gap reboot #149 (1.047,164 s) và gap reboot #148 (1.010,789 s) — cùng tiền lệ, không phải lặng. Gap 496,249 s (timeout run 223 → DR 09:00) dưới ngưỡng — cùng mẫu các đợt trước.

## §8. OUTAGE

- **0 OUTAGE mới.** S12 = OUTAGE #10 đứng (tổng lặng 28/11 UTC GIỮ 7.783,786 s).
- Max gap 1.578,381 s KHÔNG tạo OUTAGE mới (xem §7 — dưới ngưỡng).

## §9. Chuỗi + nguồn gốc + W1 + đối chiếu chéo

**Chuỗi:**
- SUCCEEDED: **GIỮ 0** (run 220 TIMEOUT + run 221 TIMEOUT + run 222 TIMEOUT + run 223 TIMEOUT giữ 0; run SUCCEEDED gần nhất: run 218).
- Slot lành: đề xuất **8 → 9** (HB 6/6 + DR 3/3 + FP 3/3, 0 lần −320 — xem §6).
- (q) neo cho T10-213 (theo §14.2-212 đã phán + cập nhật điều phối): **parent-212 = 207 (lần thứ 207 liên tiếp); T10-213 trước 208 → sau 209; parent-213 trước 210 → sau 211.** Chuỗi đếm (không tranh cãi): đợt 212 = 14/40/39/23; lũy kế 111–212 = 1.055/2.221/1.850/1.647; chờ push 204–212 = 118/293/265/240 (T10-212 đếm độc lập 2 phương pháp; parent đếm lại bằng /tmp/vv212-count.py + /tmp/vv212-xcheck2.sh khớp từng số — lần thứ 207 liên tiếp).
- Chờ push 204–212 = 118/293/265/240 (theo (q)-212; T10-213 đếm lại).

**Nguồn gốc — §14.2-212 ĐÃ ĐƯỢC ĐIỀN, HOLD ĐÃ ĐƯỢC GIẢI (điều phối xác minh độc lập; T7 xác minh lại):**
- Aggregate-212: **86.037 B, md5 `2c5e9a1e`, mtime 09:04:35Z** — §14.2-212 ĐÃ ĐIỀN "(parent viết trực tiếp, lượt handoff 15:51 +07 29/11/2026, run 223 TIMEOUT)", đủ 24 bullet (a)–(r). T01-213 đo độc lập: bản điền lần đầu 09:03:04Z → 86.035 B, md5 `f0f9eb86` (23 bullet); viết lại 09:04:35Z → 86.037 B, md5 `2c5e9a1e` (+2 B — tách (j2) thành dòng riêng, 23 → 24 bullet; đính chính flush 16:08 +07 của parent).
- **Xác minh của T7 (09:19–09:23Z, độc lập):** (1) scripts `/tmp/vv212-count.py` (2.723 B, 08:55Z) + `/tmp/vv212-xcheck2.sh` (2.591 B, 08:59Z) tồn tại; bản sao tại `hidden_files/round212-parent-verify/` cùng md5 (`2d1f6af9` / `03779885`); **chạy lại cả hai — KHỚP T10-212 từng số trên 4 dòng chính** (đợt 212 = 14/40/39/23; recheck 111–211 = 1.041/2.181/1.821/1.624; lũy kế 111–212 = 1.055/2.221/1.850/1.647; chờ push 204–212 = 118/293/265/240; 0 thiếu). (2) Bản nháp `my142-212.md` (15.450 B, 09:04:18Z) **KHỚP §14.2 từng byte** (md5 `b10a27d9`, 24 bullet giống hệt). (3) (q) trong bản điền ĐÚNG (parent-212 = 207; chuỗi T10-212 trước 204 → sau 205 đúng §12.3).
- **1 lệch nhỏ (ghi rõ, không ảnh hưởng số chính):** shell crosscheck v2 chạy lại bởi T7-213 lúc 09:22Z cho tổng batch **4.557**, trong khi (q) trong §14.2 ghi **4.555** — lệch 2, chưa rõ nguyên nhân (có thể chép số; file paths round-213 duy nhất lúc đó là `phase9-round213-t01-boot.txt`, không nằm trong phạm vi tổng 1–212 nên không giải thích được +2). Tổng batch shell là artefact glob-prefix đã biết (python đếm regex chính xác 1.703 là chuẩn) — (q) trong §14.2 cũng ghi rõ điều này.
- **Điền xảy ra TRONG cửa W1a** (09:04:35Z, 29 s sau khi W1a mở 09:04:06Z — F-213-T4-6; T4 ghi nhận số đo trên đĩa, không chọn phe). Lượt parent bắt đầu 08:51Z (trước khi W1a mở) — chồng lấn là trùng thời điểm, không phải ghi cố ý trong cửa; file tài liệu, không gây tải đo được (theo T4-213).
- **Kết luận điều phối (cập nhật gửi T7-213): §14.2-212 SẠCH — lần sạch thứ mười bốn; tổng điền sẵn GIỮ 23; HOLD ĐÃ ĐƯỢC GIẢI.** T7 dùng các quyết này làm nguồn quyết cho đợt 213 (thay cho phần HOLD trong brief mở đợt — brief viết trước khi điền, lúc 08:57Z §14.2 còn trống). T10-212 đóng aggregate 08:41:32Z, **SAU hạn cứng 08:35:51Z ~6 phút** (parent xác nhận; aggregate ghi "trong hạn cứng" là sai — ghi rõ tại đây theo cập nhật điều phối).
- Hệ quả cho đợt 213 (theo §14.2-212 đã điền): (d1) GIỮ balance — P2-213 triển khai balance trong preview; (h) định nghĩa mới: bất kỳ mẫu nào == CEIL cũng TÍNH LÀ GHIM (E-247); (n1) CA #42 TÍNH, họ 40 cộng dồn là chuẩn chính thức; (q) parent-212 = 207; GAP §140 do T01b-213 viết (T01-213 chỉ nháp vì §14.2 xuất hiện trong lúc survey).

**Cửa yên W1 (T4-213, trên boot #149 — cả 3 attempt):**
- W1a (attempt1-353ef3b3): MỞ 09:04:06Z → ĐÓNG NGOÀI 09:08:05Z. W1b (attempt2): MỞ 09:30:33Z → ĐÓNG NGOÀI 09:33:09Z (probe wedged pass 12/20, exit 2 — KHÔNG TÍNH lượt). W1c (attempt3): MỞ 09:33:32Z → ĐÓNG NGOÀI 09:35:32Z (probe wedged pass 3/20, exit 2 — KHÔNG TÍNH lượt). Ngân sách attempt 3/3 đã dùng hết.
- **T4 verdict:** yên #81: **0/1 lượt hoàn thành HỢP LỆ** — attempt1 tickCost median 89,5 ms (n=400) KHÔNG HỢP LỆ (LOP B VI PHẠM B1/B2/B5 + median > 60); attempt2 (W1b) tickCost partial n=268 median 59,0 ms KHÔNG TÍNH verdict (wedged); attempt3 (W1c) partial n=52 median 60,5 ms KHÔNG TÍNH verdict (wedged, không flip). Chuỗi median đã xác minh n=54, mean 47,8 (không đổi).
- **Overlap trong W1 (theo LIMITS T4-213 + windows.md):** T7 kiểm W1-ACTIVE cả hai đường trước mọi lần ghi — **T7: 0 lần ghi file trong W1** (mọi lần ghi đều sau khi kiểm W1 vắng; 2 lần chạy lại script vv212 lúc 09:22Z trong khoảng vắng W1a–W1b; LIMITS/.done/paths viết sau khi W1 đóng hẳn 09:35:32Z). Các luồng khác: W1b SẠCH (0 file); W1c có 1 file `build-loop-log.md` 09:35:04Z (T4 ghi trong quét chồng lấn — parent phán theo tiền lệ (p2): file log không tính vi phạm). T7 không đo thay T4; T10/parent đối chiếu LIMITS T4.
- **T9-213: ĐÃ ĐÓNG 11:04Z (sau khi T7 kiểm 11:01Z — đính chính sau khi đóng cờ, xem §11):** LIMITS 24.031 B, md5 `51cbc1da` (điều phối xác minh đĩa). **E-247: balloon GHIM CEIL LIÊN TỤC trên #150** — 13 mẫu == CEIL liên tiếp, 1 run duy nhất 10:47:40–10:59:40Z, vẫn ghim lúc đóng băng; theo định nghĩa mới (h)-212 (mẫu == CEIL = GHIM): #150 GHIM, **nặng hơn #148** (12 mẫu, 6 run, có xả). #149: 0 mẫu == CEIL (không ghim). **ENOSPC: #148 FINAL = 77; #149 FINAL = 66 @10:00:03Z; #150 = 3 @11:00:17Z; đề xuất 59 → 60** (T56 độc lập cũng đề xuất 59 → 60). **B2 #24 = 321 spike** (#149: 311 / #150: 10; cao thứ hai sau 328 của #22); load1 max 12,78. **Live-check #32 KHÔNG ĐẠT** (avail max 2.303.096 kB << GUARD 6.291.456 kB) → FULL PASS KHÔNG đạt; chuỗi GIỮ 0. Yên #81: 0/1 hợp lệ (theo T4-213). Birefnet GIỮ lần 62 (0 thành công). T9 tự chạy lại /tmp/vv212-count.py + /tmp/vv212-xcheck2.sh: khớp T10-212 từng số (xác minh thứ ba cho (q)-212).

**Đối chiếu chéo đợt 213 (lúc T7 đóng ~11:01Z):**
- .done 11/13: p1, p2, p3, p4, t01, t2, t4, t5, t56, t8 + t7 (mình). Còn chạy: t9, t10.
- T01-213: boot #149 ĐỀ XUẤT XÁC NHẬN (12 nguồn tươi); #148 XÁC NHẬN TỪ HỒ SƠ (chết 08:32:25Z, sống 2h00m48s); GAP §140 CHỈ NHÁP (HOLD lúc survey — §14.2 xuất hiện trong lúc survey; T01b-213 viết GAP thật sau khi coordinator/parent xác nhận); LIMITS 39.365 B.
- T01b-213: paths GAP đã stage (`phase9-round213-t01b-gap.txt`).
- T2-213: (m) #148 FINAL = 1 (DƯƠNG, robust MẠNH); n 69/79 ĐIỀU KIỆN; (m) #56 GIỮ 222 CONDITIONAL; drift/φ tươi #149 (n=15, median +0,232; φ median +0,593); LIMITS 16.219 B, md5 `e8df1a08`.
- T4-213: yên #81 0/1 hợp lệ (xem trên); LIMITS 26.669 B.
- T5-213: LIMITS 31.346 B (đã đóng — chi tiết theo LIMITS T5).
- T56-213: watcher-213 spawn 09:09:28Z (MUỘN 33m37s — brief muộn + W1a chặn spawn; khoảng không-watcher 2.213 s); POSTBOOT #149 CÓ cờ (poll0 09:09:30Z, md5 `17f3254d` verify độc lập); #146/#147/#148 đều CÓ cờ; 3 intent bị skip ĐÃ GIẢI QUYẾT trên #149; holder GIỮ 0; (A) GIỮ 59; LIMITS 37.861 B. T56 ghi chuỗi (q) đợt 213: T10-213 trước 208 → sau 209; parent-213 trước 210 → sau 211 (khớp T7).
- T8-213: harness **5/6 TRÊN MỘT BOOT #149** (WebKit 85m4 ✗ TIMEOUT exit=124, kẹt #34 thật — chuỗi 6/6 GIỮ 6, không về 0 theo tiền lệ (g1)-209); O8 3/3 (S1 PASS ×3); V5 GIỮ LIVE 13/13, 0 FP (V2 bắt live kẹt #34 @130 s — lần đầu kể từ #33 đợt 204); **FULL PASS KHÔNG CÓ** (harness 5/6 ✗ + yên #81 0/1 ✗; định nghĩa 5 chân); LIMITS 40.465 B.
- P1-213: LIMITS 23.747 B (đã đóng — chi tiết theo LIMITS P1). P2-213: LIMITS 13.830 B + .done (đã đóng). P3-213: 23 rebuild, 0 trượt; **hệ số 3× của J ĐÃ ĐƯỢC THỬ LIVE lần đầu tiên** (7 rebuild preload > 12 s nhờ hệ số 3×); offline gộp 208–213 (78 rebuild): 44 rebuild J > 12 s, 6 trường hợp phân biệt đều từ 209-long (J trần 25 s phủ được); LIMITS 19.453 B + .done. P4-213: harness 55/56 ×3 (chỉ N2a — **lần thứ 17**); LIMITS 24.805 B + .done.
- T9-213/T10-213: chưa đóng lúc T7 đóng cờ.

## §10. F mới + ghi chú phương pháp

- **F-213-T7-1 — CA #43: hai cách đọc cf TRÁI NGƯỢC lần đầu tiên.** Run 223 timeout thật (event eid 12214); claimed viết lại +10.800 s chính xác (trở lại mẫu cổ điển sau #42 phá chuỗi bằng +10.980). Nhưng claimed mới = dispatch gốc + 10.800,248 s ≈ thời điểm hết budget → cf CUỐI chỉ còn 8 s, trong khi cf GỐC = 10.808 s. Mọi CA trước đó đều robust cả hai cách đọc; #43 là trường hợp đầu tiên một cách đọc đạt (≥ 60 s) và cách đọc kia không (< 60 s). Đề xuất KHÔNG TÍNH (định nghĩa danh sách + tiêu chí robust); phương án TÍNH theo cách đọc claimed gốc ghi rõ để parent phán ở §14.2-213. Hệ quả họ: 40/38 (KHÔNG TÍNH) vs 41/39 (TÍNH).
- **F-213-T7-2 — HB −315 lần đầu tiên (09:20:50Z).** Reconciled eid 12219 trễ ~0,6 s + dispatch sau reconciled 0,465 s (mẫu thường ~0,03–0,05 s) — tổng trễ ~1,0 s so với mẫu −316. Nguyên nhân trễ ~1 s chưa xác định (scheduler tick); HB vẫn chạy, vẫn sớm 315 s — không tính thiếu/muộn. Theo dõi ở đợt 214: nếu −315 lặp lại thì mẫu −316 đang trôi.
- **F-213-T7-3 — §14.2-212 được điền TRONG cửa W1a + xác minh của T7.** Điền 09:04:35Z (29 s sau khi W1a mở) — T4 ghi F-213-T4-6. T7 xác minh độc lập: scripts chạy ra đúng số; draft khớp byte; (q) đúng. 1 lệch nhỏ: shell v2 chạy lại cho tổng batch 4.557 vs (q) ghi 4.555 (lệch 2, artefact, không ảnh hưởng số chính). T7 không phán nguồn gốc — điều phối đã xác minh và phán SẠCH lần thứ mười bốn (xem §9).
- **F-213-T7-4 — run 224 dispatch muộn +952 s: tăng trưởng CHẬM LẠI.** +53 → +358 → +499 → +943 → +952 s qua 5 đợt; lần này chỉ +9 s. Scheduler tuần tự là mẫu đứng, không phải lỗi một lần — nhưng độ trễ dispatch nay ~16 phút (bằng 1/11 thời gian chạy của run).
- **F-213-T7-5 — nhịp HB → feed-pulse chạm ngưỡng lần thứ tư liên tiếp.** 210 dưới 0,172 s; 211 VƯỢT 3,050 s (lặng giả); 212 dưới 0,223 s; 213 dưới 1,619 s — biên NỚI RỘNG so với đợt trước (1,619 s so với 0,223 s). Nhịp này dao động quanh ngưỡng 1.580 s — T7-214 tiếp tục theo dõi; nếu vượt xa hơn (vài chục giây) thì xem lại ngưỡng hay nhịp.
- **F-213-T7-6 — reboot #150 giết sleep của T7 (SIGTERM ~10:32:30Z, sau ~39 phút).** Cùng mẫu T7-211 bị #147 giết sleep, T7-212 bị #148 giết sleep — reboot giữa đợt nay giết sleep T7 ba đợt liên tiếp (211/212/213, trừ #149 không giết vì T7-213 chưa ngủ lúc đó). T7 đọc lại toàn bộ, không mất cửa sổ; mọi số cuối đều từ dump mới sau reboot.
- **F-213-T7-7 — (m) #149 SÁT BIÊN DƯỚI nhất từ trước.** Requeue +36,282 s, cách trần dưới 3,282 s. Ba lần THÔ 1 liên tiếp trước đó (#146 +47,423; #147 +44,550; #148 +47,999) đều sát biên TRÊN; #149 là lần đầu áp lực dồn về biên dưới. #150 cũng thấp (+38,920 s, cách biên dưới 5,920 s). Cửa [33;49,8] vẫn đứng nhưng cả hai biên nay đều đã bị chạm gần trong 2 đợt gần nhất — T2-214 FINAL #149/#150 (drift/φ tươi trên #149/#150) + đo lại cửa sau #147–#150 theo (f)-211.
- **Run 225 (đợt 214):** sched dự kiến **1795952151 = 11:35:51Z** (run 224 sched + 10.800 — T7-214 xác định theo đĩa: dispatch có muộn không (tuần tự sau run 224), claimed run 224 có viết lại không (snapshot: 1795942304).
- **Ghi chú phương pháp:**
  - (a) Sleep của T7 bị reboot #150 SIGTERM sau ~39 phút — T7 đọc lại toàn bộ, không mất cửa sổ; mọi số cuối đều từ dump mới sau reboot. (T7-211/T7-212 cũng bị giết sleep — cùng mẫu.)
  - (b) 2 lỗi số tay trong bản nháp gap lần đầu (dùng dispatched thay vì reconciled làm đầu nhóm — các gap 362.987/219.542/496.283/934.935/219.520/865.907/933.827/477.967/219.809/865.917 đều sai ~0,03–0,47 s) — appendix bắt lỗi vì assert theo nhóm đúng luật appendix209 (nhóm bắt đầu tại reconciled khi có); đã sửa, chạy lại: 70 assert, 0 FAIL. Bài học đứng: appendix bắt lỗi tính tay, không tin số viết tay (cùng bài học F-211-T7-10(b), F-212-T7-10(b)).
  - (c) Max gap in ra 1.578,381 s (T7 tính tay 1.578,381 — khớp); gap reboot #149 in ra 1.047,164 s (tay 1.047,165 — lệch làm tròn 0,001 s, trong dung sai assert 0,01 s); gap reboot #150 in ra 1.101,740 s. Các gap lẻ 0,001 s lấy theo appendix, không làm tròn tay.
  - (d) Không dùng script đếm có sẵn trong /tmp hay hidden_files (`/tmp/vv212-*.py/sh` của parent chỉ dùng để XÁC MINH §14.2-212, không dùng làm nguồn quyết (q)/nguồn gốc) — appendix213.py viết mới hoàn toàn, tên file khác. Dữ liệu events/CA/slots nhúng từ kết quả truy vấn `muse.db` trực tiếp; mọi tổng đều có SQL anchor đối chiếu (n_ca=34, sum_cf=7602; n_runs=57, span=604800, n_fin=56, sum_cf_all=7860).
  - (e) T7 không sửa MEMORY.md / aggregate cũ / GAP. Không push. Không code giả/mock.

## §11. Đính chính sau khi đóng cờ (T7, ~11:07Z — cập nhật điều phối, vẫn trong hạn cứng 11:35:51Z)

- T9-213 đóng 11:04Z (sau khi T7 kiểm 11:01Z): bổ sung toàn bộ số T9 vào §9 (E-247 GHIM CEIL liên tục trên #150; ENOSPC #148 FINAL 77 / #149 FINAL 66 / #150 3, đề xuất 59 → 60; B2 #24 = 321 spike; live-check #32 KHÔNG ĐẠT; birefnet GIỮ lần 62).
- Boot #150: bổ sung boot_id `73d18d5a-5c7c-4352-81da-7b7c6dcfaa17` + #149 sống 2h00m52s + reboot giết cả 4 daemon T9 lần thứ 2 liên tiếp (T9 khởi động lại 10:34:39Z; mù sampler 74 s chính / 77 s live) vào §2/§5.
- Không đổi verdict nào: run 223 TIMEOUT + CA #43 đề xuất KHÔNG TÍNH + họ 40 + slot 8 → 9 + max gap 1.578,381 s + (q) T10-213 trước 208 → sau 209 (T9 chạy lại vv212 khớp từng số — xác minh thứ ba cho (q)-212).
