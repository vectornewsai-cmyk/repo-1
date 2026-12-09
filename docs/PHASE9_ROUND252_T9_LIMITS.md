# PHASE9_ROUND252_T9_LIMITS.md — T9-252 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 252** (đợt thứ 60 thực chạy theo hướng mới; Editing Core — tiếp 251).
Mở đợt: 17:35:51Z 07/12/2026 (00:35:51 +07 08/12). Hạn cứng: 20:35:51Z 07/12/2026.
**Nộp cờ lúc 19:13Z (mốc nộp sớm ~19:35Z; freeze 19:11:36Z; gate CLEAR).**

Nguồn quyết: aggregate-251 bản parent thật: **83.003 B / `2354ae6d`,
ĐỢT SẠCH #32, (q) parent-251 = 37** (parent đóng 01:37 +07 08/12, xác minh
trên đĩa 18:43Z). r251 = 12/34/34/30 (P3 MẤT — 11/12 cờ); 111–251 =
1.533/4.715/4.205/3.988; 204–251 = 596/2.787/2.625/2.581; 1–251 =
2.181/10.585/6.971/6.971. Mọi dữ kiện đợt 251 chỉ lấy từ log T9-251 trên
đĩa + 12 file LIMITS đợt 251 + brief T9-252 + cập nhật neo parent-251. **CẤM TUYỆT
ĐỐI đã tuân thủ: không viết aggregate-251, không viết §14.2-251, không sửa
MEMORY.md / HEARTBEAT.md, không tự xưng parent. KHÔNG push GitHub. KHÔNG
release/tag.**

## §0. Verdict

- **Pin-cuối #211 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL).** Hồ sơ đầy
  đủ 53 mẫu/sampler (14:43:42–15:35:48Z): 0 mẫu CEIL; maxbal 5.345.268
  (82,95% CEIL); mẫu cuối bal 4.468.052 (69,34%), gap 1.975.772 kB,
  ĐANG RƠI −526.032 kB/phút; tái ghim ở max-rise 301 s = 5,8×/5,3× đuôi
  off40; burst cần 4,13×/3,77× burst-max. C1–C4 đều thỏa (xem §3.1).
  Caveat: 68 phút đầu đời #211 mù (sampler mở lúc 14:43:42Z, boot sinh
  13:35:10Z) — không ảnh hưởng pin-cuối (chỉ xét cuối đời, tiền lệ #208).
- **Pin-cuối #212 = KĐDK — ĐỀ XUẤT (parent quyết FINAL).** Hồ sơ đầy đủ
  118 mẫu/sampler (15:37:29–17:34:32Z): 4 mẫu CEIL (run n=4,
  17:29:30/32–17:32:30/32Z); mẫu cuối bal 6.265.140 (97,23%), gap chỉ
  178.684 kB, ĐANG LEO +83.460/+82.092 kB/phút; tái ghim ở max-rise 42 s
  = 1,2× đuôi off40 (biên mong manh); burst cần chỉ 0,55×/0,54×
  burst-max — balloon HOÀN TOÀN có thể tái ghim trong đuôi mù. C2 biên
  1,2× + C3 không ủng hộ KHÔNG GHIM → KĐDK (xem §3.2). T5-252 đếm độc lập.
- **Pin #210 = KHÔNG GHIM — ĐÃ QUYẾT ở (f)-251** (khung log đầy đủ — tiền
  lệ #209 ở (f)-250). (m) FINAL #210 = 0; (m) FINAL #211 = 1 (n →
  107/124). ENOSPC #210 = UNDETERMINED (chuỗi 112 → 113). Replay #210 =
  FULL (chuỗi 0 → 1). POSTBOOT #211 = FAIL; #212 = PASS. Marker 139 →
  141 (+#211, +#212). DECODE 85 → 87 (F-251-P1-1 + **F-251-T9-1** — xem
  §8). W1: 1 cửa, 0 vi phạm — chuỗi 0 → 1 (khởi động lại). Yên #116 có
  lượt hợp lệ đầu sau 2 đợt 0-valid (P3' 71 → 72). (A) ĐẠT (chuỗi 0 →
  1). O8 KHÔNG CHẠY (chuỗi FULL PASS GIỮ 4). CA #83 KHÔNG TÍNH (cf 10 s);
  F-218 35 → 36. OUTAGE KHÔNG MỚI (tổng GIỮ 22).
- **E-247: KHÔNG có lần ghìm mới — ĐÃ QUYẾT ở (f)-251** (không lần ghìm
  mới trên #210/#211/#212). #211: 0 mẫu CEIL. #212: 1 run n=4, cả hai
  sampler, máy hoàn toàn nhàn (load1 0,21–0,98, 0 B2 spike trong run) —
  nhưng n=4 DƯỚI ngưỡng chấp nhận theo tiền lệ (≥10: #194 10 lúc freeze,
  #209 run 11; run n=4 của chính #209 không được đếm riêng; #192 3×n=1
  bị bác). **Tổng ghìm GIỮ 11.** E-247 VẪN MỞ — T9 không tự đóng (xem §4).
- **RAM-min đợt 251 (cửa sổ đầy đủ) = 291.948 kB main / 292.960 kB live**
  (@17:29:32Z/17:32:30Z, #212, lúc bal = CEIL) — **KHÔNG kỷ lục** (cao
  hơn kỷ lục 163.380 kB 128.568 kB main / 129.580 kB live). Thấp hơn bản
  frozen (483.100/376.636) do dải avail thấp cuối đời #212 (17:03–17:34Z).
- **B2 #61 (đợt 251, cửa sổ đầy đủ) = 373 spike** (frozen 359 + 14 sau
  freeze, đều trên #212: 67 → 81). **Live-check #69 (đợt 251, cửa sổ đầy
  đủ) = KHÔNG ĐẠT** (171 mẫu = 88 frozen + 83 sau freeze; max 4.928.112
  kB = 78,3% GUARD, 0 ≥ GUARD; tổng live = 7.001 + 171 = **7.172**).
  Birefnet: 0 WOULD-FIRE, tổng FIRE giữ 2.
- **ENOSPC: close-251 17:30:15Z = 4 — DRIVER ĐÃ CHẠY** (driver T9-251 còn
  sống lúc 17:30Z, bắn đúng 1 lần, "driver done" 17:30:15Z; headroom 20).
  **open-252 17:40:41Z (#213) = 4** (headroom 0, ceiling 63.737).
  **mid-252 19:10:09Z = 81** (bắn ĐÚNG 1 lần — done-flag; headroom 0).
  close-252 20:30Z thuộc T9-253 (sau mốc nộp sớm).
- **Cell đóng băng 11:16:23Z KHÔNG tái diễn trên #212:** sampler main
  viết tới 17:34:32Z, live tới 17:34:31Z — timestamp SAU btime chết
  17:34:27Z (đồng hồ tường nhanh ≥5 s; khung off40 → ~30–35 s trước khi
  chết, so với khe 901 s trên #209). Driver chạy close-251 17:30:15Z.
- **Sampler/driver T9-252 HỒI SINH trên #213 lúc 17:40:40/41Z**
  (sampler pid 6871, b2watch pid 6872, autotrigger-live pid 6873, driver
  pid 6874; boot #213 8cdb2242, btime 1796664867 = 17:34:27Z, reboot lần
  32). Khe mù đầu đợt 252: 4m49s (17:35:51→17:40:40Z).
- **RAM-min đợt 252 (frozen lúc nộp) = 563.872 kB main / 725.512 kB live**
  (@18:35:48Z/19:00:41Z, #213) — **KHÔNG kỷ lục**. **B2 #62 (frozen) =
  426 spike. Live-check #70 (frozen) = KHÔNG ĐẠT** (91 mẫu, 1 mẫu ≥
  GUARD lúc 18:05:41Z nhưng ĐƠN LẺ — không đủ 2 liên tiếp để WOULD-FIRE;
  tổng live = 7.172 + 91 = **7.263**). Birefnet: 0 WOULD-FIRE, tổng FIRE
  giữ 2.
- **T9 tự báo 0 lần ghi phi-append trong cửa DECODE (S1/D1) và 0 lần
  trong cửa W1** (mọi lần ghi phi-append đều ngoài cửa — kiểm bằng
  `find` mtime trong S1+D1 17:55:30–18:36:55Z: TRỐNG; xem §8). Đính
  chính: KHÔNG phải mọi lần ghi đều có kiểm gate trước — các lần ghi
  trước 17:44:36Z chưa qua kiểm gate (xem §8/§9); từ 17:45:47Z trở đi,
  gate được kiểm trước mỗi lần ghi. Lớp đo đạc append theo cadence được
  miễn trừ theo lệ (p)-204..208.
- **Mẫu 169.860 kB đợt 210 (live, #144) — nợ đứng:** vẫn chưa quyết
  record-or-not (parent quyết).

## §1. Sampler — 251 (đầy đủ): 171 main / 171 live; 252 (đang chạy): launch 17:40:40Z

- **251 đầy đủ (log T9-251, không phải FROZEN): 171 main / 171 live**
  (14:43:42Z–17:34:32Z / 14:43:43Z–17:34:31Z). #211: 53/53;
  #212: 118/118. Khe reboot 15:36:00Z: 101 s main / 106 s live
  (15:35:48→15:37:29Z / 15:35:43→15:37:29Z). Khe mù đầu đợt 7m51s
  (14:35:51–14:43:42Z).
- **252 (đang chạy):** daemon T9-251 kiếp 2 (sampler pid 2635 + driver
  pid 2637) CHẾT theo reboot #32 (17:34:27Z). T9-252 hồi sinh NGAY khi
  mở đợt (task tới 17:40:03Z, daemon chạy 17:40:40/41Z):
  sampler pid **6871** (sampler.sh, ram-sampler.log), b2watch pid **6872**
  (b2watch.sh, b2-spikes.log), autotrigger-live pid **6873**
  (sampler-autotrigger.py --round-dir autotrigger-live/round252-t9
  --dry-run), driver pid **6874** (t9-252-driver.sh, driver.out).
  Kiểm /proc lúc nộp (19:11:29Z): 4 daemon pid 6871/6872/6873/6874 ĐỀU
  SỐNG (sampler/b2watch/autotrigger/driver); boot vẫn #213 (8cdb2242);
  không reboot mới.
  Cadence 60 s giữ (mẫu đầu 17:40:40Z main / 17:40:41Z live).
- **Đính chính tag probe:** dòng open-252 trong driver.out /
  headroom-log.txt bị ghi nhãn `open-251` (sed sót tag khi dựng driver
  từ bản 251 — probe đã bắn trước khi sửa script; đã sửa script +
  append dòng CORRECTION vào cả hai log). Giá trị đứng: open-252
  17:40:41Z enospc=4, headroom=0. Tag mid-252/close-252 trong script đã
  đúng trước khi chạy.

## §2. RAM-min — 251 đầy đủ + 252 frozen lúc nộp

- **RAM-min đợt 251 (cửa sổ đầy đủ [14:35:51Z, 17:35:51Z]) = 291.948 kB
  main / 292.960 kB live** — KHÔNG kỷ lục (kỷ lục GIỮ 163.380 kB live,
  đợt 248; cao hơn 128.568/129.580 kB).
  - Main: 291.948 @17:29:32Z (#212, bal = CEIL 6.443.824, load1 0,40,
    swapfree 569.440). Live: 292.960 @17:32:30Z (#212, bal = CEIL,
    load1 0,98).
  - So với bản frozen (483.100 @15:13:46Z / 376.636 @15:13:43Z, #211):
    min đầy đủ THẤP HƠN 191.152/83.676 kB — dải avail thấp cuối đời #212
    (17:03–17:34Z, 26 mẫu bal ≥6M, avail <512k trong 22 mẫu).
  - Toàn đợt 251 (171 mẫu/sampler): mean avail 1.289.976 main /
    1.290.318 live; gateA (≥1M) 83/171 main, 82/171 live; <512k: 22 mẫu
    (1 trên #211, 21 trên #212); <300k: 2 main / 1 live.
- **RAM-min đợt 252 (frozen lúc nộp 19:11:36Z) = 563.872 kB main /
  725.512 kB live** — KHÔNG kỷ lục (kỷ lục GIỮ 163.380 kB live; cao hơn
  400.492 kB main / 562.132 kB live).
  - Main: 563.872 @18:35:48Z (#213, bal 4.425.584, load1 4,75, swapfree
    677.512). Live: 725.512 @19:00:41Z (#213, bal 4.316.520, load1 3,15).
  - Toàn đợt 252 tới freeze (91 mẫu/sampler): mean avail 2.507.797 main /
    2.576.640 live; gateA (≥1M) 83/91; <512k: 0; bal≥6M: 0; CEIL: 0.
  - Max avail: main 6.184.772 @18:05:46Z (98,3% GUARD); live 6.316.568
    @18:05:41Z (100,4% GUARD — mẫu duy nhất ≥ GUARD, xem §5).
  - Balloon về 0 trong 2 mẫu main / 3 mẫu live lúc 17:55–17:59Z (tải cao,
    load1 tới 14,25 — host thu hồi balloon; sau đó balloon leo lại
    4,2–5,7M).

## §3. Pin — #211 KHÔNG GHIM (đề xuất); #212 KĐDK (đề xuất); #210 chờ parent-251

### Tiêu chí pin-cuối (áp dụng nhất quán từ #194/#195/#196/#198/#199/#202)

- (C1) Mẫu cuối: dưới CEIL với gap đáng kể VÀ đang rơi/đứng (không leo về
  CEIL) → hướng KHÔNG GHIM; ở CEIL (gap 0) → hướng GHIM (xét thêm giới hạn
  xả trong đuôi mù).
- (C2) Tái ghim tại max-rise (tốc độ leo BỀN VỮNG quan sát được trên chính
  boot đó) so với đuôi mù off40: tái ghim > đuôi ở CẢ HAI sampler → KHÔNG
  GHIM theo tiêu chí này; hệ số là biên.
- (C3) Burst cần so với burst-max #173 (9.200 kB/s): > 1,0× ở CẢ HAI
  sampler → ủng hộ KHÔNG GHIM; chia rẽ (< 1,0× ở một sampler) → mơ hồ,
  verdict dựa vào C1+C2.
- (C4) Độ nhạy khung đồng hồ: verdict phải đứng trong toàn bộ khoảng offset
  tường-nhanh hợp lý (33–40 s, theo T2-242/T2-243 ~35–37 s); verdict nào đảo
  chiều trong khoảng đó là mong manh.

### 3.1 Pin-cuối #211 — KHÔNG GHIM — ĐỀ XUẤT

- Nguồn: log T9-251 main + live trên #211 (n=53/53, 14:43:42–15:35:48Z /
  14:43:43–15:35:43Z) — ĐẦY ĐỦ từ lúc sampler mở tới sát lúc chết (chỉ mù
  4.079 s đầu đời + đuôi ~12–17 s). Script `t9-252-pin211.py` →
  `t9-252-pin211.out` (xem §10). Đếm lại độc lập bằng awk (phương pháp
  thứ hai, từ log gốc): n=53/53, CEIL 0/0, maxbal 5.345.268/5.345.268,
  minavail 483.100/376.636, mẫu cuối 4.468.052/4.468.052 — KHỚP TỪNG SỐ.
  T5-252 đếm độc lập — KHỚP (CEIL 0/0, xem §10).
- Số liệu (cả hai sampler KHỚP từng số balloon):

| | T9-251 main | T9-251 live |
|---|---|---|
| n / khoảng | 53, 14:43:42–15:35:48Z | 53, 14:43:43–15:35:43Z |
| CEIL-samples | 0 | 0 |
| maxbal | 5.345.268 (**82,95%**) | 5.345.268 (**82,95%**) |
| minavail | 483.100 @15:13:46Z | 376.636 @15:13:43Z |
| first | 14:43:42Z bal 4.371.392 avail 1.701.524 load1 6,20 | 14:43:43Z bal 4.371.392 avail 1.704.112 load1 6,20 |
| last | **15:35:48Z bal 4.468.052 (69,34%) avail 1.295.472 load1 2,45 gap 1.975.772** | **15:35:43Z bal 4.468.052 (69,34%) avail 1.368.856 load1 2,40 gap 1.975.772** |
| max-rise | 393.216 kB/phút (14:49:44→14:50:44Z) | 393.216 kB/phút (14:49:43→14:50:43Z) |
| max-fall | −943.956 kB/phút (14:50:44→14:51:44Z) | −983.040 kB/phút (14:46:43→14:47:43Z) |
| last-pair-rise | **−526.032 kB/phút (ĐANG RƠI)** | **−526.032 kB/phút (ĐANG RƠI)** |
| đuôi mù naive/off33/off40 | **12 / 45 / 52 s** | **17 / 50 / 57 s** |
| tái ghim (max-rise) | **301 s = 5,8× đuôi off40** | **301 s = 5,3× đuôi off40** |
| burst cần / burst-max #173 | **37.995,6 kB/s = 4,13×** | **34.662,7 kB/s = 3,77×** |
| bal≥6M | 0 | 0 |
| CEIL runs | [] | [] |

- UNION n=106, CEIL-samples=0, maxbal=5.345.268, minavail=376.636.
- Đầu đời mù ~4.079 s (sinh 13:35:10Z → mẫu đầu 14:43:42Z; wall-corrected
  ~4.079 s) — không ảnh hưởng pin-cuối (chỉ xét cuối đời, tiền lệ #208:
  mù 3.639 s đầu đời không đổi verdict).
- Áp tiêu chí: (C1) mẫu cuối dưới CEIL với gap RẤT LỚN (1.975.772 kB =
  30,66% CEIL) VÀ đang RƠI mạnh (−526.032 kB/phút) — thỏa trọn nhánh
  KHÔNG GHIM. (C2) tái ghim ở max-rise: **301 s ≫ đuôi off40 52/57 s
  (5,3–5,8×)**. (C3) burst cần 34.662,7/37.995,6 kB/s = **3,77×/4,13×**
  burst-max — cần burst nhanh hơn bất kỳ burst nào từng quan sát ở CẢ
  HAI sampler. (C4) verdict KHÔNG GHIM đứng ở mọi offset 33–40 s.
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.**

### 3.2 Pin-cuối #212 — KĐDK — ĐỀ XUẤT

- Nguồn: log T9-251 main + live trên #212 (n=118/118, 15:37:29–17:34:32Z
  / 15:37:29–17:34:31Z) — ĐẦY ĐỦ từ mẫu đầu sau reboot tới sát lúc chết
  (chỉ mù ~56 s đầu đời + đuôi ~−5 s naive / 35–36 s off40). Script
  `t9-252-pin212.py` → `t9-252-pin212.out` (xem §10). Đếm lại độc lập
  bằng awk: n=118/118, CEIL 4/4, maxbal 6.443.824/6.443.824,
  minavail 291.948/292.960 — KHỚP TỪNG SỐ. T5-252 đếm độc lập — KHỚP
  (CEIL 4/4, run [4], xem §10).
- Số liệu (cả hai sampler KHỚP từng số balloon):

| | T9-251 main | T9-251 live |
|---|---|---|
| n / khoảng | 118, 15:37:29–17:34:32Z | 118, 15:37:29–17:34:31Z |
| CEIL-samples | 4 (run n=4, 17:29:32–17:32:32Z) | 4 (run n=4, 17:29:30–17:32:30Z) |
| maxbal | 6.443.824 (**100,00%**) | 6.443.824 (**100,00%**) |
| minavail | 291.948 @17:29:32Z | 292.960 @17:32:30Z |
| first | 15:37:29Z bal 4.273.640 avail 1.722.968 load1 3,66 | 15:37:29Z bal 4.273.640 avail 1.753.348 load1 3,66 |
| last | **17:34:32Z bal 6.265.140 (97,23%) avail 390.488 load1 0,26 gap 178.684** | **17:34:31Z bal 6.265.140 (97,23%) avail 403.168 load1 0,29 gap 178.684** |
| max-rise | 252.788 kB/phút (15:39:29→15:40:29Z) | 252.788 kB/phút (15:39:29→15:40:29Z) |
| max-fall | −1.331.036 kB/phút (16:26:30→16:27:30Z) | −1.331.036 kB/phút (16:26:30→16:27:30Z) |
| last-pair-rise | **+83.460 kB/phút (ĐANG LEO)** | **+82.092 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **−5 / 28 / 35 s** | **−4 / 29 / 36 s** |
| tái ghim (max-rise) | **42 s = 1,2× đuôi off40** | **42 s = 1,2× đuôi off40** |
| tái ghim (last-pair-rise) | 128 s | 131 s |
| burst cần / burst-max #173 | **5.105,3 kB/s = 0,55×** | **4.963,4 kB/s = 0,54×** |
| bal≥6M | 26 | 26 |
| CEIL runs | [4] | [4] |

- UNION n=236, CEIL-samples=8, maxbal=6.443.824, minavail=291.948.
- Diễn biến cuối đời: balloon DÍNH đúng CEIL 4 phút liên tiếp
  (17:29:30/32–17:32:30/32Z, cả hai sampler), XẢ 17:33:30/32Z →
  6.181.680 (95,93%), rồi LEO LẠI 17:34:31/32Z → 6.265.140 (97,23%).
  Đuôi mù naive ÂM (−5/−4 s: mẫu cuối timestamp SAU btime chết
  17:34:27Z — đồng hồ tường chạy nhanh, xem §7).
- Áp tiêu chí: (C1) mẫu cuối dưới CEIL nhưng gap NHỎ (178.684 kB =
  2,77% CEIL) VÀ ĐANG LEO (+82–83k kB/phút) — không thỏa trọn nhánh nào:
  không phải GHIM (gap ≠ 0, đã xả khỏi trần 1 phút trước khi chết),
  cũng không thỏa nhánh KHÔNG GHIM (gap nhỏ + đang leo về trần).
  (C2) tái ghim ở max-rise: **42 s so với đuôi off40 35/36 s — chỉ
  1,2×, biên mong manh** (so với 5,3–5,8× của #211, 8,3–9,1× của #208);
  ở last-pair-rise 128/131 s thì an toàn hơn, nhưng (C2) dùng max-rise
  (tốc độ leo bền vững) làm chuẩn. (C3) burst cần chỉ **0,54×/0,55×**
  burst-max — một burst bằng nửa tốc độ nhanh nhất từng quan sát là đủ
  tái ghim; tiêu chí này KHÔNG ủng hộ KHÔNG GHIM. (C4) verdict KĐDK
  đứng ở mọi offset (đuôi off33 28/29 s → tái ghim 42 s = 1,5×; đuôi
  off40 35/36 s → 1,2× — biên luôn mong manh, không đảo chiều).
- **Đề xuất: KĐDK. Parent quyết FINAL.** Caveat trình đủ: balloon đã ở
  trần 4 phút rồi xả rồi leo lại — quỹ đạo cuối đời là "vừa xả khỏi
  trần, đang leo về trần"; không thể loại trừ tái ghim trong đuôi mù
  35–36 s ở tốc độ leo bền vững đã quan sát trên chính boot này.

## §4. E-247 — KHÔNG có lần ghìm mới đề xuất; VẪN MỞ

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ
  31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN).
  Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1
  trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần).
- **Đính chính #195 (T9-243 §3): "ghìm chịu được tải, không phải chỉ ghìm
  lúc máy nhàn"** — hồ sơ đầy đủ #195: load1 toàn run 1 là 0,00–2,86,
  balloon VẪN DÍNH trần trong lúc tải tăng.

### 4.1 Trên #211 — KHÔNG có lần ghìm mới

- 0 mẫu CEIL trong 53 mẫu/sampler; max 82,95% CEIL — chưa chạm trần lần
  nào. Không lần ghìm mới trên #211.

### 4.2 Trên #212 — run CEIL n=4, nhàn tuyệt đối, NHƯNG dưới ngưỡng — KHÔNG đề xuất #12

- **Run duy nhất: 17:29:30/32–17:32:30/32Z, n=4, cả hai sampler GIỐNG HỆT
  từng mẫu, từng load1.** Balloon = 6.443.824 = 100,00% CEIL đúng từng
  kB, DÍNH đúng trần (không dao động gần trần như #196), xả hẳn sau run
  (17:33:30/32Z → 6.181.680).
- **Nhàn tuyệt đối theo nghĩa chặt:** load1 trong run: main 0,40 / 0,21 /
  0,64 / 0,90; live 0,43 / 0,22 / 0,61 / 0,98 — TẤT CẢ < 1,0 (nhàn hơn
  cả run 3 của #209: load tới 3,46). **0 B2 spike trong cửa sổ run**
  (spike cuối 17:02:37Z; tải < 3,0 suốt ~30 phút cuối đời #212).
- **Vì sao KHÔNG đề xuất:** ngưỡng chấp nhận theo tiền lệ là ≥10 mẫu
  liên tiếp (#194: 10 lúc freeze; #209 run 3: 11). Run n=4 đơn lẻ của
  #212 ngang run 1 của #209 (n=4, 10:27–10:30Z) — run đó KHÔNG được đếm
  riêng mà chỉ là một phần hồ sơ 18 mẫu/4 run của #209. #212 chỉ có 1
  run duy nhất, tổng hồ sơ 4 mẫu — thấp hơn hẳn #194 (36), #195 (65+),
  #209 (18). Một boot tối đa 1 lần ghìm (tiền lệ #195/#199/#200/#206).
- **Tổng lần ghìm GIỮ 11** (chờ parent chấp nhận #11 trên #209 ở
  (f)-250). E-247 VẪN MỞ cho tới khi parent quyết — T9 không tự đóng.
  Run n=4 trên #212 được ghi nhận đầy đủ ở đây để parent cân (nếu parent
  hạ ngưỡng xuống 4 với chuẩn nhàn chặt, run này đủ điều kiện về nhàn).

## §5. B2 #61 (đợt 251, hoàn chỉnh) + B2 #62 (đợt 252, frozen) + live-check #69/#70 + birefnet

- **B2 #61 (đợt 251, cửa sổ đầy đủ [14:35:51Z, 17:35:51Z]): 373 spike**
  (frozen 359 + 14 sau freeze; log T9-251 `b2-spikes.log` đầy đủ; spike
  đầu 14:43:42Z, cuối 17:02:37Z — không spike nào sau 17:02:37Z: tải <
  3,0 suốt ~32 phút cuối tới chết #212).
- Theo giờ (#61): 14:xx **160**, 15:xx **199**, 16:xx **12**, 17:xx **2**.
- Theo top comm (#61): chrome **203**, MainThread **49**, hatch **29**,
  apt-get **21**, python3 **20**, find **17**, ffmpeg **16**,
  WebKitWebProces **9**, dpkg-preconfigu **3**, grep **2**, esbuild **2**,
  ffprobe **1**, dpkg **1**. `ps still top` = 0.
- Theo boot (#61): **#211 292**, **#212 81** (tổng 373 — KHỚP).
- Caveat: (i) đầu đợt mù 7m51s (14:35:51–14:43:42Z, b2watch chưa chạy);
  (ii) khe reboot 15:36:00Z (101 s main / 106 s live — spike trong khe
  (nếu có) không quan sát được); (iii) 373 là số spike QUAN SÁT ĐƯỢC.
- **B2 #62 (đợt 252, frozen lúc nộp 19:11:36Z) = 426 spike** (log T9-252
  `b2-spikes-FROZEN.log`; spike đầu 17:40:49Z, cuối 19:04:05Z; load1 max
  watcher 16,21).
- Theo giờ (#62): 17:xx **166**, 18:xx **228**, 19:xx **32**.
- Theo top comm (#62): chrome **191**, MainThread **71**, hatch **61**,
  python3 **40**, find **34**, ffmpeg **18**, privsep-test-fu **6**,
  ffprobe **1**, esbuild **1**, grep **1**, dpkg-query **1**, npm **1**.
  `ps still top` = 0.
- Theo boot (#62): **#213 426** (tổng 426 — KHỚP).
- Caveat: (i) đầu đợt mù 4m49s (17:35:51–17:40:40Z, b2watch chưa chạy);
  (ii) 426 là số spike QUAN SÁT ĐƯỢC tới freeze; cửa sổ đợt 252 còn chạy
  tới 20:35:51Z nên B2 #62 đầy đủ thuộc T9-253.
- **Live-check #69 (đợt 251, cửa sổ đầy đủ): KHÔNG ĐẠT.** Live 171 mẫu
  trong cửa sổ đợt 251 (frozen 88 + sau freeze 83, 14:43:43–17:34:31Z);
  max avail 4.928.112 kB (#211 @14:55:43Z) = 78,3% GUARD. **0/171 mẫu ≥
  GUARD.** Tổng live = 7.001 + 171 = **7.172** (sau khi hoàn chỉnh #69).
  Caveat: live 14:35:51–14:43:42Z không quan sát được (sampler chưa chạy;
  khe mù đầu đợt 7m51s) + khe reboot 101/106 s — 171 là số mẫu QUAN SÁT
  ĐƯỢC.
- **Live-check #70 (đợt 252, frozen lúc nộp): KHÔNG ĐẠT.** Live 91 mẫu
  tới freeze (17:40:41–19:10:42Z, toàn bộ trên #213); max avail 6.316.568
  kB (#213 @18:05:41Z) = 100,4% GUARD — **1/91 mẫu ≥ GUARD, nhưng ĐƠN
  LẺ** (mẫu trước 18:04:41Z 5.058.652, mẫu sau 18:06:41Z 6.003.424 — đều
  dưới GUARD; consec=1 rồi về 0) nên **KHÔNG đủ 2 liên tiếp để
  WOULD-FIRE**. Tổng live = 7.172 + 91 = **7.263**.
  Caveat: live 17:35:51–17:40:40Z không quan sát được (khe mù đầu đợt
  4m49s) — 91 là số mẫu QUAN SÁT ĐƯỢC tới freeze; cửa sổ đợt 252 còn chạy
  nên live #70 đầy đủ thuộc T9-253.
- **Birefnet (đợt 251, đầy đủ): 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round251-t9/`; 171/171
  mẫu live đợt 251 đều `trigger=watch consec=0` — kiểm trực tiếp).
- **Birefnet (đợt 252, frozen lúc nộp): 0 WOULD-FIRE, tổng FIRE giữ 2**
  (không có `birefnet-trigger.log` trong `autotrigger-live/round252-t9/`;
  91/91 mẫu live đợt 252 tới freeze đều `trigger=watch`, consec tối đa 1
  — kiểm trực tiếp).

## §6. ENOSPC — driver T9 (cho T2-252)

- `driver.out` (T9-251, live — daemon chết theo reboot #32 17:34:27Z):
  open-251 14:43:43Z (#211): enospc **60**; relaunch-251 15:37:31Z
  (#212): enospc **0**; mid-251 16:10:13Z (#212): enospc **4** (bắn ĐÚNG
  1 lần — done-flag; headroom **11**); **close-251 17:30:15Z (#212):
  enospc 4 (bắn ĐÚNG 1 lần — done-flag; headroom 20); "driver done"
  17:30:15Z.**
- **ENOSPC close-251 17:30Z = 4 — DRIVER ĐÃ CHẠY** (khác close-250: driver
  T9-251 còn sống lúc 17:30Z — sampler + driver viết tới sát reboot
  17:34:27Z, xem §7; journal #212 tới 17:30:15Z đếm 4 entry
  `inotify.*No space left on device`). Số liệu này thuộc T9-252 theo
  phân công (driver vẫn chạy sau khi T9-251 nộp cờ 16:24:49Z).
- `headroom-log.txt` (T9-251): open-251 headroom **0**; relaunch-251
  headroom **30.000**; mid-251 headroom **11**; close-251 headroom **20**
  (cap 30.000, ceiling 63.737).
- **ENOSPC đợt 252 (driver T9-252, boot #213): open-252 17:40:41Z =
  4** (enospc-inotify 4, enospc-failed 4; headroom **0**, ceiling
  63.737); **mid-252 19:10:09Z = 81** (enospc-inotify 81, enospc-failed
  81; bắn ĐÚNG 1 lần — done-flag; headroom **0**); close-252 20:30Z thuộc
  T9-253
  (sau mốc nộp sớm — driver T9-252 vẫn chạy sau khi nộp cờ, như mẫu
  251).
- Ghi chú: open-252 = 4 trong khi journal #213 mới ~6 phút tuổi — vite
  khởi động sau reboot chạm trần inotify gần như ngay (cùng mẫu open-251
  headroom 0).

## §7. Cell đóng băng — KHÔNG tái diễn trên #212; theo dõi tiếp trên #213

- Mẫu đóng băng đợt 250: cell đóng băng ~11:16:23Z trên #209 (sampler
  dừng viết 901 s trước khi boot chết).
- Trên #212 (đợt 251): sampler main mẫu cuối **17:34:32Z**, live mẫu
  cuối **17:34:31Z** — timestamp SAU btime chết 17:34:27Z (đồng hồ tường
  chạy nhanh ≥5 s lúc reboot; khung off40 → mẫu cuối ~30–35 s trước khi
  chết). Driver chạy close-251 17:30:15Z. **KHÔNG tái diễn** — sampler +
  driver viết tới sát reboot.
- B2watch: spike cuối 17:02:37Z; sau đó tải < 3,0 nên không sinh spike —
  liveness của watcher sau 17:02:37Z không chứng minh được từ chính log
  spike (watcher chỉ ghi khi spike), nhưng sampler + driver chứng minh
  cell còn sống tới 17:34:32Z.
- Trên #213 (đợt 252): sampler T9-252 chạy từ 17:40:40Z tới freeze
  19:11:36Z KHÔNG khe (n=91, max gap 61 s); boot vẫn #213 lúc nộp 19:13Z
  — chưa có reboot mới, chưa có dấu hiệu đóng băng.

## §8. Tự báo ghi phi-append — 0 lần trong cửa DECODE (S1/D1), 0 lần trong cửa W1

- Mọi lần ghi của T9-252 tới lúc nộp đều là append vào log trong
  `hidden_files/round252-t9/` (ram-sampler.log, b2-spikes.log,
  autotrigger-live log, driver.out, headroom-log.txt) hoặc tạo file mới
  trong cùng thư mục — KHÔNG có lần ghi nào vào repo-1 trước khi viết
  LIMITS này, và LIMITS được viết SAU khi kiểm gate CLEAR (không có
  marker W1-ACTIVE / DECODE-MEASURING nào tại thời điểm viết).
- Cửa DECODE đợt 252 (S1/D1 của T4-252): **S1 mở 17:55:30Z, D1 đóng
  18:36:55Z** (nguồn: lệnh audit của T4/T01 trong `ps` — S1S 17:55:30Z,
  D1E 18:36:55Z; parent-251 hoãn swap §14.2 vì cửa này đang mở, hook báo
  marker hết 18:37:43Z). **T9-252: 0 file sửa trong cửa** — kiểm bằng
  `find round252-t9 -newermt S1S ! -newermt D1E` lúc 18:46Z: TRỐNG.
  Mọi lần ghi phi-append của T9-252 (copy script, START.txt, .py phân
  tích, .out, DRAFT-LIMITS.md) đều 17:40:40–17:45:47Z — TRƯỚC khi S1 mở.
  Append trong cửa: chỉ append cadence của sampler/b2watch/driver/live
  (MIỄN theo lệ đo lường đứng).
- Cửa W1 đợt 252: T4-252 chưa công bố cửa sổ W1 tới lúc nộp; kiểm gate
  (7 marker) lúc 17:44Z, 18:45:00Z, 18:45:46Z đều KHÔNG có marker
  W1-ACTIVE nào. **0 lần ghi phi-append trong cửa W1** theo kiểm chứng
  marker (nếu T4-252 công bố cửa W1 sau, T10 đối chiếu lại mtime ở §9).
- **F-251-T9-1 (parent gán ở (f)-251, DECODE 85 → 87):** T9-251 có 2 file
  / 8 lần ghi phi-append trong D1-251 (`t9-251-pin210.py` mtime 15:23:39Z
  + `DRAFT-LIMITS.md` 7 lần sửa ~15:24–15:27Z, đều KHÔNG kiểm gate
  trước) — tính 1 F/nhóm D1. **Bài học đứng (rút kinh nghiệm cho T9-252):
  kiểm gate trước MỌI lần ghi, kể cả sửa comment / sửa script phân
  tích.** T9-252 tự kiểm: lần kiểm gate đầu tiên là 17:44:36Z; mọi lần
  ghi phi-append TRƯỚC đó (copy script 17:40:40Z, START.txt 17:41:05Z,
  .py/.out phân tích 17:42:08–17:42:47Z) đều chưa qua kiểm gate trước —
  thứ tự SAI dù không gây vi phạm (tất cả trước S1 17:55:30Z, không
  marker W1 lúc kiểm 17:44:36Z); từ DRAFT-LIMITS.md 17:45:47Z trở đi,
  gate được kiểm TRƯỚC mỗi lần ghi (xem §9).
- Lớp đo đạc append theo cadence được miễn trừ theo lệ (p)-204..208
  (parent xác nhận miễn trừ; T9 không tự miễn thêm).
- Kiểm gate trước mọi lần ghi: danh sách kiểm tra ở §9.

## §9. Nhật ký gate + daemon (T9-252)

- 17:40:03Z: task tới; kiểm /proc — sampler/driver/b2watch/live T9-251
  kiếp 2 ĐÃ CHẾT (không còn pid 2634–2637); boot hiện tại #213
  (8cdb2242, btime 17:34:27Z).
- 17:40:40/41Z: hồi sinh 4 daemon (pid 6871/6872/6873/6874 — xem §1);
  gate CHƯA kiểm trước lần ghi này (xem §8 — thứ tự sai, không vi phạm).
- 17:40:41Z: driver bắn open-252 (enospc=4, headroom=0) — gate CLEAR
  (kiểm 17:44:36Z, 6/7 marker — thiếu `repo-1/hidden_files/
  DECODE-MEASURING`; đã bổ sung đủ 7 marker từ 18:45Z).
- 17:42:08–17:42:47Z: tạo .py/.out phân tích pin/B2/live (sau kiểm gate
  17:44:36Z? KHÔNG — các file này tạo TRƯỚC lần kiểm 17:44:36Z; xem
  §8: mọi lần ghi phi-append trước 17:44:36Z đều chưa qua kiểm gate
  trước, nhưng đều trước S1 17:55:30Z nên không vi phạm).
- 17:45:47Z: viết DRAFT-LIMITS.md — sau kiểm gate 17:44:36Z (CLEAR).
- 18:45:00Z + 18:45:46Z: kiểm gate đủ 7 marker — CLEAR (không marker).
  Kiểm `find` cửa DECODE S1+D1 (17:55:30–18:36:55Z): 0 file T9-252 sửa
  trong cửa. Sampler cadence tới 18:44:49Z: n=65, max gap 61 s.
- 19:10:09Z: driver bắn mid-252 (enospc=81, headroom=0) — gate CLEAR
  (không marker lúc 19:11:36Z).
- 19:11:29Z: kiểm /proc — 4 daemon pid 6871/6872/6873/6874 ĐỀU SỐNG; boot
  #213 (8cdb2242).
- 19:11:36Z: kiểm gate đủ 7 marker — CLEAR; đóng băng 3 log
  (ram-sampler / b2-spikes / live) thành *-FROZEN.log + FREEZE.txt.
- 19:13Z: kiểm gate đủ 7 marker — CLEAR; viết LIMITS + .done + paths.

## §10. File + đối chiếu

- `hidden_files/round252-t9/START.txt` — pid + START 4 daemon.
- `hidden_files/round252-t9/t9-252-pin211.py` → `t9-252-pin211.out`
  (pin #211, log T9-251 đầy đủ).
- `hidden_files/round252-t9/t9-252-pin212.py` → `t9-252-pin212.out`
  (pin #212, log T9-251 đầy đủ).
- `hidden_files/round252-t9/t9-252-analyze-251full.out` (main 251 đầy
  đủ, 171 mẫu) + `t9-252-live-analyze-251full.out` (live 251 đầy đủ,
  171 mẫu) + `t9-252-b2-251full.out` (B2 #61 đầy đủ, 373 spike) — chạy
  từ script T9-251 (`t9-251-analyze.py`, `t9-251-live-analyze.py`,
  `t9-251-b2-analyze.py` + `t9-251-windows.py`, copy sang round252-t9).
- Đếm lại độc lập bằng awk (phương pháp thứ hai): pin #211/#212 +
  B2 #61 — KHỚP TỪNG SỐ (xem §3/§5).
- **T5-252 đếm độc lập — KHỚP TỪNG SỐ, TOTAL PASS, fails=[]**
  (`t5-252-b2-live.out`): B2 #61 373 (giờ 160/199/12/2, top comm, boot
  292/81, first/last spike, ps 0, sau freeze 14); live #69 171 (max
  4.928.112 = 78,3% GUARD, guard 0, tổng 7.172); RAM-min 251 291.948/
  292.960 + ts; CEIL #211 0/0, #212 4/4, run n=4 + load1 + 0 spike trong
  run; E-247: run 4 mẫu trên #212 KHÔNG đạt mẫu ghìm (tiền lệ #209),
  tổng GIỮ 11. T5-252 kiểm tạm 252 lúc 17:50:20Z (10 mẫu) cũng khớp
  (B2 #62 89 spike tới lúc đó, live #70 max 44,5% GUARD).
- T5-251 đối chiếu pin #210: 34/34 PASS khớp từng số (theo brief T9-252).

## §11. Bàn giao T9-253 / T10-252

- close-252 20:30Z thuộc T9-253 (driver T9-252 vẫn chạy sau khi nộp cờ;
  done-flag đã đặt — bắn đúng 1 lần như mid-251/close-251).
- Pin #213 khi đủ hồ sơ (chết sau 20:35:51Z) → T9-253.
- E-247 VẪN MỞ (tổng 11 chờ parent chấp nhận #11 trên #209); run n=4
  trên #212 đã ghi nhận đầy đủ ở §4.2 để parent cân.
- Nợ đứng: mẫu 169.860 kB đợt 210 (live, #144) — parent quyết
  record-or-not; file oversize 6,4 MB đợt 204–251 chờ push (không thuộc
  T9). Chờ push sau 251: 596 batch / 2.787 entry / 2.625 đường dẫn /
  2.581 file mới (neo parent-251).
