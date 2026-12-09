# PHASE9_ROUND235_T9_LIMITS.md — T9 đợt 235 (HEADROOM/ENOSPC: E-247 + PIN-CUỐI #184 FINAL + LIVE-CHECK #54 + B2 #46 + BIREFNET 84 + ENOSPC #184 FINAL / #185 / #186)

T9 đợt 235 — HEADROOM/ENOSPC. Phase 9 VCut build loop, đợt thứ 45 theo hướng mới (Editing Core — Audio Mixer). Mở lượt cron 12:35 +07 05/12/2026 (= 05:35:51Z, run c1d8e8b8). Hạn cứng 15:35:51 +07 05/12/2026 (= 08:35:51Z); hạn nộp cờ ~15:00 +07 (= 08:00Z). **Hai boot trong đợt: #185 → #186** (reboot không lên kế hoạch 07:28:53Z, xem §8.5). **#184 ĐÃ CHẾT 05:18:34Z** (sống 8.579 s) — pin-cuối #184 + ENOSPC #184 FINAL nay đủ dữ kiện để chốt.

Nguồn điều hành đợt 235: **quyết parent §14.2-234** (aggregate-234 **61.380 B / md5 `3ecd4bd9`**, parent viết trực tiếp 06:37:11Z — §14.2 TRỐNG khi T10 đóng VÀ khi parent đọc, KHÔNG phải điền sẵn, KHÔNG phải đợt sạch; T9 xác minh trực tiếp trên đĩa lúc mở ~06:41Z + kiểm lại 08:07Z, KHÔNG ĐỔI). Baseline lúc mở: GAP 1.645.807 B / `9d54ac36` / 3.007 dòng; T01-235 append §163 ~06:44Z (nay 1.662.337 B / `227730db` — xem §9).

**T9-235: 0 ứng viên vi phạm TỰ BÁO.** Một lần ghi bị ABORT đúng luật (analyzer-copy ~06:48Z, DECODE #1 mở — xem §8.3). Một điểm cận cần parent phán: probe mid-235 chạy 07:22:04Z, DECODE #2 mở 07:22:05.123Z — cách 1,1 s (gate kiểm sạch tại lúc ghi; xem §8.4 — T9 trình, KHÔNG tự báo vi phạm).

## §0. Verdict — PIN #184 KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL, đề xuất) + ENOSPC #184 FINAL = UNDETERMINED (đề xuất, T2-235 đồng thuận) + E-247 VẪN ĐÓNG + LIVE-CHECK #54 KHÔNG ĐẠT + B2 #46 = 204

- **Pin-cuối #184: KHÔNG XÁC ĐỊNH ĐƯỢC (UNDETERMINED FINAL — đề xuất, fail-closed).** 65 mẫu mỗi sampler (log đóng băng T9-234, md5 xác minh), 0 mẫu CEIL, max 86,54% @03:41:28Z, mẫu cuối 83,58% @04:45:30Z, cách CEIL 1.058.232 kB; đuôi mù tới lúc chết **1.984 s (~33,1 phút)** — tái ghim chỉ cần 200,4 s ở tốc độ leo nhanh nhất (+316.880 kB/phút), thậm chí leo phút cuối (+158.504 kB/phút) cũng chỉ cần 400,6 s. Không thể kết luận (xem §1). **T5-235 đối chiếu độc lập: 18/18 MATCH với `t9-235-pin184.out`** (T5-235 §2, bổ sung 06:57Z); **T2-235 §2 đối chiếu độc lập: KHỚP TỪNG SỐ, cả hai sampler.** Parent quyết FINAL.
- **ENOSPC #184 FINAL = UNDETERMINED (đề xuất, fail-closed — T2-235 §2 đồng thuận).** Prefreeze 93/93/93 @04:46:10Z (T9-234 §6.2 — ba grep KHỚP nhau); đuôi mù 04:46:10Z → 05:18:34Z = **1.944 s (~32,4 phút)** không quan sát được, journal mất theo reboot. Chuỗi đề xuất: **87 → 88**; tập 32 → 33; liên tiếp 22 → 23 (#162–#184). Parent quyết (xem §6).
- **E-247 trên #185 + #186 trong đợt 235: 0 mẫu CEIL** (79 mẫu chính + 80 mẫu live, hai boot). Max bal **6.214.736 = 96,45% CEIL @06:43:43Z** (#185, mẫu đầu — cả hai sampler); max #186 84,33% @07:32:43Z. Ghim quan sát được vẫn chỉ #176/#177/#178/#180 (4 lần) — không có xác nhận lần 5. **E-247 VẪN ĐÓNG** theo (d)-234 — T9 chỉ ghi nhận, KHÔNG tự phán mở lại (xem §3).
- **Live-check #54: KHÔNG ĐẠT** (live avail max 3.087.968 kB = 49,09% GUARD trên #185 @07:07:51Z; consec = 0 cả 80 mẫu; 0 FIRE; tổng live 5.114 + 80 = 5.194; tổng FIRE GIỮ 2).
- **B2 #46: 204 spike** (150 #185 + 54 #186; 68 @06:xx + 136 @07:xx; phủ ~77,2 phút ≈ 158/giờ — cao hơn 234 ~147/giờ, thấp hơn 233 ~205/giờ; caveat khe đầu đời #185 5.109 s + khe reboot 110 s không watcher). Load1 max (watcher) 5,91.
- **ENOSPC #185 (thô — FINAL thuộc T2-236): 15/15/15 @06:43:43Z → 48/48/48 @07:22:04Z** (lần cuối quan sát được trước khi #185 chết 07:28:53Z; đuôi mù 409 s). **ENOSPC #186 (thô): 1/1/1 @07:30:59Z → 16/16/16 @07:50:00Z.**
- **RAM min đợt 235: 381.048 kB (live #185 @06:53:51Z).** Chính #185 423.328 kB @06:43:43Z; #186 chính 442.648 / live 455.560 kB. Kỷ lục 196.692 kB GIỮ. RAM<512k: chính 5 / live 5 (theo boot: #185 2/4, #186 3/1).
- **Headroom: 0 / 0 / 0 / 2** (open-235 #185 / mid-235 #185 / open-235b #186 / close-235 #186); trần inotify 63.737 không đổi cả 4 lần đo. **Close-235 headroom=2 là lần đầu khác 0** — ghi nhận, không suy diễn (xem §6.3).
- **Birefnet lần 84: 0 lần chạy thành công — GIỮ.**
- **Yên #102: 1/1 ĐẠT (T4-235 — attempt2 hợp lệ, median 50,0 ms); chuỗi 0-valid 1 → 0 (đề xuất); P3' 64 → 65 (đề xuất); median n 59 → 60, mean 48,0593 → 48,0917; sổ đề xuất 183/186, occ 271/290, CHƯA THĂNG CẤP.**
- **FULL PASS đợt 235: KHÔNG** (P2 tone 1/56 VƯỢT — chuỗi 0/56 đứt sau 5 đợt sạch; các ứng cử viên vi phạm W1/DECODE còn chờ parent phán — xem §8).
- **Reboot #185 → #186 lúc 07:28:53Z** (không lên kế hoạch, lần thứ 5 liên tiếp có reboot giữa đợt — #181/#182/#183/#184/#185 đều chết giữa đợt hoặc lúc đóng; #185 sống 7.839 s). Reboot giết cả 4 daemon T9 + exec sleep của T9; T9 khởi động lại daemon trên #186 lúc 07:30:43–07:30:59Z (gate sạch) — 1 mẫu chính bị mất (07:29:43Z), khe đo 113–118 s.

### 0.1 Đính chính đơn vị — T2-235 "sửa" SAI, số của T9-235 ĐÚNG (xem §1.3)

- T2-235 §2 viết: file `t9-235-pin184.out` ghi "494.0 kB/s = 29638 kB/min" là "cùng kiểu lệch đơn vị", giá trị đúng là "494 B/s = 29,64 kB/phút". **Khẳng định này của T2 SAI về số học.** Balloon đo bằng kB (/proc/meminfo): gap 960.268 kB / 1.944 s = **493,96 kB/s**; ×60 = **29.638 kB/phút**. Dòng trong `.out` của T9 ("494.0 kB/s = 29638 kB/min") là NHẤT QUÁN và ĐÚNG. T2 đã chia thêm 1.000 lần không có cơ sở (muốn ra "494 B/s" thì gap phải tính bằng byte, nhưng gap đang tính bằng kB).
- Cùng lỗi ở #183: T2-235 viết T9-234 "251,0 kB/s = 15.057 kB/phút" là sai, đúng là "251 B/s = 15,06 kB/phút". Kiểm lại: gap #183 880.604 kB / 3.509 s = **250,98 kB/s**; ×60 = **15.059 kB/phút** — số T9-234 in ra là ĐÚNG (chênh 0,07% do làm tròn, xem §1.3); "251 B/s" của T2 sai 1.000×.
- **Verdict KHÔNG đổi dù dùng đơn vị nào:** tỉ lệ quyết định là climb-nhanh-nhất / sustained-cần-thiết, tính bằng cùng đơn vị kB/phút: #184 316.880 / 29.638 = **10,7×** (chính tỉ lệ T2 tự ghi — chứng tỏ tỉ lệ của T2 đúng, chỉ nhãn đơn vị của T2 sai). T9 ghi rõ để parent khỏi bị dẫn bởi nhãn sai khi đọc T2-235 §2. T5-235 không mắc lỗi này (T5 ghi đúng "533,4 kB/s" và "32.004 kB/phút").

## §1. Pin-cuối #184 — KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL — đề xuất, fail-closed)

### 1.1 Số liệu (`t9-235-pin184.py` — `t9-235-pin184.out`; từ 2 log đóng băng T9-234)
- Frozen log md5 xác minh trước khi đếm: chính `c079b4ec…` / live `60538644…` — KHỚP T9-234 §10.2 (T9-235 đã chạy `md5sum` trực tiếp trên 2 file trước khi đếm: chính `c079b4ec30522d520ce21b9d5a970f9c`, live `605386441f1894e0b56e81acf714b5e5`; b2-spikes-FROZEN `25346e58…`, headroom-FROZEN `def7d622…` cũng khớp).
- Chính: **65 mẫu** #184, 03:41:28Z–04:45:30Z. **0 mẫu == CEIL.** Max bal **5.576.376 = 86,54% CEIL @03:41:28Z** (load1 0,84). Mẫu cuối @04:45:30Z: bal **5.385.592 = 83,58%**, avail 1.206.660, load1 0,29.
- Live: **65 mẫu** #184, 03:41:28Z–04:45:28Z. **0 mẫu == CEIL.** Max bal **5.576.376 = 86,54% @03:41:28Z**. Mẫu cuối @04:45:28Z: bal 5.385.592 = 83,58%, avail 1.219.788, load1 0,29.
- Khoảng cách tới CEIL lúc mẫu cuối: **1.058.232 kB** (cả hai sampler).
- Tốc độ leo 60 s nhanh nhất trên #184: **+316.880 kB/phút** (04:35:30Z→04:36:30Z chính; 04:35:28Z→04:36:28Z live) — tái ghim ở tốc độ đó cần **200,4 s**.
- Đuôi mù (wall): mẫu cuối chính 04:45:30Z vs btime #185 05:18:34Z = **1.984 s (33,1 phút)** (live 1.986 s). Đuôi mù thật ~1.951 s sau khi trừ lệch đồng hồ ≥33 s — vẫn cùng bậc.
- Kiểm burst cực đoan: chỉ cần **533,4 kB/s sustained trong 1.984 s = 0,058× burst #173** là đủ ghim (32.003 kB/phút — chậm hơn mọi tốc độ leo quan sát được trên #184). Burst 9.200 kB/s × 1.984 s = 18.252.800 kB >> gap 1.058.232 kB. Ngay cả ở tốc độ leo phút cuối (+158.504 kB/phút, 04:44:30Z→04:45:30Z) tái ghim cũng chỉ cần ~400,6 s << 1.984 s (T5-235 §2 tính độc lập, khớp).
- Bal ≥ 6M: 0 mẫu mỗi sampler; avail<512k: 1; avail<300k: 0.
- Đọc tay ngoài log sampler (T9-234 §5.1 @04:46:10Z): bal 5.483.556 = 85,10%, avail 1.063.244 kB — gap 960.268 kB, đuôi mù từ đó 1.944 s, tái ghim 181,8 s ở tốc độ leo nhanh nhất (tỉ lệ 10,7×). Không rút ngắn đuôi mù đáng kể (chỉ 40 s).

### 1.2 Verdict
- **Pin-cuối #184 = KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL, đề xuất).** Giống #181/#183 (UNDETERMINED), không giống #180/#182 (KHÔNG GHIM — gap lớn + đuôi mù ngắn): #184 có gap VỪA (1.058.232 kB) nhưng đuôi mù DÀI (1.984 s = 9,9× thời gian tái ghim 200,4 s). Balloon lúc mẫu cuối đã 83,58% và ĐANG LEO (+158.504 kB/phút phút cuối; đọc tay 40 s sau đã 85,10% — vẫn leo vào đuôi mù). Trong 33,1 phút không quan sát được, balloon hoàn toàn có thể đã chạm CEIL rồi xả. Không có cách nào loại trừ.
- Ranh giới: verdict dựa trên 65 mẫu mỗi sampler (03:41–04:45Z 05/12) + 1 đọc tay @04:46:10Z; toàn bộ đời #184 ngoài cửa sổ đó (02:55:35–03:41:28Z đầu đời 2.753 s + 04:45:30Z–05:18:34Z cuối đời 1.984 s) không có sampler nào. Không có nguồn dữ liệu balloon nào khác cho #184 (journal mất theo reboot; T4/P3/T5 không đo balloon). **T5-235 đối chiếu độc lập 18/18 MATCH; T2-235 §2 đối chiếu cùng các số (65 mẫu, max 86,54%, gap 1.058.232 kB, đuôi 1.984 s, leo nhanh nhất +316.880 kB/phút, tái ghim 200,4 s).**
- So sánh tiền lệ (chuỗi pin): #183 UNDETERMINED FINAL (parent (d)-234, CHÍNH THỨC); #182 KHÔNG GHIM FINAL (parent (d)-233, CHÍNH THỨC; T5-234 đối chiếu 20/20); #181 UNDETERMINED FINAL (parent (d)-233, CHÍNH THỨC); #180 KHÔNG GHIM FINAL; #178 UNDETERMINED FINAL; #179 KHÔNG GHIM; #176/#177 KHÔNG GHIM.

### 1.3 Đính chính đơn vị của T2-235 (chi tiết — xem §0.1)
- Số học đầy đủ: #184: 960.268 kB / 1.944 s = 493,96 kB/s = 29.638 kB/phút (T9 in "494.0 kB/s = 29638 kB/min" — ĐÚNG). 1.058.232 kB / 1.984 s = 533,38 kB/s = 32.003 kB/phút (T9 in "533.4 kB/s = 32003 kB/min" — ĐÚNG). #183: 880.604 kB / 3.509 s = 250,98 kB/s = 15.059 kB/phút (T9-234 in "251,0 kB/s = 15.049 kB/phút" — ĐÚNG trong 0,07%; T2-235 viết "251 B/s = 15,06 kB/phút" — SAI 1.000×).
- Nguồn gốc lỗi của T2 (T9 phỏng đoán, không phán): T2 có thể đã nhầm kB (đơn vị /proc/meminfo) với byte khi chia gap cho thời gian. Tỉ lệ 10,7× mà chính T2 ghi ("thấp hơn 10,7× so với climb nhanh nhất") chỉ đúng khi dùng 29.638 kB/phút (316.880 / 29.638 = 10,69) — nếu dùng "29,64 kB/phút" của T2 thì tỉ lệ phải là ~10.700×. Nội bộ T2 tự mâu thuẫn; nhãn đơn vị sai, tỉ lệ đúng.
- T5-235 §2 ghi đúng cả hai đơn vị ("533,4 kB/s" và "32.004 kB/phút") — không mắc lỗi này. **Kết luận: verdict UNDETERMINED không đổi; chỉ nhãn đơn vị trong T2-235 §2 cần đính chính.**

## §2. Pin-cuối #183 — đối chiếu đã xong ở 234 (không làm lại)

- Parent (d)-234 đã quyết CHÍNH THỨC: **pin #183 = KHÔNG XÁC ĐỊNH ĐƯỢC FINAL** (theo T9-234 §1). **T5-234 §3 đối chiếu độc lập: 14/14 MATCH với T9-234** (60 mẫu mỗi sampler, 0 CEIL, max 91,62%, gap 880.604 kB, đuôi mù 3.509 s). T9-235 KHÔNG đếm lại — ghi nhận đối chiếu đã khớp, giữ nguyên.

## §3. E-247 trên #185 + #186 trong đợt 235 — 0 mẫu CEIL (quan sát được); VẪN ĐÓNG

Hằng số: CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; SAG−1 = 6.247.216 kB; giá trị sàn 6.378.288 kB (= CEIL − 65.536).

### 3.1 Trên #185 trong đợt 235 — 0 mẫu CEIL (46 mẫu chính + 47 mẫu live)
- Max bal **6.214.736 = 96,45% CEIL @06:43:43Z** (chính; live cùng giá trị @06:43:43Z), avail 423.328/415.552 kB, load1 1,19. Cách CEIL **229.088 kB** ngay từ mẫu đầu — **suýt chạm cao nhất kể từ #181 (99,09% đợt 232)** và cao hơn mọi max của #182 (75,54%), #183 (91,62%), #184 (86,54%).
- Mẫu thứ hai @06:44:43Z: bal 6.067.424 = 94,16% — vẫn ≥ 6M; sau đó xả mạnh: 06:45:43Z bal 4.166.880 = 64,66% (xả ~1,9M kB trong ~2 phút). Hình răng cưa sau đó: leo/xả quanh 49–84% tới lúc chết; không lần nào chạm lại 6M.
- Mẫu cuối #185 @07:28:45Z (chính): bal 4.795.216 = 74,42%, avail 1.513.924 kB, load1 1,35. Live @07:28:51Z: bal 4.795.216 = 74,42%, avail 1.547.436 kB. Mẫu cuối chỉ cách lúc chết (07:28:53Z) **8 s (chính) / 2 s (live)** — đuôi mù cuối đời #185 praktisch bằng 0 (khác hẳn #184: 1.984 s).
- Bal ≥ 6M: **2 mẫu** mỗi sampler (06:43:43Z + 06:44:43Z). 0 mẫu == CEIL, 0 mẫu == SAG−1, 0 mẫu == sàn.
- **Khe mù đầu đời #185: 05:18:34Z–06:43:43Z (5.109 s ≈ 85,2 phút):** không sampler T9 nào chạy (đợt mở 05:35:51Z; T9 bắt đầu setup 06:41Z, launch 06:43:43Z sau khi W1/DECODE chặn — xem §8.2; khe này dài hơn cả khe đầu đời #184: 2.753 s). Balloon lúc 06:43:43Z đã ở 96,45% — thời điểm leo/xả trước đó KHÔNG quan sát được; không loại trừ #185 đã chạm CEIL trong khe này. E-247 trên #185 chỉ tính những gì quan sát được (0 CEIL trong 46/47 mẫu).

### 3.2 Trên #186 trong đợt 235 — 0 mẫu CEIL (33 mẫu mỗi sampler)
- Max bal **5.433.756 = 84,33% CEIL @07:32:43Z** (chính; live cùng giá trị @07:32:44Z), avail 1.088.540/1.088.064 kB, load1 0,55. Mẫu đầu #186 @07:30:43Z: bal 5.096.808 = 79,10% — balloon đã cao ngay 110 s sau khi boot (khe reboot 07:28:53–07:30:43Z = 110 s không quan sát được).
- Mẫu cuối #186 @08:02:45Z (chính): bal 5.263.528 = 81,68%, avail 1.416.748 kB, load1 1,06. Live @08:02:44Z: bal 5.205.548 = 80,78%, avail 1.464.324 kB.
- Bal ≥ 6M: **0 mẫu** mỗi sampler. 0 mẫu == CEIL, 0 mẫu == SAG−1, 0 mẫu == sàn. Hình răng cưa 62–84% suốt cửa sổ quan sát.

### 3.3 Vị thế E-247
- E-247 VẪN ĐÓNG ((d)-234). Ghim quan sát được: #176 (228), #177 (229), #178 (230), #180 (231 — 4 mẫu CEIL) — **#179, #181, #182, #183, #184, #185, #186 (tới lúc đóng băng 235) là 7 boot không có ghim quan sát được** (với caveat khe mù: #185 khe 5.109 s đầu đời, #186 khe 110 s đầu đời, #184 khe 2.753 s đầu đời + 1.984 s cuối đời, #183 khe 568 s đầu đời + 3.509 s cuối đời).
- Suýt chạm cao nhất đợt: 96,45% trên #185 @06:43:43Z (cao nhất kể từ 99,09% của #181 đợt 232; cao hơn 91,62% của #183 và 86,54% của #184). T9-236 theo dõi #186 có ghim tiếp không (nếu #186 còn sống sang 236) + khe đầu đời #185 (5.109 s) là nợ quan sát — không có cách nào lấp lại.

## §4. Birefnet lần 84 — 0 lần chạy thành công — GIỮ

- Không chạy thủ công (chẩn đoán xong đợt 210). Autotrigger dry-run: trigger=watch consec=0 cả 80/80 mẫu live (xem §7.2); 0 WOULD-FIRE, 0 FIRE; không có file `birefnet-trigger.log` trong `autotrigger-live/round235-t9/` (xác minh lúc đóng băng — chỉ có `ram-sampler.log` + `ram-sampler-FROZEN.log` + thư mục rỗng `round235-t9/` còn sót từ lần sửa đường dẫn lúc launch, xem §8.2).
- **Tổng số lần chạy thành công GIỮ 0; lần thử 84.**

## §5. RAM — min 381.048 kB (live #185); kỷ lục GIỮ

### 5.1 Theo từng boot (KHÔNG trộn số #185 với #186)
- **Chính #185:** 46 mẫu, 06:43:43Z–07:28:45Z. Min **423.328 kB @06:43:43Z** (bal 6.214.736 = 96,45%, load1 1,19); max 3.125.424 kB @07:07:44Z (bal 3.165.572, load1 5,05); mean 1.656.739,4 kB. load1max 5,69. bal min 3.165.572 / max 6.214.376 kB. bal==0: 0; sag=0; floor=0; <300k: 0; <512k: 2.
- **Live #185:** 47 mẫu, 06:43:43Z–07:28:51Z. Min **381.048 kB @06:53:51Z** (bal 4.531.420 = 70,32%, load1 3,36); max 3.087.968 kB @07:07:51Z; mean 1.614.253,8 kB. load1max 5,55. <300k: 0; <512k: 4.
- **Chính #186:** 33 mẫu, 07:30:43Z–08:02:45Z. Min **442.648 kB @07:56:45Z** (bal 5.117.612 = 79,41%, load1 1,01); max 2.336.616 kB @07:54:45Z; mean 1.218.910,4 kB. load1max 4,25. bal min 4.013.600 / max 5.433.756 kB. <300k: 0; <512k: 3.
- **Live #186:** 33 mẫu, 07:30:44Z–08:02:44Z. Min **455.560 kB @07:46:44Z** (bal 4.599.664 = 71,39%, load1 3,95); max 2.336.616 kB @07:54:44Z; mean 1.218.280,4 kB. load1max 4,25. <300k: 0; <512k: 1.
- **Kỷ lục 196.692 kB GIỮ** (min thấp nhất đợt 381.048 kB, cao hơn kỷ lục >184k).
- Khe hở lớn nhất giữa các mẫu: **118 s** (chính, reboot #185→#186: 07:28:45Z→07:30:43Z — 1 mẫu chính bị mất 07:29:43Z) / **113 s** (live: 07:28:51Z→07:30:44Z); các khe 61 s ×4 do trôi đồng hồ như các đợt trước. Không mất mẫu nào khác (79 + 80, 0 khe reboot ngoài lần reboot trên).
- RAM<512k — chính **5 mẫu** (#185 2 + #186 3); live **5 mẫu** (#185 4 + #186 1). Theo boot: #185 chính 2 / live 4; #186 chính 3 / live 1.
- **Caveat mẫu đầu #185 (06:43:43Z, avail 423.328/415.552 kB, bal 96,45%):** mẫu đầu ngay sau khi daemon khởi động (các luồng đợt 235 đang chạy nặng — load1 5,69 lúc 06:59:44Z); avail min live 381.048 kB trùng lúc tải cao (P3 D1 + T4 đo yên — xem §7.1). T9 ghi min theo số quan sát được (không tự loại), parent/T10 lưu ý khi dùng.

## §6. ENOSPC #184 FINAL + #185 thô + #186 thô + headroom + trần inotify

### 6.1 ENOSPC #184 — FINAL = UNDETERMINED (đề xuất, fail-closed — T2-235 §2 đồng thuận)
- **93/93/93 @04:46:10Z (prefreeze, T9-234 §6.2 — cuối quan sát được; ba grep KHỚP nhau cả 4 lần đo).** T2-235 §2 xác nhận lại con số này từ T9-234, không đo thêm ("FINAL #184 ENOSPC thuộc T9-235/T2-235" theo (m)-234).
- Đuôi mù 04:46:10Z 05/12 → 05:18:34Z (lúc chết) = **1.944 s (~32,4 phút)** không quan sát được, journal mất theo reboot (`journalctl --list-boots` lúc 06:42Z chỉ còn #185; lúc 07:30Z chỉ còn #186); cùng logic fail-closed như FINAL #178/#179/#180/#181/#182/#183. Chuỗi đề xuất: **87 → 88**; tập 32 → 33; liên tiếp 22 → 23 (#162–#184). **Parent quyết** (T9 chỉ đề xuất; FINAL thuộc T2-235 theo (m)-234 — T2 đã đề xuất cùng verdict).
- Ngoại suy (CHỈ GHI NHẬN, không dùng làm verdict): tốc độ #184 ~0,88/phút (36 → 93 trong ~64,7 phút 03:41:28Z→04:46:10Z) → ~93 + 32,4×0,88 ≈ **122 lúc chết** (generic grep). Ngoại suy không phải quan sát — FINAL vẫn UNDETERMINED.
- Đọc tay T9-234 @04:46:10Z là mốc cuối; không có lần đọc ENOSPC nào khác trên #184 sau đó (T9-234 đóng băng log 04:46:07Z; T10-234 đóng sổ trên #185 sau reboot).

### 6.2 ENOSPC #185 + #186 (thô — FINAL thuộc T2-236)
- **#185: 15/15/15 @06:43:43Z (driver open-235) → 48/48/48 @07:22:04Z (driver mid-235, lần cuối quan sát được).** Ba grep KHỚP nhau cả 2 lần đo. Đầu dòng đầu tiên 05:36:46Z (theo T01-235 §2 — toàn home-assistant-ensure.service, lỗi inotify watch cgroup). Tốc độ ~0,86/phút (15 → 48 trong ~38,4 phút) — ngang #184 (~0,88/phút). Đối chiếu chéo: T01-235 đếm 14 dòng @06:42Z; T56-235 đếm 27 dòng @06:57:07Z (14 @06:41Z → 18 @06:46:41Z → 27 — khớp chuỗi của T9: 15 @06:43:43Z → 27 @06:57:07Z → 48 @07:22:04Z). **Đuôi mù #185: 07:22:04Z → 07:28:53Z (lúc chết) = 409 s** không quan sát được (journal mất theo reboot). FINAL #185 thuộc T2-236.
- **#186: 1/1/1 @07:30:59Z (driver2 open-235b; dòng đầu 07:30:49Z) → 16/16/16 @07:50:00Z (driver2 close-235).** Ba grep KHỚP nhau cả 2 lần đo. Tốc độ ~0,79/phút (1 → 16 trong ~19,0 phút). FINAL #186 thuộc T2-236 (boot đang sống lúc T9 đóng cờ).

### 6.3 Headroom (probe-once.py, cap 30.000)
- open-235 06:43:43Z (#185): **headroom=0**, ceiling=63.737.
- mid-235 07:22:04Z (#185): **headroom=0**, ceiling=63.737.
- open-235b 07:30:59Z (#186): **headroom=0**, ceiling=63.737.
- close-235 07:50:00Z (#186): **headroom=2**, ceiling=63.737.
- **Trần inotify 63.737 không đổi cả 4 lần đo. Close-235 headroom=2 là lần đầu khác 0 trong chuỗi headroom của T9** (mọi probe 230–234 đều 0) — T9 ghi nhận đúng số, KHÔNG suy diễn nguyên nhân (2 slot trống có thể do tiến trình nào đó vừa giải phóng watch đúng lúc probe; không đủ dữ kiện để kết luận trần đã nới hay tải watch đã giảm — T56-236/T9-236 theo dõi probe sau có lặp lại không).

## §7. Yên #102 + live-check #54 + B2 #46

### 7.1 Yên #102 (T4-235 đã nộp cờ lúc T9 đóng — T10 tổng hợp)
- **Yên #102 1/1 ĐẠT** (T4-235 §1: attempt1 exit 0 (20/20) NHƯNG LOP B VI PHẠM (B2: load1 max 5,69 > 4 — 15 spike rơi vào cửa đo) → lượt nhiễm tải, KHÔNG tính verdict, retry đúng luật F-142-T4-4; attempt2 exit 0 (20/20) + LOP B ĐẠT 5/5 + tickCost median 50,0 ms ≤ 60 → **LƯỢT HỢP LỆ**). **Chuỗi 0-valid 1 → 0 (đề xuất, parent quyết); P3' 64 → 65 (đề xuất); median n 59 → 60, mean 48,0593 → 48,0917 ms; sổ đề xuất 183/186 distinct, occ 271/290 — CHƯA THĂNG CẤP** (đề xuất). Labellag (b) att2 + lag5 đều 0 — cả hai chuỗi 0 GIỮ 0.
- Cửa W1 đợt 235 (T4-235 §7.2): W1a 07:13:53–07:17:33Z, W1b 07:17:56–07:21:24Z (2 cửa, không phải 3 attempt như 234). F-235-T4-9: **3 ứng viên W1** (T2 script birth trong W1a; P1 LIMITS birth trong W1b; P2 LIMITS mtime trong W1a theo quét trong) — parent/T10 phán. F-235-T4-13: T4 TỰ BÁO 1 vi phạm DECODE (LIMITS v1 ghi 07:40:51Z trong cửa DECODE, marker mở 07:39:29Z — xem §8.6).
- Reboot #185→#186 lúc 07:28:53Z TRONG LÚC HẬU XỬ LÝ của T4 (F-235-T4-6) — đo yên không ảnh hưởng (sau khi poller thoát 07:21:49Z); mọi file T4 còn nguyên trên /home.

### 7.2 Live-check #54 — KHÔNG ĐẠT
- Live avail max **3.087.968 kB = 49,09% GUARD** (6.291.456 kB) trên #185 @07:07:51Z. 0 mẫu ≥ GUARD trong 80 mẫu live (guard=0). Trên #186, live avail max 2.336.616 kB = 37,14% GUARD @07:54:44Z.
- trigger=watch consec=0 **cả 80/80 mẫu**; consec max 0; **0 FIRE**; 0 WOULD-FIRE.
- Tổng live: 5.114 + 80 = **5.194 mẫu**; tổng FIRE **GIỮ 2**.

### 7.3 B2 #46 — 204 spike (150 #185 + 54 #186) — TĂNG theo giờ phủ
- Tổng 204 spike, 06:45:07Z–07:54:14Z; theo giờ: 06:xx 68, 07:xx 136; theo boot: **#185 150, #186 54**. **0 spike sau 07:54:14Z** tới lúc đóng băng (load1 sampler ≤ 4,25 trong khoảng đó, phần lớn < 3,0 — b2watch bị kill lúc đóng băng 08:02:50Z, không chết sớm).
- Top comm: chrome 134, WebKitWebProces 4, MainThread 19, hatch 34, ffmpeg 9, python3 2, ffprobe 1, find 1. load1 max (watcher) **5,91**.
- **Caveat phủ sóng:** b2watch đợt 235 chạy 06:43:43Z–07:28:53Z (#185, chết theo reboot) + 07:30:43Z–08:02:45Z (#186) = **~77,2 phút phủ** (khe đầu đời #185 5.109 s + khe reboot 110 s không watcher). **Chuẩn so sánh đúng là spike/giờ phủ: 235 ≈ 158/giờ vs 234 ≈ 147/giờ vs 233 ≈ 205/giờ vs 232 ≈ 139/giờ vs 231 ≈ 98/giờ** — tốc độ spike/giờ TĂNG nhẹ so với 234 nhưng vẫn dưới 233; phủ ngắn + lệch do khe đầu đời + tải khởi động đợt mới (chrome cao — P3/P4 chạy harness, P2 chạy pan/render) — T9 ghi nhận, không kết luận "tải tăng".
- Ghi chú `hatch 34` + `python3 2` + `find 1`: đĩa cho thấy các luồng khác đợt 235 chạy nhiều lệnh find/grep (T2 evidence-check, T01 survey, T7/T4 quét) — artefact đo của tải quét, không phải tải ứng dụng; T9 chỉ ghi nhận.
- Đối chiếu cửa DECODE (b2watch): D1 (06:47:48–07:01:47Z) — 76 spike trong cửa (chrome 67, hatch 9; append log đo đứng, miễn); D2 (07:22:05–07:26:48Z) — 29 spike (chrome 21, hatch 8); D3 (07:39:29–07:44:16Z) — 0 spike; D4 (07:45:56–07:50:00Z) — 22 spike (chrome 22); D5 (07:50:59–08:02:35Z) — 15 spike (chrome 11, hatch 4). W1a (07:13:53–07:17:33Z) — 13 spike (ffmpeg 3, WebKitWebProces 4, MainThread 2, hatch 4 — đúng tải đo yên attempt1 của T4: T4 đếm 15 spike trong cửa đo của họ, xem §7.1); W1b — 0 spike.

## §8. Kỷ luật W1/DECODE — T9: 0 ứng viên vi phạm TỰ BÁO (1 lần ABORT đúng luật + 1 điểm cận trình parent)

### 8.1 Ghi chú chung
- **T9-235: 0 ứng viên vi phạm W1/DECODE tự báo.** Mọi lần ghi setup đều kiểm gate 6 marker TRƯỚC khi ghi, gắn abort (`|| exit 1` / vòng lặp `wait_gate` trong driver) — theo quy tắc mới parent (h)-234 (kiểm marker theo từng pha/lần chạy) + bài học F-234-T9-1 (kiểm mà không abort = không kiểm). Một lần ghi bị ABORT đúng luật (xem §8.3). Daemon append trong cửa (ram-sampler.log ×2, b2-spikes.log) thuộc lớp đo đứng (miễn theo (p)-204..208); driver probe chỉ ghi sau khi `wait_gate` sạch (xem §8.2).

### 8.2 Daemon T9 (hai kiếp: #185 rồi #186 — reboot giết kiếp 1, khởi động lại kiếp 2)
- **Kiếp 1 trên #185 — 4 daemon chạy 06:43:43Z** (gate sạch 06:43:43Z, kiểm 6 đường + abort nếu chặn): sampler chính pid 259902, live autotrigger pid 259905 (dry-run), b2watch pid 259907, driver pid 259909 (open-235 06:43:43Z; mid-235 07:22:04Z sau 7 lần DEFER qua W1; driver1 chưa kịp close-235 thì chết theo reboot 07:28:53Z). **Chết theo reboot 07:28:53Z** (không phải kill chủ động — uptime reset về 0, boot_id đổi ec88db68 → ab53b4ba).
- **Kiếp 2 trên #186 — 4 daemon chạy lại 07:30:43–07:30:59Z** (gate sạch 07:30:43Z/07:30:59Z, kiểm 6 đường + abort): sampler chính pid 1912, live autotrigger pid 1914 (dry-run), b2watch pid 1916, driver2 pid 1998 (open-235b 07:30:59Z; close-235 07:50:00Z; driver2 done 07:50:00Z). **Chết/kill lúc đóng băng 08:02:50Z** (T9 kill chủ động sau kiểm gate sạch).
- **Sửa đường dẫn live lúc launch (quirk nhỏ, đã sửa ngay):** lần launch đầu chạy autotrigger từ trong `autotrigger-live/round235-t9` với `--round-dir round235-t9` nên log live rơi vào `autotrigger-live/round235-t9/round235-t9/ram-sampler.log` (lồng thêm 1 cấp so với quy ước 234). Phát hiện sau 2 mẫu (~06:45:48Z, gate sạch): kill pid 259905, copy 3 mẫu đã có sang đường chuẩn `autotrigger-live/round235-t9/ram-sampler.log`, relaunch từ `$R` với `--round-dir autotrigger-live/round235-t9` (pid 264454, sau đó chết theo reboot; kiếp 2 pid 1914 dùng đúng đường chuẩn từ đầu). Không mất mẫu nào (3 mẫu đầu được bảo toàn trong file chuẩn; live tổng 80 mẫu khớp đếm tay). Thư mục rỗng `autotrigger-live/round235-t9/round235-t9/` còn sót lại (chỉ chứa bản log cũ 3 mẫu) — giữ làm bằng chứng, không xóa.
- Script tái dùng từ round234-t9, md5 đã xác minh lúc setup: sampler.sh `3d6306ab…`, b2watch.sh `16516935…`, probe-once.py `9972fe02…`, sampler-autotrigger.py `ae337f5c…`; driver `t9-235-driver.sh` (open/mid/close + reboot watch; 6 marker) + driver2 `t9-235-driver2.sh` (open-235b/close-235 + reboot watch; 6 marker).
- Khe lấy mẫu đầu đời #185: 5.109 s (05:18:34Z → 06:43:43Z) — do T9 bắt đầu setup muộn (06:41Z, sau khi parent đóng 234 lúc 06:37:11Z + T9 đọc brief) + W1/DECODE chặn launch trong lúc setup. Khe reboot: 110 s (07:28:53Z → 07:30:43Z). Không mất mẫu nào khác (79 + 80, khe lớn nhất ngoài reboot 61 s ×4 do trôi đồng hồ).
- **Cửa chặn 1 lần ghi setup trong đợt này (xem §8.3).** Các probe đều chạy đúng luật cổng (open/mid/close + open-235b, **1 DEFERRED** — mid-235 hoãn 7 lần qua W1a/W1b, xem driver.out).

### 8.3 Các lần ghi của T9 (kiểm gate trước mỗi lần — đều gắn abort)
- Setup 06:43:07Z (mkdir + copy script): gate sạch 06:43:07Z (kiểm 6 đường).
- Ghi driver 06:43:29Z: gate sạch 06:43:29Z (kiểm 6 đường) — SẠCH.
- Launch 4 daemon 06:43:43Z: gate sạch 06:43:43Z (kiểm 6 đường, gắn abort) — SẠCH.
- Sửa đường dẫn live 06:45:48Z (kill + cp + relaunch): gate sạch 06:45:48Z (kiểm 6 đường, gắn abort) — SẠCH.
- Ghi pin184 script + chạy ra `.out` 06:47:20Z: gate sạch 06:47:20Z (kiểm 6 đường, gắn abort) — SẠCH (DECODE #1 mở 06:47:48Z, tức 28 s SAU).
- **ABORT đúng luật ~06:48Z:** copy 3 analyzer sang 235 — kiểm gate thấy `DECODE-MEASURING` HIỆN (mở 06:47:48Z), lệnh dừng ngay (`exit 1`), **0 file được ghi**. Chạy lại sạch 06:56:26Z sau khi DECODE #1 gỡ (gate sạch 06:56:26Z, kiểm 6 đường, gắn abort; cả 3 script parse OK).
- Ghi windows.py + chạy 3 analyzer 08:03:57Z: gate sạch 08:03:57Z (kiểm 6 đường, gắn abort) — SẠCH (D5 đã gỡ trước 08:02:35Z).
- Đóng băng log (kill daemon + cp → FROZEN) 08:02:50Z: gate sạch 08:02:50Z (kiểm 6 đường, gắn abort) — SẠCH.
- Ghi LIMITS này + .done + paths: gate sạch trước mỗi đợt ghi (xem §10.4); **kiểm lại marker ngay trước khi ghi .done/paths** theo caveat (i)-230.
- Daemon append (ram-sampler.log ×2, b2-spikes.log): lớp đo đứng (standing measurement class) — được miễn theo tiền lệ (p)-204..208; b2-spikes.log dừng append sau spike cuối 07:54:14Z (load1 < 3,0 sau đó, không phải daemon chết — daemon bị kill lúc đóng băng 08:02:50Z).
- **KHÔNG ghi setup gì trong lúc DECODE/W1 mở, trừ lần ABORT ở trên (không ghi gì cả).**

### 8.4 Cửa DECODE đợt 235 — 5 cửa (theo P2-235 §7 + T4-235 + quan sát của T9; P3-235 CHƯA NỘP lúc T9 đóng)
- **D1: 06:47:48Z – ~07:01:47Z (~14 phút)** (P2 §7: mở 06:47:48.345Z, gỡ trong khoảng 06:59:46–07:01:47Z; marker chạm lại 06:50:44.816Z; T2-235 ghi đóng 07:02:35Z — chênh do hạt poll, T9 lấy khoảng của P2 làm chuẩn, ghi rõ chênh lệch). Sampler trong D1: n=14 mỗi sampler; **0 mẫu == CEIL**. B2 trong D1: 76 spike (chrome 67, hatch 9) — append log đo đứng, miễn.
- **D2: 07:22:05Z – ~07:26:48Z (~5 phút)** (P2 §7: mở 07:22:05.123Z, gỡ trong khoảng 07:24:49–07:26:48Z). Sampler trong D2: n=5 chính / 4 live; **0 mẫu == CEIL**. B2 trong D2: 29 spike (chrome 21, hatch 8).
- **D3: 07:39:29Z – ~07:44:16Z (~5 phút)** (T4-235: marker mở 07:39:29Z — cửa P3 normal-a att1; gate CLEAR 07:44:16Z khi T4 viết lại LIMITS v2). Sampler trong D3: n=5 mỗi sampler; **0 mẫu == CEIL**. B2 trong D3: 0 spike.
- **D4: 07:45:56Z – <07:50:00Z (~4 phút)** (T9 quan sát: marker hiện lúc kiểm 07:48:41Z, mtime 07:45:56Z; driver2 close probe sạch 07:50:00Z — cửa đã gỡ trước đó). Sampler trong D4: n=4 mỗi sampler; **0 mẫu == CEIL**. B2 trong D4: 22 spike (chrome 22).
- **D5: 07:50:59Z – <08:02:35Z (~12 phút)** (T9 quan sát: marker mở 07:50:59Z, chạm lại 07:56:27Z; vắng lúc kiểm 08:02:35Z — end là cận trên). Sampler trong D5: n=11 mỗi sampler; **0 mẫu == CEIL**. B2 trong D5: 15 spike (chrome 11, hatch 4).
- **Ghi nhận về mid probe (T9 trình parent/T10 phán — KHÔNG tự báo vi phạm):** probe mid-235 chạy **07:22:04Z**, 1,1 s TRƯỚC khi cửa DECODE #2 mở theo P2-235 (07:22:05.123Z). Driver kiểm gate ngay trước khi ghi và thấy marker VẮNG (dòng DEFERRED trong driver.out ghi gate-clear=07:22:04Z sau 7 lần chờ qua W1a/W1b) — kiểm gate của chính driver là căn cứ cho lần ghi của nó; lần ghi hoàn tất trước khi marker xuất hiện. T9 ghi rõ mốc 1,1 s này (nằm TRONG độ bất định đồng hồ tường ±33 s, xem §8.7) để parent/T10 đối chiếu; T9 KHÔNG tự báo là vi phạm vì gate-check của driver đã sạch tại thời điểm ghi. Tiền lệ: mid probe T9-234 04:15:10Z (4 s sau khi DECODE-b đóng theo T8) — parent (h)-234 đã phán KHÔNG vi phạm.
- **Khoảng trống hồ sơ (T9 ghi nhận, parent/T10 lưu ý):** P3-235 + P4-235 + T8-235 CHƯA NỘP LIMITS lúc T9 đóng cờ (~08:07Z) nên cửa DECODE đợt này KHÔNG có bảng giờ chính thức từ chủ sở hữu marker. T9 dùng cửa của P2-235 §7 (quan sát marker trực tiếp, poll read-only) + T4-235 (mtime marker trực tiếp) + quan sát của chính T9. Nếu P3-235 nộp sau với giờ khác, parent/T10 đối chiếu lại.
- **Chuỗi DECODE: 30** (sau (h)-234) — CHỜ PHÁN các ứng viên đợt 235 (xem §8.6).

### 8.5 Cửa W1 đợt 235 — 2 cửa (T4-235 §7.2)
- W1a 07:13:53–07:17:33Z (280 s), W1b 07:17:56–07:21:24Z (208 s) — T4-235 §7.2 (2 cửa, không phải 3 attempt như 234; P2 §7 ghi cùng mốc mở 07:13:54.02Z + gỡ trong khoảng 07:20:07–07:22:06Z cho toàn cửa W1 — khớp W1b gỡ 07:21:24Z). Sampler trong W1a: n=3 mỗi sampler; trong W1b: n=3 mỗi sampler; **0 mẫu == CEIL** cả hai cửa. B2 trong W1a: 13 spike; trong W1b: 0 spike.
- **Chuỗi W1 0-vi-phạm: 0** (sau (i)-234 — đã đứt đợt 234 với 2 vi phạm F-234-T9-1 + F-234-P2-1) — vi phạm W1 đợt này (nếu parent phán có) tính lại từ 1 theo tiền lệ đợt 179; parent phán các ứng viên ở §8.6.

### 8.6 Ứng viên vi phạm đợt 235 (T9 chỉ ghi nhận + tự báo của mình, không phán thay parent)
- **F-235-P2-1 (DECODE — P2 tự báo):** DECODE #1 mở giữa lúc chạy pan-c lần đầu; P2 chạy lại sạch (pan235c 07:02Z + pan235d 07:03Z), số chồng lấn loại khỏi verdict; đề xuất KHÔNG vi phạm theo tiền lệ F-231/F-232/F-233/F-234-P2-1 (P2-235 §7).
- **F-235-P2-2 (W1 — P2 tự báo):** 1 lần ghi sửa nhỏ LIMITS trong cửa W1 #1 (mở 07:13:54.02Z, 1 s sau khi P2 kiểm gate sạch 07:13:53Z); P2 đã ghi lại sạch (xem P2-235 §7). Parent phán.
- **F-235-T4-13 (DECODE — T4 tự báo):** LIMITS T4-235 v1 ghi 07:40:51Z trong cửa DECODE (marker mở 07:39:29Z, chỉ 16 s sau kiểm gate CLEAR 07:39:13Z); T4 đã viết lại v2 sạch sau kiểm gate CLEAR 07:44:16Z. Đề xuất parent phán VI PHẠM (chuỗi DECODE đang 30).
- **F-235-T4-9 (W1 — T4 liệt kê, parent/T10 phán):** 3 ứng viên trong W1a/W1b — T2 script `write-limits235.py` birth 07:14:09.772Z trong W1a; P1 LIMITS `PHASE9_ROUND235_P1_LIMITS.md` birth 07:19:00.468Z trong W1b; P2 LIMITS mtime trong W1a theo quét trong (đã bị ghi đè lúc 07:28:27Z, mốc chính xác không khôi phục được). Parent phán từng file.
- **Mid probe của T9 07:22:04Z** (1,1 s trước khi DECODE #2 mở theo P2): xem §8.4 — T9 trình, KHÔNG tự báo.
- **T9-235:** ngoài điểm cận trên, 0 ứng viên tự báo khác. Daemon append trong D1–D5/W1a/W1b thuộc lớp đo đứng được miễn (như đợt 234: sampler chạy xuyên D1–D2 + W1a/b/c, 0 vi phạm — parent (h)-234 đã phán b2-spikes.log trong cửa DECODE KHÔNG vi phạm).

### 8.7 Ghi chú đồng hồ
- Đồng hồ tường chạy NHANH ~33 s (mốc trôi (f)-233/(p)-234 — không đổi đợt này theo T01-235; T01 không đo lại drift ở 235). Mọi so sánh mtime xuyên luồng mang độ bất định ~33 s — áp dụng cho các phán biên như mid probe T9 07:22:04Z vs DECODE #2 mở 07:22:05.123Z (xem §8.4) và các mốc cửa W1/DECODE.

## §9. Các luồng khác đợt 235 (đọc từ LIMITS của họ lúc ~07:28–08:07Z; T9 chỉ tóm tắt + đối chiếu)

- **P1-235: Fix [ddk] MỞ RỘNG ĐẠT — F-232-P1-2 ĐÓNG** (A cắt 0/10, F bước 0/10, ghép cặp A/F 10/10; KHÔNG đặt tên E24 — E23 đã hoàn chỉnh trục ducking cuối ở 234; P1 làm đúng brief: fix mở rộng + E23 kiểm lại).
- **P2-235: KHÔNG ĐẠT (đề xuất).** Tone **1/56 VƯỢT** giới hạn đứng 0,049 dB (|Δ| max 0,050857 dB) — **chuỗi 0/56 ĐỨT sau 5 đợt sạch (5 → 0)**; vid 0/28 ĐẠT (max 0,059021 dB). Tự báo F-235-P2-1 (DECODE) + F-235-P2-2 (W1). F-227-P2-2 GIỮ MỞ (đồng hồ media toàn đợt 0,86–0,99×). Render.js ĐỔI md5 trong đợt, render lại khớp 0,0000 dB. P2 ghi nhận: **MEMORY.md bị một tiến trình ngoài sửa lúc ~06:52:45Z, XÓA 2 mục Đợt 230 + Đợt 231** (xem §10.5 — T9 xác nhận độc lập qua system watcher diff ~06:57Z).
- **P3-235: CHƯA NỘP CỜ lúc T9 đóng** (~08:07Z) — T10 tổng hợp (J live/J15/N11b/drift/sampler/playFalse). P2-235 §7 cho biết driver P3 bắt đầu 06:50:44Z, long att1 xong 06:55:50Z, log mtime cuối 07:01:37Z (khớp cửa DECODE #1). T9 KHÔNG có số P3-235 để ghi.
- **P4-235: CHƯA NỘP CỜ lúc T9 đóng** (~08:07Z) — T10 tổng hợp (harness/N11b/N2a lần 39/playFalse/RMS=0). T9 KHÔNG có số P4-235 để ghi.
- **T01-235: HOÀN THÀNH** — GAP §163 append ~06:44Z (1.645.807 B / `9d54ac36` → 1.662.337 B / `227730db`, 3.007 → 3.020 dòng); boot #185 survey **12/12 nguồn khớp** (06:41–06:42Z); đề xuất marker **123 → 124** (cách đọc A — #185 là boot mới, khảo sát ở 235 — parent quyết). ENOSPC raw #185: 14 dòng @06:42Z (đầu 05:36:46, cuối 05:51:27).
- **T2-235: (m) FINAL #184 = 1 — ĐỀ XUẤT (parent quyết; robust STRONG dưới cả ba cách đọc; n 90/106 → 90/107); (m) #185 RỖNG** (không event requeue/reattached nào sau btime #185; → T2-236). **ENOSPC #184 FINAL = UNDETERMINED — ĐỀ XUẤT** (chuỗi 87 → 88, tập 32 → 33, liên tiếp 22 → 23). Blind #76 / EPERM #152 / hole #32 / evidence-check — xem T2-235. **Lưu ý đơn vị (xem §1.3):** T2-235 §2 "đính chính đơn vị" sustained-rate của T9 là SAI (chia thừa 1.000×) — số T9 đúng, verdict không đổi.
- **T5-235: Replay #184 = REPLAY ĐẦY ĐỦ (FULL), 172/172 — ĐỀ XUẤT CHÍNH THỨC** (chuỗi replay đầy đủ liên tiếp khởi động lại = 1 tại #184; chuỗi repair GIỮ 12). **Pin #184 đối chiếu: 18/18 MATCH với T9-235** (KHÔNG XÁC ĐỊNH ĐƯỢC, đề xuất). Fold: **GIỮ #17** (output byte-identical với fold-234.out, 2.686 B / `6d9c3c49`; re-fold identical). **ĐÍNH CHÍNH T8-234 §2/§13 (T5 phát hiện):** file selfcheck-postboot #184 của chính T8-234 ghi lib 6/6 CÓ (ngược với LIMITS T8-234 viết THIẾU) — parent/T10 quyết có đính chính T8-234 hay không.
- **T7-235: CA #66 TÍNH (đề xuất — run 7f614cad SUCCEEDED, cf-cuối 138 s; họ CA 52 → 53 = 29S/16T/8F; SUCCEEDED chain 4 → 5; KHÔNG NHẠY — lần đầu từ CA #62). OUTAGE MỚI — #18** (cửa sổ đợt 234, gap max 2.365,668 s, 1 gap > 1.900 s; SQL lag() 2.365,667713 s KHỚP; tổng outage 17 → 18). **(m) #185 RỖNG** (xem T2-235 §1). DR VẪN TẮT (theo dõi).
- **T56-235: CHẤP NHẬN CÓ ĐIỀU KIỆN (DR chưa hồi sinh — bị chặn).** Watcher-235 chạy (pid 263203, START 06:45:38Z, boot #185 — spawn lần 2 sau khi sửa lỗi nhãn script F-235-T56-1); **POSTBOOT #185 PASS poll0, mode replay-day-du** (cờ 315 B / `280a762c`); REDO: F-226-T8-9 ĐÃ ĐÓNG WONTFIX — không live test, không cài lại unit (unit còn, md5 `63c77cea`, runtime chết — đúng nguyên nhân gốc). Prune 106: xóa 0 file, queue GIỮ 58, tồn đọng 28 → 29. STALE GIỮ 15. ENOSPC #185 thô 27 dòng @06:57:07Z. Khoảng không-watcher 234→235 = 1h25m27s (dài nhất kể từ 234).
- **T4-235: Yên #102 1/1 ĐẠT** (xem §7.1). F-235-T4-13 (T4 tự báo DECODE) + F-235-T4-9 (W1 — 3 ứng viên) + F-235-T4-6 (reboot 07:28:53Z trong lúc hậu xử lý) + F-235-T4-10 (lỗi setup, đã sửa). Sổ đề xuất 183/186, occ 271/290, CHƯA THĂNG CẤP.
- **T8-235: CHƯA NỘP CỜ lúc T9 đóng** (~08:07Z) — T10 tổng hợp (harness 6/6 + O8 + kẹt live + kiểm marker theo pha/lần chạy theo quy tắc mới (h)-234). T9 KHÔNG có số T8-235 để ghi.

## §10. Nợ + giao phẩm + kiểm ổn định

### 10.1 Nợ sang đợt 236 (và parent/T10)
- **T9-236:** E-247 watch trên #186 (max 84,33% @07:32:43Z — theo dõi có ghim tiếp không; khe mù đầu đời 110 s + khe reboot) + pin-cuối #185 khi #185 chết (ĐÃ CHẾT 07:28:53Z — pin #185 nay đủ dữ kiện: 46/47 mẫu quan sát được, max 96,45%, mẫu cuối cách lúc chết 8 s/2 s, đuôi mù ~0 — T9-236 đếm từ log đóng băng T9-235) + live-check #55 + B2 #47 + birefnet lần 85 + ENOSPC #185 FINAL (prefreeze 48/48/48 @07:22:04Z làm mốc — ba grep KHỚP nhau; đuôi mù 409 s) + ENOSPC #186 thô (1 → 16 trong đợt 235).
- **T5-236:** replay #185 CHÍNH THỨC (T56-235: dpkg #185 1.519 dòng, đóng băng 05:52:01Z — sơ bộ) + pin-cuối #184 đối chiếu (T9-235: KHÔNG XÁC ĐỊNH ĐƯỢC FINAL, đề xuất — T5-235 đã đối chiếu 18/18 MATCH) + fold.
- **T2-236:** (m) FINAL #185 RỖNG (T7-235/T2-235 — không có (m) #185) + ENOSPC #185 FINAL (prefreeze 48 @07:22:04Z + đuôi mù 409 s) + ENOSPC #186 FINAL + (m) #56 attempt 77 + blind #77 / EPERM #153 / hole #33 / evidence-check.
- **T56-236:** POSTBOOT #186 (chưa có — #186 mới boot 07:28:53Z, watcher-235 chết theo reboot #185; watcher-236 + prune 107 + DR hồi sinh (bị chặn — xem T56-235 §5).
- **T7-236:** verdict run c1d8e8b8 + CA #67? + OUTAGE theo dõi + (m) #186 thô + DR theo dõi.
- **T4-236:** yên #103 + sổ đề xuất (183/186, occ 271/290, chưa thăng cấp) + attempt1 nhiễm tải (B2 load1 max 5,69 — xem §7.1).
- **P1-236/P2-236/P3-236/P4-236/T8-236:** xem (s)-235 trong aggregate-235 (khi parent viết) — nợ đứng: N11b (n=37, median 2,588 s KHÔNG ĐỔI), N2a lần 40, playFalse @270,53 (đã đứt chuỗi 3 đợt ở 234 — theo dõi có tái diễn không), RMS=0 (A) theo dõi, kẹt live (không sự kiện mới), tone P2 1/56 vượt (chuỗi 0/56 đứt — P2-236 khắc phục).
- **Parent/T10 phán:** pin-cuối #184 KHÔNG XÁC ĐỊNH ĐƯỢC FINAL (đề xuất — §1; T5-235 đối chiếu 18/18 MATCH; T2-235 đối chiếu khớp từng số); FINAL #184 ENOSPC UNDETERMINED + chuỗi 87 → 88 (§6.1; T2-235 §2 đồng thuận); E-247 (0 CEIL đợt 235 — VẪN ĐÓNG); đính chính đơn vị T2-235 §2 (xem §1.3 — nhãn "494 B/s" sai 1.000×, số T9 đúng); mid probe T9 07:22:04Z (1,1 s trước DECODE #2 mở — §8.4); marker 123 → 124 (T01-235 đề xuất, cách đọc A); replay #184 = REPLAY ĐẦY ĐỦ 172/172 (T5-235 đề xuất CHÍNH THỨC); chuỗi replay đầy đủ khởi động lại = 1; (m) FINAL #184 = 1 (T2-235 đề xuất; n 90/106 → 90/107); CA #66 TÍNH (T7-235 đề xuất, KHÔNG NHẠY); OUTAGE #18 MỚI (T7-235); yên #102 1/1 ĐẠT + chuỗi 0-valid 1 → 0 + P3' 64 → 65 + sổ 183/186 CHƯA THĂNG CẤP; F-235-P2-1/F-235-P2-2/F-235-T4-13/F-235-T4-9 (xem §8.6); headroom close-235 = 2 (lần đầu khác 0 — xem §6.3).

### 10.2 Log đóng băng (round235-t9)
- `ram-sampler-FROZEN.log`: 79 dòng, md5 `c7f4d2ee0541dd03de125704664a43a1` (46 #185 06:43:43Z–07:28:45Z + 33 #186 07:30:43Z–08:02:45Z).
- `autotrigger-live/round235-t9/ram-sampler-FROZEN.log`: 80 dòng, md5 `70cc47af9a1cebcfd2ff5b1f9c333a55` (47 #185 06:43:43Z–07:28:51Z + 33 #186 07:30:44Z–08:02:44Z).
- `b2-spikes-FROZEN.log`: 204 spike, md5 `557715e008f72affce097e9292c8f0e4` (150 #185 + 54 #186).
- `headroom-log-FROZEN.txt`: md5 `3c4944a935577df0424017646b14a8bc` (4 probe: open-235/mid-235 #185 headroom=0; open-235b #186 headroom=0; close-235 #186 headroom=2).
- Phân tích: `t9-235-analyze.out`, `t9-235-live-analyze.out`, `t9-235-b2-analyze.out` (cửa sổ từ `t9-235-windows.py` — W1a/W1b theo T4-235 §7.2; D1/D2 theo P2-235 §7; D3 theo T4-235; D4/D5 theo quan sát của T9; P3-235 chưa nộp lúc T9 đóng nên cửa lấy từ P2/T4/T9, xem §8.4).
- Pin: `t9-235-pin184.out` (FINAL, đề xuất — từ log đóng băng T9-234).
- Boot: #185 suốt nửa đầu đợt (btime 1796447914 = 05:18:34Z, boot_id `ec88db68-…`); #186 từ 07:28:53Z (btime 1796455733, boot_id `ab53b4ba-…`). POSTBOOT #185 PASS poll0 (T56-235); POSTBOOT #186 thuộc T56-236.

### 10.3 Giao phẩm
- `docs/PHASE9_ROUND235_T9_LIMITS.md` (file này) + file `.done` 0 B cùng tên + file paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round235-t9.txt` (2 entry).
- Stage theo quy tắc parent (k)-229: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1 vào LIMITS (xem §10.4).

### 10.4 Kiểm ổn định sau ghi
- **Ổn định trước khi ghi (kiểm 08:07:06Z, gate sạch 08:07:06Z):** aggregate-234 **61.380 B / md5 `3ecd4bd9…`** và GAP **1.662.337 B / md5 `227730db…` / 3.020 dòng** (§163 đã append lúc ~06:44Z — thay đổi hợp pháp) — aggregate-234 KHÔNG ĐỔI kể từ khi parent viết §14.2 lúc 06:37:11Z. Không có lần lật nào trong đợt 235 (tính tới lúc kiểm này).
- **Stage:** LIMITS đã stage lúc ghi — **47.349 B / md5 `2ae585d4`** trên đường repo-1, mtime 08:11:23Z (TRƯỚC khi điền §10.4 này). `.done` 0 B ghi cùng lúc; paths `phase9-round235-t9.txt` ghi cùng lúc (2 entry, NUL-delimited, có NUL cuối — khớp định dạng đợt 234).
- **Lưu ý md5:** việc điền chính §10.4 này thay đổi md5/mtime của LIMITS so với giá trị đã stage ở trên — md5 CUỐI CÙNG xem báo cáo parent (handoff T9-235). Đây là mẫu đợt 234 (ghi md5 lúc stage, rồi ghi md5 cuối sau lần sửa cuối).
- **Marker trong lúc ghi LIMITS:** kiểm 6 đường vắng lúc kiểm trước khi ghi (xem báo cáo cuối) và kiểm lại sau khi ghi — không cửa nào mở trong lúc T9 ghi LIMITS/.done/paths.

### 10.5 Bất thường ngoài phạm vi T9 — MEMORY.md bị sửa (T9 chỉ ghi nhận, KHÔNG sửa)
- **Lúc ~06:52:45Z, một tiến trình ngoài đã sửa `~/MEMORY.md`, XÓA 2 mục Đợt 230 + Đợt 231** (P2-235 §7 dòng 98 ghi nhận độc lập cùng mốc giờ; system watcher báo diff tương tự cho T9 lúc ~06:57Z). T9 KHÔNG sửa MEMORY.md (cấm theo brief) và không có công cụ nào ghi vào file đó trong đợt này. T9 giữ nguyên hiện trạng làm bằng chứng, báo parent xem xét/khôi phục — ngoài phạm vi nhiệm vụ T9-235.
