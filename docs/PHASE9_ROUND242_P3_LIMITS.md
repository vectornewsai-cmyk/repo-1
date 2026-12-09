# PHASE9 ROUND 242 — P3 LIMITS (J live / J15 / N11b / drift / playFalse fix (A) / RMS=0 (A) / PFR / re-decode)

Đợt 242 = đợt thứ 50 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Cron run `e3573788` (theo T7-242), mở 09:35 +07 06/12/2026
= 02:35:51Z 06/12/2026. Hạn cờ ~05:00Z 06/12/2026, hạn cứng 05:35:51Z
06/12/2026 (epoch 1796534151). Cờ nộp ~03:51Z 06/12/2026; bổ sung §12.1/§15 ~03:57Z sau khi P4/T56 nộp; bổ sung §13.2 ~04:03Z (reboot #194→#195, kiểm trực tiếp). KHÔNG PUSH.

**Nhiệm vụ đợt này (khác các đợt đo thuần): ÁP DỤNG FIX (A) playFalse
(parent DUYỆT ở (l)-241) + đo kiểm chứng bằng probe thật.** Fix (A) đã áp
dụng (xem §0/§7); playFalse 0 hit mọi pass/pha — NHƯNG clamp nhánh
C3-LOOP KHÔNG hề nổ tại mép 270,6 đợt này (xem §7.3 — kết luận trung thực:
kết quả 0 hit đạt mục tiêu đợt sửa, cơ chế fix CHƯA được chứng minh bằng
sự kiện clamp; nợ sửa GIỮ MỞ chờ đợt 243).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Aggregate-241: BẢN PARENT 73.372 B / `30bba8a5`, 317 dòng, 17 bullet
  (a)–(q)** — parent đóng lượt main-chat 09:25 +07 06/12/2026;
  **§14.2-241 TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH #25,
  KHÔNG phải điền sẵn; tổng điền sẵn GIỮ 38; (q) parent-241 = 17.**
  P3 đọc TRỰC TIẾP toàn văn §14.2-241 lúc viết LIMITS này: verdict
  CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG; (l) **playFalse: cơ chế
  C3-LOOP ĐÃ XÁC ĐỊNH; hướng sửa (A): clamp tại dây âm thanh lúc khởi
  động lại (+2 dòng, không động chạm khác) — parent DUYỆT (A), giao
  P3/P4-242**; (m) playFalse hướng (A) → P3/P4-242; (n)(1) tổng hit
  qua 240 = 10 (không phải 8), đợt 241 thêm 3 → **tổng 13**.
- **GAP lúc mở đợt: 1.722.760 B / `09cc6649` (tới §168)** — KHÔNG ĐỔI
  trong lúc P3 đo. **T01-242 append §169** (sau khi parent viết
  §14.2-241; gate CLEAR) → nay **1.745.240 B / `8e0c1d64`** (kiểm lúc
  P3 viết). §169 theo đúng §14.2-241 bản parent — KHÔNG cần đính
  chính GAP (T01-242 đã append cả đính chính mốc gỡ marker DECODE
  00:26:51Z theo (n)(11)-241).
- **Boot #194** (btime 1796521068 = 01:37:48Z 06/12, boot_id
  `de6cc120-d853-483f-a8d5-50a5f5f49377` — T01-242 survey 12/12 khớp).
  Reboot #193→#194 lúc 01:37:48Z, KHÔNG lên kế hoạch, **lần thứ 13
  liên tiếp**; #193 sống 7.274 s (theo T5-242; P3-241 ghi 7.321 s —
  chênh 47 s do khung đo, không ảnh hưởng số đo P3).
- **REBOOT #194→#195 lúc 03:36:19Z** (btime 1796528179; boot_id mới
  `9356c9d6-e889-43c5-960d-18417592343e`), **lần thứ 14 liên tiếp**;
  #194 sống 7.111 s. Reboot xảy ra SAU KHI P3 đo xong (driver kết thúc
  03:26:06Z) + SAU KHI analysis xong (03:31:09Z), TRƯỚC KHI P3 viết
  LIMITS này — **số đo P3 toàn bộ trên #194, không bị ảnh hưởng**;
  LIMITS này viết trên #195. T01-242 nộp cờ ~02:44Z nên ghi "KHÔNG có
  reboot mới trong đợt 242" là ĐÚNG tại thời điểm đó.
- **FIX (A) ĐÃ ÁP DỤNG trước khi đo** (gate CLEAR 02:44:59Z):
  `apps/web/src/lib/reverseAudioWiring.ts` dòng 587–590 — **+2 dòng
  code + 2 dòng comment** (xem §7.2): md5 trước `4ef19ee7…` → sau
  `61cac9282a3e8dd8e1e6d781b5bf5d09` (kiểm lại 03:40Z: md5 KHÔNG ĐỔI;
  P4-242 nộp 03:52Z, xác nhận độc lập trên đĩa: source đúng bản P3
  đã sửa, KHÔNG sửa chồng — xem §12.1).
  Backup trước-sửa: `hidden_files/round242-p3/
  reverseAudioWiring-242-BEFORE.ts`.
- **Bundle ĐỔI GIỮA ĐỢT (2 lần):** vite build của P3 sau fix (02:48:41–
  02:49:07Z) → **`index-BsJW5kQ7.js`** (md5 `ec3f03d6…`, 1.788.775 B;
  bundle chứa fix: `playClamped` xuất hiện 4 lần = 3 điểm ++ + 1
  định nghĩa). **Smoke đo trên BsJW5kQ7.** Vite build của luồng khác
  (P1 nested phase 3) giữa 02:53–02:54Z → **`index-8Lc9feK-.js`**
  (md5 `ad945e22…`; cũng chứa fix: `playClamped` = 4 lần).
  **Cả 5 pass driver đo trên 8Lc9feK-** (bundleBefore = bundleAfter =
  `index-8Lc9feK-.js` mọi pass). Nguồn vẫn chứa fix (md5 source
  KHÔNG ĐỔI từ lúc P3 sửa) nên số đo driver vẫn là số đo TRÊN FIX —
  nhưng bundle không phải do P3 build; T10 ghi nhận khi đối chiếu
  P3/P4 (P4 chạy harness sau, đo trên bundle nào thì ghi rõ).
- Video: `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4`
  (60.176.543 B, tồn tại lúc mở đợt).
- Chờ push 204–241 = 467/2.374/2.289/2.250 + 1 file oversize 6,4 MB
  chưa quyết (theo (q)-241).

## §1. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG

| # | Hạng mục | Kết quả |
|---|---|---|
| 1 | Fix (A) playFalse | **ĐÃ ÁP DỤNG đúng +2 dòng code** (dòng 587–590); tsc 0 lỗi; suite 139/139 PASS (§7.2) |
| 2 | playFalse sau fix | **0 hit mọi pass/pha** (12 ô + smoke) — tổng GIỮ 13; NHƯNG clamp (i) KHÔNG nổ tại mép 270,6 → cơ chế CHƯA chứng minh (§7) |
| 3 | J live ph1 | 35/35 rebuild, 0 trượt + smoke 2/2 rebuild — ĐẠT (§2) |
| 4 | J15 | 0/911, biên 0,318 s KHÔNG ĐỔI (đợt thứ 7 liên tiếp) — ĐẠT (§3) |
| 5 | N11b | n 47→50, median 2,473→2,502 s (ĐỔI 0,029 s), ĐẠT 46/50 — ĐẠT (§4) |
| 6 | RMS=0 (A) | **1 mẫu** (b ph1 idx 2865, sau khoảng trống 202,3 ms, trùng rebuild rb 5→6) — chuỗi sạch GIỮ 0 (§8) |
| 7 | PFR | 0/225 — ĐẠT (§11) |
| 8 | Sampler v2 | **BẬT** (early-rate 70,0% > 15%) — chuỗi BẬT 0 → 1 (§5) |
| 9 | Drift | 146 cụm / 838 over-bar S2 — TĂNG GẤP ĐÔI so với 241 (71/413), do tải máy nặng (§10) |
| 10 | Re-decode [270,300] | 5/5 nhanh hơn; lũy kế 90/120 (§9) |
| 11 | Flush ≥6 s | ph1 23/40, mọi pha 32/61 — TỆ HƠN HẲN 241 (0/33, 0/49), do tải (§6) |
| 12 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (tự thân); 6 file luồng khác trong cửa DECODE — ghi nhận, parent phán (§13) |
| 13 | (A)(4) | 4 lần chờ poll tải đều < 5m (max 4m02s) — ĐẠT đợt này (§14) |
| 14 | Reboot giữa đợt | CÓ — #194→#195 03:36:19Z, SAU khi P3 đo + analysis xong (§0) |

**FULL PASS: KHÔNG** — RMS=0 (A) 1 mẫu đã đủ loại; drift tăng gấp đôi +
flush chậm 23/40 là tín hiệu xấu (dù do tải); fix (A) chưa chứng minh
được bằng sự kiện clamp (xem §7).

**Điều kiện:** (1) playFalse 0 hit nhưng clamp (i) không nổ tại mép —
nợ sửa GIỮ MỞ, cần đợt 243 đo lại + quan sát clamp (xem §7.4);
(2) N11b median ĐỔI 2,473→2,502 s (§4); (3) RMS=0 (A) 1 mẫu, chuỗi
sạch GIỮ 0 (§8); (4) F-242-P3-1 + F-242-P3-2: 2 lỗi script pool do
copy kit (base N11b + range J15) — ĐÃ SỬA + chạy lại (§12.2);
(5) P4-242 ĐÃ NỘP 03:52Z — đối chiếu chéo KHỚP TOÀN BỘ 14 hạng mục
(§12.1), kể cả chạy lại độc lập final242.py (diff rỗng với bản P3
đã sửa F-242-P3-1/P3-2); F-242-P4-13 của P4 BÁC (xem §12.1);
(6) sampler v2 BẬT lần đầu kể từ 237 (§5).

## §2. J live (rebuild ph1) — 35/35, 0 trượt

- **Suite: tsc 0 lỗi; 139/139 PASS, 0 bad, exit=0** (tsc ~02:45Z,
  suite 02:46:15–02:48:24Z — chạy TRƯỚC khi P1 build bundle mới;
  probe `reverseAudioWiring.ts` đã chứa fix lúc suite chạy).
- **Smoke 1/1, exit=0** (02:49:36–02:53:04Z): decode đầu ph1 13.329 ms
  (CHẬM — tải máy lúc mở smoke load 2,71/3,11); rebuild max ph1
  13.912 ms; re-decode ph2 n=1; flush đầu 11.887 ms; loadPreClick
  2,07.
- **Driver `run-all242.sh` (pid 232931, BOOT_NUM=194,
  02:54:29–03:26:06Z):** 5 pass đều OK ngay attempt 1, exit=0, không
  chạy lại. Marker DECODE đặt 1 lần lúc driver khởi động, gỡ khi
  toàn bộ driver xong + trap. Tải máy lúc driver mở: load 5,41/3,91/
  2,64 (nặng — các luồng khác đang build/đo song song).

| Pass | Rebuild ph1 | Decode đầu (ms) | Decode ph1 max (ms) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 11/11 | 18.896 | 18.896 (#1) | 6,197 s |
| a | 7/7 | 4.048 | 9.049 (#6) | 7,670 s |
| b | 6/6 | 4.810 | 10.222 (#3) | 7,945 s |
| c | 6/6 | 3.318 | 10.586 (#6) | 6,110 s |
| d | 5/5 | 3.491 | 8.095 (#4) | 6,925 s |

- **Tổng 35/35 rebuild ph1, 0 trượt; smoke 1 pass, exit=0 (2/2
  rebuild ph1: 13.912 ms + 13.329 ms).** (241: 28/28 — đợt này
  nhiều rebuild hơn vì decode chậm, preload dùng nhanh hơn.)
- **Decode CHẬM HẲN so với 241** (decode đầu 2,0–2,6 s → 3,3–18,9 s;
  max ph1 5,306 ms → 18.896 ms; biên hẹp nhất 9,7–12,4 s → 6,1–
  7,9 s). Nguyên nhân: tải máy nặng suốt đợt (load mở driver 5,41;
  long loadPreClick 9,48; sampler v2 BẬT từ pass b). J live vẫn 0
  trượt vì preload 15–25 s còn đủ — nhưng biên mỏng đi ~40%.
- Chờ poll tải giữa các pass (xem §14 (4)): long OK 03:00:08 → a
  launch 03:04:10 = 4m02s; a OK 03:08:44 → b 03:09:16 = 0m32s;
  b OK 03:13:51 → c 03:14:53 = 1m02s; c OK 03:19:28 → d 03:21:30 =
  2m02s. Cả 5 pass att1.

## §3. J15 — 0/911, biên 0,318 s KHÔNG ĐỔI (đợt thứ 7 liên tiếp)

- Pool 155 file, **911 rebuild (876 + 35 mới đợt 242)**. Tất cả 35
  rebuild mới PASS D12/H3/H2 — 0 miss mới.
- **J15: 0/911.** Biên tối thiểu **0,318 s KHÔNG ĐỔI** — đợt thứ 7 liên
  tiếp ở 0,318 s (234, 235, 236, 237, 240, 241, 242 — 238/239 mất lượt).
- J15>15 s: **379 (+28 — 35 rebuild mới, 28 cái preload >15 s)**,
  phân biệt thật **5 (KHÔNG ĐỔI)**.
- J12>12 s: **469 (+32)**, phân biệt thật **17 (+1 mới — long #1:
  decode-trước 18,896 s → J12 25,000 s; decode-sau 12,681 s > 12 s)**.
- **D12 2/911** (0 mới — 2 miss cũ: 224-a #1 12,484 s; 226-c #7 17,497 s);
  **D15 1/911; D18 0/911**.
- Ứng viên r2p (911 rebuild): A 28, B 10, C 15, D 2, E 25, F 9, G 10,
  H 9, I 4, J 0, J15 0 — **0 miss mới dưới mọi ứng viên** (số đếm
  từng ứng viên KHÔNG ĐỔI so với 876 rebuild — 35 rebuild mới đều
  PASS).
- Tỉ lệ vọt decode sau/trước: >2×: **60 cặp (+4 mới trong 242:** c #1
  2,08×, c #5 2,02×, d #5 2,18×, long #9 2,24×); >3×: 7 (KHÔNG ĐỔI);
  >4×: 2 (KHÔNG ĐỔI); >7,5×: 0; max **6,61×** (213-a #2, cũ).
- H2 0/911; H3 0/911.
- **Lưu ý:** số J15/J12 đợt này đã CHẠY LẠI sau khi sửa F-242-P3-2
  (range pool thiếu 242 — xem §12.2); lần chạy đầu ra 351/5 và
  437/16 (y hệt 241 — SAI vì thiếu 35 rebuild mới).

## §4. N11b — n 47→50, median 2,473→2,502 s (ĐỔI 0,029 s), ĐẠT 46/50

- Nền 241 (CHUẨN, theo (b)-241 + P3-241 §4): n=47, tổng 144,738,
  median 2,473, mean 3,080, ĐẠT 43/47.
- Đợt 242 (CHUẨN, 3 điểm mới hợp lệ): **n=50, tổng 155,595, median
  2,502, mean 3,112, ĐẠT 46/50.**
- **Median: 2,473 → 2,502 s — ĐỔI** (tăng 0,029 s — n chẵn nên median
  là trung bình 2 giá trị giữa 2,475 + 2,530). Mean: 3,080 → 3,112 s
  (tăng 0,032 s).
- Điểm mới: **a 4,048 s** (loadPreClick 0,97 < 1,2 — HỢP LỆ),
  **c 3,318 s** (0,56 — HỢP LỆ), **d 3,491 s** (0,80 — HỢP LỆ).
  Loại: b 4,810 s (2,08 ≥ 1,2); long 18,896 s (9,48 — long không
  eligible theo thiết kế N11b).
- **Ghi nhận:** cả 3 điểm mới đều CHẬM (3,3–4,0 s) so với điểm 241
  (2,338 s) — tải máy nặng đợt này (decode đầu mọi pass đều chậm);
  median tăng 0,029 s phản ánh tải, không phải xu hướng dài hạn.
  N11b đợt này có 3 điểm mới (nhiều nhất kể từ 240: 2 điểm).
- **Lưu ý:** số N11b đợt này đã CHẠY LẠI sau khi sửa F-242-P3-1
  (base list thiếu điểm d-241 2,338 s — xem §12.2); lần chạy đầu ra
  n=49/median 2,530 (SAI — thiếu 1 điểm cũ).
- P4-242 đối chiếu: ĐÃ NỘP 03:52Z — KHỚP (n=50/median 2,502/ĐẠT 46/50 — xem §12.1).

## §5. Sampler v2 — BẬT (lần đầu kể từ 237)

- Early-rate watcher (setsid/nohup, 02:54:31–03:08:48Z): long 9/12,
  a 5/8 flush ≥6 s → **14/20 = 70,0% > 15%** → watcher quyết CHAY
  sampler v2 (03:08:48Z, tạo cờ `SAMPLER242-ON`).
- Sampler chạy cho pass **b/c/d** (long/a chạy trước khi cờ bật nên
  không có sampler — đúng thiết kế): conc242-b n=49 mẫu, conc242-c
  n=49, conc242-d n=50; long/a n=0.
- Decode 242 có sampler: n=61 (b/c/d, cả 2 pha). Tương quan flush
  với sampler (n=34 decode có đủ chỉ số): flush~chromeCpu r=+0,101;
  flush~nodeCpu r=−0,003; flush~iowait r=+0,295; flush~steal
  r=+0,118; flush~busy r=−0,037; flush~dstate r=+0,269;
  flush~disk-await r=+0,241; flush~disk-util r=−0,315. Chrome CPU
  lúc decode có sampler: 115–140% (1 CPU ảo bão hòa); steal 0,9–
  2,1%; iowait 0,1–4,1%.
- **Chuỗi BẬT: 0 (241) → 1.** Lần BẬT gần nhất trước đó: 237; 240 +
  241 đều TẮT. Flush chậm là lý do bật (14/20 ≥6 s ở long+a — xem
  §6), KHÔNG phải sampler gây chậm (sampler chỉ đo, không tạo tải
  đáng kể — chromeCpu ~130% là của chính Chrome decode).
- Không cờ `SAMPLER242-ON` nào khác; không log concurrency nào ngoài
  conc242-b/c/d.log.

## §6. Flush / playClamped / playOk

- **Flush ≥6 s: ph1 23/40, mọi pha 32/61** (241: 0/33 ph1, 0/49 mọi
  pha — **TỆ HƠN HẲN**; long ph1 11/12, a 6/8, b 5/7, c 5/7, d 4/6
  theo early-rate + final). Flush max ph1 (ms): long 17.898, a
  8.435, b 9.772, c 9.618, d 7.439. Smoke flush đầu 11.887 ms, max
  ph1 18.809 ms (ph2 rebuild #5: 21.055 ms decode).
- Flush pool (150 file — đã sửa tuple thiếu 241, xem §12.2): first
  (cold) ph1 n=132 med 2.428 mean 3.177 max 17.898; rebuild ph1
  n=827 med 3.394 mean 4.296 max 16.669; re-decode ph2 n=127 med
  1.988 mean 2.618 max 11.486; all ph1 n=959 med 3.149 mean 4.142
  max 17.898.
- Tương quan: flush~load1mean r=+0,215 (n=1.393); flush~cpumean
  r=+0,378.
- **Demux >900 ms: 5 trong đợt 242** (a rebuild 933, d rebuild 961,
  long rebuild 922/1.091/1.093); **lũy kế pool 41 → 46.**
- **playClamped:** ph1 18 (long 0, a 3, b 4, c 4, d 7); ph2 20 (long 3,
  a 6, b 3, c 3, d 5); smoke ph1 0, ph2 1. **Tổng 39.** (241: ph1 32,
  ph2 26, smoke 4/4.) **Tất cả 39 lần clamp đều ở ph 300,1–300,5
  (mép TRÊN, nhánh tickEntry (iii)) — KHÔNG lần nào ở mép dưới
  270,6 (xem §7.3).**
- **playOk:** ph1 1.264 (long 356, a 226, b 229, c 225, d 228); ph2
  559 (long 112, a 113, b 109, c 111, d 114); smoke 78/92. (241:
  ph1 1.416, ph2 614 — ít hơn vì đợt này ít record hơn do lấy mẫu
  chậm dưới tải.)
- partialFail = 0 mọi pass/pha.
- P4-242 đối chiếu: ĐÃ NỘP 03:52Z — KHỚP (flush 23/40, playClamped 39, playOk 1.264/559 — xem §12.1).

## §7. playFalse — 0 hit mọi pass/pha SAU FIX (A) + KIỂM CHỨNG TRUNG THỰC

### 7.1. Đợt 242 — 0 hit (kiểm trực tiếp `pf242-out.txt` + counter JSON)

| Pass | ph1 | ph2 | Ghi chú |
|---|---|---|---|
| long | 0 | 0 | playOk Δ 356/112 |
| a | 0 | 0 | playOk Δ 226/113 |
| b | 0 | 0 | playOk Δ 229/109 |
| c | 0 | 0 | playOk Δ 225/111 |
| d | 0 | 0 | playOk Δ 228/114 |
| smoke | 0 | 0 | playOk Δ 78/92 |
| **Tổng** | **0** | **0** | **holdBranchRestart Δ = 0 mọi ô** |

- **Tổng hit GIỮ 13** (qua 241). Chuỗi hit theo đợt: 231:2, 232:2,
  233:3, 234:0, 235:1, 236:1, 237:0, 240:1, 241:3, **242:0** — đợt
  sạch thứ 3 (sau 234, 237) về playFalse.
- **Mục tiêu đợt sửa (§7.5-241): "playFalse phải 0 mọi pass/pha
  trong đợt sửa" — ĐẠT.** Mục tiêu còn lại: 0 ở đợt sau (243) nữa
  mới đủ tiêu chí đóng nợ.

### 7.2. Fix (A) đã áp dụng — đúng +2 dòng code (parent DUYỆT (l)-241)

- **File:** `apps/web/src/lib/reverseAudioWiring.ts`, nhánh C3-LOOP
  restart (i) trong `tickInner`, ngay trước `playSegment(
  slot.segStartSample, …)` (dòng cũ 592).
- **Diff (so với backup `reverseAudioWiring-242-BEFORE.ts`, md5
  `4ef19ee7…`):** chỉ +4 dòng ở 587–590 (2 comment + 2 code), KHÔNG
  dòng nào khác thay đổi:

```ts
// Đợt 242 P3 — fix (A) (parent DUYỆT (l)-241): clamp về mép cửa sổ
// trước khi lặp đoạn trong hold (như (ii)/(iii)); cập nhật slot.
const clampedStart = slot.player.clampSampleOffsetToWindow(slot.segStartSample);
if (clampedStart !== slot.segStartSample) { this.counters.playClamped++; slot.segStartSample = clampedStart; }
```

- **Lý do chọn đúng dạng 2 dòng này (không kèm guard tươi ≤3 s /
  ngoài ≤1 s như (ii)/(iii)):** (1) parent duyệt "(A): clamp tại dây
  âm thanh lúc khởi động lại (+2 dòng, không động chạm khác)" — guard
  đầy đủ cần thêm dòng, vượt phạm vi duyệt; (2) trong nhánh C3-LOOP
  playhead ĐANG GIỮ (không seek được) nên `segStartSample` chỉ rời
  cửa sổ do rebuild kể từ lần lặp trước (≤0,5 s ctxT) — guard tươi
  gần như luôn đúng khi cần; (3) `clampSampleOffsetToWindow` trả
  nguyên input khi đã trong cửa sổ (unit test 198/201) nên `if`
  chỉ nổ khi ngoài cửa sổ — không đổi hành vi thường; (4) nếu ngoài
  >1 s (cửa sổ nhảy xa), clamp về mép vẫn phát tiếng mép thay vì
  false 1 lần rồi hold-branch khởi động lại — cùng kết quả nghe được,
  không đếm false. **Giới hạn đã biết:** hành vi >1 s này khác
  (ii)/(iii) (chúng để false) — ghi rõ để parent/T10 biết; đợt này
  KHÔNG gặp trường hợp >1 s nào (mọi clamp đều ≤0,07 s ngoài mép,
  xem §7.3).
- **Kiểm chứng build:** tsc 0 lỗi; suite 139/139 PASS; vite build
  PASS → bundle `index-BsJW5kQ7.js` (chứa fix: `playClamped` 4 lần
  trong bundle); driver đo trên `index-8Lc9feK-.js` (build của luồng
  khác, cũng chứa fix: `playClamped` 4 lần — xem §0). Source md5
  `61cac928…` KHÔNG ĐỔI từ lúc sửa tới lúc viết LIMITS (P4-242 chưa
  động vào file).

### 7.3. Kiểm chứng trung thực — clamp (i) KHÔNG nổ tại mép 270,6 đợt này

P3 kiểm TỪNG lần `playClamped` tăng trong cả 6 JSON (quét record
`c` — xem §6: tổng 39 lần):

- **Tất cả 39 lần clamp đều ở ph 300,1–300,5 (mép TRÊN, đầu lần
  phát ngược), hlrΔ=0, hbrΔ=0, poΔ=+1** — tức đều là nhánh tickEntry
  (iii), KHÔNG phải C3-LOOP (i). Phân bổ: a ph1 3 / ph2 6; b ph1 4 /
  ph2 3; c ph1 4 / ph2 3; d ph1 7 / ph2 5; long ph1 0 / ph2 3; smoke
  ph1 0 / ph2 1.
- **0 lần clamp nào ở ph 270,5333 / 270,5.** Nhánh C3-LOOP (i) mới
  KHÔNG hề nổ đợt này.
- **Nhưng kịch bản mép ĐÃ tái diễn (3 lần, ph1):** rebuild rb 1→2
  tại ph đóng băng 270,5333 ở **a idx 1226** (ctxT 36,4002), **c idx
  1294** (ctxT 38,1910), và ph 270,5 ở **d idx 1317** (ctxT 35,2131)
  — đúng mép + đúng thời điểm như 3 hit đợt 241. Kiểm trực tiếp
  record quanh 3 mẫu này:
  - a idx 1226: rb 1→2 + **hlr 18→19 + po 88→89 trong CÙNG mẫu**,
    pc GIỮ 3, pf GIỮ 0 — lần lặp (i) THÀNH CÔNG NGAY, không cần
    clamp.
  - c idx 1294: rb 1→2 + **hlr 18→19 + po 92→93 trong CÙNG mẫu**,
    pc GIỮ 4, pf GIỮ 0 — như trên.
  - d idx 1317: rb 1→2, hlr GIỮ 13, po GIỮ 91 — KHÔNG có lần thử
    lặp nào tại mẫu rebuild (đoạn chưa hết hạn); các lần lặp sau đó
    đều thành công, pf GIỮ 0.
- **Giải thích (theo cơ chế §7.3-241):** lần lặp (i) chỉ false khi
  `segStartSample` của đoạn đang lặp nằm DƯỚI mép dưới mới 270,6.
  Đoạn đó bắt đầu từ lúc playhead còn cao hơn (trước khi đóng băng
  ở 270,5333); đợt này ở cả 3 lần tái diễn, điểm bắt đầu đoạn đều
  đã nằm TRONG cửa sổ mới (≥270,6) nên lần lặp thành công luôn —
  fix không cần nổ. Ở 241, điểm bắt đầu đoạn rơi dưới 270,6 (đoạn
  bắt đầu sau khi playhead đã xuống 270,5333 nhưng trước rebuild)
  nên (i) false 3 lần. Đây là **căn chỉnh thời gian** (đoạn bắt đầu
  cách lúc đóng băng bao lâu so với 0,0667 s), không phải do fix.
- **Kết luận:** fix (A) đã triển khai đúng + không gây hồi quy,
  playFalse 0 hit — NHƯNG **hiệu quả của fix tại mép CHƯA ĐƯỢC
  CHỨNG MINH bằng sự kiện clamp**: không có lần nào code mới thực sự
  cứu một lần false. P3 KHÔNG tuyên bố "fix đã làm việc". Cần đợt
  243 (và các đợt sau) quan sát tiếp: nếu một đợt sau xuất hiện
  clamp (i) tại 270,5333 kèm playFalse 0 thì cơ chế được chứng minh;
  nếu playFalse tái xuất thì (A) không đủ và phải xem lại.

### 7.4. Nợ sửa playFalse — GIỮ MỞ (chưa đủ điều kiện đóng)

- Tiêu chí đóng nợ (§7.5-241): playFalse 0 mọi pass/pha trong đợt
  sửa + đợt sau. Đợt sửa (242): **0 — ĐẠT 1/2**. Đợt sau (243) phải
  0 nữa.
- **P4-242 ĐÃ NỘP 03:52Z — KHỚP:** (1) source `reverseAudioWiring.ts`
  trên đĩa đúng bản P3 đã sửa (md5 `61cac928…`, KHÔNG sửa chồng);
  (2) playFalse 0 hit cả 6 pass, fingerprint fix (i) tại 270,5x = 0
  — P4 đếm độc lập **263 lần replay tại ph ≤270,6, TẤT CẢ không
  clamp, không false** (long 82, a 46, b 48, c 42, d 45, smoke 0);
  (3) harness 55/56 ×3, chỉ N2a CHƯA ĐẠT lần 44 (bit-identical
  241/206–240); batch P4 DONE 03:40:18Z (vite attempt1 bị reboot
  giết, bổ sung tay dưới #195). Chi tiết §12.1.
- **Đề xuất cho 243 (P4-242 §6.4, P3 đồng ý):** test ÉP trigger — lái
  wiring bằng player mock, ép `segStartSample` ra ngoài cửa sổ đúng
  lúc loop replay (hoặc biến thể probe ép rebuild hoàn tất giữa
  đoạn). Chỉ khi fingerprint (i) nổ và playFalse giữ 0 thì (A) mới
  được coi là đã kiểm chứng. Parent quyết.

## §8. RMS=0 (A) — 1 mẫu (b ph1 idx 2865) — chuỗi sạch GIỮ 0

- **(A) 1 mẫu rms==0: b ph1 idx 2865** (t=114.743, ctxT=79,1626,
  ph=230,4, rb=6). Các pass/pha khác: 0 mẫu. (B) chuỗi ≥3 mẫu liên
  tiếp: 0 mọi pass.
- Bối cảnh: mẫu 2865 nằm SAU **khoảng trống lấy mẫu 202,3 ms**
  (t 114.540 → 114.743; ctxT 78,9914 → 79,1626); mẫu ngay trước rms
  0,3179, mẫu ngay sau khôi phục 0,1953 rồi 0,2863/0,3160. **rb
  5→6 ĐÚNG TẠI mẫu này** (rebuild xảy ra trong khoảng trống).
  ph=230,4 KHÔNG nằm ở mép 270,6 (không liên quan playFalse §7).
- First-sound idx: long 336, a 196, b 229, c 212, d 206, smoke 309.
- **Chuỗi sạch (A): GIỮ 0** (241: 1 mẫu → 0; 242: 1 mẫu nữa — vẫn
  0). Nợ (1)-224 vẫn mở.
- Sample interval (analyze): a median 19,3 ms, max 964,0, n>100ms 94;
  b 18,7/1.086,5/100; c 18,7/788,7/117; d 17,1/999,0/107; long
  21,1/1.488,0/363; smoke 23,6/1.476,7/146. (241: median ~12,5 ms —
  đợt này lấy mẫu CHẬM HƠN do main thread đói dưới tải.)

## §9. Re-decode [270,300] — 5/5 nhanh hơn

- long −14.273 ms, a −464 ms, b −1.850 ms, c −106 ms, d −484 ms.
- **Lũy kế: 85/115 (qua 241) + 5/5 = 90/120.**
- Smoke: re-decode ph2 n=1 (không tính vào 5 pass chính).
- P4-242 khớp: ĐÃ NỘP 03:52Z — re-decode 5/5, lũy kế 90/120 (xem §12.1).

## §10. Drift S2 — cụm tăng gấp đôi, over-bar tăng gấp đôi (146 cụm / 838 over-bar)

- **Cluster: 146 (long 39, a 30, b 19, c 36, d 22)** — tăng 75 so với
  71 đợt 241.
- **Over-bar mẫu S2: 838 (long 195, a 150, b 98, c 216, d 179)** — tăng 425 so với 413 đợt 241. Analyze thô: FROZEN
  over-bar 823 (long 191, a 145, b 98, c 214, d 175) + MOVING 28
  (long 9, a 7, b 2, c 4, d 6) = 851; S2 lọc còn 838 (chênh 13 —
  cùng hướng như 241: S2 thấp hơn thô).
- THO med/p90/max (probe KET LUAN): long 0,170/0,437/1,378;
  a 0,156/0,478/0,763; b 0,130/0,411/0,570; c 0,163/0,463/0,693;
  d 0,141/0,463/1,019; smoke 0,233/0,470/1,259.
- S2 kept: xem `longA242-normal-*-clusters.json` (nInPass tổng
  15.705 — ÍT HƠN 24.300 đợt 241 vì lấy mẫu chậm hơn dưới tải).
- holdMax (countersEnd JSON — số CHUẨN): long 4,098 s, a 2,839,
  b 2,490, c 2,760, d 2,740, smoke 4,809 (probe countersEnd; analyze
  ghi smoke 2,772 — chênh 2,037 s, cùng lớp F-230-P4-10: hold dài
  nhất của smoke (4,809 s) xảy ra ở PH2 (idx 1332–1707, ph đóng
  băng 290,2), analyze chỉ lấy lát cắt ph1 — xem §8 ghi chú).
- Ghi nhận: drift tệ đi toàn diện (cụm ×2, over-bar ×2) — trùng với
  tải máy nặng (load 5,41 lúc mở driver; decode chậm; flush chậm;
  sampler BẬT). Đây là drift do TẢI, không phải do fix (A) — fix
  chỉ chạm 2 dòng clamp, không động logic drift/hold; playOk/
  holdLoopRestart vẫn chạy bình thường (hlr 49–97/pass).
- P4-242 §7: ĐÃ NỘP 03:52Z — drift analyze IDENTICAL 2.236 dòng (diff rỗng, xem §12.1).

## §11. PFR — 0/225

- **0 record pfr trong cả 6 JSON** (27.214 record theo recCount:
  smoke 2.139, long 5.986, a 4.706, b 4.714, c 4.760, d 4.909).
  analyze đếm 27.219 bản ghi (chênh 5 do record cuối ghi sau
  snapshot recCount — không ảnh hưởng PFR=0).
- **Lũy kế: 219 (qua 241) + 6 lần load đợt 242 = 225.**
- P4-242 khớp: ĐÃ NỘP 03:52Z — PFR 0/225 (xem §12.1).

## §12. Đối chiếu P4-242 + sửa lỗi script pool (F-242-P3-1, F-242-P3-2)

### 12.1. Đối chiếu P4-242 — ĐÃ NỘP 03:52Z, KHỚP TOÀN BỘ (bổ sung sau khi P3 viết lần đầu, ~03:57Z)

P4-242 nộp `docs/PHASE9_ROUND242_P4_LIMITS.md` (28.655 B) + `.done`
lúc 03:52Z — SAU khi P3 viết LIMITS này lần đầu (~03:51Z). P3 bổ
sung §12.1 này sau khi đọc toàn văn P4-242. **Kết luận: KHỚP TOÀN
BỘ 14 hạng mục** (bảng §14 của P4):

| Hạng mục | P3 | P4 | Kết luận |
|---|---|---|---|
| playFalse | 0 mọi pass/pha | 0 mọi pass/pha, cả 2 pha | KHỚP |
| playClamped tổng | 39 (ph1 18, ph2 20, smoke 1), tất cả ph 300,1–300,5 | 39 (long 3, a 9, b 7, c 7, d 12, smoke 1), ph 300,17–300,5 | KHỚP |
| playOk ph1/ph2 | 1.264 / 559; smoke 78/92 | 1.264 / 559; smoke 78/92 | KHỚP |
| RMS=0 (A) | 1 mẫu b idx 2865 (t=114743, ctxT=79,163, ph=230,4) | 1 mẫu b idx 2865, cùng số | KHỚP |
| J live ph1 | 35/35, 0 trượt; smoke 2/2 | 35/35 + smoke 2/2 = 37/37 | KHỚP |
| J15 / J12 | 379/5 ; 469/17 ; 0/911, biên 0,318 s | 379/5 ; 469/17 ; 0/911, biên 0,318 s | KHỚP |
| Vọt >2× | 60 cặp, 4 mới (c#1, c#5, d#5, long#9) | 60 cặp, cùng 4 mới | KHỚP |
| N11b | n=50, median 2,502, mean 3,112, ĐẠT 46/50 | n=50, median 2,502, mean 3,112, ĐẠT 46/50 | KHỚP |
| Flush ≥6 s | ph1 23/40, mọi pha 32/61 | ph1 23/40, mọi pha 32/61 | KHỚP |
| Demux >900 ms | 5 (a 933, d 961, long 922/1091/1093) | 5, cùng số | KHỚP |
| Re-decode | 5/5 nhanh hơn (long −14.273 ms…) | 5/5, cùng số | KHỚP |
| Drift / analyze | analyze242-out.txt 2.236 dòng | analyze242-p4-out.txt 2.236 dòng, **diff rỗng** | KHỚP |
| PFR | 0 (mọi pass) | 0 (mọi pass) | KHỚP |
| Sampler | ON, early-rate 70,0% (14/20) | ON, 14/20 = 70,0% | KHỚP |
| Reboot #195 | #194→#195 03:36:19Z, lần 14, #194 sống 7.111 s | cùng số | KHỚP |

- **F-242-P3-1/P3-2 — ĐÃ ĐƯỢC P4 XÁC NHẬN ĐỘC LẬP:** P4 chạy lại
  `final242.py` + `n11b242-p4.py` của mình: **diff rỗng với bản P3
  đã sửa** — các số cuối (379/469/60/4/n=50) đều đúng. Không lệch
  dữ liệu, không khác định nghĩa.
- **Harness P4: 55/56 ×3** (run1 02:47:12Z, run2 02:48:31Z,
  run3-attempt21 03:32:23Z) — chỉ N2a CHƯA ĐẠT, **lần 44**,
  bit-identical với 241/206–240 (worstErr 0,39800236722239146 st;
  worstAM 0,533859756390392; worstSB 0,16009137668798298). GIỮ CHƯA
  theo (k)-232. Run3 attempt1 ABORT 02:49:39Z + attempt5 ~02:54:32Z
  bởi DECODE (gate-run kill, rc=143, 0 survivor); attempt21 bổ sung
  tay thành công. **F-240-P4-1 fail-stop VẪN GIỮ** (test có kiểm soát
  02:44–02:45Z). Batch P4 DONE 03:40:18Z — tsc 0/0, vite rebuild
  (attempt1 bị reboot #195 giết lúc "transforming...", attempt2 bổ
  sung tay dưới #195), parity-test 40 PASS, wide 20/20.
- **F-242-P4-4 (lệch khỏi đề xuất (A) như viết trong P4-241 §9):**
  fix dạng rút gọn — KHÔNG điều kiện freshness ≤3 s, KHÔNG gate
  khoảng cách ≤1 s; clamp vô điều kiện về mép cửa sổ. Hai nhánh còn
  lại vẫn giữ cả hai điều kiện. P4 ghi nhận lệch, không tự phán —
  **parent quyết**. P3 ghi nhận cùng nội dung ở §7.2 (lý do: parent
  duyệt "(A): clamp … (+2 dòng, không động chạm khác)"; trong
  C3-LOOP playhead bị giữ nên segStartSample chỉ ra ngoài cửa sổ
  qua rebuild — xem §7.2).
- **F-242-P4-6 (fix CHƯA kiểm chứng — P4 đếm độc lập, khớp §7.3):**
  263 lần replay tại ph ≤270,6 (long 82, a 46, b 48, c 42, d 45,
  smoke 0), TẤT CẢ playClamped Δ=0 và playFalse Δ=0. Playhead đóng
  băng tại đúng ph=270,53333333333336: long 188 mẫu, a 145, c 150,
  d 155, b 2 — cùng giá trị đã gây hit ở 241 — nhưng đợt này không
  hit, không clamp. Đề xuất 243: test ép trigger (xem §7.4).
- **F-242-P4-13 — BÁC (P4 đọc nhầm file P3):** P4 viết "P3 LIMITS §1
  ghi phân biệt thật J12 mới là 'long #9 … J12 27,409 s?' (kèm dấu
  '?')". P3 kiểm lại trực tiếp trên đĩa: file này **KHÔNG chứa
  "27,409"** (grep rỗng); **§1 không nêu tên ca J12 nào** (chỉ có
  bảng verdict, không có chi tiết J12); **§3 nêu đúng long #1**
  (decode-trước 18,896 s → J12 25,000 s; decode-sau 12,681 s > 12 s)
  — khớp r2p242-out.txt dòng 1444 của P3 và xác minh độc lập của
  chính P4 (§14.2 P4: chỉ long#1 có decode-sau >12 s). "long #9"
  duy nhất trong file P3 là ở dòng vọt >2× (§3: long #9 2,24× —
  cặp 3,928→8,803, đúng theo đếm 1-based), KHÔNG phải ca J12; số
  11,874 s mà P4 viện là decode-sau của rebuild thứ 10 (1-based;
  P4 đếm 0-based nên gọi "#9") — ≤ 12 s nên đúng là không phân
  biệt. **Không có lỗi nào trong file P3; khác biệt chỉ do quy ước
  đếm rebuild (1-based vs 0-based) + P4 đọc nhầm dòng vọt >2×
  thành ca J12.** T10/parent ghi nhận.
- P4 ghi P3 LIMITS lúc P4 viết mới tới §6 (14.710 B, 03:48:47Z) —
  nay P3 đã viết xong §7–§14 (F-242-P4-12 đã hết hiệu lực).

### 12.2. Sửa 2 lỗi script pool do copy kit (F-242-P3-1, F-242-P3-2)

Khi dựng kit 242 từ kit 241 bằng `sed s/241/242/g`, P3 đã kiểm
`range()` + danh sách liệt kê theo bài học F-241-P3-2 và sửa đúng 3
chỗ (drule `range(208, 243)`, r2p thêm lại dòng glob round241,
flush-pool tuple thêm 241) TRƯỚC khi chạy analysis — 3 script này
cho số ĐÚNG ngay lần đầu (drule pool 155 file / 911 rebuild; r2p
J15 379/5; flush-pool 150 file). **Nhưng P3 BỎ SÓT 2 chỗ trong
`final242.py`:**

- **F-242-P3-1 — N11b base list:** `final242.py` hard-code base là
  danh sách n=46 của đợt 240 (comment "P3 n=46 dot 240") và chỉ cộng
  điểm mới đợt hiện tại — **điểm d-241 (2,338 s) bị RỚT** khỏi pool
  242. Lần chạy đầu ra n=49/median 2,530/mean 3,128/ĐẠT 45/49 —
  SAI. P3 phát hiện khi đối chiếu: 47 (qua 241) + 3 điểm mới phải
  = 50, không phải 49; kiểm lại `final241.py` thấy base của nó cũng
  là n=46 (tức lỗi này có từ cách hard-code base theo đợt — mỗi đợt
  phải cập nhật base bằng tay). **Sửa:** base → 47 giá trị (= base
  240 + d-241 2,338; tổng 144,738 / median 2,473 — tái hiện CHÍNH
  XÁC P3-241 §4), chạy lại → **n=50/median 2,502/mean 3,112/ĐẠT
  46/50** (đã kiểm độc lập bằng script riêng — khớp từng số).
- **F-242-P3-2 — J15/J12 pool range:** `final242.py` dòng 22
  `range(208, 242)` — loại trừ 242 (range end-exclusive). Lần chạy
  đầu ra J15 351/5, J12 437/16, >2× 56 — **y hệt 241 (SAI, pool cũ
  876)**. **Sửa:** range → `(208, 243)`, chạy lại → **J15 379/5,
  J12 469/17, >2× 60 (+4 mới)** (khớp drule/r2p từng số).
- **Bài học:** sed đổi tên đợt KHÔNG đủ — phải kiểm `range()` +
  danh sách liệt kê + **danh sách hard-code (base N11b)** trong MỌI
  script trước khi chạy analysis; lần sau P3 kiểm bằng diff kit mới
  vs kit cũ NGAY SAU sed (như đã làm cho drule/r2p/flush-pool
  nhưng bỏ sót final). **Đề xuất đứng:** `final*.py` nên đọc base
  N11b từ LIMITS đợt trước (hoặc từ file pool chung) thay vì
  hard-code — giao T10/parent quyết có sửa script ở đợt sau không
  (P3 không tự đổi cấu trúc script giữa đợt).

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| Smoke | 02:49:36 | 02:53:04 | smoke | exit=0; load gate 2,07 |
| Driver | 02:54:29 | 03:26:06 | long+a+b+c+d | exit=0; 5/5 OK att1; marker đặt 1 lần, gỡ khi toàn bộ driver xong + trap |

- **(A): marker DECODE đầu tiên của P3: 02:49:36Z (13m45s sau khi
  đợt mở 02:35:51Z)** — KHÔNG mở DECODE trong 10 phút đầu đợt.
  Suite chạy 02:46:15–02:48:24Z KHÔNG mở DECODE (tsc + node test).
  Fix (A) + probe 242 + vite build chạy 02:44:59–02:49:07Z KHÔNG
  mở DECODE (gate CLEAR trước mỗi lần ghi repo).
- **Lần kiểm gate của P3:** fix (A) CLEAR 02:44:59Z; probe 242 CLEAR
  02:45:15Z; build CLEAR 02:48:35Z; smoke CLEAR (chuỗi `&&` trong
  run-smoke242.sh); driver CLEAR 02:54:29Z; analysis CLEAR 03:26:50Z
  (chuỗi `&&`, mọi bước kiểm lại W1 sau bước — log analysis242.log
  không có dòng "W1 MO GIUA BUOC"); chạy lại final242 CLEAR
  03:33:44Z (chuỗi `&&`); ghi LIMITS này CLEAR (kiểm lúc 03:46:32Z).
- **Cửa W1 trong đợt 242: 0 cửa tính tới lúc P3 viết**
  (`round242-t4/chain-t4.log` 0 lần nhắc W1; không marker W1 nào
  tồn tại lúc kiểm). P3 không gặp W1 nào trong driver/probe/analysis
  (mọi probe ghi abortedW1=false, wroteDuringW1=false; không dòng
  "cho W1 xoa" nào trong log driver/probe).
- **Quét cửa DECODE** (`find -newermt`, biên tường minh; đồng hồ
  các luồng lệch ~±33 s):
  - Cửa smoke 02:49:36–02:53:04Z: **3 file ngoài round242-p3:**
    P1 `apps/web/src/components/nested/nestUtils.ts` (mtime
    02:51:13Z — rõ ràng trong cửa, +97 s sau khi marker mở) +
    `nestUtils.test.ts` (02:51:41Z — rõ ràng trong cửa, +125 s);
    P2 `round242-p2/volkey242-preview-run1.json` (02:49:39Z — chỉ
    +3 s sau khi marker mở, TRONG độ bất định đồng hồ ±33 s nên
    KHÔNG kết luận được).
  - Cửa driver 02:54:29–03:26:06Z: **3 file ngoài round242-p3:**
    P1 `server/render/src/test_nested_groupdrag242.js` (mtime
    02:54:42Z — +13 s sau khi marker mở, TRONG độ bất định ±33 s);
    P1 `round242-p1/wait-and-run242.sh` (03:01:11Z — rõ ràng trong
    cửa, +6m42 s); T56 `round242-t56/t56-postboot-poll1-de6cc120.log`
    (03:25:40Z — 26 s trước khi marker gỡ, TRONG độ bất định ±33 s
    ở biên đóng; nội dung là log poll postboot check-only của T56 —
    cùng lớp với trường hợp T56 đợt 241).
  - **P1-242 tự ghi "0 vi phạm gate trong đợt này"** (LIMITS P1 §đầu
    — về test render của P1 tự dừng khi DECODE lên) — nhưng 3 file
    của P1 (`nestUtils.ts`, `nestUtils.test.ts`, `wait-and-run242.sh`)
    có mtime rơi vào cửa DECODE của P3 (2 file rõ ràng trong cửa,
    1 file ở biên mở ±33 s). P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số
    vi phạm — T10/parent phán (tiền lệ 241: P3 ghi nhận file của
    parent/T56 trong cửa, không gán số).
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 242
  (tự thân).** Mọi lần ghi repo của P3 (fix, probe, build, LIMITS,
  paths) đều sau gate CLEAR và ngoài cửa DECODE.

### 13.2. Reboot #194→#195 giữa đợt — ẢNH HƯỞNG LÊN ĐO P3: KHÔNG GIÁN ĐOẠN (bổ sung theo thông báo reboot, kiểm trực tiếp ~04:03Z)

- Reboot **#194→#195 lúc 03:36:19Z** (btime 1796528179; boot_id mới
  `9356c9d6-e889-43c5-960d-18417592343e`), **lần thứ 14 liên tiếp**;
  #194 sống 7.111 s. Kiểm trực tiếp lúc ~04:03Z: `/proc/stat` btime
  1796528179, boot_id khớp, uptime từ 03:36:19Z; **watcher-242 kiếp 2
  pid 3062 ĐANG CHẠY** trên #195 (elapsed 22m47s lúc kiểm — khớp
  restart 03:40:33Z theo T56-242).
- **Phép đo baseline của P3: KHÔNG phép nào bị gián đoạn.** Driver
  5 pass kết thúc 03:26:06Z + analysis xong 03:31:09Z — CẢ HAI đều
  TRƯỚC reboot 03:36:19Z (cách 10m13s / 5m10s). Toàn bộ số đo P3
  (playFalse, J/J15/N11b, RMS, sampler, drift, flush, re-decode,
  PFR) đều trên **boot #194**; **KHÔNG đo lại trên #195** (không cần
  — không có phép đo nào dở dang lúc reboot).
- **Ảnh hưởng thực tế lên P3: chỉ có việc VIẾT LIMITS này diễn ra
  trên #195** (viết 03:46–04:0xZ) thay vì #194 — nội dung số đo
  không đổi vì mọi out file/JSON đã ghi xong trên #194 trước reboot.
  P3 không mất file nào: không để draft trong /tmp (63 file scratch
  + 11 JSON đều trong `hidden_files/round242-p3/`, còn nguyên sau
  reboot; /tmp chỉ còn file của luồng khác). (Caveat: /tmp bị xóa
  bởi reboot — P4 mất draft LIMITS, F-242-P4-9.)
- **Ảnh hưởng lên luồng khác (ghi nhận, không phải đo P3):** vite
  attempt1 của P4 bị reboot giết lúc "transforming..." (batch P4
  bổ sung tay dưới #195, DONE 03:40:18Z — xem §12.1); sampler
  T9-242 chết cùng reboot, phải relaunch (theo T56-242); watcher
  kiếp 1 (pid 213801) chết cùng reboot, kiếp 2 restart 03:40:33Z
  (khoảng reboot→watcher-mới 4m14s).

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ ĐẠT LẦN 5, ĐỒNG HỒ CHỜ P2

- (A) là lệ đứng: **KHÔNG mở DECODE trong 10 phút đầu đợt** (khe
  02:35:51–02:45:51Z). Marker DECODE đầu tiên của P3: **02:49:36Z
  (13m45s sau khi đợt mở)**. Suite + fix + build chạy 02:44:59–
  02:49:07Z KHÔNG mở DECODE.
- Tiêu chí:
  - (1) 0 lần chạy nặng P2 chồng lấn DECODE — **CHƯA PHÁN** (P2-242
    CHƯA NỘP lúc P3 viết; P2 có file `volkey242-preview-run1.json`
    mtime 02:49:39Z — xem §13.1).
  - (2) 0 phút P2 chờ DECODE — **CHƯA PHÁN** (chờ P2-242).
  - (3) cả 4 pass P2 ≥0,90× mọi case — **CHƯA PHÁN** (chờ P2-242).
  - (4) tiêu chí phía P3: 0 pass P3 chờ >5 phút vì tải luồng khác —
    **ĐẠT** (chờ lâu nhất 4m02s: long OK 03:00:08 → a launch
    03:04:10; b 0m32s, c 1m02s, d 2m02s — đều < 5m; thời gian chờ
    là poll tải máy (load1<1,2 giữ 3×15s), không phải tranh DECODE
    — theo phán (k)-240, loại chờ này KHÔNG tính là đứt cơ chế
    (A)).
- **Kết luận: (A) CƠ CHẾ ĐẠT LẦN 5** (P3 KHÔNG mở DECODE trong 10
  phút đầu đợt). Đồng hồ + chồng lấn: CHỜ P2-242 nộp mới phán —
  parent quyết (theo (k)-241).

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **T01-242:** survey boot #194 12/12 khớp; reboot #193→#194
  01:37:48Z (lần thứ 13); GAP §169 ĐÃ APPEND (1.745.240 B /
  `8e0c1d64` — khớp kiểm của P3); T01 nộp ~02:44Z, trước reboot
  #194→#195 03:36:19Z nên không ghi reboot này.
- **T5-242:** Replay #194 ĐẦY ĐỦ 172/172 EXACT (đề xuất) + #193
  KHÔNG CHẠY 0/172 (đề xuất, caveat đuôi mù ~0–27 s); #192 KHÔNG
  ĐỦ DỮ KIỆN (CHÍNH THỨC — parent (f)-241 đã quyết); chuỗi FULL phụ
  thuộc quyết #193 của parent; fold GIỮ #17.
- **T7-242:** CA #73 KHÔNG TÍNH (đề xuất — NHẠY, cf-cuối 9 s;
  chuỗi nhạy 6 → 7, dài nhất từ trước); họ CA GIỮ 53 = 29S/16T/8F;
  SUCCEEDED chain 3 → 4; CA #74 = run e3573788 (run này — CHƯA
  PHÁN); OUTAGE KHÔNG CÓ MỚI (tổng GIỮ 19).
- **P1-242:** HOÀN THÀNH — nested phase 3 (kéo nhóm khi drill-in +
  key i18n breadcrumb 7 key); render thật chứng minh nhóm dời đúng;
  hồi quy đầy đủ xanh; P1 tự ghi 0 vi phạm gate (xem §13.1 — mâu
  thuẫn mtime, parent phán). **Code repo ĐỔI giữa đợt:** P1 build
  dist mới `index-8Lc9feK-.js` (~02:53–02:54Z — SAU smoke, TRƯỚC
  driver của P3; xem §0).
- **T56-242 (nộp 03:44Z, LIMITS 20.816 B / `f6f7acec`):** POSTBOOT
  #194 = PASS (2/3 poll chính thức, byte-identical 816 B /
  `f2b1c678` — poll2 không chạy được do reboot; parent có thể hạ
  xuống UNDETERMINED nếu yêu cầu đủ 3 poll); POSTBOOT #193 = FAIL
  (nền); POSTBOOT #195 poll0 sơ bộ FAIL (verdict thuộc T56-243);
  reboot #194→#195 03:36:19Z lần thứ 14 (KHỚP P3); watcher 2 kiếp;
  **1 vi phạm nhẹ TỰ BÁO F-242-T56-9** (poll1 trong cửa DECODE —
  chính là file `t56-postboot-poll1-de6cc120.log` 03:25:40Z mà P3
  ghi ở §13); ENOSPC #194 thô 93 @03:25:40Z; prune 111; STALE GIỮ
  15; #194 là "CELL KHỎE — lần đầu kể từ #189" (cơ chế provisioning
  ĐÃ XÁC ĐỊNH F-242-T56-6: host os-intent replay, 200 gói 01:38–
  01:45Z, cache 175 RV-backed sống qua reboot).
- **P4-242 (nộp 03:52Z, LIMITS 28.655 B):** harness 55/56 ×3 (chỉ
  N2a lần 44); playFalse 0 hit + fingerprint (i) 0; đối chiếu chéo
  KHỚP TOÀN BỘ với P3 (§12.1); F-242-P4-13 BÁC (§12.1); batch DONE
  03:40:18Z.
- **P2/T2/T4/T8/T9: CHƯA nộp LIMITS lúc P3 cập nhật §12.1/§15
  (~03:57Z).**
- **FULL PASS đợt 242: KHÔNG** (RMS=0 (A) 1 mẫu đã đủ loại từ phía
  P3; chờ các luồng còn lại).

## §16. Evidence + giao phẩm

- **Giao phẩm:** `docs/PHASE9_ROUND242_P3_LIMITS.md` + `.done` (0 B) +
  `repo-1-push/paths-loop/phase9-round242-p3.txt` (4 entry: LIMITS +
  .done + `benchmarks/reverse242/audio-probe-242.mjs` +
  `apps/web/src/lib/reverseAudioWiring.ts` — file fix (A)).
- **JSON đo (6 file, hidden_files/round242-p3/):** smoke 2.534.104 B /
  2.139 record; long 7.125.666 B / 5.986 record; a 5.579.496 B /
  4.706 record; b 5.596.777 B / 4.714 record; c 5.645.840 B / 4.760
  record; d 5.817.856 B / 4.909 record. Smoke ghi bundle
  `index-BsJW5kQ7.js`; 5 pass driver ghi bundle `index-8Lc9feK-.js`;
  tất cả abortedW1=false, wroteDuringW1=false, boot.num=194,
  btime=1796521068.
- **Scratch:** scripts `*242.py`/`*.sh`/`*.mjs` + `driver-242.log` +
  `probe-242-longA-normal-*.log` + `early-rate242.log` +
  `analysis242.log` + `*-out.txt` (jlive/pf/extract/analyze/drule/
  r2p/final/flush-pool) + 5 dive cluster JSON + `suite242-run.log` +
  `suite242/` (17 log) + `reverseAudioWiring-242-BEFORE.ts` (backup
  trước fix) + `conc242-b/c/d.log` (sampler v2).
- **Probe:** `repo-1/benchmarks/reverse242/audio-probe-242.mjs`.
  Video: `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4`.
  Profile: `~/workspace/tmp-round242-p3-profiles/`.
- **Nguồn đối chiếu:** `docs/PHASE9_ROUND241_LIMITS.md` (73.372 B /
  `30bba8a5`, bản parent — đọc trực tiếp §14.2 lúc viết),
  `docs/PHASE9_ROUND241_P3_LIMITS.md`,
  `docs/PHASE9_ROUND240_P3_LIMITS.md` … `docs/PHASE9_ROUND237_P3_LIMITS.md`
  (chuỗi hit playFalse),
  `docs/PHASE9_ROUND242_P1/T01/T5/T7/P4/T56_LIMITS.md` (P4/T56 đọc
  sau khi viết lần đầu — xem §12.1/§15),
  `hidden_files/round242-t4/chain-t4.log`,
  `apps/web/src/lib/reverseAudioWiring.ts` (dòng 587–612, 662–680,
  706, 936–967, 999, 1068).
- **Đồng hồ:** đồng hồ các luồng lệch ~±33 s (ghi chú đứng) — mọi so
  sánh mtime giữa luồng mang sai số này; riêng btime/boot_id không
  phụ thuộc đồng hồ tường.
- **Reboot:** #194→#195 03:36:19Z, SAU khi P3 đo + analysis xong,
  TRƯỚC khi viết LIMITS (boot #194 suốt lúc đo).
