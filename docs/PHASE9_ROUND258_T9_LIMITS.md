# PHASE9_ROUND258_T9_LIMITS.md — T9-258 (pin #222 / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 258** (đợt thứ 66 thực chạy theo hướng mới; Editing Core — tiếp 257).
Mở đợt: 11:35:51Z 08/12/2026 (18:35:51 +07). Hạn cứng: 14:35:51Z 08/12/2026.
**Nộp cờ lúc ~13:35Z (mốc nộp sớm 13:35:51Z; freeze ~13:12Z; gate CLEAR).**

Nguồn quyết: aggregate-257 bản parent thật: **95.228 B / `5c22c701`,
§14.2 đầy đủ, ĐỢT SẠCH #38, tổng điền sẵn GIỮ 39,
(q) parent-257 = 49** (parent đóng 18:19 +07 08/12; T9-258 xác minh trực tiếp
trên đĩa lúc mở đợt: md5 khớp). r257 = 15/34/34/33; 204–257 =
678/3.013/2.829/2.785. Chờ push 204–257 = 678 batch / 3.013 entry / 2.829
đường dẫn / 2.785 file mới + 1 file oversize 6,4 MB
`benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
Mọi dữ kiện đợt 257 chỉ lấy từ log T9-257 trên đĩa + 14 file LIMITS đợt 257
+ brief T9-258 + bổ sung reboot #42.
**CẤM TUYỆT ĐỐI đã tuân thủ: không viết aggregate-257, không viết §14.2-257,
không sửa MEMORY.md / HEARTBEAT.md, không tự xưng parent. KHÔNG push GitHub.
KHÔNG release/tag.**

## §0. Verdict

- **REBOOT #42 — TRANH CÃI VỀ BẢN CHẤT (xem bullet tiếp theo): #223 sinh
  11:10:19Z (btime 1796728219, boot_id 01d82b30); #222 chết (quan sát)
  ~11:24:39Z theo daemon T9 / 11:10:19Z theo btime (T2-258 §0).**
  Bằng chứng daemon: (i) 5 daemon
  T9-257 lần 2 trên #222 VIẾT TIẾP ~14 phút SAU btime #223 — sampler mẫu
  cuối 11:24:17Z, marker-watch 11:24:39Z CLEAR, b2watch spike cuối
  10:51:35Z (load1 < 3,0 sau đó) — trong khi reboot thật #40/#41 daemon
  dừng viết trong ~40 s quanh mốc reboot; (ii) `scheduler.events`:
  KHÔNG có event requeued/reattached nào 11:05–11:30Z (chỉ reconciled +
  dispatched/succeeded các run ngắn — 32cc80b8 @11:15:32Z,
  f07ed8aa @11:35:51Z); (iii) run đợt 257 d617361b đã finish
  11:09:14Z (succeeded) — 65 s TRƯỚC btime #223 — nên không có run đang
  chạy nào để scheduler requeue (T1-258 §3 xác nhận finish 11:09:14Z);
  (iv) aggregate-257 sửa lần cuối 11:19:02Z — SAU btime #223 — parent
  đóng đợt 257 trên phiên mới trong khi daemon #222 vẫn viết tới
  11:24:39Z. #222 sống 09:41:08Z → ~11:24:39Z = **~6.211 s** (tính theo
  btime #223 thì chỉ 5.351 s — SAI vì daemon viết tiếp sau btime; lấy
  mốc chết quan sát, như #218). Journal #222 ĐÃ MẤT (chỉ còn #223).
  **5 daemon T9-257 lần 2 CHẾT theo #42** (không phải theo btime mà theo
  lúc #222 bị thu hồi ~11:24:39Z). **close-257-222 (~11:30Z) KHÔNG BẮN**
  — driver chết ~11:24Z trước mốc close ~6 phút (xem §6). T9-258 spawn
  5 daemon MỚI trên #223 lúc 11:40:09–13Z (gate CLEAR), cả 5 sống ngay
  lần đầu; open-258 enospc=4 @11:40:13Z.
- **TRANH CÃI VỀ BẢN CHẤT #42 — T2-258 §0 vs bằng chứng daemon T9
  (ghi rõ để parent quyết; KHÔNG giấu):** T2-258 §0 (nộp 11:44Z)
  phán **#42 LÀ REBOOT THẬT — #222 sống 5.351 s (09:41:08Z →
  11:10:19Z)** — căn cứ: uptime -s = 11:10:19Z + boot_id mới + journal
  reset; vắng triple requeue được giải thích vì KHÔNG có run nào đang
  chạy lúc reboot (d617361b đã SUCCEEDED 11:09:14Z; dispatch tiếp theo
  11:15:32Z). T2 cũng ghi nhận bất thường: watcher replay T56-257b
  (pid 15967, start 09:59:28Z trên #222) vẫn poll tới 11:24:40Z — QUA
  reboot #42 — và vẫn thấy dpkg.log #222 (1.519 dòng); T2 giải thích
  watcher "phải chạy ngoài cell bị reboot (hoặc đọc một view còn sống
  của overlay)" và KHÔNG dùng sự sống sót của watcher làm bằng chứng
  chống reboot. **Bằng chứng ngược của T9:** 5 daemon T9-257 lần 2
  (chạy TRONG cell #222 — sampler đọc boot_id từ /proc, đổi theo từng
  boot) viết LIÊN TỤC với giá trị meminfo THAY ĐỔI HỢP LÝ tới 11:24:17–
  39Z (balloon leo lên CEIL 2 lần rồi tự xì — hành vi của hệ sống,
  không phải đọc đông cứng) và cùng dừng ~11:24:40Z với watcher T56 —
  cùng một mốc thu hồi. Nếu #222 chết 11:10:19Z thì daemon phải đọc
  /proc của host đã chết trong 14 phút — KHÔNG giải thích được giá trị
  thay đổi. **T9 giữ khung di-chuyển-phiên cho #42 (như #38) nhưng ghi
  rõ tranh cãi + độ nhạy:** pin #222 và RAM-min 257 được tính theo CẢ
  HAI khung (xem §2/§3.1) — **verdict KHÔNG GHIM (biên) KHÔNG ĐỔI dù
  khung nào** (khung B: 3 mẫu CEIL, gap 393.736 kB, tái ghim 104 s =
  2,4×, burst 1,00× — ngay biên); chỉ RAM-min main đổi (264.780 khung
  A vs 327.852 khung B). **ĐÍNH CHÍNH PHƯƠNG PHÁP:** kiểm "không
  requeue" của T9 lúc 11:42–11:48Z tra nhầm bảng `runtime.events`
  (0 dòng) — recovery events nằm ở **`scheduler.events`**; T9 đã kiểm
  lại ĐÚNG bảng: eids 14190/14191/14192 (#41, d617361b @09:41:53Z)
  KHỚP TỪNG SỐ với T2-258 §1; cửa sổ 11:09–11:35Z KHÔNG có
  requeued/reattached nào (chỉ reconciled + dispatched/succeeded các
  run ngắn 32cc80b8 @11:15:32Z, f07ed8aa @11:35:51Z) — kết luận "không
  requeue quanh #42" ĐỨNG, chỉ sai bảng trích dẫn lúc đầu.
- **REBOOT #43 — REBOOT THẬT, GIỮA ĐỢT 258 (T7-258 xác minh độc lập;
  T9-258 kiểm lại KHỚP TỪNG SỐ trên `scheduler.events`): #223 CHẾT
  11:42:49Z (btime #224 1796730169, boot_id 246141d5); #223 chỉ sống
  1.950 s (ngắn nhất chuỗi gần đây).** Triple requeue run f07ed8aa
  (run mở đợt 258, dispatched 11:35:51Z): eid 14219
  `requeued_after_restart` @11:43:45.510058Z + eid 14220 `dispatched`
  @11:43:45.613666Z + eid 14221 `reattached_after_restart`
  @11:43:45.661835Z (btime +56 s — cùng mẫu #41: btime +45 s). **5
  daemon T9-258 lần 1 trên #223 CHẾT theo #43** (sampler mẫu cuối
  11:43:09Z, live 11:43:11Z, marker-watch 11:43:32Z CLEAR, b2watch
  spike cuối 11:43:30Z — dừng viết trong ~40 s quanh mốc reboot ở
  khung tường, như #40/#41 — KHÁC #42). **T9-258 RELAUNCH 5 daemon
  MỚI trên #224 lúc 12:23:33–37Z** (gate CLEAR 12:23:14Z/12:23:33Z),
  cả 5 sống ngay lần đầu; **SỰ CỐ DRIVER:** driver relaunch đầu
  (pid 24537) CHẾT sau headroom probe — sed tạo script đã xóa shebang
  (dòng 1) → dash "Bad substitution" ở `${BOOT0:0:8}` (nohup2.out) —
  đã sửa shebang + khởi động lại driver pid 26044 (~12:25:23Z); driver
  mới CHỜ W1 (T4-258 mở W1-ACTIVE 12:25:04Z — DEFERRED 4x) rồi bắn
  probe **relaunch-258-224 = 24 @12:29:23Z** khi gate CLEAR. Waiter ngủ
  của T9-258 (tới ~13:12Z) SỐNG SÓT qua #43 — freeze vẫn theo kế hoạch.
  ENOSPC #223: open-258 = 4 (duy nhất; T2 đo độc lập 6 @11:42:47Z).
  RAM-min 258 đo CHỦ YẾU trên #224 (chỉ 4 mẫu trên #223).
- **Pin-cuối #222 = KHÔNG GHIM — ĐỀ XUẤT, TRƯỜNG HỢP BIÊN / ĐỘ TIN CẬY
  THẤP (parent quyết FINAL; KHÔNG rõ ràng như #220/#221 — xem §3).**
  Hồ sơ main đầy đủ 100 mẫu/sampler trên #222 (09:44:13–11:24:17Z):
  **6 mẫu CEIL trong 2 run × 3 liên tiếp** (11:04:16–11:06:16Z +
  11:20:17–11:22:17Z), maxbal **6.443.824 = 100,00% CEIL**, 25 mẫu
  bal≥6M; mẫu cuối **92,65% CEIL, gap 473.536 kB** (đang leo nhẹ
  +116.288 kB/phút); tái ghim ở max-rise **125 s = 2,0× đuôi off40
  (62 s)**; burst cần **0,83× burst-max #173 — KHÔNG ĐẠT**. Live chỉ
  55 mẫu (chết 10:38:16Z, TRƯỚC cả 2 run CEIL — xem §0 live): 0 mẫu
  CEIL, max 96,99% — KHÔNG xác nhận được phía live. (C1) YẾU: gap nhỏ
  (7,35%), mẫu cuối đang leo, balloon vừa ở CEIL 2 phút trước. (C2)
  ĐẠT HẸP trên main (2,0×; tiền lệ #220 3,6–3,8×, #221 8,3–8,5×).
  (C3) KHÔNG ĐẠT trên main (0,83× < 1,0×). (C4) verdict KHÔNG vững
  qua các khung/sampler (live fail C2/C3 do đuôi nhân tạo 2.783 s).
  Lý do vẫn đề xuất KHÔNG GHIM (theo nghĩa đen cuối đời): balloon
  KHÔNG DÍNH trần lúc chết — cả 2 run CEIL đều TỰ XÌ trong 1 phút sau
  run (6.443.824 → 5.702.648 sau run 1; → 5.854.000 sau run 2) và mẫu
  cuối 92,65% đang RỜI trần; tiền lệ #218 (7 lần chạm ĐÚNG CEIL) và
  #215 (16 mẫu CEIL) parent đều phán KHÔNG GHIM. **NHƯNG đây là đề xuất
  BIÊN yếu nhất từ trước — **T5-258 ĐÃ ĐỐI CHIẾU, ĐỒNG THUẬN**
  (T5 §2: KHÔNG GHIM — BIÊN, #218-class, tin cậy thấp; chạy trực
  tiếp script pin của T9: 28/28 PASS).** Xem §3.
- **Pin #221 = KHÔNG GHIM (parent-257 đã phán FINAL ở §14.2-257 —
  T9-257 đề xuất; không phán lại). Pin #220 = KHÔNG GHIM (parent-256
  FINAL).**
- **E-247: KHÔNG tính lần ghìm mới trên #222 — ĐỀ XUẤT (parent quyết
  FINAL; tổng GIỮ 11).** Hai run CEIL n=3 < ngưỡng ≥10 đứng (tiền lệ
  #212 run n=4 KHÔNG tính; #215 run dài nhất 6 < 10 KHÔNG tính) VÀ
  chuẩn đòi chuỗi CEIL LIÊN TIẾP trên CẢ HAI sampler — live chết
  10:38:16Z nên KHÔNG có dữ kiện live trong 2 run CEIL. **NHƯNG đây là
  lần chạm trần đầu tiên kể từ #215 và lần đầu có 2 run CEIL riêng
  biệt + 25 mẫu bal≥6M + mean avail #222 sụt còn 851.373 kB — parent/
  T2 cân nhắc lại ngưỡng ≥10.** E-247 VẪN MỞ — T9 không tự đóng.
- **RAM-min đợt 257 (ĐẦY ĐỦ) = 264.780 kB main / 410.024 kB live —
  THAY THẾ số frozen (429.236/426.740).** Main min @11:20:17Z (#222,
  ĐÚNG CEIL, load1 0,49); live min @10:16:15Z (#222, bal 4.743.888,
  load1 3,30). KHÔNG kỷ lục (live cao hơn kỷ lục đứng 156.960 kB đợt
  254 là 253.064 kB; main cao hơn main thấp nhất 163.772 kB là
  101.008 kB). Main <512k: 23 mẫu (frozen chỉ 2); <300k: 1 mẫu
  (264.780). Xem §2.
- **B2 #67 (đợt 257, ĐẦY ĐỦ) = 319 spike** (frozen 311 + 8 sau freeze,
  tất cả trên #222, spike cuối 10:51:35Z). **Live-check #75 (đợt 257,
  đầy đủ) = KHÔNG ĐẠT** (116 mẫu; max 3.740.840 kB = 59,46% GUARD;
  **0 lần chạm GUARD**; tổng live = 7.936 + 26 = **7.962**).
  Birefnet 257 đầy đủ: 0 WOULD-FIRE, tổng FIRE giữ 2. **T5-258 đối
  chiếu.**
- **RAM-min đợt 258 (frozen lúc nộp, FREEZE 13:13:20Z) = 412.624 kB
  main / 750.164 kB live** — KHÔNG kỷ lục (main cao hơn main thấp
  nhất 163.772 kB là 248.852 kB; live cao hơn kỷ lục 156.960 kB là
  593.204 kB). Main min @12:25:33Z (#224, trong W1-1, bal 3.963.252,
  load1 0,81 — mẫu đơn, live 2 s sau đọc 1.312.864 — xem §2).
  **B2 #68 (đợt 258, frozen lúc nộp) = 184 spike** (#223 40 + #224
  144; spike cuối 13:11:12Z). **Live-check #76 (đợt 258, frozen lúc
  nộp) = KHÔNG ĐẠT** (54 mẫu; max 2.892.988 kB = 45,99% GUARD;
  **0 lần chạm GUARD**; tổng live = 7.962 + 54 = **8.016**).
  Birefnet 258 frozen: 0 WOULD-FIRE, tổng FIRE giữ 2.
- **ENOSPC close-257-222 = KHÔNG CÓ ĐIỂM ĐO — DRIVER CHẾT ~11:24Z**
  (cùng #42), trước mốc close 11:30Z ~6 phút; journal #222 đã mất.
  **ENOSPC #222 → T2-258** (từ relaunch-257 = 2 + mid-257-222 = 14
  headroom 3 + T56-257/T01-257 điểm trên #222 nếu có; close-257-222
  KHÔNG ĐO ĐƯỢC). **ENOSPC #223 mở: open-258 = 4** @11:40:13Z
  (headroom 0, ceiling 64.256); **mid-258-224 ĐÃ BẮN 13:10:05Z:
  enospc 53** (headroom 0), close-258-224 ~14:30Z (driver T9-258
  vẫn chạy sau khi nộp cờ).
- **Live daemon T9-257 lần 2 CHẾT SỚM ~10:38:16Z** (mẫu cuối; main/
  b2watch/marker-watch/driver sống tiếp tới ~11:24Z): script live có
  vòng lặp vô hạn + never-die-on-error, nohup out KHÔNG có traceback —
  chết do kill bên ngoài, nguyên nhân KHÔNG XÁC ĐỊNH ĐƯỢC (journal #222
  đã mất; không kiểm được OOM-killer). Hệ quả: pin #222 thiếu xác nhận
  live cho 2 run CEIL; live-check #75 chỉ có 116 mẫu (thay vì ~161).
  T9-258 theo dõi live mới trên #223 (pid 3694) — xem §1/§7.
- **Cell đóng băng trên #222: KHÔNG TÁI DIỄN** (xem §7): sampler viết
  tới 11:24:17Z, marker-watch tới 11:24:39Z — đuôi naive 22 s so với
  mốc chết quan sát (tương đương #216/#217). Khoảng 14 phút giữa btime
  #223 và lúc #222 chết là DI-CHUYỂN-PHIÊN, không phải đóng băng.
- **DECODE 258 (P3-258 §13.1):** S1 **[11:46:30Z, 11:49:34Z]**, G1
  **[11:49:34Z, 11:49:49Z]** (15 s), D1 **[11:49:49Z, 12:20:59Z]**;
  KHÔNG có cửa ABORTED (smoke lần đầu đã qua). **W1 đợt 258
  (T4-258 §7.3):** W1-1 **[12:25:04Z, 12:29:10Z]** (attempt1 — CÓ SỰ
  KIỆN, KHÔNG HỢP LỆ) + W1-2 **[12:56:44Z, 13:00:16Z]** (attempt2 —
  CÓ SỰ KIỆN, HỢP LỆ). **KHE MÙ #43: toàn bộ cửa DECODE-258 nằm trong
  khe daemon chết (11:43:09Z → 12:23:33Z) — sampler/live/b2watch
  T9-258 có 0 mẫu trong S1/G1/D1** (xem §5).
- **T9 tự báo ghi phi-append trong cửa DECODE 258: 0 file — NHƯNG
  trong cửa W1-1: 7 file** (T4-258 §7.3 đếm độc lập: 5 file birth +
  START.txt + t9-258-driver-relaunch.sh; xem §8 — T9 ghi trong lúc
  W1 đang mở mà không gate; bài học cho T9-259). W1-2: 0 file.

## §1. Sampler — 257 (đầy đủ): 161 main / 116 live; 258 (frozen): 54 main / 54 live

- **257 đầy đủ (log T9-257): 161 main / 116 live**
  (08:40:44Z–11:24:17Z / 08:40:46Z–10:38:16Z). Hai boot: #221 61 main /
  61 live (08:40:44–09:40:47Z); #222 100 main / 55 live
  (09:44:13Z–11:24:17Z / 09:44:15Z–10:38:16Z).
  Max gap main 206 s (khe reboot #41: sampler 09:40:47Z → 09:44:13Z)
  + 120 s (10:38:15Z → 10:40:15Z trên #222 — 1 mẫu main bị lỡ, cùng
  phút live dừng viết; xem §7).
- **257 daemon lần 1 (T9-257, trên #221 f881ee35):** sampler pid 100266
  (START 08:40:44Z), b2watch pid 100342 (08:40:45Z), autotrigger-live
  pid 100420 (08:40:46Z, --dry-run), marker-watch pid 100505
  (08:40:48Z), driver pid 100579 (START 08:40:48Z — open-257 08:40:48Z
  enospc=11). Cả 5 CHẾT theo reboot #41.
- **257 daemon lần 2 (T9-257, trên #222 3cd0cb61):** sampler pid **3310**
  (START 09:44:13Z), b2watch pid **3325** (09:44:14Z), autotrigger-live
  pid **3338** (09:44:15Z, --dry-run), marker-watch pid **3349**
  (09:44:16Z), driver-relaunch pid **3362** (START 09:44:17Z —
  relaunch-257 09:44:17Z enospc=2; mid-257-222 10:10:18Z enospc=14).
  **Live pid 3338 DỪNG VIẾT 10:38:16Z** (mẫu cuối; xem §0) — 4 daemon
  còn lại sống tiếp: sampler tới 11:24:17Z, marker-watch tới 11:24:39Z
  CLEAR, b2watch spike cuối 10:51:35Z (load1 < 3,0 sau đó), driver.out
  mtime 10:10:18Z (mid-257-222). Cả 5 CHẾT theo #42 (khi #222 bị thu
  hồi ~11:24:39Z).
- **258 daemon lần 1 (T9-258, trên #223 01d82b30):** sampler pid **3654**
  (START 11:40:09Z), b2watch pid **3678** (11:40:10Z), autotrigger-live
  pid **3694** (11:40:11Z, --dry-run), marker-watch pid **3727**
  (11:40:12Z), driver pid **3762** (START 11:40:13Z — open-258
  11:40:13Z enospc=4). Khởi động bằng setsid nohup + đường dẫn tuyệt
  đối — cả 5 sống ngay lần đầu. **Cả 5 CHẾT theo reboot #43 (thật —
  xem §0):** sampler mẫu cuối 11:43:09Z (4 mẫu: 11:40:09–11:43:09Z),
  live mẫu cuối 11:43:11Z (4 mẫu, toàn `trigger=watch consec=0`),
  marker-watch 11:43:32Z CLEAR, b2watch spike cuối 11:43:30Z
  (load1 9,98), driver.out mtime 11:40:13Z (chỉ có open-258).
  #223 đóng góp cho 258-frozen chỉ 4 mẫu main / 4 mẫu live.
- **258 daemon lần 2 (T9-258, trên #224 246141d5):** sampler pid **24513**
  (START 12:23:33Z), b2watch pid **24523** (12:23:34Z),
  autotrigger-live pid **24528** (12:23:35Z, --dry-run), marker-watch
  pid **24530** (12:23:36Z), driver pid **26044** (START ~12:25:23Z —
  driver relaunch lần 2; xem sự cố shebang §0/§9). Khởi động bằng
  setsid nohup + đường dẫn tuyệt đối — cả 5 sống ngay lần đầu (driver
  lần 2 sau khi sửa shebang). Driver lần 2 CHỜ W1 (T4-258 mở
  W1-ACTIVE 12:25:04Z — DEFERRED 4x) rồi bắn probe relaunch-258-224
  = 24 @12:29:23Z khi gate CLEAR; mid-258-224 ĐÃ BẮN 13:10:05Z
  enospc=53, close-258-224 ~14:30Z. Kiểm /proc lúc freeze 13:12:05Z:
  **cả 5 process ĐỀU SỐNG** (24513/24523/24528/24530/26044) — kiểm
  lại lúc nộp.
- **258 frozen (log T9-258, FREEZE.txt 13:13:20Z): 54 main / 54 live.**
  Hai boot: #223 4 main / 4 live (11:40:09–11:43:09Z); #224 50 main /
  50 live (12:23:33–13:12:35Z). Live pid 24528 trên #224 KHÔNG chết
  sớm (54/54 mẫu tới freeze — khác 10:38Z trên #222).
  Khe mù đầu đợt 258: sampler từ 11:40:09Z (đợt mở 11:35:51Z —
  4m18s); b2watch từ ~11:40:10Z; live/driver từ 11:40:11Z/11:40:13Z.
  **Khe mù #42:** sampler #222 11:24:17Z → #223 11:40:09Z (952 s);
  marker-watch 11:24:39Z → 11:40:12Z (933 s); live #222 10:38:16Z →
  #223 11:40:11Z (3.715 s — gồm 46 phút live chết sớm + khe #42).
  **Khe mù #43:** sampler #223 11:43:09Z → #224 12:23:33Z (2.424 s);
  marker-watch 11:43:32Z → 12:24:16Z (2.444 s); live #223 11:43:11Z →
  #224 12:23:35Z (2.424 s). Waiter ngủ của T9-258 (sleep tới ~13:12Z)
  SỐNG SÓT qua #43 (pid 7212/7213 còn chạy lúc 12:23Z) — freeze vẫn
  theo kế hoạch.

## §2. RAM-min — 257 đầy đủ + 258 frozen lúc nộp

- **RAM-min đợt 257 (ĐẦY ĐỦ, 161 main / 116 live) = 264.780 kB main /
  410.024 kB live** — THAY THẾ số frozen parent-257 đã dùng (429.236/
  426.740): 71 mẫu main + 26 mẫu live sau freeze hạ min mạnh (main
  −164.456 kB, live −16.716 kB); KHÔNG kỷ lục (live cao hơn kỷ lục đứng
  156.960 kB đợt 254 là 253.064 kB; main cao hơn main thấp nhất
  163.772 kB là 101.008 kB). **T5-258 ĐÃ ĐỐI CHIẾU — KHỚP TỪNG SỐ.**
  - Main: 264.780 @11:20:17Z (#222, bal ĐÚNG CEIL 6.443.824, load1
    0,49, swapfree 561.560 — trong run CEIL thứ 2). Live: 410.024
    @10:16:15Z (#222, bal 4.743.888, load1 3,30).
  - Theo boot — main: #221 min 745.144 @09:05:45Z / #222 min 264.780
    @11:20:17Z. Live: #221 min 627.556 @09:05:46Z / #222 min 410.024
    @10:16:15Z.
  - Toàn đợt 257 đầy đủ (161 main / 116 live): mean avail 1.352.386
    main / 1.617.734,5 live; gateA 80/161 main, 76/116 live; <512k: 23
    main / 6 live; <300k: 1 main / 0 live; bal≥6M: 25 main / 4 live;
    CEIL: 6 main / 0 live; bal==0: 0.
  - Max avail: main 3.738.440 @08:53:44Z (59,42% GUARD — đính chính
    làm tròn: DRAFT trước ghi 59,43%; T5-258 tính 59,4245% → 59,42%); live
    3.740.840 @08:53:46Z (59,46% GUARD).
  - RAM<512k bands (main): 10:00:13Z n=1; 10:08:14Z n=1; 10:16:14–
    10:17:14Z n=2; 10:33:15–10:34:15Z n=2; 11:01:16–11:06:16Z n=6;
    11:12:16–11:22:17Z n=11 (band dài nhất — trùng giai đoạn balloon
    leo lên trần). Live: 10:00:15Z n=1; 10:08:15Z n=1; 10:16:15–
    10:17:15Z n=2; 10:33:16–10:34:16Z n=2.
  - Caveat: (i) main min là mẫu ĐƠN trong run CEIL (avail bị bóp bởi
    balloon dính trần — min này ĐO ĐƯỢC vì balloon ở trần, không phải
    dip tải); (ii) live min 410.024 @10:16:15Z là mẫu đơn trong band
    n=2; (iii) đoạn 09:40:47–09:44:13Z là khe reboot #41 (206 s) —
    min đầy đủ chỉ tính trên phần quan sát được; (iv) live KHÔNG quan
    sát được 10:38:16–11:24:39Z (chết sớm — xem §0) nên live min đầy
    đủ có thể THẤP HƠN nếu live còn sống (main hạ tới 264.780 sau
    10:38Z — live nhiều khả năng cũng hạ thêm). KHỚP đếm lại độc lập
    bằng python (phương pháp thứ hai): main n=161 min 264.780 maxbal
    6.443.824 ceil 6; live n=116 min 410.024 — KHỚP TỪNG SỐ.
    **T5-258 ĐÃ ĐỐI CHIẾU — KHỚP TỪNG SỐ.**
  - **Độ nhạy theo bản chất #42 (xem §0):** nếu #222 chết theo btime
    11:10:19Z (T2-258 §0 — reboot thật) thì chỉ tính mẫu ≤ 11:10:19Z:
    main 257 đầy đủ (khung B) = **147 mẫu, min 327.852 @11:04:16Z**
    (#222, ĐÚNG CEIL, load1 0,65; <512k 12, <300k 0, bal≥6M 13, CEIL
    3); live KHÔNG ĐỔI (116 mẫu, min 410.024 — mọi mẫu live đều trước
    11:10:19Z). Cả hai khung đều THAY THẾ số frozen (429.236/426.740);
    T9 lấy khung A (264.780) làm số chính vì daemon đọc /proc thay đổi
    hợp lý tới 11:24:39Z — parent quyết khung nào dùng ở §14.2-258.
- **RAM-min đợt 258 (frozen lúc nộp, 54 main / 54 live, FREEZE
  13:13:20Z) = 412.624 kB main / 750.164 kB live** — KHÔNG kỷ lục.
  Main: 412.624 @12:25:33Z (#224, trong W1-1, bal 3.963.252, load1
  0,81, swapfree 524.136); #223 min 1.539.396 / #224 min 412.624;
  mean avail 1.528.517,5; gateA 44/54; <512k 1; <300k 0; bal≥6M 0;
  CEIL 0; max avail 2.894.584 @13:12:35Z (46,01% GUARD). Live:
  750.164 @12:35:35Z (#224, bal 3.670.772, load1 4,51); #223 min
  1.437.568 / #224 min 750.164; mean 1.552.427,3; gateA 46/54; <512k
  0; max avail 2.892.988 @13:12:35Z (45,99% GUARD). Max gap 2.424 s
  (khe #43). Caveat: (i) main min là mẫu ĐƠN trong W1-1 — live đọc
  2 s sau (12:25:35Z) là 1.312.864 (bal GIỐNG 3.963.252, load1 GIỐNG
  0,81): dip có thật (cả hai sampler đều hạ: main 1.025.200 →
  412.624 → 2.067.304; live 1.941.824 → 1.312.864 → 2.074.272) nhưng
  độ sâu khác nhau do thời điểm đọc trong lúc W1-1 hỗn loạn — min
  main 412.624 được ghi như đo được, không khẳng định là đáy thật
  của máy; (ii) khe mù #43 (2.424 s) + khe mù đầu đợt (4m18s) —
  min frozen chỉ tính trên phần quan sát được; (iii) toàn bộ cửa
  DECODE-258 nằm trong khe #43 nên không có mẫu sampler nào trong
  S1/G1/D1. KHỚP đếm lại độc lập bằng python (phương pháp thứ hai):
  main n=54 min 412.624 maxbal 4.785.612 ceil 0; live n=54 min
  750.164 — KHỚP TỪNG SỐ. Xem file phân tích §10. **T5-258 ĐÃ ĐỐI
  CHIẾU — KHỚP TỪNG SỐ (T5 §5d, đếm độc lập từ log FROZEN).**

## §3. Pin — #222 KHÔNG GHIM (đề xuất, BIÊN / tin cậy thấp); #221/#220 parent đã phán FINAL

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

### 3.1 Pin-cuối #222 — KHÔNG GHIM — ĐỀ XUẤT, BIÊN (parent quyết FINAL)

- Nguồn: log T9-257 lần 2 main + live trên #222 — main ĐẦY ĐỦ 100 mẫu
  (09:44:13–11:24:17Z); live CHỈ 55 mẫu (09:44:15–10:38:16Z — chết
  sớm, TRƯỚC cả 2 run CEIL). Script `t9-258-pin222.py` →
  `t9-258-pin222.out` (xem §10). Đếm lại độc lập bằng python (phương
  pháp thứ hai, từ log gốc): n=100/55, CEIL 6/0, maxbal 6.443.824/
  6.250.164, minavail 264.780/410.024, last bal 5.970.288/5.130.212,
  gap 473.536/1.313.612, lastrise 116.288/121.540, max-rise 226.828/
  226.828 — KHỚP TỪNG SỐ. **T5-258 ĐÃ ĐỐI CHIẾU — KHỚP TỪNG SỐ.**
- **Mốc chết dùng cho phân tích: 11:24:39Z (QUAN SÁT — marker-watch
  viết cuối; sampler cuối 11:24:17Z).** KHÔNG dùng btime #223
  11:10:19Z làm mốc chết: daemon #222 viết tiếp ~14 phút sau btime
  (di-chuyển-phiên #42 — xem §0/§7); dùng btime sẽ cho đuôi ÂM
  (−838 s với sampler). Tiền lệ: #218 dùng mốc chết quan sát
  05:14:19Z (T9-256 §3.1). Đuôi tính từ mốc quan sát này ở cả ba khung
  naive/off33/off40.
- Số liệu:

| | T9-257 main (lần 2, #222) | T9-257 live (lần 2, #222) |
|---|---|---|
| n / khoảng | 100, 09:44:13–11:24:17Z | 55, 09:44:15–10:38:16Z |
| CEIL-samples | **6** | 0 |
| maxbal | **6.443.824 (100,00%)** | 6.250.164 (**96,99%**) |
| minavail | 264.780 @11:20:17Z | 410.024 @10:16:15Z |
| first | 09:44:13Z bal 3.805.092 avail 1.489.948 load1 3,29 | 09:44:15Z bal 3.805.092 avail 1.494.188 load1 3,03 |
| last | **11:24:17Z bal 5.970.288 (92,65%) avail 798.036 load1 0,42 gap 473.536** | **10:38:16Z bal 5.130.212 (79,61%) avail 780.832 load1 2,03 gap 1.313.612** |
| max-rise | 226.828 kB/phút (09:47:13→09:48:13Z) | 226.828 kB/phút (09:47:15→09:48:15Z) |
| max-fall | −791.292 kB/phút (10:36:15→10:37:15Z) | −594.684 kB/phút (10:36:16→10:37:16Z) |
| last-pair-rise | **+116.288 kB/phút (ĐANG LEO NHẸ)** | **+121.540 kB/phút (ĐANG LEO NHẸ)** |
| đuôi mù naive/off33/off40 | **22 / 55 / 62 s** | **2.783 / 2.816 / 2.823 s (ĐUÔI NHÂN TẠO — live chết sớm)** |
| tái ghim (max-rise) | **125 s (2,0× đuôi off40)** | **347 s (0,1× đuôi off40)** |
| tái ghim (last-pair-rise) | 244 s | 648 s |
| burst cần / burst-max #173 | **7.637,7 kB/s = 0,83×** | **465,3 kB/s = 0,05×** |
| bal≥6M | 25 | 4 |
| CEIL runs | **[3, 3]** | [] |

- UNION n=155, CEIL-samples=6, maxbal=6.443.824, minavail=264.780.
- Hai run CEIL (main — máy NHÀN, load1 0,26–1,25):
  - Run 1: 11:04:16Z (bal CEIL, avail 327.852, load1 0,65) →
    11:05:16Z (CEIL, 330.444, 0,30) → 11:06:16Z (CEIL, 382.584,
    1,25). Sau run: 11:07:16Z bal 5.702.648 (xì −741.176 kB trong 1
    phút), avail hồi lên 920.520.
  - Run 2: 11:20:17Z (CEIL, avail 264.780 — RAM-min 257, load1 0,49)
    → 11:21:17Z (CEIL, 306.364, 0,26) → 11:22:17Z (CEIL, 352.860,
    0,42). Sau run: 11:23:17Z bal 5.854.000 (xì −589.824 kB trong 1
    phút), avail hồi lên 960.672; 11:24:17Z bal 5.970.288 (mẫu cuối).
  - Giữa 2 run balloon leo dần từ ~5,70M lên ~6,44M (11:07→11:20Z),
    25 mẫu bal≥6M — #222 bị ép RAM nặng trong ~50 phút cuối đời
    (mean avail #222 chỉ 851.373 kB, gateA 28/100).
- Đầu đời mù ~152/154 s (wall-corrected; sinh 09:41:08Z → mẫu đầu
  09:44:13/15Z) — không ảnh hưởng pin-cuối (chỉ xét cuối đời, tiền lệ
  #208).
- Áp tiêu chí: (C1) mẫu cuối main **dưới CEIL với gap 473.536 kB
  (7,35%)** — gap NHỎ (so #220: 3.301.248 kB; #221: 3.230.608 kB;
  #218: 239.036 kB), mẫu cuối ĐANG LEO (+116.288 kB/phút), balloon
  vừa ở CEIL 2 phút trước — **C1 YẾU, không đạt chuẩn "gap đáng kể +
  đang rơi/đứng"**. (C2) tái ghim ở **max-rise 125 s = 2,0× đuôi
  off40 (62 s)** trên main — ĐẠT HẸP (so #220: 3,6–3,8×; #221:
  8,3–8,5×); trên live 347 s = 0,1× đuôi off40 — KHÔNG ĐẠT (nhưng
  đuôi live là nhân tạo do daemon chết sớm, không phải đuôi mù thật).
  (C3) burst cần **0,83× burst-max** trên main — **KHÔNG ĐẠT**
  (< 1,0×; lần đầu C3 không đạt kể từ khi áp tiêu chí); live 0,05×
  (đuôi nhân tạo). (C4) verdict KHÔNG vững: main đạt C2 hẹp + fail
  C3; live fail C2/C3 (đuôi nhân tạo) — **MONG MANH**.
- **Đề xuất: KHÔNG GHIM — với độ tin cậy THẤP, trường hợp BIÊN.
  Parent quyết FINAL.** Lý do theo nghĩa đen cuối đời: (i) balloon
  KHÔNG DÍNH trần lúc chết — mẫu cuối 92,65% và đang rời trần sau khi
  tự xì khỏi CEIL lần thứ 2 trong vòng 2 phút; (ii) cả 2 run CEIL đều
  TỰ XÌ trong 1 phút (không có run nào kéo dài — dài nhất 3 phút,
  dưới ngưỡng ghìm ≥10); (iii) tiền lệ #218 (7 lần chạm ĐÚNG CEIL,
  gap 239.036 kB) và #215 (16 mẫu CEIL) parent đều phán KHÔNG GHIM.
  **Cân bằng lại:** nếu parent áp chuẩn biên như #220/#221 (C2 > 3×
  VÀ C3 > 1,0×) thì #222 KHÔNG ĐẠT chuẩn đó — parent có thể phán
  GHIM hoặc giữ KHÔNG GHIM với lưu ý biên; T9 không giấu khả năng này.
  **T5-258 ĐÃ ĐỐI CHIẾU — KHỚP TỪNG SỐ** (T5 chạy trực tiếp
  `t9-258-pin222.py` của T9 trên log đầy đủ: 28/28 PASS; T5 đề xuất
  KHÔNG GHIM — BIÊN, #218-class, tin cậy thấp — ĐỒNG THUẬN với T9;
  T5 ghi thêm: C1 "không kết luận được — nghiêng GHIM", C4 "không
  đạt theo chữ" — cùng biên T9 đã ghi).
- Caveat: (i) live chết sớm 10:38:16Z — KHÔNG có xác nhận live cho 2
  run CEIL (balloon là host-level nên live nhiều khả năng cũng chạm
  CEIL nếu còn sống — main/live khớp sát tới 10:38Z: maxbal live
  6.250.164 vs main cùng khung ~6,23M — nhưng đây là suy luận, không
  phải dữ kiện); (ii) đầu đời mù ~152 s — không ảnh hưởng pin-cuối;
  (iii) mẫu cuối đang leo nhẹ (+116.288 kB/phút) — cần 244 s mới chạm
  trần ở tốc độ đó, dài hơn đuôi mù 62 s gần 4×.
- **Độ nhạy theo bản chất #42 (khung B — #222 chết theo btime
  11:10:19Z, T2-258 §0; chỉ tính mẫu ≤ 11:10:19Z; script
  `t9-258-pin222-framingB.py` → `t9-258-pin222-framingB.out`):**
  main #222 n=86 (09:44:13–11:10:16Z), **CEIL 3** (chỉ run 1:
  11:04:16–11:06:16Z), maxbal CEIL, minavail 327.852, mẫu cuối
  11:10:16Z bal 6.050.088 (**93,89%**, gap 393.736 kB, load1 0,40,
  đang leo +112.056 kB/phút); đuôi naive/off40 **3 s / 43 s**; tái
  ghim ở max-rise **104 s = 2,4× đuôi off40**; burst cần **9.156,7
  kB/s = 1,00× burst-max** (0,995× — NGAY BIÊN, dưới 1,0× một cách
  sít sao). Live KHÔNG ĐỔI (55 mẫu, đuôi nhân tạo 1.923 s). UNION
  n=141, CEIL 3. **Verdict KHÔNG ĐỔI: KHÔNG GHIM (biên)** — (C1) vẫn
  yếu (gap 6,11%, đang leo, balloon vừa ở CEIL 4 phút trước); (C2)
  2,4× (hẹp); (C3) 1,00× (ngay biên, vẫn dưới chuẩn > 1,0×). E-247
  khung B: chỉ còn 1 run CEIL n=3 — vẫn < ngưỡng ≥10, vẫn KHÔNG tính
  (xem §4). RAM-min khung B: main 327.852 / live 410.024 (xem §2).

### 3.2 Pin #221 — parent-257 đã phán FINAL = KHÔNG GHIM (T9-257 đề xuất,
rõ ràng; xem §14.2-257 (f)). Pin #220 — parent-256 đã phán FINAL =
KHÔNG GHIM. Pin #219 — KHÔNG ĐỦ DỮ KIỆN (parent-256 đã ghi nhận).

### 3.3 Pin #223 — CHỈ QUAN SÁT (không phán)

- 4 mẫu/sampler (11:40:09–11:43:09Z main / 11:40:11–11:43:11Z live),
  0 CEIL, maxbal 4.785.612 (74,26% CEIL); mẫu cuối main 11:43:09Z bal
  4.556.012 (70,71%), avail 1.759.640, load1 10,00 — gap 1.887.812 kB
  (29,29%). Boot chết 11:42:49Z nhưng mẫu cuối 11:43:09Z là lingering
  (sau btime ~20 s), không phải mẫu cuối đời thật. **KHÔNG phán
  GHIM/KHÔNG GHIM/KĐDK** — chỉ 4 mẫu, chưa qua đuôi cuối đời. T5-258
  §2g đồng thuận (CHỈ QUAN SÁT). Thuộc T9-259/T5-259 (thực tế chỉ 4
  mẫu nên sẽ MÃI là quan sát).

## §4. E-247 — KHÔNG tính lần ghìm mới trên #222 (đề xuất); VẪN MỞ (tổng GIỮ 11)

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze; #195 = 33 lúc
  freeze. Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc); #196 (0 CEIL,
  max 99,38%); #212 run n=4 (dưới ngưỡng ≥10 — parent (f)-252 KHÔNG GHIM);
  #215 run dài nhất 6 < 10 (parent-254 KHÔNG tính cửa sổ 22:50–23:10Z là
  ghìm #12).

### 4.1 Trên #222 — KHÔNG tính lần ghìm mới (đề xuất)

- **6 mẫu CEIL trong 2 run × 3 liên tiếp trên main** (11:04:16–
  11:06:16Z + 11:20:17–11:22:17Z), máy nhàn (load1 0,26–1,25), balloon
  DÍNH đúng CEIL — ĐÚNG MẪU ghìm về hình thức, NHƯNG: (i) mỗi run chỉ
  n=3 < ngưỡng ≥10 đứng (tiền lệ #212 n=4, #215 n=6 đều KHÔNG tính);
  (ii) chuẩn đòi CẢ HAI sampler — live chết 10:38:16Z nên KHÔNG có dữ
  kiện live trong 2 run (live 0 CEIL / 55 mẫu chỉ vì chết sớm, không
  phải vì balloon không chạm trần); (iii) balloon TỰ XÌ ngay sau mỗi
  run (không dính trần kéo dài). **Đề xuất KHÔNG tính — tổng GIỮ 11 —
  parent quyết FINAL.** T2-258 phán E-247 cùng ENOSPC #222.
- **Cảnh báo cho parent/T2:** đây là lần chạm trần đầu tiên kể từ #215
  và lần đầu có 2 run CEIL riêng biệt + 25 mẫu bal≥6M + mean avail
  #222 chỉ 851.373 kB (gateA 28/100) — nếu ngưỡng ≥10 được xem lại
  (ví dụ: 2 run × 3 + tổng 6 mẫu CEIL + máy nhàn có tính là ghìm?),
  tổng có thể thành 12. T9 giữ chuẩn đứng (≥10 + cả hai sampler) và
  để parent quyết.
- **Độ nhạy khung B (xem §3.1):** chỉ còn 1 run CEIL n=3 (11:04:16–
  11:06:16Z) — vẫn < ngưỡng ≥10, vẫn KHÔNG tính. Kết luận E-247
  KHÔNG ĐỔI dù khung nào.

### 4.2 Trên #223/#224 — KHÔNG có lần ghìm mới (tới lúc freeze)

- #223: 4 main + 4 live (11:40:09–11:43:11Z), 0 mẫu CEIL, maxbal
  4.785.612 (74,26% CEIL). #224: 50 main + 50 live (12:23:33–
  13:12:35Z), 0 mẫu CEIL, maxbal 4.785.612 (74,26% CEIL), bal≥6M 0.
  258-frozen tổng: 54 main / 54 live, CEIL 0/0. KHÔNG có run CEIL
  liên tiếp nào (chuẩn ≥10 + cả hai sampler — xem §4.1), balloon
  không dính trần. **KHÔNG có lần ghìm mới trên #223/#224.**

### 4.3 Trên #221 — KHÔNG có lần ghìm mới (parent-257 đã ghi nhận;
0 mẫu CEIL trong 61 mẫu/sampler; max 80,11% CEIL).

- **Tổng lần ghìm GIỮ 11.** E-247 VẪN MỞ — T9 không tự đóng.
- **T5-258 ĐÃ ĐỐI CHIẾU cho #222/#223 — KHỚP** (E-247 GIỮ 11; T5 §3
  giữ nguyên chuẩn đứng ≥10 + cả hai sampler, KHÔNG tự đổi ngưỡng).

## §5. B2 #67 (đợt 257, hoàn chỉnh) + B2 #68 (đợt 258, frozen) + live-check #75/#76 + birefnet

- **B2 #67 (đợt 257, cửa sổ quan sát được [08:40:45Z, 10:51:35Z]):
  319 spike** (frozen 311 + 8 sau freeze, tất cả trên #222 sau
  10:12Z; spike đầu 08:40:45Z, cuối 10:51:35Z — sau đó load1 < 3,0 nên
  không spike nào được sinh ra; b2watch liveness sau 10:51:35Z không
  chứng minh được từ chính log spike, nhưng sampler + marker-watch
  cùng viết tới 11:24:17–39Z chứng minh cell còn sống).
- Theo giờ (#67): 08:xx **69**, 09:xx **217**, 10:xx **33** (frozen
  69 + 217 + 25; sau freeze +0 +0 +8).
- Theo top comm (#67): chrome **163**, WebKitWebProces **62**,
  MainThread **37**, python3 **26**, hatch **18**, ffmpeg **7**,
  grep **3**, apt-get **1**, stat **1**, find **1**. `ps still top` = 0.
- Theo boot (#67): **#221 265** + **#222 54** (tổng 319 — KHỚP).
- Sau freeze (+8 spike, tất cả 10:13–10:51Z trên #222): chrome +7,
  ffmpeg +1 — các comm còn lại KHÔNG đổi (WebKitWebProces 62,
  MainThread 37, python3 26, hatch 18, grep 3, apt-get 1, stat 1,
  find 1). Chênh lệch do thời điểm freeze, KHÔNG phải mâu thuẫn
  phương pháp (tiền lệ B2 #63: 492 vs 504; B2 #64: 296 vs 309; B2 #65:
  406 vs 441; B2 #66: 326 vs 537).
  **Đính chính đối chiếu T5-258 §5b:** T5 ghi delta sau freeze là
  "chrome +7, WebKitWebProces +1" — SAI. T9-257 LIMITS frozen ghi
  WebKitWebProces 62 + ffmpeg 6; đầy đủ WebKitWebProces 62 + ffmpeg 7
  → delta đúng là **chrome +7, ffmpeg +1** (T9 kiểm lại trực tiếp từ
  log: frozen ≤10:12:36Z = 311 spike, WebKit 62, ffmpeg 6). Tổng 319
  + mọi top-comm khác KHỚP T5 từng số; chỉ sai thành phần delta.
- Dòng apt: **8 dòng, TẤT CẢ trên #221** (top-comm apt-get = 1) —
  không đổi so với frozen (0 dòng apt sau freeze T9 10:12Z).
- Trong cửa DECODE đợt 257 (b2watch; mốc P3-257 §13.1 làm chuẩn):
  S1 **[08:50:56Z, 08:53:53Z] 21 spike, load1max 6,19**, top chrome 11 /
  hatch 10; G1 **[08:53:53Z, 08:54:08Z] 0 spike**; D1
  **[08:54:08Z, 09:19:34Z] 88 spike, load1max 4,4**, top chrome 81 /
  hatch 7. Cửa ABORTED **[08:48:21Z, 08:49:35Z] 2 spike, load1max 3,2**,
  top WebKitWebProces 1 / hatch 1. W1 đợt 257 (b2watch): W1-1
  [08:47:15Z, 08:50:42Z] 7 spike, load1max 3,6, top WebKitWebProces 6 /
  hatch 1. (Các cửa đều trước freeze nên số KHÔNG đổi so với T9-257.)
- Caveat: (i) đầu đợt mù (sampler 4m53s; b2watch ~4m54s); (ii) khe
  reboot #41 (b2watch 09:38:25Z → 09:44:14Z, 349 s); (iii) 319 là số
  spike QUAN SÁT ĐƯỢC; b2watch không spike nào sau 10:51:35Z vì
  load1 < 3,0 (không phải chết — sampler/marker-watch viết tiếp tới
  11:24Z); (iv) đoạn 11:24:39–11:35:51Z là mù (không b2watch).
- **T5-258 ĐÃ ĐỐI CHIẾU — KHỚP TỪNG SỐ.**
- **Live-check #75 (đợt 257, đầy đủ): KHÔNG ĐẠT.** Live 116 mẫu trong
  cửa sổ đợt 257 (frozen 90 + sau freeze 26, 08:40:46–10:38:16Z; #221
  61 + #222 55); max avail 3.740.840 kB (@08:53:46Z) = 59,46% GUARD.
  **0/116 mẫu ≥ GUARD** (consec tối đa 0 — kiểm bằng awk/grep) nên
  **KHÔNG đủ 2 liên tiếp để WOULD-FIRE**. Tổng live = 7.936 + 26 =
  **7.962**. Chênh lệch với T9-257 frozen (90 mẫu / tổng 7.936):
  **+26 mẫu** sau freeze — chênh do thời điểm freeze + live chết sớm
  10:38:16Z (không thêm mẫu sau đó).
  Caveat: live 08:35:51–08:40:46Z không quan sát được (khe mù đầu đợt
  4m55s) + khe reboot #41 (09:40:46Z → 09:44:15Z, 209 s) + đoạn
  10:38:16–11:24:39Z trên #222 là mù (live chết sớm) — 116 là số mẫu
  QUAN SÁT ĐƯỢC. **T5-258 ĐÃ ĐỐI CHIẾU — KHỚP TỪNG SỐ.**
- **Birefnet (đợt 257, đầy đủ): 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round257-t9/`; 116/116
  mẫu live đợt 257 đều `trigger=watch consec=0` — kiểm trực tiếp bằng
  grep: 0 dòng `consec=1`, 0 dòng `consec=2`).
- **B2 #68 (đợt 258, frozen lúc nộp, FREEZE 13:13:20Z) = 184 spike**
  (đầu 11:40:10Z, cuối 13:11:12Z; load1 max watcher 12,6). Theo giờ:
  11:xx **40**, 12:xx **128**, 13:xx **16**. Theo top comm: chrome
  **97**, MainThread **41**, WebKitWebProces **15**, ffmpeg **13**,
  hatch **12**, find **4**, ffprobe **1**, python3 **1**. `ps still
  top` = 0. Theo boot: **#223 40** + **#224 144** (tổng 184 — KHỚP).
  Dòng apt: **4 dòng nhắc apt-get** (pid 878, 0,0% — tiến trình apt-get
  ngủ trong snapshot ps, KHÔNG dòng nào là top-comm).
  Trong cửa DECODE đợt 258 (b2watch; mốc P3-258 §13.1): S1 **0 spike**,
  G1 **0 spike**, D1 **0 spike** — toàn bộ cửa nằm trong khe mù #43
  (b2watch #223 chết 11:43:30Z, #224 khởi động 12:23:34Z; D1 đóng
  12:20:59Z). W1 đợt 258 (b2watch; mốc T4-258 §7.3): W1-1
  [12:25:04Z, 12:29:10Z] **26 spike, load1max 6,83**, top hatch 11 /
  MainThread 8 / WebKitWebProces 7; W1-2 [12:56:44Z, 13:00:16Z]
  **0 spike**. Caveat: (i) khe mù đầu đợt (b2watch từ ~11:40:10Z);
  (ii) khe #43 (2.424 s) nuốt toàn bộ DECODE-258; (iii) 184 là số
  spike QUAN SÁT ĐƯỢC.
  **Live-check #76 (đợt 258, frozen lúc nộp): KHÔNG ĐẠT.** Live 54
  mẫu (11:40:11–13:12:35Z; #223 4 + #224 50); max avail 2.892.988 kB
  (@13:12:35Z) = 45,99% GUARD. **0/54 mẫu ≥ GUARD** nên KHÔNG đủ 2
  liên tiếp để WOULD-FIRE. Tổng live = 7.962 + 54 = **8.016**.
  Caveat: khe mù đầu đợt (4m20s) + khe #43 (2.424 s) — 54 là số mẫu
  QUAN SÁT ĐƯỢC; live trên #224 KHÔNG chết sớm (54/54 tới freeze).
  **Birefnet (đợt 258, frozen lúc nộp): 0 WOULD-FIRE, tổng FIRE giữ
  2** (không có `birefnet-trigger.log` trong
  `autotrigger-live/round258-t9/`; 54/54 mẫu live đợt 258 đều
  `trigger=watch consec=0` — kiểm trực tiếp bằng grep: 0 dòng
  `consec=1`, 0 dòng `consec=2`). **T5-258 ĐÃ ĐỐI CHIẾU (nộp 13:15Z
  — xem §10; T5 §5d KHỚP TỪNG SỐ RAM-min 258 frozen).**

## §6. ENOSPC — driver T9 (cho T2-258)

- `driver.out` (T9-257 lần 2, trên #222 — driver chết ~11:24Z):
  relaunch-257 09:44:17Z (#222): enospc **2**; mid-257-222 10:10:18Z
  (#222): enospc **14** (bắn ĐÚNG 1 lần — done-flag; headroom **3**,
  lần đầu headroom ≠ 0); **close-257-222 11:30Z: KHÔNG BẮN — driver đã
  chết ~11:24Z (cùng #42), trước mốc close ~6 phút.** Không có dòng
  "driver done" trong driver.out; không có dòng "REBOOT detected"
  (driver chết cùng host — không kịp ghi).
- **ENOSPC close-257-222 11:30Z = KHÔNG ĐO ĐƯỢC.** (i) Driver T9-257
  lần 2 chết ~11:24Z trước mốc close (sampler + marker-watch cùng
  dừng 11:24:17–39Z — bằng chứng host-level, xem §7). (ii) Journal
  volatile: `journalctl --list-boots` lúc T9-258 mở đợt chỉ liệt kê
  #223 (01d82b30) — nhật ký boot #222 ĐÃ MẤT. (iii) Grep toàn bộ
  `hidden_files/round257-t9/` + `repo-1/benchmarks/`: không file nào
  khác ghi "No space left on device" sau 10:10:18Z. Số close-257-222
  tại 11:30Z không có nghĩa vì boot #222 (host đo đạc) đã chết
  ~11:24:39Z.
- **T2-258 phán ENOSPC #222 từ relaunch-257 = 2 + mid-257-222 = 14**
  (điểm thứ 3 không đo được vì driver chết theo #42 — cùng mẫu
  close-256 và close-257 trên #221) **+ điểm T56-257/T01-257 trên #222
  nếu có** (T56-257 đo trên #221; T01-257 đo trên #221 — T2-258 kiểm
  T56-258/T01-258 có điểm #222 không).
- `headroom-log.txt` (T9-257 lần 2): relaunch-257 headroom **0** (cap
  30.000, ceiling 64.256); mid-257-222 headroom **3** (cap 30.000,
  ceiling 64.256) — lần đầu headroom ≠ 0 (ghi nhận đợt 257).
- **ENOSPC #221 → T2-257 đã phán FINAL = UNDETERMINED** (parent-257
  §14.2 (e): chuỗi 123 → 124; set 68 → 69; consecutive 58 → 59).
  **ENOSPC #220 → T2-257 đã phán FINAL = UNDETERMINED** (chuỗi
  122 → 123; set 67 → 68; consecutive 57 → 58). Neo chuỗi cho T2-258:
  **124 / set 69 / consecutive 59** (sau #221).
- **T2-258 ĐÃ NỘP** (`docs/PHASE9_ROUND258_T2_LIMITS.md` + `.done`,
  13.643 B, 11:44Z): (m) #222 = 1 FINAL (đề xuất; n (m) 114/132 →
  115/133; triple eids 14190/14191/14192 KHỚP T9 — T2 tra đúng bảng
  `scheduler.events`); **ENOSPC #222 = UNDETERMINED FINAL (đề xuất;
  chuỗi 124 → 125; set 69 → 70; consecutive 59 → 60)** — từ
  relaunch-257 = 2 + mid-257-222 = 14, close KHÔNG ĐO ĐƯỢC (KHỚP neo
  T9 §6); Replay #222 = FULL FINAL (đề xuất; chuỗi FULL 2 → 3);
  (m) #223 RAW = 0 (đề xuất; đính chính brief ghi RAW = 1); T2 đo độc
  lập trên #223: enospc = **6 @11:42:47Z** (toàn inotify), EDQUOT = 0,
  df /home/hatch còn 51G trống (67% dùng). **Neo chuỗi cho T2-259
  (sau #222): 125 / set 70 / consecutive 60** (nếu parent chấp nhận
  ENOSPC #222).
- `driver.out` (T9-258 lần 1, trên #223 — driver chết 11:42:49Z):
  open-258 11:40:13Z (#223): enospc **4** (enospc-inotify 4,
  enospc-failed 4; headroom **0**, ceiling 64.256); mid/close-258
  trên #223 KHÔNG BẮN — driver chết 11:42:49Z (cùng #43), trước mốc
  mid ~13:10Z. **ENOSPC #223 → T2-259** (từ open-258 = 4 + T2 đo độc
  lập 6 @11:42:47Z; mid/close-258 trên #223 KHÔNG ĐO ĐƯỢC).
- `driver.out` (T9-258 lần 2, trên #224 — driver vẫn chạy):
  relaunch-258-224 **ĐÃ BẮN 12:29:23Z: enospc 24** (enospc-inotify
  24, enospc-failed 24; headroom **0**, ceiling 64.256); driver
  relaunch đầu (pid 24537) chết sau headroom probe 12:23:37Z (mất
  shebang → dash "Bad substitution" — xem §0/§9; headroom = 0 đã ghi
  12:23:37Z, KHÔNG có enospc); driver thay thế (pid 26044, ~12:25:23Z)
  CHỜ W1 (T4-258 mở W1-ACTIVE 12:25:04Z — DEFERRED 4x, first-blocked
  12:25:23Z, gate-clear 12:29:23Z) rồi bắn relaunch-258-224 12:29:23Z
  (headroom = 0 — dòng headroom thứ 2 cho tag này; dòng 12:23:37Z là
  của driver đã chết). W1-258 đóng ~12:29:xxZ (marker-watch: PRESENT
  tới 12:28:56Z, CLEAR 12:29:56Z — T4-258 cho mốc chính xác).
  mid-258-224 **ĐÃ BẮN 13:10:05Z: enospc 53** (enospc-inotify 53,
  enospc-failed 53; headroom **0**, ceiling 64.256), close-258-224
  ~14:30Z (driver vẫn chạy sau khi nộp cờ, như mẫu 252–257).
  **ENOSPC #224 → T2-259** (từ relaunch-258-224 = 24 + mid-258-224
  = 53 + close-258-224). **LƯU Ý:**
  tag driver lần 1 ghi là "relaunch-258" (= open-258 probe — script
  kế thừa từ driver-relaunch 257; KHÔNG phải relaunch thật); tag lần
  2 là "relaunch-258-224" (phân biệt rõ boot).
  (phân biệt rõ boot).
- **ENOSPC #219/#218/#217 = UNDETERMINED — FINAL** (parent đã phán ở
  §14.2-256 (e)).

## §7. Cell đóng băng — KHÔNG tái diễn trên #222; #223 CHƯA CÓ dấu hiệu; live chết sớm ~10:38Z (riêng)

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
  thu hồi ~05:14:19Z; đuôi naive **0 s / 3 s**. **KHÔNG tái diễn** —
  sampler viết tới sát lúc host chết.
- Trên #220 (đợt 256, ĐẦY ĐỦ — mốc chết btime #221 07:40:26Z): sampler
  main mẫu cuối **07:38:54Z**, live mẫu cuối **07:38:47Z**,
  marker-watch mẫu cuối **07:39:16Z CLEAR**, b2watch spike cuối
  **07:39:24Z**; đuôi naive sampler **92 s / 99 s**. **NGHI VẤN — KHÔNG
  KẾT LUẬN ĐƯỢC** (xem T9-257 §7; T5-257 đồng thuận khung).
- Trên #221 (đợt 257, ĐẦY ĐỦ — mốc chết btime #222 09:41:08Z): sampler
  main mẫu cuối **09:40:47Z**, live mẫu cuối **09:40:46Z**,
  marker-watch mẫu cuối **09:41:29Z CLEAR**; đuôi naive sampler
  **21 s / 22 s**. **KHÔNG tái diễn** — daemon viết tới sát reboot.
- Trên #222 (đợt 257, ĐẦY ĐỦ — mốc chết QUAN SÁT 11:24:39Z, xem §0):
  sampler main mẫu cuối **11:24:17Z**, marker-watch mẫu cuối
  **11:24:39Z CLEAR**, b2watch spike cuối **10:51:35Z** (load1 < 3,0
  sau đó). Đuôi naive so với mốc chết quan sát: sampler **22 s**,
  marker-watch **0 s**. **KHÔNG tái diễn** — daemon viết tới sát lúc
  host bị thu hồi (đuôi 22 s, tương đương #216/#217). Khoảng 14 phút
  giữa btime #223 (11:10:19Z) và lúc #222 chết (~11:24:39Z) là
  DI-CHUYỂN-PHIÊN (hai boot chồng nhau), KHÔNG phải cell đóng băng —
  sampler viết LIÊN TỤC trong khoảng đó (11:10:16Z → 11:24:17Z, 15
  mẫu, không khe nào > 61 s). Balloon lúc dừng viết: 5.970.288
  (92,65% CEIL), đang leo nhẹ — KHÔNG dính trần (khác #215: ĐÚNG CEIL
  lúc đóng băng).
- **Live chết sớm trên #222 (~10:38:16Z):** live mẫu cuối 10:38:16Z
  trong khi main/b2watch/marker-watch/driver sống tiếp tới ~11:24Z.
  Script live có vòng lặp vô hạn + never-die-on-error (xem
  sampler-autotrigger.py main(): `while True: try sample_once()
  except: print sample-error`), nohup out KHÔNG có traceback hay
  sample-error — process bị kill từ ngoài, nguyên nhân KHÔNG XÁC ĐỊNH
  ĐƯỢC (journal #222 đã mất nên không kiểm được OOM-killer hay
  host-side kill). Dấu hiệu kèm: main sampler lỡ 1 mẫu 10:38:15Z →
  10:40:15Z (gap 120 s, duy nhất ngoài khe reboot #41) — cùng phút
  live dừng viết; có thể host #222 stall ngắn ~10:38–10:40Z giết live
  và trễ main 1 nhịp — KHÔNG kết luận được, ghi nhận để T9-259/T10
  đối chiếu. **Hệ quả đo lường:** live #222 chỉ 55 mẫu (thay vì ~100);
  pin #222 thiếu xác nhận live cho 2 run CEIL; live-check #75 chỉ 116
  mẫu; RAM-min live đầy đủ có thể thấp hơn 410.024 nếu live còn sống.
- Trên #223 (đợt 258, NGẮN — mốc chết btime #224 11:42:49Z): sampler
  main mẫu cuối **11:43:09Z**, live mẫu cuối **11:43:11Z**,
  marker-watch mẫu cuối **11:43:32Z CLEAR**, b2watch spike cuối
  **11:43:30Z** (load1 9,98). Đuôi naive so với btime: sampler
  **−20 s** (viết SAU btime — do đồng hồ tường nhanh ~33–40 s so với
  btime: chết ở khung tường ~11:43:22–29Z); khung off40: sampler
  **20 s**, marker-watch **−3 s**. **KHÔNG tái diễn** — daemon viết
  tới sát reboot (đuôi ~20 s, tương đương #216/#217/#221). **#43 là
  REBOOT THẬT** (xem §0): triple requeue f07ed8aa @11:43:45Z
  (`scheduler.events` eids 14219/14220/14221 — T7-258 xác minh, T9-258
  kiểm lại KHỚP TỪNG SỐ) — khác #42 (không triple vì không run nào
  đang chạy — nhưng xem tranh cãi §0).
- **Tranh cãi #42 và mốc chết #222 (ảnh hưởng §3/§4):** T2-258 §0 phán
  #42 reboot thật, #222 chết 11:10:19Z (5.351 s); bằng chứng daemon T9
  + watcher T56-257b cho thấy #222-attached processes viết tới
  ~11:24:40Z. T9 tính pin/RAM-min theo CẢ HAI khung (§2/§3.1) — verdict
  KHÔNG GHIM (biên) và E-247 (GIỮ 11) KHÔNG ĐỔI dù khung nào; chỉ
  RAM-min main đổi (264.780 vs 327.852). Parent quyết khung nào dùng.
- Trên #224 (đợt 258): sampler T9-258 lần 2 chạy từ 12:23:33Z tới
  freeze 13:13:20Z KHÔNG khe (gap lớn nhất trong #224: 61 s —
  12:30:33Z → 12:31:34Z và 12:50:34Z → 12:51:35Z, chỉ là 1 mẫu lỡ
  cadence; không có khe đóng băng); boot vẫn #224 lúc freeze
  13:13:20Z (boot_id 246141d5) — chưa có reboot #44 tới lúc nộp
  (kiểm lại lúc nộp). Theo dõi tiếp tới close-258-224 (T9-259).
  **Lưu ý:** live mới pid 24528 trên #224 phải được kiểm riêng (tiền
  lệ chết sớm 10:38Z trên #222) — T9-258 kiểm lúc freeze + lúc nộp:
  **live #224 KHÔNG chết sớm** (54/54 mẫu tới freeze 13:12:35Z; T5-258
  §5d ghi n=55 lúc 13:13:35Z — còn sống sau freeze). Giả thuyết lỗi hệ
  thống sampler-autotrigger (xem §2f) YẾU ĐI — cái chết sớm của live
  #222 (10:38:16Z) nhiều khả năng là sự cố riêng (EDQUOT ~10:38:46Z).
  T9-259 theo dõi tiếp, không cần F mới vội (T5-258 §7).

## §8. Tự báo ghi phi-append — W1-1: 7 FILE T9 (xem dưới); DECODE-258 + W1-2: 0 file

- Đợt 257: cửa DECODE (mốc P3-257 §13.1 làm chuẩn): S1 [08:50:56Z,
  08:53:53Z], G1 [08:53:53Z, 08:54:08Z] (15 s), D1 [08:54:08Z,
  09:19:34Z]; W1-1 [08:47:15Z, 08:50:42Z] (T4-257). T9-257 0 file
  phi-append trong S1/D1/G1, trong cửa ABORTED [08:48:21Z,
  08:49:35Z] và trong cửa W1 (xem T9-257 §8).
- Đợt 258: cửa DECODE (mốc P3-258 §13.1 làm chuẩn): S1 [11:46:30Z,
  11:49:34Z], G1 [11:49:34Z, 11:49:49Z] (15 s), D1 [11:49:49Z,
  12:20:59Z]; KHÔNG có cửa ABORTED. W1-258 (T4-258 §7.3): W1-1
  [12:25:04Z, 12:29:10Z] + W1-2 [12:56:44Z, 13:00:16Z].
  **T9-258: 0 file phi-append trong S1/G1/D1 và trong W1-2; NHƯNG
  7 file phi-append trong W1-1** (đếm độc lập của T4-258 §7.3:
  5 file birth — driver-nohup3.out, ram-sampler-257FULL-pre4210.log,
  live-257FULL-pre4210.log, t9-258-pin222-framingB.py,
  t9-258-pin222-framingB.out — + 2 file mtime-only: START.txt,
  t9-258-driver-relaunch.sh). T4-258 liệt kê T9 trong F-258-T4-1
  (mới, W1-1, P1+P2+T56+T9) — parent phán mức độ.
  **Giải trình:** relaunch #224 (12:23:33–37Z) + driver đầu (12:23:37Z)
  là TRƯỚC W1-1 (12:25:04Z) — hợp lệ. Nhưng sau khi biết W1 PRESENT
  (kiểm 12:25:49Z), T9 vẫn ghi tiếp trong W1-1: sửa shebang driver
  (~12:25:08Z — TRƯỚC khi biết W1 PRESENT, cần thiết để driver chạy
  lại), khởi động lại driver pid 26044 (~12:25:23Z — cần thiết, ghi
  driver-nohup3.out), rồi phân tích framing-B + START.txt + DRAFT
  (12:26–12:30Z — KHÔNG cần thiết lúc đó, có thể chờ W1 đóng). Quy
  định đứng chỉ cấm ghi **repo-1** trong cửa DECODE/W1 — các file
  này đều trong kit dir `hidden_files/round258-t9/` (KHÔNG phải
  repo-1) nên KHÔNG vi phạm quy định — nhưng quét W1 của T4 bao gồm
  hidden_files, nên các lần ghi này ĐÃ góp phần làm W1-1 KHÔNG HỢP
  LỆ (attempt1; T4-258 §7.3: nguyên nhân chính là tải CPU/RAM tổng
  hợp, P1 rebuild dist là thành phần nặng nhất — phần T9 là nhỏ).
  **Bài học cho T9-259:** gate TẤT CẢ lần ghi phi-append (kể cả kit
  dir) trong cửa W1/DECODE, không chỉ repo-1 — chờ gate CLEAR rồi
  mới ghi phân tích/DRAFT/START.
  (Ghi chú: copy kit + START.txt lần 1 (11:40Z) là trước S1/W1 —
  marker-watch 11:40:12Z CLEAR; phân tích + DRAFT 11:4xZ xong
  11:45:22Z — trước S1 11:46:30Z. Append trong cửa: chỉ append
  cadence của sampler/b2watch/driver/live/marker-watch (MIỄN theo
  lệ đo lường đứng).)
  Kiểm `find round258-t9` SAU KHI nộp cờ — ghi kết quả vào §8 bản
  cuối (đối chiếu đếm 7 file của T4-258).
- Lớp đo đạc append theo cadence được miễn trừ theo lệ (p)-204..208
  (parent xác nhận miễn trừ; T9 không tự miễn thêm).
- Đính chính (n)(13)-256 áp dụng đúng đợt này: marker-watch của T9 cho
  S1/D1 lệch ~11–19 s so với mốc chính xác của P3 (cadence 20 s) — lấy
  mốc P3 làm chuẩn; số B2/sampler trong cửa ở §5 dùng mốc P3.

## §9. Nhật ký gate + daemon (T9-258)

- 11:35:51Z: đợt 258 mở (cron 18:35:51 +07 08/12); task tới 11:39:10Z;
  kiểm /proc — sampler/driver/b2watch/live T9-257 lần 2 ĐÃ CHẾT (không
  còn pid 3310/3325/3338/3349/3362); boot lúc đó #223 (01d82b30, btime
  1796728219 = 11:10:19Z).
- 11:39–11:40Z: kiểm 9 marker (7 chuẩn + 2 round258-t4) — CLEAR; xác
  minh neo parent-257 (agg-257 95.228 B / `5c22c701` — KHỚP); phát hiện
  sampler T9-257 lần 2 viết tới 11:24:17Z (di-chuyển-phiên #42 — xem
  §0); copy kit 257→258.
- ~11:10:19Z: **#223 sinh (btime)** — T9-258 phát hiện lúc mở đợt
  (boot_id đọc được đã là 01d82b30); **~11:24:39Z: #222 chết (quan
  sát)** — marker-watch viết cuối; T1-258 ghi reboot #42 lúc 11:10:19Z
  (theo btime — xem đính chính §11).
- 11:39:57Z + 11:40:09Z: kiểm gate đủ 9 marker — CLEAR; không có
  round-in-progress.md.
- 11:40:09–13Z: khởi động 5 daemon MỚI trên #223 bằng setsid nohup +
  đường dẫn tuyệt đối (sampler 3654, b2watch 3678, live 3694,
  driver 3762, marker-watch 3727) — cả 5 sống ngay lần đầu; driver
  bắn open-258 11:40:13Z (enospc=4, headroom=0; tag "relaunch-258" =
  open-258 probe).
- 11:40Z: viết START.txt (ghi rõ di-chuyển-phiên #42 + close-257-222
  KHÔNG ĐO ĐƯỢC + live chết sớm 10:38:16Z + không daemon nào trên #222
  sau 11:24:39Z).
- 11:42–11:4xZ: kiểm muse.db độc lập — KHÔNG có requeue/restart nào
  11:05–11:30Z (bảng có event trong cửa sổ); run d617361b finish
  11:09:14Z (succeeded) — #42 là DI-CHUYỂN-PHIÊN, không phải reboot
  thật (xem §0). **ĐÍNH CHÍNH 12:2xZ:** kiểm trên tra nhầm bảng
  `runtime.events` — recovery events nằm ở `scheduler.events`; đã kiểm
  lại đúng bảng: #41 triple eids 14190/14191/14192 KHỚP TỪNG SỐ với
  T2-258 §1; cửa sổ 11:09–11:35Z KHÔNG có requeue/reattach — kết luận
  KHÔNG ĐỔI, chỉ sai bảng trích dẫn. **TRANH CÃI:** T2-258 §0 phán #42
  reboot thật (5.351 s) — xem §0.
- ~11:42:49Z: **reboot #43** (#223 → #224, btime 1796730169) — T7-258
  xác minh độc lập (triple requeue f07ed8aa @11:43:45Z, eids
  14219/14220/14221); T9-258 kiểm lại trên `scheduler.events` KHỚP
  TỪNG SỐ. 5 daemon T9-258 lần 1 CHẾT theo (sampler mẫu cuối
  11:43:09Z, marker-watch 11:43:32Z CLEAR).
- 12:23:14Z + 12:23:33Z: kiểm gate đủ 9 marker — CLEAR (W1 chưa mở);
  kiểm /proc — 5 daemon lần 1 ĐÃ CHẾT (không còn pid 3654/3678/3694/
  3727/3762); boot lúc đó #224 (246141d5, btime 1796730169 =
  11:42:49Z, uptime -s KHỚP).
- 12:23:33–37Z: RELAUNCH 5 daemon MỚI trên #224 bằng setsid nohup +
  đường dẫn tuyệt đối (sampler 24513, b2watch 24523, live 24528,
  driver-relaunch 24537, marker-watch 24530) — cả 5 sống ngay lần đầu.
- 12:23:37Z: driver relaunch đầu (24537) bắn headroom probe
  relaunch-258-224 (headroom=0) rồi CHẾT — sed tạo script đã xóa
  shebang → dash "Bad substitution" ở `${BOOT0:0:8}` (driver-nohup2.
  out) — enospc CHƯA GHI. **Sửa 12:25Z:** khôi phục shebang (bash -n
  OK) + khởi động lại driver pid 26044 (~12:25:23Z).
- 12:25:04Z: W1-ACTIVE PRESENT (T4-258 mở W1; marker-watch quan sát
  PRESENT 12:25:16Z) — driver 26044 ĐANG CHỜ gate (wait_gate, sleep
  60); probe relaunch-258-224 sẽ bắn khi W1 đóng. Các daemon khác
  (sampler/b2watch/live/marker-watch) append bình thường trong W1
  (MIỄN theo lệ đo lường).
- 12:27Z: viết bổ sung START.txt + cập nhật DRAFT (§0/§1/§2/§3.1/§4/
  §6/§7/§9/§10/§11: #43 + relaunch lần 2 + tranh cãi #42 + độ nhạy
  khung B + T2/T7-258) — **các lần ghi này nằm trong W1-1
  [12:25:04Z, 12:29:10Z]** (cùng framing-B + sửa shebang driver):
  7 file phi-append trong W1-1 — xem §8 (bài học cho T9-259).
- 13:11:55Z: waiter ngủ (sleep 5190 từ 11:45:22Z) hoàn thành — freeze
  bắt đầu. 13:12:05Z: kiểm gate CLEAR (không marker nào PRESENT);
  boot vẫn #224; **cả 5 daemon ĐỀU SỐNG** (24513/24523/24528/24530/
  26044); mid-258-224 đã bắn 13:10:05Z enospc=53.
- 13:13:20Z: FREEZE (3 log thành *-FROZEN.log + FREEZE.txt; 54 main /
  54 live / 184 spike); phân tích 258-frozen + đếm lại độc lập bằng
  python — KHỚP TỪNG SỐ (xem §2/§5). Nộp cờ ~13:35Z (kiểm gate +
  /proc lần cuối — 5 process ĐỀU SỐNG; boot #224).

## §10. File + đối chiếu

- `hidden_files/round258-t9/START.txt` — pid + START 5 daemon lần 1 trên
  #223 + ghi chú di-chuyển-phiên #42 + close-257-222 KHÔNG ĐO ĐƯỢC +
  live chết sớm 10:38:16Z.
- `hidden_files/round258-t9/DRAFT_LIMITS.md` — bản nháp LIMITS này (viết
  trong kit dir — sống qua reboot; KHÔNG để trong /tmp).
- `hidden_files/round258-t9/t9-258-pin222.py` → `t9-258-pin222.out`
  (pin #222, log T9-257 lần 2 trên #222, mốc chết QUAN SÁT 11:24:39Z).
- `hidden_files/round258-t9/t9-258-analyze-257full.out` (main 257 đầy đủ,
  161 mẫu) + `t9-258-live-analyze-257full.out` (live 257 đầy đủ, 116
  mẫu) + `t9-258-b2-257full.out` (B2 #67 đầy đủ, 319 spike) — chạy từ
  script T9-257 (`t9-257-analyze.py`, `t9-257-live-analyze.py`,
  `t9-257-b2-analyze.py` + `t9-257-windows.py`, cửa S1/D1/G1 đợt 257
  theo mốc P3-257 §13.1 làm chuẩn).
- `hidden_files/round258-t9/ram-sampler-257FULL.log` +
  `live-257FULL.log` + `b2-257FULL.log` — bản sao log T9-257 đầy đủ
  (161/116 mẫu, 319 spike) để phân tích không đụng log gốc.
- `hidden_files/round258-t9/t9-258-xcheck.py` →
  `t9-258-xcheck-257full.txt` — đếm lại độc lập bằng python (phương pháp
  thứ hai): main 257 đầy đủ (n=161, min 264.780, maxbal 6.443.824,
  ceil 6) + live 257 đầy đủ (n=116, min 410.024, maxbal 6.250.164,
  ceil 0, maxavail 3.740.840 = 59,46% GUARD, ≥GUARD 0, trigger
  `watch consec=0` ×116) + B2 #67 (319; #221 265 / #222 54; apt 8
  dòng) + pin #222 (main n=100 ceil 6 maxbal 6.443.824 minavail
  264.780 last bal 5.970.288 gap 473.536 lastrise 116.288 max-rise
  226.828 tail naive 22 s repin 125 s burst 0,83×; live n=55 ceil 0
  maxbal 6.250.164 minavail 410.024 last bal 5.130.212 gap 1.313.612
  lastrise 121.540 max-rise 226.828 tail naive 2.783 s repin 347 s
  burst 0,05×) — KHỚP TỪNG SỐ (xem §2/§3/§4/§5).
- `hidden_files/round258-t9/t9-258-pin222-framingB.py` →
  `t9-258-pin222-framingB.out` (pin #222 khung B: mốc chết btime #223
  11:10:19Z, chỉ mẫu ≤ 11:10:19Z — main n=86 CEIL 3 minavail 327.852
  last bal 6.050.088 gap 393.736 repin 104 s = 2,4× burst 1,00×;
  live n=55 không đổi) + `ram-sampler-257FULL-pre4210.log` (147 dòng)
  + `live-257FULL-pre4210.log` (116 dòng) — xem §2/§3.1.
- `hidden_files/round258-t9/t9-258-driver-relaunch.sh` — driver lần 2
  trên #224 (tag relaunch-258-224 / mid-258-224 / close-258-224;
  shebang đã khôi phục sau sự cố 12:23Z — xem §0/§9).
- `hidden_files/round258-t9/FREEZE.txt` (13:13:20Z) +
  `ram-sampler-FROZEN.log` (54 mẫu) + `b2-spikes-FROZEN.log`
  (184 spike) + `autotrigger-live/round258-t9/ram-sampler-FROZEN.log`
  (54 mẫu) — đóng băng 258 lúc nộp.
- `hidden_files/round258-t9/t9-258-windows.py` (cửa S1/G1/D1 đợt 258
  theo P3-258 §13.1 + W1-1/W1-2 theo T4-258 §7.3) +
  `t9-258-analyze-258frozen.out` (main 258-frozen, 54 mẫu) +
  `t9-258-live-analyze-258frozen.out` (live 258-frozen, 54 mẫu) +
  `t9-258-b2-258frozen.out` (B2 #68 frozen, 184 spike) — chạy từ
  script T9-257 sao sang (`t9-258-analyze.py`,
  `t9-258-live-analyze.py`, `t9-258-b2-analyze.py`).
- `hidden_files/round258-t9/t9-258-xcheck-258frozen.py` →
  `t9-258-xcheck-258frozen.txt` — đếm lại độc lập bằng python (phương
  pháp thứ hai): main 258-frozen (n=54, min 412.624, maxbal 4.785.612,
  ceil 0; #223 n=4 min 1.539.396 / #224 n=50 min 412.624) + live
  258-frozen (n=54, min 750.164, maxbal 4.785.612, ceil 0, maxavail
  2.892.988, ≥GUARD 0, trigger `watch consec=0` ×54) + B2 #68 (184;
  #223 40 / #224 144; load1max 12,6) + cửa DECODE 0/0/0 cả ba log
  (khe #43) + W1-1 main/live n=4, B2 n=26; W1-2 main/live n=3, B2 n=0
  — KHỚP TỪNG SỐ (xem §2/§5).
- **T1-258 ĐÃ NỘP** (`docs/PHASE9_ROUND258_T1_LIMITS.md` + `.done`):
  boot #223 (btime 1796728219 = 11:10:19Z; "reboot #42 #222→#223 lúc
  11:10:19Z"); run đợt 257 d617361b finish 11:09:14Z, cf 50 — 65 s
  trước btime #223 (T1 §3; KHỚP muse.db của T9). T1 ghi reboot #42
  theo btime — T9-258 đính chính: #222 còn sống tới ~11:24:39Z
  (di-chuyển-phiên, xem §0/§11) — và T2-258 §0 phán #42 reboot thật —
  tranh cãi ghi rõ ở §0.
- **T2-258 ĐÃ NỘP** (`docs/PHASE9_ROUND258_T2_LIMITS.md` + `.done`,
  13.643 B, 11:44Z): (m) #222 = 1 FINAL đề xuất (n 114/132 → 115/133;
  triple eids 14190/14191/14192 KHỚP T9); ENOSPC #222 = UNDETERMINED
  FINAL đề xuất (chuỗi 124 → 125; set 69 → 70; consecutive 59 → 60);
  Replay #222 = FULL FINAL đề xuất (chuỗi FULL 2 → 3); (m) #223 RAW =
  0 (đính chính brief); T2 đo độc lập trên #223: enospc 6 @11:42:47Z.
  T2-258 §0 phán #42 reboot thật — xem tranh cãi §0.
- **T7-258 ĐÃ NỘP** (`docs/PHASE9_ROUND258_T7_LIMITS.md` + `.done`,
  66.698 B): CA #89 KHÔNG TÍNH (parent đã quyết); CA #90 CHƯA PHÁN;
  OUTAGE KHÔNG MỚI; BACKFILL CLAIMED VẪN REVERT; **REBOOT #43
  (#223→#224, 11:42:49Z) — triple requeue f07ed8aa @11:43:45Z, eids
  14219/14220/14221 (T9 kiểm lại KHỚP TỪNG SỐ)**; #223 sống 1.950 s;
  (m) #223 = 0 (T2-258 quyết), (m) #224 thô 56,510/56,614/56,662 ms
  (T2-259 quyết khi #224 chết); n (m) 114/132 → 115/134 (đề xuất:
  #222 = 1, #223 = 0).
- **T5-258 ĐÃ NỘP** (`docs/PHASE9_ROUND258_T5_LIMITS.md` + `.done`,
  65.385 B, 13:15Z) — **ĐỐI CHIẾU KHỚP TỪNG SỐ với T9-258:** pin #222
  KHÔNG GHIM — BIÊN, #218-class, tin cậy thấp (T5 chạy trực tiếp
  `t9-258-pin222.py`: 28/28 PASS); E-247 GIỮ 11; RAM-min 257 đầy đủ
  264.780/410.024; B2 #67 = 319; live #75 KHÔNG ĐẠT (116 mẫu, tổng
  7.962); **RAM-min 258 frozen 412.624/750.164 — T5 đếm độc lập từ
  log FROZEN, KHỚP TỪNG SỐ** (n=54/54, max 2.894.584/2.892.988, mean
  1.528.517,5/1.552.427,3, gateA 44/54 + 46/54, CEIL 0/0; T5 ghi thêm
  live #224 n=55 lúc 13:13:35Z — 1 mẫu sau freeze). **Hai đính
  chính nhỏ từ T5:** (a) max avail main 257: 59,42% (không phải
  59,43% như DRAFT T9 — T5 đúng, đã sửa ở §2); (b) **T5 SAI 1 chi
  tiết:** T5 §5b ghi delta B2 sau freeze "chrome +7, WebKitWebProces
  +1" — đúng là chrome +7, **ffmpeg +1** (xem §5). T5 cũng phán:
  (m) #222 = 1 FINAL đề xuất, (m) #223 = 0 RAW, (m) #224 = 1 RAW
  (chưa FINAL), Replay #222 = FULL FINAL đề xuất; pin #223 CHỈ QUAN
  SÁT (§2g); giả thuyết lỗi hệ thống sampler-autotrigger YẾU ĐI
  (live #224 không chết sớm — cái chết 10:38Z trên #222 nhiều khả
  năng là sự cố riêng, EDQUOT ~10:38:46Z — xem §7).
- **P3-258 ĐÃ NỘP** (`docs/PHASE9_ROUND258_P3_LIMITS.md` + `.done`,
  54.779 B / md5 8a38f720): (A) KHÔNG ĐẠT (2 mẫu c 674/d 673; chuỗi
  GIỮ 0); sampler v2 KHÔNG CHẠY (early-rate 0/16; chuỗi BẬT GIỮ 0);
  driver 5/5 OK att1; smoke att1 exit=0; suite 148/148 PASS; drift
  S2 TỆ HƠN; N11b +3 điểm mới (a 2,289 s; b 2,230 s; d 2,097 s), n
  72 → 75. Cửa DECODE-258: S1 [11:46:30Z, 11:49:34Z], G1 15 s, D1
  [11:49:49Z, 12:20:59Z], không ABORTED.
- **T4-258 ĐÃ NỘP** (`docs/PHASE9_ROUND258_T4_LIMITS.md`, 33.232 B,
  13:11Z — **CHƯA có `.done` lúc T9-258 nộp cờ**): W1-1
  [12:25:04Z, 12:29:10Z] CÓ SỰ KIỆN, attempt1 KHÔNG HỢP LỆ (P1 rebuild
  dist 262 file + T9 7 file + P2 + T56); W1-2 [12:56:44Z, 13:00:16Z]
  CÓ SỰ KIỆN, attempt2 HỢP LỆ (exit 0, 20/20); **F-258-T4-1 mới**
  (W1-1, P1+P2+T56+T9) + **F-258-T4-2 mới** (W1-2, P1+P2-postfix);
  chuỗi 0-vi-phạm GIỮ 0 (đề xuất); yên #123 KHÔNG HỢP LỆ (W1-1).
- **T56-258 ĐÃ NỘP** (`docs/PHASE9_ROUND258_T56_LIMITS.md` +
  `.done`): xem file (T4-258 §7.3 ghi T56-258 tự xóa LIMITS/.done/
  paths bản đầu ~12:27Z + làm lại sau GO — F-258-T56-16).

## §11. Bàn giao T9-259 / T10-258

- mid-258-224 ĐÃ BẮN 13:10:05Z enospc=53 (T9-258); close-258-224
  ~14:30Z thuộc T9-259 (driver
  T9-258 lần 2 pid 26044 vẫn chạy sau khi nộp cờ; done-flag đã đặt —
  bắn đúng 1 lần như mid-252..257). **LƯU Ý:** mid/close-258-224 đo
  journal **#224** — ENOSPC #224 thuộc T2-259, KHÔNG phải điểm #222
  (mid-257-222 = 14) hay #223 (open-258 = 4).
- Pin #222 chờ parent quyết FINAL ở §14.2-258 (T9 đề xuất KHÔNG GHIM
  — BIÊN / tin cậy thấp, xem §3.1; C1 yếu, C2 đạt hẹp 2,0× (khung A) /
  2,4× (khung B), C3 không đạt 0,83× (khung A) / 1,00× ngay biên
  (khung B) — KHÔNG như #220/#221; tiền lệ #218/#215 ủng hộ KHÔNG
  GHIM theo nghĩa đen cuối đời; verdict KHÔNG ĐỔI dù khung nào).
- E-247: T9 đề xuất KHÔNG tính lần ghìm mới trên #222 (2 run CEIL n=3
  khung A / 1 run n=3 khung B — đều < ngưỡng ≥10; live chết sớm nên
  thiếu xác nhận live) theo chuẩn ≥10 + cả hai sampler — tổng GIỮ 11;
  parent/T2 cân nhắc lại ngưỡng (xem §4.1). E-247 VẪN MỞ.
- ENOSPC #222 → T2-258 ĐÃ NỘP (UNDETERMINED FINAL đề xuất; chuỗi
  124 → 125; set 69 → 70; consecutive 59 → 60 — parent quyết FINAL).
  ENOSPC #223 → T2-259 (từ open-258 = 4 + T2 đo độc lập 6 @11:42:47Z;
  mid/close-258 trên #223 KHÔNG ĐO ĐƯỢC). ENOSPC #224 → T2-259 (từ
  relaunch-258-224 + mid-258-224 + close-258-224). (m) #222 = 1 FINAL
  đề xuất (T2-258; n 114/132 → 115/133); (m) #223 = 0 (T2-258; n →
  115/134 theo T7-258); (m) #224 RAW 56,510/56,614/56,662 ms → T2-259.
  POSTBOOT #222/#223 → T56-258 (T56-257: POSTBOOT #221 PASS đề xuất,
  CHƯA FINAL — nay #221 ĐÃ CHẾT 09:41:08Z; #222 chết 11:10:19Z (btime)
  / ~11:24:39Z (quan sát); #223 chết 11:42:49Z (reboot #43 thật)).
- B2 #68 + live #76 + RAM-min 258 (đầy đủ) → T9-259/T5-259. Pin #224 →
  T9-259 (sau khi #224 chết; sampler T9-258 lần 2 đang đo từ
  12:23:33Z; lần 1 trên #223 chỉ 4 mẫu).
- W1 đợt 258: T4-258 mở W1-ACTIVE 12:25:04Z (yên #123) — T9-259 kiểm
  lại W1-258 từ log đầy đủ.
- **Live daemon chết sớm ~10:38:16Z trên #222 (pid 3338):** T9-259
  kiểm live mới pid 24528 trên #224 lúc freeze/nộp — nếu live #224
  cũng dừng viết sớm thì đây là lỗi hệ thống của sampler-autotrigger
  (cần F mới), không phải sự cố riêng #222.
- **Sự cố driver 12:23Z (bài học đứng mới):** sed tạo script driver
  KHÔNG được chạm dòng 1-3 nếu dòng 1 là shebang — `sed 1,3s` đã xóa
  `#!/bin/bash` khiến script chạy bằng dash và chết ở `${BOOT0:0:8}`.
  Khi copy driver script, CHỈ sed tag/mốc giờ, KHÔNG sed toàn dải dòng
  đầu; luôn `bash -n` trước khi chạy.
- Đính chính đứng (ghi vào §14.2-258 nếu parent chấp nhận): **(a)**
  RAM-min 257 đầy đủ 264.780/410.024 — THAY THẾ số frozen (429.236/
  426.740; 71 mẫu main + 26 mẫu live sau freeze hạ min mạnh; T5-258
  đối chiếu); khung B (chết theo btime): main 327.852 / live 410.024;
  **(b)** #42 TRANH CÃI: T2-258 §0 phán reboot thật (5.351 s) vs bằng
  chứng daemon T9 + watcher T56-257b (viết/poll tới ~11:24:40Z) —
  T9 giữ khung di-chuyển-phiên (như #38) nhưng verdict pin/E-247
  KHÔNG ĐỔI dù khung nào; parent quyết; **(c)** pin #222 BIÊN: 6 mẫu
  CEIL (2 run × 3) khung A / 3 mẫu (1 run) khung B, mẫu cuối 92,65%
  gap 473.536 kB (khung A) / 93,89% gap 393.736 kB (khung B), tái ghim
  125 s = 2,0× / 104 s = 2,4×, burst 0,83× / 1,00× — đề xuất KHÔNG
  GHIM với tin cậy thấp; **(d)** live T9-257 lần 2 chết sớm 10:38:16Z
  (nguyên nhân không xác định — journal mất), làm mù live 10:38–
  11:24Z + thiếu xác nhận live cho 2 run CEIL; **(e)** close-257-222
  KHÔNG ĐO ĐƯỢC (driver chết ~11:24Z trước mốc 11:30Z); **(f)**
  ENOSPC mid-257-222 headroom=3 — lần đầu headroom ≠ 0 (đã ghi đợt
  257); **(g)** REBOOT #43 THẬT (#223→#224, 11:42:49Z; triple requeue
  f07ed8aa @11:43:45Z, eids 14219/14220/14221); #223 sống 1.950 s;
  T9-258 relaunch lần 2 trên #224 12:23:33–37Z.
