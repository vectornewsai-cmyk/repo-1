# PHASE9_ROUND248_T9_LIMITS.md — T9-248 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Đợt 248** (đợt thứ 56 thực chạy theo hướng mới; Editing Core).
Mở đợt: 05:35:51Z 07/12/2026 (12:35:51 +07). Hạn cứng: 08:35:51Z 07/12/2026.
**Nộp cờ lúc ~07:10Z — TRƯỚC mốc nộp sớm 07:35Z (bắt buộc). Freeze 07:07:50Z, gate CLEAR.**

Nguồn quyết: aggregate-247 bản parent **67.431 B / `3014ee52`**, 426 dòng,
17 bullet (a)–(q), (q) parent-247 = 29 (kiểm trực tiếp trên đĩa; GAP §175 đã
append → 1.892.483 B / `4c052e57` — T01-248 §5; T9 kiểm md5/size trực tiếp
lúc mở đợt, KHỚP trích dẫn của T5-248/T8-248).
§14.2-247 (f): pin #205 KHÔNG GHIM FINAL; pin #206 CHƯA PHÁN → T9-248;
E-247 VẪN MỞ. (g): reboot #205→#206 lần 25; POSTBOOT #206 PASS; marker
135 → 136. (i): chuỗi W1 0-vi-phạm GIỮ 0 (T8 F-247-T8-2 vi phạm W1a).
(m): T9-248 kill 4 daemon pid cũ TRƯỚC khi chạy sampler; ENOSPC close-247
05:30Z thuộc T9-248.

## §0. Verdict

- **Pin-cuối #206 = KHÔNG ĐỦ DỮ KIỆN (KĐDK) — ĐỀ XUẤT (parent quyết
  FINAL).** Mẫu cuối 99,94% CEIL đang LEO +61.916 kB/phút, gap chỉ 3.620 kB
  — nhưng đuôi mù cuối đời **1.220 s** (sampler ngừng 05:05:59Z, boot chết
  05:26:19Z), dài gấp ~111× đuôi #200 (11 s) và ~31× đuôi #205 (40 s);
  tái ghim 1 s ≪ đuôi; balloon chạm-trần-rồi-xả 3/3 lần trong 60 s.
  Trạng thái lúc chết KHÔNG xác định được. **T5-248 đếm độc lập
  (`t5-248-pin206.py`, 37 PASS/0 FAIL) — KHỚP TỪNG SỐ với T9** (n=94/94,
  UNION 188, CEIL 10/10, maxbal 6.443.824, minavail 193.328/163.380, mẫu
  cuối, last-pair-rise, tái ghim, burst, runs [3,6,1] — xem §3.1/§3.3).
  T5-248 §2 đề xuất cùng verdict KĐDK với cùng lập luận.
- **Pin-cuối #207: CHƯA PHÁN** (boot VẪN SỐNG lúc freeze; n=86/86, 0 CEIL,
  max 5.209.328 = 80,84% CEIL — trạng thái tới lúc freeze ở §3.5;
  T9-249 phán khi #207 chết).
- **E-247: LẦN GHÌM #10 TRÊN #206 — ĐỀ XUẤT (parent quyết FINAL).**
  Run B 6 mẫu CEIL liên tiếp cả hai sampler 04:46:59–04:51:59Z, máy nhàn
  (load1 0,11–0,77; 0 B2 spike trong cửa sổ run); run A (3 mẫu) + mẫu đơn
  (1 mẫu) là cùng hiện tượng ghìm trên #206, KHÔNG đếm riêng (tối đa 1
  lần ghìm/boot — tiền lệ #195/#199/#200). **T5-248 §3 đề xuất cùng #10
  với cùng run B.** E-247 VẪN MỞ cho tới khi parent chấp nhận #10 (§4).
- **RAM min đợt 247 (cửa sổ đầy đủ) = 193.328 kB main / 163.380 kB live
  — ĐÍNH CHÍNH số frozen của T9-247 (462.296/496.848). LIVE 163.380 kB
  THẤP HƠN KỶ LỤC ĐỨNG 180.792 kB (đợt 243) — KỶ LỤC MỚI TRÊN SAMPLER
  LIVE (thấp hơn kỷ lục 17.412 kB; cũng thấp hơn mẫu 169.860 kB đợt 210
  chưa quyết 6.480 kB).** Main 193.328 kB KHÔNG phá kỷ lục. Parent xác
  nhận quy ước kỷ lục (xem §2).
- **RAM min đợt 248 (frozen) = 525.748 kB main / 533.580 kB live**
  (@06:01:52Z/51Z, #207) — KHÔNG phải kỷ lục (xem §2).
- **Boot: #206 chết 05:26:19Z (sống 6.909 s); reboot #206→#207 lần 26,
  9m32s TRƯỚC khi mở đợt.** Reboot KHÔNG giết daemon T9-248 (chưa chạy
  lúc đó) — nhưng 4 daemon T9-247 đã chết TRƯỚC reboot: sampler ngừng
  05:05:59Z/57Z, watcher-247 (T56) poll cuối 05:06:25Z, driver im từ
  mid-247 04:09:18Z — **sự kiện runtime ~05:06Z, KHÔNG phải reboot**
  (T5-248 §2d + T56-248 đồng thuận; nguyên nhân chưa xác định được trên
  đĩa — cùng mẫu gián đoạn runtime 03:29–03:33Z đợt 247).
- **4 daemon pid cũ của T9-247 (sampler 1996, live 1997, b2watch 1998,
  driver 1999) — ĐÃ CHẾT khi T9-248 kiểm (không còn /proc/* lúc
  05:39:12Z; reboot 05:26:19Z đã giết phần còn lại — xem §9).** T9-248
  KHÔNG cần kill thêm; launch sampler mới 05:41:51Z trên #207 (sampler
  v2 — lần thứ 4 liên tiếp: 245, 246, 247, 248).
- **B2 #57 (đợt 247, hoàn chỉnh) = 427 spike** (416 frozen + 11 sau
  freeze 04:10:42–04:19:08Z). **ĐÍNH CHÍNH T5-248 §2d:** T5 ghi "B2 #57
  full = 422 (frozen 416 + 6 sau freeze)" — SAI (nhầm frozen in-log 411
  thành 416; đúng: 422−411 = 11 sau freeze; tổng 416+11 = 427 — xem §5).
  **B2 #58 (đợt 248, frozen) = 392 spike. Live-check #65 (đợt 247, hoàn
  chỉnh) = KHÔNG ĐẠT** (150 mẫu, max 4.448.924 kB = 70,7% GUARD, 0 ≥
  GUARD; tổng live = 6.613). **Live-check #66 (đợt 248, frozen) = KHÔNG
  ĐẠT** (86 mẫu, max 3.974.752 kB = 63,2% GUARD, 0 ≥ GUARD; tổng live =
  6.699). **Birefnet: 0 WOULD-FIRE, tổng FIRE giữ 2.**
- **ENOSPC (driver T9):** close-247 05:30Z **TÁI TẠO = 0** (probe KHÔNG
  BAO GIỜ chạy — driver T9-247 chết ~05:06Z; đếm lại journal #207 tới
  05:30:00Z/05:30:59Z đều 0 — xem §6); open-248 05:41:51Z (#207) = **3**;
  mid-248 07:07:16Z (#207) = **79** (DEFERRED 2× bởi W1b). Headroom
  **0/0** (mở + giữa). **ENOSPC #206 = UNDETERMINED** (T2-248 §2 đồng
  thuận: quan sát cuối 28 @ mid-247 04:09:18Z; đuôi mù 4.621 s; journal
  #206 đã mất).
- **T9 tự báo 0 lần ghi phi-append trong cửa DECODE (S1/D1) và 0 lần
  trong cửa W1 (W1a/W1b) đợt này (parent phán — §8):** mọi lần ghi của
  T9 đều ngoài cửa, có kiểm gate riêng từng lần; mid-248 probe bị W1b
  chặn thì ĐÃ CHỜ (DEFERRED 2×) chứ không ghi trong cửa. Lớp đo đạc đứng
  (sampler/b2watch append theo cadence) được MIỄN TRỪ theo lệ
  (p)-204..208 — 82 mẫu + 190 spike trong cửa DECODE, 13 mẫu + 5 spike
  trong cửa W1 (xem §7).
- **Chuỗi W1 0-vi-phạm: GIỮ 0 — T9 KHÔNG ĐỀ XUẤT khởi động lại.**
  Điều kiện KHÔNG thỏa: **P1 tự báo 2 vi phạm W1** (F-248-P1-2: 2 file
  ghi trong W1a 07:00:09Z; F-248-P1-3: LIMITS P1 ghi/sửa 4 lần trong
  W1b) — T4 scan + T9 kiểm stat độc lập corroborate F-248-P1-2.
  (Tiền lệ (i)-247: T9 không ghi không đủ để khởi động lại khi có vi
  phạm khác trong đợt.)

## §1. Sampler — 86 main / 86 live, 1 boot, 0 reboot trong đợt

- Tổng mẫu (log đóng băng): **86 main** (05:41:51Z–07:06:56Z) / **86 live**
  (05:41:51Z–07:06:52Z). Daemon T9-248 khởi động 05:41:51Z (cả hai) trên
  boot #207; KHÔNG có reboot trong đợt (btime 1796621179 không đổi từ
  lúc mở tới lúc freeze).
- Boot **#207** (`e6adf81d-…`): n=86/86, min avail 525.748 / 533.580,
  max 3.974.604 / 3.974.752, mean 1.708.030,4 / 1.739.013,5; gateA 71/86 /
  74/86; ceil 0/0; load1 max 8,39 / 8,39; <512k 0/0; <300k 0/0;
  bal min 1.895.540 / 1.895.540, max 5.209.328 / 5.209.328.
- TOP GAPS (main): **61 s** ×5 (jitter 1 s — 05:49:51→05:50:52Z,
  06:16:52→06:17:53Z, 06:31:53→06:32:54Z, 06:41:54→06:42:55Z,
  06:59:55→07:00:56Z); live: 61 s (06:29:51→06:30:52Z), còn lại ≤ 60 s.
  **Không có khe reboot** (đợt 248 không reboot giữa đợt — khác 247).
- **#207: 0 mẫu CEIL** trong 86 mẫu/sampler; bal≥6M rows: 0/0. Max bal
  5.209.328 (80,84% CEIL) @06:09:52Z main / 06:09:51Z live (load 0,46).
  Mẫu cuối lúc freeze: main 07:06:56Z avail 2.079.056 bal 4.286.540
  load1 0,66; live 07:06:52Z avail 2.339.032 bal 4.195.088 load1 0,63.
- Cửa sổ đợt 248 mù 6 phút đầu (05:35:51–05:41:51Z — sampler chưa chạy;
  đợt mở trên #207 đã sống 572 s lúc mở, T01-248 §2).

## §2. RAM-min — 247 (đầy đủ): 193.328 / 163.380 (KỶ LỤC MỚI live); 248 (frozen): 525.748 / 533.580

- Cửa sổ đầy đủ đợt 247 [02:35:51Z, 05:35:51Z): main min **193.328 kB**
  @04:49:59Z, boot #206, bal 6.443.824 (CEIL đúng), load 0,51; live min
  **163.380 kB** @04:51:57Z, boot #206, bal 6.443.824 (CEIL đúng), load
  0,28. (Cả hai mẫu đều trong log T9-247 sau freeze 04:10:39Z — cùng mẫu
  đính chính như B2 #56 đợt 246 và live #64; đối chiếu §1 T9-247:
  min trong log T9-247 đóng băng là 592.500/593.472.)
- **KỶ LỤC MỚI (live): 163.380 kB < 180.792 kB (đợt 243) — thấp hơn
  17.412 kB.** Cũng thấp hơn mẫu 169.860 kB đợt 210 (chưa quyết
  record-or-not — nợ đứng) 6.480 kB. Main min 193.328 kB cao hơn kỷ lục
  12.536 kB — KHÔNG phá kỷ lục. **Lưu ý quy ước:** T9-247 §2/§11 so cả
  hai sampler với cùng số kỷ lục 180.792 kB (main +281.504, live
  +316.056 ở đợt 247 frozen) — theo quy ước đó, live 163.380 kB là kỷ
  lục mới. Nếu parent quy ước kỷ lục chỉ tính trên sampler main, thì
  kỷ lục GIỮ 180.792 kB (main) và live 163.380 kB là kỷ lục riêng
  sampler live — parent quyết FINAL ở §14.2-248. T5-248 §2a ghi cùng
  hai số minavail 193.328/163.380 (KHỚP).
- Các band RAM<512k (log T9-247 đóng băng + sau freeze, #206): main 26
  mẫu (3 dải: 04:32:58–04:37:59Z n=6; 04:42:59–04:53:59Z n=12;
  04:58:59–05:05:59Z n=8); live 26 mẫu (cùng 3 dải, ±2 s). <300k: main
  15 / live 16 mẫu. (Trong cửa sổ đầy đủ đợt 247: thêm 0 mẫu <512k từ
  log T9-246 — min ở đó là 462.296/496.848.)
- Max avail (cửa sổ đầy đủ đợt 247): 4.451.220 kB @02:51:07Z (#205, main)
  / 4.448.924 kB @02:51:06Z (#205, live) — KHÔNG ĐỔI so với bản frozen
  (max nằm trong tập frozen).
- Cửa sổ đợt 248 (frozen) [05:35:51Z, freeze 07:07:50Z): main min
  **525.748 kB** @06:01:52Z, boot #207, bal 4.835.352, load 3,71; live
  min **533.580 kB** @06:01:51Z, boot #207, bal 4.835.352, load 3,71.
  **KHÔNG phải kỷ lục** (cao hơn kỷ lục mới 163.380 kB tới 362.368 kB
  main / 370.200 kB live; cao hơn kỷ lục cũ 180.792 kB tới 344.956 kB).
  Max avail: 3.974.604 kB @05:45:51Z (main) / 3.974.752 kB @05:45:51Z
  (live). <512k: 0/0; <300k: 0/0 (log T9-248 đóng băng).

## §3. Pin — #206 KĐDK (đề xuất FINAL); #207 chưa phán

### Tiêu chí pin-cuối (áp dụng nhất quán từ #194/#195/#196/#198/#199/#202)

- (C1) Mẫu cuối: dưới CEIL với gap đáng kể VÀ đang rơi/đứng (không leo về
  CEIL) → hướng KHÔNG GHIM; ở CEIL (gap 0) → hướng GHIM (xét thêm giới hạn
  xả trong đuôi mù).
- (C2) Tái ghim tại max-rise (tốc độ leo BỀN VỮNG quan sát được trên chính
  boot đó) so với đuôi mù off40: tái ghim > đuôi ở CẢ HAI sampler → KHÔNG
  GHIM theo tiêu chí này; hệ số là biên.
- (C3) Burst cần so với burst-max #173 (9.200 kB/s — tốc độ burst theo giây
  nhanh nhất từng quan sát): > 1,0× ở CẢ HAI sampler → ủng hộ KHÔNG GHIM;
  chia rẽ (< 1,0× ở một sampler) → tiêu chí này mơ hồ, verdict dựa vào C1+C2.
- (C4) Độ nhạy khung đồng hồ: verdict phải đứng trong toàn bộ khoảng offset
  tường-nhanh hợp lý (33–40 s, theo T2-242/T2-243 ~35–37 s); verdict nào đảo
  chiều trong khoảng đó là mong manh.

### 3.1 Pin-cuối #206 — KHÔNG ĐỦ DỮ KIỆN (KĐDK) — ĐỀ XUẤT

- Nguồn: log T9-247 main + live trên #206 (n=94/94, 03:32:56Z–05:05:59Z/
  57Z) — ĐẦY ĐỦ từ mẫu đầu tới lúc sampler ngừng (chỉ mù 106 s đầu đời
  + 1.220 s đuôi cuối đời). Script `t9-248-pin206.py` →
  `t9-248-pin206.out` (1.459 B — xem §12).
  **T5-248 đếm độc lập (`t5-248-pin206.py`, 37 PASS/0 FAIL) — KHỚP TỪNG
  SỐ với T9** (xem bảng dưới; T5-248 §2a/§2c). T5 chạy script chính thức
  05:49:45Z, SAU khi T9 công bố `t9-248-pin206.out` lúc 05:43Z, và đếm
  lại độc lập từng con số trước khi đọc file out của T9.
- Số liệu (cả hai sampler KHỚP):

| | T9-247 main | T9-247 live |
|---|---|---|
| n / khoảng | 94, 03:32:56Z–05:05:59Z | 94, 03:32:56Z–05:05:57Z |
| CEIL-samples | 10 | 10 |
| maxbal | 6.443.824 (**100,00%**) | 6.443.824 (**100,00%**) |
| minavail | 193.328 @04:49:59Z | 163.380 @04:51:57Z |
| first | 03:32:56Z bal 5.132.264 avail 1.335.480 load1 3,46 | 03:32:56Z bal 5.132.264 avail 1.335.500 load1 3,46 |
| last | **05:05:59Z bal 6.440.204 (99,94%) avail 221.896 load1 0,15 gap 3.620** | **05:05:57Z bal 6.440.204 (99,94%) avail 224.724 load1 0,15 gap 3.620** |
| max-rise | 385.276 kB/phút (03:41:57→03:42:57Z) | 385.276 kB/phút (03:41:56→03:42:56Z) |
| max-fall | −1.520.776 kB/phút (03:33:56→03:34:56Z) | −1.520.776 kB/phút (03:33:56→03:34:56Z) |
| last-pair-rise | **+61.916 kB/phút (ĐANG LEO vào lúc mẫu cuối)** | **+61.916 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **1.220 / 1.253 / 1.260 s** | **1.222 / 1.255 / 1.262 s** |
| tái ghim (max-rise) | **1 s = 0,0× đuôi off40** | **1 s = 0,0× đuôi off40** |
| tái ghim (last-pair-rise) | 4 s | 4 s |
| burst cần / burst-max #173 | **2,9 kB/s = 0,00×** | **2,9 kB/s = 0,00×** |
| bal≥6M | 31 (04:30:58–05:05:59Z) | 31 (04:30:57–05:05:57Z) |
| CEIL runs | [3, 6, 1] | [3, 6, 1] |

- UNION n=188, CEIL-samples=20, maxbal=6.443.824, minavail=163.380.
- Đầu đời mù 106 s (sinh 03:31:10Z → mẫu đầu 03:32:56Z; wall-corrected
  ~73 s) — không ảnh hưởng pin-cuối (chỉ xét cuối đời).
- **Đuôi mù cuối đời 1.220 s (naive) / 1.260 s (off40):** sampler ngừng
  05:05:59Z, boot chết 05:26:19Z. Đây là đuôi mù dài nhất kể từ khi đo
  pin (gấp ~31× đuôi #205: 40 s; gấp ~111× đuôi #200: 11 s).
- Diễn biến cuối đời: balloon leo từ ~2,21M (đầu đời) lên ≥6M lần đầu
  04:30:58Z, chạm trần lần đầu 04:35:59Z, rồi dao động 5,80M–CEIL trong
  35 phút cuối với 10 mẫu CEIL; mẫu cuối 6.440.204 (99,94%) đang LEO
  +61.916 kB/phút. Balloon co giãn mạnh theo tải (max-fall −1,52M
  kB/phút ngay sau boot; xả ~590k/phút sau run CEIL đầu).
- Áp tiêu chí: (C1) mẫu cuối dưới CEIL nhưng gap KHÔNG đáng kể (3.620 kB
  = 0,06% CEIL) VÀ đang LEO (+61.916 kB/phút) — không thỏa nhánh KHÔNG
  GHIM (gap đáng kể + đang rơi/đứng); cũng không thỏa nhánh GHIM (gap ≠
  0, rise ≠ 0 — khác #200: gap 0, last-pair-rise 0). Hướng GHIM-leaning
  nhưng KHÔNG đủ chuẩn GHIM. (C2) tái ghim ở max-rise: **1 s ≪ đuôi
  off40 1.260 s (0,0×)**; ở last-pair-rise: 4 s ≪ 1.260 s — balloon có
  thể tái ghim ~1.260 lần trong đuôi mù. Tiêu chí này KHÔNG loại trừ
  được pinning (ngược hẳn #205: 409 s = 10,2× đuôi; #201: 15,4–19,3×).
  Kết luận đứng ở mọi tốc độ leo hợp lý: ngay cả với tốc độ leo bền
  cuối đời ~21,5k kB/phút (04:52:59→05:02:59Z), tái ghim cũng chỉ ~10 s
  ≪ 1.260 s. (C3) burst cần 2,9 kB/s = **0,00×** burst-max — tầm
  thường, không loại trừ được gì (ngược #205: 7,28×/6,62×). (C4) verdict
  KĐDK đứng ở mọi offset 33–40 s (đuôi 1.220–1.262 s; tái ghim 1 s ≪
  mọi đuôi) — nhưng tính ổn định này không cứu được verdict: ở mọi
  offset đều KHÔNG đủ dữ kiện.
- **Điểm quyết định — mẫu hành vi chạm-trần-rồi-xả 3/3 lần:** sau run
  CEIL nào balloon cũng xả trong 60 s (run A 04:35:59–04:37:59Z →
  5.854.000 lúc 04:38:59Z; run B 04:46:59–04:51:59Z → 6.206.988 lúc
  04:52:59Z; mẫu đơn 05:03:59Z → 6.378.288 lúc 05:04:59Z). Với 1.220 s
  không quan sát được sau mẫu cuối, trạng thái lúc chết là KHÔNG thể
  biết: balloon có thể đã dính trần (GHIM) hoặc đã xả (KHÔNG GHIM) —
  không dữ kiện nào phân biệt hai khả năng.
- Đối chiếu tiền lệ GHIM #200: mẫu cuối = CEIL đúng cả hai sampler, gap
  0, last-pair-rise 0, đuôi mù 11/13 s, balloon lúc chết ≥ 99,34% CEIL.
  #206 không đạt bất kỳ điểm nào trong bốn điểm đó (gap 3.620, rise
  +61.916, đuôi 1.220 s). **Không thể phán GHIM.**
- **KĐDK này khác KĐDK #203:** #203 = 0 mẫu (không có dữ kiện gì); #206
  = 188 mẫu nhưng đuôi mù cuối đời 1.220 s che mất đúng khoảnh khắc
  quyết định. T9 ghi rõ để parent/T10 không gộp hai loại KĐDK.
- **Đề xuất: KHÔNG ĐỦ DỮ KIỆN (ghi rõ đuôi mù 1.220 s là nguyên nhân,
  không phải thiếu mẫu). Parent quyết FINAL.** T5-248 §2 đề xuất cùng
  verdict với cùng lập luận (T5↔T9 đồng thuận cả số đo lẫn verdict).

### 3.2 Pin-cuối #201/#202/#204/#205 — giữ verdict (không đếm lại)

- #201/#202/#204/#205 đã phán ở §14.2-246/247 (parent FINAL); log T9
  không có mẫu mới nào trên 4 boot này trong đợt 248 (daemon T9-248 chỉ
  chạy trên #207). Không thay đổi.

### 3.3 Pin #203 — KHÔNG ĐỦ DỮ KIỆN (0 mẫu sampler)

- 0 lần xuất hiện boot_id `8b01a539` trong cả 6 log T9 (T9-246/T9-247/
  T9-248 main/live — grep trực tiếp lúc 05:43Z: 0/0/0/0 đợt 247; đợt 248
  chỉ chạy trên #207). Không n, không max, không mẫu cuối, không đuôi để
  tính. Đồng thuận T01-246 §4 + T56-246 F-246-T56-1 + T9-246 §3.4 +
  T9-247 §3.4.

### 3.4 Pin-cuối #207 — CHƯA PHÁN (boot vẫn sống lúc freeze)

- Nguồn: log T9-248 main + live trên #207 tới freeze (n=86/86,
  05:41:51Z–07:06:56Z/52Z). Số liệu (cả hai sampler KHỚP): CEIL 0/0,
  maxbal 5.209.328 (80,84% CEIL — @06:09:52Z main / 06:09:51Z live),
  minavail 525.748 / 533.580, mẫu cuối 07:06:56Z/52Z bal 4.286.540
  (66,51% CEIL) / 4.195.088 (65,09% CEIL) avail 2.079.056 / 2.339.032
  load1 0,66 / 0,63. Caveat: đầu đời mù 6 phút (đợt mở 05:35:51Z → mẫu
  đầu 05:41:51Z) — không ảnh hưởng pin-cuối. **T9-249 phán pin-cuối
  #207 khi boot chết.**

## §4. E-247 — LẦN GHÌM #10 TRÊN #206 (ĐỀ XUẤT); VẪN MỞ CHO TỚI KHI PARENT CHẤP NHẬN

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon
  DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên
  tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ
  31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN).
  Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1
  trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần).

### 4.1 Trên #206 — run B là lần ghìm #10 (đề xuất)

- **Run B: 04:46:59–04:51:59Z, 6 mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler**
  (main :59 + live :57, cùng giá trị 6.443.824 từng mẫu), balloon DÍNH
  đúng CEIL suốt 6 phút, **máy nhàn: load1 0,11/0,11/0,15/0,51/0,77/
  0,28; 0 B2 spike trong cửa sổ run** (spike cuối 04:19:08Z; B2 #57
  full 427 spike, 04:xx chỉ 11 spike, tất cả trước 04:19:08Z).
- **Vì sao 6 mẫu đủ chuẩn:** dài gấp 6× run n=1 của #192 (bị bác); tương
  đương run phụ n=5 của #194/#195 (đã chấp nhận trong hồ sơ ghìm); là
  chuỗi liên tiếp trên CẢ HAI sampler (không phải chạm đơn lẻ); balloon
  xả ngay sau run (04:52:59Z → 6.206.988) — cùng mẫu #195 (xả hẳn sau
  ghìm mà vẫn chấp nhận).
- **Run A (04:35:59–04:37:59Z, 3 mẫu liên tiếp, load 0,10/0,13/0,16 —
  nhàn tuyệt đối) + mẫu đơn 05:03:59Z (1 mẫu, load 0,11): chạm-trần
  rồi xả, KHÔNG đếm riêng.** Một boot tối đa 1 lần ghìm (tiền lệ #195:
  65+dip3+run5 = 1 lần; #199: 22 mẫu = 1 lần; #200: 102 mẫu = 1 lần) —
  run A + mẫu đơn là cùng hiện tượng ghìm trên #206, không phải 2 lần
  nữa. Cả ba lần chạm nằm trong một giai đoạn gần-trần duy nhất
  04:30:58–05:05:59Z (balloon ≥6M 32/35 phút, chỉ hở 04:38:59–04:40:59Z
  dưới 6M).
- **Caveat nêu rõ để parent quyết:** load1 0,51 (04:49:59Z) và 0,77
  (04:50:59Z) ở 2/6 mẫu của run B — không "hoàn toàn nhàn" theo nghĩa
  chặt nhất (dù < 1,0 và 0 B2 spike). Nếu parent thấy ngưỡng "hoàn toàn
  nhàn" không thỏa, lần ghìm này bị bác và E-247 VẪN MỞ ở 9. T9 trình đủ
  số để parent phán, không giấu caveat. T5-248 §3 nêu cùng caveat này.
- **Tổng lần ghìm nếu parent chấp nhận: 9 → 10** (#176/#177/#178/#180/
  #187/#194/#195 + #199 thứ 8 + #200 thứ 9 + **#206 thứ 10**). E-247
  VẪN MỞ cho tới khi parent chấp nhận #10 (T9 không tự đóng E-247).

### 4.2 Trên #207 — KHÔNG có lần ghìm mới (tới lúc freeze)

- 0 mẫu CEIL trong 86 mẫu/sampler; max 80,84% CEIL — chưa chạm trần lần
  nào. Không lần ghìm mới trên #207 tới lúc freeze.

## §5. B2 #57 (đợt 247, hoàn chỉnh) + B2 #58 (đợt 248) + live-check #65/#66 + birefnet

- **B2 #57 (đợt 247, cửa sổ đầy đủ [02:35:51Z, 05:35:51Z]): 427 spike**
  (log đầy đủ T9-247 422 spike + 5 spike trong log T9-246,
  02:40:38–02:40:59Z — cả 5 đều top `find`, boot `27c587da`).
  411 frozen (T9-247 §5) + **11 sau freeze** (04:10:42, 04:10:47,
  04:10:56 + 04:18:33–04:19:08Z ×8, tất cả boot `1f81f691`).
  **Đính chính T5-248 §2d:** T5 ghi "B2 #57 full = 422 (frozen 416 + 6
  sau freeze)" — SAI: frozen in-log là 411 (không phải 416 — 416 là
  tổng frozen ĐÃ gồm 5 spike log T9-246); đúng: 422−411 = 11 sau freeze;
  tổng 416+11 = **427**.
  Caveat: b2watch chết ~05:06Z cùng đợt giám sát (xem §9) — spike
  05:06–05:35:51Z (nếu có) không quan sát được; load1 trong mẫu sampler
  04:19–05:06Z đều < 3,0 nên không spike nào được kỳ vọng trong khoảng
  đó; 427 là số spike QUAN SÁT ĐƯỢC.
- Theo giờ (#57): 02:xx **162**, 03:xx **254**, 04:xx **11**.
- Theo top comm (#57): chrome **185**, MainThread **84**, python3 **37**,
  hatch **32**, WebKitWebProces **31**, ffmpeg **27**, find **18**,
  grep **9**, apt-get **2**, ffprobe **1**, exe **1**. `ps still top` = 0.
- Theo boot (#57, từ spike header boot=): **#205 289**, **#206 138**
  (tổng 427 — KHỚP).
- **B2 #58 (đợt 248, frozen, cửa sổ [05:35:51Z, freeze 07:07:50Z)):
  392 spike** (log T9-248 đóng băng; spike đầu 05:41:51Z, cuối
  07:04:42Z — không spike nào sau 07:04:42Z: tải < 3,0 suốt ~3 phút
  cuối tới freeze).
- Theo giờ (#58): 05:xx **89**, 06:xx **298**, 07:xx **5**.
- Theo top comm (#58): chrome **207**, WebKitWebProces **83**, python3
  **51**, hatch **23**, MainThread **18**, find **6**, privsep-test-fu
  **3**, ffmpeg **1**. `ps still top` = 0.
- Theo boot (#58): **#207 392** (tổng 392 — KHỚP).
- So đợt 247: #57 hoàn chỉnh = 427 spike; đợt 248 #58 frozen = 392
  (−35 so với #57 hoàn chỉnh; đợt 248 đông hơn sau khi P3 xong driver
  06:27:44Z — spike phủ 05:41–07:04Z).
- **Live-check #65 (đợt 247, cửa sổ đầy đủ): KHÔNG ĐẠT.** Live 150 mẫu
  trong cửa sổ đợt 247 (frozen 94 + sau freeze 56, 04:10:57–05:05:57Z);
  max avail 4.448.924 kB (#205 @02:51:06Z) = 70,7% GUARD (KHÔNG ĐỔI so
  với bản frozen — max nằm trong tập frozen). **0/150 mẫu ≥ GUARD.**
  Tổng live = 6.557 + 56 = **6.613** (sau khi hoàn chỉnh #65).
  Caveat: live 05:06–05:35:51Z không quan sát được (sampler chết
  ~05:06Z) — 150 là số mẫu QUAN SÁT ĐƯỢC.
- **Live-check #66 (đợt 248, frozen): KHÔNG ĐẠT.** Live 86 mẫu trong
  cửa sổ đợt 248 tới freeze (05:41:51–07:06:52Z); max avail 3.974.752 kB
  (#207 @05:45:51Z) = 63,2% GUARD. **0/86 mẫu ≥ GUARD.** Tổng live =
  6.613 + 86 = **6.699**; tổng FIRE giữ 2 (0 WOULD-FIRE đợt 248 — không
  có `birefnet-trigger.log` trong `autotrigger-live/round248-t9/`; 86/86
  mẫu live đều `trigger=watch consec=0`).

## §6. ENOSPC — driver T9 (cho T2-248/T2-249)

- `driver-FROZEN.out` (md5 `094cd114`):
  - open-248 05:41:51Z (#207): enospc **3** (enospc-inotify 3,
    enospc-failed 3).
  - mid-248 07:07:16Z (#207): enospc **79** (cả 3 lần đếm).
  - close-248 08:30Z: CHƯA CHẠY (sau khi T9 nộp cờ; driver vẫn chạy —
    số liệu thuộc T9-249).
- **ENOSPC close-247 05:30Z = 0 (TÁI TẠO — probe KHÔNG BAO GIỜ chạy).**
  Driver T9-247 chết ~05:06Z cùng đợt giám sát (xem §9), trước cả reboot
  05:26:19Z lẫn mốc probe 05:30Z. Tái tạo bằng phương pháp của probe:
  `journalctl -b 0 --until "2026-12-07 05:30:00" | grep -c 'No space
  left on device'` = **0** (kiểm chéo `--until 05:30:59` cũng 0; không
  entry nào ≤ 05:30:59Z). Tại 05:30Z boot hiện tại là #207 (boot
  05:26:19Z) nên probe (nếu chạy) đã đếm trên journal #207 — giá trị 0
  này là số probe ĐÃ ĐO, không phải số #206. Đối chiếu: open-248
  05:41:51Z = 3; tổng hiện tại lúc T9 đóng cờ ~07:10Z = 80 (79 @ mid-248
  07:07:16Z + 1 entry sau đó).
- Đối chiếu: ENOSPC #206 FINAL = **UNDETERMINED** (T2-248 §2 — T2 đếm
  trực tiếp từ journal; số driver chỉ là đầu vào, khác mốc đo — cùng mẫu
  đợt 244/245/246/247). Lần quan sát cuối trên #206: **28 @ mid-247
  04:09:18Z** (driver T9-247); mở #206 03:32:56Z = 0; đuôi mù
  04:09:18Z → 05:26:19Z (chết #206) = 4.621 s. **Journal #206 ĐÃ MẤT**
  (`journalctl --list-boots` chỉ còn #207, entry đầu 05:26:36Z; một file
  `system.journal` duy nhất 8.388.608 B — T01-248 §1 xác nhận 7/12 điểm
  survey #206 không khôi phục được).
- Headroom inotify (`headroom-log-FROZEN.txt`, md5 `88e5c678`): open-248
  05:41:51Z (#207) **0**; mid-248 07:07:16Z (#207) **0** (cap 30.000,
  ceiling 63.737). Headroom 0/0 — về lại 0 sau mid-247 = 1 (đợt 247).
- Driver DEFERRED **2×** (first-blocked 07:05:16Z, blocked-by marker
  W1-ACTIVE repo-1, gate-clear 07:07:16Z — mid-248 probe chờ W1b đóng
  rồi mới chạy; xem §8).

## §7. DECODE / W1 — mẫu đo trong cửa (miễn trừ theo lệ đứng)

- Cửa DECODE của P3-248 (P3-248 §13.1 — nguồn chính; T4-248 poller
  corroboration, xem dưới):
  **S1 (smoke) 05:46:02–05:49:04Z**; **D1 (driver) 05:49:48–06:27:44Z**
  (long+a+b+c+d, 5/5 OK att1). Khe G1 05:49:04–05:49:48Z (44 s).
- Từ `t9-248-analyze.out` + `t9-248-live-analyze.out` (cả hai sampler
  KHỚP):
  - Sampler: S1-outer/inner **n=3, gateA 3, ceil 0**, load1 4,05–5,87;
    D1-outer/inner **n=38, gateA 31 main / 33 live, ceil 0**, load1
    0,28–6,62 (cả hai). Tổng mẫu trong cửa DECODE: **41 + 41 = 82**.
  - B2watch: S1 **n=36**, load1 max 6,24, top chrome 24 / python3 9 /
    hatch 3; D1 **n=154**, load1 max 7,05, top chrome 106 / python3 29 /
    hatch 19. Tổng spike trong cửa DECODE: **190**.
- Cửa W1 của T4-248 (chain-t4.log — nguồn chính; T4-248 chưa nộp LIMITS
  lúc T9 đóng cờ):
  **W1a (attempt1-e6adf81d) 06:59:25–07:02:05Z, rc=2**;
  **W1b (attempt2-e6adf81d) 07:03:26–07:06:54Z, rc=0** (20/20 + LOP B
  5/5 ĐẠT — lượt hợp lệ, poller thoát).
  Khe giữa hai attempt: 81 s (07:02:05–07:03:26Z).
  - Sampler: W1a-outer/inner **n=3, gateA 1 main / 1 live, ceil 0**,
    load1 1,18–1,81 main / 0,85–1,88 live; W1b-outer/inner **n=3 main
    gateA 3 / n=4 live gateA 4, ceil 0**, load1 1,15–2,64 main /
    0,63–2,87 live. Tổng mẫu trong cửa W1: **6 main + 7 live = 13**.
  - B2watch: W1a **n=0**; W1b **n=5** (load1 max 3,23, top
    WebKitWebProces 5). Tổng spike trong cửa W1: **5** (tải ≥ 3,0 chỉ
    trong W1b 07:04:17–07:04:42Z — T4 đo yên trên cell có tải nhẹ).
- **Lớp đo đạc đứng (sampler/b2watch append theo cadence) được MIỄN TRỪ
  theo lệ (p)-204..208** — tiền lệ F-243-T9-1 (T9-243 tự báo 76 mẫu + 161
  spike trong cửa DECODE, parent MIỄN TRỪ ở (h)-243). T9-248 ghi nhận số
  mẫu/spike trong cửa như trên, **parent phán miễn trừ** (T9 không tự gán
  F-number cho lớp đo đạc đứng).
- Corroboration cửa: P3-248 §13.1 (2 cửa S1/D1 — KHỚP từng giây với
  windows.py của T9); T4-248 poller ghi 2 cửa gộp theo chu kỳ poll 45 s
  (mở 05:46:02–05:46:47Z + đóng 05:49:03–05:49:48Z; mở 05:49:48–
  05:50:34Z + đóng 06:27:28–06:28:13Z — KHỚP S1/D1 trong sai số poll);
  P3-248 §13.1 quét cửa DECODE: **S1: 6 file ngoài round248-p3** (P2 ×1,
  T4 ×2, P1 ×3); **D1: 3 sự kiện file ngoài round248-p3** (P1 ×1, T01
  ×2); repo-1: 0 file — **T9 có 0 file trong quét của P3** (mọi lần ghi
  phi-append của T9 đều ngoài cửa; log append có mtime trôi qua khỏi cửa
  nên không rơi vào quét `-newermt` theo biên cửa — xem §8). T4-248
  scan sau attempt1 ghi `round248-p1` sửa file trong W1a (xem §8).

## §8. Kỷ luật DECODE/W1 — T9 TỰ BÁO 0 LẦN GHI TRONG CỬA (parent phán)

- **T9-248: 0 lần ghi phi-append trong cửa DECODE (S1/D1) và 0 lần trong
  cửa W1 (W1a/W1b).** Mọi lần ghi của T9 trong đợt này (kiểm gate riêng
  từng lần — xem dưới) đều ngoài cửa:
  - Setup + copy script 05:41:13Z (kiểm VẮNG trong cùng lệnh — trước khi
    marker DECODE đầu tiên lên 05:46:02Z).
  - Launch 4 daemon 05:41:51Z (kiểm VẮNG trong cùng lệnh — trước marker
    05:46:02Z).
  - Script `t9-248-pin206.py` 05:43:23Z (kiểm VẮNG trong cùng lệnh).
  - Script phân tích + chạy analyze 05:43:46Z / 05:44:59Z (kiểm VẮNG
    trong cùng lệnh).
  - Freeze 07:07:50Z (kiểm VẮNG trong cùng lệnh — sau khi W1b đóng
    07:06:54Z, cách 56 s; sau D1 đóng 06:27:44Z).
  - Ghi LIMITS/.done/paths này ~07:10Z (kiểm VẮNG 07:08:25Z + kiểm lại
    07:09:03Z trong cùng lượt — xem đầu log lệnh).
- **Driver T9 KHÔNG vi phạm:** 0 lần probe trong cửa (mở 05:41:51Z
  trước S1; mid 07:07:16Z sau W1b). Mid-248 probe **DEFERRED 2×**
  (first-blocked 07:05:16Z, gate-clear 07:07:16Z) — driver CHỜ W1b đóng
  thay vì ghi trong cửa (cùng mẫu F-246-T9-2 đã sửa: lần này kiểm gate
  = chặn thật, không phải kiểm bằng mắt rồi chạy tiếp — như mid-247
  DEFERRED 4×).
- **Chuỗi W1 0-vi-phạm: GIỮ 0 — T9 KHÔNG ĐỀ XUẤT khởi động lại.**
  Điều kiện KHÔNG thỏa: **P1 tự báo 2 vi phạm W1** — F-248-P1-2 (2 file
  `headed-parity-run2-probe-results.json` +
  `headed-parity-run2-compare-results.json`, mtime 07:00:09,25Z trong
  W1a 06:59:25–07:02:05Z; nguyên nhân: `bash gate248.sh | tail -1 &&
  cp ...` — exit code của pipeline là của `tail` (luôn 0) nên `&&`
  chạy tiếp dù gate BLOCKED; T4 scan + T9 kiểm `stat` độc lập
  corroborate 2 file lúc 07:00:09Z) và F-248-P1-3 (LIMITS P1 ghi lần
  đầu + sửa 3 lần trong W1b 07:03:26–~07:07Z). T01-248 tự báo 2 lần ghi
  trong cửa DECODE S1 (vi phạm DECODE, không phải W1 — xem T01-248
  §7/§9). P3/T2/T5/T7/T8/T56 tự báo 0 vi phạm W1 (tự thân). T4 (chủ cửa)
  + P4 chưa nộp lúc T9 đóng cờ — parent/T10 phán cuối từ cờ của họ.
  (Tiền lệ (i)-247: T9 không ghi không đủ để khởi động lại khi có vi
  phạm khác trong đợt.)
- **Gián đoạn runtime ~05:06Z (đợt 247, xem §9):** không ảnh hưởng kỷ
  luật đợt 248 (T9-248 chưa chạy lúc đó). Đợt 248: không gián đoạn
  runtime nào giết daemon T9-248 (cả 4 daemon sống từ 05:41:51Z tới lúc
  freeze và sau đó).

## §9. Boot #206 / #207 — reboot trước đợt + relaunch + daemon

- Boot lúc mở đợt 248: **#207**, btime **1796621179 = 05:26:19Z**,
  boot_id **`e6adf81d-9fc8-4968-81e2-56c09a163c93`** (T9 kiểm trực tiếp
  lúc 05:39:12Z + lúc freeze 07:07:50Z — KHỚP; T01-248 §2 survey 12/12;
  T5-248/T56-248/T7-248 đồng thuận; reboot #206→#207 lần 26).
- **Reboot #206→#207 lúc 05:26:19Z, TRƯỚC khi mở đợt 9m32s, lần thứ
  26** (T01-248/T5-248/T56-248/T7-248 đồng thuận). **#206 sống 6.909 s**
  (03:31:10Z → 05:26:19Z). Đợt 248 mở trên #207 đã sống 572 s lúc mở.
  KHÔNG có reboot mới trong đợt 248 tính tới lúc nộp cờ (btime vẫn
  1796621179 lúc 07:09:03Z).
- **4 daemon pid cũ của T9-247 (sampler 1996, live 1997, b2watch 1998,
  driver 1999) — ĐÃ CHẾT khi T9-248 kiểm trực tiếp `/proc` lúc
  05:39:12Z** (cả 4 đều không còn `/proc/<pid>`). Thực tế chúng chết
  TRƯỚC reboot: sampler ngừng ghi 05:05:59Z/57Z (xem dưới) — reboot
  05:26:19Z chỉ giết phần còn lại (nếu còn). T9-248 KHÔNG kill thêm pid
  nào; ghi rõ phương pháp xác minh (đọc `/proc` từng pid + btime đã đổi
  1796621179 + uptime 12 phút lúc kiểm).
- **Giám sát đợt 247 chết ~05:06Z — SỰ KIỆN RUNTIME, KHÔNG PHẢI
  REBOOT.** Bằng chứng: sampler main mẫu cuối 05:05:59Z + live
  05:05:57Z (cả hai dừng đúng cadence 60 s — không mẫu nào 05:06:57/
  59Z); watcher-247 kiếp 2 (T56, pid 2526) poll cuối 05:06:25Z; driver
  T9-247 im từ mid-247 04:09:18Z (không có lần ghi nào sau đó); b2watch
  spike cuối 04:19:08Z (load < 3,0 sau đó nên không spike — không chứng
  minh được thời điểm chết, nhưng cùng phiên với sampler). Cả ba lớp
  giám sát độc lập chết trong cùng cửa sổ ~05:06Z, TRƯỚC reboot
  05:26:19Z đúng 20 phút — không phải reboot giết. Cùng mẫu gián đoạn
  runtime đã ghi ở 03:29–03:33Z trong T9-247 §8 (lệnh monitor nền bị
  runtime restart giết). **Nguyên nhân chưa xác định được trên đĩa**
  (nohup out 0 B, không để lại dấu vết — T5-248 §2d đồng thuận). Hệ quả:
  đuôi mù pin #206 1.220 s (§3.1); B2 #57 / live #65 / RAM-min 247 chỉ
  đếm được mẫu QUAN SÁT ĐƯỢC tới 05:05:59Z (§2/§5); ENOSPC close-247
  không bao giờ chạy (§6). T9-248 ghi vào `t9-248-pin206.py`:
  "sampler stopped 05:05:59Z (runtime event, NOT reboot)".
- T9-248 launch 05:41:51Z (gate CLEAR — chưa có marker nào lúc đó; marker
  DECODE đầu tiên lên 05:46:02Z, sau launch 4m11s):
  sampler pid 12805, live pid 12806, b2watch pid 12807, driver pid
  12808. Khe mẫu đợt 248: 6 phút đầu đợt (05:35:51–05:41:51Z, trước khi
  sampler chạy). Cả 4 daemon VẪN SỐNG lúc freeze (kiểm 07:02:35Z +
  07:07:22Z) và sau khi nộp cờ (driver close-248 08:30Z chưa chạy —
  số liệu thuộc T9-249).
- #207 VẪN SỐNG lúc freeze (btime 1796621179; tuổi ~6.811 s ≈ 1h53m31s
  lúc 07:07:50Z). **Cell #207 KHỎE lúc T56-248 đo** (POSTBOOT #207 =
  PASS đề xuất — 3 lần byte-identical 816 B / fdda0715; replay xong
  boot+11m22s, dpkg 1.519 dòng đóng băng — xem T56-248 §1; POSTBOOT
  #207 là boot PASS thứ 3 liên tiếp đề xuất sau #205/#206 đã FINAL).

## §10. Yên #113 + đối chiếu (ghi nhận, không phán)

- Yên #113 thuộc T4-248 (attempt1 rc=2 07:02:05Z + attempt2 rc=0
  07:06:54Z, 20/20 + LOP B 5/5 ĐẠT — lượt hợp lệ, poller thoát; T4 LIMITS
  chưa nộp lúc T9 đóng cờ). T9 chỉ ghi: gateA sampler 71/86 main,
  74/86 live (avail ≥ 1.048.576 kB) — không suy ra verdict yên.
- Đối chiếu chéo: T01-248 (boot #206 survey 5/12 — KHÔNG đủ 12/12,
  journal/wtmp/dpkg/history mất theo reboot; boot #207 12/12; marker
  136 → 137 đề xuất chỉ +#207, KHÔNG tính #206 — tiền lệ #202;
  GAP §175 đã append); T2-248 ((m) FINAL #206 = 1 → n 105/122; ENOSPC
  #206 UNDETERMINED → chuỗi 108 → 109; T2 xác minh trực tiếp close-247
  không chạy + journal #206 mất); T5-248 (`t5-248-pin206.py` 37 PASS/0
  FAIL — KHỚP TỪNG SỐ với T9, §3.1; replay #206 = FULL đề xuất; fold
  GIỮ #17; libevent NO candidate lần 35); T56-248 (POSTBOOT #207 PASS
  đề xuất; watcher-247 chết ~05:06:25Z — sự kiện runtime; STALE
  ĐÍNH CHÍNH 20 — (g)-247 ghi "20 → 21" là ĐẾM ĐÔI orphan T8-247);
  T7-248 (CA #79 đã phán KHÔNG TÍNH; CA #80 = run be881850 CHƯA PHÁN;
  OUTAGE MỚI #22 trong cửa sổ đầy đủ đợt 247, gap max 2.684,817 s;
  F-218 GIỮ 32); P3-248 §13.1 (2 cửa DECODE S1/D1 — KHỚP từng giây với
  windows.py của T9; quét cửa: 6 file P2/T4/P1 trong S1, 3 sự kiện
  P1/T01 trong D1; repo-1: 0 file); P1-248 (F-248-P1-2 + F-248-P1-3 tự
  báo vi phạm W1 — xem §8); P2-248 đã nộp (tone/volkey/đồng hồ —
  T9 không đối chiếu sâu); T8-248 đã nộp (tự báo 0 vi phạm DECODE/W1).
  Đã nộp lúc T9 đóng cờ (07:10Z): 10/12 luồng (P1, P2, P3, T01, T2, T5,
  T56, T7, T8 + T9 này). Chưa nộp: P4, T4 (T10/parent chốt).

## §11. Bàn giao đợt 247 (theo (m)-247) + nợ đứng

- **B2 #57 = 427 spike** (số đầy đủ cửa sổ đợt 247 từ log T9-247;
  T9-248 chạy `t9-248-b2-analyze.py` trên log đầy đủ → `t9-248-b2-
  247full.out`; 411 frozen + 11 sau freeze 04:10:42–04:19:08Z + 5 trong
  log T9-246 — xem §5). **Đính chính T5-248 §2d** ("422" — xem §5).
- **Live-check #65 = KHÔNG ĐẠT (hoàn chỉnh).** Live 150 mẫu trong cửa sổ
  đợt 247 [02:35:51Z, 05:35:51Z] (frozen 94 + sau-freeze 56 tới
  05:05:57Z); max avail 4.448.924 kB = 70,7% GUARD (KHÔNG ĐỔI — max nằm
  trong tập frozen); **0 mẫu ≥ GUARD**. Tổng live = 6.557 + 56 =
  **6.613** (sau khi hoàn chỉnh #65); #66 cộng thêm 86 → **6.699**
  (xem §5).
- **RAM min đợt 247 (cửa sổ đầy đủ) = 193.328 kB main / 163.380 kB live
  — ĐÍNH CHÍNH T9-247 §2.** Main min **193.328 kB** @04:49:59Z, boot
  #206, bal 6.443.824 (CEIL đúng), load 0,51; live min **163.380 kB**
  @04:51:57Z, boot #206, bal 6.443.824 (CEIL đúng), load 0,28. Cả hai
  mẫu đều sau freeze T9-247 (04:10:39Z) nhưng trong cửa sổ đợt 247
  [02:35:51Z, 05:35:51Z) — cùng mẫu đính chính như B2 #57 (411 → 427)
  và live #65 (94 → 150). **LIVE 163.380 kB = KỶ LỤC MỚI** (thấp hơn
  180.792 kB đợt 243 17.412 kB; thấp hơn mẫu 169.860 kB đợt 210 chưa
  quyết 6.480 kB — xem §2; parent quyết quy ước kỷ lục ở §14.2-248).
  T5-248 §2a ghi cùng hai số minavail — KHỚP.
- **ENOSPC close-247 = 0 (TÁI TẠO)** (05:30Z, từ `journalctl -b 0
  --until 05:30:00/05:30:59` — probe không bao giờ chạy vì driver chết
  ~05:06Z; bàn giao cho T2-248; ENOSPC #206 FINAL = UNDETERMINED do
  T2-248 phán — xem §6).
- Nợ đứng chuyển T9-249: pin #207 (boot vẫn sống; 0 CEIL trong 86 mẫu
  tới freeze — theo dõi run CEIL nếu hình thành + phán pin-cuối khi
  #207 chết); ENOSPC close-248 08:30Z (driver T9-248 vẫn chạy — số liệu
  thuộc T9-249); RAM-min đợt 248 cửa sổ đầy đủ (từ log T9-248 sau
  freeze); B2 #59 + live-check #67 (T9-249, từ log T9-248 sau freeze);
  POSTBOOT #207 FINAL (parent §14.2-248); yên #113 FINAL (T4-248);
  O8 trên #207 (T8-248/T8-249); CA #80 (T7-249); OUTAGE #22 (T7-248 đã
  phát hiện trong cửa sổ đầy đủ đợt 247 — parent phán ở §14.2-248).

## §12. Giao phẩm + provenance

- LIMITS này: `docs/PHASE9_ROUND248_T9_LIMITS.md` + `.done` (0 byte) +
  `phase9-round248-t9.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Bằng chứng (`hidden_files/round248-t9/`): `ram-sampler-FROZEN.log`
  (86 dòng, md5 `66e2f7cc`), `autotrigger-live/round248-t9/ram-sampler-
  FROZEN.log` (86 dòng, md5 `3d4add3e`), `b2-spikes-FROZEN.log` (5.488
  dòng, md5 `c8523929`), `driver-FROZEN.out` (md5 `094cd114`) /
  `headroom-log-FROZEN.txt` (md5 `88e5c678`),
  `t9-248-analyze.out` + `t9-248-live-analyze.out` +
  `t9-248-b2-analyze.out` + `t9-248-pin206.out` (1.459 B — xem §3.1) +
  `t9-248-b2-247full.out` (xem §5/§11) +
  `t9-248-analyze-247full.out` + `t9-248-live-analyze-247full.out`
  (xem §2/§11),
  script `t9-248-pin206.py` / `t9-248-analyze.py` /
  `t9-248-live-analyze.py` / `t9-248-b2-analyze.py` / `t9-248-windows.py` /
  `t9-248-driver.sh` / `probe-once.py` / `sampler-autotrigger.py` /
  `sampler.sh` / `b2watch.sh`. Script đo (sampler/b2watch/autotrigger/
  probe-once) copy byte-for-byte từ đợt 247 (md5 khớp §12 T9-247:
  sampler.sh `3d6306ab…`, b2watch.sh `16516935…`, sampler-autotrigger.py
  `ae337f5c…`, probe-once.py `9972fe02…`).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt khác.**
- Daemon T9-248 VẪN CHẠY sau khi nộp cờ (sampler pid 12805, live pid
  12806, b2watch pid 12807, driver pid 12808 — trên #207; driver
  close-248 08:30Z chưa chạy) — **T9-249 kill 4 pid này (hoặc để reboot
  tới giết) TRƯỚC KHI khởi động sampler của mình**, tránh trùng lặp
  (cùng mẫu T9-243 §9). Log sống tiếp tục tăng sau freeze 07:07:50Z —
  số liệu sau freeze KHÔNG thuộc đợt 248 (chỉ đếm mẫu trong cửa sổ đợt).
- Mọi số trong file này đều có nguồn `*.out`/log đóng băng như trích dẫn;
  mục "KHÔNG CÓ DỮ KIỆN" là mục chưa có dữ kiện, không phải số 0. Verdict
  pin/E-247 đều là ĐỀ XUẤT — parent quyết FINAL ở §14.2-248.
