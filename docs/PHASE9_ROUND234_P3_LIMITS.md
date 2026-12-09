# P3 đợt 234 — DECODE: J live + J15 offline + N11b + sampler v2 + playFalse KHÔNG TÁI DIỄN LẦN 4 + BOOT #184 SUỐT ĐỢT

- **Đợt:** 234 — Editing Core, Audio Mixer, đợt thứ 44 theo hướng mới (user 25/11/2026).
- **Mở:** cron 09:35 +07 05/12/2026 (02:35:51Z, run 266). **P3 mở ~03:26Z; đóng P3 ~04:46Z 05/12/2026** (hạn cứng 05:35:51Z; hạn cờ ~05:00Z).
- **NGUỒN QUYẾT ĐỢT 233 (parent §14.2-233 — ĐỌC TRỰC TIẾP trong aggregate-233, 66.301 B / `8eb3ae5a`, §14.2 (a)–(s)):** verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG; **đợt sạch thứ 25** (tổng điền sẵn GIỮ 32; số lần viết lại sau khi đóng GIỮ 7); **chuỗi khớp mới = 7** (T10-233 = 5, điều phối-233 = 6, parent-233 = 7; neo 234: T10 5→6, điều phối 7, parent 7→8); DECODE **19 → 22** (F-233-T4-10, F-233-T8-1, F-233-P2-2 VI PHẠM — parent gán số cho P2-2; F-233-P2-1 + P1 partial + T9 b2-spikes + T9 daemon + T2 adapt KHÔNG vi phạm); W1 **0 → 0** (F-233-T7-1 + F-233-T2-3 VI PHẠM — parent gán số; P1 measure KHÔNG vi phạm; T7 tự báo chuỗi 0 → 1 SAI, rút lại); **F-226-P3-7: parent CHẤP NHẬN ĐÓNG** (T5 + P3 đồng thuận; 5 đợt có mẫu, n=118 cặp, mọi |r| ≤ 0,32; điều kiện mở lại: |r| ≥ 0,5); **F-227-P2-2 GIỮ MỞ**; N11b n=35, median 2,588 s, mean 3,138 s, ĐẠT 32/35 — **baseline ĐÚNG cho 234 (F-233-P4-9; P4 là bản ghi đứng)**; **(p)(7): `final233-out.txt` của P3 dùng baseline cũ n=33/n=34 + pool 672 — P3 dùng baseline n=35 + pool 700 từ 234 (xem F-234-P3-9 — ĐÃ SỬA)**; J15 0/700, biên 0,318 s KHÔNG ĐỔI; sampler v2 TẮT (chuỗi BẬT đứt sau 2 đợt); **playFalse TÁI DIỄN đợt thứ 3 liên tiếp tại ph 270,5x** (3 hit, tổng 7 hit/3 đợt); **RMS=0 (A) 0 — chuỗi sạch khôi phục**; yên #100 1/1 ĐẠT (P3' 63 → 64); (m) FINAL #180 = 1 (n 89/104 → 90/105); replay #180 = GẦN ĐẦY ĐỦ (hạng mục mới, chấp nhận (A)); CA #64 TÍNH; OUTAGE MỚI — ĐẾM 4; REDO: ĐÓNG F-226-T8-9 WONTFIX-by-design; marker 119 → 122; (m) #181 thô 61,357 ms (1 leg) → T2-234 FINAL #181; (m) #183 thô 50,191/50,269/50,300 ms → T2-234 FINAL #183.
- **GAP:** lúc mở GAP = 1.629.562 B / `e98f8beb` (2.985 dòng, §161). §162 của T01-234 (đã nộp LIMITS lúc P3 đóng) — xem LIMITS T01-234.
- **BOOT #184 SUỐT ĐỢT — KHÔNG REBOOT:** btime **1796439335** = 02:55:35Z 05/12/2026, boot_id `e0c65b44-bbbb-402a-bce2-096e986f1bce` (P3 xác minh trực tiếp qua /proc/stat + boot_id lúc mở pipeline 03:41:29Z và trong cả 6 JSON: `boot.btime=1796439335`, `bootId=e0c65b44`). Lần đầu tiên kể từ đợt 229 không có reboot giữa đợt (chuỗi 4 reboot liên tiếp #180→#181→#182→#183→#184 ĐỨT). T4-234 §F-234-T4-6 khớp: "Không reboot trong đợt; boot #184 suốt đợt".
- **YÊN #101: 0/1 KHÔNG ĐẠT (T4-234):** 3 attempt đều wedged (exit 2/3/3; 14/20, 2/20, 3/20 pass) — không lượt nào hoàn thành 20/20; ngân sách 3 attempt/đợt dùng hết; chuỗi 0-valid 0 → 1 (đề xuất, parent quyết). 3 cửa W1 (xem §10). P3 không ghi/chạy probe nào trong mọi cửa W1.
- **Bundle:** `apps/web/dist/assets/index-B1Jbdgz2.js`, md5 15532c1a53ee3ff2818811b5298c1b41 — KHÔNG ĐỔI từ đợt 214 (md5 khớp 233; bundleBefore == bundleAfter ở cả 6 JSON).
- **Cửa sổ J15:** 15 s + 3× (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` = 15, không đổi — bundle không đổi).
- **Kết quả đo:** tsc exit 0 (03:41:29Z, #184); suite 139/139 PASS (03:44:18Z, #184); smoke PASS (JSON 03:46Z, #184); long 03:52:23Z; a 04:03:35Z; b 04:15:06Z; c 04:30:17Z; d 04:36:15Z (long/a/b/c/d trên #184); 6/6 (smoke+long+a/b/c/d) pass OK att1, 0 abortedW1.

## §1. Bảng tóm tắt

| Hạng mục | Đợt 234 | Đợt 233 |
|---|---|---|
| J live | **28/28, 0 trượt (long 8 + a/b/c/d 5 mỗi pass)** | 28/28 |
| J15 offline | **0/728, biên 0,318 s KHÔNG ĐỔI** | 0/700, biên 0,318 s |
| D-sàn12 | **2/728, KHÔNG trượt thêm** | 2/700, KHÔNG trượt thêm |
| D-sàn12 H3 (CHỈ OFFLINE — thử nghiệm ĐÃ ĐÓNG) | **0/728; nâng preload thật 243/728 (33,4%); TB 15,81 s** | 0/700; nâng preload thật 230/700 (32,9%); TB 15,83 s |
| D-sàn12 H2 (dự phòng, offline) | **0/728; nâng preload thật 411/728 (56,5%); TB 17,72 s** | 0/700; nâng preload thật 399/700 (57,0%); TB 17,81 s |
| N11b (P3 — quy tắc đứng n=31, parent (l)-230 đã phán GIỮ) | **+2 điểm (b — 7,007 s; c — 2,211 s); n 35→37, median 2,588 s KHÔNG ĐỔI, mean 3,138→3,217 s, ĐẠT 33/37** | +1 điểm (c — 3,287 s); n 34→35, median 2,532→2,588 s (ĐỔI, chuỗi 6), mean 3,133→3,138 s, ĐẠT 32/35 |
| Sampler v2 | **TẮT (early-rate 0/15 = 0,0% < 15%) — TẮT đợt thứ 2 liên tiếp; 0 mẫu sampler mới** | TẮT (early-rate 0/15 = 0,0%); 0 mẫu sampler mới |
| Flush chậm ≥ 6 s | **pha 1 1/33 (b first, flush 6,028 ms); mọi pha 1/49** | pha 1 0/33; mọi pha 0/49 (đợt sạch hoàn toàn) |
| RMS=0 sau tiếng đầu, pha 1 | **(A) 0 mẫu ở cả 6 pass; (B) chuỗi ≥3 = 0 ở cả 6 pass — chuỗi sạch đợt thứ 2 liên tiếp** | (A) 0 mẫu ở cả 6 pass; (B) chuỗi ≥3 = 0 ở cả 6 pass |
| PFR (partial fail / load) | **0 rec có pfr ở cả 6 pass; lũy kế 0/189 lần load (+6/đợt)** | 0 rec có pfr ở cả 6 pass; lũy kế 0/183 lần load (+6/đợt) |
| playFalse | **0 hit cả hai pha, cả 6 pass — KHÔNG TÁI DIỄN lần thứ 4 (chuỗi 3 đợt 231–233 ĐỨT)** | pha 1: 1 (pass b @270,5); pha 2: 2 (pass a @270,5333 + smoke @270,5333) — tái diễn lần thứ 3 liên tiếp |
| Cụm drift (S2, khớp P4) | **tổng 74 (long 17, a 12, b 18, c 13, d 14)** | tổng 80 (long 22, a 12, b 16, c 19, d 11) |
| RE-DECODE [270,300] lần 2 nhanh hơn | **4/5 (a CHẬM HƠN +141 ms — ngoại lệ); cộng dồn 65/90** | 5/5; cộng dồn 61/85 |
| tsc / suite | 0 lỗi / 139/139 PASS | 0 lỗi / 139/139 PASS |
| Smoke | PASS (decode đầu 2,612 ms ở loadPreClick 1,75 (trên #184); re-decode lần 2 NHANH HƠN −621 ms) | PASS; decode đầu 2,516 ms ở loadPreClick 4,01 (trên #180) |

## §2. J live — 28/28, 0 trượt

| Pass | Rebuild ph1 | Trượt | Decode đầu | Decode max ph1 | Biên hẹp nhất ph1 |
|---|---|---|---|---|---|
| long | 8 | 0 | 2,767 ms | 3,920 ms | 11,080 s (rebuild #6, decode 3,920 ms) |
| a | 5 | 0 | 1,944 ms | 4,908 ms | 10,092 s (rebuild #4, decode 4,908 ms) |
| b | 5 | 0 | 7,007 ms | 7,182 ms | 9,073 s (rebuild #3, decode 7,182 ms) |
| c | 5 | 0 | 2,211 ms | 2,683 ms | 12,317 s (rebuild #1, decode 2,683 ms) |
| d | 5 | 0 | 6,292 ms | 6,292 ms | 9,619 s (rebuild #2, decode 5,381 ms) |
| **Tổng** | **28** | **0** | — | **7,182 ms (b #3)** | **9,073 s (b #3)** |

- Chuỗi decode pha 1 (ms): long [2,767, 1,615, 3,078, 1,789, 2,910, 3,426, 3,920, 2,954, 3,327]; a [1,944, 1,600, 2,926, 1,874, 4,908, 3,645]; b [7,007, 5,503, 5,085, 7,182, 3,694, 4,719]; c [2,211, 2,683, 2,096, 2,664, 2,129, 2,291]; d [6,292, 3,880, 5,381, 2,384, 3,495, 2,496] (ms; decode đầu + 5/8 rebuild — long có 8 rebuild)
- Pha 2 (chẩn đoán, không tính vào J live): re-decode lần 2: long 1,615 ms, a 2,085 ms, b 4,792 ms, c 1,736 ms, d 6,081 ms (4/5 nhanh hơn lần 1, chỉ a chậm hơn — xem §7); rebuild ph2: long n=3 max 3,602 ms, a n=2 max 3,084 ms, b n=2 max 4,183 ms, c n=2 max 2,258 ms, d n=2 max 6,081 ms; smoke ph2: re-decode 1,991 ms (nhanh hơn lần 1), rebuild n=2 max 2,167 ms
- playOk (pha 1): 1,509 (long 415, a 240, b 255, c 250, d 242, smoke 107). playClamped pha 1: 25 (long 4, a 6, b 1, c 6, d 2, smoke 6) — 5 pass thường: 19. playFalse pha 1 = 0; playFalse pha 2 = 0 (xem §11).
- 28 rebuild bằng 233 (28) — bằng nhau nhưng decode chậm hơn trung bình (b/d decode đầu 7,007/6,292 ms do tải cao giữa đợt); J live vẫn 0 trượt vì preload 15 s đủ bao mọi decode (biên hẹp nhất 9,073 s). Decode chậm nhất đợt là b rebuild#3 7,182 ms — vẫn dưới ngưỡng phân biệt của J15 (xem §3).

## §3. J15 offline — 0/728, biên 0,318 s KHÔNG ĐỔI (pool 208–234)

Pool 125 file (120 file đợt 208–233 + 5 file mới long/a/b/c/d; smoke không vào pool), 728 rebuild (700 + 28).

| Ứng viên | Trượt /728 | Đợt 233 (/700) | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2-gốc | **26** | 26 | **0,028 s** |
| B — 2max3+1 | 9 | 9 | 0,028 s |
| C — 2med3+1 | 13 | 13 | 0,028 s |
| **D — sàn 12 s** | **2** | 2 | **0,391 s** |
| E — sàn 75% max | **23** | 23 | **0,028 s** |
| F — 2max5+1 | 9 | 9 | 0,028 s |
| G — B+sàn 75% | 9 | 9 | 0,028 s |
| H — 2.5x+1 | 9 | 9 | 0,199 s |
| I — 3x+1 | 4 | 4 | 0,226 s |
| J — max(12, 3x+1) | **0** | 0 | **0,318 s** |
| **J15 — max(15, 3x+1)** | **0** | 0 | **0,318 s** |

- 234 thêm 0 trượt cho mọi ứng viên; R2-gốc giữ 26/728; J15 giữ 0/728; biên J/J15 0,318 s không đổi từ 232 (đợt thứ 3 liên tiếp 0 trượt ở pool mở rộng: 672→700→728)
- **Biên hẹp nhất lịch sử 0,028 s (231-long #1, đợt 231).** biên hẹp nhất lịch sử không bị phá trong 234 (biên hẹp nhất 234 là 9,073 s ở pass b rebuild#3, decode 7,182 ms)
- **Vọt decode (728 cặp kề):** max 6,61× (213-a #2: 1,013 s → 6,691 s — cũ); >2×: 48 cặp (+1 mới: a #4 1,874→4,908 s = 2,62×); >3×: 7 cặp; >4×: 2 cặp; >7,5×: 0 cặp — không vượt vạch cảnh báo (o2)-213
- J15 > 15 s: 322 rebuild (315 + 7 (234: a #5: decode-trước 4,908 s → J15 15,724 s; b #1–#4: decode-trước 7,007/5,503/5,085/7,182 s → J15 22,021/22,021/22,021/22,546 s; d #1: decode-trước 6,292 s → J15 19,876 s)), vẫn **5 trường hợp phân biệt thật**. J12 > 12 s: 398 rebuild (388 + 10 (234: a #5; b #1–#5; c 0; d #1–#4; long 0 — chi tiết xem drule234-out.txt)), **16 trường hợp phân biệt thật**.
- Flush pool: pool 125 file: flush lần đầu (cold, ph1) n=107 med 2,607 ms; flush rebuild (ph1) n=673 med 3,473 ms; flush tất cả ph1 n=780 med 3,258 ms; flush/tổng decode med 0,85; Pearson flush~load1mean r=+0,251 (n=1,129), flush~cpumean r=+0,367 (n=1,129)
- Flush medians ph1 ph1 med 3,258 ms (pool); 234: 1 flush ≥ 6 s (b first 6,028 ms)

## §4. N11b — +2 điểm (b — 7,007 s; c — 2,211 s); n 35→37, median 2,588 s KHÔNG ĐỔI, mean 3,138→3,217 s, ĐẠT 33/37

| Pass | Boot | Trip (load1) | Launch (load1) | Click loadPreClick (load1/load5/load15) | Decode đầu pha 1 | N11b? |
|---|---|---|---|---|---|---|
| long | #184 | — (P3 gốc, không chờ) | — | 2,05 1,34 1,06 | 2,767 ms | Không (long không bao giờ tính — parent (l)-230 đã phán GIỮ quy tắc đứng; cũng không eligible) |
| a | #184 | 03:58:38→03:59:10 (load1 0,78) | 03:59:40 (0,76) | 1,56 1,89 1,76 | 1,944 ms | **KHÔNG (loadPreClick 1,56 ≥ 1,2 — mất ở khoảng launch→click)** |
| b | #184 | 04:07:35→04:08:07 (load1 0,84) | 04:10:52 (0,64) | 0,46 1,30 1,59 | 7,007 ms | **CÓ — 7,007 s** |
| c | #184 | 04:25:22→04:25:54 (load1 1,14) | 04:26:24 (0,92) | 0,71 1,70 2,16 | 2,211 ms | **CÓ — 2,211 s** |
| d | #184 | 04:31:02→04:31:34 (load1 0,77) | 04:32:04 (0,99) | 4,54 2,08 2,08 | 6,292 ms | **KHÔNG (loadPreClick 4,54 ≥ 1,2 — mất ở khoảng launch→click; tải vọt trong ~15 s giữa launch và click)** |

- Ghi chú về định dạng: `loadPreClick` trong JSON vốn là chuỗi 3 số "load1 load5 load15" từ trước — cổng N11b vẫn dùng **số đầu (load1) < 1,2**, như mọi đợt.
- a/d đều mất điểm ở khoảng launch→click (launch load1 0,76/0,99 nhưng click load1 1,56/4,54 — tải tăng vọt trong ~15–45 s giữa launch và click); b/c giữ được loadPreClick < 1,2 (0,46/0,71). Đợt này 2/4 pass thường ghi điểm (233: chỉ c; 232: chỉ c).
- Phân bố mới, n=37 (giây): 1,296 / 1,516 / 1,675 / 1,887 / 1,907 / 1,974 / 1,988 / 2,005 / 2,089 / 2,160 / 2,193 / **2,211 (c-234, mới)** / 2,219 / 2,277 / 2,288 / 2,380 / 2,473 / 2,475 / 2,588 / 2,592 / 2,610 / 2,640 / 2,851 / 3,107 / 3,286 / 3,287 / 3,576 / 3,795 / 4,001 / 4,519 / 4,561 / 4,621 / 4,693 / 6,688 / 6,734 / **7,007 (b-234, mới)** / 8,874.
- **Median 2,588 s — KHÔNG ĐỔI (giá trị thứ 19 trong dãy đã sắp).** Mean = 3,217 s. **ĐẠT (≤ 5 s): 33/37** (4 điểm > 5 s: 6,688 / 6,734 / 7,007 / 8,874).
- Thuộc 1 (click→loaded) / thuộc 2 (decode đầu) / phần dư (fetch+setup, xấp xỉ do poll 250 ms): b-234 (điểm mới — **ghi theo thuoc2 = decode đầu, theo tiền lệ 232/233**): thuoc2 7,007 ms; thuoc1 (click→loaded, chỉ chẩn đoán) 9,313 ms; khoảng lấy mẫu 228,5 ms; phần dư (fetch+setup) ~2,078 ms; c-234 (điểm mới): thuoc2 2,211 ms; thuoc1 2,988 ms; khoảng lấy mẫu 133,1 ms; phần dư ~644 ms; các pass không tính: long 3,513/2,767/206,0/~540; a 2,468/1,944/171,5/~353; d 8,486/6,292/282,2/~1,912; smoke 3,312/2,612/123,3/~577.
- **Ghi rõ cho T10 đối chiếu:** baseline n=35 (tổng 109,825 / mean 3,138 / median 2,588 / ĐẠT 32/35 — parent (l)-233, đã xác minh độc lập bằng python: sum 109,825, mean 3,138, median 2,588, ĐẠT 32/35) + b-234 7,007 s + c-234 2,211 s = n=37 (tổng 119,043 / mean 3,217 / median 2,588 / ĐẠT 33/37); median là giá trị thứ 19 trong dãy đã sắp (2,588 s); mean làm tròn từ 3,217,35 s. **final234.py dùng ĐÚNG baseline n=35 + pool 728 (xem F-234-P3-9).**

## §5. Sampler v2 — TẮT — early-rate 0/15 = 0,0%

- Watcher early-rate (long 0/9 + a 0/6 = 0/15 = 0,0% < ngưỡng 15%) quyết KHÔNG chạy sampler v2 lúc 04:03:44Z; không có file SAMPLER234-ON; b/c/d chạy không sampler. **TẮT đợt thứ 2 liên tiếp (233, 234 TẮT; 231, 232 BẬT).**
- Mẫu sampler: 0 mẫu (sampler TẮT cả đợt — không có mẫu nào cho decode chậm). Tổng decodeEnds đợt 234: 49 — con số này KHÔNG phải mẫu sampler (flush-pool234-out.txt ghi nhãn dễ gây nhầm; P4-234 §6 đã chỉ ra); 0 decode nào có mẫu sampler vì sampler TẮT cả đợt.
- Tương quan flush~sampler (n=0, chỉ b/c/d): không tính được (n=0) — **F-226-P3-7 ĐÃ ĐÓNG theo quyết (n)-233 của parent** — P3-234 không còn theo dõi tương quan flush~sampler (chỉ giữ early-rate làm công tắc sampler, như F-233-P3-12 đã nêu).
- decode chậm flush ≥ 6 s trong 234: 1 (ph1 1/33, mọi pha 1/49 — b first, flush 6,028 ms) — không có mẫu sampler cho decode chậm này vì sampler TẮT.
- **Chuỗi BẬT: BẬT 2 đợt (231, 232) rồi TẮT 2 đợt (233, 234) — chuỗi TẮT = 2.**

## §6. Drift — 74 cụm (233: 80), chẩn đoán-only

Số cụm từ dive script (S2) — P4-234 chưa công bố lúc P3 đóng (04:44Z), P3 ghi số S2 của mình để T10 đối chiếu khi P4 công bố. Thống kê |drift| trong bảng là thước THO của analyze234 (ghi rõ); thước S2 của dive ghi ở cuối mục.

| Pass | Cụm drift (S2) | Mẫu over-bar S2 (nOverBar) | Mẫu in-pass |
|---|---|---|---|
| long | 17 | 89 | 7,515 |
| a | 12 | 115 | 4,201 |
| b | 18 | 90 | 2,520 |
| c | 13 | 85 | 4,345 |
| d | 14 | 75 | 2,846 |
| **Tổng** | **74** | **454** | **21,427** |

- Cụm giảm từ 80 (233) xuống 74; over-bar giảm từ 614 xuống 454. a vẫn nhiều over-bar nhất (115). Drift chỉ chẩn đoán.
- Chi tiết THO (analyze234): long n=7,515 med=0,093 p90=0,296 max=0,730 (FROZEN 88, MOVING 1); a n=4,201 med=0,115 p90=0,289 max=0,744 (FROZEN 110, MOVING 5); b n=2,520 med=0,107 p90=0,348 max=0,885 (FROZEN 87, MOVING 5); c n=4,345 med=0,133 p90=0,322 max=0,763 (FROZEN 81, MOVING 4); d n=2,846 med=0,100 p90=0,333 max=0,996 (FROZEN 71, MOVING 7)
- **THO vs S2 (điều tra, không tự sửa số bên kia):** thước THO cho over-bar long 89, a 115, b 92, c 85, d 78 (tổng 459); thước S2: long 89, a 115, b 90, c 85, d 75 (tổng 454) — **chênh +5 (b +2, d +3; long/a/c khớp từng mẫu)** — rộng hơn 233 (chênh +1 CHỈ ở pass c). Phân tách FROZEN/MOVING theo THO ở trên; phân tách theo S2 (P4-234 §7 — xem §12): long 88/1, a 110/5, b 85/5, c 81/4, d 69/6 (tổng 454) — khớp THO ở long/a/c; b THO F 87 vs S2 F 85 (M đều 5), d THO F 71/M 7 vs S2 F 69/M 6 — đúng bằng chênh over-bar +2/+3. Bảng §6 trên dùng số S2 theo tiền lệ 228/229/230/231/232/233. Số THO ghi đầy đủ ở đây để đối chiếu.

## §7. Re-decode [270,300] — 4/5 nhanh hơn (a là ngoại lệ)

| Pass | Lần 1 (decode / flush) | Lần 2 (decode / flush) | Chênh tổng |
|---|---|---|---|
| long | 2,767 ms (demux 285 / feed 4 / FLUSH 2,304 / asm 173) | 1,615 ms (demux 215 / feed 3 / FLUSH 1,291 / asm 106) | **−1,152 ms** |
| a | 1,944 ms (demux 307 / feed 11 / FLUSH 1,506 / asm 116) | 2,085 ms (demux 397 / feed 3 / FLUSH 1,605 / asm 80) | **+141 ms (CHẬM HƠN — ngoại lệ)** |
| b | 7,007 ms (demux 712 / feed 69 / FLUSH 6,028 / asm 196) | 4,792 ms (demux 779 / feed 9 / FLUSH 3,890 / asm 114) | **−2,215 ms** |
| c | 2,211 ms (demux 309 / feed 7 / FLUSH 1,779 / asm 115) | 1,736 ms (demux 336 / feed 3 / FLUSH 1,299 / asm 98) | **−475 ms** |
| d | 6,292 ms (demux 827 / feed 73 / FLUSH 5,262 / asm 84) | 6,081 ms (demux 414 / feed 11 / FLUSH 4,624 / asm 97) | **−211 ms** |
| smoke | 2,612 ms (demux 392 / feed 5 / FLUSH 2,109 / asm 105) | 1,991 ms (demux 299 / feed 3 / FLUSH 1,509 / asm 180) | −621 ms (nhanh hơn — không tính vào 5 pass) |

- 4/5 pass thường lần 2 nhanh hơn (flush giảm là chủ yếu: −1,013/−2,138/−480/−638 ms); a lần 2 chậm hơn là ngoại lệ duy nhất (flush tăng +99 ms, demux tăng +90 ms, load1@end 1,56 → 0,93 — tải GIẢM mà vẫn chậm hơn, không giải thích bằng tải); cộng dồn 217–234: **65/90**.

## §8. Luật cờ DECODE — P3: TUÂN THỦ (tự kiểm — parent/T10 phán chính thức) (tự kiểm)

- Cờ `DECODE-MEASURING` dựng trước mỗi probe, gỡ ngay sau khi probe xong (6 cửa: smoke 03:44:18–03:47:16Z; long 03:47:16–03:52:23Z; a 03:59:40–04:03:35Z; b 04:10:52–04:15:06Z; c 04:26:24–04:30:17Z; d 04:32:04–04:36:15Z — smoke+long+a/b/c/d trên #184). `W1-ACTIVE` kiểm ở cả 3 đường (`repo-1/`, `hidden_files/`, `round234-t4/`) trước mọi bước nặng. Không còn marker DECODE-MEASURING sót sau khi đóng (kiểm lại lúc ghi .done/paths — xem §13).
- **Cửa W1 trong đợt (T4-234): 3 cửa W1 (attempt1/2/3 yên #101)** — xem §10. P3 không ghi/chạy probe nào trong cửa (lần ghi đầu của P3 là setup round234-p3 lúc 03:40:11Z, SAU khi W1c gỡ 03:39:54Z; pipeline bắt đầu 03:41:29Z sau kiểm gate sạch).
- **Cửa DECODE đợt này (theo marker của chính P3, 6 cửa):** smoke 03:44:18–03:47:16Z; long 03:47:16–03:52:23Z; a 03:59:40–04:03:35Z; b 04:10:52–04:15:06Z; c 04:26:24–04:30:17Z; d 04:32:04–04:36:15Z. Giữa smoke và long có thể có khe dưới 1 s lúc 03:47:16Z (smoke rm + long touch cùng giây) — P3 ghi nhận cửa là liên tục theo quan sát (khớp cách ghi của T4-234 §7.3).
- **Các lần ghi của luồng khác RƠI VÀO cửa DECODE của P3 (ghi nhận sự kiện, P3 KHÔNG phán vi phạm — parent/T10 phán):** Quét đĩa (python, repo-1 + hidden_files, loại trừ thư mục round234-p3 của chính P3) tìm thấy **291 lần ghi của luồng khác RƠI VÀO cửa DECODE của P3**:
  - (1) cửa smoke: **6 file** — `round234-t4/distinct-seq-ledger-212-proposed-att2.json` 03:44:42.445Z, `round234-t4/build-median-chain-234.py` 03:44:42.650Z, `round234-t4/scan-windows-234.py` 03:44:42.651Z, `round234-t4/scan-windows-234-outer.py` 03:44:42.652Z, `round234-t4/distinct-seq-ledger-234-proposed.json` 03:44:54.466Z (5 file của T4-234 — **T4 TỰ BÁO F-234-T4-10, đề xuất parent phán VI PHẠM**; P3 xác minh độc lập bằng quét đĩa: đúng 5 file, khớp từng mtime) + `round234-p2/pan234b-overlap-results.json` **03:44:53.939Z** (P2-234 — thuộc **F-234-P2-2 TỰ BÁO**: DECODE #1 mở giữa pan-b, chạy lại sạch 03:53–03:54Z, số chồng lấn KHÔNG tính vào verdict; P2 đã báo sự kiện, P3 ghi nhận file cụ thể).
  - (2) cửa long: **SẠCH (0 file luồng khác)**.
  - (3) cửa a: **SẠCH (0 file luồng khác)**.
  - (4) cửa b: **60 file** — P1-234 ~50 file đo solo (s-soloA..G spec/json + out/*.mp4/*.wav + solo4/5/6/7-234-results.json, 04:10:52–04:13:02Z) + T8-234 ~10 file (m4-scratch/*.png, m4-run.log, smoke/run-webkit-85m4.log, n2-hb128-scratch/dev-url.txt + n2-webkit-p1/p2/p3.png, 04:11:15–04:14:33Z). **P1 KHÔNG báo các file này trong §7 của mình** (P1 tự ghi "0 vi phạm W1/DECODE mới"; gate log của P1 ghi DECODE mở 04:13:11 — SAI giờ mở thật 04:10:52Z, tức 2m19s sau khi marker của P3 đã dựng; các lần đo solo chạy 04:10:52–04:13:02Z, TRƯỚC lần kiểm gate 04:13:11 của P1). T8-234 ĐÃ TỰ BÁO F-234-T8-1 trong LIMITS T8 (nộp ~04:49Z, sau khi P3 viết bản đầu) — khớp quét đĩa của P3.
  - (5) cửa c: **1 file** — `docs/PHASE9_ROUND234_P1_LIMITS.md` **04:29:38.847Z** (P1-234 — **P1 KHÔNG báo file này trong §7 của mình**, tự ghi "0 vi phạm"; cùng mẫu F-233-P2-2).
  - (6) cửa d: **224 file** — T8-234 O8 (~220 file: o8-webkit/o8-chromium report/log/png + toàn bộ chrome-userdata profile — browser tự ghi khi chạy, 04:33:16–04:35:50Z) + T9-234 `b2-spikes.log` **04:34:27Z** (append log đo đứng — diện miễn trừ measurement đứng theo (p)-204..208, tiền lệ 233: T9 `b2-spikes.log` KHÔNG vi phạm) + `hidden_files/vite-lock-v2.log` + `vite.lock.queue/cooldown-t8-round234` + `round234-t8/o8-lock.log` + `round234-t8/o8-234t8.log` (04:35:50Z). T8-234 ĐÃ TỰ BÁO F-234-T8-2 trong LIMITS T8 (nộp ~04:49Z, sau khi P3 viết bản đầu) — khớp quét đĩa của P3.
  - Ngoài cửa: bundle dist không ghi lại trong đợt (md5 giữ 15532c1a).
- **Tuân thủ quy tắc mới (i)-230 + bài học F-232-P3-1:** pipeline-234 kiểm W1 trước MỌI bước (tsc → suite → smoke → driver — hàm `wait_w1` trong run-pipeline234.sh, chờ tối đa 600 s + 10 s, DỪNG bước nếu W1 vẫn mở thay vì ghi trong cửa); trước khi ghi .done/paths, P3 kiểm lại marker ngay trước lúc ghi (xem §13). Mọi lần ghi của P3 trong đợt (LIMITS, scripts, logs, JSON probe) đều sau kiểm gate 5 đường (W1 3 đường + DECODE 2 đường); lần ghi duy nhất của P3 trong cửa DECODE là chính các probe đo (JSON + log probe — được phép, đó là mục đích của cờ). P3-234 KHÔNG tự viết §10 khẳng định tuyệt đối khi chưa quét đĩa — mọi khẳng định về cửa trong LIMITS này đều có nguồn quét/ghi rõ (xem §10 + §12).

## §9. Boot — tsc/suite/smoke/long/a/b/c/d trên #184 (không reboot giữa đợt)

- **#184 (MỚI — P3 xác minh trực tiếp):** btime 1796439335 (02:55:35Z 05/12/2026), boot_id `e0c65b44-bbbb-402a-bce2-096e986f1bce` (xác minh qua /proc/stat + boot_id + uptime 32 phút lúc mở). Toàn bộ tsc/suite/smoke/long/a/b/c/d của P3 (03:41–04:36:15Z) chạy trên boot này; các JSON ghi `boot.btime=1796439335`, `bootId=e0c65b44`. **#184 ĐÃ XÁC NHẬN bởi T01-234 (survey — xem LIMITS T01-234)**; POSTBOOT #184 thuộc T56-234 (đã nộp LIMITS lúc P3 đóng).
- **Không reboot trong đợt 234** (T4-234 §F-234-T4-6 khớp; P2-234 cũng ghi "Boot #184 suốt đợt, KHÔNG reboot"). Lần đầu tiên kể từ đợt 229 không có reboot giữa đợt.
- **POSTBOOT #183/#184** — T56-234 phụ trách (không phải P3). REDO — F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design theo quyết (f)-233; coordinator-spawn-sau-reboot là cơ chế REDO chính thức.
- ENOSPC boot #184 FINAL + (m) #184 thô — T2-234/T7-234 phụ trách (không phải P3). (m) #181 thô 61,357 ms (1 leg) → T2-234 FINAL #181; (m) #183 thô 50,191/50,269/50,300 ms → T2-234 FINAL #183 (theo (m)-233).

## §10. W1 — 3 cửa W1 (T4-234 attempt1/2/3 yên #101) — P3 KHÔNG ghi/chạy trong cửa

- W1a attempt1: mở 03:28:29Z, đóng 03:31:11Z (~2m42s), T4-234 yên #101 attempt1 (exit 2, 14/20 pass, wedged) — **KHÔNG ĐẠT** (không lượt hợp lệ). W1b attempt2: mở ~03:31:34Z, đóng ~03:35:0xZ (exit 3, 2/20 pass, wedged). W1c attempt3: mở 03:35:36Z, đóng 03:39:54Z (exit 3, 3/20 pass, wedged; poller thoát hết ngân sách). **Cả 3 attempt đều wedged — yên #101: 0/1 KHÔNG ĐẠT** (theo T4-234 LIMITS §1/F-234-T4-1). Trong các cửa, P3 chưa mở pipeline (setup lần đầu 03:40:11Z, sau khi W1c gỡ 03:39:54Z; pipeline bắt đầu 03:41:29Z sau kiểm gate sạch).
- **Các lần ghi của luồng khác TRONG cửa W1** (quét `python` mtime, repo-1 + hidden_files, loại trừ round234-p3 của chính P3 — P3 chưa có file nào trong các cửa này):
  - W1a (03:28:29–03:31:11Z): **13 file** — 11 file của chính T4 (setup attempt1 + log/vite/marker/ps/dpkg/apt + file kết thúc attempt1 03:31:07–03:31:08Z) + **2 file của T9-234: `round234-t9/t9-234-pin183.py` 03:28:54.787Z + `round234-t9/t9-234-pin183.out` 03:28:55.054Z** — khớp F-234-T4-9 (T4 liệt kê là ứng viên W1). P2-234 F-234-P2-1 (ghi setup trong W1 #1) đã xóa + tạo lại sạch — quét của P3 KHÔNG còn thấy file P2 nào có mtime trong W1a (khớp lời P2).
  - W1b (~03:31:34–~03:35:0xZ): **11 file — TẤT CẢ của chính T4** (analyzer attempt1 + setup attempt2). 0 file luồng khác.
  - W1c (03:35:36–03:39:54Z): **28 file — TẤT CẢ của chính T4** (analyzer attempt2 + setup attempt3 + file kết thúc attempt3 03:39:45–03:39:53Z) + `hidden_files/vite.lock.queue/cooldown-t4` 03:39:52.877Z (file khóa vite của T4). 0 file luồng khác.
  - Ghi nhận sự kiện, P3 KHÔNG phán ảnh hưởng tới yên (T4/parent phán). **P3 không có file nào bị sửa trong mọi cửa W1** (lần ghi đầu của P3: setup round234-p3 03:40:11Z — sau W1c 03:39:54Z, đã kiểm gate sạch trước khi ghi).
- **Trạng thái cuối (xác nhận 04:45Z):** không còn marker W1-ACTIVE nào (kiểm 3 đường lúc 04:45:48Z); không còn marker DECODE-MEASURING sót (kiểm lúc 04:45:48Z). Yên #101: chờ parent phán (T4-234 LIMITS đã nộp).
- **Tự kiểm W1 của P3 (khắc phục F-232-P3-1):** P3 quét đĩa trước khi viết mục này — quét đĩa trước khi viết mục này (python, repo-1 + hidden_files): 0 file của P3 bị sửa trong mọi cửa W1 (03:28:29–03:31:11Z, ~03:31:34–~03:35:0xZ, 03:35:36–03:39:54Z); 2 file luồng khác bị sửa trong cửa W1a (T9 pin183.py/.out — F-234-T4-9); 291 file luồng khác bị sửa trong cửa DECODE của P3 (liệt kê ở §8); bundle dist không ghi lại trong đợt. Mọi lần ghi của P3 trong đợt đều sau kiểm gate 5 đường (ghi chú trong log từng bước).

## §11. Quan sát

- **playFalse @270,5 — KHÔNG TÁI DIỄN LẦN THỨ 4 (chuỗi 3 đợt 231–233 ĐỨT):** 0 hit ở cả hai pha, cả 6 pass (smoke/long/a/b/c/d, ph1 0 + ph2 0). Tổng dừng ở 7 hit/3 đợt (231: 2; 232: 2; 233: 3). Pattern 3 đợt liên tiếp đã đứt — playFalse @270,5 không phải hành vi tất định mỗi đợt; lần đầu tiên kể từ 230 không có hit nào trong một đợt (230: 0 hit; 231–233: 2/2/3 hit). Cần theo dõi ở 235 xem đây là đứt hẳn hay chỉ một đợt lặng.
- **RMS=0 (A) = 0 — CHUỖI SẠCH ĐỢT THỨ 2 LIÊN TIẾP:** 0 mẫu RMS=0 (A) sau tiếng đầu ở cả 6 pass (smoke/long/a/b/c/d); (B) chuỗi ≥3 = 0 ở cả 6 pass; rms<0,1 sau tiếng đầu = 0 ở cả 6 pass. Chuỗi sạch 2 đợt (233–234) sau khi đứt ở 232 (2 mẫu ở pass d). Nợ (1)-224 vẫn theo dõi, chưa đóng (cần thêm đợt sạch).
- **Decode chậm (1/33 pha 1, 1/49 mọi pha):** Chỉ 1 flush ≥ 6 s trong cả 49 decode của đợt — b first, flush 6,028 ms (decode 7,007 ms, load1@end 0,39 — tải THẤP lúc decode xong nhưng flush vẫn chậm; tải vọt lên 8,74 sau đó trong pass b). Flush lớn thứ hai: b rebuild#3 5,987 ms (decode 7,182 ms); thứ ba: d first 5,262 ms (decode 6,292 ms). Pool: flush lần đầu med 2,607 ms, rebuild med 3,473 ms, tất cả ph1 med 3,258 ms; Pearson flush~load1mean r=+0,251, flush~cpumean r=+0,367 (n=1,129).
- **N11b +2 điểm (b-234 7,007 s + c-234 2,211 s):** b là điểm KHÔNG ĐẠT thứ 4 trong phân bố (sau 6,688/6,734/8,874) — decode đầu chậm nhất kể từ 8,874 s (đợt 209); c là điểm giữa phân bố (vị trí 12/37), vẫn ĐẠT. Median KHÔNG ĐỔI 2,588 s, mean 3,138→3,217 s, ĐẠT 33/37. a/d mất điểm ở khoảng launch→click (xem §4) — đợt thứ 2 liên tiếp chỉ 2/4 pass thường ghi điểm trở xuống (233: 1/4; 234: 2/4); khoảng launch→click vẫn là điểm yếu của quy trình đo, không phải của N11b.
- **Re-decode 4/5 nhanh hơn:** long −1,152; b −2,215; c −475; d −211 ms — flush giảm là chủ yếu. a là ngoại lệ duy nhất: lần 2 chậm hơn +141 ms (flush tăng +99 ms, demux tăng +90 ms, tải GIẢM 1,56 → 0,93 — không giải thích bằng tải). Smoke lần 2 nhanh hơn −621 ms (không tính vào 5 pass). Cộng dồn 65/90.
- **R2-gốc giữ 26/728, 0 trượt mới:** R2-gốc (A) giữ 26/728 trượt, không thêm trượt nào trong 234 (28 rebuild mới đều đủ với preload R2-gốc). Biên nhỏ nhất khi ĐỦ của A vẫn 0,028 s (231-long #1).
- **J15 biên 0,318 s KHÔNG ĐỔI:** J15 0/728, biên 0,318 s không đổi từ 232; J12 2/728 (các trượt cũ 224-a #1 và 226-c #7). 234 thêm 7 trường hợp J15 > 15 s (a #5; b #1–#4; d #1) và 10 trường hợp J12 > 12 s; số trường hợp phân biệt thật giữ 5 (J15) / 16 (J12) — J15 vẫn chưa có trường hợp phân biệt thật mới kể từ đợt 219.
- **Sampler TẮT — 0 mẫu mới:** Early-rate 0/15 = 0,0% (long 0/9 + a 0/6) nên sampler v2 TẮT cả đợt; 0 mẫu sampler cho decode chậm (decode chậm duy nhất b first 6,028 ms không có mẫu). Chuỗi TẮT = 2 đợt (233, 234). F-226-P3-7 ĐÃ ĐÓNG — không còn theo dõi tương quan flush~sampler.
- **H3 (offline, thử nghiệm đã đóng):** Thử nghiệm ĐÃ ĐÓNG (quyết (i)-232); live GIỮ J15. Offline đợt 234: H3 0/728 trượt, TB preload 15,81 s, nâng preload thật 243/728 (33,4%) — không đổi so với 233; H2 0/728, TB 17,72 s, nâng 411/728 (56,5%).
- **Không reboot giữa đợt — bài học vận hành:** lần đầu tiên kể từ 229 không cần resume sau reboot; pipeline chạy thẳng 03:41:29–04:36:15Z, 6/6 pass OK att1, 0 abortedW1. Thời gian chờ tải (poll load cho a/b/c/d) vẫn là phần tốn thời gian nhất (~35 phút tổng cộng: a chờ ~7 phút, b chờ ~7 phút, c chờ ~11 phút, d chờ ~1 phút).
- **Drift 74 cụm (giảm từ 80):** 74 cụm S2 (long 17, a 12, b 18, c 13, d 14), over-bar 454 (long 89, a 115, b 90, c 85, d 75), in-pass 21,427 mẫu — giảm so với 233 (80 cụm, 614 over-bar). THO–S2 chênh +5 (b +2, d +3) — rộng hơn 233 (chênh +1 chỉ ở pass c). Drift chỉ chẩn đoán.
- **Demux > 900 ms: 2 lần mới (b rebuild 974 ms, d redecode 1,174 ms) → pool 40 lần** (233: 38, không đổi — 234 thêm 2).
- **J live 28/28, 0 trượt:** 28 rebuild ph1, 0 trượt; decode chậm nhất đợt b rebuild#3 7,182 ms (biên hẹp nhất 9,073 s, vẫn an toàn với preload 15 s). playOk ph1 1,509; playClamped ph1 25 (5 pass thường: 19).

## §12. Findings + đối chiếu P4-234 + bàn giao T10

- **F-234-P3-1:** playFalse @270,5 KHÔNG TÁI DIỄN lần thứ 4 — 0 hit cả hai pha, cả 6 pass (smoke/long/a/b/c/d). Chuỗi 3 đợt liên tiếp (231, 232, 233 — tổng 7 hit) ĐỨT ở 234. Lần đầu tiên kể từ 230 một đợt có 0 hit. Theo dõi ở 235: đứt hẳn hay chỉ một đợt lặng.
- **F-234-P3-2:** N11b +2 điểm (b-234 7,007 s + c-234 2,211 s): n 35→37, median 2,588 s KHÔNG ĐỔI, mean 3,138→3,217 s, ĐẠT 33/37. b 7,007 s là điểm KHÔNG ĐẠT thứ 4 trong phân bố (decode đầu chậm nhất kể từ 8,874 s đợt 209; flush 6,028 ms — decode chậm duy nhất của đợt; load1@end chỉ 0,39 nhưng flush vẫn chậm — không giải thích bằng tải tức thời). a/d mất điểm ở khoảng launch→click.
- **F-234-P3-3:** Flush chậm trở lại 1/33 pha 1, 1/49 mọi pha (b first 6,028 ms) sau đợt sạch hoàn toàn 233 (0/33, 0/49). Sampler TẮT nên không có mẫu sampler cho decode chậm này; F-226-P3-7 ĐÃ ĐÓNG nên P3 không điều tra tương quan flush~sampler nữa.
- **F-234-P3-4:** Re-decode 4/5 nhanh hơn (cộng dồn 65/90); a là ngoại lệ duy nhất (+141 ms, tải giảm mà vẫn chậm hơn — không giải thích bằng tải).
- **F-234-P3-5:** J live 28/28, 0 trượt; J15 0/728, biên 0,318 s không đổi; R2-gốc giữ 26/728, 0 trượt mới; D12 2/728, 0 trượt mới. Live preload 15 s vẫn đủ cho mọi decode đợt này (decode chậm nhất 7,182 ms, biên hẹp nhất 9,073 s).
- **F-234-P3-6:** Drift 74 cụm (giảm từ 80), over-bar 454 (giảm từ 614). THO–S2 chênh +5 (b +2, d +3) — rộng hơn 233 (chênh +1 chỉ ở pass c). Chẩn đoán-only; P4 đối chiếu phân tách FROZEN/MOVING khi nộp.
- **F-234-P3-7:** Quét đĩa tìm thấy 291 file luồng khác trong cửa DECODE của P3 (smoke 6, long 0, a 0, b 60, c 1, d 224 — xem §8): T4 tự báo F-234-T4-10 (5 file, P3 xác minh độc lập khớp từng mtime); P2 thuộc F-234-P2-2 (tự báo); **P1 KHÔNG báo** (~50 file solo trong cửa b + LIMITS trong cửa c — P1 tự ghi "0 vi phạm" nhưng gate log của P1 ghi sai giờ DECODE mở 04:13:11 thay vì 04:10:52Z); T8 ĐÃ TỰ BÁO F-234-T8-1 + F-234-T8-2 trong LIMITS T8 (nộp ~04:49Z, sau khi P3 viết bản đầu) — khớp quét đĩa của P3; T9 `b2-spikes.log` trong cửa d thuộc diện miễn trừ measurement đứng (tiền lệ 233). P3 chỉ ghi nhận sự kiện, KHÔNG phán vi phạm — parent/T10 phán từng file/nhóm.
- **F-234-P3-8:** Yên #101 0/1 KHÔNG ĐẠT (T4-234: 3 attempt wedged, exit 2/3/3). P3 tuân thủ bài học F-232-P3-1: pipeline kiểm W1 trước mọi bước; setup lần đầu 03:40:11Z sau khi W1c gỡ 03:39:54Z; quét đĩa xác nhận 0 file P3 bị sửa trong mọi cửa W1. Trong cửa W1a có 2 file luồng khác (T9 pin183.py/.out — F-234-T4-9); W1b/W1c chỉ có file của chính T4.
- **F-234-P3-9 (lỗi script — ĐÃ SỬA Ở 234, bài học cho đời sau):** (1) `final234.py` dùng ĐÚNG baseline n=35 + pool range(208, 235) = 728 rebuild — sửa bug F-233-P4-9 (final233 dùng baseline n=33 thiếu c-232 4,001 s + range(208, 233) thiếu đợt 233 → pool 672). (2) `sed 233→234` khi sao script đã nuốt mất đợt 233 ở 2 script dùng danh sách tường minh: `r2p234.py` (dòng glob round233 bị thay bằng round234 → pool 700 sai; đã bổ sung lại dòng round233, chạy lại → pool đúng 728) và `flush-pool234.py` (tuple thiếu 233 → 120 file sai; đã bổ sung 233, chạy lại → pool đúng 125 file). Bài học: khi sao script sang đợt mới bằng sed, kiểm lại MỌI danh sách tường minh theo đợt (glob/range/tuple) bằng đếm pool trước khi tin số.
- **F-234-P3-10:** T4 gate-check sai lúc 03:44:42Z (`ls <4 marker> 2>&1 | head -2` che dòng DECODE) + distinct-seq không abort khi marker hiện — T4 tự báo đầy đủ (F-234-T4-10); P3 xác minh độc lập bằng quét đĩa: đúng 5 file T4 + 1 file P2 trong cửa smoke. Bài học T4 đã ghi (không dùng `head` khi kiểm marker; kiểm gate phải gắn abort) — P3 ghi nhận, áp dụng cho chính mình: mọi kiểm gate của P3 dùng `[ -e ]` từng marker riêng (không `ls|head`).

### Đối chiếu P4-234 — ĐÃ ĐỐI CHIẾU (P4 nộp sau khi P3 viết bản đầu; P3 đọc LIMITS P4 lúc 04:51Z, trước hạn cờ 05:00Z)

P4-234 nộp LIMITS (50.340 B) lúc ~04:49Z, sau khi P3 viết bản đầu của LIMITS này (04:47Z). P3 đối chiếu trực tiếp với LIMITS P4 và **KHỚP TỪNG SỐ**: N11b n=37/median 2,588/mean 3,217/ĐẠT 33/37 (+2: b 7,007 + c 2,211; P4 xác nhận "F-233-P4-9 ĐÃ ĐƯỢC SỬA — P3 dùng baseline n=35 + pool 728 đúng"); playFalse 0 hit cả hai pha; RMS=0 (A) 0; flush chậm 1/33 ph1, 1/49 mọi pha; sampler TẮT (early-rate 0/15); re-decode 4/5 (long −1,152, a +141, b −2,215, c −475, d −211; smoke −621; cộng dồn 65/90); J15 pool 728 (0 trượt, biên 0,318 s; D 2/728; J15>15 s 322/5; J12>12 s 398/16; >2× 48, +1 mới a #4 2,62×); drift S2 74 cụm / 454 over-bar (long 89, a 115, b 90, c 85, d 75; phân tách S2 long 88/1, a 110/5, b 85/5, c 81/4, d 69/6); playClamped ph1 25 (long 4, a 6, b 1, c 6, d 2, smoke 6); J live 28/28; decode đầu long 2,767, a 1,944, b 7,007, c 2,211, d 6,292 ms. P4 còn xác nhận: analyze log P3 vs P4 diff EMPTY; live = J15 lần 5.

**Hai điểm P4 nêu (không đổi verdict):** (1) **F-234-P4-10:** final234.py "tiếng đầu" dùng ngưỡng rms > 0 (long 154, b 235, c 159) vs analyze rms > 0,1 (long 156, b 236, c 160) — lệch −2/−1/−1; RMS=0 (A) = 0 không đổi cả hai cách. P3 ĐÃ SỬA final234.py sang ngưỡng rms > 0,1 và chạy lại lúc 04:51Z (tiếng đầu nay long 156, b 236, c 160 — khớp analyze; mọi số khác không đổi). Lỗi cùng họ F-232-P4-11 tái diễn ở final — bài học cho 235: kiểm ngưỡng tiếng đầu trong final trước khi tin số. (2) **PFR lũy kế khác quy ước đếm:** P3 0/189 (+6/đợt, kể cả smoke) vs P4 0/176 (0/177 kể cả smoke; 171 sau 233 + 5) — cùng kết luận 0, chỉ khác cách đếm lũy kế; T10/parent thống nhất quy ước đứng (P3 giữ +6/đợt như 233).

**T8-234 cũng đã nộp** (39.591 B) sau khi P3 viết bản đầu: T8 TỰ BÁO F-234-T8-1 (harness webkit 85m4 + 86n2-hb128 ghi log trong cửa DECODE b của P3, 04:10:52–04:15:06Z) và F-234-T8-2 (O8 ghi log + report JSON trong cửa DECODE d, 04:32:04–04:36:15Z) — khớp quét đĩa của P3 ở §8; parent/T10 phán. T8 harness 6/6, O8 21/21 ×3.

- **Drift pass b/d — THO–S2 chênh +5 (ghi nhận, chẩn đoán-only):** tổng over-bar S2 khớp giữa hai thước ở long/a/c (89/115/85); b THO 92 vs S2 90 (+2), d THO 78 vs S2 75 (+3). P3 giữ số của mình, không tự sửa số P4; T10/parent phán có cần thống nhất quy tắc hay không.

### Cho T10/parent

(i) **Số đếm P3 đợt 234 để T10 cộng dồn:** J live 28/28 (0 trượt); J15 0/728 (biên 0,318 s); D12 2/728; H3 0/728 (nâng 243/728); H2 0/728 (nâng 411/728); N11b n=37 (median 2,588 s, mean 3,217 s, ĐẠT 33/37); sampler TẮT (0 mẫu); flush chậm 1/33 ph1, 1/49 mọi pha; RMS=0 (A) 0; PFR 0/189; playFalse ph1 0, ph2 0; drift 74 cụm / 454 over-bar; re-decode 4/5 (cộng dồn 65/90); tsc 0 lỗi / suite 139/139 PASS; smoke PASS; 6/6 pass OK att1, 0 abortedW1; J15>15 s: 322 (5 phân biệt thật); J12>12 s: 398 (16 phân biệt thật); demux>900 ms: 40 (2 mới); boot #184 suốt đợt, không reboot.
(ii) **(q) theo (q)-233:** T10-234 trước 5 → sau 6; điều phối-234 = 7; parent-234 trước 7 → sau 8.
(iii) **Nợ chuyển 235:** P3/P4 N11b (baseline n=37); N2a lần 39; playFalse theo dõi (đứt ở 234 — xem 235 có tái diễn không); RMS=0 (A) theo dõi (nợ (1)-224; chuỗi sạch 2 đợt); H3 đã đóng (không trial); THO–S2 chênh (F-234-P3-6); P4-234 đối chiếu XONG (khớp từng số — xem §12); F-234-T4-10 + các ứng viên DECODE/W1 đợt 234 chờ parent phán (§8/§10).

## §13. Stage (không push) — 3 file text, liệt kê trong `phase9-round234-p3.txt` (NUL-delimited, gồm cả `.done`)

Xác minh stage theo bài học (k)-229: chạy `md5sum` TRÊN ĐƯỜNG repo-1 sau khi ghi + ghi mtime bản repo-1 vào bảng dưới (không đếm file chỉ tồn tại trong hidden_files). **Kiểm gate trước khi ghi .done/paths (quy tắc mới (i)-230):** kiểm lại cả 5 đường marker ngay trước lúc ghi — xem ghi chú cuối mục.

| File (đường repo-1 tương đối) | Size | md5 (đo trên đường repo-1) | mtime bản repo-1 |
|---|---|---|---|
| `docs/PHASE9_ROUND234_P3_LIMITS.md` (file này) | — | — (xem ghi chú) | — (xem ghi chú) |
| `docs/PHASE9_ROUND234_P3_LIMITS.md.done` (0 B) | 0 B | `d41d8cd9` (md5 của file rỗng) | tạo cùng lúc stage |
| `benchmarks/reverse234/audio-probe-234.mjs` (mới — bản sao probe 233, đổi 233→234) | — | — (xem ghi chú) | — (xem ghi chú) |

- Ghi chú: md5/size/mtime cuối của chính LIMITS này và của probe do T10/parent xác minh từ đĩa (không tự ghi md5 của chính mình trong file — tự tham chiếu).
- **KHÔNG PUSH.** Batch chờ user push từ main chat.
- `run-pipeline234.sh` + các script phân tích chỉ sống trong `hidden_files/round234-p3/`, KHÔNG stage vào repo-1 (công cụ vận hành của P3, không phải giao phẩm) — trừ probe `audio-probe-234.mjs` đã stage như mọi đợt.
- Dọn dẹp: 6 Chrome profile đợt 234 (`~/workspace/tmp-round234-p3-profiles/`) sẽ xóa sau khi driver xong — ghi số byte ở đây sau khi dọn (xem ghi chú cuối mục; 233: 433.347.958 B).
