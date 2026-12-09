# PHASE9 ROUND 248 — P3 LIMITS (J live / J15 / N11b / playFalse GUARD (A) chạy DRIVER THẬT + RMS=0 (A) / PFR / re-decode / sampler v2 + flush/drift)

Đợt 248 = đợt thứ 56 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 05:35:51Z 07/12/2026 (12:35:51 +07). Hạn cờ ~07:35Z,
hạn cứng 08:35:51Z 07/12/2026 (15:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ đợt này:** (1) guard (A) follow-up trên driver thật: đếm clamp
(i) tại mép dưới — có tái diễn sau 0 lần ở 247 không — playFalse,
RMS=0 (A); (2) J live / J15 / N11b / PFR tiếp; (3) đối chiếu P4-248.
Kết quả: **guard (A) 1 clamp (i) tại mép dưới — TÁI DIỄN sau 0 lần ở
247 (pass d ph1 idx 1791, ph 270,5333, dpc+1 dhlr+1 dpo+1 dpf+0);
playFalse 0**; **J live 29/29**; **J15 0/1107, biên 0,318 s KHÔNG ĐỔI
(đợt thứ 13)**; **N11b +2 điểm mới — n 60 → 62, median 2,559 → 2,502 s,
ĐẠT 53/60 → 55/62**; **drift TỐT HƠN MẠNH (56 cụm / 391 thô / 387 lọc,
từ 99/674/663)**; **flush NHANH HƠN MẠNH (ph1 1/34 ≥6 s, từ 25/43)**;
**sampler v2 KHÔNG CHẠY (early-rate 1/16 = 6,2% ≤ 15%) — chuỗi BẬT 3
→ 0 (ĐỨT)**; **RMS=0 (A) b 1 mẫu — chuỗi 5-pass-driver 1 → 0 (ĐỨT)**.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Aggregate-247 bản parent THẬT: 67.431 B / `3014ee52`, 426 dòng, 17
  bullet (a)–(q)** — P3 đọc trực tiếp (§14.2-247 đầy đủ, parent viết);
  **§14.2-247 TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH #30;
  tổng điền sẵn GIỮ 39; (q) parent-247 = 29.** Quyết parent liên quan
  trực tiếp P3: (b) J live / J15 / N11b / PFR / re-decode / drift;
  (k) (A) cơ chế ĐẠT lần 10 + đồng hồ WATCH → (A) KHÔNG đạt cả hai
  tiêu chí đợt 247, (A) GIỮ làm lệ đứng; P3↔P4 17/17 KHỚP; (n) đính
  chính prose P3 §3-247 ("thiếu 12,484 s / 17,497 s" thực ra là
  decode-after; thiếu thật 0,484 s / 5,287 s) + nhãn drift-stats của
  P4 ("THO 663" là số ĐÃ LỌC, thô là 674) — P3 ghi đúng cả hai ở đợt
  này (xem §3, §10).
- **GAP lúc P3 viết: §175 đã append** — T01-248 append 05:45Z
  (+18.508 B / +19 dòng → 1.892.483 B / `d4d7cb17`, 3.225 dòng;
  T5-248/T56-248 xác minh md5; P3 thấy dòng nguồn §175 trong GAP lúc
  đọc tail).
- **Boot lúc mở đợt: #207** (btime 1796621179 = 05:26:19Z 07/12,
  boot_id `e6adf81d-9fc8-4968-81e2-56c09a163c93` — P3 kiểm trực tiếp
  /proc/stat + driver log). **REBOOT #206→#207 lúc 05:26:19Z** (btime
  mới 1796621179), **lần thứ 26 liên tiếp, 9m32s TRƯỚC khi đợt mở**;
  **#206 sống 6.909 s** (T01-248/T5-248/T56-248/T7-248 đồng thuận).
  **KHÔNG có reboot mới trong đợt 248** (btime vẫn 1796621179 lúc
  P3 viết 06:44Z; T56-248 xác nhận tới 06:31Z). Build + mock + suite
  + smoke + driver + analysis đều chạy trên #207.
- **FIX (A) bản guard KHÔNG ĐỔI từ đợt 243** (md5
  `5ebec720ac1cd1100f817d99a201294a` — kiểm lại trên đĩa lúc mở đợt
  05:39Z + ngay trước build 05:39:58Z + sau driver 06:38Z, không đổi):
  guard freshness ≤3 s + gate khoảng cách ≤1 s + nhánh skip > 1 s tại
  `reverseAudioWiring.ts:587–622` (mtime nguồn 2026-12-06 06:57:47Z).
- **Bundle: 2 bundle trong đợt — P3 build 1, P1-248 build 1.**
  (1) P3 build lần 1 duy nhất 05:39:58–05:41:02Z (`npm run build`:
  tsc 0 lỗi + vite build ✓ 15,47 s) → `index-D10gJnzY.js`
  (1.796.527 B, md5 `183734b1710eb9ed532f2a5bd5418ddf` — trùng tên +
  trùng byte với file dist 04:13Z trước đợt, tức cùng nội dung).
  (2) **P1-248 sửa `stabilizePreview.ts` 05:41:20Z — 18 s SAU khi
  build của P3 xong** (mtime 2026-12-07 05:41:20Z; lúc P3 build mtime
  vẫn 04:12:15Z) và build lại dist 05:43Z →
  **`index-7ohiJXov.js` (1.796.996 B, md5
  `deb42152337008d1d65f1d74db8fe52e`) — BUNDLE MỚI CỦA ĐỢT.**
  **Smoke + driver chạy trên bundle mới `7ohiJXov`**
  (bundleBefore = bundleAfter = `7ohiJXov` ở cả 6 JSON; guard đã xác
  minh TRONG bundle mới: `windowJustRebuiltAtCtxSec` ×11,
  `clampSampleOffsetToWindow` ×4, đoạn guard
  `windowJustRebuiltAtCtxSec!==null&&this.ctx.currentTime-o.windowJustRebuiltAtCtxSec<=3`
  + `clampSampleOffsetToWindow(o.segStartSample)`). Dist build lại
  lần nữa 06:32Z (SAU khi driver xong) — vẫn `7ohiJXov`, cùng byte,
  cùng md5 `deb42152…` (P3 kiểm 06:38Z) — tức cùng nội dung, không
  ảnh hưởng đo. **Bài học đợt 247 đã áp dụng:** lần này P3 ghi rõ
  mtime bundle + file nguồn lúc build (xem trên) thay vì "không xác
  định được có trong bundle không".

## §1. Verdict — CHẤP NHẬN; FULL PASS: CHƯA QUYẾT (chờ T8/P4/P2)

| # | Hạng mục | Kết quả đợt 248 | Ghi chú |
|---|---|---|---|
| 1 | playFalse fix (A) — bản GUARD chạy driver thật | **1 clamp (i) tại mép dưới — TÁI DIỄN sau 0 lần ở 247; 260 lần replay tại ph ≤270,6 đều lặp sạch, playFalse 0; mock A/B/C 3/3 PASS + AB-NOFIX PASS** — guard vẫn đứng (§7) | 247: 0; 246: 1; 243/244: 2 |
| 2 | playFalse sau fix | **0 hit mọi pass/pha** (12 ô + smoke) — tổng GIỮ 13 | §7.1 |
| 3 | J live ph1 | **29/29 rebuild, 0 trượt + smoke 1/1** — ĐẠT (§2) | Ít hơn 247 (38) |
| 4 | J15 / J12 | **0/1107, biên 0,318 s KHÔNG ĐỔI (đợt thứ 13)**; J15>15 s: 474, phân biệt thật 5 (KHÔNG ĐỔI); J12>12 s: 587, phân biệt thật 20 (KHÔNG ĐỔI) (§3) | Pool 1078 → 1107 |
| 5 | N11b | **n 60 → 62, median 2,559 → 2,502 s, ĐẠT 53/60 → 55/62 — +2 điểm mới (c 2,078 s, d 1,608 s)** (§4) | Sau 0 điểm mới ở 247 |
| 6 | RMS=0 (A) | **b 1 mẫu idx 215 (ph 297,4); smoke 0 mẫu** — chuỗi 5-pass-driver 1 → 0 (ĐỨT); chuỗi toàn-6-pass GIỮ 0 (§8) | Xem §8 |
| 7 | PFR | **0/261** — 0 record pfr ở cả 6 pass (§11) | Lệ pha-1-only (k)-244 |
| 8 | Re-decode [270,300] | **3/5 nhanh hơn**, lũy kế 111/145 → 114/150 (§9) | long nhanh mạnh −5.653 ms |
| 9 | Drift S2 | **56 cụm / 391 over-bar (thô) / 387 (lọc)** — TỐT HƠN MẠNH so với 247 (99/674/663) (§10) | Cụm −43, over-bar −283 |
| 10 | Flush ≥6 s | **ph1 1/34, mọi pha 1/49** — NHANH HƠN MẠNH so với 247 (25/43, 32/62) (§6) | Chỉ long-first chạm ≥6 s |
| 11 | Sampler v2 | **KHÔNG CHẠY (early-rate 1/16 = 6,2% ≤ 15%)** — chuỗi BẬT 3 → 0 (ĐỨT) (§5) | Sampler n=0 mẫu mọi pass |
| 12 | Thử nghiệm (A) | **cơ chế ĐẠT lần 11**; đồng hồ CHỜ P2-248 (§14) | Marker DECODE đầu 05:46:02Z |
| 13 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (tự thân); 8 file ngoài round248-p3 trong các cửa S1/D1 — ghi nhận, parent phán (§13) | Repo-1: 0 file trong cửa |
| 14 | Boot / reboot | **KHÔNG reboot mới trong đợt**; toàn bộ đo trên #207 | #206→#207 trước đợt 9m32s |

**FULL PASS: CHƯA QUYẾT** — T8-248/P4-248/P2-248 chưa nộp lúc P3 viết
(~06:44Z) nên P3 không phán thay; phần đo của P3: J live / J15 /
playFalse đều ĐẠT, N11b +2 điểm, nhưng RMS=0 (A) b có 1 mẫu và
clamp (i) tái diễn 1 lần (dù playFalse vẫn 0).

## §2. J live (rebuild ph1) — 29/29, 0 trượt

- **Suite: tsc 0 lỗi (qua build lần 1); 142/142 PASS, 0 bad, exit=0**
  (18 file, chạy ~05:41–05:43:26Z — xem `suite248-run.log`;
  247: 142/142 — bằng nhau; file test mới `reverseAudio248P3.test.ts`
  3/3 PASS).
- **Smoke (S1, BOOT_NUM=207 đúng):** exit=0 (05:46:02–05:49:04Z):
  decode đầu ph1 4,302 s (loadPreClick 4,55 — tải nặng); rebuild
  ph1 n=1 (max 4,289 s); rebuild ph2 n=2 (max 5,782 s); re-decode
  ph2 n=1 (3,005 s); playFalse 0/0; playOk 224 (ph1 102 + ph2 122);
  bundle `7ohiJXov` cả hai đầu; `playClamped` Δ=6 (ph1 4 + ph2 2);
  partialFail=0; holdLoopRestart 37; holdMaxSec 3,349 s.
- **Driver run 1 `run-all248.sh` (BOOT_NUM=207,
  05:49:48–06:27:44Z):** 5 pass đều OK ngay attempt 1, exit=0,
  không chạy lại. Marker DECODE đặt 1 lần lúc driver khởi động,
  gỡ khi toàn bộ driver xong + trap. Tải máy lúc driver mở:
  load 2,80/3,48/2,16; lúc kết thúc (06:29:25Z): 8,35/3,57/2,65
  (các luồng khác nặng lên sau driver).

| Pass | Rebuild ph1 | Decode đầu (s) | Decode ph1 max (s) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 9/9 | 8,067 | 6,285 (#5) | 8,715 s |
| a | 5/5 | 2,372 | 6,195 (#5) | 8,805 s |
| b | 5/5 | 2,360 | 3,133 (#1) | 11,867 s |
| c | 5/5 | 2,078 | 2,668 (#3) | 12,332 s |
| d | 5/5 | 1,608 | 2,978 (#1) | 12,022 s |

- **Tổng 29/29 rebuild ph1, 0 trượt; smoke 1/1 rebuild ph1.**
  (247: 38/38 — đợt này ÍT HƠN 9 rebuild: long 9 thay vì 11,
  a/b/c/d 5 thay vì 7/7/7/6. Số rebuild trong một pass cố định
  thời lượng ghi (150 s long / 90 s a–d) phụ thuộc số lần hold
  restart — đợt này hold ít hơn vì flush nhanh hơn hẳn (xem §6);
  không phải trượt: mọi rebuild có đều ĐỦ preload, 0 trượt.)
- Decode ph1: long 3,030–8,067 s; a 2,258–6,195 s; b 1,694–3,133 s;
  c 1,905–2,668 s; d 1,467–2,978 s. Decode đầu long 8,067 s là cao
  nhất đợt (flush 7,195 ms — decode chạm flush ≥6 s duy nhất, xem
  §6); các decode đầu còn lại đều ≤2,4 s — nhanh hơn hẳn 247
  (3,5–5,1 s).
- Chờ poll tải giữa các pass: long OK 05:55:11 → a launch
  ~06:00; a OK 06:05:31 → b launch ~06:08; b OK 06:14:02 → c
  launch ~06:16; c OK 06:21:30 → d launch ~06:23; d OK 06:27:44
  (xem `driver-248.log` + `probe-248-longA-normal-{long,a,b,c,d}.log`).

## §3. J15 — 0/1107, biên 0,318 s KHÔNG ĐỔI (đợt thứ 13 liên tiếp)

- **J15: trượt 0/1107; preload trung bình 18,11 s; kích hoạt nhanh-3x
  0/1107 (0,0%); biên nhỏ nhất khi ĐỦ 0,318 s; trượt: [].**
  (247: 0/1078, cùng biên 0,318 s.)
- **J15>15 s: 474 rebuild** (247: 469 → +5); **phân biệt thật
  (decode-sau >15 s): 5 — KHÔNG ĐỔI, 0 mới.**
- **J12>12 s: 587 rebuild** (247: 580 → +7); **phân biệt thật
  (decode-sau >12 s): 20 — KHÔNG ĐỔI, 0 mới.**
- **MISS MỚI đợt 248: 0** — cả 29 rebuild đợt này đều ĐỦ cả 3 luật
  (D12/H3/H2) theo `drule248-out.txt` ("tong rebuild moi dot 248:
  29", mọi dòng "du ca 3").
- Đánh giá ứng viên (pool 1107 rebuild — xem `r2p248-out.txt` +
  `drule248-out.txt`): D12 trượt 2/1107 (cùng 2 cũ: 224-a #1
  decode-after 12,484 s; 226-c #7 decode-after 17,497 s — **ghi
  đúng nhãn decode-after theo đính chính (n)-247: "thiếu" thực chỉ
  0,484 s / 5,287 s**); D15 trượt 1/1107; D18 trượt 0/1107;
  J-max(12,3x+1) trượt 0/1107, biên 0,318 s;
  J15-max(15,3x+1) trượt 0/1107, biên 0,318 s; H2 trượt 0/1107, biên
  1,086 s; H3 trượt 0/1107, biên 0,639 s. P3 KHÔNG đề xuất đổi luật
  (J15 thực tế 0 trượt; các ứng viên chỉ là tham chiếu).
- **Vọt >2×: 75 cặp, 1 mới đợt 248** — a #3 (2,258 → 5,285 s,
  2,34×). (247: 74 cặp, 4 mới.)

## §4. N11b — n 60 → 62, median 2,559 → 2,502 s, ĐẠT 53/60 → 55/62 (+2 điểm mới)

- a-248: decode-đầu 2,372 s, loadPreClick 3,07 → **KHÔNG tính**.
- b-248: decode-đầu 2,360 s, loadPreClick 1,57 → **KHÔNG tính**.
- c-248: decode-đầu 2,078 s, loadPreClick 0,38 → **TINH 2,078 s**.
- d-248: decode-đầu 1,608 s, loadPreClick 0,64 → **TINH 1,608 s**.
- **+2 điểm mới trong đợt này, sau 0 điểm mới ở 247** (246: +4,
  245: +1, 244: +3, 243: +2).
- **N11b: n=62; sorted=[1,296, 1,516, 1,608, 1,675, 1,887, 1,907,
  1,974, 1,988, 2,005, 2,008, 2,074, 2,076, 2,078, 2,089, 2,098,
  2,134, 2,16, 2,187, 2,193, 2,211, 2,214, 2,219, 2,23, 2,277,
  2,278, 2,288, 2,338, 2,38, 2,395, 2,473, 2,475, 2,53, 2,588,
  2,592, 2,61, 2,64, 2,731, 2,851, 3,107, 3,286, 3,287, 3,318,
  3,491, 3,576, 3,795, 3,823, 3,958, 4,001, 4,048, 4,139, 4,519,
  4,539, 4,561, 4,621, 4,693, 5,005, 5,287, 5,999, 6,688, 6,734,
  7,007, 8,874];
  median=2,502 s** (trung bình 2 giá trị giữa); **mean=3,155 s;
  ĐẠT (≤5 s)=55/62** — xem `final248-out.txt`.
- N11b baseline 240 (P3, n=46): median 2,474 s, mean 3,096 s, ĐẠT
  42/46 (nền so sánh — xem `final248-out.txt`).
- Long-248 THAM CHIẾU (không tính vào pool chính): decode-đầu
  8,067 s, loadPreClick 2,62 → KHÔNG eligible.
- Vì sao c/d tính được đợt này: driver chờ tải đúng luật trước mỗi
  pass (trip load1 < 1,2 VÀ load5 < 2,0, giữ 3 lần) — tới lúc click
  c/d load1 đã hạ xuống 0,38/0,64 (lần đầu kể từ 246 có
  loadPreClick < 1,2 ở 2 pass); a/b vẫn vọt lên 3,07/1,57 lúc click
  (sau khởi động Chrome + load trang). P3 KHÔNG đổi luật (ngưỡng
  1,2 đứng).
- P4-248 đối chiếu N11b: CHƯA NỘP lúc P3 viết (xem §12).

## §5. Sampler v2 — KHÔNG CHẠY (early-rate 1/16 = 6,2% ≤ 15%)

- **Early-rate watcher: CHẠY ĐÚNG.** Watcher kiếp 1 duy nhất (pid
  17677, start 05:43:29Z) — khởi động TRƯỚC smoke, sống qua toàn bộ
  driver tới khi pass a OK; watcher chờ "normal-a OK" rồi chạy
  early-rate248.py lúc 06:05:45Z.
- **Quyết định sampler được xác minh từ log watcher:** long 1/10
  flush ≥6 s, a 0/6 → **EARLY-RATE long+a: 1/16 = 6,2% (ngưỡng
  15%) → QUYET: KHONG chay sampler v2** — đúng luật (f)-221.
  Cờ `SAMPLER248-ON` KHÔNG được tạo.
- Sampler chạy: **long/a/b/c/d n=0 mẫu** (`flush-pool248-out.txt`:
  "sampler v2 conc248-long/a/b/c/d n=0 mau"); decode 248 n=49 dòng,
  tất cả đều KHÔNG có mẫu sampler (các cột sampler đều "?").
- **Chuỗi BẬT: 3 (247) → 0 (ĐỨT — lần đầu sampler TẮT kể từ 245).**
  Lần TẮT này là đúng luật (flush nhanh — ph1 1/34 ≥6 s, xem §6),
  KHÔNG phải lỗi đo. (247: early-rate 50,0%; 246: 70,0% — đợt này
  chỉ 6,2%.) Không có dữ kiện mới để minh oan hay buộc tội sampler
  đợt này (n=0 mẫu) — tương quan flush~sampler KHÔNG tính được
  (xem §6).
- Ghi nhận: flush nhanh đột ngột cùng lúc với sampler TẮT và bundle
  mới `7ohiJXov` (P1 sửa stabilizePreview.ts 05:41:20Z) — P3 KHÔNG
  kết luận nhân quả (3 yếu tố đổi cùng lúc: bundle mới, tải lúc đo
  thấp hơn lúc click c/d, sampler tắt). Nợ chuyển tiếp: nếu flush
  vẫn nhanh ở đợt 249 (bundle mới đã ổn định), parent xem xét có
  phải bundle mới hay điều kiện đo là nguyên nhân.

## §6. Flush / playClamped / playOk

- **Flush ≥6 s (5 pass driver): ph1 1/34, mọi pha 1/49** (247:
  25/43 ph1, 32/62 mọi pha — **NHANH HƠN MẠNH**; long ph1 1/10,
  a ph1 0/6, b ph1 0/6, c ph1 0/6, d ph1 0/6 — xem `final248-out.txt`
  và danh sách CHAM trong `flush-pool248-out.txt` (1 decode chạm
  flush ≥6.000 ms: long first flush=7.195 ms, decode=8.067 ms).
  max ph1 (ms): long 7.195, a 5.504, b 2.693, c 2.311, d 2.626.
  **Smoke RIÊNG (không tính vào 1/34 — theo quy ước final\*.py
  chỉ đếm normal-\*): first 3.546 ms (load1 5,31), rebuild ph1
  3.706 / 4.887 ms.** P3 ghi rõ để không ai đọc nhầm "1/34"
  thành "smoke cũng vậy".
- Flush pool (180 file — đã gồm 247 + 248; xem lưu ý sửa tuple
  dưới): first (cold) ph1 n=162 med 2,536 mean 3,253 max 17,898;
  rebuild ph1 n=1,023 med 3,456 mean 4,372 max 16,669; re-decode
  ph2 n=157 med 2,029 mean 2,603 max 11,486; all ph1 n=1,185 med
  3,218 mean 4,219 max 17,898.
  (247: first n=157 med 2,609; rebuild n=994 med 3,515; re-decode
  n=152 med 2,068; all ph1 n=1,151 med 3,348 — median GIẢM ở mọi
  nhóm, ngược chiều 247.)
- Tương quan: flush~load1mean r=+0,189 (n=1,725); flush~cpumean
  r=+0,377. flush/tổng decode: n=1,725 min 0,48 med 0,85 mean 0,84
  max 0,96. Decode CHẠM flush≥6000 ms (248): n=1.
- **Demux >900 ms: 0 trong đợt 248**; **lũy kế pool 59 → 63**
  (4 của 247 đã vào pool đợt này sau khi sửa tuple — xem dưới;
  0 mới đợt 248).
- **LƯU Ý SỬA LỖI SCRIPT:** lần chạy flush-pool đầu của P3 (trong
  `run-analysis248.sh`) ra files: 175 / rebuild n=985 / demux 59 —
  SAI vì tuple vòng lặp trong `flush-pool248.py` THIẾU đợt 247
  (hậu quả của sed 247→248: mục 247 thành 248, 247 rơi khỏi tuple).
  P3 phát hiện (số file không tăng dù thêm 5 JSON mới + demux
  không gồm 4 lần của 247), sửa tuple thêm 247, chạy lại
  (gate CLEAR 06:35Z): **files: 180 / rebuild n=1,023 / demux 63
  — ĐÚNG**. Số trong LIMITS này đều lấy từ lần chạy lại. Các script
  khác (final/drule/r2p) dùng range(208,249) nên đã gồm 247, không
  sai. Bài học: sau sed đổi đợt, kiểm tuple liệt kê rõ ràng, đừng
  chỉ tin range.
- **Sampler: KHÔNG có mẫu nào đợt này nên KHÔNG tính tương quan
  flush~sampler** (xem §5). Flush nhanh tồn tại ĐỘC LẬP với sampler
  (sampler TẮT cả đợt mà flush vẫn nhanh — ngược mẫu 245/246/247
  khi sampler BẬT và flush chậm; xem nợ §5).
- **playClamped: Δ tổng 49 (ph1 26, ph2 23): long 3 (ph1 2 + ph2 1),
  a 10 (6+4), b 6 (1+5), c 11 (5+6), d 13 (8+5) + smoke 6 (4+2).
  Trong 49 lần Δ có 46 sự kiện (3 sự kiện +2: a ph1 idx 150, d ph1
  idx 166, d ph1 idx 169); 44 sự kiện ở mép TRÊN 300,2–300,5
  (nhánh tickEntry (iii)); 1 sự kiện KHAC (b ph2 idx 5053 @300,1667
  — ngoài khoảng phân loại [300,2, 300,5] của clamp-scan, vẫn vùng
  mép trên); 1 sự kiện ở mép DƯỚI (nhánh C3-LOOP (i)) — xem §7.3.**
  (247: ph1 14, ph2 17, tổng 31 — đợt này NHIỀU HƠN 18, do nhiều
  lần clamp +2 và d ph1 8 lần.)
- **playOk:** ph1 1,445 (long 435, a 261, b 244, c 255, d 250); ph2
  624 (long 125, a 124, b 131, c 121, d 123); smoke 224 (ph1 102 +
  ph2 122).
  (247: ph1 1,298, ph2 546; smoke 67/108 — ph1/ph2 driver đều CAO
  HƠN vì nhiều record hơn: driver 34,803 record vs 25,066 ở 247;
  mọi pass đều exit=0, JSON đầy đủ, không partialFail.)
  partialFail = 0 mọi pass driver + smoke.
- P4-248 đối chiếu: CHƯA NỘP lúc P3 viết (xem §12).

## §7. playFalse — 0 hit + 1 clamp (i) tại mép dưới + mock A/B/C PASS

### 7.1. Đợt 248 — 0 hit (kiểm trực tiếp `pf248-out.txt` + counter JSON)

| Pass | ph1 playFalse Δ | ph2 playFalse Δ | ph1 playOk Δ | ph2 playOk Δ | holdBranchRestart Δ |
|---|---|---|---|---|---|
| long | 0 | 0 | 435 | 125 | 0 |
| a | 0 | 0 | 261 | 124 | 0 |
| b | 0 | 0 | 244 | 131 | 0 |
| c | 0 | 0 | 255 | 121 | 0 |
| d | 0 | 0 | 250 | 123 | 0 |
| smoke | 0 | 0 | 102 | 122 | 0 |

- **Tổng playFalse đợt 248 = 0 — tổng qua 231–248 GIỮ 13 hit**
  (231:2, 232:2, 233:3, 234:0, 235:1, 236:1, 237:0, 240:1, 241:3,
  242:0, 243:0, 244:0, 245:0, 246:0, 247:0, 248:0).
- **Số lần replay (holdLoopRestart Δ>0) tại ph ≤270,6 — đếm độc lập
  từ JSON (script đếm trực tiếp trong lượt này, không dùng lại số
  P4): TỔNG 260 (ph1 215, ph2 45): a 37, b 51, c 56, d 48, long 59,
  smoke 9. Không lần nào hlr nhảy >1 giữa 2 record kề (đếm chính
  xác, không ước lượng).** Trong 260 lần: **1 lần có clamp tại mép
  dưới** (xem §7.3); 259 lần còn lại lặp thành công ngay vì đoạn nằm
  TRONG cửa sổ mới — giống 283 lần đợt 247 (trong đó 0 lần clamp
  tại mép). (247: P3 đếm độc lập 283 lần (ph1 239, ph2 44).)
- Đếm chéo: clamp-scan 260 = đếm trực tiếp 260 (ph1 239 / ph2 21)
  — khớp nhau (xem §12).

### 7.2. Bundle guard + mock A/B re-run + kịch bản C

- **Build bundle MỚI CỦA P3 (05:39:58–05:41:02Z, gate CLEAR):** md5
  source `5ebec720…` xác minh trước build; `npm run build` (tsc &&
  vite build): tsc 0 lỗi, vite ✓ built in 15,47 s; bundle
  `index-D10gJnzY.js` 1.796.527 B, md5
  `183734b1710eb9ed532f2a5bd5418ddf` — trùng tên + trùng byte với
  file dist 04:13Z trước đợt (cùng nội dung). **NHƯNG bundle này
  KHÔNG phải bundle đo:** P1-248 sửa `stabilizePreview.ts`
  05:41:20Z (18 s SAU khi build P3 xong) và build lại dist 05:43Z
  → `index-7ohiJXov.js` (1.796.996 B, md5
  `deb42152337008d1d65f1d74db8fe52e`) — **bundle đo của đợt này là
  `7ohiJXov`** (smoke + driver đều chạy trên nó, bundleBefore =
  bundleAfter ở cả 6 JSON). Guard đã xác minh TRONG bundle đo
  `7ohiJXov` (xem §0): `windowJustRebuiltAtCtxSec` ×11; đoạn guard
  `windowJustRebuiltAtCtxSec!==null&&this.ctx.currentTime-o.windowJustRebuiltAtCtxSec<=3`
  + `clampSampleOffsetToWindow(o.segStartSample)` (nhánh (i));
  `skipReplay` là biến cục bộ nên bị minify mất tên — không đếm
  được bằng grep (ghi rõ, không giấu); nhánh skip vẫn kiểm bằng đọc
  code + mock (xem dưới).
- **Mock test trên bản GUARD** (`reverseAudio248P3.test.ts` — bản sao
  test 247, chỉ đổi 247→248; chạy 05:39:49Z — test chạy trên source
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
    false. Số giống hệt 247 (mock không đổi vì guard không đổi).
  - **Đối chứng không-fix** (`ab-nofix248.ts` + bản copy wiring gỡ
    4 dòng fix — chạy 05:39:55Z): cùng kịch bản A cho pf+1, hbr+1,
    po+1, pc+1, hlr+0 — **đúng chữ ký 3 hit đợt 241**. Lần lặp 2:
    pc+0, hlr+1, pf+0. **AB-NOFIX: PASS.**
- **Nợ test skip > 1 s — ĐÃ ĐÓNG ở (m)-245** (parent chấp nhận kết
  luận KHÔNG-THỂ-NỔ-QUA-HOLD của P3-245 + kịch bản C PASS). P3-248
  không mở lại nợ này; kịch bản C chạy lại đợt này để xác nhận
  guard không thoái hóa.
- **Suite + tsc sau guard: 142/142 PASS, 0 bad; tsc 0 lỗi**
  (chạy ~05:41–05:43:26Z — xem §2).

### 7.3. Kiểm chứng bằng trigger thật — 1 clamp (i) tại mép dưới (TÁI DIỄN)

P3 quét TỪNG lần `playClamped` tăng trong cả 6 JSON (script
`clamp-scan248.py` — đọc `records[].c.playClamped`, phân pha theo
`ph2`; đếm trực tiếp pc Δ từ JSON khớp: tổng Δ 49 = 46 sự kiện +
3 sự kiện +2): **49 lần clamp Δ, 46 sự kiện: 44 mép trên + 1 KHAC
+ 1 mép dưới**:

- a: 9 sự kiện Δ10 (ph1 idx 150/151/152/153/156 @300,43/300,40/
  300,37/300,30/300,27 + ph2 idx 4073/4075/4104/4105 @300,43/300,40/
  300,33/300,20 — đều mép trên; idx 150 dpc=+2).
- b: 6 sự kiện Δ6 (ph1 idx 120 @300,53 + ph2 idx 4987/4989/5050/
  5051 @300,50/300,47/300,33/300,27 — đều mép trên — và ph2 idx
  5053 @300,1667 KHAC, ngoài khoảng phân loại [300,2, 300,5]).
- c: 11 sự kiện Δ11 (ph1 idx 157/159/161/162/164 @300,47/300,40/
  300,37/300,30/300,27 + ph2 idx 5047/5049/5086/5088/5089/5090
  @300,50/300,47/300,43/300,30/300,27/300,23 — đều mép trên).
- d: 11 sự kiện Δ13 (ph1 idx 92/166/167/169/171 @300,47/300,40/
  300,37/300,30/300,23 — đều mép trên, idx 166 +169 dpc=+2 — và
  **ph1 idx 1791 @270,5333 MEP-DUOI-270.5333(i) dpc=+1 dhlr=+1
  dpo=+1 dpf=+0 dhbr=+0 drb=+1, rms 0,3171→0,2789** + ph2 idx
  5075/5076/5079/5080/5082 @300,37/300,33/300,30/300,27/300,20 —
  đều mép trên).
- long: 3 sự kiện Δ3 (ph1 idx 236/238 @300,37/300,27 + ph2 idx
  5626 @300,33 — đều mép trên).
- smoke: 6 sự kiện Δ6 (ph1 idx 149/152/206/207 @300,47/300,37/
  300,33/300,27 + ph2 idx 1638/1640 @300,30/300,27 — đều mép
  trên).
- Cả 49 lần Δ đều trên **bundle đo** (`7ohiJXov` cả hai đầu ở cả 6
  JSON).
- **Kết luận: clamp (i) tại mép dưới đợt 246 (c ph2 idx 4549, ph
  270,4667) TÁI DIỄN đợt này — 1 clamp (i) trong 260 lần replay
  tại ph ≤270,6 (d ph1 idx 1791, ph 270,5333).** Nhánh (i) nổ đúng
  chỗ: clamp về đúng mép dưới (drb+1), replay thành công ngay
  (hlr+1, po+1), playFalse 0. Bằng chứng cho BẢN GUARD nay gồm
  243/244 (2+2 lần) + 246 (1 lần) + 247 (0 lần) + 248 (1 lần) +
  mock A/C đợt này. Chuỗi clamp (i) thật:
  243: 2, 244: 2, 245: 0, 246: 1, 247: 0, 248: 1.

## §8. RMS=0 (A) — b 1 mẫu idx 215; smoke 0 mẫu — chuỗi 5-pass-driver ĐỨT

- **RMS=0 (A) sau tiếng đầu: b 1 mẫu idx 215** (t=20.331 ms,
  ctxT 11,741, ph 297,4, loaded=1, c.rb=0); **long/a/c/d 0 mẫu;
  smoke 0 mẫu** (`final248-out.txt` + `extract248-out.txt` — lưu
  ý: `extract248-out.txt` in "1 mau idx=[]" cho b — lỗi in của
  extract (không liệt kê idx); số idx chi tiết lấy từ
  `final248-out.txt`, đã kiểm trực tiếp từ JSON: record idx 215
  của b có rms=0 sau tiếng đầu, đúng 1 mẫu); **(B) chuỗi ≥3 = 0
  mọi pass driver + smoke.**
- Tiếng đầu idx: long 236, a 150, b 120, c 157, d 92, smoke 152.
  (247: long 263, a 170, b 226, c 217, d 197, smoke 353.)
- Vị trí mẫu b idx 215: ph 297,4 — KHÔNG phải mép 270,5333,
  không liên quan guard (A). Chỉ 1 mẫu ≈ 10 ms, KHÔNG phải khoảng
  lặng dài.
- **Chuỗi sạch:** theo cách đếm đứng (cả 6 pass gồm smoke): **GIỮ 0
  (đã đứt từ 245).** Theo cách đếm riêng 5 pass driver: **1 → 0
  (ĐỨT — b có 1 mẫu sau khi driver sạch ở 247).** P3 ghi CẢ HAI
  số để parent quyết cách đếm đứng — KHÔNG giấu số nào.
  Nợ (1)-224 vẫn mở (cần chuỗi sạch dài hơn).
- P4-248 đối chiếu RMS=0: CHƯA NỘP lúc P3 viết (xem §12).

## §9. Re-decode [270,300] — 3/5 nhanh hơn

- long −5.653 ms (lần 1 decode 8,067 s vs lần 2 2,414 s; chênh
  flush −5.381 ms), a +443 ms, b −755 ms, c −362 ms, d +797 ms.
- **Lũy kế: 111/145 (qua 247) + 3/5 = 114/150.** Long nhanh mạnh
  vì lần 1 flush 7,195 ms (decode chạm flush ≥6 s duy nhất đợt
  này); a/d chậm lại do tải nhất thời (load1 lúc click a 3,07,
  d 0,64 nhưng load1 lúc decode a #5 lên 6,52), không phải lỗi
  re-decode.
- Smoke: re-decode ph2 n=1 (3,005 ms — không tính vào 5 pass
  chính).
- P4-248 khớp: CHƯA NỘP lúc P3 viết (xem §12).

## §10. Drift S2 — cụm + over-bar đều GIẢM MẠNH (56 cụm / 391 over-bar)

- **Cluster: 56 (long 16, a 4, b 7, c 14, d 15)** — GIẢM 43 so
  với 99 đợt 247 (long 19, a 21, b 29, c 16, d 14). Mọi pass đều
  giảm, mạnh nhất a (21 → 4) và b (29 → 7); chỉ d tăng nhẹ
  (14 → 15).
- **Over-bar mẫu S2 (THÔ, từ analyze): 391 (long 65, a 31, b 42,
  c 99, d 154)** — GIẢM 283 so với 674 đợt 247 (long 95, a 143,
  b 194, c 131, d 111). Đối chiếu thô (analyze): FROZEN over-bar
  (long 60, a 30, b 39, c 99, d 150) + MOVING (long 5, a 1, b 3,
  c 0, d 4) = 391 (5 pass chính); + smoke FROZEN 82
  + MOVING 3 = 85; tổng thô 476.
- **S2-lọc của dive (bộ lọc lagging-peak): 387** (long 62, a 31,
  b 41, c 99, d 154) — thấp hơn thô 4 mẫu do bộ lọc loại 4 mẫu
  lagging-peak (long 3, b 1). Số headline đợt này lấy 391 (thô
  ph1, khớp P3 §10-247); số lọc 387 ghi rõ ở đây để không ai đọc
  nhầm thành lệch. (247: lọc 663, thấp hơn thô 11.)
- THO med/p90/max (probe KẾT LUẬN): long FROZEN 0,174/0,415/0,585,
  MOVING 0,052/0,126/0,652; a FROZEN 0,133/0,333/0,604, MOVING
  0,078/0,156/0,548; b FROZEN 0,141/0,381/0,570, MOVING 0,096/
  0,170/2,900; c FROZEN 0,137/0,415/0,593, MOVING 0,089/0,170/
  0,493; d FROZEN 0,144/0,448/0,893, MOVING 0,085/0,170/0,826;
  smoke FROZEN 0,241/0,481/0,793, MOVING 0,078/0,148/0,556.
  (247: long 0,222/0,430/0,819; a 0,178/0,470/0,793; b 0,322/
  0,519/0,893; c 0,222/0,481/0,944; d 0,189/0,448/0,811; smoke
  0,333/0,463/0,570 — med FROZEN GIẢM ở mọi pass driver; max
  GIẢM ở long/a/b/c, TĂNG ở d (0,811 → 0,893) và smoke.)
- S2 kept: xem `longA248-dive-{long,a,b,c,d}.log` (56 cụm).
- holdMax (countersEnd JSON — số CHUẨN, xem §12.1): long 2,720 s,
  a 2,139, b 1,341, c 1,890, d 3,010, smoke 3,349 (probe countersEnd;
  analyze ghi cùng số đợt này — xem §12.1).
  (247: long 3,140, a 3,010, b 2,667, c 2,972, d 5,050, smoke
  4,438 — holdMax GIẢM ở mọi pass, mạnh nhất d 5,050 → 3,010 s.)
- **Cụm lớn nhất / max-drift từng pass (dive — P3 tính bằng script
  từ clusters JSON, KHÔNG đọc bằng mắt):** long biggest n=9
  @ph 200,4000 (drift −0,585..−0,504); a biggest n=17 @ph 290,5333
  (drift −0,530 hằng số); b biggest n=10 @ph 300,1333 (drift
  −0,559 hằng số); c biggest n=19 @ph 270,1667 (drift
  −0,593..−0,511); d biggest n=74 @ph 300,4667/300,4000/300,3667/
  300,3000 (drift −0,893..−0,570) — cụm lớn nhất đợt, ở vùng mép
  trên (nơi clamp (iii) nổ nhiều nhất: d ph1 8 lần Δ).
  **1 cụm tại ph 270,5333 (pass d: n=13, drift −0,530 hằng số —
  playhead đóng băng tại mép trong lúc hold; KÈM clamp (i) idx
  1791 — xem §7.3).** (247: 5 cụm tại 270,5333, đều ở pass b,
  KHÔNG kèm clamp nào.)
- Ghi nhận: drift tốt hơn về số lượng (cụm −43, over-bar −283) —
  trùng với flush nhanh hơn hẳn (1/34 ≥6 s) + sampler TẮT + tải
  thấp hơn lúc click c/d + bundle mới `7ohiJXov`. Đây là drift do
  ĐIỀU KIỆN ĐO + bundle mới, không phải do fix (A) — fix chỉ chạm
  guard clamp, không động logic drift/hold; playOk/holdLoopRestart
  vẫn chạy bình thường (hlr 65–95/pass driver).
- Ngoại lệ ghi rõ: **b MOVING max 2,900** (idx 216, ph 295,40,
  drift +2,900, ctxT 11,822) — outlier đơn lẻ, lớn nhất kể từ khi
  theo dõi drift; không kèm clamp/playFalse (b ph1 idx 120 là
  clamp (iii) ở ph 300,53, không phải idx 216). P3 chỉ ghi nhận,
  không giải thích (1 mẫu duy nhất).
- P4-248 §7: CHƯA NỘP lúc P3 viết (xem §12).

## §11. PFR — 0/261 (0 record pfr ở cả 6 pass)

- **0 record pfr trong cả 6 JSON** (smoke 3.126 record + 5 JSON
  driver 34.803 record = 37.929 record).
- **Lũy kế: 255 (qua 247) + 6 lần load đợt 248 = 261; tử số 0 + 0
  = 0 → PFR 0/261** (theo lệ pha-1-only của parent (k)-244 — P3
  đếm cả 6 pass nhưng cả 6 đều 0 nên hai cách đếm trùng nhau đợt
  này). (247: 0/255.)
- P4-248 khớp: CHƯA NỘP lúc P3 viết (xem §12).

## §12. Đối chiếu P4-248 + P2-248 — CHƯA NỘP lúc P3 viết (~06:44Z)

- P4-248 chưa nộp LIMITS (`docs/PHASE9_ROUND248_P4_LIMITS.md` chưa
  có). P2-248 chưa nộp LIMITS
  (`docs/PHASE9_ROUND248_P2_LIMITS.md` chưa có). T2/T4/T8/T9-248
  chưa nộp LIMITS.
- Đã nộp lúc P3 viết: T01-248, T5-248, T7-248, T56-248 (xem §15).
- P3 sẽ bổ sung §12 khi P4/P2 nộp (trước khi T10 đóng) nếu kịp; nếu
  không, đối chiếu thuộc về T10/parent. Các số P3 đã tự kiểm bằng
  3 cách độc lập ở những chỗ có thể (clamp-scan 46 sự kiện = 49 Δ;
  đếm trực tiếp pc Δ tổng 49, ph1 26 / ph2 23 — khớp nhau;
  countersEnd playClamped 10/6/11/13/3/6 — khớp nhau; replay
  ph≤270,6: clamp-scan 260 = đếm trực tiếp 260 (ph1 215 / ph2 45)
  — khớp nhau; holdMax: analyze "cuối" = countersEnd mọi pass —
  khớp nhau, xem §12.1).

### 12.1. Quy ước holdMax (countersEnd) — kiểm lại đợt 248

- Số "holdMaxSec cuối" trong `analyze248-out.txt` = countersEnd
  JSON mọi pass (long 2,720, a 2,139, b 1,341, c 1,890, d 3,010,
  smoke 3,349 — P3 kiểm trực tiếp từ JSON, xem §10). Quy ước đứng
  từ 246 (holdMax lấy từ countersEnd) vẫn đúng đợt này; không có
  mâu thuẫn mới.

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| S1 (smoke) | 05:46:02 | 05:49:04 | smoke (#207, BOOT_NUM đúng) | Smoke chính thức, exit=0 |
| D1 (driver run 1) | 05:49:48 | 06:27:44 | long+a+b+c+d (#207) | exit=0; 5/5 OK att1; marker đặt 1 lần, gỡ khi toàn bộ driver xong + trap |
| Khe G1 | 05:49:04 | 05:49:48 | — | 44 s, marker gỡ (không phải cửa) |

- **(A): marker DECODE đầu tiên của P3: 05:46:02Z (10m11s sau khi
  đợt mở 05:35:51Z)** — KHÔNG mở DECODE trong 10 phút đầu đợt.
  Suite chạy ~05:41–05:43:26Z KHÔNG mở DECODE (node test). Mock
  test + ab-nofix ~05:39Z KHÔNG mở DECODE (node test). Build bundle
  05:39:58–05:41:02Z KHÔNG mở DECODE (gate CLEAR trước khi build).
- **Lần kiểm gate của P3:** build CLEAR 05:39:58Z; suite CLEAR
  ~05:41Z; watcher start CLEAR 05:43:29Z; smoke CLEAR 05:46:02Z
  (chuỗi trong `run-smoke248.sh` — kiểm W1 trước khi chạy);
  driver CLEAR 05:49:48Z; analysis CLEAR ~06:28Z (chuỗi `&&`,
  mọi bước kiểm lại W1 sau bước — log `analysis248.log` không có
  dòng "W1 MO GIUA BUOC"); clamp-scan CLEAR 06:36:35Z; flush-pool
  chạy lại CLEAR ~06:35Z; ghi LIMITS này CLEAR 06:44:03Z
  (check-gate248.sh trước khi viết + write-limits248.sh kiểm lại
  lúc ghi).
- **Cửa W1 trong đợt 248 (theo P3): KHÔNG CÓ cửa nào P3 gặp.**
  P3 kiểm 6 marker trước mọi lần ghi; driver script kiểm W1 trước
  mỗi pass (không W1 nào chặn pass — 5/5 OK att1, không lần chờ
  W1 nào trong log). T4-248 chưa nộp nên P3 không biết T4 có mở
  cửa W1 nào sau khi P3 viết LIMITS hay không — ghi rõ để T10/
  parent khỏi tưởng P3 đã xác nhận toàn đợt. T5-248 đã nộp: gate
  chặn đúng 2 lần viết (05:47Z + ~05:50Z — trong cửa DECODE của
  P3, T5 tự chặn, không phải vi phạm).
- **Quét cửa DECODE** (find `-newermt` theo 2 cửa + quét birth-time
  bằng `stat` trên 701 file round248-* sửa sau 05:30Z, biên tường
  minh; phạm vi quét: toàn bộ hidden_files + `repo-1/docs` +
  `repo-1/apps/web/src` + `repo-1/benchmarks` +
  `repo-1/apps/web/scripts` + `repo-1/apps/web/dist`; đồng hồ các
  luồng lệch ~±33 s):
  - Cửa S1 05:46:02–05:49:04Z: **6 file ngoài round248-p3**
    (P2 `round248-p2/volkey248-preview-run1-crosscheck.json`,
    birth+mtime 05:46:29Z; T4 `round248-t4/blockers-ps-2.txt` +
    `blockers-list-2.txt`, birth+mtime 05:46:02.590/.592Z — CÙNG
    GIÂY với lúc marker lên (05:46:02, log chỉ có độ chính xác
    giây — KHÔNG xác định được trước/sau marker trong cùng giây);
    P1 `round248-p1/exp-floor248.py`, birth 05:46:05Z (mtime
    05:49:44Z trong khe G1); P1 `round248-p1/probe-248-p1-parity.mjs`,
    birth 05:48:29Z (mtime 05:51:22Z trong D1); P1
    `round248-p1/compare-248-p1.mjs`, birth 05:48:29Z (mtime
    06:28:03Z sau D1 đóng)).
  - Cửa D1 05:49:48–06:27:44Z: **3 sự kiện file ngoài round248-p3**
    (P1 `probe-248-p1-parity.mjs`, mtime 05:51:22Z — CÙNG FILE đã
    sinh trong S1; T01 `round248-t01/wait-gate-and-submit248.py`,
    mtime 05:50:37Z (birth 05:49:36Z trong khe G1); T01
    `round248-t01/wait-gate-and-submit248.log`, birth 05:51:03Z
    (mtime 06:27:45Z — 1 s SAU khi D1 đóng)).
  - Khe G1 05:49:04–05:49:48Z: nhiều file (T2 blind, T8 scripts,
    T5 pin/fold, P1 exp-floor mtime) — khe, KHÔNG phải cửa, không
    vi phạm.
  - **Repo-1: 0 file trong cửa.**
  - **Tổng trong 2 cửa: 8 file riêng biệt** (P2×1, T4×2, P1×3,
    T01×2; P1 parity.mjs xuất hiện ở cả hai cửa — sinh S1, sửa D1).
  - P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent
    phán (tiền lệ 241/242/243/244/245/246/247). Lưu ý cho parent:
    3 file P1 chỉ lộ ra nhờ quét birth-time (mtime của chúng nằm
    ngoài cửa) — tiền lệ 247 (T8 planb, birth trong S1, mtime sau);
    2 file T4 nằm đúng giây biên marker lên — cần parent phán
    riêng.
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 248
  (tự thân).** Mọi lần ghi repo của P3 (probe, test, LIMITS,
  paths) đều sau gate CLEAR và ngoài cửa DECODE. Mọi lần ghi
  hidden_files (analysis outputs, suite log, clamp-scan) đều sau
  GO 06:27:44Z hoặc gate CLEAR. Lưu ý: lần ghi LIMITS này
  (06:44Z) sau khi D1 đóng 06:27:44Z + gate CLEAR.
- Ghi chú quy trình: (1) Lệnh `cp -a round247-p3 round248-p3` trả
  exit != 0 vì không preserve được ownership (như 247) — file vẫn
  copy đủ, không mất file nào; P3 dọn các file stale (JSON/log/
  out cũ của 247 đã đổi tên theo) bằng `rm` trước khi chạy, tránh
  đọc nhầm dữ liệu cũ thành dữ liệu 248. (2) `pkill -f` vẫn cấm
  dùng (bài học 245) — P3 không cần kill tiến trình nào đợt này
  (driver 5/5 OK att1). (3) Quét find toàn bộ hidden_files ~52–72 s
  cho mỗi cửa — chấp nhận được, không cần đổi. (4) `find -printf
  %w` KHÔNG dùng được trên máy này (in ra literal "%w") — quét
  birth-time phải dùng `stat -c %w` (xem §13.1). (5) Sửa tuple
  flush-pool thiếu 247 (xem §6) — bài học sed.

### 13.2. Reboot #206→#207 trước đợt — KHÔNG ẢNH HƯỞNG ĐO P3

- Reboot **#206→#207 lúc 05:26:19Z** (btime 1796621179; boot_id
  mới `e6adf81d-9fc8-4968-81e2-56c09a163c93`), **lần thứ 26 liên
  tiếp, 9m32s TRƯỚC khi đợt mở**; #206 sống 6.909 s. Kiểm trực
  tiếp lúc mở đợt (btime 1796621179) + lúc viết (`/proc/stat`
  btime 1796621179, boot_id khớp, uptime từ 05:26:19Z).
  T01-248/T5-248/T56-248/T7-248 đồng thuận #207 là boot lúc mở đợt
  + lần 26.
- Reboot xảy ra TRƯỚC đợt nên KHÔNG giết lần chạy nào của P3.
  Build/mock/suite/smoke/driver/analysis đều chạy trên #207, TRƯỚC
  mọi reboot (không có reboot mới trong đợt). /tmp (tmpfs wipe):
  P3 không để file nào ở /tmp đợt này (bài học 244: mọi
  script/output đều trong round248-p3). Không file nào của P3 bị
  mất.
- hidden_files (đĩa bền): CÒN NGUYÊN. Kit `round248-p3/` + mọi
  script/output/JSON đều còn đủ trên đĩa lúc viết (kiểm `ls` trực
  tiếp 06:36Z). Không file nào của P3 cần khôi phục.

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ ĐẠT LẦN 11, ĐỒNG HỒ CHỜ P2-248

- **Cơ chế: ĐẠT lần 11.** P3 KHÔNG mở DECODE trong 10 phút đầu đợt
  (05:35:51–05:45:51Z): marker DECODE đầu tiên 05:46:02Z (smoke),
  10m11s sau khi đợt mở. Chuỗi cơ chế: (k)-247 ghi ĐẠT lần 10 →
  **lần 11**. Đối chiếu slot nặng long+a chờ P2-248 (chưa nộp lúc
  P3 viết — P2-247 §5 từng xác nhận "P3 CHƯA mở DECODE tới 06:07Z";
  P3-248 không tự xác nhận thay P2).
- **Đồng hồ: CHỜ P2-248** (chưa nộp lúc P3 viết). P2-247: đồng hồ
  WATCH (1/2 quiet pass 4/4). Đợt này P3 không phán đồng hồ thay P2.
- **Kết luận: (A) GIỮ làm lệ đứng; bằng chứng trigger thật cho
  BẢN GUARD nay gồm 243/244 (2+2 lần) + 246 (1 lần) + 248 (1 lần)
  + mock A/C đợt này** (xem §7.3). Clamp (i) 247 = 0 KHÔNG tái
  diễn ở 247 nhưng TÁI DIỄN ở 248 (d ph1 idx 1791) — nhánh (i)
  nổ đúng chỗ, playFalse vẫn 0.

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **T01-248 — ĐÃ NỘP** (LIMITS trong docs, 33.104 B): survey boot
  **#206 5/12 (KHÔNG ĐỦ 12/12 — tiền đề brief SAI: #206 đã chết
  trước khi T01 bắt đầu, journal/wtmp/dpkg.log đã reset về #207;
  T01 KHÔNG bịa dữ kiện)** + **#207 12/12**; append GAP §175
  05:45Z; reboot #206→#207 lần 26, #206 sống 6.909 s. Nội dung
  khác xem LIMITS T01.
- **T5-248 — ĐÃ NỘP** (LIMITS trong docs, 31.989 B): Replay
  **#206 = FULL (đề xuất)** — chuỗi FULL #205 FULL → 1, #206 FULL
  → 2 (nếu parent chấp nhận); pin-cuối **#206 = KĐDK (đề xuất)**;
  **E-247 lần ghìm #10 trên #206 (đề xuất)**; Fold GIỮ #17;
  libevent-2.1-7 NO candidate lần 35; **T5 tự báo 0 vi phạm
  DECODE/W1** (gate chặn đúng 2 lần viết 05:47Z + ~05:50Z). Nội
  dung khác xem LIMITS T5.
- **T7-248 — ĐÃ NỘP** (LIMITS trong docs, 26.864 B): CA #79 KHÔNG
  TÍNH (parent đã phán ở §14.2-247 — T7 chỉ ghi nhận); **CA #80 =
  run be881850 (run này) — CHƯA PHÁN**; **OUTAGE MỚI #22 trong cửa
  sổ ĐẦY ĐỦ đợt 247** (gap max 2.684,817 s > 1.900 s, 04:50:51Z →
  05:35:36Z, chứa reboot #207) — tổng outage 21 → 22 (nếu parent
  chấp nhận). Nội dung khác xem LIMITS T7.
- **T56-248 — ĐÃ NỘP** (LIMITS trong docs, 23.617 B): POSTBOOT
  **#207 = PASS (đề xuất)** — boot PASS thứ 3 liên tiếp đề xuất;
  POSTBOOT #206 ĐÃ FINAL ở (g)-247; reboot lần 26; prune 117:
  0 ứng viên, 0 xóa, queue 60 → 60, tồn đọng GIỮ 35; STALE **20 →
  20 GIỮ** + **ĐÍNH CHÍNH NEO: (g)-247 ghi "STALE 20 → 21" là ĐẾM
  ĐÔI orphan T8-247 03:29:27Z (đã đếm trong 19 → 20 của T56-247)
  — số đúng trên đĩa là 20, parent sửa ở §14.2-248**; 2 cửa DECODE
  (S1 05:46:02–~05:49:09Z + D1 05:49:48–~06:27:44Z — T56 ghi mép
  S1 ~05:49:09Z theo watcher poll 30 s; P3 ghi 05:49:04Z theo log
  smoke — quét 05:49:04–05:49:09Z cho 0 file ngoài round248-p3
  nên hai mép không đổi kết luận); **0 cửa W1 quan sát được tới
  lúc đóng cờ**; 0 vi phạm gate tự báo. Nội dung khác xem LIMITS
  T56.
- **P1 / P2 / P4 / T2 / T4 / T8 / T9 — CHƯA NỘP lúc P3 viết**
  (~06:44Z).
- **Chờ parent quyết ở §14.2-248:** (m) #206 FINAL (T2-248);
  ENOSPC #206 FINAL (T2-248); Replay #206 + pin #206 + E-247 lần
  ghìm #10 (T5-248); POSTBOOT #207 (T56-248); marker 136 → ?
  (T01-249); CA #80 (T7-249); OUTAGE #22 (T7-248); STALE neo 20
  (đính chính T56-248); 8 file trong cửa DECODE S1/D1 (xem §13.1);
  N11b +2 điểm mới đợt này (xem §4); đồng hồ đợt này (P2-248);
  sampler TẮT + flush nhanh đột ngột (xem §5, §6).

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round248-p3/` (copy từ round247-p3, sed
  247→248; sửa sau sed: `final248.py`/`drule248.py` range
  (208,249), `r2p248.py` thêm glob round248-p3, `flush-pool248.py`
  tuple thêm 247 (sửa lỗi thiếu 247 — xem §6), `final248.py` base
  N11b n=60 đợt 247 + comment).
- Script đếm/quét: `jlive248.py`, `pf248.py`, `extract248.py`,
  `analyze248.py`, `drule248.py`, `r2p248.py`, `final248.py`,
  `flush-pool248.py`, `longA248-dive-248.mjs`,
  `clamp-scan248.py`, `early-rate248.py`.
- Outputs: `jlive248-out.txt`, `pf248-out.txt`,
  `extract248-out.txt`, `analyze248-out.txt`, `drule248-out.txt`,
  `r2p248-out.txt`, `final248-out.txt`, `flush-pool248-out.txt`,
  `longA248-dive-{long,a,b,c,d}.log`, `analysis248.log`,
  `suite248-run.log`, `driver-248.log`,
  `probe-248-longA-normal-{smoke,long,a,b,c,d}.log`,
  `early-rate248.log`, `build248.log`, `clamp-scan248-out.txt`.
- Đối chứng không-fix: `hidden_files/round248-p3/ab-nofix248.ts`
  + `reverseAudioWiring-248-NOFIX.ts` (KHÔNG stage, KHÔNG động
  file fix).
- **Giao phẩm (4 entry — xem paths file):**
  `docs/PHASE9_ROUND248_P3_LIMITS.md` + `.done` (0 byte) +
  `benchmarks/reverse248/audio-probe-248.mjs` +
  `apps/web/src/lib/reverseAudio248P3.test.ts`.
  `reverseAudioWiring.ts` KHÔNG stage lại (md5 không đổi từ đợt
  243, đã stage ở phase9-round243-p3.txt).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt
  khác. KHÔNG release/tag.**
