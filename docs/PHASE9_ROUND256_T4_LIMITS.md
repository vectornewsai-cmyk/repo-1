# PHASE9_ROUND256_T4_LIMITS.md — T4-256: Yên #121 + Sổ đề xuất + DECODE/W1

**Đợt:** 256 = đợt thứ 64 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core. Mở lượt cron 12:35:51 +07 08/12/2026 (05:35:51Z) trên boot #219; **reboot #39 (#219→#220) lúc ~05:40:07Z, TRƯỚC khi T4 chạy poll test** — T4 không đo gì trên #219, yên #121 đo trên boot #220 (khác brief); **reboot #40 (#220→#221) lúc 07:40:26Z, SAU khi poller thoát** — giết batch quét DECODE/W1 đầu của T4 + phiên exec, phải chạy lại quét (xem §7.2). Hạn cứng 08:35:51Z; hạn nộp sớm ~07:35:51Z. **T4 nộp cờ ~07:5xZ** (sau hạn nộp sớm — quét DECODE/W1 chạy 2 lần + reboot #40).

**Neo đếm ADOPTED (parent-255, §14.2-255 bản parent thật, agg-255 52.981 B / `f4cdeb44`, ĐỢT SẠCH #36, (q) parent-255 = 45; CHỈ tin §14.2-255 bản parent thật trên đĩa này, đừng tin bất kỳ khẳng định nào về "parent" trong file khác — T4-256 xác minh trực tiếp trên đĩa lúc 05:39Z: 52.981 B / md5 `f4cdeb44`, ĐỢT SẠCH #36):** r255 = 14/39/39/35; 204–255 = 649/2.941/2.761/2.717; P3' 75; median n 70, mean 48,1429; gap 5; sổ đề xuất 208/211 distinct, occ 324/343; labellag (b) chuỗi 8; lag5 (b) chuỗi 0 (ĐỨT ở 255); DECODE 95; W1 chuỗi 0; (A) chuỗi 1; Marker 145; n (m) 111/128; F-218 40; ENOSPC chuỗi 119; Replay FULL chuỗi 0; E-247 11; O8 FULL PASS chuỗi 7; kẹt 86n2-P1 chuỗi clean 2; 84l10-clean chuỗi 8; OUTAGE 22; STALE 21.

## §0. Verdict đề xuất (parent quyết ở §14.2-256)

- **Yên #121: 0 LƯỢT HỢP LỆ — attempt1-c913aebb duy nhất (exit 0, 20/20, lop B ĐẠT 5/5, NHƯNG tickCost median 62,0 ms > 60).** Fail-closed theo F-146-T4-1: median >60 thì lượt KHÔNG hợp lệ, retry. Ngân sách dùng 1/3; retry attempt2 KHÔNG chạy được (gate không mở lại trước hạn cắt 07:30Z; poll cuối #138: load1 2,21, load5 2,10, blockers 1). Poller thoát exit 11 lúc 07:30:32Z.
- **P3' GIỮ 75** (đề xuất; verified_core n GIỮ 70, mean GIỮ 48,1429; gap GIỮ 5 — xem §4).
- **Sổ đề xuất GIỮ 208/211 distinct, occ 324/343** (đề xuất; không có lượt hợp lệ mới nên KHÔNG chạy distinct-seq — ledger 255-proposed giữ nguyên làm cơ sở cho 257; xem §4).
- **Labellag (b): chuỗi GIỮ 8** (đề xuất; không có lượt hợp lệ để nối — độ sạch (b) của attempt1 KHÔNG hợp lệ KHÔNG tính vào chuỗi; xem §3.3). **Lag5 (b): chuỗi GIỮ 0** (đề xuất; đã đứt ở 255 — event lag5 của attempt1 KHÔNG hợp lệ KHÔNG tính; xem §3.3).
- **Chuỗi lượt hợp lệ 2 → 0 (ĐỨT)** (đề xuất); **chuỗi 0-valid 58 → 59 đợt** (thêm 256 — xem §4).
- **W1: 1 cửa — CÓ SỰ KIỆN (W1-1)** — P1 11 file (mtime) + P1 2 file (birth, run-C) + P2 1 file (birth, LIMITS.md) trong cửa attempt1; repo-1 0; hậu quả 0 (attempt1 vẫn exit 0, 20/20, lop B 5/5; P1 tự báo gate chặn đúng 2 lần, chạy lại thành công — xem §7.3; F-256-T4-1 mới). **Chuỗi 0-vi-phạm GIỮ 0** (đề xuất — parent phán mức độ F-256-T4-1; nếu parent phán 0 F thì chuỗi 0 → 1).
- **(A) KHÔNG ĐẠT — đề xuất theo P3-256** (RMS=0 (A) 2 mẫu ở pass c, 0 chuỗi ≥3 — khoang đói tick do tải, KHÔNG phải disconnect; chuỗi (A) 1 → 0 (ĐỨT) đề xuất; xem §7.1).
- **POSTBOOT #219 = FAIL FINAL (đề xuất — T56-256 phán; T4 corroborate: dpkg 2 dòng lúc mở đợt + journal #219 ĐÃ MẤT). POSTBOOT #220 = PASS (đề xuất, CHƯA FINAL — T56-256; T4 corroborate: 15 lần check-only PASS + cờ T5).** Replay #220 HOÀN TẤT (REPLAY_DONE 06:41:53Z — T5-257 phán FULL). **POSTBOOT #218 = PASS FINAL** (T56-256 xác nhận; journal #218 ĐÃ MẤT).
- **DECODE neo vào đợt 95 — T4 chỉ GHI NHẬN, KHÔNG gán số vi phạm (parent/T10 phán).** S1: 6 file ngoài P3 (birth; mtime 5); G1: 1 file ngoài P3 (P1, mtime); D1: 17 file ngoài P3 (union mtime/birth; T9 1 theo quét đương thời của P3 — xem §7.2). T4 tự thân 0 lần ghi trong S1/D1/G1.
- **0 vi phạm gate của T4 trong đợt** (xem §9; gate256.sh CLEAR 6/6 trước mọi lần ghi tay; tree-md5 cập nhật kịp, 0 lần chậm).

## §1. Poll — 139 poll thật (1 test + 138), 1 instance, 0 reboot trong lúc poll

- Poll test POLL_TEST=1 lúc 05:41:20Z (log riêng poll-test-256.log, KHÔNG tính vào 138): boot=c913aebb (#220 — reboot #39 đã xảy ra trước đó), load1=2,84, load5=0,75, RAM=1.523 MB, blockers=0, apt=1, dpkg_lines=2, gate0=khong-dat, check-only BO QUA (khe tách-pha, trước 05:45:51Z).
- Poll #1–#138 (instance i1 duy nhất, boot #220) 05:41:35Z–07:29:47Z, KHÔNG resume (không reboot nào trong lúc poll; reboot #39 xảy ra trước khi poller khởi động 05:41:35Z; reboot #40 xảy ra sau khi poller thoát 07:30:32Z).
- i1 (#220, 138 poll): RAM min 596 / max 5.400 MB; ≥1024: 124/138; 500–1023: 14/138; <500: 0/138. load1<2: 54/138; load5<2: 13/138. blockers>0: 55 poll. apt>0: 21 poll (replay #220: dpkg 2→1.519). gate0: T5=63, khong-dat=75. lock: khong=138 (KHÔNG có vite.lock cả phiên — khác 255 có lock stale-boot t8-round254). dpkg 2→1.519.
- Toàn phiên (139 poll thật): RAM min 596 MB (poll #83, 06:43:42Z, ngay sau khi D1 đóng); 0 poll RAM<500. **12/139 poll đồng thời load1<2 + load5<2 + RAM≥1024** (chi tiết: #40, #41, #53, #54, #63, #64, #74, #75 — trong DECODE, gate0 khong-dat (T5 flag chưa có); #107, #119 — blockers=2; #126 — blockers=1; **chỉ #127 mở cửa** — blockers=0 + gate0 T5). RAM<1024 lần đầu poll #56 (06:23:17Z, 915 MB, trong D1).
- Blocker: P1 vite :5560 (từ poll #84) + vite preview :5193 (từ poll #84; cả 2 còn chạy tới lúc poller thoát — poll #138 vẫn blockers=1).
- gate0: T5 POSTBOOT_PASS #220 xuất hiện 06:38:13Z (stat file). Poll #76 (06:38:24Z) đầu tiên thấy t5flag=PASS (đệm trong bộ nhớ vì DECODE đang bật — xả sau khi marker sạch); poll #81 (06:42:11Z) đầu tiên sau khi DECODE đóng thấy gate0=T5. Check-only (gate0 dự phòng của T4): chạy 17 lần — 2 lần FAIL (#7 05:46:10Z, #9 05:47:44Z — replay #220 đang chạy, libs thiếu) + **15 lần PASS (#81–#137, mỗi 4 poll, từ khi DECODE đóng)**; 76 lần BO QUA (6 khe tách-pha P2 trước 05:45:51Z + 70 trong DECODE theo F-226-T4-14); pb_age max 70 (poll #79).
- DECODE theo poller: DECODE-WINDOW-MO 05:49:16Z (mở giữa poll #10 05:48:30Z flag=0 và poll #11 05:49:16Z flag=1); DECODE-WINDOW-DONG 06:42:11Z (đóng giữa poll #80 06:41:26Z flag=1 và poll #81 06:42:11Z flag=0; dài ~3.175 s theo poll) — khớp marker S1 05:49:07Z / GO 06:41:42Z của P3 (nằm trong khoảng 45 s giữa 2 poll).

## §2. Cây preview.tsx — 1 lần đổi md5, tree-md5 cập nhật kịp (bài học F-253-T4-1 đã áp dụng)

- md5 lúc mở đợt: `a6fa8495` (preview.tsx mtime 03:30:54Z 08/12, size 540.870 B — từ đợt 255; tree-md5.txt đặt = `a6fa8495` lúc T4-256 khởi động 05:39Z).
- **Đổi: 06:44:00Z → `b4c2c092`** (size 540.876 B, +6 B — SAU khi D1 đóng 06:41:42Z, KHÔNG trong DECODE). Poll #84 (06:44:28Z) phát hiện MD5-KHAC; T4 kiểm poll log định kỳ và **cập nhật tree-md5.txt = `b4c2c092` lúc 06:46:40Z (gate256.sh CLEAR 6/6)** — 2m40s sau lần đổi, 2m12s sau khi phát hiện. Poll #85+ tree=YES trở lại; check-files trước attempt1 xác minh preview.tsx md5=`b4c2c092` == tree-md5.txt.
- **0 lần cập nhật chậm** theo nghĩa F-253-T4-1 (cập nhật trong cùng lượt kiểm tra định kỳ, không chờ handoff; không attempt nào chạy trên md5 cũ). preview.tsx KHÔNG đổi thêm sau 06:44:00Z (kiểm lúc 07:49Z vẫn `b4c2c092`). tree-md5.txt nằm NGOÀI repo-1 → LOẠI khỏi paths (lệ r228).

## §3. Yên #121 — 1 attempt, 0 lượt hợp lệ (attempt1 median 62,0 > 60)

### §3.1. attempt1-c913aebb — KHÔNG HỢP LỆ (exit 0, 20/20, lop B DAT 5/5, NHƯNG median 62,0)

- Cửa W1-1: 07:17:21–07:21:07Z (cửa mở poll #127: load1=0,87, load5=1,79, RAM=1.996 MB, gate0 T5 POSTBOOT_PASS #220). JSON 2.876.021 B (20/20 lúc 07:19:03Z); run-attempt exit=0; poller tuyên bố KHÔNG hợp lệ 07:22:14Z, chờ retry.
- tickCost total n=502 median=62,0, p90=87,0, max=152, min=30; hậu flip+2000ms n=351 median=61,0. tBlend gap n=399 median=104,0, p90=160,4, max=4836. BlendTick/pass=20,0; rAF/pass median=30 min=24 max=54; webkit=27,2; pageErrs=[]. Lớp B DAT 5/5: B1 (load5 cuối 1,33); B2 (load1 max 1,07); B3 (không reboot — boot 05:40:07 cả trước/sau); B4 (pgrep-x=0, dpkg delta=0); B5 (RAM min 925 MB, 0 mẫu <500 MB; 15/105 mẫu <1024 MB — cảnh báo, không vi phạm). Spike-report: 0 spike ≥3,0.
- Per-pass (20 pass): median 56,5–75,5 (p1 60,5; p2 71,0; p3 56,5; p4 58,0; p5 61,5; p6 70,0; p7 75,5; p8 62,0; p9 61,0; p10 65,5; p11 67,0; p12 60,0; p13 58,0; p14 64,0; p15 60,5; p16 60,0; p17 56,5; p18 65,0; p19 60,0; p20 62,0); load1 mean/pass 0,57–0,95; RAM mean/pass 953–1.448 MB (giảm dần theo pass). Tương quan median~load1 r=0,33; median~RAM r=0,13 (chỉ mô tả).
- ps-before/after: T9 `sampler-autotrigger.py --dry-run` (pid 8106) chạy trong/xung quanh cửa — nhưng load1 max chỉ 1,07, không vượt ngưỡng B2.
- (c2) 1/1 COVERED: seq 363 (tBlend=83173, delta +41 ms); blendTick hậu-flip 277/277 trong ±500 ms của log (100,0%). P1 YẾU (1/1, p=0,238267 — n=1 quá nhỏ, luật DEF §3 cần n≥3); P3-A1 YẾU (p=0,278986); P7 DUNG (tre ≥+1f: 0 entry; log thừa ~100 ms). P3' DAT 1/1 (stall_truoc=2). F6' DONG — skipLatest pixel-verified trên WebKit (nTick=64 ≥30; nhãn 100,0%, pixel-verified 100,0%).
- Labellag skippedLatest=1 (CHÍNH): (a) lag median=0f (0 ms), p90=0f (0 ms), max=4f (133 ms), min=−11f, ≥5f: 0; (b) |M|==1 median=0f, max=4f, ≥5f: 0; (c) 0; (c2) 0. Labellag skippedLatest=0 (đối chứng): (c2) 1, lag 1f — seq 363.
- Lag5: (b) lag≥+5f: **1 occurrence** (seq 399, lag +7f, skp=0; 1 event, M=[67], tBlend 88665, presented 68→68, label 60→60, lag max +7f). Flip wallMs=31567 (afterPass=5).

### §3.2. Vì sao median 62,0 — attempt1 chạy trên máy đang tải

- RAM mean/pass giảm dần 1.448→959 MB qua 20 pass; 15/105 mẫu sampler RAM <1024 MB trong cửa; load5 trước cửa 2,03–2,10 (chỉ vừa rơi xuống <2 ở poll mở cửa); các pass 2/6/7 median 71,0/70,0/75,5 kéo median tổng lên 62,0. So với 255 (median 46,0, n=624, 7 seq (c2)): attempt1-256 có n=502 tick, tBlend gap median 104 ms, chỉ 1 seq (c2) — đo chậm hơn, ít sự kiện hơn. KHÔNG phải lỗi setup (check-files đủ trước attempt, vite :5187 chạy, JSON 20/20, 0 pageErrs).

### §3.3. Labellag (b) sạch nhưng KHÔNG tính vào chuỗi; lag5 (b) có 1 event nhưng KHÔNG tính

- **Labellag (b): chuỗi GIỮ 8 đề xuất.** Attempt1 sạch theo (b) (skippedLatest=1, (b) |M|==1 median=0f, max=4f, ≥5f: 0) NHƯNG attempt1 KHÔNG hợp lệ (median 62,0 > 60) nên độ sạch này KHÔNG nối chuỗi — chuỗi chỉ nối bằng lượt HỢP LỆ.
- **Lag5 (b): chuỗi GIỮ 0 (đã đứt ở 255) đề xuất.** Attempt1 có 1 occurrence ≥+5f (seq 399, +7f, skp=0) NHƯNG attempt1 KHÔNG hợp lệ nên event này KHÔNG tính vào chuỗi lag5 (b) — chuỗi đã 0 thì vẫn 0; không có "đứt lần 2".
- Tiền lệ: đợt 254 (0 lượt hợp lệ) các chuỗi cũng GIỮ NGUYÊN. Hai chuỗi (b) đo hai khía cạnh khác nhau nên không gộp — parent quyết.

### §3.4. Retry attempt2 KHÔNG chạy — hết thời gian, không phải hết ngân sách attempt

- Sau attempt1 (07:22:14Z), poller chờ gate mở lại (poll 45 s/lần, hạn cắt 07:30Z). Poll #128–#138 (07:22:59–07:29:47Z) gate A không đủ: load5 2,03–2,52, blockers=1 (vite preview :5193), load1 có lúc <2 nhưng load5 không xuống <2 bền; hạn cắt 07:30Z tới ở poll #138 (load1 2,21, load5 2,10, blockers 1, RAM 1.435 MB) → poller thoát exit 11 lúc 07:30:32Z ("HET HAN CHO GATE MO LAI 07:30Z ... het ngan sach thoi gian, khong co luot hop le").
- Ngân sách dùng 1/3 (2 retry chưa dùng — hết thời gian chờ gate, không phải hết ngân sách attempt).

## §4. Sổ đề xuất + median chain (0 lượt mới)

- Median chain (225 attempt quét, 59 hợp lệ — +1 attempt / +0 hợp lệ so với 255): verified_core n GIỮ 70, mean GIỮ 48,1429, min 39,0, max 60,0, over60 0. **P3' GIỮ 75 đề xuất; gap GIỮ 5** (75−70=5). Script build-median-chain-256.py: attempt1 invalid (median 62,0>60). Ledger xcheck: khop=10/47, null/thieu=35, lech=2 (lệch cũ, không phải của đợt 256 — xem median-chain-256-run-out.txt).
- Danh sách 0 lượt hợp lệ (139–256) nay 59 đợt: 139–144, 146, 147, 149, 150, 154–156, 166, 173, 182, 186, 188, 190, 192–194, 196, 199, 203, 205–209, 211, 213, 214, 216–226, 229, 230, 232, 234, 237–239, 241, 243, 245, 246, 249, 250, 253, **256**.
- Distinct-seq: KHÔNG chạy (không có lượt HỢP LỆ để cộng — attempt1 invalid; seq 363 DAT 1/1, stall_truoc=2 chỉ ghi nhận ở mức attempt, KHÔNG cộng vào sổ). **Sổ đề xuất GIỮ 208/211 distinct, occ 324/343** (cơ sở ledger-255-proposed.json giữ nguyên cho 257).
- Labellag (b): chuỗi GIỮ 8 đề xuất; lag5 (b): chuỗi GIỮ 0 đề xuất (xem §3.3).

## §5. Lớp B + spike (1 attempt)

- Attempt1: 0 spike load1 ≥3,0 (load1 max 1,07; sampler n=105).
- RAM-min theo poller T4 (không phải RAM-min chính thức của T5/T9): min 596 MB (poll #83, 06:43:42Z, ngay sau D1 đóng); 14/138 poll RAM<1024 (tất cả quanh D1 + sau D1); 0/138 poll RAM<500.

## §6. Boot / POSTBOOT / Replay / pin

- Boot #219 (btime 1796704963 = 04:42:43Z, boot_id `99a7080d-…`). **Chết ~05:40:07Z (reboot #39), sống 3.444 s** — trong lúc T4 đang setup (giữa lúc T4 kiểm agg-255 05:39:38Z và poll test 05:41:20Z). T4 KHÔNG đo gì trên #219; brief nói yên #121 đo trên #219 nhưng reboot #39 đã giết #219 4m16s sau khi đợt mở. POSTBOOT #219 = FAIL FINAL (đề xuất — T56-256 phán; T4 corroborate: dpkg 2 dòng lúc 05:39:38Z + test poll trên #220 xác nhận boot đã đổi; journal #219 ĐÃ MẤT).
- Boot #220 (btime 1796708407 = 05:40:07Z, boot_id `c913aebb-…`). **Yên #121 đo trên #220.** Chết ~07:40:26Z (reboot #40, SAU khi poller T4 thoát 07:30:32Z — không ảnh hưởng phép đo; nhưng GIẾT batch quét DECODE/W1 đầu của T4 lúc ~07:39–07:40Z + phiên exec — xem §7.2). **Sống 7.208 s** (2h00m19s).
- Boot #221 (btime 1796715626 = 07:40:26Z, boot_id `f881ee35-…`). Boot hiện tại lúc T4 đóng cờ. (m)/POSTBOOT #221 thuộc T56-257/T2-257.
- POSTBOOT #218 = PASS FINAL (T56-256 xác nhận; journal #218 ĐÃ MẤT → verdict khóa; T4 không phán lại).
- POSTBOOT #220 = PASS (đề xuất, CHƯA FINAL — T56-256): poll0 FAIL boot+3m36s (1.146 B / `3d4f1b9d`, libs 0/5) → REPLAY_DONE 06:41:53Z → poll1 PASS boot+57m50s (816 B / `4678dbeb`, libs 5/5, GST 269, apt 13/13). **T4 corroborate:** check-only 15 lần PASS từ poll #81 (06:42:11Z) + cờ T5 POSTBOOT_PASS xuất hiện 06:38:13Z (poll #76 đầu tiên thấy, 06:38:24Z — đệm trong DECODE).
- Replay/pin: Replay #218 = FULL — FINAL đề xuất (T5-256; chuỗi FULL 0 → 1). Replay #219 = CHƯA BẮT ĐẦU (dpkg 2 dòng, cache 0; T5-256). Replay #220 = HOÀN TẤT (REPLAY_DONE 06:41:53Z, dpkg 1.519 / md5 `56b2f50d`; phán FULL thuộc T5-257). Pin-cuối #218 = KHÔNG GHIM — ĐỀ XUẤT (T5-256; parent quyết FINAL). E-247 KHÔNG có lần ghìm mới, tổng GIỮ 11. ENOSPC #217/#218/#219 → T2-256 (UNDETERMINED FINAL đề xuất cả 3).
- T4: dpkg #220: 2→1.519 (replay chạy trong 21 poll đầu: apt>0 ở 21 poll; xong ~05:57Z).

## §7. DECODE + W1 + (A)

### §7.1. (A) — KHÔNG ĐẠT (đề xuất theo P3-256; T4 corroborate mốc thời gian)

- P3 mở DECODE đầu (smoke) 05:49:07Z = +13m16s sau mở đợt, sau mốc 10 phút (05:45:51Z) 3m16s — KHÔNG SỚM. P3-256 §13.1 xác nhận; T56-256 đồng thuận mốc 05:49:07Z.
- Poller T4 quan sát độc lập: DECODE-WINDOW-MO 05:49:16Z (mở giữa poll #10 05:48:30Z flag=0 và poll #11 05:49:16Z flag=1) — khớp marker 05:49:07Z (nằm trong khoảng 46 s giữa 2 poll). DECODE-WINDOW-DONG episode 1: 06:42:11Z (đóng giữa poll #80 06:41:26Z flag=1 và poll #81 06:42:11Z flag=0; ~3.175 s theo poll) — khớp GO 06:41:42Z.
- RMS=0 (A) 2 mẫu [578, 579] ở pass c, 0 chuỗi ≥3 (P3-256 §10.7/§13.1 — T4 không đo lại, chỉ ghi nhận phán của P3) → **(A) KHÔNG ĐẠT; chuỗi (A) 1 → 0 (ĐỨT) đề xuất.** Cơ chế: khoang đói tick ~1,95 s do tải (load1 4,40→6,25 pass c), KHÔNG phải disconnect 254; fix bỏ setTimeout vẫn tại chỗ.

### §7.2. DECODE — quét độc lập 2 lần, khớp từng số đếm đầu mục (CHỈ GHI NHẬN, KHÔNG gán số vi phạm)

- Cửa thật (P3-256 §13.1 + T56-256 đồng thuận): S1 smoke [05:49:07Z, 05:52:23Z] (exit=0, records 2.427); khe G1 15 s (05:52:23–05:52:38Z); D1 driver [05:52:38Z, 06:41:42Z] (marker GO 06:41:42Z; driver xong: normal-a/b/c/d + long đều OK theo driver-256.log).
- Quét lần 1 (scan-windows-256.py, 07:32–07:34Z): tổng file quét mtime=395.146 / birth=395.146. Quét lần 2 (scan-windows-256-outer.py, viết mới độc lập — chạy lại 07:43–07:44Z sau khi reboot #40 giết lần chạy đầu): mtime=395.443 / birth=395.449 (+297/+303 file mới sinh giữa 2 lần quét — file output của các luồng khác + lần quét 1). **S1/D1/G1 khớp từng số đếm đầu mục giữa 2 lần quét.** LƯU Ý script: outer chỉ in tối đa 20 dòng/file-list (slice `[:20]`) nên đối chiếu lần 2 chỉ theo số đếm đầu mục, không theo từng tên file — bài học: bỏ `[:20]` ở các đợt sau (đợt 255 D1 chỉ 13 file nên chưa chạm ngưỡng).
- S1 [05:49:07–05:52:23Z]: mtime repo-1=0 (trừ dist=0). hidden_files (trừ round256-t4)=6: T56 2 + T5 3 + P3 1 (smoke JSON). birth-time=8: + P3 smoke log + T7 appendix256.txt. Ngoài P3: mtime 5 (T5 3 + T56 2), birth 6 (T5 3 + T56 2 + T7 1). Khớp từng file với quét của P3-256 §13.2 (P3 đếm theo birth: 8 file = P3 2 + ngoài 6).
- D1 [05:52:38–06:41:42Z]: mtime repo-1=0 (trừ dist=0). hidden_files (trừ round256-t4)=28: P3 15 + P1 2 + T5 5 + T56 3 + T7 3. birth-time=32: P3 17 + P1 2 + T5 7 + T56 4 + T7 2. Ngoài P3: mtime 13, birth 15. Hợp (union mtime∪birth): P3 17 + `conc256-d.log` (birth 06:41:42.089Z — 89 ms sau biên đóng, xem dưới) = 18; ngoài P3 17 (P1 2 + T5 7 + T56 4 + T7 3 + T9 1 — T9 theo quét đương thời của P3). Tổng union 35 — khớp con số "35 file" của P3 §13.2 (P3 ghi "P3 20 file" là SAI số học: 20+17=37 ≠ 35; đếm lại của T4: P3 18, ngoài 17, tổng 35).
- T9 `b2-spikes.log`: P3 §13.2 (quét đương thời 06:43:55–06:46:19Z) ghi mtime 06:41:34Z trong D1 (8 s trước khi D1 đóng). Quét của T4 (07:32Z) KHÔNG bắt được (mtime hiện 07:39:24Z — T9 ghi lại nhiều lần sau D1; cùng hiện tượng lệch scan (h)-254/(3)-255). T4 GHI NHẬN phát hiện của P3, KHÔNG gán F-number.
- 2 file biên D1-đóng (mtime/birth 06:41:42.0xxZ, trong cùng giây với marker GO 06:41:42Z): `conc256-d.log` (birth=mtime 06:41:42.089Z) + `probe-256-longA-normal-d.log` (mtime 06:41:42.096Z, birth 06:33:22Z trong D1) — quét strict [.., 06:41:42.000Z) của T4 loại cả 2 khỏi D1-mtime; P3 tính vào D1. Parent/T10 phán ranh giới giây biên.
- G1-khe [05:52:23–05:52:38Z]: mtime repo-1=0; hidden_files (trừ round256-t4)=2 (P1 wait-decode256.log + P3 smoke log); birth-time=0. Ngoài P3: mtime 1 (P1), birth 0. Khớp P3 ("G1: P1 1 file"). LƯU Ý quy ước biên: 5 file P3 sinh đúng 05:52:38Z (driver-256-nohup.out, driver-256.log, early-rate-watcher256-nohup.out, early-rate256.log, normal-long.log) — P3 tính vào G1, T4 tính vào D1 (strict [a,b): birth 05:52:38Z ∉ G1 [05:52:23, 05:52:38)). Cùng file, khác quy ước biên — parent/T10 phán.
- T4 tự thân: **0 lần ghi trong S1, 0 lần ghi trong D1, 0 lần ghi trong G1** (kiểm trực tiếp: `find round256-t4 -newermt` trong cửa = 0 file; poller chỉ đệm log trong bộ nhớ khi marker bật, xả sau khi marker sạch — F-227-T4-2; check-only bị BỎ QUA trong cửa; mọi lần ghi tay của T4 đều trước S1 hoặc sau D1 đóng, gate CLEAR).
- Reboot #40 giết batch quét đầu: quét lần 2 + W1 chạy lại 07:43–07:44Z sau reboot; số đếm lần 2 khớp lần 1 từng đầu mục.
- T4 CHỈ GHI NHẬN — parent/T10 phán có tính là vi phạm DECODE hay không. Neo DECODE vào đợt 256 là 95 (parent-255).

### §7.3. W1 — 1 cửa, CÓ SỰ KIỆN (W1-1)

- W1-1 attempt1 [07:17:21–07:21:07Z] rc=0 — **CÓ SỰ KIỆN** (hidden_files, repo-1 0): mtime repo-1=0 (trừ dist=0); hidden_files (trừ round256-t4)=11 — TẤT CẢ P1 (run-B-launch.log, run-B.log, compare-runB-stdout.log, exptraj-runB-stdout.log, compare-seek-runB-stdout.log, 4× `.cmp-*.png`, compare-256-p1-results.json, exp-traj256-results.json — mtime 07:17:23–07:17:31Z, 10 s đầu cửa); birth-time=22 (10 file T4 — file attempt của chính T4; P2 1 file: PHASE9_ROUND256_P2_LIMITS.md, birth 07:19:23.718Z; P1 11 file: + run-C-launch.log + run-C.log, birth 07:19:22Z). Hậu quả: KHÔNG CÓ (repo-1 0; attempt1 vẫn exit 0, 20/20, lop B DAT 5/5, 0 spike; median 62,0 invalid vì tải riêng, không liên quan W1; P1 tự báo gate chặn đúng 2 lần — run C launch đầu 07:19:22Z không flip MODE + compare-seek run B lần đầu exit 1 — cả 2 chạy lại thành công sau khi W1 hết, kết quả khớp). P1 tự báo khớp từng mốc (LIMITS P1-256 §115: W1-ACTIVE lên ~07:17Z, chặn đúng 2 lần; W1 hết ~07:21:15Z — chênh 8 s so với attempt-done 07:21:07Z của T4, do P1 quan sát theo chu kỳ poll của họ). Parent phán mức độ (xem F-256-T4-1).
- File biên: `.cmp-comb720__deint-d05-at2-709.png` — quét W1 liệt kê theo birth, nhưng stat trực tiếp cho birth=mtime=07:17:18.234Z (2,8 s TRƯỚC khi cửa mở 07:17:21Z) — KHÔNG tính là sự kiện W1 (nhiều khả năng P1 thay file bằng atomic rename sau khi quét; kiểm lại bằng đúng logic lọc của script: OUT). 3 png seek1/2/3: birth 07:17:19–07:17:21Z trong cửa, mtime 07:21:26–07:21:31Z sau cửa (retry compare-seek run B sau khi W1 hết — khớp tự báo P1).
- Chuỗi W1 vào đợt 0 — parent quyết (W1-1 có sự kiện F-256-T4-1 nên chuỗi GIỮ 0 đề xuất; nếu parent phán 0 F thì chuỗi 0 → 1).

## §8. (m) handoff — số các luồng đã nộp lúc T4 đóng cờ (~07:52Z; P4, T8 CHƯA nộp)

- P1-256 (19.583 B, mtime 07:47:48Z): MAE stab10 A 20,70 / B 16,99 / C 17,14 — KHÔNG ĐẠT (không arm nào ≤15); FPS KHÔNG ĐÁNH GIÁ ĐƯỢC (cả 3 run đều sập); A/B KHÔNG tách được cơ chế stride (skippedDelta=0); quyết cuối: REVERT hot path về frame-2 (MODE=frame; bundle run B). W1 tự báo khớp T4 (xem §7.3). Timeline P1 ghi reboot #40 ~07:40:26Z (khớp T4) + click-test cuối 07:41–07:47+.
- P2-256 (44.319 B): tone 0/56 ĐẠT (chuỗi 10 → 11); VID 0/28 ĐẠT; cửa sổ đầu vid 4/4 SẠCH lần 4 (chuỗi 3 → 4); volkey A 8/8 ĐẠT cả v1/v2 lần 2; W1' 4/4 ĐẠT (chuỗi ≤0,0315 dB 5 → 9); đồng hồ đủ điều kiện ĐẠT chuẩn (ii) (q2+q3 đều 4/4; chuỗi 1 → 2); postfix mix 2/2 SẠCH; 3 bundle A/B không chênh lệch đo được.
- P3-256: (A) KHÔNG ĐẠT (RMS=0 2 mẫu pass c; chuỗi (A) 1 → 0 đề xuất); Smoke S1 [05:49:07Z, 05:52:23Z] exit=0 (records 2.427); Driver D1 [05:52:38Z, 06:41:42Z] 5/5 OK (normal-a/b/c/d + long); G1 15 s; quét DECODE §13.2 (xem §7.2).
- P4-256: CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có.
- T01-256 (38.277 B): survey #219 12/12; #218 chết ~04:42:43Z (reboot #38), sống 3.699 s; GAP §183 ĐÃ APPEND 05:41Z; #218 chưa từng survey 12/12 → KHÔNG tự cộng vào marker; đề xuất marker 145 → 146 (chỉ +#219). LƯU Ý: T5-256 cho rằng T01 §1/§4 về "#218 chết 04:42:43Z" + "không có reboot mới tới 05:44Z" là SAI — T10-256b đã ghi nhận (cc256-status-open.md); phần survey #219 12/12 (§2) VẪN HỢP LỆ.
- T1-256 (8.322 B): backfill claimed VẪN REVERT — 3 run vẫn NULL ở lần đọc #5; phantom GIỮ 21; sub-60 GIỮ 27 run / tổng cf 250.
- T2-256 (18.152 B): (m) #218 = 1 FINAL đề xuất (n 111/128 → 112/129); (m) #219 = 0 FINAL đề xuất (n 112/129 → 112/130); ENOSPC #217/#218/#219 = UNDETERMINED FINAL đề xuất; (m) #220 thô cho T2-257: 57,199/57,337/57,376 ms (run 0ba28ac4).
- T5-256 (50.920 B): Replay #218 = FULL — FINAL đề xuất (chuỗi FULL 0 → 1); (m) #218 = 1 FINAL đề xuất; (m) #219 = 0 FINAL đề xuất; pin-cuối #218 = KHÔNG GHIM — ĐỀ XUẤT; E-247 GIỮ 11; RAM-min 255 đầy đủ = 249.112 main / 286.808 live — KHÔNG PHẢI KỶ LỤC; B2 #65 (255) = 441 spike; Live #73 (255) = KHÔNG ĐẠT; Replay #219 = CHƯA BẮT ĐẦU; Replay #220 = HOÀN TẤT (phán FULL thuộc T5-257); Fold GIỮ #17; libevent số đứng 38 → 39; cell đóng băng KHÔNG tái diễn trên #218/#219; T5 tự báo 0 vi phạm DECODE/W1.
- T56-256 (34.796 B): POSTBOOT #218 = PASS FINAL; #219 = FAIL FINAL; #220 = PASS đề xuất (CHƯA FINAL); STALE GIỮ 21; prune 125: 1 xóa, queue 62 → 61, tồn đọng GIỮ 35; watcher-256 pid 14572 ĐANG CHẠY trên #220 (END 08:35:51Z); 0 vi phạm gate repo-1; 4 lần ghi kit-dir trong D1 (F-256-T56-13 — poll1 #220 06:37:57Z trong D1, tự báo).
- T7-256 (57.694 B): CA #87 TÍNH (parent đã quyết); CA #88 = run 0ba28ac4 CHƯA PHÁN (đang chạy); OUTAGE MỚI #23 trong cửa sổ đợt 255 đầy đủ (đề xuất); F-218 case #40 = 31ae1aea (ADOPTED); (c2) GIỮ 11; backfill claimed VẪN REVERT.
- T8-256: CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có (O8 / harness 84l10/85m4/86n2).
- T9-256 (48.261 B): pin #218: 92 mẫu/sampler, balloon chạm ĐÚNG CEIL 7 lần/sampler, runs [2,1,2,2], mẫu cuối 96,29% CEIL; pin #219: KHÔNG CÓ SỐ LIỆU SAMPLER; pin #220: CHƯA PHÁN; RAM-min 255 đầy đủ = 249.112 main / 286.808 live (khớp T5); RAM-min 256 (frozen lúc nộp) = 415.120 main / 397.512 live; cell đóng băng KHÔNG TÁI DIỄN trên #218.
- (q) đề xuất: **T10-256 = 45, parent-256 = 46** (parent-255 = 45; +1 T10, +1 parent theo lệ).

## §9. F-numbers (T4-256)

- **F-256-T4-1 (mới — W1-1, P1 + P2):** P1 ghi 11 file (mtime 07:17:23–07:17:31Z) + P1 2 file birth (run-C-launch.log, run-C.log, 07:19:22Z) + P2 1 file birth (PHASE9_ROUND256_P2_LIMITS.md, 07:19:23.718Z) trong cửa W1-1 (attempt1, 07:17:21–07:21:07Z). Hậu quả: KHÔNG CÓ (repo-1 0; attempt1 vẫn exit 0, 20/20, lop B DAT 5/5, 0 spike; P1 tự báo gate chặn đúng 2 lần, chạy lại thành công). Parent phán mức độ (tiền lệ F-255-T4-1: F NHẸ — hậu quả 0).
- F-255-T4-1 (W1-1 đợt 255, P1+T8+P2): KHÔNG tái diễn dưới dạng 8 file; dạng khác xuất hiện ở W1-1 đợt 256 (F-256-T4-1, 14 file, hậu quả 0).
- F-254-T4-2 (P2 51 file trong W1-3 đợt 254, F NHẸ): KHÔNG tái diễn.
- F-253-T4-1 (cập nhật tree-md5 chậm): KHÔNG tái diễn — tree đổi 06:44:00Z, phát hiện poll #84 06:44:28Z, cập nhật 06:46:40Z (gate CLEAR), trong cùng lượt kiểm tra định kỳ.
- F-252-T4-1 (analyzer trong W1): KHÔNG tái diễn — analyzer chạy NGOÀI cửa attempt (quyết (p)-179); wait_markers_clear 900s trước run-analyzers (marker sạch lúc đó).
- F-250-T4-16 (cập nhật tree-md5 chậm): KHÔNG tái diễn (xem §2).
- F-245-T4-14 (lỗi date): KHÔNG tái diễn.
- F-227-T4-2 (poller ghi trong cửa): KHÔNG tái diễn — 0 file T4 nào có mtime trong S1/D1 (kiểm trực tiếp); poller đệm log trong bộ nhớ khi marker bật.
- DECODE: T4 CHỈ GHI NHẬN (§7.2), không gán F-number cho các sự kiện của luồng khác (S1: T5 3 + T56 2 + T7 1 ngoài P3; G1: P1 1; D1: P1 2 + T5 7 + T56 4 + T7 3 + T9 1 — parent phán).
- 0 vi phạm gate của T4 trong đợt (gate256.sh CLEAR 6/6 trước mọi lần ghi tay — lần cuối 07:43:06Z trước khi chạy lại quét; poller port-bound waiter F-227-T4-2 giữ log trong bộ nhớ khi marker bật; T4 tự thân 0 lần ghi trong S1/D1/G1).

## §10. Trạng thái nộp cờ

- T4-256 nộp: docs/PHASE9_ROUND256_T4_LIMITS.md + .done 0 B; paths stage tại ~/workspace/repo-1-push/paths-loop/phase9-round256-t4.txt (2 entry: LIMITS + .done).
- Đã nộp lúc T4 đóng cờ (11/14): P1, P2, P3, T01, T1, T2, T4, T5, T56, T7, T9. Chưa nộp: P4, T8 (+ T10 closer).
- Poller T4-256 đã thoát exit 11 (HET HAN CHO GATE MO LAI 07:30Z, 0 lượt hợp lệ); monitor đã thoát cùng lúc (hết vòng canh 07:35Z). Không còn tiến trình T4 nào chạy.
- Chờ push 204–255 = 649 batch / 2.941 entry / 2.761 đường dẫn / 2.717 file mới + 1 file oversize 6,4 MB benchmarks/results/webkit-blob-flaky-96x3.json (số phận chưa quyết). Cộng đợt 256 sau khi T10 đóng mới tính được.

## §11. CẬP NHẬT NEO — parent ĐÃ ĐÓNG 255 TRƯỚC KHI ĐỢT 256 MỞ

- Agg-255 xác minh trên đĩa lúc 05:39Z: docs/PHASE9_ROUND255_LIMITS.md 52.981 B / md5 f4cdeb44, ĐỢT SẠCH #36, (q) parent-255 = 45, §14.2 đầy 17 bullet (a)–(q). Mọi neo trong LIMITS này đã khớp từ lúc viết (P3' 75; median n 70, mean 48,1429; gap 5; sổ đề xuất 208/211 distinct, occ 324/343; labellag (b) chuỗi 8; lag5 (b) chuỗi 0; DECODE 95; W1 chuỗi 0; (A) chuỗi 1; tree-md5 neo a6fa8495 lúc mở đợt — xem §2).
- Reboot #39 #219→#220 lúc ~05:40:07Z, TRƯỚC khi T4 chạy poll test (05:41:20Z) — T4 không đo gì trên #219; yên #121 đo trên boot #220 (khác brief). Reboot #40 #220→#221 lúc 07:40:26Z, SAU khi poller thoát — giết batch quét đầu của T4 + phiên exec, phải chạy lại quét (số đếm khớp).
- (1) Yên #121: 0 lượt hợp lệ — attempt1 duy nhất median 62,0 > 60 (fail-closed); retry không mở được cửa trước hạn cắt. Lần đầu tiên kể từ đợt 253 có đợt 0 lượt hợp lệ (chuỗi lượt hợp lệ 2 → 0 ĐỨT).
- (2) Cửa yên mở muộn và chỉ mở 1 lần: DECODE đóng 06:41:42Z + T5 flag 06:38:13Z nhưng tải/blockers giữ cửa đóng tới 07:17:21Z (poll #127); sau attempt1, gate không mở lại (load5 2,03–2,52 + vite preview :5193).
- (3) Quét DECODE muộn bỏ sót mtime trong cửa (T9 b2-spikes.log — tiền lệ (h)-254/(3)-255): file bị ghi lại sau khi cửa đóng thì mtime trôi khỏi cửa; quét càng gần lúc đóng cửa càng chính xác; lấy quét đương thời của P3 làm bằng chứng.
- (4) Outer scan [:20]: script quét đối chiếu chỉ in tối đa 20 dòng/list — đợt 256 D1 có 28/32 nên số đếm đầu mục khớp nhưng danh sách in thiếu; bài học: bỏ [:20] ở các đợt sau.
- (5) (A) KHÔNG ĐẠT trở lại (2 mẫu, sau 0 mẫu ở 255) — khoang đói tick do tải, không phải disconnect; chuỗi (A) 1 → 0 (đứt) đề xuất.
- (6) W1-1: P1 + P2 ghi trong cửa attempt — P1 tự báo gate chặn đúng (run C không flip MODE, seek B retry thành công); hậu quả 0.

---
*T4-256 (đo yên #121), nộp ~07:5xZ 08/12/2026. Kit: ~/workspace/goals/capcut-clone-video-editor/hidden_files/round256-t4/ (poll-t4.log 69.309 B, chain-t4.log 51.128 B, stats-256-out.txt, spike-report-256-out.txt, scan-windows-256-out.txt, scan-windows-256-outer-out.txt, scan-windows-256-w1-out.txt, median-chain-256.json, attempt-done-attempt1-c913aebb, preview-b-f3-flip-webkit-t4-attempt1-c913aebb.json 2.876.021 B + analyzer).*

## §12. BỔ SUNG — REBOOT #39 GIỮA ĐỢT (worker xác minh độc lập trên đĩa 05:46:32Z; T10-256b đã ghi nhận)

- Worker xác minh độc lập 05:46:32Z: boot #219 CHẾT ~05:40:07Z (btime 1796704963 = 04:42:43Z → 1796708407 = 05:40:07Z; #219 sống 3.444 s); boot mới #220, boot_id `c913aebb-8dce-4d0b-bde0-46f61e0e716d`; journal #219 ĐÃ MẤT. T10-256b kiểm độc lập 2 lần (05:42:56Z + 05:44:41Z, khớp từng số — uptime -s = 05:40:07; /proc/uptime 169,21 s @05:42:56Z và 274,41 s @05:44:41Z; journalctl --list-boots chỉ idx 0 = c913aebb) và đã ghi vào hidden_files/round256-t10/cc256-status-open.md (ghi 05:46Z).
- **0 attempt bị giết bởi reboot #39.** Thời gian biểu T4: kiểm agg-255 + setup check-files 05:39:38Z trên #219 (chưa đo gì, chưa attempt nào); reboot #39 lúc ~05:40:07Z; poll test 05:41:20Z ĐÃ trên #220 (boot=c913aebb, btime 05:40:07Z); poller chính khởi động 05:41:35Z trên #220 (chain-t4.log dòng 1: boot=2026-12-08 05:40:07 boot_id=c913aebb-8dce-4d0b-bde0-46f61e0e716d); attempt1 duy nhất khởi động 07:17:21Z trên #220 (boot lúc bắt đầu = boot hiện tại = 05:40:07 — chain-t4.log dòng 474). File attempt sớm nhất: t4-attempt-inner.sh + run-attempt-256.sh, mtime 05:40:39Z (SAU reboot, trên #220); mọi artifact attempt1 đều 07:17:21Z trở đi.
- **Kiểm tra file bắt buộc LẠI trên boot mới trước khi đo (quy tắc đứng đợt 158):** khi cửa yên mở ở poll #127 (07:17:21Z), poller chạy CHECK-FILES cho attempt1-c913aebb và ĐẠT ĐỦ: probe121t3-ghost-k7.webkit.mjs, b.json, vite.t4-temp.config.mjs, t4-attempt-inner.sh, run-attempt-256.sh, run-analyzers-256.sh, check-classb-t4.sh, poll-wait-t4-256.sh, 7 analyzer .py (c2coverage, c2drawlog, labellag, lag5, p1p3p7, perpass, skiplatest) + stall/tickcost/wallbands, vcut-vite-lock-v2.sh, vcut-webkit-postboot-check.sh, stripes-nonperiodic.mp4, preview.tsx md5=b4c2c092 == tree-md5.txt → "DU FILE, md5 dung — chay attempt duoc" (chain-t4.log dòng 5–27). Đo lại (attempt1) chạy 07:17:21–07:21:07Z trên #220.
- Hệ quả đã ghi ở §6/§11 đứng nguyên: POSTBOOT #219 = FAIL FINAL (đề xuất); yên #121 đo trên #220 (khác brief); T10-256b lưu ý T01-256 §1/§4 ("không có reboot mới tới 05:44Z") là SAI — phần survey #219 12/12 của T01 vẫn hợp lệ (xem §8).

*Bổ sung ghi lúc ~07:55Z 08/12/2026, sau khi nộp cờ lần đầu 07:53Z (gate256.sh CLEAR 6/6 trước khi ghi). Chỉ sửa LIMITS; .done + paths không đổi.*
