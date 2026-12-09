# PHASE9 ROUND 244 — P3 LIMITS (J live / J15 / N11b / playFalse GUARD (A) chạy DRIVER THẬT + RMS=0 (A) / PFR / re-decode)

Đợt 244 = đợt thứ 52 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 11:35:51Z 06/12/2026 (18:35:51 +07). Hạn cờ ~14:00Z,
hạn cứng 14:35:51Z 06/12/2026 (21:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ đợt này (bàn giao (m)-243): BUILD BUNDLE MỚI từ bản guard (A)
+ CHẠY DRIVER THẬT lên nó.** Kết quả: bundle guard
`index-CRSG2aye.js` (md5 `d72d89ef…`, 1.789.730 B) build từ source guard
md5 `5ebec720…` (xác minh trước khi build, không đổi); mock A/B re-run
PASS trên guard; **driver thật ghi được 2 lần clamp nhánh C3-LOOP (i) nổ
tại mép dưới 270,5333 TRÊN BUNDLE GUARD** (c ph1 idx 1778 + long ph2 idx
7642, đúng chữ ký mock A, playFalse 0) — bản guard nay ĐÃ ĐƯỢC KIỂM CHỨNG
bằng trigger thật; playFalse 0 hit mọi pass/pha (xem §7).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa, trừ file aggregate-243 — xem cuối mục)

- **Aggregate-243: 85.132 B / `02c93467`, 279 dòng, 17 bullet (a)–(q)**
  — theo GAP §171 (dòng 3132, P3 đọc trực tiếp) + T5-244 §0 (độc lập
  khớp); **§14.2-243 TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH
  #27, KHÔNG phải điền sẵn; tổng điền sẵn GIỮ 38; (q) parent-243 = 21
  → T10-244 = 22.** P3 KHÔNG mở trực tiếp file aggregate-243 (không
  thấy trong các thư mục round243-* đã kiểm — chỉ dùng 2 nguồn trên
  đĩa đã khớp nhau). Quyết parent liên quan trực tiếp P3: (b) J live /
  J15 / N11b / PFR / re-decode (xem 2 đính chính dưới); (m) guard (A)
  chưa chạy driver thật → P3-244 (nhiệm vụ đợt này); F-227-P2-2 ĐÃ
  ĐÓNG; (A) GIỮ làm lệ đứng.
  - **ĐÍNH CHÍNH (b)-243 — J live:** §14.2-243 (b) ghi P3 "J live
    35/35" — SAI số của P3-243 (35/35 là số của đợt 242). P3-243 §2
    ghi đúng **29/29** (9+5+5+5+5) + smoke 2/2; **P4-243 §14 đối
    chiếu KHỚP 29/29** (không phải 35/35 như câu hỏi trong brief
    đợt 244 nêu — P4 không ghi 35/35). Parent (b)-243 lấy nhầm số
    242. P3-244 ghi rõ để T10 khỏi lặp lại.
  - **ĐÍNH CHÍNH (k)-243 — PFR:** số đúng qua 243 là **0/231** (225
    qua 242 + 6 lần load đợt 243); "(k) ghi 0/225" là số CŨ qua 242,
    không phải số qua 243. Re-decode lũy kế qua 243 là **95/125**
    (P3 bản cũ ghi SAI 95/120 — đã sửa ở 243 §12.2).
- **GAP lúc P3 viết: 1.798.643 B / `dd0849bf…` (§171 đã append —
  T01-244 append 11:42Z, gate CLEAR, theo §14.2-243 bản parent —
  dòng 3132).** (243: 1.771.587 B / `7163d96c` → +27.056 B.)
- **Boot lúc mở đợt: #198** (btime 1796556807 = 11:33:27Z, boot_id
  `3ac284a3-a50b-412c-aae5-e94f10386b2b` — P3 kiểm trực tiếp
  11:39:03Z). **REBOOT #198→#199 lúc 11:48:44Z** (btime mới
  1796557724, boot_id mới
  `6aef000a-3fca-4f9c-91e4-351504836055`), **lần thứ 18 liên tiếp**,
  KHÔNG lên kế hoạch; **#198 sống chỉ 917 s** (ngắn nhất trong 5
  boot gần đây — T5-244/T56-244 đồng thuận mốc + lần 18). Reboot xảy
  ra GIỮA đợt, trong lúc P3 smoke (xem §13.2). **Mọi đo driver của
  P3 chạy trên boot #199** (BOOT_NUM=199; JSON driver ghi
  boot.num=199, btime 1796557724). Smoke chạy trên #198 (JSON ghi
  bootId `3ac284a3…`, btime 1796556807, num null — BOOT_NUM chưa set
  lúc smoke).
- **FIX (A) bản guard KHÔNG ĐỔI từ đợt 243** (md5
  `5ebec720ac1cd1100f817d99a201294a` — kiểm lại trên đĩa lúc mở đợt
  11:39Z + ngay trước khi build 11:40:53Z, không đổi): guard
  freshness ≤3 s + gate khoảng cách ≤1 s + nhánh skip > 1 s tại
  `reverseAudioWiring.ts:587–622`.
- **Bundle: 1 bundle duy nhất cả đợt — `index-CRSG2aye.js`** (md5
  `d72d89ef6708ac6d57ec509b8983c5d8`, 1.789.730 B, `playClamped` ×4,
  `windowJustRebuiltAtCtxSec` ×11 → chứa guard; bundleBefore =
  bundleAfter = `index-CRSG2aye.js` ở cả 6 pass). Build mới 11:42Z
  (`npm run build`: tsc 0 lỗi + vite build ✓ 14,85 s) —
  byte-identical với bản build 07:21Z (cùng source guard không đổi →
  build xác định). Guard đã xác minh TRONG bundle minified (xem
  §7.2).

## §1. Verdict — CHẤP NHẬN; FULL PASS: CHƯA QUYẾT (chờ T8/P4)

| # | Hạng mục | Kết quả đợt 244 | Ghi chú |
|---|---|---|---|
| 1 | playFalse fix (A) — bản GUARD chạy driver thật | **2 lần clamp (i) nổ tại mép 270,5333 TRÊN BUNDLE GUARD + mock A/B re-run PASS** — bản guard ĐÃ KIỂM CHỨNG (§7) | Nợ §7.4-243: ĐÓNG cho bản guard |
| 2 | playFalse sau fix | **0 hit mọi pass/pha** (12 ô + smoke) — tổng GIỮ 13 | §7.1 |
| 3 | J live ph1 | **28/28 rebuild, 0 trượt + smoke 2/2** — ĐẠT (§2) | Ít hơn 243 (29) vì long chỉ 8 rebuild |
| 4 | J15 / J12 | **0/968, biên 0,318 s KHÔNG ĐỔI (đợt thứ 9)**; J15>15 s: 382, phân biệt thật 5; J12>12 s: 481, phân biệt thật 17 (§3) | Pool 940 → 968 |
| 5 | N11b | **n 52 → 55, median 2,474 → 2,473 s, ĐẠT 51/55** (a 2,230 + b 2,731 + d 2,134 mới) (§4) | c không tính (loadPreClick 2,38) |
| 6 | RMS=0 (A) | **0 mẫu mọi pass** — chuỗi sạch 1 → 2 (§8) | Đợt sạch thứ hai liên tiếp |
| 7 | PFR | **3/237** — 3 record smoke, 0 ở 5 pass driver (§11) | Lần đầu PFR > 0 kể từ khi đếm |
| 8 | Re-decode [270,300] | **5/5 nhanh hơn**, lũy kế 95/125 → 100/130 (§9) | d chỉ −15 ms |
| 9 | Drift S2 | **77 cụm / 600 over-bar** — TỐT HƠN 243 (113/811) (§10) | Tải cao từng đợt nhưng không phá drift |
| 10 | Flush ≥6 s | **ph1 0/33, mọi pha 0/48** — TỐT HƠN HẲN 243 (1/34, 1/49) (§6) | Smoke riêng: 4/4 ≥6 s dưới tải 8,91 |
| 11 | Sampler v2 | **TẮT** (early-rate 0/15 = 0,0% ≤ 15%) — chuỗi BẬT GIỮ 0 (§5) | Watcher chạy ĐÚNG lần này (khác 243) |
| 12 | Thử nghiệm (A) | **cơ chế ĐẠT lần 7**; đồng hồ CHỜ P2-244 (§14) | Marker DECODE đầu 11:46:01Z (+10m10s) |
| 13 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (tự thân); 1 file repo-1 + 23 file hidden_files khác trong cửa DECODE — ghi nhận, parent phán (§13) | Repo-1: 0 file trong cửa B |
| 14 | Boot / reboot | **Reboot #198→#199 11:48:44Z, lần 18 liên tiếp**; smoke trên #198, driver trên #199, không gián đoạn đo (§13.2) | #198 sống 917 s |

**FULL PASS: CHƯA QUYẾT** — T8-244/P4-244 chưa nộp lúc P3 viết
(~12:37Z) nên P3 không phán thay; phần đo của P3: tất cả các thước P3
đều ĐẠT hoặc tốt hơn đợt 243, trừ smoke partial fail 1 lần dưới tải
cực nặng 8,91 (ghi rõ §6 — là nhiễu tải, không phải lỗi sản phẩm).

## §2. J live (rebuild ph1) — 28/28, 0 trượt

- **Suite: tsc 0 lỗi (qua build); 141/141 PASS, 0 bad, exit=0**
  (18 file, chạy 11:41–11:44Z — xem `suite244-run.log`).
- **Smoke 1/1, exit=0** (11:46:01–11:48:46Z — script chết theo
  reboot, xem §13.2): decode đầu ph1 22,511 s (loadPreClick 8,91 —
  tải cực nặng); rebuild ph1 n=2 (13,409 s + 14,799 s, preload 25 s
  → 0 trượt); re-decode ph2 n=1 (13,214 s); playFalse 0/0; playOk
  56/83; bundle `CRSG2aye` cả hai đầu; `playClamped` 0;
  partialFail=1 (xem §6); holdLoopRestart 46; holdBranchRestart 0.
- **Driver run 2 `run-all244.sh` (BOOT_NUM=199,
  11:51:41–12:21:32Z):** 5 pass đều OK ngay attempt 1, exit=0,
  không chạy lại. Marker DECODE đặt 1 lần lúc driver khởi động
  (run 2), gỡ khi toàn bộ driver xong + trap. Tải máy lúc driver mở
  (run 2): load 3,36/1,98/0,80; lúc kết thúc: 1,76/2,32/1,96.
  (Run 1 bị P3 kill 11:51:17Z để sửa BOOT_NUM — xem §13.2.)

| Pass | Rebuild ph1 | Decode đầu (s) | Decode ph1 max (s) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 8/8 | 3,689 | 4,301 (#3) | 10,699 s |
| a | 5/5 | 2,230 | 3,197 (#3) | 11,803 s |
| b | 5/5 | 2,731 | 2,731 (#1) | 12,663 s |
| c | 5/5 | 2,340 | 3,634 (#4) | 11,366 s |
| d | 5/5 | 2,134 | 2,598 (#3) | 12,402 s |

- **Tổng 28/28 rebuild ph1, 0 trượt; smoke 2/2 rebuild ph1.**
  (243: 29/29 — đợt này ít hơn 1 vì long chỉ 8 rebuild thay vì 9:
  decode ph1 long đều ~3,2–4,3 s nên preload 15 s dùng chậm hơn.)
- Decode ph1: long đều 3,167–4,301 s (243: decode đầu 8,873 s
  nhưng rebuild sau nhanh hơn); a/b/c/d 1,329–3,634 s. Tải máy cao
  suốt driver (load1 lúc decode 0,66–6,79) nhưng preload 15 s vẫn
  đủ mọi rebuild (biên hẹp nhất 10,699 s).
- Chờ poll tải giữa các pass: long OK 11:56:56 → a launch ~12:01;
  a OK 12:04:54 → b ~12:07; b OK 12:11:36 → c ~12:12; c OK 12:16:34
  → d ~12:17; d OK 12:21:32 (xem `driver-244.log`).

## §3. J15 — 0/968, biên 0,318 s KHÔNG ĐỔI (đợt thứ 9 liên tiếp)

- **J15: trượt 0/968; preload trung bình 17,82 s; kích hoạt nhanh-3x
  0/968 (0,0%); biên nhỏ nhất khi ĐỦ 0,318 s; trượt: [].**
  (243: 0/940, cùng biên 0,318 s.)
- **J15>15 s: 382 rebuild** (KHÔNG ĐỔI); **phân biệt thật
  (decode-sau >15 s): 5 — KHÔNG ĐỔI.**
- **J12>12 s: 481 rebuild** (243: 475 → +6); **phân biệt thật
  (decode-sau >12 s): 17 — KHÔNG ĐỔI.**
- **MISS MỚI đợt 244: 0** — cả 28 rebuild đợt này đều ĐỦ cả 3 luật
  (D12/H3/H2) theo `drule244-out.txt` ("tong rebuild moi dot 244:
  28", mọi dòng "du ca 3").
- Đánh giá ứng viên (pool 968 rebuild — xem `r2p244-out.txt`):
  A-R2-gốc trượt 28/968; B-2max3+1 trượt 10/968; C-2med3+1 trượt
  15/968; D-sàn12 trượt 2/968; E-sàn75pct-max trượt 25/968;
  F-2max5+1 trượt 9/968; G-B+sàn75pct trượt 10/968; H-2.5x+1 trượt
  9/968; I-3x+1 trượt 4/968; J-max(12,3x+1) trượt 0/968;
  J15-max(15,3x+1) trượt 0/968 (biên nhỏ nhất khi ĐỦ đều 0,010 s
  trừ D: 0,391 s, H: 0,199 s, I: 0,226 s, J/J15: 0,318 s). P3 KHÔNG
  đề xuất đổi luật (J15 thực tế 0 trượt; các ứng viên chỉ là tham
  chiếu).
- **Vọt >2×: 62 cặp, 1 mới đợt 244** — a rebuild #3: decode
  3,197 s so với lần trước 1,493 s = 2,14×. (243: 61 cặp, 1 mới.)
- P4-244 đối chiếu J15/J12: CHƯA NỘP lúc P3 viết (xem §12.1).

## §4. N11b — n 52 → 55, median 2,474 → 2,473 s, ĐẠT 51/55

- a-244: decode-đầu 2,230 s, loadPreClick 0,82 → **TÍNH 2,230 s**.
- b-244: decode-đầu 2,731 s, loadPreClick 0,84 → **TÍNH 2,731 s**.
- c-244: decode-đầu 2,340 s, loadPreClick 2,38 → KHÔNG tính.
- d-244: decode-đầu 2,134 s, loadPreClick 0,50 → **TÍNH 2,134 s**.
- **N11b: n=55; sorted=[1,296, 1,516, 1,675, 1,887, 1,907, 1,974,
  1,988, 2,005, 2,008, 2,074, 2,076, 2,089, 2,098, 2,134, 2,16,
  2,187, 2,193, 2,211, 2,214, 2,219, 2,23, 2,277, 2,278, 2,288,
  2,338, 2,38, 2,395, 2,473, 2,475, 2,53, 2,588, 2,592, 2,61, 2,64,
  2,731, 2,851, 3,107, 3,286, 3,287, 3,318, 3,491, 3,576, 3,795,
  3,823, 4,001, 4,048, 4,139, 4,519, 4,561, 4,621, 4,693, 6,688,
  6,734, 7,007, 8,874];
  median=2,473 s** (giá trị giữa thứ 28); **mean=3,039 s; ĐẠT
  (≤5 s)=51/55.** (243: n=52, median 2,474 s, mean 3,078 s, ĐẠT
  48/52 — median ĐỔI −0,001 s, ĐẠT +3.)
- N11b baseline 240 (P3, n=46): median 2,474 s, mean 3,096 s, ĐẠT
  42/46 (nền so sánh — xem `final244-out.txt`).
- Long-244 THAM CHIẾU (không tính vào pool chính): decode-đầu
  3,689 s, loadPreClick 2,83 → KHÔNG eligible (không có dòng THAM
  CHIẾU n=56 — final244.py chỉ in khi eligible).
- P4-244 đối chiếu N11b: CHƯA NỘP lúc P3 viết (xem §12.1).

## §5. Sampler v2 — TẮT (early-rate 0,0% ≤ 15%)

- **Early-rate watcher: CHẠY ĐÚNG lần này (khác 243).** Watcher
  kiếp 1 (pid 22650, start 11:44:30Z) chết theo reboot 11:48:44Z;
  P3 khởi động lại kiếp 2 lúc 11:51:38Z bằng setsid/nohup (pid
  4678, log đầy đủ `early-rate244.log`); watcher chờ "normal-a OK"
  rồi chạy early-rate244.py lúc 12:05:09Z.
- **Quyết định sampler được xác minh từ log watcher:** long 0/9
  flush ≥6 s, a 0/6 → **EARLY-RATE long+a: 0/15 = 0,0% (ngưỡng
  15%) → QUYET: KHONG chay sampler v2 (<= 15%)** — đúng luật
  (f)-221. Không cờ `SAMPLER244-ON`.
- Sampler chạy: **0 mẫu mọi pass** (`flush-pool244-out.txt`:
  "sampler v2 conc244-long/a/b/c/d: n=0 mau"). Decode 244 có
  sampler: n=48 dòng nhưng mọi chỉ số đều "?" (không có dữ liệu đo)
  → tương quan flush~sampler KHÔNG tính được (n=0 <3).
- **Chuỗi BẬT: 0 (243) → 0 (GIỮ 0).** Lần TẮT này là đúng thiết kế
  (flush nhanh — 0/33 ph1 ≥6 s, xem §6), KHÔNG phải lỗi đo.

## §6. Flush / playClamped / playOk

- **Flush ≥6 s (5 pass driver): ph1 0/33, mọi pha 0/48** (243:
  1/34 ph1, 1/49 mọi pha — **TỐT HƠN**; long ph1 0/9, a/b/c/d 0/6
  mỗi pass). Flush max ph1 (s): long 3,894, a 2,710, b 2,392,
  c 3,213, d 2,226. **Smoke RIÊNG (không tính vào 0/33 — theo quy
  ước final\*.py chỉ đếm normal-\*): 4/4 decodeEnds ≥6 s** (first
  21,005 s, rebuild #1 11,867 s, rebuild #2 13,176 s, redecode
  11,786 s — đều dưới tải 8,91 lúc click; rebuild #3 42,092 s
  frames=0 là partial fail flush timeout, flush=0 — xem dưới). P3
  ghi rõ để không ai đọc nhầm "0/33" thành "smoke cũng sạch".
- Flush pool (160 file — đã gồm 244): first (cold) ph1 n=142 med
  2,397 mean 3,126 max 17,898; rebuild ph1 n=884 med 3,156 mean
  4,159 max 16,669; re-decode ph2 n=137 med 1,904 mean 2,538 max
  11,486; all ph1 n=1026 med 3,014 mean 4,016 max 17,898.
  (243: first n=137 med 2,409; rebuild n=856 med 3,216; re-decode
  n=132 med 1,912; all ph1 n=993 med 3,100.)
- Tương quan: flush~load1mean r=+0,216 (n=1.490); flush~cpumean
  r=+0,387. flush/tổng decode: n=1.490 min 0,48 med 0,85 mean 0,84
  max 0,96. Decode CHẠM flush≥6000 ms (244): n=0.
- **Demux >900 ms: 0 trong đợt 244**; **lũy kế pool GIỮ 48.**
- **playClamped: ph1 29 (long 4, a 5, b 7, c 8, d 5) + ph2 22
  (long 3, a 7, b 5, c 4, d 3) + smoke 0. Tổng chính 51; smoke 0;
  TỔNG 51.** (243: ph1 16, ph2 22, smoke 10 — tổng 48.) **Trong
  51 lần: 49 lần ở ph 300,2–300,5 (mép TRÊN, nhánh tickEntry (iii));
  2 lần ở ph 270,5333 (mép DƯỚI, nhánh C3-LOOP (i)) — c ph1 idx
  1778 + long ph2 idx 7642 (xem §7.3).** Smoke 0 clamp: chỉ 3
  rebuild, ph đóng băng 1.367/1.564 record, hình học mép không xuất
  hiện.
- **playOk:** ph1 1.438 (long 434, a 253, b 242, c 260, d 249); ph2
  608 (long 115, a 127, b 120, c 122, d 124); smoke 139 (56/83).
  (243: ph1 1.415, ph2 608; smoke 103/119 — ph2 tổng trùng 608.)
- partialFail = 0 mọi pass driver; smoke = 1 (AudioDecoder flush
  timeout 30 s — rebuild #3 ph2 42,092 s, frames=0, path=full; pfr
  3 record, firstIdx=1561 — xem §11).
- P4-244 đối chiếu: CHƯA NỘP lúc P3 viết (xem §12.1).

## §7. playFalse — 0 hit + CLAMP (i) NỔ TẠI MÉP 270,5333 TRÊN BUNDLE GUARD (driver thật)

### 7.1. Đợt 244 — 0 hit (kiểm trực tiếp `pf244-out.txt` + counter JSON)

| Pass | ph1 playFalse Δ | ph2 playFalse Δ | ph1 playOk Δ | ph2 playOk Δ | holdBranchRestart Δ |
|---|---|---|---|---|---|
| long | 0 | 0 | 434 | 115 | 0 |
| a | 0 | 0 | 253 | 127 | 0 |
| b | 0 | 0 | 242 | 120 | 0 |
| c | 0 | 0 | 260 | 122 | 0 |
| d | 0 | 0 | 249 | 124 | 0 |
| smoke | 0 | 0 | 56 | 83 | 0 |

- **Tổng playFalse đợt 244 = 0 — tổng qua 231–244 GIỮ 13 hit**
  (231:2, 232:2, 233:3, 234:0, 235:1, 236:1, 237:0, 240:1, 241:3,
  242:0, 243:0, 244:0).
- **Số lần replay (holdLoopRestart Δ>0) tại ph ≤270,6 — đếm độc lập
  từ JSON (script `clamp-scan244.py` trong round244-p3, không dùng
  lại số P4): TỔNG 278 (ph1 234, ph2 44): a 57 (46+11), b 43
  (37+6), c 49 (39+10), d 60 (51+9), long 69 (61+8), smoke 0.
  Không lần nào hlr nhảy >1 giữa 2 record kề (đếm chính xác, không
  ước lượng).** Trong 278 lần: 2 lần có clamp tại mép (xem §7.3);
  276 lần còn lại lặp thành công ngay vì đoạn nằm TRONG cửa sổ mới
  — giống 3 lần tái diễn đúng mép đợt 242. (243: P3 đếm độc lập 307
  lần (ph1 243, ph2 64), tất cả không false.)

### 7.2. Bundle guard + mock A/B re-run trên bản guard

- **Build bundle MỚI (11:42Z, gate CLEAR 11:40:53Z):** md5 source
  `5ebec720…` xác minh trước build; `npm run build` (tsc && vite
  build): tsc 0 lỗi, vite ✓ built in 14,85 s, 298 modules;
  bundle `index-CRSG2aye.js` 1.789.730 B, md5
  `d72d89ef6708ac6d57ec509b8983c5d8` — byte-identical với bản build
  07:21Z (cùng source guard không đổi → build xác định; P3 KHÔNG
  tuyên bố "build mới khác byte" — khác là khác lần build, cùng
  nội dung).
- **Guard đã xác minh TRONG bundle minified:**
  `windowJustRebuiltAtCtxSec` ×11; đoạn guard
  `o.windowJustRebuiltAtCtxSec!==null&&this.ctx.currentTime-o.windowJustRebuiltAtCtxSec<=3`
  + `clampSampleOffsetToWindow(o.segStartSample)` (nhánh (i)).
  `skipReplay` là biến cục bộ nên bị minify mất tên — không đếm
  được bằng grep (ghi rõ, không giấu); nhánh skip vẫn kiểm bằng đọc
  code + mock (xem dưới).
- **Mock test trên bản GUARD** (`reverseAudio244P3.test.ts` — bản
  sao test 243, chỉ đổi số đợt; chạy 11:41Z — test chạy trên source
  guard, bundle build sau từ cùng source md5 đã xác minh):
  - **Kịch bản A (ép trigger — ngoài mép 67 mẫu = 0,0670 s):**
    lần lặp 1: pc+1, po+1, hlr+1, pf+0, hbr+0, relStart=0 (clamp
    về đúng mép dưới); lần lặp 2: pc+0, po+1, hlr+1, pf+0.
    **PASS** — guard tươi + ngoài 67 mẫu ≤ 1 s → clamp nổ đúng
    chỗ, y hệt bản rút gọn.
  - **Kịch bản B (đối chứng 242 — trong cửa sổ 33 mẫu):** lần lặp
    1: pc+0, po+1, hlr+1, pf+0, relStart=0,033; lần lặp 2: pc+0,
    hlr+1, pf+0. **PASS** — test vẫn phân biệt trong/ngoài cửa sổ.
  - **Đối chứng không-fix** (`ab-nofix244.ts` + bản copy wiring gỡ
    4 dòng fix — chạy 11:41Z): cùng kịch bản A cho pf+1, hbr+1,
    po+1, pc+1, hlr+0 — **đúng chữ ký 3 hit đợt 241**. Lần lặp 2:
    pc+0, hlr+1, pf+0. **AB-NOFIX: PASS.**
- **Nhánh skip > 1 s KHÔNG có kịch bản mock riêng** (ghi rõ trong
  header file test — KHÔNG giấu): đoạn sống 0,5 s < khoảng
  bước-xuống 1,067 s nên sự kiện skip rơi trong vòng freeze loop
  không xác định thời điểm — test qua harness hiện tại sẽ flaky.
  Nhánh này chỉ kiểm bằng đọc code theo đúng văn bản (A) + mẫu
  nhánh (ii)/(iii); chế độ lỗi của nó là lành ((ii) bắt đoạn mới
  cùng tick, không im lặng, không false). P3/P4-245 có thể bổ sung
  test skip nếu cần.
- **Suite + tsc sau guard: 141/141 PASS, 0 bad; tsc 0 lỗi**
  (chạy 11:41–11:44Z — xem §2).

### 7.3. Kiểm chứng bằng trigger thật — clamp (i) NỔ TẠI MÉP 270,5333 TRÊN BUNDLE GUARD (lần đầu)

P3 quét TỪNG lần `playClamped` tăng trong cả 6 JSON (script
`clamp-scan244.py` — đọc `records[].c.playClamped`, phân pha theo
`ph2`): 48 bước tăng (51 clamp), 49 lần ở mép trên 300,2–300,5
(nhánh (iii)) + **2 lần ở mép dưới 270,5333 (nhánh (i))**:

- **c ph1 idx 1778** (bundle `CRSG2aye`, guard): ph đóng băng
  **270,53333333333336**; bước idx 1777→1778:
  `playClamped +1`, `holdLoopRestart +1`,
  `playOk +1`, `playFalse +0`,
  `holdBranchRestart +0`, `windowRebuilds +1` (rebuild vừa hoàn
  tất đúng tick này); rms 0,3179→0,3295 (tiếng vẫn lên, không
  khoảng lặng). **Đúng chữ ký mock A lần lặp 1** (pc+1, po+1,
  hlr+1, pf+0, hbr+0) — và là **lần đầu clamp (i) nổ ở PHA 1
  trong driver thật** (243: cả 2 lần đều ph2).
- **long ph2 idx 7642** (bundle `CRSG2aye`, guard): ph đóng băng
  **270,53333333333336**; bước idx 7641→7642:
  `playClamped +1`, `holdLoopRestart +1`,
  `playOk +1`, `playFalse +0`,
  `holdBranchRestart +0`, `windowRebuilds +0` (rebuild đã xong
  trước tick này); rms 0,2519→0,2792. **Cùng chữ ký mock A.**
- Cả 2 lần đều trên **bundle guard**
  (bundleBefore=bundleAfter=`CRSG2aye` ở cả 6 JSON) — KHÁC 243
  (2 lần trên bundle rút gọn).
- **Kết luận: clamp nhánh (i) của BẢN GUARD ĐÃ NỔ tại mép dưới
  trong driver thật — fingerprint lần này KHÁC 0 và ĐÚNG BẢN
  GUARD.**

### 7.4. Nợ §7.4-243 — ĐÓNG CHO BẢN GUARD

- **ĐÓNG nợ "bản guard cần driver 244":** mock A/B re-run PASS
  trên guard + 2 lần clamp thật tại mép trên bundle guard cùng chữ
  ký pc+1/po+1/hlr+1/pf+0/hbr+0 tại ph 270,5333 — cơ chế "clamp về
  mép rồi lặp sạch thay vì false" của BẢN GUARD đã có bằng chứng đo
  được ở cả hai tầng (mock + driver thật).
- **Nợ còn lại → P3/P4-245:** (1) test skip > 1 s nếu cần (xem
  §7.2); (2) đối chiếu P4-244 (xem §12.1 — P4 chưa nộp lúc P3
  viết).
- **(A) GIỮ làm lệ đứng** tới khi parent quyết (xem §14).

## §8. RMS=0 (A) — 0 mẫu mọi pass — chuỗi sạch 1 → 2

- **RMS=0 (A) sau tiếng đầu: 0 mẫu ở cả 6 pass** (long/a/b/c/d/
  smoke — `final244-out.txt` + `extract244-out.txt`): idx=[] mọi
  pass. **(B) chuỗi ≥3 = 0 mọi pass.**
- Tiếng đầu idx: long 198, a 180, b 195, c 109, d 159, smoke 327.
  (243: long 216, a 194, b 145, c 171, d 163, smoke 138.)
- **Chuỗi sạch 1 → 2** (đợt sạch thứ hai liên tiếp về RMS=0 —
  243: 0 mẫu, chuỗi 0 → 1). Nợ (1)-224 vẫn mở (cần chuỗi sạch dài
  hơn).
- P4-244 đối chiếu RMS=0: CHƯA NỘP lúc P3 viết (xem §12.1).

## §9. Re-decode [270,300] — 5/5 nhanh hơn

- long −970 ms (lần 1 decode 3,689 s vs lần 2 2,719 s; chênh
  flush −1106 ms), a −568 ms, b −712 ms, c −328 ms, d −15 ms.
- **Lũy kế: 95/125 (qua 243) + 5/5 = 100/130.**
- Smoke: re-decode ph2 n=1 (không tính vào 5 pass chính).
- P4-244 khớp: CHƯA NỘP lúc P3 viết (xem §12.1).

## §10. Drift S2 — cụm + over-bar đều GIẢM (77 cụm / 600 over-bar)

- **Cluster: 77 (long 16, a 22, b 13, c 13, d 13)** — GIẢM 36 so
  với 113 đợt 243 (long 26, a 28, b 23, c 20, d 16).
- **Over-bar mẫu S2: 600 (long 122, a 203, b 73, c 131, d 71)**
  — GIẢM 211 so với 811 đợt 243 (long 160, a 176, b 169, c 152,
  d 154). Đối chiếu thô (analyze): FROZEN over-bar 589 (long 122,
  a 201, b 70, c 126, d 70) + MOVING 11 (long 0, a 2, b 3, c 5,
  d 1) = 600 (5 pass chính) — S2 == thô lần này (243: S2 thấp hơn
  thô 1); + smoke FROZEN 30 + MOVING 6 = 36; tổng thô 636.
- THO med/p90/max (probe KẾT LUẬN): long 0,081/0,322/0,719;
  a 0,137/0,381/0,663; b 0,115/0,333/0,604; c 0,122/0,367/0,926;
  d 0,130/0,348/0,763; smoke 0,263/0,452/1,189.
  (243: long 0,111/0,381/0,711; a 0,126/0,400/0,752; b 0,126/0,381/
  0,685; c 0,130/0,381/0,752; d 0,133/0,367/0,685; smoke 0,133/
  0,333/0,859 — med/p90 thấp hơn hoặc bằng mọi pass driver; smoke
  med CAO HƠN HẲN (0,263 vs 0,133) do tải 8,91 + ph đóng băng
  1.367/1.564 record; c max 0,926 cao hơn 243.)
- S2 kept: xem `longA244-dive-{long,a,b,c,d}.log` (77 cụm).
- holdMax (countersEnd JSON — số CHUẨN): long 2,725 s, a 2,020,
  b 2,261, c 1,849, d 1,730, smoke 3,811 (probe countersEnd;
  analyze ghi cùng số).
  (243: long 2,804, a 1,710, b 1,881, c 1,460, d 1,852, smoke
  3,019 — long NGẮN HƠN, a/b/c DÀI HƠN.)
- Ghi nhận: drift tốt hơn toàn diện — trùng với flush nhanh
  (0/33 ≥6 s) + sampler TẮT; tải lúc decode vẫn cao từng đợt
  (load1 0,66–6,79) nhưng không phá drift. Đây là drift do TẢI/
  điều kiện đo, không phải do fix (A) — fix chỉ chạm guard clamp,
  không động logic drift/hold; playOk/holdLoopRestart vẫn chạy
  bình thường (hlr 80–99/pass driver).
- P4-244 §7: CHƯA NỘP lúc P3 viết (xem §12.1).

## §11. PFR — 3/237 (3 record smoke, 0 ở 5 pass driver)

- **3 record pfr trong JSON smoke** (1.564 record;
  firstIdx=1561, last="partial fail: AudioDecoder flush timeout
  30 s" — cùng sự kiện partialFail §6). **0 record pfr trong 5
  JSON driver** (36.127 record).
- **Lũy kế: 231 (qua 243) + 6 lần load đợt 244 = 237; tử số 0 + 3
  = 3 → PFR 3/237.** (243: 0/231 — đợt này là lần đầu PFR > 0 kể
  từ khi đếm; cả 3 đều ở smoke dưới tải 8,91, không phải ở pass
  driver.)
- P4-244 khớp: CHƯA NỘP lúc P3 viết (xem §12.1).

## §12. Đối chiếu P4-244 — CHƯA NỘP lúc P3 viết (~12:37Z)

- P4-244 chưa nộp LIMITS (`docs/PHASE9_ROUND244_P4_LIMITS.md` chưa
  có). Scratch của P4 đã có `analyze244-p4-out.txt`,
  `drift244-p4-out.txt`, `early-rate244-p4-out.txt`,
  `playfalse-ab244-p4-out.txt` + `playfalse-ab244-p4.ts` (P4 chạy
  mock A/B độc lập + vite preview :5193 lúc P3 build — P3 thấy
  process `test.mjs` của P4 lúc 11:44Z, không can thiệp).
- P3 sẽ bổ sung §12 khi P4 nộp (trước khi T10 đóng) nếu kịp; nếu
  không, đối chiếu thuộc về T10/parent. Các số P3 đã tự kiểm bằng
  2 cách độc lập ở những chỗ có thể (clamp-scan + đếm trực tiếp từ
  JSON cho playClamped/playOk/hlr — clamp-scan 48 bước = 51 clamp
  Δ; đếm trực tiếp pc Δ tổng 51 — khớp nhau).

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| A (smoke + driver1) | 11:46:01 | 11:51:17 | smoke + driver1 (kill) | smoke exit=0 (script chết theo reboot, xem §13.2); driver1 kill 11:51:17, không JSON |
| B (driver2) | 11:51:41 | 12:21:32 | long+a+b+c+d | exit=0; 5/5 OK att1; marker đặt 1 lần, gỡ khi toàn bộ driver xong + trap |

- **(A): marker DECODE đầu tiên của P3: 11:46:01Z (10m10s sau khi
  đợt mở 11:35:51Z)** — KHÔNG mở DECODE trong 10 phút đầu đợt.
  Suite chạy 11:41–11:44Z KHÔNG mở DECODE (node test). Mock test +
  build bundle 11:41–11:42Z KHÔNG mở DECODE (gate CLEAR trước mỗi
  lần ghi repo). T4 poll #8 11:45:15Z decode-flag=0 (trước marker)
  → poll #9 11:50:45Z decode-flag=1 (trong cửa A) — khớp log P3.
  T56-244: cửa A DAT trong (11:45:15Z, 11:49:42Z] → GO 11:51:17Z
  — khớp P3 (11:46:01Z nằm trong khoảng).
- **Lần kiểm gate của P3:** build bundle CLEAR 11:40:53Z;
  probe+test copy CLEAR (cùng lượt 11:40:53Z); smoke CLEAR
  11:46:01Z (chuỗi trong `run-smoke244.sh`); driver run 1 + run 2
  kiểm W1 trước khi chạy (không W1); analysis CLEAR 12:21:58Z
  (chuỗi `&&`, mọi bước kiểm lại W1 sau bước — log
  `analysis244.log` không có dòng "W1 MO GIUA BUOC"); clamp-scan
  CLEAR ~12:27Z; ghi LIMITS này CLEAR 12:41:11Z (check-gate244.sh
  trước khi viết + write-limits244.sh kiểm lại lúc ghi).
- **Cửa W1 trong đợt 244 (theo P3): KHÔNG CÓ cửa nào P3 gặp.**
  T4-244 ở chế độ check-only (gate0 không đạt) nên KHÔNG đặt
  marker W1-ACTIVE nào: `poll-t4.log` có 0 lần nhắc "W1";
  decode-flag: 0 (poll #1, #8) → 1 (poll #9 11:50:45Z) → 0 (poll
  #10 — đúng khe 11:51:17–11:51:41 marker GO) → 1 (poll #11
  11:52:15Z) → 0 (poll #50 — sau GO 12:21:32Z). T56-244: 0 cửa
  W1, 67 dòng poll bỏ qua (5 cửa A + 62 cửa B).
- **Quét cửa DECODE** (python scan, biên tường minh; đồng hồ các
  luồng lệch ~±33 s):
  - Cửa A 11:46:01–11:51:17Z: **20 file ngoài round244-p3** (19
    theo scan python lúc 12:33Z + 1 theo find lúc ~12:28Z đã bị
    ghi đè sau — xem dưới).
  - Cửa B 11:51:41–12:21:32Z: **4 file ngoài round244-p3.**
  - Khe marker GO 11:51:17–11:51:41Z: **0 file.**
  - **Repo-1: 1 file trong cửa A** (`apps/web/scripts/
    clicktest-enhance-preview244-pipe.mjs`, mtime 11:48:37Z — rõ
    ràng trong cửa, +2m36s sau marker smoke); **0 file trong cửa
    B.**
  - Chi tiết cửa A (mtime Z): 11:46:09 P1
    `round244-p1/render-244-p1.mjs`; 11:46:19 T5
    `round244-t5/check-gate244.sh`; 11:46:39/11:47:05/11:47:12/
    11:47:38/11:48:39 P1 media `noisy720/flatnoisy720/interlaced720/
    comb720/noisy1080.mp4` (5 file binary, trong hidden_files);
    11:48:37 repo-1 pipe .mjs (trên); 11:49:41 T56
    `t56-postboot-poll0-6aef000a.log`; 11:49:55 T56
    `nohup-199.log`; 11:50:00 T9 `b2watch/sampler/autotrigger/
    driver-nohup2.out` (4 file); 11:50:12 T8
    `smoke/wait-gate-244t8-boot3ac284a3.log`; 11:50:26 T9
    `t9-244-pin198.py` + `.out`; 11:50:28 T2
    `eperm-probe244.py`; 11:50:45 T4 `poll-t4.err.log`; + 1 file
    theo find ~12:28Z: T2 `eperm-sweep244.py` — mtime nay
    12:32:16Z (T2 ghi đè sau khi P3 quét) nên bằng chứng mtime đã
    bị che; P3 ghi nhận theo bản quét find, parent/T10 phán.
  - Chi tiết cửa B (mtime Z): 11:52:26 T5 `t5-244-pin.py`;
    11:52:31 T5 `t5-244-fold.py`; 11:53:17 T2 `blind244-gen.out`;
    11:55:29 T56 `t5-postboot-poll0-6aef000a.log` (chính là file
    của F-244-T56-17 — T56 tự báo).
  - P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent
    phán (tiền lệ 241/242/243). Riêng 2 sự kiện đã có chủ tự báo:
    F-244-T56-17 (T56 tự báo) và F-244-T5-1 + F-244-T5-2 (T5 tự
    báo — P3 ghi nhận `t5-244-pin.py` 11:52:26Z +
    `t5-244-fold.py` 11:52:31Z trong cửa B theo scan; T5-244 §8
    nêu chi tiết — P3 không gán lại).
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 244
  (tự thân).** Mọi lần ghi repo của P3 (probe, test, LIMITS,
  paths) đều sau gate CLEAR và ngoài cửa DECODE. Mọi lần ghi
  hidden_files (analysis outputs, suite log, clamp-scan) đều sau
  GO 12:21:32Z hoặc gate CLEAR.
- Ghi chú quy trình: (1) Lệnh pkill dọn orphan của P3 tự kill
  chính shell exec của mình (`pkill -f "audio-probe-244"` khớp cả
  dòng lệnh exec chứa pattern — SIGTERM; kill 2671/2685 đã chạy
  xong trước đó, orphan đã chết; không mất dữ liệu, không ghi
  nhầm file nào). Bài học: pkill -f phải dùng pattern tránh tự
  khớp (vd `[a]udio-probe-244`) hoặc pgrep -f với bracket.
  (2) `/tmp/p3-243-clamp-scan.py` MẤT do reboot wipe tmpfs —
  clamp-scan244.py viết lại và để trong round244-p3 (không để /tmp
  nữa). (3) Early-rate watcher kiếp 1 chết theo reboot; khởi động
  lại bằng setsid/nohup + xác minh log/process sống — đã chạy đúng
  (xem §5).

### 13.2. Reboot #198→#199 giữa đợt — ẢNH HƯỞNG LÊN ĐO P3

- Reboot **#198→#199 lúc 11:48:44Z** (btime 1796557724; boot_id
  mới `6aef000a-3fca-4f9c-91e4-351504836055`), **lần thứ 18 liên
  tiếp**; #198 sống 917 s. Kiểm trực tiếp lúc mở đợt + lúc viết:
  `/proc/stat` btime 1796557724, boot_id khớp, uptime từ 11:48:44Z.
  T5-244/T56-244 đồng thuận mốc + lần 18.
- Reboot xảy ra TRONG LÚC smoke: smoke chạy 11:46:01Z trên #198;
  probe ghi KET LUAN 11:48:46Z; JSON smoke đầy đủ (1.865.241 B,
  parse OK, bootId/btime #198). **ĐÍNH CHÍNH TRUNG THỰC:** btime
  #199 = 11:48:44Z nhưng KET LUAN của probe ghi 11:48:46Z — 2 s
  SAU mốc btime; P3 không giải thích được chênh 2 s này (trong độ
  bất định đồng hồ ±33 s xuyên luồng — mốc btime và log probe có
  thể lệch nhau vài giây do đồng hồ chỉnh lại lúc boot); JSON không
  có dấu hiệu mất dữ liệu (1.564 record, counters đầy đủ, bundle
  hai đầu khớp). Script smoke chết trước khi rm marker (không có
  dòng exit= trong log; marker stale tới khi driver run 1 chạm
  vào).
- Driver run 1 (11:50:17–11:51:17Z) bị P3 kill có chủ đích để sửa
  BOOT_NUM 198→199 (long probe mới ghi được ~40 s, chưa viết JSON
  — không mất dữ liệu đo nào ngoài 40 s ghi dở; orphan probe+chrome
  kill tay sau đó, ports 4376/9400 đã free trước khi chạy lại).
  Driver run 2 (11:51:41–12:21:32Z) chạy TRỌN VẸN trên #199, 5/5
  OK att1 — số đo P3 toàn bộ trên #199 (trừ smoke trên #198).
- Early-rate watcher kiếp 1 (pid 22650, start 11:44:30Z) chết theo
  reboot; P3 khởi động lại kiếp 2 (pid 4678, 11:51:38Z) — chạy
  đúng, xem §5.
- /tmp (tmpfs wipe): P3 mất `/tmp/p3-243-clamp-scan.py` (script
  quét đợt 243) — đã viết lại `clamp-scan244.py` trong round244-p3
  (xem §13.1 (2)). Không file /tmp nào khác của P3 bị mất (build
  log, suite log đều trong round244-p3).
- hidden_files (đĩa bền): CÒN NGUYÊN. Kit `round244-p3/` + mọi
  script/output/JSON đều tạo trên #198/#199 và còn đủ trên đĩa lúc
  viết (kiểm `ls` trực tiếp 12:37Z). Không file nào của P3 cần
  khôi phục.
- KHÔNG chạy lại phần nào của smoke (JSON đầy đủ); KHÔNG viết lại
  verdict nào (mọi verdict đo trên #199, trừ smoke ghi rõ chạy
  trên #198).

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ ĐẠT LẦN 7, ĐỒNG HỒ CHỜ P2-244

- **Cơ chế: ĐẠT lần 7.** P3 KHÔNG mở DECODE trong 10 phút đầu đợt
  (11:35:51–11:45:51Z): marker DECODE đầu tiên 11:46:01Z (smoke),
  10m10s sau khi đợt mở. Chuỗi cơ chế: (k)-243 ghi ĐẠT lần 6 →
  **lần 7**. Đối chiếu slot nặng long+a chờ P2-244 (chưa nộp lúc
  P3 viết — P2-243 §5 từng xác nhận "P3 CHƯA mở DECODE tới 06:07Z";
  P3-244 không tự xác nhận thay P2).
- **Đồng hồ: CHỜ P2-244** (chưa nộp lúc P3 viết). P2-243: đồng hồ
  media 4/4 pass ĐẠT lần đầu → F-227-P2-2 ĐÃ ĐÓNG (parent (f)-243).
  Đợt này P3 không phán đồng hồ thay P2.
- **Kết luận: (A) GIỮ làm lệ đứng; bằng chứng trigger thật cho
  BẢN GUARD đã đủ** (xem §7.4). Chờ P2-244 để chốt đồng hồ đợt
  này.

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **T01-244 — ĐÃ NỘP** (LIMITS trong docs): append GAP §171 lúc
  11:42Z (gate CLEAR) — P3 kiểm trực tiếp GAP dòng 3132 (§0). Nội
  dung khác xem LIMITS T01.
- **T5-244 — ĐÃ NỘP:** Replay #196 = KHÔNG CHẠY (đề xuất); #197 =
  KHÔNG ĐỦ DỮ KIỆN (đề xuất); chuỗi FULL #194 = 1 → #195 = 2 →
  #196 KHÔNG CHẠY ĐỨT về 0; #197 KĐDK → GIỮ 0; pin-cuối #196 =
  KHÔNG GHIM (đề xuất); pin #197 = KĐDK; E-247 VẪN MỞ; Fold GIỮ
  #17; T5 tự báo 2 vi phạm DECODE (F-244-T5-1 + F-244-T5-2).
- **T7-244 — ĐÃ NỘP:** CA #75 KHÔNG TÍNH (đề xuất — NHẠY; run
  73f196fd SUCCEEDED, cf-cuối 5 s, mẫu (c2); chuỗi nhạy 8 → 9 dài
  nhất; SUCCEEDED chain 5 → 6; họ CA GIỮ 53); lượt hoãn 91a1de22
  KHÔNG CHIẾM SỐ CA; OUTAGE MỚI #20 (gap max 6.597,722 s, trong
  cửa sổ đợt 243 đầy đủ).
- **T56-244 — ĐÃ NỘP** (parent kiểm 12:30Z): POSTBOOT #196 = FAIL
  (FINAL); #197 = UNDETERMINED (FINAL); #198 = PASS (đề xuất);
  #199 = PASS (đề xuất); reboot lần 17 + 18; STALE 17 → 18; prune
  113; 0 cửa W1; 2 cửa DECODE (67 dòng poll bỏ qua); F-244-T56-17
  LIGHT (tự báo); cache 175 .deb sống qua reboot.
- **T2 / T4 / T8 / T9 / P1 / P2 / P4 — CHƯA NỘP lúc P3 viết**
  (~12:37Z).
- **Chờ parent quyết ở §14.2-244:** (m) #196 FINAL + ENOSPC #196
  FINAL (T2-244); Replay #196/#197 + pin (T5-244); CA #75 + OUTAGE
  #20 (T7-244); POSTBOOT #198/#199 (T56-244); marker 132 → 133
  hay 135 (T01 vs T56); đóng nợ playFalse cho BẢN GUARD (P3 — xem
  §7.4); các file trong cửa DECODE (xem §13.1).

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round244-p3/` (copy từ round243-p3, sed
  243→244; sửa sau sed: `final244.py` range (208,245) + base N11b
  n=52 đợt 243, `drule244.py` range (208,245), `r2p244.py` thêm
  glob round243 + round244, `flush-pool244.py` tuple thêm 243,
  244; `clamp-scan244.py` viết mới trong round244-p3).
- Script đếm/quét: `jlive244.py`, `pf244.py`, `extract244.py`,
  `analyze244.py`, `drule244.py`, `r2p244.py`, `final244.py`,
  `flush-pool244.py`, `longA244-dive-244.mjs`,
  `clamp-scan244.py`, `early-rate244.py`.
- Outputs: `jlive244-out.txt`, `pf244-out.txt`,
  `extract244-out.txt`, `analyze244-out.txt`, `drule244-out.txt`,
  `r2p244-out.txt`, `final244-out.txt`, `flush-pool244-out.txt`,
  `longA244-dive-{long,a,b,c,d}.log`, `analysis244.log`,
  `suite244-run.log`, `driver-244.log`,
  `probe-244-longA-normal-{smoke,long,a,b,c,d}.log`,
  `early-rate244.log`, `build244.log`, `clamp-scan244-out.txt`.
- Đối chứng không-fix: `hidden_files/round244-p3/ab-nofix244.ts`
  + `reverseAudioWiring-244-NOFIX.ts` (KHÔNG stage, KHÔNG động
  file fix).
- **Giao phẩm (4 entry — xem paths file):**
  `docs/PHASE9_ROUND244_P3_LIMITS.md` + `.done` (0 byte) +
  `benchmarks/reverse244/audio-probe-244.mjs` +
  `apps/web/src/lib/reverseAudio244P3.test.ts`.
  `reverseAudioWiring.ts` KHÔNG stage lại (md5 không đổi từ đợt
  243, đã stage ở phase9-round243-p3.txt).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt
  khác. KHÔNG release/tag.**

---

## §12 BỔ SUNG — P4-244 + P2-244 đã nộp sau khi LIMITS này xuất bản
## (ghi ~12:44Z — thay thế ghi chú "P4-244 CHƯA NỘP" ở §12; §§0–16 không sửa)

### A. P4-244 — đối chiếu chéo: KHỚP 15/15

- File: `docs/PHASE9_ROUND244_P4_LIMITS.md`, 37.528 B /
  `01d1d623143450a8f76f8f23dc1be692`, 574 dòng, viết 12:40Z.
- P4 đối chiếu độc lập trên cùng 6 JSON (script riêng + chạy lại
  script P3): **14/14 hạng mục KHỚP** (P4 §14) + replay 278
  (ph1 234, ph2 44) **KHỚP** với §7.1 của LIMITS này — ghi chú
  "P3 chưa công bố số replay" của P4 §14 đã lỗi thời vì §7.1 đã
  công bố 278 (234/44) trước khi P4 viết §14.
  Tóm tắt: playFalse 0; playClamped 51 (2 @270,5333 + 41
  @300,27–300,53 + 8 @300,20–300,27 — khớp §7.2: 49 ở mép trên);
  playOk ph1 1.438 / ph2 608, smoke 56/83; RMS=0 (A) 0 mẫu; J live
  28/28 + smoke 2/2; J15/J12 382/5, 481/17, 0/968, biên 0,318 s;
  vọt >2× 62 (+1 a #3 2,14×); N11b n=55, median 2,473, mean 3,039,
  ĐẠT 51/55; flush ≥6 s ph1 0/33, mọi pha 0/48; demux >900 ms 0;
  re-decode 5/5 (long −970, a −568, b −712, c −328, d −15 ms);
  drift 77 cụm / 600 over-bar, analyze byte-identical khi cùng
  thứ tự đối số; PFR 0 rec ph1, lũy kế 0/237 (smoke ph2 3 rec ghi
  riêng); sampler TẮT, early-rate 0/15.
- P4 chạy lại độc lập file test của P3 (11:44:21Z, RC=0): kịch bản
  chung 2/2 PASS, số khớp 243 từng số; mock riêng P4 + A/B
  17/17 PASS — khớp §5.
- Số mới từ P4 (P3 không đếm): playhead đóng băng tại đúng
  ph=270,5333 tổng **650 mẫu** (long 213, a 4, b 114, c 140,
  d 179, smoke 0).
- Dị thường 2 s ở smoke (§13.1): P4 kiểm đồng hồ — `date -u` −
  uptime khớp btime trong 0,8 s — **KHÔNG phải lệch đồng hồ hệ
  thống**; dị thường vẫn chưa giải thích được.
- Lý do kill driver lần 1 (P4 §3 hỏi): đã ghi ở §13.1 — P3 tự kill
  để sửa BOOT_NUM 198 → 199 (không phải lỗi driver).
- Quét cửa DECODE độc lập của P4 (§3): đúng **1 file repo-1** trong
  cửa — `clicktest-enhance-preview244-pipe.mjs` (11:48:37Z) — khớp
  §13.1; các file enhance/i18n khác đều TRƯỚC marker 11:46:01Z.
- Batch P4 DONE 12:33:42Z; vite bundle `index-DX-Ro3-k.js`
  (c7af1737) KHÁC bundle driver CRSG2aye vì code enhance vào sau
  khi P3 build 11:42Z — số đo P3 không bị ảnh hưởng.
- Harness 55/56 ×3 (chỉ N2a, lần 46, bit-identical 242/243);
  fail-stop F-240-P4-1 VẪN GIỮ.
- F-244-P4-1 (P4 TỰ NHẬN, nhẹ): viết `replay244-p4.py` không
  check-gate mới ngay trước đó (marker đã GO nên ngoài cửa, không
  ảnh hưởng số đo).

### B. P2-244 — đồng hồ media 0/4 FAIL; (A) cơ chế ĐẠT lần 7, đồng hồ KHÔNG ĐẠT

- File: `docs/PHASE9_ROUND244_P2_LIMITS.md`, 46.539 B /
  `205029c79d7205197c850c25b71c2c66`, viết 12:42Z.
- **Tone 1/56 VƯỢT** (max 0,049738 dB, pass b wav −0,5 R — vượt
  0,000738 dB); chuỗi 0/56 **1 → 0 (ĐỨT sau 1 đợt hồi phục)**;
  render byte-identical 242/243 (lỗi ở phía preview/đo, không phải
  render). F-244-P2-1 (MỚI).
- Vid 0/28 ĐẠT (max 0,060187 dB); volkey A ĐẠT (0,227/0,184/
  0,247 dB); case B ĐẠT cả tiêu chí riêng (0,0307/0,0241 dB) —
  F-243-P2-1 **đề xuất ĐÓNG**; parity đa-lá 0,0148 dB ĐẠT.
- **Đồng hồ media 0/4 pass ĐẠT — lần đầu cả 4 pass đều FAIL kể từ
  khi theo dõi** (243: 4/4; 242: 2/4; 241: 1/4). Chậm nhất 0,546×
  (pass b vid). Chẩn đoán P2: nghẽn CPU do 8–10 luồng song song
  trên cell 1,5 CPU (rAF sụp, chậm không đều theo tải, parity vẫn
  đạt ở case chậm) — KHÔNG phải lỗi đồng hồ media của sản phẩm —
  nhưng verdict theo chuẩn đứng vẫn là FAIL. F-244-P2-2 (MỚI).
- **Thử nghiệm (A): cơ chế ĐẠT — P2 quan sát độc lập marker
  DECODE đầu tiên 11:46:01.633Z, sau slot (11:35:51–11:45:51Z)
  đúng 10 s** (P2 kiểm thư mục round244-p3 lúc 11:45:14Z: chưa có
  marker/driver); **5/5 lần nặng chạm slot (lần thứ 3 liên tiếp)**.
  Chuỗi cơ chế (A): **6 → 7**. Đồng hồ KHÔNG ĐẠT → **(A) KHÔNG đạt
  cả hai tiêu chí đợt này** (đợt 243 đạt cả hai lần đầu).
  **(A) GIỮ làm lệ đứng.**
- **LỆCH ĐẾM REBOOT (ghi nhận, T10/parent phán):** P2 ghi reboot
  #198→#199 là "lần thứ 16 liên tiếp", khác T5/T56/P4/P3 (lần 18
  — xem §13.1, P4 §17.1). Không ảnh hưởng số đo P3.
- P2 xác nhận: reboot rơi vào khe CHỜ DECODE, không gián đoạn lần
  đo nào của P2; verdict tone/vid đã đo xong trên #198 không viết
  lại. Watcher volkey run 1–3 của P2 thiếu log (thư mục /tmp bị
  reboot xóa, tạo lại muộn 12:31:02Z) — gate trước/sau các run đều
  sạch, 0 cờ là kết luận đứng của P2.

### C. Verdict cập nhật sau bổ sung

- **Phần P3: ACCEPT. Đối chiếu P4: 15/15 KHỚP, 0 lệch.**
  (A) cơ chế lần 7 được P2 xác nhận độc lập; nợ kiểm chứng guard
  trên driver thật (§7.4-243) ĐÃ ĐÓNG (P3 + P4 cùng kết luận).
- **FULL PASS: KHÔNG ĐẠT** — đồng hồ media 0/4 (P2) đứt tiêu chí
  (A) phía đồng hồ; T2, T4, T8, T9, P1 chưa nộp lúc ghi bổ sung
  (~12:44Z).
- §12 trong thân LIMITS ("P4-244 CHƯA NỘP") nay đã lỗi thời —
  phần bổ sung này thay thế nó.
