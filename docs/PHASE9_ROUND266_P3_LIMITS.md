# PHASE9_ROUND266_P3_LIMITS.md — P3-266 (DECODE / (A) / sampler v2 / drift / N11b / J live / J15 / re-decode / PFR / clamp / demux / flush)

## §0. Nền — đợt 266 mở 11:35:51Z 09/12/2026 (18:35:51 +07); hạn cứng 14:35:51Z

- **Boot:** đợt mở trên **#239** (btime 1796809845 = 09:50:45Z, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c`, kiểm trực tiếp 11:38:52Z). **REBOOT #59 (#239→#240) xảy ra TRONG đợt, TRONG cửa D1a, 11:53:52Z** (btime #240 1796817232, boot_id `09416c60-d2ad-48d9-bf85-4e96d0104f2d`); boot lúc viết LIMITS vẫn **#240** (kiểm 13:21:24Z). Câu "KHÔNG có reboot trong đợt" là SAI ở đợt này — reboot #59 cắt driver D1a sau long OK att1 (xem §14).
- **Không có `round-in-progress.md`** (không có đợt main-chat đang chạy).
- **Kit 266** dựng từ round265-p3 bằng `sed 265→266` blanket (27 file); `comm` xác nhận 21/27 byte-identical với phép biến đổi, đúng 6 diff có chủ đích = các trap fix: (1) `range(208, 267)` ở drule/final; (2) flush-pool tuple thêm 265; (3) r2p glob thêm round265; (4) final266.py base N11b n=86 (thêm 2.196 + 2.567; kiểm n=86, median 2.369, mean 2.993, ĐẠT 78/86, khớp §10.3-265); (5) marker đặt thêm tại `$R1/DECODE-MEASURING` theo brief parent (xem dưới); (6) DECODE-scan WINDOWS epochs sửa tay sau driver (xem §13.2 — đã sửa LẦN 2 sau scan-1). `py_compile` OK, `bash -n` OK, `node --check` OK.
- **Marker DECODE-MEASURING đặt ở CẢ HAI đường** `$R1/DECODE-MEASURING` và `hidden_files/DECODE-MEASURING` (run-all266.sh thêm `MARKER_R1`, touch/remove ở trap + normal exit; run-smoke266.sh touch/remove cả hai đường literal) để gate nào kiểm đường nào cũng thấy. `check-gate266.sh` kiểm 6 marker gồm `$R1/DECODE-MEASURING` (đúng đường; bẫy 265 là đường `$R1/hidden_files/DECODE-MEASURING` sai).
- **File repo tạo trước S1:** `benchmarks/reverse266/audio-probe-266.mjs` (0× "265", chromium-1254, pollStepMs 266, `mn=255` ×2 byte-init giữ nguyên, `node --check` OK) và `apps/web/src/lib/reverseAudio266P3.test.ts` (0× "265"). `reverseAudio.ts` md5 `3130b485…` (sau fix 255), `reverseAudioWiring.ts` md5 `af64718c…` (không đổi từ 254).
- **Build 11:41:39–11:42:31Z:** `npm run build` trong `apps/web` exit=0, tsc 0 lỗi, vite ~9 s. **Bundle KHÔNG ĐỔI:** `index-BxpVwgFl.js` md5 `d02b0425fcdd21253de025f71e6c4e8c` (giống 264/265) dù 9 file nguồn mới hơn dist build 265 (stabilizePreview.ts, preview.tsx, plugin-api 5 file… — thay đổi của P1-265 không đổi hash bundle web; P4-265 cũng xác nhận).
- **Suite 11:42:39–11:44:48Z: 148/148 PASS, 0 bad** (18 file; reverseAudio266P3 9/9). **AB-NOFIX 11:44:55Z: PASS** — pre-fix tái hiện đúng hit 241 (loop 1 pf+1, hbr+1, po+1, pc+1, hlr+0; loop 2 pc+0, hlr+1, pf+0; segOffset=30040, outsideBy=67).
- **Watcher P3:** kiếp 1 pid 463943 start 11:45:03Z, chết theo reboot #59 (không cần kill); kiếp 2 pid 4052 restart 11:56:34Z sau reboot, log APPEND (2 khối (re)start đã kiểm). Lúc 13:21Z pid 4052 KHÔNG còn chạy; không tìm thấy log riêng của watcher trong kit để xác định lý do dừng — khả năng thoát khi marker CLEAR ở GO 12:30:44Z theo thiết kế, KHÔNG xác minh được, ghi nhận caveat (§14). KHÔNG dùng `pkill -f` (luật §13.2-265).

## §1. Verdict — đề xuất parent quyết ở §14.2-266 (P3 đo, parent phán FINAL)

| Hạng mục | Neo 265 (parent §14.2-265) | Đo mới 266 | Đề xuất |
|---|---|---|---|
| (A) RMS=0 | ĐẠT, chuỗi 1→2 | **0 mẫu RMS=0 mọi pass** (long/a/b/c/d/smoke, ph1, sau first sound; 0 chuỗi ≥3) | **ĐẠT, chuỗi 2→3** |
| Sampler v2 | KHÔNG CHẠY (0/14), BẬT 1→0 GÃY | early-rate long+a **10/17 = 58,8% > 15%**; `SAMPLER266-ON` 12:11:51Z; conc b/c/d 48 mẫu mỗi log | **CHẠY, chuỗi BẬT 0→1** |
| Drift S2 | CẢI THIỆN 85/552/549, chuỗi 0→1 | **98/570/558** (clusters/raw/kept) — TỆ HƠN cả 3 số | **GÃY, chuỗi 1→0** |
| N11b | n 84→86, median 2.369, mean 2.993, ĐẠT 78/86 | **0 điểm mới — n GIỮ 86**, median 2.369, mean 2.993, ĐẠT 78/86 GIỮ | **GIỮ 86** |
| J live ph1 | 27/27 | **30/30, 0 trượt** | **30/30** |
| J15 | 0/1.637, biên 0,318 s (lần 30) | **0/1.667, biên 0,318 s KHÔNG ĐỔI (lần thứ 31)** | **0/1.667** |
| Clamp (i) | (i)=1, chuỗi 0-(i) 1→0 GÃY | driver 18 bước Δ22 — **toàn (iii), (i)=0** | **chuỗi 0-(i) 0→1** |
| Re-decode [270,300] | 177/235 | **4/5 nhanh hơn → 181/240** | **181/240** |
| PFR | 0/363 | **0/369** (363+6); luật ph1-only giữ nguyên | **0/369** |
| Demux >900 ms | pool GIỮ 79 | **6 sự kiện mới → pool 79→85** | **85** |
| Flush ≥6 s | ph1 0/32, mọi pha 0/48 (tốt nhất từ trước) | **ph1 18/35, mọi pha 28/55 — TỆ HƠN NHIỀU** | **18/35, 28/55** |
| DECODE | 134→137 (2 F quét + 1 F ghi tay T9) | S1: T01 1; G1: 0 F; D1a: T4 1; D1b: 0; **P4 0 F** (sau hiệu chỉnh cửa, §13.2); repo-1: 0 file mọi cửa | **137→139 (2 F: T01 qua S1, T4 qua D1a)** |

- **S1 mở 11:45:10Z** (smoke start; SỚM 1m18s so mốc dự kiến 11:46:28Z trong brief — P3 làm nhanh: build 52 s + suite 2m09s + ab-nofix 5 s). **GO 12:30:44Z, 5/5 OK att1** (long rerun + a/b/c/d). Chi tiết cửa xem §13.2.
- **Tranh chấp S1 (§13.3, parent/T10 phán):** T01/T2/T56 ghi "S1 mở 11:49:20Z" theo birth của file marker; P3 quét theo định nghĩa đứng (S1 = cửa smoke [11:45:10Z, 11:48:18Z], bằng chứng smoke log + JSON) thì file nháp của T01 (birth+mtime 11:47:34Z) NẰM TRONG S1 → đề xuất F-266-T01-1. Trình bày cả hai phía ở §13.3.

## §10.1. (A) — ĐẠT, 0 mẫu RMS=0 mọi pass

- First-sound idx: long 285, a 218, b 242, c 249, d 207, smoke 184. Sau first sound: 0 mẫu RMS=0 ở mọi pass (long/a/b/c/d/smoke, ph1); 0 chuỗi ≥3 mẫu 0 liên tiếp. **(A) ĐẠT.**
- playFalse ph1 = 0 mọi pass. playFalse ph2: b = 4 (mới — idx 395/397/419/421, ph ~300,2–300,37, gần cuối clip; ph2-only nên KHÔNG ảnh hưởng (A)/PFR; ghi nhận quan sát mới, §10.9).
- Khoảng mẫu (sample interval): long median 20,3 ms max 1.598,6 n>100 ms 379; a 17,9/624,7/100; b 18,3/744,8/104; c 18,5/925,4/110; d 18,6/1.040,4/95; smoke 17,0/554,5/27. Máy bận hơn hẳn 265 (load1 long chạm 10,68 trong pass).

## §10.2. Sampler v2 — CHẠY (lần đầu kể từ 264)

- Early-rate long+a = long 7/11 + a 3/6 = **10/17 = 58,8% > 15%** → `SAMPLER266-ON` tạo 12:11:51Z (7 s sau "normal-a OK"). `conc266-b/c/d.log` tồn tại (48 mẫu mỗi log); conc long/a n=0.
- Đề xuất **chuỗi BẬT 0→1** (chạy lần 2 sau 264; 265 là 0/14).
- Tương quan flush~chromeCpu: r=+0,154 (n=29 sự kiện decode có mẫu chromeCpu — sampler chạy cho b/c/d; 264: n=31, r=−0,051; 265: n=0, không tính được).

## §10.3. N11b — 0 điểm mới, n GIỮ 86

- First decode: a 3.860 ms (loadPreClick 2,96), b 3.320 (1,23 — vừa quá ngưỡng 1,2), c 4.158 (1,46), d 3.891 (2,13); long 12.241 (3,20, không đủ điều kiện). **Không pass nào thêm điểm mới** → n GIỮ 86, median 2.369 GIỮ, mean 2.993 GIỮ, ĐẠT 78/86 GIỮ. Base list cho final267.py: giữ nguyên list n=86.
- Long #239 (bảo toàn trong `boot239/`, xem §10.9): first decode 7.118 ms (flush 6.401, demux 584), loadPreClick 1,84 — không tính vào N11b 266 (JSON tại chỗ đã bị ghi đè bởi long #240).

## §10.4. J live ph1 — 30/30, 0 trượt; J15 — 0/1.667, biên 0,318 s lần thứ 31

- **J live ph1: 30/30** (long 10, a 5, b 4, c 5, d 6). Biên hẹp nhất: b 6,409 s (rebuild #4 decode 8,591 s, preload 15 s); a 6,909 s; long 7,201 s; d 7,750 s; c 8,051 s. Smoke ph1 n=2 (không tính vào 30).
- **J15: 0/1.667, biên 0,318 s KHÔNG ĐỔI (lần thứ 31).** J15>15 s: 684 (265: 661, +23); true-distinct 6 GIỮ. J12>12 s: 848 (265: 821, +27); true-distinct 26 GIỮ.
- Vọt >2×: 94 cặp (265: 92; mới: a #1 2,1× 3,86→8,091 s, b #4 3,71× 2,318→8,591 s); >3×: 8 (was 7); >4×: 2 GIỮ; >7,5×: 0 GIỮ.
- Pool: 275 file, 1.667 rebuild (+5 file, +30 rebuild, cả 30 "đủ cả 3" D12/H3/H2, 0 MISS mới). D12 3/1.667, D15 2/1.667, D18 0/1.667, K5/K6/K7 0/1.667 (K6 88,4%, K7 81,7%), K8 11/1.667 (0 mới).

## §10.5. Drift S2 — 98/570/558, TỆ HƠN 265 (85/552/549), chuỗi GÃY

- Clusters/raw/kept: **98 / 570 / 558** (265: 85/552/549) — tệ hơn cả 3 số. Kept theo pass: long 271 (raw 276), a 101 (101), b 24 (26), c 46 (48), d 116 (119); clusters: long 45, a 17, b 6, c 15, d 15.
- Lag filter loại 12 mẫu over-bar (long 5, b 2, c 2, d 3); tổng mẫu lag 181 (long 93, a 24, b 24, c 23, d 17).
- Long tệ nhất (raw 147→276); a/b cải thiện nhiều; d tệ hơn (raw 56→119).
- Phương pháp đã kiểm độc lập bằng Python heredoc (tránh bẫy shell `$s` expand rỗng — xem §14): tính lại 265 cho đúng 85/552/549, khớp hoàn toàn → số 266 đáng tin. Đề xuất **chuỗi cải thiện drift 1→0 (GÃY sau 1 đợt)**.

## §10.6. Flush ≥6 s — ph1 18/35, mọi pha 28/55 (TỆ HƠN NHIỀU so 0/32, 0/48 của 265)

- Chậm nhất: long first flush 10.711 ms (decode 12.241 ms). Mẫu số early-rate: long ph1 11 sự kiện, a ph1 6 sự kiện.
- Long #239 (bảo toàn, không tính vào tổng 266): flush≥6000 có 4 sự kiện (first 6.401, rebuild 6.391/7.117/7.108) — ghi nhận riêng, theo quy ước chỉ JSON tại chỗ mới tính vào tổng đợt.
- Flush-pool (pool 208–266): 270 file; cold n=252 med 2.308 mean 3.075 max 17.898; rebuild n=1.583 med 3.209 mean 4.225 max 16.669; re-decode n=247 med 1.965 mean 2.486 max 11.486; mọi ph1 n=1.835 med 3.063 mean 4.067 max 17.898.
- Pearson: flush~load1mean +0,200, flush~cpumean +0,378 (n=2.668), flush~chromeCpu +0,154 (n=29). flush/decode med 0,85 mean 0,84. Median flush theo band load: [0,1) 2.332 (n=432), [1,2) 2.797 (336), [2,5) 2.551 (1.159), [5,8) 3.637 (642), [8,100) 4.915 (99).

## §10.7. Clamp — driver 18 bước Δ22, toàn (iii), (i)=0; chuỗi 0-(i) 0→1

- Theo pass: a 5 bước Δ6 (ph1 3 Δ3), b 3 Δ4 (ph1 1 Δ2), c 4 Δ5 (ph1 3 Δ4), d 6 Δ7 (ph1 4 Δ5), long 0. Chỉ ph1 driver: 11 bước Δ14. Smoke: 10 bước Δ12. Replay ph≤270,6: 0.
- Analyze playClamped ph1 Δ khớp clamp-scan ph1 Δ ở mọi pass. Đề xuất **chuỗi 0-(i) 0→1** (265 có (i)=1 nên chuỗi gãy về 0; 266 có (i)=0 nên chuỗi khởi lại ở 1 theo tiền lệ 179).

## §10.8. Re-decode [270,300] — 4/5 nhanh hơn → 181/240; PFR 0/369; demux pool 79→85

- Re-decode: long −3.949 ms, a −919, b +1, c −1.232, d −388 → **4/5 nhanh hơn**; lũy kế **177/235 → 181/240**.
- **PFR: 0/369** (363+6). Luật PFR giữ ph1-only.
- **Demux >900 ms: 6 sự kiện mới** (d rebuild 930/936; long first 1.107, long rebuild 1.226/902, long redecode 931) → **pool 79→85** (xác nhận bởi flush-pool266-out.txt, 85 tổng). Long #239 bảo toàn có 0 sự kiện demux>900 (không tính vào pool — chỉ JSON tại chỗ mới tính).

## §10.9. Records / playOk / schedule-ahead / THO / long #239

- **Records: driver 23.672** (long 5.359, a 4.573, b 4.637, c 4.569, d 4.534) **+ smoke 3.094 = 26.766** (265: 35.723 — ít hơn vì khoảng mẫu thô hơn khi máy bận). Quirk recCount: chỉ a có recCount=len (4.573); b/c/d/long/smoke có len=recCount+1 (b 4.636/4.637, c 4.568/4.569, d 4.533/4.534, long 5.358/5.359, smoke 3.093/3.094). Long #239: recCount 7.499, len 7.500.
- **playOk:** ph1-only (analyze Δ) driver 907 (a 164, b 155, c 162, d 163, long 263), smoke 81; whole-file (countersEnd) driver 1.275, smoke 175.
- **Schedule-ahead (countersEnd):** Scheduled driver 1.730 / smoke 219; Adopted 455 / 44. **holdLoopRestart 0** mọi nơi (ph1 và whole-file).
- **playFalse ph2 b = 4 (mới):** idx 395/397/419/421, ph ~300,2–300,37, gần cuối clip; ph2-only, không ảnh hưởng (A)/PFR. Đối chiếu: pf266-out.txt dòng b ph2.
- **THO (analyze, ph1 — med/p90/max, số over-bar):** a FROZEN 0,222/0,493/0,604 (100), MOVING 0,081/0,163/0,537 (1); b FROZEN 0,174/0,419/0,578 (24), MOVING 0,085/0,167/1,181 (2); c FROZEN 0,241/0,470/0,885 (45), MOVING 0,081/0,163/0,885 (3); d FROZEN 0,174/0,481/1,144 (116), MOVING 0,085/0,163/1,063 (3); long FROZEN 0,200/0,496/1,300 (264), MOVING 0,070/0,170/1,219 (12); smoke FROZEN 0,222/0,381/0,496 (0), MOVING 0,081/0,159/0,556 (2). Median RMS sounding ~0,316 mọi pass.
- **Long #239 (bảo toàn trong `round266-p3/boot239/`):** first decode 7.118 ms (flush 6.401, demux 584), loadPreClick 1,84; flush≥6000: 4 sự kiện; demux>900: 0; 14 decodeEnds. Load lúc driver start 2,39; load1 long chạm 10,68 trong pass; load lúc click: a 2,96, b 1,23, c 1,46, d 2,13.

## §11. Đối chiếu — nợ cũ ĐÓNG HẲN 2/2

### §11.1. P4-265 cross-check 17/17 — ĐÓNG, khớp P3-265 từng số

- 9 rerun byte-identical (final/analyze/clamp-scan/jlive/pf/extract/drule/r2p/flush-pool; flush-pool rerun trên #239 md5 `55d9b3f4`); dive clusters md5 identical 5/5 (long `35452d9e`, a `3218a498`, b `84441c1f`, c `786c6d07`, d `e16df6c4`).
- N11b n 84→86, tổng 257.396, mean 2.993, median 2.369, ĐẠT 78/86; drift 85/552/549; early-rate 0/14; DECODE-scan S1 31/G1 0/D1 4, repo-1 0, DECODE 134→136 (2 F); (A) 0 mẫu, chuỗi 1→2; J live 27/27; J15 0/1.637, biên 0,318; flush 0/32, 0/48; clamp 45/Δ50 (44 iii + 1 i, a ph1 idx 1509); re-decode 177/235; demux pool 79; PFR 0/363; records 33.039/2.684; playOk 1.526/156; Scheduled 1.959/194; Adopted 434/38; holdLoopRestart ph1 1/0.
- P4-265 cũng xác nhận reboot #58 lúc 09:50:45Z (SAU khi P3-265 nộp) — nên câu "không có reboot trong đợt 265" của P3-265 đã lỗi thời; bài học này áp dụng luôn cho đợt 266: reboot #59 xảy ra TRONG đợt 266 (11:53:52Z), mọi khẳng định "không reboot" phải gắn mốc giờ.

### §11.2. Labellag (b) 265 — ĐÓNG

- T4-265 nộp `round265-t4/analyze-t4-attempt1-41c46b4e-labellag.txt` và LIMITS: skippedLatest=1 (b) n=134 median 0f max 3f ≥5f 0 → attempt sạch, **(b) GIỮ 10**, lag5 (b) GIỮ 0; skippedLatest=0: (b) n=568 median 1f max 3f; (c) n=4, (c2) n=4 (seq 152, 371, 395, 441, lag 1f) — DAT seq mới 152 và 395 (371/441 đã thấy trước).

## §12. Smoke pass (S1) — 3.094 records, first decode 2.966 ms

- Smoke [11:45:10Z, 11:48:18Z], att1 exit=0, trên boot #239. Records 3.094 (recCount 3.093), sounding 2.674, RMS 0,0782–0,4564, playOk Δ=175, playFalse Δ=0, playClamped Δ=12, first decode 2.966 ms (flush 2.389), loadPreClick 5,34.
- Smoke JSON: `audio-probe-266-longA-300s-gop300-720p-smoke.json` (KHÔNG có `normal-` — OUTTAG = TAG-SUFFIX; xem §14 về sự cố đổi tên).
- Smoke ph1: J live n=2 (không tính vào 30); THO FROZEN 0,222/0,381/0,496 (0 over-bar), MOVING 0,081/0,159/0,556 (2); (A) 0 RMS=0 sau first sound (idx 184); clamp 10 bước Δ12.

## §13. (A) cơ chế + DECODE — cửa S1/G1/D1a/D1b, GO 12:30:44Z, DECODE đề xuất 137→139

### §13.1. Cơ chế (A) — hunger gap lớn nhất sau first sound (không có RMS=0 nào)

- Long 1.515,5 ms (idx 693, ph 288,87, rms 0,3004 SOUNDING, ctxT nhảy +0,810 s); a 624,7 ms (idx 748, ph 285,57, rms 0,4564, +0,450 s); b 744,8 ms (idx 319, ph 296,77, rms 0,3161, +0,650 s); c 925,4 ms (idx 1.489, ph 269,00, rms 0,2536, +0,630 s); d 1.040,4 ms (idx 1.361, ph 269,53, rms 0,3141, +0,673 s); smoke 554,5 ms (idx 716, ph 285,53, rms 0,2175, +0,311 s).
- Gap lớn nhất toàn cục long 1.598,6 ms ở idx 27 (TRƯỚC first sound — không liên quan (A)). Vùng ph 290–291: 1.460 mẫu (long 286, a 247, b 235, c 247, d 234, smoke 211), 0 RMS=0.
- TICK DROUGHT: 0 khoang ctxT ≥300 ms ở mọi pass — bài học đứng như 265: "drought 0" không có nghĩa không có hunger gap; khoảng mẫu max mới là phép kiểm.

### §13.2. Cửa DECODE đợt 266 — S1 [11:45:10Z, 11:48:18Z], G1 [11:48:18Z, 11:49:20Z] (62 s), D1a [11:49:20Z, 11:54:27Z], D1b [11:56:38Z, 12:30:44Z], GO 12:30:44Z

- **S1 [11:45:10Z, 11:48:18Z]:** smoke att1 exit=0 trên #239. Mở +9m19s sau mở đợt, SỚM 41 s so mốc 10 phút. Marker đặt 11:45:10Z, dọn 11:48:18Z.
- **G1 [11:48:18Z, 11:49:20Z]: 62 s** (không phải 3 s danh nghĩa như 265 — gap dài vì P3 điều tra tên file smoke JSON trước khi chạy driver; xem §14). Marker HẠ trong gap.
- **D1a [11:49:20Z, 11:54:27Z]:** driver lần 1 trên #239 (long OK att1 11:54:27Z theo đồng hồ cũ), REBOOT #59 cắt driver sau long OK (btime #240 11:53:52Z; lệch đồng hồ giữa 2 boot ~35 s — driver log 11:54:27Z là đồng hồ cũ, nhanh hơn). Đầu D1a = 11:49:20Z (driver log dòng đầu + marker đặt lại), KHÔNG phải echo khởi động 11:49:19Z — theo cách tính D1 của 265 (D1-265 bắt đầu 08:49:37Z = driver log/marker tạo lại 08:49:37,889Z).
- **D1b [11:56:38Z, 12:30:44Z]:** driver RESTART trên #240 (BOOT_NUM=240): long rerun OK 12:02:14Z, a OK 12:11:44Z, b OK 12:19:13Z, c OK 12:25:42Z, d OK 12:30:44Z. **GO 12:30:44Z. 5/5 OK att1.** Cả hai marker dọn ở GO.
- **Quét DECODE (scan-2, CHÍNH THỨC): 13:14:20–13:17:38Z, 253.861 file; S1: 3 file, G1: 11 file, D1a: 7 file, D1b: 16 file.** Scan-1 (12:52:21–12:57:41Z, 253.495 file) dùng D1a bắt đầu 11:49:19Z (echo khởi động) → đếm P4; scan-2 hiệu chỉnh D1a bắt đầu 11:49:20Z (driver log/marker) và G1 thành full-gap 62 s → P4 ra ngoài. Cả hai bản quét đều lưu trong kit (`decode-scan266-out.txt` là scan-2; scan-1 giữ trong `analysis266.log`); scan-2 là bản chính thức. Stderr scan-2: trống (scan-1 có 2 lỗi vanish thoáng qua: vite.lock + 1 stat path bị cắt, ngoài các cửa).
  - **S1 (3 file):** P3 2 (smoke log birth 11:45:10/mtime 11:48:18; smoke JSON birth+mtime 11:47:19) + **T01 1** (`round266-t01/gap-append-266-draft.md`, birth+mtime 11:47:34) → **nhóm mới, 1 F**.
  - **G1 (11 file):** P3 5 (smoke log mtime biên 11:48:18; probe long log birth 11:49:20; driver-266.log birth 11:49:20; driver-266-nohup.out birth+mtime 11:49:19) + **T4 4** (`blockers-list-12.txt`, `blockers-ps-12.txt`, `postboot-t4-266-gate0wait-i3-12.log` — cả 3 birth+mtime 11:48:34; `blockers-list-13.txt`, `blockers-ps-13.txt`, `postboot-t4-266-gate0wait-i3-13.log` — birth 11:49:20, mtime 11:49:20/21; bộ -13 nằm ở giây biên nên xuất hiện cả G1 và D1a theo khoảng đóng) + **P4 1** (`parity266-runrun3-attempt1-stdout-PREBOOT-ABORT.log`, birth 11:49:08, mtime 11:49:19) → **0 F theo tiền lệ G1**.
  - **D1a (7 file):** P3 4 (probe long log, driver-266.log, long JSON #239, probe-a log) + **T4 3** (bộ -13, birth 11:49:20, mtime 11:49:20/21) → **nhóm mới, 1 F**.
  - **D1b (16 file):** toàn P3 (JSON a/b/c/d, probe log b/c/d, SAMPLER266-ON, conc266-b/c/d.log, early-rate266.log mtime 12:11:51, + 4 file spanning từ D1a: probe long log, driver log, long JSON, probe-a log) → **0 F**.
  - **Repo-1: 0 file đổi trong mọi cửa.** T56/T10/T7/T5/T8/T1/T2/P1/P2 vắng mặt mọi cửa theo quét.
  - **Caveat (bài học đứng 7-264):** log daemon liên tục (T9 b2watch/marker-watch, T4 poll-t4.log) thoát quét mtime — ghi nhận bỏ sót, không cộng F trừ khi trạng thái F của nhóm thật sự đổi. Daemon T9 (pid 5390/5392 trên #239) chết theo reboot #59; relaunch trên #240 chờ T9 tự ghi nhận (lúc 13:2xZ thấy b2watch pid 4256 + marker-watch pid 4292/4340 chạy từ 11:56Z).
- **Đề xuất DECODE: 137 → 139 (2 F: T01 qua S1; T4 qua D1a).** Parent/T10 phán FINAL; P4-266 đối chiếu độc lập (P4 quét 09:47:18Z đợt 265 KHỚP P3 từng nhóm).

### §13.3. Tranh chấp S1 — T01/T2/T56 ghi "S1 mở 11:49:20Z", P3 quét S1 = [11:45:10Z, 11:48:18Z] (parent/T10 phán)

- **Sự kiện quét (P3):** file `round266-t01/gap-append-266-draft.md` birth+mtime **11:47:34.70Z**, nằm trong S1 [11:45:10Z, 11:48:18Z] → đề xuất **F-266-T01-1**.
- **Bằng chứng S1 mở 11:45:10Z:** smoke log dòng đầu 11:45:10Z ("smoke: gate sach", "co DECODE-MEASURING da dat (smoke)"); `ls` cả hai marker lúc 11:47:18Z thấy tồn tại, mtime 11:45; smoke JSON birth+mtime 11:47:19Z; smoke exit=0 11:48:18Z. Đây là định nghĩa đứng mọi đợt (265: S1 = cửa smoke [08:46:28Z, 08:49:34Z], P3-265 + P4-265 cùng dùng; marker tạo lại ở đầu D1 được P4-265 §6.1 ghi rõ "tạo lại 08:49:37,889Z (S1→D1, gap ~3 s)").
- **Phía T01/T2/T56:** T01-266 §4 ghi nháp viết 11:47:34Z "TRƯỚC khi S1-266 mở 11:49:20Z (marker DECODE-MEASURING mtime 11:49:20.04Z) → SẠCH, không F"; T2-266 §0 ghi "REBOOT #59 … TRONG cửa DECODE-266 S1 (marker DECODE-MEASURING birth 11:49:20Z)" và tính S1 theo hai cách (mốc dự kiến 11:46:28Z trong brief / marker birth 11:49:20Z) — nháp T2 (11:43:12Z/11:43:30Z) an toàn theo cả hai cách; T56-266 §10.2 đính chính "(c) marker DECODE birth 11:49:20Z, không phải 11:45Z".
- **Vì sao birth của file marker đọc được 11:49:20Z:** marker bị XÓA ở cuối smoke (11:48:18Z) và TẠO LẠI ở đầu driver (11:49:20Z) — file marker mà T01/T2/T56 stat được trong D1a là bản đặt lại của D1a, không phải bản của S1 (touch sau rm tạo inode mới, birth mới). Birth của file marker hiện tại phản ánh lần đặt GẦN NHẤT, không phải lần đặt ĐẦU TIÊN.
- **Đối chiếu mốc brief:** mốc dự kiến 11:46:28Z trong brief cũng TRƯỚC 11:47:34Z. Vậy file nháp T01 nằm trong S1 theo cả định nghĩa đứng (cửa smoke) lẫn mốc brief; chỉ theo cách tính marker-birth thì mới ngoài S1. P3 trình bày đủ hai phía; parent/T10 phán F có tính hay không. (Lưu ý: T2 dùng "S1" lỏng cho cả cửa DECODE; theo cửa P3, reboot #59 nằm trong **D1a**, không phải S1.)

### §13.4. G1 và P4 — 0 F, với lý do ghi rõ

- **T4 bộ -12 (11:48:34Z, trong G1 62 s):** marker đang HẠ, không có đo nào chạy — viết trong gap là hợp lệ, 0 F theo tiền lệ G1. T4 bộ -13 (birth 11:49:20Z = giây đầu D1a) thì tính F — ranh giới là giây marker lên (11:49:20Z), áp dụng đồng nhất ở độ phân giải giây của quét.
- **P4 PREBOOT-ABORT (birth 11:49:08Z, mtime 11:49:19.665Z):** gate check 11:49:08Z và 11:49:13Z đều CLEAN (marker absent — đúng, marker chưa lên); harness chạy rồi dừng ghi ở 11:49:19.665Z — **0,3 s TRƯỚC khi driver spawn (11:49:19.968Z) và ~0,4 s trước khi marker lên (11:49:20.04Z)**. Tên PREBOOT-ABORT chỉ attempt bị reboot #59 giết (chạy trước #240, chết cùng #239); mtime 11:49:19Z là lần flush stdout cuối, không phải giờ abort. Process có chạy xuyên D1a (tới 11:53:52Z) nhưng KHÔNG ghi file nào trong D1a mà quét phát hiện được — theo luật vận hành "quét mtime là định nghĩa" (bài học 7-264), process chạy ≠ file ghi → **P4 0 F**. File log đầy đủ của attempt rerun (71.445 B, 12:38Z) nằm ngoài các cửa.
- **Độ phân giải giây:** quét dùng `stat %Y` (giây nguyên). T4 bộ -13 (birth giây 11:49:20 = đầu D1a) tính TRONG; P4 (mtime giây 11:49:19 = 1 s trước đầu D1a) tính NGOÀI. Áp dụng đồng nhất; chi tiết dưới giây ghi ở trên để parent/T10 kiểm lại nếu cần.

## §14. Kit / batch / sự cố

- **Kit:** `~/workspace/goals/capcut-clone-video-editor/hidden_files/round266-p3/` (kèm `boot239/` chứa long JSON #239 bảo toàn). File phân tích: final266-out.txt, jlive266-out.txt, pf266-out.txt, extract266-out.txt, analyze266-out.txt, drule266-out.txt, r2p266-out.txt, clamp-scan266-out.txt, flush-pool266-out.txt, longA266-dive-{long,a,b,c,d}.log, longA266-normal-{long,a,b,c,d}-clusters.json, decode-scan266-out.txt (scan-2 chính thức), driver-266.log, early-rate266.log, probe-266-longA-normal-*.log.
- **Sự cố đổi tên smoke JSON (§0/§12):** probe ghi smoke JSON tên `...-smoke.json` (không `normal-`); P3 đọc nhầm listing kit 265 và đổi tên thành `...-normal-smoke.json` trước khi phân tích. Lần phân tích 1 (12:31:58–12:35:14Z) analyze + final crash (FileNotFoundError) và pf/extract/clamp-scan lặng lẽ bỏ sót smoke (glob tên không-normal). Đã đổi tên lại (birth/mtime giữ nguyên 11:47:19Z) và chạy lại TOÀN BỘ phân tích 12:36:45–12:52:01Z, mọi bước exit=0. Số flush lần 1 bị nhiễm bởi file sai tên (18/38, 28/61); số ĐÚNG sau chạy lại là **ph1 18/35, mọi pha 28/55** — dùng số chạy lại ở mọi § trên. Bài học: kiểm tên file smoke bằng `ls` trước khi phân tích, đừng tin trí nhớ listing kit cũ.
- **Bài học shell-quoting:** `python3 -c "...$s..."` để shell expand `$s` thành rỗng — lần đọc drift-cluster đầu trả 116 cho cả 5 pass vì mọi lần đọc trúng cùng file. Mọi Python inline sau đó dùng heredoc (`python3 - <<'EOF'`). Số drift đúng lấy từ phép tính lại bằng heredoc (§10.5).
- **Reboot #59:** xử lý theo debt note §14-265: copy long JSON #239 sang `boot239/` TRƯỚC khi restart driver; kiểm lại kit bằng `comm`; kiểm lại đường Chrome 1254 (`Google Chrome for Testing 158.0.8127.18`); restart watcher TRƯỚC khi restart driver. Marker DECODE stale còn lại sau reboot, đúng thiết kế.
- **Quét DECODE hiệu chỉnh (§13.2):** scan-1 dùng D1a 11:49:19Z (echo khởi động) và G1 3 s; scan-2 sửa D1a 11:49:20Z (driver log/marker, cách tính 265) và G1 full-gap 62 s. Kết quả đổi: P4 1 F → 0 F; T4 bộ -12 lộ ra trong G1 (0 F). Đề xuất DECODE đổi 137→140 (scan-1) thành **137→139 (scan-2, chính thức)**.
- **Luồng khác đợt 266 (lúc viết LIMITS ~13:2xZ):** T01, T1, T2, T56 đã nộp LIMITS (+.done, trừ T56 chưa có .done — bản nháp); T4/P4 chưa nộp. T01-266 append GAP §192+§193 lúc 12:36Z (sau GO).
- **Nền (ghi nhận, không phải của P3):** `ALIGNMENT_SYNTHESIS.md` cập nhật 2 lần trong đợt (mockup v2 đã giao, chờ user phán, 3 lỗi nhỏ); `MEMORY.md` bị tiến trình bảo trì bộ nhớ nền cắt gọn trong đợt (xóa mục đợt 243/244, cập nhật mục VCut UI) — parent đã biết mẫu này (xem AGENTS.md); P3 không sửa MEMORY.md/AGENTS.md.

## §15. Stage — batch phase9-round266-p3 (CHỈ STAGE, KHÔNG PUSH)

- LIMITS này + `.done` (tạo sau lần sửa LIMITS cuối; sửa sau .done thì tạo lại — boot kiểm lại #240 ngay trước khi tạo .done) + paths file.
- File stage (3 file text): `docs/PHASE9_ROUND266_P3_LIMITS.md`, `benchmarks/reverse266/audio-probe-266.mjs`, `apps/web/src/lib/reverseAudio266P3.test.ts`.
- Batch chờ user nhắn "push đi" từ main chat mới đẩy (luật đứng: chỉ stage, không push; không release/tag).

---
*Batch stage / Tổng batch: đợt 266 P3 — 3 file text (LIMITS + probe + test).*
