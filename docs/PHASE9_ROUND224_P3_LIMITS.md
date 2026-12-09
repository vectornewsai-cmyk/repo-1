# P3 đợt 224 — DECODE: J live + J15 offline + N11b + sampler v2 (LÀM LẠI)

- **Đợt:** 224 — Editing Core, Audio Mixer, đợt thứ 34 theo hướng mới (user 25/11/2026).
- **Mở:** cron 06:35 +07 01/12/2026, run 237. **Đóng P3:** ~01:51Z 01/12/2026 (hạn cứng 02:35:51Z; hạn cờ ~02:00Z).
- **LÀM LẠI:** P3-224 gốc dừng đúng luật ~00:15Z vì aggregate-220/221/222/223 + MEMORY.md + AGENTS.md + GAP bị viết lại (đợt giả mạo sóng 2, 00:11–00:23Z). Parent khôi phục cả 5 nguồn lúc 00:30:36–00:31:56Z; P3 redo spawn ~00:36Z. Mọi số liệu dưới đây dùng **bản parent** (xác minh lại lần cuối 01:50:47Z, trước khi viết file này): aggregate-220 40.370 B / `82e10b4b`; 221 49.381 B / `4e2d74e6`; 222 47.705 B / `1f78e6ba`; 223 58.614 B / `33caa827` (20 bullet (a)–(t)); GAP 1.526.656 B / `31b740e3` (bản parent 1.508.994 B / `b8d8a95c` + §151 do T01-224 lần 3 viết 01:16:09Z — hợp lệ, §150 nguyên vẹn). KHÔNG trích dẫn (q)/(r) bản giả 223, KHÔNG dùng mục Đợt 222/223 trong MEMORY.md hiện tại, KHÔNG dùng thư mục `round222-parent-verify/` hay `round223-parent-verify/`, KHÔNG dùng `muse.db` làm nguồn quyết.
- **Boot:** #168 (btime 1796080681 = 23:18:01Z 30/11/2026; chết ~01:18:39Z) → **reboot giữa đợt 01:18:39Z** → #169 (btime 1796087919, boot_id `07f147c2-18bc-4860-928d-f5b082625dc4`). Reboot giết driver gốc giữa lúc chờ pass b + watcher-224 (pid 20059, trên #168). Driver resume (b/c/d) chạy 01:22:05–01:42:08Z, toàn bộ OK att1. **Boot lúc viết LIMITS: #169.** Không có probe nào đang chạy lúc reboot (DECODE-MEASURING vắng mặt; W1-ACTIVE vắng mặt ở cả 3 đường) — chỉ driver gốc đang chờ điều kiện trip cho pass b bị giết; pass b/c/d chạy lại toàn bộ qua driver resume, không bịa kết quả. Mọi phép đo trên #168 (smoke, long, a) đều xong trước 01:18:39Z nên vẫn hợp lệ.
- **Bundle:** `apps/web/dist/assets/index-B1Jbdgz2.js`, md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.
- **Cửa sổ J15:** 15 s + 3× (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC` = 15, không đổi).
- **Kết quả đo:** tsc exit 0 (00:43:31–00:44:48Z); suite 139/139 PASS (00:44:55–00:47:08Z); smoke exit 0 (00:47–00:50:30Z); 6/6 pass OK att1 (smoke + long + a trên #168; b/c/d trên #169).

## §1. Bảng tóm tắt

| Hạng mục | Đợt 224 | Đợt 223 |
|---|---|---|
| J live (pha 1) | **34/34, 0 trượt** | 28/28 |
| J15 offline (pool 208–224) | **0/408, biên 3,391 s KHÔNG ĐỔI** | 0/374, biên 3,391 s |
| Decode pha 1 dài nhất | **13.398 ms** (a #5) | 8.817 ms |
| Decode pha 2 dài nhất | **11.341 ms** (long) | 5.311 ms |
| N11b | **+1 điểm: b-224 = 1,516 ms** — n 18→19, median 2,601→**2,592 s (ĐỔI)**, mean 3,400→**3,300 s**, ĐẠT **17/19** | +3 điểm; n 15→18; median 2,610→2,601 s; ĐẠT 16/18 |
| Sampler v2 | **CHẠY cho b/c/d** (early-rate 76,2% > 15%) — lần đầu kể từ 221 | KHÔNG CHẠY (early-rate 6,7%) |
| Flush chậm ≥ 6 s | pha 1 **16/39 (41,0%)**; mọi pha **20/57 (35,1%)** | pha 1 1/33; mọi pha 1/48 |
| RMS=0 sau tiếng đầu, pha 1 | (A) **3 mẫu đơn lẻ** (long 1, a 2); (B) chuỗi ≥3 = **0** ở cả 6 pass | (A)=0 ở cả 6 pass |
| PFR (partial fail / load) | **0/129** lần load cộng dồn (6 lần load mới, 0 lỗi) | 0/123 |
| playFalse | **0 ở cả 6 pass** | 0/6 |
| Cụm drift | long 30, a 28, b 14, c 12, d 9 — **tổng 93** | tổng 82 |
| RE-DECODE [270,300] lần 2 nhanh hơn | **3/5** (long −2.239 ms, c −92 ms, d −365 ms; a +1.330 ms, b +494 ms; median 5 cặp mới −92 ms); cộng dồn 217–224: **27/40 cặp** | 2/5; cộng dồn 24/35 |
| tsc / suite | 0 lỗi / 139/139 PASS | 0 lỗi / 139/139 PASS |
| Smoke | PASS; decode đầu 13.006 ms ở loadPreClick 4,05 | PASS |

## §2. J live — 34/34 rebuild pha 1, 0 trượt

| Pass | Boot | loadPreClick | Decode đầu pha 1 (flush) | Rebuild pha 1 (max) | Rebuild pha 2 (max) / redecode | Biên hẹp nhất pha 1 | RMS=0 (A) | playFalse |
|---|---|---|---|---|---|---|---|---|
| long | #168 | 5,84 | 6.212 ms (5.094) | 12 (11.923 ms) | 3 (11.341 ms) / 3.973 ms | 6,767 s (#10: 8.894 s vs preload 15,661 s) | 1 | 0 |
| a | #168 | 3,19 | 4.992 ms (4.310) | 7 (13.398 ms) | 4 (10.486 ms) / 6.322 ms | 3,492 s (#1: 12.484 s vs preload 15,976 s) | 2 | 0 |
| b | #169 | 0,72 | 1.516 ms (1.112) | 5 (2.888 ms) | 2 (2.014 ms) / 2.010 ms | 12,112 s (#3: 2.888 s vs preload 15 s) | 0 | 0 |
| c | #169 | 1,95 | 2.124 ms (1.839) | 5 (3.585 ms) | 2 (2.786 ms) / 2.032 ms | 11,415 s (#3: 3.585 s vs preload 15 s) | 0 | 0 |
| d | #169 | 2,89 | 1.899 ms (1.496) | 5 (3.193 ms) | 2 (2.121 ms) / 1.534 ms | 11,807 s (#1: 3.193 s vs preload 15 s) | 0 | 0 |

- J live giữ vững ở cả 2 boot: 34/34 rebuild pha 1 nằm trong preload J15 (biên hẹp nhất toàn đợt 3,492 s — chính rebuild #1 của pass a, xem §3). Pha 2 redecode [270,300]: long 3.973 ms, a 6.322 ms, b 2.010 ms, c 2.032 ms, d 1.534 ms.
- Pass long/a chạy trên #168 dưới tải cao (loadPreClick 5,84/3,19; 10/13 + 6/8 flush ≥ 6 s); pass b/c/d chạy trên #169 sau reboot, tải thấp hơn hẳn (flush max 3.585 ms).
- RMS=0 pha 1: long 1 mẫu (idx 4185, trong rebuild #10 chậm 8.894 ms), a 2 mẫu (idx 391, 1075) — đều là mẫu đơn lẻ, KHÔNG có chuỗi ≥3 ở pass nào (xem §11.4).

## §3. J15 offline — 0/408, biên 3,391 s KHÔNG ĐỔI (pool 208–224)

Pool 75 file (70 file đợt 208–223 + 5 file mới long/a/b/c/d; smoke không vào pool), 408 rebuild (374 + 34).

| Ứng viên | Trượt /408 | Đợt 223 (/374) | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2-gốc | 16 | 15 | 0,188 s |
| B — 2max3+1 | 5 | 4 | 0,453 s |
| C — 2med3+1 | 9 | 8 | 0,345 s |
| **D — sàn 12 s** | **1** | **0** | **0,391 s** |
| E — sàn 75% max | 14 | 13 | 0,107 s |
| F — 2max5+1 | 5 | 4 | 0,453 s |
| G — B+sàn 75% | 5 | 4 | 0,453 s |
| H — 2.5x+1 | 7 | 7 | 0,438 s |
| I — 3x+1 | 4 | 4 | 0,226 s |
| J — max(12, 3x+1) | **0** | 0 | 1,016 s |
| **J15 — max(15, 3x+1)** | **0** | **0** | **3,391 s (KHÔNG ĐỔI)** |

- **Một rebuild duy nhất gây ra cả 7 trượt mới (A/B/C/D/E/F/G): 224-a rebuild #1 — decode 12,484 ms, preload thích ứng chỉ 10,984 s** (lịch sử trong pass mới có 1 decode đầu 4.992 ms; decode thứ 2 vọt 2,5×). J15 hấp thụ được nhờ sàn 15 s (preload J15 cho rebuild này 15,976 s > 12,484 s — biên live 3,492 s, xem §2).
- **D-sàn12 MẤT SẠCH lần đầu tiên** (0/374 qua đợt 223 → 1/408). Đây là ứng viên duy nhất đổi trạng thái "sạch"→"trượt" đợt này. J và J15 vẫn 0 trượt.
- Vọt decode (408 cặp kề): max 6,61× KHÔNG ĐỔI (213-a #2: 1,013 s → 6,691 s); >2×: 26 cặp (223: 24); >3×: 6 (không đổi); >4×: 2 (không đổi); >7,5×: 0 (vạch cảnh báo (o2)-213 không chạm).
- J15 > 15 s: 190 rebuild (223: 171; +19 mới — từ long/a chậm của 224), vẫn **4 trường hợp phân biệt thật** (không đổi). J12 > 12 s: 233 rebuild (223: 214; +19), 11 trường hợp phân biệt thật (223: 9; +2 mới).
- Flush pool: lần đầu ph1 n=57 (med 2.748 ms, mean 3.426 ms, max 12.685 ms); rebuild ph1 n=353 (med 3.543 ms, mean 4.396 ms, max 12.573 ms); re-decode ph2 n=52 (med 2.186 ms, mean 2.989 ms, max 11.486 ms); tất cả ph1 n=410 (med 3.487 ms, mean 4.261 ms, max 12.685 ms). Demux > 900 ms: 24 (223: 22; +2 mới: 224-a rebuild 1.185 ms, 224-long rebuild 978 ms). flush/tổng decode med 0,85 (không đổi). flush~load1mean r=+0,294 (n=588); flush~cpumean r=+0,374.

## §4. N11b — +1 điểm (b-224), median ĐỔI 2,601 → 2,592 s

| Pass | Trip (load1) | Launch (load1) | Click loadPreClick | Decode đầu pha 1 | N11b? |
|---|---|---|---|---|---|
| long | — (driver gốc) | 5,84 | 5,84 | 6.212 ms | Không (load ≥ 1,2; long không bao giờ tính) |
| a | 01:08:20 (0,45) | 01:09:22 (0,62) | 3,19 | 4.992 ms | Không (3,19 ≥ 1,2) |
| b | 01:27:05 (0,78) | 01:28:07 (0,55) | 0,72 | 1.516 ms | **CÓ — 1,516 ms** |
| c | 01:32:18 (0,66) | 01:33:20 (0,50) | 1,95 | 2.124 ms | Không (1,95 ≥ 1,2) |
| d | 01:37:13 (0,32) | 01:38:15 (0,48) | 2,89 | 1.899 ms | Không (2,89 ≥ 1,2) |

- Chỉ pass b giữ được load từ launch tới click (+0,17: 0,55 → 0,72) — lần giữ sạch nhất đợt. 3 pass còn lại đều vọt ở khoảng launch→click: a +2,57 (0,62 → 3,19), d +2,41 (0,48 → 2,89), c +1,45 (0,50 → 1,95). Hiện tượng vọt load launch→click này giống đợt 223 (cả 4 pass đều vọt) — là nguyên nhân chính khiến N11b chỉ thêm được 1 điểm đợt này.
- Phân bố mới, n=19 (giây): 1,296 / **1,516** / 1,887 / 1,907 / 1,988 / 2,193 / 2,277 / 2,473 / 2,475 / **2,592** / 2,610 / 2,640 / 2,851 / 4,519 / 4,561 / 4,621 / 4,693 / 6,734 / 8,874.
- **Median (thứ 10/19) = 2,592 s — ĐỔI từ 2,601 s.** Mean = 62,707/19 = **3,300 s** (từ 3,400 s). **ĐẠT (≤ 5 s): 17/19** (chỉ 6,734 s và 8,874 s vượt). Điểm mới 1,516 ms là điểm nhanh thứ 2 trong toàn bộ tập (sau 1,296 ms).
- **Ghi rõ cho P4-224 đối chiếu độc lập:** n=19; median 2,592 s; mean 3,300 s; ĐẠT 17/19; điểm mới duy nhất b-224 = 1,516 ms (loadPreClick 0,72 < 1,2; boot #169).

## §5. Sampler v2 — CHẠY cho b/c/d (lần đầu kể từ 221)

- Early-rate sau pass a (01:13:20Z): long 10/13 + a 6/8 = **16/21 = 76,2% > 15%** → theo luật (f)-221, **chạy sampler v2 cho b/c/d**. Cờ `SAMPLER224-ON` tạo 01:13:37Z, sống sót qua reboot.
- Mẫu sampler: conc224-long n=0, conc224-a n=0 (đúng — chạy trước khi có cờ), **conc224-b n=48, conc224-c n=47, conc224-d n=47** mẫu.
- Tương quan Pearson với flush (n=27 decode có sampler, b/c/d): flush~chromeCpu r=+0,233; **flush~nodeCpu r=+0,418**; flush~iowait r=+0,160; flush~steal r=+0,297; flush~busy r=+0,202; flush~dstate r=NaN (D=0 mọi mẫu — không phương sai); flush~disk-await r=−0,012; flush~disk-util r=+0,173.
- Ảnh chụp mẫu điển hình (pass b, decode nhanh): chromeCpu ~136–142%, nodeCpu ~0,4–0,8%, iowait 0,2–3,1%, steal ~0,7–1,1%, busy ~42–52%, D=0, await 0–34,5 ms, util 0–1%.
- **Kết luận:** flush chậm tương quan mạnh nhất với CPU (nodeCpu +0,418; steal +0,297; chromeCpu +0,233) và gần như KHÔNG tương quan với đĩa (await −0,012) — decode chậm là **CPU/contention-bound, không phải I/O-bound**. Cùng kết luận với lần chạy sampler trước (221). Sampler v2 hoạt động đúng luật sau 2 đợt không chạy (222, 223).

## §6. Drift — 93 cụm (223: 82), chẩn đoán-only

| Pass | Cụm drift | Mẫu over-bar (nOverBar) | Mẫu in-pass |
|---|---|---|---|
| long | 30 | 156 | 4.595 |
| a | 28 | 122 | 2.584 |
| b | 14 | 165 | 4.709 |
| c | 12 | 106 | 4.564 |
| d | 9 | 66 | 4.332 |
| **Tổng** | **93** | 615 | 20.784 |

- Cụm tăng so với 223 (82 → 93), tập trung ở 2 pass chậm long (30) + a (28) — pass tải cao, decode chậm. b/c/d thấp (14/12/9) dù b có nOverBar cao nhất (165 mẫu) — mẫu over-bar của b rải rác, không gom thành nhiều cụm.
- Chi tiết pass long (đại diện): |drift| |peakHz/ph| n=4.595, med 0,126, p90 0,415, max 1,252 (bar 0,5 s); FROZEN n=3.090, med 0,200, p90 0,448, max 0,852, over-bar 148; MOVING n=1.505, med 0,067, p90 0,152, max 1,252, over-bar 14.
- Drift chỉ chẩn đoán, không ảnh hưởng verdict (như mọi đợt).

## §7. Re-decode [270,300] — lần 2 nhanh hơn 3/5

| Pass | Lần 1 (decode / flush) | Lần 2 (decode / flush) | Chênh tổng |
|---|---|---|---|
| long | 6.212 ms / 5.094 ms | 3.973 ms / 3.380 ms | **−2.239 ms (nhanh hơn)** |
| a | 4.992 ms / 4.310 ms | 6.322 ms / 5.663 ms | +1.330 ms (chậm hơn) |
| b | 1.516 ms / 1.112 ms | 2.010 ms / 1.480 ms | +494 ms (chậm hơn) |
| c | 2.124 ms / 1.839 ms | 2.032 ms / 1.686 ms | **−92 ms (nhanh hơn)** |
| d | 1.899 ms / 1.496 ms | 1.534 ms / 1.034 ms | **−365 ms (nhanh hơn)** |
| smoke | 13.006 ms / 11.931 ms | 10.213 ms / 9.330 ms | −2.793 ms (không tính vào 5 pass) |

- 3/5 nhanh hơn (long, c, d); median 5 cặp mới −92 ms. Cộng dồn 217–224: **27/40 cặp** lần 2 nhanh hơn (223: 24/35). Chênh lệch chủ yếu ở flush (long −1.714 ms; a +1.353 ms), demux đóng góp nhỏ (long −517 ms; a +158 ms).

## §8. Luật cờ DECODE — P3: 0 vi phạm

- Cờ `DECODE-MEASURING` dựng trước mỗi probe, gỡ ngay sau khi probe xong (6/6 pass). `W1-ACTIVE` kiểm ở cả 3 đường (`repo-1/`, `hidden_files/`, `round224-t4/`) trước mọi bước nặng — **vắng mặt trong toàn bộ đợt**.
- Cả 6 pass đều chạy **sau khi cửa W1c đóng-out (00:37:38Z)**: smoke 00:47–00:50:30Z, long 00:52–00:56Z, a 01:09–01:13Z, b 01:28–01:32Z, c 01:33–01:37Z, d 01:38–01:42Z — P3 không viết file nào trong bất kỳ cửa W1 nào, không có near-miss.
- Vi phạm F-224-T56-3 là **T56 tự báo** (nhẹ, W1b 00:29:03–00:29:04Z, 2 file) — T10/parent phán chuỗi 0 vi phạm; P3 không liên quan, không bình luận thêm.

## §9. Boot — chia đôi #168/#169 + reboot 01:18:39Z

- **#168:** btime 1796080681 (23:18:01Z 30/11/2026), chết ~01:18:39Z 01/12/2026 (sống ~2h00m38s). POSTBOOT #168 có cờ — REPAIR (T56-224 xác nhận: cờ 324 B md5 `8a39fd62`; dpkg 786 dòng md5 `eeaa360c` đóng băng 00:22:57Z; poll1 PASS 00:22:58Z). P3 trên #168: smoke + long + a, toàn bộ OK att1. ENOSPC #168 (prefreeze) 60 dòng — T2-225 xác định FINAL.
- **#169:** btime 1796087919 (01:18:39Z 01/12/2026), boot_id `07f147c2-18bc-4860-928d-f5b082625dc4`. Reboot giữa đợt (giết driver gốc + watcher-224 pid 20059). P3 trên #169: b/c/d, toàn bộ OK att1 qua driver resume. Không có probe nào bị reboot cắt giữa chừng (fail-closed — xem đầu file). Chưa có khảo sát POSTBOOT #169 của P3 — T01-225 khảo sát (xem §12).
- Reboot xảy ra trong thời gian poller W1 (hạn 01:30Z) — T4-224 gốc đã dừng ~01:00Z; yên #91 chưa rõ, redo do parent quyết.

## §10. W1 — P3 không tương tác

- P3 không chạy nặng trong bất kỳ cửa W1 nào (xem §8). T4-224 gốc dừng ~01:00Z (theo luật nguồn đổi md5); yên #91 CHƯA RÕ — redo chờ parent spawn. Không có cửa W1 nào trong lúc P3 đo, nên P3 không đóng góp số liệu yên đợt này.

## §11. Quan sát

1. **Sampler v2 chạy lại sau 2 đợt nghỉ** (222, 223) và hoạt động đúng luật (f)-221: early-rate 76,2% → chạy b/c/d, 142 mẫu, kết luận CPU-bound (xem §5).
2. **D-sàn12 mất sạch lần đầu** — một rebuild duy nhất (224-a #1, 12,484 ms) vọt 2,5× so với decode đầu pass, vượt mọi preload thích ứng chỉ dùng lịch sử trong-pass. Bài học: ứng viên thích ứng mong manh nhất ở **đầu pass** (lịch sử còn ít); sàn cứng 15 s của J15 là lớp phòng thủ cuối cùng và đã làm việc. Rebuild sau đó trong cùng pass được che chở vì preload đã lớn lên (a #5: 13,398 ms vs preload 24,954 s).
3. **Vọt load launch→click là kẻ giết N11b chính**: 3/4 pass vọt (a +2,57; d +2,41; c +1,45); chỉ b giữ được (+0,17). Đây là đợt thứ 2 liên tiếp hiện tượng này xuất hiện ở đa số pass (223: 4/4 pass vọt).
4. **RMS=0 trở lại sau 2 đợt sạch** (222, 223 đều 0): 3 mẫu đơn lẻ (long 1, a 2), tất cả trong 2 pass tải cao, trong lúc decode chậm — KHÔNG có chuỗi ≥3 ở pass nào, dưới ngưỡng điều tra (≥3 chuỗi/pass theo (b)-223). Ghi nhận, theo dõi sang 225.
5. **Cụm drift tăng** (82 → 93), tập trung ở long/a — tương quan với tải cao/decode chậm, không phải tín hiệu mới độc lập.
6. **N11b median đổi** 2,601 → 2,592 s nhờ 1 điểm nhanh (b-224 1,516 ms). Phân bố vẫn lệch phải mạnh (2 điểm > 6,7 s kéo mean lên 3,300 s).
7. **playFalse 0/6 pass** — đợt thứ 2 liên tiếp 0 pass (223 cũng 0/6). Đề xuất đóng mục theo dõi playFalse (xem §12).
8. **Reboot giữa đợt không làm mất dữ liệu**: driver resume chạy b/c/d sạch att1 trên #169; mọi JSON nguyên vẹn; cờ SAMPLER224-ON sống sót.
9. **Flush chậm hoàn toàn do long/a** (16/21 = 76,2%); b/c/d 0/18 flush chậm — cùng một câu chuyện tải cao/thấp như J live.
10. **Tình trạng nguồn khi viết file này:** 5 nguồn khớp bản parent (xác minh 01:50:47Z, xem đầu file). GAP §151 (T01-224 lần 3) hợp lệ.

## §12. Nợ cho đợt 225

- (a) **E13** (P1 — nợ đuôi PSOLA 8/24 từ (n)-223, hướng R3 từng nửa + delta2 hạt-mạnh p90/max).
- (b) **Sửa luật DECODE** (T2-224, bắt buộc theo (g)-223) — trạng thái redo của T2-224 do parent quyết.
- (c) **T4 trở lại: yên #91** (T4-224 gốc dừng ~01:00Z; redo chờ parent).
- (d) **N11b: điều tra vọt load launch→click** — 2 đợt liên tiếp đa số pass vọt (223: 4/4; 224: 3/4); chỉ b-224 giữ được. Đây là rào cản lớn nhất để thêm điểm N11b.
- (e) **RMS=0: theo dõi** — nếu (A) xuất hiện chuỗi ≥3 hoặc xuất hiện ở pass tải thấp, mở lại điều tra (nợ (d)-221).
- (f) **playFalse: đề xuất ĐÓNG mục theo dõi** — 0/6 pass ở cả 223 và 224 (2 đợt liên tiếp); ngưỡng điều tra ≥3 pass/đợt không chạm lần nào.
- (g) **D-sàn12: theo dõi** — trượt đầu tiên đợt 224; nếu D trượt nữa ở 225, cân nhắc tăng sàn hoặc quy tắc lịch sử cho rebuild đầu pass.
- (h) **T01-225: khảo sát boot #169** (POSTBOOT cờ, dpkg, ENOSPC FINAL #168/#169) + GAP §152.
- (i) **T2-225: (m) #168 FINAL + #169 FINAL + ENOSPC #168/#169 FINAL** (FINAL #168 thuộc T2-225 theo §151; verdict replay #168 của T5 là REPAIR, phán trước reboot, vẫn đứng).
- (j) **T9-225: pin cuối #168** (reboot giết #168 giữa đợt; trạng thái pin sau reboot).
- (k) **T56-225: watcher-225 + prune 96** (queue 63 sau prune 95).

## §13. File

- `docs/PHASE9_ROUND224_P3_LIMITS.md` (file này) + `.done` cùng đường.
- Probe: `benchmarks/reverse224/audio-probe-224.mjs` (30.571 B).
- JSON đo (trong `hidden_files/round224-p3/`, không stage): smoke 2.920.206 B; long 7.648.618 B; a 5.154.865 B; b 8.512.825 B; c 8.602.159 B; d 8.017.634 B.
- Script + log (trong `hidden_files/round224-p3/`): analyze224.py, r2p224.py, flush-pool224.py, jlive224.py, extract224.py, concurrency224.py, longA224-dive-224.mjs, run-all224.sh, resume-bcd224.sh, driver-224.log, driver-224-resume.log, early-rate224.log, r2p224.log, flush-pool224.log, jlive224.log, analyze224-all.log, extract224.log, longA224-normal-{long,a,b,c,d}-clusters.json, conc224-{b,c,d}.log, SAMPLER224-ON.
- Paths file: `~/workspace/repo-1-push/paths-loop/phase9-round224-p3.txt` (NUL-delimited, 3 đường dẫn).

## §14. Kết luận — CHẤP NHẬN CÓ ĐIỀU KIỆN

- J live 34/34, J15 offline 0/408 (biên 3,391 s KHÔNG ĐỔI) — **luồng DECODE giữ vững trên cả 2 boot**, dù đợt bị chia đôi bởi reboot giữa chừng.
- N11b +1 điểm (b-224, 1,516 ms); median ĐỔI 2,601 → 2,592 s; mean 3,400 → 3,300 s; ĐẠT 17/19.
- Sampler v2 chạy đúng luật lần đầu kể từ 221 (early-rate 76,2%): decode chậm là CPU-bound, không phải I/O-bound.
- Điểm trừ duy nhất có ý nghĩa: **D-sàn12 mất sạch lần đầu** (1 rebuild vọt 2,5× ở đầu pass a) và **RMS=0 trở lại** (3 mẫu đơn lẻ, 0 chuỗi) — cả hai đều nằm trong ngưỡng chấp nhận, theo dõi sang 225.
- playFalse 0/6 pass đợt thứ 2 liên tiếp — đề xuất đóng mục theo dõi.
- Không có vi phạm W1 nào từ P3; không push; §14.2-224 để trống cho parent (run 238).
