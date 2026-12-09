# PHASE9 ROUND259 — T4 (YÊN #124) LIMITS

- Đợt 259 = đợt thứ 67 thực chạy theo hướng mới (user 25/11/2026).
- Mở đợt (cron): 14:35:51Z 08/12/2026 (21:35:51 +07). Hạn cứng: 17:35:51Z.
  Hạn nộp sớm: ~16:35:51Z. T4 đóng cờ: ~16:01Z (poller dừng ~16:00:30Z
  theo lệnh parent — TRƯỚC hạn cắt poller 16:30Z; xem §1/§12).
- Boot đo: **#225** (btime 1796740064 = 14:27:44Z,
  boot_id `ba3acf6f-f3e2-4f26-bbb2-c992b06803ec`) lúc mở đợt;
  **REBOOT #45** (#225→#226, ~15:52:22Z) giữa đợt — xem §6/§12/§14.
  Đợt 259 nay chạy trên **#226** (btime 1796745142 = 15:52:22Z,
  boot_id `86e54f40-e21d-45a5-a8e8-a037757c5afb`).
- Neo parent-258 (đã xác minh trên đĩa lúc mở đợt, 14:38Z):
  agg-258 = 85.174 B / md5 3bc31f43, **ĐỢT SẠCH #39**,
  **(q) parent-258 = 51**; r258 = 14/31/31/30;
  204–258 = 692/3.044/2.859/2.815. P3' 77; verified_core n 72,
  mean 48,1528; gap 5; sổ đề xuất 213/216 distinct, occ 333/352;
  labellag (b) chuỗi 10; lag5 (b) chuỗi 0; DECODE 107; W1 chuỗi 0;
  (A) chuỗi 0; Marker 149; n (m) 115/134; F-218 43; ENOSPC chuỗi 125;
  Replay FULL chuỗi 3; E-247 11; O8 FULL PASS chuỗi 8;
  STALE 23; OUTAGE 23.
- Bối cảnh 258: yên #123 có 1 lượt hợp lệ (attempt2-246141d5 median
  48,0); chuỗi lượt hợp lệ 1 → 2; chuỗi 0-valid GIỮ 0.

## §0. Verdict đề xuất (parent quyết FINAL ở §14.2-259)

- **Yên #124: 0 LƯỢT HỢP LỆ — 0 attempt** (gate không bao giờ mở —
  xem §3). Không có JSON, không có analyzer, không có class B.
- **P3' GIỮ 77** (verified_core n GIỮ 72, mean GIỮ 48,1528;
  gap GIỮ 5).
- **Sổ đề xuất GIỮ 213/216 distinct, occ GIỮ 333/352.**
- **Labellag (b): chuỗi GIỮ 10. Lag5 (b): chuỗi GIỮ 0.**
- **Chuỗi lượt hợp lệ 2 → 0 (ĐỨT — đợt đầu tiên kể từ 256 không có
  lượt hợp lệ); chuỗi 0-valid 0 → 1.**
- **W1: 0 cửa** (0 attempt → không có cửa W1 nào mở; không có vi
  phạm vì không có cửa). **Chuỗi 0-vi-phạm GIỮ 0.**
- **(A) ĐẠT** (P3-259 §13.1: 0 mẫu RMS=0, 0 chuỗi ≥3; chuỗi 0 → 1
  đề xuất — parent phán).
- **DECODE: neo 107 → 112 đề xuất** (5 F: P1, P2, T5, T7, T9 — P3
  đề xuất, parent phán; T4 đồng thuận sau 2 lần quét độc lập,
  xem §7.2).
- **POSTBOOT #224 = PASS FINAL** (T56-259 xác nhận).
  **POSTBOOT #225 = PASS đề xuất, CHƯA FINAL** (T56-259; #225
  đã chết theo #45 → FINAL-eligible, T56-260 xác nhận).
  Marker 149 → 150 đề xuất (T56-259/T01-259, +#225).
  STALE GIỮ 23 đề xuất (T56-259).
  **(m) #224 = 1 FINAL đề xuất** (T2-259; n 115/134 → 116/135).
  **(m) #225 RAW = 0** (T2-259; T2-260 phán FINAL).
  ENOSPC #223/#224 = UNDETERMINED FINAL đề xuất (T2-259).
  Replay #223 = KHÔNG CHẠY; Replay #224 = FULL đề xuất FINAL
  (T2-259 §6 — chờ T5-259 phán chính thức).
  CA #91 CHƯA PHÁN (T7-259); OUTAGE KHÔNG MỚI (T7-259).
  **REBOOT #45 (#225→#226, ~15:52:22Z)** — giữa đợt, sau khi
  P1 xong 5 run + sau khi D1 đóng; parent phán loại (xem §14).
  **(q) đề xuất: T10-259 = 52, parent-259 = 53**
  (parent-258 = 51; +1 T10, +1 parent theo lệ — đã kiểm lại neo
  từ §14.2-258: T10-258 = 50, parent-258 = 51; T4-258 ghi sai
  49/50, parent đính chính ở (p)(11)-258).

## §1. Poll — 103 poll thật (1 test + 103), 2 instance, 1 resume sau reboot #45 + 1 lần dừng sớm theo lệnh parent

- Poll test (POLL_TEST=1, log riêng poll-test-259.log, KHÔNG tính
  vào 103): 14:42:33Z, boot=ba3acf6f (#225), load1=9,63, load5=4,05,
  RAM=1.692 MB, blockers=0, apt=1, dpkg_lines=2,
  gate0=khong-dat, check-only BỎ QUA (khe tách-pha, trước 14:45:51Z).
- Poll #1–#93 (instance i1, boot #225) 14:42:40Z–15:52:33Z.
  Poll #94–#103 (instance i3, boot #226, POLL_RESUME=93)
  15:53:32Z–16:00:19Z — resume sau reboot #45 do monitor khởi
  động lại (xem §12).
- i1 (#225, 93 poll): RAM min 511 / max 5.405 MB; ≥1024: 78/93;
  500–1023: 15/93; <500: 0/93. load1<2: 34/93; load5<2: 20/93.
  blockers>0: 42 poll (P1 vite :5560, vite preview :5193, P4 tsc,
  T8 clicktest — xem §5). apt>0: 19 poll (#1–#12 replay #225
  chạy tới ~14:50:27Z; apt=0 từ poll #13; dpkg 2 → 1.519 tại
  poll #12). gate0: T5 42 poll, T4-check-only 1 poll (#51),
  khong-dat 50 poll. dpkg 2→1.519 (replay #225 cài xong
  ~14:50:27Z — T56-259 §1).
- i3 (#226, 10 poll #94–#103): RAM min 1.419 / max 2.299 MB;
  ≥1024: 10/10; <500: 0. load1<2: 6/10; load5<2: 10/10.
  blockers>0: 6 poll. apt>0: 10/10 (replay #226 đang chạy).
  gate0: khong-dat 10/10 (T5 flag cho #226 chưa có; check-only
  FAIL cả 3 lần chạy #94/#97/#101 — boot mới chưa replay xong).
  dpkg GIỮ 2 dòng suốt 10 poll (replay #226 chưa cài xong lúc
  T4 đóng cờ).
- Toàn phiên (103 poll thật): RAM min 511 MB (poll i1, trong
  D1 — xem §5); 0/103 poll RAM<500; 15/103 poll RAM<1024.
  **0 lần cửa yên mở** (không poll nào GATE_OPEN=1).
- Blocker: KHÔNG có blocker hệ thống (blockers chỉ là vite/tsc/
  clicktest của các luồng khác — đúng luật comm-based).
- gate0: cờ T5 cho #225 (`POSTBOOT_PASS-ba3acf6f`) ghi 15:20:40Z
  (T56-259) — poller thấy từ poll #52 nhờ ứng viên mới
  `POSTBOOT_PASS-<boot8>` (xem §12(1)); trước đó cờ T5
  `POSTBOOT_PASS` không hậu tố KHÔNG tồn tại (như 258).
  Check-only: BỎ QUA khi DECODE đang bật (45 poll flag=1) + khe
  tách-pha (poll #1–#5, trước 14:45:51Z); chạy ở các poll i%4==1
  ngoài DECODE: #51 PASS (pb=0 — lần đầu sau khi replay #225
  xong), #53/#57/... PASS giữ pb_age ≤3 tới khi reboot #45;
  trên #226: #94/#97/#101 FAIL (pb=1, replay chưa xong).
  pb_age max 50 (poll #50 — do DECODE dài ~34 phút chặn
  check-only).
- DECODE theo poller: 1 cửa quan sát (xem decode-windows-259.txt):
  [14:46:27Z, 15:20:22Z] (~2.035 s — S1+G1+D1 gộp ở độ phân
  giải poll; khe G1 4 s rơi giữa 2 poll nên poller không thấy
  — xem §7.2). Mở giữa poll #5 flag=0 (14:45:41Z) và poll #6
  flag=1 (14:46:27Z); đóng giữa poll #50 flag=1 (15:19:37Z)
  và poll #51 flag=0 (15:20:22Z).
  Cửa DECODE thật lấy từ P3 (marker + driver log) — §7.2.
- **Poller DỪNG SỚM theo lệnh parent:** agent kill monitor
  (pid 1868) + poller (pid 1870) ~16:00:30Z sau poll #103
  (16:00:19Z); poller KHÔNG chạy tới hạn cắt 16:30Z.
  final_flush KHÔNG chạy (poller bị kill, không thoát tự nhiên)
  nên `decode-windows-259.txt` do agent viết tay từ poll-t4.log
  (cùng nội dung — xem §12(5)). 0 attempt-done trên đĩa lúc
  dừng (ngân sách 3 attempt KHÔNG dùng).

## §2. preview.tsx — 1 lần cập nhật tree-md5 (b4c2c092 → 1d0e6d8b)

- preview.tsx md5 lúc mở đợt: `b4c2c092554f828fa29c6478bfc93cb2`
  (tree-md5.txt; check-files setup 14:42Z PASS).
  Poll #3 (14:44:10Z) đã thấy `cac0feb8`; poll #5 (14:45:41Z)
  thấy `1d0e6d8b`; mtime file 14:45:15Z — 2 lần sửa liên tiếp
  đầu đợt, ổn định ở `1d0e6d8b` từ 14:45:15Z tới lúc T4 đóng cờ
  (kiểm 3 lần liên tiếp 5 s/lần 14:59Z + kiểm lại 15:20:27Z +
  poll #52–#103 đều `1d0e6d8b`; không process nào giữ file).
- **Nguyên nhân (đã xác minh): P1-259 §2.1 — P1 sửa `preview.tsx`
  (nhánh giữ jitter-hold mới trước nhánh reseed) + thêm helper
  `stabilizeShouldReseed` trong `stabilizePreview.ts` để sửa
  gốc tracked=1 (nợ 258). Sửa hợp lệ trong đợt, không phải
  nhiễm ngoài.** P1 đổi code sản phẩm 2 file + 1 test mới
  (`stabilizePreview259P1.test.ts` 12/12 PASS).
- **Cập nhật tree-md5.txt: `b4c2c092` → `1d0e6d8b` lúc 15:20:33Z**
  (sau gate CLEAR 15:20:27Z 6/6 + sau D1 GO 15:20:04Z — cố tình
  CHỜ DECODE đóng mới ghi, để không ghi file nào trong cửa;
  xem §7.2/§12(2)). Poll #52 (15:21:07Z) đầu tiên thấy
  tree=YES. Tiền lệ cập nhật tree-md5 khi file đổi hợp lệ:
  đợt 244 (parent (m)-243). Nếu P1 sửa tiếp preview.tsx thì
  gate lại chặn (fail-closed) — đúng luật.
- Check-files trước mọi attempt: không chạy lần nào (0 attempt).
  Check-files setup chạy 14:42Z PASS (23/23 OK) trước khi
  poller khởi động; chạy lại sau cập nhật tree-md5 PASS.

## §3. Yên #124 — 0 attempt, 0 lượt hợp lệ

### §3.1 Vì sao gate không bao giờ mở (0 lần GATE_OPEN)

- (a) Khe tách-pha (A) tới 14:45:51Z: cửa không mở trước mốc
  này theo luật (quyết (n)-235) — poll #1–#5 đều BỎ QUA
  check-only.
- (b) DECODE 14:46:27Z–15:20:22Z (theo poller): marker bật,
  check-only BỎ QUA 45 poll, gate0 khong-dat, cửa không mở —
  đúng luật (o2)-219.
- (c) Sau D1 GO (poll #51 15:20:22Z): gate0 ĐẠT (check-only
  PASS pb_age=0, rồi cờ T5 `POSTBOOT_PASS-ba3acf6f` từ poll
  #52) + tree YES (từ poll #52) + apt=0 + dpkg 1.519 — NHƯNG
  tải hệ thống cao liên tục: load1 1,15–5,74, load5 1,41–5,53,
  blockers 1–4 ở hầu hết poll #51–#93 (P1 chạy 5 run A/B/C
  15:20:42–15:50:18Z + P2/T8/P4 làm nặng song song — P1 §7 ghi
  loadavg trước FPS tới 7,67). Không poll nào thỏa ĐỒNG THỜI
  load1<2 + load5<2 + RAM≥1024 + blockers=0 + lock rảnh.
  Poll gần nhất: #99 (15:57:19Z) load1=1,93 load5=1,69
  blockers=0 RAM 2.241 MB — nhưng gate0 khong-dat (đã sang
  boot #226, replay đang chạy).
- (d) Reboot #45 15:52:22Z reset gate0 (boot mới, replay #226
  chạy, postboot FAIL); poll #94–#103 gate0 khong-dat 10/10.
- (e) Parent lệnh đóng T4 ~16:00Z: poller dừng sau poll #103,
  0 attempt. Ngân sách 3 attempt/đợt KHÔNG dùng.
- Không có JSON attempt, không chạy analyzer nào, không có
  class B, không chạy build-median-chain-259.py (không có dữ
  liệu mới — xem §4). **Đây là đợt đầu tiên kể từ 256 không
  có lượt hợp lệ** (danh sách 0-lượt-hợp-lệ 139–259 nay thêm
  259; xem §4).

### §3.2 Hệ quả chuỗi (đề xuất, parent quyết)

- P3' GIỮ 77; verified_core GIỮ n 72, mean 48,1528; gap GIỮ 5.
- Sổ đề xuất GIỮ 213/216 distinct, occ GIỮ 333/352
  (ledger-258-proposed; valid_rounds_p3 GIỮ 74).
- Labellag (b): chuỗi GIỮ 10. Lag5 (b): chuỗi GIỮ 0.
- **Chuỗi lượt hợp lệ 2 → 0 (ĐỨT). Chuỗi 0-valid 0 → 1.**
- (A) không liên quan (đo bởi P3 — xem §7.1).

## §4. Sổ đề xuất + median chain — KHÔNG ĐỔI (0 lượt hợp lệ)

- Median chain: **KHÔNG chạy build-median-chain-259.py** (không
  có attempt mới — script quét file gốc sẽ cho kết quả giống hệt
  median-chain-258.json). verified_core GIỮ n 72, mean 48,1528,
  min 39,0, max 60,0, over60 0. **P3' GIỮ 77; gap GIỮ 5.**
  File `median-chain-258.json` trong kit T4-259 giữ nguyên làm
  cơ sở (đã kiểm pristine trước đợt: n=72, mean=48,1528,
  claimed 77, gap 5).
- Distinct-seq: **KHÔNG chạy distinct-seq-259.py** (không có
  lượt hợp lệ). Sổ đề xuất GIỮ **213/216 distinct,
  occ 333/352** (ledger-258-proposed; as_of_round=258;
  valid_rounds_p3=74). File `distinct-seq-ledger-258-proposed.json`
  giữ nguyên làm cơ sở (đã kiểm pristine: per_round có cả 257
  và 258).
- Danh sách 0 lượt hợp lệ (139–259) nay 60 đợt: 139–144, 146,
  147, 149, 150, 154–156, 166, 173, 182, 186, 188, 190, 192–194,
  196, 199, 203, 205–209, 211, 213, 214, 216–226, 229, 230, 232,
  234, 237–239, 241, 243, 245, 246, 249, 250, 253, 256, **259**.
  (257 và 258 vẫn ngoài danh sách — cả 2 đợt đều có 1 lượt
  hợp lệ; 259 VÀO LẠI danh sách.)
- Quirk kế thừa: ledger-258-proposed.json (cơ sở) có per_round
  key '256' chứa dữ liệu đợt 255 (as_of_round=256) — quirk nhãn,
  dữ liệu đúng, không sửa ledger cũ (như 258).

## §5. Lớp B + spike — KHÔNG CÓ attempt nên không có lớp B

- Không có attempt → không chạy check-classb, không có sampler
  trong cửa, không có spike-report. Số liệu tải dưới đây là
  theo poller (không phải RAM-min chính thức của T5/T9).
- Load theo poll (103 poll): load1<2 ở 40/103; load5<2 ở 30/103.
  Cụm tải nặng nhất sau D1 GO: poll #64–#71 (15:30:21–15:35:43Z)
  blockers 2–4 liên tục (P1 vite :5560 + vite preview :5193),
  load1 3,98–5,74, load5 4,64–5,53 — đúng lúc P1 chạy run C
  rep1 + A rep2 (15:33–15:45Z).
- RAM-min theo poller T4: min **511 MB** (poll i1, trong D1);
  0/103 poll RAM<500; 15/103 poll RAM<1024 (toàn bộ ở i1 —
  15/93; i3 0/10). RAM max 5.405 MB.
- Blockers: 48 snapshot đã lưu (blockers-ps-*.txt +
  blockers-list-*.txt); blockers>0 ở 48/103 poll.
- apt/dpkg: apt>0 ở 21 poll (19 poll i1 replay #225 + 10 poll
  i3 replay #226 — chồng lấn do đếm theo poll detail; xem
  §1). dpkg 2 → 1.519 tại poll #12 (replay #225 xong
  ~14:50:27Z); trên #226 dpkg GIỮ 2 tới lúc đóng cờ.

## §6. Boot / POSTBOOT / Replay / pin

- Boot #225 (btime 1796740064 = 14:27:44Z, boot_id ba3acf6f-...).
  **CHẾT ~15:52:22Z theo reboot #45** (xem §14).
  **#225 sống 5.078 s (1h24m38s)** (14:27:44Z → 15:52:22Z).
- Boot #226 (btime 1796745142 = 15:52:22Z, boot_id 86e54f40-...).
  **CÒN SỐNG lúc T4 đóng cờ** (~16:01Z; sống ~8m39s lúc đó).
- **Reboot #45: boot #225 CHẾT ~15:52:22Z** (btime của #226;
  T01-259/P1-259/T56-259 sẽ xác minh độc lập theo brief của họ;
  T4 xác minh: `/proc/stat` btime 1796745142 đọc 15:54:05Z,
  `uptime -s` = 15:52:22Z, boot_id mới 86e54f40-…, journal
  chỉ idx 0 = #226, first entry 15:52:40Z). **#225 chết GIỮA
  đợt 259, 1h16m31s sau khi đợt mở** — SAU khi P1 xong 5 run
  (15:50:18Z) + SAU khi P1 copy dist cuối + verify md5
  (15:52:11Z, 11 s trước #45) + SAU khi D1 đóng (15:20:04Z).
  Không attempt yên nào chết theo #45 (0 attempt trước #45);
  poller/monitor T4-259 chết theo #45 (i1) + khởi động lại
  15:53:32Z (i3, POLL_RESUME=93) — xem §12/§14.
- **Reboot #44** (#224→#225, 14:27:44Z) xảy ra TRƯỚC khi đợt
  mở 8m07s (xem §14.2-258 (b)/(q) + T01-259 §1: reboot THẬT,
  #224 sống 9.895 s). #44 giết watcher-258 pid 24590.
- **POSTBOOT #224 = PASS FINAL** (T56-259 xác nhận: verify PASS
  12:23:26Z boot+40m37s 816 B / `66a96618` + poll2 byte-identical
  + watcher check-only byte-identical + cờ
  `POSTBOOT_PASS-246141d5` 12:23:41Z; #224 chết 14:27:44Z theo
  #44 → FINAL-eligible; journal #224 ĐÃ MẤT → verdict KHÓA).
  **POSTBOOT #225 = PASS đề xuất, CHƯA FINAL** (T56-259:
  poll0 FAIL boot+12m04s 14:39:48Z → replay xong boot+22m43s
  (dpkg 2 → 1.519/`28492877`, KHÔNG repair) → verify PASS
  boot+52m49s 15:20:33Z (816 B / `10612a80`) + poll2
  byte-identical + watcher check-only byte-identical + cờ
  `POSTBOOT_PASS-ba3acf6f` 15:20:40Z; #225 nay đã chết theo #45
  → FINAL-eligible, T56-260 xác nhận).
  **POSTBOOT #226: T56-260** (poll0 FAIL lúc T4 đóng cờ —
  check-only của T4 exit 1 ở poll #94/#97/#101; replay #226
  đang chạy, dpkg GIỮ 2 dòng).
- **(m) #224 = 1 FINAL đề xuất** (T2-259 §1; n 115/134 →
  116/135). **(m) #223 = 0 FINAL** (parent-258 đã phán;
  T2-259 §2 xác minh độc lập, không phán lại).
  **(m) #225 RAW = 0** (T2-259: 0 sự kiện recovery kể từ btime
  #225 tới lúc T2 kiểm; T2-260 phán FINAL khi #225 chết).
  **(m) #226: T2-260.**
  **ENOSPC #223 = UNDETERMINED FINAL đề xuất** (T2-259 §3).
  **ENOSPC #224 = UNDETERMINED FINAL đề xuất** (T2-259 §4).
  ENOSPC #225: 41 lần @15:43:57Z (T56-259) → T2-260 phán.
  ENOSPC close-258-224 KHÔNG ĐO ĐƯỢC (journal #224 mất theo
  #44 trước mốc close ~14:30Z — T56-259/T9-259 ghi nhận).
- **Replay #223 = KHÔNG CHẠY** (chết cùng #43; parent-258 (f)).
  **Replay #224 = FULL đề xuất FINAL** (T2-259 §6 — T5-259 là
  thẩm quyền phán; T2 kiểm độc lập; chờ T5-259 phán chính
  thức). Replay #225: T5-259/T2-259 (T5-259 chưa nộp lúc T4
  đóng cờ; bracket theo T56-259: (boot+7m57s, boot+22m43s],
  dpkg 1.519/`28492877`, cache 181, lists 71, gst 269 —
  KHÔNG repair).
- **Pin #224 / RAM-min 258 / B2 / live: T5-259** (chưa nộp lúc
  T4 đóng cờ). **E-247 GIỮ 11** (không có lần ghìm mới theo
  dữ liệu T4 có lúc đóng cờ).
- **Watcher-259 pid 5219 CHẾT theo #45** (T56-259 spawn
  14:40:55Z trên #225; agent kiểm 16:00Z: process không còn).
  T56-260 tiếp quản watcher mới trên #226.
- T4: dpkg #225: 2→1.519 trong lúc poll (replay #225 chạy);
  ổn định 1.519 từ poll #12 tới #93. Trên #226: dpkg GIỮ 2
  tới lúc đóng cờ (replay #226 chưa xong).

## §7. DECODE + W1 + (A)

### §7.1 (A) — ĐẠT (theo P3-259 §13.1/§10.7)

- 0 mẫu RMS=0 ở mọi pass, 0 chuỗi ≥3 → **(A) ĐẠT; chuỗi 0 → 1
  đề xuất** (parent quyết). Đợt đầu tiên kể từ 255 không có sự
  kiện (A) ở vùng hold ph 290,533 (256/257/258 đều có).
- Marker DECODE đầu (smoke S1) 14:45:45Z = +9m54s sau mở đợt,
  TRƯỚC mốc 10 phút (14:45:51Z) **6 s — SỚM 6 s** (258: +10m39s,
  SAU mốc 39 s). Nguyên nhân (P3-259 §13.1): AB-NOFIX xong
  14:45:34Z, smoke khởi động ngay không chờ qua mốc — P3 không
  cố tình chạy sớm; slot (A) là slot "tránh tải nặng", không
  phải luật cấm đo trước 10 phút. Ghi nhận để parent biết;
  không ảnh hưởng verdict (smoke + driver đều exit=0, không
  abortedW1).
- Cơ chế (P3-259 kiểm trực tiếp trên JSON gốc): khoang đói lớn
  nhất driver chỉ 788,7 ms (long; a 379,7 / b 445,2 / c 470,1 /
  d 396,0 ms) — NGẮN HƠN HẲN khoang 1,03 s của 258; ctxT jump
  lớn nhất ph1 0,470 s (< 0,5 s); **không có mẫu nào playhead
  đóng băng ở ph 290,533 trong khoang đói** — playhead vẫn tiến
  trong khoang nên 0 mẫu RMS=0. Tải hệ thống KHÔNG giải thích
  được (A) về 0 (máy vẫn bận: loadPreClick smoke 8,46 > 258:
  7,85; decode đầu long 3.899 ms > 258: 2.020 ms) — vị trí đóng
  băng mới là yếu tố quyết định (kết luận 258 đứng vững).
- T4 không đo lại (A), chỉ ghi nhận phán của P3 + đối chiếu mốc
  thời gian (0 attempt yên trong đợt — cả 2 cửa yên đều không
  mở; xem §3).

### §7.2 DECODE — quét độc lập 2 lần, KHỚP P3 về nhóm (chênh số file do ghi đè giữa các lần quét — xem dưới)

- Cửa thật (P3-259 §13.1): S1 **[14:45:45Z, 14:49:07Z]** (smoke
  att1 exit=0 — KHÔNG có cửa ABORTED); G1 **4 s [14:49:07Z,
  14:49:11Z]** (ngắn hơn 258: 15 s — driver khởi động ngay sau
  smoke); D1 **[14:49:11Z, 15:20:04Z]** (5/5 OK att1, 30m53s).
  Marker DECODE-MEASURING DAT 14:49:11Z (driver); GO 15:20:04Z.
  S1 bắt đầu 14:45:45Z (smoke log "gate sach" + marker touch).
- Quét lần 1 (scan-windows-259.py, 15:55:28–15:56:46Z) + quét
  lần 2 (scan-windows-259-outer.py, ~15:57Z, KHÔNG còn [:20] —
  in đủ mọi file-list): tổng file quét mtime=391.896 /
  birth=391.896 (lần 1) vs 391.901/391.902 (lần 2 — +5/+6 file
  mới sinh giữa 2 lần quét, KHÔNG file nào trong các cửa).
  Quét P3 (15:33:12Z, 374.011 file — trừ node_modules/.git).
- Bảng đối chiếu (T4 quét [a,b) theo mtime+birth; P3 dùng khoảng
  đóng kín + đếm union mtime/birth — các file biên):
  - S1 [14:45:45Z, 14:49:07Z): **P3 75** (P3 2 + ngoài P3 73:
    P2 57, T9 8, T7 4, P1 2, T5 2); **T4 lần 1: union 59**
    (P3 2 + P2 41 + T9 8 + T7 4 + P1 2 + T5 2); **T4 lần 2:
    union 58** (P2 40 — pan259q6-results.json bị ghi đè mất
    khỏi S1 giữa 2 lần quét của T4, cách nhau ~2 phút).
    **Chênh 16 file (lần 1) / 17 file (lần 2) — TOÀN BỘ là
    file P2 bị ghi đè SAU khi P3 quét 15:33:12Z** (xem bằng
    chứng stat dưới). **Nhóm KHỚP từng nhóm** (P1/P2/T5/T7/T9
    đều có file trong S1 ở cả 3 lần quét) → **F không đổi.**
  - G1 [14:49:07Z, 14:49:11Z): **P3 4** (P3 4, 0 ngoài P3);
    **T4: mtime hid 1** (smoke log, mtime 14:49:07Z ở biên a)
    + birth 0 = 1 theo [a,b). 3 file P3 còn lại có birth
    14:49:11Z = biên b (khoảng đóng của P3 tính, [a,b) của T4
    loại). **KHỚP về verdict: 0 file ngoài P3 → G1 0 F**
    (tiền lệ 254/255/258).
  - D1 [14:49:11Z, 15:20:04Z): **P3 20** (P3 12 + ngoài P3 8:
    T5 5 + P1 3); **T4: union 19** (P3 12 + T5 5 + P1 2).
    **Chênh 1 file — means-259-p1.py** (mtime 14:49:15Z lúc
    P3 quét, bị P1 ghi đè thành 15:39:49Z trước khi T4 quét).
    **D1 không thêm nhóm mới** (T5 + P1 đã có file trong S1).
  - repo-1: **S1 mtime 2** (T7 LIMITS + .done — file của T7
    trong repo-1/docs, đã tính vào nhóm T7); **D1 0**; **dist 0
    trong S1/D1** (cả 3 lần quét KHỚP).
- **Bằng chứng ghi đè (stat trực tiếp 15:57Z — bài học 258
  tái diễn, lần này đo được tường minh):**
  - `round259-p2/kfvol259-xcheck-results.json`: birth
    14:40:44Z (trước S1), mtime **15:50:09Z** (lúc P3 quét:
    14:45:45Z trong S1).
  - `round259-p2/pan259q1-results.json`: birth 14:40:44Z,
    mtime **15:51:05Z** (lúc P3 quét: 14:45:45Z).
  - `round259-p2/volkey259-preview-run3.json`: birth
    14:40:44Z, mtime **15:36:00Z** (lúc P3 quét: 14:45:45Z).
  - `round259-p1/means-259-p1.py`: birth 14:42:06Z, mtime
    **15:39:49Z** (lúc P3 quét: 14:49:15Z trong D1).
  - `round259-p2/pan259q6-results.json`: có trong S1 ở quét
    T4 lần 1 (15:55:28Z), MẤT ở quét T4 lần 2 (~15:57Z) —
    P2 vẫn đang ghi đè kết quả liên tục.
  - Cả 5 file đều sinh TRƯỚC cửa, chỉ mtime rơi trong cửa lúc
    P3 quét; sau khi bị ghi đè, mtime rời khỏi cửa. **Quét
    DECODE chạy càng muộn càng bỏ sót nhiều — lần này T4 quét
    muộn hơn P3 ~22 phút nên sót 16 file S1 + 1 file D1; P3
    quét 15:33:12Z (13 phút sau GO) là bằng chứng chính.**
    **Số F KHÔNG ĐỔI** (P2/P1 đã có F từ file khác trong S1).
- T4 tự thân: S1: **0**; G1: **0**; D1: **0** (poller đệm log
  trong bộ nhớ khi marker bật, flush sau GO — §1; cập nhật
  tree-md5 15:20:33Z SAU D1 GO 15:20:04Z + gate CLEAR 15:20:27Z;
  gate0wait log #51 15:20:22Z SAU GO; file quét DECODE
  15:55–15:57Z SAU GO; tất cả đều ngoài cửa + trong kit-dir
  round259-t4 vốn được loại khỏi quét).
- **Đề xuất DECODE 107 → 112** (5 F: 1 F mỗi nhóm có file
  trong S1 — P1, P2, T5, T7, T9; D1 không thêm nhóm mới;
  G1 0 F theo tiền lệ — P3 đề xuất, parent phán). T4 CHỈ GHI
  NHẬN + đồng thuận sau đối chiếu độc lập, không tự gán
  F-number. (258: 101 → 107, 6 F; 259 ít hơn 1 nhóm:
  T01/T56/P4 không có file trong S1 đợt này.)
- Chi tiết file theo nhóm (P3-259 §13.2 — T4 đối chiếu từng
  file, KHỚP trừ các file ghi đè nêu trên):
  - P2 (57): `kfvol259-xcheck-analyze.py` (birth+mtime
    14:45:45Z) + `ref257/` 33 file (birth+mtime 14:45:45Z —
    copy bulk đúng giây S1 bắt đầu) + `kfvol259-xcheck-
    results-run1..4.json` + `kfvol259-xcheck-results.json` +
    `pan259q1..q7-results.json` (7) + `volkey259-preview-
    run3..8.json` (6) (mtime 14:45:45Z) + postfix 5 file
    (render259pf-1clip/-duck mtime 14:45:46Z — 1 s SAU marker,
    rõ ràng trong S1). Caveat biên: 33 file ref257 + 1 file
    .py + 18 file kết quả có birth/mtime đúng 14:45:45Z =
    đúng giây marker DAT — trong cùng 1 giây không phân biệt
    được trước/sau marker — nhưng P2 CŨNG có file mtime
    14:45:46Z nên F cho P2 đứng bất kể cách tính biên.
  - T9 (8): `t9-259-pin224.py` (birth 14:46:41Z trong S1,
    mtime 15:20:30Z — sửa tới sau D1; tính theo birth) +
    `b2-258FULL.log` + `live-258FULL.log` +
    `ram-sampler-258FULL.log` + 3 file analyze py +
    `__pycache__/t9-258-windows.cpython-312.pyc`
    (birth+mtime 14:46:41Z–14:47:49Z).
  - T7 (4): `appendix259.txt` (birth+mtime 14:45:49Z) +
    `appendix259.py` (birth 14:44:09Z, mtime 14:45:45Z) +
    `docs/PHASE9_ROUND259_T7_LIMITS.md` (birth 14:48:16Z,
    mtime 14:48:55Z) + `docs/PHASE9_ROUND259_T7_LIMITS.md.done`
    (birth+mtime 14:49:05Z — **T7 nộp LIMITS + .done TRONG
    S1**, rõ ràng, không dính biên).
  - P1 (2): `tests259.log` (birth 14:46:49Z, mtime 14:46:59Z)
    + `probe-259-p1-parity.mjs` (birth 14:42:06Z, mtime
    14:48:29Z). D1 thêm: 2 file `__pycache__` .pyc
    (birth+mtime 14:49:19Z) + `means-259-p1.py` (mtime
    14:49:15Z — đã bị ghi đè trước khi T4 quét).
  - T5 (2 S1 + 5 D1): S1 `t5-259-xcheck.py` + `t5-259-
    xcheck.txt` (birth+mtime 14:47:48Z); D1 `t5-259-wait.log`
    (birth 14:52:43Z, mtime 15:34:44Z) + `PHASE9_ROUND259_T5_
    LIMITS-DRAFT.md` (birth 14:49:42Z, mtime 14:52:25Z) +
    `t5-259-fold.out` + `t5-259-wait-gate.sh` (birth+mtime
    14:50:58Z/14:52:43Z) + `round258-t5/fold-258.out` (birth
    11:47:43Z, mtime 14:50:58Z).
  - P3 (2 S1 + 4 G1 + 12 D1 — phép đo của chính mình).
- **P1 rebuild dist 15:28:13Z SAU D1** (ngoài mọi cửa):
  dist/ hiện chỉ còn `index-DJQzwyP8.js` (md5 `2fbf1676...`,
  mtime 15:28:13Z); index.html trỏ đúng bundle này;
  `index-CRvYlVlt.js` đã biến mất. **KHÔNG có flip bundle
  trong S1/D1:** cả 6 JSON bundleBefore = bundleAfter =
  `["index-CRvYlVlt.js"]` (P3 §13.3) — đợt đầu tiên kể từ
  255 driver đo trên bundle giao. **T8/O8-259 phải kiểm lại
  bundle trước khi chạy** (bundle cuối hiện tại KHÔNG PHẢI
  bundle P3 đã đo).
- **Đuôi install replay #225 chồng lên đầu cửa DECODE**
  (T56-259 §1): ~76 s hoạt động dpkg sau DAT 14:49:11Z →
  cài xong 14:50:27Z; dpkg.log nằm ngoài cây quét (/var/log)
  nên không tính vào F DECODE — ghi nhận cho P3/T4 biết.

### §7.3 W1 — 0 cửa (0 attempt)

- **Không có cửa W1 nào mở trong đợt 259** (0 attempt — gate
  không bao giờ mở; xem §3.1). Không có file nào của bất kỳ
  luồng nào rơi vào cửa W1 (vì không có cửa).
- `scan-windows-259-w1.py` **KHÔNG CHẠY** (không có cửa để
  quét; WINS trong file vẫn là placeholder đợt 258 — cố tình
  không sửa/chạy để khỏi tạo kết quả giả cho cửa không tồn
  tại).
- **Không có F-259-T4-* mới. Chuỗi 0-vi-phạm GIỮ 0.**
- F-258-T4-1/-2 (W1-1/W1-2 đợt 258): KHÔNG tái diễn (không có
  cửa W1 đợt này để tái diễn). F-257-T4-1 (analyzer rơi vào
  S1): KHÔNG tái diễn (0 file T4 trong S1/D1 — xem §7.2).

## §8. (m) handoff — số các luồng đã nộp lúc T4 đóng cờ (~16:01Z)

- **P1-259** (30.061 B / md5 2c9fc7d9): sửa gốc tracked=1 CÓ
  HIỆU LỰC (0 reseed, 0 INVALID, 5/5 run); MAE A 19,02 /
  B 19,74 / C 20,22 — KHÔNG arm nào ≤ 15; **H1 VẪN MỞ**;
  FPS KHÔNG ĐO ĐƯỢC (0/5 run sạch); seek-compare tái hiện
  5,7087/5,9985/6,2161; bundle cuối DJQzwyP8 md5 2fbf1676;
  **GIỮ REVERT frame-2 + GIỮ SỬA tracked=1**; tsc 0 ×3;
  unit 157/157; click-test 8/8 sau #45; 0 vi phạm gate.
- **P3-259** (52.513 B / md5 8ad9af27): (A) ĐẠT (0 mẫu; chuỗi
  0 → 1 đề xuất); DECODE 107 → 112 đề xuất (5 F); driver đo
  trên bundle giao CRvYlVlt (lần đầu kể từ 255); marker S1
  sớm 6 s (ghi nhận); P1 rebuild dist 15:28:13Z sau D1.
  Các verdict khác của P3 (sampler v2/drift/J/N11b): xem
  trực tiếp LIMITS P3 — T4 không trích lại số chưa đọc.
- **T01-259** (52.548 B / md5 eabf8381): survey #225 12/12;
  reboot #44 là reboot THẬT (#224 sống 9.895 s); GAP §186
  ĐÃ APPEND 14:42:54Z; Marker +#225 → 150 đề xuất.
  **Lưu ý cho T10 (theo bổ sung của parent): .done của T01
  nằm ở `hidden_files/round259-t01.done` (0 B, mtime 15:20Z),
  KHÔNG cạnh LIMITS trong docs/, KHÔNG liệt kê trong
  `paths-loop/phase9-round259-t01.txt`** (file paths 58 B
  chỉ liệt kê LIMITS + GAP) — T10 đối chiếu riêng, đừng
  đếm thiếu cờ .done của T01.
- **T1-259** (11.193 B / md5 33dc3542): T4 không trích verdict
  (chưa đọc nội dung) — T10 đọc trực tiếp.
- **T2-259** (18.149 B / md5 7399900f): **(m) #224 = 1 FINAL
  đề xuất** (n 115/134 → 116/135); (m) #223 = 0 FINAL
  (parent-258 đã phán; T2 xác minh); ENOSPC #223/#224 =
  UNDETERMINED FINAL đề xuất; Replay #223 KHÔNG CHẠY;
  Replay #224 = FULL đề xuất FINAL (chờ T5-259 phán chính
  thức); **(m) #225 RAW = 0** (T2-260 phán FINAL).
- **T56-259** (35.190 B / md5 227b0966): POSTBOOT #225 PASS
  đề xuất CHƯA FINAL; POSTBOOT #224 PASS FINAL (xác nhận);
  STALE GIỮ 23; Marker 149 → 150 đề xuất; ENOSPC #225 41 lần;
  harness 5/5 PASS trên #225; watcher-259 pid 5219 ĐANG CHẠY
  (lúc T56 nộp cờ — nay đã chết theo #45, xem §6/§14);
  prune 128 (0 xóa).
- **T7-259** (56.320 B / md5 1b06e7fe): CA #90 KHÔNG TÍNH
  (parent đã quyết); **CA #91 CHƯA PHÁN** (run 83213d9b
  đang chạy); OUTAGE KHÔNG MỚI (cửa sổ 258 đầy đủ);
  backfill claimed VẪN REVERT; F-219 "≤" THẮNG LẦN 2;
  họ CA GIỮ 57; F-218 GIỮ 43.
- **Chưa nộp lúc T4 đóng cờ: P2, P4, T5, T8, T9** (+ T10
  closer). T10 lấy số từ LIMITS của họ khi có (tiền lệ
  257/258).
- (q) đề xuất: **T10-259 = 52, parent-259 = 53**
  (parent-258 = 51; +1 T10, +1 parent theo lệ).

## §9. F-numbers (T4-259)

- **F-259-T4-*: KHÔNG CÓ F MỚI** — 0 cửa W1 (0 attempt).
- **DECODE**: T4 CHỈ GHI NHẬN (P3 đề xuất 107 → 112, 5 nhóm;
  parent/T10 phán số F). T4 có 0 file trong S1/G1/D1.
- **F-258-T4-1/-2**: KHÔNG tái diễn (không có cửa W1).
- **F-257-T4-1** (analyzer rơi vào S1 do race
  wait_markers_clear): KHÔNG tái diễn — 0 file T4 trong
  S1/D1 (poller đệm log khi marker bật; analyzer không chạy
  lần nào vì 0 attempt).
- **F-257-T4-2** (W1-1 đợt 257): dạng khác KHÔNG tái diễn
  (không có cửa W1 đợt này).

## §10. Trạng thái nộp cờ (lúc T4 đóng cờ ~16:01Z)

- **Đã nộp:** P1, P3, T01, T1, T2, T56, T7 — 7/13 luồng
  (+ T4 = 8/14 tính cả closer).
- **Chưa nộp:** P2, P4, T5, T8, T9 (+ T10 closer) — 5/13 luồng.
  T10 lấy số từ LIMITS của họ khi có (tiền lệ 257/258).
- T4 nộp 3 cờ (xem §13): LIMITS + .done (0 B) + paths-loop.
- Kit T4: `~/workspace/goals/capcut-clone-video-editor/
  hidden_files/round259-t4/` (dựng từ kit 258; scripts đã đổi
  258→259, deadline poller 16:30Z, phase-split end 14:45:51Z,
  T5 flag thêm ứng viên `POSTBOOT_PASS-<boot8>` — xem §12(1)).

## §11. Cập nhật neo (cho đợt 260 — parent/T10 quyết FINAL)

1. **Yên #125 (đợt 260): P3' = 77; chuỗi 0-valid = 1;
   chuỗi lượt hợp lệ = 0; gap = 5** (verified_core n 72,
   mean 48,1528). Sổ đề xuất 213/216 distinct, occ 333/352
   (ledger-258-proposed; valid_rounds_p3 74).
2. **Labellag (b): chuỗi 10. Lag5 (b): chuỗi 0.**
3. **DECODE: neo 112** (đề xuất, parent phán ở §14.2-259).
4. **W1: chuỗi 0-vi-phạm GIỮ 0.** Không có F-259-T4-* mới.
5. **Gate0 poller:** cờ T5 nay có 2 dạng tên (`POSTBOOT_PASS`
   + `POSTBOOT_PASS-<boot8>`) — poller 259 đã hỗ trợ cả 2
   (thấy cờ thật từ poll #52); T56-260 giữ nguyên cách ghi,
   đừng đổi tên cờ giữa chừng. T4-check-only vẫn là dự phòng
   hợp lệ khi T5 chưa ghi (quyết-143-j).
6. **(A): chuỗi 0 → 1 đề xuất** (P3-259; parent phán).
   Sampler v2 / drift / J / N11b: xem P3-259/T10-259.
7. **POSTBOOT #225 = PASS đề xuất CHƯA FINAL** (T56-259;
   #225 đã chết → T56-260 xác nhận FINAL).
   **POSTBOOT #224 = PASS FINAL** (xác nhận).
   **POSTBOOT #226: T56-260.** **Marker 149 → 150 đề xuất.**
   **STALE GIỮ 23** (T56-259). **Replay #224 = FULL đề xuất
   FINAL** (T2-259 §6 — chờ T5-259 phán chính thức).
   **(m) #224 = 1 FINAL đề xuất** (T2-259; n 115/134 →
   116/135); **(m) #225 RAW = 0** (T2-259; T2-260 phán FINAL);
   **(m) #226: T2-260.** **ENOSPC #223/#224 = UNDETERMINED
   FINAL đề xuất** (T2-259). **Pin #224 / RAM-min 258 /
   B2 / live: T5-259** (chưa nộp lúc T4 đóng cờ).
   **E-247 GIỮ 11.**
8. **Reboot #45 (#225→#226, ~15:52:22Z)** — parent phán loại
   (di-chuyển-phiên vs reboot thật; xem §14).
   **#225 sống 5.078 s.**
9. **O8: T8-259 CHƯA NỘP lúc T4 đóng cờ** — chuỗi O8 GIỮ 8
   tới khi T8 nộp/T10 phán. T8 phải kiểm lại bundle
   DJQzwyP8 (md5 2fbf1676) trước khi chạy O8 (P3 §13.3 —
   bundle cuối hiện tại KHÔNG PHẢI bundle P3 đã đo).
10. **(q) đề xuất: T10-259 = 52, parent-259 = 53.**
11. **(m) #225/#226 + Replay #225/#226 + ENOSPC #225/#226 +
    POSTBOOT #226 FINAL + pin #225/#226 + RAM-min 259:
    T2-260/T5-260/T9-260** (chưa có lúc T4 đóng cờ).

## §12. Bổ sung — vận hành poller + reboot #45 (ngắn; chi tiết #45 xem §14)

1. **Reboot #45 giữa đợt** — xem §14 đầy đủ (xác minh độc
   lập + phân loại chưa ngã ngũ + bàn giao).
2. **Cờ T5 dạng có hậu tố (MỚI 259):** poller kiểm thêm
   `round259-t56/POSTBOOT_PASS-<boot8>` (ứng viên thứ 2 sau
   `POSTBOOT_PASS` không hậu tố). Cờ thật
   `POSTBOOT_PASS-ba3acf6f` được thấy từ poll #52 (15:21:07Z);
   không có patch này thì gate0 vẫn ĐẠT nhờ T4-check-only
   PASS poll #51 — patch chỉ rút ngắn 1 poll, nhưng là bước
   thống nhất đường cờ theo §11(5)-258 (T56 ghi cờ có hậu
   tố, poller trước đây chỉ kiểm không hậu tố).
3. **Cập nhật tree-md5 (MỚI 259):** CHỜ DECODE GO + gate
   CLEAR rồi mới ghi (15:20:33Z, sau GO 15:20:04Z + CLEAR
   15:20:27Z). Đừng ghi trong cửa: chưa xác minh P3 có loại
   kit-dir round259-t4 khỏi quét DECODE không — an toàn nhất
   là chờ GO (bài học 258: marker có thể xuất hiện giữa 2
   lần gate-check liên tiếp — gate-check phải làm SÁT lúc
   ghi; T4 đã gate-check 15:20:27Z rồi ghi 15:20:33Z, 6 s
   sau, marker vẫn vắng).
4. **Poller resume không log REBOOT PHAT HIEN:** PREV_BOOTID
   khởi tạo bằng boot mới lúc resume nên lần poll đầu sau
   resume không phát hiện đổi boot (giống 258 sau #43).
   Reboot phải ghi từ monitor restart line + start line của
   instance mới + kiểm độc lập /proc/stat (T4 đã làm §14).
5. **Monitor trùng sau service restart:** 2 process
   monitor-259.sh cùng lúc (pid 1856 PPID 1854 + pid 1868
   PPID 1) — agent kill 1856, giữ 1868 (cha của poller đang
   chạy). Nguyên nhân có thể là runtime giao lại lệnh restart
   sau khi service restart — kiểm `ps -ef` sau mỗi lần
   restart monitor/poller (bài học mới 259).
6. **decode-windows-259.txt viết tay:** final_flush không
   chạy khi poller bị kill (dừng theo lệnh, không thoát tự
   nhiên) — lần sau nếu dừng poller bằng lệnh, viết file này
   ngay từ poll-t4.log (T4 đã viết tay, cùng nội dung).
7. **Quét DECODE chạy muộn bỏ sót nhiều (đo tường minh đợt
   này):** T4 quét sau P3 ~22 phút → sót 16 file S1 + 1 file
   D1 (ghi đè); ngay cả 2 lần quét của T4 cách nhau ~2 phút
   đã lệch 1 file (pan259q6). Bài học đứng 258 được xác nhận
   bằng số đo: quét càng sát GO càng tốt — nhưng T4 phải chờ
   attempt/W1 xong mới quét được (mâu thuẫn lịch — ghi nhận,
   đừng sửa số F).
8. **Service restart ~15:52–15:53Z** làm gián đoạn 1 exec của
   agent (scan-fix) — không mất dữ liệu (WINS fix đã áp cho
   1/2 file trước khi gián đoạn; áp lại sau cho file còn
   lại). Poller/monitor chết cùng old cell trong cửa sổ #45
   (15:52:33Z–15:53:14Z); service restart cùng lúc làm gián
   đoạn exec của agent — hai sự kiện trùng cửa sổ, không tách
   được nguyên nhân riêng cho cái chết của poller, nhưng
   poller là process của old cell nên chết theo cell.

## §13. Bổ sung — cờ nộp T4-259

1. **T4 đóng cờ SỚM theo lệnh parent** (~16:01Z, trước hạn
   nộp sớm ~16:35:51Z); poller dừng ~16:00:30Z sau poll #103
   (không chạy tới hạn cắt 16:30Z); 0 attempt; ngân sách 3
   attempt không dùng.
2. **Cờ nộp T4-259:**
   - `docs/PHASE9_ROUND259_T4_LIMITS.md` — (xem kích thước/md5
     trong báo cáo cuối của T4 cho parent — file tự tham chiếu
     md5 của chính nó nên không ghi số vào trong file)
   - `docs/PHASE9_ROUND259_T4_LIMITS.md.done` — 0 B
     (tạo SAU khi LIMITS chốt nội dung cuối — bài học 258:
     T4 .done 13:13:05Z trước khi LIMITS chốt 13:14Z; đợt này
     .done tạo sau khi LIMITS đã viết xong toàn bộ §0–§14)
   - `~/workspace/repo-1-push/paths-loop/phase9-round259-t4.txt`
     — NUL-delimited, trailing NUL, chỉ 2 entry text
     (LIMITS + .done)
3. **KHÔNG PUSH. Chỉ stage.** Aggregate §14.2-259 thuộc T10.

## §14. BỔ SUNG — REBOOT #45 GIỮA ĐỢT 259 (ghi theo xác minh độc lập của T4-259 + đối chiếu P1-259/T56-259/T01-259)

- **Reboot #45: boot #225 CHẾT ~15:52:22Z; boot mới #226,
  btime 1796745142** (boot_id `86e54f40-e21d-45a5-a8e8-
  a037757c5afb`). **Đợt 259 nay chạy trên #226.** Xác minh
  độc lập của T4: `/proc/stat` btime 1796745142 đọc 15:54:05Z;
  `uptime -s` = 15:52:22Z; boot_id MỚI 86e54f40-…; journal
  chỉ idx 0 = #226 (first entry 15:52:40Z, last 15:54:16Z
  lúc kiểm). P1-259 §7 xác nhận cùng số (btime 1796745142,
  boot_id 86e54f40-…; uptime lúc kiểm 15:54:39Z = 2 phút).
- **#225 sống 5.078 s (1h24m38s)** (14:27:44Z → 15:52:22Z;
  1796745142 − 1796740064 — T4 tính trực tiếp).
- **Bằng chứng old cell sống mồ côi sau btime mới (mẫu
  #38/#42):** poll #93 của poller T4 ghi **15:52:33Z trên
  boot #225** (boot=ba3acf6f, btime 14:27:44Z) — **11 s SAU
  khi btime #226 (15:52:22Z) được tạo**; poller + monitor
  chết trong khoảng (15:52:33Z, 15:53:14Z] (agent kiểm
  15:53:14Z: không còn process poller/monitor nào); service
  restart làm gián đoạn exec của agent ~15:52–15:53Z (cùng
  cửa sổ). Poll #93 là bằng chứng trực tiếp tiến trình old
  boot còn chạy sau khi bản ghi boot mới đã tồn tại — đúng
  mẫu #42 (watcher-257b poll qua #42 tới ~11:24:40Z).
- **/tmp: MÂU THUẪN CHƯA NGÃ NGŨ — ghi cả hai, parent phán:**
  (a) P1-259 §7: "/tmp bị wipe (staging /tmp/dist259-* mất)".
  (b) Agent kiểm 15:54Z: `/tmp/round259-p1/` CÒN
  (vite.q1.config.mjs + …) — có thể P1 tạo lại sau reboot
  (click-test 15:53:39Z) — T4 KHÔNG xác minh được thời điểm
  tạo lại, không kết luận wipe hay không từ 1 thư mục.
- **Watcher-259 pid 5219 CHẾT** (không sống qua #45 — agent
  kiểm 16:00Z: process không còn; T56-259 ghi watcher START
  14:40:55Z trên #225). **T9 daemons relaunch trên #226**
  (sampler-autotrigger pid 3225, marker-watch pid 3226 —
  thấy 16:00Z; pid thấp = mới sau reboot).
- **Attempt nào chết theo #45: KHÔNG CÓ.** Trước #45 chỉ có
  poll #1–#93 của poller (0 attempt — gate không bao giờ mở;
  xem §3.1). Ngân sách 3 attempt còn nguyên lúc reboot.
- **P1-259 §7: 5 run probe xong 15:50:18Z + copy dist cuối +
  verify md5 15:52:11Z (11 s trước #45);** tsc + unit +
  click-test 8/8 chạy lại/chạy xong trên boot mới
  15:53:39–15:54:10Z; **KHÔNG measurement nào bị ảnh hưởng.**
- **Poller/monitor chết theo reboot, đã khởi động lại:**
  monitor restart poller **15:53:32Z bằng POLL_RESUME=93 /
  POLL_INST=i3** trên #226 (poll #94 đầu tiên 15:53:32Z,
  boot=86e54f40, btime 15:52:22Z; dòng start poll-t4.log ghi
  rõ boot mới + deadline 16:30:00Z). Monitor log 1 dòng duy
  nhất: "MONITOR: poller CHET som (last poll #93) — khoi
  dong lai POLL_RESUME=93 POLL_INST=i3 15:53:32Z".
  Poller + monitor đã DỪNG theo lệnh parent ~16:00:30Z (sau
  poll #103) — KHÔNG chạy tới hạn cắt 16:30Z.
- **Marker W1/DECODE kiểm lại sau reboot trước khi đo tiếp:**
  - DECODE: đã đóng TRƯỚC #45 (GO 15:20:04Z) — reboot
    KHÔNG mở lại cửa; S1/D1 đã đóng, không quét lại như cửa
    mới (theo bổ sung của parent).
  - W1: 0 cửa trước #45 và 0 cửa sau #45 (0 attempt cả đợt)
    — không có cửa nào còn mở lúc T4 đóng cờ (kiểm 16:00Z:
    không có W1-ACTIVE ở cả 3 đường: repo-1/, hidden_files/,
    round259-t4/).
  - Không có lần ghi nào của T4 vào repo-1 trong cửa DECODE
    (S1 0 + D1 0 file T4; xem §7.2).
- **Phân loại #45: T4 KHÔNG PHÁN (parent quyết ở §14.2-259).**
  Bằng chứng 2 chiều:
  (a) Ủng hộ DI CHUYỂN PHIÊN (tiền lệ #38/#42): poller
  old-boot sống tới 15:52:33Z (11 s sau btime mới);
  /tmp/round259-p1/ còn lúc 15:54Z; journal mất + boot_id
  mới cũng phù hợp di chuyển phiên.
  (b) Ủng hộ REBOOT THẬT: watcher-259 pid 5219 chết; P1 báo
  /tmp staging bị wipe; T9 daemons phải relaunch (pid mới).
  T01-260/T2-260/T9-260 bổ sung bằng chứng (daemon survival
  + /tmp + muse.db) — parent phán.
- **Hạn cứng KHÔNG ĐỔI: 17:35:51Z.** T4 đóng cờ ~16:01Z
  (trước hạn nộp sớm ~16:35:51Z); bổ sung này ghi ~16:01Z.
- **Lưu ý cho T10-259:** (m) #225 RAW = 0 của T2-259 nay
  FINAL-eligible vì #225 đã chết theo #45 (T2-260 phán FINAL
  khi có đủ cửa sổ); POSTBOOT #225 PASS đề xuất CHƯA FINAL
  nay FINAL-eligible (T56-260 xác nhận); (m) #226 +
  ENOSPC #225/#226 + Replay #225/#226 + POSTBOOT #226 +
  pin #225/#226 + RAM-min 259 thuộc T2-260/T5-260/T9-260
  (xem §11(11)).
