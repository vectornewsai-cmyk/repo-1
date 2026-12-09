# P3 đợt 231 — DECODE: J live + J15 offline + N11b + D-sàn12 THỬ NGHIỆM H3 (đợt 4 — CUỐI) + sampler v2 CHẠY LẠI + playFalse ĐỨT CHUỖI SẠCH

- **Đợt:** 231 — Editing Core, Audio Mixer, đợt thứ 41 theo hướng mới (user 25/11/2026).
- **Mở:** cron 12:35 +07 04/12/2026 (05:35:51Z). **Đóng P3:** ~06:50Z 04/12/2026 (hạn cứng 08:35:51Z; hạn cờ ~08:00Z).
- **NGUỒN QUYẾT ĐỢT 230 (parent ĐÃ viết §14.2-230 — bản parent, KHÔNG còn trống):** lúc P3 mở (05:47Z) aggregate-230 là 51.546 B / `55da3b3e` (§14.2 TRỐNG — đúng như brief). Lúc P3 kiểm lại ~06:43Z aggregate-230 đã là **75.937 B / `0cfd825b`** (mtime 05:59:54Z) — **parent đã viết §14.2 (a)–(s), 19 bullet, trong lúc driver P3-231 đang chạy** (giữa hai cửa DECODE long/a: marker long gỡ 05:59:20Z, marker a đặt 06:14:51Z — lần ghi của parent rơi vào khe sạch, KHÔNG trong cửa DECODE nào; cũng KHÔNG trong cửa W1 nào — W1a mở 06:19:27Z, sau đó). P3 dùng §14.2-230 bản parent này làm nguồn (đã đọc đầy đủ (a)–(s)), KHÔNG dùng §14.1 của T10 làm quyết. Điểm parent quyết ảnh hưởng trực tiếp P3-231: (a) verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG; **đợt sạch thứ 22** (provenance: §14.2 trống khi T10 đóng VÀ khi parent đọc); tổng điền sẵn GIỮ 32; **parent-230 = lần thứ 274 liên tiếp**; (b) OUTAGE KHÔNG CÓ MỚI, slot-lành GIỮ 0, **boot #179 MỚI** (parent xác minh trực tiếp); (i) W1: F-230-T4-9/10/11 = VI PHẠM (chính parent viết trong W1a/b/c — parent tự phán), chuỗi W1 GIỮ 0; **QUY TẮC MỚI TỪ 231: quy trình đóng sổ của parent PHẢI kiểm gate W1/DECODE trước MỖI lần ghi** + **các luồng kiểm lại marker ngay trước khi ghi .done/paths dù LIMITS vừa hạ cánh** (P3-231 tuân thủ — xem §8/§13); (j) DECODE: chuỗi **10 → 13** (F-230-T01-1, F-230-T56-1, F-230-T4-1 VI PHẠM; F-230-P2-1, F-230-P4-8, F-230-T8-1 KHÔNG vi phạm); **từ 231 gate wrapper phải kiểm gate TRƯỚC khi tạo/mở file log** (thành quy tắc đứng — P4-231 đã sửa, xem đối chiếu); (k) P3 ĐẠT (J live 29/29; H3 đợt 3: 0/608; sampler TẮT; playFalse 0 cả hai pha — chuỗi sạch pha 2 = 4 đợt, pha 1 0/6 đợt thứ 8 liên tiếp); (l) **N11b: parent GIỮ quy tắc đứng (n=31) — "long không bao giờ tính"**; P4-231 căn script loại long (hoặc ghi long riêng); median 2,588 s / ĐẠT 28/31 đứng làm bản ghi; (m) **H3: thử nghiệm ĐÓNG sau đợt 231 — H3 KHÔNG được áp dụng cho live** (đợt 231 chạy thử nghiệm đợt 4 CUỐI CÙNG theo brief đã giao; sau 231 live GIỮ J15 ở 15 s; spec H3 giữ làm tài liệu đánh giá offline); (q) chain: T10-230 271→272; điều phối-230 = 273; parent-230 273→274; (r) provenance: §14.2-230 TRỐNG khi T10 đóng VÀ khi parent đọc — đợt sạch thứ 22; không sóng lật trong đợt 230; (s) nợ chuyển 231 (P3/P4: H3 đợt 4 CUỐI + N2a GIỮ CHƯA + sửa gate wrapper + P4 căn script loại long).
- **GAP ĐỔI GIỮA ĐỢT (append HỢP PHÁP — theo tiền lệ 225/226/227/228/229/230):** lúc mở GAP = 1.582.651 B / `94fcb746` (2.945 dòng, §158 của parent + đính chính). Lúc P3 kiểm ~06:43Z GAP = **1.597.120 B / `2969c2a3`** (2.959 dòng): **§159 của T01-231** (tóm tắt đợt 230 + survey boot #179 — parent sẽ xem xét/đính chính §159 lúc đóng 231 theo (s)-230; P3 KHÔNG dùng §159 làm nguồn quyết, chỉ ghi nhận). Đây là append hợp pháp, không phải viết lại — P3 tiếp tục và dùng GAP mới làm nguồn. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.
- **KHÔNG REBOOT GIỮA ĐỢT:** tsc/suite/smoke + cả 5 pass đo (long/a/b/c/d) đều chạy trên **boot #179** (btime **1796361145** = 05:12:25Z, boot_id `2da672dd-e1ee-4706-8509-ea6879672d10` — đã xác nhận bởi parent (b)-230 trực tiếp + survey T01-231 18/18 nguồn khớp; #178 sống 11.872 s). **POSTBOOT #179 CHƯA CÓ** (nợ T56-231).
- **Bundle:** `apps/web/dist/assets/index-B1Jbdgz2.js`, md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214 (P4-231 vite build PASS 06:05:59Z, bundle y hệt).
- **Cửa sổ J15:** 15 s + 3× (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` = 15, không đổi — bundle không đổi).
- **Kết quả đo:** tsc exit 0 (05:47:48–05:48:47Z); suite 139/139 PASS (05:50:57Z); smoke exit 0 (05:54:02Z, decode đầu 5,521 ms ở loadPreClick 0,80); driver 05:54:02Z–06:39:01Z; 6/6 pass OK att1 (long 05:59:20Z; a 06:18:46Z; b 06:27:37Z; c 06:34:04Z; d 06:39:01Z).

## §1. Bảng tóm tắt

| Hạng mục | Đợt 231 | Đợt 230 |
|---|---|---|
| J live | **30/30 rebuild pha 1, 0 trượt** (long 10, a/b/c/d 5 mỗi pass) | 29/29 |
| J15 offline | **0/638, biên 0,318 s KHÔNG ĐỔI** (230: 0/608) | 0/608, biên 0,318 s |
| D-sàn12 | **2/638, KHÔNG trượt thêm** | 2/608, KHÔNG trượt thêm |
| D-sàn12 H3 (thử nghiệm, đợt 4 — CUỐI) | **0/638**; nâng preload thật 203/638 (31,8%); TB 15,83 s | 0/608; nâng thật 192/608 (31,6%); TB 15,88 s |
| D-sàn12 H2 (dự phòng) | **0/638**; nâng preload thật 361/638 (56,6%); TB 17,87 s | 0/608; nâng thật 351/608 (57,7%); TB 18,04 s |
| N11b (P3 — quy tắc đứng n=31, parent (l)-230 đã phán GIỮ) | **+2 điểm (a — 1,675 s; b — 2,380 s)** — n 31→**33**, median 2,588→**2,475 s (ĐỔI — chuỗi đổi = 4)**, mean 3,177→**3,107 s**, ĐẠT **30/33** | +2 điểm; n 29→31; median 2,588 s (ĐỔI, chuỗi = 3); ĐẠT 28/31 |
| Sampler v2 | **CHẠY cho b/c/d** (early-rate 23,5% > 15%) — chuỗi TẮT (1, từ 230) ĐỨT → BẬT | KHÔNG CHẠY (early-rate 0,0%) |
| Flush chậm ≥ 6 s | pha 1 **4/35** (từ 0/34); mọi pha **4/51** (từ 0/49) — cả 4 ở long | pha 1 0/34; mọi pha 0/49 |
| RMS=0 sau tiếng đầu, pha 1 | (A) **0 mẫu**; (B) chuỗi ≥3 = **0** ở cả 6 pass | (A) 0 mẫu; (B) 0 |
| PFR (partial fail / load) | **0 rec có pfr ở cả 6 pass**; lũy kế **0/171** lần load (+6/đợt) | 0/165 |
| playFalse | pha 1: **1 (pass d)** — chuỗi sạch pha 1 (8 đợt, 223–230) **ĐỨT → 0**; pha 2: **1 (pass c)** — chuỗi sạch pha 2 (4 đợt, 227–230) **ĐỨT → 0** | pha 1: 0/6; pha 2: 0/6 |
| Cụm drift (S2, khớp P4) | long 28, a 11, b 17, c 7, d 19 — **tổng 82** | tổng 74 |
| RE-DECODE [270,300] lần 2 nhanh hơn | **3/5** (long +474 ms; a +193 ms; b −417 ms; c −735 ms; d −126 ms); cộng dồn 217–231: **51/75 cặp** | 3/5; cộng dồn 48/70 |
| tsc / suite | 0 lỗi / 139/139 PASS | 0 lỗi / 139/139 PASS |
| Smoke | PASS; decode đầu 5,521 ms ở loadPreClick 0,80 (trên #179) | PASS; decode đầu 2,931 ms ở loadPreClick 4,14 |

## §2. J live — 30/30 rebuild pha 1, 0 trượt

| Pass | Boot | Rebuild ph1 | Trượt | Decode max ph1 | Decode đầu | Biên hẹp nhất |
|---|---|---|---|---|---|---|
| long | #179 | 10 | 0 | 9,204 ms | 2,907 ms | 8,089 s (#7: decode 6,911 ms, preload 15 s) |
| a | #179 | 5 | 0 | 2,835 ms | 1,675 ms | 12,165 s (#2: decode 2,835 ms, preload 15 s) |
| b | #179 | 5 | 0 | 3,015 ms | 2,380 ms | 11,985 s (#2: decode 3,015 ms, preload 15 s) |
| c | #179 | 5 | 0 | 3,073 ms | 3,073 ms | 12,489 s (#3: decode 2,511 ms, preload 15 s) |
| d | #179 | 5 | 0 | 3,995 ms | 2,352 ms | 11,005 s (#1: decode 3,995 ms, preload 15 s) |
| **Tổng** | — | **30** | **0** | — | — | **hẹp nhất đợt: long #7, 8,089 s** |

- Chuỗi decode pha 1 (ms): long [2.907, 6.786, 6.116, 6.196, 6.299, 4.190, 3.700, 6.911, 8.187, 9.204, 4.980]; a [1.675, 2.007, 2.835, 2.348, 1.873, 1.601]; b [2.380, 1.288, 3.015, 2.089, 2.204, 1.786]; c [3.073, 1.218, 1.572, 2.511, 2.111, 2.305]; d [2.352, 3.995, 1.988, 2.074, 1.917, 2.411].
- Pha 2 (chẩn đoán, không tính vào J live): rebuild long 3 (max 5,983 ms), a 2 (max 2,024 ms), b 2 (max 2,150 ms), c 2 (max 3,105 ms), d 2 (max 2,226 ms); re-decode [270,300] 1/pass: long 3,381 ms, a 1,868 ms, b 1,963 ms, c 2,338 ms, d 2,226 ms.
- playOk (pha 1): long 425, a 259, b 253, c 250, d 254, smoke 98. playFalse pha 1 = 1 (pass d, xem §11/F-231-P3-5); playFalse pha 2 = 1 (pass c, xem §11/F-231-P3-5) — cả hai đều 1 sự kiện duy nhất tại ph 270,5.
- **Decode CHẬM trở lại sau đợt 230 nhanh kỷ lục:** decode max ph1 9,204 ms (long #9), cao nhất kể từ 229 (12,182 ms); long chạy lúc tải cao (loadPreClick 5,91; decode đầu 2,907 ms rồi vọt lên 6,786 ms ở rebuild #1 — 2,33×). Preload (sàn 15 s + hệ số 3×, trần 25 s) vẫn dư nhiều — biên hẹp nhất đợt 8,089 s (long #7), mọi pass a/b/c/d ≥ 11,0 s. J live không trượt.
- Pass a hết 900 s chờ mới launch best-effort (06:14:06Z, load 1,44/2,00) nhưng decode đầu 1,675 ms vẫn là điểm N11b (loadPreClick 1,14 < 1,2 — xem §4).
- Smoke decode đầu 5,521 ms ở loadPreClick 0,80 (trên #179, máy nặng lúc mở đợt — load1 lúc đó ~1,0 nhưng decode ph2 rebuild #3 tới 7,272 ms, flush 6,709 ms); smoke không vào pool.

## §3. J15 offline — 0/638, biên 0,318 s KHÔNG ĐỔI (pool 208–231)

Pool 110 file (105 file đợt 208–230 + 5 file mới long/a/b/c/d; smoke không vào pool), 638 rebuild (608 + 30).

| Ứng viên | Trượt /638 | Đợt 230 (/608) | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2-gốc | 24 | 24 | **0,028 s (MỚI — 231-long #1, xem §11)** |
| B — 2max3+1 | 9 | 9 | **0,028 s (MỚI)** |
| C — 2med3+1 | 13 | 13 | **0,028 s (MỚI)** |
| **D — sàn 12 s** | **2** | **2** | **0,391 s** |
| E — sàn 75% max | 21 | 21 | **0,028 s (MỚI)** |
| F — 2max5+1 | 9 | 9 | **0,028 s (MỚI)** |
| G — B+sàn 75% | 9 | 9 | **0,028 s (MỚI)** |
| H — 2.5x+1 | 9 | 9 | 0,199 s |
| I — 3x+1 | 4 | 4 | 0,226 s |
| J — max(12, 3x+1) | **0** | 0 | **0,318 s** |
| **J15 — max(15, 3x+1)** | **0** | **0** | **0,318 s** |

- **Trượt mới: 0 dưới MỌI ứng viên** — 30 rebuild mới đều đủ cả 3 quy tắc D12/H3/H2 (xem drule231-out.txt: "tong rebuild moi dot 231: 30", tất cả "du ca 3"). A/E KHÔNG trượt thêm (230: A +0, E +0 — đợt 231 sạch hoàn toàn về trượt, như 230). 2 trượt D vẫn là 224-a #1 và 226-c #7, không đổi.
- **Biên hẹp nhất lịch sử MỚI cho A/B/C/E/F/G: 0,028 s** — 231-long rebuild #1: decode 6,786 s vs preload A/B = 2×2,907+1 = 6,814 s (chênh 28 ms; trước đó A 0,188 s, B/F/G 0,453 s, C 0,345 s, E 0,107 s). KHÔNG trượt (6,786 ≤ 6,814) nhưng là lần suýt trượt sát nhất từng ghi cho R2-gốc — xem F-231-P3-8.
- **Vọt decode (638 cặp kề):** max 6,61× KHÔNG ĐỔI (213-a #2); >2×: 44 cặp (**+2 mới đợt 231** — b #2: 1,288→3,015 s = 2,34×; long #1: 2,907→6,786 s = 2,33×); >3×: 7 (không đổi); >4×: 2 (không đổi); >7,5×: 0 (vạch cảnh báo (o2)-213 không chạm).
- J15 > 15 s: 294 rebuild (+7 mới — long #2/#3/#4/#5/#8/#9/#10, đều do decode-trước > 4,667 s), vẫn **5 trường hợp phân biệt thật** (không thêm — không rebuild 231 nào có decode-sau > 15 s). J12 > 12 s: 359 rebuild (230: 349; **+10 mới** — long #2–#10 = 9 (kể cả #6 last 4,190 s và #7 last 3,700 s — vừa trên ngưỡng 3,667 s) + d #2 = 1), **16 trường hợp phân biệt thật (không đổi)**.
- Flush pool: lần đầu ph1 n=92 (med 2,608 ms, mean 3,249 ms, max 12,685 ms); rebuild ph1 n=583 (med 3,674 ms, mean 4,472 ms, max 16,669 ms); re-decode ph2 n=87 (med 2,102 ms, mean 2,848 ms, max 11,486 ms); tất cả ph1 n=675 (med 3,473 ms, mean 4,305 ms, max 16,669 ms). Demux > 900 ms: 36 (**+1 mới đợt 231** — long rebuild, 1,305 ms; max demux đợt 231 ngoài ca này < 900 ms). flush/tổng decode med 0,85 (230: 0,86). flush~load1mean r=+0,259 (n=974); flush~cpumean r=+0,377.
- Flush medians ph1 GIẢM nhẹ so với 230 (lần đầu 2,695 → 2,608 ms; rebuild 3,729 → 3,674 ms; tất cả ph1 3,539 → 3,473 ms) — nhưng max tăng do long chậm (9,204 ms); decode chậm tập trung ở long (tải cao đầu đợt), a/b/c/d decode nhanh như 230.

## §4. N11b — +2 điểm (a, b); median ĐỔI 2,588 → 2,475 s (chuỗi đổi = 4)

| Pass | Boot | Trip (load1) | Launch (load1) | Click loadPreClick | Decode đầu pha 1 | N11b? |
|---|---|---|---|---|---|---|
| long | #179 | — (P3 gốc, không chờ) | — | 5,91 | 2,907 ms | Không (long không bao giờ tính — parent (l)-230 đã phán GIỮ quy tắc đứng) |
| a | #179 | hết 900 s best-effort 06:14:06 (1,44); GOOD2 chờ W1 (không có) | 06:14:51 (0,68) | 1,14 | 1,675 ms | **CÓ — 1,675 s** |
| b | #179 | trip trong lúc W1a mở (dòng trip bị ẩn — xem §8); GOOD2 sau W1+10 s | 06:23:43 (0,65) | 1,02 | 2,380 ms | **CÓ — 2,380 s** |
| c | #179 | trip 06:28:07 (1,07) | 06:28:39 (0,92) | 1,42 | 3,073 ms | Không (loadPreClick ≥ 1,2) |
| d | #179 | trip 06:34:04 (0,53) | 06:34:37 (0,32) | 1,71 | 2,352 ms | Không (loadPreClick ≥ 1,2) |

- 2 điểm mới trong đợt (230: 2 điểm) — c/d đều trượt cổng loadPreClick < 1,2 dù launch ở load thấp (c launch 0,92 → click 1,42; d launch 0,32 → click 1,71). Khoảng launch→click (~14–17 s: khởi động Chrome + import + phát xuôi) vẫn là điểm yếu của phương pháp dưới tải tranh chấp (230: 2/4 mất; 231: 2/4 mất). Pass a là trường hợp ngược: launch 0,68 → click 1,14 (vẫn dưới cổng) dù đã chờ hết 900 s.
- Phân bố mới, n=33 (giây): 1,296 / 1,516 / **1,675** / 1,887 / 1,907 / 1,974 / 1,988 / 2,005 / 2,089 / 2,160 / 2,193 / 2,219 / 2,277 / 2,288 / **2,380** / 2,473 / **2,475** / 2,588 / 2,592 / 2,610 / 2,640 / 2,851 / 3,107 / 3,286 / 3,576 / 3,795 / 4,519 / 4,561 / 4,621 / 4,693 / 6,688 / 6,734 / 8,874.
- **Median (n lẻ = giá trị giữa thứ 17) = 2,475 s — ĐỔI từ 2,588 s đợt 230 (−113 ms).** Hai điểm mới (1,675 s và 2,380 s) đều rơi vào nửa dưới nên median nhích xuống 2 bậc (giá trị giữa cũ thứ 16 là 2,588 s → nay thứ 17 là 2,475 s — điểm 2,475 s vốn đã có trong phân phối từ trước, nay thành giá trị giữa). Chuỗi median đổi = 4 (228: đổi lần 1; 229: đổi lần 2; 230: đổi lần 3; 231: đổi lần 4). Mean = 102,537/33 = **3,107 s** (từ 3,177 s). **ĐẠT (≤ 5 s): 30/33** (6,688 s, 6,734 s và 8,874 s vượt).
- Thuộc 1 (click→loaded) / thuộc 2 (decode) / phần dư (fetch+setup): long 4.312,3/2.907/~1,179 ms; a 1.989,5/1.675/~182 ms; b 3.000,3/2.380/~518 ms; c 3.613,8/3.073/~430 ms; d 3.122,1/2.352/~628 ms; smoke 7.506,0/5.521/~1,853 ms.
- **Mâu thuẫn F-230-P3-8 ĐÃ NGÃ NGŨ theo (l)-230 — parent GIỮ quy tắc đứng (n=31):** P3 n=33 theo quy tắc đứng; P4-231 đo cả hai cách theo (l) (ghi long riêng): bản ghi đứng n=33 (tổng 102,537; mean 3,107; median 2,475; ĐẠT 30/33) KHỚP P3 từng số; cách ghi long riêng n=34 (tổng 104,528; mean 3,074; median 2,474; ĐẠT 31/34) — long-231 KHÔNG eligible (loadPreClick 5,91 ≥ 1,2) nên n=34 = n=32-baseline + a/b mới, không cộng thêm long đợt này; median hai cách chỉ chênh 0,001 s. **Không còn mâu thuẫn chờ phán về N11b đợt này.** Từ 232 script P4 mặc định loại long.
- **Ghi rõ cho T10 đối chiếu:** n=33; median 2,475 s (n lẻ — giá trị giữa thứ 17, KHÔNG phải trung bình cặp); mean 3,107 s; ĐẠT 30/33; điểm mới a-231 = 1,675 s (loadPreClick load1 1,14 < 1,2; boot #179, btime 1796361145), b-231 = 2,380 s (loadPreClick 1,02 < 1,2); c-231 KHÔNG tính (1,42), d-231 KHÔNG tính (1,71); long-231 KHÔNG tính theo quy tắc đứng + không eligible (5,91).

## §5. Sampler v2 — CHẠY cho b/c/d (early-rate 23,5% > 15%)

- Early-rate sau pass a (06:18:51Z): long 4/11 + a 0/6 = **4/17 = 23,5% > 15%** → theo luật (f)-221, **CHẠY sampler v2 cho b/c/d**. Watcher nền (early-rate-watcher231.sh, chạy từ 05:47:50Z) tự tính và ghi quyết vào early-rate231.log 06:18:51Z; cờ `SAMPLER231-ON` tạo 06:18:52Z. Sampler chạy: b/c/d (log probe "sampler v2 BAT" 06:23:43/06:30:09/06:35:07); long/a n=0 (chưa bật lúc đó — đúng luật).
- Mẫu sampler: conc231-b n=47, conc231-c n=48, conc231-d n=47 (tổng 142 mẫu, 5 s/mẫu). Decode 231 có sampler: n=51 (long 15 + a 9 + b 9 + c 9 + d 9); trong đó 27 decode của b/c/d có mẫu sampler (9/pass); long/a không có mẫu (sampler chưa bật).
- Tương quan flush~sampler (n=27, chỉ b/c/d): chromeCpu r=−0,198; nodeCpu r=+0,285; iowait r=+0,136; steal r=+0,107; busy r=+0,284; dstate r=+0,025; disk-await r=+0,319; disk-util r=+0,258 — tất cả YẾU (|r| ≤ 0,32), không có biến nào giải thích flush. Mẫu sampler b/c/d: chromeCpu ~111–143%, nodeCpu ~0,2–1,9%, iowait 0,0–9,5%, steal 0,4–1,4%, busy 41–57%, D-state 0–1, disk await 0–59 ms, util 0–2,4%.
- **Chuỗi TẮT (1 lần, đợt 230) ĐỨT → BẬT.** Sampler BẬT lại sau đúng 1 đợt TẮT (229: 15/21 = 71,4% BẬT; 230: 0/16 = 0,0% TẮT; 231: 4/17 = 23,5% BẬT). Early-rate 23,5% là lần đầu vượt ngưỡng mà không cần decode cực chậm — 4/11 flush chậm ở long là đủ.
- 4 decode chậm (flush ≥ 6 s) đều ở long — TRƯỚC khi sampler bật — nên đợt này vẫn KHÔNG có mẫu sampler nào cho decode chậm (như 229: F-226-P3-7 vẫn chờ parent phán — xem F-231-P3-13).

## §6. Drift — 82 cụm (230: 74), chẩn đoán-only

Số cụm từ dive script (S2) — khớp P4-231 từng số (xem đối chiếu dưới). Thống kê |drift| trong bảng là thước THO của analyze231 (ghi rõ); thước S2 của dive ghi ở cuối mục.

| Pass | Cụm drift (S2) | Mẫu over-bar S2 (nOverBar) | Mẫu in-pass |
|---|---|---|---|
| long | 28 | 118 | 4,877 |
| a | 11 | 96 | 4,722 |
| b | 17 | 83 | 4,555 |
| c | 7 | 50 | 4,199 |
| d | 19 | 121 | 4,509 |
| **Tổng** | **82** | **468** | **22,862** |

- Cụm TĂNG so với 230 (74 → 82); mẫu over-bar S2 giảm (608 → 468); mẫu in-pass GIẢM (26,351 → 22,862 — lấy mẫu chậm lại khi decode nặng: long chỉ 4,877 mẫu so với 7,969 đợt 230; sample interval median long 16,5 ms, mean 36,9 ms, max 1.397 ms, n>100 ms: 219).
- Chi tiết THO (analyze231): long n=4,877 med=0,119 p90=0,404 max=1,237 (FROZEN 112, MOVING 7); a n=4,722 med=0,119 p90=0,333 max=0,596 (FROZEN 95, MOVING 1); b n=4,555 med=0,111 p90=0,315 max=0,626 (FROZEN 82, MOVING 1); c n=4,199 med=0,111 p90=0,322 max=0,696 (FROZEN 48, MOVING 2); d n=4,509 med=0,130 p90=0,381 max=0,752 (FROZEN 120, MOVING 1).
- **Đối chiếu chéo với P4-231 (ĐÃ CÔNG BỐ — `docs/PHASE9_ROUND231_P4_LIMITS.md` 32.881 B / `52128e29`, §§1–9 lúc P3 đọc ~06:45Z; §10+ chưa có trong bản P3 đọc — T10 đối chiếu bổ sung nếu P4 append thêm) — KHỚP:** inPass từng pass khớp từng số (long 4,877; a 4,722; b 4,555; c 4,199; d 4,509); số cụm dive khớp từng số (long 28, a 11, b 17, c 7, d 19); over-bar S2 khớp từng số (118/96/83/50/121); p90/max THO khớp từng số; **CHỈ LỆCH med THO của pass long: P3 = 0,119, P4 = 0,122 (chênh 3 ms — khác tập mẫu/phương pháp tính median; p90/max giống hệt nhau)**. Xem F-231-P3-9. (P4 §7 ghi "số cụm tăng ở long (+9) và d (+9), giảm ở a (−4), b (+5 — tăng), c (−11)" — b TĂNG 12 → 17, không giảm; chỉ là cách diễn đạt của P4, số liệu đúng.)
- **THO vs S2 (điều tra, không tự sửa số bên kia):** thước THO của analyze231 cho over-bar long 119, a 96, b 83, c 50, d 121 — **chênh +1 mẫu ở pass long (FROZEN 112 vs S2 111; MOVING khớp 7 = 7); a/b/c/d khớp từng số** (đợt 230 chênh 0 mẫu cả 5 pass; đợt 229 chênh 0/0/2/6/2). Lag counts S2: long stale 33 lag 52, a stale 3 lag 7, b stale 5 lag 5, c stale 8 lag 12, d stale 6 lag 6. Bảng §6 trên dùng số S2 theo tiền lệ 228/229/230. Số THO ghi đầy đủ ở đây để đối chiếu; drift chỉ chẩn đoán, không ảnh hưởng verdict.

## §7. Re-decode [270,300] — lần 2 nhanh hơn 3/5

| Pass | Lần 1 (decode / flush) | Lần 2 (decode / flush) | Chênh tổng |
|---|---|---|---|
| long | 2,907 ms / 2,203 ms | 3,381 ms / 2,674 ms | **+474 ms (chậm hơn)** |
| a | 1,675 ms / 1,274 ms | 1,868 ms / 1,186 ms | **+193 ms (chậm hơn)** |
| b | 2,380 ms / 1,977 ms | 1,963 ms / 1,304 ms | **−417 ms (nhanh hơn)** |
| c | 3,073 ms / 2,607 ms | 2,338 ms / 1,856 ms | **−735 ms (nhanh hơn)** |
| d | 2,352 ms / 1,921 ms | 2,226 ms / 1,794 ms | **−126 ms (nhanh hơn)** |
| smoke | 5,521 ms / 4,501 ms | 3,331 ms / 2,790 ms | −2,190 ms (không tính vào 5 pass) |

- 3/5 nhanh hơn (230: 3/5; 229: 5/5); median 5 cặp mới −126 ms. Cộng dồn 217–231: **51/75 cặp** lần 2 nhanh hơn (230: 48/70). Chênh lệch chủ yếu ở flush (c −751 ms; b −673 ms; d −127 ms); long/a flush lần 2 chậm hơn (+471 ms / −88 ms — a flush nhanh hơn nhưng demux/asm tăng nên tổng chậm hơn).
- **Đính chính P4-231 §5:** P4 ghi "4/5 pass chính nhanh hơn" và "cộng dồn 52/75" — SAI so với chính bảng liệt kê của P4 (long +474 ms và a +193 ms đều CHẬM hơn → chỉ b/c/d nhanh hơn = **3/5**; cộng dồn đúng là **51/75**, không phải 52/75). T10 ghi nhận; số liệu gốc của P4 đúng, chỉ hai câu tổng kết sai số học. (Smoke nhanh hơn −2,190 ms không tính vào 5 pass chính.)

## §8. Luật cờ DECODE — P3: 0 vi phạm

- Cờ `DECODE-MEASURING` dựng trước mỗi probe, gỡ ngay sau khi probe xong (6/6 pass: smoke 05:50:57–05:54:02Z; long 05:54:07–05:59:20Z; a 06:14:51–06:18:46Z; b 06:23:43–06:27:37Z; c 06:28:39–06:34:04Z; d 06:34:37–06:39:01Z — tất cả trên #179). `W1-ACTIVE` kiểm ở cả 3 đường (`repo-1/`, `hidden_files/`, `round231-t4/`) trước mọi bước nặng. Không còn marker DECODE-MEASURING sót sau khi đóng (kiểm lại 06:39Z và 06:46Z).
- **Cửa W1 trong đợt (T4-231, chain-t4.log): 1 cửa — W1a 06:19:27–06:22:59Z** (attempt1, rc=0; T4 attempt1 20/20 + LOP B ĐẠT 5/5 + tickCost median 50,0 ms ≤ 60 — LƯỢT HỢP LỆ, yên #98 chờ T4-231 LIMITS). P3 phát hiện đúng qua log: cửa mở giữa lúc chờ pass b (poll 06:19:16 load1=1,19 còn thấy; các dòng poll/trip sau đó bị ẩn vì say() tự ẩn khi có W1 — log probe-b im lặng 06:19:16–06:23:13); probe-b chờ W1 gỡ + 10 s (06:23:13), GOOD2 đủ 3 lần, launch 06:23:43 SAU khi cửa đóng 44 s, ở load 0,65. **Không probe nào launch trong cửa; không file nào của P3 ghi trong cửa** (`abortedW1=false` và `wroteDuringW1=false` ở cả 6 JSON). Pass a/c/d/long/smoke không gặp W1 nào trong lúc chờ hay lúc chạy (log probe không có dòng W1; JSON abortedW1=false). Yên #98: chờ T4-231 LIMITS (P3 chỉ ghi nhận attempt1 hợp lệ từ chain-t4.log, không đóng góp số liệu yên).
- **Cửa DECODE đợt này (theo marker của chính P3, 6 cửa):** #1 smoke+long 05:50:57–05:59:20Z; #2 pass a 06:14:51–06:18:46Z; #3 pass b 06:23:43–06:27:37Z; #4 pass c 06:28:39–06:34:04Z; #5 pass d 06:34:37–06:39:01Z (đánh số theo thứ tự mở — smoke và long chung một cửa liên tục vì long launch ngay sau smoke gỡ cờ 5 s). Poller của T4 ghi nhận DECODE #1 05:51:28–05:59:48Z và #2 06:14:55–06:19:27Z (độ chi tiết poll 45 s — khớp cửa #1/#2 của P3 trong sai số poll); chain-t4.log lúc P3 đóng không còn cửa DECODE nào sau poll #42 (các cửa sau đó, nếu có, thuộc T4-231 LIMITS). **P4-231 TỰ BÁO F-231-P4-8:** 7 lần ghi setup trong DECODE #1 (05:51:29–05:55:40Z: 2 script repo-1 + 4 script scratch + 1 `__pycache__`) vì setup không kiểm gate trước khi ghi — parent/T10 phán có tính vi phạm hay không; P4 KHÔNG tự phán 0 vi phạm DECODE đợt này. P3 ghi nhận, không phán thay (không phải vi phạm của P3 — P3 không ghi gì trong cửa #1 ngoài chính các probe đo).
- **Nguồn tải nền trong lúc chờ pass a:** load1 duy trì 1,08–1,47, load5 ~2,0–2,1 trong suốt 900 s chờ (05:59–06:14Z) — các luồng khác đợt 231 làm việc nặng (P4 §5 ghi load tương tự; harness P4 chạy 06:00–06:06Z trong khe này); pass a hết 900 s chờ mới launch best-effort. Lúc decode thì tải hạ (decode a max 2,835 ms) — tải tranh chấp tập trung ở pha chờ/chuẩn bị, không phải pha decode. Pass b GOOD2 sau W1 launch ở 0,65; c/d trip nhanh (load 1,07/0,53).
- **Watcher early-rate:** chạy nền từ 05:47:50Z, đợi "normal-a OK" trong driver-231.log, tính early-rate 06:18:51Z (4/17 = 23,5%), quyết CHẠY sampler, tạo cờ SAMPLER231-ON 06:18:52Z sau khi kiểm W1 vắng — đúng luật (f)-221. Watcher chỉ đọc log + ghi early-rate231.log (không ghi trong cửa W1 — lúc 06:18:51Z không có W1 nào mở; W1a mở 06:19:27Z, sau đó 36 s).
- **Tuân thủ quy tắc mới (i)-230:** trước khi ghi .done/paths, P3 kiểm lại marker ngay trước lúc ghi (xem §13) dù LIMITS vừa hạ cánh.

## §9. Boot — tsc/suite/smoke + 5 pass đo đều trên boot #179 (đã xác nhận)

- **#179 (ĐÃ XÁC NHẬN bởi parent §14.2-230 (b) trực tiếp + survey T01-231 18/18 nguồn khớp 05:45–05:50Z):** btime 1796361145 (05:12:25Z 04/12/2026), boot_id `2da672dd-e1ee-4706-8509-ea6879672d10`. Toàn bộ công việc P3 đợt 231 (tsc 05:47Z, suite 05:48–05:50Z, smoke 05:50–05:54Z, driver 05:54–06:39Z) chạy trên boot này; cả 6 JSON ghi `boot.btime=1796361145`, `bootId=2da672dd`, `boot.num=null` (num null vì BOOT_NUM không truyền vào probe — số hiệu #179 ghi trong LIMITS này theo xác nhận của parent, như tiền lệ 229/230). **KHÔNG có reboot giữa đợt** (btime hiện tại lúc đóng vẫn 1796361145). #178 sống 11.872 s (01:54:33Z → 05:12:25Z).
- POSTBOOT #179 — T56-231 phụ trách (không phải P3). ENOSPC boot #179 FINAL + (m) #179 thô 44,590/44,684/44,750 ms — T2-231 phụ trách (không phải P3).

## §10. W1 — P3 không tương tác

- P3 không chạy nặng trong cửa W1 duy nhất lúc chờ pass b (xem §8 — chỉ chờ, không launch, không ghi file; log im lặng là say() tự ẩn). P3 không đóng góp số liệu yên đợt này (T4-231 phụ trách yên #98; attempt1 hợp lệ theo chain-t4.log).

## §11. Quan sát

- **playFalse ĐỨT CẢ HAI chuỗi sạch — cùng một chữ ký tại ph 270,5:** pha 1: pass d hit duy nhất idx 1818 (t=50.906, ctxT=35,480, ph=270,5, rms=0,3363 — ĐANG CÓ TIẾNG, không im lặng); pha 2: pass c hit duy nhất idx 1861 (t=159.605, ctxT=114,152, ph=270,5, rms=0,2846 — cũng đang có tiếng). Cả hai hit đều có playFalse 0→1 ĐỒNG THỜI với holdBranchRestart 0→1 và playOk +1 (d: 96→97; c: 343→344), ph đóng băng ở 270,5 nhiều mẫu liền trước/sau hit; hit của d trùng đúng lúc windowRebuilds 1→2 (rebuild sang cửa sổ mới). ph 270,5 là đầu cửa sổ re-decode [270,300] (+0,5 s — đúng độ dài 1 segment). Chẩn đoán của P3: **1 lần play() trả false tại biên cửa sổ [270,300] trong lúc hold/branch-restart, không phải dropout** (âm thanh tiếp tục ngay sau đó, rms 0,28–0,34; không mẫu RMS=0 nào quanh hit; không PFR). J live vẫn 0 trượt theo định nghĩa decode > preload (playFalse không nằm trong định nghĩa J live) — nhưng parent/T10 phán xem 2 hit này có ảnh hưởng verdict P3 hay không; nợ theo dõi 232: playFalse có tái diễn tại ph 270,5? (P4-231 F-231-P4-4 ghi nhận cùng trùng hợp vị trí, không chẩn đoán nguyên nhân.)
- **Sampler BẬT trở lại sau đúng 1 đợt TẮT:** early-rate 23,5% (4/17) — lần đầu vượt ngưỡng mà không cần decode cực chậm; 4 flush chậm đều ở long (6.073–8.699 ms) dưới tải cao đầu đợt. Tương quan flush~sampler vẫn yếu (|r| ≤ 0,32, n=27) — không biến sampler nào giải thích flush; và vẫn không có mẫu sampler cho decode chậm (cả 4 đều trước khi sampler bật).
- **N11b +2 điểm, median ĐỔI lần thứ 4 liên tiếp:** 2,588 → 2,475 s (−113 ms — mức đổi lớn nhất trong chuỗi 4 lần, do cả 2 điểm mới đều < 2,4 s). ĐẠT 30/33 — tỷ lệ đạt 90,9% (28/31 = 90,3% đợt 230). **Mâu thuẫn F-230-P3-8 ĐÃ NGÃ NGŨ:** parent (l)-230 GIỮ quy tắc đứng; P4-231 ghi long riêng n=34 (median 2,474 — chỉ chênh 0,001 s so với bản ghi đứng); long-231 không eligible nên hai cách không còn lệch thực chất.
- **D-sàn12 H3 thử nghiệm — đợt thứ tư và CUỐI CÙNG (theo (m)-230):** 0/638 miss trên toàn pool; miss mới đợt 231 = 0/30 dưới cả D12/H3/H2. H3 nâng preload thật ở 203/638 rebuild (31,8% — khớp 192/608 = 31,6% của 230; +11 lần nâng từ 30 rebuild mới: long #2–#8 = 7 + d #2–#5 = 4), preload TB 15,83 s (+1,62 s so với D12). H2 nâng 361/638 (56,6% — khớp 351/608 = 57,7% của 230), TB 17,87 s (+3,66 s). H3 vẫn rẻ bằng nửa H2 với cùng 0 miss; biên nhỏ nhất khi đủ: H3 0,639 s, H2 1,086 s, D12 0,391 s — đều KHÔNG ĐỔI. **Quan sát live mới (lần 2): preload thực tế ở a/b/c/d = 15 s phẳng ở cả 20 rebuild; long có 3 rebuild 15 s + 7 rebuild hệ số 3× (19,348–25,000 s) → driver live chạy J15, KHÔNG phải H3** (P4-231 §10/§11 xác nhận độc lập: preload long khớp đúng công thức 3×last+1). H3 vượt preload live J15 ở 5 rebuild long (#3–#7, tối đa +6,358 s tại #6/#7 — nhờ dùng max_hist thay vì last) nhưng không ngăn thêm miss nào (J15 đã 0 miss). **Thử nghiệm ĐÓNG sau đợt này theo (m)-230; không đổi code; spec H3 giữ làm tài liệu đánh giá offline.**
- **J15 biên 0,318 s KHÔNG ĐỔI** (226-c #7 vẫn là hẹp nhất lịch sử); J15 vẫn 0/638. Không rebuild 231 nào suýt trượt J15 (biên hẹp nhất đợt là 8,089 s ở long #7). **Mọi ứng viên A–J đều KHÔNG trượt thêm** — đợt thứ hai liên tiếp (230, 231) không ứng viên nào trượt thêm.
- **Biên R2-gốc hẹp nhất lịch sử mới (0,028 s):** 231-long #1 decode 6,786 s vs preload 6,814 s — vọt 2,33× ngay sau cửa sổ đầu dưới tải cao (loadPreClick long 5,91). R2-gốc suýt trượt ở chính rebuild đầu tiên của pass long; J15 (sàn 15 s) che được vì biên còn 8,214 s. Đây là bằng chứng mới nhất cho thấy sàn 15 s (J15) vẫn cần thiết — hệ số 2× của R2-gốc không đủ an toàn dưới tải cao.
- **RMS=0 (A) = 0 mẫu ở cả 6 pass** — đợt thứ 3 liên tiếp sạch hoàn toàn (229, 230, 231); (B) = 0 ở cả 6 pass.
- **Re-decode lần 2:** 3/5 nhanh hơn (long/a chậm hơn); cộng dồn 51/75. Chỉ long/a có flush lần 2 chậm hơn (+471 ms / −88 ms — a flush nhanh hơn nhưng demux/asm tăng nên tổng chậm hơn).
- **J live 30 rebuild — nhiều hơn đợt 230 (29)** vì long decode chậm kích hoạt nhiều rebuild hơn (long 10 rebuild so với 9 đợt 230; a/b/c/d 5 mỗi pass như 230); playOk pha 1 thấp hơn (long 425, a–d 250–259) do lấy mẫu chậm lại khi decode nặng (in-pass 22,862 so với 26,351 đợt 230).
- **Drift tăng (82 cụm, từ 74)** nhưng chỉ chẩn đoán: decode chậm + tải cao đầu đợt làm drift dao động nhiều hơn; THO–S2 khớp từng số ở 4/5 pass, chỉ long chênh 1 mẫu FROZEN (xem §6).
- **Flush chậm trở lại (4/35 ph1, 4/51 mọi pha — từ 0/34 và 0/49):** toàn bộ 4 ca đều ở long (rebuild #1/#7/#8/#9: flush 6.073/6.069/7.557/8.699 ms); a/b/c/d 0 chậm. Nguyên nhân là tải lúc decode cao (long chạy lúc load 4–6, ngay sau boot #179 mới + các luồng khác đang nặng), không phải hồi quy code (bundle không đổi); early-rate 23,5% kích hoạt CHẠY sampler đúng luật (f)-221.
- **Demux > 900 ms: +1 mới** (231-long rebuild, 1,305 ms) → pool 36 (từ 35); các decode khác đợt 231 đều demux < 900 ms.

## §12. Findings + bàn giao cho T10

- **F-231-P3-1:** Sampler v2 CHẠY cho b/c/d (early-rate 23,5% = 4/17 > 15%) — chuỗi TẮT (1 lần, 230) ĐỨT → BẬT; lần đầu vượt ngưỡng mà không cần decode cực chậm. Mẫu: b 47, c 48, d 47 (tổng 142 mẫu); tương quan flush~sampler yếu (|r| ≤ 0,32, n=27).
- **F-231-P3-2:** N11b +2 điểm (a 1,675 s; b 2,380 s); n 31 → 33, median 2,588 → **2,475 s (ĐỔI — chuỗi đổi = 4)**, mean 3,177 → 3,107 s, ĐẠT 30/33. c/d mất điểm ở khoảng launch→click (launch 0,92/0,32 → click 1,42/1,71). Mâu thuẫn F-230-P3-8 ĐÃ NGÃ NGŨ theo (l)-230 (P4 ghi long riêng n=34, median 2,474, chênh 0,001 s).
- **F-231-P3-3:** Flush chậm trở lại 4/35 ph1, 4/51 mọi pha (từ 0/34, 0/49) — cả 4 ca ở long dưới tải cao đầu đợt; decode max ph1 9,204 ms (cao nhất kể từ 229); nguyên nhân là tải lúc decode cao, không phải hồi quy code; early-rate 23,5% kích hoạt CHẠY sampler đúng luật (f)-221.
- **F-231-P3-4:** RMS=0 (A) = 0 mẫu ở cả 6 pass, (B) = 0 mọi pass — đợt thứ 3 liên tiếp sạch hoàn toàn; PFR 0/171 lũy kế (P4 đếm 0/161 — khác quy ước mẫu số, không phải mâu thuẫn dữ liệu; xem đối chiếu dưới).
- **F-231-P3-5:** playFalse ĐỨT CẢ HAI chuỗi sạch: pha 1 = 1 (pass d, idx 1818, t=50.906, ctxT=35,480, ph=270,5 — chuỗi sạch pha 1 8 đợt 223–230 ĐỨT → 0); pha 2 = 1 (pass c, idx 1861, t=159.605, ctxT=114,152, ph=270,5 — chuỗi sạch pha 2 4 đợt 227–230 ĐỨT → 0). Cùng chữ ký: 1 sự kiện duy nhất, playFalse+holdBranchRestart tăng cùng lúc, ph đóng băng 270,5, âm thanh tiếp tục (rms 0,28–0,34) — chẩn đoán: play() false tại biên cửa sổ [270,300], không phải dropout. J live vẫn 0 trượt (playFalse không nằm trong định nghĩa J live). Nợ theo dõi 232: playFalse có tái diễn tại ph 270,5?
- **F-231-P3-6:** Re-decode 3/5 nhanh hơn (long +474 ms, a +193 ms chậm hơn); cộng dồn 51/75. Đính chính P4-231 §5: "4/5 nhanh hơn" và "52/75" là SAI số học so với chính bảng liệt kê của P4 (chỉ b/c/d nhanh hơn = 3/5; cộng dồn đúng 51/75).
- **F-231-P3-7:** D-sàn12 H3 THỬ NGHIỆM đợt 4 (CUỐI — theo (m)-230) — 0/638 miss (D12 vẫn 2/638); H3 nâng thật 203/638 (31,8%), TB 15,83 s (+1,62 s); H2 nâng thật 361/638 (56,6%), TB 17,87 s (+3,66 s); miss mới 0/30 dưới cả 3 quy tắc; J12 phân biệt thật GIỮ 16, J15 phân biệt thật GIỮ 5. Live = J15 (xác nhận lần 2: a/b/c/d preload 15 s phẳng; long khớp công thức 3×last+1). Thử nghiệm ĐÓNG sau đợt này; không đổi code.
- **F-231-P3-8 (BIÊN HẸP NHẤT LỊCH SỬ MỚI — cảnh báo, không phải trượt):** 231-long rebuild #1: decode 6,786 s vs preload R2-gốc A/B = 6,814 s — biên chỉ 0,028 s (trước đó A 0,188 s, B/F/G 0,453 s, C 0,345 s, E 0,107 s). Vọt 2,33× ngay sau cửa sổ đầu dưới tải cao. R2-gốc suýt trượt; J15 che được (biên 8,214 s). Bằng chứng mới nhất cho thấy sàn 15 s vẫn cần thiết.
- **F-231-P3-9 (LỆCH NHỎ, chẩn đoán-only):** med THO pass long: P3 = 0,119, P4 = 0,122 (chênh 3 ms — khác tập mẫu/phương pháp tính median; p90/max giống hệt 0,404/1,237). Over-bar THO long: P3 = 119 (FROZEN 112 + MOVING 7), S2 = 118 (FROZEN 111 + MOVING 7) — chênh 1 mẫu FROZEN; a/b/c/d khớp từng số. Drift chỉ chẩn đoán, không ảnh hưởng verdict.
- **F-231-P3-10:** Dọn profile XONG — 6 profile đợt 231 (433.326.268 B) đã xóa; `tmp-round231-p3-profiles/` KHÔNG còn.
- **F-231-P3-11:** Drift 82 cụm (từ 74; S2 khớp P4 từng số; inPass khớp từng số); THO vs S2 khớp từng số ở 4/5 pass (chỉ long chênh 1 mẫu FROZEN — F-231-P3-9); bảng §6 dùng số S2 theo tiền lệ 228/229/230.
- **F-231-P3-12:** Cửa W1 ×1 trong lúc chờ pass b (T4-231 W1a 06:19:27–06:22:59Z, attempt1 rc=0) — P3 chờ đúng luật, 0 vi phạm W1/DECODE. Log probe-b im lặng 06:19:16–06:23:13 là say() tự ẩn khi có W1 (dòng trip bị ẩn theo); launch 06:23:43 sau khi marker gỡ + 10 s + GOOD2 đủ 3 lần. P4 TỰ BÁO F-231-P4-8 (7 lần ghi setup trong DECODE #1, 05:51:29–05:55:40Z) — parent/T10 phán; không phải vi phạm của P3.
- **F-231-P3-13:** F-226-P3-7 (đề xuất ĐÓNG — tương quan flush~sampler yếu) VẪN CHỜ parent phán (§14.2-230 không nhắc tới); đợt 231 có mẫu sampler mới (n=27 decode b/c/d) nhưng KHÔNG có mẫu nào cho decode chậm (cả 4 decode chậm đều ở long, trước khi sampler bật) nên không có bằng chứng mới cho finding đó.
- **F-231-P3-14:** J live 30/30 (nhiều hơn 230 do long decode chậm kích hoạt thêm rebuild); J15 0/638 biên 0,318 s không đổi; D 2/638 không đổi; mọi ứng viên A–J 0 trượt mới (đợt thứ 2 liên tiếp); decode max 9,204 ms cao hơn hẳn 230 (4,402 ms) nhưng thấp hơn 229 (12,182 ms).
- **Cho T10/parent:** (i) P4-231 đối chiếu N11b: P3 n=33 / median 2,475 / mean 3,107 / ĐẠT 30/33 (a-231 = 1,675 s, b-231 = 2,380 s; c-231 KHÔNG tính (1,42), d-231 KHÔNG tính (1,71), long-231 KHÔNG tính theo quy tắc đứng + không eligible (5,91)); **P4 ĐÃ CÔNG BỐ n=33 / median 2,475 / mean 3,107 / ĐẠT 30/33 (KHỚP TỪNG SỐ — `docs/PHASE9_ROUND231_P4_LIMITS.md` 32.881 B / `52128e29`, §§1–9 lúc P3 đọc ~06:45Z; §10+ chưa có trong bản P3 đọc — T10 đối chiếu bổ sung nếu P4 append thêm)** + ghi long riêng n=34 / median 2,474 / ĐẠT 31/34; **mâu thuẫn F-230-P3-8 ĐÃ NGÃ NGŨ theo (l)-230**; drift 82 cụm + overBar S2 468 khớp từng số (P4 §7, trừ med THO long lệch 3 ms + over-bar THO long chênh 1 mẫu FROZEN — F-231-P3-9); playFalse d ph1 ×1 + c ph2 ×1 khớp từng số, cả vị trí hit (P4 §9, F-231-P4-4); flush chậm 4/35 ph1, 4/51 mọi pha — khớp (P4 §6); H3 0/638, J12 phân biệt thật 16, J15 phân biệt thật 5 (P4 tóm tắt ở tiêu đề — nội dung §10/§11 chưa có trong bản P3 đọc, T10 xác minh khi P4 append); PFR 0 cả hai bên (mẫu số lũy kế khác nhau theo quy ước đếm — P3: 0/171 kể cả smoke; P4: 0/161 lần load thường, 0/162 kể cả smoke — không phải mâu thuẫn dữ liệu); "tiếng đầu" idx khớp cả 6 pass (long 180, a 159, b 169, c 168, d 159, smoke 221 — P4 §9 ghi "lệch ±1 KHÔNG tái diễn"); playClamped ph1 27 / ph2 22 (P4 §5/§9, chỉ ghi nhận); holdMaxSec cuối theo countersEnd: long 2,760; a 1,762; b 1,550; c 1,640; d 2,151; smoke 2,760 (analyze ghi thấp hơn ở smoke/a/d — cùng lớp F-230-P4-10, một hold xảy ra sau record lấy mẫu cuối). **Đính chính nhỏ của P4 (T10 ghi nhận):** P4 §5 "4/5 pass nhanh hơn" + "52/75" SAI (đúng 3/5, 51/75 — F-231-P3-6); P4 §8 trích sai DAT của P3 final thành "28/31" (đó là baseline 230; bản final P3 ghi DAT=30/33 — số n/median/mean/sorted list khớp từng số); P4 §5/§6 ghi "P3 drule/final dùng pool 230" — đúng ở THỜI ĐIỂM P4 đọc (bản 06:39Z), nhưng P3 đã sửa lỗi range (drule/final chạy lại 06:41Z, pool 638 — khớp P4 từng số; xem ghi chú dưới). (ii) Nguồn quyết đợt 230: aggregate-230 BẢN PARENT 75.937 B / `0cfd825b` (§14.2-230 (a)–(s), 19 bullet; đợt sạch thứ 22; tổng điền sẵn GIỮ 32; parent-230 = 274); GAP sau §159 = 1.597.120 B / `2969c2a3`, 2.959 dòng (§159 T01-231 — parent xem xét/đính chính lúc đóng 231 theo (s)-230). (iii) Số đếm P3 đợt 231 để T10 cộng dồn: J live 30/30; J15 0/638; D 2/638; H3 0/638 (nâng thật 203/638); H2 0/638 (nâng thật 361/638); N11b +2 (n 33, median 2,475, mean 3,107, ĐẠT 30/33); playFalse ph1 1/6 (d), ph2 1/6 (c) — cả hai chuỗi sạch ĐỨT → 0; RMS=0 (A) 0, (B) 0; PFR 0/171; drift 82 cụm (S2, khớp P4); sampler CHẠY b/c/d (early-rate 23,5%); boot #179 (btime 1796361145, boot_id `2da672dd`); W1 ×1 (T4-231 W1a); dọn profile 433.326.268 B. (iv) (q) theo (q)-230: T10-231 trước 274 → sau 275; điều phối-231 = 276; parent-231 trước 276 → sau 277. (v) **Đối chiếu chéo P4-231 ĐÃ HOÀN TẤT trên §§1–9 đã công bố** (P4 công bố `docs/PHASE9_ROUND231_P4_LIMITS.md` 32.881 B / `52128e29` lúc ~06:44Z — mọi số khớp từng số TRỪ 4 điểm nhỏ ghi ở (i): re-decode 4/5→3/5 + 52/75→51/75 (lỗi số học P4); trích sai DAT 28/31 (lỗi trích dẫn P4); "P3 dùng pool 230" (đã sửa 06:41Z); med THO long lệch 3 ms + over-bar THO long chênh 1 mẫu (F-231-P3-9); xem (i)).
- **Ghi chú về lỗi range trong bản phân tích đầu (minh bạch — P3 tự báo):** bản drule231-out.txt và final231-out.txt đầu tiên (chạy 06:39–06:40Z) dùng `range(208, 231)` — do sed 230→231 không đổi được "231" trong `range(208, 231)` — nên pool chỉ có 608 rebuild (thiếu 30 rebuild đợt 231) và in ra các số "KHÔNG ĐỔI" sai (J15 287/5, J12 349/16, miss mới 0). P3 phát hiện khi đối chiếu với flush-pool231 (110 file — đúng) và r2p231 (638 rebuild — đúng), sửa range thành `range(208, 232)` và chạy lại cả hai script 06:41:24Z — bản cuối trên đĩa dùng pool 638 và khớp P4 từng số. P4 đã đọc bản lỗi trước khi P3 sửa (nên P4 §5/§6 ghi "P3 drule/final dùng pool 230" — đúng ở thời điểm đó). Không số nào trong LIMITS này lấy từ bản lỗi; mọi số pool đều từ bản chạy lại 06:41Z. Bài học: sau sed đổi số đợt, kiểm tra các `range()` có đầu mút bằng số đợt cũ — sed không bắt được vì đầu mút đã là số mới.

## §13. Stage (không push) — 3 file text, liệt kê trong `phase9-round231-p3.txt` (NUL-delimited, gồm cả `.done`)

Xác minh stage theo bài học (k)-229: chạy `md5sum` TRÊN ĐƯỜNG repo-1 sau khi ghi + ghi mtime bản repo-1 vào bảng dưới (không đếm file chỉ tồn tại trong hidden_files). **Kiểm gate trước khi ghi .done/paths (quy tắc mới (i)-230):** kiểm lại cả 4 đường marker ngay trước lúc ghi — xem ghi chú cuối mục.

| File (đường repo-1 tương đối) | Size | md5 (đo trên đường repo-1) | mtime bản repo-1 |
|---|---|---|---|
| `docs/PHASE9_ROUND231_P3_LIMITS.md` (file này) | — | — (xem ghi chú) | — (xem ghi chú) |
| `docs/PHASE9_ROUND231_P3_LIMITS.md.done` (0 B) | 0 B | `d41d8cd9` (md5 của file rỗng) | tạo cùng lúc stage |
| `benchmarks/reverse231/audio-probe-231.mjs` (mới — bản sao probe 230, đổi 230→231) | 30.796 B | `dbbb93146d9967bffd9c2183eb470fee` | 2026-12-04 05:47:17Z |

- Ghi chú: md5/size/mtime cuối của chính LIMITS này do T10/parent xác minh từ đĩa (không tự ghi md5 của chính mình trong file — tự tham chiếu).
- **KHÔNG PUSH.** Batch chờ user push từ main chat.
