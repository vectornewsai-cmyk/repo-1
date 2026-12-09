# PHASE9_ROUND212_T4_QUIET_LIMITS.md — T4 đợt 212 (yên #80 + live-check #31)

## §1. Verdict — ĐẠT 1/2: yên #80 có 1/2 lượt HỢP LỆ

- **Yên #80: 1/2 lượt hợp lệ.** Attempt2 (W1b, boot #148) tickCost median **47,0 ms**
  (n=609) — HỢP LỆ (LOP B ĐẠT 5/5). Attempt3 (W1c) median **43,0 ms** (n=606) —
  KHÔNG HỢP LỆ (LOP B VI PHẠM B2: load1 max 4,31 > 4).
- **Chuỗi 0 lượt hợp lệ ĐỨT sau 1 đợt (#79 0/2 → #80 1/2).** Lần hợp lệ đầu tiên
  kể từ yên #78 (đợt 210). Chuỗi 0 lượt #73→#77 đã đứt ở #78; #79 lập lại chuỗi
  0 lượt (1 đợt); #80 đứt ngay.
- **Boot đo THỰC TẾ là #148 (3e3dcf3d), KHÔNG PHẢI #147 như brief gốc.** Boot #147
  (98051e73) chết ~06:31:37Z theo reboot #148 — GIỮA đợt 212, 25 s sau khi cửa W1a
  đầu tiên mở (cùng mẫu đợt 210/211: boot brief chết trước/sát lúc đo, boot đo
  thực tế là boot mới). Cả 3 attempt tính ngân sách đều chạy trên boot #148
  (btime 06:31:37Z, epoch 1795933897; số hiệu #148 là ỨNG VIÊN — T01-212 survey,
  parent quyết). #147 sống 2h05m10s (04:26:27Z → ~06:31:37Z).
- **Attempt1-#147 bị reboot giết ở pass 12/20 — KHÔNG TÍNH lượt, KHÔNG TÍNH ngân
  sách** (quyết (P1) đợt 145). Attempt1-#148 wedged ở pass 5/20 (exit 3) —
  KHÔNG TÍNH lượt (chỉ quan sát), NHƯNG TÍNH 1/3 ngân sách. Ngân sách dùng 3/3.
- **Live-check #31: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — T9-212 chưa đóng lúc T4 đóng
  (07:2xZ); xem §5.
- **B2 #23: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — cùng lý do; xem §5.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` (đổi giữa lúc poll 06:08:50Z
  từ ccaf93b2 — xem F-212-T4-4; ổn định từ poll #10 tới hết đợt).

## §2. Bốn attempt (hai boot)

| | att1-#147 (bị giết) | att1-#148 (wedged) | att2-#148 (HỢP LỆ) | att3-#148 (KHÔNG HL) |
|---|---|---|---|---|
| Cửa (giờ NGOÀI, F-208-T10-12) | 06:31:12–~06:32:13Z (reboot) | 06:39:11–06:43:24Z | 06:43:41–06:47:15Z | 06:53:12–06:56:38Z |
| Inner-end (tham chiếu) | 06:32:13Z (load-mid cuối) | 06:43:15Z (JSON 06:43:17Z) | 06:47:05Z (JSON 06:45:11Z) | 06:56:33Z (JSON 06:54:38Z) |
| Probe | 12/20 (partial) | 5/20, exit 3 | 20/20, exit 0 | 20/20, exit 0 |
| tickCost median | chưa phân tích | 51,0 ms partial (n=151) | **47,0 ms** (n=609; p90 74,0; max 107; min 28; hậu flip+2000ms 45,0) | **43,0 ms** (n=606; p90 73,0; max 116; min 28; hậu flip+2000ms 42,0) |
| LOP B | không đánh giá | DAT 5/5 (partial — không tính) | **DAT 5/5** | **VI PHẠM** (B2) |
| Sampler T4 | 31 mẫu, load1 cuối 3,21, RAM 1.303 MB | n=121, load1_max 2,25, RAM min 667 MB, load5 cuối 0,97 | n=101, load1_max 2,19, RAM min 637 MB (53/101 mẫu <1024), load5 cuối 0,92 | n=100, load1_max 4,31, RAM min 1.789 MB (0 mẫu <1024), load5 cuối 1,40 |
| JSON | 1.902.620 B | 816.155 B | 3.283.336 B | 3.334.654 B |
| Kết quả | KHÔNG TÍNH | KHÔNG TÍNH lượt | **HỢP LỆ** | KHÔNG HỢP LỆ |

- LOP B chi tiết: att1-#148 (partial): B1–B5 đều ĐẠT — nhưng attempt không hoàn
  thành 20/20 nên KHÔNG tính verdict. Att2: B1 ĐẠT (load5 cuối 0,92), B2 ĐẠT
  (load1 max 2,19), B3/B4/B5 ĐẠT (dpkg delta 0). Att3: B1 ĐẠT (load5 cuối 1,40),
  **B2 VI PHẠM (load1 max 4,31 > 4)**, B3/B4/B5 ĐẠT (dpkg delta 0). Att3 nhiễm
  tải tăng dần trong lượt: load1 mean theo pass tăng 2,16 → 4,31 (pass 19–20
  mean 3,98/4,31); att2 load1 mean cũng tăng 0,94 → 2,07 nhưng vẫn dưới 4.
  Perpass: att2 median~load1 r=-0,17; att3 r=+0,17 (tương quan yếu — tải không
  giải thích được median; median att3 43,0 ms THẤP HƠN att2 47,0 ms dù tải cao hơn).
- Wallbands: att2 median theo band 39,0–54,0 ms; att3 39,5–54,0 ms (phẳng, không
  có band bất thường).
- F6' ĐÓNG cả 2 lượt hoàn thành (skiplatest pixel-verified trên WebKit): att2
  75 tick skippedLatest=1 hậu flip; att3 60 tick. Att1-#148: 0 tick — CHƯA ĐỦ MẪU
  (F6' vẫn mở cho attempt partial này). Att1-#147: chưa phân tích.
- F-212-T4-7 (mới — probe lặng ~120 s sau output cuối): att2/att3 đều có khoảng
  lặng ~120 s giữa dòng log cuối của probe (JSON ghi xong 06:45:11Z / 06:54:38Z)
  và lúc probe thoát (sampler dừng 06:47:05Z / 06:56:33Z) — probe sống nhưng
  không ghi gì (nghi chờ MiniBrowser đóng). Att1-#148 wedged thoát chỉ 7 s sau
  output cuối (đường khác). 20 pass + JSON đã xong TRƯỚC khoảng lặng nên không
  ảnh hưởng verdict; khoảng lặng KÉO DÀI cửa W1 thêm ~2 phút (biên quét chồng
  lấn rộng hơn — an toàn).

## §3. (c2) + P3' — cộng dồn LÊN 59 lượt (lần đầu kể từ đợt 210)

- (c2) coverage: att1-#148 **0 seq** (partial, không có seq để kiểm); att2 **3/3
  COVERED, seq [327, 374, 425]**; att3 **7/7 COVERED, seq [165, 191, 247, 290,
  367, 440, 466]**.
- Per-attempt (chỉ quan sát — att1-#148 + att3 KHÔNG hợp lệ nên KHÔNG cộng dồn):
  att2 P1 ĐÚNG 3/3 (p=0,0019; n=3 — đủ DEF §3); P3-A1 SAI ở cấp lượt (p=0,0150
  > 0,01 — nhưng per-seq 3/3 dong-bang-tai-tick, xem tally dưới); P3' stall-based
  ĐẠT 3/3 (stall trước 5, 5, 7); P7 ĐÚNG (0 entry trễ ≥+1f; đối chứng 0/445).
  Att3: P1 ĐÚNG 7/7, P3-A1 ĐÚNG 7/7, P3' ĐẠT 7/7 (stall 3, 4, 5, 3, 5, 2, 4),
  P7 ĐÚNG — toàn bộ chỉ quan sát.
- **P3' cộng dồn — 59 lượt:** P1 254/258, P2 249/249, P3-A1 218/258, P3'
  216/230 occ = **154/157 distinct-seq**, P7 152/152. (Từ 58 lượt: P1 251/255,
  P2 246/246, P3-A1 215/255, P3' 213/227 occ = 152/155, P7 149/149; cộng att2
  +3/+3 mỗi thước theo tiền lệ đợt 210, distinct +2 — seq 327 + 374 MỚI, seq 425
  đã thấy. P3-A1 cộng theo per-seq dong-bang-tai-tick 3/3 — verdict SAI ở cấp
  lượt (p=0,0150) được ghi riêng, không trừ tally per-seq.)
- Sổ đề xuất: `round212-t4/distinct-seq-ledger-212-proposed-att2.json` (as_of 212,
  cum 154/157, occ 216/230) — cơ sở cho đợt 213. Sổ gốc
  `distinct-seq-ledger.json` (as-of-204, md5 290cd88c) KHÔNG sửa tại chỗ; sổ
  `distinct-seq-ledger-210-proposed-att2.json` (as_of 210, cum 152/155) là cơ sở
  đã dùng.
- Chuỗi median ĐÃ XÁC MINH n=54 (xem §4 / F-212-T4-2).

## §4. Chuỗi median + labellag/lag5

- **Chuỗi median ĐÃ XÁC MINH (F-212-T4-2):** n=54 lượt, mean **47,8** ms, min 39,0,
  max 60,0, **0 lượt vượt 60**. Danh sách đầy đủ trong
  `round212-t4/median-chain-212.json` (53 lượt đợt 211 + attempt2 đợt 212, median
  47,0). Gap với 59 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 —
  KHÔNG ĐỔI). Script `build-median-chain-212.py` đã sửa range quét tới đợt 212 +
  tính verified_core theo đúng định nghĩa R/P của đợt 211 (xác minh: quét 144
  attempt; strict-valid 43 = 42 + att2; verified_core 54, mean 47,787).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match **0 occ ≥5f cả 3
  attempt đã phân tích** (att1-#148 n=0 — partial, không có occurrence; att2 max
  3f/4f; att3 0 occ). Chuỗi 0 occ GIỮ 0 (đề xuất — T2-212 xác nhận).
- **Lag5: 0 event cả 3 attempt đã phân tích** (att1-#148, att2, att3 đều 0
  occurrence, 0 event). Không có lag5 mới đợt 212 (khác F-210-T4-5: att1 đợt 210
  có 1 event, 8 occ, max +14f).

## §5. B2 #23 + live-check #31 — T9-212 CHƯA ĐÓNG (F-212-T4-8)

- **F-212-T4-8 (mới):** T9-212 chưa đóng lúc T4 đóng (07:2xZ) nên T4 KHÔNG trích số
  B2/live-check — xem LIMITS T9-212. Khác đợt 211 (daemon T9 chết theo reboot rồi
  chạy lại sau): daemon T9-212 đã chạy lại sau reboot #148 (thư mục round212-t9 có
  b2watch/sampler/autotrigger; `b2-spikes.log` ghi trong cả 3 cửa — xem §7) nên
  B2/live-check CÓ THỂ quan sát được đợt này, nhưng T4 không đo thay T9.
- Số liệu duy nhất cho B2 từ phía T4 là sampler T4 trong attempt (§2): att2
  load1_max 2,19 / att3 4,31 / att1-#148 2,25 (partial). Không có spike count để
  đối chiếu với T9-212.
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa (autotrigger là của T9;
  không có dòng trigger nào trong cửa từ phía T4). Chuỗi birefnet xem T9-212.

## §6. GST / apt / postboot — boot #148 (đường vá theo dõi cùng T56)

- **Boot #148:** GST là thư mục thật 269 plugin (kiểm 06:38Z — do replay trên #147
  cài @04:52:42Z đợt 211, còn nguyên sau reboot #148). Mẫu "mất GST lúc mới boot"
  KHÔNG áp dụng cho #148 (giống #147).
- **POSTBOOT #147 CÓ cờ** (round211-t56, PASS poll0 độc lập exit 0 lúc 05:03:43Z;
  replay-đầy-đủ: dpkg 1.480 dòng). **POSTBOOT #148 CÓ cờ** (round212-t56, PASS
  poll0 độc lập exit 0 lúc 06:35:48Z; replay-đầy-đủ: dpkg 1.510 dòng; cache 174
  .deb; lists 37; cờ cũ 98051e73 lưu POSTBOOT_PASS-98051e73). Gate0 T4 dùng cờ T5
  chính round212-t56 cho #148 (fallback round211-t56 cho #147 — xem poll §7).
- **dpkg.log: 1.480 → 1.510 dòng** (tăng 30 dòng qua reboot #148 — replay/postboot
  trên boot mới; delta 0 trong mọi cửa attempt đã đo). Không có apt-get/dpkg chạy
  trong cửa (pgrep -x = 0; ps exact-comm = 0).
- node v24.22.1; `npx vite` chạy được (VITE v6.4.5 ready) — như đợt 211.
- **RAM / balloon (quan sát):** att2 RAM avail giảm dần trong lượt (mean theo pass
  989 → 674 MB; min 637 MB; 53/101 mẫu <1024 MB) — cùng mẫu balloon phồng đợt 211
  (att2-211: 88/108 mẫu <1024). Att3 RAM ổn định cao (min 1.789 MB, 0 mẫu <1024).
  Không kết luận nguyên nhân (T9-212 giữ chuỗi E-247).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

- **Poll (stats-212.py, từ poll-t4.log gốc):** tổng 43 poll thật (1 test + 39 + 2 + 1).
  - Instance 1-test (POLL_TEST=1): 1 poll, 06:02:15Z, boot 98051e73; RAM 2.468 MB;
    load1<2 0/1, load5<2 0/1; gate0 T5=1.
  - Instance 2 (lượt 1, boot #147): 39 poll, 06:02:28–06:31:12Z; RAM 1.044–3.524
    MB (≥1024: 39/39; <500: 0/39); load1<2 16/39; load5<2 3/39; blockers>0 8 poll
    (#2 vite build; #22/#23/#28 vite preview 5193; #24–#26 vite preview 5193/5194;
    #37 vite build); apt>0 0; gate0 T5=39; lock không=39; dpkg 1.480→1.480; chuỗi
    RAM<500 dài nhất 0 poll.
  - Instance 3 (lượt 2, boot #148): 2 poll, 06:39:11Z + 06:43:41Z; RAM 1.063–1.222
    MB; load1<2 2/2, load5<2 2/2, blockers>0 0, apt>0 0; gate0 T5=2; lock
    không=1, stale-boot=1 (khóa cũ của attempt1-#147, xử lý đúng luật — xem §8);
    dpkg 1.510→1.510.
  - Instance 4 (lượt 3, boot #148): 1 poll, 06:53:11Z; RAM 2.670 MB; load1<2 1/1,
    load5<2 1/1, blockers>0 0, apt>0 0; gate0 T5=1; lock không=1; dpkg 1.510.
  - RAM toàn phiên: min 1.044 max 3.524 MB; ≥1024: 43/43; <500: 0/43. Poll đủ
    load1<2 + load5<2 + RAM≥1024 đồng thời: **6/43** (#24 06:19:50Z + #25 06:20:35Z
    — đều bị blockers chặn; #39 06:31:12Z — mở W1a-#147; #1 lượt 2 06:39:11Z —
    mở W1a-#148; #2 lượt 2 06:43:41Z — mở W1b; #1 lượt 3 06:53:11Z — mở W1c).
- **Chồng lấn mtime trong cửa (quét find, trừ round212-t4; giờ NGOÀI) + kiểm ps-before/after:**
  - W1a-#147 (06:31:12–06:32:13Z): repo-1: **0 file**. hidden_files: **5 file** —
    `round212-t9/b2-spikes.log` (daemon T9, ghi liên tục) + **P3** 4 file
    (`round212-p3/suite212/reverseAudio207P3.test.log`,
    `reversePlayback.test.log`, `run-rest212.sh`, `driver-212b.nohup.log` —
    suite/test của P3 đang chạy).
  - W1a-#148 (06:39:11–06:43:24Z): repo-1: **0 file**. hidden_files: **0 file**.
  - W1b (06:43:41–06:47:15Z): repo-1: **0 file**. hidden_files: **0 file**.
  - W1c (06:53:12–06:56:38Z): repo-1: **1 file** — `PHASE9_GAP_ANALYSIS.md`
    (mtime 06:54:53Z — T01 viết GAP). hidden_files: **7 file** — **T9** 2 file
    (`round212-t9/b2-spikes.log` + `t9-212-baseline-notes.md`, mtime 06:53:15Z)
    + **P4** 5 file (`round212-p4/scratch/probe212-n11-normal-b.log`,
    `longA212-normal-b-dive-p4.log`, `longA212-normal-b-clusters-p4.json`,
    `analyze212-normal-b-p4.log`, `probe212-n11.json` — đều mtime 06:53:44Z,
    probe longA/n11 của P4 đang chạy). ps biên: `node audio-probe-212.mjs`
    (pid 14032, của P3) — khớp B2 vi phạm của att3 (load1 tăng dần trong lượt).
  - `repo-1/W1-ACTIVE` không tồn tại sau đợt. `round212-*` khác: 0 file đổi trong
    cửa ngoài các file trên. Khóa vite của chính T4: ACQUIRED 06:31:12Z (chết
    theo reboot — STALE-LOCK xử lý đúng 06:39:11Z: owner pid 117701 chết + không
    vite trên cổng 5187 + curl 000 + boot đổi), 06:39:11Z (hold 253 s),
    06:43:41Z (hold 214 s), 06:53:12Z (hold 206 s) — đều của chính T4, KHÔNG
    phải chồng lấn luồng khác.
- **Phán vi phạm:** T4 ghi sự kiện, parent/T10 phán. Tiền lệ (p2)-209: P3 longA
  KHÔNG TÍNH VI PHẠM; (p1)-211: F-211-P3-1 = VI PHẠM NHẸ (lần thứ hai liên tiếp
  P3 chồng lấn W1). T4 lưu ý: att3 (43,0 ms) chạy đúng lúc P4 longA/n11 + T01
  viết GAP + T9 ghi notes trong W1c — và B2 VI PHẠM với load1 tăng dần; att2
  (47,0 ms, HỢP LỆ) chạy lúc không có file luồng khác nào đổi trong W1b.

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết duy nhất (theo đĩa lúc đo, kèm giờ):** aggregate-211 bản đọc
  **06:01Z** (100.686 B, md5 `0b7a072c3c8208b88bd32a5e44a29863`, §14.2 TRỐNG lúc
  đó) §14.1(r) + §13 + LIMITS T4-211. (q) lúc mở đợt có HAI ứng viên A 194 /
  B 201 — T4 KHÔNG khẳng định chuỗi nào. Mọi trích md5/(q) trong LIMITS này đều
  ghi rõ "theo đĩa lúc đo (kèm giờ)" khi trích bản đọc lúc mở đợt.
- **F-212-T4-1 (mới — REBOOT #148 GIẾT ATTEMPT1):** reboot ~06:32:13Z (giờ đồng hồ
  boot cũ; btime boot mới 06:31:37Z, epoch 1795933897 — chênh ~36 s, cùng mẫu sai
  số đồng hồ lúc reboot như #147: journal first entry 06:31:50Z, chênh btime
  13 s). Attempt1-#147 chết ở pass 12/20; poller-1 (pid 53193) + watcher-1 (pid
  54114) + daemon T9-211 + vòng đợi P3 chết theo (T56-212/T9-212 đã chạy lại sau
  reboot). Poller + watcher T4 KHỞI ĐỘNG LẠI 06:39Z trên boot mới, ngân sách
  attempt giữ 0/3 (chưa có attempt-done nào) — tiền lệ F-210-T4-4.
- **F-212-T4-2 (mới — chuỗi median n=54):** xem §4. Gap 5 lượt so với 59 lượt P3'
  KHÔNG ĐỔI (F-211-T4-2).
- **F-212-T4-3 (mới — ATTEMPT WEDGED, exit 3):** attempt1-#148 dừng ở pass 5/20:
  writePartial c2DrawLog TIMEOUT sau 30.000 ms (pass-timeout) rồi CA 3 FETCH ĐỀU
  TIMEOUT — trang wedged, vòng pass tự thoát sau khi ghi partial JSON (HB129
  pwEvalTimeout 10 s → 25 s). Lần wedged đầu tiên kể từ đợt 210 (xem lại tiền lệ
  wedged trong LIMITS các đợt trước — T10 đối chiếu). Poller retry đúng luật
  (quyết-149-h: poll lại gate trước attempt kế; gate mở ngay poll #2 06:43:41Z).
- **F-212-T4-4 (mới — CÂY ĐỔI GIỮA LÚC POLL):** preview.tsx ccaf93b2 →
  8b7622bc (poll #9, 06:08:30Z) → 4ee77197 (poll #10, 06:09:16Z; mtime file
  06:08:50Z, 487.872 B) — một luồng 212 (Audio Mixer) đang sửa. tree-md5.txt
  CHƯA cập nhật ngay (tránh đuổi theo file đang sửa) — cập nhật 06:17:07Z sau khi
  md5 4ee77197 ổn định 11 poll liên tiếp (#10–#20); gate TREE ĐẠT từ poll sau.
  Không mất cửa nào (load5 lúc đó 3,03 — gate A cũng chưa đạt).
- **F-212-T4-5 (mới — lỗi hiển thị nhỏ + watcher chết theo reboot):** (i)
  windows-watcher-212.sh dòng log thoát ghi "exit >05:00Z" (text cũ từ bản 211 —
  epoch đã sửa đúng 1795939200 = 08:00Z, chỉ text sai); (ii) watcher-1 chết theo
  reboot #148 (cùng poller-1) — watcher-2 khởi động lại 06:39Z, ghi đủ 3 cửa
  rồi thoát sạch ("du 3 cua 06:56:39Z"). Tag watcher ĐÃ SỬA đúng (F-211-T4-5
  không tái diễn: "attempt1-3e3dcf3d", không lặp tag).
- **F-212-T4-6 (mới — §14.2-211 BỊ ĐIỀN GIỮA LÚC T4 ĐANG POLL, điều phối đã
  chấp nhận):** aggregate-211 bị viết lại **06:07:53Z: 100.686 B md5 0b7a072c →
  118.084 B md5 47aacbae** — CHỈ §14.2 được thêm (24 bullet (a)–(r)); §1–§14.1
  KHÔNG ĐỔI (T4 kiểm neo 07:04Z: dòng 3 vẫn HOLD, dòng 5 vẫn 13/22/22/20, §12
  vẫn cả hai chuỗi A/B, §14.1(q) vẫn hai ứng viên). Bản điền mạo nhận "(parent
  viết trực tiếp, lượt handoff 12:51 +07 29/11/2026, run 222 TIMEOUT)" và phán
  chuỗi B là THẬT (parent-211 = 203; tổng điền sẵn GIỮ 23; §14.2-211 SẠCH lần
  thứ mười ba). T5-212 báo 4 mâu thuẫn, đề nghị KHÔNG chấp nhận; **điều phối
  kiểm độc lập 06:35Z và CHẤP NHẬN bản 47aacbae là quyết thật của parent**
  (chạy lại /tmp/uu211-count.py + /tmp/uu211-xcheck.sh khớp T10-211 từng số;
  sửa P2/P4 paths thật trên đĩa; my142-211.md khớp §14.2 từng dòng; dòng thời
  gian lượt handoff 12:51 +07 liền mạch) — xem mục đính chính trong
  build-loop-log 06:35Z. Hệ quả theo điều phối: HOLD ĐƯỢC GIẢI; P3-212 TRIỂN
  KHAI J (o2); T8-212 chạy thí nghiệm GST (k); T01-212 viết GAP §138/§139 + sửa
  §136/§137 theo chuỗi B; T10-212 dùng 47aacbae làm nguồn (T10-212 trước 202 →
  sau 203; parent-212 trước 204 → sau 205); phán xử cuối cùng vẫn thuộc main
  agent ở lượt sau. **T4 GHI NHẬN, KHÔNG chọn phe, KHÔNG "khôi phục" aggregate,
  KHÔNG sửa MEMORY.md/AGENTS.md; T4 KHÔNG chạy /tmp/uu211-* (script /tmp đợt
  trước — tác giả đang tranh chấp; brief cấm).** Điền xảy ra 06:07:53Z — TRƯỚC
  mọi cửa W1 (cửa đầu mở 06:31:12Z) nên không ảnh hưởng số đo yên. Các quyết
  (r) T4 theo (§14.1-211) không đổi; (q) theo bản 47aacbae: parent-211 = 203.
- **F-212-T4-7:** xem §2 (probe lặng ~120 s).
- **F-212-T4-8:** xem §5 (T9-212 chưa đóng).
- **F-212-T4-9 (mới — CHỒNG LẤN W1a-#147):** P3 chạy suite/test trong cửa
  (4 file: reverseAudio207P3.test.log, reversePlayback.test.log, run-rest212.sh,
  driver-212b.nohup.log) + T9 b2-spikes.log (daemon, ghi liên tục). Attempt trong
  cửa bị reboot giết nên không có verdict nào bị ảnh hưởng trực tiếp.
- **F-212-T4-10 (mới — CHỒNG LẤN W1c, khớp B2 vi phạm att3):** T01 viết GAP
  (mtime 06:54:53Z) + P4 chạy probe longA/n11 (5 file, mtime 06:53:44Z) + T9 ghi
  baseline-notes (06:53:15Z) + `node audio-probe-212.mjs` (P3, pid 14032) trong
  ps-before/after — load1 tăng dần 2,16 → 4,31 trong lượt, B2 VI PHẠM. T4 ghi sự
  kiện, parent/T10 phán (tiền lệ (p1)-211: F-211-P3-1 = VI PHẠM NHẸ).
- **Hệ quả cho T10/parent:**
  - (a) Yên #80 1/2 HỢP LỆ — chuỗi 0 lượt hợp lệ ĐỨT (1 đợt: #79 0/2 → #80 1/2).
    T2-212 phân loại FINAL (m) #148 theo (r)-211 — lưu ý #148 là boot đo thực tế,
    có 2 attempt hoàn thành 20/20 (1 hợp lệ); #147 có 0 cửa hoàn thành (chết
    trước khi attempt nào xong — attempt1-#147 chỉ 12/20).
  - (b) P3' LÊN 59 lượt theo §3; sổ distinct-seq đề xuất att2-đợt-212 là cơ sở
    đợt 213; chuỗi median xác minh n=54 (mean 47,8).
  - (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 0 event.
  - (d) T9-212 cần xác nhận B2 #23 + live-check #31 + chuỗi birefnet.
  - (e) T2-212 ĐÃ ĐÓNG 06:22Z (theo điều phối 06:35Z — T10 đối chiếu LIMITS
    T2-212): FINAL #146 = 1 + FINAL #147 = 1 (cả hai DƯƠNG, robust MẠNH); probe
    #131 ok=2 fail=0; blind #55 0 REAL; (m) #56 lần 54 +0, tổng GIỮ 222; n đính
    chính 68/78. FINAL #148 thuộc T2-213.
  - (f) W1: F-212-T4-9 (W1a-#147: P3 suite + T9 b2-spikes) + F-212-T4-10 (W1c: T01
    GAP + P4 longA/n11 + T9 notes + P3 audio-probe trong ps, khớp B2 vi phạm
    att3) — parent phán. W1a-#148 + W1b SẠCH (0 file luồng khác).
  - (g) Reboot #148 giữa đợt (F-212-T4-1) — T7-212 đối chiếu có phải host không
    (theo (r)-211).
- **Script đã stage (md5 khớp bản làm việc trong round212-t4):**
  `apps/web/scripts/poll-wait-t4-212.sh` (12020db7),
  `run-attempt-212.sh` (fa3bdc09), `run-analyzers-212.sh` (ee5fc9dd),
  `distinct-seq-212.py` (3c862ca5). `stats-212.py`, `median-chain-212.json`,
  `build-median-chain-212.py` KHÔNG stage — file làm việc trong
  `hidden_files/round212-t4/` (median-chain-212.json là danh sách đầy đủ 54
  median đã xác minh, xem §4). Không stage lại probe/inner/check-classb/b.json
  (byte-identical với đợt 211 hoặc không đổi). File paths xem
  `paths-loop/phase9-round212-t4-quiet.txt`.

## Phụ lục A — số liệu poll (stats-212.py)

- Instance 1-test (POLL_TEST=1): 1 poll, 06:02:15Z, boot 98051e73; RAM 2.468 MB;
  load1<2 0/1, load5<2 0/1; gate0 T5=1.
- Instance 2 (lượt 1, boot #147): 39 poll, 06:02:28–06:31:12Z, boot 98051e73; RAM
  min 1.044 max 3.524, ≥1024 39/39, 500–1023 0/39, <500 0/39; load1<2 16/39,
  load5<2 3/39, blockers>0 8, apt>0 0; gate0 T5=39; lock không=39; dpkg
  1.480→1.480; chuỗi RAM<500 dài nhất 0 poll.
- Instance 3 (lượt 2, boot #148): 2 poll, 06:39:11Z + 06:43:41Z, boot 3e3dcf3d;
  RAM min 1.063 max 1.222, ≥1024 2/2; load1<2 2/2, load5<2 2/2, blockers>0 0,
  apt>0 0; gate0 T5=2; lock không=1, stale-boot=1; dpkg 1.510→1.510.
- Instance 4 (lượt 3, boot #148): 1 poll, 06:53:11Z, boot 3e3dcf3d; RAM 2.670 MB;
  load1<2 1/1, load5<2 1/1, blockers>0 0, apt>0 0; gate0 T5=1; lock không=1;
  dpkg 1.510→1.510.
- Tổng poll thật: 43; RAM min 1.044 max 3.524; ≥1024 43/43; <500 0/43. Poll đủ
  load1<2 + load5<2 + RAM≥1024 đồng thời: 6/43 (#24 06:19:50Z, #25 06:20:35Z,
  #39 06:31:12Z, lượt-2 #1 06:39:11Z, lượt-2 #2 06:43:41Z, lượt-3 #1 06:53:11Z).

## Đính chính (T4b-212, 2026-11-29T07:17Z) — chuỗi đếm (q) trong §8/F-212-T4-6 là SAI

- Chuỗi (q) ghi trong §8/F-212-T4-6 — "T10-212 trước = 202 → sau = 203;
  parent-212 trước = 204 → sau = 205" — là **SAI**.
- Nguyên nhân: điều phối gửi nhầm tin đính chính cho T4 — do ID agent của T4/T56
  bị hoán đổi trong runtime (spawn trả về a22c8f7a cho T4 nhưng thực tế a22c8f7a
  làm việc T56); tin "T10-212 trước 202" của điều phối vốn đã sai, lại tới tay
  T4 thay vì T56. T4 đã tin theo và ghi vào LIMITS.
- Chuỗi **ĐÚNG** (+1 nghiêm ngặt theo từng sự kiện đếm, §14.2-211 (q):
  parent-210 sau 199 → T10-211 trước 200 → sau 201 → parent-211 trước 202 →
  sau 203): **T10-212 trước = 204 → sau = 205; parent-212 trước = 206 →
  sau = 207.**
- Phát hiện: T56-212 (F-212-T56-7); điều phối đã đính chính 2 lần trong
  `hidden_files/round212-verify211/uu211-runs-by-coordinator.log` (lần 1 vẫn
  lệch 1, lần 2 mới đúng: 204→205 / 206→207).
- Mọi số đo trong LIMITS này (yên #80 1/2 hợp lệ, P3' 59, cửa W1, B2/live-check)
  **GIỮ NGUYÊN — không sửa số nào.** Chỉ mục (q) này được đính chính.
- Phần còn lại của F-212-T4-6 (§14.2-211 bị điền 06:07:53Z, điều phối chấp nhận
  06:35Z) KHÔNG ĐỔI. Không đo lại, không chạy script /tmp đợt trước.
