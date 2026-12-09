# PHASE 9 — ROUND 207 — T2: (m) #140 FINAL + FULL180/B-#135 + (m) #56 + EPERM + BLIND WALK — LIMITS

**Đợt:** 207. **Luồng:** T2 — nền: phân loại CUỐI (m) #140 + tính FULL180 cho B-#135 + cập nhật (m) #56, EPERM, blind walk.
**Mở:** lượt cron 21:35:51 +07 28/11/2026 (run 218). **Hạn cờ:** ~17:00Z. **Hạn cứng:** 17:35:51Z 28/11/2026. **Đóng T2:** ~15:55Z.
**Trạng thái:** ĐÃ ĐÓNG. **(m) #140 FINAL = 1 (DƯƠNG)** — đảo so với THÔ 0; **n 64/70 → 65/71**. Tính robust: **TRUNG BÌNH** (xem §1.3 — biên thô 0,282 s < sai số đồng hồ ~1 s; góc cực bi quan vẫn chạm biên 49,8 s; parent quyết cuối). **FULL180 + B-#135: PENDING** — vẫn boot #140 lúc đóng cờ (không có boot #141); công thức + giao việc ở §1.5. **(m) #56 lần thứ 49: 5 hướng mới, tổng 215, vẫn CONDITIONAL.** **EPERM: sóng TẮT** (probe #126 + sweep #126: 0 sóng thật). **Blind walk: KHÔNG ĐỔI** (merged 15.293 second-marks; U max 9.316 s; witness #87–#139: 0 THẬT; hole-recheck lần 50: NEW=0; evidence 41-list 0/41, 349-list 0/349; #100 0/6; CERT/FULL GIỮ 76/91).

**Nguồn quyết DUY NHẤT:** aggregate 206 THẬT `docs/PHASE9_ROUND206_LIMITS.md` (76.523 B, md5 843864a9, §14.2 parent 25 quyết (a)–(s), ĐIỀN SẴN lần 21); aggregate 205 THẬT 74.724 B, md5 ba445baa; aggregate 204 THẬT 53.362 B, md5 9e93a3cc, §14.2 SẠCH (lần sạch thứ mười). KHÔNG trích bản giả aggregate 204 (57.310 B, md5 140c0a53) — đã cách ly tại `hidden_files/round204-fabricated-0904Z/`. Quyết dùng: (f) (m) #138 FINAL DƯƠNG, #139 FINAL 0, #140 THÔ 0 HOÃN phân loại CUỐI sang T2-207, n 63/68 → 64/70; (d) FULL179 (n=179) biến thể (a); (c) POSTBOOT #140 CÓ (b2); (e) #140 XÁC NHẬN, marker 88 → 89; (h) E-247 VẪN MỞ; (m) #56 lần 48 CONDITIONAL (210 hướng); EPERM sóng TẮT; blind walk CERT/FULL GIỮ 76/91; #100 0/6.

## §0. Tóm tắt số

| Hạng mục | Kết quả đợt 207 |
|---|---|
| (m) #140 | THÔ 0 → **FINAL 1 (DƯƠNG)**; n **65/71** (robust TRUNG BÌNH, §1.3) |
| FULL180 / B-#135 | **PENDING** — chưa có boot #141 (§1.5) |
| (m) #56 | lần 49, +5 hướng (ccxi–ccxv), tổng **215**, vẫn **CONDITIONAL** (§4) |
| EPERM | probe #126 + sweep #126: **0 sóng thật**, sóng TẮT (§2) |
| Blind walk | merged **15.293** marks; U max **9.316 s**; witness **0 THẬT**; hole-recheck lần 50 **NEW=0**; evidence 0/41 + 0/349; #100 **0/6** (§3) |
| W1 | kiểm cả hai đường nhiều lần, lần cuối ~15:35Z: đều vắng — **0 vi phạm** (§6) |
| Boot | vẫn **#140** (fc4892ae, btime 11:13:26Z) lúc đóng cờ 15:42Z |

## §1. (m) #140 — phân loại CUỐI + FULL180/B-#135

### §1.1 Số tươi DB (đo lại độc lập, khớp T2-206 từng số)

Truy vấn `muse.db` bảng `scheduler.events` (~15:07Z 28/11/2026):

- Requeue eid **11896** `requeued_after_restart` **11:14:16.082021Z**, run 216 (`29d27415-89f3-4cd1-abe3-3a28f408e626`) = **btime +50,082021 s** (btime #140 = 11:13:26Z, epoch 1795864406).
- Dispatched eid 11897 **+50,166083 s**; reattached eid 11898 **+50,223711 s**.
- Event cuối trước eid 11895 `succeeded` 11:00:00.282603Z; **lặng 855,799418 s**; ID liên tục; **0 event trong cửa [11:13:59Z, 11:14:15.8Z)**.
- Chỉ có **1 requeue ≥ eid 11890** (eid 11896); max eid **11954** lúc 14:51:22Z.
- Run 216 SUCCEEDED 11:19:04Z (started 11:14:16Z = đúng thời điểm requeue eid 11896); run 217 (4797ed0b) SUCCEEDED, `finished_at` **14:24:05Z** (epoch 1795875845 — xem F-207-T2-7 §5 về chuỗi giờ sai của T01/T56); run 218 (45afda3d) RUNNING, sched/started 14:35:51Z.

### §1.2 Drift đồng hồ local (đo tươi, Cloudflare Date header)

- T2-206 (11:38–11:40Z, 2×5 mẫu): đo −0,125..+0,647 s.
- T2-207 run1 (15:08:32–40Z, 5 mẫu, `drift207.py`/`drift207-run1.log`): **+0,362..+0,941 s, mean +0,534**.
- T2-207 run2 dense (15:13:45–15:14:15Z, 15 mẫu, sleep 0,3, `drift207c.py`/`drift207-run2dense.log`): **+0,533..+1,386 s, mean +0,822, median +0,795** (RTT dài 1,46–2,68 s; mẫu max +1,386 có thể nhiễm asymmetry).
- T01 eyeball: local chậm ~1 s (11:37:50Z vs CF-Date 11:37:51; lặp lại 14:57:38Z vs 14:57:39).

### §1.3 Phân tích hiệu chỉnh + quyết FINAL = 1

**Model A** (DB clock ≈ true time — chuẩn đứng 140 boot; hiệu chỉnh = raw − d):

- Xử lý cắt-ngạn 1 s của Date header (d ≈ mean đo + 0,5) cho d(11:40Z) ≈ 0,59 s; ngoại suy ngược d(11:14:16) ≈ **0,55–0,85 s** → offset hiệu chỉnh **~49,23–49,53 s**.
- Khoảng T01 (+1..+2 s) → 48,08–49,08 s; khoảng 202 (0,56–2,51 s) → 47,57–49,52 s; T01 eyeball ~49,08 s.
- **Mọi ước lượng trung tâm đều TRONG (49,08–49,53 s, biên trong 0,27–0,72 s).** Cắt-ngạn btime (btime tròn giây, frac ∈ [0,1)) chỉ đẩy offset về phía TRONG.
- Đảo thành 0 chỉ khi d(11:14:16) < 0,282 s — mâu thuẫn mọi phép đo CF (d≈0,6–1,0 lúc 11:38–11:40Z; d≈1,0–1,3 lúc 15:08–15:14Z) với tốc độ trôi chỉ ~−40 ppm.
- Dưới Model B (DB clock = local wall) thì true offset ≈ 50,08 − frac, vẫn TRONG theo kỳ vọng (frac trung bình 0,5 → 49,58 s) — cùng hướng.

**Tính robust: TRUNG BÌNH, không bulletproof** — biên thô 0,282 s < sai số đồng hồ ~1 s; góc cực bi quan vẫn chạm biên 49,8 s. **Parent quyết cuối.**

**Quyết: (m) #140 FINAL = 1 (DƯƠNG) — đảo so với THÔ 0; n ứng viên 64/70 → 65/71.**

Thử kiểm DB-vs-local bằng bracket `SELECT now()` **thất bại** (bracket rộng 15,8 s: local trước 1795878695.163, db_epoch 1795878703.531, local sau 1795878711.000 — không kết luận được); giữ Model A theo tiền lệ đứng, ghi rõ giả định cho parent.

**F-207-T2 (đồng hồ):** boot_est = wall − uptime nhảy ±0,5 s trên thang phút (T01-206: −0,61/−0,12; tôi: +0,48 lúc 14:59:44Z bằng đọc rời rạc, +0,074–0,077 lúc 15:05:06Z bằng đọc cặp trong cùng process, ổn định ±0,003 s/10 s; T01-207: −0,05/−0,39) — **đồng hồ monotonic nhảy, không dùng uptime để hiệu chỉnh btime**; CF drift là neo ổn định. Không có NTP daemon đang chạy (`ps` trống), không có log "stepped" trong journal; `timedatectl` lỗi (no dbus).

### §1.4 FULL179 đã kiểm chứng lại (nền cho FULL180)

`m-check207.py` chạy **EXIT=0, mọi assert khớp** (log `m-check207.log`): FULL179 khớp parent-206 (d) — n=179, mean 1h53'04", median 1h57'56", p10 1725,00 s, p90 11714,20 s; gap #134→#135 = 7301 s và #139→#140 = 7156 s đã kiểm từ epoch thô (#134 1795813515; #135 1795820816; #139 1795857250; #140 1795864406); gap 5826 s KHÔNG nằm trong chuỗi (biến thể (a)). Trong script, `GAP_140_141 = None`.

### §1.5 FULL180 + B-#135: PENDING (chưa có boot #141)

Lúc đóng cờ (~15:42Z): vẫn boot #140 (btime 1795864406, fc4892ae-7ad1-45f0-9adc-b235e81b9e9b, uptime ~13.400 s lúc 14:56Z). T01-207 đã survey 9 nguồn tươi 14:57–15:00Z: **KHÔNG có boot mới**. Không có gap #140→#141 nên FULL180 chưa tính được; B-#135 chờ T2-208 (hoặc T2-207 nếu #141 xuất hiện trước khi đóng cờ — đã không xuất hiện).

**Công thức (parent, giao T2-208):** FULL180 = FULL179 biến thể (a) + gap mới (epoch #141 − 1795864406); B-#135: FULL180, neo #134 btime 21:05:15Z 27/11 (epoch 1795813515), band [neo+p10_180, neo+p90_180], thử btime #135 epoch 1795820816 = **23:06:56Z 27/11** (đã xác minh bằng `date -d @1795820816`). Nếu #141 xuất hiện: điền `GAP_140_141` vào `m-check207.py`, chạy lại để tính FULL180 + B-#135 (cả hai cách đọc).

- Tốc độ reboot tới #140: 215 reboot / 422,92 h = **1 per 118,0 phút** (không đổi).
- Counting-A (#113/#114/#115) vẫn KHÔNG tính được (btime #106 chưa biết); chuỗi **GIỮ 7**.

## §2. EPERM — sóng TẮT

- **Probe #126:** 15:17:26Z, boot fc4892ae, tmp+ws ok=2 fail=0 (`eperm-probe207.py`/`eperm-probe207.log`; heartbeat n=126). Lưu ý nhỏ: dòng log "boot changed fc4892ae -> fc4892ae (same boot...)" là artefact template — cùng boot, không reboot.
- **Sweep #126:** cửa [probe #125 11:40:31Z, probe #126 15:17:26Z], **294 file *.log, 3 file có hit, 9 occurrence — toàn tự trích** (exec-log của T2-206, `eperm-sweep206.log`, `round206-t8/o8-206t8.log` trích kết luận "sóng EPERM đã tắt"). **0 sóng thật — wave OFF.** (Lỗi nhỏ khi tạo sweep: sed thay kép làm W0=W1; đã sửa trực tiếp W0=11:40:31Z, W1=15:17:26Z qua `muse.edit`.)

## §3. Blind walk — KHÔNG ĐỔI

B0 = 2026-11-21T11:15:18Z (1795259718, đứng); B1 = 2026-11-28T15:36:04Z (1795880164); cửa sổ 620.446 s. Gen (`blind207-gen.py`, EXIT=0, gate clear + W1 clear cả hai đường trước mỗi scope, waits=0): repo-1 **9.627 file**, hidden_files **20.386 file**, outside **32.775 file** (1 dòng stderr: `find: '/home/hatch/.stagged-uploads': Permission denied` — y hệt 204/205/206), tmp **3.268 file** (206: 962 — tmp tích lũy từ sau reboot #140, đúng kỳ vọng).

- **Merged:** 15.293 second-marks duy nhất (206: 14.586). FILE gaps: R max 1.344 s OPEN / S max 3.235 s OPEN / T max 627 s CLOSED / U max 9.316 s OPEN — **y hệt 205/206 từng số**.
- **Content:** UNION-A: R 1.222 s OPEN / S 662 s CLOSED / T 38 s CLOSED / U 9.316 s OPEN. UNION-B: R 1.211 s OPEN / S 591 s CLOSED / U 8.372 s OPEN (T = UNION-A 38 s CLOSED, không có system mark). VARIANT R: 1.211 s OPEN. replay-watch-206: 351 dòng; replay-watch-207: 68 dòng; ram-sampler-206: 129 dòng; ram-sampler-207: 37 dòng.
- **Sessions:** exec-logs có mtime trong U: 337; R/S/T heads/tails như kỳ vọng; jump witness #83–#86 (proc_091038c27c0a.log).
- **Witness #87–#139:** **53 jump witness, 0 THẬT** (#136: 3, #137: 5, #138: 4, #139: 4 — gồm exec-log của chính lượt cron parent proc_fc1e1576d528 spanning 01:11:15..14:35:51).
- **Hole-recheck lần 50:** 36 hố, **tất cả NEW=0** (known marks 14.586 từ list đợt 206; whole-tree 80.725 file).
- **Evidence:** 41-list **0/41 present, 0 NEW missing** kể từ 206; 349-list **0/349 present, 0 NEW**; **#100 0/6** (survivor proc_34889a901a7e vẫn MISSING — bộ chứng cứ #100 này 0/6, mất file cuối cùng giữa đợt 193 và 194).
- **SYS #138-head KHÔNG thêm** — không có direct head measurement trên record (T01-207 survey 14:57–15:00Z 28/11: không boot mới, journal/wtmp chỉ boot #140 — vẫn không đo được head trực tiếp; tiền lệ F-187-T2-3).
- **CERT/FULL GIỮ 76/91** (theo aggregate 206; không đổi — không có boot mới để kiểm).

## §4. (m) #56 — lần thứ 49, 5 hướng mới, tổng 215, vẫn CONDITIONAL

W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]; D = [19:04:44Z, 20:22:43Z] = [1795201484, 1795206163].

### §4.1 5 hướng DB mới (đều W=0, đã kiểm chưa dùng + tổng số dòng TRƯỚC khi đếm)

| # | Bảng.cột | W | Tổng dòng |
|---|---|---|---|
| ccxi | `self_improvement.proactivity_changes` recorded_at | 0 | 5 |
| ccxii | `feed.prompt_scope_verdict` classified_at_ms | 0 | 1 (cửa ms [1795203200000, 1795203218000], cùng quy ước prompt_seed đợt 206) |
| ccxiii | `ideas.icon_embeddings` created_at | 0 | 949 |
| ccxiv | `memory.embeddings` created_at | 0 | 6789 |
| ccxv | `self_improvement.connector_read_audit` created_at | 0 | 20 |

Tất cả 5 đã kiểm chưa dùng trong `m56-*.py` (grep 0 match, cả tên qualified VÀ tên trần) TRƯỚC khi truy vấn (F-194-T2-2); tổng số dòng đã kiểm TRƯỚC khi đếm hướng (F-202-T2-2). **Tổng 215 hướng (210 + 5) — lần 49 không thu hẹp. Vẫn CONDITIONAL.**

### §4.2 Re-check (W)

- (clxvi) `message_mailbox` accepted_at W **0** (D giữ 1, post-purge).
- (clxx) `agent_message_token_usage` created_at (bigint epoch s) W **0** (D giữ 0, post-purge).
- Verdict KHÔNG ĐỔI. (D không truy vấn lại theo F-202-T2-x — purge làm D không kiểm chứng được từ DB; số D là record của LIMITS-206.)

### §4.3 File-based (`m56-207.py`, EXIT=0, log `m56-207.log`)

- (vii) mtime scan ~/workspace trong D: **331 file** (y hệt 203/204/205/206), max mtime **20:15:33.130Z** (known max 20:19:34Z).
- (viii) exec-log mtimes trong D: **0**.
- (vii-b) R lower-anchor re-check (file 20:16:00–20:17:00Z): **trống**.
- (vii-c) file 20:19:30–20:19:40Z (max-marker neighbourhood): **trống**.
- (Lưu ý vận hành: lần chạy đầu bị `| head -30` cắt ống khiến tee chết giữa chừng — log chỉ có 257 dòng; đã chạy lại đầy đủ, redirect thẳng vào file, EXIT=0.)

### §4.4 4 lần thử bảng RỖNG (KHÔNG tính)

`ideas.idea_feedback_state` created_at; `ideas.idea_install_assets` created_at; `device.upload_sessions` created_at; `feed.fleet_fetch_receipts` first_fetched_at_ms. Dự phòng đã xác minh không rỗng nhưng chưa dùng: `ideas.idea_card_feeds` (1), `spaces.backfill_markers` (1), `self_improvement.objective_state` (9).

### §4.5 Bài học

**F-207-T2-5:** danh sách ZERO-hit phải kiểm CẢ tên schema-qualified VÀ tên trần — docstring m56 dùng tên trần (`message_mailbox`, `agent_message_token_usage`) nên grep chỉ tên qualified báo sai là "chưa dùng".

## §5. Dữ kiện chéo (đã đọc)

- **T01-207 ĐÃ ĐÓNG** (`.done` có): không boot mới; (m) #140 THÔ 0 đứng; GAP §134 đã viết cho đợt 206 (25 mục (a)–(s) theo aggregate 206 thật); §132/§133 không cần sửa; run 217 SUCCEEDED, run 218 RUNNING lúc đọc. T01-207 nói "event mới nhất eid 11945" là cũ (max eid đã 11954 lúc 14:51:22Z) — kết luận "không có requeue mới" vẫn đứng theo truy vấn độc lập của tôi.
- **T56-207 ĐÃ ĐÓNG:** watcher-207 pid 538492 START 15:01:45Z boot fc4892ae; POSTBOOT #140 ALREADY-PASS, verify độc lập byte-identical md5 75f801a6; KHÔNG CÓ repair #140 (ledger không đổi md5 1218397e); **harness (A): 120/120 PASS** → chuỗi (A) 54 → 55 đề xuất; prune 80 XÓA 2 file — NHƯNG chạy lúc poller T4-207 đang chạy (**F-207-T56-2** — vi phạm điều kiện (e), 0 chồng lấn W1 vì chưa có cửa sổ nào mở, 0 hậu quả quan sát được; **parent phán chuỗi 0 vi phạm**); marker 239 B md5 cb7102c0 mtime 2026-11-20 11:39:47Z — **SỐNG QUA BOOT #138 + #139 + #140** (file trên đĩa vẫn đọc 86 — quyết (e)-206 sống trong aggregate: 88 → 89); khoảng không-watcher 1.554 s; T4-207 còn poll-wait lúc T56 đóng (poll #12 15:12:13Z, load1 4,61, gate đóng — chưa có attempt yên #75).
- **T5-207 ĐÃ ĐÓNG:** KHÔNG CÓ REPAIR #140 — ledger KHÔNG ĐỔI; replay #140 VẪN ĐÓNG BĂNG 172/173; verify **44/44 PASS** (206: 38/38 — số check mở rộng).
- **P1-207:** gap parity ĐO LẠI y hệt đợt 206 (render −0,35 / preview 2,38; gap 2,73 dB; cả hai dưới bar) — KHÔNG SỬA CODE; test 90/90, tsc 0, vite PASS.
- **P2-207:** KHÔNG ĐỔI HẰNG SỐ; guard mặc định GIỮ 11,5; tally 41 → 42 tái lập từng số.
- **P3-207 ĐÃ ĐÓNG** (LIMITS có; chi tiết ngoài phạm vi T2, không trích).
- **T7-207 CHƯA ĐÓNG lúc T2 đóng** (chỉ có `appendix207.py`, chưa có LIMITS/.done) — đối chiếu (m)/run/CA của T7 **chưa làm được**; giao T10-207/parent.
- **F-207-T2-7 (lỗi prose — T01-207 + T56-207):** cả hai đều ghi run 217 finished "14:57:25Z" — **SAI chuỗi giờ**. `scheduler.job_runs` ghi `finished_at` **14:24:05Z**; epoch 1795875845 = **2026-11-28T14:24:05Z** (tôi xác minh bằng `date -d @1795875845`). Lệch +33m20s (+2000 s) chỉ ở chuỗi giờ prose; **số học cf = 1795875845 − 1795875676 (claimed CUỐI 14:21:16Z) = 169 s vẫn đúng**. T7 phân loại CA phải dùng giá trị DB.
- **F-207-T2-6 (lỗi prose kế thừa, đã sửa):** `witness207.py` ghi "(m) #137 FINAL 0 per T2-206" → **T2-205** (aggregate 205 §4 chứng minh T2-205).

## §6. W1 + các F-207-T2-x

- **W1:** kiểm CẢ HAI đường (`repo-1/W1-ACTIVE` và `hidden_files/round207-t4/W1-ACTIVE`) nhiều lần, lần cuối ~15:35Z: đều vắng — **0 vi phạm**; mọi việc nặng (m56 re-run, blind gen 4 scope, sweep, drift) chạy khi gate clear (gen log: gate clear + W1 clear trước mỗi scope, waits=0).
- **F-207-T2** (đồng hồ): xem §1.3 — monotonic nhảy ±0,5 s, không dùng uptime hiệu chỉnh btime.
- **F-207-T2-5** (m56 grep): xem §4.5.
- **F-207-T2-6** (prose witness): xem §5.
- **F-207-T2-7** (run 217 finished clock string): xem §5.
- **KHÔNG sửa MEMORY.md.** Không thấy mục cũ "mất" nào cần kiểm demote trong lượt này.

## §7. Giao việc

- **T2-208:** (1) FULL180 + B-#135 khi có boot #141 (công thức §1.5; điền `GAP_140_141` vào `m-check207.py`, chạy lại cả hai cách đọc); (2) (m) #56 lần 50 (dự phòng: `ideas.idea_card_feeds`, `spaces.backfill_markers`, `self_improvement.objective_state`); (3) EPERM probe #127 + sweep #127; (4) blind walk lần 51 (hole-recheck lần 51).
- **T7-207 / T10-207 / parent:** đối chiếu (m)/run/CA của T7-207 (T7 chưa đóng lúc T2 đóng); phân loại CA run 217 dùng giá trị DB (finished 14:24:05Z, cf 169 s — xem F-207-T2-7).
- **Parent (§14.2-207):** (f) quyết cuối (m) #140 FINAL 1 (robust TRUNG BÌNH — §1.3); (p) chuỗi 0 vi phạm — F-207-T56-2 (prune chạy lúc T4 poller chạy, 0 chồng lấn W1); (a) harness (A) 120/120 → chuỗi (A) 54 → 55 (T56 đề xuất); (q) số đếm độc lập của parent.
- **Chờ push (không đổi):** đợt 204+205+206 = 39 batch / 116 entry / 105 đường dẫn / 94 file mới (+ 1 file oversize 6,4 MB chưa quyết số phận). Đợt 207 stage riêng, KHÔNG PUSH.

---
*Scratch: `hidden_files/round207-t2/` — `m-check207.py` + `m-check207.log`, `drift207.py` + `drift207-run1.log`, `drift207c.py` + `drift207-run2dense.log`, `eperm-probe207.py` + `eperm-probe207.log`, `eperm-sweep207.py` + `eperm-sweep207.log`, `m56-207.py` + `m56-207.log`, `blind207-gen.py` + `blind207-gen.log`, `blind207-merged.py` + `blind207-merged.log`, `blind207-content.py` + `blind207-content.log`, `blind207-sessions.py` + `blind207-sessions.log`, `witness207.py` + `witness207.log`, `hole-recheck207.py` + `hole-recheck207.log`, `evidence-check207.py` + `evidence-check207.log`, `patch-blind207.py`.*
