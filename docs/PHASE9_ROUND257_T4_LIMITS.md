# PHASE9 ROUND257 — T4 (YÊN #122) LIMITS

- Đợt 257 = đợt thứ 65 thực chạy theo hướng mới (user 25/11/2026).
- Mở đợt (cron): 08:35:51Z 08/12/2026 (15:35:51 +07). Hạn cứng: 11:35:51Z.
  Hạn nộp sớm: ~10:35:51Z. T4 đóng cờ: ~09:46Z.
- Boot đo: **#221** (btime 1796715626 = 07:40:26Z,
  boot_id `f881ee35-0a9c-43a0-89a6-27e500ad62c3`).
- **REBOOT #41 XẢY RA TRONG ĐỢT** (xem §6): #221 → #222 lúc ~09:41:08Z,
  SAU khi mọi phép đo xong (attempt1 T4 xong 08:51:18Z, driver P3 GO
  09:19:34Z, GAP §184 append 09:21Z), TRƯỚC khi T10 đóng đợt.
  #221 sống 7.242 s (2h00m42s). Máy mới #222
  (boot_id `3cd0cb61-0e3c-49c0-b450-638e5da2077b`) lên 09:41:08Z;
  mọi tiến trình chạy lúc đó chết hết (watcher T56-257, sampler T9,
  vòng lặp T8, poller/monitor T4 — poller/monitor T4 đã tự thoát trước
  09:24:15Z nên không bị ảnh hưởng); các agent P1/P2/T9 đã khởi động lại
  công việc trên #222 từ 09:43–09:45Z (xem §8).
- Neo parent-256 (đã xác minh trên đĩa lúc mở đợt, 08:39Z):
  agg-256 = 102.606 B / md5 730ab427, **ĐỢT SẠCH #37**,
  **(q) parent-256 = 47** (T10-256 = 46 — đính chính bài học (n)(2)-256:
  T4-256 ghi "(q) T10-256 = 45" là SAI 1); r256 = 14/38/38/35;
  204–256 = 663/2.979/2.796/2.752. P3' 75; verified_core n 70,
  mean 48,1429; gap 5; sổ đề xuất 208/211 distinct, occ 324/343;
  labellag (b) chuỗi 8; lag5 (b) chuỗi 0; DECODE 99; W1 chuỗi 0;
  (A) chuỗi 0; Marker 146; n (m) 113/131; F-218 41; ENOSPC chuỗi 122;
  Replay FULL chuỗi 0; E-247 11; O8 FULL PASS chuỗi 7;
  84l10-clean chuỗi 9; OUTAGE 23; STALE 21.
- Bối cảnh 256: yên #121 có 0 lượt hợp lệ (attempt1 duy nhất
  median 62,0 > 60, fail-closed F-146-T4-1 — nguyên nhân là median,
  KHÔNG phải W1-1); chuỗi lượt hợp lệ 2 → 0 (ĐỨT); chuỗi 0-valid
  58 → 59 đợt.

## §0. Verdict đề xuất (parent quyết FINAL ở §14.2-257)

- **Yên #122: 1 LƯỢT HỢP LỆ — attempt1-f881ee35 duy nhất** (exit 0,
  20/20, lớp B ĐẠT 5/5, tickCost median **49,0 ms ≤ 60**). Ngân sách
  dùng 1/3 (2 retry chưa dùng — poller thoát sau lượt hợp lệ).
  Lần đầu tiên kể từ đợt 255 có đợt 1 lượt hợp lệ (256: 0 lượt).
- **P3' 75 → 76** (verified_core n 70 → 71, mean 48,1429 → 48,1549;
  gap GIỮ 5).
- **Sổ đề xuất 208/211 → 211/214 distinct, occ 324/343 → 329/348.**
- **Labellag (b): chuỗi 8 → 9. Lag5 (b): chuỗi 0 → 1.**
- **Chuỗi lượt hợp lệ 0 → 1** (sau đợt 256 0 lượt);
  **chuỗi 0-valid 59 → 0** (ĐỨT — đợt 257 có lượt hợp lệ).
- **W1: 1 cửa — CÓ SỰ KIỆN (W1-1):** P2 4 file + P3 7 file (birth)
  trong cửa attempt1; repo-1 0; hậu quả 0 đối với phép đo yên
  (attempt1 vẫn HỢP LỆ); smoke attempt 1 của P3 bị chặn (exit 3) +
  driver bị kill — hậu quả thuộc P3, P3 tự ghi §13.2.
  **F-257-T4-2 mới** (W1-1, P2+P3). Chuỗi 0-vi-phạm GIỮ 0 (đề xuất).
- **(A) KHÔNG ĐẠT** (P3-257: 2 mẫu đơn lẻ pass c/d; chuỗi GIỮ 0).
- **DECODE: neo 99 → 101 đề xuất** (2 F: F-257-T4-1, F-257-P1-1 —
  P3 đề xuất, parent phán). T4: ABORTED 2 file + S1 9 file; D1 0;
  G1 0; repo-1 0.
- **POSTBOOT #221 = PASS** (đề xuất — T56-257; #221 đã chết do
  reboot #41 nên parent/T10 có thể phán FINAL). POSTBOOT #220 =
  PASS FINAL. Replay #220 = FULL đề xuất FINAL (T5-257;
  chuỗi FULL 0 → 1). Replay #221 = FULL đề xuất FINAL
  (T2-257; chuỗi FULL 1 → 2 nếu #220 FULL FINAL). ENOSPC #220 +
  #221 = UNDETERMINED đề xuất FINAL (T2-257; chuỗi 122 → 124;
  set 67 → 69; consecutive 57 → 59). **(m) #220 = 1 FINAL đề
  xuất; (m) #221 = 1 FINAL đề xuất (T2-257)** (n 113/131 →
  114/132). (m) #222 RAW = 1 (T2-257; T2-258 phán FINAL).
  Pin #220 KHÔNG GHIM đề xuất FINAL. E-247 GIỮ 11.
  RAM-min 256 đầy đủ = frozen (415.120/397.512). Marker 146 → 147
  đề xuất (T01). STALE 21 → 22 đề xuất (T56-257; reboot #41 có thể
  thêm orphan — T56-258 đếm).
- **REBOOT #41 (#221→#222) ~09:41:08Z** — trong đợt 257, sau đo,
  trước đóng (xem §6). Các claim "không reboot trong đợt 257" của
  P3-257/T7-257 (viết trước 09:41Z) nay đã LỖI THỜI — parent/T10 ghi
  nhận reboot #41.
- **(q) đề xuất: T10-257 = 48, parent-257 = 49**
  (parent-256 = 47; +1 T10, +1 parent theo lệ).

## §1. Poll — 10 poll thật (1 test + 9), 1 instance, KHÔNG resume

- Poll test (POLL_TEST=1, log riêng poll-test-257.log, KHÔNG tính
  vào 9): 08:41:05Z, boot=f881ee35 (#221), load1=3,99, load5=2,80,
  RAM=3.342 MB, blockers=0, apt=1, dpkg_lines=1.679,
  gate0=khong-dat, check-only BỎ QUA (khe tách-pha, trước 08:45:51Z).
- Poll #1–#9 (instance i1 duy nhất, boot #221) 08:41:12–08:47:14Z,
  KHÔNG resume (không reboot nào trong lúc poll; không reboot nào
  trong đợt 257 cho tới 09:41:08Z).
- i1 (#221, 9 poll): RAM min 2.758 / max 3.441 MB; ≥1024: 9/9;
  500–1023: 0/9; <500: 0/9. load1<2: 3/9 (#6, #8, #9);
  load5<2: 1/9 (#9). blockers>0: 0 poll. apt>0: 1 poll (#1,
  aptx=1). gate0: T5=0, khong-dat=7, T4-check-only=2 (#8, #9).
  lock: khong=9. dpkg 1.679→1.786.
- Toàn phiên (10 poll thật): RAM min 2.758 MB (poll #6,
  08:44:59Z); 0 poll RAM<500. **1/10 poll đồng thời load1<2 +
  load5<2 + RAM≥1024 — chỉ #9 mở cửa** (blockers=0 + gate0
  T4-check-only pb_age=0 + apt=0 + tree YES + decode-flag 0).
- Blocker: KHÔNG có (blockers=0 cả 9 poll; legacy grep 2 ở poll #1,
  1 ở poll #2 — chỉ là chuỗi con trong lệnh của luồng khác, không
  tính theo comm-based).
- gate0: cờ T5 cho #221 KHÔNG CÓ ở đường poller kiểm trong suốt
  9 poll (round257-t56/POSTBOOT_PASS chưa tồn tại; fallback
  round256-t56/POSTBOOT_PASS là của #220 — "cu(mtime-cu)").
  Cờ thật POSTBOOT_PASS-f881ee35 do T56-256b ghi 08:43:40Z nằm ở
  round256-t56b/ (tên file khác, poller không kiểm đường này) —
  gate0 mở bằng check-only dự phòng của T4 (quyết (j)-143).
  Check-only: 7 lần BỎ QUA (khe tách-pha P2 trước 08:45:51Z) +
  2 lần chạy (#8 08:46:29Z, #9 08:47:14Z — cả 2 PASS, PB=0,
  pb_age=0). 0 lần FAIL. pb_age max 7 (poll #7).
- DECODE theo poller: KHÔNG CÓ poll nào quan sát DECODE
  (decode-flag=0 cả 9 poll; polling dừng khi cửa mở 08:47:15Z,
  trước khi marker DECODE đầu xuất hiện 08:48:21Z;
  decode-windows-257.txt: "(khong co cua DECODE nao trong phien
  poll)"). Cửa DECODE thật lấy từ P3 (marker + driver log) — §7.2.
- **Cửa yên mở poll #9, 08:47:15Z** (11m24s sau khi đợt mở;
  load1=1,13, load5=1,99, RAM=2.985 MB, gate0 T4-check-only
  pb_age=0). Poller chạy attempt1 NGAY (quyết-149-h: gate vừa
  poll lại).

## §2. preview.tsx — 0 lần đổi md5 (b4c2c092 giữ nguyên)

- preview.tsx md5 lúc mở đợt: `b4c2c092554f828fa29c6478bfc93cb2`
  (tree-md5.txt). Kiểm lúc đóng cờ (09:46:05Z): vẫn b4c2c092.
  0 lần cập nhật tree-md5 (không cần — không đổi từ 06:44Z 256).
- F-253-T4-1 KHÔNG tái diễn.
- Check-files trước attempt1: 23/23 OK (kit T4 + vite lock v2 +
  postboot-check + stripes-nonperiodic.mp4 + preview.tsx md5 ==).

## §3. Yên #122 — 1 attempt, 1 lượt hợp lệ

### §3.1 attempt1-f881ee35 — HỢP LỆ

- Cửa W1-1: 08:47:15–08:50:42Z (cửa mở poll #9). JSON 3.190.658 B
  (20/20 lúc 08:48:42Z); run-attempt exit=0; poller tuyên bố
  HỢP LỆ 08:51:18Z (log flush 09:23:39Z sau khi marker sạch —
  xem §12).
- tickCost total n=569 median=49,0, p90=76,0, max=119, min=28;
  hậu flip+2000ms n=418 median=49,0. tBlend gap n=454
  median=91,0, p90=121,7, max=2389. BlendTick/pass=22,8;
  rAF/pass median=34 min=30 max=44; webkit=27,2; pageErrs=[].
  Lớp B ĐẠT 5/5 (xem §5).
- Per-pass medians (20 pass): 55,0; 57,0; 46,0; 55,5; 42,0; 44,5;
  51,5; 37,0; 49,5; 46,0; 51,0; 42,5; 45,0; 52,0; 57,0; 46,0;
  56,5; 39,0; 39,0; 50,5. load1 mean/pass 2,17–3,60;
  RAM mean/pass 2.402–2.809 MB. Tương quan median~load1 r=−0,07;
  median~RAM r=−0,16 (chỉ mô tả).
- ps-before/after: T9 `sampler-autotrigger.py --dry-run`
  (pid 100420) + T8 marker-gate wait loop (pid 113357) chạy
  trong/xung quanh cửa — load1 max 3,60 < 4, không vượt ngưỡng B2
  (xem classb).
- (c2) 5/5 COVERED: seq 140 (tBlend=32003, delta −22 ms), 185
  (38802, −23), 208 (42289, −31), 305 (56684, +17), 371
  (67240, −21); blendTick hậu-flip 337/337 trong ±500 ms của log
  (100,0%). P1 DUNG (5/5, p=0,000105638); P3-A1 DUNG
  (p=0,000554128); P7 DUNG (tre ≥+1f: 0 entry; log thừa ~100 ms).
  P3' ĐẠT 5/5 (stall_truoc 5, 3, 3, 6, 4). F6' ĐÓNG —
  skipLatest pixel-verified trên WebKit (nTick=61 ≥30;
  nhãn 100,0%, pixel-verified 100,0%).
- Labellag skippedLatest=1 (CHÍNH): (a) lag median=0f (0 ms),
  p90=1f (33 ms), max=3f (100 ms), min=−1f, ≥5f: 0; (b) |M|==1
  median=0f, max=3f, ≥5f: 0; (c) 0; (c2) 0.
  Labellag skippedLatest=0 (đối chứng): (c) 5, (c2) 5 —
  seq 140/185/208/305/371 lag 1f.
- Lag5: (b) lag≥+5f: **0 occurrence**. Flip wallMs=27082.

### §3.2 Vì sao median 49,0 — máy yên, tải nhẹ

- So 256 (median 62,0, n=502, 1 seq (c2)): 257 có n=569 tick,
  tBlend gap median 91 ms (256: 104 ms), 5 seq (c2) — đo nhanh
  hơn, nhiều sự kiện hơn. RAM mean/pass 2.402–2.809 MB (không mẫu
  nào <1024 MB; 256 có 15/105 mẫu <1024 MB). load5 trước cửa
  2,33–2,93, rơi xuống 1,99 ở poll mở cửa; load1 trong cửa
  0,63–1,13 lúc mở, max 3,60 giữa lượt (spike do P2/P3 — §5/§7.3)
  nhưng median vẫn 49,0. Không phải lỗi setup (check-files đủ
  trước attempt, vite :5187 chạy, JSON 20/20, 0 pageErrs).

### §3.3 Labellag (b) + lag5 (b) — chuỗi nối

- Labellag (b): **chuỗi 8 → 9** (attempt1 HỢP LỆ + sạch (b):
  |M|==1 median 0f, max 3f, ≥5f 0).
- Lag5 (b): **chuỗi 0 → 1** (attempt1 HỢP LỆ + 0 occurrence ≥+5f
  — lượt sạch đầu tiên sau khi đứt ở 255; 256 không có lượt hợp
  lệ nên không nối).

## §4. Sổ đề xuất + median chain

- Median chain (226 attempt quét, 60 hợp lệ — +1 attempt / +1 hợp
  lệ so với 256): verified_core n 70 → 71, mean 48,1429 →
  48,1549, min 39,0, max 60,0, over60 0. **P3' 75 → 76;
  gap GIỮ 5** (76−71=5). Script build-median-chain-257.py:
  attempt1 valid (median 49,0 ≤60). Ledger xcheck: khop=10/47,
  null/thieu=35, lech=2 (lệch cũ, không phải của đợt 257).
- Danh sách 0 lượt hợp lệ (139–257) nay 59 đợt: 139–144, 146,
  147, 149, 150, 154–156, 166, 173, 182, 186, 188, 190, 192–194,
  196, 199, 203, 205–209, 211, 213, 214, 216–226, 229, 230, 232,
  234, 237–239, 241, 243, 245, 246, 249, 250, 253, 256.
  (**257 RỜI khỏi danh sách — có 1 lượt hợp lệ.**)
- Distinct-seq: lượt này 5/5 DAT [140, 185, 208, 305, 371],
  stall {140:5, 185:3, 208:3, 305:6, 371:4}; seq MỚI DAT
  [140, 185, 305]; đã thấy [208, 371]. **Sổ đề xuất 208/211 →
  211/214 distinct, occ 324/343 → 329/348**
  (ledger-257-proposed; valid_rounds_p3 72 → 73).
  Quirk: ledger-255-proposed.json (cơ sở) có per_round key '256'
  chứa dữ liệu đợt 255 (as_of_round=256) — quirk nhãn kế thừa,
  dữ liệu đúng, không sửa ledger cũ.
- Labellag (b): chuỗi 8 → 9; lag5 (b): chuỗi 0 → 1 (xem §3.3).

## §5. Lớp B + spike

- Attempt1: **17 spike load1 ≥3,0** (sampler n=100; load1
  max=3,60); 15 IN-PROBE (08:47:53–08:48:26Z), 2 IN-QUIET
  (08:48:44Z, 08:48:46Z); **0 vượt 4**. Cụm IN-PROBE trùng P2
  render (08:47:27Z) + P3 S1-1 launch (08:48:06Z) — tải luồng
  khác, dưới ngưỡng B2. Script cảnh báo "15 spike ROI VAO CUA
  DO" — ghi nhận, parent/T10 xem có điều chỉnh verdict LOP B
  không (B2: load1 max 3,60 ≤ 4 → ĐẠT theo luật).
- RAM-min theo poller T4 (không phải RAM-min chính thức của
  T5/T9): min 2.758 MB (poll #6, 08:44:59Z); 0/9 poll RAM<1024;
  0/10 poll RAM<500. Sampler trong cửa: RAM min 2.342 MB,
  0/100 mẫu <1024 MB.
- Lớp B attempt1 (classb): B1 ĐẠT (load5 cuối 1,81 ≤ 2,5);
  B2 ĐẠT (load1 max 3,60 ≤ 4); B3 ĐẠT (không reboot — boot
  07:40:26 cả trước/sau); B4 ĐẠT (pgrep-x=0, dpkg delta=0:
  1786→1786); B5 ĐẠT (RAM min 2.342 MB, 0 mẫu <500 MB;
  0/100 mẫu <1024 MB).

## §6. Boot / POSTBOOT / Replay / pin

- Boot #221 (btime 1796715626 = 07:40:26Z, boot_id f881ee35-...).
  **CHẾT do reboot #41 ~09:41:08Z** (uptime -s = 09:41:08Z;
  journal first entry 09:41:25Z; `uptime` lúc 09:45:46Z: "up
  4 min"; `who -b`: system boot Dec 8 09:41). **#221 sống
  7.242 s (2h00m42s).** Máy mới #222 (boot_id 3cd0cb61-...).
- Reboot #40 #220→#221 lúc ~07:40:26Z, TRƯỚC khi đợt 257 mở
  (giữa đợt 256). #220 sống 7.219 s (2h00m19s — **đính chính:
  T4-256 ghi "7.208 s" là sai số học**, 2×3600+19=7219).
  #40 là reboot THẬT (T5-257: bằng chứng quyết định là (m) #221
  có triple — run 0ba28ac4 requeued_after_restart +
  reattached_after_restart @07:41:12Z; #38 di chuyển phiên
  KHÔNG sinh triple).
- **POSTBOOT #221 = PASS** (đề xuất, CHƯA FINAL — T56-257/
  T56-256b: poll1 FAIL boot+56m37s → --repair 08:38:08Z →
  RE-CHECK 4/4 PASS → verify PASS boot+62m26s (816 B /
  0cd48c34) + poll2 byte-identical + cờ POSTBOOT_PASS-f881ee35
  08:43:40Z; #221 đã chết → parent/T10 phán FINAL).
  **POSTBOOT #220 = PASS FINAL** (parent (g)-256).
  Watcher-257 (pid 103311, spawn 08:41:14Z, END 11:35:51Z) chết
  theo reboot #41 — T56-258 tiếp quản.
- **Replay #220 = FULL — ĐỀ XUẤT FINAL** (T5-257;
  chuỗi FULL 0 → 1). **Replay #221 = FULL — ĐỀ XUẤT FINAL**
  (T2-257; boot đã chết, replay hoàn tất trên #221, ổn định
  tới poll cuối 09:41:03Z; chuỗi FULL 1 → 2 nếu #220 FULL FINAL).
  Caveat: FULL chỉ đạt nhờ T56-256b REPAIR (sóng 2); sóng 1
  dừng ở 1.679 dòng với 4 package thiếu (poll1 FAIL @08:37:03Z).
- **(m) #220 = 1 FINAL đề xuất** (T5-257; n GIỮ 113/131).
  **(m) #221 = 1 FINAL đề xuất** (T2-257; triple 14166/14167/
  14168, legs 46,209/46,261/46,319 ms; cửa sổ đầy đủ
  [07:40:26Z, 09:41:08Z) chỉ có đúng 2 sự kiện recovery — chính
  triple này; n 113/131 → 114/132). **(m) #222 RAW = 1**
  (T2-257; triple 14190/14191/14192 @09:41:53Z, run d617361b,
  legs 45,283/45,388/45,451 ms; T2-258 phán FINAL khi #222 chết).
  **ENOSPC #220 + #221 = UNDETERMINED — ĐỀ XUẤT FINAL**
  (T2-257; #220: giá trị cuối 43 @07:10:13Z, close không đo
  được — driver chết cùng reboot #40; #221: giá trị cuối 47
  @09:22:03Z, close không đo được — journal mất sau reboot #41;
  chuỗi 122 → 124; set 67 → 69; consecutive 57 → 59).
  EDQUOT 07:49:20–07:51:44Z KHÔNG tính vào ENOSPC (parent-256
  đã quyết).
- **Pin-cuối #220 = KHÔNG GHIM — ĐỀ XUẤT FINAL, RÕ RÀNG**
  (T5-257; T9 đồng thuận CHƯA CÓ lúc T5 nộp). Pin #221 = CHỈ
  QUAN SÁT (42 mẫu/sampler, max 80,11% CEIL, 0 CEIL).
  **E-247 KHÔNG có lần ghìm mới, tổng GIỮ 11.**
- **RAM-min 256 đầy đủ = 415.120 main / 397.512 live — BẰNG
  ĐÚNG số frozen** (parent-256 đã dùng ĐỨNG NGUYÊN, không cần
  thay thế — T5-257 §5a; trái với dự đoán "thay thế" ở (m)-256,
  số frozen đã đúng).
- T4: dpkg #221: 1.679→1.786 trong lúc poll (replay #221 chạy;
  REPLAY_DONE 08:42:15Z); ổn định 1.786 trong cửa attempt
  (B4 delta 0).

## §7. DECODE + W1 + (A)

### §7.1 (A) — KHÔNG ĐẠT (theo P3-257 §13.1/§10.7)

- 2 mẫu đơn lẻ [c idx 712, d idx 648], 0 chuỗi ≥3 → KHÔNG ĐẠT;
  chuỗi GIỮ 0. Cơ chế: khoang đói tick 1,56 s (c) / 1,93 s (d),
  playhead đóng băng ở ph 290,533; KHÔNG phải chữ ký disconnect
  254 (không playFalse, không segment cũ bị disconnect; fix bỏ
  `setTimeout` vẫn tại chỗ, md5 đã kiểm; unit G/H PASS).
  Khác 256: 2 sự kiện đơn lẻ ở 2 pass (256: 2 mẫu kề cùng pass
  c), và tải đợt này NHẸ hơn nhiều nhưng khoang đói vẫn xảy ra
  — tải hệ thống là yếu tố góp phần, KHÔNG phải nguyên nhân duy
  nhất (khoang đói ở load1 0,36–3,23; cpuBusy% vọt 85–94% quanh
  sự kiện — nghiêng về Chrome main-thread scheduling).
- Marker DECODE đầu (smoke S1 retry) 08:50:56Z = +15m05s sau mở
  đợt, sau mốc 10 phút 5m05s — KHÔNG SỚM. Marker đầu tiên
  (driver D1-1) 08:48:21Z = +12m30s — cũng KHÔNG SỚM.
  T4 không đo lại (A), chỉ ghi nhận phán của P3 + đối chiếu mốc
  thời gian (attempt1 chạy 08:47:15–08:50:42Z).

### §7.2 DECODE — quét độc lập 2 lần, KHỚP P3 từng số đếm đầu mục

- Cửa thật (P3-257 §13.1 + decode-scan257-out.txt 09:21:27Z):
  S1-1 smoke đầu 08:48:06Z exit=3 (W1 present, KHÔNG tính vào
  S1); G1-1 15 s [08:48:06, 08:48:21Z]; ABORTED (D1-1)
  [08:48:21, 08:49:35Z] (driver bị kill do W1); S1 retry
  [08:50:56, 08:53:53Z] exit=0; G1 15 s [08:53:53, 08:54:08Z];
  D1 [08:54:08, 09:19:34Z] 5/5 OK att1. Marker DECODE-MEASURING
  birth 08:50:56Z; GO 09:19:34Z. Ước tính trong brief (S1
  ~08:48:06–08:51:11Z, D1 ~08:51:27Z–09:20:21Z) sớm ~3 phút do
  sự cố W1.
- Quét lần 1 (scan-windows-257.py) + quét lần 2
  (scan-windows-257-outer.py, **KHÔNG còn [:20] — in đủ mọi
  file-list**; nợ 256 đã trả): tổng file quét mtime=395.109 /
  birth=395.109 (lần 1) vs 395.111/395.111 (lần 2 — +2 file mới
  sinh giữa 2 lần quét). Số đếm đầu mục KHỚP nhau + KHỚP P3
  (trừ quy ước biên — xem dưới).
- Bảng đối chiếu (T4 quét [a,b) theo mtime+birth; P3 dùng khoảng
  đóng kín — 5 file biên):
  - S1-1/G1-1 [08:48:06, 08:48:21Z): T4 birth 2 (P3:
    orchestrator257.log, smoke.log); P3 không định nghĩa cửa
    này (smoke đầu exit=3, không tính S1).
  - ABORTED [08:48:21, 08:49:35Z): **P3 7** (P3 5 + T4 2);
    T4: 7 (P3 5 qua mtime 2 + birth 4; T4 2 qua find trực tiếp +
    P3 scan). KHỚP.
  - S1 [08:50:56, 08:53:53Z): **P3 12** (P3 2 + T4 9 + P1 1);
    T4: 11 (T4 9 + P3 smoke.json + P1 wait-decode257b.sh) +
    smoke.log biên (mtime 08:53:53 = cuối S1 = đầu G1; P3 tính
    cả 2, T4 chỉ G1) = 12. KHỚP.
  - G1 [08:53:53, 08:54:08Z): **P3 4** (toàn P3); T4: 1
    (smoke.log) + 3 file biên 08:54:08 (normal-long.log birth,
    driver-257-nohup.out mtime, recovery.log mtime; P3 tính cả
    G1+D1, T4 chỉ D1) = 4. KHỚP. **0 F** (tiền lệ 254/255).
  - D1 [08:54:08, 09:19:34Z): **P3 14** (toàn P3); T4: 13 +
    driver-257.log biên (mtime 09:19:34 = cuối D1; P3 tính
    trong D1, T4 [a,b) loại) = 14. KHỚP. **0 F ngoài P3.**
  - repo-1: **0 file** trong S1/D1 (cả 2 lần quét).
- T4 tự thân (`find round257-t4 -newermt`): S1-1/G1-1: 0;
  ABORTED: 2 (run-webkit log 08:48:43, probe JSON 08:48:42);
  S1: 9 analyzer .txt; G1: 0; D1: 0; W1-1: 10 attempt artifact.
  Poller 0 lần ghi file trong S1/D1/G1 (log đệm trong bộ nhớ khi
  marker bật; flush sau khi marker sạch 09:23:39Z — §12).
- Sampler appends trong ABORTED vô hình với quét mtime (final
  mtime 08:50:39Z, rơi vào khe giữa marker) — cùng lớp với
  T9-256 b2-spikes.log; **quét đương thời của P3 làm bằng chứng**
  (tiền lệ (h)-254/(3)-255; nợ 256 đã trả: lần này quét của T4
  KHỚP P3 nên không cần dùng làm bằng chứng thay thế, chỉ đối
  chiếu).
- **Đề xuất DECODE 99 → 101** (2 F: F-257-T4-1, F-257-P1-1 —
  P3 đề xuất, parent phán). T4 CHỈ GHI NHẬN, không tự gán
  F-number (P3 cũng không gán — parent/T10 phán).

### §7.3 W1 — 1 cửa, CÓ SỰ KIỆN (W1-1)

- Cửa W1-1 [08:47:15Z, 08:50:42Z] (attempt1): **CÓ SỰ KIỆN —
  11 file ngoài T4**: P2 4 (render257-run.log,
  render257-vk-run.log, render257-kfvol-run.log,
  probe257-run.log — đều born 08:47:27Z, 12 s sau khi W1 mở) +
  P3 7 (birth: orchestrator257.log 08:48:06, smoke.log 08:48:06,
  driver-257-nohup.out 08:48:21, early-rate-watcher257-nohup.out
  08:48:21, early-rate257.log 08:48:21, driver-257.log 08:48:21,
  recovery.log 08:49:46). repo-1: 0.
- Hậu quả đối với phép đo yên: **0** (attempt1 exit 0, 20/20,
  lớp B 5/5, median 49,0 HỢP LỆ). Hậu quả đối với P3: smoke
  attempt 1 bị chặn exit=3 + driver bị kill (P3 tự ghi §13.2;
  T4 ghi nhận, không phán).
- **F-257-T4-2 (mới, W1-1, P2+P3)** — parent phán mức độ
  (tiền lệ F-256-T4-1: F NHẸ). Chuỗi 0-vi-phạm GIỮ 0 (đề xuất).
- T56-257 cũng ghi: "T4-257 acquire trong cửa S1
  (08:47:15Z→08:50:42Z, cặp sạch) — để parent/T10 đánh giá nếu
  cần" (cửa W1-1 trùng S1-1/G1-1 + ABORTED của P3).

## §8. (m) handoff — số các luồng đã nộp lúc T4 đóng cờ (~09:52Z)

- **P3-257** (46.990 B / md5 402bbf87): (A) KHÔNG ĐẠT (2 mẫu
  c/d; chuỗi GIỮ 0); sampler v2 KHÔNG CHẠY (early-rate 0/16;
  chuỗi BẬT 1 → 0 ĐỨT đề xuất); driver 5/5 OK; smoke retry
  exit=0; suite 148/148 PASS; drift S2 cải thiện mạnh
  (71/554/552); N11b n 69 → 72 (median 2,473 → 2,413 s;
  mean 3,125 → 3,083 s; ĐẠT 64/72); decode/flush nhanh lại do
  máy yên; holdLoopRestart driver 2 (lần đầu >0); J live ph1
  29/29; PFR 0/315; re-decode lũy kế 149/195; DECODE 99 → 101
  đề xuất (F-257-T4-1, F-257-P1-1); marker không sớm; batch 4 file.
  **Lưu ý: P3-257 viết trước reboot #41 (~09:41:08Z) nên claim
  "không reboot trong đợt 257" của P3 nay lỗi thời — xem §6.**
- **T01-257** (37.078 B): survey #221 **12/12**; đề xuất marker
  **146 → 147** (chỉ +#221); **GAP §184 ĐÃ APPEND 09:21Z**
  (GAP 2.120.167 B / 081404e9...); #220 KHÔNG cộng (chưa từng
  survey 12/12).
- **T1-257** (10.634 B): backfill claimed lần đọc #6; phantom
  GIỮ 21; sub-60 26 run / tổng cf 236; **đính chính CA #87 =
  run 31ae1aea cf 64** (T1-256 ghi fa6949e4 cf 7 là SAI);
  run 0ba28ac4 finish 08:24:56Z cf 12 vào sub-60.
- **T5-257** (50.980 B): Replay #220 FULL đề xuất FINAL;
  (m) #220 = 1 FINAL đề xuất; (m) #221 = 1 RAW;
  pin #220 KHÔNG GHIM đề xuất FINAL (RÕ RÀNG);
  pin #221 chỉ quan sát; E-247 GIỮ 11; RAM-min 256 đầy đủ =
  frozen; B2 #66 = 537 spike; Live #74 = KHÔNG ĐẠT;
  Replay #221 HOÀN TẤT (phán FULL thuộc T5-258);
  Fold GIỮ #17; libevent 39 → 40; #40 là reboot THẬT;
  0 vi phạm DECODE/W1.
- **T56-257** (29.129 B): POSTBOOT #221 PASS đề xuất CHƯA FINAL;
  POSTBOOT #220 PASS FINAL; STALE 21 → 22 (orphan mới
  t8-round256 07:34:58Z port 5560, killed by reboot #40);
  prune 126 (1 xóa, queue 62 → 61, tồn đọng GIỮ 35);
  watcher-257 pid 103311 ĐANG CHẠY (đã chết theo reboot #41 —
  xem §6); 0 vi phạm gate repo-1; 0 lần ghi repo-1 trong DECODE.
- **T7-257** (55.980 B): CA #88 KHÔNG TÍNH (parent đã quyết);
  CA #89 = run d617361b CHƯA PHÁN (đang chạy); họ CA GIỮ 57;
  F-218 40 → 41 (case #41 = 0ba28ac4, ADOPTED); (c2) GIỮ 11;
  OUTAGE KHÔNG MỚI (cửa sổ 256 đầy đủ); backfill VẪN REVERT;
  phantom GIỮ 21; sub-60 26 run / 236; F-219 29–5 → 30–5;
  đính chính T1-257 (W256 sub-60 "27/250" sai).
  **Lưu ý: T7-257 viết trước reboot #41 nên claim "không
  reboot" của T7 nay lỗi thời — xem §6.**
- **T2-257** (26.230 B / md5 3906115f...): **reboot #41 LÀ REBOOT
  THẬT** (bằng chứng độc lập: uptime -s 09:41:08Z, boot_id mới,
  journal chỉ còn idx 0 = #222, triple requeue @09:41:53Z run
  d617361b — KHỚP T4 từng số); **(m) #221 = 1 FINAL đề xuất**
  (n 113/131 → 114/132); **ENOSPC #220 + #221 = UNDETERMINED
  FINAL đề xuất** (chuỗi 122 → 124; set 67 → 69; consecutive
  57 → 59); **Replay #221 = FULL FINAL đề xuất** (chuỗi FULL
  1 → 2 nếu #220 FULL FINAL); **(m) #222 RAW = 1** (triple
  14190/14191/14192, legs 45,283/45,388/45,451 ms);
  (m) #56 attempt 96 = +0 (tổng GIỮ 222, STILL CONDITIONAL lần
  35); Evidence #119 = 0/6; Blind #96 không hole mới; EPERM
  #172 sóng vẫn tắt (lần 36); Hole #52 không hole mới;
  DECODE tự quét (repo-1 = 0 mọi cửa).
- **Chưa nộp lúc T4 đóng cờ: P1, P2, P4, T8, T9** — tiến
  trình của họ bị reboot #41 giết ~09:41:08Z; các agent đã khởi
  động lại công việc trên boot #222 (T4 kiểm lúc 09:45:46Z:
  P1 run257.sh A attempt3 từ 09:43Z — vite + chrome chạy;
  T9 sampler.sh/b2watch.sh/marker-watch.sh/driver-relaunch.sh
  từ 09:44Z; P2 pan-q3 từ 09:45Z). T10 lấy số từ LIMITS của
  họ khi có (tiền lệ 256: T4 nộp khi P4/T8 còn pending).
- (q) đề xuất: **T10-257 = 48, parent-257 = 49**
  (parent-256 = 47; +1 T10, +1 parent theo lệ).

## §9. F-numbers (T4-257)

- **F-257-T4-1 (mới — DECODE, đề xuất theo P3-257 §13.2):**
  T4 ghi 2 file trong ABORTED (JSON + run-webkit log, mtime
  08:48:42/43Z) + 9 file analyzer trong S1 (08:50:59–08:51:18Z).
  Hậu quả: 0 đối với phép đo DECODE của P3 (repo-1 0; driver
  5/5 OK; P3 tự kiểm 0 vi phạm). Parent phán mức độ (tiền lệ
  F-256-T56-1: kit-dir writes trong D1).
- **F-257-T4-2 (mới — W1-1, P2+P3):** P2 4 file + P3 7 file
  (birth) trong cửa W1-1. Hậu quả 0 đối với phép đo yên
  (attempt1 HỢP LỆ). Parent phán mức độ (tiền lệ F-256-T4-1:
  F NHẸ).
- F-256-T4-1 (W1-1 đợt 256): KHÔNG tái diễn dưới dạng P1; dạng
  khác xuất hiện ở W1-1 đợt 257 (F-257-T4-2, P2+P3, hậu quả 0
  với yên).
- F-255-T4-1, F-254-T4-2, F-253-T4-1, F-252-T4-1, F-250-T4-16,
  F-245-T4-14, F-227-T4-2: KHÔNG tái diễn. Riêng F-227-T4-2
  (poller ghi log trong cửa): poller đệm log trong bộ nhớ khi
  marker bật — NHƯNG race wait_markers_clear (§12) khiến
  9 file analyzer rơi vào S1; đó là F-257-T4-1, không phải
  tái diễn F-227-T4-2 theo nghĩa poller ghi log trong cửa.
- DECODE: T4 CHỈ GHI NHẬN (§7.2), không tự gán F-number
  (P3 đề xuất F-257-T4-1 + F-257-P1-1; parent phán).
- 0 lần ghi tay vào repo-1 vi phạm gate (mọi lần ghi tay đều
  sau gate CLEAR); 9 file analyzer trong S1 là do race
  wait_markers_clear (F-257-T4-1, xem §12) — không phải do
  bỏ qua gate.

## §10. Trạng thái nộp cờ

- T4-257 nộp: `docs/PHASE9_ROUND257_T4_LIMITS.md` + `.done` 0 B;
  paths stage tại
  `~/workspace/repo-1-push/paths-loop/phase9-round257-t4.txt`
  (2 entry: LIMITS + .done).
- Đã nộp lúc T4 đóng cờ (7/14): P3, T01, T1, T2, T5, T56, T7.
  Chưa nộp: P1, P2, P4, T8, T9 (+ T10 closer).
- Poller T4-257 đã thoát exit 0 (LUOT HOP LE); monitor đã thoát
  09:24:15Z (CO VERDICT). Không còn tiến trình T4 nào chạy.
- Chờ push 204–256 = 663 batch / 2.979 entry / 2.796 đường dẫn /
  2.752 file mới + 1 file oversize 6,4 MB (chưa quyết). Cộng đợt
  257 sau khi T10 đóng mới tính được.

## §11. CẬP NHẬT NEO

- Agg-256 xác minh trên đĩa lúc 08:39Z:
  docs/PHASE9_ROUND256_LIMITS.md 102.606 B / md5 730ab427,
  ĐỢT SẠCH #37, (q) parent-256 = 47, §14.2 đầy 17 bullet (a)–(q).
  Mọi neo đã khớp từ lúc viết.
- (1) Yên #122: 1 lượt hợp lệ — attempt1 duy nhất median 49,0
  ≤ 60 (HỢP LỆ); ngân sách dùng 1/3. Lần đầu tiên kể từ đợt 255
  có đợt 1 lượt hợp lệ (256: 0 lượt).
- (2) Cửa yên mở sớm và chỉ mở 1 lần: gate mở poll #9
  (08:47:15Z, 11m24s sau khi đợt mở) nhờ T4-check-only (cờ T5
  cho #221 không nằm ở đường poller kiểm); sau attempt1, poller
  thoát vì đã có lượt hợp lệ (không cần retry).
- (3) Race wait_markers_clear: kiểm marker 1 lần lúc bắt đầu
  chờ; marker tái xuất giữa lúc chạy analyzer thì 9 file rơi
  vào S1 — bài học: kiểm lại marker trước MỖI lần ghi analyzer
  (hoặc chạy analyzer theo từng file với kiểm marker trước mỗi
  file), không chỉ kiểm 1 lần lúc bắt đầu.
- (4) SIGSTOP poller KHÔNG ngăn được ghi trong S1 (analyzer đã
  chạy xong trước khi SIGSTOP) — bài học: kiểm analyzer đã chạy
  chưa (ls/mtime) TRƯỚC khi can thiệp; SIGSTOP chỉ làm chậm
  final_flush, không mất dữ liệu.
- (5) Bỏ [:20]: outer scan in đủ mọi file-list (S1 in đủ 11
  birth) — nợ 256 đã trả.
- (6) Quét đương thời của P3 làm bằng chứng: quét của T4 KHỚP
  P3 từng số đếm đầu mục (trừ quy ước biên) nên không cần dùng
  làm bằng chứng thay thế lần này; quy ước biên [a,b) vs đóng
  kín của P3 đã đối chiếu xong (5 file biên).
- (7) (A) KHÔNG ĐẠT trở lại (2 mẫu đơn lẻ ở 2 pass — khác 256:
  2 mẫu kề cùng pass c); tải nhẹ nhưng khoang đói vẫn xuất hiện
  — chuỗi (A) GIỮ 0.
- (8) W1-1: P2 + P3 ghi trong cửa attempt — P3's smoke attempt 1
  bị chặn (exit 3) + driver bị kill; attempt1 của T4 vẫn HỢP LỆ.
- (9) Đính chính T4-256: #220 sống 7.219 s (không phải 7.208 s
  — T4-256 sai số học: 2h00m19s = 7219 s).
- (10) **REBOOT #41 GIỮA ĐỢT (sau đo, trước đóng):** bằng chứng
  trên đĩa không mất (kit dir + LIMITS các luồng đã nộp còn
  nguyên); tiến trình đang chạy chết hết; agent các luồng còn
  pending tự khởi động lại trên boot mới (P1/P2/T9 đã chạy lại
  09:43–09:45Z). Bài học: sau mỗi lần reboot giữa đợt, kiểm lại
  (a) boot_id mới, (b) tiến trình các luồng còn pending,
  (c) các claim "không reboot" đã viết trước reboot.

## §12. BỔ SUNG — SIGSTOP poller + race wait_markers_clear

- Dòng thời gian (giờ Z 08/12/2026):
  - 08:50:42Z: run-attempt thoát; wait_markers_clear thấy
    KHÔNG có marker (khe giữa lúc marker bị gỡ 08:49:35Z và
    tái tạo 08:50:56Z) → trả về ngay → analyzer chạy
    08:50:42–08:51:18Z.
  - 08:50:56Z: marker DECODE thứ hai được tạo (giữa lúc
    analyzer đang chạy) → 9 file analyzer rơi vào S1-2
    [08:50:56, 08:53:53Z] (classb/c2drawlog/labellag viết
    08:50:42–08:50:50Z, TRƯỚC marker; skiplatest 08:50:59Z +
    8 file sau marker).
  - 08:51:18Z: eval → LUOT HOP LE → poller_exit → final_flush
    chờ (marker đang bật).
  - 08:52:25Z: T4 SIGSTOP poller (pid 103155) — QUÁ MUỘN
    (analyzer đã chạy xong 08:51:18Z) nhưng vô hại — chỉ đóng
    băng final_flush.
  - 09:19:34Z: DECODE GO. 09:23:39Z: gate257.sh CLEAR 6/6 →
    SIGCONT → poller flush buffer (log 08:51:18Z) → thoát 0.
    Monitor thoát 09:24:15Z (CO VERDICT).
- Kết luận: SIGSTOP không ngăn được ghi trong S1 (đã xảy ra
  trước đó) và không gây hại (không mất dữ liệu; D1 0 file T4
  dù sao — final_flush chỉ sleep trong lúc chờ, flush sau khi
  D1 đóng). Nguyên nhân gốc là race check-then-act trong
  wait_markers_clear (kiểm 1 lần lúc bắt đầu) — sửa ở đợt 258:
  kiểm lại marker trước mỗi lần ghi analyzer.
- F-257-T4-1 (S1 9 file + ABORTED 2 file) đã ghi ở §9.

## §13. BỔ SUNG — REBOOT #41 GIỮA ĐỢT (viết sau .done, tiền lệ 256)

- **Reboot #41: boot #221 CHẾT ~09:41:08Z** (btime 1796715626 →
  1796722868; #221 sống 7.242 s); boot mới **#222**, boot_id
  `3cd0cb61-0e3c-49c0-b450-638e5da2077b`; journal #221 ĐÃ MẤT
  (chỉ còn idx 0 = #222). Worker xác minh độc lập trên đĩa lúc
  09:45:20Z; T4 xác minh độc lập 09:44–09:45Z và kiểm lại
  09:49:40Z (uptime -s = 09:41:08Z; journal first entry
  09:41:25Z; mọi PID trước reboot đều CHẾT). Bằng chứng reboot
  THẬT (không phải di chuyển phiên như #38): triple requeue
  @09:41:53Z cho run d617361b (T2-257). **Đợt 257 nay chạy trên
  boot #222. Hạn cứng KHÔNG ĐỔI 11:35:51Z.**
- **T4: KHÔNG CÓ ATTEMPT NÀO CHẾT THEO REBOOT.** attempt1-f881ee35
  đã HOÀN TẤT và HỢP LỆ từ 08:51:18Z (exit 0, 20/20, median
  49,0), ~50 phút TRƯỚC reboot. Poller thoát 09:23:39Z (sau
  SIGCONT + flush buffer); monitor thoát 09:24:15Z (CO VERDICT).
  **Không có tiến trình T4 nào đang chạy lúc 09:41:08Z.**
  Mọi bằng chứng trên đĩa còn nguyên vẹn, đã kiểm lại sau reboot
  lúc 09:49:40Z: JSON attempt1 3.190.658 B (mtime 08:48:42Z);
  9 file analyzer .txt + classb + coverage-check (mtime
  08:50:42–08:51:18Z); load-mid log (08:50:37Z); ps-after
  (08:50:39Z); poll-t4.log (verdict 08:51:18Z); monitor-257.log
  (thoát 09:24:15Z).
- **Median đã đo trên #221 GIỮ NGUYÊN: median 49,0** (và toàn bộ
  dữ liệu attempt1: P3' 76, sổ 211/214 distinct, labellag (b)
  chuỗi 9, lag5 (b) chuỗi 1). Phép đo đã hoàn tất và hợp lệ trên
  boot #221 còn sống khỏe (POSTBOOT PASS, verify 08:42:53Z);
  boot chết sau đó không làm mất hiệu lực hồi tố của phép đo
  (cùng logic với kết quả driver của P3-257 vẫn đứng).
- **KHÔNG CHẠY LẠI TRÊN #222.** Chỉ thị "chạy lại trên #222"
  áp dụng cho attempt đang chạy dở lúc reboot — T4 không có
  attempt nào đang chạy dở. Phép đo yên của đợt đã hoàn tất
  (1 lượt hợp lệ); một attempt thứ hai trên boot khác sẽ là một
  phép đo MỚI, không phải khôi phục phép đo đã mất, và sẽ làm
  rối chuỗi theo đợt (P3', sổ đề xuất, valid_rounds_p3 đếm theo
  đợt, không theo boot). **Hạn cắt attempt theo quy tắc đứng
  (poller cut 10:30Z) không ràng buộc T4** vì lượt hợp lệ đã có
  từ 08:51:18Z; không mở attempt mới sau cắt.
- **Cửa DECODE/S1/D1 đã đóng trước reboot, KHÔNG MỞ LẠI**
  (P3-257 nộp xong 09:38:50Z; D1 GO 09:19:34Z). Không có cửa
  DECODE mới nào trên #222 cho mục đích của T4.
- Đợt tiếp tục trên #222 cho các luồng còn chạy (P1, P2, P4, T8,
  T9); T56-257b đang poll POSTBOOT #222 (poll0 đã có). 3 cờ của
  T4 đứng nguyên như đã nộp (.done 0 B tạo 09:47Z; LIMITS chỉ
  đổi md5/size do chính §13 này).
