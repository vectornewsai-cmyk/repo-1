# PHASE9 ROUND 260 — P3 LIMITS

Đợt 260 = đợt thứ 68 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 17:35:51Z 08/12/2026 (00:35:51 +07 09/12). Hạn nộp sớm
~19:35:51Z, hạn cứng 20:35:51Z 08/12/2026 (03:35:51 +07 09/12). KHÔNG PUSH.

**Nhiệm vụ bàn giao (q)-259, parent quyết:** (1) Base N11b trong final260.py
GIỮ NGUYÊN n=75 (0 điểm mới đợt 259 — kiểm median 2,380 / mean 3,048 KHỚP
§10.3-259 TRƯỚC khi chạy). (2) Kiểm kit bằng `comm` trước khi chạy; kiểm
đường dẫn Chrome trước smoke (chromium-1255 đã mất — bài học 257). (3)
KHÔNG tự sửa luật sampler (f)-221. Khi đọc "drought 0 khoang", đối chiếu
thêm sample-interval max + ctxT jump. Khi tính lại bộ ba drift, dùng đúng
luật dive (thô = over-bar trước lọc lag; kept = `nOverBar` trong clusters
JSON; KHÔNG dùng "S2 kept" của dive log). (4) Chạy driver đo (A)/drift/
J/N11b: ghi rõ bundle md5 từng verdict — driver 259 đo hoàn toàn trên
bundle frame-2 CRvYlVlt 5f134995; P1 rebuild dist 15:28:13Z sau D1 sang
DJQzwyP8 2fbf1676. Đợt 260: dist/ đã biến mất — P1-260 rebuild lại; đo
trên bundle P1-260 final, ghi rõ bundle + md5. (5) Yên #125 (259: #124
có 0 lượt hợp lệ, P3' GIỮ 77). Quét DECODE: ghi rõ mọi file trong cửa
S1/G1/D1; lưu ý bài học 258 — quét DECODE có thể bỏ sót write bị ghi đè
trước khi quét chạy; marker DECODE có thể xuất hiện giữa 2 lần gate-check
liên tiếp → gate-check sát lúc ghi. (6) **KHỞI ĐỘNG early-rate watcher
TRƯỚC KHI CHẠY DRIVER** (nợ 260 — không lặp lỗi 259: watcher 259 không
chạy đúng lúc, early-rate tính bù sau driver); sampler v2 theo early-rate.
**BỔ SUNG GIỮA ĐỢT — REBOOT #227:** boot #226 CHẾT ~17:52:58Z (GIỮA D1,
sau khi driver attempt 1 chạy long xong); boot mới #227, btime
1796752378, boot_id `a4ea1cdc-f647-47fb-9516-efc94bb9c6fc` (P3 kiểm trực
tiếp lúc 17:53:58Z, KHỚP uptime -s). Driver chạy LẠI từ đầu trên boot 227
(17:54:58Z); mọi verdict driver đợt này trên boot 227; smoke đo trên boot
226 (xong trước reboot, exit=0).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-259 (agg `docs/PHASE9_ROUND259_LIMITS.md` 71.751 B /
  `51c66d3e`, ĐỢT SẠCH #40, (q) parent-259 = 53).** r259 = 14/31/31/28;
  204–259 = 706/3.075/2.887/2.843. Chờ push 204–259 = 706 batch /
  3.075 entry / 2.887 đường dẫn / 2.843 file mới (+ 1 file oversize
  6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`, số phận
  chưa quyết).
- **REBOOT #227 GIỮA ĐỢT (xem §14):** đợt mở trên boot **#226** (btime
  1796745142 = 15:52:22Z, boot_id `86e54f40-…` — kiểm lúc mở đợt
  17:38:50Z, KHỚP brief). Boot #226 chết ~17:52:58Z (uptime -s;
  /proc/1 17:53:14Z); boot mới **#227** (btime 1796752378 =
  17:52:58Z, boot_id `a4ea1cdc-…`). Driver attempt 1 (17:49:13Z)
  bị giết giữa D1 — long JSON boot 226 đã ghi xong và HỢP LỆ
  (8.865 records, abortedW1 False, bundle DJQzwyP8 — backup tại
  `round260-p3/boot226/`, KHÔNG đưa vào pool/glob phân tích).
  Driver chạy LẠI từ đầu 17:54:58Z trên boot 227, 5/5 OK att1.
  **/tmp KHÔNG bị wipe lần này** (mọi file P3 tạo trước driver còn
  nguyên; phân tích vẫn ghi vào `hidden_files/round260-p3/` (đĩa bền),
  không để bản duy nhất trong /tmp).
- **Kit 260 — đã tạo và kiểm bằng `comm` TRƯỚC khi chạy:** kit round260-p3
  ban đầu KHÔNG tồn tại. P3 tự tạo bằng cách copy 27 file script từ
  round259-p3 + sed 259→260, theo đúng thủ tục P3-256/257/258/259. 27 file:
  ab-nofix260.ts, analyze260.py, check-gate260.sh, clamp-scan260.py,
  concurrency260.py, decode-scan260.py, drule260.py, early-rate-watcher260.sh,
  early-rate260.py, extract260.py, final260.py, flush-pool260.py,
  jlive260.py, longA260-dive-260.mjs, mp4AudioDemux.ts, pf260.py,
  r2p260.py, reverseAudio.ts, reverseAudioPartial.ts,
  reverseAudioWiring-260-NOFIX.ts, run-all260.sh, run-analysis260.sh,
  run-normal-long260.sh, run-normal-once260-w1safe.sh,
  run-smoke260.sh, run-suite260.sh, write-limits260.sh.
  Bẫy sed đã sửa (tương tự 259): (1) `range(208,260)` →
  `range(208,261)` trong drule260.py + final260.py; (2) tuple flush-pool
  thêm 259 lại → (…, 258, 259, 260); (3) r2p260.py thêm lại dòng glob
  round259 (sau dòng round258) + glob round260; (4) base N11b trong
  final260.py GIỮ list n=75 — đã kiểm độc lập bằng python TRƯỚC khi
  chạy: n=75, median=2,380, mean=3,048, DAT(≤5s)=67/75, KHỚP §10.3-259;
  comment base cập nhật "qua dot 259 … 0 diem moi dot 259"; (5) band
  clamp-scan (iii) [300,1,300,6] đã có; (6) clamp-scan có trong
  run-analysis260.sh; (7) poll interval 260 ms (probe `pollStepMs: 260`,
  `Math.min(260, …)`, comments); (8) decode-scan260.py WINDOWS dạng
  epoch — sửa tay theo cửa thật 260 (S1/G1/D1, xem §13.2).
  `concurrency260.py` dùng sed targeted riêng (chỉ các ref vòng:
  P3-259, flush-pool259, conc259, round259-p3, concurrency259);
  `mn=255` trong probe là byte init (Uint8 min) — PHẢI giữ, không
  sed (đã kiểm: probe 260 còn đúng `mn=255` ×2). Compile check:
  py_compile tất cả .py, bash -n tất cả .sh, node --check .mjs —
  đều OK.
  **`comm` kiểm kit: 27/27 KHỚP HOÀN TOÀN** — kiểm lần 1 trước khi
  chạy (17:39Z): 26 file blanket-sed byte-identical với `sed
  's/259/260/g'` từ kit 259 (diff rỗng), `concurrency260.py`
  byte-identical với targeted sed; 5 bẫy trên đã sửa sau đó và kiểm
  lại từng bẫy bằng grep + python (range 208,261 ×2; tuple có 259;
  glob round259 có mặt; base n=75 median 2,380 / mean 3,048 KHỚP;
  WINDOWS S1/G1/D1 epoch 260). **Kiểm LẠI sau reboot #227
  (17:54:29Z): chỉ 5 diff đúng 5 bẫy đã sửa** (decode-scan WINDOWS,
  drule/final range, final comment base, flush-pool tuple, r2p glob
  round259) — KHÔNG có hư hỏng do reboot; `concurrency260.py` vẫn
  khớp targeted sed.
  `reverseAudio.ts` trong kit md5
  `3130b485e875bfe2b644b21933a91657` = đúng md5 post-fix 255;
  `reverseAudioWiring.ts` trong kit md5
  `af64718cf2e1b63fa6cc56ae701da7f0` (không đổi từ 254).
- **Chromium:** 1255 vẫn vắng (lần 4); probe dùng chromium-1254 (Chrome for
  Testing 158.0.8127.18, kiểm `--version` OK — kiểm đường dẫn Chrome
  TRƯỚC smoke theo nợ 258; đường dẫn `chrome-linux64/chrome`). Video
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` còn
  (60.176.543 B).
- **File repo-1 đã tạo (trước S1, gate CLEAR):**
  `benchmarks/reverse260/audio-probe-260.mjs` (mới, 17:40Z — copy từ
  reverse259 + blanket sed; `node --check` OK; chỉ còn `mn=255` ×2
  (byte init, đúng); chromium-1254; pollStepMs 260; KHÔNG còn chuỗi
  "259"/"258" nào; 52 chuỗi "260");
  `apps/web/src/lib/reverseAudio260P3.test.ts` (mới, 17:40Z — copy từ
  test 259 + sed, 0 chuỗi "259"/"258").
  **`reverseAudio.ts` trong repo KHÔNG ĐỔI so với 259: md5
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255);
  `reverseAudioWiring.ts` md5 `af64718cf2e1b63fa6cc56ae701da7f0`
  (không đổi từ 254). Không có fix code mới ở 260 — fix (A) của 255
  vẫn đứng.**
- **Build 17:41:37Z: `npm run build` exit=0, tsc 0 lỗi, vite built
  14,09 s. Bundle duy nhất `index-DJQzwyP8.js` (md5
  `2fbf16769a70091d0abe4c77212cfc2f`) — byte-identical với bundle P1
  rebuild ở 259 (15:28:13Z)** (nguồn không đổi sau rebuild 259).
  **VÀ bundle này LÀ bundle được đo:** smoke + driver đo HOÀN TOÀN trên
  DJQzwyP8 (bundleBefore = bundleAfter ở cả 6 JSON — xem §13.3).
  **LƯU Ý:** dist/ (apps/web/dist) đã BIẾN MẤT lúc mở đợt (P1-260 chưa
  rebuild kịp); P3 tự build lại 17:41:37Z để smoke kịp mốc S1 (như
  259: P3 build 14:42Z, P1 rebuild sau D1). Nếu P1-260 rebuild sau
  với cùng nguồn thì bundle byte-identical; nếu P1 đổi nguồn thì
  bundle đổi — JSON bundleBefore/After làm bằng chứng.
- **Suite 17:42–17:45Z: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio260P3 9/9). **AB-NOFIX 17:45:23Z: PASS** — bản trước-fix
  tái hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1, pc+1,
  hlr+0; lần lặp 2 pc+0, hlr+1, pf+0; segOffset=30040, outsideBy=67.
- **Cửa DECODE thật 260:** S1 **[17:45:27Z, 17:48:49Z]** (smoke att1
  exit=0 — KHÔNG có cửa ABORTED ở 260, smoke lần đầu đã qua);
  G1 **[17:48:49Z, 17:49:13Z]** 24 s (dài hơn 259: 4 s — P3 chờ
  smoke script ghi xong `exit=0` 17:48:49Z rồi mới khởi động driver);
  D1 **[17:49:13Z, 18:24:48Z]** (35m35s — dài hơn 259 do reboot
  giữa D1 + chờ load rảnh giữa các pass). Driver attempt 1 bị giết
  bởi reboot #227 (~17:52:58Z, sau khi long-226 JSON ghi xong);
  driver attempt 2 (khởi động lại 17:54:58Z) **5/5 OK att1**
  (long 18:00:11Z, a 18:08:06Z, b 18:14:14Z, c 18:19:07Z, d
  18:24:48Z; marker GO 18:24:48Z). Không retry, không abortedW1
  ở attempt 2. Marker S1 = +9m36s sau mở đợt, TRƯỚC mốc 10 phút
  17:45:51Z (24 s) — SỚM 24 s so với mốc 10 phút (xem §13.1: smoke
  khởi động 17:45:27Z, ngay sau AB-NOFIX xong 17:45:23Z; tiền lệ
  259: S1 +9m54s, SỚM 6 s).
- **(A) cơ chế 260: 0 MẪU Ở MỌI PASS — (A) ĐẠT** — xem §1, §10.7,
  §13.1. Lần thứ hai liên tiếp (A) về 0 (259: 0 mẫu; 260: 0 mẫu).
  Đề xuất chuỗi (A) 1 → 2. Parent quyết FINAL ở §14.2-260.
- **Tải máy đợt này:** loadPreClick smoke 1,19 (259: 8,46 — máy yên
  hơn hẳn lúc smoke); load cuối pass long 7,52; load1 trong D1 dao
  động 0,27–8,39. Decode đầu long 3.807 ms (259: 3.899 ms); decode
  đầu smoke 13.694 ms (flush 11.918 ms — chậm nhất kể từ khi đo
  smoke). Dù smoke
  chậm, (A) vẫn về 0 và J live 0 trượt — tải hệ thống KHÔNG phải
  yếu tố quyết định (A) (nhất quán với kết luận 258/259).
- **Gate kiểm trước mọi lần ghi:** 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round260-t4/W1-ACTIVE,
  hidden_files/DECODE-MEASURING, round260-t4/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — đều absent lúc kiểm (gate CLEAR lúc
  17:39Z trước khi ghi repo, 17:41Z trước build, 17:42Z trước suite,
  17:45Z trước AB-NOFIX, 17:45Z trước smoke, 17:49Z trước driver
  att1, 17:54Z trước driver att2, 18:40Z trước phân tích, 18:51Z
  trước quét DECODE, 18:53Z trước khi ghi LIMITS).
  **Ngoại lệ ghi nhận:** gate BLOCKED 18:26–18:40Z do T4 mở W1-ACTIVE
  (T4 đo W1, marker touch 18:29:34Z + 18:32:22Z) — P3 CHỜ, không
  khởi động phân tích cho tới khi gate CLEAR 18:40:29Z (đúng luật
  F-237-P3-1: chỉ khởi động run-analysis260.sh trong chuỗi `&&`
  sau khi check-gate CLEAR). Phân tích chạy 18:40:32–18:46:04Z,
  không bị W1 ngắt giữa chừng (0 lần chạy lại).

## §1. Verdict — ĐO MỚI 260 (parent quyết FINAL ở §14.2-260)

- **(A) ĐẠT — 0 MẪU RMS=0 Ở MỌI PASS, 0 CHUỖI ≥3, CHUỖI 1 → 2 (ĐỀ
  XUẤT):** RMS=0 (A) sau tiếng đầu (pha 1): long **0**, a **0**, b **0**,
  c **0**, d **0**, smoke **0**; 0 chuỗi ≥3 ở mọi pass. Lần thứ hai
  liên tiếp (A) về 0 (259: 0 mẫu; 260: 0 mẫu). Khoang đói lớn nhất
  driver 1.187,5 ms (long; a–d 376,0–628,0 ms — 259: 788,7 ms);
  ctxT jump lớn nhất ph1 0,580 s (long; a–d 0,261–0,540 s — 259:
  0,470 s). Có khoang đói + playhead đóng băng ở vùng hold ph
  290,533 (pass d, xem §13.1) nhưng KHÔNG thành mẫu RMS=0 — điểm
  phân biệt đứng vững đợt thứ 2. Đề xuất chuỗi (A) **1 → 2**.
  **Parent quyết ở §14.2-260.** Chi tiết đầy đủ ở §10.7 + §13.1.
- **Sampler v2 KHÔNG CHẠY — NHƯNG WATCHER ĐÃ CHẠY ĐÚNG LÚC (nợ
  (q)-259 ĐÃ ĐÓNG):** early-rate long+a **0/14 = 0,0% ≤ 15%**
  (long 0/8 + a 0/6 flush ≥6 s) → QUYẾT KHÔNG CHẠY (luật (f)-221).
  Watcher khởi động 17:42:17Z (TRƯỚC driver, đúng nợ 259) — chết
  theo reboot #227; **khởi động LẠI 17:54:50Z (TRƯỚC driver
  attempt 2, 8 s trước khi driver khởi động lại 17:54:58Z)** và
  quyết lúc 18:08:21Z (15 s sau "normal-a OK" 18:08:06Z) trên CÙNG
  JSON long+a, CÙNG phép tính mà watcher chạy. KHÔNG có cờ
  `SAMPLER260-ON` (kiểm trực tiếp trên đĩa — file không tồn tại);
  KHÔNG có file conc260-*.log nào (sampler không khởi động — n=0);
  decode 260 có 48 sự kiện decode (ph1 32 + ph2 16), tất cả KHÔNG
  có số liệu sampler ("?"). Đề xuất chuỗi sampler BẬT GIỮ 0.
  Xem §10.4.
- **BUNDLE — KHÔNG CÒN CAVEAT NHƯ 258/259:** driver 260 đo HOÀN TOÀN
  trên bundle **frame-2 `index-DJQzwyP8.js` (md5 `2fbf1676`)** —
  bundle cuối mà P1 rebuild ở 259 (REVERT frame-2, quyết (j)-256/
  (a)-257). Cả 6 JSON bundleBefore = bundleAfter =
  `["index-DJQzwyP8.js"]`; smoke cũng đo trên 1 bundle duy nhất
  (before = after = DJQzwyP8) — NHƯNG smoke trên boot 226, driver
  trên boot 227 (reboot giữa S1 và D1 — xem §13.3). Các verdict
  (A)/drift/J/N11b đợt này đo TRÊN bundle giao — không cần parent
  quyết mang sang như 258. P1 KHÔNG rebuild dist trong S1/D1
  (dist mtime 17:41:37Z, md5 không đổi lúc kiểm 18:53Z).
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **2.000** /
  smoke 188; loopAheadAdopted driver **474** / smoke 43;
  holdLoopRestart driver **0** (259: 1) / smoke 0. playOk Δ toàn-pass
  driver **1.526** / smoke 145; pha-1-only driver **1.070** / smoke
  56. playFalse 0 mọi pass/pha. Tổng "lần nối đoạn" = playOk +
  Adopted = 1.526 + 474 = 2.000 (driver) — cùng bậc với 1.998 ở 259.
- **Decode/flush:** decode đầu long 3.807 ms, a 2.194 ms, b 1.690 ms,
  c 2.275 ms, d 1.875 ms, smoke 13.694 ms (flush 11.918 ms); J live
  ph1 27/27, 0 trượt; **flush ≥6 s ph1 0/32, mọi pha 0/48** (259:
  0/33, 0/49); drift S2 TỆ HƠN (xem §10.9).
- **Smoke 260 (S1 thật [17:45:27Z, 17:48:49Z], exit=0 — đo trên 1
  bundle duy nhất DJQzwyP8, boot 226):** records 2.443 (ph1 1.006 +
  ph2 1.437); sounding 732, RMS 0,1816–0,4254 (median sounding
  0,3162); playOk Δ toàn-pass 145 / pha-1-only 56; playClamped 0
  ph1 / 2 ph2 Δ3; playFalse 0; pfr 0; decode đầu 13.694 ms (flush
  11.918 ms — chậm nhất kể từ khi đo smoke; loadPreClick chỉ 1,19
  nên không phải do tải hệ thống); LOADTRACE n=329 (260 ms/mẫu),
  cpuBusy% mean 48,0; loadPreClick 1,19; rebuild ph1 n=3 max 12.365
  ms; demux max ph1 1.280 ms (rebuild #3 — smoke ngoài pool);
  THO FROZEN med 0,207.
  G1 24 s (17:48:49–17:49:13Z).
- **Suite 260: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio260P3 9/9 PASS; tsc 0 lỗi). **AB-NOFIX: PASS** (xem §0).
- **Driver 260 attempt 2 (D1 [17:49:13Z, 18:24:48Z], 35m35s — dài hơn
  259 do reboot giữa D1 + chờ load rảnh giữa các pass): 5/5 OK att1**
  (long 18:00:11, a 18:08:06, b 18:14:14, c 18:19:07, d 18:24:48;
  marker GO 18:24:48Z). Không retry, không abortedW1. BOOT_NUM=227;
  5/5 JSON driver có `boot.num = 227` (bootId `a4ea1cdc-…`, btime
  1796752378); smoke JSON có `boot.num = 226` (bootId `86e54f40-…`,
  btime 1796745142).
- **Records tổng 260: 37.928** (driver 35.485 + smoke 2.443) — đếm
  `len(records)` TRỰC TIẾP từ JSON gốc (long 7.678 / a 6.789 / b
  7.043 / c 7.027 / d 6.948 = 35.485; smoke 2.443). **playFalse 0**
  mọi pass/pha. playOk Δ toàn-pass driver **1.526** / smoke **145**;
  pha-1-only driver **1.070** / smoke **56** (xem §11 về 2 định nghĩa
  + loopAheadAdopted làm số loop mới).
- **J live ph1: 27/27, 0 trượt** (long 7, a 5, b 5, c 5, d 5) — xem
  §10.1.
- **J15: 0/1.481, biên 0,318 s KHÔNG ĐỔI (lần thứ 25)**; J15>15 s: 594
  (259: 593, +1); phân biệt thật 6 (GIỮ); J12>12 s: 739 (259: 734,
  +5); phân biệt thật **25 (GIỮ)** — xem §10.2.
- **N11b: +3 điểm mới** (a 2,194 / b 1,690 / d 1,875 — cả 3 đều
  loadPreClick < 1,2); **n 75 → 78; median 2,380 → 2,333 s; mean
  3,048 → 3,005 s; ĐẠT 70/78** — xem §10.3.
- **Re-decode [270,300]: 2/5 nhanh hơn** (long −1.045; c −358; **a
  +153, b +398, d +25 ms CHẬM HƠN** — a chậm hơn đợt thứ 2 liên
  tiếp sau 5 lần nhanh; b đảo chiều sau 4 lần nhanh liên tiếp);
  **lũy kế 158/205 → 160/210** — xem §10.8.
- **RMS=0 (A): 0 mẫu — ĐẠT** (xem trên); PFR: **0/333** (lũy kế 327 + 6).
- **Clamp: 44 bước driver, Δ46 — 44 (iii) + 0 (i) + 0 KHAC** (band
  [300,1,300,6] giữ từ 253; quy ước toàn-pass như 259); smoke 2 bước
  Δ3 (2 (iii) + 0 KHAC). Ph1-only: driver 26 bước, Δ28; smoke 0
  bước, Δ0. replay ph≤270,6 (sự kiện clamp): driver 0, smoke 0 → 0.
  **Clamp (i) = 0 — trở lại 0 sau 1 đợt = 1 ở ph2 (259)** — xem §10.6.
- **Flush ≥6 s: ph1 0/32, mọi pha 0/48** — xem §10.5.
- **Demux >900 ms: 1 sự kiện mới** (long rebuild #7, demux 1.095 ms)
  → **pool 70 → 71** — xem §10.8.
- **Sampler v2: KHÔNG CHẠY** (early-rate 0/14 = 0,0% ≤ 15%; xem
  §10.4 — watcher chạy ĐÚNG LÚC đợt này). Chuỗi sampler BẬT đề xuất
  GIỮ 0 (đã đứt ở 257).
- **Drift S2: 68 cụm / 683 thô / 682 lọc — TỆ HƠN** (259:
  64/488/486) — đề xuất chuỗi cải thiện **1 → 0** (ĐỨT: 259 nối
  lại 0 → 1, nay đứt về 0); lag filter bỏ 1 mẫu over-bar (long
  229 → 228) (xem §10.9).
- **Quét DECODE cửa S1/G1/D1 260: xem §13** — S1: 15 file (P3 3 +
  12 ngoài P3: P1 6 + T5 5 + T8 1 — chi tiết §13.2); G1: 16
  file (P3 4 + T56 10 + T4 1 + T5 1); D1: 52 file (P3 16 + 36 ngoài
  P3: T8 26 + T5 4 + T10 2 + T9 1 + T4 1 + T56 1 + P1 1).
  Đề xuất DECODE 260 (parent phán): **113 → 120 (7 F — 3 F nhóm có
  file trong S1: P1, T5, T8; + 4 F nhóm MỚI trong D1: T4, T9, T10,
  T56; G1 0 F theo tiền lệ — các nhóm G1 đều đã tính qua S1/D1)**.
- **BOOT_NUM=227 đã kèm — 5/5 JSON driver có `boot.num = 227`**
  (bootId `a4ea1cdc-…`, btime 1796752378); smoke JSON có
  `boot.num = 226` (bootId `86e54f40-…`, btime 1796745142).

## PHẦN A — ĐO MỚI 260 (phân tích 18:40:32Z, script kit 260 trên JSON gốc)

### §10.1 J live 260 — 27/27, 0 trượt

- long: ph1 rebuild n=7, 0 trượt, max 4.900 s, first 3.807 s.
- a: n=5, 0 trượt, max 2.657 s, first 2.194 s.
- b: n=5, 0 trượt, max 2.370 s, first 1.690 s.
- c: n=5, 0 trượt, max 2.610 s, first 2.275 s.
- d: n=5, 0 trượt, max 2.495 s, first 1.875 s.
- Smoke: ph1 n=3, max 12.365 s (không tính vào 27 driver).
- **TỔNG J live ph1 driver: 27 rebuild, 0 trượt** (259: 28 — long
  đợt này chỉ 7 rebuild thay vì 8). Biên hẹp nhất ph1:
  long 10,100 s (rebuild #5 decode 4.900 s, preload 15 s); a
  12,343 s (rebuild #5 decode 2.657 s, preload 15 s); b 12,630 s
  (rebuild #3 decode 2.370 s, preload 15 s); c 12,390 s (rebuild
  #2 decode 2.610 s, preload 15 s); d 12,505 s (rebuild #4 decode
  2.495 s, preload 15 s).
  Decode đầu long 3.807 ms NHANH hơn 259 (3.899 ms) một chút;
  a/b/c/d trong 1.690–2.275 ms; vẫn 0 trượt
  — J live chịu được cả tải nặng lẫn máy yên; biên hẹp nhất
  10,10 s trở lên ở mọi pass (preload 15 s vẫn đủ rộng, nhưng
  long chỉ còn 10,10 s — theo dõi ở 261).

### §10.2 J15 / J12 260 — 0/1.481, biên 0,318 s KHÔNG ĐỔI (lần thứ 25)

- Pool: 245 file, 1.481 rebuild (+27 mới so với 1.454 đợt 259, 0 MISS
  mới — cả 27 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.481; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 25. J15>15 s: 594 (259: 593, +1); phân biệt thật
  6 (259: 6, GIỮ) — không có case mới nào.
- J12>12 s: 739 (259: 734, +5); phân biệt thật **25 (259: 25, GIỮ)** —
  không có case mới nào (case mới nhất vẫn 256-long #9→#10).
- Vọt >2×: 87 cặp toàn pool; mới đợt 260: 0 cặp. Không có cặp nào >3×
  mới (>3× toàn pool: 7 cặp).
- Drule: D12 trượt 3/1.481 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.481; D18 trượt 0/1.481; K5/K6/K7
  trượt 0/1.481 (kích hoạt nhanh-3× K6 88,0% / K7 81,4%). K8 trượt
  11/1.481 — 0 mới (mới nhất vẫn 255-b #1); K8 là luật yếu hơn, chỉ
  ghi nhận, không đổi verdict.

### §10.3 N11b 260 — +3 điểm mới, n 75 → 78

- long: decode-đầu 3.807 ms, loadPreClick 2,51 → KHÔNG eligible (tham
  chiếu).
- a: decode-đầu 2.194 ms, loadPreClick 0,21 → **TÍNH** (< 1,2).
- b: decode-đầu 1.690 ms, loadPreClick 0,85 → **TÍNH**.
- c: decode-đầu 2.275 ms, loadPreClick 1,53 → KHÔNG tính (> 1,2).
- d: decode-đầu 1.875 ms, loadPreClick 0,59 → **TÍNH**.
- **n 75 → 78; median 2,380 → 2,333 s; mean 3,048 → 3,005 s;
  ĐẠT 70/78.** Base list trong final261.py GIỮ list n=78 này (3
  điểm mới a 2,194 / b 1,690 / d 1,875 — kiểm median 2,333 / mean
  3,005 KHỚP §10.3-260 trước khi chạy). Đợt đầu tiên có điểm mới
  kể từ 258 (259: +0) — loadPreClick về dưới ngưỡng 1,2 ở 3/4 pass
  a/b/d (máy yên hơn trong D1 ở các pass này: load cuối pass b chỉ
  0,27).

### §10.4 Sampler v2 260 — KHÔNG CHẠY (early-rate 0/14 = 0,0% ≤ 15%) — WATCHER CHẠY ĐÚNG LÚC

- Early-rate long+a: long 0/8 + a 0/6 = **0/14 = 0,0% ≤ 15% → QUYẾT
  KHÔNG CHẠY** sampler v2 cho b/c/d (luật (f)-221). Watcher khởi
  động 17:42:17Z (TRƯỚC driver att1) — chết theo reboot #227;
  **khởi động LẠI 17:54:50Z (TRƯỚC driver att2)** và quyết lúc
  18:08:21Z, 15 s sau "normal-a OK" 18:08:06Z, trên cùng JSON
  long+a (xem `early-rate260.log`). **Nợ (q)-259 ĐÃ ĐÓNG:** watcher
  chạy đúng lúc đợt này, không còn tính bù sau driver.
  KHÔNG có cờ `SAMPLER260-ON` (kiểm trực tiếp trên đĩa — file không
  tồn tại); 5 pass đều không ghi "sampler v2 BAT" trong log.
- **`concurrency260.py` CÓ trong kit 260** (compile OK, đã kiểm bằng
  `comm` 27/27 trước khi chạy — xem §0) — lỗi 255 không tái diễn;
  chỉ là early-rate không đủ ngưỡng nên sampler không được khởi động.
  **KHÔNG tự sửa luật sampler (f)-221.** Cả 5 pass đều không có file
  conc260-*.log nào (sampler không khởi động — n=0 mẫu).
- Decode 260 có **48 sự kiện decode** (ph1 32 + ph2 16), tất cả KHÔNG
  có số liệu sampler ("?" — sampler không chạy). Không có hệ số Pearson
  nào để báo cáo đợt này (n=0 mẫu có số liệu).
- **Chuỗi sampler BẬT đề xuất GIỮ 0** (251, 252 bật; 253/254/255 đứt;
  256 bật lại; 257 đứt; 258 đứt; 259 đứt; 260 vẫn đứt). Parent quyết
  ở §14.2-260. Kit 261 giữ `concurrency261.py` + kiểm `comm` +
  **KHỞI ĐỘNG watcher trước driver** (đã thành lệ đứng từ 260).

### §10.5 Flush 260 — 0/32 ph1, 0/48 mọi pha

- Flush ≥6 s ph1: long 0/8, a 0/6, b 0/6, c 0/6, d 0/6 → **0/32**
  (mọi pha 0/48). Flush chậm nhất đợt không còn ý nghĩa "chậm" — mọi
  decode đều dưới 6 s; decode đầu chậm nhất đợt chỉ 3.807 ms (driver,
  pass long) / 13.694 ms (smoke, ngoài driver); decode ph1 chậm nhất
  4.900 ms (long rebuild #5).
- Pool flush (208–260): lần đầu (cold) n=222 med 2.300 ms mean 3.039 ms
  max 17.898 ms; rebuild n=1.397 med 3.137 ms mean 4.165 ms max
  16.669 ms; re-decode ph2 n=217 med 1.869 ms mean 2.457 ms max
  11.486 ms; tất cả ph1 n=1.619 med 3.004 ms mean 4.011 ms max
  17.898 ms. flush/tổng decode: med 0,85 mean 0,84 (n=2.350).
- Tương quan: flush~load1mean r=+0,204; flush~cpumean r=+0,380 (n=2.350)
  — tương tự 257/258/259 (+0,192/+0,199/+0,204 / +0,383); tải CPU
  vẫn giải thích một phần flush chậm trong pool. Theo load1: [0,1)
  med 2.212 ms (n=390); [1,2) med 2.682 ms (n=304); [2,5) med
  2.422 ms (n=1.022); [5,8) med 3.525 ms (n=548); [8,100) med
  5.107 ms (n=86) — các số này từ flush-pool260-out.txt (pool 240
  file).
- Lưu ý pool: flush-pool260.py đếm 240 file (259: 235 — +5 file JSON
  đợt 259 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235). File JSON long boot 226
  (backup `round260-p3/boot226/`) KHÔNG được đếm (nằm trong subdir,
  ngoài glob) — pool chỉ tính 5 JSON driver boot 227 + smoke ngoài
  pool theo thiết kế.

### §10.6 Clamp / playFalse 260 — 44 bước driver, 0 (i); 0 KHAC

- Theo pass (clamp-scan260, band (iii) [300,1,300,6] giữ từ 253; quy ước
  toàn-pass như 259): a 7 bước (Δ7), b 5 bước (Δ5), c 12 bước
  (Δ13), d 12 bước (Δ12), long 8 bước (Δ9), smoke 2 bước (Δ3).
  **Tổng driver 44 bước, Δ46; tổng cả smoke 46 bước, Δ49.** Probe
  KET LUAN Δs khớp clamp-scan Δs từng pass (playClamped toàn-pass:
  a 7 / b 5 / c 13 / d 12 / long 9 / smoke 3). Các bước dpc=+2: c
  ph1 idx 105; long ph1 idx 142; smoke ph2 idx 1295 — Δ − bước khớp
  từng pass (a 7 bước toàn +1; b 5 bước toàn +1; c 12 bước, 1 bước
  +2; d 12 bước toàn +1; long 8 bước, 1 bước +2).
- Ph1-only (so sánh cùng phạm vi với (A)/J live): driver **26 bước,
  Δ28** (a 5/Δ5, b 2/Δ2, c 7/Δ8, d 7/Δ7, long 5/Δ6); smoke ph1 0
  bước, Δ0. Analyze counters Δ playClamped ph1 khớp clamp-scan ph1
  Δ từng pass (long 6 / a 5 / b 2 / c 8 / d 7 / smoke 0).
- Phân loại 44 sự kiện driver: **44 mép trên (iii) + 0 KHAC + 0 mép
  dưới (i)**. Smoke: 2 (iii) + 0 KHAC. playFalse 0 mọi pass/pha;
  replay ph≤270,6 (sự kiện clamp): **driver 0**, smoke 0 → **0**.
- **Clamp (i) = 0 — trở lại 0 sau 1 đợt = 1 ở ph2 (259).** Sự kiện
  (i) duy nhất của 259 (pass a ph2 idx 7065) không lặp lại; đợt này
  không có clamp mép dưới nào ở cả hai pha. Chuỗi (i)=0 nối lại
  (parent quyết xem có tính chuỗi ph1 hay toàn-pass — tiền lệ:
  (i) ở 248/249/250 đều ở ph1; (i) 259 ở ph2).

### §10.7 RMS=0 (A) / PFR 260 — 0 mẫu — ĐẠT

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **0** mẫu, b **0**
  mẫu, c **0** mẫu, d **0** mẫu, smoke **0** mẫu; 0 chuỗi ≥3 ở mọi
  pass. Tiếng đầu: long idx 142, a idx 144, b idx 163, c idx 105,
  d idx 103, smoke idx 274 (mẫu RMS=0 TRƯỚC tiếng đầu — nội dung
  chưa phát, không tính theo lệ (A)).
- **ĐẠT — đề xuất chuỗi (A) 1 → 2.** Parent quyết ở §14.2-260. Cơ chế
  xem §13.1: có khoang đói 623,4 ms + playhead đóng băng ở vùng hold
  ph 290,533 (pass d) nhưng các mẫu trong khoang đều sounding
  (rms ~0,31) nên không thành mẫu RMS=0.
- PFR: 0 record pfr cả 6 pass → **0/333** (lũy kế 327 + 6). **Lệ PFR
  pha-1-only GIỮ.**

### §10.8 Re-decode / demux 260

- Re-decode [270,300]: long **−1.045 ms NHANH HƠN** (lần 1 decode
  3.807 ms / flush 3.188 ms vs lần 2 decode 2.762 ms / flush 2.010 ms);
  a **+153 ms CHẬM HƠN** (2.194 → 2.347; chậm hơn đợt thứ 2 liên
  tiếp sau 5 lần nhanh); b **+398 ms CHẬM HƠN** (1.690 → 2.088;
  đảo chiều sau 4 lần nhanh liên tiếp); c −358 ms (2.275 → 1.917);
  d **+25 ms CHẬM HƠN** (1.875 → 1.900); smoke −8.280 ms NHANH HƠN
  (13.694 → 5.414; không tính vào 5 pass chính — smoke đo 40 s).
  **2/5 nhanh hơn; lũy kế 158/205 → 160/210.** long nhanh hơn lần
  thứ 3 liên tiếp; c nhanh hơn lần thứ 5 liên tiếp.
- Demux >900 ms — **1 sự kiện mới** trong JSON 260: pass long
  rebuild #7, demux **1.095 ms** (decode 4.810 ms, load1@end 7,6 —
  máy bận nhất đợt ở cuối pass long). **Pool demux>900 ms driver:
  70 → 71** (chỉ tính driver; smoke ngoài pool theo thiết kế từ
  đầu — smoke demux max ph1 1.280 ms ở rebuild #3, không tính).
  Đây là sự kiện demux>900 ms đầu tiên kể từ 252 (pool GIỮ 70
  suốt 253–259).

### §10.9 Drift S2 260 — TỆ HƠN (68 / 683 / 682), ĐỀ XUẤT CHUỖI 1 → 0 (ĐỨT)

- Cụm: long 21, a 12, b 7, c 15, d 13 → **68** (259: 64, +4).
- Over-bar thô: long 229, a 101, b 42, c 155, d 156 → **683** (259:
  488, +195).
- Kept/lọc: long 228, a 101, b 42, c 155, d 156 → **682** (259: 486,
  +196; bộ lọc lag bỏ 1 mẫu over-bar đợt này — ở pass long:
  thô 229 → kept 228; các pass khác thô = kept; tổng mẫu bị lọc lag
  70: long 32, a 7, b 8, c 12, d 11).
- **Bộ ba trên tính lại độc lập bằng python theo đúng luật dive
  (wrapDrift, lag-filter) trên JSON gốc — KHỚP số dive từng pass**
  (cụm = số CUM trong dive log; kept = `nOverBar` trong clusters JSON;
  thô = over-bar trước khi lọc lag). "S2 kept" trong dive log (số mẫu
  sau lọc S2: long 5.335 / a 4.245 / b 4.439 / c 4.601 / d 4.469) là
  số KHÁC — tổng mẫu phân tích, không phải số over-bar sau lọc.
- THO med/p90/max (probe KET LUAN, LOC-S2): long 0,119/0,430/1,107
  (lag 32); a 0,133/0,304/0,611 (lag 7); b 0,115/0,256/0,604 (lag 8);
  c 0,122/0,356/0,893 (lag 12); d 0,130/0,367/0,926 (lag 11); smoke
  0,189/0,367/1,652 (lag 8).
- THO med/p90/max (analyze): long FROZEN 0,207/0,485/0,859, MOVING
  0,063/0,141/1,107; a FROZEN 0,156/0,381/0,611, MOVING 0,104/0,189/
  0,537; b FROZEN 0,133/0,322/0,604, MOVING 0,093/0,167/0,430; c
  FROZEN 0,144/0,430/0,893, MOVING 0,093/0,167/0,819; d FROZEN
  0,159/0,430/0,926, MOVING 0,100/0,178/0,893; smoke FROZEN 0,207/
  0,367/1,463, MOVING 0,081/0,204/1,652.
- Sample interval max: long 1.187,5 ms, a 568,7 ms, b 376,0 ms, c
  628,0 ms, d 623,4 ms; n>100 ms: long 145, a 26, b 25, c 22, d 27;
  smoke max 1.926,8 ms, n>100 ms 132.
- TICK DROUGHT: a n=1.675, b n=1.598, c n=1.396, d n=1.642, long
  n=1.846, smoke n=469; **drought ctxT ≥300 ms: 0 khoang mọi pass;
  ≥100 ms ctxT: 0** — schedule-ahead không bị drought đe dọa theo đúng
  định nghĩa của metric (xem §13.1 về hạn chế: metric này không đo
  khoang đói recorder — đợt này cả sample-interval max và ctxT jump
  đều có khoang ≥0,5 s nên kết luận "không có khoang đói ghi" là
  SAI nếu chỉ đọc drought; xem §13.1).
- Drift TỆ HƠN sau 1 đợt cải thiện (252: 111/633/624 → 253:
  68/436/431 → 254: 39/236/235 → 255: 102/684/675 → 256: 128/964/947 →
  257: **71/554/552** → 258: **74/676/676** → 259: **64/488/486** →
  260: **68/683/682**).
  **Nguyên nhân dẫn đầu: máy bận hơn trong D1 ở pass long**
  (load cuối pass long 7,52; load1 trong cửa sổ decode cuối lên
  8,39; demux 1.095 ms cũng ở cuối pass long) **+ pass d**
  (load cuối 4,95; thô 156 — cao thứ hai sau long). Pass b yên
  nhất (load cuối 0,27) có thô thấp nhất (42). Drift và (A) tách
  nhau đợt này (drift tệ hơn trong khi (A) vẫn 0 mẫu) — nhất quán
  với kết luận 258/259: drift xấu không đủ để tạo mẫu RMS=0 nếu
  playhead không đóng băng đúng cách (xem §13.1). Đề xuất: chuỗi
  cải thiện drift **1 → 0** (ĐỨT — chuỗi 0 → 1 của 259 đứt ngay
  đợt sau). Parent quyết ở §14.2-260.

## §11. Đối chiếu P3↔P4 đợt 259 — NỢ ĐÃ ĐÓNG CẢ HAI PHÍA; SỐ 260 CHO P4-260 ĐỐI CHIẾU

- **P4-259 ĐÃ NỘP** (`docs/PHASE9_ROUND259_P4_LIMITS.md`) và **đối chiếu
  17/17 mục đợt 259, KHỚP P3-259 TỪNG SỐ** (bảng §3.3 của P4-259:
  records 36.620/2.704, playOk 1.530/180, ph1-only 1.061/82,
  Scheduled 1.996/215, Adopted 468/35, holdLoopRestart 1/0, clamp
  54/Δ60, phân loại 53 (iii)+1 (i)+0 KHAC, ph1-only 28/Δ32, replay
  1/0, (A) 0 mẫu + tiếng đầu 138/142/120/172/161/259, playFalse 0,
  PFR 0/327, J live 28/28, J15 0/1.454, N11b n=75 median 2,380 mean
  3,048 DAT 67/75, flush 0/33 ph1 0/49, demux pool 70, re-decode
  158/205, drift 64/488/486, sampler KHÔNG CHẠY early-rate 0/15).
  Mục 15 của P4-259 chỉ là ghi nhận quirk recCount (259: recCount =
  len−1 với a/b/smoke; = len với c/d/long). **Nợ đối chiếu 17/17
  ĐÃ ĐÓNG cả hai phía — không còn nợ nào từ 259.**
- **Quirk recCount đợt 260 (ghi để P4 đối chiếu):** a 6.788 = len−1;
  b 7.043 = len; c 7.026 = len−1; d 6.947 = len−1; long 7.677 = len−1;
  smoke 2.443 = len (khác 259: 259 có b = len−1 và c/d/long = len).
- **Nợ mới cho 261:** P4-260 đối chiếu 17/17 mục đợt 260 — P3-260 đã
  ghi số của mình ở §1/§10 để đối chiếu sau, không phán thay (số 260:
  records driver 35.485 / smoke 2.443; playOk toàn-pass driver 1.526 /
  smoke 145; ph1-only 1.070 / 56; Scheduled 2.000 / 188; Adopted 474 /
  43; holdLoopRestart 0 / 0; clamp driver 44 bước Δ46 / smoke 2 bước
  Δ3; (A) 0 mẫu; playFalse 0; PFR 0/333).

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 260: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 260: smoke 260 đo trên 1 bundle duy nhất (DJQzwyP8 cả
  before/after — khác smoke 251/258 đo trên 2 bundle) nên các số smoke
  260 đồng nhất nội bộ; smoke 260 vẫn ngoài pool driver theo thiết kế
  (như mọi đợt) — các số smoke 260 chỉ là tham chiếu, không dùng cho
  pool. **Lưu ý thêm:** smoke 260 đo trên boot 226, driver 260 đo trên
  boot 227 (reboot giữa S1 và D1) — các số smoke vẫn là tham chiếu
  nội bộ hợp lệ vì phép đo smoke đã hoàn tất (exit=0) trước reboot.

## §13. (A) 260 + cửa DECODE S1/G1/D1 260 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 260 — marker SỚM 24 s (ghi nhận), RMS=0 (A) 0 mẫu: có khoang đói + đóng băng ở vùng hold nhưng mẫu trong khoang đều sounding

- Marker DECODE đầu (smoke S1) 17:45:27Z = +9m36s sau mở đợt, TRƯỚC mốc
  10 phút (17:45:51Z) 24 s — SỚM 24 s. (259: +9m54s, SỚM 6 s;
  258: +10m39s, SAU mốc 39 s.) Nguyên nhân: AB-NOFIX xong
  17:45:23Z, smoke khởi động ngay 17:45:27Z không chờ qua mốc 10 phút
  — P3-260 không cố tình chạy sớm (slot (A) 17:35:51–17:45:51Z là slot
  "tránh tải nặng", không phải luật cấm đo trước 10 phút; marker S1
  vẫn nằm trong slot). Ghi nhận để parent biết; không ảnh hưởng
  verdict (smoke + driver đều exit=0, không abortedW1).
  Cửa 260: S1 [17:45:27Z, 17:48:49Z] (smoke att1 exit=0 — không có
  cửa ABORTED), G1 24 s [17:48:49Z, 17:49:13Z], D1 [17:49:13Z,
  18:24:48Z] (5/5 OK att1 ở attempt 2). Cửa thật trên đây lấy bằng
  marker thật trên đĩa (smoke log + driver log), không theo giờ ước
  tính. **D1 bao gồm reboot #227** (~17:52:58Z–17:54:58Z: máy chết
  + driver khởi động lại) — xem §13.3.
- RMS=0 (A) 0 mẫu ở mọi pass, 0 chuỗi ≥3 (xem §10.7) → (A) ĐẠT; đề
  xuất chuỗi (A) 1 → 2 (khởi động lại). Parent quyết ở §14.2-260.
- **Cơ chế — đối chứng với 256/257/258/259 (kiểm trực tiếp trên JSON gốc):**
  - Khoang đói lớn nhất driver 260 là 1.187,5 ms (long; a 568,7 ms,
    b 376,0 ms, c 628,0 ms, d 623,4 ms) — LỚN HƠN khoang 788,7 ms
    của 259 (và tiệm cận 1.033,8 ms của 258). Có khoang đói ≥1 s
    trong ph1 driver (long 1.187,5 ms; smoke 1.926,8 ms ở ph 300,27
    đầu pass).
  - ctxT jump lớn nhất ph1: long 0,580 s (ph 196,07→196,00), a
    0,401 s, b 0,261 s, c 0,398 s, d **0,540 s (ph 290,53→290,53 —
    đúng vùng hold)**, smoke 0,932 s ở ph 300,27 (đầu pass).
  - **Pass d — đóng băng ở vùng hold NHƯNG không thành mẫu:** playhead
    ĐÓNG BĂNG ở ph 290,5333 trong khoang đói 623,4 ms (t=26.893,2 →
    27.516,6 ms; ctxT 16,782 → 17,322, jump +0,540 s) — đúng chữ
    ký hình học của các sự kiện (A) 256/257/258. NHƯNG các mẫu
    trong khoang đều sounding: rms 0,3145–0,3193 (4 mẫu liên tiếp
    ở ph 290,5333, peakHz 345–366), KHÔNG có mẫu nào rms=0. Recorder
    tỉnh dậy vẫn đọc được audio đang phát (hold loop giữ đoạn
    sounding), nên khoang đói không thành mẫu RMS=0.
    **Điểm phân biệt (đứng vững đợt thứ 2):** đóng băng ở vùng hold
    là điều kiện CẦN nhưng KHÔNG ĐỦ để khoang đói thành mẫu RMS=0 —
    cần thêm recorder đọc được rms=0 khi tỉnh dậy (như 256/257/258:
    1 mẫu). Đợt này điều kiện thứ hai không xảy ra ở bất kỳ pass
    nào, nên (A) về 0 lần thứ 2 liên tiếp.
- **KHÔNG phải chữ ký disconnect 254:** không playFalse, không segment
  cũ bị disconnect; fix bỏ `setTimeout` trong `playSegmentAt` vẫn tại
  chỗ — md5 `reverseAudio.ts` `3130b485e875bfe2b644b21933a91657` (đúng
  post-fix 255, kiểm 18:53Z); unit G/H PASS trên code hiện tại (suite
  148/148, xem §0). Nội dung audio gốc LOẠI TRỪ từ 254 vẫn đứng (ffmpeg:
  mean −9,9 dB mọi cửa sổ quanh các điểm lặng cũ).
- **Nguyên nhân — CẬP NHẬT so với 259:** tải hệ thống KHÔNG giải thích
  được (A) về 0 (như 259). Máy đợt này bận hơn ở cuối pass long
  (load cuối 7,52; load1 trong cửa sổ decode cuối lên 8,39) và drift
  TỆ HƠN (68/683/682 vs 64/488/486) — nhưng (A) vẫn 0. Nhất quán
  với kết luận 258/259: độ dài khoang + vị trí đóng băng KHÔNG đủ,
  phải có thêm yếu tố recorder (trạng thái audio/segment khi tỉnh
  dậy). Chrome main-thread scheduling (GC / renderer work) vẫn là
  nghi phạm dẫn đầu cho khoang đói. Theo dõi ở 261: nếu (A) vẫn 0
  thì chuỗi 1 → 2 → 3; nếu (A) tái diễn ở ph 290,533 thì cần đo sâu
  hơn về GC/main-thread (bật Chrome tracing quanh slot (A)) hoặc
  xem xét đặc tính vùng hold (nội dung audio tại ph 290,5 s?).
- **Hạn chế của metric drought (ghi rõ để 261 không hiểu nhầm — bài học
  §13.1-256/257/258/259 vẫn đứng):** analyze báo "drought ctxT >= 300 ms: 0
  khoang" ở MỌI pass — đợt này đối chiếu thêm sample-interval max
  (1.187,5 ms) + ctxT jump max (0,580 s) cho thấy CÓ khoang đói ghi
  (khác 259: drought 0 khoang nhưng sample-interval max 788,7 ms +
  ctxT jump 0,470 s cũng đã có khoang). Bài học đứng:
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

### §13.2 Quét DECODE cửa S1/G1/D1 260 (P3-260 làm, 18:51:40Z —
quét đồng thời, 376.400 file: toàn hidden_files + repo-1 trừ
node_modules/.git; kết quả lưu `round260-p3/decode-scan260-out.txt`)

- **KHÔNG có cửa ABORTED ở 260** (smoke att1 exit=0, driver att2 5/5
  att1 — giống 259; driver att1 bị giết bởi reboot, không phải
  abortedW1 — JSON long boot 226 đã ghi xong, không có cờ abort).
- **S1 [17:45:27Z, 17:48:49Z]: 15 file — P3 3 file (phép đo của chính
  mình) + 12 file ngoài P3: P1 6 + T5 5 + T8 1.**
  P3: smoke JSON (birth+mtime 17:47:50Z), smoke log (birth 17:45:27Z,
  mtime 17:48:49Z ở biên), smoke260-start.log (birth+mtime 17:45:27Z).
  P1: `round260-p1/wait-decode260b.log` (birth 17:46:57Z, mtime
  18:25:34Z) + `DIAG260-NOTES.md` (birth 17:47:20Z, mtime 17:54:12Z)
  + `__pycache__/exp-traj260.cpython-312.pyc` +
  `__pycache__/means-260-p1.cpython-312.pyc` +
  `__pycache__/skip-260-p1.cpython-312.pyc` (birth+mtime 17:47:03Z)
  + `build260-verify.log` (birth 17:44:34Z, mtime 17:46:18Z — mtime
  trong S1). T5: `PHASE9_ROUND260_T5_LIMITS-DRAFT.md` (birth
  17:45:49Z, mtime 18:39:01Z) + `t5-260-wait-gate.log` (birth
  17:48:06Z, mtime 17:49:06Z) + `t5-260-xcheck.sh` (birth+mtime
  17:47:38Z) + `t5-260-xcheck.txt` (birth+mtime 17:47:45Z) +
  `t5-260-wait-gate.sh` (birth+mtime 17:48:05Z). T8:
  `round260-t8/smoke/test-fail-loud-260t8-boot86e54f40.log`
  (birth+mtime 17:46:00Z).
- **G1 [17:48:49Z, 17:49:13Z]: 16 file — P3 4 file + 12 file ngoài P3
  (T56 10 + T4 1 + T5 1).**
  P3 (phép đo của chính mình): probe long log (birth 17:49:13Z, mtime
  18:00:11Z), driver-260.log (birth 17:49:13Z, mtime 18:24:48Z),
  driver-260-start.log (birth+mtime 17:49:13Z), smoke log (mtime
  17:48:49Z ở biên). T56: `round260-t56/m4-scratch/` 7 file
  (dev-url.txt, m4-run.log, m4-webkit-p1/p2/p3/p5.png,
  m4-webkit-w7-report.json) + `smoke/attempt1/run-webkit-85m4.log` +
  `smoke/attempt1/webkit-85m4-boot86e54f40-m4-webkit-w7-report.json`
  + `smoke/run-webkit-summary-boot86e54f40.txt` (mtime 17:49:02Z,
  birth 17:44:38Z) — 9 file birth 17:49:02Z + 1 file mtime
  17:49:02Z, trong G1 24 s. T4:
  `round260-t4/postboot-t4-260-gate0wait-i3-11.log` (birth+mtime
  17:49:01Z). T5: `t5-260-wait-gate.log` (mtime 17:49:06Z ở biên).
  **G1 0 F theo tiền lệ (254/255/258/259)** — và các nhóm trong G1
  (T56, T4, T5) đều đã được tính qua S1/D1 nên tổng F không đổi
  dù tính hay không tính G1.
- **D1 [17:49:13Z, 18:24:48Z]: 52 file — P3 16 file + 36 file ngoài P3
  (T8 26 + T5 4 + T10 2 + T9 1 + T4 1 + T56 1 + P1 1).**
  P3 (phép đo của chính mình): 5 JSON driver boot 227, 5 probe log,
  driver-260.log, driver-260-start.log, driver-260-start2.log,
  early-rate260.log (mtime 18:08:21Z), early-rate-watcher260-nohup2.out,
  boot226 backup JSON (17:54:29Z). T8: 26 file 17:56:31–17:56:51Z
  (3 file `.bak-boot226` + 23 script/py/mjs mới — T8 dựng lại kit
  sau reboot #227). T5: `t5-260-wait-gate2.sh` (17:49:44Z) +
  `t5-260-wait-gate2.log` (17:49:48Z) + `t5-260-wait-gate3.sh`
  (18:00:28Z) + `t5-260-wait-gate3.log` (birth 18:00:32Z, mtime
  18:38:32Z). T10: `round260-t10/poll.log` (birth 17:55:24Z, mtime
  18:50:26Z) + `poll.sh` (birth+mtime 17:55:24Z). T9:
  `round260-t9/autotrigger-nohup.out` (birth 17:41:24Z, mtime
  17:54:51Z). T4: `round260-t4/monitor-260.log` (birth 17:41:24Z,
  mtime 18:19:32Z). T56: `round260-t56/harness-5pha-260-boot86e54f40.log`
  (birth 17:42:53Z, mtime 17:50:39Z). P1: `DIAG260-NOTES.md` (mtime
  17:54:12Z — đã có trong S1).
  **D1 thêm 4 nhóm mới so với S1: T4, T9, T10, T56** (T5 + P1 + T8
  đã có file trong S1).
- **Đề xuất DECODE 260 (parent phán): 113 → 120 (7 F: 1 F mỗi nhóm có
  file trong S1 — P1, T5, T8; + 1 F mỗi nhóm MỚI trong D1 — T4, T9,
  T10, T56; G1 0 F theo tiền lệ).** P3 KHÔNG gán số F — parent/T10
  phán. (259: 107 → 113, 6 F; 260 nhiều hơn 1 F: T8/T10/T56/T4
  thay cho P2/T7/P4 — P2, T7, T01, P4 không có file trong S1/D1
  đợt này theo quét.)
- **Caveat quét muộn:** quét chạy 18:51:40Z, ~27 phút sau GO
  (18:24:48Z) — như bài học 258/259, file nào bị ghi rồi xóa/ghi đè
  trước khi quét chạy sẽ bị bỏ sót (tiền lệ 259: file P4 tự xóa
  trước quét). Quét lần này stderr RỖNG (không có lỗi file biến mất
  giữa `find` và `stat` như 259) — nhưng P2/T7/T01/P4 vắng mặt hoàn
  toàn trong mọi cửa vẫn chỉ là kết quả quét, parent/T10 đối chiếu
  thêm với LIMITS các luồng khi họ nộp.
- **repo-1: 0 file đổi trong S1/D1 THEO QUÉT** — P3 build dist
  17:41:37Z TRƯỚC S1; không luồng nào rebuild dist trong S1/D1;
  JSON bundleBefore/After chứng minh KHÔNG có flip bundle trong
  S1/D1 (xem §13.3).
- **W1: P3 kiểm gate CLEAR trước mọi lần ghi repo-1/hidden_files
  trong đợt** (6 marker, xem §0 — trừ 18:26–18:40Z T4 mở W1, P3 chờ
  tới khi CLEAR mới chạy phân tích). P3-260 KHÔNG quét W1 (thuộc T4)
  — chỉ ghi nhận cửa DECODE của mình.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round260-p3/` (probe/driver — bản thân phép đo)
  + file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (17:41–17:45Z);
  phân tích 260 chạy SAU D1 (18:40:32Z); quét DECODE chạy 18:51:40Z
  (gate CLEAR); LIMITS viết sau khi quét DECODE (18:53Z, gate CLEAR).
  **Ngoại lệ duy nhất:** marker DECODE-MEASURING stale sau reboot
  (driver att1 bị giết không gỡ marker) — P3 gỡ tay 17:54:40Z
  (marker của chính mình, trước khi khởi động lại watcher + driver
  att2, gate CLEAR sau đó).

### §13.3 Bundle cuối KHÔNG đổi trong đợt — dist rebuild duy nhất 17:41:37Z (của P3, trước S1)

- **Build của P3 (17:41:37Z):** `index-DJQzwyP8.js` md5 `2fbf1676`
  (byte-identical với bundle P1 rebuild ở 259). Smoke bắt đầu
  17:45:27Z trên bundle này (smoke JSON `bundleBefore =
  ["index-DJQzwyP8.js"]`, probe log 17:45:27Z "bundle=
  [\"index-DJQzwyP8.js\"]").
- **KHÔNG có flip bundle trong S1/D1:** cả 6 JSON bundleBefore =
  bundleAfter = `["index-DJQzwyP8.js"]` (kiểm từ JSON gốc) — phép đo
  driver + smoke đồng nhất nội bộ VÀ đúng bundle frame-2 mà parent
  đã quyết GIỮ (REVERT frame-2). Đây là đợt thứ 2 liên tiếp driver
  đo trên bundle giao (259 đo trên CRvYlVlt, 260 đo trên DJQzwyP8
  — cùng là bundle frame-2 cuối, chỉ khác hash do P1 rebuild sau
  D1-259).
- **P1 KHÔNG rebuild dist trong đợt 260** (tính tới lúc P3 kiểm
  18:53Z): dist/ mtime 17:41:37Z, md5 `2fbf1676…` không đổi;
  index.html trỏ đúng bundle này. **Caveat boot:** smoke đo trên
  boot 226, driver đo trên boot 227 — cùng một bundle DJQzwyP8
  (md5 giống nhau ở cả 6 JSON), nên khác boot không ảnh hưởng
  identity bundle; T8/O8-260 kiểm lại bundle trước khi chạy như
  thường lệ.
- **Bài học đứng 258 vẫn giá trị:** khi một luồng khác rebuild dist
  trong đợt, quét DECODE chạy muộn sẽ bỏ sót — đợt này P3 đã chụp
  `stat` dist TRƯỚC S1 (17:41Z) + ghi nhận bundleBefore/After
  trong JSON làm bằng chứng (đúng bài học §13.3-258/259).

## §14. Kit 260 + batch/stage

- Copy kit 259→260 bằng sed; 5 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check + `comm` 27/27 (xem §0). Poll interval probe: 260 ms (sed-drift
  theo số đợt; nhất quán nội bộ). Kiểm LẠI sau reboot #227: chỉ 5
  diff đúng 5 bẫy đã sửa.
- **ĐÃ SỬA — khởi động watcher TRƯỚC driver (nợ (q)-259 ĐÃ ĐÓNG):**
  P3-260 khởi động `early-rate-watcher260.sh` 17:42:17Z trước driver
  att1; sau reboot khởi động LẠI 17:54:50Z trước driver att2;
  watcher quyết 18:08:21Z (early-rate 0/14 → KHÔNG CHẠY sampler v2).
  Lỗi quy trình 259 (watcher tính bù sau driver) KHÔNG tái diễn.
  Thủ tục này giữ nguyên cho 261 + **KHỞI ĐỘNG watcher TRƯỚC driver**.
- **REBOOT #227 (~17:52:58Z, #226→#227, GIỮA D1):** driver att1 bị
  giết (long-226 JSON đã ghi xong, hợp lệ, backup tại
  `round260-p3/boot226/` — KHÔNG đưa vào pool); driver att2 chạy
  lại từ đầu trên boot 227, 5/5 OK att1; watcher khởi động lại;
  marker DECODE-MEASURING stale được gỡ tay (của chính P3); kit
  kiểm lại bằng `comm` sau reboot (chỉ 5 diff bẫy đã sửa); /tmp
  KHÔNG bị wipe. **Nợ 261:** nếu reboot giữa đợt, kiểm lại kit
  bằng `comm` + kiểm lại đường dẫn Chrome + khởi động lại watcher
  TRƯỚC khi chạy lại driver (như 260 đã làm).
- **LỖI MÔI TRƯỜNG — chromium-1255 mất (lần 4):** probe 260 dùng
  chromium-1254 (Chrome for Testing 158.0.8127.18). Kit 261 cần kiểm
  lại đường dẫn Chrome TRƯỚC khi chạy smoke (cache playwright có thể
  đổi sau reboot/dọn cache).
- **LỖI QUY TRÌNH — BOOT_NUM:** đợt 260 chạy smoke KÈM
  `BOOT_NUM=226` và driver att2 KÈM `BOOT_NUM=227`: **smoke JSON có
  `boot.num = 226`, 5/5 JSON driver có `boot.num = 227`** (bootId
  `86e54f40-…` / `a4ea1cdc-…`, btime 1796745142 / 1796752378) —
  không lặp lại lỗi 252 (thiếu BOOT_NUM).
- **LỖI QUY TRÌNH — decode-scan WINDOWS:** `decode-scan260.py` chứa
  WINDOWS dạng epoch (không chứa chuỗi "259") nên blanket sed KHÔNG
  cập nhật — P3 đã sửa tay theo cửa thật 260 trước khi quét (S1/G1/D1
  epoch 260). Kit 261: đưa WINDOWS vào danh sách bẫy kiểm sau sed.
- **LỖI QUY TRÌNH — clamp-scan:** `clamp-scan260.py` đã có trong
  `run-analysis260.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan260-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **W1 BLOCKED 18:26–18:40Z:** T4 mở W1-ACTIVE (đo W1); P3 chờ tới
  gate CLEAR 18:40:29Z mới khởi động phân tích (đúng F-237-P3-1);
  phân tích 18:40:32–18:46:04Z không bị W1 ngắt (0 lần chạy lại).
- **Nợ 261:** (1) base N11b trong final261.py GIỮ list n=78 (3 điểm
  mới đợt 260: a 2,194 / b 1,690 / d 1,875 — kiểm median 2,333 /
  mean 3,005 KHỚP §10.3-260 trước khi chạy); (2) kiểm kit bằng
  `comm` trước khi chạy + kiểm LẠI sau reboot (nếu có); (3) kiểm
  đường dẫn Chrome trước smoke (bài học chromium-1255); (4) đối
  chiếu P4 17/17 mục đợt 260 khi P4-260 nộp (nợ mới — P3-260 đã ghi
  số của mình ở §1/§10/§11 để đối chiếu sau, không phán thay); (5)
  (A) về 0 đợt thứ 2 liên tiếp — theo dõi ở 261: nếu (A) vẫn 0 thì
  chuỗi 1 → 2 → 3; nếu tái diễn ở ph 290,533 thì đo sâu GC/
  main-thread (Chrome tracing quanh slot (A)); khi đọc "drought 0
  khoang", đối chiếu thêm sample-interval max + ctxT jump (bài học
  §13.1); (6) drift tệ hơn ở 260 (chuỗi cải thiện 1 → 0, đứt) —
  theo dõi có nối lại không; (7) KHÔNG tự sửa luật sampler (f)-221;
  (8) sampler v2 KHÔNG chạy ở 260 — kit 261 giữ `concurrency261.py`
  + kiểm `comm` + **KHỞI ĐỘNG early-rate watcher TRƯỚC driver**;
  (9) khi tính lại bộ ba drift, dùng đúng luật dive (thô = over-bar
  trước lọc lag; kept = `nOverBar` trong clusters JSON; KHÔNG dùng
  "S2 kept" của dive log làm số lọc — xem §10.9); (10) driver 260 đo
  trên bundle frame-2 cuối (DJQzwyP8 2fbf1676) — KHÔNG còn caveat
  bundle như 258; P1 KHÔNG rebuild dist trong S1/D1 đợt này; các
  luồng khác KHÔNG rebuild dist trong cửa S1/D1 của P3 (hoặc báo
  trước để P3 dời cửa); (11) clamp (i) = 0 trở lại sau 1 đợt = 1 ở
  ph2 (259) — parent quyết có tính vào chuỗi (i) ph1 hay không;
  (12) marker S1 sớm 24 s so với mốc 10 phút — ghi nhận, không ảnh
  hưởng verdict; (13) Các luồng khác đợt 260: P3-260 KHÔNG đọc LIMITS
  của T1/T2/T4/T5/T7/T01/T56-260 để phán thay (không thuộc nhiệm vụ
  P3); chỉ ghi nhận trên đĩa lúc 18:53Z: T01, T1, T2, T5, T7 đã nộp
  LIMITS + `.done`. Các nợ đứng từ §14-259 vẫn chưa quyết: oversize
  6,4 MB; DR vẫn TẮT; backfill claimed bị revert; TTS 39 cấm kiểm
  lại; ci-security.yml vẫn 403 chờ user; OUTAGE scheduler 8.406 s
  đợt 179 nguyên nhân chưa xác định (host-side).
- **Batch P3-260 (4 file dưới repo-1 — 4 mới + 0 sửa):**
  - `docs/PHASE9_ROUND260_P3_LIMITS.md` (LIMITS này — MỚI) + `.done`
    (0 B — MỚI)
  - `benchmarks/reverse260/audio-probe-260.mjs` (probe kit 260 — MỚI;
    đã sửa đường dẫn chromium-1254, pollStepMs 260)
  - `apps/web/src/lib/reverseAudio260P3.test.ts` (suite test 260, 9/9
    PASS — MỚI)
  - KHÔNG đưa vào batch: `reverseAudio.ts` (KHÔNG ĐỔI so với 259 —
    md5 `3130b485e875bfe2b644b21933a91657` giữ nguyên),
    `reverseAudioWiring.ts` (KHÔNG ĐỔI so với 254 — md5
    `af64718cf2e1b63fa6cc56ae701da7f0` giữ nguyên),
    `benchmarks/reverse259/audio-probe-259.mjs` (KHÔNG ĐỔI).
- **Stage:** paths NUL-delimited có trailing NUL tại
  `~/workspace/repo-1-push/paths-loop/phase9-round260-p3.txt` (4 entry
  text, dưới repo-1, không binary, không entry hidden_files, không
  đường dẫn tuyệt đối, tôn trọng 40 mục loại trừ đứng — kiểm theo mẫu
  phase9-round259-p3.txt).
- **Đợt 260 r260 (P3): P3 chỉ báo số của mình:** P3-260 đóng góp 4 file /
  4 entry / 4 đường dẫn (4 file mới + 0 file sửa). Số tổng đợt 260 do
  T10 tổng hợp ở §14.2-260.
- **Chờ push (cộng dồn sau 259, parent-259): 204–259 = 706 batch / 3.075
  entry / 2.887 đường dẫn / 2.843 file mới** + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
  P3-260 thêm 4 file (4 mới) vào hàng chờ (chưa tính vào tổng trên
  cho tới khi T10-260 cộng).
- **Boot #227 vẫn sống cuối đợt** (btime 1796752378, boot_id `a4ea1cdc-…`,
  kiểm 18:53:22Z) — không có reboot thêm sau #227 trong đợt 260.
- **Nộp đủ 3 cờ trước hạn nộp sớm ~19:35:51Z:** LIMITS + `.done` + paths
  (xem báo cáo cuối cho parent).

## §15. BỔ SUNG SAU REBOOT #46 — P3 xác minh lại độc lập 19:00–19:12Z 08/12/2026 (nộp lại 3 cờ)

- **Reboot #46 (#226→#227, 17:52:58Z) — REBOOT THẬT (P3 xác minh trực tiếp trên đĩa, KHỚP T5-260 §8 từng điểm):**
  - (1) btime/boot_id MỚI: `uptime -s` = 17:52:58Z, boot_id `a4ea1cdc-f647-47fb-9516-efc94bb9c6fc` (kiểm 19:00:42Z — vẫn #227, KHÔNG có reboot #47).
  - (2) journal CHỈ CÒN #227: `journalctl --list-boots` idx 0 = a4ea1cdc…, first entry 17:53:14Z; journal #226 MẤT.
  - (3) PID 1 start 17:53:14Z (`stat /proc/1`); process già nhất systemd/systemd-journal 17:53:14Z — KHÔNG process nào sống trước 17:53:14Z.
  - (4) dpkg.log RESET: 0 dòng trước 17:53:49Z; 2 dòng đầu đều `2026-12-08 17:53:49 startup packages configure` (T5 quan sát 94 B/2 dòng lúc ~17:54Z); nay 1.519 dòng, mtime 17:58:29Z (replay #227 xây lại — cùng số dòng #226).
  - (5) triple (m) #227 eids 14288/14289/14290 @17:53:44.890659/.975043/17:53:45.049468Z, run `ec9fe94c-3f65-4eb6-8a36-098cd57d456b` — legs vs btime #227 (1796752378): **46,891 / 46,975 / 47,049 ms** (muse.db `scheduler.events`, KHỚP T5 từng số tới microsecond). Triple (m) #226 kiểm lại: eids 14264/14265/14266 @15:53:07.832413/.941036/.979353Z, run `83213d9b-0d64-4c8f-b163-2eb090206984`, legs **45,832 / 45,941 / 45,979 ms** — KHỚP T5/T2/T01/parent (d)-259. Run 83213d9b chỉ có 5 event (14248 dispatched @14:35:51Z, triple, 14279 succeeded @17:21:47.344006Z) — **0 sự kiện muộn** tới max eid 14299 (kiểm 19:05Z; T5 kiểm tới 14293 lúc 18:38:47Z).
  - **/tmp WIPE TOÀN BỘ (kiểm độc lập lần 3):** `find /tmp -not -newermt '2026-12-08 17:52:58'` = 0 file (19:02Z). Khớp T5 §8 + P1 DIAG ("dist260-verify mất").
  - **#226 sống 7.236 s** (15:52:22Z → 17:52:58Z, btime→btime — chuẩn đứng như #225 5.078 s). P1 DIAG ghi 7.252 s (tới /proc/1 mới 17:53:14Z) — khác mốc cuối 16 s, KHÔNG phải sai số đo.
  - Linger mồ côi ngắn 8–27 s sau btime #227 (sampler T9 tới 17:53:06Z; driver-long P3 tới 17:53:19Z; marker-watch tới 17:53:25Z) — KHÔNG phải di-chuyển-phiên (khác #222: 14 phút). Chuỗi reboot không lên kế hoạch 45 → 46.
- **ĐÍNH CHÍNH §0 (dòng ~49) + §14 — "/tmp KHÔNG bị wipe lần này" là SAI:** P3 suy từ file trong `hidden_files/` (đĩa bền) còn nguyên mà chưa từng kiểm /tmp. Đúng: /tmp BỊ WIPE TOÀN BỘ sau #46 (3 kiểm độc lập trên). File P3 sống sót vì nằm ở `hidden_files/` (workspace, đĩa bền), không phải /tmp. Câu "/tmp KHÔNG bị wipe" ở §14 (mục REBOOT) cũng sai theo — đính chính tại đây, giữ nguyên văn bản cũ làm bằng chứng.
- **ĐÍNH CHÍNH NHÃN — "reboot #227" ở §0/§10/§10.4/§13/§14 là SAI NHÃN:** #227 là BOOT mới; sự kiện reboot là **#46**. Các chỗ viết "chết theo reboot #227" (×2), "D1 bao gồm reboot #227", "REBOOT #227 (~17:52:58Z, #226→#227…)" đều phải đọc là "reboot #46 (#226→#227)". Nội dung (thời gian, boot_id) không sai, chỉ sai số hiệu sự kiện. (Cả comment trong `decode-scan260.py` dòng 16 cũng ghi "reboot #227" — lỗi nhãn trong kit, sửa ở kit 261, không ảnh hưởng chức năng.)
- **Driver att1 — giờ chết chính xác 17:53:19Z:** long pass HOÀN THÀNH — KẾT LUẬN ghi 17:53:19Z trong `probe-260-longA-normal-long.log` (records 8.865, sounding 8.493, RMS 0.1134–0.4550, bundle DJQzwyP8→DJQzwyP8, abortedW1=false; các dòng DECODE-END + LOADTRACE đều 17:53:19Z). Driver bị giết ~17:53:19Z+ (trong cửa linger 21 s sau btime #227), trước khi ghi "long OK" và trước pass a–d. Driver att2 (boot 227) chạy lại TOÀN BỘ từ đầu 17:54:58Z, 5/5 OK att1 (long 18:00:11, a 18:08:06, b 18:14:14, c 18:19:07, d 18:24:48). JSON long-226 backup tại `round260-p3/boot226/`, KHÔNG đưa vào pool (đã ghi §0/§13 — đứng). Tải att1 cao (load1 tới 7,66 lúc decode đầu) so với att2 — ghi nhận, không ảnh hưởng verdict (att1 không đưa vào pool).
- **S1 — GIỮ [17:45:27Z, 17:48:49Z] (15 file); số 17:45:45Z (T5 §6 / nhiệm vụ bổ sung) là tick đầu marker-watch, KHÔNG phải giờ marker lên:**
  - Bằng chứng trực tiếp: `run-smoke260.sh` dòng 11 `touch …/DECODE-MEASURING` + log "17:45:27 co DECODE-MEASURING da dat (smoke)". Marker-watch (20 s/lần): CLEAR 17:45:25Z → PRESENT 17:45:45Z (lần đầu quan sát được).
  - Tiền lệ 259: script đặt marker 14:45:45Z (`probe-259-…-smoke.log`: "14:45:45 co DECODE-MEASURING da dat") = S1 ghi nhận 14:45:45Z; marker-watch lần đầu PRESENT 14:45:57Z (12 s SAU). → Quy ước đứng: **S1 = giờ script đặt marker**, không phải tick đầu marker-watch quan sát được.
  - Kiểm chéo cửa [17:45:45Z, 17:48:49Z]: 13 file (mất 2 file P3 sinh 17:45:27Z), nhóm F KHÔNG ĐỔI (P1 6, T5 5, T8 1 — file sớm nhất T5 sinh 17:45:49Z; T8 sinh 17:46:00Z; P1 ≥17:45:52Z). **Đề xuất DECODE 113 → 120 (7 F) GIỮ NGUYÊN.** T4-260 xác minh độc lập ×2 KHỚP S1 15 file theo cửa [17:45:27Z,…]. P1 DIAG: "DECODE-260 lên 17:45:27Z" — khớp. (T4 đếm G1 13 file so với P3 16 — chênh 3 file P3 ở biên; G1 = 0 F theo tiền lệ nên không ảnh hưởng đề xuất.)
  - Flap G1: marker-watch CLEAR 1 tick 17:49:05Z (smoke gỡ marker 17:48:49Z → driver đặt lại 17:49:13Z); waiter v1 T5 báo CLEAR giả 17:49:06Z; marker PRESENT lại 17:49:25Z. T5 không viết gì vào repo-1 trong khoang flap (chỉ kiểm tra trạng thái; `t5-260-wait-gate.log` mtime 17:49:06Z là log riêng của T5 ở hidden_files). Flap là hệ quả thiết kế (smoke gỡ marker khi xong, driver đặt lại khi bắt đầu) — waiter phải yêu cầu CLEAR ỔN ĐỊNH (T5 đã đổi waiter v2/v3: 3× CLEAR liên tiếp 60 s).
  - "Flap 2 lần sau GO" (T5 §6): marker-watch CLEAR 18:25:12Z/18:25:32Z (DECODE-MEASURING đã gỡ ở GO 18:24:48Z ✓) rồi PRESENT 18:25:52Z — nhưng đó là **W1-ACTIVE của T4** (3 đường W1), KHÔNG phải DECODE-MEASURING. Nguyên nhân XÁC ĐỊNH ĐƯỢC: T4 mở W1-ACTIVE ~18:25:52Z, giữ tới ~18:35:32Z (có tick CLEAR thoáng 18:29:12Z/18:29:32Z/18:32:12Z). Không phải flap DECODE. **GO 18:24:48Z đứng.**
- **Watcher — bằng chứng lần 1 + lỗi truncate log (nợ kit 261):**
  - Lần 1: khởi động 17:42:17Z (TRƯỚC driver att1 17:49:13Z) — P1 DIAG xác nhận độc lập: "P3-260 early-rate watcher chạy từ 17:42:17Z" (P1 kiểm gate 17:44:24Z). Chết theo reboot #46 (pid 187773 — ghi trong LIMITS §10 lúc 18:58Z theo quan sát lúc chạy).
  - Caveat: `early-rate-watcher260.sh` dòng 11 `: > "$LOG"` — TRUNCATE log mỗi lần khởi động. Lần khởi động lại 17:54:50Z đã XÓA dòng "watcher bat dau 17:42:17Z" khỏi `early-rate260.log` (log nay chỉ còn lần 2: 17:54:50Z → quyết 18:08:21Z). Bằng chứng lần 1 còn lại: (a) LIMITS §10 ghi lúc 18:58Z theo quan sát trực tiếp lúc chạy; (b) P1 DIAG 17:44:24Z (độc lập).
  - Lần 2: khởi động lại 17:54:50Z (TRƯỚC driver att2 17:54:58Z, 8 s trước) — log còn nguyên trên đĩa; quyết 18:08:21Z (0/14 → KHÔNG CHẠY sampler v2). **Nợ (q)-259 ĐÃ ĐÓNG** (cả 2 lần đều khởi động trước driver). **Nợ kit 261: watcher log phải append (>> + header mỗi lần chạy), không truncate.**
- **Kit re-baseline sau #46 (comm — 0 tham chiếu boot cũ):** grep `86e54f40|1796745142|1796740064` trên toàn bộ *.py/*.sh/*.mjs kit = **0 kết quả** (JSON đo là dữ liệu, không phải kit — chứa boot 226 là đúng). Tập file kit = đúng 27 script như 259 (đổi tên 259→260, comm tên file khớp 1-1, không thừa/thiếu). 5/5 bẫy đã sửa còn nguyên: drule/final `range(208, 261)`; flush-pool tuple gồm 259+260; r2p glob round259; final260 base N11b n=75; decode-scan WINDOWS epoch 260. Thay đổi kit duy nhất sau tạo: `decode-scan260.py` mtime 18:26:50Z = chính sửa WINDOWS (bẫy 5) trước quét 18:51:40Z. Kit chạy thành công trên #227 (driver att2 5/5 OK + phân tích + suite 148/148) — re-baseline chức năng đạt.
- **dist/ KHÔNG rebuild sau #46 — "P1 rebuild sau #46" KHÔNG có trên đĩa:** P1 DIAG 17:54Z: "dist md5 van 2fbf1676; kit nguyen". P3 kiểm lại 19:00:42Z: md5 `2fbf16769a70091d0abe4c77212cfc2f`, mtime 17:41:37Z (bản P3 tự build lúc dist biến mất), index.html trỏ DJQzwyP8. P1 chỉ XÁC MINH (rebuild-verify 17:46:20Z tại staging /tmp/dist260-verify, byte-identical → KHÔNG copy lại), không rebuild dist. **P1-260 chưa nộp LIMITS/paths lúc 19:09Z.** Mọi đo (A)/sampler/drift/J/N11b trong LIMITS này đều trên DJQzwyP8 2fbf1676 — bundle P1-260 final = DJQzwyP8 (P1 verify byte-identical 17:46:20Z). Nếu P1 rebuild sau 19:09Z, đó là việc của 261.
  - "driver restart 17:49:13Z" (nhiệm vụ bổ sung / T5 §6): đó là driver attempt 1 (khởi động lại đo sau smoke); khởi động lại SAU REBOOT là 17:54:58Z (attempt 2). Hai mốc đều đã có trong LIMITS (§0/§13/driver-260.log) — chỉ khác cách gọi.
- **Nộp lại 3 cờ sau reboot (trước hạn nộp sớm ~19:35:51Z):** LIMITS này (bổ sung §15 — size/md5/mtime mới xem báo cáo cuối) + `.done` 0 B (tạo SAU khi LIMITS chốt) + paths `phase9-round260-p3.txt` (4 entry như cũ, không đổi nội dung). Cờ cũ 18:59:12Z được thay bằng cờ mới này. Boot #227 vẫn sống lúc nộp lại (btime 1796752378, kiểm 19:00:42Z) — không có reboot #47.
