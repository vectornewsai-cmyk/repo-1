# PHASE 9 — ROUND 220 — T2: (m) FINAL #158/#159 + DRIFT/PHI #162 + (m) #56 LẦN 62 + BLIND #63 + EPERM #139 — LIMITS

**Đợt:** 220. **Luồng:** T2 — nền: (m) FINAL + drift/phi + blind + EPERM.
**Trạng thái:** ĐÃ ĐÓNG.
**Kết luận: (m) FINAL #158 = 0 (bất biến dưới mọi hiệu chuẩn) / #159 = 1, robust STRONG
(n 76/87 → 77/89, CONDITIONAL — chờ T10 xác nhận). — ENOSPC FINAL #158/#159 đều
KHÔNG XÁC ĐỊNH ĐƯỢC (fail-closed; đã quét độc lập, không còn hồ sơ nào).
— Drift/phi #162 tươi: drift mean +0.417/median +0.441, bracket INVALID (spread 1.211 s);
phi median +0.414; d+φ ≈ +0.831/+0.855. — (m) #56 attempt 62: +0, tổng GIỮ 222
(schema 194, pool đã cạn). — Blind #63: 145 jump witness, 0 THẬT. — EPERM #139:
probe ok=2 fail=0, sóng TẮT lần thứ 4 liên tiếp. — W1: 1 VI PHẠM NHẸ (ghi LIMITS
lọt vào W1c — xem §7; chuỗi 0 vi phạm về 0).**

## §0. Nguồn + boot

- **Nguồn quyết duy nhất:** aggregate-219 **BẢN PARENT**
  `docs/PHASE9_ROUND219_LIMITS.md` — **71.967 B / md5 `adb1513b6f5d3aee5911d8a1fcdcf8bd`**,
  kiểm trên đĩa trước khi dùng (12:17:38Z 30/11/2026, khớp). Bản §14.2 bị điền sẵn
  (69.943 B / `fec180f8`) KHÔNG được dùng; T2 không viết gì vào §14.2 của bất kỳ
  aggregate nào; không sửa aggregate-219, GAP, MEMORY.md, AGENTS.md, build-loop-log.
- **Đợt 220:** mở lượt cron 18:35 +07 30/11/2026 (11:35:51Z), run 233. Hạn cờ ~14:00Z,
  hạn cứng 14:35:51Z. Chủ đề: Editing Core — Audio Mixer, đợt thứ 30 theo hướng mới.
- **Boot hiện tại: #162** — btime **1796037187 = 11:13:07Z 30/11/2026**,
  boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e` (kiểm trực tiếp: `uptime -s` 11:13:07Z,
  `/proc/1` mtime 11:13:20.454Z (+13.454 s), journal first entry 11:13:20Z (+13 s),
  wtmp begins 11:13:20Z (+13 s)).
- #161: btime 1796030025 = 09:13:45Z, boot_id `c40214ca-b37a-4ff1-a82c-7b526b843ea4`,
  chết ~11:13:07Z, sống **7.162 s**. #160: btime 1796027231 = 08:27:11Z,
  boot_id `59b34880`, chết ~09:13:45Z, sống 2.794 s. #159: btime 1796015208 = 05:06:48Z,
  boot_id `80187a4a`, chết 08:27:11Z, sống 12.023 s. #158: btime 1796008000 = 03:06:40Z,
  boot_id `a4d44c34`, chết 05:06:48Z, sống 7.208 s.
- Lưu ý: (r)-219 ghi đợt 220 mở "trên boot #161" — CŨ (viết trước reboot 11:13:07Z);
  đợt 220 thực tế mở trên #162 (T01-220 xác nhận; T10-219 đóng sổ 11:19Z cũng đã trên #162).

## §1. (m) FINAL #158 = 0 / #159 = 1 + ENOSPC FINAL re-check + THÔ #161/#162

### §1.1. THÔ — kiểm lại tươi từ `muse.db` `scheduler.events` (30/11/2026)

- **#158:** eid 12463 requeue **+51.640763**, 12464 dispatched **+51.776679**,
  12465 reattached **+51.902093**; tất cả run `eede250a-e7e2-4f35-aa65-1073c6812dc7`
  (= run 230). **THÔ 51,641/51,777/51,902** — khớp T2-219/T7-219 từng số.
- **#159:** eid 12490 requeue **+45.28254**, 12491 dispatched **+45.360729**,
  12492 reattached **+45.42461**; cùng run `eede250a`. **THÔ 45,283/45,361/45,425** —
  khớp T2-219/T7-219 từng số.
- Envelope trần [THÔ−3,51; THÔ+0,13], cửa sổ [33; 49,8]:
  - **#158:** envelope [48,131; 51,771], [48,267; 51,907], [48,392; 52,032] — các cạnh
    trên đều vượt 49,8 → **FINAL #158 = 0**. Verdict bất biến dưới mọi hiệu chuẩn có
    sẵn (#157 d+φ +0,68/+0,66 → E≈50,96–51,24; #160 d+φ +0,305/+0,215 → E≈51,34–51,69;
    bracket max 0,858 → E≈50,78–51,04 — tất cả đều trên 49,8).
  - **#159:** envelope [41,773; 45,413], [41,851; 45,491], [41,915; 45,555] — tất cả
    trong [33; 49,8]. Hiệu chuẩn bằng drift/phi #160: E≈44,978/45,056/45,120 (mean),
    45,068/45,146/45,210 (median); bracket [0,803; 0,858) → E∈[44,42; 44,62].
    **FINAL #159 = 1, robust STRONG**.
- **n:** sau đợt 219, n = 76/87. #158=0 → 76/88; #159=1 → **77/89, CONDITIONAL**
  (chờ T10 xác nhận). #157 và #160 không đo được (0 event; chuỗi đứt ở #160,
  tiền lệ #157).

### §1.2. ENOSPC FINAL #158/#159 — quét lại độc lập từ hồ sơ còn lại trên đĩa

- Số cuối biết: **#158: 101 @05:02:36Z** (T9-218 prefreeze, cả hai grep đều khớp);
  **#159: chưa từng có số nào**.
- `journalctl --list-boots`: chỉ còn #162; `/var/log/journal` chỉ một `system.journal`
  (8.388.608 B). Journal của #158/#159/#160/#161 đã mất (volatile).
- Không có dòng "101"/ENOSPC nào trong `round218-t9/headroom-log.txt` /
  `-FROZEN.txt` — các log đó chỉ ghi headroom (prefreeze-218 05:02:36Z headroom=0);
  số ENOSPC chỉ sống trong LIMITS §1 của T9-218.
- ENOSPC+#159 trong thư mục round218/219: **4 dòng**, tất cả trong round219-t9
  (`t9-219-driver.sh`, `t9-219-baseline-notes.md`), tất cả đều ghi #159 KHÔNG có số
  và 101 thuộc về #158 — nhất quán với T9-219, không có bằng chứng mới.
- T01-219 dòng 37 được xác nhận độc lập là ghi SAI "ENOSPC #159: số cuối biết
  101 @05:02:36Z" (lỗi F-219-T9-3; 101 là số của #158).
- Quét mtime có giới hạn (hidden_files + repo-1/docs):
  - Đuôi #158 [05:02:36Z, 05:06:48Z]: **13 file** — toàn bộ là output freeze/analyze
    của T9-218 (05:02:36–05:04:58Z), không file nào là số ENOSPC muộn hơn.
  - Đời #159 [05:06:48Z, 08:27:11Z]: **18 file** — replay-watch-218.log (chỉ poll
    dpkg/apt/GST), T9-218 LIMITS + .done, script đếm T10/T10b + log, file
    parent-verify, aggregate-218 — không file nào chứa phép đo ENOSPC cho #159;
    không sampler nào chạy trên #159.
- **Kết luận: ENOSPC FINAL #158 và #159 đều KHÔNG XÁC ĐỊNH ĐƯỢC (fail-closed).**
  Ước tính đuôi #158 (~4,2 phút × ~0,88 dòng/phút ≈ +4 → ~105) KHÔNG kiểm chứng được.
  Ghi chú phương pháp (F-220-T2-4): lần quét §5 đầu tiên dùng filter lỏng trên
  build-loop-log (in hàng trăm dòng) đã bị kill giữa chừng; bản quét có giới hạn
  trên đây thay thế nó.

### §1.3. THÔ #161/#162 — kiểm lại tươi từ `muse.db`, bàn giao cho T2-221

- **#161 THÔ — requeue 51,607 / dispatched 52,045 / reattached 52,145**
  (eid 12534–12536, run `5515853a-35dc-4a33-b119-eac6a37db64f` = run 232, sau reboot #161).
  Khớp T7-220 từng số.
- **#162 THÔ — requeue 42,116 / dispatched 42,316 / reattached 42,549**
  (eid 12561–12563, cùng run 232, sau reboot #162). Khớp T7-220 từng số.
- Ghi chú sơ bộ (KHÔNG phải verdict — T2-221 tự tính FINAL theo quy ước đứng):
  THÔ requeue #161 (51,607) đã vượt trần cửa sổ 49,8 ngay cả trước hiệu chuẩn.

## §2. Drift/phi #162 (tươi, 11:55:00–11:55:20Z) + đối chiếu

### §2.1. Drift #162 (drift220.py, 15 mẫu, Cloudflare Date header + RTT)

- n=15: **mean +0.417 / median +0.441 / min −0.031 / max +1.180**; RTT 0.837–1.688 s.
- Trunc-bracket **[+1.180; +0.969) INVALID** (spread 1.211 s > 1 s — cùng lớp với
  #153/#155; bracket rỗng, không dùng được).
- Mẫu S1 +1.180 là outlier (RTT 1.688 s, dài nhất); drift biến thiên theo RTT.

### §2.2. Phi #162 (phi220.py, 5 mẫu, float `time.time()`, không dùng `date +%s`)

- **Phi median +0.414, range [+0.413; +0.415]** — rất chặt (uptime quantisation 10 ms,
  5 mẫu nhất quán).
- **d+φ ≈ +0.831 (mean) / +0.855 (median)** — bàn giao cho T2-221 tính FINAL #161
  (next-boot pattern).

### §2.3. Đối chiếu các boot (drift mean/median, phi, bracket, d+φ)

- #153 (T2-216): drift +0.633/+0.534, phi +0.167, bracket INVALID (spread 1.125),
  d+φ ≈ +0.800/+0.701.
- #155 (T2-217): drift +0.157/+0.168, phi +0.131, bracket INVALID (spread 1.108),
  d+φ ≈ +0.288/+0.299.
- #157 (T2-218, 2 runs): drift ≈ +0.57/+0.55, phi ≈ +0.107, bracket intersection
  [1.086; 1.103), d+φ ≈ +0.68/+0.66.
- #160 (T2-219 §2a, dùng để hiệu chuẩn FINAL #159 ở §1.1): drift mean +0.139 /
  median +0.049 / min −0.309 / max +0.637; RTT 0.844–1.662 s; bracket [+0.637; +0.691)
  VALID (spread 0.946 < 1 s); phi median +0.166, range [+0.166; +0.167];
  d+φ ≈ +0.305 (mean) / +0.215 (median); bracket d+φ ∈ [0.803; 0.858).
- **#162 (T2-220, tươi): drift +0.417/+0.441, phi +0.414, bracket INVALID,
  d+φ ≈ +0.831/+0.855.**

## §3. (m) #56 attempt 62 — +0, tổng GIỮ 222

- **DB tươi 30/11/2026 (muse.db):** schema **194 tables, 0 mới** (đếm từ schema.md);
  grep bare+qualified trên **71 file m56-\*.py: 0 bảng chưa từng nhắc** — pool đã cạn
  (lần 62 xác nhận).
- **Tổng số KIỂM TRƯỚC khi đếm W (F-202-T2-2):** thread_actions **10.816**
  (lần 61: 10.816, không đổi); message_threads **1.002** (không đổi); user_state 4;
  embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1;
  message_mailbox **5.099** (lần 61: 5.048, +51); token_usage **2.894**
  (lần 61: 2.892, +2); resume_projection **75.733** (lần 61: 75.620, +113;
  count(\*) chạy được, không timeout).
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection).
- **File-based (m56-220.py):** (vii) **330 file** có mtime trong D (find stderr 0 dòng);
  (viii) **0 exec-log** trong D; (vii-b) R lower-anchor re-check trống;
  (vii-c) max-marker neighbourhood trống; max mtime trong D 2026-11-20T20:15:33.130Z
  (max đã biết 2026-11-20T20:19:34Z).
- W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217];
  D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].
- ADDENDUM T2-220 (lần 62) đã append vào docstring m56-220.py với đầy đủ số trên.
- **Attempt 62: +0, tổng GIỮ 222.** STILL CONDITIONAL.
- CA: T7-220 — CA #50 KHÔNG TÍNH (cf-cuối 56 s < 60, thiếu 4 s); họ CA GIỮ 44 =
  26S/12T/6F; run 232 SUCCEEDED. T2 không thêm CA (việc của T7).

## §4. EPERM #139 — sóng TẮT lần thứ 4 liên tiếp

- **Probe #139:** 11:55:36Z 30/11, boot **7af21eea (#162)**, tmp+ws **ok=2 fail=0**.
  Heartbeat `eperm-probe-v2.heartbeat` + file `eperm-probe-ws-139.txt` đã ghi;
  log `eperm-probe-v2.log` có dòng boot-change 59b34880 → 7af21eea (reboot 11:13:07Z)
  + dòng probe#139.
- Probe trước #138: 08:50:36Z 30/11 trên boot #160 (59b34880), tmp+ws ok=2 fail=0.
  Boot #159/#161 KHÔNG có probe (không có lượt T2 nào chạy trên chúng).
- **Sweep #139:** cửa sổ [08:50:36Z, 11:55:36Z], **363 file \*.log** có mtime trong cửa,
  **4 file có hit, 16 occurrence**:
  - `agents/908cba41-.../exec-logs/proc_38f07c734781.log`: 1 "sóng EPERM vẫn bật" —
    TỰ TRÍCH (log exec của T2-219 chứa output sweep-219).
  - `round219-t2/eperm-sweep219.log`: 1 "sóng EPERM vẫn bật" — TỰ TRÍCH (chính danh
    sách marker của sweep).
  - `repo-1/hidden_files/round219-t8/o8-219t8.log`: 3× "sóng EPERM đã tắt" — trích
    kết quả sweep.
  - `repo-1/hidden_files/round220-t8/o8-220t8.log`: 3× "sóng EPERM đã tắt" — trích
    kết quả sweep.
- **0 "sóng vẫn bật" thật → sóng TẮT, lần thứ 4 liên tiếp** (#136, #137, #138, #139).

## §5. Blind #63 — 145 jump witness, 0 THẬT

### §5.1. Gen + merged (file-gap)

- B0=2026-11-21T11:15:18Z (1795259718), B1=2026-11-30T11:56:53Z (1796039813),
  cửa sổ **780.095 s**. B0 giữ nguyên điểm bắt đầu blind gốc (gen mang từ file b1
  đợt trước); B1 tiến mỗi đợt (= lúc gen bắt đầu).
- repo-1: **11.949** file (219: 11.755, +194); hidden_files: **27.191** (219: 26.568,
  +623); outside: **33.206** (219: 33.113, +93); tmp: **1.601** (219: 1.604, −3 —
  reboot xóa /tmp rồi tích lại); fifthscope: **27** (không đổi).
  Merged unique second-marks: **20.223** (219: 19.759, +464).
- find stderr 1 dòng: `find: '/home/hatch/.stagged-uploads': Permission denied` —
  đã có từ trước, không phải lỗi find.
- File-gap (không đổi so với 219): **R 1.344 s OPEN; S 3.235 s OPEN; T 627 s CLOSED;
  U 9.316 s OPEN.**

### §5.2. Content (UNION-A / UNION-B)

- **UNION-A:** R **1.222 s OPEN** (12 marks); S **817 s CLOSED** (647); T **38 s
  CLOSED** (356); U **9.316 s OPEN** (35.605).
- **UNION-B:** R **1.211 s OPEN** (13); S **591 s CLOSED** (648); U **8.372 s OPEN**
  (35.683). R variant **1.211 s OPEN** (14).
- Nguồn 220 mới: `replay-watch-220.log` (T56-220) + `ram-sampler-220.log` (T9-220).
- SYS7AF2 = 11:13:20Z (đầu #162, T2-220 đo trực tiếp: journal first entry +13 s,
  wtmp begins +13 s, /proc/1 mtime +13.454 s) đã thêm vào UNION-B. SYS đầu #161
  KHÔNG thêm — không có phép đo đầu trực tiếp trên hồ sơ (tiền lệ F-187-T2-3;
  journal/wtmp volatile, mất theo reboot #162).

### §5.3. Sessions

- Exec-log có mtime trong cửa sổ: **377** (219: 361, +16); bỏ qua own-session marker
  logs: **11** (219: 17).
- Jump witness #64–#68 = 0; #69–#86 = 1 mỗi cái — tất cả cùng một file
  `agents/93d0058d-.../exec-logs/proc_51e34bd803ac.log` (xem §5.4).
- Exec-log có content timestamp trong R union max gap (11:15:18–11:35:40 21/11): **0**.
- Exec-log có content timestamp trong U file max gap (15:00:33–17:35:49 24/11): **0**.
  Ghi chú (F-220-T2-2): lần chạy sessions đầu tiên dùng SAI epoch U
  (1795513233–1795522549 = 09:40:33–12:15:49Z — cùng độ dài 9.316 s nhưng lệch
  5h20m); đã phát hiện nhờ interval in ra, chạy lại với epoch đúng
  (1795532433–1795541749), cả hai đều 0.

### §5.4. Witness #87–#161 — TOTAL 145, 0 THẬT

- Per-btime: #87–#149: 1 mỗi cái; #150: 2; #151: 1; #152: 8; #153: 8; #154: 7;
  #155: 7; #156: 3; #157: 11; #158: 6; #159: 6; **#160: 18; #161: 5**.
- **TOTAL #87–#161 = 145** (219 #87–#159: 54 → 220 #87–#159: 122, **+68**).
  Distinct file 37 → **50** (+18 file mới, −5 file GONE).
- **18 file mới — đã đọc tay từng file, 0 THẬT**, toàn bộ là log của luồng đợt 219
  hoặc trích dẫn cũ:
  - 12 file = poll-wait log của T4-219 trên #160/#161 (poll #1–#50, cửa W1a/b/c).
  - 2 file = T56-219 replay-watch-219 start/poll trên #160/#161.
  - 1 file = poll replay-watch-218 trên #158 (04:37:28–05:07:06Z, phủ btime #158
    đúng 18 s).
  - 1 file = stale-check log trích các entry vite-lock cũ 21/11 + 26/11 + 29/11
    kèm listing T01-219 — **chính file này cộng +1 cho MỌI btime #87–#161**
    (lớp quote-source mới cho số witness; trước đây jump chỉ do log luồng đợt).
  - 1 file = waiter-prune91 respawn sau reboot #161 (09:16:25Z).
  - 1 file = grep dump các LIMITS T5-210/211 (trích repair #144/#145) — quote thuần.
- **5 file GONE** (34aeaad2 ×3, b3d206f0 ×1, d04030ed ×1) — exec-log đã bị xóa/xoay
  từ sau đợt 219. Kiểm: 37 − 5 + 18 = 50 ✓.

### §5.5. Hole-recheck #19 + evidence-check

- **Hole-recheck #19: 36 hố, ALL NEW=0** (recheck #19; H-U26 recheck #19).
  Known marks 19.759 (= merged blind-219). Ghi chú (F-220-T2-1): header script ghi
  "from PREVIOUS round 218 lists" nhưng thực tế đọc blind219 lists — nhãn cũ lệch
  một đợt, số đúng.
- **Evidence-check:** 41-list present 0 / MISSING 41 / NEW 0 (byte-identical với
  218/219); 349-list present 0 / MISSING 349 / NEW 0; #100 survivor
  `proc_34889a901a7e` vẫn MISSING (evidence set #100 ở 0/6).
- **Blind #63 verdict: 145 jump witness, 0 THẬT.**

## §6. Findings mới

- **F-220-T2-1 (nhỏ):** header hole-recheck ghi sai nhãn "PREVIOUS round 218 lists"
  (thực tế đọc blind219 lists; known 19.759 = merged blind-219). Nhãn cũ, số đúng.
- **F-220-T2-2:** sessions lần đầu dùng sai epoch U-gap (lệch 5h20m, cùng độ dài);
  phát hiện nhờ interval in ra, chạy lại đúng, cả hai đều 0. Bài học: luôn kiểm
  interval dạng người đọc được trước khi tin số in-gap.
- **F-220-T2-3:** witness jump +68 đã giải thích đầy đủ (18 file mới, 0 THẬT);
  stale-check log là lớp quote-source mới cộng +1 cho mọi btime.
- **F-220-T2-4:** quét ENOSPC §5 filter lỏng trên build-loop-log in hàng trăm dòng —
  đã kill giữa chừng, thay bằng quét mtime có giới hạn (13 + 18 file). Ghi chú
  phương pháp cho các đợt sau.
- **F-220-T2-5:** script adapt 219→220 gặp 5 lỗi, đã sửa hết trong đợt (adapt220.py
  hiện đúng): (a) `rep()` mặc định expect=1 vỡ với replace nhiều lần → mặc định
  replace-all; (b) anchor SYS #158/#159 chỉ xuất hiện 1 lần (không phải 2 — print
  dòng 1207 chỉ liệt kê tới #103, chỉ label gaps() mới có danh sách đầy đủ);
  (c) sửa marker-tuple phải chạy TRƯỚC replace toàn cục round219→220 (thứ tự);
  (d) hole-recheck `_read_b1s` sót blind219→blind220; (e) evidence-check bị
  chained-replace làm prev input trỏ nhầm sang output 220 (đã sửa về file 219).
  Tất cả đã verify bằng py_compile + grep.

## §7. W1 self-scan + gate

- Mọi lần ghi/chạy nặng của T2-220 đều kiểm gate (3 đường W1-ACTIVE +
  DECODE-MEASURING trong CÙNG một lệnh) trước khi làm.
- Lịch sử gate trong đợt: DECODE-MEASURING PRESENT 11:46–~11:51Z (T2 dừng mọi
  ghi/chạy, chờ xả); sạch ~11:52Z; W1a 12:00:24–12:03:55Z; W1b 12:05:05–12:08:45Z;
  DECODE PRESENT lại ~12:08–12:13Z (T2 dừng; lần chạy lại hole-recheck bị ABORT
  lúc 12:07:39Z vì gate đỏ — chứng tỏ kiểm gate hoạt động); gate sạch 12:13:38Z;
  hole-recheck chạy lại 12:13:43Z; W1c 12:17:56–12:22:01Z; DECODE PRESENT lần 3
  ~12:22–12:27Z; gate sạch 12:27:11Z.
- **F-220-T2-6 — 1 VI PHẠM NHẸ: ghi LIMITS lọt vào W1c.** Gate kiểm sạch 12:17:38Z
  (cả 4 đường đều absent); W1c mở 12:17:56Z (18 s sau); ghi LIMITS hoàn tất
  12:18:29Z (33 s trong W1c). Nguyên nhân: ghi bằng file tool không gộp được kiểm
  gate trong CÙNG một lệnh như ghi bằng exec — khoảng trống kiểm→ghi (~51 s
  round-trip) đủ để cửa mở xen vào. Ghi duy nhất 1 file 22.442 B vào docs/ (không
  phải file đo chung); không chạm marker W1, không load vite/stall. Bài học cho
  các đợt sau: ghi LIMITS bằng exec (heredoc) với kiểm gate trong CÙNG lệnh, hoặc
  kiểm lại gate ngay sát trước lệnh ghi và chỉ chấp nhận khoảng trống <10 s.
  Lần ghi .done + paths sau đó đã ABORT đúng luật khi gate đỏ (~12:18:35Z, W1c
  đang mở) và làm lại sau khi gate sạch 12:27:11Z.
- Ghi chú trung thực về chồng lấn khác (không tính vi phạm — không ghi file chung):
  (i) sessions re-run + witness ~12:01–12:04Z chồng W1a (12:00:24–12:03:55Z) —
  chỉ đọc scan thư mục agents/ exec-logs, ghi duy nhất vào thư mục round220-t2
  của mình, không chạm file đo chung, không chạm marker W1.
  (ii) hole-recheck #19 lần đầu mở 12:04Z lúc gate sạch (kiểm trong cùng lệnh),
  chạy 170 s, chồng W1b (mở 12:05:05Z) ~2 phút cuối — find chỉ-đọc toàn cây +
  in stdout, không ghi file chung.
  (iii) m56 + blind-gen mở 11:56:53Z lúc gate sạch (không có cửa W1 nào lúc đó).
- vite-lock: **0 dòng `t4-round220`** (entry cuối t8-round219 10:44–10:47Z).
  windows.md T4-220: ghi chú boot + W1a/W1b; yên #88 hoàn toàn trên #162,
  ngân sách 3/3 nguyên.
- **W1 violations của T2-220: 1 NHẸ** (F-220-T2-6 — ghi LIMITS lọt vào W1c;
  kiểm bằng mtime trước khi chốt).

## §8. Cross-checks (luồng khác, đọc trên đĩa ~11:51–12:10Z)

- **T01-220:** survey #162, 12 nguồn; GAP §147 viết theo aggregate-219 bản parent;
  #161 POSTBOOT REPAIR cờ, poll1 md5 `1877b508`; lists 39 (so với 37 trên #160);
  dpkg.log 1.510 dòng md5 `3a89afec`, dòng đầu 11:13:49Z = boot+42s; GST 269.so.
- **T5-220:** FOLD lần thứ 8; replay #161 = REPAIR đã chạy, KHÔNG PHẢI replay đầy đủ;
  F-219-T5-9 ĐÓNG (repair #158 = #158); replay #162 ĐÃ CHẠY XONG live (172 gói +
  2 nâng cấp, live 956 = snapshot 0 lệch, history/term sạch 52/52/174/0 lỗi,
  POSTBOOT CÓ cờ poll0 11:39:24Z md5 `b44a442e`, receipt `106bbd09…` == sha256 ledger
  mới; verdict chính thức thuộc T5-221).
- **T7-220:** run 232 SUCCEEDED (rid `5515853a`, sched 08:35:51Z, finished 11:22:59Z,
  772 s trước budget-end); CA #50 KHÔNG TÍNH (cf-cuối 56 s < 60, thiếu 4 s);
  họ CA GIỮ 44 = 26S/12T/6F; (m) #161/#162 THÔ T2-220 kiểm độc lập từ muse.db
  khớp từng số (§1.3); F-218-T7-1 trường hợp thứ 4 (claimed viết lại +494 s,
  không event).
- **T56-220:** LIMITS đã có (chưa có .done lúc ~11:51Z).
- (r)-219 "yên #88 trên #161" đã cũ — thực tế trên #162 (T4-220 + T01-220 đồng ý).

## §9. Bàn giao cho T2-221

- **(m) FINAL #161** (next-boot pattern): THÔ 51,607/52,045/52,145 (eid 12534–12536,
  run 232); drift/phi #162 đã đo tươi đợt này: d+φ mean +0.831 / median +0.855,
  bracket INVALID. Ghi chú sơ bộ (§1.3): THÔ requeue đã vượt trần 49,8 — T2-221
  tự tính FINAL theo quy ước đứng, KHÔNG lấy ghi chú này làm verdict.
- **(m) FINAL #162** (own-boot pattern): THÔ 42,116/42,316/42,549 (eid 12561–12563,
  run 232); cần drift/phi #163 tươi.
- **(m) #56 attempt 63:** schema 194, pool đã cạn; re-check 8 bảng lần-54 +
  (clxvi)/(clxx); tổng lần 62: thread_actions 10.816; message_threads 1.002;
  message_mailbox 5.099; token_usage 2.894; resume_projection 75.733.
- **Blind #64:** B0 giữ 2026-11-21T11:15:18Z (gen mang từ file b1 trước); B1 = lúc
  gen bắt đầu. Hole-recheck #20. Evidence-check prev = file 220. Witness B162 =
  11:13:07Z 30/11 (witness #161 = parent #162) + btime mới khi có.
- **EPERM probe #140** (boot/lượt sau): probe trước #139 11:55:36Z trên #162; cửa sổ
  sweep [11:55:36Z, ts probe#140]; script probe tự unlink file tmp 2 đời trước.
- **Drift/phi #163** tươi (nếu reboot #163 xảy ra trước đợt 221).
- ENOSPC: FINAL #160/#161/#162 vẫn mở (chưa có dữ liệu sampler cho #161/#162 —
  sampler T9-220 chạy trên #162; FINAL theo next-boot pattern).
- Script: adapt220.py đã sửa đúng (F-220-T2-5); nhãn hole-recheck (F-220-T2-1);
  bài học epoch sessions (F-220-T2-2).

## §10. Verdict đề xuất

- **CHẤP NHẬN phần T2 đợt 220.** Cả 5 nhiệm vụ đã xong bằng số đo thật:
  (m) FINAL #158 = 0 / #159 = 1 (CONDITIONAL — chờ T10 xác nhận);
  ENOSPC FINAL #158/#159 KHÔNG XÁC ĐỊNH ĐƯỢC (fail-closed);
  drift/phi #162 tươi (d+φ +0.831/+0.855, bracket INVALID);
  (m) #56 attempt 62: +0, tổng GIỮ 222;
  blind #63: 145 jump witness, 0 THẬT;
  EPERM #139: sóng TẮT lần thứ 4 liên tiếp;
  W1: 1 VI PHẠM NHẸ (F-220-T2-6).
- Script làm việc: `hidden_files/round220-t2/` (adapt220.py, drift220.py, phi220.py,
  eperm-probe220.py, eperm-sweep220.py, m56-220.py + ADDENDUM lần 62,
  blind220-gen/merged/content/sessions.py, witness220.py, hole-recheck220.py,
  evidence-check220.py) + output (blind220-b1.txt, blind220-*.txt,
  sessions-220.txt, witness220.log, holerecheck220-all.txt,
  evidence-check220-*.txt, m56-220.log, blind220-gen.log, eperm-probe-ws-139.txt).
