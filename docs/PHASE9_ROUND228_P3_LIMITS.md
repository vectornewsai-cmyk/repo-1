# P3 đợt 228 — DECODE: J live + J15 offline + N11b + D-sàn12 THỬ NGHIỆM H3 + dọn profile

- **Đợt:** 228 — Editing Core, Audio Mixer, đợt thứ 38 theo hướng mới (user 25/11/2026).
- **Mở:** cron 03:35 +07 04/12/2026 (20:35:51Z 03/12). **Đóng P3:** ~21:55Z 03/12/2026 (hạn cứng 23:35:51Z; hạn cờ ~23:00Z).
- **GAP ĐỔI MD5 GIỮA ĐỢT (append HỢP PHÁP — theo tiền lệ 225/226/227):** lúc mở GAP = 1.549.162 B / `48ef7da2` (khớp brief; 2.919 dòng, §155 của parent). Lúc ~20:5xZ T01-228 append §156 → GAP = 1.555.669 B / `6eb7fcdfe0a406d29b0e663a639e9be4`, 2.926 dòng. P3 xác minh độc lập: §156 là mục mới nối sau §155 (survey 2 boot mới #174/#175, đính chính dòng cuối §155, trạng thái mở đợt 228); nội dung §155 KHÔNG ĐỔI; aggregate-227 bản parent KHÔNG ĐỔI md5 `c2ec0f08` (kiểm lại 21:47Z). Đây là append hợp pháp của T01, không phải viết lại — P3 tiếp tục và dùng GAP mới làm nguồn. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.
- **Boot:** **#175 (ĐỀ XUẤT T01-228, parent quyết lúc đóng 228)** — btime 1796330077 = 20:34:37Z 03/12/2026, boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`. **Cả 6 pass đều trên #175** (không reboot giữa đợt — khác 227). JSON probe ghi `boot: {num: null, bootId: '19114ccf-…', btime: 1796330077}` — `num` null vì đề xuất #175 đến SAU khi P3 setup script (trước đó boot chưa có số hiệu); số hiệu ghi trong LIMITS này theo §156, chờ parent quyết.
- **Bundle:** `apps/web/dist/assets/index-B1Jbdgz2.js`, md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.
- **Cửa sổ J15:** 15 s + 3× (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` = 15, không đổi).
- **Kết quả đo:** tsc exit 0 (20:45:11–20:45:44Z); suite 139/139 PASS (20:45:47–~20:48Z); smoke exit 0 (20:48–20:51Z); 6/6 pass OK att1 (long 20:51–20:56Z; b 21:18–21:22Z; c 21:23–21:27Z; d 21:31–21:36Z) TRỪ pass a — driver ghi "att2" (xem §8, F-228-P3-2: chỉ là lệch nhãn log, 1 lần launch duy nhất 21:13:10Z, JSON OK).

## §1. Bảng tóm tắt

| Hạng mục | Đợt 228 | Đợt 227 |
|---|---|---|
| J live | **29/29 rebuild pha 1, 0 trượt** (a 5, b 5, c 5, d 6, long 8) | 29/29 |
| J15 offline | **0/541, biên 0,318 s KHÔNG ĐỔI** (227: 0/512) | 0/512, biên 0,318 s |
| D-sàn12 | **2/541, KHÔNG trượt thêm** | 2/512, KHÔNG trượt thêm |
| D-sàn12 H3 (thử nghiệm) | **0/541**; nâng preload thật 174/541 (32,2%); TB 15,91 s | (chưa áp — 0/512 offline, nâng 161/512) |
| D-sàn12 H2 (dự phòng) | **0/541**; nâng preload thật 317/541 (58,6%); TB 18,06 s | (chưa áp — 0/512 offline, nâng 305/512) |
| N11b | **+4 điểm (a, b, c, d — lần đầu 4 điểm/đợt)** — n 24→**28**, median 2,625→**2,590 s (ĐỔI — chuỗi đổi bắt đầu lại = 1)**, mean 3,269→**3,130 s**, ĐẠT **26/28** | +2 điểm; n 22→24; median 2,625 s KHÔNG ĐỔI (chuỗi đổi DỪNG ở 4); ĐẠT 22/24 |
| Sampler v2 | **KHÔNG CHẠY** (early-rate 0,0% ≤ 15%) — đợt thứ 2 liên tiếp | KHÔNG CHẠY (early-rate 0,0%) |
| Flush chậm ≥ 6 s | pha 1 **2/34** (cả hai ở pass d); mọi pha **2/50** — CHẬM TRỞ LẠI ở d | pha 1 0/34; mọi pha 0/49 |
| RMS=0 sau tiếng đầu, pha 1 | (A) **1 mẫu** (pass d, idx 1495); (B) chuỗi ≥3 = **0** ở cả 6 pass | (A) 0 mẫu; (B) 0 |
| PFR (partial fail / load) | **0 rec có pfr ở cả 6 pass**; lũy kế **0/153** lần load (+6/đợt) | 0/147 |
| playFalse | pha 1: **0 ở cả 6 pass**; pha 2: **0 ở cả 6 pass** — chuỗi sạch pha 2 = 2 đợt | pha 1: 0/6; pha 2: 0/6 |
| Cụm drift | long 16, a 8, b 13, c 22, d 15 — **tổng 74** | tổng 79 |
| RE-DECODE [270,300] lần 2 nhanh hơn | **4/5** (long −2.211 ms — lớn nhất từng ghi; a −491 ms, b −130 ms, c −326 ms; d +130 ms chậm hơn); cộng dồn 217–228: **40/60 cặp** | 4/5; cộng dồn 36/55 |
| tsc / suite | 0 lỗi / 139/139 PASS | 0 lỗi / 139/139 PASS |
| Smoke | PASS; decode đầu 3,135 ms ở loadPreClick 2,89 | PASS; decode đầu 4,223 ms ở loadPreClick 7,99 |

## §2. J live — 29/29 rebuild pha 1, 0 trượt

| Pass | Boot | Rebuild ph1 | Trượt | Decode max ph1 | Decode đầu | Biên hẹp nhất |
|---|---|---|---|---|---|---|
| long | #175 | 8 | 0 | 4,253 ms | 3,814 ms | 10,747 s (#4: decode 4,253 ms, preload 15 s) |
| a | #175 | 5 | 0 | 2,722 ms | 2,288 ms | 12,278 s (#5: decode 2,722 ms, preload 15 s) |
| b | #175 | 5 | 0 | 2,813 ms | 2,089 ms | 12,187 s (#2: decode 2,813 ms, preload 15 s) |
| c | #175 | 5 | 0 | 2,530 ms | 2,219 ms | 12,470 s (#5: decode 2,530 ms, preload 15 s) |
| d | #175 | 6 | 0 | 7,600 ms | 2,588 ms | 7,400 s (#5: decode 7,600 ms, preload 15 s) |
| **Tổng** | — | **29** | **0** | — | — | **hẹp nhất đợt: d #5, 7,400 s** |

- Chuỗi decode pha 1 (ms): long [3.814, 4.131, 3.915, 1.867, 4.253, 3.222, 2.781, 2.552, 3.193]; a [2.288, 2.217, 2.544, 2.407, 2.184, 2.722]; b [2.089, 2.102, 2.813, 1.505, 2.650, 2.300]; c [2.219, 1.422, 1.783, 2.263, 2.323, 2.530]; d [2.588, 7.475, 5.213, 5.294, 4.004, 7.600, 4.828].
- Pha 2 (chẩn đoán, không tính vào J live): rebuild long 3 (max 2,864 ms), a 2 (max 4,406 ms), b 2 (max 2,398 ms), c 2 (max 2,789 ms), d 2 (max 5,613 ms); re-decode [270,300] 1/pass: long 1,603 ms, a 1,797 ms, b 1,959 ms, c 1,893 ms, d 2,718 ms.
- playOk (pha 1): long 418, a 257, b 253, c 261, d 255, smoke 101. playFalse pha 1 = 0 ở cả 6 pass; playFalse pha 2 = 0 ở cả 6 pass (xem §11).
- **Pass d là ngoại lệ của đợt:** decode ph1 4,0–7,6 s (gấp ~2–3 lần a/b/c) vì T8-228 chạy WebKit harness nặng đúng lúc d ghi (xem §8: WebKitWebProcess ~97% + MiniBrowser ~30% CPU lúc 21:32Z; loadEnd của d 7,82/4,39/2,81; demux d 932/992 ms vượt 900 ms). Dù vậy preload 15 s vẫn đủ (biên hẹp nhất 7,400 s) — J live không trượt. d cũng ghi ít mẫu hơn hẳn (4.612 record so với 6.863–9.525 các pass khác — mỗi bước poll tốn thêm thời gian evaluate CDP khi CPU bận; decodeEnds vẫn đầy đủ 7 lần ph1 + 3 lần ph2, không mất dữ liệu decode).
- Smoke decode đầu 3,135 ms ở loadPreClick 2,89 (máy nặng lúc mở đợt nhưng nhẹ hơn 227: 4,223 ms ở 7,99); smoke không vào pool.

## §3. J15 offline — 0/541, biên 0,318 s KHÔNG ĐỔI (pool 208–228)

Pool 95 file (90 file đợt 208–227 + 5 file mới long/a/b/c/d; smoke không vào pool), 541 rebuild (512 + 29).

| Ứng viên | Trượt /541 | Đợt 227 (/512) | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2-gốc | 22 | 21 | 0,188 s |
| B — 2max3+1 | 9 | 8 | 0,453 s |
| C — 2med3+1 | 13 | 12 | 0,345 s |
| **D — sàn 12 s** | **2** | **2** | **0,391 s** |
| E — sàn 75% max | 19 | 18 | 0,107 s |
| F — 2max5+1 | 9 | 8 | 0,453 s |
| G — B+sàn 75% | 9 | 8 | 0,453 s |
| H — 2.5x+1 | 9 | 8 | 0,199 s |
| I — 3x+1 | 4 | 4 | 0,226 s |
| J — max(12, 3x+1) | **0** | 0 | **0,318 s** |
| **J15 — max(15, 3x+1)** | **0** | **0** | **0,318 s** |

- **Trượt mới duy nhất: 228-d rebuild#1 (decode 7,475 s sau decode đầu 2,588 s — vọt 2,89×).** Nó làm A/B/C/E/F/G/H mỗi quy tắc +1 trượt (H trượt SÁT: preload H = 2,5×2,588+1 = 7,470 s, thiếu đúng 5 ms). D/J/J15 KHÔNG trượt thêm (sàn 12/15 s đã phủ). 2 trượt D vẫn là 224-a #1 và 226-c #7, không đổi.
- **Vọt decode (541 cặp kề):** max 6,61× KHÔNG ĐỔI (213-a #2); >2×: 38 cặp (227: 36; +2 mới — **228-d #1 2,89× (2,588 → 7,475 s) và 228-long #4 2,28× (1,867 → 4,253 s)**); >3×: 7 (không đổi); >4×: 2 (không đổi); >7,5×: 0 (vạch cảnh báo (o2)-213 không chạm).
- J15 > 15 s: 258 rebuild (227: 254; +4 mới — d #2/#3/#4/#6, preload 23,425/16,639/16,882/23,800 s), vẫn **5 trường hợp phân biệt thật** (không thêm — không rebuild 228 nào có decode-sau > 15 s). J12 > 12 s: 313 rebuild (227: 304; +9 mới — long #1/#2/#3/#5, d #2/#3/#4/#5/#6), **15 trường hợp phân biệt thật** (không đổi).
- Flush pool: lần đầu ph1 n=77 (med 2,748 ms, mean 3,336 ms, max 12,685 ms); rebuild ph1 n=486 (med 3,730 ms, mean 4,584 ms, max 16,669 ms); re-decode ph2 n=72 (med 2,122 ms, mean 2,985 ms, max 11,486 ms); tất cả ph1 n=563 (med 3,543 ms, mean 4,413 ms, max 16,669 ms). Demux > 900 ms: 34 (KHÔNG ĐỔI +2 mới — **cả hai ở pass d: 932 ms và 992 ms**; max demux các pass khác < 900 ms). flush/tổng decode med 0,86 (không đổi). flush~load1mean r=+0,239 (n=811); flush~cpumean r=+0,375.
- Flush medians ph1 GIẢM nhẹ so với 227 (lần đầu 2,887 → 2,748 ms; rebuild 4,087 → 3,730 ms; tất cả ph1 3,704 → 3,543 ms) — a/b/c decode nhanh; riêng d kéo mean lên (2 flush ≥ 6 s, xem §11, F-228-P3-5).

## §4. N11b — +4 điểm (a, b, c, d); median ĐỔI 2,625 → 2,590 s (chuỗi đổi bắt đầu lại = 1)

| Pass | Boot | Trip (load1) | Launch (load1) | Click loadPreClick | Decode đầu pha 1 | N11b? |
|---|---|---|---|---|---|---|
| long | #175 | — (P3 gốc, không chờ) | — | 1,68 | 3,814 ms | Không (long không bao giờ tính) |
| a | #175 | trip trong lúc W1 mở (dòng trip bị `say` nuốt — W1 21:02–21:10:30Z) | 21:13:10 (0,68) | 1,12 | 2,288 ms | **CÓ — 2,288 ms** |
| b | #175 | trip 21:17:05, launch 21:17:37 (0,51) | 21:17:37 (0,51) | 0,70 | 2,089 ms | **CÓ — 2,089 ms** |
| c | #175 | trip 21:22:45, launch 21:23:17 (0,63) | 21:23:17 (0,63) | 0,37 | 2,219 ms | **CÓ — 2,219 ms** |
| d | #175 | trip 21:31:09, launch 21:31:42 (0,96) | 21:31:42 (0,96) | 0,79 | 2,588 ms | **CÓ — 2,588 ms** |

- Lần đầu có 4 điểm mới trong một đợt (227: 2 điểm; 225: 2 điểm). Cả 4 pass đều giữ load từ launch tới click (b: 0,51 → 0,70; c: 0,63 → 0,37; d: 0,96 → 0,79; a: 0,68 → 1,12) — không còn hiện tượng vọt loadPreClick trong lúc khởi động chrome như a/d đợt 227.
- Phân bố mới, n=28 (giây): 1,296 / 1,516 / 1,887 / 1,907 / 1,974 / 1,988 / **2,089** / 2,193 / **2,219** / 2,277 / **2,288** / 2,473 / 2,475 / **2,588** / 2,592 / 2,610 / 2,640 / 2,851 / 3,107 / 3,286 / 3,576 / 3,795 / 4,519 / 4,561 / 4,621 / 4,693 / 6,734 / 8,874.
- **Median (n chẵn = trung bình 2 giá trị giữa, thứ 14 và 15) = (2,588 + 2,592)/2 = 2,590 s — ĐỔI từ 2,625 s đợt 227.** Cả 4 điểm mới đều rơi DƯỚI median cũ nên median tụt 35 ms. Chuỗi median đổi 4 lần liên tiếp (2,601 → 2,592 → 2,610 → 2,625) DỪNG ở 227, nay đổi lại — **chuỗi đổi mới bắt đầu từ 1**. Mean = 87,629/28 = **3,130 s** (từ 3,269 s). **ĐẠT (≤ 5 s): 26/28** (chỉ 6,734 s và 8,874 s vượt).
- Thuộc 1 (click→loaded) / thuộc 2 (decode) / phần dư (fetch+setup): a 2.827/2.288/~429 ms; b 2.524/2.089/~319 ms; c 3.075,5/2.219/~678 ms; d 4.008,6/2.588/~1.314 ms — phần dư của d lớn nhất đợt (gấp ~3–4 lần a/b), phù hợp tải T8 lúc khởi động chrome của d; long 5.450,5/3.814/~1.484 ms; smoke 4.615,6/3.135/~1.275 ms.
- **Ghi rõ cho P4-228 đối chiếu độc lập:** n=28; median 2,590 s (n chẵn — trung bình 2 giá trị giữa 2,588/2,592); mean 3,130 s; ĐẠT 26/28; điểm mới a-228 = 2,288 ms (loadPreClick load1 1,12 < 1,2; boot #175 đề xuất), b-228 = 2,089 ms (0,70), c-228 = 2,219 ms (0,37), d-228 = 2,588 ms (0,79).

## §5. Sampler v2 — KHÔNG CHẠY (early-rate 0,0%)

- Early-rate sau pass a (21:36Z): long 0/9 + a 0/6 = **0/15 = 0,0% ≤ 15%** → theo luật (f)-221, **KHÔNG chạy sampler v2 cho b/c/d**. Cờ `SAMPLER228-ON` KHÔNG được tạo (đợt thứ 2 liên tiếp sampler không chạy; 227: 0/16, 0,0%).
- Mẫu sampler: conc228-long/a/b/c/d đều n=0 (đúng — không có cờ). Tương quan flush~sampler đợt này: KHÔNG TÍNH ĐƯỢC (n=0) — **F-226-P3-7 (tương quan yếu n=24, cần thêm mẫu để kết luận CPU-bound hay không) VẪN MỞ, không có dữ liệu mới** (đợt thứ 2 liên tiếp).
- Lưu ý: flush chậm TÁI XUẤT ở pass d (2 lần ≥ 6 s) nhưng early-rate chỉ tính long+a nên sampler vẫn TẮT đúng luật — luật (f)-221 không nhìn pass d; ghi nhận để T10/parent xem có cần sửa luật không (xem §11, F-228-P3-5).

## §6. Drift — 74 cụm (227: 79), chẩn đoán-only

| Pass | Cụm drift | Mẫu over-bar (nOverBar) | Mẫu in-pass |
|---|---|---|---|
| long | 16 | 122 | 7,084 |
| a | 8 | 62 | 4,791 |
| b | 13 | 117 | 4,718 |
| c | 22 | 101 | 4,532 |
| d | 15 | 95 | 2,961 |
| **Tổng** | **74** | **497** | **25,086** |

- Cụm giảm nhẹ so với 227 (79 → 74); mẫu over-bar giảm (578 → 497); mẫu in-pass gần như đứng yên (25,497 → 25,086 — riêng d chỉ 2,961 mẫu do lấy mẫu chậm dưới tải T8, xem §2).
- Pass c nhiều cụm nhất (22) nhưng đều NHỎ (lớn nhất 11 mẫu): phần lớn là ph đóng băng tại 290,5667 với drift −0,563 lặp lại y hệt — nhiễu đóng băng playhead, không phải freeze giữa pass. Không còn cụm lớn 75 mẫu như c đợt 227.
- Chi tiết pass long (đại diện): |drift| |peakHz/ph| n=7,084, med 0,104, p90 0,315, max 0,837 (bar 0,5 s); FROZEN n=4,335, med 0,137, p90 0,348, max 0,837, over-bar 119; MOVING n=2,749, med 0,074, p90 0,152, max 0,633, over-bar 3.
- |drift| các pass còn lại: a n=4,791 med 0,111 p90 0,315 max 0,604; b n=4,718 med 0,130 p90 0,356 max 0,744; c n=4,532 med 0,130 p90 0,333 max 0,696; d n=2,961 med 0,122 p90 0,381 max 0,678. FROZEN over-bar: a 60, b 113, c 99, d 95. MOVING over-bar: a 2, b 4, c 2, d 1.
- Drift chỉ chẩn đoán, không ảnh hưởng verdict (như mọi đợt).

## §7. Re-decode [270,300] — lần 2 nhanh hơn 4/5

| Pass | Lần 1 (decode / flush) | Lần 2 (decode / flush) | Chênh tổng |
|---|---|---|---|
| long | 3,814 ms / 3,181 ms | 1,603 ms / 1,199 ms | **−2,211 ms (nhanh hơn — lớn nhất từng ghi)** |
| a | 2,288 ms / 1,794 ms | 1,797 ms / 1,269 ms | **−491 ms (nhanh hơn)** |
| b | 2,089 ms / 1,637 ms | 1,959 ms / 1,530 ms | **−130 ms (nhanh hơn)** |
| c | 2,219 ms / 1,728 ms | 1,893 ms / 1,300 ms | **−326 ms (nhanh hơn)** |
| d | 2,588 ms / 2,177 ms | 2,718 ms / 2,102 ms | **+130 ms (chậm hơn)** |
| smoke | 3,135 ms / 2,502 ms | 1,830 ms / 1,337 ms | −1,305 ms (không tính vào 5 pass) |

- 4/5 nhanh hơn (long, a, b, c); median 5 cặp mới −326 ms. Cộng dồn 217–228: **40/60 cặp** lần 2 nhanh hơn (227: 36/55). Chênh lệch chủ yếu ở flush (long −1,982 ms; d −75 ms nhưng demux lần 2 +209 ms nên tổng chậm hơn).
- d là pass duy nhất lần 2 chậm hơn — cũng là pass duy nhất chạy dưới tải T8 nặng (load1@end lần 2 = 8,51). Phù hợp giả thuyết dao động flush theo tải/lập lịch, không phải nội dung cửa sổ.

## §8. Luật cờ DECODE — P3: 0 vi phạm

- Cờ `DECODE-MEASURING` dựng trước mỗi probe, gỡ ngay sau khi probe xong (6/6 pass: smoke 20:48–20:51Z, long 20:51–20:56Z, a 21:13–21:17Z, b 21:18–21:22Z, c 21:23–21:27Z, d 21:31–21:36Z — tất cả trên boot #175). `W1-ACTIVE` kiểm ở cả 3 đường (`repo-1/`, `hidden_files/`, `round228-t4/`) trước mọi bước nặng. Không còn marker DECODE-MEASURING sót sau khi đóng (kiểm lại 21:36Z và 21:53Z).
- **Cửa W1 trong đợt (T4-228): 21:02–~21:10:30Z (~8,5 phút, cả 3 đường).** Pass a đang chờ máy rảnh thì cửa mở: driver chờ đúng luật (poll im lặng — `say` tự nuốt dòng log khi có W1; chờ marker xóa + thêm 10 s; GOOD2 kiểm lại load; launch 21:13:10Z SAU khi cửa đóng). **Không probe nào launch trong cửa; không file nào của P3 ghi trong cửa** (dòng poll cuối trước cửa 21:02:20Z, dòng tiếp theo 21:10:40Z — sau khi marker gỡ). `abortedW1=false` và `wroteDuringW1=false` ở cả 6 JSON.
- **F-228-P3-2 (LỆCH NHÃN LOG — KHÔNG phải vi phạm, chưa giải thích được cơ chế):** driver-228.log ghi pass a xong "att2" (21:17:05Z) mà KHÔNG có dòng "att1" nào cho a (b/c/d đều att1); trong khi probe-228-longA-normal-a.log chỉ có ĐÚNG 1 lần chạy: 1 lần `clip đã thêm`, 1 KET LUAN, 1 `exit=0`, launch duy nhất 21:13:10Z, 0 dòng trip/best-effort (dòng trip bị `say` nuốt vì W1 mở đúng lúc đó). Không có JSON aborted nào bị stash (không tồn tại `aborted-w1c-a/`), JSON a hợp lệ att1 OK theo `json_ok`. Cơ chế lệch nhãn chưa tái tạo được từ log (script chỉ có 2 đường thoát trước launch — cả hai đều cần W1 mở liên tục 600 s, trong khi cửa này chỉ ~510 s — nên att1 không thể thoát giữa cửa theo logic script; khả năng cao nhất là các dòng `say` của att1 bị nuốt trong cửa W1, nhưng thời điểm thoát chính xác của att1 không còn dấu vết). Ghi đầy đủ để T10/parent phán; không ảnh hưởng số đo (JSON a đầy đủ, abortedW1=false).
- **Nguồn tải nền (trả lời F-227-T4-2 — att1 B2 vi phạm sát ngưỡng đợt 227, nguồn tải không xác định được):** đợt này P3 XÁC ĐỊNH ĐƯỢC nguồn tải chính trong lúc chờ pass: **WebKit harness của T8-228** — snapshot `ps` lúc 21:02:51Z: `WebKitWebProcess` 49,2% + `MiniBrowser` 22,6% CPU; lúc 21:32:07Z (giữa pass d): `WebKitWebProcess` 97,1% + `MiniBrowser` 30,3% CPU; cộng thêm vite của T4-228 (~10%) + `probe121t3-ghost-k7.webkit.mjs` của T4. Tải này giải thích (i) load5 kẹt > 2,0 khiến pass a/d phải chờ lâu, (ii) decode chậm + demux > 900 ms + flush ≥ 6 s chỉ ở pass d (chạy đúng lúc WebKit nặng nhất), (iii) d lấy mẫu chậm (4.612 record). T4-228 không mở cửa W1 nào khác trong lúc P3 đo (chỉ 1 cửa 21:02–21:10:30Z); P3 không chạy nặng trong cửa đó.

## §9. Boot — #175 (đề xuất T01-228), cả 6 pass trên cùng 1 boot

- **#175:** btime 1796330077 (20:34:37Z 03/12/2026), boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`. Mọi phép đo smoke/long/a/b/c/d đều trên #175, toàn bộ OK att1 (trừ nhãn att2 của a, xem §8). Số hiệu #175 là ĐỀ XUẤT của T01-228 trong GAP §156 — parent quyết lúc đóng 228. POSTBOOT #175 — T56-228 phụ trách (không phải P3).
- **#174:** btime 1796319143 (17:32:23Z 03/12), boot_id `e89d21fc-1eac-47f6-94c9-2e90b04ce560`, sống 10.934 s — chết TRƯỚC khi đợt mở (reboot 20:34:37Z, chỉ ~1 phút trước giờ mở 20:35:51Z); không có phép đo P3 nào trên #174. **#173:** sống 201.998 s (09:25:45Z 01/12 → 17:32:23Z 03/12 — đính chính §156: §155 ghi #173 "mới" lúc parent đóng 227 đã lỗi thời lúc mở đợt).
- ENOSPC #174/#175 FINAL — T2-228 phụ trách (không phải P3).

## §10. W1 — P3 không tương tác

- P3 không chạy nặng trong cửa W1 21:02–21:10:30Z (xem §8 — chỉ chờ, không launch, không ghi file). P3 không đóng góp số liệu yên đợt này (T4-228 phụ trách yên #95).

## §11. Quan sát

- **N11b lần đầu +4 điểm/đợt; median ĐỔI sau 1 đợt đứng yên:** 4 điểm mới đều < median cũ nên median tụt 2,625 → 2,590 s; chuỗi đổi bắt đầu lại từ 1. Cả 4 pass đều giữ load launch→click — quy trình chờ máy rảnh (GOOD2 + kiểm lại trước launch) đang phát huy: đợt 227 a/d vọt loadPreClick, đợt này không pass nào vọt. Phần dư fetch+setup của d (~1.314 ms) lớn nhất đợt — do tải T8 lúc khởi động chrome, không phải hồi quy code.
- **Flush chậm TÁI XUẤT nhưng CHỈ ở pass d:** ph1 2/34 (từ 0/34 đợt 227); cả hai đều ở d (flush 7.103 ms và 6.429 ms, decode 7.475/7.600 ms). a/b/c/long 0 lần ≥ 6 s. Cơ chế ủng hộ: d chạy đúng lúc WebKit T8 chiếm ~127% CPU (loadEnd d 7,82; load1@end lần 2 re-decode 8,51); flush~cpumean r=+0,375 trong pool (n=811) vẫn dương. Decode chậm là triệu chứng tải máy, không phải hồi quy code (bundle không đổi từ đợt 214). Early-rate chỉ tính long+a nên sampler vẫn TẮT đúng luật — nhưng luật (f)-221 mù pass d; P3 ghi nhận để parent xem có cần sửa luật không (F-228-P3-5).
- **D-sàn12 H3 thử nghiệm — đợt đầu tiên:** 0/541 miss trên toàn pool; miss mới đợt 228 = 0/29 dưới cả D12/H3/H2. H3 nâng preload thật ở 174/541 rebuild (32,2% — khớp 161/512 = 31,4% của P4-227; +13 lần nâng từ 29 rebuild mới: long 8, d 5), preload TB 15,91 s (+1,59 s so với D12). H2 nâng 317/541 (58,6% — khớp 305/512 = 59,6% của P4-227), TB 18,06 s (+3,74 s). H3 vẫn rẻ bằng nửa H2 với cùng 0 miss; biên nhỏ nhất khi đủ: H3 0,639 s, H2 1,086 s, D12 0,391 s — đều KHÔNG ĐỔI. **Lưu ý phương pháp:** số "kích hoạt" theo điều kiện (H3: 350/541 = 64,7%) KHÁC số "nâng preload thật" (174/541 = 32,2%) — vì khi 3·max+1 ≤ preload D thì H3 không nâng gì thêm; con số so được với P4-227 là số nâng thật. K8 tệ thêm: 6/541 (trượt mới 228-d #1) — K8 đã bị loại, nay càng loại.
- **J15 biên 0,318 s KHÔNG ĐỔI** (226-c #7 vẫn là hẹp nhất lịch sử); J15 vẫn 0/541. Không rebuild 228 nào suýt trượt (biên hẹp nhất đợt là 7,400 s ở d #5; a/b/c/long đều ≥ 10,7 s).
- **RMS=0 (A) = 1 mẫu (pass d, idx 1495, ctxT 35,590, ph 270,4, tại rebuild #2)** — mẫu đơn lẻ tại ranh giới rebuild, cùng mẫu 224/225/226 (mỗi đợt đúng 1 mẫu); đợt 227 sạch 0 mẫu là ngoại lệ. (B) = 0 ở cả 6 pass.
- **playFalse 0 ở cả hai pha, cả 6 pass** — chuỗi sạch pha 2 = 2 đợt (227–228); pha 1 giữ 0/6 đợt thứ 6 liên tiếp (223–228).
- **Sampler:** early-rate 0,0% → không chạy (đợt thứ 2 liên tiếp); F-226-P3-7 vẫn mở vì không có mẫu mới.
- **Re-decode lần 2:** 4/5 nhanh hơn (từ 3/5 đợt 226, 4/5 đợt 227); long −2,211 ms là cặp nhanh nhất từng ghi (kỷ lục cũ d-227 −1,372 ms); cộng dồn 40/60. Chỉ d chậm hơn (+130 ms, dưới tải T8).
- **J live 29 rebuild như 227** nhưng phân bố khác: d 6 rebuild (227: 5) vì decode chậm kích hoạt rebuild thêm; playOk pha 1 cao tương đương (long 418, a–d 253–261).

## §12. Findings + bàn giao cho T10

- **F-228-P3-1:** D-sàn12 H3 THỬ NGHIỆM đợt đầu — 0/541 miss (D12 vẫn 2/541); H3 nâng thật 174/541 (32,2%), TB 15,91 s (+1,59 s); H2 nâng thật 317/541 (58,6%), TB 18,06 s (+3,74 s); miss mới 0/29 dưới cả 3 quy tắc; K8 tệ thêm 6/541. H3 vẫn rẻ bằng nửa H2 với cùng 0 miss — chưa có bằng chứng mới chống H3; thử nghiệm tiếp tục (parent quyết).
- **F-228-P3-2:** Driver ghi pass a "att2" trong khi probe log chỉ có 1 lần launch (21:13:10Z, sau W1) — lệch nhãn log, KHÔNG phải vi phạm (abortedW1=false, wroteDuringW1=false, không JSON aborted); cơ chế chưa tái tạo được — chờ T10/parent ghi nhận.
- **F-228-P3-3:** N11b +4 điểm (a 2,288 ms; b 2,089 ms; c 2,219 ms; d 2,588 ms — lần đầu 4 điểm/đợt); n 24 → 28, median 2,625 → **2,590 s (ĐỔI — chuỗi đổi bắt đầu lại = 1)**, mean 3,269 → 3,130 s, ĐẠT 26/28.
- **F-228-P3-4:** Sampler v2 KHÔNG chạy (early-rate 0/15 = 0,0% ≤ 15%) — đợt thứ 2 liên tiếp; F-226-P3-7 VẪN MỞ (không có mẫu mới để kết luận CPU-bound hay không).
- **F-228-P3-5:** Flush chậm TÁI XUẤT ở pass d (ph1 2/34, mọi pha 2/50 — từ 0/49 đợt 227); nguyên nhân là tải T8 WebKit, không phải hồi quy code; luật early-rate (f)-221 mù pass d — đề xuất parent xem có cần sửa luật không.
- **F-228-P3-6:** RMS=0 (A) = 1 mẫu (pass d idx 1495, tại rebuild #2), (B) = 0 mọi pass; PFR 0/153 lũy kế.
- **F-228-P3-7:** playFalse 0 mọi pha mọi pass — chuỗi sạch pha 2 = 2 đợt; pha 1 0/6 đợt thứ 6 liên tiếp (223–228).
- **F-228-P3-8:** Re-decode 4/5 nhanh hơn; long −2,211 ms là cặp nhanh nhất từng ghi; cộng dồn 40/60.
- **F-228-P3-9:** Dọn profile XONG — 6 profile đợt 227 (433.332.695 B) + 6 profile đợt 228 sau mỗi pass (433.338.000 B) đã xóa; tổng dọn 866.670.695 B; `tmp-round228-p3-profiles/` TRỐNG; F-227-P4-9 (b)+(c) ĐÓNG.
- **F-228-P3-10:** Nguồn tải nền XÁC ĐỊNH ĐƯỢC (trả F-227-T4-2): WebKit harness T8-228 là tải chính trong lúc P3 chờ (WebKitWebProcess ~97% + MiniBrowser ~30% CPU lúc 21:32Z) + vite/probe của T4-228; giải thích load5 kẹt > 2,0, decode chậm và lấy mẫu chậm ở pass d.
- **F-228-P3-11:** Cửa W1 21:02–~21:10:30Z (T4-228, ~8,5 phút) — P3 chờ đúng luật, 0 vi phạm W1/DECODE.
- **F-228-P3-12:** J live 29/29; J15 0/541 biên 0,318 s không đổi; D 2/541 không đổi.
- **Cho T10/parent:** (i) P4-228 đối chiếu N11b: n=28, median 2,590 s (n chẵn — trung bình 2 giá trị giữa 2,588/2,592), mean 3,130 s, ĐẠT 26/28, điểm mới a-228 = 2,288 ms (loadPreClick load1 1,12 < 1,2; boot #175 đề xuất), b-228 = 2,089 ms (0,70), c-228 = 2,219 ms (0,37), d-228 = 2,588 ms (0,79). (ii) GAP đổi giữa đợt: §156 append hợp pháp của T01-228 (1.549.162 → 1.555.669 B; `48ef7da2` → `6eb7fcdfe0a406d29b0e663a639e9be4`; 2.919 → 2.926 dòng); aggregate-227 bản parent không đổi md5 `c2ec0f08` (kiểm lại 21:47Z) — P3 tiếp tục và dùng GAP mới làm nguồn. (iii) Số đếm P3 đợt 228 để T10 cộng dồn: J live 29/29; J15 0/541; D 2/541; H3 0/541 (nâng thật 174/541); H2 0/541 (nâng thật 317/541); N11b +4 (n 28); playFalse ph1 0/6, ph2 0/6; RMS=0 (A) 1 mẫu (d), (B) 0; PFR 0/153; drift 74 cụm; sampler KHÔNG chạy; boot #175 (đề xuất T01-228; btime 1796330077, boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`); W1 21:02–~21:10:30Z; dọn profile 866.670.695 B.
