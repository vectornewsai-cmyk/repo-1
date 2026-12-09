# PHASE9 ROUND 254 — P3 LIMITS

Đợt 254 = đợt thứ 62 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 23:35:51Z 07/12/2026 (06:35:51 +07 08/12). Hạn nộp sớm
~01:35:51Z, hạn cứng 02:35:51Z 08/12/2026 (09:35:51 +07 08/12). KHÔNG PUSH.

**Nhiệm vụ bàn giao (b)/(k)-253, parent quyết:** (1) (A) KHÔNG ĐẠT (chuỗi
2→0; RMS=0 2 mẫu pass d-253 idx 663–664 — P3 phán, P2 + T4 đồng thuận ở
253; marker KHÔNG SỚM 20:48:06Z = +12m15s) — chẩn đoán gốc + sửa, đo lại
(A) bằng số thật; (2) drift S2 tiếp tục cải thiện; decode/flush; re-decode;
PFR; J15 biên 0,318 s kiểm lần thứ 19; (3) clamp-scan (iii) [300,1,300,6] +
BOOT_NUM dùng đúng — kiểm lại trên #216 (BOOT_NUM=216); (4) sampler v2
KHÔNG CHẠY ở 253 — chẩn đoán vì sao, sửa nếu được, ghi rõ; (5) N11b; suite
142/142 PASS (giữ); AB-NOFIX PASS; smoke 251 KHÔNG tính vào pool nào
(quyết (b)-253); (6) đối chiếu P4 17/17 mục (253: KHỚP — giữ; dùng MỘT
định nghĩa playOk Δ: toàn-pass headline + pha-1-only số phụ).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-253 (agg `docs/PHASE9_ROUND253_LIMITS.md` bản parent thật
  68.196 B / `2668cb51`, ĐỢT SẠCH #34, tổng điền sẵn GIỮ 41, (q) parent-253
  = 41 — kiểm trực tiếp trên đĩa lúc mở đợt 23:38Z).** r253 = 13/36/36/34;
  204–253 = 622/2.862/2.692/2.648. Chờ push 204–253 = 622 batch / 2.862
  entry / 2.692 đường dẫn / 2.648 file mới.
- **Boot lúc mở đợt: #216** (btime 1796686484 = 23:34:44Z 07/12, boot_id
  `0253524d-e2a3-45bd-ae99-398d9197a91c` — kiểm trực tiếp /proc + boot_id +
  uptime lúc mở đợt 23:38Z + lại lúc viết LIMITS 00:53Z: boot_id +
  `uptime -s` KHÔNG ĐỔI). **Không reboot trong đợt 254.** Reboot #35
  (#215 → #216) xảy ra 23:34:44Z, ~67 s trước khi đợt mở.
- **FIX (A) — schedule-ahead (mới đợt 254, thay code guard từ đợt 243):**
  lên lịch đoạn lặp kế trên đồng hồ audio tại lúc đoạn hiện tại bắt đầu
  (`playSegmentAt` mới trong `reverseAudio.ts` + `scheduleLoopAhead` /
  adopt trong `reverseAudioWiring.ts` — xem §13.1). md5 sau sửa (kiểm
  00:53Z): `reverseAudio.ts` `40c66643f7ac130a47aac8d8f7ead469`,
  `reverseAudioWiring.ts` `af64718cf2e1b63fa6cc56ae701da7f0`. Test mới
  `reverseAudio254P3.test.ts` (27.106 B, md5
  `796714d1c1db9e171d021cd945b27667`) 6/6 PASS; suite 145/145 PASS (xem §1).
- **Bundle: 1 bundle duy nhất cả đợt.** P3 build lần 1 duy nhất 23:57:22Z
  (`npm run build`: tsc 0 lỗi + vite build ✓ 7,37 s) →
  `index-D4T4KpUj.js` (1.811.716 B, md5
  `c8869af57389c22f8933ae68abdaf165` — bundle MỚI, chứa fix schedule-ahead;
  khác bundle 253 `B6fQ6OR6`). **Smoke + driver chạy trên bundle
  `D4T4KpUj`** (bundleBefore = bundleAfter = `D4T4KpUj` ở cả 6 pass 254 —
  kiểm sau driver từ JSON gốc). dist/ KHÔNG có file nào đổi trong S1+D1
  (quét §13).
- **Kit 253→254:** copy toàn bộ script 253 bằng sed 253→254 (chỉ script,
  không copy log/JSON/output cũ); đã sửa 6 bẫy sed + nhiệm vụ (xem §14):
  (1) `range(208, 254)` → `range(208, 255)` trong `drule254.py` và
  `final254.py`; (2) tuple flush-pool thiếu 253 → thêm lại 253; (3) glob
  r2p thiếu round253 → thêm lại dòng glob round253; (4) base N11b trong
  final254.py cập nhật n=65 → n=67 (THÊM 2 điểm mới của 253: a 2,329 /
  d 2,064 vào đúng vị trí sắp xếp — kiểm lại: median 2,475 / mean 3,149
  KHỚP §10.3-253 từng số); (5) band classifier clamp-scan (iii)
  [300,1,300,6] đã có sẵn (sửa từ đợt 253); (6) **clamp-scan ĐƯA VÀO
  `run-analysis254.sh`** (nợ 253 — chạy sau bước final; đã xác minh
  `clamp-scan254-out.txt` có trong output phân tích). Tất cả script `.py`
  compile OK, `.sh` bash -n OK, `.mjs` node --check OK trước khi chạy.
- **Poll interval probe: 254 ms** (sed-drift theo số đợt; analyze254.py +
  comment đều ghi 254 ms, nhất quán nội bộ; `pollStepMs=254` trong JSON).
- **(A) cơ chế 254: marker S1 23:58:01Z = +22m10s sau mở đợt, SAU mốc 10
  phút (23:45:51Z) 12m10s — KHÔNG SỚM.** Nhưng RMS=0 (A) có 141 mẫu ở cả
  6 pass → (A) KHÔNG ĐẠT, TỆ HƠN NHIỀU so với 253 (2 mẫu) — xem §1,
  §10.7, §13.1. Đề xuất chuỗi (A) GIỮ 0 (253: 2 → 0; 254 KHÔNG ĐẠT lại).
- **Sự cố driver lần 1 (ghi nhận):** lần chạy driver đầu (00:01:34Z,
  `nohup`) bị runtime teardown giết cùng exec session trước khi ghi bất
  kỳ file nào (không có `driver-254.log`, không JSON); P3 chạy lại bằng
  `setsid` 00:02:13Z — D1 đo thật là lần chạy này [00:02:13Z, 00:31:18Z],
  5/5 OK att1. Early-rate watcher (pid riêng) sống sót qua lần giết đầu
  và quyết đúng 00:14:30Z. Bài học: không dùng `nohup ... &` trong exec
  session cho tiến trình dài — dùng `setsid` để tách session hoàn toàn
  (bổ sung bài học T9-253 về `cd... && nohup`).
- **Ghi nhận ngoài luồng:** `~/MEMORY.md` bị một tiến trình ngoài sửa
  trong lúc P3 làm việc (dòng "Chưa lên" bị cắt gọn, mất số
  622/2.862/2.692/2.648) — P3 KHÔNG sửa file này; các số đầy đủ vẫn còn
  trong agg-253 §14.1/§14.2 (q) và neo trên.

## §1. Verdict — ĐO MỚI 254 (parent quyết FINAL ở §14.2-254)

- **(A) KHÔNG ĐẠT — HỒI QUY NẶNG DO FIX MỚI:** RMS=0 (A) **141 mẫu**
  (driver 135 + smoke 6), **24 chuỗi ≥3** (117 mẫu trong chuỗi), ở CẢ 6
  pass (long 62, a 11, b 33, c 23, d 6, smoke 6) — so với 253: 2 mẫu, 0
  chuỗi ≥3, chỉ pass d. Chuỗi dài nhất: long idx 7436–7451 (16 mẫu).
  **Gốc rễ (đã chứng minh bằng số, xem §13.1): `playSegmentAt` ngắt
  kết nối đoạn đang phát bằng `setTimeout` trên đồng hồ WALL trong khi
  thời lượng tính bằng đồng hồ AUDIO — đồng hồ audio lag wall 50–500 ms
  dưới tải (VM 1,5 CPU, headless Chromium) nên timeout nổ sớm ~120 ms
  (audio-time) trước khi đoạn kế bắt đầu.** Nội dung audio gốc LOẠI TRỪ
  (ffmpeg: mean −9,9 dB ở mọi cửa sổ quanh các điểm lặng). Fix đúng cho
  255: bỏ `setTimeout` ngắt kết nối trong `playSegmentAt` (dựa vào
  `stop()` trên đồng hồ audio + GC, hoặc `onended`) — xem §13.1. Đề xuất
  chuỗi (A) GIỮ 0.
- **Schedule-ahead VẬN HÀNH (nhưng gây hồi quy trên):**
  loopAheadScheduled driver **2.031** / smoke 228; loopAheadAdopted driver
  **489** / smoke 54; holdLoopRestart driver **1** (chỉ pass b) / smoke 1
  (253: hlr hàng trăm — tick restart gần như được thay bằng adopt).
  playOk Δ toàn-pass driver **1.544** / smoke 175 (thấp hơn 253: 2.021/
  218 — vì loop nay do adopt gánh, không đếm vào playOk); pha-1-only
  driver **1.074** / smoke 86. playFalse 0 mọi pass/pha.
- **Decode/flush VẪN NHANH:** decode đầu long 2,618 s (253: 2,359 s);
  J live ph1 29/29, 0 trượt; **flush ≥6 s ph1 0/34, mọi pha 0/49** (253:
  0/33, 0/48); early-rate long+a 0/16 = 0,0% → **sampler v2 KHÔNG CHẠY**
  đợt này (luật (f)-221); drift S2 39/236/235 — CẢI THIỆN TIẾP (253:
  68/436/431). Tải máy trong lúc driver chạy: load1 1,79 lúc mở driver →
  1,94 lúc kết thúc.
- **Smoke 254 (S1 [23:58:01Z, 00:00:57Z], exit=0):** records 4.892 (ph1
  2.143 + ph2 2.749 — NHIỀU hơn 253: 3.294 do lấy mẫu nhanh hơn khi tải
  nhẹ); sounding 4.442, RMS 0,0013–0,4391; playFalse 0; playOk Δ
  toàn-pass 175 / pha-1-only 86; playClamped 10; loopAheadScheduled 228 /
  Adopted 54 / hlr 1; bundle D4T4KpUj cả hai đầu (KHÔNG đổi giữa chừng);
  loadPreClick 2,17; decode đầu 1.772 ms; rebuild ph1 n=2 max 2.105 ms;
  demux max 348 ms; flush đầu 1.376 ms; THO FROZEN med 0,152 / p90 0,363 /
  max 0,552. G1 76 s (00:00:57–00:02:13Z).
- **Suite 254: 145/145 PASS, 0 bad, exit=0** (18 file; reverseAudio254P3
  6/6 PASS — gồm 3 test A/B/C giữ nguyên fix clamp 242/243 + 3 test D/E/F
  schedule-ahead; tsc 0 lỗi — 1 lỗi duy nhất lúc đầu ở chính file test
  254 đã sửa trước khi build). **AB-NOFIX: PASS** (bản trước-fix tái hiện
  đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1, pc+1, hlr+0; bản fix
  (A) đổi nó thành pc+1, hlr+1, pf 0).
- **Driver 254 (D1 [00:02:13Z, 00:31:18Z]): 5/5 OK att1** (long 00:07:16,
  a 00:14:27, b 00:20:39, c 00:26:21, d 00:31:18; marker GO 00:31:18Z).
- **Records tổng 254: 43.979** (driver 39.087 + smoke 4.892). **playFalse
  0** mọi pass/pha. playOk Δ toàn-pass driver **1.544** / smoke **175**;
  pha-1-only driver **1.074** / smoke **86** (xem §11 về 2 định nghĩa +
  loopAheadAdopted làm số loop mới).
- **J live ph1: 29/29, 0 trượt** (long 9, a/b/c/d 5) — xem §10.1.
- **J15: 0/1.293, biên 0,318 s KHÔNG ĐỔI (lần thứ 19)**; J15>15 s: 530
  (GIỮ); phân biệt thật 6 (GIỮ); J12>12 s: 658 (GIỮ); phân biệt thật 24
  (GIỮ); vọt >2×: 82 cặp toàn pool, mới đợt 254: 0. Drule: D12 trượt
  3/1.293 (3 cũ); D15 trượt 2/1.293; D18/K5/K6/K7 0 trượt — xem §10.2.
- **N11b: +2 điểm mới** (b 2,430 s, loadPreClick 0,79; c 2,237 s,
  loadPreClick 0,90); a (1,788) và d (2,023) không tính (loadPreClick
  1,52 / 1,24 > 1,2); long tham chiếu 2,618 s (loadPreClick 3,74, không
  eligible). **n 67 → 69; median 2,475 → 2,473 s; mean 3,149 → 3,125 s;
  ĐẠT 59/67 → 61/69** — xem §10.3.
- **Re-decode [270,300]: 4/5 nhanh hơn** (long −574; a +166 ms CHẬM HƠN;
  b −308; c −135; d −13 ms); **lũy kế 134/175 → 138/180**. b chậm hơn 3
  đợt liền (251: +1.994 ms; 252: +100 ms; 253: +493 ms) ĐÃ ĐỨT — b nhanh
  hơn ở 254. a chậm hơn lần đầu trong chuỗi gần đây (253: −434 ms) — xem
  §10.8.
- **RMS=0 (A): 141 mẫu — KHÔNG SẠCH** (xem trên); PFR: **0/297** (lũy kế
  291 + 6).
- **Clamp: 45 bước driver, Δ52 — 45 (iii) + 0 KHAC + 0 (i)** (band
  [300,1,300,6] giữ từ 253); smoke 10 bước Δ10 (9 (iii) + 1 KHAC tại ph
  270,5). replay ph≤270,6 (sự kiện clamp): driver 0, smoke 1 → 1.
  **Clamp (i) = 0 đợt thứ 4 liên tiếp** — xem §10.6.
- **Flush ≥6 s: ph1 0/34, mọi pha 0/49** — xem §10.5.
- **Demux >900 ms: 0 sự kiện mới** (max driver 686 ms, smoke 348 ms) →
  **pool GIỮ 65** — xem §10.8.
- **Sampler v2: KHÔNG CHẠY** (early-rate long+a 0/16 = 0,0% ≤ 15%; cờ
  `SAMPLER254-ON` KHÔNG tạo; số mẫu sampler n=0 mọi pass; decode 254 có
  sampler n=49 — xem §10.4). Chuỗi sampler BẬT 2 đợt (251, 252) ĐỨT từ
  253 và vẫn đứt ở 254 — quyết theo luật, không phải lỗi đo.
- **Drift S2: 39 cụm / 236 thô / 235 lọc — CẢI THIỆN TIẾP** (253:
  68/436/431) — xem §10.9.
- **Quét DECODE cửa S1/D1 254: xem §13** — S1: 0 file; G1: 1 file T2
  (birth 00:01:07Z, mtime 00:32:29Z — script listing chạy xuyên G1+D1);
  D1: 0 file; repo-1 0; dist 0 đổi. P3 tự kiểm: 0 vi phạm; P3 KHÔNG gán
  số F.
- **BOOT_NUM=216 đã kèm — 6/6 JSON driver + smoke có `boot.num = 216`**
  (bootId `0253524d-…`, btime 1796686484).

## PHẦN A — ĐO MỚI 254 (phân tích 00:38–00:42Z, script kit 254 trên JSON gốc)

### §10.1 J live 254 — 29/29, 0 trượt

- long: ph1 rebuild n=9, 0 trượt, max 3.225 s, first 2.618 s.
- a: n=5, 0 trượt, max 2.214 s, first 1.788 s.
- b: n=5, 0 trượt, max 2.803 s, first 2.430 s.
- c: n=5, 0 trượt, max 2.788 s, first 2.237 s.
- d: n=5, 0 trượt, max 2.443 s, first 2.023 s.
- Smoke: ph1 n=2, max 2.105 s (không tính vào 29 driver).
- **TỔNG J live ph1 driver: 29 rebuild, 0 trượt.** Biên hẹp nhất ph1:
  long 11,775 s (rebuild #4 decode 3.225 s, preload 15 s); a 12,786 s;
  b 12,197 s; c 12,212 s; d 12,557 s. Decode đầu long chậm hơn 253 đôi
  chút (2,618 vs 2,359 s) nhưng vẫn nhanh; a/b/c/d đều dưới 2,5 s.

### §10.2 J15 / J12 254 — 0/1.293, biên 0,318 s KHÔNG ĐỔI (lần thứ 19)

- Pool: 215 file, 1.293 rebuild (+29 mới so với 1.264 đợt 253, 0 MISS
  mới — cả 29 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.293; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) — KHÔNG
  ĐỔI lần thứ 19. J15>15 s: 530 (253: 530, GIỮ); phân biệt thật 6 (253: 6,
  GIỮ) — không có case mới nào.
- J12>12 s: 658 (253: 658, GIỮ); phân biệt thật 24 (253: 24, GIỮ) — không
  có case mới nào.
- Vọt >2×: 82 cặp toàn pool; mới đợt 254: 0 cặp. Không có cặp nào >3×
  mới.
- Drule: D12 trượt 3/1.293 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.293; D18 trượt 0/1.293; K5/K6/K7
  trượt 0/1.293 (kích hoạt nhanh-3× K6 88,2% / K7 81,4%).

### §10.3 N11b 254 — +2 điểm mới, n 67 → 69

- a: decode-đầu 1.788 ms, loadPreClick 1,52 → KHÔNG tính.
- b: decode-đầu 2.430 ms, loadPreClick 0,79 → **TÍNH**.
- c: decode-đầu 2.237 ms, loadPreClick 0,90 → **TÍNH**.
- d: decode-đầu 2.023 ms, loadPreClick 1,24 → KHÔNG tính.
- long: decode-đầu 2.618 ms, loadPreClick 3,74 → KHÔNG eligible (tham
  chiếu; n=70 tham chiếu: median 2,473 s, mean 3,125 s — xem final254).
- **n 67 → 69; median 2,475 → 2,473 s; mean 3,149 → 3,125 s; ĐẠT 59/67 →
  61/69.** Base list trong final255.py phải cập nhật comment "qua dot
  254" + thêm 2 điểm mới (b 2,430 / c 2,237) vào list (n=69 → kiểm median
  2,473 / mean 3,125 KHỚP §10.3-254 trước khi chạy).

### §10.4 Sampler v2 254 — KHÔNG CHẠY (quyết từ dữ liệu 254)

- Early-rate long+a: long 0/10 + a 0/6 = **0/16 = 0,0% ≤ 15% → KHÔNG CHẠY**
  sampler v2 cho b/c/d (luật (f)-221). Cờ `SAMPLER254-ON` KHÔNG tồn tại
  (watcher quyết 00:14:30Z, P3 không tạo trước — đúng luật).
- Chẩn đoán vì sao không chạy (nhiệm vụ 4): **KHÔNG phải lỗi code.**
  Watcher tính đúng: flush ≥6 s ph1 ở long+a = 0 (decode/flush nhanh lại
  hoàn toàn, §10.5) nên không có gì để sampler đo — sampler chỉ bật khi
  flush chậm sớm >15%. Cùng kết luận như 253 (0/15); đề xuất cho parent:
  nếu muốn sampler chạy để lấy mẫu đối chứng, cần sửa luật (f)-221 (vd
  thêm 1 pass đối chứng bắt buộc) — P3 KHÔNG tự đổi luật.
- Số mẫu sampler: long/a/b/c/d n=0. Decode 254 có sampler: n=49 (không
  tính tương quan). Chuỗi sampler BẬT 2 đợt (251, 252) ĐỨT từ 253, vẫn
  đứt ở 254 — quyết theo luật.

### §10.5 Flush 254 — NHANH HOÀN TOÀN (0/34 ph1)

- Flush ≥6 s ph1: long 0/10, a 0/6, b 0/6, c 0/6, d 0/6 → **0/34** (mọi
  pha 0/49). Flush chậm nhất đợt: long rebuild #4 flush 2.739 ms /
  decode 3.225 ms (ph1); mọi decode đều < 3,3 s.
- Pool flush (208–254): lần đầu (cold) n=192 med 2.397 s mean 3.139 s max
  17.898 s; rebuild n=1.209 med 3.213 s mean 4.253 s; re-decode ph2 n=187
  med 1.923 s mean 2.533 s; tất cả ph1 n=1.401 med 3.096 s mean 4.100 s.
  flush/tổng decode: med 0,85 mean 0,84 (n=2.036).
- Tương quan: flush~load1mean r=+0,186; flush~cpumean r=+0,388 (n=2.036)
  — tương tự 253; tải CPU vẫn giải thích một phần flush chậm trong pool,
  nhưng đợt 254 tải nhẹ nên flush nhanh.
- Lưu ý pool: flush-pool254.py đếm 210 file (đứng từ trước: tuple bỏ qua
  round 235 — r2p gồm 235 nên đếm 215 file; chênh 5 file là quirk đứng,
  không phải lỗi mới).

### §10.6 Clamp / playFalse 254 — 45 bước driver, 0 (i); 1 KHAC (smoke)

- Theo pass (clamp-scan254, band (iii) [300,1,300,6] giữ từ 253): a 10
  bước (Δ12), b 12 bước (Δ13), c 7 bước (Δ8), d 8 bước (Δ9), long 8 bước
  (Δ10), smoke 10 bước (Δ10). **Tổng driver 45 bước, Δ52; tổng cả smoke
  55 bước, Δ62.** Probe KET LUAN Δs khớp clamp-scan Δs từng pass
  (playClamped: a 12 / b 13 / c 8 / d 9 / long 10 / smoke 10).
- Phân loại 45 sự kiện driver: **45 mép trên (iii) + 0 KHAC + 0 mép dưới
  (i)**. Smoke: 9 (iii) + **1 KHAC** (ph2 idx 4299, ph=270,5, dpc=+1,
  dhlr=+1, dpo=+1 — clamp tại biên replay, KHÔNG phải mép trên 300.x;
  KHAC đầu tiên kể từ đợt 252 — 253 KHAC = 0).
- playFalse 0 mọi pass/pha; replay ph≤270,6 (sự kiện clamp): **driver 0**,
  smoke 1 → **1**. (Lưu ý: con số 253 "driver 304, smoke 15 → 319" đếm
  RECORDS có ph≤270,6; từ 254 clamp-scan đếm SỰ KIỆN clamp trong vùng
  replay — hai cách đếm khác nhau, không so sánh trực tiếp.)
- **Clamp (i) = 0 đợt thứ 4 liên tiếp** (chuỗi 1 lần/đợt ở 248/249/250 đã
  đứt ở 251 và KHÔNG nối lại).

### §10.7 RMS=0 (A) / PFR 254 — 141 mẫu, 24 chuỗi ≥3 — KHÔNG SẠCH

- RMS=0 (A) sau tiếng đầu (pha 1): long **62** mẫu, 11 chuỗi ≥3
  [(574,576), (628,631), (1578,1580), (1637,1643), (2232,2235),
  (3350,3353), (3401,3405), (4444,4449), (6881,6883), (7436,7451) —
  dài nhất 16 mẫu idx 7436–7451, ph=170,3333, ctxT 126,221–126,311];
  a **11** mẫu, 2 chuỗi [(2899,2903), (4758,4762)] + 1 mẫu đơn idx 4130;
  b **33** mẫu, 5 chuỗi [(1189,1191), (2466,2474), (3049,3054),
  (3587,3591), (4713,4717)] + 5 mẫu đơn; c **23** mẫu, 5 chuỗi
  [(1731,1734), (3344,3346), (3756,3759), (3855,3858), (4389,4391)] + 5
  mẫu đơn; d **6** mẫu, 1 chuỗi [(1857,1859)] + 3 mẫu đơn; smoke **6**
  mẫu, 0 chuỗi ≥3 (3 cặp: [649,650], [1806,1807], [1836,1837]).
- **Tổng: 141 mẫu (driver 135 + smoke 6); 24 chuỗi ≥3 (117 mẫu trong
  chuỗi).** Không kèm playFalse nào (playFalse=0 mọi pass/pha) và không
  kèm holdBranchRestart nào (hbr=0 mọi pass/pha).
- **KHÔNG SẠCH — đề xuất chuỗi (A) GIỮ 0** (253: 2 → 0; 254 KHÔNG ĐẠT lại
  — đợt thứ 2 liên tiếp có mẫu RMS=0, và tệ hơn nhiều: 2 → 141 mẫu).
  Parent quyết ở §14.2-254. Ghi rõ: đây KHÔNG phải 1-2 mẫu đơn lẻ như
  253 — đây là hồi quy hệ thống do fix schedule-ahead (xem §13.1); mọi
  chuỗi đều ở điểm nối đoạn lặp trong hold (ph không đổi trong chuỗi).
- PFR: 0 record pfr cả 6 pass → **0/297** (lũy kế 291 + 6). **Lệ PFR
  pha-1-only GIỮ.**

### §10.8 Re-decode / demux 254

- Re-decode [270,300]: long −574 ms; a +166 ms CHẬM HƠN; b −308 ms;
  c −135 ms; d −13 ms; smoke +351 ms CHẬM HƠN (first 1.772 ms → redecode
  2.123 ms; không tính vào 5 pass chính — smoke đo 40 s). **4/5 nhanh hơn; lũy kế
  134/175 → 138/180.** b chậm hơn 3 đợt liền (251: +1.994 ms; 252:
  +100 ms; 253: +493 ms) ĐÃ ĐỨT ở 254. a chậm hơn lần đầu trong chuỗi
  gần đây (251/252/253 đều nhanh hơn: −434 ms ở 253).
- Demux >900 ms — 0 sự kiện mới trong JSON 254 (max driver 686 ms;
  max smoke 348 ms). **Pool demux>900 ms driver: GIỮ 65** (chỉ tính
  driver; smoke ngoài pool theo thiết kế từ đầu).

### §10.9 Drift S2 254 — CẢI THIỆN TIẾP (39 / 236 / 235)

- Cụm: long 12, a 7, b 2, c 3, d 15 → **39** (253: 68, −29).
- Over-bar thô: long 74, a 30, b 12, c 33, d 87 → **236** (253: 436,
  −200).
- Kept/lọc: long 74, a 30, b 12, c 33, d 86 → **235** (253: 431, −196;
  bộ lọc bỏ 1: d −1).
- THO med/p90/max (analyze): long FROZEN 0,130/0,363/0,585, MOVING
  0,078/0,152/0,504; a FROZEN 0,141/0,348/0,585, MOVING 0,096/0,167/
  0,730; b FROZEN 0,133/0,315/0,537, MOVING 0,093/0,167/0,493; c FROZEN
  0,133/0,348/0,537, MOVING 0,085/0,159/0,496; d FROZEN 0,156/0,381/
  0,796, MOVING 0,100/0,189/0,796; smoke FROZEN 0,152/0,363/0,552,
  MOVING 0,104/0,185/0,526.
- Drift cải thiện 3 đợt liền (252: 111/633/624 → 253: 68/436/431 → 254:
  39/236/235) cùng lúc decode/flush nhanh — drift là triệu chứng tải hệ
  thống, không phải lỗi guard (J live vẫn 0 trượt). Lưu ý: drift cải
  thiện NGAY CẢ KHI (A) hồi quy — hai hiện tượng độc lập (drift đo
  peakHz/ph, (A) đo RMS=0 do ngắt gain).

## §11. Đối chiếu P3↔P4 đợt 254 — CHƯA LÀM (P4-254 chưa nộp lúc P3 đóng)

- **P4-254 CHƯA NỘP** `docs/PHASE9_ROUND254_P4_LIMITS.md` lúc P3 viết
  LIMITS này (00:53Z 08/12; T01/T56/T5/T7 đã nộp, P4 chưa). Đối chiếu
  17/17 mục KHÔNG làm được trong đợt này — **ghi số P3 tại đây để T10
  (hoặc P4-255) đối chiếu sau, không phán thay.**
- **Số P3-254 để đối chiếu (đếm độc lập từ JSON gốc 254):**
  - Records driver (len(records)): a 7.516 / b 7.232 / c 6.813 / d 7.168 /
    long 10.358 → **driver 39.087**; smoke 4.892; tổng 43.979. (recCount
    trong JSON nhỏ hơn 1 mỗi pass: a 7.515 / b 7.231 / c 6.812 / d 7.167 /
    long 10.357 / smoke 4.891 — chênh 1 là quirk đếm của probe, đã có từ
    các đợt trước; số headline dùng len(records) như 253.)
  - playOk Δ toàn-pass (countersEnd.playOk): driver **1.544** (a 281 /
    b 281 / c 283 / d 280 / long 419) / smoke **175** — định nghĩa headline
    theo quyết parent 253.
  - playOk Δ pha-1-only (Δ counters trên records ph1): driver **1.074**
    (a 186 / b 189 / c 190 / d 191 / long 318) / smoke **86** — số phụ
    theo quyết parent 253.
  - loopAhead (số mới đợt 254 — P4 chưa từng đo): Scheduled driver 2.031
    (a 374 / b 376 / c 371 / d 380 / long 530) / smoke 228; Adopted
    driver **489** (a 93 / b 96 / c 88 / d 101 / long 111) / smoke 54;
    holdLoopRestart driver 1 (b) / smoke 1.
  - Clamp (iii) [300,1,300,6]: driver 45 bước, Δ52 (a 10/Δ12, b 12/Δ13,
    c 7/Δ8, d 8/Δ9, long 8/Δ10); smoke 10 bước, Δ10; KHAC 1 (smoke ph2
    idx 4299, ph=270,5).
  - RMS=0 (A) pha 1: long 62, a 11, b 33, c 23, d 6, smoke 6 → **141**;
    playFalse 0 mọi pass/pha; PFR 0/297.
- **Lưu ý đối chiếu:** playOk toàn-pass 254 (1.544) THẤP HƠN NHIỀU so với
  253 (2.021) — KHÔNG phải lỗi đo: loop nay do loopAheadAdopted gánh
  (489 lần) thay cho tick restart, nên playOk (đếm lần gọi playSegment
  bằng tick) giảm tương ứng. Tổng "lần nối đoạn" = playOk + Adopted =
  1.544 + 489 = 2.033 (driver) — cùng bậc với 2.021 ở 253. P4 khi đối
  chiếu cần cộng cả hai, không chỉ so playOk.

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 254: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 254: smoke 254 đo trên 1 bundle duy nhất (D4T4KpUj cả hai
  đầu) nên KHÔNG gặp vấn đề này — các số smoke 254 đồng nhất nội bộ;
  smoke 254 vẫn ngoài pool driver theo thiết kế (như mọi đợt).

## §13. (A) 254 + cửa DECODE S1/D1 254 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 254 — marker KHÔNG SỚM, nhưng RMS=0 (A) 141 mẫu: fix schedule-ahead hồi quy

- Marker DECODE đầu (smoke S1) 23:58:01Z = +22m10s sau mở đợt, SAU mốc 10
  phút (23:45:51Z) 12m10s — KHÔNG SỚM. Cửa 254: S1 [23:58:01Z, 00:00:57Z]
  (smoke exit=0), G1 [00:00:57Z, 00:02:13Z] 76 s, D1 [00:02:13Z,
  00:31:18Z] (5/5 OK att1).
- RMS=0 (A) 141 mẫu, 24 chuỗi ≥3 (xem §10.7) → (A) KHÔNG ĐẠT; đề xuất
  chuỗi (A) GIỮ 0. Parent quyết ở §14.2-254.
- **Fix đã ship ở 254 (để đo): schedule-ahead.** Thiết kế: lên lịch đoạn
  lặp kế trên đồng hồ audio ngay khi đoạn hiện tại bắt đầu
  (`whenSec = segEnd − 0,1 s`), tick chỉ adopt khi tới giờ — để đoạn kế
  gánh qua rAF stall (gốc rễ 253: stall 590 ms straddle segEnd). Vận hành
  đúng phần này: Adopted 489 lần, hlr chỉ còn 1 (driver).
- **Hồi quy: `setTimeout` ngắt kết nối trong `playSegmentAt`
  (`reverseAudio.ts`).** Khi lên lịch đoạn kế, code đặt
  `this.prevSource = prevSrc` (đoạn ĐANG PHÁT) + `setTimeout(disconnect,
  (whenSec − t0 + fadeSec)*1000 + 50 ms)` — thời lượng tính bằng đồng hồ
  AUDIO nhưng `setTimeout` chạy bằng đồng hồ WALL. Dưới tải VM này,
  đồng hồ audio lag wall 50–500 ms (bằng chứng trực tiếp: record a idx
  2898→2899 wall +70 ms nhưng ctxT chỉ +20 ms; idx 4753→4754 wall +61 ms
  nhưng ctxT +0 ms — audio clock ĐỨNG YÊN 61 ms wall), nên timeout nổ
  sớm ~100–140 ms (audio-time) trước khi đoạn kế bắt đầu → ngắt đoạn
  đang phát → im lặng tới khi đoạn kế tới giờ.
- **Chứng minh bằng số (2 chuỗi độc lập, khớp từng ms):**
  - Chuỗi 1 (pass a idx 2899–2903): đoạn kế lên lịch ở record idx 2871
    (wall t=74.363, ctxT=53,092); delayMs = (53,461−53,092+0,08)×1000+50
    = 499 ms → timeout nổ wall 74.862, đúng giữa record idx 2895
    (t=74.866, rms 0,3166, còn to) và idx 2896 (t=74.875, rms 0,2850,
    bắt đầu decay) — decay 0,3166→0,1925 rồi 0 là cửa sổ analyser 43 ms
    trượt qua điểm cắt cứng ở wall 74.862. Đoạn kế bắt đầu audio-time
    53,461 (adopt ở idx 2905) → lặng audio-time [~53,34, 53,461].
  - Chuỗi 2 (pass a idx 4758–4762): lên lịch ở idx 4729 (wall t=111.690,
    ctxT=81,781); delayMs = (82,18−81,781+0,08)×1000+50 = 529 ms →
    timeout nổ wall 112.219, đúng giữa record idx 4753 (t=112.195, rms
    0,3187) và idx 4755 (t=112.273, rms 0,1961 — cửa sổ analyser chứa
    14 ms to + 29 ms lặng → 0,3187×√(14/43) ≈ 0,18, khớp 0,1961); đoạn
    kế bắt đầu audio-time ~82,18 (adopt idx 4764) → lặng [82,042, 82,18].
  - Nội dung LOẠI TRỪ: ffmpeg volumedetect trên file gốc cho mean
    −9,9 dB / max −6,9 dB ở MỌI cửa sổ 0,1 s quanh 250,0–250,4 / 240 /
    230 / 220 / 210 / 200 — audio gốc to đều, không có khoảng lặng nào.
    So sánh cùng ph 250,5: pass a-253 rms 0,31–0,46 (to), pass a-254
    rms → 0 — cùng nội dung, khác gain → lỗi gain, không phải nội dung.
- **Fix đúng cho 255 (P3 đề xuất, parent quyết):** trong `playSegmentAt`
  (CẢ HAI nhánh fadeSec>0 và fadeSec=0) **bỏ `setTimeout` ngắt kết nối
  đoạn cũ** — đoạn cũ đã có `stop(whenSec+fadeSec)` trên đồng hồ audio
  (tự lặng đúng giờ); tham chiếu `prevSource` sẽ được ghi đè ở lần lên
  lịch/phát sau, GC thu hồi node đã dừng. Phương án chặt hơn (tùy chọn):
  ngắt kết nối trong `src.onended` (nổ trên timeline audio, không phụ
  thuộc wall clock). **Lưu ý:** mẫu `setTimeout` tương tự trong
  `playSegment` (tick restart) là LÀNH — đoạn mới bắt đầu NGAY ở cùng
  tick nên ngắt sớm đoạn cũ không nghe thấy (đó là lý do 253 chỉ có 2
  mẫu); chỉ `playSegmentAt` mới nguy hiểm vì đoạn kế bắt đầu MUỘN HƠN
  (tới 0,4 s sau). **Bài học đứng: KHÔNG BAO GIỜ trộn đồng hồ wall
  (`setTimeout`/`Date.now`) với thời lượng đồng hồ audio
  (`currentTime`/`whenSec`) — mọi timer dọn dẹp sau lịch audio phải nổ
  trên timeline audio (`onended`) hoặc không dùng timer.**
- **Enabler sâu hơn (ghi nhận cho T9/host):** đồng hồ AudioContext lag
  wall tới ~500 ms dưới tải trong VM này (audio thread bị đói — CPU
  1,5 core, headless Chromium + probe FFT mỗi record). Đây là tính chất
  môi trường, không phải lỗi code — nhưng mọi code dùng đồng hồ audio
  phải chịu được lag này (schedule-ahead tự nó chịu được; chỉ timer wall
  là vỡ).

### §13.2 Quét DECODE cửa S1/D1 254 (P3-254 làm, 00:53–00:55Z — mtime-scan
toàn hidden_files + repo-1, birth-scan bằng `stat -c %W` toàn bộ dir
round254-* (trừ p3) + repo-1 apps/web/dist)

- **S1 [23:58:01Z, 00:00:57Z]: 0 file** ngoài P3.
- **G1 [00:00:57Z, 00:02:13Z]: 1 file — T2
  `round254-t2/blind254-hidden_files.txt`** (birth 00:01:07Z, mtime
  00:32:29Z, 7.395.833 B — file listing toàn hidden_files; script listing
  chạy xuyên G1+D1: sinh trong G1, mtime cuối SAU khi D1 đóng). Marker
  DECODE-MEASURING TẮT trong G1 (smoke gỡ lúc 00:00:57Z, driver đặt lại
  lúc 00:02:13Z) nên file sinh ra khi marker tắt — nhưng script tiếp tục
  ghi xuyên D1 (marker BẬT). P3 chỉ ghi nhận sự kiện; **parent/T10 phán
  có tính vi phạm cửa DECODE / gán số F hay không** (tiền lệ: F-253-P2-1
  cho P2 append log trong S1).
- **D1 [00:02:13Z, 00:31:18Z]: 0 file** ngoài P3 (mtime-scan + birth-scan
  đều 0).
- **repo-1: 0 file đổi trong S1+D1** (mtime-scan toàn repo-1 trừ
  dist/node_modules: 0; dist/: 0 file đổi — bundle giữ nguyên D4T4KpUj).
- Ghi chú: các file kit của luồng khác sinh 23:42–23:57Z (TRƯỚC S1) không
  tính; file `blind254-b1.txt` của T2 mtime 00:39Z (SAU D1) không tính.
  P3-254 KHÔNG quét W1 (thuộc T4) — chỉ ghi nhận cửa DECODE của mình.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của chính
  mình trong `round254-p3/` (probe/driver — bản thân phép đo) + file /tmp;
  KHÔNG ghi gì vào repo-1 source hay dir của luồng khác. Build dist +
  suite + AB-NOFIX đều xong TRƯỚC S1 (23:57Z); phân tích 254 chạy SAU D1
  (00:38–00:42Z); LIMITS viết sau khi quét DECODE (00:53Z, gate CLEAR —
  W1 đã tắt 00:41:03Z).
- **P3 KHÔNG gán số F — parent/T10 phán** (tiền lệ các đợt trước).

## §14. Kit 254 + lỗi (đã sửa, kiểm trước khi chạy) + batch/stage

- Copy kit 253→254 bằng sed; 6 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check (xem §0). Poll interval probe: 254 ms (sed-drift
  theo số đợt; nhất quán nội bộ).
- **LỖI THỦ TỤC ĐÃ SỬA — BOOT_NUM:** đợt 254 chạy smoke + driver KÈM
  `BOOT_NUM=216`: **6/6 JSON có `boot.num = 216`** (bootId `0253524d-…`,
  btime 1796686484) — không lặp lại lỗi 252.
- **LỖI THỦ TỤC ĐÃ SỬA — clamp-scan:** đợt 254 đã đưa `clamp-scan254.py`
  vào `run-analysis254.sh` (chạy sau bước final) — nợ 253 đã trả; đã xác
  minh `clamp-scan254-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **SỰ CỐ ĐÃ GHI — driver lần 1 chết do teardown:** xem §0 (dùng `setsid`
  cho tiến trình dài từ đợt 255; không dùng `nohup ... &` trong exec
  session).
- **Nợ 255:** (1) cập nhật base N11b trong final255.py: comment "qua dot
  254" + thêm 2 điểm mới (b 2,430 / c 2,237) vào list (n=69 → kiểm median
  2,473 / mean 3,125 KHỚP §10.3-254 trước khi chạy); (2) **FIX (A) 255:
  bỏ `setTimeout` ngắt kết nối trong `playSegmentAt`** (xem §13.1) +
  đo lại (A) — KHÔNG tự sửa luật sampler (f)-221; (3) đối chiếu P4 17/17
  mục còn nợ từ §11 (P4-254 chưa nộp lúc P3 đóng) — T10/P4-255 làm.
- **Batch P3-254 (6 file dưới repo-1 — 4 mới + 2 sửa):**
  - `docs/PHASE9_ROUND254_P3_LIMITS.md` (LIMITS này) + `.done` (0 B)
  - `benchmarks/reverse254/audio-probe-254.mjs` (probe kit 254)
  - `apps/web/src/lib/reverseAudio254P3.test.ts` (suite test 254, 6/6 PASS)
  - `apps/web/src/lib/reverseAudio.ts` (SỬA — `playSegmentAt` +
    stale-prev silencing trong `playSegment`)
  - `apps/web/src/lib/reverseAudioWiring.ts` (SỬA — schedule-ahead +
    adopt + counters loopAheadScheduled/Adopted)
- **Stage:** paths NUL-delimited có trailing NUL tại
  `~/workspace/repo-1-push/paths-loop/phase9-round254-p3.txt` (6 entry
  text, dưới repo-1, không binary, không entry hidden_files, không đường
  dẫn tuyệt đối, tôn trọng 40 mục loại trừ đứng — kiểm theo mẫu
  phase9-round253-p3.txt).
- **Đợt 254 r254 (P3): P3 chỉ báo số của mình:** P3-254 đóng góp 6 file /
  6 entry / 6 đường dẫn (4 file mới + 2 file sửa). Số tổng đợt 254 do T10
  tổng hợp ở §14.2-254.
- **Chờ push (cộng dồn sau 253, parent-253): 204–253 = 622 batch / 2.862
  entry / 2.692 đường dẫn / 2.648 file mới** + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
  P3-254 thêm 6 file (4 mới + 2 sửa) vào hàng chờ (chưa tính vào tổng
  trên cho tới khi T10-254 cộng).
- **Boot #216 vẫn sống cuối đợt** (btime 1796686484, boot_id `0253524d-…`,
  kiểm 00:53Z) — không reboot trong đợt 254.
- **Nộp đủ 3 cờ trước hạn nộp sớm ~01:35:51Z:** LIMITS + `.done` + paths
  (xem báo cáo cuối cho parent).
