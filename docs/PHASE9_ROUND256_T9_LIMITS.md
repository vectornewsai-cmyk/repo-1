# PHASE9_ROUND256_T9_LIMITS.md — T9-256 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 256** (đợt thứ 64 thực chạy theo hướng mới; Editing Core — tiếp 255).
Mở đợt: 05:35:51Z 08/12/2026 (12:35:51 +07). Hạn cứng: 08:35:51Z 08/12/2026.
**Nộp cờ lúc ~06:47Z (mốc nộp sớm 07:35:51Z; freeze 06:41:54Z; gate CLEAR).**

Nguồn quyết: aggregate-255 bản parent thật: **52.981 B / `f4cdeb44`,
§14.2 đầy đủ, ĐỢT SẠCH #36, tổng điền sẵn GIỮ 41,
(q) parent-255 = 45** (parent đóng 12:08 +07 08/12; T9-256 xác minh trực tiếp
trên đĩa lúc mở đợt: md5 khớp). r255 = 14/39/39/35; 204–255 =
649/2.941/2.761/2.717. Chờ push 204–255 = 649 batch / 2.941 entry / 2.761
đường dẫn / 2.717 file mới + 1 file oversize 6,4 MB
`benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
Mọi dữ kiện đợt 255 chỉ lấy từ log T9-255 trên đĩa + 13 file LIMITS đợt 255
+ brief T9-256 + bổ sung reboot #39 + đối chiếu T01-256 (T5-256/T2-256/T4-256
CHƯA NỘP lúc T9-256 nộp cờ — xem §10).
**CẤM TUYỆT ĐỐI đã tuân thủ: không viết aggregate-255, không viết §14.2-255,
không sửa MEMORY.md / HEARTBEAT.md, không tự xưng parent. KHÔNG push GitHub.
KHÔNG release/tag.**

## §0. Verdict

- **REBOOT #38 — ĐÍNH CHÍNH LỚN (bằng chứng trên đĩa): host #218 KHÔNG chết
  04:42:43Z.** Sampler + live + marker-watch T9-255 viết LIÊN TỤC (không khe,
  boot=2cea4bb9) tới **05:14:16–19Z** rồi cùng dừng trong 3 s (host bị thu hồi).
  #218 thực sống **03:41:04Z–~05:14:19Z ≈ 5.595 s** (không phải 3.699 s như
  brief/T01-256 ghi theo btime). Sự kiện 04:42:43Z là cell của agent chuyển
  sang #219; host đo đạc #218 vẫn chạy. Mọi phân tích pin #218 / RAM-min 255 /
  B2 #65 / live #73 dưới đây dùng mốc chết thực quan sát 05:14:19Z — parent
  quyết có chấp nhận mốc này không (xem §3/§7).
- **REBOOT #39 GIỮA ĐỢT 256 (~05:40:07Z, chưa ai báo trước khi T9-256 mở
  đợt): #219 chết ~05:40:07Z (btime #220 = 1796708407), sống ~3.444 s;
  #220 sinh ~05:40:07Z (boot_id c913aebb). Journal #219 ĐÃ MẤT.** Đợt 256 nay
  chạy trên #220. T9-256 KHÔNG spawn daemon nào trên #219 (spawn đầu
  05:43:44Z, đã trên #220) nên không có gì chết theo reboot này. T10-256b đã
  ghi nhận reboot #39 vào `round256-t10/cc256-status-open.md`.
- **Pin-cuối #218 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL; trường hợp
  BIÊN — xem §3.2).** Hồ sơ đầy đủ 92 mẫu/sampler trên #218
  (03:43:15–05:14:19Z): balloon chạm **ĐÚNG CEIL 6.443.824 kB 7 lần/sampler**
  (lần đầu tiên trong lịch sử vòng lặp — các đợt trước max 87,05%), TẤT CẢ
  lúc máy nhàn (load1 0,06–0,31); nhưng chuỗi liên tiếp dài nhất chỉ **2
  mẫu** (runs [2,1,2,2] ở cả hai sampler); mẫu cuối **96,29% CEIL, gap
  239.036 kB, đang LEO (+95.900 kB/phút cặp cuối)**; tái ghim ở tốc độ leo
  của chế độ drain (cặp cuối) cần **150 s >> mọi đuôi (0–60 s)**; burst cần
  0,60–0,65× burst-max #173. Caveat trình đủ ở §3.2: tái ghim ở max-rise
  toàn đợt (393.216 kB/phút, lúc D1 có tải) chỉ 36 s < đuôi off40 40/43 s —
  verdict MONG MANH theo khung off40, nhưng đuôi frame-nhất-quán (naive)
  chỉ 0/3 s (sampler viết tới sát lúc host chết) và tốc độ leo lúc chết là
  của chế độ drain, không phải max-rise D1. T5-256 đối chiếu (chưa nộp lúc
  này).
- **Pin #219: KHÔNG CÓ SỐ LIỆU SAMPLER T9** (không sampler nào từng chạy trên
  #219 — daemon T9-256 spawn trên #220). Chỉ có snapshot đơn của T01-256:
  balloon **6.215.948 kB (96,46% CEIL, gap 227.876 kB)** @05:39:37Z,
  MemAvailable 508.808 kB. T9 KHÔNG tự phán pin #219 — T5-256/parent quyết
  từ snapshot T01 + dữ liệu T5 (nếu có).
- **Pin #220: CHƯA PHÁN** (boot còn sống; sampler T9-256 đang đo từ
  05:43:44Z; balloon max tới freeze 5.550.320 = 86,15% CEIL, xa trần).
- **E-247: KHÔNG có lần ghìm mới trên #218 (chuỗi CEIL dài nhất 2 < 10)
  và KHÔNG có trên #220 (0 mẫu CEIL). Tổng ghìm GIỮ 11.** E-247 VẪN MỞ —
  T9 không tự đóng. Lưu ý: 7 lần chạm CEIL trên #218 là lần đầu tiên
  balloon DÍNH đúng trần — nhưng chuẩn ≥10 mẫu liên tiếp (tiền lệ #187/#194/
  #195; #212 run n=4 và #215 run max 6 đều KHÔNG tính) KHÔNG đạt.
- **RAM-min đợt 255 (ĐẦY ĐỦ, 155 mẫu/sampler — THAY THẾ số frozen parent-255
  đã dùng) = 249.112 kB main / 286.808 kB live** — KHÔNG kỷ lục (kỷ lục đứng
  156.960 kB live đợt 254; main thấp nhất 163.772 kB). Frozen lúc nộp
  (522.716/490.572) đã LỖI THỜI: 63 mẫu/sampler sau freeze hạ min xuống
  249.112 @04:56:19Z main (bal ĐÚNG CEIL, load1 0,25) / 286.808 @05:01:16Z
  live (bal ĐÚNG CEIL, load1 0,21). Xem §2.
- **B2 #65 (đợt 255, ĐẦY ĐỦ) = 441 spike** (frozen 406 + 35 sau freeze,
  đều 04:11:49–04:24:15Z trên #218; spike cuối 04:24:15Z — sau đó tải < 3,0
  tới lúc host #218 bị thu hồi 05:14:19Z). **Live-check #73 (đợt 255, đầy
  đủ) = KHÔNG ĐẠT** (155 mẫu; max 3.698.576 kB = 58,79% GUARD, **0 lần chạm
  GUARD**; tổng live = 7.575 + 155 = **7.730**). Birefnet 255 đầy đủ:
  0 WOULD-FIRE, tổng FIRE giữ 2.
- **RAM-min đợt 256 (frozen lúc nộp) = 415.120 kB main / 397.512 kB live**
  — KHÔNG kỷ lục (cả hai đều cao hơn kỷ lục đứng; xem §2).
- **B2 #66 (đợt 256, frozen lúc nộp) = 326 spike** (đầu 05:43:45Z, cuối
  06:41:34Z; load1 max watcher 11,91 — cao nhất từ trước tới nay trong
  một cửa S1: S1 load1max 11,91 do replay/apt trên boot #220 mới chồng lên
  S1). **Live-check #74 (đợt 256, frozen lúc nộp) = KHÔNG ĐẠT** (59 mẫu;
  max 5.625.976 kB = 89,42% GUARD, **0 lần chạm GUARD**; tổng live = 7.730 +
  59 = **7.789**). Birefnet 256 frozen: 0 WOULD-FIRE, tổng FIRE giữ 2.
- **ENOSPC close-255 = KHÔNG CÓ ĐIỂM ĐO — DRIVER CHẾT ~05:14:19Z** (cùng
  lúc host #218 bị thu hồi), trước mốc close 05:30Z; journal #218 đã mất.
  **ENOSPC #218 → T2-256** (từ relaunch-255 = 1 + mid-255 = 16 + T56:
  1 @03:44:05Z → 10 @03:55:14Z → 13 @04:05:57Z; close-255 KHÔNG ĐO ĐƯỢC).
  **ENOSPC #219 → T2-256** (từ T01-256: 3 lần @05:39:30Z, dòng đầu
  05:37:10Z; #219 chết 05:40:07Z nên không có điểm close; journal #219 đã
  mất). **ENOSPC #220 mở: open-256 = 0** @05:44:06Z (headroom 0, ceiling
  64.256); mid-256 ~07:10Z, close-256 ~08:30Z (driver T9-256 vẫn chạy).
- **Cell đóng băng KHÔNG TÁI DIỄN trên #218** (sampler viết tới 05:14:19Z,
  đuôi naive 0/3 s — host chết là thu hồi, không phải đóng băng) **và
  CHƯA CÓ dấu hiệu trên #220** (59 mẫu, max gap 61 s). Trên #219: KHÔNG
  CÓ DỮ LIỆU (không sampler).
- **DECODE 256 (quan sát qua marker-watch 20 s; poller T4-256 DỪNG ở poll
  #10 05:48:30Z): S1 05:48:30–05:52:29Z, G1 05:52:29–05:52:49Z (~20 s),
  D1 05:52:49–06:41:52Z (~2.943 s)** — D1 dài hơn đợt 255 (~2.319 s).
  **W1 đợt 256: CHƯA CÓ lượt nào tới lúc nộp** (0 dòng W1-ACTIVE trong
  marker-watch; T4-256 chưa nộp).
- **T9 tự báo 0 lần ghi phi-append trong cửa DECODE 256 (S1/D1/G1)** — chỉ
  có log append-cadence được miễn (b2-spikes.log, mtime 06:41:34Z = spike
  cuối trong D1 — xem §8). W1: chưa có cửa nào nên không có gì để báo.

## §1. Sampler — 255 (đầy đủ): 155 main / 155 live; 256 (frozen): 59 main / 59 live

- **255 đầy đủ (log T9-255, KHÔNG phải FROZEN): 155 main / 155 live**
  (02:39:30Z–05:14:19Z / 02:39:30Z–05:14:16Z). Hai boot: #217 (379e674f)
  63 main / 63 live; #218 (2cea4bb9) 92 main / 92 live.
  - Khe mù đầu đợt 255: sampler 3m39s (02:35:51→02:39:30Z); b2watch
    ~3m40s; live/driver ~3m39/40s.
  - Khe mù reboot #37: sampler 100 s (03:41:35→03:43:15Z); live 105 s
    (03:41:31→03:43:16Z).
  - **KHÔNG CÓ khe nào ở 04:42:43Z** (reboot #38 theo btime): sampler +
    live viết liên tục qua mốc này, boot= vẫn 2cea4bb9 — bằng chứng host
    #218 không chết lúc đó. Top gaps: main 100 s (#37) rồi 61 s; live
    105 s (#37) rồi 61 s.
  - Khe mù cuối đợt 255 (05:14:19–05:35:51Z, trên #219): **KHÔNG có
    daemon T9 nào chạy** — host #218 bị thu hồi 05:14:19Z, T9-256 mở
    05:43:44Z trên #220. Đoạn này KHÔNG quan sát được: B2 #65 / live #73 /
    RAM-min 255 "đầy đủ" = quan sát được trên #217/#218; 21 phút cuối cửa
    sổ đợt 255 là mù.
- **255 daemon (T9-255, lần 2 trên #218):** sampler pid 3335 (START
  03:43:15Z), b2watch pid 3336 (03:43:15Z), autotrigger-live pid 3337
  (03:43:16Z, --dry-run), driver-b pid 3338 (03:43:15Z), marker-watch pid
  3339 (03:43:15Z). Sampler + live + marker-watch SỐNG tới 05:14:16–19Z
  (không chết theo reboot #38 như brief tưởng); driver-b CHẾT trước
  05:30Z (không bắn close-255); b2watch không xác định được liveness sau
  spike cuối 04:24:15Z (tải < 3,0 sau đó — không spike nào được sinh ra
  dù watcher còn sống hay đã chết).
- **256 daemon (T9-256, trên #220 c913aebb):** sampler pid **8042** (START
  05:43:44Z), b2watch pid **8064** (05:43:45Z), autotrigger-live pid
  **8106** (05:43:46Z, --dry-run), marker-watch pid **8197** (05:43:48Z),
  driver pid **8792** (START 05:44:06Z — driver đầu pid 8168 bị kill vì
  script còn tag sai relaunch-255/mid-255/close-255; đã sửa thành
  open-256/mid-256/close-256/postboot-256 rồi khởi động lại; probe
  "relaunch-255 05:43:48Z enospc=0" giữ lại trong driver.out làm bằng
  chứng — điểm mở trùng, cùng boot #220, enospc=0). Khởi động bằng setsid
  nohup + đường dẫn tuyệt đối — cả 5 sống ngay lần đầu. Kiểm /proc lúc
  06:41:54Z (freeze) và 06:45:10Z: 5 process ĐỀU SỐNG; boot #220.
- **256 frozen (log T9-256, FREEZE.txt 06:41:54Z): 59 main / 59 live**
  (05:43:44Z–06:41:49Z / 05:43:46Z–06:41:47Z). Toàn bộ trên #220. Max gap
  61 s — KHÔNG khe.
- **Khe mù đầu đợt 256:** sampler từ 05:43:44Z (đợt mở 05:35:51Z —
  7m53s, gồm reboot #39 ~05:40:07Z); b2watch từ ~05:43:45Z; live/driver
  từ 05:43:46Z/05:44:06Z. Trong khe này: T01-256 đo balloon #219
  6.215.948 kB @05:39:37Z (không có sampler T9 nào chạy — xem §3.3).

## §2. RAM-min — 255 đầy đủ + 256 frozen lúc nộp

- **RAM-min đợt 255 (ĐẦY ĐỦ, 155 mẫu/sampler) = 249.112 kB main /
  286.808 kB live** — KHÔNG kỷ lục (live cao hơn kỷ lục đứng 156.960 kB
  đợt 254 là 129.848 kB; main cao hơn main thấp nhất 163.772 kB là
  85.340 kB). **THAY THẾ số frozen parent-255 đã dùng (522.716/490.572)** —
  63 mẫu/sampler sau freeze hạ min xuống sâu: main −273.604 kB, live
  −203.764 kB.
  - Main: 249.112 @04:56:19Z (#218, bal **ĐÚNG CEIL 6.443.824**, load1
    0,25, swapfree 539.108). Live: 286.808 @05:01:16Z (#218, bal **ĐÚNG
    CEIL 6.443.824**, load1 0,21).
  - Theo boot — main: #217 min 522.716 @03:03:32Z / #218 min 249.112
    @04:56:19Z. Live: #217 min 490.572 @03:01:30Z / #218 min 286.808
    @05:01:16Z.
  - Toàn đợt 255 đầy đủ (155 main / 155 live): mean avail 1.334.169 main
    / 1.350.077 live; gateA 85/155 main, 85/155 live; <512k: 23 main /
    23 live; <300k: 1 main / 1 live; bal≥6M: 29/29; CEIL: 7/7; bal==0: 0.
  - Max avail: main 3.701.064 @03:49:16Z (#218, 58,84% GUARD); live
    3.698.576 @03:49:16Z (#218, 58,79% GUARD).
  - RAM<512k bands (main): 04:30:17–04:31:18Z n=2; 04:43:18–04:44:18Z
    n=2; 04:47:18–04:50:18Z n=4; 04:52:19–05:05:19Z n=14; 05:14:19Z n=1
    (live: 03:01:30Z n=1 trên #217; 04:31:16Z n=1; 04:43:16–04:44:16Z
    n=2; 04:46:16–04:50:16Z n=5; 04:52:16Z n=1; 04:54:16–05:05:16Z n=12).
    Toàn bộ band <512k nằm TRONG cửa sổ drain 04:30–05:14Z trên #218
    (balloon ≥6M, máy nhàn) — không mẫu nào trong D1/S1.
  - Caveat: (i) cả hai min đều là mẫu ĐƠN LẺ (band n=1 cho live-min,
    nhưng main-min nằm trong band n=14) dưới tải nhẹ (load1 0,21–0,25,
    máy nhàn, balloon DÍNH trần) — khác mẫu kỷ lục 254 (dip dưới tải
    D1); (ii) đoạn 05:14:19–05:35:51Z là mù — min "đầy đủ" chỉ tính trên
    phần quan sát được; (iii) KHÔNG kỷ lục nên không cần đối chiếu kỷ
    lục. KHỚP đếm lại độc lập bằng python (phương pháp thứ hai): main
    n=155 min 249.112 maxbal 6.443.824; live n=155 min 286.808 — KHỚP
    TỪNG SỐ.
- **RAM-min đợt 256 (frozen lúc nộp 06:41:54Z) = 415.120 kB main /
  397.512 kB live** — KHÔNG kỷ lục (main cao hơn kỷ lục main thấp nhất
  163.772 là 251.348 kB; live cao hơn kỷ lục đứng 163.380 là 234.132 kB
  và cao hơn đề xuất mới 156.960 là 240.552 kB).
  - Main: 415.120 @06:29:48Z (#220, bal 5.149.544, load1 5,86, swapfree
    517.956). Live: 397.512 @06:29:47Z (#220, bal 5.149.544, load1 5,50).
    Cả hai min cùng một phút, cùng balloon — dip THẬT trong D1 (load1
    ~5,5–5,9), hai sampler khớp sát (chênh 17.608 kB).
  - Toàn đợt 256 tới freeze (59 main / 59 live): mean avail 2.351.719
    main / 2.336.031 live; gateA 50/59 main, 50/59 live; <512k: 1 main /
    1 live (band n=1 @06:29:48/47Z); <300k: 0; bal≥6M: 0; CEIL: 0;
    bal==0: 0.
  - Max avail: main 5.695.224 @05:48:45Z (#220, 90,52% GUARD — boot mới,
    balloon mới 761.820); live 5.625.976 @05:48:46Z (#220, 89,42% GUARD).
  - Caveat: live min là mẫu ĐƠN LẺ (band n=1) dưới tải D1 (load1 5,50);
    KHÔNG kỷ lục nên không cần đối chiếu kỷ lục. KHỚP đếm lại độc lập
    bằng python (phương pháp thứ hai): main n=59 min 415.120; live n=59
    min 397.512 — KHỚP TỪNG SỐ. T5-256 đối chiếu (chưa nộp lúc này).

## §3. Pin — #218 KHÔNG GHIM (đề xuất, trường hợp biên); #219 KHÔNG CÓ SỐ LIỆU; #220 CHƯA PHÁN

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

### 3.1 Pin-cuối #218 — KHÔNG GHIM — ĐỀ XUẤT (trường hợp biên)

- Nguồn: log T9-255 main + live trên #218 (n=92/92, 03:43:15–05:14:19Z
  / 03:43:16–05:14:16Z) — ĐẦY ĐỦ từ lúc sampler tái khởi động tới lúc host
  bị thu hồi (chỉ mù 131 s đầu đời + KHÔNG có đuôi đóng băng). Script
  `t9-256-pin218.py` → `t9-256-pin218.out` (xem §10). Đếm lại độc lập
  bằng python (phương pháp thứ hai, từ log gốc): n=92/92, CEIL 7/7,
  maxbal 6.443.824/6.443.824, minavail 249.112/286.808, runs [2,1,2,2] —
  KHỚP TỪNG SỐ. T5-256 đối chiếu (chưa nộp lúc này).
- **Mốc chết dùng cho phân tích: 05:14:19Z (quan sát — mẫu cuối của
  sampler, cùng khung đồng hồ tường với toàn bộ log).** Khung btime
  (chết 04:42:43Z) KHÔNG dùng được cho pin #218: sampler chứng minh host
  còn sống sau mốc đó 31 phút; đuôi naive trong khung btime sẽ là ÂM
  (~−1.876 s). Parent quyết có chấp nhận mốc chết quan sát này không —
  nếu parent giữ mốc btime 04:42:43Z thì phân tích pin #218 phải cắt ở
  mẫu 04:42:18/16Z (bal 6.252.200 = 97,02% CEIL, đang leo) và verdict sẽ
  khác (xem caveat (iii) dưới).
- Số liệu (cả hai sampler KHỚP từng số balloon):

| | T9-255 main | T9-255 live |
|---|---|---|
| n / khoảng | 92, 03:43:15–05:14:19Z | 92, 03:43:16–05:14:16Z |
| CEIL-samples | 7 | 7 |
| maxbal | 6.443.824 (**100,00%**) | 6.443.824 (**100,00%**) |
| minavail | 249.112 @04:56:19Z | 286.808 @05:01:16Z |
| first | 03:43:15Z bal 3.458.980 avail 1.926.680 load1 5,20 | 03:43:16Z bal 3.458.980 avail 1.935.524 load1 5,20 |
| last | **05:14:19Z bal 6.204.788 (96,29%) avail 464.520 load1 0,11 gap 239.036** | **05:14:16Z bal 6.204.788 (96,29%) avail 504.068 load1 0,11 gap 239.036** |
| max-rise | 393.216 kB/phút (03:49:16→03:50:16Z) | 393.216 kB/phút (03:49:16→03:50:16Z) |
| max-fall | −959.876 kB/phút (03:43:15→03:44:15Z) | −959.876 kB/phút (03:43:16→03:44:16Z) |
| last-pair-rise | **+95.900 kB/phút (ĐANG LEO)** | **+95.900 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **0 / 33 / 40 s** | **3 / 36 / 43 s** |
| tái ghim (max-rise) | **36 s (0,9× đuôi off40)** | **36 s (0,8× đuôi off40)** |
| tái ghim (last-pair-rise) | 150 s | 150 s |
| burst cần / burst-max #173 | **5.975,9 kB/s = 0,65×** | **5.559,0 kB/s = 0,60×** |
| bal≥6M | 29 | 29 |
| CEIL runs | [2, 1, 2, 2] | [2, 1, 2, 2] |

- UNION n=184, CEIL-samples=14, maxbal=6.443.824, minavail=249.112.
- Đầu đời mù ~98/99 s (sinh 03:41:04Z → mẫu đầu 03:43:15/16Z;
  wall-corrected) — không ảnh hưởng pin-cuối (chỉ xét cuối đời, tiền lệ
  #208).
- Diễn biến cuối đời: balloon CHẠM CEIL 7 lần trong cửa sổ drain
  04:49–05:05Z (04:49:18Z, 04:50:18Z, 04:56:19Z, 04:59:19Z, 05:00:19Z,
  05:04:19Z, 05:05:19Z — main; live cùng các phút, lệch 2–3 s), rồi XÌ
  về 5.623.736 (87,27%) lúc 05:09:19Z, rồi LEO ĐỀU trở lại trong 6 mẫu
  cuối: 05:09:19Z 5.623.736 → 05:10:19Z 5.759.344 → 05:11:19Z 5.888.476
  → 05:12:19Z 6.003.160 → 05:13:19Z 6.108.888 → 05:14:19Z 6.204.788
  (96,29%) — leo ~+96–116k/phút, avail rơi 958.692 → 464.520. Balloon
  ĐANG LEO về trần lúc host bị thu hồi, nhưng CHƯA chạm lại trần.
- Áp tiêu chí: (C1) mẫu cuối **dưới CEIL với gap 239.036 kB** (96,29%)
  ở CẢ HAI sampler — hướng KHÔNG GHIM, nhưng gap NHỎ và đang leo (yếu
  hơn #216: gap 892.088 kB; yếu hơn hẳn #217: gap 4.041.472 kB, đang xì).
  (C2) tái ghim ở **max-rise 36 s < đuôi off40 40/43 s** (hệ số 0,9×/
  0,8×) — KHÔNG ĐẠT tiêu chí này; nhưng tái ghim ở **tốc độ leo của chế
  độ drain (cặp cuối +95.900 kB/phút) = 150 s >> mọi đuôi (0–60 s)** —
  ĐẠT. Max-rise 393.216 kB/phút xuất phát từ lúc D1 có tải (03:49–03:50Z,
  load1 ~5–6), KHÔNG phải chế độ drain lúc chết (load1 0,11). (C3) burst
  cần 0,65×/0,60× burst-max — DƯỚI 1,0×, không ủng hộ KHÔNG GHIM. (C4)
  verdict ĐẢO CHIỀU theo khung: naive (đuôi 0/3 s) → KHÔNG GHIM vững
  (tái ghim 36 s > đuôi); off40 (đuôi 40/43 s) → GHIM-leaning (tái ghim
  36 s < đuôi) — **MONG MANH**.
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.** Lý do chính: (i) mẫu cuối
  DƯỚI trần (96,29%, gap 239.036 kB) — câu hỏi pin-cuối là "có DÍNH trần
  lúc chết không" và đáp án là KHÔNG; (ii) ở tốc độ leo ĐANG DIỄN RA lúc
  chết (+95.900 kB/phút, và ~+116k/phút trung bình 6 mẫu cuối), cần 150 s
  mới chạm lại trần, trong khi host chết trong vòng 0–60 s sau mẫu cuối
  (mẫu tiếp theo 05:15:19Z không bao giờ tới); (iii) balloon chạm trần
  nhưng KHÔNG BAO GIỜ DÍNH: chuỗi dài nhất 2 mẫu, xa dưới ngưỡng ghìm
  ≥10 — khác hẳn mẫu pin #215 (16 mẫu CEIL, runs [5,6,4,1], mẫu cuối
  ĐÚNG CEIL) mà parent đã phán KĐDK.
- Caveat trình đủ: (i) **đây là trường hợp biên nhất từ trước tới nay**:
  lần đầu tiên balloon chạm ĐÚNG 100,00% CEIL (7 lần/sampler), gap cuối
  chỉ 239.036 kB, đang leo đều, burst cần chỉ 0,60–0,65× kỷ lục — nếu
  parent thấy (C2)/(C3) theo khung off40 nặng hơn (C1), verdict KĐDK
  cũng có cơ sở (tiền lệ #215: T9 GHIM vs T5 KĐDK, parent phán KĐDK);
  T9 trình cả hai mặt, không giấu mặt nào; (ii) **mốc chết 05:14:19Z là
  quan sát, không phải btime** — nếu parent giữ mốc btime 04:42:43Z,
  hồ sơ pin #218 phải cắt ở mẫu 04:42:18/16Z (bal 6.252.200 = 97,02%,
  gap 191.624 kB, đang leo +95.760 kB/phút; tái ghim max-rise 29 s) và
  7 lần chạm CEIL 04:49–05:05Z sẽ NẰM NGOÀI cửa sổ #218 (thuộc về "sau
  khi chết" theo khung btime) — T9 cho rằng cắt như vậy là SAI vì
  sampler chứng minh host còn sống, nhưng parent quyết khung nào; (iii)
  đầu đời mù 131 s — không ảnh hưởng pin-cuối.

### 3.2 Pin #219 — KHÔNG CÓ SỐ LIỆU SAMPLER T9

- Không sampler T9 nào từng chạy trên #219 (boot sống 04:42:43Z–
  ~05:40:07Z; T9-255 daemon trên #218, T9-256 daemon trên #220). Hồ sơ
  duy nhất: snapshot T01-256 @05:39:37Z — balloon **6.215.948 kB
  (96,46% CEIL, gap 227.876 kB)**, MemAvailable 508.808 kB, lúc 14 luồng
  đợt 256 đã chạy ~5 phút. Balloon sát trần nhưng KHÔNG chạm CEIL tại
  thời điểm đo; 30 s sau (05:40:07Z) boot chết. Không đủ dữ kiện để T9
  phán — **T5-256/parent quyết từ snapshot T01 + dữ liệu T5 (nếu có)**.
  T9 không tự phán pin #219.

### 3.3 Pin #220 — CHƯA PHÁN (boot còn sống)

- Sampler T9-256 đo từ 05:43:44Z (59 mẫu/sampler tới freeze): balloon max
  5.550.320 (86,15% CEIL), CEIL 0, đang dao động 4,4–5,6M trong D1. Pin
  #220 thuộc T9-257 (sau khi #220 chết) — parent không phán lúc này.

### 3.4 Pin #217 — parent-255 đã phán FINAL = KHÔNG GHIM (T9-255 đề xuất;
xem §14.2-255). Pin #216 — parent-254 đã phán FINAL = KHÔNG GHIM.

## §4. E-247 — KHÔNG có lần ghìm mới trên #218 và #220; VẪN MỞ (tổng GIỮ 11)

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze; #195 = 33 lúc
  freeze. Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc); #196 (0 CEIL,
  max 99,38%); #212 run n=4 (dưới ngưỡng ≥10 — parent (f)-252 KHÔNG GHIM);
  #215 run dài nhất 6 < 10 (parent-254 KHÔNG tính cửa sổ 22:50–23:10Z là
  ghìm #12).

### 4.1 Trên #218 — KHÔNG có lần ghìm mới (nhưng chạm trần lần đầu)

- **7 mẫu CEIL/sampler trong 92 mẫu; max 100,00% CEIL** — balloon DÍNH
  đúng trần lần đầu tiên trong lịch sử vòng lặp (các đợt trước max 87,05%
  trên #216, 86,89% trên #217). Các lần chạm: main 04:49:18Z, 04:50:18Z,
  04:56:19Z, 04:59:19Z, 05:00:19Z, 05:04:19Z, 05:05:19Z; live cùng các
  phút (04:49:16Z, 04:50:16Z, 04:56:16Z, 05:00:16Z, 05:01:16Z, 05:04:16Z,
  05:05:16Z). TẤT CẢ lúc máy nhàn (load1 0,06–0,31) — điều kiện "nhàn"
  ĐẠT, nhưng chuỗi liên tiếp dài nhất chỉ **2 mẫu** (runs [2,1,2,2] ở
  cả hai sampler), xa dưới ngưỡng ≥10. **Không lần ghìm mới trên #218.**
  Lưu ý: hai sampler không đồng bộ tuyệt đối ở các lần chạm (main có
  04:59:19Z, live có 05:01:16Z thay vào đó) — balloon dao động quanh
  trần chứ không DÍNH lì ở đó.

### 4.2 Trên #220 — KHÔNG có lần ghìm mới

- **0 mẫu CEIL trong 59 mẫu/sampler; max 86,15% CEIL** — chưa chạm trần
  lần nào. Không lần ghìm mới trên #220.

### 4.3 Trên #219 — KHÔNG CÓ DỮ LIỆU (không sampler)

- Chỉ có snapshot T01-256 @05:39:37Z: balloon 96,46% CEIL — dưới trần,
  một điểm duy nhất. Không đủ để kết luận ghìm hay không.

- **Tổng lần ghìm GIỮ 11.** E-247 VẪN MỞ — T9 không tự đóng.
- T5-256 đối chiếu cho #218 (chưa nộp lúc này).

## §5. B2 #65 (đợt 255, hoàn chỉnh) + B2 #66 (đợt 256, frozen) + live-check #73/#74 + birefnet

- **B2 #65 (đợt 255, cửa sổ quan sát được [02:39:30Z, 05:14:19Z]):
  441 spike** (frozen 406 + 35 sau freeze, tất cả 04:11:49–04:24:15Z trên
  #218; spike đầu 02:39:36Z, cuối 04:24:15Z — không spike nào sau
  04:24:15Z: tải < 3,0 suốt tới lúc host #218 bị thu hồi 05:14:19Z;
  b2watch liveness sau 04:24:15Z không chứng minh được từ chính log
  spike, nhưng sampler chứng minh cell còn sống tới ~05:14:19Z).
- Theo giờ (#65): 02:xx **121**, 03:xx **251**, 04:xx **69** (frozen 34 +
  35 sau freeze).
- Theo top comm (#65): chrome **240**, MainThread **51**, hatch **51**,
  WebKitWebProces **34**, python3 **30**, ffmpeg **15**, apt-get **8**,
  grep **4**, privsep-test-fu **3**, find **2**, dpkg-query **1**, stat
  **1**, dpkg **1**. `ps still top` = 0.
- Theo boot (#65): **#217 344**, **#218 97** (tổng 441 — KHỚP).
- Sau freeze (+35 spike, tất cả 04:11:49–04:24:15Z trên #218): chrome
  +15, MainThread +4, WebKitWebProces +16 — các comm còn lại KHÔNG đổi
  (hatch 51, python3 30, ffmpeg 15, apt-get 8, grep 4, privsep-test-fu
  3, find 2, dpkg-query 1, stat 1, dpkg 1). Chênh lệch do thời điểm
  freeze, KHÔNG phải mâu thuẫn phương pháp (tiền lệ B2 #63: 492 vs 504;
  B2 #64: 296 vs 309).
- Dòng apt: **23 dòng, TẤT CẢ trên #216** — không đổi so với frozen
  (0 dòng apt sau freeze T9 04:11:49Z — số 23 là số cuối; xem T9-255 §5).
  Top-comm apt-get = 8 (chỉ tính lần apt-get đứng đầu snapshot).
- Trong cửa DECODE đợt 255 (b2watch): S1 **34 spike, load1max 5,79**,
  top chrome 23 / hatch 11; D1 **195 spike, load1max 6,48**, top chrome
  161 / hatch 33 / privsep-test-fu 1. W1 đợt 255 (b2watch): W1a **0
  spike** — KHỚP T4-255.
- Caveat: (i) đầu đợt mù (sampler 3m39s; b2watch ~3m40s); (ii) khe reboot
  #37 (sampler 100 s, b2watch ~3m); (iii) đoạn 05:14:19–05:35:51Z trên
  #219 là mù (không b2watch) — 441 là số spike QUAN SÁT ĐƯỢC trên
  #217/#218; (iv) 35 spike sau freeze KHÔNG thay đổi các cửa S1/D1/W1
  (đều ngoài cửa).
- **T5-256 đối chiếu B2 #65 (chưa nộp lúc này).**
- **Live-check #73 (đợt 255, đầy đủ): KHÔNG ĐẠT.** Live 155 mẫu trong
  cửa sổ đợt 255 (frozen 92 + sau freeze 63, 02:39:30–05:14:16Z; #217 63 +
  #218 92); max avail 3.698.576 kB (@03:49:16Z) = 58,79% GUARD. **0/155
  mẫu ≥ GUARD** (consec tối đa 0 — kiểm bằng awk) nên **KHÔNG đủ 2 liên
  tiếp để WOULD-FIRE**. Tổng live = 7.575 + 155 = **7.730**. Chênh lệch
  với T9-255 frozen (92 mẫu / tổng 7.667): **+63 mẫu** sau freeze — chênh
  do thời điểm freeze.
  Caveat: live 02:35:51–02:39:30Z không quan sát được (khe mù đầu đợt
  3m40s) + khe reboot #37 (105 s) + đoạn 05:14:19–05:35:51Z trên #219 là
  mù — 155 là số mẫu QUAN SÁT ĐƯỢC.
- **Birefnet (đợt 255, đầy đủ): 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round255-t9/`; 155/155
  mẫu live đợt 255 đều `trigger=watch consec=0` — kiểm trực tiếp bằng
  grep: 0 dòng `consec=1`, 0 dòng `consec=2`).
- **B2 #66 (đợt 256, frozen lúc nộp 06:41:54Z) = 326 spike** (log T9-256
  `b2-spikes-FROZEN.log`; spike đầu 05:43:45Z, cuối 06:41:34Z; load1 max
  watcher 11,91).
- Theo giờ (#66): 05:xx **137**, 06:xx **189**.
- Theo top comm (#66): chrome **173**, hatch **65**, grep **42**,
  MainThread **25**, apt-get **13**, ffmpeg **3**, privsep-test-fu **3**,
  dpkg **2**. `ps still top` = 0.
- Theo boot (#66): **#220 326** (tổng 326 — KHỚP).
- Dòng apt-get trong snapshot: **100** (top-comm apt-get = 13).
- Trong cửa DECODE đợt 256 (b2watch): S1 **47 spike, load1max 11,91**,
  top chrome 26 / apt-get 11 / grep 9 — load1max S1 cao nhất từ trước
  tới nay (replay/apt trên boot #220 mới chồng lên S1; sampler load1max
  S1 11,76 KHỚP); D1 **241 spike, load1max 9,66**, top chrome 145 /
  hatch 64 / grep 29. W1 đợt 256 (b2watch): **CHƯA CÓ lượt nào**.
- Caveat: (i) đầu đợt mù (sampler 7m53s — gồm reboot #39; b2watch
  ~7m54s); (ii) 326 là số spike QUAN SÁT ĐƯỢC tới freeze; cửa sổ đợt
  256 còn chạy tới 08:35:51Z nên B2 #66 đầy đủ thuộc T9-257.
- **Live-check #74 (đợt 256, frozen lúc nộp) = KHÔNG ĐẠT.** Live 59 mẫu
  tới freeze (05:43:46–06:41:47Z; toàn bộ #220); max avail 5.625.976
  kB (@05:48:46Z, #220) = 89,42% GUARD. **0/59 mẫu ≥ GUARD** (consec tối
  đa 0 — kiểm bằng awk) nên **KHÔNG đủ 2 liên tiếp**. Tổng live = 7.730 +
  59 = **7.789**. Lưu ý: max avail 89,42% GUARD là CAO NHẤT từ trước
  tới nay trong một live-check (boot mới, balloon mới 761.820 kB lúc
  05:48:46Z) — nhưng vẫn 0 lần chạm GUARD.
  Caveat: live 05:35:51–05:43:46Z không quan sát được (khe mù đầu đợt
  7m55s, gồm reboot #39) — 59 là số mẫu QUAN SÁT ĐƯỢC tới freeze; cửa
  sổ đợt 256 còn chạy nên live #74 đầy đủ thuộc T9-257.
- **Birefnet (đợt 256, frozen lúc nộp): 0 WOULD-FIRE, tổng FIRE giữ 2**
  (không có `birefnet-trigger.log` trong `autotrigger-live/round256-t9/`;
  59/59 mẫu live đợt 256 tới freeze đều `trigger=watch consec=0` — kiểm
  trực tiếp bằng grep: 0 dòng `consec=1`, 0 dòng `consec=2`).

## §6. ENOSPC — driver T9 (cho T2-256)

- `driver.out` (T9-255, lần 2 trên #218 — driver chết ~05:14:19Z):
  relaunch-255 03:43:16Z (#218): enospc **1**; mid-255 04:10:17Z (#218):
  enospc **16** (bắn ĐÚNG 1 lần — done-flag; headroom **0**);
  **close-255 05:30Z: KHÔNG BẮN — driver đã chết ~05:14:19Z (cùng lúc
  host #218 bị thu hồi), trước mốc close 11 phút.** Không có dòng
  "driver done" trong driver.out; không có dòng "REBOOT detected" (host
  không reboot — bị thu hồi; driver chết cùng host).
- **ENOSPC close-255 05:30Z = KHÔNG ĐO ĐƯỢC.** (i) Driver T9-255 chết
  ~05:14:19Z trước mốc close (sampler + live + marker-watch cùng dừng
  05:14:16–19Z — bằng chứng host-level, xem §7). (ii) Journal volatile:
  `journalctl --list-boots` lúc T9-256 mở đợt chỉ liệt kê #219
  (99a7080d), sau reboot #39 chỉ còn #220 (c913aebb) — nhật ký boot #218
  ĐÃ MẤT. (iii) Grep toàn bộ `hidden_files/round255-t9/` +
  `repo-1/benchmarks/`: không file nào khác ghi "No space left on device"
  sau 04:10:17Z (chỉ driver script + DRAFT nhắc tới). Số close-255 tại
  05:30Z không có nghĩa vì boot #218 (host đo đạc) đã chết 05:14:19Z.
- **T2-256 phán ENOSPC #218 từ relaunch-255 = 1 + mid-255 = 16** (điểm
  thứ 3 không đo được vì driver chết theo host thu hồi — cùng mẫu
  close-254 và ENOSPC #214: số lúc chết không đo được) **+ điểm T56**
  (1 @03:44:05Z → 10 @03:55:14Z → 13 @04:05:57Z, theo agg-255 §14.1).
- `headroom-log.txt` (T9-255): relaunch-255 headroom **0** (ceiling
  64.256); mid-255 headroom **0** (cap 30.000, ceiling 64.256).
- **ENOSPC #217 → T2-256:** từ open-255 = 47 (điểm duy nhất trên #217 —
  driver lần 1 chết theo reboot #37 trước mid-255; T2-255 §3 chốt
  "T2-256 phán FINAL #217"). Đếm độc lập thứ hai: T01-255 §2 đếm trực
  tiếp `journalctl --boot=0` lúc 02:39:44Z = **47** — KHỚP driver.
- **ENOSPC #219 → T2-256:** từ T01-256 — **3 lần @05:39:30Z** (đếm trực
  tiếp `journalctl --boot=0 | grep -ciE 'enospc|no space left on
  device'` = 3; dòng đầu 05:37:10Z, dòng cuối 05:39:30Z, cadence ~70 s;
  tất cả là `home-assistant-ensure.service: Failed to add control inotify
  watch descriptor ... No space left on device`). #219 chết 05:40:07Z
  (37 s sau điểm cuối) nên KHÔNG có điểm close; journal #219 ĐÃ MẤT.
  T01-256 lưu ý mốc muộn bất thường: dpkg 05:35:40Z + ENOSPC đầu
  05:37:10Z đều cụm quanh lúc mở đợt 256 (05:35:51Z), khác mẫu #217
  (ENOSPC đầu boot+2m06s) — T2-256/T56-256 đối chiếu.
- **ENOSPC #220 → T2-257:** từ open-256 = **0** @05:44:06Z (#220 mới
  ~4 phút tuổi; enospc-inotify 0, enospc-failed 0; headroom **0**,
  ceiling 64.256) + mid-256 ~07:10Z + close-256 ~08:30Z (driver T9-256
  vẫn chạy sau khi nộp cờ, như mẫu 252/253/254/255). Lưu ý: probe đầu
  của driver (tag sai "relaunch-255" 05:43:48Z) cũng = 0 — điểm mở trùng,
  cùng boot #220.
- **ENOSPC #215 = UNDETERMINED — FINAL + ENOSPC #216 = UNDETERMINED —
  FINAL** (parent đã phán ở §14.2-255; T2-255 đã phán; từ relaunch-253 =
  0 + mid-253 = 23; open-254 = 4 + mid-254 = 53).

## §7. Cell đóng băng — KHÔNG tái diễn trên #218 (đuôi naive 0/3 s); #219 KHÔNG CÓ DỮ LIỆU; #220 CHƯA CÓ dấu hiệu

- Mẫu đóng băng đợt 250: cell đóng băng ~11:16:23Z trên #209 (sampler
  dừng viết 901 s trước khi boot chết).
- Trên #215 (đợt 253, ĐẦY ĐỦ): sampler main mẫu cuối **23:25:36Z**,
  live mẫu cuối **23:25:33Z** — btime chết 23:34:44Z; khung off40 →
  mẫu cuối **~588 s / ~591 s** trước khi chết (naive 548/551 s).
  **TÁI DIỄN** — cell đóng băng ~23:25:36Z, 548/551 s trước khi boot
  chết; balloon lúc đóng băng: **ĐÚNG CEIL** ở cả hai sampler.
- Trên #216 (đợt 254, ĐẦY ĐỦ): sampler main mẫu cuối **01:43:31Z**,
  live mẫu cuối **01:43:29Z** — btime chết 01:43:34Z; khung off40 →
  mẫu cuối **~43 s / ~45 s** trước khi chết (naive 3/5 s). **KHÔNG tái
  diễn** — sampler viết tới sát reboot.
- Trên #217 (đợt 255, ĐẦY ĐỦ): sampler main mẫu cuối **03:41:35Z**,
  live mẫu cuối **03:41:31Z** — btime chết 03:41:04Z; khung off33 → mẫu
  cuối **~2 s / ~6 s** trước khi chết (off40: ~9 s / ~13 s; naive:
  −31/−27 s). **KHÔNG tái diễn** — sampler viết tới sát reboot.
- Trên #218 (đợt 255, ĐẦY ĐỦ — mốc chết QUAN SÁT 05:14:19Z): sampler
  main mẫu cuối **05:14:19Z**, live mẫu cuối **05:14:16Z** — host bị
  thu hồi ~05:14:19Z; đuôi naive **0 s / 3 s** (khung off40: 40 s /
  43 s — nhưng off40 KHÔNG áp dụng được ở đây vì mốc chết được định
  nghĩa bằng chính log tường, xem §3.1). Driver KHÔNG bắn close-255 lúc
  05:30Z — NHƯNG driver đã chết cùng host 05:14:19Z (trước mốc close 11
  phút), KHÔNG phải do đóng băng. B2watch spike cuối 04:24:15Z (sau đó
  tải < 3,0 nên không sinh spike — liveness của watcher sau 04:24:15Z
  không chứng minh được từ chính log spike, nhưng sampler + live +
  marker-watch chứng minh cell còn sống tới ~05:14:16/19Z).
  **KHÔNG tái diễn** — sampler viết tới sát lúc host chết (0/3 s, ngắn
  nhất từng đo kể từ #213). Lưu ý: "chết" ở đây là host bị thu hồi
  (reclaim), không phải reboot — khái niệm đóng băng (sampler dừng viết
  lâu trước khi boot chết) không áp dụng trọn vẹn; T9 báo theo số liệu.
- Trên #219 (đợt 256): **KHÔNG CÓ DỮ LIỆU** — không sampler T9 nào chạy
  trên #219 (chỉ snapshot T01-256 @05:39:37Z: balloon 96,46% CEIL).
  Không thể kết luận đóng băng hay không.
- Trên #220 (đợt 256): sampler T9-256 chạy từ 05:43:44Z tới freeze
  06:41:54Z KHÔNG khe (n=59, max gap 61 s); boot vẫn #220 lúc nộp
  ~06:47Z — chưa có reboot mới, chưa có dấu hiệu đóng băng. Theo dõi
  tiếp tới close-256 (T9-257).

## §8. Tự báo ghi phi-append — 0 lần trong cửa DECODE 256 (S1/D1/G1), 0 lần trong các cửa W1 (chưa có cửa nào)

- Đợt 255: cửa DECODE QUAN SÁT ĐƯỢC: S1 02:47:29–02:50:32Z, G1
  02:50:32–02:51:17Z, D1 02:51:17–03:29:56Z; W1-1 attempt1-2cea4bb9
  03:56:18–03:59:53Z. T9-255 0 file phi-append trong S1/D1/G1 và trong
  các cửa W1 (xem T9-255 §8).
- Đợt 256: cửa DECODE QUAN SÁT ĐƯỢC (không dùng ước tính — ước tính S1
  ~05:48:06Z lệch ~40 s, D1 ~05:51:27Z–06:20:21Z lệch ~21 phút — chỉ tin
  quan sát; nguồn duy nhất là marker-watch 20 s vì poller T4-256 DỪNG
  ở poll #10 05:48:30Z):
  - **S1 (smoke): 05:48:30–05:52:29Z** (poll #10 05:48:30Z flag=0 là
    poll cuối trước khi marker xuất hiện; marker PRESENT thấy lần đầu
    05:49:09Z, lần cuối 05:52:09Z, CLEAR 05:52:29Z).
  - **G1: 05:52:29–05:52:49Z** (một mẫu CLEAR duy nhất 05:52:29Z;
    marker PRESENT trở lại 05:52:49Z — ~20 s theo watch).
  - **D1 (driver): 05:52:49–06:41:52Z** (marker PRESENT 05:52:49–
    06:41:32Z, CLEAR 06:41:52Z; dài ~2.943 s theo watch — dài hơn D1
    đợt 255 ~10 phút).
  - **W1: CHƯA CÓ cửa nào** (0 dòng W1-ACTIVE trong marker-watch.log
    tới lúc nộp; T4-256 chưa nộp).
  **T9-256 0 file phi-append trong S1/D1/G1 và trong các cửa W1:**
  kiểm `find round256-t9 -newermt "2026-12-08 05:48:30" ! -newermt
  "2026-12-08 06:41:52"` (chạy lúc 06:46Z, gate CLEAR): chỉ trúng
  **1 file — `b2-spikes.log`** (live log của b2watch, append theo
  cadence, MIỄN theo lệ đo lường đứng; mtime 06:41:34Z = spike cuối
  trong D1, load1 3,01, boot #220 — T9 tự báo mtime như tiền lệ
  T9-255). Ngoài file đó, TRỐNG. Lưu ý phương pháp: find chỉ bắt file
  có mtime CUỐI trong cửa — các log daemon vẫn append sau cửa nên
  mtime nằm ngoài cửa; append cadence được MIỄN theo lệ đo lường đứng.
- Mọi lần ghi phi-append của T9-256 đều sau kiểm gate CLEAR: copy kit
  (05:43:36Z, trước S1), START.txt (05:45Z, trước S1), script phân tích
  + .out + windows + freeze (06:42–06:46Z, sau khi D1 đóng 06:41:52Z,
  gate CLEAR). Append trong cửa: chỉ append cadence của
  sampler/b2watch/driver/live/marker-watch (MIỄN theo lệ đo lường
  đứng).
- Lớp đo đạc append theo cadence được miễn trừ theo lệ (p)-204..208
  (parent xác nhận miễn trừ; T9 không tự miễn thêm).
- Bài học reboot #39: **exec của agent có thể chuyển cell giữa chừng**
  (T9-256 đọc boot #219 lúc 05:39Z, boot #220 lúc 05:44Z) — daemon
  setsid-nohup chạy trên cell lúc spawn; mọi phân tích phải ghi rõ
  boot_id của từng log, không mặc định boot hiện tại = boot của log.

## §9. Nhật ký gate + daemon (T9-256)

- 05:35:51Z: đợt 256 mở (cron 12:35:51 +07 08/12); task tới 05:38:19Z;
  kiểm /proc — sampler/driver/b2watch/live T9-255 lần 2 ĐÃ CHẾT (không
  còn pid 3335–3339); boot lúc đó #219 (99a7080d, btime 1796704963 =
  04:42:43Z).
- 05:39–05:43Z: kiểm 7 marker — CLEAR; xác minh neo parent-255
  (agg-255 52.981 B / `f4cdeb44` — KHỚP); phát hiện sampler T9-255 viết
  tới 05:14:19Z (đính chính reboot #38 — xem §0); copy kit 255→256.
- ~05:40:07Z: **reboot #39** (#219 → #220, btime 1796708407) — T9-256
  phát hiện lúc spawn daemon (boot_id đọc được đã là c913aebb); worker
  xác minh độc lập 05:46:32Z (btime 1796704963 → 1796708407).
- 05:43:36Z: kiểm gate đủ 7 marker — CLEAR; không có
  round-in-progress.md.
- 05:43:44–48Z: khởi động 5 daemon MỚI trên #220 bằng setsid nohup +
  đường dẫn tuyệt đối (sampler 8042, b2watch 8064, live 8106, driver
  8168, marker-watch 8197) — cả 5 sống ngay lần đầu; driver bắn probe
  "relaunch-255" (tag sai) 05:43:48Z enospc=0.
- 05:44:0xZ: kill driver 8168 (tag sai), sửa tag thành
  open-256/mid-256/close-256/postboot-256, khởi động lại driver pid
  8792; driver bắn open-256 05:44:06Z (enospc=0, headroom=0).
- 05:45Z: viết START.txt (ghi rõ reboot #39 + đính chính reboot #38).
- 05:48:30–05:52:29Z: S1 (marker PRESENT 05:49:09–05:52:09Z; T4 poll #10
  05:48:30Z flag=0 là poll cuối — poller T4 DỪNG sau đó); G1
  05:52:29–05:52:49Z (một mẫu CLEAR); D1 05:52:49–06:41:52Z (marker
  PRESENT liên tục).
- 06:26:18Z: hẹn giờ nền 1 xong — D1 vẫn chạy; sampler 43 mẫu/sampler.
- 06:41:32–52Z: D1 đóng (marker PRESENT 06:41:32Z → CLEAR 06:41:52Z).
- 06:41:54Z: kiểm gate đủ 7 marker — CLEAR; kiểm /proc — 5 process pid
  8042/8064/8106/8197/8792 ĐỀU SỐNG; boot #220 (c913aebb); đóng băng 3
  log (ram-sampler / b2-spikes / live) thành *-FROZEN.log + FREEZE.txt;
  chạy phân tích 255-đầy-đủ + pin218 + 256-frozen.
- ~06:47Z: kiểm gate đủ 7 marker — CLEAR; kiểm /proc lần cuối — 5
  process pid 8042/8064/8106/8197/8792 ĐỀU SỐNG; boot #220 (c913aebb);
  viết LIMITS cuối + .done + paths.

## §10. File + đối chiếu

- `hidden_files/round256-t9/START.txt` — pid + START 5 daemon mới trên
  #220 + ghi chú reboot #39 + đính chính reboot #38 (host #218 sống
  tới 05:14:19Z) + close-255 KHÔNG ĐO ĐƯỢC + không daemon nào trên #219.
- `hidden_files/round256-t9/t9-256-pin218.py` → `t9-256-pin218.out`
  (pin #218, log T9-255 đầy đủ trên #218, mốc chết quan sát 05:14:19Z).
- `hidden_files/round256-t9/t9-256-analyze-255full.out` (main 255 đầy đủ,
  155 mẫu) + `t9-256-live-analyze-255full.out` (live 255 đầy đủ, 155
  mẫu) + `t9-256-b2-255full.out` (B2 #65 đầy đủ, 441 spike) — chạy từ
  script T9-255 (`t9-255-analyze.py`, `t9-255-live-analyze.py`,
  `t9-255-b2-analyze.py` + `t9-255-windows.py`, cửa S1/D1/W1 đợt 255
  theo T4-255 poll-t4.log + marker-watch + mtime marker/done T4).
- `hidden_files/round256-t9/t9-256-analyze-256frozen.out` (main 256
  frozen, 59 mẫu) + `t9-256-live-analyze-256frozen.out` (live 256
  frozen, 59 mẫu) + `t9-256-b2-256frozen.out` (B2 #66 frozen, 326
  spike) — chạy từ script T9-256 (`t9-256-analyze.py`,
  `t9-256-live-analyze.py`, `t9-256-b2-analyze.py` +
  `t9-256-windows.py`, cửa S1/D1 đợt 256 theo marker-watch — poller
  T4-256 dừng ở poll #10).
- `hidden_files/round256-t9/t9-256-windows.py` — cửa S1/D1/G1 đợt 256
  (S1 05:48:30–05:52:29Z, G1 05:52:29–05:52:49Z, D1 05:52:49–06:41:52Z;
  W1 chưa có).
- `hidden_files/round256-t9/marker-watch.log` — log marker-watch 256
  (từ 05:43:48Z; 20 s cadence).
- `hidden_files/round256-t9/t9-256-driver.sh` — driver trên #220
  (open-256 thay relaunch; mid 07:10Z, close 08:30Z).
- `hidden_files/round256-t9/ram-sampler-255FULL.log` +
  `live-255FULL.log` + `b2-255FULL.log` — bản sao log T9-255 đầy đủ
  (155/155 mẫu, 441 spike) để phân tích không đụng log gốc.
- Đếm lại độc lập bằng python (phương pháp thứ hai,
  `t9-256-xcheck-255full.txt`): main 255 đầy đủ (n=155, min 249.112,
  maxbal 6.443.824, ceil 7) + live 255 đầy đủ (n=155, min 286.808,
  maxbal 6.443.824, ceil 7, maxavail 3.698.576 = 58,79% GUARD,
  ≥GUARD 0) + pin #218 (n=92/92, ceil 7/7, maxbal 6.443.824, minavail
  249.112/286.808, last bal 6.204.788, gap 239.036, runs [2,1,2,2]) +
  B2 #65 (441; #217 344, #218 97) + birefnet 255 (0 dòng consec=1/2,
  không trigger log) — KHỚP TỪNG SỐ (xem §2/§3/§4/§5). Xcheck
  256-frozen (`t9-256-xcheck-256frozen.txt`): main #220 n=59 min
  415.120 maxbal 5.550.320 ceil 0; live #220 n=59 min 397.512 maxavail
  5.625.976 = 89,42% GUARD, ≥GUARD 0; B2 #66 326 spike; birefnet 0
  dòng consec=1/2, không trigger log — KHỚP TỪNG SỐ.
- **T5-256 CHƯA NỘP** lúc T9-256 nộp cờ (docs chỉ có T01-256 + T1-256):
  pin #218 (đề xuất KHÔNG GHIM, trường hợp biên), RAM-min 255 đầy đủ,
  B2 #65/live #73 đầy đủ, RAM-min 256 frozen, B2 #66/live #74 frozen
  đều CHƯA có đối chiếu T5 — T5-256 đối chiếu sau, parent/T10 xác nhận
  ở §14.2-256.
- **T2-256 CHƯA NỘP** lúc T9-256 nộp cờ: ENOSPC #217/#218/#219 + (m)
  #218 FINAL + (m) #219/#220 → T2-256 phán từ các điểm đo §6.
- **T4-256 CHƯA NỘP** lúc T9-256 nộp cờ; poller T4 dừng ở poll #10
  (05:48:30Z) — cửa S1/D1 đợt 256 trong LIMITS này là quan sát qua
  marker-watch, T4-256 có thể tinh chỉnh khi nộp.
- **T01-256 ĐÃ NỘP** (`docs/PHASE9_ROUND256_T01_LIMITS.md` + `.done`):
  boot #219 12/12 nguồn khớp (btime 1796704963 = 04:42:43Z); ENOSPC #219
  mở 3 lần @05:39:30Z (dòng đầu 05:37:10Z); balloon #219 6.215.948 kB
  (96,46% CEIL) @05:39:37Z, MemAvailable 508.808 kB; mốc dpkg/ENOSPC muộn
  quanh lúc mở đợt 256. T01-256 ghi "#218 chết ~04:42:43Z, sống 3.699 s"
  theo btime — **T9-256 ĐÍNH CHÍNH bằng bằng chứng sampler: host #218
  sống tới ~05:14:19Z** (xem §0/§3/§7); hai mốc đo hai thứ khác nhau
  (btime = cell của agent; sampler = host đo đạc).
- **T1-256 ĐÃ NỘP** (`docs/PHASE9_ROUND256_T1_LIMITS.md` + `.done`).

## §11. Bàn giao T9-257 / T10-256

- mid-256 07:10Z + close-256 08:30Z thuộc T9-257 (driver T9-256 vẫn chạy
  sau khi nộp cờ; done-flag đã đặt — bắn đúng 1 lần như mid-252/mid-253/
  mid-254/mid-255).
- Pin #218 chờ parent quyết FINAL ở §14.2-256 (T9 đề xuất KHÔNG GHIM —
  trường hợp biên, xem §3.1; caveat: tái ghim max-rise 36 s < đuôi off40
  40 s, burst 0,60–0,65× — parent cân nhắc KĐDK theo tiền lệ #215).
- Pin #219 chờ T5-256/parent (KHÔNG CÓ SỐ LIỆU SAMPLER T9 — chỉ snapshot
  T01-256: balloon 96,46% CEIL @05:39:37Z).
- E-247: T9 đề xuất KHÔNG lần ghìm mới trên #218 (runs max 2 < 10) và
  #220 (0 CEIL) theo chuẩn ≥10 (tổng GIỮ 11) — parent quyết FINAL; lưu
  ý 7 lần chạm ĐÚNG CEIL trên #218 là lần đầu tiên trong lịch sử vòng
  lặp. E-247 VẪN MỞ.
- ENOSPC #217 → T2-256 (từ open-255 = 47). ENOSPC #218 → T2-256 (từ
  relaunch-255 = 1 + mid-255 = 16 + T56 1→10→13; close-255 KHÔNG ĐO
  ĐƯỢC). ENOSPC #219 → T2-256 (từ T01-256: 3 lần @05:39:30Z). ENOSPC
  #220 → T2-257 (từ open-256 = 0 + mid-256 + close-256).
  (m) #217 = 1 — FINAL (T2-255 đã phán); (m) #218 = 1 — THÔ → T2-256
  (cửa sổ đầy đủ NAY DÀI HƠN: host #218 sống tới ~05:14:19Z, không phải
  04:42:43Z — T2-256 kiểm lại có (m) mới trong 04:42:43–05:14:19Z
  không); (m) #219/#220 → T2-256. POSTBOOT #218 = PASS đề xuất, chưa
  FINAL → T56-256 xác nhận FINAL (lưu ý mốc chết #218 có hai khung:
  btime 04:42:43Z vs quan sát 05:14:19Z).
- B2 #66 + live #74 + RAM-min 256 (đầy đủ) → T9-257/T5-257. Pin #220 →
  T9-257 (sau khi #220 chết).
- W1 đợt 256: CHƯA CÓ lượt nào tới lúc T9-256 nộp cờ — T4-256 chạy W1
  (yên #121) sau; poller T4 dừng ở poll #10 (05:48:30Z) — T4-256 kiểm
  lại poller của mình.
- Đính chính đứng (ghi vào §12.3-256 nếu parent chấp nhận): **(a)** host
  #218 sống tới ~05:14:19Z (không phải 04:42:43Z) — RAM-min 255 đầy đủ
  249.112/286.808 thay thế số frozen 522.716/490.572 mà §14.2-255 đã
  dùng; **(b)** reboot #39 (#219→#220 ~05:40:07Z) giữa đợt 256, trước
  S1; **(c)** balloon chạm ĐÚNG CEIL lần đầu tiên (7 lần/sampler trên
  #218) nhưng không thành lần ghìm (runs max 2).
