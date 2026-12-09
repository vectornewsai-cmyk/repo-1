# PHASE9 ROUND 243 — P3 LIMITS (J live / J15 / N11b / playFalse test ép trigger + guard (A) đúng gốc / RMS=0 (A) / PFR / re-decode)

Đợt 243 = đợt thứ 51 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Cron run `73f196fd` (theo T7-243), mở 12:35 +07 06/12/2026
= 05:35:51Z 06/12/2026. Hạn cờ ~08:00Z 06/12/2026, hạn cứng 08:35:51Z
06/12/2026 (15:35:51 +07). Cờ nộp ~07:2xZ 06/12/2026. KHÔNG PUSH.

**Nhiệm vụ đợt này (khác các đợt đo thuần): TEST ÉP TRIGGER playFalse
bằng player mock + BỔ SUNG GUARD đúng (A) gốc (parent QUYẾT (k)-242,
F-242-P4-4) + đo driver như thường.** Kết quả: mock A/B PASS trên bản
fix ĐÃ CÓ GUARD; **driver thật lần đầu tiên ghi được 2 lần clamp nhánh
C3-LOOP nổ tại mép dưới 270,5333** (c ph2 idx 6302 + smoke ph2 idx 3564,
đúng chữ ký mock A) — cơ chế fix (A) ĐÃ ĐƯỢC CHỨNG MINH bằng trigger
thật; playFalse 0 hit mọi pass/pha (xem §7 — kèm đính chính trung thực:
2 lần clamp thật chạy trên bundle cũ chứa fix dạng rút gọn; bản guard
chưa chạy driver thật — bundle mới build ở đợt 244).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Aggregate-242: BẢN PARENT 90.376 B / `2309d2f8`, 304 dòng, 17 bullet
  (a)–(q)** — parent đóng lượt main-chat 12:31 +07 06/12/2026;
  **§14.2-242 TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH #26,
  KHÔNG phải điền sẵn; tổng điền sẵn GIỮ 38; (q) parent-242 = 19 →
  T10-243 = 20.** P3 đọc TRỰC TIẾP toàn văn §14.2-242 lúc viết LIMITS
  này (không dựa vào lời trích của luồng khác). Quyết parent liên quan
  trực tiếp P3: (b) tone 1/56 VƯỢT (chuỗi 0/56 3 → 0 ĐỨT), J live
  35/35, J15 0/911 biên 0,318 s, N11b n 47 → 50 median 2,502 s ĐẠT
  46/50, fix (A) đã áp nhưng CHƯA kiểm chứng bởi trigger thật — nợ
  sửa GIỮ MỞ → test ép trigger ở 243; (k) **F-242-P4-4: parent YÊU CẦU
  P3/P4-243 bổ sung guard freshness ≤3 s + gate khoảng cách ≤1 s đúng
  (A) gốc** (fix dạng rút gọn LỆCH (A) đã duyệt ở (l)-241); lệ đứng
  MỚI: LUÔN probe start_time từng render; (l) F-242-P2-3: vitest
  thoát 1 "No test suite found" KHÔNG được ghi "22/22 vitest PASS";
  (m) playFalse test ép trigger + guard (A) gốc → P3/P4-243; (n)(19)
  (m) #195 THÔ đúng là 50,464/50,531/50,583 ms (T2-242 ghi 50,466/
  50,530 là SAI); (f) Replay #193 = CHÍNH THỨC KHÔNG CHẠY (parent
  KHÔNG hạ), chuỗi FULL 6 ĐỨT về 0, #194 FULL mở chuỗi mới #194 = 1
  (xem §15 — T5-243); (h) mốc mở cửa DECODE driver đợt 242 =
  **02:54:30Z** (T10 kiểm trực tiếp driver-242.log — bảng §13.1 của
  P3-242 ghi 02:54:29Z lệch 1 s, trong độ bất định đồng hồ); chuỗi
  DECODE 46 → 50; số ADOPTED: đợt 242 = 13/41/40/30; 111–242 =
  1.417/4.343/3.903/3.687; chờ push 204–242 = 480/2.415/2.320/2.280;
  tổng 1–242 = 2.065/10.213/6.670/6.670.
- **GAP lúc mở đợt: 1.745.240 B / `8e0c1d64` (tới §169). T01-243
  append §170 lúc 06:02Z** (gate CLEAR; theo đúng §14.2-242 bản
  parent — xem §15) → nay **1.771.587 B / `7163d96c`** (P3 kiểm trực
  tiếp trên đĩa lúc viết: `md5sum` + `grep §170` dòng 3115 — KHỚP
  T8-243; **T56-243 ghi "GAP KHÔNG ĐỔI trong đợt" là SAI** — T56
  viết câu đó mà không kiểm lại sau 06:02Z).
- **Boot #195 lúc mở đợt** (btime 1796528179 = 03:36:19Z 06/12,
  boot_id `9356c9d6-e889-43c5-960d-18417592343e` — khớp (g)-242).
  **REBOOT #195→#196 lúc 05:49:08Z** (btime mới 1796536148, boot_id
  mới `a8b69959-304b-442b-954c-d167b9ed5c90`), **lần thứ 15 liên tiếp**,
  KHÔNG lên kế hoạch; #195 sống **7.969 s**. **ĐÍNH CHÍNH timeline
  T01 (bổ sung 07:57Z — bản trước ghi sai):** reboot 05:49:08Z xảy
  ra SAU lần kiểm boot cuối của T01 (~05:46Z — đúng lúc kiểm) nhưng
  TRƯỚC khi T01 viết/nộp cờ (LIMITS mtime 05:53:50Z, .done
  05:53:56Z) — T01 KHÔNG kiểm lại giữa 05:46Z và 05:53:50Z nên câu
  "KHÔNG có reboot mới trong đợt 243 tính đến lúc nộp cờ" đã LỖI
  THỜI ngay lúc nộp (cùng mẫu (n)(12)-242; không phải lỗi của T01
  — chỉ là khoảng trống kiểm tra 7 phút). Reboot xảy ra TRƯỚC khi
  P3 đo bất cứ gì (P3 chỉ đọc/phân tích tới lúc đó) → **không ảnh
  hưởng số đo P3**. **Mọi đo P3 đợt 243 chạy trên boot #196**
  (BOOT_NUM=196 khi chạy smoke/driver; JSON smoke ghi boot.num=196,
  btime 1796536148). P2-243 xác nhận độc lập (reboot rơi vào khe
  giữa volkey run 1 và run 2, không gián đoạn lần đo nào); T2/T5/
  T7/T8/T56 đồng thuận mốc 05:49:08Z + lần 15.
- **FIX (A) DẠNG RÚT GỌN đã áp từ đợt 242** (md5
  `61cac9282a3e8dd8e1e6d781b5bf5d09` — kiểm lại trên đĩa lúc mở đợt,
  không đổi): +2 dòng code + 2 dòng comment tại
  `apps/web/src/lib/reverseAudioWiring.ts:587–590`. **GUARD ĐÚNG (A)
  GỐC bổ sung đợt này** (xem §7.2 — gate CLEAR 06:57:34Z, sau khi
  driver GO): md5 nay **`5ebec720ac1cd1100f817d99a201294a`**.
- **Bundle: 1 bundle duy nhất cả đợt — `index-8Lc9feK-.js`**
  (md5 `ad945e22`, 1.788.886 B, `playClamped` ×4 → chứa fix dạng
  rút gọn; KHÔNG chứa guard mới). P3 KHÔNG rebuild cho 243 (cùng
  bundle với driver 242); bundleBefore = bundleAfter =
  `index-8Lc9feK-.js` ở cả 6 pass (xem §1). **Bundle chứa guard sẽ
  build ở đợt 244** (xem §7.4 — đính chính trung thực).

## §1. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG

| # | Hạng mục | Kết quả đợt 243 | Ghi chú |
|---|---|---|---|
| 1 | playFalse fix (A) — test ép trigger | **mock A/B PASS trên bản guard + 2 lần clamp thật tại mép 270,5333 (driver)** — cơ chế ĐÃ CHỨNG MINH (§7) | Nợ §7.4-242 về "chứng minh bằng trigger thật": ĐÓNG cho cơ chế clamp; bản guard cần driver 244 |
| 2 | playFalse sau fix | **0 hit mọi pass/pha** (12 ô + smoke) — tổng GIỮ 13 | §7.1 |
| 3 | J live ph1 | **29/29 rebuild, 0 trượt + smoke 2/2** — ĐẠT (§2) | Ít rebuild hơn 242 (35) vì decode nhanh hơn, tải nhẹ |
| 4 | J15 / J12 | **0/940, biên 0,318 s KHÔNG ĐỔI (đợt thứ 8)**; J15>15 s: 382, phân biệt thật 5; J12>12 s: 475, phân biệt thật 17 (§3) | Pool 911 → 940 |
| 5 | N11b | **n 50 → 52, median 2,502 → 2,474 s, ĐẠT 48/52** (c 2,278 + d 2,187 mới) (§4) | a/b không tính (loadPreClick ≥1,2) |
| 6 | RMS=0 (A) | **0 mẫu mọi pass** — chuỗi sạch 0 → 1 (§8) | Đợt sạch đầu tiên về RMS=0 kể từ 241 |
| 7 | PFR | **0/231** — ĐẠT (§11) | +6 lần load đợt này |
| 8 | Re-decode [270,300] | **5/5 nhanh hơn**, lũy kế 90/120 → 95/125 (§9) | long −6.672 s |
| 9 | Drift S2 | **113 cụm / 811 over-bar** — TỐT HƠN 242 (146/838) (§10) | Tải nhẹ, sampler TẮT |
| 10 | Flush ≥6 s | **ph1 1/34, mọi pha 1/49** — TỐT HƠN HẲN 242 (23/40, 32/61) (§6) | Chỉ long-first 6,702 s |
| 11 | Sampler v2 | **TẮT** (early-rate 1/16 = 6,2% ≤ 15%) — chuỗi BẬT 1 → 0 (§5) | Watcher không để lại log (bất thường quy trình — xem §5) |
| 12 | Thử nghiệm (A) | **cơ chế ĐẠT lần 6 + đồng hồ ĐẠT lần đầu → (A) ĐẠT CẢ HAI LẦN ĐẦU** (§14) | Đóng F-227-P2-2 → parent quyết |
| 13 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (tự thân); 4 file luồng khác trong cửa DECODE — ghi nhận, parent phán (§13) | Repo-1: 0 file trong cửa |
| 14 | Boot / reboot | **Reboot #195→#196 05:49:08Z, lần 15 liên tiếp**; mọi đo P3 trên #196, không gián đoạn (§13.2) | #195 sống 7.969 s |

**FULL PASS: KHÔNG** — T8-243: harness 5/6 trên #196 (webkit 86n2
TIMEOUT 124 — #39 TÁI DIỄN, kẹt cộng dồn 41 → 42 đề xuất) + O8
WebKit FAIL ×2 (chuỗi O8 1 → 0 ĐỨT); bản guard (A) chưa chạy driver
thật (bundle mới ở 244). Phần đo của P3: tất cả các thước P3 đều ĐẠT
hoặc tốt hơn đợt 242 (playFalse 0 hit + clamp thật tại mép, J live
29/29, J15 0/940, N11b ĐẠT 48/52, RMS=0 sạch, PFR 0, re-decode 5/5,
drift + flush tốt hơn hẳn).

## §2. J live (rebuild ph1) — 29/29, 0 trượt

- **Suite: tsc 0 lỗi; 141/141 PASS, 0 bad, exit=0** (chạy LẠI sau khi
  bổ sung guard, 07:04Z — xem §7.2; lần chạy trước guard 06:17Z
  cũng 141/141, 0 bad). Probe `reverseAudioWiring.ts` đã chứa fix
  dạng rút gọn lúc suite chạy lần đầu; chứa bản guard lúc chạy lại.
- **Smoke 1/1, exit=0** (06:18:01–06:20:59Z): decode đầu ph1 2,517
  s; rebuild ph1 n=2 (2,620 s + 1,614 s, preload 15 s → 0 trượt);
  re-decode ph2 n=1; playFalse 0/0; playOk 103/119; bundle
  `8Lc9feK-` cả hai đầu; `playClamped` 10 (xem §6 — gồm 1 lần tại
  mép dưới 270,5333, §7.3); holdLoopRestart 25; holdBranchRestart 0.
- **Driver `run-all243.sh` (pid 21521, BOOT_NUM=196,
  06:21:17–06:57:03Z):** 5 pass đều OK ngay attempt 1, exit=0, không
  chạy lại. Marker DECODE đặt 1 lần lúc driver khởi động, gỡ khi
  toàn bộ driver xong + trap. Tải máy lúc driver mở: load 0,39/0,99/
  1,24 (NHẸ — 242: 5,41/3,91/2,64); lúc kết thúc: 2,06/1,91/2,02.

| Pass | Rebuild ph1 | Decode đầu (s) | Decode ph1 max (s) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 9/9 | 8.873 | 8.873 (#1) | 9,660 s |
| a | 5/5 | 2.288 | 3.016 (#4) | 11,984 s |
| b | 5/5 | 2.345 | 3.239 (#4) | 11,761 s |
| c | 5/5 | 2.278 | 2.278 (#1) | 12,761 s |
| d | 5/5 | 2.187 | 2.576 (#5) | 12,424 s |

- **Tổng 29/29 rebuild ph1, 0 trượt; smoke 2/2 rebuild ph1.**
  (242: 35/35 — đợt này ít rebuild hơn vì decode nhanh hơn, preload
  dùng chậm hơn.)
- **Decode NHANH HƠN HẲN so với 242** (decode đầu 3,3–18,9 s →
  2,2–8,9 s; max ph1 18,896 s → 8,873 s; biên hẹp nhất 6,1–7,9 s
  → 9,7–12,8 s — hồi về mức 241). Nguyên nhân: tải máy nhẹ suốt đợt
  (load mở driver 0,39; long loadPreClick 0,79) + sampler v2 TẮT.
- Chờ poll tải giữa các pass: long OK 06:26:30 → a launch ~06:27;
  a OK 06:34:12 → b ~06:34; b OK 06:42:41 → c ~06:43; c OK 06:49:37
  → d ~06:50; d OK 06:57:03 (xem `driver-243.log`).

## §3. J15 — 0/940, biên 0,318 s KHÔNG ĐỔI (đợt thứ 8 liên tiếp)

- **J15: trượt 0/940; preload trung bình 17,91 s; kích hoạt nhanh-3x
  0/940 (0,0%); biên nhỏ nhất khi ĐỦ 0,318 s; trượt: [].**
  (242: 0/911, cùng biên 0,318 s.)
- **J15>15 s: 382 rebuild** (241: 379 → +3); **phân biệt thật
  (decode-sau >15 s): 5 — KHÔNG ĐỔI.**
- **J12>12 s: 475 rebuild** (241: 469 → +6); **phân biệt thật
  (decode-sau >12 s): 17 — KHÔNG ĐỔI.**
- **MISS MỚI đợt 243: 0** — cả 29 rebuild đợt này đều ĐỦ cả 3 luật
  (D12/H3/H2) theo `drule243-out.txt` ("tong rebuild moi dot 243:
  29", mọi dòng "du ca 3").
- Đánh giá ứng viên (pool 940 rebuild — xem `drule243-out.txt`):
  A-R2-gốc trượt 28/940; B-2max3+1 trượt 10/940; C-2med3+1 trượt
  15/940; D-sàn12 trượt 2/940; E-sàn75pct-max trượt 25/940;
  F-2max5+1 trượt 9/940; G-B+sàn75pct trượt 10/940 (biên nhỏ nhất
  khi ĐỦ đều 0,010 s trừ D: 0,391 s). P3 KHÔNG đề xuất đổi luật
  (J15 thực tế 0 trượt; các ứng viên chỉ là tham chiếu).
- **Vọt >2×: 61 cặp, 1 mới đợt 243** — long rebuild #7: decode
  3,502 s so với lần trước 1,220 s = 2,87×. (242: 60 cặp, 4 mới.)
- P4-243 đối chiếu J15/J12: CHƯA NỘP lúc P3 viết (xem §12.1).

## §4. N11b — n 50 → 52, median 2,502 → 2,474 s, ĐẠT 48/52

- a-243: decode-đầu 2,288 s, loadPreClick 2,10 → KHÔNG tính.
- b-243: decode-đầu 2,345 s, loadPreClick 2,96 → KHÔNG tính.
- c-243: decode-đầu 2,278 s, loadPreClick 0,30 → **TÍNH 2,278 s**.
- d-243: decode-đầu 2,187 s, loadPreClick 0,39 → **TÍNH 2,187 s**.
- **N11b: n=52; sorted=[1,296, 1,516, 1,675, 1,887, 1,907, 1,974,
  1,988, 2,005, 2,008, 2,074, 2,076, 2,089, 2,098, 2,16, 2,187,
  2,193, 2,211, 2,214, 2,219, 2,277, 2,278, 2,288, 2,338, 2,38,
  2,395, 2,473, 2,475, 2,53, 2,588, 2,592, 2,61, 2,64, 2,851, 3,107,
  3,286, 3,287, 3,318, 3,491, 3,576, 3,795, 3,823, 4,001, 4,048,
  4,139, 4,519, 4,561, 4,621, 4,693, 6,688, 6,734, 7,007, 8,874];
  median=2,474 s** (trung bình 2 giá trị giữa 2,473 + 2,475);
  **mean=3,078 s; ĐẠT (≤5 s)=48/52.** (242: n=50, median 2,502 s,
  mean 3,112 s, ĐẠT 46/50 — median ĐỔI −0,028 s, ĐẠT +2.)
- N11b baseline 240 (P3, n=46): median 2,474 s, mean 3,096 s, ĐẠT
  42/46 (nền so sánh — xem `final243-out.txt`).
- Long-243 THAM CHIẾU (không tính vào pool chính): decode-đầu
  8,873 s, loadPreClick 0,79 → ELIGIBLE (<1,2); n=53, median
  2,475 s, mean 3,187 s, ĐẠT 48/53.
- P4-243 đối chiếu N11b: CHƯA NỘP lúc P3 viết (xem §12.1).

## §5. Sampler v2 — TẮT (early-rate 6,2% ≤ 15%)

- **Early-rate watcher: KHÔNG ĐỂ LẠI LOG — bất thường quy trình.**
  Watcher được spawn lúc driver mở (pid 21700 theo lệnh khởi động)
  nhưng trên đĩa KHÔNG có file `early-rate243.log`, KHÔNG có file
  `early-rate-watcher243-nohup.out`, KHÔNG có cờ `SAMPLER243-ON`,
  và lúc kiểm (~07:11Z) không còn process watcher nào chạy;
  `driver-243-nohup.out` 0 B. Dòng khởi động watcher (nohup nền)
  dường như đã không thực thi — P3 ghi nhận để điều phối sửa cách
  spawn ở đợt sau (so sánh: watcher-242 chạy setsid/nohup
  02:54:31–03:08:48Z, có log đầy đủ).
- **Quyết định sampler được xác minh độc lập bằng tay:** P3 chạy lại
  `early-rate243.py` sau khi driver GO (gate CLEAR, log
  `early-rate243-manual.log`): long 1/10 flush ≥6 s (chỉ long-first
  6,702 s), a 0/6 → **EARLY-RATE long+a: 1/16 = 6,2% (ngưỡng 15%)
  → QUYET: KHONG chay sampler v2 (<= 15%)** — đúng luật (f)-221.
- Sampler chạy: **0 mẫu mọi pass** (`flush-pool243-out.txt`:
  "sampler v2 conc243-long/a/b/c/d: n=0 mau"). Decode 243 có
  sampler: n=49 dòng nhưng mọi chỉ số đều "?" (không có dữ liệu đo)
  → tương quan flush~sampler KHÔNG tính được (n=0 <3).
- **Chuỗi BẬT: 1 (242) → 0.** Lần TẮT này là đúng thiết kế (flush
  nhanh — chỉ 1/34 ph1 ≥6 s, xem §6), KHÔNG phải lỗi đo.
- Không cờ `SAMPLER243-ON` nào khác; không log concurrency nào
  ngoài `concurrency243.py` (script, chưa chạy do sampler tắt).

## §6. Flush / playClamped / playOk

- **Flush ≥6 s: ph1 1/34, mọi pha 1/49** (242: 23/40 ph1, 32/61
  mọi pha — **TỐT HƠN HẲN**; long ph1 1/10 (chỉ first 6,702 s),
  a/b/c/d 0/6 mỗi pass). Flush max ph1 (s): long 6,702, a 2,753,
  b 2,723, c 2,975, d 2,938. Smoke flush đầu 1,897 s, max ph1
  2,220 s.
- Flush pool (155 file — đã gồm 243): first (cold) ph1 n=137
  med 2.409 mean 3.162 max 17.898; rebuild ph1 n=856 med 3.216
  mean 4.225 max 16.669; re-decode ph2 n=132 med 1.912 mean 2.572
  max 11.486; all ph1 n=993 med 3.100 mean 4.078 max 17.898.
  (242: first n=132 med 2.428; rebuild n=827 med 3.394; re-decode
  n=127 med 1.988; all ph1 n=959 med 3.149.)
- Tương quan: flush~load1mean r=+0,213 (n=1.442); flush~cpumean
  r=+0,385. flush/tổng decode: n=1.442 min 0,48 med 0,85 mean 0,84
  max 0,96. Decode CHẠM flush≥6000 ms (243): n=1 (long first ph1
  flush=6.702 decode=8.873).
- **Demux >900 ms: 2 trong đợt 243** (long first 1,931 s, long
  rebuild 906 ms); **lũy kế pool 46 → 48.**
- **playClamped: ph1 16 (long 0, a 6, b 1, c 3, d 6) + smoke ph1 4;
  ph2 22 (long 6, a 3, b 4, c 3, d 6) + smoke ph2 6. Tổng chính
  38; smoke 10; TỔNG 48.** (242: ph1 18, ph2 20, smoke 1 — tổng
  39.) **Trong 48 lần: 46 lần ở ph 300,2–300,5 (mép TRÊN, nhánh
  tickEntry (iii)); 2 lần ở ph 270,5333 (mép DƯỚI, nhánh C3-LOOP
  (i)) — c ph2 idx 6302 + smoke ph2 idx 3564 (xem §7.3).** Đây là
  lần đầu clamp (i) nổ tại mép dưới trong driver thật.
- **playOk:** ph1 1.415 (long 424, a 261, b 248, c 242, d 240); ph2
  608 (long 126, a 125, b 122, c 110, d 125); smoke 103/119.
  (242: ph1 1.264, ph2 559; smoke 78/92 — đợt này nhiều hơn vì
  nhiều record hơn do lấy mẫu nhanh dưới tải nhẹ.)
- partialFail = 0 mọi pass/pha.
- P4-243 đối chiếu: CHƯA NỘP lúc P3 viết (xem §12.1).

## §7. playFalse — 0 hit + CLAMP (i) NỔ TẠI MÉP 270,5333 (driver thật) + GUARD (A) ĐÚNG GỐC

### 7.1. Đợt 243 — 0 hit (kiểm trực tiếp `pf243-out.txt` + counter JSON)

| Pass | ph1 playFalse Δ | ph2 playFalse Δ | ph1 playOk Δ | ph2 playOk Δ | holdBranchRestart Δ |
|---|---|---|---|---|---|
| long | 0 | 0 | 424 | 126 | 0 |
| a | 0 | 0 | 261 | 125 | 0 |
| b | 0 | 0 | 248 | 122 | 0 |
| c | 0 | 0 | 242 | 110 | 0 |
| d | 0 | 0 | 240 | 125 | 0 |
| smoke | 0 | 0 | 103 | 119 | 0 |

- **Tổng playFalse đợt 243 = 0 — tổng qua 231–243 GIỮ 13 hit**
  (231:2, 232:2, 233:3, 234:0, 235:1, 236:1, 237:0, 240:1, 241:3,
  242:0, 243:0).
- **Số lần replay (holdLoopRestart Δ>0) tại ph ≤270,6 — đếm độc lập
  từ JSON (script `/tmp/p3-243-clamp-scan.py`, không dùng lại số
  P4): TỔNG 307 (ph1 243, ph2 64): a 62 (48+14), b 58 (45+13),
  c 46 (38+8), d 48 (39+9), long 82 (70+12), smoke 11 (3+8).
  Không lần nào hlr nhảy >1 giữa 2 record kề (đếm chính xác, không
  ước lượng).** Trong 307 lần: 2 lần có clamp tại mép (xem §7.3);
  305 lần còn lại lặp thành công ngay vì đoạn nằm TRONG cửa sổ mới
  — giống 3 lần tái diễn đúng mép đợt 242 (a idx 1226, c idx 1294,
  d idx 1317). (242: P4 đếm độc lập 263 lần, tất cả không clamp,
  không false.)

### 7.2. Guard (A) đúng gốc — parent QUYẾT (k)-242, F-242-P4-4

- **Spec (A) gốc (P4-241 §9, P3-241 §7.5 đồng ý y hệt):** trong vòng
  C3-loop (~587–612), TRƯỚC khi phát lại cùng đoạn, áp cùng luật
  clamp như 2 đường kia: dùng
  `slot.player.clampSampleOffsetToWindow(segStartSample)` **khi cờ
  `windowJustRebuiltAtCtxSec` còn tươi (≤ 3 s)** và điểm bắt đầu
  ngoài cửa sổ **≤ 1 s** → clamp về mép, đếm `playClamped++`, phát
  từ điểm đã clamp, **và CẬP NHẬT `slot.segStartSample`**; nếu ngoài
  cửa sổ > 1 s (playhead nhảy/seek thật) thì KHÔNG gọi `playSegment`
  mà chỉ đặt segActive=false KHÔNG đếm playFalse — để hold-branch
  restart cùng tick bắt đoạn mới tại playhead đang giữ.
- **Dạng rút gọn đợt 242 LỆCH (A):** clamp vô điều kiện, không
  guard tươi, không gate khoảng cách (P3-242 §7.2 thừa nhận lệch;
  parent (k)-242 yêu cầu bổ sung).
- **Patch đợt 243** (áp 06:58Z, gate CLEAR 06:57:34Z, sau khi driver
  GO 06:57:03Z — KHÔNG động vào driver đang chạy):
  `apps/web/src/lib/reverseAudioWiring.ts` dòng 587–622 (thay 4
  dòng rút gọn bằng guard đầy đủ, theo đúng mẫu nhánh (ii)/(iii)
  dòng 666–685 + 940–971: `fresh = ctxT − windowJustRebuiltAtCtxSec
  ≤ 3`; `outsideBy ≤ sr` (sr = mẫu/giây = 1 s); ngoài > 1 s →
  `skipReplay=true` → `segActive=false; continue` — KHÔNG gọi
  `playSegment`, KHÔNG đếm `playFalse`).
  **KHÔNG xóa cờ trong nhánh (i)** (khác (ii)/(iii)): nhánh (i) chỉ
  lặp đoạn cũ, không bắt đoạn mới — xóa cờ sẽ làm nhánh (ii) cùng
  tick mất clamp khi (i) thất bại vì lý do khác. Lý do ghi trong
  comment code.
- **md5 source: `61cac9282a3e8dd8e1e6d781b5bf5d09` (rút gọn) →
  `5ebec720ac1cd1100f817d99a201294a` (có guard)** — kiểm lại sau khi
  áp, chỉ 1 lần sửa duy nhất.
- **Mock test trên bản GUARD** (`reverseAudio243P3.test.ts`, chạy
  06:59Z — sau khi áp guard, TRƯỚC khi viết LIMITS):
  - **Kịch bản A (ép trigger — ngoài mép 67 mẫu = 0,0670 s):**
    lần lặp 1: pc+1, po+1, hlr+1, pf+0, hbr+0, relStart=0 (clamp
    về đúng mép dưới); lần lặp 2: pc+0, po+1, hlr+1, pf+0.
    **PASS** — guard tươi (rebuild→lặp ~0,2–0,3 s < 3 s) + ngoài
    67 mẫu ≤ 1 s → clamp nổ đúng chỗ, y hệt bản rút gọn.
  - **Kịch bản B (đối chứng 242 — trong cửa sổ 33 mẫu):** lần lặp
    1: pc+0, po+1, hlr+1, pf+0, relStart=0,033; lần lặp 2: pc+0,
    hlr+1, pf+0. **PASS** — test vẫn phân biệt trong/ngoài cửa sổ.
  - **Đối chứng không-fix** (`ab-nofix243.ts` + bản copy wiring gỡ
    4 dòng fix — chạy TRƯỚC khi bổ sung guard, không động file
    fix): cùng kịch bản A cho pf+1, hbr+1, po+1, pc+1, hlr+0 —
    **đúng chữ ký 3 hit đợt 241**. Lần lặp 2: pc+0, hlr+1, pf+0.
- **Nhánh skip > 1 s KHÔNG có kịch bản mock riêng** (ghi rõ trong
  header file test — KHÔNG giấu): đoạn sống 0,5 s < khoảng
  bước-xuống 1,067 s nên sự kiện skip rơi trong vòng freeze loop
  không xác định thời điểm (phụ thuộc rebuild hoàn tất trước hay
  sau tick hết hạn) — test qua harness hiện tại sẽ flaky. Nhánh này
  chỉ kiểm bằng đọc code theo đúng văn bản (A) + mẫu nhánh
  (ii)/(iii); chế độ lỗi của nó là lành ((ii) bắt đoạn mới cùng
  tick, không im lặng, không false). P3/P4-244 có thể bổ sung test
  skip nếu cần.
- **Suite + tsc sau guard: 141/141 PASS, 0 bad; tsc 0 lỗi**
  (chạy 07:04Z — xem §2).

### 7.3. Kiểm chứng bằng trigger thật — clamp (i) NỔ TẠI MÉP 270,5333 (driver thật, lần đầu)

P3 quét TỪNG lần `playClamped` tăng trong cả 6 JSON (script
`/tmp/p3-243-clamp-scan.py` — đọc `records[].c.playClamped`,
phân pha theo `ph2`): 48 lần, 46 lần ở mép trên 300,2–300,5
(nhánh (iii)) + **2 lần ở mép dưới 270,5333 (nhánh (i))**:

- **c ph2 idx 6302** (bundle `8Lc9feK-`, fix rút gọn): ph đóng băng
  **270,53333333333336**; bước idx 6301→6302 (cùng 1 bước ghi):
  `playClamped 5→6 (+1)`, `holdLoopRestart 67→68 (+1)`,
  `playOk 324→325 (+1)`, `playFalse 0 (+0)`,
  `holdBranchRestart 0 (+0)`, `windowRebuilds 6→7` (rebuild vừa
  hoàn tất đúng tick này); rms 0,3175→0,341 (tiếng vẫn lên, không
  khoảng lặng). **Đúng chữ ký mock A lần lặp 1** (pc+1, po+1,
  hlr+1, pf+0, hbr+0) — chỉ khác: ở driver thật, rebuild hoàn tất
  CÙNG tick với lần lặp (đúng hình học 3 hit 241: rebuild #4 của d
  xong thì hit xảy ra).
- **smoke ph2 idx 3564** (bundle `8Lc9feK-`, fix rút gọn): ph đóng
  băng **270,53333333333336**; bước idx 3563→3564:
  `playClamped 9→10 (+1)`, `holdLoopRestart 49→50 (+1)`,
  `playOk 195→196 (+1)`, `playFalse 0 (+0)`,
  `holdBranchRestart 0 (+0)`, `windowRebuilds 4` (không đổi —
  rebuild đã xong trước tick này); rms 0,2519→0,2792. **Cùng chữ
  ký mock A.**
- Cả 2 lần đều ở **pha 2** (re-decode [270,300]) — playhead đi xuống
  tới 270,5333 và đóng băng trong lúc rebuild; khác 3 hit 241 (ở
  pha 1) nhưng cùng mép, cùng ph đóng băng, cùng chữ ký.
- **Kết luận: clamp nhánh (i) ĐÃ NỔ tại mép dưới trong driver thật
  — fingerprint lần này KHÁC 0.** Đây chính là bằng chứng trigger
  thật còn thiếu ở đợt 242 (§7.3-242: "clamp (i) KHÔNG hề nổ tại
  mép 270,6 — fix CHƯA kiểm chứng bởi trigger thật").

### 7.4. Nợ sửa playFalse — ĐÓNG CHO CƠ CHẾ CLAMP; BẢN GUARD CẦN DRIVER 244 (đính chính trung thực)

- **ĐÓNG nợ "chứng minh bằng trigger thật" cho CƠ CHẾ clamp:**
  mock A (guard) + 2 lần clamp thật tại mép (driver, fix rút gọn)
  cùng chữ ký pc+1/po+1/hlr+1/pf+0/hbr+0 tại ph 270,5333 — cơ chế
  "clamp về mép rồi lặp sạch thay vì false" đã có bằng chứng đo
  được ở cả hai tầng (mock + driver thật).
- **ĐÍNH CHÍNH — 2 lần clamp thật chạy trên FIX DẠNG RÚT GỌN
  (bundle `8Lc9feK-`), KHÔNG phải bản guard:** guard được áp vào
  source lúc 06:58Z, SAU khi driver kết thúc 06:57:03Z; P3 KHÔNG
  rebuild bundle giữa đợt (đúng quy ước: 1 bundle/đợt). Mock A
  chứng minh guard KHÔNG chặn clamp tại mép (tươi + ≤1 s → clamp
  nổ), nhưng **bản guard chưa chạy driver thật lần nào** — bằng
  chứng driver cho bản guard phải chờ đợt 244 (build bundle mới
  chứa guard rồi chạy driver). P3 KHÔNG tuyên bố "bản guard đã làm
  việc trong driver thật".
- **Nợ còn lại → P3/P4-244:** (1) build bundle chứa guard
  (md5 `5ebec720…`) + chạy driver; (2) test skip > 1 s nếu cần
  (xem §7.2); (3) đối chiếu P4-243 (xem §12.1 — P4 chưa nộp lúc
  P3 viết).
- **(A) GIỮ làm lệ đứng** tới khi parent quyết (xem §14).

## §8. RMS=0 (A) — 0 mẫu mọi pass — chuỗi sạch 0 → 1

- **RMS=0 (A) sau tiếng đầu: 0 mẫu ở cả 6 pass** (long/a/b/c/d/
  smoke — `final243-out.txt` + `extract243-out.txt`): idx=[] mọi
  pass. **(B) chuỗi ≥3 = 0 mọi pass.**
- Tiếng đầu idx: long 216, a 194, b 145, c 171, d 163, smoke 138.
  (242: long 130, a 168, b 170, c 179, d 175, smoke 185.)
- **Chuỗi sạch 0 → 1** (đợt sạch đầu tiên về RMS=0 kể từ 241 —
  242 có 1 mẫu b ph1 idx 2865 nên chuỗi GIỮ 0). Nợ (1)-224 vẫn mở
  (cần chuỗi sạch dài hơn).
- P4-243 đối chiếu RMS=0: CHƯA NỘP lúc P3 viết (xem §12.1).

## §9. Re-decode [270,300] — 5/5 nhanh hơn

- long −6.672 s (lần 1 decode 8,873 s vs lần 2 2,201 s; chênh
  flush −5,067 s), a −385 ms, b −410 ms, c −775 ms, d −399 ms.
- **Lũy kế: 90/120 (qua 242) + 5/5 = 95/125.**
- Smoke: re-decode ph2 n=1 (không tính vào 5 pass chính).
- P4-243 khớp: CHƯA NỘP lúc P3 viết (xem §12.1).

## §10. Drift S2 — cụm + over-bar đều GIẢM (113 cụm / 811 over-bar)

- **Cluster: 113 (long 26, a 28, b 23, c 20, d 16)** — GIẢM 33 so
  với 146 đợt 242 (long 39, a 30, b 19, c 36, d 22).
- **Over-bar mẫu S2: 811 (long 160, a 176, b 169, c 152, d 154)**
  — GIẢM 27 so với 838 đợt 242 (long 195, a 150, b 98, c 216,
  d 179). Đối chiếu thô (analyze): FROZEN over-bar 800 (long 156,
  a 175, b 167, c 150, d 152) + MOVING 12 (long 5, a 1, b 2, c 2,
  d 2) = 812 (5 pass chính); + smoke FROZEN 74 + MOVING 2 = 76;
  tổng thô 888. S2 thấp hơn thô 1 mẫu (long) — cùng hướng như 242
  (S2 thấp hơn thô 13).
- THO med/p90/max (probe KẾT LUẬN): long 0,111/0,381/0,711;
  a 0,126/0,400/0,752; b 0,126/0,381/0,685; c 0,130/0,381/0,752;
  d 0,133/0,367/0,685; smoke 0,133/0,333/0,859.
  (242: long 0,170/0,437/1,378; a 0,156/0,478/0,763; b 0,130/0,411/
  0,570; c 0,163/0,463/0,693; d 0,141/0,463/1,019; smoke 0,233/
  0,470/1,259 — med/p90/max đều thấp hơn đợt này.)
- S2 kept: xem `longA243-dive-{long,a,b,c,d}.log` (113 cụm).
- holdMax (countersEnd JSON — số CHUẨN): long 2,804 s, a 1,710,
  b 1,881, c 1,460, d 1,852, smoke 3,019 (probe countersEnd;
  analyze ghi cùng số — KHÔNG chênh như 242: hold dài nhất của
  smoke đợt này ở PH1, không còn lớp F-230-P4-10).
  (242: long 4,098, a 2,839, b 2,490, c 2,760, d 2,740, smoke
  4,809 — mọi pass đều NGẮN HƠN đợt này.)
- Ghi nhận: drift tốt hơn toàn diện — trùng với tải máy nhẹ (load
  mở driver 0,39; decode nhanh; flush nhanh; sampler TẮT). Đây là
  drift do TẢI (nhẹ đi), không phải do fix (A) — fix chỉ chạm
  guard clamp, không động logic drift/hold; playOk/holdLoopRestart
  vẫn chạy bình thường (hlr 25–84/pass).
- P4-243 §7: CHƯA NỘP lúc P3 viết (xem §12.1).

## §11. PFR — 0/231

- **0 record pfr trong cả 6 JSON** (41.381 record theo analyze;
  recCount 41.375 — chênh 6 do record cuối ghi sau snapshot
  recCount, cùng lớp 242 — không ảnh hưởng PFR=0).
- **Lũy kế: 225 (qua 242) + 6 lần load đợt 243 = 231.**
- P4-243 khớp: CHƯA NỘP lúc P3 viết (xem §12.1).

## §12. Đối chiếu P4-243 — KHỚP 14/14 (bổ sung 07:47Z, gate CLEAR 07:47:43Z)

- P4-243 nộp cờ 07:45Z (`PHASE9_ROUND243_P4_LIMITS.md`, 37.611 B /
  `c99243c0`). P4 chạy lại độc lập mọi script P3 (analyze243.py,
  pf243.py, final243.py) + script riêng trên cùng 6 JSON; quy ước
  đếm đã thống nhất trước khi phán (F-242-P4-13). **Kết quả P4
  §14: KHỚP TOÀN BỘ 14 HẠNG MỤC** (P4 đọc LIMITS P3 bản 07:30Z,
  43.167 B — bản sau bổ sung P1, trước các đính chính đơn vị
  dưới đây).

| # | Hạng mục | P3 | P4 độc lập | KHỚP |
|---|---|---|---|---|
| 1 | playFalse | 0 mọi pass/pha (§7.1) | 0 mọi pass/pha | KHỚP |
| 2 | playClamped | 48 (ph1 16 + ph2 22, smoke 4+6; 46 @300.x + 2 @270,5333) (§6) | 48 (long 0/6, a 6/3, b 1/4, c 3/3, d 6/6, smoke 4/6; 46 @300,27–300,53 + 2 @270,5333) | KHỚP |
| 3 | playOk | ph1 1.415 / ph2 608, smoke 103/119 (§6) | ph1 1.415 (424/261/248/242/240), ph2 608 (126/125/122/110/125), smoke 103/119 | KHỚP |
| 4 | RMS=0 (A) | 0 mẫu cả 6 pass (§8) | 0 mẫu cả 6 pass | KHỚP |
| 5 | J live | 29/29 ph1 + smoke 2/2 (§2) | 29/29 (9+5+5+5+5) + smoke 2/2 | KHỚP |
| 6 | J15/J12 | 382/5; 475/17; 0/940, biên 0,318 s (§3) | 382/5; 475/17; 0/940, biên 0,318 s | KHỚP |
| 7 | Vọt >2× | 61 cặp, +1 long #7 2,87× (§3) | 61 cặp, +1 long #7 2,87× (1,220→3,502 s) | KHỚP |
| 8 | N11b | n=52, median 2,474, mean 3,078, ĐẠT 48/52; THAM CHIẾU n=53 (§4) | n=52, median 2,474, mean 3,078, ĐẠT 48/52; THAM CHIẾU n=53 (median 2,475, mean 3,187, ĐẠT 48/53) | KHỚP |
| 9 | Flush ≥6 s | ph1 1/34, mọi pha 1/49 (§6) | ph1 1/34, mọi pha 1/49 | KHỚP |
| 10 | Demux >900 ms | 2 (long first 1.931, rebuild 0,906) (§6) | 2 (giống hệt) | KHỚP |
| 11 | Re-decode | 5/5 nhanh hơn (§9) | 5/5 (long −6.672 s, a −385 ms, b −410 ms, c −775 ms, d −399 ms) | KHỚP |
| 12 | Drift/analyze | 113 cụm / 811 over-bar; analyze 2.420 dòng (§10) | 113 cụm (26/28/23/20/16) / 811 over-bar (160/176/169/152/154); analyze P3 vs P4 **diff rỗng, 2.420 dòng** | KHỚP |
| 13 | PFR | 0/231 (§11) | 0 record pfr cả 6 pass; lũy kế 0/231 | KHỚP |
| 14 | Sampler | TẮT, early-rate 1/16 = 6,2% (§5) | TẮT, early-rate 1/16 = 6,2% (chạy lại độc lập) | KHỚP |

- **Replay tại ph ≤270,6: P3 307 (ph1 243, ph2 64 — a 48/14,
  b 45/13, c 38/8, d 39/9, long 70/12, smoke 3/8); P4 đếm độc lập
  307 (cùng từng số).** Trong 307: 2 clamp (c idx 6302 + smoke
  idx 3564), 0 false — cả hai luồng cùng kết luận (P3 §7.3,
  P4 §6.2/§6.3). P4 §6.2 xác nhận độc lập từng ca (c: rebuild
  6→7 cùng tick, rms 0,341; smoke: rb giữ 4, clamp ở lần loop
  replay sau trong lúc hold tại mép).

### §12.2. Hai lỗi của P3 do P4 phát hiện — ĐÃ SỬA trong bản này (07:47Z)

- **(1) Lũy kế re-decode SAI số học:** P3 §9 ghi "95/120" —
  **sai** (90/120 qua 242 + 5/5 = **95/125**; mẫu số tăng 120 →
  125). P4 §7 ghi đúng 95/125. **P3 đã sửa §9 + §1 (hàng 8)
  thành 95/125.**
- **(2) Đơn vị long re-decode SAI:** P3 §9 ghi "long −6.672 ms" —
  **sai** (raw `final243-out.txt`: chenh tong = −6672 ms =
  **−6.672 s**; lần 1 decode 8,873 s vs lần 2 2,201 s; chênh flush
  −5,067 s). **P3 đã sửa §9 thành −6.672 s.** Kiểm lại toàn bộ
  LIMITS, lỗi đơn vị ms→s còn ở §2 (bảng J live: header "(ms)" +
  "decode đầu ph1 2,517 ms" + "max ph1 18,896 ms → 8,873 ms"),
  §4 (decode-đầu a/b/c/d + long THAM CHIẾU), §5 (early-rate
  6,702 ms), §6 (flush max, smoke flush, demux long first
  1,931 ms) — **đã sửa hết trong bản này** (nguyên nhân: script
  xuất số ms nguyên (8873, 6702), P3 đổi sang giây thập phân
  nhưng giữ nhãn "ms" ở nhiều chỗ; các giá trị số đều đúng, chỉ
  sai nhãn đơn vị — a/b/c/d re-decode −385/−410/−775/−399 ms
  vốn đã đúng đơn vị ms nên không đổi).
- **Đính chính ngược — P4 cũng sai 1 chỗ:** P4 §14 ghi "số chênh
  flush −5.067 ms ghi đúng đơn vị ms" — **SAI** (raw: chenh flush
  = −5067 ms = **−5,067 s**; −5,067 ms ≠ −5067 ms). P3 ghi đúng
  −5,067 s ở §9 sau khi sửa. Lỗi này của P4 không ảnh hưởng số đo
  (chỉ là lời đính chính trong §14), ghi để parent/T10 biết —
  không gán F-number (P4 đã nộp cờ; parent phán nếu cần).
- **Lưu ý:** P4 §7 cũng ghi header bảng "decode đầu (ms)" với giá
  trị 8,873 / 2,288… (giây) — cùng lớp lỗi nhãn đơn vị như P3;
  giá trị số của P4 đều đúng. Không ảnh hưởng đối chiếu (14/14
  KHỚP về giá trị).
- **P4 §0 verdict:** harness 55/56 ×3 (chỉ N2a, lần 45); fix (A)
  ĐÃ ĐƯỢC KIỂM CHỨNG (live + ép trigger); nợ 242 ĐÓNG cho cơ chế
  clamp; đính chính phạm vi theo P3 §7.4 (2 lần live chạy trên
  bundle rút gọn; bản guard chưa chạy driver thật — chờ 244);
  fail-stop F-240-P4-1 VẪN GIỮ. P4 §5: mock ép trigger A/B 17/17
  PASS (P4 chạy lại độc lập test guard, 2 test PASS).

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| Smoke | 06:18:01 | 06:20:59 | smoke | exit=0; load gate 1,31 |
| Driver | 06:21:17 | 06:57:03 | long+a+b+c+d | exit=0; 5/5 OK att1; marker đặt 1 lần, gỡ khi toàn bộ driver xong + trap |

- **(A): marker DECODE đầu tiên của P3: 06:18:01Z (42m10s sau khi
  đợt mở 05:35:51Z)** — KHÔNG mở DECODE trong 10 phút đầu đợt.
  Suite chạy 06:16–06:17:45Z KHÔNG mở DECODE (tsc + node test).
  Fix guard + probe 243 + test mock chạy 06:03–06:17Z KHÔNG mở
  DECODE (gate CLEAR trước mỗi lần ghi repo).
- **Lần kiểm gate của P3:** test mock + probe CLEAR 06:11:58Z;
  smoke CLEAR 06:18:01Z (chuỗi `&&` trong `run-smoke243.sh`);
  driver CLEAR 06:21:17Z; guard fix CLEAR 06:57:34Z (sau GO);
  test file CLEAR (cùng lượt 06:57:34Z); suite chạy lại 07:04Z
  (sau GO, không marker); analysis CLEAR 07:05:12Z (chuỗi `&&`,
  mọi bước kiểm lại W1 sau bước — log `analysis243.log` không có
  dòng "W1 MO GIUA BUOC"); early-rate chạy tay CLEAR ~07:1xZ;
  ghi LIMITS này CLEAR 07:21:54Z.
- **Cửa W1 trong đợt 243 (theo P3): KHÔNG CÓ cửa nào P3 gặp.**
  T4-243 ở chế độ check-only (gate0 không đạt — POSTBOOT #196
  FAIL sơ bộ, xem §15) nên KHÔNG đặt marker W1-ACTIVE nào:
  `poll-t4.log` có 0 lần nhắc "W1"; cờ duy nhất T4 theo dõi là
  decode-flag (0 lúc 06:17:51Z poll #42 → 1 lúc 06:18:36Z poll
  #43 — chính là marker DECODE smoke của P3). Mọi probe ghi
  abortedW1=false, wroteDuringW1=false.
- **ĐÍNH CHÍNH T56-243 (ghi nhận, parent phán):** T56 ghi "cửa W1
  ≈06:17:36–06:21:07Z (6 dòng bỏ qua)" — **P3 xác minh là GÁN
  NHẦM:** watcher của T56 ức chế log cả trong cửa W1 LẪN DECODE
  mà không phân biệt được trong log skip; hồ sơ chính xác của T4
  (`poll-t4.log`: decode-flag=0 lúc 06:17:51Z → 1 lúc 06:18:36Z;
  0 lần nhắc "W1") + log smoke của P3 ("gate sach" 06:18:01Z) cho
  thấy cửa đó là DECODE (marker smoke của P3 đặt 06:18:01Z), KHÔNG
  phải W1. Phần 06:17:36–06:18:01Z (25 s trước marker smoke) nằm
  trong độ bất định đồng hồ ±33 s xuyên luồng — không kết luận
  được có W1 ngắn hay không; T4 giữ hồ sơ chính xác (chưa nộp cờ
  lúc P3 viết).
- **Quét cửa DECODE** (`find -newermt`, biên tường minh; đồng hồ
  các luồng lệch ~±33 s):
  - Cửa smoke 06:18:01–06:20:59Z: **1 file ngoài round243-p3:**
    P4 `round243-p4/scratch/playfalse-ab243-p4.ts` (mtime
    06:19:12Z — rõ ràng trong cửa, +1m11s sau khi marker mở).
  - **BỔ SUNG sau khi nộp cờ (07:28Z, gate CLEAR 07:28:54Z):**
    P1-243 nộp cờ 07:27Z và **tự báo F-243-P1-1 — 1 sự kiện trong
    cửa smoke:** `server/render/src/test_nested_adjsplit243.js`
    mtime gốc **06:18:02.910Z** (+1,9 s sau khi marker smoke lên
    06:18:01Z). Quét cửa smoke của P3 (chạy ~07:1xZ) KHÔNG thấy
    file này vì mtime của nó đã bị ghi đè lúc 07:04:01Z — P1-redo
    sửa mô hình đo của file SAU khi marker gỡ (gate-check CLEAR
    07:03:16Z). P3 ghi nhận theo tự báo của P1 (P1-243 §5) — KHÔNG
    gán lại số vi phạm, T10/parent phán. Lưu ý: +1,9 s nằm trong
    độ bất định đồng hồ ±33 s xuyên luồng, nhưng P1 tự báo nên
    P3 ghi nhận (khác 7 file T8 ở vùng biên — không ai tự báo).
  - Cửa driver 06:21:17–06:57:03Z: **2 file ngoài round243-p3:**
    P1 `round243-p1/reboot196-note.md` (mtime 06:34:03Z — rõ ràng
    trong cửa, +12m46s); T2 `round243-t2/write-limits243.py`
    (mtime 06:23:41Z — rõ ràng trong cửa, +2m24s; LIMITS của T2
    thì viết sau GO với 10 lần chờ gate — xem §15).
  - **Repo-1: 0 file trong cả 2 cửa.**
  - Vùng biên ±33 s trước khi driver mở (06:20:44–06:21:17Z):
    7 file của T8 (`round243-t8/smoke/attempt1/
    run-chromium-84l10.log` + 6 file `l10-scratch-chromium/`,
    tất cả mtime 06:21:13,96Z — 3 s trước khi marker driver mở,
    14 s sau khi marker smoke gỡ) — **TRONG độ bất định ±33 s nên
    KHÔNG kết luận được** (1 sự kiện ghi, cùng 1 giây).
  - P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent
    phán (tiền lệ 241/242).
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 243
  (tự thân).** Mọi lần ghi repo của P3 (fix guard, test, LIMITS,
  paths) đều sau gate CLEAR và ngoài cửa DECODE. Mọi lần ghi
  hidden_files (analysis outputs, suite log) đều sau GO 06:57:03Z
  hoặc gate CLEAR.

### 13.2. Reboot #195→#196 giữa đợt — ẢNH HƯỞNG LÊN ĐO P3: KHÔNG GIÁN ĐOẠN

- Reboot **#195→#196 lúc 05:49:08Z** (btime 1796536148; boot_id mới
  `a8b69959-304b-442b-954c-d167b9ed5c90`), **lần thứ 15 liên tiếp**;
  #195 sống 7.969 s. Kiểm trực tiếp lúc mở đợt + lúc viết:
  `/proc/stat` btime 1796536148, boot_id khớp, uptime từ 05:49:08Z.
- Reboot xảy ra TRƯỚC khi P3 đo bất cứ gì (smoke 06:18:01Z là lần
  đo đầu tiên) — **số đo P3 toàn bộ trên #196, không bị ảnh hưởng**;
  kit P3 (copy từ round242-p3, sed 242→243) dựng xong ~06:03–06:08Z
  trên #196; mock test + suite + driver + analysis đều trên #196.
- **Driver KHÔNG chạy lúc reboot — không có gì chết theo reboot:**
  reboot 05:49:08Z; lần đo đầu tiên của P3 là smoke 06:18:01Z
  (29 phút SAU reboot), driver 06:21:17–06:57:03Z. Không process
  đo nào của P3 đang chạy lúc reboot (P3 chỉ đọc/phân tích trước
  đó); không JSON nào bị mất giữa chừng; không lần đo nào phải
  chạy lại.
- **/tmp (tmpfs wipe): P3 KHÔNG mất gì.** P3 không có file /tmp nào
  từ trước reboot mà phép đo cần: cả 2 file /tmp P3 dùng trong đợt
  đều tạo SAU reboot (`/tmp/p3-243-guard-patch.txt` 06:28Z,
  `/tmp/p3-243-clamp-scan.py` 07:10Z — kiểm mtime trực tiếp lúc
  bổ sung). File /tmp mất do wipe là của P1
  (`/tmp/probe243-plainshift.ts` — P1-243 §7), không phải của P3.
- **hidden_files (đĩa bền): CÒN NGUYÊN.** Kit `round243-p3/` copy
  từ round242-p3 + sed 242→243, dựng ~06:03–06:08Z SAU reboot;
  mọi script/output/JSON (smoke + 5 pass + analysis + suite log)
  đều tạo trên #196 và còn đủ trên đĩa lúc bổ sung (kiểm `ls`
  trực tiếp 07:57Z). Không file nào của P3 cần khôi phục.
- **KHÔNG chạy lại phần nào; KHÔNG viết lại verdict nào:** không
  phép đo nào của P3 chạy trên #195 (mock + suite + smoke +
  driver + analysis đều trên #196) nên không có verdict nào đo
  trên #195 để viết lại — đúng chỉ thị follow-up.
- T01-243: kiểm boot cuối ~05:46Z (trước reboot — đúng lúc kiểm)
  rồi viết/nộp cờ 05:53:50Z mà không kiểm lại, nên câu "KHÔNG có
  reboot mới trong đợt 243" đã lỗi thời ngay lúc nộp (xem §0 —
  đính chính timeline, cùng mẫu (n)(12)-242); T01 đã append §170
  GAP lúc 06:02Z sau khi parent đóng 242.
- Hậu quả phụ: #196 là CELL TRẦN (không replay — xem T56-243 §1;
  T8 O8 WebKit FAIL ×2 trên #196) — nhưng driver P3 không cần
  GST/provisioning nên không ảnh hưởng số đo P3.

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ ĐẠT LẦN 6, ĐỒNG HỒ ĐẠT LẦN ĐẦU → (A) ĐẠT CẢ HAI LẦN ĐẦU

- **Cơ chế: ĐẠT lần 6.** P3 KHÔNG mở DECODE trong 10 phút đầu đợt
  (05:35:51–05:45:51Z): marker DECODE đầu tiên 06:18:01Z (smoke),
  42m10s sau khi đợt mở. 5/5 lần nặng (long+a) chạm slot — lần 2
  liên tiếp 5/5 (xem P2-243 §5: P2 xác nhận "P3 CHƯA mở DECODE tới
  06:07Z" — khớp log P3). Chuỗi cơ chế: (k)-242 ghi ĐẠT lần 5 →
  **lần 6**.
- **Đồng hồ: ĐẠT lần đầu.** P2-243: đồng hồ media **4/4 pass ĐẠT
  lần đầu** kể từ khi theo dõi (a/b/c/d đều ĐẠT — P2-243 §5, đã
  nộp 06:13Z). Chuỗi đồng hồ: KHÔNG ĐẠT lần 5 ở 242 → **ĐẠT lần
  đầu ở 243**.
- **Kết luận: (A) ĐẠT CẢ HAI tiêu chí LẦN ĐẦU TIÊN** (cơ chế +
  đồng hồ). P2-243 đề xuất ĐÓNG F-227-P2-2 — **parent quyết**
  (xem §15). **(A) GIỮ làm lệ đứng** tới khi parent quyết (theo
  (k)-242 + (m)-242).
- Lưu ý: P2-243 §5 ghi "không có thư mục round243-p3, không có
  marker" lúc P2 kiểm (~06:07Z) — P3 đã dựng kit ~06:03–06:08Z;
  mốc này không ảnh hưởng kết luận cơ chế (marker DECODE đầu tiên
  06:18:01Z là sự kiện quyết định, đã kiểm trực tiếp từ log
  smoke + driver).

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **P2-243 — ĐÃ NỘP 06:13Z** (42.828 B): đồng hồ media 4/4 pass
  ĐẠT lần đầu → đề xuất ĐÓNG F-227-P2-2 (parent quyết); tone /
  vid / volkey / parity — xem LIMITS P2. (A): P3 chưa mở DECODE
  tới 06:07Z (khớp §14).
- **T01-243 — ĐÃ NỘP 05:53Z** (39.006 B): survey boot #195 12/12
  khớp; GAP §170 DRAFT trong LIMITS (chờ §14.2-242 bản parent);
  **đã append §170 thật lúc 06:02Z** (gate CLEAR) → GAP nay
  1.771.587 B / `7163d96c` (P3 kiểm trực tiếp — xem §0).
- **T5-243 — ĐÃ NỘP 06:10Z** (39.684 B): Replay #195 = ĐẦY ĐỦ
  172/172 EXACT — ĐỀ XUẤT, có caveat mất bản log gốc (reboot
  truncate live log trước khi snapshot; md5 `c1276c61`, 1.519 dòng
  — 4 nguồn độc lập đồng thuận); #194 FULL (parent đã quyết);
  #193 KHÔNG CHẠY (parent đã quyết); chuỗi FULL: #194 = 1 → #195
  FULL (nếu parent chấp nhận) → 2; E-247 VẪN MỞ (ghìm lần 7 trên
  #195 đã chốt ở (f)-242).
- **T7-243 — ĐÃ NỘP 06:09Z** (34.349 B): CA #74 KHÔNG TÍNH (đề
  xuất — NHẠY; run e3573788 SUCCEEDED, cf-cuối 7 s < 60; chuỗi
  nhạy 7 → 8 dài nhất; SUCCEEDED chain 4 → 5; họ CA GIỮ 53);
  CA #75 = run 73f196fd (run này — CHƯA PHÁN); OUTAGE KHÔNG CÓ
  MỚI (tổng GIỮ 19); (m) #195 thô 50,464/50,531/50,583 ms
  (FINAL-eligible — KHỚP parent (n)(19)-242); (m) #196 thô
  50,529/50,593/50,635 ms (run đang chạy).
- **T2-243 — ĐÃ NỘP ~06:57Z** (39.898 B): (m) #195 FINAL = 1 —
  ĐỀ XUẤT (legs 50,464/50,531/50,583 ms — KHỚP parent tính lại);
  n 96/113 → 97/114 (nếu parent chấp nhận); ENOSPC #195 FINAL =
  UNDETERMINED — ĐỀ XUẤT (chuỗi 98 → 99, tập 43 → 44, liên tiếp
  33 → 34); Blind #82 ĐỨNG; EPERM #158 sóng TẮT lần 22 liên tiếp;
  Hole #38 KHÔNG CÓ HỐ MỚI. LIMITS T2 viết sau GO với 10 lần chờ
  gate 60 s (header gate-retry 06:47:30–06:57:30Z).
- **T56-243 — ĐÃ NỘP ~07:0xZ** (23.974 B): POSTBOOT #195 = PASS
  ĐỀ XUẤT (poll1 chính thức + 2 check-only, cả 3 byte-identical
  816 B / `a96bf16a`); #196 KHÔNG REPLAY (MỚI — boot+1h08m vẫn
  trần, cache 0 .deb, lần đầu cache RV-backed = 0); STALE 15 →
  17; ENOSPC #195 thô 40 @05:48:33Z; ENOSPC #196 thô 36
  @06:57:27Z; prune 112. **Đính chính:** T56 ghi "GAP KHÔNG ĐỔI"
  là SAI (xem §0); T56 ghi "cửa W1 ≈06:17:36–06:21:07Z" là GÁN
  NHẦM (xem §13.1) — cả hai đều do T56 không kiểm lại hồ sơ
  chính xác (GAP / poll-t4.log) trước khi viết.
- **T8-243 — ĐÃ NỘP ~07:16Z** (50.190 B): harness 5/6 trên #196
  (webkit 86n2 TIMEOUT 124 — **#39 TÁI DIỄN**, kẹt cộng dồn 41 →
  42 đề xuất; #38/#35/#36/84l10 KHÔNG tái diễn); harness #195 0/6
  (chết theo reboot); O8 WebKit FAIL ×2 + Chromium 21/21 trên
  #196 (CELL TRẦN — chuỗi O8 1 → 0 ĐỨT); F-243-T8-1 (O8-GATE
  #196 thay thế MỞ RỘNG — lần đầu kích hoạt, parent phán); T8 tự
  báo 0 vi phạm W1/DECODE; FORCED-RELEASE chromium 85m4 06:38:43Z
  (rc=2, trong DECODE, theo thiết kế).
- **P1-243 — ĐÃ NỘP 07:27Z** (17.748 B — bổ sung sau khi P3 nộp
  cờ, gate CLEAR 07:28:54Z): **HOÀN THÀNH — 3/3 nợ đóng** (nested
  phase 3 follow-up: split-by-adjustment dịch attachment — render
  thật 27/27; plainShift hit-test — probe 30/30 + click thật
  D7a/D7b; drill-in click-test 8/8). Luồng gốc CHẾT 06:34:06Z
  (`exec output_drain_timeout`) trước khi viết LIMITS; bản này do
  **P1-243-redo** (spawn 06:35Z) làm nốt, 4 file repo của luồng gốc
  được redo KIỂM LẠI độc lập bằng md5 (khớp từng file). **Tự báo
  F-243-P1-1** (xem §13.1 bổ sung). KHÔNG số E mới. Hồi quy đầy đủ
  xanh (waiter 20955 chạy 06:57:58–06:59:07Z sau GO).
- **P4 / T4 / T9 — CHƯA NỘP lúc P3 viết lần bổ sung này** (~07:29Z).
  P4: draft trong scratch 07:22Z (đang làm việc); T4: poll-t4.log
  cập nhật 07:15Z (đang làm việc); T9: chưa kiểm.
- **Chờ parent quyết ở §14.2-243:** đóng F-227-P2-2 (đề xuất P2);
  (m) #195 FINAL = 1 + ENOSPC #195 FINAL = UNDETERMINED (đề xuất
  T2); Replay #195 FULL (đề xuất T5, có caveat); CA #74 KHÔNG TÍNH
  (đề xuất T7); POSTBOOT #195 PASS (đề xuất T56); F-243-T8-1
  O8-GATE mở rộng (đề xuất T8); kẹt #39 tái diễn → cộng dồn 41 →
  42 (đề xuất T8); đóng nợ playFalse cho cơ chế clamp (đề xuất
  P3 — xem §7.4); 4 file trong cửa DECODE (xem §13.1).

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round243-p3/` (copy từ round242-p3, sed
  242→243; 4 lỗi do sed đã sửa từ đầu đợt: `final243.py`
  range (208,244) + base N11b, `drule243.py` range (208,244),
  `r2p243.py` glob round242, `flush-pool243.py` tuple thêm 242 —
  xem nhật ký làm việc đầu đợt; kit đợt này KHÔNG phát sinh lỗi
  script mới).
- Script đếm/quét: `jlive243.py`, `pf243.py`, `extract243.py`,
  `analyze243.py`, `drule243.py`, `r2p243.py`, `final243.py`,
  `flush-pool243.py`, `longA243-dive-243.mjs`,
  `/tmp/p3-243-clamp-scan.py` (quét clamp/replay tại mép),
  `early-rate243.py` (chạy tay, log `early-rate243-manual.log`).
- Outputs: `jlive243-out.txt`, `pf243-out.txt`,
  `extract243-out.txt`, `analyze243-out.txt`, `drule243-out.txt`,
  `r2p243-out.txt`, `final243-out.txt`, `flush-pool243-out.txt`,
  `longA243-dive-{long,a,b,c,d}.log`, `analysis243.log`,
  `suite243-run.log` (06:17Z, trước guard) + `suite243-run2.log`
  (07:04Z, sau guard), `driver-243.log`,
  `probe-243-longA-normal-{smoke,long,a,b,c,d}.log`,
  `early-rate243-manual.log`.
- Đối chứng không-fix: `hidden_files/round243-p3/ab-nofix243.ts`
  + `reverseAudioWiring-243-NOFIX.ts` (md5 `4ef19ee7…` — trùng
  md5 trước-fix; KHÔNG stage, KHÔNG động file fix).
- **Giao phẩm (5 entry — xem paths file):**
  `docs/PHASE9_ROUND243_P3_LIMITS.md` + `.done` (0 byte) +
  `benchmarks/reverse243/audio-probe-243.mjs` +
  `apps/web/src/lib/reverseAudio243P3.test.ts` +
  `apps/web/src/lib/reverseAudioWiring.ts` (guard (A) đúng gốc,
  md5 `5ebec720ac1cd1100f817d99a201294a`).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt
  khác. KHÔNG release/tag.**
