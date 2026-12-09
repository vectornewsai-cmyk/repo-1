# PHASE9 ROUND 262 — P3 LIMITS

Đợt 262 = đợt thứ 70 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 23:35:51Z 08/12/2026 (06:35:51 +07 09/12). Hạn nộp sớm
~01:35:51Z, hạn cứng 02:35:51Z 09/12/2026 (09:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ bàn giao (q)-261, parent quyết:** base N11b trong final262.py
GIỮ list n=80 (median 2,359 / mean 3,038 — kiểm KHỚP §10.3-261 TRƯỚC khi
chạy); watcher log APPEND (nợ đã đóng ở 261 — giữ nguyên); theo dõi (A)
ở ph 290,533 + drift (drift 261 TỆ HƠN: 118/894/875, chuỗi cải thiện
GIỮ 0 đợt thứ 2); kiểm kit bằng `comm` trước khi chạy + kiểm lại sau
reboot (nếu có); kiểm đường dẫn Chrome trước smoke (chromium-1255 đã
mất — bài học 257).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-261 (agg `docs/PHASE9_ROUND261_LIMITS.md` 103.059 B /
  `a51f51d0`, ĐỢT SẠCH #42, (q) parent-261 = 57).** r261 = 14/26/26/25;
  204–261 = 734/3.133/2.941/2.897. Chờ push 204–261 = 734 batch /
  3.133 entry / 2.941 đường dẫn / 2.897 file mới (+ 1 file oversize
  6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`, số phận
  chưa quyết).
- **REBOOT #50 (#230→#231, ~23:34:03Z) xảy ra TRƯỚC khi mở đợt 1m48s:**
  boot #231 (btime 1796772843 = 23:34:03Z, boot_id
  `d958ab63-1583-47fc-94fe-8807e119545d` — P3 kiểm trực tiếp lúc mở đợt
  23:39:41Z, KHỚP uptime -s và KHỚP brief; T01-262 xác minh #50 độc lập
  — P3 KHÔNG phán lại #50). /tmp đã wipe theo reboot.
- **REBOOT #51 (#231→#232, ~23:54:06Z) xảy ra GIỮA D1** (xem §13.1):
  boot #232 (btime 1796774046 = 23:54:06Z, boot_id
  `f0926429-392a-43d9-b74e-780ad611928a` — P3 kiểm trực tiếp 23:55:07Z
  ngay sau khi phát hiện: uptime -s 23:54:06Z, boot_id mới, /tmp wipe).
  #231 sống 1.203 s (23:34:03Z → 23:54:06Z). Driver lần 1 đang chạy
  pass long thì bị giết; long #231 ĐÃ HOÀN THÀNH trước reboot (JSON đầy
  đủ + dòng KET LUAN 23:54:08Z — xem §13.1). **T01-262 xác minh #51 độc
  lập — P3 KHÔNG phán lại #51.** Driver chạy lại trên #232 (xem §0
  driver); smoke đo trên #231, driver 5/5 đo trên #232 (cùng mẫu 260:
  smoke boot 226, driver boot 227).
- **Kit 262 — đã tạo và kiểm bằng `comm` TRƯỚC khi chạy + kiểm LẠI sau
  reboot #51:** kit round262-p3 ban đầu KHÔNG tồn tại. P3 tự tạo bằng
  cách copy 27 file script từ round261-p3 + sed 261→262, theo đúng thủ
  tục P3-256/257/258/259/260/261. 27 file: ab-nofix262.ts, analyze262.py,
  check-gate262.sh, clamp-scan262.py, concurrency262.py,
  decode-scan262.py, drule262.py, early-rate-watcher262.sh,
  early-rate262.py, extract262.py, final262.py, flush-pool262.py,
  jlive262.py, longA262-dive-262.mjs, mp4AudioDemux.ts, pf262.py,
  r2p262.py, reverseAudio.ts, reverseAudioPartial.ts,
  reverseAudioWiring-262-NOFIX.ts, run-all262.sh, run-analysis262.sh,
  run-normal-long262.sh, run-normal-once262-w1safe.sh, run-smoke262.sh,
  run-suite262.sh, write-limits262.sh.
  Bẫy sed đã sửa (tương tự 261): (1) `range(208,262)` →
  `range(208,263)` trong drule262.py + final262.py; (2) tuple flush-pool
  thêm 261 → (…, 259, 260, 261, 262); (3) r2p262.py thêm dòng glob
  round261 (sau dòng round260) + glob round262; (4) base N11b trong
  final262.py GIỮ list n=80 — đã kiểm độc lập bằng python TRƯỚC khi
  chạy: n=80, median=2,359, mean=3,038, DAT(≤5s)=72/80, KHỚP §10.3-261;
  comment base cập nhật "qua dot 261 … +2 diem moi dot 261: a 4,545 /
  d 4,085"; (5) **decode-scan262.py WINDOWS — BẪY ĐỨNG:** WINDOWS dạng
  epoch nên blanket sed KHÔNG cập nhật — P3 sửa tay theo cửa thật 262
  SAU khi driver xong, TRƯỚC khi quét (S1/G1/D1a/D1b epoch 262, xem
  §13.2); (6) **early-rate-watcher262.sh APPEND — GIỮ NGUYÊN** (không
  truncate, đã xác minh bằng restart thử 23:50:01Z — xem §0 watcher);
  (7) band clamp-scan (iii) [300,1,300,6] đã có; (8) clamp-scan có
  trong run-analysis262.sh; (9) poll interval 262 ms (probe
  `pollStepMs: 262`, comments); (10) `concurrency262.py` dùng sed
  targeted riêng; `mn=255` trong probe là byte init (Uint8 min) — PHẢI
  giữ, không sed (đã kiểm: probe 262 còn đúng `mn=255` ×2). Compile
  check: py_compile tất cả .py, bash -n tất cả .sh, node --check .mjs
  — đều OK.
  **`comm` kiểm kit: 27/27 KHỚP HOÀN TOÀN trừ đúng 4 bẫy đã sửa** —
  kiểm lần 1 trước khi chạy (23:40Z): 23 file blanket-sed
  byte-identical với `sed 's/261/262/g'` từ kit 261,
  `concurrency262.py` byte-identical với targeted sed; 4 diff đúng
  4 bẫy đã sửa (drule/final range, final base n=80, flush-pool tuple,
  r2p glob round261). decode-scan262.py lúc đó CHƯA diff (WINDOWS vẫn
  epoch 261) — đã sửa sau driver và kiểm lại bằng `date -d` từng biên
  (xem §13.2). **Kiểm LẠI sau reboot #51 (23:55Z):** cùng 4 diff đúng
  4 bẫy đã sửa, mọi file khác byte-identical với blanket sed — kit
  KHÔNG HỀ HẤN sau reboot; Chrome + video kiểm lại OK (xem dưới).
  File `longA262-dive-262.mjs` được đổi tên từ bản copy
  `longA262-dive-261.mjs` (sed tên file chỉ thay lần 261 đầu tiên) để
  khớp tên mà run-analysis262.sh gọi — nội dung đã sed 261→262 đầy đủ.
  `reverseAudio.ts` trong kit md5
  `3130b485e875bfe2b644b21933a91657` = đúng md5 post-fix 255;
  `reverseAudioWiring.ts` trong kit md5
  `af64718cf2e1b63fa6cc56ae701da7f0` (không đổi từ 254).
- **Chromium:** 1255 vẫn vắng (lần 6); probe dùng chromium-1254 (Chrome for
  Testing 158.0.8127.18, kiểm `--version` OK — kiểm đường dẫn Chrome
  TRƯỚC smoke theo nợ 258; kiểm LẠI sau reboot #51, vẫn OK). Video
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` còn
  (60.176.543 B).
- **File repo-1 đã tạo (trước S1, gate CLEAR):**
  `benchmarks/reverse262/audio-probe-262.mjs` (mới, 23:40Z — copy từ
  reverse261 + blanket sed; `node --check` OK; chỉ còn `mn=255` ×2
  (byte init, đúng); chromium-1254; pollStepMs 262; KHÔNG còn chuỗi
  "261"/"260"/"259" nào; 52 chuỗi "262");
  `apps/web/src/lib/reverseAudio262P3.test.ts` (mới, 23:40Z — copy từ
  test 261 + sed, 0 chuỗi "261"/"260").
  **`reverseAudio.ts` trong repo KHÔNG ĐỔI so với 261: md5
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255);
  `reverseAudioWiring.ts` md5 `af64718cf2e1b63fa6cc56ae701da7f0`
  (không đổi từ 254). Không có fix code mới ở 262 — fix (A) của 255
  vẫn đứng.**
- **Build 23:41:37–23:43:21Z: `npm run build` exit=0 (script build =
  `tsc && vite build` nên tsc 0 lỗi), vite built 32,28 s. Bundle duy
  nhất `index-kGV2iAMw.js` (md5 `ca7c2bf1`) — byte-identical với bundle
  O8 mà parent-261 đã kiểm (md5 ca7c2bf1)** (nguồn không đổi sau đợt
  261). **VÀ bundle này LÀ bundle được đo:** smoke + driver đo HOÀN
  TOÀN trên kGV2iAMw (bundleBefore = bundleAfter ở cả 6 JSON — xem
  §13.3). dist/ mtime 23:42:35Z, md5 không đổi lúc kiểm 00:47:32Z và
  00:50:52Z (P1 KHÔNG rebuild trong S1/D1).
- **Suite 23:43:27–23:45:51Z: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio262P3 9/9). **AB-NOFIX 23:45:55–23:46:03Z: PASS** — bản
  trước-fix tái hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1,
  pc+1, hlr+0; lần lặp 2 pc+0, hlr+1, pf+0; segOffset=30040,
  outsideBy=67.
- **Watcher (APPEND — giữ nguyên từ 261):** khởi động 23:46:06Z
  (TRƯỚC driver, đúng lệ đứng). **Restart thử 23:50:01Z (xác minh
  APPEND):** kill watcher cũ (PID 12228), khởi động lại bằng `>>`
  append — log cũ 2 dòng 23:46:06Z CÒN NGUYÊN, 2 dòng mới (header
  restart + "watcher bat dau" 23:50:01Z) append sau. **Khởi động lại
  lần 2 sau reboot #51 (23:56:03Z, boot mới f0926429):** log cũ 4 dòng
  CÒN NGUYÊN, 2 dòng mới append sau — watcher chạy tiếp và quyết lúc
  00:09:34Z. Log early-rate262.log cuối có 3 khối (re)start
  (23:46:06Z, 23:50:01Z, 23:56:03Z), không dòng nào bị mất.
- **Cửa DECODE thật 262:** S1 **[23:46:08Z, 23:49:23Z]** (smoke att1
  exit=0 — KHÔNG có cửa ABORTED ở smoke, smoke lần đầu đã qua);
  G1 **[23:49:23Z, 23:49:33Z]** 10 s; D1a **[23:49:46Z, 23:54:08Z]**
  (driver lần 1 trên boot #231 — long HOÀN THÀNH, bị reboot #51 giết
  giữa long→a); D1b **[23:56:05Z, 00:27:10Z]** (driver chạy lại trên
  boot #232 — long chạy lại + a/b/c/d). Driver **5/5 OK att1 trên
  #232** (long 00:01:21, a 00:09:31, b 00:15:08, c 00:22:01,
  d 00:27:10; marker GO 00:27:10Z). Không retry, không abortedW1.
  Marker S1 = +10m17s sau mở đợt, SAU mốc 10 phút 23:45:51Z 17 s —
  TRỄ 17 s so với mốc (khác 261: SỚM 22 s; 260: SỚM 24 s; 259: SỚM
  6 s; 258: SAU mốc 39 s). Nguyên nhân: build + suite đợt này chậm
  hơn (build xong 23:43:21Z, suite xong 23:45:51Z, AB-NOFIX xong
  23:46:03Z, smoke khởi động ngay 23:46:08Z không chờ qua mốc — slot
  (A) 23:35:51–23:45:51Z là slot "tránh tải nặng", không phải luật cấm
  đo sau 10 phút; marker S1 vẫn nằm trong slot đo (A) thực tế).
  Ghi nhận để parent biết; không ảnh hưởng verdict (smoke + driver
  đều exit=0, không abortedW1).
- **(A) cơ chế 262: 2 MẪU Ở PASS d — (A) KHÔNG ĐẠT** — xem §1, §10.7,
  §13.1. Chuỗi (A) 3 → 0 (GÃY — lần đầu tái diễn kể từ 258).
- **Tải máy đợt này — YÊN HƠN HẲN 261 (sau reboot #51):** loadPreClick
  long #232 5,87 (smoke #231: 8,59); load lúc driver lần 2 bắt đầu
  2,58; load1 trong cửa sổ decode đầu smoke mean 9,47 max 10,33
  (máy bận lúc smoke trên #231); decode đầu long #232 8.401 ms
  (261: 11.178 ms); decode đầu smoke 10.953 ms (flush 9.401 ms);
  flush ≥6 s ph1 2/33 (261: 25/43 — TỐT HƠN NHIỀU). Dù máy yên hơn,
  (A) vẫn tái diễn ở pass d — tải hệ thống KHÔNG phải yếu tố quyết
  định (A) (nhất quán với kết luận 258/259/260/261).
- **Gate kiểm trước mọi lần ghi:** 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round262-t4/W1-ACTIVE,
  hidden_files/DECODE-MEASURING, round262-t4/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — đều absent lúc kiểm (gate CLEAR lúc
  23:40Z trước khi ghi repo, 23:41Z trước build, 23:43Z trước suite,
  23:45Z trước AB-NOFIX, 23:46Z trước smoke, 23:56Z trước driver chạy
  lại, 00:37Z trước phân tích, 00:47Z trước quét DECODE, 00:50Z trước
  khi ghi LIMITS). **CÓ 1 episode BLOCKED đợt này:** T4 mở W1-1
  [00:27:26Z, 00:31:04Z] + W1-2 [00:31:32Z, 00:35:05Z] (xem §13.2) —
  P3 kiểm gate BLOCKED lúc 00:28:55Z, CHỜ W1 xóa rồi mới chạy phân
  tích 00:37:07Z (gate CLEAR 00:37:03Z). Phân tích chạy
  00:37:07–00:44:15Z, không bị W1 ngắt giữa chừng (0 lần chạy lại;
  analysis262.log sạch). Quét DECODE chạy 00:47:54Z (gate CLEAR).

## §1. Verdict — ĐO MỚI 262 (parent quyết FINAL ở §14.2-262)

- **(A) KHÔNG ĐẠT — 2 MẪU RMS=0 Ở PASS d, 0 CHUỖI ≥3, CHUỖI 3 → 0
  (GÃY — ĐỀ XUẤT):** RMS=0 (A) sau tiếng đầu (pha 1): long **0**,
  a **0**, b **0**, c **0**, d **2** (idx 704/705, ph 290,5 — xem
  §13.1), smoke **0**; 0 chuỗi ≥3 ở mọi pass. Lần đầu (A) tái diễn
  kể từ 258 (259/260/261 đều 0 mẫu). Khoang đói lớn nhất driver
  934,2 ms (long, ph 295,67 — KHÔNG thành mẫu); khoang đói pass d
  931,9 ms ở ph 290,5 (ctxT jump 0,801 s) THÀNH 2 mẫu. Đề xuất chuỗi
  (A) **3 → 0**. **Parent quyết ở §14.2-262.** Chi tiết đầy đủ ở
  §10.7 + §13.1.
- **Sampler v2 KHÔNG CHẠY — early-rate long+a 2/16 = 12,5% ≤ 15%**
  (long 2/10 + a 0/6 flush ≥6 s) → QUYẾT KHÔNG CHẠY (luật (f)-221).
  Watcher khởi động 23:46:06Z (TRƯỚC driver) — restart thử 23:50:01Z
  (xác minh APPEND, xem §0); khởi động lại sau reboot #51 23:56:03Z;
  quyết lúc 00:09:34Z (3 s sau "normal-a OK" 00:09:31Z) trên CÙNG
  JSON long+a (#232), CÙNG phép tính mà watcher chạy. KHÔNG có cờ
  `SAMPLER262-ON`; 0 file conc262-*.log (sampler không chạy cho b/c/d
  — đúng luật). Đề xuất chuỗi sampler BẬT **1 → 0 (ĐỨT)**. Xem §10.4.
- **BUNDLE — KHÔNG CÒN CAVEAT:** driver 262 đo HOÀN TOÀN trên bundle
  **frame-2 `index-kGV2iAMw.js` (md5 `ca7c2bf1`)** — bundle O8 mà
  parent-261 đã kiểm (dist thật apps/web/dist/). Cả 6 JSON
  bundleBefore = bundleAfter = `["index-kGV2iAMw.js"]`; smoke cũng
  đo trên 1 bundle duy nhất — phép đo đồng nhất nội bộ VÀ đúng
  bundle giao. P1 KHÔNG rebuild dist trong S1/D1 (dist mtime
  23:42:35Z, md5 không đổi lúc kiểm 00:47:32Z và 00:50:52Z).
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **1.961** /
  smoke 182; loopAheadAdopted driver **461** / smoke 49;
  holdLoopRestart driver **0** (261: 0) / smoke 0. playOk Δ toàn-pass
  driver **1.501** / smoke 133; pha-1-only driver **1.034** / smoke
  54. playFalse 0 mọi pass driver/pha (smoke ph2 cũng 0 — khác 261:
  smoke ph2 có 1 hit). Tổng "lần nối đoạn" = playOk + Adopted =
  1.501 + 461 = 1.962 (driver) — cùng bậc với 1.779 ở 261 (nhiều hơn
  do records nhiều hơn: 32.548 vs 24.296 — xem §10.1).
- **Decode/flush:** decode đầu long 8.401 ms, a 2.226 ms, b 2.496 ms,
  c 2.078 ms, d 2.359 ms, smoke 10.953 ms (flush 9.401 ms); J live
  ph1 28/28, 0 trượt; **flush ≥6 s ph1 2/33, mọi pha 2/49** (261:
  25/43, 32/59 — TỐT HƠN NHIỀU, do máy yên sau reboot #51); drift
  S2 CẢI THIỆN NHIỀU (xem §10.9).
- **Smoke 262 (S1 thật [23:46:08Z, 23:49:23Z], exit=0 — đo trên 1
  bundle duy nhất kGV2iAMw, boot 231):** records 2.545 (ph1 1.106 +
  ph2 1.439); sounding 1.959, RMS 0,1395–0,4503 (median sounding
  0,3143 — xem §10.1); playOk Δ toàn-pass 133 / pha-1-only 54;
  playClamped 3 bước Δ3 (toàn ph2); playFalse 0 ph1 / 0 ph2; pfr 0;
  decode đầu 10.953 ms (flush 9.401 ms — loadPreClick 8,59; load1
  trong cửa sổ decode đầu mean 9,47 max 10,33); LOADTRACE n=326
  (262 ms/mẫu), loadPreClick 8,59; rebuild ph1 n=2 max 6.595 ms;
  demux max ph1 1.099 ms (first) / rebuild 586 ms; THO FROZEN med
  0,256. G1 10 s (23:49:23–23:49:33Z).
- **Suite 262: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio262P3 9/9 PASS; tsc 0 lỗi). **AB-NOFIX: PASS** (xem §0).
- **Driver 262 (D1a [23:49:46Z, 23:54:08Z] + D1b [23:56:05Z,
  00:27:10Z] — bị reboot #51 ngắt giữa chừng; GO 00:27:10Z):
  5/5 OK att1 trên boot #232** (long 00:01:21, a 00:09:31,
  b 00:15:08, c 00:22:01, d 00:27:10; marker GO 00:27:10Z). Không
  retry, không abortedW1. BOOT_NUM=231 (smoke) / 232 (driver); 6/6
  JSON driver+smoke có `boot.num` đúng (smoke 231, driver 232;
  bootId `d958ab63-…` / `f0926429-…`, btime 1796772843 / 1796774046).
- **Records tổng 262: 35.093** (driver 32.548 + smoke 2.545) — đếm
  `len(records)` TRỰC TIẾP từ JSON gốc (long 6.806 / a 6.305 / b
  6.412 / c 6.514 / d 6.511 = 32.548; smoke 2.545). **Nhiều hơn 261
  (26.397) do máy yên: sample interval median ~15–20 ms, n>100 ms
  thấp (long 173, a 40, b 43, c 46, d 42) nên tổng mẫu nhiều hơn.**
  **playFalse 0** mọi pass/pha driver + smoke. playOk Δ toàn-pass
  driver **1.501** / smoke **133**; pha-1-only driver **1.034** /
  smoke **54** (xem §11 về 2 định nghĩa + loopAheadAdopted làm số
  loop mới).
- **J live ph1: 28/28, 0 trượt** (long 9, a 5, b 5, c 4, d 5) — xem
  §10.1. Biên hẹp nhất ph1: long 8,991 s (rebuild #4 decode 6.009 s,
  preload 15 s).
- **J15: 0/1.547, biên 0,318 s KHÔNG ĐỔI (lần thứ 27)**; J15>15 s: 631
  (261: 626, +5); phân biệt thật 6 (GIỮ); J12>12 s: 783 (261: 775,
  +8); phân biệt thật **26 (GIỮ)** — xem §10.2.
- **N11b: +3 điểm mới** (a 2,226 / b 2,496 / d 2,359 — cả 3 đều
  loadPreClick < 1,2 và decode NHANH hơn median cũ);
  **n 80 → 83; median GIỮ 2,359 s; mean 3,038 → 3,013 s; ĐẠT
  75/83** — xem §10.3.
- **Re-decode [270,300]: 2/5 nhanh hơn** (long −5.091; a −218; b +2;
  c +314; d +128); **lũy kế 164/215 → 166/220** — xem §10.8.
- **RMS=0 (A): 2 mẫu (pass d) — KHÔNG ĐẠT** (xem trên); PFR: **0/345**
  (lũy kế 339 + 6).
- **Clamp: 44 bước driver, Δ50 — 44 (iii) + 0 (i) + 0 KHAC** (band
  [300,1,300,6] giữ từ 253; quy ước toàn-pass như 261); smoke 3 bước
  Δ3 (3 (iii) + 0 KHAC). Ph1-only: driver 21 bước (record), Δ25;
  smoke 0 bước, Δ0. replay ph≤270,6 (sự kiện clamp): driver 0, smoke
  0 → 0. **Clamp (i) = 0 — giữ 0 đợt thứ 3 liên tiếp** — xem §10.6.
  (Lưu ý đếm theo (p)(6)-261: "bước" = số record, Δ = tổng dpc —
  ph1-only driver là 21 bước, Δ25, KHÔNG phải "25 bước".)
- **Flush ≥6 s: ph1 2/33, mọi pha 2/49** — xem §10.5.
- **Demux >900 ms: 1 sự kiện mới** (long rebuild 908 ms) → **pool
  76 → 77** — xem §10.8.
- **Sampler v2: KHÔNG CHẠY (early-rate 2/16 = 12,5% ≤ 15%; xem
  §10.4 — watcher chạy ĐÚNG LÚC + APPEND đã xác minh + khởi động
  lại sau reboot). Chuỗi sampler BẬT đề xuất **1 → 0 (ĐỨT)**.
  Parent quyết ở §14.2-262.
- **Drift S2: 87 cụm / 619 thô / 617 lọc — CẢI THIỆN NHIỀU** (261:
  118/894/875) — đề xuất chuỗi cải thiện **0 → 1** (đứt từ 260, nay
  cải thiện lại sau 2 đợt không cải thiện); lag filter bỏ 2 mẫu
  over-bar (long 2, a/b/c/d 0) (xem §10.9).
- **Quét DECODE cửa S1/G1/D1a/D1b 262: xem §13** — S1: 4 file (P3 3 +
  1 ngoài P3: T9 1); G1: 3 file (P4 2 + P3 1 biên); D1a: 5 file
  (toàn P3); D1b: 12 file (toàn P3).
  Đề xuất DECODE 262 (parent phán): **127 → 128 (1 F — T9 qua S1;
  D1a/D1b 0 nhóm mới; G1 0 F theo tiền lệ)**.

## PHẦN A — ĐO MỚI 262 (phân tích 00:37:07Z, script kit 262 trên JSON gốc)

### §10.1 J live 262 — 28/28, 0 trượt (long 9 rebuild — biên hẹp nhất 8,991 s)

- long (#232): ph1 rebuild n=9, 0 trượt, max 8.401 s, first 8.401 s.
- a: n=5, 0 trượt, max 3.412 s, first 2.226 s.
- b: n=5, 0 trượt, max 2.875 s, first 2.496 s.
- c: n=4, 0 trượt, max 3.318 s, first 2.078 s.
- d: n=5, 0 trượt, max 2.981 s, first 2.359 s.
- Smoke: ph1 n=2, max 6.595 s (không tính vào 28 driver).
- **TỔNG J live ph1 driver: 28 rebuild, 0 trượt** (261: 38 — long
  đợt này chỉ 9 rebuild thay vì 14; a/b/c/d 4–5). Biên hẹp nhất ph1:
  long 8,991 s (rebuild #4 decode 6.009 s, preload 15 s); a
  11,588 s (rebuild #4 decode 3.412 s, preload 15 s); b 12,125 s
  (rebuild #5 decode 2.875 s, preload 15 s); c 11,682 s (rebuild #1
  decode 3.318 s, preload 15 s); d 12,019 s (rebuild #1 decode
  2.981 s, preload 15 s).
  Decode đầu long #232 8.401 ms NHANH HƠN 261 (11.178 ms) nhưng vẫn
  chậm nhất driver; a/b/c/d trong 2.078–2.496 ms (261: 3.917–4.545 ms)
  — máy yên hơn hẳn sau reboot #51; vẫn 0 trượt. Biên hẹp nhất long
  8,991 s (261: hẹp nhất c 7,173 s) — preload 15 s vẫn đủ rộng.

### §10.2 J15 / J12 262 — 0/1.547, biên 0,318 s KHÔNG ĐỔI (lần thứ 27); phân biệt thật GIỮ 6 / 26

- Pool: 255 file, 1.547 rebuild (+28 mới so với 1.519 đợt 261, 0 MISS
  mới — cả 28 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.547; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 27. J15>15 s: 631 (261: 626, +5); phân biệt thật
  6 (261: 6, GIỮ) — 6 case cũ: 209-long #2/#3/#6/#7, 226-c #7,
  252-long #1; không có case mới nào.
- J12>12 s: 783 (261: 775, +8); phân biệt thật **26 (GIỮ)** — không
  có case mới nào (case mới nhất vẫn 261-long #5).
- Vọt >2×: 89 cặp toàn pool; mới đợt 262: **0 cặp** (261 có 2 cặp
  mới). Không có cặp nào >3× mới (>3× toàn pool: 7 cặp).
- Drule: D12 trượt 3/1.547 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.547; D18 trượt 0/1.547; K5/K6/K7
  trượt 0/1.547 (kích hoạt nhanh-3× K6 88,2% / K7 81,4%). K8 trượt
  11/1.547 — 0 mới (mới nhất vẫn 255-b #1); K8 là luật yếu hơn, chỉ
  ghi nhận, không đổi verdict.

### §10.3 N11b 262 — +3 điểm mới (NHANH), n 80 → 83

- long (#232): decode-đầu 8.401 ms, loadPreClick 5,87 → KHÔNG
  eligible (tham chiếu).
- a: decode-đầu 2.226 ms, loadPreClick 1,00 → **TÍNH** (< 1,2).
- b: decode-đầu 2.496 ms, loadPreClick 0,54 → **TÍNH**.
- c: decode-đầu 2.078 ms, loadPreClick 2,38 → KHÔNG tính (> 1,2).
- d: decode-đầu 2.359 ms, loadPreClick 1,09 → **TÍNH**.
- **n 80 → 83; median GIỮ 2,359 s; mean 3,038 → 3,013 s;
  ĐẠT 75/83.** Base list trong final263.py GIỮ list n=83 này (3
  điểm mới a 2,226 / b 2,496 / d 2,359 — kiểm median 2,359 / mean
  3,013 KHỚP §10.3-262 trước khi chạy). Cả 3 điểm mới đều NHANH
  (2,2–2,5 s, quanh median) nên median GIỮ, mean NHÍCH XUỐNG —
  đảo chiều so với 261 (2 điểm mới chậm kéo median/mean lên).

### §10.4 Sampler v2 262 — KHÔNG CHẠY (early-rate 2/16 = 12,5% ≤ 15%)

- Early-rate long+a: long 2/10 + a 0/6 = **2/16 = 12,5% ≤ 15% →
  QUYẾT KHÔNG CHẠY** sampler v2 cho b/c/d (luật (f)-221). Watcher
  khởi động 23:46:06Z (TRƯỚC driver) — restart thử 23:50:01Z (xác
  minh APPEND); khởi động lại sau reboot #51 23:56:03Z; quyết lúc
  00:09:34Z, 3 s sau "normal-a OK" 00:09:31Z, trên cùng JSON long+a
  (#232) (xem `early-rate262.log`). **KHÔNG có cờ `SAMPLER262-ON`;
  0 file conc262-*.log** (sampler không chạy cho b/c/d — đúng luật).
  **Nợ (q)-261 ĐÃ ĐÓNG:** watcher log APPEND — log cũ còn nguyên
  sau restart thử VÀ sau reboot #51 (xem §0).
  Cờ `SAMPLER262-ON` KHÔNG tồn tại (đúng — sampler không chạy).
- **`concurrency262.py` CÓ trong kit 262** (compile OK, đã kiểm bằng
  `comm` 27/27 trước khi chạy — xem §0). **KHÔNG tự sửa luật sampler
  (f)-221.**
- Decode 262 có **49 sự kiện decode** (ph1 33 + ph2 16), trong đó
  **0 sự kiện có số liệu sampler** (sampler không chạy — tất cả
  chromeCpu=None). Không tính Pearson đợt này (không có số liệu).
- **Chuỗi sampler BẬT đề xuất 1 → 0 (ĐỨT)** (bật ở 261, đứt ở 262).
  Parent quyết ở §14.2-262. Kit 263 giữ `concurrency263.py` + kiểm
  `comm` + **KHỞI ĐỘNG watcher trước driver** (lệ đứng).

### §10.5 Flush 262 — 2/33 ph1, 2/49 mọi pha (TỐT HƠN NHIỀU)

- Flush ≥6 s ph1: long 2/10, a 0/6, b 0/5, c 0/7, d 0/5 → **2/33**
  (mọi pha 2/49). Flush chậm nhất đợt: long rebuild #4 flush
  7.380 ms (decode 8.401 ms — cũng là decode đầu); smoke first
  flush 9.401 ms (decode 10.953 ms — ngoài driver). Decode đầu chậm
  nhất driver 8.401 ms (long #232); decode ph1 chậm nhất 8.401 ms
  (long #232, first).
- Pool flush (208–262): lần đầu (cold) n=232 med 2.308 ms mean 3.074 ms
  max 17.898 ms; rebuild n=1.463 med 3.166 ms mean 4.206 ms max
  16.669 ms; re-decode ph2 n=227 med 1.905 ms mean 2.483 ms max
  11.486 ms; tất cả ph1 n=1.695 med 3.048 ms mean 4.051 ms max
  17.898 ms. flush/tổng decode: med 0,85 mean 0,84 (n=2.458).
- Tương quan: flush~load1mean r=+0,204; flush~cpumean r=+0,387 (n=2.458)
  — tương tự 257/258/259/260/261 (+0,192/+0,199/+0,204/+0,199/+0,204 /
  +0,383); tải CPU vẫn giải thích một phần flush chậm trong pool.
  Theo load1: [0,1) med 2.274 ms (n=410); [1,2) med 2.720 ms
  (n=322); [2,5) med 2.456 ms (n=1.072); [5,8) med 3.612 ms
  (n=568); [8,100) med 5.107 ms (n=86) — các số này từ
  flush-pool262-out.txt (pool 250 file).
- Lưu ý pool: flush-pool262.py đếm 250 file (261: 245 — +5 file JSON
  đợt 261 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235).

### §10.6 Clamp / playFalse 262 — 44 bước driver, 0 (i); 0 KHAC

- Theo pass (clamp-scan262, band (iii) [300,1,300,6] giữ từ 253; quy ước
  toàn-pass như 261): a 9 bước (Δ9), b 11 bước (Δ12), c 11 bước
  (Δ13), d 9 bước (Δ12), long 4 bước (Δ4), smoke 3 bước (Δ3).
  **Tổng driver 44 bước, Δ50; tổng cả smoke 47 bước, Δ53.** Probe
  KET LUAN Δs khớp clamp-scan Δs từng pass (playClamped toàn-pass:
  a 9 / b 12 / c 13 / d 12 / long 4 / smoke 3). Các bước dpc=+2: b
  ph1 idx 227/228 (theo mẫu 261); c ph1 idx 221; d ph1 idx 221 —
  Δ − bước khớp từng pass.
- Ph1-only (so sánh cùng phạm vi với (A)/J live): driver **21 bước
  (record), Δ25** (a 6/Δ6, b 6/Δ7, c 4/Δ5, d 4/Δ6, long 1/Δ1); smoke
  ph1 0 bước, Δ0. Analyze counters Δ playClamped ph1 khớp clamp-scan
  ph1 Δ từng pass (long 1 / a 6 / b 7 / c 5 / d 6 / smoke 0).
- Phân loại 44 sự kiện driver: **44 mép trên (iii) + 0 KHAC + 0 mép
  dưới (i)**. Smoke: 3 (iii) + 0 KHAC. playFalse 0 mọi pass/pha
  driver + smoke; replay ph≤270,6 (sự kiện clamp): **driver 0**,
  smoke 0 → **0**.
- **Clamp (i) = 0 — giữ 0 đợt thứ 3 liên tiếp** (260/261/262 đều 0).

### §10.7 RMS=0 (A) / PFR 262 — 2 mẫu (pass d) — KHÔNG ĐẠT (chuỗi 3 → 0 đề xuất)

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **0** mẫu, b **0**
  mẫu, c **0** mẫu, d **2** mẫu (idx 704/705, ph 290,5 — xem §13.1),
  smoke **0** mẫu; 0 chuỗi ≥3 ở mọi pass. Tiếng đầu: long idx 238,
  a idx 154, b idx 177, c idx 178, d idx 153, smoke idx 299 (mẫu
  RMS=0 TRƯỚC tiếng đầu — nội dung chưa phát, không tính theo lệ (A)).
- **KHÔNG ĐẠT — đề xuất chuỗi (A) 3 → 0 (GÃY).** Parent quyết ở
  §14.2-262. Cơ chế xem §13.1: khoang đói 931,9 ms ở ph 290,5 (pass d)
  + recorder đọc được rms=0 khi tỉnh dậy — điều kiện thứ hai đã xảy
  ra lần đầu kể từ 258.
- PFR: 0 record pfr cả 6 pass → **0/345** (lũy kế 339 + 6). **Lệ PFR
  pha-1-only GIỮ.**
- **Smoke ph2 playFalse = 0** (khác 261: smoke ph2 có 1 hit idx 460)
  — đợt này không có playFalse nào ở bất kỳ pass/pha nào, kể cả smoke.

### §10.8 Re-decode / demux 262

- Re-decode [270,300]: long **−5.091 ms NHANH HƠN** (lần 1 decode
  8.401 ms / flush 7.380 ms vs lần 2 decode 3.310 ms / flush 2.885 ms);
  a **−218 ms** (2.226 → 2.008); b **+2 ms CHẬM HƠN** (2.496 → 2.498 —
  chậm đúng 2 ms, đảo chiều sau nhiều lần nhanh); c **+314 ms CHẬM
  HƠN** (2.078 → 2.392); d **+128 ms CHẬM HƠN** (2.359 → 2.487);
  smoke −4.528 ms NHANH HƠN (10.953 → 6.425; không tính vào 5 pass
  chính — smoke đo 40 s). **2/5 nhanh hơn; lũy kế 164/215 → 166/220.**
  long nhanh hơn lần thứ 5 liên tiếp.
- Demux >900 ms — **1 sự kiện mới** trong JSON 262: pass long
  rebuild 908 ms. **Pool demux>900 ms driver: 76 → 77** (chỉ tính
  driver; smoke ngoài pool theo thiết kế từ đầu — smoke demux max
  ph1 1.099 ms ở first, không tính).

### §10.9 Drift S2 262 — CẢI THIỆN NHIỀU (87 / 619 / 617), ĐỀ XUẤT CHUỖI 0 → 1

- Cụm: long 29, a 10, b 22, c 11, d 15 → **87** (261: 118, −31).
- Over-bar thô: long 157, a 59, b 166, c 106, d 131 → **619** (261:
  894, −275).
- Kept/lọc: long 155, a 59, b 166, c 106, d 131 → **617** (261: 875,
  −258; bộ lọc lag bỏ 2 mẫu over-bar đợt này — long 2, a/b/c/d 0;
  tổng mẫu lag 78: long 33, a 11, b 11, c 10, d 13).
- **Bộ ba trên tính lại độc lập bằng python theo đúng luật dive
  (wrapDrift, lag-filter) trên JSON gốc — KHỚP số dive từng pass**
  (cụm = số CUM trong dive log; kept = `nOverBar` trong clusters JSON;
  thô = over-bar trước khi lọc lag). "S2 kept" trong dive log (số mẫu
  sau lọc S2: long 4.846 / a 4.042 / b 3.988 / c 4.142 / d 4.189) là số KHÁC —
  tổng mẫu phân tích, không phải số over-bar sau lọc. **Đối chiếu
  chéo:** cùng code python chạy lại trên JSON 261 cho đúng 894/875
  như P3-261 đã ghi — phương pháp đã xác minh.
- THO med/p90/max (analyze FROZEN/MOVING): long FROZEN 0,174/0,470/
  0,781, MOVING 0,063/0,133/0,863; a FROZEN 0,133/0,415/0,685, MOVING
  0,085/0,152/0,604; b FROZEN 0,196/0,496/0,652, MOVING 0,107/0,189/
  0,552; c FROZEN 0,159/0,396/0,596, MOVING 0,104/0,178/0,478; d
  FROZEN 0,156/0,448/0,719, MOVING 0,100/0,178/0,537; smoke FROZEN
  0,256/0,430/0,619, MOVING 0,089/0,178/0,693.
- Sample interval max: long 934,2 ms, a 550,9 ms, b 471,2 ms,
  c 411,9 ms, d 931,9 ms; n>100 ms: long 173, a 40, b 43, c 46,
  d 42; smoke max 2.189,2 ms, n>100 ms 209 (ph1 101).
- TICK DROUGHT: analyze báo "drought ctxT >= 300 ms: 0 khoang" ở
  MỌI pass — đợt này đối chiếu thêm sample-interval max
  (934,2 ms) + ctxT jump max (0,801 s) cho thấy CÓ khoang đói ghi
  (xem §13.1). Bài học đứng: khi đọc "drought 0 khoang", phải đối
  chiếu thêm sample-interval max và ctxT jump — 0 khoang drought
  KHÔNG có nghĩa là không có khoang đói ghi.
- Drift CẢI THIỆN NHIỀU sau 2 đợt tệ (260: 68/683/682 → 261:
  118/894/875 → 262: **87/619/617**).
  **Nguyên nhân dẫn đầu: máy yên hơn hẳn sau reboot #51** (loadPreClick
  long #232 5,87 vs 7,31 ở 261; load lúc driver lần 2 bắt đầu 2,58;
  flush ≥6 s chỉ 2/33 ph1 vs 25/43 ở 261) **+ pass a/b/c/d đều yên**
  (thô 59–166, thấp hơn hẳn 261). Pass b vẫn thô cao nhất (166) và
  nhiều cụm nhất (22) — nhưng vẫn thấp hơn b-261 (307 thô / 30 cụm).
  Drift và (A) tách nhau đợt này theo chiều NGƯỢC 261 (drift cải
  thiện nhiều trong khi (A) tái diễn 2 mẫu) — nhất quán với kết luận
  258/259/260/261: drift xấu không đủ để tạo mẫu RMS=0 nếu playhead
  không đóng băng đúng cách, và drift tốt cũng không ngăn được mẫu
  RMS=0 nếu khoang đói rơi đúng vùng hold + recorder đọc rms=0 khi
  tỉnh dậy (xem §13.1). Đề xuất: chuỗi cải thiện drift **0 → 1**
  (đứt ở 260, không cải thiện ở 261, nay cải thiện lại). Parent quyết
  ở §14.2-262.

## §11. Đối chiếu P3↔P4 đợt 261 — NỢ ĐÃ ĐÓNG CẢ HAI PHÍA; SỐ 262 CHO P4-262 ĐỐI CHIẾU

- **P4-261 ĐÃ NỘP** (`docs/PHASE9_ROUND261_P4_LIMITS.md`) và **đối chiếu
  17/17 mục đợt 261, KHỚP P3-261 TỪNG SỐ** (theo brief P3-262 — P3-262
  không kiểm lại, chỉ ghi nhận nợ đã đóng; riêng đính chính (p)(6)-261
  về clamp ph1-only 261: đúng 14 bước (record), Δ17 — P3-262 đã áp
  dụng cách đếm này cho 262: 21 bước, Δ25 — xem §10.6). **Nợ đối
  chiếu 17/17 ĐÃ ĐÓNG cả hai phía — không còn nợ nào từ 261.**
- **Quirk recCount đợt 262 (ghi để P4 đối chiếu):** long 6.805 = len−1;
  a 6.305 = len; b 6.411 = len−1; c 6.513 = len−1; d 6.510 = len−1;
  smoke 2.544 = len−1 (khác 261: 261 có b/d = len; đợt này chỉ a = len).
- **Nợ mới cho 263:** P4-262 đối chiếu 17/17 mục đợt 262 — P3-262 đã
  ghi số của mình ở §1/§10 để đối chiếu sau, không phán thay (số 262:
  records driver 32.548 / smoke 2.545; playOk toàn-pass driver 1.501 /
  smoke 133; ph1-only 1.034 / 54; Scheduled 1.961 / 182; Adopted 461 /
  49; holdLoopRestart 0 / 0; clamp driver 44 bước Δ50 / smoke 3 bước
  Δ3; (A) 2 mẫu (pass d); playFalse 0 driver / 0 smoke ph2; PFR 0/345).

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 262: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 262: smoke 262 đo trên 1 bundle duy nhất (kGV2iAMw cả
  before/after — khác smoke 251/258 đo trên 2 bundle) nên các số smoke
  262 đồng nhất nội bộ; smoke 262 vẫn ngoài pool driver theo thiết kế
  (như mọi đợt) — các số smoke 262 chỉ là tham chiếu, không dùng cho
  pool. **Lưu ý thêm:** smoke 262 đo trên boot 231, driver 262 đo
  trên boot 232 (khác 261: smoke và driver cùng boot 229).

## §13. (A) 262 + cửa DECODE S1/G1/D1a/D1b 262 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 262 — marker S1 TRỄ 17 s (ghi nhận), RMS=0 (A) 2 mẫu ở pass d: khoang đói 931,9 ms ở ph 290,5, recorder đọc rms=0 khi tỉnh dậy

- Marker DECODE đầu (smoke S1) 23:46:08Z = +10m17s sau mở đợt, SAU mốc
  10 phút (23:45:51Z) 17 s — TRỄ 17 s. (261: +9m38s, SỚM 22 s; 260:
  +9m36s, SỚM 24 s; 259: +9m54s, SỚM 6 s; 258: +10m39s, SAU mốc 39 s.)
  Nguyên nhân: build + suite chậm hơn (build xong 23:43:21Z, suite xong
  23:45:51Z, AB-NOFIX xong 23:46:03Z, smoke khởi động ngay 23:46:08Z
  không chờ qua mốc 10 phút — slot (A) 23:35:51–23:45:51Z là slot
  "tránh tải nặng", không phải luật cấm đo sau 10 phút). Ghi nhận để
  parent biết; không ảnh hưởng verdict (smoke + driver đều exit=0,
  không abortedW1).
  Cửa 262: S1 [23:46:08Z, 23:49:23Z] (smoke att1 exit=0 — không có
  cửa ABORTED ở smoke), G1 10 s [23:49:23Z, 23:49:33Z], D1a
  [23:49:46Z, 23:54:08Z] (long #231 HOÀN THÀNH, bị reboot #51 giết
  giữa long→a), D1b [23:56:05Z, 00:27:10Z] (long chạy lại + a/b/c/d,
  5/5 OK att1 trên #232). Cửa thật trên đây lấy bằng marker thật
  trên đĩa (smoke log + driver log + probe log), không theo giờ ước
  tính. **D1 bị reboot #51 ngắt giữa chừng** (khác 261: không có
  reboot giữa D1; giống 260: reboot #227 giữa D1).
- RMS=0 (A) 2 mẫu ở pass d, 0 chuỗi ≥3 (xem §10.7) → (A) KHÔNG ĐẠT;
  đề xuất chuỗi (A) 3 → 0 (GÃY). Parent quyết ở §14.2-262.
- **Cơ chế — đối chứng với 256/257/258/259/260/261 (kiểm trực tiếp
  trên JSON gốc):**
  - Khoang đói lớn nhất driver 262 là 934,2 ms (long; a 550,9 ms,
    b 471,2 ms, c 411,9 ms, d 931,9 ms). Smoke 2.189,2 ms ở ph 300,37
    đầu pass.
  - ctxT jump lớn nhất ph1: long 0,531 s (ph 295,67), a 0,302 s,
    b 0,345 s, c 0,348 s, d 0,801 s (ph 290,5), smoke 1,280 s ở ph
    300,37 (đầu pass).
  - **Pass d — 2 mẫu RMS=0 (A) (idx 704/705):** khoang đói 931,9 ms
    giữa idx 703 → 704: t 26.064,7 → 26.996,6 ms, ctxT 15,642 →
    16,443 (+0,801 s), ph ĐÓNG BĂNG ở 290,5 — và 2 mẫu sau khoang
    đều rms=0: idx 704 (t 26.996,6, ctxT 16,443, ph 290,5, rms=0,
    peakHz=388) và idx 705 (t 27.082,5, ctxT 16,521, ph 290,5, rms=0,
    peakHz=388). Cả 2 đều SAU tiếng đầu (d idx 153) nên tính theo
    lệ (A). Mẫu idx 706 trở lại sounding (rms 0,2657, ph 290,4).
    **Đây là lần đầu tiên kể từ 258 mà điều kiện thứ hai xảy ra:**
    đóng băng ở vùng hold + recorder đọc được rms=0 khi tỉnh dậy.
    2 mẫu liên tiếp (không phải chuỗi ≥3) — nhưng lệ (A) tính theo
    mẫu, không theo chuỗi, nên (A) KHÔNG ĐẠT.
  - **Khoang đói lớn nhất (long) KHÔNG thành mẫu:** pass long
    idx 340: khoang 934,2 ms, ctxT jump 0,531 s, ph 295,67 — các mẫu
    quanh đó đều sounding (rms ~0,31) nên không thành mẫu RMS=0.
    Lớn hơn khoang của d (931,9 ms) đúng 2,3 ms nhưng ở ph khác
    (295,67, không phải vùng hold 290,533) — vị trí đóng băng mới
    là yếu tố phân biệt, không phải độ dài khoang.
  - **Vùng hold ph 290,533 (theo dõi theo (q)-260):** mọi pass đều
    có mẫu ở ph 290,5–290,6 (long 231, a 142, b 134, c 142, d 165 mẫu)
    với rms ~0,31–0,33 (sounding) — CHỈ pass d có 2 mẫu rms=0 trong
    vùng này (idx 704/705). Các pass khác: 0 mẫu rms=0 trong vùng.
    **Điểm phân biệt (đứng vững đợt thứ 4 — nay đã có ngoại lệ):**
    đóng băng ở vùng hold là điều kiện CẦN nhưng KHÔNG ĐỦ để khoang
    đói thành mẫu RMS=0 — cần thêm recorder đọc được rms=0 khi tỉnh
    dậy (như 256/257/258: 1 mẫu). Đợt này điều kiện thứ hai ĐÃ xảy
    ra ở pass d, nên (A) tái diễn 2 mẫu sau 3 đợt về 0.
  - **Long #231 (bị ghi đè — số đã ghi nhận):** long lần 1 trên
    boot #231 HOÀN THÀNH 23:54:08Z (KET LUAN: records 6.134, sounding
    5.629, RMS 0,1112–0,5442; drift THO n=5.625 med=0,148 p90=0,430
    max=0,919; LOC-S2 n=5.553; holdMaxSec 2,850 s; playOk Δ=353;
    playFalse Δ=0; playClamped Δ=6; windowRebuilds Δ=12; decodeEnds
    14; loadPreClick 2,94; loadEnd 6,02; bundle kGV2iAMw → kGV2iAMw;
    pfr 0; frozen 4.261/6.134; ph 300,17→266,43). JSON này bị ghi đè
    khi driver chạy lại long trên #232 (run-all262.sh chạy long
    TRƯỚC khi kiểm json_ok — thiết kế script, không phải lỗi vận
    hành) — P3 KHÔNG giữ được bản JSON #231 (bản copy lúc 00:01:06Z
    đã là bản #232 do ghi đè xong trước đó); các số KET LUAN trên
    được P3 đọc TRỰC TIẾP từ JSON gốc + probe log TRƯỚC khi ghi đè
    và ghi lại ở đây làm bằng chứng duy nhất. **Dị thường 2 giây:**
    dòng KET LUAN long #231 ghi 23:54:08Z — 2 s SAU btime boot mới
    23:54:06Z; nguyên nhân chưa rõ (có thể đồng hồ/RTC lúc reboot);
    JSON + KET LUAN đầy đủ nên vẫn coi long #231 là hoàn thành.
    Long #231 KHÔNG tính vào pool driver 262 (pool chỉ tính long #232
    — cùng mẫu 260: driver chỉ tính boot sau reboot).
- **KHÔNG phải chữ ký disconnect 254:** không playFalse driver,
  không segment cũ bị disconnect; fix bỏ `setTimeout` trong
  `playSegmentAt` vẫn tại chỗ — md5 `reverseAudio.ts`
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255, kiểm 00:50:52Z);
  unit G/H PASS trên code hiện tại (suite 148/148, xem §0). Nội dung
  audio gốc LOẠI TRỪ từ 254 vẫn đứng (ffmpeg: mean −9,9 dB mọi cửa
  sổ quanh các điểm lặng cũ).
- **Nguyên nhân — CẬP NHẬT so với 261:** tải hệ thống KHÔNG giải thích
  được (A) tái diễn (như 261). Máy đợt này yên HƠN HẲN (loadPreClick
  long #232 5,87; decode đầu long 8.401 ms; flush ≥6 s 2/33) và drift
  CẢI THIỆN NHIỀU (87/619/617 vs 118/894/875) — nhưng (A) vẫn tái
  diễn 2 mẫu ở pass d. Nhất quán với kết luận 258/259/260/261: độ dài
  khoang + vị trí đóng băng + trạng thái recorder khi tỉnh dậy mới
  đủ — tải hệ thống và drift đều không phải yếu tố quyết định. Chrome
  main-thread scheduling (GC / renderer work) vẫn là nghi phạm dẫn
  đầu cho khoang đói. Theo dõi ở 263: nếu (A) tái diễn ở ph 290,533
  thì cần đo sâu hơn về GC/main-thread (bật Chrome tracing quanh slot
  (A)) hoặc xem xét đặc tính vùng hold (nội dung audio tại ph 290,5 s?).
- **Hạn chế của metric drought (ghi rõ để 263 không hiểu nhầm — bài học
  §13.1-256/257/258/259/260/261 vẫn đứng):** analyze báo "drought ctxT
  >= 300 ms: 0 khoang" ở MỌI pass — đợt này đối chiếu thêm
  sample-interval max (934,2 ms) + ctxT jump max (0,801 s) cho thấy
  CÓ khoang đói ghi (khác 261: drought 0 khoang nhưng sample-interval
  max 2.595,1 ms + ctxT jump 1,425 s cũng đã có khoang). Bài học đứng:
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

### §13.2 Quét DECODE cửa S1/G1/D1a/D1b 262 (P3-262 làm, 00:47:54Z —
quét đồng thời, 380.208 file: toàn hidden_files + repo-1 trừ
node_modules/.git; kết quả lưu `round262-p3/decode-scan262-out.txt`)

- **KHÔNG có cửa ABORTED ở smoke** (smoke att1 exit=0 — giống 261);
  **CÓ D1a bị reboot #51 ngắt** (driver lần 1, long hoàn thành, bị
  giết giữa long→a — không phải cửa ABORTED theo nghĩa W1 kill; ghi
  riêng D1a/D1b để làm bằng).
- **S1 [23:46:08Z, 23:49:23Z]: 4 file — P3 3 file (phép đo của chính
  mình) + 1 file ngoài P3: T9 1.**
  P3: smoke JSON (birth+mtime 23:48:24Z), smoke log (birth 23:46:08Z,
  mtime 23:49:23Z ở biên), smoke262-start.log (birth+mtime 23:46:08Z).
  T9: `round262-t9/START.txt` (birth 23:40:30Z, mtime 23:46:13Z —
  sinh TRƯỚC S1 nhưng ghi TRONG S1 → tính F theo tiền lệ F-260-T7-1 /
  F-261-P4-1).
- **G1 [23:49:23Z, 23:49:33Z]: 3 file — P4 2 + P3 1 biên.**
  P4: `round262-p4/scratch/parity262-runrun2-attempt4-stdout.log` +
  `parity262-runrun3-attempt4-stdout.log` (birth 23:49:30Z, mtime
  00:37:33Z — sinh TRONG G1). P3: smoke log mtime biên 23:49:23Z.
  **G1 0 F theo tiền lệ (254/255/258/259/260/261)** — ghi nhận P4 có
  2 file birth trong G1 để parent phán (khác S1: P4-261 được tính vì
  file có mtime trong S1; ở đây file P4 chỉ có birth trong G1, mtime
  00:37:33Z ngoài mọi cửa).
- **D1a [23:49:46Z, 23:54:08Z]: 5 file — toàn P3, 0 file ngoài P3.**
  P3 (phép đo của chính mình): probe long log (birth 23:49:46Z),
  driver-262.log (birth 23:49:46Z), long JSON #231/#232 (birth
  23:54:08Z — birth của lần ghi #231, mtime 00:00:23Z của lần ghi đè
  #232), driver-262-nohup.out + driver-262-start.log (birth+mtime
  23:49:46Z).
- **D1b [23:56:05Z, 00:27:10Z]: 12 file — toàn P3, 0 file ngoài P3.**
  P3 (phép đo của chính mình): 4 JSON a/b/c/d, 4 probe log a/b/c/d,
  probe long log + long JSON (mtime 00:00:23Z/00:01:21Z), driver log
  (mtime 00:27:10Z), early-rate262.log (mtime 00:09:34Z).
  **D1a + D1b thêm 0 nhóm mới so với S1** — các luồng khác chỉ ghi
  sau GO (P4 parity attempt4 mtime 00:37:33Z — sau GO 00:27:10Z).
- **Đề xuất DECODE 262 (parent phán): 127 → 128 (1 F: T9 qua S1;
  + 0 F nhóm MỚI trong D1a/D1b; G1 0 F theo tiền lệ).** P3 KHÔNG gán
  số F — parent/T10 phán. (261: 121 → 127, 6 F; 262 ít hơn 5 F: D1
  đợt này 0 nhóm mới, và T7/T5/P1/T56/P2 của 261 không có file trong
  S1/D1 đợt này — T7, T5, P1, T56, P2 vắng mặt hoàn toàn trong mọi
  cửa theo quét.)
- **Caveat quét:** quét chạy 00:47:54Z, ~20 phút sau GO (00:27:10Z)
  — muộn hơn 261 (~10 phút) nên rủi ro bỏ sót cao hơn (file nào bị
  ghi rồi xóa/ghi đè trước khi quét chạy sẽ bị bỏ sót — như bài học
  258/259; riêng long JSON #231 đã bị ghi đè TRƯỚC khi quét — P3 ghi
  nhận số #231 từ trước, xem §13.1). Quét lần này stderr sạch (0 lỗi
  file biến mất giữa `find` và `stat`). T7/T5/P1/T56/P2 vắng mặt hoàn
  toàn trong mọi cửa vẫn chỉ là kết quả quét, parent/T10 đối chiếu
  thêm với LIMITS các luồng khi họ nộp.
- **repo-1: 0 file đổi trong S1/G1/D1a/D1b THEO QUÉT** — mục tiêu đạt.
  P3 build dist 23:41:37Z TRƯỚC S1; không luồng nào rebuild dist trong
  S1/D1; JSON bundleBefore/After chứng minh KHÔNG có flip bundle trong
  S1/D1 (xem §13.3).
- **W1 (T4-262 — P3 chỉ ghi nhận cửa, không quét W1):** W1-1
  [00:27:26Z, 00:31:04Z] (3m38s, attempt1-f0926429) + W1-2
  [00:31:32Z, 00:35:05Z] (3m33s, attempt2-f0926429) — theo
  chain-t4.log (tạo/xóa marker, 3 đường). Cả 2 cửa đều SAU GO
  (00:27:10Z); W1-1 mở 16 s sau GO. P3 bị BLOCKED 1 episode
  (00:28:55Z–00:37:03Z) — chờ W1 xóa rồi mới chạy phân tích 00:37:07Z.
  P3-262 KHÔNG quét W1 (thuộc T4) — chỉ ghi nhận cửa DECODE của mình.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round262-p3/` (probe/driver — bản thân phép đo)
  + file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (23:41–23:46Z);
  phân tích 262 chạy SAU D1 + SAU W1 (00:37:07Z); quét DECODE chạy
  00:47:54Z (gate CLEAR); LIMITS viết sau khi quét DECODE (00:50Z,
  gate CLEAR). **Không có marker stale nào sót lại sau đợt** (marker
  DECODE stale do reboot #51 đã được P3 gỡ tay 23:56:03Z trước khi
  chạy lại driver — xem §14).

### §13.3 Bundle cuối KHÔNG đổi trong đợt — dist build duy nhất 23:41:37Z (của P3, trước S1)

- **Build của P3 (23:41:37–23:43:21Z):** `index-kGV2iAMw.js` md5
  `ca7c2bf1` (byte-identical với bundle O8 parent-261 đã kiểm).
  Smoke bắt đầu 23:46:08Z trên bundle này (smoke JSON `bundleBefore
  = ["index-kGV2iAMw.js"]`, probe log 23:46:08Z).
- **KHÔNG có flip bundle trong S1/D1:** cả 6 JSON bundleBefore =
  bundleAfter = `["index-kGV2iAMw.js"]` (kiểm từ JSON gốc) — phép đo
  driver + smoke đồng nhất nội bộ VÀ đúng bundle frame-2 mà parent
  đã quyết GIỮ (REVERT frame-2). Đây là đợt thứ 4 liên tiếp driver
  đo trên bundle giao (259 đo trên CRvYlVlt, 260 đo trên DJQzwyP8,
  261 đo trên kGV2iAMw, 262 đo trên kGV2iAMw — cùng là bundle frame-2
  cuối, chỉ khác hash do rebuild).
- **P1 KHÔNG rebuild dist trong đợt 262** (tính tới lúc P3 kiểm
  00:50:52Z): dist/ mtime 23:42:35Z, md5 `ca7c2bf1…` không đổi;
  index.html trỏ đúng bundle này. **Caveat boot:** smoke đo trên boot
  231, driver đo trên boot 232 (khác 261: smoke và driver cùng boot
  229; giống 260: smoke boot 226, driver boot 227).
- **Bài học đứng 258 vẫn giá trị:** khi một luồng khác rebuild dist
  trong đợt, quét DECODE chạy muộn sẽ bỏ sót — đợt này P3 đã chụp
  `stat` dist TRƯỚC S1 (23:41Z) + ghi nhận bundleBefore/After
  trong JSON làm bằng chứng (đúng bài học §13.3-258/259/260/261).

## §14. Kit 262 + batch/stage

- Copy kit 261→262 bằng sed; 4 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check + `comm` 27/27 trừ đúng 4 bẫy (xem §0); kiểm
  LẠI sau reboot #51 (kit không hề hấn).
  Poll interval probe: 262 ms (sed-drift theo số đợt; nhất quán nội
  bộ). Kiểm LẠI sau reboot: ĐÃ LÀM (23:55Z — comm + Chrome + video
  đều OK).
- **GIỮ NGUYÊN — watcher log APPEND (nợ (q)-261 ĐÃ ĐÓNG):** P3-262 giữ
  `early-rate-watcher262.sh` (append header, không truncate) + khởi
  động watcher bằng `>>` (nohup out cũng append); xác minh bằng
  restart thử 23:50:01Z + khởi động lại sau reboot #51 23:56:03Z: log
  cũ còn nguyên sau cả 2 lần (xem §0). Thủ tục này giữ nguyên cho 263
  + **KHỞI ĐỘNG watcher TRƯỚC driver** (lệ đứng).
- **GIỮ NGUYÊN — decode-scan WINDOWS vào danh sách bẫy:** `decode-scan262.py`
  chứa WINDOWS dạng epoch nên blanket sed KHÔNG cập nhật — P3 sửa tay
  theo cửa thật 262 sau driver, trước quét; kiểm từng biên bằng
  `date -d` (S1 1796773568–1796773763, G1 1796773763–1796773773, D1a
  1796773786–1796774048, D1b 1796774165–1796776030). **Danh sách bẫy
  cập nhật (đủ cho 263):** (1) range `208,263` trong drule/final;
  (2) tuple flush-pool thêm 262; (3) r2p glob round261 + round262;
  (4) base N11b n=83 trong final263.py (kiểm median 2,359 / mean
  3,013 KHỚP §10.3-262 trước khi chạy); (5) **decode-scan WINDOWS
  epoch — sửa tay theo cửa thật (đợt này 4 cửa: S1/G1/D1a/D1b)**;
  (6) watcher APPEND (đã sửa — giữ nguyên, kiểm lại bằng restart
  thử); (7) check-gate round263-t4 paths; (8) concurrency sed targeted
  riêng; (9) `mn=255` byte init trong probe — PHẢI giữ, không sed;
  (10) **file dive đổi tên theo số đợt** (`longA263-dive-263.mjs` —
  sed tên file chỉ thay lần 261 đầu tiên, phải đổi tên tay như 262).
- **REBOOT #51 (~23:54:06Z, #231→#232, GIỮA D1):** #231 sống 1.203 s;
  /tmp wipe theo reboot; long #231 hoàn thành 23:54:08Z nhưng JSON bị
  ghi đè khi driver chạy lại (số #231 đã ghi nhận ở §13.1); driver
  chạy lại trên #232, 5/5 OK att1; kit kiểm lại bằng `comm` + Chrome
  kiểm lại + watcher khởi động lại TRƯỚC khi chạy lại driver (đúng
  nợ 262). **Nợ 263:** nếu reboot giữa đợt, kiểm lại kit bằng `comm`
  + kiểm lại đường dẫn Chrome + khởi động lại watcher TRƯỚC khi chạy
  lại driver (như 262 đã làm); **lưu ý thêm:** run-all chạy long
  TRƯỚC khi kiểm json_ok nên long cũ sẽ bị ghi đè khi chạy lại — nếu
  muốn giữ JSON long cũ thì copy ra tên khác TRƯỚC khi chạy lại
  driver (P3-262 đã thử copy lúc 00:01:06Z nhưng ghi đè đã xong
  trước đó — phải copy NGAY khi phát hiện reboot, trước khi chạy lại).
- **LỖI MÔI TRƯỜNG — chromium-1255 mất (lần 6):** probe 262 dùng
  chromium-1254 (Chrome for Testing 158.0.8127.18). Kit 263 cần kiểm
  lại đường dẫn Chrome TRƯỚC khi chạy smoke (cache playwright có thể
  đổi sau reboot/dọn cache).
- **LỖI QUY TRÌNH — BOOT_NUM:** đợt 262 chạy smoke KÈM
  `BOOT_NUM=231` + driver lần 1 KÈM `BOOT_NUM=231` + driver chạy lại
  KÈM `BOOT_NUM=232`: **6/6 JSON có `boot.num` đúng** (smoke 231,
  driver 232) — không lặp lại lỗi 252 (thiếu BOOT_NUM).
- **LỖI QUY TRÌNH — clamp-scan:** `clamp-scan262.py` đã có trong
  `run-analysis262.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan262-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **W1: CÓ 1 episode BLOCKED đợt này** (khác 261: 0 episode; giống
  260: T4 mở W1 giữa đợt): T4 mở W1-1 [00:27:26Z, 00:31:04Z] + W1-2
  [00:31:32Z, 00:35:05Z]; P3 kiểm gate BLOCKED 00:28:55Z, chờ W1 xóa
  rồi chạy phân tích 00:37:07Z (gate CLEAR 00:37:03Z); phân tích
  00:37:07–00:44:15Z không bị W1 ngắt (0 lần chạy lại).
- **Nợ 263:** (1) base N11b trong final263.py GIỮ list n=83 (3 điểm
  mới đợt 262: a 2,226 / b 2,496 / d 2,359 — kiểm median 2,359 / mean
  3,013 KHỚP §10.3-262 trước khi chạy); (2) kiểm kit bằng `comm` trước
  khi chạy + kiểm LẠI sau reboot (nếu có); (3) kiểm đường dẫn Chrome
  trước smoke (bài học chromium-1255); (4) đối chiếu P4 17/17 mục
  đợt 262 khi P4-262 nộp (nợ mới — P3-262 đã ghi số của mình ở
  §1/§10/§11, không phán thay); (5) theo dõi (A) ở ph 290,533 (ĐÃ TÁI
  DIỄN 2 mẫu ở pass d — xem §13.1) + drift (chuỗi cải thiện đề xuất
  0 → 1); (6) theo dõi J live biên hẹp nhất long 8,991 s + J12 phân
  biệt thật GIỮ 26; (7) sampler v2 đã ĐỨT — theo dõi early-rate 263
  (chuỗi BẬT 1 → 0).

## §15. Batch / stage (P3-262)

- LIMITS này: `docs/PHASE9_ROUND262_P3_LIMITS.md` (repo-1, text).
- File repo-1 đã tạo đợt này (stage trong
  `phase9-round262-p3.txt`): `docs/PHASE9_ROUND262_P3_LIMITS.md`,
  `benchmarks/reverse262/audio-probe-262.mjs`,
  `apps/web/src/lib/reverseAudio262P3.test.ts`.
- KHÔNG stage binary. KHÔNG push. Batch chờ user push cùng các đợt
  204–262.
