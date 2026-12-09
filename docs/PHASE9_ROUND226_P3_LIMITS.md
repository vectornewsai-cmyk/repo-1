# P3 đợt 226 — DECODE: J live + J15 offline + N11b + sampler v2

- **Đợt:** 226 — Editing Core, Audio Mixer, đợt thứ 36 theo hướng mới (user 25/11/2026).
- **Mở:** cron 12:35 +07 01/12/2026, run 239. **Đóng P3:** ~07:20Z 01/12/2026 (hạn cứng 08:35:51Z; hạn cờ ~08:00Z).
- **GAP ĐỔI MD5 GIỮA ĐỢT (báo động GIẢ — theo tiền lệ 225):** lúc mở đợt GAP = 1.540.043 B / `da0ecc2e` (khớp brief); lúc 06:06:55Z T01-226 append §153 (đợt 225) → GAP = 1.553.516 B / `d15a231dd0f9a51a8cf9244b47fde827`. P3 xác minh: §152 nguyên vẹn (dòng 2888), §153 ghi đúng aggregate-225 bản parent (`2daf2cdb`), đuôi file giao đợt 226 đúng theo (r)-225; aggregate-224 (59.224 B / `b9a1833b`) và aggregate-225 (43.837 B / `2daf2cdb`) KHÔNG ĐỔI md5 (kiểm lại 07:13Z). Đây là append hợp pháp của T01, không phải viết lại — P3 tiếp tục và dùng GAP mới làm nguồn. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.
- **Boot:** **#171** (btime 1796102641 = 05:24:01Z 01/12/2026; boot_id `5a83b732-d6c2-4dcd-ad9c-4773b29eff57`). #170 chết ~05:24:01Z trong lúc T10-225 đóng sổ — không có phép đo nào trên #170 đợt này. Mọi phép đo đợt 226 đều trên #171.
- **Bundle:** `apps/web/dist/assets/index-B1Jbdgz2.js`, md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.
- **Cửa sổ J15:** 15 s + 3× (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` = 15, không đổi).
- **Kết quả đo:** tsc exit 0 (05:49:36–05:50:31Z); suite 139/139 PASS; smoke exit 0 (05:53–05:55Z); 6/6 pass OK att1 (smoke + long trên #171 lúc 05:53–06:02Z; a/b/c/d trên #171 lúc 06:29–07:13Z).

## §1. Bảng tóm tắt

| Hạng mục | Đợt 226 | Đợt 225 |
|---|---|---|
| J live | **39/39 rebuild pha 1, 0 trượt** | 36/36 |
| J15 offline | **0/483, biên 0,318 s (HẸP NHẤT LỊCH SỬ — từ 3,391 s)** | 0/444, biên 3,391 s KHÔNG ĐỔI |
| D-sàn12 | **2/483, TRƯỢT THÊM (226-c #7) — ghi chú leo thang (g)-224 KÍCH HOẠT** | 1/444, KHÔNG trượt thêm |
| N11b | **+1 điểm (a 3,576 ms)** — n 21→**22**, median 2,610→**2,625 s (ĐỔI lần thứ 4 liên tiếp)**, mean 3,323→**3,335 s**, ĐẠT **20/22** | +2 điểm; n 19→21; median 2,592→2,610 s; ĐẠT 19/21 |
| Sampler v2 | **CHẠY cho b/c/d** (early-rate 70,0% > 15%) — lần thứ 3 liên tiếp; **NHƯNG pass c mất gần hết mẫu do ENOSPC /tmp** (n=6); tương quan yếu (n=24) | CHẠY cho b/c/d (early-rate 66,7%) |
| Flush chậm ≥ 6 s | pha 1 **28/44 (63,6%)**; mọi pha **39/64 (60,9%)** | pha 1 21/41 (51,2%); mọi pha 29/60 (48,3%) |
| RMS=0 sau tiếng đầu, pha 1 | (A) **1 mẫu đơn lẻ** (pass long, idx 3443, tại ranh giới rebuild); (B) chuỗi ≥3 = **0** ở cả 6 pass | (A)=1 mẫu đơn lẻ (pass c idx 1653); (B)=0 |
| PFR (partial fail / load) | **0 rec có pfr ở cả 6 pass**; lũy kế **0/141** lần load (+6/đợt, theo cách đếm đợt 224) | 0/135 |
| playFalse | pha 1: **0 ở cả 6 pass**; pha 2: **1 (pass d idx 4123, kèm holdBranchRestart)** — chuỗi 0 mọi pha đứt sau 3 đợt | 0/6 |
| Cụm drift | long 42, a 14, b 17, c 27, d 21 — **tổng 121** | tổng 108 |
| RE-DECODE [270,300] lần 2 nhanh hơn | **3/5** (long −1,648 ms, a −680 ms, b −211 ms; c +3,648 ms, d +592 ms; median 5 cặp mới −211 ms); cộng dồn 217–226: **32/50 cặp** | 2/5; cộng dồn 29/45 |
| tsc / suite | 0 lỗi / 139/139 PASS | 0 lỗi / 139/139 PASS |
| Smoke | PASS; decode đầu 17,275 ms ở loadPreClick 14,02 | PASS; decode đầu 6,716 ms ở loadPreClick 1,93 |

## §2. J live — 39/39 rebuild pha 1, 0 trượt

| Pass | Rebuild ph1 | Trượt | Decode max ph1 | Decode đầu | Biên hẹp nhất |
|---|---|---|---|---|---|
| long | 12 | 0 | 13,563 ms | 11,208 ms | 7,458 s (#8: decode 11,884 ms, preload 19,342 s) |
| a | 6 | 0 | 12,340 ms | 3,576 ms | 6,067 s (#1: decode 8,933 ms, preload 15 s) |
| b | 7 | 0 | 10,815 ms | 3,878 ms | 7,124 s (#5: decode 7,876 ms, preload 15 s) |
| c | 7 | 0 | 17,497 ms | 4,182 ms | **0,318 s (#7: decode 17,497 ms, preload 17,815 s)** |
| d | 7 | 0 | 10,868 ms | 4,539 ms | 7,217 s (#1: decode 7,783 ms, preload 15 s) |
| **Tổng** | **39** | **0** | — | — | **hẹp nhất đợt: c #7, 0,318 s** |

- Chuỗi decode pha 1 (ms): long [11.208, 6.021, 6.105, 6.987, 7.589, 6.997, 6.235, 6.114, **11.884**, 7.510, 7.279, **13.563**, 10.710]; a [3.576, 8.933, 9.103, 5.584, 11.529, **12.340**, 7.199]; b [3.878, 6.984, 10.420, 10.815, 2.830, 7.876, 10.512, 3.193]; c [4.182, 6.511, 6.600, 7.933, 7.521, 6.180, 5.605, **17.497**]; d [4.539, 7.783, 10.868, 8.504, 7.124, 8.719, 10.107, 4.549].
- Pha 2 (chẩn đoán, không tính vào J live): rebuild long 4 (max 13,295 ms), a 4 (max 8,324 ms), b 3 (max 8,750 ms), c 2 (max 8,575 ms), d 2 (max 7,756 ms); re-decode [270,300] 1/pass: long 9,560 ms, a 2,896 ms, b 3,667 ms, c 7,830 ms, d 5,131 ms.
- playOk (pha 1): long 381, a 229, b 227, c 249, d 223, smoke 69. playFalse pha 1 = 0 ở cả 6 pass; playFalse pha 2 = 1 (pass d idx 4123, kèm holdBranchRestart — xem §11).
- Pass c là pass có decode max lớn nhất đợt (17,497 ms); long là pass chậm nhất về flush (9/13 flush pha 1 ≥ 6 s); smoke decode đầu 17,275 ms ở load 14,02 (máy nặng lúc mở đợt — xem §11).

## §3. J15 offline — 0/483, biên 0,318 s (pool 208–226)

Pool 85 file (80 file đợt 208–225 + 5 file mới long/a/b/c/d; smoke không vào pool), 483 rebuild (444 + 39).

| Ứng viên | Trượt /483 | Đợt 225 (/444) | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2-gốc | 21 | 18 | 0,188 s |
| B — 2max3+1 | 8 | 6 | 0,453 s |
| C — 2med3+1 | 12 | 10 | 0,345 s |
| **D — sàn 12 s** | **2** | **1** | **0,391 s** |
| E — sàn 75% max | 18 | 16 | 0,107 s |
| F — 2max5+1 | 8 | 6 | 0,453 s |
| G — B+sàn 75% | 8 | 6 | 0,453 s |
| H — 2.5x+1 | 8 | 7 | 0,199 s |
| I — 3x+1 | 4 | 4 | 0,226 s |
| J — max(12, 3x+1) | **0** | 0 | **0,318 s** |
| **J15 — max(15, 3x+1)** | **0** | **0** | **0,318 s** |

- **Ba rebuild mới gây trượt (đều ở đợt 226):** 226-a rebuild #1 — decode 8,933 ms, preload-A 8,152 s (lịch sử: decode trước chỉ 3,576 ms) → trượt A+B+C+E+F+G; 226-b rebuild #5 — decode 7,876 ms, preload-A 6,660 s (lịch sử: decode trước chỉ 2,830 ms) → chỉ trượt A; 226-c rebuild #7 — decode 17,497 ms, preload-A 12,210 s (lịch sử: decode trước chỉ 5,605 ms) → trượt A+B+C+D+E+F+G+H, chỉ I/J/J15 hấp thụ (3x+1 = 17,815 s). Cả ba đều là mẫu "vọt decode khi lịch sử còn ít" (giống 224-a #1, 225-a #6, 225-d #1).
- **D-sàn12 TRƯỢT THÊM (1/444 → 2/483)** — ghi chú leo thang (g)-224 ("nếu D trượt nữa ở 225, cân nhắc tăng sàn") KHÔNG kích hoạt ở 225 nhưng **KÍCH HOẠT ở 226**. Trượt D thứ hai trong pool là 226-c #7 (17,497 s > sàn 12 s); trượt D đầu tiên vẫn là 224-a #1.
- **J15 biên hẹp nhất lịch sử:** 0,318 s (226-c #7: decode 17,497 s vs preload J15 17,815 s) — từ 3,391 s đợt 225. J15 vẫn 0 trượt nhưng biên đã mỏng: chỉ còn 0,318 s nữa là trượt.
- Vọt decode (483 cặp kề): max 6,61× KHÔNG ĐỔI (213-a #2: 1,013 s → 6,691 s); >2×: 34 cặp (225: 30; +4 mới: a #1 2,50×, a #4 2,06×, b #5 2,78×, c #7 3,12×); >3×: 7 (225: 6; +1 mới: c #7 3,12×); >4×: 2 (không đổi); >7,5×: 0 (vạch cảnh báo (o2)-213 không chạm).
- J15 > 15 s: 253 rebuild (225: 219; +34 mới — từ long/a/b/c/d chậm của 226), vẫn **5 trường hợp phân biệt thật** (225: 4; +1 mới: **226-c #7**, decode-sau 17,497 s > 15 s — trường hợp phân biệt thật đầu tiên kể từ 209-long). J12 > 12 s: 301 rebuild (225: 264; +37), **15 trường hợp phân biệt thật** (225: 12; +3 mới: **226-a #5, decode 12,340 ms; 226-c #7, 17,497 ms; 226-long #10, 13,563 ms**).
- Flush pool: lần đầu ph1 n=67 (med 3,027 ms, mean 3,529 ms, max 12,685 ms); rebuild ph1 n=428 (med 4,253 ms, mean 4,868 ms, max 16,669 ms); re-decode ph2 n=62 (med 2,494 ms, mean 3,230 ms, max 11,486 ms); tất cả ph1 n=495 (med 4,036 ms, mean 4,687 ms, max 16,669 ms). Demux > 900 ms: 32 (225: 30; +2 mới — **226-c redecode 1,009 ms; 226-long rebuild 1,910 ms — kỷ lục demux mới của pool**, vượt 1,657 ms của 225-long). flush/tổng decode med 0,86 (225: 0,86). flush~load1mean r=+0,232 (n=712); flush~cpumean r=+0,388.

## §4. N11b — +1 điểm (a), median ĐỔI 2,610 → 2,625 s

| Pass | Trip (load1) | Launch (load1) | Click loadPreClick | Decode đầu pha 1 | N11b? |
|---|---|---|---|---|---|
| long | — (P3 gốc) | — | 4,69 | 11,208 ms | Không (long không bao giờ tính) |
| a | không ghi (hết 900 s chờ, best-effort 06:17:08; GOOD2 tới launch 06:29:08) | 06:29:08 (0,83) | 0,86 | 3,576 ms | **CÓ — 3,576 ms** |
| b | 06:33:17 (kiểm lại 0,50) | 06:42:34 (0,71) | 3,33 | 3,878 ms | Không (3,33 ≥ 1,2) |
| c | 06:56:46 (kiểm lại 0,70) | 06:57:48 (0,65) | 2,39 | 4,182 ms | Không (2,39 ≥ 1,2) |
| d | 07:08:22 (kiểm lại 0,76) | 07:09:24 (0,87) | 2,29 | 4,539 ms | Không (2,29 ≥ 1,2) |

- **Chỉ a giữ load từ launch tới click** (0,83 → 0,86). b/c/d đều vọt ở khoảng launch→click (b: 0,71 → 3,33; c: 0,65 → 2,39; d: 0,87 → 2,29) — cùng hiện tượng vọt đã thấy ở 223/224/225, vẫn là nguyên nhân chính khiến N11b không thêm được nhiều điểm. Lưu ý: b trip nhanh (06:33:17) nhưng GOOD2 kéo tới 06:42:34 mới launch (load cao dai dẳng); a chờ đủ 900 s rồi best-effort.
- Phân bố mới, n=22 (giây): 1,296 / 1,516 / 1,887 / 1,907 / 1,988 / 2,193 / 2,277 / 2,473 / 2,475 / 2,592 / **2,610** / **2,640** / 2,851 / 3,286 / **3,576** / 3,795 / 4,519 / 4,561 / 4,621 / 4,693 / 6,734 / 8,874.
- **Median (n chẵn = trung bình 2 giá trị giữa, thứ 11 và 12) = (2,610 + 2,640)/2 = 2,625 s — ĐỔI từ 2,610 s (lần thứ 4 liên tiếp median đổi: 2,601 → 2,592 → 2,610 → 2,625).** Mean = 73,364/22 = **3,335 s** (từ 3,323 s). **ĐẠT (≤ 5 s): 20/22** (chỉ 6,734 s và 8,874 s vượt). Điểm mới a-226 = 3,576 ms chậm hơn median nên kéo median lên — median vẫn dao động quanh 2,6 s, chưa có xu hướng một chiều.
- **Ghi rõ cho P4-226 đối chiếu độc lập:** n=22; median 2,625 s (n chẵn — trung bình 2 giá trị giữa 2,610/2,640); mean 3,335 s; ĐẠT 20/22; điểm mới duy nhất a-226 = 3,576 ms (loadPreClick load1 0,86 < 1,2); boot #171.

## §5. Sampler v2 — CHẠY cho b/c/d (lần thứ 3 liên tiếp), NHƯNG pass c mất gần hết mẫu do ENOSPC

- Early-rate sau pass a (06:33:17Z): long 9/13 + a 5/7 = **14/20 = 70,0% > 15%** → theo luật (f)-221, **chạy sampler v2 cho b/c/d**. Cờ `SAMPLER226-ON` tạo 06:33:17Z.
- Mẫu sampler: conc226-long n=0, conc226-a n=0 (đúng — chạy trước khi có cờ), **conc226-b n=51, conc226-c n=6, conc226-d n=50**.
- **ENOSPC /tmp (F-226-P3-4):** sampler pass c chết ~06:58 với `OSError: [Errno 28] No space left on device` khi flush `/tmp/conc226-c.log` — log cắt ở 4.096 B, chỉ còn 7 dòng (1 dòng lỗi cuối bị bỏ khi phân tích, chỉ 6 mẫu dùng được — đúng 1 decode đầu của pass c có mẫu). Nguyên nhân: tmpfs `/tmp` 512M đầy 80% (405M đã dùng) — 4 chrome profile cũ của P3 (smoke/long/a/b, 69M mỗi = 276M) + parity209 80M (luồng khác) + holerecheck226-all.txt 14M (luồng khác). P3 dọn 4 profile của MÌNH lúc ~06:58 (không đụng file luồng khác, không đụng profile pass c đang chạy) → /tmp về 130M/512M (trống 383M); sampler pass d chạy đủ 50 mẫu.
- Tương quan Pearson với flush (n=24 decode có sampler, b/c/d): flush~chromeCpu r=+0,155; **flush~nodeCpu r=+0,063**; flush~iowait r=−0,130; flush~steal r=+0,168; flush~busy r=−0,166; flush~dstate r=+0,018; flush~disk-await r=+0,147; flush~disk-util r=−0,270.
- Ảnh chụp mẫu điển hình (pass b, decode nhanh): chromeCpu ~115–122%, nodeCpu ~0,6–1,2%, iowait 0,1–3,2%, steal ~0,7–1,2%, busy ~46–66%, D=0, await 0–28,5 ms, util 0–2,0%. (pass d tương tự: chromeCpu ~120–130%, nodeCpu ~0,5–0,7%.)
- **Kết luận:** tương quan YẾU toàn bộ — **KHÔNG tái khẳng định được "CPU/contention-bound" của 225** (nodeCpu +0,443 → +0,063; chromeCpu +0,243 → +0,155); n nhỏ (24) + mất mẫu c. Sampler v2 chạy đúng luật đợt thứ 3 liên tiếp, nhưng bằng chứng đợt này không đủ mạnh để kết luận hướng nào.

## §6. Drift — 121 cụm (225: 108), chẩn đoán-only

| Pass | Cụm drift | Mẫu over-bar (nOverBar) | Mẫu in-pass |
|---|---|---|---|
| long | 42 | 196 | 4,375 |
| a | 14 | 57 | 2,716 |
| b | 17 | 120 | 2,784 |
| c | 27 | 135 | 2,884 |
| d | 21 | 103 | 2,776 |
| **Tổng** | **121** | **611** | **15,535** |

- Cụm tăng so với 225 (108 → 121), tập trung ở long (42) + c (27) — nhưng mẫu over-bar GIẢM (751 → 611): các cụm nhỏ hơn, rải rác hơn (trung bình ~5 mẫu/cụm so với ~7 mẫu/cụm đợt 225). Mẫu in-pass giảm nhẹ (15,608 → 15,535).
- Chi tiết pass long (đại diện): |drift| |peakHz/ph| n=4,375, med 0,133, p90 0,430, max 1,796 (bar 0,5 s); FROZEN n=3,160, med 0,196, p90 0,437, max 1,796, over-bar 187; MOVING n=1,215, med 0,070, p90 0,163, max 1,796, over-bar 16.
- |drift| các pass còn lại: a n=2,716 med 0,189 p90 0,463 max 0,633; b n=2,784 med 0,141 p90 0,430 max 1,026; c n=2,884 med 0,156 p90 0,463 max 0,874; d n=2,776 med 0,133 p90 0,448 max 0,896. FROZEN over-bar: a 56, b 118, c 133, d 102. MOVING over-bar: a 2, b 5, c 4, d 3.
- Drift chỉ chẩn đoán, không ảnh hưởng verdict (như mọi đợt).

## §7. Re-decode [270,300] — lần 2 nhanh hơn 3/5

| Pass | Lần 1 (decode / flush) | Lần 2 (decode / flush) | Chênh tổng |
|---|---|---|---|
| long | 11,208 ms / 10,435 ms | 9,560 ms / 8,787 ms | **−1,648 ms (nhanh hơn)** |
| a | 3,576 ms / 2,916 ms | 2,896 ms / 2,113 ms | **−680 ms (nhanh hơn)** |
| b | 3,878 ms / 3,111 ms | 3,667 ms / 2,650 ms | **−211 ms (nhanh hơn)** |
| c | 4,182 ms / 3,487 ms | 7,830 ms / 6,619 ms | **+3,648 ms (chậm hơn)** |
| d | 4,539 ms / 3,880 ms | 5,131 ms / 4,201 ms | **+592 ms (chậm hơn)** |
| smoke | 17,275 ms / 15,493 ms | 10,511 ms / 9,401 ms | −6,764 ms (không tính vào 5 pass) |

- 3/5 nhanh hơn (long, a, b); median 5 cặp mới −211 ms. Cộng dồn 217–226: **32/50 cặp** lần 2 nhanh hơn (225: 29/45). Chênh lệch chủ yếu ở flush (c +3,132 ms; long −1,648 ms), demux đóng góp nhỏ (trừ c lần 2 demux 1,009 ms).
- c lần 2 chậm hơn tới +3,648 ms — cặp re-decode chậm nhất đợt, đảo ngược so với lần 1 nhanh nhất nhì của nó (4,182 ms).

## §8. Luật cờ DECODE — P3: 0 vi phạm

- Cờ `DECODE-MEASURING` dựng trước mỗi probe, gỡ ngay sau khi probe xong (6/6 pass). `W1-ACTIVE` kiểm ở cả 3 đường (`repo-1/`, `hidden_files/`, `round226-t4/`) trước mọi bước nặng — **vắng mặt trong toàn bộ đợt** (kiểm lúc mở 05:49Z; wrapper run-normal-once kiểm lại trước mỗi lần launch b/c/d — các dòng "kiem lai load sau cho-W1" trong log).
- Smoke 05:53–05:55Z + long 05:56:40–06:02:14Z (P3 chạy trực tiếp) + a launch 06:29:08–06:33:16Z, b 06:42:34–06:46:46Z, c 06:57:48–07:02:06Z, d 07:09:24–07:13:32Z (driver run-abcd226-redo.sh) — P3 không viết file nào trong bất kỳ cửa W1 nào, không có near-miss. Không còn marker DECODE-MEASURING sót sau khi đóng (kiểm lại 07:13Z).

## §9. Boot — chỉ #171, không đo nào trên #170

- **#171:** btime 1796102641 (05:24:01Z 01/12/2026), boot_id `5a83b732-d6c2-4dcd-ad9c-4773b29eff57`. Mọi phép đo đợt 226 (smoke, long, a/b/c/d, tsc, suite) đều trên #171, toàn bộ OK att1. POSTBOOT #171 — T56-226 phụ trách (không phải P3).
- **#170:** chết ~05:24:01Z trong lúc T10-225 đóng sổ (reboot giữa đợt 225/226). Không có phép đo nào trên #170 đợt này. ENOSPC #171 — T2-226 xác định FINAL (không phải P3).

## §10. W1 — P3 không tương tác

- P3 không chạy nặng trong bất kỳ cửa W1 nào (xem §8). P3 không đóng góp số liệu yên đợt này (T4-226 phụ trách yên #93).

## §11. Quan sát

- **Decode chậm tăng mạnh:** pha 1 28/44 (63,6%) flush ≥ 6 s so với 21/41 (51,2%) đợt 225; mọi pha 39/64 (60,9%) so với 29/60 (48,3%). Flush pool medians tăng theo (rebuild ph1 med 3,970 → 4,253 ms; tất cả ph1 med 3,676 → 4,036 ms). Long decode đầu 11,208 ms (225-long: 6,510 ms) — máy nặng suốt đợt (load1 lúc mở 3,34–10,62).
- **D-sàn12 trượt thêm:** 1/444 → 2/483 — ghi chú leo thang (g)-224 KÍCH HOẠT lần đầu tiên.
- **J15 biên mỏng nhất lịch sử:** 0,318 s (từ 3,391 s) — 226-c #7 suýt vượt sàn 15 s; trường hợp phân biệt thật thứ 5 (đầu tiên kể từ 209-long).
- **RMS=0 (A) 1 mẫu** (pass long idx 3443) — đúng tại ranh giới rebuild #8 (t=151.339, ctxT=92,201, ph=220,37, decode 11,884 ms, preload 19,342 s — đủ), wall 0 ms, rms<0,1 đúng 1 record; không phải khoảng lặng thật. (B) 0 chuỗi ở cả 6 pass. Cùng mẫu với 224/225 (1 mẫu đơn lẻ tại ranh giới rebuild).
- **playFalse pha 2: 1 mẫu ở pass d** (idx 4123, ph2=2, t=161.331, ctxT=111,981, ph=280,47, rms=0,2094 — đang phát) kèm holdBranchRestart 0→1 cùng record — chuỗi 0 playFalse mọi pha đứt sau 3 đợt sạch (223, 224, 225); pha 1 vẫn 0/6.
- **N11b:** chỉ +1 điểm (a); b/c/d đều vọt loadPreClick dù đã trip ở load thấp — hiện tượng vọt launch→click vẫn là nguyên nhân chính.
- **Sampler:** ENOSPC /tmp làm mất gần hết mẫu pass c (n=6, chỉ decode đầu có mẫu); tương quan đợt này yếu (n=24), không kết luận được CPU-bound hay I/O-bound.
- **Re-decode lần 2 đảo chiều:** 3/5 nhanh hơn so với 2/5 đợt 225; c lần 2 chậm hơn +3,648 ms là cặp chậm nhất đợt.

## §12. Findings + bàn giao cho T10

- **F-226-P3-1:** D-sàn12 TRƯỢT THÊM (2/483; 226-c #7 decode 17,497 s > sàn 12 s) — ghi chú leo thang (g)-224 KÍCH HOẠT; đề xuất T10/parent cân nhắc tăng sàn (phương án: sàn 15 s như J15, hoặc sàn theo hệ số 3x). P3 không tự đổi sàn (phân tích offline).
- **F-226-P3-2:** J15 biên hẹp nhất lịch sử 0,318 s (226-c #7: 17,497 vs 17,815 s) — từ 3,391 s; trường hợp phân biệt thật thứ 5 (4 → 5); J15 vẫn 0/483.
- **F-226-P3-3:** playFalse 1 ở pha 2 pass d (idx 4123, kèm holdBranchRestart, rms 0,2094 — đang phát, không phải khoảng lặng) — chuỗi 0 playFalse mọi pha đứt sau 3 đợt; pha 1 vẫn 0/6.
- **F-226-P3-4:** Sampler pass c mất gần hết do ENOSPC /tmp (tmpfs 512M đầy 80%); P3 đã dọn 276M profile chrome cũ của mình, cứu sampler d; đề xuất dọn profile sau mỗi pass (hoặc chuyển PROFILE sang /home) — giao P4/T56 xem xét.
- **F-226-P3-5:** Decode chậm tăng mạnh (pha 1 63,6% flush ≥ 6 s, từ 51,2%; mọi pha 60,9% từ 48,3%) + demux kỷ lục mới 1,910 ms (226-long rebuild) — chẩn đoán, theo dõi đợt 227.
- **F-226-P3-6:** N11b median đổi lần thứ 4 liên tiếp (2,610 → 2,625 s) — dao động quanh 2,6 s; không đề xuất hành động.
- **F-226-P3-7:** Sampler tương quan yếu (n=24, nodeCpu chỉ +0,063) — KHÔNG tái khẳng định CPU-bound; cần thêm mẫu đợt 227.
- **F-226-P3-8:** Smoke decode đầu 17,275 ms ở load 14,02 — máy nặng lúc mở đợt; smoke không vào pool.
- **Cho T10/parent:** (i) P4-226 đối chiếu N11b: n=22, median 2,625 s (n chẵn — trung bình 2 giá trị giữa 2,610/2,640), mean 3,335 s, ĐẠT 20/22, điểm mới a-226 = 3,576 ms (loadPreClick load1 0,86 < 1,2), boot #171. (ii) GAP đổi giữa đợt: §153 append hợp pháp của T01-226 (06:06:55Z; 1,540,043 → 1,553,516 B; `da0ecc2e` → `d15a231d`); §152 nguyên vẹn; aggregate-224/225 không đổi md5 (kiểm lại 07:13Z) — báo động giả theo tiền lệ 225, P3 tiếp tục và dùng GAP mới làm nguồn. (iii) Số đếm P3 đợt 226 để T10 cộng dồn: J live 39/39; J15 0/483; D 2/483; N11b +1 (n 22); playFalse ph1 0/6, ph2 1 (d); RMS=0 (A) 1 mẫu, (B) 0; PFR 0/141; drift 121 cụm.
