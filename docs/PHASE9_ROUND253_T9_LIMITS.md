# PHASE9_ROUND253_T9_LIMITS.md — T9-253 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 253** (đợt thứ 61 thực chạy theo hướng mới; Editing Core — tiếp 252).
Mở đợt: 20:35:51Z 07/12/2026 (03:35:51 +07 08/12). Hạn cứng: 23:35:51Z 07/12/2026.
**Nộp cờ lúc ~22:34Z (mốc nộp sớm 22:35:51Z; freeze 22:32:31Z; gate CLEAR).**

Nguồn quyết: aggregate-252 bản parent thật: **92.254 B / `e722a369`,
ĐỢT SẠCH #33, (q) parent-252 = 39** (parent đóng 03:31 +07 08/12). r252 =
13/39/39/33 (P3 ĐÃ TRỞ LẠI); 204–252 = 609/2.826/2.658/2.614; 1–252 =
2.194/10.624/7.004/7.004. Chờ push 204–252 = 609 batch / 2.826 entry /
2.658 đường dẫn / 2.614 file mới. Mọi dữ kiện đợt 252 chỉ lấy từ log T9-252
trên đĩa + 13 file LIMITS đợt 252 + brief T9-253 + đối chiếu T2/T5-253.
**CẤM TUYỆT ĐỐI đã tuân thủ: không viết aggregate-252, không viết §14.2-252,
không sửa MEMORY.md / HEARTBEAT.md, không tự xưng parent. KHÔNG push GitHub.
KHÔNG release/tag.**

## §0. Verdict

- **Pin-cuối #213 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL).** Hồ sơ đầy
  đủ 117 mẫu/sampler (17:40:40–19:36:53Z): 0 mẫu CEIL; maxbal 5.748.540
  (89,21% CEIL); mẫu cuối bal 4.502.844/4.458.808 (69,88%/69,20%), gap
  1.940.980/1.985.016 kB (~30% CEIL); tái ghim ở max-rise 296/303 s =
  13,2×/24,7× đuôi off40; burst cần 9,38×/17,58× burst-max. T5-253 cũng
  đề xuất KHÔNG GHIM (PHÁN FINAL — parent quyết ở §14.2-253), số KHỚP
  TỪNG SỐ (xem §3.1/§10).
- **Pin-cuối #214 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL).** Hồ sơ đầy
  đủ 59 main / 56 live (20:40:42–21:38:46Z): 0 mẫu CEIL; maxbal 5.468.512/
  5.206.116 (84,86%/80,79%); mẫu cuối bal 2.890.492/2.772.996 (44,86%/
  43,03%), gap 3.553.332/3.670.828 (~55–57% CEIL); tái ghim ở max-rise
  542/560 s = 18,1×/10,6× đuôi off40; burst cần 12,87×/7,53× burst-max.
  T5-253 cũng đề xuất KHÔNG GHIM (PHÁN FINAL), số KHỚP trừ 1 ghi chú
  quy ước cặp cuối (xem §3.2/§10).
- **E-247: KHÔNG có lần ghìm mới — #213: 0 CEIL; #214: 0 CEIL; #215
  (frozen): 0 CEIL.** Tổng ghìm GIỮ 11. E-247 VẪN MỞ — T9 không tự đóng.
- **RAM-min đợt 252 (cửa sổ đầy đủ) = 563.872 kB main / 725.512 kB live**
  (@18:35:48Z/19:00:41Z, #213) — **GIỐNG HỆT bản frozen**; KHÔNG kỷ lục
  (kỷ lục GIỮ 163.380 kB live). T5-253 đếm độc lập KHỚP TỪNG SỐ.
- **B2 #62 (đợt 252, cửa sổ đầy đủ) = 458 spike** (frozen 426 + 32 sau
  freeze, đều trên #213). **Live-check #70 (đợt 252, cửa sổ đầy đủ) =
  KHÔNG ĐẠT** (117 mẫu; max 6.316.568 kB = 100,4% GUARD, 1/117 ≥ GUARD
  nhưng ĐƠN LẺ — consec tối đa 1; tổng live = 7.263 + 26 = **7.289**).
  T5-253 KHỚP TỪNG SỐ. Birefnet 252 đầy đủ: 0 WOULD-FIRE, tổng FIRE giữ 2.
- **RAM-min đợt 253 (frozen lúc nộp) = 395.152 kB main / 522.256 kB live**
  (@21:16:44Z #214 / @22:17:32Z #215) — KHÔNG kỷ lục (kỷ lục GIỮ
  163.380 kB live). T5-253 (freeze 22:23:50Z) KHỚP TỪNG SỐ.
- **B2 #63 (đợt 253, frozen lúc nộp) = 504 spike** (T5: 492 lúc 22:23:50Z
  — chênh +12 do freeze muộn hơn ~9 phút, xem §5). **Live-check #71
  (đợt 253, frozen lúc nộp) = KHÔNG ĐẠT** (108 mẫu = 56 #214 + 52 #215;
  max 5.363.264 kB = 85,2% GUARD, **0 lần chạm GUARD**; tổng live =
  7.289 + 108 = **7.397**). Birefnet 253 frozen: 0 WOULD-FIRE, tổng FIRE
  giữ 2.
- **ENOSPC close-252 20:30Z = KHÔNG ĐO ĐƯỢC — DRIVER ĐÃ CHẾT** (chết theo
  reboot #213→#214 lúc 19:36:25Z; journal volatile — chỉ giữ boot hiện
  tại). **T2-253 đã phán ENOSPC #213 = UNDETERMINED — FINAL** (chuỗi
  115 → 116; tập 60 → 61; liên tiếp 50 → 51; xem §6).
  **open-253 20:43:22Z (#214) = 33** (headroom 0); **relaunch-253
  21:40:42Z (#215) = 0** (headroom 30.000); **mid-253 22:10:04Z (#215) =
  23** (headroom 0); close-253 23:30Z thuộc T9-254. **ENOSPC #214 FINAL
  → T2-254** (số lúc #214 chết không đo được — cùng mẫu journal mất).
- **Cell đóng băng 11:16:23Z KHÔNG tái diễn trên #213 VÀ #214:**
  sampler #213 viết tới ~7 s trước khi chết (wall-corrected); sampler
  #214 viết tới ~30 s trước khi chết (off40) — không khe 901 s.
- **Reboot #34 GIỮA đợt 253: #214 chết 21:38:36Z, #215 sinh 21:38:36Z.**
  Runtime restart làm gián đoạn sleep chờ freeze (~21:39:37Z); T9-253
  hồi sinh 4 daemon trên #215 lúc 21:40:31/32Z (sampler pid 3809,
  b2watch pid 3810, autotrigger-live pid 3811, driver-relaunch pid 3812).
  Khe mù #2: sampler 105 s, live 129 s.
- **(m) #214 = 1 — PHÁN (T2-253, chưa FINAL); (m) FINAL #213 = 0**
  (parent-252 (d), T2-253 kiểm muse.db KHỚP 0 dòng). n (m) 109/126 đề
  xuất; FINAL #214 → T2-254.
- **W1 đợt 253: 0 cửa** (poller T4-253 đóng 22:30Z với 0 attempt; 0
  ACQUIRED; T4-253 chưa nộp LIMITS lúc T9 nộp — parent/T10 xác nhận
  chuỗi W1). **DECODE 253:** S1 [20:48:06Z, 20:51:11Z], D1 [20:51:27Z,
  21:20:21Z]; T9: 0 lần ghi phi-append trong S1/D1/G1 (T2 quét độc lập
  cũng 0 file T9).
- **Sampler/driver T9-253 VẪN SỐNG sau khi nộp cờ** (pid 3809/3810/3811/
  3812 trên #215 lúc nộp 22:33Z) — thuộc T9-254 tiếp quản (close-253
  23:30Z, pin #215, B2 #63/live #71/RAM-min 253 đầy đủ).
- **Sự cố khởi động daemon (bài học, xem §1):** lần chạy đầu 20:40:42Z
  chỉ sampler sống — `cd ... && nohup ... &` background cả chuỗi &&
  nên các nohup sau chạy với cwd=/home/hatch, `./script` không tìm thấy.
  Chạy lại bằng setsid + cwd tuyệt đối — cả 4 daemon sống.

## §1. Sampler — 252 (đầy đủ): 117 main / 117 live; 253 (frozen): 111 main / 108 live

- **252 đầy đủ (log T9-252, không phải FROZEN): 117 main / 117 live**
  (17:40:40Z–19:36:53Z / 17:40:41Z–19:36:42Z). Toàn bộ trên #213
  (8cdb2242). Max gap 61 s main / 61 s live — KHÔNG khe giữa đợt (chỉ
  khe mù đầu đợt 6m13s, 17:34:27–17:40:40Z).
- **253 frozen (log T9-253, FREEZE.txt 22:32:31Z): 111 main / 108 live**
  (20:40:42Z–22:31:34Z / 20:43:22Z–22:31:32Z). Hai boot: #214 (25a8b073)
  59 main / 56 live; #215 (7a958744) 52 main / 52 live.
  - Khe mù đầu đợt 253: sampler 4m51s (20:35:51→20:40:42Z); b2watch
    ~6m53s; live/driver ~7m31s.
  - Khe reboot #34: main 105 s (21:38:46Z → 21:40:31Z), live 129 s
    (21:38:23Z → 21:40:32Z). Ngoài ra max gap 61 s — KHÔNG khe khác.
- **253 daemon:** hồi sinh lần 1 trên #214: sampler pid **109677**
  (20:40:42Z), b2watch pid **120102** (~20:42:44Z), autotrigger-live pid
  **121549** (20:43:22Z, --dry-run), driver pid **121555** (20:43:22Z,
  t9-253-driver.sh). CHẾT theo reboot #34 (21:38:36Z). Hồi sinh lần 2
  trên #215: sampler pid **3809** (21:40:31Z), b2watch pid **3810**
  (21:40:31Z), autotrigger-live pid **3811** (21:40:32Z),
  driver-relaunch pid **3812** (21:40:32Z, t9-253-driver-relaunch.sh).
  Kiểm /proc lúc nộp (22:33:26Z): 4 daemon pid 3809/3810/3811/3812 ĐỀU
  SỐNG; boot vẫn #215 (7a958744); cadence 60 s giữ.
- **Sự cố khởi động (chi tiết):** lệnh chạy đầu dùng `cd $DIR &&
  nohup ./sampler.sh ... & echo ...; sleep 1; nohup ./b2watch.sh ... &`
  — dấu `&` sau chuỗi `&&` background TOÀN BỘ chuỗi (kể cả `cd`), nên
  `cd` chỉ chạy trong subshell nền; shell chính vẫn ở /home/hatch và
  `./b2watch.sh`, `sampler-autotrigger.py`, `./t9-253-driver.sh` đều
  "No such file or directory" (bằng chứng: 3 file nohup.out lạc trong
  /home/hatch, đã xóa). Chỉ sampler sống (pid 109677 — con của subshell
  nền, đúng cwd). Chạy lại: mỗi daemon `setsid nohup <script> ... &`
  từ cwd đúng (tách `cd` bằng `;`, đường dẫn tuyệt đối) — b2watch
  20:42:44Z, live + driver 20:43:22Z. **Bài học đứng: KHÔNG bao giờ dùng
  `cd ... && nohup ... &` — `cd` phải tách bằng `;` (foreground) hoặc
  dùng đường dẫn tuyệt đối cho script + redirect.**

## §2. RAM-min — 252 đầy đủ + 253 frozen lúc nộp

- **RAM-min đợt 252 (cửa sổ đầy đủ [17:35:51Z, 20:35:51Z]) = 563.872 kB
  main / 725.512 kB live** — KHÔNG kỷ lục (kỷ lục GIỮ 163.380 kB live,
  đợt 248; cao hơn 400.492 kB main / 562.132 kB live).
  - Main: 563.872 @18:35:48Z (#213, bal 4.425.584, load1 4,75, swapfree
    677.512). Live: 725.512 @19:00:41Z (#213, bal 4.316.520, load1 3,15).
  - GIỐNG HỆT bản frozen (563.872/725.512, cùng timestamp): 26 mẫu sau
    freeze (19:11:36–19:36:53Z) không mẫu nào thấp hơn.
  - Toàn đợt 252 (117 mẫu/sampler): mean avail 2.306.614 main /
    2.371.793 live; gateA (≥1M) 105/117 main, 104/117 live; <512k: 0;
    bal≥6M: 0; CEIL: 0; bal==0: 2 main / 3 live (17:55–17:59Z, tải cao,
    load1 tới 14,25 — host thu hồi balloon).
  - Max avail: main 6.184.772 @18:05:46Z (98,3% GUARD); live 6.316.568
    @18:05:41Z (100,4% GUARD — mẫu duy nhất ≥ GUARD, xem §5).
- **RAM-min đợt 253 (frozen lúc nộp 22:32:31Z) = 395.152 kB main /
  522.256 kB live** — KHÔNG kỷ lục (kỷ lục GIỮ 163.380 kB live; cao hơn
  231.772 kB main / 358.876 kB live).
  - Main: 395.152 @21:16:44Z (#214, bal 5.053.828, load1 0,99, swapfree
    538.924). Live: 522.256 @22:17:32Z (#215, bal 5.476.280, load1 1,54).
  - Theo boot — main: #214 min 395.152 @21:16:44Z / #215 min 524.512
    @22:19:34Z (bal 5.441.340, load1 1,38). Live: #214 min 544.724
    @21:17:22Z (bal 4.464.004, load1 1,28) / #215 min 522.256 @22:17:32Z.
  - Toàn đợt 253 tới freeze (111 main / 108 live): mean avail
    1.710.895 main / 1.756.566 live; gateA 76/111 main, 77/108 live;
    <512k: 1 main (đúng mẫu min #214) / 0 live; <300k: 0; bal≥6M: 0;
    CEIL: 0; bal==0: 0.
  - Max avail: main 5.171.348 @20:50:42Z (#214, 82,1% GUARD); live
    5.363.264 @20:50:22Z (#214, 85,2% GUARD).
  - KHỚP T5-253 (freeze 22:23:50Z) TỪNG SỐ: main 395.152 @21:16:44Z,
    live 522.256 @22:17:32Z, #215 main min 524.512 @22:19:34Z, #214 live
    min 544.724 @21:17:22Z (xem §10).

## §3. Pin — #213 KHÔNG GHIM (đề xuất); #214 KHÔNG GHIM (đề xuất); #215 chỉ quan sát

### Tiêu chí pin-cuối (áp dụng nhất quán từ #194/#195/#196/#198/#199/#202)

- (C1) Mẫu cuối: dưới CEIL với gap đáng kể VÀ đang rơi/đứng (không leo về
  CEIL) → hướng KHÔNG GHIM; ở CEIL (gap 0) → hướng GHIM.
- (C2) Tái ghim tại max-rise so với đuôi mù off40: tái ghim > đuôi ở CẢ
  HAI sampler → KHÔNG GHIM theo tiêu chí này; hệ số là biên.
- (C3) Burst cần so với burst-max #173 (9.200 kB/s): > 1,0× ở CẢ HAI
  sampler → ủng hộ KHÔNG GHIM.
- (C4) Độ nhạy khung đồng hồ: verdict phải đứng trong toàn bộ khoảng offset
  tường-nhanh hợp lý (33–40 s); verdict nào đảo chiều trong khoảng đó là
  mong manh.

### 3.1 Pin-cuối #213 — KHÔNG GHIM — ĐỀ XUẤT

- Nguồn: log T9-252 main + live trên #213 (n=117/117, 17:40:40–19:36:53Z
  / 17:40:41–19:36:42Z) — ĐẦY ĐỦ từ lúc sampler mở tới sát lúc chết (chỉ
  mù 6m13s đầu đời + đuôi ~−28/−17 s naive / 12–23 s off40). Script
  `t9-253-pin213.py` → `t9-253-pin213.out` (xem §10). Đếm lại độc lập
  bằng awk (phương pháp thứ hai, từ log gốc): n=117/117, CEIL 0/0,
  maxbal 5.748.540/5.748.540, minavail 563.872/725.512 — KHỚP TỪNG SỐ.
  T5-253 đếm độc lập — KHỚP TỪNG SỐ (xem §10).
- Số liệu (cả hai sampler KHỚP từng số balloon):

| | T9-252 main | T9-252 live |
|---|---|---|
| n / khoảng | 117, 17:40:40–19:36:53Z | 117, 17:40:41–19:36:42Z |
| CEIL-samples | 0 | 0 |
| maxbal | 5.748.540 (**89,21%**) | 5.748.540 (**89,21%**) |
| minavail | 563.872 @18:35:48Z | 725.512 @19:00:41Z |
| first | 17:40:40Z bal 5.748.540 avail 957.488 load1 2,78 | 17:40:41Z bal 5.748.540 avail 951.928 load1 2,78 |
| last | **19:36:53Z bal 4.502.844 (69,88%) avail 1.520.844 load1 1,16 gap 1.940.980** | **19:36:42Z bal 4.458.808 (69,20%) avail 1.613.736 load1 1,00 gap 1.985.016** |
| max-rise | 393.216 kB/phút (18:07:46→18:08:46Z) | 393.216 kB/phút (18:07:41→18:08:41Z) |
| max-fall | −1.507.328 kB/phút (17:53:44→17:54:44Z) | −1.507.328 kB/phút (19:20:42→19:21:42Z) |
| last-pair-rise | **+185.284 kB/phút (ĐANG LEO)** | **+182.864 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **−28 / 5 / 12 s** | **−17 / 16 / 23 s** |
| tái ghim (max-rise) | **296 s = 24,7× đuôi off40** | **303 s = 13,2× đuôi off40** |
| tái ghim (last-pair-rise) | 629 s | 651 s |
| burst cần / burst-max #173 | **161.748,3 kB/s = 17,58×** | **86.305,0 kB/s = 9,38×** |
| bal≥6M | 0 | 0 |
| CEIL runs | [] | [] |

- UNION n=234, CEIL-samples=0, maxbal=5.748.540, minavail=563.872.
- Đầu đời mù ~340 s (sinh 17:34:27Z → mẫu đầu 17:40:40Z; wall-corrected)
  — không ảnh hưởng pin-cuối (chỉ xét cuối đời, tiền lệ #208).
- Đuôi mù naive ÂM (−28/−17 s: mẫu cuối timestamp SAU btime chết
  19:36:25Z — đồng hồ tường chạy nhanh, xem §7).
- Áp tiêu chí: (C1) mẫu cuối dưới CEIL với gap RẤT LỚN (1.940.980/
  1.985.016 kB = 30,11%/30,81% CEIL) — NHƯNG đang LEO (+183–185k
  kB/phút), không thỏa trọn nhánh KHÔNG GHIM của C1. (C2) tái ghim ở
  max-rise: **296/303 s ≫ đuôi off40 12/23 s (13,2–24,7×)** — mạnh hơn
  cả #211 (5,3–5,8×). (C3) burst cần **9,38×/17,58×** burst-max — cần
  burst nhanh hơn gần một bậc so với bất kỳ burst nào từng quan sát ở CẢ
  HAI sampler. (C4) verdict KHÔNG GHIM đứng ở mọi offset 33–40 s (đuôi
  off33 5/16 s → tái ghim 296/303 s = 18–59×).
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.** Caveat trình đủ: mẫu
  cuối đang leo — nhưng ngay cả ở tốc độ leo bền vững nhất quan sát được
  trên chính boot này (393.216 kB/phút) cũng cần ~5 phút mới tái ghim,
  gấp 13–25 lần đuôi mù; ở tốc độ leo cặp cuối (+185k/phút) cần >10 phút.

### 3.2 Pin-cuối #214 — KHÔNG GHIM — ĐỀ XUẤT

- Nguồn: log T9-253 main + live trên #214 (n=59/56, 20:40:42–21:38:46Z
  / 20:43:22–21:38:23Z) — ĐẦY ĐỦ từ lúc sampler mở tới sát lúc chết (chỉ
  mù 64m17s đầu đời — boot sinh trước khi đợt mở — + đuôi ~−10/+13 s
  naive / 30–53 s off40). Script `t9-253-pin214.py` →
  `t9-253-pin214.out` (xem §10). Đếm lại độc lập bằng awk: n=59/56,
  CEIL 0/0, maxbal 5.468.512/5.206.116, minavail 395.152/544.724 —
  KHỚP TỪNG SỐ. T5-253 đếm độc lập — KHỚP trừ 1 ghi chú quy ước cặp
  cuối (xem cuối §3.2).
- Số liệu (cả hai sampler KHỚP từng số balloon):

| | T9-253 main | T9-253 live |
|---|---|---|
| n / khoảng | 59, 20:40:42–21:38:46Z | 56, 20:43:22–21:38:23Z |
| CEIL-samples | 0 | 0 |
| maxbal | 5.468.512 (**84,86%**) | 5.206.116 (**80,79%**) |
| minavail | 395.152 @21:16:44Z | 544.724 @21:17:22Z |
| first | 20:40:42Z bal 5.468.512 avail 927.888 load1 2,20 | 20:43:22Z bal 3.653.932 avail 1.652.812 load1 3,78 |
| last | **21:38:46Z bal 2.890.492 (44,86%) avail 2.835.056 load1 3,37 gap 3.553.332** | **21:38:23Z bal 2.772.996 (43,03%) avail 3.386.212 load1 3,50 gap 3.670.828** |
| max-rise | 393.216 kB/phút (20:49:42→20:50:42Z) | 393.216 kB/phút (20:49:22→20:50:22Z) |
| max-fall | −2.228.224 kB/phút (20:47:42→20:48:42Z) | −1.916.080 kB/phút (20:47:22→20:48:22Z) |
| last-pair-rise | **+373.416 kB/phút (ĐANG LEO)** | **+374.660 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **−10 / 23 / 30 s** | **+13 / 46 / 53 s** |
| tái ghim (max-rise) | **542 s = 18,1× đuôi off40** | **560 s = 10,6× đuôi off40** |
| tái ghim (last-pair-rise) | 571 s | 588 s |
| burst cần / burst-max #173 | **118.444,4 kB/s = 12,87×** | **69.260,9 kB/s = 7,53×** |
| bal≥6M | 0 | 0 |
| CEIL runs | [] | [] |

- UNION n=115, CEIL-samples=0, maxbal=5.468.512, minavail=395.152.
- Đầu đời mù ~3.824 s (sinh 19:36:25Z → mẫu đầu 20:40:42Z;
  wall-corrected) — không ảnh hưởng pin-cuối (chỉ xét cuối đời).
- Diễn biến cuối đời: balloon XẢ SÂU từ ~5,4M (20:40:42Z) xuống đáy
  ~1,4M (21:34:45Z, 21,80% CEIL) rồi LEO LẠI dốc (+373–375k/phút)
  lên ~2,9M lúc chết — vẫn cách trần 3,55–3,67M kB (~55–57% CEIL).
- Áp tiêu chí: (C1) mẫu cuối dưới CEIL với gap RẤT LỚN (55,14%/56,97%
  CEIL) — NHƯNG đang LEO dốc, không thỏa trọn nhánh KHÔNG GHIM của C1.
  (C2) tái ghim ở max-rise: **542/560 s ≫ đuôi off40 30/53 s
  (10,6–18,1×)**. (C3) burst cần **7,53×/12,87×** burst-max. (C4)
  verdict KHÔNG GHIM đứng ở mọi offset 33–40 s.
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.** Caveat trình đủ: mẫu
  cuối đang leo dốc (+373–375k/phút, gần bằng max-rise) — nhưng ngay cả
  ở tốc độ đó cũng cần ~9–10 phút mới tái ghim, gấp 10–18 lần đuôi mù.
- **Ghi chú đối chiếu T5-253 (§2b):** T5 ghi cặp cuối main "+379.640"
  và tái ghim theo cặp cuối "562 s" — đó là DELTA THÔ 61 s (2.890.492 −
  2.510.852 = 379.640 kB trong 61 s, 21:37:45→21:38:46Z), chưa chia cho
  dt. Tốc độ chuẩn hóa theo dt: **373.416 kB/phút, tái ghim 571 s**
  (script T9). Live: dt đúng 60 s nên hai bên KHỚP (+374.660, 588 s).
  Chênh 1,6% ở cặp cuối main, KHÔNG đổi verdict (cả 562 s và 571 s đều
  ≫ đuôi 30 s). T5-253 đã xác nhận các số còn lại KHỚP TỪNG SỐ.

### 3.3 Pin #215 — CHỈ QUAN SÁT (boot còn sống lúc nộp)

- Tới freeze 22:32:31Z: main n=52 / live n=52, 0 mẫu CEIL, maxbal
  5.736.148 (89,02% CEIL, @22:31:32/34Z); mẫu cuối main 22:31:34Z bal
  5.736.148 (89,02%) avail 954.548 load1 1,17 gap 707.676 (10,98%);
  mẫu cuối live 22:31:32Z bal 5.736.148 avail 988.636 load1 1,17.
  Balloon đang leo dốc cuối đợt (từ 5.080.576 @22:23:32Z theo T5 lên
  5.736.148 @22:31:32Z). **Pin #215 FINAL → T9-254** (khi #215 chết).
- Đối chiếu: T5-253 (freeze 22:23:50Z): n=44/sampler, 0 CEIL, maxbal
  5.476.280 (84,98%), mẫu cuối bal 5.080.576 (78,84%), gap 1.363.248
  (21,16%) — KHỚP hướng (chênh do freeze muộn hơn ~9 phút, balloon leo
  thêm ~656k kB).

## §4. E-247 — KHÔNG có lần ghìm mới; VẪN MỞ

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze; #195 = 33 lúc
  freeze. Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc); #196 (0 CEIL,
  max 99,38%); #212 run n=4 (dưới ngưỡng ≥10 — parent (f)-252 KHÔNG GHIM).

### 4.1 Trên #213 — KHÔNG có lần ghìm mới

- 0 mẫu CEIL trong 117 mẫu/sampler; max 89,21% CEIL — chưa chạm trần lần
  nào. Không lần ghìm mới trên #213.

### 4.2 Trên #214 — KHÔNG có lần ghìm mới

- 0 mẫu CEIL trong 59/56 mẫu; max 84,86%/80,79% CEIL — chưa chạm trần
  lần nào. Không lần ghìm mới trên #214.

### 4.3 Trên #215 (frozen) — KHÔNG có lần ghìm mới

- 0 mẫu CEIL trong 52/52 mẫu tới freeze; max 89,02% CEIL — chưa chạm
  trần lần nào.
- **Tổng lần ghìm GIỮ 11** (chờ parent chấp nhận #11 trên #209 ở
  (f)-250). E-247 VẪN MỞ cho tới khi parent quyết — T9 không tự đóng.
  T5-253 đồng thuận: "KHÔNG CÓ LẦN GHÌM MỚI — tổng GHÌM GIỮ 11".

## §5. B2 #62 (đợt 252, hoàn chỉnh) + B2 #63 (đợt 253, frozen) + live-check #70/#71 + birefnet

- **B2 #62 (đợt 252, cửa sổ đầy đủ [17:35:51Z, 20:35:51Z]): 458 spike**
  (frozen 426 + 32 sau freeze; log T9-252 `b2-spikes.log` đầy đủ; spike
  đầu 17:40:49Z, cuối 19:34:20Z — không spike nào sau 19:34:20Z: tải <
  3,0 suốt ~2 phút cuối tới chết #213; b2watch chết theo reboot).
- Theo giờ (#62): 17:xx **166**, 18:xx **228**, 19:xx **64**.
- Theo top comm (#62): chrome **192**, MainThread **81**, hatch **69**,
  python3 **41**, find **35**, ffmpeg **18**, WebKitWebProces **11**,
  privsep-test-fu **6**, ffprobe **1**, esbuild **1**, grep **1**,
  dpkg-query **1**, npm **1**. `ps still top` = 0.
- Theo boot (#62): **#213 458** (tổng 458 — KHỚP).
- Trong cửa W1 đợt 252 (b2watch): W1a (attempt1) **19 spike, load1max
  4,78**, top WebKitWebProces 11 / hatch 8 — KHỚP max 4,78 của T4-252
  (F-252-T4-1, attempt1 VI PHẠM LỚP B); W1b **0**; W1c (LUOT HOP LE) **0**.
- Caveat: (i) đầu đợt mù 4m49s (17:35:51–17:40:40Z, b2watch chưa chạy);
  (ii) b2watch chết theo reboot 19:36:25Z — cửa sổ đợt 252 sau 19:36:25Z
  (tới 20:35:51Z) thuộc boot #214, KHÔNG có b2watch (T9-252 đã chết;
  T9-253 mở 20:40:42Z) — 458 là số spike QUAN SÁT ĐƯỢC trên #213.
- **B2 #63 (đợt 253, frozen lúc nộp 22:32:31Z) = 504 spike** (log T9-253
  `b2-spikes-FROZEN.log`; spike đầu 20:42:48Z, cuối 22:24:49Z; load1 max
  watcher 12,04).
- Theo giờ (#63): 20:xx **93**, 21:xx **345**, 22:xx **66**.
- Theo top comm (#63): chrome **273**, python3 **62**, MainThread **56**,
  hatch **29**, ffmpeg **26**, apt-get **23**, find **18**,
  WebKitWebProces **9**, dpkg **3**, grep **3**, ffprobe **2**.
  `ps still top` = 0.
- Theo boot (#63): **#214 289**, **#215 215** (tổng 504 — KHỚP).
- Dòng apt: **67 dòng, TẤT CẢ trên #215** (apt-get 49, dpkg 10,
  dpkg-preconfigu 5, dpkg-deb 2, dpkg-query 1; 21:40:58–21:45:09Z — cửa
  sổ replay #215 đang cài); **0 dòng apt trên #214** (replay #214 đã
  xong trước khi daemon khởi động 20:40:42Z). T5-253 đếm 61 dòng (chỉ
  3 comm apt-get/dpkg/dpkg-deb, không tính dpkg-preconfigu 5 +
  dpkg-query 1) — cùng tập, khác cách gộp comm; 0 dòng apt sau freeze
  của T5 (22:23:50Z).
- Trong cửa DECODE đợt 253 (b2watch): S1 **24 spike, load1max 9,01**,
  top chrome 24; D1 **72 spike, load1max 6,09**, top chrome 55 / hatch
  17. W1 đợt 253: **0 cửa** (T4-253 poller 0 attempt — xem §0).
- Chênh lệch với T5-253 (492 lúc 22:23:50Z): **+12 spike** — tất cả
  22:xx trên #215 (chrome +2, hatch +5, ffmpeg +5), trong ~9 phút giữa
  hai lần freeze. Chênh lệch do thời điểm freeze, KHÔNG phải mâu thuẫn
  phương pháp (tiền lệ B2 #62: 445 vs 426).
- Caveat: (i) đầu đợt mù (sampler 4m51s; b2watch ~6m53s); (ii) khe reboot
  #34 (105 s — spike trong khe (nếu có) không quan sát được); (iii) 504
  là số spike QUAN SÁT ĐƯỢC tới freeze; cửa sổ đợt 253 còn chạy tới
  23:35:51Z nên B2 #63 đầy đủ thuộc T9-254.
- **Live-check #70 (đợt 252, cửa sổ đầy đủ): KHÔNG ĐẠT.** Live 117 mẫu
  trong cửa sổ đợt 252 (frozen 91 + sau freeze 26, 17:40:41–19:36:42Z);
  max avail 6.316.568 kB (#213 @18:05:41Z) = 100,4% GUARD. **1/117 mẫu ≥
  GUARD, nhưng ĐƠN LẺ** (consec tối đa 1 — kiểm bằng awk trên log đầy đủ;
  mẫu trước 18:04:41Z 5.058.652, mẫu sau 18:06:41Z 6.003.424 — đều dưới
  GUARD) nên **KHÔNG đủ 2 liên tiếp để WOULD-FIRE**. Max avail sau freeze
  chỉ 2.770.756 @19:28:42Z. Tổng live = 7.263 + 26 = **7.289**.
  Caveat: live 17:35:51–17:40:40Z không quan sát được (khe mù đầu đợt
  4m49s) — 117 là số mẫu QUAN SÁT ĐƯỢC.
- **Live-check #71 (đợt 253, frozen lúc nộp): KHÔNG ĐẠT.** Live 108 mẫu
  tới freeze (20:43:22–22:31:32Z; #214: 56, #215: 52); max avail
  5.363.264 kB (#214 @20:50:22Z) = 85,2% GUARD. **0/108 mẫu ≥ GUARD**
  (consec tối đa 0 — kiểm bằng awk) nên **KHÔNG đủ 2 liên tiếp**.
  Max avail #215 chỉ 2.536.540 kB @21:43:32Z (replay #215 đang chạy,
  balloon cao, avail thấp). Tổng live = 7.289 + 108 = **7.397**.
  Chênh lệch với T5-253 (100 mẫu, tổng 7.389 lúc 22:23:50Z): **+8 mẫu**
  trong ~9 phút giữa hai lần freeze — chênh do thời điểm freeze.
  Caveat: live 20:35:51–20:43:22Z không quan sát được (khe mù đầu đợt
  ~7m31s) + khe reboot 129 s — 108 là số mẫu QUAN SÁT ĐƯỢC tới freeze;
  cửa sổ đợt 253 còn chạy nên live #71 đầy đủ thuộc T9-254.
- **Birefnet (đợt 252, đầy đủ): 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round252-t9/`; 117/117
  mẫu live đợt 252: 116× `consec=0`, 1× `consec=1` — kiểm trực tiếp).
- **Birefnet (đợt 253, frozen lúc nộp): 0 WOULD-FIRE, tổng FIRE giữ 2**
  (không có `birefnet-trigger.log` trong `autotrigger-live/round253-t9/`;
  108/108 mẫu live đợt 253 tới freeze đều `trigger=watch consec=0` —
  kiểm trực tiếp).

## §6. ENOSPC — driver T9 (cho T2-253/T2-254)

- `driver.out` (T9-252, live — daemon chết theo reboot #33 19:36:25Z):
  open-252 17:40:41Z (#213): enospc **4**; mid-252 19:10:09Z (#213):
  enospc **81** (bắn ĐÚNG 1 lần — done-flag; headroom **0**);
  **close-252 20:30Z: KHÔNG BẮN — driver đã chết 19:36:25Z, trước mốc
  close 54 phút.** Không có dòng "driver done" trong driver.out.
- **ENOSPC close-252 20:30Z = KHÔNG ĐO ĐƯỢC.** (i) Driver T9-252 chết
  theo reboot — không còn process nào bắn probe lúc 20:30Z. (ii) Journal
  volatile: `/var/log/journal/` chỉ có 1 file `system.journal` của boot
  #214 (8 MB, tạo 19:36Z); `journalctl --list-boots` chỉ liệt kê #214;
  `journalctl -b -1` = "No journal boot entry found from the specified
  boot offset (-1)" — nhật ký boot #213 ĐÃ MẤT. (iii) Grep toàn bộ
  `hidden_files/round252-t9/` + `repo-1/benchmarks/`: không file nào khác
  ghi "No space left on device" (chỉ driver script + DRAFT nhắc tới).
  Cửa sổ [19:10:09Z, chết 19:36:25Z) không đo được; số close-252 tại
  20:30Z không có nghĩa vì boot #213 đã chết.
- **T2-253 ĐÃ PHÁN: ENOSPC #213 = UNDETERMINED — FINAL** (chuỗi 115 →
  116; tập 60 → 61; liên tiếp 50 → 51) — từ open-252 = 4 + mid-252 = 81
  (chỉ 2 điểm đo; số đếm tăng theo tuổi journal, mâu thuẫn/không ổn
  định; điểm thứ 3 không đo được vì journal chết theo boot; cùng mẫu
  đứng #208/#211/#212). T2-253 xác minh độc lập journal đã mất — KHỚP
  T9-253.
- `headroom-log.txt` (T9-252): open-252 headroom **0**; mid-252 headroom
  **0** (cap 30.000, ceiling 63.737).
- **ENOSPC đợt 253 (driver T9-253): open-253 20:43:22Z (#214) = 33**
  (enospc-inotify 33, enospc-failed 33; headroom **0**, ceiling 63.737);
  **relaunch-253 21:40:42Z (#215) = 0** (enospc-inotify 0, headroom
  **30.000** — boot mới, chưa có ENOSPC); **mid-253 22:10:04Z (#215) =
  23** (enospc-inotify 23, enospc-failed 23; bắn ĐÚNG 1 lần — done-flag;
  headroom **0**); close-253 23:30Z thuộc T9-254 (sau mốc nộp sớm —
  driver T9-253 vẫn chạy sau khi nộp cờ, như mẫu 252).
- **ENOSPC #214 FINAL → T2-254:** số lúc #214 chết (21:38:36Z) không đo
  được — driver T9-253 (lần 1) chết theo reboot #34, journal #214 đã
  mất (chỉ còn #215; cùng mẫu close-252). T2-254 phán từ open-253 = 33
  (+ relaunch-253 = 0 thuộc boot #215, KHÔNG cộng vào #214).
- Ghi chú: open-253 = 33 trong khi boot #214 mới ~67 phút tuổi; mid-253
  = 23 sau 31 phút tuổi boot #215 — vite chạm trần inotify gần như ngay
  sau reboot (cùng mẫu open-251/open-252 headroom 0).

## §7. Cell đóng băng — KHÔNG tái diễn trên #213 và #214; theo dõi tiếp trên #215

- Mẫu đóng băng đợt 250: cell đóng băng ~11:16:23Z trên #209 (sampler
  dừng viết 901 s trước khi boot chết).
- Trên #213 (đợt 252): sampler main mẫu cuối **19:36:53Z**, live mẫu
  cuối **19:36:42Z** — timestamp SAU btime chết 19:36:25Z (đồng hồ tường
  chạy nhanh ≥28 s main / ≥17 s live lúc reboot; khung off40 → mẫu cuối
  ~7 s / ~18 s trước khi chết). Driver chạy mid-252 19:10:09Z. B2watch
  spike cuối 19:34:20Z; sau đó tải < 3,0 nên không sinh spike — liveness
  của watcher sau 19:34:20Z không chứng minh được từ chính log spike,
  nhưng sampler + driver chứng minh cell còn sống tới ~19:36:18Z.
  **KHÔNG tái diễn** — sampler + driver viết tới sát reboot.
- Trên #214 (đợt 253): sampler main mẫu cuối **21:38:46Z**, live mẫu
  cuối **21:38:23Z** — btime chết 21:38:36Z; khung off40 → mẫu cuối
  ~30 s / ~53 s trước khi chết. Driver (lần 1) sống tới reboot; relaunch
  probe 21:40:42Z trên #215. B2watch spike cuối trên #214 21:38:0xZ
  (trong log — xem §5; tải < 3,0 cuối đời #214 nên spike thưa).
  **KHÔNG tái diễn** — sampler viết tới sát reboot.
- Trên #215 (đợt 253): sampler T9-253 chạy từ 21:40:31Z tới freeze
  22:32:31Z KHÔNG khe (n=52, max gap 61 s); boot vẫn #215 lúc nộp
  22:33Z — chưa có reboot mới, chưa có dấu hiệu đóng băng. Theo dõi
  tiếp tới close-253.

## §8. Tự báo ghi phi-append — 0 lần trong cửa DECODE (S1/D1/G1), 0 cửa W1 đợt 253

- Đợt 252: mọi lần ghi của T9-252 tới lúc nộp đều là append vào log trong
  `hidden_files/round252-t9/` hoặc tạo file mới trong cùng thư mục — KHÔNG
  có lần ghi nào vào repo-1 trước khi viết LIMITS, và LIMITS được viết SAU
  khi kiểm gate CLEAR. Cửa DECODE đợt 252 (S1 17:55:30–17:59:00Z, D1
  17:59:17–18:36:55Z — nguồn T4-252 §7.2 + T56-252 §1): T9-252 0 file sửa
  trong cửa (kiểm `find` 18:46Z: TRỐNG; quét độc lập của T4-252 trong D1
  cũng không liệt kê file T9 nào trong 18 file hidden_files). Cửa W1 đợt
  252 (3 cửa 19:16:43–19:27:02Z — nguồn T4-252): T9-252 không ghi gì trong
  các cửa này (sampler/b2watch/driver chỉ append theo cadence — MIỄN theo
  lệ đo lường đứng; LIMITS 252 viết 19:13Z, TRƯỚC khi W1 mở 19:16:43Z).
- Đợt 253: cửa DECODE (S1 20:48:06–20:51:11Z, G1 20:51:11–20:51:27Z, D1
  20:51:27–21:20:21Z — nguồn T2-253 §8 + T56-252 §1, poller T4 quan sát
  MO 20:48:42Z–DONG 21:20:24Z): **T9-253 0 file phi-append trong S1/D1/
  G1** — kiểm `find round253-t9 -newermt S1 ! -newermt D1E`: TRỐNG
  (DRAFT-LIMITS.md mtime 20:46:38Z — TRƯỚC khi S1 mở 20:48:06Z; các
  script phân tích + .out viết 20:45:01Z — TRƯỚC S1); quét độc lập của
  T2-253 trong S1/D1/G1 cũng 0 file T9 (S1: 2 file P2+P3; D1: 13 file —
  tất cả của chủ cửa P3; G1: 2 file P3). W1 đợt 253: **0 cửa** (poller
  T4-253 đóng 22:30Z với 0 attempt, 0 ACQUIRED; T4-253 chưa nộp LIMITS
  lúc T9 nộp — parent/T10 xác nhận chuỗi W1).
- Mọi lần ghi phi-append của T9-253 đều sau kiểm gate CLEAR: copy kit
  (20:40Z), START.txt (20:43:28Z), script phân tích + .out (20:45:01Z),
  DRAFT-LIMITS.md (20:45:46Z), driver-relaunch script (21:40:31Z),
  pin214 script + .out (21:41:24Z), freeze + windows + .out frozen
  (22:32:10Z), LIMITS cuối (22:33:26Z). Append trong cửa: chỉ append
  cadence của sampler/b2watch/driver/live (MIỄN theo lệ đo lường đứng).
- Đính chính quy trình (không vi phạm): (i) lần hồi sinh daemon đầu
  20:40:42Z diễn ra TRƯỚC lần kiểm gate đầu tiên có ghi nhận (xem §9) —
  thứ tự sai như T9-252, nhưng không gây vi phạm (S1 mở 20:48:06Z, sau
  mọi lần ghi đó; không marker nào lúc kiểm 20:40Z); (ii) 1 lần sửa
  DRAFT-LIMITS.md (bổ sung sau reboot #34, ~21:42Z) không có kiểm gate
  ngay trước đó — nhưng diễn ra SAU khi D1 đóng 21:20:21Z, không marker
  nào tồn tại lúc đó; từ đó về sau gate được kiểm trước MỌI lần ghi.
- Lớp đo đạc append theo cadence được miễn trừ theo lệ (p)-204..208
  (parent xác nhận miễn trừ; T9 không tự miễn thêm).

## §9. Nhật ký gate + daemon (T9-253)

- 20:35:51Z: đợt 253 mở (cron 03:35:51 +07 08/12); task tới 20:39:20Z;
  kiểm /proc — sampler/driver/b2watch/live T9-252 ĐÃ CHẾT (không còn pid
  6871–6874); boot hiện tại #214 (25a8b073, btime 19:36:25Z).
- 20:40:xxZ: kiểm 7 marker — CLEAR (không marker). Copy kit 252→253
  (sed, kiểm đường dẫn tuyệt đối — sạch).
- 20:40:42Z: hồi sinh sampler (pid 109677) — gate CHƯA kiểm trước lần
  ghi này (xem §8 — thứ tự sai, không vi phạm).
- 20:42:44Z: hồi sinh b2watch (pid 120102, setsid) — sau sự cố khởi
  động lần đầu (xem §1).
- 20:43:22Z: hồi sinh live (pid 121549) + driver (pid 121555, setsid);
  driver bắn open-253 (enospc=33, headroom=0) — gate CLEAR (kiểm
  20:43:28Z, trước khi viết START.txt).
- 20:45:01Z: kiểm gate đủ 7 marker — CLEAR; copy script phân tích +
  chạy phân tích 252-đầy-đủ.
- 20:45:46Z: kiểm gate đủ 7 marker — CLEAR; kiểm /proc — 4 daemon pid
  109677/120102/121549/121555 ĐỀU SỐNG; boot #214 (25a8b073). Viết
  DRAFT-LIMITS.md (mtime 20:46:38Z).
- 20:46:48Z: sleep chờ freeze tới 22:32Z (background).
- 21:38:36Z: **REBOOT #34** (#214 chết, #215 sinh, btime 1796679516).
  Runtime restart làm gián đoạn sleep ~21:39:37Z; recovery 21:39:43Z
  thấy 4 daemon chết, boot mới 7a958744.
- 21:40:31Z: kiểm gate đủ 7 marker — CLEAR; hồi sinh 4 daemon trên #215
  (sampler 3809, b2watch 3810, live 3811, driver-relaunch 3812 — setsid,
  cwd tuyệt đối); driver bắn relaunch-253 21:40:42Z (enospc=0,
  headroom=30.000).
- 21:41:08Z: kiểm gate — CLEAR; append START.txt (relaunch).
- 21:41:24Z: kiểm gate — CLEAR; tạo pin214 script + chạy pin #214.
- 21:42:xxZ: bổ sung DRAFT-LIMITS.md (reboot #34) — xem §8(ii).
- 22:10:04Z: driver bắn mid-253 (enospc=23, headroom=0) — bắn ĐÚNG 1 lần.
- 22:32:10Z: kiểm gate đủ 7 marker — CLEAR; kiểm /proc — 4 daemon pid
  3809/3810/3811/3812 ĐỀU SỐNG; boot #215 (7a958744).
- 22:32:31Z: đóng băng 3 log (ram-sampler / b2-spikes / live) thành
  *-FROZEN.log + FREEZE.txt.
- 22:33:26Z: kiểm gate đủ 7 marker — CLEAR; kiểm /proc lần cuối — 4
  daemon ĐỀU SỐNG; viết LIMITS cuối + .done + paths.

## §10. File + đối chiếu

- `hidden_files/round253-t9/START.txt` — pid + START 4 daemon (2 lần hồi
  sinh) + ghi chú sự cố khởi động + reboot #34.
- `hidden_files/round253-t9/t9-253-pin213.py` → `t9-253-pin213.out`
  (pin #213, log T9-252 đầy đủ).
- `hidden_files/round253-t9/t9-253-pin214.py` → `t9-253-pin214.out`
  (pin #214, log T9-253 trên #214).
- `hidden_files/round253-t9/t9-253-analyze-252full.out` (main 252 đầy đủ,
  117 mẫu) + `t9-253-live-analyze-252full.out` (live 252 đầy đủ, 117 mẫu)
  + `t9-253-b2-252full.out` (B2 #62 đầy đủ, 458 spike) — chạy từ script
  T9-251 (`t9-251-analyze.py`, `t9-251-live-analyze.py`,
  `t9-251-b2-analyze.py` + `t9-252-windows.py` mới, cửa S1/D1/W1a/W1b/W1c
  đợt 252 theo T4-252 §7.2 + T56-252 §1, copy sang round253-t9).
- `hidden_files/round253-t9/t9-253-analyze-253frozen.out` (main 253
  frozen, 111 mẫu) + `t9-253-live-analyze-253frozen.out` (live 253
  frozen, 108 mẫu) + `t9-253-b2-253frozen.out` (B2 #63 frozen, 504
  spike) — chạy từ cùng script T9-251 + `t9-253-windows.py` mới (cửa
  S1/D1 đợt 253 theo T2-253 §8; W1: không có).
- Đếm lại độc lập bằng awk (phương pháp thứ hai): pin #213 (n=117/117,
  CEIL 0/0, maxbal 5.748.540/5.748.540, minavail 563.872/725.512) + pin
  #214 (n=59/56, CEIL 0/0, maxbal 5.468.512/5.206.116, minavail
  395.152/544.724) + B2 #62 (458) + B2 #63 (504) + live #70 consec≥GUARD
  tối đa 1 + live #71 consec≥GUARD tối đa 0 — KHỚP TỪNG SỐ (xem §3/§5).
- **T5-253 đếm độc lập — KHỚP, trừ 1 ghi chú quy ước (xem §3.2):**
  (i) Đối chiếu frozen với T9-252: **23/23 PASS, 0 FAIL** (script
  `t5-253-xcheck-t9.py` — T5-253 §5d); (ii) Đối chiếu đầy đủ 252 với
  T9-253: **KHỚP TỪNG SỐ** — B2 #62 458 (giờ 166/228/64, top 13 comm,
  first 17:40:49Z, last 19:34:20Z, load1 max 16,21, ps 0), live #70 117
  mẫu / tổng 7.289 / max 6.316.568, RAM-min 252 563.872/725.512; (iii)
  Pin #213: tái ghim 296/303 s, 24,68×/13,17×, burst 17,58×/9,38×, cặp
  cuối +185.284/+182.864 — KHỚP TỪNG SỐ; (iv) Pin #214: KHỚP trừ cặp
  cuối main (T5 379.640 = delta thô 61 s; T9 373.416 = tốc độ chuẩn hóa
  dt — xem §3.2); (v) B2 #63/live #71/RAM-min 253 frozen: T5 (freeze
  22:23:50Z) 492 spike / 100 mẫu / tổng 7.389 / RAM-min 395.152/522.256
  — T9 (freeze 22:32:31Z) 504 / 108 / 7.397 / 395.152/522.256: chênh
  +12 spike / +8 mẫu do freeze muộn hơn ~9 phút; RAM-min KHỚP TỪNG SỐ.
  (vi) E-247: T5 đồng thuận KHÔNG lần ghìm mới, tổng GIỮ 11, VẪN MỞ.
- **Đính chính nhỏ về T5-253 §5c (không ảnh hưởng số đo):** T5 ghi
  "driver-relaunch pid 121555 START 20:43:22Z" — 121555 là driver GỐC
  (khởi động 20:43:22Z, chết theo reboot #34); driver-relaunch thật là
  **pid 3812, START 21:40:32Z** (START.txt T9-253). T5-253 §5c cũng lặp
  lại 2 lần đoạn "Pin #215: CHỈ QUAN SÁT" (trùng lặp trình bày, không
  ảnh hưởng số).
- T2-253 đối chiếu: ENOSPC #213 UNDETERMINED — FINAL (KHỚP T9-253 §6);
  (m) #214 = 1 PHÁN; (m) FINAL #213 = 0; Marker đề xuất 142 → 143 (chỉ
  +#214); DECODE 253 S1/D1/G1 (nguồn cửa cho §8).

## §11. Bàn giao T9-254 / T10-253

- close-253 23:30Z thuộc T9-254 (driver T9-253 vẫn chạy sau khi nộp cờ;
  done-flag đã đặt — bắn đúng 1 lần như mid-252/close-251).
- Pin #215 khi đủ hồ sơ (chết sau 23:35:51Z) → T9-254. Pin #213/#214 chờ
  parent quyết FINAL ở §14.2-253 (T9 + T5 đều đề xuất KHÔNG GHIM).
- ENOSPC #214 FINAL → T2-254 (từ open-253 = 33; số lúc chết không đo
  được). (m) #214 FINAL → T2-254 (triple eids 14031/14032/14033, legs
  47,770/47,851/47,913 ms — T2-253).
- B2 #63 + live #71 + RAM-min 253 (đầy đủ) → T9-254/T5-254.
- W1 chuỗi → parent/T10 (T4-253 chưa nộp LIMITS; poller 0 attempt).
- E-247 VẪN MỞ (tổng 11 chờ parent chấp nhận #11 trên #209); #213/#214:
  0 CEIL.
- Nợ đứng: mẫu 169.860 kB đợt 210 (live, #144) — parent quyết
  record-or-not; file oversize 6,4 MB đợt 204–252 chờ push (không thuộc
  T9). Chờ push sau 252: 609 batch / 2.826 entry / 2.658 đường dẫn /
  2.614 file mới (neo parent-252).
