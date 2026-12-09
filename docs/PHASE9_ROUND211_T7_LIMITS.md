# PHASE 9 — ROUND 211 — T7 SCHEDULER LIMITS

- **Luồng:** T7 (scheduler, nền) — verdict run 221/222 + CA + (m) #145/#146/#147 + slot + lặng.
- **Đợt:** 211 — đợt thứ 21 theo hướng mới, Editing Core — preview/render parity.
- **Run đợt này:** run 222 (4bbe1671, sched 02:35:51Z 29/11) — RUNNING lúc đóng cờ.
- **Đóng cờ:** ~05:18Z 29/11/2026 (hạn cờ ~05:00Z, hạn cứng 05:35:51Z). T7 đóng sau hạn cờ ~18 phút vì chờ DR 05:00Z + dump cuối, vẫn trong hạn cứng.
- **Nguồn quyết duy nhất (theo đĩa lúc đo, kèm giờ):** aggregate-210 BẢN ĐÃ ĐỌC ~02:52Z (53.294 B, md5 `bba8d36a`, 210 dòng, §14.2 TRỐNG lúc đó) §14.1(r) + §13 + LIMITS T7-210 — cộng DB trực tiếp (`scheduler.job_runs`, `scheduler.events`). **HOLD (điều phối 03:24Z):** aggregate-210 trên đĩa lúc đóng cờ là bản viết lại 03:10:18Z (68.042 B, md5 `2da4739f`, §14.2 ĐÃ ĐIỀN + §12 viết lại) — nguồn gốc CHƯA NGÃ NGŨ, T7 KHÔNG dùng làm nguồn quyết, KHÔNG chọn phe, KHÔNG "khôi phục" (xem §9). Mọi trích md5/(q) dưới đây đều ghi rõ "theo đĩa lúc đo (kèm giờ)".
- **Phương pháp:** mọi số từ DB trực tiếp + kiểm trên đĩa (`md5sum`/`stat`/`date -d`/`journalctl`/`last`); appendix `round211-t7/appendix211.py` → `appendix211.txt`: **82 assert, 0 FAIL**.
- **Dữ liệu thô:** `round211-t7/{runs211,events211,slots211,ca211}.json`.

## KẾT LUẬN LỚN NHẤT

1. **Run 221 (đợt 210) TIMEOUT** 02:44:09.800Z; claimed VIẾT LẠI +10.800 s (1795909309 → 1795920109) — lần thứ 6 liên tiếp claimed bị viết lại; cf CUỐI 140 s, cf GỐC 10.940 s, cả hai ≥ 60 s → **đề xuất CA #41 TÍNH** (robust cả hai cách đọc, như #39/#40). Họ CA: 34 dòng DB (19S/10T/5F) → **đếm được 38 = 23S/10T/5F** nếu #41 tính; 37 = 23S/9T/5F nếu không.
2. **Run 222 (đợt 211, lượt này) RUNNING; dispatch muộn +498,842 s** (02:44:09.842Z — 0,041 s sau event timeout run 221; scheduler tuần tự, mẫu F-209-T7-4, quy mô lớn nhất từ trước: +53 s → +358 s → **+499 s**). Requeue sau reboot #147: started viết lại → 1795926431, gen → `cron_boot_89824806…`; **claimed KHÔNG viết lại** (giữ 1795920250 = started gốc +1, snapshot cho T7-212).
3. **Boot: #145 CHẾT trước khi đợt mở; boot đo thực tế là #146; reboot #147 giữa đợt 04:26:27Z.** (m) #145 THÔ 1 (T7-210, +47,163 s) — **T2-211 FINAL = 1 (DƯƠNG, robust MẠNH); n 65/75 → 66/76.** (m) #146 THÔ 1 (DƯƠNG, ứng viên; requeue +47,423 s) — FINAL thuộc T2-212. (m) #147 THÔ 1 (DƯƠNG, ứng viên; requeue +44,550 s) — FINAL thuộc T2-212. Hai lần THÔ 1 liên tiếp sau chuỗi 5 lần vượt trần (#140–#144).
4. **Cửa slot đợt 211 LÀNH:** HB 6/6 (5× −316/−316 + 1× −320/−320 tại 03:20:50Z — lần −320 thứ hai sau đợt 210), DR 3/3 (=sched, trừ DR 03:00Z finished +1 s — lớp +1 s, không tính muộn), FP 3/3. **Đề xuất chuỗi lành 6 → 7** (caveat HB −320 cho parent phán).
5. **LẶNG GIẢ 1.583,050 s — nhịp HB → feed-pulse vượt ngưỡng lần thứ hai** (sau đợt 206: 1.580,017 s): HB succeeded 03:15:30.988Z → FP-10 reconciled 03:41:54.038Z, vượt ngưỡng 1.580 s đúng 3,050 s. Theo tiền lệ đợt 206 + (r)-207 ("mọi gap vượt ngưỡng cùng mẫu đều là lặng giả"): **KHÔNG phải OUTAGE, KHÔNG cộng vào tổng lặng.** 0 OUTAGE mới; S12 = OUTAGE #10 đứng; tổng lặng 29/11 UTC = **0 s**.
6. **Chiến tranh nguồn gốc tiếp tục TRONG phiên này (sóng 7 + sóng 8):** 02:46:43Z 206–209 bị lật về bản giả (khôi phục 03:04:45Z, T4-211 + T7 xác minh độc lập); 03:07:32Z 206–209 lại bị lật; 03:10:18Z aggregate-210 bị viết lại (68.042 B, `2da4739f`, §14.2 đã điền + §12 đảo ngược, mạo nhận parent). Đĩa ổn định từ 03:10:18Z (kiểm 05:08:50Z khớp HOLD). GAP §137 VẪN THẬT (`33e3b0cb`, không đổi); GAP §138 CHƯA VIẾT — T01-211 hoãn theo HOLD. (q) có HAI ứng viên: **192 (chuỗi A, theo T10-210) / 199 (chuỗi B, theo §14.2 mới)** — T10-211 hòa giải.
7. **§14.2-210 TRỐNG lúc T7 đọc (~02:52Z); run 221 — lượt parent đóng đợt 210 (cron 06:35) — TIMEOUT 02:44:09Z.** Parent chưa viết §14.2-210 tính tới lúc T7 kiểm 02:58Z. Bản §14.2-210 trên đĩa hiện tại (viết 03:10:18Z) nguồn gốc chưa ngã ngũ — không dùng làm nguồn quyết.
8. **Host-side KHÔNG XÁC ĐỊNH** cho cả hai reboot trong phiên (#145→#146 lúc 02:28:57Z và #146→#147 lúc 04:26:27Z): dmesg EPERM; journal + wtmp chỉ còn boot hiện tại; không syslog/kern.log (cùng kết luận T7-209 cho #143).
9. **W1:** yên #79: **0/2 hợp lệ** (att1 88,0 ms / att2 79,0 ms, cả hai LOP B vi phạm — chuỗi 0 lượt hợp lệ bắt đầu lại từ #79). Chồng lấn: P3 longA log trong W1a (tiền lệ (p2)-209: không tính vi phạm); T2 LIMITS: T4 §7 liệt trong W1a nhưng mtime hiện tại 03:42:50Z nằm NGOÀI W1a — mâu thuẫn cần T10/parent hòa giải (xem §9). W1b: chỉ file của chính T4. T7: 0 lần ghi file trong W1.
10. **Reboot #147 (04:26:27Z) giết poller T4 + watcher T4 + sleep của T7** (SIGTERM ~04:27:15Z) — trái với F-211-T4-6 ghi "không reboot (boot vẫn 4e23a392)": bằng chứng đĩa (btime/journal/requeue run 222) chứng minh #147 (xem F-211-T7-7).

## §1. Run 221 (a0227141) — run đợt 210 — TIMEOUT → CA #41

- sched 1795908951 = 23:35:51Z; started 1795919384 (giá trị sau requeue #146 — xem §5); finished 1795920249 = 02:44:09Z; status `timeout`, `worker_execution_timed_out` true, attempt 1; gen `cron_boot_62ee3891…` (post-#146).
- Event timeout eid 12124 lúc 1795920249.800Z (02:44:09.800Z).
- **Claimed VIẾT LẠI:** snapshot T7-210 lúc đóng cờ (~02:13Z) = 1795909309; giá trị cuối = 1795920109 = 02:41:49Z (kiểm `date -d @1795920109`). **Viết lại +10.800 s** — lần thứ 6 liên tiếp (sau #36/#37/#38/#39/#40). claimed cuối = claimed gốc + 10.800 s chính xác = ngưỡng timeout 3 h tính từ lúc dispatch gốc.
- **cf CUỐI** = finished − claimed cuối = 1795920249 − 1795920109 = **140 s**. **cf GỐC** = finished − claimed gốc = 1795920249 − 1795909309 = **10.940 s**. Cả hai ≥ 60 s → **CA #41 TÍNH, robust cả hai cách đọc** (tiền lệ #39/#40). Không có event nào tại thời điểm claimed mới 02:41:49Z (mẫu F-209-T7-1).
- Run 221 nằm trong danh sách CA (dòng cuối: sched 1795908951, cf 140, timeout).
- Run 221 là run đợt 210 nhưng kết thúc trong cửa sổ T7-211 (02:44:09Z), nên T7-211 theo dõi và đề xuất CA theo nhiệm vụ (r)-210. **Hệ quả:** lượt parent đóng đợt 210 (run 221, cron 06:35 +07) TIMEOUT trong lúc parent chưa viết §14.2-210 (file 210 dòng, mtime 02:33:30Z, §14.2 trống lúc T7 kiểm 02:52Z–02:58Z).

## §2. Run 222 (4bbe1671) — run đợt 211 — RUNNING

- sched 1795919751 = 02:35:51Z; status `running`, finished NULL, attempt 1.
- **Dispatch muộn +498,842 s:** event dispatched eid 12125 lúc 1795920249.842Z = 02:44:09.842Z. Chỉ **0,041 s sau** event timeout run 221 (eid 12124 lúc .800Z) — scheduler xử lý tuần tự. Cùng mẫu F-209-T7-4 nhưng lớn nhất từ trước: +53 s (run 220) → +358 s (run 221) → **+499 s** (run 222). (F-211-T7-4.)
- claimed = **1795920250** = started gốc (1795920249) + 1; = sched + 499 s. Đây là **snapshot cho T7-212** (đối chiếu claimed run 222 ở đợt sau).
- **Requeue sau reboot #147:** requeue eid 12147 lúc 1795926431.550Z (04:27:11.550Z), dispatched eid 12148 lúc .644Z, reattached eid 12149 lúc .710Z. started viết lại 1795920249 → 1795926431 (**+6.182 s**); gen viết lại → `cron_boot_89824806…`; **claimed KHÔNG viết lại** (giữ 1795920250).
- Run 222 chưa kết thúc lúc T7-211 đóng cờ (~05:15Z) — kết quả cuối (succeeded/timeout/failed) do T7-212 xác định; nếu timeout, cf sẽ tính từ claimed 1795920250.

## §3. Runs 209–221 ỔN ĐỊNH

So với snapshot T7-210 (claimed/finished/cf/status), tất cả không đổi:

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

Run 221: xem §1 (chỉ claimed/finished đổi so với snapshot RUNNING của T7-210 — đúng như dự báo). **12/12 run ổn định, 0 lần viết lại nào khác.**

## §4. Họ CA — đếm lại từ DB

- Cửa sổ 7 ngày: COUNT **57** run vcut, sớm nhất sched 1795314951, muộn nhất 1795919751 (run 222), **span đúng 604.800 s**. Purge lăn +10.800 s cả hai đầu (sớm nhất 1795304151 → 1795314951); sched bị lăn ra 1795304151 (cf 64, succeeded) KHÔNG phải dòng CA.
- Danh sách CA (finished − claimed ≥ 60 s, trong cửa sổ): **34 dòng**, cf theo thứ tự: 108, 110, 82, 109, 88, 86T, 163T, 110, 85, 94, 128, 202F, 146T, 158, 63, 103F, 106, 117, 359, 230T, 186, 119T, 70, 87, 169T, 103F, 121T, 2882F, 235T, 85, 169, 129F (#39, run 219), 304T (#40, run 220), 140T (#41, run 221).
- Split DB: **19S / 10T / 5F** (tổng cf 7.446; min 63, max 2.882; tổng cf toàn cửa sổ 7.703 — cả hai khớp SQL anchor).
- So với T7-210: mất 1 dòng S (cf 64 lăn ra), thêm 1 dòng T (run 221, cf 140) — 32 dòng còn lại giống hệt (cf từng dòng khớp).
- Công thức đếm theo quyết parent: 34 dòng DB − run 216 (#37 KHÔNG TÍNH, theo (n)-206) + 5 hồ sơ (đều S) = **38 = 23S/10T/5F** nếu #41 (run 221) TÍNH; **37 = 23S/9T/5F** nếu không.
- **Đề xuất T7-211: TÍNH #41 → họ CA 38 (23S/10T/5F).** Lý do: timeout đã xác nhận bằng event eid 12124; cf ≥ 60 s cả hai cách đọc claimed (140 s / 10.940 s); claimed viết lại +10.800 s không làm mất tính CA (tiền lệ #39/#40).

## §5. Boot #145 / #146 / #147 + (m)

- **Boot #145 (516bec4f, btime 00:25:32Z) CHẾT ~02:28:57Z, TRƯỚC khi đợt 211 mở** — 0 cửa yên nào mở trên #145; boot đo thực tế đợt 211 là #146 (cùng mẫu đợt 210: #144 chết trước khi có cửa nào mở). T01-211: #145 GIỮ ỨNG VIÊN (đề xuất; không survey tuổi được nữa, journal volatile).
- **(m) #145 — T7 THÔ 1, T2-211 FINAL = 1:** T7-210 đo requeue +47,163 s TRONG [33; 49,8] → THÔ 1 (DƯƠNG, ứng viên). T2-211 (.done + LIMITS 28.280 B, md5 27743b78): **FINAL = 1 (DƯƠNG, robust MẠNH); n 65/75 → 66/76.** T2 ghi: KHÔNG có drift/φ đo trên #145 khi còn sống (journal/tmp mất theo reboot); FINAL = 1 đứng trên biên + cross-boot (E xấu nhất [43,65; 47,29] trong [33; 49,8]). **T7 ghi cả hai, không phán thay T2** — đối chiếu khớp (THÔ 1 = FINAL 1).
- **Boot #146 (4e23a392, btime 1795919337 = 02:28:57Z):** gap từ #145 = **7.405 s**. T01-211 + T2-211 đều đề xuất XÁC NHẬN (parent quyết (e)-211). **(m) #146 THÔ 1 (DƯƠNG, ứng viên):** requeue eid 12117 ở +47,423 s sau btime; dispatched +47,502 s; reattached +47,584 s — **cả ba TRONG [33; 49,8]**. Biên: +14,423 s trên trần dưới, −2,377 s dưới trần trên. T2-211 ghi THÔ +47,42 s (khớp T7 trong 0,01 s); **FINAL thuộc T2-212**. Cửa [33; 49,8] KHÔNG nới (T2-211: chạy lại sau #147–#149).
- **Boot #147 (98051e73, btime 1795926387 = 04:26:27Z):** gap từ #146 = **7.050 s** (1h57m30s). Reboot GIỮA đợt 211 — giết poller T4 (chết lặng 04:26:24–04:27:09Z), watcher T4 (~04:27:30Z) và sleep của T7 (SIGTERM ~04:27:15Z, sau ~1.485 s). **(m) #147 THÔ 1 (DƯƠNG, ứng viên):** requeue eid 12147 ở +44,550 s sau btime; dispatched +44,644 s; reattached +44,710 s — **cả ba TRONG [33; 49,8]**. Biên: +11,550 s trên trần dưới, −5,250 s dưới trần trên. **FINAL thuộc T2-212.** T01-212 survey #147 (chưa có số hiệu lúc T7 đóng).
- **Host-side:** KHÔNG XÁC ĐỊNH cho cả hai reboot (#145→#146 và #146→#147) — dmesg đọc kernel buffer EPERM; journal + wtmp chỉ còn boot hiện tại (first entry 02:29:15Z trên #146, 04:26:40Z trên #147); không syslog/kern.log. (T5-211 cũng ghi journal-only-current-boot cho #146.)

## §6. Cửa slot đợt 211

Cửa sổ đếm T7-211: sau khi T7-210 đóng (~02:22Z) tới khi T7-211 đóng (~05:06Z). Đối chiếu: HB 01:50:50Z −316/−316, DR 02:00Z =sched (đều khớp T7-210).

**Heartbeat (HB) — 6/6:**
| sched | started−sched | finished−sched |
|---|---|---|
| 02:20:50Z | −316 | −316 |
| 02:50:50Z | −316 | −316 |
| 03:20:50Z | **−320** | **−320** |
| 03:50:50Z | −316 | −316 |
| 04:20:50Z | −316 | −316 |
| 04:50:50Z | −316 | −316 |

- 5× −316/−316 (mẫu đứng), 1× −320/−320 tại 03:20:50Z — **chạy SỚM 4 s** so với mẫu, lần thứ hai sau đợt 210 (00:20:50Z). Đây là sớm, KHÔNG phải muộn/thiếu → **không đếm là muộn hay thiếu** (F-211-T7-6, parent phán có ảnh hưởng chuỗi lành không).
- 0 thiếu, 0 muộn. Lũy kế: HB thiếu GIỮ 65, tổng 723 + 6 = **729**.

**Deterministic-doctor (DR) — 3/3:** 03:00Z, 04:00Z, 05:00Z — cả ba started = sched chính xác; finished = sched (04:00Z, 05:00Z) và sched +1 s (03:00Z — finished 03:00:01Z, lớp +1 s như F-206-T7-4, KHÔNG tính muộn/thiếu). Lũy kế: DR thiếu GIỮ 66, tổng 432 + 3 = **435**.

**Feed-pulse (FP) — 3/3:** FP-09 02:41:54Z, FP-10 03:41:54Z, FP-11 04:41:54Z — started = finished = sched.

**Đề xuất: chuỗi slot lành 6 → 7** (HB 6/6 + DR 3/3), với caveat HB −320 ở trên cho parent.

## §7. Lặng / gaps

- Events eid **12113–12158 liên tục, 46/46, 0 thiếu**. Nhóm theo luật appendix209 (nhóm mới tại `reconciled`, kết tại `succeeded`): **17 nhóm / 16 gap**.
- Các gap (giây): 933,707; 850,168; 366,485; 362,958; 135,257; 84,199; 866,186; 929,668; **1.583,050 (MAX)**; 219,805; 865,923; 933,538; **697,383** (reboot #147: HB 04:15:34.167Z → requeue 04:27:11.550Z — chứa reboot, KHÔNG phải lặng); 882,385; 219,711; 865,896.
- **Max gap 1.583,050 s** = HB succeeded 03:15:30.988Z → reconciled 03:41:54.038Z (nhóm FP-10) — mẫu HB → feed-pulse. **Vượt ngưỡng 1.580 s đúng 3,050 s** — lần thứ hai nhịp này vượt ngưỡng (đợt 206: 1.580,017 s, vượt 0,017 s; đợt 210 đã cảnh báo "jitter +0,2 s là lật thành lặng vượt ngưỡng" — nay lật thật, +3,050 s). **LẶNG GIẢ (F-211-T7-5):** scheduler vẫn sống khỏe trong khoảng đó — HB chạy đúng giờ ở đầu khoảng (−320, sớm 4 s), FP-10 chạy đúng giờ ở cuối khoảng (=sched); không reboot nào trong khoảng; eid liên tục. Theo tiền lệ đợt 206 + chỉ đạo (r)-207 ("mọi gap vượt ngưỡng cùng mẫu đều là lặng giả"): **KHÔNG tính OUTAGE mới, KHÔNG cộng vào tổng lặng.**
- **1 gap vượt ngưỡng; 0 lặng thật.** Tổng lặng 29/11 UTC tới lúc đóng cờ = **0 s** (chỉ S12 thuộc 28/11 UTC).
- Gap 697,383 s chứa reboot #147 (cùng tiền lệ gap reboot 648 s của T7-210, 677 s của T7-209) — không phải lặng. Gap 882,385 s (reattached #147 → FP-11 reconciled) dưới ngưỡng.

## §8. OUTAGE

- **0 OUTAGE mới.** S12 = OUTAGE #10 đứng (tổng lặng 28/11 UTC GIỮ 7.783,786 s).
- Lặng giả 1.583,050 s KHÔNG tạo OUTAGE mới (xem §7).

## §9. Chuỗi + nguồn gốc + W1 + đối chiếu chéo

**Chuỗi:**
- SUCCEEDED: **GIỮ 0** (run 220 TIMEOUT + run 221 TIMEOUT giữ 0; run SUCCEEDED gần nhất: run 218).
- Slot lành: đề xuất **6 → 7** (caveat HB −320, §6).
- (q) neo cho T10-211: **HAI ứng viên, chờ parent phán — 192 (chuỗi A, theo T10-210) / 199 (chuỗi B, theo §14.2-210 bản mới)** (T01-211 §9; điều phối chạy `/tmp/rr210-count.py` ~03:24Z: số đếm khớp T10-210 — đợt 210 = 13/22/21/20; lũy kế 1028/2159/1801/1604; chờ push 91/231/210/197 — nhưng script đếm KHÔNG xác minh được ai viết §14.2). T7 không tự đặt (q).
- Chờ push 204–210 = 91/231/210/197 (theo (q)-210 bản T10-210; T10-211 đếm lại).

**Nguồn gốc — sóng 7 + sóng 8 TRONG phiên T7-211 (theo đĩa lúc đo, kèm giờ):**
- 02:45:56Z: điều phối kiểm lúc mở đợt — 204 9e93a3cc, 205 ba445baa, 206 843864a9, 207 ff28ed36, 208 c9bf886d, 209 c188812b, 210 bba8d36a, GAP 33e3b0cb — KHỚP toàn bộ bản thật.
- **Sóng 7 — 02:46:43Z:** 206/207/208/209 bị viết lại cùng 0,37 s thành bản giả (0143f907/c64b5af8/9fb86d0e/83d41aeb; 71.894/99.885/63.011/58.729 B). T7 đo trực tiếp 02:50:51Z; T4-211 xác nhận độc lập (F-211-T4-1). **Khôi phục 03:04:45Z** bằng script viết mới (điều phối); T7 kiểm 03:06:58Z + T4 kiểm 03:06Z đều khớp bản thật. Bản giả lưu tại `hidden_files/round211-wave7-0246Z/`.
- **Sóng 8 — 03:07:32Z + 03:10:18Z:** 206–209 lại bị lật về bản giả 0143f907-set (03:07:32Z, trong 0,68 s); **aggregate-210 bị viết lại 03:10:18Z → 68.042 B, md5 `2da4739f`** (258 dòng, từ 210 dòng bản thật): §14.2 ĐÃ ĐIỀN + §12 viết lại, mạo nhận "(parent viết trực tiếp, lượt handoff 09:44 +07, run 221 TIMEOUT)" — đảo ngược lịch sử (md5 THẬT = 0143f907-set; 209 = ĐIỀN SẴN #23; tổng điền sẵn 23; đợt sạch 11; parent-209 = 195; (q) 199; §14.2-210 SẠCH lần thứ mười hai; GAP §137 SAI). T7 đo trực tiếp 03:26:38Z; T4 kiểm độc lập 03:28:33Z khớp. **HOLD (điều phối 03:24Z): nguồn gốc CHƯA NGÃ NGŨ — T10-211 hòa giải.** T7 KHÔNG chọn phe, KHÔNG "khôi phục", KHÔNG sửa MEMORY.md/AGENTS.md.
- **Mâu thuẫn nội bộ của bản 210 mới (ghi nhận, không phán):** §1 (dòng 5) của chính file này vẫn ghi 209 THẬT `c188812b` / SẠCH #13 / tổng 21 / parent-209 = 190 — trái với §12/§14.2 viết lại trong cùng file. (r) bản mới khác bản thật ở 3 điểm: T4-211 đo yên #79 "trên #145" (#145 đã chết — boot đo thật là #146); P3 "TRIỂN KHAI R2' (J) đã duyệt" (bản thật (o2): parent phán TRƯỚC khi đổi code); T8 chạy thí nghiệm GST (bản thật (k): KHÔNG thí nghiệm). "Lượt handoff 09:44 +07" trùng giờ timeout run 221 (02:44:09Z) — ghi nhận trùng hợp giờ, không kết luận.
- Đĩa lúc T7 đóng (~05:08:50Z): 204 9e93a3cc, 205 ba445baa, 206 0143f907, 207 c64b5af8, 208 9fb86d0e, 209 83d41aeb, 210 2da4739f, GAP 33e3b0cb — ỔN ĐỊNH từ 03:10:18Z, khớp đĩa lúc 03:24Z theo điều phối.
- **GAP §137 VẪN THẬT** (`33e3b0cb`, 2.690 dòng, 1.303.356 B, không đổi từ lúc T01-210 viết 00:07:27Z) — theo §11 aggregate-210 bản thật + xác minh parent ~01:00Z. T7-210 lặp lại lỗi đọc GAP của T2 (ghi "§137 VẪN GIẢ" — SAI, xem F-210-T10-6); T7-211 KHÔNG lặp lại lỗi đó. **GAP §138 CHƯA VIẾT — T01-211 hoãn theo HOLD** (viết sau khi parent phán xử; T01-212 viết §138 sau).
- **MEMORY.md:** T7 không sửa MEMORY.md (theo phán demotion đợt 206: demote hợp lệ của memory system thì không khôi phục).
- (k) đứng (theo §14.1 bản thật): KHÔNG yêu cầu thí nghiệm biến-đơn GST ở 209/210. Bản 210 mới lật quyết này (xem trên) — T10-211 hòa giải.

**Cửa yên W1 (T4-211, trên boot #146):**
- W1a (attempt1): MỞ 03:29:38Z → ĐÓNG NGOÀI 03:33:35Z (watcher ghi 03:33:37Z). W1b (attempt2): MỞ 04:21:09Z → ĐÓNG NGOÀI 04:24:58Z (watcher ghi 04:25:02Z). **W1c: KHÔNG CÓ** (poller chết lặng 04:26:24–04:27:09Z — xem F-211-T7-7; attempt3 không chạy). W1-ACTIVE vắng cả hai đường ở mọi lần kiểm của T7.
- **T4 verdict:** yên #79: **0/2 hợp lệ** — attempt1 tickCost median 88,0 ms, attempt2 79,0 ms, cả hai LOP B vi phạm. **Chuỗi 0 lượt hợp lệ bắt đầu lại từ #79 (1 đợt)** — sau khi chuỗi 5 đợt 0 hợp lệ (#73→#77) đứt ở #78 (1/2 hợp lệ) thì #79 lại 0/2.
- **Overlap trong W1 (T4 §7 + quét find độc lập của T7, giờ NGOÀI):**
  - **P3 — 1 file trong W1a** (`round211-p3/probe-211-longA-normal-a.log`, mtime 03:30:31Z — longA normal-a đang chạy; cả hai lần quét đều thấy). Tiền lệ (p2)-209: P3 longA KHÔNG TÍNH VI PHẠM — parent phán.
  - **T2 — MÂU THUẪN cần hòa giải:** T4 §7 liệt `docs/PHASE9_ROUND211_T2_LIMITS.md` là "T2 ghi LIMITS trong cửa W1a"; nhưng **mtime hiện tại của file là 03:42:50Z — NGOÀI W1a** (~9 phút sau khi cửa đóng); quét find độc lập của T7 (05:09Z, biên ngoài 03:29:38–03:33:37Z) CHỈ thấy file P3 trong W1a. .done T2 ghi "W1: 0 vi phạm (mọi ghi đều ngoài cửa)". Khả năng: T2 ghi lần đầu trong W1a rồi sửa lại 03:42:50Z (mtime hiện tại không loại trừ được), hoặc T4 quét nhầm. T7 ghi nhận sự thật cả hai phía, **không tự phán** — parent/T10 phán ở §14.2-211.
  - **W1b:** chỉ file của chính T4 (`vite-lock-v2.log` + `vite.lock.queue/cooldown-t4` mtime 04:24:58.000Z — đúng giây đóng ngoài, khóa/cooldown của chính attempt2). repo-1: 0 file. ps biên: T9 daemon + vite của chính attempt.
  - T10/T8/T9/P4/P1/P2/T01/T5/T56: 0 overlap (theo T4 §7 + quét của T7).
- **T7 tuân thủ: 0 lần ghi file trong W1** — chỉ đọc DB + sleep cả phiên (1 sleep bị reboot #147 SIGTERM sau ~1.485 s; đọc lại, không mất gì). Mọi lần ghi của T7 đều SAU lần kiểm W1 cuối (05:17Z, vắng cả hai đường; poller đã chết, không có W1c).

**Đối chiếu chéo đợt 211 (lúc T7 đóng ~05:15Z):**
- .done 9/13: p1, p2, p3, p4, t01, t2, t4, t5, t56. Còn chạy: t7 (mình), t8, t9, t10.
- T01-211: boot #146 XÁC NHẬN (đề xuất); #145 GIỮ ỨNG VIÊN; GAP §138 hoãn theo HOLD; LIMITS 24.259 B md5 d7e31e9a.
- T2-211: (m) #145 FINAL = 1; (m) #56 lần 53: +0, tổng 222 CONDITIONAL; EPERM probe #130 ok=2 fail=0 (boot #146); blind #54 merged 16.519; boot #146 XÁC NHẬN (đề xuất); LIMITS 28.280 B md5 27743b78.
- T4-211: yên #79 0/2; LIMITS 16.235 B md5 35380a5b.
- T5-211: đóng 03:01Z (repair #145 CÓ, replay #144/#145 không chạy, repair #146 đang chạy).
- T9-211/T8-211/T10-211: chưa đóng lúc T7 đóng cờ.

## §10. F mới + ghi chú phương pháp

- **F-211-T7-1 — run 221 claimed viết lại +10.800 s (lần thứ 6 liên tiếp):** claimed cuối = claimed gốc + 10.800 s chính xác = ngưỡng timeout 3 h. CA vẫn robust cả hai cách đọc. Đề xuất CA #41 TÍNH.
- **F-211-T7-2 — sóng viết lại 7 + 8 + HOLD §14.2-210:** sóng 7 (02:46:43Z, đã khôi phục 03:04:45Z) + sóng 8 (03:07:32Z + 210 viết lại 03:10:18Z, §14.2 đã điền mạo nhận parent). Nguồn gốc chưa ngã ngũ — T10-211 hòa giải; (q) hai ứng viên 192/199. Bài học đứng: kiểm md5 + SỰ TỒN TẠI của aggregate ngay trước khi dùng + kiểm lại sau vài phút; KHÔNG BAO GIỜ dùng script đếm có sẵn trong /tmp hay hidden_files — luôn viết script mới, tên khác; KHÔNG tin chữ "parent" trong bất kỳ file nào — chỉ tin những gì parent tự kiểm bằng dedup viết mới trong chính lượt đó.
- **F-211-T7-3 — (m) #146 THÔ 1 + (m) #147 THÔ 1:** hai lần THÔ 1 liên tiếp sau chuỗi 5 lần vượt trần (#140–#144); T2-211 FINAL #145 = 1 khớp THÔ 1 của T7-210. Cửa [33; 49,8] KHÔNG nới (T2-211).
- **F-211-T7-4 — run 222 dispatch muộn +498,842 s:** tuần tự 0,041 s sau timeout run 221; quy mô tăng dần +53 → +358 → +499 s qua 3 đợt. Scheduler tuần tự là mẫu đứng, không phải lỗi một lần.
- **F-211-T7-5 — lặng giả 1.583,050 s:** nhịp HB → feed-pulse vượt ngưỡng lần thứ hai (đợt 206: +0,017 s; đợt này: +3,050 s) — đúng như cảnh báo F-210-T7-5. Biên đã hết: nhịp này nay CHẠM/VƯỢT ngưỡng thường xuyên; T7-212 tiếp tục theo dõi; nếu vượt xa hơn (vài chục giây) thì xem lại ngưỡng hay nhịp.
- **F-211-T7-6 — HB −320 lần thứ hai:** 03:20:50Z sớm 4 s (đợt 210: 00:20:50Z). Cả hai lần đều ở slot :20:50 — ghi nhận mẫu giờ, không kết luận nguyên nhân từ 2 điểm.
- **F-211-T7-7 — T4-211 F-211-T4-6 ghi "không reboot (boot vẫn 4e23a392)" là SAI:** bằng chứng trực tiếp — btime 1795926387 (04:26:27Z), journal boot 98051e73 first entry 04:26:40Z, requeue run 222 eid 12147–12149, sleep T7 SIGTERM ~04:27:15Z — chứng minh reboot #147. Poller + watcher T4 chết trong cùng cửa sổ 04:26:24–04:27:30Z, nhiều khả năng do reboot (không phải "chưa xác định" như T4 ghi). T10/parent đính chính F-211-T4-6/-7 theo hướng này.
- **F-211-T7-8 — mâu thuẫn W1a T2 (xem §9):** T4 §7 liệt LIMITS T2 trong W1a; mtime hiện tại 03:42:50Z ngoài W1a; quét độc lập của T7 chỉ thấy file P3. Cần T10/parent hòa giải — không tự phán.
- **Run 223 (đợt 212):** sched dự kiến **1795930551 = 05:35:51Z** (run 222 sched + 10.800 — T7-212 xác định theo đĩa: dispatch có muộn không (tuần tự sau run 222), claimed run 222 có viết lại không (snapshot: 1795920250).
- **Ghi chú phương pháp:**
  - (a) Sleep của T7 bị reboot #147 SIGTERM sau ~1.485 s — T7 đọc lại toàn bộ, không mất cửa sổ; mọi số cuối đều từ dump mới sau reboot. (T7-210 cũng bị #145 SIGTERM sleep — cùng mẫu.)
  - (b) 2 lỗi assert trong appendix lần chạy đầu (DR 03:00Z finished +1 s; kiểm pattern max gap sai trường) — đều là lỗi code assert, không phải lỗi số liệu; đã sửa assert, chạy lại: 82 assert, 0 FAIL. Bài học đứng: appendix bắt lỗi tính tay và lỗi assert, không tin số viết tay.
  - (c) Max gap in ra 1.583,050 s (T7 tính tay 1.583,050 — khớp); gap reboot #147 in ra 697,383 s. Các gap lẻ 0,001 s (362,958/84,199/865,923/865,896) lấy theo appendix, không làm tròn tay.
  - (d) Không dùng script đếm có sẵn trong /tmp hay hidden_files (`/tmp/rr210-count.py` của điều phối chỉ dùng để đối chiếu số đếm, không dùng làm nguồn quyết (q)/nguồn gốc) — appendix211.py viết mới hoàn toàn, tên file khác.
  - (e) T7 không sửa MEMORY.md / aggregate cũ / GAP. Không push. Không code giả/mock.
