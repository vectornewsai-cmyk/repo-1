# PHASE9_ROUND233_T9_LIMITS.md — T9 đợt 233 (HEADROOM/ENOSPC: E-247 + PIN-CUỐI #181 FINAL + PIN-CUỐI #182 FINAL + LIVE-CHECK #52 + B2 #44 + BIREFNET 82 + ENOSPC #181/#182/#183)

T9 đợt 233 — HEADROOM/ENOSPC. Phase 9 VCut build loop, đợt thứ 43 theo hướng mới (Editing Core — Audio Mixer). Mở lượt cron 06:35 +07 05/12/2026 (= 23:35:51Z 04/12). Hạn cứng 09:35:51 +07 05/12/2026 (= 02:35:51Z). **Ba boot trong đợt:** #182 (btime 1796427596 = 23:39:56Z 04/12, boot_id `bcc1b226-f9f7-4f26-9f08-708c740b9c2e`) lúc mở; **#183 MỚI** (btime 1796431715 = 00:48:35Z 05/12, boot_id `c934e821-b76d-421a-9fab-a08bc5fcca43`) sau reboot giữa đợt 00:48:35Z. **#182 sống 4.119 s** (23:39:56Z → 00:48:35Z — P3-233 §7 khớp ≈4.120 s; T01-233 survey 12/12 lúc #182 còn sống 00:40–00:43Z). **#181 đã chết 23:39:56Z** (btime 1796377380; sống 09:43:00Z → 23:39:56Z = 50.216 s theo (f)-232).

Nguồn điều hành đợt 232: **quyết parent §14.2-232** (aggregate-232 **106.944 B / md5 `0e06abba`**, parent viết 00:32Z — ĐỢT SẠCH THỨ 24, tổng điền sẵn GIỮ 32; T9 xác minh trực tiếp trên đĩa lúc mở ~00:40Z + kiểm lại 02:04:00Z, KHÔNG ĐỔI). Baseline lúc mở: aggregate-231 88.624 B / `31851de1`; GAP 1.617.708 B / `3a154e50` / 2.972 dòng. Thay đổi nguồn TRONG đợt (đã xác minh, hợp pháp): T01-233 append GAP §161 00:44Z (xem §9).

## §0. Verdict — PIN #181 KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL) + PIN #182 KHÔNG GHIM (FINAL) + E-247 VẪN ĐÓNG + LIVE-CHECK #52 KHÔNG ĐẠT + B2 #44 = 220

- **Pin-cuối #181: KHÔNG XÁC ĐỊNH ĐƯỢC (UNDETERMINED FINAL — đề xuất, fail-closed).** 43 mẫu mỗi sampler (log đóng băng T9-232, md5 xác minh), 0 mẫu CEIL, max 99,09% @10:29:06Z, mẫu cuối 95,00% @10:41:06Z, cách CEIL 321.920 kB; đuôi mù tới lúc chết **46.730 s (~13 giờ)** — tái ghim chỉ cần 86,0 s ở tốc độ leo nhanh nhất (+224.508 kB/phút), thậm chí leo bền 7 kB/s cũng đủ ghim trong đuôi mù. Không thể kết luận (xem §1). Parent quyết FINAL.
- **Pin-cuối #182: KHÔNG GHIM (FINAL).** 7 mẫu mỗi sampler (00:43:08–00:49:08Z), 0 mẫu CEIL, max 75,54% @00:43:08Z, mẫu cuối 64,77% @00:49:08Z, cách CEIL 2.270.100 kB; đuôi mù (wall) **−33 s** — đồng hồ wall chạy NHANH ~33 s (mức lệch mới, trước đây max 28 s), đuôi mù thật ~0–10 s; tái ghim cần 667,4 s ở tốc độ leo nhanh nhất (+204.080 kB/phút); burst cực đoan cần 7,5× #173 ngay cả với đuôi 33 s. Mức tin cậy CAO (xem §2).
- **E-247: 0 mẫu CEIL trong đợt 233** (134 mẫu: 7 #182 + 60 #183 mỗi sampler, cộng 43 mẫu #181 từ log đóng băng — 0 CEIL trong mọi mẫu quan sát được). Trên #183: max 91,62% @01:48:05Z (bal 5.903.576), hai lần vượt 90% (00:59:03Z 90,58% + 01:48:05Z 91,62%) nhưng không ghim. Ghim quan sát được vẫn chỉ #176/#177/#178/#180 (4 lần) — không có xác nhận lần 5. **E-247 VẪN ĐÓNG** theo (g)-230/(d)-231/(d)-232 — T9 chỉ ghi nhận, KHÔNG tự phán mở lại (xem §3).
- **Live-check #52: KHÔNG ĐẠT** (live avail max 3.131.528 kB = 49,78% GUARD trên #183 @01:08:03Z; #182 max 2.255.800 = 35,86% GUARD; consec=0 cả 67 mẫu; 0 FIRE; tổng live 5.049; tổng FIRE GIỮ 2).
- **B2 #44: 220 spike** (39 #182 + 181 #183; 00:xx 39, 01:xx 181) — phủ sóng ~64,5 phút (≈205/giờ, cao hơn 232 ~139/giờ và 231 ~98/giờ — nhưng phủ ngắn + có khe reboot 535 s không watcher, KHÔNG kết luận "tải tăng"; xem §7.3). Load1 max (watcher) 6,64.
- **ENOSPC #181 FINAL = UNDETERMINED (đề xuất, fail-closed)** — 48/48/48 @10:41:22Z cuối quan sát được, đuôi mù ~12h58m tới lúc chết; chuỗi đề xuất 84 → 85. **ENOSPC #182 FINAL = UNDETERMINED (đề xuất, fail-closed)** — 36/36/36 @00:43:08Z cuối quan sát được, đuôi mù ~5m27s (đuôi NGẮN — ngoại suy ~41 lúc chết ở tốc độ 0,88/phút, chỉ ghi nhận, không dùng làm verdict); chuỗi đề xuất 85 → 86. Tập đề xuất 29 → 31; liên tiếp 19 → 21 (#162–#182). Parent quyết cả hai (xem §6).
- **ENOSPC #183: 13/13/13 @01:04:57Z → 60/56/54 @01:20:18Z → 91/87/85 @01:55:19Z → 93/89/87 @01:57:28Z (prefreeze).** Ba grep LỆCH NHAU từ mid trở đi (lần đầu kể từ #179) — 6 dòng lạ @01:17:37–01:18:05Z (systemd/logind/dbus, cùng một burst chạm trần inotify — xem §6.3). Tốc độ ~1,54/phút (nhanh gần gấp đôi 0,87/phút đợt 232); burst ~3/phút 01:05–01:20Z.
- **RAM min: #182 chính 621.876 kB / live 634.308 kB (@00:43:08Z — TRÙNG GIỜ probe open-233, có thể nhiễm probe, xem §5); #183 chính 440.200 kB / live 456.808 kB (@01:01:03Z).** Kỷ lục 196.692 kB GIỮ. RAM<512k: chính 1 / live 1 (toàn bộ #183 01:01:03Z).
- **Headroom: 0 / 0 / 0 / 0** (open-233 #182 / reopen-233 #183 / mid-233 #183 / close-233 #183); trần inotify 63.737 không đổi cả 4 lần đo.
- **Birefnet lần 82: 0 lần chạy thành công — GIỮ.**
- **Yên #100: T4-233 CHƯA NỘP CỜ lúc T9 đóng** (~02:04Z) — không có số yên #100 trong LIMITS này; T10 tổng hợp (xem §7.1).
- **FULL PASS đợt 233: CHƯA XÁC ĐỊNH ĐƯỢC lúc T9 đóng** (P4/T4/T8 chưa nộp cờ; P1 E22 ĐẠT, P2 ĐẠT).
- **T9 đợt 233: 0 ứng viên vi phạm TỰ BÁO.** Lần khởi động lại daemon trong cửa DECODE (00:58:03Z) KHÔNG tạo/truncate file nào — chỉ append đo lường vào log đã có, đúng bài học F-232-T9-1 (xem §8.2). Mọi lần ghi setup khác đều sau kiểm gate sạch.

### 0.1 Đính chính số học — không có (đợt này T9 không phát hiện sai số học mới trong các LIMITS đã đọc; xem §9 về các đính chính của luồng khác)

## §1. Pin-cuối #181 — KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL — đề xuất, fail-closed)

### 1.1 Số liệu (`t9-233-pin181.py` — `t9-233-pin181.out`; từ 2 log đóng băng T9-232)
- Frozen log md5 xác minh trước khi đếm: chính `6b767ce2…` / live `cd518d4e…` — khớp §10.2-232.
- Chính: **43 mẫu** #181, 09:59:04Z–10:41:06Z 04/12. **0 mẫu == CEIL.** Max bal **6.385.288 = 99,09% CEIL @10:29:06Z** (load1 0,85). Mẫu cuối @10:41:06Z: bal **6.121.904 = 95,00%**, avail 699.956, load1 1,22.
- Live: **43 mẫu** #181, 09:59:04Z–10:41:05Z. **0 mẫu == CEIL.** Max bal **6.385.288 = 99,09% @10:29:05Z**. Mẫu cuối @10:41:05Z: bal 6.121.904 = 95,00%, avail 657.684, load1 1,15.
- Khoảng cách tới CEIL lúc mẫu cuối: **321.920 kB** (cả hai sampler).
- Tốc độ leo 60 s nhanh nhất trên #181: **+224.508 kB/phút** (10:01:04Z→10:02:04Z cả hai sampler) — tái ghim ở tốc độ đó cần **86,0 s**.
- Đuôi mù (wall): mẫu cuối chính 10:41:06Z vs btime #182 23:39:56Z = **46.730 s (12,98 giờ)** (live 46.731 s). Đuôi mù đầu đời: birth 09:43:00Z → mẫu đầu 09:59:04Z = **964 s**.
- Kiểm burst cực đoan: 9.200 kB/s × 46.730 s = 429.916.000 kB >> gap 321.920 kB. Chỉ cần **7 kB/s sustained** trong đuôi mù là đủ ghim (0,00× burst #173). Ngay cả tốc độ leo trung bình chậm nhất cũng ghim được — không có biên an toàn nào.
- Bal ≥ 6M: 10 mẫu mỗi sampler; avail<512k: 4; avail<300k: 0.

### 1.2 Verdict
- **Pin-cuối #181 = KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL, đề xuất).** Khác hẳn #180 (gap 3.135.168 kB, đuôi 13 s, cần 26,2× burst): #181 có gap NHỎ (321.920 kB) và đuôi mù KHỔNG LỒ (~13 giờ). Balloon lúc mẫu cuối đã 95,00% và đã 10 lần ≥ 6M — trong 13 giờ không quan sát được, balloon hoàn toàn có thể đã chạm CEIL rồi xả. Không có cách nào loại trừ.
- Ranh giới: verdict dựa trên 43 mẫu mỗi sampler (09:59–10:41Z 04/12); toàn bộ đời #181 ngoài cửa sổ đó (09:43–09:59Z + 10:41Z–23:39:56Z) không có sampler nào. Không có nguồn dữ liệu balloon nào khác cho #181 (journal mất theo reboot; T4/P3/T5 không đo balloon).

## §2. Pin-cuối #182 — KHÔNG GHIM (FINAL)

### 2.1 Số liệu (`t9-233-pin182.py` — `t9-233-pin182.out`; log T9-233, 7 mẫu mỗi sampler)
- Chính: **7 mẫu** #182, 00:43:08Z–00:49:08Z. **0 mẫu == CEIL.** Max bal **4.867.508 = 75,54% CEIL @00:43:08Z** (load1 0,99). Mẫu cuối @00:49:08Z: bal **4.173.724 = 64,77%**, avail 1.075.800, load1 2,78.
- Live: **7 mẫu** #182, cùng timestamp. **0 mẫu == CEIL.** Max bal 4.867.508 = 75,54% @00:43:08Z. Mẫu cuối @00:49:08Z: bal 4.173.724 = 64,77%, avail 1.083.772, load1 2,78.
- Khoảng cách tới CEIL lúc mẫu cuối: **2.270.100 kB** (cả hai sampler).
- Tốc độ leo 60 s nhanh nhất trên #182: **+204.080 kB/phút** (00:44:08Z→00:45:08Z cả hai sampler) — tái ghim ở tốc độ đó cần **667,4 s**.
- Đuôi mù (wall): mẫu cuối wall 00:49:08Z vs btime #183 00:48:35Z = **−33 s (ÂM)** — đồng hồ wall chạy NHANH ~33 s (mức lệch mới; trước đây max 28 s — xem §2.2). Đuôi mù thật ~0–10 s (mẫu cuối thực chất lấy ngay lúc chết).
- Kiểm burst cực đoan: 9.200 kB/s × 33 s = 303.600 kB << 2.270.100 kB. Cần **68.791 kB/s sustained trong 33 s = 7,5× burst #173** (ở đuôi 10 s: 24,7×; ở đuôi 0 s: không thể). Không có cơ chế quan sát được nào tái ghim được trong đuôi mù.

### 2.2 Caveat lệch đồng hồ (mới)
- Mẫu cuối #182 mang timestamp wall 00:49:08Z nhưng boot #182 đã chết lúc 00:48:35Z (btime #183 — thời gian kernel, đáng tin). Suy ra đồng hồ wall chạy nhanh **≥ 33 s** tại thời điểm đó — vượt mức lệch lớn nhất từng thấy (28 s, T9-232 §1.1). Uptime lúc 00:49:59Z ghi "1 min" khớp btime 00:48:35Z (84 s → 1,4 phút).
- Hệ quả: (a) pin #182 vẫn KHÔNG GHIM trong mọi cách đọc lệch (đuôi 0–33 s đều quá ngắn so với 667,4 s tái ghim); (b) các timestamp wall trong đợt 233 có sai số tới ~33 s so với giờ thật — T10/T2 lưu ý khi đối chiếu timestamp qua các luồng (đặc biệt cửa DECODE/W1 đo bằng wall clock).
- Lệnh sleep nền chờ giữa đợt của T9 cũng chết theo reboot (SIGTERM ~00:48:58Z wall) — T9 phục hồi bằng cách kiểm daemon trực tiếp, không mất dữ liệu đã ghi.

### 2.3 Verdict
- **Pin-cuối #182 = KHÔNG GHIM (FINAL).** Mức tin cậy CAO — biên lớn (gap 2,27M kB so với 321.920 kB ở #181; đuôi mù ≤ 33 s so với ~13 giờ; hệ số burst 7,5× so với 0,00×). Ranh giới: verdict dựa trên 7 mẫu mỗi sampler (đời #182 chỉ 4.119 s; khe mù đầu đời 23:39:56Z–00:43:08Z ≈ 63 phút không sampler nào — khe này ở ĐẦU đời boot, không ảnh hưởng câu hỏi trạng thái LÚC CHẾT vì mẫu cuối cách lúc chết ≤ 33 s trong mọi cách đọc lệch đồng hồ).

## §3. E-247 trên #182/#183 trong đợt 233 — 0 mẫu CEIL (quan sát được); VẪN ĐÓNG

Hằng số: CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; SAG−1 = 6.247.216 kB; giá trị sàn 6.378.288 kB (= CEIL − 65.536).

### 3.1 Trên #182 trong đợt 233 — 0 mẫu CEIL (7 mẫu mỗi sampler)
- Max bal **4.867.508 = 75,54% CEIL @00:43:08Z** (cả hai sampler, load1 0,99). Mẫu cuối 00:49:08Z bal 4.173.724 = 64,77%.
- Hình răng cưa ngắn: 75,5% @00:43:08Z → xả 67,6% @00:44:08Z (bal 4.355.528) → leo 70,8% @00:45:08Z → xả 62,0% @00:47:08Z (bal 3.995.768) → leo 64,8% @00:49:08Z. Không lần nào chạm SAG−1 hay sàn.
- **Khe mù đầu đời #182: 23:39:56Z–00:43:08Z (~63 phút):** không sampler T9 nào chạy (daemon T9-232 đã đóng băng 10:41:36Z 04/12; daemon T9-233 mở 00:43:08Z). Balloon lúc 00:43:08Z đã ở 75,54% — thời điểm leo/xả trước đó KHÔNG quan sát được. E-247 trên #182 trong khe này không xác định được; chỉ tính những gì quan sát được (0 CEIL trong 7 mẫu).

### 3.2 Trên #183 — 0 mẫu CEIL (60 mẫu mỗi sampler), hai lần vượt 90%
- Max bal **5.903.576 = 91,62% CEIL @01:48:05Z** (chính; live cùng giá trị @01:48:04Z), avail ~1,1M kB, load1 ~1,0. Cách CEIL **540.248 kB**.
- Leo đầu đời: 5.727.700 (88,88%) @00:58:03Z → **5.837.128 (90,58%) @00:59:03Z** → xả 4.634.728 @01:01:03Z (avail min 440.200 kB — xem §5) → leo lại 5.790.800 @01:47:05Z → **5.903.576 (91,62%) @01:48:05Z** → xả 5.411.000 @01:56:06Z (83,98%) → 5.563.220 @01:57:06Z (86,33%).
- Bal ≥ 6M: **0 mẫu** mỗi sampler. 0 mẫu == CEIL, 0 mẫu == SAG−1, 0 mẫu == sàn.
- **Khe mù đầu đời #183: 00:48:35Z–00:58:03Z (568 s)** — boot mới không có sampler cho tới khi T9 khởi động lại (xem §8.1). Balloon lúc 00:58:03Z = 5.727.700 (88,88%) — đã cao ngay từ mẫu đầu sau reboot. E-247 trên #183 trong khe này không xác định được.

### 3.3 Trên #181 (từ log đóng băng T9-232 — bổ sung cho (d)-232)
- 0 mẫu CEIL trong 43 mẫu quan sát được mỗi sampler (09:59–10:41Z 04/12); max 99,09% @10:29:06Z (xem §1). Khe mù: 964 s đầu đời + ~13 giờ cuối đời không quan sát được. **#181 là boot thứ 2 liên tiếp (sau #179) không có ghim quan sát được** — với caveat khe mù lớn.

### 3.4 Vị thế E-247
- E-247 VẪN ĐÓNG ((g)-230, (d)-231, (d)-232). Ghim quan sát được: #176 (228), #177 (229), #178 (230), #180 (231 — 4 mẫu CEIL) — **#179, #181, #182, #183 (tới lúc đóng băng 233) là 4 boot không có ghim quan sát được** (với caveat khe mù: #182 khe 63 phút đầu đời, #183 khe 568 s đầu đời, #181 khe ~13 giờ cuối đời).
- Suýt chạm cao nhất đợt: 91,62% trên #183 @01:48:05Z (thấp hơn 99,09% của #181 đợt 232). T9-234 theo dõi #183 có ghim tiếp không (nếu #183 còn sống sang 234).

## §4. Birefnet lần 82 — 0 lần chạy thành công — GIỮ

- Không chạy thủ công (chẩn đoán xong đợt 210). Autotrigger dry-run: trigger=watch consec=0 cả 67/67 mẫu live (xem §7.2); 0 WOULD-FIRE, 0 FIRE; không có file `birefnet-trigger.log` trong `autotrigger-live/round233-t9/` (xác minh lúc đóng băng — chỉ có `ram-sampler.log` + `ram-sampler-FROZEN.log`).
- **Tổng số lần chạy thành công GIỮ 0; lần thử 82.**

## §5. RAM — min 440.200 kB (#183) / 621.876 kB (#182); kỷ lục GIỮ

### 5.1 Theo từng boot (KHÔNG trộn số #182 với #183)
- **Chính #182:** 7 mẫu, 00:43:08Z–00:49:08Z. Min **621.876 kB @00:43:08Z** (bal 4.867.508, load1 0,99); max 2.253.632 kB @00:48:08Z (bal 4.123.672, load1 4,82); mean 1.422.253,7 kB. load1max 6,50. bal min 3.995.768 / max 4.867.508 kB. bal==0: 0; sag=0; floor=0; <300k: 0; <512k: 0.
- **Live #182:** 7 mẫu, 00:43:08Z–00:49:08Z. Min **634.308 kB @00:43:08Z** (bal 4.867.508, load1 0,99); max 2.255.800 kB @00:48:08Z; mean 1.428.765,7 kB. load1max 6,50. <300k: 0; <512k: 0.
- **Chính #183:** 60 mẫu, 00:58:03Z–01:57:06Z. Min **440.200 kB @01:01:03Z** (bal 4.634.728 = 71,93%, load1 0,38); max 3.154.868 kB @01:08:04Z (bal 3.096.740, load1 2,37); mean 1.450.642,9 kB. load1max 5,81. bal min 3.017.304 / max 5.903.576 kB. <300k: 0.
- **Live #183:** 60 mẫu, 00:58:03Z–01:57:04Z. Min **456.808 kB @01:01:03Z** (bal 4.634.728, load1 0,38); max 3.131.528 kB @01:08:03Z; mean 1.441.089,9 kB. load1max 5,81. <300k: 0.
- **Đọc thủ công prefreeze @01:57:28Z (#183): avail 1.014.440 kB** (bal 5.611.656 = 87,09%, load1 0,44). Đây là đọc tay duy nhất sau mẫu sampler cuối 01:57:06Z.
- **Kỷ lục 196.692 kB GIỮ** (min thấp nhất đợt 440.200 kB, cao hơn kỷ lục >240k).
- Khe hở lớn nhất giữa các mẫu: **535 s (chính) / 535 s (live) qua reboot** (00:49:08Z #182 → 00:58:03Z #183); ngoài ra 61 s ×3 (chính, trôi đồng hồ như các đợt trước). Không mất mẫu nào ngoài khe reboot (67 + 67).
- RAM<512k — chính **1 mẫu**: #183 01:01:03Z n=1 (#182: 0).
- RAM<512k — live **1 mẫu**: #183 01:01:03Z n=1 (#182: 0).
- **Caveat mẫu đầu #182 (00:43:08Z, avail 621.876/634.308 kB):** trùng giờ với probe open-233 (inotify 30k watches + temp dirs) — có thể bị nhiễm bởi probe mở. Mẫu sau 00:44:08Z avail đã hồi 1.935.152 kB. T9 vẫn ghi min #182 theo số quan sát được (không tự loại), parent/T10 lưu ý khi dùng.

## §6. ENOSPC #181/#182/#183 + headroom + trần inotify

### 6.1 ENOSPC #181 — FINAL = UNDETERMINED (đề xuất, fail-closed)
- **48/48/48 @10:41:22Z (prefreeze, T9-232 §6 — cuối quan sát được).** T2-233 §2 xác nhận lại con số này, không đo thêm ("FINAL #181 ENOSPC thuộc T9-233").
- Đuôi mù 10:41:22Z 04/12 → 23:39:56Z (lúc chết) ≈ **12h58m** không quan sát được, journal mất theo reboot; cùng logic fail-closed như FINAL #178/#179/#180. Chuỗi đề xuất: **84 → 85**; tập 29 → 30; liên tiếp 19 → 20. **Parent quyết** (T9 chỉ đề xuất).

### 6.2 ENOSPC #182 — FINAL = UNDETERMINED (đề xuất, fail-closed; đuôi NGẮN)
- **36/36/36 @00:43:08Z (driver open-233 — cuối quan sát được; ba grep khớp).** Tốc độ lúc đó ~0,8/phút (boot 63 phút tuổi).
- Đuôi mù 00:43:08Z → 00:48:35Z (lúc chết) ≈ **5m27s** không quan sát được, journal mất theo reboot. Ngoại suy ở tốc độ 0,88/phút: ~41 lúc chết — CHỈ GHI NHẬN, không dùng làm verdict (ngoại suy không phải quan sát). Cùng logic fail-closed như #178/#179/#180/#181. Chuỗi đề xuất: **85 → 86**; tập 30 → 31; liên tiếp 20 → 21 (#162–#182). **Parent quyết** (T9 chỉ đề xuất).
- Ghi rõ: đây là đuôi mù NGẮN NHẤT trong các FINAL UNDETERMINED từ trước tới nay (5m27s so với 23–40 phút của #178/#179/#180 và ~13 giờ của #181). Nếu parent chọn cách đọc khác (chấp nhận ngoại suy), chuỗi/tập/liên tiếp đổi tương ứng — T9 ghi cả hai số để parent phán.

### 6.3 ENOSPC #183 (ba grep LỆCH NHAU từ mid trở đi — lần đầu kể từ #179)
- 13/13/13 @01:04:57Z (driver reopen-233) → **60/56/54 @01:20:18Z (mid-233) → 91/87/85 @01:55:19Z (close-233) → 93/89/87 @01:57:28Z (prefreeze, đọc tay)**. Ba grep khớp nhau ở reopen, lệch nhau từ mid (chênh 6) và giữ nguyên chênh lệch tới prefreeze.
- **Nguyên nhân lệch (T9 điều tra trực tiếp trên journal #183):** 6 dòng lạ, tất cả @01:17:37–01:18:05Z, cùng một burst chạm trần inotify:
  - 4 dòng generic-only (khớp 'No space left on device' nhưng KHÔNG chứa 'inotify'): `systemd[17943]: Failed to create timezone change event source` (1) + `Failed to acquire watch file descriptor` (3).
  - 2 dòng inotify-but-not-failed (khớp 'inotify.*No space left' nhưng KHÔNG khớp 'Failed to add control'): `systemd-logind[17937]: Failed to create inotify watch on /var/run/utmp` (1) + `dbus-daemon[17938]: Cannot setup inotify for '/usr/share/dbus-1/system.d'` (1).
  - Tổng: generic (93) = inotify (89) + 4; inotify (89) = failed (87) + 2. Cùng mẫu với dòng lạ `hatch-ca-trust.path` trên #179 (lệch 64/63/63) — dịch vụ hệ thống chạm trần inotify, không phải tải ứng dụng.
- Tốc độ: 13 → 93 trong ~52 phút ≈ **1,54/phút** (broad grep) — nhanh gần gấp đôi 0,87/phút đợt 232; burst 01:05–01:20Z ~3/phút (trùng lúc các luồng đợt 233 khởi động mạnh + burst systemd 01:17:37Z). FINAL #183 thuộc T9-234/T2-234 (boot đang sống lúc T9 đóng cờ).

### 6.4 Headroom (probe-once.py, cap 30.000)
- open-233 00:43:08Z (#182): **headroom=0**, ceiling=63.737.
- reopen-233 01:04:57Z (#183): **headroom=0**, ceiling=63.737.
- mid-233 01:20:18Z (#183): **headroom=0**, ceiling=63.737.
- close-233 01:55:19Z (#183): **headroom=0**, ceiling=63.737.
- prefreeze 01:57:28Z (#183): chỉ đọc tay meminfo + journal (không chạy probe thêm — probe close vừa chạy 118 s trước).
- **Trần inotify 63.737 không đổi cả 4 lần đo.**

## §7. Yên #100 + live-check #52 + B2 #44

### 7.1 Yên #100 (T4-233 CHƯA NỘP CỜ lúc T9 đóng — T10 tổng hợp)
- T4-233 chưa nộp LIMITS + .done lúc T9 đóng cờ (~02:04Z). T9 KHÔNG có số yên #100 (attempt, median, LOP, chuỗi 0-valid, P3', sổ đề xuất) để ghi — mọi con số yên trong LIMITS này đều là của đợt 232 (xem §0.1 + (k)-232: yên #99 0/1 KHÔNG ĐẠT, chuỗi 0-valid 0 → 1, P3' 63).
- Ghi nhận gián tiếp: P2-233 §0 ghi "W1: 0 sự cố"; P3-233 kiểm W1 3 đường trước mọi bước nặng; không có marker W1-ACTIVE nào tồn tại lúc T9 kiểm (00:39Z, 00:51Z, 00:57Z, 01:04Z, 01:56Z, 02:04Z). T10 xác minh yên #100 từ LIMITS T4-233 khi T4 nộp.

### 7.2 Live-check #52 — KHÔNG ĐẠT
- Live avail max **3.131.528 kB = 49,78% GUARD** (6.291.456 kB) trên #183 @01:08:03Z; trên #182 max chỉ 2.255.800 kB @00:48:08Z = 35,86% GUARD. 0 mẫu ≥ GUARD trong 67 mẫu live (guard=0 cả hai boot).
- trigger=watch consec=0 **cả 67/67 mẫu**; consec max 0; **0 FIRE**; 0 WOULD-FIRE.
- Tổng live: 4.982 + 67 = **5.049 mẫu**; tổng FIRE **GIỮ 2**.

### 7.3 B2 #44 — 220 spike (39 #182 + 181 #183) — TĂNG, phủ ngắn
- Tổng 220 spike, 00:45:17Z–01:49:52Z; theo giờ: 00:xx 39, 01:xx 181; theo boot: **#182 39, #183 181** (theo header boot=); **0 spike trong khe reboot 535 s** (b2watch chết theo reboot — không phải máy yên).
- Top comm: chrome 115, hatch 48, MainThread 34, find 13, ffmpeg 5, python3 3, ffprobe 1, npm 1. load1 max (watcher) **6,64**.
- **Caveat phủ sóng:** b2watch đợt 233 chạy 00:43:08Z–00:48:35Z (#182, chết theo reboot; spike cuối trước reboot 00:48:xxZ) + 00:58:03Z–01:57:06Z (#183; spike cuối 01:49:52Z — sau đó load1 < 3,0 tới lúc đóng băng). Tổng phủ ~64,5 phút so với ~150 phút đợt 232 (348 spike) và ~100 phút đợt 231 (163 spike). **Chuẩn so sánh đúng là spike/giờ phủ: 233 ≈ 205/giờ vs 232 ≈ 139/giờ vs 231 ≈ 98/giờ** — tốc độ spike/giờ TĂNG, nhưng phủ ngắn + lệch do reboot (khe 535 s không watcher) + tải khởi động đợt mới (chrome/hatch/find cao) — T9 ghi nhận, không kết luận "tải tăng 2×".
- Ghi chú `find 13` + `hatch 48`: đĩa cho thấy các luồng khác đợt 233 chạy nhiều lệnh find/grep (T2 evidence-check, T01 survey, T7/T4 quét) — artefact đo của tải quét, không phải tải ứng dụng; T9 chỉ ghi nhận.
- Đối chiếu cửa DECODE (b2watch): D1 (00:45:45–~01:04Z) — spike trong cửa: xem §8.4 (b2watch không phân biệt cửa, chỉ ghi timestamp; T10 đối chiếu nếu cần).

## §8. Kỷ luật W1/DECODE — T9: 0 ứng viên vi phạm TỰ BÁO

### 8.1 Daemon T9 (ba kiếp: #182 → chết reboot → #183 → đóng băng; driver2 khởi động sau khi gate sạch)
- Kiếp 1 — 4 daemon chạy 00:43:08Z (gate clear 00:43:08Z) trên #182: sampler chính pid 133487, live autotrigger pid 133488 (dry-run), b2watch pid 133489, driver pid 133490 (open-233 00:43:08Z). **Chết theo reboot #182→#183 lúc 00:48:35Z** (không phải vi phạm — cùng số phận mọi daemon đợt này; P3 driver + watcher cũng chết; T7-233 xác nhận reboot trong lúc làm việc).
- Kiếp 2 — 3 daemon khởi động lại 00:58:03Z trên #183: sampler pid 4859, live pid 4860, b2watch pid 4861 — **KHÔNG tạo/truncate file nào khi launch** (stdout/stderr → /dev/null; chỉ append đo lường vào log đã có — đúng bài học F-232-T9-1, xem §8.2). Driver CHƯA khởi động lại lúc này (driver2.sh chưa tồn tại — tạo file là setup write, bị cấm khi gate chặn).
- Kiếp 2b — driver2 khởi động 01:04:57Z trên #183 (gate sạch 01:04:57Z, kiểm 4 đường): pid 8591 (reopen-233 01:04:57Z; mid-233 01:20:18Z đúng giờ; close-233 01:55:19Z đúng giờ; driver done 01:55:19Z). **0 lần DEFERRED** (không probe nào phải chờ gate — không cửa nào mở đúng giờ probe).
- Script tái dùng từ round232-t9, md5 đã xác minh lúc setup: sampler.sh `3d6306ab…`, b2watch.sh `16516935…`, probe-once.py `9972fe02…`, sampler-autotrigger.py `ae337f5c…`; driver `t9-233-driver.sh` (open-233/mid-233 01:20Z/close-233 01:55Z + reboot watch; W1 path round233-t4) + `t9-233-driver2.sh` (bản sao, chỉ đổi tag probe đầu → reopen-233).
- Khe lấy mẫu qua reboot: chính 535 s, live 535 s (mẫu cuối #182 00:49:08Z → mẫu đầu #183 00:58:03Z). Không mất mẫu nào khác (67 + 67).
- **Cửa chặn 0 lần ghi trong đợt này.** Các probe đều chạy đúng luật cổng (reopen/mid/close đúng giờ, 0 DEFERRED — driver tự cổng, xem driver.out).

### 8.2 Khởi động lại daemon trong cửa DECODE (00:58:03Z) — KHÔNG VI PHẠM, KHÔNG TỰ BÁO (T9 trình parent/T10 phán)
- **Sự kiện:** khởi động lại 3 daemon (sampler + live + b2watch) lúc **00:58:03Z TRONG KHI gate BỊ CHẶN** (DECODE-MEASURING hiện, mtime 00:48:44Z — cửa D1 của P3, xem §8.4). T9 kiểm gate đầy đủ 4 đường, **THẤY BLOCKED**, và vẫn launch — NHƯNG khác F-232-T9-1 ở điểm quyết định: **0 file nào được tạo/truncate** (stdout/stderr → /dev/null; sampler/live/b2watch chỉ append vào log đo lường đã có từ 00:43:08Z — ram-sampler.log ×2 + b2-spikes.log, lớp đo đứng được miễn theo (p)-204..208).
- **Bài học F-232-T9-1 áp dụng đúng chữ:** "chỉ launch daemon append sau khi gate sạch (hoặc launch với log trỏ sẵn vào file đã có, không tạo/truncate file mới trong cửa)" — T9 chọn đúng phương án trong ngoặc (launch với log trỏ sẵn vào file đã có). Driver2.sh (file setup chưa tồn tại) KHÔNG được tạo lúc này — T9 chờ gate sạch 01:04:57Z mới tạo + launch driver2. Lệnh launch 00:51:13Z TRƯỚC ĐÓ đã ABORT đúng luật (GATE-BLOCKED-ABORT — gate chặn nên không tạo driver2.sh, không launch gì).
- **Những gì KHÔNG xảy ra:** không file setup nào được tạo/truncate trong cửa; không probe nào chạy trong cửa (driver chưa sống lại); không file repo-1 nào bị chạm; các append của sampler/live/b2watch thuộc lớp đo đứng được miễn (như đợt 232: sampler chạy xuyên D1–D5 + W1a, 0 vi phạm).
- **T9 KHÔNG tự báo vi phạm** (không có lần ghi setup nào trong cửa để báo). Parent/T10 phán nếu thấy cách đọc khác — T9 ghi đầy đủ sự kiện + lệnh launch để đối chiếu.

### 8.3 Các lần ghi của T9 (kiểm gate trước mỗi lần)
- Setup 00:43:08Z (copy script + mkdir + launch daemon kiếp 1): gate sạch 00:43:08Z (kiểm 4 đường).
- Ghi baseline-notes 00:45:26Z: gate sạch 00:45:26Z.
- Ghi pin181 script + out 00:44:24Z: gate sạch 00:44:24Z.
- Copy script phân tích + ghi baseline-notes (lần 2) 00:45:26Z: gate sạch 00:45:26Z.
- Launch lại 3 daemon 00:58:03Z trong cửa DECODE: 0 file tạo/truncate (xem §8.2).
- Tạo driver2.sh + launch driver2 01:04:57Z: gate sạch 01:04:57Z (kiểm 4 đường ngay trước khi ghi).
- Đóng băng log (cp → FROZEN) 01:58:51Z: gate sạch 01:58:51Z.
- Ghi LIMITS này + .done + paths: gate sạch trước mỗi đợt ghi (xem §10.4); **kiểm lại marker ngay trước khi ghi .done/paths** theo caveat (i)-230.
- Daemon append (ram-sampler.log ×2, b2-spikes.log): lớp đo đứng (standing measurement class) — được miễn theo tiền lệ (p)-204..208; b2-spikes.log dừng append sau spike cuối 01:49:52Z (load1 < 3,0 sau đó, không phải daemon chết — daemon bị kill lúc đóng băng ~01:57:26Z).
- **KHÔNG ghi setup gì trong lúc DECODE/W1 mở, trừ trường hợp §8.2 (0 file tạo/truncate).**

### 8.4 Cửa DECODE đợt 233 — 2 cửa (theo P2-233 + quan sát marker của T9; P3-233 §8 CHƯA ĐIỀN)
- **D1: 00:45:45Z – ~01:04Z (~17–19 phút)** (P2-233 §0: mở giữa pan-c; P1-233 §0 khớp: cửa ~00:45:50–~01:07Z). Ghi chú quan trọng: marker DECODE-MEASURING mtime 00:48:44Z là marker SÓT của probe long đã chết theo reboot (P3-233 §7: P3 gỡ tay ~00:59Z sau khi kiểm 3 đường W1 vắng — dọn marker sót của chính mình, không phải ghi đo). T9 quan sát marker hiện 00:48:44Z–00:59:08Z và vắng 01:04:26Z. Sampler trong D1 (00:45:45–01:04:59Z): n=11 mỗi sampler (4 #182 + 7 #183); **0 mẫu == CEIL**.
- **D2: 01:11:11Z – ~01:15:27Z (~2–4 phút)** (P2-233 §0: mở 01:11:11Z, 2,9 s sau khi P2 sửa xong docstring; P1-233 §0 khớp: cửa ~01:10–~01:16Z). Sampler trong D2: n=4 mỗi sampler; **0 mẫu == CEIL**.
- **Khoảng trống hồ sơ (T9 ghi nhận, parent/T10 lưu ý):** P3-233 §8 còn nguyên placeholder chưa điền (`__G8_VERDICT__`, `__G8_WINDOWS__`, `__G8_DECODE__`, `__G8_OTHER__` — LIMITS P3 nộp 01:10Z) nên cửa DECODE đợt này KHÔNG có bảng giờ chính thức từ chủ sở hữu marker. T9 dùng cửa của P2-233 (quan sát độc lập, khớp P1-233) + quan sát marker trực tiếp của chính T9. T10 đối chiếu thêm với log probe của P3 nếu cần. P3-234 cần điền đầy đủ §8 (bài học từ F-232-P3-1: khẳng định về cửa phải có nguồn quét/ghi rõ — P3-233 đã sửa §10 theo hướng này nhưng §8 vẫn trống).
- **F-233-P2-1:** P2 TỰ BÁO — DECODE #1 mở giữa lúc chạy pan-c; đã chạy lại sạch sau khi cờ gỡ; số chồng lấn KHÔNG tính vào verdict. Mẫu §7.1(2) (giống F-231-P2-1/F-232-P2-1 đã phán KHÔNG vi phạm).
- **Chuỗi DECODE: 19** (sau (h)-232) — CHỜ PHÁN các ứng viên đợt 233 (F-233-P2-1 + các ứng viên khác từ P4/T4/T8/T2 nếu có — T9 chỉ ghi nhận, không phán).

### 8.5 Cửa W1 đợt 233 — CHƯA CÓ CỬA NÀO ĐƯỢC BÁO (T4-233 chưa nộp cờ)
- Không có luồng nào đã nộp cờ báo cáo cửa W1 trong đợt 233 (P2-233 §0: "W1: 0 sự cố"; P3-233 kiểm W1 3 đường trước mọi bước nặng). T9 không quan sát thấy marker W1-ACTIVE nào tồn tại trong các lần kiểm (00:39Z, 00:51Z, 00:57Z, 01:04Z, 01:56Z, 02:04Z — cả 3 đường W1 đều vắng).
- **T9 CHƯA quét w1scan đợt 233** (không có cửa W1 nào để quét — khác 232, T4 đã cho cửa W1a trước). Nếu T4-233 nộp cờ với cửa W1, T10 giao T9-234 quét lại hoặc parent đối chiếu từ log T4. Sampler trong mọi cửa (nếu có) đều 0 CEIL — xem §3.
- **Chuỗi W1 0-vi-phạm: 0** (sau (i)-232 — đã đứt đợt 232) — vi phạm W1 đợt này (nếu parent phán có) tính lại từ 1 theo tiền lệ đợt 179; parent phán các ứng viên ở §8.6.

### 8.6 Ứng viên vi phạm đợt 233 (T9 chỉ ghi nhận, không phán — parent/T10 phán)
- **F-233-P2-1:** P2 TỰ BÁO — DECODE #1 mở giữa pan-c (xem §8.4). Mẫu §7.1(2) — đề xuất KHÔNG vi phạm (giống F-231-P2-1/F-232-P2-1).
- **T9-233:** 0 ứng viên tự báo (xem §8.2 — launch daemon trong D1 không tạo/truncate file).
- **P1/P3/P4/T01/T2/T4/T5/T56/T7/T8:** xem LIMITS của họ (P4/T4/T8 chưa nộp lúc T9 đóng cờ).

## §9. Các luồng khác đợt 233 (đọc từ LIMITS của họ; T9 chỉ tóm tắt + đối chiếu)

- **P1-233: E22 ĐẠT** (§1: "Ducking × Ratio: đơn điệu + khớp mô hình Lsc0 trong 0,04 dB — ĐẠT"; ratio 2 → depth dự báo 1,98 dB, ratio 8 → 3,35 dB, ratio 4 (C1) 2,91 dB đã biết). E22 lần 1 hoãn sạch giữa chừng vì cửa DECODE (~00:45:50–~01:07Z và ~01:10–~01:16Z — khớp D1/D2 §8.4). P1 dùng bản parent §14.2-232 làm nguồn (agg-232 106.944 B / `0e06abba`, kiểm lại 01:42:53Z — KHÔNG ĐỔI).
- **P2-233: ĐẠT.** Tone 0/56 SẠCH — chuỗi 0/56 **3 → 4**. Vid 0/28 SẠCH, max 0,075318 dB; parity tone |Δ| max 0,047451 dB (HẸP HƠN đợt 232: 0,071 dB). Cửa sổ đầu vid sạch (F-220-P2-2 đã ĐÓNG). F-233-P2-1 tự báo DECODE (xem §8.4).
- **P3-233: REBOOT #182→#183 giữa đợt (~00:48:35Z — sự kiện lớn nhất đợt đối với P3).** tsc/suite/smoke xong trên #182 (00:42:58–00:48:44Z); long chết giữa chừng (không có JSON long); resume bằng `run-resume233b.sh` (00:59:09Z) — chạy LẠI long + a/b/c/d trên #183, không chạy lại smoke. Marker DECODE sót (mtime 00:48:44Z) gỡ tay ~00:59Z sau khi kiểm W1 vắng. P3-233 §8 còn placeholder chưa điền (xem §8.4). **F-233-P3-12 (F-226-P3-7 — ĐỀ XUẤT ĐÓNG, P3 + T5-233 đồng thuận):** flush chậm KHÔNG giải thích được bằng tương quan tuyến tính với thước sampler (5 đợt có mẫu 226/229/231/232/233; T5-233 §4 tổng hợp độc lập n=118 cặp, mọi đợt |r| ≤ 0,32) — parent phán lúc đóng 233.
- **P4-233 / T4-233 / T8-233: CHƯA NỘP CỜ lúc T9 đóng** (~02:04Z) — T10 tổng hợp (N11b, N2a lần 37, yên #100, harness/O8/kẹt live).
- **T01-233: HOÀN THÀNH** — GAP §161 append 00:44Z 05/12; boot #182 survey **12/12 nguồn khớp** (00:40–00:43Z, lúc còn sống); boot #181 survey từ hồ sơ đóng băng; boot #183 survey (xem T01-233 — header ghi survey #181 + #182 + #183).
- **T2-233: (m) FINAL #180 = 1 (đề xuất — robust STRONG dưới cả hai cách đọc).** FINAL #180 ENOSPC = UNDETERMINED (parent (e)-232, CHÍNH THỨC); chuỗi 83 → 84. FINAL #181 ENOSPC thuộc T9-233 (T2 không đo thêm ENOSPC đợt này — xem §6.1). Blind #74 / EPERM #150 / hole #30 / evidence-check đã chạy (xem T2-233 §3+).
- **T5-233: replay #180 = GẦN ĐẦY ĐỦ (171/172, thiếu gdb) — mẫu MỚI.** Verify 36/36 PASS (00:50:51Z). **Pin-cuối #180 đối chiếu: 16/16 MATCH với T9-232 §2** — corroborate pin #180 KHÔNG GHIM FINAL (CHÍNH THỨC). T5-233 cũng đồng thuận ĐÓNG F-226-P3-7 (§4).
- **T7-233: CA #64 TÍNH** (run 264 SUCCEEDED, cf-cuối 4.100 s); họ CA **51 → 52 = 28S/16T/8F**; SUCCEEDED chain 2 → 3. **OUTAGE: MỚI — CÓ (4 gap > 1.900 s, max 21.950,907 s)** — scheduler chết gián đoạn ~12h22m trong cửa sổ (đợt đầu tiên có OUTAGE mới sau nhiều đợt; parent phán). Ngưỡng GIỮ 1.900 s (phương án A); đợt 233 là đợt THỨ TƯ áp dụng đầy đủ ngưỡng này. (m) #181 thô — xem T7-233 (T9 không trích số chưa đọc kỹ).
- **T56-233: CHẤP NHẬN CÓ ĐIỀU KIỆN (DR chưa hồi sinh — bị chặn, xem §5).** Watcher-233 chạy (pid 14350, START 01:10:04Z, boot #183). **POSTBOOT #183 PASS poll1** sau repair-sớm (cờ 324 B / `d27b4276`, ghi 01:21:24Z). **POSTBOOT #181 = UNDETERMINED (fail-closed, chính thức); POSTBOOT #182 = UNDETERMINED (fail-closed, chính thức).** Replay #183: hệ thống KHÔNG ĐẦY ĐỦ, watcher repair bù (sơ bộ — chính thức thuộc T5-234). REDO + prune 104 + DR hồi sinh — xem T56-233 §2–§5.
- **T8-233: CHƯA NỘP CỜ lúc T9 đóng** — T10 tổng hợp (harness 6/6 trên #183 + O8 + kẹt #38/#39).

## §10. Nợ + giao phẩm + kiểm ổn định

### 10.1 Nợ sang đợt 234 (và parent/T10)
- **T9-234:** E-247 watch trên #183 (max 91,62% @01:48:05Z — theo dõi có ghim tiếp không) + pin-cuối #183 khi #183 chết + live-check #53 + B2 #45 + birefnet lần 83 + ENOSPC #183 FINAL (prefreeze 93/89/87 @01:57:28Z làm mốc — LƯU Ý ba grep lệch nhau, xem §6.3).
- **T5-234:** replay #183 CHÍNH THỨC (T56-233: hệ thống KHÔNG ĐẦY ĐỦ, sơ bộ) + pin-cuối #182 đối chiếu độc lập (T9-233: KHÔNG GHIM FINAL, xem §2) + fold.
- **T2-234:** (m) FINAL #181 (thô thuộc T7-233) + ENOSPC #181/#182 FINAL (đề xuất UNDETERMINED → chuỗi 84 → 86, xem §6.1/§6.2 — T2 đối chiếu nếu parent giao) + (m) #56 attempt 75 + blind #75 / EPERM #151 / hole #31 / evidence-check.
- **T56-234:** POSTBOOT #183 đã PASS (T56-233); REDO trên #183 kiểm trực tiếp marker/log (nợ từ (s)-232 — T56-233 đã điều tra nguyên nhân gốc, xem §2–§5 của họ) + watcher-234 + prune 105 + DR hồi sinh (bị chặn đợt 233 — xem T56-233 §5).
- **T7-234:** verdict run 265 + CA #65? + OUTAGE (4 gap mới đợt 233 — parent phán) + (m) #182 thô + DR theo dõi.
- **T4-234:** yên #100 (T4-233 chưa nộp — attempt2/3 + sổ đề xuất) + yên #101.
- **P1-234/P2-234/P3-234/P4-234/T8-234:** xem (s)-233 trong aggregate-233 (khi parent viết) — nợ đứng: N11b (n=34), N2a lần 38, playFalse @270,53 (lần thứ 4 liên tiếp?), RMS=0 (A), F-226-P3-7 (đề xuất ĐÓNG — parent phán lúc đóng 233), kẹt #38/#39.
- **Parent/T10 phán:** pin-cuối #181 KHÔNG XÁC ĐỊNH ĐƯỢC FINAL (đề xuất — §1); pin-cuối #182 KHÔNG GHIM FINAL (§2); FINAL #181 ENOSPC UNDETERMINED + chuỗi 84 → 85 (§6.1); FINAL #182 ENOSPC UNDETERMINED + chuỗi 85 → 86 (§6.2); E-247 (0 CEIL đợt 233 — VẪN ĐÓNG); F-233-P2-1 (đề xuất KHÔNG vi phạm — §7.1(2)); launch daemon trong D1 của T9 (0 file tạo/truncate — §8.2); #182 sống 4.119 s (P3-233 khớp ≈4.120 s); (q) chain: T10-233 trước 4 → sau 5; điều phối-233 = 6; parent-233 trước 6 → sau 7 (theo (q)-232 bản parent — chuỗi mới = 4).

### 10.2 Log đóng băng (round233-t9)
- `ram-sampler-FROZEN.log`: 67 dòng, md5 `3d89a8e5b4847562789e2855be14a2d1` (7 #182 00:43:08Z–00:49:08Z + 60 #183 00:58:03Z–01:57:06Z).
- `autotrigger-live/round233-t9/ram-sampler-FROZEN.log`: 67 dòng, md5 `99b278e44ae0181b458574956eb3acd0` (7 #182 + 60 #183).
- `b2-spikes-FROZEN.log`: md5 `ea8da33786fa4c572e5c96ba80e3439b` (220 spike: 39 #182 + 181 #183).
- `headroom-log-FROZEN.txt`: md5 `50aa287b632c68f6f3a1d1053221d30b` (4 probe: open #182 + reopen/mid/close #183, headroom=0 cả 4).
- Phân tích: `t9-233-analyze.out`, `t9-233-live-analyze.out`, `t9-233-b2-analyze.out` (lưu ý: phần cửa sổ cuối mỗi file phân tích BÁO LỖI FileNotFoundError `t9-232-windows.py` — analyzer nạp windows theo tên file cứng của đợt trước; phần thống kê chính đã in đầy đủ TRƯỚC lỗi; cửa DECODE/W1 đợt 233 T9 tính tay từ log đóng băng — xem §8.4/§8.5, không dùng analyzer cho phần cửa).
- Pin: `t9-233-pin181.out` (từ log đóng băng T9-232), `t9-233-pin182.out` (FINAL).
- Boot: #182 sống 23:39:56Z → 00:48:35Z (4.119 s); #183 từ 00:48:35Z, còn sống lúc đóng băng 01:57:28Z (tuổi 3.053 s lúc prefreeze; balloon 87,09%, KHÔNG ghim). POSTBOOT #183 PASS (T56-233); POSTBOOT #181/#182 UNDETERMINED (T56-233).

### 10.3 Giao phẩm
- `docs/PHASE9_ROUND233_T9_LIMITS.md` (file này) + file `.done` 0 B cùng tên + file paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round233-t9.txt` (2 entry).
- Stage theo quy tắc parent (k)-229: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1 vào LIMITS (xem §10.4).

### 10.4 Kiểm ổn định sau ghi
- **Ổn định sau khi ghi (kiểm 02:09:23Z, gate sạch 02:09:23Z):** aggregate-232 **106.944 B / md5 `0e06abba…`** và GAP **md5 `e98f8beb…` / 2.985 dòng** (tăng từ 2.972 dòng do T01-233 append §161 lúc 00:44Z — thay đổi hợp pháp) — aggregate-232 KHÔNG ĐỔI kể từ khi parent viết §14.2 lúc 00:32Z. Không có lần lật nào trong đợt 233.
- **Stage:** LIMITS đã stage lúc ghi — md5 trên đường repo-1 **`88939594…`** (39.515 B, mtime 02:09Z — TRƯỚC khi điền §10.4 này). `.done` 0 B ghi 02:09Z; paths `phase9-round233-t9.txt` ghi 02:09Z (2 entry, NUL-delimited, có NUL cuối — khớp định dạng đợt 232).
- **Lưu ý md5:** việc điền chính §10.4 này thay đổi md5/mtime của LIMITS so với giá trị đã stage ở trên — md5 CUỐI CÙNG xem báo cáo parent (handoff T9-233). Đây là mẫu đợt 232 (ghi md5 lúc stage, rồi ghi md5 cuối sau lần sửa cuối).
- **Marker trong lúc ghi LIMITS:** cả 4 đường vắng lúc kiểm 02:04:00Z (trước khi ghi) và 02:09:23Z (sau khi ghi) — không cửa nào mở trong lúc T9 ghi LIMITS/.done/paths.
