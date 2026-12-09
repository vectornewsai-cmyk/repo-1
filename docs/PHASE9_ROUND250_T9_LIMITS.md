# PHASE9_ROUND250_T9_LIMITS.md — T9-250 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 250** (đợt thứ 58 thực chạy theo hướng mới; Editing Core — stabilize phase 6).
Mở đợt: 11:35:51Z 07/12/2026 (18:35:51 +07). Hạn cứng: 14:35:51Z 07/12/2026.
**Nộp cờ lúc ~13:40Z (mốc nộp sớm ~13:35Z; freeze 13:34:56Z; lần ghi đầu
  13:37:55Z bị hoãn do phát hiện reboot #211 — xem §0/§9; gate CLEAR).**

Nguồn quyết: aggregate-249 bản parent **124.899 B / `42713c97`**, 365 dòng,
17 bullet (a)–(q), (q) parent-249 = 33 (đợt sạch #32, tổng điền sẵn GIỮ 39).
§14.2-249 (m): FINAL #207 = 0; ENOSPC #207 = UNDETERMINED (chuỗi 109 → 110);
Replay #207 = FULL (chuỗi 2 → 3); pin #207 = KHÔNG GHIM; E-247 GIỮ 10, VẪN MỞ;
POSTBOOT #208 = FAIL; Marker 137 → 138 (chỉ +#208); STALE GIỮ 20.
(m)-249: pin #208 + #209 → T5-250/T9-250; T9-250 kill 4 daemon pid cũ TRƯỚC khi
chạy sampler; ENOSPC close-249 11:30Z thuộc T9-250.

## §0. Verdict

- **Pin-cuối #208 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL).**
  0 mẫu CEIL trong 156 mẫu (78 main + 78 live); maxbal 6.035.260
  (93,66% CEIL — đính chính 93,65% của T9-249 §1, làm tròn xuống; đúng
  93,6589…%); mẫu cuối 4.288.516 (66,55% CEIL), gap 2.155.308 kB
  (33,45% CEIL — lớn nhất kể từ khi đo pin); đuôi mù naive 3/6 s,
  off40 43/46 s; tái ghim ở max-rise 384–390 s = 8,3–9,1× đuôi off40;
  ở last-pair-rise 646 s ≫ đuôi; burst cần 46.854,5/50.123,4 kB/s =
  5,09×/5,45× burst-max #173. Caveat: mẫu cuối ĐANG LEO
  (+200.068 kB/phút) — nhưng ngay cả với tốc độ leo đó cũng cần 646 s
  ≫ đuôi 43/46 s mới chạm trần. **T5-250 đếm độc lập
  (`t5-250-pin.py`, 68 PASS/0 FAIL) — KHỚP TỪNG SỐ với T9** (xem §3.1/§10).
  T5-250 §2b đề xuất cùng verdict KHÔNG GHIM với cùng lập luận (C1–C4).
- **Pin-cuối #209 = KHÔNG ĐỦ DỮ KIỆN (KĐDK, GHIM-leaning) — ĐỀ XUẤT
  (parent quyết FINAL).** 18 mẫu CEIL/sampler trong 4 run [4, 2, 11, 1]
  (36 UNION); mẫu cuối 11:16:23Z bal 6.314.676 (98,00% CEIL), gap chỉ
  129.148 kB (2,00% CEIL — nhỏ thứ hai kể từ khi đo pin, chỉ sau gap
  #206 3.620 kB), đang LEO +80.692 kB/phút, và đã chạm CEIL 3 phút trước
  mẫu cuối (11:13:23Z); đuôi mù naive 901/904 s, off40 941/944 s
  (khung freeze-frame §3.2: ~0 s naive / ~40 s off40 — cell đóng băng
  ~11:16:23Z, xem §9); tái ghim ở max-rise 30 s ≪ đuôi naive nhưng
  ≈ 0,75× đuôi freeze-frame 40 s; burst cần 137,2/136,8 kB/s = 0,01×
  burst-max (naive) / 3.228,7 kB/s = 0,35× (freeze-frame). Trạng thái lúc
  chết KHÔNG xác định được — cùng mẫu #206 (gap 3.620 kB → KĐDK, (f)-248).
  **T5-250 đếm độc lập (68 PASS/0 FAIL) — KHỚP TỪNG SỐ; T5-250 §2d đề
  xuất cùng verdict KĐDK (GHIM-leaning) với cùng lập luận, đứng ở cả hai
  khung đuôi.**
- **E-247: LẦN GHÌM #11 TRÊN #209 — ĐỀ XUẤT (parent quyết FINAL).**
  Run 3: 10:55:22–11:05:23Z, **11 mẫu CEIL LIÊN TIẾP trên CẢ HAI
  sampler**, balloon DÍNH đúng CEIL suốt 11 phút, bắt đầu lúc máy khá
  nhàn (load1 1,06–1,21 trong 6 mẫu đầu 10:55–11:00Z, 0 B2 spike tới
  11:03Z) rồi VẪN DÍNH trần khi tải tăng dần tới 3,46 — **đúng mẫu đính
  chính #195 ở T9-243 §3 (đã xác minh trên đĩa): "ghìm chịu được tải,
  không phải chỉ ghìm lúc máy nhàn"** (hồ sơ đầy đủ #195: load1 toàn run
  1 là 0,00–2,86). Hồ sơ tổng #209: 18 mẫu CEIL/sampler, 4 run
  [4, 2, 11, 1], xả hẳn sau mỗi run (cùng mẫu #195). Run 3 (n=11) VƯỢT
  ngưỡng 10 mẫu lúc freeze của #194 (đã chấp nhận). **Tổng lần ghìm
  10 → 11 nếu parent chấp nhận. E-247 VẪN MỞ** (T9 không tự đóng).
  Caveat nêu rõ để parent cân: (i) theo nghĩa chặt "hoàn toàn nhàn"
  từng mẫu, không run nào của #209 đạt chuẩn (run 1–2 load1 1,04–1,20,
  đều > 1,0 — trên bar < 1,0 của #206; run 3 load tới 3,46 với 10 B2
  spike trong cửa sổ run — xem §4.2; T5-250 §3b ghi 18 spike trong cửa
  sổ rộng 11:04:03–11:05:59Z, T9 đính chính: 10 trong run + 8 trong xả
  ngay sau run); (ii) tổng hồ sơ 18 < 36 của #194; (iii) các run bị ngắt
  bởi xả (không phải 1 run dài duy nhất như #195 run 65). Nếu parent áp
  chuẩn nhàn chặt cho TỪNG mẫu thì #11 bị bác; nếu parent áp đính chính
  #195 (nhàn chỉ cần ở lúc bắt đầu run) thì #11 đủ. **T5-250 §3 đề xuất
  cùng #11 với cùng căn cứ chính (run 3) và cùng caveat.**
- **RAM-min đợt 249 (cửa sổ đầy đủ) = 338.832 kB main / 338.900 kB live**
  (@10:56:22Z/20Z, #209, trong run CEIL n=11) — **KHÔNG phải kỷ lục**
  (cao hơn kỷ lục 163.380 kB 175.452 kB main / 175.520 kB live).
  **RAM-min đợt 250 (frozen) = 358.808 kB main / 401.464 kB live**
  (@13:29:21Z/17Z, #210, bal 6.315.496/6.289.292, load 0,13/0,14) — **KHÔNG
  phải kỷ lục** (cao hơn kỷ lục 163.380 kB 195.428 kB main / 238.084 kB live).
- **Boot: #209 chết 11:31:24Z (sống 5.633 s); reboot #209→#210 lần 29,
  4m27s TRƯỚC khi mở đợt. Boot #210 btime 1796643084, boot_id
  `04048042-18bf-4493-9ce7-7dbc4b526508`. Cell ĐÓNG BĂNG ~11:16:23Z
  (sampler mẫu cuối 11:16:23.719Z; KHÔNG file nào trong ~/workspace được
  ghi 11:16:23–11:31:24Z trừ chính log sampler ở biên; driver không chạy
  close-249 11:30Z — xem §9).**
- **4 daemon pid cũ của T9-249 kiếp 2 (sampler 3157, live 3158, b2watch
  3159, driver 3160) — ĐÃ CHẾT khi T9-250 kiểm trực tiếp `/proc` lúc
  11:38:46Z** (cả 4 đều không còn `/proc/<pid>`; btime đã đổi 1796643084;
  uptime ~7 phút lúc kiểm). Chúng chết theo cell đóng băng ~11:16:23Z +
  reboot 11:31:24Z (bằng chứng — sampler mẫu cuối 11:16:23Z; b2watch
  spike cuối 11:12:15Z; driver.out dừng 10:05:42Z — xem §9). T9-250
  KHÔNG kill thêm pid nào (không pid nào còn sống để kill; không rủi ro
  tái sử dụng pid — btime đã đổi); launch sampler mới 11:43:16Z trên
  #210 (sampler v2 của T9 — lần thứ 6 liên tiếp: 245, 246, 247, 248,
  249, 250).
- **B2 #59 (đợt 249, hoàn chỉnh) = 548 spike** (frozen 483 + 65 sau
  freeze: hatch +18, bash +39, privsep-test-fu +8). **B2 #60 (đợt 250,
  frozen) = 402 spike** (11:xx 93, 12:xx 309; spike cuối 12:58:16Z — không
  spike nào sau đó: tải < 3,0 suốt ~36 phút cuối tới freeze). Live-check #67 (đợt 249, hoàn chỉnh) =
  KHÔNG ĐẠT** (156 mẫu, max 3.325.104 kB = 52,9% GUARD, 0 ≥ GUARD;
  tổng live = 6.732 + 156 = **6.888**). **Live-check #68 (đợt 250,
  frozen) = KHÔNG ĐẠT** (112 mẫu, max 4.894.780 kB = 77,8% GUARD, 0 ≥ GUARD;
  tổng live = 6.888 + 112 = **7.000**). Birefnet: 0 WOULD-FIRE, tổng FIRE giữ 2.
- **ENOSPC (driver T9): close-249 11:30Z KHÔNG BAO GIỜ CHẠY** (driver
  chết/đóng băng trước 11:30Z; driver.out không có dòng close-249;
  journal #209 ĐÃ MẤT theo reboot — `journalctl --list-boots` chỉ còn
  #210). **Không thể đếm lại từ đĩa** (khác close-248 — journal #208 còn
  sống lúc đó). Ước tính từ cadence ~70 s: **~78 (ƯỚC TÍNH, KHÔNG phải
  số đo — xem §6)**; ENOSPC #209 FINAL do T2-250 phán từ dữ kiện khác.
  open-250 11:43:16Z (#210) = **7**; headroom **0**. mid-250 13:10:00Z =
  **46** (bắn ĐÚNG 1 lần — done-flag mới hoạt động; headroom **2** — lần đầu
  > 0 kể từ mid-247 = 1); close-250 14:30Z thuộc T9-251.
- **Reboot #210→#211 (lần 30) ~13:35:10Z — SAU freeze 13:34:56Z, TRƯỚC
  khi nộp cờ:** btime #211 = 1796650510, boot_id `8b9ff158-…`, journal entry
  đầu 13:35:36Z; daemons T9-250 chết theo reboot (kiểm /proc 13:39Z: 0/4
  còn sống); **close-250 14:30Z sẽ KHÔNG chạy dưới driver T9-250** (thuộc
  T9-251 — cùng mẫu close-249: driver chết trước mốc probe); mẫu sau
  freeze: main 13:35:21Z avail 834.936 / live 13:35:17Z avail 719.468 —
  đều > RAM-min frozen nên min không đổi; B2 live log = frozen (5.628
  dòng — không spike nào sau freeze).
- **T9 tự báo 0 lần ghi phi-append trong cửa DECODE (S1/D1) và 0 lần
  trong cửa W1 đợt này (parent phán — §8):** mọi lần ghi của T9 đều ngoài
  cửa, có kiểm gate riêng từng lần; **W1: 0 CỬA** (poller T4-250 hết hạn chờ
  13:30Z, 0 attempt, gate0 không bao giờ đạt — xem §7). Lớp đo đạc đứng (sampler/b2watch append theo cadence) được
  MIỄN TRỪ theo lệ (p)-204..208 — 80 mẫu + 179 spike trong cửa DECODE
  đợt 250 (xem §7).
- **Sampler v2 (P3): KHÔNG CHẠY — early-rate 0/16 = 0,0% ≤ 15%**
  (early-rate250.log 12:05:28Z) — tắt đợt thứ 3 liên tiếp, **chuỗi BẬT
  GIỮ 0**; T9 BẬT lần thứ 6 liên tiếp (xem §0/§9).
- **Mẫu 169.860 kB đợt 210 (live, #144) — nợ đứng:** vẫn chưa quyết
  record-or-not (parent quyết). Ghi nhận: về mặt số học 169.860 kB đã
  KHÔNG còn là kỷ lục kể từ đợt 247 (kỷ lục mới 163.380 kB thấp hơn);
  T9-250 không tự quyết, để parent xử lý nợ đứng (xem §11).

## §1. Sampler — 249 (đầy đủ): 156 main / 156 live; 250 (đang chạy): launch 11:43:16Z

- **Đợt 249 (log T9-249 đầy đủ, tới lúc cell đóng băng): 156 main**
  (08:40:24Z–11:16:23Z) / **156 live** (08:40:25Z–11:16:20Z). Daemon
  T9-249 kiếp 1 khởi động 08:40:24Z trên #208; reboot #208→#209 lúc
  09:57:31Z giết cả 4 daemon kiếp 1; kiếp 2 khởi động lại 09:59:20Z trên
  #209 (xem §9); cell đóng băng ~11:16:23Z giết cả 4 daemon kiếp 2
  (sampler mẫu cuối 11:16:23Z/20Z — xem §9).
- Boot **#208** (`2f550321-…`): n=78/78, min avail 356.064 / 354.764,
  max 3.325.240 / 3.325.104, mean 1.753.610,2 / 1.747.633,5; gateA 62/78 /
  65/78; ceil 0/0; load1 max 8,89 / 8,89; <512k 2/3; <300k 0/0;
  bal min 1.905.120 / 1.905.120, max 6.035.260 / 6.035.260.
- Boot **#209** (`57e4b5f6-…`): n=78/78, min avail 338.832 / 338.900,
  max 2.498.648 / 2.524.076, mean 836.475,1 / 835.994,9; gateA 24/78 /
  25/78; ceil 18/18; load1 max 6,39 / 6,39; <512k 29/29; <300k 0/0;
  bal min 3.808.904 / 3.808.904, max 6.443.824 / 6.443.824 (CEIL đúng).
- TOP GAPS (main, 249 đầy đủ): **112 s** (khe reboot 09:57:28Z #208 →
  09:59:20Z #209); 61 s ×4 (jitter 1 s — 09:48:27→09:49:28Z,
  10:07:20→10:08:21Z, 10:28:21→10:29:22Z, 10:56:22→10:57:23Z). Live:
  **115 s** (khe reboot 09:57:25Z → 09:59:20Z), còn lại ≤ 60 s.
  (Khe đóng băng cuối đời #209: 901 s main / 904 s live — 11:16:23Z/20Z
  → btime chết 11:31:24Z — KHÔNG nằm trong TOP GAPS của script vì script
  chỉ tính gap giữa các mẫu liên tiếp; xem §3.2/§9.)
- **#208: 0 mẫu CEIL** trong 78 mẫu/sampler; bal≥6M rows: 1 (08:40:24Z,
  mẫu đầu 6.035.260 = 93,66% CEIL). **#209: 18 mẫu CEIL** trong 78 mẫu/
  sampler (4 run [4, 2, 11, 1] — xem §4.2); bal≥6M rows: 45
  (10:22:21–11:16:23Z).
- Cửa sổ đợt 249 mù 4m33s đầu (08:35:51–08:40:24Z — sampler chưa chạy)
  + mù 112 s / 115 s khe reboot + mù 901 s / 904 s khe đóng băng cuối đời
  #209 theo khung naive (theo khung freeze-frame §3.2 thì khe cuối ~0 s).
- **Đợt 250 (frozen): 112 main / 112 live**
  (11:43:16Z–13:34:21Z/17Z, boot #210). Daemon T9-250 khởi động
  11:43:16Z (gate CLEAR — chưa có marker nào lúc đó; marker DECODE đầu
  tiên của đợt 250 lên 11:44:37Z, sau launch 1m21s): sampler pid 17677,
  live pid 17678, b2watch pid 17679, driver pid 17680. Khe mù đầu đợt:
  7m25s (11:35:51–11:43:16Z — sampler chưa chạy; đợt mở trên #210 đã sống
  4m27s lúc mở, T01-250 §2).
- Boot **#210** (`04048042-…`): n=112/112, min avail 358.808 / 401.464,
  max 4.894.780 / 4.894.780, mean 1.798.300,2 / 1.813.045,6; gateA 79/112 /
  78/112; ceil 0/0; load1 max 13,04 / 13,04; <512k 7/6; <300k 0/0;
  bal min 1.425.436 / 1.425.436, max 6.315.496 / 6.289.292.
- TOP GAPS (250, frozen): **61 s ×5** (jitter 1 s — 12:01:16→12:02:17Z,
  12:27:17→12:28:18Z, 12:33:18→12:34:19Z, 12:48:19→12:49:20Z,
  13:16:20→13:17:21Z); không khe reboot trong đợt.
- **#210: 0 mẫu CEIL** trong 112 mẫu/sampler; bal≥6M rows: 13 (max
  6.315.496 = 98,04% CEIL @13:29:21Z — mẫu RAM-min của đợt).
- **#210 CHẾT ~13:35:10Z (sống 7.426 s = 2h03m46s); reboot #210→#211
  lần 30** (btime #211 = 1796650510 = 13:35:10Z, boot_id `8b9ff158-…`;
  journal entry đầu 13:35:36Z). Mẫu sampler cuối trên #210: main
  13:35:21Z avail 834.936 / live 13:35:17Z avail 719.468 — btime #211 ghi
  11 s TRƯỚC mẫu cuối (lệch đồng hồ lúc reboot, chưa đồng bộ NTP — ghi
  nhận, không suy ra thêm). **#211 VẪN SỐNG lúc T9 nộp cờ** (uptime ~300 s
  lúc 13:40:10Z).

## §2. RAM-min — 249 (đầy đủ): 338.832 / 338.900 (KHÔNG kỷ lục); 250 (frozen): 358.808 / 401.464 (KHÔNG kỷ lục)

- Cửa sổ đầy đủ đợt 249 [08:35:51Z, 11:35:51Z): main min **338.832 kB**
  @10:56:22Z, boot #209, bal 6.443.824 (CEIL đúng), load 1,21; live min
  **338.900 kB** @10:56:20Z, boot #209, bal 6.443.824, load 1,21. (Cả hai
  mẫu đều trong run CEIL n=11 (10:55–11:05Z) — RAM thấp nhất đúng lúc
  balloon dính trần lâu nhất. Cả hai mẫu đều sau freeze T9-249
  (10:35:18Z) nhưng trong cửa sổ đợt 249 — cùng mẫu đính chính như B2
  #57 đợt 247 và RAM-min 247/248.)
- **KHÔNG phải kỷ lục** (cao hơn kỷ lục mới 163.380 kB 175.452 kB main /
  175.520 kB live; cao hơn kỷ lục cũ 180.792 kB 158.040 kB main /
  158.108 kB live).
- Các band RAM<512k (log T9-249 đầy đủ): main 31 mẫu (#208 n=2:
  08:40:24Z + 09:23:26Z; #209 n=29: 10:25:21–10:30:22Z n=6,
  10:44:22–10:49:22Z n=6, 10:54:22–11:05:23Z n=12, 11:11:23–11:14:23Z
  n=4, 11:16:23Z n=1); live 32 mẫu (#208 n=3: 08:40:25Z + 09:22:25–
  09:23:25Z n=2; #209 n=29, cùng dải −3 s). <300k: main 0 / live 0.
- Max avail (cửa sổ đầy đủ đợt 249): 3.325.240 kB @08:48:25Z (main) /
  3.325.104 kB @08:48:25Z (live) — KHÔNG ĐỔI so với bản frozen (max nằm
  trong tập frozen).
- **T5-250 §4b đối chiếu độc lập: KHỚP TỪNG SỐ** (minavail 338.832/
  338.900, bands 31/32, max 3.325.240/3.325.104 — T5 chỉ ghi nhận, không
  tuyên kỷ lục).
- Cửa sổ đợt 250 (frozen) [11:35:51Z, freeze 13:34:56Z): main min
  **358.808 kB** @13:29:21Z, boot #210, bal 6.315.496 (98,04% CEIL), load
  0,13; live min **401.464 kB** @13:29:17Z, boot #210, bal 6.289.292
  (97,62% CEIL), load 0,14. **KHÔNG phải kỷ lục** (cao hơn kỷ lục mới
  163.380 kB 195.428 kB main / 238.084 kB live; cao hơn kỷ lục cũ 180.792
  kB 178.016 kB main / 220.672 kB live).
  Max avail: 4.894.780 kB @11:47:16Z (cả hai sampler). <512k: main 7 /
  live 6 (dải main: 13:15:20Z n=1; 13:23:21–13:24:21Z n=2; 13:27:21–
  13:29:21Z n=3; 13:34:21Z n=1; xem t9-250-live-analyze.out cho dải live);
  <300k: 0/0 (log T9-250 đóng băng).

## §3. Pin — #208 KHÔNG GHIM (đề xuất FINAL); #209 KĐDK (đề xuất FINAL); #206 KĐDK giữ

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

### 3.1 Pin-cuối #208 — KHÔNG GHIM — ĐỀ XUẤT

- Nguồn: log T9-249 main + live trên #208 (n=78/78, 08:40:24Z–09:57:28Z/
  25Z) — ĐẦY ĐỦ từ mẫu đầu tới sát lúc chết (chỉ mù 3.639 s đầu đời +
  đuôi ~3 s). Script `t9-250-pin208.py` → `t9-250-pin208.out` (xem §12).
  **T5-250 đếm độc lập (`t5-250-pin.py`, 68 PASS/0 FAIL) — KHỚP TỪNG
  SỐ với T9** (n=78/78, UNION 156, CEIL 0/0, maxbal 6.035.260,
  minavail 356.064/354.764, mẫu cuối 4.288.516, gap 2.155.308, max-rise
  331.688/337.052, max-fall −1.808.408, last-pair-rise 200.068, đuôi
  naive 3/6 s, off40 43/46 s, tái ghim 390/384 s, burst 50.123,4/
  46.854,5 kB/s, runs [], bal≥6M 1/1, <512k 2/3, <300k 0/0 — xem §10).
  T5-250 §2b đề xuất cùng verdict KHÔNG GHIM với cùng lập luận (C1–C4).
  (Ghi chú: `t9-250-pin208.out` ghi header "T9-249 main/live" — NHÃN
  ĐÚNG, log là của T9-249; T5-250 §2e xác nhận. Khác lỗi nhãn "T9-247"
  trong pin207.out đợt trước.)
- Số liệu (cả hai sampler KHỚP):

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

- UNION n=156, CEIL-samples=0, maxbal=6.035.260, minavail=356.064.
- Đầu đời mù 3.639 s (sinh 07:39:45Z → mẫu đầu 08:40:24Z; wall-corrected
  ~3.606 s) — không ảnh hưởng pin-cuối (chỉ xét cuối đời).
- **Đuôi mù cuối đời ~3 s theo khung naive, 43/46 s theo khung off40:**
  sampler main mẫu cuối 09:57:28Z, live 09:57:25Z — TRƯỚC btime chết
  09:57:31Z 3 s / 6 s. Khung off40 mới là khung thật (b2watch kiếp 1 viết
  tới timestamp 09:58:13Z, tức wall cũ nhanh ~42 s — xem T9-249 §9).
- Diễn biến cuối đời: balloon XẢ −1.808.408 kB trong phút đầu quan sát
  (08:40:24→08:41:24Z: 6.035.260 → 4.226.852 — mẫu đầu là đỉnh đời boot),
  sau đó dao động 1,9–6,0M, leo lại +200.068 kB/phút trong phút cuối tới
  mẫu cuối 4.288.516. Balloon KHÔNG chạm trần lần nào trong 156 mẫu.
- Áp tiêu chí: (C1) mẫu cuối dưới CEIL với gap RẤT LỚN (2.155.308 kB =
  33,45% CEIL — lớn nhất kể từ khi đo pin) NHƯNG đang LEO
  (+200.068 kB/phút) — không thỏa trọn nhánh KHÔNG GHIM (gap đáng kể +
  đang rơi/đứng); cũng không thỏa nhánh GHIM (gap ≠ 0, chưa từng chạm
  CEIL). Hướng KHÔNG GHIM-leaning, cần C2/C3 quyết. (C2) tái ghim ở
  max-rise: **384–390 s ≫ đuôi off40 43/46 s (8,3–9,1×)**; ở
  last-pair-rise: 646 s ≫ đuôi — balloon KHÔNG thể tái ghim trong đuôi
  mù ở bất kỳ tốc độ leo nào quan sát được trên chính boot này. (C3)
  burst cần 46.854,5/50.123,4 kB/s = **5,09×/5,45×** burst-max — cần một
  burst nhanh hơn bất kỳ burst nào từng quan sát ở CẢ HAI sampler, gấp
  ~5 lần. (C4) verdict KHÔNG GHIM đứng ở mọi offset 33–40 s (đuôi off33
  36/39 s → tái ghim 384 s = 10,7×/9,8×; đuôi off40 43/46 s → 9,1×/
  8,3×) — ổn định.
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.** Caveat trình đủ: mẫu
  cuối đang leo +200.068 kB/phút (không rơi/đứng như #205); nếu parent
  thấy nhánh (C1) chưa đủ vì đang leo, có thể hạ xuống KĐDK — nhưng C2
  (384–390 s ≫ 43/46 s, biên ~8–9×) + C3 (burst > max ~5× ở cả hai
  sampler) là hai tiêu chí độc lập cùng hướng KHÔNG GHIM, và đuôi mù chỉ
  ~3–6 s (naive) nên không có chỗ cho một lần chạm-trần-rồi-xả kín đáo
  nào khác ngoài mẫu cuối đã quan sát.

### 3.2 Pin-cuối #209 — KHÔNG ĐỦ DỮ KIỆN (KĐDK, GHIM-leaning) — ĐỀ XUẤT

- Nguồn: log T9-249 main + live trên #209 (n=78/78, 09:59:20Z–11:16:23Z/
  20Z). Script `t9-250-pin209.py` → `t9-250-pin209.out` (xem §12).
  **T5-250 đếm độc lập (`t5-250-pin.py`, 68 PASS/0 FAIL) — KHỚP TỪNG
  SỐ với T9** (n=78/78, UNION 156, CEIL 18/18, maxbal 6.443.824,
  minavail 338.832/338.900, mẫu cuối 6.314.676, gap 129.148, max-rise
  259.624, max-fall −1.114.112, last-pair-rise 80.692, đuôi naive
  901/904 s, off40 941/944 s, tái ghim 30 s, burst 137,2/136,8 kB/s,
  runs [4, 2, 11, 1], bal≥6M 45/45, <512k 29/29, <300k 0/0 — xem §10).
  T5-250 §2d đề xuất cùng verdict KĐDK (GHIM-leaning) với cùng lập luận,
  đứng ở cả hai khung đuôi (naive + freeze-frame).
- Số liệu (cả hai sampler KHỚP):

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
| đuôi mù freeze-frame | **~0 s naive / ~40 s off40** (xem dưới) | **~0 s naive / ~40 s off40** |
| tái ghim (max-rise) | **30 s = 0,03× đuôi off40 naive; 0,75× đuôi freeze-frame 40 s** | **30 s = 0,03× đuôi off40 naive; 0,75× đuôi freeze-frame 40 s** |
| tái ghim (last-pair-rise) | 96 s | 96 s |
| burst cần / burst-max #173 | **137,2 kB/s = 0,01×** (naive); **3.228,7 kB/s = 0,35×** (freeze-frame) | **136,8 kB/s = 0,01×** (naive); **3.228,7 kB/s = 0,35×** (freeze-frame) |
| bal≥6M | 45 | 45 |
| CEIL runs | **[4, 2, 11, 1]** | **[4, 2, 11, 1]** |

- UNION n=156, CEIL-samples=36 (18/sampler), maxbal=6.443.824,
  minavail=338.832.
- Đầu đời mù 109 s (sinh 09:57:31Z → mẫu đầu 09:59:20Z; wall-corrected
  ~76 s) — ngắn nhất kể từ khi đo pin.
- **Đuôi mù cuối đời — HAI KHUNG (T5-250 §2d, T9 đồng thuận):**
  (a) Khung naive theo btime (lệ đứng): sampler ngừng 11:16:23Z, boot
  chết 11:31:24Z → đuôi 901/904 s naive, 941/944 s off40.
  (b) Khung freeze-frame: cell ĐÓNG BĂNG ~11:16:23Z (bằng chứng §9 —
  toàn bộ cell im lặng, không phải chỉ sampler chết), nên từ góc nhìn VM
  #209 "chết" thực chất ~11:16:23Z → đuôi ~0 s naive / ~40 s off40.
  T9 trình CẢ HAI khung vì btime là mốc chết chính thức theo lệ đứng;
  verdict KĐDK đứng ở cả hai khung nên không phụ thuộc vào việc parent
  chọn khung nào.
- Diễn biến cuối đời: balloon chạm CEIL lần cuối 11:13:23Z/20Z (run n=1),
  XẢ −65.536 kB (11:13→11:14Z) rồi −144.304 kB (11:14→11:15Z:
  6.378.288 → 6.233.984), sau đó leo lại +80.692 kB/phút tới mẫu cuối
  6.314.676. 6 mẫu cuối (11:11:23–11:16:23Z): 6.329.264 → 6.405.196 →
  **6.443.824 (CEIL)** → 6.378.288 → 6.233.984 → 6.314.676 — dao động
  quanh trần, 3 phút trước mẫu cuối còn ở đúng CEIL.
- Áp tiêu chí: (C1) mẫu cuối dưới CEIL với gap NHỎ (129.148 kB = 2,00%
  CEIL — nhỏ thứ hai kể từ khi đo pin, chỉ sau gap #206 3.620 kB) VÀ
  đang LEO (+80.692 kB/phút) VÀ đã chạm CEIL 3 phút trước mẫu cuối —
  hướng GHIM, không thỏa nhánh KHÔNG GHIM. Nhưng gap ≠ 0 (mẫu cuối
  KHÔNG ở CEIL) nên cũng không thỏa nhánh GHIM theo đúng chữ (C1).
  (C2) Khung naive: tái ghim ở max-rise **30 s ≪ đuôi 941 s (0,03×)**;
  ở last-pair-rise 96 s ≪ đuôi — balloon DỄ DÀNG tái ghim trong đuôi mù
  → KHÔNG loại trừ được pin → KĐDK (cùng mẫu #206: tái ghim 1 s ≪ đuôi
  1.260 s → KĐDK). Khung freeze-frame: tái ghim ở max-rise 30 s ≈ đuôi
  off40 40 s (0,75× — sát nút); ở last-pair-rise 96 s > 40 s. C2 ở khung
  này MƠ HỒ (phụ thuộc tốc độ leo lấy max-rise hay last-pair-rise),
  không đủ một mình quyết KHÔNG GHIM. (C3) Burst cần qua đuôi naive:
  137,2/136,8 kB/s = **0,01×** burst-max — tầm thường; qua đuôi
  freeze-frame 40 s: 3.228,7 kB/s = **0,35×** burst-max — vẫn trong tầm
  burst từng quan sát. C3 hướng GHIM ở cả hai khung. (C4) Verdict KĐDK
  đứng ở cả hai khung đuôi (naive và freeze-frame) và mọi offset 33–40 s
  — ổn định. Không khung nào cho KHÔNG GHIM (C1 + C3 cùng hướng GHIM,
  C2 không đủ cứu); không khung nào cho GHIM (mẫu cuối dưới CEIL).
- **Đề xuất: KĐDK (GHIM-leaning). Parent quyết FINAL.** Đây là pin-cuối
  KĐDK thứ ba (#203, #206, #209) — và là KĐDK "nặng" nhất: balloon đã
  chạm CEIL 18 mẫu trong đời, 3 phút trước mẫu cuối còn ở đúng CEIL, gap
  chỉ 2,00%, đang leo. **Khác #206:** sampler #206 chết trước reboot 20
  phút do "sự kiện runtime" (chỉ sampler + watcher chết, VM còn viết log
  sau đó); ở #209 TOÀN BỘ cell im lặng — mẫu mới, T9-251/host-side theo
  dõi (có lặp lại trên #210 không?).

### 3.3 Pin-cuối #206 — giữ verdict KĐDK (parent FINAL (f)-248); #207 — KHÔNG GHIM (parent FINAL (m)-249)

- #206 = KĐDK (parent FINAL ở (f)-248); log T9 không có mẫu mới nào trên
  #206 trong đợt 250 (daemon T9-250 chỉ chạy trên #210). Không thay đổi.
- #207 = KHÔNG GHIM (parent FINAL ở (m)-249). Không thay đổi.

### 3.4 Pin #203 — KHÔNG ĐỦ DỮ KIỆN (0 mẫu sampler)

- 0 lần xuất hiện boot_id `8b01a539` trong cả 10 log T9 (T9-246/T9-247/
  T9-248/T9-249/T9-250 main/live — grep trực tiếp lúc viết draft:
  0/0/0/0/0/0/0/0/0/0; đợt 250 chỉ chạy trên #210). Không n, không max,
  không mẫu cuối, không đuôi để tính. Đồng thuận T01-246 §4 + T56-246
  F-246-T56-1 + T9-246 §3.4 + T9-247 §3.4 + T9-248 §3.3 + T9-249 §3.3.

## §4. E-247 — LẦN GHÌM #11 TRÊN #209 (ĐỀ XUẤT); VẪN MỞ CHO TỚI KHI PARENT CHẤP NHẬN

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ
  31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN).
  Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1
  trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần).
- **Đính chính #195 (T9-243 §3, đã xác minh trên đĩa): "ghìm chịu được
  tải, không phải chỉ ghìm lúc máy nhàn"** — hồ sơ đầy đủ #195: load1
  toàn run 1 là 0,00–2,86 (11 mẫu load1 > 1,0 sau freeze, max 2,86),
  balloon VẪN DÍNH trần trong lúc tải tăng. "Máy hoàn toàn nhàn" trong
  (f)-242 đúng cho 33 mẫu tại freeze. Đính chính này là căn cứ để đọc
  tiêu chí "nhàn" cho #209 (xem §4.2).

### 4.1 Trên #208 — KHÔNG có lần ghìm mới

- 0 mẫu CEIL trong 78 mẫu/sampler; max 93,66% CEIL — chưa chạm trần lần
  nào. Mẫu duy nhất ≥6M là mẫu đầu 08:40:24Z (6.035.260), balloon xả ngay
  −1.808.408 kB trong 1 phút sau đó. Không lần ghìm mới trên #208.
  (T5-250 §3a đồng thuận.)

### 4.2 Trên #209 — 4 RUN CEIL, 18 MẪU, RUN DÀI NHẤT n=11 — LẦN GHÌM #11 (ĐỀ XUẤT)

- **DỮ KIỆN MỚI VƯỢT FREEZE T9-249:** T9-249 đóng băng 10:35:18Z nên chỉ
  thấy run n=4 (10:27–10:30Z) và ghi "T9-250 phán khi #209 chết". Log sống
  tiếp tục tới 11:16:23Z cho thấy **thêm 3 run nữa** — hồ sơ đầy đủ của
  #209 (cả hai sampler GIỐNG HỆT từng mẫu, từng load1):

| Run | Khoảng (main / live) | n | load1 (main) | B2 spike trong run | Xả sau run |
|---|---|---|---|---|---|
| 1 | 10:27:21–10:30:22Z / 10:27:20–10:30:20Z | **4** | 1,04–1,10 | **0** | 10:31:22Z/20Z → 6.247.216 (SAG) |
| 2 | 10:48:22–10:49:22Z / 10:48:20–10:49:20Z | **2** | 1,09–1,20 | **0** | xả ngay sau (10:50:22Z dưới trần) |
| 3 | 10:55:22–11:05:23Z / 10:55:20–11:05:20Z | **11** | 1,06–3,46 | **10** (11:04:03–11:05:19Z) | 11:06:23Z → 6.050.608 |
| 4 | 11:13:23Z / 11:13:20Z | **1** | 1,10 / 1,20 | **0** | 11:14:23Z → 6.378.288; 11:15:23Z → 6.233.984 |

- **Tổng hồ sơ: 18 mẫu CEIL trong 4 run (4+2+11+1), tất cả bal =
  6.443.824 = 100,00% CEIL đúng từng kB, cả hai sampler.** Balloon DÍNH
  đúng trần (không dao động gần trần như #196), xả hẳn sau mỗi run (cùng
  mẫu #195: xả hẳn sau ghìm mà vẫn chấp nhận).
- **Run 3 là run dài nhất (n=11, 10:55:22–11:05:23Z):** 11 mẫu LIÊN TIẾP
  cả hai sampler, bắt đầu lúc máy khá nhàn (load1 1,06–1,21 trong 6 mẫu
  đầu 10:55–11:00Z, 0 B2 spike tới 11:03Z), rồi tải tăng dần (1,85 →
  2,56 → 2,87 → 2,91 → 3,46; spike 11:04:03Z trở đi, top comm bash pid
  162170 ~15–17% CPU + privsep-test-fu 54,5% lúc 11:06:19Z — công việc
  đóng đợt của vòng lặp) mà balloon VẪN DÍNH trần — **đúng mẫu đính
  chính #195 (xem trên): ghìm chịu được tải**. Run 3 (n=11) VƯỢT ngưỡng
  10 mẫu lúc freeze của #194 (parent chấp nhận (f)-241 với hồ sơ đầy đủ
  31+5); tổng hồ sơ 18 mẫu thấp hơn #194 (31+5=36) và #195 (65+dip3+run5)
  nhưng cao hơn hẳn #192 (3×n=1, bị bác); cấu trúc nhiều run + dip + xả
  giống hồ sơ #194 (31+5) và #195 (65+dip3+run5).
- **Đính chính số spike run 3 (T9 đếm lại từ log gốc):** trong cửa sổ run
  3 (10:55:20–11:05:23Z) có **10 spike** (11:04:03, 11:04:08, 11:04:40,
  11:04:45, 11:04:54, 11:04:59, 11:05:04, 11:05:09, 11:05:14, 11:05:19Z);
  T5-250 §3b ghi "18 (chỉ 11:04:03–11:05:59Z)" — 8 spike còn lại
  (11:05:24–11:05:59Z) rơi vào XẢ ngay sau run 3 (11:06:23Z → 6.050.608),
  không phải trong run. Đính chính này KHÔNG đổi verdict (10 spike trong
  run vẫn là "không nhàn" theo nghĩa chặt — xem caveat dưới).
- **Caveat nêu rõ để parent cân (T9 không giấu):** (i) load1 lúc run 3 bắt
  đầu là 1,06–1,21 — KHÔNG nhàn tuyệt đối như 33 mẫu đầu của #195
  (0,00–0,38); theo nghĩa chặt của T9-249 §4.2 (flag cả load1 1,04–1,10
  của run 1 là "không hoàn toàn nhàn"), không run nào của #209 đạt chuẩn
  nhàn chặt; (ii) tổng hồ sơ 18 < 36 của #194; (iii) các run bị ngắt bởi
  xả (không phải 1 run dài duy nhất như #195 run 65). Nếu parent áp chuẩn
  nhàn chặt cho TỪNG mẫu thì run 3 không đủ; nếu parent áp đính chính
  #195 (nhàn chỉ cần ở lúc bắt đầu run) thì run 3 đủ. **T5-250 §3 đề xuất
  cùng #11 với cùng căn cứ chính (run 3) và cùng caveat.**
- **Tổng lần ghìm nếu parent chấp nhận: 10 → 11** (#176/#177/#178/#180/
  #187/#194/#195 + #199 thứ 8 + #200 thứ 9 + #206 thứ 10 + **#209 thứ
  11**). Một boot tối đa 1 lần ghìm (tiền lệ #195/#199/#200/#206) — 4 run
  trên #209 là cùng một hiện tượng, KHÔNG đếm riêng. E-247 VẪN MỞ cho tới
  khi parent chấp nhận #11 (T9 không tự đóng E-247).

## §5. B2 #59 (đợt 249, hoàn chỉnh) + B2 #60 (đợt 250) + live-check #67/#68 + birefnet

- **B2 #59 (đợt 249, cửa sổ đầy đủ [08:35:51Z, 11:35:51Z]): 548 spike**
  (frozen 483 + 65 sau freeze; log T9-249 `b2-spikes.log` đầy đủ; spike
  đầu 08:42:42Z, cuối 11:12:15Z).
- Theo giờ (#59): 08:xx **127**, 09:xx **304**, 10:xx **64**, 11:xx **53**.
- Theo top comm (#59): chrome **245**, WebKitWebProces **76**, hatch
  **58**, MainThread **43**, python3 **39**, bash **39**, ffmpeg **19**,
  find **19**, privsep-test-fu **8**, ffprobe **1**, npm **1**. `ps still
  top` = 0.
- Theo boot (#59): **#208 425**, **#209 123** (tổng 548 — KHỚP).
- 65 spike sau freeze: hatch +18, bash +39 (mới), privsep-test-fu +8
  (mới) — công việc đóng đợt 11:04–11:06Z (bash pid 162170, privsep-test-fu
  54,5% lúc 11:06:19Z); chrome/WebKitWebProces/MainThread/python3/ffmpeg/
  find/ffprobe/npm KHÔNG ĐỔI so với frozen — lần đầu bash lọt top comm
  của B2.
- Caveat: (i) đầu đợt mù 4m33s (08:35:51–08:40:24Z, b2watch chưa chạy);
  (ii) khe reboot 09:57:31–09:59:20Z (109 s) — spike trong khe (nếu có)
  không quan sát được; (iii) b2watch dừng ghi 11:12:15Z — spike
  11:12:15–11:35:51Z (nếu có) không quan sát được (cell đóng băng
  ~11:16:23Z, xem §9; load1 trong mẫu sampler 11:12–11:16Z đều < 3,0 nên
  không spike nào được kỳ vọng trong khoảng đó); 548 là số spike QUAN SÁT
  ĐƯỢC.
- **T5-250 §5a đếm độc lập từ log gốc — KHỚP TỪNG SỐ** (548; giờ
  127/304/64/53; top comm; boot 425/123).
- **B2 #60 (đợt 250, frozen): 402 spike** (log T9-250 đóng băng; spike
  đầu 11:43:16Z, cuối 12:58:16Z — không spike nào sau 12:58:16Z: tải < 3,0
  suốt ~36 phút cuối tới freeze).
- Theo giờ (#60): 11:xx **93**, 12:xx **309**.
- Theo top comm (#60): chrome **223**, WebKitWebProces **76**, hatch
  **38**, MainThread **37**, python3 **14**, ffmpeg **9**, find **3**,
  privsep-test-fu **2**. `ps still top` = 0.
- Theo boot (#60): **#210 402** (tổng 402 — KHỚP).
  Caveat: không có reboot trong đợt 250 nên không khe nào; đầu đợt mù
  7m25s (11:35:51–11:43:16Z, b2watch chưa chạy) — cùng caveat như mọi đợt;
  402 là số spike QUAN SÁT ĐƯỢC.
- **Live-check #67 (đợt 249, cửa sổ đầy đủ): KHÔNG ĐẠT.** Live 156 mẫu
  trong cửa sổ đợt 249 (frozen 114 + sau freeze 42, 10:35:20–11:16:20Z);
  max avail 3.325.104 kB (#208 @08:48:25Z) = 52,9% GUARD. **0/156 mẫu ≥
  GUARD.** Tổng live = 6.732 + 156 = **6.888** (sau khi hoàn chỉnh #67).
  Caveat: live 11:16:20–11:35:51Z không quan sát được (sampler dừng theo
  cell đóng băng §9; sampler mới T9-250 chỉ chạy từ 11:43:16Z, trên #210)
  — 156 là số mẫu QUAN SÁT ĐƯỢC.
- **T5-250 §5b đếm độc lập — KHỚP TỪNG SỐ** (n=156; #208 n=78 min
  354.764 max 3.325.104 ceil 0 guard 0 <512k 3 bal≥6M 1; #209 n=78 min
  338.900 max 2.524.076 ceil 18 guard 0 <512k 29 bal≥6M 45).
- **Live-check #68 (đợt 250, frozen): KHÔNG ĐẠT.** Live 112 mẫu trong
  cửa sổ đợt 250 tới freeze (11:43:16–13:34:17Z); max avail 4.894.780 kB
  (#210 @11:47:16Z) = 77,8% GUARD. **0/112 mẫu ≥ GUARD.** Tổng live =
  6.888 + 112 = **7.000** (sau khi cộng #68).
  Caveat: live 11:35:51–11:43:16Z không quan sát được (sampler chưa chạy;
  khe mù đầu đợt 7m25s) — 112 là số mẫu QUAN SÁT ĐƯỢC.
- **Birefnet (đợt 250): 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round250-t9/`; 112/112
  mẫu live đợt 250 đều `trigger=watch consec=0` — kiểm trực tiếp).
- **Birefnet: 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round249-t9/`; 156/156
  mẫu live đợt 249 đều `trigger=watch consec=0` — kiểm trực tiếp).

## §6. ENOSPC — driver T9 (cho T2-250)

- `driver-FROZEN.out` (T9-249, md5 `5dfb974d` — xem T9-249 §12):
  - open-249 08:40:25Z (#208): enospc **52**.
  - relaunch-249 09:59:20Z (#209): enospc **0** (journal mới).
  - mid-249 10:05:01Z (#209): enospc **5** (lần bắn đầu trong 3 lần bắn
    trùng 5/5/6 — xem dưới).
- **ENOSPC close-249 11:30Z = KHÔNG BAO GIỜ CHẠY (probe KHÔNG BAO GIỜ
  chạy — KHÔNG có số đo).** Bằng chứng: (i) `driver.out` (live, không
  phải FROZEN) dừng ở mid-249 10:05:42Z — không có dòng close-249, không
  có dòng "driver done"; (ii) sampler mẫu cuối 11:16:23.719Z + toàn bộ
  cell im lặng 11:16:23–11:31:24Z (find toàn ~/workspace: 1 file duy nhất
  là chính log sampler ở biên — xem §9); driver (vòng lặp ngủ 20 s, chỉ
  ghi ở mốc probe) không thể ghi close-249 lúc 11:30Z nếu cell đã đóng
  băng ~11:16:23Z; (iii) journal #209 ĐÃ MẤT (`journalctl --list-boots`
  chỉ còn #210, entry đầu 11:31:40Z; `/var/log/journal/` chỉ còn
  system.journal của boot hiện tại) — không thể đếm lại từ đĩa (khác
  close-248: journal #208 còn sống lúc T9-249 đếm lại 08:39Z).
- **Ước tính từ cadence (KHÔNG phải số đo — chỉ để T2-250 đối chiếu):**
  mid-249 = 5 @10:05:01Z, entry thứ 6 rơi vào 10:05:21–10:05:42Z
  (probe đọc 5 @10:05:21Z, 6 @10:05:42Z); cadence entry ~70 s (từ phân
  tích close-248: 08:29:20Z → 08:30:30Z → 08:31:40Z). Từ entry #6
  (~10:05:30Z) tới 11:30:00Z = ~5.070 s / 70 ≈ 72 entry nữa → **~78**
  (khoảng ~77–79 với jitter cadence). T9-250 KHÔNG trình ~78 như số đo;
  ENOSPC #209 FINAL do T2-250 phán từ dữ kiện khác (T2-249 §10: ENOSPC
  #207 = UNDETERMINED — cùng mẫu).
- **LƯU Ý driver — mid-249 bắn TRÙNG 3 lần trong cùng phút 10:05Z:**
  10:05:01Z enospc=5, 10:05:21Z enospc=5, 10:05:42Z enospc=6 (đều trên
  journal #209). Nguyên nhân: vòng lặp driver kiểm `HM = "10:05"` mỗi
  ~20 s nên khớp 3 lần trong cùng phút (lỗi cấu trúc vòng lặp — xem
  T9-249 §6). **Giá trị mid-249 lấy lần bắn ĐẦU: 5 @10:05:01Z** (đúng mốc
  probe 10:05Z); 2 lần bắn sau là trùng lặp, KHÔNG phải 2 probe riêng.
  **ĐÃ SỬA cho T9-250: thêm done-flag mỗi mốc probe** (MID_DONE/
  CLOSE_DONE trong `t9-250-driver.sh` + `t9-250-driver-relaunch.sh` —
  mỗi mốc chỉ bắn đúng 1 lần; xem §12). KHÔNG phải vi phạm gate (cả 3
  lần bắn đều gate CLEAR, không cửa nào mở lúc 10:05Z).
- Headroom inotify (driver T9-249): open-249 **0**; relaunch-249 **0**;
  mid-249 **0** (cap 30.000, ceiling 63.737; cả 3 lần bắn trùng đều
  headroom=0).
- Driver T9-250: open-250 11:43:16Z (#210) enospc **7**
  (enospc-inotify 7, enospc-failed 7; journal #210 mới 12 phút tuổi);
  headroom **0** (cap 30.000, ceiling 63.737). Đối chiếu: T56-250 §1 ghi
  journal #210 có entry inotify-failed 5 lần tới 11:38:40Z, 10 lần tới
  11:50:08Z (lần đầu 11:36:32Z) — quỹ đạo 5 → 7 @11:43:16Z → 10 khớp.
  mid-250 13:10:00Z enospc **46** (enospc-inotify 46, enospc-failed 46)
  — **bắn ĐÚNG 1 lần** (done-flag mới hoạt động — xem §6; cadence entry
  #210 ~133 s: 10 @11:50:08Z → 46 @13:10:00Z); headroom **2** (cap 30.000,
  ceiling 63.737) — lần đầu headroom > 0 kể từ mid-247 = 1. close-250
  14:30Z: **driver T9-250 ĐÃ CHẾT theo reboot #211 (~13:35:10Z) nên
  close-250 sẽ KHÔNG chạy** (cùng mẫu close-249 — driver chết trước mốc
  probe). Thuộc T9-251 xử lý (mở daemon mới; đo ENOSPC close-250 nếu còn
  kịp — T9-251 quyết; xem §11).

## §7. DECODE / W1 — mẫu đo trong cửa (miễn trừ theo lệ đứng)

- Cửa DECODE của P3-250 (P3-250 §2 — nguồn chính khi nộp; T9 lấy mốc từ
  log P3 trực tiếp + T4-250 poller corroboration, xem dưới):
  **S1 (smoke) 11:44:37–11:47:43Z** (probe-250-longA-normal-smoke.log:
  marker 11:44:37Z, exit=0 11:47:43Z); **D1 (driver) 11:47:45–12:24:59Z**
  (driver-250.log: marker 11:47:45Z, long+a+b+c+d 5/5 OK att1, marker gỡ
  12:24:59Z). Khe G1 11:47:43–11:47:45Z (2 s).
- **W1: 0 CỬA trong đợt 250** (poller T4-250 hết hạn chờ 13:30Z,
  **0 attempt**, gate0 không bao giờ đạt — poll-t4.log: poll cuối #141
  13:29:52Z, dòng "HET HAN CHO 13:30Z 07/12 — 0 attempt — dong theo brief
  dot 250"; gate lúc hết hạn: gateA-RAM 738 MB < 1024, cây MD5-KHÁC.
  T4-250 chưa nộp LIMITS lúc T9 freeze — T10/parent đối chiếu khi T4 nộp.
  Tiền lệ đợt 249: 0 attempt.)
- Từ `t9-250-analyze.out` + `t9-250-live-analyze.out` (cả hai sampler
  KHỚP; tính lúc ~12:34Z — cửa đã đóng nên số KHÔNG đổi tới freeze):
  - Sampler: S1-outer/inner **n=3, gateA 3, ceil 0**, load1 2,60–6,04;
    D1-outer/inner **n=37, gateA 27 main / 27 live, ceil 0**, load1
    0,29–7,40 (cả hai). Tổng mẫu trong cửa DECODE: **40 + 40 = 80**.
  - B2watch: S1 **n=22**, load1 max 7,75, top chrome 13 / ffmpeg 5 /
    hatch 4; D1 **n=157**, load1 max 7,75, top chrome 125 / hatch 32.
    Tổng spike trong cửa DECODE: **179**.
- **Lớp đo đạc đứng (sampler/b2watch append theo cadence) được MIỄN TRỪ
  theo lệ (p)-204..208** — tiền lệ F-243-T9-1 (T9-243 tự báo 76 mẫu + 161
  spike trong cửa DECODE, parent MIỄN TRỪ ở (h)-243). T9-250 ghi nhận số
  mẫu/spike trong cửa như trên, **parent phán miễn trừ** (T9 không tự gán
  F-number cho lớp đo đạc đứng).
- Corroboration cửa: P3-250 driver-250.log (S1/D1 — KHỚP từng giây với
  windows.py của T9); T4-250 chain-t4.log ghi 1 cửa DECODE gộp theo chu
  kỳ poll 45 s (mở 11:44:52Z + đóng 12:25:32Z — KHỚP S1/D1 trong sai số
  poll); T56-250 §1: 1 cửa DECODE (S1 11:44:37–11:47:43Z + D1 11:47:45–
  12:24:59Z — KHỚP từng giây; mỗi watcher bỏ qua 81 dòng poll). P3-250
  §13.1 (đã nộp): S1 11:44:37–11:47:43Z + D1 11:47:45–12:24:59Z — KHỚP
  từng giây với windows.py của T9; P3 quét S1: 2 file P4; D1: 1 sự kiện
  mtime T2; repo-1: 0 file — KHỚP T2-250 §10.

## §8. Kỷ luật DECODE/W1 — T9 TỰ BÁO 0 LẦN GHI TRONG CỬA (parent phán)

- **T9-250: 0 lần ghi phi-append trong cửa DECODE (S1/D1) và 0 lần trong
  cửa W1 (0 cửa tồn tại).** Mọi lần ghi của T9 trong đợt này (kiểm gate
  riêng từng lần — xem dưới) đều ngoài cửa. Xác minh độc lập bằng quét
  birth-time + mtime trên toàn bộ `round250-t9/` lúc freeze 13:35:36Z:
  **0 file có birth hay mtime trong S1/D1** (file sớm nhất trong
  round250-t9/: script copy 11:40:19Z — TRƯỚC S1 11:44:37Z; mọi lần sửa
  sau D1 đóng 12:24:59Z; log append có mtime trôi qua khỏi cửa nên không
  rơi vào quét — xem T9-249 §8).
  - Kiểm 4 pid cũ 11:38:46Z (chỉ đọc /proc — trước khi marker DECODE
    đầu tiên của đợt 250 lên 11:44:37Z).
  - Setup + copy script 11:40:46Z (kiểm VẮNG trong cùng lệnh).
  - Sửa driver + pin208/pin209 11:40:46–11:41:11Z (kiểm VẮNG trong cùng
    lệnh — TRƯỚC S1).
  - Launch 4 daemon 11:43:16Z (kiểm VẮNG trong cùng lệnh — TRƯỚC S1
    1m21s).
  - Script phân tích 249-full + chạy 11:43:37Z (kiểm VẮNG trong cùng lệnh
    — TRƯỚC S1 1m00s).
  - Viết DRAFT-LIMITS.md này ~12:34Z (kiểm VẮNG trong cùng lệnh — SAU
    khi D1 đóng 12:24:59Z; marker gỡ 12:24:59Z, T5 xác nhận GATE-CLEAR
    12:25:48Z).
  - Freeze 13:34:56Z (kiểm VẮNG trong cùng lệnh — SAU khi D1 đóng; 0 cửa
    W1 tồn tại).
  - Ghi LIMITS/.done/paths này ~13:40Z (kiểm VẮNG trong cùng lượt — xem
    đầu log lệnh).
- **Driver T9 KHÔNG vi phạm:** 0 lần probe trong cửa (mở 11:43:16Z trước
  S1; mid 13:10:00Z sau D1, 0 cửa W1 tồn tại).
  Done-flag mới (xem §6) ngăn bắn trùng.
- **Chuỗi W1 0-vi-phạm: GIỮ 0 — T9 KHÔNG ĐỀ XUẤT khởi động lại.**
  Điều kiện KHÔNG thỏa: đợt này KHÔNG CÓ cửa W1 nào (T4 0 attempt) nên
  không có "đợt sạch W1" để tính lại chuỗi — parent quyết (cùng lập luận
  đợt 249, xem T9-249 §8).
- **DECODE — các vi phạm khác trong đợt (ghi nhận, parent phán):**
  P3 quét: S1 2 file (P4 ×2, birth+mtime 11:44:41Z); D1 1 sự kiện (T2
  `blind250-gen.log` mtime 11:59:42Z — birth 11:42:21Z TRƯỚC S1); G1 0
  file; repo-1 0 file — **T9 có 0 file trong quét của P3**; T2-250 §10 quét
  độc lập: S1 2 / D1 1 — KHỚP P3 từng file; P2 tự báo F-250-P2-1 (volkey A
  run 6 +0,342 dB VƯỢT — đề xuất, parent quyết); P2: DECODE chain 84 → 84
  (P2 0 vi phạm). Chuỗi DECODE vào đợt = 84 (parent (h)-249); P2 đề xuất
  84 → 85 (F-250-P2-1) — parent quyết số F mới.

## §9. Boot #208 / #209 / #210 — reboot trước đợt + cell ĐÓNG BĂNG + relaunch + daemon

- Boot lúc mở đợt 250: **#210**, btime **1796643084 = 11:31:24Z**,
  boot_id **`04048042-18bf-4493-9ce7-7dbc4b526508`** (T9 kiểm trực tiếp
  lúc 11:38:46Z + lúc launch 11:43:16Z — KHỚP; T01-250 §2 survey 12/12;
  reboot #209→#210 lần 29).
- **Reboot #209→#210 lúc 11:31:24Z, TRƯỚC khi mở đợt 4m27s, lần thứ
  29** (T01-250/T5-250/T56-250/T7-250 đồng thuận). **#209 sống 5.633 s**
  (09:57:31Z → 11:31:24Z). Đợt 250 mở trên #210 đã sống 267 s lúc mở.
- **Cell ĐÓNG BĂNG ~11:16:23Z (host-side — mẫu mới, khác #206):**
  sampler main mẫu cuối 11:16:23Z (mtime 11:16:23.719Z), live mẫu cuối
  11:16:20Z (mtime 11:16:20.960Z), b2watch spike cuối 11:12:15Z (mtime
  11:12:15.056Z — load < 3,0 sau đó nên không spike nào được kỳ vọng
  11:12–11:16Z); driver.out dừng 10:05:42Z (không có dòng close-249 —
  xem §6). **Find toàn ~/workspace: đúng 1 file có mtime trong
  11:16:23–11:31:24Z — chính `round249-t9/ram-sampler.log` (mtime
  11:16:23.719Z, ở biên khoảng — là mẫu cuối, không phải ghi mới trong
  khoảng).** Find hẹp hidden_files/docs/repo-1-push: 0 file khác. Không
  tiến trình nền nào (kể cả cron/heartbeat) ghi gì trong 15 phút. Ổ đĩa
  KHÔNG đầy (T5-250 §2d: df lúc 11:43Z: / 7%, /home 64% — loại trừ ENOSPC
  làm nghẽn ghi log). **Kết luận: cell đóng băng (host-side) ~11:16:23Z;
  reboot 11:31:24Z là host khởi động lại cell.** Từ góc nhìn VM, #209
  "chết" thực chất ~11:16:23Z — đuôi mù freeze-frame ~0 s (xem §3.2).
  **Khác #206:** sampler #206 chết trước reboot 20 phút do "sự kiện
  runtime" (chỉ sampler + watcher chết, VM còn viết log sau đó); ở #209
  TOÀN BỘ cell im lặng. T7-250 §1: OUTAGE KHÔNG MỚI trong cửa sổ đợt 249
  đầy đủ (gap max 1.799,945 s < 1.900 s; tổng GIỮ 22) — T7 phán theo
  muse.db; khe 901 s này là bằng chứng đo lường của T9 cho T7/T10 đối
  chiếu (không phải phán OUTAGE thay T7).
- **4 daemon pid cũ của T9-249 kiếp 2 (sampler 3157, live 3158, b2watch
  3159, driver 3160) — ĐÃ CHẾT khi T9-250 kiểm trực tiếp `/proc` lúc
  11:38:46Z** (cả 4 đều không còn `/proc/<pid>`). Chúng chết theo cell
  đóng băng ~11:16:23Z + reboot 11:31:24Z: bằng chứng — sampler main mẫu
  cuối 11:16:23Z + live 11:16:20Z; b2watch spike cuối 11:12:15Z (load <
  3,0 sau đó nên không spike — không chứng minh được thời điểm chết,
  nhưng cùng phiên với sampler); driver im từ mid-249 10:05:42Z (không có
  lần ghi nào sau đó — probe tiếp theo là close-249 11:30Z, sau khi cell
  đóng băng). T9-250 KHÔNG kill thêm pid nào; ghi rõ phương pháp xác minh
  (đọc `/proc` từng pid + btime đã đổi 1796643084 + uptime ~7 phút lúc
  kiểm). **Không rủi ro tái sử dụng pid** (btime đã đổi — pid 3157–3160
  thuộc boot đã chết).
- T9-250 launch 11:43:16Z (gate CLEAR — chưa có marker nào lúc đó;
  marker DECODE đầu tiên của đợt 250 lên 11:44:37Z, sau launch 1m21s):
  sampler pid 17677, live pid 17678, b2watch pid 17679, driver pid
  17680. Khe mù đầu đợt 250: 7m25s (11:35:51–11:43:16Z, trước khi
  sampler chạy).
- #210 VẪN SỐNG lúc freeze (btime 1796643084; tuổi ~2h04m lúc
  13:34:56Z). **Cell #210 TRẦN lúc T01-250/T56-250 đo**
  (ghi chú: #210 chết ~13:35:10Z, 14 s SAU freeze — xem §1). (POSTBOOT #210 =
  PASS đề xuất — T56-250 §1: 4 poll byte-identical 816 B / `0b7645e7`;
  replay xong boot+11m56s; T01-250 selfcheck 11:42:48Z: lib 6/6, GST 269,
  dpkg 1.464 dòng, cache 170, lists 37 — KHỚP). **POSTBOOT #209 = KHÔNG
  ĐỦ BẰNG CHỨNG** (T56-250 §1: không poll nào từng chạy trên #209).

## §10. Yên #115 + đối chiếu (ghi nhận, không phán)

- Yên #115 thuộc T4-250: **0 attempt — KHÔNG CÓ LƯỢT HỢP LỆ** (poller
  hết hạn chờ 13:30Z, gate0 KHÔNG BAO GIỜ ĐẠT — t5flag=chua-co 141/141
  poll; poll cuối #141 13:29:52Z). **P3' GIỮ 71; chuỗi 0-valid: đợt 249
  là 0 → 1 (ĐỨT); đợt 250 cũng 0 lượt hợp lệ — T4-250 chưa nộp lúc freeze,
  T10/parent phán chuỗi (T9 chỉ ghi 0 attempt, không tự tính chuỗi).**
  T9 chỉ ghi: gateA sampler 79/112 main, 78/112 live — không suy ra
  verdict yên.
- Đối chiếu chéo: T5-250 (`t5-250-pin.py` 68 PASS/0 FAIL — KHỚP TỪNG SỐ
  với T9, §3.1/§3.2; `t5-250-verify-replay.py` 30 PASS/0 FAIL;
  `t5-250-b2-live.py` — KHỚP T9 từng số B2 #59/live #67/RAM-min 249;
  T5-250 §2 đề xuất pin #208 KHÔNG GHIM + pin #209 KĐDK (GHIM-leaning)
  với cùng lập luận (C1–C4) và hai khung đuôi; T5-250 §3 đề xuất lần ghìm
  #11 trên #209 (run 3 n=11, đính chính #195) với cùng caveat; T5 phát
  hiện 1 điểm nhỏ của T9: maxbal #208 93,65% → **93,66%** (ĐÃ SỬA —
  làm tròn đúng 93,6589…%); T5 ghi chú nhãn "T9-249" trong pin208/209.out
  là NHÃN ĐÚNG (log của T9-249); T5 trình khung freeze-frame cho đuôi
  #209 (T9 đồng thuận, §3.2); **đính chính ngược của T9 cho T5: spike
  trong run 3 là 10 (không phải 18 — 8 spike sau 11:05:23Z rơi vào xả,
  xem §4.2)**);
  T01-250 (#210 survey 12/12; #209 bằng chứng đóng băng 5/12, đếm chặt
  3/12 — KHÔNG đủ, KHÔNG cộng marker; Marker 138 → 139 chỉ +#210 đề
  xuất; GAP §177 append → TBD; T9-250 KHÔNG cần kill 4 pid 3157–3160 —
  KHỚP kiểm trực tiếp của T9 §9);
  T2-250 ((m) #208 = 0, #209 = 1 FINAL đề xuất, n 105/122 → 106/123;
  ENOSPC #208/#209 = UNDETERMINED FINAL đề xuất, chuỗi 110 → 111 → 112;
  F-218 33 → 34, (c2) GIỮ 11; quét DECODE S1 2 / D1 1 — KHỚP P3);
  T56-250 (POSTBOOT #210 = PASS đề xuất, 4 poll byte-identical 816 B /
  `0b7645e7`; POSTBOOT #209 = KHÔNG ĐỦ BẰNG CHỨNG; STALE 20 → 20 GIỮ;
  F-249-T56-9 ĐÃ GIẢI QUYẾT; 1 cửa DECODE S1/D1 — KHỚP T9 từng giây; 0
  cửa W1 quan sát được; watcher-250 pid 20338, 11:43:45Z);
  T7-250 (CA #81 = run 22eb6192 SUCCEEDED cf 65 s → TÍNH — T7-250 PHÁN;
  họ CA 54 → 55 = 30S/17T/8F; SUCCEEDED chain 4 → 5; CA #82 = run
  3e98bcf4 CHƯA PHÁN — T7-251; OUTAGE KHÔNG MỚI — gap max 1.799,945 s <
  1.900 s, tổng GIỮ 22);
  P3-250 (sampler v2 KHÔNG CHẠY — early-rate 0/16 = 0,0% ≤ 15%; T9 BẬT
  lần thứ 6 liên tiếp — xem §0/§9; LIMITS chưa nộp lúc viết draft);
  P1-250 (stab15 12,94 ĐẠT ≤15,00; stab21 17,50 KHÔNG tái lập 14,05 của
  249 — 249 so ở khung SAI ±1; FPS 0,45×/0,74× VẪN KHÔNG ĐẠT ≥1,00×);
  P2-250 (tone 0/56 ĐẠT, chuỗi 4 → 5; volkey A 7/8 — F-250-P2-1 đề xuất;
  volkey B 3/4; đồng hồ ĐẠT 4/4; đề xuất tiêu chí W1 (d): đo W1' [0,4,0,8),
  giữ ngưỡng 0,049 dB; P2 0 vi phạm; DECODE chain 84 → 84);
  P4-250 (harness N2a lần 52: 55/56 ×3 GIỮ CHƯA; kẹt 86n2 #32 KHÔNG tái
  diễn; 86n2-P1 sạch 3 → 4; P4 KHÔNG đề xuất FULL PASS);
  T8-250 (harness 6/6 trên #210; O8 FULL PASS trên #210 — chuỗi đề xuất
  3 → 4);
  T2-250 ((m) #208 = 0, #209 = 1 FINAL đề xuất, n 105/122 → 106/123;
  ENOSPC #208/#209 = UNDETERMINED FINAL đề xuất, chuỗi 110 → 111 → 112;
  F-218 33 → 34, (c2) GIỮ 11; quét DECODE S1 2 / D1 1 — KHỚP P3);
  T4-250 (CHƯA nộp lúc freeze — poller hết hạn 13:30Z, 0 attempt).
- Đã nộp lúc T9 đóng cờ (13:40Z): 11/12 luồng (P1, P2, P3, P4, T01, T2,
  T56, T5, T7, T8 + T9 này). T4-250 CHƯA nộp (poller hết hạn 13:30Z,
  0 attempt — xem §7/§10). T10 = 13th.

## §11. Bàn giao đợt 249 (theo (m)-249) + nợ đứng

- **Pin #208 = KHÔNG GHIM (đề xuất FINAL).** n=78/78, 0 CEIL, maxbal
  6.035.260 (93,66%), mẫu cuối 09:57:28Z bal 4.288.516 (66,55%), gap
  2.155.308, đuôi naive 3/6 s, off40 43/46 s, tái ghim 384–390 s, burst
  5,09×/5,45× — xem §3.1.
- **Pin #209 = KĐDK (GHIM-leaning) (đề xuất FINAL).** n=78/78, CEIL
  18/18, runs [4, 2, 11, 1], mẫu cuối 11:16:23Z bal 6.314.676 (98,00%),
  gap 129.148, đuôi naive 901/904 s (freeze-frame ~0 s), tái ghim 30 s,
  burst 0,01× — xem §3.2.
- **E-247 lần ghìm #11 trên #209 (đề xuất).** Tổng 10 → 11 nếu parent
  chấp nhận; E-247 VẪN MỞ — xem §4.2.
- **B2 #59 = 548 spike** (số đầy đủ cửa sổ đợt 249 từ log T9-249;
  frozen 483 + 65 sau freeze; xem §5).
- **Live-check #67 = KHÔNG ĐẠT (hoàn chỉnh).** Live 156 mẫu trong cửa sổ
  đợt 249 [08:35:51Z, 11:35:51Z] (frozen 114 + sau-freeze 42 tới
  11:16:20Z); max avail 3.325.104 kB = 52,9% GUARD (KHÔNG ĐỔI — max nằm
  trong tập frozen); **0 mẫu ≥ GUARD**. Tổng live = 6.732 + 156 =
  **6.888** (sau khi hoàn chỉnh #67); #68 cộng thêm 112 → **7.000**
  (xem §5).
- **RAM-min đợt 249 (cửa sổ đầy đủ) = 338.832 kB main / 338.900 kB live
  — ĐÍNH CHÍNH số frozen của T9-249 (356.064/354.764).** Main min
  **338.832 kB** @10:56:22Z, boot #209, bal 6.443.824 (CEIL đúng), load
  1,21; live min **338.900 kB** @10:56:20Z, boot #209, bal 6.443.824,
  load 1,21. Cả hai mẫu đều sau freeze T9-249 (10:35:18Z) nhưng trong
  cửa sổ đợt 249 — cùng mẫu đính chính như B2 #57 (411 → 427) và RAM-min
  247 (462.296/496.848 → 193.328/163.380) và RAM-min 248 (525.748/
  533.580 → 376.140/405.284). **KHÔNG phải kỷ lục** (xem §2; parent quyết
  quy ước kỷ lục ở (f)-248).
- **ENOSPC close-249 = KHÔNG BAO GIỜ CHẠY (không có số đo).** Ước tính từ
  cadence ~70 s: ~78 (ƯỚC TÍNH, KHÔNG phải số đo — xem §6). Journal #209
  đã mất theo reboot.
- **ENOSPC mid-250 13:10:00Z = 46 (bắn ĐÚNG 1 lần — done-flag mới hoạt
  động).** Headroom mid-250 = **2** (lần đầu > 0 kể từ mid-247 = 1).
- **ENOSPC close-250 14:30Z = SẼ KHÔNG CHẠY** (driver T9-250 chết theo
  reboot #211 ~13:35:10Z — cùng mẫu close-249; T9-251 xử lý).
- Nợ đứng chuyển T9-251: pin #210 (boot vẫn sống; T9-251 phán khi #210
  chết); ENOSPC close-250 14:30Z (driver T9-250 vẫn chạy — số liệu thuộc
  T9-251; LƯU Ý: mid-250 đếm trên journal #210, close-250 cũng vậy —
  ENOSPC #210 FINAL do T2-251 phán từ dữ kiện khác); RAM-min đợt 250 cửa
  sổ đầy đủ (từ log T9-250 sau freeze); B2 #61 + live-check #69 (T9-251,
  từ log T9-250 sau freeze); POSTBOOT #210 FINAL (parent §14.2-250;
  T56-250 đề xuất PASS) + POSTBOOT #211 (T56-251); yên #115 FINAL
  (T4-250); O8 trên #210 (T8-250); CA #82 (T7-251); OUTAGE #22 (tổng GIỮ
  22 — T7-250 phán KHÔNG MỚI; khe đóng băng 901 s của T9 là bằng chứng
  đo lường cho T7/T10 đối chiếu, không phải phán OUTAGE thay T7);
  **mẫu 169.860 kB đợt 210 chưa quyết record-or-not — nợ đứng (parent
  quyết; về mặt số học đã không còn là kỷ lục kể từ đợt 247)**;
  **cell đóng băng ~11:16:23Z — mẫu mới (toàn bộ cell im lặng, khác #206)
  — T9-251/host-side theo dõi có lặp lại trên #210 không**;
  **nợ sửa driver: ĐÃ SỬA ở T9-250 (done-flag mỗi mốc probe — xem §6)**.

## §12. Giao phẩm + provenance

- LIMITS này: `docs/PHASE9_ROUND250_T9_LIMITS.md` + `.done` (0 byte) +
  `phase9-round250-t9.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Bằng chứng (`hidden_files/round250-t9/`): `ram-sampler-FROZEN.log`
  (112 dòng, md5 `a9617525`), `autotrigger-live/round250-t9/ram-sampler-
  FROZEN.log` (112 dòng, md5 `c4a2f0c6`), `b2-spikes-FROZEN.log`
  (5.628 dòng, md5 `da05d22c`), `driver-FROZEN.out` (md5 `f6b6e9a7`) /
  `headroom-log-FROZEN.txt` (md5 `76ba05e8`), `FREEZE.txt` (13:34:56Z), reboot #211: btime 1796650510,
  boot_id `8b9ff158-f8c7-4146-9949-5870c66e1ce2`, journal entry đầu
  13:35:36Z; mẫu sau freeze (log live, 113 dòng): main 13:35:21Z avail
  834.936 / live 13:35:17Z avail 719.468 (đều > RAM-min frozen); B2 live
  log = frozen 5.628 dòng (không spike sau freeze),
  `t9-250-analyze.out` + `t9-250-live-analyze.out` +
  `t9-250-b2-analyze.out` + `t9-250-pin208.out` + `t9-250-pin209.out` +
  `t9-250-analyze-249full.out` + `t9-250-live-analyze-249full.out` +
  `t9-250-b2-249full.out` (xem §2/§5/§11),
  script `t9-250-pin208.py` / `t9-250-pin209.py` / `t9-250-analyze.py` /
  `t9-250-live-analyze.py` / `t9-250-b2-analyze.py` / `t9-250-windows.py` /
  `t9-250-driver.sh` / `t9-250-driver-relaunch.sh` / `probe-once.py` /
  `sampler-autotrigger.py` / `sampler.sh` / `b2watch.sh`. Script đo
  (sampler/b2watch/autotrigger/probe-once) copy byte-for-byte từ đợt 249
  (md5 khớp §12 T9-249: sampler.sh `3d6306ab…`, b2watch.sh `16516935…`,
  sampler-autotrigger.py `ae337f5c…`, probe-once.py `9972fe02…`).
  Driver đã sửa: done-flag mỗi mốc probe (MID_DONE/CLOSE_DONE) + mốc
  mid-250 13:10Z / close-250 14:30Z (xem §6).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt khác.**
- Daemon T9-250 VẪN CHẠY sau khi nộp cờ (sampler pid 17677, live pid
  17678, b2watch pid 17679, driver pid 17680 — trên #210; driver mid-250
  13:10:00Z ĐÃ CHẠY (enospc 46) + close-250 14:30Z chưa chạy — số liệu
  thuộc T9-251 —
  **ĐÍNH CHÍNH SAU FREEZE: daemon T9-250 ĐÃ CHẾT theo reboot #211**
  (~13:35:10Z — kiểm /proc 13:39Z: 0/4 còn sống (sampler 17677, live
  17678, b2watch 17679, driver 17680); nohup outs trống; mẫu cuối
  13:35:21Z/17Z). close-250 14:30Z KHÔNG chạy dưới driver T9-250 —
  **T9-251 kill 4 pid này (hoặc để reboot tới giết) TRƯỚC KHI khởi động
  sampler của mình**, tránh trùng lặp (cùng mẫu T9-243 §9). Log sống tiếp
  tục tăng sau freeze — số liệu sau freeze KHÔNG thuộc đợt 250 (chỉ đếm
  mẫu trong cửa sổ đợt).
- Mọi số trong file này đều có nguồn `*.out`/log đóng băng như trích dẫn;
  Không còn mục "TBD" nào trong file này (mọi TBD của draft đã được điền
  đủ lúc freeze). Verdict pin/E-247 đều là ĐỀ XUẤT — parent quyết FINAL ở
  §14.2-250.
