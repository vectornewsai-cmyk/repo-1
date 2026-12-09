# PHASE9_ROUND246_T9_LIMITS.md — T9-246 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 246** (đợt thứ 54 thực chạy theo hướng mới; Editing Core).
Mở đợt: 23:35:51Z 06/12/2026 (06:35:51 +07 07/12). Hạn cứng: 02:35:51Z 07/12/2026.
**Nộp cờ lúc ~01:33Z — TRƯỚC mốc nộp sớm 01:35Z (bắt buộc). Freeze 01:27:07Z, gate CLEAR.**

Nguồn quyết: aggregate-245 bản parent **111.389 B / `7fd5fc35`**, 278 dòng,
17 bullet (a)–(q), (q) parent-245 = 25 (kiểm trực tiếp trên đĩa; GAP đã append
§173 → 1.857.586 B / `5df1eb14`, 3.187 dòng — T01-246).
§14.2-245 (f): Pin-cuối #199 = KHÔNG GHIM (FINAL); Pin #200 = GHIM — LẦN ĐẦU
TIÊN; E-247 CHẤP NHẬN ghìm #8 (#199) + #9 (#200), VẪN MỞ; (m): pin #201/#202
→ T5-246/T9-246 (pin #201 KHÔNG GHIM đề xuất; pin #202: 1 mẫu CEIL rồi xả —
KHÔNG phải ghìm); B2 #55 + live-check #63 từ log T9-245 sau freeze → T9-246;
driver close-245 20:30Z (driver T9-245 vẫn chạy — số liệu thuộc T9-246).
T9-245 LIMITS **111.389 B? không — T9-245 LIMITS là file riêng; xem §12.**

## §0. Verdict

- **Pin-cuối #202 = KHÔNG GHIM (đề xuất; parent quyết FINAL) — BIÊN MỎNG
  phía sampler main (1,6× đuôi mù; 1,17× burst-max), RỘNG phía sampler live
  (9,1×; 6,50×).** T5-246 đếm độc lập **33 PASS, 0 FAIL** (`t5-246-pin.out`:
  21 check #201 + 12 check #202 — KHỚP TỪNG SỐ với `t9-245-pin201.out` và
  `t9-246-pin202.out`). Tiêu chí + số liệu đầy đủ ở §3.1; T5-246 §3 đồng
  thuận: "biên mỏng thứ hai từ trước đến nay sau #199 — nhưng (C3) KHÔNG
  chia rẽ (cả hai sampler > 1,0×)".
- **Pin-cuối #201 = KHÔNG GHIM (đề xuất; parent quyết FINAL) — BIÊN RỘNG.**
  T9-246 chạy lại `t9-245-pin201.py` → output **byte-identical** với
  `t9-245-pin201.out`; T5-246 đếm độc lập 18/18 MATCH (9 chỉ số × 2 sampler).
- **Pin-cuối #204 = KHÔNG GHIM (đề xuất; parent quyết FINAL) — BIÊN RỘNG.**
  n=5/5, 0 CEIL, max 76,12% CEIL, mẫu cuối ĐANG RƠI −314.404 kB/phút, tái
  ghim 790 s = 26,3× đuôi mù off40, burst cần 10,10× burst-max (§3.3).
- **Pin #203 = KHÔNG ĐỦ DỮ KIỆN** (0 mẫu trong mọi log T9 — §3.4).
  Boot #203 (btime 1796586163, boot_id `8b01a539-…` theo T10-245/T01-246)
  sống 13.552 s mà KHÔNG có sampler nào chạy (daemon T9-245 chết cùng
  reboot #202→#203 19:42:43Z; daemon T9-246 khởi động 23:41:30Z trên #204).
- **E-247: KHÔNG có lần ghìm mới** trên #201/#202/#204/#205 (tới lúc freeze);
  **VẪN MỞ** (§4).
- **Pin-cuối #205: CHƯA PHÁN** (boot VẪN SỐNG lúc freeze; n=96/96, 0 CEIL,
  max 86,80% CEIL — trạng thái tới lúc freeze ở §3.5; T9-247 phán khi #205
  chết).
- **RAM min đợt 246: 354.036 kB** (live, #205 @00:17:43Z, bal 4.635.176,
  load 1,31) / **529.816 kB** (main, #205 @00:34:47Z, bal 4.710.496, load
  0,41) — **KHÔNG phải kỷ lục** (kỷ lục 180.792 kB đợt 243 GIỮ; live min
  cao hơn kỷ lục 173.244 kB).
- **Boot: #204 chết 23:45:21Z (sống 1.006 s — ngắn thứ 2 sau #198 917 s);
  reboot #204→#205 GIỮA ĐỢT (lần thứ 24 — T01-246/T56-246/T7-246 đồng
  thuận).** Reboot giết cả 4 daemon T9-246 đợt đầu; T9 relaunch 23:51:43Z
  (gate bị chặn bởi S1 — xem §8); khe mẫu main/live 372 s. #205 VẪN SỐNG
  lúc freeze (btime 1796600721, boot_id `27c587da-…`, tuổi ~6.106 s lúc
  freeze).
- **B2 #55 (đợt 245 hoàn chỉnh, từ log T9-245 sau freeze) = 718 spike**
  (671 frozen + 47 sau freeze 19:28:51–19:34:51Z). **B2 #56 (đợt 246,
  frozen) = 464 spike** (load1 max watcher 13,38; theo boot #205 408,
  #204 56). **Live-check #63 (đợt 245 hoàn chỉnh) = KHÔNG ĐẠT** (116 mẫu
  live trong cửa sổ đợt 245, max 5.798.240 kB = 92,2% GUARD, 0 ≥ GUARD;
  tổng live = 6.277 + 16 = **6.293**). **Live-check #64 (đợt 246, frozen)
  = KHÔNG ĐẠT** (101 mẫu, max 3.681.616 kB = 58,5% GUARD, 0 ≥ GUARD;
  tổng live = 6.293 + 101 = **6.394**). **Birefnet: 0 WOULD-FIRE, tổng
  FIRE giữ 2.**
- **ENOSPC (driver T9):** mở #204 = 5; mở #205 (relaunch) = 5; giữa #205
  = 44 ×3 (01:05:10/30/50Z). Đóng #205 02:30Z CHƯA CHẠY (sau khi T9 nộp
  cờ; driver vẫn chạy — số liệu thuộc T9-247). **Headroom 0 tại cả 5
  probe (trạng thái đứng).**
- **T9 tự báo 2 nhóm ghi trong cửa DECODE (parent phán — §8):** (a) 4 file
  `*-nohup2.out` lúc relaunch 23:51:43Z trong cửa S1 (lớp đo đứng — xem
  §8); (b) 3 file scratch `/tmp` lúc 23:56:24–25Z trong cửa S2. Mọi lần
  ghi khác của T9 đều ngoài cửa (kiểm gate riêng từng lần).
- **Bàn giao đợt 245 (theo (m)-245): B2 #55 = 718 spike** (chạy lại
  analyzer trên log đầy đủ — xem §11); **live-check #63 = KHÔNG ĐẠT**
  (116 mẫu live trong cửa sổ đợt 245); **driver close-245 20:30Z KHÔNG
  BAO GIỜ CHẠY** — driver T9-245 chết cùng reboot #202→#203 19:42:43Z
  (trước 20:30Z); ENOSPC close-245 KHÔNG TỒN TẠI (đính chính T9-245 §6:
  "driver vẫn chạy" là SAI — xem §11).
- **4 daemon pid cũ của T9-245 (sampler 3837, live 3850, b2watch 3863,
  driver 3907) — ĐÃ CHẾT theo reboot #202→#203** (kiểm trực tiếp qua
  /proc lúc 23:40:35Z: cả 4 đều không còn — bàn giao (m)-245 "kill 4 pid
  trước khi chạy sampler" đã tự thỏa bởi reboot; T01-246 §9 đồng thuận
  + cảnh báo pid 3863 bị tái sử dụng bởi một process `sleep` khác).

## §1. Sampler — 101 main / 101 live, 2 boot, 1 reboot giữa đợt

- Tổng mẫu (log đóng băng): **101 main** (23:41:30Z–01:26:52Z) / **101 live**
  (23:41:31Z–01:26:44Z). Daemon T9-246 khởi động 23:41:30Z (main) /
  23:41:31Z (live) trên boot #204; reboot 23:45:21Z giết cả 4 daemon;
  relaunch 23:51:43Z (main) / 23:51:43Z (live) trên boot #205.
- Theo boot (cả hai analyze KHỚP):
  - **#204** (`a7d0401f-…`): n=5/5, min avail 1.391.556 / 1.391.076,
    max 2.134.304 / 2.128.732, mean 1.816.592,0 / 1.817.842,4; gateA 5/5 /
    5/5; ceil 0/0; load1 max 6,26 / 6,26; <512k 0/0; <300k 0/0;
    bal min 3.657.424 / 3.657.424, max 4.905.088 / 4.905.088.
  - **#205** (`27c587da-…`): n=96/96, min avail 529.816 / 354.036,
    max 3.536.188 / 3.681.616, mean 1.753.169,2 / 1.732.056,4; gateA 80/96 /
    80/96; ceil 0/0; load1 max 13,38 / 13,16; <512k 0/1; <300k 0/0;
    bal min 2.196.444 / 2.261.980, max 5.592.956 / 5.592.956.
- TOP GAPS (main): **372 s** (23:45:31Z #204 → 23:51:43Z #205 — reboot +
  chờ gate); 61 s ×4 (jitter 1 s). Live: 372 s qua reboot; còn lại ≤ 61 s.
- **#205: 0 mẫu CEIL** trong 96 mẫu/sampler; bal≥6M rows: 0/0.
  Mẫu cuối lúc freeze: main 01:26:52Z avail 3.082.196 bal 3.572.056
  load1 0,88; live 01:26:44Z avail 2.886.452 bal 3.768.664 load1 0,96.

## §2. RAM-min — 354.036 kB (live) / 529.816 kB (main), KHÔNG phải kỷ lục

- Live: min **354.036 kB** @00:17:43Z, boot #205, bal 4.635.176
  (71,94% CEIL), load 1,31. Main: min **529.816 kB** @00:34:47Z, boot
  #205, bal 4.710.496 (73,10% CEIL), load 0,41. (Cả hai analyze KHỚP:
  min row đều trên #205; live min thấp hơn main min 175.780 kB — hai
  sampler cách nhau ~3–7 s, avail dao động nhanh trong lúc probe P3 chạy:
  live 00:17:43Z 354.036 kB → main 00:17:46Z 702.456 kB, cùng bal
  4.635.176 — avail hồi 348.420 kB trong 3 s.)
- **Kỷ lục 180.792 kB (đợt 243) GIỮ** — live min cao hơn kỷ lục 173.244 kB;
  main min cao hơn 349.024 kB. Mẫu 169.860 kB đợt 210 vẫn CHƯA QUYẾT
  record-or-not (nợ riêng, không gộp).
- Các band RAM<512k: live 1 mẫu duy nhất 00:17:43Z (n=1); main 0 mẫu.
  <300k: 0 / 0.
- Max avail: 3.536.188 kB @00:53:50Z (#205, main) / 3.681.616 kB
  @00:53:44Z (#205, live).

## §3. Pin — #202 KHÔNG GHIM (biên mỏng phía main); #204/#201 KHÔNG GHIM (biên rộng); #203 KĐDK; #205 chưa phán

### Tiêu chí pin-cuối (áp dụng nhất quán từ #194/#195/#196/#198/#199)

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

### 3.1 Pin-cuối #202 — KHÔNG GHIM (đề xuất; parent quyết FINAL) — BIÊN MỎNG phía main

- Nguồn: log T9-245 main + live trên #202 (n=99/100, 18:04:10–19:42:20Z /
  18:04:12–19:43:13Z — ĐẦY ĐỦ, gồm 15/16 mẫu sau-freeze). Script
  `t9-246-pin202.py` → `t9-246-pin202.out` (1.207 B — xem §12).
  **T5-246 đếm độc lập 33 PASS, 0 FAIL** (`t5-246-pin.out`: 12 check #202
  — n 99/100, CEIL 1/1, run đơn 18:51:13Z/18:51:12Z, minavail 319.120/
  323.176, last bal/gap, lpr dương cả hai, re-pin > tail40 cả hai,
  burst > burst-max cả hai, post-freeze 15/16 mẫu 0 CEIL, bal≥6M 14/14).
- Số liệu (cả hai sampler KHỚP): CEIL 1/1, maxbal 6.443.824 (100,00% CEIL
  — đúng 1 mẫu), minavail 319.120 / 323.176, mẫu cuối 19:42:20Z/
  19:43:13Z bal 5.766.792 (89,49% CEIL) / 5.846.276 (90,73% CEIL)
  avail 899.496 / 813.444 load1 1,04 / 0,77, gap-to-CEIL 677.032 /
  597.548, max-rise 393.216 kB/phút (19:20:20→19:21:20Z / 19:20:13→
  19:21:13Z — đúng một bước 384 MiB trong 60 s), last-pair-rise
  +133.984 / +122.560 kB/phút (ĐANG LEO về trần), đuôi mù naive 23 s /
  −30 s, off33 56 s / 3 s, off40 63 s / 10 s, early-life blind ~144/146 s,
  tái ghim 103 s / 91 s, burst cần 10.746,5 / 59.754,8 kB/s. UNION n=199,
  CEIL 2.
- **Đuôi mù naive ÂM ở sampler live (−30 s): mẫu cuối live 19:43:13Z
  (đồng hồ tường) nằm SAU btime chết 19:42:43Z.** Đây là cùng hiện tượng
  đã biết (đồng hồ tường chạy NHANH ~33–40 s; btime là khung khác): đuôi
  mù THẬT là off33/off40 (3 s / 10 s ở live; 56 s / 63 s ở main).
  T56-246 F-246-T56-6 giải thích độc lập cùng độ lệch 28 s cho poll cuối
  của watcher-245 (19:43:11Z so với btime 19:42:43Z): "theo giờ thật,
  poll đó ≈ 19:42:38Z — ~5 s TRƯỚC reboot" — KHỚP khung off33/off40 của
  T9. Chết thật (khung đồng hồ cũ) nằm giữa mẫu live cuối 19:43:13Z và
  mẫu main tiếp theo bị lỡ 19:43:20Z — cửa sổ chết chỉ ~0–7 s sau mẫu
  live cuối.
- Áp tiêu chí: (C1) mẫu cuối 89,49%/90,73% + gap 677k/598k kB — NHƯNG
  ĐANG LEO +122–134k kB/phút về trần (khác #199 đang rơi mạnh, khác #201
  xa trần): C1 YẾU, không tự đứng được; verdict dựa vào C2+C3. (C2) tái
  ghim 103 s so với đuôi off40 63 s (main, **1,6×**) / 91 s so với 10 s
  (live, **9,1×**) → tái ghim > đuôi ở CẢ HAI sampler → KHÔNG GHIM;
  **biên mỏng phía main (1,6×)** — mỏng thứ hai từ trước đến nay sau
  #199 (1,5–1,7×), nhưng khác #199 ở chỗ live có biên rất rộng (9,1×
  do mẫu cuối gần như SÁT lúc chết). (C3) burst cần 1,17× (main) /
  6,50× (live) → cả hai > 1,0×, KHÔNG chia rẽ (khác #199: 1,10×/0,99×).
  (C4) verdict KHÔNG GHIM đứng ở mọi offset 33–40 s trên mọi tiêu chí
  (naive: main 4,5×/3,20×; off33: main 1,8×/1,31×, live 30,4×/21,65×).
- Kịch bản tái ghim đòi: balloon đang leo +122–134k kB/phút phải TĂNG TỐC
  lên max-rise 393k kB/phút (gấp ~3× tốc độ leo lúc chết) VÀ duy trì
  suốt 63 s (main) — trong khi 5 phút cuối balloon chỉ leo đều
  +130–180k kB/phút (tái ghim ở tốc độ leo lúc chết cần 293–303 s).
  Không có tiền lệ nào trong dữ liệu cho kiểu tăng tốc này ngay trước
  khi chết.
- **Đề xuất: KHÔNG GHIM, biên MỎNG phía main (ghi rõ, parent quyết
  FINAL).** T5-246 §3 đồng thuận với cùng framing biên mỏng. Nếu parent
  thấy biên main chưa đủ, phương án thay thế là KHÔNG ĐỦ DỮ KIỆN (không
  có dữ kiện mới nào sẽ đến — #202 đã chết, log đầy đủ).

### 3.2 Pin-cuối #201 — KHÔNG GHIM (đề xuất; parent quyết FINAL) — BIÊN RỘNG

- T9-246 chạy lại `t9-245-pin201.py` → output **byte-identical** với
  `t9-245-pin201.out` (lưu `/tmp/t9-246-pin201-rerun.out` — mtime
  23:53:34Z, trong khe G1, KHÔNG trong cửa — xem §8).
  **T5-246 đếm độc lập 21 PASS** (`t5-246-pin.out`: 20 check metric +
  tail40 — n=15/16, CEIL 0/0, maxbal 2.189.180/2.308.120, minavail
  2.359.012/2.329.672, lastbal 1.125.316, gap 5.318.508, max-rise
  384.868, lpr +62.380/−68.692, repin 829, burst 98.490,9/123.686,2,
  tail40 54/43). UNION n=31, CEIL 0. **Biên RỘNG** (tái ghim 829 s =
  15,4×/19,3× đuôi mù; burst 10,71×/13,44×). Caveat: đầu đời mù 7.442 s
  — không ảnh hưởng pin-cuối.

### 3.3 Pin-cuối #204 — KHÔNG GHIM (đề xuất; parent quyết FINAL) — BIÊN RỘNG

- Nguồn: log T9-246 main + live trên #204 (n=5/5, 23:41:30–23:45:31Z /
  23:41:31–23:45:31Z). Script `t9-246-pin204.py` → `t9-246-pin204.out`.
- Số liệu (cả hai sampler KHỚP): CEIL 0/0, maxbal 4.905.088 (76,12%
  CEIL), minavail 1.391.556 / 1.391.076, mẫu cuối 23:45:31Z bal 3.657.424
  (56,76% CEIL) avail 2.134.304 / 2.128.732 load1 5,60, gap-to-CEIL
  2.786.400, max-rise 211.588 kB/phút, max-fall −917.961/−933.260
  kB/phút, last-pair-rise **−314.404 kB/phút (ĐANG RƠI)**, đuôi mù naive
  −10 s, off33 23 s, off40 30 s, early-life blind ~742/743 s, tái ghim
  790 s = 26,3× đuôi mù off40, burst cần 92.880,0 kB/s = 10,10×
  burst-max. UNION n=10, CEIL 0, maxbal 4.905.088.
- **Đuôi mù naive ÂM (−10 s): mẫu cuối 23:45:31Z nằm sau btime chết
  23:45:21Z** — cùng hiện tượng đồng hồ nhanh (§3.1); chết thật (khung
  đồng hồ cũ) nằm giữa mẫu cuối 23:45:31Z và mẫu tiếp theo bị lỡ
  23:46:31Z.
- **Biên RỘNG** (26,3×; balloon đang rơi mạnh lúc chết; maxbal chỉ
  76,12%). Caveat: đầu đời mù 775 s (sinh 23:28:35Z → mẫu đầu 23:41:30Z)
  trên tổng đời 1.006 s — chỉ quan sát 231 s cuối đời; E-247: KHÔNG kết
  luận #204 có ghìm trong đầu đời mù hay không. T5-246 KHÔNG đếm #204
  (chưa có script pin #204 — T9 trình số này để T5-247/T10 đối chiếu).

### 3.4 Pin #203 — KHÔNG ĐỦ DỮ KIỆN (0 mẫu sampler)

- 0 dòng boot `8b01a539` trong mọi log T9 (T9-245 main/live + T9-246
  main/live — 4 log, distinct boot_id chỉ có `70780d92`/`f6fe816f`/
  `a7d0401f`/`27c587da`). Không n, không max, không mẫu cuối, không đuôi
  để tính. T01-246 §4 + T56-246 F-246-T56-1 đồng thuận: #203 KHÔNG ĐỦ
  DỮ KIỆN cho survey 12/12 (chỉ btime/boot_id qua T10-245; 0 selfcheck);
  POSTBOOT #203 = UNDETERMINED (đề xuất, T56-246).

### 3.5 Pin-cuối #205 — CHƯA PHÁN (boot vẫn sống lúc freeze)

- Nguồn: log T9-246 main + live trên #205 tới freeze (n=96/96,
  23:51:43Z–01:26:52Z / 23:51:43Z–01:26:44Z). Số liệu (cả hai sampler
  KHỚP): CEIL 0/0, maxbal 5.592.956 (86,80% CEIL), minavail 529.816 /
  354.036, mẫu cuối 01:26:52Z/01:26:44Z bal 3.572.056 (55,44% CEIL) /
  3.768.664 (58,49% CEIL) avail 3.082.196 / 2.886.452 load1 0,88 / 0,96,
  gap-to-CEIL 2.871.768 / 2.675.160. Caveat: đầu đời mù 382 s (sinh
  23:45:21Z → mẫu đầu 23:51:43Z) — không ảnh hưởng pin-cuối. **T9-247
  phán pin-cuối #205 khi boot chết** (nếu run CEIL hình thành sau
  freeze thì thuộc đợt 247).

## §4. E-247 — KHÔNG CÓ LẦN GHÌM MỚI; VẪN MỞ

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ
  31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN).
  Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1
  trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần).

### 4.1 Trên #202 — KHÔNG có lần ghìm mới

- Đúng **1 mẫu CEIL** mỗi sampler (18:51:13Z main / 18:51:12Z live,
  load1 2,14) rồi XẢ ngay (18:52:13Z còn 5.002.032 = 77,63% CEIL;
  max-fall −1.441.792 kB/phút) — mẫu #192 (chạm rồi xả trong ~1 phút),
  KHÔNG phải ghìm. 14 mẫu bal≥6M (18:36:13–18:51:13Z, peak 99,06% trước
  khi chạm) là dao động gần trần như #196. T5-246 §4 đồng thuận
  (12 check #202 trong `t5-246-pin.out` gồm CEIL runs + bal≥6M 14/14).
- Trên #201: KHÔNG có lần ghìm mới (0 CEIL trong 31 mẫu — T5-246 §4
  đồng thuận). Trên #204: KHÔNG có lần ghìm mới (0 CEIL trong 10 mẫu
  quan sát; đầu đời mù 775 s không kết luận được). Trên #205 (tới
  freeze): KHÔNG có lần ghìm mới (0 CEIL trong 96 mẫu/sampler; max
  86,80% — dao động gần trần, chưa chạm trần lần nào).
- **E-247 VẪN MỞ.** Chuỗi ghìm quan sát được giữ: #176/#177/#178/#180/
  #187/#194/#195 (7 lần) + **#199 (thứ 8) + #200 (thứ 9)** — đã chấp
  nhận ở (f)-245. T9 không tự đóng E-247; parent quyết.

## §5. B2 #55 (đợt 245 hoàn chỉnh) + B2 #56 (đợt 246) + live-check #63/#64 + birefnet

- **B2 #55 (đợt 245, cửa sổ đầy đủ [17:35:51Z, 20:35:51Z]): 718 spike**
  (log đầy đủ T9-245 10.052 dòng; analyzer `t9-245-b2-analyze.py` →
  `t9-246-b2-245full.out`; spike đầu 17:46:59Z, cuối 19:34:51Z — b2watch
  chết cùng reboot #202→#203 19:42:43Z, không spike nào sau 19:34:51Z
  vì load1 < 3,0 suốt ~8 phút cuối đời #202). 671 frozen (T9-245 §5,
  rerun byte-identical — xem §11) + **47 sau freeze** (19:28:51–
  19:34:51Z, load1 max 4,37, tất cả boot `f6fe816f`).
- Theo giờ (#55): 17:xx **142**, 18:xx **221**, 19:xx **355** (frozen
  19:xx 308 + sau freeze 47).
- Theo top comm (#55): chrome **240**, MainThread **122**, hatch **101**,
  WebKitWebProces **89**, ffmpeg **62**, python3 **53**, find **38**,
  privsep-test-fu **6**, ffprobe **3**, MiniBrowser **2**, grep **1**,
  pgrep **1**. `ps still top` = 0.
- Theo boot (#55, từ spike header boot=): **#202 554** (frozen 507 + sau
  freeze 47), **#201 164** (tổng 718 — KHỚP).
- **B2 #56 (đợt 246, frozen): 464 spike** (log đóng băng 6.496 dòng, md5
  `a9b16682`; spike đầu 23:41:30Z, cuối 01:19:15Z — không spike nào sau
  01:19:15Z: tải < 3,0 suốt ~8 phút cuối tới freeze).
- Theo giờ (#56): 23:xx **111**, 00:xx **306**, 01:xx **47**.
- Theo top comm (#56): chrome **217**, hatch **68**, WebKitWebProces
  **59**, MainThread **40**, python3 **38**, grep **26**, ffmpeg **7**,
  ffprobe **3**, find **3**, apt-get **1**, pgrep **1**, privsep-test-fu
  **1**. `ps still top` = 0.
- Theo boot (#56): **#205 408**, **#204 56** (tổng 464 — KHỚP).
- So đợt 245: #54 = 671 spike (frozen); đợt 245 hoàn chỉnh #55 = 718;
  đợt 246 #56 = 464 (−254 so với #54 — đợt 246 yên hơn sau khi P3 xong
  chuỗi đo 00:38Z; spike phủ 23:41–01:19Z).
- **Live-check #63 (đợt 245, cửa sổ đầy đủ): KHÔNG ĐẠT.** Live 116 mẫu
  trong cửa sổ đợt 245 [17:35:51Z, 20:35:51Z] (frozen 100 + sau freeze
  16, 19:28:13–19:43:13Z — daemon chết cùng reboot 19:42:43Z, không mẫu
  nào sau 19:43:13Z); max avail 5.798.240 kB (#201 @17:46:58Z) = 92,2%
  GUARD; trên #202 max chỉ 3.863.712 kB @18:04:12Z = 61,4% GUARD.
  **0/116 mẫu ≥ GUARD.** Tổng live = 6.277 + 16 = **6.293**; tổng FIRE
  giữ 2 (0 WOULD-FIRE đợt 245 — không có `birefnet-trigger.log`).
- **Live-check #64 (đợt 246, frozen): KHÔNG ĐẠT.** Live 101 mẫu trong
  cửa sổ đợt 246 tới freeze (23:41:31Z–01:26:44Z); max avail 3.681.616
  kB (#205 @00:53:44Z) = 58,5% GUARD. **0/101 mẫu ≥ GUARD.** Tổng live
  = 6.293 + 101 = **6.394**; tổng FIRE giữ 2 (0 WOULD-FIRE đợt 246 —
  không có `birefnet-trigger.log` trong `autotrigger-live/round246-t9/`;
  101/101 mẫu live đều `trigger=watch consec=0`).

## §6. ENOSPC — driver T9 (cho T2-246/T2-247)

- `driver-FROZEN.out` (md5 `9b54fabd`):
  - open-246 23:41:31Z (#204): enospc **5** (enospc-inotify 5,
    enospc-failed 5).
  - open-246 23:53:43Z (#205, relaunch sau reboot): enospc **5**.
  - mid-246 01:05:10Z / 01:05:30Z / 01:05:50Z (#205): enospc **44** (cả 3 lần).
  - close-246 02:30Z: CHƯA CHẠY (sau khi T9 nộp cờ; driver vẫn chạy —
    số liệu thuộc T9-247).
- Driver DEFERRED **2×** (first-blocked 23:51:43Z, blocked-by marker
  DECODE, gate-clear 23:53:43Z — relaunch sau reboot gặp cửa S1; probe
  open-246 lần 2 chạy trong khe G1 23:53:04–23:53:44Z, 1 s trước khi
  marker D1 lên — xem §8).
- Đối chiếu: ENOSPC #204/#205 FINAL thuộc T2-247 (T2 đếm trực tiếp từ
  journal; số driver chỉ là đầu vào, khác mốc đo — cùng mẫu đợt 244/245).
  Lưu ý: mở #204 = 5 thấp hẳn mở #201 = 106 (đợt 245) — journal #204
  mới từ 23:28:35Z (chỉ ~13 phút trước khi đợt mở).
- Headroom inotify (`headroom-log-FROZEN.txt`, md5 `1845ab59`): open-246
  23:41:31Z (#204) **0**; open-246 23:53:43Z (#205) **0**; mid-246
  01:05:10Z **0**, 01:05:30Z **0**, 01:05:50Z **0** (cap 30.000, ceiling
  63.737). Headroom 0 là **trạng thái đứng** (đợt 243: 0/0/0/0/1; đợt
  244: 0/2/2/211/0; đợt 245: 0/0/0/0/2).

## §7. DECODE / W1 — mẫu đo trong cửa (miễn trừ theo lệ đứng)

- Cửa DECODE của P3-246 (P3-246 §13.1 — nguồn chính; T56-246 §1 + T4-246
  poller corroboration, xem dưới):
  **S1 (smoke lần 1) 23:49:43–23:53:04Z**; **D1 (driver run 1)
  23:53:44–23:55:08Z** (long att1 bị kill, chưa JSON); **S2 (smoke lần 2)
  23:55:36–23:58:50Z** (smoke chính thức); **D2 (driver run 2)
  23:59:21–00:38:18Z** (5 pass long+a+b+c+d, đều OK att1). Khe G1
  23:53:04–23:53:44Z; khe G2 23:55:08–23:55:36Z.
- Từ `t9-246-windows.py` + hai analyze (cả hai sampler KHỚP):
  - Sampler: S1-outer/inner **n=2, gateA 2, ceil 0**, load1 1,86–2,27;
    D1-outer/inner **n=1, gateA 1, ceil 0**, load1 6,89; S2-outer/inner
    **n=4, gateA 4, ceil 0**, load1 2,69–7,71; D2-outer/inner **n=39,
    gateA 27 main / 26 live, ceil 0**, load1 0,41–6,35 (cả hai).
    Tổng mẫu trong cửa: **46 + 46 = 92**.
  - B2watch: S1 **n=0**; D1 **n=16**, load1 max 8,12, top chrome 15 /
    apt-get 1; S2 **n=34**, load1 max 8,99, top chrome 26 / hatch 8;
    D2 **n=163**, load1 max 6,40, top chrome 113 / hatch 48 / python3 2.
    Tổng spike trong cửa: **213**.
- Cửa W1 của T4-246: **KHÔNG CÓ cửa nào quan sát được tới lúc freeze**
  (P3-246 §13.1: không W1 nào chặn pass; T56-246 §1: 0 cửa W1; T4-246
  poller tới #116 lúc 01:13:18Z: gate0=T4-check-only, chưa mở attempt —
  T4-246 chưa nộp LIMITS lúc T9 đóng cờ; nếu T4 mở cửa W1 sau freeze
  thì thuộc hồ sơ T9-247). Chuỗi W1 0-vi-phạm GIỮ 1 (đợt 244: lần đầu có
  cửa W1 sạch hoàn toàn; đợt 245: 0 cửa).
- **Lớp đo đạc đứng (sampler/b2watch append theo cadence) được MIỄN TRỪ
  theo lệ (p)-204..208** — tiền lệ F-243-T9-1 (T9-243 tự báo 76 mẫu + 161
  spike trong cửa DECODE, parent MIỄN TRỪ ở (h)-243). T9-246 ghi nhận số
  mẫu/spike trong cửa như trên, **parent phán miễn trừ** (T9 không tự gán
  F-number cho lớp đo đạc đứng).
- Corroboration cửa: T4-246 poller ghi 2 cửa gộp theo chu kỳ poll 45 s
  (23:49:59–23:55:20Z ~321 s + 23:56:05–23:59:08Z ~183 s — gộp S1+D1 và
  đầu S2 do polling thưa); T56-246 §1 ghi "1 cửa DECODE (P3 driver
  23:55:36–00:38:18Z ~42m42s)" — khung S2+D2 liên tục (marker không gỡ
  giữa S2 và D2); T2-246 §0 ghi "smoke 23:49:43–23:59:08Z + driver
  23:59:21–00:38:42Z" (biên đóng 00:38:42Z lệch 24 s so với trap log
  00:38:18Z — độ bất định quan sát). P3-246 §13.1 là nguồn chính xác
  nhất (chủ cửa) — T9 dùng 4 cửa S1/D1/S2/D2 của P3.

## §8. Kỷ luật DECODE/W1 — T9 TỰ BÁO 2 NHÓM GHI TRONG CỬA (parent phán)

- **(a) Relaunch daemon 23:51:43Z trong cửa S1 (T9-246 tự báo; parent
  phán):** reboot #204→#205 23:45:21Z giết cả 4 daemon T9-246 đợt đầu
  (sampler 3244, live 3253, b2watch 3254, driver 3255). T9 relaunch
  23:51:43Z (sampler 10421, live 10422, b2watch 10423, driver 10424)
  trong lúc marker S1 đang lên (23:49:43Z — P3 smoke lần 1): 4 file
  `*-nohup2.out` (sampler/b2watch/driver/autotrigger, mtime 23:51:43Z)
  nằm trong cửa S1 — P3-246 §13.1 đã liệt kê 4 file này trong quét cửa
  S1. Lý do: sampler là lớp đo đạc đứng PHẢI chạy liên tục (miễn trừ
  theo lệ (p)-204..208 — đợt 245 sampler chạy 51 mẫu trong cửa D2);
  relaunch càng sớm càng ít mất mẫu (khe mẫu 372 s đã là dài nhất kể
  từ đợt 243: 85 s). Driver tự gate: probe open-246 lần 2 bị DEFERRED
  2× và chỉ chạy 23:53:43Z trong khe G1 (gate CLEAR — 1 s trước khi
  marker D1 lên 23:53:44Z). T9 KHÔNG viết lại 4 file, giữ nguyên làm
  bằng chứng.
- **(b) 3 file scratch `/tmp` lúc 23:56:24–25Z trong cửa S2 (T9-246 tự
  báo; parent phán):** `/tmp/t9-246-b2-rerun.out` (23:56:24Z),
  `/tmp/t9-246-b2-postfreeze.txt` + `/tmp/t9-246-live-postfreeze.txt`
  (23:56:25Z) — output của lệnh đếm lại B2 #54 / post-freeze (chỉ đọc
  log, ghi scratch vài KB ra /tmp, ngoài phạm vi quét của P3). T9 đã
  kiểm marker TRƯỚC lệnh (thấy marker HIỆN) nhưng lệnh đếm vẫn chạy —
  đúng mẫu F-244-T9-1/F-245-T9-1 (kiểm mà không gate thì bằng không
  kiểm). T9 giữ nguyên 3 file làm bằng chứng, KHÔNG viết lại.
- Các lần ghi khác của T9 đều NGOÀI cửa, có kiểm gate riêng: setup
  23:40–23:41Z (kiểm VẮNG 23:40:35Z + 23:41:23Z); launch daemon đầu
  23:41:30Z (kiểm VẮNG trong cùng lệnh); script phân tích + pin202/
  pin204 .out 00:39:21Z (kiểm VẮNG trong cùng lệnh — sau khi marker D2
  gỡ 00:38:18Z); windows.py 00:55:07Z (kiểm VẮNG trong cùng lệnh);
  `/tmp/t9-246-pin201-rerun.out` 23:53:34Z (trong khe G1, KHÔNG trong
  cửa); freeze 01:27:07Z (kiểm VẮNG trong cùng lệnh). Driver T9 KHÔNG
  vi phạm: 0 lần probe trong cửa (mở 23:41:31Z trước S1; relaunch
  23:53:43Z trong khe G1; mid 01:05:10/30/50Z sau khi marker gỡ
  00:38:18Z); DEFERRED 2× (xem §6).
- Bài học (ghi cho T9-247): sau reboot giữa đợt, relaunch sampler SỚM
  là đúng (khe mẫu đã 372 s) nhưng phải ghi rõ 4 file nohup rơi vào
  cửa nào ngay lúc relaunch — đừng đợi tới lúc đóng cờ mới đối chiếu
  với quét của P3; và mọi lệnh đếm chỉ-đọc cũng phải gate bằng
  `[ -e marker ] && exit` trước khi chạy (kể cả khi output chỉ ra
  /tmp), không phải chỉ kiểm bằng mắt rồi chạy tiếp.

## §9. Boot #204 / #205 — reboot giữa đợt + relaunch

- Boot lúc mở đợt 246: **#204**, btime **1796599715 = 23:28:35Z**, boot_id
  **`a7d0401f-4110-4479-873b-b7f0dada0c61`** (T9 kiểm trực tiếp lúc
  23:40Z; T01-246 survey 12/12 KHỚP; reboot #203→#204 lần 23).
- **Reboot #204→#205 lúc 23:45:21Z, GIỮA ĐỢT, không lên kế hoạch, lần
  thứ 24** (T01-246 §3 + T56-246 F-246-T56-4 + T7-246 §1 đồng thuận).
  **#204 sống 1.006 s** (23:28:35Z → 23:45:21Z — ngắn thứ 2 sau #198
  917 s). Btime boot mới **1796600721 = 23:45:21Z**, boot_id
  **`27c587da-14c8-4d8a-8c44-e6455b2fd292`** (T9 kiểm trực tiếp `btime` +
  `boot_id` + `uptime -s` lúc 23:50Z và lúc freeze 01:27:07Z — KHỚP;
  T4-246 poll #19/#116 + T56-246 §1 corroboration).
- Reboot giết cả 4 daemon T9-246 đợt đầu (sampler pid 3244, live pid
  3253, b2watch pid 3254, driver pid 3255 — xác minh chết cả 4 qua
  /proc lúc 23:50:13Z: btime đã đổi 1796600721, uptime 4 phút); đồng
  thời service/exec restart (PID 1 + journald start 23:45Z — cùng một
  sự kiện reboot). T9 relaunch 23:51:43Z (gate bị chặn bởi S1 — xem §8):
  sampler pid 10421, live pid 10422, b2watch pid 10423, driver pid
  10424. Khe mẫu: main 372 s (23:45:31Z → 23:51:43Z), live 372 s
  (23:45:31Z → 23:51:43Z).
- #205 VẪN SỐNG lúc freeze (btime 1796600721; tuổi ~6.106 s ≈ 1h41m46s
  lúc 01:27:07Z). **Cell #205 KHỎE lúc T56-246 đo 00:43:00Z**
  (POSTBOOT #205 = PASS đề xuất — poll0 + poll1 byte-identical PASS;
  replay os-intent hoàn thành boot+8m54s; xem T56-246 §1) — khác hẳn
  #204 trần lúc đo (T01-246 §2: lib 0/6, GST VANG, replay đang chạy).
- **Đính chính T01-246 §3/§11 (ghi nhận, không tranh cãi):** claim
  "KHÔNG có reboot mới trong đợt 246 tính đến lúc nộp cờ" của T01-246
  đã LỖI THỜI — reboot #204→#205 xảy ra 23:45:21Z, trước mtime file
  LIMITS T01-246 (23:48Z); T56-246 F-246-T56-11 đã ghi nhận. Dữ kiện
  survey #204 (đo 23:40–23:41Z) vẫn đúng; đề xuất marker 134 → 135
  không ảnh hưởng.

## §10. Yên #111 + đối chiếu (ghi nhận, không phán)

- Yên #111 thuộc T4-246 (T4 poller chạy tới #116 lúc 01:13:18Z,
  gate0=T4-check-only, chưa mở attempt tới lúc freeze; T4 LIMITS chưa
  nộp lúc T9 đóng cờ). T9 chỉ ghi: gateA sampler 85/101 main, 85/101
  live (avail ≥ 1.048.576 kB) — không suy ra verdict yên.
- Đối chiếu chéo: T01-246 §1 (boot #204 survey 12/12: btime 1796599715,
  boot_id `a7d0401f-…` — KHỚP kiểm trực tiếp của T9); T01-246 §3
  (reboot #203→#204 lần 23 — KHỚP); T5-246 `t5-246-pin.out` (**33
  PASS, 0 FAIL** — T9 đối chiếu pin #201 21/21 qua rerun
  byte-identical, pin #202 12/12 qua script so sánh); T7-246 §1 (CA
  #77 KHÔNG TÍNH — parent đã phán; CA #78 = run d93170b1 CHƯA PHÁN;
  OUTAGE MỚI #21 trong cửa sổ đợt 245 đầy đủ, gap 10.647,766 s —
  scheduler chết; (m) #202 thô 61,650/62,761/62,839 ms);
  T56-246 §1 (POSTBOOT #203 UNDETERMINED / #204 FAIL / #205 PASS đề
  xuất; 1 cửa DECODE 23:55:36–00:38:18Z; STALE 19 → 20; khoảng
  không-watcher 4h59m25s); T2-246 §0 ((m) FINAL #202 = 1 — CHẬM NHẤT
  TỪ TRƯỚC ĐẾN NAY; ENOSPC #202 = UNDETERMINED; (m) #56 attempt 85:
  +0, TỔNG GIỮ 222); P3-246 §13.1 (4 cửa DECODE S1/D1/S2/D2; J live
  36/36; guard (A) 1 clamp; PFR 0/249); P4-246 + T8-246 + T4-246 chưa
  nộp lúc T9 đóng cờ (10/12 luồng đã nộp: P1, P2, P3, P4, T01, T2, T5,
  T56, T7 + T9 này).

## §11. Bàn giao đợt 245 (theo (m)-245) + nợ đứng

- **B2 #55 = 718 spike** (số đầy đủ cửa sổ đợt 245 từ log T9-245; T9-246
  chạy lại `t9-245-b2-analyze.py` trên log đầy đủ → `t9-246-b2-245full.out`;
  671 frozen + 47 sau freeze 19:28:51–19:34:51Z — xem §5). Số frozen
  671 đã được T9-246 chạy lại → output **byte-identical** với
  `t9-245-b2-analyze.out` (lưu `/tmp/t9-246-b2-rerun.out`).
- **Live-check #63 = KHÔNG ĐẠT.** Live 116 mẫu trong cửa sổ đợt 245
  [17:35:51Z, 20:35:51Z] (frozen 100 + sau-freeze 16 tới 19:43:13Z — #202
  100, #201 16); max avail 5.798.240 kB = 92,2% GUARD; **0 mẫu ≥ GUARD**.
  Tổng live = 6.277 + 16 = **6.293**; tổng FIRE giữ 2 (0 WOULD-FIRE đợt
  245 — không có `birefnet-trigger.log` trong
  `round245-t9/autotrigger-live/`).
- **Driver close-245 20:30Z KHÔNG BAO GIỜ CHẠY — đính chính T9-245 §6:**
  driver T9-245 (pid 3907, bản relaunch) chết cùng reboot #202→#203
  19:42:43Z — `driver.out` của T9-245 dừng ở mid-245 19:05:41Z, không có
  dòng close-245 nào; T9-245 LIMITS §6 viết "driver vẫn chạy" là SAI
  (viết lúc 19:29Z khi driver còn sống trên #202 — nhưng driver đã chết
  19:42:43Z, trước 20:30Z). ENOSPC close-245 KHÔNG TỒN TẠI — không có
  số liệu nào để bàn giao cho T2-246 về close-245; ENOSPC #202 FINAL =
  UNDETERMINED đã do T2-246 phán từ journal (xem §10).
- **Nguyên nhân timeout T9-244 VẪN CHƯA XÁC ĐỊNH** (không có bằng chứng mới
  trong đợt 246; theo T10-244 §9 daemon T9-244 vẫn sống tới 14:55:23Z sau
  hạn cứng — T9-246 không tìm thêm được nguyên nhân).
- Nợ đứng chuyển T9-247: pin #205 (boot vẫn sống; 0 CEIL trong 96 mẫu
  tới freeze — theo dõi run CEIL nếu hình thành + phán pin-cuối khi
  #205 chết); ENOSPC #204/#205 FINAL (T2-247, từ journal — driver
  close-246 02:30Z thuộc T9-247); POSTBOOT #205 (T56-247 — T56-246 đề
  xuất PASS); survey #205 12/12 (T01-247); live-check #65 + B2 #57
  (T9-247, từ log T9-246 sau freeze); yên #111 FINAL (T4-246/T4-247);
  O8 trên #205 (T8-246/T8-247).

## §12. Giao phẩm + provenance

- LIMITS này: `docs/PHASE9_ROUND246_T9_LIMITS.md` + `.done` (0 byte) +
  `phase9-round246-t9.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Bằng chứng (`hidden_files/round246-t9/`): `ram-sampler-FROZEN.log`
  (101 dòng, md5 `8b97aa67`), `ram-sampler.log` (sống, 101 dòng lúc
  freeze), `autotrigger-live/round246-t9/ram-sampler-FROZEN.log`
  (101 dòng, md5 `8cd7c925`) / `ram-sampler.log` (sống, 101 dòng lúc
  freeze), `b2-spikes-FROZEN.log` (6.496 dòng, md5 `a9b16682`) /
  `b2-spikes.log`, `driver-FROZEN.out` (md5 `9b54fabd`) / `driver.out`,
  `headroom-log-FROZEN.txt` (md5 `1845ab59`) / `headroom-log.txt`,
  `t9-246-analyze.out` + `t9-246-live-analyze.out` +
  `t9-246-b2-analyze.out` + `t9-246-pin202.out` (1.207 B — xem §3.1) +
  `t9-246-pin204.out` + `t9-246-analyze245full.out` +
  `t9-246-live245full.out` + `t9-246-b2-245full.out` (xem §5/§11),
  script `t9-246-pin202.py` / `t9-246-pin204.py` / `t9-246-analyze.py` /
  `t9-246-live-analyze.py` / `t9-246-b2-analyze.py` / `t9-246-windows.py` /
  `t9-246-driver.sh` / `probe-once.py` / `sampler-autotrigger.py` /
  `sampler.sh` / `b2watch.sh`. Script đo (sampler/b2watch/autotrigger/
  probe-once) copy byte-for-byte từ đợt 245 (md5 khớp §12 T9-245:
  sampler.sh `3d6306ab…`, b2watch.sh `16516935…`, sampler-autotrigger.py
  `ae337f5c…`, probe-once.py `9972fe02…`).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt khác.**
- Daemon T9-246 VẪN CHẠY sau khi nộp cờ (sampler pid 10421, live pid
  10422, b2watch pid 10423, driver pid 10424 — bản relaunch sau reboot;
  driver close-246 02:30Z chưa chạy) — **T9-247 kill 4 pid này (hoặc để
  reboot tới giết) TRƯỚC KHI khởi động sampler của mình**, tránh trùng
  lặp (cùng mẫu T9-243 §9). Log sống tiếp tục tăng sau freeze 01:27:07Z
  — số liệu sau freeze KHÔNG thuộc đợt 246 (chỉ đếm mẫu trong cửa sổ đợt).
- Mọi số trong file này đều có nguồn `*.out`/log đóng băng như trích dẫn;
  mục "KHÔNG CÓ DỮ KIỆN" là mục chưa có dữ kiện, không phải số 0. Verdict
  pin/E-247 đều là ĐỀ XUẤT — parent quyết FINAL ở §14.2-246.
