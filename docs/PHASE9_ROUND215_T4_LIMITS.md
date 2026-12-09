# PHASE9_ROUND215_T4_QUIET_LIMITS.md — T4 đợt 215 (yên #83 + hệ quả F-214-T4-3 theo (i))

## §1. Verdict — ĐẠT 1/1: yên #83 CÓ 1 lượt HỢP LỆ (attempt3)

- **Yên #83: 1/1 lượt hợp lệ.** Attempt3 (W1c, boot #152): 20/20 pass, exit 0,
  tickCost median **53,0 ms** (n=550) ≤ 60, LOP B ĐẠT 5/5 — **HỢP LỆ**
  (poller tuyên bố lúc 16:01:17Z, thoát ngay sau attempt3).
- **Chuỗi 0 lượt hợp lệ ĐỨT:** #81 0/1 (đợt 213) → #82 0/1 (đợt 214) →
  **#83 1/1 (đợt này)**. Lần hợp lệ gần nhất trước đó: #80 1/2 (đợt 212).
  Theo ngân sách đã dùng: 1/3 (attempt1/attempt2 đều 20/20 exit 0 nhưng LOP B
  VI PHẠM nên không hợp lệ).
- **Hệ quả F-214-T4-3 theo hướng (i) parent đã chọn (fail-closed ĐỨNG):**
  attempt3 đợt 214 (20/20 pass nhưng exit 2) KHÔNG tính lượt — không cập nhật
  chuỗi median/P3' cho đợt 214; cơ số đợt 215 là chuỗi median n=54 + P3' 59
  (theo (m)-214). Không có F mới về exit≠0 đợt này (cả 3 attempt exit 0).
- **Boot đo THỰC TẾ là #152 (e8612c45), KHỚP §14.2-214(r) + đính chính parent
  run 226.** #151 chết ~14:30:32Z, sống 2h03m07s (7.387 s). Cả 3 attempt đều
  chạy trên boot #152 (btime 14:30:32Z, epoch 1795962632). Không có reboot nào
  GIỮA đợt 215.
- **Ngân sách dùng 3/3.** Không có attempt nào bị reboot giết đợt này.
- **Live-check #34: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — T9-215 chưa đóng lúc T4
  đóng (16:2xZ); xem §5.
- **B2 #26: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — cùng lý do; xem §5.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` (không đổi suốt đợt —
  ổn định từ đợt 212; mọi poll đều tree=YES).

## §2. Ba attempt (một boot #152)

| | att1 (KHÔNG HL) | att2 (KHÔNG HL) | att3 (HỢP LỆ) |
|---|---|---|---|
| Cửa (giờ NGOÀI, watcher) | 15:39:22–15:43:12Z | 15:45:53–15:49:28Z | 15:57:14–16:00:39Z |
| W1-ACTIVE gỡ (chain) | 15:43:10Z | 15:49:25Z | 16:00:38Z |
| Inner-end (JSON 20/20) | 15:43:04Z (JSON 15:41:08Z) | 15:49:22Z (JSON 15:47:25Z) | 16:00:34Z (JSON 15:58:37Z) |
| Probe | 20/20, exit 0 | 20/20, exit 0 | 20/20, exit 0 |
| tickCost median | **82,0 ms** (n=442; p90 103,0; max 286; min 28; hậu flip 83,0) | **65,5 ms** (n=522; p90 94,0; max 179; min 28; hậu flip 67,0) | **53,0 ms** (n=550; p90 80,1; max 163; min 29; hậu flip 54,0) |
| LOP B | **VI PHẠM** (B1+B2) | **VI PHẠM** (B1+B2) | **ĐẠT 5/5** |
| Sampler T4 | n=109, load1_max 6,38, RAM min 959 MB, load5 cuối 2,83 | n=104, load1_max 4,91, RAM min 1.018 MB, load5 cuối 2,92 | n=100, load1_max 3,68, RAM min 1.953 MB, load5 cuối 1,87 |
| JSON | 2.453.129 B | 2.926.689 B | 3.004.597 B |
| Kết quả | **KHÔNG HỢP LỆ** | **KHÔNG HỢP LỆ** | **HỢP LỆ** |

- LOP B chi tiết: att1: **B1 VI PHẠM** (load5 cuối 2,83 > 2,5),
  **B2 VI PHẠM** (load1 max 6,38 > 4), B3/B4 ĐẠT (dpkg delta 0), B5 ĐẠT
  (RAM min 959 MB, 0 mẫu <500; 13/109 mẫu <1024 — cảnh báo). Att2:
  **B1 VI PHẠM** (load5 cuối 2,92), **B2 VI PHẠM** (load1 max 4,91),
  B3/B4/B5 ĐẠT (RAM min 1.018 MB, 1/104 mẫu <1024 — cảnh báo). Att3:
  B1–B5 đều ĐẠT (load1 max 3,68; load5 cuối 1,87; RAM min 1.953 MB,
  0 mẫu <1024).
- Att1 nhiễm tải tăng dần trong lượt: load1 per-pass mean 2,85 (pass 1) →
  6,25 (pass 15–16); RAM avail giảm dần (pass 1 mean 1.226 MB → pass 20 mean
  ~983 MB). Perpass: median~load1 r=-0,02; median~RAM r=0,23 (chỉ mô tả).
  **Nguồn tải XÁC ĐỊNH ĐƯỢC PHẦN LỚN (xem F-215-T4-1):** Chrome headless của
  P3 (audio-probe-215, profile `round215-p3-profile-longA-300s-gop300-720p-normal-a`,
  port 9399) chạy xuyên cửa — b2 spike 15:42:31Z ghi chrome 28,4% CPU (cao
  nhất); node probe chỉ 0,4%. Probe chỉ lấy 6 fwdSample 15:39:27–15:39:30Z
  rồi abort theo W1 guard (reDecode KHÔNG chạy) — nhưng tiến trình Chrome
  của nó sống tới 15:43:13Z (driver-215.log "normal-a xong exit=0").
- Att2 chạy trong cửa YÊN THẬT đầu lượt (load1 per-pass ~0,3 passes 1–12)
  rồi tải vọt từ pass 13 (1,27 → 4,10 ở pass 20); median per-pass 55,5–92,5.
  Perpass: median~load1 r=0,75; median~RAM r=-0,08 (mô tả — load1 là trung
  bình 1 phút, không kết luận nhân quả). **Nguồn tải XÁC ĐỊNH ĐƯỢC
  (xem F-215-T4-2):** T2 `hole-recheck215.py` (python3 71,4% + grep 15,5% +
  find 5,7% lúc 15:49:26Z) chạy pha nặng trong W1b — đúng lúc load1 vọt
  cuối lượt.
- Att3 (hợp lệ): load1 per-pass mean 1,21 → 3,68 (tăng nhẹ rồi ổn định
  ~3,1–3,6); RAM 1.953–3.173 MB (cao nhất 3 attempt — balloon đã xẹp).
  Perpass: r=-0,05 / 0,11. Tải trong cửa chủ yếu là chính probe T4
  (WebKitWebProcess 72,5% + MiniBrowser 29,0% lúc 15:57:58Z — b2 spike).
- Wallbands: att1 median theo band 78,0–88,0 ms (cao đều mọi band); att2
  61,0–77,5; att3 46,0–59,0.
- F6': att1 ĐÓNG (skiplatest pixel-verified trên WebKit: 70 tick skippedLatest=1
  hậu flip); att2 ĐÓNG (69 tick); att3 ĐÓNG (55 tick).
- F-215-T4-7 (probe lặng ~117 s, LẶP LẠI lần thứ 3): cả 3 attempt đều có
  khoảng lặng ~116–117 s giữa dòng log cuối của probe (JSON 20/20 ghi xong)
  và lúc probe thoát/inner-end (att1 15:41:08Z → 15:43:04Z; att2 15:47:25Z →
  15:49:22Z; att3 15:58:37Z → 16:00:34Z) — probe sống nhưng không ghi gì
  (nghi chờ MiniBrowser đóng; cùng mẫu F-213-T4-7/F-214-T4-7 ~118 s).
  20 pass + JSON của mọi attempt đã xong TRƯỚC khoảng lặng nên không ảnh
  hưởng verdict; khoảng lặng KÉO DÀI mỗi cửa W1 thêm ~2 phút.

## §3. (c2) + P3' — 59 → 60 lượt

- (c2) coverage: att1 **0 seq** (không có flip seq — không phân tích được);
  att2 **3/3 COVERED, seq [164, 231, 273]**; att3 **6/6 COVERED,
  seq [174, 193, 217, 349, 371, 393]**.
- Per-attempt: att1: P1/P3-A1/P7 không tính (0 seq). Att2 (chỉ quan sát —
  KHÔNG hợp lệ nên KHÔNG cộng dồn): P1 SAI (3/3, p=0,0217 ≥0,01);
  P3-A1 SAI (3/3, p=0,0212); P3' stall-based ĐẠT 3/3 (stall_truoc 4/7/7);
  P7 ĐÚNG (0 entry trễ ≥+1f; đối chứng 0/371). Att3 (HỢP LỆ — cộng dồn):
  P1 ĐÚNG (5/6, p=0,0018); P3-A1 ĐÚNG (6/6, p=0,0001);
  P3' stall-based ĐẠT 6/6 (stall_truoc 7/2/6/5/3/2); P7 ĐÚNG (0 entry trễ
  ≥+1f; đối chứng 0/400).
- **P3' cộng dồn — 60 lượt:** P1 259/264, P2 254/255, P3-A1 224/264, P3'
  222/236 occ = **157/160 distinct-seq**, P7 158/158. (Từ 59 lượt:
  P1 254/258, P2 249/249, P3-A1 218/258, P3' 216/230 occ = 154/157
  distinct-seq, P7 152/152; cộng att3 +5/+6 P1 (unsigned 5/6), +5/+6 P2
  (signed 5/6 — cùng 5/6 như unsigned đợt này; khoảng cách lịch sử
  P1−P2 = 9 seq GIỮ NGUYÊN: 264−255 = 9), +6/+6 P3-A1, +6/+6 occ P3',
  distinct +3 — seq 193 + 349 + 393 MỚI, seq 174 + 217 + 371 đã thấy;
  +6/+6 P7 — theo tiền lệ đợt 210/212 cộng per-seq.)
- Sổ đề xuất MỚI: `distinct-seq-ledger-215-proposed-att3.json`
  (as_of 215, cum 157/160, occ 222/236, valid_rounds_p3 48) — cơ sở cho
  đợt 216. Sổ gốc `distinct-seq-ledger.json` (as-of-204, md5 290cd88c)
  KHÔNG sửa tại chỗ; sổ `distinct-seq-ledger-212-proposed-att2.json`
  (as_of 212, cum 154/157) là cơ sở đã dùng.

## §4. Chuỗi median + labellag/lag5

- **Chuỗi median ĐÃ XÁC MINH (F-215-T4-8):** n=55 lượt, mean **47,8818**
  (~47,9), min 39,0, max 60,0, **0 lượt vượt 60** — từ n=54 (mean 47,787)
  + att3 (53,0). Danh sách đầy đủ trong `round215-t4/median-chain-215.json`
  (153 attempt quét, +3 so với 150 đợt 214; strict-valid 44; verified_core
  55, mean 47,8818). Gap với 60 lượt P3' vẫn là 5 lượt lịch sử chưa xác định
  (F-211-T4-2 — KHÔNG ĐỔI). Script `build-median-chain-215.py` đã sửa range
  quét tới đợt 215 (128–215) + claimed P3' 59 → 60 + ghi chú gap.
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (141: ledger 47,0 vs file
  gốc 48,0; 142: ledger 49,0 vs file gốc 47,0) — CÙNG 2 lệch đã biết từ đợt 212
  (ledger per_round.median_ms là median HẬU FLIP — KHÔNG ĐỔI).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match **0 occ ≥5f cả 3
  attempt** (att1: max 4f; att2: max 4f; att3: max 4f). T2-215 LIMITS không
  nhắc chuỗi này nên T4 chỉ ghi đề xuất, không gán xác nhận cho T2.
- **Lag5: 0 event cả 3 attempt** (att1, att2, att3 đều 0 occurrence, 0 event).
  Guard flip=None (F-214-T4-2) KHÔNG kích hoạt đợt này (cả 3 attempt đều có
  flip: wallMs 31708 / 29084 / 27275).

## §5. B2 #26 + live-check #34 — T9-215 CHƯA ĐÓNG (F-215-T4-9)

- **F-215-T4-9 (mới — cùng mẫu F-214-T4-9):** T9-215 chưa đóng lúc T4 đóng
  (16:2xZ) nên T4 KHÔNG trích số B2/live-check — xem LIMITS T9-215.
  Daemon T9-215 đang chạy (b2watch pid 88930 + sampler-autotrigger pid 91208
  còn sống lúc T4 đóng) nên B2/live-check CÓ THỂ quan sát được đợt này,
  nhưng T4 không đo thay T9.
- Số liệu đối chiếu từ phía T4 (b2watch T9 — tính đến 16:17:10Z, CHƯA FINAL):
  b2-spikes.log 314 spike toàn đợt tính đến lúc đó; trong cửa: W1a **36 spike**
  (max load1 6,38), W1b **27 spike** (max 4,91), W1c **9 spike** (max 3,68) —
  max load1 KHỚP TỪNG SỐ với sampler T4 (6,38/4,91/3,68). ram-sampler.log
  63 mẫu: W1a 4 mẫu, W1b 4 mẫu, W1c 3 mẫu trong cửa; RAM avail min toàn đợt
  (sampler T9) 784.500 kB; balloon max 5.180.940 kB.
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet
  xem T9-215.

## §6. GST / apt / postboot — boot #152 (đường vá theo dõi cùng T56)

- **Boot #152:** GST là thư mục thật 269 plugin (kiểm 15:18Z — đếm trực tiếp
  /usr/lib/x86_64-linux-gnu/gstreamer-1.0). Mẫu "mất GST lúc mới boot" KHÔNG áp
  dụng cho #152 (giống #147/#148/#149/#150).
- **Replay #152 ĐÃ CHẠY THẬT** (T56-215: dpkg 1.510 dòng; cache 174 .deb;
  lists 37; replay-watch-215.log poll dpkg 1.510, md5 3616336c, ổn định).
- **POSTBOOT #152 CÓ cờ** (round215-t56, PASS poll0 độc lập exit 0 lúc
  15:15:48Z; replay-day-du: dpkg 1.510 dòng; cache 174 .deb; lists 37; cờ cũ
  #151 lưu POSTBOOT_PASS-24427582). Gate0 T4 dùng cờ T5 chính round215-t56
  cho #152 từ poll #1 (42/42 poll T5=PASS). Dự phòng T4 check-only
  (`vcut-webkit-postboot-check.sh`) chạy tay 15:18Z: **PASS exit 0** (libs đủ,
  GST 269 plugin, apt đủ 11 package) — không cần dùng tới.
- **dpkg.log: 1.510 → 1.510 dòng** (không đổi suốt đợt; delta 0 trong mọi cửa
  attempt đã đo). Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps
  exact-comm = 0).
- node v24.22.1; `npx vite` chạy được (VITE v6.4.5 ready) — như đợt 214.
- **RAM / balloon (quan sát):** RAM avail TĂNG DẦN qua đợt (poll min 799 MB
  lúc 15:24:58Z → max 4.553 MB; att1 RAM min 959 MB → att2 1.018 MB → att3
  1.953 MB) — balloon xẹp dần sau boot (T9-215 giữ chuỗi E-247; T4 chỉ
  quan sát, không kết luận nguyên nhân).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

- **Poll (stats-215.py, từ poll-test-215.log + poll-t4.log gốc):** tổng 43 poll thật
  (1 preflight riêng + 42 poller), 15:18:36–15:57:10Z, boot e8612c45.
  RAM 799–4.553 MB (≥1024: 41/43; <500: 0/43); load1<2 18/42 (poller);
  load5<2 3/42 (poller); blockers>0 5 (poll #1–#7: vite preview :5193 của
  luồng khác — hết từ poll #8); apt>0 0; gate0 T5=42 (poller, 100%);
  lock không=42; dpkg 1.510→1.510; chuỗi RAM<500 dài nhất 0 poll.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: **3/42** (#28 15:39:20Z — mở
  W1a; #32 15:45:48Z — mở W1b; #42 15:57:10Z — mở W1c).
  - **Chờ gate mở lần đầu: 20m28s** (15:18:52Z → 15:39:20Z, poll #1–#28):
    load1 xuống <2 từ poll #25 (1,76) nhưng load5 vẫn >2 tới poll #27 (2,01)
    — chỉ khi load5 xuống 1,91 ở poll #28 cửa mới mở; giữa chừng tải vọt
    (load1 9,76 lúc poll #9; RAM 799 MB lúc poll #9) + vite :5193 chặn tới
    poll #7.
  - **Chờ gate giữa att1 và att2: ~2m15s** (15:43:33Z → 15:45:48Z, poll #29–#32).
  - **Chờ gate giữa att2 và att3: ~6m49s** (15:50:21Z → 15:57:10Z, poll #33–#42):
    load5 3,88 → 1,96.
- **Chồng lấn mtime trong cửa (phương pháp đợt 214 — F-214-T4-4):**
  `find <repo-1|hidden_files> -type f -newermt <mở> ! -newermt <đóng NGOÀI>`
  (repo-1 trừ node_modules/.git; hidden_files maxdepth 3, trừ round215-t4).
  Giờ NGOÀI (watcher) cho biên cửa; giờ gỡ W1-ACTIVE thực (chain) ghi kèm.
  - W1a (15:39:22–15:43:12Z; gỡ thực 15:43:10Z): repo-1: **0 file**.
    hidden_files: **1 file** —
    `round215-p3/aborted-w1a/audio-probe-215-longA-300s-gop300-720p-normal-a.json`
    (mtime 15:43:11.368Z, 5.931 B — xem F-215-T4-5).
  - W1b (15:45:53–15:49:28Z; gỡ thực 15:49:25Z): repo-1: **0 file**.
    hidden_files: **0 file** — SẠCH theo quét mtime. NHƯNG có 2 sự kiện nội
    dung trong cửa (xem F-215-T4-2/F-215-T4-4) — quét mtime không thấy.
  - W1c (15:57:14–16:00:39Z; gỡ thực 16:00:38Z): repo-1: **1 file** —
    `docs/PHASE9_ROUND215_T2_LIMITS.md` (mtime 16:00:26.959Z, 22.489 B —
    xem F-215-T4-3). hidden_files: **2 file** —
    `vite.lock.queue/cooldown-t4` (16:00:38.865Z, 14 B) +
    `vite-lock-v2.log` (16:00:38.847Z — xem F-215-T4-6).
  - `repo-1/W1-ACTIVE` không tồn tại sau đợt; `round215-t4/W1-ACTIVE` không tồn
    tại sau đợt. Khóa vite của chính T4: ACQUIRED 15:39:2xZ (hold 229 s),
    15:45:4xZ (hold 217 s), 15:57:1xZ (hold 208 s) — đều của chính T4, KHÔNG phải
    chồng lấn luồng khác.
  - **Điểm mù của quét mtime (F-214-T4-4 — LẶP LẠI, xem F-215-T4-4):** file log
    append liên tục (b2-spikes.log, ram-sampler.log của T9) có NỘI DUNG ghi
    trong cửa nhưng mtime đã trôi về sau cửa nên quét mtime hậu kiểm KHÔNG thấy
    chúng. Đối chiếu nội dung log có timestamp: b2-spikes.log 36 entry trong
    W1a, 27 trong W1b, 9 trong W1c; ram-sampler.log 4 mẫu trong W1a, 4 mẫu
    trong W1b, 3 mẫu trong W1c. Các file này là log daemon — MIỄN theo tiền lệ
    (p2), không tính vi phạm; ghi đầy đủ tại đây để T10 đối chiếu.
- **Phán vi phạm:** T4 ghi sự kiện, parent/T10 phán. Tiền lệ (p2): file evidence/log
  KHÔNG TÍNH VI PHẠM; (p1)-213: F-213-P4-1/F-213-T8-1/F-213-P1-1/F-213-T56-5 =
  VI PHẠM NHẸ.

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết duy nhất (theo đĩa lúc đo, kèm giờ):** aggregate-214 bản đọc
  **15:13Z** (73.859 B, md5 `de6942e7`, §14.2-214 đủ 26 bullet (a)–(r) + ghi chú
  nguồn gốc CHƯA NGÃ NGŨ) §14.1(r) + §13 + LIMITS T4-214. (q) ĐÚNG:
  T10-215 trước 216 → sau 217; điều phối-215 = 218; parent-215 trước 218 →
  sau 219 (khớp T2-215 §0).
- **F-215-T4-1 (mới — P3 CHROME TRONG W1a, ĐÓNG GÓP TẢI ATTEMPT1):** Chrome
  headless của P3 (audio-probe-215, profile
  `round215-p3-profile-longA-300s-gop300-720p-normal-a`, port 9399) chạy xuyên
  W1a — có mặt trong ps-before VÀ ps-after attempt1 (cây Chrome đầy đủ:
  main + zygote + gpu + network/storage); b2 spike 15:42:31Z ghi chrome
  28,4% CPU (cao nhất lúc đó; node probe chỉ 0,4%). Probe chỉ lấy 6 fwdSample
  15:39:27–15:39:30Z rồi abort theo W1 guard (abortedW1: true, reDecode KHÔNG
  chạy — xem F-215-T4-5) nhưng tiến trình Chrome sống tới 15:43:13Z. Đóng góp
  vào load1 att1 (per-pass mean 2,85 → 6,25; max 6,38) là CÓ CƠ SỞ nhưng
  không tách được chính xác phần của Chrome khỏi tải chung (load1 là trung
  bình 1 phút; r median~load1 = -0,02 không đo được). Mức độ: T4 ghi sự kiện,
  parent phán (tiền lệ F-213-P4-1: tsc P4 trong W1a = VI PHẠM NHẸ).
- **F-215-T4-2 (mới — T2 HOLE-RECHECK PHA NẶNG TRONG W1b, ĐÓNG GÓP TẢI
  ATTEMPT2):** T2 `hole-recheck215.py` chạy pha nặng trong W1b: ps-after
  attempt2 (~15:49:22Z, trong cửa) ghi `python3 .../round215-t2/hole-recheck215.py`
  (pid 110375) đang chạy + `grep -rl ...` (pid 110117) + `find /home/hatch
  /var/log -type f -newermt ...` (pid 110389); b2 spike 15:49:26Z ghi python3
  71,4% + grep 15,5% + find 5,7% CPU. Đúng lúc load1 att2 vọt cuối lượt
  (per-pass mean 0,3 passes 1–12 → 4,10 pass 20; max 4,91 → B2 VI PHẠM).
  Lệnh bọc của T2 tự in `W1 ... ??? running hole-recheck215` — tức T2 BIẾT
  có thể đang có cửa W1 mà vẫn chạy pha nặng. Mức độ: T4 ghi sự kiện,
  parent phán (cùng họ F-213-P4-1/F-215-T4-1).
- **F-215-T4-3 (mới — T2 GHI LIMITS TRONG W1c):** `docs/PHASE9_ROUND215_T2_LIMITS.md`
  mtime 16:00:26.959Z, 22.489 B — T2-215 ghi LIMITS của mình trong W1c
  (15:57:14–16:00:39Z), ~12 s trước khi cửa đóng. Đây là ghi file tài liệu
  (deliverable), KHÔNG phải file log/evidence — khác tiền lệ (p2) miễn log
  (F-214-T4-5). T2 đóng cờ ~16:00Z trong hạn cờ; nội dung LIMITS T2
  (FINAL #151 = 0 đề xuất; n 71/81 → 71/82 ĐIỀU KIỆN) không thuộc phạm vi T4.
  Mức độ: T4 ghi sự kiện, parent phán.
- **F-215-T4-4 (mới — T2 DIR ĐỔI TRONG W1b, QUÉT MTIME KHÔNG THẤY FILE):**
  Kiểm tra chéo của inner (find `round215-*` sau marker attempt2 15:45:48Z,
  chạy ~15:49:27Z) liệt kê thư mục `round215-t2` — tức thư mục này đã đổi
  trong cửa W1b (tạo/xóa file bên trong). Nhưng KHÔNG file nào trong
  round215-t2 có mtime trong W1b: `hole-recheck215.log` / `holerecheck-all.txt` /
  `find-stderr.txt` đều mtime 15:52:35Z (ghi cuối SAU cửa),
  `evidence-check215*.txt` mtime 15:54:46Z (sau cửa) — mẫu tạo-trong-cửa /
  ghi-cuối-ngoài-cửa, cùng điểm mù F-214-T4-4 nhưng ngược chiều. T4 KHÔNG
  khẳng định được file nào đã tạo trong cửa; ghi sự kiện để parent phán.
  (Biên 5 s: marker 15:45:48Z sớm hơn W1b mở 15:45:53Z — đổi thư mục có thể
  rơi vào 5 s đó, nhưng lệnh python của T2 chạy suốt giai đoạn này nên khả
  năng trong cửa là cao.)
- **F-215-T4-5 (mới — P3 ABORT-JSON: GHI SAU KHI W1 GỠ, KHÔNG TÍNH LÀ GHI
  TRONG CỬA VỀ THỰC CHẤT):** File `round215-p3/aborted-w1a/...-normal-a.json`
  mtime 15:43:11.368Z — rơi vào cửa W1a theo giờ watcher (đóng 15:43:12Z)
  NHƯNG SAU khi W1-ACTIVE thực bị gỡ (15:43:10Z, chain log). Probe P3 có
  W1-guard đầy đủ (`benchmarks/reverse215/audio-probe-215.mjs`: kiểm W1 lúc
  mở, poll 250 ms/lần, W1 xuất hiện giữa chừng → kill hog + dừng ghi ngay,
  chờ W1 xóa tối đa 600 s rồi mới ghi JSON); JSON tự ghi
  `abortedW1: true, waitedMs: 0, reDecodeRan: false, wroteDuringW1: false`.
  P3 đã hành xử ĐÚNG (abort phần nặng, hoãn ghi tới khi W1 gỡ) — sweep trúng
  chỉ do watcher-close trễ 2 s so với gỡ thực. T4 KHUYẾN NGHỊ không tính là
  sự kiện W1; parent phán cuối. Bài học: biên cửa quét mtime nên đối chiếu
  cả giờ gỡ thực (chain), không chỉ giờ watcher.
- **F-215-T4-6 (mới — LOCK FILES TRONG W1c LÀ HẠ TẦNG CỦA CHÍNH T4):**
  `vite.lock.queue/cooldown-t4` (16:00:38.865Z, 14 B) +
  `vite-lock-v2.log` (16:00:38.847Z) có mtime trong W1c — cả hai đều do
  chính T4 ghi lúc nhả lock attempt3 (16:00:38Z, trùng giờ gỡ W1-ACTIVE).
  KHÔNG phải chồng lấn luồng khác; ghi để T10 không nhầm là vi phạm.
- **F-215-T4-7 (mới — PROBE LẶNG ~117 s, LẶP LẠI LẦN THỨ 3):** cả 3 attempt
  đều lặng ~116–117 s giữa JSON 20/20 ghi xong và inner-end (cùng mẫu
  F-213-T4-7/F-214-T4-7 ~118 s). Không ảnh hưởng verdict; kéo dài cửa W1
  ~2 phút mỗi cửa.
- **F-215-T4-8 (mới — CHUỖI MEDIAN n=55):** xem §4. Gap 5 lượt so với
  60 lượt P3' KHÔNG ĐỔI (F-211-T4-2).
- **F-215-T4-9 (mới — T9-215 CHƯA ĐÓNG):** xem §5.
- **F-215-T4-10 (mới — CHỜ GATE 20m28s + 2 LẦN TẢI VỌT):** chờ gate mở lần đầu
  20m28s (poll #1–#28); giữa chừng vite :5193 chặn tới poll #7 + load1 vọt
  9,76 (poll #9) + RAM 799 MB (poll #9). Tổng thời gian đo 15:18:52Z →
  16:01:17Z (~42 phút) cho 3 attempt, trong đó ~29 phút là chờ gate. Không vi
  phạm luật nào — ghi để T10 thấy chi phí chờ gate khi tải cao (cùng mẫu
  F-213-T4-11/F-214-T4-10).
- **Hệ quả cho T10/parent:**
  - (a) Yên #83 **1/1 HỢP LỆ** (attempt3 53,0 ms, LOP B 5/5). Chuỗi 0 lượt hợp
    lệ **ĐỨT** (#81 0/1 → #82 0/1 → #83 1/1). Theo ngân sách đã dùng: 1/3.
  - (b) P3' **59 → 60 lượt** theo §3; sổ distinct-seq đề xuất att3-đợt-215
    (157/160, occ 222/236) là cơ sở đợt 216; chuỗi median xác minh n=55
    (mean ~47,9).
  - (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 0 event (cả 3 attempt).
  - (d) T9-215 cần xác nhận B2 #26 + live-check #34 + chuỗi birefnet.
  - (e) F-214-T4-3: hệ quả (i) đã áp dụng — không cập nhật gì thêm cho đợt 214.
  - (f) W1: F-215-T4-1 (P3 Chrome trong W1a) + F-215-T4-2 (T2 hole-recheck
    trong W1b) + F-215-T4-3 (T2 ghi LIMITS trong W1c) + F-215-T4-4 (T2 dir
    đổi trong W1b) — parent phán; F-215-T4-5 (P3 abort-JSON — T4 khuyến nghị
    không tính) + F-215-T4-6 (lock files của chính T4) — ghi để đối chiếu.
    W1b SẠCH theo quét mtime (0 file) nhưng có sự kiện nội dung.
  - (g) §14.2-214 KHÔNG bị viết lại trong đợt 215 (kiểm 16:2xZ: aggregate VẪN
    73.859 B / `de6942e7`) — không có sự kiện điền trong cửa như đợt 213.
  - (h) Chuỗi 0 lượt hợp lệ đứt ở #83 — chân yên của FULL PASS đợt 215 ĐỦ
    (1/1); các chân khác do T10/parent phán.
- **Script đã stage (md5 khớp bản làm việc trong round215-t4):**
  `apps/web/scripts/poll-wait-t4-215.sh`,
  `run-attempt-215.sh`, `run-analyzers-215.sh`,
  `distinct-seq-215.py`. `stats-215.py`, `median-chain-215.json`,
  `build-median-chain-215.py`, `windows-watcher-215.sh`,
  `distinct-seq-ledger-215-proposed-att3.json` KHÔNG stage — file làm việc
  trong `hidden_files/round215-t4/` (median-chain-215.json là danh sách đầy đủ
  55 median đã xác minh, xem §4; sổ đề xuất att3 là cơ sở đợt 216). Không stage
  lại probe/inner/check-classb/b.json (byte-identical với đợt 214 hoặc không
  đổi, trừ đổi số đợt trong inner). File paths xem
  `paths-loop/phase9-round215-t4-quiet.txt`.

## Phụ lục A — số liệu poll (stats-215.py)

- Instance 1-test (POLL_TEST=1 — preflight RIÊNG, xem F-213-T4-5): 1 poll,
  15:18:36Z, boot e8612c45; RAM 2.285 MB; load1<2 0/1, load5<2 0/1; gate0 T5=1;
  lock không=1; dpkg 1.510→1.510.
- Instance 2 (poller thật, KHÔNG có POLL_TEST): 42 poll, 15:18:52–15:57:10Z,
  boot e8612c45; RAM min 799 max 4.553, ≥1024 40/42, 500–1023 2/42, <500 0/42;
  load1<2 18/42, load5<2 3/42, blockers>0 5, apt>0 0; gate0 T5=42,
  T4-check-only=0; lock không=42; dpkg 1.510→1.510; chuỗi RAM<500 dài nhất 0 poll.
- Tổng poll thật: 43; RAM min 799 max 4.553; ≥1024 41/43; <500 0/43. Poll đủ
  load1<2 + load5<2 + RAM≥1024 đồng thời: 3/43 (#28 15:39:20Z, #32 15:45:48Z,
  #42 15:57:10Z — đúng 3 lần mở cửa).

## Verdict (đóng cờ)

- **Yên #83: 1/1 HỢP LỆ (attempt3: 20/20, exit 0, median 53,0 ms, LOP B 5/5).**
  Chuỗi 0 lượt hợp lệ ĐỨT (#81 0/1 → #82 0/1 → #83 1/1). Ngân sách 3/3.
- **P3' 59 → 60 lượt** (P1 259/264, P2 254/255, P3-A1 224/264,
  P3' 222/236 occ = 157/160 distinct-seq, P7 158/158). **Chuỗi median n=55,
  mean ~47,9** (gap 5 lượt lịch sử KHÔNG ĐỔI). Labellag (b) 0 occ GIỮ 0
  (đề xuất); lag5 0 event.
- **W1:** 4 sự kiện chờ parent phán (F-215-T4-1 P3 Chrome/W1a, F-215-T4-2 T2
  hole-recheck/W1b, F-215-T4-3 T2 ghi LIMITS/W1c, F-215-T4-4 T2 dir đổi/W1b);
  F-215-T4-5 (P3 abort-JSON) T4 khuyến nghị không tính; T9-215 chưa đóng
  (B2 #26 + live-check #34 xem LIMITS T9-215).
- **F-214-T4-3 hệ quả (i) đã áp dụng:** fail-closed đứng, không cập nhật chuỗi.
