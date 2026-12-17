# T4-264 — Yên #129 + W1 — LIMITS

- Đợt 264 (đợt thứ 72 thực chạy theo hướng mới; 238 + 239 MẤT LƯỢT). Mở đợt 05:35:51Z 09/12/2026 (12:35:51 +07). Hạn cứng 08:35:51Z; hạn nộp sớm ~07:35:51Z (TRỄ — reboot #56 + #57 + replay stall, xem §2/§13).
- T4-264 nộp: LIMITS này + `.done` + paths file `phase9-round264-t4.txt` (2 entry).
- **KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả/mock, KHÔNG ghi repo-1 trong cửa DECODE, KHÔNG copy `chrome-userdata`. KHÔNG viết §14.2, KHÔNG mạo danh parent. Không sửa MEMORY.md / HEARTBEAT.md.**

## §0. Verdict (parent phán FINAL ở §14.2-264)

- **Yên #129: 0 lượt hợp lệ.** Attempt1-992b3191 (boot #237): sampler-start 07:34:53Z, attempt-done 07:38:44Z, exit 0, 20/20, class B **ĐẠT 5/5**, tickCost median **73,0 ms > 60 → KHÔNG HỢP LỆ** (fail-closed, F-146-T4-1). Đã dùng ngân sách 1/3. Gate KHÔNG mở lại trước hạn cắt 08:00:00Z (poll cuối #157 07:59:58Z: RAM 653 MB < 1024, load5 2,50, gate0 chưa đạt — chưa có cờ T5 cho boot #238). **Chuỗi lượt hợp lệ 4 → 0 (GÃY); chuỗi 0-valid 0 → 1. P3' GIỮ 81.**
- **Sổ GIỮ: 218/221 distinct, occ 345/364, valid_rounds_p3 78** (attempt1 invalid → không cộng; attempt1 cũng có 0 seq DAT mới). Median chain **GIỮ n 76, mean 48,2763, min 39,0, max 60,0, over60 0, gap 5** (chạy lại `build-median-chain-264.py` 08:0xZ: attempt1-992b3191 median 73,0 valid=False "median 73.0>60"; 237 attempt quét, 65 hợp lệ; problems 34 — như 263).
- **Labellag (b) GIỮ 10** (attempt1 sạch: (b) n=138 median 0f, max 3f, ≥5f 0; không thêm (b) mới — quy ước 260/261/262). **Lag5 (b) GIỮ 0** (0 occurrence). (c) n=0; (c2) n=0.
- **W1-1 [07:34:51Z, 07:38:44Z]: SẠCH, 0 sự kiện** (mtime repo-1=0; hidden_files trừ round264-t4=0; birth-time=10 — toàn file kit của chính T4). Không có W1-2 (gate không mở lại). **Chuỗi 0-vi-phạm GIỮ 0.**
- **DECODE (P3-264, parent phán): 130 → 134 ĐỀ XUẤT (4 F: T56 qua S1; T5 + T4 + P4 qua D1c)** — xem §7.2. **(A) ĐẠT — 0 mẫu** (đợt sạch đầu tiên sau khi đứt ở 262/263; chuỗi đề xuất 0 → 1). Sampler v2 KHÔNG CHẠY (đợt 264).
- **F mới: F-264-T4-1 (MỞ)** — mất log poll #11–#35 (disk quota, xem §2.3). **F-264-T4-2 (MỞ, nhỏ)** — dòng thoát poller ghi sai "0 attempt" (xem §2.4).
- **Reboot #55/#56/#57:** #55 TRƯỚC đợt mở (#235 chết); #56 GIỮA đợt, TRONG cửa DECODE (#236 chết 05:49:44Z, /tmp WIPE lần 4); #57 GIỮA đợt, SAU FREEZE (#237 chết 07:49:54Z, /tmp WIPE lần 5). Parent kiểm trực tiếp /proc/stat + boot_id + uptime -s cho cả 3 (xem §1). Parent phán THẬT/KHÔNG ở §14.2-264.
- **PUSH #11 (bối cảnh ngoài đợt, ghi theo MEMORY.md cập nhật trong đợt):** user ra lệnh 14:53 +07 09/12 (07:53Z — trong lúc poller i5 đang chờ gate): 18/18 chunk, 2.931 file, 48,31 MB, HEAD 432735dd → 6fb0b878, verify public API 33/33. 3 file chờ push #12: GAP + stabilizePreview.ts + preview.tsx (bản đợt 264 đã ghi đè; parent quyết không đẩy bản cũ). Push KHÔNG ảnh hưởng phép đo của T4 (tree md5 d6b84449 giữ nguyên qua poll #157 07:59:58Z).

## §1. Boot — thời gian đo + boot_id + uptime -s (sửa sai (p)(7)-263)

Mọi mốc dưới đây là thời điểm ĐO THỰC, không suy từ mtime file. Boot_id đọc từ `/proc/sys/kernel/random/boot_id`; uptime -s từ `uptime -s` tại thời điểm ghi.

| Boot | btime (epoch) | btime (UTC) | boot_id (8 đầu) | Sống | Chết | Ghi chú |
|---|---|---|---|---|---|---|
| #235 | 1796788427 | 03:53:47Z | `a7258278-…` | 5.405 s | ~05:23:52Z | **Reboot #55, TRƯỚC khi đợt mở** (T1/T01/T7 xác minh độc lập + parent kiểm trực tiếp /proc/stat) |
| #236 | 1796793832 | 05:23:52Z | `93a78179-…` | 1.552 s | ~05:49:44Z | **Reboot #56, GIỮA đợt, TRONG cửa DECODE-264**; /tmp WIPE lần 4 |
| #237 | 1796795384 | 05:49:44Z | `992b3191-…` | 7.210 s | ~07:49:54Z | **Reboot #57, GIỮA đợt, SAU FREEZE 07:35:51Z** (sau P2-264b nộp 07:49:19Z); /tmp WIPE lần 5 |
| #238 | 1796802594 | 07:49:54Z | `ac4c77c3-…` | — | còn sống lúc đóng | Boot hiện tại lúc đóng (uptime -s 07:49:54Z @08:06:13Z) |

- **Attempt1 đo trên #237** (uptime -s 05:49:44Z cả lúc sampler-start 07:34:53Z và attempt-done 07:38:44Z; class B B3 xác nhận boot đầu = boot cuối). **Không có attempt nào trên #238** (gate không mở sau #57).
- **W1-1 [07:34:51Z, 07:38:44Z] đóng TRƯỚC #57** (07:49:54Z) — toàn bộ cửa W1-1 nằm trên #237.
- **Poller i5 (#146–#157) đo trên #238** (uptime -s 07:49:54Z; boot_id `ac4c77c3-…` kiểm lúc 07:51:05Z, 07:59:33Z, 08:06:13Z — khớp parent kiểm trực tiếp lúc 07:52:27Z).
- **Phạm vi poller của T4-264:** poll #1–#157 (05:40:24Z–07:59:58Z), 5 instance (i1–i5), 3 lần resume sau reboot/kill có chủ đích. Poller KHÔNG quan sát được 05:49:44Z–05:55:18Z (chết theo #56) và 07:49:54Z–07:51:40Z (chết theo #57) — hai khoảng mù này KHÔNG có poll nào (xem §2.2). Poller cũng KHÔNG quan sát cửa D1a/D1b mở (chết 05:55–06:23Z — P3-264 §13.2 ghi nhận; W1 (nếu có) trong D1a/D1b chỉ T4 phán sau đối chiếu log của mình — kết luận: không có W1 nào trong D1a/D1b vì không có attempt nào chạy trong hai cửa đó; attempt duy nhất của đợt là attempt1 lúc 07:34:53Z).
- **Đính chính (p)(7)-263:** lần này KHÔNG viết "uptime -s vẫn … lúc đóng" nếu không đo lúc đó. Mốc uptime -s lúc đóng: **07:49:54Z @08:06:13Z** (boot #238). Mốc uptime -s lúc attempt1: **05:49:44Z** (boot #237).

## §2. Poller — 5 instance, 2 lần kéo hạn cắt, F-264-T4-1, F-264-T4-2

### §2.1. Lịch sử instance (từ poll-t4.log — nguồn chính)

| Instance | PID | Bắt đầu | Poll | Kết thúc |
|---|---|---|---|---|
| i1 | 32819 | 05:40:24Z | #1–#10 (05:40:24–05:47:12Z) | Chết theo reboot #56 (~05:49:44Z) |
| i2 | 5634 | 05:55:18Z (resume POLL_RESUME=10) | #11–#36 (#36 06:14:10Z) | Kill ~06:23:5xZ (kéo hạn cắt lần 1) |
| i3 | 19063 | 06:23:55Z (resume POLL_RESUME=36) | #37–#132 | Kill 07:40:39Z (kéo hạn cắt lần 2) |
| i4 | 79458 | 07:40:44Z (resume POLL_RESUME=132) | #133–#145 (#145 07:49:57Z) | Chết theo reboot #57 (~07:49:54Z) |
| i5 | 2884 | 07:51:40Z (resume POLL_RESUME=145, tay) | #146–#157 (#157 07:59:58Z) | Thoát hạn cắt 08:00:00Z (exit 5) |

- **Hạn cắt poller kéo dài 2 lần:** 07:30:00Z → **07:45:00Z** (~06:23Z, vì reboot #56 + replay stall) → **08:00:00Z** (07:40:39Z, sau attempt1 invalid, để attempt2 có cơ hội). Monitor END_S tương ứng: 07:35:00Z → 07:50:00Z → **08:05:00Z** (monitor thoát sớm 08:01:42Z khi thấy poller hết hạn — không chờ END_S).
- **Gate mở duy nhất: poll #130 07:34:50Z** (gate0 T5 `POSTBOOT_PASS-992b3191`, RAM 1.753 MB). Poll #5/#6 (i1): cờ T5 `POSTBOOT_PASS-93a78179` PASS từ 05:43:25Z; check-only exit 0 lần đầu poll #9 (05:46:27Z) — nhưng gate A chưa đạt lúc đó nên không mở attempt trên #236.
- **Poll cuối #157 07:59:58Z** (boot #238): load1 1,93, load5 2,50, blockers 0, lock stale-boot (T8 pid 75861 port 5490 — lock từ boot chết, tính OK theo luật LOCKOK), RAM 653 MB, tree YES (md5 d6b84449), gate0 chưa đạt (chưa có cờ T5 cho ac4c77c3; check-only exit 1). Lý do gate đóng lúc hết hạn: **gateA-RAM (653 MB < 1024) + load5 (2,50)**.
- **Dòng thoát poller (08:00:00Z):** `HET HAN CHO 08:00Z 09/12 — GATE DO LUC HET HAN (poll cuoi #157): gateA-RAM(653MB<1024) load5(2.50)` + `HET HAN CHO 08:00Z 09/12 — 0 attempt — dong theo brief dot 264 (han co ~07:35Z)` — dòng "0 attempt" SAI (xem F-264-T4-2 §2.4). Monitor: `MONITOR: poller da het han 08:00Z, khong khoi dong lai` + `MONITOR: het vong canh 2026-12-09T08:01:42Z` + `MONITOR: poller khong con chay` — cả poller lẫn monitor đều đã dừng lúc 08:01:56Z (pgrep trống).
- **Quirk monitor (đã biết, tái phát):** khởi động monitor bằng `(nohup bash monitor-264.sh … &)` sinh **2 process monitor** — sửa bằng cách kill process monitor KHÔNG phải parent của poller (kill 19049 lúc ~06:25Z; kill 79444 lúc 07:42Z). Lần restart i5 tay (~07:51Z) chỉ có 1 monitor (3075) — không tái phát.
- **dpkg.log:** 889 dòng lúc attempt1 (delta 0 trong cửa) → 787 dòng lúc 07:52:32Z (sau #57) → 1.489 → **1.569 lúc ~07:56Z** (replay trên #238 chạy NHANH hơn hẳn #237 — cache có thể còn). Poll #157 ghi dpkg_lines=1569.

### §2.2. Khoảng mù của poller (không có poll nào)

- **05:49:44Z–05:55:18Z** (5m34s): i1 chết theo #56; i2 resume 05:55:18Z. Trong khoảng này: cửa DECODE S1 [05:47:35Z, 05:49:32Z] đóng, G1 mở [05:49:32Z, 05:51:25Z], D1a mở [05:51:25Z, 05:52:09Z] — T4 KHÔNG quan sát trực tiếp (chỉ đối chiếu qua log P3-264, xem §7.2).
- **07:49:54Z–07:51:40Z** (1m46s): i4 chết theo #57; i5 resume tay 07:51:40Z.

### §2.3. F-264-T4-1 — MẤT LOG POLL #11–#35 (MỞ)

- **Triệu chứng:** file `poll-t4.log` chỉ còn poll #1–#10 + #36 (sau đó i3 flush đủ #37–#92…); không có BOOT-DOI của i2, không có DECODE-WINDOW-MO/DONG cửa 05:53Z, không có file `postboot-t4-264-gate0wait-i2-33.log` (trong khi pb_age=3 ở poll #36 chứng tỏ check-only đã chạy ở poll #33); `chain-t4.log` mtime 06:11:09Z nhưng nội dung không đổi (1 dòng, 327 B); `poll-t4.err.log` 0 B mtime 06:13:25Z.
- **Đã loại trừ:** cơ chế flush/log_write KHÔNG hỏng (tái lập đúng với SEP = byte 0x1F thật: buffer flush đủ; lỗi tái lập đầu do test dùng `\\x1f` 4 ký tự — test sai, không phải script sai); không có file log trùng ở nơi khác trên đĩa (find / chỉ thấy 1 poll-t4.log cho round264-t4 + file test /tmp); không có duplicate poller; disk không đầy (68G avail lúc ~06:20Z); inotify-exhausted (journal: systemd home-assistant-ensure.service "Failed to add control inotify watch … No space left on device" mỗi ~70s) không chặn ghi file.
- **Manh mối mạnh nhất: P3-264 §13 báo "LỖI MÔI TRƯỜNG — DISK QUOTA GIẾT D1b":** driver D1b long OK 05:58:13Z rồi probe a/b/c/d chết lặng; disk 103G → 93G used / 58G avail; "ghi OK lại từ 06:14:20Z". Khớp khung giờ mất log (05:55–06:14:10Z) và việc poll #36 ghi được lúc 06:14:10–18Z.
- **Kết luận:** nguyên nhân có thể là disk quota (chưa ngã ngũ hoàn toàn — các chi tiết vi mô chưa giải thích: mtime chain-t4.log 06:11:09Z, err.log 0 B 06:13:25Z). **Không ảnh hưởng verdict attempt** (đánh giá gate/attempt dùng biến trong bộ nhớ + file artifact, không qua LOG_BUF). Poll #36 trở đi flush đầy đủ (241 dòng `poll #` trong file lúc đóng).

### §2.4. F-264-T4-2 — DÒNG THOÁT POLLER GHI SAI "0 attempt" (MỞ, nhỏ)

- **Triệu chứng:** poller i5 thoát hạn cắt với dòng `HET HAN CHO 08:00Z 09/12 — 0 attempt — dong theo brief dot 264` — nhưng đợt này ĐÃ CÓ 1 attempt (attempt1-992b3191, 07:34:53–07:38:44Z, file `attempt-done-attempt1-992b3191` còn trên đĩa).
- **Cơ chế:** i5 là instance RESUME (POLL_RESUME=145). Main flow của `poll-wait-t4-264.sh` gọi `wait_gate` lần đầu mà KHÔNG kiểm `count_done` trước — chỉ sau khi wait_gate thành công mới vào vòng `while` kiểm attempt-done. Khi deadline tới trong lúc chờ gate mở lại (retry-wait), main flow rẽ vào nhánh "0 attempt" và `poller_exit 5`. Nhánh retry-wait đúng (`HET HAN CHO GATE MO LAI … het ngan sach thoi gian, khong co luot hop le - thoat poller exit 11`) chỉ chạy khi wait_gate được gọi từ trong vòng lặp — không chạy ở instance resume.
- **Hậu quả:** chỉ sai dòng log (số attempt thật lấy từ file attempt-done: **1/3 đã dùng, 0 hợp lệ**). Không ảnh hưởng verdict.
- **Sửa cho T4-265:** kiểm `count_done` (số file attempt-done-*) TRƯỚC wait_gate đầu tiên của main flow; nếu > 0 thì dùng nhánh retry-wait (exit 11) thay vì nhánh "0 attempt" (exit 5).

## §3. Attempt1-992b3191 — KHÔNG HỢP LỆ (boot #237)

### §3.1. Protocol + verdict

- Gate mở poll #130 **07:34:50Z** (gate0 T5 `POSTBOOT_PASS-992b3191`, RAM 1.753 MB). W1-ACTIVE tạo **07:34:51Z**. **sampler-start 07:34:53Z; attempt-done 07:38:44Z; exit 0; 20/20.**
- **Class B: ĐẠT 5/5** — load1_max 2,62; RAM_min 914 MB (2 mẫu < 1024 MB — chỉ ghi nhận, không vi phạm); load5 cuối 1,63; dpkg delta 0 (889→889); không reboot trong lúc đo (boot 05:49:44Z cả đầu/cuối); apt/dpkg = 0; sampler n=110.
- **tickCost total n=433 median=73,0 ms (p90 105,0; max 199; min 31) — VƯỢT 60 → KHÔNG HỢP LỆ (fail-closed, F-146-T4-1).** Hậu-flip n=330 median=71,0. tBlend gap n=346 median=115,0, max 4.016. BlendTick/pass 17,4; rAF/pass median 27.
- Per-pass median tăng dần trong lượt: pass 1: 45,0 → pass 6: 111,0 → pass 20: 60,5; load1 mean/pass tăng 0,96 → 2,19 (máy bận dần trong lúc đo). Tương quan median~load1 r=-0,50 (analyzer tự ghi: chỉ mô tả, không kết luận nhân quả).
- **(c2) seqs: [] — 0 seq** (stall: tick hậu-flip n=269; baseline P(stall≥2)=83/268=0,310; "(c2)=0 — khong co seq de kiem P3'"). P1/P3-A1/P7 không tính được. c2coverage (c2)=0.
- Poller verdict 07:39:46Z: "RETRY: ly do: tickCost median=73.0ms >60 — con 2 luot retry — POLL LAI GATE truoc attempt ke". Đã dùng ngân sách 1/3. Gate không mở lại → **0 lượt hợp lệ**.

### §3.2. Labellag + skiplatest + lag5 (attempt1)

- Engine webkit 27.2; flip afterPass=5 wallMs=33.296; tick viaRvfc=0 hậu-flip+2000ms: 269.
- **(b) n=138, median 0f, max 3f, ≥5f 0** (phân phối: {'0': 120, '<0': 12, '1-2': 4, '3-4': 2}). **(a)** giống (b) (n=138). **(c) n=0; (c2) n=0.**
- Skiplatest=1 (CHÍNH): nTick=69, 69/69 không chứa ghost==presented; gap presented-expected hậu-flip 269/269 |gap|≤3. **F6' ĐÓNG** — skipLatest pixel-verified trên WebKit (n=69 ≥ 30; (1) 100,0% ≥ 90%; (2) 100,0% ≥ 90%).
- **Lag5 (b): 0 occurrence** (lag≥+5f: 0; event (cùng M, tBlend cách <1000ms): 0).
- Lưu ý analyzer (đứng): do sọc tuần hoàn chu kỳ 4 frame, frame gần nhất luôn trong ±2 frame của label theo cấu trúc — (a) KHÔNG đo được trễ thật >2f; chỉ là cận dưới. (b) n=0 có nghĩa KHÔNG có strip nào xác định duy nhất 1 frame — strip 48px mơ hồ hoàn toàn do alias sọc; chỉ (c) mới có thông tin.

## §4. Sổ + median chain (GIỮ)

- **Ledger GIỮ: 218/221 distinct, occ 345/364, valid_rounds_p3 78** (attempt1 invalid → không cộng; attempt1 cũng có 0 seq DAT mới → không chạy `distinct-seq-264.py`, đúng protocol — chỉ chạy khi có attempt hợp lệ).
- **Median chain GIỮ: n 76, mean 48,2763, min 39,0, max 60,0, over60 0; claimed 81; gap 5.** Chạy lại `build-median-chain-264.py` 08:0xZ (đã sửa `range(128, 264)` → `range(128, 265)` — bản copy từ 263 giữ range cũ nên lần chạy đầu bỏ sót đợt 264; sửa xong chạy lại: 237 attempt quét, 65 hợp lệ; round264 entry duy nhất: attempt1-992b3191 median 73,0 valid=False "median 73.0>60"; problems 34 — như 263).
- **P3' GIỮ 81. Chuỗi lượt hợp lệ 4 → 0 (GÃY); chuỗi 0-valid 0 → 1.**

## §5. Labellag — (b) GIỮ 10, lag5 GIỮ 0

- **(b) GIỮ 10** (quy ước 260/261/262: attempt sạch nhưng không thêm (b) mới → không tăng; attempt1 sạch: median 0f, max 3f, ≥5f 0). **Lag5 (b) GIỮ 0** (0 occurrence).
- **Đối chiếu P3-264 §11 (đang chờ):** P3-264 ghi "T4-264 cần nộp output labellag để P3-264 đối chiếu (đợt này T4 chưa nộp lúc P3 viết §11 — kiểm lại khi T4 nộp; nếu T4-264 có (b) mới …)". Trả lời: **T4-264 KHÔNG có (b) mới** ((b) n=138 toàn median 0f/max 3f; (c)/(c2) n=0) — P3-264 không cần cập nhật gì từ phía T4.

## §6. W1 — 1 cửa, SẠCH

- **Cửa W1-1 [07:34:51Z, 07:38:44Z]** (quy ước 261: [giờ mở gate, giờ attempt-done] — mốc mở là lúc marker W1-ACTIVE được tạo 07:34:51Z, sau gate mở poll #130 07:34:50Z 1 s, trước mẫu sampler đầu 07:34:53Z 2 s; mốc đóng là attempt-done 07:38:44Z). Attempt1-992b3191 trên boot #237. Đã đóng TRƯỚC reboot #57 (07:49:54Z).
- **Quét (chạy 08:02:32–08:03:29Z, sau khi gate264.sh CLEAR 6/6):** `scan-windows-264-w1.py` — tổng file quét mtime=267.335 / birth=267.335 (repo-1 + hidden_files).
  - **mtime repo-1 = 0 (trừ dist = 0); hidden_files (trừ round264-t4) = 0.**
  - **birth-time = 10 — toàn file kit của chính T4** (round264-t4): `ps-before/…txt`, `dpkg-lines-before-…txt`, `apt-history-before-…txt`, `marker-…`, `vite-5187-…log`, `load-mid-…log`, `run-webkit-…log`, `preview-b-f3-flip-webkit-…json`, `stop-sampler-…`, `ps-after-…txt`.
  - **Verdict: SẠCH, 0 sự kiện. Chuỗi 0-vi-phạm GIỮ 0.**
- **Kiểm bổ sung kiểu F-262-T4-1 (flush-trễ, cửa [07:38:44Z, 07:40:44Z]):** file có mtime trong 2 phút sau attempt-done:
  - `vite.lock.queue/cooldown-t4` mtime **07:38:44.387Z** — teardown của chính T4 (lock release khi attempt kết thúc, 0,387 s SAU cửa — cùng offset như đợt 263; ngoài cửa, không phải vi phạm).
  - T4 analyzer outputs (07:38:44–07:39:46Z) + blockers-ps/list-131/132 (07:39:47Z, 07:40:33Z) + `poll-wait-t4-264.sh`/`monitor-264.sh` (07:40:39Z — sed kéo hạn cắt lần 2 của chính T4) — toàn file kit T4, sau cửa.
  - `round264-t9/ram-sampler.log` + `marker-watch.log` (07:40:31Z), `round264-t8/smoke/xcheck-263-verify.txt` (07:39:07Z), `round264-p2/kfvol264-xcheck.mjs` (07:39:27Z) — sau cửa 23 s–1m47s, không trong W1-1.
  - **Kết luận: không có vi phạm flush-trễ.**
- **Không có W1-2** (gate không mở lại sau #57; attempt2 không chạy).

## §7. DECODE — đối chiếu (T4 KHÔNG làm đối chiếu DECODE đợt này; chỉ ghi cửa thật của P3 + phần liên quan T4)

### §7.1. Cửa thật (P3-264 LIMITS, 55.651 B, đã nộp 07:20Z)

- **S1 [05:47:35Z, 05:49:32Z]** (smoke att1; +11m44s sau mở đợt, TRỄ 1m53s so mốc 10 phút); **G1 [05:49:32Z, 05:51:25Z]** 113 s; **D1a [05:51:25Z, 05:52:09Z]** (driver chết, không JSON); **D1b [05:53:01Z, 06:10:46Z]** (long OK 05:58:13Z rồi chết lặng do DISK QUOTA; orphan run-once-d sống sót, trip GOOD2); **D1c [06:14:38Z, 06:58:58Z]** (rerun sạch — long + a/b/c/d 5/5 OK att1; **GO 06:58:58Z**).
- **(A) ĐẠT — 0 mẫu** (đợt sạch đầu tiên sau khi đứt ở 262/263; chuỗi đề xuất 0 → 1). Long OK D1c 06:20:02Z; normal-a OK 06:33:19Z; normal-b OK 06:42:37Z; normal-c OK 06:50:21Z.
- Quét P3 chạy 07:12:15Z, ~13 phút sau GO — muộn hơn 263 (~9 phút) nên rủi ro bỏ sót CAO HƠN 263 một chút (P3-264 §13.2).

### §7.2. Phần liên quan T4 trong DECODE-264 (P3-264 §13.2 — T4 xác nhận từ phía mình)

- **Đề xuất DECODE 264 (parent phán): 130 → 134 (4 F: T56 qua S1; T5 + T4 + P4 qua D1c; T56 ở D1a cùng nhóm, không thêm F; G1 0 F theo tiền lệ).** P3 KHÔNG gán số F — parent/T10 phán.
- **D1c [06:14:38Z, 06:58:58Z]: 25 file — P3 17 + T5 4 + T4 3 + P4 1 (MTIME/BIRTH).**
- **T4 3 file trong D1c** (P3 kiểm lại bằng `stat` độc lập; T4 xác nhận):
  - `round264-t4/monitor-264.sh` + `poll-wait-t4-264.sh` (birth+mtime **06:23:49Z** — T4 tạo lại script khi khởi động lại poller sau reboot #56; poller i2 chết theo #56 lúc ~05:49:44Z, T4 phát hiện và resume lúc 06:23:55Z — việc tạo lại script là bắt buộc để phép đo yên tiếp tục).
  - `round264-t4/monitor-264.log` (birth 05:40:26Z, mtime **06:23:55Z** — ghi lúc poller resume).
  - T4 ghi nhận: 3 file này rơi trong D1c vì #56 buộc resume poller giữa cửa (D1c dài 44 phút). Parent phán có tính là F hay không.
- **Caveat lớn — log ghi liên tục THOÁT quét mtime (P3-264 §13.2; T4 xác nhận từ phía mình):** `poll-t4.log` của T4 ghi liên tục qua D1c (poll #37 06:23:55Z … #83 06:58:42Z — ~47 dòng poll rơi trong D1c) nhưng mtime cuối sau GO nên quét mtime không bắt được — **cùng cơ chế thoát như T9 daemon mà P3 ghi nhận** (T9 `b2-spikes.log`/`ram-sampler.log` mtime 07:04:04Z, sau GO). Theo luật mtime-tại-lúc-quét thì T4 = 3 file (chỉ tính 3 file trên); nếu tính theo "daemon sống + ghi trong cửa" thì T4 thêm poll-t4.log (+1 F nữa → 135, cùng với T9 nếu tính). **T4 trình bày đủ dữ kiện để parent quyết; T4 không tự gán số F.**
- **repo-1: 0 file đổi trong S1/G1/D1a/D1b/D1c THEO QUÉT** (P3-264 §13.2).

## §8. Đối chiếu chéo (các luồng đã nộp — T4 chỉ trích, không phán thay)

Đã nộp đủ LIMITS + .done lúc T4 đóng (08:0xZ): **P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9** (+ T4 là luồng cuối). T8 .done lúc 07:55Z (LIMITS 37.188 B).

- **P1-264:** ARM G (STABILIZE_GAUSSIAN_SMOOTHING) — preview.tsx sửa 05:39:59Z (dòng 5729), stabilizePreview.ts đổi 05:39:47Z; tree md5 d6b84449 từ 05:44:45Z, ổn định tới 05:51Z. Kết quả (theo status P4 07:34Z): **G BỊ BÁC BỎ** (means 13 runs KHỚP 4 chữ số: A 20,8142 / B 17,4114 / C 20,7572 / D 20,5541 / E 20,2561 / F 19,0596 / G 17,9915; G-B +0,58). FPS pooled 0,85× (1 clean run).
- **P2-264** (50.229 B): **Tone 0/56 ĐẠT lần thứ 19** (max 0,048732 dB, biên 0,0063 dB). **Đồng hồ TỆ ĐI MẠNH (23/44 → 10/44), KHÔNG ĐẠT (ii)** — 0 pass yên, không có ngã rẽ như 263. VID 0/28 ĐẠT max 0,054600; VID cửa sổ đầu 4/4 SẠCH nhưng 0/4 yên → chuỗi GIỮ 0. AUDIOMIX 6/6 identical 263. POSTFIX flat==nested byte-identical (di biến 263 KHÔNG tái hiện).
- **P3-264** (55.651 B): DECODE như §7.1; (A) ĐẠT; đề xuất DECODE 130 → 134 (4 F).
- **P4-264** (55.257 B): **N2a #66 HOLD UNMET** (chuỗi 65 → 66 đề xuất; 3 run, chỉ FAIL N2a-440). P4 tự báo: `wait-p3-264.log` mtime 06:46:12Z trong D1c (1 F) + `wait-p123-t9-264.log` ghi 4 lần trong D1c nhưng mtime hiện 07:22:02Z sau GO (thoát scan mtime — parent phán).
- **T2-264** (34.193 B): (m) #235 = 1 FINAL đề xuất; (m) #236 = 0 FINAL đề xuất; (m) #237 RAW = 1 (legs 63,786/64,025/64,109); ENOSPC #233/#234/#235/#236 = UNDETERMINED FINAL đề xuất (chuỗi 135 → 139); Replay #232 = FULL FINAL đề xuất (chuỗi 6 → 7); OUTAGE không mới (tổng 23).
- **T5-264** (91.917 B): Replay #232 = FULL — ĐỀ XUẤT FINAL (chuỗi 6 → 7); Replay #234 = KHÔNG FULL — ĐỀ XUẤT; Replay #233 = KHÔNG CÓ SỐ LIỆU; (m) #235 = 1 RAW; (m) #236 = 0 (T2 FINAL đề xuất); (m) #237 RAW = 1 (triple 14426/27/28 @05:50:47Z — T5 đính chính lỗi gán của mình, T2-264 §1 đúng); Pin #234 = KHÔNG GHIM — ĐỀ XUẤT FINAL; Pin #235 = KĐDK; Pin #233 = KHÔNG CÓ SỐ LIỆU; **Pin #236: 12 mẫu/sampler, 0 mẫu CEIL** (đính chính handoff T2: "88 mẫu, 12 CEIL, run dài nhất 9" là số của #235, KHÔNG phải #236); E-247 GIỮ 11; RAM-min 263 (đầy đủ) = 231.660 main / 258.224 live (KHÔNG kỷ lục); B2 #74 = 417 spike; Live #82 KHÔNG ĐẠT (tổng live 8.799); RAM-min 264 frozen = 257.700 / 522.580; B2 #75 frozen = 519 spike; Live #83 frozen KHÔNG ĐẠT (tổng 8.915). **T5 viết 4 file trong D1c — P3-264 §13.2 đề xuất F** (snapshot lan 2 lúc 06:17:31Z trong D1c).
- **T56-264** (24.778 B): POSTBOOT #235/#236 PASS FINAL, #237 PASS (repair tay 14m48s; flag 1.832 B / 8c8c2827); Replay #236 xong 2m12s; #237 dính trễ F-264-T56-2; watcher gen 9 chết F-264-T56-1; gen 10 đang chạy; harness 5/5 KHÔNG FAIL (ALL DONE 07:30:19Z); 86n2-clean 9 → 10; 84l10-clean GIỮ 0; **STALE GIỮ 25; Marker 154 → 155**. Đính chính (p)(10)-263: POSTBOOT #235 flag đúng **1.328 B / `46300636`** (không phải 1.329 B).
- **T7-264** (25.938 B): CA #95 KHÔNG TÍNH (parent đã quyết, kiểm lại khớp); CA #96 = run 4cc87e3e CHƯA PHÁN (run mở đợt 264, dispatch sau #55, không bị requeue bởi #55); (m) #235 = 1 RAW.
- **T8-264** (37.188 B, .done 07:55Z): harness trên #237 **4/5 KHÔNG FAIL** (wk 84l10 E4 PASS, wk 85m4 KHÔNG FAIL, cr 84l10 E4 PASS, cr 85m4 KHÔNG FAIL); pha thứ 5 (cr 86n2) **BỊ GIẾT GIỮA CHỪNG bởi reboot #57 (07:49:54Z)**. T8 đang giữ vite.lock pid 75861 khi #57 xảy ra (lock stale-boot lúc poll #157).
- **T9-264:** log lan 2 đã copy vào kit round264-t9 (84 mẫu/sampler lúc T5 kiểm 07:24Z = 12 trên #236 + 72 trên #237) — rủi ro wipe /tmp đã giảm (sau khi T5 cảnh báo lan 2 ghi /tmp).
- **T01/T1:** đã nộp (T4 chưa đọc chi tiết — không trích số).

## §9. POSTBOOT / (m) / ENOSPC / Replay — tổng hợp (owner: T2/T5/T56/T7; T4 chỉ trích)

- **POSTBOOT:** #235/#236 PASS FINAL, #237 PASS (T56-264; flag #237 1.832 B / 8c8c2827). Đính chính: POSTBOOT #235 flag đúng 1.328 B / 46300636.
- **(m):** #235 = 1 (T2 FINAL đề xuất; T5 RAW; T7 RAW — triple eids 14402/14403/14404 @03:54:43Z, legs 56,240/56,360/56,431 ms); #236 = 0 (T2 FINAL đề xuất); #237 RAW = 1 (triple 14426/27/28 @05:50:47Z, legs 63,786/64,025/64,109 ms — T2-264 §1). n (m) 122/145 → 123/146 nếu parent chấp nhận (T2-264).
- **ENOSPC:** #233/#234/#235/#236 = UNDETERMINED FINAL đề xuất (chuỗi 135 → 139, T2-264).
- **Replay:** #232 = FULL FINAL đề xuất (chuỗi 6 → 7, T2+T5); #234 = KHÔNG FULL (T5); #233 = KHÔNG CÓ SỐ LIỆU (T5).
- **Pin:** #234 = KHÔNG GHIM FINAL đề xuất; #235 = KĐDK; #236 = 12 mẫu, 0 CEIL (T5 đính chính); #233 = KHÔNG CÓ SỐ LIỆU.

## §10. F mới + F cũ liên quan

- **F-264-T4-1 (MỞ)** — mất log poll #11–#35, có thể do disk quota (xem §2.3).
- **F-264-T4-2 (MỞ, nhỏ)** — dòng thoát poller ghi sai "0 attempt" ở instance resume (xem §2.4). Sửa cho T4-265: kiểm count_done trước wait_gate đầu tiên.
- **F-146-T4-1 (đứng):** tickCost median > 60 → attempt KHÔNG HỢP LỆ, fail-closed — áp dụng cho attempt1-992b3191 (73,0 ms).
- **F-261-P4-1 / F-262-T4-1 (tiền lệ đứng):** quét W1 theo mtime như DECODE (file sinh trước cửa nhưng ghi trong cửa vẫn tính) — áp dụng: quét W1-1 lần này theo mtime + birth đối chiếu; kiểm bổ sung flush-trễ [07:38:44Z, 07:40:44Z] — không vi phạm.
- **F-264-T56-1 / F-264-T56-2 (T56):** watcher gen 9 chết (nguyên nhân chưa ngã ngũ); #237 dính trễ — T56 sở hữu.
- **F-263-T9-1 (tiền lệ):** DECODE 130 (1 F đợt 263) — đợt 264 đề xuất +4 F (xem §7.2).

## §11. Gate log (tóm tắt)

- `gate264.sh` CLEAR 6/6 lúc 05:44:45Z (tree md5 e0171c6f → d6b84449 — P1-264 sửa preview.tsx 05:39:59Z + stabilizePreview.ts 05:39:47Z; file ổn định từ 05:39:59Z, kiểm tới 05:51Z vẫn d6b84449) và CLEAR 6/6 lúc 08:02:32Z (trước quét W1).
- Kit T4-264: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round264-t4/` — copy từ round263-t4, sed 263→264 chỉ trên `*.sh`/`*.py` (KHÔNG sed `*.json` — bài học 263). `distinct-seq-ledger.json` = bản 263-proposed (218/221 distinct; occ 345/364; valid_rounds_p3 78).
- Poller script: `poll-wait-t4-264.sh` (poll 45 s; gate0 = cờ T5 chính / check-only T4 dự phòng; gate A: load1<2, load5<2, RAM≥1024, lock, blockers=0, tree YES; DECODEF + log đệm F-227-T4-2; PHASE_SPLIT_END 05:45:51Z). Monitor `monitor-264.sh` (plain nohup).
- WINS quét W1 đã sửa 07:34:53Z → **07:34:51Z** (mốc mở = lúc tạo marker W1-ACTIVE, chain-t4.log:32 — parent xác nhận trong follow-up #57).
- `build-median-chain-264.py` đã sửa `range(128, 264)` → `range(128, 265)` (bản copy từ 263 giữ range cũ — lần chạy đầu bỏ sót đợt 264; đã chạy lại, xem §4).

## §12. Neo cho T4-265

- Yên #129: **0 lượt hợp lệ**; chuỗi lượt hợp lệ **0** (GÃY từ 4); chuỗi 0-valid **1**; **P3' 81**; sổ **218/221 distinct, occ 345/364, valid_rounds_p3 78**; median chain **n 76, mean 48,2763, gap 5** (claimed 81).
- Labellag **(b) GIỮ 10**; **lag5 (b) GIỮ 0**.
- W1: **1 cửa W1-1 SẠCH**; chuỗi 0-vi-phạm **GIỮ 0**.
- DECODE neo (chờ parent phán §14.2-264): **130 → 134 đề xuất** (4 F); (A) chuỗi đề xuất **0 → 1**.
- Boot hiện tại lúc đóng: **#238** (btime 1796802594 = 07:49:54Z, boot_id `ac4c77c3-3eb6-431c-82e1-d8d05983e932`); reboot #55/#56/#57 chờ parent phán THẬT/KHÔNG.
- F mở của T4: **F-264-T4-1** (mất log poll #11–#35), **F-264-T4-2** (dòng thoát "0 attempt" — sửa count_done trước wait_gate đầu tiên).
- **(q) parent-263 = 61** (neo vào); (q) parent-264 chờ parent.

## §13. Vận hành / bài học

1. **3 reboot trong 1 đợt (#55 trước mở, #56 giữa đợt trong DECODE, #57 giữa đợt sau FREEZE)** — poller phải resume 3 lần (i2/i3/i4/i5); mỗi lần resume đều có nguy cơ mất log (F-264-T4-1) và sinh file trong cửa DECODE (T4 3 file trong D1c, §7.2). Bài học đứng: **resume poller giữa cửa DECODE là bắt buộc để giữ phép đo, nhưng mọi file tạo lúc resume đều bị quét DECODE bắt** — T4-265 nên ghi sẵn vào LIMITS rằng resume là hành động có chủ đích, không phải ghi vô ý.
2. **Disk quota giết ghi file 05:55–06:14Z** (P3-264 §13 + F-264-T4-1): log poll #11–#35 mất; driver D1b chết lặng. Bài học đứng: khi log mất theo khung giờ trùng disk quota, ghi rõ khung giờ + bằng chứng P3 thay vì kết luận cơ chế flush hỏng.
3. **Quét W1/mtime chỉ bắt file có lần ghi CUỐI trong cửa** — log ghi liên tục (poll-t4.log, T9 daemon) thoát quét dù chắc chắn đã ghi trong cửa (P3-264 §13.2 caveat; T4 xác nhận poll #37–#83 trong D1c). Bài học đứng: **khi trình bày DECODE/W1, ghi rõ cả hai luật (mtime-tại-lúc-quét vs daemon-sống+ghi-trong-cửa) và để parent quyết** — đừng chỉ báo số theo một luật.
4. **Kéo hạn cắt 2 lần trong 1 đợt** (07:30→07:45→08:00Z) vẫn không mở được gate cho attempt2 (RAM 653 MB + load5 2,50 + gate0 chưa đạt sau #57 — máy bận vì replay + các luồng restart sau reboot). Không kéo lần 3 — đóng trước hạn cứng để kịp viết LIMITS. Bài học: sau reboot muộn (#57 lúc 07:49:54Z, 14 phút trước FREEZE+14), khả năng gate mở lại trước hạn cắt là thấp — T4-265 nên cân nhắc đóng sớm hơn nếu attempt1 invalid và reboot xảy ra sau FREEZE.
5. **Monitor double-spawn tái phát 2 lần** (kill 19049 ~06:25Z, 79444 07:42Z) — quirk của `(nohup bash monitor-264.sh … &)`; lần restart tay i5 không tái phát (chỉ 1 monitor). T4-265: kiểm `pgrep -af monitor-264` ngay sau mỗi lần restart.
6. **Sed copy kit:** `range(128, 264)` trong `build-median-chain-264.py` bị bỏ sót khi copy từ 263 (sed 263→264 không đổi được vì range không chứa "263") — lần chạy đầu bỏ sót đợt 264 (round264 entries: []). Đã sửa tay → `range(128, 265)` và chạy lại. Bài học: **sau khi copy kit, grep mọi `range(` + số đợt trong script trước khi chạy** (không chỉ sed).
7. **W1 mốc mở:** parent xác nhận W1-1 [07:34:51Z, …] — mốc mở là lúc tạo marker W1-ACTIVE (chain-t4.log:32), không phải mẫu sampler đầu (07:34:53Z) hay gate mở (07:34:50Z). Chênh 2 s có thể đổi verdict — **ghi rõ nguồn mốc trong LIMITS**.

## §14. Phạm vi đo (sửa sai (p)(7)-263)

- **Attempt1-992b3191 đo trên boot #237:** boot_id `992b3191-8f8b-4345-87d9-e8898dd6fe56`, uptime -s **05:49:44Z** (đo lúc sampler-start 07:34:53Z và attempt-done 07:38:44Z; class B B3 xác nhận boot đầu = boot cuối, không reboot trong lúc đo). W1-1 [07:34:51Z, 07:38:44Z] nằm hoàn toàn trên #237, đóng trước reboot #57 (07:49:54Z).
- **Phạm vi poller của T4-264:** poll #1–#157, 05:40:24Z–07:59:58Z, 5 instance (i1–i5); khoảng mù 05:49:44Z–05:55:18Z (#56) và 07:49:54Z–07:51:40Z (#57) — không có poll nào trong hai khoảng này. Poller i5 (#146–#157) đo trên boot #238 (uptime -s 07:49:54Z; boot_id `ac4c77c3-3eb6-431c-82e1-d8d05983e932` kiểm lúc 07:51:05Z, 07:59:33Z, 08:06:13Z).
- **Lúc đóng LIMITS này (08:06:13Z):** boot #238 còn sống, uptime -s **07:49:54Z**, boot_id `ac4c77c3-3eb6-431c-82e1-d8d05983e932`. Không có reboot #58 tới thời điểm này.
- **Không reboot nào khác trong đợt ngoài #55/#56/#57** (theo poller + parent kiểm trực tiếp). **Không có attempt nào trên #236 hay #238.**
- Không còn mục nào chưa quyết.
