# PHASE9 ROUND 253 — P3 LIMITS

Đợt 253 = đợt thứ 61 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 20:35:51Z 07/12/2026 (03:35:51 +07 08/12). Hạn nộp sớm
~22:35:51Z, hạn cứng 23:35:51Z 07/12/2026 (06:35:51 +07 08/12). KHÔNG PUSH.

**Nhiệm vụ bàn giao (m)-252, parent quyết:** (1) sửa band classifier
clamp-scan (iii) [300,2,300,6] → [300,1,300,6]; (2) chạy driver KÈM
BOOT_NUM=214; (3) đối chiếu lại 2 mục lệch với P4 (records driver +
playOk Δ); (4) phán smoke 251 có tính vào pool không.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-252 (agg `docs/PHASE9_ROUND252_LIMITS.md` bản parent thật
  92.254 B / `e722a369`, ĐỢT SẠCH #33, (q) parent-252 = 39 — kiểm trực tiếp
  trên đĩa lúc mở đợt 20:36Z).** r252 = 13/39/39/33; 204–252 =
  609/2.826/2.658/2.614. Chờ push 204–252 = 609 batch / 2.826 entry /
  2.658 đường dẫn / 2.614 file mới.
- **Boot lúc mở đợt: #214** (btime 1796672185 = 19:36:25Z, boot_id
  `25a8b073-315b-4b10-996a-8095fa5e5885` — kiểm trực tiếp /proc lúc mở đợt
  20:36Z + lại lúc viết LIMITS 21:32Z: boot_id + `uptime -s` KHÔNG ĐỔI).
  **Không reboot trong đợt 253.** #214 sống từ 19:36:25Z (reboot lần 33
  giữa đợt 252).
- **FIX (A) bản guard KHÔNG ĐỔI từ đợt 243** (md5
  `5ebec720ac1cd1100f817d99a201294a` — kiểm lại trên đĩa lúc mở đợt 20:36Z
  + ngay trước build 20:43Z + sau driver 21:32Z, không đổi): guard
  freshness ≤3 s + gate khoảng cách ≤1 s + nhánh skip > 1 s tại
  `reverseAudioWiring.ts:587–622`.
- **Bundle: 1 bundle duy nhất cả đợt.** P3 build lần 1 duy nhất 20:43:36–
  20:45Z (`npm run build`: tsc 0 lỗi + vite build ✓ 20,50 s) →
  `index-B6fQ6OR6.js` (1.806.848 B, md5
  `3d284e5bf62baa033a93cebe7593b7f4` — BYTE-IDENTICAL với bundle cuối đợt
  252). **Smoke + driver chạy trên bundle `B6fQ6OR6`** (bundleBefore =
  bundleAfter = `B6fQ6OR6` ở cả 6 pass 253 — kiểm sau driver từ JSON gốc).
  dist/ KHÔNG có file nào đổi trong S1+D1 (quét §13).
- **Kit 252→253:** copy toàn bộ script 252 bằng sed 252→253 (chỉ script,
  không copy log/JSON/output cũ); đã sửa 5 bẫy sed + nhiệm vụ (1) (xem
  §14): (1) tuple flush-pool thiếu 252 → thêm lại 252; (2) glob r2p thiếu
  round252 → thêm lại dòng glob round252; (3) range final/drule
  `range(208, 253)` → `range(208, 254)`; (4) base N11b trong final253.py
  cập nhật n=63 → n=65 (THÊM 2 điểm mới của 252: a 5,388 / c 3,885 vào
  đúng vị trí sắp xếp — kiểm lại: median 2,530 / mean 3,178 KHỚP §10.3-252
  từng số); (5) **band classifier clamp-scan (iii) [300,2,300,6] →
  [300,1,300,6]** (nhiệm vụ 1, theo (b)-252). Tất cả script `.py` compile
  OK, `.sh` bash -n OK, `.mjs` node --check OK trước khi chạy; kiểm MỌI
  đường dẫn tuyệt đối sau sed (chỉ còn tham chiếu lịch sử/pool có chủ ý:
  glob round252 trong r2p, tuple flush-pool gồm 252, comment base).
- **Poll interval probe: 253 ms** (sed-drift theo số đợt; analyze253.py +
  comment đều ghi 253 ms, nhất quán nội bộ; `pollStepMs=253` trong JSON).
- **(A) cơ chế 253: marker S1 20:48:06Z = +12m15s sau mở đợt, SAU mốc 10
  phút (20:45:51Z) 2m15s — KHÔNG SỚM.** Nhưng RMS=0 (A) có 2 mẫu ở pass d
  → (A) KHÔNG SẠCH (xem §1, §10.7) — đề xuất chuỗi (A) 2 → 0 (ĐỨT).

## §1. Verdict — ĐO MỚI 253 (parent quyết FINAL ở §14.2-253)

- **Decode/flush NHANH LẠI MẠNH sau 2 đợt chậm:** decode đầu long 2,359 s
  (252: 7,398 s); J live ph1 28/28, 0 trượt (ít rebuild hơn 252: 37 —
  decode nhanh nên ít rebuild); **flush ≥6 s ph1 0/33, mọi pha 0/48**
  (252: 22/42); early-rate long+a 0/15 = 0,0% → **sampler v2 KHÔNG CHẠY**
  đợt này (luật (f)-221); drift S2 68/436/431 — CẢI THIỆN MẠNH (252:
  111/633/624). Tải máy nhẹ dần trong lúc driver chạy (load1 0,92 lúc mở
  driver → 1,50 lúc kết thúc).
- **(A) KHÔNG ĐẠT — RMS=0 (A) 2 mẫu ở pass d** (idx 663–664, wall 44 ms,
  ctxT 18,384–18,431, ph=290,4333; 0 chuỗi ≥3; không kèm playFalse/clamp/
  hbr) — lần đầu có mẫu RMS=0 kể từ đợt 250; đề xuất chuỗi (A) 2 → 0
  (ĐỨT). Marker KHÔNG SỚM (xem §0).
- **Smoke 253 (S1 [20:48:06Z, 20:51:11Z], exit=0):** records 3.294 (ph1
  1.442 + ph2 1.852 — NHIỀU hơn 252: 2.171 do lấy mẫu nhanh hơn khi tải
  nhẹ); playFalse 0; playOk Δ toàn-pass 218 / pha-1-only 107; playClamped
  5; bundle B6fQ6OR6 cả hai đầu (KHÔNG đổi giữa chừng); loadPreClick 9,01
  (cực nặng lúc mở smoke); decode đầu 2.147 ms; rebuild ph1 n=1 max
  5.502 ms; demux max 809 ms; flush đầu 1.616 ms; THO FROZEN med 0,267 /
  p90 0,493 / max 0,596. G1 16 s (20:51:11–20:51:27Z).
- **Suite 253: 142/142 PASS, 0 bad, exit=0** (18 file;
  reverseAudio253P3.test 3/3 PASS). **AB-NOFIX: PASS** (bản trước-fix tái
  hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1, pc+1, hlr+0; lần
  lặp 2 pc+0, hlr+1, pf+0).
- **Driver 253 (D1 [20:51:27Z, 21:20:21Z]): 5/5 OK att1** (long 20:56:39,
  a 21:03:48, b 21:09:13, c 21:14:08, d 21:20:21; marker GO 21:20:21Z).
- **Records tổng 253: 41.389** (driver 38.095 + smoke 3.294). **playFalse
  0** mọi pass/pha. playOk Δ toàn-pass driver **2.021** / smoke **218**;
  pha-1-only driver **1.421** / smoke **107** (xem §11 về 2 định nghĩa).
- **J live ph1: 28/28, 0 trượt** (long 8, a/b/c/d 5) — xem §10.1.
- **J15: 0/1.264, biên 0,318 s KHÔNG ĐỔI (lần thứ 18)**; J15>15 s: 530
  (+1: 253-long #3, preload J15 15,940 s, decode-sau 2,982 s), phân biệt
  thật 6 (GIỮ); J12>12 s: 658 (+2: 253-long #2 preload 12,085 s + #3
  15,940 s), phân biệt thật 24 (GIỮ); vọt >2×: 82 cặp toàn pool, mới đợt
  253: 0. Drule: D12 trượt 3/1.264 (3 cũ); D15 trượt 2/1.264; D18/K5/K6/
  K7 0 trượt — xem §10.2.
- **N11b: +2 điểm mới** (a 2,329 s, loadPreClick 0,65; d 2,064 s,
  loadPreClick 1,08); b (1,494) và c (2,307) không tính (loadPreClick
  1,29 / 2,11 > 1,2); long tham chiếu 2,359 s (loadPreClick 0,99,
  eligible). **n 65 → 67; median 2,530 → 2,475 s; mean 3,178 → 3,149 s;
  ĐẠT 57/65 → 59/67** — xem §10.3.
- **Re-decode [270,300]: 4/5 nhanh hơn** (long −543; a −434; b +493 ms
  CHẬM HƠN; c −153; d −347 ms); **lũy kế 130/170 → 134/175**. b chậm hơn
  3 đợt liền (251: +1.994 ms; 252: +100 ms; 253: +493 ms) — xem §10.8.
- **RMS=0 (A): 2 mẫu ở pass d — KHÔNG SẠCH** (xem trên); PFR: **0/291**
  (lũy kế 285 + 6).
- **Clamp: 37 bước driver, Δ41 — 37 (iii) + 0 KHAC + 0 (i)** (band mới
  [300,1,300,6] — không có sự kiện biên nào đợt này nên band mới không
  đổi phân loại so với band cũ; KHAC = 0 lần đầu kể từ khi theo dõi);
  smoke 5 bước Δ5 (iii). replay ph≤270,6: driver 304, smoke 15 → 319.
  **Clamp (i) = 0 đợt thứ 3 liên tiếp** — xem §10.6.
- **Flush ≥6 s: ph1 0/33, mọi pha 0/48** — xem §10.5.
- **Demux >900 ms: 0 sự kiện mới** (max driver 537 ms, smoke 809 ms) →
  **pool GIỮ 65** — xem §10.8.
- **Sampler v2: KHÔNG CHẠY** (early-rate long+a 0/15 = 0,0% ≤ 15%; cờ
  `SAMPLER253-ON` KHÔNG tạo; số mẫu sampler n=0 mọi pass; tương quan
  flush~sampler không tính, n=0) — xem §10.4.
- **Drift S2: 68 cụm / 436 thô / 431 lọc — CẢI THIỆN MẠNH** (252:
  111/633/624) — xem §10.9.
- **Quét DECODE cửa S1/D1 253: xem §13** — S1: P2 append 1 file log
  (sinh TRƯỚC S1); D1: 0 file; G1: 0; birth 0; repo-1 0; dist 0 đổi.
  P3 tự kiểm: 0 vi phạm.
- **BOOT_NUM=214 đã kèm — 6/6 JSON driver + smoke có `boot.num = 214`**
  (sửa lỗi thủ tục đợt 252: 5 JSON driver có boot.num = None).

## PHẦN A — ĐO MỚI 253 (phân tích 21:21–21:24Z, script kit 253 trên JSON gốc)

### §10.1 J live 253 — 28/28, 0 trượt

- long: ph1 rebuild n=8, 0 trượt, max 4.980 s, first 2.359 s.
- a: n=5, 0 trượt, max 2.906 s, first 2.329 s.
- b: n=5, 0 trượt, max 2.584 s, first 1.494 s.
- c: n=5, 0 trượt, max 2.783 s, first 2.307 s.
- d: n=5, 0 trượt, max 2.700 s, first 2.064 s.
- Smoke: ph1 n=1, max 5.502 s (không tính vào 28 driver).
- **TỔNG J live ph1 driver: 28 rebuild, 0 trượt.** Decode đầu NHANH HƠN
  NHIỀU so với 252 ở mọi pass (long 2.359 vs 7.398 s; a 2.329 vs 5.388 s;
  b 1.494 vs 4.115 s; c 2.307 vs 3.885 s; d 2.064 vs 4.867 s) — tải nhẹ
  dần trong lúc driver chạy (load1 0,92 → 1,50).

### §10.2 J15 / J12 253 — 0/1.264, biên 0,318 s KHÔNG ĐỔI (lần thứ 18)

- Pool: 210 file, 1.264 rebuild (+28 mới so với 1.236 đợt 252, 0 MISS
  mới).
- J15: 0/1.264; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) — KHÔNG
  ĐỔI lần thứ 18. J15>15 s: 530 (252: 529, +1); phân biệt thật 6 (252: 6,
  GIỮ) — case +1: **253-long rebuild #3 decode-after 2,982 s** (preload
  J15 15,940 s do decode-trước 4,980 s; decode-sau ≤15 s nên KHÔNG thật).
- J12>12 s: 658 (252: 656, +2); phân biệt thật 24 (252: 24, GIỮ) — 2
  case +1: **253-long #2** (decode-after 4,980 s, preload J12 12,085 s)
  và **#3** (decode-after 2,982 s, preload J12 15,940 s); cả hai
  decode-sau đều ≤12 s nên KHÔNG thật.
- Vọt >2×: 82 cặp toàn pool; mới đợt 253: 0 cặp. Không có cặp nào >3×
  mới.
- Drule: D12 trượt 3/1.264 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.264; D18 trượt 0/1.264; K5/K6/K7
  trượt 0/1.264 (kích hoạt nhanh-3× K6 88,3% / K7 81,6%).

### §10.3 N11b 253 — +2 điểm mới, n 65 → 67

- a: decode-đầu 2.329 ms, loadPreClick 0,65 → **TÍNH**.
- b: decode-đầu 1.494 ms, loadPreClick 1,29 → KHÔNG tính.
- c: decode-đầu 2.307 ms, loadPreClick 2,11 → KHÔNG tính.
- d: decode-đầu 2.064 ms, loadPreClick 1,08 → **TÍNH**.
- long: decode-đầu 2.359 ms, loadPreClick 0,99 → KHÔNG eligible (tham
  chiếu; n=68 tham chiếu: median 2,474 s, mean 3,137 s, ĐẠT 60/68).
- **n 65 → 67; median 2,530 → 2,475 s; mean 3,178 → 3,149 s; ĐẠT 57/65 →
  59/67.** Base list trong final254.py phải cập nhật comment "qua dot
  253" + thêm 2 điểm mới (a 2,329 / d 2,064).

### §10.4 Sampler v2 253 — KHÔNG CHẠY (quyết từ dữ liệu 253)

- Early-rate long+a: long 0/9 + a 0/6 = **0/15 = 0,0% ≤ 15% → KHÔNG CHẠY**
  sampler v2 cho b/c/d (luật (f)-221). Cờ `SAMPLER253-ON` KHÔNG tồn tại
  (watcher quyết 21:03:50Z, P3 không tạo trước — đúng luật).
- Số mẫu sampler: long/a/b/c/d n=0. Decode 253 có sampler: n=0 (không
  tính tương quan). Chuỗi sampler BẬT 2 đợt (251, 252) ĐỨT ở 253 — nhưng
  đây là QUYẾT theo luật (tỷ lệ flush chậm sớm ≤15% → không bật), không
  phải lỗi đo: flush chậm sớm = 0 vì decode/flush đã nhanh lại (xem
  §10.5).

### §10.5 Flush 253 — NHANH LẠI HOÀN TOÀN (0/33 ph1)

- Flush ≥6 s ph1: long 0/9, a 0/6, b 0/6, c 0/6, d 0/6 → **0/33** (mọi
  pha 0/48). So với 22/42 ở 252 (52,4%) và 21/39 ở 251 — đảo chiều hoàn
  toàn. Flush chậm nhất đợt: long rebuild #2 flush 4.278 ms / decode
  4.980 ms (ph1); mọi decode đều < 6 s.
- Pool flush (208–253): lần đầu (cold) n=187 med 2.428 s mean 3.175 s max
  17.898 s; rebuild n=1.180 med 3.394 s mean 4.317 s; re-decode ph2 n=182
  med 2.018 s mean 2.560 s; tất cả ph1 n=1.367 med 3.159 s mean 4.161 s.
  flush/tổng decode: med 0,85 mean 0,84 (n=1.987).
- Tương quan: flush~load1mean r=+0,185; flush~cpumean r=+0,384 (n=1.987)
  — tương tự 252; tải CPU vẫn giải thích một phần flush chậm trong pool,
  nhưng đợt 253 tải nhẹ nên flush nhanh lại.
- Lưu ý pool: flush-pool253.py đếm 205 file (đứng từ trước: tuple bỏ qua
  round 235 — r2p gồm 235 nên đếm 210 file; chênh 5 file là quirk đứng,
  không phải lỗi mới).

### §10.6 Clamp / playFalse 253 — 37 bước driver, 0 (i); 0 KHAC (band mới)

- Theo pass (clamp-scan253, band (iii) mới [300,1,300,6]): a 9 bước (Δ9),
  b 10 bước (Δ12 — 2 bước dpc=+2: ph1 idx 144, ph2 idx 5025), c 7 bước
  (Δ7), d 6 bước (Δ6), long 5 bước (Δ7 — 2 bước dpc=+2: ph1 idx 194,
  ph2 idx 6689), smoke 5 bước (Δ5). **Tổng driver 37 bước, Δ41; tổng
  cả smoke 42 bước.** Probe KET LUAN Δs khớp clamp-scan Δs từng pass.
- Phân loại 37 sự kiện driver: **37 mép trên (iii) + 0 KHAC + 0 mép dưới
  (i)**. Không có sự kiện nào ở ph 300,1333/300,1667 đợt này nên band mới
  [300,1,300,6] không đổi phân loại so với band cũ [300,2,300,6] — band
  mới đã sẵn cho các sự kiện biên trong tương lai (đúng mục đích sửa).
  **Họ (iii) đợt 253 = 37; lớp mới = 0 (3 đợt liền).**
- playFalse 0 mọi pass/pha; replay ph≤270,6: **driver 304** (long 81, a
  60, b 54, c 57, d 52), smoke 15 → **319**.
- **Clamp (i) = 0 đợt thứ 3 liên tiếp** (chuỗi 1 lần/đợt ở 248/249/250 đã
  đứt ở 251 và KHÔNG nối lại).

### §10.7 RMS=0 (A) / PFR 253 — d có 2 mẫu, KHÔNG SẠCH

- RMS=0 (A) sau tiếng đầu: long 0, a 0, b 0, c 0, smoke 0 mẫu; **d 2 mẫu
  idx [663, 664]** (t=29.401/29.445 s, wall 44 ms, ctxT 18,384–18,431,
  ph=290,4333, loaded=1, c.rb=0; (B) chuỗi ≥3: 0). Đây là 2 mẫu im lặng
  ngắn giữa pass (44 ms), KHÔNG kèm playFalse/clamp/hbr nào (counters Δ
  d: playFalse=0, holdBranchRestart=0).
- **KHÔNG SẠCH — đề xuất chuỗi (A) 2 → 0 (ĐỨT)** (parent-252 đã quyết
  (A) ĐẠT, chuỗi 1 → 2; 253 là đợt đầu có mẫu RMS=0 kể từ đợt 250).
  Parent quyết ở §14.2-253. Ghi rõ để tránh hiểu lầm: đây là 2 mẫu đơn
  lẻ 44 ms, không phải chuỗi im lặng dài — nhưng theo luật đứng, tiêu chí
  (A) đếm BẤT KỲ mẫu nào sau tiếng đầu nên vẫn tính là đứt.
- PFR: 0 record pfr cả 6 pass → **0/291** (lũy kế 285 + 6). **Lệ PFR
  pha-1-only GIỮ.**

### §10.8 Re-decode / demux 253

- Re-decode [270,300]: long −543 ms; a −434 ms; b +493 ms CHẬM HƠN;
  c −153 ms; d −347 ms; smoke +7.527 ms CHẬM HƠN (không tính vào 5 pass
  chính — tải nặng lúc smoke, loadPreClick 9,01). **4/5 nhanh hơn; lũy
  kế 130/170 → 134/175.** b chậm hơn 3 đợt liền (251: +1.994 ms; 252:
  +100 ms; 253: +493 ms).
- Demux >900 ms — 0 sự kiện mới trong JSON 253 (max driver 537 ms ở
  long; max smoke 809 ms). **Pool demux>900 ms driver: GIỮ 65** (chỉ tính
  driver; smoke ngoài pool theo thiết kế từ đầu).

### §10.9 Drift S2 253 — CẢI THIỆN MẠNH (68 / 436 / 431)

- Cụm: long 18, a 16, b 6, c 11, d 17 → **68** (252: 111, −43).
- Over-bar thô: long 116, a 100, b 51, c 52, d 117 → **436** (252: 633,
  −197).
- Kept/lọc: long 113, a 100, b 51, c 51, d 116 → **431** (252: 624, −193;
  bộ lọc bỏ 5: long −3, c −1, d −1).
- THO med/p90/max (analyze): long FROZEN 0,130/0,396/0,859, MOVING
  0,070/0,144/0,933; a FROZEN 0,163/0,415/0,596, MOVING 0,107/0,193/
  0,526; b FROZEN 0,137/0,367/0,619, MOVING 0,089/0,163/0,496; c FROZEN
  0,156/0,400/0,641, MOVING 0,096/0,174/0,641; d FROZEN 0,137/0,385/
  0,663, MOVING 0,089/0,152/0,563; smoke FROZEN 0,267/0,493/0,596, MOVING
  0,074/0,148/0,459.
- Drift cải thiện 2 đợt tệ liên tiếp (250: 65/497/494 → 251: 93/547/541 →
  252: 111/633/624 → 253: 68/436/431) cùng lúc decode/flush nhanh lại —
  drift là triệu chứng tải hệ thống, không phải lỗi guard (J live vẫn 0
  trượt).

## §11. Đối chiếu P3↔P4 đợt 252 — KẾT LUẬN ĐỐI CHIẾU (nhiệm vụ 3)

P3-253 đếm lại độc lập từ JSON gốc 252 + đọc code/output của P4-252
(`round252-p4/scratch/analyze252-p4.py` + `analyze252-p4-out.txt` +
`clamp-scan252-p4-out.txt`).

### (1) Records driver: P3 ĐÚNG — 24.754, P4 24.925 KHÔNG có output chống lưng

- Đếm lại từ JSON gốc: len(records) từng pass a 4.532 / b 4.767 / c 4.837 /
  d 4.811 / long 5.807 → **driver 24.754**; smoke 2.171; tổng 26.925.
- Output của CHÍNH P4 cũng cộng ra 24.754: header `analyze252-p4-out.txt`
  (a 4.532 / b 4.767 / c 4.837 / d 4.811 / long 5.807) + header
  `clamp-scan252-p4-out.txt` (cùng 5 số) — cả hai đều KHỚP P3 từng số.
- Số 24.925 chỉ xuất hiện trong câu prose §4 của LIMITS P4-252, KHÔNG
  xuất hiện trong BẤT KỲ output script nào của P4 (grep toàn
  `round252-p4/` + LIMITS P4: chỉ 1 hit, chính câu đó). Chênh 171 không
  khớp bất kỳ đại lượng nào đếm được từ JSON (recCount tổng 24.749, chênh
  5; decodeEnds tổng 57; loadTrace tổng 2.928; ph None 381; c None 10;
  hold False 22 — đều không phải 171).
- **Kết luận: records driver 252 = 24.754 (P3 ĐÚNG). Số 24.925 của P4 là
  sai số cộng tay khi viết LIMITS, không phải sai số đo — parent ghi
  nhận, không cần P4 đo lại.**

### (2) playOk Δ: CẢ HAI SỐ ĐỀU ĐÚNG SỐ HỌC — khác nhau ở ĐỊNH NGHĨA đếm

- **P3 (toàn-pass): countersEnd.playOk của cả pass (ph1+ph2)** = driver
  **1.816** (a 336+322+326+337+495 — cộng từ countersEnd từng JSON) /
  smoke **151**. Đây là định nghĩa P3 dùng từ đầu chuỗi + P4-251 cũng
  dùng (251: 1.828/199, P4-251 KHỚP P3-252 từng số).
- **P4 (pha-1-only): Δ counters record-đầu → record-cuối TRÊN records
  pha-1** (code `analyze252-p4.py` dòng ~159–166: `first`/`last` lấy trên
  `rec` đã lọc ph1; in ra "counters Δ (đầu->cuối)") = driver **1.274**
  (a 223 / b 220 / c 220 / d 220 / long 391 — đúng bằng playOk tại record
  pha-1 cuối mỗi pass) / smoke **76**. P3-253 xác minh độc lập: tổng
  ΣΔplayOk dương trên records pha-1 = 1.274/76, KHỚP P4 từng số; số này
  KHÁC với "segment starts" pha-1 (1.261/75) do có bước nhảy playOk >1
  (a +7, b +2, c +3, d +1, long +0, smoke +1).
- **Kết luận: không có số nào sai — hai luồng đo hai đại lượng khác nhau
  mà cùng gọi là "playOk Δ". Đề xuất (parent quyết): GIỮ định nghĩa
  toàn-pass làm số headline cho chuỗi lịch sử (liên tục với 251:
  1.828/199 và P4-251), ĐỒNG THỜI ghi thêm số pha-1-only làm số phụ từ
  đợt 253 (vì J/flush/RMS đều đo pha-1). Đợt 253: toàn-pass 2.021/218;
  pha-1-only 1.421/107 (ph1: a 257 / b 247 / c 250 / d 248 / long 419;
  smoke 107).**

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4)

- **Phán: smoke 251 KHÔNG tính vào BẤT KỲ pool nào.** Lý do: mọi pool đều
  loại smoke theo thiết kế từ đầu (đã kiểm code: `flush-pool252.py` dòng
  14 + `r2p252.py` dòng 112–113 + `drule252.py` dòng 22 + `final252.py`
  dòng 24 đều filter `"smoke" not in f`; pool demux driver cũng chỉ tính
  driver). Smoke 251 đo trên 2 bundle (B76dzOzd → DhWxpmb0 giữa chừng do
  build P1 14:53:16Z trong S1) nên các số decode/flush/demux của nó vốn
  đã KHÔNG BAO GIỜ vào pool — không có gì phải loại thêm, và không có
  pool nào bị ô nhiễm.
- **Số guard/J/RMS của smoke 251 GIỮ NGUYÊN giá trị** (đo thật, exit=0,
  playFalse 0, RMS=0 (A) 0 mẫu, J live ph1 2/2): bundle đổi chỉ chạm
  stabilizePreview/preview, không đổi code guard/J — các số này không bị
  ảnh hưởng theo hướng có lợi cho fix.
- **Số decode/flush/demux của smoke 251 gắn cờ KHÔNG ĐỒNG NHẤT** (ghi
  riêng, không dùng so sánh liên đợt, không cộng vào pool nào): sự kiện
  demux smoke 1.002 ms vẫn nằm NGOÀI pool 64→65 như P3-252 đã phán
  (§9-252); flush/smoke 251 không vào pool flush (filter smoke).
- Hệ quả cho 253: smoke 253 đo trên 1 bundle duy nhất (B6fQ6OR6 cả hai
  đầu) nên KHÔNG gặp vấn đề này — các số smoke 253 đồng nhất nội bộ.

## §13. (A) 253 + cửa DECODE S1/D1 253 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 253 — marker KHÔNG SỚM, nhưng RMS=0 (A) 2 mẫu

- Marker DECODE đầu (smoke S1) 20:48:06Z = +12m15s sau mở đợt, SAU mốc 10
  phút (20:45:51Z) 2m15s — KHÔNG SỚM. Cửa 253: S1 [20:48:06Z, 20:51:11Z]
  (smoke exit=0), G1 [20:51:11Z, 20:51:27Z] 16 s, D1 [20:51:27Z,
  21:20:21Z] (5/5 OK att1).
- RMS=0 (A) 2 mẫu ở pass d (xem §10.7) → (A) KHÔNG ĐẠT; đề xuất chuỗi
  (A) 2 → 0 (ĐỨT). Parent quyết ở §14.2-253.

### §13.2 Quét DECODE cửa S1/D1 253 (P3-253 làm, 21:26–21:32Z — mtime-scan
toàn hidden_files + repo-1, birth-scan bằng `stat -c %W` toàn bộ dir
round253-* (trừ p3) + repo-1 apps/scripts/benchmarks/docs)

- **S1 [20:48:06Z, 20:51:11Z]: 1 file duy nhất ngoài P3:**
  - (a) **P2 — `volkey253-run2.log` append trong S1** (mtime 20:49:20Z;
    sinh 20:47:27Z, tức run bắt đầu TRƯỚC S1 — cùng mẫu 252: log sinh
    trước S1, append trong S1).
- **G1 [20:51:11Z, 20:51:27Z]: 0 file.**
- **D1 [20:51:27Z, 21:20:21Z]: 0 file** (mtime-scan hidden_files trừ
  round253-p3: 0; birth-scan round253-* trừ p3: 0; mtime + birth repo-1:
  0; dist/: 0 file đổi trong S1+D1 — bundle giữ nguyên B6fQ6OR6).
- Ghi chú: các file kit của luồng khác sinh 20:40–20:47Z (TRƯỚC S1) không
  tính; file o8-webkit của T8 sinh 21:20:26Z (SAU khi D1 đóng 21:20:21Z)
  không tính; DRAFT-LIMITS.md của T5 sinh 20:47:05Z (TRƯỚC S1) không
  tính. P3-253 KHÔNG quét W1 (thuộc T4) — chỉ ghi nhận cửa DECODE của
  mình.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của chính
  mình trong `round253-p3/` (probe/driver — bản thân phép đo) + file /tmp;
  KHÔNG ghi gì vào repo-1 source hay dir của luồng khác. Build dist +
  suite + AB-NOFIX đều xong TRƯỚC S1 (20:43–20:48Z); phân tích 253 chạy
  SAU D1 (21:21–21:24Z); LIMITS viết sau khi quét DECODE (21:32Z, gate
  CLEAR).
- **P3 KHÔNG gán số F — parent/T10 phán** (tiền lệ các đợt trước).

## §14. Kit 253 + lỗi (đã sửa, kiểm trước khi chạy) + batch/stage

- Copy kit 252→253 bằng sed; 5 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check (xem §0). Poll interval probe: 253 ms (sed-drift
  theo số đợt; nhất quán nội bộ).
- **LỖI THỦ TỤC ĐÃ SỬA — BOOT_NUM:** đợt 253 chạy driver + smoke KÈM
  `BOOT_NUM=214` (nhiệm vụ 2): **6/6 JSON có `boot.num = 214`**
  (bootId `25a8b073-…`, btime 1796672185) — không lặp lại lỗi 252 (5 JSON
  driver boot.num = None).
- **LƯU Ý CHO 254 — clamp-scan KHÔNG nằm trong `run-analysis253.sh`:**
  P3-253 chạy `clamp-scan253.py` bằng tay SAU khi phân tích xong (21:25Z,
  gate-check trước). Các số clamp 253 vẫn đầy đủ và đúng (band mới đã
  áp dụng), nhưng để tránh sót, **P3-254 đưa clamp-scan vào
  run-analysis** (hoặc chạy ngay sau bước final) — ghi rõ ở đây để
  closer 254 kiểm tra có `clamp-scan254-out.txt` trước khi đóng cờ.
- **Nợ 254:** cập nhật base N11b trong final254.py: comment "qua dot 253"
  + thêm 2 điểm mới (a 2,329 / d 2,064) vào list (n=67 → kiểm median
  2,475 / mean 3,149 KHỚP §10.3-253 trước khi chạy).
- **Batch P3-253 (4 file mới dưới repo-1):**
  - `docs/PHASE9_ROUND253_P3_LIMITS.md` (LIMITS này) + `.done` (0 B)
  - `benchmarks/reverse253/audio-probe-253.mjs` (probe kit 253)
  - `apps/web/src/lib/reverseAudio253P3.test.ts` (suite test 253, 3/3 PASS)
- **Stage:** paths NUL-delimited có trailing NUL tại
  `~/workspace/repo-1-push/paths-loop/phase9-round253-p3.txt` (4 entry
  text, dưới repo-1, không binary, không entry hidden_files, không đường
  dẫn tuyệt đối, tôn trọng 40 mục loại trừ đứng — kiểm theo mẫu
  phase9-round252-p3.txt).
- **Đợt 253 r253 (P3): P3 chỉ báo số của mình:** P3-253 đóng góp 4 file
  mới / 4 entry / 4 đường dẫn (LIMITS + .done + probe + test). Số tổng
  đợt 253 do T10 tổng hợp ở §14.2-253.
- **Chờ push (cộng dồn sau 252, parent-252): 204–252 = 609 batch / 2.826
  entry / 2.658 đường dẫn / 2.614 file mới** + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
  P3-253 thêm 4 file mới vào hàng chờ (chưa tính vào tổng trên cho tới khi
  T10-253 cộng).
- **Boot #214 vẫn sống cuối đợt** (btime 1796672185, boot_id `25a8b073-…`,
  kiểm 21:32Z) — không reboot trong đợt 253.
- **Nộp đủ 3 cờ trước hạn nộp sớm ~22:35:51Z:** LIMITS + `.done` + paths
  (xem báo cáo cuối cho parent).
