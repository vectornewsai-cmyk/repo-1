# P3 đợt 230 — DECODE: J live + J15 offline + N11b + D-sàn12 THỬ NGHIỆM H3 (đợt 3) + sampler v2 KHÔNG CHẠY + W1 ×3 trong lúc chờ pass b

- **Đợt:** 230 — Editing Core, Audio Mixer, đợt thứ 40 theo hướng mới (user 25/11/2026).
- **Mở:** cron 09:35 +07 04/12/2026 (02:35:51Z). **Đóng P3:** ~04:00Z 04/12/2026 (hạn cứng 05:35:51Z; hạn cờ ~05:00Z).
- **NGUỒN QUYẾT ĐỢT 229 (parent đã viết §14.2-229 — KHÔNG còn trống):** aggregate-229 lúc mở 26.025 B / `c2adba96` (§14.2 TRỐNG); lúc P3 kiểm lại ~03:52Z đã là **48.093 B / `753aaa89`** — parent đã viết §14.2 (a)–(s): verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG; **đợt sạch thứ 21** (provenance: §14.2 trống khi T10 đóng VÀ khi parent đọc); tổng điền sẵn GIỮ 32; clean 20 → 21; **parent-229 = lần thứ 271 liên tiếp** (T10-229 268 → 269; điều phối-229 = 270; parent-229 270 → 271). (k) **P3 ĐẠT ✓**; N11b n 28 → 29, median 2,590 → 2,592 s (ĐỔI, chuỗi đổi = 2), ĐẠT 26/29; H3 thử nghiệm đợt 2: 0/579 miss; sampler v2 CHẠY LẠI lần đầu kể từ 226 (early-rate 71,4%). (s)(5) giao P3/P4-230: H3 thử nghiệm đợt 3 + sampler v2 (theo dõi early-rate) + N2a GIỮ NOT-PASS (lần 33). (s)(11) **survey #178 của T01-230 (02:44–02:45Z) ĐƯỢC CHẤP NHẬN**; T01-231 KHÔNG cần survey lại. P3 dùng §14.2-229 bản parent này làm nguồn (đã đọc đầy đủ (a)–(s)), KHÔNG dùng §14.1 của T10 làm quyết.
- **GAP ĐỔI GIỮA ĐỢT (append HỢP PHÁP — theo tiền lệ 225/226/227/228/229):** lúc mở GAP = 1.567.657 B / `21e7198c` (2.934 dòng, §157 của T01-229). Lúc P3 kiểm ~03:52Z GAP = 1.582.651 B / `94fcb746` (2.945 dòng): **§158 + 1 bullet đính chính** (theo (r)-229: parent viết §158 trực tiếp trong lượt đóng 229; đính chính §158 cũng của parent; parent CHẤP NHẬN §158 làm tóm tắt đợt 229 ở mức sự kiện + xác nhận parent-229 = 271, ngưỡng 1.900 s từ 230, CA #61 TÍNH (đề xuất)). Đây là append hợp pháp, không phải viết lại — P3 tiếp tục và dùng GAP mới làm nguồn. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.
- **KHÔNG REBOOT GIỮA ĐỢT:** tsc/suite/smoke + cả 5 pass đo (long/a/b/c/d) đều chạy trên **boot #178** (btime **1796349273** = 01:54:33Z, boot_id `82de4239-39c8-4f07-a689-31c28de49855` — đã xác nhận bởi parent (s)(11)-229; #177 sống 7.430 s). **POSTBOOT #178 CHƯA CÓ** (nợ T56-230).
- **Bundle:** `apps/web/dist/assets/index-B1Jbdgz2.js`, md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.
- **Cửa sổ J15:** 15 s + 3× (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` = 15, không đổi — bundle không đổi).
- **Kết quả đo:** tsc exit 0 (02:46:10–02:46:44Z); suite 139/139 PASS (02:48:52Z); smoke exit 0 (02:51:52Z, decode đầu 2,931 ms ở loadPreClick 4,14); driver 02:51:52Z–03:46:25Z; 6/6 pass OK att1 (long 02:56:57Z; a 03:16:54Z; b 03:35:47Z; c 03:40:43Z; d 03:46:25Z).

## §1. Bảng tóm tắt

| Hạng mục | Đợt 230 | Đợt 229 |
|---|---|---|
| J live | **29/29 rebuild pha 1, 0 trượt** (long 9, a/b/c/d 5 mỗi pass) | 38/38 |
| J15 offline | **0/608, biên 0,318 s KHÔNG ĐỔI** (229: 0/579) | 0/579, biên 0,318 s |
| D-sàn12 | **2/608, KHÔNG trượt thêm** | 2/579, KHÔNG trượt thêm |
| D-sàn12 H3 (thử nghiệm, đợt 3) | **0/608**; nâng preload thật 192/608 (31,6%); TB 15,88 s | 0/579; nâng thật 188/579 (32,5%); TB 16,06 s |
| D-sàn12 H2 (dự phòng) | **0/608**; nâng preload thật 351/608 (57,7%); TB 18,04 s | 0/579; nâng thật 347/579 (59,9%); TB 18,32 s |
| N11b (P3 — xem F-230-P3-8) | **+2 điểm (b — 2,005 s; d — 2,160 s)** — n 29→**31**, median 2,592→**2,588 s (ĐỔI — chuỗi đổi = 3)**, mean 3,252→**3,177 s**, ĐẠT **28/31** | +1 điểm; n 28→29; median 2,592 s (ĐỔI, chuỗi = 2); ĐẠT 26/29 |
| Sampler v2 | **KHÔNG CHẠY** (early-rate 0,0% ≤ 15%) — chuỗi CHẠY (1 lần) DỪNG | CHẠY cho b/c/d (early-rate 71,4%) |
| Flush chậm ≥ 6 s | pha 1 **0/34** (từ 27/43); mọi pha **0/49** (từ 35/63) — VỀ 0 | pha 1 27/43; mọi pha 35/63 |
| RMS=0 sau tiếng đầu, pha 1 | (A) **0 mẫu**; (B) chuỗi ≥3 = **0** ở cả 6 pass | (A) 0 mẫu; (B) 0 |
| PFR (partial fail / load) | **0 rec có pfr ở cả 6 pass**; lũy kế **0/165** lần load (+6/đợt) | 0/159 |
| playFalse | pha 1: **0 ở cả 6 pass**; pha 2: **0 ở cả 6 pass** — chuỗi sạch pha 2 = 4 đợt | pha 1: 0/6; pha 2: 0/6 (chuỗi = 3) |
| Cụm drift (S2, khớp P4) | long 19, a 15, b 12, c 18, d 10 — **tổng 74** | tổng 107 |
| RE-DECODE [270,300] lần 2 nhanh hơn | **3/5** (long +113 ms; a −697 ms; b +218 ms; c −299 ms; d −295 ms); cộng dồn 217–230: **48/70 cặp** | 5/5; cộng dồn 45/65 |
| tsc / suite | 0 lỗi / 139/139 PASS | 0 lỗi / 139/139 PASS |
| Smoke | PASS; decode đầu 2,931 ms ở loadPreClick 4,14 (trên #178) | PASS; decode đầu 5,024 ms ở loadPreClick 8,91 |

## §2. J live — 29/29 rebuild pha 1, 0 trượt

| Pass | Boot | Rebuild ph1 | Trượt | Decode max ph1 | Decode đầu | Biên hẹp nhất |
|---|---|---|---|---|---|---|
| long | #178 | 9 | 0 | 2,755 ms | 1,991 ms | 12,245 s (#4: decode 2,755 ms, preload 15 s) |
| a | #178 | 5 | 0 | 4,402 ms | 2,302 ms | 10,598 s (#1: decode 4,402 ms, preload 15 s) |
| b | #178 | 5 | 0 | 2,262 ms | 2,005 ms | 12,738 s (#2: decode 2,262 ms, preload 15 s) |
| c | #178 | 5 | 0 | 2,336 ms | 1,895 ms | 12,664 s (#4: decode 2,336 ms, preload 15 s) |
| d | #178 | 5 | 0 | 2,724 ms | 2,160 ms | 12,276 s (#4: decode 2,724 ms, preload 15 s) |
| **Tổng** | — | **29** | **0** | — | — | **hẹp nhất đợt: a #1, 10,598 s** |

- Chuỗi decode pha 1 (ms): long [1.991, 1.813, 1.915, 2.612, 2.755, 2.363, 1.826, 2.214, 2.028, 1.525]; a [2.302, 4.402, 2.666, 1.691, 2.256, 2.222]; b [2.005, 1.627, 2.262, 1.558, 1.764, 1.563]; c [1.895, 1.921, 1.503, 2.265, 2.336, 1.422]; d [2.160, 2.212, 1.419, 2.081, 2.724, 1.327].
- Pha 2 (chẩn đoán, không tính vào J live): rebuild long 2 (max 2,801 ms), a 2 (max 2,063 ms), b 2 (max 2,929 ms), c 2 (max 2,241 ms), d 2 (max 2,799 ms); re-decode [270,300] 1/pass: long 2,104 ms, a 1,605 ms, b 2,223 ms, c 1,596 ms, d 1,865 ms.
- playOk (pha 1): long 415, a 252, b 251, c 254, d 251, smoke 107. playFalse pha 1 = 0 ở cả 6 pass; playFalse pha 2 = 0 ở cả 6 pass (xem §11).
- **Decode NHANH toàn đợt — đảo ngược hoàn toàn đợt 229:** decode max ph1 chỉ 4,402 ms (a #1), thấp hơn hẳn 228 (7,600 ms) và 229 (12,182 ms). Nguyên nhân là tải máy lúc decode THẤP (dù lúc chờ thì cao — xem §8): pass b/c/d launch ở load < 1, decode đầu 1,9–2,2 s. Preload (sàn 15 s + hệ số 3×, trần 25 s) dư rất nhiều — biên hẹp nhất đợt 10,598 s (a #1), mọi pass ≥ 12,2 s trừ a. J live không trượt.
- Pass a hết 900 s chờ mới launch best-effort (03:11:43Z) nhưng decode đầu 2,302 ms vẫn là điểm N11b… KHÔNG — a KHÔNG tính N11b (loadPreClick 2,36 ≥ 1,2; xem §4).
- Smoke decode đầu 2,931 ms ở loadPreClick 4,14 (trên #178, máy nặng lúc mở đợt); smoke không vào pool.

## §3. J15 offline — 0/608, biên 0,318 s KHÔNG ĐỔI (pool 208–230)

Pool 105 file (100 file đợt 208–229 + 5 file mới long/a/b/c/d; smoke không vào pool), 608 rebuild (579 + 29).

| Ứng viên | Trượt /608 | Đợt 229 (/579) | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2-gốc | 24 | 24 | 0,188 s |
| B — 2max3+1 | 9 | 9 | 0,453 s |
| C — 2med3+1 | 13 | 13 | 0,345 s |
| **D — sàn 12 s** | **2** | **2** | **0,391 s** |
| E — sàn 75% max | 21 | 21 | 0,107 s |
| F — 2max5+1 | 9 | 9 | 0,453 s |
| G — B+sàn 75% | 9 | 9 | 0,453 s |
| H — 2.5x+1 | 9 | 9 | 0,199 s |
| I — 3x+1 | 4 | 4 | 0,226 s |
| J — max(12, 3x+1) | **0** | 0 | **0,318 s** |
| **J15 — max(15, 3x+1)** | **0** | **0** | **0,318 s** |

- **Trượt mới: 0 dưới MỌI ứng viên** — 29 rebuild mới đều đủ cả 3 quy tắc D12/H3/H2 (xem drule230-out.txt: "tong rebuild moi dot 230: 29", tất cả "du ca 3"). A/E KHÔNG trượt thêm (229: A +2, E +2 — đợt 230 sạch hoàn toàn). 2 trượt D vẫn là 224-a #1 và 226-c #7, không đổi.
- **Vọt decode (608 cặp kề):** max 6,61× KHÔNG ĐỔI (213-a #2); >2×: 42 cặp (không đổi — **0 cặp mới đợt 230**); >3×: 7 (không đổi); >4×: 2 (không đổi); >7,5×: 0 (vạch cảnh báo (o2)-213 không chạm).
- J15 > 15 s: 287 rebuild (không đổi), vẫn **5 trường hợp phân biệt thật** (không thêm — không rebuild 230 nào có decode-sau > 15 s). J12 > 12 s: 349 rebuild (229: 348; **+1 mới — a #2: decode-trước 4,402 s → preload J12 = 3×4,402+1 = 14,206 s > 12 s**), **16 trường hợp phân biệt thật (không đổi)**.
- Flush pool: lần đầu ph1 n=87 (med 2,695 ms, mean 3,321 ms, max 12,685 ms); rebuild ph1 n=553 (med 3,729 ms, mean 4,549 ms, max 16,669 ms); re-decode ph2 n=82 (med 2,122 ms, mean 2,914 ms, max 11,486 ms); tất cả ph1 n=640 (med 3,539 ms, mean 4,382 ms, max 16,669 ms). Demux > 900 ms: 35 (KHÔNG ĐỔI, 0 mới đợt 230; max demux đợt 230 < 900 ms). flush/tổng decode med 0,86 (không đổi). flush~load1mean r=+0,242 (n=923); flush~cpumean r=+0,376.
- Flush medians ph1 GIẢM so với 229 (lần đầu 2,887 → 2,695 ms; rebuild 4,120 → 3,729 ms; tất cả ph1 3,727 → 3,539 ms) — decode nhanh toàn đợt (xem §2).

## §4. N11b — +2 điểm (b, d); median ĐỔI 2,592 → 2,588 s (chuỗi đổi = 3)

| Pass | Boot | Trip (load1) | Launch (load1) | Click loadPreClick | Decode đầu pha 1 | N11b? |
|---|---|---|---|---|---|---|
| long | #178 | — (P3 gốc, không chờ) | — | 0,91 | 1,991 ms | Không (long không bao giờ tính) |
| a | #178 | hết 900 s best-effort 03:11:43 (1,71); GOOD2 chờ W1 (không có) | 03:12:58 (0,73) | 2,36 | 2,302 ms | Không (loadPreClick ≥ 1,2) |
| b | #178 | trip 03:27:10 (0,78); GOOD2 gặp W1c 03:27:57–03:30:47Z | 03:31:52 (0,70) | 1,02 | 2,005 ms | **CÓ — 2,005 s** |
| c | #178 | trip 03:35:47 (0,22) | 03:36:49 (0,26) | 1,37 | 1,895 ms | Không (loadPreClick ≥ 1,2) |
| d | #178 | trip 03:41:28 (0,62) | 03:42:30 (0,37) | 0,47 | 2,160 ms | **CÓ — 2,160 s** |

- 2 điểm mới trong đợt (229: 1 điểm) — a/c đều trượt cổng loadPreClick < 1,2 dù launch ở load thấp (a launch 0,73 → click 2,36; c launch 0,26 → click 1,37). Khoảng launch→click (~14–17 s: khởi động Chrome + import + phát xuôi) vẫn là điểm yếu của phương pháp dưới tải tranh chấp (229: 3/4 pass mất điểm ở đó; 230: 2/4 mất). Pass b là trường hợp ngược: launch 0,70 → click 1,02 (vẫn dưới cổng).
- Phân bố mới, n=31 (giây): 1,296 / 1,516 / 1,887 / 1,907 / 1,974 / 1,988 / **2,005** / 2,089 / **2,160** / 2,193 / 2,219 / 2,277 / 2,288 / 2,473 / 2,475 / **2,588** / 2,592 / 2,610 / 2,640 / 2,851 / 3,107 / 3,286 / 3,576 / 3,795 / 4,519 / 4,561 / 4,621 / 4,693 / 6,688 / 6,734 / 8,874.
- **Median (n lẻ = giá trị giữa thứ 16) = 2,588 s — ĐỔI từ 2,592 s đợt 229 (−4 ms).** Hai điểm mới (2,005 s và 2,160 s) đều rơi vào nửa dưới nên median nhích xuống 1 bậc (giá trị giữa cũ thứ 15 là 2,592 s → nay thứ 16 là 2,588 s). Chuỗi median đổi = 3 (228: đổi lần 1; 229: đổi lần 2; 230: đổi lần 3). Mean = 98,482/31 = **3,177 s** (từ 3,252 s). **ĐẠT (≤ 5 s): 28/31** (6,688 s, 6,734 s và 8,874 s vượt).
- Thuộc 1 (click→loaded) / thuộc 2 (decode) / phần dư (fetch+setup): long 2.266,8/1.991/~181 ms; a 3.177,7/2.302/~675 ms; b 2.808,2/2.005/~693 ms; c 2.718,5/1.895/~662 ms; d 2.835,2/2.160/~524 ms; smoke 3.435,2/2.931/~382 ms.
- **Ghi rõ cho P4-230 đối chiếu độc lập:** n=31; median 2,588 s (n lẻ — giá trị giữa thứ 16, KHÔNG phải trung bình cặp); mean 3,177 s; ĐẠT 28/31; điểm mới b-230 = 2,005 s (loadPreClick load1 1,02 < 1,2; boot #178, btime 1796349273), d-230 = 2,160 s (loadPreClick 0,47 < 1,2); a-230 KHÔNG tính (loadPreClick 2,36), c-230 KHÔNG tính (1,37); long-230 KHÔNG tính (quy tắc đứng: long không bao giờ tính — xem F-230-P3-8, P4-scratch đang tính long, CHƯA NGÃ NGŨ).

## §5. Sampler v2 — KHÔNG CHẠY (early-rate 0,0%)

- Early-rate sau pass a (03:17:01Z): long 0/10 + a 0/6 = **0/16 = 0,0% ≤ 15%** → theo luật (f)-221, **KHÔNG chạy sampler v2 cho b/c/d**. Watcher nền (early-rate-watcher230.sh, chạy từ 03:00:00Z) tự tính và ghi quyết vào early-rate230.log 03:17:01Z; KHÔNG tạo cờ `SAMPLER230-ON` (kiểm lại: file không tồn tại). Sampler chạy: long/a/b/c/d n=0 (đúng — cờ chưa bao giờ bật).
- Mẫu sampler: conc230-long/a/b/c/d n=0. Decode 230 có sampler: n=0; tương quan flush~sampler: không tính được (n=0). Flush chậm đợt 230 = 0 nên cũng không có gì để tương quan.
- **Chuỗi CHẠY (1 lần, đợt 229) DỪNG; early-rate 0,0% là thấp nhất từng ghi** (229: 71,4%; 228: 0,0%; 227: 0,0%) — lần thứ 3 early-rate = 0,0% trong 4 đợt gần nhất. Lưu ý: early-rate 0,0% đi cùng decode nhanh toàn đợt (flush max ph1 chỉ 4,026 ms ở a #1) — early-rate phản ánh đúng tải lúc decode, không phải lúc chờ.

## §6. Drift — 74 cụm (229: 107), chẩn đoán-only

Số cụm từ dive script (S2) — khớp P4-230 từng số (xem đối chiếu dưới). Thống kê |drift| trong bảng là thước THO của analyze230 (ghi rõ); thước S2 của dive ghi ở cuối mục.

| Pass | Cụm drift (S2) | Mẫu over-bar S2 (nOverBar) | Mẫu in-pass |
|---|---|---|---|
| long | 19 | 124 | 7,969 |
| a | 15 | 96 | 4,446 |
| b | 12 | 77 | 4,503 |
| c | 18 | 187 | 4,785 |
| d | 10 | 124 | 4,648 |
| **Tổng** | **74** | **608** | **26,351** |

- Cụm GIẢM mạnh so với 229 (107 → 74); mẫu over-bar S2 giảm (673 → 608); mẫu in-pass TĂNG MẠNH (15,836 → 26,351 — lấy mẫu nhanh trở lại khi decode nhẹ: long 7,969 mẫu so với 4,265 đợt 229).
- Chi tiết THO (analyze230): long n=7,969 med=0,104 p90=0,315 max=0,611 (FROZEN 124, MOVING 0); a n=4,446 med=0,126 p90=0,348 max=0,778 (FROZEN 94, MOVING 2); b n=4,503 med=0,130 p90=0,322 max=0,604 (FROZEN 77, MOVING 0); c n=4,785 med=0,133 p90=0,381 max=0,826 (FROZEN 181, MOVING 6); d n=4,648 med=0,122 p90=0,333 max=0,926 (FROZEN 117, MOVING 7).
- **Đối chiếu chéo với P4-230 (ĐÃ CÔNG BỐ — `docs/PHASE9_ROUND230_P4_LIMITS.md` 32.800 B / `e928aae2`, §7) — KHỚP:** inPass từng pass khớp từng số (long 7,969; a 4,446; b 4,503; c 4,785; d 4,648 — drift230-p4.log); số cụm dive khớp từng số (long 19, a 15, b 12, c 18, d 10 — longA230-dive-*-p4.log); over-bar S2 khớp từng số (124/96/77/187/124); med/max THO khớp từng số; **CHỈ LỆCH p90 THO của pass a: P3 = 0,348, P4 = 0,341 (chênh 7 ms — khác phương pháp nội suy phân vị; med/max giống hệt nhau)**. Xem F-230-P3-9. (P4 §7 ghi "số cụm giảm ở mọi pass" — thực tế a GIỮ 15 = 15, không giảm; chỉ là cách diễn đạt của P4, số liệu đúng.)
- **THO vs S2 (điều tra, không tự sửa số bên kia):** thước THO của analyze230 (không lọc lag) cho over-bar long 124, a 96, b 77, c 187, d 124 — **KHỚP S2 từng số, chênh 0 mẫu ở cả 5 pass** (đợt 229 chênh 0/0/2/6/2; đợt 228 chênh ≤1). Lag counts S2: long 13, a 10, b 3, c 6, d 5 (stale 5/7/1/4/3) nhưng không làm lệch over-bar lần này. Bảng §6 trên dùng số S2 theo tiền lệ 228/229. Số THO ghi đầy đủ ở đây để đối chiếu; drift chỉ chẩn đoán, không ảnh hưởng verdict.

## §7. Re-decode [270,300] — lần 2 nhanh hơn 3/5

| Pass | Lần 1 (decode / flush) | Lần 2 (decode / flush) | Chênh tổng |
|---|---|---|---|
| long | 1,991 ms / 1,587 ms | 2,104 ms / 1,694 ms | **+113 ms (chậm hơn)** |
| a | 2,302 ms / 1,819 ms | 1,605 ms / 1,154 ms | **−697 ms (nhanh hơn)** |
| b | 2,005 ms / 1,598 ms | 2,223 ms / 1,616 ms | **+218 ms (chậm hơn)** |
| c | 1,895 ms / 1,494 ms | 1,596 ms / 1,105 ms | **−299 ms (nhanh hơn)** |
| d | 2,160 ms / 1,802 ms | 1,865 ms / 1,490 ms | **−295 ms (nhanh hơn)** |
| smoke | 2,931 ms / 2,498 ms | 1,783 ms / 1,325 ms | −1,148 ms (không tính vào 5 pass) |

- 3/5 nhanh hơn (229: 5/5; 228: 4/5); median 5 cặp mới −295 ms. Cộng dồn 217–230: **48/70 cặp** lần 2 nhanh hơn (229: 45/65). Chênh lệch chủ yếu ở flush (a −665 ms; c −389 ms; d −312 ms); long/b flush lần 2 chậm hơn (+107 ms / +18 ms) nên tổng chậm hơn.
- Long và b là 2 pass lần 2 chậm hơn — cả hai đều là pass chạy lúc tải decode thấp nhất (decode lần 1 đã nhanh: 1,991 ms / 2,005 ms), phù hợp giả thuyết dao động flush theo tải/lập lịch, không phải nội dung cửa sổ.

## §8. Luật cờ DECODE — P3: 0 vi phạm

- Cờ `DECODE-MEASURING` dựng trước mỗi probe, gỡ ngay sau khi probe xong (6/6 pass: smoke 02:48–02:51Z; long 02:51–02:56Z; a 03:12–03:16Z; b 03:31–03:35Z; c 03:36–03:40Z; d 03:42–03:46Z — tất cả trên #178). `W1-ACTIVE` kiểm ở cả 3 đường (`repo-1/`, `hidden_files/`, `round230-t4/`) trước mọi bước nặng. Không còn marker DECODE-MEASURING sót sau khi đóng (kiểm lại 03:46Z và 03:52Z).
- **Cửa W1 trong đợt (T4-230, chain-t4.log): 3 cửa, tất cả trong lúc chờ pass b** — **W1a 03:19:20–03:22:53Z** (attempt1), **W1b 03:24:01–03:27:34Z** (attempt2), **W1c 03:27:57–03:30:47Z** (attempt3, rc=2). P3 phát hiện đúng cả 3 qua log: W1a/W1b làm log poll của pass b im lặng (say() tự ẩn khi có W1 — P3 kiểm marker trực tiếp lúc 03:21:46Z và 03:25:51Z, thấy cả 3 đường đều có); W1c phát hiện trong vòng GOOD2 (log 03:31:07Z "W1 mo giua GOOD2 — da cho xoa + 10 s, reset GOOD2"). Pass b trip 03:27:10Z trong lúc W1b còn mở (đóng 03:27:34Z) nhưng trip chỉ là ghi nhận đủ load, CHƯA launch; script kiểm W1 sau trip rồi mới vào GOOD2 — W1c mở 03:27:57Z giữa GOOD2 nên GOOD2 chờ xóa + 10 s, reset, kiểm lại load; launch 03:31:52Z SAU khi cửa thứ ba đóng. (P4-230 §5 ghi trip 03:27:42Z — đó là giờ dòng "chay pass normal-b" trong probe log; trip GOOD 3/3 thực tế 03:27:10Z, kiểm lại trước chạy 03:27:40Z.) **Không probe nào launch trong cửa; không file nào của P3 ghi trong cửa** (`abortedW1=false` và `wroteDuringW1=false` ở cả 6 JSON). Pass a/c/d không gặp W1 nào trong lúc chờ hay lúc chạy (log probe không có dòng W1; JSON abortedW1=false). Yên #97: **KHÔNG ĐẠT** (0/1 lượt hợp lệ, cả 3 attempt fail-closed — T4-230, `docs/PHASE9_ROUND230_T4_LIMITS.md` 57.625 B / `c6567e10`, §1); P3 chỉ ghi nhận, không đóng góp số liệu yên.
- **Nguồn tải nền trong lúc chờ pass a:** load1 duy trì 2–5 trong suốt 900 s chờ (03:00–03:11Z) — các luồng khác đợt 230 làm việc nặng; pass a hết 900 s chờ mới launch best-effort. Lúc decode thì tải hạ (decode max 4,4 s) — tải tranh chấp tập trung ở pha chờ/chuẩn bị, không phải pha decode. Pass b GOOD2 reset liên tục do load1 ≥ 1,2 (03:28–03:31Z) rồi launch ở 0,70.
- **Watcher early-rate:** chạy nền từ 03:00:00Z, đợi "normal-a OK" trong driver-230.log, tính early-rate 03:17:01Z (0/16 = 0,0%), quyết KHÔNG chạy sampler, không tạo cờ — đúng luật (f)-221. Watcher chỉ đọc log + ghi early-rate230.log (không ghi trong cửa W1 — lúc 03:17:01Z không có W1 nào mở).

## §9. Boot — tsc/suite/smoke + 5 pass đo đều trên boot #178 (đã xác nhận)

- **#178 (ĐÃ XÁC NHẬN bởi parent §14.2-229 (s)(11) + đính chính §158):** btime 1796349273 (01:54:33Z 04/12/2026), boot_id `82de4239-39c8-4f07-a689-31c28de49855`. Toàn bộ công việc P3 đợt 230 (tsc 02:46Z, suite 02:48Z, smoke 02:48–02:51Z, driver 02:51–03:46Z) chạy trên boot này; cả 6 JSON ghi `boot.btime=1796349273`, `bootId=82de4239`, `boot.num=null` (num null vì BOOT_NUM không truyền vào probe — số hiệu #178 ghi trong LIMITS này theo xác nhận của parent, như tiền lệ 229). **KHÔNG có reboot giữa đợt** (btime hiện tại lúc đóng vẫn 1796349273). #177 sống 7.430 s (23:50:43Z → 01:54:33Z).
- POSTBOOT #178 — T56-230 phụ trách (không phải P3). ENOSPC boot #178 FINAL — T2-230 phụ trách (không phải P3).

## §10. W1 — P3 không tương tác

- P3 không chạy nặng trong 3 cửa W1 lúc chờ pass b (xem §8 — chỉ chờ, không launch, không ghi file). P3 không đóng góp số liệu yên đợt này (T4-230 phụ trách yên #97).

## §11. Quan sát

- **Flush chậm VỀ 0 nhưng J live vẫn 0 trượt:** ph1 0/34 (từ 27/43); mọi pha 0/49 (từ 35/63). Đây là đợt thứ 2 có 0 flush chậm trong 5 đợt gần nhất (227: 0/34, 0/49; 228: 2/34, 2/50; 229: 27/43, 35/63). Decode chậm nhất đợt chỉ 4,402 ms nhưng preload tối thiểu lúc đó là 15,000 s nên biên vẫn ≥ 10,5 s. Early-rate 0,0% + sampler KHÔNG chạy là hệ quả trực tiếp của decode nhanh, không phải lỗi đo (long/a đủ 16 decode pha 1, tất cả flush < 4,1 s).
- **Sampler TẮT trở lại sau đúng 1 đợt chạy:** early-rate 0,0% (thấp nhất từng ghi, lần thứ 3 = 0,0% trong 4 đợt). Chuỗi CHẠY (1 lần, 229) DỪNG. Với n=0 mẫu mới, F-226-P3-7 (đề xuất ĐÓNG ở 229 — parent chưa phán trong §14.2-229) vẫn chờ quyết parent; đợt 230 không thêm bằng chứng mới cho finding đó.
- **N11b +2 điểm, median ĐỔI lần thứ 3 liên tiếp:** 2,592 → 2,588 s (−4 ms). Cả hai điểm mới đều dưới 2,2 s. ĐẠT 28/31 — tỷ lệ đạt 90,3% (26/29 = 89,7% đợt 229). **LƯU Ý ĐỐI CHIẾU:** P4-scratch tính n=32 (cộng long-230 1,991 s) — xem F-230-P3-8; số P3 (n=31) theo quy tắc đứng "long không bao giờ tính".
- **D-sàn12 H3 thử nghiệm — đợt thứ ba:** 0/608 miss trên toàn pool; miss mới đợt 230 = 0/29 dưới cả D12/H3/H2. H3 nâng preload thật ở 192/608 rebuild (31,6% — khớp 188/579 = 32,5% của 229; +4 lần nâng từ 29 rebuild mới, đều là a #2–#5 với preload 14,206 s), preload TB 15,88 s (+1,60 s so với D12). H2 nâng 351/608 (57,7% — khớp 347/579 = 59,9% của 229), TB 18,04 s (+3,76 s). H3 vẫn rẻ bằng nửa H2 với cùng 0 miss; biên nhỏ nhất khi đủ: H3 0,639 s, H2 1,086 s, D12 0,391 s — đều KHÔNG ĐỔI. J12 phân biệt thật +1 (a #2: preload J12 14,206 s — chứng tỏ hệ số 3× vẫn cần cho decode 4,402 s dù sàn 12 s đã đủ cho chính decode đó).
- **J15 biên 0,318 s KHÔNG ĐỔI** (226-c #7 vẫn là hẹp nhất lịch sử); J15 vẫn 0/608. Không rebuild 230 nào suýt trượt J15 (biên hẹp nhất đợt là 10,598 s ở a #1). **Mọi ứng viên A–J đều KHÔNG trượt thêm** — đợt đầu tiên kể từ khi pool vượt 500 rebuild mà không ứng viên nào trượt thêm.
- **RMS=0 (A) = 0 mẫu ở cả 6 pass** — đợt thứ 2 liên tiếp sạch hoàn toàn (229 cũng 0 mẫu); (B) = 0 ở cả 6 pass.
- **playFalse 0 ở cả hai pha, cả 6 pass** — chuỗi sạch pha 2 = 4 đợt (227–230); pha 1 giữ 0/6 đợt thứ 8 liên tiếp (223–230).
- **Re-decode lần 2:** 3/5 nhanh hơn (long/b chậm hơn); cộng dồn 48/70. Chỉ long/b có flush lần 2 chậm hơn (+107 ms / +18 ms) — cả hai đều là pass có decode lần 1 nhanh nhất đợt.
- **J live 29 rebuild — bằng đợt 228 (29), ít hơn đợt 229 (38)** vì decode nhanh kích hoạt ít rebuild hơn (long 9 rebuild so với 13 đợt 229; a/b/c/d 5 mỗi pass so với 6–7); playOk pha 1 cao hơn (long 415, a–d 251–254) nhờ lấy mẫu nhanh (in-pass 26,351 so với 15,836 đợt 229).
- **Drift giảm mạnh (74 cụm, từ 107)** nhưng chỉ chẩn đoán: lấy mẫu nhanh + tải decode nhẹ làm drift dao động ít hơn; THO–S2 khớp từng số lần đầu tiên (chênh 0 mẫu cả 5 pass).

## §12. Findings + bàn giao cho T10

- **F-230-P3-1:** Sampler v2 KHÔNG CHẠY (early-rate 0,0% = 0/16 ≤ 15%) — chuỗi CHẠY (1 lần, 229) DỪNG; lần thứ 3 early-rate = 0,0% trong 4 đợt gần nhất. Mẫu: long/a/b/c/d n=0.
- **F-230-P3-2:** N11b +2 điểm (b 2,005 s; d 2,160 s); n 29 → 31, median 2,592 → **2,588 s (ĐỔI — chuỗi đổi = 3)**, mean 3,252 → 3,177 s, ĐẠT 28/31. a/c mất điểm ở khoảng launch→click (launch 0,73/0,26 → click 2,36/1,37).
- **F-230-P3-3:** Flush chậm VỀ 0 (ph1 0/34, mọi pha 0/49 — từ 27/43 và 35/63 đợt 229); decode max ph1 chỉ 4,402 ms (thấp nhất kể từ 208); nguyên nhân là tải lúc decode thấp, không phải hồi quy code; early-rate 0,0% kích hoạt KHÔNG chạy sampler đúng luật (f)-221.
- **F-230-P3-4:** RMS=0 (A) = 0 mẫu ở cả 6 pass, (B) = 0 mọi pass — đợt thứ 2 liên tiếp sạch hoàn toàn; PFR 0/165 lũy kế.
- **F-230-P3-5:** playFalse 0 mọi pha mọi pass — chuỗi sạch pha 2 = 4 đợt; pha 1 0/6 đợt thứ 8 liên tiếp (223–230).
- **F-230-P3-6:** Re-decode 3/5 nhanh hơn (long +113 ms, b +218 ms chậm hơn); cộng dồn 48/70.
- **F-230-P3-7:** D-sàn12 H3 THỬ NGHIỆM đợt 3 — 0/608 miss (D12 vẫn 2/608); H3 nâng thật 192/608 (31,6%), TB 15,88 s (+1,60 s); H2 nâng thật 351/608 (57,7%), TB 18,04 s (+3,76 s); miss mới 0/29 dưới cả 3 quy tắc; J12 phân biệt thật +1 (a #2, preload J12 14,206 s). H3 vẫn rẻ bằng nửa H2 với cùng 0 miss — chưa có bằng chứng mới chống H3; thử nghiệm tiếp tục (parent quyết).
- **F-230-P3-8 (MÂU THUẪN ĐỐI CHIẾU — CHƯA NGÃ NGŨ, chờ parent/T10 phán):** P4-230 ĐÃ CÔNG BỐ (`docs/PHASE9_ROUND230_P4_LIMITS.md` 32.800 B / `e928aae2`, §8 + F-230-P4-3) tính N11b **n=32, median 2,532 s, mean 3,140 s, ĐẠT 29/32** — khác P3 (n=31, median 2,588 s, mean 3,177 s, ĐẠT 28/31) ở ĐÚNG 1 điểm: **long-230 = 1,991 s** (loadPreClick 0,91 < 1,2). Lập luận P4 (F-230-P4-3): (1) luật đứng chỉ đặt ngưỡng loadPreClick < 1,2, không loại pass nào; (2) script n11b của P4 (lineage từ P4-222 §8) lặp `["long","a","b","c","d"]` và ĐÃ đánh giá long ở 229 §8 (long-229 KHÔNG eligible vì load 4,37 — chứng tỏ long vẫn được xét, chỉ là chưa bao giờ eligible trước 230); (3) long-230 là phép đo hợp lệ cùng đại lượng (decode cửa sổ đầu, cùng clip, cùng thủ tục) dưới tải thấp 0,91. Lập luận P3: quy tắc đứng của P3 (229 §4, brief 230, mọi đợt trước) ghi rõ **"long không bao giờ tính"** — long là pass drift/R2 không chờ máy rảnh, không phải pass đo N11b; script final230.py của P3 chỉ lặp `("a","b","c","d")` theo đúng quy tắc đó. P3 GIỮ n=31 theo quy tắc đứng; KHÔNG tự sửa số P4. Parent/T10 phán: (i) giữ quy tắc đứng (n=31), hay (ii) đổi quy tắc cho long được tính khi loadPreClick < 1,2 (n=32). Baseline n=29 / tổng 94,317 s / median 2,592 s khớp nhau ở cả hai bên — chỉ khác ở điểm long. Chuỗi median đổi = 3 theo CẢ hai cách (2,592 → 2,588 hay 2,592 → 2,532 đều ĐỔI). Lưu ý nhỏ: danh sách đã sắp ở P4 §8 chèn thêm **2,532** (giá trị median, không phải điểm đo) vào giữa 2,588 và 2,592 — hiển thị thừa 1 giá trị so với 32 điểm thật trong `n11b230-p4.log` (dữ liệu gốc đúng, chỉ lỗi trình bày).
- **F-230-P3-9 (LỆCH NHỎ, chẩn đoán-only):** p90 THO pass a: P3 = 0,348, P4-scratch = 0,341 (chênh 7 ms — khác phương pháp nội suy phân vị; med/max giống hệt). Mọi số drift còn lại khớp từng số (inPass, kept, cụm, over-bar, med, max). Drift chỉ chẩn đoán, không ảnh hưởng verdict.
- **F-230-P3-10:** Dọn profile XONG — 6 profile đợt 230 (433.339.143 B) đã xóa; `tmp-round230-p3-profiles/` KHÔNG còn.
- **F-230-P3-11:** Drift 74 cụm (từ 107; S2 khớp P4 từng số; inPass khớp từng số); THO vs S2 khớp từng số ở cả 5 pass (chênh 0 mẫu — lần đầu tiên); bảng §6 dùng số S2 theo tiền lệ 228/229.
- **F-230-P3-12:** Cửa W1 ×3 trong lúc chờ pass b (T4-230 chain-t4.log: W1a 03:19:20–03:22:53Z, W1b 03:24:01–03:27:34Z, W1c 03:27:57–03:30:47Z) — P3 chờ đúng luật, 0 vi phạm W1/DECODE. Pass b trip 03:27:10Z trong lúc W1b còn mở (đóng 03:27:34Z) nhưng trip chỉ ghi nhận đủ load, CHƯA launch; launch 03:31:52Z sau khi W1c đóng + GOOD2 đủ 3 lần.
- **F-230-P3-13:** J live 29/29 (bằng 228 do decode nhanh); J15 0/608 biên 0,318 s không đổi; D 2/608 không đổi; mọi ứng viên A–J 0 trượt mới; decode max 4,402 ms thấp hơn hẳn 228 (7,600 ms) và 229 (12,182 ms).
- **F-230-P3-14:** F-226-P3-7 (đề xuất ĐÓNG ở 229 — tương quan flush~sampler yếu) VẪN CHỜ parent phán (§14.2-229 không nhắc tới); đợt 230 không thêm mẫu sampler mới (n=0) nên không có bằng chứng mới.
- **Cho T10/parent:** (i) P4-230 đối chiếu N11b: P3 n=31 / median 2,588 / mean 3,177 / ĐẠT 28/31 (b-230 = 2,005 s, d-230 = 2,160 s; a-230 KHÔNG tính (2,36), c-230 KHÔNG tính (1,37), long-230 KHÔNG tính theo quy tắc đứng); **P4 ĐÃ CÔNG BỐ n=32 / median 2,532 / mean 3,140 / ĐẠT 29/32 (cộng long-230 1,991 s; F-230-P4-3) — MÂU THUẪN CHƯA NGÃ NGŨ, xem F-230-P3-8**; drift 74 cụm + overBar S2 608 khớp từng số (P4 §7, trừ p90 THO a lệch 7 ms — F-230-P3-9); playFalse 0 cả hai pha (P4 §9 khớp); flush chậm 0 (P4 §6: 0/34 ph1, 0/49 mọi pha — khớp); H3 0/608, J12 phân biệt thật 16, A-R2-gốc +0 miss (P4 §10/§11 khớp từng số); PFR 0 cả hai bên (mẫu số lũy kế khác nhau theo quy ước đếm — P3: 0/165; P4: 0/157 kể cả smoke — không phải mâu thuẫn dữ liệu); "tiếng đầu" idx lệch ±1 giữa P3 (ngưỡng rms > 0: d idx 117, smoke idx 120) và P4 (ngưỡng rms > 0,1: d idx 118, smoke idx 121) — RMS=0 (A) = 0 cả hai cách; playClamped ph1 27 / ph2 24 (P4 §5/§9, chỉ ghi nhận). (ii) Nguồn quyết đợt 229: aggregate-229 BẢN PARENT 48.093 B / `753aaa89` (§14.2-229, 19 bullet (a)–(s); đợt sạch thứ 21; tổng điền sẵn GIỮ 32; parent-229 = 271); GAP sau §158 + đính chính = 1.582.651 B / `94fcb746`, 2.945 dòng (§158 parent viết trực tiếp theo (r)-229). (iii) Số đếm P3 đợt 230 để T10 cộng dồn: J live 29/29; J15 0/608; D 2/608; H3 0/608 (nâng thật 192/608); H2 0/608 (nâng thật 351/608); N11b +2 (n 31 — hoặc n 32 nếu parent phán long được tính, xem F-230-P3-8); playFalse ph1 0/6, ph2 0/6; RMS=0 (A) 0, (B) 0; PFR 0/165; drift 74 cụm (S2, khớp P4); sampler KHÔNG CHẠY (early-rate 0,0%); boot #178 (btime 1796349273, boot_id `82de4239`); W1 ×3 (T4-230); dọn profile 433.339.143 B. (iv) (q) theo brief mở: T10-230 trước 271 → sau 272; điều phối-230 = 273; parent-230 trước 273 → sau 274. (v) **Đối chiếu chéo P4-230 ĐÃ HOÀN TẤT** (P4 công bố `docs/PHASE9_ROUND230_P4_LIMITS.md` 32.800 B / `e928aae2` lúc ~03:57Z — mọi số khớp từng số TRỪ N11b (F-230-P3-8) và p90 THO a lệch 7 ms (F-230-P3-9); xem (i)).

## §13. Stage (không push) — 3 file text, liệt kê trong `phase9-round230-p3.txt` (NUL-delimited, gồm cả `.done`)

Xác minh stage theo bài học (k)-229: chạy `md5sum` TRÊN ĐƯỜNG repo-1 sau khi ghi + ghi mtime bản repo-1 vào bảng dưới (không đếm file chỉ tồn tại trong hidden_files):

| File (đường repo-1 tương đối) | Size | md5 (đo trên đường repo-1) | mtime bản repo-1 |
|---|---|---|---|
| `docs/PHASE9_ROUND230_P3_LIMITS.md` (file này) | — | — (xem ghi chú) | — (xem ghi chú) |
| `docs/PHASE9_ROUND230_P3_LIMITS.md.done` (0 B) | 0 B | `d41d8cd9` (md5 của file rỗng) | tạo cùng lúc stage |
| `benchmarks/reverse230/audio-probe-230.mjs` (mới — bản sao probe 229, đổi 229→230) | 30.796 B | `229446adefbf7065fcd8885d1cd0954f` | 2026-12-04 02:45:18Z |

- Ghi chú: md5/size/mtime cuối của chính LIMITS này do T10/parent xác minh từ đĩa (không tự ghi md5 của chính mình trong file — tự tham chiếu).
- **KHÔNG PUSH.** Batch chờ user push từ main chat.
