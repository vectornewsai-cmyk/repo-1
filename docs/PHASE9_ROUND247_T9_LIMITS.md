# PHASE9_ROUND247_T9_LIMITS.md — T9-247 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 247** (đợt thứ 55 thực chạy theo hướng mới; Editing Core).
Mở đợt: 02:35:51Z 07/12/2026 (09:35:51 +07). Hạn cứng: 05:35:51Z 07/12/2026.
**Nộp cờ lúc ~04:14Z — TRƯỚC mốc nộp sớm 04:35Z (bắt buộc). Freeze 04:10:39Z, gate CLEAR.**

Nguồn quyết: aggregate-246 bản parent **115.686 B / `6da42b56`**, 313 dòng,
17 bullet (a)–(q), (q) parent-246 = 27 (kiểm trực tiếp trên đĩa; GAP đã append
§174 → 1.873.975 B / `4c052e57` — T9 kiểm md5/size trực tiếp lúc 04:12Z,
KHỚP trích dẫn của T5-247).
§14.2-246 (f): Pin-cuối #201/#202/#204 = KHÔNG GHIM; pin #203 = KĐDK;
pin #205 CHƯA PHÁN (boot còn sống lúc đó); E-247 VẪN MỞ; (m): pin #205 +
B2 #57 + live-check #65 → T5-247/T9-247; (m) #205 thô 64,553/64,753/64,855 ms.

## §0. Verdict

- **Pin-cuối #205 = KHÔNG GHIM (đề xuất FINAL; parent quyết FINAL) — BIÊN
  RỘNG.** UNION n=442, 0 CEIL; mẫu cuối 58,44% CEIL, gap 2.678.192 kB,
  ĐANG RƠI −79.924 kB/phút; tái ghim 409 s = 10,2×/9,3× đuôi mù off40;
  burst cần 7,28×/6,62× burst-max. **T5-247 đếm độc lập (script
  `t5-247-pin-final.py`, 19 PASS/0 FAIL, LIMITS v2) — KHỚP TỪNG SỐ với
  T9** (n=442, mẫu cuối, last-pair-rise, tái ghim, burst — xem §3.1).
- **Pin #203 = KHÔNG ĐỦ DỮ KIỆN** (0 mẫu — 0 lần xuất hiện boot_id
  `8b01a539` trong cả 4 log T9 — §3.4).
- **Pin-cuối #206: CHƯA PHÁN** (boot VẪN SỐNG lúc freeze; n=38/38, 0 CEIL,
  max 82,70% CEIL — trạng thái tới lúc freeze ở §3.5; T9-248 phán khi
  #206 chết).
- **E-247: KHÔNG có lần ghìm mới** trên #205/#206 (tới lúc freeze);
  **VẪN MỞ** (§4).
- **RAM min đợt 247 (cửa sổ đầy đủ): 462.296 kB** (main, #205 @02:38:55Z,
  bal 6.182.096, load 0,41) / **496.848 kB** (live, #205 @02:38:45Z, bal
  6.152.480, load 0,49) — **KHÔNG phải kỷ lục** (kỷ lục 180.792 kB đợt
  243 GIỮ; main min cao hơn kỷ lục 281.504 kB).
- **Boot: #205 chết 03:31:10Z (sống 13.549 s); reboot #205→#206 GIỮA ĐỢT
  (lần thứ 25 — T01-247/T5-247/P3-247/T7-247 đồng thuận).** Reboot giết
  cả 4 daemon T9-247 đợt đầu; T9 relaunch 03:32:56Z trên #206 (khe mẫu
  106 s main / 110 s live). #206 VẪN SỐNG lúc freeze (btime 1796614270,
  boot_id `1f81f691-…`, tuổi ~2.369 s lúc freeze).
- **B2 #56 (đợt 246 hoàn chỉnh, từ log T9-246 sau freeze) = 520 spike**
  (464 frozen + 56 sau freeze 01:19:15–02:35:51Z). **B2 #57 (đợt 247,
  frozen) = 416 spike** (411 trong log T9-247 + 5 trong log T9-246,
  02:40:38–02:40:59Z). **Live-check #64 (đợt 246, hoàn chỉnh) = KHÔNG
  ĐẠT** (170 mẫu, max 3.681.616 kB = 58,5% GUARD, 0 ≥ GUARD).
  **Live-check #65 (đợt 247, frozen) = KHÔNG ĐẠT** (94 mẫu, max
  4.448.924 kB = 70,7% GUARD, 0 ≥ GUARD; tổng live = 6.394 + 69 + 94
  = **6.557**). **Birefnet: 0 WOULD-FIRE, tổng FIRE giữ 2.**
- **ENOSPC (driver T9):** mở #205 = 82 (02:41:24Z); mở #206 = 0
  (03:32:56Z, journal mới); giữa #206 = 28 (04:09:18Z — DEFERRED 4× bởi
  W1). Đóng #247 05:30Z CHƯA CHẠY (sau khi T9 nộp cờ; driver vẫn chạy —
  số liệu thuộc T9-248). **Headroom 0/0/0/1** (mid-247 headroom=1 — lần
  đầu khác 0 kể từ close-245).
- **T9 tự báo 0 lần ghi trong cửa DECODE/W1 đợt này (parent phán — §8):**
  mọi lần ghi phi-append của T9 đều ngoài cửa, có kiểm gate riêng từng
  lần; mid-247 probe bị W1 chặn thì ĐÃ CHỜ (DEFERRED 4×) chứ không ghi
  trong cửa. Lớp đo đạc đứng (sampler/b2watch append theo cadence) được
  MIỄN TRỪ theo lệ (p)-204..208 — 80 mẫu + 183 spike trong cửa DECODE,
  8 mẫu + 0 spike trong cửa W1 (xem §7).
- **Bàn giao đợt 246 (theo (m)-246): B2 #56 = 520 spike** (xem §5/§11);
  **live-check #64 = KHÔNG ĐẠT** (170 mẫu hoàn chỉnh); **RAM min đợt
  246 (cửa sổ đầy đủ) = 338.428 kB main / 345.680 kB live — ĐÍNH CHÍNH
  số frozen của T9-246 (529.816/354.036)** — hai mẫu thấp nhất rơi sau
  freeze 01:27:07Z nhưng trong cửa sổ đợt 246; VẪN KHÔNG phải kỷ lục
  (xem §11); **ENOSPC close-246 = 72** (02:30:13Z — driver T9-246 chạy
  xong trước khi chết cùng reboot; xem §6/§11).
- **4 daemon pid cũ của T9-246 (sampler 10421, live 10422, b2watch 10423)
  — ĐÃ KILL trước khi chạy sampler mới** (kiểm trực tiếp còn sống lúc
  02:40:46Z rồi kill 02:41:03Z; driver 10424 đã chết trước đó — driver
  done 02:30:14Z sau close-246).

## §1. Sampler — 89 main / 89 live, 2 boot, 1 reboot giữa đợt

- Tổng mẫu (log đóng băng): **89 main** (02:41:05Z–04:09:58Z) / **89 live**
  (02:41:06Z–04:09:57Z). Daemon T9-247 khởi động 02:41:05Z (main) /
  02:41:06Z (live) trên boot #205; reboot 03:31:10Z giết cả 4 daemon;
  relaunch 03:32:56Z (main) / 03:32:56Z (live) trên boot #206.
- Theo boot (cả hai analyze KHỚP):
  - **#205** (`27c587da-…`): n=51/51, min avail 592.500 / 596.944,
    max 4.451.220 / 4.448.924, mean 1.891.250,0 / 1.924.145,6; gateA 42/51 /
    43/51; ceil 0/0; load1 max 12,7 / 12,7; <512k 0/0; <300k 0/0;
    bal min 1.550.372 / 1.550.372, max 5.775.636 / 5.775.636.
  - **#206** (`1f81f691-…`): n=38/38, min avail 598.780 / 593.472,
    max 3.863.360 / 3.832.676, mean 2.019.547,6 / 2.027.297,3; gateA 33/38 /
    34/38; ceil 0/0; load1 max 9,48 / 9,48; <512k 0/0; <300k 0/0;
    bal min 2.210.692 / 2.210.692, max 5.329.916 / 5.329.916.
- TOP GAPS (main): **106 s** (03:31:10Z #205 → 03:32:56Z #206 — reboot +
  relaunch); 61 s ×4 (jitter 1 s). Live: **110 s** qua reboot
  (03:31:06Z → 03:32:56Z); còn lại ≤ 61 s.
- **#205 + #206: 0 mẫu CEIL** trong 89 mẫu/sampler; bal≥6M rows: 0/0
  (trong log T9-247 — bal≥6M của #205 nằm ở log T9-246, xem §3.1).
  Mẫu cuối lúc freeze: main 04:09:58Z avail 1.775.204 bal 3.913.444
  load1 1,53; live 04:09:57Z avail 1.768.116 bal 3.913.444 load1 1,53.

## §2. RAM-min — 462.296 kB (main) / 496.848 kB (live), KHÔNG phải kỷ lục

- Cửa sổ đầy đủ đợt 247 [02:35:51Z, freeze): main min **462.296 kB**
  @02:38:55Z, boot #205, bal 6.182.096 (95,94% CEIL), load 0,41; live min
  **496.848 kB** @02:38:45Z, boot #205, bal 6.152.480 (95,47% CEIL),
  load 0,49. (Cả hai mẫu đều trong log T9-246 — trước khi daemon T9-247
  khởi động 02:41:05Z — nhưng trong cửa sổ đợt 247 nên tính vào đợt 247;
  đối chiếu §1: min trong log T9-247 đóng băng là 592.500/593.472.)
- **Kỷ lục 180.792 kB (đợt 243) GIỮ** — main min cao hơn kỷ lục 281.504 kB;
  live min cao hơn 316.056 kB. Mẫu 169.860 kB đợt 210 vẫn CHƯA QUYẾT
  record-or-not (nợ riêng, không gộp).
- Các band RAM<512k (log T9-247 đóng băng): main 0 mẫu; live 0 mẫu.
  <300k: 0 / 0. (Trong cửa sổ đầy đủ: main 2 mẫu <512k — 02:38:55Z
  462.296 kB + 02:39:55Z 497.548 kB; live 1 mẫu — 02:38:45Z 496.848 kB;
  tất cả trên #205 lúc balloon ~6,15–6,18M.)
- Max avail (cửa sổ đầy đủ): 4.451.220 kB @02:51:07Z (#205, main) /
  4.448.924 kB @02:51:06Z (#205, live).

## §3. Pin — #205 KHÔNG GHIM (biên rộng); #203 KĐDK; #206 chưa phán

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

### 3.1 Pin-cuối #205 — KHÔNG GHIM (đề xuất FINAL; parent quyết FINAL) — BIÊN RỘNG

- Nguồn: log T9-246 main + live trên #205 (n=170/170, 23:51:43Z–02:40:55Z)
  + log T9-247 main + live trên #205 (n=51/51, 02:41:05Z–03:31:10Z) —
  ĐẦY ĐỦ từ mẫu đầu tới lúc chết (chỉ mù 382 s đầu đời). Script
  `t9-247-pin205.py` → `t9-247-pin205.out` (1.401 B — xem §12).
  **T5-247 đếm độc lập (`t5-247-pin-final.py`, 19 PASS/0 FAIL, LIMITS v2)
  — KHỚP TỪNG SỐ với T9** (UNION n=442, CEIL 0, maxbal 6.362.464,
  minavail 338.428, mẫu cuối 58,44%, last-pair-rise −79.924, tái ghim
  409 s = 10,2×/9,3×, burst 7,28×/6,62×; T5-247 §2 ghi cùng verdict
  KHÔNG GHIM biên RỘNG). T5-247 §2 còn lưu ý: đuôi mù của sampler
  T9-246/frozen (3.015–7.498 s) là số giả — coverage được nối tiếp bởi
  T9-247, không phải mù thật; chỉ đuôi mù của T9-247 mới có ý nghĩa
  cho pin-cuối (T9 đồng thuận — số đuôi dưới đây là của T9-247).
- Số liệu (cả hai sampler KHỚP): CEIL 0/0, maxbal 6.362.464 (98,74% CEIL
  — @02:08:54Z main / 02:08:44Z live), minavail 338.428 / 345.680, mẫu
  cuối 03:31:10Z/03:31:06Z bal 3.765.632 (58,44% CEIL) avail 1.441.560 /
  1.532.148 load1 11,41 / 10,48, gap-to-CEIL 2.678.192, max-rise 393.196
  kB/phút (02:51:07→02:52:07Z / 02:51:06→02:52:06Z — đúng một bước
  384 MiB trong 60 s, cùng biên độ với max-rise của #202), max-fall
  −2.127.234 / −2.162.688 kB/phút (02:41:05→02:42:06Z — XẢ ~2,1 GB
  trong 61 s ngay sau khi T9-247 khởi động), last-pair-rise **−79.924
  kB/phút (ĐANG RƠI)**, đuôi mù naive 0 s / 4 s, off33 33 s / 37 s,
  off40 40 s / 44 s, early-life blind ~349 s, tái ghim 409 s, burst cần
  66.954,8 / 60.868,0 kB/s. UNION n=442, CEIL 0, bal≥6M 68 (33/35).
- **Đuôi mù naive ~0 s ở sampler main: mẫu cuối main 03:31:10Z (đồng hồ
  tường) TRÙNG đúng btime chết 03:31:10Z.** Cùng hiện tượng đồng hồ
  tường chạy NHANH ~33–40 s đã biết: đuôi mù THẬT là off33/off40
  (33 s / 40 s ở main; 37 s / 44 s ở live). Chết thật (khung đồng hồ
  cũ) nằm giữa mẫu live cuối 03:31:06Z và mẫu main tiếp theo bị lỡ
  03:32:10Z — cửa sổ chết chỉ ~0–64 s sau mẫu main cuối (tính theo
  khung off40: mẫu main cuối ≈ 03:30:30Z giờ thật, chết ≈ 03:30:37Z).
- Áp tiêu chí: (C1) mẫu cuối 58,44% + gap 2.678.192 kB + ĐANG RƠI
  −79.924 kB/phút → KHÔNG GHIM, mạnh (khác #202 đang leo; giống #199
  đang rơi). (C2) tái ghim 409 s so với đuôi off40 40 s (main, **10,2×**)
  / 44 s (live, **9,3×**) → tái ghim > đuôi ở CẢ HAI sampler → KHÔNG
  GHIM; **biên RỘNG** (rộng nhất kể từ #201: 15,4×/19,3×; rộng hơn hẳn
  #202: 1,6×/9,1× và #199: 1,5–1,7×). (C3) burst cần 7,28× (main) /
  6,62× (live) → cả hai >> 1,0×, KHÔNG chia rẽ. (C4) verdict KHÔNG GHIM
  đứng ở mọi offset 33–40 s trên mọi tiêu chí (naive: tái ghim 409 s so
  với đuôi 0 s/4 s — hệ số >100×; off33: 12,4×/11,1×).
- Kịch bản tái ghim đòi: balloon đang rơi −79.924 kB/phút phải ĐẢO CHIỀU
  thành leo +393.196 kB/phút (gấp ~5× biên độ rơi lúc chết, ngược dấu)
  VÀ duy trì suốt 40 s — trong khi 5 phút cuối balloon dao động
  3,7–5,2M không có nhịp leo bền nào vượt +200k kB/phút. Không có tiền
  lệ nào trong dữ liệu cho kiểu đảo chiều này ngay trước khi chết.
- **Đề xuất: KHÔNG GHIM, biên RỘNG (ghi rõ, parent quyết FINAL).**
  T5-247 §2 đồng thuận với cùng framing biên rộng.

### 3.2 Pin-cuối #201/#202/#204 — giữ verdict đợt 246 (không đếm lại)

- #201/#202/#204 đã phán KHÔNG GHIM ở §14.2-246 (parent FINAL); log T9
  không có mẫu mới nào trên 3 boot này trong đợt 247 (daemon T9-247 chỉ
  chạy trên #205/#206). Không thay đổi.

### 3.3 Pin-cuối #204 — xem §3.2 (đã phán đợt 246)

### 3.4 Pin #203 — KHÔNG ĐỦ DỮ KIỆN (0 mẫu sampler)

- 0 lần xuất hiện boot_id `8b01a539` trong cả 4 log T9 (T9-246 main/live +
  T9-247 main/live đóng băng — grep trực tiếp lúc 04:11Z: 0/0/0/0).
  Không n, không max, không mẫu cuối, không đuôi để tính. Đồng thuận
  T01-246 §4 + T56-246 F-246-T56-1 + T9-246 §3.4.

### 3.5 Pin-cuối #206 — CHƯA PHÁN (boot vẫn sống lúc freeze)

- Nguồn: log T9-247 main + live trên #206 tới freeze (n=38/38,
  03:32:56Z–04:09:58Z / 03:32:56Z–04:09:57Z). Số liệu (cả hai sampler
  KHỚP): CEIL 0/0, maxbal 5.329.916 (82,70% CEIL — @04:03:58Z main /
  04:03:57Z live), minavail 598.780 / 593.472, mẫu cuối 04:09:58Z/
  04:09:57Z bal 3.913.444 (60,73% CEIL) avail 1.775.204 / 1.768.116
  load1 1,53. Caveat: đầu đời mù 106 s (sinh 03:31:10Z → mẫu đầu
  03:32:56Z) — không ảnh hưởng pin-cuối. **T9-248 phán pin-cuối #206
  khi boot chết.**

## §4. E-247 — KHÔNG CÓ LẦN GHÌM MỚI; VẪN MỞ

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ
  31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN).
  Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1
  trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần).

### 4.1 Trên #205 — KHÔNG có lần ghìm mới

- **0 mẫu CEIL trong 442 mẫu** (UNION cả hai sampler, toàn bộ đời boot
  quan sát được); CEIL runs = [] cả hai sampler; bal≥6M 68 mẫu
  (01:55:44–02:39:55Z, peak 98,74% @02:08:44Z/02:08:54Z) là dao động gần
  trần như #196 (chạm gần rồi xả — balloon rơi xuống 1,55M sau đó),
  KHÔNG phải ghìm. T5-247 §3 đồng thuận (cùng 68 mẫu ≥6M, cùng framing
  mẫu #196).
- Trên #206 (tới freeze): KHÔNG có lần ghìm mới (0 CEIL trong 38 mẫu/
  sampler; max 82,70% — chưa chạm trần lần nào).
- **E-247 VẪN MỞ.** Chuỗi ghìm quan sát được giữ: #176/#177/#178/#180/
  #187/#194/#195 (7 lần) + **#199 (thứ 8) + #200 (thứ 9)** — đã chấp
  nhận ở (f)-245. T9 không tự đóng E-247; parent quyết.

## §5. B2 #56 (đợt 246 hoàn chỉnh) + B2 #57 (đợt 247) + live-check #64/#65 + birefnet

- **B2 #56 (đợt 246, cửa sổ đầy đủ [23:35:51Z, 02:35:51Z]): 520 spike**
  (log đầy đủ T9-246 7.280 dòng... đính chính: file `b2-spikes.log`
  của T9-246 có 7.280 dòng lúc T9-247 kiểm 02:40Z, 525 spike tổng;
  520 spike trong cửa sổ đợt 246). 464 frozen (T9-246 §5) + **56 sau
  freeze** (01:19:15–02:35:51Z, tất cả boot `27c587da`).
- Theo giờ (#56): 23:xx **111**, 00:xx **306**, 01:xx **47**, 02:xx **56**
  (frozen 02:xx 0 + sau freeze 56).
- Theo top comm (#56): chrome **217**, hatch **70**, WebKitWebProces
  **59**, bash **49**, MainThread **40**, python3 **38**, grep **26**,
  ffmpeg **7**, privsep-test-fu **6**, ffprobe **3**, find **3**,
  apt-get **1**, pgrep **1**. `ps still top` = 0.
- Theo boot (#56, từ spike header boot=): **#205 464**, **#204 56**
  (tổng 520 — KHỚP).
- **B2 #57 (đợt 247, frozen, cửa sổ đầy đủ [02:35:51Z, freeze)):
  416 spike** (411 trong log T9-247 đóng băng + 5 trong log T9-246,
  02:40:38–02:40:59Z — cả 5 đều top `find`, boot `27c587da`).
  Spike đầu 02:40:38Z, cuối 03:55:33Z — không spike nào sau 03:55:33Z:
  tải < 3,0 suốt ~15 phút cuối tới freeze.
- Theo giờ (#57): 02:xx **162**, 03:xx **254**.
- Theo top comm (#57): chrome **182**, MainThread **84**, python3 **37**,
  hatch **31**, WebKitWebProces **28**, ffmpeg **27**, find **14**,
  grep **9**, apt-get **2**, ffprobe **1**, exe **1**. `ps still top` = 0.
- Theo boot (#57): **#205 289**, **#206 127** (tổng 416 — KHỚP).
- So đợt 246: #56 hoàn chỉnh = 520 spike; đợt 247 #57 = 416 (−104 so
  với #56 — đợt 247 yên hơn sau khi P3 xong driver 03:28:12Z; spike
  phủ 02:40–03:55Z).
- **Live-check #64 (đợt 246, cửa sổ đầy đủ): KHÔNG ĐẠT.** Live 170 mẫu
  trong cửa sổ đợt 246 (frozen 101 + sau freeze 69, 01:26:44–02:35:51Z);
  max avail 3.681.616 kB (#205 @00:53:44Z) = 58,5% GUARD (KHÔNG ĐỔI so
  với bản frozen — max nằm trong tập frozen). **0/170 mẫu ≥ GUARD.**
  Tổng live = 6.394 + 69 = **6.463** (sau khi hoàn chỉnh #64).
- **Live-check #65 (đợt 247, frozen): KHÔNG ĐẠT.** Live 94 mẫu trong
  cửa sổ đợt 247 tới freeze (5 trong log T9-246 02:35:51–02:40:45Z + 89
  trong log T9-247 đóng băng); max avail 4.448.924 kB (#205 @02:51:06Z)
  = 70,7% GUARD. **0/94 mẫu ≥ GUARD.** Tổng live = 6.463 + 94 =
  **6.557**; tổng FIRE giữ 2 (0 WOULD-FIRE đợt 247 — không có
  `birefnet-trigger.log` trong `autotrigger-live/round247-t9/`; 94/94
  mẫu live đều `trigger=watch consec=0`).

## §6. ENOSPC — driver T9 (cho T2-247/T2-248)

- `driver-FROZEN.out` (md5 `6c4702cd`):
  - open-246 02:41:06Z (#205): enospc **82** (nhãn cũ do script chưa sửa
    — xem §8; giá trị trùng open-247 02:41:24Z).
  - open-247 02:41:24Z (#205): enospc **82** (enospc-inotify 82,
    enospc-failed 82).
  - open-247 03:32:56Z (#206, relaunch sau reboot): enospc **0**.
  - mid-247 04:09:18Z (#206): enospc **28** (cả 3 lần đếm).
  - close-247 05:30Z: CHƯA CHẠY (sau khi T9 nộp cờ; driver vẫn chạy —
    số liệu thuộc T9-248).
- Driver DEFERRED **4×** (first-blocked 04:05:18Z, blocked-by marker
  W1-ACTIVE, gate-clear 04:09:18Z — mid-247 probe chờ W1a+W1b đóng rồi
  mới chạy; xem §8).
- Đối chiếu: ENOSPC #205/#206 FINAL thuộc T2-247/T2-248 (T2 đếm trực tiếp
  từ journal; số driver chỉ là đầu vào, khác mốc đo — cùng mẫu đợt
  244/245/246). Lưu ý: mở #205 = 82 thấp hẳn mở #201 = 106 (đợt 245) —
  journal #205 mới từ 23:45:21Z; mở #206 = 0 (journal mới từ 03:31:10Z).
- **ENOSPC close-246 = 72** (02:30:13Z, từ `driver.out` của T9-246 —
  bàn giao cho T2-247; xem §11). Driver T9-246 chết cùng reboot
  #205→#206 03:31:10Z... đính chính: driver T9-246 (pid 10424) đã chết
  TRƯỚC reboot — `driver done 02:30:14Z` ngay sau close-246; không có
  driver T9-246 nào sống tới reboot.
- Headroom inotify (`headroom-log-FROZEN.txt`, md5 `944f0be0`): open-246
  02:41:06Z (#205) **0**; open-247 02:41:24Z (#205) **0**; open-247
  03:32:56Z (#206) **0**; mid-247 04:09:18Z (#206) **1** (cap 30.000,
  ceiling 63.737). Headroom 1 là **lần đầu khác 0 kể từ close-245 (=2)**;
  các đợt 246: 0/0/0/0/0 (mở + giữa, chưa có close-246 trong headroom
  log của T9-246? — T9-246 §6 ghi 5 probe đều 0; headroom 1 này là điểm
  mới, ghi nhận, không suy ra xu hướng).

## §7. DECODE / W1 — mẫu đo trong cửa (miễn trừ theo lệ đứng)

- Cửa DECODE của P3-247 (P3-247 §13.1 — nguồn chính; T4-247 poller
  corroboration, xem dưới):
  **S (smoke) 02:48:26–02:51:50Z**; **D (driver) 02:51:56–03:28:12Z**
  (long+a+b+c+d, 5/5 OK att1). Khe G 02:51:50–02:51:56Z (~6 s).
- Từ `t9-247-windows.py` + hai analyze (cả hai sampler KHỚP):
  - Sampler: S-outer/inner **n=3, gateA 3, ceil 0**, load1 8,62–12,7;
    D-outer/inner **n=37, gateA 29 main / 30 live, ceil 0**, load1
    0,33–6,81 (cả hai). Tổng mẫu trong cửa DECODE: **40 + 40 = 80**.
  - B2watch: S **n=39**, load1 max 14,84, top chrome 23 / hatch 12 /
    MainThread 3; D **n=144**, load1 max 6,81, top chrome 125 / hatch 17 /
    MainThread 1. Tổng spike trong cửa DECODE: **183**.
- Cửa W1 của T4-247 (chain-t4.log — nguồn chính; T4-247 chưa nộp LIMITS
  lúc T9 đóng cờ):
  **W1a (attempt1-1f81f691) 04:00:51–04:04:26Z, rc=0**;
  **W1b (attempt2-1f81f691) 04:04:53–04:08:20Z, rc=0**.
  Khe giữa hai attempt: 27 s (04:04:26–04:04:53Z).
  - Sampler: W1a-outer/inner **n=4, gateA 2 main / 3 live, ceil 0**,
    load1 0,73–1,6; W1b-outer/inner **n=4, gateA 4, ceil 0**, load1
    0,63–1,2 (cả hai). Tổng mẫu trong cửa W1: **8 + 8 = 16**.
  - B2watch: W1a **n=0**; W1b **n=0**. Tổng spike trong cửa W1: **0**
    (tải < 3,0 suốt cả hai attempt — T4 đo yên trên cell nhàn).
- **Lớp đo đạc đứng (sampler/b2watch append theo cadence) được MIỄN TRỪ
  theo lệ (p)-204..208** — tiền lệ F-243-T9-1 (T9-243 tự báo 76 mẫu + 161
  spike trong cửa DECODE, parent MIỄN TRỪ ở (h)-243). T9-247 ghi nhận số
  mẫu/spike trong cửa như trên, **parent phán miễn trừ** (T9 không tự gán
  F-number cho lớp đo đạc đứng).
- Corroboration cửa: P3-247 §13.1 (2 cửa S/D — KHỚP từng giây với
  windows.py của T9); T4-247 poller ghi 2 cửa gộp theo chu kỳ poll 45 s
  (mở 02:48:04–02:48:50Z + đóng 02:51:08–02:51:53Z; mở 02:51:53–
  02:52:38Z + đóng 03:28:10–03:28:56Z — KHỚP S/D trong sai số poll);
  P3-247 §13.1 quét cửa DECODE: **S1: 1 file ngoài round247-p3** (P2
  `pan247q1-results-crosscheck.json` 02:49:14Z); **D1: 0 file**; repo-1:
  0 file — **T9 có 0 file trong quét của P3** (mọi lần ghi phi-append
  của T9 đều ngoài cửa; log append có mtime trôi qua khỏi cửa nên
  không rơi vào quét `-newermt` theo biên cửa — xem §8).

## §8. Kỷ luật DECODE/W1 — T9 TỰ BÁO 0 LẦN GHI TRONG CỬA (parent phán)

- **T9-247: 0 lần ghi phi-append trong cửa DECODE (S/D) và 0 lần trong
  cửa W1 (W1a/W1b).** Mọi lần ghi của T9 trong đợt này (kiểm gate riêng
  từng lần — xem dưới) đều ngoài cửa:
  - Setup + kill daemon cũ + launch daemon mới 02:41:03–02:41:06Z
    (kiểm VẮNG 02:40:46Z + trong cùng lệnh 02:41:03Z — trước khi marker
    DECODE đầu tiên lên 02:48:26Z).
  - Relaunch driver (sửa nhãn probe) 02:41:22–02:41:24Z (kiểm VẮNG trong
    cùng lệnh).
  - Script phân tích 02:41:39Z (kiểm VẮNG trong cùng lệnh).
  - Relaunch 4 daemon sau reboot 03:32:56Z (kiểm VẮNG trong cùng lệnh —
    sau khi marker D gỡ 03:28:12Z).
  - Script `t9-247-pin205.py` 03:33:23Z (kiểm VẮNG trong cùng lệnh).
  - Freeze 04:10:39Z (kiểm VẮNG trong cùng lệnh — sau khi W1b đóng
    04:08:20Z, cách 2m19s).
  - Ghi LIMITS/.done/paths này ~04:14Z (kiểm VẮNG trong cùng lệnh —
    xem đầu log lệnh).
- **Driver T9 KHÔNG vi phạm:** 0 lần probe trong cửa (mở 02:41:06Z/
  02:41:24Z trước S; relaunch 03:32:56Z sau D; mid 04:09:18Z sau W1b).
  Mid-247 probe **DEFERRED 4×** (first-blocked 04:05:18Z, gate-clear
  04:09:18Z) — driver CHỜ W1a+W1b đóng thay vì ghi trong cửa (khác mẫu
  F-246-T9-2: lần này kiểm gate = chặn thật, không phải kiểm bằng mắt
  rồi chạy tiếp).
- **Chuỗi W1 0-vi-phạm: 0 → 1 (ĐỀ XUẤT — parent quyết FINAL, với điều
  kiện).** Đợt 246 chuỗi đứt về 0 do T9 ghi trong W1a+W1c (F-246-T9-2).
  Đợt 247: T9 có 0 lần ghi trong W1a/W1b; P3-247 tự báo 0 vi phạm W1;
  T5-247 tự báo 0 vi phạm W1 — nhưng T4-247 (chủ cửa) + P1/P2/T2/T56/T8
  chưa nộp hết lúc T9 đóng cờ (T2 đã nộp sau khi T9 freeze? — xem §10).
  Nếu không có vi phạm W1 nào khác được báo, chuỗi tính lại từ 1 theo
  tiền lệ đợt 179/244 (đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại
  từ 1).
- **Ghi chú nhãn:** lần chạy driver đầu (02:41:06Z) dùng script chưa sửa
  nhãn nên probe ghi `open-246` (giá trị enospc=82 trùng open-247
  02:41:24Z sau khi sửa script và relaunch driver 02:41:23Z — cả hai
  dòng giữ nguyên trong `driver.out` làm bằng chứng, không viết lại).
- **Gián đoạn runtime:** lệnh monitor nền của T9 (sleep 3300 s) bị
  runtime restart giết giữa chừng (~03:29–03:33Z) — không có kết quả
  xác nhận; cùng sự kiện P3-247 §13.2 ghi nhận đã giết lần chạy
  analysis đầu của P3 (03:29:15Z). Đây là gián đoạn phía agent-runtime,
  KHÁC với reboot cell #205→#206 (03:31:10Z). Không mất dữ liệu đo:
  daemon sampler/b2watch/driver là process riêng trên VM, log liên tục
  qua cả hai sự kiện (khe mẫu duy nhất là 106 s/110 s do reboot cell).

## §9. Boot #205 / #206 — reboot giữa đợt + relaunch

- Boot lúc mở đợt 247: **#205**, btime **1796600721 = 23:45:21Z 06/12**,
  boot_id **`27c587da-14c8-4d8a-8c44-e6455b2fd292`** (T9 kiểm trực tiếp lúc
  02:40Z; T01-247/T5-247/T7-247 đồng thuận; reboot #204→#205 lần 24).
- **Reboot #205→#206 lúc 03:31:10Z, GIỮA ĐỢT, không lên kế hoạch, lần
  thứ 25** (T01-247 §3 + T5-247 §2 + P3-247 §13.2 + T7-247 đồng thuận).
  **#205 sống 13.549 s** (23:45:21Z → 03:31:10Z). Btime boot mới
  **1796614270 = 03:31:10Z**, boot_id
  **`1f81f691-e3f3-48cb-97a1-e729009265dd`** (T9 kiểm trực tiếp `btime` +
  `boot_id` lúc 03:32:41Z và lúc freeze 04:10:39Z — KHỚP; T4-247 poll
  #61/#62 + T5-247 §2 corroboration).
- Reboot giết cả 4 daemon T9-247 đợt đầu (sampler pid 356057, live pid
  356058, b2watch pid 356059, driver pid 356315 — xác minh chết cả 4 qua
  /proc lúc 03:32:41Z: btime đã đổi 1796614270, uptime 1 phút). T9
  relaunch 03:32:56Z (gate CLEAR — sau khi marker D gỡ 03:28:12Z):
  sampler pid 1996, live pid 1997, b2watch pid 1998, driver pid 1999.
  Khe mẫu: main 106 s (03:31:10Z → 03:32:56Z), live 110 s (03:31:06Z →
  03:32:56Z).
- #206 VẪN SỐNG lúc freeze (btime 1796614270; tuổi ~2.369 s ≈ 39m29s lúc
  04:10:39Z). **Cell #206 KHỎE lúc T5-247 đo** (replay #205 FULL +
  POSTBOOT #205 = PASS đề xuất — xem T5-247 §1/§1d; POSTBOOT #206 thuộc
  T56-247).
- **Đính chính T5-247 §2 v1 (ghi nhận, không tranh cãi):** bản LIMITS v1
  của T5 (stage 03:34:19Z) ghi pin-cuối #205 CHƯA QUYẾT vì T5 chưa phát
  hiện reboot lúc stage; bản v2 (hiện tại) đã sửa thành KHÔNG GHIM
  FINAL theo đúng dữ kiện chết của boot — T9 đối chiếu v2 (19 PASS),
  không dùng v1.

## §10. Yên #112 + đối chiếu (ghi nhận, không phán)

- Yên #112 thuộc T4-247 (attempt1 rc=0 04:04:26Z + attempt2 rc=0
  04:08:20Z, trên #206; T4 LIMITS chưa nộp lúc T9 đóng cờ). T9 chỉ ghi:
  gateA sampler 75/89 main, 77/89 live (avail ≥ 1.048.576 kB) — không
  suy ra verdict yên.
- Đối chiếu chéo: T01-247 (boot #205 survey 12/12: btime 1796600721,
  boot_id `27c587da-…` — KHỚP kiểm trực tiếp của T9); T5-247
  `t5-247-pin-final.out` (**19 PASS, 0 FAIL** — T9 đối chiếu pin #205
  từng số, §3.1; replay #205 = FULL 172/172 EXACT đề xuất; fold GIỮ
  #17; libevent NO candidate lần 34); T7-247 §1 (CA #78 KHÔNG TÍNH —
  parent đã phán §14.2-246; CA #79 = run fa6949e4 CHƯA PHÁN, cho
  T7-248; OUTAGE KHÔNG MỚI); P3-247 §13.1 (2 cửa
  DECODE S/D — KHỚP từng giây với windows.py của T9; quét cửa: 1 file
  P2 trong S1, 0 file trong D1); P2-247/P4-247 đã nộp (tone/volkey/
  harness — T9 không đối chiếu sâu); T2-247 đã nộp lúc 04:12Z ((m)
  FINAL #205 → T9-248; ENOSPC #205 FINAL từ journal — xem §6).
  Đã nộp lúc T9 đóng cờ (04:14Z): 8/12 luồng (P2, P3, P4, T01, T2, T5,
  T7 + T9 này). Chưa nộp: P1, T4, T56, T8 (T10/parent chốt).

## §11. Bàn giao đợt 246 (theo (m)-246) + nợ đứng

- **B2 #56 = 520 spike** (số đầy đủ cửa sổ đợt 246 từ log T9-246; T9-247
  chạy `t9-247-b2-analyze.py` trên log đầy đủ → `t9-247-b2-246full.out`;
  464 frozen + 56 sau freeze 01:19:15–02:35:51Z — xem §5). Số frozen
  464 đã được T9-247 chạy lại → output **byte-identical** với
  `t9-246-b2-analyze.out` (kiểm bằng mắt: tổng 464 + breakdown theo giờ/
  comm/boot KHỚP — T9-246 §5).
- **Live-check #64 = KHÔNG ĐẠT (hoàn chỉnh).** Live 170 mẫu trong cửa sổ
  đợt 246 [23:35:51Z, 02:35:51Z] (frozen 101 + sau-freeze 69 tới
  02:35:51Z); max avail 3.681.616 kB = 58,5% GUARD (KHÔNG ĐỔI — max nằm
  trong tập frozen); **0 mẫu ≥ GUARD**. Tổng live = 6.394 + 69 =
  **6.463** (sau khi hoàn chỉnh #64); #65 cộng thêm 94 → **6.557**
  (xem §5).
- **RAM min đợt 246 (cửa sổ đầy đủ) = 338.428 kB main / 345.680 kB live
  — ĐÍNH CHÍNH T9-246 §2.** Main min **338.428 kB** @02:25:55Z, boot
  #205, bal 6.341.796 (98,41% CEIL), load 1,43; live min **345.680 kB**
  @02:27:44Z, boot #205, bal 6.307.036 (97,88% CEIL), load 1,56. Cả hai
  mẫu đều sau freeze T9-246 (01:27:07Z) nhưng trong cửa sổ đợt 246
  [23:35:51Z, 02:35:51Z) — cùng mẫu đính chính như B2 #56 (464 → 520)
  và live #64 (101 → 170). **VẪN KHÔNG phải kỷ lục** (180.792 kB đợt
  243 GIỮ; main min cao hơn kỷ lục 157.636 kB). T5-247 đếm độc lập cùng
  hai số này trong full cut (`t5-247-pin.out`: minavail 338.428/
  345.680) — KHỚP.
- **ENOSPC close-246 = 72** (02:30:13Z, từ `driver.out` của T9-246 —
  driver T9-246 chạy xong close-246 rồi `driver done 02:30:14Z`; bàn
  giao cho T2-247; ENOSPC #204/#205 FINAL do T2-247 phán từ journal).
- Nợ đứng chuyển T9-248: pin #206 (boot vẫn sống; 0 CEIL trong 38 mẫu
  tới freeze — theo dõi run CEIL nếu hình thành + phán pin-cuối khi
  #206 chết); ENOSPC #206 FINAL (T2-248, từ journal — driver close-247
  05:30Z thuộc T9-248); POSTBOOT #206 (T56-248); survey #206 12/12
  (T01-248); live-check #66 + B2 #58 (T9-248, từ log T9-247 sau
  freeze); yên #112 FINAL (T4-247/T4-248); O8 trên #206 (T8-247/T8-248).

## §12. Giao phẩm + provenance

- LIMITS này: `docs/PHASE9_ROUND247_T9_LIMITS.md` + `.done` (0 byte) +
  `phase9-round247-t9.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Bằng chứng (`hidden_files/round247-t9/`): `ram-sampler-FROZEN.log`
  (89 dòng, md5 `69e24bb9`), `autotrigger-live/round247-t9/ram-sampler-FROZEN.log`
  (89 dòng, md5 `a52685db`), `b2-spikes-FROZEN.log` (5.754 dòng, md5
  `4d158e7e`), `driver-FROZEN.out` (md5 `6c4702cd`) /
  `headroom-log-FROZEN.txt` (md5 `944f0be0`),
  `t9-247-analyze.out` + `t9-247-live-analyze.out` +
  `t9-247-b2-analyze.out` + `t9-247-pin205.out` (1.401 B — xem §3.1) +
  `t9-247-b2-246full.out` (xem §5/§11),
  script `t9-247-pin205.py` / `t9-247-analyze.py` /
  `t9-247-live-analyze.py` / `t9-247-b2-analyze.py` / `t9-247-windows.py` /
  `t9-247-driver.sh` / `probe-once.py` / `sampler-autotrigger.py` /
  `sampler.sh` / `b2watch.sh`. Script đo (sampler/b2watch/autotrigger/
  probe-once) copy byte-for-byte từ đợt 246 (md5 khớp §12 T9-246:
  sampler.sh `3d6306ab…`, b2watch.sh `16516935…`, sampler-autotrigger.py
  `ae337f5c…`, probe-once.py `9972fe02…`).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt khác.**
- Daemon T9-247 VẪN CHẠY sau khi nộp cờ (sampler pid 1996, live pid
  1997, b2watch pid 1998, driver pid 1999 — bản relaunch sau reboot trên
  #206; driver close-247 05:30Z chưa chạy) — **T9-248 kill 4 pid này
  (hoặc để reboot tới giết) TRƯỚC KHI khởi động sampler của mình**,
  tránh trùng lặp (cùng mẫu T9-243 §9). Log sống tiếp tục tăng sau
  freeze 04:10:39Z — số liệu sau freeze KHÔNG thuộc đợt 247 (chỉ đếm
  mẫu trong cửa sổ đợt).
- Mọi số trong file này đều có nguồn `*.out`/log đóng băng như trích dẫn;
  mục "KHÔNG CÓ DỮ KIỆN" là mục chưa có dữ kiện, không phải số 0. Verdict
  pin/E-247 đều là ĐỀ XUẤT — parent quyết FINAL ở §14.2-247.
