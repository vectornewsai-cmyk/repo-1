# PHASE9 ROUND 259 — P3 LIMITS

Đợt 259 = đợt thứ 67 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 14:35:51Z 08/12/2026 (21:35:51 +07 08/12). Hạn nộp sớm
~16:35:51Z, hạn cứng 17:35:51Z 08/12/2026 (00:35:51 +07 09/12). KHÔNG PUSH.

**Nhiệm vụ bàn giao (q)-258, parent quyết:** (1) Base N11b trong final259.py
GIỮ NGUYÊN n=75 (3 điểm mới a 2,289 / b 2,230 / d 2,097 — kiểm median
2,380 / mean 3,048 KHỚP §10.3-258 TRƯỚC khi chạy). (2) Kiểm kit bằng `comm`
trước khi chạy; kiểm đường dẫn Chrome trước smoke (chromium-1255 đã mất —
bài học 257). (3) KHÔNG tự sửa luật sampler (f)-221. Khi đọc "drought 0
khoang", đối chiếu thêm sample-interval max + ctxT jump. Khi tính lại bộ
ba drift, dùng đúng luật dive (thô = over-bar trước lọc lag; kept =
`nOverBar` trong clusters JSON; KHÔNG dùng "S2 kept" của dive log).
(4) Chạy driver đo (A)/drift/J/N11b: ghi rõ bundle md5 từng verdict —
driver 258 đo hoàn toàn trên bundle time 6d3aec53; tiền lệ O8-257: verdict
đo trên bundle time có mang sang bundle cuối không — ghi caveat rõ ràng,
đừng khẳng định vượt thẩm quyền. (5) Yên #124 (258: #123 có 1 lượt hợp
lệ, P3' 76 → 77). Quét DECODE: ghi rõ mọi file trong cửa S1/G1/D1; lưu ý
bài học 258 — quét DECODE có thể bỏ sót write bị ghi đè trước khi quét
chạy; marker DECODE có thể xuất hiện giữa 2 lần gate-check liên tiếp →
gate-check sát lúc ghi. (6) Đính chính records: tổng records đúng đợt 258
là 39.352 (tổng 43.112); P3-258 ghi 39.852 là SAI +500 (P4 đã đính
chính) — đừng lặp lại.
**BỔ SUNG GIỮA ĐỢT — REBOOT #44:** boot #224 CHẾT ~14:27:44Z (SAU khi
parent đóng đợt 258 lúc ~14:06Z); boot mới #225, btime 1796740064,
boot_id `ba3acf6f-f3e2-4f26-bbb2-c992b06803ec` (brief + P3 kiểm trực tiếp
lúc mở đợt 14:39:05Z, KHỚP). KHÔNG có reboot trong đợt 259 (boot vẫn #225
lúc driver kết thúc 15:20:04Z và lúc quét DECODE 15:33:12Z).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-258 (agg `docs/PHASE9_ROUND258_LIMITS.md` 85.174 B /
  `3bc31f43`, ĐỢT SẠCH #39, (q) parent-258 = 51).** r258 = 14/31/31/30;
  204–258 = 692/3.044/2.859/2.815. Chờ push 204–258 = 692 batch /
  3.044 entry / 2.859 đường dẫn / 2.815 file mới (+ 1 file oversize
  6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`, số phận
  chưa quyết).
- **REBOOT #44 TRƯỚC ĐỢT (không tranh cãi — xảy ra sau khi parent đóng
  258):** đợt mở trên boot **#225** (btime 1796740064 = 14:27:44Z,
  boot_id `ba3acf6f-…` — kiểm lúc mở đợt 14:39:05Z, KHỚP brief).
  Boot #224 chết ~14:27:44Z (T10-258 kiểm 13:32:50Z còn #224;
  parent-258 (b) kiểm 13:42:54Z còn #224). KHÔNG có reboot #45 trong
  đợt 259 (boot vẫn #225 lúc 15:20:04Z và 15:33:12Z). **/tmp KHÔNG bị
  wipe lần này** (mọi file P3 tạo trước driver còn nguyên; phân tích
  vẫn ghi vào `hidden_files/round259-p3/` (đĩa bền), không để bản duy
  nhất trong /tmp).
- **Kit 259 — đã tạo và kiểm bằng `comm` TRƯỚC khi chạy:** kit round259-p3
  ban đầu KHÔNG tồn tại. P3 tự tạo bằng cách copy 27 file script từ
  round258-p3 + sed 258→259, theo đúng thủ tục P3-256/257/258. 27 file:
  ab-nofix259.ts, analyze259.py, check-gate259.sh, clamp-scan259.py,
  concurrency259.py, decode-scan259.py, drule259.py, early-rate-watcher259.sh,
  early-rate259.py, extract259.py, final259.py, flush-pool259.py,
  jlive259.py, longA259-dive-259.mjs, mp4AudioDemux.ts, pf259.py,
  r2p259.py, reverseAudio.ts, reverseAudioPartial.ts,
  reverseAudioWiring-259-NOFIX.ts, run-all259.sh, run-analysis259.sh,
  run-normal-long259.sh, run-normal-once259-w1safe.sh,
  run-smoke259.sh, run-suite259.sh, write-limits259.sh.
  Bẫy sed đã sửa (tương tự 258): (1) `range(208,259)` →
  `range(208,260)` trong drule259.py + final259.py (blanket sed không
  chạm vì chuỗi đã là 259); (2) tuple flush-pool thêm 258 lại →
  (…, 256, 257, 258, 259) (blanket sed đã biến 258 thành 259, mất 258);
  (3) r2p259.py thêm lại dòng glob round258 (sau dòng round257 —
  blanket sed đã biến dòng round258 thành round259) + glob round259;
  (4) base N11b trong final259.py: thay list n=72 bằng sorted list n=75
  lấy từ final258-out.txt — đã kiểm độc lập bằng python TRƯỚC khi chạy:
  n=75, median=2,380, mean=3,048, DAT=67/75, KHỚP §10.3-258; comment
  base cập nhật "qua dot 258 … GIỮ NGUYÊN — 3 điểm mới a 2,289 / b
  2,230 / d 2,097"; (5) band clamp-scan (iii) [300,1,300,6] đã có;
  (6) clamp-scan có trong run-analysis259.sh; (7) poll interval 259 ms
  → 259 ms (probe `pollStepMs: 259`, `Math.min(259, …)`, comments).
  `concurrency259.py` dùng sed targeted riêng (chỉ các ref vòng:
  P3-258, flush-pool258, conc258, round258-p3, concurrency258);
  `mn=255` trong probe là byte init (Uint8 min) — PHẢI giữ, không
  sed (đã kiểm: probe 259 còn đúng `mn=255` ×2). Compile check:
  py_compile tất cả .py, bash -n tất cả .sh, node --check .mjs —
  đều OK.
  **`comm` kiểm kit: 27/27 KHỚP HOÀN TOÀN** — kiểm lần 1 trước khi
  chạy (14:39Z): 26 file blanket-sed byte-identical với `sed
  's/258/259/g'` từ kit 258 (diff rỗng), `concurrency259.py`
  byte-identical với targeted sed; 4 bẫy trên đã sửa sau đó và kiểm
  lại từng bẫy bằng grep + python (range 208,260 ×2; tuple có 258;
  glob round258 có mặt; base n=75 median 2,380 / mean 3,048 KHỚP).
  KHÔNG có reboot trong đợt nên không cần kiểm lại sau reboot.
  `reverseAudio.ts` trong kit md5
  `3130b485e875bfe2b644b21933a91657` = đúng md5 post-fix 255;
  `reverseAudioWiring.ts` trong kit md5
  `af64718cf2e1b63fa6cc56ae701da7f0` (không đổi từ 254).
  **Lưu ý:** decode-scan259.py chứa WINDOWS dạng epoch (không chứa
  chuỗi "258") nên blanket sed KHÔNG cập nhật — P3 đã sửa tay trước
  khi quét: S1 (1796741145, 1796741347), G1 (1796741347, 1796741351),
  D1 (1796741351, 1796743204). Nợ 260: đưa WINDOWS vào danh sách bẫy
  kiểm sau sed.
- **Chromium:** 1255 vẫn vắng (lần 3); probe dùng chromium-1254 (Chrome for
  Testing 158.0.8127.18, kiểm `--version` OK — kiểm đường dẫn Chrome
  TRƯỚC smoke theo nợ 258; đường dẫn `chrome-linux64/chrome`). Video
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` còn
  (60.176.543 B).
- **File repo-1 đã tạo (trước S1, gate CLEAR):**
  `benchmarks/reverse259/audio-probe-259.mjs` (mới, 14:40Z — copy từ
  reverse258 + blanket sed; `node --check` OK; chỉ còn `mn=255` ×2
  (byte init, đúng); chromium-1254; pollStepMs 259; KHÔNG còn chuỗi
  "258" nào; 52 chuỗi "259");
  `apps/web/src/lib/reverseAudio259P3.test.ts` (mới, 14:40Z — copy từ
  test 258 + sed, 0 chuỗi "257"/"258").
  **`reverseAudio.ts` trong repo KHÔNG ĐỔI so với 258: md5
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255);
  `reverseAudioWiring.ts` md5 `af64718cf2e1b63fa6cc56ae701da7f0`
  (không đổi từ 254). Không có fix code mới ở 259 — fix (A) của 255
  vẫn đứng.**
- **Build 14:42:19Z: `npm run build` exit=0, tsc 0 lỗi, vite built
  19,62 s. Bundle duy nhất `index-CRvYlVlt.js` (md5
  `5f134995b367bd5c2fdd30239df4fc2e`) — byte-identical với build
  256/257/258** (nguồn không đổi sau fix 255). **VÀ bundle này LÀ
  bundle được đo:** smoke + driver đo HOÀN TOÀN trên CRvYlVlt
  (bundleBefore = bundleAfter ở cả 6 JSON — xem §13.3). KHÔNG có
  bundle flip trong đợt (khác 258). **NHƯNG P1 rebuild dist lúc
  15:28:13Z, SAU D1** (xem §13.3) → bundle cuối hiện tại là
  `index-DJQzwyP8.js` (md5 `2fbf1676…`); T8 kiểm lại bundle trước
  O8-259.
- **Suite 14:42–14:45Z: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio259P3 9/9). **AB-NOFIX 14:45:34Z: PASS** — bản trước-fix
  tái hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1, pc+1,
  hlr+0; lần lặp 2 pc+0, hlr+1, pf+0; segOffset=30040, outsideBy=67.
- **Cửa DECODE thật 259:** S1 **[14:45:45Z, 14:49:07Z]** (smoke att1
  exit=0 — KHÔNG có cửa ABORTED ở 259, smoke lần đầu đã qua);
  G1 **[14:49:07Z, 14:49:11Z]** 4 s (ngắn hơn 258: 15 s — driver
  khởi động ngay sau smoke, không chờ 15 s); D1 **[14:49:11Z,
  15:20:04Z]** (30m53s). Driver **5/5 OK att1** (long 14:54:18Z, a
  15:04:41Z, b 15:09:34Z, c 15:15:11Z, d 15:20:04Z; marker GO
  15:20:04Z). Không retry, không abortedW1. Marker S1 = +9m54s sau
  mở đợt, TRƯỚC mốc 10 phút 14:45:51Z (6 s) — SỚM 6 s so với mốc
  10 phút (xem §13.1: smoke khởi động 14:45:45Z, ngay sau AB-NOFIX
  xong 14:45:34Z; tiền lệ 258: S1 +10m39s, SAU mốc 39 s).
- **(A) cơ chế 259: 0 MẪU Ở MỌI PASS — (A) ĐẠT** — xem §1, §10.7,
  §13.1. Lần đầu tiên (A) về 0 kể từ 255 (256/257/258 đều 2 mẫu ở
  cùng ph 290,533). Đề xuất chuỗi (A) 0 → 1 (khởi động lại, không
  nối chuỗi cũ — theo ghi chú §14-258 (5)). Parent quyết FINAL ở
  §14.2-259.
- **Tải máy đợt này:** loadPreClick smoke 8,46 (258: 7,85); load
  cuối pass long 6,14; load1 trong D1 dao động 0,39–6,14. Decode đầu
  long 3.899 ms (258: 2.020 ms — máy bận hơn); decode đầu smoke
  11.186 ms (flush 9.790 ms — chậm nhất kể từ khi đo smoke). Dù máy
  bận, (A) về 0 và drift CẢI THIỆN — tải hệ thống KHÔNG phải yếu tố
  quyết định (A) (nhất quán với kết luận 258).
- **Gate kiểm trước mọi lần ghi:** 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round259-t4/W1-ACTIVE,
  hidden_files/DECODE-MEASURING, round259-t4/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — đều absent lúc kiểm (gate CLEAR lúc
  14:39Z trước khi ghi repo, 14:42Z trước build, 14:43Z trước suite,
  15:24Z trước phân tích, 15:32Z trước quét DECODE, 15:37Z trước
  khi ghi LIMITS).

## §1. Verdict — ĐO MỚI 259 (parent quyết FINAL ở §14.2-259)

- **(A) ĐẠT — 0 MẪU RMS=0 Ở MỌI PASS, 0 CHUỖI ≥3, CHUỖI 0 → 1 (ĐỀ
  XUẤT):** RMS=0 (A) sau tiếng đầu (pha 1): long **0**, a **0**, b **0**,
  c **0**, d **0**, smoke **0**; 0 chuỗi ≥3 ở mọi pass. Lần đầu tiên
  (A) về 0 kể từ 255 (256: 2 mẫu; 257: 2 mẫu; 258: 2 mẫu — cả 3 đợt
  đều ở cùng ph 290,533, pass c+d). Khoang đói lớn nhất driver chỉ
  788,7 ms (long; a–d 379,7–470,1 ms — 258: 1.033,8 ms); ctxT jump
  lớn nhất ph1 0,470 s (long; a–d 0,282–0,412 s — 258: +0,879/+0,848 s
  tại sự kiện). Không có khoang đói nào + playhead đóng băng ở vùng
  hold ph 290,533 (xem §13.1). Đề xuất chuỗi (A) **0 → 1** (khởi động
  lại từ 0, không nối chuỗi cũ — chuỗi (A) đã GIỮ 0 suốt 256–258).
  **Parent quyết ở §14.2-259.** Chi tiết đầy đủ ở §10.7 + §13.1.
- **Sampler v2 KHÔNG CHẠY:** early-rate long+a **0/15 = 0,0% ≤ 15%**
  (long 0/9 + a 0/6 flush ≥6 s) → QUYẾT KHÔNG CHẠY (watcher tính
  bù sau driver 15:30Z — xem caveat dưới); KHÔNG có cờ
  `SAMPLER259-ON` (kiểm trực tiếp trên đĩa — file không tồn tại);
  KHÔNG có file conc259-*.log nào (sampler không khởi động — n=0);
  decode 259 có 49 sự kiện decode (ph1 33 + ph2 16), tất cả KHÔNG
  có số liệu sampler ("?"). Đề xuất chuỗi sampler BẬT GIỮ 0 (đã 0
  sau 257 — đứt ở 257, 258 vẫn đứt, 259 vẫn đứt).
  **CAVEAT — LỖI QUY TRÌNH CỦA P3-259:** `early-rate-watcher259.sh`
  KHÔNG được khởi động trong đợt (không có lệnh gọi watcher trong
  run-all259.sh / run-normal-*.sh — giống 258, P3-258 đã khởi động
  tay; P3-259 bỏ sót bước này). `early-rate259.py` được chạy BÙ sau
  khi driver kết thúc (15:30Z) trên CÙNG JSON long+a, CÙNG phép tính
  mà watcher sẽ chạy — kết quả 0/15 là xác định từ dữ liệu gốc,
  không phụ thuộc thời điểm tính (watcher chỉ quyết THỜI ĐIỂM, không
  đổi số liệu). Quyết KHÔNG CHẠY vẫn đứng; lỗi chỉ là watcher không
  chạy đúng lúc (không ảnh hưởng verdict vì early-rate 0% — nếu
  early-rate > 15% thì việc chạy bù đã là quá muộn cho b/c/d).
  Nợ 260: khởi động watcher TRƯỚC khi chạy driver (ghi vào checklist
  mở đợt). Xem §10.4.
- **BUNDLE — KHÔNG CÒN CAVEAT NHƯ 258:** driver 259 đo HOÀN TOÀN trên
  bundle **frame-2 `index-CRvYlVlt.js` (md5 `5f134995`)** — bundle
  cuối mà parent đã quyết GIỮ (REVERT frame-2, quyết (j)-256/(a)-257).
  Cả 6 JSON bundleBefore = bundleAfter = `["index-CRvYlVlt.js"]`;
  smoke cũng đo trên 1 bundle duy nhất (before = after = CRvYlVlt).
  Các verdict (A)/drift/J/N11b đợt này đo TRÊN bundle giao — không
  cần parent quyết mang sang như 258 (tiền lệ O8-257 không áp dụng
  ở đây vì bundle đo ĐÃ LÀ bundle cuối). **NHƯNG:** P1 rebuild dist
  lúc 15:28:13Z (SAU D1) → dist hiện tại là `index-DJQzwyP8.js`
  (md5 `2fbf1676…`); CRvYlVlt đã biến mất khỏi dist (xem §13.3).
  T8/O8-259 phải kiểm lại bundle trước khi chạy.
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **1.996** /
  smoke 215; loopAheadAdopted driver **468** / smoke 35;
  holdLoopRestart driver **1** (pass a — sự kiện clamp (i) ph2 idx
  7065, dhlr=+1) / smoke 0. playOk Δ toàn-pass driver **1.530** /
  smoke 180; pha-1-only driver **1.061** / smoke 82. playFalse 0 mọi
  pass/pha. Tổng "lần nối đoạn" = playOk + Adopted = 1.530 + 468 =
  1.998 (driver) — cùng bậc với 2.055 ở 258.
- **Decode/flush:** decode đầu long 3.899 ms, a 1.793 ms, b 1.977 ms,
  c 1.952 ms, d 2.390 ms, smoke 11.186 ms (flush 9.790 ms); J live
  ph1 28/28, 0 trượt; **flush ≥6 s ph1 0/33, mọi pha 0/49** (258:
  0/33, 0/48); drift S2 CẢI THIỆN (xem §10.9).
- **Smoke 259 (S1 thật [14:45:45Z, 14:49:07Z], exit=0 — đo trên 1
  bundle duy nhất CRvYlVlt):** records 2.704 (ph1 1.199 + ph2 1.505);
  sounding 940, RMS 0,1824–0,4052 (median sounding 0,3163); playOk
  Δ toàn-pass 180 / pha-1-only 82; playClamped 4 (Δ4); playFalse 0;
  pfr 0; decode đầu 11.186 ms (flush 9.790 ms — chậm nhất kể từ khi
  đo smoke, do loadPreClick 8,46); LOADTRACE n=330 (259 ms/mẫu),
  cpuBusy% mean 48,7; loadPreClick 8,46; rebuild ph1 n=2 max 8.287 ms; demux max ph1 1.078 ms
  (decode đầu; smoke ngoài pool); THO FROZEN med 0,226.
  G1 4 s (14:49:07–14:49:11Z).
- **Suite 259: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio259P3 9/9 PASS; tsc 0 lỗi). **AB-NOFIX: PASS** (xem §0).
- **Driver 259 (D1 [14:49:11Z, 15:20:04Z], 30m53s — dài hơn 258 do
  máy bận, chờ load rảnh giữa các pass): 5/5 OK att1** (long 14:54:18,
  a 15:04:41, b 15:09:34, c 15:15:11, d 15:20:04; marker GO 15:20:04Z).
  Không retry, không abortedW1. BOOT_NUM=225; 6/6 JSON driver + smoke
  có `boot.num = 225` (bootId `ba3acf6f-…`, btime 1796740064).
- **Records tổng 259: 39.324** (driver 36.620 + smoke 2.704) — đếm
  `len(records)` TRỰC TIẾP từ JSON gốc (long 7.869 / a 7.658 / b 7.260 /
  c 6.708 / d 7.125 = 36.620; smoke 2.704). **playFalse 0** mọi
  pass/pha. playOk Δ toàn-pass driver **1.530** / smoke **180**;
  pha-1-only driver **1.061** / smoke **82** (xem §11 về 2 định nghĩa
  + loopAheadAdopted làm số loop mới).
- **J live ph1: 28/28, 0 trượt** (long 8, a 5, b 5, c 5, d 5) — xem
  §10.1.
- **J15: 0/1.454, biên 0,318 s KHÔNG ĐỔI (lần thứ 24)**; J15>15 s: 593
  (258: 591, +2); phân biệt thật 6 (GIỮ); J12>12 s: 734 (258: 729,
  +5); phân biệt thật **25 (GIỮ)** — xem §10.2.
- **N11b: +0 điểm mới** (cả 4 pass loadPreClick > 1,2); **n GIỮ 75;
  median 2,380 s; mean 3,048 s; ĐẠT 67/75 — KHÔNG ĐỔI** — xem §10.3.
- **Re-decode [270,300]: 4/5 nhanh hơn** (long −1.498; b −165; c −69;
  d −313 ms; **a +218 ms CHẬM HƠN** — lần đầu a chậm hơn sau 5 lần
  nhanh liên tiếp); **lũy kế 154/200 → 158/205** — xem §10.8.
- **RMS=0 (A): 0 mẫu — ĐẠT** (xem trên); PFR: **0/327** (lũy kế 321 + 6).
- **Clamp: 54 bước driver, Δ60 — 53 (iii) + 1 (i) + 0 KHAC** (band
  [300,1,300,6] giữ từ 253; quy ước toàn-pass như 258); smoke 4 bước
  Δ4 (4 (iii) + 0 KHAC). Ph1-only: driver 28 bước, Δ32; smoke 1
  bước, Δ1. replay ph≤270,6 (sự kiện clamp): driver 1, smoke 0 → 1.
  **Clamp (i) = 1 — lần đầu sau 8 đợt = 0 (251–258)** — xem §10.6.
- **Flush ≥6 s: ph1 0/33, mọi pha 0/49** — xem §10.5.
- **Demux >900 ms: 0 sự kiện mới** (max driver 704 ms, long rebuild
  ph1) → **pool GIỮ 70** — xem §10.8.
- **Sampler v2: KHÔNG CHẠY** (early-rate 0/15 = 0,0% ≤ 15%; xem
  §10.4 — caveat watcher chạy bù). Chuỗi sampler BẬT đề xuất GIỮ 0
  (đã đứt ở 257).
- **Drift S2: 64 cụm / 488 thô / 486 lọc — CẢI THIỆN** (258:
  74/676/676) — đề xuất chuỗi cải thiện **0 → 1** (258 đứt về 0,
  nay nối lại); lag filter bỏ 2 mẫu over-bar (long 199 → 197) (xem
  §10.9).
- **Quét DECODE cửa S1/G1/D1 259: xem §13** — S1: 73 file ngoài P3
  (P2 57 + T9 8 + T7 4 + P1 2 + T5 2); G1: 0 file ngoài P3 (P3 4,
  0 F); D1: 8 file ngoài P3 (T5 5 + P1 3).
  Đề xuất DECODE 259 (parent phán): **107 → 112 (5 F — 1 F mỗi nhóm
  có file trong S1: P1, P2, T5, T7, T9; D1 không thêm nhóm mới)**.
  Lưu ý: P1 rebuild dist 15:28:13Z SAU D1 (ngoài mọi cửa) nên
  không ảnh hưởng quét; JSON bundleBefore/After chứng minh KHÔNG
  có flip bundle trong S1/D1 (xem §13.3). **repo-1: 0 file đổi trong
  S1/D1 theo quét** (dist rebuild sau D1 không nằm trong cửa).
- **BOOT_NUM=225 đã kèm — 6/6 JSON driver + smoke có `boot.num = 225`**
  (bootId `ba3acf6f-…`, btime 1796740064).

## PHẦN A — ĐO MỚI 259 (phân tích 15:24:13Z, script kit 259 trên JSON gốc)

### §10.1 J live 259 — 28/28, 0 trượt

- long: ph1 rebuild n=8, 0 trượt, max 6.020 s, first 3.899 s.
- a: n=5, 0 trượt, max 2.489 s, first 1.793 s.
- b: n=5, 0 trượt, max 2.139 s, first 1.977 s.
- c: n=5, 0 trượt, max 2.580 s, first 1.952 s.
- d: n=5, 0 trượt, max 3.399 s, first 2.390 s.
- Smoke: ph1 n=2, max 8.287 s (không tính vào 28 driver).
- **TỔNG J live ph1 driver: 28 rebuild, 0 trượt.** Biên hẹp nhất ph1:
  long 8,980 s (rebuild #2 decode 6.020 s, preload 15 s — HẸP NHẤT
  kể từ khi đo J live; 258: hẹp nhất 11,818 s); a 12,511 s (rebuild
  #4 decode 2.489 s, preload 15 s); b 12,861 s (rebuild #3 decode
  2.139 s, preload 15 s); c 12,420 s (rebuild #3 decode 2.580 s,
  preload 15 s); d 11,601 s (rebuild #4 decode 3.399 s, preload 15 s).
  Decode đầu chậm hơn 258 ở mọi pass (long 3.899 vs 2.020 ms; a 1.793
  vs 2.289 ms — a NHANH hơn 258; b 1.977 vs 2.230 ms — nhanh hơn; c
  1.952 vs 2.019 ms — nhanh hơn; d 2.390 vs 2.097 ms — chậm hơn) và
  vẫn 0 trượt — J live chịu được cả tải nặng lẫn máy yên; biên hẹp
  nhất 8,98 s trở lên ở mọi pass (preload 15 s vẫn đủ rộng, nhưng
  long chỉ còn 8,98 s — theo dõi ở 260).

### §10.2 J15 / J12 259 — 0/1.454, biên 0,318 s KHÔNG ĐỔI (lần thứ 24)

- Pool: 240 file, 1.454 rebuild (+28 mới so với 1.426 đợt 258, 0 MISS
  mới — cả 28 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.454; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 24. J15>15 s: 593 (258: 591, +2); phân biệt thật
  6 (258: 6, GIỮ) — không có case mới nào.
- J12>12 s: 734 (258: 729, +5); phân biệt thật **25 (258: 25, GIỮ)** —
  không có case mới nào (case mới nhất vẫn 256-long #9→#10).
- Vọt >2×: 87 cặp toàn pool; mới đợt 259: 0 cặp. Không có cặp nào >3×
  mới (>3× toàn pool: 7 cặp).
- Drule: D12 trượt 3/1.454 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.454; D18 trượt 0/1.454; K5/K6/K7
  trượt 0/1.454 (kích hoạt nhanh-3× K6 88,0% / K7 81,3%). K8 trượt
  11/1.454 — 0 mới (mới nhất vẫn 255-b #1); K8 là luật yếu hơn, chỉ
  ghi nhận, không đổi verdict.

### §10.3 N11b 259 — +0 điểm mới, n GIỮ 75

- long: decode-đầu 3.899 ms, loadPreClick 1,92 → KHÔNG eligible (tham
  chiếu).
- a: decode-đầu 1.793 ms, loadPreClick 2,58 → KHÔNG tính (> 1,2).
- b: decode-đầu 1.977 ms, loadPreClick 1,53 → KHÔNG tính (> 1,2).
- c: decode-đầu 1.952 ms, loadPreClick 1,34 → KHÔNG tính (> 1,2).
- d: decode-đầu 2.390 ms, loadPreClick 2,25 → KHÔNG tính (> 1,2).
- **n GIỮ 75; median 2,380 s; mean 3,048 s; ĐẠT 67/75 — KHÔNG ĐỔI.**
  Base list trong final260.py GIỮ NGUYÊN (n=75 — kiểm median 2,380 /
  mean 3,048 KHỚP §10.3-259 trước khi chạy; 0 điểm mới đợt 259). Đợt
  thứ hai có 0 điểm mới kể từ 256 (256: +0; 257: +3; 258: +3; 259: +0)
  — loadPreClick vượt ngưỡng 1,2 ở cả 4 pass a/b/c/d dù các pass đều
  chờ load rảnh trước khi launch (phương pháp chờ trip không đủ khi
  máy bận kéo dài cả đợt: load cuối pass long 6,14).

### §10.4 Sampler v2 259 — KHÔNG CHẠY (early-rate 0/15 = 0,0% ≤ 15%)

- Early-rate long+a: long 0/9 + a 0/6 = **0/15 = 0,0% ≤ 15% → QUYẾT
  KHÔNG CHẠY** sampler v2 cho b/c/d (luật (f)-221). `early-rate259.py`
  chạy BÙ sau driver (15:30Z) trên cùng JSON long+a (xem caveat §1);
  KHÔNG có cờ `SAMPLER259-ON` (kiểm trực tiếp trên đĩa — file không
  tồn tại); 5 pass đều không ghi "sampler v2 BAT" trong log.
- **`concurrency259.py` CÓ trong kit 259** (compile OK, đã kiểm bằng
  `comm` 27/27 trước khi chạy — xem §0) — lỗi 255 không tái diễn;
  chỉ là early-rate không đủ ngưỡng nên sampler không được khởi động.
  **KHÔNG tự sửa luật sampler (f)-221.** Cả 5 pass đều không có file
  conc259-*.log nào (sampler không khởi động — n=0 mẫu).
- Decode 259 có **49 sự kiện decode** (ph1 33 + ph2 16), tất cả KHÔNG
  có số liệu sampler ("?" — sampler không chạy). Không có hệ số Pearson
  nào để báo cáo đợt này (n=0 mẫu có số liệu).
- **Chuỗi sampler BẬT đề xuất GIỮ 0** (251, 252 bật; 253/254/255 đứt;
  256 bật lại; 257 đứt; 258 đứt; 259 vẫn đứt). Parent quyết ở
  §14.2-259. Kit 260 giữ `concurrency260.py` + kiểm `comm` + **KHỞI
  ĐỘNG watcher trước driver** (xem §14).

### §10.5 Flush 259 — 0/33 ph1, 0/49 mọi pha

- Flush ≥6 s ph1: long 0/8, a 0/5, b 0/5, c 0/5, d 0/5 → **0/33**
  (mọi pha 0/49). Flush chậm nhất đợt không còn ý nghĩa "chậm" — mọi
  decode đều dưới 6 s; decode đầu chậm nhất đợt chỉ 3.899 ms (driver,
  pass long) / 11.186 ms (smoke, ngoài driver); decode ph1 chậm nhất
  6.020 ms (long rebuild #2).
- Pool flush (208–259): lần đầu (cold) n=217 med 2.311 ms mean 3.065 ms
  max 17.898 ms; rebuild n=1.370 med 3.162 ms mean 4.206 ms max
  16.669 ms; re-decode ph2 n=212 med 1.894 ms mean 2.475 ms max
  11.486 ms; tất cả ph1 n=1.587 med 3.047 ms mean 4.050 ms max
  17.898 ms. flush/tổng decode: med 0,85 mean 0,84 (n=2.302).
- Tương quan: flush~load1mean r=+0,199; flush~cpumean r=+0,383 (n=2.302)
  — tương tự 257/258 (+0,192/+0,199 / +0,383); tải CPU vẫn giải thích
  một phần flush chậm trong pool. Theo load1: [0,1) med 2.290 ms
  (n=371); [1,2) med 2.720 ms (n=300); [2,5) med 2.470 ms (n=1.002);
  [5,8) med 3.562 ms (n=545); [8,100) med 5.214 ms (n=84) — các số
  này từ flush-pool259-out.txt (pool 235 file).
- Lưu ý pool: flush-pool259.py đếm 235 file (258: 230 — +5 file JSON
  đợt 258 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235).

### §10.6 Clamp / playFalse 259 — 54 bước driver, 1 (i); 0 KHAC

- Theo pass (clamp-scan259, band (iii) [300,1,300,6] giữ từ 253; quy ước
  toàn-pass như 258): a 11 bước (Δ11), b 13 bước (Δ14), c 8 bước
  (Δ12), d 14 bước (Δ14), long 8 bước (Δ9), smoke 4 bước (Δ4).
  **Tổng driver 54 bước, Δ60; tổng cả smoke 58 bước, Δ64.** Probe KET
  LUAN Δs khớp clamp-scan Δs từng pass (playClamped toàn-pass: a 11 /
  b 14 / c 12 / d 14 / long 9 / smoke 4). Các bước dpc=+2: b ph1 idx
  172; c ph1 idx 172 + idx 178 + ph2 idx 4660 + idx 4692 (4 bước);
  long ph1 idx 192 — Δ − bước khớp từng pass (a 11 bước toàn +1;
  b 13 bước, 1 bước +2; c 8 bước, 4 bước +2; d 14 bước toàn +1;
  long 8 bước, 1 bước +2).
- Ph1-only (so sánh cùng phạm vi với (A)/J live): driver **28 bước,
  Δ32** (a 6/Δ6, b 7/Δ8, c 5/Δ7, d 6/Δ6, long 4/Δ5); smoke ph1 1 bước,
  Δ1. Analyze counters Δ playClamped ph1 khớp clamp-scan ph1 Δ từng
  pass (long 5 / a 6 / b 8 / c 7 / d 6 / smoke 1).
- Phân loại 54 sự kiện driver: **53 mép trên (iii) + 0 KHAC + 1 mép
  dưới (i)**. Smoke: 4 (iii) + 0 KHAC. playFalse 0 mọi pass/pha;
  replay ph≤270,6 (sự kiện clamp): **driver 1**, smoke 0 → **1**.
- **Clamp (i) = 1 — LẦN ĐẦU SAU 8 ĐỢT = 0 (251–258).** Sự kiện duy
  nhất: pass a ph2 idx 7065, ph=270,5333, MEP-DUOI-270.5333(i),
  dpc=+1 dhlr=+1 dpo=+1, rms 0,2522→0,2887 — replay ở đúng biên
  dưới 270,5333 trong pha re-decode (ph2), KHÔNG phải pha 1; đây
  cũng là holdLoopRestart duy nhất của driver đợt này (hlr driver
  = 1, xem §1). Chuỗi (i)=0 đã đứt ở 251 và KHÔNG nối lại suốt
  251–258; nay (i) xuất hiện lại nhưng ở ph2 (ngoài phạm vi (A)/
  J live ph1) — parent quyết xem có tính vào chuỗi (i) ph1 hay
  không (tiền lệ: (i) ở 248/249/250 đều ở ph1).

### §10.7 RMS=0 (A) / PFR 259 — 0 mẫu — ĐẠT

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **0** mẫu, b **0**
  mẫu, c **0** mẫu, d **0** mẫu, smoke **0** mẫu; 0 chuỗi ≥3 ở mọi
  pass. Tiếng đầu: long idx 138, a idx 142, b idx 120, c idx 172,
  d idx 161, smoke idx 259 (mẫu RMS=0 TRƯỚC tiếng đầu — nội dung
  chưa phát, không tính theo lệ (A)).
- **ĐẠT — đề xuất chuỗi (A) 0 → 1 (khởi động lại).** Parent quyết
  ở §14.2-259. Cơ chế xem §13.1: không có khoang đói nào + playhead
  đóng băng ở vùng hold ph 290,533; khoang đói lớn nhất driver
  788,7 ms (long) — ngắn hơn hẳn 1,03 s của 258.
- PFR: 0 record pfr cả 6 pass → **0/327** (lũy kế 321 + 6). **Lệ PFR
  pha-1-only GIỮ.**

### §10.8 Re-decode / demux 259

- Re-decode [270,300]: long **−1.498 ms NHANH HƠN** (lần 1 decode
  3.899 ms / flush 3.390 ms vs lần 2 decode 2.401 ms / flush 1.699 ms);
  a **+218 ms CHẬM HƠN** (1.793 → 2.011; lần đầu a chậm hơn sau 5 lần
  nhanh liên tiếp); b −165 ms (1.977 → 1.812); c −69 ms (1.952 →
  1.883); d −313 ms (2.390 → 2.077); smoke −8.386 ms NHANH HƠN
  (11.186 → 2.800; không tính vào 5 pass chính — smoke đo 40 s).
  **4/5 nhanh hơn; lũy kế 154/200 → 158/205.** long nhanh hơn lần
  thứ 2 liên tiếp; b nhanh hơn lần thứ 4 liên tiếp; c nhanh hơn lần
  thứ 4 liên tiếp; d nhanh hơn lần thứ 3 liên tiếp; a CHẬM HƠN lần
  đầu sau 5 lần nhanh liên tiếp (257: −375 ms; 258: −375 ms; 259:
  +218 ms — đảo chiều).
- Demux >900 ms — 0 sự kiện mới trong JSON 259 (max driver 704 ms ở
  pass long rebuild ph1; max smoke ph2 1.078 ms — smoke ngoài pool).
  **Pool demux>900 ms driver: GIỮ 70** (chỉ tính driver; smoke ngoài
  pool theo thiết kế từ đầu).

### §10.9 Drift S2 259 — CẢI THIỆN (64 / 488 / 486), ĐỀ XUẤT CHUỖI 0 → 1

- Cụm: long 24, a 5, b 9, c 12, d 14 → **64** (258: 74, −10).
- Over-bar thô: long 199, a 29, b 122, c 66, d 72 → **488** (258:
  676, −188).
- Kept/lọc: long 197, a 29, b 122, c 66, d 72 → **486** (258: 676,
  −190; bộ lọc lag bỏ 2 mẫu over-bar đợt này — cả 2 ở pass long:
  thô 199 → kept 197; các pass khác thô = kept; tổng mẫu bị lọc lag
  59: long 27, a 8, b 6, c 8, d 10).
- **Bộ ba trên tính lại độc lập bằng python theo đúng luật dive
  (wrapDrift, lag-filter) trên JSON gốc — KHỚP số dive từng pass**
  (cụm = số CUM trong dive log; kept = `nOverBar` trong clusters JSON;
  thô = over-bar trước khi lọc lag). "S2 kept" trong dive log (số mẫu
  sau lọc S2: long 5.674 / a 4.758 / b 4.614 / c 4.285 / d 4.557) là
  số KHÁC — tổng mẫu phân tích, không phải số over-bar sau lọc.
- THO med/p90/max (probe KET LUAN, LOC-S2): long 0,104/0,381/0,859
  (lag 27); a 0,119/0,274/0,530 (lag 8); b 0,115/0,322/0,959 (lag 6);
  c 0,122/0,367/0,604 (lag 8); d 0,137/0,352/0,730 (lag 10); smoke
  0,130/0,448/0,570 (lag 8).
- THO med/p90/max (analyze): long FROZEN 0,159/0,452/0,859, MOVING
  0,070/0,141/0,648; a FROZEN 0,133/0,315/0,530, MOVING 0,096/0,167/
  0,526; b FROZEN 0,133/0,400/0,959, MOVING 0,093/0,170/0,796; c
  FROZEN 0,156/0,415/0,604, MOVING 0,089/0,170/0,493; d FROZEN
  0,163/0,415/0,604, MOVING 0,104/0,178/0,730; smoke FROZEN 0,226/
  0,463/0,570, MOVING 0,074/0,163/0,537.
- Sample interval max: long 788,7 ms, a 379,7 ms, b 445,2 ms, c
  470,1 ms, d 396,0 ms; n>100 ms: long 105, a 23, b 25, c 18, d 25;
  smoke max 1.206,5 ms, n>100 ms 91.
- TICK DROUGHT: a n=1.675, b n=1.598, c n=1.396, d n=1.642, long
  n=1.754, smoke n=469; **drought ctxT ≥300 ms: 0 khoang mọi pass;
  ≥100 ms ctxT: 0** — schedule-ahead không bị drought đe dọa theo đúng
  định nghĩa của metric (xem §13.1 về hạn chế: metric này không đo
  khoang đói recorder — đợt này cả sample-interval max và ctxT jump
  đều sạch nên kết luận đứng cả ba phía).
- Drift CẢI THIỆN sau 1 đợt tệ hơn (252: 111/633/624 → 253:
  68/436/431 → 254: 39/236/235 → 255: 102/684/675 → 256: 128/964/947 →
  257: **71/554/552** → 258: **74/676/676** → 259: **64/488/486**).
  **Nguyên nhân dẫn đầu: máy yên hơn trong D1 ở các pass a–d**
  (load cuối pass c chỉ 0,39; a 1,72; b 3,91; d 3,29 — so với 258:
  pass d mean 4,42, max 5,46); pass long nặng nhất (load cuối 6,14)
  vẫn có thô cao nhất (199) và là pass duy nhất lag filter bỏ mẫu
  over-bar. Drift và (A) cùng cải thiện đợt này (cả hai về tốt) —
  khác 258 (drift tệ hơn trong khi (A) vẫn 2 mẫu). J live vẫn 0
  trượt. Đề xuất: chuỗi cải thiện drift **0 → 1** (chuỗi 0 → 1
  của 257 đã đứt ở 258 về 0, nay nối lại). Parent quyết ở §14.2-259.

## §11. Đối chiếu P3↔P4 đợt 258 — NỢ ĐÃ ĐÓNG CẢ HAI PHÍA; SỐ 259 CHO P4-259 ĐỐI CHIẾU

- **P4-258 ĐÃ NỘP** (`docs/PHASE9_ROUND258_P4_LIMITS.md`) và **parent-258
  (k) đã ghi: P4-258 đối chiếu xong đợt 258, KHỚP P3-258 TỪNG SỐ trừ
  records — nợ đối chiếu 17/17 ĐÃ ĐÓNG cả hai phía (với đính chính
  records).** Đính chính đứng (P4 đếm lại từ JSON gốc 258): records
  driver (len(records)) long 10.146 / a 7.314 / b 7.421 / c 7.419 /
  d 7.052 → **driver 39.352**; smoke 3.760; tổng **43.112** — P3-258
  ghi "39.852 / 43.612" là **SAI +500**. P3-259 đã ghi đúng số 259 ở
  §1/§10 bằng `len(records)` trực tiếp (không dùng recCount làm số
  records — bài học 258).
- **Nợ mới cho 260:** P4-259 đối chiếu 17/17 mục đợt 259 — P3-259 đã
  ghi số của mình ở §1/§10 để đối chiếu sau, không phán thay (số 259:
  records driver 36.620 / smoke 2.704; playOk toàn-pass driver 1.530 /
  smoke 180; ph1-only 1.061 / 82; Scheduled 1.996 / 215; Adopted 468 /
  35; holdLoopRestart 1 / 0; clamp driver 54 bước Δ60 / smoke 4 bước
  Δ4; (A) 0 mẫu; playFalse 0; PFR 0/327).

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 259: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 259: smoke 259 đo trên 1 bundle duy nhất (CRvYlVlt cả
  before/after — khác smoke 251/258 đo trên 2 bundle) nên các số smoke
  259 đồng nhất nội bộ; smoke 259 vẫn ngoài pool driver theo thiết kế
  (như mọi đợt) — các số smoke 259 chỉ là tham chiếu, không dùng cho
  pool.

## §13. (A) 259 + cửa DECODE S1/G1/D1 259 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 259 — marker SỚM 6 s (ghi nhận), RMS=0 (A) 0 mẫu: không có khoang đói + đóng băng ở vùng hold

- Marker DECODE đầu (smoke S1) 14:45:45Z = +9m54s sau mở đợt, TRƯỚC mốc
  10 phút (14:45:51Z) 6 s — SỚM 6 s. (258: +10m39s, SAU mốc 39 s;
  257: smoke bắt đầu sau mốc 10 phút.) Nguyên nhân: AB-NOFIX xong
  14:45:34Z, smoke khởi động ngay 14:45:45Z không chờ qua mốc 10 phút
  — P3-259 không cố tình chạy sớm (slot (A) 14:35:51–14:45:51Z là slot
  "tránh tải nặng", không phải luật cấm đo trước 10 phút; marker S1
  vẫn nằm trong slot). Ghi nhận để parent biết; không ảnh hưởng
  verdict (smoke + driver đều exit=0, không abortedW1).
  Cửa 259: S1 [14:45:45Z, 14:49:07Z] (smoke att1 exit=0 — không có
  cửa ABORTED), G1 4 s [14:49:07Z, 14:49:11Z], D1 [14:49:11Z,
  15:20:04Z] (5/5 OK att1). Cửa thật trên đây lấy bằng marker thật
  trên đĩa (smoke log + driver log), không theo giờ ước tính.
- RMS=0 (A) 0 mẫu ở mọi pass, 0 chuỗi ≥3 (xem §10.7) → (A) ĐẠT; đề
  xuất chuỗi (A) 0 → 1 (khởi động lại). Parent quyết ở §14.2-259.
- **Cơ chế — đối chứng với 256/257/258 (kiểm trực tiếp trên JSON gốc):**
  - Khoang đói lớn nhất driver 259 chỉ 788,7 ms (long; a 379,7 ms,
    b 445,2 ms, c 470,1 ms, d 396,0 ms) — NGẮN HƠN HẲN khoang 1,03 s
    của 258 (và 1,56/1,93 s của 257). Không pass nào có khoang đói
    ≥1 s trong ph1 driver (smoke có 1.206,5 ms nhưng ở ph 300,47 đầu
    pass, decode đầu 11.186 ms — không thành mẫu RMS=0).
  - ctxT jump lớn nhất ph1: long 0,470 s (ph 285,57→285,50), a
    0,299 s, b 0,401 s, c 0,412 s, d 0,282 s — đều < 0,5 s (258:
    +0,879 s / +0,848 s tại 2 sự kiện (A)). Smoke 0,668 s ở ph
    300,47 (đầu pass).
  - Không có mẫu nào playhead đóng băng ở ph 290,533 trong khoang
    đói: ở 256/257/258, playhead ĐÓNG BĂNG ở ph 290,533 trong khoang
    đói → recorder tỉnh dậy đọc rms=0 (1 mẫu); ở 259, khoang đói
    ngắn hơn và playhead vẫn tiến trong khoang → 0 mẫu RMS=0.
    **Điểm phân biệt (đứng vững đợt thứ 4):** playhead đóng băng ở
    vùng hold là điều kiện để khoang đói thành mẫu RMS=0; đợt này
    không có đóng băng ở vùng đó nên (A) về 0. Ba đợt liên tiếp
    (256/257/258) sự kiện (A) đều xảy ra ở vùng hold ph 290,533
    (pass c+d); 259 là đợt đầu tiên kể từ 255 không có sự kiện nào
    ở vùng này.
- **KHÔNG phải chữ ký disconnect 254:** không playFalse, không segment
  cũ bị disconnect; fix bỏ `setTimeout` trong `playSegmentAt` vẫn tại
  chỗ — md5 `reverseAudio.ts` `3130b485e875bfe2b644b21933a91657` (đúng
  post-fix 255, kiểm 15:37Z); unit G/H PASS trên code hiện tại (suite
  148/148, xem §0). Nội dung audio gốc LOẠI TRỪ từ 254 vẫn đứng (ffmpeg:
  mean −9,9 dB mọi cửa sổ quanh các điểm lặng cũ).
- **Nguyên nhân — CẬP NHẬT so với 258:** tải hệ thống KHÔNG giải thích
  được (A) về 0. Máy đợt này VẪN BẬN (loadPreClick smoke 8,46 — cao
  hơn 258: 7,85; load cuối pass long 6,14; decode đầu long 3.899 ms —
  chậm hơn 258: 2.020 ms) nhưng khoang đói lại NGẮN HƠN HẲN (max
  788,7 ms vs 1.033,8 ms) và (A) về 0. Nhất quán với kết luận 258:
  độ dài khoang không phải yếu tố quyết định, vị trí đóng băng mới
  là yếu tố quyết định — và đợt này playhead không đóng băng ở vùng
  hold. Chrome main-thread scheduling (GC / renderer work) vẫn là
  nghi phạm dẫn đầu cho khoang đói, nhưng khoang đói đợt này không
  đủ lớn + không trúng vùng hold nên không thành mẫu. Theo dõi ở 260:
  nếu (A) vẫn 0 thì chuỗi 0 → 1 → 2; nếu (A) tái diễn ở ph 290,533
  thì cần đo sâu hơn về GC/main-thread (bật Chrome tracing quanh
  slot (A)) hoặc xem xét đặc tính vùng hold (nội dung audio tại ph
  290,5 s?).
- **Hạn chế của metric drought (ghi rõ để 260 không hiểu nhầm — bài học
  §13.1-256/257/258 vẫn đứng):** analyze báo "drought ctxT >= 300 ms: 0
  khoang" ở MỌI pass — đợt này đối chiếu thêm sample-interval max
  (788,7 ms) + ctxT jump max (0,470 s) đều SẠCH nên kết luận "không có
  khoang đói ghi" đứng cả ba phía (khác 258: drought 0 khoang nhưng
  sample-interval max 1.033,8 ms + ctxT jump +0,879 s). Bài học đứng:
  khi đọc "drought 0 khoang", phải đối chiếu thêm sample-interval max
  và ctxT jump — 0 khoang drought KHÔNG có nghĩa là không có khoang
  đói ghi.
- **Fix 255 giữ lại:** đoạn cũ đã có `stop(whenSec+fadeSec)` trên đồng
  hồ audio (tự lặng đúng giờ); tham chiếu `prevSource` giữ lại để
  stop()/dispose() tắt nốt nếu gọi giữa chừng và sẽ được ghi đè ở lần
  lên lịch/phát sau; GC thu hồi node đã dừng. **Bài học đứng (từ 254,
  đã làm theo): KHÔNG BAO GIỜ trộn đồng hồ wall (`setTimeout`/
  `Date.now`) với thời lượng đồng hồ audio (`currentTime`/`whenSec`)
  — mọi timer dọn dẹp sau lịch audio phải nổ trên timeline audio
  (`onended`) hoặc không dùng timer.**

### §13.2 Quét DECODE cửa S1/G1/D1 259 (P3-259 làm, 15:33:12Z —
quét đồng thời, 374.011 file: toàn hidden_files + repo-1 trừ
node_modules/.git; kết quả lưu `round259-p3/decode-scan259-out.txt`)

- **KHÔNG có cửa ABORTED ở 259** (smoke att1 exit=0, driver 5/5 att1 —
  giống 258).
- **S1 [14:45:45Z, 14:49:07Z]: 75 file — P3 2 file (phép đo của chính
  mình) + 73 file ngoài P3: P2 57 + T9 8 + T7 4 + P1 2 + T5 2.**
  P3: smoke JSON (birth+mtime 14:48:08Z), smoke log (birth 14:45:45Z,
  mtime 14:49:07Z ở biên). P2: `round259-p2/kfvol259-xcheck-analyze.py`
  (birth+mtime 14:45:45Z) + `ref257/` 33 file (birth+mtime 14:45:45Z —
  copy bulk đúng giây S1 bắt đầu) + `kfvol259-xcheck-results-run1..4.json`
  + `kfvol259-xcheck-results.json` + `pan259q1..q7-results.json` (7) +
  `volkey259-preview-run3..8.json` (6) (mtime 14:45:45Z) +
  `round259-p2-postfix/render259pf-1clip-results.json` +
  `render259pf-duck-results.json` (mtime 14:45:46Z) +
  `measure259pf-ab-results.json` + `preview259pf-results.json` +
  `render259pf-results.json` (mtime 14:45:45/46Z). T9:
  `round259-t9/t9-259-pin224.py` (birth 14:46:41Z, mtime 15:20:30Z —
  sinh trong S1, sửa tới sau D1) + `b2-258FULL.log` +
  `live-258FULL.log` + `ram-sampler-258FULL.log` +
  `t9-259-analyze-258full.py` + `t9-259-b2-analyze-258full.py` +
  `t9-259-live-analyze-258full.py` (birth+mtime 14:46:41Z) +
  `__pycache__/t9-258-windows.cpython-312.pyc` (birth+mtime 14:47:49Z).
  T7: `round259-t7/appendix259.txt` (birth+mtime 14:45:49Z) +
  `appendix259.py` (birth 14:44:09Z, mtime 14:45:45Z) +
  `docs/PHASE9_ROUND259_T7_LIMITS.md` (birth 14:48:16Z, mtime
  14:48:55Z) + `docs/PHASE9_ROUND259_T7_LIMITS.md.done` (birth+mtime
  14:49:05Z — T7 nộp LIMITS + .done TRONG S1). P1:
  `round259-p1/tests259.log` (birth 14:46:49Z, mtime 14:46:59Z) +
  `round259-p1/probe-259-p1-parity.mjs` (birth 14:42:06Z, mtime
  14:48:29Z). T5: `round259-t5/t5-259-xcheck.py` (birth+mtime
  14:47:48Z) + `t5-259-xcheck.txt` (birth 14:47:48Z, mtime 14:47:49Z).
- **G1 [14:49:07Z, 14:49:11Z]: 4 file — P3 4 file, 0 file ngoài P3.**
  P3 (phép đo của chính mình): probe long log (birth 14:49:11Z, mtime
  14:54:18Z), driver-259.log (birth 14:49:11Z, mtime 15:20:04Z),
  driver-259-nohup.out (birth+mtime 14:49:11Z), smoke log (mtime
  14:49:07Z ở biên). **G1 0 F** (tiền lệ 254/255/258).
- **D1 [14:49:11Z, 15:20:04Z]: 20 file — P3 12 file + 8 file ngoài P3
  (T5 5 + P1 3).**
  P3 (phép đo của chính mình): 5 JSON driver, 5 probe log,
  driver-259-nohup.out, probe long log, driver-259.log (3 file ở biên
  14:49:11Z cũng có trong G1 — khoảng ĐÓNG). T5:
  `round259-t5/t5-259-wait.log` (birth 14:52:43Z, mtime 15:34:44Z) +
  `PHASE9_ROUND259_T5_LIMITS-DRAFT.md` (birth 14:49:42Z, mtime
  14:52:25Z) + `t5-259-fold.out` (birth+mtime 14:50:58Z) +
  `t5-259-wait-gate.sh` (birth+mtime 14:52:43Z) +
  `round258-t5/fold-258.out` (birth 11:47:43Z, mtime 14:50:58Z). P1:
  `round259-p1/__pycache__/exp-traj259.cpython-312.pyc` +
  `__pycache__/means-259-p1.cpython-312.pyc` (birth+mtime 14:49:19Z) +
  `round259-p1/means-259-p1.py` (birth 14:42:06Z, mtime 14:49:15Z).
  **D1 không thêm nhóm mới** (T5 + P1 đã có file trong S1).
- **Đề xuất DECODE 259 (parent phán): 107 → 112 (5 F: 1 F mỗi nhóm có
  file trong S1 — P1, P2, T5, T7, T9; D1 không thêm nhóm mới;
  G1 0 F theo tiền lệ).** P3 KHÔNG gán số F — parent/T10 phán.
  (258: 101 → 107, 6 F; 259 ít hơn 1 nhóm: T01/T56/P4 không có file
  trong S1 đợt này.)
- **Caveat biên S1:** 33 file ref257 của P2 + 1 file .py của P2 +
  18 file kết quả P2 có birth/mtime đúng 14:45:45Z = đúng giây marker
  DAT (copy bulk). Trong cùng 1 giây không phân biệt được trước/sau
  marker — nhưng P2 CŨNG có file mtime 14:45:46Z (render259pf-1clip +
  render259pf-duck, 1 s SAU marker, rõ ràng trong S1) nên F cho P2
  đứng bất kể cách tính biên. T7 nộp LIMITS + .done trong S1
  (14:48:16–14:49:05Z) là rõ ràng, không dính biên.
- **repo-1: 0 file đổi trong S1/D1 THEO QUÉT** — P1 rebuild dist
  15:28:13Z SAU D1 (ngoài mọi cửa); JSON bundleBefore/After chứng
  minh KHÔNG có flip bundle trong S1/D1 (xem §13.3). Quét có 1 stderr
  `stat: cannot statx '.../round259-p1/headed-parity-main/shaky720__bal-t2.rgb':
  No such file or directory` — file này bị xóa giữa lúc `find` và
  `stat` (trong lúc quét 15:33–15:36Z), bằng chứng có luồng khác đang
  sửa repo-1/hidden_files ngay cả trong lúc quét (như 258:
  vite.l10.config.mjs).
- **W1: P3 kiểm gate CLEAR trước mọi lần ghi repo-1/hidden_files
  trong đợt** (6 marker, xem §0). P3-259 KHÔNG quét W1 (thuộc T4) —
  chỉ ghi nhận cửa DECODE của mình.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round259-p3/` (probe/driver — bản thân phép đo) +
  file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (14:42–14:45Z);
  phân tích 259 chạy SAU D1 (15:24:13Z); quét DECODE chạy 15:33:12Z
  (gate CLEAR); LIMITS viết sau khi quét DECODE (15:37Z, gate CLEAR).

### §13.3 Bundle cuối đổi SAU D1 — P1 rebuild dist 15:28:13Z (bằng chứng P3 kiểm trực tiếp)

- **Build của P3 (14:42:19Z):** `index-CRvYlVlt.js` md5 `5f134995`
  (byte-identical 256/257/258). Smoke bắt đầu 14:45:45Z trên bundle này
  (smoke JSON `bundleBefore = ["index-CRvYlVlt.js"]`, probe log
  14:46:07Z "bundle=[\"index-CRvYlVlt.js\"]").
- **KHÔNG có flip bundle trong S1/D1:** cả 6 JSON bundleBefore =
  bundleAfter = `["index-CRvYlVlt.js"]` (kiểm từ JSON gốc) — phép đo
  driver + smoke đồng nhất nội bộ VÀ đúng bundle frame-2 mà parent
  đã quyết GIỮ (REVERT frame-2). Đây là đợt đầu tiên kể từ 255 driver
  đo trên bundle giao (258 đo trên bundle TIME).
- **P1 rebuild dist 15:28:13Z (SAU D1 — D1 GO 15:20:04Z):** dist/
  hiện chỉ còn `index-DJQzwyP8.js` (md5
  `2fbf16769a70091d0abe4c77212cfc2f`, mtime 15:28:13Z); index.html trỏ
  đúng bundle này; `index-CRvYlVlt.js` đã biến mất khỏi dist (P3
  kiểm 15:32:57Z). Rebuild này ngoài mọi cửa S1/G1/D1 nên không ảnh
  hưởng quét DECODE và không ảnh hưởng verdict driver 259 — nhưng
  **T8/O8-259 phải kiểm lại bundle trước khi chạy** (bundle cuối hiện
  tại KHÔNG PHẢI bundle P3 đã đo; nếu O8 chạy trên DJQzwyP8 thì đó
  là bundle mới, cần ghi rõ md5 khi báo cáo).
- **Bài học đứng 258 vẫn giá trị:** khi một luồng khác rebuild dist
  trong đợt, quét DECODE chạy muộn sẽ bỏ sót — đợt này P3 đã chụp
  `stat` dist NGAY SAU D1 (15:32:57Z) + ghi nhận bundleBefore/After
  trong JSON làm bằng chứng (đúng bài học §13.3-258).

## §14. Kit 259 + batch/stage

- Copy kit 258→259 bằng sed; 4 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check + `comm` 27/27 (xem §0). Poll interval probe: 259 ms (sed-drift
  theo số đợt; nhất quán nội bộ).
- **ĐÃ SỬA — kiểm kit bằng `comm` TRƯỚC khi chạy (bài học §10.4-255):**
  P3-259 kiểm `comm` 27/27 KHỚP HOÀN TOÀN trước khi chạy (14:39Z).
  `concurrency259.py` có mặt — sampler v2 KHÔNG CHẠY do early-rate
  0/15 ≤ 15% (xem §10.4), không phải do lỗi kit. **NHƯNG watcher
  early-rate KHÔNG được khởi động** (lỗi quy trình của P3-259 — xem
  §1/§10.4); early-rate tính bù sau driver trên cùng JSON, cùng phép
  tính. Thủ tục này giữ nguyên cho 260 + **KHỞI ĐỘNG watcher TRƯỚC
  driver**.
- **REBOOT #44 (~14:27:44Z, #224→#225, TRƯỚC đợt):** không ảnh hưởng
  phép đo (smoke + driver chạy hoàn toàn trên #225); /tmp KHÔNG bị
  wipe lần này.
- **LỖI MÔI TRƯỜNG — chromium-1255 mất (lần 3):** probe 259 dùng
  chromium-1254 (Chrome for Testing 158.0.8127.18). Kit 260 cần kiểm
  lại đường dẫn Chrome TRƯỚC khi chạy smoke (cache playwright có thể
  đổi sau reboot/dọn cache).
- **LỖI QUY TRÌNH — BOOT_NUM:** đợt 259 chạy smoke + driver KÈM
  `BOOT_NUM=225`: **6/6 JSON có `boot.num = 225`** (bootId `ba3acf6f-…`,
  btime 1796740064) — không lặp lại lỗi 252.
- **LỖI QUY TRÌNH — decode-scan WINDOWS:** `decode-scan259.py` chứa
  WINDOWS dạng epoch (không chứa chuỗi "258") nên blanket sed KHÔNG
  cập nhật — P3 đã sửa tay trước khi quét (S1/G1/D1 epoch 259).
  Kit 260: đưa WINDOWS vào danh sách bẫy kiểm sau sed.
- **LỖI QUY TRÌNH — clamp-scan:** `clamp-scan259.py` đã có trong
  `run-analysis259.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan259-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **Nợ 260:** (1) base N11b trong final260.py GIỮ NGUYÊN n=75 (0 điểm
  mới đợt 259 — kiểm median 2,380 / mean 3,048 KHỚP §10.3-259 trước
  khi chạy); (2) kiểm kit bằng `comm` trước khi chạy + kiểm LẠI sau
  reboot (nếu có); (3) kiểm đường dẫn Chrome trước smoke (bài học
  chromium-1255); (4) đối chiếu P4 17/17 mục đợt 259 khi P4-259 nộp
  (nợ mới — P3-259 đã ghi số của mình ở §1/§10/§11 để đối chiếu sau,
  không phán thay); (5) (A) về 0 ở 259 — theo dõi ở 260: nếu (A) vẫn
  0 thì chuỗi 0 → 1 → 2; nếu tái diễn ở ph 290,533 thì đo sâu GC/
  main-thread (Chrome tracing quanh slot (A)); khi đọc "drought 0
  khoang", đối chiếu thêm sample-interval max + ctxT jump (bài học
  §13.1); (6) drift cải thiện ở 259 (chuỗi 0 → 1 đề xuất) — theo dõi
  có nối lại không; (7) KHÔNG tự sửa luật sampler (f)-221; (8) sampler
  v2 KHÔNG chạy ở 259 — kit 260 giữ `concurrency260.py` + kiểm `comm`
  + **KHỞI ĐỘNG early-rate watcher TRƯỚC driver**; (9) khi tính lại
  bộ ba drift, dùng đúng luật dive (thô = over-bar trước lọc lag;
  kept = `nOverBar` trong clusters JSON; KHÔNG dùng "S2 kept" của dive
  log làm số lọc — xem §10.9); (10) driver 259 đo trên bundle frame-2
  cuối (CRvYlVlt 5f134995) — KHÔNG còn caveat bundle như 258; P1
  rebuild dist 15:28:13Z sau D1 sang DJQzwyP8 (2fbf1676…) — T8 kiểm
  lại bundle trước O8-259; các luồng khác KHÔNG rebuild dist trong
  cửa S1/D1 của P3 (hoặc báo trước để P3 dời cửa); (11) clamp (i) = 1
  ở ph2 (a idx 7065) — parent quyết có tính vào chuỗi (i) ph1 không;
  (12) marker S1 sớm 6 s so với mốc 10 phút — ghi nhận, không ảnh
  hưởng verdict; (13) T2-259 phán (m) #224 FINAL + ENOSPC #223/#224
  + Replay #223/#224 (CA #90 parent đã phán KHÔNG TÍNH — KHÔNG phán
  lại); T5-259 phán Replay #224 FULL + (m) #224 + RAM-min 258 đầy đủ
  + B2 #68 / live #76; T56-259 tiếp quản watcher-258 pid 24590 (END
  14:35:51Z), xác nhận POSTBOOT #224 FINAL + STALE; T01-259 GAP §186
  từ §14.2-258 bản parent thật; oversize 6,4 MB chưa quyết; DR vẫn
  TẮT; backfill claimed bị revert; TTS 39 cấm kiểm lại;
  ci-security.yml vẫn 403 chờ user; OUTAGE scheduler 8.406 s đợt 179
  nguyên nhân chưa xác định (host-side).
- **Batch P3-259 (4 file dưới repo-1 — 4 mới + 0 sửa):**
  - `docs/PHASE9_ROUND259_P3_LIMITS.md` (LIMITS này — MỚI) + `.done`
    (0 B — MỚI)
  - `benchmarks/reverse259/audio-probe-259.mjs` (probe kit 259 — MỚI;
    đã sửa đường dẫn chromium-1254, pollStepMs 259)
  - `apps/web/src/lib/reverseAudio259P3.test.ts` (suite test 259, 9/9
    PASS — MỚI)
  - KHÔNG đưa vào batch: `reverseAudio.ts` (KHÔNG ĐỔI so với 258 —
    md5 `3130b485e875bfe2b644b21933a91657` giữ nguyên),
    `reverseAudioWiring.ts` (KHÔNG ĐỔI so với 254 — md5
    `af64718cf2e1b63fa6cc56ae701da7f0` giữ nguyên),
    `benchmarks/reverse258/audio-probe-258.mjs` (KHÔNG ĐỔI).
- **Stage:** paths NUL-delimited có trailing NUL tại
  `~/workspace/repo-1-push/paths-loop/phase9-round259-p3.txt` (4 entry
  text, dưới repo-1, không binary, không entry hidden_files, không
  đường dẫn tuyệt đối, tôn trọng 40 mục loại trừ đứng — kiểm theo mẫu
  phase9-round258-p3.txt).
- **Đợt 259 r259 (P3): P3 chỉ báo số của mình:** P3-259 đóng góp 4 file /
  4 entry / 4 đường dẫn (4 file mới + 0 file sửa). Số tổng đợt 259 do
  T10 tổng hợp ở §14.2-259.
- **Chờ push (cộng dồn sau 258, parent-258): 204–258 = 692 batch / 3.044
  entry / 2.859 đường dẫn / 2.815 file mới** + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
  P3-259 thêm 4 file (4 mới) vào hàng chờ (chưa tính vào tổng trên
  cho tới khi T10-259 cộng).
- **Boot #225 vẫn sống cuối đợt** (btime 1796740064, boot_id `ba3acf6f-…`,
  kiểm 15:33:12Z) — không có reboot thêm sau #44 trong đợt 259.
- **Nộp đủ 3 cờ trước hạn nộp sớm ~16:35:51Z:** LIMITS + `.done` + paths
  (xem báo cáo cuối cho parent).
