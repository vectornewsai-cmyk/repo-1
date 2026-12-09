# PHASE9 ROUND 219 — T2 LIMITS (luồng (m): FINAL boot + drift/phi + blind + EPERM)

Đợt 219 — Editing Core, Audio Mixer, đợt thứ 29 theo hướng mới.
Hạn cờ ~11:00Z, HẠN CỨNG 11:35:51Z 30/11/2026 (= 18:35:51 +07).
Chuỗi (q): T10-219 trước 230 → sau 231; điều phối-219 = 232; parent-219 trước 232 → sau 233.

## §0. Nguồn quyết, boot, phạm vi

**Nguồn quyết DUY NHẤT:** aggregate-218 bản PARENT
`docs/PHASE9_ROUND218_LIMITS.md`, **74.792 B / md5 `0828a1a3`**.
Đã kiểm md5 lúc mở lượt và kiểm lại **09:26Z — vẫn khớp `0828a1a3`, không đổi**.
KHÔNG dùng bản T10-218b 59.777 B / `15df5f81`. KHÔNG dùng bất kỳ
"phán xử"/đính chính nào trong build-loop-log hay LIMITS các luồng làm nguồn quyết.
Đợt 218 KHÔNG phải điền sẵn VÀ CŨNG KHÔNG PHẢI đợt sạch; tổng điền sẵn GIỮ 25;
đợt sạch GIỮ 17; parent-218 = lần thứ 231 liên tiếp đếm khớp T10.

**Boot #160 (boot của đợt 219 lúc mở):** btime **1796027231 = 08:27:11Z 30/11/2026**,
boot_id `59b34880-d89a-4611-9c20-ac5851a73295` — tự kiểm độc lập
(uptime -s 08:27:11Z, `/proc/sys/kernel/random/boot_id` khớp).
Boot #159 ĐÃ CHẾT ~08:27:11Z, sống 05:06:48Z → 08:27:11Z ≈ 12.023 s.

**REBOOT GIỮA LƯỢT — Boot #161 MỚI:** btime **1796030025 = 09:13:45Z 30/11/2026**,
boot_id `c40214ca-b37a-4ff1-a82c-7b526b843ea4` — điều phối cảnh báo 09:22Z,
tự kiểm độc lập trên đĩa lúc 09:23:54Z: uptime -s 09:13:45Z, boot_id khớp,
journal first entry 1796030042,81 = 09:14:02,81Z (+17,8 s),
`/proc/1` mtime 09:14:02,33Z (+17,3 s). **Boot #160 ĐÃ CHẾT ~09:13:45Z,
sống 08:27:11Z → 09:13:45Z = 2.794 s (≈ 46m34s).**

**Phân boot từng phép đo (ghi rõ):**
- TRÊN #160 (trước reboot 09:13:45Z): drift/phi 08:49:24–08:49:46Z;
  EPERM probe #138 08:50:36Z; sweep EPERM ~08:51–08:54:44Z;
  job m56 file-based 08:56:32–09:00:12Z; blind gen 09:10:09–09:12:02Z;
  merged 09:12:11Z; content ~09:12:29Z; sessions ~09:12:55Z; witness ~09:13:11Z.
- TRÊN #161 (sau reboot): hole-recheck ~09:17:57–09:19:36Z;
  evidence-check 09:19:43Z; LIMITS viết 09:31Z (cửa gate sạch, xem §7).
- KHÔNG có job nào của T2-219 đang chạy lúc reboot 09:13:45Z
  (witness xong 09:13:11Z; khoảng trống 09:13:11Z → ~09:17:57Z chỉ là phân tích).
- Hole-recheck / evidence-check quét `/home/hatch` + `/var/log` (mtime bền vững
  qua reboot; KHÔNG quét `/tmp`) nên kết quả đứng, không bị reboot ảnh hưởng.
- Blind B1 = 09:10:09Z (trước reboot); mọi list blind là bản ghi as-of-B1.
  Scope tmp (1.604 file lúc gen) nay đã stale — `/tmp` bị reboot #161 xóa sạch
  (cùng họ cảnh báo F-218-T2-6).
- `/tmp/eperm-probe-138.tmp` biến mất: ĐÃ GIẢI THÍCH — reboot #161 xóa `/tmp`
  (xem F-219-T2-3, §6). Kết quả probe vẫn đứng (log + file ws còn).

File round-in-progress.md KHÔNG tồn tại lúc mở lượt (kiểm 08:45Z).
Luật cứng: KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả, KHÔNG cloud/collab,
KHÔNG AI avatar/video-gen model đóng, KHÔNG nhạc có bản quyền; local-first,
license sạch. KHÔNG viết §14.2; KHÔNG chạm aggregate/GAP/MEMORY.md/AGENTS.md/
build-loop-log; KHÔNG mạo nhận parent.

Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round219-t2/`
(drift219.py/log, phi219.py/log, eperm-probe219.py/log, eperm-sweep219.py/log,
m56-219.py/log, blind219-*.py/log/lists, sessions-219.txt, witness219.log,
holerecheck-all.txt, evidence-check219-*.txt, patch-blind219.py).

## §1. (m) #155 FINAL = 1, robust STRONG

RAW đo tươi từ `muse.db` (`scheduler.events`, cửa [btime #155 = 1795984327, +65 s]):
- eid 12380 requeue **+45,056293**
- eid 12381 dispatched **+45,139880**
- eid 12382 reattached **+45,214151**
- run `1620c7b3` (= run 227; sched 1795973751, started 1795984372,
  finished 1795984533, failed).
**Khớp từng số với T7-217 §5.**

Envelope trần [THÔ−3,51; THÔ+0,13]:
[41,546; 45,186], [41,630; 45,270], [41,704; 45,344] — tất cả trong [33; 49,8];
biên dưới nhỏ nhất trên 33 là 8,546 s; biên trên dưới 49,8 là 4,456 s.

Hiệu chuẩn drift/phi #155 (T2-217 §2: drift mean +0,157 / median +0,168;
φ +0,131; d+φ ≈ +0,288/+0,299):
E ≈ 44,768/44,852/44,926 (mean), 44,757/44,841/44,915 (median).

**FINAL #155 = 1, robust STRONG; n 74/85 → 75/86 ĐIỀU KIỆN**
(chờ T10 xác nhận lũy kế).

## §2. Drift/phi tươi trên #160 + (m) #156 FINAL (đề xuất)

### 2a. Drift/phi #160 (đo tươi, handover cho T2-220)
Drift 08:49:24–08:49:43Z, n=15: mean **+0,139** / median **+0,049** /
min −0,309 / max +0,637; RTT 0,844–1,662 s;
**trunc-bracket [+0,637; +0,691) HỢP LỆ** (spread 0,946 < 1 s).
Phi median **+0,166**, range [+0,166; +0,167].
d+φ ≈ +0,305 (mean) / +0,215 (median); theo bracket d+φ ∈ [0,803; 0,858).
Log `drift219.log`, `phi219.log`.

### 2b. (m) #156 THÔ — đã xác minh, FINAL đề xuất = 1 robust STRONG
RAW đo tươi (btime #156 = 1795991731):
- eid 12410 requeue **+46,054308**
- eid 12411 dispatched **+46,147295**
- eid 12412 reattached **+46,1995 → 46,200**
- run `dbef6edf` (= run 228; sched 1795984551, started 1795991777,
  finished 1795994264, succeeded).
**Khớp từng số với T7-218 §5.**

Envelope trần: [42,544; 46,184], [42,637; 46,277], [42,690; 46,330] —
tất cả trong [33; 49,8]; biên dưới 9,544 s; biên trên 3,470 s.

Hiệu chuẩn drift/phi #157 (T2-218 §2: drift mean +0,57 / median +0,55;
φ +0,107; d+φ ≈ +0,68/+0,66):
E ≈ 45,374/45,467/45,520 (mean), 45,394/45,487/45,540 (median).

**FINAL #156 = 1, robust STRONG — ĐỀ XUẤT** (lưu ý: (f)-218 chỉ giao THÔ;
T2-218 §9 cho công thức THÔ + drift/phi #157; để parent quyết).
**n 75/86 → 76/87 ĐIỀU KIỆN** (chờ T10 xác nhận lũy kế).

## §3. (m) #56 attempt 61 — +0, tổng GIỮ 222

- Schema STILL 194 tables, 0 mới (grep bare+qualified trên 71 file m56-*.py:
  0 table chưa từng nhắc — pool cạn hoàn toàn).
- **18 số đếm W đều = 0** (15 UNION ALL + 3 resume_projection).
- Totals đã verify TRƯỚC khi đếm W: thread_actions **10.816** (lan 60: 10.784, +32);
  message_threads **1.002** (983, +19); user_state 4; embedding_models 1;
  client_rendering 1; null_state_seed 1; chat_preferences 1;
  message_mailbox **5.048** (5.052, −4 purge); token_usage **2.892** (2.898, −6 purge);
  resume_projection total re-verified **75.620** (75.609, +11).
- File-based (`m56-219.py`, detached, xong 09:00:12Z trên #160):
  (vii) **330 file trong D**, max 2026-11-20T20:15:33.130Z,
  danh sách **byte-identical với lan 60** (diff với m56-218.log chỉ khác dòng DONE);
  (viii) **0 exec-log trong D**; (vii-b)/(vii-c) không đổi.
  Addendum lan 61 đã chèn vào `m56-219.py` (docstring, compile OK).
- Luật CA theo (n1)-218 cf-cuối (CA #48 tính; run 229 SUCCEEDED cf-cuối 10 s,
  KHÔNG phải CA; chuỗi SUCCEEDED 0 → 2).
- **Attempt 61: +0, tổng GIỮ 222.**

## §4. EPERM #138 — wave OFF (lần thứ 3 liên tiếp sau #136, #137)

- Probe #138: **08:50:36Z 30/11 trên #160 (59b34880), tmp+ws ok=2 fail=0**;
  log `eperm-probe219.log` + heartbeat n=138
  (lưu ý: heartbeat lúc đầu ghi nhầm n=137 do patch sót, đã sửa ngay;
  dòng log đúng). Boot #158/#159 chưa từng được probe.
- Sweep cửa [probe#137 02:54:02Z, probe#138 08:50:36Z]: **220 file *.log**,
  2 file có hit, **9 occurrence** — tất cả là self-quote
  (`eperm-sweep218.log` trích dict marker của sweep #137) hoặc câu
  "sóng EPERM đã tắt" (`o8-218t8.log` ×3); **0 live "sóng vẫn bật"**.
- **Wave OFF — lần thứ 3 liên tiếp.**

## §5. Blind #62 — 54 jump witness, 0 THẬT

- B0 = 2026-11-21T11:15:18Z (1795259718),
  **B1 = 2026-11-30T09:10:09Z (1796029809)**, cửa 770.091 s.
- Gen: repo-1 **11.755** (218: 11.573, +182); hidden_files **26.568** (25.955, +613);
  outside **33.113** (33.162, −49); tmp **1.604** (723, +881 — tích lại sau
  reboot #158/#159/#160); fifthscope 27; stderr 1 dòng `.stagged-uploads`
  Permission denied (lành).
- Merged second-marks **19.759** (218: 19.366, +393).
- File-gap KHÔNG ĐỔI: R **1.344 s OPEN**; S **3.235 s OPEN**;
  T **627 s CLOSED**; U **9.316 s OPEN**.
- UNION-A: R 1.222 s OPEN (12 marks); S 817 s CLOSED (647); T 38 s CLOSED (356);
  U 9.316 s OPEN (34.760).
- UNION-B: R **1.211 s OPEN** (13); S **591 s CLOSED** (648); U **8.372 s OPEN** (34.838).
- R variant (+dispatch 11:35:51Z) 1.211 s OPEN (14).
- Content sources mới: replay-watch-219 32 dòng, ram-sampler-219 22 dòng (as-of-walk).
  **SYS59B3 = 08:27:24Z đã thêm** (#160 head, T2-219 đo trực tiếp:
  journal first entry 08:27:24Z = btime +13 s, wtmp begins 08:27:23Z = +12 s,
  /proc/1 mtime +12,770 s). SYS cho #158/#159 head KHÔNG thêm
  (không có đo trực tiếp — tiền lệ F-187-T2-3).
- Sessions: **361 exec-log** trong cửa (218: 446, −85);
  **17** skipped own-session marker (218: 27); jump witness #64–#86 đều 0;
  mtime R/S/T 0/0/0, U 361; R union max gap 0, U file max gap 0
  (xác nhận trong `sessions-219.txt`).
- Witness #87–#159 **TỔNG 54** (218: 48, +6). Số học: −14 (14 file GONE,
  đã xác minh mất trên đĩa) +20 (btime mới #156 1 + #157 10 + #158 4 + #159 5)
  = +6 ✓. Distinct file 39 → 37. Per-boot: #87–#145 đều 0; #146 1 (218: 6);
  #147 1 (218: 10); #148 2; #149 2; #150 2; #151 0; #152 7; #153 7; #154 6;
  #155 6; #156 1 (mới); #157 10 (mới); #158 4 (mới); #159 5 (mới).
- **12 file mới đã đọc tay từng file, tất cả quote/respawn-artifact, 0 REAL:**
  T4-218 poller `proc_352b15fdb59a` (trích giờ mở W1a 02:52:57Z);
  `proc_05fc0c17a420` (trích epoch btime mới 1796008000);
  `proc_7ef9513e3ffe` (văn bản LIMITS trích đổi boot);
  driver T9-218 `proc_d6bcb9d77c4c` / `proc_f4c3c26d94fb` / `proc_ff66ebfc9aec`
  + ps `proc_9a98d6f73aed` (driver start 02:46:34Z #157 + respawn 03:08:39Z #158);
  `proc_a76089078b40` (5 dòng, liệt kê "files modified during silence
  06:45:34Z–08:27:11Z", count 0);
  T56-219 `proc_198dbc6d22ee` (prune-91 waiter 08:58:23Z, trích lock line 04:19:26Z
  + target tương lai 10:45:14Z);
  `proc_c204fcec0e54` (listing + văn bản GAP, trích dispatch 02:35:51Z /
  slot tương lai 23:35:51Z);
  `proc_9db22a8d6a6e` (watcher-218 + văn bản W1);
  `proc_f78c3a4a3870` (prune-90 waiter, ghi rõ waiter #1 CHẾT theo reboot #158,
  waiter #2 bắt đầu 03:09:15Z).
- Hole-recheck #18 (chạy trên #161, xem §0): **36 lỗ, ALL NEW=0**
  (whole-tree 91.279 file trong union range; known marks 19.366 từ list 218;
  #88 base 557; find stderr 1 dòng `.stagged-uploads`).
- Evidence-check (chạy trên #161): 41-list **present 0 / MISSING 41, NEW 0**
  (byte-identical với 218 — đã diff); 349-list **present 0 / MISSING 349, NEW 0**
  (byte-identical); **#100 survivor `proc_34889a901a7e` vẫn MISSING**
  (bộ chứng cứ #100 còn 0/6).
- **Blind #62: 54 witness, 0 THẬT.**

## §6. Findings (tự báo)

**F-219-T2-1 — VI PHẠM NHẸ (quy trình, tự báo):** các lần ghi patch sớm
(docstring drift/phi 08:50:06, sửa heartbeat eperm-probe 08:50:48,
patch eperm-sweep 08:51:04, addendum m56 ~08:56) làm qua heredoc
KHÔNG có kiểm gate trong cùng lệnh — lệch quy trình (cùng loại F-217-T2-4);
không có cửa W1 nào tồn tại lúc đó (vite-lock không có t4-round219 nào),
nên 0 chồng lấn. Để T4/parent phán.

**F-219-T2-2 — CHỒNG CỜ DECODE-MEASURING (tự báo):** job m56 detached
(08:56:32–09:00:12Z, khởi động lúc gate sạch) chồng lên lúc cờ bật
(PRESENT từ 08:58:23Z, P3-219 đang đo decode) — chỉ là find metadata
read-only, nhẹ; báo cáo minh bạch để T4/parent phán (cùng mẫu F-217-T2-5).

**F-219-T2-3 — QUAN SÁT, ĐÃ GIẢI THÍCH:** `/tmp/eperm-probe-138.tmp`
biến mất mà không có reboot (ghi+đọc OK lúc 08:50:36Z, không còn lúc 09:21:59Z)
— nguyên nhân nay đã rõ: **reboot #161 lúc 09:13:45Z xóa `/tmp`**.
Kết quả probe vẫn đứng (log + file ws còn). Không phải vi phạm.

Ghi chú quy trình: lần patch blind đầu (~09:05Z, heredoc) không có output và
không đổi file — giải thích khả dĩ nhất: chuỗi `&&` bị ngắt vì
DECODE-MEASURING đang PRESENT lúc đó (PRESENT 08:58:23Z, ABSENT lúc 09:07:17Z);
gate đã làm đúng việc. Đã chạy lại từ file `patch-blind219.py` với verdict gate
in rõ — áp dụng thành công, compile OK cả 7 script.
Bài học: luôn thêm `|| echo GATE-RED` để lần skip nào cũng nhìn thấy được.

## §7. W1 tự quét + gate lúc viết LIMITS

- Luật đứng: kiểm **CẢ BA đường marker**
  (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`,
  `hidden_files/round219-t4/W1-ACTIVE`) **+ cờ DECODE-MEASURING**,
  TRONG CÙNG lệnh trước mọi lần ghi/chạy nặng
  (bài học F-218-P1-1, F-218-T2-1).
- `round219-t4/windows.md` vẫn CHỈ CÓ TIÊU ĐỀ lúc 09:21:23Z — chưa có cửa W1
  nào được ghi cho đợt 219; `vite-lock-v2.log` không có mục
  `t4-round219 ACQUIRED` nào (mục cuối 04:19:26Z, t8-round218).
  T4-219 chưa chạy attempt. Cả ba đường W1 ABSENT trong toàn bộ lượt.
- DECODE-MEASURING (P3-219 đo decode): PRESENT 08:58:23Z → ABSENT 09:07:17Z →
  PRESENT 09:21:46Z → gate ĐỎ lúc định viết LIMITS 09:23:07Z →
  cleared ~09:25Z → PRESENT lại 09:26Z → **cleared 09:31:05Z**.
  LIMITS viết trong cửa sạch 09:31:05Z (cả 4 đường absent, kiểm trong cùng lệnh
  ngay trước khi viết). Việc viết bị trì hoãn ~8 phút do cờ bật/tắt liên tục —
  không phải vi phạm (chỉ viết khi gate sạch).

## §8. Đối chiếu chéo

- **GAP vs T01-219.done: KHỚP.** GAP hiện tại 2.800 dòng / 1.453.863 B /
  md5 `70faf9f14e717c502fe82333747ab71d` = đúng .done T01-219
  (trước: 2.790 / 1.443.190 / acbdfe60 — khớp (q)-218); §146 tại dòng 2792,
  trích aggregate-218 parent 74.792 B / `0828a1a3`. Không phát hiện viết lại.
  T01-219 LIMITS 19.123 B / md5 `92211f1eb9e3a09ce65fc62c648a6de4`,
  .done 08:54Z; đề xuất xác nhận boot #160; #159 FINAL (chết 08:27:11Z,
  sống 12.023 s); #155/#156/#157 đã xác nhận ở (e)-218 (marker 101 → 104).
- **T7-219 §5 đã đối chiếu (§2b + dưới):** (m) #158 THÔ 51,641/51,777/51,902
  và #159 THÔ 45,283/45,361/45,425 — T2-219 đo tươi từ `muse.db`
  (eid 12463–12465, run 230 `eede250a`; eid 12490–12492, run 230),
  **khớp từng số**.
- **(m) #160 KHÔNG ĐO ĐƯỢC — đã xác minh độc lập:** 0 events trong
  `scheduler.events` cửa [btime #160 = 1796027231, +65 s]
  (không requeue sau btime #160; run 231 xong 05:55:22Z;
  run 232 dispatch 08:35:51Z sau reboot #160). Khớp T7-219 §5.
  Tiền lệ #157 (chuỗi (m) sẽ đứt ở #160).
- Các LIMITS 219 đã có trên đĩa lúc ~09:20Z: P1, P2 (+.done), T01 (+.done),
  T56, T5 (+.done), T7 (+.done). T4/T8/T9 chưa xuất bản (tính tới 09:20Z).
- Aggregate-218 md5 kiểm lại 09:26Z: vẫn `0828a1a3`, không đổi.

## §9. Bàn giao T2-220

- **Drift/phi #160 (đo trên #160, §2a):** drift mean +0,139 / median +0,049
  (trunc-bracket [+0,637; +0,691) HỢP LỆ); φ median +0,166;
  d+φ ≈ +0,305 (mean) / +0,215 (median); bracket [0,803; 0,858).
  Dùng để hiệu chuẩn FINAL #159 (THÔ dưới đây) theo công thức §2b.
- **(m) #158 THÔ (đã xác minh từ DB):** 51,641 / 51,777 / 51,902
  (eid 12463–12465, run 230 `eede250a`) — bàn giao T2-220 quyết FINAL.
- **(m) #159 THÔ (đã xác minh từ DB):** 45,283 / 45,361 / 45,425
  (eid 12490–12492, run 230) — bàn giao T2-220 quyết FINAL
  (hiệu chuẩn bằng drift/phi #160).
- **(m) #160: KHÔNG ĐO ĐƯỢC** (0 events trong [btime #160, +65 s]) —
  chuỗi (m) đứt ở #160 (tiền lệ #157). T2-220 KHÔNG quyết FINAL #160.
- **Boot #161 (boot hiện tại):** btime 1796030025 = 09:13:45Z 30/11/2026,
  boot_id `c40214ca-b37a-4ff1-a82c-7b526b843ea4`. Mọi phép đo đợt 220 ghi rõ
  boot #161. EPERM probe #139 thuộc về #161 (chưa probe).
- **Blind #63:** B0 = B1 của #62 = 2026-11-30T09:10:09Z (1796029809).
- **(m) #56 attempt 62** tiếp theo (attempt 61 +0, tổng GIỮ 222).
- **Lưu ý reboot:** đợt 219 có 2 boot (#160 08:27:11Z → #161 09:13:45Z);
  T2-220 kiểm boot hiện tại trên đĩa trước mọi phép đo, và ghi rõ boot
  từng phép như §0 trên.

## §10. Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN

- FINAL #155 = 1, robust STRONG (n 74/85 → 75/86 ĐIỀU KIỆN).
- FINAL #156 = 1 đề xuất, robust STRONG (n 75/86 → 76/87 ĐIỀU KIỆN).
- (m) #56 attempt 61: +0, tổng GIỮ 222.
- EPERM #138: wave OFF (lần thứ 3 liên tiếp).
- Blind #62: 54 jump witness, 0 THẬT.
- Reboot #161 giữa lượt đã ghi nhận đầy đủ (§0): mọi phép đo phân boot rõ ràng;
  không job nào đang chạy lúc reboot; hole-recheck/evidence-check trên #161
  không bị ảnh hưởng (quét mtime bền vững, không quét /tmp).

**Điều kiện:**
1. n ĐIỀU KIỆN chờ T10 xác nhận lũy kế (75/86 → 76/87).
2. FINAL #156 chờ parent quyết (đề xuất = 1).
3. F-219-T2-1 + F-219-T2-2 để T4/parent phán; F-219-T2-3 đã giải thích
   (reboot #161 xóa /tmp), không cần phán.

---
*T2-219 đóng cờ. 3 giao phẩm: LIMITS này; `.done` cùng đường (viết sau khi
LIMITS đóng băng); paths file `phase9-round219-t2.txt` (1 entry NUL-delimited).*
