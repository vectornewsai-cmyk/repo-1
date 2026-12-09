# P3 đợt 227 — DECODE: J live + J15 offline + N11b + sampler v2 + đề xuất quy tắc D-sàn12

- **Đợt:** 227 — Editing Core, Audio Mixer, đợt thứ 37 theo hướng mới (user 25/11/2026).
- **Mở:** cron 15:35 +07 01/12/2026, run 240. **Đóng P3:** ~09:52Z 01/12/2026 (hạn cứng 11:35:51Z; hạn cờ ~11:00Z).
- **GAP ĐỔI MD5 GIỮA ĐỢT (append HỢP PHÁP — theo tiền lệ 225/226):** lúc mở GAP = 1.534.003 B / `46838cd5` (khớp brief); lúc ~08:40Z T01-227 append §154 (đợt 226) → GAP = 1.541.235 B / `79c8fa63`, 2.911 dòng (§154 ở dòng 2905). P3 xác minh độc lập: md5 + số dòng + dòng đầu §154 đều khớp thông báo của điều phối; aggregate-220–226 KHÔNG ĐỔI md5 (kiểm lại 09:52Z). Đây là append hợp pháp của T01, không phải viết lại — P3 tiếp tục và dùng GAP mới làm nguồn. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.
- **REBOOT GIỮA ĐỢT (mới):** boot **#172 chết ~09:25:45Z** (btime 1796109936 = 07:25:36Z → sống 7.209 s); boot **#173 MỚI** (btime 1796117145 = 09:25:45Z 01/12/2026, boot_id `ea6a7aec-fac7-4d03-92ff-4103eed5ade4`). Driver gốc của P3 bị **SIGTERM đúng lúc reboot** (giữa lúc pass c đang chờ máy rảnh — c chưa từng launch probe, cờ DECODE-MEASURING sạch, không probe nào còn chạy); P3 resume c/d sạch trên #173 (09:26:49–09:49:17Z), cả hai att1 OK. **smoke/long/a/b chạy trên #172; c/d chạy trên #173** (JSON probe không lưu bootNum nên dữ liệu không bị ghi sai nhãn; chỉ log resume ghi `BOOT_NUM=172` — nhãn sai, xem §9). /tmp bị xóa theo tmpfs khi reboot (mất 2 script phân tích D-sàn12 bản gốc — đã tái tạo trong round227-p3, kết quả khớp y hệt bản chạy trước reboot).
- **Boot:** **#172** (btime 1796109936; boot_id `11d65114-e662-4d31-9e15-8bab439d8480`) cho smoke/long/a/b; **#173** (btime 1796117145; boot_id `ea6a7aec-fac7-4d03-92ff-4103eed5ade4`) cho c/d. POSTBOOT #173 chưa tồn tại — nợ T56-228.
- **Bundle:** `apps/web/dist/assets/index-B1Jbdgz2.js`, md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.
- **Cửa sổ J15:** 15 s + 3× (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` = 15, không đổi).
- **Kết quả đo:** tsc exit 0 (08:39:12–08:40:06Z); suite 139/139 PASS; smoke exit 0 (08:44–08:45Z); 6/6 pass OK att1 (smoke + long trên #172 lúc 08:44–08:50Z; a/b trên #172 lúc 09:07–09:24Z; c/d trên #173 lúc 09:30–09:49Z).

## §1. Bảng tóm tắt

| Hạng mục | Đợt 227 | Đợt 226 |
|---|---|---|
| J live | **29/29 rebuild pha 1, 0 trượt** (ít rebuild hơn: decode nhanh hơn) | 39/39 |
| J15 offline | **0/512, biên 0,318 s KHÔNG ĐỔI** (226-c #7 vẫn là hẹp nhất) | 0/483, biên 0,318 s |
| D-sàn12 | **2/512, KHÔNG trượt thêm** | 2/483, TRƯỢT THÊM |
| N11b | **+2 điểm (b 3,107 ms, c 1,974 ms)** — n 22→**24**, median 2,625 s **KHÔNG ĐỔI (chuỗi đổi DỪNG ở 4)**, mean 3,335→**3,269 s**, ĐẠT **22/24** | +1 điểm; n 21→22; median 2,610→2,625 s; ĐẠT 20/22 |
| Sampler v2 | **KHÔNG CHẠY** (early-rate 0,0% ≤ 15%) — lần đầu kể từ đợt 224 | CHẠY cho b/c/d (early-rate 70,0%) |
| Flush chậm ≥ 6 s | pha 1 **0/34 (0%)**; mọi pha **0/49 (0%)** — ĐẢO NGƯỢC hoàn toàn | pha 1 28/44 (63,6%); mọi pha 39/64 (60,9%) |
| RMS=0 sau tiếng đầu, pha 1 | (A) **0 mẫu**; (B) chuỗi ≥3 = **0** ở cả 6 pass — sạch nhất từ trước | (A)=1 mẫu đơn lẻ (long); (B)=0 |
| PFR (partial fail / load) | **0 rec có pfr ở cả 6 pass**; lũy kế **0/147** lần load (+6/đợt, theo cách đếm đợt 224) | 0/141 |
| playFalse | pha 1: **0 ở cả 6 pass**; pha 2: **0 ở cả 6 pass** — chuỗi sạch pha 2 bắt đầu lại | pha 1: 0/6; pha 2: 1 (pass d) — chuỗi đứt |
| Cụm drift | long 26, a 13, b 15, c 11, d 14 — **tổng 79** | tổng 121 |
| RE-DECODE [270,300] lần 2 nhanh hơn | **4/5** (a −286 ms, b −809 ms, c −201 ms, d −1.372 ms; long +318 ms chậm hơn); cộng dồn 217–227: **36/55 cặp** | 3/5; cộng dồn 32/50 |
| tsc / suite | 0 lỗi / 139/139 PASS | 0 lỗi / 139/139 PASS |
| Smoke | PASS; decode đầu 4,223 ms ở loadPreClick 7,99 | PASS; decode đầu 17,275 ms ở loadPreClick 14,02 |

## §2. J live — 29/29 rebuild pha 1, 0 trượt

| Pass | Boot | Rebuild ph1 | Trượt | Decode max ph1 | Decode đầu | Biên hẹp nhất |
|---|---|---|---|---|---|---|
| long | #172 | 9 | 0 | 6,406 ms | 2,273 ms | 8,594 s (#8: decode 6,406 ms, preload 15 s) |
| a | #172 | 5 | 0 | 2,866 ms | 2,376 ms | 12,134 s (#1: decode 2,866 ms, preload 15 s) |
| b | #172 | 5 | 0 | 3,144 ms | 3,107 ms | 11,856 s (#4: decode 3,144 ms, preload 15 s) |
| c | #173 | 5 | 0 | 2,472 ms | 1,974 ms | 12,528 s (#3: decode 2,472 ms, preload 15 s) |
| d | #173 | 5 | 0 | 2,935 ms | 2,643 ms | 12,065 s (#3: decode 2,935 ms, preload 15 s) |
| **Tổng** | — | **29** | **0** | — | — | **hẹp nhất đợt: long #8, 8,594 s** |

- Chuỗi decode pha 1 (ms): long [2.273, 2.724, 2.821, 1.731, 4.184, 3.094, 3.745, 3.140, **6.406**, 3.380]; a [2.376, 2.866, 1.608, 2.518, 2.845, 1.582]; b [3.107, 1.717, 2.153, 2.000, 3.144, 3.052]; c [1.974, 1.636, 1.907, 2.472, 2.257, 1.833]; d [2.643, 1.811, 2.329, 2.935, 2.578, 2.016].
- Pha 2 (chẩn đoán, không tính vào J live): rebuild long 2 (max 3,585 ms), a 2 (max 2,597 ms), b 2 (max 3,118 ms), c 2 (max 3,243 ms), d 2 (max 2,117 ms); re-decode [270,300] 1/pass: long 2,591 ms, a 2,090 ms, b 2,298 ms, c 1,773 ms, d 1,271 ms.
- playOk (pha 1): long 415, a 253, b 245, c 250, d 251, smoke 99. playFalse pha 1 = 0 ở cả 6 pass; playFalse pha 2 = 0 ở cả 6 pass (xem §11).
- Decode nhanh hẳn so với 226 (max ph1 6,406 ms so với 17,497 ms; mọi decode a/b/c/d đều < 3,2 s). Vì decode nhỏ nên preload luôn chạm sàn 15 s (3x+1 chỉ 6–10 s) — biên J live đợt này rộng (8,6–12,5 s). Ít rebuild hơn 226 (29 vs 39) trong khi playOk cao hơn — chưa rõ cơ chế, ghi nhận để theo dõi (xem §11).
- Smoke decode đầu 4,223 ms ở loadPreClick 7,99 (máy nặng lúc mở đợt nhưng nhẹ hơn 226: 17,275 ms ở 14,02); smoke không vào pool.

## §3. J15 offline — 0/512, biên 0,318 s KHÔNG ĐỔI (pool 208–227)

Pool 90 file (85 file đợt 208–226 + 5 file mới long/a/b/c/d; smoke không vào pool), 512 rebuild (483 + 29).

| Ứng viên | Trượt /512 | Đợt 226 (/483) | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2-gốc | 21 | 18 | 0,188 s |
| B — 2max3+1 | 8 | 6 | 0,453 s |
| C — 2med3+1 | 12 | 10 | 0,345 s |
| **D — sàn 12 s** | **2** | **2** | **0,391 s** |
| E — sàn 75% max | 18 | 16 | 0,107 s |
| F — 2max5+1 | 8 | 6 | 0,453 s |
| G — B+sàn 75% | 8 | 6 | 0,453 s |
| H — 2.5x+1 | 8 | 7 | 0,199 s |
| I — 3x+1 | 4 | 4 | 0,226 s |
| J — max(12, 3x+1) | **0** | 0 | **0,318 s** |
| **J15 — max(15, 3x+1)** | **0** | **0** | **0,318 s** |

- **Không có rebuild mới nào gây trượt cho bất kỳ ứng viên nào** (29 rebuild mới đều decode ≤ 6,406 ms, preload luôn 15 s sàn — mọi ứng viên đều đủ). 2 trượt D vẫn là 224-a #1 và 226-c #7, không đổi.
- **Vọt decode (512 cặp kề):** max 6,61× KHÔNG ĐỔI (213-a #2); >2×: 36 cặp (226: 34; +2 mới — **cả hai ở pass long: #4 2,42× (1,731 → 4,184 s), #8 2,04× (3,140 → 6,406 s)**); >3×: 7 (không đổi); >4×: 2 (không đổi); >7,5×: 0 (vạch cảnh báo (o2)-213 không chạm).
- J15 > 15 s: 254 rebuild (226: 253; +1 mới), vẫn **5 trường hợp phân biệt thật** (không thêm — không rebuild 227 nào có decode-sau > 15 s). J12 > 12 s: 304 rebuild (226: 301; +3 mới), **15 trường hợp phân biệt thật** (không đổi).
- Flush pool: lần đầu ph1 n=72 (med 2,887 ms, mean 3,422 ms, max 12,685 ms); rebuild ph1 n=457 (med 4,087 ms, mean 4,699 ms, max 16,669 ms); re-decode ph2 n=67 (med 2,200 ms, mean 3,097 ms, max 11,486 ms); tất cả ph1 n=529 (med 3,704 ms, mean 4,525 ms, max 16,669 ms). Demux > 900 ms: 32 (KHÔNG ĐỔI — không có demux 227 nào vượt 900 ms; max demux 227 là 575 ms, long lần 2). flush/tổng decode med 0,86 (không đổi). flush~load1mean r=+0,236 (n=761); flush~cpumean r=+0,393.
- Flush medians đều GIẢM so với 226 (lần đầu 3,027 → 2,887 ms; rebuild 4,253 → 4,087 ms; tất cả ph1 4,036 → 3,704 ms) — phù hợp với decode nhanh toàn đợt (xem §11, F-227-P3-5).

## §4. N11b — +2 điểm (b, c); median GIỮ 2,625 s (chuỗi đổi DỪNG ở 4)

| Pass | Boot | Trip (load1) | Launch (load1) | Click loadPreClick | Decode đầu pha 1 | N11b? |
|---|---|---|---|---|---|---|
| long | #172 | — (P3 gốc) | — | 2,19 | 2,273 ms | Không (long không bao giờ tính) |
| a | #172 | hết 900 s chờ (09:05:31, load1 2,62) → best-effort; GOOD2 tới launch 09:07:46 (0,80) | 09:07:46 (0,80) | 2,47 | 2,376 ms | Không (2,47 ≥ 1,2 — vọt trong lúc khởi động chrome) |
| b | #172 | launch 09:20:40 (0,54) | 09:20:40 (0,54) | 0,77 | 3,107 ms | **CÓ — 3,107 ms** |
| c | #173 | trip 09:29:19, launch 09:30:21 (0,35) | 09:30:21 (0,35) | 0,57 | 1,974 ms | **CÓ — 1,974 ms** |
| d | #173 | trip 09:44:17, launch 09:45:19 (0,65) | 09:45:19 (0,65) | 1,70 | 2,643 ms | Không (1,70 ≥ 1,2 — vọt trong lúc khởi động chrome) |

- a và d đều trip/launch ở load thấp nhưng loadPreClick vọt lên trong ~2 phút khởi động chrome (a: 0,80 → 2,47; d: 0,65 → 1,70) — cùng hiện tượng vọt launch→click đã thấy ở 223–226, vẫn là nguyên nhân chính khiến N11b không thêm được nhiều điểm. b/c giữ load từ launch tới click (b: 0,54 → 0,77; c: 0,35 → 0,57).
- Phân bố mới, n=24 (giây): 1,296 / 1,516 / 1,887 / 1,907 / **1,974** / 1,988 / 2,193 / 2,277 / 2,473 / 2,475 / 2,592 / **2,610** / **2,640** / 2,851 / **3,107** / 3,286 / 3,576 / 3,795 / 4,519 / 4,561 / 4,621 / 4,693 / 6,734 / 8,874.
- **Median (n chẵn = trung bình 2 giá trị giữa, thứ 12 và 13) = (2,610 + 2,640)/2 = 2,625 s — KHÔNG ĐỔI so với 2,625 s đợt 226.** Chuỗi median đổi 4 lần liên tiếp (2,601 → 2,592 → 2,610 → 2,625) DỪNG tại đây: hai điểm mới (1,974 s và 3,107 s) rơi đối xứng hai phía median nên median đứng yên. Mean = 78,445/24 = **3,269 s** (từ 3,335 s). **ĐẠT (≤ 5 s): 22/24** (chỉ 6,734 s và 8,874 s vượt).
- **Ghi rõ cho P4-227 đối chiếu độc lập:** n=24; median 2,625 s (n chẵn — trung bình 2 giá trị giữa 2,610/2,640); mean 3,269 s; ĐẠT 22/24; điểm mới b-227 = 3,107 ms (loadPreClick load1 0,77 < 1,2; boot #172) và c-227 = 1,974 ms (loadPreClick load1 0,57 < 1,2; boot #173 — pass c chạy sau reboot).

## §5. Sampler v2 — KHÔNG CHẠY (early-rate 0,0%)

- Early-rate sau pass a (09:11:43Z): long 0/10 + a 0/6 = **0/16 = 0,0% ≤ 15%** → theo luật (f)-221, **KHÔNG chạy sampler v2 cho b/c/d**. Cờ `SAMPLER227-ON` KHÔNG được tạo (lần đầu kể từ đợt 224 sampler không chạy; 225: 66,7%, 226: 70,0%).
- Mẫu sampler: conc227-long/a/b/c/d đều n=0 (đúng — không có cờ). Tương quan flush~sampler đợt này: KHÔNG TÍNH ĐƯỢC (n=0) — **F-226-P3-7 (tương quan yếu n=24, cần thêm mẫu để kết luận CPU-bound hay không) VẪN MỞ, không có dữ liệu mới**.
- Early-rate sụp 70,0% → 0,0% là cùng một hiện tượng với decode nhanh toàn đợt (§11): không còn flush chậm để sampler đo.

## §6. Drift — 79 cụm (226: 121), chẩn đoán-only

| Pass | Cụm drift | Mẫu over-bar (nOverBar) | Mẫu in-pass |
|---|---|---|---|
| long | 26 | 112 | 6,758 |
| a | 13 | 105 | 4,493 |
| b | 15 | 94 | 4,603 |
| c | 11 | 148 | 4,809 |
| d | 14 | 119 | 4,834 |
| **Tổng** | **79** | **578** | **25,497** |

- Cụm giảm mạnh so với 226 (121 → 79) trong khi mẫu in-pass TĂNG (15,535 → 25,497): các pass đợt này ghi được nhiều mẫu hơn (long 9,082 record so với ~5,4k đợt 226 — vòng poll chạy dày hơn do máy rảnh hơn trong lúc ghi) nhưng drift vượt bar ít hơn (578 vs 611). Cụm trung bình ~7,3 mẫu/cụm (226: ~5 mẫu/cụm) — riêng pass c có 1 cụm lớn 75 mẫu (idx 5–79, t 12,986–14,181 ms, ph đóng băng ~300,33–300,47, drift −0,53..−0,89): cụm ngay đầu pass, trước khi phát thực sự bắt đầu — nhiễu khởi động, không phải freeze giữa pass.
- Chi tiết pass long (đại diện): |drift| |peakHz/ph| n=6,758, med 0,096, p90 0,348, max 0,667 (bar 0,5 s); FROZEN n=4,220, med 0,137, p90 0,415, max 0,667, over-bar 112; MOVING n=2,538, med 0,063, p90 0,137, max 0,667, over-bar 1.
- |drift| các pass còn lại: a n=4,493 med 0,126 p90 0,367 max 0,596; b n=4,603 med 0,130 p90 0,367 max 0,696; c n=4,809 med 0,130 p90 0,300 max 0,893; d n=4,834 med 0,130 p90 0,300 max 1,300. FROZEN over-bar: a 104, b 93, c 141, d 119. MOVING over-bar: a 1, b 1, c 7, d 1.
- Drift chỉ chẩn đoán, không ảnh hưởng verdict (như mọi đợt).

## §7. Re-decode [270,300] — lần 2 nhanh hơn 4/5

| Pass | Lần 1 (decode / flush) | Lần 2 (decode / flush) | Chênh tổng |
|---|---|---|---|
| long | 2,273 ms / 1,764 ms | 2,591 ms / 1,923 ms | **+318 ms (chậm hơn)** |
| a | 2,376 ms / 1,811 ms | 2,090 ms / 1,599 ms | **−286 ms (nhanh hơn)** |
| b | 3,107 ms / 2,609 ms | 2,298 ms / 1,688 ms | **−809 ms (nhanh hơn)** |
| c | 1,974 ms / 1,586 ms | 1,773 ms / 1,315 ms | **−201 ms (nhanh hơn)** |
| d | 2,643 ms / 2,169 ms | 1,271 ms / 732 ms | **−1,372 ms (nhanh hơn)** |
| smoke | 4,223 ms / 3,657 ms | 2,017 ms / 1,470 ms | −2,206 ms (không tính vào 5 pass) |

- 4/5 nhanh hơn (a, b, c, d); median 5 cặp mới −286 ms. Cộng dồn 217–227: **36/55 cặp** lần 2 nhanh hơn (226: 32/50). Chênh lệch chủ yếu ở flush (d −1,437 ms; long +159 ms), demux đóng góp nhỏ (trừ long lần 2 demux 575 ms).
- d lần 2 nhanh hơn tới −1,372 ms — cặp re-decode nhanh nhất đợt (lần 1 của d là chậm thứ hai trong 5 pass).

## §8. Luật cờ DECODE — P3: 0 vi phạm

- Cờ `DECODE-MEASURING` dựng trước mỗi probe, gỡ ngay sau khi probe xong (6/6 pass: smoke 08:44–08:45Z, long 08:45–08:50Z trên #172; a 09:07–09:11Z, b 09:20–09:24Z trên #172; c 09:30–09:33Z, d 09:45–09:49Z trên #173). `W1-ACTIVE` kiểm ở cả 3 đường (`repo-1/`, `hidden_files/`, `round227-t4/`) trước mọi bước nặng — **vắng mặt trong toàn bộ đợt** (kiểm lúc mở 08:39Z, trước mỗi lần launch, và kiểm lại 09:52Z); không có lần nào probe bị W1 hủy (`abortedW1=false` ở cả 6 JSON). Không còn marker DECODE-MEASURING sót sau khi đóng (kiểm lại 09:52Z).
- **Sự cố SIGTERM/reboot (~09:25:45Z):** driver gốc bị SIGTERM đúng lúc reboot, giữa lúc pass c đang chờ máy rảnh (poll cuối 09:26:07Z, load1 1,12/load5 2,52 — chưa launch). Lúc đó KHÔNG có probe nào chạy, KHÔNG có cờ DECODE-MEASURING (xác minh 09:26Z), KHÔNG có ghi file nào dở dang (JSON c chưa tồn tại; JSON a/b đã đóng xong 09:10/09:23). Resume c/d chạy sạch sau reboot. P3 không viết file nào trong bất kỳ cửa W1 nào (không có cửa nào mở), không có near-miss.
- **PROFILE sang /home (F-226-P3-4 — ĐÃ XỬ LÝ phía P3):** probe 227 dùng profile chrome tại `~/workspace/tmp-round227-p3-profiles/` thay vì /tmp (đổi mặc định trong `audio-probe-227.mjs`); 6 profile = 414 MB trên /home, **/tmp giữ 0–1% suốt đợt** (so với 80% đầy đợt 226). Không còn nguy cơ ENOSPC giết sampler — dù đợt này sampler không chạy nên chưa có kiểm chứng trực tiếp dưới tải sampler.

## §9. Boot — #172 (smoke/long/a/b) + #173 (c/d)

- **#172:** btime 1796109936 (07:25:36Z 01/12/2026), boot_id `11d65114-e662-4d31-9e15-8bab439d8480`. Chết ~09:25:45Z trong lúc P3 chờ pass c — sống 7.209 s. Mọi phép đo smoke/long/a/b đều trên #172, toàn bộ OK att1. POSTBOOT #172 — T56-227 phụ trách (không phải P3).
- **#173:** btime 1796117145 (09:25:45Z 01/12/2026), boot_id `ea6a7aec-fac7-4d03-92ff-4103eed5ade4`. Mọi phép đo c/d đều trên #173, toàn bộ OK att1. **Lưu ý nhãn:** script resume-cd export `BOOT_NUM=172` (copy từ bản 226) nên log driver ghi BOOT_NUM=172 cho c/d — NHÃN SAI; JSON probe không lưu bootNum nên dữ liệu gốc không bị ghi sai nhãn, và P3 phân biệt boot theo giờ chạy + boot_id trong log resume (09:26:49Z, boot `ea6a7aec…`). POSTBOOT #173 chưa tồn tại — nợ T56-228.
- **#171:** không còn phép đo nào đợt này (chết 07:25:36Z, trước khi đợt mở). ENOSPC #172/#173 — T2-227 xác định FINAL (không phải P3).

## §10. W1 — P3 không tương tác

- P3 không chạy nặng trong bất kỳ cửa W1 nào (xem §8 — không có cửa nào mở trong suốt đợt). P3 không đóng góp số liệu yên đợt này (T4-227 phụ trách yên #94).

## §11. Quan sát

- **Decode chậm ĐẢO NGƯỢC hoàn toàn:** pha 1 0/34 flush ≥ 6 s (từ 28/44 = 63,6% đợt 226); mọi pha 0/49; flush max đợt chỉ 5,793 ms (long rebuild #8). Flush medians pool đều giảm. **F-226-P3-5 ĐÓNG bằng chẩn đoán.** Cơ chế ủng hộ: flush~load1mean r=+0,236 và flush~cpumean r=+0,393 trong pool (n=761) — đợt 226 máy nặng dai dẳng (load1 lúc mở 3,34–10,62), đợt 227 các pass launch ở load thấp (GOOD2 0,35–0,80) và decode-ends ghi load1@end phần lớn ≤ 6. Decode chậm là triệu chứng tải máy, không phải hồi quy code (bundle không đổi từ đợt 214).
- **D-sàn12 KHÔNG trượt thêm:** 2/512 — ghi chú leo thang (g)-224 đã kích hoạt ở 226, parent GIỮ sàn 12 s; đợt này không thêm bằng chứng mới cho việc tăng sàn. Đề xuất quy tắc lịch sử ở §12 (F-227-P3-1) — P3 không tự đổi sàn.
- **J15 biên 0,318 s KHÔNG ĐỔI** (226-c #7 vẫn là hẹp nhất lịch sử); J15 vẫn 0/512. Không rebuild 227 nào suýt trượt (biên hẹp nhất đợt là 8,594 s).
- **RMS=0 (A) = 0, (B) = 0 ở cả 6 pass** — sạch nhất từ trước (224/225/226 mỗi đợt đều có đúng 1 mẫu đơn lẻ tại ranh giới rebuild; đợt này không còn mẫu nào).
- **playFalse 0 ở cả hai pha, cả 6 pass** — mẫu pha 2 duy nhất đợt 226 (pass d idx 4123, kèm holdBranchRestart) KHÔNG tái diễn; chuỗi 0 playFalse pha 2 bắt đầu lại (1 đợt); pha 1 giữ 0/6 đợt thứ 5 liên tiếp (223–227).
- **N11b:** +2 điểm (b, c — lần đầu có 2 điểm mới trong một đợt kể từ 225); median ĐỨNG YÊN 2,625 s (chuỗi đổi dừng ở 4); a/d vẫn vọt loadPreClick trong lúc khởi động chrome.
- **Sampler:** early-rate 0,0% → không chạy (lần đầu kể từ 224); F-226-P3-7 vẫn mở vì không có mẫu mới.
- **Re-decode lần 2:** 4/5 nhanh hơn (từ 3/5 đợt 226); cộng dồn 36/55.
- **J live ít rebuild hơn** (29 vs 39) trong khi playOk pha 1 cao hơn (long 415, a–d 245–253 so với 223–249 đợt 226) — chưa rõ cơ chế, ghi nhận để theo dõi, không kết luận.

## §12. Findings + bàn giao cho T10

- **F-227-P3-1:** D-sàn12 KHÔNG trượt thêm (2/512). **ĐỀ XUẤT QUY TẮC LỊCH SỬ cho D-sàn12 (đề P3-227, parent quyết — P3 không tự đổi sàn):** phân tích offline trên toàn bộ pool 208–227 (512 rebuild, script `round227-p3/drule227.py`, kết quả `drule227-out.txt` — tái tạo sau reboot, khớp bản chạy trước reboot trên pool 483). Hai trượt D có cơ chế khác nhau nên KHÔNG có nhánh đơn nào sửa được cả hai: 224-a #1 (rebuild #1, lịch sử chỉ [4,992 s] — không thể "dip" vì chỉ có 1 mẫu) chỉ sửa được bằng nhánh "3 rebuild đầu"; 226-c #7 (rebuild #7, decode-trước 5,605 s dip dưới max lịch sử 7,933 s) chỉ sửa được bằng nhánh "3x khi dip". Kết quả kiểm trên pool:
  - D12 (hiện tại): trượt 2/512, preload TB 14,44 s.
  - Tăng sàn 12→15 s: trượt 1/512 (vẫn trượt c #7 — sàn KHÔNG phải nguyên nhân), TB 16,32 s — KHÔNG khuyến nghị.
  - K1 (3x cho 3 rebuild đầu): 1/512, TB 15,71 s. K2/K3/K4 (3x khi dip): 1/512, TB 15,67–16,08 s. K8 (3x khi decode-trước < median lịch sử): 5/512 — TỆ HƠN cả D (cả 5 trượt đều là rebuild #1, nơi last == median nên nhánh không kích hoạt) — loại.
  - **Phương án A (khuyến nghị): K7 — 3x khi lịch sử < 4 mẫu HOẶC decode-trước < max 3 mẫu gần nhất; còn lại 2x; sàn 12 s giữ nguyên: 0/512, preload TB 16,37 s (+1,93 s, +13% so với D12).**
  - **Phương án B (đơn giản): J12 = max(12, 3x+1): 0/512, preload TB 17,22 s (+2,78 s, +19%).**
  - D18: 0/512 nhưng TB 18,60 s — đắt nhất, không hơn K7/J12 về số trượt — loại.
  - Lưu ý trung thực: K7 kích hoạt nhánh 3x ở 81,8% số rebuild (K6: 88,9%) — thực chất gần như 3x luôn; tiết kiệm so với J12 chỉ ~0,85 s preload TB (~5%). Nếu parent chuộng đơn giản thì J12 hợp lý hơn K7. Biên nhỏ nhất khi ĐỦ của mọi quy tắc 0-trượt đều là 0,318 s (226-c #7) — không quy tắc nào nới được biên đó.
- **F-227-P3-2:** J15 0/512, biên 0,318 s không đổi; J15 > 15 s: 254 (+1), phân biệt thật vẫn 5; J12 > 12 s: 304 (+3), phân biệt thật vẫn 15.
- **F-227-P3-3:** playFalse 0 mọi pha mọi pass — chuỗi sạch pha 2 bắt đầu lại (1 đợt); pha 1 0/6 đợt thứ 5 liên tiếp (223–227).
- **F-227-P3-4:** Sampler v2 KHÔNG chạy (early-rate 0,0% ≤ 15%) — lần đầu kể từ 224; F-226-P3-7 VẪN MỞ (không có mẫu mới để kết luận CPU-bound hay không).
- **F-227-P3-5:** Decode chậm ĐẢO NGƯỢC (pha 1 0/34, mọi pha 0/49 flush ≥ 6 s; max flush 5,793 ms) — **F-226-P3-5 ĐÓNG bằng chẩn đoán** (triệu chứng tải máy, không phải hồi quy code).
- **F-227-P3-6:** N11b median GIỮ 2,625 s (chuỗi đổi 4 lần DỪNG); +2 điểm (b-227 3,107 ms trên #172, c-227 1,974 ms trên #173); n 22 → 24, mean 3,335 → 3,269 s, ĐẠT 22/24.
- **F-227-P3-7:** REBOOT giữa đợt 09:25:45Z (#172 → #173, #172 sống 7.209 s); driver gốc SIGTERM trong lúc c chờ máy (không mất dữ liệu — a/b đã đóng xong, c chưa launch); resume c/d sạch trên #173 att1 OK; nhãn BOOT_NUM=172 trong log resume là SAI cho c/d (JSON không lưu boot nên dữ liệu không sai nhãn); /tmp bị xóa theo tmpfs (mất 2 script phân tích D — đã tái tạo, kết quả khớp); POSTBOOT #173 chưa tồn tại — nợ T56-228.
- **F-227-P3-8:** RMS=0 (A)=(B)=0 mọi pass — sạch nhất từ trước; PFR 0/147 lũy kế.
- **F-227-P3-9:** PROFILE sang /home hiệu quả — F-226-P3-4 ĐÃ XỬ LÝ phía P3 (6 profile 414 MB trên /home; /tmp 0–1% suốt đợt, không còn nguy cơ ENOSPC giết sampler).
- **Cho T10/parent:** (i) P4-227 đối chiếu N11b: n=24, median 2,625 s (n chẵn — trung bình 2 giá trị giữa 2,610/2,640), mean 3,269 s, ĐẠT 22/24, điểm mới b-227 = 3,107 ms (loadPreClick load1 0,77 < 1,2; boot #172) và c-227 = 1,974 ms (loadPreClick load1 0,57 < 1,2; boot #173). (ii) GAP đổi giữa đợt: §154 append hợp pháp của T01-227 (08:40Z; 1.534.003 → 1.541.235 B; `46838cd5` → `79c8fa63`); aggregate-220–226 không đổi md5 (kiểm lại 09:52Z) — P3 tiếp tục và dùng GAP mới làm nguồn. (iii) Số đếm P3 đợt 227 để T10 cộng dồn: J live 29/29; J15 0/512; D 2/512; N11b +2 (n 24); playFalse ph1 0/6, ph2 0/6; RMS=0 (A) 0 mẫu, (B) 0; PFR 0/147; drift 79 cụm; sampler KHÔNG chạy; boot #172 (smoke/long/a/b) + #173 (c/d, btime 1796117145, boot_id `ea6a7aec-fac7-4d03-92ff-4103eed5ade4`).
