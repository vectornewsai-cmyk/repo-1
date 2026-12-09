# PHASE9_ROUND214_T4_QUIET_LIMITS.md — T4 đợt 214 (yên #82 + hệ quả F-213-P4-1)

## §1. Verdict — ĐẠT 0/1: yên #82 KHÔNG có lượt nào HỢP LỆ (theo luật fail-closed)

- **Yên #82: 0/1 lượt hợp lệ.** Chỉ có 1 lượt hoàn thành 20/20 với exit 0
  (attempt1, W1a, boot #150): tickCost median **65,0 ms** (n=514) — KHÔNG HỢP LỆ
  (LOP B VI PHẠM B2 + median > 60). Attempt2 (W1b) wedged ở pass 17/20, exit 3;
  attempt3 (W1c) ghi đủ 20/20 pass nhưng exit 2 (PAGE-WEDGED sau pass 20) —
  cả hai KHÔNG TÍNH lượt theo luật đứng (chỉ quan sát), theo tiền lệ đợt 213.
- **Chuỗi 0 lượt hợp lệ LẬP LẠI LẦN THỨ 2:** #81 0/1 (đợt 213) → #82 0/1
  (đợt này). Lần hợp lệ gần nhất: #80 1/2 (đợt 212). Mẫu số 1 (không phải 2)
  vì chỉ 1 attempt hoàn thành 20/20 với exit 0 — theo ngân sách đã dùng là 0/3;
  theo lượt hoàn thành exit 0 là 0/1 (quy ước các đợt trước).
- **F-214-T4-3 (MỚI — attempt3: 20/20 pass NHƯNG exit 2):** attempt3 ghi đủ 20/20
  pass, tickCost median **57,0 ms** (n=519; hậu flip 57,0) ≤ 60 VÀ LOP B ĐẠT 5/5
  (load1 max 2,81; RAM min 1.100 MB) — NHƯNG probe exit 2 (PAGE-WEDGED sau pass 20,
  partial JSON cờ timeout, không chạy finalization bình thường). Hai cách đọc:
  (i) FAIL-CLOSED (luật đứng — poller eval_attempt + rule R của median-chain:
  exit==0 mới tính là lượt hoàn thành): attempt3 KHÔNG TÍNH lượt → yên #82 0/1.
  (ii) THỰC CHẤT (dữ liệu 20 pass đầy đủ, median + LOP B đều đạt): attempt3 LÀ
  lượt hợp lệ → yên #82 1/2, median-chain n=54 → 55 (thêm 57,0; mean 47,787 →
  ~47,6), P3' KHÔNG đổi (attempt3 có 0 (c2) seq nên không cộng được gì).
  T4 KHUYẾN NGHỊ (i) — probe tự báo exit 2, JSON ghi rõ là partial/timeout, và
  luật fail-closed là luật đứng (không đổi luật giữa chừng vì một lượt đẹp);
  NHƯNG ghi rõ (ii) để parent/T10 phán cuối. Nếu parent chọn (ii), median-chain
  và (m) phải cập nhật theo (xem §8).
- **Boot đo THỰC TẾ là #150 (73d18d5a), KHỚP §14.2-213(r).** Boot #149 (353ef3b3)
  chết ~10:33:17Z theo reboot #150 — TRƯỚC khi đợt 214 mở 1h02m. Cả 3 attempt đều
  chạy trên boot #150 (btime 10:33:17Z, epoch 1795948397; số hiệu #150 theo brief
  T4-214 — T01-214 survey, parent quyết). #149 sống ~2h00m52s (08:32:25Z →
  ~10:33:17Z). Không có reboot nào GIỮA đợt 214.
- **Ngân sách dùng 3/3.** Không có attempt nào bị reboot giết đợt này (khác 212).
- **Live-check #33: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — T9-214 chưa đóng lúc T4 đóng
  (12:2xZ); xem §5.
- **B2 #25: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — cùng lý do; xem §5.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` (không đổi suốt đợt — ổn định
  từ đợt 212).

## §2. Ba attempt (một boot #150)

| | att1 (KHÔNG HL) | att2 (wedged) | att3 (wedged sau pass 20) |
|---|---|---|---|
| Cửa (giờ NGOÀI, F-208-T10-12) | 12:01:54–12:05:31Z | 12:07:29–12:12:30Z | 12:12:54–12:15:59Z |
| Inner-end (tham chiếu) | 12:05:25Z (JSON 12:03:27Z) | 12:12:22Z (JSON 12:12:21Z) | 12:15:55Z (JSON 12:15:54Z) |
| Probe | 20/20, exit 0 | 17/20, exit 3 | 20/20 pass, exit 2 |
| tickCost median | **65,0 ms** (n=514; p90 90,0; max 163; min 28; hậu flip+2000ms 63,0) | 65,0 ms partial (n=440; hậu flip 67,0) | 57,0 ms (n=519; p90 88,0; max 169; min 28; hậu flip 57,0) — CHỈ QUAN SÁT |
| LOP B | **VI PHẠM** (B2) | ĐẠT 5/5 (partial — không tính) | ĐẠT 5/5 (không tính — exit≠0) |
| Sampler T4 | n=103, load1_max 5,43, RAM min 992 MB, load5 cuối 2,34 | n=144, load1_max 1,68, RAM min 856 MB, load5 cuối 1,37 | n=88, load1_max 2,81, RAM min 1.100 MB, load5 cuối 1,58 |
| JSON | 2.828.956 B | 2.475.683 B | 2.894.740 B |
| Kết quả | **KHÔNG HỢP LỆ** | KHÔNG TÍNH lượt | KHÔNG TÍNH lượt (xem F-214-T4-3) |

- LOP B chi tiết: att1: B1 ĐẠT (load5 cuối 2,34), **B2 VI PHẠM (load1 max 5,43
  > 4)**, B3/B4 ĐẠT (dpkg delta 0), B5 ĐẠT (RAM min 992 MB, 0 mẫu <500; 1/103 mẫu
  <1024 — cảnh báo). Att2: B1–B5 đều ĐẠT trên dữ liệu partial — nhưng attempt không
  hoàn thành 20/20 nên KHÔNG tính verdict (RAM min 856 MB, 25/144 mẫu <1024 —
  cảnh báo, không vi phạm). Att3: B1–B5 đều ĐẠT — KHÔNG tính verdict (exit 2).
- Att1 nhiễm tải tăng dần trong lượt: load1 lúc mở cửa 0,76 → max 5,43 (12:02:43Z,
  pass 7–9); 42/103 mẫu load1>4 (12:02:25–12:03:48Z); RAM avail giảm dần
  (pass 1 mean 1.316 MB → pass 20 mean ~1.066 MB). Perpass: median~load1 r=-0,05;
  median~RAM r=0,04 (chỉ mô tả — không kết luận nhân quả từ 1 lượt). Median att1
  65,0 ms CAO HƠN mọi lượt hợp lệ từ trước (max chuỗi xác minh 60,0 ms).
  NGUỒN TẢI CHƯA XÁC ĐỊNH ĐƯỢC CHẮC CHẮN (xem §7): ps-before/after không có tiến
  trình CPU nặng nào của luồng khác; 2 lệnh `find` đệ quy đang chạy xuyên cửa
  (pid 159250 từ 11:50Z trên /home/hatch + /var/log; pid 161735 từ 11:57Z trên
  /home/hatch/workspace — cả hai ở trạng thái D, chờ I/O) là nghi phạm chính
  nhưng KHÔNG chứng minh được; KHÔNG phải tsc của P4 (tsc P4 chạy cuối 11:40:51Z,
  trước cửa 21 phút — xem §8 F-213-P4-1).
- Att2 chạy trong cửa YÊN THẬT (load1 max 1,68, load1 per-pass ~0,5) nhưng vẫn
  wedged VÀ median partial vẫn 65,0 ms — tải thấp KHÔNG bảo đảm median thấp
  (cùng mẫu (o1)-209: tải ~1 không bảo đảm decode nhanh; ở đây tải ~0,5 không bảo
  đảm tickCost thấp). RAM att2 thấp dần (min 856 MB, 25/144 mẫu <1024) — có thể
  góp phần, không kết luận.
- Att3 (chỉ quan sát): per-pass median 39,5–71,0 (19 pass có dữ liệu); wallbands
  0–20k: 55,0 / 20–32k: 59,0 / 32–45k: 53,5 ms — đều dưới 60. Load1 per-pass
  2,5–2,8, RAM ~1.100 MB ổn định.
- Wallbands: att1 median theo band 58,0–75,5 ms (cao đều mọi band); att2 38,0–78,5
  (partial); att3 39,5–71,0.
- F6': att1 ĐÓNG (skiplatest pixel-verified trên WebKit: 71 tick skippedLatest=1
  hậu flip); att2 ĐÓNG (63 tick); att3 ĐÓNG (61 tick).
- F-214-T4-7 (probe lặng ~118 s sau output cuối — tiền lệ F-213-T4-7): att1 có
  khoảng lặng ~118 s giữa dòng log cuối của probe (JSON ghi xong 12:03:27Z) và
  lúc probe thoát (sampler dừng 12:05:25Z) — probe sống nhưng không ghi gì (nghi
  chờ MiniBrowser đóng). Att2/att3 wedged thoát ngay sau 3 fetch timeout (không
  có khoảng lặng). 20 pass + JSON của att1 đã xong TRƯỚC khoảng lặng nên không
  ảnh hưởng verdict; khoảng lặng KÉO DÀI cửa W1a thêm ~2 phút (biên quét chồng
  lấn rộng hơn — an toàn).

## §3. (c2) + P3' — GIỮ 59 lượt (không có lượt hợp lệ mới)

- (c2) coverage: att1 **1/1 COVERED, seq [358]**; att2 **0 seq** (không có flip
  seq — không phân tích được); att3 **0 seq** (labellag (c) n=0 — không có seq
  dù đủ 20 pass).
- Per-attempt (chỉ quan sát — att1 KHÔNG hợp lệ, att2/att3 wedged nên KHÔNG cộng dồn):
  att1: P1 YẾU (n=1, p=0,2580 — không đủ DEF §3); P3-A1 YẾU (p=0,2716);
  P3' stall-based ĐẠT 1/1 (seq 358, stall_truoc=3); P7 ĐÚNG (0 entry trễ ≥+1f;
  đối chứng 0/314). Att2: (c2) 0 seq — không tính P1/P3-A1/P7. Att3: (c2) 0 seq
  — không tính P1/P3-A1/P7 (dù median + LOP B đều đạt, xem F-214-T4-3).
- **P3' cộng dồn — GIỮ 59 lượt:** P1 254/258, P2 249/249, P3-A1 218/258, P3'
  216/230 occ = **154/157 distinct-seq**, P7 152/152 (bằng đợt 213 — không có
  lượt hợp lệ mới để cộng). Sổ đề xuất `distinct-seq-ledger-212-proposed-att2.json`
  (as_of 212, cum 154/157) VẪN LÀ cơ sở cho đợt 215; KHÔNG tạo sổ đề xuất mới
  đợt 214 (không có attempt hợp lệ). Sổ gốc `distinct-seq-ledger.json`
  (as-of-204, md5 290cd88c) KHÔNG sửa tại chỗ.
- Chuỗi median ĐÃ XÁC MINH n=54 (xem §4 / F-214-T4-8).

## §4. Chuỗi median + labellag/lag5

- **Chuỗi median ĐÃ XÁC MINH (F-214-T4-8):** n=54 lượt, mean **47,8** ms (47,787),
  min 39,0, max 60,0, **0 lượt vượt 60** — KHÔNG ĐỔI so với đợt 213 (không có lượt
  hợp lệ mới). Danh sách đầy đủ trong `round214-t4/median-chain-214.json` (150 attempt
  quét, +3 so với 147 đợt 213; strict-valid 43; verified_core 54, mean 47,787). Gap
  với 59 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Script `build-median-chain-214.py` đã sửa range quét tới đợt 214 (128–214) +
  ledger cơ sở 212-proposed + ghi chú gap (P3' 59 + 0 = 59; median 54 + 0 = 54).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (141: ledger 47,0 vs file
  gốc 48,0; 142: ledger 49,0 vs file gốc 47,0) — CÙNG 2 lệch đã biết từ đợt 212
  (ledger per_round.median_ms là median HẬU FLIP, xem F-213-T4-3 trong script —
  KHÔNG ĐỔI, không phải lỗi mới).
  NẾU parent chọn cách đọc (ii) cho attempt3 (F-214-T4-3): verified_core n=54 → 55
  (thêm median 57,0), mean 47,787 → ~47,6 — T4-215 chạy lại script với quy tắc mới;
  T4-214 KHÔNG tự đổi.
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match **0 occ ≥5f cả 3
  attempt** (att1: max 3f/4f; att2: max 3f/4f; att3: max 3f/4f). Chuỗi 0 occ GIỮ 0
  (đề xuất — T2-214 xác nhận).
- **Lag5: 0 event cả 3 attempt** (att1, att2, att3 đều 0 occurrence, 0 event).
  Guard flip=None (F-214-T4-2) đã KIỂM CHỨNG THẬT: chạy lag5.py trên JSON không-flip
  của attempt3 đợt 213 → exit 0, ghi graceful "KHONG CO FLIP — khong phan tich
  duoc" thay vì crash TypeError như trước. Guard KHÔNG kích hoạt trong đợt 214
  (cả 3 attempt đều có flip: wallMs 29190 / 28905 / 28486).

## §5. B2 #25 + live-check #33 — T9-214 CHƯA ĐÓNG (F-214-T4-9)

- **F-214-T4-9 (mới):** T9-214 chưa đóng lúc T4 đóng (12:2xZ) nên T4 KHÔNG trích số
  B2/live-check — xem LIMITS T9-214. Khác đợt 212 (daemon T9 chết theo reboot rồi
  chạy lại sau): daemon T9-214 đã chạy từ 11:39Z (thư mục repo-1/hidden_files/
  round214-t9 có b2watch/sampler/autotrigger; T4 thấy b2watch đang chạy) nên
  B2/live-check CÓ THỂ quan sát được đợt này, nhưng T4 không đo thay T9.
- Số liệu duy nhất cho B2 từ phía T4 là sampler T4 trong attempt (§2): att1
  load1_max 5,43 / att2 1,68 / att3 2,81. B2watch của T9 ghi 23 spike trong W1a
  (12:02:13Z load1 3,05 → 12:02:43Z 5,43 → 12:03:49Z 3,78), 0 spike trong W1b/W1c
  (theo nội dung log — đối chiếu sau khi T9-214 đóng). Không có spike count để
  đối chiếu với T9-214 từ phía T4.
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa (autotrigger là của T9;
  không có dòng trigger nào trong cửa từ phía T4). Chuỗi birefnet xem T9-214.

## §6. GST / apt / postboot — boot #150 (đường vá theo dõi cùng T56)

- **Boot #150:** GST là thư mục thật 269 plugin (kiểm 11:42Z — đếm trực tiếp
  /usr/lib/x86_64-linux-gnu/gstreamer-1.0). Mẫu "mất GST lúc mới boot" KHÔNG áp
  dụng cho #150 (giống #147/#148/#149).
- **Replay #150 ĐÃ CHẠY THẬT** (apt/history.log 52 Start-Date 10:35:01–10:37:31Z,
  End-Date cuối 10:37:32Z, os-intent replay-reset; dpkg.log mtime 10:37:32Z;
  T56-214 replay-watch-214.log ghi REPLAY_DONE boot=73d18d5a 11:39:12Z).
  **Đính chính F-213-T01-3 được GIỮ ĐÚNG:** replay #149 ĐÃ CHẠY THẬT (xem windows.md
  đợt 213 — không viết lại thành "chưa chạy" ở đây).
- **POSTBOOT #150 CÓ cờ** (round214-t56, PASS poll0 độc lập exit 0 lúc 11:39:12Z;
  replay-day-du: dpkg 1.510 dòng; cache 174 .deb; lists 39; cờ cũ 353ef3b3 lưu
  POSTBOOT_PASS-353ef3b3). Gate0 T4 dùng cờ T5 chính round214-t56 cho #150 từ
  poll #1 trở đi (khác đợt 213 — poll #1 đã có cờ T5, không cần check-only dự phòng).
- **dpkg.log: 1.510 → 1.510 dòng** (không đổi suốt đợt; delta 0 trong mọi cửa
  attempt đã đo). Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps
  exact-comm = 0).
- node v24.22.1; `npx vite` chạy được (VITE v6.4.5 ready) — như đợt 213.
- **RAM / balloon (quan sát):** att1 RAM avail giảm dần trong lượt (pass 1 mean
  1.316 MB → pass 20 mean ~1.066 MB; min 992 MB; 1/103 mẫu <1024 MB) — cùng mẫu
  balloon phồng đợt 211/212/213. Att2 RAM thấp (min 856 MB, 25/144 mẫu <1024).
  Att3 RAM ổn định ~1.100 MB (0 mẫu <1024). Không kết luận nguyên nhân (T9-214 giữ
  chuỗi E-247).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

- **Poll (stats-214.py, từ poll-test-214.log + poll-t4.log gốc):** tổng 33 poll thật
  (1 preflight riêng + 32 poller; preflight chạy RIÊNG rồi mới chạy poller thật
  KHÔNG có POLL_TEST — sửa F-213-T4-5), 11:41:16–12:12:53Z, boot 73d18d5a.
  RAM 1.199–2.614 MB (≥1024: 33/33; <500: 0/33); load1<2 17/32 (poller);
  load5<2 3/32 (poller); blockers>0 4; apt>0 0; gate0 T5=32 (poller, 100%);
  lock không=32; dpkg 1.510→1.510; chuỗi RAM<500 dài nhất 0 poll.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: **3/32** (#28 12:01:54Z — mở W1a;
  #31 12:07:29Z — mở W1b; #32 12:12:53Z — mở W1c).
  - **Chờ gate mở lần đầu: 20m27s** (11:41:27Z → 12:01:54Z, poll #1–#28): load1
    xuống <2 từ poll #14 (11:51:19Z, 1,99) nhưng load5 vẫn >2 tới poll #27
    (2,03) — chỉ khi load5 xuống 1,85 ở poll #28 cửa mới mở; giữa chừng 2 lần
    tải vọt (tsc cặp 11:46–11:48Z đẩy load1 lên 8,69; find quét + audio-probe
    đẩy load1 lên 6,75 lúc 11:55:07Z) làm load5 vọt lại 4–5.
  - **Chờ gate giữa att1 và att2: 1m30s** (12:05:59Z → 12:07:29Z, poll #29–#31).
  - **Chờ gate giữa att2 và att3: ~0** (poll #32 mở ngay 12:12:53Z, 23 s sau khi
    att2 đóng — gate đã mở sẵn).
- **Chồng lấn mtime trong cửa (phương pháp MỚI đợt này — F-214-T4-4):**
  `find <repo-1|hidden_files> -type f -newermt <mở> ! -newermt <đóng NGOÀI>`
  (repo-1 trừ node_modules/.git; hidden_files maxdepth 3, trừ round214-t4; lệnh
  quét ghi rõ tại đây để tái hiện được — khác đợt 213, lệnh quét không lưu trong
  chain-t4.log). Giờ NGOÀI cho biên cửa.
  - W1a (12:01:54–12:05:31Z): repo-1: **0 file**. hidden_files: **0 file** — SẠCH.
    (Không có lần viết aggregate nào trong cửa đợt này — §14.2-213 đã viết xong
    11:15Z, trước khi cửa mở; build-loop-log.md ghi cuối 11:50:40Z, trước cửa.)
  - W1b (12:07:29–12:12:30Z): repo-1: **0 file**. hidden_files: **1 file** —
    `round214-p3/driver-214.log` (mtime 12:09:10Z — P3 driver append listing `ls`;
    file log 489 B — xem F-214-T4-5).
  - W1c (12:12:54–12:15:59Z): repo-1: **0 file**. hidden_files: **0 file** — SẠCH.
  - `repo-1/W1-ACTIVE` không tồn tại sau đợt; `round214-t4/W1-ACTIVE` không tồn
    tại sau đợt. Khóa vite của chính T4: ACQUIRED 12:01:54Z (hold 217 s),
    12:07:29Z (hold 301 s), 12:12:54Z (hold 185 s) — đều của chính T4, KHÔNG phải
    chồng lấn luồng khác.
  - **Điểm mù của quét mtime (F-214-T4-4 — MỚI):** file log append liên tục
    (b2-spikes.log, ram-sampler.log của T9) có NỘI DUNG ghi trong cửa nhưng mtime
    đã trôi về sau cửa (b2-spikes.log mtime hiện 12:21:11Z) nên quét mtime hậu kiểm
    KHÔNG thấy chúng. Đối chiếu nội dung log có timestamp: b2-spikes.log 23 entry
    trong W1a (12:02:13–12:03:49Z), 0 trong W1b/W1c; ram-sampler.log 3 mẫu trong
    W1a, 6 mẫu trong W1b, 3 mẫu trong W1c (mỗi 60 s, lúc :32). Các file này là log
    daemon — MIỄN theo tiền lệ (p2), không tính vi phạm; ghi đầy đủ tại đây để
    T10 đối chiếu, không giấu trong quét mtime.
- **Phán vi phạm:** T4 ghi sự kiện, parent/T10 phán. Tiền lệ (p2): file evidence/log
  KHÔNG TÍNH VI PHẠM; (p1)-213: F-213-P4-1/F-213-T8-1/F-213-P1-1/F-213-T56-5 =
  VI PHẠM NHẸ.

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết duy nhất (theo đĩa lúc đo, kèm giờ):** aggregate-213 bản đọc
  **11:38Z** (59.278 B, md5 `c938be81`, §14.2-213 SẠCH lần thứ 15, tổng điền sẵn
  GIỮ 23) §14.1(r) + §13 + LIMITS T4-213. (q) ĐÚNG: T10-213 trước 208 → sau 209;
  parent-213 trước 210 → sau 211. Mọi trích md5/(q) trong LIMITS này đều ghi rõ
  "theo đĩa lúc đo (kèm giờ)" khi trích bản đọc lúc mở đợt.
- **F-213-P4-1 — HỆ QUẢ (phân tích đầy đủ trong round214-t4/f213-p4-1-analysis.md):**
  attempt1 #81 (median 89,5 ms) có bị nhiễu bởi tsc của P4 chạy trong W1a
  09:04:23–09:05:25Z không? Kết luận của T4-214:
  (a) **tsc CÓ ĐÓNG GÓP — bằng chứng định lượng mới, mạnh hơn r=-0,02:**
  chia 20 pass theo cửa tsc — pass 1–12 (trong cửa tsc, kết thúc 09:04:29–09:05:22Z)
  mean **97,5 ms** (median 97,2) vs pass 13–20 (sau khi tsc thoát) mean **78,6 ms**
  (median 78,0) — chênh **18,8 ms**. Sampler T4 (2 s, n=110): trước 09:05:25Z RAM
  mean 655 MB (min 369); từ 09:05:25Z RAM mean 1.567 MB (min 1.126) — RAM nhảy
  +912 MB đúng 1 s sau khi tsc thoát (12:05:26Z vượt 1.300 lần đầu); cả 5 mẫu
  RAM<500 MB (09:05:03–09:05:12Z) đều trong cửa tsc. r=-0,02 (median~load1) không
  phản bác được vì load1 là trung bình 1 phút, tăng đơn điệu suốt lượt trong khi
  median pass giảm ở nửa sau — con số này không đo được bước on/off của tsc.
  (b) **tsc KHÔNG ĐỔI ĐƯỢC VERDICT:** pass 13–20 (sau tsc) vẫn mean 78,6 ms —
  tất cả >60 trừ pass 17 (=60,0); median tổng không có tsc vẫn ~80 ms >60.
  load1 max 5,31 xảy ra **09:05:57Z — SAU khi tsc thoát 32 s** (grep 90434 + vòng
  đợi W1 giữ tải cao) → B2 VI PHẠM không phụ thuộc tsc.
  (c) **Mức độ: GIỮ NHẸ** theo phán (p1)-213 của parent — vi phạm là thật, đóng góp
  có thật nhưng không quyết định verdict. Không nâng, không hạ.
  (d) **Đính chính hồ sơ (2 điểm):** (1) chỉ **1** grep đệ quy (pid 90434,
  `grep -rl 2a4cc7a0|dd5c493f`, bắt đầu ~09:05:06Z) chồng lấn attempt1/W1a —
  pid 92540 (`grep -rl 353ef3b3`) bắt đầu ~09:08:52Z, SAU khi W1a đóng 09:08:05Z
  (F-213-T4-1 ghi "2 grep" là chưa chính xác về thời gian); (2) quét mtime W1a
  của T4-213 KHÔNG liệt kê `tsc213.log` (0 byte, mtime 09:05:25.214Z, trong W1a)
  — thiếu sót phương pháp quét (lệnh quét không lưu trong chain-t4.log nên không
  tái hiện được lý do); quét đợt 214 đã khắc phục (find -newermt + bao gồm
  scratch/, lệnh ghi rõ §7).
  (e) **Bằng chứng đợt 214:** P4-214 KHÔNG lặp lại mẫu này — tsc214-fromroot.log
  mtime 11:40:51Z (0 byte), tsc chạy TRƯỚC khi poller T4-214 mở (11:41:27Z);
  quét mtime cả 3 cửa: 0 file của P4 bị sửa trong cửa. Tải làm attempt1 #82
  không hợp lệ KHÔNG đến từ tsc P4 (không có tiến trình tsc nào trong
  ps-before/after attempt1).
- **F-214-T4-1 (mới — MẪU KIỂM NHIỄM CHÉO CŨ):** t4-attempt-inner.sh đợt 213 vẫn
  dùng mẫu `round210-*` (tồn kho từ đợt 210) nên không phát hiện được file
  round213-* của luồng khác sửa trong cửa sổ. Đợt 214 đổi thành `round214-*` cho
  đúng mục đích (phát hiện nhiễm chéo từ luồng khác trong cửa sổ attempt). Kiểm
  tra đợt này: 0 file round214-* nào (ngoài round214-t4) bị sửa trong cửa sổ
  attempt (xem chain-t4.log — dòng "-- round214-* files modified..." trống cả 3
  attempt). Chỉ là kiểm tra thông tin, không ảnh hưởng verdict.
- **F-214-T4-2 (mới — SỬA F-213-T4-4, ĐÃ KIỂM CHỨNG):** analyze-t4-lag5.py thêm
  guard flip=None (ghi graceful "KHONG CO FLIP — khong phan tich duoc", exit 0).
  Kiểm chứng thật: chạy trên JSON không-flip của attempt3 đợt 213 → exit 0,
  không crash TypeError như trước. Guard KHÔNG kích hoạt trong đợt 214 (cả 3
  attempt đều có flip).
- **F-214-T4-3 (mới — ATTEMPT3: 20/20 PASS NHƯNG EXIT 2):** xem §1. T4 khuyến nghị
  cách đọc (i) fail-closed (0/1, không tính lượt) — parent/T10 phán cuối. Nếu
  parent chọn (ii): yên #82 = 1/2; median-chain n=54 → 55 (thêm 57,0); P3' GIỮ 59
  (attempt3 0 (c2) seq); (m) #150 FINAL của T2-214 phải tính lại theo (ii).
- **F-214-T4-4 (mới — ĐIỂM MÙ QUÉT MTIME):** xem §7. File log append liên tục có
  nội dung trong cửa nhưng mtime trôi về sau cửa → quét mtime hậu kiểm không thấy.
  Các đợt sau: đối chiếu thêm nội dung log có timestamp (như T4-214 đã làm với
  b2-spikes.log/ram-sampler.log), không chỉ dựa vào mtime.
- **F-214-T4-5 (mới — P3 GHI LOG TRONG W1b):** round214-p3/driver-214.log mtime
  12:09:10Z trong W1b (12:07:29–12:12:30Z) — P3 driver append listing `ls`
  (489 B). File log/evidence — theo tiền lệ (p2) KHÔNG TÍNH VI PHẠM; parent phán
  riêng (P3-213 sạch W1 0 lần ghi; đợt này 1 lần ghi log).
- **F-214-T4-6 (mới — WEDGED TIẾP DIỄN):** attempt2 wedged 17/20 (exit 3,
  writePartial c2DrawLog TIMEOUT 30 s sau pass 17 rồi CA 3 FETCH TIMEOUT — cùng
  chữ ký F-213-T4-2) + attempt3 PAGE-WEDGED sau pass 20 (exit 2). Đợt 213 có 2
  wedged; đợt 214 có 1 wedged + 1 page-wedged sau pass 20 — 3/6 attempt gần nhất
  wedged ở dạng nào đó. Wedged KHÔNG liên quan chồng lấn W1 (W1b chỉ 1 file log;
  W1c SẠCH) — lỗi trang, xem §2.
- **F-214-T4-7 (mới — PROBE LẶNG ~118 s, LẶP LẠI):** att1 lặng ~118 s giữa JSON
  ghi xong (12:03:27Z) và probe thoát (12:05:25Z) — cùng mẫu F-213-T4-7 (~120 s).
  Không ảnh hưởng verdict; kéo dài cửa W1a thêm ~2 phút.
- **F-214-T4-8 (mới — CHUỖI MEDIAN n=54 KHÔNG ĐỔI):** xem §4. Gap 5 lượt so với
  59 lượt P3' KHÔNG ĐỔI (F-211-T4-2).
- **F-214-T4-9 (mới — T9-214 CHƯA ĐÓNG):** xem §5.
- **F-214-T4-10 (mới — CHỜ GATE 20m27s + 2 LẦN TẢI VỌT):** chờ gate mở lần đầu
  20m27s (poll #1–#28); giữa chừng tsc cặp 11:46–11:48Z (2 tiến trình, ~48% CPU
  mỗi) + find quét + audio-probe đẩy load1 lên 8,69 rồi 6,75, làm load5 vọt lại
  4–5. Tổng thời gian đo 11:41Z → 12:16Z (35 phút) cho 3 attempt, trong đó ~22
  phút là chờ gate. Không vi phạm luật nào — ghi để T10 thấy chi phí chờ gate
  khi tải cao (tương tự F-213-T4-11).
- **Hệ quả cho T10/parent:**
  - (a) Yên #82 0/1 HỢP LỆ theo luật fail-closed (attempt1 65,0 ms KHÔNG HỢP LỆ;
    attempt2 wedged 17/20; attempt3 20/20 pass nhưng exit 2 — xem F-214-T4-3).
    Chuỗi 0 lượt hợp lệ LẬP LẠI LẦN THỨ 2 (#81 0/1 → #82 0/1). Theo ngân sách đã
    dùng: 0/3. Nếu parent chọn cách đọc (ii) cho attempt3: yên #82 = 1/2.
  - (b) P3' GIỮ 59 lượt theo §3; sổ distinct-seq đề xuất att2-đợt-212 VẪN là cơ
    sở đợt 215; chuỗi median xác minh n=54 (mean 47,8).
  - (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 0 event (cả 3 attempt).
  - (d) T9-214 cần xác nhận B2 #25 + live-check #33 + chuỗi birefnet.
  - (e) F-213-P4-1: kết luận đầy đủ ở trên — mức NHẸ đứng; 2 đính chính hồ sơ
    (1 grep, không phải 2; quét mtime 213 bỏ sót tsc213.log).
  - (f) W1: F-214-T4-5 (P3 driver-214.log trong W1b) + log daemon T9 trong các cửa
    (miễn theo (p2)) — parent phán. W1a/W1c SẠCH theo quét mtime (0 file).
  - (g) §14.2-213 KHÔNG bị viết lại trong đợt 214 (kiểm 12:22Z: aggregate VẪN
    59.278 B / `c938be81`) — không có sự kiện điền trong cửa như đợt 213.
  - (h) Đề xuất backup attempt (F-213-T4-9): giữ quy tắc không-tính + khởi động
    lại poller/watcher ≤5 phút sau reboot + phân tích partial observation-only —
    đợt 214 KHÔNG có reboot nên chưa kiểm chứng bằng thực nghiệm; attempt3 cho
    thấy partial 20/20 pass CÓ giá trị quan sát (median 57,0) dù không tính verdict.
- **Script đã stage (md5 khớp bản làm việc trong round214-t4):**
  `apps/web/scripts/poll-wait-t4-214.sh` (3981b1f4),
  `run-attempt-214.sh` (2fb21a72), `run-analyzers-214.sh` (38ee970e),
  `distinct-seq-214.py` (794bf6f3). `stats-214.py`, `median-chain-214.json`,
  `build-median-chain-214.py`, `windows-watcher-214.sh`, `f213-p4-1-analysis.md`
  KHÔNG stage — file làm việc trong `hidden_files/round214-t4/` (median-chain-214.json
  là danh sách đầy đủ 54 median đã xác minh, xem §4). Không stage lại probe/inner/
  check-classb/b.json (byte-identical với đợt 213 hoặc không đổi). File paths xem
  `paths-loop/phase9-round214-t4-quiet.txt`.

## Phụ lục A — số liệu poll (stats-214.py)

- Instance 1-test (POLL_TEST=1 — preflight RIÊNG, xem F-213-T4-5): 1 poll,
  11:41:16Z, boot 73d18d5a; RAM 1.722 MB; load1<2 0/1, load5<2 0/1; gate0 T5=1;
  lock không=1; dpkg 1.510→1.510.
- Instance 2 (poller thật, KHÔNG có POLL_TEST): 32 poll, 11:41:27–12:12:53Z,
  boot 73d18d5a; RAM min 1.199 max 2.614, ≥1024 32/32, 500–1023 0/32, <500 0/32;
  load1<2 17/32, load5<2 3/32, blockers>0 4, apt>0 0; gate0 T5=32,
  T4-check-only=0; lock không=32; dpkg 1.510→1.510; chuỗi RAM<500 dài nhất 0 poll.
- Tổng poll thật: 33; RAM min 1.199 max 2.614; ≥1024 33/33; <500 0/33. Poll đủ
  load1<2 + load5<2 + RAM≥1024 đồng thời: 3/33 (#28 12:01:54Z, #31 12:07:29Z,
  #32 12:12:53Z — đúng 3 lần mở cửa).
