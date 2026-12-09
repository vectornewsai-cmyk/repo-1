# PHASE9 ROUND 263 — P3 LIMITS

Đợt 263 = đợt thứ 71 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 02:35:51Z 09/12/2026 (09:35:51 +07 09/12). Hạn nộp sớm
~04:35:51Z, hạn cứng 05:35:51Z 09/12/2026 (12:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ bàn giao (q)-262, parent quyết:** base N11b trong final263.py
GIỮ list n=83 (median 2,359 / mean 3,013 — kiểm KHỚP §10.3-262 TRƯỚC khi
chạy); watcher log APPEND (nợ đã đóng ở 261/262 — giữ nguyên); theo dõi (A)
ở ph 290,533 (ĐÃ TÁI DIỄN 2 mẫu ở pass d đợt 262) + drift (drift 262 CẢI
THIỆN NHIỀU: 87/619/617, chuỗi cải thiện đề xuất 0 → 1); kiểm kit bằng
`comm` trước khi chạy + kiểm lại sau reboot (nếu có); kiểm đường dẫn Chrome
trước smoke (chromium-1255 đã mất — bài học 257); labellag (b) GIỮ 10 theo
quy ước 260/261 (attempt sạch nhưng không thêm (b) mới → không tăng).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-262 (agg `docs/PHASE9_ROUND262_LIMITS.md` 58.449 B /
  `b89f5c74`, ĐỢT SẠCH #43, (q) parent-262 = 59).** r262 = 14/30/30/29;
  204–262 = 748/3.163/2.970/2.926. Chờ push 204–262 = 748 batch /
  3.163 entry / 2.970 đường dẫn / 2.926 file mới (+ 1 file oversize
  6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`, số phận
  chưa quyết).
- **REBOOT #53 (#233→#234, ~02:03:14Z) xảy ra TRƯỚC khi mở đợt 32m37s:**
  boot #234 (btime 1796781794 = 02:03:14Z, boot_id
  `1590cd9a-6ab3-4870-b090-83fc54fbc5d7` — P3 kiểm trực tiếp lúc mở đợt
  02:38:38Z, KHỚP uptime -s và KHỚP brief; **T01-263 xác minh #53 độc
  lập** (selfcheck-postboot-263t01-boot-1590cd9a.txt, đo 02:39:30Z:
  btime 1796781794, kernel 7.0.0-56-generic GIỮ NGUYÊN, lib 0/6 MISS,
  ENOSPC #234: 3 lúc ~02:39Z — P3 KHÔNG phán lại #53). /tmp đã wipe
  theo reboot. **KHÔNG có reboot nào GIỮA D1 đợt này** (khác 262: reboot
  #51 giữa D1; giống 261: không reboot giữa D1) — smoke + driver cùng
  boot #234.
- **Kit 263 — đã tạo và kiểm bằng `comm` TRƯỚC khi chạy:** kit round263-p3
  ban đầu KHÔNG tồn tại. P3 tự tạo bằng cách copy 27 file script từ
  round262-p3 + sed 262→263, theo đúng thủ tục P3-256/257/258/259/260/
  261/262. 27 file: ab-nofix263.ts, analyze263.py, check-gate263.sh,
  clamp-scan263.py, concurrency263.py, decode-scan263.py, drule263.py,
  early-rate-watcher263.sh, early-rate263.py, extract263.py, final263.py,
  flush-pool263.py, jlive263.py, longA263-dive-263.mjs, mp4AudioDemux.ts,
  pf263.py, r2p263.py, reverseAudio.ts, reverseAudioPartial.ts,
  reverseAudioWiring-263-NOFIX.ts, run-all263.sh, run-analysis263.sh,
  run-normal-long263.sh, run-normal-once263-w1safe.sh, run-smoke263.sh,
  run-suite263.sh, write-limits263.sh.
  Bẫy sed đã sửa (tương tự 262): (1) `range(208,263)` →
  `range(208,264)` trong drule263.py + final263.py; (2) tuple flush-pool
  thêm 262 → (…, 261, 262, 263); (3) r2p263.py thêm dòng glob
  round262 (sau dòng round261) + glob round263; (4) base N11b trong
  final263.py GIỮ list n=83 — đã kiểm độc lập bằng python TRƯỚC khi
  chạy: n=83, median=2,359, mean=3,013, DAT(≤5s)=75/83, KHỚP §10.3-262;
  comment base cập nhật "qua dot 262 … +3 diem moi dot 262: a 2,226 /
  b 2,496 / d 2,359"; (5) **decode-scan263.py WINDOWS — BẪY ĐỨNG:**
  WINDOWS dạng epoch nên blanket sed KHÔNG cập nhật — P3 sửa tay theo cửa
  thật 263 SAU khi driver xong, TRƯỚC khi quét (S1/G1/D1 epoch 263, xem
  §13.2); (6) **early-rate-watcher263.sh APPEND — GIỮ NGUYÊN** (không
  truncate, đã xác minh bằng restart thử 02:45:16Z — xem §0 watcher);
  (7) band clamp-scan (iii) [300,1,300,6] đã có; (8) clamp-scan có
  trong run-analysis263.sh; (9) poll interval 263 ms (probe
  `pollStepMs: 263`, comments); (10) `concurrency263.py` dùng blanket
  sed (đã kiểm mọi chuỗi "262" trong file đều là số đợt — không còn
  bẫy targeted riêng như 262); `mn=255` trong probe là byte init
  (Uint8 min) — PHẢI giữ, không sed (đã kiểm: probe 263 còn đúng
  `mn=255` ×2). Compile check: py_compile tất cả .py, bash -n tất cả
  .sh, node --check .mjs — đều OK.
  **`comm` kiểm kit: 27/27 KHỚP HOÀN TOÀN trừ đúng 4 bẫy đã sửa** —
  kiểm lần 1 trước khi chạy (02:41Z): 23 file blanket-sed
  byte-identical với `sed 's/262/263/g'` từ kit 262; 4 diff đúng
  4 bẫy đã sửa (drule/final range, final base n=83, flush-pool tuple,
  r2p glob round262). decode-scan263.py lúc đó CHƯA diff (WINDOWS vẫn
  epoch 262) — đã sửa sau driver và kiểm lại bằng `date -d` từng biên
  (xem §13.2). File `longA263-dive-263.mjs` được đổi tên từ bản copy
  `longA262-dive-262.mjs` (sed tên file thay cả 2 lần 262) để khớp tên
  mà run-analysis263.sh gọi — nội dung đã sed 262→263 đầy đủ.
  `reverseAudio.ts` trong kit md5
  `3130b485e875bfe2b644b21933a91657` = đúng md5 post-fix 255;
  `reverseAudioWiring.ts` trong kit md5
  `af64718cf2e1b63fa6cc56ae701da7f0` (không đổi từ 254).
  **KHÔNG cần kiểm lại kit sau reboot (không có reboot giữa đợt).**
- **Chromium:** 1255 vẫn vắng (lần 7); probe dùng chromium-1254 (Chrome for
  Testing 158.0.8127.18, kiểm `--version` OK — kiểm đường dẫn Chrome
  TRƯỚC smoke theo nợ 258; đường dẫn thật là
  `chrome-linux64/chrome`, không phải `chrome-linux/chrome`). Video
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` còn
  (60.176.543 B).
- **File repo-1 đã tạo (trước S1, gate CLEAR):**
  `benchmarks/reverse263/audio-probe-263.mjs` (mới, 02:41Z — copy từ
  reverse262 + blanket sed; `node --check` OK; chỉ còn `mn=255` ×2
  (byte init, đúng); chromium-1254; pollStepMs 263; KHÔNG còn chuỗi
  "262" nào; 52 chuỗi "263");
  `apps/web/src/lib/reverseAudio263P3.test.ts` (mới, 02:41Z — copy từ
  test 262 + sed, 0 chuỗi "262").
  **`reverseAudio.ts` trong repo KHÔNG ĐỔI so với 262: md5
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255);
  `reverseAudioWiring.ts` md5 `af64718cf2e1b63fa6cc56ae701da7f0`
  (không đổi từ 254). Không có fix code mới ở 263 — fix (A) của 255
  vẫn đứng.**
- **Build 02:41:30–02:42:30Z: `npm run build` exit=0 (script build =
  `tsc && vite build` nên tsc 0 lỗi), vite built 12,00 s. Bundle duy
  nhất `index-kGV2iAMw.js` (md5 `ca7c2bf1`) — byte-identical với bundle
  O8 mà parent-261 đã kiểm (md5 ca7c2bf1)** (nguồn không đổi sau đợt
  262). **VÀ bundle này LÀ bundle được đo:** smoke + driver đo HOÀN
  TOÀN trên kGV2iAMw (bundleBefore = bundleAfter ở cả 6 JSON — xem
  §13.3). dist/ mtime 02:42:29Z, md5 không đổi lúc kiểm 03:33Z
  (P1 KHÔNG rebuild trong S1/D1).
- **Suite 02:42:35–02:44:45Z: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio263P3 9/9). **AB-NOFIX 02:44:49–02:44:54Z: PASS** — bản
  trước-fix tái hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1,
  pc+1, hlr+0; lần lặp 2 pc+0, hlr+1, pf+0; segOffset=30040,
  outsideBy=67.
- **Watcher (APPEND — giữ nguyên từ 261/262):** khởi động 02:45:02Z
  (TRƯỚC driver, đúng lệ đứng). **Restart thử 02:45:16Z (xác minh
  APPEND):** kill watcher cũ (PID 153655), khởi động lại bằng `>>`
  append — log cũ 2 dòng 02:45:02Z CÒN NGUYÊN, 2 dòng mới (header
  restart + "watcher bat dau" 02:45:16Z) append sau. **Không cần khởi
  động lại sau reboot (không có reboot giữa đợt).** Watcher quyết lúc
  03:07:48Z. Log early-rate263.log cuối có 2 khối (re)start
  (02:45:02Z, 02:45:16Z), không dòng nào bị mất.
- **Cửa DECODE thật 263:** S1 **[02:45:23Z, 02:48:21Z]** (smoke att1
  exit=0 — KHÔNG có cửa ABORTED ở smoke, smoke lần đầu đã qua);
  G1 **[02:48:21Z, 02:48:31Z]** 10 s; D1 **[02:48:25Z, 03:25:11Z]**
  (driver 1 lần duy nhất trên boot #234 — long + a/b/c/d, 5/5 OK att1,
  GO 03:25:11Z). **Driver bắt đầu 02:48:25Z — TRONG G1** (4 s sau khi
  smoke kết thúc, 6 s trước khi G1 hết): D1 chồng G1 6 s — ghi nhận
  để parent/T4 biết khi đối chiếu quét (file P3 sinh 02:48:25Z xuất
  hiện ở cả G1 và D1 theo quy ước biên đóng — xem §13.2).
  Marker S1 = +9m32s sau mở đợt, SỚM 28 s so với mốc 10 phút 02:45:51Z
  (khác 262: TRỄ 17 s; 261: SỚM 22 s; 260: SỚM 24 s; 259: SỚM 6 s;
  258: SAU mốc 39 s). Build + suite đợt này nhanh hơn (build xong
  02:42:30Z, suite xong 02:44:45Z, AB-NOFIX xong 02:44:54Z, watcher
  khởi động 02:45:02Z, smoke khởi động ngay 02:45:23Z — vẫn trong
  slot (A) 02:35:51–02:45:51Z).
- **(A) cơ chế 263: 1 MẪU Ở PASS a — (A) KHÔNG ĐẠT** — xem §1, §10.7,
  §13.1. Chuỗi (A) đề xuất GIỮ 0 (đã 0 từ 262; vẫn KHÔNG ĐẠT nên
  không tăng).
- **Tải máy đợt này — YÊN LÚC LONG, BẬN LÚC a:** loadPreClick long
  1,38 (262: 5,87); load lúc driver bắt đầu 1,40; nhưng load5 ở
  2,0–2,3 trong ~10 phút sau long (các luồng khác bận) nên pass a
  phải GOOD2 chờ tới 03:03:11Z mới launch (xem §13.1); loadPreClick
  a 1,31 / b 2,36 / c 2,13 / d 0,40; load lúc driver kết thúc 2,72.
  Decode đầu long 2,263 ms (262: 8,401 ms); decode đầu a/b/c/d
  2,049–2,616 ms; flush ≥6 s ph1 0/32 (262: 2/33 — TỐT HƠN). Dù máy
  yên hơn, (A) vẫn tái diễn 1 mẫu ở pass a — tải hệ thống KHÔNG phải
  yếu tố quyết định (A) (nhất quán với kết luận 258/259/260/261/262).
  Khoang đói lớn nhất đợt này 3.046,9 ms (pass a — lớn gấp 3,3 lần
  khoang lớn nhất 262) — xem §13.1. Pass a GOOD2 chờ máy rảnh ~10
  phút sau long (load5 2,0–2,3 do các luồng khác bận): trip
  03:03:11Z, launch probe a 03:03:41Z.
- **Gate kiểm trước mọi lần ghi:** 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round263-t4/W1-ACTIVE,
  hidden_files/DECODE-MEASURING, round263-t4/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — đều absent lúc kiểm (gate CLEAR lúc
  02:41Z trước khi ghi repo, 02:41Z trước build, 02:42Z trước suite,
  02:44Z trước AB-NOFIX, 02:45Z trước watcher, 02:45Z trước smoke,
  02:48Z trước driver, 03:29Z trước phân tích, 03:34Z trước quét
  DECODE, 03:36Z trước khi ghi LIMITS). **0 episode BLOCKED đợt này**
  (khác 262: 1 episode; giống 261: 0 episode) — T4-263 KHÔNG mở W1
  nào theo chain-t4.log (chỉ 3 dòng: poll-wait start + DECODE-WINDOW
  mở/đóng theo poll 45 s); marker DECODE-MEASURING của chính P3
  (đặt lúc driver bắt đầu, gỡ lúc driver kết thúc) là marker duy nhất
  xuất hiện trong đợt. Phân tích chạy 03:29:23–03:31:40Z, không bị W1
  ngắt giữa chừng (0 lần chạy lại; analysis263.log sạch). Quét DECODE
  chạy 03:34:13Z (gate CLEAR).
- **MEMORY.md BỊ SỬA NGOÀI TRONG LÚC ĐỢT 263 ĐANG CHẠY (ghi nhận cho
  parent, P3 không sửa):** mục đợt 243 bị xóa khỏi MEMORY.md trong
  khoảng 02:53–02:58Z (lúc P3 đang chờ driver) — cùng mẫu với các lần
  rút gọn về ngân sách 20.000 B trước đây (xem AGENTS.md). P3 KHÔNG
  can thiệp (MEMORY.md là vùng của memory system); parent kiểm lại
  khi đóng đợt.

## §1. Verdict — ĐO MỚI 263 (parent quyết FINAL ở §14.2-263)

- **(A) KHÔNG ĐẠT — 1 MẪU RMS=0 Ở PASS a, 0 CHUỖI ≥3, CHUỖI GIỮ 0
  (ĐỀ XUẤT):** RMS=0 (A) sau tiếng đầu (pha 1): long **0**,
  a **1** (idx 640, ph 290,3 — xem §13.1), b **0**, c **0**, d **0**,
  smoke **0**; 0 chuỗi ≥3 ở mọi pass. Khoang đói lớn nhất driver
  3.046,9 ms (pass a, ph 290,3 — ctxT jump +2,601 s) THÀNH 1 mẫu;
  khoang đói lớn thứ hai 1.076,5 ms (pass c) KHÔNG thành mẫu. Đề xuất
  chuỗi (A) **GIỮ 0** (đã 0 từ 262; (A) tái diễn đợt thứ 2 liên tiếp).
  **Parent quyết ở §14.2-263.** Chi tiết đầy đủ ở §10.7 + §13.1.
- **Sampler v2 KHÔNG CHẠY — early-rate long+a 0/15 = 0,0% ≤ 15%**
  (long 0/9 + a 0/6 flush ≥6 s) → QUYẾT KHÔNG CHẠY (luật (f)-221).
  Watcher khởi động 02:45:02Z (TRƯỚC driver) — restart thử 02:45:16Z
  (xác minh APPEND, xem §0); quyết lúc 03:07:48Z (6 s sau "normal-a
  OK" 03:07:42Z) trên CÙNG JSON long+a (#234), CÙNG phép tính mà
  watcher chạy. KHÔNG có cờ `SAMPLER263-ON`; 0 file conc263-*.log
  (sampler không chạy cho b/c/d — đúng luật). Đề xuất chuỗi sampler
  BẬT **GIỮ 0** (đã 0 từ 262; không chạy đợt thứ 2 liên tiếp).
  Xem §10.4.
- **BUNDLE — KHÔNG CÒN CAVEAT:** driver 263 đo HOÀN TOÀN trên bundle
  **frame-2 `index-kGV2iAMw.js` (md5 `ca7c2bf1`)** — bundle O8 mà
  parent-261 đã kiểm (dist thật apps/web/dist/). Cả 6 JSON
  bundleBefore = bundleAfter = `["index-kGV2iAMw.js"]`; smoke cũng
  đo trên 1 bundle duy nhất — phép đo đồng nhất nội bộ VÀ đúng
  bundle giao. P1 KHÔNG rebuild dist trong S1/D1 (dist mtime
  02:42:29Z, md5 không đổi lúc kiểm 03:33Z).
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **1.952** /
  smoke 214; loopAheadAdopted driver **478** / smoke 47;
  holdLoopRestart (ph1, theo analyze Δ) driver **2** (a 1 + b 1) /
  smoke 1 — toàn-file (countersEnd) driver **3** (b +1 ở ph2) /
  smoke 1, xem §10.1. playOk Δ toàn-pass driver **1.477** / smoke
  168; pha-1-only driver **1.029** / smoke 75. playFalse 0 mọi pass
  driver/pha (smoke ph2 cũng 0). Tổng "lần nối đoạn" = playOk + Adopted =
  1.477 + 478 = 1.955 (driver) — cùng bậc với 1.962 ở 262 (records
  nhiều hơn: 35.181 vs 32.548 — xem §10.1).
- **Decode/flush:** decode đầu long 2,263 ms, a 2,380 ms, b 2,049 ms,
  c 2,616 ms, d 2,535 ms, smoke 2,143 ms (flush 1,604 ms); J live
  ph1 27/27, 0 trượt; **flush ≥6 s ph1 0/32, mọi pha 0/48** (262:
  2/33, 2/49 — TỐT HƠN, lần đầu về 0); drift S2 TỆ HƠN (xem §10.9).
- **Smoke 263 (S1 thật [02:45:23Z, 02:48:21Z], exit=0 — đo trên 1
  bundle duy nhất kGV2iAMw, boot 234):** records 3.881 (ph1 1.828 +
  ph2 2.053); sounding 1.710, RMS 0,1395–0,4503 (median sounding
  0,3162 — xem §10.1); playOk Δ toàn-pass 168 / pha-1-only 75;
  playClamped 11 bước Δ14 (toàn-pass); playFalse 0 ph1 / 0 ph2; pfr 0;
  decode đầu 2,143 ms (flush 1,604 ms — loadPreClick 2,54; load1
  trong cửa sổ decode đầu mean 2,42 max 2,42); LOADTRACE n=326
  (263 ms/mẫu), loadPreClick 2,54; rebuild ph1 n=2 max 2,708 ms;
  demux max ph1 413 ms (first) / rebuild 699 ms; THO FROZEN med
  0,185. G1 10 s (02:48:21–02:48:31Z).
- **Suite 263: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio263P3 9/9 PASS; tsc 0 lỗi). **AB-NOFIX: PASS** (xem §0).
- **Driver 263 (D1 [02:48:25Z, 03:25:11Z] — 1 lần duy nhất, KHÔNG
  reboot giữa chừng; GO 03:25:11Z): 5/5 OK att1 trên boot #234**
  (long 02:53:24, a 03:07:42, b 03:13:36, c 03:20:17,
  d 03:25:11; marker GO 03:25:11Z). Không retry, không abortedW1.
  BOOT_NUM=234 (smoke + driver cùng boot); 6/6 JSON driver+smoke có
  `boot.num` đúng (234; bootId `1590cd9a-…`, btime 1796781794).
  Pass a GOOD2 chờ máy rảnh ~10 phút (load5 2,0–2,3 do các luồng
  khác bận — xem §13.1).
- **Records tổng 263: 39.062** (driver 35.181 + smoke 3.881) — đếm
  `len(records)` TRỰC TIẾP từ JSON gốc (long 9.681 / a 6.475 / b
  6.353 / c 6.349 / d 6.323 = 35.181; smoke 3.881). **Nhiều hơn 262
  (35.093) do sample interval median ~13–14 ms, n>100 ms thấp
  (long 45, a 39, b 35, c 38, d 32) nên tổng mẫu nhiều hơn.**
  **playFalse 0** mọi pass/pha driver + smoke. playOk Δ toàn-pass
  driver **1.477** / smoke **168**; pha-1-only driver **1.029** /
  smoke **75** (xem §11 về 2 định nghĩa + loopAheadAdopted làm số
  loop mới).
- **J live ph1: 27/27, 0 trượt** (long 8, a 5, b 4, c 5, d 5) — xem
  §10.1. Biên hẹp nhất ph1: a 11,574 s (rebuild #5 decode 3,426 s,
  preload 15 s).
- **J15: 0/1.574, biên 0,318 s KHÔNG ĐỔI (lần thứ 28)**; J15>15 s: 631
  (262: 631, GIỮ); phân biệt thật 6 (GIỮ); J12>12 s: 783 (262: 783,
  GIỮ); phân biệt thật **26 (GIỮ)** — xem §10.2.
- **N11b: +1 điểm mới** (d 2,535 — loadPreClick 0,40);
  **n 83 → 84; median 2,359 → 2,369 s; mean 3,013 → 3,008 s; ĐẠT
  76/84** — xem §10.3.
- **Re-decode [270,300]: 4/5 nhanh hơn** (long −361; a +734; b −154;
  c −895; d −588); **lũy kế 166/220 → 170/225** — xem §10.8.
- **RMS=0 (A): 1 mẫu (pass a) — KHÔNG ĐẠT** (xem trên); PFR: **0/351**
  (lũy kế 345 + 6).
- **Clamp: 38 bước driver, Δ44 — 36 (iii) + 1 (i) + 1 KHAC** (band
  [300,1,300,6] giữ từ 253; quy ước toàn-pass như 262); smoke 11 bước
  Δ14 (10 (iii) + 0 (i) + 1 KHAC). Ph1-only: driver 21 bước
  (record), Δ25; smoke 7 bước, Δ8. replay ph≤270,6 (sự kiện clamp):
  driver 2, smoke 1 → 3. **Clamp (i) = 1 — ĐỨT chuỗi 0 đợt thứ 3
  liên tiếp** (260/261/262 đều 0; lần đầu có (i) kể từ 259) — xem
  §10.6. (Lưu ý đếm theo (p)(6)-261: "bước" = số record, Δ = tổng dpc —
  ph1-only driver là 21 bước, Δ25, KHÔNG phải "25 bước".)
- **Flush ≥6 s: ph1 0/32, mọi pha 0/48** — xem §10.5.
- **Demux >900 ms: 0 sự kiện mới** → **pool GIỮ 77** — xem §10.8.
- **Sampler v2: KHÔNG CHẠY (early-rate 0/15 = 0,0% ≤ 15%; xem
  §10.4 — watcher chạy ĐÚNG LÚC + APPEND đã xác minh). Chuỗi sampler
  BẬT đề xuất **GIỮ 0**. Parent quyết ở §14.2-263.
- **Drift S2: 88 cụm / 631 thô / 628 lọc — TỆ HƠN** (262:
  87/619/617) — đề xuất chuỗi cải thiện **1 → 0 (GÃY)** (giả định
  parent-262 đã chấp nhận 0 → 1 ở 262; nếu parent-262 giữ 0 thì
  chuỗi GIỮ 0 — parent phán); lag filter bỏ 3 mẫu over-bar đợt này
  (a 1, c 2) (xem §10.9).
- **Quét DECODE cửa S1/G1/D1 263: xem §13** — S1: 2 file (toàn P3);
  G1: 4 file (toàn P3, gồm 2 file birth 02:48:25Z do driver bắt đầu
  trong G1); D1: 14 file (P3 13 + **T9 1 MTIME**).
  Đề xuất DECODE 263 (parent phán): **129 → 130 (1 F — T9 qua D1;
  S1 0 nhóm mới; G1 0 F theo tiền lệ)**.

## PHẦN A — ĐO MỚI 263 (phân tích 03:29:23Z, script kit 263 trên JSON gốc)

### §10.1 J live 263 — 27/27, 0 trượt (long 8 rebuild — biên hẹp nhất a 11,574 s)

- long (#234): ph1 rebuild n=8, 0 trượt, max 2,911 s, first 2,263 s.
- a: n=5, 0 trượt, max 3,426 s, first 2,380 s.
- b: n=4, 0 trượt, max 2,358 s, first 2,049 s.
- c: n=5, 0 trượt, max 3,408 s, first 2,616 s.
- d: n=5, 0 trượt, max 3,228 s, first 2,535 s.
- Smoke: ph1 n=2, max 2,708 s (không tính vào 27 driver).
- **TỔNG J live ph1 driver: 27 rebuild, 0 trượt** (262: 28 — b đợt
  này chỉ 4 rebuild thay vì 5; long 8 thay vì 9). Biên hẹp nhất ph1:
  a 11,574 s (rebuild #5 decode 3,426 s, preload 15 s); long
  12,089 s (rebuild #8 decode 2,911 s, preload 15 s); b 12,642 s
  (rebuild #2 decode 2,358 s, preload 15 s); c 11,592 s (rebuild #3
  decode 3,408 s, preload 15 s); d 11,772 s (rebuild #3 decode
  3,228 s, preload 15 s).
  Decode đầu long #234 2,263 ms NHANH HƠN NHIỀU so với 262 (8,401 ms)
  và là decode đầu nhanh nhất driver kể từ 260; a/b/c/d trong
  2,049–2,616 ms (262: 2,078–2,496 ms) — máy yên lúc long bắt đầu
  (loadPreClick 1,38); vẫn 0 trượt. Biên hẹp nhất a 11,574 s (262:
  hẹp nhất long 8,991 s) — preload 15 s vẫn đủ rộng.

### §10.2 J15 / J12 263 — 0/1.574, biên 0,318 s KHÔNG ĐỔI (lần thứ 28); phân biệt thật GIỮ 6 / 26

- Pool: 260 file, 1.574 rebuild (+27 mới so với 1.547 đợt 262, 0 MISS
  mới — cả 27 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.574; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 28. J15>15 s: 631 (262: 631, GIỮ); phân biệt thật
  6 (262: 6, GIỮ) — 6 case cũ: 209-long #2/#3/#6/#7, 226-c #7,
  252-long #1; không có case mới nào.
- J12>12 s: 783 (262: 783, GIỮ); phân biệt thật **26 (GIỮ)** — không
  có case mới nào (case mới nhất vẫn 261-long #5).
- Vọt >2×: 89 cặp toàn pool; mới đợt 263: **0 cặp** (262 có 0 cặp
  mới). Không có cặp nào >3× mới (>3× toàn pool: 7 cặp).
- Drule: D12 trượt 3/1.574 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.574; D18 trượt 0/1.574; K5/K6/K7
  trượt 0/1.574 (kích hoạt nhanh-3× K6 88,2% / K7 81,4%). K8 trượt
  11/1.574 — 0 mới (mới nhất vẫn 255-b #1); K8 là luật yếu hơn, chỉ
  ghi nhận, không đổi verdict.

### §10.3 N11b 263 — +1 điểm mới (d 2,535), n 83 → 84

- long (#234): decode-đầu 2,263 ms, loadPreClick 1,38 → KHÔNG
  eligible (tham chiếu).
- a: decode-đầu 2,380 ms, loadPreClick 1,31 → **KHÔNG tính** (> 1,2).
- b: decode-đầu 2,049 ms, loadPreClick 2,36 → KHÔNG tính (> 1,2).
- c: decode-đầu 2,616 ms, loadPreClick 2,13 → KHÔNG tính (> 1,2).
- d: decode-đầu 2,535 ms, loadPreClick 0,40 → **TÍNH** (< 1,2).
- **n 83 → 84; median 2,359 → 2,369 s; mean 3,013 → 3,008 s;
  ĐẠT 76/84.** Base list trong final264.py GIỮ list n=84 này (1
  điểm mới d 2,535 — kiểm median 2,369 / mean 3,008 KHỚP §10.3-263
  trước khi chạy). Median NHÍCH LÊN do n chẵn (84): median = trung
  bình 2 giá trị giữa (2,359 + 2,380)/2 = 2,3695 → 2,369; mean NHÍCH
  XUỐNG do điểm mới 2,535 s gần median.

### §10.4 Sampler v2 263 — KHÔNG CHẠY (early-rate 0/15 = 0,0% ≤ 15%)

- Early-rate long+a: long 0/9 + a 0/6 = **0/15 = 0,0% ≤ 15% →
  QUYẾT KHÔNG CHẠY** sampler v2 cho b/c/d (luật (f)-221). Watcher
  khởi động 02:45:02Z (TRƯỚC driver) — restart thử 02:45:16Z (xác
  minh APPEND); quyết lúc 03:07:48Z, 6 s sau "normal-a OK" 03:07:42Z,
  trên cùng JSON long+a (#234) (xem `early-rate263.log`).
  **KHÔNG có cờ `SAMPLER263-ON`; 0 file conc263-*.log** (sampler không
  chạy cho b/c/d — đúng luật).
  Cờ `SAMPLER263-ON` KHÔNG tồn tại (đúng — sampler không chạy).
- **`concurrency263.py` CÓ trong kit 263** (compile OK, đã kiểm bằng
  `comm` 27/27 trước khi chạy — xem §0). **KHÔNG tự sửa luật sampler
  (f)-221.**
- Decode 263 có **48 sự kiện decode** (ph1 32 + ph2 16), trong đó
  **0 sự kiện có số liệu sampler** (sampler không chạy — tất cả
  chromeCpu=None). Không tính Pearson đợt này (không có số liệu).
- **Chuỗi sampler BẬT đề xuất GIỮ 0** (đã 0 từ 262; không chạy đợt
  thứ 2 liên tiếp). Parent quyết ở §14.2-263. Kit 264 giữ
  `concurrency264.py` + kiểm `comm` + **KHỞI ĐỘNG watcher trước
  driver** (lệ đứng).

### §10.5 Flush 263 — 0/32 ph1, 0/48 mọi pha (TỐT NHẤT TỪ TRƯỚC TỚI NAY)

- Flush ≥6 s ph1: long 0/8, a 0/5, b 0/4, c 0/5, d 0/5 → **0/32**
  (mọi pha 0/48). Flush chậm nhất đợt: c rebuild #3 flush
  3,040 ms (decode 3,408 ms); a rebuild #5 flush 2,906 ms (decode
  3,426 ms — cũng là decode ph1 chậm nhất đợt); smoke first flush
  1,604 ms (decode 2,143 ms — ngoài driver).
  Decode đầu chậm nhất driver 2,616 ms (c #234); decode ph1 chậm
  nhất 3,426 ms (a #234, rebuild #5).
- Pool flush (208–263): lần đầu (cold) n=237 med 2,292 ms mean
  3,048 ms max 17,898 ms; rebuild n=1,490 med 3,116 ms mean 4,168 ms
  max 16,669 ms; re-decode ph2 n=232 med 1,894 ms mean 2,466 ms
  max 11,486 ms; tất cả ph1 n=1,727 med 2,991 ms mean 4,014 ms
  max 17,898 ms. flush/tổng decode: med 0,85 mean 0,84 (n=2,506).
- Tương quan: flush~load1mean r=+0,195; flush~cpumean r=+0,385
  (n=2,506) — tương tự 257/258/259/260/261/262
  (+0,192/+0,199/+0,204/+0,199/+0,204/+0,204 /
  +0,383); tải CPU vẫn giải thích một phần flush chậm trong pool.
  Theo load1: [0,1) med 2,274 ms (n=412); [1,2) med 2,674 ms
  (n=327); [2,5) med 2,426 ms (n=1,098); [5,8) med 3,564 ms
  (n=576); [8,100) med 4,574 ms (n=93) — các số này từ
  flush-pool263-out.txt (pool 255 file).
- Lưu ý pool: flush-pool263.py đếm 255 file (262: 250 — +5 file JSON
  đợt 263 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235).

### §10.6 Clamp / playFalse 263 — 38 bước driver, 1 (i) + 1 KHAC; 0 (i) ĐỨT CHUỖI

- Theo pass (clamp-scan263, band (iii) [300,1,300,6] giữ từ 253; quy ước
  toàn-pass như 262): a 2 bước (Δ3), b 10 bước (Δ13), c 7 bước (Δ8),
  d 10 bước (Δ10), long 9 bước (Δ10), smoke 11 bước (Δ14).
  **Tổng driver 38 bước, Δ44; tổng cả smoke 49 bước, Δ58.** Probe
  KET LUAN Δs khớp clamp-scan Δs từng pass (playClamped toàn-pass:
  a 3 / b 13 / c 8 / d 10 / long 10 / smoke 14). Các bước dpc=+2
  (đúng danh sách từ chính clamp-scan263-out.txt — bài học đính
  chính P4-262: KHÔNG copy danh sách đợt trước): a ph2 4568;
  b ph1 153/156 + ph2 4413; c ph1 168; long ph1 177; smoke ph1 189 +
  ph2 2104/2107.
- Ph1-only (so sánh cùng phạm vi với (A)/J live): driver **21 bước
  (record), Δ25** (a 1/Δ1, b 4/Δ6, c 6/Δ7, d 5/Δ5, long 5/Δ6); smoke
  ph1 7 bước, Δ8. Analyze counters Δ playClamped ph1 khớp clamp-scan
  ph1 Δ từng pass (long 6 / a 1 / b 6 / c 7 / d 5 / smoke 8).
- Phân loại 38 sự kiện driver: **36 mép trên (iii) + 1 KHAC + 1 mép
  dưới (i)**. Smoke: 10 (iii) + 1 KHAC + 0 (i). playFalse 0 mọi
  pass/pha driver + smoke; replay ph≤270,6 (sự kiện clamp):
  **driver 2** (b ph1 idx 1653 (i) + b ph2 idx 6013 KHAC), smoke 1
  (idx 1730 KHAC) → **3**.
- **Clamp (i) = 1 — ĐỨT chuỗi 0 đợt thứ 3 liên tiếp** (260/261/262
  đều 0; lần đầu có (i) kể từ 259): b ph1 idx 1653, ph=270,5333,
  dpc=+1, dhlr=+1 — trùng đúng điểm loop restart duy nhất của pass b
  ở ph1 (idx 1653, ctxT 37,663 — xem §10.1/§13.1). KHAC duy nhất
  driver: b ph2 idx 6013, ph=270,4, dpc=+1, dhlr=+1.

### §10.7 RMS=0 (A) / PFR 263 — 1 mẫu (pass a) — KHÔNG ĐẠT (chuỗi GIỮ 0 đề xuất)

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **1** mẫu
  (idx 640, ph 290,3 — xem §13.1), b **0** mẫu, c **0** mẫu,
  d **0** mẫu, smoke **0** mẫu; 0 chuỗi ≥3 ở mọi pass. Tiếng đầu:
  long idx 171, a idx 201, b idx 153, c idx 148, d idx 136, smoke
  idx 119 (mẫu RMS=0 TRƯỚC tiếng đầu — nội dung chưa phát, không tính
  theo lệ (A)).
- **KHÔNG ĐẠT — đề xuất chuỗi (A) GIỮ 0.** Parent quyết ở
  §14.2-263. Cơ chế xem §13.1: khoang đói 3.046,9 ms ở ph 290,3
  (pass a) + recorder đọc rms=0 khi tỉnh dậy + loop restart ngay sau
  đó (idx 641) — điều kiện thứ hai xảy ra đợt thứ 2 liên tiếp.
- PFR: 0 record pfr cả 6 pass → **0/351** (lũy kế 345 + 6). **Lệ PFR
  pha-1-only GIỮ.**
- **Smoke ph2 playFalse = 0** (như 262: 0) — đợt này không có
  playFalse nào ở bất kỳ pass/pha nào, kể cả smoke.

### §10.8 Re-decode / demux 263

- Re-decode [270,300]: long **−361 ms NHANH HƠN** (lần 1 decode
  2,263 ms / flush 1,680 ms vs lần 2 decode 1,902 ms / flush 1,459 ms);
  a **+734 ms CHẬM HƠN** (2,380 → 3,114); b **−154 ms** (2,049 → 1,895); c **−895 ms
  NHANH HƠN** (2,616 → 1,721); d **−588 ms NHANH HƠN** (2,535 →
  1,947); smoke −541 ms NHANH HƠN (2,143 → 1,602; không tính vào 5 pass
  chính — smoke đo 40 s). **4/5 nhanh hơn; lũy kế 166/220 → 170/225.**
  long nhanh hơn lần thứ 6 liên tiếp.
- Demux >900 ms — **0 sự kiện mới** trong JSON 263. **Pool demux>900 ms
  driver: GIỮ 77** (chỉ tính driver; smoke ngoài pool theo thiết kế
  từ đầu — smoke demux max ph1 413 ms ở first, rebuild 699 ms,
  không tính).

### §10.9 Drift S2 263 — TỆ HƠN (88 / 631 / 628), ĐỀ XUẤT CHUỖI 1 → 0 (GÃY)

- Cụm: long 34, a 9, b 22, c 15, d 8 → **88** (262: 87, +1).
- Over-bar thô: long 281, a 35, b 136, c 93, d 86 → **631** (262:
  619, +12).
- Kept/lọc: long 281, a 34, b 136, c 91, d 86 → **628** (262: 617,
  +11; bộ lọc lag bỏ 3 mẫu over-bar đợt này — a 1, c 2, long/b/d 0;
  tổng mẫu lag 62: long 15, a 14, b 7, c 18, d 8).
- **Bộ ba trên tính lại độc lập bằng python theo đúng luật dive
  (wrapDrift, lag-filter) trên JSON gốc — KHỚP số dive từng pass**
  (cụm = số CUM trong dive log; kept = `nOverBar` trong clusters JSON;
  thô = over-bar trước khi lọc lag). "S2 kept" trong dive log (số mẫu
  sau lọc S2: long 7,198 / a 4,081 / b 3,983 / c 3,935 / d 3,996) là số KHÁC —
  tổng mẫu phân tích, không phải số over-bar sau lọc. **Đối chiếu
  chéo:** cùng code python chạy lại trên JSON 262 cho đúng 619/617/87
  như P3-262 đã ghi — phương pháp đã xác minh.
- THO med/p90/max (analyze FROZEN/MOVING): long FROZEN 0,144/0,463/
  0,644, MOVING 0,074/0,152/0,626; a FROZEN 0,156/0,415/0,659, MOVING
  0,100/0,174/0,659; b FROZEN 0,163/0,448/0,563, MOVING 0,100/0,174/
  0,537; c FROZEN 0,167/0,426/0,763, MOVING 0,100/0,181/1,100; d
  FROZEN 0,144/0,356/0,826, MOVING 0,085/0,159/0,793; smoke FROZEN
  0,185/0,530/0,926, MOVING 0,111/0,181/0,796.
- Sample interval max: long 529,2 ms, a 3.046,9 ms, b 383,4 ms,
  c 1.076,5 ms, d 444,3 ms; n>100 ms: long 45, a 39, b 35, c 38,
  d 32; smoke max 617,1 ms, n>100 ms 11 (ph1 11).
- TICK DROUGHT: analyze báo "drought ctxT >= 300 ms: 0 khoang" ở
  MỌI pass — đợt này đối chiếu thêm sample-interval max
  (3.046,9 ms) + ctxT jump max (2,601 s) cho thấy CÓ khoang đói ghi
  (xem §13.1). Bài học đứng: khi đọc "drought 0 khoang", phải đối
  chiếu thêm sample-interval max và ctxT jump — 0 khoang drought
  KHÔNG có nghĩa là không có khoang đói ghi.
- Drift TỆ HƠN sau 1 đợt cải thiện (261: 118/894/875 → 262:
  87/619/617 → 263: **88/631/628**).
  **Nguyên nhân dẫn đầu: pass a + c xấu đi** (a: thô 59 → 35 — thực
  ra a TỐT HƠN 262; c: thô 106 → 93 — cũng tốt hơn; long: thô 157 →
  281 — TỆ HƠN NHIỀU, +124; b: 166 → 136 — tốt hơn; d: 131 → 86 —
  tốt hơn). Long là pass duy nhất tệ hơn, kéo cả ba số lên dù 4/5
  pass còn lại đều tốt hơn 262. Long chạy đầu tiên (02:48:25Z, lúc
  máy vừa qua build/suite + các luồng khác đang bận — load lúc đó
  1,40 nhưng load5 2,29) — nghi do tải nền lúc long chạy. Pass a
  có khoang đói kỷ lục 3.046,9 ms nhưng drift a lại tốt (thô 35,
  thấp nhất đợt) — nhất quán với kết luận 258/259/260/261/262: drift
  và (A) tách nhau — khoang đói dài không làm drift xấu nếu nó rơi
  vào 1 điểm duy nhất (idx 640), và drift xấu không đủ để tạo mẫu
  RMS=0 nếu playhead không đóng băng đúng vùng hold + recorder đọc
  rms=0 khi tỉnh dậy (xem §13.1). Đề xuất: chuỗi cải thiện drift
  **1 → 0 (GÃY)** (giả định parent-262 đã chấp nhận 0 → 1 ở 262;
  nếu parent-262 giữ 0 thì chuỗi GIỮ 0 — parent phán ở §14.2-263).

## §11. Đối chiếu P3↔P4 đợt 262 — NỢ ĐÃ ĐÓNG CẢ HAI PHÍA; SỐ 263 CHO P4-263 ĐỐI CHIẾU

- **P4-262 ĐÃ NỘP** (`docs/PHASE9_ROUND262_P4_LIMITS.md`, 39.195 B,
  01:23Z) và **đối chiếu 17/17 mục đợt 262, KHỚP P3-262 TỪNG SỐ**
  (P4-262 §4: final262.py chạy lại byte-identical; analyze262 6 pass
  byte-identical; clamp-scan byte-identical; N11b tính lại độc lập
  n=83, median 2,359, mean 3,013, DAT 75/83; drift dive 5 pass
  clusters JSON byte-identical — 87 cụm / thô 619 / lọc 617).
  **Đính chính duy nhất của P4-262 (P3-263 ĐÃ ÁP DỤNG):** P3 §10.6-262
  liệt kê idx dpc=+2 là "b ph1 227/228; c ph1 221; d ph1 221" — SAI,
  đó là danh sách của 261 (copy-paste); đúng 262 theo chính output
  clamp-scan262-out.txt của P3: b ph1 189; c ph1 178 + ph2 4611;
  d ph1 153/154 + ph2 4622. **P3-263 liệt kê dpc=+2 từ chính
  clamp-scan263-out.txt của mình** (xem §10.6: a ph2 4568; b ph1
  153/156 + ph2 4413; c ph1 168; long ph1 177; smoke ph1 189 +
  ph2 2104/2107). **Nợ đối chiếu 17/17 ĐÃ ĐÓNG cả hai phía — không
  còn nợ nào từ 262.**
- **T4-262 cũng xác minh độc lập ×2 KHỚP về nhóm mọi cửa DECODE với
  P3-262 §13.2** (T4-262 §7.2: S1 = P3+T9; G1 = P3+P4; D1a/D1b = P3;
  repo-1 = 0) — đề xuất DECODE 127 → 128 KHỚP đề xuất của P3-262.
- **Quirk recCount đợt 263 (ghi để P4 đối chiếu):** long 9.680 =
  len−1; a 6.474 = len−1; b 6.352 = len−1; c 6.348 = len−1;
  d 6.322 = len−1; smoke 3.880 = len−1 (khác 262: 262 có a = len;
  đợt này cả 6 đều len−1).
- **Quirk holdLoopRestart đợt 263 (ghi để P4 đối chiếu):** analyze
  counters Δ (ph1-only, record đầu có c → record cuối ph1): driver
  2 (a 1 + b 1), smoke 1; countersEnd toàn-file: driver 3 (b = 2 —
  b có thêm 1 restart ở ph2), smoke 1. P3 báo số ph1-only ở §1 theo
  quy ước 262; số toàn-file ghi ở đây để đối chiếu.
- **Nợ mới cho 264:** P4-263 đối chiếu 17/17 mục đợt 263 — P3-263 đã
  ghi số của mình ở §1/§10 để đối chiếu sau, không phán thay (số 263:
  records driver 35.181 / smoke 3.881; playOk toàn-pass driver 1.477 /
  smoke 168; ph1-only 1.029 / 75; Scheduled 1.952 / 214; Adopted 478 /
  47; holdLoopRestart ph1 2 / 1; clamp driver 38 bước Δ44 / smoke 11
  bước Δ14; (A) 1 mẫu (pass a); playFalse 0 driver / 0 smoke ph2;
  PFR 0/351).

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 263: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 263: smoke 263 đo trên 1 bundle duy nhất (kGV2iAMw cả
  before/after — khác smoke 251/258 đo trên 2 bundle) nên các số smoke
  263 đồng nhất nội bộ; smoke 263 vẫn ngoài pool driver theo thiết kế
  (như mọi đợt) — các số smoke 263 chỉ là tham chiếu, không dùng cho
  pool. **Lưu ý thêm:** smoke 263 đo trên boot 234, driver 263 đo
  trên cùng boot 234 (giống 261: smoke và driver cùng boot; khác 262:
  smoke boot 231, driver boot 232).

## §13. (A) 263 + cửa DECODE S1/G1/D1 263 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 263 — marker S1 SỚM 28 s (ghi nhận), RMS=0 (A) 1 mẫu ở pass a: khoang đói 3.046,9 ms ở ph 290,3, recorder đọc rms=0 khi tỉnh dậy, loop restart ngay sau đó

- Marker DECODE đầu (smoke S1) 02:45:23Z = +9m32s sau mở đợt, SỚM 28 s
  so với mốc 10 phút (02:45:51Z). (262: +10m17s, TRỄ 17 s; 261: +9m38s,
  SỚM 22 s; 260: +9m36s, SỚM 24 s; 259: +9m54s, SỚM 6 s; 258: +10m39s,
  SAU mốc 39 s.) Nguyên nhân nhanh hơn: build + suite nhanh hơn
  (build xong 02:42:30Z, suite xong 02:44:45Z, AB-NOFIX xong 02:44:54Z,
  smoke khởi động ngay 02:45:23Z trong slot (A) 02:35:51–02:45:51Z).
  Cửa 263: S1 [02:45:23Z, 02:48:21Z] (smoke att1 exit=0 — không có
  cửa ABORTED ở smoke), G1 10 s [02:48:21Z, 02:48:31Z], D1
  [02:48:25Z, 03:25:11Z] (driver 1 lần duy nhất trên boot #234, 5/5 OK
  att1 — KHÔNG reboot giữa D1, khác 262). **Driver bắt đầu TRONG G1**
  (02:48:25Z, 4 s sau smoke kết thúc) — D1 chồng G1 6 s; file P3 sinh
  02:48:25Z (probe long log, driver log, driver nohup) xuất hiện ở cả
  G1 và D1 theo quy ước biên đóng (xem §13.2). Cửa thật trên đây lấy
  bằng marker thật trên đĩa (smoke log + driver log + probe log),
  không theo giờ ước tính.
- RMS=0 (A) 1 mẫu ở pass a, 0 chuỗi ≥3 (xem §10.7) → (A) KHÔNG ĐẠT;
  đề xuất chuỗi (A) GIỮ 0. Parent quyết ở §14.2-263.
- **Cơ chế — đối chứng với 256/257/258/259/260/261/262 (kiểm trực tiếp
  trên JSON gốc):**
  - Khoang đói lớn nhất driver 263 là 3.046,9 ms (pass a; long
    529,2 ms, b 383,4 ms, c 1.076,5 ms, d 444,3 ms). Smoke 617,1 ms
    ở ph 300,60 đầu pass.
  - ctxT jump lớn nhất ph1 (kiểm trực tiếp trên JSON 263): long
    0,441 s (idx 6, ph 300,60 — đầu pass), a 2,601 s (idx 640,
    ph 290,3), b 0,302 s (idx 2344, ph 255,50), c 0,900 s (idx 208,
    ph 298,67), d 0,348 s (idx 3998, ph 225,43), smoke 0,470 s
    (idx 12, ph 300,60 — đầu pass).
  - **Pass a — 1 mẫu RMS=0 (A) (idx 640):** khoang đói 3.046,9 ms
    giữa idx 639 → 640: t 29.734,8 → 32.781,7 ms, ctxT 18,091 →
    20,692 (+2,601 s), ph ĐÓNG BĂNG ở 290,3 — và mẫu sau khoang là
    rms=0: idx 640 (t 32.781,7, ctxT 20,692, ph 290,3, rms=0,
    peakHz=388). Mẫu idx 639 trước khoang sounding (rms 0,2693);
    mẫu idx 641 trở lại sounding (rms 0,3174, ph 290,3). Mẫu này
    SAU tiếng đầu (a idx 201) nên tính theo lệ (A). **Đây là khoang
    đói LỚN NHẤT từng ghi ở P3** (262: 934,2 ms; 261: 2.595,1 ms;
    263: 3.046,9 ms — lớn gấp 3,3 lần 262) và là lần thứ 2 liên tiếp
    điều kiện thứ hai xảy ra: đóng băng ở vùng hold + recorder đọc
    được rms=0 khi tỉnh dậy. **Loop restart ngay sau mẫu:** analyze
    ghi loop restart duy nhất của pass a ở idx 641 (ctxT 20,782) —
    tức là ngay mẫu sau mẫu RMS=0, hệ nối đoạn đã restart (holdLoopRestart
    0 → 1). 1 mẫu đơn (không phải chuỗi ≥3) — nhưng lệ (A) tính theo
    mẫu, không theo chuỗi, nên (A) KHÔNG ĐẠT.
  - **Khoang đói lớn thứ hai (pass c, 1.076,5 ms) KHÔNG thành mẫu:**
    pass c idx 208: khoang 1.076,5 ms, ctxT jump +0,900 s, ph 298,67
    (đầu pass, gần ph 300 — không phải vùng hold 290,533) — các mẫu
    quanh đó đều sounding (rms ~0,31) nên không thành mẫu RMS=0.
    Vị trí đóng băng mới là yếu tố phân biệt, không phải độ dài
    khoang (nhất quán với 262: khoang long 934,2 ms ở ph 295,67 cũng
    không thành mẫu).
  - **Vùng hold ph 290,533 (theo dõi theo (q)-260):** mọi pass đều
    có mẫu ở ph 290–291 (long 399, a 377, b 409, c 384, d 409 mẫu)
    với rms ~0,31–0,33 (sounding) — CHỈ pass a có 1 mẫu rms=0 trong
    vùng này (idx 640). Các pass khác: 0 mẫu rms=0 trong vùng.
    **Điểm phân biệt (đứng vững đợt thứ 5 — nay đã có ngoại lệ đợt
    thứ 2 liên tiếp):** đóng băng ở vùng hold là điều kiện CẦN nhưng
    KHÔNG ĐỦ để khoang đói thành mẫu RMS=0 — cần thêm recorder đọc
    được rms=0 khi tỉnh dậy (như 256/257/258: 1 mẫu; 262: 2 mẫu;
    263: 1 mẫu). (A) đã tái diễn 2 đợt liên tiếp (262: 2 mẫu ở pass
    d; 263: 1 mẫu ở pass a) — cả 2 đều ở ph ~290,3–290,5.
  - **Pass a GOOD2 chờ máy rảnh ~10 phút (ghi nhận):** sau long OK
    02:53:24Z, run-normal-once263 chờ load5 < 2,0 (GOOD2 3 lần):
    load5 ở 2,0–2,3 trong ~10 phút (các luồng khác bận — T4/T1/T7
    đang chạy); 3 lần poll tốt liên tiếp 03:02:39Z / 03:02:54Z /
    03:03:09Z (load5 1,96 / 1,89 / 1,80), trip 03:03:11Z, launch
    probe a 03:03:41Z (load1 0,36 / load5 1,60). Pass a đo muộn nhưng
    vẫn att1 OK, không abortedW1. Các pass b/c/d mỗi pass ~6 phút
    (b OK 03:13:36Z, c OK 03:20:17Z, d OK 03:25:11Z — gồm chờ + đo
    90 s).
- **KHÔNG phải chữ ký disconnect 254:** không playFalse driver,
  không segment cũ bị disconnect; fix bỏ `setTimeout` trong
  `playSegmentAt` vẫn tại chỗ — md5 `reverseAudio.ts`
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255, kiểm 03:33Z);
  unit G/H PASS trên code hiện tại (suite 148/148, xem §0). Nội dung
  audio gốc LOẠI TRỪ từ 254 vẫn đứng (ffmpeg: mean −9,9 dB mọi cửa
  sổ quanh các điểm lặng cũ).
- **Nguyên nhân — CẬP NHẬT so với 262:** tải hệ thống KHÔNG giải thích
  được (A) tái diễn (như 262). Máy đợt này yên lúc long (loadPreClick
  1,38; decode đầu 2,263 ms; flush ≥6 s 0/32) và drift a TỐT (thô 35,
  thấp nhất đợt) — nhưng (A) vẫn tái diễn 1 mẫu ở pass a với khoang
  đói kỷ lục 3.046,9 ms. Nhất quán với kết luận 258/259/260/261/262:
  độ dài khoang + vị trí đóng băng + trạng thái recorder khi tỉnh dậy
  mới đủ — tải hệ thống và drift đều không phải yếu tố quyết định.
  Chrome main-thread scheduling (GC / renderer work) vẫn là nghi phạm
  dẫn đầu cho khoang đói. Theo dõi ở 264: (A) đã tái diễn 2 đợt liên
  tiếp ở ph 290,3–290,5 — nếu tái diễn đợt thứ 3 thì cần đo sâu hơn
  về GC/main-thread (bật Chrome tracing quanh slot (A)) hoặc xem xét
  đặc tính vùng hold (nội dung audio tại ph 290,5 s?).
- **Hạn chế của metric drought (ghi rõ để 264 không hiểu nhầm — bài học
  §13.1-256/257/258/259/260/261/262 vẫn đứng):** analyze báo "drought ctxT
  >= 300 ms: 0 khoang" ở MỌI pass — đợt này đối chiếu thêm
  sample-interval max (3.046,9 ms) + ctxT jump max (2,601 s) cho thấy
  CÓ khoang đói ghi. Bài học đứng: khi đọc "drought 0 khoang", phải
  đối chiếu thêm sample-interval max và ctxT jump — 0 khoang drought
  KHÔNG có nghĩa là không có khoang đói ghi.
- **Fix 255 giữ lại:** đoạn cũ đã có `stop(whenSec+fadeSec)` trên đồng
  hồ audio (tự lặng đúng giờ); tham chiếu `prevSource` giữ lại để
  stop()/dispose() tắt nốt nếu gọi giữa chừng và sẽ được ghi đè ở lần
  lên lịch/phát sau; GC thu hồi node đã dừng. **Bài học đứng (từ 254,
  đã làm theo): KHÔNG BAO GIỜ trộn đồng hồ wall (`setTimeout`/
  `Date.now`) với thời lượng đồng hồ audio (`currentTime`/`whenSec`)
  — mọi timer dọn dẹp sau lịch audio phải nổ trên timeline audio
  (`onended`) hoặc không dùng timer.**

### §13.2 Quét DECODE cửa S1/G1/D1 263 (P3-263 làm, 03:34:13Z —
quét đồng thời, 381.394 file: toàn hidden_files + repo-1 trừ
node_modules/.git; kết quả lưu `round263-p3/decode-scan263-out.txt`)

- **KHÔNG có cửa ABORTED ở smoke** (smoke att1 exit=0 — giống 262);
  **KHÔNG có reboot giữa D1** (khác 262: D1a/D1b do reboot #51) — đợt
  này chỉ có 1 cửa D1 duy nhất.
- **S1 [02:45:23Z, 02:48:21Z]: 2 file — toàn P3, 0 file ngoài P3.**
  P3: smoke JSON (birth+mtime 02:47:22Z), smoke log (birth 02:45:23Z,
  mtime 02:48:21Z ở biên). **S1 0 nhóm mới** (khác 262: T9 có 1 file
  trong S1).
- **G1 [02:48:21Z, 02:48:31Z]: 4 file — toàn P3.**
  P3: probe long log (birth 02:48:25Z, mtime 02:53:24Z), driver log
  (birth 02:48:25Z, mtime 03:25:11Z), driver nohup (birth+mtime
  02:48:25Z), smoke log (mtime biên 02:48:21Z). 2 file P3 có birth
  trong G1 vì driver bắt đầu 02:48:25Z — TRONG G1 (xem §13.1).
  **G1 0 F theo tiền lệ (254/255/258/259/260/261/262).**
- **D1 [02:48:25Z, 03:25:11Z]: 14 file — P3 13 + T9 1 (MTIME).**
  P3 (phép đo của chính mình): driver nohup, probe long log, driver
  log, long JSON (birth+mtime 02:52:25Z), 4 probe log a/b/c/d, 4 JSON
  a/b/c/d, early-rate263.log (mtime 03:07:48Z).
  **T9 1: `round263-t9/b2-spikes.log` (birth 02:40:36Z, mtime
  03:25:03Z — sinh TRƯỚC D1 nhưng ghi TRONG D1, 7 s trước GO
  03:25:11Z — P3 kiểm lại bằng `stat` độc lập: mtime
  03:25:03.973Z).** Tính F theo tiền lệ F-260-T7-1 / F-261-P4-1 /
  F-262-T9-1 (file có mtime trong cửa vẫn tính dù birth trước cửa).
  **D1 thêm 1 nhóm mới so với S1 (T9)** — các luồng khác chỉ ghi
  sau GO hoặc ngoài cửa.
- **Đề xuất DECODE 263 (parent phán): 129 → 130 (1 F: T9 qua D1;
  + 0 F nhóm MỚI trong S1; G1 0 F theo tiền lệ).** P3 KHÔNG gán
  số F — parent/T10 phán. (262: 127 → 129, 2 F — F-262-T9-1 + tự
  báo P4; 263 ít hơn 1 F: S1 đợt này 0 nhóm mới, chỉ D1 có T9.)
- **Caveat quét:** quét chạy 03:34:13Z, ~9 phút sau GO (03:25:11Z)
  — muộn hơn 262 (~20 phút? không — 262 quét 00:47:54Z, ~20 phút
  sau GO 00:27:10Z; đợt này chỉ ~9 phút sau GO nên rủi ro bỏ sót
  THẤP HƠN 262) — file nào bị ghi rồi xóa/ghi đè trước khi quét
  chạy sẽ bị bỏ sót (như bài học 258/259). Quét lần này stderr sạch
  (0 lỗi file biến mất giữa `find` và `stat`). T7/T5/P1/T56/P2/T8/
  T1/T01 vắng mặt hoàn toàn trong mọi cửa theo quét — parent/T10 đối
  chiếu thêm với LIMITS các luồng khi họ nộp.
- **repo-1: 0 file đổi trong S1/G1/D1 THEO QUÉT** — mục tiêu đạt.
  P3 build dist 02:41:30Z TRƯỚC S1; không luồng nào rebuild dist trong
  S1/D1; JSON bundleBefore/After chứng minh KHÔNG có flip bundle trong
  S1/D1 (xem §13.3).
- **W1 (T4-263 — P3 chỉ ghi nhận cửa, không quét W1):** T4-263 KHÔNG
  mở W1 nào tính tới lúc P3 kiểm (03:34Z): chain-t4.log chỉ 3 dòng
  (poll-wait start 02:40:31Z + DECODE-WINDOW mở 02:45:48Z / đóng
  03:25:45Z theo poll 45 s); không có marker W1-ACTIVE nào trong
  đợt; P3 bị BLOCKED 0 episode. **Lưu ý:** các file attempt1/attempt2
  của T4-263 (tên mang boot cũ f0926429 — boot #232 của đợt 262)
  đã biến mất khỏi round263-t4 giữa 02:40Z và 03:34Z (T4 dọn/ghi đè
  — P3 không phán; T4-263 chưa nộp LIMITS lúc P3 viết §13.2 này).
  P3-263 KHÔNG quét W1 (thuộc T4) — chỉ ghi nhận cửa DECODE của mình.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round263-p3/` (probe/driver — bản thân phép đo)
  + file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (02:41–02:45Z);
  phân tích 263 chạy SAU D1 (03:29:23Z); quét DECODE chạy
  03:34:13Z (gate CLEAR); LIMITS viết sau khi quét DECODE (03:36Z,
  gate CLEAR). **Không có marker stale nào sót lại sau đợt.**

### §13.3 Bundle cuối KHÔNG đổi trong đợt — dist build duy nhất 02:41:30Z (của P3, trước S1)

- **Build của P3 (02:41:30–02:42:30Z):** `index-kGV2iAMw.js` md5
  `ca7c2bf1` (byte-identical với bundle O8 parent-261 đã kiểm).
  Smoke bắt đầu 02:45:23Z trên bundle này (smoke JSON `bundleBefore
  = ["index-kGV2iAMw.js"]`, probe log 02:45:23Z).
- **KHÔNG có flip bundle trong S1/D1:** cả 6 JSON bundleBefore =
  bundleAfter = `["index-kGV2iAMw.js"]` (kiểm từ JSON gốc) — phép đo
  driver + smoke đồng nhất nội bộ VÀ đúng bundle frame-2 mà parent
  đã quyết GIỮ (REVERT frame-2). Đây là đợt thứ 5 liên tiếp driver
  đo trên bundle giao (259 đo trên CRvYlVlt, 260 đo trên DJQzwyP8,
  261 đo trên kGV2iAMw, 262 đo trên kGV2iAMw, 263 đo trên kGV2iAMw —
  cùng là bundle frame-2 cuối, chỉ khác hash do rebuild).
- **P1 KHÔNG rebuild dist trong đợt 263** (tính tới lúc P3 kiểm
  03:33Z): dist/ mtime 02:42:29Z, md5 `ca7c2bf1…` không đổi;
  index.html trỏ đúng bundle này. **Caveat boot:** smoke và driver
  cùng boot 234 (giống 261; khác 262: smoke boot 231, driver boot 232).
- **Bài học đứng 258 vẫn giá trị:** khi một luồng khác rebuild dist
  trong đợt, quét DECODE chạy muộn sẽ bỏ sót — đợt này P3 đã chụp
  `stat` dist TRƯỚC S1 (02:41Z) + ghi nhận bundleBefore/After
  trong JSON làm bằng chứng (đúng bài học §13.3-258/259/260/261/262).

## §14. Kit 263 + batch/stage

- Copy kit 262→263 bằng sed; 4 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check + `comm` 27/27 trừ đúng 4 bẫy (xem §0); KHÔNG
  cần kiểm lại sau reboot (không có reboot giữa đợt).
  Poll interval probe: 263 ms (sed-drift theo số đợt; nhất quán nội
  bộ).
- **GIỮ NGUYÊN — watcher log APPEND (nợ (q)-261 ĐÃ ĐÓNG):** P3-263 giữ
  `early-rate-watcher263.sh` (append header, không truncate) + khởi
  động watcher bằng `>>` (nohup out cũng append); xác minh bằng
  restart thử 02:45:16Z: log cũ còn nguyên (xem §0). Thủ tục này giữ
  nguyên cho 264 + **KHỞI ĐỘNG watcher TRƯỚC driver** (lệ đứng).
- **GIỮ NGUYÊN — decode-scan WINDOWS vào danh sách bẫy:** `decode-scan263.py`
  chứa WINDOWS dạng epoch nên blanket sed KHÔNG cập nhật — P3 sửa tay
  theo cửa thật 263 sau driver, trước quét; kiểm từng biên bằng
  `date -d` (S1 1796784323–1796784501, G1 1796784501–1796784511, D1
  1796784505–1796786711). **Danh sách bẫy cập nhật (đủ cho 264):**
  (1) range `208,264` trong drule/final; (2) tuple flush-pool thêm 263;
  (3) r2p glob round262 + round263; (4) base N11b n=84 trong final264.py
  (kiểm median 2,369 / mean 3,008 KHỚP §10.3-263 trước khi chạy);
  (5) **decode-scan WINDOWS epoch — sửa tay theo cửa thật (đợt này
  3 cửa: S1/G1/D1)**; (6) watcher APPEND (đã sửa — giữ nguyên, kiểm
  lại bằng restart thử); (7) check-gate round264-t4 paths; (8)
  concurrency blanket sed OK (đã kiểm mọi chuỗi "262" đều là số đợt);
  (9) `mn=255` byte init trong probe — PHẢI giữ, không sed;
  (10) **file dive đổi tên theo số đợt** (`longA264-dive-264.mjs` —
  sed tên file thay cả 2 lần 263, phải kiểm tên sau copy như 263).
- **REBOOT #53 (~02:03:14Z, #233→#234, TRƯỚC khi mở đợt):** #233 sống
  tới 02:03:14Z; /tmp wipe theo reboot; T01-263 xác minh #53 độc lập
  (P3 KHÔNG phán lại); smoke + driver cùng boot #234, 5/5 OK att1;
  kit kiểm bằng `comm` trước khi chạy (không cần kiểm lại — không
  reboot giữa đợt). **Nợ 264:** nếu reboot giữa đợt, kiểm lại kit bằng
  `comm` + kiểm lại đường dẫn Chrome + khởi động lại watcher TRƯỚC
  khi chạy lại driver (như 262 đã làm); **lưu ý thêm:** run-all chạy
  long TRƯỚC khi kiểm json_ok nên long cũ sẽ bị ghi đè khi chạy lại —
  nếu muốn giữ JSON long cũ thì copy ra tên khác NGAY khi phát hiện
  reboot, trước khi chạy lại (P3-262 đã thử copy lúc 00:01:06Z nhưng
  ghi đè đã xong trước đó).
- **LỖI MÔI TRƯỜNG — chromium-1255 mất (lần 7):** probe 263 dùng
  chromium-1254 (Chrome for Testing 158.0.8127.18). Kit 264 cần kiểm
  lại đường dẫn Chrome TRƯỚC khi chạy smoke (cache playwright có thể
  đổi sau reboot/dọn cache — đường dẫn đúng là `chrome-linux64/chrome`).
- **LỖI QUY TRÌNH — BOOT_NUM:** đợt 263 chạy smoke KÈM
  `BOOT_NUM=234` + driver KÈM `BOOT_NUM=234`: **6/6 JSON có `boot.num`
  đúng** (smoke 234, driver 234) — không lặp lại lỗi 252 (thiếu BOOT_NUM).
- **LỖI QUY TRÌNH — clamp-scan:** `clamp-scan263.py` đã có trong
  `run-analysis263.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan263-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **W1: 0 episode BLOCKED đợt này** (khác 262: T4 mở W1 giữa đợt;
  giống 261: 0 episode): T4-263 không mở W1 nào theo chain-t4.log;
  phân tích 03:29:23–03:31:40Z không bị W1 ngắt (0 lần chạy lại).
- **ĐÍNH CHÍNH P4-262 ĐÃ ÁP DỤNG:** danh sách idx dpc=+2 trong §10.6
  lấy từ chính clamp-scan263-out.txt (không copy từ đợt trước) —
  xem §11.
- **Nợ 264:** (1) base N11b trong final264.py GIỮ list n=84 (1 điểm
  mới đợt 263: d 2,535 — kiểm median 2,369 / mean 3,008 KHỚP §10.3-263
  trước khi chạy); (2) kiểm kit bằng `comm` trước khi chạy + kiểm
  LẠI sau reboot (nếu có); (3) kiểm đường dẫn Chrome trước smoke
  (bài học chromium-1255); (4) đối chiếu P4 17/17 mục đợt 263 khi
  P4-263 nộp (nợ mới — P3-263 đã ghi số của mình ở §1/§10/§11, không
  phán thay); (5) theo dõi (A) ở ph 290,533 (ĐÃ TÁI DIỄN đợt thứ 2
  liên tiếp: 262 pass d 2 mẫu, 263 pass a 1 mẫu — xem §13.1) + drift
  (chuỗi cải thiện đề xuất 1 → 0 GÃY); (6) theo dõi J live biên hẹp
  nhất a 11,574 s + J12 phân biệt thật GIỮ 26; (7) sampler v2 đã
  KHÔNG CHẠY 2 đợt liên tiếp — theo dõi early-rate 264 (chuỗi BẬT
  GIỮ 0); (8) labellag (b) GIỮ 10 — T4-264 cần nộp output labellag để
  P3-264 đối chiếu (đợt này output T4 bị dọn, P3 không kiểm được).

## §15. Batch / stage (P3-263)

- LIMITS này: `docs/PHASE9_ROUND263_P3_LIMITS.md` (repo-1, text).
- File repo-1 đã tạo đợt này (stage trong
  `phase9-round263-p3.txt`): `docs/PHASE9_ROUND263_P3_LIMITS.md`,
  `benchmarks/reverse263/audio-probe-263.mjs`,
  `apps/web/src/lib/reverseAudio263P3.test.ts`.
- KHÔNG stage binary. KHÔNG push. Batch chờ user push cùng các đợt
  204–263.
