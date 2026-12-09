# PHASE9 ROUND 258 — P3 LIMITS

Đợt 258 = đợt thứ 66 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 11:35:51Z 08/12/2026 (18:35:51 +07 08/12). Hạn nộp sớm
~13:35:51Z, hạn cứng 14:35:51Z 08/12/2026 (21:35:51 +07 08/12). KHÔNG PUSH.

**Nhiệm vụ bàn giao (q)-257, parent quyết:** (1) **(A) HỒI PHỤC — chuỗi
vào đợt 0** (257 KHÔNG ĐẠT: 2 mẫu đơn lẻ pass c/d): chạy sampler v2 với
kit kiểm bằng `comm` TRƯỚC khi chạy + kiểm LẠI sau reboot (nếu có).
KHÔNG tự sửa luật sampler (f)-221. Khi đọc "drought 0 khoang" đối chiếu
thêm sample-interval max + ctxT jump. Tránh tải CPU nặng trong slot (A)
11:35:51–11:45:51Z (P2 cũng đã được dặn). (2) Drift S2: đo lại, tìm
nguyên nhân. Khi tính lại bộ ba drift dùng đúng luật dive (thô = over-bar
trước lọc lag; kept = `nOverBar` trong clusters JSON; KHÔNG dùng "S2
kept" của dive log). (3) N11b: base n=72 trong final258.py — GIỮ NGUYÊN
n=72 (3 điểm mới ở 257: a 1,948 / b 2,098 / d 2,316 — kiểm median 2,413 /
mean 3,083 KHỚP §10.3-257 trước khi chạy). Đối chiếu P4. (4) Kiểm đường
dẫn Chrome TRƯỚC smoke (chromium-1255 đã mất — bài học 257; 257 dùng
chromium-1254). (5) Ghi quét đồng thời S1/G1/D1 (§13 trong LIMITS) làm
bằng chứng DECODE — mốc giờ chính xác, danh sách file ngoài P3 đầy đủ
(T4 lấy quét này làm bằng chứng khi quét muộn bỏ sót mtime — tiền lệ
(h)-254/(3)-255). P3 là luồng DUY NHẤT được ghi trong cửa DECODE —
kiểm marker trước mọi lần ghi và ghi lại chính xác mọi file tạo/sửa
trong cửa S1/D1 vào LIMITS §13 để parent phán DECODE. (6) J live ph1 /
J15 / J12 / re-decode / demux pool / PFR / clamp như mọi đợt.
**BỔ SUNG GIỮA ĐỢT — REBOOT #43:** boot #223 CHẾT 11:42:49Z; boot mới
#224, btime 1796730169 (T7-258 xác minh độc lập). Kiểm LẠI kit bằng
`comm` sau reboot trước khi chạy tiếp; kiểm LẠI đường dẫn Chrome trước
smoke; /tmp có thể bị wipe — khôi phục phân tích từ log gốc trên đĩa.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-257 (agg `docs/PHASE9_ROUND257_LIMITS.md` 95.228 B /
  `5c22c701`, ĐỢT SẠCH #38, (q) parent-257 = 49).** r257 = 15/34/34/33;
  204–257 = 678/3.013/2.829/2.785. Chờ push 204–257 = 678 batch /
  3.013 entry / 2.829 đường dẫn / 2.785 file mới (+ 1 file oversize
  6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`, số phận
  chưa quyết).
- **REBOOT #43 GIỮA ĐỢT 258 (xác minh độc lập 2 phía):** đợt mở trên
  boot **#223** (btime 1796728219 = 11:10:19Z, boot_id
  `01d82b30-8cbf-4717-8637-dcf1f78bb85f` — kiểm lúc mở đợt 11:39Z,
  KHỚP brief). Lúc 11:43:53Z P3 phát hiện boot_id đã đổi thành
  `246141d5-b95c-43b6-84c9-afc1d1fd7c54`, `uptime -s` 11:42:49Z,
  btime 1796730169 → boot **#224** (reboot #43, #223→#224 lúc
  11:42:49Z — T7-258 xác minh độc lập, khớp từng số). Reboot xảy ra
  TRONG lúc P3 chạy suite (suite bị ngắt ở file thứ 10/18, chạy lại
  đủ sau reboot — xem dưới). **KHÔNG mất phép đo nào:** smoke +
  driver đều chạy HOÀN TOÀN trên #224 (smoke 11:46:30Z, driver
  11:49:49–12:20:59Z, đều sau reboot 11:42:49Z) — KHÔNG cần chạy lại.
  **/tmp KHÔNG bị wipe lần này** (`/tmp/orch258.sh` +
  `/tmp/analysis258-run.out` còn nguyên lúc kiểm 12:22:56Z) — nhưng
  mọi phân tích vẫn ghi vào `hidden_files/round258-p3/` (đĩa bền),
  không để bản duy nhất trong /tmp.
- **Kit 258 — đã tạo và kiểm bằng `comm` TRƯỚC khi chạy + kiểm LẠI
  sau reboot:** kit round258-p3 ban đầu KHÔNG tồn tại. P3 tự tạo bằng
  cách copy 27 file script từ round257-p3 + sed 257→258, theo đúng thủ
  tục P3-256/257. 27 file: ab-nofix258.ts, analyze258.py,
  check-gate258.sh, clamp-scan258.py, concurrency258.py,
  decode-scan258.py, drule258.py, early-rate-watcher258.sh,
  early-rate258.py, extract258.py, final258.py, flush-pool258.py,
  jlive258.py, longA258-dive-258.mjs, mp4AudioDemux.ts, pf258.py,
  r2p258.py, reverseAudio.ts, reverseAudioPartial.ts,
  reverseAudioWiring-258-NOFIX.ts, run-all258.sh, run-analysis258.sh,
  run-normal-long258.sh, run-normal-once258-w1safe.sh,
  run-smoke258.sh, run-suite258.sh, write-limits258.sh (26 file
  trong §0-257 + decode-scan257.py — file này đã có trong kit 257
  nhưng không nằm trong danh sách 26 của §0-257; 258 đếm đủ 27).
  Bẫy sed đã sửa (tương tự 257): (1) `range(208,258)` →
  `range(208,259)` trong drule258.py + final258.py; (2) tuple
  flush-pool thêm 257 lại → (…, 255, 256, 257, 258) (blanket sed đã
  biến 257 thành 258, mất 257); (3) r2p258.py thêm lại dòng glob
  round257 (sau dòng round256 — blanket sed đã biến dòng round257
  thành round258) + glob round258; (4) base N11b trong final258.py
  GIỮ NGUYÊN n=72 — đã kiểm độc lập bằng python TRƯỚC khi chạy:
  n=72, median=2,4125→2,413, mean=3,083, DAT=64/72, KHỚP §10.3-257;
  comment base cập nhật "qua dot 257 … GIỮ NGUYÊN — 3 điểm mới a
  1,948 / b 2,098 / d 2,316"; (5) band clamp-scan (iii)
  [300,1,300,6] đã có; (6) clamp-scan có trong run-analysis258.sh;
  (7) poll interval 257 ms → 258 ms (probe `pollStepMs: 258`,
  `Math.min(258, …)`, comments).
  `concurrency258.py` dùng sed targeted riêng (chỉ các ref vòng:
  P3-257, flush-pool257, conc257, round257-p3, concurrency257);
  `mn=255` trong probe là byte init (Uint8 min) — PHẢI giữ, không
  sed (đã kiểm: probe 258 còn đúng `mn=255` ×2). Compile check:
  py_compile tất cả .py, bash -n tất cả .sh, node --check .mjs —
  đều OK.
  **`comm` kiểm kit: 27/27 KHỚP HOÀN TOÀN** — kiểm lần 1 trước khi
  chạy (11:40Z) VÀ kiểm LẠI sau reboot #43 (11:44:03Z, py_compile
  lại OK, gate CLEAR). `reverseAudio.ts` trong kit md5
  `3130b485e875bfe2b644b21933a91657` = đúng md5 post-fix 255;
  `reverseAudioWiring.ts` trong kit md5
  `af64718cf2e1b63fa6cc56ae701da7f0` (không đổi từ 254).
- **Chromium:** 1255 vẫn vắng; probe dùng chromium-1254 (Chrome for
  Testing 158.0.8127.18, kiểm `--version` OK — kiểm đường dẫn Chrome
  TRƯỚC smoke theo nợ 257, VÀ kiểm LẠI sau reboot #43 lúc 11:43:57Z
  — vẫn OK, đường dẫn `chrome-linux64/chrome`). Video
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` còn
  (60.176.543 B).
- **File repo-1 đã tạo (trước S1, gate CLEAR):**
  `benchmarks/reverse258/audio-probe-258.mjs` (mới, 11:40Z — copy từ
  reverse257 + blanket sed; `node --check` OK; chỉ còn `mn=255` ×2
  (byte init, đúng); chromium-1254; pollStepMs 258; KHÔNG còn chuỗi
  "257" nào; md5 `7735b1b64eb68962303b695a46b39b44`);
  `apps/web/src/lib/reverseAudio258P3.test.ts` (mới, 11:40Z — copy từ
  test 257 + blanket sed, 0 chuỗi "257"; md5
  `cb406d30cbb7f1078cfd5dd6e31769ab`).
  **`reverseAudio.ts` trong repo KHÔNG ĐỔI so với 257: md5
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255);
  `reverseAudioWiring.ts` md5 `af64718cf2e1b63fa6cc56ae701da7f0`
  (không đổi từ 254). Không có fix code mới ở 258 — fix (A) của 255
  vẫn đứng.**
- **Build 11:42:19Z: `npm run build` exit=0, tsc 0 lỗi, vite built
  23,40 s. Bundle duy nhất `index-CRvYlVlt.js` (md5
  `5f134995b367bd5c2fdd30239df4fc2e`) — byte-identical với build
  256/257** (nguồn không đổi sau fix 255). **NHƯNG bundle này KHÔNG
  PHẢI bundle được đo:** P1-258 run A rebuild dist lúc **11:47:04Z,
  GIỮA smoke** (xem §13.3) → bundle thành `index-DADCQ5Ks.js` (md5
  `6d3aec53dc0e029341b848e8377afc7c` — bundle TIME của P1). Smoke đo
  trên CẢ HAI bundle (before CRvYlVlt → after DADCQ5Ks); driver đo
  HOÀN TOÀN trên DADCQ5Ks (before = after ở cả 5 pass). P1 rebuild
  LẠI dist 12:26–12:30Z (sau D1, trong lúc P3 phân tích) — bundle
  vẫn byte-identical `6d3aec53` (kiểm 12:37:53Z). Xem §13.3 + §1 về
  hệ quả.
- **Suite 11:46:13Z (chạy lại đủ sau reboot — lần 1 bị reboot ngắt ở
  file 10/18): 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio258P3 9/9). **AB-NOFIX 11:46:24Z: PASS** — bản trước-fix
  tái hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1, pc+1,
  hlr+0; lần lặp 2 pc+0, hlr+1, pf+0; segOffset=30040, outsideBy=67.
- **Cửa DECODE thật 258:** S1 **[11:46:30Z, 11:49:34Z]** (smoke att1
  exit=0 — KHÔNG có cửa ABORTED ở 258, smoke lần đầu đã qua);
  G1 **[11:49:34Z, 11:49:49Z]** 15 s; D1 **[11:49:49Z, 12:20:59Z]**
  (31m10s). Driver **5/5 OK att1** (long 11:54:49Z, a 12:03:29Z, b
  12:10:39Z, c 12:16:04Z, d 12:20:59Z; marker GO 12:20:59Z). Không
  retry, không abortedW1. Marker S1 = +10m39s sau mở đợt, SAU mốc 10
  phút 11:45:51Z (39 s) — KHÔNG SỚM.
- **(A) cơ chế 258: 2 mẫu đơn lẻ ở 2 pass (c 674, d 673), 0 chuỗi ≥3**
  → (A) KHÔNG ĐẠT — xem §1, §10.7, §13.1. Lần thứ 3 liên tiếp sự
  kiện (A) xảy ra ở cùng ph 290,533 ở pass c+d (256: ph 290,333;
  257 + 258: ph 290,533). Đề xuất chuỗi (A) GIỮ 0. Parent quyết FINAL
  ở §14.2-258.
- **Tải máy đợt này NẶNG HƠN 257 rõ rệt:** loadPreClick smoke 7,85
  (257: 0,65); load1 trong D1 tăng dần (pass d mean 4,42, max 5,46;
  pass c mean 2,20); load cuối pass long 5,32 / d 4,60 (257: long
  2,78 / d 0,32–4,05). Decode đầu 2,020–3,010 ms (257: 1,765–3,798
  ms); flush ≥6 s ph1 0/33 (257: 0/34); drift S2 TỆ HƠN (xem §10.9)
  — máy bận là nguyên nhân dẫn đầu cho drift tệ hơn, KHÔNG phải fix
  code (không có fix code mới ở 258; bundle driver là TIME, không
  phải frame-2 — xem §1). P2 được dặn không chạy ffmpeg trong slot
  (A); slot (A) 11:35:51–11:45:51Z chỉ có build (11:42:19Z, 23 s) +
  suite nhẹ — nhưng reboot #43 (11:42:49Z) + P1 runA (build 11:47Z)
  làm máy bận ngay sau slot.
- **Gate kiểm trước mọi lần ghi:** 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round258-t4/W1-ACTIVE,
  hidden_files/DECODE-MEASURING, round258-t4/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — đều absent lúc kiểm (gate CLEAR lúc
  11:40Z trước khi ghi repo, 11:44:03Z sau reboot, 12:21:47Z trước
  phân tích, 12:38:16Z trước khi ghi LIMITS).

## §1. Verdict — ĐO MỚI 258 (parent quyết FINAL ở §14.2-258)

- **(A) KHÔNG ĐẠT — 2 MẪU ĐƠN LẺ Ở 2 PASS, 0 CHUỖI ≥3, CHUỖI GIỮ 0:**
  RMS=0 (A) sau tiếng đầu (pha 1): long **0**, a **0**, b **0**, c **1
  mẫu idx=[674]**, d **1 mẫu idx=[673]**, smoke **0**; 0 chuỗi ≥3 ở mọi
  pass. 2 sự kiện đơn lẻ — khoang đói tick 1,03 s (pass c) và 1,03 s
  (pass d), playhead đóng băng ở ph 290,533, ctxT nhảy +0,879 s /
  +0,848 s, mỗi sự kiện chỉ 1 mẫu RMS=0 rồi âm thanh trở lại ngay mẫu
  sau (c idx 675 rms=0,3196, playOk 26→27, holdLoopRestart 0→1,
  restart GIỮ 12; d idx 674 rms=0,3164, playOk 29→30,
  holdLoopRestart 0→1, restart GIỮ 19). **KHÔNG phải chữ ký
  disconnect 254** (không playFalse, không segment cũ bị disconnect;
  fix bỏ `setTimeout` vẫn tại chỗ, md5 đã kiểm; unit G/H PASS trên
  code hiện tại — xem §13.1). Khác 257: khoang đói NGẮN HƠN
  (1,03 s vs 1,56/1,93 s) nhưng vẫn thành mẫu RMS=0 — vì playhead
  đóng băng ở cùng vùng hold ph 290,533; tải đợt này NẶNG HƠN 257
  nhưng khoang đói lại ngắn hơn — tải hệ thống KHÔNG giải thích được
  độ dài khoang (xem §13.1). Đề xuất chuỗi (A) GIỮ 0 (đã 0 sau 256).
  **Parent quyết ở §14.2-258.** Chi tiết đầy đủ ở §10.7 + §13.1.
- **Sampler v2 KHÔNG CHẠY:** early-rate long+a **0/15 = 0,0% ≤ 15%**
  (long 0/9 + a 0/6 flush ≥6 s) → QUYẾT KHÔNG CHẠY (watcher tính
  12:03:34Z); KHÔNG có cờ `SAMPLER258-ON`; KHÔNG có file conc258-*.log
  nào (sampler không khởi động — n=0); decode 258 có 48 sự kiện decode
  (ph1 33 + ph2 15), tất cả KHÔNG có số liệu sampler ("?"). Đề xuất
  chuỗi sampler BẬT GIỮ 0 (đã 0 sau 257 — đứt ở 257, 258 vẫn đứt).
  **Parent quyết ở §14.2-258.** Xem §10.4.
- **BUNDLE — CẢNH BÁO QUAN TRỌNG NHẤT ĐỢT NÀY (parent quyết):**
  driver 258 đo HOÀN TOÀN trên bundle **TIME `index-DADCQ5Ks.js`
  (md5 `6d3aec53`)**, KHÔNG PHẢI bundle frame-2 `index-CRvYlVlt.js`
  (md5 `5f134995`) mà parent đã quyết GIỮ (REVERT frame-2, quyết
  (j)-256/(a)-257). P1-258 run A rebuild dist lúc 11:47:04Z, giữa
  smoke, lật bundle ngay trong S1. Theo tiền lệ O8-257 ("chỉ nâng
  chuỗi khi bundle được đo LÀ bundle cuối sẽ giao"), các verdict
  (A)/drift/J/N11b đợt này đo trên bundle TIME — parent quyết xem
  chúng có được mang sang bundle frame-2 cuối hay không; P3 GHI NHẬN
  số đo làm bằng chứng, KHÔNG tự quyết chuyển chuỗi. Smoke đo trên
  cả hai bundle (before CRvYlVlt → after DADCQ5Ks) nên các số smoke
  chỉ là tham chiếu hỗn hợp, không đồng nhất nội bộ.
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **2.053** /
  smoke 224; loopAheadAdopted driver **537** / smoke 52;
  holdLoopRestart driver **2** (c 1, d 1 — lần 2 liên tiếp > 0; 257
  cũng 2) / smoke 0. playOk Δ toàn-pass driver **1.518** / smoke 172;
  pha-1-only driver **1.050** / smoke 79. playFalse 0 mọi pass/pha.
  Tổng "lần nối đoạn" = playOk + Adopted = 1.518 + 537 = 2.055
  (driver) — cùng bậc với 2.049 ở 257.
- **Decode/flush:** decode đầu long 2.020 ms, a 2.289 ms, b 2.230 ms,
  c 2.019 ms, d 2.097 ms, smoke 3.010 ms (flush 2.292 ms); J live
  ph1 28/28, 0 trượt; **flush ≥6 s ph1 0/33, mọi pha 0/48** (257:
  0/34, 0/49); drift S2 TỆ HƠN (xem §10.9).
- **Smoke 258 (S1 thật [11:46:30Z, 11:49:34Z], exit=0 — NHƯNG đo trên
  2 bundle, xem trên):** records 3.760 (ph1 1.520 + ph2 2.240);
  sounding 3.449, RMS 0,1395–0,4486; playOk Δ toàn-pass 172 /
  pha-1-only 79; playClamped 5; playFalse 0; pfr 0; frozen rec
  2.313/3.760; decode đầu 3.010 ms (flush 2.292 ms); LOADTRACE n=332
  (258 ms/mẫu), cpuBusy% mean 50,2; loadPreClick 7,85; rebuild ph1
  n=1 max 2.815 ms; demux max ph2 529 ms; THO FROZEN med 0,196. G1
  15 s (11:49:34–11:49:49Z).
- **Suite 258: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio258P3 9/9 PASS; tsc 0 lỗi). **AB-NOFIX: PASS** (xem §0).
- **Driver 258 (D1 [11:49:49Z, 12:20:59Z], 31m10s — dài hơn 257 do
  máy bận, chờ load rảnh giữa các pass): 5/5 OK att1** (long 11:54:49,
  a 12:03:29, b 12:10:39, c 12:16:04, d 12:20:59; marker GO 12:20:59Z).
  Không retry, không abortedW1. BOOT_NUM=224; 6/6 JSON driver + smoke
  có `boot.num = 224` (bootId `246141d5-…`, btime 1796730169).
- **Records tổng 258: 43.612** (driver 39.852 + smoke 3.760).
  **playFalse 0** mọi pass/pha. playOk Δ toàn-pass driver **1.518** /
  smoke **172**; pha-1-only driver **1.050** / smoke **79** (xem §11
  về 2 định nghĩa + loopAheadAdopted làm số loop mới).
- **J live ph1: 28/28, 0 trượt** (long 8, a 5, b 5, c 5, d 5) — xem
  §10.1.
- **J15: 0/1.426, biên 0,318 s KHÔNG ĐỔI (lần thứ 23)**; J15>15 s: 591
  (257: 591, GIỮ); phân biệt thật 6 (GIỮ); J12>12 s: 729 (257: 729,
  GIỮ); phân biệt thật **25 (GIỮ)** — xem §10.2.
- **N11b: +3 điểm mới** (a 2,289 s; b 2,230 s; d 2,097 s); **n 72 →
  75; median 2,413 → 2,380 s; mean 3,083 → 3,048 s; ĐẠT 67/75** — xem
  §10.3.
- **Re-decode [270,300]: 5/5 nhanh hơn** (long −10; a −375; b −134;
  c −450; d −235 ms); **lũy kế 149/195 → 154/200** — xem §10.8.
- **RMS=0 (A): 2 mẫu (pass c + pass d) — KHÔNG ĐẠT** (xem trên); PFR:
  **0/321** (lũy kế 315 + 6).
- **Clamp: 54 bước driver, Δ62 — 54 (iii) + 0 KHAC + 0 (i)** (band
  [300,1,300,6] giữ từ 253; quy ước toàn-pass như 257); smoke 4 bước
  Δ5 (4 (iii) + 0 KHAC). Ph1-only: driver 27 bước, Δ33; smoke 2
  bước, Δ2. replay ph≤270,6 (sự kiện clamp): driver 0, smoke 0 → 0.
  **Clamp (i) = 0 đợt thứ 8 liên tiếp** — xem §10.6.
- **Flush ≥6 s: ph1 0/33, mọi pha 0/48** — xem §10.5.
- **Demux >900 ms: 0 sự kiện mới** → **pool GIỮ 70** — xem §10.8.
- **Sampler v2: KHÔNG CHẠY** (early-rate 0/15 = 0,0% ≤ 15%; xem
  §10.4). Chuỗi sampler BẬT đề xuất GIỮ 0 (đã đứt ở 257).
- **Drift S2: 74 cụm / 676 thô / 676 lọc — TỆ HƠN** (257:
  71/554/552) — đề xuất chuỗi cải thiện **1 → 0 (ĐỨT)**; nguyên nhân
  dẫn đầu: máy bận trong D1 (xem §10.9).
- **Quét DECODE cửa S1/G1/D1 258: xem §13** — S1: 20 file ngoài P3
  (P1 7 + T5 7 + T7 3 + T01 1 + T56 1 + P4 1); G1: 2 file ngoài P3
  (T5 1 + T4 1 — G1 0 F theo tiền lệ); D1: 2 file ngoài P3 (T5 2).
  Đề xuất DECODE 258 (parent phán): **101 → 107 (6 F — 1 F mỗi nhóm
  có file trong S1: P1, T5, T7, T01, T56, P4; D1 không thêm nhóm mới)**.
  Lưu ý: quét 12:35Z KHÔNG còn thấy dist rebuild 11:47:04Z trong S1
  (P1 rebuild lại 12:26–12:30Z làm mtime/birth bị ghi đè — xem
  §13.3); T4 lấy quét này + bằng chứng bundle-flip làm bằng chứng.
  **repo-1: 0 file đổi trong S1/D1 theo quét** (nhưng dist rebuild
  trong S1 bị quét bỏ sót do ghi đè mtime — xem §13.3).
- **BOOT_NUM=224 đã kèm — 6/6 JSON driver + smoke có `boot.num = 224`**
  (bootId `246141d5-…`, btime 1796730169).

## PHẦN A — ĐO MỚI 258 (phân tích 12:22:11Z, script kit 258 trên JSON gốc)

### §10.1 J live 258 — 28/28, 0 trượt

- long: ph1 rebuild n=8, 0 trượt, max 3.182 s, first 2.020 s.
- a: n=5, 0 trượt, max 2.400 s, first 2.289 s.
- b: n=5, 0 trượt, max 2.606 s, first 2.230 s.
- c: n=5, 0 trượt, max 2.019 s, first 2.019 s.
- d: n=5, 0 trượt, max 2.291 s, first 2.097 s.
- Smoke: ph1 n=1, max 2.815 s (không tính vào 28 driver).
- **TỔNG J live ph1 driver: 28 rebuild, 0 trượt.** Biên hẹp nhất ph1:
  long 11,818 s (rebuild #5 decode 3.182 s, preload 15 s); a 12,600 s
  (rebuild #4 decode 2.400 s, preload 15 s); b 12,394 s (rebuild #5
  decode 2.606 s, preload 15 s); c 13,085 s (rebuild #4 decode 1.915 s,
  preload 15 s); d 12,709 s (rebuild #4 decode 2.291 s, preload 15 s).
  Decode đầu chậm hơn 257 một chút ở pass long (2.020 s vs 1.765 s —
  máy bận) và vẫn 0 trượt — J live chịu được cả tải nặng lẫn máy yên;
  biên hẹp nhất 11,8 s trở lên ở mọi pass (preload 15 s vẫn đủ rộng).

### §10.2 J15 / J12 258 — 0/1.426, biên 0,318 s KHÔNG ĐỔI (lần thứ 23)

- Pool: 235 file, 1.426 rebuild (+28 mới so với 1.398 đợt 257, 0 MISS
  mới — cả 28 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.426; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 23. J15>15 s: 591 (257: 591, GIỮ); phân biệt thật
  6 (257: 6, GIỮ) — không có case mới nào.
- J12>12 s: 729 (257: 729, GIỮ); phân biệt thật **25 (257: 25, GIỮ)** —
  không có case mới nào (case mới nhất vẫn 256-long #9→#10).
- Vọt >2×: 87 cặp toàn pool; mới đợt 258: 0 cặp. Không có cặp nào >3×
  mới (>3× toàn pool: 7 cặp).
- Drule: D12 trượt 3/1.426 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.426; D18 trượt 0/1.426; K5/K6/K7
  trượt 0/1.426 (kích hoạt nhanh-3× K6 88,1% / K7 81,3%). K8 trượt
  11/1.426 — 0 mới (mới nhất vẫn 255-b #1); K8 là luật yếu hơn, chỉ
  ghi nhận, không đổi verdict.

### §10.3 N11b 258 — +3 điểm mới, n 72 → 75

- long: decode-đầu 2.020 ms, loadPreClick 2,92 → KHÔNG eligible (tham
  chiếu).
- a: decode-đầu 2.289 ms, loadPreClick 0,38 → **TÍNH** (+1 điểm mới).
- b: decode-đầu 2.230 ms, loadPreClick 0,38 → **TÍNH** (+1 điểm mới).
- c: decode-đầu 2.019 ms, loadPreClick 1,42 → KHÔNG tính (> 1,2).
- d: decode-đầu 2.097 ms, loadPreClick 0,25 → **TÍNH** (+1 điểm mới).
- **n 72 → 75; median 2,413 → 2,380 s; mean 3,083 → 3,048 s; ĐẠT
  67/75.** Base list trong final259.py GIỮ NGUYÊN (n=75 — kiểm median
  2,380 / mean 3,048 KHỚP §10.3-258 trước khi chạy; 3 điểm mới a 2,289 /
  b 2,230 / d 2,097 đã nằm trong sorted list của final258). Lần thứ 2
  liên tiếp có 3 điểm mới (257 cũng +3) — loadPreClick xuống dưới
  ngưỡng 1,2 ở 3/5 pass dù máy bận hơn (các pass a/b/d chờ load rảnh
  trước khi launch — phương pháp chờ trip phát huy).

### §10.4 Sampler v2 258 — KHÔNG CHẠY (early-rate 0/15 = 0,0% ≤ 15%)

- Early-rate long+a: long 0/9 + a 0/6 = **0/15 = 0,0% ≤ 15% → QUYẾT
  KHÔNG CHẠY** sampler v2 cho b/c/d (luật (f)-221). Watcher tính đúng
  và quyết đúng 12:03:34Z (log `early-rate258.log`: "QUYET: KHONG chay
  sampler v2 (<= 15%)"); KHÔNG có cờ `SAMPLER258-ON` (kiểm trực tiếp
  trên đĩa — file không tồn tại); 5 pass đều không ghi "sampler v2 BAT"
  trong log.
- **`concurrency258.py` CÓ trong kit 258** (compile OK, đã kiểm bằng
  `comm` 27/27 trước khi chạy VÀ kiểm lại sau reboot #43, xem §0) —
  lỗi 255 không tái diễn; chỉ là early-rate không đủ ngưỡng nên sampler
  không được khởi động. **KHÔNG tự sửa luật sampler (f)-221.** Cả 5 pass
  đều không có file conc258-*.log nào (sampler không khởi động — n=0 mẫu).
- Decode 258 có **48 sự kiện decode** (ph1 33 + ph2 15), tất cả KHÔNG
  có số liệu sampler ("?" — sampler không chạy). Không có hệ số Pearson
  nào để báo cáo đợt này (n=0 mẫu có số liệu).
- **Chuỗi sampler BẬT đề xuất GIỮ 0** (251, 252 bật; 253/254/255 đứt;
  256 bật lại; 257 đứt; 258 vẫn đứt). Parent quyết ở §14.2-258. Kit 259
  giữ `concurrency259.py` + kiểm `comm` (xem §14).

### §10.5 Flush 258 — 0/33 ph1, 0/48 mọi pha

- Flush ≥6 s ph1: long 0/8, a 0/5, b 0/5, c 0/5, d 0/5 → **0/33**
  (mọi pha 0/48). Flush chậm nhất đợt không còn ý nghĩa "chậm" — mọi
  decode đều dưới 6 s; decode đầu chậm nhất đợt chỉ 3.010 ms (smoke)
  / 2.289 ms (driver, pass a); decode ph1 chậm nhất 3.182 ms (long
  rebuild #5).
- Pool flush (208–258): lần đầu (cold) n=212 med 2.386 ms mean 3.091 ms
  max 17.898 ms; rebuild n=1.342 med 3.236 ms mean 4.247 ms max
  16.669 ms; re-decode ph2 n=207 med 1.920 ms mean 2.498 ms max
  11.486 ms; tất cả ph1 n=1.554 med 3.101 ms mean 4.089 ms max
  17.898 ms. flush/tổng decode: med 0,85 mean 0,84 (n=2.253).
- Tương quan: flush~load1mean r=+0,199; flush~cpumean r=+0,382 (n=2.253)
  — tương tự 257 (+0,192 / +0,383); tải CPU vẫn giải thích một phần
  flush chậm trong pool. Theo load1: [0,1) med 2.331 ms (n=367); [1,2)
  med 2.866 ms (n=292); [2,5) med 2.582 ms (n=976); [5,8) med 3.581 ms
  (n=535); [8,100) med 5.234 ms (n=83) — các số này từ
  flush-pool258-out.txt (pool 230 file).
- Lưu ý pool: flush-pool258.py đếm 230 file (257: 225 — +5 file JSON
  đợt 257 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235).

### §10.6 Clamp / playFalse 258 — 54 bước driver, 0 (i); 0 KHAC

- Theo pass (clamp-scan258, band (iii) [300,1,300,6] giữ từ 253; quy ước
  toàn-pass như 257): a 7 bước (Δ9), b 12 bước (Δ15), c 11 bước (Δ12),
  d 11 bước (Δ13), long 13 bước (Δ13), smoke 4 bước (Δ5).
  **Tổng driver 54 bước, Δ62; tổng cả smoke 58 bước, Δ67.** Probe KET
  LUAN Δs khớp clamp-scan Δs từng pass (playClamped toàn-pass: a 9 /
  b 15 / c 12 / d 13 / long 13 / smoke 5). Các bước dpc=+2: a ph1 idx
  156 + ph2 idx 5034; b ph1 idx 171 + ph2 idx 5213 + idx 5256; c ph2
  idx 5153; d ph1 idx 171 + ph2 idx 4959; smoke ph2 idx 1693 — Δ − bước
  khớp từng pass (long: 13 bước toàn +1, không có bước +2).
- Ph1-only (so sánh cùng phạm vi với (A)/J live): driver **30 bước,
  Δ33** (a 4/Δ5, b 7/Δ8, c 5/Δ5, d 7/Δ8, long 7/Δ7); smoke ph1 2 bước,
  Δ2. Analyze counters Δ playClamped ph1 khớp clamp-scan ph1 từng pass
  (long 7 / a 5 / b 8 / c 5 / d 8 / smoke 2).
- Phân loại 54 sự kiện driver: **54 mép trên (iii) + 0 KHAC + 0 mép
  dưới (i)**. Smoke: 4 (iii) + 0 KHAC. playFalse 0 mọi pass/pha;
  replay ph≤270,6 (sự kiện clamp): **driver 0**, smoke 0 → **0**.
- **Clamp (i) = 0 đợt thứ 8 liên tiếp** (chuỗi 1 lần/đợt ở 248/249/250
  đã đứt ở 251 và KHÔNG nối lại).

### §10.7 RMS=0 (A) / PFR 258 — 2 mẫu (pass c + pass d), 0 chuỗi — KHÔNG ĐẠT

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **0** mẫu, b **0**
  mẫu, c **1 mẫu [674]**, d **1 mẫu [673]**, smoke **0** mẫu; 0 chuỗi
  ≥3 ở mọi pass. Tiếng đầu: long idx 137, a idx 118, b idx 105, c idx
  157, d idx 160, smoke idx 143 (mẫu RMS=0 TRƯỚC tiếng đầu — nội dung
  chưa phát, không tính theo lệ (A)).
- Chi tiết sự kiện pass c (JSON gốc, ph1): idx 673 t=25.071,3 ms
  ctxT=15,192 tick=572 ph=290,533 rms=0,2018 → idx 674 t=26.105,1 ms
  ctxT=16,071 tick=573 ph=290,533 **rms=0** → idx 675 t=26.562,2 ms
  ctxT=16,533 tick=574 ph=290,533 rms=0,3196, playOk 26→27,
  holdLoopRestart 0→1, restart GIỮ 12 (âm thanh trở lại ngay). Analyze
  xác nhận: "(A) bat-ky-mau=1 [674]; (B) chuoi>=3=0".
- Chi tiết sự kiện pass d (JSON gốc, ph1): idx 672 t=24.920,6 ms
  ctxT=15,003 tick=563 ph=290,533 rms=0,3155 → idx 673 t=25.946,3 ms
  ctxT=15,851 tick=565 ph=290,533 **rms=0** → idx 674 t=26.060,8 ms
  ctxT=15,972 tick=566 ph=290,533 rms=0,3164, playOk 29→30,
  holdLoopRestart 0→1, restart GIỮ 19 (âm thanh trở lại ngay). Analyze
  xác nhận: "(A) bat-ky-mau=1 [673]; (B) chuoi>=3=0".
- **KHÔNG ĐẠT — đề xuất chuỗi (A) GIỮ 0 (đã 0 sau 256).** Parent quyết
  ở §14.2-258. Cơ chế xem §13.1: 2 sự kiện đơn lẻ, khoang đói tick
  1,03 s — KHÔNG phải chữ ký disconnect 254.
- PFR: 0 record pfr cả 6 pass → **0/321** (lũy kế 315 + 6). **Lệ PFR
  pha-1-only GIỮ.**

### §10.8 Re-decode / demux 258

- Re-decode [270,300]: long **−10 ms NHANH HƠN** (lần 1 decode 2.020 ms
  / flush 1.699 ms vs lần 2 decode 2.010 ms / flush 1.420 ms); a −375 ms
  (2.289 → 1.914); b −134 ms (2.230 → 2.096); c −450 ms (2.019 →
  1.569); d −235 ms (2.097 → 1.862); smoke −909 ms NHANH HƠN (3.010
  → 2.101; không tính vào 5 pass chính — smoke đo 40 s, hỗn hợp 2
  bundle). **5/5 nhanh hơn; lũy kế 149/195 → 154/200.** long nhanh hơn
  lần đầu sau 1 đợt chậm (257: +215 ms); a nhanh hơn lần thứ 5 liên
  tiếp; b nhanh hơn lần thứ 3 liên tiếp; c nhanh hơn lần thứ 3 liên
  tiếp; d nhanh hơn lần thứ 2 liên tiếp.
- Demux >900 ms — 0 sự kiện mới trong JSON 258 (max driver 624 ms ở
  pass long; max smoke ph2 529 ms — đều dưới 900 ms). **Pool demux>900 ms
  driver: GIỮ 70** (chỉ tính driver; smoke ngoài pool theo thiết kế từ
  đầu).

### §10.9 Drift S2 258 — TỆ HƠN (74 / 676 / 676), ĐỀ XUẤT CHUỖI 1 → 0 (ĐỨT)

- Cụm: long 19, a 19, b 13, c 13, d 10 → **74** (257: 71, +3).
- Over-bar thô: long 160, a 208, b 153, c 87, d 68 → **676** (257:
  554, +122).
- Kept/lọc: long 160, a 208, b 153, c 87, d 68 → **676** (257: 552,
  +124; bộ lọc lag bỏ 0 mẫu over-bar đợt này: thô = kept ở cả 5 pass;
  tổng mẫu bị lọc lag 46: long 11, a 12, b 6, c 10, d 7).
- **Bộ ba trên tính lại độc lập bằng python theo đúng luật dive
  (wrapDrift, lag-filter) trên JSON gốc — KHỚP số dive từng pass**
  (cụm = số CUM trong dive log; kept = `nOverBar` trong clusters JSON;
  thô = over-bar trước khi lọc lag). "S2 kept" trong dive log (số mẫu
  sau lọc S2: long 7.676 / a 4.649 / b 4.892 / c 4.745 / d 4.545) là
  số KHÁC — tổng mẫu phân tích, không phải số over-bar sau lọc.
- THO med/p90/max (probe KET LUAN, LOC-S2): long 0,115/0,315/0,893
  (lag 11); a 0,122/0,381/0,859 (lag 14); b 0,133/0,333/0,926 (lag 7);
  c 0,126/0,348/0,763 (lag 10); d 0,130/0,333/0,926 (lag 8); smoke
  0,126/0,415/0,859 (lag 8).
- THO med/p90/max (analyze): long FROZEN 0,133/0,381/0,893, MOVING
  0,085/0,159/0,744; a FROZEN 0,148/0,452/0,859, MOVING 0,096/0,167/
  0,619; b FROZEN 0,156/0,367/0,926, MOVING 0,107/0,193/0,893; c
  FROZEN 0,141/0,381/0,711, MOVING 0,096/0,167/0,530; d FROZEN
  0,152/0,415/0,593, MOVING 0,096/0,181/0,526; smoke FROZEN 0,196/
  0,452/0,693, MOVING 0,085/0,163/0,541.
- Sample interval max: long 701,1 ms, a 588,7 ms, b 568,8 ms, c
  **1.033,8 ms**, d **1.025,7 ms**; n>100 ms: long 39, a 24, b 21, c 29,
  d 28; smoke max 695,1 ms, n>100 ms 48.
- TICK DROUGHT: a n=1.638, b n=1.843, c n=1.679, d n=1.562, long
  n=2.609, smoke n=448; **drought ctxT ≥300 ms: 0 khoang mọi pass;
  ≥100 ms ctxT: 0** — schedule-ahead không bị drought đe dọa theo đúng
  định nghĩa của metric (xem §13.1 về hạn chế: metric này không đo
  khoang đói recorder).
- Drift TỆ HƠN sau 1 đợt cải thiện mạnh (252: 111/633/624 → 253:
  68/436/431 → 254: 39/236/235 → 255: 102/684/675 → 256: 128/964/947 →
  257: **71/554/552** → 258: **74/676/676**). **Nguyên nhân dẫn đầu:
  máy bận trong D1** — load1 trong lúc đo tăng dần (pass d mean 4,42,
  max 5,46; load cuối pass long 5,32 / d 4,60; 257: 0,32–4,05); P1
  rebuild + chạy headed-parity trong D1; FROZEN med tăng 0,13–0,17
  (257) → 0,13–0,16 (258, riêng smoke 0,196). Drift và (A) độc lập
  lần nữa: drift tệ hơn trong khi (A) vẫn đúng 2 mẫu (257 thì ngược
  lại: drift cải thiện mạnh trong khi (A) cũng 2 mẫu). J live vẫn 0
  trượt. Đề xuất: chuỗi cải thiện drift **1 → 0 (ĐỨT)** (chuỗi 0 → 1
  của 257 đã được parent chấp nhận ở (k)-257, nay đứt). Parent quyết
  ở §14.2-258.

## §11. Đối chiếu P3↔P4 đợt 257 — ĐẾM LẠI ĐỘC LẬP 17/17, KHỚP P3-257 (nợ §11-257 ĐÃ ĐÓNG)

- **P4-257 ĐÃ NỘP** (`docs/PHASE9_ROUND257_P4_LIMITS.md`) và **parent-257
  (k) đã ghi: P4-257 đối chiếu xong đợt 257, KHỚP P3-257 TỪNG SỐ — nợ
  đối chiếu 17/17 ĐÃ ĐÓNG cả hai phía.** P3-258 kiểm lại độc lập từ
  phía P3 bằng cách **đếm lại 17/17 mục §11-257 từ JSON gốc 257 bằng
  kit 257** (pf257.py + python đọc trực tiếp countersEnd/recCount/pfr
  + clamp-scan257-out.txt; chạy 12:33–12:35Z 08/12) — **KHỚP P3-257
  §1/§10 TỪNG SỐ:**
  - Records driver (len(records)): long 10.587 / a 7.464 / b 7.155 /
    c 7.321 / d 7.777 → **driver 40.304**; smoke 4.273; tổng 44.577.
    (recCount trong JSON nhỏ hơn len(records) 1 mỗi pass — như mọi đợt.)
  - playOk Δ toàn-pass (countersEnd.playOk): driver **1.548** (long
    417 / a 278 / b 280 / c 287 / d 286) / smoke **174**.
  - playOk Δ pha-1-only (Δ counters trên records ph1 có `c`, theo
    pf257.py): driver **1.076** (long 322 / a 188 / b 186 / c 190 /
    d 190) / smoke **77**.
  - loopAhead: Scheduled driver 2.046 (long 536 / a 379 / b 382 /
    c 375 / d 374) / smoke 234; Adopted driver **501** (long 119 /
    a 101 / b 102 / c 89 / d 90) / smoke 60; holdLoopRestart driver 2
    / smoke 0.
  - Clamp (iii) [300,1,300,6]: driver 53 bước, Δ59 (long 8/Δ10,
    a 11/Δ11, b 11/Δ12, c 12/Δ14, d 11/Δ12 — đếm lại từ
    clamp-scan257-out.txt: 64 bước tổng, driver 53 + smoke 11);
    smoke 11 bước, Δ12; KHAC 0; (i) 0.
  - RMS=0 (A) pha 1: long 0, a 0, b 0, c 1 [712], d 1 [648], smoke 0 →
    **2**; playFalse 0 mọi pass/pha; PFR 0/315 (0 record pfr cả 6 pass).
  - Kiểm chéo thêm (không thuộc 17 mục): N11b n=72, median 2,413,
    mean 3,083, DAT 64/72, +3 điểm mới (KHỚP §10.3-257); flush ph1
    0/34 (KHỚP §10.5-257); demux 0 sự kiện mới (KHỚP §10.8-257).
- Các điểm P4-257 ghi độc lập KHỚP P3-257: **(A) = "2 mẫu đơn lẻ (c
  712, d 648), 0 chuỗi ≥3 — KHÔNG ĐẠT, chuỗi GIỮ 0"** (P4 §1/§3 —
  đúng, không lặp lại sai lầm của P4-256); `reverseAudio.ts` md5
  `3130b485…`, `reverseAudioWiring.ts` md5 `af64718c…`, bundle cuối
  md5 `5f134995…`; P4-AB 27 ✓ (FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0;
  NOFIX loop1 pc=1 po=1 hlr=0 pf=1 hbr=1 — cùng chữ ký AB-NOFIX của
  P3).
- **Kết luận: nợ đối chiếu 17/17 từ §11-257 ĐÃ ĐÓNG ở cả hai phía**
  (P4-257 đối chiếu + parent-257 (k) xác nhận; P3-258 đếm lại độc lập
  khớp 17/17). **Nợ mới cho 259:** P4-259 đối chiếu 17/17 mục đợt 258
  — P3-258 đã ghi số của mình ở §1/§10 để đối chiếu sau, không phán
  thay (số 258: records driver 39.852 / smoke 3.760; playOk toàn-pass
  driver 1.518 / smoke 172; ph1-only 1.050 / 79; Scheduled 2.053 /
  224; Adopted 537 / 52; holdLoopRestart 2 / 0; clamp driver 54 bước
  Δ62 / smoke 4 bước Δ5; (A) 2 mẫu [c 674, d 673]; playFalse 0; PFR
  0/321).

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 258: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 258: smoke 258 đo trên 2 bundle (CRvYlVlt → DADCQ5Ks,
  lật giữa chừng do P1 rebuild — xem §13.3) nên các số smoke 258 cũng
  KHÔNG ĐỒNG NHẤT nội bộ như smoke 251 (khác 257: smoke 257 đo trên 1
  bundle duy nhất); smoke 258 vẫn ngoài pool driver theo thiết kế (như
  mọi đợt) — các số smoke 258 chỉ là tham chiếu, không dùng cho pool.

## §13. (A) 258 + cửa DECODE S1/G1/D1 258 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 258 — marker KHÔNG SỚM, RMS=0 (A) 2 mẫu đơn lẻ: khoang đói tick, KHÔNG phải disconnect; khoang NGẮN HƠN 257 nhưng vẫn thành mẫu

- Marker DECODE đầu (smoke S1) 11:46:30Z = +10m39s sau mở đợt, SAU mốc
  10 phút (11:45:51Z) 39 s — KHÔNG SỚM. Cửa 258: S1 [11:46:30Z,
  11:49:34Z] (smoke att1 exit=0 — không có cửa ABORTED), G1 15 s
  [11:49:34Z, 11:49:49Z], D1 [11:49:49Z, 12:20:59Z] (5/5 OK att1).
  Cửa thật trên đây lấy bằng marker thật trên đĩa (orchestrator +
  driver log), không theo giờ ước tính.
- RMS=0 (A) 2 mẫu đơn lẻ [c 674, d 673], 0 chuỗi ≥3 (xem §10.7) → (A)
  KHÔNG ĐẠT; đề xuất chuỗi (A) GIỮ 0 (đã 0 sau 256). Parent quyết ở
  §14.2-258.
- **Cơ chế sự kiện pass c (kiểm trực tiếp trên JSON gốc):**
  - idx 673 t=25.071,3 ms ctxT=15,192 tick=572 ph=290,533 rms=0,2018
    → idx 674 t=26.105,1 ms ctxT=16,071 tick=573 ph=290,533 rms=0 →
    idx 675 t=26.562,2 ms ctxT=16,533 tick=574 ph=290,533 rms=0,3196
    (playOk 26→27, holdLoopRestart 0→1, restart GIỮ 12).
  - 1 sự kiện đơn lẻ: khoang đói tick 1.033,8 ms (t nhảy 25.071,3 →
    26.105,1 ms; sample interval max 1.033,8 ms ở pass c), playhead
    đóng băng ở ph 290,533, ctxT nhảy +0,879 s, holdMaxSec nhảy
    1,582 → 2,360 → 2,540 → 3,051 s, rồi âm thanh trở lại ngay mẫu sau
    (playOk +1, holdLoopRestart +1 — KHÔNG restart như 256).
  - Wall time sự kiện ~12:12:51Z (tính từ revClickT 12:12:25Z + t
    26,1 s); load1 quanh đó 1,94–3,08, cpuBusy% vọt 85,5–95,9% lúc
    ~12:12:40–12:12:43Z (8–11 s TRƯỚC sự kiện — loadTrace, mẫu
    258 ms).
- **Cơ chế sự kiện pass d (kiểm trực tiếp trên JSON gốc):**
  - idx 672 t=24.920,6 ms ctxT=15,003 tick=563 ph=290,533 rms=0,3155
    → idx 673 t=25.946,3 ms ctxT=15,851 tick=565 ph=290,533 rms=0 →
    idx 674 t=26.060,8 ms ctxT=15,972 tick=566 ph=290,533 rms=0,3164
    (playOk 29→30, holdLoopRestart 0→1, restart GIỮ 19).
  - 1 sự kiện đơn lẻ: khoang đói tick 1.025,7 ms (sample interval max
    1.025,7 ms ở pass d), playhead đóng băng ở ph 290,533, ctxT nhảy
    +0,848 s, rồi âm thanh trở lại ngay mẫu sau.
  - Wall time sự kiện ~12:17:46Z; load1 quanh đó 2,63–3,59 (nặng),
    cpuBusy% 35–55% (có 1 cú vọt 87,4% lúc ~12:17:35Z, ~11 s trước
    sự kiện); load1 trung bình cả pass d 4,42 (max 5,46) — pass nặng
    nhất đợt.
- **Đối chứng — khoang đói KHÔNG thành RMS=0 (kiểm trực tiếp trên
  JSON gốc):**
  - Pass long, khoang lớn nhất 701,1 ms: idx 5313 t=127.662,4 ms
    ph 210,400 rms=0,3182 → idx 5314 t=128.363,5 ms ph 210,367
    rms=0,3393 — playhead VẪN TIẾN (ph 210,400 → 210,367), ctxT nhảy
    +0,502 s, mẫu sau khoang có rms bình thường (0,3393) — **0 mẫu
    RMS=0**.
  - Pass a, khoang lớn nhất 588,7 ms: idx 546→547, ph 290,667 →
    290,500 (playhead VẪN TIẾN), rms 0,3193 → 0,3174 — **0 mẫu RMS=0**.
  - **Điểm phân biệt (đứng vững đợt thứ 3):** ở c/d, playhead ĐÓNG
    BĂNG ở ph 290,533 trong khoang đói → recorder tỉnh dậy đọc rms=0
    (1 mẫu); ở long/a, playhead vẫn tiến trong khoang → recorder tỉnh
    dậy đọc rms bình thường. Playhead đóng băng là điều kiện để khoang
    đói thành mẫu RMS=0. Cả 2 sự kiện 258 đều ở cùng ph 290,533 và
    cùng khoảng t ~24,9–26,1 s (tính từ page load; ~13,6–14,1 s sau
    tiếng đầu theo wall) — cùng một vùng hold; 257 cũng đóng băng ở
    ph 290,533 (cùng vùng); 256 đóng băng ở ph 290,333 (cùng vùng,
    lệch 0,2 s). **Ba đợt liên tiếp (256/257/258) sự kiện (A) đều xảy
    ra ở vùng hold này, pass c (+d ở 257/258).**
- **KHÔNG phải chữ ký disconnect 254:** không playFalse, không segment
  cũ bị disconnect; fix bỏ `setTimeout` trong `playSegmentAt` vẫn tại
  chỗ — md5 `reverseAudio.ts` `3130b485e875bfe2b644b21933a91657` (đúng
  post-fix 255, kiểm 12:38Z); unit G/H PASS trên code hiện tại (suite
  148/148, xem §0). Nội dung audio gốc LOẠI TRỪ từ 254 vẫn đứng (ffmpeg:
  mean −9,9 dB mọi cửa sổ quanh các điểm lặng cũ).
- **Nguyên nhân dẫn đầu — CẬP NHẬT so với 257:** tải hệ thống KHÔNG
  giải thích được độ dài khoang. Khoang đói 258 chỉ 1,03 s (ngắn hơn
  hẳn 257: 1,56/1,93 s) dù máy NẶNG HƠN (load1 quanh sự kiện 1,94–3,59
  vs 0,36 ở pass d-257). Nhưng cpuBusy% vẫn vọt 85–96% quanh các sự
  kiện (Chrome tự bận, không phải hệ thống bận) — nghiêng về **Chrome
  main-thread scheduling (GC / renderer work)** hơn là tải hệ thống.
  Khoang đói ngắn hơn nhưng vẫn thành mẫu RMS=0 vì playhead đóng băng
  đúng vùng hold — độ dài khoang không phải yếu tố quyết định, vị trí
  đóng băng mới là yếu tố quyết định. Theo dõi ở 259: nếu khoang đói
  vẫn xuất hiện ở cùng vùng hold ph 290,533, cần đo sâu hơn về GC/
  main-thread (ví dụ: bật Chrome tracing quanh slot (A)) — hoặc xem
  xét liệu vùng hold này có đặc tính gì khiến playhead dễ đóng băng
  (nội dung audio tại ph 290,5 s?).
- **Hạn chế của metric drought (ghi rõ để 259 không hiểu nhầm — bài học
  §13.1-256/257 vẫn đứng):** analyze báo "drought ctxT >= 300 ms: 0
  khoang" ở MỌI pass — nhưng raw records có ctxT nhảy 15,192→16,071
  (+0,879 s) giữa idx 673→674 ở pass c và 15,003→15,851 (+0,848 s) ở
  pass d. Lý do: drought classifier chỉ đếm khoang mà counter `tick`
  của player KHÔNG tăng (dtick==0); khoang này có **dtick=+1 (c:
  tick 572→573) / +2 (d: 563→565)** — audio thread vẫn tick trong khi
  main-thread recorder đói — nên không được đếm. **Đây KHÔNG phải bug
  của script — metric đo player-tick đứng, không đo recorder đói.**
  Khoang đói recorder thấy được ở sample interval stats (max
  1.033,8 ms; 28–29 khoang >100 ms ở pass c/d ph1) và ở ctxT jump giữa
  2 record kề. Bài học đứng: khi đọc "drought 0 khoang", phải đối chiếu
  thêm sample-interval max và ctxT jump — 0 khoang drought KHÔNG có
  nghĩa là không có khoang đói ghi.
- **Fix 255 giữ lại:** đoạn cũ đã có `stop(whenSec+fadeSec)` trên đồng
  hồ audio (tự lặng đúng giờ); tham chiếu `prevSource` giữ lại để
  stop()/dispose() tắt nốt nếu gọi giữa chừng và sẽ được ghi đè ở lần
  lên lịch/phát sau; GC thu hồi node đã dừng. **Bài học đứng (từ 254,
  đã làm theo): KHÔNG BAO GIỜ trộn đồng hồ wall (`setTimeout`/
  `Date.now`) với thời lượng đồng hồ audio (`currentTime`/`whenSec`)
  — mọi timer dọn dẹp sau lịch audio phải nổ trên timeline audio
  (`onended`) hoặc không dùng timer.**

### §13.2 Quét DECODE cửa S1/G1/D1 258 (P3-258 làm, 12:35:18Z —
quét đồng thời, 372.746 file: toàn hidden_files + repo-1 trừ
node_modules/.git; kết quả lưu `round258-p3/decode-scan258-out.txt`)

- **KHÔNG có cửa ABORTED ở 258** (smoke att1 exit=0, driver 5/5 att1 —
  khác 257 có cửa ABORTED do smoke att1 bị W1 chặn).
- **S1 [11:46:30Z, 11:49:34Z]: 23 file — P3 3 file (phép đo của chính
  mình) + 20 file ngoài P3: P1 7 file + T5 7 file + T7 3 file + T01 1
  file + T56 1 file + P4 1 file.**
  P3: smoke JSON (birth 11:48:35Z), smoke log (birth 11:46:30Z, mtime
  11:49:34Z), orchestrator258.log (birth 11:46:30Z, mtime 11:49:49Z ở
  biên G1/D1). P1: `round258-p1/merge-runA-stdout.log` (birth
  11:47:05Z), `compare-runA-stdout.log` (11:47:06Z),
  `exptraj-runA-stdout.log` (11:47:06Z), `compare-seek-runA-stdout.log`
  (11:47:07Z), `probe-runA-main-stdout.log` (birth+mtime 11:47:05Z),
  `wait-decode258b.log` (birth 11:47:42Z), `wait-decode258b.sh` (mtime
  11:47:39Z, birth 11:39:36Z). T5: `round258-t5/t5-258-fold.py`
  (11:47:28Z), `t5-258-fold.out` (11:47:31Z), `fold-258.out`
  (11:47:43Z), `t5-258-xcheck.py` (11:49:01Z), `t5-258-xcheck.txt`
  (11:49:03Z), `t5-258-b2-analyze-257full.py` (mtime 11:46:35Z),
  `t5-258-b2-analyze-257full.out` (mtime 11:46:37Z). T7:
  `round258-t7/PHASE9_ROUND258_T7_LIMITS.md.DRAFT` (birth 11:48:45Z),
  `appendix258.py` (mtime 11:48:09Z), `appendix258.txt` (mtime
  11:48:15Z). T01:
  `round258-t01/selfcheck-postboot-258t01-boot-246141d5.txt`
  (birth+mtime 11:47:37Z). T56: `round258-t56/replay-watch-258.sh`
  (birth 11:47:39Z). P4: `round258-p4/scratch/playfalse258-out.txt`
  (mtime 11:46:36Z).
- **G1 [11:49:34Z, 11:49:49Z]: 9 file — P3 7 file + 2 file ngoài P3:
  T5 1 file + T4 1 file.**
  P3 (phép đo của chính mình): probe long log (birth 11:49:49Z, mtime
  11:54:49Z), early-rate258.log (birth 11:49:49Z, mtime 12:03:35Z),
  driver-258.log (birth 11:49:49Z, mtime 12:20:59Z),
  driver-258-nohup.out (birth+mtime 11:49:49Z),
  early-rate-watcher258-nohup.out (birth+mtime 11:49:49Z), smoke log
  (mtime 11:49:34Z ở biên), orchestrator258.log (mtime 11:49:49Z ở
  biên). T5: `round258-t5/PHASE9_ROUND258_T5_LIMITS-DRAFT.md` (birth
  11:49:48Z). T4: `round258-t4/postboot-t4-258-gate0wait-i3-12.log`
  (birth+mtime 11:49:36Z). **G1 0 F** (tiền lệ 254/255).
- **D1 [11:49:49Z, 12:20:59Z]: 17 file — P3 15 file + 2 file ngoài P3
  (T5 2 file).**
  P3 (phép đo của chính mình): 5 JSON driver, 5 probe log,
  driver-258-nohup.out, early-rate-watcher258-nohup.out, probe long
  log, early-rate258.log, driver-258.log, orchestrator258.log (mtime
  11:49:49Z ở biên). T5: `round258-t5/wait-d1-close.log` (birth
  11:52:08Z, mtime 12:22:08Z) + `wait-d1-close.sh` (birth+mtime
  11:51:27Z). **D1 không thêm nhóm mới** (T5 đã có file trong S1).
- **Đề xuất DECODE 258 (parent phán): 101 → 107 (6 F: 1 F mỗi nhóm có
  file trong S1 — P1, T5, T7, T01, T56, P4; D1 không thêm nhóm mới;
  G1 0 F theo tiền lệ).** P3 KHÔNG gán số F — parent/T10 phán.
- **repo-1: 0 file đổi trong S1/D1 THEO QUÉT** — NHƯNG quét bỏ sót
  dist rebuild 11:47:04Z trong S1 (xem §13.3: P1 rebuild lại
  12:26–12:30Z làm birth/mtime bị ghi đè trước khi quét 12:35Z chạy).
  T4 lấy quét này + bằng chứng bundle-flip ở §13.3 làm bằng chứng.
- **W1: P3 kiểm gate CLEAR trước mọi lần ghi repo-1/hidden_files
  trong đợt** (6 marker, xem §0). P3-258 KHÔNG quét W1 (thuộc T4) —
  chỉ ghi nhận cửa DECODE của mình. W1 attempt1 của T4 (nếu có) không
  chặn smoke 258 (smoke att1 exit=0).
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round258-p3/` (probe/driver — bản thân phép đo) +
  file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (11:42–11:46Z);
  phân tích 258 chạy SAU D1 (12:22:11Z); LIMITS viết sau khi quét
  DECODE (12:38Z, gate CLEAR).
- **P3 KHÔNG gán số F — parent/T10 phán** (tiền lệ các đợt trước).

### §13.3 Bundle flip giữa smoke + rebuild lại sau D1 (bằng chứng P3 kiểm trực tiếp)

- **Build của P3 (11:42:19Z):** `index-CRvYlVlt.js` md5 `5f134995`
  (byte-identical 256/257). Smoke bắt đầu 11:46:30Z trên bundle này
  (smoke JSON `bundleBefore = ["index-CRvYlVlt.js"]`, probe log
  11:46:40Z "bundle=[\"index-CRvYlVlt.js\"]").
- **P1-258 run A rebuild dist lúc 11:47:04Z (GIỮA smoke):** dist/
  mtime 11:47:04.754 (P3 kiểm 12:21:58Z); P1 log `merge-runA-stdout.log`
  11:47:05Z, `compare-runA-stdout.log` 11:47:06Z,
  `exptraj-runA-stdout.log` 11:47:06Z, `compare-seek-runA-stdout.log`
  11:47:07Z, `probe-runA-main-stdout.log` 11:47:05Z (tất cả trong S1 —
  xem §13.2); smoke JSON `bundleAfter = ["index-DADCQ5Ks.js"]`.
  Bundle mới `index-DADCQ5Ks.js` md5 `6d3aec53` (bundle TIME của P1 —
  khớp "bundle TIME 6d3aec53" trong hồ sơ 257). Click ngược của smoke
  xảy ra 11:46:51Z (revClickT 1796730411718) — TRƯỚC rebuild 13 s;
  trong 40 s ghi, 13 s đầu chạy trên CRvYlVlt, ~27 s sau trên
  DADCQ5Ks (phần lớn smoke chạy trên bundle TIME).
- **Driver đo HOÀN TOÀN trên DADCQ5Ks:** cả 5 pass bundleBefore =
  bundleAfter = `["index-DADCQ5Ks.js"]` (kiểm từ JSON gốc) — phép đo
  driver đồng nhất nội bộ, nhưng KHÔNG PHẢI bundle frame-2 mà parent
  đã quyết GIỮ (REVERT frame-2). Parent quyết ở §14.2-258 xem các
  verdict (A)/drift/J/N11b có được mang sang bundle cuối hay không
  (tiền lệ O8-257).
- **P1 rebuild LẠI dist 12:26–12:30Z (sau D1):** dist files birth
  1796732787 (12:26:27Z), mtime 1796733045 (12:30:45Z); P1
  `build258-runA.log` mtime 12:30:45Z, `run258.sh` mtime 12:27:26Z,
  `headed-parity-main/` đang chạy (run-A.log mtime 12:37:50Z). Bundle
  sau rebuild lần 2 vẫn byte-identical `6d3aec53` (kiểm 12:37:53Z) —
  cùng source, cùng tên hash.
- **Hệ quả cho quét DECODE:** quét 12:35:18Z KHÔNG thấy dist rebuild
  11:47:04Z trong S1 vì birth/mtime của dist đã bị ghi đè bởi rebuild
  12:26–12:30Z (cả hai đều ngoài các cửa). Đây là lần đầu tiên quét
  DECODE bỏ sót một lần ghi repo-1 trong cửa do ghi đè mtime — T4 cần
  dùng bằng chứng bundle-flip ở đây (smoke JSON before/after + dist
  mtime 11:47:04 quan sát 12:21:58Z + log P1) thay vì chỉ dựa vào quét.
  **Bài học đứng mới:** khi một luồng khác rebuild dist trong đợt, quét
  DECODE chạy muộn sẽ bỏ sót — cần chụp `stat` dist NGAY SAU D1 (hoặc
  ghi nhận bundleBefore/After trong JSON, như probe đã làm) để làm bằng
  chứng.
- Lưu ý thêm: quét có 1 stderr `stat: cannot statx
  '.../apps/web/vite.l10.config.mjs': No such file or directory` — file
  này bị xóa giữa lúc `find` và `stat` (trong lúc quét 12:35–12:37Z),
  bằng chứng có luồng khác đang sửa repo-1 ngay cả trong lúc quét.

## §14. Kit 258 + batch/stage

- Copy kit 257→258 bằng sed; 7 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check (xem §0). Poll interval probe: 258 ms (sed-drift
  theo số đợt; nhất quán nội bộ).
- **ĐÃ SỬA — kiểm kit bằng `comm` TRƯỚC khi chạy + kiểm LẠI sau reboot
  (bài học §10.4-255 + bổ sung reboot #43):** P3-258 kiểm `comm` 27/27
  KHỚP HOÀN TOÀN trước khi chạy (11:40Z) VÀ kiểm lại sau reboot #43
  (11:44:03Z, py_compile lại OK, gate CLEAR, Chrome kiểm lại OK).
  `concurrency258.py` có mặt — sampler v2 KHÔNG CHẠY do early-rate
  0/15 ≤ 15% (xem §10.4), không phải do lỗi kit. Thủ tục này giữ
  nguyên cho 259.
- **REBOOT #43 (11:42:49Z, #223→#224):** suite lần 1 bị ngắt ở file
  10/18 — chạy lại đủ 148/148 PASS sau reboot; smoke/driver chạy hoàn
  toàn trên #224, không mất phép đo; /tmp KHÔNG bị wipe lần này.
- **LỖI MÔI TRƯỜNG — chromium-1255 mất (lần 2):** probe 258 dùng
  chromium-1254 (Chrome for Testing 158.0.8127.18). Kit 259 cần kiểm
  lại đường dẫn Chrome TRƯỚC khi chạy smoke (cache playwright có thể
  đổi sau reboot/dọn cache).
- **LỖI QUY TRÌNH — BOOT_NUM:** đợt 258 chạy smoke + driver KÈM
  `BOOT_NUM=224`: **6/6 JSON có `boot.num = 224`** (bootId `246141d5-…`,
  btime 1796730169) — không lặp lại lỗi 252.
- **LỖI QUY TRÌNH — clamp-scan:** `clamp-scan258.py` đã có trong
  `run-analysis258.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan258-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **Nợ 259:** (1) base N11b trong final259.py GIỮ NGUYÊN n=75 (3 điểm
  mới a 2,289 / b 2,230 / d 2,097 — kiểm median 2,380 / mean 3,048
  KHỚP §10.3-258 trước khi chạy); (2) kiểm kit bằng `comm` trước khi
  chạy + kiểm LẠI sau reboot (nếu có); (3) kiểm đường dẫn Chrome trước
  smoke (bài học chromium-1255); (4) đối chiếu P4 17/17 mục đợt 258
  khi P4-258 nộp (nợ mới — P3-258 đã ghi số của mình ở §1/§10/§11 để
  đối chiếu sau, không phán thay); (5) (A) 2 mẫu ở 258, lần thứ 3 liên
  tiếp ở ph 290,533 (pass c+d) — theo dõi ở 259: nếu (A) về 0 thì chuỗi
  khởi động lại từ 0→1 (không nối chuỗi cũ); khi đọc "drought 0 khoang",
  đối chiếu thêm sample-interval max + ctxT jump (bài học §13.1); (6)
  drift tệ hơn ở 258 (chuỗi cải thiện 1 → 0 đề xuất) — theo dõi có nối
  lại không; (7) KHÔNG tự sửa luật sampler (f)-221; (8) sampler v2
  KHÔNG chạy ở 258 — kit 259 giữ `concurrency259.py` + kiểm `comm`;
  (9) khi tính lại bộ ba drift, dùng đúng luật dive (thô = over-bar
  trước lọc lag; kept = `nOverBar` trong clusters JSON; KHÔNG dùng "S2
  kept" của dive log làm số lọc — xem §10.9); (10) bundle driver 258
  là TIME (DADCQ5Ks), KHÔNG PHẢI frame-2 — parent quyết ở §14.2-258
  xem verdict có mang sang bundle cuối không; P1 rebuild trong S1 —
  đề xuất phối hợp: các luồng khác KHÔNG rebuild dist trong cửa S1/D1
  của P3 (hoặc báo trước để P3 dời cửa); (11) T2-258 phán (m) #222
  FINAL + ENOSPC #222 + Replay #222; T5-258 phán Replay #222 FULL +
  (m) #222; T56-258 xác nhận POSTBOOT #222 FINAL + STALE; T01-258 GAP
  §185; oversize 6,4 MB chưa quyết; DR vẫn TẮT; backfill claimed bị
  revert; TTS 39 cấm kiểm lại; ci-security.yml vẫn 403 chờ user;
  OUTAGE scheduler 8.406 s đợt 179 nguyên nhân chưa xác định (host-side).
- **Batch P3-258 (4 file dưới repo-1 — 4 mới + 0 sửa):**
  - `docs/PHASE9_ROUND258_P3_LIMITS.md` (LIMITS này — MỚI) + `.done`
    (0 B — MỚI)
  - `benchmarks/reverse258/audio-probe-258.mjs` (probe kit 258 — MỚI;
    đã sửa đường dẫn chromium-1254, pollStepMs 258)
  - `apps/web/src/lib/reverseAudio258P3.test.ts` (suite test 258, 9/9
    PASS — MỚI)
  - KHÔNG đưa vào batch: `reverseAudio.ts` (KHÔNG ĐỔI so với 257 —
    md5 `3130b485e875bfe2b644b21933a91657` giữ nguyên),
    `reverseAudioWiring.ts` (KHÔNG ĐỔI so với 254 — md5
    `af64718cf2e1b63fa6cc56ae701da7f0` giữ nguyên),
    `benchmarks/reverse257/audio-probe-257.mjs` (KHÔNG ĐỔI).
- **Stage:** paths NUL-delimited có trailing NUL tại
  `~/workspace/repo-1-push/paths-loop/phase9-round258-p3.txt` (4 entry
  text, dưới repo-1, không binary, không entry hidden_files, không
  đường dẫn tuyệt đối, tôn trọng 40 mục loại trừ đứng — kiểm theo mẫu
  phase9-round257-p3.txt).
- **Đợt 258 r258 (P3): P3 chỉ báo số của mình:** P3-258 đóng góp 4 file /
  4 entry / 4 đường dẫn (4 file mới + 0 file sửa). Số tổng đợt 258 do
  T10 tổng hợp ở §14.2-258.
- **Chờ push (cộng dồn sau 257, parent-257): 204–257 = 678 batch / 3.013
  entry / 2.829 đường dẫn / 2.785 file mới** + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
  P3-258 thêm 4 file (4 mới) vào hàng chờ (chưa tính vào tổng trên
  cho tới khi T10-258 cộng).
- **Boot #224 vẫn sống cuối đợt** (btime 1796730169, boot_id `246141d5-…`,
  kiểm 12:38:16Z) — không có reboot thêm sau #43 trong đợt 258.
- **Nộp đủ 3 cờ trước hạn nộp sớm ~13:35:51Z:** LIMITS + `.done` + paths
  (xem báo cáo cuối cho parent).
