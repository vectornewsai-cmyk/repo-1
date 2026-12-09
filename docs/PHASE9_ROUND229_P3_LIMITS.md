# P3 đợt 229 — DECODE: J live + J15 offline + N11b + D-sàn12 THỬ NGHIỆM H3 (đợt 2) + sampler v2 CHẠY LẠI + dọn profile

- **Đợt:** 229 — Editing Core, Audio Mixer, đợt thứ 39 theo hướng mới (user 25/11/2026).
- **Mở:** cron 06:35 +07 04/12/2026 (23:35:51Z 03/12). **Đóng P3:** ~01:20Z 04/12/2026 (hạn cứng 02:35:51Z; hạn cờ ~02:00Z).
- **NGUỒN QUYẾT ĐỢT 228 (parent đã viết §14.2-228 — KHÔNG còn trống):** aggregate-228 lúc mở 46.426 B / `7d049c85` (§14.2 TRỐNG); lúc P3 kiểm lại 01:07Z đã là **70.124 B / `3bac7015e391f3dd81c99ba1555a9158`** — parent đã viết §14.2 (a)–(s): verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG; **đợt sạch thứ 20** (provenance: §14.2 trống khi parent đọc); tổng điền sẵn GIỮ 32; **boot #176 ĐÃ XÁC NHẬN** (btime 1796333938, boot_id `ff7da2af` — (m)); (s)(3) giao P3/P4-229: theo dõi H3 giữ 0 miss khi pool lớn thêm (đang 0/541); live preload ở pass d; sampler v2 TẮT lần 2 liên tiếp — theo dõi có bật lại không; RMS=0 (A) = 1 mẫu ở pass d (idx 1495) — theo dõi; N2a GIỮ CHƯA (lần 32). (i) **E-247 ĐÓNG** (balloon #176 chạm đúng CEIL trong lúc quan sát); (h) **DECODE 6 → 9** (3 vi phạm đợt 228: F-228-P1-2 ×2 + F-228-T56-1(1)). P3 dùng §14.2-228 bản parent này làm nguồn (đã đọc đầy đủ (a)–(s)), KHÔNG dùng §14.1 của T10 làm quyết.
- **GAP ĐỔI GIỮA ĐỢT (append HỢP PHÁP — theo tiền lệ 225/226/227/228):** lúc mở GAP = 1.555.669 B / `6eb7fcdf` (2.926 dòng, §156 của T01-228). Lúc P3 kiểm 01:07Z GAP = 1.567.657 B / `21e7198c801951960d53f5c193b20259` (2.934 dòng): T01-229 append **§157** (sau §156 ở dòng 2920; §157 ở dòng 2927; +11.988 B / +8 dòng; tóm tắt tạm đợt 228 theo §14.1 của T10, ghi rõ chưa có quyết parent). Parent (r)-228 **CHẤP NHẬN §157** làm tóm tắt đợt 228 (survey boot #176 của T01-229 lúc 23:43–23:44Z được chấp nhận: lúc đó boot hiện tại vẫn là #176, KHÔNG có reboot mới — reboot xảy ra SAU đó, xem §9). §156 KHÔNG ĐỔI. Đây là append hợp pháp của T01, không phải viết lại — P3 tiếp tục và dùng GAP mới làm nguồn. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.
- **REBOOT GIỮA ĐỢT (runtime restart ~23:51Z):** tsc/suite/smoke chạy trên **#176** (xác nhận bởi parent); cả 5 pass đo (long/a/b/c/d) chạy trên **boot #177** (điều phối-229 xác nhận ~00:12Z 04/12; P4-229 cũng ghi #177) — btime **1796341843** (= 23:50:43Z), boot_id `e67a2f23-0c76-463e-97ea-a5036c42995b`; **#176 sống 7.905 s** (21:38:58Z → 23:50:43Z). Pipeline nền của P3 chết cùng restart (xem §8, F-229-P3-13); không mất dữ liệu đo nào. JSON probe ghi `boot: {num: null, ...}` — `num` null vì số hiệu chưa có lúc P3 setup script (trước khi điều phối xác nhận); số hiệu #177 ghi trong LIMITS này theo xác nhận của điều phối, parent quyết chính thức lúc đóng.
- **Bundle:** `apps/web/dist/assets/index-B1Jbdgz2.js`, md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.
- **Cửa sổ J15:** 15 s + 3× (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` = 15, không đổi).
- **Kết quả đo:** tsc exit 0 (23:44:23–23:46:07Z, trên #176); suite 139/139 PASS (23:46–23:48:29Z, trên #176); smoke exit 0 (23:48:29–23:50:33Z, trên #176, loadPreClick 8,91); driver 23:52:59Z–00:59:13Z (trên #177); 6/6 pass OK att1 (long 23:58:45Z; a 00:33:18Z; b 00:42:58Z; c 00:51:51Z; d 00:59:13Z).

## §1. Bảng tóm tắt

| Hạng mục | Đợt 229 | Đợt 228 |
|---|---|---|
| J live | **38/38 rebuild pha 1, 0 trượt** (long 13, a 6, b 6, c 7, d 6) — kỷ lục rebuild/đợt | 29/29 |
| J15 offline | **0/579, biên 0,318 s KHÔNG ĐỔI** (228: 0/541) | 0/541, biên 0,318 s |
| D-sàn12 | **2/579, KHÔNG trượt thêm** | 2/541, KHÔNG trượt thêm |
| D-sàn12 H3 (thử nghiệm, đợt 2) | **0/579**; nâng preload thật 188/579 (32,5%); TB 16,06 s | 0/541; nâng thật 174/541 (32,2%); TB 15,91 s |
| D-sàn12 H2 (dự phòng) | **0/579**; nâng preload thật 347/579 (59,9%); TB 18,32 s | 0/541; nâng thật 317/541 (58,6%); TB 18,06 s |
| N11b | **+1 điểm (a — 6,688 ms)** — n 28→**29**, median 2,590→**2,592 s (ĐỔI — chuỗi đổi = 2)**, mean 3,130→**3,252 s**, ĐẠT **26/29** | +4 điểm; n 24→28; median 2,590 s (ĐỔI, chuỗi = 1); ĐẠT 26/28 |
| Sampler v2 | **CHẠY cho b/c/d** (early-rate 71,4% > 15%) — **LẦN ĐẦU chạy kể từ đợt 226**; chuỗi TẮT (2 lần) DỪNG | KHÔNG CHẠY (early-rate 0,0%) — TẮT lần 2 |
| Flush chậm ≥ 6 s | pha 1 **27/43** (từ 2/34); mọi pha **35/63** (từ 2/50) — BÙNG NỔ do tải máy | pha 1 2/34; mọi pha 2/50 |
| RMS=0 sau tiếng đầu, pha 1 | (A) **0 mẫu** (từ 1 mẫu ở d đợt 228); (B) chuỗi ≥3 = **0** ở cả 6 pass | (A) 1 mẫu (d); (B) 0 |
| PFR (partial fail / load) | **0 rec có pfr ở cả 6 pass**; lũy kế **0/159** lần load (+6/đợt) | 0/153 |
| playFalse | pha 1: **0 ở cả 6 pass**; pha 2: **0 ở cả 6 pass** — chuỗi sạch pha 2 = 3 đợt | pha 1: 0/6; pha 2: 0/6 (chuỗi = 2) |
| Cụm drift (S2, khớp P4) | long 35, a 15, b 24, c 22, d 11 — **tổng 107** | tổng 74 |
| RE-DECODE [270,300] lần 2 nhanh hơn | **5/5** (long −3,148 ms; a −3,556 ms — KỶ LỤC; b −34 ms; c −278 ms; d −160 ms); cộng dồn 217–229: **45/65 cặp** | 4/5; cộng dồn 40/60 |
| tsc / suite | 0 lỗi / 139/139 PASS | 0 lỗi / 139/139 PASS |
| Smoke | PASS; decode đầu 5,024 ms ở loadPreClick 8,91 (trên #176) | PASS; decode đầu 3,135 ms ở loadPreClick 2,89 |

## §2. J live — 38/38 rebuild pha 1, 0 trượt

| Pass | Boot | Rebuild ph1 | Trượt | Decode max ph1 | Decode đầu | Biên hẹp nhất |
|---|---|---|---|---|---|---|
| long | #177 | 13 | 0 | 12,182 ms | 9,489 ms | 7,713 s (#12: decode 8,899 ms, preload 16,612 s) |
| a | #177 | 6 | 0 | 8,931 ms | 6,688 ms | 7,874 s (#2: decode 7,126 ms, preload 15 s) |
| b | #177 | 6 | 0 | 10,216 ms | 4,183 ms | 7,492 s (#1: decode 7,508 ms, preload 15 s) |
| c | #177 | 7 | 0 | 8,760 ms | 3,478 ms | 6,240 s (#4: decode 8,760 ms, preload 15 s) |
| d | #177 | 6 | 0 | 7,699 ms | 3,955 ms | 7,301 s (#4: decode 7,699 ms, preload 15 s) |
| **Tổng** | — | **38** | **0** | — | — | **hẹp nhất đợt: c #4, 6,240 s** |

- Chuỗi decode pha 1 (ms): long [9.489, 5.939, 6.078, 8.292, 7.441, 7.500, 12.182, 9.286, 8.536, 7.125, 8.328, 5.204, 8.899, 8.594]; a [6.688, 4.259, 7.126, 8.931, 3.222, 7.113, 7.567]; b [4.183, 7.508, 10.216, 6.381, 4.274, 6.870, 7.737]; c [3.478, 7.287, 7.141, 3.860, 8.760, 7.567, 5.644, 4.114]; d [3.955, 7.601, 7.610, 3.999, 7.699, 3.031, 7.332].
- Pha 2 (chẩn đoán, không tính vào J live): rebuild long 3 (max 8,843 ms), a 3 (max 7,612 ms), b 3 (max 9,483 ms), c 2 (max 9,280 ms), d 4 (max 7,742 ms); re-decode [270,300] 1/pass: long 6,341 ms, a 3,132 ms, b 4,149 ms, c 3,200 ms, d 3,795 ms.
- playOk (pha 1): long 392, a 228, b 222, c 216, d 225, smoke 91. playFalse pha 1 = 0 ở cả 6 pass; playFalse pha 2 = 0 ở cả 6 pass (xem §11).
- **Decode chậm toàn đợt — kỷ lục mới:** decode max ph1 12,182 ms (long #6) vượt kỷ lục cũ 7,600 ms (d-228); a/b/c/d đều có decode ≥ 8,7 s. Nguyên nhân là tải máy tranh chấp nặng XUYÊN SUỐT đợt (P1-229 vite build ×2 + ffmpeg render, P2-229 pan Chrome, vite preview, T4/T8 — xem §8), không phải hồi quy code (bundle không đổi từ đợt 214). Dù vậy preload (sàn 15 s + hệ số 3×, trần 25 s) vẫn đủ — biên hẹp nhất đợt 6,240 s (c #4), mọi pass ≥ 7,3 s trừ c. J live không trượt.
- Long chạy ngay sau reboot trên #177 (load lúc mở 4,37; decode đầu 9,489 ms — chậm nhất trong các decode đầu từ đợt 208). Pass a chờ máy rảnh + 3 cửa W1 nên launch muộn (00:29:13Z) nhưng decode đầu 6,688 ms vẫn là điểm N11b duy nhất của đợt.
- Smoke decode đầu 5,024 ms ở loadPreClick 8,91 (trên #176, máy nặng lúc mở đợt); smoke không vào pool.

## §3. J15 offline — 0/579, biên 0,318 s KHÔNG ĐỔI (pool 208–229)

Pool 100 file (95 file đợt 208–228 + 5 file mới long/a/b/c/d; smoke không vào pool), 579 rebuild (541 + 38).

| Ứng viên | Trượt /579 | Đợt 228 (/541) | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2-gốc | 24 | 22 | 0,188 s |
| B — 2max3+1 | 9 | 9 | 0,453 s |
| C — 2med3+1 | 13 | 13 | 0,345 s |
| **D — sàn 12 s** | **2** | **2** | **0,391 s** |
| E — sàn 75% max | 21 | 19 | 0,107 s |
| F — 2max5+1 | 9 | 9 | 0,453 s |
| G — B+sàn 75% | 9 | 9 | 0,453 s |
| H — 2.5x+1 | 9 | 9 | 0,199 s |
| I — 3x+1 | 4 | 4 | 0,226 s |
| J — max(12, 3x+1) | **0** | 0 | **0,318 s** |
| **J15 — max(15, 3x+1)** | **0** | **0** | **0,318 s** |

- **Trượt mới: A +2, E +2 — CÙNG 2 rebuild (cả hai đều là trượt SÁT của R2-gốc): 229-c rebuild#4 (decode 8,760 s sau decode trước 3,860 s — preload-A = 2×3,860+1 = 8,720 s, thiếu đúng 40 ms) và 229-d rebuild#6 (decode 7,332 s sau 3,031 s — preload-A = 7,062 s, thiếu 270 ms).** D/J/J15 KHÔNG trượt thêm (sàn 12/15 s + hệ số 3× đã phủ). 2 trượt D vẫn là 224-a #1 và 226-c #7, không đổi.
- **Vọt decode (579 cặp kề):** max 6,61× KHÔNG ĐỔI (213-a #2); >2×: 42 cặp (228: 38; +4 mới — **229-a #5 2,21× (3,222 → 7,113 s), 229-c #1 2,10× (3,478 → 7,287 s), 229-c #4 2,27× (3,860 → 8,760 s), 229-d #6 2,42× (3,031 → 7,332 s)**); >3×: 7 (không đổi); >4×: 2 (không đổi); >7,5×: 0 (vạch cảnh báo (o2)-213 không chạm).
- J15 > 15 s: 287 rebuild (228: 258; +29 mới — long 13, a 4, b/c/d còn lại), vẫn **5 trường hợp phân biệt thật** (không thêm — không rebuild 229 nào có decode-sau > 15 s). J12 > 12 s: 348 rebuild (228: 313; +35 mới), **16 trường hợp phân biệt thật (+1 mới — long #6 decode 12,182 s; preload J12 lúc đó 23,500 s nên đủ)**.
- Flush pool: lần đầu ph1 n=82 (med 2,887 ms, mean 3,422 ms, max 12,685 ms); rebuild ph1 n=524 (med 4,120 ms, mean 4,707 ms, max 16,669 ms); re-decode ph2 n=77 (med 2,200 ms, mean 3,012 ms, max 11,486 ms); tất cả ph1 n=606 (med 3,727 ms, mean 4,533 ms, max 16,669 ms). Demux > 900 ms: 35 (KHÔNG ĐỔI +1 mới — **long rebuild #12: 1,114 ms**; max demux các pass khác < 900 ms). flush/tổng decode med 0,86 (không đổi). flush~load1mean r=+0,220 (n=874); flush~cpumean r=+0,381.
- Flush medians ph1 TĂNG so với 228 (lần đầu 2,748 → 2,887 ms; rebuild 3,730 → 4,120 ms; tất cả ph1 3,543 → 3,727 ms) — decode chậm toàn đợt (xem §2).

## §4. N11b — +1 điểm (a); median ĐỔI 2,590 → 2,592 s (chuỗi đổi = 2)

| Pass | Boot | Trip (load1) | Launch (load1) | Click loadPreClick | Decode đầu pha 1 | N11b? |
|---|---|---|---|---|---|---|
| long | #177 | — (P3 gốc, không chờ) | — | 4,37 | 9,489 ms | Không (long không bao giờ tính) |
| a | #177 | hết 900 s best-effort 00:13:32 (0,76); GOOD2 chờ 3 cửa W1 | 00:29:13 (0,89) | 1,01 | 6,688 ms | **CÓ — 6,688 ms** |
| b | #177 | trip 00:37:48, launch 00:38:50 (0,59 → 1,05) | 00:38:50 (1,05) | 2,18 | 4,183 ms | Không (loadPreClick ≥ 1,2) |
| c | #177 | trip 00:46:43, launch 00:47:45 (0,47 → 0,28) | 00:47:45 (0,28) | 1,42 | 3,478 ms | Không (loadPreClick ≥ 1,2) |
| d | #177 | trip 00:54:06, launch 00:55:08 (0,68 → 1,13) | 00:55:08 (1,13) | 5,90 | 3,955 ms | Không (loadPreClick 5,90 — vọt giữa launch và click, xem F-229-P3-2) |

- Chỉ 1 điểm mới trong đợt (228: 4 điểm; 227: 2 điểm) — b/c/d đều trượt cổng loadPreClick < 1,2 dù launch ở load thấp (b launch 1,05 → click 2,18; c launch 0,28 → click 1,42; d launch 1,13 → click 5,90). Khoảng launch→click (~17 s: khởi động Chrome + import + phát xuôi) nay là điểm yếu của phương pháp dưới tải tranh chấp — 3/4 pass mất điểm ở đó (228: 0/4 mất).
- Phân bố mới, n=29 (giây): 1,296 / 1,516 / 1,887 / 1,907 / 1,974 / 1,988 / 2,089 / 2,193 / 2,219 / 2,277 / 2,288 / 2,473 / 2,475 / 2,588 / **2,592** / 2,610 / 2,640 / 2,851 / 3,107 / 3,286 / 3,576 / 3,795 / 4,519 / 4,561 / 4,621 / 4,693 / **6,688** / 6,734 / 8,874.
- **Median (n lẻ = giá trị giữa thứ 15) = 2,592 s — ĐỔI từ 2,590 s đợt 228 (+2 ms).** Điểm mới duy nhất 6,688 s rơi vào đuôi trên nên median chỉ nhích 2 ms (n lẻ nên median là giá trị cũ thứ 15, không phải trung bình cặp giữa). Chuỗi median đổi = 2 (228: đổi lần 1; 229: đổi lần 2). Mean = 94,317/29 = **3,252 s** (từ 3,130 s). **ĐẠT (≤ 5 s): 26/29** (6,688 s, 6,734 s và 8,874 s vượt).
- Thuộc 1 (click→loaded) / thuộc 2 (decode) / phần dư (fetch+setup): a 8.097,4/6.688/~1.014 ms; b 6.614,1/4.183/~2.224 ms; c 5.819,2/3.478/~1.952 ms; d 5.075,0/3.955/~916 ms; long 12.908,9/9.489/~3.107 ms; smoke 5.886,7/5.024/~587 ms.
- **Ghi rõ cho P4-229 đối chiếu độc lập:** n=29; median 2,592 s (n lẻ — giá trị giữa thứ 15, KHÔNG phải trung bình cặp); mean 3,252 s; ĐẠT 26/29; điểm mới a-229 = 6,688 ms (loadPreClick load1 1,01 < 1,2; boot #177, btime 1796341843); b-229 KHÔNG tính (loadPreClick 2,18), c-229 KHÔNG tính (1,42), d-229 KHÔNG tính (5,90).

## §5. Sampler v2 — CHẠY cho b/c/d (early-rate 71,4% — lần đầu kể từ 226)

- Early-rate sau pass a (00:33:30Z): long 11/14 + a 4/7 = **15/21 = 71,4% > 15%** → theo luật (f)-221, **CHẠY sampler v2 cho b/c/d**. Cờ `SAMPLER229-ON` tạo 00:34:23Z (trước khi pass b launch 00:38:50Z). Sampler chạy: b (pid 55469, 00:38:50Z, 50 mẫu), c (pid 58278, 00:47:45Z, 50 mẫu), d (pid 60496, 00:55:08Z, 49 mẫu). Long/a n=0 (đúng — cờ chưa bật lúc đó).
- Mẫu sampler: conc229-long/a n=0; conc229-b n=50, conc229-c n=50, conc229-d n=49. Decode 229 có sampler: n=63; tương quan flush~sampler (n=34 cặp có đủ dữ liệu): chromeCpu **r=+0,027**, nodeCpu **r=+0,305**, iowait **r=−0,058**, steal **r=+0,017**, busy **r=−0,136**, dstate **r=+0,329**, disk-await **r=−0,278**, disk-util **r=−0,099** — TẤT CẢ yếu (|r| < 0,35).
- **F-226-P3-7 (tương quan yếu n=24, cần thêm mẫu) — ĐỀ XUẤT ĐÓNG:** nay có thêm n=34 (tổng 2 đợt n=58): không thước nào tương quan tuyến tính mạnh với flush. Lưu ý: chromeCpu trong MỌI decode chậm có sampler đều ~126–137% (bão hòa ~1,3 core — Chrome luôn đói CPU trong lúc flush), iowait 0,25–4,33%, steal 1,17–2,00%, D-state 0–0,67, disk await 3,46–22,34 ms, util 0–1,82% — chromeCpu gần như HẰNG SỐ nên không giải thích được phương sai flush (6–11 s); bão hòa CPU là điều kiện nền, không phải biến phân biệt. Kết luận: flush chậm không có tương quan tuyến tính mạnh với CPU/iowait/steal/disk — parent phán đóng hay giữ mở.
- Decode CHAM flush ≥ 6 s có sampler (b/c/d): 17/35 (còn lại 18 ở long/a không có sampler); chromeCpu ~130% xuyên suốt (xem flush-pool229-out.txt).

## §6. Drift — 107 cụm (228: 74), chẩn đoán-only

Số cụm từ dive script (S2) — khớp P4-229 từng số (xem đối chiếu dưới). Thống kê |drift| trong bảng là thước S2 của P4 (thừa kế tiền lệ 228: bảng §6 dùng số S2); thước THO của analyze229 ghi riêng ở cuối mục.

| Pass | Cụm drift (S2) | Mẫu over-bar S2 (nOverBar) | Mẫu in-pass |
|---|---|---|---|
| long | 35 | 183 | 4,265 |
| a | 15 | 102 | 2,866 |
| b | 24 | 191 | 2,919 |
| c | 22 | 94 | 2,864 |
| d | 11 | 103 | 2,922 |
| **Tổng** | **107** | **673** | **15,836** |

- Cụm tăng mạnh so với 228 (74 → 107); mẫu over-bar S2 tăng (497 → 673); mẫu in-pass GIẢM MẠNH (25,086 → 15,836 — lấy mẫu chậm dưới tải nặng: mỗi bước poll tốn thêm thời gian evaluate CDP khi CPU bận; riêng long chỉ 4,265 mẫu in-pass so với 7,084 đợt 228).
- Chi tiết S2 (P4-229, drift229-stats.log): long n=4,265 kept=4,160 med=0,167 p90=0,415 max=1,104 (FROZEN over-bar 172, MOVING 11); a n=2,866 kept=2,850 med=0,152 p90=0,415 max=0,663 (FROZEN 102, MOVING 0); b n=2,919 kept=2,900 med=0,130 p90=0,448 max=0,826 (FROZEN 185, MOVING 6); c n=2,864 kept=2,836 med=0,133 p90=0,396 max=0,689 (FROZEN 92, MOVING 2); d n=2,922 kept=2,898 med=0,133 p90=0,396 max=0,644 (FROZEN 102, MOVING 1).
- **Đối chiếu chéo với P4-229 — KHỚP:** inPass từng pass khớp từng số (long 4,265; a 2,866; b 2,919; c 2,864; d 2,922 — drift229-p4.log); số cụm dive khớp từng số (long 35, a 15, b 24, c 22, d 11 — longA229-dive-*-p4.log); med/p90/max S2 khớp (trừ med long — xem dưới).
- **LỆCH THO vs S2 (điều tra, không tự sửa số bên kia):** thước THO của analyze229 (không lọc lag) cho over-bar long 189 (FROZEN 176 + MOVING 13), c 96 (94+2), d 105 (103+2) — cao hơn S2 lần lượt 6/2/2 mẫu; a/b khớp từng số (102, 191). Med THO long 0,159 vs S2 0,167; max MOVING THO d 0,963 vs S2 0,644 (mẫu lag peakHz cũ trong lúc ph chạy, S2 lọc ra). Cơ chế: S2 lọc mẫu lag (peakHz stale); đợt này lấy mẫu chậm + tải nặng nên số mẫu lag nhiều hơn — khoảng lệch THO–S2 nới từ ≤1 mẫu (đợt 228) lên 2–6 mẫu (đợt 229). Bảng §6 trên dùng số S2 theo tiền lệ 228 (bảng 228 dùng S2: d = 95 = S2, không phải THO 96). Số THO ghi đầy đủ ở đây để đối chiếu; drift chỉ chẩn đoán, không ảnh hưởng verdict.

## §7. Re-decode [270,300] — lần 2 nhanh hơn 5/5 (lần đầu)

| Pass | Lần 1 (decode / flush) | Lần 2 (decode / flush) | Chênh tổng |
|---|---|---|---|
| long | 9,489 ms / 8,410 ms | 6,341 ms / 5,813 ms | **−3,148 ms (nhanh hơn)** |
| a | 6,688 ms / 5,962 ms | 3,132 ms / 2,333 ms | **−3,556 ms (nhanh hơn — KỶ LỤC mới, vượt long-228 −2,211 ms)** |
| b | 4,183 ms / 3,535 ms | 4,149 ms / 3,224 ms | **−34 ms (nhanh hơn)** |
| c | 3,478 ms / 2,695 ms | 3,200 ms / 2,518 ms | **−278 ms (nhanh hơn)** |
| d | 3,955 ms / 3,094 ms | 3,795 ms / 3,108 ms | **−160 ms (nhanh hơn — flush lần 2 CHẬM hơn +14 ms nhưng demux nhanh hơn nên tổng vẫn nhanh hơn)** |
| smoke | 5,024 ms / 4,497 ms | 2,804 ms / 2,201 ms | −2,220 ms (không tính vào 5 pass) |

- 5/5 nhanh hơn (lần đầu tiên cả 5 pass cùng nhanh hơn; 228: 4/5; 227: 4/5; 226: 3/5); median 5 cặp mới −278 ms. Cộng dồn 217–229: **45/65 cặp** lần 2 nhanh hơn (228: 40/60). Chênh lệch chủ yếu ở flush (a −3,629 ms; long −2,597 ms); riêng d flush lần 2 chậm hơn +14 ms nhưng demux nhanh hơn 152 ms nên tổng vẫn nhanh hơn.
- d là pass duy nhất flush lần 2 chậm hơn — cũng là pass có loadPreClick vọt 5,90 (xem F-229-P3-2). Phù hợp giả thuyết dao động flush theo tải/lập lịch, không phải nội dung cửa sổ.

## §8. Luật cờ DECODE — P3: 0 vi phạm

- Cờ `DECODE-MEASURING` dựng trước mỗi probe, gỡ ngay sau khi probe xong (6/6 pass: smoke 23:48–23:50Z trên #176; long 23:53–23:58Z; a 00:29–00:33Z; b 00:38–00:43Z; c 00:47–00:52Z; d 00:55–00:59Z — 5 pass đo trên #177). `W1-ACTIVE` kiểm ở cả 3 đường (`repo-1/`, `hidden_files/`, `round229-t4/`) trước mọi bước nặng. Không còn marker DECODE-MEASURING sót sau khi đóng (kiểm lại 00:59Z và 01:11Z).
- **F-229-P3-13 — RUNTIME RESTART GIỮA ĐỢT (~23:51:53Z) + REBOOT #176 → #177:** pipeline nền (tsc→suite→smoke→driver) chết cùng restart khi smoke vừa xong (JSON smoke đầy đủ 23:50:33Z) nhưng shell chưa kịp gỡ cờ `DECODE-MEASURING` (lệnh `rm -f` trong run-smoke229.sh chưa chạy) và driver chưa khởi động. P3 phát hiện lúc trở lại 23:52:14Z: driver-229.log CHƯA TỒN TẠI, không còn tiến trình probe/chrome nào, cờ DECODE-MEASURING CÒN SÓT (do chính smoke-229 đặt). P3 gỡ cờ sót 23:52:55Z (đây là cờ của mình, gỡ đúng quy tắc (o2)-218 — không để cờ đo treo sau khi đo xong), kiểm gate riêng (không W1, không DECODE-MEASURING, không tiến trình probe), kiểm smoke JSON hợp lệ (abortedW1=false, wroteDuringW1=false, 2,962 records), rồi chạy LẠI CHỈ driver (23:52:59Z) — tsc/suite/smoke đã xong nên không làm lại. Không có lần ghi file hay lần chạy nặng nào trong lúc cờ sót treo (chỉ đọc/kiểm tra). Boot mới btime 1796341843 = 23:50:43Z (khớp thời điểm restart). **KHÔNG vi phạm DECODE/W1 từ sự cố này** (cờ sót là cờ của P3, không có probe nào chạy trong lúc đó; T4 không mở cửa yên nào trong khoảng 23:50–23:53Z theo log driver).
- **XÁC MINH KHÔNG GIÁN ĐOẠN (điều phối yêu cầu kiểm lại, 01:20Z):** smoke JSON mtime 23:50:33Z trên #176 — xong **10 s TRƯỚC reboot 23:50:43Z**; 5 pass đo mtime 23:57–00:58Z, **TẤT CẢ btime 1796341843 (#177)**, toàn bộ OK att1, abortedW1=false — **KHÔNG pass nào chạy dở lúc reboot, KHÔNG cần chạy lại.** Lưu ý: cờ DECODE-MEASURING của smoke (đặt 23:48:29Z) đã kích hoạt gate ABORT đúng luật của P4-229 (harness run2-attempt1, 23:47–23:48:33Z — kill process group, 0 sống sót; P4 chạy lại attempt2 sau khi cờ gỡ) — hành vi đúng theo thiết kế, không phải vi phạm (P4-229 ghi nhận là bằng chứng sống cơ chế kill process group vẫn xanh).
- **Cửa W1 trong đợt (T4-229): 3 lần phát hiện trong lúc chờ pass a** — driver ghi log lúc 00:20:08Z, 00:24:38Z và 00:28:43Z (mỗi lần là lúc marker ĐÃ xóa + 10 s). Giờ chính xác theo T4-229 (đối chiếu qua P4-229): **W1a 00:16:07–00:19:52Z, W1b 00:20:37–00:24:23Z, W1c 00:24:50–00:28:30Z** — khớp 3 lần phát hiện của P3 (log sau khi cửa đóng +10–16 s). Yên #96: **0/1 lượt hợp lệ — KHÔNG ĐẠT** (kết quả T4, chỉ ghi nhận). Pass a đang ở vòng GOOD2 thì cửa mở: driver chờ đúng luật (chờ marker xóa + thêm 10 s, reset GOOD2, kiểm lại load; launch 00:29:13Z SAU khi cửa thứ ba đóng). **Không probe nào launch trong cửa; không file nào của P3 ghi trong cửa** (`abortedW1=false` và `wroteDuringW1=false` ở cả 6 JSON). Pass b/c/d không gặp W1 nào trong lúc chờ hay lúc chạy (log probe không có dòng W1; JSON abortedW1=false).
- **Nguồn tải nền trong lúc chờ pass:** P2-229 (pan229.mjs + Chrome renderer ~32% CPU, 00:00Z) → P1-229 (vite build ×2 + ffmpeg + `node src/render.js --spec round229-p1/s-soloC-vol.spec.json`, ~00:06Z) → `find /home/hatch/workspace` (~00:10Z) + vite preview + hatch daemon xuyên suốt. Tải này giải thích (i) pass a hết 900 s chờ mới launch best-effort, (ii) decode chậm + flush ≥ 6 s bùng nổ cả đợt, (iii) lấy mẫu chậm (in-pass 15,836 so với 25,086 đợt 228). Không xác định được nguồn tải lúc click của pass d (xem F-229-P3-2).

## §9. Boot — tsc/suite/smoke trên #176 (đã xác nhận); 5 pass đo trên boot #177

- **#176 (ĐÃ XÁC NHẬN bởi parent §14.2-228 (m)):** btime 1796333938 (21:38:58Z 03/12/2026), boot_id `ff7da2af-0b2e-4404-8a95-29fecaa5324a`. Chỉ tsc (23:44–23:46Z), suite (23:46–23:48Z) và smoke (23:48–23:50Z) chạy trên #176. #176 chết cùng runtime restart ~23:50:43Z (sống 7,285 s).
- **Boot #177 (điều phối-229 xác nhận ~00:12Z 04/12; P4-229 cũng ghi #177):** btime **1796341843** (23:50:43Z 03/12/2026), boot_id `e67a2f23-0c76-463e-97ea-a5036c42995b`. Cả 5 pass đo (long/a/b/c/d) đều trên boot này, toàn bộ OK att1. T01-229 survey boot #176 lúc 23:43–23:44Z (TRƯỚC reboot, được parent (r)-228 chấp nhận); boot #177 do điều phối xác nhận từ btime/boot_id, parent quyết chính thức lúc đóng. **#176 sống 7.905 s** (21:38:58Z → 23:50:43Z). POSTBOOT #177 — T56-229 phụ trách (không phải P3).
- ENOSPC boot #177 FINAL — T2-229 phụ trách (không phải P3).

## §10. W1 — P3 không tương tác

- P3 không chạy nặng trong 3 cửa W1 lúc chờ pass a (xem §8 — chỉ chờ, không launch, không ghi file). P3 không đóng góp số liệu yên đợt này (T4-229 phụ trách yên #96).

## §11. Quan sát

- **Sampler BẬT LẠI sau 2 đợt tắt:** early-rate 71,4% (15/21) — cao nhất từng ghi (228: 0,0%; 227: 0,0%) — kích hoạt sampler cho b/c/d đúng luật (f)-221. Với n=34 cặp mới, F-226-P3-7 có đủ mẫu để kết luận: không thước nào tương quan tuyến tính mạnh với flush (đề xuất ĐÓNG, parent phán). ChromeCpu ~130% sustained trong mọi decode chậm có sampler — bão hòa CPU là nền, không giải thích phương sai.
- **Flush chậm BÙNG NỔ nhưng J live vẫn 0 trượt:** ph1 27/43 (từ 2/34); mọi pha 35/63 (từ 2/50). 27 lần chậm ph1 gồm long 11/14, a 4/7, b 4/7, c 4/8, d 4/7. Decode chậm nhất 12,182 ms nhưng preload tối thiểu lúc đó là 16,000 s (sàn 15 s + 3×) nên biên vẫn ≥ 6,2 s. Đây là triệu chứng tải máy, không phải hồi quy code (bundle không đổi; flush~cpumean r=+0,381 trong pool vẫn dương; demux chỉ 1 lần > 900 ms).
- **N11b chỉ +1 điểm — phương pháp launch→click lộ điểm yếu:** b/c/d launch ở load thấp (1,05 / 0,28 / 1,13) nhưng click ở load cao (2,18 / 1,42 / 5,90). Khoảng ~17 s khởi động Chrome + import + phát xuôi nay đủ để tải tranh chấp vọt lên. Đợt 228: 0/4 pass mất điểm ở khoảng này; đợt 229: 3/4 mất. Đáng để parent xem có cần rút ngắn khoảng launch→click hay siết cổng launch không (F-229-P3-2 ghi nhận trường hợp d nặng nhất).
- **D-sàn12 H3 thử nghiệm — đợt thứ hai:** 0/579 miss trên toàn pool; miss mới đợt 229 = 0/38 dưới cả D12/H3/H2. H3 nâng preload thật ở 188/579 rebuild (32,5% — khớp 174/541 = 32,2% của 228; +14 lần nâng từ 38 rebuild mới), preload TB 16,06 s (+1,67 s so với D12). H2 nâng 347/579 (59,9% — khớp 317/541 = 58,6% của 228), TB 18,32 s (+3,93 s). H3 vẫn rẻ bằng nửa H2 với cùng 0 miss; biên nhỏ nhất khi đủ: H3 0,639 s, H2 1,086 s, D12 0,391 s — đều KHÔNG ĐỔI. J12 phân biệt thật +1 (long #6 12,182 s — J12 preload 23,5 s, đủ; chứng tỏ sàn 12 s một mình KHÔNG đủ cho decode 12,182 s nếu không có hệ số 3×).
- **J15 biên 0,318 s KHÔNG ĐỔI** (226-c #7 vẫn là hẹp nhất lịch sử); J15 vẫn 0/579. Không rebuild 229 nào suýt trượt J15 (biên hẹp nhất đợt là 6,240 s ở c #4 — nhưng đó là biên theo preload J15 thực tế 15 s; theo D12 thì c #4 chỉ còn 12,000 − 8,760 = 3,240 s).
- **RMS=0 (A) = 0 mẫu ở cả 6 pass** — chuỗi 1-mẫu/đợt (224, 225, 226, 228 — mỗi đợt đúng 1 mẫu ở pass d) ĐỨT; đợt 229 sạch hoàn toàn (đợt 227 cũng sạch 0 mẫu). (B) = 0 ở cả 6 pass.
- **playFalse 0 ở cả hai pha, cả 6 pass** — chuỗi sạch pha 2 = 3 đợt (227–229); pha 1 giữ 0/6 đợt thứ 7 liên tiếp (223–229).
- **Re-decode lần 2:** 5/5 nhanh hơn (lần đầu tiên); a −3,556 ms là cặp nhanh nhất từng ghi (kỷ lục cũ long-228 −2,211 ms); cộng dồn 45/65. Chỉ d có flush lần 2 chậm hơn (+14 ms) nhưng demux nhanh hơn nên tổng vẫn nhanh hơn.
- **J live 38 rebuild — kỷ lục/đợt** (228: 29) vì decode chậm kích hoạt rebuild thêm (long 13 rebuild so với 8 đợt 228; c 7 so với 5); playOk pha 1 cao tương đương (long 392, a–d 216–228).
- **Drift tăng mạnh (107 cụm, từ 74)** nhưng chỉ chẩn đoán: lấy mẫu chậm (in-pass 15,836) + tải nặng làm drift dao động nhiều hơn; cụm lớn nhất vẫn là nhiễu đóng băng playhead, không phải freeze giữa pass.

## §12. Findings + bàn giao cho T10

- **F-229-P3-1:** Sampler v2 CHẠY LẠI cho b/c/d (early-rate 71,4% = 15/21 > 15%) — lần đầu kể từ 226; chuỗi TẮT (2 lần) DỪNG. Mẫu: b 50, c 50, d 49 (long/a 0). Tương quan flush~sampler n=34 đều yếu (|r| < 0,35; mạnh nhất dstate +0,329, nodeCpu +0,305, chromeCpu +0,027).
- **F-229-P3-2:** Pass d loadPreClick vọt 1,13 → 5,90 giữa launch (00:55:08Z) và click (~00:55:25Z) — loadTrace ghi load1 duy trì 5,75 + running 12–16 tiến trình suốt pha 1; NGUỒN TẢI CHƯA XÁC ĐỊNH ĐƯỢC từ log P3 (không có snapshot `ps` đúng lúc đó); d KHÔNG tính N11b. Đề xuất parent xem có cần rút ngắn khoảng launch→click hay siết cổng launch không (b/c cũng mất điểm ở khoảng này: launch 1,05/0,28 → click 2,18/1,42).
- **F-229-P3-3:** N11b +1 điểm (a 6,688 ms); n 28 → 29, median 2,590 → **2,592 s (ĐỔI — chuỗi đổi = 2)**, mean 3,130 → 3,252 s, ĐẠT 26/29.
- **F-229-P3-4:** Flush chậm BÙNG NỔ (ph1 27/43, mọi pha 35/63 — từ 2/34 và 2/50 đợt 228); nguyên nhân là tải máy tranh chấp cả đợt, không phải hồi quy code; early-rate 71,4% kích hoạt sampler đúng luật (f)-221.
- **F-229-P3-5:** RMS=0 (A) = 0 mẫu ở cả 6 pass, (B) = 0 mọi pass — chuỗi 1-mẫu/đợt ĐỨT; PFR 0/159 lũy kế.
- **F-229-P3-6:** playFalse 0 mọi pha mọi pass — chuỗi sạch pha 2 = 3 đợt; pha 1 0/6 đợt thứ 7 liên tiếp (223–229).
- **F-229-P3-7:** Re-decode 5/5 nhanh hơn (lần đầu); a −3,556 ms là cặp nhanh nhất từng ghi; cộng dồn 45/65.
- **F-229-P3-8:** D-sàn12 H3 THỬ NGHIỆM đợt 2 — 0/579 miss (D12 vẫn 2/579); H3 nâng thật 188/579 (32,5%), TB 16,06 s (+1,67 s); H2 nâng thật 347/579 (59,9%), TB 18,32 s (+3,93 s); miss mới 0/38 dưới cả 3 quy tắc; J12 phân biệt thật +1 (long #6 12,182 s). H3 vẫn rẻ bằng nửa H2 với cùng 0 miss — chưa có bằng chứng mới chống H3; thử nghiệm tiếp tục (parent quyết).
- **F-229-P3-9:** Dọn profile XONG — 6 profile đợt 229 (433.367.465 B) đã xóa; `tmp-round229-p3-profiles/` KHÔNG còn.
- **F-229-P3-10:** Drift 107 cụm (từ 74; S2 khớp P4 từng số; inPass khớp từng số); THO vs S2 lệch long −6, c −2, d −2 mẫu over-bar (S2 lọc lag; khoảng lệch nới từ ≤1 đợt 228 lên 2–6 đợt 229 do lấy mẫu chậm); bảng §6 dùng số S2 theo tiền lệ 228.
- **F-229-P3-11:** Cửa W1 ×3 trong lúc chờ pass a (T4-229; ghi log 00:20:08/00:24:38/00:28:43Z) — P3 chờ đúng luật, 0 vi phạm W1/DECODE.
- **F-229-P3-12:** J live 38/38 (kỷ lục rebuild/đợt); J15 0/579 biên 0,318 s không đổi; D 2/579 không đổi; decode max 12,182 ms kỷ lục.
- **F-229-P3-13:** Runtime restart + reboot giữa đợt (~23:51:53Z): pipeline nền chết khi smoke vừa xong; cờ DECODE-MEASURING sót (của chính smoke-229) đã gỡ 23:52:55Z; driver chạy lại từ đầu 23:52:59Z (tsc/suite/smoke không làm lại); không mất dữ liệu đo; 0 vi phạm. Boot #177 (btime 1796341843; điều phối xác nhận ~00:12Z). **KHÔNG pass nào bị gián đoạn** (smoke xong 10 s trước reboot; 5 pass đo toàn bộ trên #177 sau reboot — xác minh 01:20Z, không cần chạy lại).
- **F-229-P3-14:** F-226-P3-7 ĐỀ XUẤT ĐÓNG — tương quan flush~sampler yếu trên cả 2 đợt có mẫu (n=24 đợt 226 + n=34 đợt 229); không thước nào tương quan tuyến tính mạnh; chromeCpu ~130% sustained là điều kiện nền, không giải thích phương sai — parent phán.
- **Cho T10/parent:** (i) P4-229 đối chiếu N11b: n=29, median 2,592 s (n lẻ — giá trị giữa thứ 15, KHÔNG phải trung bình cặp), mean 3,252 s, ĐẠT 26/29, điểm mới a-229 = 6,688 ms (loadPreClick load1 1,01 < 1,2; boot #177, btime 1796341843), b-229 KHÔNG tính (2,18), c-229 KHÔNG tính (1,42), d-229 KHÔNG tính (5,90). (ii) Nguồn quyết đợt 229: aggregate-228 BẢN PARENT 70.124 B / `3bac7015e391f3dd81c99ba1555a9158` (§14.2-228, 19 bullet (a)–(s); đợt sạch thứ 20; tổng điền sẵn GIỮ 32); GAP sau §157 = 1.567.657 B / `21e7198c801951960d53f5c193b20259`, 2.934 dòng (§157 append hợp pháp của T01-229, parent (r)-228 chấp nhận). (iii) Số đếm P3 đợt 229 để T10 cộng dồn: J live 38/38; J15 0/579; D 2/579; H3 0/579 (nâng thật 188/579); H2 0/579 (nâng thật 347/579); N11b +1 (n 29); playFalse ph1 0/6, ph2 0/6; RMS=0 (A) 0, (B) 0; PFR 0/159; drift 107 cụm (S2, khớp P4); sampler CHẠY (b/c/d; early-rate 71,4%); boot #177 (btime 1796341843, boot_id `e67a2f23`); W1 ×3 (T4-229); dọn profile 433.367.465 B. (iv) (q) theo brief mở: T10-229 trước 268 → sau 269; điều phối-229 = 270; parent-229 trước 270 → sau 271. (v) **Đối chiếu chéo P4-229 ĐÃ KHỚP** (P4-229 LIMITS 41.017 B / `1e1625523ebe1f6d5eb609c898dcab19`, đóng trước 01:20Z): N11b n=29 / median 2,592 / mean 3,252 / ĐẠT 26/29 khớp từng số (P4 §8); drift 107 cụm + overBar S2 673 khớp từng số (P4 §7); playFalse 0 cả hai pha (P4 §9 / F-229-P4-4); H3 0/579, J12 phân biệt thật 15 → 16, A-R2-gốc +2 miss (F-229-P4-7); RMS=0 (A) 0 mọi pass — nợ 228 ĐÓNG (F-229-P4-6).
