# PHASE9 ROUND 255 — P3 LIMITS

Đợt 255 = đợt thứ 63 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 02:35:51Z 08/12/2026 (09:35:51 +07 08/12). Hạn nộp sớm
~04:35:51Z, hạn cứng 05:35:51Z 08/12/2026 (12:35:51 +07 08/12). KHÔNG PUSH.

**Nhiệm vụ bàn giao (m)-254, parent quyết:** (1) Fix (A) — ƯU TIÊN SỐ 1:
bỏ `setTimeout` ngắt kết nối trong `playSegmentAt` (đồng hồ wall vs
audio) — đo lại RMS=0 (A) trên driver + smoke, mục tiêu về 0 mẫu như
trước hồi quy; chứng minh bằng số trước/sau; (2) drift S2 tiếp tục cải
thiện; (3) sampler v2 retry (254 KHÔNG CHẠY, early-rate 0/16 = 0,0%) —
chạy lại, báo early-rate thật; (4) clamp-scan (iii) trên #217;
(5) N11b; re-decode lũy kế; J15; PFR; suite — đo đầy đủ như mọi đợt;
(6) P3 là luồng DUY NHẤT được ghi trong cửa DECODE — kiểm marker trước
mọi lần ghi.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-254 (agg `docs/PHASE9_ROUND254_LIMITS.md` bản parent thật
  99.705 B / `f1b8a0d3`, ĐỢT SẠCH #35, (q) parent-254 = 43 — kiểm trực
  tiếp trên đĩa lúc mở đợt 02:38Z).** r254 = 13/40/40/34; 204–254 =
  635/2.902/2.726/2.682. Chờ push 204–254 = 635 batch / 2.902 entry /
  2.726 đường dẫn / 2.682 file mới (+ 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json`, số phận chưa quyết).
- **Boot lúc mở đợt: #217** (btime 1796694214 = 01:43:34Z 08/12, boot_id
  `379e674f-5ecc-4db4-8977-46935999bfcd` — kiểm trực tiếp /proc + boot_id
  + uptime lúc mở đợt 02:38Z, lúc bắt đầu smoke 02:47Z, lúc bắt đầu
  driver 02:50Z, lúc viết LIMITS 03:41Z: boot_id + `uptime -s` KHÔNG
  ĐỔI). **Không reboot trong đợt 255.** Reboot #36 (#216 → #217) xảy ra
  01:43:34Z, ~52 phút trước khi đợt mở.
- **FIX (A) — bỏ `setTimeout` ngắt kết nối trong `playSegmentAt` (mới
  đợt 255, theo đúng đề xuất §13.1-254):** bỏ CẢ HAI khối `setTimeout`
  disconnect trong `playSegmentAt` (`reverseAudio.ts` — nhánh fadeSec>0
  và nhánh fadeSec=0); đoạn cũ chỉ còn `stop(whenSec+fadeSec)` /
  `stop(whenSec+2×fade)` trên đồng hồ audio; tham chiếu `prevSource`
  giữ lại cho stop()/dispose() + ghi đè ở lần sau; GC thu hồi node đã
  dừng. `setTimeout` LÀNH trong `playSegment` (đoạn mới bắt đầu NGAY
  cùng tick) GIỮ NGUYÊN — có test I làm guard hồi quy. md5 sau sửa
  (kiểm 03:40Z): `reverseAudio.ts`
  `3130b485e875bfe2b644b21933a91657`,
  `reverseAudioWiring.ts` `af64718cf2e1b63fa6cc56ae701da7f0` (KHÔNG ĐỔI
  so với 254). Test mới `reverseAudio255P3.test.ts` (md5
  `ef5d514e2af71fe64e9881c19593fa67`) 9/9 PASS — gồm 3 test A/B/C giữ
  nguyên fix clamp 242/243 + 3 test D/E/F schedule-ahead + 3 test G/H/I
  mới cho fix 255; suite 148/148 PASS (xem §1).
- **Bundle: 1 bundle duy nhất trong cửa đo.** P3 build lần 1 duy nhất
  02:44:23Z (`npm run build`: tsc 0 lỗi + vite build ✓ 16,51 s) →
  `index-B9JKPcR3.js` (1.811.822 B, md5
  `7acc7817bfc896640c6240a82b584c52` — bundle MỚI, chứa fix bỏ
  `setTimeout`; khác bundle 254 `D4T4KpUj`). **Smoke + driver chạy trên
  bundle `B9JKPcR3`** (bundleBefore = bundleAfter = `B9JKPcR3` ở cả 6
  pass — kiểm từ JSON gốc). dist/ KHÔNG có file nào đổi trong S1+D1
  (quét §13). **Lưu ý:** dist được build lại 03:34:29Z (SAU khi D1
  đóng 03:29:39Z) thành bundle mới `index-DG2okmXj.js` (1.812.167 B,
  md5 `f29f2c8ab4e425a311490a9d9d0d1bfe`) — do luồng khác build, ngoài
  cửa đo của P3; số đo 255 gắn với `B9JKPcR3`, không bị ảnh hưởng.
- **Kit 254→255:** copy toàn bộ script 254 bằng sed 254→255 (chỉ script,
  không copy log/JSON/output cũ); đã sửa 7 bẫy sed + nhiệm vụ (xem §14):
  (1) `range(208, 255)` → `range(208, 256)` trong `drule255.py` và
  `final255.py`; (2) tuple flush-pool thiếu 254 → thêm lại 254;
  (3) glob r2p thiếu round254 → thêm lại dòng glob round254; (4) base
  N11b trong final255.py cập nhật n=67 → n=69 (THÊM 2 điểm mới của 254:
  b 2,430 / c 2,237 vào đúng vị trí sắp xếp — kiểm lại: median 2,473 /
  mean 3,125 / DAT 61/69 KHỚP §10.3-254 từng số); (5) band classifier
  clamp-scan (iii) [300,1,300,6] đã có sẵn; (6) **clamp-scan ĐÃ CÓ
  trong `run-analysis255.sh`** (kế thừa từ 254); (7) poll interval
  probe: 255 ms (sed-drift theo số đợt; analyze255.py + comment đều ghi
  255 ms, nhất quán nội bộ; `pollStepMs=255` trong JSON). **BẪY MỚI —
  concurrency255.py BỊ SÓT khi copy kit** (xem §10.4): script sampler
  v2 không được copy sang kit 255 nên sampler KHÔNG CHẠY THẬT dù
  early-rate 40,0% vượt ngưỡng — lỗi kit của P3-255, đã bổ sung sau
  (xem §14).
- **Sự cố Chromium (đã sửa, giữ log lỗi):** smoke lần 1 (02:47:02Z)
  chết ngay vì `spawn .../chromium-1255/chrome-linux64/chrome ENOENT`
  — bản 1255 KHÔNG CÒN trong `~/.cache/ms-playwright/` (chỉ còn
  1187/1248/1254; 1254 = Chrome for Testing 158.0.8127.18, kiểm
  `--version` OK). Probe 255 đã sửa đường dẫn sang chromium-1254
  (1 dòng trong `audio-probe-255.mjs`); smoke lần 2 (02:47:21Z) chạy
  thành công, exit=0. Log lần lỗi GIỮ NGUYÊN trong
  `probe-255-longA-normal-smoke.log` (dòng 1–31) — bài học 255 từ (n)-254
  đã làm theo (giữ lại output lần chạy lỗi trước khi retry). S1 đo thật
  là lần chạy lần 2 [02:47:21Z, 02:50:28Z].
- **Sự cố driver lần 1 (không lặp lại):** driver chạy bằng `setsid`
  ngay từ đầu (bài học 254) — không bị teardown giết; D1 đo thật là
  một lần chạy duy nhất [02:50:54Z, 03:29:39Z], 5/5 OK att1.
- **(A) cơ chế 255: marker S1 02:47:21Z = +11m30s sau mở đợt, SAU mốc 10
  phút (02:45:51Z) 1m30s — KHÔNG SỚM.** RMS=0 (A) = **0 mẫu ở cả 6
  pass** → (A) ĐẠT — xem §1, §10.7, §13.1. Đề xuất chuỗi (A) 0 → 1.
- **Tải máy đợt này RẤT NẶNG:** load1 lúc mở đợt ~1,65–2,31; T4 poll
  02:39–02:42Z ghi load1 4,57–6,07; loadPreClick mọi pass 1,91–4,99
  (254: 0,79–3,74); decode đầu 3,324–5,093 s (254: 1,788–2,618 s);
  flush ≥6 s ph1 20/43 (254: 0/34). Drift S2 TỆ HƠN NHIỀU (xem §10.9)
  — cùng một nguyên nhân: tải hệ thống, không phải lỗi guard (J live
  vẫn 0 trượt, (A) 0 mẫu).
- **Ghi nhận ngoài luồng:** thư mục
  `hidden_files/round255-parent-close/` tồn tại (tạo 02:44Z,
  `verify-notes.md` 2.755 B, mtime 03:35Z — ghi rõ "worker lượt cron
  09:35 +07 08/12; KHÔNG phải quyết §14.2", kiểm T1/T01/T5 trên đĩa).
  P3 chỉ ghi nhận sự tồn tại + nội dung đối chiếu được (DECODE thật
  S1/D1 KHỚP marker của P3 trong sai số poll; W1 0 cửa KHỚP); **P3
  KHÔNG coi bất kỳ khẳng định nào về "parent" trong file đó là thật**
  — chỉ tin §14.2-254 bản parent thật trên đĩa này (neo trên) và số đo
  P3 tự kiểm bằng dedup/script viết mới trong chính đợt này.

## §1. Verdict — ĐO MỚI 255 (parent quyết FINAL ở §14.2-255)

- **(A) ĐẠT — FIX CÓ TÁC DỤNG, CHỨNG MINH BẰNG SỐ TRƯỚC/SAU:**
  RMS=0 (A) **0 mẫu** (driver 0 + smoke 0), **0 chuỗi ≥3**, ở CẢ 6 pass
  (long 0, a 0, b 0, c 0, d 0, smoke 0) — so với 254: 141 mẫu, 24 chuỗi
  ≥3, cả 6 pass. **Trước/sau ở cấp unit (xem §13.1):** trên bản 254
  tái dựng (khôi phục đúng 2 khối `setTimeout` đã bỏ), test G/H FAIL —
  sau 800/750 ms wall, đoạn cũ disconnect = 1 (cả source lẫn gain, cả
  hai nhánh fade>0 và fade=0; stop trên đồng hồ audio vẫn đúng giờ
  5,48/5,42 — timer wall là thủ phạm duy nhất); trên bản 255, G/H PASS
  — disconnect = 0 sau cùng khoảng chờ. **Trước/sau ở cấp đo thật:**
  cùng nội dung, cùng probe, cùng tải nặng hơn 254 — 141 → 0 mẫu.
  Nội dung audio gốc LOẠI TRỪ từ 254 (ffmpeg: mean −9,9 dB mọi cửa sổ)
  vẫn đứng. Đề xuất chuỗi (A) 0 → 1 (KHỞI ĐỘNG LẠI).
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **1.822** /
  smoke 201; loopAheadAdopted driver **456** / smoke 50; holdLoopRestart
  driver **0** / smoke 0 (254: hlr 1/1 — tick restart gần như được thay
  hoàn toàn bằng adopt). playOk Δ toàn-pass driver **1.366** / smoke
  151 (thấp hơn 254: 1.544/175 — vì loop nay do adopt gánh nhiều hơn);
  pha-1-only driver **942** / smoke 72. playFalse 0 mọi pass/pha.
  Tổng "lần nối đoạn" = playOk + Adopted = 1.366 + 456 = 1.822
  (driver) — cùng bậc với 2.033 ở 254 (chênh do tải nặng làm tick thưa
  hơn, xem §11).
- **Decode/flush CHẬM LẠI DO TẢI:** decode đầu long 4,562 s (254:
  2,618 s); J live ph1 38/38, 0 trượt (254: 29/29); **flush ≥6 s ph1
  20/43, mọi pha 24/58** (254: 0/34, 0/49); early-rate long+a **8/20 =
  40,0%** → **sampler v2 ĐÁNG LẼ CHẠY** (luật (f)-221) nhưng **KHÔNG
  CHẠY THẬT do lỗi kit** (xem §10.4); drift S2 102/684/675 — TỆ HƠN
  (254: 39/236/235). Tải máy trong lúc driver chạy: load1 2,27 lúc mở
  driver → 1,96 lúc kết thúc (load5 3,07 → 2,85).
- **Smoke 255 (S1 [02:47:21Z, 02:50:28Z], exit=0):** records 2.935
  (ph1 1.269 + ph2 1.666 — ÍT hơn 254: 4.892 do tải nặng làm tick thưa);
  sounding 2.368, RMS 0,0842–0,4552; playFalse 0; playOk Δ toàn-pass
  151 / pha-1-only 72; playClamped 7; loopAheadScheduled 201 /
  Adopted 50 / hlr 0; bundle B9JKPcR3 cả hai đầu (KHÔNG đổi giữa chừng);
  loadPreClick 4,99; decode đầu 5.093 ms; rebuild ph1 n=2 max 10.727
  ms; demux max 870 ms; flush đầu 4.192 ms; THO FROZEN med 0,241 /
  p90 0,430 / max 0,559. G1 26 s (02:50:28–02:50:54Z).
- **Suite 255: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio255P3 9/9 PASS — gồm 3 test A/B/C giữ nguyên fix clamp
  242/243 + 3 test D/E/F schedule-ahead + 3 test G/H/I mới cho fix
  255; tsc 0 lỗi). **AB-NOFIX: PASS** (bản trước-fix tái hiện đúng
  chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1, pc+1, hlr+0; bản fix
  (A) đổi nó thành pc+1, hlr+1, pf 0).
- **Driver 255 (D1 [02:50:54Z, 03:29:39Z]): 5/5 OK att1** (long
  02:56:06, a 03:04:40, b 03:12:44, c 03:21:34, d 03:29:39; marker GO
  03:29:39Z).
- **Records tổng 255: 28.925** (driver 25.990 + smoke 2.935).
  **playFalse 0** mọi pass/pha. playOk Δ toàn-pass driver **1.366** /
  smoke **151**; pha-1-only driver **942** / smoke **72** (xem §11 về
  2 định nghĩa + loopAheadAdopted làm số loop mới).
- **J live ph1: 38/38, 0 trượt** (long 11, a/b/c 7, d 6) — xem §10.1.
- **J15: 0/1.331, biên 0,318 s KHÔNG ĐỔI (lần thứ 20)**; J15>15 s: 560
  (254: 530, +30); phân biệt thật 6 (GIỮ); J12>12 s: 692 (254: 658,
  +34); phân biệt thật 24 (GIỮ); vọt >2×: 86 cặp toàn pool, mới đợt
  255: 4. Drule: D12 trượt 3/1.331 (3 cũ); D15 trượt 2/1.331; D18/K5/
  K6/K7 0 trượt — xem §10.2.
- **N11b: +0 điểm mới** (mọi pass loadPreClick > 1,2 — tải nặng cả
  đợt); **n GIỮ 69; median 2,473 s; mean 3,125 s; ĐẠT 61/69** — xem
  §10.3.
- **Re-decode [270,300]: 3/5 nhanh hơn** (long −1.047; a −916; b +593
  ms CHẬM HƠN; c +297 ms CHẬM HƠN; d −921 ms); **lũy kế 138/180 →
  141/185**. b chậm hơn 2 đợt liền (254: nhanh hơn −308 ms — chuỗi
  nhanh của b đứt ở 255); c chậm hơn 2 đợt liền (254: −135 ms) — xem
  §10.8.
- **RMS=0 (A): 0 mẫu — SẠCH** (xem trên); PFR: **0/303** (lũy kế
  297 + 6).
- **Clamp: 29 bước driver, Δ34 — 29 (iii) + 0 KHAC + 0 (i)** (band
  [300,1,300,6] giữ từ 253); smoke 6 bước Δ7 (6 (iii) + 0 KHAC).
  replay ph≤270,6 (sự kiện clamp): driver 0, smoke 0 → 0.
  **Clamp (i) = 0 đợt thứ 5 liên tiếp** — xem §10.6.
- **Flush ≥6 s: ph1 20/43, mọi pha 24/58** — xem §10.5.
- **Demux >900 ms: 1 sự kiện mới** (long first 986 ms) → **pool
  65 → 66** — xem §10.8.
- **Sampler v2: ĐÁNG LẼ CHẠY NHƯNG KHÔNG CHẠY** (early-rate long+a
  8/20 = 40,0% > 15%; cờ `SAMPLER255-ON` ĐÃ tạo 03:04:42Z; số mẫu
  sampler n=0 mọi pass — lỗi kit: `concurrency255.py` thiếu sau
  sed-copy; xem §10.4). Chuỗi sampler BẬT 2 đợt (251, 252) vẫn ĐỨT —
  255 không tính là "bật" (không có mẫu nào).
- **Drift S2: 102 cụm / 684 thô / 675 lọc — TỆ HƠN NHIỀU** (254:
  39/236/235) — chuỗi cải thiện 3 đợt liền (252→253→254) ĐỨT ở 255;
  nguyên nhân: tải hệ thống (xem §10.9).
- **Quét DECODE cửa S1/D1 255: xem §13** — S1: P1 7 file + T8 1 file
  (ngoài P3); G1: 0 file ngoài P3; D1: T7 3 file (ngoài P3); repo-1 0;
  dist 0 đổi. P3 tự kiểm: 0 vi phạm; P3 KHÔNG gán số F.
- **BOOT_NUM=217 đã kèm — 6/6 JSON driver + smoke có `boot.num = 217`**
  (bootId `379e674f-…`, btime 1796694214).

## PHẦN A — ĐO MỚI 255 (phân tích 03:30–03:35Z, script kit 255 trên JSON gốc)

### §10.1 J live 255 — 38/38, 0 trượt

- long: ph1 rebuild n=11, 0 trượt, max 10.739 s, first 4.562 s.
- a: n=7, 0 trượt, max 8.714 s, first 4.021 s.
- b: n=7, 0 trượt, max 10.609 s, first 3.324 s.
- c: n=7, 0 trượt, max 7.341 s, first 3.480 s.
- d: n=6, 0 trượt, max 8.228 s, first 4.343 s.
- Smoke: ph1 n=2, max 10.727 s (không tính vào 38 driver).
- **TỔNG J live ph1 driver: 38 rebuild, 0 trượt.** Biên hẹp nhất ph1:
  long 6,197 s (rebuild #4 decode 10.739 s, preload 16,936 s); a
  7,605 s; b 7,292 s; c 8,609 s; d 7,496 s. Decode đầu chậm hơn 254
  gần gấp đôi ở mọi pass (tải nặng) nhưng vẫn 0 trượt — J live chịu
  được tải (preload 15–25 s vẫn đủ).

### §10.2 J15 / J12 255 — 0/1.331, biên 0,318 s KHÔNG ĐỔI (lần thứ 20)

- Pool: 220 file, 1.331 rebuild (+38 mới so với 1.293 đợt 254, 0 MISS
  mới — cả 38 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.331; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 20. J15>15 s: 560 (254: 530, +30); phân biệt thật
  6 (254: 6, GIỮ) — không có case mới nào.
- J12>12 s: 692 (254: 658, +34); phân biệt thật 24 (254: 24, GIỮ) —
  không có case mới nào.
- Vọt >2×: 86 cặp toàn pool; mới đợt 255: 4 cặp (a #5 2,47×
  2,995→7,395 s; b #1 2,32× 3,324→7,708 s; long #4 2,02×
  5,312→10,739 s; long #6 2,47× 3,031→7,475 s). Không có cặp nào >3×
  mới.
- Drule: D12 trượt 3/1.331 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.331; D18 trượt 0/1.331; K5/K6/K7
  trượt 0/1.331 (kích hoạt nhanh-3× K6 88,1% / K7 81,3%). K8 trượt
  11/1.331 — 1 mới: 255-b #1 (7,708 s); K8 là luật yếu hơn, chỉ ghi
  nhận, không đổi verdict.

### §10.3 N11b 255 — +0 điểm mới, n GIỮ 69

- a: decode-đầu 4.021 ms, loadPreClick 3,35 → KHÔNG tính.
- b: decode-đầu 3.324 ms, loadPreClick 2,22 → KHÔNG tính.
- c: decode-đầu 3.480 ms, loadPreClick 1,91 → KHÔNG tính.
- d: decode-đầu 4.343 ms, loadPreClick 2,67 → KHÔNG tính.
- long: decode-đầu 4.562 ms, loadPreClick 2,78 → KHÔNG eligible (tham
  chiếu; n=70 tham chiếu: median 2,473 s, mean 3,125 s — xem final255).
- **n GIỮ 69; median 2,473 s; mean 3,125 s; ĐẠT 61/69.** Base list
  trong final256.py GIỮ NGUYÊN (n=69 — kiểm median 2,473 / mean 3,125
  KHỚP §10.3-255 trước khi chạy). Lần đầu tiên kể từ khi N11b chạy mà
  cả 5 pass đều không eligible (tải nặng cả đợt — loadPreClick nhỏ nhất
  1,91 vẫn > 1,2).

### §10.4 Sampler v2 255 — ĐÁNG LẼ CHẠY NHƯNG KHÔNG CHẠY (lỗi kit P3-255)

- Early-rate long+a: long 4/12 + a 4/8 = **8/20 = 40,0% > 15% → QUYẾT
  CHẠY** sampler v2 cho b/c/d (luật (f)-221). Watcher tính đúng và quyết
  đúng 03:04:42Z; cờ `SAMPLER255-ON` ĐÃ được tạo 03:04:42Z (birth
  kiểm trực tiếp); 3 pass b/c/d đều ghi "sampler v2 BAT (co
  SAMPLER255-ON)" trong log.
- **NHƯNG sampler KHÔNG CHẠY THẬT: `concurrency255.py` KHÔNG TỒN TẠI
  trong kit 255** — P3-255 copy kit 254→255 bằng danh sách tay và SÓT
  file này (kiểm `comm` sau: đây là file duy nhất sót). Cả 3 lần chạy
  đều chết ngay: `python3: can't open file '.../concurrency255.py':
  [Errno 2] No such file or directory` — 3 dòng lỗi GIỮ NGUYÊN trong
  `driver-255-nohup.out` (không bị nuốt). Dòng log "da copy
  conc255-b/c/d.log" trong probe log là GÂY HIỂU LẦM: `cp` thất bại
  lặng (`2>/dev/null`) vì file nguồn `/tmp/conc255-*.log` không tồn
  tại, nhưng `say` vẫn ghi "da copy" vô điều kiện — bẫy log đã có từ
  các đợt trước, đợt này mới lộ vì file nguồn thiếu.
- Số mẫu sampler: long/a/b/c/d n=0. Decode 255 có sampler: n=58
  (không tính tương quan — mọi mẫu đều `?`). Pearson flush~steal/busy/
  D-state/disk-await/disk-util: n=0 (<3 — không tính). Chuỗi sampler
  BẬT 2 đợt (251, 252) vẫn ĐỨT — 255 không tính là "bật" (0 mẫu).
- **Đã sửa:** `concurrency255.py` đã copy từ 254 + sed (compile OK)
  ngay sau khi phát hiện (03:30Z), để kit 256 copy đủ. **Bài học đứng
  mới: copy kit bằng danh sách tay sẽ sót file — từ 256, kiểm kit bằng
  `comm` giữa danh sách file script 2 đợt trước khi chạy (P3-255 đã
  làm sau khi sự cố xảy ra; phải làm TRƯỚC khi chạy).** Không chạy lại
  pass b/c/d để lấy mẫu sampler: driver đã đóng (D1 là một cửa duy
  nhất); parent quyết có cần chạy bù hay không.

### §10.5 Flush 255 — CHẬM LẠI DO TẢI (20/43 ph1)

- Flush ≥6 s ph1: long 4/12, a 4/8, b 5/8, c 3/8, d 4/7 → **20/43**
  (mọi pha 24/58). Flush chậm nhất đợt: long rebuild #4 flush 10.062
  ms / decode 10.739 ms (ph1); b rebuild #5 flush 9.531 ms / decode
  10.609 ms (ph1).
- Pool flush (208–255): lần đầu (cold) n=197 med 2.428 s mean 3.142 s
  max 17.898 s; rebuild n=1.247 med 3.394 s mean 4.306 s; re-decode ph2
  n=192 med 2.018 s mean 2.541 s; tất cả ph1 n=1.444 med 3.159 s mean
  4.147 s. flush/tổng decode: med 0,85 mean 0,84 (n=2.094).
- Tương quan: flush~load1mean r=+0,191; flush~cpumean r=+0,380 (n=2.094)
  — tương tự 254; tải CPU vẫn giải thích một phần flush chậm trong pool.
  Theo load1: [0,1) med 2.392 s (n=337); [1,2) med 3.029 s (n=275);
  [2,5) med 2.714 s (n=901); [5,8) med 3.562 s (n=501); [8,100) med
  5.214 s (n=80).
- Lưu ý pool: flush-pool255.py đếm 215 file (254: 210 — +5 file JSON
  đợt 254 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235).

### §10.6 Clamp / playFalse 255 — 29 bước driver, 0 (i); 0 KHAC

- Theo pass (clamp-scan255, band (iii) [300,1,300,6] giữ từ 253): a 5
  bước (Δ7), b 7 bước (Δ8), c 7 bước (Δ9), d 5 bước (Δ5), long 5 bước
  (Δ5), smoke 6 bước (Δ7). **Tổng driver 29 bước, Δ34; tổng cả smoke
  35 bước, Δ41.** Probe KET LUAN Δs khớp clamp-scan Δs từng pass
  (playClamped: a 7 / b 8 / c 9 / d 5 / long 5 / smoke 7).
- Phân loại 29 sự kiện driver: **29 mép trên (iii) + 0 KHAC + 0 mép dưới
  (i)**. Smoke: 6 (iii) + 0 KHAC. playFalse 0 mọi pass/pha; replay
  ph≤270,6 (sự kiện clamp): **driver 0**, smoke 0 → **0**.
- **Clamp (i) = 0 đợt thứ 5 liên tiếp** (chuỗi 1 lần/đợt ở 248/249/250
  đã đứt ở 251 và KHÔNG nối lại).

### §10.7 RMS=0 (A) / PFR 255 — 0 mẫu, 0 chuỗi — SẠCH

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **0** mẫu, b **0**
  mẫu, c **0** mẫu, d **0** mẫu, smoke **0** mẫu; 0 chuỗi ≥3 ở mọi pass.
  Tiếng đầu: long idx 208, a idx 208, b idx 170, c idx 218, d idx 233,
  smoke idx 222 (mẫu RMS=0 TRƯỚC tiếng đầu — nội dung chưa phát, không
  tính theo lệ (A)).
- **SẠCH — đề xuất chuỗi (A) 0 → 1 (KHỞI ĐỘNG LẠI).** Parent quyết ở
  §14.2-255. Đây là lần đầu (A) về 0 mẫu kể từ hồi quy 254 (141 mẫu);
  chứng minh trước/sau ở §13.1 (unit G/H trên bản cũ/mới + đo thật
  141 → 0).
- PFR: 0 record pfr cả 6 pass → **0/303** (lũy kế 297 + 6). **Lệ PFR
  pha-1-only GIỮ.**

### §10.8 Re-decode / demux 255

- Re-decode [270,300]: long −1.047 ms; a −916 ms; b +593 ms CHẬM HƠN;
  c +297 ms CHẬM HƠN; d −921 ms; smoke −1.606 ms NHANH HƠN (không
  tính vào 5 pass chính — smoke đo 40 s). **3/5 nhanh hơn; lũy
  kế 138/180 → 141/185.** b nhanh hơn 254 (−308 ms) ĐỨT ở 255 (+593
  ms); c nhanh hơn 254 (−135 ms) ĐỨT ở 255 (+297 ms); a nhanh hơn lần
  thứ 2 liên tiếp.
- Demux >900 ms — 1 sự kiện mới trong JSON 255 (long first 986 ms;
  max driver 986 ms; max smoke 870 ms). **Pool demux>900 ms driver:
  65 → 66** (chỉ tính driver; smoke ngoài pool theo thiết kế từ đầu).

### §10.9 Drift S2 255 — TỆ HƠN NHIỀU (102 / 684 / 675), CHUỖI CẢI THIỆN ĐỨT

- Cụm: long 30, a 19, b 14, c 21, d 18 → **102** (254: 39, +63).
- Over-bar thô: long 231, a 114, b 94, c 128, d 117 → **684** (254:
  236, +448).
- Kept/lọc: long 227, a 114, b 93, c 126, d 115 → **675** (254: 235,
  +440; bộ lọc bỏ 9: b −1, c −2, d −2, long −4, a −0).
- THO med/p90/max (analyze): long FROZEN 0,189/0,452/0,726, MOVING
  0,070/0,156/0,574; a FROZEN 0,233/0,463/0,596, MOVING 0,081/0,159/
  0,830; b FROZEN 0,189/0,430/0,630, MOVING 0,085/0,163/0,663; c
  FROZEN 0,289/0,485/0,604, MOVING 0,081/0,163/0,556; d FROZEN
  0,256/0,493/0,585, MOVING 0,078/0,156/0,596; smoke FROZEN 0,241/
  0,430/0,559, MOVING 0,081/0,174/0,693.
- TICK DROUGHT: a n=747, b n=867, c n=946, d n=831, long n=1.451,
  smoke n=336; **drought ctxT ≥300 ms: 0 khoang mọi pass; ≥100 ms
  ctxT: 0** — schedule-ahead không bị drought đe dọa.
- Drift TỆ HƠN sau 3 đợt cải thiện liên tiếp (252: 111/633/624 → 253:
  68/436/431 → 254: 39/236/235 → 255: 102/684/675). **Nguyên nhân:
  tải hệ thống, không phải lỗi guard** — load1 trong lúc đo 2–5,5
  (254: ~1–2); decode chậm gấp đôi; FROZEN med tăng 0,13–0,16 → 0,19–
  0,29. Drift và (A) độc lập lần nữa: (A) về 0 trong khi drift tệ hơn
  (254 thì ngược lại: drift cải thiện trong khi (A) hồi quy). J live
  vẫn 0 trượt. Đề xuất: chuỗi cải thiện drift VỀ 0 (đứt ở 255).

## §11. Đối chiếu P3↔P4 đợt 255 — CHƯA LÀM (P4-255 chưa nộp lúc P3 đóng)

- **P4-255 CHƯA NỘP** `docs/PHASE9_ROUND255_P4_LIMITS.md` lúc P3 viết
  LIMITS này (03:41Z 08/12; T01/T1/T5 đã nộp, P4 chưa). Đối chiếu
  17/17 mục KHÔNG làm được trong đợt này — **ghi số P3 tại đây để T10
  (hoặc P4-256) đối chiếu sau, không phán thay.**
- **Số P3-255 để đối chiếu (đếm độc lập từ JSON gốc 255):**
  - Records driver (len(records)): a 4.598 / b 4.889 / c 4.927 / d 4.690 /
    long 6.886 → **driver 25.990**; smoke 2.935; tổng 28.925. (recCount
    trong JSON nhỏ hơn 1 mỗi pass: a 4.597 / b 4.888 / c 4.926 / d 4.690 /
    long 6.885 / smoke 2.934 — chênh 1 là quirk đếm của probe, đã có từ
    các đợt trước; riêng d recCount = len(records) = 4.690 đợt này;
    số headline dùng len(records) như 254.)
  - playOk Δ toàn-pass (countersEnd.playOk): driver **1.366** (a 247 /
    b 251 / c 259 / d 251 / long 358) / smoke **151** — định nghĩa
    headline theo quyết parent 253.
  - playOk Δ pha-1-only (Δ counters trên records ph1, theo pf255):
    driver **942** (a 164 / b 166 / c 171 / d 166 / long 275) / smoke
    **72** — số phụ theo quyết parent 253.
  - loopAhead (số mới từ 254): Scheduled driver 1.822 (a 333 / b 331 /
    c 337 / d 330 / long 491) / smoke 201; Adopted driver **456** (a 86 /
    b 80 / c 78 / d 79 / long 133) / smoke 50; holdLoopRestart driver 0
    / smoke 0.
  - Clamp (iii) [300,1,300,6]: driver 29 bước, Δ34 (a 5/Δ7, b 7/Δ8,
    c 7/Δ9, d 5/Δ5, long 5/Δ5); smoke 6 bước, Δ7; KHAC 0; (i) 0.
  - RMS=0 (A) pha 1: long 0, a 0, b 0, c 0, d 0, smoke 0 → **0**;
    playFalse 0 mọi pass/pha; PFR 0/303.
- **Lưu ý đối chiếu:** playOk toàn-pass 255 (1.366) THẤP HƠN 254
  (1.544) — KHÔNG phải lỗi đo: tải nặng làm tick thưa (records driver
  25.990 vs 39.087 ở 254) nên ít lần gọi playSegment bằng tick hơn;
  loop nay do loopAheadAdopted gánh (456 lần). Tổng "lần nối đoạn" =
  playOk + Adopted = 1.366 + 456 = 1.822 (driver) — so với 2.033 ở
  254. P4 khi đối chiếu cần cộng cả hai, không chỉ so playOk.

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 255: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 255: smoke 255 đo trên 1 bundle duy nhất (B9JKPcR3 cả hai
  đầu) nên KHÔNG gặp vấn đề này — các số smoke 255 đồng nhất nội bộ;
  smoke 255 vẫn ngoài pool driver theo thiết kế (như mọi đợt).

## §13. (A) 255 + cửa DECODE S1/D1 255 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 255 — marker KHÔNG SỚM, RMS=0 (A) 0 mẫu: fix bỏ setTimeout có tác dụng

- Marker DECODE đầu (smoke S1) 02:47:21Z = +11m30s sau mở đợt, SAU mốc
  10 phút (02:45:51Z) 1m30s — KHÔNG SỚM. Cửa 255: S1 [02:47:21Z,
  02:50:28Z] (smoke exit=0), G1 26 s [02:50:28Z, 02:50:54Z], D1
  [02:50:54Z, 03:29:39Z] (5/5 OK att1). Poller T4 quan sát độc lập:
  S1 02:47:29–02:50:32Z, D1 02:51:17–03:29:56Z (sai số poll 45 s —
  KHỚP marker thật trong sai số đó).
- RMS=0 (A) 0 mẫu, 0 chuỗi ≥3 (xem §10.7) → (A) ĐẠT; đề xuất chuỗi (A)
  0 → 1. Parent quyết ở §14.2-255.
- **Chứng minh trước/sau ở cấp unit (chạy thật, /tmp/gh255-oldcode):**
  - Bản 255 (fix): test G/H PASS — sau 800 ms (fade>0, delayMs cũ
    530 ms) / 750 ms (fade=0, delayMs cũ 470 ms) wall, đoạn cũ
    disconnect = 0 (cả source lẫn gain); stop trên đồng hồ audio đúng
    giờ (5,48 / 5,42).
  - Bản 254 tái dựng (khôi phục đúng 2 khối `setTimeout` đã bỏ, còn
    lại giống hệt bản 255): test G/H FAIL — sau cùng khoảng chờ, đoạn
    cũ disconnect = **1** (cả source lẫn gain, cả hai nhánh);
    stop trên đồng hồ audio vẫn đúng giờ (5,48 / 5,42) — timer wall
    là thủ phạm duy nhất. A/B/C/D/E/F/I đều PASS trên cả hai bản
    (fix không phá clamp, schedule-ahead, hay timer lành).
  - Lưu ý: file `reverseAudio.ts` trong kit 254 là bản CŨ HƠN (trước
    cả schedule-ahead — không có `playSegmentAt`) nên KHÔNG dùng được
    làm bản đối chứng; bản đối chứng 254 phải tái dựng từ bản 255 như
    trên (ghi rõ để 256 không dùng nhầm file kit cũ).
- **Chứng minh ở cấp đo thật:** cùng nội dung, cùng probe, tải nặng
  hơn 254 (loadPreClick cao hơn mọi pass) — RMS=0 (A) 141 → 0 mẫu;
  24 chuỗi ≥3 → 0. Nội dung audio gốc LOẠI TRỪ từ 254 vẫn đứng
  (ffmpeg mean −9,9 dB mọi cửa sổ quanh các điểm lặng cũ).
- **Fix 255 giữ lại:** đoạn cũ đã có `stop(whenSec+fadeSec)` trên đồng
  hồ audio (tự lặng đúng giờ); tham chiếu `prevSource` giữ lại để
  stop()/dispose() tắt nốt nếu gọi giữa chừng và sẽ được ghi đè ở lần
  lên lịch/phát sau; GC thu hồi node đã dừng. **Bài học đứng (từ 254,
  đã làm theo): KHÔNG BAO GIỜ trộn đồng hồ wall (`setTimeout`/
  `Date.now`) với thời lượng đồng hồ audio (`currentTime`/`whenSec`)
  — mọi timer dọn dẹp sau lịch audio phải nổ trên timeline audio
  (`onended`) hoặc không dùng timer.**

### §13.2 Quét DECODE cửa S1/D1 255 (P3-255 làm, 03:39–03:40Z — mtime-scan
toàn hidden_files + repo-1, birth-scan bằng `stat -c %W` toàn bộ dir
round255-* (1.191 file) + repo-1 apps/web/dist)

- **S1 [02:47:21Z, 02:50:28Z]: 8 file ngoài P3 — P1 7 file + T8 1 file.**
  P1: `stabilizePreview255P1.test.ts` (birth 02:47:48Z),
  `patch-lib-255.md` (birth 02:48:33Z), `patch-preview-255.md` (birth
  02:48:44Z), `LIMITS-255-DRAFT.md` (birth 02:49:28Z),
  `clicktest-enhance-preview255-pipe.mjs` (birth 02:50:06Z),
  `wait-gate255.sh` (birth 02:50:16Z), `run-tests255.sh` (mtime
  02:48:22Z — sinh TRƯỚC S1, sửa trong S1). T8:
  `run-webkit-255t8-5pha.sh` (birth 02:48:36Z). P3 (phép đo của chính
  mình): smoke JSON (birth 02:49:29Z).
- **G1 [02:50:28Z, 02:50:54Z]: 0 file** ngoài P3 (chỉ log smoke của P3
  ghi lúc marker gỡ).
- **D1 [02:50:54Z, 03:29:39Z]: 3 file ngoài P3 — T7 3 file**
  (`round255-t7/appendix255.py` mtime 03:21:29Z, `appendix255.txt`
  mtime 03:21:55Z, `LIMITS-draft.md` mtime 03:22:03Z — cả 3 sinh TRƯỚC
  D1, sửa trong D1). P3 (phép đo của chính mình): driver logs, 5 JSON
  driver, cờ SAMPLER255-ON.
- **repo-1: 0 file đổi trong S1/D1** (mtime-scan toàn repo-1 trừ
  dist/node_modules: 0; dist/: 0 file đổi — bundle giữ nguyên B9JKPcR3
  trong cả hai cửa).
- **W1: 0 cửa trong đợt 255 tính tới lúc P3 đóng** (T4 vẫn đang poll
  chờ gate0 lúc 03:36:49Z; T5-255 cũng ghi "W1: 0 cửa lúc nộp"; P3
  kiểm gate CLEAR trước mọi lần ghi repo-1/hidden_files trong đợt).
  Mọi lần ghi repo-1 của P3 (fix 02:39, probe/test 02:40–02:41, build
  02:42–02:44, suite 02:44–02:46) đều TRƯỚC S1 và TRƯỚC mọi cửa W1.
- Ghi chú: lần smoke 1 chết (02:47:02Z, marker đặt rồi gỡ trong cùng
  giây) không tạo cửa đo nào — không file nào sinh/sửa trong giây đó.
  P3-255 KHÔNG quét W1 (thuộc T4) — chỉ ghi nhận cửa DECODE của mình.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round255-p3/` (probe/driver — bản thân phép đo) +
  file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (02:44–02:46Z);
  phân tích 255 chạy SAU D1 (03:30–03:35Z); LIMITS viết sau khi quét
  DECODE (03:41Z, gate CLEAR — W1 chưa mở).
- **P3 KHÔNG gán số F — parent/T10 phán** (tiền lệ các đợt trước).

## §14. Kit 255 + lỗi (đã sửa, kiểm trước khi chạy) + batch/stage

- Copy kit 254→255 bằng sed; 7 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check (xem §0). Poll interval probe: 255 ms (sed-drift
  theo số đợt; nhất quán nội bộ).
- **LỖI KIT MỚI — concurrency255.py BỊ SÓT (xem §10.4):** sampler v2
  không chạy thật dù early-rate 40,0% vượt ngưỡng. Đã copy + sed từ 254
  sau khi phát hiện (compile OK); **từ 256, kiểm kit bằng `comm` giữa
  danh sách file script 2 đợt TRƯỚC khi chạy** (P3-255 đã kiểm sau sự
  cố: chỉ sót đúng 1 file này).
- **LỖI MÔI TRƯỜNG ĐÃ SỬA — chromium-1255 mất:** probe 255 sửa sang
  chromium-1254 (Chrome for Testing 158.0.8127.18). Kit 256 cần kiểm
  lại đường dẫn Chrome TRƯỚC khi chạy smoke (cache playwright có thể
  đổi sau reboot/dọn cache).
- **LỖI THỦ TỤC ĐÃ SỬA — BOOT_NUM:** đợt 255 chạy smoke + driver KÈM
  `BOOT_NUM=217`: **6/6 JSON có `boot.num = 217`** (bootId `379e674f-…`,
  btime 1796694214) — không lặp lại lỗi 252.
- **LỖI THỦ TỤC ĐÃ SỬA — clamp-scan:** `clamp-scan255.py` đã có trong
  `run-analysis255.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan255-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **Nợ 256:** (1) base N11b trong final256.py GIỮ NGUYÊN n=69 (0 điểm
  mới ở 255 — kiểm median 2,473 / mean 3,125 KHỚP §10.3-255 trước khi
  chạy); (2) kiểm kit bằng `comm` trước khi chạy (bài học §10.4);
  (3) kiểm đường dẫn Chrome trước smoke (bài học chromium-1255);
  (4) đối chiếu P4 17/17 mục còn nợ từ §11 (P4-255 chưa nộp lúc P3
  đóng) — T10/P4-256 làm; (5) parent quyết có chạy bù sampler cho
  b/c/d hay không (xem §10.4); (6) KHÔNG tự sửa luật sampler (f)-221.
- **Batch P3-255 (5 file dưới repo-1 — 4 mới + 1 sửa):**
  - `docs/PHASE9_ROUND255_P3_LIMITS.md` (LIMITS này — MỚI) + `.done`
    (0 B — MỚI)
  - `benchmarks/reverse255/audio-probe-255.mjs` (probe kit 255 — MỚI;
    đã sửa đường dẫn chromium-1254)
  - `apps/web/src/lib/reverseAudio255P3.test.ts` (suite test 255, 9/9
    PASS — MỚI)
  - `apps/web/src/lib/reverseAudio.ts` (SỬA — bỏ 2 `setTimeout`
    disconnect trong `playSegmentAt`)
  - KHÔNG đưa vào batch: `reverseAudioWiring.ts` (KHÔNG ĐỔI so với
    254 — md5 `af64718cf2e1b63fa6cc56ae701da7f0` giữ nguyên),
    `benchmarks/reverse254/audio-probe-254.mjs` (KHÔNG ĐỔI).
- **Stage:** paths NUL-delimited có trailing NUL tại
  `~/workspace/repo-1-push/paths-loop/phase9-round255-p3.txt` (5 entry
  text, dưới repo-1, không binary, không entry hidden_files, không
  đường dẫn tuyệt đối, tôn trọng 40 mục loại trừ đứng — kiểm theo mẫu
  phase9-round254-p3.txt).
- **Đợt 255 r255 (P3): P3 chỉ báo số của mình:** P3-255 đóng góp 5 file /
  5 entry / 5 đường dẫn (4 file mới + 1 file sửa). Số tổng đợt 255 do
  T10 tổng hợp ở §14.2-255.
- **Chờ push (cộng dồn sau 254, parent-254): 204–254 = 635 batch / 2.902
  entry / 2.726 đường dẫn / 2.682 file mới** + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
  P3-255 thêm 5 file (4 mới + 1 sửa) vào hàng chờ (chưa tính vào tổng
  trên cho tới khi T10-255 cộng).
- **Boot #217 vẫn sống cuối đợt** (btime 1796694214, boot_id `379e674f-…`,
  kiểm 03:41Z) — không reboot trong đợt 255.
- **Nộp đủ 3 cờ trước hạn nộp sớm ~04:35:51Z:** LIMITS + `.done` + paths
  (xem báo cáo cuối cho parent).
