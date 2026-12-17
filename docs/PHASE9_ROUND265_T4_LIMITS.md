# T4-265 — Yên #130 + W1 — LIMITS

- Đợt 265 (đợt thứ 73 thực chạy theo hướng mới; 238 + 239 MẤT LƯỢT). Mở đợt 08:35:51Z 09/12/2026 (15:35:51 +07). Hạn cứng 11:35:51Z; hạn nộp sớm ~10:35:51Z (T4 nộp trước hạn nộp sớm).
- T4-265 nộp: LIMITS này + `.done` + paths file `phase9-round265-t4.txt` (2 entry).
- **KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG ghi repo-1 trong cửa DECODE, KHÔNG copy `chrome-userdata`. KHÔNG viết §14.2, KHÔNG mạo danh parent. Không sửa MEMORY.md / HEARTBEAT.md.**

## §0. Verdict (parent phán FINAL ở §14.2-265)

- **Yên #130: 1 lượt hợp lệ.** Attempt1-41c46b4e (boot #239): gate mở poll #103 **10:05:09Z**; W1-ACTIVE tạo 10:05:10Z; sampler-start 10:05:12Z; attempt-done 10:08:42Z; exit 0, 20/20, class B **ĐẠT 5/5**, tickCost median **48,0 ms ≤ 60 → HỢP LỆ**. Đã dùng ngân sách 1/3. **Chuỗi lượt hợp lệ 0 → 1 (HỒI PHỤC sau GÃY ở 129); chuỗi 0-valid 1 → 0. P3' 81 → 82.**
- **Sổ: distinct 218/221 → 220/223** (+2 seq DAT mới: 152, 395; 371, 441 đã thấy), **occ 345/364 → 349/368**, **valid_rounds_p3 78 → 79**. Median chain **n_valid 65 → 66, mean 48,2763 → 48,3258, min 39,0, max 60,0, over60 0, gap 5** (claimed 82; chạy `build-median-chain-265.py`: 238 attempt quét, problems 34 — như 263/264).
- **Labellag (b) GIỮ 10** (attempt1 sạch: (b) n=134 median 0f, max 3f, ≥5f 0; không thêm (b) mới — quy ước 260/261/262). **Lag5 (b) GIỮ 0** (0 occurrence). (c) n=0 (skippedLatest=1); **(c2) n=4** (skippedLatest=0: seq 152/371/395/441, lag 1f). P1 DUNG, P3-A1 DUNG, P7 DUNG, P3' DAT 4/4.
- **W1-1 [10:05:10Z, 10:08:42Z]: CÓ 1 sự kiện** — `round265-t9/b2-spikes.log` (daemon lan 2 của T9, pid 5390, append 5 spike 10:06:26–10:06:46Z trong cửa) + `vite.lock.queue/cooldown-t4` của chính T4 (teardown gỡ lock, mtime 10:08:41.990Z — 0,010 s TRƯỚC mốc đóng cửa, không tính theo tiền lệ 263/264). Đề xuất **F-265-T9-2 (W1)** — parent phán TÍNH/KHÔNG (T9-265 §9 đã giữ F-265-T9-1 cho lần ghi LIMITS trong S1). **Chuỗi 0-vi-phạm GIỮ 0** (đã 0 từ F-261-T4-1; theo quy ước 260/261 + parent (o)-264).
- **DECODE (P3-265, parent phán): 134 → 136 ĐỀ XUẤT (2 F: T56 qua S1; T10 qua S1)** — xem §7. **(A) ĐẠT — 0 mẫu** (chuỗi 1 → 2 đề xuất). Sampler v2 KHÔNG CHẠY (early-rate 0/14 = 0,0%; chuỗi BẬT 1 → 0 đề xuất — GÃY sau lần chạy đầu ở 264).
- **F mới: F-265-T9-2 (W1, ĐỀ XUẤT — parent phán).** F-264-T4-1 (mất log poll): **KHÔNG tái phát ở 265 — đề xuất ĐÓNG** (poll #1–#103 liên tục, không thiếu; checkpoint phase-gate đầy đủ — xem §2.3). F-264-T4-2 (dòng thoát "0 attempt"): **GIỮ MỞ** — đã sửa trong code (kiểm count_done trước wait_gate đầu) nhưng chưa được kiểm chứng bằng thực thi ở 265 (không có resume sau attempt).
- **Reboot #58 (#238→#239, 09:50:45Z — parent kiểm trực tiếp 10:01:40Z):** #238 sống 7.251 s; GIỮA đợt, SAU GO DECODE-265 (09:23:53Z), TRƯỚC FREEZE (10:35:51Z); giết poller i1 + monitor + watcher của T4, daemon lan 1 của T9, volkey run 4 của P2; /tmp WIPE lần 6 (trong 2 đợt). **KHÔNG giết attempt nào** (0 attempt đã chạy lúc #58; ngân sách còn 3/3). Parent phán THẬT/KHÔNG ở §14.2-265 (T01-265 survey 12/12 cho #238; T9-265 + P2-265 xác minh độc lập khớp).
- **PUSH #11 (bối cảnh ngoài đợt):** đợt 264 (14 batch / 33 entry) + 3 file (GAP + stabilizePreview.ts + preview.tsx) + 1 file oversize 6,4 MB vẫn chờ push #12 (parent (p)(21)-264). Push KHÔNG ảnh hưởng phép đo của T4 (tree md5 393fb48a giữ nguyên qua poll #103 10:05:09Z).

## §1. Boot — thời gian đo + boot_id + uptime -s (sửa sai (p)(7)-263)

Mọi mốc dưới đây là thời điểm ĐO THỰC, không suy từ mtime file. Boot_id đọc từ `/proc/sys/kernel/random/boot_id`; uptime -s từ `uptime -s` tại thời điểm ghi.

| Boot | btime (epoch) | btime (UTC) | boot_id (8 đầu) | Sống | Chết | Ghi chú |
|---|---|---|---|---|---|---|
| #238 | 1796802594 | 07:49:54Z | `ac4c77c3-…` | 7.251 s | 09:50:45Z | **Reboot #58, GIỮA đợt, SAU GO DECODE** (parent kiểm trực tiếp 10:01:40Z; T01/T9/P2 xác minh độc lập khớp) |
| #239 | 1796809845 | 09:50:45Z | `41c46b4e-…` | — | còn sống lúc đóng | Boot hiện tại lúc đóng (uptime -s 09:50:45Z @10:20:01Z) |

- **Attempt1 đo trên #239** (uptime -s 09:50:45Z cả lúc sampler-start 10:05:12Z và attempt-done 10:08:42Z; class B B3 xác nhận boot đầu = boot cuối). **Không có attempt nào trên #238** (gate không mở trước #58; poll #1–#88 chỉ polling).
- **W1-1 [10:05:10Z, 10:08:42Z] nằm hoàn toàn trên #239**, sau #58 14m25s.
- **Poller i2 (#89–#103) đo trên #239** (uptime -s 09:50:45Z; boot_id `41c46b4e-…` kiểm lúc 09:54:33Z, 10:02:30Z, 10:20:01Z — khớp parent kiểm trực tiếp lúc 10:01:40Z).
- **Phạm vi poller của T4-265:** poll #1–#103 (08:45:07Z–10:05:09Z), 2 instance (i1–i2), 1 lần resume sau reboot. Poller KHÔNG quan sát được 09:50:45Z–09:54:33Z (chết theo #58) — khoảng mù 3m48s, KHÔNG có poll nào (xem §2.2). DECODE đã GO 09:23:53Z trước #58 nên khoảng mù không che cửa DECODE nào.
- **Lệch đồng hồ giữa 2 boot (~40–45 s):** đồng hồ #238 chạy NHANH hơn #239. Bằng chứng: poll #88 ghi 09:51:17Z theo đồng hồ cũ (poll cuối trên #238) trong khi btime #239 là 09:50:45Z và journal boot mới bắt đầu 09:51:03Z; T9-265 đo độc lập ~40 s (b2 spike cuối 09:51:24Z old-clock ~1 s trước lúc chết). Bài học: mốc giờ sát reboot phải ghi rõ theo đồng hồ nào (xem §13).
- **Đính chính (p)(7)-263:** lần này KHÔNG viết "uptime -s vẫn … lúc đóng" nếu không đo lúc đó. Mốc uptime -s lúc đóng: **09:50:45Z @10:20:01Z** (boot #239). Mốc uptime -s lúc attempt1: **09:50:45Z** (boot #239).

## §2. Poller — 2 instance, 1 lần resume sau #58, F-264-T4-1 không tái phát

### §2.1. Lịch sử instance (từ poll-t4.log — nguồn chính)

| Instance | PID | Bắt đầu | Poll | Kết thúc |
|---|---|---|---|---|
| i1 | 736160 | 08:45:07Z | #1–#88 (08:45:07–09:51:17Z old-clock) | Chết theo reboot #58 (~09:50:45Z) |
| i2 | 6883 | 09:54:33Z (resume POLL_RESUME=88) | #89–#103 (#103 10:05:09Z) | Thoát LUOT HOP LE 10:09:18Z (exit 0) |

- **Hạn cắt poller 11:00:00Z KHÔNG kéo dài** (không cần — attempt1 hợp lệ trước FREEZE 10:35:51Z). Monitor END_S 11:05:00Z; monitor thoát sớm 10:09:34Z khi thấy poller thoát có verdict ("MONITOR: poller da thoat CO VERDICT, khong khoi dong lai (F-246-T4-20)").
- **Gate mở duy nhất: poll #103 10:05:09Z** (gate0 T5 `POSTBOOT_PASS-41c46b4e`, RAM 1.922 MB, load1 1,11, load5 1,41, blockers 0, lock khong). Trước đó gate A kẹt: poll #98/#99 blockers=6 (vite preview :5193 + vite O8 :5560 của T8 + clicktest-87o8 + MiniBrowser/WebKit của T8) + lock=co (T56 pid 10743 port 5560); poll #100 blockers=2; #101/#102 blockers=1; #103 blockers=0 → cửa mở.
- **Gate0 trên #239:** check-only của T4 FAIL exit=1 ở poll #89–#92 (thiếu `libwebkitgtk-6.0-4` — apt replay chưa xong trên boot mới; dpkg 1.449 → 1.569); PASS exit=0 từ poll #93 (09:57:35Z, gate0=T4-check-only). Cờ T5 `POSTBOOT_PASS-41c46b4e` (1.298 B / `7988b1df`) có từ trước poll #98 (10:01:22Z) — gate0=T5 từ đó. Cờ T5 cho #238 (`POSTBOOT_PASS-ac4c77c3`, 1.437 B / `3f423ab6`, 09:33Z) không còn dùng sau #58.
- **Poll cuối #103 10:05:09Z** (boot #239): load1 1,11, load5 1,41, blockers 0, lock khong, RAM 1.922 MB, tree YES (md5 393fb48a), gate0 T5, apt=0, dpkg_lines=1.569, decode-flag=0.
- **Quirk monitor (đã biết): KHÔNG tái phát đợt này** — mỗi lần start chỉ 1 monitor (736161 lúc 08:45Z; 6884 lúc resume ~09:54Z — kiểm `pgrep -af monitor-265` ngay sau mỗi lần start, xem §11).
- **dpkg.log:** 1.569 dòng xuyên suốt đợt sau GO (không đổi 09:24:24Z → 10:05:09Z); riêng trên #239: 1.449 lúc poll #89 (replay đang chạy) → 1.569 lúc poll #90.

### §2.2. Khoảng mù của poller (không có poll nào)

- **09:50:45Z–09:54:33Z** (3m48s): i1 chết theo #58; i2 resume 09:54:33Z. Trong khoảng này: không có cửa DECODE nào (DECODE đã GO 09:23:53Z), không có attempt nào chạy (0 attempt đã chạy lúc #58). Chỉ mất polling — không mất phép đo.

### §2.3. F-264-T4-1 — KHÔNG TÁI PHÁT Ở 265 (đề xuất ĐÓNG)

- **Kiểm chứng:** poll #1–#103 liên tục, KHÔNG thiếu số nào (đếm độc lập bằng `grep -oE "^poll #[0-9]+"` — 103 số duy nhất, poll cuối #103). `phase-gate-265.log` 53 dòng (#1, #2, #53–#103 — bỏ qua đúng các poll trong DECODE theo thiết kế, xem dưới). `poll-t4.log` 202 dòng poll (+ dòng start/verdict/DECODE-WINDOW). `chain-t4.log` có đủ DECODE-WINDOW-MO 08:46:38Z + DONG 09:24:24Z.
- **Cơ chế sửa đã áp dụng và có hiệu lực:** (a) trap TERM/INT → `final_flush` (poll-wait-t4-265.sh — kill khi kéo hạn cắt không còn làm mất LOG_BUF); (b) checkpoint `phase-gate-265.log` + `sync` sau mỗi poll khi marker sạch; (c) log chỉ trong kit, không giữ log chỉ trong /tmp. Trong DECODE-265, các dòng poll #3–#52 được đệm trong LOG_BUF (marker bật) và flush ĐẦY ĐỦ lúc DECODE đóng 09:24:24Z (không mất như poll #11–#35 đợt 264).
- **Lưu ý:** i1 chết theo #58 (reboot — SIGKILL tương đương) chứ không phải bị kill tay; LOG_BUF lúc đó RỖNG (marker sạch từ 09:24:24Z, mọi dòng đã flush) nên không mất log nào do #58. Đề xuất ĐÓNG F-264-T4-1 — parent phán.

### §2.4. F-264-T4-2 — ĐÃ SỬA TRONG CODE, CHƯA KIỂM CHỨNG THỰC THI (GIỮ MỞ)

- **Sửa:** main flow kiểm `count_done` TRƯỚC `wait_gate` đầu tiên; nếu > 0 thì dùng nhánh retry-wait (exit 11) thay vì nhánh "0 attempt" (exit 5) — đã sửa trong `poll-wait-t4-265.sh` + ghi chú F-264-T4-2.
- **Chưa kiểm chứng:** ở 265, `wait_gate` đầu tiên của i2 THÀNH CÔNG (gate mở poll #103) nên nhánh `if ! wait_gate` không chạy lần nào; i2 resume với `count_done` = 0 nên nhánh mới cũng không kích hoạt. Lần kiểm chứng thực sự cần một resume sau khi đã có attempt — đợt này không xảy ra. GIỮ MỞ cho T4-266.

## §3. Attempt1-41c46b4e — HỢP LỆ (boot #239)

### §3.1. Protocol + verdict

- Gate mở poll #103 **10:05:09Z** (gate0 T5 `POSTBOOT_PASS-41c46b4e`, RAM 1.922 MB). W1-ACTIVE tạo **10:05:10Z**. **sampler-start 10:05:12Z; attempt-done 10:08:42Z; exit 0; 20/20.**
- **Class B: ĐẠT 5/5** — load1_max 3,78; RAM_min 761 MB (25/101 mẫu < 1024 MB — chỉ ghi nhận, không vi phạm); load5 cuối 1,47; dpkg delta 0 (1.569→1.569); không reboot trong lúc đo (boot 09:50:45Z cả đầu/cuối); apt/dpkg = 0; sampler n=101.
- **tickCost total n=605 median=48,0 ms (p90 75,0; max 160; min 28) — ≤ 60 → HỢP LỆ.** Hậu-flip n=437 median=50,0. tBlend gap n=484 median=89,5, max 2.199. BlendTick/pass 24,2; rAF/pass median 36.
- Per-pass median: pass 1: 41,0 → pass 5: 56,0 (cao nhất) → pass 19: 37,5 (thấp nhất) → pass 20: 53,0; load1 mean/pass tăng 1,46 → 3,78 (máy bận dần trong lúc đo); RAM mean/pass giảm 1.220 → 778. Tương quan median~load1 r=-0,17; median~RAM r=0,13 (analyzer tự ghi: chỉ mô tả, không kết luận nhân quả).
- **(c2) seqs: [152, 371, 395, 441] — 4 seq** (stall: tick hậu-flip n=351; baseline P(stall≥2)=81/350=0,231; cả 4 seq đều ở cuối chuỗi đóng băng ≥2 tick → P3' DAT 4/4). P1 DUNG (4/4 gần run-end, p=0,00044571); P3-A1 DUNG (4/4, p=0,00286859); P7 DUNG (làm yếu desync — 0 entry trễ ≥+1f). c2coverage 4/4 COVERED (delta -22/-25/+40/-23 ms; blendTick hậu-flip 351/351 trong ±500 ms của log, 100,0%).
- Poller verdict 10:09:18Z: "attempt1-41c46b4e 20/20 + LOP B DAT 5/5 + tickCost median=48.0ms <=60 - LUOT HOP LE, thoat poller". Đã dùng ngân sách 1/3. **1 lượt hợp lệ — chuỗi lượt hợp lệ 0 → 1 (HỒI PHỤC); chuỗi 0-valid 1 → 0; P3' 81 → 82.**

### §3.2. Labellag + skiplatest + lag5 (attempt1)

- Engine webkit 27.2; flip afterPass=5 wallMs=27.756; tick viaRvfc=0 hậu-flip+2000ms: 351.
- **SkippedLatest=1 (CHÍNH): (b) n=134, median 0f, max 3f, ≥5f 0** (phân phối: {'0': 115, '1-2': 13, '3-4': 2, '<0': 4}). **(a)** giống (b) (n=134). **(c) n=0; (c2) n=0.**
- **SkippedLatest=0 (đối chứng): (b) n=568, median 1f, max 3f, ≥5f 0; (c) n=4, median 1f, max 1f; (c1) n=0; (c2) n=4** — seq (152, 17, 16, 1), (371, 15, 14, 1), (395, 14, 13, 1), (441, 19, 18, 1), toàn lag 1f.
- Skiplatest=1 (CHÍNH): nTick=67, 67/67 không chứa ghost==presented; gap presented-expected hậu-flip 351/351 |gap|≤3. **F6' ĐÓNG — tái xác minh** (skipLatest pixel-verified trên WebKit, n=67 ≥ 30; (1) 100,0% ≥ 90%; (2) 100,0% ≥ 90%).
- **Lag5 (b): 0 occurrence** (lag≥+5f: 0; event (cùng M, tBlend cách <1000ms): 0).
- Lưu ý analyzer (đứng): do sọc tuần hoàn chu kỳ 4 frame, frame gần nhất luôn trong ±2 frame của label theo cấu trúc — (a) KHÔNG đo được trễ thật >2f; chỉ là cận dưới. (b) n=0 có nghĩa KHÔNG có strip nào xác định duy nhất 1 frame — strip 48px mơ hồ hoàn toàn do alias sọc; chỉ (c) mới có thông tin.

## §4. Sổ + median chain

- **Ledger: distinct 218/221 → 220/223, occ 345/364 → 349/368, valid_rounds_p3 78 → 79.** Chạy `distinct-seq-265.py` trên stall + c2coverage của attempt1 (hợp lệ nên chạy — đúng protocol): 4/4 DAT, seq mới DAT [152, 395], seq đã thấy DAT [371, 441]; occ lượt này 4/4. Sổ mới đề xuất ghi vào `distinct-seq-ledger-265-proposed.json` trong kit (ledger gốc KHÔNG đổi tại chỗ — T4-266 thăng cấp).
- **Median chain: n_valid 65 → 66, mean 48,2763 → 48,3258, min 39,0, max 60,0, over60 0; claimed 82; gap 5.** Chạy `build-median-chain-265.py`: 238 attempt quét, 66 hợp lệ; round265 entry duy nhất: attempt1-41c46b4e median 48,0 valid=True "hop-le" (hậu-flip 50,0); problems 34 — như 263/264. Gap_vs_claimed: claimed P3' 82 = 81 đầu đợt + 1 lượt hợp lệ; verified_core n 77; gap 5 KHÔNG ĐỔI.
- **P3' 81 → 82. Chuỗi lượt hợp lệ 0 → 1 (HỒI PHỤC); chuỗi 0-valid 1 → 0.**

## §5. Labellag — (b) GIỮ 10, lag5 GIỮ 0

- **(b) GIỮ 10** (quy ước 260/261/262: attempt sạch nhưng không thêm (b) mới → không tăng; attempt1 sạch: (b) n=134 median 0f, max 3f, ≥5f 0 — giống hệt mẫu 264). **Lag5 (b) GIỮ 0** (0 occurrence).
- **Đối chiếu P3-265 §11 (đang chờ):** P3-265 ghi T4-265 cần nộp output labellag để đối chiếu. Trả lời: **T4-265 CÓ (c2) mới — 4 seq (152, 371, 395, 441), lag 1f, trong đó seq mới DAT là 152 và 395** (xem §4) — P3-265 đối chiếu sổ đề xuất theo đó.

## §6. W1 — 1 cửa, CÓ 1 sự kiện (T9 b2-spikes.log)

- **Cửa W1-1 [10:05:10Z, 10:08:42Z]** (quy ước 261: [giờ mở gate, giờ attempt-done] — mốc mở là lúc marker W1-ACTIVE được tạo 10:05:10Z (marker file mtime 10:05:10.167Z), sau gate mở poll #103 10:05:09Z 1 s, trước mẫu sampler đầu 10:05:12Z 2 s; mốc đóng là attempt-done 10:08:42Z). Attempt1-41c46b4e trên boot #239. Đóng TRƯỚC FREEZE 10:35:51Z 27m09s.
- **Quét (chạy 10:12:12–10:12:23Z, sau khi gate265.sh CLEAR 6/6):** `scan-windows-265-w1.py` — tổng file quét mtime=269.423 / birth=269.423 (repo-1 + hidden_files).
  - **mtime repo-1 = 0 (trừ dist = 0); hidden_files (trừ round265-t4) = 2.**
  - **birth-time = 10 — toàn file kit của chính T4** (round265-t4): `ps-before/…txt`, `dpkg-lines-before-…txt`, `apt-history-before-…txt`, `marker-…`, `vite-5187-…log`, `load-mid-…log`, `run-webkit-…log`, `preview-b-f3-flip-webkit-…json`, `stop-sampler-…`, `ps-after-…txt`.
  - **Sự kiện 1 — `round265-t9/b2-spikes.log`, mtime 10:06:46.813Z (TRONG cửa):** daemon lan 2 của T9 (b2watch pid 5390, trên #239, START 09:54:05Z) append **5 spike** trong W1-1: 10:06:26Z (load1 3,42), 10:06:31Z (3,78), 10:06:36Z (3,56), 10:06:41Z (3,35), 10:06:46Z (3,09) — boot 41c46b4e, cách nhau đúng 5 s. Marker-watch của T9 ĐÃ thấy W1-ACTIVE (PRESENT liên tục 10:05:25Z–10:08:26Z, poll 20 s/lần; CLEAR 10:05:05Z trước cửa) — nhưng b2watch KHÔNG bị marker chặn (chỉ sampler bị tạm dừng — xem caveat dưới).
  - **Sự kiện 2 — `vite.lock.queue/cooldown-t4`, mtime 10:08:41.990Z (TRONG cửa theo mtime, 0,010 s trước mốc đóng 10:08:42Z):** teardown gỡ lock của chính T4 khi attempt kết thúc (attempt-done file mtime 10:08:42.030Z — cooldown ghi trước 0,040 s). Cùng file, cùng vai trò như đợt 263/264 (ở đó mtime 0,387 s SAU cửa, ngoài cửa — T4-263 §7.3/T4-264 §6 ghi "teardown của chính T4, không phải vi phạm"). **KHÔNG tính là vi phạm** (tiền lệ 263/264).
  - **Verdict đề xuất: W1-1 CÓ 1 sự kiện (T9 b2-spikes.log) — đề xuất F-265-T9-2 (W1), parent phán TÍNH/KHÔNG.** Chuỗi 0-vi-phạm GIỮ 0 (đã 0 từ F-261-T4-1; theo quy ước 260/261 + parent (o)-264 — chuỗi đã 0 nên vi phạm mới không làm chuỗi âm; parent phán).
- **Caveat — log daemon THOÁT quét mtime (cùng cơ chế P3-264 §13.2/T4-264 §7.2):** `ram-sampler.log` của T9 có mẫu 10:07:06Z và 10:08:06Z TRONG W1-1 (sampler ghi mỗi 60 s) nhưng mtime cuối 10:13:06Z sau cửa nên quét mtime không bắt được; `marker-watch.log` ghi PRESENT mỗi 20 s trong cửa, mtime cuối 10:13:46Z sau cửa. Theo luật mtime-tại-lúc-quét thì T9 = 1 file (b2-spikes.log); nếu tính theo "daemon sống + ghi trong cửa" thì T9 thêm 2 log nữa. **T4 trình bày đủ dữ kiện để parent quyết; T4 không tự gán số F** (tiền lệ (n)-264: caveat thoát quét không đổi trạng thái F của nhóm trừ khi trạng thái F thật sự đổi — ở đây T9 chưa có F W1 nào ở 265 nên parent quyết có tính thêm hay không).
- **Kiểm bổ sung kiểu F-262-T4-1 (flush-trễ, cửa [10:08:42Z, 10:10:42Z]):** file có mtime trong 2 phút sau attempt-done:
  - T4 analyzer outputs (10:08:52–10:09:18Z) + poll/chain log (10:09:19Z) + `decode-windows-265.txt` (10:09:19Z) + monitor-265.log (10:09:34Z) — toàn file kit T4, chạy SAU attempt (analyzer chạy ngoài cửa theo quyết (p)-179, sau `wait_markers_clear`).
  - `repo-1/apps/web/vite.l10.config.mjs` mtime **10:08:46.940Z** (+4,9 s sau attempt-done) — file mới của luồng khác, sinh sau cửa, không phải flush trễ.
  - `PHASE9_ROUND265_P1_LIMITS.md` 10:10:15Z + `.done` 10:10:20Z (P1-265 nộp sau cửa); `repo-1/hidden_files/round224-t8/smoke/stall-forceOnce_356-1796811026/*` 10:10:26Z (T8 smoke, sau cửa 104 s).
  - **Kết luận: không có vi phạm flush-trễ.**
- **Không có W1-2** (chỉ 1 attempt; poller thoát sau lượt hợp lệ).

## §7. DECODE — đối chiếu (T4 KHÔNG làm đối chiếu DECODE đợt này; chỉ ghi cửa thật của P3 + phần liên quan T4)

### §7.1. Cửa thật (P3-265 LIMITS, 53.767 B, đã nộp)

- **S1 [08:46:28Z, 08:49:34Z]** (smoke att1; +10m37s sau mở đợt, TRỄ 37 s so mốc 10 phút); **G1 [08:49:34Z, 08:49:37Z]** 3 s; **D1 [08:49:37Z, 09:23:53Z]** (driver DUY NHẤT sạch — long + a/b/c/d, 5/5 OK att1; **GO 09:23:53Z**). Đợt này chỉ có 1 cửa D1 (không có D1a/D1b/D1c như 264).
- **(A) ĐẠT — 0 mẫu** (chuỗi 1 → 2 đề xuất — đợt sạch thứ 2 liên tiếp).
- **Sampler v2 KHÔNG CHẠY** (early-rate 0/14 = 0,0% ≤ 15%; KHÔNG có cờ `SAMPLER265-ON`; chuỗi BẬT 1 → 0 đề xuất — GÃY sau lần chạy đầu ở 264). T4-265 đã kiểm P3-265 §10.4 trước khi ghi §0 (bài học (p)(14)-264: T4-264 ghi sai "sampler v2 KHÔNG CHẠY" ở 264 — đợt này T4 kiểm đúng: P3-265 §10.4 ghi rõ 0/14, không có cờ).
- Cửa theo poller T4: [08:46:38Z, 09:24:24Z] (~2.266 s theo poll) — MO chậm 10 s sau S1 mở (nhịp poll 45 s), DONG chậm 31 s sau GO (nhịp poll) — khớp cửa thật của P3 trong sai số nhịp poll.
- Quét P3 chạy sau GO (phân tích 09:24:58Z).

### §7.2. Phần liên quan T4 trong DECODE-265 (P3-265 §13.2 — T4 xác nhận từ phía mình)

- **Đề xuất DECODE 265 (parent phán): 134 → 136 (2 F: T56 qua S1; T10 qua S1; T56 ở D1 cùng nhóm, không thêm F; G1 0 F theo tiền lệ).** Quét P3: S1 31 file (P3 2 + T56 27 + T10 2); G1 4 file (toàn P3); D1 17 file (P3 13 + T56 4). P3 KHÔNG gán số F — parent/T10 phán.
- **T4: 0 file trong S1/G1/D1 theo quét mtime + birth** (T4 kiểm độc lập bằng `find` trên kit round265-t4: 0 file mtime/birth trong cả 3 cửa — xem §11). Resume poller i2 (09:54:33Z) xảy ra SAU GO (09:23:53Z) nên không sinh file nào trong cửa DECODE — khác 264 (resume 06:23:55Z rơi trong D1c, T4 3 file).
- **Caveat — log ghi liên tục THOÁT quét mtime (cùng cơ chế 264):** `poll-t4.log` của T4 ghi liên tục qua D1 (poll #3 08:46:38Z … #52 09:23:39Z — ~50 dòng poll rơi trong D1) nhưng flush ra file lúc 09:24:24Z sau GO nên quét mtime không bắt được. Theo luật mtime-tại-lúc-quét thì T4 = 0 file; nếu tính theo "daemon sống + ghi trong cửa" thì T4 thêm poll-t4.log (+1 F nữa → 137, cùng với T9 nếu tính). **T4 trình bày đủ dữ kiện để parent quyết; T4 không tự gán số F** (tiền lệ (n)-264).
- **repo-1: 0 file đổi trong S1/G1/D1 THEO QUÉT** (P3-265 §13.2).

## §8. Đối chiếu chéo (các luồng đã nộp — T4 chỉ trích, không phán thay)

Đã nộp đủ LIMITS + .done lúc T4 đóng (10:20Z): **P1, P2, P3, T01, T1, T2, T5, T7, T8, T9** (+ T4 là luồng cuối). **P4, T56 CHƯA nộp** lúc T4 đóng (chỉ có kit round265-p4 / round265-t56, chưa có docs) — T10-265 đối chiếu sau.

- **P1-265** (39.636 B): **ARM H BỊ BÁC BỎ** (pooled stab10 H 19,9425 vs B 17,4114, tệ hơn +2,53; H tệ hơn cả G 17,9915). **H1 VẪN MỞ** (không arm nào ≤ 15; B tốt nhất). Giả thuyết lag nhân quả BỊ BÁC BỎ theo hướng đo (halving W 10 → 5 làm MAE tệ hơn). **FPS KHÔNG ĐẠT** (cả 2 rep H SẬP; gộp 261–265 vẫn 1 clean run).
- **P2-265** (23.745 B): **Tone ĐẠT** (max 0,047644 dB, 0/56 VƯỢT; chuỗi 19 → 20 đề xuất). **W1' 4/4 ĐẠT** (max 0,0295 dB; chuỗi 3 → 4 đề xuất; run4 R −0,0293 GIỐNG HỆT 264, cách ngưỡng chuỗi 0,0022 dB). **Đồng hồ KHÔNG ĐẠT** (4/44 case ≥0,90×; 1 pass yên q2; chuỗi GIỮ 0). **Postfix SẠCH ×4 run** (flat==nested byte-identical; chuỗi 1 → 2 đề xuất). Volkey v2 8/8. Reboot #58 giết GIỮA volkey run 4 (run4–8 + kfvol chạy lại trên #239).
- **P3-265** (53.767 B): DECODE như §7.1; (A) ĐẠT; đề xuất DECODE 134 → 136 (2 F); sampler v2 KHÔNG CHẠY.
- **T2-265** (18.663 B, nộp ~09:26Z, trước #58): **(m) #237 = 1 FINAL đề xuất** (n (m) 123/147 → 124/148); **ENOSPC #237 = UNDETERMINED FINAL đề xuất**; OUTAGE không mới (tổng GIỮ 23).
- **T5-265** (74.936 B): **Replay #235 = FULL FINAL đề xuất** (chuỗi 7 → 8); **Replay #236 = FULL FINAL đề xuất** (chuỗi 8 → 9); **Replay #237 = KHÔNG FULL đề xuất**; **Pin #236 = KHÔNG GHIM FINAL đề xuất** (12 mẫu, 0 CEIL); Pin #235 = KĐDK; Pin #237 = HỒ SƠ ĐẦY ĐỦ, KHÔNG PHÁN (T5-266); **E-247 GIỮ 11**; RAM-min 264 đầy đủ 257.700/522.580 (KHÔNG ĐỔI vs frozen); B2 #75 đầy đủ 534; live #83 đầy đủ KHÔNG ĐẠT (tổng 8.920); Birefnet 265: 0 WOULD-FIRE, FIRE GIỮ 2; **T5 VIẾT 0 FILE TRONG CỬA DECODE-265**. Đính chính (q)-264: câu "dpkg đã 1.569 từ #235, log sống qua #55" là SAI — replay #236 chạy mới hoàn toàn trên #236 (md5 `3e244c05` ≠ `f1997cad`).
- **T7-265** (36.466 B): **CA #97 = run 7c03d959 CHƯA PHÁN** (đang chạy); CA #96 parent đã phán KHÔNG TÍNH ở (h)-264 (T7 kiểm lại KHỚP, không phán lại); worker đổi muộn 8 liên tiếp (#89–#96).
- **T8-265** (29.289 B, BẢN RETRY — lượt đầu kết thúc không nộp cờ): **84l10-clean 1 → 2 đề xuất** (wk 84l10 E4 PASS trên #238, owner T8); **86n2-clean 9 → 10 đề xuất** (cr 86n2 PASS trên #238, owner T8 — chạy lại sau khi bị #57 giết ở 264); **O8 KHÔNG FULL PASS (2/3 run pass)** — chuỗi GIỮ 13 đề xuất (O8 ĐẦU TIÊN trên bundle BxpVwgFl).
- **T9-265** (LIMITS đã nộp; T4 chưa đọc hết chi tiết — trích §0/§7/§8/§9): Reboot #58 xác minh khớp (btime 1796809845, #238 sống 7.251 s; lệch đồng hồ ~40 s); daemon lan 2 trên #239 (sampler 5389, b2watch 5390, autotrigger 5391 dry-run, marker-watch 5392, driver-239 6833); **TỰ BÁO VI PHẠM CỔNG: 1 lần ghi LIMITS rơi trong S1-265** (đề xuất F-265-T9-1 — P3/T10/parent quyết); marker-watch CLEAR liên tục 09:24:07Z–09:56:05Z (trước khi W1-265 mở).
- **T01-265** (12.493 B): Boot #238 survey **12/12 ĐẦY ĐỦ** (đủ điều kiện cộng marker — parent quyết); #237 survey 8/12; #55/#56/#57 đề xuất THẬT cả 3; **GAP §192 KHÔNG APPEND** (§14.2-264 bản parent thật chưa có trên đĩa lúc 08:42Z — parent đóng 264 lúc 08:43:09Z, ngay sau đó); không có kit mạo danh parent đợt 265 (kiểm 08:42Z).
- **T1-265** (21.544 B): Backfill claimed lần đọc #14: **revert VẪN ĐỨNG** (3 run NULL); **phantom 14 → 13**; sub-60 34 run / cf 427; phát hiện worker_history run 4cc87e3e NON-NULL (worker đã đổi — đính chính T7-264 §3 ghi NULL là sai).
- **P4/T56:** chưa nộp lúc T4 đóng — không trích số.

## §9. POSTBOOT / (m) / ENOSPC / Replay — tổng hợp (owner: T2/T5/T56/T7; T4 chỉ trích)

- **POSTBOOT:** #238 PASS (cờ `POSTBOOT_PASS-ac4c77c3` 1.437 B / `3f423ab6`, 09:33Z — T56-265 viết; T56-265 CHƯA NỘP LIMITS lúc T4 đóng nên chưa có phán FINAL). #239 PASS (cờ `POSTBOOT_PASS-41c46b4e` 1.298 B / `7988b1df` — dùng làm gate0 cho attempt1; T56-265 xác nhận FINAL khi #239 chết). #235/#236 PASS FINAL (parent (g)-264). #237 PASS (1.832 B / `8c8c2827`), FINAL-eligible — T56-265 xác nhận (chưa nộp).
- **(m):** #237 = 1 FINAL đề xuất (T2-265; triple 14426/27/28 @05:50:47Z, legs 63,786/64,025/64,109 ms; #237 chết 07:49:54Z (#57) → FINAL-eligible). n (m) 123/147 → 124/148 nếu parent chấp nhận (T2-265).
- **ENOSPC:** #237 = UNDETERMINED FINAL đề xuất (T2-265; relaunch 0 @05:52:16Z, mid 15 @06:59:21Z deferred 37×, close ~08:30Z đang chạy — #237 chết #57 trước close). #233/#234/#235/#236 = UNDETERMINED FINAL (parent (e)-264; chuỗi 135 → 139).
- **Replay:** #235 = FULL FINAL đề xuất (chuỗi 7 → 8); #236 = FULL FINAL đề xuất (chuỗi 8 → 9); #237 = KHÔNG FULL đề xuất (T5-265); #234 = KHÔNG FULL (parent (f)-264); #233 = KHÔNG CÓ SỐ LIỆU.
- **Pin:** #236 = KHÔNG GHIM FINAL đề xuất (12 mẫu, 0 CEIL); #235 = KĐDK (parent (f)-264); #237 = HỒ SƠ ĐẦY ĐỦ, KHÔNG PHÁN (T5-266).

## §10. F mới + F cũ liên quan

- **F-265-T9-2 (W1, ĐỀ XUẤT — parent phán):** T9 b2-spikes.log append 5 spike trong W1-1 [10:05:10Z, 10:08:42Z] (xem §6). T9-265 §9 đã giữ F-265-T9-1 cho lần ghi LIMITS trong S1-265 — F này là F thứ hai của T9 trong đợt nếu cả hai đều tính.
- **F-264-T4-1 (mất log poll #11–#35): đề xuất ĐÓNG** — không tái phát ở 265 (poll #1–#103 liên tục; checkpoint + trap + sync có hiệu lực — xem §2.3). Parent phán.
- **F-264-T4-2 (dòng thoát "0 attempt"): GIỮ MỞ** — đã sửa trong code nhưng chưa kiểm chứng bằng thực thi (xem §2.4).
- **F-146-T4-1 (đứng):** tickCost median > 60 → attempt KHÔNG HỢP LỆ, fail-closed — không kích hoạt ở 265 (attempt1 median 48,0 ≤ 60).
- **F-261-P4-1 / F-262-T4-1 (tiền lệ đứng):** quét W1 theo mtime như DECODE (file sinh trước cửa nhưng ghi trong cửa vẫn tính) — áp dụng: quét W1-1 lần này theo mtime + birth đối chiếu; kiểm bổ sung flush-trễ [10:08:42Z, 10:10:42Z] — không vi phạm flush-trễ.
- **F-264-T56-1 / F-264-T56-2 (T56):** watcher gen 9 chết; #237 dính trễ — T56 sở hữu (T56-265 chưa nộp).
- **F-263-T9-1 (tiền lệ):** DECODE 130 (1 F đợt 263) — đợt 265 đề xuất +2 F (xem §7.2).

## §11. Gate log (tóm tắt)

- `gate265.sh` CLEAR 6/6 lúc 08:45:02Z (trước khi start poller), 09:54:14Z (trước resume i2), và 10:12:12Z (trước quét W1).
- Kit T4-265: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round265-t4/` — copy từ round264-t4, sed 264→265 chỉ trên `*.sh`/`*.py` (KHÔNG sed `*.json` — bài học 263); xóa output riêng đợt 264 trước khi sed (attempt-done, poll log, blockers-*, postboot-*, analyze-*) để `count_done` không đếm nhầm. `distinct-seq-ledger.json` = bản 263-proposed (218/221 distinct; occ 345/364; valid_rounds_p3 78).
- Poller script: `poll-wait-t4-265.sh` (poll 45 s; gate0 = cờ T5 chính / check-only T4 dự phòng; gate A: load1<2, load5<2, RAM≥1024, lock, blockers=0, tree YES; DECODEF + log đệm F-227-T4-2; PHASE_SPLIT_END 08:45:51Z; DEADLINE 11:00:00Z). Monitor `monitor-265.sh` (plain nohup).
- Sửa cho 265 (so với 264): (a) DEADLINE_S 08:00Z → 11:00:00Z; PHASE_SPLIT_END 05:45:51Z → 08:45:51Z; (b) T5 fallback round263-t56 → round264-t56 (đợt trước); (c) **F-264-T4-2: kiểm count_done TRƯỚC wait_gate đầu tiên**; (d) **F-264-T4-1: trap TERM/INT → final_flush + checkpoint phase-gate-265.log + sync sau mỗi poll**; (e) `build-median-chain-265.py` range(128, 265) → range(128, 266) (grep mọi `range(` + số đợt sau copy kit — bài học 264); (f) tree-md5.txt d6b84449 → 393fb48a (preview.tsx mtime 08:42:00Z, ổn định 60 s+ trước khi start poller).
- WINS quét W1 đã sửa 07:34:51Z → **10:05:10Z** (mốc mở = lúc tạo marker W1-ACTIVE, chain-t4.log:32 — quy ước 261/parent (o)-264).
- `scan-windows-265-w1.py` WINS = {'W1-1-attempt1': ('2026-12-09T10:05:10Z', '2026-12-09T10:08:42Z')}.

## §12. Neo cho T4-266

- Yên #130: **1 lượt hợp lệ** (attempt1-41c46b4e, boot #239, median 48,0); chuỗi lượt hợp lệ **1** (HỒI PHỤC từ 0); chuỗi 0-valid **0**; **P3' 82**; sổ **220/223 distinct, occ 349/368, valid_rounds_p3 79** (sổ mới đề xuất ở `distinct-seq-ledger-265-proposed.json`); median chain **n_valid 66, mean 48,3258, gap 5** (claimed 82).
- Labellag **(b) GIỮ 10**; **lag5 (b) GIỮ 0**; (c2) seq mới DAT: 152, 395 (371, 441 đã thấy).
- W1: **1 cửa W1-1, CÓ 1 sự kiện (T9 b2-spikes.log)** — đề xuất F-265-T9-2, parent phán; chuỗi 0-vi-phạm **GIỮ 0**.
- DECODE neo (chờ parent phán §14.2-265): **134 → 136 đề xuất** (2 F: T56 S1; T10 S1); (A) chuỗi đề xuất **1 → 2**; sampler v2 KHÔNG CHẠY (chuỗi BẬT đề xuất 1 → 0).
- Boot hiện tại lúc đóng: **#239** (btime 1796809845 = 09:50:45Z, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c`); reboot #58 chờ parent phán THẬT/KHÔNG.
- F mở của T4: **F-264-T4-2** (GIỮ MỞ — đã sửa, chưa kiểm chứng thực thi). F-264-T4-1 đề xuất ĐÓNG.
- **(q) parent-264 = 63** (neo vào); (q) parent-265 chờ parent.

## §13. Vận hành / bài học

1. **Reboot #58 giết poller giữa đợt nhưng KHÔNG giết attempt** (0 attempt đã chạy) — resume i2 sau 3m48s là đủ để giữ phép đo; gate mở lại sau resume 10m36s (poll #103). Bài học đứng: **resume poller sau reboot là bắt buộc để giữ phép đo, nhưng mọi file tạo lúc resume đều bị quét DECODE bắt** — ở 265 resume xảy ra SAU GO (09:54:33Z > 09:23:53Z) nên T4 = 0 file trong DECODE (khác 264); T4-266 ghi sẵn vào LIMITS rằng resume là hành động có chủ đích, không phải ghi vô ý.
2. **Sửa F-264-T4-1 CÓ HIỆU LỰC:** poll #1–#103 liên tục không thiếu (kể cả ~50 dòng đệm trong DECODE flush đầy đủ lúc GO). Bài học đứng: **flush LOG_BUF + checkpoint riêng + sync mỗi poll** — khi log mất theo khung giờ trùng disk quota/reboot, ghi rõ khung giờ + bằng chứng thay vì kết luận cơ chế flush hỏng; và **đừng kill poller khi LOG_BUF còn dòng đệm** (trap TERM/INT → final_flush).
3. **Lệch đồng hồ giữa 2 boot (~40–45 s):** mốc giờ sát reboot phải ghi rõ theo đồng hồ nào — poll #88 ghi 09:51:17Z (đồng hồ #238) trong khi btime #239 là 09:50:45Z; T9-265 đo độc lập ~40 s. Bài học đứng: **khi đối chiếu timeline qua reboot, ghi cả btime/boot_id + nguồn đo, đừng chỉ tin timestamp tuyệt đối của file/log.**
4. **T9 b2watch KHÔNG tôn trọng W1-ACTIVE:** marker-watch của T9 thấy marker (PRESENT 10:05:25Z–10:08:26Z) và sampler dường như tạm dừng (ram-sampler.log không có mtime trong cửa), nhưng b2watch vẫn append spike mỗi 5 s trong cửa. Bài học đứng: **marker-watch chỉ có tác dụng nếu MỌI daemon đều kiểm marker trước khi ghi** — T9-266 cần gate b2watch bằng W1-ACTIVE (như sampler), hoặc parent phán rõ daemon-spike có tính là vi phạm W1 không.
5. **Không kéo hạn cắt lần nào** (attempt hợp lệ trước FREEZE; hạn cắt 11:00Z giữ nguyên). Bài học 264 đứng: nếu attempt1 invalid VÀ reboot muộn xảy ra sau FREEZE, cân nhắc đóng sớm hơn thay vì kéo hạn cắt lần 3 — đợt này không cần áp dụng.
6. **Monitor double-spawn KHÔNG tái phát** (mỗi lần start chỉ 1 monitor — kiểm `pgrep -af monitor-265` ngay sau mỗi lần restart, xem §2.1).
7. **Kiểm sampler v2 trên P3 trước khi ghi §0** (bài học (p)(14)-264): đợt này T4 kiểm P3-265 §10.4 (early-rate 0/14, không có cờ SAMPLER265-ON) rồi mới ghi "KHÔNG CHẠY" — không lặp sai lầm của T4-264.
8. **MEMORY.md/AGENTS.md bị sửa ngoài trong lúc T4 làm việc** (watcher báo ~08:46Z + ~08:49Z): MEMORY.md khôi phục các mục đợt 256–262 dạng ngắn + thêm mục "Làm lại giao diện VCut" (09/12); AGENTS.md thêm mục §14.2-264 của parent (ĐỢT SẠCH #45, (q) parent-264 = 63). T4 KHÔNG sửa MEMORY.md/AGENTS.md (luật cứng); ghi nhận làm bằng chứng — các thay đổi này khớp nội dung parent đã đóng 264, không phải mạo danh.

## §14. Phạm vi đo (sửa sai (p)(7)-263)

- **Attempt1-41c46b4e đo trên boot #239:** boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c`, uptime -s **09:50:45Z** (đo lúc sampler-start 10:05:12Z và attempt-done 10:08:42Z; class B B3 xác nhận boot đầu = boot cuối, không reboot trong lúc đo). W1-1 [10:05:10Z, 10:08:42Z] nằm hoàn toàn trên #239, đóng trước FREEZE 10:35:51Z 27m09s.
- **Phạm vi poller của T4-265:** poll #1–#103, 08:45:07Z–10:05:09Z, 2 instance (i1–i2); khoảng mù 09:50:45Z–09:54:33Z (#58) — không có poll nào trong khoảng này. Poller i2 (#89–#103) đo trên boot #239 (uptime -s 09:50:45Z; boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c` kiểm lúc 09:54:33Z, 10:02:30Z, 10:20:01Z).
- **Lúc đóng LIMITS này (10:26–10:27Z):** boot #239 còn sống, uptime -s **09:50:45Z**, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c`. Không có reboot #59 tới thời điểm này.
- **Không reboot nào khác trong đợt ngoài #58** (theo poller + parent kiểm trực tiếp + T01/T9/P2 xác minh độc lập). **Không có attempt nào trên #238.**
- Không còn mục nào chưa quyết.
