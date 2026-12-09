# PHASE9_ROUND250_T5_LIMITS.md — Luồng REPLAY/PIN (đợt 250)

Đợt 250 (Editing Core — đợt thứ 58 thực chạy theo hướng mới). Mở đợt: 11:35:51Z 07/12/2026 (18:35:51 +07). Hạn cứng: 14:35:51Z (21:35:51 +07). Luồng T5 (replay/pin) nộp cờ lúc ~12:29Z (trước mốc nộp sớm ~13:35Z) — mọi lần ghi đều kiểm gate trước (xem §6); gate chặn đúng 1 lần ghi lúc 11:48:37Z (DECODE P3-250 vừa lên 11:47:45Z), T5 chờ 2.221 s cho cửa đóng rồi mới ghi.

Nguồn quyết: aggregate-249 bản parent **124.899 B / `42713c97`**, 365 dòng, 17 bullet (a)–(q), (q) parent-249 = 33 (kiểm trực tiếp trên đĩa lúc mở và lúc đóng cờ — KHÔNG đổi). GAP lúc mở: **1.912.569 B / `9fa56c74`** (§176); lúc T5 đóng cờ: **1.935.661 B / `73e4daa7`** (+23.092 B — T01-250 append §177 lúc ~12:26Z, trích §14.2-249 bản parent thật — hợp lệ, không phải thay đổi ngoài; xem §7).

Boots đợt này: **#208** btime 1796629185 = 07:39:45Z, boot_id `2f550321-ce94-4ef7-8f3d-235fe862b5a3` — **CHẾT 09:57:31Z** (btime boot kế tiếp), **sống 8.266 s** (2h17m46s); **#209** btime 1796637451 = 09:57:31Z, boot_id `57e4b5f6-f22d-460b-bbed-e8e319ff3079` — **CHẾT 11:31:24Z** (btime boot kế tiếp), **sống 5.633 s** (1h33m53s); **#210** btime 1796643084 = 11:31:24Z, boot_id `04048042-18bf-4493-9ce7-7dbc4b526508` — boot hiện tại lúc T5 đóng cờ (kiểm trực tiếp `/proc/stat` btime + `boot_id`). Reboot #208→#209 lần 28 (GIỮA đợt 249); reboot #209→#210 **lần 29 lúc 11:31:24Z, TRƯỚC khi mở đợt 250 4m27s**. Vì #208 + #209 ĐỀU ĐÃ CHẾT trước khi mở đợt nên mọi phán quyết về hai boot giờ FINAL-eligible.

**Tóm tắt verdict (đề xuất — parent quyết FINAL ở §14.2-250):** Replay **#208 = KHÔNG CHẠY — ĐỀ XUẤT** (watcher-249 kẹp từ boot+64m tới 14 s trước khi chết, dpkg 2 dòng suốt; §1a). Replay **#209 = KHÔNG CHẠY — ĐỀ XUẤT** (T4 poller 39 poll dpkg 2→2 + check-only FAIL + b2watch 0 apt/dpkg + load1 < 3,0 suốt 4 phút cuối + cell đóng băng ~11:16:23Z; caveat: không có watcher/T01/postboot trực tiếp trên #209 — §1b). **Chuỗi FULL: #207 FULL (3, parent FINAL) → #208 KHÔNG CHẠY → ĐỨT VỀ 0; #209 KHÔNG CHẠY → GIỮ 0.** Pin-cuối **#208 = KHÔNG GHIM — ĐỀ XUẤT** (cắt ĐẦY ĐỦ 156 mẫu, 0 CEIL, gap 2.155.308 kB, tái ghim ~390 s ≫ đuôi 43 s; §2). Pin-cuối **#209 = KĐDK — ĐỀ XUẤT, GHIM-leaning** (mẫu cuối 6.314.676, gap 129.148 đang leo +80.692/phút, tái ghim 30 s ≪ đuôi naive 901 s; cả hai khung đuôi đều không loại trừ được pin; §2). **E-247: LẦN GHÌM #11 TRÊN #209 — ĐỀ XUẤT** (run n=11 liên tiếp cả hai sampler 10:55:22–11:05:23Z, tổng hồ sơ 18 mẫu CEIL/4 run; caveat load1 trình đủ ở §3; T9-250 phán chính, parent quyết). **Tổng lần ghìm 10 → 11 nếu parent chấp nhận; E-247 VẪN MỞ.** **Fold GIỮ #17** (kiểm lần thứ 36 — §4). **libevent-2.1-7: ĐẾM ĐƯỢC lần 36 trên #210** (số đứng 35 → 36 — §4). **B2 #59 (249, HOÀN CHỈNH) = 548 spike; live-check #67 (249, HOÀN CHỈNH) = KHÔNG ĐẠT** (tổng live 6.888 — §5). **T5 tự báo 0 vi phạm DECODE/W1 đợt này** — gate đã chặn đúng 1 lần viết (11:48:37Z) + T5 chờ 2.221 s cho cửa DECODE P3-250 đóng (§6). **ANOMALY MỚI: cell đóng băng ~11:16:23Z** (cả hai sampler + b2watch dừng ghi, không file nào trong hidden_files được ghi 11:16:30–11:31:30Z, driver T9-249 không ghi close-249 lúc 11:30Z — xem §2d/§7; T9-250/host-side theo dõi).

## 1. Verdict: REPLAY #208 = KHÔNG CHẠY + REPLAY #209 = KHÔNG CHẠY — ĐỀ XUẤT

### 1a. Replay #208 = KHÔNG CHẠY (bằng chứng đóng băng đầy đủ — watcher kẹp tới sát lúc chết)

- **Watcher-249 (T56-249, pid 81082, 30 s, 69 poll VIẾT + 4 dòng header/STALL/SKIP = 73 dòng, 08:44:02–09:57:50Z):** init dpkg **2 dòng md5 `108bac3c`** (đóng băng từ 07:40:33Z, boot+48s) → **mọi poll viết đều dpkg 2/`108bac3c`, apt=[], apt2=[], dpkg=[], gst_sys=0, cache=0, lists=5** (không đổi suốt 1h13m). STALL-OBSERVED 08:44:02Z (boot_age 3.857 s, frozen 3.809 s — MONITOR-ONLY, không repair). **REPLAY_DONE KHÔNG kích hoạt** (dpkg 2 dòng < 100). Poll cuối 09:57:50Z wall ≈ true ~09:57:17Z (đồng hồ tường nhanh ~33 s theo lệ đứng) — **14 s TRƯỚC khi #208 chết 09:57:31Z**. Một replay cần ~2 phút (#207: 2m01s) nên không thể chạy xong trong 14 s mù cuối.
- **T4-249 poller instance i1 (97 poll #1–#97, 08:45:00–09:57:34Z, boot 2f550321):** `dpkg_lines=2` cả 97 poll (`dpkg 2 → 2`), `apt=0` cả 97 poll (stats-249-out.txt + poll-t4.log — T5 đếm trực tiếp từng dòng: 136/136 poll dpkg_lines=2).
- **POSTBOOT #208 = FAIL (T56-249 đề xuất, parent quyết):** poll0 08:44:15Z + poll1 08:45:07Z chính thức byte-identical FAIL 1.146 B / `d0533ed7` (thiếu 5 lib, GST không tồn tại, apt 0/13). **T01-249 selfcheck 08:40:59Z** corroborate: lib 0/6, GST 0/0, dpkg 2 dòng md5 `108bac3c`, cache 0, lists 5.
- **Không có bản sao đóng băng dpkg-log #208** (grep toàn bộ `round249-*`: không file nào tên `dpkg-log-208*`/`dpkg-log-2f550321*`) — nhưng ở đây không cần đối chiếu từng gói: trạng thái TRẦN được kẹp bởi 69 poll watcher + 97 poll T4 + POSTBOOT FAIL + T01 selfcheck, cả bốn lớp độc lập cùng kết quả.
- **Chuỗi FULL sau #208:** #205 FULL → 1; #206 FULL → 2; #207 FULL → 3 (CHÍNH THỨC, (f)-249); **#208 KHÔNG CHẠY → ĐỨT VỀ 0** (tiền lệ #202 ở (f)-246: KHÔNG CHẠY → đứt về 0).

### 1b. Replay #209 = KHÔNG CHẠY (bằng chứng T4 + b2watch + load — KHÔNG có watcher trực tiếp, caveat nêu rõ)

- **KHÔNG có watcher trên #209:** watcher-249 chết cùng reboot #208→#209 lúc 09:57:31Z (poll cuối 09:57:50Z wall; 0 dòng nào mang boot `57e4b5f6` trong replay-watch-249.log — T5 kiểm trực tiếp); không ai relaunch watcher trên #209 trong đợt 249. **KHÔNG có T01 selfcheck trên #209** (round249-t01 chỉ có selfcheck boot 2f550321); **KHÔNG có postboot poll nào trên #209** (glob toàn bộ `round249-*`: 0 file `*57e4b5f6*` chứa `postboot`); **KHÔNG có bản sao đóng băng dpkg-log #209**. T5 nêu rõ sự thiếu này — verdict dưới đây dựa trên T4 + b2watch + sampler, không phải watcher chuyên trách.
- **T4-249 poller instance i3 (39 poll #98–#136, 10:01:01–10:29:45Z, boot 57e4b5f6, 45 s):** `dpkg_lines=2` cả 39 poll (`dpkg 2 → 2`), `apt=0` cả 39 poll — T5 đếm trực tiếp từng dòng poll-t4.log (136/136 poll dpkg_lines=2, 39/39 poll #209 apt=0). Cửa sổ poller bao trọn cửa sổ replay chuẩn (boot+9–20m ≈ 10:07–10:17Z — #207 chạy boot+9m21s–11m22s, #205 boot+2–9m, #206 boot+1–18m): nếu replay chạy, dpkg.log đã tăng 2 → ~1.519 dòng trong cửa sổ này và poller 45 s đã bắt được. Nó vẫn 2 dòng tới boot+32m14s.
- **T4 check-only trên #209 (gate0wait-i3, 10 file):** tất cả FAIL cùng chữ ký (thiếu 5 lib: libevent-2.1.so.7 libEGL.so.1 libavif.so.16 libdw.so.1 libevdev.so.2; GST không tồn tại; apt 0/13 chưa cài, gồm libevent-2.1-7t64; KẾT LUẬN: CHUA DU), boot 09:57:31Z — **#209 TRẦN lúc đo ~10:00–10:29Z** (T4-249 F-249-T4-18 đồng thuận: "#209 cũng TRẦN lúc kiểm 10:00Z").
- **b2watch trên #209 (123 spike, 09:59:20–11:12:15Z):** **0 dòng apt/apt-get/dpkg/dpkg-deb/unattended-upgrade trong toàn bộ b2-spikes.log** (T5 grep trực tiếp). Trong cửa sổ replay chuẩn 10:07–10:17Z có spike 10:09:38–10:12:xx với top comm chỉ python3/chrome/hatch/MainThread. Đối chiếu: replay #210 ĐANG CHẠY lúc T5 đo (11:42Z, apt-get installing xfonts-scalable) đẩy load1 tới **9,97** — một replay 173 gói không thể chạy mà không spike load + hiện apt trong top-12 của b2watch (poll 2 s).
- **4 phút cuối sống (11:12:15–11:16:23Z):** sampler hai bên cho load1 **max 2,76, rơi về 0,27** (10 mẫu: main 2,62/1,10/0,49/0,73/0,27; live 2,76/1,20/0,53/0,71/0,29) — b2watch im hoàn toàn (0 spike, vì load1 < 3,0). Không apt nào chạy trong cửa sổ này.
- **Cell đóng băng ~11:16:23Z:** không file nào trong hidden_files được ghi 11:16:30–11:31:30Z; driver T9-249 (ngủ theo lịch, chỉ ghi 10:05 + 11:30) KHÔNG ghi close-249 lúc 11:30Z — xem §2d. Khoảng mù sống còn lại sau lần quan sát cuối chỉ ~4 phút (11:12:15–11:16:23Z) và đã được kẹp bởi load1 sampler + b2watch im; 15 phút sau đó cell đã đóng băng, không gì chạy được.
- **Tiền lệ trigger muộn #75 (+82m) đã xét:** một trigger ở boot+75–79m (11:12–11:16Z) nằm trong khoảng trigger từng ghi — NHƯNG trigger đó vẫn cần apt chạy sau khi bật, mà load1 < 3,0 + b2watch im + sampler rơi về 0,27 loại trừ apt trong đúng cửa sổ đó; và sau 11:16:23Z cell đã đóng băng. Không còn cửa sổ nào cho replay chạy.
- **Ledger os-intent không đổi** (md5 `ff0cbd72`, ts 1796433683 — §4): trung lập (replay #207 cũng không đổi ts), không dùng làm bằng chứng chạy/không-chạy.
- **Chuỗi FULL sau #209:** #208 KHÔNG CHẠY → 0; **#209 KHÔNG CHẠY → GIỮ 0** (KĐDK không xây chuỗi; KHÔNG CHẠY cũng không — chuỗi chỉ xây lại từ FULL tiếp theo).
- **Caveat cho parent (fail-closed):** nếu parent áp chuẩn fail-closed như POSTBOOT #187 (T5-240 trình cả hai đường vì đuôi mù 1.212 s), verdict cho #209 là KĐDK — vì không có watcher chuyên trách trên #209. T5 ĐỀ XUẤT KHÔNG CHẠY vì bằng chứng T4 (39 poll trực tiếp dpkg 2→2 bao trọn cửa sổ replay chuẩn) + b2watch (123 spike, 0 apt) + load1 4 phút cuối là ba lớp độc lập cùng kết quả, mạnh hơn hồ sơ #187 (5 lần đếm trên 96 phút + đuôi mù 1.212 s); đuôi mù sống của #209 chỉ ~4 phút và đã kẹp gián tiếp. Parent quyết.

## 2. Pin-cuối #208 — KHÔNG GHIM (ĐỀ XUẤT); pin-cuối #209 — KĐDK (ĐỀ XUẤT, GHIM-leaning)

Cả hai boot đã chết nên pin-cuối phán được FINAL. T5 đếm độc lập từ 2 sampler T9-249 (script `t5-250-pin.py`, **68 PASS/0 FAIL**) và đối chiếu với T9-250 khi T9-250 công bố `t9-250-pin208.out` + `t9-250-pin209.out` — **KHỚP TỪNG SỐ** (xem §2c). Tiêu chí (C1–C4) áp nguyên văn từ T9-249 §3.

### 2a. Cắt ĐẦY ĐỦ #208 (2 sampler, boot đã chết) — 0 mẫu CEIL trong 156 mẫu, đuôi mù ~3 s

| | T9-249 main | T9-249 live |
|---|---|---|
| n / khoảng | 78, 08:40:24Z–09:57:28Z | 78, 08:40:25Z–09:57:25Z |
| CEIL-samples | 0 | 0 |
| maxbal | 6.035.260 (**93,66%**) | 6.035.260 (**93,66%**) |
| minavail | 356.064 @08:40:24Z | 354.764 @08:40:25Z |
| first | 08:40:24Z bal 6.035.260 avail 356.064 load1 2,40 | 08:40:25Z bal 6.035.260 avail 354.764 load1 2,40 |
| last | **09:57:28Z bal 4.288.516 (66,55%) avail 1.364.908 load1 1,38 gap 2.155.308** | **09:57:25Z bal 4.288.516 (66,55%) avail 1.523.100 load1 1,50 gap 2.155.308** |
| max-rise | 331.688 kB/phút (08:53:25→08:54:25Z) | 337.052 kB/phút (08:53:25→08:54:25Z) |
| max-fall | −1.808.408 kB/phút (08:40:24→08:41:24Z) | −1.808.408 kB/phút (08:40:25→08:41:25Z) |
| last-pair-rise | **+200.068 kB/phút (ĐANG LEO vào lúc mẫu cuối)** | **+200.068 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **3 / 36 / 43 s** | **6 / 39 / 46 s** |
| tái ghim (max-rise) | **390 s = 9,1× đuôi off40** | **384 s = 8,3× đuôi off40** |
| tái ghim (last-pair-rise) | 646 s | 646 s |
| burst cần / burst-max #173 | **50.123,4 kB/s = 5,45×** | **46.854,5 kB/s = 5,09×** |
| bal≥6M | 1 (08:40:24Z, mẫu đầu) | 1 (08:40:25Z, mẫu đầu) |
| CEIL runs | [] | [] |

- **UNION n=156, CEIL-samples=0, maxbal=6.035.260, minavail=354.764.**
- **Đầu đời mù 3.639 s** (sinh 07:39:45Z → mẫu đầu 08:40:24Z; wall-corrected ~3.606 s) — không ảnh hưởng pin-cuối (chỉ xét cuối đời).
- **Đuôi mù cuối đời ~3–6 s (naive), 43/46 s (off40):** mẫu cuối main 09:57:28Z / live 09:57:25Z, chỉ 3 s / 6 s trước btime chết 09:57:31Z; poll watcher cuối 09:57:50Z wall ≈ true ~09:57:17Z. Sampler + watcher sống tới sát lúc chết — ngược hẳn #206 (sampler ngừng trước reboot 20 phút) và #209 (đóng băng §2d).
- **Diễn biến cuối đời:** balloon XẢ −1.808.408 kB trong phút đầu quan sát (08:40:24→08:41:24Z: 6.035.260 → 4.226.852 — mẫu đầu là đỉnh đời boot), sau đó dao động 1,9–6,0M, leo lại +200.068 kB/phút trong phút cuối tới mẫu cuối 4.288.516. Balloon **KHÔNG chạm trần lần nào trong 156 mẫu**; mẫu duy nhất ≥6M là mẫu đầu 08:40:24Z.
- **Đính chính làm tròn:** maxbal 6.035.260 = **93,66%** CEIL (T9-249 §1 ghi 93,65% — làm tròn xuống; giá trị đúng 93,6589…% → 93,66%).

### 2b. Áp tiêu chí (C1–C4) #208 — verdict KHÔNG GHIM

- **(C1)** Mẫu cuối dưới CEIL với gap RẤT LỚN (**2.155.308 kB = 33,45% CEIL** — lớn nhất kể từ khi đo pin) NHƯNG đang LEO (+200.068 kB/phút) — không thỏa trọn nhánh KHÔNG GHIM (gap đáng kể + đang rơi/đứng); cũng không thỏa nhánh GHIM (gap ≠ 0, chưa từng chạm CEIL trong 156 mẫu). Hướng KHÔNG GHIM-leaning, cần C2/C3 quyết (cùng cách đọc của T9-250).
- **(C2)** Tái ghim ở max-rise: **390/384 s ≫ đuôi off40 43/46 s (8,3–9,1×)**; ở last-pair-rise: 646 s ≫ đuôi — balloon KHÔNG thể tái ghim trong đuôi mù ở bất kỳ tốc độ leo nào quan sát được trên chính boot này.
- **(C3)** Burst cần 50.123,4/46.854,5 kB/s = **5,45×/5,09×** burst-max #173 (9.200 kB/s) — cần một burst nhanh hơn bất kỳ burst nào từng quan sát ở CẢ HAI sampler, gấp ~5 lần.
- **(C4)** Verdict KHÔNG GHIM đứng ở mọi offset 33–40 s và mọi tốc độ leo quan sát được — ổn định. Ngay cả với đuôi generous nhất (off40 46 s) và tốc độ leo nhanh nhất (337.052 kB/phút), balloon vẫn cần 384 s — gấp ~8× đuôi.
- **Đề xuất parent: KHÔNG GHIM.** Caveat trình đủ: mẫu cuối đang leo +200.068 kB/phút (không rơi/đứng như #205). Nhưng C2 (8–9×) + C3 (5×) là hai tiêu chí độc lập cùng hướng KHÔNG GHIM với biên lớn, và đuôi mù chỉ ~3–6 s (naive) nên không có chỗ cho một lần chạm-trần-rồi-xả kín đáo nào ngoài mẫu cuối đã quan sát.

### 2c. Cắt #209 (2 sampler, boot đã chết) — 18 mẫu CEIL trong 156 mẫu, đuôi mù 901 s (naive) / ~0 s (freeze-frame)

| | T9-249 main | T9-249 live |
|---|---|---|
| n / khoảng | 78, 09:59:20Z–11:16:23Z | 78, 09:59:20Z–11:16:20Z |
| CEIL-samples | **18** | **18** |
| maxbal | 6.443.824 (**100,00%**) | 6.443.824 (**100,00%**) |
| minavail | 338.832 @10:56:22Z | 338.900 @10:56:20Z |
| first | 09:59:20Z bal 5.150.172 avail 1.390.716 load1 3,89 | 09:59:20Z bal 5.150.172 avail 1.373.936 load1 3,89 |
| last | **11:16:23Z bal 6.314.676 (98,00%) avail 493.424 load1 0,27 gap 129.148** | **11:16:20Z bal 6.314.676 (98,00%) avail 492.972 load1 0,29 gap 129.148** |
| max-rise | 259.624 kB/phút (10:12:21→10:13:21Z) | 259.624 kB/phút (10:12:20→10:13:20Z) |
| max-fall | −1.114.112 kB/phút (10:09:21→10:10:21Z) | −1.114.112 kB/phút (10:09:20→10:10:20Z) |
| last-pair-rise | **+80.692 kB/phút (ĐANG LEO vào lúc mẫu cuối)** | **+80.692 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **901 / 934 / 941 s** | **904 / 937 / 944 s** |
| đuôi mù freeze-frame | **~0 s naive / ~40 s off40** (xem §2d) | **~0 s naive / ~40 s off40** |
| tái ghim (max-rise) | **30 s = 0,03× đuôi off40 naive** | **30 s = 0,03× đuôi off40 naive** |
| tái ghim (last-pair-rise) | 96 s | 96 s |
| burst cần / burst-max #173 | **137,2 kB/s = 0,01×** | **136,8 kB/s = 0,01×** |
| bal≥6M | 45 | 45 |
| CEIL runs | **[4, 2, 11, 1]** | **[4, 2, 11, 1]** |

- **UNION n=156, CEIL-samples=36 (18/sampler), maxbal=6.443.824, minavail=338.832.**
- **Đầu đời mù 109 s** (sinh 09:57:31Z → mẫu đầu 09:59:20Z; wall-corrected ~76 s) — ngắn nhất kể từ khi đo pin.
- **Diễn biến cuối đời:** balloon chạm CEIL lần cuối 11:13:23Z/20Z (run n=1 — xem §3), XẢ −65.536 kB (11:13→11:14Z) rồi −144.304 kB (11:14→11:15Z: 6.378.288 → 6.233.984), sau đó leo lại +80.692 kB/phút tới mẫu cuối 6.314.676. 6 mẫu cuối (11:11:23–11:16:23Z): 6.329.264 → 6.405.196 → **6.443.824 (CEIL)** → 6.378.288 → 6.233.984 → 6.314.676 — dao động quanh trần, 3 phút trước mẫu cuối còn ở đúng CEIL.
- **<512k: main 29 / live 29 trên #209** (cả hai sampler; dải chính 10:25–11:16Z quanh các run CEIL); <300k: 0/0.

### 2d. Áp tiêu chí (C1–C4) #209 — verdict KĐDK (GHIM-leaning), đứng ở cả hai khung đuôi

- **(C1)** Mẫu cuối dưới CEIL với gap NHỎ (**129.148 kB = 2,00% CEIL** — nhỏ thứ hai kể từ khi đo pin, chỉ sau gap #206 3.620 kB) VÀ đang LEO (+80.692 kB/phút) VÀ đã chạm CEIL 3 phút trước mẫu cuối (11:13:23Z) — hướng GHIM, không thỏa nhánh KHÔNG GHIM. Nhưng gap ≠ 0 (mẫu cuối KHÔNG ở CEIL) nên cũng không thỏa nhánh GHIM theo đúng chữ (C1).
- **(C2) Khung naive (đuôi 901/941 s):** tái ghim ở max-rise **30 s ≪ đuôi 941 s (0,03×)**; ở last-pair-rise 96 s ≪ đuôi — balloon DỄ DÀNG tái ghim trong đuôi mù → KHÔNG loại trừ được pin → KĐDK (cùng mẫu #206: tái ghim 1 s ≪ đuôi 1.260 s → KĐDK).
- **(C2) Khung freeze-frame (đuôi ~0 s naive / ~40 s off40 — xem dưới):** tái ghim ở max-rise 30 s ≈ đuôi off40 40 s (0,75× — sát nút); ở last-pair-rise 96 s > 40 s. C2 ở khung này MƠ HỒ (phụ thuộc tốc độ leo lấy max-rise hay last-pair-rise), không đủ một mình quyết KHÔNG GHIM.
- **(C3)** Burst cần qua đuôi naive: 137,2/136,8 kB/s = **0,01×** burst-max — tầm thường, balloon không cần burst nào đặc biệt để chạm trần trong đuôi mù. Qua đuôi freeze-frame 40 s: 3.228,7 kB/s = **0,35×** burst-max — vẫn trong tầm burst từng quan sát. C3 hướng GHIM ở cả hai khung.
- **(C4)** Verdict KĐDK đứng ở cả hai khung đuôi (naive và freeze-frame) và mọi offset 33–40 s — ổn định. Không khung nào cho KHÔNG GHIM (C1 + C3 cùng hướng GHIM, C2 không đủ cứu); không khung nào cho GHIM (mẫu cuối dưới CEIL).
- **Đề xuất parent: KĐDK (GHIM-leaning).** Đây là pin-cuối KĐDK thứ ba (#203, #206, #209) — và là KĐDK "nặng" nhất: balloon đã chạm CEIL 18 mẫu trong đời, 3 phút trước mẫu cuối còn ở đúng CEIL, gap chỉ 2,00%, đang leo.

#### Đuôi mù #209 — ANOMALY: cell đóng băng ~11:16:23Z (bằng chứng, không suy đoán nguyên nhân)

- **Cả hai sampler + b2watch dừng ghi trong ~4 phút, không báo lỗi, không restart:** main mẫu cuối 11:16:23Z, live 11:16:20Z, b2watch spike cuối 11:12:15Z. Cả ba đều là vòng lặp `while true` không có điều kiện dừng (sampler.sh, sampler-autotrigger.py, b2watch.sh — T5 đọc trực tiếp).
- **Toàn bộ hidden_files im lặng 11:16:30–11:31:30Z:** `find hidden_files -newermt 11:16:30 ! -newermt 11:31:30 -type f` = 0 file (ngoại trừ 2 log sampler với mtime 11:16:20/23Z nằm ở đầu khoảng). Không tiến trình nền nào (kể cả cron/heartbeat) ghi gì trong 15 phút.
- **Driver T9-249 KHÔNG ghi close-249 lúc 11:30Z:** driver ngủ theo lịch, chỉ ghi 10:05 (mid-249) + 11:30 (close-249, rồi break). driver.out dừng ở 10:05:42Z, không có dòng close-249 — driver còn sống (ngủ) tới lúc cell đóng băng, hoặc đã chết cùng cell. Dưới giả thuyết "chỉ sampler chết, VM còn sống", driver ĐÃ PHẢI ghi close-249 lúc 11:30Z — nó không ghi → VM không còn sống lúc 11:30Z.
- **Ổ đĩa KHÔNG đầy** (df lúc 11:43Z: / 7%, /home 64%) — loại trừ ENOSPC làm nghẽn ghi log.
- **Kết luận T5:** cell đóng băng (host-side) ~11:16:23Z; reboot 11:31:24Z là host khởi động lại cell. Từ góc nhìn VM, #209 "chết" thực chất ~11:16:23Z — đuôi mù freeze-frame ~0 s. T5 trình CẢ HAI khung (naive 901 s theo btime + freeze-frame ~0 s) vì btime là mốc chết chính thức theo lệ đứng; verdict KĐDK đứng ở cả hai khung nên không phụ thuộc vào việc parent chọn khung nào. **Khác #206:** sampler #206 chết trước reboot 20 phút do "sự kiện runtime" (chỉ sampler + watcher chết, VM còn viết log sau đó); ở #209 TOÀN BỘ cell im lặng — mẫu mới, T9-250/host-side theo dõi (có lặp lại trên #210 không?).

### 2e. Đối chiếu T9-250 — KHỚP TỪNG SỐ (pin #208 + #209)

- T9-250 công bố `t9-250-pin208.out` + `t9-250-pin209.out` (script `t9-250-pin208.py` / `t9-250-pin209.py`). T5 tính độc lập bằng script riêng (`t5-250-pin.py`, **68 PASS/0 FAIL**) TRƯỚC khi đọc file out của T9: **n=78/78/78/78, CEIL 0/0/18/18, runs []/[]/[4,2,11,1]/[4,2,11,1], maxbal 6.035.260/6.035.260/6.443.824/6.443.824, minavail 356.064/354.764/338.832/338.900, mẫu cuối 4.288.516/4.288.516/6.314.676/6.314.676, gap 2.155.308/2.155.308/129.148/129.148, max-rise 331.688/337.052/259.624/259.624, max-fall −1.808.408/−1.808.408/−1.114.112/−1.114.112, last-pair-rise 200.068/200.068/80.692/80.692, đuôi naive 3/6/901/904 s, off40 43/46/941/944 s, tái ghim 390/384/30/30 s, burst 50.123,4/46.854,5/137,2/136,8 kB/s, bal≥6M 1/1/45/45, <512k 2/3/29/29, <300k 0/0/0/0 — KHỚP TỪNG SỐ với `t9-250-pin208.out` + `t9-250-pin209.out`** (cùng script phân tích, cùng nguồn log — T5 đếm lại độc lập từng con số trước khi đọc file out của T9; xem §7).
- **T9-250 CHƯA nộp LIMITS lúc T5 đóng cờ** (chỉ có `docs/PHASE9_ROUND250_T7_LIMITS.md` trong docs lúc ~12:27Z) — verdict pin-cuối/E-247 của T9 trong LIMITS của họ chưa có; T5 trình verdict đề xuất của mình ở §2/§3, parent/T10 đối chiếu khi T9 nộp cờ.
- **Ghi chú nhỏ về nhãn trong file out của T9:** `t9-250-pin208.out`/`t9-250-pin209.out` ghi header "== T9-249 main/live ==" — NHÃN ĐÚNG (log là của T9-249, sampler kiếp 2 trên #208/#209); số liệu đúng. (Khác lỗi nhãn "T9-247" trong pin207.out đợt trước — lần này T9 ghi đúng.)

## 3. E-247 — LẦN GHÌM #11 TRÊN #209 — ĐỀ XUẤT (T9-250 phán chính, parent quyết)

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242 — T5 áp nguyên văn)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ 31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN). Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1 trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần).

### 3a. Trên #208 — KHÔNG có lần ghìm mới

- **0 mẫu CEIL trong 156 mẫu (78 main + 78 live); max 93,66% CEIL — chưa chạm trần lần nào.** Mẫu duy nhất ≥6M là mẫu đầu 08:40:24Z (6.035.260), balloon xả ngay −1.808.408 kB trong 1 phút sau đó. Không có chuỗi CEIL liên tiếp nào trên cả hai sampler — không thỏa chuẩn lần ghìm ở bất kỳ điểm nào.

### 3b. Trên #209 — 4 RUN CEIL, 18 MẪU, RUN DÀI NHẤT n=11 — ỨNG VIÊN LẦN GHÌM #11

**DỮ KIỆN MỚI VƯỢT FREEZE T9-249:** T9-249 đóng băng 10:35:18Z nên chỉ thấy run n=4 (10:27–10:30Z) và ghi "T9-250 phán khi #209 chết". Log sống tiếp tục tới 11:16:23Z cho thấy **thêm 3 run nữa** — hồ sơ đầy đủ của #209 (cả hai sampler GIỐNG HỆT từng mẫu, từng load1):

| Run | Khoảng (main / live) | n | load1 (main) | B2 spike trong run | Xả sau run |
|---|---|---|---|---|---|
| 1 | 10:27:21–10:30:22Z / 10:27:20–10:30:20Z | **4** | 1,04–1,10 | **0** | 10:31:22Z/20Z → 6.247.216 (SAG) |
| 2 | 10:48:22–10:49:22Z / 10:48:20–10:49:20Z | **2** | 1,09–1,20 | **0** | xả ngay sau (10:50:22Z dưới trần) |
| 3 | 10:55:22–11:05:23Z / 10:55:20–11:05:20Z | **11** | 1,06–3,46 | **18** (chỉ 11:04:03–11:05:59Z) | 11:06:23Z → 6.050.608 |
| 4 | 11:13:23Z / 11:13:20Z | **1** | 1,10 / 1,20 | **0** | 11:14:23Z → 6.378.288; 11:15:23Z → 6.233.984 |

- **Tổng hồ sơ: 18 mẫu CEIL trong 4 run (4+2+11+1), tất cả bal = 6.443.824 = 100,00% CEIL đúng từng kB, cả hai sampler.** Balloon DÍNH đúng trần (không dao động gần trần như #196), xả hẳn sau mỗi run (cùng mẫu #195: xả hẳn sau ghìm mà vẫn chấp nhận).
- **Run 3 là run dài nhất (n=11, 10:55:22–11:05:23Z):** 11 mẫu LIÊN TIẾP cả hai sampler, bắt đầu lúc máy khá nhàn (load1 1,06–1,21 trong 6 mẫu đầu 10:55–11:00Z, 0 B2 spike tới 11:03Z), rồi tải tăng dần (1,85 → 2,56 → 2,87 → 2,91 → 3,46; spike 11:04:03Z trở đi, top comm bash pid 162170 ~15–17% CPU + privsep-test-fu 54,5% lúc 11:06:19Z — công việc đóng đợt của vòng lặp) mà balloon VẪN DÍNH trần — **đúng mẫu đính chính #195 ở T9-243 §3: "ghìm chịu được tải, không phải chỉ ghìm lúc máy nhàn"** (hồ sơ đầy đủ #195: load1 toàn run 1 là 0,00–2,86; "Máy hoàn toàn nhàn" trong (f)-242 đúng cho 33 mẫu tại freeze).
- **So với tiền lệ chấp nhận:** run 3 (n=11) VƯỢT ngưỡng 10 mẫu lúc freeze của #194 (parent chấp nhận (f)-241 với hồ sơ đầy đủ 31+5); tổng hồ sơ 18 mẫu thấp hơn #194 (31+5=36) và #195 (65+dip3+run5) nhưng cao hơn hẳn #192 (3×n=1, bị bác); cấu trúc nhiều run + dip + xả giống hồ sơ #194 (31+5) và #195 (65+dip3+run5).
- **Caveat nêu rõ để T9-250/parent cân (T5 không giấu):** (i) load1 lúc run 3 bắt đầu là 1,06–1,21 — KHÔNG nhàn tuyệt đối như 33 mẫu đầu của #195 (0,00–0,38); theo nghĩa chặt của T9-249 §4.2 (flag cả load1 1,04–1,10 của run 1 là "không hoàn toàn nhàn"), không run nào của #209 đạt chuẩn nhàn chặt; (ii) tổng hồ sơ 18 < 36 của #194; (iii) các run bị ngắt bởi xả (không phải 1 run dài duy nhất như #195). Nếu parent áp chuẩn nhàn chặt cho TỪNG mẫu thì run 3 không đủ; nếu parent áp đính chính #195 ("ghìm chịu được tải" — nhàn chỉ cần ở lúc bắt đầu run) thì run 3 đủ.
- **Đề xuất của T5 (đối chiếu, T9-250 phán chính): GHÌM #11 TRÊN #209 — ĐỀ XUẤT**, căn cứ chính là run 3 (n=11 liên tiếp, cả hai sampler, dính đúng CEIL, giữ qua tải tăng — theo đính chính #195), hồ sơ tổng 18 mẫu/4 run làm bối cảnh củng cố. **Tổng lần ghìm 10 → 11 nếu parent chấp nhận.** E-247 VẪN MỞ (T5 không tự đóng E-247).

### 3c. Tổng lần ghìm — 10 (GIỮ nếu parent bác #11; 11 nếu chấp nhận)

- Chuỗi ghìm quan sát được tới nay: #176/#177/#178/#180/#187/#194/#195 + #199 thứ 8 + #200 thứ 9 + **#206 thứ 10 — parent đã CHẤP NHẬN ở (f)-248**. E-247 VẪN MỞ (parent (f)-249: tổng GIỮ 10, E-247 VẪN MỞ — T5 không tự đóng E-247).

## 4. Fold — kiểm lần thứ 36, FOLD GIỮ #17 (ledger KHÔNG đổi); libevent ĐẾM ĐƯỢC lần 36

Live ledger lúc fold (~12:27Z): `/var/lib/hatch/os-intent/ledger.jsonl`, 3.107 B, md5 `ff0cbd72` — **BYTE-IDENTICAL với ledger-now-249.jsonl**; ts **1796433683** (= 2026-12-05T01:21:23Z — KHÔNG ĐỔI so với fold-249; replay #208/#209 KHÔNG CHẠY cũng không đổi ts, như #198/#199/#200/#205/#206/#207), added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #17: so sánh tập added 250 vs 249 = bằng nhau từng gói và cùng thứ tự, removed [] cả hai), sha256 field VẮNG trong JSON. Fold trên bản sao (snapshot → fold, tái tạo từ định dạng `install <added joined by space>\nremove <removed joined by space>\n` của fold-249.out): fold output **byte-identical với fold-249.out** (2.686 B, md5 `6d9c3c49`); re-fold byte-identical (xem `hidden_files/round250-t5/fold-250.out`, `fold-250-2.out` (= fold-idem), `ledger-now-250.jsonl`). Tự kiểm phương pháp: tái tạo fold từ ledger-now-249.jsonl cho đúng md5 `6d9c3c49` — KHỚP. **Ledger SỐNG QUA 2 reboot #208→#209→#210** (md5 không đổi — `/var/lib/hatch` persistent, khác với `/var/log/dpkg.log` bị reset theo boot).

**Ts ledger KHÔNG ĐỔI 1796433683** và **tập added không đổi** — không có trạng thái ledger mới; theo tiền lệ T5-228, **đây KHÔNG phải fold mới — FOLD GIỮ #17**. T5 ghi rõ cả hai số (ts không đổi + tập không đổi) để parent/T10 đối chiếu — không giấu ts sau lưng fold output (fold output không chứa ts nên byte-identical).

**Ghi chú đếm:** T5 đếm theo số lần kiểm (249 = lần 35, **250 = lần 36**); số fold (#17) theo trạng thái ledger; cả hai đều ghi rõ để parent/T10 đối chiếu. **Chuỗi repair toàn cục GIỮ 12** (không có sự kiện repair nào trên #208/#209 — ledger ts không đổi; replay #210 chạy sau khi T5 đo ledger — xem §7).

## 4b. libevent + quan sát RAM-min (quan sát, KHÔNG phán)

- **libevent-2.1-7 trên #210: ĐẾM ĐƯỢC — lần 36 (số đứng 35 → 36).** `apt-cache policy libevent-2.1-7` trên #210 trả về **đúng dạng** (2 lần độc lập, cùng kết quả): `Installed: (none) / Candidate: (none) / Version table:` (trống) — đây LÀ lần xác nhận NO candidate đúng phương pháp (T5-248 §5: đo trên cell ĐÃ PROVISIONING), khác hẳn #208 (stdout RỖNG — gói hoàn toàn chưa biết, không đếm được). Cell #210 đã provisioning lúc đo (~12:27Z): lists **34 entry thật**, cache **175 .deb**, dpkg.log **1.519 dòng** (replay đã xong — xem §7), không tiến trình apt/dpkg nào đang chạy. Corroboration: `libevent-2.1-7t64` (tên thật trên noble) **ĐÃ CÀI 2.1.12-stable-9ubuntu2.3** (`dpkg-query` = installed) — giải thích vì sao tên cũ không còn candidate (đổi tên t64).
- **RAM-min đợt 249 (cửa sổ đầy đủ — quan sát):** minavail #209 = **338.832 kB** (main, @10:56:22Z, bal CEIL, load 1,21) / **338.900 kB** (live, @10:56:20Z, bal CEIL, load 1,21) — **KHÔNG phải kỷ lục** (cao hơn kỷ lục mới 163.380 kB (live, (f)-248) 175.452 kB main / 175.520 kB live; cao hơn cả kỷ lục cũ 180.792 kB). Cả hai mẫu đều trong run CEIL n=11 (10:55–11:05Z) — RAM thấp nhất đúng lúc balloon dính trần lâu nhất. Bands RAM<512k: main 31 mẫu (2 #208 + 29 #209), live 32 mẫu (3 #208 + 29 #209); <300k: 0/0. Max avail cửa sổ đầy đủ đợt 249: 3.325.240 kB main / 3.325.104 kB live (@08:48:25Z, #208 — KHÔNG ĐỔI so với bản frozen, max nằm trong tập frozen). T5 CHỈ GHI NHẬN, KHÔNG tuyên kỷ lục — T9-250 §2 đồng thuận từng số (xem §5).
- **Cache sống qua reboot — số của watcher (T5 không tự đo):** cache #208 = **0 .deb** (watcher-249 init + mọi poll); cache #209 = KHÔNG QUAN SÁT ĐƯỢC (không watcher/T01 trên #209 — T5 ghi rõ, không suy đoán); cache #210 = **175 .deb** (T5 đo trực tiếp lúc fold ~12:27Z, sau khi replay xong). Tương quan đứng: 5 boot cache-175 (#199/#204/#205/#206/#207) đều có replay chạy; 4 boot cache-0 (#196/#201/#202/#208) đều không có replay lúc đo; #209/#210 chờ T01-250/T56-250 đối chiếu thêm (xem §7).

## 5. B2 #59 (249, HOÀN CHỈNH) + live-check #67 (249, HOÀN CHỈNH) — đếm độc lập, KHỚP T9

Theo tiền lệ T5-249 §5 (hoàn chỉnh số đợt trước từ log sau freeze): B2 #59 / live-check #67 là số ĐÔNG BANG đợt 249 lúc T9-249 freeze (483 spike / 114 mẫu) — nay hoàn chỉnh từ log sống tới lúc sampler/b2watch dừng (11:16:23Z/11:12:15Z).

### 5a. B2 #59 (đợt 249, cửa sổ đầy đủ [08:35:51Z, 11:35:51Z]) = 548 spike — HOÀN CHỈNH (quan sát được)

- Nguồn: log T9-249 `b2-spikes.log` (live, không phải FROZEN) — **548 spike** (frozen 483 + 65 sau freeze). Script đối chiếu: T5 đếm độc lập từ log gốc (read-only, trước khi đọc file out của T9-250) — KHỚP TỪNG SỐ với `t9-250-b2-249full.out`.
- Theo giờ: 08:xx **127**, 09:xx **304**, 10:xx **64**, 11:xx **53**. Theo top comm: chrome **245**, WebKitWebProces **76**, hatch **58**, MainThread **43**, python3 **39**, bash **39**, ffmpeg **19**, find **19**, privsep-test-fu **8**, ffprobe **1**, npm **1**. `ps still top` = 0. Theo boot: **#208 425**, **#209 123** (tổng 548 — KHỚP). Spike đầu 08:42:42Z, cuối 11:12:15Z; load1 max (watcher) **9,91** (số của T9-250).
- **Đối chiếu T9:** T9-250 `t9-250-b2-249full.out` (total 548; by hour 127/304/64/53; by top comm chrome 245 / WebKitWebProces 76 / hatch 58 / MainThread 43 / python3 39 / bash 39 / ffmpeg 19 / find 19 / privsep-test-fu 8 / ffprobe 1 / npm 1; by boot 425/123; ps still top 0) — **KHỚP TỪNG SỐ**.
- **Caveat (ghi rõ, như #58):** (i) Đầu đợt mù 4m33s (08:35:51–08:40:24Z, b2watch chưa chạy); (ii) khe reboot 09:57:31–09:59:20Z (109 s, b2watch chết theo reboot, khởi động lại bằng tay) — spike trong khe (nếu có) không quan sát được; (iii) b2watch dừng ghi 11:12:15Z — spike 11:12:15–11:35:51Z (nếu có) không quan sát được (cell đóng băng ~11:16:23Z, xem §2d); 548 là số spike QUAN SÁT ĐƯỢC, không phải số đã chứng minh đầy đủ; (iv) 65 spike sau freeze gồm bash 39 + privsep-test-fu 8 (công việc đóng đợt 11:04–11:06Z) — lần đầu bash lọt top comm của B2.
- **B2 #60 (đợt 250, ĐÔNG BANG): TBD** — T9-250 chưa freeze lúc T5 đóng cờ; T5-251/T9-251 hoàn chỉnh từ log T9-250 sau freeze theo tiền lệ.

### 5b. Live-check #67 (đợt 249, cửa sổ đầy đủ) = KHÔNG ĐẠT — HOÀN CHỈNH

- Live 156 mẫu trong cửa sổ đợt 249 (frozen 114 + sau freeze 42, 10:35:20–11:16:20Z); max avail **3.325.104 kB** (#208 @08:48:25Z) = **52,9% GUARD** (6.291.456 kB — KHÔNG ĐỔI so với bản frozen, max nằm trong tập frozen). **0/156 mẫu ≥ GUARD.** **Tổng live = 6.732 + 156 = 6.888** (sau khi hoàn chỉnh #67).
- **Đối chiếu T9:** T9-250 `t9-250-live-analyze-249full.out` (n=156, first 08:40:25Z last 11:16:20Z; #208 n=78 min 354.764 max 3.325.104 ceil 0 guard 0 <512k 3 bal≥6M 1; #209 n=78 min 338.900 max 2.524.076 ceil 18 guard 0 <512k 29 bal≥6M 45) + `t9-250-analyze-249full.out` (main: #208 n=78 min 356.064; #209 n=78 min 338.832 ceil 18 <512k 29) — **KHỚP TỪNG SỐ** (T5 đếm độc lập từ log gốc trước khi đọc file out của T9).
- **Caveat:** live 11:16:20–11:35:51Z không quan sát được (sampler dừng theo cell đóng băng §2d; sampler mới T9-250 chỉ chạy từ sau khi mở đợt, trên #210) — 156 là số mẫu QUAN SÁT ĐƯỢC.
- **Birefnet: 0 WOULD-FIRE, tổng FIRE GIỮ 2** (không có `birefnet-trigger.log` trong `autotrigger-live/round249-t9/`; 156/156 mẫu live đợt 249 đều `trigger=watch consec=0` — kiểm trực tiếp).
- **Live-check #68 (đợt 250, ĐÔNG BANG): TBD** — như B2 #60.

## 6. W1 / DECODE — kiểm gate trước mọi lần ghi + 0 VI PHẠM (gate chặn đúng 1 lần + chờ 2.221 s)

**W1: 0 CỬA quan sát được bởi T5. DECODE: 1 CỬA (chủ cửa P3-250 — driver, xem dưới). T5-250 tự báo: 0 vi phạm.** T5-250 KHÔNG tự phán vi phạm thay parent — mọi ứng viên (nếu có) thuộc parent/T10 phán; T5 chỉ ghi đủ mốc giờ để parent phán.

- **Gate kiểm trước mọi lần ghi — 11 đường** (quy tắc (h)-234 + (i)-230 + bài học F-235-T5-1/F-244-T5-1/F-244-T5-2/F-246-T5-1/F-247-T5-1/F-248-P1-2/F-248-P1-3): `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE` (goal), `repo-1/hidden_files/W1-ACTIVE`, `hidden_files/round250-t4/W1-ACTIVE`, `hidden_files/round250-t01/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` (goal), `repo-1/hidden_files/DECODE-MEASURING`, `hidden_files/round250-t4/DECODE-MEASURING`, `hidden_files/round250-t01/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`, `hidden_files/round250-p3/DECODE-MEASURING` (đường P3 — chủ cửa DECODE). **KHÔNG pipe gate-check qua tail/head với `&&`** (bài học đứng F-248-P1-2/3 — T5 kiểm trực tiếp bằng vòng `for` + `[ -e ]`, không pipe).
- **Dòng thời gian gate đợt này (giờ wall):**
  - 11:39–11:47Z: đọc nguồn (aggregate/GAP/T5-249/T9-249/T56-249/T01-249/T4-249 — chỉ đọc, không ghi); mọi kiểm gate trong lúc đọc đều VẮNG (không ghi gì nên không cần ghi lại từng lần).
  - **11:48:37Z: kiểm — `hidden_files/DECODE-MEASURING` HIỆN** (P3-250 driver lên marker 11:47:45Z) → KHÔNG viết gì — **gate đã chặn đúng lần 1** (cùng mẫu F-247-T5-1/F-248-T5: kiểm là điều kiện dừng lệnh; T5 chuyển sang vòng chờ thay vì ghi).
  - 11:48:37–12:25:48Z: vòng chờ (kiểm mỗi 60 s, background proc_03ac8a95d7e6) — marker VẪN HIỆN, 0 lần ghi. **Chờ 2.221 s = 37m01s** (cùng mẫu T5-249 chờ 2.341 s ở đợt 249).
  - **12:25:48Z: marker GỠ** (vòng chờ báo GATE-CLEAR) → kiểm lại 12:26:09Z: 11 đường VẮNG → viết script pin + chạy (SẠCH — 68/68 PASS). Kiểm lại 12:26:37Z: VẮNG → viết script verify-replay + chạy (SẠCH — 30/30 PASS). Kiểm lại 12:26:57Z: VẮNG → viết script fold + chạy (SẠCH — 15/15 PASS). Kiểm lại 12:28:14Z/12:28:42Z/12:29:21Z: VẮNG → viết LIMITS này (3 lần append) + `.done` + paths (SẠCH — xem mốc ghi cuối file).
- **Cửa DECODE đợt 250 (chủ cửa P3-250):** marker lên 11:47:45Z (driver-250.log "MARKER DECODE-MEASURING DAT (driver-250 bat dau, go khi TOAN BO driver xong)"), gỡ ~12:25:48Z — tổng ~38m03s. T5 không ghi gì trong cửa. Chi tiết smoke/driver (mốc S1/D1, số file trong cửa) thuộc P3-250/T4-250/T10-250 — T5 chỉ ghi mốc marker quan sát được.
- **0 lần ghi nào của T5 trong cửa DECODE/W1 đợt này.** Daemon T9-250/T56-250 append theo cadence (ram-sampler/b2watch/watcher trên #210) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5. Watcher-249 bỏ qua 79 dòng poll trong cửa DECODE đợt 249 theo lệ đứng — không phải lần ghi của T5 (xem T5-249 §1a).
- **Không có F-250-T5-x nào.** Không tự phán vi phạm thay parent.

## 7. Nguồn đợt này — aggregate-249 + GAP §177; reboot #29 TRƯỚC đợt; đối chiếu chéo; #210 đã provisioning

- **Aggregate-249 KHÔNG đổi trong lúc T5 làm việc** (kiểm md5/size lúc 12:27Z và lúc đóng cờ: 124.899 B / `42713c97`, 365 dòng — KHÔNG đổi).
- **GAP ĐỔI trong lúc T5 làm việc — hợp lệ:** 1.912.569 B / `9fa56c74` lúc mở → **1.935.661 B / `73e4daa7`** lúc đóng cờ (+23.092 B — T01-250 append **§177** lúc ~12:26Z, trích §14.2-249 bản parent thật + số đếm ADOPTED (q)-249; đuôi GAP ghi rõ nguồn "§14.2-249 bản parent THẬT (aggregate-249 124.899 B / `42713c97`, 365 dòng..."). T5 xác minh trực tiếp đuôi GAP (§177) — đúng nguồn parent thật.
- **Reboot #209→#210 lúc 11:31:24Z, TRƯỚC khi mở đợt 4m27s, lần thứ 29** (theo chuỗi #208→#209 lần 28 — T01-250 §4 xác nhận số thứ tự trong LIMITS của họ khi có; T5 kiểm trực tiếp btime 1796643084 + boot_id `04048042-…` lúc đóng cờ). #209 sống 5.633 s (09:57:31Z → 11:31:24Z); #210 là boot hiện tại. **4 daemon pid T9-249 kiếp 2 (sampler main/live, b2watch, driver — xem §2d) ĐÃ CHẾT cùng reboot/đóng băng** (T9-250 spawn sampler/b2watch/driver mới trên #210 — T5 chỉ ghi nhận, không phán cơ chế; bàn giao (m)-249 "T9 daemons gen-2 vẫn chạy — T9-250 kill trước" đã lỗi thời vì reboot 11:31:24Z giết daemon trước khi T9-250 spawn).
- **#210 — QUAN SÁT (KHÔNG PHÁN VERDICT — thuộc T5-251/T56-250):** replay os-intent ĐÃ CHẠY và XONG trong lúc T5 làm việc: T5 quan sát trực tiếp 11:42Z apt-get đang cài xfonts-scalable (load1 9,97), dpkg.log tăng 1.451 → 1.464 dòng trong 20 s; tới 11:47:41Z dpkg.log **1.519 dòng md5 `d268172c`** (số dòng == fingerprint #205/#206/#207 — md5 khác do timestamp cài khác nhau, như lệ đứng), cache **175 .deb**, lists **34 entry thật**, 0 tiến trình apt/dpkg lúc đo 12:27Z. T56-250 watcher-250 (replay-watch-250.log) + POSTBOOT #210 (t56-postboot-poll0-04048042.log) đang chạy — T5 không phán Replay/POSTBOOT #210, chỉ ghi quan sát để T56-250/T01-250 đối chiếu.
- **Đối chiếu chéo:** T9-250 `t9-250-pin208.out` + `t9-250-pin209.out` (T5 đếm độc lập **68/68 PASS, KHỚP TỪNG SỐ**, §2e); T9-250 `t9-250-b2-249full.out` + `t9-250-live-analyze-249full.out` + `t9-250-analyze-249full.out` (T5 đếm độc lập từ log gốc **KHỚP TỪNG SỐ**, §5 — B2 548, live 156, tổng live 6.888); T56-249 LIMITS §1 (watcher-249: dpkg 2 dòng md5 `108bac3c`, cache 0, lists 5, POSTBOOT #208 FAIL đề xuất — T5 kiểm lại từng số từ log gốc: 69 poll viết + 4 dòng header, §1a); T4-249 LIMITS §F-249-T4-18 + stats-249-out.txt + poll-t4.log (dpkg 2→2 cả 136 poll; check-only #209 FAIL — T5 kiểm lại từng số từ log gốc, §1b); T5-249 LIMITS §1/§2/§7 (Replay #207 FULL + pin #207 KHÔNG GHIM đã được parent chấp nhận ở (f)-249; #208 trần + #209 quan sát — T5-250 kiểm lại toàn bộ, khớp từng số, trừ 1 đính chính: maxbal #208 93,66% không phải 93,65% (§2a)); T01-249 LIMITS §3/§4 (bằng chứng đóng băng #208 trần + reboot lần 27/28 + đồng hồ tường nhanh ~33 s — T5 kiểm lại từng số, khớp); T9-242/T9-243 LIMITS §3 (tiền lệ ghìm #194/#195 + đính chính load1 "ghìm chịu được tải" — T5 trích nguyên văn ở §3b); T9-249 §4.2 (run CEIL n=4 trên #209 lúc freeze — T5 MỞ RỘNG thành hồ sơ đầy đủ 18 mẫu/4 run từ log sống, §3b).
- **T9-250 chưa nộp LIMITS lúc T5 đóng cờ** (không có `docs/PHASE9_ROUND250_T9_LIMITS.md` lúc ~12:27Z — T9 mới công bố `t9-250-pin208.out` + `t9-250-pin209.out` + 3 file `*-249full.out`; verdict pin-cuối/E-247 của T9 trong LIMITS của họ chưa có — parent/T10 đối chiếu khi T9 nộp cờ). P3-250/P4-250/T4-250/T2-250/T56-250/T01-250/T7-250/T8-250 chưa nộp LIMITS lúc T5 đóng cờ ngoài cửa DECODE §6 (chỉ T7-250 đã nộp lúc ~12:27Z); nếu các luồng mở cửa sau đó thì không liên quan tới các lần ghi của T5.
- **Ghi chú đếm:** T5 đếm pin theo 2 sampler T9-249 (không có sampler thế hệ thứ ba trên #208/#209 — T9-250 chỉ chạy sampler trên #210); UNION n=156 cho mỗi boot (không phải 238 như #207 — #208/#209 mỗi sampler chỉ 78 mẫu).
- **Nợ chuyển tiếp (không phải của T5):** (m) #208 + #209 FINAL → T2-250; CA #81 (run 22eb6192) → T7-250; Replay #210 + POSTBOOT #210 → T56-250/T5-251; survey #210 → T01-250; pin #210 lúc chết → T9-251; E-247 lần ghìm #11 → T9-250 phán chính, parent quyết; anomaly đóng băng ~11:16:23Z → T9-250/host-side theo dõi (có lặp lại trên #210 không?); B2 #60 + live-check #68 (đợt 250, ĐÔNG BANG) → T9-251/T5-251 hoàn chỉnh.

## 8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND250_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND250_T5_LIMITS.md.done`, 0 B) + `hidden_files/round250-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round250-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round250-t5/` (`t5-250-pin.py` + `t5-250-pin.out` 68 PASS/0 FAIL, `t5-250-verify-replay.py` + `t5-250-verify-replay.out` 30 PASS/0 FAIL, `t5-250-fold.py` + `t5-250-fold.out` 15 PASS/0 FAIL + `fold-250.out`/`fold-250-2.out` (= fold-idem) + `ledger-now-250.jsonl`).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round250-t5/stage-note-250.txt`.
- Kiểm ổn định sau khi ghi: aggregate-249 + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
