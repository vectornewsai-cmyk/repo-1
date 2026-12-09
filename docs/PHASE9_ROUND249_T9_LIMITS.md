# PHASE9_ROUND249_T9_LIMITS.md — T9-249 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 249** (đợt thứ 57 thực chạy theo hướng mới; Editing Core).
Mở đợt: 08:35:51Z 07/12/2026 (15:35:51 +07). Hạn cứng: 11:35:51Z 07/12/2026.
**Nộp cờ lúc ~10:36Z — TRƯỚC mốc nộp sớm ~10:35Z (bắt buộc — trễ 1 phút do
reboot giữa đợt; xem §9). Freeze 10:35:18Z, gate CLEAR.**

Nguồn quyết: aggregate-248 bản parent **109.300 B / `a1ce72bd`**, 381 dòng,
17 bullet (a)–(q), (q) parent-248 = 31 (kiểm trực tiếp trên đĩa lúc mở đợt;
§14.2 bản parent thật, đợt sạch #31, tổng điền sẵn GIỮ 39).
§14.2-248 (f): Replay #206 = FULL (parent CHẤP NHẬN); pin #206 = KĐDK;
E-247 lần ghìm #10 trên #206 — parent CHẤP NHẬN, tổng 9 → 10, E-247 VẪN MỞ;
quy ước kỷ lục RAM-min = min qua CẢ HAI sampler → kỷ lục mới 163.380 kB (live).
(m): pin #207 → T5-249/T9-249; T9-249 kill 4 daemon pid cũ TRƯỚC khi chạy
sampler; ENOSPC close-248 08:30Z thuộc T9-249.

## §0. Verdict

- **Pin-cuối #207 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL).**
  0 mẫu CEIL trong 238 mẫu (119 main + 119 live); maxbal 6.240.648
  (96,85% CEIL — chưa chạm trần lần nào); mẫu cuối 5.845.696 (90,72% CEIL),
  gap 598.128 kB; đuôi mù off40 chỉ 29 s main / 33 s live (sampler quan sát
  tới sát lúc chết — mẫu cuối 07:39:56Z/52Z, sau btime chết 07:39:45Z 11 s/7 s
  do lệch đồng hồ ~11 s tại biên reboot — xem §3.1); tái ghim ở max-rise
  378.972 kB/phút = 95 s = 3,3×/2,9× đuôi off40; ở last-pair-rise
  +120.968 kB/phút = 297 s ≫ đuôi; burst cần 20.625/18.125 kB/s =
  2,24×/1,97× burst-max #173 ở CẢ HAI sampler. Caveat: mẫu cuối ĐANG LEO
  (+120.968 kB/phút) — nhưng ngay cả với tốc độ leo đó cũng cần 297 s ≫
  đuôi 29/33 s mới chạm trần; balloon vừa XẢ −602.372 kB trong 1 phút
  ngay trước đó (07:36:56Z → 07:37:56Z). **T5-249 đếm độc lập
  (`t5-249-pin207.py`, 34 PASS/0 FAIL) — KHỚP TỪNG SỐ với T9** (n=119/119,
  UNION 238, CEIL 0/0, maxbal 6.240.648, minavail 376.140/405.284, mẫu cuối,
  gap, max-rise, max-fall, last-pair-rise, đuôi, tái ghim, burst, runs [],
  bal≥6M — xem §3.1/§10). T5-249 §2 đề xuất cùng verdict KHÔNG GHIM với
  cùng lập luận (C1–C4).
- **E-247: KHÔNG có lần ghìm mới trên #207** (0 mẫu CEIL trong 238 mẫu;
  max 96,85% CEIL). **E-247 VẪN MỞ, tổng lần ghìm GIỮ 10** (lần #10 trên
  #206 đã được parent CHẤP NHẬN ở (f)-248).
- **RAM-min đợt 248 (cửa sổ đầy đủ) = 376.140 kB main / 405.284 kB live**
  (@07:36:56Z/52Z, #207) — ĐÍNH CHÍNH số frozen của T9-248
  (525.748/533.580). **KHÔNG phải kỷ lục** (cao hơn kỷ lục 163.380 kB
  212.760 kB main / 241.904 kB live).
- **RAM-min đợt 249 (frozen) = 356.064 kB main / 354.764 kB live**
  (@08:40:24Z/25Z, #208 — mẫu ĐẦU TIÊN của đợt, bal 6.035.260 = 93,65%
  CEIL) — **KHÔNG phải kỷ lục** (cao hơn kỷ lục 163.380 kB 192.684 kB
  main / 191.384 kB live; xem §2).
- **Boot: #207 chết 07:39:45Z (sống 8.006 s); reboot #207→#208 lần 27,
  56m06s TRƯỚC khi mở đợt. REBOOT GIỮA ĐỢT #208→#209 lúc 09:57:31Z
  (lần 28; #208 sống 8.266 s) — giết 4 daemon T9-249 kiếp 1; T9-249
  khởi động lại 4 daemon kiếp 2 lúc 09:59:20Z trên #209 (xem §9).**
- **4 daemon pid cũ của T9-248 (sampler 12805, live 12806, b2watch 12807,
  driver 12808) — ĐÃ CHẾT khi T9-249 kiểm (không còn /proc/* lúc
  08:39:30Z; chết theo reboot #207→#208 07:39:45Z — xem §9).** T9-249
  KHÔNG cần kill thêm; launch sampler mới 08:40:24Z trên #208 (sampler
  v2 của T9 — lần thứ 5 liên tiếp: 245, 246, 247, 248, 249).
- **B2 #58 (đợt 248, hoàn chỉnh) = 392 spike** (bằng số frozen — 0 spike
  mới sau freeze; log md5 KHÔNG ĐỔI so với FROZEN). **B2 #59 (đợt 249,
  frozen) = 483 spike. Live-check #66 (đợt 248, hoàn chỉnh) = KHÔNG ĐẠT**
  (119 mẫu, max 3.974.752 kB = 63,2% GUARD, 0 ≥ GUARD; tổng live =
  6.699 + 33 = **6.732**). **Live-check #67 (đợt 249, frozen) = KHÔNG ĐẠT**
  (114 mẫu, max 3.325.104 kB = 52,9% GUARD, 0 ≥ GUARD; tổng live =
  6.732 + 114 = **6.846**).
  **Birefnet: 0 WOULD-FIRE, tổng FIRE giữ 2.**
- **ENOSPC (driver T9):** close-248 08:30Z **TÁI TẠO = 43** (probe KHÔNG
  BAO GIỜ chạy — driver T9-248 chết theo reboot 07:39:45Z; đếm lại
  journal #208 tới 08:30:00Z = 43, tới 08:30:59Z = 44 — entry thứ 44 lúc
  08:30:30.xxxZ, sau giây probe nhiều khả năng nhất — xem §6);
  open-249 08:40:25Z (#208) = **52**; relaunch-249 09:59:20Z (#209) = **0**
  (journal mới); mid-249 10:05:01Z (#209) = **5** (lần bắn đầu trong 3 lần
  bắn trùng của driver — 5/5/6; xem §6). Headroom **0** (mở + relaunch
  249).
- **T9 tự báo 0 lần ghi phi-append trong cửa DECODE (S1/D1) và 0 lần
  trong cửa W1 đợt này (parent phán — §8):** mọi lần ghi của T9 đều ngoài
  cửa, có kiểm gate riêng từng lần; **W1: 0 CỬA trong đợt 249** (T4 0
  attempt — xem §8). Lớp đo đạc đứng (sampler/b2watch append theo
  cadence) được MIỄN TRỪ theo lệ (p)-204..208 — 80 mẫu + 187 spike trong
  cửa DECODE, 0 mẫu + 0 spike trong cửa W1 (xem §7).
- **Chuỗi W1 0-vi-phạm: GIỮ 0 — T9 KHÔNG ĐỀ XUẤT khởi động lại.**
  Điều kiện KHÔNG thỏa: đợt này KHÔNG CÓ cửa W1 nào (0 attempt của T4)
  nên không có "đợt sạch W1" để tính lại chuỗi — parent quyết (xem §8).

## §1. Sampler — 114 main / 114 live, 2 boot, 1 reboot giữa đợt

- Tổng mẫu (log đóng băng): **114 main** (08:40:24Z–10:34:22Z) / **114 live**
  (08:40:25Z–10:34:20Z). Daemon T9-249 kiếp 1 khởi động 08:40:24Z (cả hai)
  trên boot #208; **reboot #208→#209 lúc 09:57:31Z giết cả 4 daemon kiếp 1**;
  kiếp 2 khởi động lại 09:59:20Z trên boot #209 (xem §9).
- Boot **#208** (`2f550321-…`): n=78/78, min avail 356.064 / 354.764,
  max 3.325.240 / 3.325.104, mean 1.753.610,2 / 1.747.633,5; gateA 62/78 /
  65/78; ceil 0/0; load1 max 8,89 / 8,89; <512k 2/3; <300k 0/0;
  bal min 1.905.120 / 1.905.120, max 6.035.260 / 6.035.260.
- Boot **#209** (`57e4b5f6-…`): n=36/36, min avail 359.744 / 359.024,
  max 2.498.648 / 2.524.076, mean 1.137.603,7 / 1.137.263,2; gateA 22/36 /
  22/36; ceil 4/4; load1 max 6,39 / 6,39; <512k 6/6; <300k 0/0;
  bal min 3.808.904 / 3.808.904, max 6.443.824 / 6.443.824 (CEIL đúng).
- TOP GAPS (main): **112 s** (khe reboot 09:57:28Z #208 → 09:59:20Z #209);
  61 s ×4 (jitter 1 s — 09:30:26→09:31:27Z, 09:48:27→09:49:28Z,
  10:07:20→10:08:21Z, 10:28:21→10:29:22Z). Live: **115 s** (khe reboot
  09:57:25Z → 09:59:20Z), còn lại ≤ 60 s.
- **#208: 0 mẫu CEIL** trong 78 mẫu/sampler; bal≥6M rows: 1 (08:40:24Z,
  mẫu đầu 6.035.260 = 93,65% CEIL). **#209: 4 mẫu CEIL** trong 36 mẫu/
  sampler (run liên tiếp 10:27:21–10:30:22Z main / 10:27:20–10:30:20Z live
  — xem §4.2); bal≥6M rows: 10 (10:22:21–10:31:22Z).
- Cửa sổ đợt 249 mù 4m33s đầu (08:35:51–08:40:24Z — sampler chưa chạy;
  đợt mở trên #208 đã sống 56m06s lúc mở, T01-249 §2) + mù 112 s / 115 s
  khe reboot theo khung naive (09:57:28Z → 09:59:20Z — daemon chết theo
  reboot, khởi động lại bằng tay; theo khung tường-nhanh ~42 s thì khe
  mù thật ≈ 154 s — xem §9).

## §2. RAM-min — 248 (đầy đủ): 376.140 / 405.284 (KHÔNG kỷ lục); 249 (frozen): 356.064 / 354.764 (KHÔNG kỷ lục)

- Cửa sổ đầy đủ đợt 248 [05:35:51Z, 08:35:51Z): main min **376.140 kB**
  @07:36:56Z, boot #207, bal 6.240.648 (96,85% CEIL), load 0,35; live min
  **405.284 kB** @07:36:52Z, boot #207, bal 6.240.648, load 0,29. (Cả hai
  mẫu đều trong log T9-248 sau freeze 07:07:50Z — cùng mẫu đính chính
  như B2 #57 đợt 247 và RAM-min 247; đối chiếu §1 T9-248: min trong log
  T9-248 đóng băng là 525.748/533.580.)
- **KHÔNG phải kỷ lục** (cao hơn kỷ lục mới 163.380 kB 212.760 kB main /
  241.904 kB live; cao hơn kỷ lục cũ 180.792 kB 195.348 kB main /
  224.492 kB live).
- Các band RAM<512k (log T9-248 đầy đủ, #207): main 6 mẫu (2 dải:
  07:29:56–07:32:56Z n=4; 07:35:56–07:36:56Z n=2); live 6 mẫu (cùng 2 dải,
  −4 s). <300k: main 0 / live 0.
- Max avail (cửa sổ đầy đủ đợt 248): 3.974.604 kB @05:45:51Z (main) /
  3.974.752 kB @05:45:51Z (live) — KHÔNG ĐỔI so với bản frozen (max nằm
  trong tập frozen).
- Cửa sổ đợt 249 (frozen) [08:35:51Z, freeze 10:35:18Z): main min
  **356.064 kB** @08:40:24Z, boot #208, bal 6.035.260 (93,65% CEIL), load
  2,40; live min **354.764 kB** @08:40:25Z, boot #208, bal 6.035.260,
  load 2,40. **KHÔNG phải kỷ lục** (cao hơn kỷ lục mới 163.380 kB
  192.684 kB main / 191.384 kB live; cao hơn kỷ lục cũ 180.792 kB
  175.272 kB main / 173.972 kB live).
  Max avail: 3.325.240 kB @08:48:25Z (main) / 3.325.104 kB @08:48:25Z
  (live). <512k: main 8 / live 9 (dải: #208 08:40:24Z n=1 + 09:23:26Z n=1
  main / 09:22:25–09:23:25Z n=2 live; #209 10:25:21–10:30:22Z n=6 cả hai);
  <300k: 0/0 (log T9-249 đóng băng).

## §3. Pin — #207 KHÔNG GHIM (đề xuất FINAL); #206 KĐDK giữ; #203 KĐDK giữ

### Tiêu chí pin-cuối (áp dụng nhất quán từ #194/#195/#196/#198/#199/#202)

- (C1) Mẫu cuối: dưới CEIL với gap đáng kể VÀ đang rơi/đứng (không leo về
  CEIL) → hướng KHÔNG GHIM; ở CEIL (gap 0) → hướng GHIM (xét thêm giới hạn
  xả trong đuôi mù).
- (C2) Tái ghim tại max-rise (tốc độ leo BỀN VỮNG quan sát được trên chính
  boot đó) so với đuôi mù off40: tái ghim > đuôi ở CẢ HAI sampler → KHÔNG
  GHIM theo tiêu chí này; hệ số là biên.
- (C3) Burst cần so với burst-max #173 (9.200 kB/s — tốc độ burst theo giây
  nhanh nhất từng quan sát): > 1,0× ở CẢ HAI sampler → ủng hộ KHÔNG GHIM;
  chia rẽ (< 1,0× ở một sampler) → tiêu chí này mơ hồ, verdict dựa vào C1+C2.
- (C4) Độ nhạy khung đồng hồ: verdict phải đứng trong toàn bộ khoảng offset
  tường-nhanh hợp lý (33–40 s, theo T2-242/T2-243 ~35–37 s); verdict nào đảo
  chiều trong khoảng đó là mong manh.

### 3.1 Pin-cuối #207 — KHÔNG GHIM — ĐỀ XUẤT

- Nguồn: log T9-248 main + live trên #207 (n=119/119, 05:41:51Z–07:39:56Z/
  52Z) — ĐẦY ĐỦ từ mẫu đầu tới sát lúc chết (chỉ mù 932 s đầu đời + đuôi
  ~0 s). Script `t9-249-pin207.py` → `t9-249-pin207.out` (xem §12).
  **T5-249 đếm độc lập (`t5-249-pin207.py`, 34 PASS/0 FAIL) — KHỚP TỪNG
  SỐ với T9** (n=119/119, UNION 238, CEIL 0/0, maxbal 6.240.648,
  minavail 376.140/405.284, mẫu cuối 5.845.696, gap 598.128, max-rise
  378.972, max-fall −1.769.472/−1.719.564, last-pair-rise 120.968, đuôi
  naive −11/−7 s, off40 29/33 s, tái ghim 95 s, burst 20.625,1/18.125,1
  kB/s, runs [], bal≥6M 6/6, <512k 6/6, <300k 0/0). T5-249 §2c ghi rõ:
  T5 đếm lại độc lập từng con số trước khi đọc file out của T9. T5-249
  §2 đề xuất cùng verdict KHÔNG GHIM với cùng lập luận (C1–C4).
  (Ghi chú: bản `t9-249-pin207.out` đầu ghi nhãn "T9-247 main/live" —
  NHÃN SAI, log là của T9-248; T5-249 §2c phát hiện; T9 đã sửa nhãn
  thành "T9-248 main/live" và chạy lại script 09:38:31Z — số liệu
  KHÔNG ĐỔI.)
- Số liệu (cả hai sampler KHỚP):

| | T9-248 main | T9-248 live |
|---|---|---|
| n / khoảng | 119, 05:41:51Z–07:39:56Z | 119, 05:41:51Z–07:39:52Z |
| CEIL-samples | 0 | 0 |
| maxbal | 6.240.648 (**96,85%**) | 6.240.648 (**96,85%**) |
| minavail | 376.140 @07:36:56Z | 405.284 @07:36:52Z |
| first | 05:41:51Z bal 3.993.412 avail 2.134.408 load1 3,88 | 05:41:51Z bal 3.993.412 avail 2.121.056 load1 3,88 |
| last | **07:39:56Z bal 5.845.696 (90,72%) avail 763.548 load1 0,08 gap 598.128** | **07:39:52Z bal 5.845.696 (90,72%) avail 727.136 load1 0,08 gap 598.128** |
| max-rise | 378.972 kB/phút (05:47:51→05:48:51Z) | 378.972 kB/phút (05:47:51→05:48:51Z) |
| max-fall | −1.769.472 kB/phút (07:01:56→07:02:56Z) | −1.719.564 kB/phút (07:01:52→07:02:52Z) |
| last-pair-rise | **+120.968 kB/phút (ĐANG LEO vào lúc mẫu cuối)** | **+120.968 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **−11 / 22 / 29 s** | **−7 / 26 / 33 s** |
| tái ghim (max-rise) | **95 s = 3,3× đuôi off40** | **95 s = 2,9× đuôi off40** |
| tái ghim (last-pair-rise) | 297 s | 297 s |
| burst cần / burst-max #173 | **20.625,1 kB/s = 2,24×** | **18.125,1 kB/s = 1,97×** |
| bal≥6M | 6 (07:29:56–07:36:56Z) | 6 (07:29:52–07:36:52Z) |
| CEIL runs | [] | [] |

- UNION n=238, CEIL-samples=0, maxbal=6.240.648, minavail=376.140.
- Đầu đời mù 932 s (sinh 05:26:19Z → mẫu đầu 05:41:51Z; wall-corrected
  ~899 s) — không ảnh hưởng pin-cuối (chỉ xét cuối đời).
- **Đuôi mù cuối đời ~0 s theo khung naive (ÂM), 29/33 s theo khung off40:**
  sampler main mẫu cuối 07:39:56Z, live 07:39:52Z — SAU btime chết
  07:39:45Z 11 s / 7 s. Đây là lệch đồng hồ ~11 s tại biên reboot (đồng hồ
  wall của boot cũ chạy nhanh hơn btime của boot mới chừng đó — cùng họ
  với offset tường-nhanh 33–40 s đã biết; T5-249 §1a ghi nhận watcher-247
  poll cuối 07:40:05Z, cũng SAU btime #208 20 s — cùng hiện tượng, hai
  nguồn độc lập). Sampler quan sát thực chất tới sát lúc chết: đuôi mù
  thực chất ~0 s — ngắn nhất kể từ khi đo pin theo khung naive (ngắn hơn
  đuôi #200: 11/13 s naive). Theo khung off40 (quy ước đứng), đuôi là
  29/33 s; T9 trình cả hai khung, không gộp thành một con số duy nhất.
- Diễn biến cuối đời: balloon leo lên ≥6M lần đầu 07:29:56Z, đạt đỉnh
  6.240.648 (96,85%) lúc 07:36:56Z, rồi XẢ −602.372 kB trong 1 phút
  (07:36:56Z → 07:37:56Z: 6.240.648 → 5.638.276), sau đó leo lại
  +120.968 kB/phút trong 2 phút cuối tới mẫu cuối 5.845.696. Balloon
  KHÔNG chạm trần lần nào trong 238 mẫu; 6 mẫu ≥6M đều trong dải
  07:29:56–07:36:56Z.
- Áp tiêu chí: (C1) mẫu cuối dưới CEIL với gap ĐÁNG KỂ (598.128 kB =
  9,28% CEIL — lớn hơn gap #206 3.620 kB ~165×) NHƯNG đang LEO
  (+120.968 kB/phút) — không thỏa trọn nhánh KHÔNG GHIM (gap đáng kể +
  đang rơi/đứng); cũng không thỏa nhánh GHIM (gap ≠ 0, chưa từng chạm
  CEIL). Hướng KHÔNG GHIM-leaning, cần C2/C3 quyết. (C2) tái ghim ở
  max-rise: **95 s ≫ đuôi off40 29/33 s (2,9–3,3×)**; ở last-pair-rise:
  297 s ≫ đuôi — balloon KHÔNG thể tái ghim trong đuôi mù ở bất kỳ tốc
  độ leo nào quan sát được trên chính boot này. (C3) burst cần
  20.625/18.125 kB/s = **2,24×/1,97×** burst-max — cần một burst nhanh
  hơn bất kỳ burst nào từng quan sát ở CẢ HAI sampler. (C4) verdict
  KHÔNG GHIM đứng ở mọi offset 33–40 s (đuôi off33 22/26 s → tái ghim
  95 s = 4,3×/3,7×; đuôi off40 29/33 s → 3,3×/2,9×) — ổn định.
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.** Caveat trình đủ: mẫu
  cuối đang leo +120.968 kB/phút (không rơi/đứng như #205); nếu parent
  thấy nhánh (C1) chưa đủ vì đang leo, có thể hạ xuống KĐDK — nhưng C2
  (95 s ≫ 29/33 s, biên ~3×) + C3 (burst > max ở cả hai sampler) là hai
  tiêu chí độc lập cùng hướng KHÔNG GHIM, và đuôi mù chỉ ~30 s nên
  không có chỗ cho một lần chạm-trần-rồi-xả kín đáo nào khác ngoài mẫu
  cuối đã quan sát.

### 3.2 Pin-cuối #201/#202/#204/#205/#206 — giữ verdict (không đếm lại)

- #201/#202/#204/#205/#206 đã phán ở §14.2-246/247/248 (parent FINAL);
  log T9 không có mẫu mới nào trên 5 boot này trong đợt 249 (daemon
  T9-249 chỉ chạy trên #208). Không thay đổi. #206 = KĐDK (parent FINAL
  ở (f)-248).

### 3.3 Pin #203 — KHÔNG ĐỦ DỮ KIỆN (0 mẫu sampler)

- 0 lần xuất hiện boot_id `8b01a539` trong cả 8 log T9 (T9-246/T9-247/
  T9-248/T9-249 main/live — grep trực tiếp lúc 10:36Z: 0/0/0/0/0/0/0/0;
  đợt 248 chỉ chạy trên #207; đợt 249 chỉ chạy trên #208/#209). Không n,
  không max, không mẫu cuối, không đuôi để tính. Đồng thuận T01-246 §4
  + T56-246 F-246-T56-1 + T9-246 §3.4 + T9-247 §3.4 + T9-248 §3.3.

## §4. E-247 — KHÔNG có lần ghìm mới trên #207; VẪN MỞ, tổng GIỮ 10

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ
  31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN).
  Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1
  trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần).

### 4.1 Trên #207 — KHÔNG có lần ghìm mới (tới lúc chết)

- 0 mẫu CEIL trong 119 mẫu/sampler; max 96,85% CEIL — chưa chạm trần lần
  nào. 6 mẫu ≥6M (07:29:56–07:36:56Z) đều dưới CEIL, balloon xả ngay sau
  đỉnh (−602.372 kB trong 1 phút). Không lần ghìm mới trên #207.
  **Tổng lần ghìm GIỮ 10** (#176/#177/#178/#180/#187/#194/#195 + #199
  thứ 8 + #200 thứ 9 + **#206 thứ 10 — parent đã CHẤP NHẬN ở (f)-248**).
  E-247 VẪN MỞ.

### 4.2 Trên #208 — KHÔNG có lần ghìm mới (tới lúc chết); trên #209 — RUN CEIL n=4 ỨNG VIÊN (boot vẫn sống lúc freeze)

- **#208: 0 mẫu CEIL trong 78 mẫu/sampler; max 6.035.260 (93,65% CEIL)**
  — chưa chạm trần lần nào. Không lần ghìm mới trên #208. (Dữ kiện
  pin-cuối #208 cho T9-250: n=78/78, 08:40:24Z–09:57:28Z/25Z; maxbal
  6.035.260 @08:40:24Z (mẫu đầu); mẫu cuối 09:57:28Z bal 4.288.516
  (66,54% CEIL) avail 1.364.908 load1 1,38 / live 09:57:25Z bal 4.288.516
  avail 1.523.100 load1 1,50; đuôi mù naive ~3 s main / ~6 s live
  (chết 09:57:31Z), off40 ~43 s / ~46 s — khung off40 mới là khung thật
  (b2watch kiếp 1 viết tới timestamp 09:58:13Z, tức wall cũ nhanh ~42 s
  — xem §9); T9-250 phán pin-cuối #208; T9-249 KHÔNG phán ở đây.)
- **#209 — RUN CEIL n=4 LIÊN TIẾP CẢ HAI SAMPLER (ỨNG VIÊN LẦN GHÌM,
  CHƯA PHÁN): 10:27:21–10:30:22Z main / 10:27:20–10:30:20Z live**,
  balloon DÍNH đúng CEIL 6.443.824 suốt 4 phút; sau run XẢ ngay về SAG
  6.247.216 lúc 10:31:21Z/20Z (cùng mẫu #195: xả hẳn sau ghìm mà vẫn
  chấp nhận). **Caveat nêu rõ để T9-250/parent quyết: load1 1,10/1,04/
  1,05/1,05 — KHÔNG "hoàn toàn nhàn" theo nghĩa chặt (cả 4 mẫu đều
  > 1,0, dù < 1,5); 0 B2 spike trong cửa sổ run** (spike cuối 10:12:23Z;
  B2 #59 frozen 483 spike, không spike nào 10:27–10:31Z). Balloon leo
  dần lên trần (10:22:21Z 6.032.916 → 10:27:21Z CEIL) rồi xả — không phải
  chạm đơn lẻ. Boot #209 VẪN SỐNG lúc freeze nên run CÓ THỂ kéo dài thêm
  sau freeze (log sống tiếp tục) — **T9-249 KHÔNG đếm đây là lần ghìm
  #11; T9-250 phán khi #209 chết (hoặc khi run kết thúc + đủ hồ sơ)**.
  **Tổng lần ghìm GIỮ 10.** E-247 VẪN MỞ.

## §5. B2 #58 (đợt 248, hoàn chỉnh) + B2 #59 (đợt 249) + live-check #66/#67 + birefnet

- **B2 #58 (đợt 248, cửa sổ đầy đủ [05:35:51Z, 08:35:51Z]): 392 spike**
  (bằng số frozen — log T9-248 `b2-spikes.log` md5 `c8523929` KHÔNG ĐỔI
  so với FROZEN; spike cuối 07:04:42Z; 0 spike mới sau freeze vì b2watch
  không ghi thêm dòng nào sau 07:04:42Z — kiểm trực tiếp md5).
  Caveat: b2watch chết theo reboot 07:39:45Z — spike 07:39:45–08:35:51Z
  (nếu có) không quan sát được; 392 là số spike QUAN SÁT ĐƯỢC. Đầu đợt
  mù 6 phút (05:35:51–05:41:51Z, b2watch chưa chạy) — cùng caveat như
  mọi đợt.
- Theo giờ (#58): 05:xx **89**, 06:xx **298**, 07:xx **5**.
- Theo top comm (#58): chrome **207**, WebKitWebProces **83**, python3
  **51**, hatch **23**, MainThread **18**, find **6**, privsep-test-fu
  **3**, ffmpeg **1**. `ps still top` = 0.
- Theo boot (#58): **#207 392** (tổng 392 — KHỚP).
- **B2 #59 (đợt 249, frozen, cửa sổ [08:35:51Z, freeze 10:35:18Z)):
  483 spike** (log T9-249 đóng băng; spike đầu 08:42:42Z, cuối 10:12:23Z
  — không spike nào sau 10:12:23Z: tải < 3,0 suốt ~23 phút cuối tới
  freeze theo b2watch).
- Theo giờ (#59): 08:xx **127**, 09:xx **304**, 10:xx **52**.
- Theo top comm (#59): chrome **245**, WebKitWebProces **76**,
  MainThread **43**, hatch **40**, python3 **39**, ffmpeg **19**, find
  **19**, ffprobe **1**, npm **1**. `ps still top` = 0.
- Theo boot (#59): **#208 425**, **#209 58** (tổng 483 — KHỚP).
  Caveat: b2watch chết theo reboot 09:57:31Z, khởi động lại 09:59:20Z —
  spike 09:57:31–09:59:20Z (nếu có) không quan sát được; 483 là số spike
  QUAN SÁT ĐƯỢC. Đầu đợt mù 4m33s (08:35:51–08:40:24Z, b2watch chưa
  chạy) — cùng caveat như mọi đợt.
- **Live-check #67 (đợt 249, frozen): KHÔNG ĐẠT.** Live 114 mẫu trong
  cửa sổ đợt 249 tới freeze (08:40:25–10:34:20Z); max avail 3.325.104 kB
  (#208 @08:48:25Z) = 52,9% GUARD. **0/114 mẫu ≥ GUARD.** Tổng live =
  6.732 + 114 = **6.846**; tổng FIRE giữ 2 (0 WOULD-FIRE đợt 249 — không
  có `birefnet-trigger.log` trong `autotrigger-live/round249-t9/`; 114/114
  mẫu live đều `trigger=watch consec=0`).
- **Live-check #66 (đợt 248, cửa sổ đầy đủ): KHÔNG ĐẠT.** Live 119 mẫu
  trong cửa sổ đợt 248 (frozen 86 + sau freeze 33, 07:07:52–07:39:52Z);
  max avail 3.974.752 kB (#207 @05:45:51Z) = 63,2% GUARD (KHÔNG ĐỔI so
  với bản frozen — max nằm trong tập frozen). **0/119 mẫu ≥ GUARD.**
  Tổng live = 6.699 + 33 = **6.732** (sau khi hoàn chỉnh #66).
  Caveat: live 07:39:52–08:35:51Z không quan sát được (sampler chết theo
  reboot; sampler mới chỉ chạy từ 08:40:24Z, sau khi cửa sổ đóng) — 119
  là số mẫu QUAN SÁT ĐƯỢC.
- **Live-check #67 (đợt 249, frozen): KHÔNG ĐẠT.** Live 114 mẫu trong
  cửa sổ đợt 249 tới freeze (08:40:25–10:34:20Z); max avail 3.325.104 kB
  (#208 @08:48:25Z) = 52,9% GUARD (xem §5). **0/114 mẫu ≥ GUARD.**
  Tổng live = 6.732 + 114 = **6.846** (sau khi cộng #67).
  Caveat: live 09:57:25–09:59:20Z không quan sát được (sampler chết theo
  reboot; khe mù 115 s) — 114 là số mẫu QUAN SÁT ĐƯỢC.
- **Birefnet: 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round249-t9/`; 119/119
  mẫu live đợt 248 đều `trigger=watch consec=0` — kiểm trực tiếp;
  114/114 mẫu live đợt 249 đều `trigger=watch consec=0` — kiểm trực
  tiếp).

## §6. ENOSPC — driver T9 (cho T2-248/T2-249)

- `driver-FROZEN.out` (T9-248, md5 `094cd114`):
  - open-248 05:41:51Z (#207): enospc **3**.
  - mid-248 07:07:16Z (#207): enospc **79**.
  - close-248 08:30Z: **KHÔNG BAO GIỜ CHẠY** (driver T9-248 chết theo
    reboot 07:39:45Z — xem §9; tái tạo dưới đây, số liệu thuộc T9-249).
- **ENOSPC close-248 08:30Z = 43 (TÁI TẠO — probe KHÔNG BAO GIỜ chạy).**
  Phương pháp của probe (`journalctl -b 0 | grep -c 'No space left on
  device'` — đếm toàn bộ entry ENOSPC trong journal của boot hiện tại
  tại lúc probe): `journalctl -b 0 --until "2026-12-07 08:30:00"` =
  **43**; `--until 08:30:59` = **44**. Entry thứ 44 lúc **08:30:30.xxxZ**
  (cadence ~70 s: 08:29:20Z → 08:30:30Z → 08:31:40Z). Driver loop kiểm
  tra mỗi 20 s nên lần kiểm đầu tiên trong phút 08:30 rơi vào
  [08:30:00, 08:30:20) và probe chạy ngay sau đó (gate CLEAR, journalctl
  < 1 s) — TRƯỚC entry 08:30:30Z. Giá trị probe ĐÃ ĐO (nếu chạy) là
  **43**. Đối chiếu: open-249 08:40:25Z = 52 (cadence 70 s khớp:
  43 @08:30:00 + 9 entry tới 08:39:50Z = 52). Tại 08:30Z boot hiện tại
  là #208 (boot 07:39:45Z) nên probe (nếu chạy) đã đếm trên journal
  #208 — giá trị 43 này là số probe ĐÃ ĐO, không phải số #207.
  Journal #207 ĐÃ MẤT (`journalctl --list-boots` chỉ còn #208, entry đầu
  07:40:02Z) — ENOSPC #207 FINAL do T2-249 phán từ dữ kiện khác.
- Headroom inotify (driver T9-249): open-249 08:40:25Z (#208) **0**;
  relaunch-249 09:59:20Z (#209) **0**; mid-249 10:05:01Z (#209) **0**
  (cap 30.000, ceiling 63.737; cả 3 lần bắn trùng đều headroom=0).
  Headroom 0/0/0 — về lại 0 sau mid-247 = 1 (đợt 247).
- Driver T9-249: open-249 08:40:25Z (#208) enospc **52** (enospc-inotify
  52, enospc-failed 52); **relaunch-249 09:59:20Z (#209) enospc 0**
  (journal mới của #209 — KHÔNG so sánh được với 52 của #208);
  **mid-249 10:05:01Z (#209) enospc 5** (enospc-inotify 5,
  enospc-failed 5); close-249 ~11:30Z: CHƯA CHẠY (sau khi T9 nộp cờ;
  driver vẫn chạy — số liệu thuộc T9-250).
- **LƯU Ý driver — mid-249 bắn TRÙNG 3 lần trong cùng phút 10:05Z:**
  10:05:01Z enospc=5, 10:05:21Z enospc=5, 10:05:42Z enospc=6 (đều trên
  journal #209; entry ENOSPC thứ 6 của #209 rơi vào giữa lần bắn 2 và 3
  — cadence ~70 s). Nguyên nhân: vòng lặp driver kiểm `HM = "10:05"`
  mỗi ~20 s nên khớp 3 lần trong cùng phút (lỗi cấu trúc vòng lặp —
  đợt 248 không lộ vì mid-248 bị W1b DEFERRED tới 07:07:16Z nên chỉ bắn
  1 lần). **Giá trị mid-249 lấy lần bắn ĐẦU: 5 @10:05:01Z** (đúng mốc
  probe 10:05Z); 2 lần bắn sau là trùng lặp, KHÔNG phải 2 probe riêng.
  Nợ sửa cho T9-250: thêm cờ "đã bắn" (done-flag) cho mỗi mốc probe
  trong driver. KHÔNG phải vi phạm gate (cả 3 lần bắn đều gate CLEAR,
  không cửa nào mở lúc 10:05Z).

## §7. DECODE / W1 — mẫu đo trong cửa (miễn trừ theo lệ đứng)

- Cửa DECODE của P3-249 (P3-249 §2 — nguồn chính; T4-249 poller
  corroboration, xem dưới):
  **S1 (smoke) 08:46:05–08:49:07Z**; **D1 (driver) 08:49:12–09:25:50Z**
  (long+a+b+c+d, 5/5 OK att1). Khe G1 08:49:07–08:49:12Z (5 s).
- **W1: 0 CỬA trong đợt 249** (T4-249: 0 attempt — poller hết hạn chờ
  10:30Z, gate không bao giờ mở; xem §10). Không có mẫu/spike nào
  trong cửa W1 vì không có cửa nào.
- Từ `t9-249-analyze.out` + `t9-249-live-analyze.out` (cả hai sampler
  KHỚP):
  - Sampler: S1-outer/inner **n=3, gateA 3, ceil 0**, load1 5,16–8,89;
    D1-outer/inner **n=37, gateA 26 main / 27 live, ceil 0**, load1
    0,23–6,91 (cả hai). Tổng mẫu trong cửa DECODE: **40 + 40 = 80**.
  - B2watch: S1 **n=37**, load1 max 9,91, top chrome 23 / find 10 /
    hatch 4; D1 **n=150**, load1 max 7,15, top chrome 117 / hatch 29 /
    find 3. Tổng spike trong cửa DECODE: **187**.
- **Lớp đo đạc đứng (sampler/b2watch append theo cadence) được MIỄN TRỪ
  theo lệ (p)-204..208** — tiền lệ F-243-T9-1 (T9-243 tự báo 76 mẫu + 161
  spike trong cửa DECODE, parent MIỄN TRỪ ở (h)-243). T9-249 ghi nhận số
  mẫu/spike trong cửa như trên, **parent phán miễn trừ** (T9 không tự gán
  F-number cho lớp đo đạc đứng).
- Corroboration cửa: P3-249 §2 (2 cửa S1/D1 — KHỚP từng giây với
  windows.py của T9); T4-249 poller ghi 1 cửa DECODE gộp theo chu kỳ poll
  45 s (mở 08:45:45–08:46:31Z + đóng 09:25:41–09:26:26Z — KHỚP S1/D1
  trong sai số poll); T4-249 §7.2 quét cửa DECODE: **S1: 6 file ngoài
  round249-p3** (T8 ×1, P2 ×1, T56 ×4); **D1: 1 sự kiện mới** (T2 ×1);
  **khe G1: 1 file** (T2 birth); repo-1 mtime trong S1/D1: **0** —
  **T9 có 0 file trong quét của T4** (mọi lần ghi phi-append của T9 đều
  ngoài cửa; log append có mtime trôi qua khỏi cửa nên không rơi vào quét
  `-newermt` theo biên cửa — xem §8). T2-249 §10 quét độc lập: S1 6,
  D1 1 — KHỚP T4 từng file. P3-249 LIMITS KHÔNG có §13 quét cửa (file
  kết ở §12.1) — T4/T2 là nguồn quét độc lập đợt này.

## §8. Kỷ luật DECODE/W1 — T9 TỰ BÁO 0 LẦN GHI TRONG CỬA (parent phán)

- **T9-249: 0 lần ghi phi-append trong cửa DECODE (S1/D1) và 0 lần trong
  cửa W1 (0 cửa tồn tại).** Mọi lần ghi của T9 trong đợt này (kiểm gate
  riêng từng lần — xem dưới) đều ngoài cửa. Xác minh độc lập bằng quét
  birth-time + mtime trên toàn bộ `round249-t9/` lúc 10:36Z: **0 file có
  birth hay mtime trong S1/D1** (file sớm nhất trong cửa sổ phân tích:
  DRAFT-LIMITS.md birth 08:43:36Z — TRƯỚC S1 08:46:05Z; các file phân
  tích 08:42:05–08:42:06Z; mọi lần sửa sau D1 đóng 09:25:50Z).
  - Kiểm 4 pid cũ 08:39:30Z (chỉ đọc /proc — trước khi marker DECODE
    đầu tiên của đợt 249 lên 08:46:05Z).
  - Setup + copy script 08:40:10Z (kiểm VẮNG trong cùng lệnh).
  - Launch 4 daemon kiếp 1 08:40:24Z (kiểm VẮNG trong cùng lệnh).
  - Script `t9-249-pin207.py` + chạy phân tích 08:41–08:42Z (kiểm VẮNG
    trong cùng lệnh — TRƯỚC S1).
  - Sửa nhãn pin207.out + chạy lại 09:38:31Z; sửa windows.py 09:39:00Z;
    sửa DRAFT-LIMITS.md 09:38:49Z (kiểm VẮNG trong cùng lệnh — SAU khi
    D1 đóng 09:25:50Z).
  - Relaunch 4 daemon kiếp 2 09:59:20Z (kiểm VẮNG trong cùng lệnh — SAU
    khi D1 đóng; không cửa nào mở lúc đó).
  - Freeze 10:35:18Z (kiểm VẮNG trong cùng lệnh — SAU khi D1 đóng; 0
    cửa W1 tồn tại).
  - Ghi LIMITS/.done/paths này ~10:36Z (kiểm VẮNG trong cùng lượt — xem
    đầu log lệnh).
- **Driver T9 KHÔNG vi phạm:** 0 lần probe trong cửa (mở 08:40:25Z trước
  S1; relaunch 09:59:20Z sau D1; mid 10:05:01Z sau D1, không cửa W1).
  Mid-249 bắn trùng 3 lần trong phút 10:05Z (5/5/6 — xem §6): KHÔNG phải
  vi phạm gate (cả 3 lần đều gate CLEAR), là lỗi vòng lặp driver — nợ
  sửa cho T9-250 (thêm done-flag mỗi mốc probe).
- **Chuỗi W1 0-vi-phạm: GIỮ 0 — T9 KHÔNG ĐỀ XUẤT khởi động lại.**
  Điều kiện KHÔNG thỏa: đợt này KHÔNG CÓ cửa W1 nào (T4 0 attempt) nên
  không tồn tại "đợt sạch W1" (một đợt có cửa W1 mà không ai vi phạm) để
  tính lại chuỗi từ 0 → 1. T9 trình đủ dữ kiện, parent quyết: GIỮ 0 (đề
  xuất của T9 — không có vi phạm nào xảy ra, nhưng cũng không có cửa nào
  để chứng minh kỷ luật), hoặc 0 → 1 nếu parent coi "0 cửa + 0 vi phạm"
  là đợt sạch W1. (Tiền lệ (i)-247: T9 không ghi không đủ để khởi động
  lại khi có vi phạm khác trong đợt — đợt này không có vi phạm W1 nào
  của bất kỳ luồng nào, vì không có cửa W1.)
- **DECODE — các vi phạm khác trong đợt (ghi nhận, parent phán):**
  F-249-P2-1 (P2 tự báo: `pan249c-results.json` 08:46:18.987Z trong S1);
  F-249-T56-1 (T56 tự báo: 5 lần ghi 08:48:47Z trong S1); T8 tự báo
  F-249-T8-7 (waiter — xem T8-249 §1); T2 có 1 sự kiện mtime trong D1
  (`blind249-gen.log` 09:04:46Z — T2 không tự gán F, T10/parent phán);
  T4 quét: S1 6 file (T8 ×1, P2 ×1, T56 ×4), D1 1 sự kiện (T2 ×1),
  G1 1 file (T2 birth), repo-1 0. P1 tự báo 0 ghi trong S1/D1 (soạn trong
  /tmp, copy sau gate CLEAR 09:27:35Z). Chuỗi DECODE vào đợt = 81
  (parent (h)-248); T56 đề xuất 81 → 82 (F-249-T56-1); P2 đề xuất 81 → 82
  (F-249-P2-1) — parent quyết số F mới (xem T4-249 §7.2: chuỗi 81 → 82
  đề xuất).

## §9. Boot #207 / #208 / #209 — reboot trước đợt + reboot GIỮA đợt + relaunch + daemon

- Boot lúc mở đợt 249: **#208**, btime **1796629185 = 07:39:45Z**,
  boot_id **`2f550321-ce94-4ef7-8f3d-235fe862b5a3`** (T9 kiểm trực tiếp
  lúc 08:39:30Z + lúc launch 08:40:24Z — KHỚP; T01-249 §2 survey 12/12;
  reboot #207→#208 lần 27).
- **Reboot #207→#208 lúc 07:39:45Z, TRƯỚC khi mở đợt 56m06s, lần thứ
  27** (T01-249/T5-249/T56-249/T7-249 đồng thuận). **#207 sống 8.006 s**
  (05:26:19Z → 07:39:45Z). Đợt 249 mở trên #208 đã sống 3.366 s lúc mở.
- **Reboot #208→#209 lúc 09:57:31Z, GIỮA ĐỢT 249, lần thứ 28**
  (btime mới 1796637451, boot_id `57e4b5f6-f22d-460b-bbed-e8e319ff3079`
  — T9 kiểm trực tiếp lúc 09:58:47Z + lúc relaunch 09:59:20Z — KHỚP;
  T4-249 §5.6 đồng thuận: #208 sống 8.266 s, khung reboot thấy lần cuối
  #208 poll #97 09:57:34Z, thấy lần đầu #209 btime 09:57:31Z).
  **#208 sống 8.266 s** (07:39:45Z → 09:57:31Z). Reboot xảy ra 1h21m40s
  sau khi đợt mở; không lên kế hoạch (cùng chuỗi reboot không lên kế
  hoạch lần 23–28).
- **4 daemon pid cũ của T9-248 (sampler 12805, live 12806, b2watch 12807,
  driver 12808) — ĐÃ CHẾT khi T9-249 kiểm trực tiếp `/proc` lúc
  08:39:30Z** (cả 4 đều không còn `/proc/<pid>`). Chúng chết theo reboot
  #207→#208 07:39:45Z: bằng chứng — sampler main mẫu cuối 07:39:56Z +
  live 07:39:52Z (xem §3.1 về lệch đồng hồ ~11 s); b2watch spike cuối
  07:04:42Z (load < 3,0 sau đó nên không spike — không chứng minh được
  thời điểm chết, nhưng cùng phiên với sampler); driver im từ mid-248
  07:07:16Z (không có lần ghi nào sau đó — probe tiếp theo là close-248
  08:30Z, sau reboot). T9-249 KHÔNG kill thêm pid nào; ghi rõ phương
  pháp xác minh (đọc `/proc` từng pid + btime đã đổi 1796629185 +
  uptime ~59 phút lúc kiểm).
- T9-249 launch kiếp 1 08:40:24Z (gate CLEAR — chưa có marker nào lúc đó;
  marker DECODE đầu tiên của đợt 249 lên 08:46:05Z, sau launch 5m41s):
  sampler pid 11068, live pid 11069, b2watch pid 11071, driver pid
  11073. Khe mẫu đợt 249: 4m33s đầu đợt (08:35:51–08:40:24Z, trước khi
  sampler chạy).
- **Reboot giữa đợt giết cả 4 daemon kiếp 1 (chết 09:57:31Z theo btime).**
  Sampler main mẫu cuối 09:57:28Z, live 09:57:25Z (đuôi naive ~3 s / ~6 s
  — xem ghi chú lệch đồng hồ dưới); driver kiếp 1 chết TRƯỚC khi kịp bắn
  mid-249 10:05Z; **b2watch kiếp 1 spike cuối timestamp 09:58:13Z
  (boot #208) — 42 s SAU btime chết, cùng 6 spike trước đó 09:57:43–
  09:58:08Z (7 spike timestamp sau btime chết)**. Đây là cùng hiện tượng
  lệch đồng hồ tại biên reboot như sampler #207 (11 s) / watcher-248
  (20 s) / T4 poll #97 (09:57:34Z, +3 s): đồng hồ wall của boot cũ chạy
  nhanh hơn btime của boot mới — ở biên này chừng ~42 s (suy từ spike
  b2watch cuối), khớp quy ước tường-nhanh đứng ~33–40 s (T2-242/243).
  Hệ quả: đuôi mù thật của pin #208 ≈ 43–45 s theo khung off40 (KHÔNG
  phải 3 s naive — xem §4.2); khe mù reboot thật ≈ 154 s (KHÔNG phải
  112 s naive — xem §1).
  T9-249 phát hiện reboot lúc 09:58:47Z (btime đã đổi 1796637451) và
  **khởi động lại 4 daemon kiếp 2 lúc 09:59:20Z** (gate CLEAR — không
  marker nào lúc đó): sampler pid 3157, live pid 3158, b2watch pid 3159,
  driver pid 3160 (driver relaunch `t9-249-driver-relaunch.sh` — probe
  đầu tag `relaunch-249` thay vì `open-249` để không trùng mốc mở đợt).
  Khe mù do reboot: main 112 s (09:57:28Z → 09:59:20Z), live 115 s
  (09:57:25Z → 09:59:20Z). Cả 4 daemon kiếp 2 VẪN SỐNG lúc freeze
  (kiểm 10:35:22Z) và sau khi nộp cờ (driver close-249 11:30Z chưa chạy
  — số liệu thuộc T9-250).
- #209 VẪN SỐNG lúc freeze (btime 1796637451; tuổi 2.267 s ≈ 37m47s lúc
  10:35:18Z). **Cell #208 TRẦN lúc T01-249/T56-249 đo** (POSTBOOT #208 =
  FAIL đề xuất — T56-249 §1: poll0 + poll1 byte-identical FAIL 1.146 B /
  `d0533ed7`; T01-249 selfcheck 08:40:59Z: lib 0/6, GST 0/0, dpkg 2 dòng,
  cache 0 — KHỚP; replay CHƯA CHẠY; caveat replay muộn tiền lệ #75).
  **Cell #209 TBD lúc T56-250 đo** (POSTBOOT #209 = TBD — T56-250;
  T4-249 ghi RAM toàn phiên min 333 MB poll #136 10:29:45Z — cell #209
  cạn RAM dần về cuối đợt).

## §10. Yên #114 + đối chiếu (ghi nhận, không phán)

- Yên #114 thuộc T4-249: **0 attempt — KHÔNG CÓ LƯỢT HỢP LỆ** (poller
  136 poll thật, 2 instance, 2 boot; hết hạn chờ 10:30Z, gate0 KHÔNG BAO
  GIỜ ĐẠT — POSTBOOT #208 = FAIL đề xuất; cờ T5 chưa-có 136/136).
  **P3' GIỮ 71; median n GIỮ 66, mean GIỮ 48,0455; gap GIỮ 5; chuỗi
  0-valid 0 → 1 (ĐỨT — đợt đầu tiên không có lượt hợp lệ sau 2 đợt liên
  tiếp có: #112 1/2, #113 1/2).** Labellag/lag5 GIỮ 4. T9 chỉ ghi:
  gateA sampler 84/114 main, 87/114 live — không suy ra verdict yên.
- Đối chiếu chéo: T5-249 (`t5-249-pin207.py` 34 PASS/0 FAIL — KHỚP TỪNG
  SỐ với T9, §3.1; replay #207 = FULL đề xuất, chuỗi FULL 2 → 3 nếu
  parent chấp nhận; `t5-249-verify-replay.py` 20 PASS/0 FAIL;
  `t5-249-b2-live.py` 23 PASS/0 FAIL — KHỚP T9 từng số B2 #58/live #66/
  RAM-min 248; T5 ghi chú 2 điểm nhỏ của T9: xả −602.408 sai 36 kB →
  −602.372 (ĐÃ SỬA) + nhãn "T9-247" trong pin207.out (ĐÃ SỬA, chạy lại
  09:38:31Z); T5 phát hiện xung đột đánh số B2/live-check — tiền lệ 3
  đợt cho số hoàn chỉnh đợt 248 là **#58/#66**, #59/#67 là số ĐÔNG BANG
  đợt 249 — T9-249 theo tiền lệ (xem §5); parent quyết);
  T01-249 (boot #208 survey 12/12; #207 survey 12/12 làm live ở đợt
  248 — đã tính trong marker 137; reboot lần 27; GAP §176 append 08:42Z
  → 1.912.569 B / `9fa56c74`, 3.244 dòng; T9-249 KHÔNG cần kill 4 pid
  12805–12808 — KHỚP kiểm trực tiếp của T9 §9); T2-249 ((m) #207 = 0
  FINAL đề xuất, n GIỮ 105/122; ENOSPC #207 = UNDETERMINED FINAL đề xuất,
  chuỗi 109 → 110; quét DECODE S1 6 / D1 1 — KHỚP T4 từng file);
  T56-249 (POSTBOOT #208 = FAIL đề xuất, poll0 + poll1 byte-identical
  1.146 B / `d0533ed7`; watcher-248 chết CÙNG reboot, poll cuối wall
  07:40:05Z — KHỚP lệch đồng hồ §9; STALE 20 → 20 GIỮ; F-249-T56-1 tự
  báo 5 lần ghi trong S1); T7-249 (CA #81 CHƯA PHÁN — run mở đợt còn
  chạy lúc T7 nộp; xem T7-249 §1); P3-249 (J live 29/29; J15 0/1136;
  N11b n 62 → 63; 1 clamp (i) TÁI DIỄN; RMS=0 (A) 0 mẫu CẢ 6 PASS — LẦN
  ĐẦU SẠCH CẢ 6 KỂ TỪ 244; PFR 0/267; **sampler v2 KHÔNG CHẠY
  (early-rate 0/16 = 0,0% ≤ 15%) — tắt đợt thứ 2 liên tiếp, chuỗi BẬT
  GIỮ 0**; T9 BẬT lần thứ 5 liên tiếp — xem §0/§9); P4-249 (harness
  N2a lần 51: 55/56 ×3 — GIỮ CHƯA; 5/6 trên #208 — kẹt mới P4-lần2;
  T4 chưa nộp nên W1 toàn đợt do T4/T10 xác nhận sau — nay T4 đã nộp:
  0 cửa W1); P1-249 (tự báo 0 ghi trong S1/D1; delay preview ~7 frame
  đã triển khai — xem P1-249 §10); P2-249 (F-249-P2-1 tự báo 1 file
  trong S1; volkey B run 2 0,0885 dB VƯỢT — ĐỀ XUẤT MỞ LẠI F-243-P2-1);
  T8-249 (harness 5/6 trên #208; O8 KHÔNG CHẠY vì reboot; F-249-T8-7
  tự báo).
- Đã nộp lúc T9 đóng cờ (10:36Z): 11/12 luồng (P1, P2, P3, P4, T01, T2,
  T4, T56, T5, T7, T8 + T9 này). T10 = 13th.

## §11. Bàn giao đợt 248 (theo (m)-248) + nợ đứng

- **B2 #58 = 392 spike** (số đầy đủ cửa sổ đợt 248 từ log T9-248;
  bằng số frozen — 0 spike mới sau freeze; xem §5).
- **Live-check #66 = KHÔNG ĐẠT (hoàn chỉnh).** Live 119 mẫu trong cửa sổ
  đợt 248 [05:35:51Z, 08:35:51Z] (frozen 86 + sau-freeze 33 tới
  07:39:52Z); max avail 3.974.752 kB = 63,2% GUARD (KHÔNG ĐỔI — max nằm
  trong tập frozen); **0 mẫu ≥ GUARD**. Tổng live = 6.699 + 33 =
  **6.732** (sau khi hoàn chỉnh #66); #67 cộng thêm 114 → **6.846**
  (xem §5).
- **RAM-min đợt 248 (cửa sổ đầy đủ) = 376.140 kB main / 405.284 kB live
  — ĐÍNH CHÍNH T9-248 §2.** Main min **376.140 kB** @07:36:56Z, boot
  #207, bal 6.240.648 (96,85% CEIL), load 0,35; live min **405.284 kB**
  @07:36:52Z, boot #207, bal 6.240.648, load 0,29. Cả hai mẫu đều sau
  freeze T9-248 (07:07:50Z) nhưng trong cửa sổ đợt 248
  [05:35:51Z, 08:35:51Z) — cùng mẫu đính chính như B2 #57 (411 → 427)
  và RAM-min 247 (462.296/496.848 → 193.328/163.380). **KHÔNG phải kỷ
  lục** (xem §2; parent quyết quy ước kỷ lục ở (f)-248).
- **ENOSPC close-248 = 43 (TÁI TẠO)** (08:30Z, từ `journalctl -b 0
  --until 08:30:00` — probe không bao giờ chạy vì driver chết theo
  reboot 07:39:45Z; entry thứ 44 lúc 08:30:30.xxxZ — xem §6).
- Nợ đứng chuyển T9-250: pin #208 (boot đã chết 09:57:31Z; n=78/78, 0 CEIL,
  maxbal 6.035.260, mẫu cuối 09:57:28Z bal 4.288.516, đuôi naive ~3 s /
  off40 ~43 s — T9-250 phán pin-cuối #208; xem §4.2); pin #209 (boot vẫn
  sống; run CEIL n=4 cả hai sampler 10:27:20–10:30:22Z, loads 1,04–1,10,
  0 B2 spike trong cửa sổ run, xả về SAG sau run — ỨNG VIÊN lần ghìm #11,
  T9-250 phán khi #209 chết; xem §4.2); ENOSPC close-249 11:30Z (driver
  T9-249 kiếp 2 vẫn chạy — số liệu thuộc T9-250; LƯU Ý: mid-249 đếm trên
  journal #209, close-249 cũng vậy — ENOSPC #208/#209 FINAL do T2-250
  phán từ dữ kiện khác); RAM-min đợt 249 cửa sổ đầy đủ (từ log T9-249 sau
  freeze); B2 #60 + live-check #68 (T9-250, từ log T9-249 sau freeze);
  POSTBOOT #208 FINAL (parent §14.2-249; T56-249 đề xuất FAIL) +
  POSTBOOT #209 (T56-250); yên #114 FINAL (T4-249: 0 attempt); O8 trên
  #208/#209 (T8-249/T8-250); CA #81 (T7-250); OUTAGE #22 (T7-248 đã phát
  hiện trong cửa sổ đầy đủ đợt 247 — parent đã phán ở (p)-248);
  **nợ sửa driver: thêm done-flag mỗi mốc probe** (mid-249 bắn trùng 3
  lần — xem §6).

## §12. Giao phẩm + provenance

- LIMITS này: `docs/PHASE9_ROUND249_T9_LIMITS.md` + `.done` (0 byte) +
  `phase9-round249-t9.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Bằng chứng (`hidden_files/round249-t9/`): `ram-sampler-FROZEN.log`
  (114 dòng, md5 `d44ef8ea`), `autotrigger-live/round249-t9/ram-sampler-
  FROZEN.log` (114 dòng, md5 `f31c0b52`), `b2-spikes-FROZEN.log` (6.762
  dòng, md5 `de1b1702`), `driver-FROZEN.out` (md5 `5dfb974d`) /
  `headroom-log-FROZEN.txt` (md5 `a3c8de4b`),
  `t9-249-analyze.out` + `t9-249-live-analyze.out` +
  `t9-249-b2-analyze.out` + `t9-249-pin207.out` (1.453 B — xem §3.1) +
  `t9-249-analyze-248full.out` + `t9-249-live-analyze-248full.out` +
  `t9-249-b2-248full.out` (xem §2/§5/§11),
  script `t9-249-pin207.py` / `t9-249-analyze.py` /
  `t9-249-live-analyze.py` / `t9-249-b2-analyze.py` / `t9-249-windows.py` /
  `t9-249-driver.sh` / `t9-249-driver-relaunch.sh` / `probe-once.py` /
  `sampler-autotrigger.py` / `sampler.sh` / `b2watch.sh`. Script đo
  (sampler/b2watch/autotrigger/probe-once) copy byte-for-byte từ đợt 248
  (md5 khớp §12 T9-248: sampler.sh `3d6306ab…`, b2watch.sh `16516935…`,
  sampler-autotrigger.py `ae337f5c…`, probe-once.py `9972fe02…`).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt khác.**
- Daemon T9-249 VẪN CHẠY sau khi nộp cờ (sampler pid 3157, live pid
  3158, b2watch pid 3159, driver pid 3160 — kiếp 2, trên #209; driver
  close-249 11:30Z chưa chạy) — **T9-250 kill 4 pid này (hoặc để reboot
  tới giết) TRƯỚC KHI khởi động sampler của mình**, tránh trùng lặp
  (cùng mẫu T9-243 §9). Log sống tiếp tục tăng sau freeze 10:35:18Z —
  số liệu sau freeze KHÔNG thuộc đợt 249 (chỉ đếm mẫu trong cửa sổ đợt).
- Mọi số trong file này đều có nguồn `*.out`/log đóng băng như trích dẫn;
  mục "KHÔNG CÓ DỮ KIỆN" là mục chưa có dữ kiện, không phải số 0. Verdict
  pin/E-247 đều là ĐỀ XUẤT — parent quyết FINAL ở §14.2-249.
