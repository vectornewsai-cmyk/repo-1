# PHASE9 ROUND 245 — P3 LIMITS (J live / J15 / N11b / playFalse GUARD (A) chạy DRIVER THẬT + RMS=0 (A) / PFR / re-decode / sampler v2)

Đợt 245 = đợt thứ 53 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 17:35:51Z 06/12/2026 (00:35:51 +07 07/12). Hạn cờ
~19:35Z, hạn cứng 20:35:51Z 06/12/2026 (03:35:51 +07 07/12). KHÔNG PUSH.

**Nhiệm vụ đợt này:** (1) kiểm chứng tiếp bản guard (A) trên driver thật
đợt 245 (bundle đợt này); (2) nợ P3/P4-245: test skip > 1 s nếu cần
(xem §7.4-244); (3) đo lại J live / J15 / N11b / labellag + lag5 / PFR
trên bundle đợt này, đối chiếu P4. Kết quả: **guard KHÔNG có clamp
(i) nào tại mép 270,5333 đợt này (0 lần — khác 243/244: 2 lần mỗi đợt)
nhưng 304 lần replay tại ph ≤270,6 đều lặp sạch, playFalse 0**;
**kịch bản C mới CHỨNG MINH nhánh skip > 1 s KHÔNG THỂ NỔ qua đường
hold trong hình học thật** (xem §7.2); **sampler v2 BẬT LẦN ĐẦU**
(early-rate 52,4% > 15%); flush ≥6 s XẤU HẲN (20/41 ph1) + drift
XẤU HƠN (117 cụm / 763 over-bar) dưới tải cao + sampler.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Aggregate-244 bản parent THẬT: 83.498 B / `c957e9a6`, 203 dòng, 17
  bullet (a)–(q)** — P3 đọc trực tiếp lúc mở đợt + lúc viết; **§14.2-244
  ĐÃ BỊ ĐIỀN SẴN bởi lượt cron 21:35 +07 (PRE-FILL #39), KHÔNG phải
  đợt sạch; đợt sạch GIỮ 27; tổng điền sẵn 38 → 39; (q) parent-244 =
  23 → T10-245 = 24.** Quyết parent liên quan trực tiếp P3: (b) J live
  / J15 / N11b / PFR / re-decode; (m) guard (A) chạy driver thật →
  P3/P4-245 + test skip > 1 s; (A) GIỮ làm lệ đứng; F-227-P2-2 GIỮ
  ĐÓNG.
- **GAP lúc P3 viết: §172 đã append** — T01-245 append 17:47Z (gate
  CLEAR) theo §14.2-244 bản parent (xem LIMITS T01-245, 17:47Z).
- **Boot lúc mở đợt: #201** (btime 1796571775 = 15:42:55Z, boot_id
  `70780d92-49ec-4411-be1d-831df3d21f8e` — P3 kiểm trực tiếp 17:40Z;
  T01-245 survey 12/12 KHỚP độc lập, reboot #200→#201 = lần thứ 20).
  **REBOOT #201→#202 lúc 18:01:13Z** (btime mới 1796580073, boot_id mới
  `f6fe816f-46ce-4866-aac0-bc56da76f2fa`), **lần thứ 21 liên tiếp**,
  KHÔNG lên kế hoạch; **#201 sống 8.298 s** (15:42:55Z → 18:01:13Z).
  Reboot xảy ra GIỮA ĐỢT, đúng lúc smoke vừa xong (KET LUAN smoke
  18:01:13Z — cùng giây với btime mới; xem §13.2). **Smoke chạy trên
  #201 (JSON ghi boot num 201, btime 1796571775); mọi đo driver chạy
  trên #202 (JSON ghi boot num 202, btime 1796580073).** Số boot #202 =
  kế tiếp sau #201 theo chuỗi survey T01 (không có boot trung gian:
  #201 chết 18:01:13Z = đúng lúc #202 bắt đầu); T01-245 chưa khảo sát
  #202 (nộp cờ 17:47Z, TRƯỚC reboot — xem §15).
- **FIX (A) bản guard KHÔNG ĐỔI từ đợt 243** (md5
  `5ebec720ac1cd1100f817d99a201294a` — kiểm lại trên đĩa lúc mở đợt
  17:40Z + ngay trước build lần 1 (~17:51Z) + trước build lần 2
  (17:57Z), không đổi): guard freshness ≤3 s + gate khoảng cách ≤1 s +
  nhánh skip > 1 s tại `reverseAudioWiring.ts:587–622`.
- **Bundle: 1 bundle duy nhất cả đợt — `index-CM0QArU3.js`** (md5
  `383f5ef7e8ca85e91b1ac05c23b716a4`, 1.794.448 B,
  `windowJustRebuiltAtCtxSec` ×11, `clampSampleOffsetToWindow` ×4 →
  chứa guard; bundleBefore = bundleAfter = `index-CM0QArU3.js` ở cả 6
  pass). Build lần 1 ~17:51Z FAIL tsc (file P1-245 mới,
  `stabilizePreview245P1.test.ts(27,3)` TS6133 — P1 đang sửa, P1 sửa
  xong 17:52Z, KHÔNG phải lỗi của P3, P3 KHÔNG sửa file P1); build
  lần 2 17:57Z (`npm run build`: tsc 0 lỗi + vite build ✓ 31,90 s).
  Guard đã xác minh TRONG bundle minified (xem §7.2).

## §1. Verdict — CHẤP NHẬN; FULL PASS: CHƯA QUYẾT (chờ T8/P4/P2)

| # | Hạng mục | Kết quả đợt 245 | Ghi chú |
|---|---|---|---|
| 1 | playFalse fix (A) — bản GUARD chạy driver thật | **0 clamp (i) tại mép 270,5333; 304 lần replay tại ph ≤270,6 đều lặp sạch; mock A/B re-run PASS + kịch bản C mới PASS** — guard vẫn đứng (§7) | Khác 243/244 (2 clamp (i)/đợt); 0 clamp (i) KHÔNG phải guard hỏng (xem §7.3) |
| 2 | playFalse sau fix | **0 hit mọi pass/pha** (12 ô + smoke) — tổng GIỮ 13 | §7.1 |
| 3 | J live ph1 | **36/36 rebuild, 0 trượt + smoke 2/2** — ĐẠT (§2) | Nhiều hơn 244 (28) vì long 14 rebuild |
| 4 | J15 / J12 | **0/1004, biên 0,318 s KHÔNG ĐỔI (đợt thứ 10)**; J15>15 s: 410, phân biệt thật 5; J12>12 s: 512, phân biệt thật 18 (§3) | Pool 968 → 1004 |
| 5 | N11b | **n 55 → 56, median 2,473 → 2,474 s, ĐẠT 52/56** (chỉ a-245 mới đủ điều kiện) (§4) | b/c/d không tính (loadPreClick >1,2) |
| 6 | RMS=0 (A) | **0 mẫu ở 5 pass driver; smoke 2 mẫu idx 514–515** — chuỗi sạch toàn-6-pass 2 → 0 (ĐỨT); chuỗi sạch 5 pass driver 2 → 3 (§8) | Xem §8 để phân biệt 2 chuỗi |
| 7 | PFR | **0/243** — 0 record pfr ở cả 6 pass (§11) | Lệ pha-1-only (parent (k)-244) |
| 8 | Re-decode [270,300] | **4/5 nhanh hơn** (b CHẬM HƠN +1.789 ms — lần đầu), lũy kế 100/130 → 104/135 (§9) | b là lần re-decode chậm đầu tiên |
| 9 | Drift S2 | **117 cụm / 763 over-bar** — XẤU HƠN 244 (77/600) (§10) | Tải cao + sampler |
| 10 | Flush ≥6 s | **ph1 20/41, mọi pha 29/60** — XẤU HẲN 244 (0/33, 0/48) (§6) | Sampler v2 BẬT lần đầu |
| 11 | Sampler v2 | **BẬT cho b/c/d** (early-rate 11/21 = 52,4% > 15%) — chuỗi BẬT 0 → 1 (§5) | Lần đầu sampler chạy |
| 12 | Thử nghiệm (A) | **cơ chế ĐẠT lần 8**; đồng hồ CHỜ P2-245 (§14) | Marker DECODE đầu 17:59:05Z (+23m14s) |
| 13 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (tự thân); 47 file ngoài round245-p3 trong cửa DECODE — ghi nhận, parent phán (§13) | Repo-1: 0 file trong cửa (theo phạm vi quét) |
| 14 | Boot / reboot | **Reboot #201→#202 18:01:13Z, lần 21 liên tiếp**; smoke trên #201, driver trên #202, không gián đoạn đo (§13.2) | #201 sống 8.298 s |

**FULL PASS: CHƯA QUYẾT** — T8-245/P4-245/P2-245 chưa nộp lúc P3 viết
(~19:15Z) nên P3 không phán thay; phần đo của P3: J live / J15 / N11b /
playFalse đều ĐẠT, nhưng flush + drift + re-decode (b) xấu hơn đợt 244
rõ rệt (dưới tải cao + sampler lần đầu chạy).

## §2. J live (rebuild ph1) — 36/36, 0 trượt

- **Suite: tsc 0 lỗi (qua build lần 2); 142/142 PASS, 0 bad, exit=0**
  (18 file, chạy 17:58–18:01Z — xem `suite245-run.log`; 244: 141/141 —
  +1 vì `reverseAudio245P3.test.ts` nay có 3 test thay vì 2, xem §7.2).
- **Smoke 1/1, exit=0** (17:59:05–18:01:13Z — script bị reboot giết
  trước lệnh rm marker, xem §13.2): decode đầu ph1 18,473 s
  (loadPreClick 16,12 — tải cực nặng); rebuild ph1 n=2 (6,815 s +
  6,825 s, preload 25 s → 0 trượt); re-decode ph2 n=1 (12,112 s);
  playFalse 0/0; playOk 66/95; bundle `CM0QArU3` cả hai đầu;
  `playClamped` 0; partialFail=0; holdLoopRestart 21; holdBranchRestart 0.
- **Driver run 2 `run-all245.sh` (BOOT_NUM=202,
  18:04:41–18:55:45Z):** 5 pass đều OK ngay attempt 1, exit=0,
  không chạy lại. Marker DECODE đặt 1 lần lúc driver khởi động
  (run 2), gỡ khi toàn bộ driver xong + trap. Tải máy lúc driver mở
  (run 2): load 6,18/3,38/1,35; lúc kết thúc: 3,56/3,89/2,81.
  (Run 1 bị P3 kill 18:03:50Z để sửa BOOT_NUM 201→202 — xem §13.2.)

| Pass | Rebuild ph1 | Decode đầu (s) | Decode ph1 max (s) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 14/14 | 9,807 | 12,210 (#6) | 8,221 s |
| a | 5/5 | 3,958 | 7,921 (#3) | 7,079 s |
| b | 5/5 | 2,807 | 8,538 (#4) | 7,231 s |
| c | 6/6 | 5,933 | 9,980 (#1) | 6,007 s |
| d | 6/6 | 4,527 | 9,014 (#2) | 7,412 s |

- **Tổng 36/36 rebuild ph1, 0 trượt; smoke 2/2 rebuild ph1.**
  (244: 28/28 — đợt này nhiều hơn 8 vì long 14 rebuild thay vì 8
  và c/d 6 thay vì 5: decode ph1 chậm hơn hẳn (long đều ~5,8–12,2 s)
  nên preload 15–25 s quay vòng nhiều lần hơn trong 150 s ghi.)
- Decode ph1: long đều 3,322–12,210 s; a/b/c/d 2,733–9,980 s. Tải máy
  cao suốt driver (load1 lúc decode 0,30–6,79; lúc click a/b/c/d
  0,65–5,09) nhưng preload 15–25 s vẫn đủ mọi rebuild (biên hẹp nhất
  6,007 s).
- Chờ poll tải giữa các pass: long OK 18:10:26 → a launch ~18:12;
  a OK 18:18:16 → b ~18:19; b OK 18:23:37 → c ~18:24; c OK 18:29:01
  → d ~18:35 (chờ tải lâu nhất); d OK 18:55:45 (xem `driver-245.log`).

## §3. J15 — 0/1004, biên 0,318 s KHÔNG ĐỔI (đợt thứ 10 liên tiếp)

- **J15: trượt 0/1004; preload trung bình 17,94 s; kích hoạt nhanh-3x
  0/1004 (0,0%); biên nhỏ nhất khi ĐỦ 0,318 s; trượt: [].**
  (244: 0/968, cùng biên 0,318 s.)
- **J15>15 s: 410 rebuild** (244: 382 → +28); **phân biệt thật
  (decode-sau >15 s): 5 — KHÔNG ĐỔI.**
- **J12>12 s: 512 rebuild** (244: 481 → +31); **phân biệt thật
  (decode-sau >12 s): 18 — +1 so với 244.** Trong đợt 245 chỉ có
  ĐÚNG 1 decode rebuild >12 s (long rebuild #6, 12,210 s) nên +1 này
  ứng với rebuild đó (P3 nêu ứng viên, không phán thay T10).
- **MISS MỚI đợt 245: 0** — cả 36 rebuild đợt này đều ĐỦ cả 3 luật
  (D12/H3/H2) theo `drule245-out.txt` ("tong rebuild moi dot 245:
  36", mọi dòng "du ca 3").
- Đánh giá ứng viên (pool 1004 rebuild — xem `r2p245-out.txt`):
  A-R2-gốc trượt 33/1004; B-2max3+1 trượt 10/1004; C-2med3+1 trượt
  16/1004; D-sàn12 trượt 2/1004; E-sàn75pct-max trượt 30/1004;
  F-2max5+1 trượt 9/1004; G-B+sàn75pct trượt 10/1004; H-2.5x+1 trượt
  9/1004; I-3x+1 trượt 4/1004; J-max(12,3x+1) trượt 0/1004;
  J15-max(15,3x+1) trượt 0/1004 (biên nhỏ nhất khi ĐỦ đều 0,010 s
  trừ D: 0,391 s, H: 0,199 s, I: 0,226 s, J/J15: 0,318 s). P3 KHÔNG
  đề xuất đổi luật (J15 thực tế 0 trượt; các ứng viên chỉ là tham
  chiếu).
- **Vọt >2×: 68 cặp, 6 mới đợt 245** — a #3 (3,313 → 7,921 s,
  2,39×), a #5 (2,742 → 6,739 s, 2,46×), b #1 (2,807 → 5,904 s,
  2,10×), c #4 (3,618 → 8,316 s, 2,30×), c #6 (3,988 → 8,993 s,
  2,26×), d #4 (2,733 → 7,588 s, 2,78×). (244: 62 cặp, 1 mới.)
- P4-245 đối chiếu J15/J12: CHƯA NỘP lúc P3 viết (xem §12.1).

## §4. N11b — n 55 → 56, median 2,473 → 2,474 s, ĐẠT 52/56

- a-245: decode-đầu 3,958 s, loadPreClick 0,65 → **TÍNH 3,958 s**.
- b-245: decode-đầu 2,807 s, loadPreClick 3,12 → KHÔNG tính.
- c-245: decode-đầu 5,933 s, loadPreClick 1,27 → KHÔNG tính (vượt
  ngưỡng 1,2 chỉ 0,07).
- d-245: decode-đầu 4,527 s, loadPreClick 5,09 → KHÔNG tính.
- **N11b: n=56; sorted=[1,296, 1,516, 1,675, 1,887, 1,907, 1,974,
  1,988, 2,005, 2,008, 2,074, 2,076, 2,089, 2,098, 2,134, 2,16,
  2,187, 2,193, 2,211, 2,214, 2,219, 2,23, 2,277, 2,278, 2,288,
  2,338, 2,38, 2,395, 2,473, 2,475, 2,53, 2,588, 2,592, 2,61, 2,64,
  2,731, 2,851, 3,107, 3,286, 3,287, 3,318, 3,491, 3,576, 3,795,
  3,823, 3,958, 4,001, 4,048, 4,139, 4,519, 4,561, 4,621, 4,693,
  6,688, 6,734, 7,007, 8,874];
  median=2,474 s** (trung bình 2 giá trị giữa); **mean=3,056 s; ĐẠT
  (≤5 s)=52/56.** (244: n=55, median 2,473 s, mean 3,039 s, ĐẠT
  51/55 — median ĐỔI +0,001 s, ĐẠT +1.)
- N11b baseline 240 (P3, n=46): median 2,474 s, mean 3,096 s, ĐẠT
  42/46 (nền so sánh — xem `final245-out.txt`).
- Long-245 THAM CHIẾU (không tính vào pool chính): decode-đầu
  9,807 s, loadPreClick 5,67 → KHÔNG eligible (không có dòng THAM
  CHIẾU n=57 — final245.py chỉ in khi eligible).
- P4-245 đối chiếu N11b: CHƯA NỘP lúc P3 viết (xem §12.1).

## §5. Sampler v2 — BẬT LẦN ĐẦU (early-rate 52,4% > 15%)

- **Early-rate watcher: CHẠY ĐÚNG.** Watcher kiếp 1 (pid 33253,
  start 17:58:33Z) chết theo reboot 18:01:13Z; P3 khởi động lại kiếp
  2 lúc 18:02:59Z bằng setsid/nohup (pid 3173, log đầy đủ
  `early-rate245.log`); watcher chờ "normal-a OK" rồi chạy
  early-rate245.py lúc 18:18:31Z.
- **Quyết định sampler được xác minh từ log watcher:** long 10/15
  flush ≥6 s, a 1/6 → **EARLY-RATE long+a: 11/21 = 52,4% (ngưỡng
  15%) → QUYET: CHAY sampler v2 cho b/c/d** — đúng luật (f)-221.
  Cờ `SAMPLER245-ON` tạo 18:18:31Z (gate CLEAR lúc tạo — watcher
  kiểm W1 trước khi ghi).
- Sampler chạy: **b n=49 mẫu, c n=50 mẫu, d n=51 mẫu**
  (`flush-pool245-out.txt`: "sampler v2 conc245-b/c/d"); long/a n=0.
  Decode 245 có sampler: n=60 dòng (đều ở b/c/d).
- **Chuỗi BẬT: 0 (244) → 1 (MỞ CHUỖI MỚI — lần đầu sampler v2 chạy
  kể từ khi theo dõi).** Lần BẬT này là đúng luật (flush chậm —
  20/41 ph1 ≥6 s, xem §6), KHÔNG phải lỗi đo.
- Tương quan flush~sampler: `flush-pool245-out.txt` KHÔNG in hệ số
  tương quan tổng hợp (chỉ liệt kê 60 dòng decode có sampler với
  chromeCpu ~124–137%); P3 KHÔNG tự tính thêm — ghi rõ để T10/parent
  khỏi tưởng đã có. Ghi nhận thô: chromeCpu trong cửa sổ decode của
  b/c/d ≈ 124–137% (sampler tạo tải), trong khi flush ph1 của b/c/d
  vẫn chậm (xem §6) — sampler tạo tải đúng như thiết kế nhưng KHÔNG
  làm flush nhanh hơn (đó không phải mục đích của nó: sampler đo
  tương quan, không sửa flush).

## §6. Flush / playClamped / playOk

- **Flush ≥6 s (5 pass driver): ph1 20/41, mọi pha 29/60** (244:
  0/33 ph1, 0/48 mọi pha — **XẤU HẲN**; long ph1 10/15, a ph1 1/6,
  b ph1 1/6, c ph1 4/7, d ph1 4/7 — xem `final245-out.txt` và danh
  sách CHAM trong `flush-pool245-out.txt` (29 decode chạm flush
  ≥6.000 ms).
  max ph1 (s): long 10,804, a 7,921, b 8,538, c 9,980, d 9,014.
  **Smoke RIÊNG (không tính vào 20/41 — theo quy ước final\*.py
  chỉ đếm normal-\*): first 17,420 s, rebuild #1 5,704 s, rebuild #2
  6,030 s, redecode 10,899 s, rebuild #3 4,398 s, rebuild #4 8,049 s,
  rebuild #5 3,713 s — đều dưới tải 9,47–16,12 lúc click.**
  P3 ghi rõ để không ai đọc nhầm "20/41" thành "smoke cũng vậy".
- Flush pool (165 file — đã gồm 245): first (cold) ph1 n=147 med
  2,409 mean 3,182 max 17,898; rebuild ph1 n=920 med 3,227 mean
  4,231 max 16,669; re-decode ph2 n=142 med 1,922 mean 2,561 max
  11,486; all ph1 n=1067 med 3,111 mean 4,086 max 17,898.
  (244: first n=142 med 2,397; rebuild n=884 med 3,156; re-decode
  n=137 med 1,904; all ph1 n=1026 med 3,014.)
- Tương quan: flush~load1mean r=+0,204 (n=1.550); flush~cpumean
  r=+0,375. flush/tổng decode: n=1.550 min 0,48 med 0,85 mean 0,84
  max 0,96. Decode CHẠM flush≥6000 ms (245): n=29.
- **Demux >900 ms: 9 trong đợt 245** (tất cả ở long rebuild:
  973, 1.127, 1.344, 1.025, 908, 902, 1.209, 1.226, 1.273 ms);
  **lũy kế pool 48 → 57.**
- **playClamped: Δ tổng 26 (24 sự kiện; ph1 9, ph2 17): long 3
  (ph1 0 + ph2 3), a 7 (3+4), b 5 (3+2), c 7 (2+5), d 4 (1+3) +
  smoke 0. Trong 26 lần: 25 lần ở ph 300,2–300,5 (mép TRÊN, nhánh
  tickEntry (iii)); 1 lần ở ph 300,1667 (c ph1 idx 240 — dưới ngưỡng
  300,2 của scan 1 chút, vẫn nhánh (iii): dhlr=+0 nên KHÔNG phải
  nhánh (i)); 0 lần ở ph 270,5333 (mép DƯỚI, nhánh C3-LOOP (i)) —
  xem §7.3.** (244: ph1 29, ph2 22, tổng 51 — đợt này ÍT HƠN HẲN vì
  long ph1 0 clamp và a/b/c/d ph1 ít hơn.)
- **playOk:** ph1 1.290 (long 381, a 226, b 236, c 225, d 222); ph2
  552 (long 109, a 113, b 106, c 117, d 107); smoke 161 (66/95).
  (244: ph1 1.438, ph2 608; smoke 139 — ph1/ph2 đều THẤP HƠN vì ít
  record hơn: driver 25.146 record vs 36.127 ở 244? — xem ghi chú
  dưới.) partialFail = 0 mọi pass driver + smoke.
  - GHI CHÚ SỐ RECORD: driver 245 có 25.146 record (long 5.915, a
    4.878, b 4.584, c 4.800, d 4.969) so với 36.127 record ở 244 —
    ÍT HƠN ~30% vì recMs ngắn hơn (long 150 s như nhau nhưng a/b/c/d
    90 s; 244 long cũng 150 s + a/b/c/d 90 s — vậy record ít hơn là
    do tốc độ lấy mẫu chậm hơn dưới tải cao + sampler, KHÔNG phải do
    thiếu pass; mọi pass đều exit=0, JSON đầy đủ, không partialFail).
    P3 ghi rõ để T10 khỏi tưởng thiếu dữ liệu.
- P4-245 đối chiếu: CHƯA NỘP lúc P3 viết (xem §12.1).

## §7. playFalse — 0 hit + 0 clamp (i) tại mép 270,5333 + KỊCH BẢN C MỚI (skip)

### 7.1. Đợt 245 — 0 hit (kiểm trực tiếp `pf245-out.txt` + counter JSON)

| Pass | ph1 playFalse Δ | ph2 playFalse Δ | ph1 playOk Δ | ph2 playOk Δ | holdBranchRestart Δ |
|---|---|---|---|---|---|
| long | 0 | 0 | 381 | 109 | 0 |
| a | 0 | 0 | 226 | 113 | 0 |
| b | 0 | 0 | 236 | 106 | 0 |
| c | 0 | 0 | 225 | 117 | 0 |
| d | 0 | 0 | 222 | 107 | 0 |
| smoke | 0 | 0 | 66 | 95 | 0 |

- **Tổng playFalse đợt 245 = 0 — tổng qua 231–245 GIỮ 13 hit**
  (231:2, 232:2, 233:3, 234:0, 235:1, 236:1, 237:0, 240:1, 241:3,
  242:0, 243:0, 244:0, 245:0).
- **Số lần replay (holdLoopRestart Δ>0) tại ph ≤270,6 — đếm độc lập
  từ JSON (script đếm trực tiếp trong lượt này, không dùng lại số
  P4): TỔNG 304 (ph1 261, ph2 43): a 52 (44+8), b 48 (38+10), c 54
  (46+8), d 50 (43+7), long 97 (90+7), smoke 3 (0+3). Không lần nào
  hlr nhảy >1 giữa 2 record kề (đếm chính xác, không ước lượng).**
  Trong 304 lần: **0 lần có clamp tại mép dưới** (xem §7.3); 304 lần
  còn lại lặp thành công ngay vì đoạn nằm TRONG cửa sổ mới — giống
  3 lần tái diễn đúng mép đợt 242. (244: P3 đếm độc lập 278 lần
  (ph1 234, ph2 44), trong đó 2 lần clamp tại mép.)

### 7.2. Bundle guard + mock A/B re-run + KỊCH BẢN C MỚI (skip > 1 s)

- **Build bundle MỚI (17:57Z, gate CLEAR):** md5 source
  `5ebec720…` xác minh trước build; `npm run build` (tsc && vite
  build): tsc 0 lỗi, vite ✓ built in 31,90 s; bundle
  `index-CM0QArU3.js` 1.794.448 B, md5
  `383f5ef7e8ca85e91b1ac05c23b716a4` — KHÁC bundle 244
  (`CRSG2aye`, 1.789.730 B) vì source khác đã vào giữa 2 đợt (P1/P2/
  P4 làm việc trên các file khác; wiring guard không đổi — md5
  `5ebec720…` giữ nguyên). Guard đã xác minh TRONG bundle minified:
  `windowJustRebuiltAtCtxSec` ×11; đoạn guard
  `windowJustRebuiltAtCtxSec!==null&&this.ctx.currentTime-o.windowJustRebuiltAtCtxSec<=3`
  + `clampSampleOffsetToWindow(o.segStartSample)` (nhánh (i));
  `skipReplay` là biến cục bộ nên bị minify mất tên — không đếm
  được bằng grep (ghi rõ, không giấu); nhánh skip vẫn kiểm bằng đọc
  code + mock (xem dưới).
- **Mock test trên bản GUARD** (`reverseAudio245P3.test.ts` — bản sao
  test 244 + thêm kịch bản C; chạy 17:46Z — test chạy trên source
  guard, bundle build sau từ cùng source md5 đã xác minh):
  - **Kịch bản A (ép trigger — ngoài mép 67 mẫu = 0,0670 s):**
    lần lặp 1: pc+1, po+1, hlr+1, pf+0, hbr+0, relStart=0 (clamp
    về đúng mép dưới); lần lặp 2: pc+0, po+1, hlr+1, pf+0.
    **PASS** — guard tươi + ngoài 67 mẫu ≤ 1 s → clamp nổ đúng
    chỗ, y hệt bản rút gọn.
  - **Kịch bản B (đối chứng 242 — trong cửa sổ 33 mẫu):** lần lặp
    1: pc+0, po+1, hlr+1, pf+0, relStart=0,033; lần lặp 2: pc+0,
    hlr+1, pf+0. **PASS** — test vẫn phân biệt trong/ngoài cửa sổ.
  - **Kịch bản C (MỚI — biên skip: ngoài mép 301 mẫu = 0,3010 s):**
    đoạn bắt đầu tại 270,8333, đóng băng tại 270,5333 (đi xuống 9
    tick = 0,3 s ctx, chưa chạm restart-exact ở 0,4 s); tổng qua
    các lần lặp (i) sau bước đi xuống: **pc=1, po=2, hlr=2, pf=0,
    hbr=0** (sau 12 tick poll) — **PASS**: ngoài 0,3 s (gần cực
    đại đạt được sạch qua đường hold) vẫn CLAMP, không skip, không
    false.
  - **Đối chứng không-fix** (`ab-nofix245.ts` + bản copy wiring gỡ
    4 dòng fix — chạy 17:47Z): cùng kịch bản A cho pf+1, hbr+1,
    po+1, pc+1, hlr+0 — **đúng chữ ký 3 hit đợt 241**. Lần lặp 2:
    pc+0, hlr+1, pf+0. **AB-NOFIX: PASS.**
- **NHÁNH SKIP > 1 s — KẾT LUẬN MỚI CỦA P3-245 (nợ §7.4-244, xem
  §7.4): nhánh skip KHÔNG THỂ NỔ qua đường hold (i) trong hình học
  thật của driver.** Chứng minh (đọc code + đo mock): đoạn đang lặp
  tại tick hold luôn bắt đầu trong vòng 0,5 s nguồn trước ph đóng
  băng (đoạn dài 0,5 s — `REVERSED_AUDIO_SEGMENT_SEC` — hết hạn là
  re-sync/restart-exact ngay), cộng dung sai drift 0,12 s
  (`REVERSED_AUDIO_DRIFT_TOLERANCE_SEC`) → độ cũ tối đa ≈ 0,62 s
  < cổng 1 s; mọi bước nhảy ph > 0,12 s đều bị tickEntry re-sync
  ngay trong chính tick nhảy (không bao giờ tới hold với đoạn cũ);
  cổng 1 s dùng `sr` (1 s mẫu) nên bất biến theo rate. Kịch bản C
  kiểm phía CÒN LẠI của cổng (ngoài 0,301 s → clamp) và PASS. P3
  KHÔNG tuyên bố "đã test skip" — P3 tuyên bố skip không tới được
  qua đường này + clamp đã kiểm tới 0,301 s; **đề xuất parent ĐÓNG
  nợ test-skip với kết luận này** (xem §7.4).
- **Suite + tsc sau guard: 142/142 PASS, 0 bad; tsc 0 lỗi**
  (chạy 17:58–18:01Z — xem §2).

### 7.3. Kiểm chứng bằng trigger thật — 0 clamp (i) tại mép 270,5333 đợt này

P3 quét TỪNG lần `playClamped` tăng trong cả 6 JSON (script
`clamp-scan245.py` — đọc `records[].c.playClamped`, phân pha theo
`ph2`; đếm trực tiếp pc Δ từ JSON khớp: tổng Δ 26 = 24 sự kiện + 2
sự kiện +2): **26 lần clamp Δ, TẤT CẢ ở mép trên** (25 lần ph
300,2–300,5 + 1 lần ph 300,1667, đều nhánh (iii)); **0 lần ở mép
dưới 270,5333 (nhánh (i))**:

- a: 7 (ph1 idx 209/210/211 @300,33/300,30/300,27 + ph2 idx
  3537/3538/3570/3571 @300,47/300,43/300,37/300,33 — đều dhlr=+0).
- b: 5 (ph1 idx 108/109/192 + ph2 idx 3240/3255 — đều mép trên).
- c: 7 (ph1 idx 220 @300,20 + idx 240 @300,1667 + ph2 idx
  3387/3388/3394/3395 — idx 3395 dpc=+2).
- d: 4 (ph1 idx 246 + ph2 idx 3593 (dpc=+2)/3611 — đều mép trên).
- long: 3 (ph2 idx 4609/4611/4620 — đều mép trên; ph1 0 clamp).
- smoke: 0.
- Cả 26 lần đều trên **bundle guard** (`CM0QArU3` cả hai đầu ở cả 6
  JSON).
- **Kết luận: nhánh (i) KHÔNG nổ đợt này KHÔNG phải vì guard hỏng
  — 304 lần replay tại ph ≤270,6 đều lặp thành công ngay (đoạn nằm
  TRONG cửa sổ mới sau rebuild), nên (i) không có gì để clamp;
  mock A + C chứng minh (i) vẫn nổ đúng khi đoạn thực sự ngoài
  mép. Đây là lần đầu kể từ 243 KHÔNG có clamp (i) trong driver
  thật (243: 2, 244: 2) — trùng với decode chậm hơn (rebuild về
  muộn hơn → đoạn kịp re-sync trước khi (i) cần clamp). P3 ghi rõ
  để không ai đọc "0 clamp (i)" thành "guard mất tác dụng".**

### 7.4. Nợ §7.4-244 — ĐỀ XUẤT ĐÓNG (test skip > 1 s)

- **Nợ (1) "test skip > 1 s nếu cần" — P3-245 ĐÃ LÀM, đề xuất
  ĐÓNG với kết luận KHÔNG-THỂ-NỔ-QUA-HOLD (xem §7.2):** (a) chứng
  minh bằng lập luận trên code thật (đoạn 0,5 s + dung sai 0,12 s
  < cổng 1 s; tickEntry re-sync mọi bước nhảy > 0,12 s); (b) kịch
  bản C mới PASS ở 0,301 s (gần cực đại đạt được sạch); (c) chế độ
  lỗi của nhánh skip vẫn lành như 244 đã ghi ((ii) bắt đoạn mới
  cùng tick — đọc code dòng 618–622 + nhánh (ii) dòng 693–715).
  **P3 KHÔNG tự đóng nợ — parent quyết ở §14.2-245** (như mọi nợ:
  P3 đề xuất, parent quyết).
- **Nợ (2) đối chiếu P4-244 — ĐÃ XONG ở §12 BỔ SUNG-244** (P4-244
  nộp sau khi P3-244 viết; P3-244 bổ sung: đối chiếu 15/15 KHỚP).
  Nợ tương đương đợt này → P3/P4-245 (xem §12.1).
- **(A) GIỮ làm lệ đứng** tới khi parent quyết (xem §14).

## §8. RMS=0 (A) — 0 mẫu ở 5 pass driver; smoke 2 mẫu — chuỗi sạch toàn-6-pass ĐỨT

- **RMS=0 (A) sau tiếng đầu: 0 mẫu ở cả 5 pass driver**
  (long/a/b/c/d — `final245-out.txt` + `extract245-out.txt`):
  idx=[] mọi pass. **(B) chuỗi ≥3 = 0 mọi pass driver.**
- Tiếng đầu idx: long 282, a 209, b 108, c 220, d 246, smoke 336.
  (244: long 198, a 180, b 195, c 109, d 159, smoke 327 — tiếng đầu
  MUỘN HƠN mọi pass, nhất là long 282 vs 198, a 209 vs 180, d 246
  vs 159 — trùng với tải cao lúc mở pass.)
- **Smoke: 2 mẫu RMS=0 idx 514–515** (t=49.232/49.242 ms, ctxT
  21,899, ph 290,53333333333336, loaded=1, c.rb=1; (B) chuỗi ≥3 =
  0 — chỉ 2 mẫu liên tiếp ≈ 20 ms, KHÔNG phải khoảng lặng dài).
  Vị trí ph 290,5333 — KHÔNG phải mép 270,5333, không liên quan
  guard (A). Đây là lần đầu smoke có mẫu RMS=0 kể từ đợt 243
  (244: smoke 0 mẫu).
- **Chuỗi sạch:** theo cách đếm đứng (cả 6 pass gồm smoke): **2 →
  0 (ĐỨT — vì smoke 2 mẫu)**. Theo cách đếm riêng 5 pass driver:
  **2 → 3 (đợt sạch thứ ba liên tiếp về RMS=0 ở driver)**. P3 ghi
  CẢ HAI số để parent quyết cách đếm đứng — KHÔNG giấu số nào.
  Nợ (1)-224 vẫn mở (cần chuỗi sạch dài hơn).
- P4-245 đối chiếu RMS=0: CHƯA NỘP lúc P3 viết (xem §12.1).

## §9. Re-decode [270,300] — 4/5 nhanh hơn (b CHẬM HƠN — lần đầu)

- long −5.995 ms (lần 1 decode 9,807 s vs lần 2 3,812 s; chênh
  flush −5.621 ms), a −253 ms, b **+1.789 ms (CHẬM HƠN — lần 1
  2,807 s vs lần 2 4,596 s; chênh flush +1.727 ms)**, c −2.738 ms,
  d −827 ms.
- **Lũy kế: 100/130 (qua 244) + 4/5 = 104/135.** b là lần re-decode
  CHẬM ĐẦU TIÊN trong 135 lần (trước đó 100/130 đều nhanh hơn).
  P3 ghi rõ: b chậm hơn không kèm partialFail hay playFalse (xem
  §6/§7) — là chậm do tải (sampler chạy trong pass b + load1 lúc
  redecode cao), không phải lỗi re-decode.
- Smoke: re-decode ph2 n=1 (không tính vào 5 pass chính).
- P4-245 khớp: CHƯA NỘP lúc P3 viết (xem §12.1).

## §10. Drift S2 — cụm + over-bar đều TĂNG (117 cụm / 763 over-bar)

- **Cluster: 117 (long 53, a 16, b 13, c 15, d 20)** — TĂNG 40 so
  với 77 đợt 244 (long 16, a 22, b 13, c 13, d 13). Long tăng mạnh
  nhất (16 → 53).
- **Over-bar mẫu S2 (THO, từ analyze): 763 (long 273, a 96, b 171,
  c 113, d 110)** — TĂNG 163 so với 600 đợt 244 (long 122, a 203,
  b 73, c 131, d 71). Đối chiếu thô (analyze): FROZEN over-bar
  (long 258, a 92, b 168, c 109, d 107) + MOVING (long 15, a 4,
  b 3, c 4, d 3) = 763 (5 pass chính) — S2 == thô lần này (244:
  S2 thấp hơn thô 1); + smoke FROZEN 49 + MOVING 3 = 52; tổng thô
  815.
- THO med/p90/max (probe KẾT LUẬN): long FROZEN 0,233/0,485/1,593,
  MOVING 0,063/0,181/1,704; a FROZEN 0,141/0,430/0,593, MOVING
  0,081/0,152/0,667; b FROZEN 0,241/0,496/0,837, MOVING 0,074/0,148/
  0,726; c FROZEN 0,196/0,444/0,604, MOVING 0,078/0,156/0,544; d
  FROZEN 0,215/0,448/0,604, MOVING 0,078/0,156/0,637; smoke FROZEN
  0,267/0,481/0,619, MOVING 0,081/0,174/0,611.
  (244: long 0,081/0,322/0,719; a 0,137/0,381/0,663; b 0,115/0,333/
  0,604; c 0,122/0,367/0,926; d 0,130/0,348/0,763; smoke 0,263/0,452/
  1,189 — med/p90 FROZEN CAO HƠN HẲN mọi pass driver đợt này, nhất
  là long med 0,081 → 0,233 và max 0,719 → 1,593.)
- S2 kept: xem `longA245-dive-{long,a,b,c,d}.log` (117 cụm).
- holdMax (countersEnd JSON — số CHUẨN): long 4,058 s, a 2,200,
  b 2,348, c 2,752, d 2,664, smoke 3,942 (probe countersEnd;
  analyze ghi cùng số).
  (244: long 2,725, a 2,020, b 2,261, c 1,849, d 1,730, smoke
  3,811 — long/a/b/c/d đều DÀI HƠN, long dài hơn nhiều.)
- Ghi nhận: drift xấu hơn toàn diện — trùng với flush chậm
  (20/41 ≥6 s) + sampler BẬT lần đầu + tải cao lúc đo (load1
  5–16 lúc long/smoke). Đây là drift do TẢI/điều kiện đo + sampler,
  không phải do fix (A) — fix chỉ chạm guard clamp, không động
  logic drift/hold; playOk/holdLoopRestart vẫn chạy bình thường
  (hlr 57–114/pass driver).
- P4-245 §7: CHƯA NỘP lúc P3 viết (xem §12.1).

## §11. PFR — 0/243 (0 record pfr ở cả 6 pass)

- **0 record pfr trong cả 6 JSON** (smoke 2.441 record + 5 JSON
  driver 25.146 record).
- **Lũy kế: 237 (qua 244) + 6 lần load đợt 245 = 243; tử số 0 + 0
  = 0 → PFR 0/243** (theo lệ pha-1-only của parent (k)-244 — P3
  đếm cả 6 pass nhưng cả 6 đều 0 nên hai cách đếm trùng nhau đợt
  này). (244: 0/237 theo lệ pha-1-only; smoke pha 2 có 3 rec —
  đợt này smoke SẠCH cả hai pha.)
- P4-245 khớp: CHƯA NỘP lúc P3 viết (xem §12.1).

## §12. Đối chiếu P4-245 + P2-245 — CHƯA NỘP lúc P3 viết (~19:15Z)

- P4-245 chưa nộp LIMITS (`docs/PHASE9_ROUND245_P4_LIMITS.md` chưa
  có). P2-245 chưa nộp LIMITS (`docs/PHASE9_ROUND245_P2_LIMITS.md`
  chưa có). T4-245 chưa nộp LIMITS.
- Đã nộp lúc P3 viết: T01-245 (17:47Z), T5-245 (17:52Z), T7-245
  (.done đã có lúc ~19:04Z).
- P3 sẽ bổ sung §12 khi P4/P2 nộp (trước khi T10 đóng) nếu kịp; nếu
  không, đối chiếu thuộc về T10/parent. Các số P3 đã tự kiểm bằng
  2 cách độc lập ở những chỗ có thể (clamp-scan + đếm trực tiếp từ
  JSON cho playClamped/playOk/hlr — clamp-scan 24 sự kiện = 26 Δ;
  đếm trực tiếp pc Δ tổng 26, ph1 9 / ph2 17 — khớp nhau; replay
  ph≤270,6: clamp-scan 304 = đếm trực tiếp 304 (ph1 261 / ph2 43)
  — khớp nhau).

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| A (smoke) | 17:59:05 | 18:02:59 | smoke (#201) | Script bị reboot giết 18:01:13Z trước lệnh rm marker → marker STALE tới khi P3 gỡ tay 18:02:59Z (xem §13.2) |
| B (driver run 1) | 18:03:01 | 18:03:50 | long (kill, chưa JSON) | Kill để sửa BOOT_NUM 201→202; trap gỡ marker |
| C (driver run 2) | 18:04:41 | 18:55:45 | long+a+b+c+d (#202) | exit=0; 5/5 OK att1; marker đặt 1 lần, gỡ khi toàn bộ driver xong + trap |

- **(A): marker DECODE đầu tiên của P3: ~17:59:05Z (23m14s sau khi
  đợt mở 17:35:51Z)** — KHÔNG mở DECODE trong 10 phút đầu đợt.
  Suite chạy 17:58–18:01Z KHÔNG mở DECODE (node test). Mock test +
  ab-nofix 17:46–17:47Z KHÔNG mở DECODE (node test). Build bundle
  17:51Z (FAIL) + 17:57Z KHÔNG mở DECODE (gate CLEAR trước mỗi lần
  build).
- **Lần kiểm gate của P3:** build lần 1 CLEAR ~17:51Z; build lần 2
  CLEAR 17:57Z; ghi build245.log CLEAR 17:58Z; smoke CLEAR
  17:59:05Z (chuỗi trong `run-smoke245.sh` — kiểm W1 trước khi
  chạy); driver run 1 + run 2 kiểm W1 trước khi chạy (không W1);
  gỡ marker stale CLEAR 18:02:59Z; driver run 2 CLEAR 18:04:41Z;
  analysis CLEAR 18:56:57Z (chuỗi `&&`, mọi bước kiểm lại W1 sau
  bước — log `analysis245.log` không có dòng "W1 MO GIUA BUOC");
  clamp-scan CLEAR ~19:02Z; ghi LIMITS này CLEAR 19:15:42Z
  (check-gate245.sh trước khi viết + write-limits245.sh kiểm lại
  lúc ghi).
- **Cửa W1 trong đợt 245 (theo P3): KHÔNG CÓ cửa nào P3 gặp.**
  P3 kiểm 6 marker trước mọi lần ghi; driver script kiểm W1 trước
  mỗi pass (không W1 nào chặn pass). T4-245 chưa nộp nên P3 không
  biết T4 có mở cửa W1 nào sau khi P3 viết LIMITS hay không — ghi
  rõ để T10/parent khỏi tưởng P3 đã xác nhận toàn đợt.
- **Quét cửa DECODE** (find `-newermt` theo 3 cửa, biên tường minh;
  phạm vi quét: toàn bộ hidden_files + `repo-1/docs` +
  `repo-1/apps/web/src` + `repo-1/benchmarks` +
  `repo-1/apps/web/scripts` + `repo-1/apps/web/dist`; KHÔNG quét
  toàn bộ repo-1 — lần quét python toàn repo quá chậm nên P3 kill
  sau ~4 phút và chuyển sang find theo phạm vi trên; đồng hồ các
  luồng lệch ~±33 s):
  - Cửa A 17:59:05–18:02:59Z: **1 file ngoài round245-p3.**
  - Cửa B 18:03:01–18:03:50Z: **0 file.**
  - Cửa C 18:04:41–18:55:45Z: **46 file ngoài round245-p3.**
  - Khe marker GO 18:02:59–18:03:01Z và 18:03:50–18:04:41Z: KHÔNG
    quét riêng (2 khe ngắn 2 s / 51 s — P3 ghi rõ, T10/parent có
    thể quét thêm).
  - **Repo-1: 0 file trong cả 3 cửa** (theo phạm vi quét trên).
  - Chi tiết cửa A (mtime Z): 17:59:54 P2
    `round245-p2/volkey245-preview-run3.json`.
  - Chi tiết cửa C (mtime Z): P1 44 file render-output trong
    `round245-p1/out/` 18:04:54–18:07:53Z (`shaky-stab10/20/bal/
    strong/static-none` — .mp4/.png/.json + `render-245-run.out`
    18:07:38Z + `render-245.log` 18:07:53Z); T56 2 file
    `round245-t56/poll1-runner-202.sh` 18:05:16Z +
    `poll1-runner-202.log` 18:05:21Z.
  - P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent
    phán (tiền lệ 241/242/243/244). Riêng T56: 2 file là runner
    poll postboot cho boot mới #202 (khởi động ngay sau reboot) —
    P3 ghi nhận, không phán thay.
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 245
  (tự thân).** Mọi lần ghi repo của P3 (probe, test, LIMITS,
  paths) đều sau gate CLEAR và ngoài cửa DECODE. Mọi lần ghi
  hidden_files (analysis outputs, suite log, clamp-scan) đều sau
  GO 18:55:45Z hoặc gate CLEAR.
- Ghi chú quy trình: (1) Lệnh `pkill -f "run-all245.sh"` tự kill
  chính shell exec của mình (pattern khớp cả dòng lệnh exec chứa
  chuỗi — SIGTERM; driver run 1 đã chết trước đó theo đúng ý định,
  marker đã được trap gỡ; không mất dữ liệu, không ghi nhầm file
  nào). Bài học: pkill -f phải dùng pattern tránh tự khớp (vd
  `[r]un-all245.sh`) hoặc kill theo PID — P3 đã dùng kill theo PID
  cho orphan probe (3207) + kill theo PID cho chrome sau đó (xem
  §13.2). (2) Quét python toàn repo quá chậm (>4 phút, chưa xong)
  — lần sau quét bằng find theo phạm vi ngay từ đầu.

### 13.2. Reboot #201→#202 giữa đợt — ẢNH HƯỞNG LÊN ĐO P3

- Reboot **#201→#202 lúc 18:01:13Z** (btime 1796580073; boot_id
  mới `f6fe816f-46ce-4866-aac0-bc56da76f2fa`), **lần thứ 21 liên
  tiếp**; #201 sống 8.298 s. Kiểm trực tiếp lúc mở đợt (btime
  1796571775) + lúc viết (`/proc/stat` btime 1796580073, boot_id
  khớp, uptime từ 18:01:13Z). T01-245/T5-245 đồng thuận #201 là boot
  lúc mở đợt + lần 20 (cả hai nộp cờ TRƯỚC reboot nên "không có
  reboot mới trong đợt 245" của họ nay đã LỖI THỜI — cùng mẫu
  (n)(6)-244, không phải lỗi của họ).
- Reboot xảy ra ĐÚNG LÚC smoke xong: smoke chạy 17:59:05Z trên
  #201; probe ghi KET LUAN 18:01:13Z; JSON smoke đầy đủ (2.891.216
  B, parse OK, bootId/btime #201, 2.441 record, counters đầy đủ,
  bundle hai đầu khớp). **Script smoke chết trước khi rm marker
  (không có dòng exit= trong log; marker stale tới khi P3 gỡ tay
  18:02:59Z).** P3 gỡ marker stale và ghi log vào driver-245.log
  (marker của chính P3, đặt bởi smoke của P3 — gỡ tay là dọn dẹp
  của mình, không phải can thiệp vào marker của luồng khác).
- Early-rate watcher kiếp 1 (pid 33253, start 17:58:33Z) chết theo
  reboot; P3 khởi động lại kiếp 2 (pid 3173, 18:02:59Z) — chạy
  đúng, xem §5. Suite chạy 17:58–18:01Z: log TONG đã ghi đủ
  (142/142) trước reboot; P3 KHÔNG chạy lại suite.
- Driver run 1 (18:03:01–18:03:50Z) bị P3 kill có chủ đích để sửa
  BOOT_NUM 201→202 (long probe mới ghi được ~40 s, chưa viết JSON
  — không mất dữ liệu đo nào ngoài ~40 s ghi dở; orphan probe
  (pid 3207) + chrome kill tay theo PID sau đó, ports 4376/9400 đã
  free trước khi chạy lại). Driver run 2 (18:04:41–18:55:45Z) chạy
  TRỌN VẸN trên #202, 5/5 OK att1 — số đo P3 toàn bộ trên #202
  (trừ smoke trên #201).
- /tmp (tmpfs wipe): P3 không để file nào ở /tmp đợt này (bài học
  244: mọi script/output đều trong round245-p3). Không file nào
  của P3 bị mất do reboot.
- hidden_files (đĩa bền): CÒN NGUYÊN. Kit `round245-p3/` + mọi
  script/output/JSON đều tạo trên #201/#202 và còn đủ trên đĩa lúc
  viết (kiểm `ls` trực tiếp 19:01Z). Không file nào của P3 cần
  khôi phục.
- KHÔNG chạy lại phần nào của smoke (JSON đầy đủ); KHÔNG viết lại
  verdict nào (mọi verdict đo trên #202, trừ smoke ghi rõ chạy
  trên #201).

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ ĐẠT LẦN 8, ĐỒNG HỒ CHỜ P2-245

- **Cơ chế: ĐẠT lần 8.** P3 KHÔNG mở DECODE trong 10 phút đầu đợt
  (17:35:51–17:45:51Z): marker DECODE đầu tiên ~17:59:05Z (smoke),
  23m14s sau khi đợt mở. Chuỗi cơ chế: (k)-244 ghi ĐẠT lần 7 →
  **lần 8**. Đối chiếu slot nặng long+a chờ P2-245 (chưa nộp lúc
  P3 viết — P2-243 §5 từng xác nhận "P3 CHƯA mở DECODE tới 06:07Z";
  P3-245 không tự xác nhận thay P2).
- **Đồng hồ: CHỜ P2-245** (chưa nộp lúc P3 viết). P2-244: đồng hồ
  media 0/4 FAIL. Đợt này P3 không phán đồng hồ thay P2.
- **Kết luận: (A) GIỮ làm lệ đứng; bằng chứng trigger thật cho
  BẢN GUARD đã đủ từ 243/244 + mock A/C đợt này** (xem §7.4). Chờ
  P2-245 để chốt đồng hồ đợt này.

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **T01-245 — ĐÃ NỘP** (LIMITS trong docs, 17:47Z): survey boot
  #201 12/12 KHỚP; append GAP §172; reboot #200→#201 lần 20; "KHÔNG
  có reboot mới trong đợt 245" — **LỖI THỜI sau reboot 18:01:13Z**
  (cùng mẫu (n)(6)-244, không phải lỗi của T01). Nội dung khác xem
  LIMITS T01.
- **T5-245 — ĐÃ NỘP** (LIMITS trong docs, 17:52Z): Replay #198 +
  #199 = ĐẦY ĐỦ 172/172 EXACT (đề xuất); chuỗi FULL 0 → 1 → 2 (nếu
  parent chấp nhận cả hai); pin #196/#197/#198 = KHÔNG GHIM / KĐDK /
  KHÔNG GHIM; pin #199/#200 KHÔNG TỰ QUYẾT (chờ T9-245/parent);
  E-247 VẪN MỞ; Fold GIỮ #17; T5 tự báo 0 vi phạm DECODE/W1. Câu
  "KHÔNG có reboot mới trong đợt 245" — **LỖI THỜI sau reboot
  18:01:13Z** (cùng mẫu, không phải lỗi của T5).
- **T7-245 — ĐÃ NỘP** (LIMITS + .done trong docs lúc ~19:04Z):
  nội dung xem LIMITS T7 (P3 chưa đọc chi tiết lúc viết — chỉ ghi
  nhận đã nộp).
- **T2 / T4 / T8 / T9 / P1 / P2 / P4 — CHƯA NỘP lúc P3 viết**
  (~19:15Z).
- **Chờ parent quyết ở §14.2-245:** (m) #198/#199 FINAL + ENOSPC
  #199/#200 FINAL (T2-245); Replay #198/#199 + pin #199/#200
  (T5-245/T9-245); POSTBOOT #201/#202 (T56-245); marker 133 → ?
  (T01-245 khảo sát #202 sau); đóng nợ test-skip cho BẢN GUARD
  (P3 — xem §7.4); các file trong cửa DECODE (xem §13.1); cách đếm
  chuỗi sạch RMS=0 (toàn-6-pass vs 5-pass-driver — xem §8).

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round245-p3/` (copy từ round244-p3, sed
  244→245; sửa sau sed: `final245.py` range (208,246) + base N11b
  n=55 đợt 244, `drule245.py` range (208,246), `r2p245.py` thêm
  glob round244, `flush-pool245.py` tuple thêm 244;
  `clamp-scan245.py` viết lại trong round245-p3 đợt 244).
- Script đếm/quét: `jlive245.py`, `pf245.py`, `extract245.py`,
  `analyze245.py`, `drule245.py`, `r2p245.py`, `final245.py`,
  `flush-pool245.py`, `longA245-dive-245.mjs`,
  `clamp-scan245.py`, `early-rate245.py`.
- Outputs: `jlive245-out.txt`, `pf245-out.txt`,
  `extract245-out.txt`, `analyze245-out.txt`, `drule245-out.txt`,
  `r2p245-out.txt`, `final245-out.txt`, `flush-pool245-out.txt`,
  `longA245-dive-{long,a,b,c,d}.log`, `analysis245.log`,
  `suite245-run.log`, `driver-245.log`,
  `probe-245-longA-normal-{smoke,long,a,b,c,d}.log`,
  `early-rate245.log`, `build245.log`, `clamp-scan245-out.txt`.
- Đối chứng không-fix: `hidden_files/round245-p3/ab-nofix245.ts`
  + `reverseAudioWiring-245-NOFIX.ts` (KHÔNG stage, KHÔNG động
  file fix).
- **Giao phẩm (4 entry — xem paths file):**
  `docs/PHASE9_ROUND245_P3_LIMITS.md` + `.done` (0 byte) +
  `benchmarks/reverse245/audio-probe-245.mjs` +
  `apps/web/src/lib/reverseAudio245P3.test.ts`.
  `reverseAudioWiring.ts` KHÔNG stage lại (md5 không đổi từ đợt
  243, đã stage ở phase9-round243-p3.txt).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt
  khác. KHÔNG release/tag.**
