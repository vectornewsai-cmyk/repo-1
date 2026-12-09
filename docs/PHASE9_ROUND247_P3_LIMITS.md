# PHASE9 ROUND 247 — P3 LIMITS (J live / J15 / N11b / playFalse GUARD (A) chạy DRIVER THẬT + RMS=0 (A) / PFR / re-decode / sampler v2 + flush/drift)

Đợt 247 = đợt thứ 55 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 02:35:51Z 07/12/2026 (09:35:51 +07). Hạn cờ ~04:35Z,
hạn cứng 05:35:51Z 07/12/2026 (12:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ đợt này:** (1) guard (A) follow-up trên driver thật: đếm clamp
(i) tại mép dưới — có tái diễn sau 1 lần ở 246 không — playFalse,
RMS=0 (A); (2) J live / J15 / N11b / PFR tiếp; (3) đối chiếu P4-247.
Kết quả: **guard (A) 0 clamp (i) tại mép dưới — KHÔNG tái diễn;
playFalse 0**; **J live 38/38**; **J15 0/1078, biên 0,318 s KHÔNG ĐỔI
(đợt thứ 12)**; **N11b 0 điểm mới — GIỮ n=60** (cả 4 pass loadPreClick
load1 > 1,2); **drift TỐT HƠN RÕ (99 cụm / 674 over-bar, từ 129/863)**;
**flush tương đương 246 (ph1 25/43)**; sampler v2 BẬT lần 3 liên tiếp,
được minh oan lần 3.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Aggregate-246 bản parent THẬT: 115.686 B / `6da42b56`, 313 dòng, 17
  bullet (a)–(q)** — P3 đọc trực tiếp lúc mở đợt + lúc viết; **§14.2-246
  TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH #29; tổng điền sẵn
  GIỮ 39; (q) parent-246 = 27 → T10-247 = 28.** Quyết parent liên quan
  trực tiếp P3: (b) J live / J15 / N11b / PFR / re-decode; (m) guard (A)
  chạy driver thật → P3/P4-247; (A) GIỮ làm lệ đứng; ngưỡng tone
  0,055 dB (đợt 245); chuẩn đồng hồ (ii) (đợt 246: giữ load1 ≤ 3,0 VÀ
  warmup frames ≥ 300/6 s).
- **GAP lúc P3 viết: §174 đã append** — T01-247 append 02:43Z (gate
  CLEAR) từ §14.2-246 bản parent (P3 kiểm trực tiếp: GAP dòng 3188,
  3.206 dòng).
- **Boot lúc mở đợt: #205** (btime 1796600721 = 23:45:21Z 06/12,
  boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292` — P3 kiểm trực tiếp
  02:40Z; T01-247 survey 12/12 KHỚP độc lập). **REBOOT #205→#206 lúc
  03:31:10Z** (btime mới 1796614270, boot_id mới
  `1f81f691-e3f3-48cb-97a1-e729009265dd`), **lần thứ 25 liên tiếp**,
  KHÔNG lên kế hoạch; **#205 sống 13.549 s**. Reboot xảy ra SAU khi
  driver xong (03:28:12Z), GIỮA LÚC phân tích — giết lần chạy analysis
  đầu (xem §13.2). **Build + mock + suite + smoke + driver chạy trên
  #205 (JSON ghi boot num 205, btime 1796600721); analysis chạy lại
  trên #206 (đọc offline JSON, không ảnh hưởng số đo).** T01-247
  "không có reboot mới" LỖI THỜI (đo 02:40Z, trước reboot — cùng mẫu
  246); T5-247 đã ghi nhận reboot này (LIMITS v2).
- **FIX (A) bản guard KHÔNG ĐỔI từ đợt 243** (md5
  `5ebec720ac1cd1100f817d99a201294a` — kiểm lại trên đĩa lúc mở đợt
  02:40Z + ngay trước build 02:42Z, không đổi): guard freshness ≤3 s +
  gate khoảng cách ≤1 s + nhánh skip > 1 s tại
  `reverseAudioWiring.ts:587–622`.
- **Bundle: 1 bundle duy nhất cho mọi đo — `index-C5Xb7cL3.js`** (md5
  `e7e4c5270f7299098584722eb0baa78b`, 1.794.641 B,
  `windowJustRebuiltAtCtxSec` ×11, `clampSampleOffsetToWindow` ×4 →
  chứa guard; bundleBefore = bundleAfter = `index-C5Xb7cL3.js` ở cả 6
  pass). Build lần 1 duy nhất 02:42:48–02:45:11Z (`npm run build`: tsc
  0 lỗi + vite build ✓ 20,98 s). Bundle KHÁC md5 với bundle batch của
  P4-246 (`Cj9J5E80`, 1.794.473 B) — source đổi sau build của P4-246
  (P1-247 sửa `stabilizePreview.ts` trong lúc P3 build — xem lưu ý
  dưới). Guard đã xác minh TRONG bundle minified (xem §7.2).
  **LƯU Ý: P1-247 sửa `stabilizePreview.ts` 02:44:54Z — TRONG cửa sổ
  build của P3** (vite build chạy ~02:44:30–02:44:51Z); P3 KHÔNG xác
  định được từ bundle một mình là sửa đổi này có nằm trong
  `C5Xb7cL3.js` hay không (ghi rõ giới hạn, không đoán). Mọi đo của P3
  đều trên cùng bundle `C5Xb7cL3.js` (bundleBefore = bundleAfter ở cả 6
  JSON) nên kết luận guard không phụ thuộc câu hỏi này. **dist đã được
  build lại 03:37:12Z bởi luồng khác** (`index-Cu9SxG-G.js`,
  1.795.844 B) — SAU khi mọi đo của P3 xong (pass d kết thúc
  03:28:12Z); P3 không dùng bundle mới này.

## §1. Verdict — CHẤP NHẬN; FULL PASS: CHƯA QUYẾT (chờ T8/P4/P2)

| # | Hạng mục | Kết quả đợt 247 | Ghi chú |
|---|---|---|---|
| 1 | playFalse fix (A) — bản GUARD chạy driver thật | **0 clamp (i) tại mép dưới — KHÔNG tái diễn sau 1 lần ở 246; 283 lần replay tại ph ≤270,6 đều lặp sạch, playFalse 0; mock A/B/C 3/3 PASS + AB-NOFIX PASS** — guard vẫn đứng (§7) | 246: 1 clamp (i); 245: 0; 243/244: 2 |
| 2 | playFalse sau fix | **0 hit mọi pass/pha** (12 ô + smoke) — tổng GIỮ 13 | §7.1 |
| 3 | J live ph1 | **38/38 rebuild, 0 trượt + smoke 2/2** — ĐẠT (§2) | Hơn 246 (36) |
| 4 | J15 / J12 | **0/1078, biên 0,318 s KHÔNG ĐỔI (đợt thứ 12)**; J15>15 s: 469, phân biệt thật 5 (KHÔNG ĐỔI); J12>12 s: 580, phân biệt thật 20 (+2 mới: a #5/#6) (§3) | Pool 1040 → 1078 |
| 5 | N11b | **n GIỮ 60, median GIỮ 2,559 s, ĐẠT GIỮ 53/60 — 0 điểm mới** (cả 4 pass loadPreClick load1 > 1,2) (§4) | Lần đầu 0 điểm mới |
| 6 | RMS=0 (A) | **0 mẫu ở cả 5 pass driver; smoke 1 mẫu idx 716** — chuỗi sạch toàn-6-pass GIỮ 0; chuỗi 5-pass-driver 0 → 1 (HỒI PHỤC) (§8) | Xem §8 |
| 7 | PFR | **0/255** — 0 record pfr ở cả 6 pass (§11) | Lệ pha-1-only (k)-244 |
| 8 | Re-decode [270,300] | **2/5 nhanh hơn**, lũy kế 109/140 → 111/145 (§9) | b chậm lại sau lần nhanh 246 |
| 9 | Drift S2 | **99 cụm / 674 over-bar (thô) / 663 (lọc)** — TỐT HƠN 246 (129/863/852) (§10) | Cụm −30, over-bar −189 |
| 10 | Flush ≥6 s | **ph1 25/43, mọi pha 32/62** — tương đương 246 (26/41, 37/64) (§6) | Early-rate 50,0% |
| 11 | Sampler v2 | **BẬT lần 3 liên tiếp** (early-rate 10/20 = 50,0% > 15%) — sampler được minh oan lần 3 (§5) | Sampler KHÔNG gây chậm |
| 12 | Thử nghiệm (A) | **cơ chế ĐẠT lần 10**; đồng hồ CHỜ P2-247 (§14) | Marker DECODE đầu 02:48:26Z |
| 13 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (tự thân); 1 file ngoài round247-p3 trong cửa S1 (P2) — ghi nhận, parent phán (§13) | Repo-1: 0 file trong cửa |
| 14 | Boot / reboot | **Reboot #205→#206 03:31:10Z, lần 25 liên tiếp**; build/mock/suite/smoke/driver trên #205, analysis chạy lại trên #206, không gián đoạn đo (§13.2) | #205 sống 13.549 s |

**FULL PASS: CHƯA QUYẾT** — T8-247/P4-247/P2-247 chưa nộp lúc P3 viết
(~03:45Z) nên P3 không phán thay; phần đo của P3: J live / J15 /
playFalse đều ĐẠT, nhưng N11b 0 điểm mới (tải cao lúc click) và
RMS=0 (A) smoke có 1 mẫu.

## §2. J live (rebuild ph1) — 38/38, 0 trượt

- **Suite: tsc 0 lỗi (qua build lần 1); 142/142 PASS, 0 bad, exit=0**
  (18 file, chạy ~02:45–02:48:08Z — xem `suite247-run.log`;
  246: 142/142 — bằng nhau; file test mới `reverseAudio247P3.test.ts`
  3/3 PASS).
- **Smoke (S1, BOOT_NUM=205 đúng):** exit=0 (02:48:26–02:51:50Z):
  decode đầu ph1 20,613 s (loadPreClick 9,12 — tải rất nặng); rebuild
  ph1 n=2 (max 8,284 s); re-decode ph2 n=1 (5,347 s); playFalse 0/0;
  playOk 67/108; bundle `C5Xb7cL3` cả hai đầu; `playClamped` Δ=3
  (ph1 0 + ph2 3); partialFail=0; holdLoopRestart 20;
  holdBranchRestart 0; holdMaxSec 4,438 s.
- **Driver run 1 `run-all247.sh` (BOOT_NUM=205,
  02:51:56–03:28:12Z):** 5 pass đều OK ngay attempt 1, exit=0,
  không chạy lại. Marker DECODE đặt 1 lần lúc driver khởi động,
  gỡ khi toàn bộ driver xong + trap. Tải máy lúc driver mở:
  load 4,19/7,06/5,08; lúc kết thúc: 1,50/2,53/2,61.

| Pass | Rebuild ph1 | Decode đầu (s) | Decode ph1 max (s) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 11/11 | 4,603 | 8,600 (#5) | 8,168 s |
| a | 7/7 | 4,004 | 12,099 (#5) | 6,361 s |
| b | 7/7 | 3,515 | 11,772 (#3) | 6,912 s |
| c | 7/7 | 4,075 | 11,479 (#7) | 8,243 s |
| d | 6/6 | 5,096 | 10,616 (#5) | 6,487 s |

- **Tổng 38/38 rebuild ph1, 0 trượt; smoke 2/2 rebuild ph1.**
  (246: 36/36 — đợt này NHIỀU HƠN 2 rebuild: a/b/c 7 thay vì 6/7/6,
  long 11 bằng nhau, d 6 bằng nhau.)
- Decode ph1: long 2,886–8,600 s; a 3,619–12,099 s; b 3,515–11,772 s;
  c 4,075–11,479 s; d 4,403–10,616 s. Tải máy cao cả đợt (load1 lúc
  click a/b/c/d 2,17–3,85 — xem §4) nhưng preload 15–25 s vẫn đủ mọi
  rebuild (biên hẹp nhất 6,361 s).
- Chờ poll tải giữa các pass: long OK 02:57:14 → a launch 03:02:47;
  a OK 03:06:55 → b launch ~03:10:27; b OK 03:14:32 → c launch
  ~03:15:35; c OK 03:19:43 → d launch ~03:24:01; d OK 03:28:11
  (xem `driver-247.log` + `probe-247-longA-normal-{a,b,c,d}.log`).

## §3. J15 — 0/1078, biên 0,318 s KHÔNG ĐỔI (đợt thứ 12 liên tiếp)

- **J15: trượt 0/1078; preload trung bình 18,17 s; kích hoạt nhanh-3x
  0/1078 (0,0%); biên nhỏ nhất khi ĐỦ 0,318 s; trượt: [].**
  (246: 0/1040, cùng biên 0,318 s.)
- **J15>15 s: 469 rebuild** (246: 440 → +29); **phân biệt thật
  (decode-sau >15 s): 5 — KHÔNG ĐỔI, 0 mới.**
- **J12>12 s: 580 rebuild** (246: 545 → +35); **phân biệt thật
  (decode-sau >12 s): 20 — +2 MỚI, cả hai đều ở pass a: a #5
  (decode-sau 12,099 s, J12 preload 25 s) và a #6 (decode-sau
  12,023 s, J12 preload 25 s).** Đây là 2 trường hợp phân biệt thật
  đầu tiên kể từ đợt 243 (chuỗi 18 giữ từ 243 tới 246, nay 18 → 20).
  P3 xác minh: không rebuild nào khác đợt 247 có decode-sau > 12 s
  (lớn nhất còn lại: b #3 11,772 s, c #7 11,479 s) nên đúng 2 mới.
- **MISS MỚI đợt 247: 0** — cả 38 rebuild đợt này đều ĐỦ cả 3 luật
  (D12/H3/H2) theo `drule247-out.txt` ("tong rebuild moi dot 247:
  38", mọi dòng "du ca 3").
- Đánh giá ứng viên (pool 1078 rebuild — xem `r2p247-out.txt` +
  `drule247-out.txt`): D12 trượt 2/1078 (cùng 2 cũ: 224-a #1 thiếu
  12,484 s; 226-c #7 thiếu 17,497 s); D15 trượt 1/1078; D18 trượt
  0/1078; J-max(12,3x+1) trượt 0/1078, biên 0,318 s;
  J15-max(15,3x+1) trượt 0/1078, biên 0,318 s; H2 trượt 0/1078, biên
  1,086 s; H3 trượt 0/1078, biên 0,639 s. P3 KHÔNG đề xuất đổi luật
  (J15 thực tế 0 trượt; các ứng viên chỉ là tham chiếu).
- **Vọt >2×: 74 cặp, 4 mới đợt 247** — a #1 (4,004 → 8,639 s,
  2,16×), b #5 (3,738 → 8,088 s, 2,16×), long #7 (2,886 → 6,388 s,
  2,21×), long #11 (3,002 → 6,832 s, 2,28×). (246: 70 cặp, 4 mới.)

## §4. N11b — n GIỮ 60, median GIỮ 2,559 s, ĐẠT GIỮ 53/60 (0 điểm mới)

- a-247: decode-đầu 4,004 s, loadPreClick 2,85 → **KHÔNG tính**.
- b-247: decode-đầu 3,515 s, loadPreClick 3,85 → **KHÔNG tính**.
- c-247: decode-đầu 4,075 s, loadPreClick 3,24 → **KHÔNG tính**.
- d-247: decode-đầu 5,096 s, loadPreClick 2,17 → **KHÔNG tính**.
- **Cả 4 pass a/b/c/d đều KHÔNG đủ điều kiện — 0 điểm mới trong một
  đợt, lần đầu tiên kể từ khi theo dõi N11b** (243: +2, 244: +3,
  245: +1, 246: +4).
- **N11b: n=60; sorted=[1,296, 1,516, 1,675, 1,887, 1,907, 1,974,
  1,988, 2,005, 2,008, 2,074, 2,076, 2,089, 2,098, 2,134, 2,16,
  2,187, 2,193, 2,211, 2,214, 2,219, 2,23, 2,277, 2,278, 2,288,
  2,338, 2,38, 2,395, 2,473, 2,475, 2,53, 2,588, 2,592, 2,61, 2,64,
  2,731, 2,851, 3,107, 3,286, 3,287, 3,318, 3,491, 3,576, 3,795,
  3,823, 3,958, 4,001, 4,048, 4,139, 4,519, 4,539, 4,561, 4,621,
  4,693, 5,005, 5,287, 5,999, 6,688, 6,734, 7,007, 8,874];
  median=2,559 s** (trung bình 2 giá trị giữa); **mean=3,199 s; ĐẠT
  (≤5 s)=53/60** — GIỮ NGUYÊN từng số so với 246 (xem
  `final247-out.txt`).
- N11b baseline 240 (P3, n=46): median 2,474 s, mean 3,096 s, ĐẠT
  42/46 (nền so sánh — xem `final247-out.txt`).
- Long-247 THAM CHIẾU (không tính vào pool chính): decode-đầu
  4,603 s, loadPreClick 6,68 → KHÔNG eligible.
- **Vì sao 0 điểm — P3 đã xác minh bằng log:** driver chờ tải đúng
  luật trước mỗi pass (trip load1 < 1,2 VÀ load5 < 2,0, giữ 3 lần;
  load1 lúc launch: a 0,29; b 0,76; c 0,62; d 0,77) — NHƯNG tới lúc
  click (sau khởi động Chrome + load trang, chỉ ~17 s sau launch ở
  pass a: launch 03:02:47, app ready 03:02:52, click 03:03:04) load1
  đã vọt lên 2,17–3,85. Tải nền cả đợt rất cao (load1 2–10 trong lúc
  đo; các luồng khác chạy build/test nặng song song; `running`
  8–13 tiến trình lúc decode đầu) — khác 246 khi loadPreClick chỉ
  0,53–0,76. P3 KHÔNG đổi luật (ngưỡng 1,2 đứng) và KHÔNG nới ngưỡng
  để "cứu" điểm: 0 điểm đợt này là dữ kiện thật về điều kiện đo.
  Nợ chuyển tiếp: nếu các đợt sau vẫn 0 điểm vì tải nền cao, parent
  xem xét có cần đo N11b trong cửa yên hơn hay chấp nhận đợt 0 điểm
  (P3 chỉ ghi nhận, không đề xuất đổi ngưỡng).
- P4-247 đối chiếu N11b: CHƯA NỘP lúc P3 viết (xem §12).

## §5. Sampler v2 — BẬT LẦN 3 LIÊN TIẾP (early-rate 50,0% > 15%)

- **Early-rate watcher: CHẠY ĐÚNG.** Watcher kiếp 1 duy nhất (pid
  370963, start 02:48:15Z) — khởi động TRƯỚC smoke, sống qua toàn bộ
  driver (không chết theo reboot 03:31:10Z vì đã kết thúc 03:07:02Z);
  watcher chờ "normal-a OK" rồi chạy early-rate247.py lúc 03:07:01Z.
- **Quyết định sampler được xác minh từ log watcher:** long 5/12
  flush ≥6 s, a 5/8 → **EARLY-RATE long+a: 10/20 = 50,0% (ngưỡng
  15%) → QUYET: CHAY sampler v2 cho b/c/d** — đúng luật (f)-221.
  Cờ `SAMPLER247-ON` tạo 03:07:02Z (gate CLEAR lúc tạo — watcher
  kiểm W1 trước khi ghi).
- Sampler chạy: **b n=50 mẫu, c n=50 mẫu, d n=51 mẫu**
  (`flush-pool247-out.txt`: "sampler v2 conc247-b/c/d"); long/a n=0.
  Decode 247 có sampler: n=62 dòng (đều ở b/c/d; các dòng của a
  không có mẫu sampler — a chạy trước khi cờ lên).
- **Chuỗi BẬT: 2 (246) → 3 (lần thứ ba liên tiếp sampler v2 chạy).**
  Lần BẬT này là đúng luật (flush chậm — ph1 25/43 ≥6 s, xem §6),
  KHÔNG phải lỗi đo. (246: early-rate 70,0%; đợt này 50,0% — vẫn
  vượt xa ngưỡng 15%.)
- Tương quan flush~sampler: xem §6 — sampler được minh oan lần 3
  (|r| < 0,25 mọi chỉ số).

## §6. Flush / playClamped / playOk

- **Flush ≥6 s (5 pass driver): ph1 25/43, mọi pha 32/62** (246:
  26/41 ph1, 37/64 mọi pha — **tương đương ph1, TỐT HƠN một chút
  mọi pha** (51,6% vs 57,8%); long ph1 5/12, a ph1 5/8, b ph1 5/8,
  c ph1 6/8, d ph1 4/7 — xem `final247-out.txt` và danh sách CHAM
  trong `flush-pool247-out.txt` (32 decode chạm flush ≥6.000 ms).
  max ph1 (ms): long 7.420, a 11.296, b 10.692, c 10.985, d 9.515.
  **Smoke RIÊNG (không tính vào 25/43 — theo quy ước final\*.py
  chỉ đếm normal-\*): first 18,947 ms (load1 14,03), rebuild ph1
  4,843 / 7,653 ms.** P3 ghi rõ để không ai đọc nhầm "25/43"
  thành "smoke cũng vậy".
- Flush pool (175 file — đã gồm 247): first (cold) ph1 n=157 med
  2,609 mean 3,268 max 17,898; rebuild ph1 n=994 med 3,515 mean
  4,419 max 16,669; re-decode ph2 n=152 med 2,068 mean 2,634 max
  11,486; all ph1 n=1,151 med 3,348 mean 4,262 max 17,898.
  (246: first n=152 med 2,447; rebuild n=956 med 3,408; re-decode
  n=147 med 2,008; all ph1 n=1,108 med 3,176 — median TĂNG ở mọi
  nhóm, như 246.)
- Tương quan: flush~load1mean r=+0,189 (n=1,676); flush~cpumean
  r=+0,379. flush/tổng decode: n=1,676 min 0,48 med 0,85 mean 0,84
  max 0,96. Decode CHẠM flush≥6000 ms (247): n=32.
- **Demux >900 ms: 4 trong đợt 247** (a rebuild 922 ms, c rebuild
  1,021 ms, d rebuild 997 ms, d rebuild 901 ms); **lũy kế pool
  59 → 63.**
- **Sampler ĐƯỢC MINH OAN lần 3:** tương quan flush với mọi chỉ số
  sampler trong 35 decode có mẫu sampler (b/c/d): chromeCpu
  r=+0,124, nodeCpu +0,130, iowait −0,113, steal +0,079, busy
  −0,222, D-state −0,121, disk-await −0,028, disk-util +0,127 —
  TẤT CẢ |r| < 0,25 (không tương quan). (246: |r| < 0,25, n=34.)
  Chậm tồn tại ĐỘC LẬP với sampler (long/a KHÔNG sampler cũng chậm
  — long 5/12, a 5/8 ph1 ≥6 s; early-rate 50,0% đo TRƯỚC khi sampler
  bật). Nguyên nhân chính flush chậm VẪN CHƯA XÁC ĐỊNH (như 246 —
  flush chiếm ~85% thời gian decode và chậm cả khi load thấp lẫn
  khi sampler tắt; nợ chuyển tiếp, P3 không đoán).
- **playClamped: Δ tổng 31 (ph1 14, ph2 17): long 5 (ph1 1 + ph2 4),
  a 11 (4+7), b 6 (6+0), c 4 (1+3), d 2 (2+0) + smoke 3 (0+3).
  Trong 31 lần: 27 sự kiện (4 sự kiện +2: a ph2 idx 3297, b ph1 idx
  247, long ph2 idx 5402, long ph2 idx 5406); 31/31 sự kiện ở mép
  TRÊN 300,2–300,5 (nhánh tickEntry (iii)); 0 sự kiện ở mép DƯỚI
  (nhánh C3-LOOP (i)) — xem §7.3.** (246: ph1 16, ph2 18, tổng 34 —
  đợt này ÍT HƠN 3.)
- **playOk:** ph1 1,298 (long 391, a 227, b 223, c 228, d 229); ph2
  546 (long 111, a 112, b 106, c 114, d 103); smoke 67/108.
  (246: ph1 1,274, ph2 534; smoke 87/107 — ph1/ph2 driver đều CAO
  HƠN một chút vì nhiều record hơn: driver 25,066 record vs 24,940
  ở 246; mọi pass đều exit=0, JSON đầy đủ, không partialFail.)
  partialFail = 0 mọi pass driver + smoke.
- P4-247 đối chiếu: CHƯA NỘP lúc P3 viết (xem §12).

## §7. playFalse — 0 hit + 0 clamp (i) tại mép dưới + mock A/B/C PASS

### 7.1. Đợt 247 — 0 hit (kiểm trực tiếp `pf247-out.txt` + counter JSON)

| Pass | ph1 playFalse Δ | ph2 playFalse Δ | ph1 playOk Δ | ph2 playOk Δ | holdBranchRestart Δ |
|---|---|---|---|---|---|
| long | 0 | 0 | 391 | 111 | 0 |
| a | 0 | 0 | 227 | 112 | 0 |
| b | 0 | 0 | 223 | 106 | 0 |
| c | 0 | 0 | 228 | 114 | 0 |
| d | 0 | 0 | 229 | 103 | 0 |
| smoke | 0 | 0 | 67 | 108 | 0 |

- **Tổng playFalse đợt 247 = 0 — tổng qua 231–247 GIỮ 13 hit**
  (231:2, 232:2, 233:3, 234:0, 235:1, 236:1, 237:0, 240:1, 241:3,
  242:0, 243:0, 244:0, 245:0, 246:0, 247:0).
- **Số lần replay (holdLoopRestart Δ>0) tại ph ≤270,6 — đếm độc lập
  từ JSON (script đếm trực tiếp trong lượt này, không dùng lại số
  P4): TỔNG 283 (ph1 239, ph2 44): a 44, b 42, c 53, d 51, long 85,
  smoke 8. Không lần nào hlr nhảy >1 giữa 2 record kề (đếm chính
  xác, không ước lượng).** Trong 283 lần: **0 lần có clamp tại mép
  dưới** (xem §7.3); 283 lần còn lại lặp thành công ngay vì đoạn nằm
  TRONG cửa sổ mới — giống 270 lần đợt 246. (246: P3 đếm độc lập 270
  lần (ph1 227, ph2 43), trong đó 1 lần clamp tại mép.)

### 7.2. Bundle guard + mock A/B re-run + kịch bản C

- **Build bundle MỚI (02:42:48–02:45:11Z, gate CLEAR):** md5 source
  `5ebec720…` xác minh trước build; `npm run build` (tsc && vite
  build): tsc 0 lỗi, vite ✓ built in 20,98 s; bundle
  `index-C5Xb7cL3.js` 1.794.641 B, md5
  `e7e4c5270f7299098584722eb0baa78b` — KHÁC md5 với bundle batch của
  P4-246 (source đổi sau build của P4-246; xem lưu ý P1 ở §0). Guard
  đã xác minh TRONG bundle minified: `windowJustRebuiltAtCtxSec`
  ×11; đoạn guard
  `windowJustRebuiltAtCtxSec!==null&&this.ctx.currentTime-o.windowJustRebuiltAtCtxSec<=3`
  + `clampSampleOffsetToWindow(o.segStartSample)` (nhánh (i));
  `skipReplay` là biến cục bộ nên bị minify mất tên — không đếm
  được bằng grep (ghi rõ, không giấu); nhánh skip vẫn kiểm bằng đọc
  code + mock (xem dưới).
- **Mock test trên bản GUARD** (`reverseAudio247P3.test.ts` — bản sao
  test 246, chỉ đổi 246→247; chạy ~02:43Z — test chạy trên source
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
    false. Số giống hệt 246 (mock không đổi vì guard không đổi).
  - **Đối chứng không-fix** (`ab-nofix247.ts` + bản copy wiring gỡ
    4 dòng fix — chạy ~02:44Z): cùng kịch bản A cho pf+1, hbr+1,
    po+1, pc+1, hlr+0 — **đúng chữ ký 3 hit đợt 241**. Lần lặp 2:
    pc+0, hlr+1, pf+0. **AB-NOFIX: PASS.**
- **Nợ test skip > 1 s — ĐÃ ĐÓNG ở (m)-245** (parent chấp nhận kết
  luận KHÔNG-THỂ-NỔ-QUA-HOLD của P3-245 + kịch bản C PASS). P3-247
  không mở lại nợ này; kịch bản C chạy lại đợt này để xác nhận
  guard không thoái hóa.
- **Suite + tsc sau guard: 142/142 PASS, 0 bad; tsc 0 lỗi**
  (chạy ~02:45–02:48:08Z — xem §2).

### 7.3. Kiểm chứng bằng trigger thật — 0 clamp (i) tại mép dưới

P3 quét TỪNG lần `playClamped` tăng trong cả 6 JSON (script
`clamp-scan247.py` — đọc `records[].c.playClamped`, phân pha theo
`ph2`; đếm trực tiếp pc Δ từ JSON khớp: tổng Δ 31 = 27 sự kiện + 4
sự kiện +2): **31 lần clamp Δ, 31 lần ở mép trên + 0 lần ở mép
dưới**:

- a: 11 (ph1 idx 169/170/230/232 @300,40/300,37/300,30/300,23 + ph2
  idx 3276/3277/3297/3298/3299/3300 @300,50/300,47/300,40/300,33/
  300,30/300,23 — đều dhlr=+0).
- b: 6 (ph1 idx 225/226/247/248/249 @300,50/300,47/300,37/300,33/
  300,27 — đều mép trên).
- c: 4 (ph1 idx 216 @300,20 + ph2 idx 3351/3352/3353 @300,43/300,30/
  300,27 — đều mép trên).
- d: 2 (ph1 idx 197/230 @300,30/300,23 — đều mép trên).
- long: 5 (ph1 idx 263 @300,23 + ph2 idx 5402/5406 @300,37/300,20
  — đều mép trên).
- smoke: 3 (ph2 idx 1384/1385/1442 @300,37/300,23/300,20 — đều mép
  trên).
- Cả 31 lần đều trên **bundle guard** (`C5Xb7cL3` cả hai đầu ở cả 6
  JSON).
- **Kết luận: clamp (i) tại mép dưới đợt 246 (c ph2 idx 4549, ph
  270,4667) KHÔNG TÁI DIỄN đợt này — 0 clamp (i) trong 283 lần
  replay tại ph ≤270,6.** Nhánh (i) không có trigger thật đợt này
  để kiểm chứng thêm; bằng chứng cho BẢN GUARD vẫn đủ từ 243/244
  (2+2 lần) + 246 (1 lần) + mock A/C đợt này. Chuỗi clamp (i) thật:
  243: 2, 244: 2, 245: 0, 246: 1, 247: 0.

## §8. RMS=0 (A) — 0 mẫu ở 5 pass driver; smoke 1 mẫu — chuỗi 5-pass-driver HỒI PHỤC

- **RMS=0 (A) sau tiếng đầu: 0 mẫu ở cả 5 pass driver** (idx=[]
  mọi pass — `final247-out.txt` + `extract247-out.txt`); **smoke:
  1 mẫu idx 716** (t=56.612 ms, ctxT 30,110, ph 289,6, loaded=1,
  c.rb=1); **(B) chuỗi ≥3 = 0 mọi pass driver + smoke.**
  (Lưu ý: `extract247-out.txt` in "1 mau idx=[]" cho smoke — lỗi
  in của extract (không liệt kê idx); số idx chi tiết lấy từ
  `final247-out.txt`, đã kiểm trực tiếp từ JSON: record idx 716
  của smoke có rms=0 sau tiếng đầu, đúng 1 mẫu.)
- Tiếng đầu idx: long 263, a 170, b 226, c 217, d 197, smoke 353.
  (246: long 276, a 236, b 217, c 238, d 204, smoke 272.)
- Vị trí mẫu smoke idx 716: ph 289,6 — KHÔNG phải mép 270,5333,
  không liên quan guard (A). Chỉ 1 mẫu ≈ 10 ms, KHÔNG phải khoảng
  lặng dài.
- **Chuỗi sạch:** theo cách đếm đứng (cả 6 pass gồm smoke): **GIỮ 0
  (đã đứt từ 245 — đợt này driver sạch nhưng smoke có 1 mẫu).**
  Theo cách đếm riêng 5 pass driver: **0 → 1 (HỒI PHỤC — lần đầu
  driver sạch kể từ 245, sau khi đứt ở 246 vì b 1 mẫu).** P3 ghi
  CẢ HAI số để parent quyết cách đếm đứng — KHÔNG giấu số nào.
  Nợ (1)-224 vẫn mở (cần chuỗi sạch dài hơn).
- P4-247 đối chiếu RMS=0: CHƯA NỘP lúc P3 viết (xem §12).

## §9. Re-decode [270,300] — 2/5 nhanh hơn

- long −1.305 ms (lần 1 decode 4,603 s vs lần 2 3,298 s; chênh
  flush −849 ms), a +174 ms, b +2.905 ms, c −687 ms, d +1.204 ms.
- **Lũy kế: 109/140 (qua 246) + 2/5 = 111/145.** b chậm lại sau
  lần re-decode nhanh ở 246 (−1.693 ms); d chậm (246: nhanh −709
  ms) — chậm 247 là do tải nhất thời (load1 lúc click b 3,85, d
  2,17), không phải lỗi re-decode.
- Smoke: re-decode ph2 n=1 (không tính vào 5 pass chính).
- P4-247 khớp: CHƯA NỘP lúc P3 viết (xem §12).

## §10. Drift S2 — cụm + over-bar đều GIẢM (99 cụm / 674 over-bar)

- **Cluster: 99 (long 19, a 21, b 29, c 16, d 14)** — GIẢM 30 so
  với 129 đợt 246 (long 38, a 23, b 22, c 20, d 26). Long giảm
  mạnh (38 → 19), a/c/d đều giảm, chỉ b tăng (22 → 29).
- **Over-bar mẫu S2 (THO, từ analyze): 674 (long 95, a 143, b 194,
  c 131, d 111)** — GIẢM 189 so với 863 đợt 246 (long 258, a 188,
  b 99, c 112, d 206). Đối chiếu thô (analyze): FROZEN over-bar
  (long 91, a 139, b 188, c 128, d 105) + MOVING (long 4, a 4,
  b 6, c 3, d 6) = 674 (5 pass chính) — S2 == thô lần này theo
  tổng FROZEN+MOVING (246: S2 thấp hơn thô 1); + smoke FROZEN 45
  + MOVING 0 = 45; tổng thô 719.
- **S2-lọc của dive (bộ lọc lagging-peak): 663** (long 91, a 142,
  b 193, c 129, d 108) — thấp hơn thô 11 mẫu do bộ lọc loại 11 mẫu
  lagging-peak (long 4, a 1, b 1, c 2, d 3). Số headline đợt này
  lấy 674 (thô ph1, khớp P3 §10-246); số lọc 663 ghi rõ ở đây để
  không ai đọc nhầm thành lệch. (246: lọc 852, thấp hơn thô 11 —
  cùng số mẫu bị loại.)
- THO med/p90/max (probe KẾT LUẬN): long FROZEN 0,222/0,430/0,819,
  MOVING 0,063/0,148/0,819; a FROZEN 0,178/0,470/0,793, MOVING
  0,078/0,159/0,789; b FROZEN 0,322/0,519/0,893, MOVING 0,078/0,156/
  0,763; c FROZEN 0,222/0,481/0,944, MOVING 0,078/0,156/0,944; d
  FROZEN 0,189/0,448/0,811, MOVING 0,081/0,163/0,893; smoke FROZEN
  0,333/0,463/0,570, MOVING 0,111/0,211/0,489.
  (246: long 0,222/0,493/0,696; a 0,300/0,519/0,826; b 0,222/0,485/
  0,726; c 0,311/0,481/0,711; d 0,233/0,504/0,893; smoke 0,319/0,496/
  0,685 — med FROZEN GIẢM ở a/c/d, TĂNG ở b/smoke, GIỮ ở long; max
  TĂNG ở long/b/c nhưng GIẢM ở a/d/smoke.)
- S2 kept: xem `longA247-dive-{long,a,b,c,d}.log` (99 cụm).
- holdMax (countersEnd JSON — số CHUẨN, xem §12.1): long 3,140 s,
  a 3,010, b 2,667, c 2,972, d 5,050, smoke 4,438 (probe countersEnd;
  analyze ghi cùng số đợt này — xem §12.1).
  (246: long 3,733, a 3,039, b 3,320, c 2,514, d 2,615, smoke
  2,871 — d TĂNG MẠNH 2,615 → 5,050 s; smoke tăng 2,871 → 4,438 s;
  long/a/b giảm, c tăng nhẹ.)
- **Cụm lớn nhất / max-drift từng pass (dive — P3 tính bằng script
  từ clusters JSON, KHÔNG đọc bằng mắt; đính chính (n)-246: prose
  §10 đợt 246 SAI 4/5 pass vì đọc bằng mắt):** long biggest n=15
  @ph 240,0000 (drift −0,585..−0,504); a biggest n=29 @ph 300,3667
  (drift −0,793..−0,552); b biggest n=20 @ph 300,4667/300,3667/
  300,3333 (drift −0,893..−0,570) — và một cụm n=20 thứ hai @ph
  259,9333 (drift −0,596..−0,519); c biggest n=15 @ph 269,6000
  (drift −0,581..−0,504); d biggest n=22 @ph 300,3000/300,2333
  (drift −0,726..−0,563).
  **5 cụm đúng tại ph 270,5333 (đều ở pass b: n=9/8/7/5/3, drift
  −0,530 hằng số — playhead đóng băng tại mép trong lúc hold;
  KHÔNG kèm clamp nào — xem §7.3).** (246: 3 cụm tại 270,5333,
  đều ở pass a.)
- Ghi nhận: drift tốt hơn về số lượng (cụm −30, over-bar −189) —
  trùng với flush tương đương (25/43 ≥6 s) + sampler BẬT lần 3 +
  tải cao lúc đo. Đây là drift do TẢI/điều kiện đo + sampler, không
  phải do fix (A) — fix chỉ chạm guard clamp, không động logic
  drift/hold; playOk/holdLoopRestart vẫn chạy bình thường
  (hlr 52–96/pass driver).
- P4-247 §7: CHƯA NỘP lúc P3 viết (xem §12).

## §11. PFR — 0/255 (0 record pfr ở cả 6 pass)

- **0 record pfr trong cả 6 JSON** (smoke 2.658 record + 5 JSON
  driver 25.066 record = 27.724 record).
- **Lũy kế: 249 (qua 246) + 6 lần load đợt 247 = 255; tử số 0 + 0
  = 0 → PFR 0/255** (theo lệ pha-1-only của parent (k)-244 — P3
  đếm cả 6 pass nhưng cả 6 đều 0 nên hai cách đếm trùng nhau đợt
  này). (246: 0/249.)
- P4-247 khớp: CHƯA NỘP lúc P3 viết (xem §12).

## §12. Đối chiếu P4-247 + P2-247 — CHƯA NỘP lúc P3 viết (~03:45Z)

- P4-247 chưa nộp LIMITS (`docs/PHASE9_ROUND247_P4_LIMITS.md` chưa
  có — thư mục round247-p4 đã có parity reports nhưng chưa có
  LIMITS). P2-247 chưa nộp LIMITS
  (`docs/PHASE9_ROUND247_P2_LIMITS.md` chưa có). T2/T4/T8/T9-247
  chưa nộp LIMITS.
- Đã nộp lúc P3 viết: T01-247, T5-247, T7-247 (xem §15).
- P3 sẽ bổ sung §12 khi P4/P2 nộp (trước khi T10 đóng) nếu kịp; nếu
  không, đối chiếu thuộc về T10/parent. Các số P3 đã tự kiểm bằng
  3 cách độc lập ở những chỗ có thể (clamp-scan 27 sự kiện = 31 Δ;
  đếm trực tiếp pc Δ tổng 31, ph1 14 / ph2 17 — khớp nhau;
  countersEnd playClamped 11/6/4/2/5/3 — khớp nhau; replay
  ph≤270,6: clamp-scan 283 = đếm trực tiếp 283 (ph1 239 / ph2 44)
  — khớp nhau; holdMax: analyze "cuối" = countersEnd mọi pass —
  khớp nhau, xem §12.1).

### 12.1. Quy ước holdMax (countersEnd) — kiểm lại đợt 247

- Số "holdMaxSec cuối" trong `analyze247-out.txt` = countersEnd
  JSON mọi pass (long 3,140, a 3,010, b 2,667, c 2,972, d 5,050,
  smoke 4,438 — P3 kiểm trực tiếp từ JSON, xem §10). Quy ước đứng
  từ 246 (holdMax lấy từ countersEnd) vẫn đúng đợt này; không có
  mâu thuẫn mới.

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| S1 (smoke) | 02:48:26 | 02:51:50 | smoke (#205, BOOT_NUM đúng) | Smoke chính thức, exit=0 |
| D1 (driver run 1) | 02:51:56 | 03:28:12 | long+a+b+c+d (#205) | exit=0; 5/5 OK att1; marker đặt 1 lần, gỡ khi toàn bộ driver xong + trap |

- **(A): marker DECODE đầu tiên của P3: 02:48:26Z (12m35s sau khi
  đợt mở 02:35:51Z)** — KHÔNG mở DECODE trong 10 phút đầu đợt.
  Suite chạy ~02:45–02:48:08Z KHÔNG mở DECODE (node test). Mock
  test + ab-nofix ~02:43Z KHÔNG mở DECODE (node test). Build bundle
  02:42:48–02:45:11Z KHÔNG mở DECODE (gate CLEAR trước khi build).
- **Lần kiểm gate của P3:** build CLEAR 02:42:48Z; suite CLEAR
  ~02:45Z; watcher start CLEAR 02:48:15Z; smoke CLEAR 02:48:26Z
  (chuỗi trong `run-smoke247.sh` — kiểm W1 trước khi chạy);
  driver CLEAR 02:51:56Z; analysis CLEAR 03:29:15Z (chuỗi `&&`,
  mọi bước kiểm lại W1 sau bước — log `analysis247.log` không có
  dòng "W1 MO GIUA BUOC"); clamp-scan CLEAR ~03:36Z; ghi LIMITS
  này CLEAR 03:42:37Z (check-gate247.sh trước khi viết +
  write-limits247.sh kiểm lại lúc ghi).
- **Cửa W1 trong đợt 247 (theo P3): KHÔNG CÓ cửa nào P3 gặp.**
  P3 kiểm 6 marker trước mọi lần ghi; driver script kiểm W1 trước
  mỗi pass (không W1 nào chặn pass — 5/5 OK att1, không lần chờ
  W1 nào trong log). T4-247 chưa nộp nên P3 không biết T4 có mở
  cửa W1 nào sau khi P3 viết LIMITS hay không — ghi rõ để T10/
  parent khỏi tưởng P3 đã xác nhận toàn đợt. T5-247 đã nộp: gate
  chặn đúng 1 lần viết lúc 02:48:37Z (xem §15).
- **Quét cửa DECODE** (find `-newermt` theo 2 cửa, biên tường minh;
  phạm vi quét: toàn bộ hidden_files + `repo-1/docs` +
  `repo-1/apps/web/src` + `repo-1/benchmarks` +
  `repo-1/apps/web/scripts` + `repo-1/apps/web/dist`; đồng hồ các
  luồng lệch ~±33 s):
  - Cửa S1 02:48:26–02:51:50Z: **1 file ngoài round247-p3** (P2
    `round247-p2/pan247q1-results-crosscheck.json`,
    mtime 02:49:14.814Z).
  - Cửa D1 02:51:56–03:28:12Z: **0 file.**
  - Khe G1 02:51:50–02:51:56Z: 0 file.
  - **Repo-1: 0 file trong cửa.**
  - **Tổng trong 2 cửa: 1 file ngoài round247-p3.**
  - P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent
    phán (tiền lệ 241/242/243/244/245/246).
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 247
  (tự thân).** Mọi lần ghi repo của P3 (probe, test, LIMITS,
  paths) đều sau gate CLEAR và ngoài cửa DECODE. Mọi lần ghi
  hidden_files (analysis outputs, suite log, clamp-scan) đều sau
  GO 03:28:12Z hoặc gate CLEAR.
- Ghi chú quy trình: (1) Lệnh `cp -a round246-p3 round247-p3` trả
  exit != 0 vì không preserve được ownership (như 246) — file vẫn
  copy đủ, không mất file nào; P3 dọn các file stale (JSON/log/
  out cũ của 246 đã đổi tên theo) bằng `rm` trước khi chạy, tránh
  đọc nhầm dữ liệu cũ thành dữ liệu 247. (2) `pkill -f` vẫn cấm
  dùng (bài học 245) — P3 không cần kill tiến trình nào đợt này
  (driver 5/5 OK att1). (3) Quét find toàn bộ hidden_files ~54 s
  cho 3 cửa — chấp nhận được, không cần đổi.

### 13.2. Reboot #205→#206 giữa đợt — ẢNH HƯỞNG LÊN ĐO P3

- Reboot **#205→#206 lúc 03:31:10Z** (btime 1796614270; boot_id
  mới `1f81f691-e3f3-48cb-97a1-e729009265dd`), **lần thứ 25 liên
  tiếp**; #205 sống 13.549 s. Kiểm trực tiếp lúc mở đợt (btime
  1796600721) + lúc viết (`/proc/stat` btime 1796614270, boot_id
  khớp, uptime từ 03:31:10Z). T01-247/T5-247/T7-247 đồng thuận
  #205 là boot lúc mở đợt + lần 24 trước đó (T5-247 đã ghi nhận
  reboot #205→#206).
- Reboot xảy ra SAU khi driver xong (03:28:12Z), ĐÚNG LÚC analysis
  chạy: lần chạy analysis đầu (03:29:15Z) bị runtime restart giết
  giữa `final247.py` (final247-out.txt 0 byte lúc kiểm 03:32:40Z;
  flush-pool + dive chưa chạy; không process analysis nào còn
  sống); P3 chạy lại TRỌN VẸN 03:32:50–03:36:17Z trên #206
  (exit=0, đủ 13 bước: jlive/pf/extract/analyze/drule/r2p/final/
  flush-pool/dive×5 — xem `analysis247.log`). Build/mock/suite/
  smoke/driver chạy trên #205, TRƯỚC reboot — mọi số đo P3 đều
  trên #205 (JSON ghi boot num 205, btime 1796600721).
- Analysis là đọc offline các JSON probe (đã ghi xong trước reboot)
  nên reboot không ảnh hưởng số đo. **Giới hạn ghi rõ:** lần chạy
  lại ghi đè toàn bộ outputs bằng cùng input JSON; P3 KHÔNG diff
  được outputs lần chạy lại với lần chạy đầu (đã bị ghi đè) nên
  không khẳng định "hai lần chạy cho cùng số" — chỉ khẳng định lần
  chạy lại đầy đủ 13 bước, exit=0, và mọi số trong LIMITS này đều
  lấy từ outputs của lần chạy lại + kiểm trực tiếp từ JSON gốc.
- /tmp (tmpfs wipe): P3 không để file nào ở /tmp đợt này (bài học
  244: mọi script/output đều trong round247-p3). Không file nào
  của P3 bị mất do reboot.
- hidden_files (đĩa bền): CÒN NGUYÊN. Kit `round247-p3/` + mọi
  script/output/JSON đều còn đủ trên đĩa lúc viết (kiểm `ls` trực
  tiếp 03:36Z). Không file nào của P3 cần khôi phục.
- KHÔNG chạy lại phần nào của build/mock/suite/smoke/driver
  (mọi đo đã xong trên #205 trước reboot); KHÔNG viết lại verdict
  nào (mọi verdict đo trên #205, trừ analysis chạy lại trên #206
  ghi rõ ở trên).

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ ĐẠT LẦN 10, ĐỒNG HỒ CHỜ P2-247

- **Cơ chế: ĐẠT lần 10.** P3 KHÔNG mở DECODE trong 10 phút đầu đợt
  (02:35:51–02:45:51Z): marker DECODE đầu tiên 02:48:26Z (smoke),
  12m35s sau khi đợt mở. Chuỗi cơ chế: (k)-246 ghi ĐẠT lần 9 →
  **lần 10**. Đối chiếu slot nặng long+a chờ P2-247 (chưa nộp lúc
  P3 viết — P2-246 §5 từng xác nhận "P3 CHƯA mở DECODE tới 06:07Z";
  P3-247 không tự xác nhận thay P2).
- **Đồng hồ: CHỜ P2-247** (chưa nộp lúc P3 viết). P2-246: đồng hồ
  media 0/4 FAIL (chuẩn mới (ii): phán trên 2 lần chạy yên q1/q2,
  yên = load1 ≤ 3,0 VÀ warmup frames ≥ 300/6 s). Đợt này P3 không
  phán đồng hồ thay P2.
- **Kết luận: (A) GIỮ làm lệ đứng; bằng chứng trigger thật cho
  BẢN GUARD đã đủ từ 243/244 + 246 (1 clamp (i)) + mock A/C đợt
  này** (xem §7.3). Clamp (i) 246 KHÔNG tái diễn đợt này — nhánh
  (i) không có trigger thật mới để kiểm chứng thêm, nhưng guard
  không thoái hóa (mock A/C PASS + 283 replay sạch).

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **T01-247 — ĐÃ NỘP** (LIMITS trong docs, 24.620 B): survey boot
  #205 12/12 KHỚP; append GAP §174; reboot #204→#205 lần 24.
  Câu "KHÔNG có reboot mới trong đợt 247" — **LỖI THỜI sau reboot
  03:31:10Z** (cùng mẫu (n)(6)-244 / T01-246, không phải lỗi phương
  pháp của T01: dữ kiện survey thu 02:40–02:41Z, TRƯỚC reboot;
  LIMITS viết ~02:44Z, TRƯỚC reboot 47 phút — T5-247 đã ghi nhận
  reboot này). Nội dung khác xem LIMITS T01.
- **T5-247 — ĐÃ NỘP** (LIMITS trong docs, 26.866 B, v2): Replay
  **#205 = FULL 172/172 EXACT (đề xuất)**; chuỗi FULL #202 KHÔNG
  CHẠY → 0, #205 FULL → 1 (nếu parent chấp nhận); pin-cuối **#205
  = KHÔNG GHIM (đề xuất FINAL, biên RỘNG)**; **E-247 VẪN MỞ**
  (không có lần ghìm mới); Fold GIỮ #17; libevent-2.1-7 NO
  candidate lần 34; **T5 tự báo 0 vi phạm DECODE/W1** (gate chặn
  đúng 1 lần viết lúc 02:48:37Z). Reboot #205→#206 03:31:10Z
  (T5 phát hiện lúc kiểm btime 03:34:20Z; LIMITS v1 stage
  03:34:19Z khi #205 vẫn "sống" theo hiểu của T5 — v2 sửa §2
  thành FINAL). Nội dung khác xem LIMITS T5.
- **T7-247 — ĐÃ NỘP** (LIMITS trong docs, 24.570 B): CA #78 KHÔNG
  TÍNH (parent đã phán ở §14.2-246 — T7 chỉ ghi nhận); **CA #79 =
  run fa6949e4 (run này) — CHƯA PHÁN**; **OUTAGE KHÔNG MỚI**
  (gap max 1.799,196 s < 1.900 s trong cửa sổ đợt 246 đầy đủ);
  tổng outage GIỮ 21; **(m) #205 thô 64,553/64,753/64,855 ms —
  CHẬM NHẤT TỪ TRƯỚC TỚI NAY** (btime nguyên /proc/stat). Nội dung
  khác xem LIMITS T7.
- **P1 / P2 / P4 / T2 / T4 / T8 / T9 — CHƯA NỘP lúc P3 viết**
  (~03:45Z).
- **Chờ parent quyết ở §14.2-247:** (m) #203/#205 FINAL + #204/#205
  thô → FINAL (T2-247); Replay #205 + pin #205 (T5-247/T9-247);
  POSTBOOT #205/#206 (T56-247); marker 135 → ? (T01-248); CA #79
  (T7-247); file P2 trong cửa DECODE S1 (xem §13.1); N11b 0 điểm
  mới đợt này (xem §4); đồng hồ đợt này (P2-247).

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round247-p3/` (copy từ round246-p3, sed
  246→247; sửa sau sed: `final247.py` base N11b n=60 đợt 246 +
  range (208,248), `drule247.py` range (208,248), `r2p247.py` thêm
  glob round247-p3 (giữ glob round246-p3), `flush-pool247.py`
  tuple thêm 247; `clamp-scan247.py` giữ nguyên logic 246).
- Script đếm/quét: `jlive247.py`, `pf247.py`, `extract247.py`,
  `analyze247.py`, `drule247.py`, `r2p247.py`, `final247.py`,
  `flush-pool247.py`, `longA247-dive-247.mjs`,
  `clamp-scan247.py`, `early-rate247.py`.
- Outputs: `jlive247-out.txt`, `pf247-out.txt`,
  `extract247-out.txt`, `analyze247-out.txt`, `drule247-out.txt`,
  `r2p247-out.txt`, `final247-out.txt`, `flush-pool247-out.txt`,
  `longA247-dive-{long,a,b,c,d}.log`, `analysis247.log`,
  `suite247-run.log`, `driver-247.log`,
  `probe-247-longA-normal-{smoke,long,a,b,c,d}.log`,
  `early-rate247.log`, `build247.log`, `clamp-scan247-out.txt`.
- Đối chứng không-fix: `hidden_files/round247-p3/ab-nofix247.ts`
  + `reverseAudioWiring-247-NOFIX.ts` (KHÔNG stage, KHÔNG động
  file fix).
- **Giao phẩm (4 entry — xem paths file):**
  `docs/PHASE9_ROUND247_P3_LIMITS.md` + `.done` (0 byte) +
  `benchmarks/reverse247/audio-probe-247.mjs` +
  `apps/web/src/lib/reverseAudio247P3.test.ts`.
  `reverseAudioWiring.ts` KHÔNG stage lại (md5 không đổi từ đợt
  243, đã stage ở phase9-round243-p3.txt).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt
  khác. KHÔNG release/tag.**
