# PHASE9 ROUND 264 — P3 LIMITS

Đợt 264 = đợt thứ 72 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 05:35:51Z 09/12/2026 (12:35:51 +07 09/12). Hạn nộp sớm
~07:35:51Z, hạn cứng 08:35:51Z 09/12/2026 (15:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ bàn giao (q)-263, parent quyết:** base N11b trong final264.py
GIỮ list n=84 (median 2,369 / mean 3,008 — kiểm KHỚP §10.3-263 TRƯỚC khi
chạy); watcher log APPEND (nợ đã đóng ở 261/262/263 — giữ nguyên); theo dõi
(A) ở ph 290,3 (1 mẫu pass a đợt 263) + drift (drift 263 TỆ HƠN: 88/631/628,
chuỗi cải thiện đề xuất 1 → 0 GÃY); kiểm kit bằng `comm` trước khi chạy +
kiểm LẠI sau reboot (nếu có); kiểm đường dẫn Chrome trước smoke
(chromium-1255 đã mất — bài học 257); labellag (b) GIỮ 10 theo quy ước
260/261 (attempt sạch nhưng không thêm (b) mới → không tăng).

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-263 (agg `docs/PHASE9_ROUND263_LIMITS.md` 66.356 B /
  `f6d26ea0`, ĐỢT SẠCH #44, (q) parent-263 = 61).** r263 = 14/31/31/28;
  204–263 = 762/3.194/2.998/2.954. Chờ push 204–263 = 762 batch /
  3.194 entry / 2.998 đường dẫn / 2.954 file mới (+ 1 file oversize
  6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`, số phận
  chưa quyết).
- **REBOOT #55 (#235→#236, ~05:23:52Z) xảy ra TRƯỚC khi mở đợt 11m59s:**
  boot #236 (btime 1796793832 = 05:23:52Z, boot_id
  `93a78179-24fb-4e81-b172-28d6d37c8005` — P3 kiểm trực tiếp lúc mở đợt,
  KHỚP uptime -s); #235 sống 5.405 s. **Brief ghi Boot #235 đã STALE**
  (btime 1796788427) — P3 dùng #236 làm boot thật lúc mở đợt.
  **REBOOT #56 (#236→#237, ~05:49:44Z) xảy ra GIỮA ĐỢT, 12 s sau khi
  smoke JSON ghi xong:** boot #237 (btime 1796795384 = 05:49:44Z,
  boot_id `992b3191-8f8b-4345-87d9-e8898dd6fe56`); #236 sống 1.552 s.
  Reboot #56 giết exec session của P3 (runtime restart ~05:50:58Z) +
  daemon lan-1 của T9-264 (khởi động lại trên #236 lúc 05:39:16Z) +
  poller của T4-264. **Smoke chạy trên boot #236, driver chạy trên boot
  #237** (giống 262: smoke #231, driver #232; khác 263: smoke + driver
  cùng boot #234). Không có reboot nào nữa tới 07:07:58Z (poll T4 #95).
  /tmp đã wipe theo reboot #56.
- **Kit 264 — đã tạo và kiểm bằng `comm` TRƯỚC khi chạy:** kit round264-p3
  ban đầu KHÔNG tồn tại. P3 tự tạo bằng cách copy 27 file script từ
  round263-p3 + blanket sed 263→264, theo đúng thủ tục P3-256/257/258/
  259/260/261/262/263. 27 file: ab-nofix264.ts, analyze264.py,
  check-gate264.sh, clamp-scan264.py, concurrency264.py,
  decode-scan264.py, drule264.py, early-rate-watcher264.sh,
  early-rate264.py, extract264.py, final264.py, flush-pool264.py,
  jlive264.py, longA264-dive-264.mjs, mp4AudioDemux.ts, pf264.py,
  r2p264.py, reverseAudio.ts, reverseAudioPartial.ts,
  reverseAudioWiring-264-NOFIX.ts, run-all264.sh, run-analysis264.sh,
  run-normal-long264.sh, run-normal-once264-w1safe.sh, run-smoke264.sh,
  run-suite264.sh, write-limits264.sh.
  Bẫy sed đã sửa (tương tự 263): (1) `range(208,264)` →
  `range(208,265)` trong drule264.py + final264.py; (2) tuple flush-pool
  thêm 263 → (…, 262, 263, 264); (3) r2p264.py thêm dòng glob
  round263 (sau dòng round262) + glob round264 (có 1 dòng round264
  trùng do blanket sed — đã xóa); (4) base N11b trong final264.py GIỮ
  list n=84 — đã kiểm độc lập bằng python TRƯỚC khi chạy: n=84,
  median=2,369, mean=3,008, DAT(≤5s)=76/84, KHỚP §10.3-263; comment
  base cập nhật "qua dot 263 … +1 diem moi dot 263: d 2,535"; (5)
  **decode-scan264.py WINDOWS — BẪY ĐỨNG:** WINDOWS dạng epoch nên
  blanket sed KHÔNG cập nhật — P3 sửa tay theo cửa thật 264 SAU khi
  driver xong, TRƯỚC khi quét (S1/G1/D1a/D1b/D1c epoch 264, xem
  §13.2); (6) **early-rate-watcher264.sh APPEND — GIỮ NGUYÊN** (không
  truncate, đã xác minh bằng restart thử 05:47:22Z — xem §0 watcher);
  (7) band clamp-scan (iii) [300,1,300,6] đã có; (8) clamp-scan có
  trong run-analysis264.sh; (9) poll interval 264 ms (probe
  `pollStepMs: 264`, comments); (10) `concurrency264.py` dùng blanket
  sed (đã kiểm mọi chuỗi "263" trong file đều là số đợt — không còn
  bẫy targeted riêng như 262); `mn=255` trong probe là byte init
  (Uint8 min) — PHẢI giữ, không sed (đã kiểm: probe 264 còn đúng
  `mn=255` ×2). Compile check: py_compile tất cả .py, bash -n tất cả
  .sh, node --check .mjs — đều OK.
  **`comm` kiểm kit: 27/27 KHỚP HOÀN TOÀN trừ đúng 4 bẫy đã sửa** —
  kiểm lần 1 trước khi chạy (05:41Z): 23 file blanket-sed
  byte-identical với `sed 's/263/264/g'` từ kit 263; 4 diff đúng
  4 bẫy đã sửa (drule/final range, final base n=84, flush-pool tuple,
  r2p glob round263). decode-scan264.py lúc đó CHƯA diff (WINDOWS vẫn
  epoch 263) — đã sửa sau driver và kiểm lại bằng `date -d` từng biên
  (xem §13.2). File `longA264-dive-264.mjs` được đổi tên từ bản copy
  `longA263-dive-263.mjs` (sed tên file thay cả 2 lần 263) để khớp tên
  mà run-analysis264.sh gọi — nội dung đã sed 263→264 đầy đủ.
  `reverseAudio.ts` trong kit md5
  `3130b485e875bfe2b644b21933a91657` = đúng md5 post-fix 255;
  `reverseAudioWiring.ts` trong kit md5
  `af64718cf2e1b63fa6cc56ae701da7f0` (không đổi từ 254).
  **Kiểm LẠI kit sau reboot #56 (07:12Z, trước phân tích — nợ 264 ở
  §14-263): comm 27/27, đúng 5 diff = 4 bẫy đứng + decode-scan264.py
  WINDOWS đã sửa tay** (WINDOWS epoch 264 — diff này là đúng, không
  phải hỏng kit). Kit nguyên vẹn sau reboot.
- **Chromium:** 1255 vẫn vắng (lần 8); probe dùng chromium-1254 (Chrome for
  Testing 158.0.8127.18, kiểm `--version` OK — kiểm đường dẫn Chrome
  TRƯỚC smoke theo nợ 258; đường dẫn thật là
  `chrome-linux64/chrome`, không phải `chrome-linux/chrome`). Video
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` còn
  (60.176.543 B).
- **File repo-1 đã tạo (trước S1, gate CLEAR):**
  `benchmarks/reverse264/audio-probe-264.mjs` (mới, 05:41Z — copy từ
  reverse263 + blanket sed; `node --check` OK; chỉ còn `mn=255` ×2
  (byte init, đúng); chromium-1254; pollStepMs 264; `P264_BOOT_NUM`;
  profile `tmp-round264-p3-profiles`; KHÔNG còn chuỗi "263" nào);
  `apps/web/src/lib/reverseAudio264P3.test.ts` (mới, 05:41Z — copy từ
  test 263 + sed, 0 chuỗi "263").
  **`reverseAudio.ts` trong repo KHÔNG ĐỔI so với 263: md5
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255);
  `reverseAudioWiring.ts` md5 `af64718cf2e1b63fa6cc56ae701da7f0`
  (không đổi từ 254). Không có fix code mới ở 264 — fix (A) của 255
  vẫn đứng.**
- **Build 05:42:23–05:44:15Z: `npm run build` exit=0 (script build =
  `tsc && vite build` nên tsc 0 lỗi), vite built ~112 s. Bundle ĐỔI
  so với 263: `index-BxpVwgFl.js` (md5 `d02b0425fcdd21253de025f71e6c4e8c`)
  thay cho `index-kGV2iAMw.js` / `ca7c2bf1` — vì P1-264 đã sửa
  `stabilizePreview.ts`, `preview.tsx` + 5 file
  `packages/plugin-api/src/*.js` sau khi mở đợt, trước khi P3 build.
  VÀ bundle này LÀ bundle được đo:** smoke + driver đo HOÀN TOÀN trên
  BxpVwgFl (bundleBefore = bundleAfter ở cả 6 JSON — xem §13.3).
  dist/ mtime 05:43:51Z, md5 không đổi lúc kiểm 07:12Z (không luồng
  nào rebuild trong S1/D1).
- **Suite 05:44–05:46Z: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio264P3 9/9). **AB-NOFIX 05:46Z: PASS** — bản trước-fix
  tái hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1, pc+1,
  hlr+0; lần lặp 2 pc+0, hlr+1, pf+0; segOffset=30040, outsideBy=67.
- **Watcher (APPEND — giữ nguyên từ 261/262/263):** khởi động 05:47:13Z
  (TRƯỚC driver, đúng lệ đứng). **Restart thử 05:47:22Z (xác minh
  APPEND):** kill watcher cũ, khởi động lại bằng `>>` append — log cũ
  2 dòng 05:47:13Z CÒN NGUYÊN, 2 dòng mới (header restart + "watcher
  bat dau" 05:47:22Z) append sau. **Chết trong reboot #56; khởi động
  lại 05:52:56Z trên boot #237** (log append, khối thứ 3 — đúng lệ
  đứng: khởi động lại watcher TRƯỚC khi chạy lại driver). Watcher
  quyết CHẠY sampler v2 lúc 06:33:29Z, tạo cờ `SAMPLER264-ON`, rồi
  kết thúc. Log early-rate264.log cuối có 3 khối (re)start
  (05:47:13Z, 05:47:22Z, 05:52:56Z), không dòng nào bị mất.
- **Cửa DECODE thật 264:** S1 **[05:47:35Z, 05:49:32Z]** (smoke att1
  exit=0 — KHÔNG có cửa ABORTED ở smoke, smoke lần đầu đã qua);
  G1 **[05:49:32Z, 05:51:25Z]** 113 s; D1a **[05:51:25Z, 05:52:09Z]**
  ABORTED (P3 tự kill — chạy với `BOOT_NUM=236` sai trên boot #237
  sau reboot #56; không JSON nào ra); D1b **[05:53:01Z,
  06:10:46Z]** KILLED BY DISK QUOTA (xem dưới — long OK 05:58:13Z,
  rồi các probe a/b/c/d chết lặng do EDQUOT; P3 kill driver 06:10:36Z);
  D1c **[06:14:38Z, 06:58:58Z]** (rerun sạch — long + a/b/c/d, 5/5 OK
  att1, GO 06:58:58Z).
  Marker S1 = +11m44s sau mở đợt, TRỄ 1m53s so với mốc 10 phút
  05:45:51Z (263: SỚM 28 s; 262: TRỄ 17 s; 261: SỚM 22 s). Build +
  suite đợt này chậm hơn (build xong 05:44:15Z, suite xong ~05:46Z,
  AB-NOFIX xong 05:46Z, watcher khởi động 05:47:13Z, smoke khởi động
  ngay 05:47:35Z — vẫn trong slot (A) 05:35:51–05:45:51Z thì KHÔNG:
  smoke bắt đầu 05:47:35Z, TRỄ 1m44s so với cuối slot (A) — ghi nhận
  để parent biết; nguyên nhân: build vite ~112 s (263: 12 s) do
  P1-264 sửa nhiều file nguồn.
- **LỖI MÔI TRƯỜNG — DISK QUOTA GIẾT D1b (sự cố lớn nhất đợt):**
  driver D1b long OK 05:58:13Z, rồi các probe a/b/c/d chết lặng —
  nguyên nhân tìm ra 06:09:44Z: ghi vào /home lỗi **"Disk quota
  exceeded" (EDQUOT)** trên btrfs `/home/hatch` (df vẫn báo 48G free
  — quota, không phải hết đĩa). P3 kill driver 06:10:36Z (lưu ý:
  `pkill -f` của P3 match cả shell của chính mình nên bị SIGTERM —
  xem §14) rồi **dọn 27 thư mục profile Chrome stale
  `~/workspace/tmp-round195–263-p3-profiles` (~11 GB — cache tái tạo
  được, không dùng lại qua các đợt; giữ lại round264)** — đĩa
  103G → 93G used / 58G avail; ghi OK lại từ 06:14:20Z; rerun D1c
  sạch. **Nợ đứng "Dọn/tăng disk quota" vẫn còn — quota btrfs là
  trần cứng, dọn profile chỉ mua thời gian.**
- **ORPHAN run-once-d (hậu quả của kill D1b):** process con
  run-once-d của D1b sống sót sau kill (reparented), trip GOOD2
  ~06:24, probe d hoàn thành 06:27:55Z (d.json 5.623.076 B, boot 237,
  loadPreClick 1,62 — không eligible N11b), rồi thoát; log của nó
  (06:24–06:28) lẫn vào `probe-264-longA-normal-d.log` cùng dòng
  rerun. Rerun D1c ghi đè d.json lúc 06:57:59Z — JSON cuối là của
  rerun sạch, không phải orphan. P3 ghi nhận để P4 đối chiếu log d
  không bị lẫn.
- **(A) cơ chế 264: 0 MẪU — (A) ĐẠT** — xem §1, §10.7, §13.1. Chuỗi
  (A) đề xuất 0 → 1 (đợt sạch đầu tiên sau khi đứt ở 262/263; tiền
  lệ 179).
- **Tải máy đợt này — BẬN SUỐT, KHÁC HẲN 263:** loadPreClick long
  7,49 (263: 1,38); a 2,42 / b 2,49 / c 4,04 / d 3,60 (263: 1,31 /
  2,36 / 2,13 / 0,40); load1 cuối ph1: long 2,76 / a 5,94 / b 4,61 /
  c 5,04 / d 4,70; load1 spike 7,23 lúc 06:55:49Z (pass d); load5
  2–3 sustained suốt driver. Decode đầu long 6.078 ms (263: 2.263 ms),
  a/b/c/d 3.875–4.412 ms — chậm hơn nhiều do tải; vẫn 0 trượt J live.
  Sample interval median ~18–19 ms (263: ~13–14 ms) nên records ít
  hơn hẳn (driver 24.530 vs 35.181). **Dù máy bận nhất từ trước tới
  nay, (A) vẫn ĐẠT 0 mẫu** — tải hệ thống KHÔNG phải yếu tố quyết
  định (A) (nhất quán với kết luận 258/259/260/261/262/263).
- **Gate kiểm trước mọi lần ghi:** 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round264-t4/W1-ACTIVE,
  hidden_files/DECODE-MEASURING, round264-t4/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — đều absent lúc kiểm (gate CLEAR lúc
  05:41Z trước khi ghi repo, 05:42Z trước build, 05:44Z trước suite,
  05:46Z trước AB-NOFIX, 05:47Z trước watcher, 05:47Z trước smoke,
  05:51Z trước driver D1a, 05:53Z trước driver D1b, 06:14Z trước
  driver D1c, 07:00Z trước phân tích, 07:12Z trước quét DECODE,
  07:18Z trước khi ghi LIMITS). **0 episode BLOCKED đợt này** (giống
  261/263: 0 episode) — T4-264 CHƯA mở W1 nào tính tới lúc P3 kiểm
  (xem §13.2); marker DECODE-MEASURING của chính P3 (đặt lúc driver
  bắt đầu, gỡ lúc driver kết thúc) là marker duy nhất xuất hiện trong
  đợt — marker S1 bị kẹt do reboot #56 ngắt dòng exit của smoke,
  P3 gỡ tay 05:51:25Z. Phân tích chạy 07:00:33–07:07:58Z, không bị W1
  ngắt giữa chừng (0 lần chạy lại; analysis264.log sạch). Quét DECODE
  chạy 07:12:15Z (gate CLEAR).

## §1. Verdict — ĐO MỚI 264 (parent quyết FINAL ở §14.2-264)

- **(A) ĐẠT — 0 MẪU RMS=0 Ở MỌI PASS, 0 CHUỖI ≥3, CHUỖI 0 → 1
  (ĐỀ XUẤT):** RMS=0 (A) sau tiếng đầu (pha 1): long **0**,
  a **0**, b **0**, c **0**, d **0**, smoke **0**; 0 chuỗi ≥3 ở mọi
  pass. Khoang đói lớn nhất driver 1.885,1 ms (pass b, ph 297,4 —
  ctxT jump +1,695 s) KHÔNG thành mẫu; khoang đói lớn thứ hai
  1.506,3 ms (pass d, ph 298,4 — ctxT jump +1,405 s) cũng KHÔNG
  thành mẫu. Đề xuất chuỗi (A) **0 → 1** (đợt sạch đầu tiên sau khi
  đứt ở 262/263 — tiền lệ 179: đợt sạch đầu tiên sau khi đứt thì
  chuỗi tính lại từ 1). **Parent quyết ở §14.2-264.** Chi tiết đầy
  đủ ở §10.7 + §13.1.
- **Sampler v2 CHẠY — LẦN ĐẦU TIÊN (early-rate long+a 11/20 = 55,0% >
  15%)** (long 7/13 + a 4/7 flush ≥6 s) → QUYẾT CHẠY (luật (f)-221).
  Watcher khởi động 05:47:13Z (TRƯỚC driver) — restart thử 05:47:22Z
  (xác minh APPEND, xem §0); chết trong reboot #56, khởi động lại
  05:52:56Z; quyết lúc 06:33:29Z (1 s sau "normal-a OK" 06:33:19Z
  của rerun D1c) trên CÙNG JSON long+a (#237), CÙNG phép tính mà
  watcher chạy. **CÓ cờ `SAMPLER264-ON`** (tạo 06:33:29Z);
  conc264-b/c/d.log (49/48/49 mẫu — sampler chạy cho b/c/d, đúng
  luật; long/a 0 mẫu vì cờ tạo sau pass a). Đề xuất chuỗi sampler
  BẬT **0 → 1** (lần đầu chạy kể từ khi có luật; 262/263 đều 0/15).
  Xem §10.4.
- **BUNDLE — ĐỔI SO VỚI 263, NHƯNG ĐO ĐỒNG NHẤT:** driver 264 đo HOÀN
  TOÀN trên bundle **mới `index-BxpVwgFl.js` (md5 `d02b0425`)** —
  bundle đổi vì P1-264 sửa nguồn trước khi P3 build (xem §0). Cả 6 JSON
  bundleBefore = bundleAfter = `["index-BxpVwgFl.js"]`; smoke cũng
  đo trên 1 bundle duy nhất — phép đo đồng nhất nội bộ VÀ đúng bundle
  giao (dist hiện tại). P1 KHÔNG rebuild dist trong S1/D1 (dist mtime
  05:43:51Z, md5 không đổi lúc kiểm 07:12Z).
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **1.773** /
  smoke 226; loopAheadAdopted driver **474** / smoke 55;
  holdLoopRestart (ph1, theo analyze Δ) driver **0** / smoke 0 —
  toàn-file (countersEnd) driver **0** / smoke 0, xem §10.1. playOk Δ
  toàn-pass driver **1.300** / smoke 171; pha-1-only driver **912** /
  smoke 80. playFalse 0 mọi pass driver/pha (smoke ph2 cũng 0). Tổng
  "lần nối đoạn" = playOk + Adopted = 1.300 + 474 = 1.774 (driver) —
  ít hơn 1.955 ở 263 (records ít hơn: 24.530 vs 35.181 — xem §10.1).
- **Decode/flush:** decode đầu long 6.078 ms, a 3.875 ms, b 4.282 ms,
  c 4.412 ms, d 4.344 ms, smoke 2.585 ms (flush 2.121 ms); J live
  ph1 36/36, 0 trượt; **flush ≥6 s ph1 21/41, mọi pha 28/59** (263:
  0/32, 0/48 — TỆ HƠN NHIỀU, đảo ngược hoàn toàn kỷ lục tốt nhất ở
  263); drift S2 TỆ HƠN NỮA (xem §10.9).
- **Smoke 264 (S1 thật [05:47:35Z, 05:49:32Z], exit=0 — đo trên 1
  bundle duy nhất BxpVwgFl, boot 236):** records 3.850 (ph1 1.735 +
  ph2 2.115); sounding 1.622, RMS 0,1152–0,4515 (median sounding
  0,3161 — xem §10.1); playOk Δ toàn-pass 171 / pha-1-only 80;
  playClamped 11 bước Δ11 (toàn-pass); playFalse 0 ph1 / 0 ph2; pfr 0;
  decode đầu 2.585 ms (flush 2.121 ms — loadPreClick 1,68; load1
  trong cửa sổ decode đầu mean 1,68 max 1,68); LOADTRACE n=324
  (264 ms/mẫu), loadPreClick 1,68; rebuild ph1 n=2 max 3.416 ms;
  demux max ph1 391 ms (rebuild #1) / first 300 ms; THO FROZEN med
  0,181. G1 113 s (05:49:32–05:51:25Z).
- **Suite 264: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio264P3 9/9 PASS; tsc 0 lỗi). **AB-NOFIX: PASS** (xem §0).
- **Driver 264 (D1a ABORTED + D1b QUOTA-KILLED + D1c RERUN SẠCH trên
  boot #237; GO 06:58:58Z): 5/5 OK att1 ở rerun D1c** (long 06:20:02,
  a 06:33:19, b 06:42:37, c 06:50:21, d 06:58:58; marker GO 06:58:58Z).
  D1a abort do BOOT_NUM sai (P3 tự kill, không JSON); D1b kill do
  disk quota (long OK 05:58:13Z rồi các probe chết lặng); D1c rerun
  sạch sau khi dọn quota. BOOT_NUM=237 (smoke 236); 6/6 JSON driver+
  smoke có `boot.num` đúng (smoke 236, bootId `93a78179-…`, btime
  1796793832; driver 237, bootId `992b3191-…`, btime 1796795384).
- **Records tổng 264: 28.380** (driver 24.530 + smoke 3.850) — đếm
  `len(records)` TRỰC TIẾP từ JSON gốc (long 6.126 / a 4.657 / b 4.740
  / c 4.546 / d 4.461 = 24.530; smoke 3.850). **Ít hơn nhiều so với
  263 (39.062)** do sample interval median ~18–19 ms (263: ~13–14 ms),
  n>100 ms cao (long 294, a 95, b 90, c 79, d 97) — máy bận suốt đợt.
  **playFalse 0** mọi pass/pha driver + smoke. playOk Δ toàn-pass
  driver **1.300** / smoke **171**; pha-1-only driver **912** /
  smoke **80** (xem §11 về 2 định nghĩa + loopAheadAdopted làm số
  loop mới).
- **J live ph1: 36/36, 0 trượt** (long 12, a 6, b 6, c 5, d 7) — xem
  §10.1. Biên hẹp nhất ph1: b 6,719 s (rebuild #6 decode 8,281 ms,
  preload 15 s).
- **J15: 0/1.610, biên 0,318 s KHÔNG ĐỔI (lần thứ 29)**; J15>15 s: 660
  (263: 631, +29); phân biệt thật 6 (GIỮ); J12>12 s: 817 (263: 783,
  +34); phân biệt thật **26 (GIỮ)** — xem §10.2.
- **N11b: 0 điểm mới** (mọi loadPreClick > 1,2: long 7,49 / a 2,42 /
  b 2,49 / c 4,04 / d 3,60);
  **n GIỮ 84; median 2,369; mean 3,008; ĐẠT 76/84** — xem §10.3.
- **Re-decode [270,300]: 4/5 nhanh hơn** (long −2.552; a +787; b
  −1.150; c −21; d −757); **lũy kế 170/225 → 174/230** — xem §10.8.
- **RMS=0 (A): 0 mẫu — ĐẠT** (xem trên); PFR: **0/357**
  (lũy kế 351 + 6).
- **Clamp: 22 bước driver, Δ23 — 22 (iii) + 0 (i) + 0 KHAC** (band
  [300,1,300,6] giữ từ 253; quy ước toàn-pass như 262); smoke 11 bước
  Δ11 (11 (iii) + 0 (i) + 0 KHAC). Ph1-only: driver 9 bước
  (record), Δ10; smoke 7 bước, Δ7. replay ph≤270,6 (sự kiện clamp):
  driver 0, smoke 0 → 0. **Clamp (i) = 0 — VỀ 0 sau 1 đợt có (i)
  (263: 1)** — đề xuất chuỗi 0-(i) 0 → 1 (đợt sạch đầu tiên sau khi
  đứt — tiền lệ 179) — xem §10.6. (Lưu ý đếm theo (p)(6)-261: "bước"
  = số record, Δ = tổng dpc — ph1-only driver là 9 bước, Δ10, KHÔNG
  phải "10 bước".)
- **Flush ≥6 s: ph1 21/41, mọi pha 28/59** — xem §10.5.
- **Demux >900 ms: 2 sự kiện mới** (d rebuild 1.008 ms, long rebuild
  1.308 ms) → **pool 77 → 79** — xem §10.8.
- **Sampler v2: CHẠY (early-rate 11/20 = 55,0% > 15%; xem
  §10.4 — watcher chạy ĐÚNG LÚC + APPEND đã xác minh + khởi động lại
  sau reboot #56). Chuỗi sampler BẬT đề xuất **0 → 1** (lần đầu
  chạy). Parent quyết ở §14.2-264.
- **Drift S2: 106 cụm / 694 thô / 679 lọc — TỆ HƠN NỮA** (263:
  88/631/628; 262: 87/619/617 — tệ hơn đợt thứ 3 liên tiếp) — đề xuất
  chuỗi cải thiện **GIỮ 0** (đã 0 từ 263; vẫn tệ hơn nên không tăng —
  parent phán); lag filter bỏ 15 mẫu over-bar đợt này (long 5, a 1,
  b 4, c 1, d 4) (xem §10.9).
- **Quét DECODE cửa S1/G1/D1a/D1b/D1c 264: xem §13** — S1: 3 file (P3
  2 + T56 1); G1: 5 file (toàn P3); D1a: 4 file (P3 3 + T56 1 —
  cùng nhóm S1); D1b: 2 file (toàn P3); D1c: 25 file (P3 17 + **T5 4
  + T4 3 + P4 1**).
  Đề xuất DECODE 264 (parent phán): **130 → 134 (4 F — T56 qua S1;
  T5 + T4 + P4 qua D1c; G1 0 F theo tiền lệ)**.

## PHẦN A — ĐO MỚI 264 (phân tích 07:00:33Z, script kit 264 trên JSON gốc)

### §10.1 J live 264 — 36/36, 0 trượt (long 12 rebuild — biên hẹp nhất b 6,719 s)

- long (#237): ph1 rebuild n=12, 0 trượt, max 10,198 s, first 6,078 s.
- a: n=6, 0 trượt, max 9,145 s, first 3,875 s.
- b: n=6, 0 trượt, max 11,597 s, first 4,282 s.
- c: n=5, 0 trượt, max 6,384 s, first 4,412 s.
- d: n=7, 0 trượt, max 9,438 s, first 4,344 s.
- Smoke: ph1 n=2, max 3,416 s (không tính vào 36 driver).
- **TỔNG J live ph1 driver: 36 rebuild, 0 trượt** (263: 27 — long
  12 thay vì 8, d 7 thay vì 5; máy bận nên rebuild nhiều hơn). Biên
  hẹp nhất ph1: b 6,719 s (rebuild #6 decode 8,281 s, preload 15 s);
  a 7,255 s (rebuild #1 decode 7,745 s, preload 15 s); long 7,314 s
  (rebuild #10 decode 7,686 s, preload 15 s); d 8,107 s (decode
  6,893 s, preload 15 s); c 8,616 s (decode 6,384 s, preload 15 s).
  Decode đầu long #237 6,078 ms CHẬM HƠN NHIỀU so với 263 (2,263 ms)
  và là decode đầu chậm nhất driver kể từ 262 (8,401 ms); a/b/c/d
  trong 3,875–4,412 ms (263: 2,049–2,616 ms) — máy bận lúc long bắt
  đầu (loadPreClick 7,49); vẫn 0 trượt. Biên hẹp nhất b 6,719 s (263:
  hẹp nhất a 11,574 s) — preload 15 s vẫn đủ rộng (biên > 6,7 s).
  windowRebuilds toàn-file (extract): long 15, a 9, b 8, c 8, d 9,
  smoke 4.
- Decode đầu ph1 (flush): long 6,078 ms (flush 5,315, demux 477,
  feed 7, assemble 276, framesFed 1,389, load1 7,61, running 14,
  cpuBusy 38,2%); a 3,875 ms (flush 3,003, demux 669); b 4,282 ms
  (flush 3,397, demux 582); c 4,412 ms (flush 3,623, demux 587);
  d 4,344 ms (flush 3,722, demux 387); smoke 2,585 ms (flush 2,121,
  demux 300).

### §10.2 J15 / J12 264 — 0/1.610, biên 0,318 s KHÔNG ĐỔI (lần thứ 29); phân biệt thật GIỮ 6 / 26

- Pool: 265 file, 1.610 rebuild (+36 mới so với 1.574 đợt 263, 0 MISS
  mới — cả 36 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.610; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 29. J15>15 s: 660 (263: 631, +29); phân biệt thật
  6 (263: 6, GIỮ) — 6 case cũ: 209-long #2/#3/#6/#7, 226-c #7,
  252-long #1; không có case mới nào.
- J12>12 s: 817 (263: 783, +34); phân biệt thật **26 (GIỮ)** — không
  có case mới nào (case mới nhất vẫn 261-long #5).
- Vọt >2×: 91 cặp toàn pool; mới đợt 264: **2 cặp** (a #4: 2,982 →
  6,908 ms, 2,32×; long #10: 3,243 → 7,686 ms, 2,37×). Không có cặp
  nào >3× mới (>3× toàn pool: 7 cặp; >4×: 2 cặp; >7,5×: 0 cặp).
- Drule: D12 trượt 3/1.610 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.610; D18 trượt 0/1.610; K5/K6/K7
  trượt 0/1.610 (kích hoạt nhanh-3× K6 88,3% / K7 81,5%). K8 trượt
  11/1.610 — 0 mới (mới nhất vẫn 255-b #1); K8 là luật yếu hơn, chỉ
  ghi nhận, không đổi verdict.

### §10.3 N11b 264 — 0 điểm mới, n GIỮ 84

- long (#237): decode-đầu 6,078 ms, loadPreClick 7,49 → KHÔNG
  eligible (tham chiếu).
- a: decode-đầu 3,875 ms, loadPreClick 2,42 → **KHÔNG tính** (> 1,2).
- b: decode-đầu 4,282 ms, loadPreClick 2,49 → KHÔNG tính (> 1,2).
- c: decode-đầu 4,412 ms, loadPreClick 4,04 → KHÔNG tính (> 1,2).
- d: decode-đầu 4,344 ms, loadPreClick 3,60 → KHÔNG tính (> 1,2).
- **n GIỮ 84; median 2,369; mean 3,008; ĐẠT 76/84.** Base list trong
  final265.py GIỮ list n=84 này (0 điểm mới đợt 264 — kiểm median
  2,369 / mean 3,008 KHỚP §10.3-263 trước khi chạy). Mọi pass đều
  loadPreClick > 1,2 do máy bận suốt đợt — N11b đứng yên đợt này
  không phải do luật, mà do tải.

### §10.4 Sampler v2 264 — CHẠY (early-rate 11/20 = 55,0% > 15%) — LẦN ĐẦU TIÊN

- Early-rate long+a: long 7/13 + a 4/7 = **11/20 = 55,0% > 15% →
  QUYẾT CHẠY** sampler v2 cho b/c/d (luật (f)-221). Watcher khởi động
  05:47:13Z (TRƯỚC driver) — restart thử 05:47:22Z (xác minh APPEND);
  chết trong reboot #56, khởi động lại 05:52:56Z; quyết lúc 06:33:29Z,
  1 s sau "normal-a OK" 06:33:19Z (rerun D1c), trên cùng JSON long+a
  (#237) (xem `early-rate264.log`). P3 kiểm lại độc lập từ JSON gốc:
  long 7/13 + a 4/7 = 11/20 — KHỚP watcher.
  **CÓ cờ `SAMPLER264-ON`** (tạo 06:33:29Z); conc264-b/c/d.log
  (49/48/49 mẫu — sampler chạy cho b/c/d, đúng luật; long/a 0 mẫu
  vì cờ tạo sau pass a).
- **`concurrency264.py` CÓ trong kit 264** (compile OK, đã kiểm bằng
  `comm` 27/27 trước khi chạy — xem §0). **KHÔNG tự sửa luật sampler
  (f)-221.**
- Decode 264 có **59 sự kiện decode có số liệu sampler** (flush-pool:
  b/c/d), trong đó **31 sự kiện có chromeCpu** (P3 tính thêm):
  **Pearson flush~chromeCpu mean r=−0,051 (n=31) — KHÔNG tương quan**
  (chromeCpu không giải thích flush chậm trong mẫu này); chromeCpu
  mean **132,2%** (min 119,0 / max 137,1) — Chrome dùng ~1,3 core khi
  decode; flush mean 5,911 ms (min 2,189 / max 10,710) trên 31 decode
  có sampler. CHAM (flush ≥6 s) có số liệu sampler: b 5, c 3, d 5 =
  13 sự kiện; long/a CHAM không có số liệu (sampler chưa chạy lúc đó).
  Số liệu sampler đầu tiên trong lịch sử P3 — P4-264 / T5 đối chiếu
  Pearson khi cần (cách tính: chromeCpu trung bình các mẫu conc trong
  [wallT−decodeMs−5s, wallT] mỗi decode).
- **Chuỗi sampler BẬT đề xuất 0 → 1** (lần đầu chạy kể từ khi có luật;
  262/263 đều 0/15, không chạy). Parent quyết ở §14.2-264. Kit 265 giữ
  `concurrency265.py` + kiểm `comm` + **KHỞI ĐỘNG watcher trước
  driver** (lệ đứng).

### §10.5 Flush 264 — 21/41 ph1, 28/59 mọi pha (TỆ HƠN NHIỀU — ĐẢO NGƯỢC KỶ LỤC 263)

- Flush ≥6 s ph1: long 7/13, a 4/7, b 5/7, c 1/6, d 4/8 → **21/41**
  (ph2: long 2/4, a 2/4, b 0/3, c 2/4, d 1/3 → 7/18; **mọi pha
  28/59**). Flush chậm nhất đợt: b rebuild flush 10,710 ms (decode
  11,597 ms — cũng là decode ph1 chậm nhất đợt); c rebuild ph2 flush
  9,443 ms (decode 10,032 ms); long rebuild flush 9,196 ms (decode
  10,198 ms); smoke first flush 2,121 ms (decode 2,585 ms — ngoài
  driver; smoke ph1 0/3, ph2 0/3).
  Decode đầu chậm nhất driver 6,078 ms (long #237); decode ph1 chậm
  nhất 11,597 ms (b #237, rebuild #6).
- Pool flush (208–264): lần đầu (cold) n=242 med 2,308 ms mean
  3,064 ms max 17,898 ms; rebuild n=1,526 med 3,171 ms mean 4,217 ms
  max 16,669 ms; re-decode ph2 n=237 med 1,920 ms mean 2,481 ms
  max 11,486 ms; tất cả ph1 n=1,768 med 3,048 ms mean 4,059 ms
  max 17,898 ms. flush/tổng decode: med 0,85 mean 0,84 (n=2,565).
- Tương quan: flush~load1mean r=+0,207; flush~cpumean r=+0,383
  (n=2,565) — tương tự 257/258/259/260/261/262/263
  (+0,192/+0,199/+0,204/+0,199/+0,204/+0,204/+0,195 /
  +0,383); tải CPU vẫn giải thích một phần flush chậm trong pool.
  Theo load1: [0,1) med 2,274 ms (n=412); [1,2) med 2,674 ms
  (n=327); [2,5) med 2,500 ms (n=1,119); [5,8) med 3,704 ms
  (n=609); [8,100) med 4,810 ms (n=98) — các số này từ
  flush-pool264-out.txt (pool 260 file).
- Lưu ý pool: flush-pool264.py đếm 260 file (263: 255 — +5 file JSON
  đợt 264 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235).

### §10.6 Clamp / playFalse 264 — 22 bước driver, 0 (i) + 0 KHAC; (i) VỀ 0

- Theo pass (clamp-scan264, band (iii) [300,1,300,6] giữ từ 253; quy ước
  toàn-pass như 262): a 4 bước (Δ4), b 6 bước (Δ7), c 4 bước (Δ4),
  d 4 bước (Δ4), long 4 bước (Δ4), smoke 11 bước (Δ11).
  **Tổng driver 22 bước, Δ23; tổng cả smoke 33 bước, Δ34.** Probe
  KET LUAN Δs khớp clamp-scan Δs từng pass (playClamped toàn-pass:
  a 4 / b 7 / c 4 / d 4 / long 4 / smoke 11). Bước dpc=+2 duy nhất
  (đúng danh sách từ chính clamp-scan264-out.txt — bài học đính
  chính P4-262: KHÔNG copy danh sách đợt trước): b ph1 idx 215.
- Ph1-only (so sánh cùng phạm vi với (A)/J live): driver **9 bước
  (record), Δ10** (a 3/Δ3, b 2/Δ3, c 2/Δ2, d 1/Δ1, long 1/Δ1); smoke
  ph1 7 bước, Δ7. Analyze counters Δ playClamped ph1 khớp clamp-scan
  ph1 Δ từng pass (long 1 / a 3 / b 3 / c 2 / d 1 / smoke 7).
- Phân loại 22 sự kiện driver: **22 mép trên (iii) + 0 KHAC + 0 mép
  dưới (i)**. Smoke: 11 (iii) + 0 KHAC + 0 (i). playFalse 0 mọi
  pass/pha driver + smoke; replay ph≤270,6 (sự kiện clamp):
  **driver 0**, smoke 0 → **0**.
- **Clamp (i) = 0 — VỀ 0 sau 1 đợt có (i)** (263: 1 — b ph1 idx 1653):
  đề xuất chuỗi 0-(i) **0 → 1** (đợt sạch đầu tiên sau khi đứt — tiền
  lệ 179). Parent quyết ở §14.2-264.

### §10.7 RMS=0 (A) / PFR 264 — 0 mẫu — ĐẠT (chuỗi 0 → 1 đề xuất)

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **0** mẫu,
  b **0** mẫu, c **0** mẫu, d **0** mẫu, smoke **0** mẫu; 0 chuỗi ≥3
  ở mọi pass. Tiếng đầu: long idx 251, a idx 200, b idx 215, c idx
  190, d idx 235, smoke idx 113 (mẫu RMS=0 TRƯỚC tiếng đầu — nội dung
  chưa phát, không tính theo lệ (A)).
- **ĐẠT — đề xuất chuỗi (A) 0 → 1.** Parent quyết ở §14.2-264. Cơ chế
  xem §13.1: khoang đói lớn nhất 1.885,1 ms ở ph 297,4 (pass b) +
  ctxT jump +1,695 s KHÔNG thành mẫu — mẫu sau khoang vẫn sounding
  (rms 0,3159); vùng ph 290–291 có 1.351 mẫu cả 6 pass, 0 RMS=0.
- PFR: 0 record pfr cả 6 pass → **0/357** (lũy kế 351 + 6). **Lệ PFR
  pha-1-only GIỮ.**
- **Smoke ph2 playFalse = 0** (như 263: 0) — đợt này không có
  playFalse nào ở bất kỳ pass/pha nào, kể cả smoke.

### §10.8 Re-decode / demux 264

- Re-decode [270,300]: long **−2.552 ms NHANH HƠN** (lần 1 decode
  6,078 ms / flush 5,315 ms vs lần 2 decode 3,526 ms / flush 3,084 ms);
  a **+787 ms CHẬM HƠN** (3,875 → 4,662); b **−1.150 ms** (4,282 →
  3,132); c **−21 ms** (4,412 → 4,391); d **−757 ms NHANH HƠN** (4,344 →
  3,587); smoke −583 ms NHANH HƠN (2,585 → 2,002; không tính vào 5 pass
  chính — smoke đo 40 s). **4/5 nhanh hơn; lũy kế 170/225 → 174/230.**
  long nhanh hơn lần thứ 7 liên tiếp.
- Demux >900 ms — **2 sự kiện mới** trong JSON 264: d rebuild 1.008 ms,
  long rebuild 1.308 ms. **Pool demux>900 ms driver: 77 → 79** (chỉ
  tính driver; smoke ngoài pool theo thiết kế từ đầu — smoke demux
  max ph1 391 ms ở rebuild #1, first 300 ms, không tính).

### §10.9 Drift S2 264 — TỆ HƠN NỮA (106 / 694 / 679), CHUỖI GIỮ 0

- Cụm: long 36, a 17, b 19, c 18, d 16 → **106** (263: 88, +18).
- Over-bar thô: long 184, a 118, b 114, c 161, d 117 → **694** (263:
  631, +63).
- Kept/lọc: long 179, a 117, b 110, c 160, d 113 → **679** (263: 628,
  +51; bộ lọc lag bỏ 15 mẫu over-bar đợt này — long 5, a 1, b 4, c 1,
  d 4; tổng mẫu lag 138: long 61, a 19, b 20, c 19, d 19).
- **Bộ ba trên tính lại độc lập bằng python theo đúng luật dive
  (wrapDrift, lag-filter) trên JSON gốc — KHỚP số dive từng pass**
  (cụm = số CUM trong dive log; kept = `nOverBar` trong clusters JSON;
  thô = over-bar trước khi lọc lag). "S2 kept" trong dive log (số mẫu
  sau lọc S2: long 4,202 / a 2,822 / b 2,833 / c 2,690 / d 2,713) là số
  KHÁC — tổng mẫu phân tích, không phải số over-bar sau lọc. **Đối
  chiếu chéo:** cùng code python chạy lại trên JSON 262 cho đúng
  87/619/617 như P3-262 đã ghi — phương pháp đã xác minh.
- THO med/p90/max (analyze FROZEN/MOVING): long FROZEN 0,200/0,463/
  1,278, MOVING 0,067/0,152/1,278; a FROZEN 0,185/0,452/0,619, MOVING
  0,081/0,167/0,537; b FROZEN 0,241/0,485/0,785, MOVING 0,085/0,163/
  1,811; c FROZEN 0,300/0,496/0,659, MOVING 0,085/0,167/0,656; d
  FROZEN 0,219/0,430/0,778, MOVING 0,081/0,163/1,807; smoke FROZEN
  0,181/0,511/0,926, MOVING 0,104/0,189/0,652.
- Sample interval max: long 1.346,7 ms, a 711,4 ms, b 1.885,1 ms,
  c 903,7 ms, d 1.506,3 ms; n>100 ms: long 294, a 95, b 90, c 79,
  d 97; smoke max 432,3 ms, n>100 ms 17 (ph1 17).
- TICK DROUGHT: analyze báo "drought ctxT >= 300 ms: 0 khoang" ở
  MỌI pass — đợt này đối chiếu thêm sample-interval max
  (1.885,1 ms) + ctxT jump max (1,695 s) cho thấy CÓ khoang đói ghi
  (xem §13.1). Bài học đứng: khi đọc "drought 0 khoang", phải đối
  chiếu thêm sample-interval max và ctxT jump — 0 khoang drought
  KHÔNG có nghĩa là không có khoang đói ghi.
- Drift TỆ HƠN đợt thứ 3 liên tiếp (262: 87/619/617 → 263: 88/631/628
  → 264: **106/694/679**).
  **Nguyên nhân dẫn đầu: a + c + d xấu đi** (a: thô 35 → 118, +83;
  c: thô 93 → 161, +68; d: thô 86 → 117, +31; cụm a 9 → 17, c 15 →
  18, d 8 → 16) kéo cả ba số lên dù long/b tốt hơn (long: thô 281 →
  184, −97; b: thô 136 → 114, −22; cụm long 34 → 36, b 22 → 19).
  Tải máy cao suốt đợt là ứng viên (loadPreClick a 2,42 / c 4,04 /
  d 3,60 vs 263: 1,31 / 2,13 / 0,40) — nhưng long chạy lúc tải cao
  nhất (7,49) lại cải thiện nhiều nhất, nên tải KHÔNG giải thích hết
  (nhất quán với kết luận 258/259/260/261/262/263: drift và (A)/tải
  tách nhau một phần). Long có 9 cụm đầu (cụm 1–9) đều ở ph 290,5333
  — vùng hold vẫn là tâm drift của pass long. Đề xuất: chuỗi cải
  thiện drift **GIỮ 0** (đã 0 từ 263; vẫn tệ hơn nên không tăng —
  parent phán ở §14.2-264).

## §11. Đối chiếu P3↔P4 đợt 263 — P4-263 ĐÃ NỘP, KHỚP SỐ P3-263; SỐ 264 CHO P4-264 ĐỐI CHIẾU

- **P4-263 ĐÃ NỘP** (`docs/PHASE9_ROUND263_P4_LIMITS.md`, 52.594 B,
  04:44Z) và **KHỚP các số P3-263 đã kiểm**: N11b n=84, median 2,369,
  mean 3,008, DAT 76/84 KHỚP final263 từng số (sorted list khớp
  element-wise); early-rate 0/15 → sampler v2 KHÔNG CHẠY; sample
  interval max a 3.046,9 / b 383,4 / c 1.076,5 / d 444,3 / smoke 617,1 ms
  khớp P3 §10.9/§13.1; quét DECODE khớp P3 theo nhóm mọi cửa (P3 quét
  03:34:13Z, 381.394 file; repo-1 0; dist/ 0). **Không có đính chính
  nào cho số P3-263** trong file P4-263 (grep "đính chính": 0 dòng về
  số P3). **Nợ đối chiếu 17/17 đợt 263 ĐÃ ĐÓNG cả hai phía.**
- **T4-263 cũng xác minh độc lập ×2 KHỚP về nhóm mọi cửa DECODE với
  P3-263 §13.2** (T4-263 §7.2: S1 = P3+T9; G1 = P3+P4; D1a/D1b = P3;
  repo-1 = 0) — đề xuất DECODE 127 → 128 KHỚP đề xuất của P3-262.
  (Ghi lại từ §11-263 để lưu mạch đối chiếu; T4-264 chưa nộp lúc P3
  viết §11-264.)
- **Quirk recCount đợt 264 (ghi để P4 đối chiếu):** long 6.126 =
  len; a 4.656 = len−1; b 4.739 = len−1; c 4.545 = len−1;
  d 4.460 = len−1; smoke 3.849 = len−1 (khác 263: 263 cả 6 đều len−1;
  đợt này long = len).
- **Quirk holdLoopRestart đợt 264 (ghi để P4 đối chiếu):** analyze
  counters Δ (ph1-only, record đầu có c → record cuối ph1): driver
  0, smoke 0; countersEnd toàn-file: driver 0, smoke 0. P3 báo số
  ph1-only ở §1 theo quy ước 262; số toàn-file ghi ở đây để đối chiếu.
  (Khác 263: driver ph1 2 / toàn-file 3 — đợt này 0 ở cả hai định
  nghĩa.)
- **Quirk log d đợt 264 (ghi để P4 đối chiếu):** `probe-264-longA-normal-d.log`
  lẫn 2 dòng run: orphan run-once-d của D1b (06:24–06:28Z, probe d
  hoàn thành 06:27:55Z) + rerun D1c (probe d OK 06:58:58Z). d.json
  cuối là của rerun D1c (ghi đè 06:57:59Z) — xem §0.
- **Nợ mới cho 265:** P4-264 đối chiếu 17/17 mục đợt 264 — P3-264 đã
  ghi số của mình ở §1/§10, không phán thay (số 264: records driver
  24.530 / smoke 3.850; playOk toàn-pass driver 1.300 / smoke 171;
  ph1-only 912 / 80; Scheduled 1.773 / 226; Adopted 474 / 55;
  holdLoopRestart ph1 0 / 0; clamp driver 22 bước Δ23 / smoke 11
  bước Δ11; (A) 0 mẫu; playFalse 0 driver / 0 smoke ph2;
  PFR 0/357; sampler CHẠY, Pearson flush~chromeCpu r=−0,051 n=31).

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 264: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 264: smoke 264 đo trên 1 bundle duy nhất (BxpVwgFl cả
  before/after — khác smoke 251/258 đo trên 2 bundle) nên các số smoke
  264 đồng nhất nội bộ; smoke 264 vẫn ngoài pool driver theo thiết kế
  (như mọi đợt) — các số smoke 264 chỉ là tham chiếu, không dùng cho
  pool. **Lưu ý thêm:** smoke 264 đo trên boot 236, driver 264 đo
  trên boot 237 (khác 263: cùng boot 234; giống 262: smoke 231,
  driver 232).

## §13. (A) 264 + cửa DECODE S1/G1/D1a/D1b/D1c 264 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 264 — 0 MẪU: khoang đói lớn nhất 1.885,1 ms (pass b) KHÔNG thành mẫu

- **(A) ĐẠT — 0 mẫu RMS=0 ở mọi pass** (xem §10.7). Khoang đói lớn
  nhất driver: b 1.885,1 ms (idx 295, ph 297,4 — ctxT jump +1,695 s,
  mẫu tại khoang rms=0,3159 SOUNDING); khoang lớn thứ hai: d
  1.506,3 ms (idx 256, ph 298,4 — ctxT jump +1,405 s, mẫu tại khoang
  rms=0,3154 SOUNDING); long 1.346,7 ms (idx 1418, ph 267,47 — ctxT
  jump +0,929 s, rms=0,2494); a 711,4 ms (idx 15, ph 300,57 — TRƯỚC
  tiếng đầu, rms=0, không tính); c 903,7 ms (idx 9, ph 300,37 —
  TRƯỚC tiếng đầu, rms=0, không tính); smoke 432,3 ms (idx 845,
  ph 285,57 — ctxT jump +0,360 s, rms=0,381).
- **Vùng ph 290–291 (tâm (A) các đợt 262/263): 1.351 mẫu cả 6 pass
  (long 235, a 234, b 256, c 242, d 209, smoke 175), 0 RMS=0** — kiểm
  trực tiếp từ JSON gốc. Pass b có nhiều mẫu nhất ở vùng này (256)
  mà vẫn 0 mẫu RMS=0.
- **Cơ chế: khoang đói đợt này là đói LẤY MẪU, không phải im tiếng.**
  Probe poll starvation (sample interval 1.885,1 ms) trong khi ctxT
  vẫn tiến +1,695 s — audio chạy liên tục, chỉ chậm ~0,19 s so với
  wall; mẫu sau khoang vẫn sounding vì playhead không đóng băng ở
  vùng hold + recorder không đọc rms=0 khi tỉnh dậy. Khác 263: khoang
  3.046,9 ms + ctxT jump +2,601 s + đúng ph 290,3 hold → 1 mẫu
  (điều kiện thứ hai: recorder đọc rms=0 khi tỉnh dậy — đợt này
  KHÔNG xảy ra ở bất kỳ pass nào). Khoang đói dài một mình KHÔNG đủ
  tạo mẫu RMS=0 — nhất quán với kết luận 258/259/260/261/262/263.
- Marker S1 TRỄ 1m53s so với mốc 10 phút (05:47:35Z vs 05:45:51Z) —
  smoke bắt đầu TRỄ 1m44s so với cuối slot (A) (05:45:51Z) do build
  vite ~112 s (P1-264 sửa nhiều file nguồn). Ghi nhận để parent biết;
  (A) vẫn ĐẠT nên trễ này không gây hậu quả đo được đợt này.

### §13.2 Quét DECODE cửa S1/G1/D1a/D1b/D1c 264 (P3-264 làm, 07:12:15Z —
quét đồng thời, 249.768 file: toàn hidden_files + repo-1 trừ
node_modules/.git; kết quả lưu `round264-p3/decode-scan264-out.txt`)

- **KHÔNG có cửa ABORTED ở smoke** (smoke att1 exit=0 — giống 263);
  **CÓ reboot #56 giữa D1** (khác 263: không reboot giữa D1; giống
  262: D1a/D1b do reboot #51) — đợt này có 3 cửa D1 (D1a abort,
  D1b quota-killed, D1c rerun sạch).
- **S1 [05:47:35Z, 05:49:32Z]: 3 file — P3 2 + T56 1 (MTIME).**
  P3: smoke JSON (birth+mtime 05:49:32Z), smoke log (birth 05:47:35Z,
  mtime 05:49:32Z ở biên). **T56 1: `round264-t56/smoke/
  test-waiter-glob-264t56.log` (birth 05:44:05Z, mtime 05:48:06.480Z
  — sinh TRƯỚC S1 nhưng ghi TRONG S1 — P3 kiểm lại bằng `stat` độc
  lập).** Tính F theo tiền lệ F-260-T7-1 / F-261-P4-1 / F-262-T9-1 /
  F-263-T9-1 (file có mtime trong cửa vẫn tính dù birth trước cửa).
  **S1 1 nhóm mới (T56)** (khác 263: S1 0 nhóm mới; giống 262: T9 có
  1 file trong S1).
- **G1 [05:49:32Z, 05:51:25Z]: 5 file — toàn P3.**
  P3: driver nohup (birth 05:51:25Z, mtime 06:14:38Z), probe long log
  (birth 05:51:25Z, mtime 06:20:02Z), driver log (birth 05:51:25Z,
  mtime 06:58:58Z), smoke JSON + smoke log (mtime biên 05:49:32Z).
  3 file P3 có birth trong G1 vì driver D1a bắt đầu 05:51:25Z — TRONG
  G1. **G1 0 F theo tiền lệ (254/255/258/259/260/261/262/263).**
- **D1a [05:51:25Z, 05:52:09Z]: 4 file — P3 3 + T56 1 (BIRTH).**
  P3: driver nohup, probe long log, driver log (như G1).
  **T56 1: `round264-t56/replay-watch-264-spawn2.log` (birth
  05:51:35.074Z TRONG D1a, mtime 06:13:44Z ngoài mọi cửa, size 0 —
  P3 kiểm lại bằng `stat` độc lập).** Cùng nhóm T56 đã tính ở S1 —
  theo quy ước đếm nhóm 1 lần/đợt (tiền lệ 262/263: T9 xuất hiện ở
  S1 + D1 chỉ tính 1 F), **D1a không thêm F**. P3 ghi nhận để parent/
  T10 quyết (nếu tính birth-trong-cửa là F riêng thì +1 F nữa).
- **D1b [05:53:01Z, 06:10:46Z]: 2 file — toàn P3.**
  P3: long JSON (birth 05:57:15Z — tạo lúc D1b long chạy, mtime
  06:19:03Z trong D1c do rerun ghi đè), probe a log (birth 05:58:13Z,
  mtime 06:33:19Z trong D1c do rerun). **D1b 0 nhóm mới.**
- **D1c [06:14:38Z, 06:58:58Z]: 25 file — P3 17 + T5 4 + T4 3 + P4 1
  (MTIME/BIRTH).**
  P3 (phép đo của chính mình): driver nohup, probe long log, driver
  log, long JSON (birth 05:57:15Z, mtime 06:19:03Z), probe a log
  (birth 05:58:13Z, mtime 06:33:19Z), a JSON (birth+mtime 06:32:20Z),
  probe b log (birth 06:33:19Z, mtime 06:42:36Z), b JSON
  (birth+mtime 06:41:37Z), conc264-b.log (birth+mtime 06:42:36Z),
  probe c log (birth 06:42:37Z, mtime 06:50:21Z), c JSON
  (birth+mtime 06:49:22Z), conc264-c.log (birth+mtime 06:50:21Z),
  probe d log (birth 06:24:56Z — orphan D1b, mtime 06:58:58Z),
  d JSON (birth 06:27:55Z — orphan D1b, mtime 06:57:59Z rerun ghi
  đè), conc264-d.log (birth+mtime 06:58:58Z), SAMPLER264-ON
  (birth+mtime 06:33:29Z), early-rate264.log (birth 05:47:13Z, mtime
  06:33:29Z).
  **T5 4: `round264-t5/lan2-snapshot-0617Z/` — `ram-sampler.log`,
  `b2-spikes.log`, `marker-watch.log` (dưới `round264-t9-lan2/`),
  `ram-sampler.log` (birth+mtime 06:17:31Z — T5 snapshot copy lúc
  06:17:31Z trong D1c — P3 kiểm lại bằng `stat` độc lập:
  b2-spikes.log birth+mtime 06:17:31.059Z, size 38.117 B).**
  **T4 3: `round264-t4/monitor-264.sh` + `poll-wait-t4-264.sh`
  (birth+mtime 06:23:49Z — T4 tạo lại script khi khởi động lại poller
  sau reboot #56), `monitor-264.log` (birth 05:40:26Z, mtime
  06:23:55Z — ghi lúc poller resume — P3 kiểm lại bằng `stat`
  độc lập).**
  **P4 1: `round264-p4/scratch/wait-p3-264.log` (birth 05:44:55Z,
  mtime 06:46:12.922Z — P4 ghi lúc chờ P3 — P3 kiểm lại bằng `stat`
  độc lập, size 27 B).**
  **D1c thêm 3 nhóm mới so với S1/D1a/D1b (T5, T4, P4)** — các luồng
  khác chỉ ghi sau GO hoặc ngoài cửa.
- **Đề xuất DECODE 264 (parent phán): 130 → 134 (4 F: T56 qua S1;
  T5 + T4 + P4 qua D1c; T56 ở D1a cùng nhóm, không thêm F; G1 0 F
  theo tiền lệ).** P3 KHÔNG gán số F — parent/T10 phán. (263: 129 →
  130, 1 F; 264 nhiều hơn 3 F: S1 có T56 + D1c có 3 nhóm mới — D1c
  dài 44 phút + reboot #56 làm T4 phải resume poller trong cửa + T5
  snapshot trong cửa.)
- **Caveat quét:** quét chạy 07:12:15Z, ~13 phút sau GO (06:58:58Z)
  — muộn hơn 263 (~9 phút) nên rủi ro bỏ sót CAO HƠN 263 một chút —
  file nào bị ghi rồi xóa/ghi đè trước khi quét chạy sẽ bị bỏ sót
  (như bài học 258/259). Quét lần này stderr có 1 lỗi file biến mất
  giữa `find` và `stat` (P1 `.png`
  `headed-parity-runG/.cmp-shaky720__none-at2_1-709.png` — ngoài cửa,
  không ảnh hưởng). T7/P1/P2/T8/T1/T01 vắng mặt hoàn toàn trong mọi
  cửa theo quét — parent/T10 đối chiếu thêm với LIMITS các luồng khi
  họ nộp.
- **Caveat lớn — log ghi liên tục THOÁT quét mtime:** T9 daemon gốc
  (`round264-t9/b2-spikes.log`, `ram-sampler.log`) có mtime 07:04:04Z
  — SAU GO — nên quét không bắt được, dù daemon gần như chắc chắn đã
  ghi trong D1c (daemon sống lại sau reboot #56, log tăng tới
  151.716 B lúc 07:04Z; T5 snapshot lúc 06:17:31Z đã thấy log tồn
  tại). Cùng cơ chế thoát như poll-t4.log của T4 (ghi liên tục, mtime
  cuối sau GO). P3 ghi nhận để parent/T10 quyết có tính T9 thêm
  không — **theo luật mtime-tại-lúc-quét thì T9 = 0 F đợt này; nếu
  tính theo "daemon sống + ghi trong cửa" thì +1 F nữa (135).**
  Tương tự, mọi file log ghi liên tục khác của các luồng đều thoát
  quét nếu mtime cuối sau GO — quét mtime chỉ bắt được file có lần
  ghi CUỐI rơi trong cửa.
- **repo-1: 0 file đổi trong S1/G1/D1a/D1b/D1c THEO QUÉT** — mục tiêu
  đạt. P3 build dist 05:42:23Z TRƯỚC S1; không luồng nào rebuild dist
  trong S1/D1; JSON bundleBefore/After chứng minh KHÔNG có flip bundle
  trong S1/D1 (xem §13.3).
- **W1 (T4-264 — P3 chỉ ghi nhận cửa, không quét W1):** T4-264 CHƯA
  nộp verdict W1 tính tới lúc P3 kiểm (07:12Z): chain-t4.log có
  poll-wait start 05:40:24Z + resume 06:23:55Z (sau reboot #56) +
  DECODE-WINDOW mở 06:23:55Z / đóng 06:59:27Z theo poll 45 s (poll
  #36→#84); poll-t4.log tới poll #100 lúc 07:11:49Z, vẫn polling;
  không có marker W1-ACTIVE nào trong đợt mà P3 thấy. **P3 bị BLOCKED
  0 episode.** Lưu ý: poller T4 chết 05:55–06:23Z do reboot #56 nên
  T4 không quan sát được cửa D1a/D1b mở — W1 (nếu có) trong D1a/D1b
  chỉ T4 phán sau khi đối chiếu log của mình. P3-264 KHÔNG quét W1
  (thuộc T4) — chỉ ghi nhận cửa DECODE của mình.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round264-p3/` (probe/driver — bản thân phép đo)
  + file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (05:42–05:46Z);
  phân tích 264 chạy SAU D1 (07:00:33Z); quét DECODE chạy
  07:12:15Z (gate CLEAR); LIMITS viết sau khi quét DECODE (07:18Z,
  gate CLEAR). **Không có marker stale nào sót lại sau đợt.**

### §13.3 Bundle cuối KHÔNG đổi trong đợt — dist build duy nhất 05:42:23Z (của P3, trước S1)

- Bundle đo: `index-BxpVwgFl.js` (md5 `d02b0425fcdd21253de025f71e6c4e8c`)
  — build duy nhất đợt này (05:42:23–05:44:15Z, vite ~112 s). dist/
  mtime 05:43:51Z, md5 không đổi lúc kiểm 07:12Z. Không có flip bundle
  trong S1/D1 (bundleBefore = bundleAfter ở cả 6 JSON). Bundle ĐỔI so
  với 263 (`index-kGV2iAMw.js` / `ca7c2bf1`) vì P1-264 sửa nguồn trước
  khi P3 build — phép đo 264 gắn với bundle mới, không so trực tiếp
  bundle với 263 được (chỉ so số đo).

## §14. Kit 264 + batch/stage

- Copy kit 263→264 bằng sed; 4 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check + `comm` 27/27 trừ đúng 4 bẫy (xem §0); kiểm
  LẠI kit sau reboot #56 bằng `comm` (07:12Z): 27/27, đúng 5 diff =
  4 bẫy đứng + decode-scan WINDOWS đã sửa tay.
  Poll interval probe: 264 ms (sed-drift theo số đợt; nhất quán nội
  bộ).
- **GIỮ NGUYÊN — watcher log APPEND (nợ (q)-261 ĐÃ ĐÓNG):** P3-264 giữ
  `early-rate-watcher264.sh` (append header, không truncate) + khởi
  động watcher bằng `>>` (nohup out cũng append); xác minh bằng
  restart thử 05:47:22Z: log cũ còn nguyên (xem §0); khởi động lại
  watcher 05:52:56Z sau reboot #56 (log append, khối thứ 3). Thủ tục
  này giữ nguyên cho 265 + **KHỞI ĐỘNG watcher TRƯỚC driver** (lệ đứng).
- **GIỮ NGUYÊN — decode-scan WINDOWS vào danh sách bẫy:** `decode-scan264.py`
  chứa WINDOWS dạng epoch nên blanket sed KHÔNG cập nhật — P3 sửa tay
  theo cửa thật 264 sau driver, trước quét; kiểm từng biên bằng
  `date -d` (S1 1796795255–1796795372, G1 1796795372–1796795485, D1a
  1796795485–1796795529, D1b 1796795581–1796796646, D1c
  1796796878–1796799538). **Danh sách bẫy cập nhật (đủ cho 265):**
  (1) range `208,265` trong drule/final; (2) tuple flush-pool thêm 264;
  (3) r2p glob round263 + round264; (4) base N11b n=84 trong final265.py
  (kiểm median 2,369 / mean 3,008 KHỚP §10.3-264 trước khi chạy);
  (5) **decode-scan WINDOWS epoch — sửa tay theo cửa thật (đợt này
  5 cửa: S1/G1/D1a/D1b/D1c)**; (6) watcher APPEND (đã sửa — giữ nguyên,
  kiểm lại bằng restart thử); (7) check-gate round265-t4 paths; (8)
  concurrency blanket sed OK (đã kiểm mọi chuỗi "263" đều là số đợt);
  (9) `mn=255` byte init trong probe — PHẢI giữ, không sed;
  (10) **file dive đổi tên theo số đợt** (`longA265-dive-265.mjs` —
  sed tên file thay cả 2 lần 264, phải kiểm tên sau copy như 264).
- **REBOOT #55 (~05:23:52Z, #235→#236, TRƯỚC khi mở đợt) + #56
  (~05:49:44Z, #236→#237, GIỮA đợt):** #235 sống 5.405 s; #236 sống
  1.552 s; /tmp wipe theo reboot #56 (runtime restart ~05:50:58Z);
  smoke #236, driver #237, 5/5 OK att1 ở rerun D1c; kit kiểm LẠI
  bằng `comm` sau reboot (xem §0). **Nợ 265:** nếu reboot giữa đợt,
  kiểm lại kit bằng `comm` + kiểm lại đường dẫn Chrome + khởi động
  lại watcher TRƯỚC khi chạy lại driver (như 264 đã làm); **lưu ý
  thêm:** run-all chạy long TRƯỚC khi kiểm json_ok nên long cũ sẽ bị
  ghi đè khi chạy lại — nếu muốn giữ JSON long cũ thì copy ra tên
  khác NGAY khi phát hiện reboot, trước khi chạy lại (P3-262 đã thử
  copy lúc 00:01:06Z nhưng ghi đè đã xong trước đó).
- **LỖI MÔI TRƯỜNG — disk quota EDQUOT giết D1b (xem §0):** dọn 27
  profile Chrome stale (~11 GB); nợ đứng "Dọn/tăng disk quota" vẫn
  còn — quota btrfs là trần cứng. **LỖI MÔI TRƯỜNG — chromium-1255
  mất (lần 8):** probe 264 dùng chromium-1254 (Chrome for Testing
  158.0.8127.18). Kit 265 cần kiểm lại đường dẫn Chrome TRƯỚC khi
  chạy smoke (cache playwright có thể đổi sau reboot/dọn cache —
  đường dẫn đúng là `chrome-linux64/chrome`).
- **LỖI QUY TRÌNH — BOOT_NUM:** D1a chạy với `BOOT_NUM=236` sai trên
  boot #237 sau reboot #56 (P3 tự kill — không JSON nào ra); D1b/D1c
  chạy đúng `BOOT_NUM=237`; **6/6 JSON có `boot.num` đúng** (smoke
  236, driver 237) — không lặp lại lỗi 252 (thiếu BOOT_NUM). **Bài
  học đứng mới: kiểm boot hiện tại (`uptime -s` / btime) TRƯỚC mỗi
  lần chạy driver sau reboot — không dùng BOOT_NUM của lần chạy
  trước.**
- **LỖI QUY TRÌNH — kill driver bằng `pkill -f`:** lệnh kill D1b của
  P3 match cả shell của chính mình (SIGTERM) — run-all chết nhưng
  con run-once-d sống sót reparented, chạy xong probe d lúc 06:27:55Z
  (xem §0). **Bài học đứng mới: kill driver bằng PID cụ thể, không
  dùng `pkill -f` rộng; kiểm orphan (`ps`) sau kill trước khi chạy
  lại.**
- **LỖI QUY TRÌNH — clamp-scan:** `clamp-scan264.py` đã có trong
  `run-analysis264.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan264-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **W1: 0 episode BLOCKED đợt này** (giống 261/263: 0 episode): T4-264
  chưa nộp verdict W1 tính tới lúc P3 kiểm (xem §13.2); phân tích
  07:00:33–07:07:58Z không bị W1 ngắt (0 lần chạy lại).
- **ĐÍNH CHÍNH P4-263 — KHÔNG CÓ:** P4-263 đã nộp (52.594 B, 04:44Z),
  khớp số P3-263 đã kiểm, không đính chính nào cho số P3-263 — xem
  §11. **Nợ đối chiếu 17/17 đợt 263 ĐÃ ĐÓNG cả hai phía.**
- **Nợ 265:** (1) base N11b trong final265.py GIỮ list n=84 (0 điểm
  mới đợt 264 — kiểm median 2,369 / mean 3,008 KHỚP §10.3-264 trước
  khi chạy); (2) kiểm kit bằng `comm` trước khi chạy + kiểm LẠI sau
  reboot (nếu có); (3) kiểm đường dẫn Chrome trước smoke (bài học
  chromium-1255); (4) đối chiếu P4 17/17 mục đợt 264 khi P4-264 nộp
  (nợ mới — P3-264 đã ghi số của mình ở §1/§10/§11, không phán thay);
  (5) theo dõi (A) ở ph 290,3 (ĐÃ ĐẠT lại 0 mẫu ở 264 sau 2 đợt tái
  diễn — xem §13.1) + drift (chuỗi cải thiện GIỮ 0; tệ hơn 3 đợt liên
  tiếp); (6) theo dõi J live biên hẹp nhất b 6,719 s + J12 phân biệt
  thật GIỮ 26; (7) sampler v2 đã CHẠY lần đầu ở 264 — theo dõi
  early-rate 265 (chuỗi BẬT đề xuất 0 → 1); (8) labellag (b) GIỮ 10 —
  T4-264 cần nộp output labellag để P3-264 đối chiếu (đợt này T4 chưa
  nộp lúc P3 viết §11 — kiểm lại khi T4 nộp; nếu T4-264 có (b) mới
  thì parent phán lại).

## §15. Batch / stage (P3-264)

- LIMITS này: `docs/PHASE9_ROUND264_P3_LIMITS.md` (repo-1, text).
- File repo-1 đã tạo đợt này (stage trong
  `phase9-round264-p3.txt`): `docs/PHASE9_ROUND264_P3_LIMITS.md`,
  `benchmarks/reverse264/audio-probe-264.mjs`,
  `apps/web/src/lib/reverseAudio264P3.test.ts`.
- KHÔNG stage binary. KHÔNG push. Batch chờ user push cùng các đợt
  204–264.
