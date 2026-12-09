# PHASE9_ROUND245_T9_LIMITS.md — T9-245 (pin / E-247 / RAM / ENOSPC / B2 / live-check / birefnet)

**Đợt 245** (đợt thứ 53 thực chạy theo hướng mới; Editing Core).
Mở đợt: 17:35:51Z 06/12/2026 (00:35:51 +07). Hạn cứng: 20:35:51Z 06/12/2026.
**Nộp cờ lúc ~19:29Z — TRƯỚC mốc nộp sớm 19:35Z (bắt buộc).**

Nguồn quyết: aggregate-244 bản parent **83.498 B / `c957e9a6`**, 203 dòng,
17 bullet (a)–(q), (q) parent-244 = 23 (kiểm trực tiếp trên đĩa).
§14.2-244 (f): Pin-cuối #196 = KHÔNG GHIM (FINAL); Pin #197 = KHÔNG ĐỦ DỮ KIỆN;
Pin #198 (số thô T9) KHÔNG GHIM (đề xuất); **Pin #199 CHƯA QUYẾT — T9-245 phán
(ứng viên ghìm E-247 thứ 8)**; Pin #200 (số thô tới 14:31Z) ứng viên thứ hai,
T9-245/T5-245 phán; E-247 VẪN MỞ. §14.2-244 (g): boot #200 btime 1796564464,
reboot #199→#200 lần 19; (m): pin #197/#198/#199/#200 → T5-245/T9-245;
B2 #53 + live-check #61 từ frozen logs đợt 244 (nếu chưa tính xong) → T9-245.
T9-244 LIMITS (T10 của parent viết từ frozen logs) **20.612 B / `682a5a91`**.

## §0. Verdict

- **Pin-cuối #199 = KHÔNG GHIM (đề xuất; parent quyết FINAL) — BIÊN CỰC MỎNG,
  mỏng nhất từ trước đến nay (ghi rõ ở §3.1).** T5-245 đếm độc lập **18/18 MATCH**
  với số thô T9-244 (UNION n=224, CEIL 44). Tiêu chí + số liệu đầy đủ ở §3.1;
  thách thức của T5-245 (quy tắc "tái ghim >> đuôi mù" không thỏa rõ ràng;
  burst 0,99× trên sampler live) được ghi nguyên văn để parent cân.
- **E-247: đề xuất CHẤP NHẬN lần ghìm thứ 8 trên #199** (run 22 mẫu CEIL liên
  tiếp, máy hoàn toàn nhàn, rồi XẢ HẲN — §4.1) **và lần ghìm thứ 9 trên #200**
  (run 102 mẫu = 63+26+13, dip 4+2 ngắn + nông, VẪN GHÌM lúc chết — §4.2).
  Parent quyết FINAL. **E-247 VẪN MỞ** (T9 không tự đóng).
- **Pin-cuối #200 = GHIM (đề xuất; parent quyết FINAL) — LẦN ĐẦU có pin-cuối
  GHIM.** Mẫu cuối = CEIL đúng từng kB ở cả hai sampler, đuôi mù chỉ 11/13 s,
  giới hạn xả ≥ 99,34% CEIL lúc chết (§3.2). T9 đối chiếu với T5-245:
  **18 PASS, 0 FAIL** (9 chỉ số × 2 sampler).
- **Pin #198 = KHÔNG GHIM (đề xuất; parent quyết FINAL).** T5-245 đếm độc lập
  **18/18 MATCH** với t9-244-pin198.out; biên RỘNG (§3.3).
- **Pin #197 = KHÔNG ĐỦ DỮ KIỆN** (0 mẫu trong cả 4 log — T5-245 kiểm độc
  lập, đồng thuận; §3.4).
- **Pin-cuối #201 = KHÔNG GHIM (đề xuất; parent quyết FINAL — T5-246 đối
  chiếu).** 0 CEIL trong 31 mẫu, max 35,82%, tái ghim 829 s = 15,4–19,3× đuôi
  mù; biên RỘNG (§3.5). Caveat: đầu đời mù 7.442 s (không ảnh hưởng pin-cuối).
- **RAM min đợt 245: 319.120 kB** (main, #202 @18:51:13Z, bal CEIL, load 2,14)
  / 323.176 kB (live, #202 @18:40:12Z) — **KHÔNG phải kỷ lục** (kỷ lục
  180.792 kB đợt 243 GIỮ, cao hơn 138.328 kB).
- **Boot: #201 chết 18:01:13Z (sống 8.298 s); reboot #201→#202 GIỮA ĐỢT
  (lần thứ 21 — T01-246 survey số lần; btime 1796580073, boot_id `f6fe816f-…`,
  P3-245 driver log ghi BOOT_NUM=202).** Reboot giết cả 4 daemon T9;
  T9 relaunch 18:04:14Z (gate sạch); khe mẫu main 191 s / live 182 s.
  #202 VẪN SỐNG lúc freeze (btime 1796580073).
- **B2 #54 = 671 spike** (load1 max watcher 20,21; theo boot #202 507,
  #201 164). **Live-check #62 = KHÔNG ĐẠT** (live max 5.798.240 kB = 92,2%
  GUARD; 0/100 mẫu ≥ GUARD; tổng live = 6.277). **Birefnet: 0 WOULD-FIRE,
  tổng FIRE giữ 2.**
- **ENOSPC (driver T9):** mở #201 = 106; mở #202 (relaunch) = 0;
  giữa #202 = 16 ×3 (19:05Z). Đóng #202 20:30Z CHƯA CHẠY (sau khi T9 nộp cờ).
  **Headroom ~0 (trạng thái đứng).**
- **T9 tự báo 1 vi phạm luật 7.4 (parent gán số ở §14.2-245):** 3 script phân
  tích ghi lúc 17:58:58Z trong cửa DECODE D1 (marker lên 17:58:51Z) mà không
  có gate-check riêng trong cùng lệnh — đúng mẫu F-244-T9-1 (§8).
- **Bàn giao đợt 244 (theo (m)-244): B2 #53 = 337 spike** (chạy lại analyzer
  → byte-identical); **live-check #61 = KHÔNG ĐẠT** (176 mẫu live trong cửa
  sổ đợt 244, max 4.018.132 kB = 63,9% GUARD, 0 ≥ GUARD; tổng live = 6.177).
  Nguyên nhân timeout T9-244 VẪN CHƯA XÁC ĐỊNH (§11).

## §1. Sampler — 99 main / 100 live, 2 boot, 1 reboot giữa đợt

- Tổng mẫu (log đóng băng): **99 main** (17:46:57–19:27:20Z) / **100 live**
  (17:46:58–19:27:13Z). Daemon T9-245 khởi động 17:46:57Z (main) / 17:46:58Z
  (live) trên boot #201; reboot 18:01:13Z giết cả 4 daemon; relaunch
  18:04:10Z (main) / 18:04:12Z (live) trên boot #202.
- Theo boot (cả hai analyze KHỚP):
  - **#201** (`70780d92-…`): n=15/16, min avail 2.359.012 / 2.329.672,
    max 5.801.860 / 5.798.240, mean 3.785.484,5 / 3.935.865,0; gateA 15/15 /
    16/16; ceil 0/0; load1 max 16,0 / 16,13; <512k 0/0; <300k 0/0;
    bal min 0 / 0, max 2.189.180 / 2.308.120.
  - **#202** (`f6fe816f-…`): n=84/84, min avail 319.120 / 323.176,
    max 4.368.572 / 3.863.712, mean 1.816.782,6 / 1.822.091,2; gateA 60/84 /
    60/84; ceil 1/1; load1 max 18,92 / 17,96; <512k 8/8; <300k 0/0;
    bal min 936.528 / 936.528, max 6.443.824 / 6.443.824.
- TOP GAPS (main): **191 s** (18:00:59Z #201 → 18:04:10Z #202 — reboot);
  61 s ×4 (19:07–19:20Z, jitter 1 s). Live: 182 s qua reboot; còn lại ≤ 61 s.
- **#202: đúng 1 mẫu CEIL** (18:51:13Z main / 18:51:12Z live, bal = CEIL) rồi
  XẢ ngay (18:52:13Z còn 5.002.032 = 77,6% CEIL) — mẫu #192, KHÔNG phải ghìm
  (§4.3). Bal≥6M rows: 14 mẫu (18:36:13–18:51:13Z, peak 99,06% trước khi chạm).

## §2. RAM-min — 319.120 kB, KHÔNG phải kỷ lục

- Main: min **319.120 kB** @18:51:13Z, boot #202, bal 6.443.824 (CEIL),
  load 2,14. Live: min **323.176 kB** @18:40:12Z, boot #202, bal 6.382.948
  (99,06% CEIL), load 1,38. (Cả hai analyze KHỚP: min row đều trên #202.)
- **Kỷ lục 180.792 kB (đợt 243) GIỮ** — 319.120 kB cao hơn kỷ lục 138.328 kB.
  Mẫu 169.860 kB đợt 210 vẫn CHƯA QUYẾT record-or-not (nợ riêng, không gộp).
- Các band RAM<512k (cả hai sampler KHỚP): #202 18:39:13–18:40:13Z (n=2) +
  18:46:13–18:47:13Z (n=2) + 18:49:13–18:52:13Z (n=4). Tổng <512k: 8 mẫu
  (main) / 8 (live); <300k: 0 / 0.
- Max avail: 5.801.860 kB @17:46:57Z (#201, main) / 5.798.240 kB @17:46:58Z
  (live).

## §3. Pin — #199 KHÔNG GHIM (biên cực mỏng); #200 GHIM (lần đầu); #198/#201 KHÔNG GHIM; #197 KĐDK

### Tiêu chí pin-cuối (áp dụng nhất quán từ #194/#195/#196/#198)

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

### 3.1 Pin-cuối #199 — KHÔNG GHIM (đề xuất; parent quyết FINAL) — BIÊN CỰC MỎNG

- Nguồn: log T9-244 main + live trên #199 (n=112/112, 11:50:00–13:41:05Z /
  11:49:59–13:41:01Z). T9-245 chạy lại `t9-244-pin199.py` → output
  **byte-identical** với `t9-244-pin199.out` (lưu `t9-245-pin199-rerun.out`).
  **T5-245 đếm độc lập 18/18 MATCH** (9 chỉ số × 2 sampler).
- Số liệu (cả hai sampler KHỚP): CEIL 22/22, maxbal 6.443.824 (100,00% CEIL),
  minavail 272.676 / 275.548, mẫu cuối 13:41:05Z/13:41:01Z bal 6.050.608
  (93,90% CEIL) avail 715.096 / 710.652 load1 1,12, gap-to-CEIL 393.216,
  max-rise 362.936 kB/phút (12:35:04→12:36:04Z), last-pair-rise −393.216
  kB/phút, đuôi mù naive −1/3 s, off33 32/36 s, off40 39/43 s,
  early-life blind ~43 s, tái ghim 65 s, burst cần 10.082,5 / 9.144,6 kB/s.
  UNION n=224, CEIL 44.
- Áp tiêu chí: (C1) mẫu cuối 93,90% + gap 393.216 kB + ĐANG RƠI −393.216
  kB/phút (xả đúng một bước 384 MiB trong 1 phút cuối) → KHÔNG GHIM.
  (C2) tái ghim 65 s so với đuôi off40 39 s (1,7×) / 43 s (1,5×) → tái ghim
  > đuôi ở CẢ HAI sampler → KHÔNG GHIM; **biên 1,5–1,7× — mỏng nhất từ trước
  đến nay** (#196: 4,1–5,9×; #198: 17,4–17,8×; #195: 83,6×; #194: 17,5×).
  (C3) burst cần 1,10× (main) / 0,99× (live) → CHIA RẼ; ở offset 35 s (số đo
  của T2-243) thì 1,26×/1,12× — cả hai > 1,0×. (C4) verdict KHÔNG GHIM đứng ở
  mọi offset 33–38 s trên mọi tiêu chí; chỉ tổ hợp cực đoan (off40 + sampler
  live) mới cho burst 0,99× — và ngay cả ở đó C2 (65 > 43) vẫn đứng.
- Kịch bản tái ghim đòi: đảo chiều TỨC THÌ từ rơi −6.553,6 kB/s sang leo
  +9.200 kB/s (xoay ~15.754 kB/s) ngay tại mẫu cuối VÀ duy trì tốc độ burst
  kỷ lục suốt 39–43 s; chỉ chậm 5 s (tiếp tục rơi) đã đẩy burst cần lên
  1,22–1,36× burst-max. Không có tiền lệ nào trong dữ liệu cho kiểu đảo
  chiều này.
- **Thách thức của T5-245 (ghi nguyên văn để parent cân):** T5 cho rằng quy
  tắc pin-cuối ("tái ghim >> đuôi mù ở CẢ HAI sampler") KHÔNG thỏa rõ ràng
  (65 s so với 39/43 s chỉ là 1,5–1,7×, không phải >> như #196 4,1–5,9× hay
  #198 17,4–17,8×) và burst cần THẤP HƠN burst nhanh nhất từng quan sát trên
  sampler live (9.144,6 < 9.200 kB/s) — "một lần tái ghim trong đuôi mù là
  KHẢ THI về mặt vật lý". T9-245 đã cân: burst 0,99× chỉ xuất hiện ở tổ hợp
  cực đoan (off40 + live, chênh 0,6% — trong nhiễu đo), trong khi C1 (đang
  rơi mạnh) + C2 (65 > 39/43 ở cả hai sampler) + C4 (verdict đứng ở offset
  33–38 s) đều hướng KHÔNG GHIM. **Đề xuất: KHÔNG GHIM, biên CỰC MỎNG —
  ghi rõ, parent quyết FINAL.** Nếu parent thấy biên chưa đủ, phương án
  thay thế là KHÔNG ĐỦ DỮ KIỆN (không có dữ kiện mới nào sẽ đến — #199 đã
  chết, log đầy đủ).

### 3.2 Pin-cuối #200 — GHIM (đề xuất; parent quyết FINAL) — LẦN ĐẦU GHIM

- Nguồn: log T9-244 main + live trên #200 (n=122/122, 13:42:21–15:43:24Z /
  13:42:22–15:43:22Z). Script `t9-245-pin200.py` → `t9-245-pin200.out`.
  **T9 đối chiếu với T5-245 (`t5-245-pin.out` §#200): 18 PASS, 0 FAIL**
  (n/CEIL/maxbal/minavail/gap/maxrise/lastrise/tail-naive/tail-off40 × 2).
- Số liệu (cả hai sampler KHỚP): CEIL 102/102, maxbal 6.443.824 (100,00%
  CEIL), minavail 235.116 / 220.296, mẫu cuối 15:43:24Z/15:43:22Z bal
  6.443.824 (**100,00% CEIL**) avail 385.460 / 361.788 load1 0,16,
  gap-to-CEIL **0**, max-rise 188.072 kB/phút, max-fall −196.608 kB/phút,
  last-pair-rise **0 kB/phút** (balloon PHẲNG ở trần), đuôi mù naive −29/−27 s,
  off33 4/6 s, off40 11/13 s, early-life blind ~44/45 s, tái ghim 0 s,
  burst cần 0,0 kB/s. UNION n=244, CEIL 204.
- Áp tiêu chí: (C1) mẫu cuối ĐÃ Ở CEIL (gap 0, last-pair-rise 0) → hướng
  GHIM; câu hỏi duy nhất là balloon có xả trong đuôi mù hay không.
  Giới hạn xả tại max-fall của chính #200 (−196.608 kB/phút = −3.276,8 kB/s):
  rơi tối đa 36.045 kB (main, 11 s) / 42.598 kB (live, 13 s) → balloon lúc
  chết ≥ **99,44% / 99,34% CEIL**. Kiểm chéo cực đoan (max-fall xuyên boot
  của #199, −1.164.636 kB/phút, trong 13 s): ≥ 96,08% CEIL — vẫn trong dải
  dip của chính run này (min dip 96,85%). 5 mẫu cuối đều CEIL, load1
  0,02–0,16 (máy nhàn), không có dấu hiệu xả nào. Đuôi mù chỉ 4–13 s
  (off33/off40) — mẫu cuối gần như SÁT lúc chết (naive −29 s nghĩa là đồng
  hồ tường nhanh ≥ 29 s tại thời điểm đó, khớp số đo ~35 s của T2).
- **Đề xuất: Pin-cuối #200 = GHIM (parent quyết FINAL).** Đây là pin-cuối
  GHIM đầu tiên (trước đây: #194/#195/#196/#198 đều KHÔNG GHIM).

### 3.3 Pin-cuối #198 — KHÔNG GHIM (đề xuất; parent quyết FINAL)

- T5-245 đếm độc lập **18/18 MATCH** với `t9-244-pin198.out` (T9-244 §3.2):
  n=10/10, CEIL 0/0, maxbal 4.412.436 (68,48% CEIL), minavail 1.828.440 /
  1.837.364, mẫu cuối 27,70% CEIL đang rơi −504 kB/phút, gap 4.659.160 kB,
  max-rise 327.600 kB/phút, đuôi mù off40 48/49 s, tái ghim 853 s =
  17,8×/17,4× đuôi mù, burst cần 10,55×/10,34× burst-max. UNION n=20, CEIL 0.
  **Biên RỘNG** (ngược với #196/#199). Caveat: n=10/10 (boot sống 917 s);
  đuôi mù đầu đời ~335 s (wall-corrected).

### 3.4 Pin #197 — KHÔNG ĐỦ DỮ KIỆN (0 mẫu sampler)

- 0 dòng `boot=dfaf90ba` trong cả 4 log (T9-243 main/live + T9-244 main/live)
  — T5-245 kiểm độc lập, đồng thuận. Không n, không max, không mẫu cuối,
  không đuôi để tính (như T5-244 §3).

### 3.5 Pin-cuối #201 — KHÔNG GHIM (đề xuất; parent quyết FINAL — T5-246 đối chiếu)

- Nguồn: log T9-245 main + live trên #201 (n=15/16, 17:46:57–18:00:59Z /
  17:46:58–18:01:10Z). Script `t9-245-pin201.py` → `t9-245-pin201.out`.
- Số liệu (cả hai sampler KHỚP): CEIL 0/0, maxbal 2.189.180 (33,97% CEIL) /
  2.308.120 (35,82% CEIL), minavail 2.359.012 / 2.329.672, mẫu cuối 18:00:59Z/
  18:01:10Z bal 1.125.316 (17,46% CEIL) avail 2.852.048 / 3.155.148 load1
  9,46/9,47, gap-to-CEIL 5.318.508, max-rise 384.868 kB/phút, đuôi mù naive
  14/3 s, off33 47/36 s, off40 54/43 s, tái ghim 829 s = 15,4×/19,3× đuôi mù,
  burst cần 98.490,9 / 123.686,2 kB/s = 10,71×/13,44× burst-max. UNION n=31,
  CEIL 0, maxbal 2.308.120.
- **Biên RỘNG.** Caveat: đầu đời mù 7.442 s (sinh 15:42:55Z → mẫu đầu
  17:46:57Z) — không ảnh hưởng pin-cuối (chỉ xét cuối đời); chỉ là caveat
  E-247: KHÔNG kết luận #201 có ghìm trong đầu đời hay không.

## §4. E-247 — ĐỀ XUẤT lần ghìm thứ 8 (#199) + thứ 9 (#200); VẪN MỞ

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ
  31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN).
  Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1
  trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần).

### 4.1 Lần ghìm thứ 8 trên #199 — ĐỀ XUẤT CHẤP NHẬN (parent quyết FINAL)

- **1 chuỗi duy nhất 22 mẫu CEIL liên tiếp 13:19:05–13:40:05Z (main) /
  13:19:01–13:40:01Z (live), CẢ HAI sampler** (khe giữa các mẫu CEIL đều đúng
  60 s — không dip trong run; T5-245 đếm độc lập KHỚP: `CEIL runs main/live:
  [('13:19:05Z', '13:40:05Z', 22)]`). UNION 44 mẫu CEIL.
- Load1 trong run: **0,00–0,38, mean 0,10** — máy hoàn toàn nhàn, ĐÚNG mẫu
  lần ghìm #195 (load1 0,00–0,38). Avail 272.676–344.096 kB (RAM cạn, như
  #195: 253.272–384.172 kB). Rồi **XẢ HẲN**: mẫu cuối 93,90% đang rơi
  −393.216 kB/phút.
- Đối chiếu chuẩn: 22 mẫu chỉ kém #187 (23 mẫu) đúng 1 mẫu; gấp đôi số lúc
  freeze của #194 (10 mẫu); là 1 run liên tục duy nhất (không dip như #194:
  31+5). **Đề xuất: lần ghìm E-247 thứ 8 trên #199 — CHẤP NHẬN.**

### 4.2 Lần ghìm thứ 9 trên #200 — ĐỀ XUẤT CHẤP NHẬN (parent quyết FINAL)

- **102 mẫu CEIL/sampler = 3 run 63+26+13** (main: 13:56:22–14:58:23Z,
  15:03:23–15:28:24Z, 15:31:24–15:43:24Z; live lệch ~1 s — T5-245 đếm độc
  lập KHỚP), **dip 4 mẫu (min 96,85%) + dip 2 mẫu (min 98,98%)** — dip NGẮN
  + NÔNG như dip 3 mẫu của #195; load1 0,00–1,64, mean 0,26 (6/108 mẫu
  > 1,0; 0 mẫu > 3,0 — hầu như nhàn); **VẪN GHÌM lúc chết** (mẫu cuối = CEIL,
  không xả). UNION 204 mẫu CEIL.
- Dài hơn #195 (70 mẫu) 46%. Theo chuẩn #195 (dip ngắn + nông không cắt
  chuỗi: "run 65 + dip 3 + run 5" = MỘT lần ghìm), đây là **MỘT lần ghìm dài
  102 mẫu** (không phải 3 lần 63/26/13). **Đề xuất: lần ghìm E-247 thứ 9
  trên #200 — CHẤP NHẬN.**
- Nếu cả hai đề xuất được chấp nhận, chuỗi ghìm quan sát được: #176/#177/
  #178/#180/#187/#194/#195 (7 lần) + **#199 (thứ 8) + #200 (thứ 9)**.

### 4.3 Trên #202 (quan sát trong đợt, chưa phán) — KHÔNG có lần ghìm mới

- Đúng **1 mẫu CEIL** (18:51:13Z main / 18:51:12Z live, n=1) rồi XẢ ngay
  (18:52:13Z còn 77,6% CEIL) — mẫu #192 (chạm rồi xả trong ~1 phút), KHÔNG
  phải ghìm. 14 mẫu bal≥6M (18:36–18:51Z, peak 99,06% trước khi chạm) là
  dao động gần trần như #196. Boot #202 VẪN SỐNG — **T9-246 theo dõi tiếp**
  (nếu run CEIL hình thành sau freeze thì thuộc đợt 246).
- Trên #196: KHÔNG có lần ghìm mới (0 CEIL trong 274 mẫu — T5-245 đếm lại,
  đồng thuận). Trên #198: KHÔNG có lần ghìm mới (0 CEIL, max 68,48%).
- **E-247 VẪN MỞ.** T9 không tự đóng E-247; parent quyết.

## §5. B2 #54 + live-check #62 + birefnet

- **B2 #54: 671 spike** (log đóng băng 9.394 dòng, md5 `41018e62`; spike đầu
  17:46:59Z, cuối 19:26:52Z — watcher chết ở reboot 18:01:13Z, relaunch
  18:04:14Z, khe spike 18:01–18:04Z). Load1 max (watcher) **20,21**.
- Theo giờ: 17:xx **142**, 18:xx **221**, 19:xx **308**.
- Theo top comm (ps đã lọc lúc ghi): chrome **240**, MainThread **122**,
  WebKitWebProces **89**, hatch **69**, ffmpeg **62**, python3 **52**,
  find **24**, privsep-test-fu **6**, ffprobe **3**, MiniBrowser **2**,
  grep **1**, pgrep **1**. `ps still top` = 0.
- Theo boot (từ spike header boot=): **#202 507**, **#201 164**
  (tổng 671 — KHỚP).
- So đợt 243: B2 #52 = 298 spike; đợt 244: #53 = 337; đợt 245: #54 = 671
  (+334 — đợt bận nhất; load1 max 20,21; spike phủ cả 3 giờ).
- **Live-check #62: KHÔNG ĐẠT.** Live avail max toàn đợt 5.798.240 kB
  (#201 @17:46:58Z) = 92,2% GUARD; trên #202 max chỉ 3.863.712 kB @18:04:12Z
  = 61,4% GUARD. **0/100 mẫu ≥ GUARD.** Tổng live = 6.177 + 100 = **6.277**;
  tổng FIRE giữ 2 (0 WOULD-FIRE đợt này — không có `birefnet-trigger.log`).

## §6. ENOSPC — driver T9 (cho T2-245/T2-246)

- `driver-FROZEN.out` (md5 `97d635a7`):
  - open-245 17:47:00Z (#201): enospc **106** (enospc-inotify 106,
    enospc-failed 106).
  - open-245 18:04:14Z (#202, relaunch sau reboot): enospc **0**.
  - mid-245 19:05:00Z / 19:05:20Z / 19:05:41Z (#202): enospc **16** (cả 3 lần).
  - close-245 20:30Z: CHƯA CHẠY (sau khi T9 nộp cờ; driver vẫn chạy).
- Driver DEFERRED **0×** đợt này (gate sạch lúc mở, lúc relaunch và lúc mid;
  lần relaunch 18:04:14Z gate sạch — marker D2 chỉ lên 18:04:41Z, sau probe).
- Đối chiếu: ENOSPC #201/#202 FINAL thuộc T2-245/T2-246 (T2 đếm trực tiếp từ
  journal; số driver chỉ là đầu vào, khác mốc đo — cùng mẫu đợt 244 §5).
  Lưu ý: mở #201 = 106 cao hẳn mở #199 = 14 (đợt 244) — journal #201 tích
  lũy từ 15:42:55Z (gần 2h trước khi đợt mở).
- Headroom inotify (`headroom-log-FROZEN.txt`, md5 `d234032f`): open-245
  17:47:00Z (#201) **0**; open-245 18:04:14Z (#202) **0**; mid-245 19:05:00Z
  **0**, 19:05:20Z **0**, 19:05:40Z **2** (cap 30.000, ceiling 63.737).
  Headroom ~0 là **trạng thái đứng** (đợt 243: 0/0/0/0/1; đợt 244: 0/2/2/211/0).

## §7. DECODE / W1 — mẫu đo trong cửa (miễn trừ theo lệ đứng)

- Cửa DECODE của P3-245 (marker `hidden_files/DECODE-MEASURING`):
  **D1 (smoke run1) 17:58:51–18:01:13Z** (marker lên 17:58:51Z; kết thúc bởi
  reboot 18:01:13Z; marker gỡ trước 18:03:01Z); **D2 (driver run2)
  18:04:41–18:55:45Z** (marker lên 18:04:41Z; gỡ 18:55:45Z qua trap khi
  driver kết thúc; driver log: run2 bắt đầu 18:04:40Z, BOOT_NUM=202).
  Khe marker gỡ 18:01:13–18:04:41Z (reboot + relaunch).
- Từ `t9-245-windows.py` + hai analyze (cả hai sampler KHỚP):
  - Sampler: D1-outer/inner **n=3, gateA 3, ceil 0**, load1 9,46–16,0 (main) /
    9,47–16,13 (live); D2-outer/inner **n=51, gateA 27, ceil 1**,
    load1 0,33–7,36 (cả hai).
  - B2watch: D1 **n=27**, load1 max 16,4, top chrome 22 / find 4 /
    MainThread 1; D2 **n=151**, load1 max 7,36, top chrome 108 / hatch 36 /
    ffmpeg 2.
- Cửa W1 của T4-245: **KHÔNG CÓ cửa nào** (poller T4 restart 3 lần
  17:45:16Z / 18:03:28Z / 18:59:33Z, gate chưa hạ lần nào — "KHONG HA";
  không có file W1-ACTIVE nào; T4 LIMITS xác nhận). Chuỗi W1 0-vi-phạm
  GIỮ 1 (đợt 244: lần đầu có cửa W1 sạch hoàn toàn).
- **Lớp đo đạc đứng (sampler/b2watch append theo cadence) được MIỄN TRỪ
  theo lệ (p)-204..208** — tiền lệ F-243-T9-1 (T9-243 tự báo 76 mẫu + 161
  spike trong cửa DECODE, parent MIỄN TRỪ ở (h)-243). T9-245 ghi nhận số
  mẫu/spike trong cửa như trên, **parent phán miễn trừ** (T9 không tự gán
  F-number cho lớp đo đạc đứng).

## §8. Kỷ luật DECODE/W1 — T9 TỰ BÁO 1 VI PHẠM (parent gán số)

- **Vi phạm luật 7.4 (T9-245 tự báo; parent gán số ở §14.2-245):** 3 script
  phân tích — `t9-245-analyze.py`, `t9-245-live-analyze.py`,
  `t9-245-b2-analyze.py` — được ghi lúc **17:58:58.70Z / 17:58:58.80Z /
  17:58:58.89Z**, trong cửa DECODE D1 (marker lên **17:58:51.59Z** — chỉ
  7 s trước), KHÔNG có gate-check riêng trong cùng lệnh: lệnh kiểm marker
  chạy trước trong cùng exec (và ĐÃ HIỆN marker) nhưng các lệnh sao chép
  chạy vô điều kiện ngay sau đó, không dừng khi thấy marker hiện. Đúng mẫu
  **F-244-T9-1** (pin198.py/.out mtime 11:50:26Z trong cửa — parent gán số
  mới ở §14.2-244). T9 giữ nguyên 3 file làm bằng chứng, KHÔNG viết lại.
- Các file khác của T9-245 viết TRƯỚC khi marker lên — SẠCH: `t9-245-pin201.py`
  17:54:56Z, `t9-245-pin199-rerun.out` 17:55:04Z (kiểm marker VẮNG 17:53:46Z,
  17:54:34Z và ~17:56Z kẹp hai đầu). Sau vi phạm, mọi lần ghi của T9 đều có
  kiểm marker riêng ngay trước đó: `t9-245-pin201.py` + `t9-245-windows.py`
  (~18:59Z, kiểm VẮNG 18:58:27Z); freeze 19:27:54Z (kiểm VẮNG 19:27:43Z).
- Driver T9 KHÔNG vi phạm: 0 lần probe trong cửa (mở 17:47:00Z trước D1;
  relaunch 18:04:14Z trước D2 18:04:41Z; mid 19:05Z sau khi marker gỡ
  18:55:45Z); DEFERRED 0×.
- Bài học (ghi cho T9-246): kiểm marker PHẢI là điều kiện dừng lệnh
  (`[ -e marker ] && exit`), không phải một dòng `ls` rồi chạy tiếp vô điều
  kiện trong cùng exec — kiểm mà không gate thì bằng không kiểm.

## §9. Boot #201 / #202 — reboot giữa đợt + relaunch

- Boot lúc mở đợt 245: **#201**, btime **1796571775 = 15:42:55Z**, boot_id
  **`70780d92-49ec-4411-be1d-831df3d21f8e`** (T9 kiểm trực tiếp lúc 17:40Z;
  T01-245 survey 12/12 KHỚP; reboot #200→#201 lần 20).
- **Reboot #201→#202 lúc 18:01:13Z, GIỮA ĐỢT, không lên kế hoạch, lần thứ
  21** (T01-245 xác nhận #201 + lần 20; số lần 21 + survey #202 thuộc
  T01-246). **#201 sống 8.298 s** (15:42:55Z → 18:01:13Z). Btime boot mới
  **1796580073 = 18:01:13Z**, boot_id **`f6fe816f-46ce-4866-aac0-bc56da76f2fa`**
  (T9 kiểm trực tiếp `btime` + `boot_id` + `uptime -s` lúc 18:03Z và lúc
  freeze 19:27:54Z — KHỚP; P3-245 driver log ghi BOOT_NUM=202).
- Reboot giết cả 4 daemon T9 (sampler pid 24859, live pid 24890, b2watch pid
  24907, driver pid 24935 — xác minh chết cả 4 qua /proc lúc 18:02Z);
  đồng thời service/exec restart (PID 1 + journald start 18:01Z — cùng một
  sự kiện reboot, không phải hai lần). T9 relaunch 18:04:14Z (gate sạch lúc
  đó; marker D2 chỉ lên 18:04:41Z): sampler pid 3837, live pid 3850,
  b2watch pid 3863, driver pid 3907. Khe mẫu: main 191 s (18:00:59Z →
  18:04:10Z), live 182 s (18:01:10Z → 18:04:12Z).
- DECODE marker D1 mồ côi sau reboot (P3 smoke chết 18:01:13Z; marker gỡ
  trước 18:03:01Z — T9 KHÔNG gỡ, chỉ ghi nhận); P3 restart driver run2
  18:04:40Z (marker D2 lên 18:04:41Z, gỡ 18:55:45Z).
- #202 VẪN SỐNG lúc freeze (btime 1796580073; tuổi ~5.201 s ≈ 1h26m41s lúc
  19:27:54Z). **Cell #202 TRẦN lúc T01-245 đo 17:42:01Z** (dpkg.log 2 dòng —
  nhưng đó là #201; #202 mới sinh 18:01:13Z, T56-245/T01-246 khảo sát
  POSTBOOT #202).

## §10. Yên #110 + đối chiếu (ghi nhận, không phán)

- Yên #110 thuộc T4-245 (P3' 69 — T4 poller chưa mở attempt tới lúc freeze;
  T4 LIMITS xác nhận). T9 chỉ ghi: gateA sampler 75/99 main, 76/100 live
  (avail ≥ 1.048.576 kB) — không suy ra verdict yên.
- Đối chiếu chéo: T01-245 §1 (boot #201 survey 12/12: btime 1796571775,
  boot_id `70780d92-…` — KHỚP kiểm trực tiếp của T9); T01-245 §3 (reboot
  #200→#201 lần 20 — KHỚP); T5-245 `t5-245-pin.out` (79 PASS, 0 FAIL —
  T9 đối chiếu pin #199 18/18 qua rerun byte-identical, pin #200 18/18 qua
  script so sánh, pin #196/#198 qua LIMITS T5 §2/§4); T7-245 (CA #76 TÍNH,
  run 8ca661ca TIMEOUT cf 188 s; CA #77 = run 661f01ed CHƯA PHÁN; OUTAGE
  KHÔNG CÓ MỚI); P3-245 driver log (BOOT_NUM=202, btime 1796580073 — KHỚP
  kiểm trực tiếp của T9).

## §11. Bàn giao đợt 244 (theo (m)-244) + nợ đứng

- **B2 #53 = 337 spike** (số T10-244 §4 từ frozen logs đợt 244; T9-245 chạy
  lại `t9-244-b2-analyze.py` → output **byte-identical** với
  `t9-244-b2-analyze.out` — lưu `/tmp/t9-245-b2-rerun.out`).
- **Live-check #61 = KHÔNG ĐẠT.** Live 176 mẫu trong cửa sổ đợt 244
  [11:35:51Z, 14:35:51Z] (frozen 172 + sau-freeze tới hạn cứng 4 — #198 10,
  #199 112, #200 54); max avail 4.018.132 kB = 63,9% GUARD; **0 mẫu ≥ GUARD**.
  Tổng live = 6.001 + 176 = **6.177**; tổng FIRE giữ 2 (0 WOULD-FIRE đợt 244
  — không có `birefnet-trigger.log` trong `round244-t9/autotrigger-live/`).
- **Nguyên nhân timeout T9-244 VẪN CHƯA XÁC ĐỊNH** (không có bằng chứng mới
  trong đợt 245; theo T10-244 §9 daemon T9-244 vẫn sống tới 14:55:23Z sau
  hạn cứng — T9-245 không tìm thêm được nguyên nhân).
- Nợ đứng chuyển T9-246: pin #202 (boot vẫn sống; 1 mẫu CEIL n=1 lúc
  18:51:13Z — theo dõi run CEIL nếu hình thành); ENOSPC #201/#202 FINAL
  (T2-246, từ journal); POSTBOOT #202 (T56-246); survey #202 12/12
  (T01-246); live-check #63 + B2 #55 (T9-246, từ log T9-245 sau freeze);
  driver close-245 20:30Z (driver T9-245 vẫn chạy — số liệu thuộc T9-246).

## §12. Giao phẩm + provenance

- LIMITS này: `docs/PHASE9_ROUND245_T9_LIMITS.md` + `.done` (0 byte) +
  `phase9-round245-t9.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Bằng chứng (`hidden_files/round245-t9/`): `ram-sampler-FROZEN.log`
  (99 dòng, md5 `958ff869`), `ram-sampler.log` (sống, 99 dòng lúc freeze),
  `autotrigger-live/round245-t9/ram-sampler-FROZEN.log` (100 dòng, md5
  `ac9585d4`) / `ram-sampler.log` (sống, 100 dòng lúc freeze),
  `b2-spikes-FROZEN.log` (9.394 dòng, md5 `41018e62`) / `b2-spikes.log`,
  `driver-FROZEN.out` (md5 `97d635a7`) / `driver.out`,
  `headroom-log-FROZEN.txt` (md5 `d234032f`) / `headroom-log.txt`,
  `t9-245-analyze.out` + `t9-245-live-analyze.out` + `t9-245-b2-analyze.out` +
  `t9-245-pin200.out` (1.207 B — xem §3.2) + `t9-245-pin201.out` +
  `t9-245-pin199-rerun.out` (byte-identical với `t9-244-pin199.out`),
  script `t9-245-pin200.py` / `t9-245-pin201.py` / `t9-245-analyze.py` /
  `t9-245-live-analyze.py` / `t9-245-b2-analyze.py` / `t9-245-windows.py` /
  `t9-245-driver.sh` / `probe-once.py` / `sampler-autotrigger.py` /
  `sampler.sh` / `b2watch.sh`. Script đo (sampler/b2watch/autotrigger/
  probe-once) copy byte-for-byte từ đợt 244 (md5 khớp §10 T9-244:
  sampler.sh `3d6306ab…`, b2watch.sh `16516935…`, sampler-autotrigger.py
  `ae337f5c…`, probe-once.py `9972fe02…`).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt khác.**
- Daemon T9-245 VẪN CHẠY sau khi nộp cờ (sampler pid 3837, live pid 3850,
  b2watch pid 3863, driver pid 3907 — bản relaunch sau reboot; driver
  close-245 20:30Z chưa chạy) — **T9-246 kill 4 pid này (hoặc để reboot tới
  giết) TRƯỚC KHI khởi động sampler của mình**, tránh trùng lặp (cùng mẫu
  T9-243 §9). Log sống tiếp tục tăng sau freeze 19:27:54Z — số liệu sau
  freeze KHÔNG thuộc đợt 245 (chỉ đếm mẫu trong cửa sổ đợt).
- Mọi số trong file này đều có nguồn `*.out`/log đóng băng như trích dẫn;
  mục "KHÔNG CÓ DỮ KIỆN" là mục chưa có dữ kiện, không phải số 0. Verdict
  pin/E-247 đều là ĐỀ XUẤT — parent quyết FINAL ở §14.2-245.
