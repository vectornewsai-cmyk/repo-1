# PHASE9_ROUND257_T9_LIMITS.md — T9-257 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 257** (đợt thứ 65 thực chạy theo hướng mới; Editing Core — tiếp 256).
Mở đợt: 08:35:51Z 08/12/2026 (15:35:51 +07). Hạn cứng: 11:35:51Z 08/12/2026.
**Nộp cờ lúc ~10:2xZ (mốc nộp sớm 10:35:51Z; freeze 10:12:36Z, sau mid-257-222 10:10:18Z; gate CLEAR).**

Nguồn quyết: aggregate-256 bản parent thật: **102.606 B / `730ab427`,
§14.2 đầy đủ, ĐỢT SẠCH #37, tổng điền sẵn GIỮ 41,
(q) parent-256 = 47** (parent đóng 15:34 +07 08/12; T9-257 xác minh trực tiếp
trên đĩa lúc mở đợt: md5 khớp). r256 = 14/38/38/35; 204–256 =
663/2.979/2.796/2.752. Chờ push 204–256 = 663 batch / 2.979 entry / 2.796
đường dẫn / 2.752 file mới + 1 file oversize 6,4 MB
`benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
Mọi dữ kiện đợt 256 chỉ lấy từ log T9-256 trên đĩa + 14 file LIMITS đợt 256
+ brief T9-257 + bổ sung reboot #40/#41.
**CẤM TUYỆT ĐỐI đã tuân thủ: không viết aggregate-256, không viết §14.2-256,
không sửa MEMORY.md / HEARTBEAT.md, không tự xưng parent. KHÔNG push GitHub.
KHÔNG release/tag.**

## §0. Verdict

- **REBOOT #40 (~07:39:16–07:40:26Z, GIỮA HAI ĐỢT — trước khi T9-257 mở
  đợt): #220 chết, #221 sinh 07:40:26Z (btime 1796715626, boot_id
  f881ee35).** #220 sống ~7.219 s (05:40:07Z–07:40:26Z). Journal #220 ĐÃ
  MẤT (T10-256c xác minh 07:41:28Z; parent (c)-256 chấp nhận). **5 daemon
  T9-256 CHẾT THEO reboot #40** (sampler mẫu cuối 07:38:54Z, marker-watch
  07:39:16Z CLEAR, b2watch spike cuối 07:39:24Z, driver.out mtime 07:10Z).
  **close-256 (~08:30Z) KHÔNG BẮN — driver chết trước mốc close ~51 phút**
  (xem §6). T9-257 spawn 5 daemon MỚI trên #221 lúc 08:40:44–48Z (gate
  CLEAR), cả 5 sống ngay lần đầu.
- **REBOOT #41 (~09:41:08Z btime; #221 → #222) — GIỮA ĐỢT 257, SAU KHI D1
  ĐÓNG (09:19:34Z): #221 chết, #222 sinh 09:41:08Z (btime 1796722868,
  boot_id 3cd0cb61).** #221 sống ~7.242 s (07:40:26Z–09:41:08Z). Journal
  #221 ĐÃ MẤT. **5 daemon T9-257 lần 1 CHẾT THEO reboot #41** (sampler
  mẫu cuối 09:40:47Z, live 09:40:46Z, marker-watch 09:41:29Z CLEAR,
  b2watch spike cuối 09:38:25Z — load1 < 3,0 sau đó). Reboot THẬT (không
  phải di-chuyển-phiên như #38: daemon trên #221 DỪNG VIẾT trong ~40 s
  quanh mốc reboot, không viết tiếp như #218 đã viết tiếp 31 phút sau
  #38; waiter nền của T9-257 cũng chết theo SIGTERM ~09:41:37Z; exec
  session chuyển sang #222). **BẰNG CHỨNG QUYẾT ĐỊNH (T9-257 kiểm độc
  lập muse.db 09:48Z): triple requeue @09:41:53Z cho run d617361b
  (vcut-build-loop — chính run cron đợt 257, dispatched 08:35:51Z):
  requeued_after_restart @09:41:53.283211Z (eid 14190) + dispatched
  @09:41:53.388094Z (eid 14191) + reattached_after_restart
  @09:41:53.450567Z (eid 14192) — scheduler phải requeue/reattach run
  đang chạy sau khi host restart. Đối chiếu #38: run 31ae1aea KHÔNG có
  requeue nào sau 04:42:43Z dù còn chạy tới 04:59:51Z (parent (b)-256) —
  #41 CÓ requeue nên là reboot THẬT, không phải di-chuyển-phiên.**
  **T9-257 RELAUNCH 5 daemon MỚI trên #222
  lúc 09:44:13–17Z** (gate CLEAR 09:43:52Z; tiền lệ T9-256 sau reboot
  #39), cả 5 sống ngay lần đầu; relaunch-257 09:44:17Z enospc=2 (journal
  #222). **mid-257 + close-257 trên #221 KHÔNG ĐO ĐƯỢC** (journal #221
  mất; driver chết trước mốc mid 10:10Z) — xem §6. **/tmp BỊ XÓA theo
  reboot #41 (lần 3):** toàn bộ phân tích + DRAFT trong /tmp/t9-257 đã
  mất; đã chạy lại từ log gốc trên đĩa chia sẻ + viết lại DRAFT vào kit
  dir (sống qua reboot) — xem §9.
- **Pin-cuối #220 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL; trường hợp
  RÕ RÀNG, không biên — xem §3.1).** Hồ sơ đầy đủ 116 mẫu/sampler trên
  #220 (05:43:44–07:38:54Z): **0 mẫu CEIL**, maxbal **5.550.320 kB
  (86,13% CEIL)**, mẫu cuối **48,77% CEIL, gap 3.301.248 kB**; tái ghim
  ở max-rise **504 s = 3,6–3,8× đuôi off40**; burst cần **2,58–2,72×
  burst-max #173** (T5-257 tính theo đuôi 60 s: 5,98×/3,90×/3,62× —
  cùng hướng, biên rộng hơn). Cả ba tiêu chí C1/C2/C3 đều ĐẠT với biên
  rộng, verdict đứng ở mọi khung offset (C4). **T5-257 ĐÃ NỘP, ĐỒNG THUẬN
  TỪNG SỐ** (xem §10).
- **Pin-cuối #221 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL; trường hợp
  RÕ RÀNG, không biên — xem §3.2).** Hồ sơ đầy đủ 61 mẫu/sampler trên
  #221 (08:40:44–09:40:47Z): **0 mẫu CEIL**, maxbal **5.162.340 kB
  (80,11% CEIL)**, mẫu cuối **49,87% CEIL, gap 3.230.608 kB**; tái ghim
  ở max-rise **516 s = 8,3–8,5× đuôi off40**; burst cần **5,66–5,76×
  burst-max #173**. Cả ba tiêu chí C1/C2/C3 đều ĐẠT với biên rất rộng.
  T5-257 (42 mẫu interim tới 09:21:46Z) đồng thuận hướng + các số
  trùng (max 80,11%, minavail 745.144/627.556); T5-258 đối chiếu đầy đủ.
- **Pin #222: CHƯA PHÁN** (boot còn sống; sampler T9-257 lần 2 đang đo
  từ 09:44:13Z).
- **E-247: KHÔNG có lần ghìm mới trên #220 (0 mẫu CEIL), #221 (0 mẫu
  CEIL) và #222 tới lúc freeze (0 mẫu CEIL trong 29 mẫu/sampler). Tổng ghìm GIỮ 11.**
  E-247 VẪN MỞ — T9 không tự đóng.
- **RAM-min đợt 256 (ĐẦY ĐỦ, 116 mẫu/sampler — BẰNG ĐÚNG số frozen
  parent-256 đã dùng) = 415.120 kB main / 397.512 kB live** — KHÔNG đổi
  so với frozen (57 mẫu/sampler sau freeze KHÔNG hạ min thêm); KHÔNG
  kỷ lục (kỷ lục đứng 156.960 kB live đợt 254; main thấp nhất 163.772
  kB). **T5-257 ĐÃ NỘP, KHỚP TỪNG SỐ.** Xem §2.
- **B2 #66 (đợt 256, ĐẦY ĐỦ — phần quan sát được) = 537 spike** (frozen
  326 + 211 sau freeze; spike cuối 07:39:24Z trên #220). **Live-check #74
  (đợt 256, đầy đủ) = KHÔNG ĐẠT** (116 mẫu; max 5.625.976 kB = 89,42%
  GUARD, **0 lần chạm GUARD**; tổng live = 7.730 + 116 = **7.846**).
  Birefnet 256 đầy đủ: 0 WOULD-FIRE, tổng FIRE giữ 2. **T5-257 ĐÃ NỘP,
  KHỚP TỪNG SỐ.**
- **RAM-min đợt 257 (frozen lúc nộp 10:12:36Z) = 429.236 kB main / 426.740 kB live**
  — cả hai min đều trên #222 @10:08:14/15Z (bal 4.906.812, load1 0,55/0,51); KHÔNG kỷ lục (90 mẫu/sampler: #221 61 + #222 29). **B2 #67 (đợt 257,
  frozen lúc nộp) = 311 spike** (#221 265 + #222 46).
  **Live-check #75 (đợt 257, frozen lúc nộp) = KHÔNG ĐẠT** (90 mẫu; tổng live
  = 7.846 + 90 = **7.936**). Birefnet 257 frozen: 0 WOULD-FIRE, tổng
  FIRE giữ 2.
- **ENOSPC close-256 = KHÔNG CÓ ĐIỂM ĐO — DRIVER CHẾT ~07:39–07:40Z**
  (cùng reboot #40), trước mốc close 08:30Z; journal #220 đã mất.
  **ENOSPC #220 → T2-257** (từ open-256 = 0 + mid-256 = 43 + T56-256:
  4 @05:48:01Z → 22 @06:38:13Z → 24 @06:42:42Z; close-256 KHÔNG ĐO ĐƯỢC).
  **ENOSPC #221 mở: open-257 = 11** @08:40:48Z (boot #221 ~60 phút tuổi;
  headroom 0, ceiling 64.256) — T01-257 đo độc lập **10 @08:40:39Z**
  (chênh 1 do thời điểm, cadence ~70 s — KHỚP hướng tăng; T56-257:
  12 @08:42:26Z → 47 @09:22:03Z). **mid-257 + close-257 trên #221 =
  KHÔNG ĐO ĐƯỢC** (driver chết theo reboot #41, journal #221 mất).
  **ENOSPC #222 mở: relaunch-257 = 2** @09:44:17Z (boot #222 ~3 phút
  tuổi); mid-257-222 10:10:18Z enospc=14 (headroom=3, ceiling 64.256), close-257-222 ~11:30Z (driver T9-257
  lần 2 vẫn chạy sau khi nộp cờ).
- **Cell đóng băng trên #220: NGHI VẤN — KHÔNG KẾT LUẬN ĐƯỢC** (xem §7):
  3 daemon dừng viết cùng lúc 07:38:54–07:39:24Z trong khi load1 ~11
  (b2watch thiếu ~9 spike liên tiếp); đuôi naive 62–99 s, off40
  102–139 s — DÀI HƠN #216/#217 (3–5 s) nhưng NGẮN HƠN NHIỀU so với
  #215 (548 s). **Cell đóng băng trên #221: KHÔNG TÁI DIỄN** (xem §7):
  daemon viết tới sát reboot (đuôi naive 21/22 s; marker-watch viết
  09:41:29Z, sau btime chết 09:41:08Z ở khung naive).
- **DECODE 257 (mốc P3-257 §13.1 làm chuẩn): S1 [08:50:56Z, 08:53:53Z],
  G1 [08:53:53Z, 08:54:08Z] (15 s), D1 [08:54:08Z, 09:19:34Z]
  (~1.526 s).** Cửa ABORTED riêng [08:48:21Z, 08:49:35Z] (smoke attempt
  1 bị chặn bởi W1, marker đặt rồi kill, không probe nào chạy — giải
  thích DECODE-MEASURING nhấp nháy mà marker-watch T9 quan sát).
  **W1 đợt 257: W1-1 [08:47:15Z, 08:50:42Z]** (T4-257 yên #122
  attempt1; marker-watch T9 quan sát W1-ACTIVE 08:47:27–08:50:27Z).
- **T9 tự báo 0 lần ghi phi-append trong cửa DECODE 257 (S1/D1/G1 +
  cửa ABORTED) và trong cửa W1** — xem §8.

## §1. Sampler — 256 (đầy đủ): 116 main / 116 live; 257 (frozen): 90 main / 90 live

- **256 đầy đủ (log T9-256, KHÔNG phải FROZEN): 116 main / 116 live**
  (05:43:44Z–07:38:54Z / 05:43:46Z–07:38:47Z). Toàn bộ trên #220
  (c913aebb).
  - Khe mù đầu đợt 256: sampler 7m53s (05:35:51→05:43:44Z); b2watch
    ~7m54s; live/driver ~7m55s/8m15s (gồm reboot #39 ~05:40:07Z).
  - **KHÔNG CÓ khe nào trong đợt 256 sau 05:43:44Z** (max gap 61 s —
    cadence 60 s + jitter).
  - Khe mù cuối đợt 256 (07:39:16–08:35:51Z, 56m35s, trên #221):
    **KHÔNG có daemon T9 nào chạy** — host #220 chết theo reboot #40,
    T9-257 mở 08:40:44Z trên #221. Đoạn này KHÔNG quan sát được: B2 #66 /
    live #74 / RAM-min 256 "đầy đủ" = quan sát được trên #220; 56 phút
    cuối cửa sổ đợt 256 là mù.
- **256 daemon (T9-256, trên #220):** sampler pid 8042 (START
  05:43:44Z), b2watch pid 8064 (05:43:45Z), autotrigger-live pid 8106
  (05:43:46Z, --dry-run), marker-watch pid 8197 (05:43:48Z), driver pid
  8792 (START 05:44:06Z). Cả 5 CHẾT theo reboot #40 (sampler mẫu cuối
  07:38:54Z; live 07:38:47Z; marker-watch 07:39:16Z CLEAR; b2watch spike
  cuối 07:39:24Z; driver.out mtime 07:10:13Z = mid-256).
- **257 daemon lần 1 (T9-257, trên #221 f881ee35):** sampler pid 100266
  (START 08:40:44Z), b2watch pid 100342 (08:40:45Z), autotrigger-live
  pid 100420 (08:40:46Z, --dry-run), marker-watch pid 100505
  (08:40:48Z), driver pid 100579 (START 08:40:48Z — open-257 08:40:48Z
  enospc=11). Khởi động bằng setsid nohup + đường dẫn tuyệt đối — cả 5
  sống ngay lần đầu. Cả 5 CHẾT theo reboot #41 (sampler mẫu cuối
  09:40:47Z; live 09:40:46Z; marker-watch 09:41:29Z CLEAR; b2watch spike
  cuối 09:38:25Z; driver.out mtime 08:40:48Z = open-257).
- **257 daemon lần 2 (T9-257, trên #222 3cd0cb61):** sampler pid **3310**
  (START 09:44:13Z), b2watch pid **3325** (09:44:14Z), autotrigger-live
  pid **3338** (09:44:15Z, --dry-run), marker-watch pid **3349**
  (09:44:16Z), driver-relaunch pid **3362** (START 09:44:17Z —
  relaunch-257 09:44:17Z enospc=2). Khởi động bằng setsid nohup + đường
  dẫn tuyệt đối — cả 5 sống ngay lần đầu. Kiểm /proc lúc 10:12:36Z (waiter)
  và 10:12:56Z (freeze): 5 process ĐỀU SỐNG; boot #222.
- **257 frozen (log T9-257, FREEZE.txt 10:12:36Z): 90 main / 90 live**
  (08:40:44Z–10:12:14Z / 08:40:46Z–10:12:15Z). Hai boot: #221 61 main / 61 live
  (08:40:44–09:40:47Z); #222 29 main / 29 live (09:44:13Z–10:12:14Z).
  Max gap 206 s (khe reboot #41: sampler 09:40:47Z → 09:44:13Z = 206 s).
- **Khe mù đầu đợt 257:** sampler từ 08:40:44Z (đợt mở 08:35:51Z —
  4m53s); b2watch từ ~08:40:45Z; live/driver từ 08:40:46Z/08:40:48Z.
  **Khe mù reboot #41:** sampler 09:40:47Z → 09:44:13Z (206 s);
  marker-watch 09:41:29Z → 09:44:16Z (167 s).

## §2. RAM-min — 256 đầy đủ + 257 frozen lúc nộp

- **RAM-min đợt 256 (ĐẦY ĐỦ, 116 mẫu/sampler) = 415.120 kB main /
  397.512 kB live** — KHÔNG đổi so với frozen (57 mẫu/sampler sau freeze
  không hạ min thêm); KHÔNG kỷ lục (live cao hơn kỷ lục đứng 156.960 kB
  đợt 254 là 240.552 kB; main cao hơn main thấp nhất 163.772 kB là
  251.348 kB). **BẰNG ĐÚNG số frozen parent-256 đã dùng — frozen ĐỨNG
  NGUYÊN, không cần thay thế** (T5-257 §5a đồng thuận). 57 mẫu sau
  freeze chỉ thêm 1 band <512k mới (06:43:49Z), không đổi min.
  - Main: 415.120 @06:29:48Z (#220, bal 5.149.544, load1 5,86, swapfree
    517.956). Live: 397.512 @06:29:47Z (#220, bal 5.149.544, load1 5,50).
    Cả hai min cùng một phút, cùng balloon — dip THẬT trong D1 (load1
    ~5,5–5,9), hai sampler khớp sát (chênh 17.608 kB).
  - Theo boot — main: #220 min 415.120 @06:29:48Z (boot duy nhất quan
    sát được). Live: #220 min 397.512 @06:29:47Z.
  - Toàn đợt 256 đầy đủ (116 main / 116 live): mean avail 2.216.808 main
    / 2.205.871 live; gateA 100/116 main, 100/116 live; <512k: 2 main /
    2 live; <300k: 0; bal≥6M: 0; CEIL: 0; bal==0: 0.
  - Max avail: main 5.695.224 @05:48:45Z (#220, 90,52% GUARD); live
    5.625.976 @05:48:46Z (#220, 89,42% GUARD).
  - RAM<512k bands (main): 06:29:48Z n=1; 06:43:49Z n=1 (avail 447.216,
    bal 5.294.816, load1 1,06 — SAU khi D1 đóng 06:41:42Z, band MỚI sau
    freeze). Live: 06:29:47Z n=1; 06:43:47Z n=1 (avail 502.556, bal
    5.294.816, load1 1,06).
  - Caveat: (i) cả hai min đều là mẫu ĐƠN LẺ (band n=1) dưới tải D1
    (load1 5,50–5,86); (ii) đoạn 07:39:16–08:35:51Z là mù — min "đầy đủ"
    chỉ tính trên phần quan sát được; (iii) KHÔNG kỷ lục nên không cần
    đối chiếu kỷ lục. KHỚP đếm lại độc lập bằng python (phương pháp thứ
    hai): main n=116 min 415.120 maxbal 5.550.320; live n=116 min
    397.512 — KHỚP TỪNG SỐ. **T5-257 ĐÃ NỘP, KHỚP TỪNG SỐ** (T5 chạy
    script T9-256 trên log đầy đủ + xcheck độc lập của T5 — xem §10).
- **RAM-min đợt 257 (frozen lúc nộp 10:12:36Z) = 429.236 kB main / 426.740 kB live**
  — cả hai min đều trên #222, mẫu đơn lẻ trong R222 (load1 thấp 0,55/0,51 — không phải dip dưới tải D1 như min 256); KHÔNG kỷ lục (live cao hơn kỷ lục đứng 156.960 kB đợt 254 là 269.780 kB).
  - Main: 429.236 @10:08:14Z (#222, bal 4.906.812, load1 0,55, swapfree 540.924). Live:
    426.740 @10:08:15Z (#222, bal 4.906.812, load1 0,51).
  - Theo boot — main: #221 min 745.144 @09:05:45Z / #222 min 429.236 @10:08:14Z. Live:
    #221 min 627.556 @09:05:46Z / #222 min 426.740 @10:08:15Z.
  - Toàn đợt 257 tới freeze (90 main / 90 live): mean avail 1.822.267,8 main /
    1.833.349,2 live; gateA 67/90 main / 68/90 live; <512k: 2 main / 2 live; <300k: 0; bal≥6M: 0; CEIL: 0;
    bal==0: 0.
  - Max avail: main 3.738.440 @08:53:44Z (59,43% GUARD); live 3.740.840 @08:53:46Z (59,46% GUARD).
  - RAM<512k bands (main): 10:00:13Z n=1 (avail 462.128, bal 5.017.856, load1 0,41); 10:08:14Z n=1 (avail 429.236, bal 4.906.812, load1 0,55). Live: 10:00:15Z n=1 (avail 457.104, bal 5.017.856, load1 0,38); 10:08:15Z n=1 (avail 426.740, bal 4.906.812, load1 0,51). Cả 4 band đều trên #222, mẫu đơn lẻ.
  - Caveat: (i) cả hai min đều là mẫu ĐƠN LẺ (band n=1) trên #222 trong R222, load1 thấp (0,55/0,51); (ii) đoạn 09:40:47–09:44:13Z là khe reboot #41 (206 s) — min frozen chỉ tính trên phần quan sát được; (iii) KHÔNG kỷ lục nên không cần đối chiếu kỷ lục. KHỚP đếm lại độc lập bằng python (phương pháp thứ hai):
    `t9-257-xcheck-257frozen.txt` (main n=90 min 429.236 maxbal 5.402.168 ceil 0; live n=90 min 426.740 maxavail 3.740.840) — KHỚP TỪNG SỐ. T5-257 đối chiếu phần #221 (đã nộp — xem §10);
    T5-258 đối chiếu phần #222.

## §3. Pin — #220 KHÔNG GHIM (đề xuất, rõ ràng); #221 KHÔNG GHIM (đề xuất, rõ ràng); #222 CHƯA PHÁN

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

### 3.1 Pin-cuối #220 — KHÔNG GHIM — ĐỀ XUẤT (trường hợp rõ ràng)

- Nguồn: log T9-256 main + live trên #220 (n=116/116, 05:43:44–07:38:54Z
  / 05:43:46–07:38:47Z) — ĐẦY ĐỦ từ lúc sampler khởi động tới lúc daemon
  dừng (chỉ mù 217 s đầu đời + đuôi 62–99 s, xem §7). Script
  `t9-257-pin220.py` → `t9-257-pin220.out` (xem §10). Đếm lại độc lập
  bằng python (phương pháp thứ hai, từ log gốc): n=116/116, CEIL 0/0,
  maxbal 5.550.320/5.550.320, minavail 415.120/397.512, last bal
  3.142.576, gap 3.301.248 — KHỚP TỪNG SỐ. **T5-257 ĐÃ NỘP, ĐỒNG THUẬN
  TỪNG SỐ** (T5 §2/§2b/§2c — xem §10).
- **Mốc chết dùng cho phân tích: 07:40:26Z (btime #221 = 1796715626 —
  reboot #40 thật, T10-256c xác minh 07:41:28Z, parent (c)-256 chấp
  nhận).** Khác #218 (btime là di-chuyển-phiên, mốc chết là quan sát):
  #220 chết thật theo reboot #40; đuôi tính từ btime này ở cả ba khung
  naive/off33/off40.
- Số liệu (cả hai sampler KHỚP từng số balloon):

| | T9-256 main | T9-256 live |
|---|---|---|
| n / khoảng | 116, 05:43:44–07:38:54Z | 116, 05:43:46–07:38:47Z |
| CEIL-samples | 0 | 0 |
| maxbal | 5.550.320 (**86,13%**) | 5.550.320 (**86,13%**) |
| minavail | 415.120 @06:29:48Z | 397.512 @06:29:47Z |
| first | 05:43:44Z bal 2.919.716 avail 3.570.844 load1 6,13 | 05:43:46Z bal 2.919.716 avail 3.527.496 load1 6,13 |
| last | **07:38:54Z bal 3.142.576 (48,77%) avail 2.382.628 load1 11,45 gap 3.301.248** | **07:38:47Z bal 3.142.576 (48,77%) avail 2.666.596 load1 10,63 gap 3.301.248** |
| max-rise | 393.216 kB/phút (06:53:51→06:54:51Z) | 392.756 kB/phút (06:01:47→06:02:47Z) |
| max-fall | −2.019.260 kB/phút (07:20:53→07:21:53Z) | −1.897.292 kB/phút (07:20:47→07:21:47Z) |
| last-pair-rise | **+184.224 kB/phút (ĐANG LEO NHẸ)** | **+184.224 kB/phút (ĐANG LEO NHẸ)** |
| đuôi mù naive/off33/off40 | **92 / 125 / 132 s** | **99 / 132 / 139 s** |
| tái ghim (max-rise) | **504 s (3,8× đuôi off40)** | **504 s (3,6× đuôi off40)** |
| tái ghim (last-pair-rise) | 1.075 s | 1.075 s |
| burst cần / burst-max #173 | **25.009,5 kB/s = 2,72×** | **23.750,0 kB/s = 2,58×** |
| bal≥6M | 0 | 0 |
| CEIL runs | [] | [] |

- UNION n=232, CEIL-samples=0, maxbal=5.550.320, minavail=397.512.
- Đầu đời mù ~184/186 s (wall-corrected; sinh 05:40:07Z → mẫu đầu
  05:43:44/46Z) — không ảnh hưởng pin-cuối (chỉ xét cuối đời, tiền lệ
  #208).
- Diễn biến cuối đời: balloon XÌ MẠNH từ 4.793.624 (74,39%) lúc
  07:34:53Z xuống 2.958.352 (45,91%) lúc 07:37:54Z (max-fall
  −2.019.260 kB/phút lúc 07:20:53–07:21:53Z), rồi leo nhẹ trở lại
  3.142.576 (48,77%) lúc 07:38:54Z. Balloon đang ở VÙNG THẤP (dưới
  50% CEIL), xa trần, lúc daemon dừng.
- Áp tiêu chí: (C1) mẫu cuối **dưới CEIL với gap 3.301.248 kB
  (51,23%)** ở CẢ HAI sampler — gap LỚN, hướng KHÔNG GHIM rõ ràng
  (mạnh hơn #216: gap 892.088 kB; mạnh hơn hẳn #218: gap 239.036 kB).
  (C2) tái ghim ở **max-rise 504 s ≫ đuôi off40 132/139 s** (hệ số
  3,8×/3,6×) — ĐẠT với biên rộng. (C3) burst cần 2,72×/2,58×
  burst-max — VƯỢT 1,0×, ủng hộ KHÔNG GHIM (T5 tính theo đuôi 60 s:
  5,98× — cùng hướng, biên rộng hơn). (C4) verdict Đứng ở mọi
  khung: naive (đuôi 92/99 s) → tái ghim 504 s > đuôi 5,1–5,5×;
  off40 (đuôi 132/139 s) → 3,6–3,8× — **KHÔNG MONG MANH**.
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.** Lý do: (i) mẫu cuối xa
  trần (48,77%, gap 3.301.248 kB); (ii) tái ghim cần 504 s ở tốc độ
  leo nhanh nhất toàn đời, gấp 3,6–3,8× đuôi mù dài nhất; (iii) balloon
  CHƯA BAO GIỜ chạm CEIL trên #220 (max 86,13%), 0 mẫu CEIL, 0 lần
  bal≥6M — khác hẳn #218 (7 lần chạm ĐÚNG CEIL) và #215 (16 mẫu CEIL).
- Caveat: (i) đầu đời mù ~184 s — không ảnh hưởng pin-cuối; (ii) đuôi
  mù 92–139 s dài hơn #216/#217 (3–5 s) — nhưng tái ghim 504 s vẫn
  gấp 3,6× đuôi dài nhất, verdict không phụ thuộc vào độ dài đuôi
  trong khoảng này; (iii) mẫu cuối đang leo nhẹ (+184.224 kB/phút) —
  nhưng từ vùng thấp (48,77%) nên cần tới 1.075 s mới chạm trần ở tốc
  độ đó.

### 3.2 Pin-cuối #221 — KHÔNG GHIM — ĐỀ XUẤT (trường hợp rõ ràng)

- Nguồn: log T9-257 lần 1 main + live trên #221 (n=61/61, 08:40:44–
  09:40:47Z / 08:40:46–09:40:46Z) — ĐẦY ĐỦ từ lúc sampler khởi động tới
  lúc daemon chết theo reboot #41 (chỉ mù 60m18s đầu đời + đuôi 21/22 s,
  xem §7). Script `t9-257-pin221.py` → `t9-257-pin221.out` (xem §10).
  Đếm lại độc lập bằng python (phương pháp thứ hai, từ log gốc):
  n=61/61, CEIL 0/0, maxbal 5.162.340/5.162.340, minavail
  745.144/627.556, last bal 3.213.216, gap 3.230.608, lastrise 302.752,
  maxrise 375.660 — KHỚP TỪNG SỐ. **T5-257 ĐÃ NỘP, ĐỒNG THUẬN** (T5 §2f:
  42 mẫu interim tới 09:21:46Z — max 80,11% CEIL, 0 CEIL, minavail
  745.144/627.556, mẫu cuối lúc đó 76,15% đang rơi; các số trùng khớp
  với chuỗi đầy đủ 61 mẫu — xem §10).
- **Mốc chết dùng cho phân tích: 09:41:08Z (btime #222 = 1796722868 —
  reboot #41 thật; T9-257 xác minh 09:42:31Z: btime + uptime -s +
  journal chỉ idx 0 = 3cd0cb61).** Đuôi tính từ btime này ở cả ba khung
  naive/off33/off40.
- Số liệu (cả hai sampler KHỚP từng số balloon):

| | T9-257 main (lần 1) | T9-257 live (lần 1) |
|---|---|---|
| n / khoảng | 61, 08:40:44–09:40:47Z | 61, 08:40:46–09:40:46Z |
| CEIL-samples | 0 | 0 |
| maxbal | 5.162.340 (**80,11%**) | 5.162.340 (**80,11%**) |
| minavail | 745.144 @09:05:45Z | 627.556 @09:05:46Z |
| first | 08:40:44Z bal 3.220.460 avail 2.849.548 load1 5,40 | 08:40:46Z bal 3.023.852 avail 3.102.772 load1 5,40 |
| last | **09:40:47Z bal 3.213.216 (49,87%) avail 2.156.900 load1 1,32 gap 3.230.608** | **09:40:46Z bal 3.213.216 (49,87%) avail 2.152.100 load1 1,32 gap 3.230.608** |
| max-rise | 375.660 kB/phút (08:52:44→08:53:44Z, trong S1) | 375.660 kB/phút (08:52:46→08:53:46Z, trong S1) |
| max-fall | −1.769.472 kB/phút (09:21:46→09:22:46Z, sau D1) | −1.769.472 kB/phút (09:21:46→09:22:46Z, sau D1) |
| last-pair-rise | **+302.752 kB/phút (ĐANG LEO)** | **+302.752 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **21 / 54 / 61 s** | **22 / 55 / 62 s** |
| tái ghim (max-rise) | **516 s (8,5× đuôi off40)** | **516 s (8,3× đuôi off40)** |
| tái ghim (last-pair-rise) | 640 s | 640 s |
| burst cần / burst-max #173 | **52.960,8 kB/s = 5,76×** | **52.106,6 kB/s = 5,66×** |
| bal≥6M | 0 | 0 |
| CEIL runs | [] | [] |

- UNION n=122, CEIL-samples=0, maxbal=5.162.340, minavail=627.556.
- Đầu đời mù ~3.585/3.587 s (wall-corrected; sinh 07:40:26Z → mẫu đầu
  08:40:44/46Z — 60m18s, gồm khe cuối đợt 256 56m35s + khe đầu đợt 257
  4m53s) — không ảnh hưởng pin-cuối (chỉ xét cuối đời, tiền lệ #208);
  T01-257 survey @08:39:47Z (trước khi sampler chạy): balloon
  4.741.300 kB (73,58% CEIL) — KHỚP quỹ đạo sampler (mẫu đầu
  08:40:44Z bal 3.220.460; balloon dao động mạnh đầu đời).
- Diễn biến cuối đời: balloon XÌ MẠNH sau D1 (max-fall −1.769.472
  kB/phút lúc 09:21:46–09:22:46Z), từ 4.907.204 (76,15%, lúc T5 nộp
  09:21:46Z) xuống 2.600.108 (40,35%) lúc 09:38:47Z, rồi leo trở lại
  3.213.216 (49,87%) lúc 09:40:47Z. Balloon đang ở VÙNG THẤP (dưới
  50% CEIL), xa trần, lúc daemon chết.
- Áp tiêu chí: (C1) mẫu cuối **dưới CEIL với gap 3.230.608 kB
  (50,13%)** ở CẢ HAI sampler — gap LỚN, hướng KHÔNG GHIM rõ ràng.
  (C2) tái ghim ở **max-rise 516 s ≫ đuôi off40 61/62 s** (hệ số
  8,5×/8,3×) — ĐẠT với biên rất rộng (rộng hơn cả #220: 3,6–3,8×).
  (C3) burst cần 5,76×/5,66× burst-max — VƯỢT 1,0× với biên lớn, ủng
  hộ KHÔNG GHIM. (C4) verdict Đứng ở mọi khung: naive (đuôi 21/22 s)
  → tái ghim 516 s > đuôi 23,5–24,6×; off40 (đuôi 61/62 s) → 8,3–
  8,5× — **KHÔNG MONG MANH**.
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.** Lý do: (i) mẫu cuối xa
  trần (49,87%, gap 3.230.608 kB); (ii) tái ghim cần 516 s ở tốc độ
  leo nhanh nhất toàn đời, gấp 8,3–8,5× đuôi mù dài nhất; (iii) balloon
  CHƯA BAO GIỜ chạm CEIL trên #221 (max 80,11%), 0 mẫu CEIL, 0 lần
  bal≥6M.
- Caveat: (i) đầu đời mù ~60 phút — không ảnh hưởng pin-cuối (chỉ xét
  cuối đời); (ii) mẫu cuối đang leo (+302.752 kB/phút) — nhưng từ vùng
  thấp (49,87%) nên cần tới 640 s mới chạm trần ở tốc độ đó; (iii)
  T5-257 interim (42 mẫu) ghi mẫu cuối 76,15% ĐANG RƠI — chuỗi đầy đủ
  61 mẫu cho thấy balloon rơi tiếp xuống 40,35% rồi mới leo lại lên
  49,87% — verdict KHÔNG GHIM không đổi, gap cuối còn LỚN HƠN interim
  (3.230.608 vs 1.536.620 kB).

### 3.3 Pin #222 — CHƯA PHÁN (boot còn sống)

- Sampler T9-257 lần 2 đo từ 09:44:13Z (29 mẫu/sampler tới freeze):
  balloon max tới freeze 5.402.168 (83,83% CEIL), CEIL 0; mẫu cuối 10:12:14Z bal 4.906.500 (76,14% CEIL, gap 1.537.324 kB, load1 2,20); max-rise 226.828 kB/phút (09:47:13→09:48:13Z); last-pair-rise +150.704 kB/phút; đuôi mù tới freeze naive 22/21 s, off33 55/54 s, off40 62/61 s; tái ghim ở max-rise 407 s = 6,6–6,7× đuôi off40; burst cần 2,70–2,74× burst-max #173. C1/C2/C3 đều ĐẠT với biên rộng — NHƯNG đây chỉ là STATUS (boot còn sống, 29 mẫu / 28 phút), KHÔNG phải pin-cuối. Script `t9-257-pin222.py` → `t9-257-pin222.out` (mốc 'chết' dùng FREEZE 10:12:36Z — đuôi tính tới lúc đóng băng). Pin #222 thuộc
  T9-258 (sau khi #222 chết) — parent không phán lúc này.

### 3.4 Pin #219 — KHÔNG ĐỦ DỮ KIỆN (parent-256 đã ghi nhận; không phán lại)

- Chỉ 1 mẫu survey T01-256 @05:39:37Z: balloon 6.215.948 kB (96,46%
  CEIL, gap 227.876 kB), MemAvailable 508.808 kB. Không sampler nào
  từng chạy trên #219. T9 không tự phán pin #219 (như T9-256 §3.2,
  T5-256 §2, T5-257 §2 — parent-256 đã ghi nhận).

### 3.5 Pin #218 — parent-256 đã phán FINAL = KHÔNG GHIM (T5/T9 đồng thuận;
xem §14.2-256 (f)). Pin #217 — parent-255 đã phán FINAL = KHÔNG GHIM.
Pin #216 — parent-254 đã phán FINAL = KHÔNG GHIM.

## §4. E-247 — KHÔNG có lần ghìm mới trên #220, #221 và #222; VẪN MỞ (tổng GIỮ 11)

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze; #195 = 33 lúc
  freeze. Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc); #196 (0 CEIL,
  max 99,38%); #212 run n=4 (dưới ngưỡng ≥10 — parent (f)-252 KHÔNG GHIM);
  #215 run dài nhất 6 < 10 (parent-254 KHÔNG tính cửa sổ 22:50–23:10Z là
  ghìm #12).

### 4.1 Trên #220 — KHÔNG có lần ghìm mới

- **0 mẫu CEIL trong 116 mẫu/sampler; max 86,13% CEIL** — chưa chạm trần
  lần nào. Không lần ghìm mới trên #220.

### 4.2 Trên #221 — KHÔNG có lần ghìm mới

- **0 mẫu CEIL trong 61 mẫu/sampler; max 80,11% CEIL** — chưa chạm trần
  lần nào. Không lần ghìm mới trên #221.

### 4.3 Trên #222 — KHÔNG có lần ghìm mới (tới lúc freeze)

- **0 mẫu CEIL trong 29 mẫu/sampler; max 83,83% CEIL** — chưa chạm trần lần nào. Không
  lần ghìm mới trên #222 tới lúc freeze.

### 4.4 Trên #219 — KHÔNG CÓ DỮ LIỆU (không sampler)

- Chỉ có snapshot T01-256 @05:39:37Z: balloon 96,46% CEIL — dưới trần,
  một điểm duy nhất. Không đủ để kết luận ghìm hay không (parent-256
  đã ghi nhận).

- **Tổng lần ghìm GIỮ 11.** E-247 VẪN MỞ — T9 không tự đóng.
- T5-257 ĐÃ NỘP, đồng thuận cho #220/#221 (T5 §3: không lần ghìm mới,
  tổng GIỮ 11). T5-258 đối chiếu cho #222.

## §5. B2 #66 (đợt 256, hoàn chỉnh) + B2 #67 (đợt 257, frozen) + live-check #74/#75 + birefnet

- **B2 #66 (đợt 256, cửa sổ quan sát được [05:43:44Z, 07:39:24Z]):
  537 spike** (frozen 326 + 211 sau freeze; spike đầu 05:43:45Z, cuối
  07:39:24Z — sau đó host #220 chết theo reboot #40; b2watch liveness
  sau 07:39:24Z không chứng minh được từ chính log spike, nhưng
  sampler + live + marker-watch cùng dừng 07:38:47–07:39:16Z chứng
  minh cell dừng viết).
- Theo giờ (#66): 05:xx **137**, 06:xx **254**, 07:xx **146** (frozen
  137 + 189 + 0; sau freeze +0 +65 +146).
- Theo top comm (#66): chrome **242**, MainThread **98**, hatch **66**,
  grep **42**, python3 **40**, ffmpeg **20**, apt-get **13**,
  WebKitWebProces **5**, find **4**, privsep-test-fu **3**, dpkg **2**,
  esbuild **1**, stat **1**. `ps still top` = 0.
- Theo boot (#66): **#220 537** (tổng 537 — KHỚP).
- Sau freeze (+211 spike, tất cả 06:42:42–07:39:24Z trên #220): chrome
  +69, MainThread +73, hatch +1, python3 +40, ffmpeg +17,
  WebKitWebProces +5, find +4, esbuild +1, stat +1 — các comm còn lại
  KHÔNG đổi (grep 42, apt-get 13, privsep-test-fu 3, dpkg 2). Chênh lệch
  do thời điểm freeze, KHÔNG phải mâu thuẫn phương pháp (tiền lệ B2 #63:
  492 vs 504; B2 #64: 296 vs 309; B2 #65: 406 vs 441).
- Dòng apt: **100 dòng**, TẤT CẢ trên #220 — không đổi so với frozen
  (0 dòng apt sau freeze T9 06:41:54Z — số 100 là số cuối; xem T9-256
  §5). Top-comm apt-get = 13 (chỉ tính lần apt-get đứng đầu snapshot).
- Trong cửa DECODE đợt 256 (b2watch; mốc P3-256 §13.1 làm chuẩn — xem
  đính chính (n)(13)-256): S1 **[05:49:07Z, 05:52:23Z] 38 spike,
  load1max 11,91**, top chrome 26 / apt-get 9 / grep 3; G1
  **[05:52:23Z, 05:52:38Z] 3 spike, load1max 5,44**, top grep 2 /
  apt-get 1; D1 **[05:52:38Z, 06:41:42Z] 243 spike, load1max 9,66**,
  top chrome 147 / hatch 64 / grep 29. (Số theo marker-watch 20 s của
  T9-256: S1 47 / D1 241 — lệch do cadence 20 s ở biên cửa; lấy mốc P3
  làm chuẩn theo đính chính (n)(13)-256.) W1 đợt 256 (b2watch): W1-1
  [07:17:21–07:21:07Z] **0 spike** — máy nhàn trong cửa (sampler load1
  0,36–0,98, n=4 mẫu/sampler; không spike nào vì load1 < 3,0).
- Caveat: (i) đầu đợt mù (sampler 7m53s; b2watch ~7m54s); (ii) đoạn
  07:39:16–08:35:51Z trên #221 là mù (không b2watch) — 537 là số spike
  QUAN SÁT ĐƯỢC trên #220; (iii) 211 spike sau freeze KHÔNG thay đổi
  các cửa S1/D1 theo mốc P3 (đều ngoài cửa; W1-1 0 spike).
- **T5-257 ĐÃ NỘP, KHỚP TỪNG SỐ** (T5 §5b: B2 #66 = 537, frozen 326 +
  211 sau freeze; T5 chạy script T9-256 trên log đầy đủ).
- **Live-check #74 (đợt 256, đầy đủ): KHÔNG ĐẠT.** Live 116 mẫu trong
  cửa sổ đợt 256 (frozen 59 + sau freeze 57, 05:43:46–07:38:47Z; toàn bộ
  #220); max avail 5.625.976 kB (@05:48:46Z) = 89,42% GUARD. **0/116
  mẫu ≥ GUARD** (consec tối đa 0 — kiểm bằng awk) nên **KHÔNG đủ 2 liên
  tiếp để WOULD-FIRE**. Tổng live = 7.730 + 116 = **7.846**. Chênh lệch
  với T9-256 frozen (59 mẫu / tổng 7.789): **+57 mẫu** sau freeze —
  chênh do thời điểm freeze.
  Caveat: live 05:35:51–05:43:46Z không quan sát được (khe mù đầu đợt
  7m55s, gồm reboot #39) + đoạn 07:39:16–08:35:51Z trên #221 là mù —
  116 là số mẫu QUAN SÁT ĐƯỢC. **T5-257 ĐÃ NỘP, KHỚP TỪNG SỐ**
  (T5 §5c: live #74 KHÔNG ĐẠT, tổng 7.846).
- **Birefnet (đợt 256, đầy đủ): 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round256-t9/`; 116/116
  mẫu live đợt 256 đều `trigger=watch consec=0` — kiểm trực tiếp bằng
  grep: 0 dòng `consec=1`, 0 dòng `consec=2`).
- **B2 #67 (đợt 257, frozen lúc nộp) = 311 spike** (log T9-257
  `b2-spikes-FROZEN.log`; spike đầu 08:40:45Z, cuối 10:10:42Z; load1 max
  watcher 8,28).
- Theo giờ (#67): 08:xx **69**, 09:xx **217**, 10:xx **25**.
- Theo top comm (#67): chrome **156**, WebKitWebProces **62**, MainThread **37**, python3 **26**, hatch **18**, ffmpeg **6**, grep **3**, apt-get **1**, stat **1**, find **1**. `ps still top` = 0.
- Theo boot (#67): **#221 265** + **#222 46** (tổng 311 — KHỚP).
- Dòng apt: **8 dòng, TẤT CẢ trên #221** (top-comm apt-get = 1).
- Trong cửa DECODE đợt 257 (b2watch; mốc P3-257 §13.1 làm chuẩn):
  S1 **[08:50:56Z, 08:53:53Z] 21 spike, load1max 6,19**, top chrome 11 / hatch 10;
  G1 **[08:53:53Z, 08:54:08Z] 0 spike**; D1 **[08:54:08Z, 09:19:34Z]
  88 spike, load1max 4,4**, top chrome 81 / hatch 7. Cửa ABORTED **[08:48:21Z,
  08:49:35Z] 2 spike, load1max 3,2**, top WebKitWebProces 1 / hatch 1 (smoke attempt 1 bị chặn, không probe nào
  chạy — xem P3-257 §13.2). W1 đợt 257 (b2watch): W1-1 [08:47:15Z,
  08:50:42Z] 7 spike, load1max 3,6, top WebKitWebProces 6 / hatch 1.
- Caveat: (i) đầu đợt mù (sampler 4m53s; b2watch ~4m54s); (ii) khe
  reboot #41 (b2watch 09:38:25Z → 09:44:14Z, 349 s); (iii) 311 là số spike QUAN
  SÁT ĐƯỢC tới freeze; cửa sổ đợt 257 còn chạy tới 11:35:51Z nên B2
  #67 đầy đủ thuộc T9-258.
- **Live-check #75 (đợt 257, frozen lúc nộp) = KHÔNG ĐẠT.** Live 90 mẫu
  tới freeze (08:40:46–10:12:15Z; #221 61 + #222 29); max avail 3.740.840 kB
  (@08:53:46Z) = 59,46% GUARD. **0/90 mẫu ≥ GUARD** (consec tối đa 0 —
  kiểm bằng awk) nên **KHÔNG đủ 2 liên tiếp để WOULD-FIRE**. Tổng live = 7.846 + 90 = **7.936**.
  Caveat: live 08:35:51–08:40:46Z không quan sát được (khe mù đầu đợt
  4m55s) + khe reboot #41 (09:40:46Z → 09:44:15Z, 209 s) — 90 là số
  mẫu QUAN SÁT ĐƯỢC tới freeze; cửa sổ đợt 257 còn chạy nên live #75
  đầy đủ thuộc T9-258.
- **Birefnet (đợt 257, frozen lúc nộp): 0 WOULD-FIRE, tổng FIRE giữ 2**
  (không có `birefnet-trigger.log` trong `autotrigger-live/round257-t9/`;
  90/90 mẫu live đợt 257 tới freeze đều `trigger=watch consec=0` —
  kiểm trực tiếp bằng grep: 0 dòng `consec=1`, 0 dòng `consec=2`).

## §6. ENOSPC — driver T9 (cho T2-257 / T2-258)

- `driver.out` (T9-256, trên #220 — driver chết ~07:39–07:40Z):
  open-256 05:44:06Z (#220): enospc **0**; mid-256 07:10:13Z (#220):
  enospc **43** (bắn ĐÚNG 1 lần — done-flag; headroom **0**);
  **close-256 08:30Z: KHÔNG BẮN — driver đã chết ~07:39–07:40Z (cùng
  reboot #40), trước mốc close ~51 phút.** Không có dòng "driver done"
  trong driver.out; không có dòng "REBOOT detected" (driver chết cùng
  host — không kịp ghi).
- **ENOSPC close-256 08:30Z = KHÔNG ĐO ĐƯỢC.** (i) Driver T9-256 chết
  ~07:39–07:40Z trước mốc close (sampler + live + marker-watch cùng
  dừng 07:38:47–07:39:16Z — bằng chứng host-level, xem §7). (ii) Journal
  volatile: `journalctl --list-boots` lúc T9-257 mở đợt chỉ liệt kê #221
  (f881ee35) — nhật ký boot #220 ĐÃ MẤT (T10-256c xác minh 07:41:28Z).
  (iii) Grep toàn bộ `hidden_files/round256-t9/` +
  `repo-1/benchmarks/`: không file nào khác ghi "No space left on device"
  sau 07:10:13Z (chỉ driver script + DRAFT nhắc tới). Số close-256 tại
  08:30Z không có nghĩa vì boot #220 (host đo đạc) đã chết ~07:40:26Z.
- **T2-257 phán ENOSPC #220 từ open-256 = 0 + mid-256 = 43** (điểm thứ 3
  không đo được vì driver chết theo reboot #40 — cùng mẫu close-255 và
  ENOSPC #214) **+ điểm T56-256** (4 @05:48:01Z → 22 @06:38:13Z →
  24 @06:42:42Z, theo agg-256 §14.1 (e) — T56 đếm journal trực tiếp;
  khớp hướng tăng với driver: 0 @05:44:06Z → 4 @05:48:01Z → 22
  @06:38:13Z → 24 @06:42:42Z → 43 @07:10:13Z).
- `headroom-log.txt` (T9-256): open-256 headroom **0** (ceiling
  64.256); mid-256 headroom **0** (cap 30.000, ceiling 64.256).
- **ENOSPC #219 → T2-256 đã phán FINAL = UNDETERMINED** (parent (e)-256:
  chuỗi 121 → 122; set 66 → 67; consecutive 56 → 57; điểm cuối 3 —
  T01-256 @05:39:30Z). **ENOSPC #217/#218 → T2-256 đã phán FINAL =
  UNDETERMINED** (parent (e)-256: #217 chuỗi 119 → 120; #218 chuỗi
  120 → 121). Neo chuỗi cho T2-257: **122 / set 67 / consecutive 57**
  (sau #219).
- `driver.out` (T9-257 lần 1, trên #221 — driver chết ~09:41Z):
  open-257 08:40:48Z (#221): enospc **11** (enospc-inotify 11,
  enospc-failed 11; headroom **0**, ceiling 64.256);
  **mid-257 10:10Z + close-257 11:30Z: KHÔNG BẮN — driver đã chết
  ~09:41Z (cùng reboot #41), trước mốc mid ~29 phút.** Không có dòng
  "driver done" trong driver.out; không có dòng "REBOOT detected"
  (driver chết cùng host — không kịp ghi).
- **ENOSPC mid-257 + close-257 trên #221 = KHÔNG ĐO ĐƯỢC.** (i) Driver
  T9-257 lần 1 chết ~09:41Z trước mốc mid (sampler + live +
  marker-watch cùng dừng 09:40:46–09:41:29Z — bằng chứng host-level,
  xem §7). (ii) Journal volatile: `journalctl --list-boots` lúc
  09:42:31Z chỉ liệt kê #222 (3cd0cb61) — nhật ký boot #221 ĐÃ MẤT.
  (iii) Các điểm đo độc lập còn lại trên #221 (journal đã mất nên
  không đếm lại được sau reboot): T01-257 **10 @08:40:39Z** (đếm trực
  tiếp `journalctl --boot=0`, dòng đầu 07:53:55Z theo T56); T56-257
  **12 @08:42:26Z → 47 @09:22:03Z** (dòng đầu 07:53:55Z boot+13m29s,
  dòng cuối 09:21:45Z, cadence ~70 s; gap 08:04:07Z → 08:40:35Z 36m28s
  chưa rõ nguyên nhân — T56 ghi nhận). Chuỗi tăng khớp nhau: 10
  @08:40:39Z (T01) → **11 @08:40:48Z (T9 driver)** → 12 @08:42:26Z
  (T56) → 47 @09:22:03Z (T56). Chênh T01 (10) vs T9 (11) là do thời
  điểm đo (9 s, cadence ~70 s) — KHÔNG phải mâu thuẫn phương pháp.
  **T2-257 ĐÃ NỘP, phán ENOSPC #221 = UNDETERMINED FINAL (đề xuất) từ
  open-257 = 11 (+ T01 10 + T56 12→47); mid/close-257 trên #221 KHÔNG
  ĐIỂM** (chuỗi 123 → 124; set 68 → 69; consecutive 58 → 59 — parent
  quyết FINAL ở §14.2-257).
- `driver.out` (T9-257 lần 2, trên #222 — driver relaunch vẫn chạy):
  relaunch-257 09:44:17Z (#222): enospc **2** (enospc-inotify 2,
  enospc-failed 2; headroom **0**, ceiling 64.256); mid-257-222 10:10:18Z
  enospc **14** (enospc-inotify 14, enospc-failed 14; headroom **3**, ceiling 64.256), close-257-222 ~11:30Z (driver lần 2 vẫn chạy sau khi nộp cờ,
  như mẫu 252–256). **LƯU Ý QUAN TRỌNG:** các điểm mid-257-222 /
  close-257-222 đo journal của **#222** (tag có hậu tố -222 để tránh
  nhầm) — KHÔNG phải điểm #221. **ENOSPC #222 → T2-258** (từ
  relaunch-257 = 2 + mid-257-222 + close-257-222).
- **ENOSPC #217 = UNDETERMINED — FINAL + ENOSPC #218 = UNDETERMINED —
  FINAL + ENOSPC #219 = UNDETERMINED — FINAL** (parent đã phán ở
  §14.2-256 (e); T2-256 đã phán).

## §7. Cell đóng băng — NGHI VẤN trên #220; KHÔNG tái diễn trên #221; #222 CHƯA CÓ dấu hiệu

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
  nghĩa bằng chính log tường, xem §3.1 T9-256). **KHÔNG tái diễn** —
  sampler viết tới sát lúc host chết (0/3 s, ngắn nhất từng đo kể từ
  #213).
- Trên #219 (đợt 256): **KHÔNG CÓ DỮ LIỆU** — không sampler T9 nào chạy
  trên #219 (chỉ snapshot T01-256 @05:39:37Z: balloon 96,46% CEIL).
  Không thể kết luận đóng băng hay không.
- Trên #220 (đợt 256, ĐẦY ĐỦ — mốc chết btime #221 07:40:26Z):
  sampler main mẫu cuối **07:38:54Z**, live mẫu cuối **07:38:47Z**,
  marker-watch mẫu cuối **07:39:16Z CLEAR**, b2watch spike cuối
  **07:39:24Z** (load1 11,13); btime chết 07:40:26Z. Đuôi naive:
  sampler **92 s / 99 s**, marker-watch **70 s**, b2watch **62 s**;
  khung off40: sampler **132 s / 139 s**, marker-watch **110 s**,
  b2watch **102 s**. **NGHI VẤN — KHÔNG KẾT LUẬN ĐƯỢC:** (i) cả 3
  daemon dừng viết cùng lúc trong khi load1 ~11 (b2watch thiếu ~9
  spike liên tiếp — với load1 ≥ 3, watcher phải bắn mỗi ~7 s); (ii)
  đuôi DÀI HƠN NHIỀU so với #216/#217 (naive 3–5 s) nhưng NGẮN HƠN
  NHIỀU so với #215 (naive 548 s); (iii) KHÔNG phân biệt được "cell
  đóng băng ~07:39:2xZ rồi host chết 07:40:26Z" với "host chết thật
  ~07:39:2xZ (giờ tường) rồi #221 boot chậm ~99 s (khung btime)" bằng
  dữ kiện hiện có — btime #221 chỉ cho biết #221 sinh lúc nào, không
  cho biết #220 chết lúc nào trong khung tường. Balloon lúc dừng viết:
  3.142.576 (48,77% CEIL), đang leo nhẹ — KHÔNG dính trần (khác #215:
  ĐÚNG CEIL lúc đóng băng). **T9 KHÔNG phán tái diễn hay không — parent/
  T10 quyết** có tính đây là lần đóng băng thứ 2 hay chỉ là reboot
  thường với boot chậm. **T5-257 §2e đồng thuận khung này** ("dừng đo
  ~59–62 s trước btime #221; KHÔNG phân biệt được đóng băng ngắn với
  shutdown của reboot do journal #220 đã mất").
- Trên #221 (đợt 257, ĐẦY ĐỦ — mốc chết btime #222 09:41:08Z):
  sampler main mẫu cuối **09:40:47Z**, live mẫu cuối **09:40:46Z**,
  marker-watch mẫu cuối **09:41:29Z CLEAR**, b2watch spike cuối
  **09:38:25Z** (load1 3,01; load1 < 3,0 sau đó nên không spike nào
  được sinh ra — liveness của watcher sau 09:38:25Z không chứng minh
  được từ chính log spike). Đuôi naive: sampler **21 s / 22 s**,
  marker-watch **−21 s** (viết SAU btime chết ở khung naive — do đồng
  hồ tường nhanh ~33–40 s so với btime: chết ở khung tường ~09:41:41–
  48Z); khung off40: sampler **61 s / 62 s**, marker-watch **19 s**.
  **KHÔNG tái diễn** — daemon viết tới sát reboot (đuôi naive 21/22 s,
  ngắn hơn nhiều so với #220: 92/99 s; tương đương #216/#217 ở bậc
  độ lớn). Balloon lúc dừng viết: 3.213.216 (49,87% CEIL), đang leo —
  KHÔNG dính trần. **Bằng chứng reboot THẬT (phân biệt với #38):**
  triple requeue @09:41:53Z cho run d617361b (muse.db: eids
  14190/14191/14192 — requeued_after_restart + dispatched +
  reattached_after_restart) — xem §0.
- Trên #222 (đợt 257): sampler T9-257 lần 2 chạy từ 09:44:13Z tới freeze
  10:12:14Z KHÔNG khe (n=29, max gap 61 s — trừ khe reboot #41); boot vẫn
  #222 lúc nộp ~10:2xZ — chưa có reboot mới, chưa có dấu hiệu đóng băng.
  Theo dõi tiếp tới close-257-222 (T9-258).

## §8. Tự báo ghi phi-append — 0 lần trong cửa DECODE 257 (S1/D1/G1 + cửa ABORTED), 0 lần trong cửa W1

- Đợt 256: cửa DECODE (mốc P3-256 §13.1 làm chuẩn): S1 [05:49:07Z,
  05:52:23Z], G1 [05:52:23Z, 05:52:38Z] (15 s), D1 [05:52:38Z,
  06:41:42Z]; W1-1 [07:17:21–07:21:07Z] (attempt1 yên #121, theo
  T4-256 §12). T9-256 0 file phi-append trong S1/D1/G1 (xem T9-256 §8);
  W1-1 xảy ra SAU khi T9-256 nộp cờ — T9-257 kiểm lại: `find
  round256-t9 -newermt "2026-12-08 07:17:21" ! -newermt
  "2026-12-08 07:21:07"` → **TRỐNG — 0 file**.
- Đợt 257: cửa DECODE (mốc P3-257 §13.1 làm chuẩn — P3-257 ĐÃ NỘP):
  - **W1-1: [08:47:15Z, 08:50:42Z]** (T4 mở W1 attempt1 08:47:15Z,
    cả 3 marker; đóng 08:50:42Z theo T4-257 (cửa W1-1 [08:47:15Z,
    08:50:42Z]; P3-257 §13.2 ghi ~08:50:46Z — lệch 4 s, lấy mốc T4
    làm chuẩn cho W1); marker-watch T9
    quan sát W1-ACTIVE PRESENT 08:47:27–08:50:27Z, CLEAR 08:50:47Z).
  - **Cửa ABORTED: [08:48:21Z, 08:49:35Z]** (smoke attempt 1 bị chặn
    exit 3 vì W1 present; driver khởi động 08:48:21Z, marker DECODE
    đặt, long pass chờ W1 chưa đo gì — driver bị kill, trap EXIT gỡ
    marker 08:49:35Z; KHÔNG probe nào chạy — P3-257 §13.2. Đây là
    DECODE-MEASURING nhấp nháy mà marker-watch T9 quan sát: PRESENT
    08:48:27–08:49:27Z, CLEAR 08:49:47–08:50:47Z.)
  - **S1 (smoke retry): [08:50:56Z, 08:53:53Z]** (smoke retry exit=0;
    marker-watch T9 quan sát PRESENT 08:51:07–08:53:47Z, CLEAR
    08:54:07Z — lệch cadence 20 s ở biên, lấy mốc P3 làm chuẩn).
  - **G1: [08:53:53Z, 08:54:08Z]** (15 s; marker-watch T9: 1 mẫu CLEAR
    08:54:07Z).
  - **D1 (driver): [08:54:08Z, 09:19:34Z]** (25m26s; marker-watch T9
    quan sát PRESENT 08:54:27–09:19:28Z, CLEAR 09:19:48Z — lệch cadence
    20 s ở biên, lấy mốc P3 làm chuẩn).
  **T9-257 0 file phi-append trong S1/D1/G1, trong cửa ABORTED và trong
  cửa W1:** kiểm `find round257-t9 -newermt "2026-12-08 08:47:15" !
  -newermt "2026-12-08 09:19:34"` (chạy lúc 10:19:05Z, gate CLEAR): **TRỐNG — 0 file**.
  Lưu ý phương pháp: find chỉ bắt file có mtime
  CUỐI trong cửa — các log daemon vẫn append sau cửa nên mtime nằm
  ngoài cửa; append cadence được MIỄN theo lệ đo lường đứng.
- Mọi lần ghi phi-append của T9-257 đều sau kiểm gate CLEAR: copy kit
  (08:40Z, trước W1/S1), START.txt (08:41Z, trước W1/S1), script phân
  tích + .out + windows + freeze (10:12–10:19Z, sau khi D1 đóng 09:19:34Z, gate
  CLEAR), relaunch driver + START.txt bổ sung (09:44–09:45Z, sau D1,
  gate CLEAR). Append trong cửa: chỉ append cadence của
  sampler/b2watch/driver/live/marker-watch (MIỄN theo lệ đo lường đứng).
- Lớp đo đạc append theo cadence được miễn trừ theo lệ (p)-204..208
  (parent xác nhận miễn trừ; T9 không tự miễn thêm).
- Đính chính (n)(13)-256 áp dụng đúng đợt này: marker-watch của T9 cho
  S1/D1 lệch ~11–19 s so với mốc chính xác của P3 (cadence 20 s) — lấy
  mốc P3 làm chuẩn; số B2/sampler trong cửa ở §5 dùng mốc P3.

## §9. Nhật ký gate + daemon (T9-257)

- 08:35:51Z: đợt 257 mở (cron 15:35:51 +07 08/12); task tới 08:39:20Z;
  kiểm /proc — sampler/driver/b2watch/live T9-256 ĐÃ CHẾT (không còn
  pid 8042/8064/8106/8197/8792); boot lúc đó #221 (f881ee35, btime
  1796715626 = 07:40:26Z).
- 08:39–08:40Z: kiểm 7 marker — CLEAR; xác minh neo parent-256
  (agg-256 102.606 B / `730ab427` — KHỚP); phát hiện sampler T9-256
  viết tới 07:38:54Z (reboot #40 — xem §0); copy kit 256→257.
- ~07:40:26Z: **reboot #40** (#220 → #221, btime 1796715626) — T9-257
  phát hiện lúc mở đợt (boot_id đọc được đã là f881ee35); T10-256c đã
  xác minh độc lập 07:41:28Z + parent (c)-256 chấp nhận.
- 08:40:22Z + 08:40:41Z: kiểm gate đủ 7 marker — CLEAR; không có
  round-in-progress.md.
- 08:40:44–48Z: khởi động 5 daemon MỚI trên #221 bằng setsid nohup +
  đường dẫn tuyệt đối (sampler 100266, b2watch 100342, live 100420,
  driver 100579, marker-watch 100505) — cả 5 sống ngay lần đầu; driver
  bắn open-257 08:40:48Z (enospc=11, headroom=0).
- 08:41Z: viết START.txt (ghi rõ reboot #40 + close-256 KHÔNG ĐO ĐƯỢC
  + không daemon nào trên #220 sau 07:39:24Z).
- 08:47:15–08:50:46Z: W1-1 (T4 yên #122 attempt1; W1-ACTIVE PRESENT
  08:47:27–08:50:27Z theo marker-watch); DECODE-MEASURING nhấp nháy
  PRESENT 08:48:27–08:49:27Z (cửa ABORTED [08:48:21Z, 08:49:35Z] —
  smoke attempt 1 bị chặn, P3-257 §13.2).
- 08:50:56–08:53:53Z: S1 (smoke retry exit=0); G1 08:53:53–08:54:08Z
  (15 s); D1 08:54:08–09:19:34Z (marker PRESENT liên tục theo watch tới
  09:19:28Z).
- 09:19:34Z: D1 đóng (marker GO 09:19:34Z theo P3; watch CLEAR
  09:19:48Z).
- 09:22:05Z: snapshot an toàn 257 log vào /tmp (sampler 42 mẫu, live 42,
  b2 1.890 dòng, marker 124 dòng) — phòng reboot trước freeze.
- ~09:41:08Z: **reboot #41** (#221 → #222, btime 1796722868) — T9-257
  phát hiện lúc 09:42:04Z (boot_id đọc được đã là 3cd0cb61; waiter nền
  sleep tới 10:12Z chết theo SIGTERM ~09:41:37Z). 5 daemon lần 1 CHẾT
  theo (sampler mẫu cuối 09:40:47Z, marker-watch 09:41:29Z CLEAR).
  09:48Z: T9-257 kiểm độc lập muse.db — triple requeue @09:41:53Z cho
  run d617361b (eids 14190/14191/14192) KHỚP xác minh của worker lúc
  09:45:20Z — reboot #41 THẬT (không phải di-chuyển-phiên).
  **/tmp BỊ XÓA theo reboot #41 (lần 3):** toàn bộ phân tích 256-đầy-đủ
  + pin220 + DRAFT trong /tmp/t9-257 đã mất; đã chạy lại từ log gốc
  trên đĩa chia sẻ (số khớp từng số với lần chạy trước — xem §10) +
  viết lại DRAFT vào kit dir (sống qua reboot). Bài học đứng: **KHÔNG
  để bản duy nhất của phân tích/DRAFT trong /tmp — /tmp chết theo
  reboot; kit dir trên đĩa chia sẻ mới là nơi sống sót.**
- 09:43:52Z: kiểm gate đủ 7 marker — CLEAR (D1 đã đóng; không W1 nào
  đang chạy).
- 09:44:13–17Z: RELAUNCH 5 daemon MỚI trên #222 bằng setsid nohup +
  đường dẫn tuyệt đối (sampler 3310, b2watch 3325, live 3338,
  driver-relaunch 3362, marker-watch 3349) — cả 5 sống ngay lần đầu;
  driver bắn relaunch-257 09:44:17Z (enospc=2, headroom=0, journal
  #222). Ghi bổ sung vào START.txt (09:45Z).
- 10:12:56Z: kiểm gate đủ 7 marker — CLEAR; kiểm /proc — 5 process pid
  3310/3325/3338/3349/3362 ĐỀU SỐNG; boot #222 (3cd0cb61); đóng băng
  3 log (ram-sampler / b2-spikes / live) thành *-FROZEN.log +
  FREEZE.txt (10:12:36Z); chạy phân tích 256-đầy-đủ (chạy lại sau mất /tmp) +
  pin220 + pin221 + pin222-status + 257-frozen; đếm lại độc lập (phương pháp thứ hai) KHỚP TỪNG SỐ.
- ~10:2xZ: kiểm gate đủ 7 marker — CLEAR; kiểm /proc lần cuối — 5
  process pid 3310/3325/3338/3349/3362 ĐỀU SỐNG; boot #222 (3cd0cb61);
  viết LIMITS cuối + .done + paths.

## §10. File + đối chiếu

- `hidden_files/round257-t9/START.txt` — pid + START 5 daemon lần 1 trên
  #221 + ghi chú reboot #40 + close-256 KHÔNG ĐO ĐƯỢC + bổ sung reboot
  #41 + RELAUNCH 5 daemon lần 2 trên #222 (09:44–09:45Z).
- `hidden_files/round257-t9/DRAFT_LIMITS.md` — bản nháp LIMITS này (viết
  lại sau khi /tmp bị xóa theo reboot #41).
- `hidden_files/round257-t9/t9-257-pin220.py` → `t9-257-pin220.out`
  (pin #220, log T9-256 đầy đủ trên #220, mốc chết btime #221
  07:40:26Z).
- `hidden_files/round257-t9/t9-257-pin221.py` → `t9-257-pin221.out`
  (pin #221, log T9-257 lần 1 đầy đủ trên #221, mốc chết btime #222
  09:41:08Z).
- `hidden_files/round257-t9/t9-257-pin222.py` → `t9-257-pin222.out`
  (pin #222 STATUS — boot còn sống; log T9-257 lần 2 tới freeze 10:12:14Z, mốc 'chết' dùng FREEZE 10:12:36Z, đuôi tính tới lúc đóng băng; KHÔNG phải pin-cuối).
- `hidden_files/round257-t9/t9-257-analyze-256full.out` (main 256 đầy đủ,
  116 mẫu) + `t9-257-live-analyze-256full.out` (live 256 đầy đủ, 116
  mẫu) + `t9-257-b2-256full.out` (B2 #66 đầy đủ, 537 spike) — chạy từ
  script T9-257 (`t9-257-analyze.py`, `t9-257-live-analyze.py`,
  `t9-257-b2-analyze.py` + `t9-256-windows.py`, cửa S1/D1/G1 đợt 256
  theo mốc P3-256 §13.1 làm chuẩn — xem §5). **Chạy lại lần 2 sau khi
  /tmp bị xóa theo reboot #41 — số KHỚP TỪNG SỐ với lần chạy 1** (main
  n=116 min 415.120 maxbal 5.550.320 ceil 0; live n=116 min 397.512;
  B2 537).
- `hidden_files/round257-t9/t9-257-analyze-257frozen.out` (main 257
  frozen, 90 mẫu) + `t9-257-live-analyze-257frozen.out` (live 257
  frozen, 90 mẫu) + `t9-257-b2-257frozen.out` (B2 #67 frozen, 311
  spike) — chạy từ script T9-257 (`t9-257-analyze.py`,
  `t9-257-live-analyze.py`, `t9-257-b2-analyze.py` +
  `t9-257-windows.py`, cửa S1/D1 đợt 257 theo mốc P3-257 §13.1 —
  P3-257 ĐÃ NỘP).
- `hidden_files/round257-t9/t9-257-windows.py` — cửa S1/D1/G1 đợt 257
  (S1 [08:50:56Z, 08:53:53Z], G1 [08:53:53Z, 08:54:08Z], D1
  [08:54:08Z, 09:19:34Z] theo P3-257 §13.1; cửa ABORTED [08:48:21Z,
  08:49:35Z]; W1-1 [08:47:15Z, 08:50:42Z]).
- `hidden_files/round257-t9/marker-watch.log` — log marker-watch 257
  (lần 1 từ 08:40:47Z + lần 2 từ 09:44:16Z; 20 s cadence; khe reboot
  #41 09:41:29Z → 09:44:16Z).
- `hidden_files/round257-t9/t9-257-driver.sh` — driver lần 1 trên #221
  (open-257 08:40:48Z enospc=11; mid/close-257 KHÔNG BẮN — chết theo
  reboot #41).
- `hidden_files/round257-t9/t9-257-driver-relaunch.sh` — driver lần 2
  trên #222 (relaunch-257 09:44:17Z enospc=2; mid-257-222 10:10Z,
  close-257-222 11:30Z).
- `hidden_files/round257-t9/ram-sampler-256FULL.log` +
  `live-256FULL.log` + `b2-256FULL.log` — bản sao log T9-256 đầy đủ
  (116/116 mẫu, 537 spike) để phân tích không đụng log gốc.
- Đếm lại độc lập bằng python (phương pháp thứ hai,
  `t9-257-xcheck-256full.txt`): main 256 đầy đủ (n=116, min 415.120,
  maxbal 5.550.320, ceil 0) + live 256 đầy đủ (n=116, min 397.512,
  maxbal 5.550.320, ceil 0, maxavail 5.625.976 = 89,42% GUARD,
  ≥GUARD 0) + B2 #66 (537; #220 537; S1-P3 38 / D1-P3 243 /
  G1-P3 3) + birefnet 256 (0 dòng consec=1/2, không trigger log) —
  KHỚP TỪNG SỐ (xem §2/§3/§4/§5). Đếm lại pin #220 (phương pháp thứ
  hai, `t9-257-xcheck-257pin220.txt`): n=116/116, ceil 0/0, maxbal 5.550.320, minavail 415.120/397.512, last bal 3.142.576, gap 3.301.248, lastrise 184.224, max-rise 393.216/392.756, tails 92/99 s — KHỚP TỪNG SỐ. Đếm lại pin #221 (phương pháp thứ
  hai, `t9-257-xcheck-257pin221.txt`): n=61/61, maxbal 5.162.340,
  minavail 745.144/627.556, last bal 3.213.216, gap 3.230.608,
  lastrise 302.752, maxrise 375.660 — KHỚP TỪNG SỐ. Xcheck 257-frozen
  (`t9-257-xcheck-257frozen.txt`): main n=90 min 429.236 maxbal 5.402.168 ceil 0 + live n=90 min 426.740 maxavail 3.740.840 = 59,46% GUARD, ≥GUARD 0 + B2 #67 311 (#221 265 / #222 46; W1-1 7 / S1 21 / D1 88 / R222 45) — KHỚP TỪNG SỐ.
- **T5-257 ĐÃ NỘP** (`docs/PHASE9_ROUND257_T5_LIMITS.md` + `.done`,
  50.980 B, 09:23:33Z — TRƯỚC reboot #41): pin #220 KHÔNG GHIM đề xuất
  FINAL, rõ ràng (0 CEIL, gap 3.301.248 = 51,23%, tái ghim 503,7/504,3 s,
  burst 5,98× theo đuôi 60 s) — **KHỚP T9 TỪNG SỐ** (T5 chạy script
  T9-256 trên log đầy đủ + xcheck độc lập: n=116/116, min 415.120/
  397.512, CEIL 0/0, maxbal 5.550.320, B2 537); RAM-min 256 đầy đủ
  415.120/397.512 — **BẰNG ĐÚNG số frozen**; B2 #66 = 537; live #74
  KHÔNG ĐẠT, tổng 7.846; Replay #220 = FULL đề xuất FINAL; (m) #220 = 1
  đề xuất FINAL; (m) #221 = 1 RAW; E-247 không lần ghìm mới, tổng GIỮ
  11; pin #221 CHỈ QUAN SÁT (42 mẫu interim: max 80,11% CEIL, 0 CEIL,
  minavail 745.144/627.556 — **KHỚP chuỗi đầy đủ 61 mẫu của T9**);
  cell #220 dừng đo ~59–62 s trước btime #221 (đồng thuận khung nghi
  vấn của T9 §7). T5-257 chưa có pin #221 đầy đủ (nộp trước reboot
  #41) — T5-258 đối chiếu.
- **T01-257 ĐÃ NỘP** (`docs/PHASE9_ROUND257_T01_LIMITS.md` + `.done`,
  37.078 B, 09:22:11Z): ENOSPC #221 mở **10 @08:40:39Z** (đếm trực tiếp
  journalctl) — chênh 1 với open-257 = 11 @08:40:48Z của T9 do thời
  điểm (cadence ~70 s); balloon #221 survey 4.741.300 kB (73,58% CEIL)
  @08:39:47Z — KHỚP quỹ đạo sampler T9.
- **T56-257 ĐÃ NỘP** (`docs/PHASE9_ROUND257_T56_LIMITS.md` + `.done`,
  29.129 B, 09:24:56Z): POSTBOOT #221 PASS đề xuất, CHƯA FINAL (verify
  08:42:52Z md5 `0cd48c34`); ENOSPC #221 **12 @08:42:26Z → 47
  @09:22:03Z** (dòng đầu 07:53:55Z; gap 08:04:07Z → 08:40:35Z 36m28s);
  STALE 21 → 22 (1 orphan mới do reboot #40); 2 cửa DECODE (S1
  08:48:21–08:49:35Z = cửa ABORTED của P3; D1 08:54:08–09:19:34Z);
  watcher-257 pid 103311 trên #221 (CHẾT theo reboot #41 — T56-258
  tiếp quản); marker 146 → 147 đề xuất.
- **P3-257 ĐÃ NỘP** (`docs/PHASE9_ROUND257_P3_LIMITS.md` + `.done`,
  46.990 B, 09:38:50Z): S1 [08:50:56Z, 08:53:53Z], G1 15 s [08:53:53Z,
  08:54:08Z], D1 [08:54:08Z, 09:19:34Z]; cửa ABORTED [08:48:21Z,
  08:49:35Z]; (A) KHÔNG ĐẠT (2 mẫu đơn lẻ); sampler v2 CHẠY THẬT.
- **T7-257 ĐÃ NỘP** (`docs/PHASE9_ROUND257_T7_LIMITS.md` + `.done`,
  55.980 B, 09:24:24Z): CA #89 — xem T7 (T9 không phán CA).
- **T2-257 ĐÃ NỘP** (`docs/PHASE9_ROUND257_T2_LIMITS.md` + `.done`):
  (m) #221 = 1 FINAL (đề xuất; n (m) 113/131 → 114/132); ENOSPC #220 =
  UNDETERMINED FINAL (đề xuất; chuỗi 122 → 123; set 67 → 68;
  consecutive 57 → 58); ENOSPC #221 = UNDETERMINED FINAL (đề xuất; boot
  đã chết; chuỗi 123 → 124; set 68 → 69; consecutive 58 → 59) — KHỚP
  neo T9 (122 / set 67 / consecutive 57 sau #219) + điểm đo §6.
- **T4-257 ĐÃ NỘP** (`docs/PHASE9_ROUND257_T4_LIMITS.md` + `.done`):
  yên #122: 1 LƯỢT HỢP LỆ (attempt1-f881ee35 duy nhất, exit 0); W1-1
  [08:47:15Z, 08:50:42Z] CÓ SỰ KIỆN (P2 4 file + P3 7 file birth; repo-1
  0; F-257-T4-2 mới; chuỗi 0-vi-phạm GIỮ 0); DECODE neo 99 → 101 đề xuất
  (2 F: F-257-T4-1, F-257-P1-1).
- **T1-257 ĐÃ NỘP** (`docs/PHASE9_ROUND257_T1_LIMITS.md` + `.done`):
  backfill claimed VẪN NULL (lần đọc #6, 08:40Z); sub-60: 26 run /
  tổng cf 236; CA #87 = run 31ae1aea, cf 64 (đính chính T1-256).

## §11. Bàn giao T9-258 / T10-257

- mid-257-222 10:10Z + close-257-222 11:30Z thuộc T9-258 (driver T9-257
  lần 2 vẫn chạy sau khi nộp cờ; done-flag đã đặt — bắn đúng 1 lần như
  mid-252/mid-253/mid-254/mid-255/mid-256). **LƯU Ý:** mid/close-257-222
  đo journal #222 — ENOSPC #222 thuộc T2-258, KHÔNG phải điểm #221.
- Pin #220 + pin #221 chờ parent quyết FINAL ở §14.2-257 (T9 đề xuất
  KHÔNG GHIM cả hai — trường hợp rõ ràng, xem §3.1/§3.2; biên rộng:
  #220 tái ghim 504 s = 3,6–3,8× đuôi off40, burst 2,58–2,72×;
  #221 tái ghim 516 s = 8,3–8,5× đuôi off40, burst 5,66–5,76× —
  KHÔNG như #218).
- Pin #222 chờ T9-258 (sau khi #222 chết; sampler T9-257 lần 2 đang đo
  từ 09:44:13Z).
- E-247: T9 đề xuất KHÔNG lần ghìm mới trên #220 (0 CEIL), #221 (0
  CEIL) và #222 tới freeze (0 CEIL) theo chuẩn ≥10 (tổng GIỮ 11) —
  parent quyết FINAL. E-247 VẪN MỞ.
- ENOSPC #220 → T2-257 (từ open-256 = 0 + mid-256 = 43 + T56-256
  4→22→24; close-256 KHÔNG ĐO ĐƯỢC). ENOSPC #221 → T2-257 (từ open-257
  = 11 + T01 10 @08:40:39Z + T56 12 @08:42:26Z → 47 @09:22:03Z;
  mid/close-257 trên #221 KHÔNG ĐO ĐƯỢC — journal mất theo reboot #41).
  ENOSPC #222 → T2-258 (từ relaunch-257 = 2 + mid-257-222 +
  close-257-222). (m) #221 = 1 — T2-257 ĐÃ NỘP, đề xuất FINAL (legs
  46,209/46,261/46,319 ms — parent-256 đã tính; n (m) 113/131 →
  114/132) — parent quyết FINAL ở §14.2-257. (m) #222 RAW →
  T2-258. POSTBOOT #221 PASS đề xuất, CHƯA FINAL → parent/T10 phán
  FINAL khi #221 chết (T56-257 xác nhận; nay #221 ĐÃ CHẾT 09:41:08Z).
  Replay #220 = FULL đề xuất FINAL → T5-257 đã đề xuất (parent quyết).
  Replay #221 = HOÀN TẤT sau repair (T5-257) → T5-258/T56-258 phán
  FULL/KHÔNG CHẠY.
- B2 #67 + live #75 + RAM-min 257 (đầy đủ) → T9-258/T5-258. Pin #222 →
  T9-258 (sau khi #222 chết).
- W1 đợt 257: W1-1 [08:47:15Z, 08:50:42Z] đã có lúc T9-257 nộp cờ —
  T4-257 chạy W1 (yên #122) tiếp sau D1 (attempt2?); T9-258 kiểm lại
  W1-257 từ log đầy đủ.
- Đính chính đứng (ghi vào §14.2-257 nếu parent chấp nhận): **(a)** RAM-min
  256 đầy đủ 415.120/397.512 — TRÙNG số frozen (57 mẫu sau freeze không
  hạ min; chỉ thêm band <512k @06:43:49Z; T5-257 đồng thuận); **(b)**
  reboot #40 (#220→#221 ~07:40:26Z) giữa hai đợt, giết toàn bộ daemon
  T9-256 + close-256 không đo được; **(c)** pin #220 KHÔNG GHIM rõ ràng
  (0 CEIL, gap 3.301.248 kB); **(d)** cell #220 dừng viết cùng lúc
  07:38:54–07:39:24Z — NGHI VẤN đóng băng ngắn, không kết luận được
  (xem §7; T5-257 đồng thuận khung); **(e)** reboot #41 (#221→#222
  ~09:41:08Z) GIỮA đợt 257, SAU D1 — reboot THẬT (không phải
  di-chuyển-phiên như #38 — bằng chứng: triple requeue @09:41:53Z cho
  run d617361b, muse.db eids 14190/14191/14192, T9-257 kiểm độc lập
  KHỚP xác minh worker 09:45:20Z), giết toàn bộ daemon T9-257 lần 1
  + /tmp
  (lần 3) + mid/close-257 trên #221 không đo được; T9-257 đã RELAUNCH
  trên #222 09:44:13–17Z; **(f)** pin #221 KHÔNG GHIM rõ ràng (0 CEIL,
  gap 3.230.608 kB; 61 mẫu/sampler); **(g)** /tmp chết theo reboot —
  KHÔNG để bản duy nhất của phân tích/DRAFT trong /tmp (bài học đứng
  mới); **(h)** DECODE-MEASURING nhấp nháy 08:48:27–08:49:27Z là cửa
  ABORTED [08:48:21Z, 08:49:35Z] (smoke attempt 1 bị W1 chặn — P3-257
  §13.2), không phải S1 thật.
