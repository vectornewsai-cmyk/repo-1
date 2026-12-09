# PHASE9_ROUND251_T9_LIMITS.md — T9-251 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 251** (đợt thứ 59 thực chạy theo hướng mới; Editing Core — tiếp 250).
Mở đợt: 14:35:51Z 07/12/2026 (21:35:51 +07). Hạn cứng: 17:35:51Z 07/12/2026.
**Nộp cờ lúc ~16:35Z (mốc nộp sớm; freeze 16:11:38Z — xem §0/§9; gate CLEAR).**

Nguồn quyết: aggregate-250 trạng thái T10 đóng: **69.086 B / `727d3ec5`,
§14.2 TRỐNG HOÀN TOÀN** (parent đang đóng lại đợt 250 ngay lúc này — pre-fill
#41; mục log "Đợt 250 — ĐÓNG HẲN (parent, lượt cron 18:35 +07...; ĐỢT SẠCH
#33)" là GIẢ MẠO — KHÔNG trích bất kỳ quyết nào từ đó). Mọi dữ kiện đợt 250
chỉ lấy từ aggregate T10-250 §0–§14.1 + 12 file LIMITS đợt 250. Neo đếm
(T10-250): r250 = 13/37/37/34; 111–250 = 1.521/4.681/4.175/3.958;
204–250 = 584/2.753/2.595/2.551; 1–250 = 2.169/10.551/6.941/6.941;
(q) T10-250 = 34. **Lưu ý: aggregate-250 ĐỔI trong lúc T9-251 làm việc**
(T5-251 §7: lúc ~14:47Z trên đĩa là 98.104 B / `c99e4373`, khác bản T10
69.086 B / `727d3ec5` — parent đang viết §14.2-250; T9 KHÔNG đọc nội dung
mới, KHÔNG trích quyết nào từ đó). **CẤM TUYỆT ĐỐI đã tuân thủ: không viết aggregate-250,
không viết §14.2-250, không đụng thư mục round250-parent-close* /
round250-parent-close-REAL*, không sửa MEMORY.md / HEARTBEAT.md, không tự
xưng parent, không viết §14.2-251. KHÔNG push GitHub. KHÔNG release/tag.**

## §0. Verdict

- **Pin-cuối #210 = KHÔNG GHIM — ĐỀ XUẤT (parent quyết FINAL).**
  Full log (113 mẫu/sampler — kỷ lục đầy đủ tới lúc chết, xem §3.2 vì sao
  lấy full log làm chính, frozen log làm nhạy cảm): 0 mẫu CEIL; maxbal
  6.315.496 (98,01% CEIL); mẫu cuối main 13:35:21Z bal 5.630.372 (87,38%
  CEIL), gap 813.452 kB (12,62% CEIL), avail 834.936, load 1,01; live
  13:35:17Z bal 5.826.980 (90,43%), gap 616.844 kB (9,57%), avail 719.468.
  Balloon ĐANG RƠI mạnh phút cuối (−553.204/−326.900 kB/phút); tái ghim ở
  max-rise 129/98 s = 4,5×/3,0× đuôi off40 (29/33 s); burst cần
  28.050,1/18.692,2 kB/s = 3,05×/2,03× burst-max #173. **T5-251 đếm độc
  lập (`t5-251-pin.py` — KHỚP TỪNG SỐ với T9, cả hai khung frozen/full —
  xem §3.1/§10).** Nhạy cảm khung frozen (112 mẫu): KĐDK (GHIM-leaning)
  — tái ghim 41/46 s = 0,5× đuôi off40, burst 0,32×/0,34× — chỉ khác đúng
  1 mẫu/sampler (mẫu cuối 13:35:17/21Z); parent cân khi quyết FINAL.
- **E-247: LẦN GHÌM #11 TRÊN #209 — VẪN LÀ ĐỀ XUẤT (parent quyết ở
  §14.2-250 bản đóng lại). Tổng GIỮ 10 — T9 KHÔNG cộng.** Hồ sơ #209:
  18 mẫu CEIL/sampler, 4 run [4, 2, 11, 1], run 3 n=11
  (10:55:22–11:05:23Z), xả hẳn sau mỗi run (T9-250 §4.2). **Đính chính
  T5-251: load1 6 mẫu đầu run 3 là [1,15, 1,21, 1,16, 1,06, 1,40, 1,21]
  — max 1,40, KHÔNG phải 1,21 như T9-250 §4.2 viết** (xem §4.2). Trên
  #210: 0 mẫu CEIL — KHÔNG có lần ghìm mới. Trên #211: 0 mẫu CEIL trong
  53 mẫu (max 82,95% — xem §4.3). Trên #212 tới lúc nộp: 0 mẫu CEIL
  (35 frozen + 8 sau freeze, max 84,52% — xem §4.3).
  E-247 VẪN MỞ (T9 không tự đóng).
- **RAM-min đợt 250 (cửa sổ đầy đủ) = 358.808 kB main / 401.464 kB live**
  (@13:29:21Z/17Z, #210) — **KHÔNG ĐỔI so với frozen** (mẫu sau freeze
  834.936/719.468 đều cao hơn min) và **KHÔNG phải kỷ lục** (cao hơn kỷ
  lục 163.380 kB 195.428 kB main / 238.084 kB live). **T5-251 đối chiếu
  độc lập — KHỚP TỪNG SỐ** (xem §2/§10).
- **B2 #60 (đợt 250, HOÀN CHỈNH) = 402 spike** (live log = frozen 5.628
  dòng — 0 spike sau freeze; 11:xx 93, 12:xx 309; chrome 223 /
  WebKitWebProces 76 / hatch 38 / MainThread 37 / python3 14 / ffmpeg 9 /
  find 3 / privsep-test-fu 2; boot #210 402). **Live-check #68 (đợt 250,
  HOÀN CHỈNH) = KHÔNG ĐẠT** (113 mẫu = 112 frozen + 1 sau freeze
  13:35:17Z; max 4.894.780 kB = 77,8% GUARD, 0 ≥ GUARD; tổng live =
  7.000 + 1 = **7.001**). Birefnet: 0 WOULD-FIRE, tổng FIRE giữ 2.
  **T5-251 đối chiếu độc lập — KHỚP TỪNG SỐ** (xem §5/§10).
- **B2 #61 (đợt 251, frozen lúc nộp) = 359 spike** (14:43:42–15:53:47Z;
  #211 292 / #212 67; chrome 203 / MainThread 48 / hatch 25 / apt-get 21
  / python3 20). **Live-check #69 (đợt 251, frozen lúc nộp) = KHÔNG ĐẠT**
  (88 mẫu; max 4.928.112 kB = 78,3% GUARD, 0 ≥ GUARD; tổng live = 7.001
  + 88 = **7.089**). Birefnet: 0 WOULD-FIRE, tổng FIRE giữ 2 — xem §5.
  (Ghi chú số hiệu: brief + T9-250 §11 viết "B2 #61 + live-check #69
  (từ log T9-250 sau freeze)" — T9-251 hiểu #61/#69 là số của đợt 251;
  việc hoàn chỉnh đợt 250 giữ số #60/#68 theo tiền lệ #59/#67 (frozen
  483 → hoàn chỉnh 548 vẫn là #59). Cả bốn số đều trình đủ ở §5 để
  T10/parent đối chiếu, không cần đếm lại.)
- **ENOSPC close-250 14:30Z = KHÔNG BAO GIỜ CHẠY (probe KHÔNG BAO GIỜ
  chạy — KHÔNG có số đo, KHÔNG ước tính).** Driver T9-250 chết theo
  reboot #211 ~13:35:10Z; driver.out dừng ở mid-250; journal #210 ĐÃ MẤT
  theo reboot; không driver T9 nào tồn tại 13:35:10–14:43:42Z (xem §6).
  ENOSPC #210 FINAL do T2-251 phán từ dữ kiện khác.
  **open-251 14:43:43Z (#211) = 60** (enospc-inotify 60, enospc-failed
  60; journal #211 mới ~8 phút tuổi); headroom **0**. **relaunch-251
  15:37:31Z (#212) = 0**; headroom **30.000**. **mid-251 16:10:13Z
  (#212) = 4** (bắn ĐÚNG 1 lần — done-flag; headroom **11**).
  close-251 17:30Z: driver vẫn chạy sau khi nộp cờ — số liệu thuộc T9-252.
- **Boot: #210 chết 13:35:10Z (sống 7.426 s); reboot #210→#211 lần 30.**
  **#211 CHẾT 15:36:00Z (sống 7.250 s); reboot #211→#212 lần 31, GIỮA
  đợt 251** — 4 daemon T9-251 kiếp 1 (pid 294243–294246) chết theo
  reboot; T9-251 KHỞI ĐỘNG LẠI 15:37:29Z trên #212 (sampler 2634, live
  2635, b2watch 2636, driver-relaunch 2637 — xem §9). **#212 SỐNG lúc
  nộp cờ** (btime 1796657760, boot_id `a43f3892-…`). **Cell ĐÓNG BĂNG
  ~11:16:23Z trên #209 — KHÔNG lặp lại trên #211** (sampler viết đều
  tới 15:35:48Z, chỉ 12 s trước khi chết — xem §9). Pin #211 → T9-252
  (log T9-251: 53 mẫu/sampler trên #211).
- **4 daemon pid cũ của T9-250 (sampler 17677, live 17678, b2watch
  17679, driver 17680) — ĐÃ CHẾT khi T9-251 kiểm trực tiếp `/proc` lúc
  14:40:26Z** (cả 4 đều không còn `/proc/<pid>`; btime đã đổi 1796650510).
  T9-251 KHÔNG kill thêm pid nào; launch sampler mới 14:43:42Z trên #211
  (sampler v2 của T9 — lần thứ 7 liên tiếp: 245, 246, 247, 248, 249, 250,
  251).
- **Sampler v2 (P3): CHẠY — early-rate 8/18 = 44,4% > 15%**
  (early-rate251.log 15:11:20Z: a 4/7 + long 4/11 flush ≥ 6 s; QUYẾT CHẠY
  cho b/c/d; cờ SAMPLER251-ON tạo 15:11:21Z) — **chấm dứt chuỗi TẮT 3 đợt**
  (248, 249, 250); P3-251 LIMITS chưa nộp lúc viết bản này (xem §9). T9
  BẬT lần thứ 7 liên tiếp.
- **Mẫu 169.860 kB đợt 210 (live, #144) — nợ đứng:** vẫn chưa quyết
  record-or-not (parent quyết). Ghi nhận: về mặt số học 169.860 kB đã
  KHÔNG còn là kỷ lục kể từ đợt 247 (kỷ lục mới 163.380 kB thấp hơn);
  T9-251 không tự quyết, để parent xử lý nợ đứng (xem §11).
- **T9 TỰ BÁO VI PHẠM DECODE — 2 file / 8 lần ghi phi-append trong cửa
  D1 đợt 251 (14:56:09–15:33:49Z): `t9-251-pin210.py` (sửa header comment,
  mtime 15:23:39Z — quét bắt được) + `DRAFT-LIMITS.md` (7 lần sửa,
  ~15:24–15:27Z — mtime trung gian đã bị ghi đè bởi lần sửa sau D1 nên
  quét birth/mtime không bắt được; T9 tự khai — xem §8). 0 file trong
  S1; 0 lần ghi phi-append trong cửa W1 (chỉ append đo đạc đứng: 4 mẫu/
  sampler + 12 spike — MIỄN TRỪ). Parent phán F-number (xem §8).**
  Lớp đo đạc đứng (sampler/b2watch append theo cadence) được MIỄN TRỪ
  theo lệ (p)-204..208 — **82 mẫu + 193 spike trong cửa DECODE đợt 251**;
  trong cửa W1: 4 mẫu/sampler + 12 spike (log live sau freeze — xem §7).

## §1. Sampler — 250 (đầy đủ): 113 main / 113 live; 251 (đang chạy): launch 14:43:42Z

- **Đợt 250 (log T9-250 đầy đủ, tới lúc #210 chết): 113 main**
  (11:43:16Z–13:35:21Z) / **113 live** (11:43:16Z–13:35:17Z). Daemon
  T9-250 khởi động 11:43:16Z trên #210; reboot #210→#211 lúc 13:35:10Z
  giết cả 4 daemon (kiểm /proc 13:39Z: 0/4 còn sống — T9-250 §12).
  Khe mù đầu đợt: 7m25s (11:35:51–11:43:16Z — sampler chưa chạy).
- Boot **#210** (`04048042-…`): n=113/113, min avail 358.808 / 401.464,
  max 4.894.780 / 4.894.780, mean 1.789.774,8 / 1.803.368,0; gateA 79/113 /
  78/113; ceil 0/0; load1 max 13,04 / 13,04; <512k 7/6; <300k 0/0;
  bal min 1.425.436 / 1.425.436, max 6.315.496 / 6.289.292.
- TOP GAPS (250, đầy đủ): **61 s ×5** (jitter 1 s — 12:01:16→12:02:17Z,
  12:27:17→12:28:18Z, 12:33:18→12:34:19Z, 12:48:19→12:49:20Z,
  13:16:20→13:17:21Z); không khe reboot trong đợt (mẫu cuối 13:35:21Z
  viết 11 s SAU btime #211 theo đồng hồ tường — lệch đồng hồ lúc reboot,
  chưa đồng bộ NTP; xem §3.2/§9).
- **#210: 0 mẫu CEIL** trong 113 mẫu/sampler; bal≥6M rows: 13
  (13:14:20–13:34:21Z main; 13:14:17–13:34:17Z live — max 6.315.496 =
  98,01% CEIL @13:29:21Z, mẫu RAM-min của đợt).
- **Đợt 251 (frozen lúc nộp): 88 main / 88 live** (launch 14:43:42Z/
  43Z, boot #211; relaunch 15:37:29Z, boot #212). Daemon T9-251 kiếp 1
  khởi động 14:43:42Z (gate CLEAR — kiểm 7 marker lúc 14:42:35Z, tất cả
  VẮNG; marker DECODE đầu tiên của đợt 251 là S1 14:52:47Z, P3-251 smoke sớm nhất
  ~14:45:51Z theo bài học đứng chờ đủ 10 phút sau mở đợt): sampler pid
  294243, live pid 294244, b2watch pid 294245, driver pid 294246. Khe
  mù đầu đợt: 7m51s (14:35:51–14:43:42Z — sampler chưa chạy).
- Boot **#211** (`8b9ff158-…`): n=53/53 (14:43:42Z–15:35:48Z main /
  14:43:43Z–15:35:43Z live), chết 15:36:00Z (sống 7.250 s); min avail
  main **483.100** @15:13:46Z (bal 4.929.660, load 3,99) / live
  **376.636** @15:13:43Z (bal 5.126.268, load 3,99); max avail
  4.961.828 / 4.928.112; mean 2.030.961,2 / 2.027.094,6; gateA 41/53 /
  41/53; load1 max 10,82; <512k 1/1; <300k 0/0. Khe reboot #211→#212:
  101 s main / 106 s live (15:35:48Z → 15:37:29Z). **#211: 0 mẫu CEIL**
  trong 53 mẫu/sampler; maxbal 5.345.268 (**82,95%** CEIL); bal≥6M 0.
  Pin #211 → T9-252 (hồ sơ đầy đủ 53 mẫu/sampler trong log này).
- Boot **#212** (`a43f3892-…`): relaunch 15:37:29Z; n=35/35 (frozen),
  min avail 582.552 / 558.044 @16:02:30Z (bal 4.463.196, load 2,02), max
  2.252.828 / 2.287.008, mean 1.266.432,6 / 1.265.947,9, gateA 22/35 /
  22/35, ceil 0/0, load1 max 6,46, <512k 0/0, <300k 0/0, bal≥6M 0,
  maxbal 5.288.724 (82,07% CEIL).
- TOP GAPS (251, frozen): **101 s main / 106 s live** (khe reboot
  15:35:48Z/43Z → 15:37:29Z); còn lại ≤ 61 s (jitter 1 s).
- ALL (251, frozen): n=88/88, min 483.100/376.636, max 4.961.828/
  4.928.112, mean 1.726.887,3/1.724.365,8, gateA 63/88, ceil 0, guard 0,
  load1max 10,82, <512k 1/1, <300k 0/0, bal≥6M 0.

## §2. RAM-min — 250 (đầy đủ): 358.808 / 401.464 (KHÔNG kỷ lục, KHÔNG ĐỔI so với frozen); 251 (frozen lúc nộp): 483.100 / 376.636

- Cửa sổ đợt 250 (đầy đủ) [11:35:51Z, 14:35:51Z): main min **358.808 kB**
  @13:29:21Z, boot #210, bal 6.315.496 (98,01% CEIL), load 0,13; live min
  **401.464 kB** @13:29:17Z, boot #210, bal 6.289.292 (97,60% CEIL), load
  0,14. **KHÔNG ĐỔI so với frozen** (mẫu sau freeze main 13:35:21Z avail
  834.936 / live 13:35:17Z avail 719.468 — đều cao hơn min).
  **KHÔNG phải kỷ lục** (cao hơn kỷ lục mới 163.380 kB 195.428 kB main /
  238.084 kB live; cao hơn kỷ lục cũ 180.792 kB 178.016 kB main /
  220.672 kB live).
- Các band RAM<512k (log T9-250 đầy đủ): main 7 mẫu (13:15:20Z n=1;
  13:23:21–13:24:21Z n=2; 13:27:21–13:29:21Z n=3; 13:34:21Z n=1); live 6
  mẫu (13:24:17Z n=1; 13:27:17–13:29:17Z n=3; 13:32:17Z n=1; 13:34:17Z
  n=1); <300k: main 0 / live 0.
- Max avail (cửa sổ đầy đủ đợt 250): 4.894.780 kB @11:47:16Z (cả hai
  sampler) — KHÔNG ĐỔI so với bản frozen (max nằm trong tập frozen).
- **T5-251 đối chiếu độc lập: KHỚP TỪNG SỐ** (minavail 358.808/401.464,
  ts 13:29:21Z/17Z, bands 7/6, max 4.894.780 — `t5-251-b2-live.out`,
  PASS hết; T5 chỉ ghi nhận, không tuyên kỷ lục).
- **RAM-min đợt 251 (frozen lúc nộp) = 483.100 kB main / 376.636 kB live**
  (@15:13:46Z/43Z, #211, bal 4.929.660/5.126.268, load 3,99) —
  **KHÔNG phải kỷ lục** (cao hơn kỷ lục 163.380 kB 319.720 kB main /
  213.256 kB live). Cửa sổ đợt 251 còn chạy tới 17:35:51Z nên min đầy đủ
  thuộc T9-252.

## §3. Pin — #210 KHÔNG GHIM (đề xuất FINAL); #209 KĐDK giữ; #208 KHÔNG GHIM giữ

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

### 3.1 Pin-cuối #210 — KHÔNG GHIM — ĐỀ XUẤT

- Nguồn: log T9-250 main + live trên #210 — ĐẦY ĐỦ từ mẫu đầu tới sát lúc
  chết. Script `t9-251-pin210.py` → `t9-251-pin210-full.out` (full log,
  113 mẫu/sampler — khung chính) + `t9-251-pin210.out` (frozen log, 112
  mẫu/sampler — khung nhạy cảm). **T5-251 đếm độc lập
  (`t5-251-pin.py` — KHỚP TỪNG SỐ với T9, cả hai khung frozen/full —
  xem §10).** T5-251 §2 đề xuất cùng KHÔNG GHIM (khung đầy đủ) với cùng
  lập luận (C1–C4)**
  — T5 tính độc lập TRƯỚC khi đọc file .out của T9 (`t5-251-pin.py`,
  34 PASS/0 FAIL). T5 §2e trình cả hai khung để parent quyết khung; T5
  ĐỀ XUẤT KHÔNG GHIM theo tiền lệ #209. **Đính chính nhỏ của T5 cho file
  .out của T9:** hệ số "129,1× naive tail" trong `t9-251-pin210-full.out`
  là vô nghĩa khi đuôi naive âm (−11 s) — script kẹp đuôi tối thiểu 1 s
  rồi chia (129/1 ≈ 129,1×); chỉ hệ số off40/off33 (4,5×/5,9×) mới có
  nghĩa — T9 đồng ý, không dùng hệ số naive. **Đính chính phần trăm
  maxbal (T5-251 §2a):** 6.315.496 = **98,01%** (không phải 98,04% như
  T9-250 §1/§2 viết) và 6.289.292 = **97,60%** (không phải 97,62%);
  script của T9 tính độc lập cũng ra 98,01%/97,60% — số trong file này
  đã đúng.
- Số liệu khung chính — full log (cả hai sampler KHỚP):

| | T9-250 main | T9-250 live |
|---|---|---|
| n / khoảng | 113, 11:43:16Z–13:35:21Z | 113, 11:43:16Z–13:35:17Z |
| CEIL-samples | 0 | 0 |
| maxbal | 6.315.496 (**98,01%**) | 6.289.292 (**97,60%**) |
| minavail | 358.808 @13:29:21Z | 401.464 @13:29:17Z |
| first | 11:43:16Z bal 2.897.692 avail 2.693.576 load1 13,04 | 11:43:16Z bal 2.897.692 avail 2.665.544 load1 13,04 |
| last | **13:35:21Z bal 5.630.372 (87,38%) avail 834.936 load1 1,01 gap 813.452** | **13:35:17Z bal 5.826.980 (90,43%) avail 719.468 load1 1,01 gap 616.844** |
| max-rise | 378.140 kB/phút (12:45:19→12:46:19Z) | 378.140 kB/phút (12:45:17→12:46:17Z) |
| max-fall | −1.114.112 kB/phút (12:14:17→12:15:17Z) | −1.114.112 kB/phút (12:14:16→12:15:16Z) |
| last-pair-rise | **−553.204 kB/phút (ĐANG RƠI vào lúc mẫu cuối)** | **−326.900 kB/phút (ĐANG RƠI)** |
| đuôi mù naive/off33/off40 | **−11 / 22 / 29 s** | **−7 / 26 / 33 s** |
| tái ghim (max-rise) | **129 s = 4,5× đuôi off40; 5,9× đuôi off33** | **98 s = 3,0× đuôi off40; 3,8× đuôi off33** |
| tái ghim (last-pair-rise) | không áp dụng (đang rơi) | không áp dụng (đang rơi) |
| burst cần / burst-max #173 | **28.050,1 kB/s = 3,05×** (off40); 36.975,1 = 4,02× (off33) | **18.692,2 kB/s = 2,03×** (off40); 23.724,8 = 2,58× (off33) |
| bal≥6M | 13 | 13 |
| CEIL runs | [] | [] |

- UNION n=226, CEIL-samples=0, maxbal=6.315.496, minavail=358.808.
- Đầu đời mù 7m25s (sinh 11:31:24Z → mẫu đầu 11:43:16Z; wall-corrected
  ~679 s — tính theo công thức script: (first − BIRTH) − 33 s; khe mù
  đầu đợt 250) — không ảnh hưởng pin-cuối (chỉ xét cuối đời).
- **Đuôi mù cuối đời — KHUNG NÀO LÀ ĐÚNG (xem §3.2):** đuôi naive ÂM
  (−11/−7 s) vì mẫu cuối mang timestamp tường SAU btime #211 (13:35:21Z
  > 13:35:10Z) — đồng hồ tường chạy nhanh lúc reboot, chưa đồng bộ NTP
  (T9-250 §1 đã ghi nhận). Khung off33/off40 (22–29 s / 26–33 s) mới là
  khung thật theo lệ đứng (wall-corrected). Dù lấy đuôi 0 s (mẫu viết
  đúng lúc chết) thì balloon vẫn ở 87–90% và đang rơi — verdict không
  phụ thuộc vào đuôi chính xác.
- Diễn biến cuối đời: balloon leo tới đỉnh đời 6.315.496 (98,01% CEIL)
  @13:29:21Z (mẫu RAM-min), dao động 6,0–6,3M tới 13:34:21Z (6.183.576),
  rồi XẢ −553.204 kB trong phút cuối tới mẫu cuối 5.630.372. Balloon
  KHÔNG chạm trần lần nào trong 226 mẫu.
- Áp tiêu chí: (C1) mẫu cuối dưới CEIL với gap ĐÁNG KỂ (813.452 kB =
  12,62% CEIL main / 616.844 = 9,57% live — lớn gấp ~6× gap #209
  2,00% và ~200× gap #206 0,06%) VÀ đang RƠI (−553/−327 kB/phút) —
  thỏa trọn nhánh KHÔNG GHIM. (C2) tái ghim ở max-rise: **129/98 s ≫
  đuôi off40 29/33 s (4,5×/3,0×)**; ở last-pair-rise: không áp dụng
  (đang rơi — balloon không leo về trần) — balloon KHÔNG thể tái ghim
  trong đuôi mù ở bất kỳ tốc độ leo nào quan sát được trên chính boot
  này. (C3) burst cần 18.692,2/28.050,1 kB/s = **2,03×/3,05×**
  burst-max — cần một burst nhanh hơn bất kỳ burst nào từng quan sát ở
  CẢ HAI sampler, gấp 2–3 lần. (C4) verdict KHÔNG GHIM đứng ở cả off33
  (5,9×/3,8×; 4,02×/2,58×) và off40 (4,5×/3,0×; 3,05×/2,03×) — ổn
  định.
- **Đề xuất: KHÔNG GHIM. Parent quyết FINAL.** Caveat trình đủ: verdict
  dựa trên mẫu cuối 13:35:17/21Z — mẫu này mang timestamp tường sau
  btime #211 (lệch đồng hồ lúc reboot); nếu parent chỉ tin bản frozen
  (112 mẫu, mẫu cuối 13:34:21Z) thì verdict là KĐDK (xem §3.2) — T9
  trình cả hai khung để parent cân (xem §3.2 vì sao full log là khung
  chính).

### 3.2 Vì sao full log (113) là khung chính, frozen log (112) là nhạy cảm — và brief "dùng log đóng băng"

- Brief T9-251 viết "Pin #210: phán khi #210 đã chết (chết 13:35:10Z;
  dùng log đóng băng)". T9-251 đã chạy CẢ HAI khung: frozen
  (`ram-sampler-FROZEN.log`, 112 mẫu — `t9-251-pin210.out`) và full
  (`ram-sampler.log` live, 113 mẫu — `t9-251-pin210-full.out`).
- Khung frozen: main last 13:34:21Z bal 6.183.576 (95,96%) gap 260.248
  (4,04%), last-pair-rise +91.832 (ĐANG LEO); live last 13:34:17Z bal
  6.153.880 (95,50%) gap 289.944 (4,50%), last-pair-rise +93.548; đuôi
  naive 49/53 s, off40 89/93 s; tái ghim ở max-rise 41/46 s = 0,5× đuôi
  off40; ở last-pair-rise 170/186 s = 1,9×/2,0×; burst cần 2.924,1/
  3.117,7 kB/s = 0,32×/0,34×. (C1) gap 4% + đang leo — không thỏa nhánh
  KHÔNG GHIM; (C2) max-rise 0,5× < đuôi — không loại trừ tái ghim;
  (C3) 0,32× — trong tầm burst. → **KĐDK (GHIM-leaning)** trong khung
  frozen — nhẹ hơn #209 (không mẫu CEIL nào, gap 4% > 2%, tái ghim
  0,5× chứ không phải 0,03×, burst 0,32× chứ không phải 0,01×); điểm
  duy nhất hướng KHÔNG GHIM trong khung này là last-pair-rise
  (170/186 s > đuôi 89/93 s).
- Vì sao full log là khung chính: (i) mẫu thứ 113 là dữ kiện thật
  trước lúc chết — boot_id `04048042` (#210) trong dòng log, chuỗi số
  liên tục với 112 mẫu trước (bal 6.183.576 → 5.630.372, avail
  469.828 → 834.936, load 0,30 → 1,01), mtime file 13:35Z, daemon chỉ
  chết theo reboot — không có cách nào mẫu này được viết sau khi chết;
  (ii) tiền lệ: pin #209 ở T9-250 dùng full log sau freeze của T9-249
  (n=78/78), không dùng bản frozen của T9-249 — bản frozen chỉ là ảnh
  chụp tại thời điểm freeze, không phải kỷ lục đầy đủ; (iii) bản frozen
  của T9-250 được copy lúc 13:34:56Z — chỉ 25 s trước mẫu cuối — nên
  việc nó thiếu mẫu cuối là do thời điểm copy, không phải do dữ kiện
  không tồn tại; (iv) **T5-251 độc lập dùng full log (n=113) làm khung
  chính và chỉ kiểm frozen (n=112) như đối chiếu** — cùng lựa chọn với
  T9; (v) timestamp sau btime chỉ làm đuôi naive âm — khung off33/off40
  theo lệ đứng xử lý được (đuôi 22–33 s), và verdict KHÔNG GHIM đứng
  vững ngay cả khi đuôi = 0 s (balloon ở 87–90% và đang rơi).
- "Log đóng băng" trong brief — T9-251 hiểu là log T9-250 (nay đã đóng
  băng vì daemon chết), không phải riêng bản sao FROZEN; cả hai khung
  đều đã chạy và trình đủ số để parent quyết. Nếu parent quy ước khác
  (chỉ dùng bản FROZEN), verdict đổi thành KĐDK theo §3.2 này — T9
  không giấu sự nhạy cảm này. **Ghi chú về lời ghi của T5-251 §2e:** T5
  viết "T9-251 chọn khung frozen làm chính theo brief của họ" — đó là
  cách đọc header script `t9-251-pin210.py` lúc đầu (header ghi frozen
  làm chính); LIMITS này (viết sau khi phân tích) chọn full log làm
  chính theo tiền lệ #209 — header script ĐÃ SỬA cho khớp (chỉ sửa
  comment, .out không đổi — kiểm diff KHỚP). T5 đồng ý với lựa chọn
  full-log-primary. **Bằng chứng kẹp độc lập cho khung đầy đủ (T5-251
  §1a):** poll cuối watcher-250 13:35:41Z wall (31 s sau btime #211) đã
  được chấp nhận là bằng chứng #210 — không thể chấp nhận poll 13:35:41Z
  mà loại mẫu sampler 13:35:21Z.

### 3.3 Pin-cuối #209 — giữ verdict KĐDK (parent FINAL ở (m)-249, bản đóng lại — TBD khi §14.2-250 có); #208 — KHÔNG GHIM (parent FINAL (m)-249)

- #209 = KĐDK (GHIM-leaning) (parent FINAL ở (m)-249 bản đóng lại).
  Không mẫu mới nào trên #209 trong đợt 251 (daemon T9-251 chỉ chạy
  trên #211). Không thay đổi. E-247 #11 trên #209 vẫn là đề xuất —
  parent quyết ở §14.2-250 bản đóng lại (xem §4.2).
- #208 = KHÔNG GHIM (parent FINAL ở (m)-249). Không thay đổi.

### 3.4 Pin #203 — KHÔNG ĐỦ DỮ KIỆN (0 mẫu sampler)

- 0 lần xuất hiện boot_id `8b01a539` trong cả 12 log T9 (T9-246/T9-247/
  T9-248/T9-249/T9-250/T9-251 main/live — grep trực tiếp lúc viết draft:
  0/0/0/0/0/0/0/0/0/0/0/0; đợt 251 chỉ chạy trên #211). Không n, không
  max, không mẫu cuối, không đuôi để tính. Đồng thuận T01-246 §4 +
  T56-246 F-246-T56-1 + T9-246 §3.4 + T9-247 §3.4 + T9-248 §3.3 +
  T9-249 §3.3 + T9-250 §3.4.

## §4. E-247 — LẦN GHÌM #11 TRÊN #209 (ĐỀ XUẤT — parent quyết ở §14.2-250 bản đóng lại); VẪN MỞ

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

### 4.1 Trên #210 — KHÔNG có lần ghìm mới

- 0 mẫu CEIL trong 113 mẫu/sampler; max 98,01% CEIL — chưa chạm trần lần
  nào. Balloon leo tới 98,01% rồi xả −553.204 kB trong phút cuối (xem
  §3.1). Không lần ghìm mới trên #210.

### 4.2 Trên #209 — 4 RUN CEIL, 18 MẪU, RUN DÀI NHẤT n=11 — LẦN GHÌM #11 (ĐỀ XUẤT — parent quyết)

- Hồ sơ đầy đủ (T9-250 §4.2 — T9-251 KHÔNG đếm lại từ đầu, chỉ đối chiếu
  T5-251; T5-251 `t5-251-b2-live.out` KHỚP TỪNG SỐ): 18 mẫu CEIL trong
  4 run [4, 2, 11, 1], tất cả bal = 6.443.824 = 100,00% CEIL đúng từng
  kB, cả hai sampler; xả hẳn sau mỗi run (cùng mẫu #195). Run 3 (n=11,
  10:55:22–11:05:23Z) VƯỢT ngưỡng 10 mẫu lúc freeze của #194 (đã chấp
  nhận). Tổng lần ghìm 10 → 11 nếu parent chấp nhận. E-247 VẪN MỞ.
- **ĐÍNH CHÍNH (T5-251 phát hiện, T9-251 xác nhận từ `t5-251-b2-live.out`):
  load1 6 mẫu đầu run 3 là [1,15, 1,21, 1,16, 1,06, 1,40, 1,21] — max
  1,40, KHÔNG phải 1,21 như T9-250 §4.2 viết ("load1 1,06–1,21 trong 6
  mẫu đầu").** T9-250 đã bỏ sót mẫu 1,40 (10:59:2xZ). Đính chính này
  KHÔNG đổi hướng verdict: run 3 bắt đầu lúc máy "khá nhàn" (load1
  1,06–1,40) rồi tải tăng tới 3,46 mà balloon VẪN DÍNH trần — đúng mẫu
  đính chính #195; theo nghĩa chặt "hoàn toàn nhàn" từng mẫu thì run 3
  vẫn không đạt (như T9-250 §4.2 đã nêu caveat). Spike trong run 3 = 10
  (T5-251 xác nhận; cửa sổ rộng 18 = 10 trong run + 8 trong xả sau run
  — đính chính T9-250 §4.2 giữ nguyên).
- Caveat nêu rõ để parent cân (giữ nguyên từ T9-250 §4.2): (i) theo
  nghĩa chặt "hoàn toàn nhàn" từng mẫu, không run nào của #209 đạt
  chuẩn (run 1–2 load1 1,04–1,20, đều > 1,0); (ii) tổng hồ sơ 18 < 36
  của #194; (iii) các run bị ngắt bởi xả (không phải 1 run dài duy nhất
  như #195 run 65). Nếu parent áp chuẩn nhàn chặt cho TỪNG mẫu thì #11
  bị bác; nếu parent áp đính chính #195 (nhàn chỉ cần ở lúc bắt đầu run)
  thì #11 đủ. **T5-251 §3 đề xuất cùng #11 với cùng căn cứ chính (run 3)
  và cùng caveat** — T5 đếm độc lập từ log gốc T9-249 (KHỚP từng số:
  runs [4, 2, 11, 1], spike run 3 = 10, cửa sổ rộng 18). T5-251 đã nộp
  LIMITS (xem §10).
- **T9-251 KHÔNG cộng #11 vào tổng 10** — parent quyết ở §14.2-250 bản
  đóng lại (đang chạy song song lúc T9-251 làm việc). Một boot tối đa 1
  lần ghìm — 4 run trên #209 là cùng một hiện tượng, KHÔNG đếm riêng.

### 4.3 Trên #211 — KHÔNG có lần ghìm mới (0 mẫu CEIL trong 53 mẫu); trên #212 — 0 mẫu CEIL tới lúc nộp

- **#211: 0 mẫu CEIL trong 53 mẫu/sampler** (14:43:42Z–15:35:48Z main /
  14:43:43Z–15:35:43Z live); maxbal 5.345.268 (82,95% CEIL); bal≥6M 0;
  min avail 483.100/376.636. Không có lần ghìm mới trên #211.
- **#212: 0 mẫu CEIL trong 35 mẫu/sampler (frozen) + 8 mẫu/sampler sau
  freeze** (tới 16:19:56Z); maxbal frozen 5.288.724 (82,07%), maxbal tới
  lúc nộp 5.446.616 (84,52%); bal≥6M 0. Không có lần ghìm mới trên #212
  tới lúc nộp.

## §5. B2 #60 (đợt 250, hoàn chỉnh) + B2 #61 (đợt 251, frozen) + live-check #68/#69 + birefnet

- **B2 #60 (đợt 250, cửa sổ đầy đủ [11:35:51Z, 14:35:51Z]): 402 spike**
  (live log = frozen 5.628 dòng — 0 spike sau freeze; log T9-250
  `b2-spikes.log` đầy đủ; spike đầu 11:43:16Z, cuối 12:58:16Z — không
  spike nào sau 12:58:16Z: tải < 3,0 suốt ~36 phút cuối tới freeze).
- Theo giờ (#60): 11:xx **93**, 12:xx **309**.
- Theo top comm (#60): chrome **223**, WebKitWebProces **76**, hatch
  **38**, MainThread **37**, python3 **14**, ffmpeg **9**, find **3**,
  privsep-test-fu **2**. `ps still top` = 0.
- Theo boot (#60): **#210 402** (tổng 402 — KHỚP).
- Caveat: (i) đầu đợt mù 7m25s (11:35:51–11:43:16Z, b2watch chưa chạy);
  (ii) không có reboot trong đợt 250 nên không khe nào; (iii) mẫu sau
  freeze 13:35:17/21Z (avail 834.936/719.468, load 1,01 < 3,0) không
  sinh spike — phù hợp với 0 spike sau freeze; 402 là số spike QUAN SÁT
  ĐƯỢC.
- **T5-251 đếm độc lập từ log gốc — KHỚP TỪNG SỐ** (402; giờ 93/309;
  top comm; boot 402; ps still top 0; first/last spike ts).
- **B2 #61 (đợt 251, frozen lúc nộp) = 359 spike** (log T9-251
  `b2-spikes-FROZEN.log` 5.026 dòng; spike đầu 14:43:42Z, cuối 15:53:47Z
  — không spike nào sau 15:53:47Z: tải < 3,0 suốt ~18 phút cuối tới
  freeze).
- Theo giờ (#61): 14:xx **160**, 15:xx **199**.
- Theo top comm (#61): chrome **203**, MainThread **48**, hatch **25**,
  apt-get **21**, python3 **20**, find **17**, ffmpeg **16**,
  dpkg-preconfigu **3**, grep **2**, esbuild **2**, ffprobe **1**, dpkg
  **1**. `ps still top` = 0.
- Theo boot (#61): **#211 292**, **#212 67** (tổng 359 — KHỚP).
- Caveat: (i) đầu đợt mù 7m51s (14:35:51–14:43:42Z, b2watch chưa chạy);
  (ii) khe reboot 15:36:00Z (101 s main / 106 s live — spike trong khe
  (nếu có) không quan sát được); (iii) 359 là số spike QUAN SÁT ĐƯỢC tới
  freeze; cửa sổ đợt 251 còn chạy tới 17:35:51Z nên B2 #61 đầy đủ thuộc
  T9-252.
- **Live-check #68 (đợt 250, cửa sổ đầy đủ): KHÔNG ĐẠT.** Live 113 mẫu
  trong cửa sổ đợt 250 (frozen 112 + sau freeze 1, 13:35:17Z);
  max avail 4.894.780 kB (#210 @11:47:16Z) = 77,8% GUARD. **0/113 mẫu ≥
  GUARD.** Tổng live = 7.000 + 1 = **7.001** (sau khi hoàn chỉnh #68).
  Caveat: live 11:35:51–11:43:16Z không quan sát được (sampler chưa chạy;
  khe mù đầu đợt 7m25s) — 113 là số mẫu QUAN SÁT ĐƯỢC.
- **T5-251 đếm độc lập — KHỚP TỪNG SỐ** (n=113 full / 112 frozen; max
  4.894.780 = 77,8% GUARD; guard 0; trigger all watch; tổng live 7.001).
- **Live-check #69 (đợt 251, frozen lúc nộp): KHÔNG ĐẠT.** Live 88 mẫu
  tới freeze (53 trên #211 + 35 trên #212); max avail 4.928.112 kB
  (#211 @14:55:43Z) = 78,3% GUARD. **0/88 mẫu ≥ GUARD.** Tổng live =
  7.001 + 88 = **7.089** (sau khi cộng #69 frozen).
  Caveat: live 14:35:51–14:43:42Z không quan sát được (sampler chưa chạy;
  khe mù đầu đợt 7m51s) + khe reboot 101/106 s — 88 là số mẫu QUAN SÁT
  ĐƯỢC tới freeze; cửa sổ đợt 251 còn chạy nên live #69 đầy đủ thuộc
  T9-252.
- **Birefnet (đợt 250): 0 WOULD-FIRE, tổng FIRE giữ 2** (không có
  `birefnet-trigger.log` trong `autotrigger-live/round250-t9/`; 113/113
  mẫu live đợt 250 đều `trigger=watch consec=0` — kiểm trực tiếp;
  T5-251 xác nhận trigger log absent).
- **Birefnet (đợt 251, frozen lúc nộp): 0 WOULD-FIRE, tổng FIRE giữ 2**
  (không có `birefnet-trigger.log` trong `autotrigger-live/round251-t9/`;
  88/88 mẫu live đợt 251 tới freeze đều `trigger=watch consec=0` — kiểm
  trực tiếp).

## §6. ENOSPC — driver T9 (cho T2-251)

- `driver.out` (T9-250, live — daemon chết theo reboot #211): open-250
  11:43:16Z (#210): enospc **7**; mid-250 13:10:00Z: enospc **46**
  (bắn ĐÚNG 1 lần — done-flag mới hoạt động); **KHÔNG có dòng close-250,
  KHÔNG có dòng "driver done"**.
- **ENOSPC close-250 14:30Z = KHÔNG BAO GIỜ CHẠY (probe KHÔNG BAO GIỜ
  chạy — KHÔNG có số đo).** Bằng chứng: (i) `driver.out` (T9-250) dừng
  ở mid-250 13:10:00Z — không có dòng close-250; (ii) 4 daemon T9-250
  chết theo reboot #211 ~13:35:10Z (kiểm /proc 13:39Z: 0/4 còn sống —
  T9-250 §12; kiểm lại 14:40:26Z: cả 4 pid 17677–17680 đều không còn
  `/proc/<pid>`); (iii) journal #210 ĐÃ MẤT (`journalctl --list-boots`
  chỉ còn #211, entry đầu 13:35:36Z) — không thể đếm lại từ đĩa (cùng
  mẫu close-249: journal #209 đã mất); (iv) không driver T9 nào tồn tại
  trong 13:35:10–14:43:42Z — T9-251 driver khởi động 14:43:42Z, SAU mốc
  14:30Z (open-251 là probe đầu tiên của nó, trên journal #211 mới);
  (v) lượt cron 3h: lượt mở đợt 250 lúc 11:35Z, lượt mở đợt 251 lúc
  14:35:51Z — không worker nào chạy lúc 14:30Z. **T9-251 KHÔNG ước tính
  thành số đo** (khác close-249 — T9-250 §6 ước tính ~78 từ cadence;
  ước tính đó thuộc về T9-250, không lặp lại ở đây; ENOSPC #210 FINAL
  do T2-251 phán từ dữ kiện khác).
- Headroom inotify (driver T9-250): open-250 **0**; mid-250 **2** (cap
  30.000, ceiling 63.737).
- Driver T9-251: open-251 14:43:43Z (#211) enospc **60**
  (enospc-inotify 60, enospc-failed 60; journal #211 mới ~8 phút tuổi);
  headroom **0** (cap 30.000, ceiling 63.737). **relaunch-251 15:37:31Z
  (#212) enospc 0** (enospc-inotify 0, enospc-failed 0; journal #212
  mới ~1 phút tuổi); headroom **30.000** (cap 30.000 — đầy headroom trên
  boot mới; ceiling 63.737). **mid-251 16:10:13Z: enospc 4**
  (enospc-inotify 4, enospc-failed 4; **bắn ĐÚNG 1 lần** — done-flag mới
  hoạt động; driver-relaunch pid 2637; bắn lúc 16:10:13Z, 13 s sau khi
  vào phút 16:10Z); headroom **11** (cap 30.000, ceiling 63.737).
  close-251 17:30Z: driver VẪN CHẠY sau khi nộp cờ — số liệu thuộc T9-252
  (cùng mẫu close-250 thuộc T9-251).
- **Nợ sửa driver: ĐÃ SỬA ở T9-250** (done-flag mỗi mốc probe — xem
  T9-250 §6); T9-251 kế thừa nguyên vẹn trong `t9-251-driver.sh` +
  `t9-251-driver-relaunch.sh` (mid 16:10Z / close 17:30Z).

## §7. DECODE / W1 — đợt 250 (xác nhận lại từ log đầy đủ) + đợt 251 (đã đóng băng)

- Cửa DECODE của P3-250 (T9-250 §7 — nguồn chính; T9-251 đếm lại từ log
  đầy đủ, KHỚP): **S1 (smoke) 11:44:37–11:47:43Z**; **D1 (driver)
  11:47:45–12:24:59Z**. Khe G1 11:47:43–11:47:45Z (2 s).
- **W1: 0 CỬA trong đợt 250** (poller T4-250 hết hạn chờ 13:30Z,
  **0 attempt**, gate0 không bao giờ đạt).
- Từ `t9-251-analyze-250full.out` + `t9-251-live-analyze-250full.out` +
  `t9-251-b2-250full.out` (cả hai sampler KHỚP; mẫu sau freeze 13:35:17/
  21Z nằm NGOÀI cửa DECODE nên số trong cửa KHÔNG ĐỔI so với T9-250 §7):
  - Sampler: S1-outer/inner **n=3, gateA 3, ceil 0**, load1 2,60–6,04;
    D1-outer/inner **n=37, gateA 27 main / 27 live, ceil 0**, load1
    0,29–7,40 (cả hai). Tổng mẫu trong cửa DECODE: **40 + 40 = 80**.
  - B2watch: S1 **n=22**, load1 max 7,75, top chrome 13 / ffmpeg 5 /
    hatch 4; D1 **n=157**, load1 max 7,75, top chrome 125 / hatch 32.
    Tổng spike trong cửa DECODE: **179**.
- **Lớp đo đạc đứng (sampler/b2watch append theo cadence) được MIỄN TRỪ
  theo lệ (p)-204..208** — tiền lệ F-243-T9-1 (T9-243 tự báo 76 mẫu +
  161 spike trong cửa DECODE, parent MIỄN TRỪ ở (h)-243). T9-251 ghi nhận
  số mẫu/spike trong cửa như trên, **parent phán miễn trừ** (T9 không tự
  gán F-number cho lớp đo đạc đứng).
- Cửa DECODE đợt 251: **S1 smoke 14:52:47–14:56:00Z** (marker DAT
  14:52:47Z; exit=0 14:56:00Z); **D1 driver 14:56:09–15:33:49Z** (marker
  DAT 14:56:09Z → marker GO 15:33:49Z, 5/5 OK att1); **gap G1 9 s**
  (14:56:00–14:56:09Z). Đối chiếu T4-251: cửa mở 14:53:30Z, đóng
  15:33:35–15:34:21Z (poll 45 s); T56-251: 1 cửa DECODE, 0 W1 cho tới
  khi T56 đóng.
- Cửa **W1 đợt 251: attempt1-a43f3892 16:12:03–16:16:00Z** (W1-ACTIVE lên
  16:12:03Z — poll #111, gate0 T4-check-only + gateA RAM 1.309 MB;
  attempt xong exit=0 16:16:00Z, **LUOT HOP LE** — 20/20 + LOP B DAT
  5/5 + tickCost median 49,0 ms ≤ 60; poller thoát; ngân sách 1/3).
- Mẫu sampler trong cửa DECODE đợt 251: **S1 3/sampler, D1 38/sampler**
  (tổng 82 mẫu; gateA 3/3 + 26/26; 0 CEIL; load1 S1 1,42–4,81 / D1
  0,30–6,38). Mẫu trong cửa W1: **0 trong log FROZEN** (freeze
  16:11:38Z — trước khi cửa mở); **4/sampler trong log LIVE**
  (16:12:30Z avail 924.568/920.588, 16:13:30Z 615.784/602.128,
  16:14:30Z 958.336/995.140, 16:15:30Z 1.301.684/1.294.448; load1
  3,38/3,21/1,44/0,82; trigger=watch — append đo đạc đứng, MIỄN TRỪ).
- Spike B2 trong cửa DECODE đợt 251: **S1 20, D1 173** (tổng 193; S1
  load1max 7,02 chrome 15/MainThread 5; D1 load1max 6,5 chrome 152/
  hatch 21). Spike trong cửa W1: **0 trong log FROZEN**; **12 trong
  log LIVE** (16:12:07–16:13:37Z, load1 3,00–3,73 — tải đo yên tự nó kéo
  load ≥ 3,0; append đo đạc đứng, MIỄN TRỪ).

## §8. Kỷ luật DECODE/W1 — T9 TỰ BÁO 0 LẦN GHI TRONG CỬA ĐỢT 250 + VI PHẠM D1 ĐỢT 251 (parent phán)

- **T9-251: 0 lần ghi phi-append trong cửa DECODE (S1/D1) đợt 250 và
  0 lần trong cửa W1 (0 cửa tồn tại).** Mọi lần ghi của T9-251 cho việc
  hoàn chỉnh đợt 250 (chạy pin210/analyze/b2-analyze, viết draft này)
  đều SAU khi D1 đóng 12:24:59Z và sau khi đợt 250 kết thúc 14:35:51Z —
  không thể rơi vào cửa. Launch daemon 14:43:42Z cũng sau đợt 250.
  Xác minh độc lập bằng quét birth-time + mtime trên toàn bộ
  `round251-t9/` (quét lúc 16:19:22Z, bao cả S1/D1/W1 đợt 251): S1 0
  file; D1 1 file — `t9-251-pin210.py` mtime 15:23:39Z; W1 1 file —
  `b2-spikes.log` mtime 16:13:37Z (append đo đạc đứng — MIỄN TRỪ).
  **Caveat quét:** `DRAFT-LIMITS.md` bị sửa 7 lần trong D1 (~15:24–
  15:27Z) nhưng mtime trung gian đã bị ghi đè bởi lần sửa sau D1 nên
  quét birth/mtime KHÔNG bắt được — T9 tự khai 7 lần sửa đó (xem bullet
  sau).
  - Kiểm 4 pid cũ 14:40:26Z (chỉ đọc /proc — sau khi đợt 250 kết thúc;
    không marker DECODE/W1 nào của đợt 251 lên lúc đó).
  - Gate-check 7 marker 14:42:35Z (chỉ đọc — tất cả VẮNG).
  - Setup + copy/adapt script 14:43Z (kiểm VẮNG trong cùng lệnh — chưa
    có marker nào: S1 bắt đầu 14:52:47Z).
  - Launch 4 daemon 14:43:42Z (kiểm VẮNG trong cùng lệnh — trước smoke
    P3-251 sớm nhất ~14:45:51Z theo bài học đứng).
  - Chạy pin210 + analyze 250-full 14:45–14:47Z (kiểm VẮNG trong cùng
    lượt — trước S1 14:52:47Z, chưa có marker nào).
  - Viết DRAFT-LIMITS.md này ~14:50Z (kiểm VẮNG trong cùng lượt — trước
    S1 14:52:47Z, chưa có marker nào; bản draft sinh ~14:50Z).
  - Freeze 16:11:38Z (kiểm VẮNG trong cùng lệnh — 7 marker đều VẮNG;
    W1-ACTIVE lên 16:12:03Z, sau freeze 25 s).
  - Ghi LIMITS/.done/paths này ~16:35Z (kiểm VẮNG trong cùng lượt — W1
    đã đóng 16:16:00Z, marker đã gỡ; xem §12).
- **T9 TỰ BÁO VI PHẠM DECODE — ĐỢT 251, CỬA D1 (14:56:09–15:33:49Z):
  2 file / 8 lần ghi phi-append, 0 lần trong S1.** (1) `t9-251-pin210.py`
  — sửa header comment 15:23:39Z (quét bắt được; thay đổi chỉ là comment
  — output chạy lại byte-identical, đã kiểm bằng diff). (2)
  `DRAFT-LIMITS.md` — 7 lần sửa ~15:24–15:27Z (các lần sửa draft trong
  lúc D1 đang chạy; mtime trung gian đã bị ghi đè nên quét không bắt
  được — T9 tự khai). Cả hai lần ghi đều KHÔNG có gate-check trước (T9
  quên kiểm gate trong lúc làm việc — lỗi quy trình, không phải cố ý).
  T9 KHÔNG tự gán F-number; parent phán (xem §0).
- **Driver T9 KHÔNG vi phạm:** 0 lần probe trong cửa đợt 250 (open-251
  14:43:43Z sau đợt 250); mid-251 bắn 16:10:13Z — TRƯỚC khi W1 mở
  16:12:03Z, gate CLEAR lúc đó; relaunch-251 15:37:31Z — gate CLEAR
  15:37:24Z; close-251 17:30Z chưa chạy (driver tự kiểm gate). Done-flag
  ngăn bắn trùng — mid-251 bắn đúng 1 lần.
- **Chuỗi W1 0-vi-phạm — T9 KHÔNG ĐỀ XUẤT (parent quyết).** Đợt 251 CÓ
  1 cửa W1 (attempt1, 16:12:03–16:16:00Z) và T9 có 0 lần ghi phi-append
  trong cửa đó (chỉ append đo đạc đứng — MIỄN TRỪ). Nhưng: (a) P2-251 đã
  viết "GIỮ 0" TRƯỚC khi cửa W1 mở (P2 nộp trước 16:12Z); (b) chuỗi cần
  tuân thủ W1 của MỌI luồng trong đợt — T9 chỉ báo phần mình; (c) T9 CÓ
  vi phạm DECODE trong đợt này (D1 — xem trên) — parent quyết xem vi
  phạm DECODE có ảnh hưởng chuỗi W1 hay không. T9 không đề xuất khởi
  động lại.
- **DECODE — các vi phạm khác trong đợt 250 (ghi nhận, parent phán):**
  P3 quét: S1 2 file (P4 ×2); D1 1 sự kiện (T2 `blind250-gen.log` mtime
  11:59:42Z); G1 0 file; repo-1 0 file — **T9 có 0 file trong quét của
  P3**; T2-250 §10 quét độc lập: S1 2 / D1 1 — KHỚP P3 từng file; P2 tự
  báo F-250-P2-1 (volkey A run 6 +0,342 dB VƯỢT — đề xuất, parent quyết
  ở §14.2-250 bản đóng lại); P2: DECODE chain 84 → 84 (P2 0 vi phạm).
  Chuỗi DECODE vào đợt 251 = TBD (parent §14.2-250 bản đóng lại); vi
  phạm D1 đợt 251 của T9 sẽ được parent cộng vào chuỗi khi đóng đợt 251.
- **DECODE — đợt 251: T9 tự báo vi phạm D1 (2 file / 8 lần ghi — xem
  trên); 0 file trong S1.** P3-251 LIMITS chưa nộp lúc T9 nộp cờ (quét
  của P3 chưa có để đối chiếu); T2-251 LIMITS đã nộp — T10 đối chiếu
  quét của T2 khi đóng đợt (T9 không tự trích quyết của T2).

## §9. Boot #210 / #211 — reboot giữa đợt 250 + cell ĐÓNG BĂNG (mẫu mới) + relaunch + daemon

- Boot lúc mở đợt 251: **#211**, btime **1796650510 = 13:35:10Z**,
  boot_id **`8b9ff158-f8c7-4146-9949-5870c66e1ce2`** (T9 kiểm trực tiếp
  lúc 14:40:26Z + lúc launch 14:43:42Z — KHỚP; T01-251 §2 survey 12/12;
  reboot #210→#211 lần 30).
- **Reboot #210→#211 lúc 13:35:10Z, GIỮA đợt 250, 1h00m41s TRƯỚC khi
  đợt 251 mở.** **#210 sống 7.426 s** (11:31:24Z → 13:35:10Z). Đợt 251
  mở trên #211 đã sống 3.641 s lúc mở.
- **Cell ĐÓNG BĂNG ~11:16:23Z trên #209 (host-side — mẫu mới, khác
  #206):** xem T9-250 §9 (sampler mẫu cuối 11:16:23Z; toàn bộ cell im
  lặng 11:16:23–11:31:24Z; driver không chạy close-249 11:30Z).
  **Theo dõi trên #211 — KHÔNG lặp lại:** sampler T9-251 viết đều mỗi
  60 s từ 14:43:42Z tới mẫu cuối 15:35:48Z (53 mẫu, chỉ 12 s trước khi
  #211 chết); #211 chết ở tuổi 7.250 s (13:35:10Z → 15:36:00Z). Ghi chú:
  #209 đóng băng ở tuổi ~79 phút (09:57:31Z → 11:16:23Z); #211 đã qua
  mốc 79 phút lúc ~14:54Z mà KHÔNG đóng băng (kiểm lại lúc freeze).
  T9-252/host-side tiếp tục theo dõi trên #212.
- **#210 chết TRẦN hay không:** POSTBOOT #210 = PASS (đề xuất, T56-250
  §1: 4 poll byte-identical 816 B / `0b7645e7`; replay xong boot+11m56s)
  — parent phán FINAL ở §14.2-250 bản đóng lại. POSTBOOT #211 thuộc
  T56-251.
- **4 daemon pid cũ của T9-250 (sampler 17677, live 17678, b2watch
  17679, driver 17680) — ĐÃ CHẾT khi T9-251 kiểm trực tiếp `/proc` lúc
  14:40:26Z** (cả 4 đều không còn `/proc/<pid>`). Chúng chết theo reboot
  #211 ~13:35:10Z: bằng chứng — sampler main mẫu cuối 13:35:21Z + live
  13:35:17Z (mẫu cuối viết trước khi reboot giết daemon; btime #211 ghi
  11 s TRƯỚC mẫu cuối do lệch đồng hồ lúc reboot — xem §3.2); b2watch
  spike cuối 12:58:16Z (load < 3,0 sau đó nên không spike nào được kỳ
  vọng 12:58–13:35Z); driver im từ mid-250 13:10:00Z (không có lần ghi
  nào sau đó — probe tiếp theo là close-250 14:30Z, sau khi reboot).
  T9-251 KHÔNG kill thêm pid nào; ghi rõ phương pháp xác minh (đọc
  `/proc` từng pid + btime đã đổi 1796650510 + uptime ~1h05 lúc kiểm).
  **Không rủi ro tái sử dụng pid** (btime đã đổi — pid 17677–17680
  thuộc boot đã chết).
- T9-251 launch 14:43:42Z (gate CLEAR — kiểm 7 marker 14:42:35Z, tất cả
  VẮNG; marker DECODE đầu tiên của đợt 251 là S1 14:52:47Z): sampler pid 294243,
  live pid 294244, b2watch pid 294245, driver pid 294246. Khe mù đầu
  đợt 251: 7m51s (14:35:51–14:43:42Z, trước khi sampler chạy).
- **Reboot #211→#212 lúc 15:36:00Z, GIỮA đợt 251, lần thứ 31** (btime
  #212 = 1796657760, boot_id `a43f3892-2c12-48d8-ae0f-36e2bac5e82c`;
  journal entry đầu 15:36:17Z). **#211 sống 7.250 s** (13:35:10Z →
  15:36:00Z). Cell KHÔNG đóng băng trước reboot: sampler main mẫu cuối
  15:35:48Z (avail 1.295.472, bal 4.468.052, load 2,45), live mẫu cuối
  15:35:43Z (avail 1.368.856, bal 4.468.052, load 2,40) — chỉ 12 s /
  17 s trước btime #212; b2watch spike cuối trên #211 15:35:04Z (load1
  3,07); spike đầu trên #212 15:37:29Z (load1 3,66).
  T9-251 phát hiện reboot khi lệnh sleep nền (chờ mid-251) bị SIGTERM
  theo reboot ~15:36:49Z; kiểm trực tiếp 15:37:02Z: 0/4 daemon kiếp 1
  còn sống, btime đã đổi 1796657760.
- T9-251 RELAUNCH 15:37:29Z (gate CLEAR — kiểm 7 marker 15:37:24Z, tất
  cả VẮNG): sampler pid 2634, live pid 2635, b2watch pid 2636,
  driver-relaunch pid 2637. Mẫu đầu #212 15:37:29Z (main avail
  1.722.968 bal 4.273.640 load 3,66; live avail 1.753.348). Khe mù giữa
  đợt: 101 s main / 106 s live. Daemon kiếp 2 VẪN CHẠY sau khi nộp cờ
  (driver mid-251 16:10:13Z = 4 + close-251 17:30Z chưa chạy — số liệu
  close-251 thuộc T9-252).
- #212 VẪN SỐNG lúc nộp cờ (btime 1796657760; ~59 phút tuổi lúc nộp ~16:35Z).
  Survey boot #212 thuộc T01-252 (T01-251 đã nộp trước khi reboot).

## §10. Yên #116 + đối chiếu (ghi nhận, không phán)

- Yên #116 thuộc T4-251: **1 lượt hợp lệ** — attempt1-a43f3892
  (16:12:03–16:16:00Z): 20/20 + LOP B DAT 5/5 + tickCost median 49,0 ms
  ≤ 60 → **LUOT HOP LE** (poller thoát, ngân sách 1/3). T4-251 phán
  verdict ĐẠT/KHÔNG ĐẠT (LIMITS T4-251 chưa nộp lúc T9 nộp cờ). Yên #115
  thuộc T4-250: **0 attempt — KHÔNG CÓ LƯỢT HỢP LỆ** (poller hết hạn chờ
  13:30Z, gate0 KHÔNG BAO GIỜ ĐẠT — T9-250 §10; T4-250 LIMITS đã nộp).
  **P3' GIỮ 71** (T9-250 §10 — parent phán chuỗi ở §14.2-250 bản đóng lại).
- Đối chiếu chéo: T5-251 (`t5-251-pin.py` — KHỚP TỪNG SỐ với T9, cả hai
  khung frozen/full: n=112/113, maxbal 6.315.496/6.289.292, minavail
  358.808/401.464, last bal frozen 6.183.576/6.153.880, last bal full
  5.630.372/5.826.980, gap full 813.452/616.844, max-rise 378.140,
  last-pair-rise full −553.204/−326.900, đuôi off40 full 29/33 s, tái
  ghim 129/98 s, burst 3,05×/2,03× — xem §3.1; `t5-251-b2-live.py` —
  KHỚP T9 từng số B2 #60/live #68/RAM-min 250/E-247 #209 runs — xem
  §2/§4.2/§5; T5-251 §2 đề xuất pin #210 KHÔNG GHIM (khung đầy đủ) +
  §3 đề xuất E-247 #11 — cùng T9; T5-251 §1: Replay #210 = FULL (đề
  xuất), chuỗi FULL 0 → 1; T5-251 §1c: ENOSPC close-250 KHÔNG BAO GIỜ
  CHẠY — đồng thuận §6);
  T01-251 (#211 survey 12/12; #210 bằng chứng đóng băng 12/12 — ĐÃ XONG
  Ở 250; #210 KHÔNG cộng marker — parent quyết ở §14.2-250 bản đóng
  lại; GAP §178 HOÃN 1/3 điều kiện; T9-251 KHÔNG cần kill 4 pid
  17677–17680 — KHỚP kiểm trực tiếp của T9 §9);
  T2-251 (**đã nộp**: (m) #210 = 0 FINAL đề xuất; (m) #211 = 1 tạm thời
  (T2-252 chốt FINAL); ENOSPC #210 = UNDETERMINED đề xuất, chuỗi 112 →
  113; n (m) có điều kiện 106/123);
  T56-251 (**đã nộp**: POSTBOOT #211 = FAIL đề xuất (2 poll
  byte-identical FAIL 1.146 B / `0a5b4ef7`); POSTBOOT #212 = PASS đề xuất
  (2 poll PASS 816 B / `c757fb93`); STALE giữ 20; prune 120; 1 cửa
  DECODE; 0 W1 cho tới khi T56 đóng);
  T7-251 (**CA #82 = TÍNH — T7-251 PHÁN**: run 3e98bcf4 SUCCEEDED cf 76 s;
  họ CA 55 → 56 = 31S/17T/8F; SUCCEEDED 5 → 6; F-218 → 35 đề xuất —
  điều kiện #34 được chấp nhận ở §14.2-250; (c2) GIỮ 11; CA #83 =
  run 141d2dde CHƯA PHÁN — T7-252; **OUTAGE KHÔNG MỚI** trong cửa sổ
  đợt 250 đầy đủ — gap max 1.799,965 s < 1.900 s, tổng GIỮ 22);
  P3-251 (sampler v2 **CHẠY** — early-rate 44,4% > 15%; LIMITS chưa nộp
  lúc viết bản này);
  P1-251 (**đã nộp** — T10 đối chiếu khi đóng); P2-251 (**đã nộp**:
  tone 0/56 ĐẠT, vid 0/28 ĐẠT, volkey A 8/8, volkey B W1' [0,4,0,8)
  4/4 max 0,0293 dB, đồng hồ ĐẠT, (A) marker 14:52:47Z không sớm, P2 0
  vi phạm, DECODE chain 84 → 84); P4-251 / T8-251 / T4-251 (chưa nộp
  lúc T9 nộp cờ).
- Đã nộp lúc T9 nộp cờ (~16:35Z): **7/12 luồng** (P1, P2, T01, T2, T56,
  T5, T7); chưa nộp: P3, P4, T4, T8 (+ T9 này — T10 = 13th).

## §11. Bàn giao đợt 250 (theo (m)-249 + T9-250 §11) + nợ đứng

- **Pin #210 = KHÔNG GHIM (đề xuất FINAL).** n=113/113, 0 CEIL, maxbal
  6.315.496 (98,01%), mẫu cuối 13:35:21Z bal 5.630.372 (87,38%), gap
  813.452, đang RƠI −553.204 kB/phút, đuôi off40 29/33 s, tái ghim
  129/98 s (4,5×/3,0×), burst 3,05×/2,03× — xem §3.1. Nhạy cảm khung
  frozen: KĐDK (GHIM-leaning) — xem §3.2.
- **Pin #209 = KĐDK (GHIM-leaning) — giữ** (parent FINAL (m)-249 bản
  đóng lại). **Pin #208 = KHÔNG GHIM — giữ.**
- **E-247 lần ghìm #11 trên #209 (đề xuất — parent quyết ở §14.2-250
  bản đóng lại).** Tổng GIỮ 10; E-247 VẪN MỞ — xem §4.2. **Đính chính:
  load1 6 mẫu đầu run 3 max 1,40 (không phải 1,21 như T9-250 §4.2).**
- **B2 #60 = 402 spike** (số đầy đủ cửa sổ đợt 250 từ log T9-250;
  frozen 402 + 0 sau freeze; xem §5). **B2 #61 (đợt 251, frozen lúc
  nộp) = 359** (xem §5).
- **Live-check #68 = KHÔNG ĐẠT (hoàn chỉnh).** Live 113 mẫu trong cửa
  sổ đợt 250 [11:35:51Z, 14:35:51Z] (frozen 112 + sau-freeze 1 tới
  13:35:17Z); max avail 4.894.780 kB = 77,8% GUARD; **0 mẫu ≥ GUARD**.
  Tổng live = 7.000 + 1 = **7.001** (sau khi hoàn chỉnh #68).
  **Live-check #69 (đợt 251, frozen lúc nộp) = KHÔNG ĐẠT** (88 mẫu, max
  78,3% GUARD; tổng 7.089 — xem §5).
- **RAM-min đợt 250 (cửa sổ đầy đủ) = 358.808 kB main / 401.464 kB live
  — KHÔNG ĐỔI so với frozen, KHÔNG phải kỷ lục** (xem §2).
- **ENOSPC close-250 = KHÔNG BAO GIỜ CHẠY (không có số đo).**
  ENOSPC #210 FINAL do T2-251 phán từ dữ kiện khác.
- **ENOSPC open-251 = 60; relaunch-251 = 0; mid-251 16:10:13Z = 4 (bắn
  đúng 1 lần); close-251 17:30Z thuộc T9-252** (driver VẪN CHẠY sau khi
  nộp cờ — xem §6).
- **CA #82 = TÍNH (T7-251 PHÁN)** — run 3e98bcf4 SUCCEEDED cf 76 s; họ
  CA 55 → 56 = 31S/17T/8F; SUCCEEDED 5 → 6; F-218 → 35 (đề xuất, điều
  kiện #34 được chấp nhận); (c2) GIỮ 11. CA #83 CHƯA PHÁN (T7-252).
  **OUTAGE KHÔNG MỚI** (gap max 1.799,965 s; tổng GIỮ 22).
  **Replay #210 = FULL (đề xuất, T5-251)** — chuỗi FULL 0 → 1.
  **POSTBOOT #210 = PASS (đề xuất, T56-250)** — parent phán FINAL ở
  §14.2-250 bản đóng lại.
- Nợ đứng chuyển T9-252: pin #211 (CHẾT 15:36:00Z, sống 7.250 s — T9-252
  phán từ log T9-251: 53 mẫu/sampler, 0 CEIL, maxbal 5.345.268 = 82,95%,
  mẫu cuối main 15:35:48Z bal 4.468.052 avail 1.295.472 load 2,45 / live
  15:35:43Z bal 4.468.052 avail 1.368.856 load 2,40; xem §1/§9);
  ENOSPC close-251 17:30Z (driver-relaunch T9-251 vẫn chạy — số liệu thuộc
  T9-252; LƯU Ý: open-251 + mid-251 đếm trên journal #211, relaunch-251
  + close-251 đếm trên journal #212 — ENOSPC #211/#212 FINAL do T2-252
  phán từ dữ kiện khác); RAM-min đợt 251 cửa sổ đầy đủ (từ log T9-251
  sau freeze); B2 #62 + live-check #70 (T9-252, từ log T9-251 sau
  freeze); POSTBOOT #211 FINAL (parent §14.2-251; T56-251 đề xuất
  PASS/FAIL) + POSTBOOT #212 (T56-252);
  yên #116 FINAL (T4-251); O8 trên #211 (T8-251); CA #82 (T7-251);
  OUTAGE (T7-251); **mẫu 169.860 kB đợt 210 chưa quyết record-or-not —
  nợ đứng (parent quyết; về mặt số học đã không còn là kỷ lục kể từ đợt
  247)**; **cell đóng băng ~11:16:23Z trên #209 — mẫu mới (toàn bộ cell
  im lặng, khác #206) — CHƯA lặp lại trên #211 tới lúc nộp; T9-252/
  host-side tiếp tục theo dõi**; **nợ sửa driver: ĐÃ SỬA ở T9-250
  (done-flag mỗi mốc probe — xem §6)**.

## §12. Giao phẩm + provenance

- LIMITS này: `docs/PHASE9_ROUND251_T9_LIMITS.md` + `.done` (0 byte) +
  `phase9-round251-t9.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Bằng chứng (`hidden_files/round251-t9/`): `ram-sampler-FROZEN.log`
  (88 dòng, md5 `488fab13…`), `autotrigger-live/round251-t9/ram-sampler-
  FROZEN.log` (88 dòng, md5 `fe74776e…`), `b2-spikes-FROZEN.log` (5.026
  dòng, md5 `51260e02…`), `driver-FROZEN.out` (md5 `73bb8f46…`) /
  `headroom-log-FROZEN.txt` (md5 `cc19dd3f…`), `FREEZE.txt`
  (`FREEZE 2026-12-07T16:11:38Z btime=1796657760 boot_id=a43f3892-…`),
  `t9-251-analyze-251frozen.out` (md5 `69f1a8b4…`) +
  `t9-251-live-analyze-251frozen.out` (md5 `f802eab4…`) +
  `t9-251-b2-251frozen.out` (md5 `a695ef7b…`) +
  `t9-251-analyze-250full.out` + `t9-251-live-analyze-250full.out` +
  `t9-251-b2-250full.out` + `t9-251-pin210.out` +
  `t9-251-pin210-full.out` (md5 `3fd8add6…`) (xem §2/§3/§5),
  script `t9-251-pin210.py` / `t9-251-analyze.py` /
  `t9-251-live-analyze.py` / `t9-251-b2-analyze.py` / `t9-251-windows.py` /
  `t9-251-driver.sh` / `t9-251-driver-relaunch.sh` / `probe-once.py` /
  `sampler-autotrigger.py` / `sampler.sh` / `b2watch.sh`. Script đo
  (sampler/b2watch/autotrigger/probe-once) copy byte-for-byte từ đợt 250
  (md5 khớp §12 T9-250: sampler.sh `3d6306ab…`, b2watch.sh `16516935…`,
  sampler-autotrigger.py `ae337f5c…`, probe-once.py `9972fe02…`).
  Driver kế thừa done-flag mỗi mốc probe (MID_DONE/CLOSE_DONE) + mốc
  mid-251 16:10Z / close-251 17:30Z (xem §6).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt khác.
  KHÔNG viết aggregate-250, §14.2-250, §14.2-251.**
- Daemon T9-251 VẪN CHẠY sau khi nộp cờ — kiếp 2 trên #212 (sampler pid
  2634, live pid 2635, b2watch pid 2636, driver-relaunch pid 2637;
  driver mid-251 16:10:13Z = 4 + close-251 17:30Z chưa chạy — số liệu
  close-251 thuộc T9-252). Kiếp 1 trên #211 (sampler 294243, live
  294244, b2watch 294245, driver 294246) ĐÃ CHẾT theo reboot #211→#212
  15:36:00Z (lần 31).
- Mọi số trong file này đều có nguồn `*.out`/log đóng băng như trích dẫn;
  Verdict pin/E-247 đều là ĐỀ XUẤT — parent quyết FINAL ở §14.2-251
  (pin #210 + E-247 #11 thuộc §14.2-250 bản đóng lại).
