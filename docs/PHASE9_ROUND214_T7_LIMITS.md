# PHASE 9 — ROUND 214 — T7 SCHEDULER LIMITS

- **Luồng:** T7 (scheduler, nền) — verdict run 224/225 + CA #44 + (m) #149/#150 FINAL + (m) #151 THÔ + slot + lặng.
- **Đợt:** 214 — đợt thứ 24 theo hướng mới, Editing Core — mixer solo + pan parity, J sàn 15 s, harness + N2a lần 18, drift ngưỡng thử 1/3.
- **Run đợt này:** run 225 (ec1d607c, sched 11:35:51Z 29/11) — RUNNING lúc đóng cờ.
- **Đóng cờ:** ~14:08Z 29/11/2026 (hạn cờ ~14:00Z, hạn cứng 14:35:51Z). T7 đóng sau hạn cờ ~8 phút vì chờ DR 14:00Z, vẫn trong hạn cứng.
- **Nguồn quyết duy nhất (theo đĩa lúc đo, kèm giờ):** aggregate-213 `docs/PHASE9_ROUND213_LIMITS.md` **59.278 B, md5 `c938be81`, §14.2-213 parent viết trực tiếp, lượt handoff 18:15 +07 29/11/2026, run 224 — SẠCH lần thứ mười lăm; tổng điền sẵn GIỮ 23; parent-213 = 211** §14.1 (n)/(n1)/(f)/(r) + §14.2 (n)/(n1)/(f)/(o2)/(q)/(r) + LIMITS T7-213 — cộng DB trực tiếp (`scheduler.job_runs`, `scheduler.events`). Cập nhật điều phối 12:47Z (boot #151 + số T2-214 + chuỗi (q) đúng) đã đối chiếu và dùng.
- **Phương pháp:** mọi số từ DB trực tiếp + kiểm trên đĩa (`md5sum`/`stat`/`date -d`/`last`/`journalctl`/`uptime`); appendix `round214-t7/appendix214.py` → `appendix214.txt`: **94 assert, 0 FAIL**. Dữ liệu thô: appendix nhúng trực tiếp các giá trị truy vấn từ `muse.db` (events 12243–12289, danh sách CA 34 dòng, slots) + `round213-t7/appendix213.py` (EV213) cho biên/đối chiếu; mọi tổng đều có SQL anchor đối chiếu độc lập (xem §10). KHÔNG dùng script /tmp của các đợt trước — appendix214.py viết mới hoàn toàn, tên file khác. Script đếm của parent (`/tmp/ww213-count.py` + `/tmp/ww213-xcheck.sh`) chỉ dùng để XÁC MINH §14.2-213, không dùng làm nguồn quyết (q)/nguồn gốc.
- **Dữ liệu thô:** `round214-t7/{appendix214.py, appendix214.txt}`.

## KẾT LUẬN LỚN NHẤT

1. **Run 224 (đợt 213) SUCCEEDED** 11:15:54Z (finished 1795950954; eid 12249) — **chuỗi SUCCEEDED 0 → 1 (đề xuất)**, lần đầu SUCCEEDED kể từ run 218. Claimed VIẾT LẠI **+8.613 s** (1795942304 → 1795950917 = finished − 37 s): **cf CUỐI = 37 s, cf GỐC = 8.650 s — HAI CÁCH ĐỌC TRÁI NGƯỢC LẦN THỨ HAI LIÊN TIẾP** (#43 rồi #44 — F-214-T7-1). **Đề xuất CA #44 KHÔNG TÍNH** (tiền lệ (n1)-213: claimed cuối quyết; CA chỉ đứng khi CẢ HAI cách đọc đều ≥ ngưỡng). Phương án thay thế ghi rõ để parent phán ở §14.2-214: theo cách đọc claimed gốc, cf = 8.650 s ≥ 60 s → TÍNH.
2. **Run 225 (đợt 214, lượt này) RUNNING; dispatch +0 s** (started = sched = 1795952151, 11:35:51Z) — lần đầu dispatch đúng giờ tuyệt đối kể từ run 217; scheduler hồi phục sau khi run 224 SUCCEEDED (không còn timeout chặn hàng đợi). **Reboot #151 giữa đợt:** requeue +3.148 s → started viết lại, gen viết lại → `cron_boot_1ce96d6f…`; **claimed KHÔNG viết lại** (giữ 1795952151, snapshot cho T7-215). Timeout dự kiến ~14:35:51Z (= hạn cứng đợt) — T7-215 xác định.
3. **Họ CA — lấy 40 cộng dồn làm gốc (§14.2-213 (n1) ĐÃ PHÁN: phương pháp cộng dồn là chuẩn chính thức; công thức cửa sổ chỉ là đối chiếu). Đề xuất: #44 KHÔNG TÍNH → họ 214 = 40 = 24S/11T/5F (không đổi); cửa sổ 38 = 22S/11T/5F (đối chiếu).** Nếu parent phán #44 TÍNH (cách đọc claimed gốc): cộng dồn 41 = 24S/12T/5F, cửa sổ 39 = 22S/12T/5F. Cửa sổ 214: 34 dòng CA, GIỐNG HỆT cửa sổ 213 (không dòng nào lăn ra — dòng lăn ra cf 35 không phải CA; run 224 cf 37 không vào danh sách).
4. **Boot: #150 CHẾT ~12:27:25Z, sống 1h54m08s (6.848 s — NGẮN NHẤT trong chuỗi gần đây); #151 MỚI** (24427582, btime 12:27:25Z, epoch 1795955245). **(m) #151 THÔ = 0** (+54,273/+54,431/+54,588 — cả ba NGOÀI [33; 49,8], trên biên trên ~4,5 s; requeue muộn nhất từng ghi — F-214-T7-4). FINAL #151 thuộc T2-215. **POSTBOOT #150 CÓ cờ** (11:39:12Z); **POSTBOOT #151 CÓ cờ** (poll0 12:32:55Z, md5 `22b7ec00`, hai log độc lập byte-identical). (c): #146/#147/#148/#149/#150/#151 đều CÓ cờ; tổng boot-không-cờ VẪN 35.
5. **(m) — T2-214 FINAL #149 = 1 và FINAL #150 = 1 (đề xuất); T7 đối chiếu độc lập KHỚP TỪNG SỐ** (THÔ + envelope + hiệu chuẩn tươi — xem §5). **#149: envelope trần KHÔNG đủ kết luận (lần đầu tiên)** — verdict dựa trên hiệu chuẩn tươi đo trực tiếp trên #149 (biên ≥1,815 s; ≥1,315 s kể cả trôi ±0,5 s). **#150: envelope + hiệu chuẩn tươi đều MẠNH.** **n 69/79 → 71/81 ĐIỀU KIỆN** (chỉ còn phụ thuộc parent chấp nhận cả hai FINAL ở §14.2-214). (m) #56 attempt 56: +0, tổng GIỮ 222 ĐIỀU KIỆN.
6. **Cửa slot đợt 214 LÀNH HOÀN TOÀN:** HB 6/6 (**6× −316**, 0× −315 — mẫu −315 đợt 213 không lặp lại; **0 lần −320**), DR 3/3 (=sched), FP 3/3 (=sched). **Đề xuất chuỗi lành 9 → 10** (parent đã chấp nhận 8 → 9 ở (n)-213). **FP-18 chạy TRÙNG 2 lần** (2 run_id, cả hai succeeded — lần đầu tiên trong lịch sử FP; slot vẫn tính 1/1 — F-214-T7-2).
7. **Max gap 1.579,834 s — nhịp HB → feed-pulse DƯỚI ngưỡng 1.580 s chỉ 0,166 s** (lần thứ năm liên tiếp nhịp này chạm ngưỡng: 210 dưới 0,172 s; 211 VƯỢT 3,050 s thành lặng giả; 212 dưới 0,223 s; 213 dưới 1,619 s; 214 dưới 0,166 s — **biên HẸP NHẤT từ trước** — F-214-T7-5). **KHÔNG phải OUTAGE** (dưới ngưỡng; scheduler sống khỏe cả hai đầu; eid liên tục). **0 OUTAGE mới; S12 = OUTAGE #10 đứng; tổng lặng 29/11 UTC = 0 s.** Gap reboot #151: 765,077 s (chứa reboot, không phải lặng).
8. **Reboot #151 giết sleep của T7** (SIGTERM ~12:27Z — lần thứ tư liên tiếp các đợt 211/212/213/214); T7 đọc lại toàn bộ (run 224/225 + events + window) sau reboot, không mất cửa sổ; mọi số cuối đều từ dump mới sau reboot (điều phối xác minh độc lập 12:47Z khớp).
9. **W1:** yên #82: **0/1 lượt hoàn thành HỢP LỆ** (attempt1 65,0 ms KHÔNG HỢP LỆ; attempt2 wedged 17/20; attempt3 20/20 pass nhưng exit 2 — F-214-T4-3, fail-closed → 0/1; cách đọc (ii) → 1/2 chờ parent/T10 phán). T7: 0 lần ghi file trong W1 (mọi lần ghi đều sau khi kiểm W1 vắng; LIMITS/.done/paths viết sau khi W1c đóng hẳn 12:15:59Z + kiểm lại trước mỗi lần ghi).

## §1. Run 224 (1d108d63) — run đợt 213 — SUCCEEDED → CA #44

- sched 1795941351 = 08:35:51Z; finished 1795950954 = 11:15:54Z; status `succeeded`, `worker_execution_timed_out` false, attempt 1; gen `cron_boot_bceb1b47…` (post-#150, viết lại sau requeue #150 — không đổi sau #151).
- Event succeeded eid 12249 lúc 1795950954.437Z (11:15:54.437Z). Result summary (DB): "Round 213 closed on time. T10-213 aggregate: 46,047 B, md5 03924716, §14.2 empty for parent. Verified counts by independent coordinator recount (match #210)..." — khớp aggregate-213 trước khi parent điền §14.2 (59.278 B / `c938be81` sau khi điền).
- **Dispatch muộn +952 s:** started gốc 1795942303 = 08:51:43Z (0,035 s sau timeout run 223) — như T7-213 đã ghi.
- **Claimed VIẾT LẠI +8.613 s:** snapshot T7-213 lúc đóng cờ (~11:01Z) = 1795942304; giá trị cuối = 1795950917 = 11:15:17Z. 1795950917 − 1795942304 = **8.613**. = started gốc + 8.614 s = finished − 37 s. Viết lại xảy ra lúc/kề lúc finish (không phải lúc timeout — run này không timeout).
- **cf CUỐI** = finished − claimed cuối = 1795950954 − 1795950917 = **37 s**. **cf GỐC** = finished − claimed gốc = 1795950954 − 1795942304 = **8.650 s**. **Hai cách đọc TRÁI NGƯỢC — lần thứ hai liên tiếp** (sau #43: cf cuối 8 vs cf gốc 10.808).
- **Làm việc 8.651 s** (started gốc 08:51:43Z → finished 11:15:54Z); finished sớm **~2.150 s** trước thời điểm hết budget ~11:51:43Z (dispatch + 10.800 s).
- **Đề xuất T7-214: CA #44 KHÔNG TÍNH.** Lý do: (a) định nghĩa danh sách đứng (finished − claimed HIỆN TẠI ≥ 60 s) loại run 224 (cf = 37); (b) tiêu chí robust cả hai cách đọc (tiền lệ #39/#40/#41/#42) KHÔNG đạt; (c) chính lần viết lại claimed (+8.613) đã "ăn" gần toàn bộ cf — claimed mới nằm sát finished (37 s), cùng mẫu run 223 (+10.800 → cf 8).
- **Phương án thay thế (ghi rõ để parent phán ở §14.2-214):** theo cách đọc claimed gốc của parent ở (n)-211 (tính cf từ claimed gốc), cf = 8.650 s ≥ 60 s → **TÍNH**. Nếu parent chọn cách đọc này, họ CA 214 = 41 (cộng dồn) / 39 (cửa sổ). T7 không tự chốt — parent phán cuối.
- **Hệ quả chuỗi:** SUCCEEDED 0 → 1 (đề xuất) — run SUCCEEDED gần nhất trước đó: run 218 (cf 12). Chuỗi 4 TIMEOUT liên tiếp (220/221/222/223) ĐỨT. Run 224 là run đợt 213 nhưng kết thúc trong cửa sổ T7-214 (11:15:54Z), nên T7-214 theo dõi và đề xuất CA theo nhiệm vụ (r)-213.

## §2. Run 225 (ec1d607c) — run đợt 214 — RUNNING

- sched 1795952151 = 11:35:51Z; status `running`, finished NULL, attempt 1.
- **Dispatch +0 s:** started gốc = sched = 1795952151 (event dispatched eid 12251 lúc 11:35:51.131Z) — **lần đầu dispatch đúng giờ tuyệt đối kể từ run 217** (run 218–224 đều muộn: +6.393 s trở lên theo bảng §3; run 224 +952 s). Scheduler hồi phục sau khi run 224 SUCCEEDED — không còn timeout chặn hàng đợi (chuỗi dispatch muộn +53 → +358 → +499 → +943 → +952 s ĐỨT).
- claimed = **1795952151** = sched = started gốc (snapshot cho T7-215).
- **Requeue sau reboot #151:** requeue eid 12266 lúc 12:28:19.273Z (+54,273 s sau btime #151), dispatched eid 12267 lúc .431Z, reattached eid 12268 lúc .588Z. started viết lại 1795952151 → 1795955299 (**+3.148 s**); gen viết lại → `cron_boot_1ce96d6f…`; **claimed KHÔNG viết lại** (giữ 1795952151) — cùng mẫu run 224 sau #150 và run 223 sau #148/#149 (claimed chỉ viết lại khi timeout/finish, không phải khi requeue).
- Run 225 chưa kết thúc lúc T7-214 đóng cờ (~14:08Z) — kết quả cuối (succeeded/timeout/failed) do T7-215 xác định; nếu timeout, cf sẽ tính từ claimed 1795952151 (snapshot này) và cf gốc; timeout dự kiến ~14:35:51Z (= hạn cứng đợt 214; dispatch 11:35:51Z + 10.800 s budget).

## §3. Runs 209–225 ỔN ĐỊNH

So với snapshot T7-213 (claimed/finished/cf/status), tất cả không đổi NGOẠI TRỪ run 224 (RUNNING → SUCCEEDED, đúng như dự báo "T7-214 xác định") và run 225 (mới, RUNNING):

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
| 224 | 1795941351 | 1795950917 | 1795950954 | 37 | succeeded |
| 225 | 1795952151 | 1795952151 | — | — | running |

**16/16 run còn lại ổn định, 0 lần viết lại nào khác** (chỉ run 224 đổi claimed/finished theo đúng dự báo + run 225 mới vào). Run 223 ổn định — CA #43 đã được parent phán KHÔNG TÍNH ở §14.2-213 (n1).

## §4. Họ CA — đếm lại từ DB

- Cửa sổ 7 ngày: COUNT **57** run vcut, sớm nhất sched 1795347351, muộn nhất 1795952151 (run 225), **span đúng 604.800 s**. Purge lăn +10.800 s cả hai đầu (sớm nhất 1795336551 → 1795347351); run lăn ra sched 1795336551 (cf 35, không phải CA) — DB đã purge dòng này (xác minh: sum anchor 7.860 − 35 + 37 = 7.862 khớp SQL).
- Danh sách CA (finished − claimed ≥ 60 s, trong cửa sổ): **34 dòng**, cf theo thứ tự: 110, 82, 109, 88, 86T, 163T, 110, 85, 94, 128, 202F, 146T, 158, 63, 103F, 106, 117, 359, 230T, 186, 119T, 70, 87, 169T, 103F, 121T, 2882F, 235T, 85, 169, 129F (#39, run 219), 304T (#40, run 220), 140T (#41, run 221), 264T (#42, run 222).
- Split DB: **18S / 11T / 5F** (tổng cf 7.602; min 63, max 2.882; tổng cf toàn cửa sổ 7.862 — cả hai khớp SQL anchor).
- So với T7-213: **danh sách CA GIỐNG HỆT** (34 dòng, từng cf khớp) — không dòng nào lăn ra (dòng lăn ra cf 35 không phải CA), không dòng nào thêm (run 224 cf 37 < 60; run 225 chưa kết thúc).
- **Họ 214 — hai cách tính (parent ĐÃ PHÁN phương pháp ở §14.2-212 (n1): cộng dồn là chuẩn chính thức; cửa sổ chỉ là đối chiếu):**
  - (i) Theo phương pháp cộng dồn của parent (lấy họ 213 = 40 làm gốc): **40 = 24S/11T/5F nếu #44 KHÔNG TÍNH; 41 = 24S/12T/5F nếu #44 TÍNH.**
  - (ii) Theo công thức cửa-sổ (34 dòng − #37 + 5 hồ sơ): **38 = 22S/11T/5F nếu #44 KHÔNG TÍNH; 39 = 22S/12T/5F nếu #44 TÍNH.**
  - Lệch giữa hai cách GIỮ 2 S (cf-64 + cf-108 lăn-ra) — §14.2-212 (n1) phán đây là **lệch phương pháp, không phải lỗi của bên nào**.
- **Đề xuất T7-214: KHÔNG TÍNH #44 → họ CA 40 (24S/11T/5F) theo cách (i).** Lý do: tiêu chí robust cả hai cách đọc KHÔNG đạt (cf CUỐI 37 s < 60 s — lần thứ hai liên tiếp); định nghĩa danh sách loại run 224. Phương án TÍNH theo cách đọc claimed gốc (cf 8.650 s) ghi rõ để parent phán ở §14.2-214.

## §5. Boot #149 / #150 / #151 + (m)

- **Boot #150 (73d18d5a, btime 10:33:17Z) CHẾT ~12:27:25Z, TRƯỚC khi đợt 214 đóng 1h41m** — sống **6.848 s (1h54m08s)**, NGẮN NHẤT trong chuỗi gần đây (#148→#149: 7.248 s; #149→#150: 7.252 s; #147→#148: 7.510 s). Boot đo thực tế đợt 214 là #150 (đầu đợt) rồi #151 (sau reboot giữa đợt).
- **Boot #151 (24427582-62ec-4be4-8cdb-7c208897f4f9, btime 1795955245 = 12:27:25Z):** gap từ #150 = **6.848 s**. Reboot giữa đợt giết sleep của T7 (SIGTERM ~12:27Z) + requeue run 225 + giết daemon T9 lần thứ 3 liên tiếp (T9-214). T01-215 survey #151 (T01-214 chỉ survey #150 trong đợt này).
- **POSTBOOT #150 CÓ cờ** (T56-214, poll0 11:39:12Z); **POSTBOOT #151 CÓ cờ** (poll0 12:32:55Z, md5 `22b7ec00` — log T5 + log độc lập T56 byte-identical; điều phối xác minh độc lập 12:47Z). (c): #146/#147/#148/#149/#150/#151 đều CÓ cờ; **tổng boot-không-cờ VẪN 35.**
- **(m) #149 — T7 THÔ 1, T2-214 FINAL = 1:** T7 đo lại từ `scheduler.events` (eid 12204–12206): requeue +36,282 s / dispatched +36,418 s / reattached +36,593 s — **KHỚP T2-214 §3.1 từng số**. Envelope trần (d ∈ [−0,13; 2,51], φ ∈ [0; 1)): requeue E ∈ [32,772; 36,412] (DƯỚI 33 tới 0,228 s), dispatched [32,908; 36,548] (DƯỚI 33 tới 0,092 s), reattached [33,083; 36,723] (trong, biên 0,083 s) — **envelope KHÔNG đủ kết luận (lần đầu tiên — F-214-T7-7)**. Hiệu chuẩn tươi trên #149 (T2-213 đo 09:12:57Z, n=15; d+φ ∈ [1,380; 1,466) — T2-214 dùng [1,379; 1,467), lệch làm tròn 0,001 s ở biên bracket, không ảnh hưởng): E requeue [34,816; 34,902], dispatched [34,952; 35,038], reattached [35,127; 35,213] — tất cả TRONG [33; 49,8], **biên ≥1,815 s** (≥1,315 s kể cả trôi ±0,5 s trong 40 phút). **T7 đồng ý FINAL #149 = 1 (DƯƠNG), robust MẠNH — trên hiệu chuẩn tươi; ghi rõ điều kiện như T2-214 §3.2: nếu parent chỉ chấp nhận envelope trần thì FINAL #149 KHÔNG XÁC ĐỊNH (không phải 0).**
- **(m) #150 — T7 THÔ 1, T2-214 FINAL = 1:** requeue +38,920 s / dispatched +39,056 s / reattached +39,166 s — **KHỚP T2-214 §3.1 từng số**. Envelope: requeue [35,410; 39,050], dispatched [35,546; 39,186], reattached [35,656; 39,296] — tất cả TRONG, biên ≥2,410 s. Hiệu chuẩn tươi trên #150 (T2-214 đo 11:39:28Z, n=15; d ∈ [−0,240; 0,765], φ ∈ [0,107; 0,109] → d+φ ∈ [−0,133; 0,874] theo min/max; T2-214 dùng bracket hợp bảo thủ d ∈ [−0,240; +1,765) vì giao nhau TRUNC-BRACKET rỗng (spread 1,005 s > 1 s, vượt 0,005 s) → d+φ ∈ [−0,133; 1,874) → E requeue (37,046; 39,053] — cách tính bảo thủ hơn, vẫn TRONG, biên ≥4,046 s). **T7 đồng ý FINAL #150 = 1 (DƯƠNG), robust MẠNH (cả envelope lẫn hiệu chuẩn tươi).**
- **n: 69/79 ĐÃ ĐƯỢC PARENT XÁC NHẬN (§14.2-213 (f)) → 71/81 — ĐIỀU KIỆN** (chỉ còn phụ thuộc parent chấp nhận cả hai FINAL của T2-214 ở §14.2-214). T2-214 LIMITS 18.392 B, md5 `e8dbf886` (đóng 12:40Z; bản T7 đọc lúc đầu 18.363 B / `260a4bdb` chỉ khác §3.4 — T2 cập nhật thời gian chờ T7; §3.1–3.3 không đổi, đã kiểm lại).
- **(m) #151 THÔ = 0 (DƯƠNG ÂM — ứng viên trượt):** requeue eid 12266 ở +54,273 s sau btime; dispatched +54,431 s; reattached +54,588 s — **cả ba NGOÀI [33; 49,8], trên biên trên ~4,5 s** (requeue cách biên trên 4,473 s). Đây là **requeue muộn nhất từng ghi** (trước đó muộn nhất: requeue #148 +47,999 s) và **THÔ 0 đầu tiên kể từ #144** — đứt chuỗi 6 THÔ 1 liên tiếp (#145–#150). FINAL #151 thuộc T2-215 (khi có reboot mới + drift/φ tươi trên #151).
- **(m) #56: GIỮ 222, CONDITIONAL** (T2-214 attempt 56: +0; mù #57: 144 jump, 0 REAL; EPERM #133 wave OFF).
- **Host-side:** KHÔNG XÁC ĐỊNH cho reboot #150→#151 lúc 12:27:25Z — dmesg đọc kernel buffer EPERM (cùng kết luận T7-209 cho #143); journal + wtmp chỉ còn boot hiện tại (first entry 12:27:38Z trên #151, theo mẫu +13 s); không syslog/kern.log. Các reboot gần đây: #148→#149: 7.248 s; #149→#150: 7.252 s; #150→#151: 6.848 s (ngắn nhất) — vẫn phù hợp reboot host theo lịch ~2h, nhưng không chứng minh được từ trong VM.

## §6. Cửa slot đợt 214

Cửa sổ đếm T7-214: sau khi T7-213 đóng (~11:01Z) tới khi T7-214 đóng (~14:08Z). Đối chiếu: HB 10:50:50Z −316/−316, DR 11:00Z =sched (đều khớp T7-213).

**Heartbeat (HB) — 6/6:**
| sched | started−sched | finished−sched |
|---|---|---|
| 11:20:50Z | −316 | −316 |
| 11:50:50Z | −316 | −316 |
| 12:20:50Z | −316 | −316 |
| 12:50:50Z | −316 | −316 |
| 13:20:50Z | −316 | −316 |
| 13:50:50Z | −316 | −316 |

- 6× −316/−316, **0× −315** (mẫu −315 đợt 213 không lặp lại — mẫu −316 đứng yên trở lại), **0× −320**. 0 thiếu, 0 muộn. Lũy kế: HB thiếu GIỮ 65, tổng 741 + 6 = **747**.

**Deterministic-doctor (DR) — 3/3:** 12:00Z, 13:00Z, 14:00Z — cả ba started = finished = sched chính xác. Lũy kế: DR thiếu GIỮ 66, tổng 441 + 3 = **444**.

**Feed-pulse (FP) — 3/3:** FP-18 11:41:54Z, FP-19 12:41:54Z, FP-20 13:41:54Z — started = finished = sched (FP-18: xem F-214-T7-2 — chạy trùng 2 lần, lần đầu finished = sched + 2 s).

**Đề xuất: chuỗi slot lành 9 → 10** (HB 6/6 + DR 3/3 + FP 3/3, 0 lần −320; parent đã chấp nhận 8 → 9 ở (n)-213).

## §7. Lặng / gaps

- Events eid **12243–12289 liên tục, 47/47, 0 thiếu** (3 event biên DR 11:00 + 44 event đợt này). Nhóm theo luật appendix209 (nhóm mới tại `reconciled`, kết tại `succeeded`): **17 nhóm / 16 gap** trong cửa.
- Các gap trong cửa (giây): 933,834 (biên); 20,319; 1.196,604; 363,273; **0,403** (FP-18 chạy trùng: succeeded lần 1 → dispatched lần 2); 217,486; 865,391; 933,671; **765,077** (reboot #151: HB 12:15:34.196Z → requeue 12:28:19.273Z — chứa reboot, KHÔNG phải lặng); 814,465; 219,845; 865,265; 933,863; **1.579,834 (MAX)**; 219,587; 865,833.
- **Max gap 1.579,834 s** = HB succeeded 13:15:34.224Z → reconciled 13:41:54.057Z (nhóm FP-20) — mẫu HB → feed-pulse. **DƯỚI ngưỡng 1.580 s chỉ 0,166 s** — lần thứ năm liên tiếp nhịp này chạm ngưỡng (210: dưới 0,172 s; 211: VƯỢT 3,050 s thành lặng giả; 212: dưới 0,223 s; 213: dưới 1,619 s; 214: dưới 0,166 s — **biên HẸP NHẤT từ trước**). **KHÔNG phải OUTAGE, KHÔNG cộng vào tổng lặng:** dưới ngưỡng; scheduler sống khỏe cả hai đầu (HB chạy đúng giờ ở đầu khoảng, FP-20 chạy đúng giờ ở cuối); không reboot nào trong khoảng; eid liên tục. Theo tiền lệ đợt 206 + (r)-207, nhịp này nay dao động quanh ngưỡng — T7-215 tiếp tục theo dõi; nếu vượt (dù chỉ vài giây) thì xem lại ngưỡng hay nhịp (F-214-T7-5).
- **0 gap vượt ngưỡng; 0 lặng thật.** Tổng lặng 29/11 UTC tới lúc đóng cờ = **0 s** (chỉ S12 thuộc 28/11 UTC).
- Gap 1.196,604 s (vcut succeeded 11:15:54 → reconciled 11:35:51) dưới ngưỡng — chứa lần dispatch run 225 đúng giờ; không phải lặng. Gap 765,077 s (reboot #151) NGẮN HƠN gap reboot #150 (1.101,740 s) và #149 (1.047,164 s) — vì requeue #151 tuy muộn (+54 s sau btime) nhưng btime #151 chỉ cách HB trước đó 765 s (reboot xảy ra sớm sau HB 12:20:50).

## §8. OUTAGE

- **0 OUTAGE mới.** S12 = OUTAGE #10 đứng (tổng lặng 28/11 UTC GIỮ 7.783,786 s).
- Max gap 1.579,834 s KHÔNG tạo OUTAGE mới (xem §7 — dưới ngưỡng).

## §9. Chuỗi + nguồn gốc + W1 + đối chiếu chéo

**Chuỗi:**
- SUCCEEDED: **đề xuất 0 → 1** (run 224 SUCCEEDED; run SUCCEEDED gần nhất trước đó: run 218).
- Slot lành: đề xuất **9 → 10** (HB 6/6 + DR 3/3 + FP 3/3, 0 lần −320 — xem §6).
- (q) neo cho T10-214 (theo §14.2-213 (q) trên đĩa + cập nhật điều phối 12:47Z): **parent-213 = 211 (lần thứ 211 liên tiếp); T10-214 trước 212 → sau 213; điều phối-214 = 214; parent-214 trước 213 → sau 214.** T56-214 ghi "T10-214 trước 209 → sau 210; parent-214 trước 211 → sau 212" là **SAI** (bỏ qua bước điều phối — F-214-T7-6; điều phối đã đính chính 12:47Z).
- Chờ push 204–213 = 132/333/296/270 (theo (q)-213; T10-214 đếm lại).

**Nguồn gốc — §14.2-213 SẠCH lần 15 (đã ngã ngũ, theo đĩa):**
- Aggregate-213: **59.278 B, md5 `c938be81`** — §14.2-213 ĐÃ ĐIỀN "(parent viết trực tiếp, lượt handoff 18:15 +07 29/11/2026, run 224)", đủ 26 bullet (a)–(r) (24 bullet §14.1 + (o2)/(p1) mở rộng — đếm theo §14.2). T10-213 để §14.2 TRỐNG HOÀN TOÀN (result_summary run 224 xác nhận: "§14.2 empty for parent").
- **§14.2-213 SẠCH — lần sạch thứ mười lăm; tổng điền sẵn GIỮ 23.** Đợt sạch: 179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213. Parent đếm khớp T10-213 từng số (lần thứ 211 liên tiếp).

**Cửa yên W1 (T4-214, trên boot #150 — cả 3 attempt):**
- W1a (attempt1): MỞ 12:01:54Z → ĐÓNG NGOÀI 12:05:31Z. W1b (attempt2): MỞ 12:07:29Z → ĐÓNG NGOÀI 12:12:30Z (probe wedged pass 17/20, exit 3 — KHÔNG TÍNH lượt). W1c (attempt3): MỞ 12:12:54Z → ĐÓNG NGOÀI 12:15:59Z (ghi đủ 20/20 pass nhưng exit 2 — PAGE-WEDGED sau pass 20, KHÔNG TÍNH lượt theo luật fail-closed — F-214-T4-3). Ngân sách attempt 3/3 đã dùng hết.
- **T4 verdict:** yên #82: **0/1 lượt hoàn thành HỢP LỆ** — attempt1 tickCost median 65,0 ms (n=514) KHÔNG HỢP LỆ (LOP B VI PHẠM B2 + median > 60); attempt2/attempt3 KHÔNG TÍNH lượt. Chuỗi median đã xác minh n=54, mean 47,8 (không đổi). **P3' GIỮ 59.** Cách đọc (ii) cho attempt3 (tính lượt → yên #82 1/2, median-chain n=54 → 55) chờ parent/T10 phán.
- **Overlap trong W1 (quét mtime T4-214, phương pháp mới F-214-T4-4):** W1a: repo-1 **0 file**, hidden_files **0 file** — SẠCH. W1b: repo-1 **0 file**, hidden_files **1 file** — file log 489 B (F-214-T4-5). W1c: repo-1 **0 file**, hidden_files **0 file** — SẠCH. `repo-1/W1-ACTIVE` không tồn tại sau đợt. T7 không đo thay T4; T10/parent đối chiếu LIMITS T4 (26.502 B, md5 `ea1f80ab`).
- **T7: 0 lần ghi file trong W1** (mọi lần ghi đều sau khi kiểm W1-ACTIVE vắng: kiểm trước khi ghi appendix 13:27Z, trước khi ghi LIMITS 14:08Z; LIMITS/.done/paths viết sau khi W1c đóng hẳn 12:15:59Z). Reboot #151 (12:27:25Z) xảy ra SAU khi mọi cửa W1 đã đóng — không có cửa W1 nào mở trên #151 (T4 đã đóng cờ).

**Đối chiếu chéo đợt 214 (lúc T7 đóng ~14:08Z):**
- .done 11/13: p1, p2, p3, p4, t01, t2, t4, t5, t56, t8, t9 + t7 (mình). Còn chạy: t10.
- T01-214: boot #150 ĐỀ XUẤT XÁC NHẬN (12 nguồn tươi); GAP §141 (đợt 213) ĐÃ VIẾT THẬT: 2.729 dòng / 1.364.787 B / `48c11931` → **2.739 dòng / 1.383.671 B / `123c0ffa`** (§141 dòng 2731); LIMITS 16.534 B, md5 `947015fa`. Marker: nếu #150 xác nhận thì 96 → 97 (T01 chỉ đề xuất).
- T2-214: xem §5 (FINAL #149/#150 = 1; n 71/81 ĐIỀU KIỆN; (m) #56 GIỮ 222); LIMITS 18.392 B, md5 `e8dbf886` + .done.
- T4-214: xem trên (yên #82 0/1; W1a/b/c); LIMITS 26.502 B, md5 `ea1f80ab` + .done.
- T5-214: fold HÒA GIẢI ĐỨNG YÊN (repair #146 mang 106; ledger sau fold 173); LIMITS 27.485 B, md5 `54cb0fb3` + .done.
- T56-214: watcher-214 spawn (khoảng không-watcher liên-đợt 3.953 s — dài nhất kể từ đợt 210 lần 1, do reboot trước giờ mở đợt, không phải giao brief muộn — F-214-T56-2); POSTBOOT #150/#151 CÓ cờ; (A) GIỮ 59; holder GIỮ 0; ENOSPC #150 FINAL không đếm được từ T56 (journal mất theo #151; số cuối biết 32 @11:41:56Z — F-214-T56-3); (q) SAI (F-214-T7-6); LIMITS 29.562 B, md5 `c94a74d8` + .done.
- T8-214: harness **4/6 TRÊN MỘT BOOT #151** (WebKit 84l10 ✗ E4 FAIL + WebKit 85m4 ✗ kẹt #35 thật — V2 bắt live @140 s, họ #33/#34, call-site waitForPlaySync P3); O8 3/3; V5 GIỮ LIVE 14/14 (V2 9/9 + V4 5/5, 0 FP; kẹt #34 ĐÃ VÀO corpus V2); **B2: định nghĩa vùng ĐÃ VIẾT RÕ (§C3 — theo (g2)-213) → B2 GIỮ 9**; B1 live 1 trigger → đợt KHÔNG sạch, chuỗi live sạch GIỮ 8; chuỗi 6/6 GIỮ 6; 84l10 WebKit PASS GIỮ 9; 86n2-P1 33 → 34 (đề xuất); **FULL PASS KHÔNG CÓ** (harness 4/6 ✗ + yên #82 0/1 ✗); LIMITS 45.182 B, md5 `f638a009` + .done.
- T9-214: **E-247 — balloon GHIM CEIL TRÊN #151** (15 mẫu == CEIL liên tiếp, 1 run 13:37:52–13:51:52Z, VẪN GHIM lúc đóng băng — boot thứ ba chạm CEIL trong ba đợt liên tiếp: #148, #150, #151); #150 đợt 214: 0 mẫu == CEIL trong 49 mẫu (KHÔNG ghim lại sau xả; khoảng mù 39m13s đầu đợt); **ENOSPC #150 FINAL KHÔNG XÁC ĐỊNH** (journal mất theo #151; số cuối biết 32 @11:41:56Z); #151 = 64 @13:52:31Z; đề xuất ENOSPC **60 → 61**; **B2 #25 = 343 spike — CAO NHẤT TỪ TRƯỚC** (vượt 328 của #22); live-check #33 KHÔNG ĐẠT; birefnet GIỮ lần 63 (0 thành công); reboot #151 giết daemon T9 lần thứ 3 liên tiếp; LIMITS 24.945 B, md5 `6314ac17` + .done.
- P1-214: solo render tiếp **12/12 render + 15/15 dry-run**; gap voicefx **2,73 dB KHÔNG ĐỔI**; **nợ đuôi 24/243 ĐÃ XÁC ĐỊNH NGUYÊN NHÂN** (notch H3 gây 16/24; 8/24 còn lại là đặc tính two-stage PSOLA) — KHÔNG sửa code ship, KHÔNG kẹp depth; nợ GIỮ sang 215; LIMITS 19.850 B, md5 `8665cf27` + .done.
- P2-214: parity preview↔render end-to-end bằng media thật ĐẠT trên mọi media dừng; transient mono +3,01 dB đợt 213 được đính chính (F-214-P2-1); không đổi code pan (balance giữ nguyên); LIMITS 19.020 B, md5 `b208e8bd` + .done.
- P3-214: **sàn J 15 s ĐÃ TRIỂN KHAI vào production** (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` 12 → 15; công thức `min(25, max(15, 3×lastDecodeSec + 1))`); RMS=0 nêu rõ CẢ HAI ngưỡng trong LIMITS (theo (j3)-213); LIMITS 26.881 B, md5 `74818d18` + .done.
- P4-214: harness **55/56 ×3** (chỉ N2a — **lần thứ 18**); drift đợt thử 1/3 chỉ **1/5 ĐẠT** theo ngưỡng thử ≤15; drift lớn nhất +1,615 s ở pass d (lần đầu drift >1 s trong tập MOVING); LIMITS 35.187 B, md5 `0322b54c` + .done.
- T10-214: chưa đóng lúc T7 đóng cờ.

## §10. F mới + ghi chú phương pháp

- **F-214-T7-1 — CA #44: hai cách đọc cf TRÁI NGƯỢC lần thứ hai liên tiếp.** Run 223 (timeout): claimed viết lại +10.800 → cf cuối 8 vs cf gốc 10.808. Run 224 (succeeded): claimed viết lại +8.613 → cf cuối 37 vs cf gốc 8.650. Cả hai lần, chính lần viết lại claimed đã "ăn" gần toàn bộ cf, đẩy claimed mới sát finished. Tiền lệ (n1)-213 (claimed cuối quyết) xử lý được cả hai — đề xuất KHÔNG TÍNH #44 như #43. Nhưng nếu mẫu này tiếp diễn (claimed luôn được viết lại sát finished lúc timeout/finish), CA sẽ **về cấu trúc không còn đếm được nữa** — parent nên xem lại định nghĩa CA (giữ claimed cuối hay quay về claimed gốc) ở §14.2-214 hoặc đợt sau. T7 chỉ nêu, không tự đổi định nghĩa.
- **F-214-T7-2 — FP-18 chạy TRÙNG 2 lần (lần đầu tiên trong lịch sử FP).** Hai run_id khác nhau (`2352037c…` + `8d491749…`), cả hai succeeded; lần 1: sched 11:41:54Z, started = sched, finished = sched + 2 s; lần 2: sched 11:41:55Z (+1 s), started = finished = 11:41:56Z. FP-14–17, FP-19, FP-20 đều chỉ 1 run. Khoảng giữa hai lần chỉ 0,403 s (gap nhỏ nhất cửa). Slot vẫn tính 1/1 (nội dung pulse đã chạy, không thiếu) — ghi nhận trùng lặp để theo dõi: nếu lặp lại thì scheduler đang dispatch trùng feed-pulse.
- **F-214-T7-3 — Reboot #151 giết sleep của T7 (SIGTERM ~12:27Z, sau ~27 phút sleep).** Lần thứ tư liên tiếp reboot giữa đợt giết sleep T7 (211: #147; 212: #148; 213: #150; 214: #151 — trừ #149 không giết vì T7-213 chưa ngủ lúc đó). T7 đọc lại toàn bộ sau reboot (run 224/225 + events + window + slots tới lúc đó), không mất cửa sổ; mọi số cuối đều từ dump mới sau reboot (12:28Z + 12:47Z + 13:24Z + 14:05Z). Điều phối xác minh độc lập 12:47Z khớp mọi số T7 (boot #151, POSTBOOT #151 md5 `22b7ec00`, số T2-214).
- **F-214-T7-4 — (m) #151 THÔ = 0: requeue muộn nhất từng ghi.** +54,273 s sau btime (trước đó muộn nhất: requeue #148 +47,999 s). Cả ba sự kiện đều ngoài [33; 49,8] (trên biên trên 4,473–4,788 s) — không phải sát biên, trượt rõ ràng. THÔ 0 đầu tiên kể từ #144, đứt chuỗi 6 THÔ 1 liên tiếp (#145–#150). Nguyên nhân muộn chưa xác định (requeue xảy ra 54 s sau boot — chậm hơn mọi boot trước 15–18 s); T2-215 FINAL #151 khi có reboot mới.
- **F-214-T7-5 — Nhịp HB → feed-pulse chạm ngưỡng lần thứ năm liên tiếp, biên hẹp nhất từ trước (0,166 s).** 210: dưới 0,172 s; 211: VƯỢT 3,050 s (lặng giả); 212: dưới 0,223 s; 213: dưới 1,619 s; 214: dưới 0,166 s. Nhịp này dao động quanh ngưỡng 1.580 s — nếu đợt 215 vượt (dù chỉ vài giây) thì T7-215 xem lại ngưỡng hay nhịp, không tự kết luận OUTAGE.
- **F-214-T7-6 — T56-214 ghi SAI chuỗi (q) đợt 214.** T56-214 LIMITS dòng 11 + 117: "T10-214 trước 209 → sau 210; parent-214 trước 211 → sau 212" — bỏ qua bước điều phối (đáng lẽ T10-214 trước 212 → sau 213; parent-214 trước 213 → sau 214). Điều phối đã đính chính 12:47Z; T7 dùng chuỗi đúng trong LIMITS này. Giao T56-215 đối chiếu chuỗi (q) với §14.2 + cập nhật điều phối trước khi ghi.
- **F-214-T7-7 — Envelope trần KHÔNG đủ kết luận FINAL #149 (lần đầu tiên).** THÔ #149 sát biên dưới nhất từ trước (+36,282 s, cách biên dưới 3,282 s) nên worst-case envelope (d+φ tới 3,51 s) đẩy requeue/dispatched xuống dưới 33 (tới 0,228 s). T2-214 phán FINAL = 1 trên hiệu chuẩn tươi đo trực tiếp trên #149 — T7 đối chiếu độc lập KHỚP TỪNG SỐ (envelope + fresh + n). Bài học: envelope là công cụ dự phòng khi không có hiệu chuẩn tươi; khi THÔ sát biên, chỉ hiệu chuẩn tươi mới kết luận được — các đợt sau cần đo drift/φ tươi trên boot đang sống trước khi nó chết (T2-213 đã làm cho #149; T2-214 đã làm cho #150).
- **Run 225 dispatch +0 s:** lần đầu đúng giờ tuyệt đối kể từ run 217 — scheduler hồi phục ngay sau khi run 224 SUCCEEDED. Chuỗi dispatch muộn 5 đợt (+53 → +358 → +499 → +943 → +952 s) ĐỨT. Nếu run 225 SUCCEEDED thì chuỗi SUCCEEDED lên 2; nếu TIMEOUT thì dispatch run 226 lại muộn theo mẫu tuần tự.
- **Ghi chú phương pháp:**
  - (a) Reboot #151 giết sleep của T7 lúc ~12:27Z — T7 đọc lại toàn bộ, không mất cửa sổ; mọi số cuối đều từ dump mới sau reboot (xem F-214-T7-3).
  - (b) Appendix bắt lỗi tính tay như mọi đợt (bài học F-211-T7-10(b), F-212-T7-10(b), F-213-T7-10(b)): max gap tính tay lần đầu 1.579,834 s — appendix khớp; gap reboot #151 765,077 s — appendix khớp; không có số tay nào lệch quá dung sai assert 0,01 s.
  - (c) Không dùng script đếm có sẵn trong /tmp hay hidden_files — appendix214.py viết mới hoàn toàn, tên file khác. Dữ liệu events/CA/slots nhúng từ kết quả truy vấn `muse.db` trực tiếp; mọi tổng đều có SQL anchor đối chiếu (n_ca=34, sum_cf=7602; n_runs=57, span=604800, n_fin=56, sum_cf_all=7862).
  - (d) T7 không sửa MEMORY.md / aggregate cũ / GAP. Không push. Không code giả/mock.
  - (e) T2-214 chờ T7 ~40 phút (12:00Z → 12:40Z) — T7 công bố LIMITS này ~14:08Z, trong hạn cứng; T2-214 §3.4 ghi rõ "T7-214 sẽ phán sau đó" và không tự suy đoán kết quả đối chiếu — đối chiếu nay đã có ở §5 trên đây (KHỚP TỪNG SỐ).

## §11. Đính chính sau khi đóng cờ

- (Trống — ghi thêm nếu có đính chính sau khi đóng cờ, vẫn trong hạn cứng 14:35:51Z.)
