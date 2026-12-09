# PHASE9 ROUND258 — T4 (YÊN #123) LIMITS

- Đợt 258 = đợt thứ 66 thực chạy theo hướng mới (user 25/11/2026).
- Mở đợt (cron): 11:35:51Z 08/12/2026 (18:35:51 +07). Hạn cứng: 14:35:51Z.
  Hạn nộp sớm: ~13:35:51Z. T4 đóng cờ: ~13:10Z.
- Boot đo: **#224** (btime 1796730169 = 11:42:49Z,
  boot_id `246141d5-b95c-43b6-84c9-afc1d1fd7c54`).
- **REBOOT #43 XẢY RA TRONG ĐỢT** (xem §6/§12): #223 → #224 lúc ~11:42:49Z,
  7 phút sau khi đợt mở, TRƯỚC khi mọi phép đo bắt đầu (poll #1–#4 trên
  #223, chưa attempt nào chạy). #223 sống 1.950 s (32m30s).
  **REBOOT #42** (#222→#223, 11:10:19Z) xảy ra TRƯỚC khi đợt mở 25m32s
  (xem §6); #222 sống 5.351 s.
- Neo parent-257 (đã xác minh trên đĩa lúc mở đợt, 11:39Z):
  agg-257 = 95.228 B / md5 5c22c701, **ĐỢT SẠCH #38**,
  **(q) parent-257 = 49**; r257 = 15/34/34/33;
  204–257 = 678/3.013/2.829/2.785. P3' 76; verified_core n 71,
  mean 48,1549; gap 5; sổ đề xuất 211/214 distinct, occ 329/348;
  labellag (b) chuỗi 9; lag5 (b) chuỗi 1; DECODE 101; W1 chuỗi 0;
  (A) chuỗi 0; Marker 147; n (m) 114/132; F-218 42; ENOSPC chuỗi 124;
  Replay FULL chuỗi 2; E-247 11; O8 FULL PASS chuỗi 7;
  84l10-clean chuỗi 9; OUTAGE 23; STALE 22.
- Bối cảnh 257: yên #122 có 1 lượt hợp lệ (attempt1 duy nhất
  median 49,0); chuỗi lượt hợp lệ 0 → 1; chuỗi 0-valid 59 → 0 (ĐỨT).

## §0. Verdict đề xuất (parent quyết FINAL ở §14.2-258)

- **Yên #123: 1 LƯỢT HỢP LỆ — attempt2-246141d5** (exit 0,
  20/20, lớp B ĐẠT 5/5, tickCost median **48,0 ms ≤ 60**). Ngân sách
  dùng 2/3 (attempt1 KHÔNG HỢP LỆ: B2+B5 vi phạm — xem §3.1).
- **P3' 76 → 77** (verified_core n 71 → 72, mean 48,1549 → 48,1528;
  gap GIỮ 5).
- **Sổ đề xuất 211/214 → 213/216 distinct, occ 329/348 → 333/352.**
- **Labellag (b): chuỗi 9 → 10. Lag5 (b): chuỗi 1 → 0 (ĐỨT —
  6 occurrence, 1 event, toàn bộ skp=0; tiền lệ 255).**
- **Chuỗi lượt hợp lệ 1 → 2** (đợt thứ 2 liên tiếp có lượt hợp lệ);
  **chuỗi 0-valid GIỮ 0**.
- **W1: 2 cửa — CẢ 2 CÓ SỰ KIỆN.** W1-1 (attempt1): P1 rebuild dist
  **262 file birth** trong repo-1 + P1 run258.sh (mtime) + P2 1 file
  (mtime) + T56 1 file (mtime) + T56 3 file birth (đã TỰ XÓA, xem
  F-258-T56-16) + T9 7 file (mtime) / 5 file (birth). W1-2
  (attempt2): P1 8 file (birth) + P2-postfix 1 file (mtime) +
  P1 run-B.log (mtime). Hậu quả đối với phép đo yên: attempt1 đã
  KHÔNG HỢP LỆ (B2+B5 — không tách riêng phần đóng góp của W1-1);
  attempt2 vẫn HỢP LỆ (hậu quả 0).
  **F-258-T4-1 mới** (W1-1, P1+P2+T56+T9). **F-258-T4-2 mới**
  (W1-2, P1+P2). Chuỗi 0-vi-phạm GIỮ 0 (đề xuất).
- **(A) KHÔNG ĐẠT** (P3-258: 2 mẫu đơn lẻ c 674/d 673; chuỗi GIỮ 0).
- **DECODE: neo 101 → 107 đề xuất** (6 F: P1, T5, T7, T01, T56, P4 —
  P3 đề xuất, parent phán). T4: S1 0 file + G1 1 file
  (postboot-t4-258-gate0wait-i3-12.log — G1 0 F theo tiền lệ) +
  D1 0 file; repo-1 0 theo quét T4 (NHƯNG quét bỏ sót dist rebuild
  11:47:04Z trong S1 — bằng chứng P3 §13.3).
- **POSTBOOT #224 = PASS** (đề xuất, CHƯA FINAL — T56-258; #224 còn
  sống). POSTBOOT #222 = PASS FINAL (T56-258 xác nhận).
  POSTBOOT #223 = KHÔNG PASS (verdict khóa). Replay #222 = FULL
  FINAL đề xuất (T2-258; chuỗi FULL 2 → 3). **(m) #222 = 1 FINAL
  đề xuất; (m) #223 RAW = 0** (T2-258 — đính chính brief ghi 1;
  #223 nay đã chết nên FINAL-eligible, parent/T10 phán).
  ENOSPC #222 = UNDETERMINED FINAL đề xuất (T2-258).
  Pin #222 KHÔNG GHIM đề xuất FINAL (T5-258 — CHƯA NỘP lúc T4 đóng
  cờ; lấy từ T5-257). E-247 GIỮ 11. RAM-min 257 đầy đủ = frozen
  (T5-257). Marker 147 → 149 đề xuất (T01-258/T56-258).
  STALE 22 → 23 đề xuất (T56-258; orphan mới do reboot #42).
- **REBOOT #43 (#223→#224) ~11:42:49Z** — trong đợt 258, trước đo,
  sau mở (xem §6/§12). **REBOOT #42 (#222→#223) 11:10:19Z** — trước
  mở đợt, sau khi parent đóng 257 (xem §6).
- **(q) đề xuất: T10-258 = 49, parent-258 = 50**
  (parent-257 = 49; +1 T10, +1 parent theo lệ).

## §1. Poll — 95 poll thật (1 test + 94), 2 instance, 1 resume sau reboot #43

- Poll test (POLL_TEST=1, log riêng poll-test-258.log, KHÔNG tính
  vào 94): 11:41:06Z, boot=01d82b30 (#223), load1=10,93, load5=6,13,
  RAM=1.522 MB, blockers=0, apt=1, dpkg_lines=2,
  gate0=khong-dat, check-only BỎ QUA (khe tách-pha, trước 11:45:51Z).
- Poll #1–#4 (instance i1, boot #223) 11:41:11–11:43:28Z — CHẾT THEO
  reboot #43 (poller + monitor chết lúc ~11:43Z; xem §12).
  Poll #5–#95 (instance i3, boot #224, POLL_RESUME=4) 11:44:19Z–
  13:00:59Z — resume theo luật monitor (F-246-T4-20: chỉ khởi động
  lại khi poller chết SỚM không verdict).
- i1 (#223, 4 poll): RAM min 1.416 / max 1.936 MB; ≥1024: 4/4;
  load1<2: 0/4; load5<2: 0/4. blockers>0: 1 poll (#2, blockers=1 —
  xem blockers-list-2.txt). apt>0: 4/4 (replay #223 đang chạy).
  gate0: khong-dat 4/4. dpkg 2→2 (replay #223 mới apt-get update,
  chưa cài gì).
- i3 (#224, 91 poll #5–#95): RAM min 298 / max 2.511 MB;
  ≥1024: 63/91; 500–1023: 27/91; <500: 1/91 (#49, 298 MB lúc
  12:17:29Z, trong D1 — driver normal-c/d). load1<2: 48/91;
  load5<2: 38/91. blockers>0: ~74 poll (P1 vite :5560, T8
  clicktest WebKit, vite preview :5193, P4 tsc — xem §5).
  apt>0: 17 poll (#5–#25, replay #224 chạy tới ~11:57Z; apt=0
  từ poll #26). gate0: T4-check-only 39 poll, khong-dat 52 poll.
  lock: khong phần lớn; lock=co ở các poll T8 giữ vite-lock
  (port 5390/5490/5560). dpkg 2→1.519 (replay #224 cài xong
  ~11:57:03Z — T56-258 §1).
- Toàn phiên (95 poll thật): RAM min 298 MB (poll #49,
  12:17:29Z); 1/95 poll RAM<500; 28/95 poll RAM<1024.
  **2 lần cửa yên mở:** poll #59 (attempt1) + poll #95 (attempt2)
  — cả 2 đều nhờ T4-check-only (cờ T5 cho #224 chỉ có từ
  12:23:41Z, SAU khi cửa attempt1 mở; poller không kiểm đường
  `POSTBOOT_PASS-246141d5` — chỉ kiểm `POSTBOOT_PASS` không hậu
  tố — xem §11(5)).
- Blocker: KHÔNG có blocker hệ thống (blockers=0 ở các poll mở
  cửa); legacy grep chỉ là chuỗi con trong lệnh luồng khác, không
  tính theo comm-based.
- gate0: cờ T5 cho #223/#224 KHÔNG CÓ ở đường poller kiểm trong
  suốt phiên (round258-t56/POSTBOOT_PASS chưa tồn tại — T56 ghi cờ
  `POSTBOOT_PASS-246141d5` 12:23:41Z, tên file khác, poller không
  kiểm đường này; fallback round257-t56/POSTBOOT_PASS cũng không
  tồn tại — 257 ghi `POSTBOOT_PASS-f881ee35`). Cờ thật do T56-258
  ghi 12:23:41Z nằm ở round258-t56/ (tên file khác).
  Check-only: BỎ QUA khi DECODE đang bật (45 poll flag=1) + khe
  tách-pha (poll #1–#7, trước 11:45:51Z); chạy ở các poll i%4==1
  ngoài DECODE: #12 FAIL (pb=1, replay chưa xong), #57 PASS
  (pb=0 — lần đầu sau khi replay xong), #61/#65/... PASS giữ
  pb_age ≤3 tới khi cửa mở. 0 lần FAIL sau khi replay xong.
  pb_age max 44 (poll #56 — do DECODE dài 31 phút chặn check-only).
- DECODE theo poller: 2 cửa quan sát (xem decode-windows-258.txt):
  [11:46:35Z, 11:49:36Z] (~181 s — S1+G1) + [11:50:21Z,
  12:21:15Z] (~1.854 s — D1; mở giữa poll #12 flag=0 và #13
  flag=1; đóng giữa poll #53 flag=1 và #54 flag=0).
  Cửa DECODE thật lấy từ P3 (marker + driver log) — §7.2.
- **Cửa yên mở poll #59, 12:25:03Z** (49m12s sau khi đợt mở;
  load1=0,83, load5=1,76, RAM=1.431 MB, gate0 T4-check-only
  pb_age=2, blockers=0, apt=0, tree YES, decode-flag=0).
  Poller chạy attempt1 NGAY (quyết-149-h: gate vừa poll lại).
- **Cửa yên mở lại poll #95, 12:56:44Z** (retry attempt2;
  load1=1,25, load5=1,82, RAM=2.294 MB, gate0 T4-check-only
  pb_age=2, blockers=0, apt=0 — xem poll-t4.log).

## §2. preview.tsx — 0 lần đổi md5 (b4c2c092 giữ nguyên)

- preview.tsx md5 lúc mở đợt: `b4c2c092554f828fa29c6478bfc93cb2`
  (tree-md5.txt). Kiểm lúc đóng cờ (13:09:28Z): vẫn b4c2c092.
  0 lần cập nhật tree-md5 (không cần — không đổi từ 06:44Z 256).
- F-253-T4-1 KHÔNG tái diễn.
- Check-files trước attempt1 + attempt2: 23/23 OK cả 2 lần
  (kit T4 + vite lock v2 + postboot-check +
  stripes-nonperiodic.mp4 + preview.tsx md5 ==).

## §3. Yên #123 — 2 attempt, 1 lượt hợp lệ (attempt2)

### §3.1 attempt1-246141d5 — KHÔNG HỢP LỆ (lớp B vi phạm)

- Cửa W1-1: 12:25:04–12:29:10Z (cửa mở poll #59). JSON 2.832.277 B
  (20/20 lúc 12:27:05Z); run-attempt exit=0; poller tuyên bố
  RETRY 12:30:05Z (lớp B vi phạm — xem §5).
- tickCost total n=507 median=59,0, p90=107,0, max=209, min=29;
  hậu flip+2000ms n=416 median=54,0. tBlend gap n=414
  median=98,0, p90=209,7, max=2897. BlendTick/pass=20,8;
  rAF/pass median=31 min=17 max=42; webkit=27,2; pageErrs=[].
  Median 59,0 ≤ 60 (đạt ngưỡng median) nhưng lớp B VI PHẠM nên
  attempt KHÔNG HỢP LỆ theo luật fail-closed.
- Per-pass medians (20 pass): 109,0; 97,0; 111,0; 94,0; 92,0;
  86,5; 106,0; 97,0; 91,0; 50,0; 46,0; 53,0; 52,0; 56,0; 55,0;
  48,0; 55,0; 52,0; 40,0; 47,0. 9 pass đầu chậm (86,5–111,0) dưới
  tải tăng dần (load1 mean/pass 1,18 → 6,44); 11 pass sau nhanh
  hơn (40,0–56,0) khi tải giảm. Tương quan median~load1 r=−0,65;
  median~RAM r=−0,77 (chỉ mô tả — load1 là trung bình 1 phút).
- (c2) 4/4 COVERED: seq 173 (tBlend=68208, delta +35 ms), 267
  (82237, +20), 317 (89436, +18), 342 (92927, −21); blendTick
  hậu-flip 343/343 trong ±500 ms của log (100,0%). P1 DUNG
  (4/4, p=0,00163765); P3-A1 DUNG (p=0,00418767); P7 DUNG
  (tre ≥+1f: 0 entry; log thừa ~100 ms). P3' ĐẠT 4/4
  (stall_truoc 6, 6, 6, 4). F6' ĐÓNG —
  skipLatest pixel-verified trên WebKit (nTick=73 ≥30;
  nhãn 100,0%, pixel-verified 100,0%).
- Labellag skippedLatest=1 (CHÍNH): (a) lag median=0f (0 ms),
  p90=2f (67 ms), max=4f (133 ms), min=−14f, ≥5f: 0; (b) |M|==1
  median=0f, max=4f, ≥5f: 0; (c) 0; (c2) 0.
  Labellag skippedLatest=0 (đối chứng): (c) 4, (c2) 4 —
  seq 173/267/317/342 lag 1f.
- Lag5: (b) lag≥+5f: **0 occurrence**.
- **Vì sao attempt1 KHÔNG HỢP LỆ — nhiễm tải nặng giữa lượt:**
  sampler n=114, load1 max=6,83 (64 spike ≥3,0; 49 vượt 4,0),
  RAM min=445 MB (2 mẫu <500 MB, 11 mẫu <1024 MB). Nguồn tải
  trong cửa (ps-before/after, classb): T9 sampler-autotrigger
  (pid 24528) + T9 driver-relaunch exec (12:25Z) + P4 tsc
  (2 lần `npx tsc`, xem classb) + P3 flush-pool258.py +
  **P1 rebuild dist 12:26–12:30Z (262 file birth trong W1-1 —
  xem §7.3)** + T56 ghi LIMITS/.done/paths bản đầu ~12:27Z
  (F-258-T56-16, đã tự xóa). Tải tăng dần trong lượt (load1
  mean/pass 1,18 → 6,83) — đúng lúc các luồng khác ramp-up sau
  khi D1 GO 12:20:59Z. Không phải lỗi setup (check-files đủ
  trước attempt, vite :5187 chạy, JSON 20/20, 0 pageErrs).
- **Seq (c2) của attempt1 [173, 267, 317, 342] KHÔNG vào sổ đề
  xuất** (attempt KHÔNG HỢP LỆ — chỉ lượt hợp lệ mới đếm).

### §3.2 attempt2-246141d5 — HỢP LỆ (lượt hợp lệ duy nhất)

- Cửa W1-2: 12:56:44–13:00:16Z (cửa mở poll #95, retry sau
  attempt1). JSON 3.342.632 B (20/20 lúc 12:58:12Z);
  run-attempt exit=0; poller tuyên bố HỢP LỆ 13:00:59Z
  (log flush 13:01:22Z sau khi monitor xác nhận verdict).
- tickCost total n=623 median=48,0, p90=72,0, max=146, min=28;
  hậu flip+2000ms n=459 median=49,0. tBlend gap n=508
  median=87,0, p90=110,0, max=1585. BlendTick/pass=25,4;
  rAF/pass median=36 min=32 max=40; webkit=27,2; pageErrs=[].
  Lớp B ĐẠT 5/5 (xem §5).
- Per-pass medians (20 pass): 52,5; 38,0; 39,0; 50,0; 51,0;
  40,0; 52,0; 50,5; 47,0; 44,0; 43,0; 52,5; 50,0; 40,0; 50,0;
  48,0; 56,0; 46,0; 53,0; 46,0. load1 mean/pass 1,44–1,94;
  RAM mean/pass 1.328–1.768 MB. Tương quan median~load1 r=−0,03;
  median~RAM r=−0,18 (chỉ mô tả).
- ps-before/after: chỉ còn T9 `sampler-autotrigger.py --dry-run`
  (pid 24528) + T9 driver-relaunch exec — chạy nền nhẹ, load1
  max 1,97 < 2, không vượt ngưỡng B2 (xem classb).
- (c2) 4/4 COVERED: seq 179 (tBlend=35503, delta −22 ms), 306
  (52901, −24), 463 (74436, −21), 489 (78092, +31); blendTick
  hậu-flip 377/377 trong ±500 ms của log (100,0%). P1 DUNG
  (4/4, p=0,000114523); P3-A1 DUNG (p=0,0044293); P7 DUNG
  (tre ≥+1f: 0 entry; log thừa ~100 ms). P3' ĐẠT 4/4
  (stall_truoc 6, 6, 4, 5). F6' ĐÓNG —
  skipLatest pixel-verified trên WebKit (nTick=83 ≥30;
  nhãn 100,0%, pixel-verified 100,0%).
- Labellag skippedLatest=1 (CHÍNH): (a) lag median=0f (0 ms),
  p90=2f (67 ms), max=4f (133 ms), min=−1f, ≥5f: 0; (b) |M|==1
  median=0f, max=4f, ≥5f: 0; (c) 0; (c2) 0.
  Labellag skippedLatest=0 (đối chứng): (a) median=1f, p90=3f,
  max=12f, ≥5f: 6, ≥10f: 4; (b) như (a); (c) 4, (c2) 4 —
  seq 179/306/463/489 lag 2f/1f/1f/1f.
- Lag5: (b) lag≥+5f: **6 occurrence, 1 event** (seq 231–234,
  tBlend 42599–42892, 293 ms, presented 19→28, label 17→22,
  lag max +12f, cùng M=[29]) — **toàn bộ skp=0** (đối chứng),
  không có occurrence nào skp=1. Xem §3.3.

### §3.3 Labellag (b) + lag5 (b) — chuỗi nối / đứt

- Labellag (b): **chuỗi 9 → 10** (attempt2 HỢP LỆ + sạch (b):
  |M|==1 median 0f, max 4f, ≥5f 0 — trên skippedLatest=1).
- Lag5 (b): **chuỗi 1 → 0 (ĐỨT)** (attempt2 HỢP LỆ + 6 occurrence
  ≥+5f, 1 event, toàn bộ skp=0). Tiền lệ **255** (6 occ, 1 event,
  toàn skp=0, lag max +10f — parent quyết đứt 7 → 0 trong khi
  labellag (b) vẫn nối 7 → 8): hai chuỗi (b) đo hai khía cạnh
  khác nhau — labellag (b) trên skippedLatest=1, lag5 (b) trên
  cả skp=1/0 — nên không gộp; parent quyết. Đây là cụm trễ thật
  trong nhánh đối chứng, không phải nhiễu lẻ (6 occ trong 293 ms,
  cùng 1 M=[29] — cùng M với event 255).

## §4. Sổ đề xuất + median chain

- Median chain (228 attempt quét, 61 hợp lệ — +2 attempt / +1 hợp
  lệ so với 257): verified_core n 71 → 72, mean 48,1549 →
  48,1528, min 39,0, max 60,0, over60 0. **P3' 76 → 77;
  gap GIỮ 5** (77−72=5). Script build-median-chain-258.py:
  attempt1 invalid (median 59,0, lopB!=DAT-5/5), attempt2 valid
  (median 48,0 ≤60). Ledger xcheck: khop=10/47,
  null/thieu=35, lech=2 (lệch cũ, không phải của đợt 258).
- Danh sách 0 lượt hợp lệ (139–258) nay 59 đợt: 139–144, 146,
  147, 149, 150, 154–156, 166, 173, 182, 186, 188, 190, 192–194,
  196, 199, 203, 205–209, 211, 213, 214, 216–226, 229, 230, 232,
  234, 237–239, 241, 243, 245, 246, 249, 250, 253, 256.
  (**257 và 258 RỜI khỏi danh sách — cả 2 đợt đều có 1 lượt
  hợp lệ.**)
- Distinct-seq: lượt này 4/4 DAT [179, 306, 463, 489],
  stall {179:6, 306:6, 463:4, 489:5}; seq MỚI DAT
  [179, 489]; đã thấy [306, 463]. **Sổ đề xuất 211/214 →
  213/216 distinct, occ 329/348 → 333/352**
  (ledger-258-proposed; valid_rounds_p3 73 → 74).
  Quirk kế thừa: ledger-255-proposed.json (cơ sở) có per_round
  key '256' chứa dữ liệu đợt 255 (as_of_round=256) — quirk nhãn,
  dữ liệu đúng, không sửa ledger cũ.
- Labellag (b): chuỗi 9 → 10; lag5 (b): chuỗi 1 → 0 (xem §3.3).

## §5. Lớp B + spike

- Attempt1: **64 spike load1 ≥3,0** (sampler n=114; load1
  max=6,83; **49 vượt 4,0**); RAM min=445 MB (2 mẫu <500 MB,
  11 mẫu <1024 MB). Cụm tải trùng P1 rebuild dist (12:26–12:30Z)
  + P4 tsc + T9 relaunch + P3 flush-pool + T56 ghi LIMITS
  ~12:27Z — xem §3.1.
- Attempt2: **0 spike load1 ≥3,0** (sampler n=100; load1
  max=1,97); RAM min=1.245 MB, 0/100 mẫu <1024 MB, 0 mẫu <500 MB.
- Lớp B attempt1 (classb): B1 ĐẠT (load5 cuối 2,48 ≤ 2,5);
  **B2 VI PHẠM (load1 max 6,83 > 4)**; B3 ĐẠT (không reboot —
  boot 11:42:49 cả trước/sau); B4 ĐẠT (pgrep-x=0, dpkg delta=0:
  1519→1519); **B5 VI PHẠM (RAM min 445 MB, 2 mẫu <500 MB;
  11/114 mẫu <1024 MB)**.
- Lớp B attempt2 (classb): B1 ĐẠT (load5 cuối 1,44 ≤ 2,5);
  B2 ĐẠT (load1 max 1,97 ≤ 4); B3 ĐẠT (không reboot);
  B4 ĐẠT (pgrep-x=0, ps exact-comm=0, dpkg delta=0);
  B5 ĐẠT (RAM min 1.245 MB, 0 mẫu <500 MB; 0/100 mẫu <1024 MB).
  **LỚP B ĐẠT 5/5.**
- RAM-min theo poller T4 (không phải RAM-min chính thức của
  T5/T9): min 298 MB (poll #49, 12:17:29Z, trong D1); 1/95 poll
  RAM<500; 28/95 poll RAM<1024. Sampler trong cửa attempt2:
  RAM min 1.245 MB, 0/100 mẫu <1024 MB.

## §6. Boot / POSTBOOT / Replay / pin

- Boot #224 (btime 1796730169 = 11:42:49Z, boot_id 246141d5-...).
  **CÒN SỐNG lúc T4 đóng cờ** (~13:10Z; sống ~1.834 s lúc đó).
- **Reboot #43: boot #223 CHẾT ~11:42:49Z** (uptime -s = 11:42:49Z;
  journal first entry 11:43:07Z; `uptime` lúc 11:44:08Z: "up
  1 min"; `who -b`: system boot Dec 8 11:43; boot_id mới
  246141d5-...; journal #223 ĐÃ MẤT — chỉ còn idx 0 = #224).
  **#223 sống 1.950 s (32m30s)** (11:10:19Z → 11:42:49Z;
  1796730169 − 1796728219 — KHỚP T01-258 §12 + T56-258 §1, cả hai
  xác minh độc lập). **#223 chết GIỮA đợt 258, 7 phút sau khi đợt
  mở** — giết replay #223 đang chạy (apt-get update pid 878 mới
  chạy ~7 phút) + poller/monitor T4-258 (i1) + mọi tiến trình #223;
  /tmp bị wipe theo reboot (T56-258 §1; T01-258 §12).
- **Reboot #42: boot #222 CHẾT ~11:10:19Z** (btime của #223;
  T01-258 §1–§2 + T2-258 §0 xác minh độc lập: /proc/stat btime
  1796728219 đọc 3 lần không đổi; `uptime -s` = 11:10:19Z;
  boot_id MỚI 01d82b30-...; journal chỉ idx 0 = #223).
  **#222 sống 5.351 s (1h29m11s)** (09:41:08Z → 11:10:19Z).
  #42 xảy ra SAU khi worker kiểm 11:04:50Z (boot hiện tại #222)
  và TRƯỚC khi parent đóng 257 lúc 11:19:02Z — parent đóng
  §14.2-257 trên #223 MỚI mà không biết về #42 (T01-258 §1).
  #42 là reboot THẬT (bằng chứng tiến trình chết + /tmp wipe;
  khác #38 di chuyển phiên). (m) #222 = 1 FINAL đề xuất (T2-258).
- Bằng chứng reboot #43 là THẬT (không phải di chuyển phiên như
  #38): uptime/boot_id/journal như trên + T2-258 §0 (reboot #42
  KHÔNG có triple requeue vì không run nào đang chạy lúc reboot
  — run d617361b đã SUCCEEDED 11:09:14Z, 65 s trước reboot;
  dispatch tiếp theo 11:15:32Z; vắng triple KHÔNG phủ nhận
  reboot). (m) #223 RAW = 0 (T2-258 §4 — đính chính brief ghi 1;
  không có run nào sống tại btime 11:10:19Z, tiền lệ boot #112).
- **POSTBOOT #224 = PASS** (đề xuất, CHƯA FINAL — T56-258:
  poll0 FAIL boot+1m29s → replay xong boot+14m14s (dpkg 2 →
  1.519 dòng / `8e203680`, KHÔNG repair) → verify PASS
  boot+40m37s (816 B / `66a96618`) + poll2 byte-identical +
  watcher check-only byte-identical + cờ `POSTBOOT_PASS-246141d5`
  12:23:41Z; #224 còn sống lúc nộp cờ → CHƯA FINAL-eligible).
  **POSTBOOT #222 = PASS FINAL** (T56-258 xác nhận — parent/T10
  chốt ở §14.2-258). **POSTBOOT #223 = KHÔNG PASS** (verdict
  khóa — poll0 FAIL + replay chết theo reboot #43 trước verify).
  Watcher-258 (pid 24590, spawn 12:23:41Z, END 14:35:51Z) ĐANG
  CHẠY (T56-258) — T56-259 tiếp quản.
- **Replay #222 = FULL — FINAL đề xuất** (T2-258; chuỗi FULL
  2 → 3). Replay #224: T5-258/T2-258 phán (T5-258 CHƯA NỘP lúc
  T4 đóng cờ; bracket theo T56-258: (boot+1m01s, boot+14m14s],
  dpkg 1.519/`8e203680`, cache 181, lists 32, gst 269 — KHÔNG
  repair). Replay #223: KHÔNG FULL (chỉ poll0 FAIL + replay
  chết — T56-258).
- **(m) #222 = 1 FINAL đề xuất** (T2-258; n GIỮ 114/132 →
  115/133 nếu parent chấp nhận). **(m) #223 RAW = 0** (T2-258 §4;
  #223 nay đã chết theo #43 nên FINAL-eligible — parent/T10
  phán ở §14.2-258 hoặc T2-259). **(m) #224 RAW: T2-259** (chưa
  có trong T2-258 — nộp trước #43).
  **ENOSPC #222 = UNDETERMINED — FINAL đề xuất** (T2-258).
  ENOSPC #223/#224: T2-258/T2-259 (T56-258: #224 mở 3 @11:47:45Z
  → 21 @12:23:50Z, cadence ~70 s; #223 mở 3 @11:39Z → 4 @11:44Z
  — T01-258 §3; journal mất → khả năng UNDETERMINED như
  #220/#221).
- **Pin-cuối #222 = KHÔNG GHIM — ĐỀ XUẤT FINAL** (T5-257;
  T5-258 chưa nộp — lấy từ T5-257; T9 đồng thuận CHƯA CÓ lúc
  T5 nộp). Pin #223/#224: T5-258/T9-258 (chưa nộp).
  **E-247 KHÔNG có lần ghìm mới, tổng GIỮ 11.**
- **RAM-min 257 đầy đủ = 415.120 main / 397.512 live — BẰNG
  ĐÚNG số frozen** (parent-257 đã dùng ĐỨNG NGUYÊN — T5-257 §5a).
- T4: dpkg #224: 2→1.519 trong lúc poll (replay #224 chạy;
  REPLAY_DONE 12:23:41Z theo T56-258); ổn định 1.519 trong cửa
  attempt (B4 delta 0 cả 2 attempt).

## §7. DECODE + W1 + (A)

### §7.1 (A) — KHÔNG ĐẠT (theo P3-258 §13.1/§10.7)

- 2 mẫu đơn lẻ [c idx 674, d idx 673], 0 chuỗi ≥3 → KHÔNG ĐẠT;
  chuỗi GIỮ 0. Cơ chế: khoang đói tick 1,03 s (c) / 1,03 s (d),
  playhead đóng băng ở ph 290,533; KHÔNG phải chữ ký disconnect
  254 (không playFalse, không segment cũ bị disconnect; fix bỏ
  `setTimeout` vẫn tại chỗ, md5 đã kiểm; unit G/H PASS).
  Khác 257: khoang đói NGẮN HƠN (1,03 s vs 1,56/1,93 s) dù máy
  NẶNG HƠN (load1 quanh sự kiện 1,94–3,59 vs 0,36 ở pass d-257);
  cpuBusy% vẫn vọt 85–96% quanh sự kiện — nghiêng về Chrome
  main-thread scheduling hơn tải hệ thống (P3-258 §13.1).
  Cả 2 sự kiện đều ở cùng ph 290,533 và cùng khoảng t ~24,9–26,1 s
  — cùng một vùng hold; 257 cũng đóng băng ở ph 290,533; 256 ở
  ph 290,333. **Ba đợt liên tiếp (256/257/258) sự kiện (A) đều
  xảy ra ở vùng hold này, pass c (+d ở 257/258).**
- Marker DECODE đầu (smoke S1) 11:46:30Z = +10m39s sau mở
  đợt, sau mốc 10 phút 39 s — KHÔNG SỚM. T4 không đo lại (A),
  chỉ ghi nhận phán của P3 + đối chiếu mốc thời gian (attempt1
  chạy 12:25:04–12:29:10Z; attempt2 chạy 12:56:44–13:00:16Z —
  cả 2 đều SAU khi D1 GO 12:20:59Z).

### §7.2 DECODE — quét độc lập 2 lần, KHỚP P3 từng số đếm đầu mục

- Cửa thật (P3-258 §13.1 + decode-scan258-out.txt 12:35:18Z):
  S1 [11:46:30Z, 11:49:34Z] (smoke att1 exit=0 — KHÔNG có cửa
  ABORTED); G1 15 s [11:49:34Z, 11:49:49Z];
  D1 [11:49:49Z, 12:20:59Z] (5/5 OK att1). Marker
  DECODE-MEASURING DAT 11:49:49Z; GO 12:20:59Z (31m10s).
  Ước tính trong brief (S1 ~11:50:56Z) muộn ~4 phút so với thật
  (S1 mở 11:46:30Z) do reboot #43 làm gián đoạn setup.
- Quét lần 1 (scan-windows-258.py) + quét lần 2
  (scan-windows-258-outer.py, **KHÔNG còn [:20] — in đủ mọi
  file-list**; nợ 256 đã trả): tổng file quét mtime=390.443 /
  birth=390.449 (lần 1) vs 390.471/390.471 (lần 2 — +28/+22 file
  mới sinh giữa 2 lần quét, KHÔNG file nào trong các cửa).
  Số đếm đầu mục KHỚP nhau + KHỚP P3 (trừ quy ước biên — xem
  dưới). Danh sách file lần 1 == lần 2 (diff rỗng).
- Bảng đối chiếu (T4 quét [a,b) theo mtime+birth; P3 dùng khoảng
  đóng kín + đếm union mtime/birth — các file biên):
  - S1 [11:46:30Z, 11:49:34Z): **P3 23** (P3 3 + ngoài P3 20:
    P1 7, T5 7, T7 3, T01 1, T56 1, P4 1); T4: mtime hid 14 +
    birth 17, union = 23 (P1 7 = 2 mtime + 5 birth-only; T5 7 =
    5 birth + 2 mtime-only; T7 3 = 2 mtime + 1 birth-only;
    T01 1, T56 1, P4 1, P3 3). **KHỚP.**
  - G1 [11:49:34Z, 11:49:49Z): **P3 9** (P3 7 + T5 1 + T4 1);
    T4: mtime hid 1 (P3 smoke log) + birth 2 (T4 gate0wait log,
    T5 LIMITS-DRAFT) = 3 theo [a,b) + 6 file biên ở 11:49:49Z
    (P3: probe long log, early-rate258.log, driver-258.log,
    driver-258-nohup.out, early-rate-watcher258-nohup.out,
    orchestrator258.log mtime — P3 tính cả G1+D1, T4 chỉ D1)
    = 9. **KHỚP. 0 F** (tiền lệ 254/255).
  - D1 [11:49:49Z, 12:20:59Z): **P3 17** (P3 15 + T5 2);
    T4: mtime hid 14 + birth 16, union = 17 (P3 15 + T5 2).
    **KHỚP. 0 F ngoài P3.**
  - repo-1: **0 file** trong S1/D1 theo quét T4 (cả 2 lần) —
    NHƯNG quét bỏ sót dist rebuild 11:47:04Z trong S1 (xem dưới).
- T4 tự thân (`find round258-t4 -newermt`): S1: **0**;
  G1: **1** (postboot-t4-258-gate0wait-i3-12.log, birth+mtime
  11:49:36Z — poll #12 chạy check-only trong khe marker tắt
  giữa S1 GO 11:49:34Z và D1 DAT 11:49:49Z; poller thấy
  decode-flag=0 nên chạy đúng luật; P3 tính file này vào G1,
  G1 0 F theo tiền lệ); D1: **0**.
  Poller 0 lần ghi file trong S1/D1 (log đệm trong bộ nhớ khi
  marker bật; flush sau khi marker sạch — §1).
- **Quét bỏ sót dist rebuild 11:47:04Z trong S1** (P3 §13.3):
  P1 run A rebuild dist lúc 11:47:04Z GIỮA smoke (dist/ mtime
  11:47:04.754; P1 log merge/compare/exptraj/compare-seek/
  probe-runA-main 11:47:05–11:47:07Z — tất cả trong S1, đã đếm
  trong 23 file S1); smoke JSON `bundleAfter =
  ["index-DADCQ5Ks.js"]` (bundle TIME 6d3aec53, flip từ frame-2
  CRvYlVlt 5f134995). P1 rebuild LẠI dist 12:26–12:30Z làm
  birth/mtime của dist bị ghi đè TRƯỚC khi quét 12:35Z của P3
  và quét 13:0xZ của T4 chạy — nên cả 2 quét đều không thấy
  dist 11:47:04Z trong repo-1. **Quét đồng thời của P3 làm
  bằng chứng** (tiền lệ (h)-254/(3)-255; nợ 256 đã trả: lần này
  quét của T4 KHỚP P3 nên không cần dùng làm bằng chứng thay
  thế, chỉ đối chiếu + ghi nhận điểm bỏ sót).
- **Đề xuất DECODE 101 → 107** (6 F: 1 F mỗi nhóm có file
  trong S1 — P1, T5, T7, T01, T56, P4; D1 không thêm nhóm mới;
  G1 0 F theo tiền lệ — P3 đề xuất, parent phán). T4 CHỈ GHI
  NHẬN, không tự gán F-number (P3 cũng không gán — parent/T10
  phán).

### §7.3 W1 — 2 cửa, CẢ 2 CÓ SỰ KIỆN

- Cửa W1-1 [12:25:04Z, 12:29:10Z] (attempt1): **CÓ SỰ KIỆN —
  267 file birth ngoài T4 + 10 file mtime ngoài T4**:
  - Birth (ngoài T4): **P1 262 file** — toàn bộ `repo-1/apps/
    web/dist/**` (rebuild dist 12:26–12:30Z; mẫu birth:
    index.html 12:26:27Z, sw.js 12:26:24Z, assets/
    index-Cx8dFzfR.css 12:26:27Z — đều trong W1-1) +
    **T9 5 file** (driver-nohup3.out, ram-sampler-257FULL-
    pre4210.log, live-257FULL-pre4210.log, t9-258-pin222-
    framingB.py, t9-258-pin222-framingB.out).
  - Mtime (ngoài T4, excl. round258-t4): **T9 7 file**
    (START.txt, t9-258-driver-relaunch.sh + 5 file birth trên)
    + **P2 1 file** (pan258-b-run.log) + **P1 1 file**
    (run258.sh) + **T56 1 file** (replay-watch-258.sh).
  - **T56 3 file birth KHÔNG còn trên đĩa** (LIMITS/.done/paths
    bản đầu ~12:27Z — F-258-T56-16: T56 tự xóa 12:28:08Z + làm
    lại sau GO; quét muộn của T4 không thấy được — ghi nhận
    theo tự báo của T56).
  - repo-1 (mtime): 0 — NHƯNG birth repo-1 = 262 file dist
    (xem trên).
- Hậu quả đối với phép đo yên W1-1: attempt1 đã KHÔNG HỢP LỆ
  (B2+B5 — xem §3.1/§5); không tách riêng được phần đóng góp
  của W1-1 (P1 rebuild dist + T9 relaunch + P4 tsc + T56 ghi
  file) so với tải chung. T56-258 hỏi rõ: "T4-258 đánh giá
  attempt1 có bị ảnh hưởng bởi 3 lần ghi của T56-258 lúc
  ~12:27Z không" — trả lời: 3 lần ghi (~32 KB + 0 B + 35 B)
  là tải ghi nhỏ, KHÔNG phải nguyên nhân chính; nguyên nhân
  chính là tải CPU/RAM tổng hợp (load1 max 6,83, 64 spike ≥3;
  RAM min 445 MB) — trong đó P1 rebuild dist là thành phần
  nặng nhất trong cửa.
- Cửa W1-2 [12:56:44Z, 13:00:16Z] (attempt2): **CÓ SỰ KIỆN —
  8 file birth ngoài T4 + 9 file mtime ngoài T4**:
  - Birth (ngoài T4): **P1 8 file** (exptraj-runB-stdout.log,
    3 file .cmp png headed-parity-runB, compare-258-p1-
    results.json, exp-traj258-results.json, compare-seek-runB-
    stdout.log, run-C.log).
  - Mtime (ngoài T4, excl. round258-t4): **P2-postfix 1 file**
    (render258pf-run.log) + **P1 8 file** (run-B.log +
    compare-runB-stdout.log + 6 file trùng birth trên).
  - repo-1: 0 (cả mtime lẫn birth).
- Hậu quả đối với phép đo yên W1-2: **0** (attempt2 exit 0,
  20/20, lớp B 5/5, median 48,0 HỢP LỆ).
- **F-258-T4-1 (mới, W1-1, P1+P2+T56+T9)** — parent phán mức độ
  (tiền lệ F-257-T4-2: F NHẸ; lần này P1 rebuild toàn bộ dist
  trong cửa — nặng hơn 257, parent xem xét mức độ).
  **F-258-T4-2 (mới, W1-2, P1+P2-postfix)** — parent phán mức độ
  (tiền lệ F-257-T4-2: F NHẸ). Chuỗi 0-vi-phạm GIỮ 0 (đề xuất).
- T56-258 cũng ghi: watcher-258 bỏ qua 8 dòng poll trong cửa
  W1-1 theo luật (W1-SKIP-SUMMARY 12:29:14Z).

## §8. (m) handoff — số các luồng đã nộp lúc T4 đóng cờ (~13:10Z)

- **P3-258** (54.779 B / md5 8a38f720): (A) KHÔNG ĐẠT (2 mẫu
  c 674/d 673; chuỗi GIỮ 0); sampler v2 KHÔNG CHẠY (early-rate
  0/16 — watcher tính đúng; chuỗi BẬT GIỮ 0); driver 5/5 OK
  att1; smoke att1 exit=0; suite 148/148 PASS; drift S2 TỆ HƠN
  (máy bận là nguyên nhân dẫn đầu); N11b +3 điểm mới
  (a 2,289 s; b 2,230 s; d 2,097 s), n 72 → 75; J live ph1
  28/28, 0 trượt; flush ≥6 s ph1 0/33, mọi pha 0/48;
  holdLoopRestart driver 2 (c 1, d 1 — lần 2 liên tiếp > 0);
  PFR 0 record cả 6 pass; re-decode ph2 n=207 (med 1,920 ms,
  mean 2,498 ms, max 11,486 ms); DECODE 101 → 107 đề xuất
  (6 F: P1/T5/T7/T01/T56/P4); marker không sớm; bundle
  flip CRvYlVlt → DADCQ5Ks giữa smoke (xem §7.2/§13.3).
- **T8-258** (25.139 B / md5 82284ba8): **O8 FULL PASS trên
  bundle cuối frame-2** — webkit 21/21 ×2 + chromium 21/21
  (12:46:25–12:49:29Z); bundle 5f134995 (`index-CRvYlVlt.js`,
  1.811.983 B, P1-258 run B, MODE frame); md5 kiểm 5 lần quanh
  cửa O8 đều giống hệt; P1 KHÔNG rebuild trong lúc O8 chạy;
  **chuỗi O8 FULL PASS 7 → 8 đề xuất** (pass 257 trên bundle
  TIME không tính — lần này bundle đo LÀ bundle cuối sẽ giao).
  Caveat: P1-258 CHƯA NỘP khi O8 chạy (run B probe MAIN đang
  chạy) — T8 ghi rõ tiền đề, parent quyết.
- **T01-258**: survey #223 **12/12** + survey #224 **12/12**
  (sau reboot #43, §12); đề xuất marker **147 → 149** (chỉ
  +#223, +#224); **GAP §185 ĐÃ APPEND 11:42:38Z** (trên #223,
  11 s trước reboot #43; GAP còn nguyên sau #43, 2.149.814 B /
  `9a606af9`, 3.418 dòng); #222 KHÔNG cộng (chưa từng survey
  12/12).
- **T1-258**: T1 KHÔNG phán CA nào trong đợt này (theo bàn
  giao); CA #89 thuộc parent; trio cf NULL — KHÔNG đếm vào
  sub-60, KHÔNG vào CA/F-218/(c2).
- **T2-258** (nộp 11:44Z — TRƯỚC khi biết reboot #43):
  **reboot #42 LÀ REBOOT THẬT** (bằng chứng độc lập: uptime
  -s 11:10:19Z, boot_id mới, journal chỉ còn idx 0 = #223);
  **(m) #222 = 1 FINAL đề xuất** (n 114/132 → 115/133);
  **(m) #223 RAW = 0** (đính chính brief ghi 1; đo được 0);
  **ENOSPC #222 = UNDETERMINED FINAL đề xuất**;
  **Replay #222 = FULL FINAL đề xuất** (chuỗi FULL 2 → 3);
  (m) #56 attempt 96 = +0 (tổng GIỮ 222); Evidence #119 = 0/6;
  Blind #96 không hole mới; EPERM #172 sóng vẫn tắt; Hole #52
  không hole mới; DECODE tự quét (repo-1 = 0 mọi cửa — theo
  quét của T2; điểm bỏ sót dist rebuild xem §7.2).
- **T56-258** (35.199 B): POSTBOOT #224 PASS đề xuất CHƯA FINAL;
  POSTBOOT #222 PASS FINAL (xác nhận); POSTBOOT #223 KHÔNG PASS
  (khóa); STALE 22 → 23 (orphan mới t8-round257 10:36:07Z port
  5560, do reboot #42); prune 127 (0 xóa, queue GIỮ 62, tồn đọng GIỮ 35); watcher-258 pid 24590 ĐANG CHẠY; 3 file sinh
  trong cửa W1 đã TỰ XÓA + làm lại sau GO (F-258-T56-16);
  0 vi phạm gate repo-1 (trừ F-258-T56-8/10/16 đã tự báo).
- **T7-258**: CA #89 KHÔNG TÍNH (parent đã quyết — run
  d617361b SUCCEEDED cf 50 s); CA #90 CHƯA PHÁN; họ CA GIỮ 57;
  F-218 GIỮ 42 (case #42 = d617361b ADOPTED ở (h)-257 — KHÔNG
  phải đề xuất mới); OUTAGE KHÔNG MỚI; backfill VẪN REVERT;
  F-219 "≤" THẮNG — MÔ HÌNH MIN VỠ; REBOOT #43 GIỮA ĐỢT.
- **Chưa nộp lúc T4 đóng cờ: P1, P2, P4, T5, T9** (+ T10
  closer). T10 lấy số từ LIMITS của họ khi có (tiền lệ 257:
  T4 nộp khi P1/P2/P4/T8/T9 còn pending).
- (q) đề xuất: **T10-258 = 49, parent-258 = 50**
  (parent-257 = 49; +1 T10, +1 parent theo lệ).

## §9. F-numbers (T4-258)

- **F-258-T4-1 (MỚI — W1-1, P1+P2+T56+T9)**: P1 rebuild toàn bộ
  dist 12:26–12:30Z (262 file birth trong repo-1) + run258.sh
  (mtime); P2 1 file (pan258-b-run.log, mtime); T56 1 file mtime
  (replay-watch-258.sh) + 3 file birth (LIMITS/.done/paths bản
  đầu ~12:27Z — đã TỰ XÓA 12:28:08Z, xem F-258-T56-16); T9 7
  file mtime / 5 file birth (driver-relaunch + sampler logs).
  Hậu quả: attempt1 đã KHÔNG HỢP LỆ (B2+B5) — không tách riêng
  phần đóng góp của W1-1; P1 rebuild dist là nguồn nhiễm tải lớn
  nhất trong cửa. Parent phán mức độ (tiền lệ F-257-T4-2 là F
  NHẸ — lần này nặng hơn 257 vì P1 rebuild toàn bộ dist trong
  cửa, parent xem xét mức độ).
- **F-258-T4-2 (MỚI — W1-2, P1+P2-postfix)**: P1 9 file
  (exptraj-runB-stdout.log, 3 file .cmp png, compare-258-p1-
  results.json, exp-traj258-results.json, compare-seek-runB-
  stdout.log, run-C.log, run-B.log) + P2-postfix 1 file
  (render258pf-run.log). Hậu quả: 0 đối với phép đo yên
  (attempt2 HỢP LỆ, lớp B 5/5). Parent phán mức độ (tiền lệ
  F-257-T4-2: F NHẸ).
- **DECODE**: T4 CHỈ GHI NHẬN (P3 đề xuất 101 → 107, 6 nhóm;
  parent/T10 phán số F). T4 có 1 file trong G1 (gate0wait-i3-
  12.log) — **0 F** theo tiền lệ G1 254/255 (file sinh trong khe
  marker tắt, poller thấy decode-flag=0).
- **F-257-T4-1 (analyzer rơi vào S1 do race wait_markers_clear):
  KHÔNG tái diễn** — run-analyzers-258 kiểm marker trước MỖI
  lần ghi, 0 file T4 trong S1/D1 (xem §12).
- **F-257-T4-2 (W1-1 đợt 257)**: dạng khác tái diễn ở cả 2 cửa
  W1 đợt 258 (F-258-T4-1/-2). **F-257-T4-1 KHÔNG tái diễn.**

## §10. Trạng thái nộp cờ (lúc T4 đóng cờ ~13:10Z)

- **Đã nộp:** T1, T2, T7, T8, T56, P3, T01 — 7/12 luồng.
- **Chưa nộp:** P1, P2, P4, T5, T9 (+ T10 closer) — 5/12 luồng.
  T10 lấy số từ LIMITS của họ khi có (tiền lệ 257).
- T4 nộp 3 cờ (xem §13): LIMITS + .done (0 B) + paths-loop.
- Kit T4: `~/workspace/goals/capcut-clone-video-editor/
  hidden_files/round258-t4/` (dựng từ kit 257; scripts đã đổi
  257→258, deadline poller 13:30Z, phase-split end 11:45:51Z,
  T5 flag fallback round257-t56; T5 flag fallback KHÔNG CÓ TÁC
  DỤNG — poller kiểm `POSTBOOT_PASS` không hậu tố, cả 2 đường
  đều không tồn tại trong đợt này, xem §11(5)).

## §11. Cập nhật neo (cho đợt 259 — parent/T10 quyết FINAL)

1. **Yên #124 (đợt 259): P3' = 77; chuỗi 0-valid = 0;
   chuỗi lượt hợp lệ = 2; gap = 5** (verified_core n 72,
   mean 48,1528). Sổ đề xuất 213/216 distinct, occ 333/352
   (ledger-258-proposed; valid_rounds_p3 74).
2. **Labellag (b): chuỗi 10. Lag5 (b): chuỗi 0** (đứt ở 258).
3. **DECODE: neo 107** (đề xuất, parent phán ở §14.2-258).
4. **W1: chuỗi 0-vi-phạm GIỮ 0.** F-258-T4-1/-2 mới — parent
   phán mức độ.
5. **Gate0 poller — CẢNH BÁO**: T4-check-only là fallback duy
   nhất trong suốt đợt 258 (cờ T5 `POSTBOOT_PASS-246141d5` ghi
   12:23:41Z với tên file khác — poller không kiểm đường này;
   fallback round257-t56/POSTBOOT_PASS cũng không tồn tại).
   T10-258/P3-259/T5-259: thống nhất lại đường cờ T5 cho poller
   (quyết-143-j: T4-check-only là dự phòng hợp lệ khi T5 chưa
   ghi; poller mở cửa nhờ check-only PASS lần đầu ở poll #57).
6. **(A): chuỗi GIỮ 0; sampler v2: chuỗi BẬT GIỮ 0** (v2 KHÔNG
   CHẠY 4 đợt liên tiếp 255/256/257/258 — P3-258 §13.1;
   early-rate 0/16 watcher tính đúng).
7. **POSTBOOT #224 = PASS đề xuất CHƯA FINAL** (T56-258;
   #224 còn sống). **POSTBOOT #222 = PASS FINAL** (xác nhận).
   **POSTBOOT #223 = KHÔNG PASS** (khóa). **Marker 147 → 149
   đề xuất.** **STALE 22 → 23 đề xuất** (orphan t8-round257
   do reboot #42). **Replay #222 = FULL FINAL đề xuất**
   (chuỗi FULL 2 → 3). **(m) #222 = 1 FINAL đề xuất**
   (n 114/132 → 115/133); **(m) #223 RAW = 0** (FINAL-eligible
   vì #223 đã chết); **(m) #224 RAW: T2-259**.
   **ENOSPC #222 = UNDETERMINED FINAL đề xuất.**
   **Pin-cuối #222 = KHÔNG GHIM đề xuất FINAL** (T5-257).
   **E-247 GIỮ 11.**
8. **Reboot #42 (#222→#223, 11:10:19Z) + reboot #43 (#223→
   #224, ~11:42:49Z)** — cả 2 đều THẬT (xem §6/§12).
   **#223 sống 1.950 s; #222 sống 5.351 s.**
9. **O8: chuỗi FULL PASS 7 → 8 đề xuất** (T8-258: pass trên
   bundle cuối frame-2 thật 5f134995 — khác 257 chạy trên
   bundle TIME). **(q) đề xuất: T10-258 = 49, parent-258 = 50.**
10. **Sổ đề xuất: 213/216 distinct, occ 333/352** (2 seq mới
    DAT [179, 489]; đã thấy [306, 463]).
11. **(m) #223/#224 + Replay #223/#224 + ENOSPC #223/#224 +
    POSTBOOT #224 FINAL + pin #223/#224: T2-259/T5-259**
    (chưa có lúc T4 đóng cờ).

## §12. Bổ sung — reboot #43 giữa đợt + sửa run-analyzers-258.sh

1. **Reboot #43 (#223→#224, ~11:42:49Z)** — 7 phút sau mở đợt,
   sau khi poller resume, TRƯỚC mọi attempt (poll #1–#4 trên
   #223, chưa attempt nào chạy). Không mất phép đo nào (chưa
   attempt nào chạy); chỉ khởi động lại poller bằng
   POLL_RESUME=4/POLL_INST=i3 lúc 11:44:19Z trên #224 +
   monitor-258.sh (POLL_RESUME=4/POLL_INST=i3). Poller +
   monitor đã thoát đúng sau verdict (monitor log 13:01:22Z
   "poller da thoat CO VERDICT"). Mọi bằng chứng trên
   /home/hatch còn nguyên (journal #223 mất nhưng T2-258/T01-
   258 đã ghi đủ số liệu trước khi reboot; T56-258 §1 xác nhận
   /tmp wipe + dpkg 2→1.519 sau replay #224). Claim "không
   reboot" của T2-258 (nộp 11:44Z) nay lỗi thời về #43 —
   T2-258 chỉ phán (m)/ENOSPC/Replay #222 + #223 RAW (chưa
   FINAL-eligible lúc đó); (m) #223 FINAL + (m) #224 RAW thuộc
   T2-259 (xem §6/§11(7)).
2. **Sửa run-analyzers-258.sh (bài học F-257-T4-1)**: đã thêm
   `wait_clear()` kiểm `gate258.sh` TRƯỚC MỖI lần ghi analyzer
   (check-classb, c2drawlog, labellag, skiplatest, lag5,
   tickcost, wallbands, perpass, c2coverage, stall, p1p3p7,
   coverage-check, COVERAGE-0 marker) — tối đa 900 s mỗi lần,
   log rõ nếu timeout thì ghi tiếp + tự báo. Đợt 258: không lần
   nào phải chờ (marker sạch khi analyzer chạy sau GO của W1-2);
   **0 file T4 rơi vào S1/D1/W1 ngoài các file đo của chính
   attempt** (đều trong kit-dir round258-t4, đúng luật).
3. **Lỗi thao tác của T4 khi sửa scan script** (bài học cho
   đợt 259): regex `re.sub` với `re.S` đã ăn mất phần còn lại
   của 3 script quét (scan-windows-258.py/-outer.py/-w1.py) —
   phát hiện vì script chạy rc=0 nhưng in rỗng; đã khôi phục
   từ bản gốc round257-t4 và sửa WINS bằng regex `^...$` với
   `re.M` (không `re.S`). Sau khôi phục phải sửa thêm filter
   `round257-t4` → `round258-t4` trong scan (lần quét đầu dùng
   filter sai đã chạy lại đúng). Lần quét 2 (outer) KHÔNG dùng
   `[:20]`, in đủ mọi file-list — nợ 256 đã trả.
4. **Lag5 (b) đứt chuỗi lần 2 theo cùng mẫu 255** (6 occ,
   1 event, toàn skp=0) trong khi labellag (b) vẫn sạch — hai
   chuỗi đo hai khía cạnh khác nhau, không gộp; parent quyết
   (xem §3.3).
5. **O8-258 chạy trên bundle cuối frame-2 thật** (khác 257
   chạy trên bundle TIME) — chuỗi O8 có thể nâng 7 → 8 nếu
   parent chấp nhận tiền đề của T8 (md5 xác minh 5 lần, P1
   không rebuild trong lúc O8 chạy; caveat P1-258 chưa nộp
   khi O8 chạy — xem §8).

## §13. Bổ sung — W1/dist rebuild + cờ nộp

1. **P1 rebuild dist 12:26–12:30Z trong cửa W1-1** (262 file
   birth) là nguồn nhiễm tải lớn nhất của attempt1 (load1 leo
   0,74→6,83 trong cửa; 9 pass đầu median 86,5–111,0). P1-258
   CHƯA NỘP lúc T4 đóng cờ — T10 lấy số từ LIMITS P1 khi có
   (tiền lệ 256/257: T10 lấy số từ LIMITS của họ khi có).
2. **T56 3 file birth trong W1-1 đã TỰ XÓA + làm lại sau GO**
   (F-258-T56-16) — T4 không thấy được vì quét muộn; ghi nhận
   theo tự báo của T56 (xem §7.3).
3. **Cờ nộp T4-258:**
   - `docs/PHASE9_ROUND258_T4_LIMITS.md` — (xem kích thước/md5
     trong báo cáo cuối của T4 cho parent — file tự tham chiếu
     md5 của chính nó nên không ghi số vào trong file)
   - `docs/PHASE9_ROUND258_T4_LIMITS.md.done` — 0 B
   - `~/workspace/repo-1-push/paths-loop/phase9-round258-t4.txt`
     — NUL-delimited, trailing NUL, chỉ 2 entry text
     (LIMITS + .done)
4. **KHÔNG PUSH. Chỉ stage.** Aggregate §14.2-258 thuộc T10.

## §14. BỔ SUNG — REBOOT #43 GIỮA ĐỢT 258 (ghi theo xác minh độc lập của T7-258)

- **Reboot #43: boot #223 CHẾT ~11:42:49Z; boot mới #224,
  btime 1796730169** (boot_id `246141d5-b95c-43b6-84c9-afc1d1fd7c54`).
  **Đợt 258 nay chạy trên #224.** Xác minh độc lập: T7-258
  (§1/§4, đọc lại ~11:46Z: boot #224 btime 1796730169, boot_id
  246141d5-…, journal idx 0); T01-258 §12 + T56-258 §1 xác nhận
  cùng số (btime 1796730169 − btime #223 1796728219 = **#223
  sống 1.950 s**). T4 tự kiểm lúc 13:13:45Z: `/proc/stat` btime
  vẫn 1796730169, `uptime -s` = 11:42:49Z — #224 vẫn sống.
- **Attempt nào chết theo #43: KHÔNG CÓ.** Trước #43 chỉ có
  poll #1–#4 của poller (instance i1, boot 01d82b30, btime
  11:10:19Z; poll #4 cuối 11:43:28Z — 21 s sau khi #223 chết,
  poller chết theo reboot ngay sau đó). **Chưa attempt yên nào
  chạy lúc #43** (attempt1-246141d5 bắt đầu 12:25:04Z,
  attempt2-246141d5 bắt đầu 12:56:44Z — cả 2 đều trên #224,
  xem marker + attempt-done + chain-t4.log).
- **Quyết chạy lại/không (quy tắc đứng — tiền lệ T4-257 §13):
  KHÔNG chạy lại attempt nào** — vì không có attempt nào hoàn
  tất và HỢP LỆ trước #43, cũng không có attempt nào đang chạy
  dở lúc #43. Cả 2 attempt của đợt đều chạy trọn vẹn trên #224
  sau reboot (attempt1 invalid B2+B5, attempt2 HỢP LỆ median
  48,0 — xem §3). Không áp dụng trường hợp "chạy lại attempt
  đang chạy dở".
- **Poller/monitor chết theo reboot, đã khởi động lại:**
  poller i1 chết ~11:43Z (sau poll #4); khởi động lại
  **11:44:19Z bằng POLL_RESUME=4 / POLL_INST=i3** trên #224
  (poll #5 đầu tiên 11:44:19Z, boot=246141d5, btime
  11:42:49Z; dòng start poll-t4.log:11 ghi rõ boot mới +
  deadline 13:30:00Z). Monitor-258.sh khởi động lại cùng lúc.
  Poller + monitor đã thoát đúng sau verdict (monitor log
  13:01:22Z "poller da thoat CO VERDICT"; poller tuyên bố
  LUOT HOP LE 13:00:59Z).
- **Marker W1/DECODE kiểm lại sau reboot trước khi đo tiếp:**
  - DECODE: poller thấy decode-flag=1 từ poll #8 (11:46:35Z)
    — S1 [11:46:30Z, 11:49:34Z] + G1 15 s + D1 [11:49:49Z,
    12:20:59Z] (P3-258 §13.1); marker DECODE-MEASURING DAT
    11:49:49Z, GO 12:20:59Z. Poller đệm log trong bộ nhớ khi
    marker bật, flush sau GO (xem §1/§7.2).
  - W1: cửa W1-1 mở 12:25:04Z (poll #59) + W1-2 mở 12:56:44Z
    (poll #95); marker W1-ACTIVE xóa 12:29:10Z / 13:00:16Z
    (chain-t4.log:469/1032). Gate258 kiểm lại lúc T4 đóng cờ
    (13:09:28Z) + lúc ghi bổ sung này (13:13:45Z): **CLEAR
    6/6** cả 2 lần.
  - Không có lần ghi nào của T4 vào repo-1 trong cửa DECODE
    (S1 0 + D1 0 file T4; G1 1 file gate0wait trong khe marker
    tắt — xem §7.2).
- **Hạn cứng KHÔNG ĐỔI: 14:35:51Z.** T4 đóng cờ ~13:13Z
  (trước hạn nộp sớm ~13:35:51Z); bổ sung này ghi ~13:14Z.
- **Lưu ý cho T10-258:** (m) #223 RAW = 0 của T2-258 nay
  FINAL-eligible vì #223 đã chết theo #43 (parent/T10 phán ở
  §14.2-258 hoặc T2-259 — xem §6/§11(7)).
