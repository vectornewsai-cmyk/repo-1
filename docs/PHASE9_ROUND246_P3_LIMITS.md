# PHASE9 ROUND 246 — P3 LIMITS (J live / J15 / N11b / playFalse GUARD (A) chạy DRIVER THẬT + RMS=0 (A) / PFR / re-decode / sampler v2 + điều tra flush ≥6 s + drift)

Đợt 246 = đợt thứ 54 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 23:35:51Z 06/12/2026 (06:35:51 +07 07/12). Hạn cờ
~01:35Z, hạn cứng 02:35:51Z 07/12/2026 (09:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ đợt này:** (1) guard (A) follow-up trên driver thật: đếm clamp
(i), scenario C, playFalse, RMS=0 (A); (2) J live / J15 / N11b / PFR tiếp;
(3) điều tra flush ≥6 s (20/41 ph1 đợt 245) và drift (117/763) — đo lại,
tìm nguyên nhân nếu còn xấu; (4) đối chiếu P4-245 + giải quyết 2 mâu thuẫn
chưa giải quyết ở (n)(11)/(12) đợt 245: holdMax P3 vs P4 và chênh lệch đếm
DECODE 47 vs 48 file. Kết quả: **guard (A) CÓ LẠI 1 clamp (i) tại mép
dưới (c ph2 idx 4549, ph 270,4667 — lần đầu kể từ 244); playFalse 0**;
**flush XẤU HƠN NỮA (ph1 26/41; early-rate 70,0%) + drift XẤU HƠN
(129 cụm / 863 over-bar) — sampler v2 BẬT lần 2 liên tiếp nhưng ĐƯỢC
MINH OAN (tương quan flush~sampler |r| < 0,25)**; **(n)(11) P4 ĐÚNG
(holdMax lấy countersEnd) + (n)(12) P4 ĐÚNG (tổng DECODE 245 = 48)** —
cả hai đã giải quyết xong (xem §12.1).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Aggregate-245 bản parent THẬT: 111.389 B / `7fd5fc35`, 278 dòng, 17
  bullet (a)–(q)** — P3 đọc trực tiếp lúc mở đợt + lúc viết; **§14.2-245
  TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH #28, KHÔNG phải điền
  sẵn; tổng điền sẵn GIỮ 39; (q) parent-245 = 25 → T10-246 = 26.**
  Quyết parent liên quan trực tiếp P3: (b) J live / J15 / N11b / PFR /
  re-decode; (m) guard (A) chạy driver thật → P3/P4-246; (A) GIỮ làm lệ
  đứng; nợ test skip > 1 s ĐÃ ĐÓNG (kết luận KHÔNG-THỂ-NỔ-QUA-HOLD);
  ngưỡng tone 0,049 → 0,055 dB (đợt 245); chuẩn đồng hồ mới (P2 §4.3).
- **GAP lúc P3 viết: §173 đã append** — T01-246 append theo §14.2-245
  bản parent.
- **Boot lúc mở đợt: #204** (btime 1796599715 = 23:28:35Z, boot_id
  `a7d0401f-4110-4479-873b-b7f0dada0c61` — P3 kiểm trực tiếp 23:40Z;
  T01-246 survey 12/12 KHỚP độc lập, reboot #203→#204 = lần thứ 23).
  **REBOOT #204→#205 lúc 23:45:21Z** (btime mới 1796600721, boot_id mới
  `27c587da-14c8-4d8a-8c44-e6455b2fd292`), **lần thứ 24 liên tiếp**,
  KHÔNG lên kế hoạch; **#204 sống 1.006 s** (23:28:35Z → 23:45:21Z —
  ngắn thứ 2 sau #198 917 s, theo T56-246). Reboot xảy ra GIỮA ĐỢT,
  đúng lúc P3 đang chạy suite (giết lần chạy suite đầu — xem §13.2).
  **Build + mock + suite chạy trên #204; smoke + driver chạy trên
  #205 (JSON ghi boot num 205, btime 1796600721).** Số boot #205 =
  kế tiếp sau #204 theo chuỗi survey (T5-246/T56-246 đồng thuận;
  T01-247 xác nhận số thứ tự).
- **FIX (A) bản guard KHÔNG ĐỔI từ đợt 243** (md5
  `5ebec720ac1cd1100f817d99a201294a` — kiểm lại trên đĩa lúc mở đợt
  23:40Z + ngay trước build 23:43Z, không đổi): guard freshness ≤3 s +
  gate khoảng cách ≤1 s + nhánh skip > 1 s tại
  `reverseAudioWiring.ts:587–622`.
- **Bundle: 1 bundle duy nhất cả đợt — `index-Cj9J5E80.js`** (md5
  `ff68f158dae973d429d19653c55202f7`, 1.794.473 B,
  `windowJustRebuiltAtCtxSec` ×11, `clampSampleOffsetToWindow` ×4 →
  chứa guard; bundleBefore = bundleAfter = `index-Cj9J5E80.js` ở cả 6
  pass). Build lần 1 duy nhất 23:43:50Z (`npm run build`: tsc 0 lỗi +
  vite build ✓ 17,78 s — KHÔNG fail như 245, vì P1-245 đã sửa xong
  file test trước khi P3 build; đợt này không có file mới nào của
  luồng khác phá build). Bundle **TRÙNG md5 với bundle batch của
  P4-245** (§13: `Cj9J5E80`, 1.794.473 B, `ff68f158…`) — source
  không đổi sau build 19:15Z của P4-245. **LƯU Ý: P1-246 sửa
  `stabilizePreview.ts` 23:57:21Z + tạo `stabilizePreview246P1.test.ts`
  23:58:16Z — SAU build của P3 nên KHÔNG có trong bundle này
  (P4-246 build batch riêng; xem §13.1).** Guard đã xác minh TRONG
  bundle minified (xem §7.2).

## §1. Verdict — CHẤP NHẬN; FULL PASS: CHƯA QUYẾT (chờ T8/P4/P2)

| # | Hạng mục | Kết quả đợt 246 | Ghi chú |
|---|---|---|---|
| 1 | playFalse fix (A) — bản GUARD chạy driver thật | **1 clamp (i) tại mép dưới (c ph2 idx 4549, ph 270,4667) — lần đầu kể từ 244; 270 lần replay tại ph ≤270,6 đều lặp sạch, playFalse 0; mock A/B/C 3/3 PASS + AB-NOFIX PASS** — guard vẫn đứng (§7) | 245: 0 clamp (i); 243/244: 2 |
| 2 | playFalse sau fix | **0 hit mọi pass/pha** (12 ô + smoke) — tổng GIỮ 13 | §7.1 |
| 3 | J live ph1 | **36/36 rebuild, 0 trượt + smoke 2/2** — ĐẠT (§2) | Bằng 245 (36) |
| 4 | J15 / J12 | **0/1040, biên 0,318 s KHÔNG ĐỔI (đợt thứ 11)**; J15>15 s: 440, phân biệt thật 5; J12>12 s: 545, phân biệt thật 18 (§3) | Pool 1004 → 1040 |
| 5 | N11b | **n 56 → 60, median 2,474 → 2,559 s, ĐẠT 53/60** (cả 4 pass a/b/c/d cùng đủ điều kiện — 4 điểm mới) (§4) | Median +0,085 s |
| 6 | RMS=0 (A) | **1 mẫu ở pass b (idx 842); 0 mọi pass còn lại; smoke 0** — chuỗi sạch toàn-6-pass GIỮ 0; chuỗi 5-pass-driver 3 → 0 (ĐỨT) (§8) | Xem §8 |
| 7 | PFR | **0/249** — 0 record pfr ở cả 6 pass (§11) | Lệ pha-1-only (k)-244 |
| 8 | Re-decode [270,300] | **5/5 nhanh hơn**, lũy kế 104/135 → 109/140 (§9) | b nhanh lại sau lần chậm 245 |
| 9 | Drift S2 | **129 cụm / 863 over-bar** — XẤU HƠN 245 (117/763) (§10) | Cụm +12, over-bar +100 |
| 10 | Flush ≥6 s | **ph1 26/41, mọi pha 37/64** — XẤU HƠN 245 (20/41, 29/60) (§6) | Early-rate 70,0% |
| 11 | Sampler v2 | **BẬT lần 2 liên tiếp** (early-rate 14/20 = 70,0% > 15%) — chuỗi BẬT 1 → 2 (§5) | Sampler được minh oan (§6) |
| 12 | Thử nghiệm (A) | **cơ chế ĐẠT lần 9**; đồng hồ CHỜ P2-246 (§14) | Marker DECODE đầu 23:49:43Z |
| 13 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (tự thân); 15 file ngoài round246-p3 trong 4 cửa DECODE, gồm 2 file repo-1 của P1 trong S2 — ghi nhận, parent phán (§13) | Repo-1: 2 file trong S2 |
| 14 | Boot / reboot | **Reboot #204→#205 23:45:21Z, lần 24 liên tiếp**; build/mock/suite trên #204, smoke+driver trên #205, không gián đoạn đo (§13.2) | #204 sống 1.006 s |

**FULL PASS: CHƯA QUYẾT** — T8-246/P4-246/P2-246 chưa nộp lúc P3 viết
(~00:53Z) nên P3 không phán thay; phần đo của P3: J live / J15 / N11b /
playFalse đều ĐẠT, nhưng flush + drift xấu hơn đợt 245 rõ rệt (dưới tải
cao + sampler BẬT lần 2 liên tiếp) và RMS=0 (A) có 1 mẫu ở pass b.

## §2. J live (rebuild ph1) — 36/36, 0 trượt

- **Suite: tsc 0 lỗi (qua build lần 1); 142/142 PASS, 0 bad, exit=0**
  (18 file, chạy 23:46:48–23:49:09Z — xem `suite246-run.log`; lần chạy
  đầu bị reboot giết giữa file 198 (log dừng sau 7 file), P3 chạy lại
  trọn vẹn — xem §13.2; 245: 142/142 — bằng nhau).
- **Smoke lần 2 (chính thức — BOOT_NUM=205 đúng):** exit=0
  (23:55:36–23:58:50Z): decode đầu ph1 7,101 s (loadPreClick 8,30 —
  tải nặng); rebuild ph1 n=2 (max 9,187 s); re-decode ph2 n=1
  (5,831 s); playFalse 0/0; playOk 87/107; bundle `Cj9J5E80` cả hai
  đầu; `playClamped` Δ=5 (ph1 2 + ph2 3); partialFail=0;
  holdLoopRestart 46; holdBranchRestart 0; holdMaxSec 2,871 s.
  **Smoke lần 1 (BOOT_NUM=204 sai nhãn, đã thay bằng lần 2):** chạy
  23:49:43–23:53:04Z trên #205 nhưng JSON ghi num 204 (btime/bootId
  trong JSON đúng của #205); records 2,371; decode đầu 15,967 s
  (loadPreClick 16,12); playOk Δ=176; playFalse 0; playClamped Δ=0;
  holdMaxSec 4,528 s; windowRebuilds Δ=6; pfr 0. JSON lần 1 bị lần 2
  ghi đè cùng tên file — số lần 1 chỉ còn trong log probe
  (`probe-246-longA-normal-smoke.log` dòng 1–21), P3 ghi rõ để
  không ai tưởng lần 1 là smoke chính thức.
- **Driver run 2 `run-all246.sh` (BOOT_NUM=205,
  23:59:21–00:38:18Z):** 5 pass đều OK ngay attempt 1, exit=0,
  không chạy lại. Marker DECODE đặt 1 lần lúc driver khởi động
  (run 2), gỡ khi toàn bộ driver xong + trap. Tải máy lúc driver mở
  (run 2): load 1,74/4,11/2,85; lúc kết thúc: 1,83/2,57/2,47.
  (Driver run 1 bị P3 kill 23:55:08Z để sửa BOOT_NUM 204→205 — xem
  §13.2.)

| Pass | Rebuild ph1 | Decode đầu (s) | Decode ph1 max (s) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 11/11 | 12,017 | 12,017 (#0) | 6,311 s |
| a | 7/7 | 5,999 | 10,835 (#7) | 8,204 s |
| b | 6/6 | 5,287 | 9,476 (#2) | 7,704 s |
| c | 6/6 | 5,005 | 9,080 (#6) | 8,105 s |
| d | 6/6 | 4,539 | 11,330 (#6) | 7,823 s |

- **Tổng 36/36 rebuild ph1, 0 trượt; smoke 2/2 rebuild ph1.**
  (245: 36/36 — bằng nhau; long 11 thay vì 14, a 7 thay vì 5.)
- Decode ph1: long 2,315–12,017 s; a/b/c/d 3,357–11,330 s. Tải máy
  cao lúc mở pass (load1 lúc click a/b/c/d 0,49–1,66 — thấp hơn 245
  nhờ chờ máy rảnh) nhưng preload 15–25 s vẫn đủ mọi rebuild (biên
  hẹp nhất 6,311 s).
- Chờ poll tải giữa các pass: long OK 00:04:54 → a launch ~00:05;
  a OK 00:14:03 → b ~00:14; b OK 00:21:12 → c ~00:21; c OK 00:30:09
  → d ~00:30; d OK 00:38:18 (xem `driver-246.log`).

## §3. J15 — 0/1040, biên 0,318 s KHÔNG ĐỔI (đợt thứ 11 liên tiếp)

- **J15: trượt 0/1040; preload trung bình 18,06 s; kích hoạt nhanh-3x
  0/1040 (0,0%); biên nhỏ nhất khi ĐỦ 0,318 s; trượt: [].**
  (245: 0/1004, cùng biên 0,318 s.)
- **J15>15 s: 440 rebuild** (245: 410 → +30); **phân biệt thật
  (decode-sau >15 s): 5 — KHÔNG ĐỔI, 0 mới.**
- **J12>12 s: 545 rebuild** (245: 512 → +33); **phân biệt thật
  (decode-sau >12 s): 18 — KHÔNG ĐỔI, 0 mới.**
- **MISS MỚI đợt 246: 0** — cả 36 rebuild đợt này đều ĐỦ cả 3 luật
  (D12/H3/H2) theo `drule246-out.txt` ("tong rebuild moi dot 246:
  36", mọi dòng "du ca 3").
- Đánh giá ứng viên (pool 1040 rebuild — xem `r2p246-out.txt` +
  `drule246-out.txt`): D12 trượt 2/1040 (cùng 2 cũ: 224-a #1 thiếu
  12,484 s; 226-c #7 thiếu 17,497 s); D15 trượt 1/1040; D18 trượt
  0/1040; J-max(12,3x+1) trượt 0/1040, biên 0,318 s;
  J15-max(15,3x+1) trượt 0/1040, biên 0,318 s; H2 trượt 0/1040, biên
  1,086 s; H3 trượt 0/1040, biên 0,639 s. P3 KHÔNG đề xuất đổi luật
  (J15 thực tế 0 trượt; các ứng viên chỉ là tham chiếu).
- **Vọt >2×: 70 cặp, 2 mới đợt 246** — c #5 (3,357 → 6,895 s,
  2,05×), long #10 (3,156 → 8,689 s, 2,75×). (245: 68 cặp, 6 mới.)
- P4-246 đối chiếu J15/J12: CHƯA NỘP lúc P3 viết (xem §12).

## §4. N11b — n 56 → 60, median 2,474 → 2,559 s, ĐẠT 53/60

- a-246: decode-đầu 5,999 s, loadPreClick 0,76 → **TÍNH 5,999 s**.
- b-246: decode-đầu 5,287 s, loadPreClick 0,65 → **TÍNH 5,287 s**.
- c-246: decode-đầu 5,005 s, loadPreClick 0,63 → **TÍNH 5,005 s**.
- d-246: decode-đầu 4,539 s, loadPreClick 0,53 → **TÍNH 4,539 s**.
- **Cả 4 pass a/b/c/d cùng đủ điều kiện — 4 điểm mới trong một đợt,
  nhiều nhất kể từ 243** (243: +2, 244: +3, 245: +1).
- **N11b: n=60; sorted=[1,296, 1,516, 1,675, 1,887, 1,907, 1,974,
  1,988, 2,005, 2,008, 2,074, 2,076, 2,089, 2,098, 2,134, 2,16,
  2,187, 2,193, 2,211, 2,214, 2,219, 2,23, 2,277, 2,278, 2,288,
  2,338, 2,38, 2,395, 2,473, 2,475, 2,53, 2,588, 2,592, 2,61, 2,64,
  2,731, 2,851, 3,107, 3,286, 3,287, 3,318, 3,491, 3,576, 3,795,
  3,823, 3,958, 4,001, 4,048, 4,139, 4,519, 4,539, 4,561, 4,621,
  4,693, 5,005, 5,287, 5,999, 6,688, 6,734, 7,007, 8,874];
  median=2,559 s** (trung bình 2 giá trị giữa); **mean=3,199 s; ĐẠT
  (≤5 s)=53/60.** (245: n=56, median 2,474 s, mean 3,056 s, ĐẠT
  52/56 — median ĐỔI +0,085 s, ĐẠT +1. Trong 4 điểm mới chỉ d 4,539
  ĐẠT; a 5,999 / b 5,287 / c 5,005 đều >5 s — 3 điểm mới chậm nhất
  kể từ khi theo dõi kéo median lên.)
- N11b baseline 240 (P3, n=46): median 2,474 s, mean 3,096 s, ĐẠT
  42/46 (nền so sánh — xem `final246-out.txt`).
- Long-246 THAM CHIẾU (không tính vào pool chính): decode-đầu
  12,017 s, loadPreClick 1,21 → KHÔNG eligible (vượt ngưỡng 1,2
  chỉ 0,01).
- P4-246 đối chiếu N11b: CHƯA NỘP lúc P3 viết (xem §12).

## §5. Sampler v2 — BẬT LẦN 2 LIÊN TIẾP (early-rate 70,0% > 15%)

- **Early-rate watcher: CHẠY ĐÚNG.** Watcher kiếp 1 duy nhất (pid
  7567, start 23:49:18Z) — khởi động SAU reboot 23:45:21Z nên KHÔNG
  chết theo reboot (khác 245: watcher kiếp 1 chết theo reboot, phải
  khởi lại kiếp 2); watcher chờ "normal-a OK" rồi chạy
  early-rate246.py lúc 00:14:05Z.
- **Quyết định sampler được xác minh từ log watcher:** long 8/12
  flush ≥6 s, a 6/8 → **EARLY-RATE long+a: 14/20 = 70,0% (ngưỡng
  15%) → QUYET: CHAY sampler v2 cho b/c/d** — đúng luật (f)-221.
  Cờ `SAMPLER246-ON` tạo 00:14:06Z (gate CLEAR lúc tạo — watcher
  kiểm W1 trước khi ghi).
- Sampler chạy: **b n=50 mẫu, c n=50 mẫu, d n=50 mẫu**
  (`flush-pool246-out.txt`: "sampler v2 conc246-b/c/d"); long/a n=0.
  Decode 246 có sampler: n=64 dòng (đều ở b/c/d).
- **Chuỗi BẬT: 1 (245) → 2 (MỞ CHUỖI MỚI — lần thứ hai liên tiếp
  sampler v2 chạy).** Lần BẬT này là đúng luật (flush chậm —
  26/41 ph1 ≥6 s, xem §6), KHÔNG phải lỗi đo.
- Tương quan flush~sampler: xem §6 — sampler được minh oan
  (|r| < 0,25 mọi chỉ số).

## §6. Flush / playClamped / playOk — ĐIỀU TRA FLUSH (nhiệm vụ (3))

- **Flush ≥6 s (5 pass driver): ph1 26/41, mọi pha 37/64** (245:
  20/41 ph1, 29/60 mọi pha — **XẤU HƠN**; long ph1 8/12, a ph1 6/8,
  b ph1 4/7, c ph1 4/7, d ph1 4/7 — xem `final246-out.txt` và danh
  sách CHAM trong `flush-pool246-out.txt` (37 decode chạm flush
  ≥6.000 ms).
  max ph1 (s): long 10,514, a 10,105, b 8,945, c 8,332, d 10,421.
  **Smoke RIÊNG (không tính vào 26/41 — theo quy ước final\*.py
  chỉ đếm normal-\*): first 6,487 s, rebuild ph1 max 9,187 s.**
  P3 ghi rõ để không ai đọc nhầm "26/41" thành "smoke cũng vậy".
- Flush pool (175 file — đã gồm 246): first (cold) ph1 n=152 med
  2,447 mean 3,261 max 17,898; rebuild ph1 n=956 med 3,408 mean
  4,324 max 16,669; re-decode ph2 n=147 med 2,008 mean 2,588 max
  11,486; all ph1 n=1,108 med 3,176 mean 4,178 max 17,898.
  (245: first n=147 med 2,409; rebuild n=920 med 3,227; re-decode
  n=142 med 1,922; all ph1 n=1,067 med 3,111 — median TĂNG ở mọi
  nhóm.)
- Tương quan: flush~load1mean r=+0,195 (n=1,614); flush~cpumean
  r=+0,374. flush/tổng decode: n=1,614 min 0,48 med 0,85 mean 0,84
  max 0,96. Decode CHẠM flush≥6000 ms (246): n=37.
- **Demux >900 ms: 2 trong đợt 246** (a rebuild 953 ms, long first
  1,212 ms); **lũy kế pool 57 → 59.**
- **ĐIỀU TRA NGUYÊN NHÂN FLUSH CHẬM — KẾT LUẬN ĐỢT 246:**
  (a) **Sampler ĐƯỢC MINH OAN:** tương quan flush với mọi chỉ số
  sampler trong 34 decode có sampler (b/c/d): chromeCpu r=−0,041,
  nodeCpu +0,055, iowait −0,150, steal −0,068, busy +0,077,
  D-state +0,036, disk-await −0,230, disk-util −0,241 — TẤT CẢ
  |r| < 0,25 (không tương quan). chromeCpu trong cửa sổ decode của
  b/c/d ≈ 124–137% (sampler tạo tải đúng như thiết kế) nhưng flush
  không nhanh hay chậm theo nó.
  (b) **Chậm tồn tại ĐỘC LẬP với sampler:** long/a (KHÔNG sampler)
  cũng chậm — long 8/12, a 6/8 ph1 ≥6 s; early-rate 70,0% đo TRƯỚC
  khi sampler bật (chỉ long+a).
  (c) **Tải máy giải thích MỘT PHẦN, không đơn điệu:** flush theo
  nhóm load1 — [0,1): n=282 med 2,472; [1,2): n=209 med 3,524;
  [2,5): n=648 med 2,608; [5,8): n=395 med 3,474; [8,100): n=80
  med 5,214. Median tăng ở hai đầu nhưng [1,2) cao hơn [2,5),
  và phương sai rất lớn ở MỌI mức (ở [0,1): min 901 ms, max
  10,742 ms — chậm cả khi máy rảnh).
  (d) **Nguyên nhân chính VẪN CHƯA XÁC ĐỊNH:** flush chiếm ~85%
  thời gian decode (med 0,85) và chậm cả khi load thấp lẫn khi
  sampler tắt — không phải do sampler, không chỉ do load. Nợ
  chuyển tiếp: đo sâu flush ở đợt sau (tương quan flush với số
  frame đã feed / trạng thái decoder / GC — cần dữ kiện mới, P3
  không đoán). P3 ghi rõ để T10/parent khỏi tưởng đã tìm ra
  nguyên nhân.
- **playClamped: Δ tổng 34 (ph1 16, ph2 18): long 4 (ph1 0 + ph2 4),
  a 7 (4+3), b 5 (3+2), c 4 (2+2), d 9 (5+4) + smoke 5 (2+3).
  Trong 34 lần: 30 sự kiện (4 sự kiện +2: a ph1 idx 237, d ph1 idx
  231, smoke ph1 idx 272, smoke ph2 idx 1501); 29 sự kiện ở mép
  TRÊN 300,2–300,5 (nhánh tickEntry (iii)); 1 sự kiện ở mép DƯỚI
  (nhánh C3-LOOP (i)) — xem §7.3.** (245: ph1 9, ph2 17, tổng 26 —
  đợt này NHIỀU HƠN vì d ph1 5 clamp và long ph2 4 clamp.)
- **playOk:** ph1 1,274 (long 370, a 229, b 225, c 224, d 226); ph2
  534 (long 109, a 110, b 105, c 104, d 106); smoke 87/107.
  (245: ph1 1,290, ph2 552; smoke 66/95 — ph1/ph2 driver đều THẤP
  HƠN một chút vì ít record hơn: driver 24,940 record vs 25,146 ở
  245; mọi pass đều exit=0, JSON đầy đủ, không partialFail.)
  partialFail = 0 mọi pass driver + smoke.
- P4-246 đối chiếu: CHƯA NỘP lúc P3 viết (xem §12).

## §7. playFalse — 0 hit + 1 clamp (i) tại mép dưới + mock A/B/C PASS

### 7.1. Đợt 246 — 0 hit (kiểm trực tiếp `pf246-out.txt` + counter JSON)

| Pass | ph1 playFalse Δ | ph2 playFalse Δ | ph1 playOk Δ | ph2 playOk Δ | holdBranchRestart Δ |
|---|---|---|---|---|---|
| long | 0 | 0 | 370 | 109 | 0 |
| a | 0 | 0 | 229 | 110 | 0 |
| b | 0 | 0 | 225 | 105 | 0 |
| c | 0 | 0 | 224 | 104 | 0 |
| d | 0 | 0 | 226 | 106 | 0 |
| smoke | 0 | 0 | 87 | 107 | 0 |

- **Tổng playFalse đợt 246 = 0 — tổng qua 231–246 GIỮ 13 hit**
  (231:2, 232:2, 233:3, 234:0, 235:1, 236:1, 237:0, 240:1, 241:3,
  242:0, 243:0, 244:0, 245:0, 246:0).
- **Số lần replay (holdLoopRestart Δ>0) tại ph ≤270,6 — đếm độc lập
  từ JSON (script đếm trực tiếp trong lượt này, không dùng lại số
  P4): TỔNG 270 (ph1 227, ph2 43): a 41 (34+7), b 53 (44+9), c 50
  (41+9), d 46 (41+5), long 72 (67+5), smoke 8 (0+8). Không lần nào
  hlr nhảy >1 giữa 2 record kề (đếm chính xác, không ước lượng).**
  Trong 270 lần: **1 lần có clamp tại mép dưới** (xem §7.3); 269 lần
  còn lại lặp thành công ngay vì đoạn nằm TRONG cửa sổ mới — giống
  304 lần đợt 245. (245: P3 đếm độc lập 304 lần (ph1 261, ph2 43),
  trong đó 0 lần clamp tại mép.)

### 7.2. Bundle guard + mock A/B re-run + kịch bản C

- **Build bundle MỚI (23:43:50Z, gate CLEAR):** md5 source
  `5ebec720…` xác minh trước build; `npm run build` (tsc && vite
  build): tsc 0 lỗi, vite ✓ built in 17,78 s; bundle
  `index-Cj9J5E80.js` 1.794.473 B, md5
  `ff68f158dae973d429d19653c55202f7` — TRÙNG md5 với bundle batch
  của P4-245 (source không đổi sau build 19:15Z của P4-245; wiring
  guard không đổi — md5 `5ebec720…` giữ nguyên). Guard đã xác minh
  TRONG bundle minified: `windowJustRebuiltAtCtxSec` ×11; đoạn guard
  `windowJustRebuiltAtCtxSec!==null&&this.ctx.currentTime-o.windowJustRebuiltAtCtxSec<=3`
  + `clampSampleOffsetToWindow(o.segStartSample)` (nhánh (i));
  `skipReplay` là biến cục bộ nên bị minify mất tên — không đếm
  được bằng grep (ghi rõ, không giấu); nhánh skip vẫn kiểm bằng đọc
  code + mock (xem dưới).
- **Mock test trên bản GUARD** (`reverseAudio246P3.test.ts` — bản sao
  test 245, chỉ đổi 245→246; chạy 23:45Z — test chạy trên source
  guard, bundle build sau từ cùng source md5 đã xác minh):
  - **Kịch bản A (ép trigger — ngoài mép 67 mẫu = 0,0670 s):**
    lần lặp 1: pc+1, po+1, hlr+1, pf+0, hbr+0, relStart=0 (clamp
    về đúng mép dưới); lần lặp 2: pc+0, po+1, hlr+1, pf+0.
    **PASS** — guard tươi + ngoài 67 mẫu ≤ 1 s → clamp nổ đúng
    chỗ, y hệt bản rút gọn.
  - **Kịch bản B (đối chứng 242 — trong cửa sổ 33 mẫu):** lần lặp
    1: pc+0, po+1, hlr+1, pf+0, relStart=0,033; lần lặp 2: pc+0,
    hlr+1, pf+0. **PASS** — test vẫn phân biệt trong/ngoài cửa sổ.
  - **Kịch bản C (biên skip: ngoài mép 301 mẫu = 0,3010 s):**
    đoạn bắt đầu tại 270,8333, đóng băng tại 270,5333 (đi xuống 9
    tick = 0,3 s ctx, chưa chạm restart-exact ở 0,4 s); tổng qua
    các lần lặp (i) sau bước đi xuống: **pc=1, po=2, hlr=2, pf=0,
    hbr=0** (sau 12 tick poll) — **PASS**: ngoài 0,3 s (gần cực
    đại đạt được sạch qua đường hold) vẫn CLAMP, không skip, không
    false. Số giống hệt 245 (mock không đổi vì guard không đổi).
  - **Đối chứng không-fix** (`ab-nofix246.ts` + bản copy wiring gỡ
    4 dòng fix — chạy 23:45Z): cùng kịch bản A cho pf+1, hbr+1,
    po+1, pc+1, hlr+0 — **đúng chữ ký 3 hit đợt 241**. Lần lặp 2:
    pc+0, hlr+1, pf+0. **AB-NOFIX: PASS.**
- **Nợ test skip > 1 s — ĐÃ ĐÓNG ở (m)-245** (parent chấp nhận kết
  luận KHÔNG-THỂ-NỔ-QUA-HOLD của P3-245 + kịch bản C PASS). P3-246
  không mở lại nợ này; kịch bản C chạy lại đợt này để xác nhận
  guard không thoái hóa.
- **Suite + tsc sau guard: 142/142 PASS, 0 bad; tsc 0 lỗi**
  (chạy 23:46:48–23:49:09Z — xem §2).

### 7.3. Kiểm chứng bằng trigger thật — 1 clamp (i) tại mép dưới

P3 quét TỪNG lần `playClamped` tăng trong cả 6 JSON (script
`clamp-scan246.py` — đọc `records[].c.playClamped`, phân pha theo
`ph2`; đếm trực tiếp pc Δ từ JSON khớp: tổng Δ 34 = 30 sự kiện + 4
sự kiện +2): **34 lần clamp Δ, 33 lần ở mép trên + 1 lần ở mép
dưới**:

- a: 7 (ph1 idx 236/237/239 @300,43/300,33/300,27 + ph2 idx
  3289/3290/3317 @300,47/300,43/300,37 — đều dhlr=+0).
- b: 5 (ph1 idx 216/217/249 + ph2 idx 3401/3402 — đều mép trên).
- c: 4 (ph1 idx 238/240 @300,37/300,23 + ph2 idx 3371 @300,37 +
  **ph2 idx 4549 @270,4667 — MẸP DƯỚI (i), xem dưới**).
- d: 9 (ph1 idx 204/231/233/234 + ph2 idx 3245/3246/3267/3268 —
  đều mép trên).
- long: 4 (ph2 idx 5116/5117/5130/5131 — đều mép trên; ph1 0 clamp).
- smoke: 5 (ph1 idx 272 @300,23 + ph2 idx 1477/1501 @300,47/300,37
  — đều mép trên).
- Cả 34 lần đều trên **bundle guard** (`Cj9J5E80` cả hai đầu ở cả 6
  JSON).
- **Sự kiện (i) — c ph2 idx 4549, ph 270,4667:** ph ĐÓNG BĂNG tại
  270,4667 trong 6 record liên tiếp (idx 4543–4548, ~90 ms wall,
  ctxT 126,98→127,07) rồi tại idx 4549: pc 3→4 (+1), hlr 87→88
  (+1), po 314→315 (+1), pf +0, hbr +0, rb 10 (không rebuild);
  sau clamp ph nhích tiếp xuống 270,4333 (idx 4551) — tiếng không
  đứt (rms 0,3143→0,3568). **P3 xác định đây là clamp nhánh (i)
  C3-LOOP:** (a) chữ ký pc+1 kèm hlr+1 cùng tick — chỉ nhánh (i)
  mới cho chữ ký này (đọc code `reverseAudioWiring.ts:587–622`:
  nhánh (i) clamp rồi `playSegment` thành công → playOk+1 và
  holdLoopRestart+1; nhánh (iii) tickEntry clamp cho dhlr=+0);
  (b) xảy ra trong lúc hold (ph đóng băng 6 record trước clamp);
  (c) tại vùng mép dưới (ph 270,4667 — thấp hơn mép 270,5333 đúng
  0,0667 s = 2 tick: playhead đã trôi 2 tick qua mép trước khi tick
  hold kịp clamp). Script `clamp-scan246.py` gắn nhãn sự kiện này
  là "KHAC" vì band (i) của nó là 270,53–270,54 (ph đúng mép) —
  P3 ghi rõ lý do phân loại lại ở đây, không giấu nhãn gốc.
- **Kết luận: nhánh (i) VẪN NỔ ĐÚNG khi đoạn thực sự ngoài mép —
  lần đầu có clamp (i) trong driver thật kể từ 244** (243: 2, 244: 2,
  245: 0, 246: 1). 269 lần replay còn lại lặp sạch vì đoạn nằm TRONG
  cửa sổ mới sau rebuild. Mock A + C + trigger thật lần này là
  bằng chứng đầy đủ cho BẢN GUARD.

## §8. RMS=0 (A) — 1 mẫu ở pass b; smoke 0 mẫu — chuỗi 5-pass-driver ĐỨT

- **RMS=0 (A) sau tiếng đầu: 1 mẫu ở pass b (idx 842)**; 0 mẫu ở
  long/a/c/d (idx=[] mọi pass còn lại — `final246-out.txt` +
  `extract246-out.txt`): idx 842: t=45.520 ms, ctxT 28,241, ph
  280,53333333333336, loaded=1, c.rb=1; **(B) chuỗi ≥3 = 0 mọi pass
  driver.** (Lưu ý: `extract246-out.txt` in "1 mau idx=[]" cho pass
  b — lỗi in của extract (không liệt kê idx); số idx chi tiết lấy
  từ `final246-out.txt`, đã kiểm trực tiếp từ JSON: record idx 842
  của b có rms=0 sau tiếng đầu, đúng 1 mẫu.)
- Tiếng đầu idx: long 276, a 236, b 217, c 238, d 204, smoke 272.
  (245: long 282, a 209, b 108, c 220, d 246, smoke 336.)
- **Smoke: 0 mẫu RMS=0** (idx=[]) — sạch lại sau 2 mẫu ở 245.
- Vị trí mẫu b idx 842: ph 280,5333 — KHÔNG phải mép 270,5333,
  không liên quan guard (A). Chỉ 1 mẫu ≈ 10 ms, KHÔNG phải khoảng
  lặng dài.
- **Chuỗi sạch:** theo cách đếm đứng (cả 6 pass gồm smoke): **GIỮ 0
  (đã đứt từ 245 — đợt này smoke sạch nhưng b có 1 mẫu).** Theo
  cách đếm riêng 5 pass driver: **3 → 0 (ĐỨT — vì b 1 mẫu).** P3 ghi
  CẢ HAI số để parent quyết cách đếm đứng — KHÔNG giấu số nào.
  Nợ (1)-224 vẫn mở (cần chuỗi sạch dài hơn).
- P4-246 đối chiếu RMS=0: CHƯA NỘP lúc P3 viết (xem §12).

## §9. Re-decode [270,300] — 5/5 nhanh hơn

- long −8.320 ms (lần 1 decode 12,017 s vs lần 2 3,697 s; chênh
  flush −7.387 ms), a −1.558 ms, b −1.693 ms, c −491 ms, d −709 ms.
- **Lũy kế: 104/135 (qua 245) + 5/5 = 109/140.** b nhanh lại sau
  lần re-decode CHẬM ĐẦU TIÊN ở 245 (+1.789 ms) — chậm 245 là do
  tải nhất thời, không phải lỗi re-decode.
- Smoke: re-decode ph2 n=1 (không tính vào 5 pass chính).
- P4-246 khớp: CHƯA NỘP lúc P3 viết (xem §12).

## §10. Drift S2 — cụm + over-bar đều TĂNG (129 cụm / 863 over-bar)

- **Cluster: 129 (long 38, a 23, b 22, c 20, d 26)** — TĂNG 12 so
  với 117 đợt 245 (long 53, a 16, b 13, c 15, d 20). Long giảm
  (53 → 38) nhưng a/b/c/d đều tăng.
- **Over-bar mẫu S2 (THO, từ analyze): 863 (long 258, a 188, b 99,
  c 112, d 206)** — TĂNG 100 so với 763 đợt 245 (long 273, a 96,
  b 171, c 113, d 110). Đối chiếu thô (analyze): FROZEN over-bar
  (long 248, a 185, b 94, c 106, d 199) + MOVING (long 10, a 3,
  b 5, c 6, d 7) = 863 (5 pass chính) — S2 == thô lần này theo
  tổng FROZEN+MOVING (245: S2 thấp hơn thô 1); + smoke FROZEN 40
  + MOVING 1 = 41; tổng thô 904.
- **S2-lọc của dive (bộ lọc lagging-peak): 852** (long 254, a 187,
  b 97, c 109, d 205) — thấp hơn thô 11 mẫu do bộ lọc loại 11 mẫu
  lagging-peak (long 4, a 1, b 2, c 3, d 1). Số headline đợt này
  lấy 863 (thô ph1, khớp P3 §10-245); số lọc 852 ghi rõ ở đây để
  không ai đọc nhầm thành lệch.
- THO med/p90/max (probe KẾT LUẬN): long FROZEN 0,222/0,493/0,696,
  MOVING 0,067/0,144/0,819; a FROZEN 0,300/0,519/0,826, MOVING
  0,081/0,167/0,826; b FROZEN 0,222/0,485/0,726, MOVING 0,074/0,163/
  0,837; c FROZEN 0,311/0,481/0,711, MOVING 0,081/0,163/0,815; d
  FROZEN 0,233/0,504/0,893, MOVING 0,081/0,163/0,826; smoke FROZEN
  0,319/0,496/0,685, MOVING 0,081/0,159/0,678.
  (245: long 0,233/0,485/1,593; a 0,141/0,430/0,593; b 0,241/0,496/
  0,837; c 0,196/0,444/0,604; d 0,215/0,448/0,604; smoke 0,267/0,481/
  0,619 — med FROZEN TĂNG ở a/c/d/smoke, GIẢM ở long/b; max GIẢM
  MẠNH ở long (1,593 → 0,696 — không còn spike như 245) nhưng TĂNG
  ở d (0,604 → 0,893).)
- S2 kept: xem `longA246-dive-{long,a,b,c,d}.log` (129 cụm).
- holdMax (countersEnd JSON — số CHUẨN, xem §12.1): long 3,733 s,
  a 3,039, b 3,320, c 2,514, d 2,615, smoke 2,871 (probe countersEnd;
  analyze ghi cùng số đợt này — xem §12.1).
  (245: long 4,058, a 2,569, b 2,778, c 2,752, d 2,664, smoke
  3,942 — số countersEnd, đã đính chính ở §12.1.)
- **Cụm lớn nhất / max-drift từng pass (dive):** long biggest
  n=9 @ph 290,4333 (drift −0,619..−0,537); a biggest n=5
  @ph 270,5333 (drift −0,637..−0,556); b biggest n=1 (không có cụm
  lớn — mọi cụm n=1); c biggest n=1; d biggest n=27 @ph 300,27–
  300,33 (vùng clamp, drift −0,893..−0,570, t 17,78–18,61 s).
  **3 cụm đúng tại ph 270,5333 (đều ở pass a: n=11/3/8, drift
  −0,530 hằng số — playhead đóng băng tại mép trong lúc hold;
  KHÔNG kèm clamp nào — xem §7.3).** (245: 0 cụm tại 270,5333;
  244: long có cụm 2 tại 270,5333.)
- Ghi nhận: drift xấu hơn về số lượng (cụm +12, over-bar +100) —
  trùng với flush chậm (26/41 ≥6 s) + sampler BẬT lần 2 + tải cao
  lúc đo. Đây là drift do TẢI/điều kiện đo + sampler, không phải
  do fix (A) — fix chỉ chạm guard clamp, không động logic
  drift/hold; playOk/holdLoopRestart vẫn chạy bình thường
  (hlr 70–114/pass driver).
- P4-246 §7: CHƯA NỘP lúc P3 viết (xem §12).

## §11. PFR — 0/249 (0 record pfr ở cả 6 pass)

- **0 record pfr trong cả 6 JSON** (smoke 2.801 record + 5 JSON
  driver 24.940 record).
- **Lũy kế: 243 (qua 245) + 6 lần load đợt 246 = 249; tử số 0 + 0
  = 0 → PFR 0/249** (theo lệ pha-1-only của parent (k)-244 — P3
  đếm cả 6 pass nhưng cả 6 đều 0 nên hai cách đếm trùng nhau đợt
  này). (245: 0/243.)
- P4-246 khớp: CHƯA NỘP lúc P3 viết (xem §12).

## §12. Đối chiếu P4-246 + P2-246 — CHƯA NỘP lúc P3 viết (~00:53Z)

- P4-246 chưa nộp LIMITS (`docs/PHASE9_ROUND246_P4_LIMITS.md` chưa
  có). P2-246 chưa nộp LIMITS (`docs/PHASE9_ROUND246_P2_LIMITS.md`
  chưa có). T2/T4/T8/T9-246 chưa nộp LIMITS.
- Đã nộp lúc P3 viết: T01-246 (23:48:06Z), T5-246 (00:43:34Z),
  T56-246, T7-246 (xem §15).
- P3 sẽ bổ sung §12 khi P4/P2 nộp (trước khi T10 đóng) nếu kịp; nếu
  không, đối chiếu thuộc về T10/parent. Các số P3 đã tự kiểm bằng
  2 cách độc lập ở những chỗ có thể (clamp-scan + đếm trực tiếp từ
  JSON cho playClamped/playOk/hlr — clamp-scan 30 sự kiện = 34 Δ;
  đếm trực tiếp pc Δ tổng 34, ph1 16 / ph2 18 — khớp nhau; replay
  ph≤270,6: clamp-scan 270 = đếm trực tiếp 270 (ph1 227 / ph2 43)
  — khớp nhau; holdMax: analyze "cuối" = countersEnd mọi pass —
  khớp nhau, xem §12.1).

### 12.1. GIẢI QUYẾT 2 mâu thuẫn (n)(11)/(12) đợt 245 — P3-246 đã làm xong

- **(n)(11) holdMax P3 vs P4 đợt 245 — P4 ĐÚNG; P3-245 §10 SAI ở
  a/b.** Nguyên nhân đã xác định bằng đọc code + đếm lại trực
  tiếp: số "holdMaxSec cuối" trong `analyze245-out.txt` là
  snapshot của **record PH1 CUỐI CÙNG** (`analyze245.py` dòng 166:
  `c1 = last['c']` — chỉ tính trên record ph1), KHÔNG phải
  countersEnd (giá trị cuối lúc ghi JSON). Ở 245, hold vẫn tăng
  sau record ph1 cuối ở pass a (2,200 → 2,569) và b (2,348 →
  2,778) — vì vậy số P3 §10 thấp hơn countersEnd; ở c/d/long/
  smoke hai số trùng nhau (2,752 / 2,664 / 4,058 / 3,942). P4-245
  lấy số từ countersEnd JSON + phase output — ĐÚNG. **Quy ước
  đứng từ đợt này: holdMax lấy từ countersEnd.** Kiểm đợt 246:
  analyze "cuối" = countersEnd mọi pass (long 3,733, a 3,039, b
  3,320, c 2,514, d 2,615, smoke 2,871 — khớp từng số). **Đề xuất
  parent đính chính P3-245 §10: a 2,200 → 2,569; b 2,348 → 2,778**
  (c/d/long/smoke giữ nguyên) — không ảnh hưởng verdict (holdMax
  không phải tiêu chí pass/fail).
- **(n)(12) chênh lệch đếm DECODE 47 vs 48 file đợt 245 — P4
  ĐÚNG; tổng = 48.** Đếm lại trên đĩa với cùng cửa C
  18:04:41–18:55:45Z 06/12: P1 **45 file** (43 trong `out/` + 2
  top-level `render-245-run.out` / `render-245.log`) + T56 2 =
  **47 cửa C**; + cửa A 1 (P2 `volkey245-preview-run3.json`) +
  cửa B 0 = **48**. P3 đếm "44 file trong out/" nhưng trên đĩa chỉ
  có 43 (đếm theo variant: bal 10 + stab10 9 + stab20 10 + strong
  10 + static-none 4 = 43) — P3 đếm thừa 1 file, không liệt kê
  từng file nên không xác định được file nào bị đếm trùng (có thể
  đếm trùng 1 file, hoặc 1 file bị xóa/đổi tên sau khi P3 quét
  ~19:02Z — P3 ghi rõ giới hạn này). **Đề xuất parent chốt tổng
  DECODE 245 = 48 file** (thay vì 47 của P3-245).

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| S1 (smoke lần 1) | 23:49:43 | 23:53:04 | smoke (#205, BOOT_NUM sai 204) | JSON bị smoke lần 2 ghi đè |
| D1 (driver run 1) | 23:53:44 | 23:55:08 | long (kill, chưa JSON) | Kill để sửa BOOT_NUM 204→205; trap gỡ marker |
| S2 (smoke lần 2) | 23:55:36 | 23:58:50 | smoke (#205, BOOT_NUM đúng) | Smoke chính thức |
| D2 (driver run 2) | 23:59:21 | 00:38:18 | long+a+b+c+d (#205) | exit=0; 5/5 OK att1; marker đặt 1 lần, gỡ khi toàn bộ driver xong + trap |

- **(A): marker DECODE đầu tiên của P3: 23:49:43Z (13m52s sau khi
  đợt mở 23:35:51Z)** — KHÔNG mở DECODE trong 10 phút đầu đợt.
  Suite chạy 23:46:48–23:49:09Z KHÔNG mở DECODE (node test). Mock
  test + ab-nofix 23:45Z KHÔNG mở DECODE (node test). Build bundle
  23:43:50Z KHÔNG mở DECODE (gate CLEAR trước khi build).
- **Lần kiểm gate của P3:** build CLEAR 23:43:42Z; suite CLEAR
  23:46:48Z; watcher start CLEAR 23:49:18Z; smoke1 CLEAR 23:49:43Z
  (chuỗi trong `run-smoke246.sh` — kiểm W1 trước khi chạy);
  driver run 1 CLEAR 23:53:44Z; kill orphans theo PID 23:55:08–
  23:55:23Z (marker đã được trap gỡ); smoke2 CLEAR 23:55:36Z;
  driver run 2 CLEAR 23:59:21Z; analysis CLEAR 00:38:39Z (chuỗi
  `&&`, mọi bước kiểm lại W1 sau bước — log `analysis246.log`
  không có dòng "W1 MO GIUA BUOC"); clamp-scan CLEAR ~00:43Z; ghi
  LIMITS này CLEAR 00:53:22Z (check-gate246.sh trước khi viết +
  write-limits246.sh kiểm lại lúc ghi).
- **Cửa W1 trong đợt 246 (theo P3): KHÔNG CÓ cửa nào P3 gặp.**
  P3 kiểm 6 marker trước mọi lần ghi; driver script kiểm W1 trước
  mỗi pass (không W1 nào chặn pass). T4-246 chưa nộp nên P3 không
  biết T4 có mở cửa W1 nào sau khi P3 viết LIMITS hay không — ghi
  rõ để T10/parent khỏi tưởng P3 đã xác nhận toàn đợt. T56-246 đã
  nộp: 0 cửa W1 quan sát được (xem §15).
- **Quét cửa DECODE** (find `-newermt` theo 4 cửa, biên tường minh;
  phạm vi quét: toàn bộ hidden_files + `repo-1/docs` +
  `repo-1/apps/web/src` + `repo-1/benchmarks` +
  `repo-1/apps/web/scripts` + `repo-1/apps/web/dist`; đồng hồ các
  luồng lệch ~±33 s):
  - Cửa S1 23:49:43–23:53:04Z: **11 file ngoài round246-p3.**
  - Cửa D1 23:53:44–23:55:08Z: **1 file ngoài round246-p3.**
  - Cửa S2 23:55:36–23:58:50Z: **3 file ngoài round246-p3**
    (gồm 2 file repo-1).
  - Cửa D2 23:59:21–00:38:18Z: **0 file.**
  - Khe G1 23:53:04–23:53:44Z: 3 file (P2 `watch-pan-b.log`,
    T9 `driver.out` + `headroom-log.txt` — KHÔNG trong cửa).
  - Khe G2 23:55:08–23:55:36Z: 1 file (P2 `watch-pan-b2.log` —
    KHÔNG trong cửa; scan ước lượng ban đầu của P3 dùng biên
    23:55:30Z đã bắt nhầm file này vào S2 — P3 đính chính tại đây
    sau khi kiểm mtime chính xác: file mtime 23:55:31Z, TRƯỚC khi
    marker S2 lên 23:55:36Z).
  - **Repo-1: 2 file trong S2** (theo phạm vi quét trên).
  - Chi tiết cửa S1 (mtime Z): P2 1
    (`round246-p2/pan246b-results-crosscheck.json` 23:50:42Z); T5 2
    (`round246-t5/apt-history-205-live-2350Z.txt` +
    `dpkg-log-205-live-2350Z.txt` 23:50:29Z — T5 tự báo vi phạm,
    xem dưới); T8 4 (`round246-t8/extract-246t8.py`,
    `test-o8gate-glob-246t8.sh`, `test-waiter-glob-246t8.sh`,
    `wait-gate-246t8.sh`); T9 4 (`round246-t9/autotrigger-nohup2.out`,
    `b2watch-nohup2.out`, `driver-nohup2.out`, `sampler-nohup2.out`).
  - Chi tiết cửa D1: P2 1 (`pan246b-results-crosscheck2.json`
    23:54:07Z).
  - Chi tiết cửa S2: P2 1 (`pan246b-results-crosscheck3.json`
    23:56:28Z); P1 2 (`repo-1/apps/web/src/lib/stabilizePreview.ts`
    23:57:21Z + `stabilizePreview246P1.test.ts` 23:58:16Z).
  - **Tổng trong 4 cửa: 15 file ngoài round246-p3.**
  - P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent
    phán (tiền lệ 241/242/243/244/245). Riêng T5: 2 file snapshot
    #205 ghi 23:50:29Z trong cửa S1 — T5-246 §7 TỰ BÁO vi phạm
    (marker lên 23:49:43Z, lệnh kiểm thấy marker HIỆN nhưng `cp`
    vẫn chạy vô điều kiện). **Chủ cửa S1 là smoke lần 1 của P3**
    (marker lên 23:49:43Z — T5-246 §7 để ngỏ "có thể là P4-246
    hoặc lượt chạy trước của P3", P3 xác nhận tại đây: marker
    23:49:43Z là của smoke1 P3-246).
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 246
  (tự thân).** Mọi lần ghi repo của P3 (probe, test, LIMITS,
  paths) đều sau gate CLEAR và ngoài cửa DECODE. Mọi lần ghi
  hidden_files (analysis outputs, suite log, clamp-scan) đều sau
  GO 00:38:18Z hoặc gate CLEAR.
- Ghi chú quy trình: (1) Lệnh `cp -a round245-p3 round246-p3` khi
  thư mục đích đã tồn tại (P3 `mkdir` trước) đã copy lồng nhau
  thành `round246-p3/round245-p3/` + `cp -a` trả exit != 0 vì
  không preserve được ownership — P3 dọn tay bằng `mv` lên trên
  + `rmdir`, không mất file nào; bài học: copy kit sang thư mục
  CHƯA tồn tại, hoặc dùng `cp -a src/. dest/`. (2) `pkill -f`
  vẫn cấm dùng (bài học 245) — P3 kill driver/orphan theo PID
  (13074, 13083, 13093). (3) Quét find toàn bộ hidden_files vẫn
  chậm (~3 phút/4 cửa) — chấp nhận được, không cần đổi.

### 13.2. Reboot #204→#205 giữa đợt — ẢNH HƯỞNG LÊN ĐO P3

- Reboot **#204→#205 lúc 23:45:21Z** (btime 1796600721; boot_id
  mới `27c587da-14c8-4d8a-8c44-e6455b2fd292`), **lần thứ 24 liên
  tiếp**; #204 sống 1.006 s. Kiểm trực tiếp lúc mở đợt (btime
  1796599715) + lúc viết (`/proc/stat` btime 1796600721, boot_id
  khớp, uptime từ 23:45:21Z). T01-246/T5-246/T56-246 đồng thuận
  #204 là boot lúc mở đợt + lần 23 (T5-246/T56-246 đã ghi nhận
  reboot #204→#205 lần 24).
- Reboot xảy ra ĐÚNG LÚC suite chạy: lần chạy suite đầu
  (23:46:48Z) bị service restart giết giữa file 198 (log dừng sau
  7 file, không có dòng TONG); P3 chạy lại trọn vẹn 23:46:48–
  23:49:09Z trên #205 (142/142 PASS — xem §2). Build (23:43:50Z)
  + mock/ab-nofix (23:45Z) chạy trên #204, TRƯỚC reboot — bundle
  `Cj9J5E80` build trên #204 vẫn dùng cho toàn bộ đo trên #205
  (md5 khớp, guard đã xác minh trong bundle).
- Smoke lần 1 chạy 23:49:43Z trên #205 nhưng JSON ghi BOOT_NUM=204
  (sai nhãn — btime/bootId trong JSON đúng của #205); P3 kill
  driver run 1 (23:53:44–23:55:08Z, long probe mới ghi được ~1
  phút, chưa viết JSON — không mất dữ liệu đo nào ngoài ~1 phút
  ghi dở; orphan probe (pid 13083) + chrome (pid 13093) kill tay
  theo PID sau đó, ports 4376/9400 đã free trước khi chạy lại).
  Driver run 2 (23:59:21–00:38:18Z) chạy TRỌN VẸN trên #205, 5/5
  OK att1 — số đo P3 toàn bộ trên #205 (trừ build/mock/suite
  trên #204, ghi rõ ở trên).
- Early-rate watcher khởi động 23:49:18Z (SAU reboot) nên không bị
  giết; chạy đúng, xem §5.
- /tmp (tmpfs wipe): P3 không để file nào ở /tmp đợt này (bài học
  244: mọi script/output đều trong round246-p3). Không file nào
  của P3 bị mất do reboot.
- hidden_files (đĩa bền): CÒN NGUYÊN. Kit `round246-p3/` + mọi
  script/output/JSON đều tạo trên #204/#205 và còn đủ trên đĩa lúc
  viết (kiểm `ls` trực tiếp 00:42Z). Không file nào của P3 cần
  khôi phục.
- KHÔNG chạy lại phần nào của build/mock (bundle đã xác minh);
  KHÔNG viết lại verdict nào (mọi verdict đo trên #205, trừ
  build/mock/suite ghi rõ chạy trên #204).

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ ĐẠT LẦN 9, ĐỒNG HỒ CHỜ P2-246

- **Cơ chế: ĐẠT lần 9.** P3 KHÔNG mở DECODE trong 10 phút đầu đợt
  (23:35:51–23:45:51Z): marker DECODE đầu tiên 23:49:43Z (smoke
  lần 1), 13m52s sau khi đợt mở. Chuỗi cơ chế: (k)-245 ghi ĐẠT lần
  8 → **lần 9**. Đối chiếu slot nặng long+a chờ P2-246 (chưa nộp
  lúc P3 viết — P2-245 §5 từng xác nhận "P3 CHƯA mở DECODE tới
  06:07Z"; P3-246 không tự xác nhận thay P2).
- **Đồng hồ: CHỜ P2-246** (chưa nộp lúc P3 viết). P2-245: đồng hồ
  media 0/4 FAIL (chuẩn mới (P2 §4.3): phán trên 2 lần chạy yên
  q1/q2, yên = load1 ≤ 3,0). Đợt này P3 không phán đồng hồ thay P2.
- **Kết luận: (A) GIỮ làm lệ đứng; bằng chứng trigger thật cho
  BẢN GUARD đã đủ từ 243/244 + mock A/C đợt này + 1 clamp (i)
  thật đợt này** (xem §7.3). Chờ P2-246 để chốt đồng hồ đợt này.

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **T01-246 — ĐÃ NỘP** (LIMITS trong docs, 25.774 B, viết
  23:48:06Z): survey boot #204 12/12 KHỚP; append GAP §173;
  reboot #203→#204 lần 23; cache 175 .deb trên #204 (mẫu
  cache-sống thứ 2 sau #199). Câu "KHÔNG có reboot mới trong đợt
  246" — **LỖI THỜI sau reboot 23:45:21Z** (cùng mẫu (n)(6)-244 /
  T01-245, không phải lỗi phương pháp của T01: dữ kiện survey thu
  23:40–23:44Z, TRƯỚC reboot; LIMITS viết 23:48:06Z, SAU reboot
  2m45s — T56-246 đã ghi F-246-T56-11 cho việc này). Nội dung khác
  xem LIMITS T01.
- **T5-246 — ĐÃ NỘP** (LIMITS trong docs, 29.952 B, 00:43:34Z):
  Replay #200/#201 = KHÔNG ĐỦ DỮ KIỆN (đề xuất); #202 = KHÔNG
  CHẠY (đề xuất); chuỗi FULL 2 → 0 nếu parent chấp nhận cả ba;
  pin #201/#202 = KHÔNG GHIM (đề xuất, T5 đếm độc lập 18/18 MATCH
  với `t9-245-pin201.out`); E-247 VẪN MỞ (không có lần ghìm mới);
  Fold GIỮ #17; libevent-2.1-7 NO candidate lần 33; **T5 tự báo 1
  vi phạm DECODE** (2 file snapshot #205 23:50:29Z trong cửa S1 —
  xem §13.1). #204 sống 1.006 s, chết 23:45:21Z; #205 replay chạy
  xong 172 cài đặt (23:47:31–23:54:09Z). Nội dung khác xem LIMITS T5.
- **T56-246 — ĐÃ NỘP** (LIMITS trong docs): watcher-246 đang chạy
  trên #205 (pid 35689, START 00:42:36Z); POSTBOOT #203 =
  UNDETERMINED (đề xuất); **#204 = FAIL (đề xuất, caveat: không có
  poll chính thức)**; **#205 = PASS (đề xuất)** — poll0 + poll1
  byte-identical PASS; reboot lần 23 + 24; prune 115: 0 ứng viên;
  STALE 19 → 20; **1 cửa DECODE (P3 driver 23:55:36–00:38:18Z
  ~42m42s — T56 bị chặn ghi suốt cửa, 0 lần ghi trong cửa)**; 0
  cửa W1. Nội dung khác xem LIMITS T56.
- **T7-246 — ĐÃ NỘP** (LIMITS trong docs): CA #77 KHÔNG TÍNH
  (parent đã phán ở §14.2-245); 01f9f23f KHÔNG CHIẾM SỐ CA; **CA
  #78 = run d93170b1 (run này) — CHƯA PHÁN**; **OUTAGE MỚI #21**
  (gap max 10.647,766 s trong cửa sổ đợt 245 đầy đủ); tổng outage
  20 → 21. Nội dung khác xem LIMITS T7.
- **P1 / P2 / P4 / T2 / T4 / T8 / T9 — CHƯA NỘP lúc P3 viết**
  (~00:53Z).
- **Chờ parent quyết ở §14.2-246:** (m) #202/#203 FINAL + #204/#205
  thô → FINAL (T2-246); Replay #200/#201/#202 + pin #201/#202
  (T5-246/T9-246); POSTBOOT #203/#204/#205 (T56-246); marker 134
  → ? (T01-247); CA #78 (T7-246); OUTAGE #21 (T7-246); các file
  trong cửa DECODE (xem §13.1); đính chính P3-245 §10 holdMax a/b
  + chốt tổng DECODE 245 = 48 (xem §12.1); đồng hồ đợt này (P2-246).

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round246-p3/` (copy từ round245-p3, sed
  245→246; sửa sau sed: `final246.py` range (208,247) + base N11b
  n=56 đợt 245, `drule246.py` range (208,247), `r2p246.py` thêm
  glob round245, `flush-pool246.py` tuple thêm 245;
  `clamp-scan246.py` giữ nguyên logic 245).
- Script đếm/quét: `jlive246.py`, `pf246.py`, `extract246.py`,
  `analyze246.py`, `drule246.py`, `r2p246.py`, `final246.py`,
  `flush-pool246.py`, `longA246-dive-246.mjs`,
  `clamp-scan246.py`, `early-rate246.py`.
- Outputs: `jlive246-out.txt`, `pf246-out.txt`,
  `extract246-out.txt`, `analyze246-out.txt`, `drule246-out.txt`,
  `r2p246-out.txt`, `final246-out.txt`, `flush-pool246-out.txt`,
  `longA246-dive-{long,a,b,c,d}.log`, `analysis246.log`,
  `suite246-run.log`, `driver-246.log`,
  `probe-246-longA-normal-{smoke,long,a,b,c,d}.log`,
  `early-rate246.log`, `build246.log`, `clamp-scan246-out.txt`.
- Đối chứng không-fix: `hidden_files/round246-p3/ab-nofix246.ts`
  + `reverseAudioWiring-246-NOFIX.ts` (KHÔNG stage, KHÔNG động
  file fix).
- **Giao phẩm (4 entry — xem paths file):**
  `docs/PHASE9_ROUND246_P3_LIMITS.md` + `.done` (0 byte) +
  `benchmarks/reverse246/audio-probe-246.mjs` +
  `apps/web/src/lib/reverseAudio246P3.test.ts`.
  `reverseAudioWiring.ts` KHÔNG stage lại (md5 không đổi từ đợt
  243, đã stage ở phase9-round243-p3.txt).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt
  khác. KHÔNG release/tag.**
