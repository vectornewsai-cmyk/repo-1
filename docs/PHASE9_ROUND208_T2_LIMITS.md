# PHASE 9 — ROUND 208 — T2: (m) #141 FINAL + FULL180/B-#135 + (m) #56 + EPERM + BLIND WALK — LIMITS

**Đợt:** 208. **Luồng:** T2 — nền: phân loại CUỐI (m) #141 + tính FULL180 cho B-#135 + cập nhật (m) #56, EPERM, blind walk.
**Mở:** lượt cron 00:35:51 +07 29/11/2026 (run 219). **Hạn cờ:** ~20:00Z. **Hạn cứng:** 20:35:51Z 28/11/2026. **Đóng T2:** ~18:45Z.
**Trạng thái:** ĐÃ ĐÓNG. **(m) #141 FINAL = 0 (KHÔNG DƯƠNG)** — đứng với THÔ 0; **n 65/71 → 65/72**. Tính robust: **TRUNG BÌNH, nghiêng MẠNH** (xem §1.3 — biên thô 2,411 s VƯỢT sai số đồng hồ ~1 s; góc cực bi quan vẫn NGOÀI biên 0,09 s; parent quyết cuối). **FULL180 + B-#135: TÍNH XONG — B-#135 = TRUE cả hai cách đọc.** **(m) #56 lần thứ 50: 3 hướng mới, tổng 218, vẫn CONDITIONAL.** **EPERM: sóng TẮT** (probe #127 + sweep #127: 0 sóng thật). **Blind walk: KHÔNG ĐỔI** (merged 15.381 second-marks; U max 9.316 s; witness #87–#140: 110 jump witness, 0 THẬT; hole-recheck lần 51: NEW=0; evidence 41-list 0/41, 349-list 0/349; #100 0/6; CERT/FULL GIỮ 76/91).

**Nguồn quyết DUY NHẤT:** aggregate 207 THẬT `docs/PHASE9_ROUND207_LIMITS.md` (99.166 B, md5 ff28ed36ab97a8ecde3233acc1b870b1, §14.2 parent 25 quyết (a)–(s), SẠCH lần sạch thứ mười một); aggregate 206 THẬT (76.523 B, md5 843864a9, §14.2 parent, ĐIỀN SẴN lần 21); aggregate 205 THẬT (74.724 B, md5 ba445baa); aggregate 204 THẬT (53.362 B, md5 9e93a3cc, §14.2 SẠCH lần sạch thứ mười). KHÔNG trích bản giả aggregate 204 (57.310 B, md5 140c0a53) — đã cách ly tại `hidden_files/round204-fabricated-0904Z/`. Quyết dùng: (e) #141 XÁC NHẬN (`77a13500`, btime 16:21:32Z), marker 89 → 90; (f) (m) #140 FINAL 1 (DƯƠNG, robust TRUNG BÌNH), #141 THÔ 0 HOÃN phân loại CUỐI sang T2-208, n 65/71; (d) FULL179 ĐỨNG (n=179), FULL180 + B-#135 PENDING chờ T2-208; (c) POSTBOOT #141 CHƯA CÓ cờ; (h) E-247 VẪN MỞ, #141 KHÔNG tính 2/3; (m) #56 lần 49 CONDITIONAL (215 hướng); EPERM sóng TẮT; blind walk CERT/FULL GIỮ 76/91; #100 0/6.

## §0. Tóm tắt số

| Hạng mục | Kết quả đợt 208 |
|---|---|
| (m) #141 | THÔ 0 → **FINAL 0 (KHÔNG DƯƠNG)**; n **65/71 → 65/72** (robust TRUNG BÌNH, nghiêng MẠNH, §1.3) |
| FULL180 / B-#135 | **TÍNH XONG** — FULL180 n=180, mean 1h54'09", median 1h57'59", p10 1.730,25 s, p90 11.980,70 s; **B-#135 = TRUE cả hai cách đọc** (§1.4) |
| (m) #56 | lần 50, +3 hướng (ccxvi–ccxviii), tổng **218**, vẫn **CONDITIONAL** (§4) |
| EPERM | probe #127 + sweep #127: **0 sóng thật**, sóng TẮT (§2) |
| Blind walk | merged **15.381** marks; U max **9.316 s**; witness **110 jump, 0 THẬT**; hole-recheck lần 51 **NEW=0**; evidence 0/41 + 0/349; #100 **0/6** (§3) |
| W1 | kiểm cả hai đường nhiều lần, lần cuối ~18:40Z: đều vắng — **0 vi phạm** (§6) |
| Boot | **#141** (77a13500, btime 16:21:32Z) lúc đóng cờ 18:40Z; không có boot mới sau #141 |

## §1. (m) #141 — phân loại CUỐI + FULL180/B-#135

### §1.1 Số tươi DB (đo lại độc lập, khớp T7-207 §5 + T01-208 §2 từng số)

Truy vấn `muse.db` bảng `scheduler.events` (~18:15Z 28/11/2026):

- Requeue eid **11973** `requeued_after_restart` **16:22:24.211216Z**, run 218 (`45afda3d-dab2-41a8-ae49-7b1d9b4e7102`) = **btime +52,211216 s** (btime #141 = 16:21:32Z, epoch 1795882892).
- Dispatched eid 11974 **+52,321560 s**; reattached eid 11975 **+52,421434 s**.
- Event cuối trước eid 11972 `succeeded` 16:15:34.249081Z; **lặng 409,962135 s**; ID liên tục; **0 event trong cửa [16:22:05Z, 16:22:21,8Z)**.
- Chỉ có **1 requeue ≥ eid 11973** (eid 11973); max eid **11999** lúc đọc.
- Boot hiện tại trên máy sống: `77a13500-7fd9-4e58-827d-aaff577d4710`, `uptime -s` = 16:21:32Z — khớp btime #141.

### §1.2 Drift đồng hồ local (đo tươi, Cloudflare Date header)

- T2-207 (15:08–15:14Z): run1 mean +0,534 → d ≈ 1,03 s; run2 dense mean +0,822, median +0,795 → d ≈ 1,32 s.
- T2-208 run1 (18:16:17–26Z, 5 mẫu, `drift208.py`/`drift208-run1.log`): **+0,081..+0,945 s, mean +0,515** → d ≈ 1,02 s.
- T2-208 run2 dense (18:16:40–18:17:01Z, 15 mẫu, sleep 0,3, `drift208c.py`/`drift208-run2dense.log`): **−0,096..+0,858 s, mean +0,426, median +0,374** → d ≈ 0,93 s (RTT 1,01–1,40 s).
- **F-208-T2-1 (đồng hồ):** d GIẢM từ ~1,32 s (15:14Z) xuống ~0,93 s (18:16Z) — drift KHÔNG đơn điệu; giả định trôi đều ~−40 ppm dùng để ngoại suy ngược cho #140 bị YẾU ĐI (không đổi kết luận #140 — mọi ước lượng trung tâm vẫn TRONG; xem §1.3). T01-208 eyeball độc lập: local chậm ~1 s (18:16:07Z vs CF-Date 18:16:08) — KHỚP.

### §1.3 Phân tích hiệu chỉnh + quyết FINAL = 0

**Model A** (DB clock ≈ true time — chuẩn đứng; hiệu chỉnh = raw − d − frac, frac = cắt-ngạn btime ∈ [0,1)):

- d(16:22:24) kẹp giữa hai lần đo tươi: 15:08–15:14Z d ≈ 1,03–1,32 s; 18:16–18:17Z d ≈ 0,93–1,02 s → d(16:22) ∈ **[0,9; 1,32]**, trung tâm ~1,1 s.
- Ước lượng trung tâm (d=1,1, frac=0,5): **50,611 s — NGOÀI biên trên 0,811 s**.
- Toàn dải (d 0,9–1,32, frac 0–1): **49,89–51,31 s** — góc cực bi quan nhất (d=1,32, frac=1) cho 49,89 s, vẫn NGOÀI 0,09 s.
- Đảo thành 1 chỉ khi d + frac > 2,411 s, tức d(16:22:24) > 1,411 s (với frac=1) — mâu thuẫn MỌI phép đo CF tươi kẹp sự kiện (d tối đa ≈ 1,32 s).
- Dưới Model B (DB clock = local wall) true offset = 52,211 − frac ∈ (51,21; 52,21] s — NGOÀI tối thiểu 1,41 s — cùng hướng.

**Tính robust: TRUNG BÌNH, nghiêng MẠNH** — biên thô 2,411 s VƯỢT sai số đồng hồ ~1 s (mạnh hơn #140 với biên 0,282 s); mọi ước lượng trung tâm đều NGOÀI 0,6–0,8 s; ngay cả góc cực bi quan vẫn NGOÀI. **Parent quyết cuối.**

**Quyết: (m) #141 FINAL = 0 (KHÔNG DƯƠNG) — đứng với THÔ 0; n ứng viên 65/71 → 65/72** (mẫu số +1 vì boot mới, tử số không đổi).

**F-208-T2-6 (xu hướng):** requeue vượt biên trên lần thứ hai liên tiếp (#140 +0,282 s → #141 +2,411 s); offset đang trôi xa dần khỏi cửa [33; 49,8] (50,082 s → 52,211 s). Nếu #142 vượt tiếp, T2-209 xem lại cửa có còn mô tả đúng daemon startup recovery không — T2-208 KHÔNG tự nới cửa.

### §1.4 FULL180 + B-#135: TÍNH XONG (m-check208.py, EXIT=0)

`m-check208.py` (điền `GAP_140_141 = 18486`, chạy lại cả hai cách đọc; log `m-check208.log`): FULL179 kiểm chứng lại khớp parent-206 (d) — n=179, mean 1h53'04", median 1h57'56", p10 1.725,00 s, p90 11.714,20 s; gap 5826 s KHÔNG nằm trong chuỗi (biến thể (a)); gap #134→#135 = 7.301 s và #139→#140 = 7.156 s kiểm từ epoch thô.

- **FULL180: n=180, mean 1h54'09" (6.848,95 s), median 1h57'59" (7.079,00 s), p10 1.730,25 s, p90 11.980,70 s, sd 1h05'01", min 0h00'55", max 5h58'13"**; trong 90–150' = 97, <60' = 35, >180' = 24, >240' = 11. Gap #140→#141 = 18.486 s (1795882892 − 1795864406).
- **B-#135 (công thức parent, FULL180): neo #134 btime 21:05:15Z 27/11 (epoch 1795813515), band [21:34:05Z 27/11, 00:24:55Z 28/11]** (p10-edge 1795815245,2; p90-edge 1795825495,7); btime #135 epoch 1795820816 = 23:06:56Z 27/11: **INSIDE (biên lo 5.571 s, hi 4.679 s) → B-#135 = TRUE**.
- Cross-check (n-convention, FULL179 làm chuỗi): band [21:34:00Z, 00:20:29Z] — **B-#135 = TRUE** (gap 7.301 s).
- **Chuỗi B GIỮ 1** (B-#134 = TRUE dưới cả hai cách đọc từ đợt 207; B-#135 = TRUE đợt này).
- Tốc độ reboot tới #141: 216 reboot / 428,06 h = **1 per 118,9 phút** (tới #140: 1 per 118,0 phút).
- Counting-A (#113/#114/#115) vẫn KHÔNG tính được (btime #106 chưa biết); chuỗi **GIỮ 7**.

## §2. EPERM — sóng TẮT

- **Probe #127:** 18:23:23Z, boot 77a13500 (#141), tmp+ws ok=2 fail=0 (`eperm-probe208.py`/`eperm-probe208.log`; heartbeat n=127).
- **Sweep #127:** cửa [probe #126 15:17:26Z, probe #127 18:23:23Z], **220 file *.log, 2 file có hit, 10 occurrence — toàn tự trích** (`eperm-sweep207.log` trích kết luận sweep #126: CẢNH BÁO 2, Operation not permitted 2, "sóng EPERM đã tắt" 3; `round207-t8/o8-207t8.log` trích "sóng EPERM đã tắt" 3). **0 sóng thật — wave OFF.** (Lỗi nhỏ khi tạo sweep: sed thay kép làm W0=W1; đã sửa trực tiếp W0=15:17:26Z, W1=18:23:23Z qua `muse.edit` — cùng bẫy đợt 207.)

## §3. Blind walk — KHÔNG ĐỔI

B0 = 2026-11-21T11:15:18Z (1795259718, đứng); B1 = 2026-11-28T18:34:16Z (1795890856); cửa sổ 631.138 s. Gen (`blind208-gen.py`, EXIT=0, gate clear + W1 clear cả hai đường trước mỗi scope, waits=0): repo-1 **9.798 file**, hidden_files **20.785 file**, outside **32.748 file** (1 dòng stderr: `find: '/home/hatch/.stagged-uploads': Permission denied` — y hệt 204/205/206/207), tmp **6 file** (207: 3.268 — /tmp bị xóa bởi reboot #141, đúng kỳ vọng), fifth scope **26 file**.

- **Merged:** 15.381 second-marks duy nhất (207: 15.293). FILE gaps: R max 1.344 s OPEN / S max 3.235 s OPEN / T max 627 s CLOSED / U max 9.316 s OPEN — **y hệt 205/206/207 từng số**.
- **Content:** UNION-A: R 1.222 s OPEN / S **817 s CLOSED** / T 38 s CLOSED / U 9.316 s OPEN. UNION-B: R 1.211 s OPEN / S 591 s CLOSED / U 8.372 s OPEN (T = UNION-A 38 s CLOSED, không có system mark). VARIANT R: 1.211 s OPEN. replay-watch-206: 351 dòng; replay-watch-207: 160 dòng; replay-watch-208: 8 dòng; ram-sampler-206: 129 dòng; ram-sampler-207: 108 dòng; ram-sampler-208: 14 dòng.
- **F-208-T2-2 (S UNION-A nới 662 → 817 s):** S UNION-A max widened từ 662 s (đợt 207) lên 817 s (14:25:21Z → 14:38:58Z) — mốc content 14:36:23Z mất do runtime file bị ghi đè (cùng mẫu đã ghi ở H-S3 các đợt trước). UNION-B S KHÔNG ĐỔI 591 s; S vẫn CLOSED cả hai union — không đổi verdict.
- **SYS77A1 MỚI:** #141-head 16:21:51Z = btime +19 s (T01-208 survey trực tiếp 18:14:47Z + 18:16:06Z: journal first msg 1795882911,03 = btime +19,03 s; wtmp begins 16:21:50Z +18 s; /proc/1 start_ticks 1803 = btime +18,03 s) — đã thêm vào union_b (`blind208-content.py`). SYS #138-head VẪN KHÔNG thêm (không có direct head measurement trên record — tiền lệ F-187-T2-3).
- **Sessions:** exec-logs có mtime trong cửa sổ: 368; skipped own 43; R/S/T heads/tails như kỳ vọng; jump witness #83–#86 (proc_091038c27c0a.log). U-tail [18:15:09Z..18:34:16Z]: repo-1 56 / hidden_files 253 / outside 94 / tmp 6 / fifthscope 0.
- **Witness #87–#140:** **110 jump witness, 0 THẬT** (#87–#114: 1 mỗi cái; #115–#127: 2; #128: 3; #129: 4; #130–#132: 3; #133: 7; #134: 3; #135: 6; #136: 4; #137: 6; #138: 5; #139: 5; **#140: 4** — 2 log ngày (00:01–23:56Z, 00:00–23:58Z), log T9-207 proc_1896db054a87 (14:58:29–16:47:51Z, trích lý do restart sau reboot #141 — phân tích của chính T9, không phải hoạt động độc lập), log phiên parent proc_19f255997e0d (25/11–28/11). Số lượng tăng so với đợt 207 (#136: 3 → 4, #137: 5 → 6, #138: 4 → 5, #139: 4 → 5) vì B1 kéo dài — đều là quote-span, 0 THẬT.
- **Hole-recheck lần 51:** 36 hố, **tất cả NEW=0** (known marks 15.293 từ list đợt 207; whole-tree 81.436 file). Gap U 8.657 s (28/11 03:11:28Z → 05:35:45Z) ĐÃ CÓ trong merged-207 — không phải hố mới, không thêm vào danh sách (cùng cách xử lý đợt 207).
- **Evidence:** 41-list **0/41 present, 0 NEW missing** kể từ 207; 349-list **0/349 present, 0 NEW**; **#100 0/6** (survivor proc_34889a901a7e vẫn MISSING — bộ chứng cứ #100 này 0/6, mất file cuối cùng giữa đợt 193 và 194).
- **CERT/FULL GIỮ 76/91** (theo aggregate 207; không đổi — gap #140→#141 đã vào FULL180 (n=180) thay vì chuỗi CERT/FULL; parent quyết có dời CERT/FULL không).

## §4. (m) #56 — lần thứ 50, 3 hướng mới, tổng 218, vẫn CONDITIONAL

W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]; D = [19:04:44Z, 20:22:43Z] = [1795201484, 1795206163].

### §4.1 3 hướng DB mới (đều W=0, đã kiểm chưa dùng + tổng số dòng TRƯỚC khi đếm)

| # | Bảng.cột | W | Tổng dòng |
|---|---|---|---|
| ccxvi | `ideas.idea_card_feeds` generated_at | 0 | 1 |
| ccxvii | `spaces.backfill_markers` completed_at | 0 | 1 |
| ccxviii | `self_improvement.objective_state` updated_at | 0 | 9 |

Tất cả 3 đã kiểm chưa dùng trong `m56-*.py` (grep 0 match, cả tên qualified VÀ tên trần — chỉ có 1 lần nhắc "spares" trong docstring m56-207.py, chưa bao giờ dùng làm hướng) TRƯỚC khi truy vấn (F-194-T2-2); tổng số dòng đã kiểm TRƯỚC khi đếm hướng (F-202-T2-2). **Tổng 218 hướng (215 + 3) — lần 50 không thu hẹp. Vẫn CONDITIONAL.** Không còn dự phòng đã xác minh — cả 3 dự phòng đợt 207 đã dùng hết; T2-209 phải tìm dự phòng mới và xác minh không rỗng trước khi dùng.

### §4.2 Re-check (W)

- (clxvi) `message_mailbox` accepted_at W **0** (D giữ 1, post-purge).
- (clxx) `agent_message_token_usage` created_at (bigint epoch s) W **0** (D giữ 0, post-purge).
- Verdict KHÔNG ĐỔI. (D không truy vấn lại theo F-202-T2-x — purge làm D không kiểm chứng được từ DB; số D là record của LIMITS-207.)

### §4.3 File-based (`m56-208.py` + `m56-208b.py`, EXIT=0, log `m56-208.log` + `m56-208b.log`)

- (vii) mtime scan ~/workspace trong D: **331 file** (y hệt 203/204/205/206/207), max mtime **20:15:33.130Z** (known max 20:19:34Z).
- (viii) exec-log mtimes trong D: **0**.
- (vii-b) R lower-anchor re-check (file 20:16:00–20:17:00Z): **trống**.
- (vii-c) file 20:19:30–20:19:40Z (max-marker neighbourhood): **trống**.
- (Lưu ý vận hành — F-208-T2-3: lần chạy đầu `m56-208.py` bị SIGTERM giữa chừng lúc in (vii) (backgrounded exec bị reap sau ~458 s; log đã có 331-file count); đã chạy lại phần còn lại detached nohup `m56-208b.py` — (vii) count 331 xác nhận từ log phần A + max mtime từ phần B.)

## §5. Dữ kiện chéo (đã đọc)

- **T01-208 ĐÃ ĐÓNG** (`.done` có): #141 XÁC NHẬN 9 nguồn tươi lúc survey 18:14:47Z + 18:16:06Z (uptime 2 lần đọc độc lập → boot_est btime +0,03/+0,37 s; journal first 16:21:51Z = btime +19 s; wtmp 16:21:50Z; /proc/1 ticks +18,03 s; CF eyeball local chậm ~1 s — KHỚP drift T2-208); (m) #141 THÔ 0 đứng + 0 event requeue mới; **run 218 SUCCEEDED 17:10:59Z** (finished 1795885859; cf = 12 s vs claimed CUỐI — claimed viết lại +9.296 s sau snapshot T7-207, **F-208-T01-1**; từ claimed GỐC (sched) cf = 9.308 s — hai cách đọc TRÁI NHAU về ngưỡng CA 60 s; phân loại CA thuộc T7-208 + parent); run 219 RUNNING (sched/started 17:35:51Z — lượt cron đợt 208); GAP §135 ĐÃ VIẾT cho đợt 207 (25 mục (a)–(s) theo aggregate 207 thực tế).
- **T5-208 ĐÃ ĐÓNG:** KHÔNG CÓ REPAIR #141 — ledger KHÔNG ĐỔI (md5 1218397e); verify **49/49 PASS**; replay #141 của host BẮT ĐẦU 18:28:58Z, đang chạy lúc T5 đóng (77/173 lúc 18:32:44Z).
- **P2-208 ĐÃ ĐÓNG** (LIMITS có; chi tiết ngoài phạm vi T2, không trích).
- **T7/T56/T9/P4/P1/P3/T4/T8-208 CHƯA ĐÓNG lúc T2 đóng** — đối chiếu (m)/run/CA của T7-208 (đặc biệt claimed run 218, F-208-T01-1), POSTBOOT #141 + holder qua reboot #141 của T56-208, và ENOSPC/E-247 của T9-208 giao T10-208/parent.

## §6. W1 + các F-208-T2-x

- **W1:** kiểm CẢ HAI đường (`repo-1/W1-ACTIVE` và `hidden_files/round208-t4/W1-ACTIVE`) nhiều lần, lần cuối ~18:40Z: đều vắng — **0 vi phạm**; mọi việc nặng (m56 re-run, blind gen 4 scope, sweep, drift) chạy khi gate clear (gen log: gate clear + W1 clear trước mỗi scope, waits=0).
- **F-208-T2-1** (đồng hồ không đơn điệu): xem §1.2.
- **F-208-T2-2** (S UNION-A nới 662 → 817 s): xem §3.
- **F-208-T2-3** (m56 part-A SIGTERM): xem §4.3.
- **F-208-T2-4** (nhãn evidence-check): `evidence-check208.py` ban đầu mang nhãn "since 206" (artefact sed từ file 207); đã sửa thành "since 207" và chạy lại — số liệu không đổi (0 NEW).
- **F-208-T2-5** (patch script giả mạo vòng đời): `patch-blind208.py` tạo ra bằng sed từ `patch-blind207.py` mang docstring SAI ("No new boot in round 208 (still #140)") + MY208 trỏ nhầm dir T2-207 — KHÔNG chạy; đã XÓA; các bản sửa blind208 làm thủ công và xác minh từng cái (SYS77A1, replay-watch-207/ram-sampler-207, MY_AGENT_DIR_207/208, quote markers round207-t2/m-check207, hole W=round207-t2 + blind207-*.txt, evidence inputs round207-t2).
- **F-208-T2-6** (requeue trôi xa cửa): xem §1.3.
- **KHÔNG sửa MEMORY.md.** Không thấy mục cũ "mất" nào cần kiểm demote trong lượt này.

## §7. Giao việc

- **T2-209:** (1) (m) #142 phân loại CUỐI khi có boot mới (xem xu hướng F-208-T2-6 — nếu requeue #142 vượt biên trên tiếp, xem lại cửa [33; 49,8]); (2) (m) #56 lần 51 — TÌM DỰ PHÒNG MỚI (3 dự phòng đợt 207 đã dùng hết; xác minh không rỗng TRƯỚC khi dùng); (3) EPERM probe #128 + sweep #128; (4) blind walk lần 52 (hole-recheck lần 52); (5) kiểm lại d có còn ~0,9–1,0 s không (F-208-T2-1 — drift không đơn điệu, đừng ngoại suy đều).
- **T7-208 / T10-208 / parent:** đối chiếu claimed run 218 (F-208-T01-1 — hai cách đọc trái nhau về ngưỡng CA 60 s); phân loại CA run 218 dùng giá trị DB + snapshot T7-207.
- **Parent (§14.2-208):** (f) quyết cuối (m) #141 FINAL 0 (robust TRUNG BÌNH, nghiêng MẠNH — §1.3); n 65/71 → 65/72; (d) FULL180 + B-#135 = TRUE (chuỗi B GIỮ 1); CERT/FULL 76/91 có dời không; (q) số đếm độc lập của parent.
- **Chờ push (không đổi):** đợt 204+205+206+207 = 52 batch / 152 entry / 137 đường dẫn / 126 file mới (+ 1 file oversize 6,4 MB chưa quyết số phận). Đợt 208 stage riêng, KHÔNG PUSH.

---
*Scratch: `hidden_files/round208-t2/` — `m-check208.py` + `m-check208.log`, `drift208.py` + `drift208-run1.log`, `drift208c.py` + `drift208-run2dense.log`, `eperm-probe208.py` + `eperm-probe208.log`, `eperm-sweep208.py` + `eperm-sweep208.log`, `m56-208.py` + `m56-208.log`, `m56-208b.py` + `m56-208b.log`, `blind208-gen.py` + `blind208-gen.log`, `blind208-merged.py` + `blind208-merged.log`, `blind208-content.py` + `blind208-content.log`, `blind208-sessions.py` + `blind208-sessions.log`, `witness208.py` + `witness208.log`, `hole-recheck208.py` + `hole-recheck208.log`, `evidence-check208.py` + `evidence-check208.log`, `blind208-{repo-1,hidden_files,outside,tmp,fifthscope}.txt`, `blind208-b1.txt`, `evidence-check208-349.txt`, `evidence-check208-missing.txt`, `evidence-check208-newmissing.txt`, `evidence-check208-41missing.txt`.*
