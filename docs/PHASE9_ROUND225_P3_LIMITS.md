# P3 đợt 225 — DECODE: J live + J15 offline + N11b + sampler v2 (LÀM LẠI)

- **Đợt:** 225 — Editing Core, Audio Mixer, đợt thứ 35 theo hướng mới (user 25/11/2026).
- **Mở:** cron 09:35 +07 01/12/2026, run 238. **Đóng P3:** ~04:55Z 01/12/2026 (hạn cứng 05:35:51Z; hạn cờ ~05:00Z).
- **LÀM LẠI:** P3-225 gốc dừng đúng luật ~03:56:50Z vì GAP đổi md5 (31b740e3 → da0ecc2e) — báo động GIẢ: đó là append §152 HỢP PHÁP của T01-225 (T7-225 xác minh độc lập khớp từng byte; parent xác minh 03:46:52Z + 03:55:07Z). P3 redo spawn ~03:59Z, tái dùng bằng chứng gốc (smoke + long, tsc, suite — đã xác minh lại từng byte) và chạy lại a/b/c/d. Mọi số liệu dưới đây dùng GAP `da0ecc2e`; xác minh lại lần cuối trước khi viết file này (04:55Z): aggregate-220 40.370 B / `82e10b4b`; 221 49.381 B / `4e2d74e6`; 222 47.705 B / `1f78e6ba`; 223 58.614 B / `33caa827`; 224 59.224 B / `b9a1833b`; GAP 1.540.043 B / `da0ecc2e`. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.
- **Boot:** **#170** (btime 1796095190 = 03:19:50Z 01/12/2026; boot_id `460e2ba4-6d7e-4370-bf6e-b16fb752265e`). #169 chết ~03:19:50Z, sống 7.271 s, KHÔNG BAO GIỜ được xác nhận chính thức (T01-225) — không có phép đo nào trên #169. Mọi phép đo đợt 225 đều trên #170.
- **Bundle:** `apps/web/dist/assets/index-B1Jbdgz2.js`, md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.
- **Cửa sổ J15:** 15 s + 3× (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` = 15, không đổi).
- **Kết quả đo:** tsc exit 0; suite 139/139 PASS; smoke exit 0 (03:35Z); 6/6 pass OK att1 (smoke + long trên #170 lúc 03:35–03:42Z; a/b/c/d trên #170 lúc 04:16–04:40Z).

## §1. Bảng tóm tắt

| Hạng mục | Đợt 225 | Đợt 224 |
|---|---|---|
| J live | **36/36 rebuild pha 1, 0 trượt** | 34/34 |
| J15 offline | **0/444, biên 3,391 s KHÔNG ĐỔI** | 0/408 |
| D-sàn12 | **1/444, KHÔNG trượt thêm** | 1/408 (mất sạch lần đầu) |
| N11b | **+2 điểm (c 3,795 ms, d 3,286 ms)** — n 19→**21**, median 2,592→**2,610 s (ĐỔI lần thứ 3 liên tiếp)**, mean 3,300→**3,323 s**, ĐẠT **19/21** | +1 điểm; n 18→19; median 2,601→2,592 s; ĐẠT 17/19 |
| Sampler v2 | **CHẠY cho b/c/d** (early-rate 66,7% > 15%) — lần thứ 2 liên tiếp | CHẠY cho b/c/d (early-rate 76,2%) |
| Flush chậm ≥ 6 s | pha 1 **21/41 (51,2%)**; mọi pha **29/60 (48,3%)** | pha 1 16/39 (41,0%); mọi pha 20/57 (35,1%) |
| RMS=0 sau tiếng đầu, pha 1 | (A) **1 mẫu đơn lẻ** (pass c, idx 1653, tại ranh giới rebuild); (B) chuỗi ≥3 = **0** ở cả 6 pass | (A)=3 mẫu đơn lẻ (long 1, a 2); (B)=0 |
| PFR (partial fail / load) | **0 rec có pfr ở cả 6 pass**; lũy kế **0/135** lần load (+6/đợt, theo cách đếm đợt 224) | 0/129 |
| playFalse | **0 ở cả 6 pass** — lần thứ 3 liên tiếp | 0/6 |
| Cụm drift | long 35, a 21, b 24, c 16, d 12 — **tổng 108** | tổng 93 |
| RE-DECODE [270,300] lần 2 nhanh hơn | **2/5** (c −1,006 ms, d −4 ms; long +3,847 ms, a +200 ms, b +240 ms; median 5 cặp mới +200 ms); cộng dồn 217–225: **29/45 cặp** | 3/5; cộng dồn 27/40 |
| tsc / suite | 0 lỗi / 139/139 PASS | 0 lỗi / 139/139 PASS |
| Smoke | PASS; decode đầu 6,716 ms ở loadPreClick 1,93 | PASS; decode đầu 13,006 ms ở 4,05 |

## §2. J live — 36/36 rebuild pha 1, 0 trượt

| Pass | Rebuild ph1 | Trượt | Decode max ph1 | Decode đầu | Biên hẹp nhất |
|---|---|---|---|---|---|
| long | 13 | 0 | 13,239 ms | 6,510 ms | 6,323 s (#2: decode 8,795 ms, preload 15,118 s) |
| a | 6 | 0 | 8,213 ms | 3,112 ms | 6,787 s (#6: decode 8,213 ms, preload 15 s) |
| b | 5 | 0 | 8,091 ms | 3,590 ms | 6,909 s (#5: decode 8,091 ms, preload 15 s) |
| c | 6 | 0 | 8,410 ms | 3,795 ms | 8,579 s (#1: decode 6,421 ms, preload 15 s) |
| d | 6 | 0 | 8,816 ms | 3,286 ms | 6,184 s (#1: decode 8,816 ms, preload 15 s) |
| **Tổng** | **36** | **0** | — | — | **hẹp nhất đợt: d #1, 6,184 s** |

- Chuỗi decode pha 1 (ms): long [6.510, 4.706, 8.795, **13.239**, 11.434, 10.274, 8.423, 11.992, 9.905, 10.585, 10.595, 10.712, 7.120, 10.029]; a [3.112, 6.410, 6.191, 7.309, 7.280, 3.129, 8.213]; b [3.590, 6.425, 5.781, 6.007, 4.425, 8.091]; c [3.795, 6.421, 6.845, 8.410, 2.807, 6.193, 6.832]; d [3.286, 8.816, 5.204, 8.110, 5.031, 8.687, 4.724].
- Pha 2 (chẩn đoán, không tính vào J live): rebuild long 4 (max 12.430 ms), a 3 (max 6.117 ms), b 3 (max 9.424 ms), c 2 (max 6.310 ms), d 2 (max 7.576 ms); re-decode [270,300] 1/pass: long 10.357 ms, a 3.312 ms, b 3.830 ms, c 2.789 ms, d 3.282 ms.
- playOk: long 389, a 232, b 233, c 234, d 231, smoke 91. playFalse = 0 ở cả 6 pass.
- Long là pass chậm nhất đợt: decode max 13,239 ms (vượt 12 s — xem §3), 11/14 flush pha 1 ≥ 6 s, 6 demux > 900 ms.

## §3. J15 offline — 0/444, biên 3,391 s KHÔNG ĐỔI (pool 208–225)

Pool 80 file (75 file đợt 208–224 + 5 file mới long/a/b/c/d; smoke không vào pool), 444 rebuild (408 + 36).

| Ứng viên | Trượt /444 | Đợt 224 (/408) | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2-gốc | 18 | 16 | 0,188 s |
| B — 2max3+1 | 6 | 5 | 0,453 s |
| C — 2med3+1 | 10 | 9 | 0,345 s |
| **D — sàn 12 s** | **1** | **1** | **0,391 s** |
| E — sàn 75% max | 16 | 14 | 0,107 s |
| F — 2max5+1 | 6 | 5 | 0,453 s |
| G — B+sàn 75% | 6 | 5 | 0,453 s |
| H — 2.5x+1 | 7 | 7 | 0,399 s |
| I — 3x+1 | 4 | 4 | 0,226 s |
| J — max(12, 3x+1) | **0** | 0 | 1,016 s |
| **J15 — max(15, 3x+1)** | **0** | **0** | **3,391 s (KHÔNG ĐỔI)** |

- **Hai rebuild mới gây trượt (đều ở đợt 225, đều được D/J/J15 hấp thụ):** 225-a rebuild #6 — decode 8,213 ms, preload-A 7,258 s (lịch sử: decode trước chỉ 3,129 ms) → chỉ trượt A + E; 225-d rebuild #1 — decode 8,816 ms, preload 7,572 s (lịch sử chỉ có 1 decode đầu 3,286 ms) → trượt A+B+C+E+F+G. Cả hai đều là mẫu "vọt decode đầu pass khi lịch sử còn ít" (giống 224-a #1), và cả hai đều nằm dưới sàn 12 s của D.
- **D-sàn12 KHÔNG trượt thêm (giữ 1/444)** — ghi chú leo thang (g)-224 ("nếu D trượt nữa ở 225, cân nhắc tăng sàn") KHÔNG kích hoạt. Trượt D duy nhất trong pool vẫn là 224-a #1.
- Vọt decode (444 cặp kề): max 6,61× KHÔNG ĐỔI (213-a #2: 1,013 s → 6,691 s); >2×: 30 cặp (224: 26; +4 mới: a #1 2,06×, a #6 2,62×, c #5 2,21×, d #1 2,68×); >3×: 6 (không đổi); >4×: 2 (không đổi); >7,5×: 0 (vạch cảnh báo (o2)-213 không chạm).
- J15 > 15 s: 219 rebuild (224: 190; +29 mới — từ long/a/b/c/d chậm của 225), vẫn **4 trường hợp phân biệt thật** (không đổi — đều từ 209-long). J12 > 12 s: 264 rebuild (224: 233; +31), **12 trường hợp phân biệt thật** (224: 11; +1 mới: **225-long #3, decode 13,239 ms**).
- Flush pool: lần đầu ph1 n=62 (med 2,887 ms, mean 3,429 ms, max 12,685 ms); rebuild ph1 n=389 (med 3,970 ms, mean 4,617 ms, max 12,573 ms); re-decode ph2 n=57 (med 2,418 ms, mean 3,086 ms, max 11,486 ms); tất cả ph1 n=451 (med 3,676 ms, mean 4,454 ms, max 12,685 ms). Demux > 900 ms: 30 (224: 24; +6 mới — tất cả từ 225-long: 907/1,218/1,657/1,314/1,134/1,141 ms). flush/tổng decode med 0,86 (224: 0,85). flush~load1mean r=+0,252 (n=648); flush~cpumean r=+0,378.

## §4. N11b — +2 điểm (c, d), median ĐỔI 2,592 → 2,610 s

| Pass | Trip (load1) | Launch (load1) | Click loadPreClick | Decode đầu pha 1 | N11b? |
|---|---|---|---|---|---|
| long | — (P3 gốc) | — | 7,05 | 6,510 ms | Không (long không bao giờ tính) |
| a | không ghi | 04:16:21 (0,95) | 2,24 | 3,112 ms | Không (2,24 ≥ 1,2) |
| b | 04:23:27 (kiểm lại 0,21) | 04:24:29 (0,39) | 1,51 | 3,590 ms | Không (1,51 ≥ 1,2) |
| c | 04:29:59 (kiểm lại 0,32) | 04:31:02 (0,30) | 0,28 | 3,795 ms | **CÓ — 3,795 ms** |
| d | 04:35:49 (kiểm lại 0,62) | 04:36:51 (0,44) | 0,52 | 3,286 ms | **CÓ — 3,286 ms** |

- **c và d đều GIỮ load từ launch tới click** (c: 0,30 → 0,28; d: 0,44 → 0,52) — lần đầu cả 2 pass đủ điều kiện đều giữ sạch. a/b đều vọt ở khoảng launch→click (a: 0,95 → 2,24; b: 0,39 → 1,51) — cùng hiện tượng vọt đã thấy ở 223/224, vẫn là nguyên nhân chính khiến N11b không thêm được nhiều điểm.
- Phân bố mới, n=21 (giây): 1,296 / 1,516 / 1,887 / 1,907 / 1,988 / 2,193 / 2,277 / 2,473 / 2,475 / 2,592 / **2,610** / 2,640 / 2,851 / **3,286** / **3,795** / 4,519 / 4,561 / 4,621 / 4,693 / 6,734 / 8,874.
- **Median (thứ 11/21) = 2,610 s — ĐỔI từ 2,592 s (lần thứ 3 liên tiếp median đổi: 2,610 → 2,601 → 2,592 → 2,610).** Mean = 69,788/21 = **3,323 s** (từ 3,300 s). **ĐẠT (≤ 5 s): 19/21** (chỉ 6,734 s và 8,874 s vượt). Cả 2 điểm mới đều chậm hơn median nên kéo median lên — median vẫn dao động quanh 2,6 s, chưa có xu hướng một chiều.
- **Ghi rõ cho P4-225 đối chiếu độc lập:** n=21; median 2,610 s; mean 3,323 s; ĐẠT 19/21; điểm mới duy nhất c-225 = 3,795 ms (loadPreClick 0,28 < 1,2) và d-225 = 3,286 ms (loadPreClick 0,52 < 1,2); boot #170.

## §5. Sampler v2 — CHẠY cho b/c/d (lần thứ 2 liên tiếp)

- Early-rate sau pass a (04:20:27Z): long 11/14 + a 3/7 = **14/21 = 66,7% > 15%** → theo luật (f)-221, **chạy sampler v2 cho b/c/d**. Cờ `SAMPLER225-ON` tạo 04:20:27Z.
- Mẫu sampler: conc225-long n=0, conc225-a n=0 (đúng — chạy trước khi có cờ), **conc225-b n=49, conc225-c n=49, conc225-d n=49**.
- Tương quan Pearson với flush (n=30 decode có sampler, b/c/d): flush~chromeCpu r=+0,243; **flush~nodeCpu r=+0,443**; flush~iowait r=−0,030; flush~steal r=−0,144; flush~busy r=−0,043; flush~dstate r=−0,154; flush~disk-await r=−0,219; flush~disk-util r=+0,019.
- Ảnh chụp mẫu điển hình (pass b, decode nhanh): chromeCpu ~132–142%, nodeCpu ~0,4–0,8%, iowait 0,1–4,8%, steal ~0,8–1,3%, busy ~44–56%, D=0, await 2,7–27,2 ms, util 0–1,6%.
- **Kết luận:** flush chậm tương quan mạnh nhất với CPU (nodeCpu +0,443; chromeCpu +0,243) và gần như KHÔNG tương quan với đĩa (await −0,219; util +0,019) — decode chậm là **CPU/contention-bound, không phải I/O-bound**. Cùng kết luận với 2 lần chạy sampler trước (221, 224). Sampler v2 chạy đúng luật đợt thứ 2 liên tiếp.

## §6. Drift — 108 cụm (224: 93), chẩn đoán-only

| Pass | Cụm drift | Mẫu over-bar (nOverBar) | Mẫu in-pass |
|---|---|---|---|
| long | 35 | 173 | 3,980 |
| a | 21 | 164 | 3,027 |
| b | 24 | 212 | 2,917 |
| c | 16 | 122 | 2,882 |
| d | 12 | 80 | 2,802 |
| **Tổng** | **108** | **751** | **15,608** |

- Cụm tăng so với 224 (93 → 108), tập trung ở long (35) + b (24) — b vừa có nOverBar cao nhất (212) vừa nhiều cụm (khác 224: b over-bar cao nhất 165 mẫu nhưng cụm ít, mẫu rải rác). Mẫu in-pass giảm (20,784 → 15,608) vì các pass b/c/d đợt này ít record pha 1 hơn (3,137/3,061/2,986 so với 4,817/4,674/4,510 đợt 224) — không phải lỗi đo; số record pha 1 dao động theo từng pass.
- Chi tiết pass long (đại diện): |drift| |peakHz/ph| n=3,980, med 0,163, p90 0,404, max 1,619 (bar 0,5 s); FROZEN n=2,941, med 0,215, p90 0,430, max 1,426, over-bar 168; MOVING n=1,039, med 0,070, p90 0,174, max 1,619, over-bar 15.
- |drift| các pass còn lại: a n=3,027 med 0,159 p90 0,463 max 0,870; b n=2,917 med 0,159 p90 0,448 max 0,596; c n=2,882 med 0,133 p90 0,448 max 0,859; d n=2,802 med 0,133 p90 0,404 max 0,726. FROZEN over-bar: a 161, b 208, c 120, d 77.
- Drift chỉ chẩn đoán, không ảnh hưởng verdict (như mọi đợt).

## §7. Re-decode [270,300] — lần 2 nhanh hơn 2/5

| Pass | Lần 1 (decode / flush) | Lần 2 (decode / flush) | Chênh tổng |
|---|---|---|---|
| long | 6,510 ms / 5,641 ms | 10,357 ms / 9,614 ms | **+3,847 ms (chậm hơn)** |
| a | 3,112 ms / 2,379 ms | 3,312 ms / 2,567 ms | +200 ms (chậm hơn) |
| b | 3,590 ms / 3,112 ms | 3,830 ms / 3,308 ms | +240 ms (chậm hơn) |
| c | 3,795 ms / 3,292 ms | 2,789 ms / 2,067 ms | **−1,006 ms (nhanh hơn)** |
| d | 3,286 ms / 2,882 ms | 3,282 ms / 2,913 ms | **−4 ms (nhanh hơn)** |
| smoke | 6,716 ms / 6,002 ms | 5,083 ms / 3,985 ms | −1,633 ms (không tính vào 5 pass) |

- 2/5 nhanh hơn (c, d); median 5 cặp mới +200 ms. Cộng dồn 217–225: **29/45 cặp** lần 2 nhanh hơn (224: 27/40). Chênh lệch chủ yếu ở flush (long +3,973 ms; c −1,225 ms), demux đóng góp nhỏ.
- Lần 2 chậm hơn ở 3/5 pass — đảo ngược so với 224 (3/5 nhanh hơn). Long lần 2 chậm hơn tới +3,847 ms — cặp re-decode chậm nhất đợt.

## §8. Luật cờ DECODE — P3: 0 vi phạm

- Cờ `DECODE-MEASURING` dựng trước mỗi probe, gỡ ngay sau khi probe xong (6/6 pass). `W1-ACTIVE` kiểm ở cả 3 đường (`repo-1/`, `hidden_files/`, `round225-t4/`) trước mọi bước nặng — **vắng mặt trong toàn bộ đợt** (kiểm lúc mở redo 03:59Z; wrapper run-normal-once kiểm lại trước mỗi lần launch b/c/d — các dòng "kiem lai load sau cho-W1" trong log).
- Smoke 03:35Z + long 03:36:35–03:42:12Z (P3 gốc) + a 04:16:21–04:20:25Z, b 04:24:29–04:28:29Z, c 04:31:02–04:35:04Z, d 04:36:51–04:40:56Z (redo) — P3 không viết file nào trong bất kỳ cửa W1 nào, không có near-miss. Không còn marker DECODE-MEASURING sót sau khi đóng (kiểm lại trước khi viết LIMITS này).
- **Về F-225-P2-1 (P2 báo):** cờ DECODE-MEASURING mtime 03:33:14Z mà P2 thấy khớp với khung giờ P3 chạy smoke (JSON smoke 03:35Z, exit 0) — P3 dựng cờ đúng luật trước probe và gỡ sau probe; P3 không tự phán F-225-P2-1, để T10/parent quyết (xem §12).

## §9. Boot — chỉ #170, không đo nào trên #169

- **#170:** btime 1796095190 (03:19:50Z 01/12/2026), boot_id `460e2ba4-6d7e-4370-bf6e-b16fb752265e`. Mọi phép đo đợt 225 (smoke, long, a/b/c/d, tsc, suite) đều trên #170, toàn bộ OK att1. POSTBOOT #170 có cờ (T56-225, 03:51:51Z, `repair-som-quyet-h`) — F-224-T8-5 đã trả.
- **#169:** chết ~03:19:50Z, sống 7,271 s, KHÔNG BAO GIỜ được xác nhận chính thức (T01-225: không có khảo sát nào trong đời #169). Không có phép đo nào trên #169. ENOSPC #170 — T2-225 xác định FINAL.

## §10. W1 — P3 không tương tác

- P3 không chạy nặng trong bất kỳ cửa W1 nào (xem §8). P3 không đóng góp số liệu yên đợt này (T4-225 phụ trách yên #92).

## §11. Quan sát

- **Decode chậm hơn đợt 224 rõ rệt:** pha 1 21/41 (51,2%) flush ≥ 6 s so với 16/39 (41,0%); mọi pha 29/60 (48,3%) so với 20/57 (35,1%). Flush pool medians tăng theo (rebuild ph1 med 3,543 → 3,970 ms; tất cả ph1 med 3,487 → 3,676 ms). Nguyên nhân vẫn là CPU/contention (sampler §5), không phải I/O.
- **RMS=0 (A) chỉ còn 1 mẫu** (pass c idx 1653) so với 3 mẫu đợt 224 — mẫu duy nhất nằm đúng tại ranh giới rebuild #3 của pass c (t=72.295, ctxT=47,232, ph=260,53, decode 8,410 ms, preload 21,535 s — đủ), wall 0 ms, rms<0,1 đúng 1 record; không phải khoảng lặng thật. (B) 0 chuỗi ở cả 6 pass.
- **N11b:** lần đầu cả 2 pass đủ điều kiện đều giữ load launch→click; median đổi lần thứ 3 liên tiếp nhưng vẫn dao động quanh 2,6 s (2,592 → 2,610) — chưa có xu hướng một chiều.
- **D-sàn12 không trượt thêm:** giữ 1/444 — không kích hoạt leo thang theo ghi chú (g) đợt 224.
- **Re-decode lần 2 đảo chiều:** 2/5 nhanh hơn so với 3/5 đợt 224; long lần 2 chậm hơn +3,847 ms là cặp chậm nhất đợt — cùng xu hướng decode chậm chung của đợt.

## §12. Findings + bàn giao cho T10

- **F-225-P3-1:** decode chậm tăng (pha 1 51,2% flush ≥ 6 s, từ 41,0% đợt 224; mọi pha 48,3% từ 35,1%) — chẩn đoán, không đề xuất hành động; theo dõi đợt 226.
- **F-225-P3-2:** N11b median đổi lần thứ 3 liên tiếp (2,592 → 2,610 s) — dao động quanh 2,6 s; không đề xuất hành động.
- **F-225-P3-3:** RMS=0 (A) 1 mẫu đơn lẻ tại ranh giới rebuild (pass c idx 1653, wall 0 ms) — cùng mẫu với đợt 224; (B) 0 chuỗi; không phải khoảng lặng thật.
- **F-225-P3-4:** D-sàn12 KHÔNG trượt thêm (giữ 1/444) — ghi chú leo thang (g)-224 KHÔNG kích hoạt.
- **F-225-P3-5:** J12 thêm 1 trường hợp phân biệt thật (225-long #3, decode 13,239 ms) — 11 → 12; J15 vẫn 4 trường hợp, không đổi.
- **Cho T10/parent:** (i) F-225-P2-1 — bối cảnh thời gian ở §8 (cờ 03:33:14Z khớp khung giờ smoke của P3); P3 không tự phán. (ii) F-224-T8-5 đã trả (POSTBOOT #170 có cờ — T56-225). (iii) P4-225 đối chiếu N11b: n=21, median 2,610 s, mean 3,323 s, ĐẠT 19/21, c=3,795 ms (loadPreClick 0,28), d=3,286 ms (loadPreClick 0,52), boot #170. (iv) Số đếm P3 đợt 225 để T10 cộng dồn: J live 36/36; J15 0/444; N11b +2 (n 21); playFalse 0/6; RMS=0 (A) 1 mẫu, (B) 0; PFR 0/135; drift 108 cụm.
