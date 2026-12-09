# PHASE9 ROUND 256 — P3 LIMITS

Đợt 256 = đợt thứ 64 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 05:35:51Z 08/12/2026 (12:35:51 +07 08/12). Hạn nộp sớm
~07:35:51Z, hạn cứng 08:35:51Z 08/12/2026 (15:35:51 +07 08/12). KHÔNG PUSH.

**Nhiệm vụ bàn giao (m)-255, parent quyết:** (1) **Chạy sampler v2 THẬT
với kit đã sửa — KIỂM KIT BẰNG `comm` TRƯỚC KHI CHẠY** (255 không chạy
thật do `concurrency255.py` thiếu khi copy tay; early-rate 40,0% chỉ là
check sớm); (2) Giữ (A) ĐẠT — chuỗi 1 → 2 (RMS=0 (A) 0 mẫu); (3) drift
S2, N11b, J15, re-decode — đo lại đầy đủ, số thật; (4) đối chiếu số P1
A/B khi P1 nộp (P3↔P4 17/17 KHỚP ở 255 — giữ chuẩn đối chiếu); (5) P3
là luồng DUY NHẤT được ghi trong cửa DECODE — kiểm marker trước mọi
lần ghi và ghi lại chính xác mọi file tạo/sửa trong cửa S1/D1 vào
LIMITS §13 để parent phán DECODE. **BỔ SUNG giữa đợt — REBOOT #39
(xem §0):** kiểm lại kit bằng `comm` TRƯỚC KHI chạy lại trên boot mới #220; ghi rõ
reboot + thời gian chạy lại vào LIMITS; xác minh lại cửa DECODE S1/D1 bằng marker
thật trên đĩa, không tin giờ ước tính mù.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-255 (agg `docs/PHASE9_ROUND255_LIMITS.md` bản parent thật
  52.981 B / `f4cdeb44`, ĐỢT SẠCH #36, (q) parent-255 = 45 — kiểm trực
  tiếp trên đĩa lúc mở đợt 05:39Z).** r255 = 14/39/39/35; 204–255 =
  649/2.941/2.761/2.717. Chờ push 204–255 = 649 batch / 2.941 entry /
  2.761 đường dẫn / 2.717 file mới (+ 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json`, số phận chưa quyết).
- **REBOOT #38 (trước khi đợt mở):** boot #218 chết ~04:42:43Z (sống
  3.699 s; journal #218 ĐÃ MẤT), trong lúc T10-255 đóng sổ; aggregate
  255 + §14.2-255 đều không nhắc tới. Đợt 256 mở trên boot #219 (btime
  1796704963 = 04:42:43Z, boot_id `99a7080d-…`).
- **REBOOT #39 (GIỮA ĐỢT — worker xác minh độc lập trên đĩa 05:46:32Z):
  boot #219 CHẾT ~05:40:07Z** (btime 1796704963 → 1796708407; #219
  sống 3.444 s); boot mới **#220, boot_id
  `c913aebb-8dce-4d0b-bde0-46f61e0e716d`**; journal #219 ĐÃ MẤT. Mọi
  tiến trình trên #219 đã chết. Đợt 256 nay chạy trên boot #220.
  T10-256b đã ghi nhận vào `hidden_files/round256-t10/
  cc256-status-open.md` (ghi 05:46Z, TRƯỚC cửa S1). Các exec đầu của
  P3 (khám phá 05:39:17Z) chạy trên #219, chỉ đọc. Kit tạo 05:42:40Z,
  file repo-1 05:43:27Z, build 05:43:45–05:45:55Z, suite
  05:46:01–05:48:31Z đều đã chạy trên #220. T01-256 viết "KHÔNG có
  reboot mới trong đợt 256 tính đến 05:44Z" là SAI (snapshot trước
  reboot); phần survey #219 12/12 của T01 (đo 05:39:06–05:39:37Z,
  TRƯỚC reboot) VẪN HỢP LỆ — đề xuất marker 145 → 146 (+#219).
  T1-256 LIMITS ghi "Boot hiện tại #219" cũng là snapshot trước
  reboot. P1/P2 đã chạy lại sau reboot (parity256-run* 05:41–05:42Z
  trong /tmp). **Boot #220 vẫn sống lúc P3 viết LIMITS này (07:04Z,
  boot_id `c913aebb-…`, `uptime -s` 05:40:07).**
- **Kit 256 — đã tạo và kiểm bằng `comm` (TRƯỚC khi chạy, và kiểm LẠI
  sau reboot #39):** kit round256-p3 ban đầu KHÔNG tồn tại (chỉ có
  round256-p4/t8/t9, p4 chỉ có `scratch`, t8/t9 rỗng). P3 tự tạo bằng
  cách copy 26 file script từ round255-p3 + sed 255→256, theo đúng thủ
  tục P3-255 đã làm (254→255). 26 file: ab-nofix256.ts, analyze256.py,
  check-gate256.sh, clamp-scan256.py, concurrency256.py, drule256.py,
  early-rate-watcher256.sh, early-rate256.py, extract256.py,
  final256.py, flush-pool256.py, jlive256.py, longA256-dive-256.mjs,
  mp4AudioDemux.ts, pf256.py, r2p256.py, reverseAudio.ts,
  reverseAudioPartial.ts, reverseAudioWiring-256-NOFIX.ts,
  run-all256.sh, run-analysis256.sh, run-normal-long256.sh,
  run-normal-once256-w1safe.sh, run-smoke256.sh, run-suite256.sh,
  write-limits256.sh. Bẫy sed đã sửa (tương tự 7 bẫy của 255):
  (1) `range(208,256)` → `range(208,257)` trong drule256.py +
  final256.py; (2) tuple flush-pool thêm lại 255 → (…, 253, 254, 255,
  256); (3) r2p thêm lại dòng glob round255 (sau dòng round254);
  (4) base N11b trong final256.py GIỮ NGUYÊN n=69 (0 điểm mới ở 255)
  — đã kiểm độc lập bằng python: n=69, median=2,473, mean=3,125,
  DAT=61/69, KHỚP §10.3-255; comment base cập nhật "qua dot 255 …
  GIỮ NGUYÊN"; (5) band clamp-scan (iii) [300,1,300,6] đã có;
  (6) clamp-scan có trong run-analysis256.sh; (7) poll interval
  255 ms → 256 ms (probe `pollStepMs: 256`, `Math.min(256, …)`,
  comments). `concurrency256.py` dùng sed targeted riêng, KHÔNG
  blanket (giữ comment device `(255:0)`/`(255:16)`); `mn=255` trong
  probe là byte init (Uint8 min) — PHẢI giữ, không sed. Compile
  check: py_compile tất cả .py, bash -n tất cả .sh, node --check .mjs
  — đều OK. **`comm` kiểm kit: 26/26 KHỚP HOÀN TOÀN** (không thiếu,
  không thừa) — kiểm lần 1 trước khi chạy, và kiểm LẠI sau reboot #39
  trên boot #220 (dựng lại expected list mới hoàn toàn;
  /tmp/kit256-expected.txt + actual vẫn còn sau reboot).
  `reverseAudio.ts` trong kit md5 `3130b485e875bfe2b644b21933a91657`
  = đúng md5 post-fix 255.
- **Chromium:** 1255 vẫn vắng; probe dùng chromium-1254 (Chrome for
  Testing 158.0.8127.18, kiểm `--version` OK). Video
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` còn
  (60.176.543 B).
- **File repo-1 đã tạo (trước S1, gate CLEAR):**
  `benchmarks/reverse256/audio-probe-256.mjs` (mới, 05:43Z — copy từ
  reverse255 + targeted sed; `node --check` OK; chỉ còn `mn=255` ×2
  (byte init, đúng); chromium-1254; pollStepMs 256; md5
  `c45417df6de5fd33be3bfa764fb9bf56`);
  `apps/web/src/lib/reverseAudio256P3.test.ts` (mới, 05:43Z — copy từ
  test 255 + blanket sed, đã kiểm chỉ 6 dòng chứa 255, toàn round-ref;
  chạy thử 9/9 PASS; md5 `534a2e1159e44b82128bcb936ad02848`).
  **`reverseAudio.ts` trong repo KHÔNG ĐỔI so với 255: md5
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255);
  `reverseAudioWiring.ts` md5 `af64718cf2e1b63fa6cc56ae701da7f0`
  (không đổi từ 254). Không có fix code mới ở 256 — fix (A) của 255
  vẫn đứng.**
- **Build 05:43:45–05:45:55Z: `npm run build` exit=0, tsc 0 lỗi, vite
  built 28,42 s. Bundle duy nhất `index-DG2okmXj.js` (1.812.167 B,
  md5 `f29f2c8ab4e425a311490a9d9d0d1bfe`) — byte-identical với bundle
  rebuild 03:34:29Z của 255** (nguồn không đổi từ sau fix 255).
  **Smoke + driver chạy trên bundle `DG2okmXj`** (bundleBefore =
  bundleAfter = `DG2okmXj` ở cả 6 pass — kiểm từ JSON gốc). dist/
  KHÔNG có file nào đổi trong S1+D1 (quét §13).
- **Suite 05:46:01–05:48:31Z: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio256P3 9/9). **AB-NOFIX 05:48:57–05:49:03Z: PASS** — bản
  trước-fix tái hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1,
  pc+1, hlr+0; lần lặp 2 pc+0, hlr+1, pf+0; segOffset=30040,
  outsideBy=67 mẫu.
- **(A) cơ chế 256: marker S1 05:49:07Z = +13m16s sau mở đợt, SAU mốc
  10 phút (05:45:51Z) 3m16s — KHÔNG SỚM.** RMS=0 (A) = **2 mẫu ở pass
  c, 0 mẫu ở 5 pass còn lại** → (A) KHÔNG ĐẠT — xem §1, §10.7, §13.1.
  Đề xuất chuỗi (A) 1 → 0 (ĐỨT). Parent quyết FINAL ở §14.2-256.
- **Tải máy đợt này RẤT NẶNG (nặng hơn 255):** load1 ~5–6 lúc mở
  smoke (6,06), 6,32 lúc kiểm lại kit; loadPreClick smoke 8,82; các
  pass 1,40–5,45; load lúc mở driver 4,99 → lúc kết thúc 2,85;
  load1 4,40→6,25 trong pass c. Decode đầu 2,885–8,090 s (255:
  3,324–5,093 s); flush ≥6 s ph1 20/43 (bằng 255); drift S2 tệ hơn
  nhiều (xem §10.9) — cùng một nguyên nhân: tải hệ thống.
- **Gate kiểm trước mọi lần ghi:** 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round256-t4/W1-ACTIVE,
  hidden_files/DECODE-MEASURING, round256-t4/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — đều absent lúc kiểm.

## §1. Verdict — ĐO MỚI 256 (parent quyết FINAL ở §14.2-256)

- **(A) KHÔNG ĐẠT — 2 MẪU Ở PASS c, CHUỖI 1 → 0 (ĐỨT):** RMS=0 (A)
  sau tiếng đầu (pha 1): long **0**, a **0**, b **0**, c **2 mẫu
  idx=[578, 579]**, d **0**, smoke **0**; 0 chuỗi ≥3 ở mọi pass.
  1 sự kiện duy nhất — khoang đói tick ~1,95 s (sample interval max
  1.946,6 ms ở pass c), playhead đóng băng ở ph 290,333, holdMaxSec
  nhảy 2,011 → 3,228 s, 2 mẫu kề cùng ctxT (tick bù chạy 2 lần liên
  tiếp sau khi main thread đói), restart ngay sau (idx 580, playOk
  26→27, restart 16→17 — âm thanh trở lại ngay). **KHÔNG phải chữ
  ký disconnect 254** (không playFalse, không segment cũ bị
  disconnect; fix bỏ `setTimeout` vẫn tại chỗ, md5 đã kiểm; unit G/H
  PASS trên code hiện tại — xem §13.1). Nguyên nhân dẫn đầu: tải hệ
  thống (load1 4,40→6,25 trong pass c; cpuBusy max 97,2%). Đề xuất
  chuỗi (A) 1 → 0 (đứt). **Parent quyết ở §14.2-256.** Chi tiết đầy
  đủ ở §10.7 + §13.1.
- **Sampler v2 CHẠY THẬT — LẦN ĐẦU KỂ TỪ 252:** early-rate long+a
  **12/22 = 54,5% > 15%** (long 12/15 + a 0/7) → QUYẾT CHẠY
  (watcher tính 06:15:54Z); cờ `SAMPLER256-ON` tạo 06:15:55Z (birth
  kiểm trực tiếp). `concurrency256.py` CÓ trong kit (9.038 B, compile
  OK) — lỗi 255 không tái diễn. conc256-b/c/d.log: mỗi file 50 dòng
  = 1 header + **49 mẫu** (interval 5 s; b 06:22:11→06:26:11, c
  06:29:17→06:33:17, d 06:37:40→06:41:40). Decode 256 có sampler
  n=62 (34 có số liệu: b 12 + c 12 + d 10; 28 của long/a là "?").
  Pearson (n=34): mọi hệ số đều yếu (|r| ≤ 0,25) — không metric đơn
  nào giải thích flush chậm (xem §10.4). Đề xuất chuỗi sampler BẬT
  nối lại ở 1 (251, 252 bật; 253/254/255 đứt; 256 bật lại).
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **1.843** /
  smoke 193; loopAheadAdopted driver **463** / smoke 51;
  holdLoopRestart driver **0** / smoke 0. playOk Δ toàn-pass driver
  **1.381** / smoke 142; pha-1-only driver **971** / smoke 63.
  playFalse 0 mọi pass/pha. Tổng "lần nối đoạn" = playOk + Adopted =
  1.381 + 463 = 1.844 (driver) — cùng bậc với 1.822 ở 255.
- **Decode/flush CHẬM LẠI DO TẢI:** decode đầu long 8,090 s (255:
  4,562 s); J live ph1 38/38, 0 trượt; **flush ≥6 s ph1 20/43, mọi
  pha 28/62** (255: 20/43, 24/58); drift S2 128/964/947 — TỆ HƠN
  (255: 102/684/675). Tải máy trong lúc driver chạy: load1 4,99 lúc
  mở driver → 2,85 lúc kết thúc.
- **Smoke 256 (S1 [05:49:07Z, 05:52:23Z], exit=0):** records 2.427
  (ph1 1.127 + ph2 1.300); sounding 1.904, RMS 0,1441–0,4481; playOk Δ
  toàn-pass 142 / pha-1-only 63; playClamped 2; playFalse 0; pfr 0;
  frozen rec 1.861/2.427; decode đầu 6.927 ms (flush 6.120 ms);
  LOADTRACE n=334 (256 ms/mẫu), cpuBusy% mean 56,2; loadPreClick
  8,82; rebuild ph1 n=2 max 9.699 ms; demux max ph2 1.201 ms; THO
  FROZEN med 0,359 / p90 0,530 / max 0,604. G1 15 s
  (05:52:23–05:52:38Z).
- **Suite 256: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio256P3 9/9 PASS; tsc 0 lỗi). **AB-NOFIX: PASS** (xem §0).
- **Driver 256 (D1 [05:52:38Z, 06:41:42Z], 48m04s — dài hơn 255 do
  chờ máy rảnh): 5/5 OK att1** (long 05:58:06, a 06:15:54, b 06:26:15,
  c 06:33:22, d 06:41:42; marker GO 06:41:42Z). Không retry, không
  abortedW1. BOOT_NUM=220; 6/6 JSON driver + smoke có `boot.num =
  220` (bootId `c913aebb-…`, btime 1796708407).
- **Records tổng 256: 26.961** (driver 24.534 + smoke 2.427).
  **playFalse 0** mọi pass/pha. playOk Δ toàn-pass driver **1.381** /
  smoke **142**; pha-1-only driver **971** / smoke **63** (xem §11 về
  2 định nghĩa + loopAheadAdopted làm số loop mới).
- **J live ph1: 38/38, 0 trượt** (long 14, a 6, b 7, c 6, d 5) — xem
  §10.1.
- **J15: 0/1.369, biên 0,318 s KHÔNG ĐỔI (lần thứ 21)**; J15>15 s: 591
  (255: 560, +31); phân biệt thật 6 (GIỮ); J12>12 s: 729 (255: 692,
  +37); phân biệt thật **25 (255: 24, +1 — case mới 256-long #9→#10)**
  — xem §10.2.
- **N11b: +0 điểm mới** (mọi pass loadPreClick > 1,2 — nhỏ nhất a
  1,40); **n GIỮ 69; median 2,473 s; mean 3,125 s; ĐẠT 61/69** — xem
  §10.3.
- **Re-decode [270,300]: 4/5 nhanh hơn** (long −1.870; a −780; b −183;
  c −1.696; d +727 ms CHẬM HƠN); **lũy kế 141/185 → 145/190** — xem
  §10.8.
- **RMS=0 (A): 2 mẫu (pass c) — KHÔNG ĐẠT** (xem trên); PFR:
  **0/309** (lũy kế 303 + 6).
- **Clamp: 25 bước driver, Δ30 — 25 (iii) + 0 KHAC + 0 (i)** (band
  [300,1,300,6] giữ từ 253); smoke 2 bước Δ2 (2 (iii) + 0 KHAC).
  replay ph≤270,6 (sự kiện clamp): driver 0, smoke 0 → 0.
  **Clamp (i) = 0 đợt thứ 6 liên tiếp** — xem §10.6.
- **Flush ≥6 s: ph1 20/43, mọi pha 28/62** — xem §10.5.
- **Demux >900 ms: 4 sự kiện mới** (toàn pass long: first 1.182,
  rebuild 1.100, rebuild 1.207, rebuild 946 ms) → **pool 66 → 70**
  — xem §10.8.
- **Sampler v2: CHẠY THẬT** (49 mẫu × 3 pass b/c/d; xem §10.4).
  Chuỗi sampler BẬT đề xuất nối lại ở 1.
- **Drift S2: 128 cụm / 964 thô / 947 lọc — TỆ HƠN NHIỀU** (255:
  102/684/675) — chuỗi cải thiện VỀ 0 (đã đứt ở 255, vẫn đứt);
  nguyên nhân: tải hệ thống (xem §10.9).
- **Quét DECODE cửa S1/D1 256: xem §13** — S1: T5 3 file + T56 2 file
  + T7 1 file (ngoài P3); G1: P1 1 file (ngoài P3); D1: P1 2 file +
  T5 7 file + T56 4 file + T7 3 file + T9 1 file (ngoài P3); repo-1 0;
  dist 0 đổi. P3 tự kiểm: 0 vi phạm; P3 KHÔNG gán số F.
- **BOOT_NUM=220 đã kèm — 6/6 JSON driver + smoke có `boot.num = 220`**
  (bootId `c913aebb-…`, btime 1796708407).

## PHẦN A — ĐO MỚI 256 (phân tích 06:46:36–06:52:34Z, script kit 256 trên JSON gốc)

### §10.1 J live 256 — 38/38, 0 trượt

- long: ph1 rebuild n=14, 0 trượt, max 13.415 s, first 8.090 s.
- a: n=6, 0 trượt, max 6.327 s, first 4.267 s.
- b: n=7, 0 trượt, max 10.102 s, first 3.979 s.
- c: n=6, 0 trượt, max 8.794 s, first 4.102 s.
- d: n=5, 0 trượt, max 7.537 s, first 2.885 s.
- Smoke: ph1 n=2, max 9.699 s (không tính vào 38 driver).
- **TỔNG J live ph1 driver: 38 rebuild, 0 trượt.** Biên hẹp nhất ph1:
  long 8,802 s (rebuild #6 decode 10.846 s, preload 19,648 s); a
  8,673 s (rebuild #1 decode 6.327 s, preload 15 s); b 7,639 s
  (rebuild #4 decode 7.361 s, preload 15 s); c 8,378 s (rebuild #4
  decode 6.622 s, preload 15 s); d 8,814 s (rebuild #1 decode
  6.186 s, preload 15 s). Decode đầu chậm hơn 255 gần gấp đôi ở
  pass long (8,090 s vs 4,562 s — tải nặng) nhưng vẫn 0 trượt — J
  live chịu được tải (preload 15–25 s vẫn đủ).

### §10.2 J15 / J12 256 — 0/1.369, biên 0,318 s KHÔNG ĐỔI (lần thứ 21)

- Pool: 225 file, 1.369 rebuild (+38 mới so với 1.331 đợt 255, 0 MISS
  mới — cả 38 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.369; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 21. J15>15 s: 591 (255: 560, +31); phân biệt thật
  6 (255: 6, GIỮ) — không có case mới nào.
- J12>12 s: 729 (255: 692, +37); phân biệt thật **25 (255: 24, +1)** —
  case mới: **256-long rebuild #9: decode-trước 8,443 s → J12=25,000 s;
  decode-sau 13,415 s → PHÂN BIỆT**. P3 kiểm lại độc lập bằng script
  viết mới theo đúng luật r2p (J=max(12,3x+1), cap 25; J15=max(15,3x+1),
  cap 25; chuỗi decode lấy từ records ph1 theo đúng `seq_of` của
  r2p256.py): **KHỚP r2p256 từng số** — pool 225 file; J12>12 s: 729;
  phân biệt thật 25; J15>15 s: 591; phân biệt thật 6. (Lần kiểm đầu
  bằng `decodeEnds` cho 19/2 là SAI phương pháp — `decodeEnds` thiếu
  một số rebuild; đã sửa sang đọc từ records như r2p và khớp.)
- Vọt >2×: 87 cặp toàn pool; mới đợt 256: 1 cặp (d #1 2,14×
  2,885→6,186 s). Không có cặp nào >3× mới.
- Drule: D12 trượt 3/1.369 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.369; D18 trượt 0/1.369; K5/K6/K7
  trượt 0/1.369 (kích hoạt nhanh-3× K6 88,2% / K7 81,5%). K8 trượt
  11/1.369 — 0 mới (mới nhất vẫn 255-b #1); K8 là luật yếu hơn, chỉ
  ghi nhận, không đổi verdict.

### §10.3 N11b 256 — +0 điểm mới, n GIỮ 69

- long: decode-đầu 8.090 ms, loadPreClick 3,97 → KHÔNG eligible (tham
  chiếu).
- a: decode-đầu 4.267 ms, loadPreClick 1,40 → KHÔNG tính (gần ngưỡng
  1,2 nhất đợt này, nhưng vẫn > 1,2).
- b: decode-đầu 3.979 ms, loadPreClick 5,45 → KHÔNG tính.
- c: decode-đầu 4.102 ms, loadPreClick 4,40 → KHÔNG tính.
- d: decode-đầu 2.885 ms, loadPreClick 2,34 → KHÔNG tính.
- **n GIỮ 69; median 2,473 s; mean 3,125 s; ĐẠT 61/69.** Base list
  trong final257.py GIỮ NGUYÊN (n=69 — kiểm median 2,473 / mean 3,125
  KHỚP §10.3-255 trước khi chạy). Lần thứ 2 liên tiếp cả 5 pass đều
  không eligible (255 cũng 0 — tải nặng cả đợt; loadPreClick nhỏ nhất
  1,40 vẫn > 1,2).

### §10.4 Sampler v2 256 — CHẠY THẬT (lần đầu kể từ 252)

- Early-rate long+a: long 12/15 + a 0/7 = **12/22 = 54,5% > 15% →
  QUYẾT CHẠY** sampler v2 cho b/c/d (luật (f)-221). Watcher tính đúng
  và quyết đúng 06:15:54Z; cờ `SAMPLER256-ON` ĐÃ được tạo 06:15:55Z
  (birth kiểm trực tiếp); 3 pass b/c/d đều ghi "sampler v2 BAT (co
  SAMPLER256-ON)" trong log.
- **`concurrency256.py` CÓ trong kit 256** (9.038 B, compile OK) — lỗi
  255 không tái diễn (đã kiểm bằng `comm` 26/26 trước khi chạy, xem
  §0). Cả 3 lần chạy đều khởi động đúng: mỗi file
  `conc256-b/c/d.log` có 50 dòng = 1 header + **49 mẫu** (interval
  5 s; b 06:22:11→06:26:11, c 06:29:17→06:33:17, d 06:37:40→06:41:40;
  load1 trong mẫu: b 0,22→1,72, c 0,63→3,83, d 0,27→2,85).
  conc256-long/a n=0 (đúng thiết kế — sampler chỉ cho b/c/d).
- Decode 256 có sampler: n=62 (34 có số liệu: b 12 + c 12 + d 10; 28
  của long/a là "?"). Pearson (n=34): flush~chromeCpu r=+0,200;
  flush~nodeCpu +0,042; flush~iowait −0,252; flush~steal −0,117;
  flush~busy −0,139; flush~dstate +0,176; flush~disk-await −0,232;
  flush~disk-util −0,147 — **tất cả yếu (|r| ≤ 0,25), không metric
  đơn nào giải thích flush chậm**. chromeCpu lúc decode ~125–138%;
  iowait 0,1–3,0%; steal ~1%; D-state ~0; disk await 2,7–95,3 ms
  (outlier c rebuild #1: 95,3 ms), util phần lớn <3%.
- **Chuỗi sampler BẬT đề xuất nối lại ở 1** (251, 252 bật; 253/254/255
  đứt; 256 bật lại — chạy thật lần đầu kể từ 252). Parent quyết ở
  §14.2-256. Kit 257 giữ `concurrency257.py` + kiểm `comm` (xem §14).

### §10.5 Flush 256 — CHẬM LẠI DO TẢI (20/43 ph1, bằng 255)

- Flush ≥6 s ph1: long 12/15, a 0/7, b 4/8, c 3/7, d 1/6 → **20/43**
  (mọi pha 28/62). Flush chậm nhất đợt: long rebuild #10 flush
  12.275 ms / decode 13.415 ms (ph1, preload 25 s) — **đáng chú ý:
  load1@end của lần decode này chỉ 0,58 (máy đã rảnh)** — flush chậm
  nhất đợt KHÔNG xảy ra lúc tải cao; flush chậm còn do nguyên nhân
  khác ngoài load1 tức thời (xem §10.4: sampler cũng không tìm được
  metric đơn nào giải thích).
- Pool flush (208–256): lần đầu (cold) n=202 med 2.447 s mean 3.161 s
  max 17.898 s; rebuild n=1.285 med 3.473 s mean 4.363 s; re-decode ph2
  n=197 med 2.067 s mean 2.559 s; tất cả ph1 n=1.487 med 3.237 s mean
  4.200 s. flush/tổng decode: med 0,85 mean 0,84 (n=2.156).
- Tương quan: flush~load1mean r=+0,184; flush~cpumean r=+0,379 (n=2.156)
  — tương tự 255; tải CPU vẫn giải thích một phần flush chậm trong pool.
  Theo load1: [0,1) med 2.392 s (n=337); [1,2) med 3.029 s (n=275);
  [2,5) med 2.714 s (n=901); [5,8) med 3.562 s (n=501); [8,100) med
  5.214 s (n=80) — các số này từ flush-pool256-out.txt (pool 220 file).
- Lưu ý pool: flush-pool256.py đếm 220 file (255: 215 — +5 file JSON
  đợt 255 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235).

### §10.6 Clamp / playFalse 256 — 25 bước driver, 0 (i); 0 KHAC

- Theo pass (clamp-scan256, band (iii) [300,1,300,6] giữ từ 253): a 5
  bước (Δ5), b 5 bước (Δ8), c 5 bước (Δ6), d 7 bước (Δ8), long 3 bước
  (Δ3), smoke 2 bước (Δ2). **Tổng driver 25 bước, Δ30; tổng cả smoke
  27 bước, Δ32.** Probe KET LUAN Δs khớp clamp-scan Δs từng pass
  (playClamped: a 5 / b 8 / c 6 / d 8 / long 3 / smoke 2).
- Phân loại 25 sự kiện driver: **25 mép trên (iii) + 0 KHAC + 0 mép dưới
  (i)**. Smoke: 2 (iii) + 0 KHAC. playFalse 0 mọi pass/pha; replay
  ph≤270,6 (sự kiện clamp): **driver 0**, smoke 0 → **0**.
- **Clamp (i) = 0 đợt thứ 6 liên tiếp** (chuỗi 1 lần/đợt ở 248/249/250
  đã đứt ở 251 và KHÔNG nối lại).

### §10.7 RMS=0 (A) / PFR 256 — 2 mẫu (pass c), 0 chuỗi — KHÔNG ĐẠT

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **0** mẫu, b **0**
  mẫu, c **2 mẫu [578, 579]**, d **0** mẫu, smoke **0** mẫu; 0 chuỗi ≥3
  ở mọi pass. Tiếng đầu: long idx 214, a idx 191, b idx 212, c idx
  208, d idx 127, smoke idx 259 (mẫu RMS=0 TRƯỚC tiếng đầu — nội dung
  chưa phát, không tính theo lệ (A)).
- Chi tiết sự kiện pass c (JSON gốc, ph1): idx 577 t=31.609,9 ms
  ctxT=17,171 ph=290,333 rms=0,3044 → idx 578 t=33.556,5 ms
  ctxT=18,930 ph=290,333 **rms=0** → idx 579 t=33.557,6 ms
  ctxT=18,930 ph=290,333 **rms=0** → idx 580 t=33.680,8 ms
  ctxT=19,052 ph=289,967 rms=0,3142, playOk 26→27, restart 16→17
  (âm thanh trở lại ngay). Analyze xác nhận: "gap-ung-vien rms<0,1
  idx 578..579 (2 rec, wall 1 ms, ctxT 18.930..18.930,
  ph=290.3333333333333)"; (A) bat-ky-mau=2 [578, 579]; (B) chuoi>=3=0.
- **KHÔNG ĐẠT — đề xuất chuỗi (A) 1 → 0 (ĐỨT).** Parent quyết ở
  §14.2-256. Cơ chế xem §13.1: 1 sự kiện duy nhất, khoang đói tick
  ~1,95 s do tải hệ thống — KHÔNG phải chữ ký disconnect 254.
- PFR: 0 record pfr cả 6 pass → **0/309** (lũy kế 303 + 6). **Lệ PFR
  pha-1-only GIỮ.**

### §10.8 Re-decode / demux 256

- Re-decode [270,300]: long −1.870 ms; a −780 ms; b −183 ms; c −1.696
  ms; d **+727 ms CHẬM HƠN**; smoke −1.606 ms NHANH HƠN (không tính
  vào 5 pass chính — smoke đo 40 s). **4/5 nhanh hơn; lũy kế 141/185
  → 145/190.** b nhanh hơn lần đầu sau 1 đợt chậm (255: +593 ms); c
  nhanh hơn lần đầu sau 1 đợt chậm (255: +297 ms); d nhanh hơn 255
  (−921 ms) ĐỨT ở 256 (+727 ms); a nhanh hơn lần thứ 3 liên tiếp.
- Demux >900 ms — 4 sự kiện mới trong JSON 256, toàn pass long
  (first 1.182 ms; rebuild 1.100 ms; rebuild 1.207 ms; rebuild 946 ms;
  max driver 1.207 ms; max smoke ph2 1.201 ms — ngoài pool). **Pool
  demux>900 ms driver: 66 → 70** (chỉ tính driver; smoke ngoài pool
  theo thiết kế từ đầu).

### §10.9 Drift S2 256 — TỆ HƠN NHIỀU (128 / 964 / 947), CHUỖI CẢI THIỆN VẪN ĐỨT

- Cụm: long 30, a 23, b 20, c 27, d 28 → **128** (255: 102, +26).
- Over-bar thô: long 182, a 173, b 129, c 145, d 335 → **964** (255:
  684, +280).
- Kept/lọc: long 173, a 172, b 127, c 140, d 335 → **947** (255: 675,
  +272; bộ lọc bỏ 17: long −9, a −1, b −2, c −5, d −0).
- **Bộ ba trên tính lại độc lập bằng python theo đúng luật dive
  (wrapDrift, lag-filter) trên JSON gốc — KHỚP số dive từng pass**
  (cụm = số CUM trong dive log; kept = `nOverBar` trong clusters JSON;
  thô = over-bar trước khi lọc lag). "S2 kept" trong dive log (số mẫu
  sau lọc S2: long 3.824 / a 2.880 / b 2.961 / c 2.820 / d 3.019) là
  số KHÁC — tổng mẫu phân tích, không phải số over-bar sau lọc; đã
  đối chiếu rõ để 257 không dùng nhầm (bài học từ lúc P3-256 suýt ghi
  nhầm số kept của dive log vào bộ ba drift).
- THO med/p90/max (probe KET LUAN, LOC-S2): long 0,152/0,430/1,200
  (lag 119); a 0,148/0,448/0,826 (lag 17); b 0,141/0,419/0,778 (lag 21);
  c 0,144/0,430/0,619 (lag 32); d 0,170/0,496/0,893 (lag 23); smoke
  0,248/0,519/0,952 (lag 55).
- THO med/p90/max (analyze): long FROZEN 0,226/0,470/0,759, MOVING
  0,070/0,189/1,200; a FROZEN 0,289/0,481/0,826, MOVING 0,081/0,156/
  0,563; b FROZEN 0,241/0,463/0,604, MOVING 0,078/0,163/0,604; c
  FROZEN 0,281/0,496/0,593, MOVING 0,078/0,159/0,574; d FROZEN
  0,315/0,585/0,893, MOVING 0,085/0,170/0,696; smoke FROZEN 0,359/
  0,530/0,604, MOVING 0,093/0,200/0,619.
- Sample interval max: long 1.332,9 ms, a 757,5 ms, b 776,2 ms, c
  **1.946,6 ms**, d 712,3 ms; n>100 ms: long 386, a 79, b 78, c 108,
  d 87; smoke max 1.323,8 ms, n>100 ms 109.
- TICK DROUGHT: a n=803, b n=929, c n=855, d n=926, long n=1.324,
  smoke n=373; **drought ctxT ≥300 ms: 0 khoang mọi pass; ≥100 ms
  ctxT: 0** — schedule-ahead không bị drought đe dọa theo đúng định
  nghĩa của metric (xem §13.1 về hạn chế: metric này không đo khoang
  đói recorder).
- Drift TỆ HƠN sau khi chuỗi cải thiện đã đứt ở 255 (252: 111/633/624 →
  253: 68/436/431 → 254: 39/236/235 → 255: 102/684/675 → 256:
  128/964/947). **Nguyên nhân: tải hệ thống, không phải lỗi guard** —
  load1 trong lúc đo 1,4–8,8 (255: 1,9–5,0); decode đầu chậm gấp đôi;
  FROZEN med tăng 0,19–0,29 → 0,23–0,36 (d 0,315, smoke 0,359).
  Drift và (A) độc lập lần nữa: (A) chỉ 2 mẫu trong khi drift tệ hơn
  nhiều (255 thì ngược lại: drift tệ hơn trong khi (A) về 0). J live
  vẫn 0 trượt. Đề xuất: chuỗi cải thiện drift VỀ 0 (đã đứt ở 255,
  vẫn đứt ở 256).

## §11. Đối chiếu P3↔P4 đợt 256 — CHƯA LÀM (P1-256 + P4-256 chưa nộp lúc P3 đóng)

- **P1-256 và P4-256 CHƯA NỘP** `docs/PHASE9_ROUND256_P1_LIMITS.md` /
  `docs/PHASE9_ROUND256_P4_LIMITS.md` lúc P3 viết LIMITS này (07:04Z
  08/12; T01/T1/T56/T5/T7/T9 đã nộp, P1/P4 chưa). Đối chiếu 17/17 mục
  KHÔNG làm được trong đợt này — **ghi số P3 tại đây để T10 (hoặc
  P4-257) đối chiếu sau, không phán thay.**
- **Số P3-256 để đối chiếu (đếm độc lập từ JSON gốc 256):**
  - Records driver (len(records)): a 4.699 / b 4.835 / c 4.745 / d 4.715 /
    long 5.540 → **driver 24.534**; smoke 2.427; tổng 26.961. (recCount
    trong JSON nhỏ hơn len(records) 1 mỗi pass: a 4.698 / b 4.834 / c
    4.744 / d 4.714 / smoke 2.426 — chênh 1 là quirk đếm của probe, đã
    có từ các đợt trước; **riêng long recCount 5.538 vs len(records)
    5.540 — chênh 2, MỚI so với 255**; số headline dùng len(records)
    như 255.)
  - playOk Δ toàn-pass (countersEnd.playOk): driver **1.381** (a 244 /
    b 252 / c 258 / d 250 / long 377) / smoke **142** — định nghĩa
    headline theo quyết parent 253.
  - playOk Δ pha-1-only (Δ counters trên records ph1, theo pf256):
    driver **971** (a 164 / b 169 / c 174 / d 166 / long 298) / smoke
    **63** — số phụ theo quyết parent 253.
  - loopAhead (số mới từ 254): Scheduled driver 1.843 (a 340 / b 336 /
    c 335 / d 339 / long 493) / smoke 193; Adopted driver **463** (a 96 /
    b 84 / c 78 / d 89 / long 116) / smoke 51; holdLoopRestart driver 0
    / smoke 0.
  - Clamp (iii) [300,1,300,6]: driver 25 bước, Δ30 (a 5/Δ5, b 5/Δ8,
    c 5/Δ6, d 7/Δ8, long 3/Δ3); smoke 2 bước, Δ2; KHAC 0; (i) 0.
  - RMS=0 (A) pha 1: long 0, a 0, b 0, c 2 [578, 579], d 0, smoke 0 →
    **2**; playFalse 0 mọi pass/pha; PFR 0/309.
- **Lưu ý đối chiếu:** playOk toàn-pass 256 (1.381) và Adopted (463) đều
  cao hơn 255 (1.366 / 456) một chút dù records driver ít hơn (24.534
  vs 25.990) — tick thưa hơn (do tải) nhưng mỗi lần nối đoạn vẫn đếm
  đủ; tổng "lần nối đoạn" = playOk + Adopted = 1.381 + 463 = 1.844
  (driver) — so với 1.822 ở 255. P4 khi đối chiếu cần cộng cả hai,
  không chỉ so playOk. **(A) 2 mẫu ở pass c là điểm đối chiếu quan
  trọng nhất đợt này** — P4/P1 cần kiểm xem phía mình có ghi nhận
  khoang đói tick ~1,95 s cùng thời điểm (khoảng 06:30:02Z, pass c)
  hay không.

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 256: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 256: smoke 256 đo trên 1 bundle duy nhất (DG2okmXj cả hai
  đầu) nên KHÔNG gặp vấn đề này — các số smoke 256 đồng nhất nội bộ;
  smoke 256 vẫn ngoài pool driver theo thiết kế (như mọi đợt).

## §13. (A) 256 + cửa DECODE S1/D1 256 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 256 — marker KHÔNG SỚM, RMS=0 (A) 2 mẫu: khoang đói tick do tải, KHÔNG phải disconnect

- Marker DECODE đầu (smoke S1) 05:49:07Z = +13m16s sau mở đợt, SAU mốc
  10 phút (05:45:51Z) 3m16s — KHÔNG SỚM. Cửa 256: S1 [05:49:07Z,
  05:52:23Z] (smoke exit=0), G1 15 s [05:52:23Z, 05:52:38Z], D1
  [05:52:38Z, 06:41:42Z] (5/5 OK att1). **Chú ý:** cửa ước tính ban
  đầu (S1 ~05:48:06–05:51:11Z, D1 ~05:51:27Z–06:20:21Z) LỆCH do
  reboot #39 đẩy mọi thứ muộn ~1–21 phút — cửa thật trên đây lấy
  bằng marker thật trên đĩa, không theo giờ ước tính (theo bổ sung
  giữa đợt).
- RMS=0 (A) 2 mẫu [578, 579] ở pass c, 0 chuỗi ≥3 (xem §10.7) → (A)
  KHÔNG ĐẠT; đề xuất chuỗi (A) 1 → 0 (đứt). Parent quyết ở §14.2-256.
- **Cơ chế sự kiện (kiểm trực tiếp trên JSON gốc pass c):**
  - idx 577 t=31.609,9 ms ctxT=17,171 tick=491 ph=290,333 rms=0,3044
    → idx 578 t=33.556,5 ms ctxT=18,930 tick=493 ph=290,333 rms=0 →
    idx 579 t=33.557,6 ms ctxT=18,930 tick=493 ph=290,333 rms=0 →
    idx 580 t=33.680,8 ms ctxT=19,052 tick=494 ph=289,967 rms=0,3142
    (playOk 26→27, restart 16→17).
  - Đây là **1 sự kiện duy nhất, không phải 2 lần lặng**: khoang đói
    tick ~1,95 s (t nhảy 31.609,9 → 33.556,5 ms; sample interval max
    1.946,6 ms ở pass c; 108 khoang >100 ms, 14 khoang >300 ms trong
    ph1 pass c), playhead đóng băng ở ph 290,333, holdMaxSec nhảy
    2,011 → 3,228 s, rồi tick bù chạy 2 lần liên tiếp (2 mẫu kề cùng
    ctxT 18,930) và restart ngay sau (idx 580).
  - **KHÔNG phải chữ ký disconnect 254:** không playFalse, không
    segment cũ bị disconnect; fix bỏ `setTimeout` trong
    `playSegmentAt` vẫn tại chỗ — md5 `reverseAudio.ts`
    `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255, kiểm
    07:04Z); unit G/H PASS trên code hiện tại (suite 148/148, xem
    §0). Nội dung audio gốc LOẠI TRỪ từ 254 vẫn đứng (ffmpeg: mean
    −9,9 dB mọi cửa sổ quanh các điểm lặng cũ).
  - Nguyên nhân dẫn đầu: **tải hệ thống** — load1 4,40→6,25 trong
    pass c; cpuBusy max 97,2%; sample interval max ở mọi pass đều
    >700 ms (long 1.332,9 / a 757,5 / b 776,2 / c 1.946,6 / d 712,3).
- **Hạn chế của metric drought (ghi rõ để 257 không hiểu nhầm):**
  analyze báo "drought ctxT >= 300 ms: 0 khoang" ở MỌI pass — nhưng
  raw records có ctxT nhảy 17,171→18,930 (+1,759 s) giữa idx 577→578
  ở pass c. Lý do: drought classifier chỉ đếm khoang mà counter
  `tick` của player KHÔNG tăng (dtick==0, xem analyze256.py dòng
  141–152); khoang 1,95 s này có **dtick=+2** (tick 491→493 — audio
  thread vẫn tick trong khi main-thread recorder đói) nên không được
  đếm. **Đây KHÔNG phải bug của script — metric đo player-tick đứng,
  không đo recorder đói.** Khoang đói recorder thấy được ở sample
  interval stats (max 1.946,6 ms; 14 khoang >300 ms ở pass c ph1)
  và ở ctxT jump giữa 2 record kề. Bài học đứng mới: khi đọc
  "drought 0 khoang", phải đối chiếu thêm sample-interval max và
  ctxT jump — 0 khoang drought KHÔNG có nghĩa là không có khoang đói
  ghi.
- **Fix 255 giữ lại:** đoạn cũ đã có `stop(whenSec+fadeSec)` trên đồng
  hồ audio (tự lặng đúng giờ); tham chiếu `prevSource` giữ lại để
  stop()/dispose() tắt nốt nếu gọi giữa chừng và sẽ được ghi đè ở lần
  lên lịch/phát sau; GC thu hồi node đã dừng. **Bài học đứng (từ 254,
  đã làm theo): KHÔNG BAO GIỜ trộn đồng hồ wall (`setTimeout`/
  `Date.now`) với thời lượng đồng hồ audio (`currentTime`/`whenSec`)
  — mọi timer dọn dẹp sau lịch audio phải nổ trên timeline audio
  (`onended`) hoặc không dùng timer.**

### §13.2 Quét DECODE cửa S1/D1 256 (P3-256 làm, 06:43:55–06:46:19Z —
quét đồng thời, 376.038 file: toàn hidden_files + repo-1 trừ
node_modules/.git; kết quả lưu `round256-p3/decode-scan256-out.txt`)

- **S1 [05:49:07Z, 05:52:23Z]: 8 file — P3 2 file (phép đo của chính
  mình) + 6 file ngoài P3: T5 3 file + T56 2 file + T7 1 file.**
  P3: smoke JSON (birth 05:51:24Z), smoke log (birth 05:49:07Z, mtime
  05:52:23Z). T5: `round256-t5/t9-255-analyze-255full.out`,
  `t9-255-b2-255full.out`, `t9-255-live-analyze-255full.out` (birth
  05:51:41–42Z). T56: `round256-t56/verify-prune-stale-256.py` (birth
  05:49:45Z, mtime 05:49:57Z) + `__pycache__/
  verify-prune-stale-256.cpython-312.pyc` (birth 05:49:46Z). T7:
  `round256-t7/appendix256.txt` (BIRTH 05:50:15Z, mtime 06:23:47Z —
  sinh trong S1, sửa trong D1).
- **G1 [05:52:23Z, 05:52:38Z]: 7 file — P3 6 file + 1 file ngoài P3:
  P1 1 file.** P1: `round256-p1/wait-decode256.log` (MTIME 05:52:32Z,
  birth 05:43:51Z — sinh TRƯỚC S1, sửa trong G1). P3 (phép đo của
  chính mình): driver-256-nohup.out, driver-256.log,
  early-rate-watcher256-nohup.out, early-rate256.log,
  probe-256-longA-normal-long.log (đều birth 05:52:38Z); smoke log
  mtime 05:52:23Z ở biên.
- **D1 [05:52:38Z, 06:41:42Z]: 35 file — P3 20 file + 17 file ngoài
  P3: P1 2 file + T5 7 file + T56 4 file + T7 3 file + T9 1 file.**
  P3 (phép đo của chính mình): SAMPLER256-ON, 5 JSON driver,
  conc256-b/c/d.log, driver logs, early-rate log, probe logs
  long/a/b/c/d. P1: `round256-p1/wait-decode256b.log` (birth 05:54:38Z,
  mtime 06:40:21Z) + `wait-decode256b.sh` (birth 05:54:35Z). T5:
  `round256-t5/PHASE9_ROUND256_T5_LIMITS-DRAFT.md` (birth 05:56:51Z,
  mtime 06:45:50Z — sinh trong D1, sửa SAU khi D1 đóng),
  `fold-256-2.out`, `fold-256.out`, `ledger-now-256.jsonl`,
  `t5-256-fold.out`, `t5-256-fold.py`, `t5-256-manual-poll.log`
  (birth ~05:53:47–05:57:13Z). T56: `round256-t56/POSTBOOT_PASS`
  (birth 06:38:13Z), `poll1-220-meta.txt` (birth 06:37:57Z),
  `stale256-check.txt` (birth 06:38:14Z, mtime 06:42:42Z — sửa sau
  khi D1 đóng 1 phút), `t56-postboot-poll1-c913aebb.log` (birth
  06:37:55Z). T7: `round256-t7/LIMITS-draft.md` (birth 06:23:46Z),
  `appendix256.py` (birth 06:23:46Z), `appendix256.txt` (MTIME
  06:23:47Z — sinh trong S1, sửa trong D1). T9:
  `round256-t9/b2-spikes.log` (MTIME 06:41:34Z, birth 05:43:45Z —
  sinh TRƯỚC S1, sửa trong D1, 8 s trước khi D1 đóng).
- **repo-1: 0 file đổi trong S1/D1** (mtime-scan toàn repo-1 trừ
  dist/node_modules: 0; dist/: 0 file đổi — bundle giữ nguyên
  DG2okmXj trong cả hai cửa).
- **W1: P3 kiểm gate CLEAR trước mọi lần ghi repo-1/hidden_files
  trong đợt** (6 marker, xem §0). P3-256 KHÔNG quét W1 (thuộc T4) —
  chỉ ghi nhận cửa DECODE của mình. T4 yên #121 phải chạy lại trên
  #220 (theo T10-256b); T56-256 phụ trách POSTBOOT #219 + watcher-255
  (END 05:35:51Z).
- Ghi chú: lần smoke 1 chết KHÔNG xảy ra ở 256 (không như 255) — S1
  đo thật là lần chạy duy nhất [05:49:07Z, 05:52:23Z], exit=0.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round256-p3/` (probe/driver — bản thân phép đo) +
  file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (05:43–05:49Z);
  phân tích 256 chạy SAU D1 (06:46:36–06:52:34Z); LIMITS viết sau
  khi quét DECODE (07:04Z, gate CLEAR).
- **P3 KHÔNG gán số F — parent/T10 phán** (tiền lệ các đợt trước).

## §14. Kit 256 + batch/stage

- Copy kit 255→256 bằng sed; 7 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check (xem §0). Poll interval probe: 256 ms (sed-drift
  theo số đợt; nhất quán nội bộ).
- **ĐÃ SỬA — kiểm kit bằng `comm` TRƯỚC khi chạy (bài học §10.4-255):**
  P3-256 kiểm `comm` 26/26 KHỚP HOÀN TOÀN trước khi chạy, và kiểm LẠI
  sau reboot #39 trên boot #220 (dựng lại expected list mới hoàn toàn).
  `concurrency256.py` có mặt — sampler v2 CHẠY THẬT (xem §10.4).
  Thủ tục này giữ nguyên cho 257.
- **LỖI MÔI TRƯỜNG ĐÃ SỬA — chromium-1255 mất:** probe 256 dùng
  chromium-1254 (Chrome for Testing 158.0.8127.18). Kit 257 cần kiểm
  lại đường dẫn Chrome TRƯỚC khi chạy smoke (cache playwright có thể
  đổi sau reboot/dọn cache).
- **LỖI THỦ TỤC ĐÃ SỬA — BOOT_NUM:** đợt 256 chạy smoke + driver KÈM
  `BOOT_NUM=220`: **6/6 JSON có `boot.num = 220`** (bootId `c913aebb-…`,
  btime 1796708407) — không lặp lại lỗi 252. Lưu ý: BOOT_NUM đổi giữa
  đợt do reboot #39 (219 → 220) — mọi JSON đo thật đều ghi 220 vì
  smoke/driver đều chạy SAU reboot; các exec trước reboot chỉ đọc.
- **LỖI THỦ TỤC ĐÃ SỬA — clamp-scan:** `clamp-scan256.py` đã có trong
  `run-analysis256.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan256-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **Nợ 257:** (1) base N11b trong final257.py GIỮ NGUYÊN n=69 (0 điểm
  mới ở 256 — kiểm median 2,473 / mean 3,125 KHỚP §10.3-256 trước khi
  chạy); (2) kiểm kit bằng `comm` trước khi chạy (đã làm 2 lần ở 256
  — giữ thủ tục); (3) kiểm đường dẫn Chrome trước smoke (bài học
  chromium-1255); (4) đối chiếu P4 17/17 mục còn nợ từ §11 (P1-256 +
  P4-256 chưa nộp lúc P3 đóng) — T10/P4-257 làm; (5) (A) 2 mẫu ở 256
  — theo dõi ở 257: nếu (A) về 0 thì chuỗi khởi động lại từ 0→1
  (không nối chuỗi cũ); khi đọc "drought 0 khoang", đối chiếu thêm
  sample-interval max + ctxT jump (bài học §13.1); (6) drift tệ hơn
  2 đợt liền — parent quyết có cần giảm tải đo hay không; (7) KHÔNG
  tự sửa luật sampler (f)-221; (8) sampler v2 đã chạy thật ở 256 —
  kit 257 giữ `concurrency257.py` + kiểm `comm`; (9) khi tính lại
  bộ ba drift, dùng đúng luật dive (thô = over-bar trước lọc lag;
  kept = `nOverBar` trong clusters JSON; KHÔNG dùng "S2 kept" của
  dive log làm số lọc — xem §10.9).
- **Batch P3-256 (4 file dưới repo-1 — 4 mới + 0 sửa):**
  - `docs/PHASE9_ROUND256_P3_LIMITS.md` (LIMITS này — MỚI) + `.done`
    (0 B — MỚI)
  - `benchmarks/reverse256/audio-probe-256.mjs` (probe kit 256 — MỚI;
    đã sửa đường dẫn chromium-1254, pollStepMs 256)
  - `apps/web/src/lib/reverseAudio256P3.test.ts` (suite test 256, 9/9
    PASS — MỚI)
  - KHÔNG đưa vào batch: `reverseAudio.ts` (KHÔNG ĐỔI so với 255 —
    md5 `3130b485e875bfe2b644b21933a91657` giữ nguyên),
    `reverseAudioWiring.ts` (KHÔNG ĐỔI so với 254 — md5
    `af64718cf2e1b63fa6cc56ae701da7f0` giữ nguyên),
    `benchmarks/reverse255/audio-probe-255.mjs` (KHÔNG ĐỔI).
- **Stage:** paths NUL-delimited có trailing NUL tại
  `~/workspace/repo-1-push/paths-loop/phase9-round256-p3.txt` (4 entry
  text, dưới repo-1, không binary, không entry hidden_files, không
  đường dẫn tuyệt đối, tôn trọng 40 mục loại trừ đứng — kiểm theo mẫu
  phase9-round255-p3.txt).
- **Đợt 256 r256 (P3): P3 chỉ báo số của mình:** P3-256 đóng góp 4 file /
  4 entry / 4 đường dẫn (4 file mới + 0 file sửa). Số tổng đợt 256 do
  T10 tổng hợp ở §14.2-256.
- **Chờ push (cộng dồn sau 255, parent-255): 204–255 = 649 batch / 2.941
  entry / 2.761 đường dẫn / 2.717 file mới** + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
  P3-256 thêm 4 file (4 mới) vào hàng chờ (chưa tính vào tổng trên
  cho tới khi T10-256 cộng).
- **Boot #220 vẫn sống cuối đợt** (btime 1796708407, boot_id `c913aebb-…`,
  kiểm 07:04Z) — reboot #39 là reboot duy nhất trong đợt 256 (sau
  reboot #38 trước khi đợt mở).
- **Nộp đủ 3 cờ trước hạn nộp sớm ~07:35:51Z:** LIMITS + `.done` + paths
  (xem báo cáo cuối cho parent).
