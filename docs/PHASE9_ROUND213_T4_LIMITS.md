# PHASE9_ROUND213_T4_QUIET_LIMITS.md — T4 đợt 213 (yên #81 + live-check #32)

## §1. Verdict — ĐẠT 0/1: yên #81 KHÔNG có lượt nào HỢP LỆ

- **Yên #81: 0/1 lượt hợp lệ.** Chỉ có 1 lượt hoàn thành 20/20 (attempt1, W1a,
  boot #149): tickCost median **89,5 ms** (n=400) — KHÔNG HỢP LỆ (LOP B VI PHẠM
  B1/B2/B5 + median > 60). Attempt2 (W1b) wedged ở pass 12/20; attempt3 (W1c)
  wedged ở pass 3/20 — cả hai KHÔNG TÍNH lượt (chỉ quan sát), theo tiền lệ
  đợt 212.
- **Chuỗi 0 lượt hợp lệ LẬP LẠI (1 đợt):** #80 1/2 hợp lệ (đợt 212) → #81 0 lượt
  hợp lệ. Mẫu số 1 (không phải 2) vì chỉ 1 attempt hoàn thành 20/20 — T10 đối
  chiếu cách đếm: theo ngân sách đã dùng là 0/3; theo lượt hoàn thành là 0/1
  (quy ước các đợt trước: mẫu số = số lượt hoàn thành 20/20).
- **Boot đo THỰC TẾ là #149 (353ef3b3), KHÔNG PHẢI #148 như §14.1(r)-212 ghi.**
  Boot #148 (3e3dcf3d) chết ~08:32:25Z theo reboot #149 — TRƯỚC khi đợt 213 mở
  3m26s (cùng mẫu đợt 210/211/212: boot brief chết trước/sát lúc đo, boot đo
  thực tế là boot mới). Cả 3 attempt đều chạy trên boot #149 (btime 08:32:25Z,
  epoch 1795941145; số hiệu #149 theo brief T4-213 — T01-213 survey, parent quyết).
  #148 sống ~2h00m48s (06:31:37Z → ~08:32:25Z). Không có reboot nào GIỮA đợt 213.
- **Ngân sách dùng 3/3.** Không có attempt nào bị reboot giết đợt này (khác 212).
- **Live-check #32: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — T9-213 chưa đóng lúc T4 đóng
  (09:4xZ); xem §5.
- **B2 #24: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — cùng lý do; xem §5.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` (không đổi suốt đợt — xem
  F-213-T4-11; ổn định từ đợt 212).

## §2. Ba attempt (một boot #149)

| | att1 (KHÔNG HL) | att2 (wedged) | att3 (wedged) |
|---|---|---|---|
| Cửa (giờ NGOÀI, F-208-T10-12) | 09:04:06–09:08:05Z | 09:30:33–09:33:09Z | 09:33:32–09:35:32Z |
| Inner-end (tham chiếu) | 09:07:53Z (JSON 09:05:55Z) | 09:33:03Z (JSON 09:33:02Z) | 09:35:29Z (JSON 09:35:28Z) |
| Probe | 20/20, exit 0 | 12/20, exit 2 | 3/20, exit 2 |
| tickCost median | **89,5 ms** (n=400; p90 118,1; max 281; min 29; hậu flip+2000ms 88,0) | 59,0 ms partial (n=268; hậu flip 60,0) | 60,5 ms partial (n=52; KHÔNG CÓ FLIP) |
| LOP B | **VI PHẠM** (B1/B2/B5) | DAT 5/5 (partial — không tính) | DAT 5/5 (partial — không tính) |
| Sampler T4 | n=110, load1_max 5,31, RAM min 369 MB, load5 cuối 2,76 | n=74, load1_max 2,06, RAM min 1.380 MB, load5 cuối 1,64 | n=57, load1_max 1,70, RAM min 1.934 MB, load5 cuối 1,44 |
| JSON | 2.331.998 B | 1.738.030 B | 392.609 B |
| Kết quả | **KHÔNG HỢP LỆ** | KHÔNG TÍNH lượt | KHÔNG TÍNH lượt |

- LOP B chi tiết: att1: B1 VI PHẠM (load5 cuối 2,76 > 2,5), **B2 VI PHẠM
  (load1 max 5,31 > 4)**, B3/B4 ĐẠT (dpkg delta 0), **B5 VI PHẠM (RAM min
  369 MB, 5 mẫu <500 MB)**. Att2: B1–B5 đều ĐẠT trên dữ liệu partial — nhưng
  attempt không hoàn thành 20/20 nên KHÔNG tính verdict. Att3: B1–B5 đều ĐẠT
  trên dữ liệu partial — KHÔNG tính verdict.
- Att1 nhiễm tải tăng dần trong lượt: load1 lúc mở cửa 1,47 → max 5,31 (pass 17–20
  mean 4,18–4,73); RAM avail giảm dần (pass 1 mean 784 MB → pass 20 mean ~1.177 MB
  sau khi hồi; min 369 MB). Perpass: median~load1 r=-0,02; median~RAM r=-0,87
  (chỉ mô tả — load1 là trung bình 1 phút nên biến thiên chậm; không kết luận
  nhân quả từ 1 lượt). Median att1 89,5 ms CAO HƠN HẲN mọi lượt hợp lệ từ trước
  (max chuỗi xác minh 60,0 ms) — phù hợp với tải cao, nhưng tương quan yếu
  (r=-0,02) nên không quy hết cho tải.
- Wallbands: att1 median theo band 79,5–105,5 ms (cao đều mọi band, không có band
  bất thường); att2 59,5 ms band đầu; att3 chỉ 1 band (0–20k) 60,5 ms.
- F6': att1 ĐÓNG (skiplatest pixel-verified trên WebKit: 70 tick skippedLatest=1
  hậu flip); att2 ĐÓNG (31 tick, vừa đủ bar >=30); att3 KHÔNG ĐÁNH GIÁ ĐƯỢC
  (không flip).
- F-213-T4-7 (probe lặng ~120 s sau output cuối — tiền lệ F-212-T4-7): att1 có
  khoảng lặng ~120 s giữa dòng log cuối của probe (JSON ghi xong 09:05:55Z) và
  lúc probe thoát (sampler dừng 09:07:53Z) — probe sống nhưng không ghi gì (nghi
  chờ MiniBrowser đóng). Att2/att3 wedged thoát ngay sau 3 fetch timeout (không
  có khoảng lặng). 20 pass + JSON của att1 đã xong TRƯỚC khoảng lặng nên không
  ảnh hưởng verdict; khoảng lặng KÉO DÀI cửa W1a thêm ~2 phút (biên quét chồng
  lấn rộng hơn — an toàn).

## §3. (c2) + P3' — GIỮ 59 lượt (không có lượt hợp lệ mới)

- (c2) coverage: att1 **1/1 COVERED, seq [289]**; att2 **1/1 COVERED, seq [198]**;
  att3 **0 seq** (không có flip — không phân tích được).
- Per-attempt (chỉ quan sát — att1 KHÔNG hợp lệ, att2/att3 wedged nên KHÔNG cộng dồn):
  att1: P1 YẾU (n=1, p=0,4556 — không đủ DEF §3); P3-A1 YẾU (p=0,3441);
  P3' stall-based ĐẠT 1/1 (stall trước 5); P7 ĐÚNG (0 entry trễ ≥+1f; đối chứng
  0/306). Att2: P1 YẾU (n=1, p=0,1951); P3-A1 YẾU (p=0,3033); P3' ĐẠT 1/1
  (stall 4); P7 ĐÚNG. Att3: (c2) 0 seq — không tính P1/P3-A1/P7.
- **P3' cộng dồn — GIỮ 59 lượt:** P1 254/258, P2 249/249, P3-A1 218/258, P3'
  216/230 occ = **154/157 distinct-seq**, P7 152/152 (bằng đợt 212 — không có
  lượt hợp lệ mới để cộng). Sổ đề xuất `distinct-seq-ledger-212-proposed-att2.json`
  (as_of 212, cum 154/157) VẪN LÀ cơ sở cho đợt 214; KHÔNG tạo sổ đề xuất mới
  đợt 213 (không có attempt hợp lệ). Sổ gốc `distinct-seq-ledger.json`
  (as-of-204, md5 290cd88c) KHÔNG sửa tại chỗ.
- Chuỗi median ĐÃ XÁC MINH n=54 (xem §4 / F-213-T4-12).

## §4. Chuỗi median + labellag/lag5

- **Chuỗi median ĐÃ XÁC MINH (F-213-T4-12):** n=54 lượt, mean **47,8** ms, min 39,0,
  max 60,0, **0 lượt vượt 60** — KHÔNG ĐỔI so với đợt 212 (không có lượt hợp lệ
  mới). Danh sách đầy đủ trong `round213-t4/median-chain-213.json` (147 attempt
  quét; strict-valid 43; verified_core 54, mean 47,787). Gap với 59 lượt P3' vẫn
  là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI). Script
  `build-median-chain-213.py` đã sửa range quét tới đợt 213 + ledger cơ sở
  212-proposed + ghi chú gap (P3' 59 + 0 = 59; median 54 + 0 = 54).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (141: ledger 47,0 vs file
  gốc 48,0; 142: ledger 49,0 vs file gốc 47,0) — CÙNG 2 lệch đã biết từ đợt 212
  (ledger per_round.median_ms là median HẬU FLIP, xem F-213-T4-3 trong script —
  KHÔNG ĐỔI, không phải lỗi mới).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match **0 occ ≥5f cả 2
  attempt đã phân tích được** (att1: max 3f/4f; att2: max 3f/4f; att3 KHÔNG phân
  tích được vì không flip). Chuỗi 0 occ GIỮ 0 (đề xuất — T2-213 xác nhận).
- **Lag5: 0 event cả 2 attempt đã phân tích được** (att1, att2 đều 0 occurrence,
  0 event; att3 KHÔNG CÓ FILE lag5 — analyzer crash khi không có flip, xem
  F-213-T4-4). Không có lag5 mới đợt 213.

## §5. B2 #24 + live-check #32 — T9-213 CHƯA ĐÓNG (F-213-T4-8)

- **F-213-T4-8 (mới):** T9-213 chưa đóng lúc T4 đóng (09:4xZ) nên T4 KHÔNG trích số
  B2/live-check — xem LIMITS T9-213. Khác đợt 212 (daemon T9 chết theo reboot rồi
  chạy lại sau): daemon T9-213 đã chạy lại sau reboot #149 (thư mục round213-t9 có
  b2watch/sampler/autotrigger; `b2-spikes.log` ghi trong cửa — T4 thấy b2watch
  đang chạy lúc 09:19Z) nên B2/live-check CÓ THỂ quan sát được đợt này, nhưng T4
  không đo thay T9.
- Số liệu duy nhất cho B2 từ phía T4 là sampler T4 trong attempt (§2): att1
  load1_max 5,31 / att2 2,06 / att3 1,70. Không có spike count để đối chiếu với
  T9-213.
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa (autotrigger là của T9;
  không có dòng trigger nào trong cửa từ phía T4). Chuỗi birefnet xem T9-213.

## §6. GST / apt / postboot — boot #149 (đường vá theo dõi cùng T56)

- **Boot #149:** GST là thư mục thật 269 plugin (kiểm 09:00Z + postboot check-only
  PASS lúc mở đợt — isomp4 + libav đủ). Mẫu "mất GST lúc mới boot" KHÔNG áp
  dụng cho #149 (giống #147/#148).
- **POSTBOOT #149 CÓ cờ** (round213-t56, PASS poll0 độc lập exit 0 lúc 09:09:30Z;
  replay-day-du: dpkg 1.510 dòng; cache 174 .deb; lists 37; cờ cũ 3e3dcf3d lưu
  POSTBOOT_PASS-3e3dcf3d). Gate0 T4 dùng cờ T5 chính round213-t56 cho #149 từ
  poll #2 trở đi (poll #1 lúc 09:04:06Z còn dùng check-only dự phòng của T4 vì
  T56-213 chưa ghi cờ — xem §7).
- **dpkg.log: 1.510 → 1.510 dòng** (không đổi suốt đợt; delta 0 trong mọi cửa
  attempt đã đo). Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps
  exact-comm = 0).
- node v24.22.1; `npx vite` chạy được (VITE v6.4.5 ready) — như đợt 212.
- **RAM / balloon (quan sát):** att1 RAM avail giảm dần trong lượt (pass 1 mean
  784 MB → pass 20 mean ~1.177 MB sau khi hồi; min 369 MB; 37/110 mẫu <1024 MB)
  — cùng mẫu balloon phồng đợt 211/212. Att2 RAM ổn định cao (min 1.380 MB,
  0 mẫu <1024). Att3 RAM ổn định cao (min 1.934 MB, 0 mẫu <1024). Không kết luận
  nguyên nhân (T9-213 giữ chuỗi E-247).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

- **Poll (stats-213.py, từ poll-test-213.log + poll-t4.log gốc):** tổng 32 poll thật
  (1 instance duy nhất — xem F-213-T4-5), 09:04:06–09:33:32Z, boot 353ef3b3.
  RAM 1.107–3.038 MB (≥1024: 32/32; <500: 0/32); load1<2 10/32; load5<2 3/32;
  blockers>0 0; apt>0 0; gate0 T5=29, T4-check-only=3; lock không=32; dpkg
  1.510→1.510; chuỗi RAM<500 dài nhất 0 poll.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: **3/32** (#1 09:04:06Z — mở W1a;
  #31 09:30:33Z — mở W1b; #32 09:33:32Z — mở W1c).
  - **Chờ gate giữa att1 và att2: 21m52s** (09:08:41Z → 09:30:33Z, poll #2–#30):
    load1 xuống <2 từ poll #22 (09:23:47Z, 1,54) nhưng load5 vẫn >2 tới poll #30
    (2,05) — chỉ khi load5 xuống 1,79 ở poll #31 cửa mới mở (xem F-213-T4-11).
- **Chồng lấn mtime trong cửa (quét find, trừ round213-t4; giờ NGOÀI) + kiểm ps-before/after:**
  - W1a (09:04:06–09:08:05Z): repo-1: **3 file** — `docs/PHASE9_ROUND212_LIMITS.md`
    (aggregate-212 BỊ VIẾT LẠI 09:04:35Z — xem F-213-T4-6) + **T8** 2 file
    (`repo-1/hidden_files/round213-t8/wait-t4-t5-213t8.sh` +
    `wait-t4-t5-213t8-late.sh`, mtime 09:04:13Z). hidden_files: **4 file** —
    `build-loop-log.md` (09:05:22Z) + `round212-parent-verify/my142-212.md`
    (09:04:18Z — bản nháp §14.2-212) + **T56** 2 file (`round213-t56/
    gen-watcher-213.py` 09:06:05Z + `replay-watch-213.sh` 09:06:16Z).
  - W1b (09:30:33–09:33:09Z): repo-1: **0 file**. hidden_files: **0 file** — SẠCH.
  - W1c (09:33:32–09:35:32Z): repo-1: **0 file**. hidden_files: **1 file** —
    `build-loop-log.md` (mtime 09:35:04Z).
  - `repo-1/W1-ACTIVE` không tồn tại sau đợt. `round213-*` khác: 0 file đổi trong
    cửa ngoài các file trên. Khóa vite của chính T4: ACQUIRED 09:04:06Z (hold
    239 s), 09:30:33Z (hold 156 s), 09:33:32Z (hold 120 s) — đều của chính T4,
    KHÔNG phải chồng lấn luồng khác.
- **Phán vi phạm:** T4 ghi sự kiện, parent/T10 phán. Tiền lệ (p2)-209: P3 longA
  KHÔNG TÍNH VI PHẠM; (p1)-211/(p1)-212: F-211-P3-1/F-212-P3-1 = VI PHẠM NHẸ.
  T4 lưu ý: att1 (89,5 ms, KHÔNG HỢP LỆ) chạy đúng lúc aggregate-212 bị viết lại
  + my142-212 + T56 setup + T8 wait-script + build-loop-log trong W1a — và B2
  VI PHẠM với load1 tăng dần; att2/att3 chạy lúc W1b SẠCH / W1c chỉ 1 file log
  nhưng đều wedged (không liên quan chồng lấn — wedged là lỗi trang, xem §8).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết duy nhất (theo đĩa lúc đo, kèm giờ):** aggregate-212 bản đọc
  **09:00Z** (70.669 B, md5 `742eb32b66cc70973cfa698056fd1307`, §14.2 TRỐNG lúc
  đó) §14.1(r) + §13 + LIMITS T4-212. (q) ĐÚNG: T10-212 trước 204 → sau 205;
  parent-212 trước 206 → sau 207 (brief T4-213 đã đính chính; T10-212 dùng chuỗi
  này). Mọi trích md5/(q) trong LIMITS này đều ghi rõ "theo đĩa lúc đo (kèm giờ)"
  khi trích bản đọc lúc mở đợt.
- **F-213-T4-1 (mới — ATTEMPT1 NHIỄM TẢI):** att1 mở cửa lúc load1 1,47 / load5
  1,26 / RAM 1.111 MB (gate vừa đủ) nhưng tải leo thang trong lượt: load1 max
  5,31 (pass 17–20 mean 4,18–4,73), load5 cuối 2,76, RAM min 369 MB (5 mẫu
  <500). Nguồn tải theo ps-before/after: 2 grep quét đệ quy của luồng khác
  (pid 90434 `grep -rl 2a4cc7a0|dd5c493f` + pid 92540 `grep -rl 353ef3b3` trên
  toàn bộ hidden_files — chạy 13:54 / 10:08 phút lúc T4 kiểm 09:19Z, ~12–19%
  CPU mỗi tiến trình) + các vòng đợi W1 của luồng khác (sleep-loop kiểm
  W1-ACTIVE). Median 89,5 ms cao nhất kể từ khi chuỗi median được xác minh
  (max 60,0) — nhưng tương quan median~load1 r=-0,02 nên KHÔNG quy hết cho tải.
- **F-213-T4-2 (mới — WEDGED 2 LẦN LIÊN TIẾP):** att2 wedged ở pass 12/20, att3
  wedged ở pass 3/20 — cùng chữ ký đợt 212 (writePartial c2DrawLog TIMEOUT sau
  30.000 ms rồi CA 3 FETCH ĐỀU TIMEOUT — trang wedged, vòng pass tự thoát sau
  khi ghi partial JSON). Lần đầu 2 attempt wedged liên tiếp trong một đợt (212:
  1 wedged + 1 reboot-killed; 210: 1 wedged). Att3 wedged SỚM (pass 3, trước
  flip pass 5) nên không có flip — mọi analyzer hậu-flip đều không chạy được.
  Wedged KHÔNG liên quan chồng lấn W1 (W1b SẠCH, W1c chỉ 1 file log).
- **F-213-T4-3 (mới — WATCHER KHỞI ĐỘNG MUỘN):** watcher-213 khởi động 09:05Z,
  SAU khi W1a đã mở 09:04:06Z (poller chạy ngay từ poll test #1 vì gate mở ngay
  — xem F-213-T4-5) nên ghi mở W1a 09:06:00Z thay vì 09:04:06Z. Đã đính chính về
  09:04:06Z theo chain-t4.log trong windows.md. W1b/W1c watcher ghi đúng
  (±3–5 s so với chain — sai số chấp nhận được, đã ghi cả hai số).
- **F-213-T4-4 (mới — ANALYZER lag5 CRASH KHI KHÔNG CÓ FLIP):** att3 không có
  flip (wallMs null) → `analyze-t4-lag5.py` ném `TypeError: unsupported operand
  for +: 'NoneType' and 'int'` (dòng 61) và KHÔNG tạo file
  `analyze-t4-attempt3-353ef3b3-lag5.txt`. Labellag/skiplatest/p1p3p7 xử lý
  gracefully ("KHONG CO FLIP — khong phan tich duoc"). Lỗi có từ trước trong
  script (không guard flip=None) — T4-214 sửa lag5.py guard flip None.
- **F-213-T4-5 (mới — POLL_TEST RÒ VÀO LƯỢT THẬT):** poller chạy với
  `POLL_TEST=1` (cờ preflight) — gate mở ngay ở poll #1 nên poller chạy luôn
  attempt thật thay vì thoát 7 sau 1 poll (đúng thiết kế F-155-T4-1: chỉ thoát
  7 khi gate CHƯA mở). Hệ quả: toàn bộ 32 poll ghi vào `poll-test-213.log`
  thay vì `poll-t4.log` (poll-t4.log chỉ có 5 dòng tee). Không mất số liệu:
  `stats-213.py` đọc CẢ HAI log (thiết kế từ đợt 155). T4-214: chạy preflight
  test poll RIÊNG rồi mới chạy poller thật KHÔNG có POLL_TEST.
- **F-213-T4-6 (mới — §14.2-212 ĐƯỢC ĐIỀN TRONG CỬA W1a, điều phối/T10 xác minh):**
  aggregate-212 bị viết lại **09:04:35Z: 70.669 B md5 `742eb32b` → 86.037 B
  md5 `2c5e9a1e`** — 29 s SAU khi W1a mở (09:04:06Z). Bản nháp
  `round212-parent-verify/my142-212.md` (15.450 B) ghi 09:04:18Z (12 s sau khi
  cửa mở); script `vv212-count.py` + `vv212-xcheck2.sh` tạo 09:03:04Z (TRƯỚC
  khi cửa mở). §14.2 nay ghi "(parent viết trực tiếp, lượt handoff 15:51 +07
  29/11/2026, run 223 TIMEOUT)" và phán "§14.2-212 SẠCH — lần sạch thứ mười
  bốn; tổng điền sẵn GIỮ 23; parent-212 = 207". T4 GHI NHẬN SỐ ĐO TRÊN ĐĨA,
  KHÔNG chọn phe, KHÔNG "khôi phục" aggregate, KHÔNG sửa MEMORY.md/AGENTS.md;
  T4 KHÔNG chạy /tmp/vv212-* (script lượt parent — tác giả đang tranh chấp;
  brief cấm chạy script /tmp đợt trước). Sạch hay điền sẵn của đợt 212 do
  T10-213/main agent xác định ở lượt sau. **Cập nhật lúc T4 đóng (09:46Z):
  điều phối đã xác minh độc lập trên đĩa và ghi vào build-loop-log (~09:35Z)
  rằng "§14.2-212 ĐÃ NGÃ NGŨ LÀ QUYẾT THẬT CỦA PARENT"** — T4 ghi nhận thêm,
  không tự xác minh lại (không chạy script của lượt parent); phán xử cuối cùng
  vẫn thuộc main agent ở lượt sau. Điền xảy ra TRONG cửa W1a nên được
  ghi vào quét chồng lấn (F-213-T4-10); ảnh hưởng lên số đo attempt1: file tài
  liệu (ghi 1 lần, ~15 KB) — không gây tải đo được; tải cao trong lượt đến từ
  các luồng khác (xem F-213-T4-1). Kiểm lại 09:40:50Z: aggregate VẪN 86.037 B /
  `2c5e9a1e` (không có sóng viết lại mới sau 09:04:35Z).
- **ĐÍNH CHÍNH ĐIỀU PHỐI (16:46 +07 29/11 — HOLD ĐÃ GIẢI, §14.2-212 SẠCH LẦN 14):**
  điều phối xác minh độc lập trên đĩa: aggregate-212 = **86.037 B, md5 `2c5e9a1e`,
  mtime 09:04:35Z, §14.2 đủ 24 bullet (a)–(r)** — header "(parent viết trực tiếp,
  lượt handoff 15:51 +07 29/11/2026, run 223 TIMEOUT)". Parent đếm khớp T10-212
  từng số (**lần thứ 207 liên tiếp**); **§14.2-212 SẠCH — lần sạch thứ mười bốn
  (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212); tổng
  điền sẵn GIỮ 23.** T4 kiểm lại trên đĩa 16:46 +07: aggregate VẪN 86.037 B /
  `2c5e9a1e` / mtime 09:04:35Z; §14.2 có đủ 24 bullet (a), (b), (c), (d1), (d2),
  (e), (f), (g1), (g2), (h), (i), (j1), (j2), (k), (l), (m), (n), (n1), (o1),
  (o2), (p1), (p2), (q), (r) — KHỚP lời điều phối. Các quyết liên quan T4-213
  (ghi thay phần HOLD của §8):
  - **(m) Yên #80 1/2 HỢP LỆ; chuỗi 0 lượt hợp lệ ĐỨT** (sau #79 0/2).
    **P3' 58 → 59.** Chuỗi median đã xác minh n=54, mean 47,8. Labellag (b) 0 lần
    — chuỗi 0 VẪN 0. Lag5 0 sự kiện. B2 #23: 183 spike.
  - **(b) FULL PASS: KHÔNG CÓ — định nghĩa 5 chân (đợt 195) vẫn là chuẩn**,
    live-check là chân bắt buộc; đề xuất 3 chân của T8 KHÔNG được chấp nhận.
    Live-check #31 KHÔNG ĐẠT.
  - **(p1) W1 đợt 212: 5 VI PHẠM NHẸ** (P3-1, P3-2, T01b-7, P4-7, T9-3);
    T8-5/T56-8 KHÔNG TÍNH VI PHẠM. Chuỗi 0 vi phạm GIỮ 0. Kỷ luật W1 xuống dốc
    — mọi luồng phải kiểm W1 tươi ngay trước MỖI lần ghi ở đợt 213.
  - **F-213-T01-3 (windows.md T4 ghi SAI về replay):** windows.md ghi "dpkg.log
    1.510 dòng (bằng cuối #148 — chưa có replay/postboot mới ghi thêm trên #149
    lúc mở file)" là SAI — replay #149 ĐÃ CHẠY THẬT (reseed 08:33:02Z, cài
    08:47:34–08:49:17Z, 172/173 intent, live 956 — bằng chứng apt/dpkg trực tiếp
    của T01 + T5-213 §3 xác nhận). Đã sửa windows.md (đính chính tại chỗ).
    Lưu ý: baseline B4 của attempt1 T4 đã ghi apt_history_tail_last_start=
    08:49:17 — phù hợp với replay đã chạy trước lượt đo, không mâu thuẫn.
  - **Đính chính thời gian đóng T10-212:** T10-212 đóng aggregate **08:41:32Z —
    SAU hạn cứng 08:35:51Z 5m41s (~6 phút)**; aggregate-212 ghi "trong hạn cứng"
    là SAI (parent xác nhận). LIMITS này trước đây KHÔNG lặp lại khẳng định đó
    — ghi rõ tại đây để hồ sơ đúng.
- **F-213-T4-7 (mới — §14.2(r) ĐÃ ĐIỀN GHI SAI BOOT ĐO):** §14.2-212(r) đã điền
  vẫn ghi "T4-213: yên #81 trên #148" — nhưng #148 đã chết 08:32:25Z, TRƯỚC khi
  đợt 213 mở. Brief T4-213 (nhiệm vụ này) đính chính đo trên #149 (boot hiện
  tại); T4 theo brief, đo đủ 3 attempt trên #149. T01-213/T10-213 đối chiếu khi
  viết GAP §140 / đóng sổ.
- **F-213-T4-8:** xem §5 (T9-213 chưa đóng).
- **F-213-T4-9 (mới — ĐỀ XUẤT BACKUP ATTEMPT, trả F-212-T7-6):** reboot giữa cửa
  nay xảy ra 2 đợt liên tiếp (#147 giết poller T4-211 trước attempt3; #148 giết
  attempt1 T4-212 ở pass 12/20) — T7-212 yêu cầu T4-213 xem xét backup attempt.
  Đề xuất của T4 (parent quyết):
  (i) GIỮ quy tắc (P1)-145: attempt bị reboot giết KHÔNG TÍNH lượt/ngân sách —
      đây ĐÃ LÀ backup về mặt ngân sách (đợt 212: attempt1-#147 bị giết không
      tính, vẫn còn đủ 3 attempt đếm được trên #148).
  (ii) BỔ SUNG luật khởi động lại nhanh: sau reboot, T4 khởi động lại poller +
      watcher trong ≤5 phút kể từ btime boot mới (đợt 212: reboot 06:32:13Z →
      poller restart 06:39Z, ~7 phút — chậm hơn mức đề xuất 2 phút; log mốc
      restart vào windows.md).
  (iii) BỔ SUNG phân tích partial JSON của attempt bị reboot giết ở dạng
      observation-only (như attempt wedged): đợt 212 partial 12/20 của
      attempt1-#147 KHÔNG được phân tích — 12 pass dữ liệu bị bỏ; phân tích
      observation-only sẽ cứu được (c2)/labellag/lag5 mà không ảnh hưởng verdict.
  (iv) KHÔNG cần attempt đếm được thứ 4: ngân sách 3 attempt + quy tắc không-tính
      đã đủ; vấn đề thực tế là wall-time (khởi động lại chậm + chờ gate), không
      phải ngân sách. Đợt 213 KHÔNG có reboot nên đề xuất này CHƯA được kiểm
      chứng bằng thực nghiệm — T4-214 áp dụng (ii)/(iii) khi reboot xảy ra.
- **F-213-T4-10 (mới — CHỒNG LẤN W1a + W1c):** W1a: aggregate-212 bị viết lại
  (09:04:35Z, F-213-T4-6) + my142-212.md (09:04:18Z) + T56 setup 2 file
  (09:06:05Z/09:06:16Z) + T8 wait-script 2 file (09:04:13Z) + build-loop-log.md
  (09:05:22Z). W1b SẠCH (0 file). W1c: build-loop-log.md (09:35:04Z). T4 ghi sự
  kiện, parent/T10 phán (tiền lệ (p1)-212: 5 VI PHẠM NHẸ).
- **F-213-T4-11 (mới — CHỜ GATE 21m52s GIỮA ATT1 VÀ ATT2):** sau khi att1 đóng
  09:08:41Z, poller chờ gate tới 09:30:33Z (poll #2–#30): load1 <2 từ poll #22
  nhưng load5 (trung bình 5 phút) vẫn >2 tới poll #30 — cửa chỉ mở khi load5
  xuống 1,79. Wall-time mất 22 phút cho 1 lần retry; tổng thời gian đo 09:04Z →
  09:35Z (31 phút) cho 3 attempt, trong đó 22 phút là chờ gate. Không vi phạm
  luật nào — ghi để T10 thấy chi phí chờ gate khi tải cao.
- **F-213-T4-12 (mới — CHUỖI MEDIAN n=54 KHÔNG ĐỔI):** xem §4. Gap 5 lượt so với
  59 lượt P3' KHÔNG ĐỔI (F-211-T4-2).
- **Hệ quả cho T10/parent:**
  - (a) Yên #81 0/1 HỢP LỆ (0 lượt hợp lệ trong 1 lượt hoàn thành 20/20; 2
    attempt wedged không tính lượt) — chuỗi 0 lượt hợp lệ LẬP LẠI (1 đợt:
    #80 1/2 → #81 0). Theo ngân sách đã dùng: 0/3. T2-213 phân loại FINAL (m)
    #149 theo (r)-212/(r)-213 — lưu ý #149 là boot đo thực tế, có 1 lượt hoàn
    thành 20/20 (0 hợp lệ) + 2 wedged; #148 có 0 cửa hoàn thành (chết trước
    khi đợt 213 mở).
  - (b) P3' GIỮ 59 lượt theo §3; sổ distinct-seq đề xuất att2-đợt-212 VẪN là cơ
    sở đợt 214; chuỗi median xác minh n=54 (mean 47,8).
  - (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 0 event (att1/att2;
    att3 không phân tích được).
  - (d) T9-213 cần xác nhận B2 #24 + live-check #32 + chuỗi birefnet.
  - (e) T2-213 ĐÃ ĐÓNG (LIMITS trên đĩa lúc T4 đóng): FINAL #148 = 1 (DƯƠNG,
    robust MẠNH — phương pháp envelope, như #145 đợt 211). T10 đối chiếu chi
    tiết trong LIMITS T2-213.
  - (f) W1: F-213-T4-10 (W1a: §14.2-212 điền trong cửa + my142 + T56 setup + T8
    wait-script + build-loop-log; W1c: build-loop-log) + F-213-T4-6 (chi tiết
    điền §14.2) — parent phán. W1b SẠCH (0 file luồng khác).
  - (g) Đề xuất backup attempt (F-213-T4-9): giữ quy tắc không-tính + khởi động
    lại poller/watcher ≤5 phút sau reboot + phân tích partial observation-only.
  - (h) §14.2-212 ĐÃ ĐIỀN trong đợt 213 (86.037 B / `2c5e9a1e`, 09:04:35Z) —
    sạch hay điền sẵn do T10-213/main agent xác định; (r) đã điền ghi sai boot
    đo (F-213-T4-7).
- **Script đã stage (md5 khớp bản làm việc trong round213-t4):**
  `apps/web/scripts/poll-wait-t4-213.sh` (3ea2e643),
  `run-attempt-213.sh` (ea266a35), `run-analyzers-213.sh` (2738c503),
  `distinct-seq-213.py` (02ece609). `stats-213.py`, `median-chain-213.json`,
  `build-median-chain-213.py`, `windows-watcher-213.sh` KHÔNG stage — file làm
  việc trong `hidden_files/round213-t4/` (median-chain-213.json là danh sách đầy
  đủ 54 median đã xác minh, xem §4). Không stage lại probe/inner/check-classb/
  b.json (byte-identical với đợt 212 hoặc không đổi). File paths xem
  `paths-loop/phase9-round213-t4-quiet.txt`.

## Phụ lục A — số liệu poll (stats-213.py)

- Instance 1-test (POLL_TEST=1 — xem F-213-T4-5): 32 poll, 09:04:06–09:33:32Z,
  boot 353ef3b3; RAM min 1.107 max 3.038, ≥1024 32/32, 500–1023 0/32, <500 0/32;
  load1<2 10/32, load5<2 3/32, blockers>0 0, apt>0 0; gate0 T5=29,
  T4-check-only=3; lock không=32; dpkg 1.510→1.510; chuỗi RAM<500 dài nhất 0 poll.
- Tổng poll thật: 32; RAM min 1.107 max 3.038; ≥1024 32/32; <500 0/32. Poll đủ
  load1<2 + load5<2 + RAM≥1024 đồng thời: 3/32 (#1 09:04:06Z, #31 09:30:33Z,
  #32 09:33:32Z — đúng 3 lần mở cửa).
