# PHASE9_ROUND255_T9_LIMITS.md — T9-255 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 255** (đợt thứ 63 thực chạy theo hướng mới; Editing Core — tiếp 254).
Mở đợt: 02:35:51Z 08/12/2026 (09:35:51 +07). Hạn cứng: 05:35:51Z 08/12/2026.
**Nộp cờ lúc ~04:16Z (mốc nộp sớm 04:35:51Z; freeze 04:11:49Z; gate CLEAR).**

Nguồn quyết: aggregate-254 bản parent thật: **99.705 B / `f1b8a0d3`,
§14.2 đầy đủ, ĐỢT SẠCH #35, tổng điền sẵn GIỮ 41,
(q) parent-254 = 43** (parent đóng 09:31 +07 08/12; T9-255 xác minh trực tiếp
trên đĩa lúc mở đợt: md5 khớp). r254 = 13/40/40/34; 204–254 =
635/2.902/2.726/2.682. Chờ push 204–254 = 635 batch / 2.902 entry / 2.726
đường dẫn / 2.682 file mới + 1 file oversize 6,4 MB
`benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
Mọi dữ kiện đợt 254 chỉ lấy từ log T9-254 trên đĩa + 13 file LIMITS đợt 254
+ brief T9-255 + đối chiếu T2/T5-255 (T5-255 ĐÃ NỘP, khớp từng số — xem §10).
**CẤM TUYỆT ĐỐI đã tuân thủ: không viết aggregate-254, không viết §14.2-254,
không sửa MEMORY.md / HEARTBEAT.md, không tự xưng parent. KHÔNG push GitHub.
KHÔNG release/tag.**

## §0. Verdict

- **Pin-cuối #216 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL).** Hồ sơ đầy đủ
  124 mẫu/sampler (23:40:26Z–01:43:31Z): **0 mẫu CEIL ở CẢ HAI sampler**;
  maxbal main **5.609.548 (87,05% CEIL)** / live 5.551.736 (86,16%);
  mẫu cuối **cách CEIL 892.088 kB** (bal 5.551.736 = 86,16%) ở cả hai
  sampler; tái ghim ở max-rise cần **140 s = 3,3× đuôi mù off40 (43 s)**;
  burst cần **2,26× burst-max #173**. Đuôi mù chỉ **3/5 s** — sampler viết
  tới sát lúc boot chết (KHÔNG đóng băng trên #216). T5-255 đối chiếu:
  **KHỚP TỪNG SỐ** (T5 chạy cả script pin216 của T9-255 — xem §10).
- **Pin-cuối #217 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL).** Hồ sơ đầy đủ
  63 mẫu/sampler trên #217 (02:39:30–03:41:35Z): **0 mẫu CEIL ở CẢ HAI
  sampler**; maxbal **5.599.356 (86,89% CEIL)**; mẫu cuối **cách CEIL
  4.041.472 kB** (bal 2.402.352 = 37,28% — balloon ĐANG XÌ, tụt từ ~5,6M
  xuống ~2,0–2,4M trong 5 phút cuối); tái ghim ở max-rise cần **830 s =
  92,2× đuôi mù off40 (9 s)**; burst cần **48,81× burst-max #173**.
  Đuôi mù wall-corrected chỉ **~2/6 s off33 (9/13 s off40)** — sampler
  viết tới sát lúc boot chết (KHÔNG đóng băng trên #217). T5-256 đối chiếu
  (T5-255 ghi "pin #217 thuộc T9-255/T5-256" trước khi reboot #37 xảy ra).
- **E-247: KHÔNG có lần ghìm mới trên #216 (0 mẫu CEIL) và trên #217
  (0 mẫu CEIL). Tổng ghìm GIỮ 11.** Parent-254 đã quyết FINAL: pin #215 =
  **KĐDK** (T5 KĐDK vs T9 GHIM — cùng số; bất đồng ở đuôi mù 548/551 s +
  cửa sổ 22:50–23:10Z) và **KHÔNG tính cửa sổ 22:50–23:10Z là ghìm #12**.
  E-247 VẪN MỞ — T9 không tự đóng.
- **RAM-min đợt 254 (cửa sổ quan sát được, đầy đủ) = 163.772 kB main /
  156.960 kB live** — KHÔNG ĐỔI so với bản frozen (32 mẫu main + 32 mẫu
  live sau freeze không tạo min mới; min sau freeze thấp nhất 421.448
  main / 418.820 live @01:39:31/29Z). **LIVE 156.960 = KỶ LỤC MỚI**
  (thấp hơn kỷ lục cũ 163.380 kB live, đợt 248, là 6.420 kB; **T5-255 đã
  đối chiếu độc lập và XÁC MINH số đo là THẬT, đề xuất CÔNG NHẬN** — parent
  quyết FINAL ở §14.2-255). Main 163.772 cũng là main thấp nhất từng đo.
- **B2 #64 (đợt 254, đầy đủ) = 309 spike** (frozen 296 + 13 sau freeze,
  đều 01:11:18–01:18:33Z trên #216; spike cuối 01:18:33Z — sau đó tải <
  3,0 tới lúc b2watch chết theo reboot #36). **Live-check #72 (đợt 254,
  đầy đủ) = KHÔNG ĐẠT** (124 mẫu; max 3.314.672 kB = 52,69% GUARD,
  **0 lần chạm GUARD**; tổng live = 7.451 + 124 = **7.575**). Birefnet 254
  đầy đủ: 0 WOULD-FIRE, tổng FIRE giữ 2. **T5-255 đối chiếu: KHỚP TỪNG SỐ.**
- **ENOSPC close-254 = KHÔNG CÓ ĐIỂM ĐO — DRIVER ĐÃ CHẾT THEO REBOOT #36**
  (driver T9-254 chết 01:43:34Z, trước mốc close 02:30Z; journal #216 đã
  mất — `journalctl --list-boots` chỉ còn #217 lúc T9-255 mở đợt).
  **ENOSPC #216 → T2-255** (từ open-254 = 4 + mid-254 = 53; close-254
  KHÔNG ĐO ĐƯỢC). **ENOSPC #215 → T2-255** (từ relaunch-253 = 0 +
  mid-253 = 23; close-253 KHÔNG ĐO ĐƯỢC) — **ĐÍNH CHÍNH attribution:
  T9-254 §6 ghi "T2-254 phán ENOSPC #215" là SAI; đúng là T2-255.**
  Lưu ý (n)(8)-254: con số "16 lần @22:02Z" trong handoff T5 về ENOSPC
  #215 KHÔNG rõ nguồn — T9 không dùng, T2-255 phán từ 2 điểm đo của driver.
  **ENOSPC #217 → T2-256** (từ open-255 = 47 — điểm duy nhất trên #217;
  #217 chết trước mid-255; T2-255 §3 chốt "T2-256 phán FINAL #217").
  **ENOSPC #218 → T2-256** (từ relaunch-255 = 1 + mid-255 = 16 +
  close-255).
  **open-255 02:39:30Z (#217) = 47** (headroom 0); **relaunch-255
  03:43:16Z (#218) = 1** (headroom 0, ceiling 64.256); mid-255 04:10Z —
  xem §6.
- **Cell đóng băng KHÔNG TÁI DIỄN trên #216** (khe 3/5 s) **và KHÔNG tái
  diễn trên #217** (mẫu cuối 03:41:35/31Z, đuôi wall-corrected ~2/6 s
  off33). Hai boot liên tiếp sampler viết tới sát reboot.
- **Reboot #36 GIỮA đợt 254/255: #216 chết 01:43:34Z, #217 sinh
  01:43:34Z.** #216 sống 7.730 s. T9-254 daemon (pid 5036–5536) CHẾT theo
  reboot — KHÔNG còn gì để tiếp quản; T9-255 khởi động lại 4 daemon MỚI
  trên #217 lúc 02:39:30–31Z (sampler pid 294720, b2watch pid 294721,
  autotrigger-live pid 294722, driver pid 294723 — setsid + đường dẫn
  tuyệt đối, KHÔNG dùng `cd ... && nohup ... &`).
- **Reboot #37 GIỮA đợt 255: #217 chết ~03:41:35Z wall (btime #218 =
  03:41:04Z), #218 sinh 03:41:04Z** (boot_id 2cea4bb9). #217 sống 7.050 s.
  Daemon T9-255 lần 1 (pid 294720–294723) CHẾT theo reboot — marker-watch
  (log /tmp) cũng chết + /tmp bị xóa theo reboot (mất log watch 02:40–
  03:25Z + DRAFT-LIMITS bản /tmp — đã viết lại vào round255-t9/, số liệu
  không mất vì log đo nằm trên đĩa persistent + T4 poll log). T9-255 tái
  khởi động 4 daemon MỚI + marker-watch trên #218 lúc 03:43:15–16Z
  (sampler pid 3335, b2watch pid 3336, autotrigger-live pid 3337,
  driver-b pid 3338, marker-watch pid 3339; log marker-watch chuyển sang
  round255-t9/ để sống qua reboot). Khe mù reboot #37: sampler 100 s,
  live 105 s.
- **(m) #216 = 0 — parent đã phán ở §14.2-254. (m) #217 = 1 — FINAL
  (T2-255 đã phán; n (m) 110/127 → 111/128). (m) #218 = 1 — THÔ → T2-256.**
- **RAM-min đợt 255 (frozen lúc nộp) = 522.716 kB main / 490.572 kB live**
  — KHÔNG kỷ lục (cả hai đều cao hơn kỷ lục đứng 163.380 kB live và đề
  xuất mới 156.960 kB đợt 254; xem §2).
- **B2 #65 (đợt 255, frozen lúc nộp) = 406 spike** (đầu 02:39:36Z, cuối
  04:09:16Z; load1 max watcher 10,04).
  **Live-check #73 (đợt 255, frozen lúc nộp) = KHÔNG ĐẠT** (92 mẫu; max
  3.698.576 kB = 58,79% GUARD, **0 lần chạm GUARD**; tổng live = 7.575 +
  92 = **7.667**). Birefnet 255 frozen: 0 WOULD-FIRE, tổng FIRE giữ 2.
- **DECODE 255 (quan sát): S1 02:47:29–02:50:32Z (~183 s), G1
  02:50:32–02:51:17Z (~45 s), D1 02:51:17–03:29:56Z (~2.319 s)** (nguồn
  T4-255 poll-t4.log + marker-watch; ước tính S1 ~02:48:06Z lệch ~40 s,
  D1 ~03:20:21Z lệch ~10 phút — chỉ tin quan sát; xem §8).
- **W1 đợt 255: 1 cửa W1-1 attempt1-2cea4bb9 03:56:18–03:59:53Z — LUOT HOP
  LE 04:00:18Z** (exit 0, 20/20, tickCost median 46,0 ms ≤ 60; theo T4-255
  §3.1). **F-255-T4-1 CÓ SỰ KIỆN trong cửa** (P1 2 file + T8 1 file + P2 5
  file; repo-1 0; attempt vẫn hợp lệ — parent phán mức độ). **T9 tự báo
  0 lần ghi phi-append trong cửa** (find TRỐNG — xem §8); daemon
  autotrigger-live pid 3337 chạy trong cửa là append-only theo cadence,
  MIỄN theo lệ đo lường đứng.

## §1. Sampler — 254 (đầy đủ): 124 main / 124 live; 255 (frozen): 92 main / 92 live

- **254 đầy đủ (log T9-254, KHÔNG phải FROZEN): 124 main / 124 live**
  (23:40:26Z–01:43:31Z / 23:40:28Z–01:43:29Z). Toàn bộ trên #216
  (0253524d).
  - Khe mù đầu đợt 254: sampler 4m35s (23:35:51→23:40:26Z); b2watch
    ~4m36s; live/driver ~4m37s.
  - Khe mù cuối đợt 254 (01:43:34–02:35:51Z, trên #217): **KHÔNG có
    daemon T9 nào chạy** — T9-254 chết theo reboot #36, T9-255 mở
    02:39:30Z (sau khi cửa sổ đợt 254 đóng). Đoạn này KHÔNG quan sát
    được: B2 #64 / live #72 / RAM-min 254 "đầy đủ" = quan sát được trên
    #216; 52 phút cuối cửa sổ đợt 254 là mù.
  - Max gap 61 s — KHÔNG khe trong 124 mẫu (kiểm bằng script phân tích:
    top gaps toàn 61 s).
  - Khe đóng băng cuối #216: **KHÔNG CÓ** — mẫu cuối chỉ 3/5 s trước khi
    boot chết (xem §7).
- **254 daemon (T9-254):** sampler pid 5036 (23:40:26Z), b2watch pid 5227
  (23:40:27Z), autotrigger-live pid 5435 (23:40:28Z, --dry-run), driver
  pid 5536 (23:40:29Z). CHẾT theo reboot #36 (01:43:34Z) — cùng lúc boot
  chết, KHÔNG đóng băng trước.
- **255 daemon (T9-255, lần 1 trên #217):** sampler pid **294720** (START
  02:39:30Z), b2watch pid **294721** (02:39:31Z), autotrigger-live pid
  **294722** (02:39:31Z, --dry-run), driver pid **294723** (02:39:30Z,
  t9-255-driver.sh). Khởi động bằng setsid nohup + đường dẫn tuyệt đối,
  `cd` tách bằng `;` (foreground) — cả 4 sống ngay lần đầu. CHẾT theo
  reboot #37 (~03:41:35Z wall).
- **255 daemon (T9-255, lần 2 trên #218):** sampler pid **3335** (START
  03:43:15Z), b2watch pid **3336** (03:43:15Z), autotrigger-live pid
  **3337** (03:43:16Z, --dry-run), driver-b pid **3338** (03:43:15Z,
  t9-255-driver-b.sh — relaunch-255 thay open-255), marker-watch pid
  **3339** (03:43:15Z, log round255-t9/marker-watch.log). Khởi động bằng
  setsid nohup + đường dẫn tuyệt đối — cả 5 sống ngay lần đầu.
  Kiểm /proc lúc 04:11:40Z (trước freeze): 5 process pid 3335/3336/3337/
  3338/3339 ĐỀU SỐNG; boot #218 (2cea4bb9).
- **255 frozen (log T9-255, FREEZE.txt 04:11:49Z): 92 main / 92 live**
  (02:39:30Z–04:11:16Z). Hai boot: #217 (379e674f) 63 main / 63 live;
  #218 (2cea4bb9) 29 main / 29 live. Max gap 100 s main / 105 s live —
  khe reboot #37; ngoài ra max 61 s — KHÔNG khe khác.
- **Khe mù đầu đợt 255:** sampler từ 02:39:30Z (đợt mở 02:35:51Z —
  3m39s); b2watch từ ~02:39:31Z; live/driver từ 02:39:30/31Z.
- **Khe mù reboot #37:** sampler 03:41:35→03:43:15Z (100 s); live
  03:41:31→03:43:16Z (105 s); b2watch ~03:40Z (spike cuối trên #217) →
  03:43:15Z; driver 03:41:35→03:43:15Z.

## §2. RAM-min — 254 đầy đủ + 255 frozen lúc nộp

- **RAM-min đợt 254 (cửa sổ quan sát được [23:40:26Z, 01:43:31Z]) =
  163.772 kB main / 156.960 kB live** — KHÔNG ĐỔI so với bản frozen
  (T9-254 §2). **LIVE 156.960 = KỶ LỤC MỚI** (thấp hơn kỷ lục cũ 163.380
  kB live, đợt 248, là 6.420 kB; **T5-255 đối chiếu độc lập và XÁC MINH
  số đo là THẬT, đề xuất CÔNG NHẬN** — parent quyết FINAL ở §14.2-255).
  Main 163.772 cũng là main thấp nhất từng đo (các đợt trước main min ≥
  290k).
  - Live: 156.960 @00:13:28Z (#216, bal 4.768.492, load1 4,10). Main:
    163.772 @00:29:28Z (#216, bal 4.822.240, load1 3,87, swapfree 504.848).
  - Dip kỷ lục 00:13:27/28Z được CẢ HAI sampler ghi nhận cùng lúc: main
    00:13:27Z avail 253.272 (bal 4.768.492, load1 4,10) + live 00:13:28Z
    avail 156.960 (cùng bal/load1) — dip THẬT (áp lực RAM lúc D1 đang
    chạy, load1 ~4), không phải glitch sampler. T5-255 xác minh thêm:
    hàng xóm V-shape cả hai (main 664.024 → 253.272 → 2.220.824; live
    650.640 → 156.960 → 2.289.836); lúc nhàn hai sampler khớp sát (max
    rows cùng timestamp 00:50:29Z, avail chênh 5.188 kB).
  - Sau freeze (+32 mẫu/sampler, 01:11:56–01:43:31Z): min mới thấp nhất
    421.448 main @01:39:31Z / 418.820 live @01:39:29Z — KHÔNG phá min
    frozen. RAM<512k sau freeze: main +3 (01:39:31Z, 01:42:31Z,
    01:43:31Z), live +3 (01:39:29Z, 01:42:29Z, 01:43:29Z).
  - Toàn đợt 254 quan sát được (124 main / 124 live): mean avail
    1.297.895 main / 1.307.656 live; gateA 77/124 main, 76/124 live;
    <512k: 8 main / 6 live; <300k: 3 main / 1 live; bal≥6M: 0; CEIL: 0;
    bal==0: 0.
  - Max avail: main 3.309.484 @00:50:29Z (#216, 52,6% GUARD); live
    3.314.672 @00:50:29Z (#216, 52,69% GUARD).
  - Caveat: (i) cả hai min đều là mẫu ĐƠN LẺ (band n=1) dưới tải (load1
    3,87–4,10, trong D1) — không phải lúc nhàn; kỷ lục chờ parent quyết
    công nhận (T5 đã xác minh thật); (ii) đoạn 01:43:34–02:35:51Z trên
    #217 là mù (không sampler) — min "đầy đủ" chỉ tính trên phần quan
    sát được; T5 lưu ý dip thấp hơn trong đuôi mù (nếu có) không quan sát
    được, nhưng điều đó chỉ có thể làm min thật THẤP HƠN — số 156.960
    đứng vững với tư cách min THẤP NHẤT QUAN SÁT ĐƯỢC; (iii) chênh
    96.312 kB giữa hai sampler trong 1 s cho thấy MemAvailable dao động
    nhanh dưới tải — đáy chính xác có độ bất định transient ~±100 kB ở
    độ phân giải 1 s, nhưng bản thân mẫu live 156.960 @00:13:28Z là một
    lần đọc kernel thật.
  - KHỚP đếm lại độc lập bằng python (phương pháp thứ hai): main n=124
    min 163.772 maxbal 5.609.548; live n=124 min 156.960 maxbal
    5.551.736 — KHỚP TỪNG SỐ. KHỚP T5-255 (§5a LIMITS T5-255).
- **RAM-min đợt 255 (frozen lúc nộp 04:11:49Z) = 522.716 kB main /
  490.572 kB live** — KHÔNG kỷ lục (main cao hơn kỷ lục main thấp nhất
  163.772 là 358.944 kB; live cao hơn kỷ lục đứng 163.380 là 327.192 kB
  và cao hơn đề xuất mới 156.960 là 333.612 kB).
  - Main: 522.716 @03:03:32Z (#217, bal 4.602.824, load1 4,82, swapfree
    534.576). Live: 490.572 @03:01:30Z (#217, bal 4.489.792, load1 5,03).
  - Theo boot — main: #217 min 522.716 @03:03:32Z / #218 min 1.153.356.
    Live: #217 min 490.572 @03:01:30Z / #218 min 1.165.820.
  - Toàn đợt 255 tới freeze (92 main / 92 live): mean avail 1.758.801
    main / 1.767.380 live; gateA 75/92 main, 74/92 live; <512k: 0 main /
    1 live (band n=1 @03:01:30Z); <300k: 0; bal≥6M: 0; CEIL: 0; bal==0: 0.
  - Max avail: main 3.701.064 @03:49:16Z (#218, 58,84% GUARD); live
    3.698.576 @03:49:16Z (#218, 58,79% GUARD).
  - Caveat: live min là mẫu ĐƠN LẺ (band n=1) dưới tải (load1 5,03,
    trong D1); KHÔNG kỷ lục nên không cần đối chiếu kỷ lục. KHỚP snapshot
    T5-255 lúc 03:32:21Z (live min 490.572 @03:01:30Z; main min 522.716)
    và KHỚP đếm lại độc lập bằng python (phương pháp thứ hai): main
    n=92 min 522.716; live n=92 min 490.572 — KHỚP TỪNG SỐ.

## §3. Pin — #216 KHÔNG GHIM (đề xuất); #217 KHÔNG GHIM (đề xuất); #215 KĐDK theo parent-254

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

### 3.1 Pin-cuối #216 — KHÔNG GHIM — ĐỀ XUẤT

- Nguồn: log T9-254 main + live trên #216 (n=124/124, 23:40:26–01:43:31Z
  / 23:40:28–01:43:29Z) — ĐẦY ĐỦ từ lúc sampler mở tới lúc boot chết
  (chỉ mù 342 s đầu đời + KHÔNG có đuôi đóng băng). Script
  `t9-255-pin216.py` → `t9-255-pin216.out` (xem §10). Đếm lại độc lập
  bằng python (phương pháp thứ hai, từ log gốc): n=124/124, CEIL 0/0,
  maxbal 5.609.548/5.551.736, minavail 163.772/156.960 — KHỚP TỪNG SỐ.
  T5-255 đếm độc lập — **KHỚP TỪNG SỐ** (T5 chạy cả script pin216 của
  T9-255 trên cùng log đầy đủ; chỉ khác định dạng in).
- Số liệu (cả hai sampler KHỚP từng số balloon):

| | T9-254 main | T9-254 live |
|---|---|---|
| n / khoảng | 124, 23:40:26–01:43:31Z | 124, 23:40:28–01:43:29Z |
| CEIL-samples | 0 | 0 |
| maxbal | 5.609.548 (**87,05%**) | 5.551.736 (**86,16%**) |
| minavail | 163.772 @00:29:28Z | 156.960 @00:13:28Z |
| first | 23:40:26Z bal 4.913.108 avail 1.413.420 load1 2,48 | 23:40:28Z bal 4.913.108 avail 1.477.044 load1 2,48 |
| last | **01:43:31Z bal 5.551.736 (86,16%) avail 434.336 load1 0,66 gap 892.088** | **01:43:29Z bal 5.551.736 (86,16%) avail 453.972 load1 0,66 gap 892.088** |
| max-rise | 382.988 kB/phút (00:53:29→00:54:29Z) | 382.988 kB/phút (00:53:29→00:54:29Z) |
| max-fall | −905.852 kB/phút (00:42:28→00:43:28Z) | −908.524 kB/phút (00:46:29→00:47:29Z) |
| last-pair-rise | **+114.264 kB/phút (ĐANG LEO)** | **+114.264 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **3 / 36 / 43 s** | **5 / 38 / 45 s** |
| tái ghim (max-rise) | **140 s (3,3× đuôi off40)** | **140 s (3,1× đuôi off40)** |
| tái ghim (last-pair-rise) | 468 s | 468 s |
| burst cần / burst-max #173 | **20.746,2 kB/s = 2,26×** | **19.824,2 kB/s = 2,15×** |
| bal≥6M | 0 | 0 |
| CEIL runs | [] | [] |

- UNION n=248, CEIL-samples=0, maxbal=5.609.548, minavail=156.960.
- Đầu đời mù ~309/311 s (sinh 23:34:44Z → mẫu đầu 23:40:26/28Z;
  wall-corrected) — không ảnh hưởng pin-cuối (chỉ xét cuối đời, tiền lệ
  #208).
- Diễn biến cuối đời: balloon dao động 5,3–5,6M suốt giờ cuối (01:38–
  01:43Z: 5.305.824 → 5.413.196 → 5.508.896 → 5.335.868 → 5.437.472 →
  5.551.736), đang leo (+114.264 kB/phút cặp cuối) nhưng còn cách CEIL
  892.088 kB — cần 140 s ở tốc độ leo nhanh nhất từng thấy (382.988
  kB/phút) mới chạm trần, trong khi boot chết chỉ 3–5 s sau mẫu cuối
  (43/45 s kể cả khung off40).
- Áp tiêu chí: (C1) mẫu cuối **dưới CEIL với gap lớn 892.088 kB**
  (86,16%) ở CẢ HAI sampler — hướng KHÔNG GHIM. (C2) tái ghim 140 s >
  đuôi off40 43/45 s ở CẢ HAI sampler (hệ số 3,3×/3,1×) — KHÔNG GHIM.
  (C3) burst cần 2,26×/2,15× burst-max — ủng hộ KHÔNG GHIM. (C4)
  verdict KHÔNG GHIM đứng ở mọi offset 33–40 s (gap không phụ thuộc
  offset; đuôi dài nhất 45 s vẫn << 140 s).
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.** Caveat trình đủ: (i)
  balloon ĐANG LEO ở cặp cuối (+114.264 kB/phút) — nhưng gap 892.088 kB
  quá lớn để lấp trong đuôi 3–5 s (cần burst 20.746 kB/s, gấp 2,26× kỷ
  lục); (ii) đầu đời mù 342 s — không ảnh hưởng pin-cuối.
- Pin #215: parent-254 đã quyết FINAL = **KĐDK** (T9-254 đề xuất GHIM,
  T5-254 đề xuất KĐDK — cùng số: 106 mẫu/sampler, 16 CEIL/sampler, runs
  [5,6,4,1], mẫu cuối đúng CEIL, gap 0; bất đồng ở đuôi mù 548/551 s +
  cửa sổ 22:50–23:10Z có tính ghìm E-247 #12 không — theo chuẩn ≥10 run,
  KHÔNG phải lần ghìm).

### 3.2 Pin-cuối #217 — KHÔNG GHIM — ĐỀ XUẤT

- Nguồn: log T9-255 main + live trên #217 (n=63/63, 02:39:30–03:41:35Z
  / 02:39:30–03:41:31Z) — ĐẦY ĐỦ từ lúc sampler mở tới lúc boot chết
  (chỉ mù 3.356 s đầu đời — boot sinh 01:43:34Z, sampler mở 02:39:30Z +
  KHÔNG có đuôi đóng băng). Script `t9-255-pin217.py` →
  `t9-255-pin217.out` (xem §10). T5-256 đối chiếu (T5-255 đã nộp trước
  khi reboot #37 nên chưa có pin #217).
- Số liệu (cả hai sampler KHỚP từng số balloon):

| | T9-255 main | T9-255 live |
|---|---|---|
| n / khoảng | 63, 02:39:30–03:41:35Z | 63, 02:39:30–03:41:31Z |
| CEIL-samples | 0 | 0 |
| maxbal | 5.599.356 (**86,89%**) | 5.599.356 (**86,89%**) |
| minavail | 522.716 @03:01:30Z | 490.572 @03:01:30Z |
| first | 02:39:30Z bal 5.309.552 avail 1.185.352 load1 2,70 | 02:39:30Z bal 5.309.552 avail 1.190.872 load1 2,70 |
| last | **03:41:35Z bal 2.402.352 (37,28%) avail 2.515.956 load1 1,29 gap 4.041.472** | **03:41:31Z bal 2.337.840 (36,28%) avail 2.729.684 load1 1,23 gap 4.105.984** |
| max-rise | 292.096 kB/phút (02:49:31→02:50:31Z) | 328.296 kB/phút (03:40:31→03:41:31Z) |
| max-fall | −1.572.864 kB/phút (02:47:31→02:48:31Z) | −1.572.864 kB/phút (02:47:30→02:48:30Z) |
| last-pair-rise | **+290.776 kB/phút (LEO NHẸ SAU KHI XÌ)** | **+328.296 kB/phút (LEO NHẸ SAU KHI XÌ)** |
| đuôi mù naive/off33/off40 | **−31 / 2 / 9 s** | **−27 / 6 / 13 s** |
| tái ghim (max-rise) | **830 s (92,2× đuôi off40)** | **750 s (57,7× đuôi off40)** |
| tái ghim (last-pair-rise) | 834 s | 750 s |
| burst cần / burst-max #173 | **449.052,4 kB/s = 48,81×** | **315.844,9 kB/s = 34,33×** |
| bal≥6M | 0 | 0 |
| CEIL runs | [] | [] |

- UNION n=126, CEIL-samples=0, maxbal=5.599.356, minavail=490.572.
- Đầu đời mù ~3.323 s (sinh 01:43:34Z → mẫu đầu 02:39:30Z;
  wall-corrected) — không ảnh hưởng pin-cuối (chỉ xét cuối đời, tiền lệ
  #208). Đuôi mù naive ÂM (−31/−27 s) vì đồng hồ tường chạy nhanh ~30 s:
  mẫu cuối wall 03:41:35/31Z nằm SAU btime chết 03:41:04Z; khung off33/
  off40 cho đuôi thật ~2/6 s và ~9/13 s.
- Diễn biến cuối đời: balloon XÌ MẠNH sau D1 đóng (03:29:56Z): 6 mẫu
  cuối (cả hai sampler): 03:36:34Z 3.753.064 (58,24%) → 03:37:34Z
  3.049.784 → 03:38:35Z 2.955.336 → 03:39:35Z 2.664.904 → 03:40:35Z
  2.111.576 (32,77%) → 03:41:35Z 2.402.352 (37,28%) — balloon ĐANG XÌ
  về ~1/3 CEIL lúc chết, ngược hẳn mẫu pin (leo về CEIL). Cặp cuối leo
  nhẹ (+290.776/+328.296 kB/phút) sau khi xì không đổi được gì: gap vẫn
  4.041.472 kB.
- Áp tiêu chí: (C1) mẫu cuối **dưới CEIL với gap KHỔNG LỒ 4.041.472 kB**
  (37,28%) ở CẢ HAI sampler — hướng KHÔNG GHIM, rõ ràng nhất từ trước
  tới nay. (C2) tái ghim 830/750 s >> đuôi off40 9/13 s (hệ số 92,2×/
  57,7×) — KHÔNG GHIM. (C3) burst cần 48,81×/34,33× burst-max — ủng hộ
  KHÔNG GHIM. (C4) verdict KHÔNG GHIM đứng ở mọi offset 33–40 s.
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.** Caveat trình đủ: (i)
  đầu đời mù dài 3.356 s (boot sống 56 phút trước khi sampler mở — round
  255 mở muộn hơn boot #217) — không ảnh hưởng pin-cuối; (ii) balloon
  từng chạm 86,89% CEIL lúc 02:49–03:24Z (maxbal 5.599.356) nhưng đã xì
  về 37% lúc chết — trạng thái cuối mới quyết pin-cuối.

## §4. E-247 — KHÔNG có lần ghìm mới trên #216 và #217; VẪN MỞ (tổng GIỮ 11)

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze; #195 = 33 lúc
  freeze. Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc); #196 (0 CEIL,
  max 99,38%); #212 run n=4 (dưới ngưỡng ≥10 — parent (f)-252 KHÔNG GHIM);
  #215 run dài nhất 6 < 10 (parent-254 KHÔNG tính cửa sổ 22:50–23:10Z là
  ghìm #12).

### 4.1 Trên #216 — KHÔNG có lần ghìm mới

- **0 mẫu CEIL trong 124 mẫu/sampler; max 87,05% CEIL** — chưa chạm trần
  lần nào. Không lần ghìm mới trên #216.

### 4.2 Trên #217 — KHÔNG có lần ghìm mới

- **0 mẫu CEIL trong 63 mẫu/sampler; max 86,89% CEIL** — chưa chạm trần
  lần nào. Không lần ghìm mới trên #217.

- **Tổng lần ghìm GIỮ 11.** E-247 VẪN MỞ — T9 không tự đóng.
- T5-255 đồng thuận cho #216 (chờ nộp — đã nộp, §3 LIMITS T5-255);
  T5-256 đối chiếu cho #217.

## §5. B2 #64 (đợt 254, hoàn chỉnh) + B2 #65 (đợt 255, frozen) + live-check #72/#73 + birefnet

- **B2 #64 (đợt 254, cửa sổ quan sát được [23:40:26Z, 01:43:31Z]):
  309 spike** (frozen 296 + 13 sau freeze; log T9-254 `b2-spikes.log`
  đầy đủ; spike đầu 23:41:11Z, cuối 01:18:33Z — không spike nào sau
  01:18:33Z: tải < 3,0 suốt tới lúc b2watch chết theo reboot #36
  01:43:34Z; T5-255 xác minh: 25 mẫu sampler 01:18:33–01:43:31Z, load1max
  2,83 @01:34:30Z — b2watch sống tới reboot, không chết sớm).
- Theo giờ (#64): 23:xx **80**, 00:xx **189**, 01:xx **40** (frozen 27 +
  13 sau freeze).
- Theo top comm (#64): chrome **164**, MainThread **41**, WebKitWebProces
  **34**, hatch **31**, find **16**, ffmpeg **12**, python3 **4**,
  apt-get **2**, esbuild **2**, ffprobe **1**, dpkg **1**, npm **1**.
  `ps still top` = 0.
- Theo boot (#64): **#216 309** (tổng 309 — KHỚP).
- Sau freeze (+13 spike, tất cả 01:11:18–01:18:33Z trên #216): MainThread
  +6, WebKitWebProces +6, npm +1 — các comm còn lại KHÔNG đổi (chrome
  164, hatch 31, find 16, ffmpeg 12, python3 4, apt-get 2, esbuild 2,
  ffprobe 1, dpkg 1). Chênh lệch do thời điểm freeze, KHÔNG phải mâu
  thuẫn phương pháp (tiền lệ B2 #63: 492 vs 504; B2 #64: 296 vs 309).
- Dòng apt: **23 dòng, TẤT CẢ trên #216** (apt-get 18, dpkg 2, dpkg-deb 3;
  23:42:07–23:46:51Z — apt-get update pid 825 + replay #216 đang cài;
  **0 dòng apt sau freeze T9 01:11:56Z** — số 23 là số cuối). Top-comm
  apt-get = 2 (chỉ tính lần apt-get đứng đầu snapshot).
- Trong cửa DECODE đợt 254 (b2watch): S1 **0 spike** (tải < 3,0 suốt S1 —
  sampler load1 0,61–1,35); D1 **126 spike, load1max 5,36**, top chrome
  110 / hatch 16. W1 đợt 254 (b2watch): W1a **19 spike, load1max 5,43**,
  top WebKitWebProces 10 / MainThread 8 / hatch 1 — KHỚP load1max 5,43
  của T4-254 class B attempt 1; W1b **0**; W1c **0**.
- Caveat: (i) đầu đợt mù (sampler 4m35s; b2watch ~4m36s); (ii) đoạn
  01:43:34–02:35:51Z trên #217 là mù (không b2watch) — 309 là số spike
  QUAN SÁT ĐƯỢC trên #216; (iii) khe đóng băng cuối #216 KHÔNG CÓ
  (b2watch chết cùng reboot).
- **T5-255 đối chiếu B2 #64: KHỚP TỪNG SỐ** (đếm độc lập 309 khối
  `=== SPIKE`; theo giờ 80/189/40; top comm khớp; theo boot #216: 309).
- **Live-check #72 (đợt 254, đầy đủ): KHÔNG ĐẠT.** Live 124 mẫu trong
  cửa sổ đợt 254 (frozen 92 + sau freeze 32, 23:40:28–01:43:29Z; toàn bộ
  #216); max avail 3.314.672 kB (@00:50:29Z) = 52,69% GUARD. **0/124 mẫu
  ≥ GUARD** (consec tối đa 0 — kiểm bằng awk) nên **KHÔNG đủ 2 liên tiếp
  để WOULD-FIRE**. Tổng live = 7.451 + 124 = **7.575**. Chênh lệch với
  T9-254 frozen (92 mẫu / tổng 7.543): **+32 mẫu** sau freeze — chênh do
  thời điểm freeze. **T5-255 đối chiếu: KHỚP TỪNG SỐ.**
  Caveat: live 23:35:51–23:40:28Z không quan sát được (khe mù đầu đợt
  ~4m37s) + đoạn 01:43:34–02:35:51Z trên #217 là mù — 124 là số mẫu QUAN
  SÁT ĐƯỢC.
- **Birefnet (đợt 254, đầy đủ): 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round254-t9/`; 124/124
  mẫu live đợt 254 đều `trigger=watch consec=0` — kiểm trực tiếp bằng
  grep: 0 dòng `consec=1`, 0 dòng `consec=2`; T5-255 xác nhận: cả 124
  mẫu đều `consec=0`).
- **B2 #65 (đợt 255, frozen lúc nộp 04:11:49Z) = 406 spike** (log T9-255
  `b2-spikes-FROZEN.log`; spike đầu 02:39:36Z, cuối 04:09:16Z; load1 max
  watcher 10,04).
- Theo giờ (#65): 02:xx **121**, 03:xx **251**, 04:xx **34**.
- Theo top comm (#65): chrome **225**, hatch **51**, MainThread **47**,
  python3 **30**, WebKitWebProces **18**, ffmpeg **15**, apt-get **8**,
  grep **4**, privsep-test-fu **3**, find **2**, dpkg-query **1**, stat
  **1**, dpkg **1**. `ps still top` = 0.
- Theo boot (#65): **#217 344**, **#218 62** (tổng 406 — KHỚP).
- Dòng apt-get trong snapshot: **47** (top-comm apt-get = 8).
- Trong cửa DECODE đợt 255 (b2watch): S1 **34 spike, load1max 5,79**,
  top chrome 23 / hatch 11 — KHỚP snapshot T5-255 §5e; D1 **195 spike,
  load1max 6,48**, top chrome 161 / hatch 33 / privsep-test-fu 1 — KHỚP
  snapshot T5-255 §5e. W1 đợt 255 (b2watch): W1a **0 spike** — KHỚP
  T4-255 ("Spike-report: 0 spike ≥3,0", load1 max 2,48).
- Caveat: (i) đầu đợt mù (sampler 3m39s; b2watch ~3m40s); (ii) khe reboot
  #37 (sampler 100 s, b2watch ~3m); (iii) 406 là số spike QUAN SÁT ĐƯỢC
  tới freeze; cửa sổ đợt 255 còn chạy tới 05:35:51Z nên B2 #65 đầy đủ
  thuộc T9-256.
- **Live-check #73 (đợt 255, frozen lúc nộp) = KHÔNG ĐẠT.** Live 92 mẫu
  tới freeze (02:39:30–04:11:16Z; #217 63 + #218 29); max avail 3.698.576
  kB (@03:49:16Z, #218) = 58,79% GUARD. **0/92 mẫu ≥ GUARD** (consec tối
  đa 0 — kiểm bằng awk) nên **KHÔNG đủ 2 liên tiếp**. Tổng live = 7.575 +
  92 = **7.667**.
  Caveat: live 02:35:51–02:39:30Z không quan sát được (khe mù đầu đợt
  3m40s) + khe reboot #37 (105 s) — 92 là số mẫu QUAN SÁT ĐƯỢC tới
  freeze; cửa sổ đợt 255 còn chạy nên live #73 đầy đủ thuộc T9-256.
  KHỚP snapshot T5-255 lúc 03:32:21Z (54 mẫu, max 2.832.920 = 45,03%
  GUARD, 0 chạm GUARD).
- **Birefnet (đợt 255, frozen lúc nộp): 0 WOULD-FIRE, tổng FIRE giữ 2**
  (không có `birefnet-trigger.log` trong `autotrigger-live/round255-t9/`;
  92/92 mẫu live đợt 255 tới freeze đều `trigger=watch consec=0` — kiểm
  trực tiếp bằng grep: 0 dòng `consec=1`, 0 dòng `consec=2`).

## §6. ENOSPC — driver T9 (cho T2-255/T2-256)

- `driver.out` (T9-254, live — daemon chết theo reboot #36 01:43:34Z):
  open-254 23:40:29Z (#216): enospc **4**; mid-254 01:10:12Z (#216):
  enospc **53** (bắn ĐÚNG 1 lần — done-flag; headroom **2**);
  **close-254 02:30Z: KHÔNG BẮN — driver đã chết 01:43:34Z, trước mốc
  close 46 phút.** Không có dòng "driver done" trong driver.out.
- **ENOSPC close-254 02:30Z = KHÔNG ĐO ĐƯỢC.** (i) Driver T9-254 chết
  theo reboot #36 trước mốc close — không còn process nào bắn probe lúc
  02:30Z (sampler + live + driver + b2watch đều dừng ~01:43:29/31Z;
  KHÔNG file nào trong hidden_files được ghi 01:43:34–02:35:51Z bởi
  daemon T9-254 — đoạn này cell đã reboot sang #217 nhưng chưa có daemon
  T9 nào). (ii) Journal volatile: `journalctl --list-boots` lúc T9-255 mở
  đợt chỉ liệt kê #217 (379e674f, first entry 01:43:59Z); `/var/log/journal/`
  chỉ có 1 file `system.journal` của boot #217 — nhật ký boot #216 ĐÃ MẤT.
  (iii) Grep toàn bộ `hidden_files/round254-t9/` + `repo-1/benchmarks/`:
  không file nào khác ghi "No space left on device" (chỉ driver script +
  DRAFT nhắc tới). Số close-254 tại 02:30Z không có nghĩa vì boot #216 đã
  chết 01:43:34Z.
- **T2-255 phán ENOSPC #216 từ 2 điểm: open-254 = 4 + mid-254 = 53**
  (điểm thứ 3 không đo được vì driver chết theo reboot — cùng mẫu
  close-253 và ENOSPC #214: số lúc chết không đo được). **ĐÍNH CHÍNH:
  bản DRAFT đầu của T9-255 (mất theo /tmp lúc reboot #37) đã ghi sai
  "ENOSPC #216 từ open-255 = 47 + mid-255 + close-255" — đó là các điểm
  trên #217/#218, KHÔNG phải #216; bản này đã sửa đúng.**
- `headroom-log.txt` (T9-254): open-254 headroom **0**; mid-254 headroom
  **2** (cap 30.000, ceiling 63.737).
- **ENOSPC #215 FINAL → T2-255:** từ relaunch-253 = 0 + mid-253 = 23
  (điểm thứ 3 không đo được vì cell đóng băng; đã giao từ T9-254).
  **ĐÍNH CHÍNH (theo brief T9-255): T9-254 §6 ghi "T2-254 phán ENOSPC
  #215" — SAI attribution; đúng là T2-255.** Tương tự (m) #215 FINAL →
  T2-255 (không phải T2-254).
- **ENOSPC #214 = UNDETERMINED — FINAL (parent đã phán ở §14.2-254):**
  từ open-253 = 33 (số lúc #214 chết không đo được — driver T9-253 lần 1
  chết theo reboot #34, journal #214 đã mất; đã giao từ T9-253).
- **Đính chính (e)-253 (theo brief T9-254):** điểm đo ENOSPC close-252
  20:30Z KHÔNG TỒN TẠI (driver T9-252 chết theo reboot #213→#214 lúc
  19:36:25Z) — T9-253 §6 đã ghi rõ; T9-255 xác nhận lại: close-252 không
  có điểm đo, T2-253 phán ENOSPC #213 = UNDETERMINED — FINAL từ 2 điểm
  (open-252 = 4 + mid-252 = 81).
- **ENOSPC đợt 255 (driver T9-255): open-255 02:39:30Z (#217) = 47**
  (enospc-inotify 47, enospc-failed 47; headroom **0**, ceiling 63.737) —
  boot #217 mới ~56 phút tuổi đã có 47 ENOSPC (cao hơn hẳn open-254 = 4
  lúc boot #216 ~6 phút tuổi; vite chạm trần inotify gần như ngay sau
  reboot, cùng mẫu open-251/open-252/open-253/open-254 headroom 0);
  **relaunch-255 03:43:16Z (#218) = 1** (enospc-inotify 1, enospc-failed
  1; headroom **0**, ceiling **64.256** — ceiling khác 63.737 của #217:
  trần inotify khả dụng dao động nhẹ theo boot); **mid-255 04:10:17Z
  (#218) = 16** (enospc-inotify 16, enospc-failed 16; bắn ĐÚNG 1 lần —
  done-flag; headroom **0**, cap 30.000, ceiling 64.256);
  close-255 05:30Z thuộc T9-256 (driver T9-255 vẫn chạy sau khi nộp cờ,
  như mẫu 252/253/254).
- **ENOSPC #217 → T2-256:** từ open-255 = 47 (điểm duy nhất trên #217 —
  driver lần 1 chết theo reboot #37 trước mid-255; T2-255 §3 chốt
  "T2-256 phán FINAL #217"). Đếm độc lập thứ hai: T01-255 §2 đếm trực
  tiếp `journalctl --boot=0` lúc 02:39:44Z = **47** — KHỚP driver.
- **ENOSPC #218 → T2-256:** từ relaunch-255 = 1 + mid-255 = 16 +
  close-255.

## §7. Cell đóng băng — KHÔNG tái diễn trên #216 (3/5 s) và trên #217 (~2/6 s off33); theo dõi tiếp trên #218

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
  Driver (lần 2) KHÔNG bắn close-253 lúc 23:30Z. **TÁI DIỄN** — cell
  đóng băng ~23:25:36Z, 548/551 s trước khi boot chết; ngắn hơn #209
  (901 s) nhưng gấp ~10–18 lần đuôi #213/#214. Balloon lúc đóng băng:
  **ĐÚNG CEIL** ở cả hai sampler — lần đầu tiên cell đóng băng khi
  balloon đang ở trần.
- Trên #216 (đợt 254, ĐẦY ĐỦ): sampler main mẫu cuối **01:43:31Z**,
  live mẫu cuối **01:43:29Z** — btime chết 01:43:34Z; khung off40 →
  mẫu cuối **~43 s / ~45 s** trước khi chết (naive 3/5 s). Driver
  KHÔNG bắn close-254 lúc 02:30Z — NHƯNG driver đã chết theo reboot
  01:43:34Z (trước mốc close 46 phút), KHÔNG phải do đóng băng.
  B2watch spike cuối 01:18:33Z (sau đó tải < 3,0 nên không sinh spike —
  liveness của watcher sau 01:18:33Z không chứng minh được từ chính log
  spike, nhưng sampler + driver chứng minh cell còn sống tới
  ~01:43:29/31Z). **KHÔNG tái diễn** — sampler viết tới sát reboot
  (3/5 s, ngắn nhất từng đo kể từ #213).
- Trên #217 (đợt 255, ĐẦY ĐỦ): sampler main mẫu cuối **03:41:35Z**,
  live mẫu cuối **03:41:31Z** — btime chết 03:41:04Z (btime #218);
  timestamp mẫu cuối SAU btime chết vì đồng hồ tường chạy nhanh ~30 s
  (cùng mẫu #213); khung off33 → mẫu cuối **~2 s / ~6 s** trước khi
  chết (off40: ~9 s / ~13 s; naive: −31/−27 s). Driver lần 1 KHÔNG bắn
  mid-255 — NHƯNG driver đã chết theo reboot #37 (trước mốc mid 04:10Z
  29 phút), KHÔNG phải do đóng băng. B2watch spike cuối trên #217
  ~03:40Z (xem §5 — spike tiếp theo đã là trên #218, 03:43:20Z).
  **KHÔNG tái diễn** — sampler viết tới sát reboot.
- Trên #218 (đợt 255): sampler T9-255 lần 2 chạy từ 03:43:15Z tới freeze
  04:11:49Z KHÔNG khe ngoài khe reboot #37 (n=29, max gap 61 s); boot
  vẫn #218 lúc nộp ~04:16Z — chưa có reboot mới, chưa có dấu hiệu đóng băng.
  Theo dõi tiếp tới close-255 (T9-256).

## §8. Tự báo ghi phi-append — 0 lần trong cửa DECODE 255 (S1/D1/G1), 0 lần trong các cửa W1

- Đợt 254 (T9-254, đã báo): cửa DECODE (S1 23:58:29–00:01:29Z, G1
  ~00:01:29–00:02:13Z, D1 00:02:13–~00:31:14Z): T9-254 0 file phi-append
  trong S1/D1/G1. W1 đợt 254: 3 cửa (attempt 1: 23:53:00–23:56:38Z exit=0,
  class B B2 VI PHẠM load1max 5,43; attempt 2: 00:33:54–00:36:00Z exit=2,
  load1max 1,38; attempt 3: 00:36:02–00:39:44Z exit=0, load1max 2,88 —
  verdict ACQUIRED/hợp lệ chờ T4-254).
- Đợt 255: cửa DECODE QUAN SÁT ĐƯỢC (không dùng ước tính — ước tính
  S1 ~02:48:06Z lệch ~40 s, D1 ~02:51:27Z–03:20:21Z lệch ~10 phút):
  - **S1 (smoke): 02:47:29–02:50:32Z** (nguồn T4-255 poll-t4.log:
    DECODE-WINDOW-MO giữa poll #10 02:46:44Z flag=0 và #11 02:47:29Z
    flag=1; DONG giữa poll #14 02:49:46Z flag=1 và #15 02:50:32Z flag=0;
    dài ~183 s theo poll. Marker-watch T9: DECODE-MEASURING thấy lần đầu
    02:47:28Z, lần cuối 02:50:08Z — KHỚP; log watch 02:40–03:25Z mất theo
    reboot #37 nhưng các mốc chuyển đổi đã trích vào DRAFT trước đó).
  - **G1: 02:50:32–02:51:17Z** (marker vắng 02:50:28–02:50:48Z theo
    watch; marker tạo lại 02:50:54Z theo mtime; poll #16 02:51:17Z
    flag=1 — ~45 s theo poll).
  - **D1 (driver): 02:51:17–03:29:56Z** (DECODE-WINDOW-MO poll #16
    02:51:17Z; DONG giữa poll #66 03:29:10Z flag=1 và #67 03:29:56Z
    flag=0; dài ~2.319 s theo poll — dài hơn D1 đợt 254 ~29 phút).
  - **W1 attempt1-2cea4bb9: 03:56:18–03:59:53Z** (T4 đo yên #120; exit
    0, 20/20, LUOT HOP LE 04:00:18Z, tickCost median 46,0 ms; marker
    W1-ACTIVE thấy 03:56:36–03:59:36Z, CLEAR 03:59:56Z; F-255-T4-1:
    P1 2 + T8 1 + P2 5 file trong cửa, repo-1 0; attempt vẫn hợp lệ).
  **T9-255 0 file phi-append trong S1/D1/G1 và trong các cửa W1:** 0.
  Kiểm `find round255-t9 -newermt S1 ! -newermt D1E` (S1 02:47:29Z–D1
  03:29:56Z): **TRỐNG**; kiểm các cửa W1: **TRỐNG** (chạy lúc 04:09:14Z,
  gate CLEAR). Lưu ý phương pháp: find chỉ bắt file có mtime CUỐI trong cửa —
  các log daemon vẫn append sau cửa nên mtime nằm ngoài cửa; append
  cadence được MIỄN theo lệ đo lường đứng.
- Mọi lần ghi phi-append của T9-255 đều sau kiểm gate CLEAR: copy kit
  (02:38Z), START.txt (02:39:4xZ), script phân tích + .out (02:40–02:41Z,
  ghi vào /tmp — đã mất theo reboot #37, chạy lại 03:45Z vào
  round255-t9/), driver-b + marker-watch (03:43Z, sau khi D1 đóng
  03:29:56Z, gate CLEAR), DRAFT-LIMITS (viết lại 03:4xZ vào round255-t9/
  sau khi D1 đóng, gate CLEAR). Append trong cửa: chỉ append
  cadence của sampler/b2watch/driver/live (MIỄN theo lệ đo lường đứng).
- Lớp đo đạc append theo cadence được miễn trừ theo lệ (p)-204..208
  (parent xác nhận miễn trừ; T9 không tự miễn thêm).
- Lưu ý: b2-spikes.log là live log của sampler — append theo cadence,
  lớp đo đạc đứng MIỄN TRỪ theo lệ (p)-204..208, nhưng T9 tự báo mtime
  (04:09:16Z — spike cuối 04:09:16Z, load1 3,04, boot #218; append cadence,
  MIỄN).
- Bài học reboot #37: **/tmp KHÔNG sống qua reboot** — DRAFT-LIMITS bản
  /tmp + toàn bộ .out phân tích trong /tmp + log marker-watch 02:40–
  03:25Z đều mất; đã viết lại/chạy lại vào round255-t9/ (persistent)
  lúc 03:45–03:49Z, số liệu KHỚP bản gốc từng số. Từ nay mọi output
  phân tích + draft đều ghi thẳng vào round255-t9/, không qua /tmp.

## §9. Nhật ký gate + daemon (T9-255)

- 02:35:51Z: đợt 255 mở (cron 09:35:51 +07 08/12); task tới 02:38:19Z;
  kiểm /proc — sampler/driver/b2watch/live T9-254 ĐÃ CHẾT (không còn pid
  5036–5536); boot hiện tại #217 (379e674f, btime 1796694214 = 01:43:34Z).
- 02:38:xxZ: kiểm 7 marker — CLEAR (không marker). Xác minh neo parent-254
  (agg-254 99.705 B / `f1b8a0d3` — KHỚP).
- 02:38:xxZ: copy kit 254→255 (sampler.sh, b2watch.sh,
  sampler-autotrigger.py, probe-once.py, script phân tích, pin script).
- 02:39:22Z: adapt driver script → t9-255-driver.sh (open/mid/close-255,
  mid 04:10Z, close 05:30Z, marker round255-t4).
- 02:39:30–31Z: khởi động 4 daemon MỚI trên #217 bằng setsid nohup +
  đường dẫn tuyệt đối (sampler 294720, b2watch 294721, live 294722,
  driver 294723) — cả 4 sống ngay lần đầu; driver bắn open-255 (enospc=47,
  headroom=0).
- 02:39:4xZ: kiểm gate đủ 7 marker — CLEAR; viết START.txt.
- 02:40:08Z: khởi động marker-watch (poll 20 s → /tmp, /tmp/t9-255-marker-watch.log).
- 02:40–02:41Z: chạy phân tích 254-đầy-đủ (pin216 + analyze main/live/b2)
  — output vào /tmp, TRƯỚC S1 02:47:29Z.
- 02:47:29–02:50:32Z: S1 (marker PRESENT 02:47:28–02:50:08Z; T4 poll
  MO/DONG khớp); G1 02:50:32–02:51:17Z (marker vắng); D1 02:51:17–
  03:29:56Z (marker PRESENT liên tục; T4 poll DONG #66→#67).
- 03:25:02Z: hẹn giờ nền 1 xong — D1 vẫn chạy; sampler 46 mẫu/sampler.
- 03:41:04Z: **reboot #37** (btime #218 = 2cea4bb9); #217 chết
  ~03:41:35Z wall. Hẹn giờ nền 2 bị giết theo reboot (SIGTERM ~03:42Z).
  Daemon T9-255 lần 1 + marker-watch (/tmp) CHẾT; /tmp bị xóa.
- 03:42:09–03:43:10Z: xác minh reboot #37 (uptime 1 phút, boot_id mới
  2cea4bb9, journal chỉ còn #218); D1 đã đóng 03:29:56Z (trước reboot);
  gate CLEAR (7 marker vắng); adapt driver-b (relaunch-255).
- 03:43:15–16Z: tái khởi động 4 daemon MỚI + marker-watch trên #218
  (sampler 3335, b2watch 3336, live 3337, driver-b 3338, marker-watch
  3339 — log marker-watch chuyển sang round255-t9/marker-watch.log);
  driver bắn relaunch-255 (enospc=1, headroom=0, ceiling 64.256).
- 03:45Z: chạy lại toàn bộ phân tích 254-đầy-đủ + pin217 vào round255-t9/
  (KHỚP bản /tmp đã mất từng số); viết lại DRAFT-LIMITS vào round255-t9/.
- 03:56:18–03:59:53Z: W1-1 attempt1-2cea4bb9 (marker W1-ACTIVE 03:56:36–
  03:59:36Z; T4 LUOT HOP LE 04:00:18Z); T9 KHÔNG ghi file nào trong cửa
  (find TRỐNG — xem §8).
- 04:10:17Z: driver bắn mid-255 = 16 (headroom 0, ceiling 64.256).
- 04:11:40Z: kiểm gate đủ 7 marker — CLEAR; kiểm /proc — 5 process pid
  3335/3336/3337/3338/3339 ĐỀU SỐNG; boot #218 (2cea4bb9).
- 04:11:49Z: đóng băng 3 log (ram-sampler / b2-spikes / live) thành
  *-FROZEN.log + FREEZE.txt; chạy phân tích 255-frozen (92 mẫu/sampler,
  406 spike).
- ~04:16Z: kiểm gate đủ 7 marker — CLEAR; kiểm /proc lần cuối — 5 process
  pid 3335/3336/3337/3338/3339 ĐỀU SỐNG; boot #218 (2cea4bb9); viết LIMITS
  cuối + .done + paths.

## §10. File + đối chiếu

- `hidden_files/round255-t9/START.txt` — pid + START 4 daemon mới trên
  #217 + tái khởi động trên #218 + ghi chú bàn giao (T9-254 daemon chết
  theo reboot #36; T9-255 lần 1 chết theo reboot #37) + không đóng băng
  #216/#217 + đính chính #216 sống 7.730 s (theo T5-255 §2e).
- `hidden_files/round255-t9/t9-255-pin216.py` → `t9-255-pin216.out`
  (pin #216, log T9-254 đầy đủ trên #216).
- `hidden_files/round255-t9/t9-255-pin217.py` → `t9-255-pin217.out`
  (pin #217, log T9-255 đầy đủ trên #217).
- `hidden_files/round255-t9/t9-255-analyze-254full.out` (main 254 đầy đủ,
  124 mẫu) + `t9-255-live-analyze-254full.out` (live 254 đầy đủ, 124 mẫu)
  + `t9-255-b2-254full.out` (B2 #64 đầy đủ, 309 spike) — chạy từ script
  T9-254 (`t9-254-analyze.py`, `t9-254-live-analyze.py`,
  `t9-254-b2-analyze.py` + `t9-254-windows.py`, cửa S1/D1 đợt 254 theo
  T2-254 §8; W1a/W1b/W1c đợt 254 theo T4-254 poll-t4.log + marker-watch
  + mtime marker/done T4).
- `hidden_files/round255-t9/t9-255-analyze-255frozen.out` (main 255
  frozen, 92 mẫu) + `t9-255-live-analyze-255frozen.out` (live 255
  frozen, 92 mẫu) + `t9-255-b2-255frozen.out` (B2 #65 frozen, 406
  spike) — chạy từ script T9-255 (`t9-255-analyze.py`,
  `t9-255-live-analyze.py`, `t9-255-b2-analyze.py` +
  `t9-255-windows.py`, cửa S1/D1/W1 đợt 255 theo T4-255 poll-t4.log +
  marker-watch + mtime marker/done T4).
- `hidden_files/round255-t9/t9-255-windows.py` — cửa S1/D1/G1/W1 đợt 255
  (S1 02:47:29–02:50:32Z, G1 02:50:32–02:51:17Z, D1 02:51:17–03:29:56Z;
  W1 03:56:18–03:59:53Z).
- `hidden_files/round255-t9/marker-watch.log` — log marker-watch lần 2
  (từ 03:43:15Z; log lần 1 trong /tmp đã mất theo reboot #37).
- `hidden_files/round255-t9/t9-255-driver-b.sh` — driver relaunch trên
  #218 (relaunch-255 thay open-255; mid 04:10Z, close 05:30Z).
- Đếm lại độc lập bằng python (phương pháp thứ hai,
  `t9-255-xcheck-254full.txt`): pin #216 (n=124/124, CEIL 0/0,
  maxbal 5.609.548/5.551.736, minavail 163.772/156.960, runs []/[]) +
  B2 #64 (309; #216 309; apt-get 18 dòng snapshot — xem §5: tổng dòng apt
  23 theo T5) + live #72 (max 3.314.672 = 52,69% GUARD, consec≥GUARD tối
  đa 0) + RAM-min 254 (163.772/156.960) + RAM<512k sau freeze (+3/+3) +
  B2 #64 sau freeze (+13: MainThread +6, WebKitWebProces +6, npm +1) +
  birefnet 254 (0 dòng consec=1/2, không trigger log) — KHỚP TỪNG SỐ
  (xem §2/§3/§4/§5). Xcheck 255-frozen
  (`t9-255-xcheck-255frozen.txt`): main #217 n=63 CEIL 0 maxbal
  5.599.356 minavail 522.716; main #218 n=29 CEIL 0 maxbal 4.502.716
  minavail 1.153.356; live #217 n=63 CEIL 0 maxbal 5.599.356 minavail
  490.572; live #218 n=29 CEIL 0 maxbal 4.502.716 minavail 1.165.820;
  B2 #65 406 spike; live #73 ≥GUARD 0; birefnet 0 dòng consec=1/2, không
  trigger log — KHỚP TỪNG SỐ.
- **T5-255 ĐÃ NỘP** (`docs/PHASE9_ROUND255_T5_LIMITS.md` + `.done`) và
  **đối chiếu KHỚP TỪNG SỐ**: pin #216 KHÔNG GHIM (T5 chạy cả script
  pin216 của T9-255 — mọi số chính khớp); E-247 không lần ghìm mới,
  tổng GIỮ 11; RAM-min 254 = 163.772/156.960 (T5 xác minh kỷ lục live là
  SỐ ĐO THẬT, đề xuất CÔNG NHẬN); B2 #64 = 309; live #72 KHÔNG ĐẠT,
  tổng live 7.575; cell đóng băng KHÔNG tái diễn trên #216. T5-255 §2e
  đính chính #216 sống 7.730 s (T9-255 đã sửa theo). Parent/T10 xác nhận
  đối chiếu ở §14.2-255. T5-255 snapshot 255-mở lúc 03:32:21Z (live 54
  mẫu, min 490.572 @03:01:30Z; B2 #65 mở 275 spike; live #73 mở 54 mẫu,
  max 2.832.920 = 45,03% GUARD) — T9-255 freeze ĐÃ cập nhật (xem §2/§5).
- **T2-255 ĐÃ NỘP** (`docs/PHASE9_ROUND255_T2_LIMITS.md` + `.done`):
  ENOSPC #215 = UNDETERMINED — FINAL (từ relaunch-253 = 0 + mid-253 =
  23; close-253 KHÔNG ĐO ĐƯỢC); ENOSPC #216 = UNDETERMINED — FINAL
  (từ open-254 = 4 + mid-254 = 53; close-254 KHÔNG ĐO ĐƯỢC); ENOSPC
  #217 → T2-256 (từ open-255 = 47); (m) #217 = 1 — FINAL; (m) #218 =
  1 — THÔ; DECODE 255 S1/D1/G1 (nguồn cửa cho §8).

## §11. Bàn giao T9-256 / T10-255

- close-255 05:30Z thuộc T9-256 (driver T9-255 vẫn chạy sau khi nộp cờ;
  done-flag đã đặt — bắn đúng 1 lần như mid-252/mid-253/mid-254).
- Pin #216 chờ parent quyết FINAL ở §14.2-255 (T9 + T5 đều đề xuất KHÔNG
  GHIM — xem §3.1; caveat balloon đang leo cặp cuối nhưng gap 892.088 kB).
- Pin #217 chờ parent quyết FINAL ở §14.2-255 (T9 đề xuất KHÔNG GHIM —
  xem §3.2; balloon xì về 37% lúc chết; T5-256 đối chiếu).
- E-247: T9 đề xuất KHÔNG lần ghìm mới trên #216 và #217 theo chuẩn ≥10
  (tổng GIỮ 11) — parent-254 đã quyết KHÔNG tính cửa sổ 22:50–23:10Z
  (#215) là ghìm #12; E-247 VẪN MỞ.
- ENOSPC #215 = UNDETERMINED — FINAL + ENOSPC #216 = UNDETERMINED —
  FINAL (T2-255 đã phán; từ relaunch-253 = 0 + mid-253 = 23; open-254 =
  4 + mid-254 = 53). ENOSPC #217 → T2-256 (từ open-255 = 47). ENOSPC
  #218 → T2-256 (từ relaunch-255 = 1 + mid-255 = 16 + close-255).
  (m) #216 = 0 (parent đã phán ở §14.2-254); (m) #217 = 1 — FINAL
  (T2-255 đã phán); (m) #218 = 1 — THÔ → T2-256. **Attribution đã
  đính chính: ENOSPC #215 → T2-255, KHÔNG phải T2-254; ENOSPC #216
  từ open-254/mid-254, KHÔNG phải open-255/mid-255.**
- B2 #65 + live #73 + RAM-min 255 (đầy đủ) → T9-256/T5-256.
- W1 chuỗi → parent/T10 (T4-255 ĐÃ NỘP: W1-1 LUOT HOP LE; P3' 74→75 đề
  xuất; labellag (b) chuỗi 7→8; lag5 (b) chuỗi 7→0 ĐỨT; POSTBOOT #217 =
  FAIL đề xuất, #218 = PASS đề xuất; (A) ĐẠT đề xuất — parent/T10 xác
  nhận chuỗi W1).
- Cell đóng băng KHÔNG tái diễn trên #216 (3/5 s) và #217 (~2/6 s off33)
  — T9-256 theo dõi tiếp trên #218 (sampler viết tới bao lâu trước khi
  boot chết).
- E-247 VẪN MỞ (tổng 11); #216: 0 CEIL; #217: 0 CEIL; #215: 16 CEIL/sampler
  (runs 5/6/4/1) — parent-254 quyết pin #215 = KĐDK, KHÔNG ghìm #12.
- Nợ đứng: mẫu 169.860 kB đợt 210 (live, #144) — parent quyết
  record-or-not; file oversize 6,4 MB đợt 204–254 chờ push (không thuộc
  T9). Chờ push sau 254: 635 batch / 2.902 entry / 2.726 đường dẫn /
  2.682 file mới (neo parent-254).
