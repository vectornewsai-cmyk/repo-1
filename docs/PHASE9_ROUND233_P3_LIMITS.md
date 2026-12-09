# P3 đợt 233 — DECODE: J live + J15 offline + N11b + sampler v2 + playFalse @270,5 THEO DÕI LẦN 3 + REBOOT #182→#183 GIỮA ĐỢT

- **Đợt:** 233 — Editing Core, Audio Mixer, đợt thứ 43 theo hướng mới (user 25/11/2026).
- **Mở:** cron 06:35 +07 05/12/2026 (23:35:51Z 04/12, run c2d2b185). **P3 mở ~00:33Z; đóng P3 ~02:10Z 05/12/2026** (hạn cứng 02:35:51Z; hạn cờ ~02:00Z).
- **NGUỒN QUYẾT ĐỢT 232 (parent §14.2-232 — ĐỌC TRỰC TIẾP trong aggregate-232, 106.944 B / `0e06abba`, §14.2 dòng 1236–1276):** verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG; **đợt sạch thứ 24** (tổng điền sẵn GIỮ 32; số lần viết lại sau khi đóng GIỮ 7); **chuỗi khớp mới = 4** (T10-232 = 2, điều phối-232 = 3, parent-232 = 4; neo 233: T10 4→5, điều phối 6, parent 6→7); DECODE **16 → 19** (F-232-T5-1, F-232-T9-1, lần ghi aggregate-231 09:17:33Z của parent — parent TỰ PHÁN VI PHẠM; F-232-P2-1 + F-232-T2-1 KHÔNG vi phạm); W1 **1 → 0 (ĐỨT)** (F-232-T8-1, F-232-T5-2, **F-232-P3-1**, F-232-T2-2 VI PHẠM; F-232-P1-1 + F-232-P4-9 KHÔNG vi phạm); **F-232-P3-1 VI PHẠM (parent gán số — 17 file log suite trong W1a + tsc chồng 11 s đầu W1a; P3 KHÔNG tự báo; §10 của P3 'KHÔNG ghi file nào trong cửa' bị đĩa mâu thuẫn — T4 + T9 độc lập xác minh)**; (b) E21 ĐẠT (duck-theo-ngưỡng 3 điểm: −25: 0,51/0,52; −31: 2,93/2,94; −37: 5,59/5,56 dB); N11b n=34, median 2,532 s (ĐỔI, chuỗi 5), ĐẠT 31/34; sampler v2 BẬT đợt thứ 2 liên tiếp (early-rate 23,5%); **playFalse TÁI DIỄN đợt thứ 2 liên tiếp tại ph 270,5333** (long pha 1 + smoke pha 2); **RMS=0 (A) = 2 mẫu ở pass d — chuỗi sạch 3 đợt (229–231) ĐỨT**; R2-origin +2 miss (A 24→26, E 21→23); J15 0/672, biên 0,318 s KHÔNG ĐỔI; H3 thử nghiệm ĐÃ ĐÓNG, live GIỮ J15; (d) (m) FINAL #179 = 1 (n 89/104); FINAL #180 ENOSPC = UNDETERMINED (chuỗi 83 → 84); pin #179/#180 KHÔNG GHIM; replay #179 = REPAIR (KHÔNG HOÀN CHỈNH), chuỗi repair 10 → 11; fold #17; E-247 VẪN ĐÓNG; (f) **REDO LIVE TEST THẤT BẠI LẦN 3 (09:43:00Z) VÀ LẦN 4 (23:39:56Z)**; POSTBOOT #181/#182 CHƯA CÓ; marker GIỮ 119; (s) nợ 233: P3/P4 N11b (n=34), N2a lần 37, playFalse @270,53 theo dõi (lần thứ 3 liên tiếp?), RMS=0 (A) theo dõi (nợ (1)-224 ĐÃ MỞ LẠI), drift THO–S2 (F-232-P3-9), **quyết F-226-P3-7**.
- **GAP:** lúc mở GAP = 1.617.708 B / `3a154e50` (2.972 dòng, §160). §161 của T01-233 đã append lúc 00:44Z 05/12 (T01-233): GAP nay 1.629.562 B / `e98f8beb`, §161 ở dòng 2974, 2.985 dòng.
- **REBOOT #182 → #183 GIỮA ĐỢT (~00:48:35Z — sự kiện lớn nhất đợt này đối với P3):** btime **1796431715** = 00:48:35Z (theo /proc/stat; P3 xác minh trực tiếp qua boot_id `c934e821-b76d-421a-9fab-a08bc5fcca43` + journal first entry 00:48:51Z + `who -b`). **#182 sống 23:39:56Z → ~00:48:35Z ≈ 4.120 s**, chết trong lúc P3 đang chạy pass long (probe chết lúc đang ghi, KHÔNG có JSON long). Driver gốc (run-pipeline233.sh) + watcher early-rate CHẾT theo reboot. **Không mất dữ liệu đã xong:** tsc/suite/smoke đã xong trên #182 (smoke JSON còn nguyên, 3.919 records, boot bcc1b226, abortedW1 False); P3 RESUME bằng `run-resume233b.sh` (00:59:09Z) — chạy LẠI long + a/b/c/d trên #183, KHÔNG chạy lại smoke (khác 232: long 232 đã xong trên #180 nên resume-232 chỉ chạy a/b/c/d; long 233 CHƯA xong nên resume-233b chạy lại long). Marker DECODE-MEASURING sót sau reboot (mtime 00:48:44Z, của probe long đã chết) đã được P3 gỡ sau khi kiểm 3 đường W1 vắng (00:59Z) — dọn marker sót của chính mình, không phải ghi đo. **#183 ĐÃ XÁC NHẬN bởi T01-233 (survey 12/12, 01:01–01:02Z 05/12 — btime 1796431715, boot_id `c934e821…`, journal first 00:48:51Z); POSTBOOT #183 vẫn CHƯA CÓ (nợ T56-233).** T01-233 cũng survey #182 12/12 lúc còn sống (00:40–00:43Z) và append GAP §161 (xem dòng GAP).
- **DỊ THƯỜNG ĐỒNG HỒ/BOOT (T01-233 ĐÃ XÁC MINH PHẦN LỚN — xem F-233-P3-11):** driver-233.log ghi "00:48:44 driver-233 bat dau, boot bcc1b226" (boot #182) — 9 s SAU btime #183 (00:48:35Z theo /proc/stat). Một tiến trình khởi động sau reboot không thể đọc được boot_id #182. T01-233 xác minh: đồng hồ #182 chính xác lúc 00:40:07Z (/proc/uptime khớp wall +0,08 s) nên giả thuyết #182 chạy nhanh yếu đi; giả thuyết khả dĩ nhất nay là đồng hồ #183 khởi động chậm ~1 phút so với giờ thật rồi NTP hiệu chỉnh sau (btime ghi theo đồng hồ lúc boot) — giờ reboot thật ước ~00:49:35Z, sai số ~1 phút; T4-233 poller khởi động lại 00:50:44Z trên #183 (boot 00:48:35Z) corroborates btime. P3 ghi cả hai mốc, KHÔNG tự kết luận giờ chính xác; T01-233/T7-233 xác minh thêm qua mốc ngoài VM (giờ cron/host). Các mốc giờ trong LIMITS này là giờ wall như log ghi (trừ btime #183 lấy từ /proc/stat).
- **Bundle:** `apps/web/dist/assets/index-B1Jbdgz2.js`, md5 15532c1a53ee3ff2818811b5298c1b41 — KHÔNG ĐỔI từ đợt 214 (md5 khớp 232; file dist được ghi lại lúc 01:38:59Z trong đợt nhưng nội dung không đổi — md5 + tên hash B1Jbdgz2 giữ nguyên; mốc 01:38:59Z nằm NGOÀI mọi cửa DECODE của P3, xem §8) (bundleBefore == bundleAfter ở cả 6 JSON).
- **Cửa sổ J15:** 15 s + 3× (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` = 15, không đổi — bundle không đổi).
- **Kết quả đo:** tsc exit 0 (00:43:41Z, #182); suite 139/139 PASS (00:45:45Z, #182); smoke PASS (JSON 00:47Z, #182); long 01:04:24Z (#183); a 01:15:08Z; b 01:32:07Z; c 01:38:10Z; d 01:52:54Z (a/b/c/d trên #183); 6/6 (smoke+long+a/b/c/d) pass OK att1, 0 abortedW1.

## §1. Bảng tóm tắt

| Hạng mục | Đợt 233 | Đợt 232 |
|---|---|---|
| J live | **28/28, 0 trượt (long 8 + a/b/c/d 5 mỗi pass)** | 34/34 |
| J15 offline | **0/700, biên 0,318 s KHÔNG ĐỔI** | 0/672, biên 0,318 s |
| D-sàn12 | **2/700, KHÔNG trượt thêm** | 2/672, KHÔNG trượt thêm |
| D-sàn12 H3 (CHỈ OFFLINE — thử nghiệm ĐÃ ĐÓNG) | **0/700; nâng preload thật 230/700 (32,9%); TB 15,83 s** | 0/672; nâng preload thật 221/672 (32,9%); TB 15,93 s |
| D-sàn12 H2 (dự phòng, offline) | **0/700; nâng preload thật 399/700 (57,0%); TB 17,81 s** | 0/672; nâng preload thật 390/672 (58,0%); TB 18,00 s |
| N11b (P3 — quy tắc đứng n=31, parent (l)-230 đã phán GIỮ) | **+1 điểm (c — 3,287 s); n 34→35, median 2,532→2,588 s (ĐỔI — chuỗi đổi = 6), mean 3,133→3,138 s, ĐẠT 32/35** | +1 điểm (c — 4,001 s); n 33→34, median 2,475→2,532 s (ĐỔI — chuỗi đổi = 5), mean 3,107→3,133 s, ĐẠT 31/34 |
| Sampler v2 | **TẮT (early-rate 0/15 = 0,0% < 15%) — chuỗi BẬT ĐỨT (231, 232 BẬT; 233 TẮT); 0 mẫu sampler mới** | CHẠY cho b/c/d (early-rate 23,5%) — BẬT đợt thứ 2 liên tiếp |
| Flush chậm ≥ 6 s | **pha 1 0/33; mọi pha 0/49 (long 0, a 0, b 0, c 0, d 0) — sạch hoàn toàn** | pha 1 15/39 (long 0, a 4, b 2, c 4, d 5); mọi pha 22/57 (a 6, b 5, c 4, d 7) |
| RMS=0 sau tiếng đầu, pha 1 | **(A) 0 mẫu ở cả 6 pass; (B) chuỗi ≥3 = 0 ở cả 6 pass — chuỗi sạch KHÔI PHỤC (232 đứt với 2 mẫu ở pass d)** | (A) 2 mẫu (pass d idx 880–881); (B) chuỗi ≥3 = 0 ở cả 6 pass |
| PFR (partial fail / load) | **0 rec có pfr ở cả 6 pass; lũy kế 0/183 lần load (+6/đợt)** | 0 rec có pfr ở cả 6 pass; lũy kế 0/177 lần load (+6/đợt) |
| playFalse | **pha 1: 1 (pass b @270,5); pha 2: 2 (pass a @270,5333 + smoke @270,5333) — TÁI DIỄN lần thứ 3 liên tiếp** | pha 1: 1 (pass long); pha 2: 1 (smoke); cả hai tại ph 270,5333 |
| Cụm drift (S2, khớp P4) | **tổng 80 (long 22, a 12, b 16, c 19, d 11)** | tổng 111 |
| RE-DECODE [270,300] lần 2 nhanh hơn | **5/5; cộng dồn 61/85** | 5/5; cộng dồn 56/80 |
| tsc / suite | 0 lỗi / 139/139 PASS | 0 lỗi / 139/139 PASS |
| Smoke | PASS (decode đầu 2,482 ms ở loadPreClick 5,54 (trên #182); re-decode lần 2 CHẬM HƠN +830 ms (ngoại lệ, không tính vào 5 pass)) | PASS; decode đầu 2,516 ms ở loadPreClick 4,01 (trên #180) |

## §2. J live — 28/28, 0 trượt

| Pass | Rebuild ph1 | Trượt | Decode đầu | Decode max ph1 | Biên hẹp nhất ph1 |
|---|---|---|---|---|---|
| long | 8 | 0 | 2,526 ms | 3,896 ms | 11,104 s (rebuild #8, decode 3,896 ms) |
| a | 5 | 0 | 2,202 ms | 3,807 ms | 11,193 s (rebuild #1, decode 3,807 ms) |
| b | 5 | 0 | 1,980 ms | 3,128 ms | 11,872 s (rebuild #1, decode 3,128 ms) |
| c | 5 | 0 | 3,287 ms | 6,440 ms | 8,560 s (rebuild #1, decode 6,440 ms) |
| d | 5 | 0 | 2,951 ms | 4,260 ms | 10,740 s (rebuild #4, decode 4,260 ms) |
| **Tổng** | **28** | **0** | — | **6,440 ms (c #1)** | **8,560 s (c #1)** |

- Chuỗi decode pha 1 (ms): long [2,526, 2,516, 1,639, 2,224, 2,204, 2,812, 2,091, 2,938, 3,896]; a [2,202, 3,807, 1,600, 2,679, 2,520, 2,012]; b [1,980, 3,128, 2,302, 1,985, 2,503, 2,411]; c [3,287, 6,440, 2,723, 4,210, 3,098, 2,107]; d [2,951, 3,289, 2,943, 2,096, 4,260, 1,634] (ms; decode đầu + 5/8 rebuild — long có 8 rebuild)
- Pha 2 (chẩn đoán, không tính vào J live): re-decode lần 2: long 2,244 ms, a 2,159 ms, b 1,485 ms, c 2,084 ms, d 1,924 ms (cả 5 đều nhanh hơn lần 1, xem §7); rebuild ph2: long n=3 max 3,472 ms, a n=2 max 2,159 ms, b n=2 max 3,793 ms, c n=2 max 4,099 ms, d n=2 max 2,616 ms; smoke ph2: re-decode 3,312 ms (chậm hơn lần 1), rebuild n=2 max 3,312 ms
- playOk (pha 1): 1,396 (long 414, a 244, b 248, c 239, d 251). playClamped pha 1: 25 (long 6, a 3, b 7, c 4, d 5). playFalse pha 1 = 1 (pass b @270,5); playFalse pha 2 = 2 (pass a @270,5333 + smoke @270,5333).
- 28 rebuild ít hơn 232 (34) vì decode chậm hơn trung bình (c rebuild#1 6,440 ms) nên ít rebuild vừa trong 90 s ghi; J live vẫn 0 trượt vì preload 15 s đủ bao mọi decode (biên hẹp nhất 8,560 s). Decode chậm nhất đợt là c rebuild#1 6,440 ms — vẫn dưới ngưỡng phân biệt của J15 (xem §3).

## §3. J15 offline — 0/700, biên 0,318 s KHÔNG ĐỔI (pool 208–233)

Pool 120 file (115 file đợt 208–232 + 5 file mới long/a/b/c/d; smoke không vào pool), 700 rebuild (672 + 28).

| Ứng viên | Trượt /700 | Đợt 232 (/672) | Biên nhỏ nhất khi ĐỦ |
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

- 233 thêm 0 trượt cho mọi ứng viên; R2-gốc giữ 26/700; J15 giữ 0/700; biên J/J15 0,318 s không đổi từ 232
- **Biên hẹp nhất lịch sử 0,028 s (231-long #1, đợt 231).** biên hẹp nhất lịch sử không bị phá trong 233 (biên hẹp nhất 233 là 8,560 s ở pass c rebuild#1, decode 6,440 ms)
- **Vọt decode (700 cặp kề):** max 6,61× (213-a #2: 1,013 s → 6,691 s); >2×: 47 cặp; >3×: 7 cặp; >4×: 2 cặp; >7,5×: 0 cặp — không vượt vạch cảnh báo (o2)-213
- J15 > 15 s: 315 rebuild (314 + 1 (233-c #2: decode-trước 6,440 s → J15 20,320 s; decode-sau 2,723 s — chưa phân biệt) — đều do decode-trước > 4,667 s), vẫn **5 trường hợp phân biệt thật**. J12 > 12 s: 388 rebuild (384 + 4 (233-a #2: 3,807→1,600 s; 233-c #2: 6,440→2,723 s; 233-c #4: 4,210→3,098 s; 233-d #5: 4,260→1,634 s)), **16 trường hợp phân biệt thật**.
- Flush pool: pool 120 file: flush lần đầu (cold, ph1) n=102 med 2,608 ms; flush rebuild (ph1) n=645 med 3,565 ms; flush tất cả ph1 n=747 med 3,406 ms; flush/tổng decode med 0,85; Pearson flush~load1mean r=+0,247 (n=1,080), flush~cpumean r=+0,363 (n=1,080)
- Flush medians ph1 ph1 med 3,406 ms (pool); 233: 0 flush ≥ 6 s

## §4. N11b — +1 điểm (c — 3,287 s); n 34→35, median 2,532→2,588 s (ĐỔI, chuỗi 6)

| Pass | Boot | Trip (load1) | Launch (load1) | Click loadPreClick (load1/load5/load15) | Decode đầu pha 1 | N11b? |
|---|---|---|---|---|---|---|
| long | #183 | — (P3 gốc, không chờ) | — | 0,69 0,79 0,55 | 2,526 ms | Không (long không bao giờ tính — parent (l)-230 đã phán GIỮ quy tắc đứng; cũng không eligible) |
| a | #183 | 01:10:09→01:10:41 (load1 0,77) | 01:11:11 (0,57) | 2,75 2,10 1,46 | 2,202 ms | **KHÔNG (loadPreClick 2,75 ≥ 1,2 — mất ở khoảng launch→click)** |
| b | #183 | — (poll kẹt ở load cao; chờ W1a 01:23:54–01:27:27 + 10 s, kiểm lại load 0,66 good=3/3 rồi launch) | 01:28:11 (0,66) | 1,68 1,47 1,65 | 1,980 ms | **KHÔNG (loadPreClick 1,68 ≥ 1,2 — mất ở khoảng launch→click)** |
| c | #183 | 01:33:07→01:33:39 (load1 0,76) | 01:34:09 (1,02) | 0,79 1,73 1,84 | 3,287 ms | **CÓ — 3,287 s** |
| d | #183 | 01:47:55→01:48:27 (load1 0,59) | 01:48:57 (0,63) | 2,08 1,93 2,24 | 2,951 ms | **KHÔNG (loadPreClick 2,08 ≥ 1,2 — mất ở khoảng launch→click)** |

- Ghi chú về định dạng: `loadPreClick` trong JSON vốn là chuỗi 3 số "load1 load5 load15" từ trước — cổng N11b vẫn dùng **số đầu (load1) < 1,2**, như mọi đợt.
- a/b/d đều mất điểm ở khoảng launch→click (launch load1 0,57/0,66/0,63 nhưng click load1 2,75/1,68/2,08 — tải tăng vọt trong ~15–45 s giữa launch và click); chỉ c giữ được loadPreClick < 1,2 (0,79). Đợt thứ 2 liên tiếp chỉ 1/4 pass thường ghi điểm (232: chỉ c; 233: chỉ c).
- Phân bố mới, n=35 (giây): 1,296 / 1,516 / 1,675 / 1,887 / 1,907 / 1,974 / 1,988 / 2,005 / 2,089 / 2,160 / 2,193 / 2,219 / 2,277 / 2,288 / 2,380 / 2,473 / 2,475 / 2,588 / 2,592 / 2,610 / 2,640 / 2,851 / 3,107 / 3,286 / **3,287 (c-233, mới)** / 3,576 / 3,795 / 4,001 / 4,519 / 4,561 / 4,621 / 4,693 / 6,688 / 6,734 / 8,874.
- **Median 2,588 s — ĐỔI (+56 ms so với 2,532 s — chuỗi đổi = 6).** Mean = 3,138 s. **ĐẠT (≤ 5 s): 32/35**.
- Thuộc 1 (click→loaded) / thuộc 2 (decode đầu) / phần dư (fetch+setup, xấp xỉ do poll 250 ms): c-233 (điểm mới — **ghi theo thuoc2 = decode đầu, theo tiền lệ 232**: c-232 ghi 4,001 s = thuoc2, trong khi thuoc1 của nó là 5,786 ms; xem đính chính ở §12): thuoc2 3,287 ms; thuoc1 (click→loaded, chỉ chẩn đoán) 4,991 ms; khoảng lấy mẫu 114,2 ms; phần dư (fetch+setup) ~1,590 ms; các pass không tính: long 3,154/2,526/104,0/~524; a 3,906/2,202/151,3/~1,552; b 2,896/1,980/129,3/~787; d 3,305/2,951/108,0/~246; smoke 3,157/2,482/154,6/~521.
- **Ghi rõ cho T10 đối chiếu:** baseline n=34 (tổng 106,538 / mean 3,133 / median 2,532 / ĐẠT 31/34) + c-233 3,287 s = n=35 (tổng 109,825 / mean 3,138 / median 2,588 / ĐẠT 32/35); median là giá trị thứ 18 trong dãy đã sắp (2,588 s); mean làm tròn từ 3,137,86 s

## §5. Sampler v2 — TẮT — early-rate 0/15 = 0,0%

- Watcher early-rate (long 0/9 + a 0/6 = 0/15 = 0,0% < ngưỡng 15%) quyết KHÔNG chạy sampler v2 lúc 01:15:10Z; không có file SAMPLER233-ON; b/c/d chạy không sampler. Chuỗi BẬT đứt: 231, 232 BẬT (23,5%); 233 TẮT.
- Mẫu sampler: 0 mẫu (sampler TẮT cả đợt — không có mẫu nào cho decode chậm). Decode 233 có sampler: 49; trong đó 0 decode của b/c/d có mẫu sampler trong cửa sổ; long/a không có mẫu (sampler chưa bật).
- Tương quan flush~sampler (n=0, chỉ b/c/d): không tính được (n=0) — đợt 233 đóng góp 0 cặp flush~sampler mới — đề xuất đóng F-226-P3-7 dựa trên bằng chứng 232 + tổng hợp T5-233 (xem F-233-P3-12).
- decode chậm flush ≥ 6 s trong 233: 0 (ph1 0/33, mọi pha 0/49) — không có decode chậm nào để lấy mẫu sampler
- **Chuỗi BẬT: BẬT 2 đợt (231, 232) rồi TẮT ở 233 — chuỗi BẬT đứt, về 0** (232: 4/17 = 23,5% BẬT; 231: 4/17 = 23,5% BẬT; 230: 0/16 = 0,0% TẮT; 229: 15/21 = 71,4% BẬT).

## §6. Drift — 80 cụm (232: 111), chẩn đoán-only

Số cụm từ dive script (S2) — P4-233 đã công bố (02:07Z) và KHỚP từng số với P3 (cụm 80, overBar 614, từng pass — xem §12; chỉ phân tách FROZEN/MOVING ở pass c lệch 1 mẫu, xem ghi chú §12). Thống kê |drift| trong bảng là thước THO của analyze233 (ghi rõ); thước S2 của dive ghi ở cuối mục.

| Pass | Cụm drift (S2) | Mẫu over-bar S2 (nOverBar) | Mẫu in-pass |
|---|---|---|---|
| long | 22 | 146 | 7,480 |
| a | 12 | 75 | 3,882 |
| b | 16 | 230 | 4,548 |
| c | 19 | 76 | 3,185 |
| d | 11 | 87 | 4,609 |
| **Tổng** | **80** | **614** | **23,704** |

- Cụm giảm từ 111 (232) xuống 80; over-bar giảm từ 670 xuống 614. b vẫn nhiều over-bar nhất (230, do cụm lớn idx 7..96 n=90 mẫu). Drift chỉ chẩn đoán.
- Chi tiết THO (analyze233): long n=7,480 med=0,107 p90=0,330 max=0,719 (FROZEN 140, MOVING 6); a n=3,882 med=0,115 p90=0,348 max=0,859 (FROZEN 73, MOVING 2); b n=4,548 med=0,122 p90=0,381 max=0,859 (FROZEN 221, MOVING 9); c n=3,185 med=0,119 p90=0,430 max=0,604 (FROZEN 75, MOVING 2); d n=4,609 med=0,137 p90=0,352 max=0,593 (FROZEN 87, MOVING 0)
- **THO vs S2 (điều tra, không tự sửa số bên kia):** thước THO cho over-bar long 146, a 75, b 230, c 77, d 87 (tổng 615); thước S2: long 146, a 75, b 230, c 76, d 87 (tổng 614) — **chênh +1 mẫu CHỈ ở pass c** (MOVING: THO 2 vs S2 1; mẫu chênh là idx 1618, ph=260,30, drift +0,504 — sát vạch 0,5 s, bị bộ lọc lag của S2 loại vì |peakHz−peakHz trước| ≤ 24 Hz trong khi |ph−ph trước| ≥ 0,15 s; mẫu MOVING còn lại idx 2210 drift −0,570 có ở cả hai thước). Long/a/b/d khớp từng mẫu. Mẫu này thu hẹp hẳn so với 232 (chênh +1 ở CẢ 5 pass, cả FROZEN lẫn MOVING) — xem F-233-P3-9 — Drift chỉ chẩn đoán, không ảnh hưởng verdict. Bảng §6 trên dùng số S2 theo tiền lệ 228/229/230/231/232. Số THO ghi đầy đủ ở đây để đối chiếu.

## §7. Re-decode [270,300] — 5/5 nhanh hơn

| Pass | Lần 1 (decode / flush) | Lần 2 (decode / flush) | Chênh tổng |
|---|---|---|---|
| long | 2,526 ms (demux 312 / feed 6 / FLUSH 2,163 / asm 44) | 2,244 ms (demux 454 / feed 41 / FLUSH 1,643 / asm 98) | **−282 ms** |
| a | 2,202 ms (demux 284 / feed 4 / FLUSH 1,833 / asm 80) | 2,159 ms (demux 291 / feed 4 / FLUSH 1,779 / asm 85) | **−43 ms** |
| b | 1,980 ms (demux 406 / feed 4 / FLUSH 1,460 / asm 109) | 1,485 ms (demux 405 / feed 3 / FLUSH 986 / asm 91) | **−495 ms** |
| c | 3,287 ms (demux 465 / feed 7 / FLUSH 2,707 / asm 107) | 2,084 ms (demux 372 / feed 3 / FLUSH 1,625 / asm 84) | **−1,203 ms** |
| d | 2,951 ms (demux 355 / feed 32 / FLUSH 2,466 / asm 97) | 1,924 ms (demux 394 / feed 4 / FLUSH 1,453 / asm 73) | **−1,027 ms** |
| smoke | 2,482 ms (demux 274 / feed 4 / FLUSH 2,112 / asm 91) | 3,312 ms (demux 449 / feed 3 / FLUSH 2,676 / asm 184) | +830 ms (CHẬM HƠN — ngoại lệ) (không tính vào 5 pass) |

- 5/5 pass thường lần 2 nhanh hơn (flush giảm là chủ yếu: −520/−54/−474/−1,082/−1,013 ms); smoke lần 2 chậm hơn là ngoại lệ duy nhất (flush tăng +564 ms); cộng dồn 217–233: **61/85**.

## §8. Luật cờ DECODE — P3: TUÂN THỦ (tự kiểm — parent/T10 phán chính thức) (tự kiểm)

- Cờ `DECODE-MEASURING` dựng trước mỗi probe, gỡ ngay sau khi probe xong (7 cửa: smoke ~00:45:45–00:48:44Z (#182); long #182 ~00:48:4x–00:48:59Z (chết theo reboot, marker sót gỡ 00:59Z); long #183 ~00:59:2x–01:04:24Z; a 01:11:11–01:15:08Z; b 01:28:11–01:32:07Z; c 01:34:09–01:38:10Z; d 01:48:57–01:52:54Z — smoke+long trên #182/#183, a/b/c/d trên #183). `W1-ACTIVE` kiểm ở cả 3 đường (`repo-1/`, `hidden_files/`, `round233-t4/`) trước mọi bước nặng. Không còn marker DECODE-MEASURING sót sau khi đóng (kiểm lại lúc ghi .done/paths — xem §13).
- **Cửa W1 trong đợt (T4-233): 1 cửa W1a attempt1 (T4-233 yên #100): mở 01:23:54Z, đóng 01:27:27Z (~3m33s); P3 không ghi/chạy probe nào trong cửa (pass b đang poll, chờ cửa gỡ + 10 s rồi mới launch 01:28:11Z). T4-233 poller xác nhận độc lập cửa DECODE của P3: long #183 00:50:44–01:05:02Z (gộp marker sót + long #183 do poll 45 s) và a 01:11:50–01:15:37Z.**.
- **Cửa DECODE đợt này (theo marker của chính P3, 7 cửa):** smoke ~00:45:45–00:48:44Z (#182); long #182 ~00:48:4x–00:48:59Z (marker sót, gỡ 00:59Z); long #183 ~00:59:2x–01:04:24Z; a 01:11:11–01:15:08Z; b 01:28:11–01:32:07Z; c 01:34:09–01:38:10Z; d 01:48:57–01:52:54Z.
- **Các lần ghi của luồng khác RƠI VÀO cửa DECODE của P3 (ghi nhận sự kiện, P3 KHÔNG phán vi phạm — parent/T10 phán):** Quét đĩa (python, repo-1 + hidden_files, loại trừ thư mục round233-p3 của chính P3 và round233-t4 của T4 — poller T4 ghi log liên tục nên loại theo tiền lệ) tìm thấy **4 lần ghi của luồng khác RƠI VÀO cửa DECODE của P3**: (1) cửa smoke: `round233-p1/e22-233-partial.json` mtime 00:45:49Z (P1-233, 4 s sau khi cửa mở) và `round233-p2/pan233c-overlap-results.json` mtime 00:45:59Z (P2-233, 14 s sau khi cửa mở); (2) cửa b: `round233-p2/write-limits233.py` mtime 01:31:43Z (P2-233); (3) cửa d: `round233-t9/b2-spikes.log` mtime 01:49:52Z (T9-233). Các cửa long #182/#183, a, c: SẠCH (0 file luồng khác). **P3 chỉ ghi nhận sự kiện, KHÔNG phán vi phạm** — parent/T10 phán (tiền lệ F-232-T5-1/F-232-T9-1). Ngoài cửa: bundle dist ghi lại 01:38:59Z (49 s sau khi cửa c đóng, nội dung không đổi theo md5) và 3 file ghi trong cửa W1a (xem §10) — đều ngoài cửa DECODE.
- **Reboot ~00:48:35Z không vi phạm luật cờ:** Reboot ~00:48:35Z (btime #183, T01-233 xác minh 12/12) xảy ra giữa cửa DECODE của long #182 (marker sót, đã gỡ) và cửa long #183 — reboot là sự kiện hệ thống, không phải lần ghi của P3 hay luồng khác trong cửa; không vi phạm luật cờ. Marker DECODE sót sau reboot được P3 gỡ sau khi kiểm 3 đường W1 vắng (00:59Z)..
- **Tuân thủ quy tắc mới (i)-230 + bài học F-232-P3-1:** pipeline-233 kiểm W1 trước MỌI bước (tsc → suite → smoke → driver — hàm `wait_w1` trong run-pipeline233.sh, chờ tối đa 600 s + 10 s, DỪNG bước nếu W1 vẫn mở thay vì ghi trong cửa); trước khi ghi .done/paths, P3 kiểm lại marker ngay trước lúc ghi (xem §13). Mọi lần ghi của P3 trong đợt (LIMITS, scripts, logs) đều sau kiểm gate 4 đường; lần ghi duy nhất của P3 trong cửa DECODE là chính các probe đo (JSON + log probe — được phép, đó là mục đích của cờ). **Khác 232:** P3-233 KHÔNG tự viết §10 khẳng định tuyệt đối khi chưa quét đĩa — mọi khẳng định về cửa trong LIMITS này đều có nguồn quét/ghi rõ (xem §10 + §12).

## §9. Boot — tsc/suite/smoke trên #182; long/a/b/c/d trên #183 (reboot ~00:48:35Z giữa đợt)

- **#182 (ĐÃ XÁC NHẬN bởi parent lúc đóng 232 — btime 1796427596 = 23:39:56Z 04/12/2026, boot_id `bcc1b226-…`; T01-233 survey 12/12 lúc còn sống, 00:40–00:43Z 05/12):** Toàn bộ tsc/suite/smoke của P3 (00:42:58–00:48:44Z) chạy trên boot này; JSON smoke ghi `boot.btime=1796427596`, `bootId=bcc1b226`. **#182 sống 23:39:56Z → ~00:48:35Z ≈ 4.120 s**, chết trong đợt 233 (giữa lúc P3 chạy pass long). **#182 CHƯA CÓ POSTBOOT** (nợ T56-233 theo (s)-232; POSTBOOT #181 cũng chưa có).
- **#183 (MỚI — P3 xác minh trực tiếp):** btime 1796431715 (~00:48:35Z), boot_id `c934e821-b76d-421a-9fab-a08bc5fcca43` (xác minh qua /proc/stat + boot_id + journal first entry 00:48:51Z + `who -b`). Toàn bộ long/a/b/c/d của P3 (00:59–01:52:54Z) chạy trên boot này; các JSON ghi `boot.btime=1796431715`, `bootId=c934e821`. **#183 ĐÃ XÁC NHẬN bởi T01-233 (survey 12/12, 01:01–01:02Z)**; POSTBOOT #183 vẫn CHƯA CÓ (nợ T56-233). `boot.num=null` trong cả 6 JSON (num null vì BOOT_NUM không truyền vào probe — số hiệu #182/#183 ghi trong LIMITS này theo xác minh trực tiếp, như tiền lệ 229/230/231/232). **Dị thường đồng hồ/boot:** xem đầu file — driver log ghi boot #182 lúc wall 00:48:44Z, 9 s sau btime #183; T01-233 xác minh giờ reboot chính xác.
- **POSTBOOT #182/#183 CHƯA CÓ** (nợ T56-233).
- **REDO — diễn biến mới sau khi T56-232 công bố:** parent (f)-232: REDO live test THẤT BẠI lần 3 (09:43:00Z) VÀ lần 4 (23:39:56Z) — unit bền vững cài 09:27Z không kích hoạt (0 dòng mới trong `t56-redo.log` sau 09:27:58Z). **Reboot ~00:48:35Z chính là live test lần 5 — REDO có chạy trên #183 hay không CHƯA ĐƯỢC XÁC MINH trực tiếp từ marker/log REDO** (nợ T56-233/parent kiểm trực tiếp marker + log REDO trên #183). F-226-T8-9 VẪN MỞ.
- ENOSPC boot #182/#183 FINAL + (m) #182/#183 thô — T2-233/T7-233 phụ trách (không phải P3). (m) #181 thô → T7-233 (theo (s)-232); (m) #180 thô 43.802/43.863/43.923 ms (parent (s)-231; T7-232 xác minh chính thức).

## §10. W1 — 1 cửa W1a (T4-233 attempt1 yên #100) — P3 KHÔNG ghi/chạy trong cửa

- W1a attempt1: mở 01:23:54Z, đóng 01:27:27Z (~3m33s), T4-233 yên #100 attempt1 — kết quả theo chain-t4.log: 20/20 + LOP B ĐẠT 5/5 + tickCost median 51,0 ms ≤ 60 — **LUỘT HỢP LỆ** (attempt1 hợp lệ; #100 ĐẠT hay không thuộc T4-233 LIMITS). Trong cửa, P3 chỉ có pass b đang poll (không ghi file, không launch — script chờ cửa gỡ + 10 s, launch 01:28:11Z sau khi cửa gỡ). Không có cửa W1 nào khác trong đợt lúc P3 viết LIMITS này (T4-233 chỉ mở 1 attempt — attempt2 nếu có thuộc T4-233 LIMITS). **Các lần ghi của luồng khác TRONG cửa W1a** (quét `find -newermt`, repo-1 + hidden_files, loại trừ round233-t4): `docs/PHASE9_ROUND233_T7_LIMITS.md` (T7-233), `hidden_files/round233-t2/write-limits233.py` (T2-233), `hidden_files/round233-p1/measure233-results.json` (P1-233) — ghi nhận sự kiện, P3 KHÔNG phán ảnh hưởng tới yên (T4/parent phán). **P3 không có file nào bị sửa trong cửa W1a** (log probe b: dòng cuối trước cửa 01:23:53Z, dòng tiếp theo 01:27:41Z sau khi cửa gỡ — hàm `say` chặn ghi trong cửa).
- **Trạng thái cuối (xác nhận 02:10Z):** không còn marker W1-ACTIVE nào (kiểm 3 đường lúc 02:10Z); không còn marker DECODE-MEASURING sót (kiểm lúc 02:10Z). Yên #100: chờ T4-233 LIMITS (P3 chỉ ghi nhận từ chain-t4.log, không đóng góp số liệu yên).
- **Tự kiểm W1 của P3 (khắc phục F-232-P3-1):** P3 quét đĩa trước khi viết mục này — quét đĩa trước khi viết mục này (python, repo-1 + hidden_files): 0 file của P3 bị sửa trong cửa W1a 01:23:54–01:27:27Z; 3 file luồng khác bị sửa trong cửa (liệt kê ở trên); 4 file luồng khác bị sửa trong cửa DECODE của P3 (liệt kê ở §8); bundle dist ghi lại 01:38:59Z ngoài mọi cửa. Mọi lần ghi của P3 trong đợt đều sau kiểm gate 4 đường (ghi chú trong log từng bước)..

## §11. Quan sát

- **playFalse @270,5 — TÁI DIỄN LẦN THỨ 3 LIÊN TIẾP (231, 232, 233):** pha 1: 1 hit — pass b idx 1808, t=51,729,5 ms, ctxT=35,570 s, **ph=270,5**, rms=0,3267, playFalse 0→1 đồng thời holdBranchRestart 0→1, playOk +1. Pha 2: 2 hit — pass a idx 1677, t=160,501,8 ms, ctxT=115,212 s, **ph=270,5333**, rms=0,2519; smoke idx 1640, t=102,415,1 ms, ctxT=66,731 s, **ph=270,5333**, rms=0,1372 (cả hai đều holdBranchRestart 0→1 + playOk +1). Tổng 3 hit/đợt (231: 2 hit; 232: 2 hit; 233: 3 hit). Chữ ký không đổi qua 3 đợt: đúng 1 play() false tại đầu cửa sổ [270,300] (ph 270,5 hoặc 270,5333 — chênh đúng 1 quantum 1/30 s), đồng thời với hold/branch-restart, rms 0,14–0,33 (có tiếng, không phải im lặng), không phải dropout. Lần đầu tiên một pass thường có hit ở pha 2 kể từ 231 (a-233 ph2; 232 chỉ smoke ph2).
- **RMS=0 (A) = 0 — SẠCH TRỞ LẠI:** 0 mẫu RMS=0 (A) sau tiếng đầu ở cả 6 pass (smoke/long/a/b/c/d); (B) chuỗi ≥3 = 0 ở cả 6 pass; rms<0,1 sau tiếng đầu = 0 ở cả 6 pass. Chuỗi sạch 3 đợt (229–231) đứt ở 232 (2 mẫu ở pass d idx 880–881) nay KHÔI PHỤC ở 233 — nợ (1)-224 vẫn theo dõi, chưa đóng (cần thêm đợt sạch).
- **Decode chậm (0/33 pha 1, 0/49 mọi pha):** Không có flush nào ≥ 6 s trong cả 49 decode của đợt (ph1: long 0/9, a 0/6, b 0/6, c 0/6, d 0/6; ph2: 0/16) — đợt sạch hoàn toàn về flush, trái ngược 232 (ph1 15/39, mọi pha 22/57). Flush lớn nhất đợt là c rebuild#1 5,971 ms (decode 6,440 ms) — chỉ cách ngưỡng 6 s có 29 ms. Pool: flush lần đầu med 2,608 ms, rebuild med 3,565 ms, tất cả ph1 med 3,406 ms; Pearson flush~load1mean r=+0,247, flush~cpumean r=+0,363 (n=1,080).
- **N11b +1 điểm (c-233):** Chỉ c ghi điểm (3,287 s theo thuoc2 = decode đầu, loadPreClick 0,79; thuoc1 click→loaded là 4,991 s — xem §4 về quy ước ghi); a/b/d mất ở khoảng launch→click (xem §4). Median đổi 2,532→2,588 s (chuỗi 6), mean 3,133→3,138 s, ĐẠT 32/35. Điểm mới 3,287 s nằm giữa phân bố (vị trí 25/35) và vẫn ĐẠT (≤ 5 s).
- **Re-decode 5/5 nhanh hơn:** 5/5 pass thường lần 2 nhanh hơn (cộng dồn 61/85): long −282, a −43, b −495, c −1,203, d −1,027 ms — flush giảm là chủ yếu. Smoke là ngoại lệ duy nhất: lần 2 chậm hơn +830 ms (flush tăng +564 ms, cpu 74% lúc cuối).
- **R2-gốc giữ 26/700, 0 trượt mới:** R2-gốc (A) giữ 26/700 trượt, không thêm trượt nào trong 233 (28 rebuild mới đều đủ với preload R2-gốc). Biên nhỏ nhất khi ĐỦ của A vẫn 0,028 s (231-long #1).
- **J15 biên 0,318 s KHÔNG ĐỔI:** J15 0/700, biên 0,318 s không đổi từ 232; J12 2/700 (các trượt cũ 224-a #1 và 226-c #7). 233 thêm 1 trường hợp J15 > 15 s (c #2: decode-trước 6,440 s → J15 20,320 s; decode-sau 2,723 s — chưa phân biệt) và 4 trường hợp J12 > 12 s; số trường hợp phân biệt thật giữ 5 (J15) / 16 (J12).
- **Sampler TẮT — 0 mẫu mới:** Early-rate 0/15 = 0,0% (long 0/9 + a 0/6) nên sampler v2 TẮT cả đợt; 0 mẫu sampler cho decode chậm (cũng không có decode chậm nào: 0 flush ≥ 6 s). Chuỗi BẬT đứt sau 2 đợt (231, 232). Xem F-233-P3-12 về đề xuất đóng F-226-P3-7.
- **H3 (offline, thử nghiệm đã đóng):** Thử nghiệm ĐÃ ĐÓNG (quyết (i)-232); live GIỮ J15. Offline đợt 233: H3 0/700 trượt, TB preload 15,83 s, nâng preload thật 230/700 (32,9%) — không đổi so với 232; H2 0/700, TB 17,81 s, nâng 399/700 (57,0%).
- **Reboot giữa đợt — bài học vận hành:** driver + watcher chết ~00:48:35Z nhưng không mất dữ liệu đã xong (JSON smoke trên đĩa còn nguyên) và marker DECODE sót đã được gỡ tay sau khi kiểm W1 vắng; resume bằng script riêng (`run-resume233b.sh`) chỉ chạy phần chưa xong (long + a/b/c/d), giữ nguyên dữ liệu #182. Thời gian chết ~00:48:35–00:59:09Z (~10 phút) không làm lỡ hạn cờ. Đề xuất cho các luồng khác: mọi driver dài nên chịu được reboot giữa chừng theo mẫu này (kiểm marker + resume phần chưa xong, không chạy lại phần đã xong).
- **Drift 80 cụm (giảm từ 111):** 80 cụm S2 (long 22, a 12, b 16, c 19, d 11), over-bar 614 (long 146, a 75, b 230, c 76, d 87), in-pass 23,704 mẫu — giảm so với 232 (111 cụm, 670 over-bar). THO–S2 chênh +1 CHỈ ở pass c (MOVING idx 1618, drift +0,504) — thu hẹp hẳn so với 232 (chênh +1 ở cả 5 pass). Drift chỉ chẩn đoán.
- **Demux > 900 ms: 38 lần (không đổi — 233 thêm 0 lần demux > 900 ms)** (pool 38 sau đợt 232).
- **J live 28/28, 0 trượt:** 28 rebuild ph1, 0 trượt; decode chậm nhất c rebuild#1 6,440 ms (biên hẹp nhất 8,560 s, vẫn an toàn với preload 15 s). playOk ph1 1,396; playClamped ph1 44. Ít rebuild hơn 232 (34) vì decode chậm hơn trung bình.

## §12. Findings + đối chiếu P4-233 + bàn giao T10

- **F-233-P3-1:** Reboot #182→#183 giữa đợt (~00:48:35Z theo btime #183, T01-233 xác minh 12/12) giết driver + watcher + pass long đang ghi (không có JSON long trên #182) — nhưng không mất dữ liệu đã xong (tsc/suite/smoke trên #182 còn nguyên trên đĩa) và resume bằng `run-resume233b.sh` (00:59:09Z) chạy lại long + a/b/c/d trên #183, giữ nguyên smoke #182. Thời gian chết ~10 phút không làm lỡ hạn cờ. Mẫu resume này (kiểm marker + chỉ chạy phần chưa xong) nên dùng cho mọi driver dài.
- **F-233-P3-2:** playFalse @270,5 TÁI DIỄN LẦN THỨ 3 LIÊN TIẾP (231, 232, 233): ph1 1 hit (b @270,5), ph2 2 hit (a @270,5333 + smoke @270,5333) — tổng 3 hit, chữ ký không đổi (1 play() false tại đầu cửa [270,300], đồng thời holdBranchRestart 0→1, playOk +1, rms 0,14–0,33). Lần đầu tiên kể từ 231 một pass thường có hit ở pha 2 (a-233). Đây là pattern ổn định qua 3 đợt, không phải nhiễu — cần quyết xử lý (điều tra gốc hoặc chấp nhận là hành vi biên đã biết).
- **F-233-P3-3:** RMS=0 (A) = 0 ở cả 6 pass — chuỗi sạch KHÔI PHỤC sau khi đứt ở 232 (2 mẫu ở pass d). Nợ (1)-224 vẫn theo dõi, chưa đóng.
- **F-233-P3-4:** N11b +1 điểm (c-233 3,287 s): n 34→35, median 2,532→2,588 s (ĐỔI, chuỗi 6), mean 3,133→3,138 s, ĐẠT 32/35. a/b/d mất điểm ở khoảng launch→click (launch load1 0,57/0,66/0,63 → click 2,75/1,68/2,08) — đợt thứ 2 liên tiếp chỉ 1/4 pass thường ghi điểm; khoảng launch→click là điểm yếu của quy trình đo, không phải của N11b. **Đính chính quy ước ghi (sau khi đọc P4-233, 02:21Z):** điểm N11b ghi theo **thuoc2 = decode đầu**, không phải thuoc1 = click→loaded — bằng chứng: đợt 232 ghi c-232 là 4,001 s = thuoc2 (thuoc1 của nó là 5,786 ms), và P4-232/P4-233/final232.py/final233.py đều dùng decode. Bản điền lần đầu của P3 ghi nhầm 4,991 s (thuoc1) — đã sửa thành 3,287 s; median (2,588), ĐẠT (32/35), n (35) không đổi sau đính chính (chỉ tổng 111,529→109,825 và mean 3,187→3,138 đổi). **Lỗi script (F-233-P4-9 — P4 đúng):** final233.py dùng baseline cũ (n=33 của 231, thiếu điểm c-232 4,001 s) nên sorted list của nó thiếu 4,001 — baseline trong LIMITS §4 của P3 thì đúng (n=34 có 4,001), chỉ giá trị điểm mới sai; nợ 234: cập nhật baseline của final234.py từ LIMITS 233 đã đính chính.
- **F-233-P3-5:** J live 28/28, 0 trượt; J15 0/700, biên 0,318 s không đổi; R2-gốc giữ 26/700, 0 trượt mới; D12 2/700, 0 trượt mới. Live preload 15 s vẫn đủ cho mọi decode đợt này (decode chậm nhất 6,440 ms, biên hẹp nhất 8,560 s).
- **F-233-P3-6:** Flush chậm 0/33 pha 1, 0/49 mọi pha — đợt sạch hoàn toàn, trái ngược 232 (15/39, 22/57). Sampler v2 TẮT (early-rate 0/15 = 0,0%) nên 233 đóng góp 0 mẫu sampler mới; chuỗi BẬT đứt sau 2 đợt.
- **F-233-P3-7:** Drift 80 cụm (giảm từ 111), over-bar 614 (giảm từ 670) — tải/decode đợt này nhẹ hơn 232 về mặt drift dù decode chậm nhất cao hơn (6,440 ms). THO–S2 chênh +1 CHỈ ở pass c (MOVING idx 1618, drift +0,504, bị lọc lag S2 loại) — thu hẹp hẳn so với 232 (chênh +1 ở cả 5 pass, cả FROZEN lẫn MOVING).
- **F-233-P3-8:** Re-decode 5/5 nhanh hơn (cộng dồn 61/85); smoke là ngoại lệ duy nhất (lần 2 chậm hơn +830 ms, flush tăng +564 ms).
- **F-233-P3-9:** Decode chậm nhất đợt c rebuild#1 6,440 ms tạo 1 trường hợp J15 > 15 s mới (c #2: J15 20,320 s) và 4 trường hợp J12 > 12 s mới (a #2, c #2, c #4, d #5); số trường hợp phân biệt thật giữ 5 (J15) / 16 (J12) — J15 vẫn chưa có trường hợp phân biệt thật mới kể từ đợt 219.
- **F-233-P3-10:** W1a attempt1 (T4-233 yên #100) hợp lệ: 20/20 + LOP B 5/5 + tickCost median 51,0 ms. P3 tuân thủ bài học F-232-P3-1: pipeline kiểm W1 trước mọi bước; pass b chờ cửa gỡ + 10 s mới launch; quét đĩa xác nhận 0 file P3 bị sửa trong cửa W1a. Tuy nhiên quét đĩa tìm thấy 3 file luồng khác bị sửa trong cửa W1a (T7 LIMITS, T2 write-limits233.py, P1 measure233-results.json) và 4 file luồng khác bị sửa trong cửa DECODE của P3 (P1 e22-233-partial.json + P2 pan233c-overlap-results.json trong cửa smoke; P2 write-limits233.py trong cửa b; T9 b2-spikes.log trong cửa d) — ghi nhận sự kiện, parent/T10 phán.
- **F-233-P3-11:** Dị thường đồng hồ/boot: driver log ghi boot #182 lúc wall 00:48:44Z, 9 s sau btime #183 (00:48:35Z). T01-233 xác minh #182 12/12 lúc còn sống (00:40–00:43Z, trong đó /proc/uptime khớp wall +0,08 s lúc 00:40:07Z — đồng hồ #182 chính xác lúc đó) và #183 12/12 (01:01–01:02Z); T4-233 poller cũng khởi động lại 00:50:44Z trên #183 (boot 00:48:35Z). Giả thuyết khả dĩ nhất: đồng hồ #183 khởi động chậm ~1 phút so với giờ thật rồi NTP hiệu chỉnh sau (btime ghi theo đồng hồ lúc boot) — giờ reboot thật ước ~00:49:35Z, sai số ~1 phút. P3 ghi cả hai mốc, không tự kết luận giờ chính xác; T01-233/T7-233 xác minh thêm qua mốc ngoài VM (giờ cron/host).
- **F-233-P3-12 (F-226-P3-7 — ĐỀ XUẤT ĐÓNG, P3 + T5-233 đồng thuận):** Câu hỏi của finding ("flush chậm có phải CPU-bound không?") đã được trả lời qua 5 đợt có mẫu (226/229/231/232/233): 5 đợt có mẫu (226/229/231/232/233): 226 n=24, 229 n=34, 231 n=27, 232 n=33, 233 n=0 — tổng 118 cặp decode~sampler, mọi đợt |r| ≤ 0,32; chromeCpu ~111–143% trong mọi decode chậm có sampler — gần hằng số, không giải thích được phương sai flush 6–11 s. T5-233 §4 đã tổng hợp độc lập từ các LIMITS P3 đã công bố (226–232: n=24+34+27+33 = 118 cặp, mọi đợt |r| ≤ 0,32; chromeCpu ~111–143% trong mọi decode chậm có sampler — gần hằng số, không giải thích được phương sai flush) và đề xuất ĐÓNG. P3-233 bổ sung bằng chứng đợt 233: đợt 233: sampler TẮT (early-rate 0/15), 0 decode chậm (0 flush ≥ 6 s), 0 cặp flush~sampler mới — không có bằng chứng mới nào ủng hộ hay bác bỏ tương quan; đề xuất đóng dựa trên bằng chứng đã đủ từ 4 đợt trước (n=118) + tổng hợp độc lập của T5-233 §4. **Đề xuất parent ĐÓNG F-226-P3-7 lúc đóng 233.** Lưu ý: đóng finding này KHÔNG có nghĩa sampler vô dụng — sampler vẫn là công cụ chẩn đoán (early-rate, phát hiện tải); chỉ kết luận "flush chậm KHÔNG giải thích được bằng tương quan tuyến tính với thước sampler" và dừng việc tìm CPU-bound qua sampler. Nếu parent ĐÓNG, P3-234 không còn theo dõi tương quan flush~sampler nữa (chỉ giữ early-rate làm công tắc sampler).

### Đối chiếu P4-233 (P4-233 nộp 02:07Z, 49.866 B — đối chiếu lúc 02:21Z; bản điền lần đầu của P3 (02:10Z) ghi "CHƯA CÔNG BỐ" vì P4 chưa nộp lúc đó — nay đã đối chiếu đầy đủ)

**ĐÍNH CHÍNH SAU KHI ĐIỀN (02:21Z, sau khi đọc P4-233):** (1) N11b: điểm mới 4,991 s (thuoc1) → **3,287 s (thuoc2)** — quy ước đứng ghi theo decode đầu (bằng chứng 232: c-232 ghi 4,001 = thuoc2, thuoc1 là 5,786); tổng 111,529→109,825, mean 3,187→3,138; median/ĐẠT/n không đổi. (2) playClamped ph1: 44 → **25** — các số 10/8/14/7 lấy nhầm từ dòng KET LUAN của probe (= cả hai pha: long 6+4, a 3+5, b 7+7, c 4+3), chỉ d lấy đúng ph1 (5); số đúng ph1 là long 6, a 3, b 7, c 4, d 5 = 25 (khớp P4 từng số). (3) final233.py dùng baseline cũ thiếu c-232 4,001 s (F-233-P4-9 — P4 đúng, xem F-233-P3-4).

| Hạng mục | P3-233 (sau đính chính) | P4-233 | Kết luận |
|---|---|---|---|
| N11b | n=35, median 2,588 s, mean 3,138 s, ĐẠT 32/35 (+1: c-233 3,287 s) | n=35, median 2,588 s, mean 3,138 s, ĐẠT 32/35 (c 3,287 s) | **KHỚP TỪNG SỐ** |
| playFalse | ph1 1 (b @270,5); ph2 2 (a + smoke @270,5333) | 3 hit — smoke ph2 ×1 + a ph2 ×1 + b ph1 ×1, cả ba tại ph 270,5x | **KHỚP** (cả vị trí hit) |
| RMS=0 (A) | 0 ở cả 6 pass | 0 ở cả 6 pass | **KHỚP** |
| PFR | 0/183 (tính cả smoke) | 0/171 lần load thường (166 sau 232 + 5 đợt 233); 0/172 kể cả smoke | **KHỚP (0 hit)**; mẫu số khác do quy ước đếm, không phải mâu thuẫn dữ liệu |
| Drift (S2) | 80 cụm; overBar 614 (long 146, a 75, b 230, c 76, d 87) | 80 cụm; overBar 614 (long 146, a 75, b 230, c 76, d 87) | **KHỚP tổng + từng pass**; phân tách FROZEN/MOVING lệch 1 mẫu ở pass c (P3: 75/1; P4: 74/2) — xem ghi chú |
| THO med/p90/max | long 0,107/0,330/0,719; a 0,115/0,348/0,859; b 0,122/0,381/0,859; c 0,119/0,430/0,604; d 0,137/0,352/0,593 | long 0,107/0,330/0,719; a 0,115/0,348/0,859; b 0,122/0,381/0,859; c 0,119/0,430/0,604; d 0,137/0,352/0,593 | **KHỚP TỪNG SỐ** |
| Flush chậm | 0/33 ph1, 0/49 mọi pha | 0/33 ph1, 0/49 mọi pha | **KHỚP** |
| Sampler | TẮT, 0 mẫu (early-rate 0/15) | TẮT, early-rate 0/15 = 0,0% | **KHỚP** |
| Re-decode | 5/5 nhanh hơn (−282/−43/−495/−1,203/−1,027 ms; smoke +830) | 5/5 (long −282, a −43, b −495, c −1,203, d −1,027; smoke +830) | **KHỚP** |
| J15 pool | 0/700, biên 0,318 s; D 2/700; J15>15 s 315/5; J12>12 s 388/16; >2× 47 | 700 rebuild; D 2/700 (0 mới); J15 315/5; J12 388/16; >2× 47 (+1 mới: d #4 2,096→4,260 s = 2,03×); >3× 7; >4× 2; >7,5× 0 | **KHỚP** |
| playClamped ph1 | 25 (long 6, a 3, b 7, c 4, d 5) | 25 (long 6, a 3, b 7, c 4, d 5) | **KHỚP** (sau đính chính) |
| H3/H2 offline | H3 0/700, TB 15,83 s, nâng 230/700; H2 0/700, TB 17,81 s, nâng 399/700 | H3/H2 0/700 (thử nghiệm đã đóng, chỉ offline) | **KHỚP** (số nâng H3/H2 theo drule233) |
| N2a lần 37 | — (P4 phụ trách) | **GIỮ CHƯA** (quyết (k)-232/(s)-232) | Ghi nhận — P4 phán |
| Decode đầu | long 2,526; a 2,202; b 1,980; c 3,287; d 2,951 ms — NHANH hơn 232 ở mọi pass | long 2,526 vs 2,626; a 2,202 vs 5,199; b 1,980 vs 3,648; c 3,287 vs 4,001; d 2,951 vs 5,079 (232) | **KHỚP**; nguyên nhân: tải thấp sau reboot, 0 flush ≥ 6 s |

- **Drift pass c — phân tách FROZEN/MOVING lệch 1 mẫu (ghi nhận, chẩn đoán-only):** tổng over-bar S2 khớp (76); P3 tính FROZEN 75 / MOVING 1 (bản sao logic dive + trường `frozen` của record — mẫu chênh THO–S2 là MOVING idx 1618, drift +0,504, bị lọc lag S2 loại); P4 tính FROZEN 74 / MOVING 2 (drift233-stats.py — mẫu chênh là FROZEN). Hai cách tính khác nhau ở quy tắc frozen/lag cho 1 mẫu biên; tổng over-bar và số cụm không đổi. T10/parent phán có cần thống nhất quy tắc hay không — P3 giữ số của mình, không tự sửa số P4.
- **F-233-P4-9 (P4 đúng):** final233.py dùng baseline N11b cũ (n=33 của 231, thiếu c-232 4,001 s) — script của P3 cần cập nhật baseline ở 234. LIMITS §4 của P3 dùng baseline đúng (n=34 có 4,001), chỉ giá trị điểm mới sai (thuoc1 thay vì thuoc2) — đã đính chính ở trên.
- **F-233-P4-10 (ghi nhận):** P4 đọc LIMITS P3 lúc 02:00Z khi còn là skeleton (placeholder + số 232) — đúng vì P3 điền lúc 02:10Z, sau khi P4 đóng cờ; P4 đối chiếu bằng các file out của P3 (early-rate233.log, jlive233-out.txt, drule233-out.txt, r2p233-out.txt, final233-out.txt, pf233-out.txt) — các file out đó đã đầy đủ lúc P4 đọc, trừ final233-out.txt có baseline cũ (xem F-233-P4-9).
- P4 §5 ghi decode đầu NHANH hơn 232 ở mọi pass (long 2,526 vs 2,626; a 2,202 vs 5,199; b 1,980 vs 3,648; c 3,287 vs 4,001; d 2,951 vs 5,079) — khớp số P3; nguyên nhân theo P4: tải máy thấp sau reboot + 0 flush ≥ 6 s. P4 §7 ghi max|drift| long −0,719 tại ph 270,53 (cùng vị trí playFalse) — khớp P3.

### Cho T10/parent

(i) **Số đếm P3 đợt 233 để T10 cộng dồn:** J live 28/28 (0 trượt); J15 0/700 (biên 0,318 s); D12 2/700; H3 0/700 (nâng 230/700); H2 0/700 (nâng 399/700); N11b n=35 (median 2,588 s, mean 3,138 s, ĐẠT 32/35); sampler TẮT (0 mẫu); flush chậm 0/33 ph1, 0/49 mọi pha; RMS=0 (A) 0; PFR 0/183; playFalse ph1 1, ph2 2; drift 80 cụm / 614 over-bar; re-decode 5/5 (cộng dồn 61/85); tsc 0 lỗi / suite 139/139 PASS; smoke PASS; 6/6 pass OK att1, 0 abortedW1; J15>15 s: 315 (5 phân biệt thật); J12>12 s: 388 (16 phân biệt thật); demux>900 ms: 38 (không đổi)
(ii) **(q) theo (q)-232:** T10-233 trước 4 → sau 5; điều phối-233 = 6; parent-233 trước 6 → sau 7.
(iii) **Nợ chuyển 234:** P3/P4 N11b (baseline n=35); N2a lần 38; playFalse theo dõi tái diễn tại ph 270,53 (lần thứ 4 liên tiếp?); RMS=0 (A) theo dõi tái diễn (nợ (1)-224); H3 đã đóng (không trial); THO–S2 chênh (F-233-P3-9); REDO trên #183 kiểm trực tiếp marker/log (T56-234); POSTBOOT #182/#183 (T56-234); #183 xác nhận (T01-234); T4 attempt2 / yên #100 (T4-233 LIMITS); F-226-P3-7 — parent phán lúc đóng 233 (xem F-233-P3-12).

## §13. Stage (không push) — 3 file text, liệt kê trong `phase9-round233-p3.txt` (NUL-delimited, gồm cả `.done`)

Xác minh stage theo bài học (k)-229: chạy `md5sum` TRÊN ĐƯỜNG repo-1 sau khi ghi + ghi mtime bản repo-1 vào bảng dưới (không đếm file chỉ tồn tại trong hidden_files). **Kiểm gate trước khi ghi .done/paths (quy tắc mới (i)-230):** kiểm lại cả 4 đường marker ngay trước lúc ghi — xem ghi chú cuối mục.

| File (đường repo-1 tương đối) | Size | md5 (đo trên đường repo-1) | mtime bản repo-1 |
|---|---|---|---|
| `docs/PHASE9_ROUND233_P3_LIMITS.md` (file này) | — | — (xem ghi chú) | — (xem ghi chú) |
| `docs/PHASE9_ROUND233_P3_LIMITS.md.done` (0 B) | 0 B | `d41d8cd9` (md5 của file rỗng) | tạo cùng lúc stage |
| `benchmarks/reverse233/audio-probe-233.mjs` (mới — bản sao probe 232, đổi 232→233) | 30796 B | `6c7add077056acfc305b37eff1875af8` | 2026-12-05 00:42:15Z |

- Ghi chú: md5/size/mtime cuối của chính LIMITS này do T10/parent xác minh từ đĩa (không tự ghi md5 của chính mình trong file — tự tham chiếu).
- **KHÔNG PUSH.** Batch chờ user push từ main chat.
- `run-resume233b.sh` (script resume sau reboot) chỉ sống trong `hidden_files/round233-p3/`, KHÔNG stage vào repo-1 (công cụ vận hành của P3, không phải giao phẩm).
- Dọn dẹp: 6 Chrome profile đợt 233 (`~/workspace/tmp-round233-p3-profiles/`) đã xóa sau khi driver xong — **433347958 B** (232: 433.323.056 B).
