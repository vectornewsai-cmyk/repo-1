# PHASE9_ROUND270_T9_LIMITS.md — T9-270 (sampler / daemon / pin / ENOSPC / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-270)

- **Pin #249 = KĐDK (T9-270 phán FINAL, NHẤT TRÍ với T5-270).** Hai phương pháp độc lập (script pin T9 + analyzer T5) KHỚP TUYỆT ĐỐI từng số. **ĐÍNH CHÍNH QUAN TRỌNG: CEIL run #249 = 5 mẫu (04:44:26–04:48:26Z), KHÔNG phải 3 mẫu** — T9-269 §6 + (f)-269 + brief T9-270 đều ghi "3 mẫu 04:46:26–04:48:26Z" là SAI (T9-269 kiểm lúc 04:49:05Z chỉ nhìn 3 mẫu cuối); grep trực tiếp log thô cả hai sampler cho 5 mẫu (04:44/04:45/04:46/04:47/04:48Z) — T5-270 §6d(1) xác nhận cùng đính chính.
- **RAM-min 269 ĐẦY ĐỦ = 244.820 main / 269.316 live (112/112 mẫu)** — KHỚP T5-270 TUYỆT ĐỐI; KHÔNG KỶ LỤC. **B2 #79 ĐẦY ĐỦ = 449 spike** (KHÔNG ĐỔI so với đóng băng — 0 spike sau FREEZE). **Live #87 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 9.544.**
- **ENOSPC #251 = 0 (đủ 3/3 điểm). ENOSPC #250 = KHÔNG CÓ DỮ LIỆU** (0/3 điểm, không driver nào chạy trên #250).
- **RAM-min 270 ĐÓNG BĂNG = 612.080 main / 449.188 live (106/106 mẫu). B2 #80 ĐÓNG BĂNG = 598 spike. Live #88 ĐÓNG BĂNG = KHÔNG ĐẠT, tổng 9.650.** (xem §6b/§7b — freeze chạy 10:36:35Z, gate CLEAR, rc=0; W270 gãy làm 2 bởi #71, khe mù 104 s main / 117 s live.)
- **Daemon lan 270 chết theo #71 (10:29:52Z) — KHÔNG chết giữa đời #251; lan 270b ĐANG CHẠY trên #252** (6 tiến trình incl. driver-252, relaunch 10:32:10–10:32:15Z, gate CLEAR, mẫu đầu main 10:32:10Z). Lan 269b chết theo #69 (04:52:37Z) — KHÔNG chết giữa đời #249 (khác mẫu lan 268f/lan 4).
- **Sampler v2 270 CHẠY** (early-rate long+a 14/17 = 82,4%; `SAMPLER270-ON` 09:12:12Z).
- **Gate b2watch 270: 0 cửa W1 tới FREEZE — "0 lọt, CHƯA chứng minh chặn thành công"** (không có poll nào cần chặn; lần kiểm chứng chặn-thành-công gần nhất vẫn là 266, 81 poll).
- **DECODE-270: T9 0 file ghi tay trong các cửa.** 1 dòng daemon-append (`b2-spikes.log`, MTIME trong D1a) — caveat 0 F theo tiền lệ (7)-264/(n)-269, ghi rõ ở §8/§12.
- **/tmp WIPE #17 sau #70** (đếm trực tiếp).
- **BẢN FINAL** — nộp sau FREEZE ~10:35:51Z; §6b/§7b đã điền số đóng băng (RAM-min 270 = 612.080 main / 449.188 live; B2 #80 = 598 spike; live #88 = KHÔNG ĐẠT, tổng 9.650); `.done` tạo lại sau lần sửa LIMITS cuối cùng (theo mẫu T9-269 §15 + T4-269 (p)(15)). **Reboot #71 (#251→#252, 10:29:52Z) xảy ra ~6 phút TRƯỚC FREEZE** — lan 270b + driver-252 relaunch ngay sau đó (xem §3d/§10/§11); /tmp WIPE #18 sau #71 (đếm trực tiếp).

## §1. Sampler v2 — CHẠY (early-rate 14/17 = 82,4%); (A) thuộc P3

- **Early-rate long+a (D1a, trên #251) = long 8/10 + a 6/7 = 14/17 = 82,4% > 15%** → `SAMPLER270-ON` tạo **09:12:12Z** (P3-270 `early-rate270.log`: "QUYET: CHAY sampler v2 cho b/c/d (vuot 15%)"; "09:12:12 watcher ket thuc"). Birth trên đĩa `SAMPLER270-ON` = 09:12:12.438Z.
- **(A) 270:** thuộc P3-270 — P3 chưa nộp LIMITS lúc T9 chốt v1 (chỉ có `decode-scan270-out.txt` + `early-rate270.log`); T9 không phán thay.
- **Chuỗi BẬT đề xuất: 3 (269) → 4 (270)** — lần thứ tư liên tiếp BẬT (266: 58,8%; 268: 88,2%; 269: 83,3%; 270: 82,4%). Parent phán FINAL.

## §2. b2watch gate — 0 cửa W1 tới FREEZE; "0 lọt, CHƯA chứng minh chặn thành công"

- **Gate chạy trên lan 270** (`round270-t9/b2watch-gated.sh`, kế thừa từ 269 — gate mọi poll bằng W1-ACTIVE tại 6 đường: `~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `round270-t4/W1-ACTIVE`, `round269-t4/W1-ACTIVE`, `round268-t4/W1-ACTIVE`, `round267-t4/W1-ACTIVE`; khi marker PRESENT thì KHÔNG ghi spike nào cả — chỉ đếm trong bộ nhớ, flush 1 dòng GATE-SUPPRESSED sau khi marker dọn).
- **W1-270: 0 cửa tới FREEZE (10:35:51Z) — FINAL.** T4-270 poller chạy từ 08:54:51Z (poll 45 s, deadline 11:00:00Z, ngân sách 3 attempt); gate chưa mở — poll #69 09:46:48Z: blockers=3, lock đang giữ bởi t56-round270 (pid 181635, port 5490). Poller chết theo #71 (poll cuối #124 10:30:03Z trên #251), RESUME trên #252 10:32:00Z ("BOOT-DOI RESUME poll #124", 39eb89b3 → 0a46ad2b); poll #130 10:35:46Z: blockers=0, load1 0,55, postboot_exit=1, t5flag chưa có — gate vẫn chưa mở, **0 attempt tới FREEZE**. Các cửa W1 (nếu mở sau FREEZE, trước deadline T4 11:00:00Z) thuộc T4 phán FINAL — T9 chốt số W1-270 ở FREEZE.
- **Hệ quả:** 0 spike trong cửa W1 (không có cửa); 0 poll bị chặn (không có dòng GATE-SUPPRESSED mới — tổng vẫn 3 dòng, tất cả từ đợt 266: 57+19+5 = 81 poll; xem `t9-270-full269.out`).
- **Nói chính xác (theo (o)-269):** đây là kiểm chứng "0 lọt" ở mức 0 cửa — KHÔNG phải kiểm chứng "chặn thành công" (không có poll load1 ≥ 3,0 nào trong cửa W1 để chặn, vì chưa có cửa nào). Lần kiểm chứng chặn-thành-công gần nhất vẫn là 266 (81 poll).
- **Tự báo: 0 vi phạm b2watch trong đợt 270 (tới FREEZE).** Chuỗi 0-vi-phạm W1: parent phán (đợt 269 GIỮ 0 vì có vi phạm W1 kiểu P2/T56/T8 — xem (o)-269; 270 chưa có cửa tới FREEZE nên chưa tính).

## §3. Daemon — lan 270 trên #251; lan 269b chết theo #69 (KHÔNG chết giữa đời)

### §3a. Lan 270 (0 file nohup.out — launch redirect → /dev/null; chỉ append vào log đã có + file kit tạo TRƯỚC S1)

| Lan | Boot | Relaunch | Pids (sampler / b2watch / marker-watch-cũ / marker-watch-270 / autotrigger / driver) | Mẫu main đầu (avail / balloon / load1) |
|---|---|---|---|---|
| 270 | #251 | 08:49:10–08:49:15Z | 30238 / 30512 / 30836 / 31324 / 31914 / 32482 (driver, đã done 09:33:47Z) | 08:49:11Z: 1.543.192 / 4.924.940 (76,44%) / 1,90 |

- **Gate-check trước relaunch:** 08:48:18Z + 08:49:11Z — marker CLEAR (không W1-ACTIVE/DECODE-MEASURING nào ở 6 đường; round270-t4 chưa tồn tại; P3-270 chưa mở S1 — S1 mở 08:51:37Z, sau relaunch 2 phút 22 giây).
- **Khác 269 (cải tiến):** launch với `nohup ... >/dev/null 2>&1` nên KHÔNG tạo file `*-nohup.out` nào (269 tạo `driver-249-nohup.out` 0 B + `autotrigger-269b.out` 63 B trong D1a — parent tính cả hai vào DECODE 77 F). Kit `round270-t9/` lúc relaunch chỉ có 8 file, tất cả tạo TRƯỚC S1: `START-270.txt`, `b2watch-gated.sh`, `marker-watch-270.sh`, `t9-270-driver-251.sh`, `probe-once.py` (copy), `driver-251.out`, `headroom-251-log.txt`, `marker-watch.log` (mới, append).
- **Autotrigger LIVE** (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối; log live tiếp nối `autotrigger-live/round265-t9/ram-sampler.log`; 10 mẫu live tới 08:58:15Z, kiểm trực tiếp).
- **Xác minh trực tiếp 08:49:33Z:** cả 6 tiến trình sống. **09:45Z:** 5 tiến trình daemon sống (driver đã done 09:33:47Z và thoát bình thường — không phải chết bất thường). **09:49Z:** sampler main mẫu cuối 09:49:18Z (avail 2.560.256, bal 2.559.932 = 39,72%, load1 13,56 — máy rất bận).
- **Lan 270 chết theo #71 (10:29:52Z) — KHÔNG chết giữa đời #251.** Mẫu cuối main 10:30:26Z (avail 1.596.016, bal 4.960.900 = 76,99%, load1 0,30) / live 10:30:17Z (avail 1.650.692, bal 4.890.816 = 75,90%, load1 0,17) — giờ đồng hồ CŨ, sau btime #252 10:29:52Z (đồng hồ mới) — lệch đồng hồ ≥34 s (xem §11). Ps kiểm 10:31:07Z: 0 tiến trình daemon nào còn sống (chết cùng #71, không chết dần như lan 268f). **Mẫu "chết không do reboot" KHÔNG tái phát lần thứ 3** — lan 269b và lan 270 đều sống tới khi boot chết.
- **START-270.txt** viết 08:48Z (birth trước S1); mục bổ sung lan 270 + driver CHỈ append SAU GO (bài học F-269-T9-3 — không sửa file tay trong cửa DECODE).

### §3b. Lan 269b chết theo #69 — KHÔNG chết giữa đời #249 (khác mẫu lan 268f/lan 4)

- **Lan 269b (T9-269, trên #249) chết 04:52:37Z theo reboot #69 (#249→#250).** Ghi cuối: sampler main 04:52:26Z, live 04:52:22Z, marker-watch (round265-t9) 04:52:46Z, marker-watch-269 04:53:05Z (giờ cũ, skew). Ps kiểm 08:46Z: 0 tiến trình daemon nào còn sống. **Lan 269b sống tới khi #249 chết** — KHÔNG tái phát mẫu lan 268f (chết ~00:53:06Z giữa đời #247) / lan 4 (chết ~15:51:39Z giữa đời #241). Mẫu "chết không do reboot" dừng ở 2 lần trong 2 ngày — chưa có lần thứ 3.
- **Khe mù gộp #69+#70:** mẫu cuối #249 04:52:26Z → mẫu đầu #251 08:49:11Z = **14.205 s nominal**. Trong đó: #250 sống 12.944 s (04:52:37Z–08:28:21Z) KHÔNG CÓ MẪU NÀO (không daemon, không driver — xem §10/§5); đầu mù #251 1.250 s (08:28:21Z–08:49:11Z, T5-270 §2d). Lệch đồng hồ giữa các boot chưa đo chính xác (P3 ước ~9–40 s các đợt trước) — số nominal, chưa hiệu chỉnh.

### §3c. /tmp wipe

- **WIPE #17 sau #70 — đếm TRỰC TIẾP lúc 08:46Z** (không chỉ trích tiền lệ): /tmp chỉ còn 4 thư mục socket (`.ICE-unix` / `.X11-unix` / `.XIM-unix` / `.font-unix`, đều tạo 08:28:46Z sau boot 08:28:21Z); **0 file nào còn từ trước boot**. Tổng wipe: #67 = #14, #68 = #15 (T2-269), #69 = #16 (tiền lệ, T10 chưa đếm trực tiếp), **#70 = #17 (T9-270 đếm trực tiếp — hoàn tất chuỗi xác nhận parent (p)(20)-269 yêu cầu)**.
- **WIPE #18 sau #71 — đếm TRỰC TIẾP lúc 10:32:30Z:** /tmp chỉ còn 4 thư mục socket (`.ICE-unix` / `.X11-unix` / `.XIM-unix` / `.font-unix`, đều tạo 10:30:0x sau boot 10:29:52Z); **0 file nào còn từ trước boot**.
- Ghi chú: /tmp mtime 08:35:55Z — có thao tác tạo/xóa file lúc mở đợt (08:35:51Z), không còn dấu vết; không ảnh hưởng kết luận wipe (wipe là về file tiền-boot còn sót — 0 file).
- T9-270 không dùng /tmp cho dữ liệu (script + output đều trong kit `round270-t9/`); không mất gì theo wipe.

### §3d. Lan 270b trên #252 (relaunch sau #71, ~6 phút trước FREEZE)

| Lan | Boot | Relaunch | Pids (sampler / b2watch / marker-watch-cũ / marker-watch-270 / autotrigger / driver) | Mẫu main đầu (avail / balloon / load1) |
|---|---|---|---|---|
| 270b | #252 | 10:32:10–10:32:15Z | 2294 / 2305 / 2310 / 2315 / 2327 / 2330 (driver-252, mid ~10:57:15Z, close ~11:12:15Z) | 10:32:10Z: 1.345.996 / 5.232.228 (81,20%) / 1,62 |

- **Gate-check trước relaunch:** 10:32:10Z — marker CLEAR (không W1-ACTIVE/DECODE-MEASURING nào ở 6 đường; T4 poller mới resume 10:32:00Z chưa attempt; P3-270 đã xong). Launch với `nohup ... >/dev/null 2>&1` — 0 file `*-nohup.out` (như lan 270).
- **Khe mù #71:** mẫu cuối #251 main 10:30:26Z → mẫu đầu #252 main 10:32:10Z = **104 s nominal** (live 10:30:17Z→10:32:14Z = 117 s) — chính là maxgap của freeze-270.
- **Xác minh trực tiếp 10:32:30Z:** cả 6 tiến trình sống. Mẫu live đầu #252 10:32:14Z (avail 1.431.540, bal 5.232.228, load1 1,57). Tới FREEZE, #252 đóng góp n=4 mẫu/sampler vào số đóng băng (xem §6b).
- **START-270.txt:** mục lan 270b append 10:39Z (gate CLEAR — xem §12b).

## §4. Pin #249 — KĐDK (T9 PHÁN FINAL, NHẤT TRÍ T5-270)

Boot `bb895581`, chết 04:52:37Z theo #69 (sống 7.233 s). Script `t9-270-pin249.py` + xcheck `t9-270-xcheck-pin249.py` (split-based, không regex) — **KHỚP TỪNG SỐ** (xem `t9-270-pin249-death.out` + `t9-270-xcheck-pin249-death.out`); **T5-270 §2a KHỚP T9 từng số headline** (hai phương pháp độc lập + xcheck awk của T5 — xem T5-270 §6b/§6d(1)).

- **103 mẫu main / 103 mẫu live** (03:10:20Z–04:52:26Z main / 03:10:21Z–04:52:22Z live). **5 CEIL cả hai sampler (4,85%); runs [5]; run dài nhất 5.** Mẫu đầu 67,42% @03:10:20Z (bal 4.344.572, avail 910.456 main / 915.560 live, load1 5,06). Mẫu cuối **96,45% @04:52:26Z** (bal 6.215.216, gap 228.608 = 3,55%, avail 492.108, load1 0,24) / **96,45% @04:52:22Z** (avail 511.220, load1 0,24).
- Maxbal 100,00% CEIL @04:44:26Z main / @04:44:22Z live (chính mẫu đầu của run). Minavail 244.820 @04:47:26Z (bal CEIL) / live 269.316 @04:47:22Z (bal CEIL). Max-rise 329.376 kB/min cả hai (@03:30:21Z); maxfall −878.068 kB/min (T5). Cặp cuối **−1.416 kB/min (GẦN NHƯ ĐỨNG YÊN, hơi rơi)**.
- **CEIL run duy nhất: main 04:44:26Z–04:48:26Z (5 mẫu: avail 305.956/309.492/293.964/244.820/302.636, load1max 0,56) / live 04:44:22Z–04:48:22Z (avail 288.392/311.124/269.664/269.316/270.368).** Máy lặng trong lúc ghìm (cùng mẫu #199/#200/#241/#247).
- **Quỹ đạo cuối (main):** 04:43:25Z 6.417.272 (99,59%) → 04:44:26Z CEIL → 04:45:26Z CEIL → 04:46:26Z CEIL → 04:47:26Z CEIL → 04:48:26Z CEIL → 04:49:26Z 6.247.216 (96,95%) → 04:50:26Z 6.335.740 (98,32%) → 04:51:26Z 6.216.632 (96,47%) → 04:52:26Z 6.215.216 (96,45%).
- **Khung đuôi ĐÚNG (tới lúc CHẾT 04:52:37Z — khung naive = death − last, T5-269 §6d(1)):** naive 11 s main / 15 s live; off33 44/48 s; off40 51/55 s. Repin @max-rise 42 s (41,6 s): **3,78× naive / 0,95× off33 / 0,82× off40** (main) / **2,77× / 0,87× / 0,76×** (live). Burst-need 20.782,5 kB/s = **2,259× naive / 0,565× off33 / 0,487× off40** (main) / 15.240,5 kB/s = **1,657× / 0,518× / 0,452×** (live). Bound C4 = bal cuối + 9.200 × naive: **6.316.416 (98,02% CEIL)** main / **6.353.216 (98,59%)** live; trên off40: 6.684.416 (103,73%) / 6.721.216 (104,30%). Repin @last-pair = ∞ (cặp cuối đang rơi — không thể ghim lại ở tốc cặp cuối).
- **C1:** 96,45% (sát CEIL, gap chỉ 3,55%) — nhưng **GẦN NHƯ ĐỨNG YÊN (−1.416 kB/min), KHÔNG leo** (khác #241: +102.500 đang leo; khác #243: +91.056 đang leo). Balloon đã NHẢ khỏi CEIL từ 04:49:26Z (96,95%) và lơ lửng 96,45–98,32% suốt 4 phút cuối, không quay lại CEIL.
- **C2/C3: ĐỔI CHIỀU THEO KHUNG — đúng dấu hiệu KĐDK của #243.** Trên khung naive (đuôi 11/15 s): C2 ĐẠT 3,78×/2,77×, C3 ĐẠT 2,259×/1,657× (không thể ghim lại trong 11 s). Trên khung off33 (44/48 s): C2 FAIL 0,95×/0,87×, C3 FAIL 0,565×/0,518×. Trên khung off40 (51/55 s): C2 FAIL 0,82×/0,76×, C3 FAIL 0,487×/0,452×. **C4 FAIL trên mọi khung** (bound 98,02%/98,59% — gần như chạm CEIL).
- **Vì sao KHÔNG phán GHIM:** (1) Chuẩn #200 strict: mẫu cuối = CEIL đúng — #249 mẫu cuối 96,45%, KHÔNG phải CEIL. (2) Run CEIL chỉ 5, kết thúc 4 phút trước khi chết (04:48:26Z → chết 04:52:37Z); balloon đã NHẢ và lơ lửng dưới CEIL 4 phút — khác #241 (run 29, CEIL cuối chỉ 4 phút trước mẫu cuối VÀ mẫu cuối đang leo). (3) Cặp cuối gần như đứng yên — không có động lượng hướng về CEIL (khác #241/#243 đều đang leo).
- **Vì sao KHÔNG phán KHÔNG GHIM:** (1) C2/C3 lật theo khung — trên off33/off40, balloon CÓ THỂ ghim lại trong đuôi mù (repin 42 s < off40 51/55 s; thậm chí < off33 44 s ở main? — 42 < 44 main, 42 < 48 live — cả hai sampler đều CÓ THỂ ghim lại trên off33). Một verdict lật theo giả định lệch đồng hồ 33–40 s là không robust — đúng định nghĩa KĐDK (tiền lệ #243). (2) Biên lật rất mỏng: repin 42 s so với off33 44 s — chỉ thiếu 2 s (main); với lệch đồng hồ tối đa từng quan sát (~33–38 s), đuôi mù thật có thể tới 11+38 = 49 s (main) — repin 42 s nằm TRONG khoảng đó. (3) C4 FAIL trên mọi khung (98,02%/98,59%) — balloon ở quá gần CEIL lúc chết để kết luận "không thể ghim".
- **Trạng thái lúc chết (ước lượng):** đứng yên → ~96,45%; tốc tối đa 329.376 kB/min → ~97,39% (main, 11 s) / ~97,73% (live, 15 s); trên off40 → có thể vượt CEIL (main 6.495.352, live 6.517.312).
- **Kết luận: KĐDK (KHÔNG ĐỦ DỮ KIỆN).** Dữ kiện không quyết được giữa "chết ở ~96,5% đang lơ lửng" và "ghim lại thoáng qua trong đuôi mù off33/off40". **Điểm quyết cho parent (§14.2-270):** nếu parent áp khung #241 (run CEIL quan sát được + mẫu cuối sát CEIL → GHIM) thì #249 = GHIM; T5 + T9 khuyến nghị KĐDK vì (a) run chỉ 5 (so với 29 của #241), (b) run kết thúc 4 phút trước khi chết, balloon đã nhả, (c) mẫu cuối gần như đứng yên, không leo, (d) C2/C3 lật theo khung (chỉ ĐẠT trên naive, FAIL trên off33/off40). **So với #243 (KĐDK):** #249 gần GHIM hơn (có 5 CEIL quan sát được, #243 có 0) nhưng xa hơn ở hướng mẫu cuối (đứng yên vs đang leo) và C2 fail sâu hơn trên off40 (0,82×/0,76× vs 0,94×/0,90×) — cùng verdict KĐDK, lý do hơi khác.
- **E-247:** #249 run CEIL dài 5 (< 10) — không đủ chuẩn ghìm (run ≥10); **0 ghìm mới; E-247 GIỮ 21** (T5-270 §3). Parent (f)-269 đã phán E-247 +8 → 21 (quy 269).

## §5. Pin #250 — KHÔNG CÓ DỮ LIỆU; Pin #251 — SƠ BỘ

- **Pin #250: KHÔNG CÓ DỮ LIỆU** (0 mẫu cả hai sampler — không daemon, không driver trên #250 trong khoảng liên-đợt 04:52:37Z–08:28:21Z; T5-270 §2c xác nhận). Không phán GHIM/KHÔNG GHIM/KĐDK trên dữ kiện trống.
- **Pin #251 (ĐẦY ĐỦ — #251 đã chết 10:29:52Z theo #71; T5-271/T9-271 phán FINAL): 102 mẫu/sampler, 0 CEIL.** Mẫu đầu 08:49:11Z bal 4.924.940 (76,43%) / avail 1.543.192 main (load1 1,90) / 08:49:15Z avail 1.621.740 live (load1 2,23). Mẫu cuối 10:30:26Z bal 4.960.900 (76,99%) / avail 1.596.016 main (load1 0,30) / 10:30:17Z bal 4.890.816 (75,90%) / avail 1.650.692 live (load1 0,17) — giờ đồng hồ cũ, sau btime #252 (lệch ≥34 s, xem §11). Maxbal 5.585.720 (86,68%) @09:22:13Z (main) / @09:22:15Z (live) — KHỚP T5-270 §2d, không cao hơn sau 09:40:58Z. Minavail 612.080 @09:10:13Z main / 449.188 @09:10:15Z live. Load1max 15,62. Đầu mù 1.250 s (08:28:21Z–08:49:11Z); khe #71 104 s main / 117 s live. **T9-270 không phán pin #251 FINAL** (theo bàn giao (q)-269 — T9-271 phán khi có script death đầy đủ; dữ kiện đầy đủ đã có trong frozen copy `ram-sampler-270FROZEN.log` / `live-270FROZEN.log`).

## §6. RAM-min — 269 ĐẦY ĐỦ (T9-270 đếm; T5-270 KHỚP TUYỆT ĐỐI)

### §6a. RAM-min 269 ĐẦY ĐỦ = 244.820 main / 269.316 live (112/112 mẫu)

- **Main: min 244.820 kB @04:47:26Z** (bal 6.443.824 = 100,00% CEIL, load1 0,10, #249) — **THAY frozen 559.436** (−314.616 kB; mẫu trong cửa, trên #249 sau FREEZE, trong run CEIL 5). **Live: min 269.316 kB @04:47:22Z** (bal CEIL, load1 0,10) — **THAY frozen 615.432** (−346.116 kB).
- Chi tiết (từ `t9-270-full269.out`): main n=112 (02:44:16Z–04:52:26Z), maxavail 3.398.672 @03:29:21Z (54,02% GUARD), maxbal 6.443.824 (100,00%), mean 1.374.476,7, gateA 70/112, <512k 11, <300k 2, CEIL 5, ≥6M 17, load1max 10,6, maxgap 1.083 s. Live n=112 (02:44:17Z–04:52:22Z), maxavail 3.379.960 @03:29:21Z (53,72% GUARD), mean 1.374.225,4, gateA 66/112, <512k 11, <300k 4, CEIL 5, ≥6M 17, load1max 10,6, maxgap 1.084 s.
- <512k bands (main): [9, 1, 1] — band 9 là 04:40:25Z–04:48:26Z (473.420/398.068/325.872/308.972/305.956/309.492/293.964/244.820/302.636); 04:50:26Z 400.384 (1); 04:52:26Z 492.108 (1).
- Theo boot (main): #248 n=9, min 1.178.036 @02:47:17Z; #249 n=103, min 244.820 @04:47:26Z. (Live tương tự: #248 min 1.169.640 @02:47:17Z; #249 min 269.316 @04:47:22Z.)
- Sau FREEZE-269 (≥04:35:51Z, trong W269): main n=17, live n=17 — cả hai min mới đều nằm trong 17 mẫu này (run CEIL 04:44:26Z–04:48:26Z).
- **PHÁN KỶ LỤC: KHÔNG KỶ LỤC** (quy tắc parent (f)-266/(f)-268: kỷ lục đứng chỉ định nghĩa trên live 156.960 kB; RAM-min live đầy đủ 269 = 269.316 kB, cao hơn kỷ lục live tới 112.356 kB). Main 244.820 kB cũng không phải main thấp nhất từng quan sát (145.280 kB đợt 266 thấp hơn 99.540 kB). T5-270 §4 đồng ý KHÔNG KỶ LỤC; hai phương pháp độc lập KHỚP từng số (xem T5-270 §4a).
- **Khoảng mù trong W269:** đầu mù 549 s (#248, 02:35:07Z–02:44:16Z); khe #68 1.083 s nominal; khe #69+#70 14.205 s nominal (không mẫu nào trên #250). Min chỉ tính trên mẫu quan sát được.

### §6b. RAM-min 270 / B2 #80 / live #88 ĐÓNG BĂNG — FINAL (freeze chạy 10:36:35Z, gate CLEAR, rc=0)

- **RAM-min 270 ĐÓNG BĂNG = 612.080 main / 449.188 live (106/106 mẫu; cửa W270 [08:35:51Z, 10:35:51Z)).** Main: min **612.080 kB @09:10:13Z** (bal 4.461.980 = 69,24%, load1 2,61, #251); maxavail 2.755.608 @10:06:22Z (43,80% GUARD); maxbal 5.705.960 (88,55%) @10:35:10Z (#252, mẫu cuối đóng băng); mean 1.550.604,6; gateA 87/106; <512k 0; <300k 0; CEIL 0; bal≥6M 0; load1max 15,62; maxgap 104 s (khe #71: 10:30:26Z→10:32:10Z). Live: min **449.188 kB @09:10:15Z** (bal 4.461.980, load1 2,61, #251); maxavail 3.050.708 @10:06:16Z (48,49% GUARD); maxbal 5.705.960 @10:35:14Z (#252); mean 1.548.441,5; gateA 85/106; <512k 2 (bands [1, 1]); <300k 0; CEIL 0; load1max 15,62; maxgap 117 s (khe #71: 10:30:17Z→10:32:14Z).
- Theo boot: #251 n=102 (đầu 08:49:11Z, cuối 10:30:26Z, min 612.080); #252 n=4 (đầu 10:32:10Z, cuối 10:35:10Z, min 998.536 main / 1.006.864 live). **PHÁN KỶ LỤC: KHÔNG KỶ LỤC** (live 449.188 > kỷ lục 156.960; main 612.080 > main thấp nhất 145.280 đợt 266).
- **B2 #80 ĐÓNG BĂNG (270) = 598 spike** (đầu 08:50:32Z, cuối 10:24:36Z, load1max 16,00; theo giờ 08: 91, 09: 331, 10: 176; tất cả 598 trên #251, 0 trên #252). Top comm (13 mục, tổng 598 ✓): chrome 292, MainThread 96, WebKitWebProces 83, ffmpeg 48, hatch 32, python3 25, bash 15, stat 2, grep 1, privsep-test-fu 1, pgrep 1, exe 1, ffprobe 1. ps-still-top: 0.
- **Theo cửa DECODE-270 (spike, từ freeze):** S1 27 (load1max 7,39; chrome 26, MainThread 1), G1 10 (load1max 3,71; bash 6, hatch 3, grep 1), D1a 187 (load1max 7,92; chrome 144, hatch 29, MainThread 13, privsep-test-fu 1). **Tổng trong cửa = 224; ngoài cửa = 374.** (Khác §8: §8 đếm FILE trong quét P3 — S1 41 / G1 13 / D1a 28 file; đây đếm SPIKE trong cửa.)
- **Live #88 ĐÓNG BĂNG = KHÔNG ĐẠT, tổng 9.650** (9.544 + 106; maxavail 3.050.708 = 48,49% GUARD, 0 lần chạm GUARD). **Birefnet 270 đóng băng: 0 WOULD-FIRE; tổng FIRE GIỮ 2.**
- Frozen copies: `ram-sampler-270FROZEN.log` (106 dòng) + `live-270FROZEN.log` (106 dòng) + `b2-270FROZEN.log` (598 block) — xem `t9-270-freeze270.out`. **W1-270: windows file chưa có (0 cửa) — breakdown SKIPPED** (freeze script bỏ qua đúng thiết kế). GATE-SUPPRESSED vẫn 3 dòng, tất cả từ 266 (57+19+5 = 81).

## §7. B2 / live / birefnet — 269 ĐẦY ĐỦ

### §7a. B2 #79 ĐẦY ĐỦ = 449 spike (KHÔNG ĐỔI so với đóng băng)

- Tổng 449 spike trong W269 [02:35:51Z, 05:35:51Z); đầu 02:44:16Z, cuối 04:09:12Z; load1max 10,82. **0 spike sau FREEZE-269 tới khi #249 chết** (spike cuối 04:09:12Z < FREEZE 04:35:51Z) — FULL = FROZEN. Theo boot: #248 80, #249 369. Theo giờ: 02: 80, 03: 303, 04: 66. Top comm (11 mục, tổng 449 ✓ — top-1 mỗi block): chrome 208, MainThread 88, WebKitWebProces 57, grep 36, ffmpeg 28, hatch 18, python3 9, find 2, ffprobe 1, exe 1, MiniBrowser 1. ps-still-top: 0.
- **Theo cửa DECODE chính thức của P3-269 (§13.2):** S1 25 (load1max 10,01), G1 6 (load1max 10,07), D1a 101 (load1max 10,82). **Tổng trong cửa P3 = 132; ngoài cửa = 317.**
- **Theo cửa W1-269:** W1-1/W1-2/W1-3 đều n=0 (khớp T9-269 §2 — 0 spike trong mọi cửa W1).
- **CAVEAT:** 449 là số quan sát được. B2 #79 có khe mù: đầu mù #248 549 s + khe #68 1.083 s + khe #69/#70 (sau cửa W269 — không ảnh hưởng #79 vì #249 chết 04:52:37Z trong cửa); T9 không cộng bù. Khác #78: b2watch đã relaunch sau mỗi reboot nên các khe chỉ là khe relaunch, không phải đuôi mù dài.

### §7b. Live #87 ĐẦY ĐỦ = KHÔNG ĐẠT (tổng live 9.544); Live #88 ĐÓNG BĂNG — xem §6b

- **Live #87 ĐẦY ĐỦ:** 112 mẫu live trong W269, max avail **3.379.960 kB @03:29:21Z (#249) = 53,72% GUARD** (main max 3.398.672 kB @03:29:21Z = 54,02% GUARD); **0 lần chạm GUARD** (consec tối đa 0 — cả 112 mẫu đều `consec=0`, `trigger=watch`) → **KHÔNG ĐẠT** theo tiêu chí 2-liên-tiếp parent (f)-252 quyết. **Tổng live = 9.544** (9.432 + 112 mẫu live trong W269 = 9.544 ✓; cũng bằng 9.527 frozen + 17 mẫu sau FREEZE = 9.544 ✓ — hai đường cộng KHỚP nhau; T5-270 §5).
- **Live #88 ĐÓNG BĂNG (270) = KHÔNG ĐẠT, tổng 9.650** (9.544 + 106 mẫu live trong W270; maxavail 3.050.708 kB @10:06:16Z = 48,49% GUARD, 0 lần chạm GUARD). **Birefnet 270 đóng băng: 0 WOULD-FIRE** (106 mẫu live, consec≥1 = 0, max-consec 0); **tổng FIRE GIỮ 2.**
- **Birefnet:** 269 ĐẦY ĐỦ 0 WOULD-FIRE (112 mẫu live, consec≥1 = 0, max-consec 0); 269 đóng băng 0 WOULD-FIRE (95 mẫu). **Tổng FIRE GIỮ 2.**

## §8. DECODE-270 — P3 quét 09:36:28Z (260.070 file); T9 0 file ghi tay trong các cửa

- **Cửa (P3-270 `decode-scan270.py`, epoch đóng [a, b] như 269):** **S1 [08:51:37Z, 08:53:57Z]** (marker đặt 08:51:37Z, JSON xong 08:53:57Z, script exit=0 08:54:55Z — smoke att1 exit=0 trên #251); **G1 [08:53:57Z, 08:55:42Z] (105 s)** (smoke xong → driver bắt đầu; không reboot; marker KHÔNG có trong khe này — P3 ghi chú); **D1a [08:55:42Z, 09:33:10Z]** (driver trên #251, long/a/b/c/d 5/5 OK att1 — **GO 09:33:10Z**). Marker CLEAR từ 09:33:10Z (marker-watch-270 poll đầu CLEAR 09:33:17Z; driver-251 gate-clear 09:33:22Z — khớp trong 12 s).
- **Quét chính thức của P3** (09:36:28Z, 260.070 file, quét 3 phút 18 s sau GO): S1 41 file, G1 13 file, D1a 28 file. P3-270 chưa nộp LIMITS lúc T9 chốt v1 — số F do P3/T10 phán từ file quét này.
- **T9: 0 file ghi tay trong các cửa.** Mọi file T9 tạo/sửa đều TRƯỚC S1 mở 08:51:37Z: kit + script 08:48–08:49Z; pin/full269 chạy 08:51:04–08:51:05Z (lần ghi cuối `t9-270-full269.out` mtime 08:51:05.199Z — trước S1 đúng 32 s; gate CLEAR kiểm 08:51:04Z). Driver-251 mid/close chạy 09:33:25Z/09:33:47Z — SAU GO, gate CLEAR (xem §10).
- **1 dòng daemon-append trong quét (caveat, 0 F):** `round265-t9/b2-spikes.log` — MTIME-only (birth 2026-12-09 08:41:45Z, mtime 09:32:56Z trong D1a). Đây là log daemon ghi liên tục (b2watch ghi spike khi load1 ≥ 3,0 — spike cuối trước quét lúc 09:32:56Z, trong D1a); KHÔNG phải ghi tay. **Caveat đứng theo bài học (7)-264 + (n)-269: log daemon liên tục thoát quét mtime, KHÔNG cộng F.** Khác 269 (0 dòng `round265-t9/` trong quét P3-269): ở 269, mtime của log lúc P3 quét (03:31:53Z) đã trôi ra ngoài D1a (có spike sau GO 03:29:41Z đẩy mtime đi); ở 270, không có spike nào 09:33:10–09:36:28Z nên mtime còn kẹt trong D1a lúc quét — **may rủi thời điểm, không phải khác biệt hành vi** (cùng một daemon, cùng một cơ chế append). T9 ghi rõ để T10/parent áp caveat — không tự báo F (tiền lệ: `replay-watch-269.log` caveat 0 F ở (n)-269).
- **Daemon-append khác:** `ram-sampler.log` / `autotrigger-live/.../ram-sampler.log` / `marker-watch.log` (cả hai lan) ghi liên tục qua các cửa nhưng mtime cuối sau cửa (mẫu 60 s / poll 20 s sau GO) nên KHÔNG xuất hiện trong quét — cùng caveat, ghi nhận bỏ sót như 269.

## §9. W1-270 — 0 cửa tới FREEZE (T4 phán FINAL)

- **W1-270: 0 cửa tới FREEZE (10:35:51Z) — FINAL cho T9.** T4-270 poller chạy từ 08:54:51Z (poll 45 s, deadline 11:00:00Z, ngân sách 3 attempt); gate chưa mở (poll #69 09:46:48Z: blockers=3, lock t56-round270 pid 181635 port 5490). `chain-t4.log` chưa có dòng attempt nào tới FREEZE.
- **T9 xác nhận độc lập:** 0 spike b2watch trong cửa W1 (không có cửa); 0 lần ghi T9 trong W1 (LIMITS v1 này viết sau GO + gate CLEAR — xem §13).
- **FINAL (tới FREEZE 10:35:51Z): 0 cửa W1.** T4 poller chết theo #71 (poll cuối #124 10:30:03Z), RESUME trên #252 10:32:00Z; poll #130 10:35:46Z (blockers=0, load1 0,55, postboot_exit=1, t5flag chưa có) — gate vẫn chưa mở, 0 attempt tới FREEZE. Các cửa W1 (nếu mở sau FREEZE, trước deadline T4 11:00:00Z) thuộc T4 phán FINAL.
- Các cửa W1 (nếu mở sau 09:49Z, trước deadline T4 11:00Z) — T9 cập nhật ở bản FINAL sau FREEZE (số cửa, spike trong cửa, poll bị chặn).

## §10. ENOSPC / driver

- **ENOSPC #250 = KHÔNG CÓ DỮ LIỆU (0/3 điểm)** — không driver nào từng chạy trên #250 (không có `t9-*-driver-250.sh` / `driver-250.out` / `headroom-250-log.txt` nào; 0 mẫu sampler trên #250; khoảng liên-đợt 04:52:37Z–08:28:21Z không có T9 nào trực). Cùng loại với #242/#247 (T2-269 phán).
- **ENOSPC #251 = 0 (đủ 3/3 điểm)** — driver-251 (pid 32482, khởi 08:49:15Z, gate CLEAR): relaunch 0 @08:49:20Z, mid 0 @09:33:25Z, close 0 @09:33:47Z; headroom 30.000 xuyên suốt, ceiling 64.256; enospc=0/inotify=0/failed=0 cả 3 điểm; "driver-251 done 09:33:47Z".
  - **Mid bị DEFERRED 19× (đúng thiết kế):** mid_epoch 09:14:16Z rơi trong lúc DECODE PRESENT — `wait_gate` chặn từ 09:14:22Z tới gate-clear 09:33:22Z, rồi probe chạy 09:33:25Z. **Deadline TƯƠNG ĐỐI (mới ở driver-251) đã cứu mid khỏi bị bỏ qua** — với cửa sổ HM== cố định của driver-248/249, mid đã mất (bài học T9-269 §11(6) — đã sửa gốc ở driver này). Close (epoch 09:29:16Z, cũng đã qua lúc gate clear) chạy ngay sau mid 09:33:47Z. Cả hai điểm vẫn đo được, chỉ trễ giờ — ghi rõ thời gian thật, không ghi theo kế hoạch.
- **ENOSPC #248 = UNDETERMINED (1/3 điểm, relaunch 0 duy nhất); ENOSPC #249 = 0 FINAL (đủ 3/3 điểm)** — T2-270 đã phán (khớp đề xuất T9-269; xem T2-270 LIMITS §1/§2). Chuỗi UNDETERMINED/0-FINAL: T2-270 phán (tiền lệ #240 = 0 FINAL là boot thứ hai liên tiếp đủ 3 điểm sau #239).
- Driver script trong kit `hidden_files/round270-t9/`: `t9-270-driver-251.sh` (header btime ĐÚNG 1796891301 = 08:28:21Z — đã verify bằng `date -d`, khác lỗi comment của driver-249), `probe-once.py` (copy từ round269-t9; inotify headroom probe, cap 30.000, dùng /tmp tạm thời rồi dọn — /tmp đã wipe sau #70, probe không giữ trạng thái trong /tmp).
- **ENOSPC #252 — driver-252 đã relaunch, mid/close CHỜ T9-271 xác minh:** script `t9-270-driver-252.sh` viết 10:32Z (gate CLEAR, sau #71, trước mọi DECODE/W1 mới — 0 F; deadline TƯƠNG ĐỐI start+1500s/+2400s như driver-251; header btime ĐÚNG 1796898592 = 10:29:52Z — đã verify bằng `date -d`); khởi 10:32:15Z, pid 2330; **relaunch 0 @10:32:16Z** (headroom 30.000, ceiling 64.256, enospc=0/inotify=0/failed=0); **mid ~10:57:15Z (epoch 1796900235) + close ~11:12:15Z (epoch 1796901135) — SAU khi T9-270 nộp FINAL**; T9-271 đọc `driver-252.out` + `headroom-252-log.txt` để phán ENOSPC #252 (đủ 3/3 điểm nếu mid/close = 0).

## §11. Reboot — #70 (trước đợt mở, #250→#251)

| Reboot | Thời điểm (giờ mới) | Boot chết → boot mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| #69 | 04:52:37Z | #249 → #250 | #249: 7.233 s | TRƯỚC đợt 270 (sau khi 13/13 nộp đợt 269); parent (b)-269 đã phán THẬT; giết lan 269b + session sleep T10-269 |
| #70 | 08:28:21Z | #250 → #251 | #250: 12.944 s | ~7m30s TRƯỚC khi đợt 270 mở (08:35:51Z); boot hiện tại #251 |
| #71 | 10:29:52Z | #251 → #252 | #251: 7.291 s | ~5m59s TRƯỚC FREEZE-270 (10:35:51Z); giết lan 270 + session sleep của T9 (SIGTERM ~10:30:46Z); boot_id mới `0a46ad2b-dcb0-413c-8074-895c13b77000` (btime 1796898592 — kiểm trực tiếp `/proc/stat` + `boot_id` lúc 10:31:21Z; `journalctl --list-boots` chỉ còn 1 boot #252); kernel GIỮ 7.0.0-56-generic |

- Kernel GIỮ 7.0.0-56-generic xuyên suốt #247/#248/#249/#250/#251. Boot_id: #249 `bb895581-e9fb-434c-bca7-c4625ccea1d0` (btime 1796871124), #250 `398d5f2e-2fea-4e66-9713-6397291b0a0c` (btime 1796878357, parent (b)-269), #251 `39eb89b3-501f-4915-9adc-a7b80b27f974` (btime 1796891301 — kiểm trực tiếp `/proc/stat` + `/proc/sys/kernel/random/boot_id` lúc 08:45Z; `journalctl --list-boots` chỉ còn 1 boot #251).
- **#70 THẬT/KHÔNG thuộc parent** (T01-270 chỉ BÁO CÁO sự kiện, KHÔNG phán — tiền lệ #67/#68; T01-270 đã nộp 09:44Z). T9 ghi nhận: #250 sống 12.944 s (~3h36m) rồi chết 7m30s trước khi đợt mở; không có dữ kiện nào cho thấy #70 là giả (không có can thiệp tay nào trong khoảng liên-đợt được ghi nhận).
- **#71 THẬT/KHÔNG thuộc parent** (T01-271 chỉ BÁO CÁO — tiền lệ #67/#68/#70). T9 ghi nhận: #251 sống 7.291 s (~2h01m31s) rồi chết 5m59s trước FREEZE; không có can thiệp tay nào trong khoảng liên-đợt được ghi nhận; ổ đĩa KHÔNG đầy (driver-252 relaunch headroom 30.000, enospc=0). **Lệch đồng hồ đo được: ≥34 s** — mẫu cuối #251 main 10:30:26Z (đồng hồ cũ) SAU btime #252 10:29:52Z (đồng hồ mới) 34 s; live 10:30:17Z → ≥25 s; marker-watch cũ 10:30:24Z → ≥32 s. Đồng hồ cũ chạy NHANH hơn đồng hồ mới ~25–34 s (cùng hướng P3 ước ~9–40 s các đợt trước). **Hệ quả cho pin #251:** đuôi naive tính bằng btime thô sẽ ÂM 34 s — T9-271 phải dùng khung lệch (off33/off40) như #249, không dùng naive.
- **Ổ đĩa KHÔNG đầy** (driver-251 headroom 30.000, ceiling 64.256, enospc=0 cả 3 điểm) — nguyên nhân #70 chưa rõ, không phải ENOSPC (cùng kết luận #68 ở T9-269 §12).
- **Máy đang reboot ~1 lần/30–40 phút quanh đợt 269** (8 reboot trong ~11h: #61 17:35:06Z 09/12 → #68 02:52:04Z 10/12); #69/#70 cách nhau 3h36m — nhịp đã chậm lại; #70→#71 cách nhau 2h01m31s.

## §12. F tự báo + đính chính của T9

### §12a. F tự báo: 0 F mới trong đợt 270 (FINAL)

- **F-269-T9-1/2/3 KHÔNG tái phát:** (1) không sửa script phân tích nào trong cửa DECODE (freeze/pin/full269 chạy 08:51:04–08:51:05Z, TRƯỚC S1 08:51:37Z); (2) không tạo script driver nào trong cửa (driver-251 viết 08:48–08:49Z, TRƯỚC S1; khác 269 — driver-249 tạo trong D1a vì #68 ép); (3) không sửa `START-270.txt` trong cửa (mục bổ sung lan 270/driver chỉ append SAU GO).
- **1 dòng daemon-append trong quét P3-270 (`b2-spikes.log`, MTIME trong D1a) — caveat 0 F** (xem §8): log daemon ghi liên tục, không phải ghi tay; tiền lệ (7)-264 + (n)-269 (`replay-watch-269.log` caveat 0 F). T9 ghi rõ để T10/parent áp caveat, không tự báo F.
- **Không có lần ghi TAY nào khác của T9 trong bất kỳ cửa S1/G1/D1a hay cửa W1 nào:** mọi file T9 khác tạo trước S1 (08:51:37Z) hoặc sau GO (09:33:10Z); daemon-append thoát quét mtime (xem §8).
- **Sau #71 (10:29:52Z), T9 viết/chạy: script driver-252 (10:32Z) + relaunch lan 270b (10:32:10–10:32:15Z) + freeze script (10:36:35Z) + append START-270.txt (10:39Z) — tất cả gate CLEAR, KHÔNG cửa DECODE/W1 nào mở lúc đó** (marker CLEAR kiểm 10:32:10Z + 10:36:35Z + 10:38:59Z; T4 poller mới resume 10:32:00Z chưa attempt; P3-270 đã xong). **0 F mới trong đợt 270 (FINAL).**

### §12b. Gate-check trước khi viết LIMITS/.done/paths (bài học F-266-T9-1 + F-269-P2-1)

- **Gate-check 08:48:18Z** (trước khi tạo kit + viết script): CLEAR — không marker nào (ls trực tiếp 6 đường).
- **Gate-check 08:49:11Z** (ngay trước relaunch lan 270): CLEAR.
- **Gate-check 08:51:04Z** (ngay trước khi chạy pin/full269): CLEAR — S1 mở 08:51:37Z, sau đó 33 s.
- **Gate-check 09:45:18Z + 09:49:30Z** (trước khi viết bản LIMITS v1 này): CLEAR — DECODE đã GO 09:33:10Z, W1 chưa mở (T4 chưa attempt).
- **Gate-check 10:32:10Z** (trước relaunch lan 270b + viết driver-252): CLEAR. **Gate-check 10:36:35Z** (trước khi chạy freeze script): CLEAR. **Gate-check 10:38:59Z** (trước khi sửa LIMITS bản FINAL): CLEAR.
- `.done` tạo SAU khi LIMITS v1 chốt; `.done` tạo LẠI sau lần sửa LIMITS cuối cùng (bản FINAL sau FREEZE) — xem §15.

### §12c. Đính chính (T9-270 tự phát hiện)

1. **CEIL run #249 = 5 mẫu, KHÔNG phải 3 mẫu (mới, quan trọng):** T9-269 §6 + aggregate §6 + (f)-269 + brief T9-270 đều ghi "CEIL run 3 mẫu 04:46:26–04:48:26Z". **SAI** — grep trực tiếp log thô cả hai sampler: 5 mẫu liên tiếp 04:44:26Z/04:45:26Z/04:46:26Z/04:47:26Z/04:48:26Z main (avail 305.956/309.492/293.964/244.820/302.636) + live 04:44:22Z–04:48:22Z; script pin + xcheck đều cho runs=[5]. T9-269 kiểm lúc 04:49:05Z chỉ nhìn 3 mẫu cuối (04:46–04:48Z) và bỏ sót 04:44/04:45Z. T5-270 §6d(1) xác nhận cùng đính chính độc lập. Ảnh hưởng: pin #249 (run dài hơn, bắt đầu sớm hơn 2 phút — xem §4); RAM-min 269 FULL min 244.820 @04:47:26Z nằm trong run này (đã tính đúng trong §6).
2. **Driver-251 header comment ĐÚNG btime** (1796891301 = 08:28:21Z, đã verify bằng `date -d`) — khác lỗi comment của driver-249 (ghi nhầm btime #248). Không có đính chính nào cho driver-251.
3. **Đính chính đợt 269 — KIỂM LẠI, TẤT CẢ ĐÚNG (như T9-269 §13c đã ghi):** không có đính chính mới cho đợt 269 ngoài mục (1) trên.

## §13. Theo dõi F-269-T9-1/2/3 + F-269-T4-1/2/3 (bàn giao (q)-269)

- **F-269-T9-1/2/3: KHÔNG tái phát trong 270** (xem §12a). Bài học đứng: chuẩn bị mọi script TRƯỚC khi S1 mở; gate-check NGAY TRƯỚC MỖI lần ghi; không sửa file tay trong cửa DECODE — T9-270 đã thực hiện đủ cả ba.
- **F-269-T4-1/2/3:** thuộc T4-270 (sửa kit TRƯỚC khi đợt mở + grep `round26[0-9]-t4` — T4-270 kit đã có `check-files-270.sh`; T9 không phán thay; T56-270 theo dõi cùng).

## §14. Handoff cho T9-271

- **RAM-min 270 ĐẦY ĐỦ / B2 #80 ĐẦY ĐỦ / live #88 ĐẦY ĐỦ — ĐÃ ĐÓNG BĂNG (FINAL, xem §6b/§7b):** RAM-min 270 = 612.080 main / 449.188 live (106/106); B2 #80 = 598 spike; live #88 = KHÔNG ĐẠT, tổng 9.650; birefnet 270 = 0 WOULD-FIRE, tổng FIRE GIỮ 2. W270 gãy làm 2 bởi #70 (trước đợt) + #71 (trước FREEZE): #251 n=102, #252 n=4; khe #71 104 s main / 117 s live; đầu mù #251 1.250 s; #250 0 mẫu. Frozen copies `ram-sampler-270FROZEN.log` / `live-270FROZEN.log` / `b2-270FROZEN.log`.
- **Pin #251: T5-271/T9-271 phán FINAL — #251 ĐÃ CHẾT 10:29:52Z theo #71** (hồ sơ đầy đủ §5: 102 mẫu/sampler, 0 CEIL, maxbal 86,68% @09:22:13Z, minavail 612.080/449.188, mẫu cuối 10:30:26Z bal 76,99%; frozen copy `ram-sampler-270FROZEN.log` / `live-270FROZEN.log`). **Lưu ý khung đuôi:** lệch đồng hồ #251→#252 đo được ≥34 s (mẫu cuối #251 sau btime #252) — naive tính bằng btime thô sẽ ÂM 34 s; dùng off33/off40 như #249.
- **Pin #249: KĐDK (T9-270 + T5-270 nhất trí)** — parent quyết FINAL ở §14.2-270 (điểm quyết: khung #241 → GHIM; khuyến nghị KĐDK — xem §4).
- **E-247: GIỮ 21** (T5-270 §3; #249 run 5 < 10, 0 ghìm mới). E-247 VẪN MỞ (quyết thuộc parent/T1).
- **ENOSPC #252: driver-252 ĐÃ CHẠY (relaunch 0 @10:32:16Z); mid ~10:57:15Z + close ~11:12:15Z — T9-271 xác minh từ `driver-252.out` + `headroom-252-log.txt` và phán (đủ 3/3 điểm nếu mid/close = 0).** Dùng deadline TƯƠNG ĐỐI như driver-251, không dùng HM==.
- **Daemon lan 270b ĐANG CHẠY trên #252** (6 tiến trình incl. driver-252, relaunch 10:32:10–10:32:15Z; mẫu đầu main 10:32:10Z; pids sampler 2294 / b2watch 2305 / marker-watch-cũ 2310 / marker-watch-270 2315 / autotrigger 2327 / driver-252 2330). Nếu #252 chết, relaunch lan mới (0 file nohup.out — redirect → /dev/null; autotrigger PHẢI dùng `--round-dir` tuyệt đối + `T9_AUTOTRIGGER_LIVE=1`).
- **Lan 270 có chết giữa đời #251 không? — KHÔNG (ĐÃ TRẢ LỜI).** Lan 270 sống tới khi #251 chết theo #71 (10:29:52Z) — mẫu "chết không do reboot" (lan 268f/lan 4) KHÔNG tái phát 2 lan liên tiếp (269b, 270); coi như đã dứt trừ khi lan 270b tái phát trên #252.
- **W1-270: 0 cửa tới FREEZE (FINAL cho T9).** T4 deadline 11:00:00Z, ngân sách 3 attempt — các cửa (nếu mở sau FREEZE) thuộc T4 phán FINAL; T9-271 không cần cập nhật W1-270 nữa.
- **Reboot #71 + WIPE #18:** #71 (10:29:52Z, #251→#252) thuộc parent/T01-271 phán THẬT/KHÔNG; /tmp WIPE #18 đếm trực tiếp 10:32:30Z (0 file tiền-boot). **Lệch đồng hồ #251→#252 ĐÃ ĐO: ≥34 s** (mẫu cuối #251 10:30:26Z đồng hồ cũ vs btime #252 10:29:52Z đồng hồ mới) — dùng khi T9-271 tính khung đuôi pin #251.
- **DECODE-270 caveat:** `b2-spikes.log` MTIME trong D1a (xem §8) — T10/parent áp caveat daemon-append 0 F.
- **Lệch đồng hồ:** #251→#252 ĐÃ ĐO: ≥34 s (xem trên). #249→#250, #250→#251 vẫn chưa đo (P3 ước ~9–40 s) — T9-271 đo khi có cơ hội (đối chiếu last-write đồng hồ cũ với btime đồng hồ mới).
- **Nợ đứng (không đổi):** RAM-min 169.860 kB đợt 210 (live, #144) kỷ lục-hay-không chưa quyết; oversize 6,4 MB chưa quyết; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179 nguyên nhân chưa rõ (host-side); DR vẫn off; G1 deinterlace chờ quyết user.
- **Bài học mới cho T9-271:** (1) launch daemon với redirect → /dev/null để không tạo file `*-nohup.out` trong cửa (269 tạo 2 file bị tính F). (2) driver dùng deadline TƯƠNG ĐỐI (start+1500s/+2400s) thay vì HM== — mid/close không bị bỏ qua khi DECODE chặn. (3) mtime của log daemon có thể kẹt trong cửa DECODE lúc P3 quét (may rủi thời điểm) — ghi rõ caveat, đừng ngạc nhiên khi quét 270 có 1 dòng mà quét 269 có 0 dòng. (4) kiểm CEIL run bằng grep log thô, đừng chỉ nhìn vài mẫu cuối (bài học đính chính 3→5 mẫu của #249).

## §15. Trạng thái nộp — BẢN FINAL (sau FREEZE-270 ~10:35:51Z)

- [x] LIMITS v1 → `~/workspace/repo-1/docs/PHASE9_ROUND270_T9_LIMITS.md` — birth TRƯỚC S1? KHÔNG — LIMITS v1 viết SAU GO (09:49Z+), gate CLEAR (xem §12b). Stat cuối cùng của file xem báo cáo nộp của T9 (parent kiểm độc lập bằng `stat`/`md5sum`).
- [x] `.done` (0 B) tạo SAU khi LIMITS v1 chốt (xem dưới).
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round270-t9.txt` (NUL-delimited, chỉ file text — LIMITS + .done, theo mẫu 269: 2 entry).
- [x] **BẢN FINAL sau FREEZE:** freeze script chạy 10:36:35Z (gate CLEAR, rc=0) — §6b/§7b đã điền số đóng băng; §2/§9 cập nhật W1-270 = 0 cửa tới FREEZE; §3d/§10/§11 thêm lan 270b + driver-252 + reboot #71 + WIPE #18; `.done` tạo lại SAU lần sửa LIMITS cuối cùng (xem dưới). Nộp FINAL trước hạn cứng 11:35:51Z.

## Phụ lục — dấu vết dữ liệu gốc (mọi số đều truy được)

- Sampler/live log: `round265-t9/ram-sampler.log` + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (phân bố lúc T9 chốt v1: #249 103/103, #250 0/0, #251 52+ lúc 09:40:58Z theo T5-270).
- B2: `round265-t9/b2-spikes.log` (2.461 block lúc 08:45Z; 2.804 block lúc 09:49Z — tăng do spike trên #251 trong đợt 270).
- Marker: `round270-t9/marker-watch.log` (CLEAR 08:49:14Z–08:51:54Z; PRESENT DECODE 08:51:54Z–09:32:57Z; CLEAR từ 09:33:17Z) + `round265-t9/marker-watch.log` (lan cũ; ghi cuối 04:52:46Z).
- Pin: `round270-t9/t9-270-pin249.py` + `t9-270-pin249-death.out` + `t9-270-xcheck-pin249.py` + `t9-270-xcheck-pin249-death.out` (script + xcheck KHỚP từng số headline; T5-270 §2a KHỚP T9 từng số).
- Full-269: `round270-t9/t9-270-full269.py` + `t9-270-full269.out` (RAM-min 269 FULL / B2 #79 FULL / live #87 FULL; frozen copies `ram-sampler-269FULL.log` (112 dòng) + `live-269FULL.log` (112 dòng) + `b2-269FULL.log` (449 block); T5-270 §4/§5 KHỚP TUYỆT ĐỐI).
- DECODE: `round270-p3/decode-scan270-out.txt` (quét 09:36:28Z, 260.070 file; S1 41 / G1 13 / D1a 28) + `round270-p3/decode-scan270.py` (cửa S1/G1/D1a + GO 09:33:10Z) + `round270-t9/decode-269-windows.txt` + `round270-t9/w1-269-windows.txt` (copy từ round269-t9, dùng cho full269).
- ENOSPC: `round270-t9/driver-251.out` + `headroom-251-log.txt` + `t9-270-driver-251.sh` + `probe-once.py`; driver-252: `round270-t9/driver-252.out` + `headroom-252-log.txt` + `t9-270-driver-252.sh` (relaunch 0 @10:32:16Z; mid ~10:57:15Z + close ~11:12:15Z chờ T9-271).
- Freeze-270: `round270-t9/t9-270-freeze270.py` + `t9-270-freeze270.out` (chạy 10:36:35Z, rc=0, gate CLEAR); frozen copies `ram-sampler-270FROZEN.log` (106 dòng) + `live-270FROZEN.log` (106 dòng) + `b2-270FROZEN.log` (598 block).
- Lan 270b: relaunch 10:32:10–10:32:15Z trên #252 (pids 2294/2305/2310/2315/2327/2330); mẫu đầu main 10:32:10Z (avail 1.345.996, bal 5.232.228 = 81,20%, load1 1,62); /tmp WIPE #18 đếm trực tiếp 10:32:30Z; lệch đồng hồ #251→#252 ≥34 s.
- Đối chiếu: T5-270 LIMITS `docs/PHASE9_ROUND270_T5_LIMITS.md` (44.084 B — pin #249 KĐDK FINAL, #250 KHÔNG CÓ DỮ LIỆU, #251 sơ bộ, RAM-min 269 FULL 244.820/269.316 KHỚP T9, E-247 GIỮ 21, Replay #249 FULL FINAL, POSTBOOT #249 PASS FINAL kiểm lại); T2-270 LIMITS `docs/PHASE9_ROUND270_T2_LIMITS.md` (27.682 B — (m) #243–#247 = 1 FINAL, #248 = 0 FINAL, #249 = 1 FINAL đề xuất, ENOSPC #248 UNDETERMINED / #249 0 FINAL, OUTAGE #25+#26 TÍNH); T4-270 `chain-t4.log` + `poll-t4.log` (poller từ 08:54:51Z, 0 attempt tới 09:49Z); P3-270 `early-rate270.log` + `SAMPLER270-ON` (09:12:12Z, 14/17 = 82,4%).
- Boot: `/proc/stat` btime 1796871124 (#249, 02:52:04Z, #68) → 1796878357 (#250, 04:52:37Z, #69) → 1796891301 (#251, 08:28:21Z, #70) → 1796898592 (#252, 10:29:52Z, #71).

---
*Batch stage / Tổng batch: đợt 270 T9 — 2 file text (LIMITS + .done).*
