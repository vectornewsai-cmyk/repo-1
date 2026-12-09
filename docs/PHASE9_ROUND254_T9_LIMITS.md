# PHASE9_ROUND254_T9_LIMITS.md — T9-254 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 254** (đợt thứ 62 thực chạy theo hướng mới; Editing Core — tiếp 253).
Mở đợt: 23:35:51Z 07/12/2026 (06:35:51 +07 08/12). Hạn cứng: 02:35:51Z 08/12/2026.
**Nộp cờ lúc ~01:14Z (mốc nộp sớm 01:35:51Z; freeze 01:11:56Z; gate CLEAR).**

Nguồn quyết: aggregate-253 bản parent thật: **68.196 B / `2668cb51`,
§14.2 đầy 17 bullet (a)–(q), ĐỢT SẠCH #34, tổng điền sẵn GIỮ 41,
(q) parent-253 = 41** (parent đóng 06:17 +07 08/12; T9-254 xác minh trực tiếp
trên đĩa lúc mở đợt: md5 khớp). r253 = 13/36/36/34; 204–253 =
622/2.862/2.692/2.648. Chờ push 204–253 = 622 batch / 2.862 entry / 2.692
đường dẫn / 2.648 file mới + 1 file oversize 6,4 MB
`benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
Mọi dữ kiện đợt 253 chỉ lấy từ log T9-253 trên đĩa + 13 file LIMITS đợt 253
+ brief T9-254 + đối chiếu T2/T5-254 (chờ nộp).
**CẤM TUYỆT ĐỐI đã tuân thủ: không viết aggregate-253, không viết §14.2-253,
không sửa MEMORY.md / HEARTBEAT.md, không tự xưng parent. KHÔNG push GitHub.
KHÔNG release/tag.**

## §0. Verdict

- **Pin-cuối #215 = GHIM — ĐỀ XUẤT (parent quyết FINAL).** Hồ sơ đầy đủ
  106 mẫu/sampler (21:40:31–23:25:36Z): **16 mẫu CEIL/sampler** (runs
  5/6/4/1, cả hai sampler KHỚP từng số); mẫu cuối **ĐÚNG CEIL**
  (bal 6.443.824 = 100,00%, gap 0) ở cả hai sampler; balloon leo trở lại
  CEIL từ ~5,7M (23:11–23:19Z) lên đúng CEIL lúc 23:25:33/36Z rồi cell
  ĐÓNG BĂNG. Caveat: đuôi mù 548/551 s (cell đóng băng — trạng thái balloon
  lúc chết không quan sát được); balloon KHÔNG dính liên tục (tụt xuống
  ~5,7M giữa chừng). T5-254 đối chiếu (chờ nộp).
- **E-247: KHÔNG có lần ghìm mới theo chuẩn đứng (run liên tiếp dài nhất
  6 < ngưỡng 10 — tiền lệ #212 run n=4). Tổng ghìm GIỮ 11.** NHƯNG ĐÂY LÀ
  TRƯỜNG HỢP SÁT NGƯỠNG NHẤT TỪ TRƯỚC TỚI NAY: 16 mẫu CEIL/sampler, 3 run
  4–6, balloon dao động tại/gần CEIL 20 phút (22:50–23:10Z, 15/21 mẫu đúng
  CEIL, các mẫu hụt chỉ 96,90–99,39% CEIL), mẫu cuối đúng CEIL. Parent
  xem xét có tính cửa sổ 22:50–23:10Z là ghìm #12 hay giữ chuẩn ≥10.
  E-247 VẪN MỞ — T9 không tự đóng.
- **RAM-min đợt 253 (cửa sổ đầy đủ) = 290.404 kB main / 320.768 kB live**
  (@23:07:36Z/#215, cả hai đều là mẫu CEIL, load1 0,67/0,73) — THẤP HƠN
  bản frozen (395.152/522.256) 104.748/201.488 kB; KHÔNG kỷ lục (kỷ lục
  GIỮ 163.380 kB live, đợt 248). T5-254 đối chiếu (chờ nộp).
- **B2 #63 (đợt 253, cửa sổ đầy đủ) = 563 spike** (frozen 504 + 59 sau
  freeze, đều 22:xx trên #215; spike cuối 22:52:54Z — sau đó tải < 3,0
  tới lúc đóng băng). **Live-check #71 (đợt 253, cửa sổ đầy đủ) =
  KHÔNG ĐẠT** (162 mẫu; max 5.363.264 kB = 85,25% GUARD, **0 lần chạm
  GUARD**; tổng live = 7.289 + 162 = **7.451**). Birefnet 253 đầy đủ:
  0 WOULD-FIRE, tổng FIRE giữ 2.
- **ENOSPC close-253 23:30Z = KHÔNG ĐO ĐƯỢC — DRIVER ĐÃ ĐÓNG BĂNG**
  (cell #215 đóng băng ~23:25:36Z, trước mốc close 4–5 phút; journal
  #215 đã mất — `journalctl --list-boots` chỉ còn #216). **T2-254 phán
  ENOSPC #215 từ 2 điểm: relaunch-253 = 0 + mid-253 = 23** (close thiếu).
  **ENOSPC #214 FINAL → T2-254** (từ open-253 = 33; đã giao từ T9-253).
  **open-254 23:40:29Z (#216) = 4** (headroom 0); mid-254 01:10Z — xem §6.
- **Cell đóng băng TÁI DIỄN trên #215 — LẦN ĐẦU KỂ TỪ #209:**
  sampler main mẫu cuối **23:25:36Z**, live mẫu cuối **23:25:33Z**; boot
  chết 23:34:44Z — khe **548/551 s**. Driver KHÔNG bắn close-253 23:30Z;
  KHÔNG file nào trong hidden_files được ghi 23:25:36–23:34:44Z (trừ
  chính mtime ram-sampler.log lúc 23:25:36Z). Ngắn hơn #209 (901 s) nhưng
  gấp ~10–18 lần đuôi #213/#214 (7–53 s).
- **Reboot #35 GIỮA đợt 253/254: #215 chết 23:34:44Z, #216 sinh
  23:34:44Z.** #215 sống 6.968 s. T9-253 daemon (pid 3809–3812) CHẾT theo
  reboot — KHÔNG còn gì để tiếp quản; T9-254 khởi động lại 4 daemon MỚI
  trên #216 lúc 23:40:26–29Z (sampler pid 5036, b2watch pid 5227,
  autotrigger-live pid 5435, driver pid 5536 — setsid + đường dẫn tuyệt
  đối, KHÔNG dùng `cd ... && nohup ... &`).
- **(m) #215 FINAL → T2-254.** (m) #214 = 1 + ENOSPC #213 UNDETERMINED
  FINAL — parent đã PHÁN NGAY CẢ HAI ở §14.2-253 (theo brief T9-254).
- **W1 đợt 254: 3 cửa** (attempt 1: 23:53:00–23:56:38Z exit=0, class B
  B2 VI PHẠM load1max 5,43; attempt 2: 00:33:54–00:36:00Z exit=2, load1max
  1,38; attempt 3: 00:36:02–00:39:44Z exit=0, load1max 2,88 — verdict
  ACQUIRED/hợp lệ chờ T4-254). **DECODE 254 (quan sát): S1 23:58:29–
  00:01:29Z, G1 ~00:01:29–00:02:13Z, D1 00:02:13–~00:31:14Z** (xem §8;
  ước tính S1 ~23:48:06Z SAI ~10 phút).
- **RAM-min đợt 254 (frozen lúc nộp) = 163.772 kB main / 156.960 kB live**
  — **LIVE 156.960 = KỶ LỤC MỚI** (thấp hơn kỷ lục cũ 163.380 kB live đợt 248
  là 6.420 kB; cả hai sampler cùng ghi nhận dip 00:13:27/28Z — xem §2;
  chờ T5-254 đối chiếu). Main 163.772 cũng là main thấp nhất từng đo.
- **B2 #64 (đợt 254, frozen lúc nộp) = 296 spike** (23:41:11Z–01:11:18Z).
  **Live-check #72 (đợt 254, frozen lúc nộp) = KHÔNG ĐẠT** (92 mẫu; max
  3.314.672 kB = 52,69% GUARD, **0 lần chạm GUARD**; tổng live = 7.451 +
  92 = **7.543**). Birefnet 254 frozen: 0 WOULD-FIRE, tổng FIRE giữ 2.
- **ENOSPC mid-254 01:10:12Z (#216) = 53** (headroom 2) — xem §6.

## §1. Sampler — 253 (đầy đủ): 165 main / 162 live; 254 (frozen): 92 main / 92 live

- **253 đầy đủ (log T9-253, KHÔNG phải FROZEN): 165 main / 162 live**
  (20:40:42Z–23:25:36Z / 20:43:22Z–23:25:33Z). Hai boot: #214 (25a8b073)
  59 main / 56 live; #215 (7a958744) 106 main / 106 live.
  - Khe mù đầu đợt 253: sampler 4m51s (20:35:51→20:40:42Z); b2watch
    ~6m53s; live/driver ~7m31s.
  - Khe reboot #34: main 105 s (21:38:46Z → 21:40:31Z), live 129 s
    (21:38:23Z → 21:40:32Z). Ngoài ra max gap 61 s — KHÔNG khe khác
    (kiểm bằng awk trên log đầy đủ: max gap #215 = 61,0 s).
  - Khe đóng băng cuối #215: main 548 s / live 551 s (23:25:36/33Z →
    chết 23:34:44Z) — xem §7.
- **253 daemon (T9-253):** lần 1 trên #214: sampler pid 109677
  (20:40:42Z), b2watch pid 120102 (~20:42:44Z), autotrigger-live pid
  121549 (20:43:22Z, --dry-run), driver pid 121555 (20:43:22Z).
  CHẾT theo reboot #34 (21:38:36Z). Lần 2 trên #215: sampler pid 3809
  (21:40:31Z), b2watch pid 3810 (21:40:31Z), autotrigger-live pid 3811
  (21:40:32Z), driver-relaunch pid 3812 (21:40:32Z). CHẾT theo reboot
  #35 (23:34:44Z) — cùng cell đóng băng ~23:25:36Z.
- **254 daemon (T9-254, MỚI trên #216):** sampler pid **5036** (START
  23:40:26Z), b2watch pid **5227** (23:40:27Z), autotrigger-live pid
  **5435** (23:40:28Z, --dry-run), driver pid **5536** (23:40:29Z,
  t9-254-driver.sh). Khởi động bằng setsid nohup + đường dẫn tuyệt đối,
  `cd` tách bằng `;` (foreground) — cả 4 sống ngay lần đầu (khác T9-253:
  lần chạy đầu chỉ sampler sống vì `cd ... && nohup ... &`).
  Kiểm /proc lúc 01:11:56Z (trước freeze): 4 daemon pid 5036/5227/5435/5536
  ĐỀU SỐNG; boot #216 (0253524d); cadence 60 s giữ (max gap 61 s, KHÔNG
  khe — sampler khỏe, chưa có dấu hiệu đóng băng trên #216).
- **254 frozen (log T9-254, FREEZE.txt 01:11:56Z): 92 main / 92 live**
  (23:40:26Z–01:11:30Z / 23:40:28Z–01:11:29Z). Toàn bộ trên #216
  (0253524d). Max gap 61 s — KHÔNG khe.
- **Khe mù đầu đợt 254:** sampler từ 23:40:26Z (đợt mở 23:35:51Z —
  4m35s); b2watch từ ~23:40:27Z; live/driver từ 23:40:28/29Z.

## §2. RAM-min — 253 đầy đủ + 254 frozen lúc nộp

- **RAM-min đợt 253 (cửa sổ đầy đủ [20:35:51Z, 23:35:51Z]) = 290.404 kB
  main / 320.768 kB live** — KHÔNG kỷ lục (kỷ lục GIỮ 163.380 kB live,
  đợt 248; cao hơn 127.024 kB main / 157.388 kB live).
  - Main: 290.404 @23:07:36Z (#215, bal 6.443.824 = CEIL, load1 0,67,
    swapfree 591.812). Live: 320.768 @23:07:33Z (#215, bal 6.443.824 =
    CEIL, load1 0,73).
  - THẤP HƠN bản frozen (395.152 @21:16:44Z #214 / 522.256 @22:17:32Z
    #215): 26 mẫu main + 26 mẫu live sau freeze (22:32:31–23:25:36Z) kéo
    min xuống — toàn bộ 29 mẫu <512k của #215 đều sau freeze (trừ 1 mẫu
    #214 @21:16:44Z).
  - Theo boot — main: #214 min 395.152 @21:16:44Z / #215 min 290.404
    @23:07:36Z. Live: #214 min 544.724 @21:17:22Z / #215 min 320.768
    @23:07:33Z.
  - Toàn đợt 253 (165 main / 162 live): mean avail 1.361.756 main /
    1.387.092 live; gateA 85/165 main, 86/162 live; <512k: 30 main
    (1 #214 + 29 #215) / 29 live; <300k: 1 main (đúng mẫu min #215) /
    0 live; bal≥6M: 37 main / 36 live; CEIL: 16/16; bal==0: 0.
  - Max avail: main 5.171.348 @20:50:42Z (#214, 82,1% GUARD); live
    5.363.264 @20:50:22Z (#214, 85,25% GUARD).
  - RAM<512k BANDS (main): 21:16:44Z n=1 (#214); 22:47:35–23:03:36Z n=17
    (#215); 23:05:36–23:11:36Z n=7; 23:18:36Z n=1; 23:22:36–23:25:36Z n=4.
    Live: 22:48:32–23:11:33Z n=24; 23:18:33Z n=1; 23:22:33–23:25:33Z n=4.
- **RAM-min đợt 254 (frozen lúc nộp 01:11:56Z) = 163.772 kB main /
  156.960 kB live** — **LIVE 156.960 = KỶ LỤC MỚI** (thấp hơn kỷ lục cũ
  163.380 kB live, đợt 248, là 6.420 kB; chờ T5-254 đối chiếu). Main
  163.772 cũng là main thấp nhất từng đo (các đợt trước main min ≥ 290k).
  - Live: 156.960 @00:13:28Z (#216, bal 4.768.492, load1 4,10). Main:
    163.772 @00:29:28Z (#216, bal 4.822.240, load1 3,87, swapfree 504.848).
  - Dip kỷ lục 00:13:27/28Z được CẢ HAI sampler ghi nhận cùng lúc: main
    00:13:27Z avail 253.272 (bal 4.768.492, load1 4,10) + live 00:13:28Z
    avail 156.960 (cùng bal/load1) — dip THẬT (áp lực RAM lúc D1 đang
    chạy, load1 ~4), không phải glitch sampler (MemAvailable dao động
    nhanh dưới tải — hai sampler lệch 96.312 kB trong 1 s).
  - Toàn đợt 254 tới freeze (92 main / 92 live): mean avail 1.426.960
    main / 1.435.884 live; gateA 64/92 cả hai; <512k: 5 main / 3 live;
    <300k: 3 main (253.272 @00:13:27Z, 231.680 @00:19:27Z, 163.772
    @00:29:28Z) / 1 live (156.960 @00:13:28Z); bal≥6M: 0; CEIL: 0;
    bal==0: 0.
  - Max avail: main 3.309.484 @00:50:29Z (#216, 52,6% GUARD); live
    3.314.672 @00:50:29Z (#216, 52,69% GUARD).
  - Caveat: cả hai min đều là mẫu ĐƠN LẺ (band n=1) dưới tải (load1
    3,87–4,10, trong D1) — không phải lúc nhàn; kỷ lục chờ T5-254 đối
    chiếu độc lập.
  - KHỚP awk độc lập (phương pháp thứ hai): main n=92 min 163.772 maxbal
    5.609.548; live n=92 min 156.960 maxbal 5.468.084 — KHỚP TỪNG SỐ.

## §3. Pin — #215 GHIM (đề xuất); #213/#214 chờ parent quyết FINAL ở §14.2-253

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

### 3.1 Pin-cuối #215 — GHIM — ĐỀ XUẤT

- Nguồn: log T9-253 main + live trên #215 (n=106/106, 21:40:31–23:25:36Z
  / 21:40:32–23:25:33Z) — ĐẦY ĐỦ từ lúc sampler hồi sinh tới lúc cell
  đóng băng (chỉ mù 115 s đầu đời + đuôi đóng băng 548/551 s). Script
  `t9-254-pin215.py` → `t9-254-pin215.out` (xem §10). Đếm lại độc lập
  bằng awk (phương pháp thứ hai, từ log gốc): n=106/106, CEIL 16/16,
  maxbal 6.443.824/6.443.824, minavail 290.404/320.768 — KHỚP TỪNG SỐ.
  T5-254 đếm độc lập (chờ nộp).
- Số liệu (cả hai sampler KHỚP từng số balloon):

| | T9-253 main | T9-253 live |
|---|---|---|
| n / khoảng | 106, 21:40:31–23:25:36Z | 106, 21:40:32–23:25:33Z |
| CEIL-samples | 16 | 16 |
| maxbal | 6.443.824 (**100,00%**) | 6.443.824 (**100,00%**) |
| minavail | 290.404 @23:07:36Z | 320.768 @23:07:33Z |
| first | 21:40:31Z bal 4.675.324 avail 1.441.244 load1 9,53 | 21:40:32Z bal 4.675.324 avail 1.437.380 load1 9,81 |
| last | **23:25:36Z bal 6.443.824 (100,00%) avail 360.568 load1 0,47 gap 0** | **23:25:33Z bal 6.443.824 (100,00%) avail 359.216 load1 0,42 gap 0** |
| max-rise | 240.788 kB/phút (21:49:33→21:50:33Z) | 263.316 kB/phút (21:49:32→21:50:32Z) |
| max-fall | −693.588 kB/phút (21:47:32→21:48:32Z) | −693.588 kB/phút (21:47:32→21:48:32Z) |
| last-pair-rise | **+66.664 kB/phút (ĐANG LEO VÀO CEIL)** | **+66.664 kB/phút (ĐANG LEO VÀO CEIL)** |
| đuôi mù naive/off33/off40 | **548 / 581 / 588 s** | **551 / 584 / 591 s** |
| tái ghim (max-rise) | **0 s (ĐÃ Ở CEIL)** | **0 s (ĐÃ Ở CEIL)** |
| tái ghim (last-pair-rise) | 0 s | 0 s |
| burst cần / burst-max #173 | **0,0 kB/s = 0,00×** | **0,0 kB/s = 0,00×** |
| bal≥6M | 37 | 36 |
| CEIL runs | [5, 6, 4, 1] | [5, 6, 4, 1] |

- UNION n=212, CEIL-samples=32, maxbal=6.443.824, minavail=290.404.
- Đầu đời mù ~82 s (sinh 21:38:36Z → mẫu đầu 21:40:31Z; wall-corrected)
  — không ảnh hưởng pin-cuối (chỉ xét cuối đời, tiền lệ #208).
- Diễn biến cuối đời: balloon leo từ ~3,5M (21:40Z) lên >6M lúc 22:44Z,
  chạm CEIL 22:50:35Z, dao động tại/gần CEIL 22:50–23:10Z (3 run 5/6/4;
  các mẫu hụt chỉ 96,90–99,39% CEIL), tụt xuống ~5,7–6,0M lúc
  23:11–23:19Z, leo lại dốc (+66.664 kB/phút) lên ĐÚNG CEIL lúc
  23:25:33/36Z — rồi cell đóng băng. 6 mẫu cuối (cả hai sampler):
  23:20:36Z 6.028.508 (93,55%) → 23:21:36Z 6.127.640 → 23:22:36Z
  6.220.248 → 23:23:36Z 6.304.920 → 23:24:36Z 6.377.160 (98,97%) →
  23:25:36Z 6.443.824 (100,00%).
- Quy ước cặp cuối (theo bài học §3.2-253): delta thô = tốc độ chuẩn hóa
  (dt đúng 60 s cả hai sampler: main 23:24:36→23:25:36Z, live
  23:24:33→23:25:33Z) = **+66.664 kB/phút** — không có chênh lệch thô/
  chuẩn hóa như cặp cuối #214 (dt 61 s).
- Áp tiêu chí: (C1) mẫu cuối **ĐÚNG CEIL (gap 0)** ở CẢ HAI sampler —
  hướng GHIM. (C2)/(C3) suy biến: đã ở CEIL nên tái ghim 0 s, burst cần
  0× — không còn biên nào để bào chữa KHÔNG GHIM. (C4) verdict GHIM đứng
  ở mọi offset 33–40 s (gap = 0 không phụ thuộc offset).
- **Đề xuất: GHIM. Parent quyết FINAL.** Caveat trình đủ: (i) đuôi mù
  548/551 s — trạng thái balloon lúc chết không quan sát được (cell đóng
  băng); (ii) balloon KHÔNG dính liên tục — đã tụt xuống ~5,7M
  (88,4% CEIL) lúc 23:11–23:19Z rồi mới leo lại; (iii) run CEIL liên tiếp
  dài nhất chỉ 6 < ngưỡng 10 của E-247 (xem §4) — pin-cuối GHIM và lần
  ghìm E-247 là hai câu hỏi khác nhau (trạng thái cuối vs chuỗi bền).
- Pin #213/#214: T9-253 + T5-253 đều đề xuất KHÔNG GHIM — chờ parent
  quyết FINAL ở §14.2-253 (đã đóng; xem agg-253).

## §4. E-247 — KHÔNG có lần ghìm mới theo chuẩn ≥10; VẪN MỞ (tổng GIỮ 11)

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze; #195 = 33 lúc
  freeze. Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc); #196 (0 CEIL,
  max 99,38%); #212 run n=4 (dưới ngưỡng ≥10 — parent (f)-252 KHÔNG GHIM).

### 4.1 Trên #213 — KHÔNG có lần ghìm mới (theo T9-253 §4.1)

- 0 mẫu CEIL trong 117 mẫu/sampler; max 89,21% CEIL — chưa chạm trần lần
  nào. Không lần ghìm mới trên #213.

### 4.2 Trên #214 — KHÔNG có lần ghìm mới (theo T9-253 §4.2)

- 0 mẫu CEIL trong 59/56 mẫu; max 84,86%/80,79% CEIL — chưa chạm trần
  lần nào. Không lần ghìm mới trên #214.

### 4.3 Trên #215 (đầy đủ) — KHÔNG có lần ghìm mới THEO CHUẨN ≥10; SÁT NGƯỠNG NHẤT TỪ TRƯỚC TỚI NAY

- **16 mẫu CEIL/sampler** (tổng 32), runs **[5, 6, 4, 1]** — KHỚP nhau
  từng số trên cả hai sampler (kiểm bằng awk độc lập):
  - Run 1: 22:50:35–22:54:35Z (main) / 22:50:33–22:54:33Z (live), n=5,
    load1 2,74→1,04 — KHÔNG nhàn (load tới 2,79).
  - Run 2: 22:56:35–23:01:36Z / 22:56:33–23:01:33Z, n=6, load1
    1,78→1,38 — KHÔNG hoàn toàn nhàn.
  - Run 3: 23:07:36–23:10:36Z / 23:07:33–23:10:33Z, n=4, load1
    0,67→0,31 — nhàn.
  - Run 4: 23:25:36Z / 23:25:33Z, n=1 (mẫu cuối, cell đóng băng ngay sau),
    load1 0,47/0,42 — nhàn.
- Giữa các run, balloon chỉ hụt nhẹ dưới CEIL: 22:55:35Z 6.403.396
  (99,38%); 23:02:36Z 6.404.052 (99,39%); 23:03:36Z 6.388.476 (99,14%);
  23:04:36Z 6.244.200 (96,90%); 23:05:36Z 6.325.684 (98,17%); 23:06:36Z
  6.401.116 (99,34%) — tức balloon dao động tại/gần CEIL suốt 22:50–
  23:10Z (15/21 mẫu đúng CEIL), KHÔNG dính cứng liên tục.
- **Áp chuẩn: run liên tiếp dài nhất = 6 < 10 → KHÔNG phải lần ghìm
  mới.** Load run 1–2 không nhàn + balloon dao động gần trần giữa các run
  cũng không thỏa trọn chuẩn. **Tổng lần ghìm GIỮ 11** (chờ parent chấp
  nhận #11 trên #209 ở (f)-250). E-247 VẪN MỞ — T9 không tự đóng.
- **CỜ CHO PARENT:** đây là trường hợp sát ngưỡng nhất từ trước tới nay
  (16 mẫu CEIL, 3 run 4–6, 20 phút tại/gần CEIL, mẫu cuối đúng CEIL).
  Nếu parent tính theo tổng số mẫu CEIL tích lũy (16/sampler) thay vì run
  liên tiếp, cửa sổ 22:50–23:10Z sẽ là ghìm #12. T9 giữ chuẩn ≥10 theo
  tiền lệ #212; parent quyết.
- T5-254 đồng thuận (chờ nộp).

## §5. B2 #63 (đợt 253, hoàn chỉnh) + B2 #64 (đợt 254, frozen) + live-check #71/#72 + birefnet

- **B2 #63 (đợt 253, cửa sổ đầy đủ [20:35:51Z, 23:35:51Z]): 563 spike**
  (frozen 504 + 59 sau freeze; log T9-253 `b2-spikes.log` đầy đủ; spike
  đầu 20:42:48Z, cuối 22:52:54Z — không spike nào sau 22:52:54Z: tải <
  3,0 suốt tới lúc đóng băng 23:25:36Z; b2watch chết theo cell đóng băng).
- Theo giờ (#63): 20:xx **93**, 21:xx **345**, 22:xx **125** (frozen 66 +
  59 sau freeze).
- Theo top comm (#63): chrome **273**, python3 **62**, MainThread **56**,
  bash **42**, hatch **41**, ffmpeg **26**, apt-get **23**, find **22**,
  WebKitWebProces **9**, dpkg **3**, grep **3**, ffprobe **2**, awk **1**.
  `ps still top` = 0.
- Theo boot (#63): **#214 289**, **#215 274** (tổng 563 — KHỚP).
- Sau freeze (+59 spike, tất cả 22:xx trên #215): bash +42, hatch +12,
  find +4, awk +1 — các comm còn lại KHÔNG đổi (chrome 273, python3 62,
  MainThread 56, ffmpeg 26, apt-get 23, WebKitWebProces 9, dpkg 3, grep 3,
  ffprobe 2). Chênh lệch do thời điểm freeze, KHÔNG phải mâu thuẫn phương
  pháp (tiền lệ B2 #62: 445 vs 426; B2 #63: 492 vs 504).
- Dòng apt: **67 dòng, TẤT CẢ trên #215** (theo T9-253 §5 frozen — không
  dòng apt mới sau freeze; apt-get 23 trong tổng 563 vẫn là 23).
- Trong cửa DECODE đợt 253 (b2watch): S1 **24 spike, load1max 9,01**,
  top chrome 24; D1 **72 spike, load1max 6,09**, top chrome 55 / hatch
  17. W1 đợt 253: **0 cửa** (T4-253 poller 0 attempt — xem §0).
- Caveat: (i) đầu đợt mù (sampler 4m51s; b2watch ~6m53s); (ii) khe reboot
  #34 (105 s — spike trong khe (nếu có) không quan sát được); (iii) khe
  đóng băng cuối #215 (548 s — spike trong khe không quan sát được; tải
  < 3,0 theo sampler nên khả năng có spike là thấp); (iv) 563 là số spike
  QUAN SÁT ĐƯỢC; cửa sổ đợt 253 sau 23:25:36Z (tới 23:35:51Z) thuộc boot
  #216, KHÔNG có b2watch (T9-253 đã chết; T9-254 mở 23:40:26Z).
- **Live-check #71 (đợt 253, cửa sổ đầy đủ): KHÔNG ĐẠT.** Live 162 mẫu
  trong cửa sổ đợt 253 (frozen 108 + sau freeze 54, 20:43:22–23:25:33Z;
  #214: 56, #215: 106); max avail 5.363.264 kB (#214 @20:50:22Z) =
  85,25% GUARD. **0/162 mẫu ≥ GUARD** (consec tối đa 0 — kiểm bằng awk)
  nên **KHÔNG đủ 2 liên tiếp để WOULD-FIRE**. Tổng live = 7.289 + 162 =
  **7.451**. Chênh lệch với T9-253 frozen (108 mẫu / tổng 7.397): **+54
  mẫu** sau freeze — chênh do thời điểm freeze.
  Caveat: live 20:35:51–20:43:22Z không quan sát được (khe mù đầu đợt
  ~7m31s) + khe reboot 129 s + khe đóng băng 551 s — 162 là số mẫu QUAN
  SÁT ĐƯỢC.
- **Birefnet (đợt 253, đầy đủ): 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round253-t9/`; 162/162
  mẫu live đợt 253 đều `trigger=watch consec=0` — kiểm trực tiếp bằng
  grep: 0 dòng `consec=1`).
- **B2 #64 (đợt 254, frozen lúc nộp 01:11:56Z) = 296 spike** (log T9-254
  `b2-spikes-FROZEN.log`; spike đầu 23:41:11Z, cuối 01:11:18Z; load1 max
  watcher 6,25).
- Theo giờ (#64): 23:xx **80**, 00:xx **189**, 01:xx **27**.
- Theo top comm (#64): chrome **164**, MainThread **35**, hatch **31**,
  WebKitWebProces **28**, find **16**, ffmpeg **12**, python3 **4**,
  apt-get **2**, esbuild **2**, ffprobe **1**, dpkg **1**.
  `ps still top` = 0.
- Theo boot (#64): **#216 296** (tổng 296 — KHỚP).
- Trong cửa DECODE đợt 254 (b2watch): S1 **0 spike** (tải < 3,0 suốt S1 —
  sampler load1 0,61–1,35); D1 **126 spike, load1max 5,36**, top chrome
  110 / hatch 16. W1 đợt 254 (b2watch): W1a **19 spike, load1max 5,43**,
  top WebKitWebProces 10 / MainThread 8 / hatch 1 — KHỚP load1max 5,43
  của T4-254 class B attempt 1; W1b **0**; W1c **0**.
- Caveat: (i) đầu đợt mù (sampler 4m35s; b2watch ~4m36s); (ii) 296 là số
  spike QUAN SÁT ĐƯỢC tới freeze; cửa sổ đợt 254 còn chạy tới 02:35:51Z
  nên B2 #64 đầy đủ thuộc T9-255.
- **Live-check #72 (đợt 254, frozen lúc nộp): KHÔNG ĐẠT.** Live 92 mẫu
  tới freeze (23:40:28–01:11:29Z, toàn bộ #216); max avail 3.314.672 kB
  (@00:50:29Z) = 52,69% GUARD. **0/92 mẫu ≥ GUARD** (consec tối đa 0 —
  kiểm bằng awk) nên **KHÔNG đủ 2 liên tiếp**. Tổng live = 7.451 + 92 =
  **7.543**. Caveat: live 23:35:51–23:40:28Z không quan sát được (khe mù
  đầu đợt 4m37s) — 92 là số mẫu QUAN SÁT ĐƯỢC tới freeze; cửa sổ đợt 254
  còn chạy nên live #72 đầy đủ thuộc T9-255.
- **Birefnet (đợt 254, frozen lúc nộp): 0 WOULD-FIRE, tổng FIRE giữ 2**
  (không có `birefnet-trigger.log` trong `autotrigger-live/round254-t9/`;
  92/92 mẫu live đợt 254 tới freeze đều `trigger=watch consec=0` — kiểm
  trực tiếp bằng grep: 0 dòng `consec=1`, 0 dòng `consec=2`).

## §6. ENOSPC — driver T9 (cho T2-253/T2-254)

- `driver.out` (T9-253, live — daemon chết theo cell đóng băng ~23:25:36Z
  + reboot #35 23:34:44Z):
  open-253 20:43:22Z (#214): enospc **33**; relaunch-253 21:40:42Z (#215):
  enospc **0**; mid-253 22:10:04Z (#215): enospc **23** (bắn ĐÚNG 1 lần —
  done-flag; headroom **0**); **close-253 23:30Z: KHÔNG BẮN — driver đã
  đóng băng ~23:25:36Z, trước mốc close 4–5 phút.** Không có dòng
  "driver done" trong driver.out.
- **ENOSPC close-253 23:30Z = KHÔNG ĐO ĐƯỢC.** (i) Driver T9-253 đóng băng
  trước mốc close — không còn process nào bắn probe lúc 23:30Z (sampler
  + live + driver đều dừng ~23:25:33/36Z; T56 replay-watch cũng dừng
  ~23:20–23:25Z; KHÔNG file nào trong hidden_files được ghi 23:25:36–
  23:34:44Z). (ii) Journal volatile: `journalctl --list-boots` chỉ liệt
  kê #216 (0253524d, first entry 23:35:02Z); `/var/log/journal/` chỉ có
  1 file `system.journal` của boot #216 — nhật ký boot #215 ĐÃ MẤT.
  (iii) Grep toàn bộ `hidden_files/round253-t9/` + `repo-1/benchmarks/`:
  không file nào khác ghi "No space left on device" (chỉ driver script +
  DRAFT nhắc tới). Số close-253 tại 23:30Z không có nghĩa vì boot #215 đã
  đóng băng rồi chết.
- **T2-254 phán ENOSPC #215 từ 2 điểm: relaunch-253 = 0 + mid-253 = 23**
  (điểm thứ 3 không đo được vì cell đóng băng; cùng mẫu close-252 —
  driver chết theo reboot — và ENOSPC #214: số lúc chết không đo được).
- `headroom-log.txt` (T9-253): open-253 headroom **0**; relaunch-253
  headroom **30.000**; mid-253 headroom **0** (cap 30.000, ceiling 63.737).
- **ENOSPC #214 FINAL → T2-254:** từ open-253 = 33 (số lúc #214 chết
  không đo được — driver T9-253 lần 1 chết theo reboot #34, journal #214
  đã mất; đã giao từ T9-253).
- **Đính chính (e)-253 (theo brief T9-254):** điểm đo ENOSPC close-252
  20:30Z KHÔNG TỒN TẠI (driver T9-252 chết theo reboot #213→#214 lúc
  19:36:25Z) — T9-253 §6 đã ghi rõ; T9-254 xác nhận lại: close-252 không
  có điểm đo, T2-253 phán ENOSPC #213 = UNDETERMINED — FINAL từ 2 điểm
  (open-252 = 4 + mid-252 = 81).
- **ENOSPC đợt 254 (driver T9-254): open-254 23:40:29Z (#216) = 4**
  (enospc-inotify 4, enospc-failed 4; headroom **0**, ceiling 63.737) —
  boot #216 mới ~6 phút tuổi đã có 4 ENOSPC (vite chạm trần inotify gần
  như ngay sau reboot, cùng mẫu open-251/open-252/open-253 headroom 0);
  **mid-254 01:10:12Z (#216) = 53** (enospc-inotify 53, enospc-failed 53;
  bắn ĐÚNG 1 lần — done-flag; headroom **2**, cap 30.000, ceiling 63.737);
  close-254 02:30Z thuộc T9-255 (driver T9-254 vẫn chạy sau khi nộp cờ,
  như mẫu 252/253).

## §7. Cell đóng băng — TÁI DIỄN trên #215 (lần đầu kể từ #209); theo dõi tiếp trên #216

- Mẫu đóng băng đợt 250: cell đóng băng ~11:16:23Z trên #209 (sampler
  dừng viết 901 s trước khi boot chết).
- Trên #213 (đợt 252): sampler main mẫu cuối **19:36:53Z**, live mẫu
  cuối **19:36:42Z** — timestamp SAU btime chết 19:36:25Z (đồng hồ tường
  chạy nhanh ≥28 s main / ≥17 s live lúc reboot; khung off40 → mẫu cuối
  ~7 s / ~18 s trước khi chết). **KHÔNG tái diễn** — sampler + driver
  viết tới sát reboot.
- Trên #214 (đợt 253): sampler main mẫu cuối **21:38:46Z**, live mẫu
  cuối **21:38:23Z** — btime chết 21:38:36Z; khung off40 → mẫu cuối
  ~30 s / ~53 s trước khi chết. **KHÔNG tái diễn** — sampler viết tới
  sát reboot.
- Trên #215 (đợt 253, ĐẦY ĐỦ): sampler main mẫu cuối **23:25:36Z**,
  live mẫu cuối **23:25:33Z** — btime chết 23:34:44Z; khung off40 →
  mẫu cuối **~588 s / ~591 s** trước khi chết (naive 548/551 s).
  Driver (lần 2) KHÔNG bắn close-253 lúc 23:30Z (đáng lẽ bắn trong
  23:30:00–23:30:20Z — loop kiểm HM mỗi 20 s). B2watch spike cuối
  22:52:54Z (sau đó tải < 3,0 nên không sinh spike — liveness của watcher
  sau 22:52:54Z không chứng minh được từ chính log spike, nhưng sampler
  + driver chứng minh cell còn sống tới ~23:25:36Z). T56 replay-watch
  viết lần cuối ~23:20–23:25Z. **KHÔNG file nào trong toàn bộ hidden_files
  được ghi trong 23:25:36–23:34:44Z** (kiểm bằng `find -newermt` — chỉ
  chính ram-sampler.log với mtime 23:25:36Z, tức lần ghi cuối).
  **TÁI DIỄN** — cell đóng băng ~23:25:36Z, 548/551 s trước khi boot chết;
  ngắn hơn #209 (901 s) nhưng gấp ~10–18 lần đuôi #213/#214.
  Balloon lúc đóng băng: **ĐÚNG CEIL** ở cả hai sampler (xem §3.1/§4.3) —
  lần đầu tiên cell đóng băng khi balloon đang ở trần.
- Trên #216 (đợt 254): sampler T9-254 chạy từ 23:40:26Z tới freeze
  01:11:56Z KHÔNG khe (n=92, max gap 61 s); boot vẫn #216 lúc nộp
  01:13:35Z — chưa có reboot mới, chưa có dấu hiệu đóng băng. Theo dõi tiếp
  tới close-254 (T9-255).

## §8. Tự báo ghi phi-append — 0 lần trong cửa DECODE 254 (S1/D1/G1), 0 lần trong 3 cửa W1

- Đợt 253 (T9-253, đã báo): cửa DECODE (S1 20:48:06–20:51:11Z, G1
  20:51:11–20:51:27Z, D1 20:51:27–21:20:21Z): T9-253 0 file phi-append
  trong S1/D1/G1. W1 đợt 253: 0 cửa.
- Đợt 254: cửa DECODE QUAN SÁT ĐƯỢC (không dùng ước tính — ước tính
  S1 ~23:48:06Z SAI ~10 phút):
  - **S1 (smoke): 23:58:29–00:01:29Z** (nguồn T4-254 poll-t4.log:
    MO 23:58:29Z giữa poll #19 23:57:44Z flag=0 và #20 23:58:29Z flag=1;
    DONG giữa poll #23 00:00:44Z flag=1 và #24 00:01:29Z flag=0; dài
    ~180 s theo poll. Marker-watch T9: DECODE-MEASURING thấy lần đầu
    23:58:02Z, lần cuối 00:00:42Z — KHỚP).
  - **G1: ~00:01:29–00:02:13Z** (marker vắng 00:01:02–00:02:02Z theo
    watch 20 s; marker tạo lại 00:02:13Z theo mtime — ~44 s).
  - **D1 (driver): 00:02:13Z–~00:31:14Z** (marker từ 00:02:13Z tới
    thấy lần cuối 00:31:04Z, NONE đầu 00:31:24Z theo watch — ~29 phút,
    cùng mẫu D1 đợt 253; giờ đóng chính xác chờ P3-254/T2-254 xác nhận).
  - **W1 attempt 1: 23:53–23:56:38Z** (marker-t4 23:53, attempt-done
    23:56:38Z exit=0; class B T4: B1 ĐẠT, **B2 VI PHẠM (load1max 5,43)**).
    **W1 attempt 2: 00:33:54–00:36:00Z** (attempt-done 00:36:00Z
    exit=2; class B: load1max 1,38). **W1 attempt 3: bắt đầu ~00:36:02Z**
    (W1-ACTIVE mtime) — đang chạy lúc T9 kiểm 00:37:02Z; T4-254 chưa
    nộp LIMITS lúc T9 nộp — parent/T10 xác nhận chuỗi W1 + verdict
    ACQUIRED/hợp lệ từng attempt.
  **T9-254 0 file phi-append trong S1/D1/G1 và trong cả 3 cửa W1:**
  mọi lần ghi phi-append của T9-254 (copy kit 23:40:05Z, driver script
  23:40:16Z, START.txt ~23:40:40Z, script phân tích + .out 23:41:19Z)
  đều TRƯỚC cửa W1 đầu (23:53Z) và S1 (23:58:29Z); DRAFT-LIMITS viết
  vào /tmp, KHÔNG vào repo-1 hay round254-t9. Marker-watch
  (/tmp/t9-254-marker-watch*.log, poll 20 s từ 23:44:01Z) ghi nhận đủ
  các chuyển đổi marker.
  Kiểm `find round254-t9 -newermt S1 ! -newermt D1E` (S1 23:58:29Z–D1
  00:31:24Z): **TRỐNG**; kiểm 3 cửa W1 (W1a 23:53:00–23:56:38Z, W1b
  00:33:54–00:36:00Z, W1c 00:36:02–00:39:44Z): **TRỐNG cả 3** (chạy lúc
  00:47:52Z, gate CLEAR). Lưu ý phương pháp: find chỉ bắt file có mtime
  CUỐI trong cửa — các log daemon vẫn append sau cửa nên mtime nằm ngoài
  cửa; append cadence được MIỄN theo lệ đo lường đứng.
- Mọi lần ghi phi-append của T9-254 đều sau kiểm gate CLEAR: copy kit
  (23:40Z), START.txt (23:40:37Z), script phân tích + .out (23:41:19Z),
  DRAFT-LIMITS.md (00:47:52Z, sau khi D1 đóng + W1 attempt 3 xong, gate
  CLEAR), t9-254-windows.py + script phân tích 254 (00:48:44Z, gate
  CLEAR), freeze + .out frozen (01:11:56Z, gate CLEAR), LIMITS cuối
  (01:13:35Z, gate CLEAR). Append trong cửa: chỉ append
  cadence của sampler/b2watch/driver/live (MIỄN theo lệ đo lường đứng).
- Lớp đo đạc append theo cadence được miễn trừ theo lệ (p)-204..208
  (parent xác nhận miễn trừ; T9 không tự miễn thêm).

## §9. Nhật ký gate + daemon (T9-254)

- 23:35:51Z: đợt 254 mở (cron 06:35:51 +07 08/12); task tới 23:38:43Z;
  kiểm /proc — sampler/driver/b2watch/live T9-253 ĐÃ CHẾT (không còn pid
  3809–3812); boot hiện tại #216 (0253524d, btime 1796686484 = 23:34:44Z).
- 23:39:13Z: kiểm 7 marker — CLEAR (không marker). Xác minh neo parent-253
  (agg-253 68.196 B / `2668cb51` — KHỚP).
- 23:40:05Z: copy kit 253→254 (sampler.sh, b2watch.sh,
  sampler-autotrigger.py, probe-once.py, script phân tích, pin script).
- 23:40:16Z: adapt driver script → t9-254-driver.sh (open/mid/close-254,
  mid 01:10Z, close 02:30Z, marker round254-t4).
- 23:40:26–29Z: khởi động 4 daemon MỚI trên #216 bằng setsid nohup +
  đường dẫn tuyệt đối (sampler 5036, b2watch 5227, live 5435, driver
  5536) — cả 4 sống ngay lần đầu; driver bắn open-254 (enospc=4,
  headroom=0).
- 23:40:37Z: kiểm gate đủ 7 marker — CLEAR; viết START.txt.
- 23:41:19Z: chạy phân tích 253-đầy-đủ (pin215 + analyze main/live/b2) —
  TRƯỚC S1 ~23:48:06Z.
- 23:44:01Z: khởi động marker-watch (poll 20 s → /tmp, pid 16338;
  watch2 pid 39783 từ 00:24:44Z → /tmp/t9-254-marker-watch2.log).
- 23:53:02–23:56:22Z: W1-ACTIVE (attempt 1) — T9 không ghi gì.
- 23:58:02Z: DECODE-MEASURING xuất hiện (S1 mở; T4 poll: MO 23:58:29Z).
- 00:01:29Z: S1 đóng (T4 poll DONG 23:58:29–00:01:29Z); G1 tới 00:02:13Z.
- 00:02:13Z: DECODE-MEASURING tạo lại (D1 mở).
- 00:31:04–00:31:24Z: DECODE-MEASURING biến mất (D1 đóng).
- 00:33:54–00:36:00Z: W1 attempt 2 (done exit=2).
- 00:36:02Z: W1-ACTIVE tạo lại (attempt 3 bắt đầu) — đang chạy lúc kiểm
  00:37:02Z; gate CHƯA CLEAR.
- 00:47:43Z: kiểm gate đủ 7 marker — CLEAR (W1 attempt 3 done 00:39:44Z
  exit=0; không attempt 4); copy DRAFT-LIMITS.md vào round254-t9
  (00:47:52Z); kiểm find S1/D1 + 3 cửa W1: TRỐNG.
- 00:48:44Z: viết t9-254-windows.py (S1/D1/W1a/W1b/W1c thật) + script phân
  tích 254 — gate CLEAR.
- 01:10:12Z: driver bắn mid-254 (enospc=53, headroom=2) — bắn ĐÚNG 1 lần.
- 01:11:56Z: kiểm gate đủ 7 marker — CLEAR; kiểm /proc — 4 daemon pid
  5036/5227/5435/5536 ĐỀU SỐNG; boot #216 (0253524d).
- 01:11:56Z: đóng băng 3 log (ram-sampler / b2-spikes / live) thành
  *-FROZEN.log + FREEZE.txt; chạy phân tích 254-frozen (01:12:02Z).
- 01:13:35Z: kiểm gate đủ 7 marker — CLEAR; kiểm /proc lần cuối — 4 daemon
  pid 5036/5227/5435/5536 ĐỀU SỐNG; boot #216 (0253524d); viết LIMITS cuối
  + .done + paths.

## §10. File + đối chiếu

- `hidden_files/round254-t9/START.txt` — pid + START 4 daemon mới trên
  #216 + ghi chú bàn giao (T9-253 daemon chết theo reboot #35) + đóng băng
  #215.
- `hidden_files/round254-t9/t9-254-pin215.py` → `t9-254-pin215.out`
  (pin #215, log T9-253 đầy đủ trên #215).
- `hidden_files/round254-t9/t9-254-analyze-253full.out` (main 253 đầy đủ,
  165 mẫu) + `t9-254-live-analyze-253full.out` (live 253 đầy đủ, 162 mẫu)
  + `t9-254-b2-253full.out` (B2 #63 đầy đủ, 563 spike) — chạy từ script
  T9-251 (`t9-251-analyze.py`, `t9-251-live-analyze.py`,
  `t9-251-b2-analyze.py` + `t9-253-windows.py`, cửa S1/D1 đợt 253 theo
  T2-253 §8; W1: không có).
- `hidden_files/round254-t9/t9-254-analyze-254frozen.out` (main 254
  frozen, 92 mẫu) + `t9-254-live-analyze-254frozen.out` (live 254 frozen,
  92 mẫu) + `t9-254-b2-254frozen.out` (B2 #64 frozen, 296 spike) — chạy
  từ script T9-254 (`t9-254-analyze.py`, `t9-254-live-analyze.py`,
  `t9-254-b2-analyze.py` + `t9-254-windows.py`, cửa S1/D1/W1a/W1b/W1c đợt
  254 theo T4-254 poll-t4.log + marker-watch + mtime marker/done T4).
- Đếm lại độc lập bằng awk (phương pháp thứ hai, /tmp/t9-254-xcheck-
  253full.txt + /tmp/t9-254-xcheck-254frozen.txt): pin #215 (n=106/106,
  CEIL 16/16, maxbal 6.443.824/6.443.824, minavail 290.404/320.768, runs
  5/6/4/1 cả hai sampler) + B2 #63 (563; #214 289 / #215 274) + live #71
  (max 5.363.264 = 85,25% GUARD, consec≥GUARD tối đa 0) + RAM-min 253
  (290.404/320.768) + dips giữa run CEIL (96,90–99,39%) + RAM-min 254
  frozen (main n=92 min 163.772 maxbal 5.609.548; live n=92 min 156.960
  maxbal 5.468.084) + B2 #64 (296) + live #72 (max 3.314.672 = 52,69%
  GUARD, consec≥GUARD tối đa 0) — KHỚP TỪNG SỐ (xem §2/§3/§4/§5).
- **T5-254 đếm độc lập — CHỜ NỘP** (brief T5-254: pin #215; B2 #63/live
  #71/RAM-min 253 đầy đủ; Replay #215 FINAL). Parent/T10 xác nhận đối
  chiếu ở §14.2-254.
- T2-254 đối chiếu (chờ nộp): ENOSPC #214 FINAL (từ open-253 = 33);
  ENOSPC #215 (từ relaunch-253 = 0 + mid-253 = 23; close-253 KHÔNG ĐO
  ĐƯỢC); (m) #215 FINAL; DECODE 254 S1/D1/G1 (nguồn cửa cho §8).

## §11. Bàn giao T9-255 / T10-254

- close-254 02:30Z thuộc T9-255 (driver T9-254 vẫn chạy sau khi nộp cờ;
  done-flag đã đặt — bắn đúng 1 lần như mid-252/mid-253).
- Pin #215 chờ parent quyết FINAL ở §14.2-254 (T9 đề xuất GHIM — xem §3.1;
  caveat đuôi mù 548/551 s + balloon không dính liên tục).
- E-247: T9 đề xuất KHÔNG lần ghìm mới theo chuẩn ≥10 (tổng GIỮ 11) —
  parent xem xét cờ sát ngưỡng ở §4.3 (cửa sổ 22:50–23:10Z có là ghìm #12?).
- ENOSPC #214 FINAL + ENOSPC #215 → T2-254 (từ open-253 = 33; relaunch-253
  = 0 + mid-253 = 23). (m) #215 FINAL → T2-254.
- B2 #64 + live #72 + RAM-min 254 (đầy đủ) → T9-255/T5-255.
- W1 chuỗi → parent/T10 (T4-254 chưa nộp LIMITS lúc T9 nộp — parent/T10
  xác nhận chuỗi W1).
- Cell đóng băng TÁI DIỄN trên #215 (548/551 s) — T9-255 theo dõi tiếp
  trên #216 (sampler viết tới bao lâu trước khi boot chết).
- E-247 VẪN MỞ (tổng 11 chờ parent chấp nhận #11 trên #209); #213/#214:
  0 CEIL; #215: 16 CEIL/sampler (runs 5/6/4/1).
- Nợ đứng: mẫu 169.860 kB đợt 210 (live, #144) — parent quyết
  record-or-not; file oversize 6,4 MB đợt 204–253 chờ push (không thuộc
  T9). Chờ push sau 253: 622 batch / 2.862 entry / 2.692 đường dẫn /
  2.648 file mới (neo parent-253).
