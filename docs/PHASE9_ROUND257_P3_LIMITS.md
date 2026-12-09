# PHASE9 ROUND 257 — P3 LIMITS

Đợt 257 = đợt thứ 65 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 08:35:51Z 08/12/2026 (15:35:51 +07 08/12). Hạn nộp sớm
~10:35:51Z, hạn cứng 11:35:51Z 08/12/2026 (18:35:51 +07 08/12). KHÔNG PUSH.

**Nhiệm vụ bàn giao (m)-256, parent quyết:** (1) **(A) HỒI PHỤC — chuỗi
0 → 1:** chạy sampler v2 với kit kiểm bằng `comm` TRƯỚC khi chạy + kiểm
LẠI sau reboot (nếu có). Tránh tải CPU nặng trong slot (A) (P2 đã được
dặn không chạy ffmpeg trong slot này). Chẩn đoán khoang đói tick nếu tái
diễn. (2) Drift S2: đo lại, tìm nguyên nhân tệ hơn ở 256. (3) N11b: giữ
base n=69; đối chiếu P4 17/17 (nợ 256). (4) Kiểm đường dẫn Chrome trước
smoke (nợ 256). (5) Ghi quét đồng thời S1/G1/D1 (§13.2 trong LIMITS) làm
bằng chứng DECODE — mốc giờ chính xác, danh sách file ngoài P3 đầy đủ
(T4 lấy quét này làm bằng chứng khi quét muộn bỏ sót mtime — tiền lệ
(h)-254/(3)-255). (6) J live ph1 / J15 / J12 / re-decode / demux pool /
PFR / clamp như mọi đợt. P3 là luồng DUY NHẤT được ghi trong cửa DECODE
— kiểm marker trước mọi lần ghi và ghi lại chính xác mọi file tạo/sửa
trong cửa S1/D1 vào LIMITS §13 để parent phán DECODE.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-256 (agg `docs/PHASE9_ROUND256_LIMITS.md` 102.606 B /
  `730ab427`, ĐỢT SẠCH #37, (q) parent-256 = 47 — kiểm trực tiếp trên
  đĩa lúc mở đợt 08:39Z).** r256 = 14/38/38/35; 204–256 = 663/2.979/
  2.796/2.752. Chờ push 204–256 = 663 batch / 2.979 entry / 2.796 đường
  dẫn / 2.752 file mới (+ 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json`, số phận chưa quyết).
- **KHÔNG có reboot trong đợt 257:** boot **#221** (btime 1796715626 =
  07:40:26Z, boot_id `f881ee35-0a9c-43a0-89a6-27e500ad62c3`) vẫn sống lúc
  P3 viết LIMITS này (09:36Z, `cat /proc/sys/kernel/random/boot_id`
  KHỚP, `uptime -s` 07:40:26). Không cần kiểm lại kit sau reboot.
- **Kit 257 — đã tạo và kiểm bằng `comm` TRƯỚC khi chạy:** kit
  round257-p3 ban đầu KHÔNG tồn tại (chỉ có round257-t4/t5/t56/t7/t9
  lúc mở đợt). P3 tự tạo bằng cách copy 26 file script từ round256-p3
  + sed 256→257, theo đúng thủ tục P3-256 đã làm (255→256). 26 file:
  ab-nofix257.ts, analyze257.py, check-gate257.sh, clamp-scan257.py,
  concurrency257.py, drule257.py, early-rate-watcher257.sh,
  early-rate257.py, extract257.py, final257.py, flush-pool257.py,
  jlive257.py, longA257-dive-257.mjs, mp4AudioDemux.ts, pf257.py,
  r2p257.py, reverseAudio.ts, reverseAudioPartial.ts,
  reverseAudioWiring-257-NOFIX.ts, run-all257.sh, run-analysis257.sh,
  run-normal-long257.sh, run-normal-once257-w1safe.sh, run-smoke257.sh,
  run-suite257.sh, write-limits257.sh. Bẫy sed đã sửa (tương tự 7 bẫy
  của 256): (1) `range(208,257)` → `range(208,258)` trong drule257.py +
  final257.py; (2) tuple flush-pool thêm 257 → (…, 255, 256, 257);
  (3) r2p257.py thêm lại dòng glob round256 (sau dòng round255 — blanket
  sed đã biến dòng round256 thành round257) + glob round257; (4) base
  N11b trong final257.py GIỮ NGUYÊN n=69 (0 điểm mới ở 256) — đã kiểm
  độc lập bằng python: n=69, median=2,473, mean=3,125, DAT=61/69,
  KHỚP §10.3-256; comment base cập nhật "qua dot 256 … GIỮ NGUYÊN";
  (5) band clamp-scan (iii) [300,1,300,6] đã có; (6) clamp-scan có trong
  run-analysis257.sh; (7) poll interval 256 ms → 257 ms (probe
  `pollStepMs: 257`, `Math.min(257, …)`, comments).
  `concurrency257.py` dùng sed targeted riêng, KHÔNG blanket (giữ
  comment device `(256:0)`/`(256:16)`); `mn=255` trong probe là byte
  init (Uint8 min) — PHẢI giữ, không sed. Compile check: py_compile
  tất cả .py, bash -n tất cả .sh, node --check .mjs — đều OK.
  **`comm` kiểm kit: 26/26 KHỚP HOÀN TOÀN** (không thiếu, không thừa)
  — kiểm lần 1 trước khi chạy (không có reboot giữa đợt nên không cần
  kiểm lại sau reboot). `reverseAudio.ts` trong kit md5
  `3130b485e875bfe2b644b21933a91657` = đúng md5 post-fix 255;
  `reverseAudioWiring.ts` trong kit md5
  `af64718cf2e1b63fa6cc56ae701da7f0` (không đổi từ 254).
- **Chromium:** 1255 vẫn vắng; probe dùng chromium-1254 (Chrome for
  Testing 158.0.8127.18, kiểm `--version` OK — kiểm đường dẫn Chrome
  TRƯỚC smoke theo nợ 256). Video
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` còn
  (60.176.543 B).
- **File repo-1 đã tạo (trước S1, gate CLEAR):**
  `benchmarks/reverse257/audio-probe-257.mjs` (mới, 08:42Z — copy từ
  reverse256 + targeted sed; `node --check` OK; chỉ còn `mn=255` ×2
  (byte init, đúng); chromium-1254; pollStepMs 257; KHÔNG còn chuỗi
  "256" nào ngoài byte init; md5
  `f036dd096c36fe4a996807c8e11f7a55`);
  `apps/web/src/lib/reverseAudio257P3.test.ts` (mới, 08:42Z — copy từ
  test 256 + blanket sed, đã kiểm chỉ các dòng chứa 257 toàn round-ref;
  chạy thử 9/9 PASS; md5 `082dfd6d1d52b5e5de5a5c2f3eb5641f`).
  **`reverseAudio.ts` trong repo KHÔNG ĐỔI so với 256: md5
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255);
  `reverseAudioWiring.ts` md5 `af64718cf2e1b63fa6cc56ae701da7f0`
  (không đổi từ 254). Không có fix code mới ở 257 — fix (A) của 255
  vẫn đứng.**
- **Build 08:42:58Z: `npm run build` exit=0, tsc 0 lỗi, vite built
  15,49 s. Bundle duy nhất `index-CRvYlVlt.js` (md5
  `5f134995b367bd5c2fdd30239df4fc2e`) — byte-identical với build 256**
  (nguồn không đổi sau fix 255). **Smoke + driver chạy trên bundle
  `CRvYlVlt`** (bundleBefore = bundleAfter = `CRvYlVlt` ở cả 6 pass —
  kiểm từ JSON gốc). dist/ KHÔNG có file nào đổi trong S1/D1 (quét
  §13).
- **Suite 08:45:22Z: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio257P3 9/9). **AB-NOFIX 08:45:30Z: PASS** — bản trước-fix
  tái hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1, pc+1,
  hlr+0; lần lặp 2 pc+0, hlr+1, pf+0; segOffset=30040, outsideBy=67.
- **Sự cố cửa W1 + khôi phục (chi tiết ở §13.2):** T4 mở W1 attempt1
  **08:47:15Z** (cả 3 marker). Smoke attempt 1 lúc **08:48:06Z bị chặn**
  (exit 3, W1 present — log `probe-257-longA-normal-smoke.log` dòng
  08:48:06). Driver khởi động 08:48:21Z (marker DECODE đặt) nhưng long
  pass còn đang chờ W1, chưa đo gì — **đã kill driver** (run-all 116270
  + run-normal-long 116280; trap EXIT gỡ marker 08:49:35Z; watcher
  early-rate 116271 giữ nguyên chạy). Recovery orchestrator chờ W1 đóng
  (~08:50:46Z) rồi chạy lại smoke → G1 15 s → relaunch driver. Lưu ý:
  dòng `echo "smoke done... exit=$?"` của orchestrator đầu ghi exit=0
  là SAI (do `$(date)` chạy trước khi `$?` được expand) — exit thật
  của smoke attempt 1 là 3.
- **Cửa DECODE thật 257:** S1 **[08:50:56Z, 08:53:53Z]** (smoke retry
  exit=0; marker S1 = +15m05s sau mở đợt, SAU mốc 10 phút 08:45:51Z —
  KHÔNG SỚM); G1 **[08:53:53Z, 08:54:08Z]** 15 s; D1 **[08:54:08Z,
  09:19:34Z]** (25m26s). Driver **5/5 OK att1** (long 08:59:07Z, a
  09:04:16Z, b 09:09:10Z, c 09:14:07Z, d 09:19:33Z; marker GO 09:19:34Z).
  Không retry, không abortedW1. Cửa ABORTED riêng [08:48:21Z,
  08:49:35Z] (marker đặt rồi kill, không probe nào chạy — xem §13.2).
- **(A) cơ chế 257: 2 mẫu đơn lẻ ở 2 pass (c 712, d 648), 0 chuỗi ≥3**
  → (A) KHÔNG ĐẠT — xem §1, §10.7, §13.1. Đề xuất chuỗi (A) GIỮ 0
  (đã 0 sau 256). Parent quyết FINAL ở §14.2-257.
- **Tải máy đợt này NHẸ (nhẹ hơn hẳn 256):** loadPreClick smoke 0,65;
  các pass 0,32–2,78; load trong lúc driver chạy: long 2,78→1,39, a
  0,98→3,06, b 0,55→0,97, c 1,59→3,36, d 0,32→4,05. Decode đầu
  1.765–3.798 ms (256: 2.885–8.090 ms); flush ≥6 s ph1 0/34 (256:
  20/43); drift S2 cải thiện mạnh (xem §10.9) — máy yên là nguyên nhân
  dẫn đầu cho flush/drift/decode cải thiện, KHÔNG phải fix code (không
  có fix code mới ở 257). P2 được dặn không chạy ffmpeg trong slot (A)
  và không thread nào chạy nặng trong D1.
- **Gate kiểm trước mọi lần ghi:** 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round257-t4/W1-ACTIVE,
  hidden_files/DECODE-MEASURING, round257-t4/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — đều absent lúc kiểm (gate CLEAR lúc
  09:20:36Z và kiểm lại trước khi ghi LIMITS 09:33:35Z).

## §1. Verdict — ĐO MỚI 257 (parent quyết FINAL ở §14.2-257)

- **(A) KHÔNG ĐẠT — 2 MẪU ĐƠN LẺ Ở 2 PASS, 0 CHUỖI ≥3, CHUỖI GIỮ 0:**
  RMS=0 (A) sau tiếng đầu (pha 1): long **0**, a **0**, b **0**, c **1
  mẫu idx=[712]**, d **1 mẫu idx=[648]**, smoke **0**; 0 chuỗi ≥3 ở mọi
  pass. 2 sự kiện đơn lẻ — khoang đói tick 1,56 s (pass c) và 1,93 s
  (pass d), playhead đóng băng ở ph 290,533, ctxT nhảy +1,489 s / +1,109
  s, mỗi sự kiện chỉ 1 mẫu RMS=0 rồi âm thanh trở lại ngay mẫu sau
  (c idx 713 rms=0,2067, playOk 28→29, holdLoopRestart 0→1, restart
  GIỮ 11; d idx 649 rms=0,3160, playOk 26→27, holdLoopRestart 0→1,
  restart GIỮ 16). **KHÔNG phải chữ ký disconnect 254** (không
  playFalse, không segment cũ bị disconnect; fix bỏ `setTimeout` vẫn
  tại chỗ, md5 đã kiểm; unit G/H PASS trên code hiện tại — xem §13.1).
  Khác 256: 2 sự kiện đơn lẻ ở 2 pass (256: 2 mẫu kề cùng pass c), và
  tải đợt này NHẸ hơn nhiều nhưng khoang đói vẫn xảy ra — tải hệ thống
  là yếu tố góp phần, KHÔNG phải nguyên nhân duy nhất (xem §13.1: khoang
  đói xảy ra ở load1 0,36–3,23; cpuBusy% vọt 85–94% quanh sự kiện —
  nghiêng về Chrome main-thread scheduling). Đề xuất chuỗi (A) GIỮ 0
  (đã 0 sau 256). **Parent quyết ở §14.2-257.** Chi tiết đầy đủ ở
  §10.7 + §13.1.
- **Sampler v2 KHÔNG CHẠY:** early-rate long+a **0/16 = 0,0% ≤ 15%**
  (long 0/10 + a 0/6 flush ≥6 s) → QUYẾT KHÔNG CHẠY (watcher tính
  09:04:22Z); KHÔNG có cờ `SAMPLER257-ON`; KHÔNG có file conc257-*.log
  nào (sampler không khởi động — n=0); decode 257 có 49 sự kiện decode
  (ph1 34 + ph2 15), tất cả KHÔNG có số liệu sampler ("?"). Đề xuất
  chuỗi sampler BẬT 1 → 0 (ĐỨT). **Parent quyết ở §14.2-257.** Xem
  §10.4.
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **2.046** /
  smoke 234; loopAheadAdopted driver **501** / smoke 60;
  holdLoopRestart driver **2** (c 1, d 1 — lần đầu > 0; 256 là 0) /
  smoke 0. playOk Δ toàn-pass driver **1.548** / smoke 174;
  pha-1-only driver **1.076** / smoke 77. playFalse 0 mọi pass/pha.
  Tổng "lần nối đoạn" = playOk + Adopted = 1.548 + 501 = 2.049
  (driver) — cùng bậc với 1.844 ở 256 (records driver nhiều hơn hẳn do
  máy yên, tick dày).
- **Decode/flush NHANH LẠI DO MÁY YÊN:** decode đầu long 1.765 ms, a
  1.948 ms, b 2.098 ms, c 2.358 ms, d 2.316 ms, smoke 3.798 ms (flush
  3.287 ms); J live ph1 29/29, 0 trượt; **flush ≥6 s ph1 0/34, mọi pha
  0/49** (256: 20/43, 28/62); drift S2 71/554/552 — CẢI THIỆN MẠNH
  (256: 128/964/947).
- **Smoke 257 (S1 thật [08:50:56Z, 08:53:53Z], exit=0):** records 4.273
  (ph1 1.947 + ph2 2.326); sounding 3.832, RMS 0,1262–0,4530; playOk Δ
  toàn-pass 174 / pha-1-only 77; playClamped 12; playFalse 0; pfr 0;
  frozen rec 2.569/4.273; decode đầu 3.798 ms (flush 3.287 ms);
  LOADTRACE n=333 (257 ms/mẫu), cpuBusy% mean 51,5; loadPreClick 0,65;
  rebuild ph1 n=2 max 2.523 ms; demux max ph2 433 ms; THO FROZEN med
  0,167. G1 15 s (08:53:53–08:54:08Z).
- **Suite 257: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio257P3 9/9 PASS; tsc 0 lỗi). **AB-NOFIX: PASS** (xem §0).
- **Driver 257 (D1 [08:54:08Z, 09:19:34Z], 25m26s — ngắn hơn 256 do
  máy yên): 5/5 OK att1** (long 08:59:07, a 09:04:16, b 09:09:10, c
  09:14:07, d 09:19:33; marker GO 09:19:34Z). Không retry, không
  abortedW1. BOOT_NUM=221; 6/6 JSON driver + smoke có `boot.num =
  221` (bootId `f881ee35-…`, btime 1796715626).
- **Records tổng 257: 44.577** (driver 40.304 + smoke 4.273).
  **playFalse 0** mọi pass/pha. playOk Δ toàn-pass driver **1.548** /
  smoke **174**; pha-1-only driver **1.076** / smoke **77** (xem §11 về
  2 định nghĩa + loopAheadAdopted làm số loop mới).
- **J live ph1: 29/29, 0 trượt** (long 9, a 5, b 5, c 5, d 5) — xem
  §10.1.
- **J15: 0/1.398, biên 0,318 s KHÔNG ĐỔI (lần thứ 22)**; J15>15 s: 591
  (256: 591, GIỮ); phân biệt thật 6 (GIỮ); J12>12 s: 729 (256: 729,
  GIỮ); phân biệt thật **25 (GIỮ)** — xem §10.2.
- **N11b: +3 điểm mới** (a 1,948 s; b 2,098 s; d 2,316 s); **n 69 →
  72; median 2,473 → 2,413 s; mean 3,125 → 3,083 s; ĐẠT 64/72** — xem
  §10.3.
- **Re-decode [270,300]: 4/5 nhanh hơn** (long +215 ms CHẬM HƠN; a −3;
  b −600; c −833; d −741 ms); **lũy kế 145/190 → 149/195** — xem §10.8.
- **RMS=0 (A): 2 mẫu (pass c + pass d) — KHÔNG ĐẠT** (xem trên); PFR:
  **0/315** (lũy kế 309 + 6).
- **Clamp: 53 bước driver, Δ59 — 53 (iii) + 0 KHAC + 0 (i)** (band
  [300,1,300,6] giữ từ 253; quy ước toàn-pass như 256); smoke 11 bước
  Δ12 (11 (iii) + 0 KHAC). Ph1-only: driver 27 bước, Δ29; smoke 5
  bước, Δ5. replay ph≤270,6 (sự kiện clamp): driver 0, smoke 0 → 0.
  **Clamp (i) = 0 đợt thứ 7 liên tiếp** — xem §10.6.
- **Flush ≥6 s: ph1 0/34, mọi pha 0/49** — xem §10.5.
- **Demux >900 ms: 0 sự kiện mới** → **pool GIỮ 70** — xem §10.8.
- **Sampler v2: KHÔNG CHẠY** (early-rate 0/16 = 0,0% ≤ 15%; xem
  §10.4). Chuỗi sampler BẬT đề xuất 1 → 0 (đứt).
- **Drift S2: 71 cụm / 554 thô / 552 lọc — CẢI THIỆN MẠNH** (256:
  128/964/947) — đề xuất chuỗi cải thiện 0 → 1 (lần cải thiện đầu sau
  khi đứt ở 255–256); nguyên nhân dẫn đầu: máy yên (xem §10.9).
- **Quét DECODE cửa S1/D1 257: xem §13** — ABORTED: P3 5 file + T4 2
  file; S1: T4 9 file + P1 1 file (ngoài P3); G1: toàn P3 (0 F);
  D1: toàn P3 (0 F ngoài P3); repo-1 0; dist 0 đổi. P3 tự kiểm: 0 vi
  phạm; P3 KHÔNG gán số F.
- **BOOT_NUM=221 đã kèm — 6/6 JSON driver + smoke có `boot.num = 221`**
  (bootId `f881ee35-…`, btime 1796715626).

## PHẦN A — ĐO MỚI 257 (phân tích 09:26:03Z, script kit 257 trên JSON gốc)

### §10.1 J live 257 — 29/29, 0 trượt

- long: ph1 rebuild n=9, 0 trượt, max 3.270 s, first 1.765 s.
- a: n=5, 0 trượt, max 2.534 s, first 1.948 s.
- b: n=5, 0 trượt, max 2.816 s, first 2.098 s.
- c: n=5, 0 trượt, max 3.176 s, first 2.358 s.
- d: n=5, 0 trượt, max 3.118 s, first 2.316 s.
- Smoke: ph1 n=2, max 2.523 s (không tính vào 29 driver).
- **TỔNG J live ph1 driver: 29 rebuild, 0 trượt.** Biên hẹp nhất ph1:
  long 11,730 s (rebuild #6 decode 3.270 s, preload 15 s); a 12,466 s
  (rebuild #4 decode 2.534 s, preload 15 s); b 12,184 s (rebuild #2
  decode 2.816 s, preload 15 s); c 11,824 s (rebuild #4 decode 3.176 s,
  preload 15 s); d 11,882 s (rebuild #1 decode 3.118 s, preload 15 s).
  Decode đầu nhanh hơn 256 gần gấp đôi ở pass long (1.765 s vs 8.090 s
  — máy yên) và vẫn 0 trượt — J live chịu được cả tải nặng (256) lẫn
  máy yên (257); biên hẹp nhất 11,7 s trở lên ở mọi pass (preload 15 s
  vẫn đủ rộng).

### §10.2 J15 / J12 257 — 0/1.398, biên 0,318 s KHÔNG ĐỔI (lần thứ 22)

- Pool: 230 file, 1.398 rebuild (+29 mới so với 1.369 đợt 256, 0 MISS
  mới — cả 29 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.398; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 22. J15>15 s: 591 (256: 591, GIỮ); phân biệt thật
  6 (256: 6, GIỮ) — không có case mới nào.
- J12>12 s: 729 (256: 729, GIỮ); phân biệt thật **25 (256: 25, GIỮ)** —
  không có case mới nào (case mới nhất vẫn 256-long #9→#10). P3 kiểm
  lại độc lập bằng script viết mới theo đúng luật r2p (J=max(12,3x+1),
  cap 25; J15=max(15,3x+1), cap 25; chuỗi decode lấy từ records ph1
  theo đúng `seq_of` của r2p257.py): **KHỚP r2p257 từng số** — pool 230
  file; J12>12 s: 729; phân biệt thật 25; J15>15 s: 591; phân biệt
  thật 6.
- Vọt >2×: 87 cặp toàn pool; mới đợt 257: 0 cặp. Không có cặp nào >3×
  mới.
- Drule: D12 trượt 3/1.398 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.398; D18 trượt 0/1.398; K5/K6/K7
  trượt 0/1.398 (kích hoạt nhanh-3× K6 88,3% / K7 81,5%). K8 trượt
  11/1.398 — 0 mới (mới nhất vẫn 255-b #1); K8 là luật yếu hơn, chỉ
  ghi nhận, không đổi verdict.

### §10.3 N11b 257 — +3 điểm mới, n 69 → 72

- long: decode-đầu 1.765 ms, loadPreClick 2,78 → KHÔNG eligible (tham
  chiếu).
- a: decode-đầu 1.948 ms, loadPreClick 0,98 → **TÍNH** (+1 điểm mới).
- b: decode-đầu 2.098 ms, loadPreClick 0,55 → **TÍNH** (+1 điểm mới).
- c: decode-đầu 2.358 ms, loadPreClick 1,59 → KHÔNG tính (> 1,2).
- d: decode-đầu 2.316 ms, loadPreClick 0,32 → **TÍNH** (+1 điểm mới).
- **n 69 → 72; median 2,473 → 2,413 s; mean 3,125 → 3,083 s; ĐẠT
  64/72.** Base list trong final258.py GIỮ NGUYÊN (n=72 — kiểm median
  2,413 / mean 3,083 KHỚP §10.3-257 trước khi chạy; 3 điểm mới a 1,948 /
  b 2,098 / d 2,316 đã nằm trong sorted list của final257). Lần đầu sau
  2 đợt 0 điểm (255, 256) lại có điểm mới — máy yên đưa loadPreClick
  xuống dưới ngưỡng 1,2 ở 3/5 pass.

### §10.4 Sampler v2 257 — KHÔNG CHẠY (early-rate 0/16 = 0,0% ≤ 15%)

- Early-rate long+a: long 0/10 + a 0/6 = **0/16 = 0,0% ≤ 15% → QUYẾT
  KHÔNG CHẠY** sampler v2 cho b/c/d (luật (f)-221). Watcher tính đúng
  và quyết đúng 09:04:22Z (log `early-rate257.log`: "QUYET: KHONG chay
  sampler v2 (<= 15%)"); KHÔNG có cờ `SAMPLER257-ON` (kiểm trực tiếp
  trên đĩa — file không tồn tại); 5 pass đều không ghi "sampler v2 BAT"
  trong log.
- **`concurrency257.py` CÓ trong kit 257** (compile OK, đã kiểm bằng
  `comm` 26/26 trước khi chạy, xem §0) — lỗi 255 không tái diễn; chỉ
  là early-rate không đủ ngưỡng nên sampler không được khởi động. **KHÔNG
  tự sửa luật sampler (f)-221.** Cả 5 pass đều không có file
  conc257-*.log nào (sampler không khởi động — n=0 mẫu).
- Decode 257 có **49 sự kiện decode** (ph1 34 + ph2 15), tất cả KHÔNG
  có số liệu sampler ("?" — sampler không chạy). Không có hệ số Pearson
  nào để báo cáo đợt này (n=0 mẫu có số liệu).
- **Chuỗi sampler BẬT đề xuất 1 → 0 (ĐỨT)** (251, 252 bật; 253/254/255
  đứt; 256 bật lại; 257 đứt). Parent quyết ở §14.2-257. Kit 258 giữ
  `concurrency258.py` + kiểm `comm` (xem §14).

### §10.5 Flush 257 — NHANH LẠI DO MÁY YÊN (0/34 ph1, 0/49 mọi pha)

- Flush ≥6 s ph1: long 0/9, a 0/5, b 0/5, c 0/5, d 0/5 → **0/34**
  (mọi pha 0/49). Flush chậm nhất đợt không còn ý nghĩa "chậm" — mọi
  decode đều dưới 6 s; decode đầu chậm nhất đợt chỉ 3.798 ms (smoke)
  / 2.358 ms (driver, pass c); decode ph1 chậm nhất 3.270 ms (long
  rebuild #6).
- Pool flush (208–257): lần đầu (cold) n=207 med 2.409 ms mean 3.125 ms
  max 17.898 ms; rebuild n=1.314 med 3.394 ms mean 4.304 ms max
  16.669 ms; re-decode ph2 n=202 med 1.998 ms mean 2.527 ms max
  11.486 ms; tất cả ph1 n=1.521 med 3.159 ms mean 4.144 ms max
  17.898 ms. flush/tổng decode: med 0,85 mean 0,84 (n=2.205).
- Tương quan: flush~load1mean r=+0,192; flush~cpumean r=+0,383 (n=2.205)
  — tương tự 256 (+0,184 / +0,379); tải CPU vẫn giải thích một phần
  flush chậm trong pool. Theo load1: [0,1) med 2.389 ms (n=356); [1,2)
  med 3.114 ms (n=283); [2,5) med 2.659 ms (n=953); [5,8) med 3.612 ms
  (n=530); [8,100) med 5.234 ms (n=83) — các số này từ
  flush-pool257-out.txt (pool 225 file).
- Lưu ý pool: flush-pool257.py đếm 225 file (256: 220 — +5 file JSON
  đợt 256 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235).

### §10.6 Clamp / playFalse 257 — 53 bước driver, 0 (i); 0 KHAC

- Theo pass (clamp-scan257, band (iii) [300,1,300,6] giữ từ 253; quy ước
  toàn-pass như 256): a 11 bước (Δ11), b 11 bước (Δ12), c 12 bước
  (Δ14), d 11 bước (Δ12), long 8 bước (Δ10), smoke 11 bước (Δ12).
  **Tổng driver 53 bước, Δ59; tổng cả smoke 64 bước, Δ71.** Probe KET
  LUAN Δs khớp clamp-scan Δs từng pass (playClamped toàn-pass: a 11 /
  b 12 / c 14 / d 12 / long 10 / smoke 12). Các bước dpc=+2 (một bước
  nhảy 2): b ph2 idx 4923; c ph2 idx 5156 + idx 5159; d ph1 idx 162;
  long ph1 idx 159 + ph2 idx 8291; smoke ph2 idx 2198 — Δ − bước khớp
  từng pass.
- Ph1-only (so sánh cùng phạm vi với (A)/J live): driver **27 bước,
  Δ29** (a 5/Δ5, b 6/Δ6, c 6/Δ6, d 5/Δ6, long 5/Δ6); smoke ph1 5 bước,
  Δ5. Analyze counters Δ playClamped ph1 khớp clamp-scan ph1 từng pass
  (long 6 / a 5 / b 6 / c 6 / d 6 / smoke 5).
- Phân loại 53 sự kiện driver: **53 mép trên (iii) + 0 KHAC + 0 mép
  dưới (i)**. Smoke: 11 (iii) + 0 KHAC. playFalse 0 mọi pass/pha;
  replay ph≤270,6 (sự kiện clamp): **driver 0**, smoke 0 → **0**.
- **Clamp (i) = 0 đợt thứ 7 liên tiếp** (chuỗi 1 lần/đợt ở 248/249/250
  đã đứt ở 251 và KHÔNG nối lại).

### §10.7 RMS=0 (A) / PFR 257 — 2 mẫu (pass c + pass d), 0 chuỗi — KHÔNG ĐẠT

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **0** mẫu, b **0**
  mẫu, c **1 mẫu [712]**, d **1 mẫu [648]**, smoke **0** mẫu; 0 chuỗi
  ≥3 ở mọi pass. Tiếng đầu: long idx 155, a idx 169, b idx 154, c idx
  169, d idx 162, smoke idx 200 (mẫu RMS=0 TRƯỚC tiếng đầu — nội dung
  chưa phát, không tính theo lệ (A)).
- Chi tiết sự kiện pass c (JSON gốc, ph1): idx 711 t=25.945,8 ms
  ctxT=16,341 tick=592 ph=290,533 rms=0,3211 → idx 712 t=27.507,6 ms
  ctxT=17,830 tick=594 ph=290,533 **rms=0** → idx 713 t=27.561,7 ms
  ctxT=17,891 tick=595 ph=290,533 rms=0,2067, playOk 28→29,
  holdLoopRestart 0→1, restart GIỮ 11 (âm thanh trở lại ngay). Analyze
  xác nhận: "(A) bat-ky-mau=1 [712]; (B) chuoi>=3=0".
- Chi tiết sự kiện pass d (JSON gốc, ph1): idx 647 t=25.836,0 ms
  ctxT=15,723 tick=541 ph=290,533 rms=0,3211 → idx 648 t=27.768,8 ms
  ctxT=16,832 tick=542 ph=290,533 **rms=0** → idx 649 t=27.984,2 ms
  ctxT=17,052 tick=543 ph=290,533 rms=0,3160, playOk 26→27,
  holdLoopRestart 0→1, restart GIỮ 16 (âm thanh trở lại ngay). Analyze
  xác nhận: "(A) bat-ky-mau=1 [648]; (B) chuoi>=3=0".
- **KHÔNG ĐẠT — đề xuất chuỗi (A) GIỮ 0 (đã 0 sau 256).** Parent quyết
  ở §14.2-257. Cơ chế xem §13.1: 2 sự kiện đơn lẻ, khoang đói tick
  1,56 s / 1,93 s — KHÔNG phải chữ ký disconnect 254.
- PFR: 0 record pfr cả 6 pass → **0/315** (lũy kế 309 + 6). **Lệ PFR
  pha-1-only GIỮ.**

### §10.8 Re-decode / demux 257

- Re-decode [270,300]: long **+215 ms CHẬM HƠN** (lần 1 decode 1.765 ms
  / flush 1.393 ms vs lần 2 decode 1.980 ms / flush 1.472 ms); a −3 ms
  (1.948 → 1.945); b −600 ms (2.098 → 1.498); c −833 ms (2.358 →
  1.525); d −741 ms (2.316 → 1.575); smoke −1.809 ms NHANH HƠN (3.798
  → 1.989; không tính vào 5 pass chính — smoke đo 40 s). **4/5 nhanh
  hơn; lũy kế 145/190 → 149/195.** long chậm hơn lần đầu sau đợt 256
  nhanh hơn (−1.870 ms); a nhanh hơn lần thứ 4 liên tiếp; b nhanh hơn
  lần thứ 2 liên tiếp; c nhanh hơn lần thứ 2 liên tiếp; d nhanh hơn
  lần đầu sau 1 đợt chậm (256: +727 ms).
- Demux >900 ms — 0 sự kiện mới trong JSON 257 (max driver 633 ms ở
  pass c; max smoke ph2 433 ms — đều dưới 900 ms). **Pool demux>900 ms
  driver: GIỮ 70** (chỉ tính driver; smoke ngoài pool theo thiết kế từ
  đầu).

### §10.9 Drift S2 257 — CẢI THIỆN MẠNH (71 / 554 / 552), ĐỀ XUẤT CHUỖI 0 → 1

- Cụm: long 18, a 6, b 12, c 19, d 16 → **71** (256: 128, −57).
- Over-bar thô: long 142, a 28, b 94, c 203, d 87 → **554** (256:
  964, −410).
- Kept/lọc: long 142, a 28, b 93, c 203, d 86 → **552** (256: 947,
  −395; bộ lọc bỏ 2: long −0, a −0, b −1, c −0, d −1; tổng mẫu bị lọc
  lag 51: long 15, a 8, b 11, c 7, d 10).
- **Bộ ba trên tính lại độc lập bằng python theo đúng luật dive
  (wrapDrift, lag-filter) trên JSON gốc — KHỚP số dive từng pass**
  (cụm = số CUM trong dive log; kept = `nOverBar` trong clusters JSON;
  thô = over-bar trước khi lọc lag). "S2 kept" trong dive log (số mẫu
  sau lọc S2: long 7.905 / a 4.585 / b 4.521 / c 4.744 / d 4.822) là
  số KHÁC — tổng mẫu phân tích, không phải số over-bar sau lọc; đã
  đối chiếu rõ để 258 không dùng nhầm (bài học từ lúc P3-256 suýt ghi
  nhầm số kept của dive log vào bộ ba drift).
- THO med/p90/max (probe KET LUAN, LOC-S2): long 0,115/0,322/0,585
  (lag 15); a 0,122/0,267/0,730 (lag 6); b 0,122/0,322/1,530 (lag 12);
  c 0,141/0,352/0,796 (lag 4); d 0,130/0,333/0,926 (lag 10); smoke
  0,144/0,333/0,670 (lag 5).
- THO med/p90/max (analyze): long FROZEN 0,130/0,381/0,585, MOVING
  0,081/0,159/0,511; a FROZEN 0,137/0,333/0,559, MOVING 0,104/0,181/
  0,730; b FROZEN 0,141/0,400/1,419, MOVING 0,093/0,163/1,530; c
  FROZEN 0,156/0,433/0,796, MOVING 0,107/0,193/0,570; d FROZEN
  0,141/0,396/0,563, MOVING 0,096/0,167/0,863; smoke FROZEN 0,167/
  0,415/0,670, MOVING 0,119/0,193/0,426.
- Sample interval max: long 555,7 ms, a 520,9 ms, b **1.726,7 ms**, c
  **1.561,8 ms**, d **1.932,8 ms**; n>100 ms: long 38, a 22, b 22, c 29,
  d 28; smoke max 426,3 ms, n>100 ms 16.
- TICK DROUGHT: a n=1.529, b n=1.517, c n=1.754, d n=1.752, long
  n=2.807, smoke n=558; **drought ctxT ≥300 ms: 0 khoang mọi pass;
  ≥100 ms ctxT: 0** — schedule-ahead không bị drought đe dọa theo đúng
  định nghĩa của metric (xem §13.1 về hạn chế: metric này không đo
  khoang đói recorder).
- Drift CẢI THIỆN MẠNH sau 2 đợt tệ dần (252: 111/633/624 → 253:
  68/436/431 → 254: 39/236/235 → 255: 102/684/675 → 256: 128/964/947 →
  257: **71/554/552**). **Nguyên nhân dẫn đầu: máy yên** — load1 trong
  lúc đo 0,32–4,05 (256: 1,4–8,8); decode đầu nhanh gần gấp đôi; FROZEN
  med giảm 0,23–0,36 → 0,13–0,17 (d 0,141, smoke 0,167). Drift và (A)
  độc lập lần nữa: drift cải thiện mạnh trong khi (A) vẫn 2 mẫu (256
  thì ngược lại: drift tệ hơn trong khi (A) cũng 2 mẫu). J live vẫn 0
  trượt. Đề xuất: chuỗi cải thiện drift **0 → 1** (lần cải thiện đầu
  sau khi đứt ở 255–256). Parent quyết ở §14.2-257.

## §11. Đối chiếu P3↔P4 đợt 256 — ĐÃ ĐẾM LẠI ĐỘC LẬP 17/17 (nợ §11-256)

- **P4-256 ĐÃ NỘP** (`docs/PHASE9_ROUND256_P4_LIMITS.md`, 24.098 B, md5
  `287aecacb4f414ea1688e5c6b20b15a1`, nộp 07:59Z 08/12) nhưng **P4-256
  §3 nói rõ KHÔNG đối chiếu lại 17 mục của P3** ("ngoài brief 256; chỉ
  ghi nhận từ LIMITS P3") — nên đối chiếu 17/17 P3↔P4 đợt 256 không làm
  được trọn vẹn từ LIMITS P4.
- P4-256 chỉ ghi 1 mục trong 17: **(A) = "0 mẫu, chuỗi 1 → 2" — SAI**
  (đúng: 2 mẫu [578,579], chuỗi 1 → 0); parent đã đính chính ở
  (k)-256. Đây là mục đối chiếu quan trọng nhất và P4 ghi sai.
- **P3-257 đếm lại độc lập 17/17 mục §11-256 từ JSON gốc 256 bằng kit
  256** (pf256.py, clamp-scan256.py, final256.py + python đọc trực tiếp
  countersEnd/recCount/pfr trên JSON gốc; chạy lại 09:28–09:31Z 08/12)
  — **KHỚP P3-256 §11 TỪNG SỐ:**
  - Records driver (len(records)): a 4.699 / b 4.835 / c 4.745 / d 4.715 /
    long 5.540 → **driver 24.534**; smoke 2.427; tổng 26.961. (recCount
    trong JSON nhỏ hơn len(records) 1 mỗi pass: a 4.698 / b 4.834 / c
    4.744 / d 4.714 / smoke 2.426; **riêng long recCount 5.538 vs
    len(records) 5.540 — chênh 2, MỚI so với 255**; số headline dùng
    len(records) như 255.)
  - playOk Δ toàn-pass (countersEnd.playOk): driver **1.381** (a 244 /
    b 252 / c 258 / d 250 / long 377) / smoke **142**.
  - playOk Δ pha-1-only (Δ counters trên records ph1, theo pf256):
    driver **971** (a 164 / b 169 / c 174 / d 166 / long 298) / smoke
    **63**.
  - loopAhead: Scheduled driver 1.843 (a 340 / b 336 / c 335 / d 339 /
    long 493) / smoke 193; Adopted driver **463** (a 96 / b 84 / c 78 /
    d 89 / long 116) / smoke 51; holdLoopRestart driver 0 / smoke 0.
  - Clamp (iii) [300,1,300,6]: driver 25 bước, Δ30 (a 5/Δ5, b 5/Δ8,
    c 5/Δ6, d 7/Δ8, long 3/Δ3); smoke 2 bước, Δ2; KHAC 0; (i) 0 (đếm
    lại: 27 dòng MEP-TREN-300.x(iii), 0 dòng MEP-DUOI/KHAC).
  - RMS=0 (A) pha 1: long 0, a 0, b 0, c 2 [578, 579], d 0, smoke 0 →
    **2**; playFalse 0 mọi pass/pha; PFR 0/309 (0 record pfr cả 6 pass).
  - Kiểm chéo thêm (không thuộc 17 mục): N11b n=69, median 2,473,
    mean 3,125, DAT 61/69, 0 điểm mới (KHỚP §10.3-256); flush ph1
    20/43 (KHỚP §10.5-256); demux 4 sự kiện mới toàn pass long
    (KHỚP §10.8-256).
- Các điểm P4-256 ghi độc lập KHỚP P3-256: `reverseAudio.ts` md5
  `3130b485…`, `reverseAudioWiring.ts` md5 `af64718c…`, bundle cuối md5
  `5f134995…`, P4-AB 27 ✓ (FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0; NOFIX
  loop1 pc=1 po=1 hlr=0 pf=1 hbr=1 — cùng chữ ký AB-NOFIX của P3),
  N2a 55/56 ×3 HOLD UNMET lần 58, A/B 75/75 slot KHỚP bit-for-bit.
- **Kết luận: nợ đối chiếu 17/17 từ §11-256 ĐÃ ĐÓNG ở phía P3** (đếm lại
  khớp 17/17). Phía P4 chỉ có 1 mục và mục đó sai (đã được parent đính
  chính ở (k)-256). Không còn mục nào chờ P4-257 đếm lại — nhưng P4-257
  vẫn cần ghi nhận (A) 257 đúng (2 mẫu c/d) khi đối chiếu đợt này.

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 257: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 257: smoke 257 đo trên 1 bundle duy nhất (CRvYlVlt cả hai
  đầu) nên KHÔNG gặp vấn đề này — các số smoke 257 đồng nhất nội bộ;
  smoke 257 vẫn ngoài pool driver theo thiết kế (như mọi đợt).

## §13. (A) 257 + cửa DECODE S1/D1 257 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 257 — marker KHÔNG SỚM, RMS=0 (A) 2 mẫu đơn lẻ: khoang đói tick, KHÔNG phải disconnect; tải NHẸ nhưng vẫn đói

- Marker DECODE đầu (smoke S1 retry) 08:50:56Z = +15m05s sau mở đợt,
  SAU mốc 10 phút (08:45:51Z) 5m05s — KHÔNG SỚM. Cửa 257: S1
  [08:50:56Z, 08:53:53Z] (smoke retry exit=0), G1 15 s [08:53:53Z,
  08:54:08Z], D1 [08:54:08Z, 09:19:34Z] (5/5 OK att1). **Chú ý:** cửa
  ước tính ban đầu (S1 ~08:48:06–08:51:11Z, D1 ~08:51:27Z–09:20:21Z)
  LỆCH do sự cố W1 attempt1 của T4 đẩy smoke thật muộn ~3 phút và D1
  muộn ~3–7 phút — cửa thật trên đây lấy bằng marker thật trên đĩa,
  không theo giờ ước tính (theo bổ sung giữa đợt ở 256).
- RMS=0 (A) 2 mẫu đơn lẻ [c 712, d 648], 0 chuỗi ≥3 (xem §10.7) → (A)
  KHÔNG ĐẠT; đề xuất chuỗi (A) GIỮ 0 (đã 0 sau 256). Parent quyết ở
  §14.2-257.
- **Cơ chế sự kiện pass c (kiểm trực tiếp trên JSON gốc):**
  - idx 711 t=25.945,8 ms ctxT=16,341 tick=592 ph=290,533 rms=0,3211
    → idx 712 t=27.507,6 ms ctxT=17,830 tick=594 ph=290,533 rms=0 →
    idx 713 t=27.561,7 ms ctxT=17,891 tick=595 ph=290,533 rms=0,2067
    (playOk 28→29, holdLoopRestart 0→1, restart GIỮ 11).
  - 1 sự kiện đơn lẻ: khoang đói tick 1,561,8 ms (t nhảy 25.945,8 →
    27.507,6 ms; sample interval max 1.561,8 ms ở pass c), playhead
    đóng băng ở ph 290,533, ctxT nhảy +1,489 s, holdMaxSec nhảy
    1,860 → 2,020 → 2,249 s, rồi âm thanh trở lại ngay mẫu sau (playOk
    +1, holdLoopRestart +1 — KHÔNG restart như 256).
  - Wall time sự kiện ~09:10:44Z (tính từ revClickT 09:10:26Z + t
    27,5 s); load1 quanh đó 2,82–3,23, cpuBusy% 62–85%.
- **Cơ chế sự kiện pass d (kiểm trực tiếp trên JSON gốc):**
  - idx 647 t=25.836,0 ms ctxT=15,723 tick=541 ph=290,533 rms=0,3211
    → idx 648 t=27.768,8 ms ctxT=16,832 tick=542 ph=290,533 rms=0 →
    idx 649 t=27.984,2 ms ctxT=17,052 tick=543 ph=290,533 rms=0,3160
    (playOk 26→27, holdLoopRestart 0→1, restart GIỮ 16).
  - 1 sự kiện đơn lẻ: khoang đói tick 1.932,8 ms (sample interval max
    1.932,8 ms ở pass d — lớn nhất đợt), playhead đóng băng ở ph
    290,533, ctxT nhảy +1,109 s, rồi âm thanh trở lại ngay mẫu sau.
  - Wall time sự kiện ~09:16:10Z; load1 quanh đó **0,36** (rất nhẹ),
    cpuBusy% 51–94%.
- **Đối chứng pass b — khoang đói KHÔNG thành RMS=0 (kiểm trực tiếp
  trên JSON gốc):**
  - idx 353 t=18.303,8 ms ctxT=9,581 tick=302 ph=295,300 rms=0,3168
    → idx 354 t=20.030,5 ms ctxT=11,082 tick=303 ph=295,267
    rms=0,3154 → idx 355 t=20.039,8 ms ctxT=11,088 ph=295,267
    rms=0,3157.
  - Khoang đói 1.726,7 ms (lớn thứ 2 đợt) nhưng playhead VẪN TIẾN
    (ph 295,300 → 295,267), ctxT nhảy +1,501 s, restart xảy ra TRONG
    khoang (playOk 16→17, restart 9→10) và mẫu sau khoang có rms bình
    thường (0,3154) — **0 mẫu RMS=0**. Wall time ~09:05:42Z; load1
    quanh đó 0,54–0,58.
  - **Điểm phân biệt:** ở c/d, playhead ĐÓNG BĂNG ở ph 290,533 trong
    khoang đói → recorder tỉnh dậy đọc rms=0 (1 mẫu); ở b, playhead
    vẫn tiến trong khoang → recorder tỉnh dậy đọc rms bình thường.
    Playhead đóng băng là điều kiện để khoang đói thành mẫu RMS=0.
    Cả 2 sự kiện 257 đều ở cùng ph 290,533 và cùng khoảng t ~25,8–
    27,8 s (tính từ page load; ~18 s sau click, ~13,6–14,1 s sau tiếng
    đầu theo wall, ~9,9 s theo đồng hồ audio: ph 300,43 → 290,53) —
    cùng một vùng hold; 256 cũng đóng băng ở ph 290,333 (cùng vùng,
    lệch 0,2 s).
- **KHÔNG phải chữ ký disconnect 254:** không playFalse, không segment
  cũ bị disconnect; fix bỏ `setTimeout` trong `playSegmentAt` vẫn tại
  chỗ — md5 `reverseAudio.ts` `3130b485e875bfe2b644b21933a91657` (đúng
  post-fix 255, kiểm 09:33Z); unit G/H PASS trên code hiện tại (suite
  148/148, xem §0). Nội dung audio gốc LOẠI TRỪ từ 254 vẫn đứng (ffmpeg:
  mean −9,9 dB mọi cửa sổ quanh các điểm lặng cũ).
- **Nguyên nhân dẫn đầu — CẬP NHẬT so với 256:** tải hệ thống KHÔNG còn
  là lời giải thích đủ. Khoang đói 257 xảy ra ở load1 **0,36** (d),
  0,54–0,58 (b), 2,82–3,23 (c) — nhẹ hơn hẳn 256 (pass c load1
  4,40→6,25). Nhưng cpuBusy% vọt 85–94% quanh các sự kiện (Chrome tự
  bận, không phải hệ thống bận) — nghiêng về **Chrome main-thread
  scheduling (GC / renderer work)** hơn là tải hệ thống. Tải hệ thống
  vẫn là yếu tố góp phần (256 nặng thì khoang 1,95 s; 257 nhẹ thì khoang
  1,56–1,93 s vẫn xuất hiện), KHÔNG phải nguyên nhân duy nhất. Theo dõi
  ở 258: nếu khoang đói vẫn xuất hiện ở máy yên, cần đo sâu hơn về GC/
  main-thread (ví dụ: bật Chrome tracing quanh slot (A)).
- **Hạn chế của metric drought (ghi rõ để 258 không hiểu nhầm — bài học
  §13.1-256 vẫn đứng):** analyze báo "drought ctxT >= 300 ms: 0
  khoang" ở MỌI pass — nhưng raw records có ctxT nhảy 16,341→17,830
  (+1,489 s) giữa idx 711→712 ở pass c và 15,723→16,832 (+1,109 s) ở
  pass d. Lý do: drought classifier chỉ đếm khoang mà counter `tick`
  của player KHÔNG tăng (dtick==0); khoang này có **dtick=+2 (c:
  tick 592→594) / +1 (d: 541→542; b: 302→303)** — audio thread vẫn tick
  trong khi main-thread recorder đói — nên không được đếm. **Đây KHÔNG
  phải bug của script — metric đo player-tick đứng, không đo recorder
  đói.** Khoang đói recorder thấy được ở sample interval stats (max
  1.932,8 ms; 28–29 khoang >100 ms ở pass c/d ph1) và ở ctxT jump giữa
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

### §13.2 Quét DECODE cửa S1/G1/D1 257 (P3-257 làm, 09:21:27Z —
quét đồng thời, 377.491 file: toàn hidden_files + repo-1 trừ
node_modules/.git; kết quả lưu `round257-p3/decode-scan257-out.txt`)

- **ABORTED [08:48:21Z, 08:49:35Z]: 7 file — P3 5 file + T4 2 file.**
  P3: driver-257-nohup.out (birth 08:48:21Z, mtime 08:54:08Z),
  early-rate257.log (birth 08:48:21Z, mtime 09:04:22Z), driver-257.log
  (birth 08:48:21Z, mtime 09:19:34Z), early-rate-watcher257-nohup.out
  (birth+mtime 08:48:21Z), orchestrator257.log (birth 08:48:06Z, mtime
  08:48:21Z). T4: `round257-t4/run-webkit-t4-attempt1-f881ee35.log`
  (birth 08:47:17Z, mtime 08:48:43Z) + `preview-b-f3-flip-webkit-
  t4-attempt1-f881ee35.json` (birth 08:47:35Z, mtime 08:48:42Z).
- **S1 [08:50:56Z, 08:53:53Z]: 12 file — P3 2 file (phép đo của chính
  mình) + 10 file ngoài P3: T4 9 file + P1 1 file.**
  P3: smoke JSON (birth 08:52:53Z), smoke log (birth 08:48:06Z, mtime
  08:53:53Z). T4: `round257-t4/analyze-t4-attempt1-f881ee35-skiplatest.
  txt` (08:50:59Z), `-lag5.txt` (08:51:14Z), `-tickcost.txt`
  (08:51:15Z), `-wallbands.txt` (08:51:16Z), `-perpass.txt`
  (08:51:16→17Z), `-c2coverage.txt` (08:51:17→18Z), `-p1p3p7.txt`
  (08:51:18Z), `-stall.txt` (08:51:18Z), `coverage-check-attempt1-
  f881ee35.txt` (08:51:18Z). P1: `round257-p1/wait-decode257b.sh`
  (birth 08:51:16Z).
- **G1 [08:53:53Z, 08:54:08Z]: 4 file — toàn P3.** P3 (phép đo của
  chính mình): probe long log (birth 08:54:08Z, mtime 08:59:07Z),
  smoke log (mtime 08:53:53Z ở biên), driver-257-nohup.out (mtime
  08:54:08Z), orchestrator257-recovery.log (birth 08:49:46Z, mtime
  08:54:08Z). **0 F** (tiền lệ 254/255).
- **D1 [08:54:08Z, 09:19:34Z]: 14 file — toàn P3.** P3 (phép đo của
  chính mình): 5 JSON driver, 5 probe log, driver-257-nohup.out,
  early-rate257.log, driver-257.log, orchestrator257-recovery.log.
  **0 F ngoài P3.**
- **Đề xuất DECODE 257 (parent phán): 99 → 101 (2 F: F-257-T4-1,
  F-257-P1-1 — 1 F mỗi nhóm, tiền lệ 255).** Lưu ý: cửa ABORTED cũng
  có 2 file T4 nhưng không đổi tổng F (T4 đã có 1 F từ S1); P3 KHÔNG
  gán số F — parent/T10 phán.
- **repo-1: 0 file đổi trong S1/D1** (mtime-scan toàn repo-1 trừ
  dist/node_modules: 0; dist/: 0 file đổi — bundle giữ nguyên
  CRvYlVlt trong cả hai cửa).
- **W1: P3 kiểm gate CLEAR trước mọi lần ghi repo-1/hidden_files
  trong đợt** (6 marker, xem §0). P3-257 KHÔNG quét W1 (thuộc T4) —
  chỉ ghi nhận cửa DECODE của mình + cửa ABORTED (marker đặt rồi kill,
  không probe nào chạy). W1 attempt1 08:47:15Z là của T4.
- Ghi chú: lần smoke 1 chết do W1 (không như 256) — S1 đo thật là lần
  chạy retry [08:50:56Z, 08:53:53Z], exit=0; lần attempt 1 08:48:06Z
  exit=3 (W1 present), không tính vào S1.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round257-p3/` (probe/driver — bản thân phép đo) +
  file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (08:42–08:45Z);
  phân tích 257 chạy SAU D1 (09:26:03Z); LIMITS viết sau khi quét
  DECODE (09:36Z, gate CLEAR).
- **P3 KHÔNG gán số F — parent/T10 phán** (tiền lệ các đợt trước).

## §14. Kit 257 + batch/stage

- Copy kit 256→257 bằng sed; 7 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check (xem §0). Poll interval probe: 257 ms (sed-drift
  theo số đợt; nhất quán nội bộ).
- **ĐÃ SỬA — kiểm kit bằng `comm` TRƯỚC khi chạy (bài học §10.4-255):**
  P3-257 kiểm `comm` 26/26 KHỚP HOÀN TOÀN trước khi chạy (không có
  reboot giữa đợt nên không cần kiểm lại sau reboot).
  `concurrency257.py` có mặt — sampler v2 KHÔNG CHẠY do early-rate
  0/16 ≤ 15% (xem §10.4), không phải do lỗi kit. Thủ tục này giữ
  nguyên cho 258.
- **LỖI MÔI TRƯỜNG — chromium-1255 mất:** probe 257 dùng chromium-1254
  (Chrome for Testing 158.0.8127.18). Kit 258 cần kiểm lại đường dẫn
  Chrome TRƯỚC khi chạy smoke (cache playwright có thể đổi sau
  reboot/dọn cache).
- **LỖI THỦ TỤC — BOOT_NUM:** đợt 257 chạy smoke + driver KÈM
  `BOOT_NUM=221`: **6/6 JSON có `boot.num = 221`** (bootId `f881ee35-…`,
  btime 1796715626) — không lặp lại lỗi 252.
- **LỖI THỦ TỤC — clamp-scan:** `clamp-scan257.py` đã có trong
  `run-analysis257.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan257-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **Nợ 258:** (1) base N11b trong final258.py GIỮ NGUYÊN n=72 (3 điểm
  mới a 1,948 / b 2,098 / d 2,316 — kiểm median 2,413 / mean 3,083
  KHỚP §10.3-257 trước khi chạy); (2) kiểm kit bằng `comm` trước khi
  chạy (đã làm ở 257 — giữ thủ tục); (3) kiểm đường dẫn Chrome trước
  smoke (bài học chromium-1255); (4) đối chiếu P4 17/17 mục đợt 257
  khi P4-257 nộp (nợ mới — P3-257 đã ghi số của mình ở §1/§10 để
  đối chiếu sau, không phán thay); (5) (A) 2 mẫu ở 257 — theo dõi ở
  258: nếu (A) về 0 thì chuỗi khởi động lại từ 0→1 (không nối chuỗi
  cũ); khi đọc "drought 0 khoang", đối chiếu thêm sample-interval max
  + ctxT jump (bài học §13.1); (6) drift cải thiện ở 257 — theo dõi
  có nối chuỗi không; (7) KHÔNG tự sửa luật sampler (f)-221; (8)
  sampler v2 KHÔNG chạy ở 257 — kit 258 giữ `concurrency258.py` +
  kiểm `comm`; (9) khi tính lại bộ ba drift, dùng đúng luật dive (thô
  = over-bar trước lọc lag; kept = `nOverBar` trong clusters JSON;
  KHÔNG dùng "S2 kept" của dive log làm số lọc — xem §10.9); (10)
  T2-257 phán (m) #221 FINAL + ENOSPC #220/#221 + Replay #221;
  T5-257 phán Replay #220 FULL + (m) #221; T56-257 xác nhận POSTBOOT
  #221 FINAL + STALE; T01-257 GAP §184; oversize 6,4 MB chưa quyết;
  DR vẫn TẮT; backfill claimed bị revert; TTS 39 cấm kiểm lại;
  ci-security.yml vẫn 403 chờ user; OUTAGE scheduler 8.406 s đợt 179
  nguyên nhân chưa xác định (host-side).
- **Batch P3-257 (4 file dưới repo-1 — 4 mới + 0 sửa):**
  - `docs/PHASE9_ROUND257_P3_LIMITS.md` (LIMITS này — MỚI) + `.done`
    (0 B — MỚI)
  - `benchmarks/reverse257/audio-probe-257.mjs` (probe kit 257 — MỚI;
    đã sửa đường dẫn chromium-1254, pollStepMs 257)
  - `apps/web/src/lib/reverseAudio257P3.test.ts` (suite test 257, 9/9
    PASS — MỚI)
  - KHÔNG đưa vào batch: `reverseAudio.ts` (KHÔNG ĐỔI so với 256 —
    md5 `3130b485e875bfe2b644b21933a91657` giữ nguyên),
    `reverseAudioWiring.ts` (KHÔNG ĐỔI so với 254 — md5
    `af64718cf2e1b63fa6cc56ae701da7f0` giữ nguyên),
    `benchmarks/reverse256/audio-probe-256.mjs` (KHÔNG ĐỔI).
- **Stage:** paths NUL-delimited có trailing NUL tại
  `~/workspace/repo-1-push/paths-loop/phase9-round257-p3.txt` (4 entry
  text, dưới repo-1, không binary, không entry hidden_files, không
  đường dẫn tuyệt đối, tôn trọng 40 mục loại trừ đứng — kiểm theo mẫu
  phase9-round256-p3.txt).
- **Đợt 257 r257 (P3): P3 chỉ báo số của mình:** P3-257 đóng góp 4 file /
  4 entry / 4 đường dẫn (4 file mới + 0 file sửa). Số tổng đợt 257 do
  T10 tổng hợp ở §14.2-257.
- **Chờ push (cộng dồn sau 256, parent-256): 204–256 = 663 batch / 2.979
  entry / 2.796 đường dẫn / 2.752 file mới** + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
  P3-257 thêm 4 file (4 mới) vào hàng chờ (chưa tính vào tổng trên
  cho tới khi T10-257 cộng).
- **Boot #221 vẫn sống cuối đợt** (btime 1796715626, boot_id `f881ee35-…`,
  kiểm 09:36Z) — không có reboot trong đợt 257.
- **Nộp đủ 3 cờ trước hạn nộp sớm ~10:35:51Z:** LIMITS + `.done` + paths
  (xem báo cáo cuối cho parent).
