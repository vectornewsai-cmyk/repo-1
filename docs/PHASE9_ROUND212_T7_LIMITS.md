# PHASE 9 — ROUND 212 — T7 SCHEDULER LIMITS

- **Luồng:** T7 (scheduler, nền) — verdict run 222/223 + CA #41/#42 + (m) #147/#148 + slot + lặng.
- **Đợt:** 212 — đợt thứ 22 theo hướng mới, Editing Core — preview/render parity.
- **Run đợt này:** run 223 (0e4c4886, sched 05:35:51Z 29/11) — RUNNING lúc đóng cờ.
- **Đóng cờ:** ~08:13Z 29/11/2026 (hạn cờ ~08:00Z, hạn cứng 08:35:51Z). T7 đóng sau hạn cờ ~13 phút vì chờ DR 08:00Z + dump cuối, vẫn trong hạn cứng.
- **Nguồn quyết duy nhất (theo đĩa lúc đo, kèm giờ):** aggregate-211 BẢN 47aacbae (118.084 B, md5 `47aacbae`, §14.2-211 parent viết thật — điều phối xác minh độc lập 06:15–06:35Z, xem §9) §14.1(r) + §14.2 (n)/(n1)/(f)/(q) + LIMITS T7-211 — cộng DB trực tiếp (`scheduler.job_runs`, `scheduler.events`). **NGUỒN GỐC ĐÃ NGÃ NGŨ (điều phối 06:24Z): chuỗi B là THẬT, chuỗi A là GIẢ; parent-211 = 203; tổng điền sẵn GIỮ 23; đợt sạch = 13 (thêm 211).** Không còn ngôn ngữ HOLD cho §14.2-211 (khác brief mở đợt — xem §9).
- **Phương pháp:** mọi số từ DB trực tiếp + kiểm trên đĩa (`md5sum`/`stat`/`date -d`/`journalctl`/`last`/`dmesg`); appendix `round212-t7/appendix212.py` → `appendix212.txt`: **71 assert, 0 FAIL**. Dữ liệu thô: appendix nhúng trực tiếp các giá trị truy vấn từ `muse.db` (events 12159–12200, danh sách CA 34 dòng, slots) + `round211-t7/events211.json` + `round211-t7/runs211.json` cho biên/đối chiếu; mọi tổng đều có SQL anchor đối chiếu độc lập (xem §10). KHÔNG dùng script /tmp của các đợt trước (qq*, p209z-*, rr210-*, t10-211-*, uu211-*) — appendix212.py viết mới hoàn toàn, tên file khác.
- **Dữ liệu thô:** `round212-t7/{appendix212.py, appendix212.txt, note-interim-0605Z.md}`.

## KẾT LUẬN LỚN NHẤT

1. **Run 222 (đợt 211) TIMEOUT** 05:51:34.693Z (eid 12169); claimed VIẾT LẠI +10.980 s (1795920250 → 1795931230) — **ĐỨT chuỗi 6 lần +10.800 liên tiếp** (F-212-T7-1); cf CUỐI 264 s, cf GỐC 11.244 s, cả hai ≥ 60 s → **đề xuất CA #42 TÍNH** (robust cả hai cách đọc, như #40/#41). Cơ chế +180 s thừa chưa rõ — parent/T10 ghi nhận.
2. **Run 221 ỔN ĐỊNH — CA #41 QUYẾT CUỐI (T7-212): TÍNH.** claimed 1795920109, finished 1795920249, cf 140 s / 10.940 s — khớp từng số với T7-211 + §14.2-211 (n1) của parent (họ 39 = 24S/10T/5F). **Hòa giải họ CA (F-212-T7-3):** DB xác minh dòng CA cửa sổ 211 đầy đủ (34 = 19S/10T/5F, sum 7.446) — T7-211 KHÔNG sót dòng nào; lệch 1 S nằm ở cách tính: parent cộng dồn (38 sau 210 + 1 TIMEOUT = 39, không trừ dòng cf-64 lăn-ra), công thức cửa-sổ đứng cho 38 (lăn-ra thì trừ — tiền lệ đợt 209). T7-212 lấy 39 của parent làm gốc theo chỉ đạo điều phối, ghi rõ lệch để parent xác nhận ở §14.2-212. **Họ 212: 40 = 24S/11T/5F nếu #42 TÍNH** (theo cách parent); đối chiếu công thức cửa-sổ: 38 = 22S/11T/5F.
3. **Run 223 (đợt 212, lượt này) RUNNING; dispatch muộn +943 s** (05:51:34.752Z — 0,059 s sau timeout run 222; scheduler tuần tự, mẫu F-209-T7-4). **Reboot #148 giữa đợt:** requeue +47,999 s → started viết lại +2.451 s, gen viết lại → `cron_boot_4068f4b1…`; **claimed KHÔNG viết lại** (giữ 1795931495 = started gốc +1, snapshot cho T7-213).
4. **Boot: #147 CHẾT 06:31:37Z; boot đo thực tế đợt 212 là #148 (3e3dcf3d, btime 06:31:37Z).** (m) #147 THÔ 1 (T7-211) — **T2-212 FINAL = 1 (DƯƠNG, robust MẠNH); n 66/76 → 68/78 nếu parent chấp nhận #145/#146/#147 đều = 1.** (m) #146 THÔ 1 — **T2-212 FINAL = 1 (DƯƠNG, robust MẠNH).** (m) #148 THÔ 1 (DƯƠNG, ứng viên; requeue +47,999 s — SÍT nhất từ trước, reattached cách biên trên 1,364 s) — FINAL thuộc T2-213.
5. **Cửa slot đợt 212 LÀNH HOÀN TOÀN:** HB 6/6 (6× −316/−316 — **0 lần −320**, sạch hơn đợt 211), DR 3/3 (=sched), FP 3/3 (=sched). **Đề xuất chuỗi lành 7 → 8** (parent đã chấp nhận 6 → 7 ở (n)-211).
6. **Max gap 1.579,777 s — nhịp HB → feed-pulse DƯỚI ngưỡng chỉ 0,223 s** (lần thứ ba liên tiếp nhịp này chạm ngưỡng: 210 dưới 0,172 s; 211 VƯỢT 3,050 s thành lặng giả; 212 dưới 0,223 s). **KHÔNG phải OUTAGE** (dưới ngưỡng; scheduler sống khỏe cả hai đầu; eid liên tục). **0 OUTAGE mới; S12 = OUTAGE #10 đứng; tổng lặng 29/11 UTC = 0 s.** Gap reboot #148: 1.010,789 s (chứa reboot, không phải lặng).
7. **Nguồn gốc đợt 211 ĐÃ NGÃ NGŨ (điều phối 06:24Z, xác minh độc lập):** §14.2-211 (47aacbae) là quyết thật của parent (chạy lại /tmp/uu211-count.py + /tmp/uu211-xcheck.sh khớp T10-211 từng số; sửa P2/P4 paths thật trên đĩa; bản nháp my142-211.md khớp §14.2 từng dòng; hai lượt parent song song, tiền lệ 180/181 — KHÔNG phải điền sẵn). **Chuỗi B là THẬT, chuỗi A là GIẢ; parent-211 = 203; tổng điền sẵn GIỮ 23; đợt sạch = 13 (thêm 211).** (q): T10-212 trước 202 → sau 203; parent-212 trước 204 → sau 205 (theo log điều phối).
8. **Host-side KHÔNG XÁC ĐỊNH** cho cả ba reboot trong phiên (#146→#147 lúc 04:26:27Z, #147→#148 lúc 06:31:37Z; #145→#146 theo T7-211): dmesg EPERM; journal + wtmp chỉ còn boot hiện tại; không syslog/kern.log (cùng kết luận T7-209 cho #143).
9. **W1:** yên #80: **1/2 hợp lệ** (attempt2 W1b median 47,0 ms HỢP LỆ; attempt3 W1c median 43,0 ms KHÔNG HỢP LỆ do B2). Attempt1 trên #147 bị reboot #148 giết sau 24 s (F-212-T4-1) — KHÔNG TÍNH lượt, KHÔNG TÍNH ngân sách. T7: 0 lần ghi file trong W1 (mọi lần ghi đều sau khi kiểm W1 vắng; 1 lần kiểm 06:31:37Z thấy W1a VỪA MỞ nên hoãn ghi đính chính tới 07:03Z khi W1 vắng).
10. **Reboot #148 giết sleep của T7** (SIGTERM ~06:32:34Z, sau ~27 phút — cùng mẫu T7-211 bị #147 giết sleep); T7 đọc lại toàn bộ, không mất cửa sổ; mọi số cuối đều từ dump mới sau reboot.

## §1. Run 222 (4bbe1671) — run đợt 211 — TIMEOUT → CA #42

- sched 1795919751 = 02:35:51Z; finished 1795931494 = 05:51:34Z; status `timeout`, `worker_execution_timed_out` true, attempt 1; gen `cron_boot_89824806…` (post-#147, không đổi sau timeout).
- Event timeout eid 12169 lúc 1795931494.693Z (05:51:34.693Z).
- **Claimed VIẾT LẠI:** snapshot T7-211 lúc đóng cờ (~05:15Z) = 1795920250; giá trị cuối = 1795931230 = 05:47:10Z. **Viết lại +10.980 s** — KHÔNG phải +10.800 s (lần đầu lệch khỏi mẫu sau 6 lần +10.800 liên tiếp: #36/#37/#38/#39/#40/#41). 1795931230 = dispatch gốc (1795920249.842) + 10.980,158 s; = claimed gốc + 10.980 s chính xác. Không có event nào tại thời điểm claimed mới 05:47:10Z (mẫu F-209-T7-1).
- **cf CUỐI** = finished − claimed cuối = 1795931494 − 1795931230 = **264 s**. **cf GỐC** = finished − claimed gốc = 1795931494 − 1795920250 = **11.244 s**. Cả hai ≥ 60 s → **CA #42 TÍNH, robust cả hai cách đọc** (tiền lệ #39/#40/#41). (n)-211 của parent tính cf từ claimed gốc (11.244 s) — cả hai cách đọc đều ≥ 60 s nên kết luận không đổi.
- Run 222 nằm trong danh sách CA (dòng cuối: sched 1795919751, cf 264, timeout).
- Run 222 là run đợt 211 nhưng kết thúc trong cửa sổ T7-212 (05:51:34Z), nên T7-212 theo dõi và đề xuất CA theo nhiệm vụ (r)-211. **Hệ quả:** lượt parent đóng đợt 211 (run 222, cron 09:35 +07) TIMEOUT trong lúc T10-211 đang chạy (1 luồng con chưa settle — theo result_summary run 222 trong DB). Aggregate-211 đã finalize 05:40:20Z (100.686 B, md5 0b7a072c) TRƯỚC timeout run 222 — văn bản result_summary ghi "T10 chưa finalize aggregate-211" là SAI THỜI (xem F-212-T7-2); đĩa là nguồn quyết.

## §2. Run 223 (0e4c4886) — run đợt 212 — RUNNING

- sched 1795930551 = 05:35:51Z; status `running`, finished NULL, attempt 1.
- **Dispatch muộn +943 s:** event dispatched eid 12170 lúc 1795931494.752Z = 05:51:34.752Z. Chỉ **0,059 s sau** event timeout run 222 (eid 12169 lúc .693Z) — scheduler xử lý tuần tự. Cùng mẫu F-209-T7-4, quy mô: +53 s (run 220) → +358 s (run 221) → +499 s (run 222) → **+943 s** (run 223). (F-212-T7-4.)
- claimed = **1795931495** = started gốc (1795931494) + 1; = sched + 944 s. Đây là **snapshot cho T7-213** (đối chiếu claimed run 223 ở đợt sau).
- **Requeue sau reboot #148:** requeue eid 12177 lúc 1795933944.999Z (06:32:24.999Z), dispatched eid 12178 lúc .178Z, reattached eid 12179 lúc .436Z. started viết lại 1795931494 → 1795933945 (**+2.451 s**); gen viết lại → `cron_boot_4068f4b1…`; **claimed KHÔNG viết lại** (giữ 1795931495) — cùng mẫu run 222 sau #147 (T7-211).
- Run 223 chưa kết thúc lúc T7-212 đóng cờ (~08:05Z) — kết quả cuối (succeeded/timeout/failed) do T7-213 xác định; nếu timeout, cf sẽ tính từ claimed 1795931495 (snapshot này) và cf gốc.

## §3. Runs 209–222 ỔN ĐỊNH

So với snapshot T7-211 (claimed/finished/cf/status), tất cả không đổi NGOẠI TRỪ run 222 (RUNNING → TIMEOUT, đúng như dự báo):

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

Run 222: xem §1 (chỉ claimed/finished đổi so với snapshot RUNNING của T7-211 — đúng như dự báo). **13/13 run còn lại ổn định, 0 lần viết lại nào khác.**

## §4. Họ CA — đếm lại từ DB + hòa giải họ 211 (F-212-T7-3)

- Cửa sổ 7 ngày: COUNT **57** run vcut, sớm nhất sched 1795325751, muộn nhất 1795930551 (run 223), **span đúng 604.800 s**. Purge lăn +10.800 s cả hai đầu (sớm nhất 1795314951 → 1795325751); sched bị lăn ra 1795314951 (ddb28fcb, cf 108, succeeded) — DB đã purge dòng này (xác minh: truy vấn sched ≥ 1795314951 trả 57 dòng từ 1795325751; bản ghi duy nhất còn của ddb28fcb là `round211-t7/runs211.json`).
- Danh sách CA (finished − claimed ≥ 60 s, trong cửa sổ): **34 dòng**, cf theo thứ tự: 110, 82, 109, 88, 86T, 163T, 110, 85, 94, 128, 202F, 146T, 158, 63, 103F, 106, 117, 359, 230T, 186, 119T, 70, 87, 169T, 103F, 121T, 2882F, 235T, 85, 169, 129F (#39, run 219), 304T (#40, run 220), 140T (#41, run 221), 264T (#42, run 222).
- Split DB: **18S / 11T / 5F** (tổng cf 7.602; min 63, max 2.882; tổng cf toàn cửa sổ 7.859 — cả hai khớp SQL anchor).
- So với T7-211: mất 1 dòng S (cf 108 lăn ra), thêm 1 dòng T (run 222, cf 264) — 32 dòng còn lại giống hệt (cf từng dòng khớp).
- **Hòa giải họ 211 (F-212-T7-3 — T7-212 đối chiếu lại DB theo chỉ đạo điều phối):** đếm lại từ `round211-t7/runs211.json`: cửa sổ 211 có **34 dòng CA = 19S/10T/5F, sum 7.446 — KHỚP TỪNG SỐ với T7-211; T7-211 KHÔNG sót dòng nào.** Lệch 1 S nằm ở cách tính, không phải ở dòng DB. Công thức đứng (T7-209/210/211): họ = dòng CA trong cửa sổ − run 216 (#37 KHÔNG TÍNH, theo (n)-206) + 5 hồ sơ CỐ ĐỊNH (đều S: run 134 / run 138 / e24b5870 / cf-123 sched 1795196151 / cf-66 sched 1795228551 — T7-209 §4 liệt kê đích danh). Theo công thức này họ 211 = 34 − 1 + 5 = **38 = 23S/10T/5F** (số T7-211). Parent §14.2-211 (n1) quyết họ 211 = **39 = 24S/10T/5F**, tính theo kiểu cộng dồn (38 sau 210 + 1 TIMEOUT — không trừ dòng cf-64, sched 1795304151, succeeded, lăn ra khỏi cửa sổ giữa 210 và 211). **Tiền lệ đợt 209 ủng hộ công thức cửa-sổ** (dòng cf-66 lăn-ra thì họ S GIẢM 25 → 24, hồ sơ GIỮ 5). Giả thuyết "hồ sơ tăng 5 → 6" (T7-212 ghi trong note-interim 06:30Z) đã được BÁC BỎ bằng chính bằng chứng T7-209 §4 — rút lại trong đính chính 07:03Z. **Verdict cuối T7-212: CA #41 TÍNH (parent đã phán ở (n1)-211; DB xác nhận); họ 211 = 39 = 24S/10T/5F được lấy làm gốc theo chỉ đạo điều phối + quyết thật của parent — nhưng lệch 1 S (dòng cf-64) được ghi rõ để parent xác nhận phương pháp ở §14.2-212** (cộng dồn hay trở lại công thức cửa-sổ).
- **Họ 212 — hai cách tính (parent phán ở §14.2-212):**
  - (i) Theo cách tính của parent (lấy họ 211 = 39 làm gốc, cộng dồn): **40 = 24S/11T/5F nếu #42 TÍNH; 39 = 24S/10T/5F nếu #42 KHÔNG tính.**
  - (ii) Theo công thức cửa-sổ đứng (34 dòng − #37 + 5 hồ sơ): **38 = 22S/11T/5F nếu #42 TÍNH; 37 = 22S/10T/5F nếu #42 KHÔNG tính.**
  - Lệch giữa hai cách ở đợt 212 là 2 S (cf-64 + cf-108 lăn-ra). Lệch tăng 1 S mỗi khi một dòng S lăn ra — parent cần chốt phương pháp ở §14.2-212.
- **Đề xuất T7-212: TÍNH #42 → họ CA 40 (24S/11T/5F) theo cách (i).** Lý do: timeout đã xác nhận bằng event eid 12169; cf ≥ 60 s cả hai cách đọc claimed (264 s / 11.244 s); claimed viết lại +10.980 s không làm mất tính CA (tiền lệ #39/#40/#41 — cả ba đều robust dù claimed viết lại).

## §5. Boot #147 / #148 + (m)

- **Boot #147 (98051e73, btime 04:26:27Z) CHẾT ~06:31:37Z, GIỮA đợt 212** — 0 cửa yên nào mở trên #147 đợt này mà còn nguyên (attempt1 W1a bị giết sau 24 s, xem §9). Boot đo thực tế đợt 212 là #148 (cùng mẫu đợt 211: #146 chết trước khi có cửa nào mở — nay #147 chết sau khi W1a mở 24 s).
- **(m) #147 — T7 THÔ 1, T2-212 FINAL = 1:** T7-211 đo requeue +44,550 s TRONG [33; 49,8] → THÔ 1 (DƯƠNG, ứng viên). T2-212 (LIMITS 14.792 B): **FINAL = 1 (DƯƠNG, robust MẠNH); n 66/76 → 68/78 nếu parent chấp nhận #145/#146/#147 đều = 1.** T7 ghi cả hai, không phán thay T2 — đối chiếu khớp (THÔ 1 = FINAL 1).
- **Boot #148 (3e3dcf3d, btime 1795933897 = 06:31:37Z):** gap từ #147 = **7.510 s** (2h05m10s). T01-212 survey #147 (12 nguồn tươi, đề xuất XÁC NHẬN — parent quyết (e)-212); T01-213 survey #148. **(m) #148 THÔ 1 (DƯƠNG, ứng viên):** requeue eid 12177 ở +47,999 s sau btime; dispatched +48,178 s; reattached +48,436 s — **cả ba TRONG [33; 49,8]**. Biên: +14,999 s trên trần dưới, −1,364 s dưới trần trên (reattached) — **SÍT NHẤT từ trước** (#145 +47,163; #146 +47,423; #147 +44,550). **FINAL thuộc T2-213.** Cửa [33; 49,8] KHÔNG nới (T2-211: đo lại sau #147–#149).
- **(m) #146 — T2-212 FINAL = 1 (DƯƠNG, robust MẠNH)** (THÔ +47,423 s của T7-211 khớp). **(m) #56: GIỮ 222, CONDITIONAL** (T2-212 — không còn spare đã xác minh; cần ứng viên mới từ schema).
- **Host-side:** KHÔNG XÁC ĐỊNH cho cả ba reboot (#145→#146 lúc 02:28:57Z, #146→#147 lúc 04:26:27Z, #147→#148 lúc 06:31:37Z) — dmesg đọc kernel buffer EPERM (kiểm lại 07:02Z); journal + wtmp chỉ còn boot hiện tại (first entry 06:31:50Z trên #148); không syslog/kern.log. (T5-212/T56-212 cũng ghi journal-only-current-boot.) Quan sát thêm (không phải bằng chứng): các reboot gần đây cách nhau ~2h đều đặn (#143→#144: 7.346 s; #144→#145: 7.172 s; #145→#146: 7.405 s; #146→#147: 7.050 s; #147→#148: 7.510 s) — phù hợp reboot host theo lịch, nhưng không chứng minh được từ trong VM.

## §6. Cửa slot đợt 212

Cửa sổ đếm T7-212: sau khi T7-211 đóng (~05:20Z) tới khi T7-212 đóng (~08:05Z). Đối chiếu: HB 04:50:50Z −316/−316, DR 05:00Z =sched (đều khớp T7-211).

**Heartbeat (HB) — 6/6:**
| sched | started−sched | finished−sched |
|---|---|---|
| 05:20:50Z | −316 | −316 |
| 05:50:50Z | −316 | −316 |
| 06:20:50Z | −316 | −316 |
| 06:50:50Z | −316 | −316 |
| 07:20:50Z | −316 | −316 |
| 07:50:50Z | −316 | −316 |

- 6× −316/−316 (mẫu đứng), **0× −320** — lần đầu tiên kể từ đợt 209 không có lần −320 nào trong cửa (đợt 210: 1×; đợt 211: 1×). 0 thiếu, 0 muộn. Lũy kế: HB thiếu GIỮ 65, tổng 729 + 6 = **735**.

**Deterministic-doctor (DR) — 3/3:** 06:00Z, 07:00Z, 08:00Z — cả ba started = sched chính xác; finished = sched (job_runs làm tròn giây; event 06:00Z .547 s — lớp dưới 1 s, KHÔNG tính muộn/thiếu theo tiền lệ F-206-T7-4). Lũy kế: DR thiếu GIỮ 66, tổng 435 + 3 = **438**.

**Feed-pulse (FP) — 3/3:** FP-12 05:41:54Z, FP-13 06:41:54Z, FP-14 07:41:54Z — started = finished = sched.

**Đề xuất: chuỗi slot lành 7 → 8** (HB 6/6 + DR 3/3 + FP 3/3, 0 lần −320 — sạch hơn đợt 211; parent đã chấp nhận 6 → 7 ở (n)-211).

## §7. Lặng / gaps

- Events eid **12113–12200 liên tục, 88/88, 0 thiếu** (46 event T7-211 + 42 event đợt này). Nhóm theo luật appendix209 (nhóm mới tại `reconciled`, kết tại `succeeded`): **32 nhóm / 31 gap** toàn luồng; **15 gap trong cửa T7-212** (kể cả gap biên 12158 → 12159).
- Các gap trong cửa (giây): 933,752 (biên); 1.216,848; 362,989; 219,792; 360,549; 505,349; 933,538; **1.010,789** (reboot #148: HB 06:15:34.209Z → requeue 06:32:24.999Z — chứa reboot, KHÔNG phải lặng); 568,635; 219,375; 865,905; 933,750; **1.579,777 (MAX)**; 219,743; 865,930.
- **Max gap 1.579,777 s** = HB succeeded 07:20:50.251Z → reconciled 07:41:54.028Z (nhóm FP-14) — mẫu HB → feed-pulse. **DƯỚI ngưỡng 1.580 s chỉ 0,223 s** — lần thứ ba liên tiếp nhịp này chạm ngưỡng (210: 1.579,828 s, dưới 0,172 s; 211: 1.583,050 s, VƯỢT 3,050 s thành lặng giả; 212: 1.579,777 s, dưới 0,223 s). **KHÔNG phải OUTAGE, KHÔNG cộng vào tổng lặng:** dưới ngưỡng; scheduler sống khỏe cả hai đầu (HB chạy đúng giờ ở đầu khoảng, FP-14 chạy đúng giờ ở cuối); không reboot nào trong khoảng; eid liên tục. Theo tiền lệ đợt 206 + (r)-207, nhịp này nay dao động quanh ngưỡng — T7-213 tiếp tục theo dõi; nếu vượt xa hơn (vài chục giây) thì xem lại ngưỡng hay nhịp.
- **0 gap vượt ngưỡng; 0 lặng thật.** Tổng lặng 29/11 UTC tới lúc đóng cờ = **0 s** (chỉ S12 thuộc 28/11 UTC).
- Gap 1.216,848 s (HB 05:20:50 → reconciled run-223 05:35:51Z) dưới ngưỡng — reconciled theo lịch sched run mới, cùng mẫu các đợt trước.
- Gap reboot #148 1.010,789 s (cùng tiền lệ gap reboot 697 s của T7-211, 648 s của T7-210) — không phải lặng.

## §8. OUTAGE

- **0 OUTAGE mới.** S12 = OUTAGE #10 đứng (tổng lặng 28/11 UTC GIỮ 7.783,786 s).
- Max gap 1.579,777 s KHÔNG tạo OUTAGE mới (xem §7 — dưới ngưỡng).

## §9. Chuỗi + nguồn gốc + W1 + đối chiếu chéo

**Chuỗi:**
- SUCCEEDED: **GIỮ 0** (run 220 TIMEOUT + run 221 TIMEOUT + run 222 TIMEOUT giữ 0; run SUCCEEDED gần nhất: run 218).
- Slot lành: đề xuất **7 → 8** (HB 6/6 + DR 3/3 + FP 3/3, 0 lần −320 — xem §6).
- (q) neo cho T10-212 (theo §14.2-211 đã ngã ngũ + log điều phối): **parent-211 = 203; T10-212 trước 202 → sau 203; parent-212 trước 204 → sau 205.** Chuỗi đếm (không tranh cãi): đợt 211 = 13/22/22/20; lũy kế 111–211 = 1.041/2.181/1.821/1.624; chờ push 204–211 = 104/253/230/217 (T10-211 đếm độc lập 2 phương pháp; parent đếm lại bằng /tmp/uu211-count.py + /tmp/uu211-xcheck.sh khớp từng số — lần thứ 203 liên tiếp).
- Chờ push 204–211 = 104/253/230/217 (theo (q)-211; T10-212 đếm lại).

**Nguồn gốc — ĐÃ NGÃ NGŨ (điều phối 06:24Z; T7 xác minh độc lập trên đĩa 06:25–06:28Z):**
- Aggregate-211 bản mới: **118.084 B, md5 47aacbae, mtime 06:07:53Z** — §14.2-211 ĐÃ ĐIỀN "(parent viết trực tiếp, lượt handoff 12:51 +07 29/11/2026, run 222 TIMEOUT)". Log xác minh: `hidden_files/round212-verify211/uu211-runs-by-coordinator.log` (điều phối chạy lại hai script đếm — khớp T10-211 từng số; sửa P2/P4 paths thật trên đĩa — NUL-delimited đúng, od xác minh; bản nháp my142-211.md khớp §14.2 từng dòng; dòng thời gian một lượt 12:51→13:12 +07 liền mạch; T5-212 báo 4 mâu thuẫn — điều phối đánh giá lại: 3 đọc nhầm + 1 lỗi nhãn giờ đã đính chính trong nhật ký ngày 13:12 +07).
- **Kết luận điều phối: §14.2-211 ĐƯỢC CHẤP NHẬN làm quyết parent cho đợt 212 — trường hợp hai lượt parent song song (tiền lệ 180/181), KHÔNG phải điền sẵn.** Phán xử cuối cùng vẫn thuộc main agent ở lượt sau; T10-212 ghi đầy đủ cả hai phía vào §12.
- **Chuỗi B là THẬT, chuỗi A là GIẢ:** 209 = ĐIỀN SẴN #23; tổng điền sẵn = 23; đợt sạch = 12 trước 211; **§14.2-211 SẠCH — lần sạch thứ mười ba; tổng điền sẵn GIỮ 23.** Md5 THẬT: 204 9e93a3cc, 205 ba445baa, 206 0143f907, 207 c64b5af8, 208 9fb86d0e, 209 83d41aeb, 210 2da4739f. "Sóng 8" 03:07:32Z thực ra là parent KHÔI PHỤC lần thứ 7 (về bản thật), KHÔNG phải sóng viết lại. "Khôi phục" 03:04Z của điều phối đợt 211 là khôi phục SAI (về bản giả, theo "thủ tục p209z-restore.py" — script GIẢ). GAP §137 trích §14.2-209 BẢN GIẢ + (q)=190 sai — T01-212 sửa §136/§137 khi viết §138.
- Hệ quả cho đợt 212 (theo log điều phối): (o2) P3-212 TRIỂN KHAI J; (k) T8-212 chạy thí nghiệm GST (ĐÃ CHẠY — xem đối chiếu T8); T01b viết GAP §138/§139 + sửa §136/§137 theo chuỗi B; T10-212 dùng 47aacbae làm nguồn.
- Đĩa lúc T7 đóng (~08:05Z): 211 = 47aacbae (không đổi từ 06:07:53Z); GAP 33e3b0cb (không đổi — T01-212 chỉ NHÁP §138/§139, KHÔNG sửa file GAP đợt này).

**Cửa yên W1 (T4-212, trên boot #148 — trừ attempt1 chết trên #147):**
- W1a (attempt1-98051e73): MỞ 06:31:13Z → **bị reboot #148 giết 06:31:37Z (24 s sau khi mở)** — attempt KHÔNG TÍNH lượt, KHÔNG TÍNH ngân sách (F-212-T4-1); marker W1-ACTIVE sót lại (mtime 06:31:12Z) đã được dọn khi T4 respawn.
- W1a (attempt1-3e3dcf3d): MỞ 06:39:13Z → ĐÓNG NGOÀI 06:43:28Z. W1b (attempt2): MỞ 06:43:43Z → ĐÓNG NGOÀI 06:47:18Z. W1c (attempt3): MỞ 06:53:14Z → ĐÓNG NGOÀI 06:56:39Z. Cả ba trên boot #148; ngân sách attempt 3/3 đã dùng hết.
- **T4 verdict:** yên #80: **1/2 hợp lệ** — attempt2 (W1b) tickCost median 47,0 ms (n=609) HỢP LỆ (LOP B ĐẠT 5/5); attempt3 (W1c) median 43,0 ms (n=606) KHÔNG HỢP LỆ (LOP B VI PHẠM B2: load1 max 4,31 > 4). Chuỗi 0 lượt hợp lệ KHÔNG quay lại (#79 0/2 → #80 1/2).
- **Overlap trong W1 (theo LIMITS T4-212 + windows.md):** T7 kiểm W1-ACTIVE cả hai đường trước mọi lần ghi — 1 lần kiểm 06:31:37Z thấy W1a VỪA MỞ (marker tồn tại) nên HOÃN ghi đính chính note-interim tới 07:03Z khi W1 vắng. **T7: 0 lần ghi file trong W1.** Các luồng khác: theo T4-212 (T7 không đo thay T4; T10/parent đối chiếu LIMITS T4).
- **T10/T9: chưa đóng lúc T7 đóng cờ** (T9 daemon + T10 closing đang chạy; T7-212 giao note-interim cho T10 từ 06:05Z, cập nhật 06:30Z + 07:03Z).

**Đối chiếu chéo đợt 212 (lúc T7 đóng ~08:05Z):**
- .done 11/14: p1, p2, p3, p4, t01, t01b, t2, t4, t5, t56, t8. Còn chạy: t7 (mình), t9, t10.
- T01-212: boot #147 XÁC NHẬN (đề xuất, 12 nguồn tươi, survey 05:58–06:01Z); GAP §138/§139 CHỈ NHÁP (HOLD — viết trước khi nguồn gốc ngã ngũ 06:24Z); LIMITS 26.772 B.
- T01b-212: paths GAP đã stage (`phase9-round212-t01b-gap.txt`).
- T2-212: (m) #146 FINAL = 1; (m) #147 FINAL = 1 (cả hai robust MẠNH); n 68/78 (điều kiện parent chấp nhận #145/#146/#147); (m) #56 GIỮ 222 CONDITIONAL; LIMITS 14.792 B.
- T4-212: yên #80 1/2 hợp lệ (xem trên); LIMITS 23.917 B.
- T5-212: LIMITS 32.735 B (đã đóng — chi tiết theo LIMITS T5).
- T56-212: LIMITS 37.354 B (đã đóng — chi tiết theo LIMITS T56).
- T8-212: harness **6/6 TRÊN MỘT BOOT #148** (07:12:44–07:28:17Z); O8 3/3, S1 PASS ×3; **thí nghiệm GST biến-đơn CHẠY XONG — giả thuyết ĐƯỢC XÁC NHẬN** (nhánh B GST vắng: S1 FAIL 07:32:23Z + `Target crashed`; nợ 3 đợt 209/210/211 ĐÃ TRẢ); chuỗi 6/6 đề xuất 5 → 6; **T8 ĐỀ XUẤT FULL PASS cho đợt 212 (chuỗi 0 → 1, lần đầu kể từ 195 — theo cách đếm 211: harness 6/6 + yên #80 1/2 hợp lệ + O8 3/3; caveat: định nghĩa 5 chân 195 còn chân live-check #31 chờ T9-212; parent/T10 phán cuối)** — chân scheduler của T7 (HB 6/6 + DR 3/3 + FP 3/3, 0 OUTAGE, 0 lặng) LÀNH, nhất quán với đề xuất; GATE-FOUND mới poll=39 phiên 2 lúc 07:11:58Z (t4=OK, postboot #148 06:35:48Z, no-lock); **T8 tự báo F-212-T8-5: 3 lần ghi trong lúc W1-ACTIVE STALE sau reboot (cửa đã chết) — parent phán**; LIMITS 37.692 B.
- T9-212/T10-212: chưa đóng lúc T7 đóng cờ.

## §10. F mới + ghi chú phương pháp

- **F-212-T7-1 — run 222 claimed viết lại +10.980 s (ĐỨT chuỗi 6 lần +10.800):** claimed cuối = claimed gốc + 10.980 s chính xác (1795920250 → 1795931230); = dispatch gốc + 10.980,158 s. Không phải +10.800 s (lần đầu lệch khỏi mẫu sau #36/#37/#38/#39/#40/#41). Cơ chế +180 s thừa chưa xác định (0 event tại 05:47:10Z; delivery outbox/terminal signal không khớp giờ — cùng mẫu F-209-T7-1). CA vẫn robust cả hai cách đọc — viết lại không đổi phân loại.
- **F-212-T7-2 — result_summary run 222 SAI THỜI về aggregate-211:** summary trong DB ghi "T10 chưa finalize aggregate-211" — nhưng aggregate đã finalize 05:40:20Z (100.686 B, md5 0b7a072c), TRƯỚC timeout run 222 05:51:34Z. Văn bản summary có vẻ viết từ trạng thái lúc hạn cứng 05:35:51Z; đĩa là nguồn quyết, không phải summary. T10-212 ghi nhận.
- **F-212-T7-3 — Hòa giải họ CA 211 (xem §4):** T7-211 đúng về dòng DB (34 = 19S/10T/5F, sum 7.446 — đếm lại khớp), sai ở cách tính họ (dùng "5 hồ sơ" như số cố định — đúng; nhưng parent cộng dồn 38 + 1T = 39 mà không trừ dòng cf-64 lăn-ra). Lệch đúng 1 S. Giả thuyết "hồ sơ tăng 5 → 6" của T7-212 (note-interim 06:30Z) đã bị bác bỏ bằng T7-209 §4 và rút lại 07:03Z. Bài học đứng: họ CA phải đếm lại từ DB mỗi đợt (dòng + lăn-ra + hồ sơ), không cộng dồn từ họ đợt trước; khi parent cộng dồn thì ghi rõ lệch để parent chốt phương pháp.
- **F-212-T7-4 — run 223 dispatch muộn +943 s:** tuần tự 0,059 s sau timeout run 222; quy mô tăng dần +53 → +358 → +499 → **+943 s** qua 4 đợt. Scheduler tuần tự là mẫu đứng, không phải lỗi một lần — nhưng độ trễ dispatch nay gần 16 phút (bằng 1/11 thời gian chạy của run).
- **F-212-T7-5 — nhịp HB → feed-pulse chạm ngưỡng lần thứ ba liên tiếp:** 210 dưới 0,172 s; 211 VƯỢT 3,050 s (lặng giả); 212 dưới 0,223 s. Nhịp này nay dao động quanh ngưỡng 1.580 s — T7-213 tiếp tục theo dõi; nếu vượt xa hơn (vài chục giây) thì xem lại ngưỡng hay nhịp. (F-211-T7-5 đã cảnh báo "biên đã hết" — nay thành hiện thực cả hai chiều.)
- **F-212-T7-6 — reboot #148 giết W1a sau 24 s + giết sleep T7:** attempt1-#147 chết ở pass 12/20 (theo T4-212) — KHÔNG TÍNH lượt/ngân sách; sleep T7 SIGTERM ~06:32:34Z sau ~27 phút. T4 respawn nhanh (3 attempt trên #148 xong trước 06:57Z). Reboot giữa W1 nay xảy ra 2 đợt liên tiếp (#147 giết poller T4-211 trước attempt3; #148 giết attempt1 T4-212 giữa chừng) — T4-213 cân nhắc dự phòng attempt khi reboot giữa cửa.
- **F-212-T7-7 — (m) #148 SÍT nhất từ trước:** reattached +48,436 s, cách biên trên 1,364 s. Ba lần THÔ 1 liên tiếp (#146 +47,423; #147 +44,550; #148 +47,999) — cửa [33; 49,8] vẫn đứng nhưng biên trên đang chịu áp lực (2/3 lần gần nhất trên +47 s). T2-213 FINAL #148 (drift/φ tươi trên #148) + đo lại cửa sau #147–#149 theo (f)-211.
- **Run 224 (đợt 213):** sched dự kiến **1795941351 = 08:35:51Z** (run 223 sched + 10.800 — T7-213 xác định theo đĩa: dispatch có muộn không (tuần tự sau run 223), claimed run 223 có viết lại không (snapshot: 1795931495).
- **Ghi chú phương pháp:**
  - (a) Sleep của T7 bị reboot #148 SIGTERM sau ~27 phút — T7 đọc lại toàn bộ, không mất cửa sổ; mọi số cuối đều từ dump mới sau reboot. (T7-211 cũng bị #147 SIGTERM sleep — cùng mẫu.)
  - (b) 2 lỗi assert trong appendix lần chạy đầu (số học tay: started run 223 viết lại +2.451 s, không phải +4.451 s; check mẫu gap HB→FP nhầm trường) — đều là lỗi code assert / số tay, không phải lỗi số liệu; đã sửa assert, chạy lại: 71 assert, 0 FAIL. Bài học đứng: appendix bắt lỗi tính tay và lỗi assert, không tin số viết tay (cùng bài học F-211-T7-10(b)).
  - (c) Max gap in ra 1.579,777 s (T7 tính tay 1.579,777 — khớp); gap reboot #148 in ra 1.010,789 s. Các gap lẻ 0,001 s lấy theo appendix, không làm tròn tay.
  - (d) Không dùng script đếm có sẵn trong /tmp hay hidden_files (`/tmp/uu211-*.py/sh` của điều phối chỉ dùng để đối chiếu nguồn gốc, không dùng làm nguồn quyết (q)/nguồn gốc) — appendix212.py viết mới hoàn toàn, tên file khác. Dữ liệu events/CA/slots nhúng từ kết quả truy vấn `muse.db` trực tiếp; mọi tổng đều có SQL anchor đối chiếu (n_ca=34, sum_cf=7602; n_runs=57, span=604800, n_fin=56, sum_cf_all=7859).
  - (e) T7 không sửa MEMORY.md / aggregate cũ / GAP. Không push. Không code giả/mock.
