# PHASE9 ROUND 261 — P3 LIMITS

Đợt 261 = đợt thứ 69 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 20:35:51Z 08/12/2026 (03:35:51 +07 09/12). Hạn nộp sớm
~22:35:51Z, hạn cứng 23:35:51Z 08/12/2026 (06:35:51 +07 09/12). KHÔNG PUSH.

**Nhiệm vụ bàn giao (q)-260, parent quyết:** (1) Base N11b trong final261.py
GIỮ list n=78 (median 2,333 / mean 3,005 — kiểm KHỚP §10.3-260 TRƯỚC khi
chạy). (2) Kiểm kit bằng `comm` trước khi chạy; kiểm đường dẫn Chrome
trước smoke (chromium-1255 đã mất — bài học 257). (3) KHÔNG tự sửa luật
sampler (f)-221. Khi đọc "drought 0 khoang", đối chiếu thêm sample-interval
max + ctxT jump. Khi tính lại bộ ba drift, dùng đúng luật dive (thô =
over-bar trước lọc lag; kept = `nOverBar` trong clusters JSON; KHÔNG dùng
"S2 kept" của dive log). (4) Chạy driver đo (A)/drift/J/N11b: ghi rõ bundle
md5 từng verdict — driver 260 đo hoàn toàn trên bundle frame-2 DJQzwyP8
2fbf1676; đợt 261 dist đã là bundle kGV2iAMw (O8, md5 ca7c2bf1) — đo trên
bundle này, ghi rõ bundle + md5. (5) Yên #126 (260: #125 có 1 lượt hợp lệ,
P3' 77 → 78). Quét DECODE: ghi rõ mọi file trong cửa S1/G1/D1; lưu ý bài
học 258 — quét DECODE có thể bỏ sót write bị ghi đè trước khi quét chạy;
marker DECODE có thể xuất hiện giữa 2 lần gate-check liên tiếp →
gate-check sát lúc ghi. (6) **KHỞI ĐỘNG early-rate watcher TRƯỚC KHI CHẠY
DRIVER** (lệ đứng từ 260). (7) **NỢ KIT 261 — watcher log phải APPEND,
không truncate** (watcher 260 bị truncate khi reboot #227 khởi động lại):
sửa kit watcher để log append khi khởi động lại; xác minh bằng cách restart
thử 1 lần và kiểm tra log cũ còn nguyên. (8) **NỢ 261 — decode-scan
WINDOWS vào danh sách bẫy** (ghi rõ trong LIMITS: danh sách bẫy cập nhật
gồm những gì). (9) Theo dõi (A) ở ph 290,533 + drift (drift đợt 260 TỆ
HƠN: 68/683/682, chuỗi cải thiện 1 → 0, đứt).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-260 (agg `docs/PHASE9_ROUND260_LIMITS.md` 73.876 B /
  `f824f6d9`, ĐỢT SẠCH #41, (q) parent-260 = 55).** r260 = 14/32/32/29;
  204–260 = 720/3.107/2.916/2.872. Chờ push 204–260 = 720 batch /
  3.107 entry / 2.916 đường dẫn / 2.872 file mới (+ 1 file oversize
  6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`, số phận
  chưa quyết).
- **REBOOT #48 (#228→#229, ~20:33:44Z) xảy ra TRƯỚC khi mở đợt 2m07s:**
  boot #229 (btime 1796762024 = 20:33:44Z, boot_id
  `4ec0d965-0f3a-4310-a08e-741e07b49a77` — P3 kiểm trực tiếp lúc mở đợt
  20:39:19Z, KHỚP uptime -s và KHỚP brief). #228 sống 2.902 s. **/tmp
  đã wipe theo reboot** (đúng bài học đứng: /tmp KHÔNG bền vững qua
  reboot — phân tích ghi vào `hidden_files/round261-p3/` (đĩa bền),
  không để bản duy nhất trong /tmp). **KHÔNG có reboot nào GIỮA đợt:**
  uptime -s vẫn 20:33:44Z và boot_id không đổi lúc kiểm 21:43Z (sau
  phân tích); mọi JSON driver + smoke đều có `boot.num = 229`
  (bootId `4ec0d965-…`, btime 1796762024).
- **Kit 261 — đã tạo và kiểm bằng `comm` TRƯỚC khi chạy:** kit round261-p3
  ban đầu KHÔNG tồn tại. P3 tự tạo bằng cách copy 27 file script từ
  round260-p3 + sed 260→261, theo đúng thủ tục P3-256/257/258/259/260.
  27 file: ab-nofix261.ts, analyze261.py, check-gate261.sh,
  clamp-scan261.py, concurrency261.py, decode-scan261.py, drule261.py,
  early-rate-watcher261.sh, early-rate261.py, extract261.py, final261.py,
  flush-pool261.py, jlive261.py, longA261-dive-261.mjs, mp4AudioDemux.ts,
  pf261.py, r2p261.py, reverseAudio.ts, reverseAudioPartial.ts,
  reverseAudioWiring-261-NOFIX.ts, run-all261.sh, run-analysis261.sh,
  run-normal-long261.sh, run-normal-once261-w1safe.sh, run-smoke261.sh,
  run-suite261.sh, write-limits261.sh.
  Bẫy sed đã sửa (tương tự 260): (1) `range(208,261)` →
  `range(208,262)` trong drule261.py + final261.py; (2) tuple flush-pool
  thêm 260 lại → (…, 259, 260, 261); (3) r2p261.py thêm lại dòng glob
  round260 (sau dòng round259) + glob round261; (4) base N11b trong
  final261.py GIỮ list n=78 — đã kiểm độc lập bằng python TRƯỚC khi
  chạy: n=78, median=2,333, mean=3,005, DAT(≤5s)=70/78, KHỚP §10.3-260;
  comment base cập nhật "qua dot 260 … +3 diem moi dot 260";
  (5) **decode-scan261.py WINDOWS — BẪY MỚI (nợ (q)-260, xem §14):**
  WINDOWS dạng epoch nên blanket sed KHÔNG cập nhật — P3 sửa tay theo
  cửa thật 261 SAU khi driver xong, TRƯỚC khi quét (S1/G1/D1 epoch
  261, xem §13.2); (6) **early-rate-watcher261.sh APPEND — SỬA MỚI
  (nợ (q)-260, xem §14):** bỏ dòng truncate `: > "$LOG"`, thay bằng
  dòng append header `--- watcher (re)start … ---` — xác minh bằng
  restart thử 20:49:44Z: log cũ (2 dòng 20:45:04Z) CÒN NGUYÊN, 2 dòng
  mới append sau (xem §0 watcher); (7) band clamp-scan (iii)
  [300,1,300,6] đã có; (8) clamp-scan có trong run-analysis261.sh;
  (9) poll interval 261 ms (probe `pollStepMs: 261`,
  `Math.min(261, …)`, comments); (10) `concurrency261.py` dùng sed
  targeted riêng (chỉ các ref vòng: P3-260, flush-pool260, conc260,
  round260-p3, concurrency260, SAMPLER260); `mn=255` trong probe là
  byte init (Uint8 min) — PHẢI giữ, không sed (đã kiểm: probe 261 còn
  đúng `mn=255` ×2). Compile check: py_compile tất cả .py, bash -n
  tất cả .sh, node --check .mjs — đều OK.
  **`comm` kiểm kit: 27/27 KHỚP HOÀN TOÀN trừ đúng 5 bẫy đã sửa** —
  kiểm lần 1 trước khi chạy (20:40Z): 22 file blanket-sed
  byte-identical với `sed 's/260/261/g'` từ kit 260 (diff rỗng),
  `concurrency261.py` byte-identical với targeted sed; 5 diff đúng
  5 bẫy đã sửa (drule/final range, final base n=78, flush-pool tuple,
  r2p glob round260, watcher APPEND). decode-scan261.py lúc đó CHƯA
  diff (WINDOWS vẫn epoch 260) — đã sửa sau driver và kiểm lại bằng
  `date -d` từng biên (xem §13.2). **Không cần kiểm lại sau reboot
  (không có reboot giữa đợt).**
  `reverseAudio.ts` trong kit md5
  `3130b485e875bfe2b644b21933a91657` = đúng md5 post-fix 255;
  `reverseAudioWiring.ts` trong kit md5
  `af64718cf2e1b63fa6cc56ae701da7f0` (không đổi từ 254).
- **Chromium:** 1255 vẫn vắng (lần 5); probe dùng chromium-1254 (Chrome for
  Testing 158.0.8127.18, kiểm `--version` OK — kiểm đường dẫn Chrome
  TRƯỚC smoke theo nợ 258; đường dẫn `chrome-linux64/chrome`). Video
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` còn
  (60.176.543 B).
- **File repo-1 đã tạo (trước S1, gate CLEAR):**
  `benchmarks/reverse261/audio-probe-261.mjs` (mới, 20:40Z — copy từ
  reverse260 + blanket sed; `node --check` OK; chỉ còn `mn=255` ×2
  (byte init, đúng); chromium-1254; pollStepMs 261; KHÔNG còn chuỗi
  "260"/"259"/"258" nào; 52 chuỗi "261");
  `apps/web/src/lib/reverseAudio261P3.test.ts` (mới, 20:40Z — copy từ
  test 260 + sed, 0 chuỗi "260"/"259").
  **`reverseAudio.ts` trong repo KHÔNG ĐỔI so với 260: md5
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255);
  `reverseAudioWiring.ts` md5 `af64718cf2e1b63fa6cc56ae701da7f0`
  (không đổi từ 254). Không có fix code mới ở 261 — fix (A) của 255
  vẫn đứng.**
- **Build 20:41:37–20:41:59Z: `npm run build` exit=0 (script build =
  `tsc && vite build` nên tsc 0 lỗi), vite built 22,09 s. Bundle duy
  nhất `index-kGV2iAMw.js` (md5 `ca7c2bf17554fec6459c0e052eff88ab`) —
  byte-identical với bundle O8 mà parent-260 đã kiểm (md5 ca7c2bf1)**
  (nguồn không đổi sau đợt 260). **VÀ bundle này LÀ bundle được đo:**
  smoke + driver đo HOÀN TOÀN trên kGV2iAMw (bundleBefore =
  bundleAfter ở cả 6 JSON — xem §13.3). dist/ mtime 20:41:59Z, md5
  không đổi lúc kiểm 21:38Z (P1 KHÔNG rebuild trong S1/D1).
- **Suite 20:42–20:44:38Z: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio261P3 9/9). **AB-NOFIX 20:44:58Z: PASS** — bản trước-fix
  tái hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1, pc+1,
  hlr+0; lần lặp 2 pc+0, hlr+1, pf+0; segOffset=30040, outsideBy=67.
- **Watcher (nợ (q)-260 ĐÃ ĐÓNG — APPEND):** khởi động 20:45:04Z
  (TRƯỚC driver, đúng lệ đứng). **Restart thử 20:49:44Z (xác minh
  APPEND):** kill watcher cũ (PID 41914), khởi động lại bằng
  `>>` append — log cũ 2 dòng 20:45:04Z CÒN NGUYÊN, 2 dòng mới
  (header restart + "watcher bat dau" 20:49:44Z) append sau; watcher
  mới chạy tiếp và quyết lúc 21:05:00Z. Nợ kit 261 ĐÃ ĐÓNG — từ nay
  watcher log append vĩnh viễn (không truncate khi khởi động lại).
- **Cửa DECODE thật 261:** S1 **[20:45:29Z, 20:49:08Z]** (smoke att1
  exit=0 — KHÔNG có cửa ABORTED ở 261, smoke lần đầu đã qua);
  G1 **[20:49:08Z, 20:49:18Z]** 10 s (ngắn hơn 260: 24 s); D1
  **[20:49:18Z, 21:22:32Z]** (33m14s — ngắn hơn 260 do không có
  reboot giữa D1). Driver **5/5 OK att1** (long 20:54:52, a 21:04:55,
  b 21:11:12, c 21:16:14, d 21:22:31; marker GO 21:22:32Z). Không
  retry, không abortedW1. Marker S1 = +9m38s sau mở đợt, TRƯỚC mốc
  10 phút 20:45:51Z (22 s) — SỚM 22 s so với mốc 10 phút (xem §13.1:
  smoke log birth 20:45:29Z, ngay sau AB-NOFIX xong 20:44:58Z; tiền lệ
  260: S1 +9m36s, SỚM 24 s).
- **(A) cơ chế 261: 0 MẪU Ở MỌI PASS — (A) ĐẠT** — xem §1, §10.7,
  §13.1. Lần thứ ba liên tiếp (A) về 0 (259: 0 mẫu; 260: 0 mẫu; 261:
  0 mẫu). Đề xuất chuỗi (A) 2 → 3. Parent quyết FINAL ở §14.2-261.
- **Tải máy đợt này — BẬN HƠN HẲN 260:** loadPreClick long 7,31;
  load lúc driver bắt đầu 5,92; load1 trong cửa sổ decode đầu smoke
  lên 10,64 (mean 8,91); decode đầu long 11.178 ms (260: 3.807 ms);
  decode đầu smoke 26.797 ms (flush 24.680 ms — chậm nhất kể từ khi
  đo smoke); flush ≥6 s ph1 25/43 (260: 0/32). Dù máy bận, (A) vẫn
  về 0 và J live 0 trượt — tải hệ thống KHÔNG phải yếu tố quyết định
  (A) (nhất quán với kết luận 258/259/260).
- **Gate kiểm trước mọi lần ghi:** 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round261-t4/W1-ACTIVE,
  hidden_files/DECODE-MEASURING, round261-t4/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — đều absent lúc kiểm (gate CLEAR lúc
  20:40Z trước khi ghi repo, 20:41Z trước build, 20:42Z trước suite,
  20:44Z trước AB-NOFIX, 20:45Z trước smoke, 20:49Z trước driver,
  21:23Z trước phân tích, 21:32Z trước quét DECODE, 21:42Z trước khi
  ghi LIMITS). **KHÔNG có episode BLOCKED nào đợt này** (khác 260:
  T4 mở W1 18:26–18:40Z). Phân tích chạy 21:23:31–21:31:43Z, không bị
  W1 ngắt giữa chừng (0 lần chạy lại; analysis261.log sạch).

## §1. Verdict — ĐO MỚI 261 (parent quyết FINAL ở §14.2-261)

- **(A) ĐẠT — 0 MẪU RMS=0 Ở MỌI PASS, 0 CHUỖI ≥3, CHUỖI 2 → 3 (ĐỀ
  XUẤT):** RMS=0 (A) sau tiếng đầu (pha 1): long **0**, a **0**, b **0**,
  c **0**, d **0**, smoke **0**; 0 chuỗi ≥3 ở mọi pass. Lần thứ ba
  liên tiếp (A) về 0 (259: 0 mẫu; 260: 0 mẫu; 261: 0 mẫu). Khoang đói
  lớn nhất driver 2.595,1 ms (long, TRƯỚC tiếng đầu — xem §13.1);
  khoang đói lớn nhất SAU tiếng đầu 1.100,1 ms (c); ctxT jump lớn
  nhất ph1 1,425 s (long, TRƯỚC tiếng đầu) / 0,781 s sau tiếng đầu
  (c). Có khoang đói + playhead đóng băng ở vùng hold ph 290,533 ở
  mọi pass nhưng KHÔNG thành mẫu RMS=0 — điểm phân biệt đứng vững
  đợt thứ 3. Đề xuất chuỗi (A) **2 → 3**.
  **Parent quyết ở §14.2-261.** Chi tiết đầy đủ ở §10.7 + §13.1.
- **Sampler v2 CHẠY — LẦN ĐẦU KỂ TỪ 256:** early-rate long+a **14/21
  = 66,7% > 15%** (long 14/15 + a 0/6 flush ≥6 s) → QUYẾT CHẠY
  (luật (f)-221). Watcher khởi động 20:45:04Z (TRƯỚC driver) —
  restart thử 20:49:44Z (xác minh APPEND, xem §0); quyết lúc
  21:05:00Z (5 s sau "normal-a OK" 21:04:55Z) trên CÙNG JSON long+a,
  CÙNG phép tính mà watcher chạy. Cờ `SAMPLER261-ON` tồn tại (tạo
  21:05:01Z); sampler chạy cho b/c/d — 3 file conc261-b/c/d.log
  (mỗi file 48 mẫu). Đề xuất chuỗi sampler BẬT **0 → 1** (đứt từ
  257; 258/259/260 đều đứt). Xem §10.4.
- **BUNDLE — KHÔNG CÒN CAVEAT:** driver 261 đo HOÀN TOÀN trên bundle
  **frame-2 `index-kGV2iAMw.js` (md5 `ca7c2bf1`)** — bundle O8 mà
  parent-260 đã kiểm (dist thật apps/web/dist/). Cả 6 JSON
  bundleBefore = bundleAfter = `["index-kGV2iAMw.js"]`; smoke cũng
  đo trên 1 bundle duy nhất — phép đo đồng nhất nội bộ VÀ đúng
  bundle giao. P1 KHÔNG rebuild dist trong S1/D1 (dist mtime
  20:41:59Z, md5 không đổi lúc kiểm 21:38Z).
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **1.779** /
  smoke 153; loopAheadAdopted driver **493** / smoke 42;
  holdLoopRestart driver **0** (260: 0) / smoke 0. playOk Δ toàn-pass
  driver **1.286** / smoke 111; pha-1-only driver **907** / smoke 40.
  playFalse 0 mọi pass driver/pha (smoke ph2 có 1 hit — xem §10.7).
  Tổng "lần nối đoạn" = playOk + Adopted = 1.286 + 493 = 1.779
  (driver) — cùng bậc với 2.000 ở 260 (ít hơn do records ít hơn:
  24.296 vs 35.485 — xem §10.1).
- **Decode/flush:** decode đầu long 11.178 ms, a 4.545 ms, b 3.917 ms,
  c 4.116 ms, d 4.085 ms, smoke 26.797 ms (flush 24.680 ms); J live
  ph1 38/38, 0 trượt; **flush ≥6 s ph1 25/43, mọi pha 32/59** (260:
  0/32, 0/48 — TỆ HƠN NHIỀU, do máy bận); drift S2 TỆ HƠN (xem §10.9).
- **Smoke 261 (S1 thật [20:45:29Z, 20:49:08Z], exit=0 — đo trên 1
  bundle duy nhất kGV2iAMw, boot 229):** records 2.101 (ph1 834 +
  ph2 1.267); sounding 465, RMS 0,1833–0,3228 (median sounding
  0,3143); playOk Δ toàn-pass 111 / pha-1-only 40; playClamped 0 ph1
  / 2 ph2 Δ2; playFalse 0 ph1 / 1 ph2 (hit idx 460, ph 300,3 —
  smoke, ngoài driver); pfr 0; decode đầu 26.797 ms (flush 24.680 ms
  — chậm nhất kể từ khi đo smoke; loadPreClick 3,55; load1 trong cửa
  sổ decode đầu mean 8,91 max 10,64); LOADTRACE n=328 (261 ms/mẫu),
  loadPreClick 3,55; rebuild ph1 n=1 max 13.917 ms; demux max ph1
  1.520 ms (first) / rebuild 1.512 ms; THO FROZEN med 0,348.
  G1 10 s (20:49:08–20:49:18Z).
- **Suite 261: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio261P3 9/9 PASS; tsc 0 lỗi). **AB-NOFIX: PASS** (xem §0).
- **Driver 261 (D1 [20:49:18Z, 21:22:32Z], 33m14s — ngắn hơn 260 do
  không có reboot giữa D1): 5/5 OK att1** (long 20:54:52, a 21:04:55,
  b 21:11:12, c 21:16:14, d 21:22:31; marker GO 21:22:32Z). Không
  retry, không abortedW1. BOOT_NUM=229; 6/6 JSON driver+smoke có
  `boot.num = 229` (bootId `4ec0d965-…`, btime 1796762024).
- **Records tổng 261: 26.397** (driver 24.296 + smoke 2.101) — đếm
  `len(records)` TRỰC TIẾP từ JSON gốc (long 5.492 / a 4.715 / b
  4.748 / c 4.621 / d 4.720 = 24.296; smoke 2.101). **Ít hơn 260
  (37.928) do máy bận: sample interval median ~19 ms nhưng n>100 ms
  cao (long 381) nên tổng mẫu ít hơn.** **playFalse 0** mọi pass/pha
  driver. playOk Δ toàn-pass driver **1.286** / smoke **111**;
  pha-1-only driver **907** / smoke **40** (xem §11 về 2 định nghĩa
  + loopAheadAdopted làm số loop mới).
- **J live ph1: 38/38, 0 trượt** (long 14, a 5, b 6, c 7, d 6) — xem
  §10.1. Lần đầu J live ph1 vượt 28 (long 14 rebuild thay vì 7–8).
- **J15: 0/1.519, biên 0,318 s KHÔNG ĐỔI (lần thứ 26)**; J15>15 s: 626
  (260: 594, +32); phân biệt thật 6 (GIỮ); J12>12 s: 775 (260: 739,
  +36); phân biệt thật **25 → 26 (MỚI: 261-long #5, decode 13,782 s)**
  — xem §10.2.
- **N11b: +2 điểm mới** (a 4,545 / d 4,085 — cả 2 đều
  loadPreClick < 1,2 nhưng decode CHẬM hơn hẳn các điểm cũ);
  **n 78 → 80; median 2,333 → 2,359 s; mean 3,005 → 3,038 s; ĐẠT
  72/80** — xem §10.3.
- **Re-decode [270,300]: 4/5 nhanh hơn** (long −3.363; a −830; b −430;
  d −267; **c +1.116 CHẬM HƠN**); **lũy kế 160/210 → 164/215** — xem
  §10.8.
- **RMS=0 (A): 0 mẫu — ĐẠT** (xem trên); PFR: **0/339** (lũy kế 333 + 6).
- **Clamp: 25 bước driver, Δ28 — 25 (iii) + 0 (i) + 0 KHAC** (band
  [300,1,300,6] giữ từ 253; quy ước toàn-pass như 260); smoke 2 bước
  Δ2 (2 (iii) + 0 KHAC). Ph1-only: driver 17 bước, Δ17; smoke 0
  bước, Δ0. replay ph≤270,6 (sự kiện clamp): driver 0, smoke 0 → 0.
  **Clamp (i) = 0 — giữ 0 đợt thứ 2 liên tiếp** — xem §10.6.
- **Flush ≥6 s: ph1 25/43, mọi pha 32/59** — xem §10.5.
- **Demux >900 ms: 5 sự kiện mới** (long first 1.591 ms, long rebuild
  #3 1.092 ms, #6 1.196 ms, #9 943 ms, c rebuild #3 990 ms) → **pool 71 → 76** — xem §10.8.
- **Sampler v2: CHẠY (b/c/d)** (early-rate 14/21 = 66,7% > 15%; xem
  §10.4 — watcher chạy ĐÚNG LÚC + APPEND đã xác minh). Chuỗi sampler
  BẬT đề xuất **0 → 1** (bật lại lần đầu kể từ 256). Parent quyết
  ở §14.2-261.
- **Drift S2: 118 cụm / 894 thô / 875 lọc — TỆ HƠN NHIỀU** (260:
  68/683/682) — đề xuất chuỗi cải thiện **GIỮ 0** (đã đứt ở 260, nay
  vẫn 0); lag filter bỏ 19 mẫu over-bar (long 12, b 2, c 2, d 3, a 0)
  (xem §10.9).
- **Quét DECODE cửa S1/G1/D1 261: xem §13** — S1: 31 file (P3 3 +
  28 ngoài P3: T56 13 + P1 8 + T5 4 + T7 1 + P2 2 — chi tiết §13.2);
  G1: 4 file (toàn P3); D1: 17 file (toàn P3 — 0 file ngoài P3).
  Đề xuất DECODE 261 (parent phán): **121 → 126 (5 F — 5 nhóm có
  file trong S1: T7, T5, P1, T56, P2; D1 0 nhóm mới; G1 0 F theo
  tiền lệ)**.

## PHẦN A — ĐO MỚI 261 (phân tích 21:23:31Z, script kit 261 trên JSON gốc)

### §10.1 J live 261 — 38/38, 0 trượt (long 14 rebuild — kỷ lục)

- long: ph1 rebuild n=14, 0 trượt, max 13.782 s, first 11.178 s.
- a: n=5, 0 trượt, max 6.506 s, first 4.545 s.
- b: n=6, 0 trượt, max 8.817 s, first 3.917 s.
- c: n=7, 0 trượt, max 11.242 s, first 4.116 s.
- d: n=6, 0 trượt, max 9.724 s, first 4.085 s.
- Smoke: ph1 n=1, max 13.917 s (không tính vào 38 driver).
- **TỔNG J live ph1 driver: 38 rebuild, 0 trượt** (260: 27 — long
  đợt này tới 14 rebuild thay vì 7; a/b/c/d 5–7). Biên hẹp nhất ph1:
  long 11,218 s (rebuild #5 decode 13.782 s, preload 25 s); a
  8,494 s (rebuild #1 decode 6.506 s, preload 15 s); b 8,194 s
  (rebuild #1 decode 6.806 s, preload 15 s); c 7,173 s (rebuild #4
  decode 11.242 s, preload 18.415 s); d 8,327 s (rebuild #1 decode
  6.673 s, preload 15 s).
  Decode đầu long 11.178 ms CHẬM GẤP ~3 LẦN 260 (3.807 ms);
  a/b/c/d trong 3.917–4.545 ms (260: 1.690–2.275 ms); vẫn 0 trượt
  — J live chịu được cả tải nặng; NHƯNG biên hẹp nhất c chỉ còn
  7,17 s (260: hẹp nhất 10,10 s) — preload 15 s vẫn đủ rộng, nhưng
  biên đang thu hẹp khi máy bận; theo dõi ở 262 (nếu decode đầu
  vượt ~13 s ở preload 15 s thì trượt đầu tiên có thể xuất hiện).

### §10.2 J15 / J12 261 — 0/1.519, biên 0,318 s KHÔNG ĐỔI (lần thứ 26); J12 phân biệt thật 25 → 26 (MỚI)

- Pool: 250 file, 1.519 rebuild (+38 mới so với 1.481 đợt 260, 0 MISS
  mới — cả 38 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.519; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 26. J15>15 s: 626 (260: 594, +32); phân biệt thật
  6 (260: 6, GIỮ) — 6 case cũ: 209-long #2/#3/#6/#7, 226-c #7,
  252-long #1; không có case mới nào.
- J12>12 s: 775 (260: 739, +36); phân biệt thật **25 → 26 (MỚI)** —
  case mới: **261-long #5: decode 13,782 s** (hist max 11,914 s;
  J12 preload 16,604 s — đủ nhưng decode sau vẫn > 12 s). Đây là
  case J12 phân biệt thật đầu tiên kể từ 256-long #10.
- Vọt >2×: 89 cặp toàn pool; mới đợt 261: **2 cặp** (b #6 2,03×:
  3,353 → 6,803 s; d #5 2,02×: 2,784 → 5,614 s). Không có cặp nào
  >3× mới (>3× toàn pool: 7 cặp).
- Drule: D12 trượt 3/1.519 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.519; D18 trượt 0/1.519; K5/K6/K7
  trượt 0/1.519 (kích hoạt nhanh-3× K6 88,1% / K7 81,4%). K8 trượt
  11/1.519 — 0 mới (mới nhất vẫn 255-b #1); K8 là luật yếu hơn, chỉ
  ghi nhận, không đổi verdict.

### §10.3 N11b 261 — +2 điểm mới (CHẬM), n 78 → 80

- long: decode-đầu 11.178 ms, loadPreClick 7,31 → KHÔNG eligible
  (tham chiếu).
- a: decode-đầu 4.545 ms, loadPreClick 0,17 → **TÍNH** (< 1,2).
- b: decode-đầu 3.917 ms, loadPreClick 1,35 → KHÔNG tính (> 1,2).
- c: decode-đầu 4.116 ms, loadPreClick 2,63 → KHÔNG tính (> 1,2).
- d: decode-đầu 4.085 ms, loadPreClick 0,49 → **TÍNH**.
- **n 78 → 80; median 2,333 → 2,359 s; mean 3,005 → 3,038 s;
  ĐẠT 72/80.** Base list trong final262.py GIỮ list n=80 này (2
  điểm mới a 4,545 / d 4,085 — kiểm median 2,359 / mean 3,038 KHỚP
  §10.3-261 trước khi chạy). Cả 2 điểm mới đều CHẬM (4,1–4,5 s, cao
  hơn median) nên median/mean đều NHÍCH LÊN — lần đầu N11b xấu đi
  kể từ khi đo (các đợt trước điểm mới đều nhanh, kéo median xuống).

### §10.4 Sampler v2 261 — CHẠY (b/c/d) — early-rate 14/21 = 66,7% > 15%

- Early-rate long+a: long 14/15 + a 0/6 = **14/21 = 66,7% > 15% →
  QUYẾT CHẠY** sampler v2 cho b/c/d (luật (f)-221). Watcher khởi
  động 20:45:04Z (TRƯỚC driver) — restart thử 20:49:44Z (xác minh
  APPEND, nợ kit ĐÃ ĐÓNG); quyết lúc 21:05:00Z, 5 s sau "normal-a
  OK" 21:04:55Z, trên cùng JSON long+a (xem `early-rate261.log`).
  **Nợ (q)-260 ĐÃ ĐÓNG:** watcher log APPEND — log cũ còn nguyên
  sau restart (xem §0).
  Cờ `SAMPLER261-ON` tồn tại (tạo 21:05:01Z); 3 file conc261-b/c/d.log
  (mỗi file 48 mẫu sampler).
- **`concurrency261.py` CÓ trong kit 261** (compile OK, đã kiểm bằng
  `comm` 27/27 trước khi chạy — xem §0). **KHÔNG tự sửa luật sampler
  (f)-221.**
- Decode 261 có **59 sự kiện decode** (ph1 43 + ph2 16), trong đó
  **31 sự kiện có số liệu sampler** (b/c/d — long/a không có vì
  sampler chưa bật lúc đó; a ph2 2 sự kiện không có số liệu vì
  chromeCpu=None). Pearson (n=31): flush~chromeCpu **r=+0,164**;
  flush~nodeCpu r=+0,096; flush~iowait r=+0,229; flush~steal
  r=−0,001; flush~busy r=+0,185; flush~dstate r=−0,121;
  flush~disk-await r=−0,296; flush~disk-util r=−0,007. Tương quan
  yếu — flush chậm đợt này KHÔNG giải thích được bằng CPU/iowait/
  disk của sampler (nhất quán với kết luận pool: tải load1 mới là
  yếu tố chính, xem §10.5).
- **Chuỗi sampler BẬT đề xuất 0 → 1** (bật lại lần đầu kể từ 256;
  257/258/259/260 đều đứt). Parent quyết ở §14.2-261. Kit 262 giữ
  `concurrency262.py` + kiểm `comm` + **KHỞI ĐỘNG watcher trước
  driver** (lệ đứng).

### §10.5 Flush 261 — 25/43 ph1, 32/59 mọi pha (TỆ HƠN NHIỀU)

- Flush ≥6 s ph1: long 14/15, a 0/6, b 3/7, c 5/8, d 3/7 → **25/43**
  (mọi pha 32/59). Flush chậm nhất đợt: long rebuild #5 flush
  12.918 ms (decode 13.782 ms); smoke first flush 24.680 ms
  (decode 26.797 ms — ngoài driver). Decode đầu chậm nhất driver
  11.178 ms (long); decode ph1 chậm nhất 13.782 ms (long #5).
- Pool flush (208–261): lần đầu (cold) n=227 med 2.379 ms mean 3.076 ms
  max 17.898 ms; rebuild n=1.435 med 3.218 ms mean 4.234 ms max
  16.669 ms; re-decode ph2 n=222 med 1.904 ms mean 2.493 ms max
  11.486 ms; tất cả ph1 n=1.662 med 3.098 ms mean 4.076 ms max
  17.898 ms. flush/tổng decode: med 0,85 mean 0,84 (n=2.409).
- Tương quan: flush~load1mean r=+0,199; flush~cpumean r=+0,385 (n=2.409)
  — tương tự 257/258/259/260 (+0,192/+0,199/+0,204/+0,199 /
  +0,383); tải CPU vẫn giải thích một phần flush chậm trong pool.
  Theo load1: [0,1) med 2.289 ms (n=404); [1,2) med 2.892 ms
  (n=315); [2,5) med 2.503 ms (n=1.047); [5,8) med 3.590 ms
  (n=557); [8,100) med 5.107 ms (n=86) — các số này từ
  flush-pool261-out.txt (pool 245 file).
- Lưu ý pool: flush-pool261.py đếm 245 file (260: 240 — +5 file JSON
  đợt 260 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235).

### §10.6 Clamp / playFalse 261 — 25 bước driver, 0 (i); 0 KHAC

- Theo pass (clamp-scan261, band (iii) [300,1,300,6] giữ từ 253; quy ước
  toàn-pass như 260): a 9 bước (Δ11), b 5 bước (Δ5), c 2 bước (Δ2),
  d 6 bước (Δ7), long 3 bước (Δ3), smoke 2 bước (Δ2).
  **Tổng driver 25 bước, Δ28; tổng cả smoke 27 bước, Δ30.** Probe
  KET LUAN Δs khớp clamp-scan Δs từng pass (playClamped toàn-pass:
  a 11 / b 5 / c 2 / d 7 / long 3 / smoke 2). Các bước dpc=+2: a
  ph1 idx 227/228; d ph1 idx 221 — Δ − bước khớp từng pass.
- Ph1-only (so sánh cùng phạm vi với (A)/J live): driver **17 bước,
  Δ17** (a 5/Δ7, b 5/Δ5, c 1/Δ1, d 3/Δ4, long 0/Δ0); smoke ph1 0
  bước, Δ0. Analyze counters Δ playClamped ph1 khớp clamp-scan ph1
  Δ từng pass (long 0 / a 7 / b 5 / c 1 / d 4 / smoke 0).
- Phân loại 25 sự kiện driver: **25 mép trên (iii) + 0 KHAC + 0 mép
  dưới (i)**. Smoke: 2 (iii) + 0 KHAC. playFalse 0 mọi pass/pha
  driver; smoke ph2 có 1 hit (idx 460, ph 300,3 — xem §10.7);
  replay ph≤270,6 (sự kiện clamp): **driver 0**, smoke 0 → **0**.
- **Clamp (i) = 0 — giữ 0 đợt thứ 2 liên tiếp** (259 có 1 ở ph2;
  260/261 đều 0).

### §10.7 RMS=0 (A) / PFR 261 — 0 mẫu — ĐẠT (chuỗi 2 → 3 đề xuất)

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **0** mẫu, b **0**
  mẫu, c **0** mẫu, d **0** mẫu, smoke **0** mẫu; 0 chuỗi ≥3 ở mọi
  pass. Tiếng đầu: long idx 307, a idx 189, b idx 163, c idx 169,
  d idx 193, smoke idx 369 (mẫu RMS=0 TRƯỚC tiếng đầu — nội dung
  chưa phát, không tính theo lệ (A)).
- **ĐẠT — đề xuất chuỗi (A) 2 → 3.** Parent quyết ở §14.2-261. Cơ chế
  xem §13.1: khoang đói lớn nhất SAU tiếng đầu 1.100,1 ms (c) +
  đóng băng ở vùng hold ph 290,533 ở mọi pass nhưng các mẫu trong
  khoang đều sounding (rms ~0,31) nên không thành mẫu RMS=0.
- PFR: 0 record pfr cả 6 pass → **0/339** (lũy kế 333 + 6). **Lệ PFR
  pha-1-only GIỮ.**
- **Smoke ph2 playFalse = 1 (hit idx 460, t 97.139,8 ms, ctxT 47,47,
  ph 300,3, rms 0,3094):** chỉ ở smoke (40 s, ngoài driver), ph2 —
  KHÔNG ảnh hưởng verdict driver (playFalse driver = 0). Ghi nhận
  để P4 đối chiếu: đây là playFalse đầu tiên kể từ hit 241 (bản
  trước-fix) — nhưng là smoke ph2, không phải driver ph1.

### §10.8 Re-decode / demux 261

- Re-decode [270,300]: long **−3.363 ms NHANH HƠN** (lần 1 decode
  11.178 ms / flush 9.296 ms vs lần 2 decode 7.815 ms / flush 6.819 ms);
  a **−830 ms** (4.545 → 3.715); b **−430 ms** (3.917 → 3.487);
  c **+1.116 ms CHẬM HƠN** (4.116 → 5.232 — đảo chiều sau 5 lần
  nhanh liên tiếp); d **−267 ms** (4.085 → 3.818); smoke −17.173 ms
  NHANH HƠN (26.797 → 9.624; không tính vào 5 pass chính — smoke đo
  40 s). **4/5 nhanh hơn; lũy kế 160/210 → 164/215.** long nhanh
  hơn lần thứ 4 liên tiếp.
- Demux >900 ms — **5 sự kiện mới** trong JSON 261: pass long
  first 1.591 ms, long rebuild #3 1.092 ms, long rebuild #6 1.196 ms,
  long rebuild #9 943 ms; pass c rebuild #3 990 ms. **Pool demux>900 ms driver: 71 → 76** (chỉ tính
  driver; smoke ngoài pool theo thiết kế từ đầu — smoke demux max
  ph1 1.520 ms ở first, không tính).

### §10.9 Drift S2 261 — TỆ HƠN NHIỀU (118 / 894 / 875), ĐỀ XUẤT CHUỖI GIỮ 0

- Cụm: long 40, a 6, b 30, c 14, d 28 → **118** (260: 68, +50).
- Over-bar thô: long 233, a 63, b 307, c 76, d 215 → **894** (260:
  683, +211).
- Kept/lọc: long 221, a 63, b 305, c 74, d 212 → **875** (260: 682,
  +193; bộ lọc lag bỏ 19 mẫu over-bar đợt này — long 12, b 2, c 2,
  d 3, a 0; tổng mẫu lag 167: long 101, a 16, b 15, c 16, d 19).
- **Bộ ba trên tính lại độc lập bằng python theo đúng luật dive
  (wrapDrift, lag-filter) trên JSON gốc — KHỚP số dive từng pass**
  (cụm = số CUM trong dive log; kept = `nOverBar` trong clusters JSON;
  thô = over-bar trước khi lọc lag). "S2 kept" trong dive log (số mẫu
  sau lọc S2: long 3.783 / a 2.776 / b 2.882 / c 2.849 / d 2.903) là số KHÁC —
  tổng mẫu phân tích, không phải số over-bar sau lọc.
- THO med/p90/max (analyze FROZEN/MOVING): long FROZEN 0,219/0,470/
  1,793, MOVING 0,074/0,185/1,793; a FROZEN 0,222/0,415/0,859, MOVING
  0,085/0,167/0,826; b FROZEN 0,333/0,530/0,926, MOVING 0,096/0,178/
  0,811; c FROZEN 0,233/0,463/0,893, MOVING 0,081/0,148/0,811; d
  FROZEN 0,322/0,530/0,744, MOVING 0,081/0,178/1,381; smoke FROZEN
  0,348/0,519/0,596, MOVING 0,081/0,259/0,659.
- Sample interval max: long 2.595,1 ms, a 587,5 ms, b 903,4 ms,
  c 1.100,1 ms, d 792,9 ms; n>100 ms: long 381, a 78, b 86, c 86,
  d 89; smoke max 3.689,8 ms, n>100 ms 173.
- TICK DROUGHT: analyze báo "drought ctxT >= 300 ms: 0 khoang" ở
  MỌI pass — đợt này đối chiếu thêm sample-interval max
  (2.595,1 ms) + ctxT jump max (1,425 s) cho thấy CÓ khoang đói ghi
  (xem §13.1). Bài học đứng: khi đọc "drought 0 khoang", phải đối
  chiếu thêm sample-interval max và ctxT jump — 0 khoang drought
  KHÔNG có nghĩa là không có khoang đói ghi.
- Drift TỆ HƠN NHIỀU sau 1 đợt đã tệ (252: 111/633/624 → 253:
  68/436/431 → 254: 39/236/235 → 255: 102/684/675 → 256: 128/964/947 →
  257: **71/554/552** → 258: **74/676/676** → 259: **64/488/486** →
  260: **68/683/682** → 261: **118/894/875**).
  **Nguyên nhân dẫn đầu: máy bận hơn hẳn trong D1** (loadPreClick
  long 7,31; load1 trong cửa sổ decode đầu smoke lên 10,64; decode
  đầu long 11.178 ms; flush ≥6 s 25/43 ph1) **+ pass b/d** (thô 307/
  215 — cao nhất/nhì; b có 30 cụm). Pass a yên nhất (loadPreClick
  0,17) có thô thấp nhất (63) và chỉ 6 cụm. Drift và (A) tách nhau
  đợt này (drift tệ hơn nhiều trong khi (A) vẫn 0 mẫu) — nhất quán
  với kết luận 258/259/260: drift xấu không đủ để tạo mẫu RMS=0 nếu
  playhead không đóng băng đúng cách (xem §13.1). Đề xuất: chuỗi
  cải thiện drift **GIỮ 0** (đã đứt ở 260, nay vẫn 0 — đợt thứ 2
  liên tiếp không cải thiện). Parent quyết ở §14.2-261.

## §11. Đối chiếu P3↔P4 đợt 260 — NỢ ĐÃ ĐÓNG CẢ HAI PHÍA; SỐ 261 CHO P4-261 ĐỐI CHIẾU

- **P4-260 ĐÃ NỘP** (`docs/PHASE9_ROUND260_P4_LIMITS.md`) và **đối chiếu
  17/17 mục đợt 260, KHỚP P3-260 TỪNG SỐ** (theo brief P3-261 — P3-261
  không kiểm lại, chỉ ghi nhận nợ đã đóng). **Nợ đối chiếu 17/17
  ĐÃ ĐÓNG cả hai phía — không còn nợ nào từ 260.**
- **Quirk recCount đợt 261 (ghi để P4 đối chiếu):** long 5.491 = len−1;
  a 4.714 = len−1; b 4.748 = len; c 4.620 = len−1; d 4.720 = len;
  smoke 2.100 = len−1 (khác 260: 260 có b = len−1 và c/d/long = len−1
  trừ b; đợt này b/d = len).
- **Nợ mới cho 262:** P4-261 đối chiếu 17/17 mục đợt 261 — P3-261 đã
  ghi số của mình ở §1/§10 để đối chiếu sau, không phán thay (số 261:
  records driver 24.296 / smoke 2.101; playOk toàn-pass driver 1.286 /
  smoke 111; ph1-only 907 / 40; Scheduled 1.779 / 153; Adopted 493 /
  42; holdLoopRestart 0 / 0; clamp driver 25 bước Δ28 / smoke 2 bước
  Δ2; (A) 0 mẫu; playFalse 0 driver / 1 smoke ph2; PFR 0/339).

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 261: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 261: smoke 261 đo trên 1 bundle duy nhất (kGV2iAMw cả
  before/after — khác smoke 251/258 đo trên 2 bundle) nên các số smoke
  261 đồng nhất nội bộ; smoke 261 vẫn ngoài pool driver theo thiết kế
  (như mọi đợt) — các số smoke 261 chỉ là tham chiếu, không dùng cho
  pool. **Lưu ý thêm:** smoke 261 đo trên boot 229, driver 261 cũng đo
  trên boot 229 (không có reboot giữa đợt — khác 260: smoke boot 226,
  driver boot 227).

## §13. (A) 261 + cửa DECODE S1/G1/D1 261 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 261 — marker SỚM 22 s (ghi nhận), RMS=0 (A) 0 mẫu: khoang đói lớn nhất TRƯỚC tiếng đầu; đóng băng ở vùng hold nhưng mẫu trong khoang đều sounding

- Marker DECODE đầu (smoke S1) 20:45:29Z = +9m38s sau mở đợt, TRƯỚC mốc
  10 phút (20:45:51Z) 22 s — SỚM 22 s. (260: +9m36s, SỚM 24 s;
  259: +9m54s, SỚM 6 s; 258: +10m39s, SAU mốc 39 s.) Nguyên nhân:
  AB-NOFIX xong 20:44:58Z, smoke khởi động ngay 20:45:29Z không chờ
  qua mốc 10 phút — P3-261 không cố tình chạy sớm (slot (A)
  20:35:51–20:45:51Z là slot "tránh tải nặng", không phải luật cấm đo
  trước 10 phút; marker S1 vẫn nằm trong slot). Ghi nhận để parent
  biết; không ảnh hưởng verdict (smoke + driver đều exit=0, không
  abortedW1).
  Cửa 261: S1 [20:45:29Z, 20:49:08Z] (smoke att1 exit=0 — không có
  cửa ABORTED), G1 10 s [20:49:08Z, 20:49:18Z], D1 [20:49:18Z,
  21:22:32Z] (5/5 OK att1). Cửa thật trên đây lấy bằng marker thật
  trên đĩa (smoke log + driver log), không theo giờ ước tính.
  **D1 KHÔNG bao gồm reboot nào** (khác 260: reboot #227 giữa D1).
- RMS=0 (A) 0 mẫu ở mọi pass, 0 chuỗi ≥3 (xem §10.7) → (A) ĐẠT; đề
  xuất chuỗi (A) 2 → 3 (lần thứ 3 liên tiếp về 0). Parent quyết ở
  §14.2-261.
- **Cơ chế — đối chứng với 256/257/258/259/260 (kiểm trực tiếp trên JSON gốc):**
  - Khoang đói lớn nhất driver 261 là 2.595,1 ms (long; a 587,5 ms,
    b 903,4 ms, c 1.100,1 ms, d 792,9 ms) — LỚN NHẤT kể từ khi đo
    (260: 1.187,5 ms; 259: 788,7 ms; 258: 1.033,8 ms). Smoke
    3.689,8 ms ở ph 300,4 đầu pass.
  - ctxT jump lớn nhất ph1: long 1,425 s (ph 300,53), a 0,482 s,
    b 0,618 s, c 0,781 s (ph 270,53), d 0,763 s (ph 292,93), smoke
    1,887 s ở ph 300,4 (đầu pass).
  - **Khoang đói lớn nhất (long) nằm TRƯỚC tiếng đầu:** pass long
    idx 30→31: t 16.791,6 → 19.386,7 ms (khoang 2.595,1 ms), ctxT
    4,725 → 6,150 (+1,425 s), ph ĐÓNG BĂNG ở 300,5333 — nhưng các
    mẫu idx 28–35 đều rms=0, peakHz=775 (nội dung CHƯA PHÁT, tiếng
    đầu long ở idx 307) nên khoang này KHÔNG tính theo lệ (A).
    Đây là khoang đói dài nhất từng đo nhưng nằm ngoài phạm vi (A).
  - **Vùng hold ph 290,533 (theo dõi theo (q)-260):** mọi pass đều
    có mẫu ở ph 290,5–290,6 (long 97, a 96, b 164, c 192, d 235 mẫu)
    với rms ~0,31–0,33 (sounding) — KHÔNG có mẫu nào rms=0 trong
    vùng này. Pass d (260: đóng băng ở 290,533 với khoang 623,4 ms)
    đợt này có khoang đói lớn nhất 792,9 ms ở ph 292,93 (ctxT jump
    0,763 s, idx 372) nhưng các mẫu quanh đó vẫn sounding.
    **Điểm phân biệt (đứng vững đợt thứ 3):** đóng băng ở vùng hold
    là điều kiện CẦN nhưng KHÔNG ĐỦ để khoang đói thành mẫu RMS=0 —
    cần thêm recorder đọc được rms=0 khi tỉnh dậy (như 256/257/258:
    1 mẫu). Đợt này điều kiện thứ hai không xảy ra ở bất kỳ pass
    nào, nên (A) về 0 lần thứ 3 liên tiếp.
- **KHÔNG phải chữ ký disconnect 254:** không playFalse driver,
  không segment cũ bị disconnect; fix bỏ `setTimeout` trong
  `playSegmentAt` vẫn tại chỗ — md5 `reverseAudio.ts`
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255, kiểm 21:38Z);
  unit G/H PASS trên code hiện tại (suite 148/148, xem §0). Nội dung
  audio gốc LOẠI TRỪ từ 254 vẫn đứng (ffmpeg: mean −9,9 dB mọi cửa
  sổ quanh các điểm lặng cũ).
- **Nguyên nhân — CẬP NHẬT so với 260:** tải hệ thống KHÔNG giải thích
  được (A) về 0 (như 260). Máy đợt này bận HƠN HẲN (loadPreClick long
  7,31; decode đầu long 11.178 ms; flush ≥6 s 25/43) và drift TỆ HƠN
  NHIỀU (118/894/875 vs 68/683/682) — nhưng (A) vẫn 0. Nhất quán
  với kết luận 258/259/260: độ dài khoang + vị trí đóng băng KHÔNG đủ,
  phải có thêm yếu tố recorder (trạng thái audio/segment khi tỉnh
  dậy). Chrome main-thread scheduling (GC / renderer work) vẫn là
  nghi phạm dẫn đầu cho khoang đói. Theo dõi ở 262: nếu (A) vẫn 0
  thì chuỗi 2 → 3 → 4; nếu (A) tái diễn ở ph 290,533 thì cần đo sâu
  hơn về GC/main-thread (bật Chrome tracing quanh slot (A)) hoặc
  xem xét đặc tính vùng hold (nội dung audio tại ph 290,5 s?).
- **Hạn chế của metric drought (ghi rõ để 262 không hiểu nhầm — bài học
  §13.1-256/257/258/259/260 vẫn đứng):** analyze báo "drought ctxT >= 300 ms: 0
  khoang" ở MỌI pass — đợt này đối chiếu thêm sample-interval max
  (2.595,1 ms) + ctxT jump max (1,425 s) cho thấy CÓ khoang đói ghi
  (khác 260: drought 0 khoang nhưng sample-interval max 1.187,5 ms +
  ctxT jump 0,580 s cũng đã có khoang). Bài học đứng:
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

### §13.2 Quét DECODE cửa S1/G1/D1 261 (P3-261 làm, 21:32:37Z —
quét đồng thời, 377.839 file: toàn hidden_files + repo-1 trừ
node_modules/.git; kết quả lưu `round261-p3/decode-scan261-out.txt`)

- **KHÔNG có cửa ABORTED ở 261** (smoke att1 exit=0, driver 5/5 att1
  — giống 260; không có reboot giữa đợt).
- **S1 [20:45:29Z, 20:49:08Z]: 31 file — P3 3 file (phép đo của chính
  mình) + 28 file ngoài P3: T56 13 + P1 8 + T5 4 + T7 1 + P2 2.**
  P3: smoke JSON (birth+mtime 20:48:10Z), smoke log (birth 20:45:29Z,
  mtime 20:49:08Z ở biên), smoke261-start.log (birth+mtime 20:45:29Z).
  T56: 13 file birth+mtime 20:45:29Z (check-fresh-261t56.py,
  diag-stall-261t56.sh, o8-driver-261t56.sh, replay-wallclock-261t56.py,
  selfcheck-postboot-261t56.sh, test-bootcheck-waiter-261t56.sh,
  test-fail-loud-261t56.sh, test-o8gate-glob-261t56.sh,
  test-waiter-glob-261t56.sh, run-webkit-261t56-5pha.sh,
  run-chromium-261t56.sh, run-webkit-261t56.sh) + build-kit-261t56.sh
  (mtime 20:46:42Z). P1: `round261-p1/run-C-rep2.log` (birth
  20:46:58Z, mtime 21:31:34Z) + `wait-decode261b.log` (birth 20:47:12Z,
  mtime 21:23:15Z) + `tests261.log` (birth+mtime 20:46:06–20:46:38Z)
  + `tmp-data/` 5 file (gen-gt253.py, gt-offsets-1080.json,
  gt-offsets-720.json, shaky1080.trf, shaky720.trf — birth+mtime
  20:46:53Z). T5: `t5-261-wait-gate.log` + `t5-261-wait-gate.out`
  (birth 20:46:14Z, mtime 21:25:15Z) + `PHASE9_ROUND261_T5_LIMITS-DRAFT.md`
  (birth 20:47:26Z, mtime 21:25:59Z) + `t5-261-wait-gate.sh`
  (birth+mtime 20:46:07Z). T7: `repo-1/docs/PHASE9_ROUND261_T7_LIMITS.md`
  (birth 20:45:57Z, mtime 21:23:56Z — file repo-1 duy nhất trong S1).
  P2: `wait261-p2.log` (mtime 20:45:44Z) + `wait261-p2.sh` (mtime
  20:46:01Z).
- **G1 [20:49:08Z, 20:49:18Z]: 4 file — toàn P3** (probe long log,
  driver-261.log, driver-261-start.log, smoke log mtime biên).
  **G1 0 F theo tiền lệ (254/255/258/259/260)** — và G1 đợt này
  toàn file P3 nên tổng F không đổi dù tính hay không tính G1.
- **D1 [20:49:18Z, 21:22:32Z]: 17 file — toàn P3, 0 file ngoài P3.**
  P3 (phép đo của chính mình): 5 JSON driver, 5 probe log,
  driver-261.log, driver-261-start.log, SAMPLER261-ON (21:05:01Z),
  conc261-b/c/d.log, early-rate261.log (mtime 21:05:01Z).
  **D1 thêm 0 nhóm mới so với S1** — lần đầu tiên D1 không có file
  ngoài P3 (các luồng khác chỉ ghi sau D1: T5 DRAFT mtime 21:25:59Z,
  T7 LIMITS mtime 21:23:56Z, P1 run-C-rep2 mtime 21:31:34Z — đều
  sau GO 21:22:32Z).
- **Đề xuất DECODE 261 (parent phán): 121 → 126 (5 F: 1 F mỗi nhóm có
  file trong S1 — T7, T5, P1, T56, P2; + 0 F nhóm MỚI trong D1; G1 0 F
  theo tiền lệ).** P3 KHÔNG gán số F — parent/T10 phán. (260:
  113 → 121, 8 F; 261 ít hơn 3 F: D1 đợt này 0 nhóm mới, và T8/T4/
  T9/T10/T56-D1 của 260 không có file trong S1/D1 đợt này — T8, T4,
  T9, T10 vắng mặt hoàn toàn trong mọi cửa theo quét.)
- **Caveat quét:** quét chạy 21:32:37Z, ~10 phút sau GO (21:22:32Z)
  — nhanh hơn 260 (~27 phút) nên ít rủi ro bỏ sót hơn; nhưng như bài
  học 258/259, file nào bị ghi rồi xóa/ghi đè trước khi quét chạy sẽ
  bị bỏ sót. Quét lần này stderr có 1 lỗi file biến mất giữa `find`
  và `stat` (P1 chrome-userdata `BrowserMetrics-6B1877AD-2DF04.pma`
  — file transient, không nằm trong cửa nào). P2/T7/T01/P4 vắng mặt
  hoàn toàn trong D1 vẫn chỉ là kết quả quét, parent/T10 đối chiếu
  thêm với LIMITS các luồng khi họ nộp.
- **repo-1: 1 file đổi trong S1 THEO QUÉT** — T7 LIMITS (birth
  20:45:57Z); 0 file trong G1/D1. P3 build dist 20:41:37Z TRƯỚC S1;
  không luồng nào rebuild dist trong S1/D1; JSON bundleBefore/After
  chứng minh KHÔNG có flip bundle trong S1/D1 (xem §13.3).
- **W1: P3 kiểm gate CLEAR trước mọi lần ghi repo-1/hidden_files
  trong đợt** (6 marker, xem §0 — không có episode BLOCKED nào đợt
  này). P3-261 KHÔNG quét W1 (thuộc T4) — chỉ ghi nhận cửa DECODE
  của mình.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round261-p3/` (probe/driver — bản thân phép đo)
  + file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (20:41–20:44Z);
  phân tích 261 chạy SAU D1 (21:23:31Z); quét DECODE chạy 21:32:37Z
  (gate CLEAR); LIMITS viết sau khi quét DECODE (21:42Z, gate CLEAR).
  **Không có marker stale nào đợt này** (không reboot giữa đợt).

### §13.3 Bundle cuối KHÔNG đổi trong đợt — dist build duy nhất 20:41:37Z (của P3, trước S1)

- **Build của P3 (20:41:37–20:41:59Z):** `index-kGV2iAMw.js` md5
  `ca7c2bf1` (byte-identical với bundle O8 parent-260 đã kiểm).
  Smoke bắt đầu 20:45:29Z trên bundle này (smoke JSON `bundleBefore
  = ["index-kGV2iAMw.js"]`, probe log 20:45:53Z "bundle=
  [\"index-kGV2iAMw.js\"]").
- **KHÔNG có flip bundle trong S1/D1:** cả 6 JSON bundleBefore =
  bundleAfter = `["index-kGV2iAMw.js"]` (kiểm từ JSON gốc) — phép đo
  driver + smoke đồng nhất nội bộ VÀ đúng bundle frame-2 mà parent
  đã quyết GIỮ (REVERT frame-2). Đây là đợt thứ 3 liên tiếp driver
  đo trên bundle giao (259 đo trên CRvYlVlt, 260 đo trên DJQzwyP8,
  261 đo trên kGV2iAMw — cùng là bundle frame-2 cuối, chỉ khác hash
  do rebuild).
- **P1 KHÔNG rebuild dist trong đợt 261** (tính tới lúc P3 kiểm
  21:38Z): dist/ mtime 20:41:59Z, md5 `ca7c2bf1…` không đổi;
  index.html trỏ đúng bundle này. **Không có caveat boot:** smoke và
  driver đều đo trên boot 229 (khác 260: smoke boot 226, driver boot
  227).
- **Bài học đứng 258 vẫn giá trị:** khi một luồng khác rebuild dist
  trong đợt, quét DECODE chạy muộn sẽ bỏ sót — đợt này P3 đã chụp
  `stat` dist TRƯỚC S1 (20:41Z) + ghi nhận bundleBefore/After
  trong JSON làm bằng chứng (đúng bài học §13.3-258/259/260).

## §14. Kit 261 + batch/stage

- Copy kit 260→261 bằng sed; 6 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check + `comm` 27/27 trừ đúng 5 bẫy (xem §0).
  Poll interval probe: 261 ms (sed-drift theo số đợt; nhất quán nội
  bộ). Kiểm LẠI sau reboot: KHÔNG CẦN (không có reboot giữa đợt).
- **ĐÃ SỬA — watcher log APPEND (nợ (q)-260 ĐÃ ĐÓNG):** P3-261 sửa
  `early-rate-watcher261.sh` (bỏ truncate `: > "$LOG"`, thay bằng
  append header) + khởi động watcher bằng `>>` (nohup out cũng
  append); xác minh bằng restart thử 20:49:44Z: log cũ 2 dòng
  20:45:04Z CÒN NGUYÊN, 2 dòng mới append sau (xem §0). Thủ tục này
  giữ nguyên cho 262 + **KHỞI ĐỘNG watcher TRƯỚC driver** (lệ đứng).
- **ĐÃ SỬA — decode-scan WINDOWS vào danh sách bẫy (nợ (q)-260 ĐÃ
  ĐÓNG):** `decode-scan261.py` chứa WINDOWS dạng epoch nên blanket
  sed KHÔNG cập nhật — P3 sửa tay theo cửa thật 261 sau driver,
  trước quét; kiểm từng biên bằng `date -d` (S1 1796762729–1796762948,
  G1 1796762948–1796762958, D1 1796762958–1796764952). **Danh sách
  bẫy cập nhật (đủ cho 262):** (1) range `208,262` trong drule/final;
  (2) tuple flush-pool thêm 261; (3) r2p glob round260 + round261;
  (4) base N11b n=80 trong final262.py (kiểm median 2,359 / mean
  3,038 KHỚP §10.3-261 trước khi chạy); (5) **decode-scan WINDOWS
  epoch — sửa tay theo cửa thật**; (6) watcher APPEND (đã sửa — giữ
  nguyên, kiểm lại bằng restart thử); (7) check-gate round262-t4
  paths; (8) concurrency sed targeted riêng; (9) `mn=255` byte init
  trong probe — PHẢI giữ, không sed.
- **REBOOT #48 (~20:33:44Z, #228→#229, TRƯỚC khi mở đợt 2m07s):**
  #228 sống 2.902 s; /tmp wipe theo reboot; driver + smoke đo hoàn
  toàn trên boot 229 (không reboot giữa đợt — lần đầu tiên kể từ
  258 không có reboot giữa D1). **Nợ 262:** nếu reboot giữa đợt,
  kiểm lại kit bằng `comm` + kiểm lại đường dẫn Chrome + khởi động
  lại watcher TRƯỚC khi chạy lại driver (như 260 đã làm).
- **LỖI MÔI TRƯỜNG — chromium-1255 mất (lần 5):** probe 261 dùng
  chromium-1254 (Chrome for Testing 158.0.8127.18). Kit 262 cần kiểm
  lại đường dẫn Chrome TRƯỚC khi chạy smoke (cache playwright có thể
  đổi sau reboot/dọn cache).
- **LỖI QUY TRÌNH — BOOT_NUM:** đợt 261 chạy smoke + driver KÈM
  `BOOT_NUM=229`: **6/6 JSON có `boot.num = 229`** (bootId
  `4ec0d965-…`, btime 1796762024) — không lặp lại lỗi 252 (thiếu
  BOOT_NUM).
- **LỖI QUY TRÌNH — clamp-scan:** `clamp-scan261.py` đã có trong
  `run-analysis261.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan261-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **W1: KHÔNG có episode BLOCKED nào đợt này** (khác 260: T4 mở W1
  18:26–18:40Z); phân tích 21:23:31–21:31:43Z không bị W1 ngắt
  (0 lần chạy lại).
- **Nợ 262:** (1) base N11b trong final262.py GIỮ list n=80 (2 điểm
  mới đợt 261: a 4,545 / d 4,085 — kiểm median 2,359 / mean 3,038
  KHỚP §10.3-261 trước khi chạy); (2) kiểm kit bằng `comm` trước
  khi chạy + kiểm LẠI sau reboot (nếu có); (3) kiểm đường dẫn Chrome
  trước smoke (bài học chromium-1255); (4) đối chiếu P4 17/17 mục
  đợt 261 khi P4-261 nộp (nợ mới — P3-261 đã ghi số của mình ở
  §1/§10/§11, không phán thay); (5) theo dõi J live biên hẹp nhất
  c 7,173 s (thu hẹp từ 10,10 s ở 260) + J12 phân biệt thật mới
  261-long #5; (6) theo dõi (A) ở ph 290,533 + drift (chuỗi cải
  thiện GIỮ 0 đợt thứ 2); (7) sampler v2 đã BẬT lại — theo dõi
  early-rate 262 (chuỗi BẬT 0 → 1).

## §15. Batch / stage (P3-261)

- LIMITS này: `docs/PHASE9_ROUND261_P3_LIMITS.md` (repo-1, text).
- File repo-1 đã tạo đợt này (stage trong
  `phase9-round261-p3.txt`): `docs/PHASE9_ROUND261_P3_LIMITS.md`,
  `benchmarks/reverse261/audio-probe-261.mjs`,
  `apps/web/src/lib/reverseAudio261P3.test.ts`.
- KHÔNG stage binary. KHÔNG push. Batch chờ user push cùng các đợt
  204–261.
