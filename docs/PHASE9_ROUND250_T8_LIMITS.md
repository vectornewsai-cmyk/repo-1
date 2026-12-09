# PHASE9_ROUND250_T8_LIMITS.md — T8-250 (harness / O8 / probe)

**Đợt 250** (đợt thứ 58 thực chạy theo hướng mới — Editing Core).
Mở đợt: 11:35:51Z 07/12/2026 (18:35:51 +07). Hạn cứng: 14:35:51Z 07/12/2026.
**Nộp cờ lúc ~12:50Z — TRƯỚC mốc nộp sớm ~13:35Z** (harness xong 12:45:05Z
trên #210; O8 DONE 12:48:58Z; extract 12:49:08Z).

Nguồn quyết: aggregate-249 bản parent **124.899 B / `42713c97`**, 365 dòng,
17 bullet (a)–(q), §14.2 (j) ADOPTED (kiểm trực tiếp trên đĩa lúc mở đợt và
lúc đóng cờ — KHÔNG đổi). GAP lúc mở đợt: 1.912.569 B / `9fa56c74` (§176);
T01-250 append §177 lúc 12:26Z → GAP hiện 1.935.661 B / `73e4daa7`
(T8 kiểm md5/size trực tiếp lúc đóng cờ).

## §1. Verdict — HARNESS 6/6 trên #210; O8 FULL PASS; 0 vi phạm cửa tự báo

- **F-250-T8-1: HARNESS 6/6 trên boot #210** — chạy 12:26:13–12:45:05Z.
  ALL DONE 12:45:05Z; 6/6 exit=0; live_diags=0; reports ok=true 6/6;
  WATCHDOG-137 = 0 (cả 6 log pha + summary); phase-gate 20 kiểm / 0 hold /
  0 mid-window; RAM sampler n=38, balloon min 1.310.744 / max 4.230.808
  (65,7% trần) / mean 2.336.539 kB; avail min 1.299 MB (12:31:44Z), max
  3.832 MB; pinned=0; 0 thư mục stall.
- **F-250-T8-2: O8 FULL PASS trên #210** — WebKit 21/21 ×2 attempt +
  Chromium 21/21 control; O8 DONE 12:48:58Z, webkit1=0 webkit2=0
  chromium=0; phase-gate O8 8 kiểm / 0 hold / 0 mid-window; probe S1
  KHÔNG CHẠY (attempt1 PASS — bỏ qua theo lệ). Gate O8 đạt qua thay thế
  CHUẨN F-245-T8-1 (harness 6/6 trên chính boot này + selfcheck tồn tại +
  gst_so 269 ≥ 200) — KHÔNG có file POSTBOOT_PASS* nào chứa 04048042
  (xem §3, §5.1). **O8 chuỗi đề xuất: 3 → 4.**
- **F-250-T8-3: REBOOT #209→#210 11:31:24Z — lần thứ 29 liên tiếp,
  TRƯỚC khi đợt mở 4m27s.** #209 sống **5.633 s**
  (1796643084 − 1796637451 = 1h33m53s). Reboot xóa /tmp fixture — T8
  setup lại từ đầu trên #210 (xem §5, §6). KHÔNG có reboot mới trong đợt
  tới lúc T8 đóng cờ (btime vẫn 1796643084 lúc 12:49Z).
- **F-250-T8-4: Kẹt webkit 86n2 P4-lần2 (#32, đợt 249) KHÔNG tái diễn.**
  P4-lần2 webkit sync 6,1 s → PASS 12:34:25Z (+1, hạ-cánh-về-target=true);
  P4 ×3 + P5 + P6 PASS cả 2 engine; 0 kẹt live mới. **Kẹt cộng dồn
  GIỮ 45.** Chuỗi đề xuất §4 (lần này pha webkit HOÀN THÀNH nên caveat
  #39 / 86n2-P1 sạch của đợt 249 đã hết).
- **F-250-T8-5: 86n2 P1-phaseA (đợt 246) KHÔNG tái diễn tại P1 lần thứ
  4** — P1 PASS cả 2 engine trên #210 (webkit 12:33:10Z, chromium
  12:41:44Z). Chuỗi đề xuất §4.
- **F-250-T8-6: Waiter kiếp 1 (pid 18414, 11:43:27Z, deadline 13:35Z)
  ĐANG CHẠY** — 66 poll lúc extract (12:49Z), t4=0 postboot250=0 suốt.
  Nhãn `postboot250` đã sửa (F-249-T8-8 ĐÓNG). Ghi chú launch: exec khởi
  động waiter gặp output_drain_timeout (shell bọc pid 18064 kẹt lại sau
  khi waiter đã chạy); T8 kill riêng shell bọc (`kill 18064`), waiter
  sống sót (reparent về PPID 1) và poll bình thường — không mất poll nào.
  Dự kiến GATE NOT MET (cần cả t4=1 VÀ pb=1; pb=1 cần file
  POSTBOOT_PASS* chứa 04048042 — không tồn tại; T4-250 chưa nộp cờ) —
  T10/parent xác nhận lúc đóng. Xem §5.2.
- **F-250-T8-7: Gate CHẶN ĐÚNG 2 lần ghi replay lúc 11:45:14Z — 0 lần
  ghi trong cửa DECODE.** Marker DECODE lên 11:44:37Z; 2 gate-check
  (replay-1c, replay-f-fix) FAIL lan1, T8 KHÔNG ghi gì. Rebuild fixture
  chạy 11:44:29–11:45:11Z (marker lên GIỮA CHỪNG 11:44:37Z, 8 s sau gate
  PASS) nhưng CHỈ ghi /tmp (ngoài phạm vi quét DECODE của P3 — cùng lệ
  planb-b2 F-248-T8-8) — **0 lần ghi trong phạm vi cửa**. Cùng mẫu race
  F-249-T8-7 nhưng lần này không có lần ghi nào trong phạm vi cửa.
- **F-250-T8-8: preview.tsx ĐỔI GIỮA HARNESS (P1-250 sửa 12:28:46Z).**
  `b4264010` → `c5cdaa6e` (516.251 → 528.538 B). 84l10 webkit chạy trên
  bản CŨ (E4 PASS 12:28:42Z, KẾT QUẢ 12:28:44Z — TRƯỚC khi sửa 4 s);
  85m4 (bắt đầu 12:29:06Z), 86n2 (12:32:27Z), cả 3 pha chromium và O8
  chạy trên bản MỚI (O8 driver ghi preview.tsx=`c5cdaa6e` lúc start
  12:45:47Z). Bundle dist mới nhất index-B76dzOzd.js 12:32:27Z
  (1.804.705 B). Ghi rõ để parent/T10 khỏi nhầm md5 khi đối chiếu.
- **F-250-T8-9: #210 KHÔNG trần → POSTBOOT PASS (T56 đề xuất).**
  Selfcheck #210 lúc 11:44:11Z: lib 6/6 CÓ, gst-inspect CÓ (1.624 dòng),
  plugin dir 269 .so, libgst\* 79, dpkg.log 1.519 dòng, cache 175, lists
  37 — KHỚP T01-250 selfcheck 11:42:48Z (lib 6/6, GST 269, dpkg 1.464,
  cache 170, lists 37). T56-250 đề xuất POSTBOOT #210 = PASS (4 poll
  byte-identical PASS 816 B / `0b7645e7`). NHƯNG không có file
  POSTBOOT_PASS* nào chứa `04048042` trong nội dung (các log poll của
  T56 chỉ có `04048042` trong TÊN file) nên O8-gate (a) không khớp —
  gate đạt qua thay thế chuẩn (F-245-T8-1). Verdict POSTBOOT thuộc parent.
- **F-250-T8-10: Stale lock — 0 orphan mới.** Vite lock: ACQ 1.290 /
  REL 1.270 (chênh 20 — KHÔNG ĐỔI so với 1.283/1.263 lúc đóng 249;
  +7/+7: T8-250 7/7, tất cả khớp). T8-250: 7 ACQ / 7 REL — 7/7 cặp đã
  release (hold 154/186/285/71/122/234/192 s — 6 pha harness + 1 O8).
  **STALE GIỮ 20** (neo vào đợt 20 theo (g)-248).
- **F-250-T8-11: Harness chạy khi chưa có GATE-MET** (waiter t4=0 pb=0
  suốt; T4-250 chưa nộp cờ; file POSTBOOT cho #210 chưa tồn tại lúc
  harness chạy — T56 đề xuất POSTBOOT #210 = PASS nhưng chỉ có log
  poll, không có file POSTBOOT_PASS*). Tiền lệ F-246-T8-9 / F-247-T8-11
  / F-248-T8-9 / F-249-T8-11; verdict thuộc parent. Ghi nhận để parent
  quyết, không tự coi là vi phạm quy trình.
- **F-250-T8-12: Replay #210 ĐANG CHẠY (quan sát, không phán).**
  dpkg.log #210 tăng 1.464 dòng (T01 selfcheck 11:42:48Z) → 1.519 dòng
  (T8 selfcheck 11:44:11Z) → 1.519 dòng lúc O8-gate 12:45:48Z (đã ổn
  định — apt replay xong, khớp T56 poll1/poll2 PASS). Verdict replay
  #210 thuộc T5/T9-251 (T5-250 chỉ phán #208/#209 = KHÔNG CHẠY).
- **Verdict đề xuất: CHẤP NHẬN** (harness 6/6 sạch; O8 FULL PASS lần
  đầu kể từ đợt 248; kẹt #32 không tái diễn; 0 vi phạm cửa tự báo;
  waiter đang chạy tới deadline 13:35Z). **KHÔNG PUSH.**

## §2. Harness 6/6 trên #210 (12:26:13–12:45:05Z)

| Case | Engine | Kết quả | Ghi chú |
|------|--------|---------|---------|
| 84l10 | WebKit | PASS | W1 +1/+1/+1 (0→1, 1→2, 2→3; playheads 1.1→1.3/1.067/1.7); W2 finalPlayhead 29.967, reachedEnd=true, restart tự nhiên Δ=1; E4 ok, restartAtEnd=7→7, finalCt=4, ended=true, errors=[] |
| 84l10 | Chromium | PASS | W1 +1/+1/+1 (0→1; 2→3, 4→5 — "bắn lặp" artifact như 243/244/245/247/248/249); W2 29.9, Δ=0; E4 restartAtEnd=6→6, finalCt=3.89, ended=false, errors=[] |
| 85m4 | WebKit | PASS | P1 PASS; P2 PASS reset 1602 ms; P3 PASS; P4 ×3 ok (+1 mỗi lần; sync 3,4/3,8/6,9 s); P5 PASS, 0 mẫu extra, longest frozen 5 mẫu ~1,0 s |
| 85m4 | Chromium | PASS | P1 PASS; P2 PASS reset 560 ms; P3 PASS; P4 ×3 ok (+1 mỗi lần; sync 0,5/1,0/1,0 s); P5 CÓ-RESTART (+1 ended-at-duration tự nhiên ở ct=30, longest frozen 0 mẫu) |
| 86n2 | WebKit | PASS | P1 PASS; P2 PASS reset 708 ms; P3 PASS; P4 ×3 ok (+1 mỗi lần; sync 4,4/6,1/6,1 s); P5 CÓ-RESTART (+1 ended-at-duration tự nhiên ở ct=30, longest frozen 4 mẫu ~0,8 s); P6 KHÔNG-KẸT, landed=null |
| 86n2 | Chromium | PASS | P1 PASS; P2 PASS reset 512 ms; P3 PASS; P4 ×3 ok (+1 mỗi lần; sync 0,5/0,6/0,6 s); P5 PASS 0 mẫu; P6 KHÔNG-KẸT, landed=null |

Tổng hợp: ALL DONE 12:45:05Z, 6/6 exit=0, live_diags=0, phase-gate
20 kiểm / 0 hold / 0 mid-window, reports ok=true 6/6 (finishedAt
12:28:44Z / 12:32:09Z / 12:37:05Z webkit; 12:38:31Z / 12:40:55Z /
12:45:03Z chromium), WATCHDOG-137 = 0 (cả 6 log pha + summary),
LIVE-DIAG 0, không có thư mục stall. RAM sampler n=38, balloon min
1.310.744 / max 4.230.808 (65,7% trần) / mean 2.336.539 kB; avail min
1.299 MB (12:31:44Z), max 3.832 MB; pinned=0. (Một sampler duy nhất cho
cả 2 engine vì run-webkit-250t8.sh chạy nối tiếp 6 pha trong một driver
— như 247/248/249.)

Ghi chú W2 webkit Δ=1: restart tự nhiên 1 lần trong 30 s sample
(`restartDeltaNatural: 1`, finalPlayhead 29.967, verdict PASS trong
report JSON) — khác Δ=0 của đợt 249 nhưng script vẫn PASS (ok=true);
không phải kẹt (không có WATCHDOG-137, không có live-diag, playhead tới
cuối). Ghi rõ để parent khỏi nhầm với restart dư.

## §3. O8 — FULL PASS trên #210 (F-250-T8-2)

- Gate O8-GATE (chuẩn F-245-T8-1, KHÔNG tự áp nhánh mở rộng
  F-243-T8-1b — theo brief): cần (a) file POSTBOOT cho boot hiện tại
  HOẶC (b) harness 6/6 trên chính boot này (ALL DONE + selfcheck file
  tồn tại) VÀ gst_so ≥ 200.
- (a) KHÔNG: không có file POSTBOOT_PASS* nào chứa 04048042 trong nội
  dung ở cả 19 thư mục driver (T56-250 có 4 poll PASS nhưng các file
  `t56-postboot-poll*-04048042.log` chỉ có `04048042` trong TÊN file,
  không có trong nội dung — grep kiểm trực tiếp lúc 12:45Z).
- (b) CÓ: harness 6/6 (ALL DONE 12:45:05Z, BOOT-CHECK-OK boot
  04048042) + selfcheck-postboot-250t8-boot04048042.txt tồn tại
  (928 B, 11:44:11Z) + gst_so = 269 ≥ 200. **O8-GATE poll=1 PASS
  12:45:48Z** — `postboot=1 (harness-6/6-on-boot (F-245-T8-1-standard))
  gst_so=269 gst_deb=269 inspect=1624 dpkg=1519`.
- **Kết quả: O8 DONE 12:48:58Z — FULL PASS.** WebKit attempt1 21/21
  pass, 0 fail, 0 note (exit=0, 12:46:50Z, JSON
  o8w-clicktest-report-attempt1.json 10.283 B); WebKit attempt2 21/21
  pass (exit=0, 12:47:47Z, JSON 10.286 B); Chromium control 21/21 pass
  (exit=0, 12:48:58Z, JSON o8-clicktest-report-chromium.json 12.490 B).
  3 JSON stamped đều n=21 ok_true=21, bootId 04048042. PASS S1: 6 dòng,
  FAIL S1: 0 dòng; `Target crashed`: 0; `HARNESS LỖI`: 0;
  WATCHDOG-137: 0. O8 chạy trên preview.tsx `c5cdaa6e` (bản mới sau khi
  P1-250 sửa 12:28:46Z), o8w `4994b4fc` (không đổi từ 249).
- **Probe S1: KHÔNG CHẠY** (chỉ chạy khi attempt1 FAIL — attempt1
  PASS, bỏ qua theo lệ; attempt2 xác nhận chạy thay).
- **O8 chuỗi đề xuất: 3 → 4 (FULL PASS trên #210 — lần đầu O8 chạy
  kể từ đợt 248; đợt 249 NOT RUN do reboot).**

## §4. Chuỗi kẹt — đề xuất (parent quyết ở §14.2-250)

Nền vào đợt (theo §14.2-249 ADOPTED): #36 = 4, #38 = 13, #39 = 6,
#35 = 26, 84l10 sạch = 4, 86n2-P1 sạch = 3, E4 = 20, kẹt cộng dồn = 45,
O8 = 3.

| Chuỗi | Vào đợt | Đề xuất sau đợt | Căn cứ |
|-------|---------|-----------------|--------|
| #36 | 4 | **5** | W2 PASS cả 2 engine (webkit Δ=1 restart tự nhiên — không phải kẹt, xem §2) |
| #38 | 13 | **14** | W1 ×3 + W2 + E4 PASS cả 2 engine |
| #39 | 6 | **7** | P4 ×3 + P5 + P6 PASS cả 2 engine; kẹt #32 KHÔNG tái diễn; pha webkit HOÀN THÀNH — caveat đợt 249 đã hết |
| #35 | 26 | **27** | P3 PASS cả 2 engine + P4 ×3 + P5 (webkit/chromium P5 +1 ended-at-duration tự nhiên, không phải kẹt live — tiền lệ 246) |
| 84l10 sạch | 4 | **5** | 84l10 PASS cả 2 engine |
| 86n2-P1 sạch | 3 | **4** | P1 PASS cả 2 engine — kẹt phaseA đợt 246 không tái diễn tại P1 lần 4; pha hoàn thành — caveat đợt 249 đã hết |
| E4 | 20 | **GIỮ 20** | E4 ok cả 2 engine (webkit restartAtEnd=7, chromium restartAtEnd=6; theo mẫu 243/244/245/246/247/248/249) |
| Kẹt cộng dồn | 45 | **GIỮ 45** | 0 kẹt live mới (WATCHDOG-137 = 0, stall dirs = []) |
| O8 | 3 | **4** | O8 FULL PASS trên #210 (WebKit 21/21 ×2 + Chromium 21/21) |

## §5. Boot / POSTBOOT / reboot / waiter

### §5.1. Boot + reboot (F-250-T8-3, F-250-T8-9)

- **Boot #209** (btime 1796637451 = 09:57:31Z 07/12): chết 11:31:24Z ở
  boot+1h33m53s. **#209 sống 5.633 s** (1796643084 − 1796637451).
  T5-250 + T56-250 + T01-250 đều đồng thuận 5.633 s.
- **Reboot #209→#210 11:31:24Z — lần thứ 29 liên tiếp, TRƯỚC khi đợt
  mở 4m27s.** Runtime restart wipe /tmp (fixtures harness mất — T8
  rebuild lại từ đầu, md5 khớp đợt 125, xem §6).
- **Boot #210:** boot_id `04048042-18bf-4493-9ce7-7dbc4b526508`,
  btime 1796643084 = 11:31:24Z. /proc/1 start khớp btime (T56-250 +
  T01-250 đồng thuận); T01-250 survey #210 12/12.
- **KHÔNG có reboot mới trong đợt 250** tới lúc T8 đóng cờ (btime vẫn
  1796643084 lúc 12:49Z; T56-250 cũng xác nhận tới 12:25:08Z).
- **F-250-T8-9: #210 KHÔNG trần → POSTBOOT PASS (T56 đề xuất).**
  Selfcheck #210 lúc 11:44:11Z = đủ (lib 6/6 CÓ, gst-inspect CÓ 1.624
  dòng, plugin dir 269, libgst\* 79, dpkg.log 1.519, cache 175, lists
  37 — KHỚP T01-250 selfcheck 11:42:48Z). **T56-250 đề xuất POSTBOOT
  #210 = PASS** (4 poll byte-identical PASS 816 B / `0b7645e7`: 2
  watcher check-only 11:43:38Z/11:43:46Z + 2 chính thức 12:25:01Z/
  12:25:08Z). Verdict thuộc parent. Replay #210 đang chạy (dpkg.log
  tăng tới 1.519 dòng rồi ổn định) — xem F-250-T8-12.

### §5.2. Waiter (F-250-T8-6)

- **Kiếp 1 (pid 18414, 11:43:27Z, deadline 13:35Z = epoch 1796650500)
  ĐANG CHẠY** — kiểm đúng .done đợt 250 (`round250-t4/.done` /
  `PHASE9_ROUND250_T4_LIMITS.md.done` / docs — KHÔNG nhầm đợt 249,
  bài học F-248-T8-7) + POSTBOOT boot hiện tại (prefix 04048042, lấy
  từ boot_id hiện tại). 66 poll lúc extract (12:49Z), t4=0
  postboot250=0 suốt (T4-250 chưa nộp cờ; không có file POSTBOOT cho
  #210). Nhãn `postboot250` đã sửa — F-249-T8-8 ĐÓNG.
- Deadline 13:35Z chưa tới lúc T8 đóng cờ (~12:50Z). Dự kiến GATE NOT
  MET (cần cả t4=1 VÀ pb=1) — T10/parent xác nhận lúc đóng.
- **F-250-T8-11: Harness chạy khi chưa có GATE-MET** (xem §1).

## §6. Test suite + setup (đợt 250)

- **Setup trên #210 (11:39–11:44Z, gate CLEAR):** copy round249-t8 →
  round250-t8 (158/158 entry — lần cp đầu exit 1 chỉ do lỗi preserve
  ownership như mọi đợt, đã diff -rq khớp; xem §6 ghi chú); đổi nhãn
  249→250 (tên script + nội dung; boot #209→#210, btime
  1796637451→1796643084, boot_id 57e4b5f6→04048042); sửa danh sách thư
  mục driver o8-driver: thêm round250-t56/t5 VÀ KHÔI PHỤC round249-t56/
  t5 (blanket sed đã làm rớt round249-t56/t5 — cùng bẫy F-245-T8-16,
  đã phát hiện + sửa lại, glob nay đủ 19 thư mục, test-o8gate-glob xác
  nhận); sửa nhãn T8-249→T8-250 + /tmp/t8-249-run→/tmp/t8-250-run +
  nhãn waiter `postboot248`→`postboot250` (F-249-T8-8 ĐÓNG); sửa
  comment boot trong run-webkit/run-chromium (reboot #209→#210
  11:31:24Z, #209 sống 5.633 s — blanket sed đã để lại giờ cũ 07:39:45Z
  + "8.006 s" của #207); deadline waiter mặc định 10:35 → 13:35; xóa
  outputs chạy 249 cũ trong smoke/ + nội dung scratch (giữ script);
  truncate o8 + phase-gate log về 0 B.
- **Test suite trên #210 (tất cả PASS):** bootcheck 15/15,
  waiter-glob 18/18 (boot test=04048042), fail-loud 29/29,
  o8gate-glob 5/5 (thư mục driver giờ 19 — 17 cũ + round250-t56/t5).
  Selfcheck #210 lúc 11:44:11Z: lib 6/6, gst-inspect CÓ, plugin dir
  269 .so, libgst\* 79, dpkg.log 1.519, cache 175, lists 37 — KHÔNG
  TRẦN (xem §5.1). Fixture rebuild 11:44:29–11:45:11Z, md5 khớp đợt 125
  (hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`).
  Replay pre-check 4/4 ĐẠT (chạy 12:25:23–12:26:00Z sau khi D1 đóng —
  xem §7): replay-1c C5.1 ĐẠT (RUNSPAN kẹt-164 TRIGGER @125 s,
  0 FP log sạch); replay-f-fix V2+V4 15/15 kẹt, FP 0; replay-wallclock
  V5 ĐẠT (77 log khớp hết); planb-b2-offline 8/8 (5 TRIGGER + 3 OK —
  xem smoke/planb-b2-offline-250t8.out).
  MD5 lúc đóng cờ: preview.tsx `c5cdaa6e` (**ĐỔI so với 249
  `b4264010`** — P1-250 sửa 12:28:46Z, GIỮA harness, xem F-250-T8-8);
  media.ts `c6c98150` (**ĐỔI so với 249 `ac89aeb2`** — nhưng đổi lúc
  10:08:38Z trong đợt 249, TRƯỚC khi đợt 250 mở; KHÔNG đổi trong đợt
  250); 7 file còn lại không đổi (vite.config.ts `ee80d093`,
  clicktests `16e5e957`/`3fb2548b`/`628088bd`/`de925614`/`4994b4fc`/
  `c8acd72e`).
- **Probe snapshot media.ts (nhiệm vụ 4):** snapshot lúc extract
  12:49:08Z: media.ts `c6c98150`, mtime 10:08:38Z (trước khi đợt 250
  mở 11:35:51Z — không đổi trong đợt 250). P2-250 CHƯA nộp LIMITS lúc
  T8 đóng cờ nên chưa đối chiếu được build P2 chính thức; bundle dist
  trong đợt: index-BCun97FM.js 11:42:07Z (1.800.423 B — P3-250 xác minh
  bundleAfter = `BCun97FM` ở cả 6 JSON) và index-B76dzOzd.js 12:32:27Z
  (1.804.705 B — sau khi P1-250 sửa preview.tsx). Theo (n)-249 (16):
  khác biệt thời gian snapshot vs build P2 không phải mâu thuẫn khi
  file nguồn không đổi giữa hai thời điểm — media.ts không đổi trong
  đợt 250 nên snapshot và mọi build đợt 250 đều cùng `c6c98150`.
- **F-250-T8-8 (= fix planb, giữ từ 248):** `planb-b2-offline-250t8.py`
  ghi 8 log tổng hợp vào `/tmp/t8-250-run/planb-b2/planb-b2-*.log`
  (không chạm thư mục làm việc). Kiểm chứng đợt này: 8 file đều nằm
  trên /tmp, 0 file planb-b2-*.log mới trong round250-t8.
- **Ghi chú copy:** lần `cp -a` đầu (11:39Z) exit 1 chỉ do lỗi preserve
  ownership (như mọi đợt); phát hiện khi diff -rq, copy đã đủ 158/158
  entry, diff sạch. Bài học (giữ từ 249): sau cp-a luôn diff -rq ngay,
  đừng tin exit code.

## §7. Cửa W1 / DECODE + nhật ký gate (F-250-T8-7)

### §7.1. Cửa trong đợt (theo chủ cửa P3 §13.1 + T56-250)

- **DECODE — 1 cửa duy nhất (T56-250 + P3-250 đồng thuận):** S1 smoke
  11:44:37–11:47:43Z + D1 driver 11:47:45–12:24:59Z; khe G1
  11:47:43–11:47:45Z (2 s, 0 cửa — T8 không ghi gì trong khe này).
  File marker mtime 11:44:37Z; P3 driver log: ĐẶT 11:47:45Z, GỠ
  12:24:59Z; T8 quan sát sạch 12:25:12Z. T8 **0 lần ghi trong cửa**
  (2 lần gate FAIL chặn đúng lúc 11:45:14Z — xem §7.2; rebuild chỉ ghi
  /tmp, ngoài phạm vi quét — xem F-250-T8-7). P3-250 + T56-250 quét độc
  lập số lần ghi trong cửa (P3-250 §13): **2 file P4 trong S1 + 1 sự
  kiện mtime T2 trong D1** — ghi nhận, parent phán; **repo-1: 0 file
  trong cửa**; P3 tự thân 0 vi phạm W1, 0 vi phạm DECODE.
- **W1 — chưa xác định được toàn đợt lúc T8 đóng cờ.** T4-250 chưa
  nộp cờ (~12:50Z); T56-250 (đóng 12:28Z) ghi 0 cửa W1 quan sát được;
  P3-250 §13: "KHÔNG CÓ cửa nào P3 gặp" (P3 kiểm 6 marker trước mọi
  lần ghi); T5-250: 0 cửa W1 quan sát được.
  T8 không quan sát thấy marker W1 nào tại bất kỳ lần kiểm gate nào
  của mình (27 lần kiểm gate-check + 20 lần phase-gate trong harness +
  8 lần phase-gate O8, xem §7.2). **T8 tự báo 0 vi phạm W1** — phán
  cuối thuộc chủ cửa T4-250/T10 (nếu T4 mở cửa W1 sau 12:50Z mà T8
  không quan sát được, T4 sẽ ghi nhận).
- **Chuỗi vào đợt:** DECODE 84 (parent (h)-249: 81 → 84); W1 0-vi-phạm
  = 0 (đã 0 từ (i)-247 — GIỮ 0 sau F-247-T8-2). T8 đề xuất DECODE
  **GIỮ 84** (0 vi phạm mới của T8; T5/T2 chỉ có lần gate chặn đúng /
  gate ABORT — không phải vi phạm; P2-250 chưa nộp nên tổng DECODE chờ
  parent phán sau khi đủ LIMITS).

### §7.2. Nhật ký gate-check của T8 (ghi trước MỌI lần ghi có kiểm)

| Thời gian (Z) | Kết quả | Ghi chú |
|---|---|---|
| 11:39:11 | PASS | setup-250 (copy round249-t8) |
| 11:39:41 | PASS | relabel-250 (sed đổi nhãn) |
| 11:39:53 | PASS | fixlabels-250 (T8-249→T8-250, ROUND249→ROUND250) |
| 11:40:03 | PASS | fix-o8list-250 (khôi phục round249-t56/t5) |
| 11:40:19 | PASS | cleanup-250 (dọn outputs 249) |
| 11:40:30 | PASS | test-bootcheck-250 |
| 11:41:42 | PASS | test-waiterglob-250 |
| 11:43:10 | PASS | fix-bootcomment-250 (sed lỗi delimiter — làm lại) |
| 11:43:17 | PASS | fix-bootcomment2-250 |
| 11:43:27 | PASS | waiter-250 (suy ra từ waiter đã launch — output exec bị mất do output_drain_timeout, xem F-250-T8-6) |
| 11:43:48 | PASS | test-failloud-250 |
| 11:43:58 | PASS | test-o8gate-250 |
| 11:44:11 | PASS | selfcheck-250 |
| 11:44:29 | PASS | rebuild-250 (marker DECODE lên 11:44:37Z GIỮA CHỪNG — rebuild chỉ ghi /tmp, 0 lần ghi trong phạm vi cửa, xem F-250-T8-7) |
| 11:45:14 | **FAIL lan1** | replay-1c-250 — DECODE đang mở (marker lên 11:44:37Z); T8 KHÔNG ghi gì, 0 lần ghi từ lần kiểm này — **chặn đúng** |
| 11:45:14 | **FAIL lan1** | replay-ffix-250 — DECODE đang mở; T8 KHÔNG ghi gì — **chặn đúng** |
| 12:25:23 | PASS | replay-1c-250 (sau khi D1 đóng 12:24:59Z) |
| 12:25:32 | PASS | replay-ffix-250 |
| 12:25:37 | PASS | replay-wall-250 |
| 12:25:59 | PASS | planb-250 |
| 12:26:12 | PASS | harness-webkit-250 (driver 6 pha, phase-gate riêng từng pha — 20 kiểm / 0 hold / 0 mid-window) |
| 12:45:47 | PASS | o8-250 (phase-gate O8 riêng — 8 kiểm / 0 hold / 0 mid-window) |
| 12:49:08 | PASS | extract-250 |
| 12:51:13 | PASS | write-limits-250-p1 (lần ghi này, chunk 1/3) |
| 12:51:34 | PASS | write-limits-250-p2 (chunk 2/3) |
| 12:52:12 | PASS | write-limits-250-p3 (chunk 3/3) |
| 12:52:36 | PASS | fix-71-p3xcheck (bổ sung kết quả quét P3 §13 vào §7.1/§9) |

Tổng: 27 lần kiểm (25 PASS + 2 FAIL chặn đúng, 0 lần ghi từ lần
FAIL). **Mọi lần ghi của T8 đều có gate-check sát trước trong CÙNG
MỘT exec** (bài học F-249-T8-7 — kiểm gate và lần ghi không tách exec).
Không có lần ghi nào khác của T8 mà không có gate-check sát trước.

### §7.3. Khoảng trống quy trình (không phải vi phạm — không có cửa nào mở)

- **Waiter kiếp 1 launch 11:43:27Z (TRƯỚC khi S1 mở 11:44:37Z):**
  stdout redirect về `/tmp/t8-250-run/waiter-250t8.stdout` (tạo file
  /tmp trong lúc chưa có cửa) — /tmp NGOÀI phạm vi quét DECODE của P3
  (cùng lệ planb-b2 F-248-T8-8); log chính của waiter chỉ flush ra file
  khi marker vắng (thiết kế buffer — bằng chứng: file log sinh ngay
  11:43:27Z vì lúc đó chưa có marker). Không tính là vi phạm; ghi rõ
  để parent khỏi nhầm.

## §8. Danh sách F-250-T8-* (đầy đủ)

- **F-250-T8-1:** Harness 6/6 trên #210 (ALL DONE 12:45:05Z,
  live_diags=0, WATCHDOG-137=0).
- **F-250-T8-2:** O8 FULL PASS trên #210 (WebKit 21/21 ×2 + Chromium
  21/21; gate qua thay thế chuẩn; chuỗi 3 → 4).
- **F-250-T8-3:** Reboot #209→#210 lần thứ 29, TRƯỚC đợt 4m27s;
  #209 sống 5.633 s; /tmp fixture bị wipe, setup lại.
- **F-250-T8-4:** Kẹt webkit 86n2 P4-lần2 (#32, đợt 249) KHÔNG tái
  diễn; kẹt cộng dồn GIỮ 45.
- **F-250-T8-5:** 86n2 P1-phaseA không tái diễn tại P1 lần 4.
- **F-250-T8-6:** Waiter kiếp 1 pid 18414 ĐANG CHẠY (deadline 13:35Z);
  nhãn `postboot250` đã sửa (F-249-T8-8 ĐÓNG); launch gặp
  output_drain_timeout, waiter sống sót.
- **F-250-T8-7:** Gate CHẶN ĐÚNG 2 lần ghi replay trong DECODE (0 lần
  ghi); rebuild giữa chừng marker lên nhưng chỉ ghi /tmp.
- **F-250-T8-8:** preview.tsx đổi GIỮA harness (12:28:46Z, P1-250);
  84l10 webkit chạy bản cũ, còn lại chạy bản mới.
- **F-250-T8-9:** #210 KHÔNG trần → POSTBOOT PASS (T56 đề xuất); O8-gate
  (a) không khớp file nên dùng thay thế chuẩn.
- **F-250-T8-10:** Stale lock — T8 7/7 released, 0 orphan mới;
  STALE GIỮ 20.
- **F-250-T8-11:** Harness chạy khi chưa có GATE-MET (tiền lệ
  F-246-T8-9/F-247-T8-11/F-248-T8-9/F-249-T8-11).
- **F-250-T8-12:** Replay #210 ĐANG CHẠY (quan sát, không phán).

## §9. Đối chiếu chéo (đọc trực tiếp trên đĩa — 6 luồng đã nộp cờ lúc T8 đóng)

- **P3-250** (53.344 B / `7a8f9034`, nộp 12:43Z): guard (A) 1 clamp (i)
  tại mép dưới — TÁI DIỄN; J live (xem P3 §7); J15 0/1165, biên 0,318 s
  (lần 15); N11b +0 điểm mới; flush 0/34 ≥6 s (đợt thứ 3 liên tiếp);
  sampler v2 (xem P3 §7); DECODE marker đầu 11:44:37Z — **KHỚP T8**;
  FIX (A) bản guard KHÔNG ĐỔI từ đợt 243 (md5 `5ebec720`); bundleAfter
  = `BCun97FM` ở cả 6 JSON — **KHỚP §6** (bundle 11:42:07Z); P3 §13:
  2 file P4 trong S1 + 1 sự kiện mtime T2 trong D1 (parent phán);
  repo-1 0 file trong cửa; P3 0 vi phạm W1/DECODE tự thân.
- **T56-250** (25.053 B / `55f873ee`, nộp 12:28Z): **POSTBOOT #210 =
  PASS (ĐỀ XUẤT)** — 4 poll byte-identical PASS 816 B / `0b7645e7` —
  **KHỚP selfcheck T8**; reboot lần 29; #209 sống 5.633 s — **KHỚP
  T8**; DECODE S1 11:44:37–11:47:43Z + D1 11:47:45–12:24:59Z — **KHỚP
  T8**; 0 cửa W1 quan sát được tới lúc đóng cờ; STALE **20 → 20
  (GIỮ)** — **KHỚP F-250-T8-10** (ACQ 1.283/REL 1.263 lúc T56 chốt;
  nay 1.290/1.270, chênh vẫn 20); prune 119: 0 ứng viên, 0 xóa, queue
  61 → 61, tồn đọng GIỮ 35; watcher-250 pid 20338 (START 11:43:45Z);
  **1 lần gate CHẶN ĐÚNG** lúc thử poll1 ~11:45Z — 0 lần ghi.
- **T5-250** (45.478 B / `74abc53e`, nộp ~12:29Z): Replay **#208 =
  KHÔNG CHẠY + #209 = KHÔNG CHẠY (ĐỀ XUẤT)**; pin-cuối **#208 = KHÔNG
  GHIM + #209 = KĐDK (GHIM-leaning)**; **E-247 lần ghìm #11 trên #209
  (ĐỀ XUẤT, tổng 10 → 11)**; Fold GIỮ #17; libevent đếm 36; B2 #59 =
  548; live-check #67 = KHÔNG ĐẠT; **ANOMALY MỚI: cell đóng băng
  ~11:16:23Z** (host-side — T9-250 theo dõi); T5 tự báo 0 vi phạm
  DECODE/W1 (gate chặn đúng 1 lần 11:48:37Z).
- **T7-250** (34.133 B / `01d23ece`, nộp 12:27Z): **CA #81 = run
  22eb6192 SUCCEEDED cf 65 s → TÍNH (T7-250 PHÁN)**; họ CA 54 → 55;
  **CA #82 = run 3e98bcf4 CHƯA PHÁN** (đang chạy); **OUTAGE KHÔNG
  MỚI** (gap max 1.799,945 s < 1.900 s).
- **T01-250** (38.347 B / `68ea0359`, nộp 12:28Z): survey #210 12/12;
  survey #209 5/12 (đếm chặt 3/12) — KHÔNG ĐỦ, KHÔNG cộng marker;
  Marker 138 → 139 (chỉ +#210, đề xuất); GAP §177 append 12:26Z
  (1.935.661 B / `73e4daa7` — **KHỚP T8**); reboot lần 29, #209 sống
  5.633 s — **KHỚP T8**.
- **T2-250** (30.442 B / `42a4e2f8`, nộp 12:45Z, .done 12:46Z): **(m)
  #208 = 0, #209 = 1** (n 105/122 → 106/123, đề xuất); **ENOSPC #208 +
  #209 = UNDETERMINED** (đề xuất); blind #89 = ĐÚNG; run 1 gate ABORT
  trong DECODE-250 (stdout chỉ giữ trong bộ nhớ).
- Chưa nộp lúc T8 đóng cờ: P1, P2, P4, T4, T9, T10 (closer). P2-250
  chưa nộp nên probe snapshot chưa đối chiếu được build P2 chính thức
  (xem §6).

## §10. Nguồn gốc (provenance)

- Aggregate-249 bản parent thật kiểm trực tiếp trên đĩa lúc mở đợt
  và lúc đóng cờ: docs/PHASE9_ROUND249_LIMITS.md = 124.899 B /
  `42713c97`, 365 dòng, mtime không đổi. GAP lúc mở đợt 1.912.569 B /
  `9fa56c74` (§176); sau append §177 của T01-250: 1.935.661 B /
  `73e4daa7` (kiểm lại lúc đóng cờ — khớp T01/T5/T56).
- T8-250 KHÔNG viết gì vào aggregate, GAP, MEMORY.md, HEARTBEAT.md,
  hay build-loop-log (thuộc parent/T10).
- T8 không quan sát thấy §14.2 điền sẵn hay kit mạo danh nào trong
  phạm vi công việc của mình; mọi số đối chiếu §9 đều đọc trực tiếp
  trên đĩa từ LIMITS của các luồng khác.

## §11. Trạng thái nộp + bằng chứng

- **Nộp 3 cờ:** (1) docs/PHASE9_ROUND250_T8_LIMITS.md (file này);
  (2) docs/PHASE9_ROUND250_T8_LIMITS.md.done (0 B); (3) paths file
  ~/workspace/repo-1-push/paths-loop/phase9-round250-t8.txt
  (NUL-delimited, trailing NUL).
- **Paths file:** liệt kê LIMITS + .done (trong repo-1/docs/).
  **Theo lệ r228 (đợt 246/247/248/249): các đường dẫn ngoài repo-1
  (hidden_files/round250-t8/\*) tính vào entries nhưng LOẠI KHỎI
  counts paths/new** — script làm việc round250-t8 (23 script:
  22 \*-250t8.sh/.py/.mjs + eperm-retry.mjs) liệt kê ở đây, không đưa
  vào paths file.
  **KHÔNG đưa binary vào batch.**
- **Bằng chứng trên đĩa:**
  - Working dir: ~/workspace/goals/capcut-clone-video-editor/
    hidden_files/round250-t8/ (script \*-250t8.sh/.py/.mjs; smoke/ log
    + báo cáo; scratch l10/m4/n2; 0 thư mục stall)
  - smoke/extract-250t8.out (RC=0; chạy 12:49:08Z — harness 6/6,
    O8 FULL PASS, waiter 66 poll lúc đó, RAM n=38)
  - smoke/run-webkit-summary.txt (ALL DONE 12:45:05Z, 6/6 exit=0)
  - smoke/attempt1/run-*.log (6 log phase; WATCHDOG-137 = 0)
  - smoke/selfcheck-postboot-250t8-boot04048042.txt (#210 ĐỦ,
    11:44:11Z)
  - smoke/replay-\*.out + planb-b2-offline-250t8.out,
    smoke/wait-gate-250t8.log (waiter kiếp 1: 66+ poll lúc đóng cờ;
    deadline 13:35Z)
  - smoke/ram-250t8-webkit.log (n=38) + smoke/phase-gate-250t8.log
    (20 kiểm / 0 hold / 0 mid-window) + smoke/o8-250t8.log
    (O8 DONE 12:48:58Z; phase-gate O8 8/0/0)
  - /tmp/t8-250-run/o8-webkit/o8w-clicktest-report-*.json (×2, 21/21)
    + /tmp/t8-250-run/o8-chromium/o8-clicktest-report-*.json (21/21)
  - Vite lock: ~/workspace/goals/capcut-clone-video-editor/hidden_files/
    vite-lock-v2.log (ACQ 1.290 / REL 1.270)
- **Đề xuất cho parent ở §14.2-250:** harness 6/6 trên #210 (kẹt #32
  KHÔNG tái diễn — kẹt cộng dồn GIỮ 45); O8 FULL PASS (chuỗi 3 → 4);
  chuỗi kẹt §4 (parent quyết); reboot lần 29 (TRƯỚC đợt); POSTBOOT
  #210 = PASS (theo T56-250, đề xuất); Replay #208/#209 = KHÔNG CHẠY
  + pin #208 KHÔNG GHIM / #209 KĐDK + E-247 lần ghìm #11 (theo
  T5-250, đề xuất); CA #81 TÍNH + CA #82 CHƯA PHÁN + OUTAGE KHÔNG MỚI
  (theo T7-250); (m) #209 = 1 (theo T2-250, đề xuất); Marker 138 →
  139 (chỉ +#210, theo T01-250, đề xuất); STALE GIỮ 20; DECODE GIỮ 84
  (T8 0 vi phạm — tổng chờ P2-250 + parent phán); W1 theo T4-250 khi
  nộp; yên theo T4-250; waiter kiếp 1 pid 18414 đang chạy (deadline
  13:35Z).
