# PHASE9 ROUND 252 — P3 LIMITS

Đợt 252 = đợt thứ 60 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 17:35:51Z 07/12/2026 (00:35:51 +07 08/12). Hạn nộp sớm
~19:35:51Z, hạn cứng 20:35:51Z 07/12/2026 (03:35:51 +07 08/12). KHÔNG PUSH.

**Nhiệm vụ kép đợt này:** (A) PHÁN LẠI toàn bộ mục P3-251 từ JSON gốc trên
đĩa (P3-251 MẤT — agent kết thúc ~14:57Z đợt 251 chỉ với báo cáo giữa đợt,
không phân tích, không LIMITS); (B) ĐO MỚI đợt 252: guard (A) + J/N11b +
sampler v2 + flush/drift/demux.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **§14.2-251 BẢN PARENT THẬT — ĐÃ CÓ (đóng trong lúc P3-252 đo).** Khi
  P3-252 mở đợt, agg-251 trên đĩa là trạng thái T10 đóng (53.434 B /
  `3b25d89d`, 206 dòng, §14.2 TRỐNG — kiểm 17:36Z). Parent ĐÓNG 251 lúc
  01:37 +07 08/12 (= 18:37Z), SAU khi D1-252 đóng 18:36:55Z (parent đã hoãn
  swap §14.2 một lần vì cửa DECODE-252 đang mở). Agg-251 bản parent thật:
  **83.003 B / `2354ae6d`, §14.2 (a)–(q) đầy đủ, ĐỢT SẠCH #32** (kiểm trực
  tiếp trên đĩa 18:39Z; parent xác minh lại trực tiếp trên đĩa 18:43Z —
  theo handoff parent 01:54 +07 08/12). Mọi neo đợt 251 dưới đây lấy từ
  agg-251 bản parent thật; các số đếm KHỚP T10-251 từng số. **Tổng điền
  sẵn GIỮ 41** (251 sạch, không điền sẵn). **(q) parent-251 = 37**
  (T10-251 = 36).
- **Neo đếm (parent-251, agg `2354ae6d`):** r251 = 12/34/34/30; 111–251 =
  1.533/4.715/4.205/3.988; 204–251 = 596/2.787/2.625/2.581; 1–251 =
  2.181/10.585/6.971/6.971. Quyết parent-251 đã áp dụng cho neo 252:
  (b) P1 draw-merge CHẤP NHẬN (FPS pooled 0,91×; run 2 1,01×); tone 0/56
  ĐẠT, chuỗi **5 → 6**; W1' [0,4,0,8) 4/4 ĐẠT lần đầu; đồng hồ ĐẠT lần 2
  liên tiếp; (c) CA #83 KHÔNG TÍNH, F-218 35 → 36, (c2) GIỮ 11; (d) (m)
  FINAL #210 = 0, #211 = 1, n 106/123 → 107/124; (e) ENOSPC #210 =
  UNDETERMINED, chuỗi 112 → 113; (f) Replay #210 FULL, chuỗi 0 → 1, pin
  #210 KHÔNG GHIM, E-247 GIỮ 11; (g) POSTBOOT #211 FAIL / #212 PASS,
  Marker 139 → 141, STALE GIỮ 20; (h) DECODE 85 → 87 (F-251-P1-1 +
  F-251-T9-1) + giao P3-252 phán tính hợp lệ smoke-251 (xem §12);
  (i) W1 1 cửa, 0 vi phạm, chuỗi 0 → 1; (j) yên #116 hợp lệ (P3' 71 → 72),
  86n2-P1 tái diễn (45 → 46), O8 KHÔNG CHẠY (chuỗi FULL PASS GIỮ 4);
  (k) **(A) ĐẠT — parent quyết ngay, chuỗi (A) 0 → 1**; (l) sổ đề xuất
  202/205 → 204/207; (p) OUTAGE không mới, tổng GIỮ 22.
- **Boot lúc mở đợt: #213** (btime 1796664867 = 17:34:27Z, boot_id
  `8cdb2242-17ec-47a2-befb-2a4d490ff604` — P3 kiểm trực tiếp /proc/stat +
  driver log + JSON probe). **Reboot #212→#213 lúc 17:34:27Z, lần thứ 32,
  1m24s TRƯỚC khi mở đợt.** Watcher-251 kiếp 2 + daemon T9-251 kiếp 2 ĐÃ CHẾT
  theo reboot — không còn tiến trình đợt 251 nào sống lúc mở đợt.
- **FIX (A) bản guard KHÔNG ĐỔI từ đợt 243** (md5
  `5ebec720ac1cd1100f817d99a201294a` — kiểm lại trên đĩa lúc mở đợt 17:41Z +
  ngay trước build 17:47Z + sau driver, không đổi): guard freshness ≤3 s +
  gate khoảng cách ≤1 s + nhánh skip > 1 s tại `reverseAudioWiring.ts:587–622`.
- **Bundle: 1 bundle duy nhất cả đợt.** P3 build lần 1 duy nhất 17:47–17:51Z
  (`npm run build`: tsc 0 lỗi + vite build ✓ 1m16s — chậm do CPU cạnh tranh
  với các luồng khác + job phân tích 251) → `index-DhWxpmb0.js` (1.806.803 B,
  md5 `8f2569c9124ec0c05bb29ca51dc50042` — BYTE-IDENTICAL với bundle P1 build
  14:53:16Z đợt 251). **Smoke + driver chạy trên bundle `DhWxpmb0`**
  (bundleBefore = bundleAfter = `DhWxpmb0` ở cả 6 pass 252 — kiểm sau driver
  từ probe log; KHÔNG đổi giữa chừng như smoke 251).
- **Kit 251→252:** copy toàn bộ script 251 bằng sed 251→252; đã sửa 4 bẫy sed
  (xem §13): (1) tuple flush-pool thiếu 251 → thêm lại 251; (2) glob r2p
  thiếu 251 → thêm lại dòng glob round251; (3) range final/drule
  `range(208, 252)` → `range(208, 253)`; (4) comment base N11b trong
  final252.py cập nhật "qua dot 250" → "qua dot 251" sau khi phán lại xác nhận
  251 +0 điểm. Tất cả script `.py` compile OK, `.sh` bash -n OK, `.mjs`
  node --check OK trước khi chạy. Bài học P4-251 đã áp dụng: kiểm +x + tên
  watcher sau copy (không mất bit nào; run-heavy/watch-flag là của P4, P3
  không dùng).
- **Lưu ý poll interval:** probe 252 lấy mẫu load mỗi 252 ms (sed-copy từ
  251 ms của đợt 251 — mẫu này trôi theo số đợt từ nhiều đợt trước: probe 250
  dùng 250 ms; analyze252.py + comment đều ghi 252 ms, nhất quán nội bộ).
  Không đổi phương pháp đo.

## §1. Verdict — PHÁN LẠI 251 + ĐO MỚI 252 (parent quyết FINAL ở §14.2-252)

### (A) Phán lại P3-251 (từ JSON gốc — xem §2–§10)

| # | Hạng mục 251 | P3-252 phán lại (độc lập, script 251 trên JSON gốc) | P4-251 | Khớp? |
|---|---|---|---|---|
| 1 | Records tổng | **27.899** (driver 25.091 + smoke 2.808) | 27.899 | ✓ |
| 2 | playFalse | **0 mọi pass/pha** (tổng 231–251 GIỮ 13) | 0 | ✓ |
| 3 | playOk Δ driver / smoke | **1.828 / 199** | 1.828 / 199 | ✓ |
| 4 | playClamped bước / Δ | **27 / 29 (25 (iii) + 2 KHAC + 0 (i))** | 27 / 29 | ✓ |
| 5 | 2 sự kiện KHAC ph=300,1667 | **HỌ (iii) — KHÔNG phải lớp mới** (xem §7.2) | chờ P3 phán | PHÁN MỚI |
| 6 | Clamp (i) mép dưới | **0 — chuỗi 1 lần/đợt ở 248/249/250 ĐỨT** | 0 | ✓ |
| 7 | Replay ph≤270,6 | **292** | 292 | ✓ |
| 8 | J live ph1 | **34/34, 0 trượt** | 34/34 | ✓ |
| 9 | Flush ph1 ≥6 s | **21/39 (mọi pha 30/59) — CHẬM LẠI MẠNH** | 21/39 | ✓ |
| 10 | N11b | **+0; n GIỮ 63** (median 2,475 / mean 3,132 / ĐẠT 56/63) | +0, n 63 | ✓ |
| 11 | Re-decode [270,300] | **4/5 nhanh hơn; lũy kế 126/165** | 4/5; 126/165 | ✓ |
| 12 | Demux >900 ms | **2 sự kiện mới** (driver c rebuild 1.069 ms + smoke first 1.002 ms); **pool driver 63 → 64** (xem §9) | 2 sự kiện; pool 63 cũ | ✓ + PHÁN POOL |
| 13 | RMS=0 (A) | **0 mẫu cả 6 pass — SẠCH; chuỗi 0 → 1 đề xuất** | 0 mẫu; 0→1 | ✓ |
| 14 | PFR | **0/279** (lũy kế 273 + 6) | 0/279 | ✓ |
| 15 | Drift S2 | **93 cụm / 547 thô / 541 lọc — TỆ HƠN MẠNH** | 93/547/541 | ✓ |
| 16 | Sampler v2 | **early-rate 8/18 = 44,4% > 15% → CHẠY; cờ SAMPLER251-ON tồn tại; số mẫu: long/a 0, b/c/d 50 mỗi pass; decode có sampler n=59** | CHẠY; số mẫu chờ P3 | ✓ + SỐ MẪU |
| 17 | J15 / J12 | **0/1.199, biên 0,318 s KHÔNG ĐỔI (lần thứ 16)**; J15>15 s: 499, phân biệt thật 5 (KHÔNG ĐỔI); J12>12 s: 620, phân biệt thật 22 (+2 mới: c rebuild #6 12,823 s; d rebuild #2 12,479 s); vọt >2×: 81 cặp, mới đợt 251: 3 (c #5 2,61×; d #1 2,56×; long #9 2,05×) | 0/1.199; 499/5; 620/22 | ✓ + VỌT >2× |
| 18 | Bundle đo 251 | **DhWxpmb0 (driver); smoke đổi B76dzOzd → DhWxpmb0 giữa chừng** (do build P1 14:53:16Z trong S1 — xem §12) | như vậy | ✓ |
| 19 | (A) cơ chế 251 | **ĐẠT — marker 14:52:47Z = +16m56s sau mở đợt, SAU mốc 10 phút (14:45:51Z) 6m56s** | ĐẠT | ✓ |
| 20 | Suite 251 + driver 251 | **Suite: 142/142 PASS, 0 bad** (log `suite251-run.log` trên đĩa, P3-251 chạy trước khi mất); **driver: 5/5 OK att1** (long + a/b/c/d, marker GO 15:33:49Z) | 142/142; 5/5 | ✓ |

**Kết luận phán lại 251: P3-252 KHỚP P4-251 TỪNG SỐ trên 17/17 mục đối chiếu
được (P4 §13) + phán thêm 3 mục P4 chờ P3: (5) KHAC = họ (iii); (12) pool
demux driver 63 → 64; (16) số mẫu sampler; (17) vọt >2× mới đợt 251 = 3 cặp.**
P3-252 KHÔNG đề xuất thay đổi bất kỳ chuỗi nào của parent-250 ngoài các đề
xuất đã ghi (chuỗi RMS=0 (A) 0 → 1; chuỗi clamp (i) ĐỨT; chuỗi tắt sampler
ĐỨT — parent quyết).

### (B) Đo mới 252 (đầy đủ — phân tích xong 18:40–18:44Z)

- **(A) cơ chế 252: marker S1 17:55:30Z = +19m39s sau mở đợt, SAU mốc 10 phút
  (17:45:51Z) 9m39s — KHÔNG SỚM, ĐẠT.** (Sửa lỗi đợt 250 sớm 74 s; nối tiếp
  251 đạt +16m56s.)
- **Smoke 252 (S1 [17:55:30Z, 17:59:00Z], exit=0):** records 2.171 (ít hơn
  251: 2.808 — tải nặng, sample interval dài); playFalse 0; playOk Δ=151;
  playClamped Δ=0; bundle DhWxpmb0 cả hai đầu (KHÔNG đổi giữa chừng);
  loadPreClick 13,07 (cực nặng); decode đầu 11.163 ms (251: 9.807 ms);
  demux max 1.676 ms (rebuild ph1 idx 3); flush đầu 10.010 ms; pfr 0 rec;
  holdMaxSec 5,329 s; drift THO med 0,267 / p90 0,481 / max 1,852 (tệ hơn
  smoke 251: 0,126 / 0,367 / 0,633 — tải nặng). G1 17 s (17:59:00–17:59:17Z).
- **Suite 252: 142/142 PASS, 0 bad, exit=0** (18 file; reverseAudio252P3.test
  3/3 PASS). **AB-NOFIX: PASS** (bản trước-fix tái hiện đúng chữ ký hit 241:
  pf+1, hbr+1, po+1, pc+1, hlr+0 lần lặp 1).
- **Driver 252 (D1 [17:59:17Z, 18:36:55Z]): 5/5 OK att1** (long 18:04:47, a
  18:15:22, b 18:22:12, c 18:29:33, d 18:36:55; marker GO 18:36:55Z).
- **Records tổng 252: 26.925** (driver 24.754 + smoke 2.171). **playFalse 0**
  mọi pass/pha. playOk Δ driver **1.816** / smoke **151**.
- **J live ph1: 37/37, 0 trượt** (long 12, a/b/c 6, d 7) — xem §10.1.
- **J15: 0/1.236, biên 0,318 s KHÔNG ĐỔI (lần thứ 17)**; J15>15 s: 529 (+30),
  phân biệt thật 6 (+1: 252-long #1 decode-after 17,378 s); J12>12 s: 656
  (+36), phân biệt thật 24 (+2: 252-long #1 17,378 s; #7 12,106 s); vọt >2×:
  82 cặp toàn pool, mới đợt 252: 1 (252-long #1 2,35×, 7,398 → 17,378 s).
  Drule: D12 trượt 3/1.236 (2 cũ + long #1 mới); D15 trượt 2/1.236; D18/K5/
  K6/K7 0 trượt — xem §10.2.
- **N11b: +2 điểm mới** (a 5,388 s, loadPreClick 0,99; c 3,885 s, loadPreClick
  0,38); b (1,49) và d (1,65) không tính; long không eligible (3,93).
  **n 63 → 65; median 2,475 → 2,530 s; mean 3,132 → 3,178 s; ĐẠT 56/63 →
  57/65** — xem §10.3.
- **Re-decode [270,300]: 4/5 nhanh hơn** (long −1.503; a −1.681; b +100 ms
  CHẬM HƠN; c −54; d −1.505 ms); **lũy kế 126/165 → 130/170** — xem §10.8.
- **RMS=0 (A): 0 mẫu cả 6 pass — SẠCH; chuỗi 0 → 1 đã quyết ở 251, đề xuất
  1 → 2** (parent quyết ở §14.2-252) — xem §10.7.
- **PFR: 0/285** (lũy kế 279 + 6).
- **Clamp: 22 bước, Δ25 — 21 (iii) + 1 KHAC + 0 (i)**; họ (iii) = 22;
  replay ph≤270,6: 277. KHAC đợt 252: a ph2 idx 3291, ph=300,1333 (NẰM TRONG
  cửa sổ, 0,027 s trước mép trên) — xem §10.6 + §7.3. **Clamp (i) = 0 đợt
  thứ 2 liên tiếp** (chuỗi 1 lần/đợt ở 248/249/250 đã đứt ở 251).
- **Flush ≥6 s: ph1 22/42, mọi pha 30/57** (251: 21/39, 30/59) — vẫn chậm,
  tỷ lệ tương tự (52,4% vs 53,8%) — xem §10.5.
- **Demux >900 ms: driver 1 sự kiện mới** (long rebuild 1.155 ms) →
  **pool driver 64 → 65**; smoke 4 sự kiện (1.676; 1.612; 1.348; 1.023 ms —
  ngoài pool) — xem §10.8.
- **Sampler v2: early-rate long+a 11/20 = 55,0% > 15% → CHẠY** (luật
  (f)-221); cờ `SAMPLER252-ON` tạo 18:15:36Z từ dữ liệu 252 (watcher quyết,
  P3 không tạo trước); số mẫu: long/a 0, b 49, c 49, d 50; decode có sampler
  n=57 — xem §10.4.
- **Drift S2: 111 cụm / 633 thô / 624 lọc — TỆ HƠN NỮA** (251: 93/547/541)
  — xem §10.9.
- **Quét DECODE cửa S1/D1 252: xem §12** — P1 sửa 3 file test trong S1; P2
  4 file tạo trong D1 (phút đầu); T10 1 file 0 B + 1 file partial trong D1
  (phút đầu); parent 1 file prep trong S1. P3 tự kiểm: 0 vi phạm.

## §2. J live 251 — 34/34, 0 trượt (phán lại)

- long: ph1 rebuild n=10, 0 trượt, max 8.024 s, first 6.725 s; biên hẹp nhất
  6,976 s (rebuild #2 decode 8.024 s, preload 15 s).
- a: n=6, 0 trượt, max 9.716 s, first 4.689 s; biên hẹp nhất 6,855 s.
- b: n=6, 0 trượt, max 10.510 s, first 4.396 s; biên hẹp nhất 7,724 s.
- c: n=6, 0 trượt, max 12.823 s, first 4.288 s; biên hẹp nhất 7,195 s.
- d: n=6, 0 trượt, max 12.479 s, first 3.608 s; biên hẹp nhất 5,767 s.
- Smoke: ph1 n=2 (không tính vào 34 driver).
- **TỔNG J live ph1 driver: 34 rebuild, 0 trượt — KHỚP P4-251 từng số.**

## §3. J15 / J12 251 — 0/1.199, biên 0,318 s KHÔNG ĐỔI (lần thứ 16)

- Pool: 200 file, 1.199 rebuild (+34 mới so với 1.165 đợt 250, 0 MISS mới).
- J15: 0/1.199; D-san12 trượt 2/1.199 (2 case cũ: 224-a #1 decode-after
  12,484 s; 226-c #7 17,497 s); H2 0/1.199 biên 1,086 s; H3 0/1.199 biên
  0,639 s. J15>15 s: 499 (250: 475, +24); phân biệt thật 5 (KHÔNG ĐỔI).
- J12>12 s: 620 (250: 590, +30); phân biệt thật 22 (250: 20, +2) — 2 case
  mới đợt 251: c rebuild #6 decode-after 12,823 s; d rebuild #2 decode-after
  12,479 s.
- Vọt >2×: 81 cặp toàn pool; mới đợt 251: 3 cặp (c #5 2,61× 2,99→7,805 s;
  d #1 2,56× 3,608→9,233 s; long #9 2,05× 3,363→6,885 s). (P4-251 chưa đếm
  lại — P3-252 phán: 3 cặp mới, không có cặp nào >3× mới.)
- Drule: D12 trượt 2/1.199; D15 trượt 1/1.199; D18 trượt 0/1.199; K6/K7
  trượt 0/1.199 (kích hoạt nhanh-3× 88,2% / 81,8%); biên nhỏ nhất khi ĐỦ
  0,318 s (K2/K3/K4/K5/K6/K7).

## §4. N11b 251 — +0 điểm mới, n GIỮ 63

- a: decode-đầu 4.689 ms, loadPreClick 1,63 → KHÔNG tính.
- b: decode-đầu 4.396 ms, loadPreClick 3,10 → KHÔNG tính.
- c: decode-đầu 4.288 ms, loadPreClick 1,61 → KHÔNG tính.
- d: decode-đầu 3.608 ms, loadPreClick 2,26 → KHÔNG tính.
- long: decode-đầu 6.725 ms, loadPreClick 2,46 → KHÔNG eligible (tham chiếu).
- **n GIỮ 63; median 2,475 s; mean 3,132 s; ĐẠT 56/63 — KHỚP P4-251.**
  Base list trong final252.py đã cập nhật comment "qua dot 251".

## §5. Sampler v2 251 — CHẠY (số mẫu P3 phán)

- Early-rate long+a: a 4/7 + long 4/11 = 8/18 = 44,4% > 15% → QUYẾT CHẠY
  sampler v2 cho b/c/d (luật (f)-221). Cờ `SAMPLER251-ON` tồn tại (watcher
  tạo 15:11:21Z).
- Số mẫu sampler (flush-pool251): long n=0, a n=0, b n=50, c n=50, d n=50.
  Decode 251 có sampler: n=59. Tương quan flush~chromeCpu r=−0,063 (n=35);
  flush~nodeCpu r=−0,021; flush~iowait r=−0,031 — sampler KHÔNG giải thích
  flush chậm (xem §6).
- Chuỗi TẮT sampler 3 đợt (248/249/250) ĐỨT — sampler BẬT lại đợt 251.

## §6. Flush 251 — CHẬM LẠI MẠNH (21/39 ph1)

- Flush ≥6 s ph1: long 4/11, a 4/7, b 4/7, c 4/7, d 5/7 → **21/39** (mọi pha
  30/59). So với 0/34 ở 248/249/250 (3 đợt liền).
- Pool flush (208–251): lần đầu (cold) n=177 med 2.428 s mean 3.184 s max
  17.898 s; rebuild n=1.115 med 3.394 s mean 4.305 s; re-decode ph2 n=172 med
  2.018 s mean 2.564 s; tất cả ph1 n=1.292 med 3.156 s mean 4.151 s.
  flush/tổng decode: med 0,85 mean 0,84 (n=1.882).
- Tương quan: flush~load1mean r=+0,182; flush~cpumean r=+0,376 (n=1.882) —
  tải CPU giải thích một phần; sampler KHÔNG giải thích (r ≈ 0, §5).
- Decode đầu đều chậm hơn 250 nhiều (long 6.725 s vs 250 ~2 s).

## §7. Clamp / playFalse 251 — 27 bước, 0 (i); KHAC = họ (iii)

### §7.1 Bảng clamp (phán lại từ clamp-scan251)

- long: 4 bước (ph1 3 + ph2 1), Δ5; a: 8 bước, Δ8; b: 4 bước, Δ4; c: 5 bước,
  Δ5; d: 5 bước, Δ6; smoke: 1 bước, Δ1. **Tổng 27 bước, Δ29** (2 bước
  dpc=+2: long ph1 idx 272; d ph1 idx 217).
- Phân loại 27 sự kiện: **25 mép trên (iii) + 2 KHAC + 0 mép dưới (i)**.
- playFalse 0 mọi pass/pha (12 ô + smoke); replay ph≤270,6: 292
  (long 89, a 53, b 47, c 47, d 46, smoke 10).
- **Clamp (i) KHÔNG tái diễn — chuỗi 1 lần/đợt ở 248/249/250 ĐỨT.**
  (250: 1 tại d ph2 idx 6557, ph 270,5333; 251: 0.)

### §7.2 Phán: 2 sự kiện KHAC ở ph=300,1667 là HỌ (iii), KHÔNG phải lớp mới

- 2 sự kiện: d ph1 idx 242 (ph=300,1667, dpc=+1, dpo=+1, dpf=+0, dhbr=+0,
  drb=+0, hlr=+0, rms 0,2666→0,3414) và smoke ph2 idx 1532 (ph=300,1667,
  dpc=+1, dpo=+1, dpf=+0, dhbr=+0, drb=+0, hlr=+0, rms 0→0,3143).
- Lý do phán họ (iii), không phải lớp mới:
  (1) **Cùng chữ ký counter với 25 sự kiện (iii)** — dpc=+1, dpo=+1,
  dpf=+0, dhbr=+0, drb=+0, hlr=+0; không có pf/hbr/rb nào đổi; replay
  thành công ngay (po+1).
  (2) **Cùng cơ chế: vượt mép trên cửa sổ.** Cửa sổ là [270,6, 300,16];
  ph=300,1667 chỉ vượt mép trên 0,0067 s — tức segStartSample vừa ra ngoài
  mép trên một lượng nhỏ hơn 1 sample-step đáng kể, vẫn trong gate ≤1 s
  của fix (A) (`reverseAudioWiring.ts:587–622`: clamp về mép khi cờ vừa đổi
  cửa sổ còn tươi ≤3 s và ngoài ≤1 s). 25 sự kiện (iii) vượt mép 0,04–0,34 s
  (ph 300,2–300,5); 2 sự kiện này vượt 0,0067 s — cùng một hiện tượng, chỉ
  khác độ vượt.
  (3) **Ngưỡng phân loại [300,2, 300,6] của clamp-scan là heuristic từ 243,**
  không phải ngưỡng cơ chế: ngưỡng cơ chế thật là mép cửa sổ 300,16 — và
  ph ghi lại có thể rơi hai phía mép (xem §7.3: sự kiện 252 ở 300,1333 nằm
  TRONG cửa sổ). Band đúng: [300,1, 300,6] (xem §7.3).
  (4) Không có bằng chứng lớp mới: không pf, không hbr, không rb đổi, không
  hlr; cả hai đều ở cùng một ph chính xác (300,1667) — tức cùng một điểm
  hình học, không phải hai hiện tượng khác nhau.
- **Kết luận: clamp (iii) đợt 251 = 27 sự kiện (25 + 2 KHAC); lớp mới = 0.**
  Chuỗi clamp (i) đứt; chuỗi (iii) tiếp tục. Band classifier (iii) sửa
  [300,2, 300,6] → [300,1, 300,6] cho đợt 253 (xem §7.3); chưa sửa giữa
  đợt 252 để giữ phương pháp đo ổn định.

### §7.3 Cập nhật đợt 252: sự kiện KHAC thứ 3 — band sửa thành [300,1, 300,6]

- Đợt 252 có **1 sự kiện KHAC: a ph2 idx 3291, ph=300,1333**, chữ ký y hệt
  (dpc=+1, dpo=+1, dpf=+0, dhbr=+0, drb=+0, hlr=+0). Điểm mới: ph=300,1333
  **NẰM TRONG cửa sổ** (0,027 s TRƯỚC mép trên 300,16), trong khi 2 sự kiện
  251 ở ph=300,1667 (0,0067 s SAU mép). Cả 3 sự kiện đều trong khoảng
  [300,1333, 300,1667] — tức cùng một điểm hình học, hai phía của mép.
- Cơ chế giải thích: clamp bắn khi vị trí phát chạm mép trên cửa sổ; ph ghi
  lại là mẫu cuối trước/sau mép (tùy nhịp lấy mẫu 252 ms) nên có thể rơi hai
  phía mép trong ±0,34 s. 2 sự kiện 251 + 1 sự kiện 252 = **3 sự kiện KHAC,
  tất cả họ (iii); lớp mới = 0 (2 đợt liền)**.
- **Sửa band classifier (nợ đợt 253, đã rõ hơn sau 252): band (iii) từ
  [300,2, 300,6] → [300,1, 300,6]** (mở mép dưới xuống 300,1 để bắt các sự
  kiện ngay trong mép như 300,1333; mép trên 300,6 giữ nguyên). Không sửa
  giữa đợt 252 để giữ phương pháp đo ổn định; clamp-scan252 vẫn dùng band cũ
  nên KHAC 252 được đếm riêng (1) rồi gộp tay vào họ (iii) = 22.

## §8. RMS=0 (A) / PFR 251 — SẠCH cả 6 pass

- RMS=0 (A) sau tiếng đầu: long 0, a 0, b 0, c 0, d 0, smoke 0 mẫu
  (idx tiếng đầu: long 269, a 206, b 199, c 192, d 217, smoke 269).
- **SẠCH — chuỗi 0 → 1 đề xuất** (250 đứt 1→0; tiền lệ đợt 179: đợt sạch đầu
  tiên sau khi đứt thì chuỗi tính lại từ 1). **Parent-251 ĐÃ QUYẾT: (A) ĐẠT,
  chuỗi (A) 0 → 1** (agg-251 `2354ae6d` (k)). Đợt 252 sạch tiếp → đề xuất
  1 → 2 (xem §10.7).
- PFR: 0 record pfr cả 6 pass → **0/279** (lũy kế 273 + 6). **Lệ PFR
  pha-1-only GIỮ** (parent-251 xác nhận — theo handoff 01:54 +07 08/12).

## §9. Re-decode / demux 251

- Re-decode [270,300]: long −3.006 ms; a −979 ms; b +1.994 ms CHẬM HƠN;
  c −56 ms; d −107 ms; smoke −7.083 ms (không tính vào 5 pass chính).
  **4/5 nhanh hơn; lũy kế 122/160 → 126/165.** Lần đầu b chậm hơn kể từ khi
  theo dõi (250 là lần đầu 5/5).
- Demux >900 ms — 2 sự kiện mới trong JSON 251: (1) c ph2 rebuild idx 10
  demux 1.069 ms (decode 4.508 ms); (2) smoke ph1 first demux 1.002 ms
  (decode 9.807 ms). Max demux đợt 251 = 1.069 ms (250: max 670 ms).
- **Phán cách đếm pool (P4 chờ P3):** pool demux>900 ms của flush-pool251
  (driver files 208–251, KHÔNG tính smoke — filter loại smoke từ đầu) đếm
  **64 sự kiện, gồm c-251 1.069 ms** → pool qua 250 là 63, sau 251 là **64**.
  Sự kiện smoke (1.002 ms) nằm NGOÀI pool (smoke không vào pool) — ghi riêng,
  không cộng vào 64. Tổng sự kiện mới quan sát trong JSON 251 = 2, nhưng chỉ
  1 vào pool driver.

## §10. Drift S2 251 — TỆ HƠN MẠNH (93 / 547 / 541)

- Cụm: long 31, a 17, b 19, c 17, d 9 → **93** (250: 65, +28).
- Over-bar thô: long 163, a 106, b 98, c 116, d 64 → **547** (250: 497, +50).
- Kept/lọc: long 163, a 106, b 94, c 114, d 64 → **541** (250: 494, +47;
  bộ lọc bỏ 6: b −4, c −2).
- THO med/p90/max (analyze): long FROZEN 0,215/0,463/0,652, MOVING
  0,070/0,152/0,489; a FROZEN 0,267/0,470/0,826, MOVING 0,081/0,167/0,793;
  b FROZEN 0,222/0,448/0,663, MOVING 0,085/0,170/1,011; c FROZEN
  0,289/0,496/1,393, MOVING 0,085/0,167/1,233; d FROZEN 0,189/0,415/0,733,
  MOVING 0,074/0,156/0,652; smoke FROZEN 0,156/0,381/0,619, MOVING
  0,089/0,163/0,500.

## PHẦN B — ĐO MỚI 252 (phân tích 18:40–18:44Z, script kit 252 trên JSON gốc)

### §10.1 J live 252 — 37/37, 0 trượt

- long: ph1 rebuild n=12, 0 trượt, max 17,378 s, first 7,398 s.
- a: n=6, 0 trượt, max 10,208 s, first 5,388 s.
- b: n=6, 0 trượt, max 9,848 s, first 4,115 s.
- c: n=6, 0 trượt, max 9,135 s, first 3,885 s.
- d: n=7, 0 trượt, max 9,039 s, first 4,867 s.
- Smoke: ph1 n=3 (không tính vào 37 driver).
- **TỔNG J live ph1 driver: 37 rebuild, 0 trượt.** Decode đầu đều chậm hơn
  251 (long 7,398 vs 6,725 ms; a 5,388 vs 4,689 ms) — tải nặng toàn đợt.

### §10.2 J15 / J12 252 — 0/1.236, biên 0,318 s KHÔNG ĐỔI (lần thứ 17)

- Pool: 205 file, 1.236 rebuild (+37 mới so với 1.199 đợt 251, 0 MISS mới).
- J15: 0/1.236; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) — KHÔNG
  ĐỔI lần thứ 17. J15>15 s: 529 (251: 499, +30); phân biệt thật 6 (251: 5,
  +1) — case mới: **252-long rebuild #1 decode-after 17,378 s**
  (decode-trước 7,398 s → J15 23,194 s).
- J12>12 s: 656 (251: 620, +36); phân biệt thật 24 (251: 22, +2) — 2 case
  mới: **252-long #1 17,378 s; 252-long #7 12,106 s** (decode-trước
  10,726 s).
- Vọt >2×: 82 cặp toàn pool; mới đợt 252: 1 cặp (**252-long #1 2,35×,
  7,398 → 17,378 s**). Không có cặp nào >3× mới.
- Drule: D12 trượt 3/1.236 (2 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s +
  252-long #1 mới); D15 trượt 2/1.236; D18 trượt 0/1.236; K5/K6/K7 trượt
  0/1.236.

### §10.3 N11b 252 — +2 điểm mới, n 63 → 65

- a: decode-đầu 5,388 ms, loadPreClick 0,99 → **TÍNH**.
- b: decode-đầu 4,115 ms, loadPreClick 1,49 → KHÔNG tính.
- c: decode-đầu 3,885 ms, loadPreClick 0,38 → **TÍNH**.
- d: decode-đầu 4,867 ms, loadPreClick 1,65 → KHÔNG tính.
- long: decode-đầu 7,398 ms, loadPreClick 3,93 → KHÔNG eligible (tham chiếu).
- **n 63 → 65; median 2,475 → 2,530 s; mean 3,132 → 3,178 s; ĐẠT 56/63 →
  57/65.** Base list trong final253.py phải cập nhật comment "qua dot 252".

### §10.4 Sampler v2 252 — CHẠY (quyết từ dữ liệu 252)

- Early-rate long+a: long 7/13 + a 4/7 = **11/20 = 55,0% > 15% → CHẠY**
  sampler v2 cho b/c/d (luật (f)-221). Cờ `SAMPLER252-ON` tạo 18:15:36Z
  (watcher quyết từ dữ liệu 252; P3 không tạo trước).
- Số mẫu sampler: long n=0, a n=0, b n=49, c n=49, d n=50. Decode 252 có
  sampler: n=57. Số mẫu b/c 49 (không đủ 50) — do b/c kết thúc trước khi
  đủ 50 mẫu (conc252-b/c.log).
- Tương quan flush (n=31 decode có sampler): flush~chromeCpu r=+0,163;
  flush~nodeCpu r=−0,010; flush~iowait r=+0,282; flush~steal r=+0,297;
  flush~busy r=+0,301; **flush~dstate r=+0,407 (mạnh nhất, vẫn trung bình)**;
  flush~disk-await r=−0,106; flush~disk-util r=−0,041. Sampler KHÔNG giải
  thích flush chậm (xem §10.5).

### §10.5 Flush 252 — VẪN CHẬM (22/42 ph1)

- Flush ≥6 s ph1: long 5/13, a 4/7, b 4/7, c 4/7, d 5/7 → **22/42** (mọi
  pha 30/57). So với 21/39 ở 251 (53,8%) — tỷ lệ tương tự 52,4%.
- Pool flush (208–252): lần đầu (cold) n=182 med 2,536 s mean 3,284 s;
  rebuild n=1.152 med 3,464 s mean 4,351 s; re-decode ph2 n=177 med
  2,069 s mean 2,611 s; tất cả ph1 n=1.334 med 3,236 s mean 4,219 s.
  flush/tổng decode: med 0,85 mean 0,84 (n=1.924).
- Decode chậm nhất đợt: long rebuild #1 flush 16.576 ms / decode 17.378 ms
  (ph1); long rebuild ph2 flush 13.465 ms / decode 14.006 ms.
- Tương quan flush~dstate r=+0,407 là mạnh nhất nhưng chỉ trung bình —
  flush chậm là tải hệ thống chung (CPU cạnh tranh 8–10 luồng/đợt), không
  có nguyên nhân đơn lẻ nào giải thích được.

### §10.6 Clamp / playFalse 252 — 22 bước, 0 (i); họ (iii) = 22

- Theo pass: a 4 bước (Δ4), b 4 bước (Δ4), c 4 bước (Δ6 — 2 bước dpc=+2),
  d 7 bước (Δ8 — 1 bước dpc=+2), long 3 bước (Δ3), smoke 0 bước (Δ0).
  **Tổng 22 bước, Δ25.** Probe KET LUAN Δs khớp clamp-scan Δs từng pass.
- Phân loại 22 sự kiện: **21 mép trên (iii) + 1 KHAC + 0 mép dưới (i)**.
  KHAC: a ph2 idx 3291, ph=300,1333 (xem §7.3). **Họ (iii) đợt 252 = 22.**
- playFalse 0 mọi pass/pha; replay ph≤270,6: **277** (long 86, a 53, b 47,
  c 47, d 44, smoke 0 — theo clamp-scan; long 86/a 53 khớp probe).
- **Clamp (i) = 0 đợt thứ 2 liên tiếp** (chuỗi 1 lần/đợt ở 248/249/250 đã
  đứt ở 251 và KHÔNG nối lại).

### §10.7 RMS=0 (A) / PFR 252 — SẠCH cả 6 pass

- RMS=0 (A) sau tiếng đầu: long 0, a 0, b 0, c 0, d 0, smoke 0 mẫu
  (idx tiếng đầu: long 269, a 206, b 199, c 192, d 217, smoke 269 — trùng
  251, do cùng bộ test).
- **SẠCH — đề xuất chuỗi (A) 1 → 2** (parent-251 đã quyết 0 → 1; 252 là
  đợt sạch thứ 2 liên tiếp). Parent quyết ở §14.2-252.
- PFR: 0 record pfr cả 6 pass → **0/285** (lũy kế 279 + 6).

### §10.8 Re-decode / demux 252

- Re-decode [270,300]: long −1.503 ms; a −1.681 ms; b +100 ms CHẬM HƠN;
  c −54 ms; d −1.505 ms; smoke +7.527 ms CHẬM HƠN (không tính vào 5 pass
  chính — tải nặng). **4/5 nhanh hơn; lũy kế 126/165 → 130/170.** b chậm
  hơn 2 đợt liền (251: +1.994 ms; 252: +100 ms).
- Demux >900 ms — 1 sự kiện mới trong JSON driver 252: **long rebuild
  demux 1.155 ms** (decode 17.378 ms). Smoke có 4 sự kiện: 1.676 ms
  (rebuild ph1 idx 3, decode 13.675 ms), 1.612 ms, 1.348 ms, 1.023 ms.
  Max demux đợt 252 = 1.676 ms (smoke) / 1.155 ms (driver).
- **Pool demux>900 ms driver: 64 → 65** (chỉ tính driver; smoke ngoài pool
  theo thiết kế từ đầu — sự kiện smoke ghi riêng, không cộng).

### §10.9 Drift S2 252 — TỆ HƠN NỮA (111 / 633 / 624)

- Cụm: long 27, a 22, b 18, c 22, d 22 → **111** (251: 93, +18).
- Over-bar thô: long 91, a 125, b 87, c 126, d 204 → **633** (251: 547, +86).
- Kept/lọc: long 86, a 125, b 87, c 124, d 202 → **624** (251: 541, +83;
  bộ lọc bỏ 9: c −2, d −2, long −5).
- THO med/p90/max (analyze): long FROZEN 0,189/0,404/1,559, MOVING
  0,067/0,163/1,559; a FROZEN 0,215/0,448/0,593, MOVING 0,085/0,163/0,511;
  b FROZEN 0,256/0,452/0,563, MOVING 0,089/0,170/0,544; c FROZEN
  0,222/0,463/0,641, MOVING 0,078/0,159/0,878; d FROZEN 0,233/0,504/0,893,
  MOVING 0,078/0,152/0,826; smoke FROZEN 0,267/0,537/0,652, MOVING
  0,093/0,200/1,852.
- Drift tệ hơn 2 đợt liền (250: 65/497/494 → 251: 93/547/541 → 252:
  111/633/624) trong khi J live vẫn 0 trượt và guard vẫn sạch — drift là
  triệu chứng tải hệ thống, không phải lỗi guard.

## §11. Suite / guard mock 251–252

- Suite 251 (P3-251 chạy trước khi mất; log `round251-p3/suite251-run.log`):
  **142/142 PASS, 0 bad, exit=0** (18 file; reverseAudio251P3.test 3/3 PASS).
  P3-252 xác minh lại log trên đĩa (không chạy lại suite 251).
- Suite 252 (P3-252 chạy 17:52–17:55Z, trước marker S1): **142/142 PASS,
  0 bad, exit=0** (18 file; reverseAudio252P3.test.ts mới 3/3 PASS).
  Log `round252-p3/suite252-run.log`.
- AB-NOFIX 252 (17:55Z, trước S1): **PASS** — bản trước-fix tái hiện đúng
  chữ ký hit 241 (lần lặp 1: pf+1, hbr+1, po+1, pc+1, hlr+0; lần lặp 2:
  pc+0, hlr+1, pf+0). Log `round252-p3/ab-nofix252-out.txt` (1.245 B).

## §12. (A) 251 + cửa DECODE S1/D1 251 + (A)/DECODE 252 (ghi nhận — parent phán)

### §12.1 (A) cơ chế 251 — ĐẠT (parent-251 đã quyết)

- (A) cơ chế 251: **ĐẠT** — marker DECODE đầu 14:52:47Z = +16m56s sau mở đợt,
  SAU mốc 10 phút (14:45:51Z) 6m56s (sửa lỗi đợt 250 mở sớm 74 s). P2-251,
  P4-251, T4-251 đồng thuận; P3-252 phán lại độc lập từ log driver + smoke
  (marker 14:52:47Z trong probe-251-longA-normal-smoke.log + driver-251.log).
  **Provenance verdict:** verdict (A) thuộc P3 theo lệ, nhưng P3-251 mất
  nên parent QUYẾT NGAY từ bằng chứng độc lập của 4 luồng; đủ cả hai tiêu
  chí (marker KHÔNG sớm + đồng hồ ĐẠT). **(A) GIỮ làm thực hành đứng**
  (parent-251 — theo handoff 01:54 +07 08/12).
- Cửa 251 (từ log P3 + P4 §14): S1 [14:52:47Z, 14:56:00Z] (smoke exit=0),
  G1 [14:56:00Z, 14:56:09Z] 9 s, D1 [14:56:09Z, 15:33:49Z] (5/5 OK att1).
- **Bundle đổi NGAY GIỮA smoke 251** — log smoke: `B76dzOzd` 14:52:58Z →
  `DhWxpmb0` 14:55:01Z (build P1-251 xong 14:53:16Z — 263 file dist/ trong
  S1; ứng viên DECODE, parent phán F-251-P1-1).
  P3-252 phán tính hợp lệ của smoke 251: smoke vẫn exit=0, playFalse 0,
  RMS=0 (A) 0 mẫu, J live ph1 2/2 — các số đo guard/J KHÔNG bị ảnh hưởng
  theo hướng có lợi cho fix (bundle mới chỉ đổi stabilizePreview/preview,
  không đổi code guard/J); NHƯNG smoke 251 đo trên 2 bundle khác nhau nên
  các số decode/flush/demux của smoke 251 KHÔNG đồng nhất — ghi rõ, parent
  quyết có tính smoke 251 vào pool hay không. (P4-251 §6 đã ghi nhận sự kiện;
  P3-252 đồng ý.)
- Reboot #211→#212 lúc 15:36:00Z (sau D1 2 phút) — không giết phép đo nào
  đã xong; có thể đã cắt ngang khâu phân tích của P3-251 (P3 agent kết thúc
  ~14:57Z, TRƯỚC reboot — reboot không phải nguyên nhân P3 mất; P3 mất trước
  khi driver xong, không quay lại).

### §12.2 (A) cơ chế 252 — ĐẠT (P3-252 phán, parent quyết ở §14.2-252)

- Marker DECODE đầu (smoke S1) 17:55:30Z = +19m39s sau mở đợt, SAU mốc 10
  phút (17:45:51Z) 9m39s — KHÔNG SỚM, ĐẠT. Cửa 252 (P3 báo trước ở
  build-loop-log 17:47Z, trước S1): S1 [17:55:30Z, 17:59:00Z] (smoke exit=0),
  G1 [17:59:00Z, 17:59:17Z] 17 s, D1 [17:59:17Z, 18:36:55Z] (5/5 OK att1).
- **Quét DECODE cửa S1/D1 252 (P3-252 làm, 18:46–18:49Z — mtime-scan toàn
  hidden_files + repo-1, birth-scan bằng `stat %w` toàn bộ dir round252-*
  (trừ p3, chrome-userdata) + repo-1 apps/scripts/benchmarks/docs):**
  - **S1 [17:55:30Z, 17:59:00Z]:**
    - (a) **P1 — 3 file test SỬA trong S1** (mtime 17:56:11/17:56:17/
      17:56:31Z; sinh TRƯỚC S1 — 06/12 23:49, 06/12 17:45, 07/12 09:27Z):
      `apps/web/src/lib/stabilizePreview246P1.test.ts` (13.347 B),
      `stabilizePreview245P1.test.ts` (10.588 B),
      `stabilizePreview249P1.test.ts` (11.355 B). Repo-1 local KHÔNG có
      .git nên P3 không diff được nội dung — parent/T10 phán.
    - (b) **P2 — `volkey252-run2.log` append trong S1** (mtime 17:55:47Z;
      sinh 17:53:39Z, tức run bắt đầu trước S1).
    - (c) **Parent — `round251-parent-close/my142-251-parent.md` sửa trong
      S1** (mtime 17:58:10Z; sinh 17:54:37Z) — file chuẩn bị đóng 251 của
      chính parent.
  - **G1 [17:59:00Z, 17:59:17Z]: 0 file.**
  - **D1 [17:59:17Z, 18:36:55Z] (11–17 s đầu D1):**
    - (d) **P2 — 4 file TẠO 17:59:28Z** (11 s sau khi D1 mở):
      `volkey252-preview-run2.json` (268.910 B),
      `volkey252-analyze-run1.txt` (1.512 B), `volkey252-analyze-run2.txt`,
      `volkey252-dense.txt` — đầu ra của run volkey run2 bắt đầu trước S1.
    - (e) **T10 — `waiter252.log` TẠO 17:59:34Z (0 B)** +
      `zz252-xcheck.partial.out` mtime 17:59:33Z (sinh 17:40:58Z).
  - Birth-scan repo-1 (apps/scripts/benchmarks/docs, trừ dist/node_modules):
    **0 file sinh trong S1/D1.** Birth-scan round252-* (trừ p3): chỉ 5 file
    trên sinh trong cửa (4 P2 + 1 T10). Mtime-scan toàn hidden_files: 9 entry
    (8 file + 1 dir) — khớp đúng các file trên, không có file nào khác.
  - **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của chính
    mình trong `round252-p3/` (probe/driver — bản thân phép đo) + file /tmp;
    KHÔNG ghi gì vào repo-1 source hay dir của luồng khác. Build dist +
    suite + AB-NOFIX đều xong TRƯỚC S1 (17:47–17:55Z); phân tích 252 chạy
    SAU D1 (18:40–18:44Z).
  - **P3 KHÔNG gán số F — parent/T10 phán** (tiền lệ: F-251-P1-1 là build
    trong S1; P1-252 sửa test trong S1 có cùng mẫu "ghi vào trong cửa đo").

## §13. Kit 252 + lỗi sed (đã sửa, kiểm trước khi chạy)

- Copy kit 251→252 bằng sed; 4 bẫy đã sửa + kiểm bằng grep/py_compile/bash -n/
  node --check (xem §0).
- Poll interval probe: 252 ms (sed-drift theo số đợt; nhất quán nội bộ).
- (Cập nhật sau driver: cửa S1/D1 252 thực tế, early-rate 252, sampler 252,
  số đo driver 252 đầy đủ, quét DECODE của chủ cửa, batch stage — ĐÃ GHI ở
  §1(B), §10.1–§10.9, §12.2, §14.)
- **LỖI THỦ TỤC — P3 quên `BOOT_NUM=213` khi chạy driver 252:** 5 JSON driver
  có `boot.num = None` (chỉ JSON smoke có num 213). `bootId
  8cdb2242-17ec-47a2-befb-2a4d490ff604` + `btime 1796664867` có trong cả 6
  JSON nên boot #213 vẫn xác định không mơ hồ; không reboot nào trong đợt
  (btime vẫn 1796664867 lúc 18:39Z). Ghi rõ để P3-253 không lặp lại: chạy
  driver phải kèm `BOOT_NUM=213`.
- **Quét DECODE 252 (phương pháp):** mtime-scan `find -newermt` toàn
  hidden_files (trừ round252-p3) + toàn repo-1; birth-scan `stat -c %w`
  toàn bộ file round252-* (trừ p3, chrome-userdata) + repo-1
  apps/scripts/benchmarks/docs (trừ dist/node_modules). Lưu ý: `find
  -printf '%w'` trên máy này in ra chuỗi "%w" thô (không hỗ trợ birth) —
  phải dùng `stat -c %w` từng file; lần quét đầu bằng find %w cho 0 kết quả
  là GIẢ (đã kiểm lại bằng stat, xem §12.2).
- Nợ: sửa band classifier clamp-scan (iii) từ [300,2, 300,6] → [300,1, 300,6]
  cho đợt 253 (xem §7.3 — đã rõ hơn sau sự kiện KHAC thứ 3 ở 300,1333);
  không sửa giữa đợt 252 để giữ phương pháp đo ổn định.

## §14. Batch + stage

- **Batch P3-252 (4 file mới dưới repo-1):**
  - `docs/PHASE9_ROUND252_P3_LIMITS.md` (LIMITS này) + `.done` (0 B)
  - `benchmarks/reverse252/audio-probe-252.mjs` (probe kit 252)
  - `apps/web/src/lib/reverseAudio252P3.test.ts` (suite test 252, 3/3 PASS)
- **Stage:** paths NUL-delimited có trailing NUL tại
  `~/workspace/repo-1-push/paths-loop/phase9-round252-p3.txt` (4 entry text,
  dưới repo-1, không binary, không entry hidden_files, không đường dẫn tuyệt
  đối, tôn trọng 40 mục loại trừ đứng — kiểm theo mẫu phase9-round250-p3.txt).
- **Đợt 252 r252 (P3): 13/34/34/30? — KHÔNG, P3 chỉ báo số của mình:**
  P3-252 đóng góp 4 file mới / 4 entry / 4 đường dẫn (LIMITS + .done +
  probe + test). Số tổng đợt 252 do T10 tổng hợp ở §14.2-252.
- **Chờ push (cộng dồn sau 251, parent-251): 204–251 = 596 batch / 2.787
  entry / 2.625 đường dẫn / 2.581 file mới** + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
  P3-252 thêm 4 file mới vào hàng chờ (chưa tính vào tổng trên cho tới khi
  T10-252 cộng).
- **Boot #213 vẫn sống cuối đợt** (btime 1796664867, kiểm 18:39Z) — không
  reboot trong đợt 252.
- **Nộp đủ 3 cờ trước hạn nộp sớm ~19:35:51Z:** LIMITS + `.done` + paths
  (xem báo cáo cuối cho parent).
