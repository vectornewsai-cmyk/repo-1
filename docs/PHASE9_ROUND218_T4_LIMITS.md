# PHASE9_ROUND218_T4_LIMITS.md — T4 đợt 218 (yên #86 trên boot #157 + #158)

## §1. Verdict — KHÔNG ĐẠT: yên #86 0/1 lượt hợp lệ (hết ngân sách 3/3)

- **Yên #86: 0/1 lượt hợp lệ.** Cả 3 attempt đều KHÔNG hợp lệ; ngân sách
  3/3 đã dùng hết. Poller thoát 03:29:53Z (exit 11 — hết attempt, không có
  lượt hợp lệ).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 3:** #84 0/1 (đợt 216) → **#85 0/1
  (đợt 217) → #86 0/1 (đợt này)**. Lần hợp lệ gần nhất: #83 (đợt 215,
  attempt3, median 53,0 ms).
- **P3' GIỮ 60 lượt; chuỗi median GIỮ n=55 (mean 47,8818)** — không có lượt
  hợp lệ mới nên không cộng dồn gì (xem §3/§4).
- **Hai boot trong một đợt yên (xem §8/F-218-T4-2):** att1 + att2 trên boot
  **#157** (btime 02:32:29Z, boot_id `416632e8-6103-4a26-bf27-526dc32bf33e`),
  att3 trên boot **#158** (btime 03:06:40Z, boot_id
  `a4d44c34-3296-4922-b739-cfd28a14d723`). Reboot #157→#158 xảy ra giữa
  att2 và att3 (sau poll #19, trước khi poller respawn). Không attempt nào
  đang chạy lúc reboot nên không attempt nào bị giết — cả 3 attempt đều
  đứng (2 trên #157 + 1 trên #158). Đây là đợt yên đầu tiên kể từ đợt 214
  có attempt trên 2 boot (đợt 217: cả 3 attempt trên #155 duy nhất).
- **Attempt2 WEDGED (exit 2, 16/20 pass)** — lần đầu kể từ đợt 214 một
  attempt wedged (214 att3 exit 2; 215 att3 hợp lệ; 216 att3 exit 0; 217
  cả 3 exit 0). Xem §2/F-218-T4-7.
- **Live-check #37 / B2 #29: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — T9-218 chưa
  đóng lúc T4 đóng (03:4xZ); xem §5.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` (không đổi suốt đợt —
  ổn định từ đợt 212; mọi poll đều tree=YES).
- Chân yên của FULL PASS đợt 218 KHÔNG ĐẠT (0/1); các chân khác do T10/parent
  phán.

## §2. Ba attempt (att1/att2 trên #157, att3 trên #158)

| | att1 (KHÔNG HL) | att2 (KHÔNG HL) | att3 (KHÔNG HL) |
|---|---|---|---|
| Boot | #157 (416632e8) | #157 (416632e8) | #158 (a4d44c34) |
| Cửa (giờ NGOÀI, watcher) | 02:52:57–02:56:47Z | 03:01:43–03:04:33Z | 03:25:32–03:29:22Z |
| W1-ACTIVE gỡ (chain) | 02:56:47Z | 03:04:33Z | 03:29:22Z |
| Inner-end (JSON 20/20) | 02:56:46Z (JSON 02:54:45Z) | 03:04:32Z (partial 16/20, JSON 03:04:26Z) | 03:29:18Z (JSON 03:27:18Z) |
| Probe | 20/20, exit 0 | 16/20, exit 2 (wedged) | 20/20, exit 0 |
| tickCost median | **84,0 ms** (n=426; p90 113,5; max 215; min 29; hậu flip 75,0) | **57,5 ms** (n=416; p90 85,5; max 157; min 28; hậu flip 57,0) | **83,0 ms** (n=405; p90 106,6; max 218; min 31; hậu flip 86,0) |
| LOP B | **VI PHẠM** (B1+B2) | **VI PHẠM** (B1+B2) | **VI PHẠM** (B1+B2) |
| Sampler T4 | n=110, load1_max 6,13, RAM min 1.165 MB, load5 cuối 2,56 | n=81, load1_max 5,75, RAM min 1.379 MB, load5 cuối 2,92 | n=109, load1_max 5,49, RAM min 1.031 MB, load5 cuối 2,68 |
| JSON | 2.541.658 B | 2.311.223 B (partial) | 2.323.253 B |
| Kết quả | **KHÔNG HỢP LỆ** | **KHÔNG HỢP LỆ** | **KHÔNG HỢP LỆ** |

- LOP B chi tiết: att1: **B1 VI PHẠM** (load5 cuối 2,56 > 2,5),
  **B2 VI PHẠM** (load1 max 6,13 > 4), B3/B4/B5 ĐẠT (dpkg delta 0, RAM min
  1.165 MB, 0 mẫu <1024). Att2: **B1 VI PHẠM** (load5 cuối 2,92),
  **B2 VI PHẠM** (load1 max 5,75); B3/B4/B5 ĐẠT (RAM min 1.379 MB, 0 mẫu
  <1024). Att3: **B1 VI PHẠM** (load5 cuối 2,68), **B2 VI PHẠM** (load1
  max 5,49); B3/B4/B5 ĐẠT (RAM min 1.031 MB, 0 mẫu <1024).
- Att1: load1 per-pass mean 1,31 (pass 1) → 6,13 (pass 17); median per-pass
  93,0–98,0 ở nửa đầu rồi RỚT xuống 40,0–63,0 ở nửa sau (pass 14–20).
  Perpass: median~load1 r=−0,75; median~RAM r=+0,42 (chỉ mô tả — load1 là
  trung bình 1 phút, không kết luận nhân quả). **Nguồn tải XÁC ĐỊNH ĐƯỢC
  (xem F-218-T4-4/-5/-17):** T2 `drift218.py` + `phi218.py` chạy xuyên cửa
  (có trong ps-before, không còn trong ps-after) + P1 `frames218` đo
  Goertzel/xcorr 243 khung × 3 đường 02:53:00–02:54:20 (tự báo F-218-P1-1)
  + P3 node test `reverseAudio207P3.test.ts` + P4 node parity test chạy
  lúc cửa mở (ps-before) + T01 ghi LIMITS 02:53:44Z. Tải của chính probe
  (WebKitWebProcess max 54,9%; MiniBrowser 22,4%) + vite của chính T4
  (MainThread max 41,9%) cũng đóng góp — xem §5/§7.
- Att2 (wedged): load1 per-pass mean 1,46 (pass 1) → 3,33 (pass 11);
  median per-pass 53,0–64,0. Perpass (15 pass có dữ liệu): r=−0,21 /
  +0,19. **Probe wedged sau pass 16:** 3 lần fetch `writePartial`
  (blendTick, c2DrawLog) TIMEOUT 30 s liên tiếp 03:03:31–03:04:26Z, trang
  wedged, tự thoát sau pass 16 với partial JSON (xem F-218-T4-7). Trong
  ps-before att2 chỉ có `m56-218.py` (T56, nhẹ) + bash waiter của T2 —
  không có process nặng của luồng khác trong snapshot; nhưng B2-spikes
  trong W1b cho thấy ffmpeg 110,0% + MainThread 137,0% (vite build P1) +
  ffprobe 100,0% — P1 measure218 (21 render ffmpeg, 03:03:09–03:03:37) +
  tsc/vite build (03:03:45–03:04:27) chạy trong cửa (xem F-218-T4-4).
- Att3 (cửa trên #158, không process nặng ngoài trong ps): load1 per-pass
  mean 2,16 (pass 1) → 5,40 (pass 20) — vọt DẦN ĐỀU suốt lượt; median
  per-pass 74,0 → 93,0. Perpass: r=+0,66 / −0,70. **KHÔNG có process nặng
  của luồng khác trong ps-before/after att3** (chỉ lệnh `stat` nhẹ của T2
  trong ps-after) — tải trong cửa chủ yếu là chính probe (WebKitWebProcess
  max 69,3% trong b2-spikes; MiniBrowser 29,3%) + `find` 17,0% (12 lần,
  chưa xác định chủ — xem §7). B2-spikes T9: 27 spike trong cửa. **Dù
  không có process nặng ngoài, median vẫn 83,0 ms** — cùng mẫu
  F-217-T4-12 (xem F-218-T4-11).
- Wallbands: att1 median theo band 63,0–95,0 ms (nửa đầu ~93, nửa sau
  ~63); att2 44,5–61,0; att3 74,0–93,0 (tăng dần theo tải).
- F6': att1 ĐÓNG (skiplatest 100% pixel-verified); att2 ĐÓNG (100%);
  att3 ĐÓNG (100%).
- F-218-T4-10 (probe lặng ~120–121 s, LẶP LẠI lần thứ 6): att1 lặng ~121 s
  giữa JSON 20/20 (02:54:45Z) và inner-end (02:56:46Z); att3 lặng ~120 s
  (03:27:18Z → 03:29:18Z); att2 KHÔNG lặng (wedged, thoát nhanh sau
  partial JSON 03:04:26Z → inner-end 03:04:32Z, 6 s). 20 pass + JSON của
  att1/att3 đã xong TRƯỚC khoảng lặng nên không ảnh hưởng verdict; khoảng
  lặng KÉO DÀI mỗi cửa W1 thêm ~2 phút (cùng mẫu F-213-T4-7/F-214-T4-7/
  F-215-T4-7/F-216-T4-13/F-217-T4-13 ~116–122 s).

## §3. (c2) + P3' — GIỮ 60 lượt (không có lượt hợp lệ mới)

- (c2) coverage: att1 **0 seq** (không có occurrence (c) nào); att2
  **1/1 COVERED, seq [252]**; att3 **0 seq**.
- Per-attempt (chỉ quan sát — KHÔNG hợp lệ nên KHÔNG cộng dồn):
  att2: P1 YẾU (1/1, p=0,1757); P3-A1 YẾU (1/1, p=0,2624); P3' stall-based
  ĐẠT 1/1 (stall_truoc 5); P7 ĐÚNG (0 entry trễ ≥+1f; đối chứng 0/270).
  Att1/att3: P1/P3-A1/P7 không tính (0 occurrence).
- **P3' cộng dồn — GIỮ 60 lượt:** P1 259/264, P2 254/255, P3-A1 224/264, P3'
  222/236 occ = **157/160 distinct-seq**, P7 158/158 (y hệt đợt 217 — không
  cộng gì vì không có lượt hợp lệ). **KHÔNG có sổ distinct-seq mới đợt này:**
  sổ đề xuất `distinct-seq-ledger-215-proposed-att3.json` (as_of 215, cum
  157/160, occ 222/236) VẪN là cơ sở cho đợt 219; sổ gốc
  `distinct-seq-ledger.json` (as-of-204, md5 290cd88c) KHÔNG sửa tại chỗ.
  Seq [252] của att2 KHÔNG được cộng vào sổ vì attempt không hợp lệ
  (fail-closed: chỉ lượt hợp lệ mới cộng dồn — tiền lệ đợt 214/215/216/
  217). Seq 252 CHƯA có trong sổ (không thuộc seen_c2/seen_dat của
  `distinct-seq-ledger-215-proposed-att3.json`) — nếu att2 hợp lệ thì đã
  cộng thành 158/161 (xem F-218-T4-8). Seq [82] của att1-217 vẫn CHƯA có
  trong sổ (không đổi).

## §4. Chuỗi median + labellag/lag5

- **Chuỗi median ĐÃ XÁC MINH (F-218-T4-15):** n=55 lượt, mean **47,8818**
  (~47,9), min 39,0, max 60,0, **0 lượt vượt 60** — KHÔNG ĐỔI so với đợt 217
  (không có lượt hợp lệ mới). Danh sách đầy đủ trong
  `round218-t4/median-chain-218.json` (162 attempt quét, +3 so với 159 đợt
  217; strict-valid 44; verified_core 55, mean 47,8818; entries đợt 218:
  att1 84,0 exit 0 lopb False invalid (lopB!=DAT-5/5; median 84,0>60);
  att2 57,5 exit 2 lopb False invalid (exit=2; lopB!=DAT-5/5); att3 83,0
  exit 0 lopb False invalid (lopB!=DAT-5/5; median 83,0>60). Gap với 60 lượt P3' vẫn là 5 lượt lịch sử chưa xác định
  (F-211-T4-2 — KHÔNG ĐỔI). Script `build-median-chain-218.py` đã sửa range
  quét tới đợt 218 (128–219) + claimed P3' 60. Đối chiếu ledger: khớp 10/47;
  null/thiếu 35; LỆCH 2 (141: ledger 47,0 vs file gốc 48,0; 142: ledger 49,0
  vs file gốc 47,0) — CÙNG 2 lệch đã biết từ đợt 212 (ledger per_round.
  median_ms là median HẬU FLIP — KHÔNG ĐỔI).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match **0 occ ≥5f
  cả 3 attempt trong khối skippedLatest=1** (att1: max 3f, n=152; att2:
  max 3f, n=98; att3: max 3f, n=118). Khối đối chứng skippedLatest=0 cũng
  0 occ ≥5f cả 3 attempt (max 4f/3f/4f). T2-218 LIMITS đã có lúc T4 đóng
  (03:4xZ) nhưng KHÔNG có mục labellag nào nên T4 chỉ ghi đề xuất, không
  gán xác nhận cho T2 (cùng mẫu đợt 216/217).
- **Lag5: 0 event cả 3 attempt.** (Đợt 217 có 1 event ở att1 khối đối
  chứng; đợt này 0 event — chuỗi lag5 về 0.)

## §5. B2 + live-check — T9-218 CHƯA ĐÓNG (F-218-T4-9)

- **F-218-T4-9 (mới — cùng mẫu F-214-T4-9/F-215-T4-9/F-216-T4-9/F-217-T4-9):**
  T9-218 chưa đóng lúc T4 đóng (03:4xZ) nên T4 KHÔNG trích số B2/live-check
  — xem LIMITS T9-218. Daemon T9-218 đang chạy (b2watch + sampler đều alive
  lúc kiểm 03:4xZ) nên B2/live-check CÓ THỂ quan sát được đợt này, nhưng
  T4 không đo thay T9. P3/P4/T8-218 cũng chưa đóng lúc T4 đóng.
- Số liệu đối chiếu từ phía T4 (b2-spikes.log của T9 — đếm lại từ spike
  header `=== SPIKE ...`, CHƯA FINAL vì T9 chưa đóng): tổng 215 spike trong
  file tính tới lúc đếm; trong cửa: W1a **17 spike** (max load1 6,13),
  W1b **25 spike** (max 5,75), W1c **27 spike** (max 5,49) — max load1 KHỚP
  TỪNG SỐ với sampler T4 (6,13/5,75/5,49). ram-sampler.log: W1a 4 mẫu,
  W1b 2 mẫu, W1c 4 mẫu trong cửa (load1 mẫu: W1a max 5,80; W1b max 4,09;
  W1c max 4,63 — thấp hơn max spike vì nhịp lấy mẫu 60 s khác nhau).
- Top process trong các cửa (b2-spikes, nội dung có timestamp): W1a —
  WebKitWebProcess (chính probe T4, max 54,9%), MainThread (vite của chính
  T4, max 41,9%), MiniBrowser (chính probe T4, 22,4%), hatch 10,6%,
  privsep-test-fu 14,2%, find 2,8% — KHÔNG có chrome/ffmpeg của luồng khác
  trong top; W1b — MainThread (vite build P1, max 137,0%), ffmpeg (P1
  measure218, max 110,0%), ffprobe 100,0%, WebKitWebProcess (chính probe
  T4, max 73,4%), python3 71,4%, MiniBrowser 29,4%; W1c — WebKitWebProcess
  (chính probe T4, max 69,3%), MiniBrowser (chính probe T4, 29,3%), hatch
  19,6%, find 17,0% (12 lần — chưa xác định chủ), MainThread (vite của
  chính T4, max 8,0%).
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet
  xem T9-218.

## §6. GST / apt / postboot — boot #157 + #158 (đường vá theo dõi cùng T56)

- **Boot #157:** GST là thư mục thật 269 plugin (kiểm 02:45Z — đếm trực tiếp
  /usr/lib/x86_64-linux-gnu/gstreamer-1.0). Mẫu "mất GST lúc mới boot" KHÔNG
  áp dụng cho #157 (giống #147–#156).
- **Replay #157 ĐÃ CHẠY THẬT** (T56-218: dpkg 1.510 dòng đóng băng;
  `POSTBOOT_PASS` ghi 02:46:39Z, poll0 PASS độc lập, replay-day-du: cache
  174 .deb, lists 39).
- **POSTBOOT #157 CÓ cờ** (T56-218: `round218-t56/POSTBOOT_PASS`, boot
  416632e8, mtime 02:46:39Z). Gate0 att1/att2 đều dùng cờ T5 chính
  (gate0: T5=19/19 poll instance 2; check-only T4 không cần dùng làm gate0
  chính đợt này).
- **Boot #158 (xem F-218-T4-2/-12):** btime 03:06:40Z, boot_id
  `a4d44c34-3296-4922-b739-cfd28a14d723`. Replay #158 chạy 03:1x–03:25Z
  (replay-watch-218.log: dpkg 2 → 777 dòng, GST 0 → 269, cache 0 → 108,
  lists 5 → 75); **POSTBOOT #158 CÓ cờ** (poll #42 03:25:28Z gate0=T5;
  T56-218 tự kiểm byte-identical — xem LIMITS T56-218). Gate0 att3 dùng cờ
  T5 chính. Trước đó gate0=khong-dat 21 poll (poll #20–#41, postboot_exit=1
  vì thiếu GST — check-only FAIL đúng, không đủ điều kiện chạy WebKit).
- **dpkg.log: 1.510 → 1.510 dòng** trong mọi cửa attempt trên #157 (delta 0);
  trên #158: **2 → 777 dòng** (replay #158; trong cửa W1c: 777 → 777,
  delta 0). Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps
  exact-comm = 0).
- node v24.22.1; `npx vite` chạy được (VITE v6.4.5) — như đợt 217.
- **RAM / balloon (quan sát):** RAM avail lúc mở đợt 586 MB (02:45Z, dưới
  ngưỡng gate 1024) → 865 MB (02:46Z) → 2.160 MB (poll #8 mở W1a).
  Att1 RAM min 1.165 MB → att2 1.379 MB → att3 1.031 MB (thấp nhất đợt này,
  trên #158; T9-218 giữ chuỗi E-247; T4 chỉ quan sát, không kết luận nguyên
  nhân).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

- **Poll (stats-218.py, từ poll-test-218.log + poll-t4.log gốc):** tổng 43 poll
  thật (1 preflight + 19 instance #157 + 23 instance #158),
  02:47:13–03:25:28Z. RAM 719–2.817 MB (≥1024: 39/43; <500: 0/43);
  load1<2 23/43; load5<2 12/43 (tính theo instance: #157 load1<2 9/19,
  load5<2 6/19; #158 load1<2 13/23, load5<2 5/23); blockers>0 5 (đều ở
  instance #157, poll #3/#4/#5/#7/#14 — vite/webkit của luồng khác, xem
  blockers-ps-*.txt); apt>0 3 (đều ở instance #158 — replay #158 chạy);
  gate0 T5=22/43 (preflight 1 + instance #157 19 + instance #158 2),
  khong-dat=21/43 (đều ở instance #158, trước khi POSTBOOT #158 xuất hiện);
  lock không=43;
  dpkg #157 1.510→1.510, #158 2→777; chuỗi RAM<500 dài nhất 0 poll. Poll đủ
  load1<2 + load5<2 + RAM≥1024 đồng thời: **7/43** (#7 02:52:10Z — gần mở
  nhưng blockers=1; #8 02:52:56Z — mở W1a; #15 03:01:40Z — mở W1b; #21
  03:09:35Z + #22 03:10:20Z + #29 03:15:38Z — gate0 chưa đạt trên #158;
  #42 03:25:28Z — mở W1c).
  - **Chờ gate mở lần đầu: 5m20s** (02:47:36Z → 02:52:56Z, poll #2–#8):
    load5 1,55 → 1,79; RAM 1.161 → 2.160 MB (nhanh hơn nhiều so với đợt 217:
    30m39s).
  - **Chờ gate giữa att1 và att2: ~4m53s** (02:56:52Z → 03:01:40Z, poll
    #9–#15): load5 2,80 → 1,96.
  - **Chờ gate giữa att2 và att3: ~20m36s** (03:04:52Z → 03:25:28Z, poll
    #16–#42): phần lớn là chờ replay #158 + cờ POSTBOOT #158 (gate0
    khong-dat 21 poll liên tiếp), không phải chờ tải hạ (load5 đã <2 từ
    poll #21).
  - **Runtime restart giết poller + watcher (F-218-T4-1):** poll #19
    (03:07:08Z, boot #157 — đồng hồ #157 chạy nhanh ~29 s, xem F-218-T4-13)
    là poll cuối trước khi chết; poller respawn 03:08:52Z với
    `POLL_RESUME=19` (bộ đếm poll tiếp tục từ #19 — tránh ghi đè
    `blockers-ps-*.txt`); watcher-resume2 với N=2 (W1a+W1b đã xong, cửa kế
    là W1c). Không mất attempt (attempt-done 2/3 trên đĩa lúc respawn).
- **Chồng lấn mtime trong cửa (phương pháp đợt 214/215/216/217 — F-214-T4-4):**
  `find <repo-1|hidden_files> -type f -newermt <mở> ! -newermt <đóng NGOÀI>`
  (repo-1 trừ node_modules/.git; hidden_files maxdepth 3, trừ round218-t4).
  Giờ NGOÀI (watcher) cho biên cửa; giờ gỡ W1-ACTIVE thực (chain) ghi kèm.
  - W1a (02:52:57–02:56:47Z; gỡ thực 02:56:47Z): repo-1: **2 file** —
    `docs/PHASE9_ROUND218_T01_LIMITS.md` (02:53:44Z, 28.667 B) +
    `docs/PHASE9_ROUND218_T01_LIMITS.md.done` (02:54:08Z, 1.733 B) — T01,
    xem F-218-T4-3. hidden_files: **19 file** — T2 9 file
    (`blind218-sessions.py` + `witness218.py` 02:53:52Z + 2 `.pyc`,
    `drift218.log` 02:53:01Z, `phi218.log` 02:53:04Z, `eperm-probe218.log` +
    `eperm-probe-v2.log` + `eperm-probe-v2.heartbeat` +
    `eperm-probe-ws-137.txt` 02:54:02Z — xem F-218-T4-5) + P4 2 file
    (`parity218-test.log` 02:52:58Z, `wide-rederive-218.log` 02:53:05Z) +
    P3 4 file (suite test log `reverseAudio207/213/214P3` +
    `reversePlayback`, 02:53–02:54Z) + P1 3 file (`frames218.json`
    02:53:45Z, 307.117 B; `frames218-nonotch.json` 02:54:19Z, 185.578 B;
    `grains218.mjs` 02:56:11Z — xem F-218-T4-4). 5 file evidence của T5
    trong W1a (F-218-T5-1) KHÔNG còn thấy qua quét mtime vì đã bị ghi đè
    lúc 03:19:57Z bởi lần chạy verify 3 — chỉ còn tự báo của T5 làm bằng
    chứng (xem §8).
  - W1b (03:01:43–03:04:33Z; gỡ thực 03:04:33Z): repo-1: **263 file** —
    toàn bộ `apps/web/dist/` (vite build P1, `index-B1Jbdgz2.js`
    03:04:26Z — xem F-218-T4-4). hidden_files: **68 file** — P1 67 file
    (measure218: 21 spec JSON + 21 cặp out/*.mp4/*.wav + f0jitter218.mjs
    03:01:45Z + f0jitter218.json/stdout 03:01:54Z + measure218-results.json
    03:03:37Z — xem F-218-T4-4) + T5 `ledger-now-218.jsonl` (03:03:04Z,
    evidence — xem F-218-T4-6). T5 LIMITS (03:02:51Z) + T7 LIMITS
    (03:03:13Z) cũng rơi vào W1b theo tự báo của chính T5/T7 (xem
    F-218-T4-6).
  - W1c (03:25:32–03:29:22Z; gỡ thực 03:29:22Z): repo-1: **0 file**.
    hidden_files: **4 file** — `vite.lock.queue/cooldown-t4` (03:29:18Z,
    14 B) + `vite-lock-v2.log` (03:29:18Z, 305.450 B) — cả hai là bookkeeping
    của khóa vite do CHÍNH T4 giữ (RELEASED 03:29:18Z), xem F-218-T4-15 +
    `round218-t5/lists-158.txt` (03:25:36Z, 5.742 B) +
    `round218-t5/lists-ctime-158.txt` (03:25:36Z, 9.867 B) — T5, xem
    F-218-T4-15.
  - `repo-1/W1-ACTIVE` không tồn tại sau đợt; `round218-t4/W1-ACTIVE` không
    tồn tại sau đợt. Khóa vite của chính T4: ACQUIRED 02:52:56Z (hold
    230 s), 03:01:41Z (hold 171 s), 03:25:29Z (hold 228 s) — đều của chính
    T4, KHÔNG phải chồng lấn luồng khác.
  - **Điểm mù của quét mtime (F-214-T4-4 — LẶP LẠI):** file log append liên
    tục (b2-spikes.log, ram-sampler.log của T9) có NỘI DUNG ghi trong cửa
    nhưng mtime đã trôi về sau cửa nên quét mtime hậu kiểm KHÔNG thấy chúng
    (b2-spikes.log mtime cuối sau 03:29Z; ram-sampler.log mtime cuối sau
    03:29Z). Đối chiếu nội dung log có timestamp: b2-spikes.log 17 entry
    trong W1a, 25 trong W1b, 27 trong W1c; ram-sampler.log 4 mẫu trong W1a,
    2 mẫu trong W1b, 4 mẫu trong W1c. Các file này là log daemon — MIỄN
    theo tiền lệ (p2), không tính vi phạm; ghi đầy đủ tại đây để T10 đối
    chiếu. Tương tự: 5 file evidence của T5 trong W1a đã bị ghi đè
    03:19:57Z nên quét mtime không thấy — chỉ còn tự báo F-218-T5-1.
- **Phán vi phạm:** T4 ghi sự kiện, parent/T10 phán. Tiền lệ (p2): file
  evidence/log KHÔNG TÍNH VI PHẠM; (p1)-217: 3 sự kiện đợt 217 đều VI PHẠM
  NHẸ. Đề xuất đợt 218 (xem §8): 6 VI PHẠM NHẸ (F-218-T4-3 ×1, F-218-T4-4
  ×2 theo cửa, F-218-T4-5 ×1, F-218-T4-6 ×2) — parent phán số lượng cuối
  (P1 tự đề xuất ×3 cho phần của mình).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-217 **BẢN PARENT 91.085 B / md5 `5110d282`**
  (parent viết §14.2 trực tiếp lượt handoff 06:35 +07 30/11/2026, run 229;
  đợt 217 SẠCH thứ 17; tổng điền sẵn GIỮ 25; parent-217 = 227). T4 kiểm
  trên đĩa lúc mở đợt 02:44Z 30/11 — KHỚP. KHÔNG dùng bản T10 (70.152 B /
  `b0f27547`, §14.2 trống). Các quyết liên quan T4: (r) T4-218 yên #86 trên
  #156 + sổ distinct-seq (sổ att3-215 cơ sở) — boot thực tế #157 rồi #158
  (xem F-218-T4-2); (m) P3' 60, median n=55 mean 47,8818; (p1) 3 vi phạm
  nhẹ đợt 217; (p2) evidence/log miễn, GAP/LIMITS tính. (r)-217 ghi
  "run 229, trên #156" là SAI (viết trước reboot) — đợt 218 mở lượt cron
  09:35 +07 30/11, run 230, trên #157 (brief điều phối + đĩa lúc mở đợt).
- **F-218-T4-1 (mới — RUNTIME RESTART GIẾT POLLER + WATCHER, RESPAWN, KHÔNG
  MẤT ATTEMPT):** runtime restart lúc ~03:07Z giết cả poller (pid 11810)
  và watcher (pid 11811) — poll cuối trước khi chết #19 (03:07:08Z, boot
  #157); poll #20 (dự kiến ~03:07:53Z) không xuất hiện. T4 phát hiện
  03:07:59Z (ps = 0 poll-wait) và respawn ngay: poller với `POLL_RESUME=19`
  (bộ đếm poll tiếp tục từ #19 — tránh ghi đè `blockers-ps-*.txt` của các
  poll trước), watcher-resume2 với N=2 (W1a+W1b đã xong, cửa kế là W1c).
  Trạng thái trên đĩa còn nguyên: attempt-done 2/3 (att1 exit 0, att2 exit
  2), W1-ACTIVE vắng (không có cửa nào mở lúc chết), vite lock không bị
  kẹt. Poller respawn đọc `count_done()` = 2 nên chạy attempt3 khi gate mở
  lại — đúng luồng chính, không chạy lại attempt cũ. Bài học: poller/
  watcher nohup KHÔNG sống qua runtime restart — lần sau kiểm ps ngay sau
  mỗi lần session bị gián đoạn.
- **F-218-T4-2 (mới — REBOOT #157→#158 GIỮA ATT2 VÀ ATT3):** boot #157 CHẾT
  ~03:06:40Z (btime mới 1796008000 = 03:06:40Z, boot_id
  `a4d44c34-3296-4922-b739-cfd28a14d723`); #157 sống 02:32:29Z → 03:06:40Z
  = 2.051 s (34m11s). Boot hiện tại là **#158**. Reboot xảy ra GIỮA att2
  và att3 (sau poll #19 — xem F-218-T4-13 về đồng hồ nhanh; poller respawn
  03:08:52Z đã thấy boot mới ngay poll #20). Yên #86 từ đây gồm att1+att2
  trên #157 và att3 trên #158. T56-218 xác nhận độc lập: watcher-218 spawn
  1 (pid 7383) chết theo reboot + waiter prune-90-phần-3 #1 chết; respawn
  03:08:20Z pid 3209 (xem LIMITS T56-218). Att3 chờ replay #158 + cờ
  POSTBOOT #158 (~19 phút gate0 khong-dat, poll #20–#41) rồi mới chạy
  03:25:29Z. T01-218 đánh số boot #158 (thuộc T01, không phải T4).
- **F-218-T4-3 (mới — T01 GHI LIMITS + .done TRONG W1a, TỰ BÁO SAI):**
  `docs/PHASE9_ROUND218_T01_LIMITS.md` mtime 02:53:44Z (28.667 B) +
  `.done` mtime 02:54:08Z (1.733 B) — cả hai NẰM TRONG W1a
  (02:52:57–02:56:47Z). Đây là ghi file tài liệu (deliverable) trong cửa
  yên, cùng lớp F-217-T4-3 (T01 ghi GAP trong W1a đợt 217 = VI PHẠM NHẸ).
  **T01 tự báo 0 vi phạm — SAI so với quét mtime** (LIMITS T01-218 §6 ghi
  "mọi lần ghi ... LIMITS ~02:52Z đều NGOÀI mọi cửa" — mtime thực
  02:53:44Z, trong cửa; T2-218 cũng đã flag độc lập F-218-T2-7). Quét mtime
  thắng khi mâu thuẫn (tiền lệ đợt 213). Mức độ: T4 ghi sự kiện, parent
  phán. **Đề xuất: VI PHẠM NHẸ.**
- **F-218-T4-4 (mới — P1 CHẠY NẶNG + GHI FILE TRONG W1a VÀ W1b, TỰ BÁO
  F-218-P1-1):** P1 kiểm gate sai đường marker (chỉ 2 đường
  `repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE`, bỏ sót
  `hidden_files/round218-t4/W1-ACTIVE` — marker thật của T4-218) nên 3 lần
  chạy nặng + ghi file rơi vào cửa: **W1a:** frames218 đo Goertzel/xcorr
  02:53:00–~02:54:20 (~80 s, 243 khung × 3 đường) + ghi `frames218.json`
  02:53:45Z + `frames218-nonotch.json` 02:54:19Z + ghi `grains218.mjs`
  02:56:11Z; **W1b:** viết `f0jitter218.mjs` 03:01:45Z + chạy E7c f0jitter
  03:01:49–03:01:54 + measure218 21 render ffmpeg 03:03:09–03:03:37 (ghi
  `measure218-results.json` 03:03:37Z + 21 spec JSON + 42 file out/*.mp4/
  *.wav) + tsc + vite build 03:03:45–~03:04:27 (ghi toàn bộ `apps/web/dist/`,
  263 file, index-B1Jbdgz2.js 03:04:26Z). Bằng chứng tải: B2-spikes W1b có
  ffmpeg max 110,0% + MainThread 137,0% + ffprobe 100,0%; W1a không có
  chrome/ffmpeg trong top spike (P1 ghi nhận load1 att1 chỉ 1,15–1,50 trong
  lúc frames218 chạy, max 6,13 lúc 02:54:31 SAU khi frames218 xong; load1
  att2 đã 5,28 lúc 03:03:00 TRƯỚC khi measure218 chạy — tải CỦA P1 không
  chứng minh được là nguyên nhân vọt tải, nhưng chồng lấn thời gian + ghi
  file trong cửa là có thật). Mức độ: T4 ghi sự kiện (khớp tự báo của P1),
  parent phán. **Đề xuất: VI PHẠM NHẸ ×2 (một cho mỗi cửa — W1a và W1b);
  P1 tự đề xuất ×3 (mỗi lần chạy nặng/ghi file là một sự kiện) — parent
  phán số lượng cuối.** P1 hỏi T4/T10 có tính attempt1/att2 không — T4 trả
  lời: attempt1/att2 đã KHÔNG hợp lệ vì LOP B vi phạm + median (att1) /
  wedged (att2), độc lập với việc P1 có vi phạm hay không; vi phạm W1 của
  P1 không làm thay đổi verdict attempt (đã không hợp lệ sẵn).
- **F-218-T4-5 (mới — T2 CHẠY DRIFT/PHI/EPERM + PATCH SCRIPT TRONG W1a, TỰ
  BÁO F-218-T2-1):** T2 chạy `drift218.py` + `phi218.py` (bắt đầu 02:52:40Z
  khi gate còn xanh, W1a mở giữa chừng 02:52:56Z — cùng mẫu F-217-T2-5)
  + EPERM probe #137 lúc 02:54:02Z + patch `blind218-sessions.py` +
  `witness218.py` 02:53:52Z. Ghi 11 file trong W1a (drift218.log 02:53:01Z,
  phi218.log 02:53:04Z, 2 script + 2 .pyc, eperm-probe218.log +
  eperm-probe-v2.log/.heartbeat + eperm-probe-ws-137.txt 02:54:02Z) — tất
  cả đều là file log/evidence/script/heartbeat, nhỏ, trong thư mục của T2
  hoặc `hidden_files/` gốc, không repo-1, không deliverable, không
  vite/Chrome. T2 tự báo và đã sửa quy trình ngay trong đợt (kiểm gate bằng
  lệnh RIÊNG trước mọi lần ghi sau đó). Theo (p2)-217, file evidence/log
  trong cửa W1 vẫn MIỄN — NHƯNG T2 chạy process tính toán xuyên cửa + ghi
  script trong cửa là hành vi cùng lớp F-217-T4-2 (T2 hole-recheck trong
  W1a = VI PHẠM NHẸ). Mức độ: T4 ghi sự kiện (khớp tự báo của T2), parent
  phán. **Đề xuất: VI PHẠM NHẸ** (vì process chạy xuyên cửa, không phải chỉ
  vì file log).
- **F-218-T4-6 (mới — T5 + T7 GHI LIMITS TRONG W1b, CẢ HAI TỰ BÁO):** T5
  LIMITS viết lần đầu 03:02:51Z trong W1b (tự báo F-218-T5-7 — VI PHẠM NHẸ;
  gate kiểm cuối 02:59:08Z, cửa mở giữa chừng do soạn nội dung + độ trễ gọi
  file tool); T7 LIMITS bản đầu 03:03:13Z trong W1b (tự báo F-218-T7-3 —
  VI PHẠM NHẸ; lệnh ghi phát sau gate-check 03:00:59Z nhưng file hạ xuống
  đĩa lúc 03:03:13Z, sau khi W1b đã mở 90 s). Cả hai cùng lớp F-216-T4-6
  (T5 ghi LIMITS trong W1c) và F-217-T4-3. Mức độ: T4 ghi sự kiện (khớp tự
  báo), parent phán. **Đề xuất: VI PHẠM NHẸ ×2 (T5 + T7).**
- **F-218-T4-7 (mới — ATT2 WEDGED, PAGE-WEDGED SAU PASS 16, EXIT 2):**
  att2 chạy 16/20 pass rồi wedged: 3 lần fetch `writePartial` (blendTick
  03:03:31–03:03:56Z, c2DrawLog 03:04:01–03:04:26Z) TIMEOUT 30 s liên tiếp,
  trang wedged, tự thoát sau pass 16 với partial JSON (tickCost n=416,
  median 57,5 — nhưng chỉ 16/20 pass nên KHÔNG tính lượt hợp lệ dù median
  <60 và LOP B cũng vi phạm). Lần wedged đầu tiên kể từ đợt 214 att3
  (exit 2). **Tương quan thời gian (chỉ quan sát, không kết luận nhân
  quả):** lần timeout đầu 03:03:31Z rơi vào lúc P1 measure218 đang chạy
  (21 render ffmpeg, 03:03:09–03:03:37) — tải nặng trong W1b trùng với lúc
  trang bắt đầu wedged. T4 không gán nguyên nhân (trang wedged cũng có thể
  do chính probe/WebKit — xem T8-218 về H3/kẹt nếu có).
- **F-218-T4-8 (mới — SEQ [252] ATT2 KHÔNG CỘNG VÀO SỔ):** att2 có 1 seq
  (c2) [252] COVERED 1/1, stall ĐẠT — nhưng attempt KHÔNG hợp lệ (exit 2,
  16/20, LOP B vi phạm) nên seq KHÔNG được cộng vào sổ distinct-seq
  (fail-closed, tiền lệ đợt 214/215/216/217). Seq 252 CHƯA có trong sổ
  (không thuộc seen_c2/seen_dat của `distinct-seq-ledger-215-proposed-
  att3.json`) — nếu att2 hợp lệ thì đã cộng thành 158/161. Sổ att3-215
  VẪN là cơ sở cho đợt 219.
- **F-218-T4-9 (mới — T9/P3/P4/T8-218 CHƯA ĐÓNG):** xem §5.
- **F-218-T4-10 (mới — PROBE LẶNG ~120–121 s ATT1/ATT3, LẶP LẠI LẦN THỨ 6):**
  xem §2. Att1 lặng ~121 s (02:54:45Z → 02:56:46Z); att3 lặng ~120 s
  (03:27:18Z → 03:29:18Z); att2 không lặng (wedged thoát nhanh, 6 s).
  20 pass + JSON đã xong TRƯỚC khoảng lặng nên không ảnh hưởng verdict;
  khoảng lặng KÉO DÀI mỗi cửa W1 thêm ~2 phút.
- **F-218-T4-11 (mới — MEDIAN CAO TRÊN #157/#158 DÙ KHÔNG CÓ PROCESS NẶNG
  NGOÀI Ở ATT3):** att3 chạy trên #158, ps-before/after KHÔNG có process
  nặng của luồng khác, B2-spikes chỉ có chính probe (WebKitWebProcess max
  69,3%) + `find` 17,0% — nhưng tickCost median vẫn 83,0 ms, cao hơn
  att3-216 (52,5 ms) +30,5 ms và #83-215 (53,0 ms) +30,0 ms. Cả 3 attempt
  đợt này đều >60 về median hoặc vi phạm LOP B (84,0 / 57,5-wedged / 83,0),
  trong khi đợt 215 có 53,0 và đợt 216 có 52,5. RAM min att3 (1.031 MB)
  thấp hơn att3-217 (1.572 MB) — chỉ là quan sát, T4 không kết luận nguyên
  nhân (balloon? boot #157/#158? probe?). Giao T10/parent theo dõi: nếu
  median đợt 219 vẫn >70 trong cửa sạch thì cần điều tra riêng (không phải
  lỗi W1). Cùng mẫu F-217-T4-12 (ghi là quan sát mở).
- **F-218-T4-12 (mới — DPKG #158 CHỈ 777 DÒNG SO VỚI 1.510 DÒNG TRÊN #157):**
  replay #158 kết thúc với dpkg.log 777 dòng (GST 269 plugin đầy đủ, cache
  108 .deb, lists 75) so với 1.510 dòng trên #157 (cache 174, lists 39).
  POSTBOOT #158 CÓ cờ (T56-218 tự kiểm byte-identical — xem LIMITS T56-218)
  và probe WebKit chạy được 20/20 trên #158 (att3) nên replay đủ điều kiện
  chạy — T4 chỉ ghi quan sát chênh lệch số dòng, không kết luận replay
  thiếu gói (verdict replay thuộc T5-218/T56-218).
- **F-218-T4-13 (mới — ĐỒNG HỒ #157 CHẠY NHANH ~29 s LÚC REBOOT, CÙNG MẪU
  F-217-T9-1):** poll #19 ghi 03:07:08Z trên boot #157 trong khi btime boot
  mới #158 là 03:06:40Z — poll #19 thực tế chạy ngay trước reboot (đồng hồ
  #157 nhanh ~28–29 s). Tương tự T56-218: watcher poll cuối 03:07:13Z vẫn
  đọc boot cũ (linger 33 s sau btime mới). Mốc giờ poll #19 và các log
  quanh reboot có sai số đồng hồ ~29 s — T10 đối chiếu dùng btime
  (03:06:40Z) làm mốc, không dùng timestamp poll #19.
- **F-218-T4-14 (mới — P1 GHI BTIME #158 SAI 20 s):** P1-218 LIMITS §6 ghi
  boot mới btime "03:07:00Z" — đó là mtime của `/proc/1` (btime + ~20 s),
  không phải btime thật **03:06:40Z** (từ `/proc/stat` btime 1796008000 +
  boot_id `a4d44c34...`). Sai số nhỏ, không ảnh hưởng số đo của P1 (đo trên
  #157) — ghi để T10/T01 dùng đúng mốc.
- **F-218-T4-15 (mới — FILE TRONG W1c, KHUYẾN NGHỊ KHÔNG TÍNH):** (a) 2 file
  vite-lock của chính T4 trong W1c (`vite.lock.queue/cooldown-t4` +
  append `vite-lock-v2.log`, 03:29:18Z — bookkeeping khóa của chính
  measurer khi RELEASED, miễn theo F-215-T4-6/F-217-T4-16); (b) 2 file của
  T5 trong W1c (`lists-158.txt` + `lists-ctime-158.txt`, 03:25:36Z — file
  evidence/dump cho apt timing #158, miễn theo (p2)). T4 KHUYẾN NGHỊ không
  tính là sự kiện W1; parent phán cuối. (c) `m56-218.log` mtime 03:01:42.02Z
  — 1 s TRƯỚC khi W1b mở (03:01:43Z), NGOÀI cửa — không tính (trường hợp
  biên, T2 đã ghi chú).
- **F-218-T4-16 (mới — CHUỖI MEDIAN n=55 + P3' 60 GIỮ NGUYÊN):** xem §3/§4.
  Gap 5 lượt so với 60 lượt P3' KHÔNG ĐỔI (F-211-T4-2).
- **F-218-T4-17 (mới — P3/P4 CHẠY NODE TEST LÚC W1a MỞ, KHUYẾN NGHỊ KHÔNG
  TÍNH RIÊNG):** lúc W1a mở (02:52:57Z), ps-before att1 có P3 node test
  (`node --experimental-strip-types src/lib/reverseAudio207P3.test.ts`,
  pid 25008) + P4 node parity test (`node scripts/parity218-run-test.mjs`,
  pid 25177 + `/tmp/parity218-test-.../test.mjs`, pid 25190) đang chạy;
  log của chúng rơi vào W1a (P4 `parity218-test.log` 02:52:58Z,
  `wide-rederive-218.log` 02:53:05Z; P3 4 suite log 02:53–02:54Z). Cả hai
  đều là node test đơn luồng, nhẹ — KHÔNG xuất hiện trong top CPU của
  b2-spikes W1a (chỉ WebKit/MainThread/MiniBrowser/hatch) và đều bắt đầu
  TRƯỚC khi W1a mở. T4 KHUYẾN NGHỊ không tính riêng thành vi phạm (đã phản
  ánh trong LOP B vi phạm của att1; không có process nặng mới khởi động
  trong cửa); parent phán cuối. P3/P4-218 chưa đóng lúc T4 đóng — tự báo
  của P3/P4 về W1a xem LIMITS của họ.
- **Hệ quả cho T10/parent:**
  - (a) Yên #86 **0/1 HỢP LỆ** (không có lượt hợp lệ nào trong 3 attempt).
    Chuỗi 0 lượt hợp lệ **LẶP LẠI lần thứ 3** (#84 0/1 → #85 0/1 → #86 0/1).
    Theo ngân sách đã dùng: 3/3.
  - (b) P3' **GIỮ 60 lượt** theo §3; KHÔNG có sổ distinct-seq mới đợt này
    (sổ đề xuất att3-đợt-215 vẫn là cơ sở đợt 219); chuỗi median xác minh
    **GIỮ n=55** (mean ~47,9).
  - (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 0 event cả 3 attempt.
  - (d) T9-218 cần xác nhận B2 #29 + live-check #37 + chuỗi birefnet.
  - (e) F-214-T4-3: hệ quả (i) ÁP DỤNG đợt này — att2 wedged (exit 2,
    16/20) là attempt wedged/timeout đầu tiên kể từ đợt 214; T10 xem lại
    hệ quả (i) cho attempt wedged (ghi nhận, không đổi verdict vì att2 đã
    không hợp lệ cả về LOP B).
  - (f) W1: đề xuất **6 VI PHẠM NHẸ** — F-218-T4-3 (T01 LIMITS+.done/W1a),
    F-218-T4-4 ×2 (P1 W1a + W1b; P1 tự đề xuất ×3), F-218-T4-5 (T2 drift/
    phi/eperm/W1a), F-218-T4-6 ×2 (T5 LIMITS/W1b + T7 LIMITS/W1b) — parent
    phán số lượng cuối; F-218-T4-15 (vite-lock của chính T4 + lists-158 của
    T5 trong W1c) + F-218-T4-17 (P3/P4 node test lúc W1a mở) T4 khuyến nghị
    không tính; W1c sạch về deliverable (0 file repo-1).
  - (g) §14.2-217 trên đĩa là bản parent thật (91.085 B / `5110d282`) —
    T10-218 dùng bản này; bản T10 (70.152 B / `b0f27547`, §14.2 trống) chỉ
    là bản đóng sổ trước khi parent quyết.
  - (h) Chuỗi 0 lượt hợp lệ lặp lại lần 3 ở #86 — chân yên của FULL PASS đợt
    218 KHÔNG ĐẠT; các chân khác do T10/parent phán.
- **Script đã stage (md5 khớp bản làm việc trong round218-t4):**
  `apps/web/scripts/poll-wait-t4-218.sh`,
  `run-attempt-218.sh`, `run-analyzers-218.sh`,
  `distinct-seq-218.py`. `stats-218.py`, `median-chain-218.json`,
  `build-median-chain-218.py`, `windows-watcher-218.sh`,
  `windows-watcher-218-resume2.sh` KHÔNG stage — file làm việc trong
  `hidden_files/round218-t4/` (median-chain-218.json là danh sách đầy đủ
  55 median đã xác minh, xem §4; sổ đề xuất att3-đợt-215 vẫn là cơ sở đợt
  219). Không stage lại probe/inner/check-classb/b.json (byte-identical với
  đợt 217, trừ đổi số đợt trong inner). File paths xem
  `paths-loop/phase9-round218-t4-quiet.txt`.

## Phụ lục A — số liệu poll (stats-218.py)

- Instance 1-test (POLL_TEST=1 — preflight RIÊNG, xem F-213-T4-5): 1 poll,
  02:47:13Z, boot 416632e8; RAM 722 MB; load1<2 1/1, load5<2 1/1; gate0 T5=1;
  lock không=1; dpkg 1.510→1.510.
- Instance 2 (poller thật, KHÔNG có POLL_TEST — lần chạy đầu): 19 poll,
  02:47:36–03:07:08Z, boot 416632e8; RAM min 719 max 2.817, ≥1024 17/19,
  500–1023 2/19, <500 0/19; load1<2 9/19, load5<2 6/19, blockers>0 5, apt>0 0;
  gate0 T5=19; lock không=19; dpkg 1.510→1.510; chuỗi RAM<500 dài nhất 0 poll.
- Instance 3 (poller respawn sau runtime restart, POLL_RESUME=19): 23 poll,
  03:08:49–03:25:28Z, boot a4d44c34; RAM min 907 max 2.544, ≥1024 22/23,
  500–1023 1/23, <500 0/23; load1<2 13/23, load5<2 5/23, blockers>0 0, apt>0 3
  (replay #158); gate0 T5=2, khong-dat=21; lock không=23; dpkg 2→777; chuỗi
  RAM<500 dài nhất 0 poll.
- Tổng poll thật: 43; RAM min 719 max 2.817; ≥1024 39/43; <500 0/43. Poll đủ
  load1<2 + load5<2 + RAM≥1024 đồng thời: 7/43 (#7 02:52:10Z — gần mở nhưng
  blockers=1; #8 02:52:56Z — mở W1a; #15 03:01:40Z — mở W1b; #21 03:09:35Z +
  #22 03:10:20Z + #29 03:15:38Z — gate0 chưa đạt trên #158; #42 03:25:28Z —
  mở W1c).

## Verdict (đóng cờ)

- **Yên #86: 0/1 HỢP LỆ (hết ngân sách 3/3, không có lượt hợp lệ).**
  Att1 (#157): 20/20 exit 0, median 84,0 ms, LOP B VI PHẠM (B1+B2).
  Att2 (#157): 16/20 exit 2 (wedged sau pass 16), median 57,5 ms, LOP B VI
  PHẠM (B1+B2). Att3 (#158): 20/20 exit 0, median 83,0 ms, LOP B VI PHẠM
  (B1+B2).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 3** (#84 0/1 → #85 0/1 → #86 0/1).
  **P3' GIỮ 60 lượt. Chuỗi median GIỮ n=55, mean ~47,9** (gap 5 lượt lịch sử
  KHÔNG ĐỔI). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event cả 3 attempt.
- **W1:** đề xuất 6 vi phạm nhẹ cho parent phán (F-218-T4-3 T01 LIMITS+.done/
  W1a, F-218-T4-4 ×2 P1 W1a+W1b — P1 tự đề xuất ×3, F-218-T4-5 T2 drift/phi/
  eperm/W1a, F-218-T4-6 ×2 T5 LIMITS/W1b + T7 LIMITS/W1b); F-218-T4-15
  (vite-lock của chính T4 + lists-158 của T5 trong W1c) + F-218-T4-17 (P3/P4
  node test lúc W1a mở) T4 khuyến nghị không tính; T9/P3/P4/T8-218 chưa đóng
  (B2 #29 + live-check #37 xem LIMITS T9-218).
- **F-214-T4-3 hệ quả (i) áp dụng đợt này** (att2 wedged, exit 2 — lần đầu
  kể từ đợt 214).
- **F-218-T4-1 (runtime restart giết poller + watcher, respawn, không mất
  attempt) + F-218-T4-2 (reboot #157→#158 giữa att2 và att3; att3 chạy trên
  #158 sau khi replay #158 + POSTBOOT #158 xong).**
