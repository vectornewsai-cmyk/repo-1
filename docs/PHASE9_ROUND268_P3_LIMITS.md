# PHASE9_ROUND268_P3_LIMITS.md — P3-268 (DECODE / (A) / sampler v2 / drift / N11b / J live / J15 / re-decode / PFR / clamp / demux / flush / yên #132)

## §0. Nền — đợt 268 mở 17:35:51Z 09/12/2026 (00:35:51 +07 10/12); hạn cứng 20:35:51Z

- **Boot:** đợt mở trên **#242** (btime 1796837706 = 17:35:06Z, boot_id `b062a815-f7c5-41fe-a1a7-28f72747e7d8`, kiểm trực tiếp 17:41Z). **BỐN REBOOT trong đợt: #62 (#242→#243, 17:52:26Z), #63 (#243→#244, ~18:25:14Z), #64 (#244→#245, 18:36:22Z), #65 (#245→#246, 19:54:41Z)** — ba lần đầu đều cắt driver DECODE (xem §13.2); #65 xảy ra SAU khi LIMITS viết xong (19:47Z), trước hạn poller yên 20:00:00Z (xem §2). Boot lúc viết LIMITS (19:47Z) là **#245** (btime 1796841382, boot_id `b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52`, kiểm 19:12Z và 19:40Z); boot lúc chốt LIMITS (sau #65) là **#246** (btime 1796846081 = 19:54:41Z, boot_id `9018aeb3-3a0e-4a0e-9709-98e82104ac5d`, kiểm 19:55:55Z, uptime 1 phút). Ổ đĩa KHÔNG đầy (kiểm 18:37Z: /home 56%, còn 66G; / 1%) — nguyên nhân reboot chưa rõ, không phải ENOSPC; thuộc phạm vi T9/T5/T01 chẩn đoán, P3 chỉ báo cáo.
- **Lệch đồng hồ giữa các boot ~40 s** (đồng hồ mới chậm hơn; tiền lệ 266 ~35 s). Mỗi cửa DECODE tự nhất quán trên đồng hồ của nó (mtime file và mốc cửa cùng một đồng hồ), nên quét theo epoch `date -d` vẫn đúng. File trước reboot không rơi vào S1 (cách 48 s).
- **Không có `round-in-progress.md`** (không có đợt main-chat đang chạy).
- **Kit 268** dựng từ round266-p3 bằng `sed 266→268`, đã sửa các chỗ sed làm sai: (1) `range(208, 267)` → `range(208, 269)` ở drule268.py/final268.py; (2) flush-pool268.py tuple thêm lại 266 (`..., 264, 265, 266, 268` — 267 bị skip, không có dữ liệu); (3) r2p268.py khôi phục glob round266 (sed đã biến round266→round268 làm mất 266); (4) xóa clusters JSON 266 bị đổi tên nhầm thành 268 (dive tạo lại). Kiểm tra: `final268.py` base n=86 đúng (median 2,3695, mean 2,993, ĐẠT 78/86); `py_compile`/`bash -n`/`node --check` đều OK.
- **File repo tạo trước S1:** `benchmarks/reverse268/audio-probe-268.mjs` (pollStepMs 268, `mn=255` giữ nguyên, 0× "266", `node --check` OK) và `apps/web/src/lib/reverseAudio268P3.test.ts` (0× "266"). `reverseAudio.ts` md5 `3130b485…` và `reverseAudioWiring.ts` md5 `af64718c…` KHÔNG ĐỔI so với 266.
- **Build 17:4xZ:** `npm run build` exit=0, 20,81 s; **bundle MỚI** `index-QY2RDq0S.js` md5 `7e086c23e9f85cb70736fa73ef5fdf9d` (khác 266 `BxpVwgFl`/`d02b0425` — do công việc Giai đoạn 1 UI đã vào).
- **Suite: 148/148 PASS, 0 bad** (18 file; reverseAudio268P3 9/9), xong 17:51:46Z. **AB-NOFIX: PASS** — tái hiện đúng chữ ký hit 241 (loop 1 pf+1/hbr+1/po+1/pc+1, hlr+0; loop 2 pc+0, hlr+1, pf+0; segOffset=30040, outsideBy=67).
- **Sự cố probe + sửa (17:51–17:53Z):** smoke att1 THẤT BẠI 17:51:55–17:52:14Z: probe không bấm được nút phát xuôi ("không bấm được nút phát xuôi") vì Giai đoạn 1 UI đổi glyph text "▶"/"⏸" sang icon Lucide SVG trong `TopBar.tsx` (textContent không còn glyph). Sửa probe của P3 (file đo của P3, không sửa code sản phẩm): `clickTransport` chọn theo aria-label i18n vi — "▶"→"Phát (Space)", "⏸"→"Tạm dừng (Space)", reverse vẫn "Phát ngược". File sửa xong mtime 17:53:49Z, nằm trong khe marker HẠ (17:52:14–17:53:54Z) — không nhiễm DECODE. `node --check` OK sau sửa.
- **Watcher P3:** kiếp 1 pid 118360 start 17:48:49Z, chết theo reboot #62; kiếp 2 pid 4768 restart 17:58:39Z sau reboot, log APPEND (2 khối (re)start đã kiểm), kết thúc 18:10:56Z sau "normal-a OK" (đã xong việc — early-rate tính xong, không cần restart nữa). KHÔNG dùng `pkill -f` (luật §13.2-265).
- **Ba lần exec service restart giữa chừng** (lúc sleep chờ driver, ~18:2x và ~18:37Z; lần 3 lúc ~19:54Z chính là reboot #65 giết phiên sleep) — phiên nền bị ngắt nhưng tiến trình driver/poller (nohup) vẫn sống; sau mỗi lần phải kiểm lại boot/driver/poller trên đĩa trước khi làm tiếp.

## §1. Verdict — đề xuất parent quyết ở §14.2-268 (P3 đo, parent phán FINAL)

| Hạng mục | Neo 266 (parent §14.2-266) | Đo mới 268 | Đề xuất |
|---|---|---|---|
| (A) RMS=0 | ĐẠT, chuỗi 2→3 | **0 mẫu RMS=0 mọi pass** (long/a/b/c/d/smoke, ph1, sau first sound; 0 chuỗi ≥3) | **ĐẠT, chuỗi 3→4** |
| Sampler v2 | CHẠY (10/17), BẬT 0→1 | early-rate long+a **15/17 = 88,2% > 15%**; `SAMPLER268-ON` 18:10:56Z; conc long/a/b/c/d đủ mẫu | **CHẠY, chuỗi BẬT 1→2** |
| Drift S2 | TỆ HƠN 98/570/558, chuỗi 1→0 GÃY | **67/435/430** (clusters/raw/kept) — CẢI THIỆN cả 3 số | **CẢI THIỆN, chuỗi 0→1** |
| N11b | n 86, median 2.369, mean 2.993, ĐẠT 78/86 | **2 điểm mới (b 3.202, c 2.692) → n 88**, median 2.388, mean 2.992, ĐẠT 80/88 | **n 86→88** |
| J live ph1 | 30/30, 0 trượt | **33/33, 0 trượt** | **33/33** |
| J15 | 0/1.667, biên 0,318 s (lần 31) | **0/1.700, biên 0,318 s KHÔNG ĐỔI (lần thứ 32)** | **0/1.700** |
| Clamp (i) | (i)=0, chuỗi 0-(i) 0→1 | driver 33 bước Δ44 — **toàn (iii), (i)=0** | **chuỗi 0-(i) 1→2** |
| Re-decode [270,300] | 181/240 | **5/5 nhanh hơn → 186/245** | **186/245** |
| PFR | 0/369 | **0/375** (369+6); luật ph1-only giữ nguyên | **0/375** |
| Demux >900 ms | pool 85 | **0 sự kiện mới → pool GIỮ 85** | **85** |
| Flush ≥6 s | ph1 18/35, mọi pha 28/55 | **ph1 19/38, mọi pha 30/58 — TỆ HƠN NHẸ** (tỷ lệ ~50% ≈ 266) | **19/38, 30/58** |
| DECODE | 137→139 (2 F: T01 qua S1, T4 qua D1a) | S1a/S1/G1/D1a/D1b/G2/D1c: chỉ P3 + 3 file daemon-append (T4 ×2, T56 ×1) → **0 F** | **139→139 (0 F)** |
| Yên #132 | #131: 0 lượt hợp lệ (chuỗi 1→0 GÃY); P3' GIỮ 82 | **0 attempt — gate không mở tới hạn 20:00:00Z; poller chết 19:26:40Z không restart** (xem §2) | **0 lượt hợp lệ; chuỗi GIỮ 0; P3' GIỮ 82** |

- **S1a mở 17:51:55Z** (smoke att1 THẤT BẠI — probe selector). **S1 mở 17:53:54Z** (smoke att2 exit=0). **GO 19:11:29Z, 5/5 OK att1** (long rerun + a/b/c/d, driver lần 3 trên #245). Chi tiết cửa xem §13.2.
- **Dữ liệu bảo toàn D1a/D1b (KHÔNG tính vào tổng đợt, theo quy ước chỉ JSON tại chỗ mới tính):** long+a #243 và long #244 trong `round268-p3/boot243/` + `boot244/`. Đáng chú ý: **long #244 (D1b) có 235 mẫu RMS=0 liên tiếp (idx 1524–1758), im lặng 13,7 s giữa pass, playhead đóng băng ~250,37, do rebuild #3 decode 43.654 ms** — sự kiện (A) thật đầu tiên sau nhiều đợt, xảy ra dưới tải nặng (loadPreClick 5,42). Xem §10.10.

## §2. Yên #132 — 0 attempt (gate không mở; poller chết 19:26:40Z)

- **Kết quả: 0 attempt, 0 lượt hợp lệ.** Ngân sách hiệu lực 2/3 attempt không dùng lượt nào. Chuỗi lượt hợp lệ GIỮ 0 (đã gãy ở #131); **P3' GIỮ 82**; sổ GIỮ: distinct 220/223, occ 349/368, valid_rounds_p3 79; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; (c2) n=4 (seq 307 tiềm năng từ 266 chưa ghi sổ — không có attempt hợp lệ nên không kiểm lại).
- **Poller T4-268 (T4 vận hành, P3 theo dõi/phân tích):** start lần đầu 17:46:41Z, deadline 20:00:00Z. Resume sau #62 ~17:54:33Z (pid 2602); resume sau #63 18:27:41Z (pid 2457, BOOT-DOI RESUME poll #9, monitor pid 2632); resume sau #64 ~18:38–18:39Z (pid 4106, monitor pid 4207; poll #57 19:14:16Z).
- **Poller CHẾT lúc ~19:26:40Z** (poll #73 là dòng cuối; cả poller pid 4106 và monitor pid 4207 đều không còn chạy khi kiểm 19:37Z, 19:43Z, 19:47Z, 19:50Z, 19:52Z, 19:54Z; poll-t4.err.log và monitor-268.log đều 0 B — không có lỗi ghi lại). Nguyên nhân chết chưa rõ (khả năng phiên exec của T4 bị restart như P3 đã gặp 3 lần); T4-268 không restart lại. **Reboot #65 (19:54:41Z) là dấu chấm hết:** máy vừa khởi động lại (uptime 1 phút, load 4,82 lúc 19:55:55Z) — poller không thể restart + gate mở + attempt chạy 20 pass trong ~5 phút còn lại tới 20:00:00Z. **Đã qua hạn 20:00:00Z (kiểm 20:00:36Z): poller vẫn chết, không attempt nào, boot vẫn #246.** P3 KHÔNG tự restart poller của T4 (quyết định phối hợp đầu đợt: tránh chạy trùng attempt / xài trùng ngân sách).
- **Gate không mở trong suốt đợt:** poll #10 (18:27:41Z, #244): load1 2,97, load5 1,59, RAM 1224 MB, blockers 0, lock stale-boot, gate0 khong-dat (chưa có POSTBOOT_PASS cho #244, postboot_exit=1, dpkg_lines=2 — chờ T56 replay). Poll #57 (19:14:16Z, #245): load1 2,10, load5 1,95, RAM 1688 MB, blockers 1, gate0 khong-dat (chưa có POSTBOOT_PASS cho #245). Poll #73 (19:26:40Z, #245 — poll cuối): load1 4,72, load5 4,14, RAM 992 MB, blockers 4, lock=co (T8 pid 21484 port 5490), gate0 khong-dat, dpkg_lines=2. **T56 chưa replay apt xong trên #245 tới lúc poller chết** (chỉ có POSTBOOT_PASS-b062a815 cho #242; dpkg_lines=2 suốt đợt) — gate0 không bao giờ đạt.
- **Mất poll do LOG_BUF (tái phát F-264-T4-1, lần thứ 3):** poll trong lúc marker DECODE lên bị đệm vào LOG_BUF trong bộ nhớ poller; poller chết theo reboot thì các poll đó MẤT. Cụ thể: poll #11+ trong D1b (18:27:55–18:36:55Z) và poll trong D1a (17:57:34–18:25:52Z) không có trong poll-t4.log (log chỉ checkpoint khi marker sạch). P3 ghi nhận quan sát, không tự sửa poller của T4.
- **Không có file attempt-done / classb-t4 / marker-t4 nào** (chưa attempt nào chạy). Không có dữ liệu labellag/lag5/tickcost mới cho #132.

## §10.1. (A) — ĐẠT, 0 mẫu RMS=0 mọi pass

- First-sound idx (ph1): long 139, a 171, b 192, c 162, d 157, smoke 466. Sau first sound: 0 mẫu RMS=0 ở mọi pass (long/a/b/c/d/smoke, ph1); 0 chuỗi ≥3 mẫu 0 liên tiếp; 0 mẫu rms<0,1 sau first sound. **(A) ĐẠT, chuỗi 3→4.**
- playFalse ph1 = 0 mọi pass; playFalse ph2 = 0 mọi pass (khác 266: b ph2 = 4). partialFail = 0 mọi pass. holdBranchRestart = 0 mọi pass (counters Δ và countersEnd).
- Khoảng mẫu (sample interval, ph1): long median 24,7 ms max 484,1 n>100 ms 306; a 19,2/580,6/167; b 23,0/1.000,1/200; c 26,8/546,8/209; d 27,6/745,1/206; smoke 17,9/830,8/144. Máy bận hơn 266 ở a/b/c/d (median 19–28 ms vs 17–19 ms), nhẹ hơn ở long (24,7 vs 20,3? — long 266 median 20,3; 268 long median 24,7 — bận hơn).

## §10.2. Sampler v2 — CHẠY (lần 2 liên tiếp)

- Early-rate long+a (D1a, trên #243) = long 11/12 + a 4/5 = **15/17 = 88,2% > 15%** → `SAMPLER268-ON` tạo 18:10:56Z (9 s sau "normal-a OK"). `conc268-long.log` (n=61 mẫu) + `conc268-a.log` (n=47) + `conc268-b/c/d.log` (n=47 mỗi log) đều tồn tại — sampler chạy cho cả 5 pass D1c (long rerun + a/b/c/d) vì cờ đã bật từ D1a.
- Đề xuất **chuỗi BẬT 1→2** (chạy lần 2 liên tiếp sau 266; 265 là 0/14).
- Tương quan flush~chromeCpu: r=+0,505 (n=58 sự kiện decode có mẫu chromeCpu — sampler chạy cho long/a/b/c/d; 266: n=29, r=+0,154; 264: n=31, r=−0,051). Tương quan mạnh nhất từ trước — flush tăng theo chromeCpu.

## §10.3. N11b — 2 điểm mới, n 86→88

- First decode: a 2.397 ms (loadPreClick 2,55 — KHÔNG đủ điều kiện, load1 > 1,2), **b 3.202 ms (loadPreClick 0,46 — TÍNH)**, **c 2.692 ms (loadPreClick 0,26 — TÍNH)**, d 3.111 ms (loadPreClick 1,35 — KHÔNG đủ điều kiện), long 2.630 ms (loadPreClick 5,13 — KHÔNG đủ điều kiện). **2 điểm mới** → n 86→88, median 2.388 (was 2.369), mean 2.992 (was 2.993), ĐẠT (≤5 s) 80/88 (was 78/86). Base list cho final269.py: list n=88 trong final268-out.txt (sorted=[1.296, 1.516, …, 8.874]).
- N11b baseline 240 (P3, n=46): median 2.474, mean 3.096, ĐẠT 42/46 (không đổi).
- Long #243 (bảo toàn, không tính vào N11b 268): first decode 17.485 ms (flush 16.701), loadPreClick 2,92. Long #244 (bảo toàn): first decode 17.613 ms (flush 16.664), loadPreClick 5,42.

## §10.4. J live ph1 — 33/33, 0 trượt; J15 — 0/1.700, biên 0,318 s lần thứ 32

- **J live ph1: 33/33** (long 10, a 6, b 5, c 6, d 6). Biên hẹp nhất: b 5,047 s (rebuild #4 decode 10.644 s, preload 15.691 s); long 6,254 s (rebuild #6 decode 8.746 s, preload 15 s); c 8,172 s; a 8,487 s; d 8,597 s. Smoke ph1 n=1 (không tính vào 33). Max decode ph1: d 11.934 ms (rebuild #5).
- **J15: 0/1.700, biên 0,318 s KHÔNG ĐỔI (lần thứ 32).** J15>15 s: 708 (266: 684, +24); true-distinct 6 GIỮ. J12>12 s: 872 (266: 848, +24); true-distinct 26 GIỮ.
- Vọt >2×: 103 cặp (266: 94; mới 9: a #1 2,72× 2.397→6.513 s, a #6 3,14× 2.001→6.275 s, b #4 2,17× 4.897→10.644 s, c #1 2,51× 2.692→6.748 s, c #6 2,12× 3.226→6.828 s, d #1 2,06× 3.111→6.403 s, long #1 2,40× 2.630→6.317 s, long #6 2,57× 3.403→8.746 s, long #9 4,79× 1.460→6.989 s); >3×: 10 (was 8; mới a #6, long #9); >4×: 3 (was 2; mới long #9); >7,5×: 0 GIỮ.
- Pool: 280 file, 1.700 rebuild (+5 file, +33 rebuild, cả 33 "đủ cả 3" D12/H3/H2, 0 MISS mới). D12 3/1.700 GIỮ, D15 2/1.700 GIỮ, D18 0/1.700 GIỮ, K5 0/1.700, K6 0/1.700 (88,1%; was 88,4%), K7 0/1.700 (81,5%; was 81,7%), **K8 11→14/1.700 (+3 mới: 268-a #1 6.513 s, 268-c #1 6.748 s, 268-long #1 6.317 s — cả 3 đều là rebuild #1, điểm yếu đã biết của K8 khi hist chỉ có 1 mẫu)**, H2 0/1.700 (91,9%), H3 0/1.700 (67,7%). H3/H2 nâng preload thật sự so với D12: 873/1.700 (51,4%) / 473/1.700 (27,8%).

## §10.5. Drift S2 — 67/435/430, CẢI THIỆN cả 3 số, chuỗi 0→1

- Clusters/raw/kept: **67 / 435 / 430** (266: 98/570/558) — cải thiện cả 3 số. Kept theo pass: long 117 (raw 117), a 73 (74), b 135 (137), c 93 (94), d 12 (13); clusters: long 16, a 13, b 13, c 19, d 6.
- Lag filter loại 5 mẫu over-bar (a 1, b 2, c 1, d 1, long 0); tổng mẫu lag 148 (long 42, a 26, b 21, c 26, d 33).
- Long cải thiện mạnh nhất (raw 276→117); d cải thiện mạnh nhất theo tỷ lệ (119→13); b tệ hơn nhiều (26→137); a cải thiện (101→74); c tệ hơn (48→94).
- Phương pháp đã kiểm độc lập bằng Python heredoc (tránh bẫy shell `$s` expand rỗng — xem §14-266): tính lại raw ph1-only cho đúng 67/435/430, khớp hoàn toàn với analyze268-out.txt + dive logs + clusters JSON → số 268 đáng tin. Lưu ý: dive tính overBar TRÊN mẫu kept (sau khi loại lag) nên số dive (117/73/135/93/12 = 430) = kept; raw lấy từ analyze (trước lọc lag). Đề xuất **chuỗi cải thiện drift 0→1** (khởi lại sau khi gãy ở 266).

## §10.6. Flush ≥6 s — ph1 19/38, mọi pha 30/58 (tỷ lệ ~50%, ≈ 266)

- Chậm nhất: long first flush 1.993 ms (decode 2.630 ms) — nhanh hơn nhiều so long 266 (first flush 10.711 ms). Flush ≥6 s tập trung ở rebuild (ph1 19/38; mọi pha 30/58; ph2 11/20).
- Long #243 (bảo toàn, không tính vào tổng 268): flush≥6000 có 13/15 sự kiện (first 16.701, rebuild tới 10.627). Long #244 (bảo toàn): flush≥6000 có 4/12 sự kiện — kèm sự kiện im lặng 13,7 s (§10.10).
- Flush-pool (pool 208–268): 275 file (+5); cold n=257 med 2.304 mean 3.061 max 17.898; rebuild n=1.616 med 3.290 mean 4.275 max 16.669; re-decode n=252 med 1.922 mean 2.465 max 11.486; mọi ph1 n=1.873 med 3.102 mean 4.108 max 17.898.
- Pearson: flush~load1mean +0,199, flush~cpumean +0,363 (n=2.726), flush~chromeCpu +0,505 (n=58). flush/decode med 0,85 mean 0,84. Median flush theo band load: [0,1) 2.344 (n=440), [1,2) 2.840 (341), [2,5) 2.602 (1.178), [5,8) 3.718 (668), [8,100) 4.915 (99).
- Sampler v2 conc268: long n=61 mẫu, a/b/c/d n=47 mỗi log. Decode 268 có sampler: n=58.

## §10.7. Clamp — driver 33 bước Δ44, toàn (iii), (i)=0; chuỗi 0-(i) 1→2

- Theo pass (ph1+ph2, trừ smoke): a 6 bước Δ9 (ph1 4 Δ6), b 6 Δ8 (ph1 2 Δ3), c 5 Δ7 (ph1 3 Δ4), d 6 Δ9 (ph1 4 Δ6), long 10 Δ11 (ph1 5 Δ5). Chỉ ph1 driver: 18 bước Δ24. Smoke: 0 bước Δ0 (khác 266: smoke 10 bước Δ12 — smoke 268 không có clamp vì first decode 20.482 ms, ph đã qua vùng 300 khi bắt đầu ghi? — ghi nhận khác biệt, không phán nguyên nhân).
- Tất cả đều MEP-TREN-300.x(iii) (ph ~300,2–300,5 tại first-sound idx, dpc +1/+2, dpo khớp dpc, dpf/dhlr/dhbr/drb = 0). Replay ph≤270,6: 0. CountersEnd playClamped khớp Δ từng pass (long 11, a 9, b 8, c 7, d 9, smoke 0).
- Đề xuất **chuỗi 0-(i) 1→2** (267 không có dữ liệu — 268 là đợt đo tiếp theo sau 266; (i)=0 lần 2 liên tiếp trên các đợt có đo).

## §10.8. Re-decode [270,300] — 5/5 nhanh hơn → 186/245; PFR 0/375; demux pool GIỮ 85

- Re-decode: long −925 ms (2.630→1.705), a −483 (2.397→1.914), b −1.581 (3.202→1.621), c −466 (2.692→2.226), d −1.308 (3.111→1.803) → **5/5 nhanh hơn**; lũy kế **181/240 → 186/245**.
- **PFR: 0/375** (369+6). Luật PFR giữ ph1-only (playFalse Δ=0 ở cả 6 file × 2 pha).
- **Demux >900 ms: 0 sự kiện mới** (danh sách pool kết thúc ở 266; không có entry 268) → **pool GIỮ 85** (xác nhận bởi flush-pool268-out.txt, 85 tổng). Long #243/#244 bảo toàn: demux>900 = 0 (không tính vào pool — chỉ JSON tại chỗ mới tính).

## §10.9. Records / playOk / schedule-ahead / THO / long #243/#244

- **Records: driver 20.233** (long 5.416, a 3.894, b 3.660, c 3.629, d 3.634) **+ smoke 2.308 = 22.541** (266: 26.766 — ít hơn vì khoảng mẫu thô hơn khi máy bận + long ngắn hơn). Quirk recCount: **mọi file đều len=recCount+1** (long 5.416/5.415, a 3.894/3.893, b 3.660/3.659, c 3.629/3.628, d 3.634/3.633, smoke 2.308/2.307) — khác 266 (chỉ a có recCount=len).
- **playOk:** ph1-only (analyze Δ) driver 1.007 (a 177, b 178, c 183, d 180, long 289), smoke 37; whole-file (countersEnd) driver 1.458 (long 380, a 267, b 271, c 269, d 271), smoke 110.
- **Schedule-ahead (countersEnd):** loopAheadScheduled driver 1.844 / smoke 152; loopAheadAdopted 386 / 42. **Tên key đổi so 266** (`Scheduled`→`loopAheadScheduled`, `Adopted`→`loopAheadAdopted`) — probe 268 dùng key mới; số so sánh được với 266 (Scheduled 1.730/Adopted 455, smoke 219/44) nhưng ghi rõ key đã đổi.
- **holdLoopRestart 0** mọi nơi (ph1 và whole-file). **holdBranchRestart 0** mọi nơi.
- **THO (analyze, ph1 — med/p90/max, số over-bar):** a FROZEN 0,237/0,437/0,670 (69), MOVING 0,081/0,163/0,707 (5); b FROZEN 0,300/0,537/0,696 (133), MOVING 0,085/0,189/0,770 (4); c FROZEN 0,256/0,463/0,604 (90), MOVING 0,078/0,181/0,633 (4); d FROZEN 0,207/0,415/0,652 (6), MOVING 0,081/0,178/0,585 (7); long FROZEN 0,222/0,463/0,893 (113), MOVING 0,070/0,170/0,585 (4); smoke FROZEN 0,381/0,530/0,985 (71), MOVING 0,126/0,415/1,219 (6). Median RMS sounding ~0,316 mọi pass (long 0,3162, a 0,3163, b 0,3162, c 0,3161, d 0,3163).
- **Long #243 (bảo toàn trong `round268-p3/boot243/`):** first decode 17.485 ms (flush 16.701, demux 490), loadPreClick 2,92; flush≥6000: 13/15 sự kiện; demux>900: 0; 15 decodeEnds; 3.590 records ph1. **A #243 (bảo toàn):** rebuild #6 decode 19.830 ms, flush 19.213 ms, load1 7,76 (máy rất bận); (A) 0 RMS=0 sau first sound (idx 246).
- **Long #244 (bảo toàn trong `round268-p3/boot244/`):** first decode 17.613 ms (flush 16.664), loadPreClick 5,42; flush≥6000: 4/12 sự kiện; demux>900: 0; 12 decodeEnds; 3.384 records ph1; **235 mẫu RMS=0 liên tiếp (§10.10)**.

## §10.10. Sự kiện im lặng 13,7 s ở long #244 (D1b, bảo toàn — KHÔNG tính vào tổng đợt)

- Long #244 (D1b, boot #244, bị reboot #64 cắt khi pass a đang ghi): **235 mẫu RMS=0 liên tiếp, idx 1524–1758**, khoảng tường 13.693 ms (ctxT +7,05 s), playhead ĐÓNG BĂNG ~250,37 trong suốt khối im lặng, rồi tiếp tục ở ph 249,1 (đi LÙI — logic hold/restart đã kích hoạt). Không phải đuôi pha 1 (trailing run = 0; mẫu sounding cuối cùng ở idx 3383 = cuối ph1).
- Nguyên nhân trực tiếp: **rebuild #3 decode 43.654 ms** (wallT 1796841000976, flush=0 — 43,6 s KHÔNG phải flush; decode/demux/feed bị kẹt) trùng với khối im lặng. Các rebuild khác: #1 15.601 ms, #2 15.770 ms, #4–#9 ~76–109 ms, redecode 3.997 ms, #10 9.889 ms.
- Bối cảnh: loadPreClick 5,42 (cao nhất đợt), first decode 17.613 ms, máy rất bận (D1b chạy ngay sau reboot #63, nhiều luồng đang khởi động lại). Đây là sự kiện (A) thật đầu tiên quan sát được sau nhiều đợt (266: 0 mọi pass; 265: 0) — nhưng vì long #244 là pass bị supersede (JSON tại chỗ đã bị long #245 ghi đè), **không tính vào (A) chính thức của 268** theo quy ước đứng (chỉ JSON tại chỗ mới tính; tiền lệ long #239 ở 266). (A) chính thức 268 vẫn ĐẠT (0 mẫu mọi pass D1c + smoke). Ghi nhận để T1/T5/T01 đối chiếu: decode 43,6 s có tái hiện không, và liệu có cần giới hạn decode trên main thread.

## §11. Đối chiếu — nợ cũ

### §11.1. P4-266 cross-check — CHƯA CÓ (đang chờ P4-268)

- P4-266 đã đối chiếu 265 (17/17 khớp). P4-268 chưa nộp lúc viết LIMITS này (19:4xZ); parent/T10 đối chiếu sau.

### §11.2. Labellag (b) 265 — ĐÓNG (xem §11.2-266)

- Không có attempt yên mới ở 268 nên không có labellag mới. (b) GIỮ 10, lag5 (b) GIỮ 0.

## §12. Smoke pass (S1a/S1) — att1 thất bại, att2 OK, first decode 20.482 ms

- **S1a [17:51:55Z, 17:52:14Z], att1 THẤT BẠI** trên boot #242 (probe không bấm được nút phát xuôi — UI Giai đoạn 1 đổi glyph sang Lucide SVG; xem §0). Không có JSON. Marker đặt 17:51:55Z, dọn 17:52:14Z.
- **S1 [17:53:54Z, 17:57:12Z], att2 exit=0** trên boot #243 (sau reboot #62). Records 2.308 (recCount 2.307), sounding 564/1.030 ph1, RMS sounding 0,1819–0,4568, playOk Δ ph1=37/ph2=73, playFalse Δ=0, playClamped Δ=0, first decode 20.482 ms (flush 19.145, demux 713, assemble 608), loadPreClick 7,42.
- Smoke JSON: `audio-probe-268-longA-300s-gop300-720p-smoke.json` (KHÔNG có `normal-` — OUTTAG = TAG-SUFFIX; tên này đúng, không đổi tên lại như sự cố 266 §14).
- Smoke ph1: J live n=1 (không tính vào 33); THO FROZEN 0,381/0,530/0,985 (71 over-bar), MOVING 0,126/0,415/1,219 (6); (A) 0 RMS=0 sau first sound (idx 466); clamp 0 bước Δ0. Vùng ph 290–291: 305 mẫu, 100 RMS=0 — **tất cả đều TRƯỚC first sound** (idx 366–465 < 466; do first decode 20,482 ms nên âm thanh bắt đầu muộn).
- Smoke ph1 J live: rebuild n=1 (decode 7.818 ms); ph2 rebuild n=3 max 17.216 ms.

## §13. (A) cơ chế + DECODE — cửa S1a/S1/G1/D1a/D1b/G2/D1c, GO 19:11:29Z, DECODE đề xuất 139→139 (0 F)

### §13.1. Cơ chế (A) — hunger gap lớn nhất sau first sound (không có RMS=0 nào, ph1)

- Long 484,1 ms (idx 3.893, ph 180,27, rms 0,3012 SOUNDING, ctxT nhảy +0,340 s); a 580,6 ms (idx 1.207, ph 267,07, rms 0,3689, +0,438 s); b 1.000,1 ms (idx 234, ph 297,40, rms 0,3156, +0,859 s); c 546,8 ms (idx 1.077, ph 268,87, rms 0,5220, +0,438 s); d 745,1 ms (idx 1.352, ph 259,83, rms 0,3145, +0,610 s); smoke 425,4 ms (idx 709, ph 284,97, rms 0,3195, +0,290 s).
- Vùng ph 290–291 (ph1): 900 mẫu driver (long 171, a 210, b 191, c 161, d 167), 0 RMS=0; smoke 305 mẫu, 100 RMS=0 — tất cả trước first sound (xem §12).
- TICK DROUGHT: 0 khoang ctxT ≥300 ms ở mọi pass; ≥100 ms ctxT: 0 — bài học đứng như 265/266: "drought 0" không có nghĩa không có hunger gap; khoảng mẫu max mới là phép kiểm. (Số khoang tick=0: long 939, a 701, b 581, c 495, d 479, smoke 203 — top wall ~64–71 ms.)

### §13.2. Cửa DECODE đợt 268 — S1a [17:51:55Z, 17:52:14Z], S1 [17:53:54Z, 17:57:12Z], G1 [17:57:12Z, 17:57:34Z] (22 s), D1a [17:57:34Z, 18:25:52Z], D1b [18:27:55Z, 18:36:55Z], G2 [18:36:55Z, 18:38:03Z] (68 s), D1c [18:38:03Z, 19:11:29Z], GO 19:11:29Z

- **S1a [17:51:55Z, 17:52:14Z]:** smoke att1 THẤT BẠI trên #242 (probe selector). Marker đặt 17:51:55Z, dọn 17:52:14Z (trap của run-smoke268.sh). Reboot #62 xảy ra 17:52:26Z, SAU khi S1a đóng (12 s sau).
- **S1 [17:53:54Z, 17:57:12Z]:** smoke att2 exit=0 trên #243. Marker đặt 17:53:54Z, dọn 17:57:12Z.
- **G1 [17:57:12Z, 17:57:34Z]: 22 s** (smoke xong → driver lần 1; marker HẠ trong gap).
- **D1a [17:57:34Z, 18:25:52Z]:** driver lần 1 trên #243 (BOOT_NUM=242 — NHÃN SAI; JSON bootId/btime đúng là #243; không script phân tích nào dùng boot.num — chỉ metadata): long OK att1 18:02:50Z, a OK att1 18:10:47Z, REBOOT #63 cắt driver trong lúc chờ pass b (load1 ~1,2–2,2, load5 ~1,9–3,1; MAXWAIT 900 s + vòng GOOD2). Trap GO 18:25:52Z theo đồng hồ cũ (#243; btime #244 18:25:14Z theo đồng hồ mới — lệch ~38 s).
- **D1b [18:27:55Z, 18:36:55Z]:** driver RESTART trên #244 (BOOT_NUM=244, đúng): long rerun OK att1 18:33:19Z, REBOOT #64 cắt driver trong lúc ghi pass a (bấm ngược 18:34:41Z). Trap GO 18:36:55Z theo đồng hồ cũ (#244; btime #245 18:36:22Z — lệch ~33 s).
- **D1c [18:38:03Z, 19:11:29Z]:** driver lần 3 trên #245 (BOOT_NUM=245, đúng): long rerun OK 18:43:07Z, a OK 18:48:47Z, b OK 18:56:41Z, c OK 19:04:35Z, d OK 19:11:29Z. **GO 19:11:29Z. 5/5 OK att1.** Cả hai marker dọn ở GO (dòng "MARKER DECODE-MEASURING GO (driver-268 ket thuc binh thuong)" + trap EXIT cũng ghi GO cùng giây — trap chạy khi script thoát bình thường, không phải reboot).
- **Quét DECODE (19:30:09–19:31:54Z, 256.395 file; stderr chỉ 1 lỗi vanish thoáng qua: `statx .../round268-t8/smoke/fake-g/round268-t4/.done: No such file or directory` — file bị xóa giữa lúc quét, ngoài các cửa, vô hại):**
  - **S1a (1 file):** P3 1 (probe smoke log, birth 17:51:55, mtime 17:57:12 — spanning S1a→S1) → **0 F**.
  - **S1 (2 file):** P3 2 (smoke JSON birth+mtime 17:56:13; smoke log mtime biên 17:57:12) → **0 F**.
  - **G1 (4 file):** P3 4 (driver-268-nohup.out, probe long log, driver-268.log — cả 3 birth 17:57:34; smoke log mtime biên 17:57:12) → **0 F theo tiền lệ G1**.
  - **D1a (10 file):** toàn P3 (driver nohup.out, probe long log, driver log, long JSON #243 birth 18:01:51/mtime 18:42:08 — spanning vì bị long #245 ghi đè, a JSON #243 birth 18:09:49/mtime 18:47:47 — spanning tương tự, probe-a log, probe-b log birth 18:10:47 — tạo trong lúc chờ pass b rồi bị giết, SAMPLER268-ON 18:10:56, early-rate-watcher268-nohup.out mtime 17:58:39, early-rate268.log mtime 18:10:56) → **0 F**.
  - **D1b (4 file):** P3 3 (conc268-long.log birth 18:33:18 — sampler cho long rerun; boot243/long JSON + boot243/a JSON birth+mtime 18:27:55 — P3 copy bảo toàn lúc restart driver) + **T56 1** (`round268-t56/replay-watch-268-spawn.log`, birth 17:49:58, mtime 18:29:35 — daemon replay-watch append) → **0 F** (daemon append, theo bài học 7-264 — xem §13.4).
  - **G2 (3 file):** P3 3 (boot244/long JSON + boot244/conc268-long.log birth+mtime 18:38:03 — P3 copy bảo toàn lúc restart driver lần 3; driver-268-nohup.out mtime 18:38:03) → **0 F theo tiền lệ G1**.
  - **D1c (21 file):** P3 19 (boot244 ×2 birth+mtime 18:38:03 — file bảo toàn, birth ở giây đầu D1c; conc268-a/b/c/d.log; b/c/d JSON; probe-c/d log; driver nohup.out, probe long/a/b log, driver log, long/a JSON, conc268-long.log — các file spanning từ D1a/D1b) + **T4 2** (`round268-t4/poll-t4.err.log` mtime 18:39:32Z, `round268-t4/monitor-268.log` mtime 18:39:35Z — cả hai 0 B, birth 17:46:41/44Z) → **0 F** (daemon resume, theo bài học 7-264 — xem §13.4).
  - **Repo-1: 0 file đổi trong mọi cửa.** T01/T1/T2/T5/T7/T8/T9/P1/P2/P4/T10/T56 (trừ 1 file T56 ở D1b) vắng mặt mọi cửa theo quét.
  - **Caveat (bài học đứng 7-264):** log daemon liên tục (T9 b2watch/marker-watch, T4 poll-t4.log) thoát quét mtime — ghi nhận bỏ sót, không cộng F trừ khi trạng thái F của nhóm thật sự đổi. Daemon T9 (b2watch-gated pid 2897, marker-watch pid 2899 trên #243/#244) chết theo reboot #63/#64; relaunch chờ T9 tự ghi nhận. Daemon T4 poll-t4.log: poll trong cửa DECODE bị đệm LOG_BUF nên quét không thấy (xem §2).
- **Đề xuất DECODE: 139 → 139 (0 F).** Parent/T10 phán FINAL; P4-268 đối chiếu độc lập.

### §13.3. (Không có tranh chấp S1 ở 268)

- Không có lane nào khác ghi file trong S1a/S1. Không có tranh chấp mốc S1 như 266 (T01/T2/T56 ghi S1 mở 11:49:20Z). S1a/S1 ở đây tính theo cửa smoke thực tế (smoke log + JSON), giống định nghĩa đứng.

### §13.4. T4/T56 trong D1c/D1b — 0 F, với lý do ghi rõ (để parent/T10 kiểm lại nếu không đồng ý)

- **T4 trong D1c (2 file, đều 0 B):** `poll-t4.err.log` (birth 17:46:41Z, mtime 18:39:32Z) và `monitor-268.log` (birth 17:46:44Z, mtime 18:39:35Z) — mtime đổi khi poller/monitor resume trên #245 sau reboot #64 (shell redirect truncate file log của daemon khi khởi động lại; KHÔNG có nội dung nào được ghi — cả hai file 0 B lúc kiểm 19:34Z). Đây là daemon append/resume, không phải ghi tay: theo bài học đứng 7-264 ("daemon append thoát quét thì ghi nhận bỏ sót, KHÔNG cộng F — phân biệt bằng bản chất lần ghi"), **0 F**. Khác với F-266-T4-1 (T4 tạo MỚI 3 file gate-check birth trong D1a-266) — ở đây không có file mới nào của T4 được tạo trong D1c (birth đều từ 17:46Z, trước D1c 52 phút).
- **T56 trong D1b (1 file):** `replay-watch-268-spawn.log` (birth 17:49:58Z, mtime 18:29:35Z) — daemon replay-watch append trong lúc D1b chạy. Cùng lý do: **0 F**.
- **Độ phân giải giây:** quét dùng `stat %Y` (giây nguyên). Boot243 copies (birth+mtime 18:27:55Z = giây đầu D1b) và boot244 copies (birth+mtime 18:38:03Z = giây đầu D1c) đều là file của P3 (copy bảo toàn), tính TRONG cửa nhưng 0 F vì là P3.

## §14. Kit / batch / sự cố

- **Kit:** `~/workspace/goals/capcut-clone-video-editor/hidden_files/round268-p3/` (kèm `boot243/` chứa long+a JSON #243 bảo toàn + `boot244/` chứa long JSON #244 + conc268-long.log bảo toàn). File phân tích: final268-out.txt, jlive268-out.txt, pf268-out.txt, extract268-out.txt, analyze268-out.txt, drule268-out.txt, r2p268-out.txt, clamp-scan268-out.txt, flush-pool268-out.txt, longA268-dive-{long,a,b,c,d}.log, longA268-normal-{long,a,b,c,d}-clusters.json, decode-scan268-out.txt, driver-268.log, early-rate268.log, probe-268-longA-normal-*.log.
- **Lỗi nhãn BOOT_NUM=242 ở D1a:** driver lần 1 chạy trên #243 nhưng BOOT_NUM=242 (biến lấy từ lúc spawn trước reboot #62). JSON bootId/btime đúng (#243, eece0fe8…, 1796838746); không script phân tích nào dùng boot.num (chỉ metadata). D1b/D1c đúng (244/245). Bài học: BOOT_NUM phải đọc lại sau mỗi lần restart driver, không dùng biến từ lúc spawn.
- **Bài học shell-quoting (nhắc lại từ 266):** mọi Python inline dùng heredoc (`python3 - <<'EOF'`), không dùng `python3 -c "...$s..."`.
- **Reboot #62/#63/#64:** xử lý theo debt note §14-265: copy JSON vừa xong sang `boot243/`/`boot244/` TRƯỚC khi restart driver; kiểm lại kit bằng `comm` (sau mỗi lần restart); kiểm lại đường Chrome 1254; restart watcher TRƯỚC khi restart driver (chỉ lần 1 — watcher đã xong việc sau D1a nên lần 2/3 không restart). Marker DECODE stale còn lại sau mỗi reboot, đúng thiết kế (driver lần sau dọn khi GO hoặc trap).
- **Quét DECODE:** 1 lần duy nhất (19:30:09Z), 256.395 file, WINDOWS = S1a/S1/G1/D1a/D1b/G2/D1c thật (đã cập nhật từ WINDOWS cũ của 266 trước khi chạy — xem §13.2). Không cần scan-2 (không có hiệu chỉnh cửa sau scan-1 như 266).
- **Phân tích chạy lại?** Không — phân tích chạy 1 lần duy nhất 19:13:54–19:21:53Z sau GO (gate CLEAR), mọi bước exit=0 (jlive, pf, extract, analyze, drule, r2p, final, clamp-scan, flush-pool, dive ×5). Không có sự cố đổi tên file như 266 (smoke JSON tên đúng ngay từ đầu).
- **Luồng khác đợt 268 (lúc viết LIMITS 19:47Z, chốt sau reboot #65 ~19:56Z):** T1-268, T2-268 đã nộp đủ 3 cờ. Đang chạy: P1, P2, P4, T7, T8, T9, T56, T10, T4. P4-268 chưa nộp (đang đối chiếu). T4 poller chết 19:26:40Z (xem §2).
- **Nền (ghi nhận, không phải của P3):** `ALIGNMENT_SYNTHESIS.md` cập nhật trong đợt (mockup v2/v3/v4 — v4 đã duyệt, Giai đoạn 1 xong 23:34 +07 09/12); P3 không sửa MEMORY.md/AGENTS.md. Giai đoạn 1 UI đã vào bundle (index-QY2RDq0S.js mới) — chính thay đổi này làm hỏng selector probe ở smoke att1 (§0).

## §15. Stage — batch phase9-round268-p3 (CHỈ STAGE, KHÔNG PUSH)

- LIMITS này + `.done` (tạo sau lần sửa LIMITS cuối; sửa sau .done thì tạo lại — boot kiểm lại #245 ngay trước khi tạo .done) + paths file.
- File stage (3 file text): `docs/PHASE9_ROUND268_P3_LIMITS.md`, `benchmarks/reverse268/audio-probe-268.mjs`, `apps/web/src/lib/reverseAudio268P3.test.ts`.
- Batch chờ user nhắn "push đi" từ main chat mới đẩy (luật đứng: chỉ stage, không push; không release/tag).

---
*Batch stage / Tổng batch: đợt 268 P3 — 3 file text (LIMITS + probe + test).*
