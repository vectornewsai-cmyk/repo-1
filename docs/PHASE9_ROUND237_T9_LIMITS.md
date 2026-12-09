# PHASE9_ROUND237_T9_LIMITS.md — T9-237 (E-247/pin/RAM/ENOSPC/B2/live-check/birefnet)

- Đợt: 237 (đợt thứ 47 theo hướng mới; Editing Core — Audio Mixer)
- Luồng: T9 (E-247/pin/RAM/ENOSPC/B2/live-check/birefnet)
- Mốc đợt 236 (parent §14.2-236, aggregate 93.820 B / `414df610`, 17 bullet (a)–(q), parent ĐÓNG LẠI): E-247 MỞ LẠI (ghìm lần 5 trên #187: 23 mẫu CEIL liên tiếp cả 2 sampler, 10:23:19–10:45:20Z, máy nhàn); pin-cuối #185/#186 = KHÔNG GHIM (FINAL); RAM min 229.268 kB (main, #187 @10:27:19Z, đang ghìm CEIL); kỷ lục 196.692 kB GIỮ; B2 #47 = 203 spike (~112/giờ); live-check #55 KHÔNG ĐẠT; birefnet lần 85: 0; ENOSPC #186 thô 50, #187 thô 25→26→69; DECODE chuỗi 39; W1 chuỗi 0; marker 125. Boot #188 (btime 1796469992 = 11:26:32Z, boot_id `c46bc7b6-…`).
- Thời gian T9 làm việc: 11:41Z–14:03Z 05/12/2026. Hạn cứng 14:35:51Z. Nộp cờ ~14:03Z.
- LƯU Ý NỀN: agg-236 = 93.820 B / `414df610` lúc mở (11:41Z) và lúc kiểm lại trước khi viết LIMITS này (14:03Z) — KHÔNG ĐỔI. agg-234 = `006b7c5d`, agg-235 = `bb7c312c`, GAP = 1.692.759 B / `dec055a5` (T01-237 append §164/§165 lúc 11:44:48Z) — đều khớp hồ sơ T01/T2/T5/T7-237. T9 không sửa bất cứ file nào ngoài scratch của mình và LIMITS này.

## §0. Verdict (T9-237)

- **E-247: KHÔNG GHIM MỚI trong đợt 237 — 0 mẫu CEIL trên cả 2 boot (#188: 103/104 mẫu; #189: 34/34 mẫu).** E-247 VẪN MỞ theo (f)-236; không có lần ghìm thứ 6. Chi tiết §3.
- **Pin-cuối #187 = KHÔNG XÁC ĐỊNH ĐƯỢC (đề xuất; T5-237 đồng thuận 31/32 + 1 ghi chú phương pháp).** #187 đã ghìm giữa đời (23 mẫu CEIL 10:23–10:45Z) rồi nhả; mẫu cuối 88,87% CEIL nhưng đuôi mù 2.052 s đủ dài để ghim lại (tái ghim chỉ cần 174,5 s). Parent/T2 quyết FINAL. Chi tiết §1.
- **Pin-cuối #188 = KHÔNG GHIM (đề xuất; T5-238 đối chiếu chéo, parent quyết FINAL).** 0 mẫu CEIL trong 103/104 mẫu quan sát; mẫu cuối 87,26%/89,41% CEIL; đuôi mù chỉ 58 s (main) / 5 s (live) trong khi tái ghim cần 125,3 s / 104,2 s ở tốc độ leo nhanh nhất đã thấy. Chi tiết §2.
- **Live-check #56: KHÔNG ĐẠT.** Live avail max 5.540.204 kB = 88,1% GUARD (#188 @12:50:10Z); trên #189 chỉ 28,7% GUARD. 0/138 mẫu ≥ GUARD. Tổng live = 5.305 + 138 = **5.443**; tổng FIRE giữ 2.
- **B2 #48: 363 spikes** (tất cả trên #188; 0 spike trên #189); top chrome 154; load1 max (watcher) 9,86; 0 spike sau 13:22:31Z.
- **Birefnet lần thứ 86: 0** — trigger không bao giờ nổ (consec=0 suốt 138 mẫu live); không có `birefnet-trigger.log`.
- **RAM min đợt 237 = 210.340 kB** (main, #189 @14:01:22Z, mẫu cuối đợt, bal 6.028.572, load1 0,36). Kỷ lục 196.692 kB VẪN GIỮ (210.340 > 196.692).
- **ENOSPC #188 thô: 79 @13:00:55Z** (mẫu cuối quan sát; FINAL → T2-238). **ENOSPC #189 thô: 1 @13:28:21Z → 29 @14:00:02Z** (FINAL → T2-238).
- **Headroom: 0/0/0/0/0/0** — 6 probe, trần inotify 63.737.
- **REBOOT #188→#189 lúc 13:25:42Z** — giữa đợt 237, KHÔNG lên kế hoạch, lần thứ 8 liên tiếp; #188 sống 7.150 s; #189 MỚI (btime 1796477142, boot_id `f81f02ed-…`). Reboot giết cả 4 daemon T9; T9 relaunch 13:28:21Z (gate sạch). Chi tiết §7.
- **T8-237 VẪN THIẾU cờ lúc nộp** (không LIMITS/.done/paths lúc 14:03Z). T9 không chờ.
- **F-237-T9-1: T9 TỰ BÁO 1 ứng viên W1** — append của daemon b2watch trong W1c (xem §8; lớp đo đạc được miễn trừ theo lệ đứng — parent phán).

## §1. Pin-cuối #187 — KHÔNG XÁC ĐỊNH ĐƯỢC (đề xuất; T5-237 đồng thuận)

- Nguồn: log đóng băng T9-236 (`ram-sampler-FROZEN.log` md5 `fce8dff8`, live `3afca19b` — đã xác minh khớp §10.2 T9-236 trước khi đếm). Script `t9-237-pin187.py` → `t9-237-pin187.out` (1.273 B, 11:43Z).
- Main n=82 (09:31:17–10:52:20Z), live n=82 (09:31:17–10:52:18Z). **23 mẫu CEIL liên tiếp cả hai sampler** (main 10:23:19–10:45:20Z; live 10:23:18–10:45:18Z) — ghìm giữa đời, E-247 lần 5. Max bal 6.443.824 = 100,00% CEIL. Min avail 229.268 (main) / 262.928 (live).
- Mẫu cuối: bal 5.726.784 = **88,87%** (cả hai sampler); gap tới CEIL 717.040 kB. Đuôi mù (wall) **2.052 s (main) / 2.054 s (live)** — sampler T9-236 dừng ~10:52Z (driver done 10:50:19Z, freeze 10:52:43Z) trong khi #187 sống tới 11:26:32Z.
- Tốc độ leo nhanh nhất +246.596 kB/phút (cả hai sampler) → tái ghim chỉ cần **174,5 s = 1/11,8 đuôi mù**. Leo phút cuối +84.352 kB/phút → cần 510,0 s = 1/4,0 đuôi mù. Burst sustained cần chỉ 349,4 kB/s (main) / **349,1 kB/s (live — đính chính: script T9 hardcode đuôi 2.052 s cho cả hai sampler; giá trị đúng theo đuôi live 2.054 s là 349,1, chênh 0,3 kB/s, không đổi verdict)** = 0,038× burst tối đa #173.
- **Verdict: KHÔNG XÁC ĐỊNH ĐƯỢC** — mẫu cuối đã nhả khỏi CEIL nhưng đuôi mù 34 phút đủ dài để ghim lại mà không quan sát được; không có cách nào loại trừ ghim lúc chết. Phân biệt rõ: ghìm GIỮA đời (23 mẫu CEIL — bằng chứng E-247) ≠ ghìm LÚC CHẾT (câu hỏi pin-cuối).
- Đồng thuận T5-237: T5 đếm độc lập từ cùng 2 log đóng băng — **31/32 khớp tuyệt đối + 1 ghi chú phương pháp** (burst live 349,4 → 349,1 kB/s, xem trên). T5 phán UNDETERMINED (đề xuất). **2 luồng đồng thuận; parent/T2 quyết FINAL.**
- Đính chính nhỏ: T9-236 §3 ghi "mẫu cuối 10:51:20Z bal 5.642.432" — log đóng băng có thêm 1 mẫu sau đó (10:52:20Z bal 5.726.784); §5 T9-236 (n=82) đã đúng. Không đổi verdict.
- Caveat: đầu đời mù 91 s (09:29:46–09:31:17Z) không quan sát được; không ảnh hưởng câu hỏi lúc chết. Đồng hồ wall chạy NHANH ~33 s — đuôi mù thật có thể ngắn hơn tới ~33 s (trường hợp xấu nhất ~2.019 s), vẫn không đổi verdict (tái ghim 174,5 s = 1/11,6 đuôi xấu nhất).

## §2. Pin-cuối #188 — KHÔNG GHIM (đề xuất; T5-238 đối chiếu, parent quyết FINAL)

- Nguồn: log đóng băng T9-237 (`ram-sampler-FROZEN.log` md5 `ceee9bf1`, live `2716b586` — đếm trong lượt này). Script `t9-237-pin188.py` → `t9-237-pin188.out`.
- Main n=103 (11:43:09–13:25:17Z), live n=104 (11:43:09–13:26:10Z). **0 mẫu CEIL cả hai sampler.** Max bal 5.622.620 = **87,26%** (main) / 5.761.156 = **89,41%** (live). Min avail 491.660 (main) / 481.860 (live). bal ≥6M: 0; avail <512k: 2/2; avail <300k: 0/0.
- Mẫu cuối: main 13:25:17Z bal 5.622.620 = 87,26%, avail 1.114.276, load1 1,64; live 13:26:10Z bal 5.761.156 = 89,41%, avail 1.008.576, load1 1,88. Gap tới CEIL 821.204 kB (main) / 682.668 kB (live).
- Đuôi mù: #188 chết 13:25:42Z (btime #189, khung btime/journal); đồng hồ wall chạy NHANH ~33 s nên trong khung date, lúc chết ≈ 13:26:15Z. Đuôi mù **58 s (main) / 5 s (live)** — hai khung tính cho cùng kết quả (58 s main; live 5 s vì mẫu live cuối muộn hơn 53 s). Mẫu live cuối 13:26:10Z vẫn mang boot_id `c46bc7b6` — bằng chứng khung date trễ ~33 s so với khung btime (xem §7).
- Tốc độ leo nhanh nhất trên #188: **+393.216 kB/phút** (cả hai sampler, 11:48:09/10Z→11:49:09/10Z) → tái ghim cần **125,3 s (main) / 104,2 s (live)** — gấp 2,16× / 20,8× đuôi mù. Leo phút cuối +103.264 kB/phút (main, cần 477 s) / +138.536 kB/phút (live, cần 296 s).
- Kiểm burst cực đoan: cần 14.158,7 kB/s sustained trong 58 s (main) = **1,54× burst tối đa #173 (9.200 kB/s)**; 136.533,6 kB/s trong 5 s (live) = **14,8× burst #173**. Ngay ở burst tối đa #173 sustained trọn 58 s cũng chỉ bù 533.600 kB < gap 821.204 kB.
- Kiểm robustness (đuôi xấu nhất +33 s): đuôi main 91 s → burst cần 9.024 kB/s = 0,98× burst #173 — NHƯNG tốc độ leo sustained nhanh nhất đã thấy (+393.216 kB/phút = 6.553,6 kB/s) vẫn cần 125,3 s > 91 s; và sampler live (đuôi 5 s, xấu nhất 38 s) cần 104,2 s ở tốc độ đó, burst 17.965 kB/s = 1,95× burst #173. Verdict đứng cả trong trường hợp xấu nhất.
- **Verdict: KHÔNG GHIM** — chắc chắn ở mức quan sát được (0 mẫu CEIL trong 103/104 mẫu, đuôi mù ngắn hơn nhiều so với mọi thời gian tái ghim đã thấy, burst cần vượt xa kỷ lục).
- Caveat: đầu đời mù 997 s (11:26:32–11:43:09Z, trước khi sampler T9-237 lên) không quan sát được; mẫu đầu đã ở 76,44% CEIL — KHÔNG loại trừ #188 từng ghìm trong đầu đời (câu hỏi E-247, không phải pin-cuối). T5-238 đối chiếu độc lập; parent quyết FINAL.
- Kiểm chéo sampler: common ts chỉ 3 (hai sampler lệch pha ~3–7 s) — CEIL-agreement 3/3, balloon agreement 3/3; dãy balloon hai sampler khớp nhau từng mẫu kề (ví dụ bal 4.686.848 @12:30:10Z live / 12:30:13Z main, 4.822.580 @12:31:10Z / 12:31:13Z — xem .out).

## §3. E-247 — KHÔNG GHIM MỚI trong đợt 237 (vẫn MỞ theo (f)-236)

- Sampler chính (n=137, 11:43:09–14:01:22Z): **0 mẫu CEIL**. Sampler live (n=138): **0 mẫu CEIL**.
- Theo boot — #188 (c46bc7b6): main n=103, live n=104, CEIL 0/0, bal max 5.622.620 / 5.761.156 (87,26% / 89,41%).
- Theo boot — #189 (f81f02ed): main n=34, live n=34, CEIL 0/0, bal 4.755.648–6.028.572 (max 93,55% CEIL @14:01:22Z — mẫu cuối đợt).
- **E-247 VẪN MỞ** (parent (f)-236 mở lại sau ghìm lần 5 trên #187); đợt 237 không có lần ghìm thứ 6. Chuỗi ghìm quan sát được giữ #176/#177/#178/#180/#187 (5 lần).
- CẢNH BÁO cho T9-238: balloon trên #189 leo đều 4.755.648 @13:28:21Z → 6.028.572 @14:01:22Z (+1.272.924 kB trong 33 phút, ~+38.573 kB/phút); 6 mẫu cuối 5.883.200 → 5.738.360 → 5.823.148 → 5.899.656 → 5.967.832 → 6.028.572; tốc độ cặp cuối +60.740 kB/phút → tới CEIL sau ~6,8 phút nữa nếu giữ đà (tức ~14:08Z). #189 có thể ghìm ngay sau khi đợt đóng — T9-238 theo dõi sát.

## §4. Birefnet — lần thứ 86: 0

- Trigger không bao giờ nổ: avail không bao giờ ≥ GUARD 6.291.456 kB (max live 5.540.268); consec=0 suốt 138 mẫu live (`trigger=watch consec=0` ×138, grep `WOULD-FIRE|FIRE|MISSED-WINDOW|defer` = 0). Không có file `birefnet-trigger.log` trong `autotrigger-live/round237-t9/`.
- Birefnet lần 86: **0** (kỳ vọng 0 — đúng).

## §5. RAM

- Sampler chính (n=137, 11:43:09–14:01:22Z): min **210.340** @14:01:22Z (#189, bal 6.028.572, load1 0,36, sf 599.320); max 5.392.312 @12:50:15Z (#188); mean 1.820.441,6; gateA (avail ≥1 MB) 88/137; CEIL 0; guard (≥GUARD) 0; load1 max 9,86; avail <512k 11; avail <300k 1; bal ≥6M 1; bal==0 0; sag 0; floor 0.
- Sampler live (n=138, 11:43:09–14:01:22Z): min **231.344** @14:01:22Z (#189, load1 0,36); max 5.540.268 @12:50:10Z (#188); mean 1.800.374,3; gateA 85/138; CEIL 0; guard 0; load1 max 9,86; <512k 12; <300k 1; bal ≥6M 1.
- Theo boot — #188 (c46bc7b6): main n=103 min 491.660 max 5.392.312 mean 2.166.624,2, gateA 82/103, CEIL 0, <512k 2, bal 776.308–5.622.620; live n=104 min 481.860 max 5.540.268 mean 2.136.078,5, gateA 79/104, CEIL 0, <512k 2, bal 776.308–5.761.156.
- Theo boot — #189 (f81f02ed): main n=34 min 210.340 max 1.803.748 mean 771.712,1, gateA 6/34, CEIL 0, <512k 9, <300k 1, bal 4.755.648–6.028.572; live n=34 min 231.344 max 1.803.288 mean 773.514,6, gateA 6/34, CEIL 0, <512k 10, <300k 1, bal 4.755.648–6.028.572.
- **RAM min đợt 237 = 210.340 kB → kỷ lục 196.692 kB VẪN GIỮ.** (Đợt 236: 229.268 kB — đợt 237 thấp hơn, do balloon #189 leo cao cuối đợt trong lúc máy nhàn load1 0,15–0,36.)
- Dải RAM<512k (main): #188: 12:07:12Z (1), 13:24:17Z (1); #189: 13:41:22Z (1), 13:45:22Z (1), 13:49:22Z (1), 13:55:22–13:56:22Z (2), 13:58:22–14:01:22Z (4). Tổng 11.
- Swapfree: #188 main 707.260 → 548.968; #189 main 915.012 → 599.320.
- Khe lớn nhất giữa các mẫu: **184 s** (reboot #188→#189, main 13:25:17→13:28:21Z); live 131 s (13:26:10→13:28:21Z); các khe còn lại ≤61 s (trôi đồng hồ).

## §6. ENOSPC + headroom

- **ENOSPC #186 FINAL = UNDETERMINED** (T2-237, đề xuất, fail-closed — xem (n)-236 giao T2-237; T9 chỉ ghi lại).
- **ENOSPC #187 FINAL = UNDETERMINED** (T2-237, đề xuất, fail-closed — xem (n)-236 giao T2-237; T9 chỉ ghi lại). Số thô T9-236: 25 @09:59:18Z → 26 @10:00:18Z → 69 @10:50:19Z; đuôi mù 10:50:19Z→11:26:32Z = 2.173 s; journal mất theo reboot (T2-237 xác minh trực tiếp: `journalctl --list-boots` chỉ còn boot hiện tại).
- **ENOSPC #188 thô: 79 @13:00:55Z** (mẫu cuối quan sát — mid-237 probe ×3: 78 @13:00:15Z, 79 @13:00:35Z, 79 @13:00:55Z; mở 11 @11:43:09Z; T56-237 đếm 57 @12:35:50Z — khớp đà tăng ~0,87/phút). Đuôi mù 13:00:55Z→13:25:42Z = 1.487 s (khung date) không quan sát được; journal #188 mất theo reboot (T9 xác minh: `journalctl --list-boots` nay chỉ còn #189). FINAL → T2-238 (dự kiến UNDETERMINED theo tiền lệ — parent quyết).
- **ENOSPC #189 thô: 1 @13:28:21Z → 29 @14:00:02Z** (mở sau relaunch + close probe; +28 trong 31,7 phút ≈ 0,88/phút — cùng tốc độ #188). FINAL → T2-238.
- **Headroom: 0 tại cả 6 probe** (trần inotify 63.737): open #188 @11:43:09Z, mid ×3 @13:00:15/35/55Z, open #189 @13:28:21Z (sau relaunch), close @14:00:02Z. Log `headroom-log-FROZEN.txt` 6 dòng, md5 `1c293297`.
- Driver (đợt 2, sau relaunch) đã thoát sau close probe ("driver done 14:00:02Z"). Lưu ý: vòng lặp `if HM="13:00"` chạy mid probe 3× (13:00:15/35/55Z) — trùng lặp vô hại, cùng kết quả (như đợt 236).

## §7. Yên #104 + live-check #56 + B2 #48 + reboot #188→#189

- **Yên #104 (T4-237): 0/1 KHÔNG ĐẠT.** Cả 3 attempt đều 20/20 nhưng không lượt nào hợp lệ: att1/att2 LOP B VI PHẠM (B2 — load1 max 6,03 / 5,51); att3 LOP B ĐẠT 5/5 nhưng tickCost median 64,0 ms > 60 → fail-closed. Chuỗi 0-valid 0 → 1 (đề xuất, parent quyết — tiền lệ đợt 179). P3' GIỮ 66; median n GIỮ 61, mean GIỮ 48,1393; sổ đề xuất 188/191 distinct, occ 280/299 — CHƯA THĂNG CẤP.
- **Live-check #56: KHÔNG ĐẠT.** Live avail max toàn đợt 5.540.268 kB (#188 @12:50:10Z) = 88,1% GUARD; trên #189 max chỉ 1.803.288 @13:30:21Z = 28,7% GUARD. 0/138 mẫu ≥ GUARD. Tổng live = 5.305 + 138 = **5.443**; tổng FIRE giữ 2 (0 WOULD-FIRE đợt này).
- **B2 #48: 363 spikes** (log đóng băng 5.082 dòng, md5 `30a66630`; spike đầu 11:43:09Z, cuối 13:22:31Z — KHÔNG spike nào sau 13:22:31Z: tải <3,0 suốt ~3 phút cuối #188 và toàn bộ #189). Theo boot (header `boot=`): #188 363, #189 0. Top comm (ps đã lọc lúc ghi): chrome 154, WebKitWebProces 73, hatch 62, MainThread 22, ffmpeg 17, python3 15, find 15, ffprobe 3, grep 1, privsep-test-fu 1; ps vẫn top = 0. Load1 max (watcher) 9,86. Phủ sóng 115m34s (11:43:09–13:25:42Z #188 + 13:28:21–14:01:22Z #189, trừ khe reboot 184 s) → **~188 spike/giờ** (riêng #188: 363 spike / 82m33s ≈ 264/giờ; #189: 0 spike / 33m01s). Đợt 236: ~112/giờ.
- B2 theo cửa: W1a 29 (WebKitWebProces 16, hatch 13, load1 max 6,03), W1b 20 (hatch 11, WebKitWebProces 9, load1 max 5,51), W1c 7 (WebKitWebProces 4, hatch 3, load1 max 3,85), D1 29 (chrome 25, load1 max 9,86), D2 138 (chrome 101, hatch 28, find 9, load1 max 6,41). Khớp T4-237 §5 (att1 71 / att2 49 / att3 17 spike theo sampler của T4 — khác phạm vi đếm của T9, không mâu thuẫn).
- **REBOOT #188→#189 lúc 13:25:42Z (btime #189 1796477142, boot_id `f81f02ed-…`) — giữa đợt 237, KHÔNG lên kế hoạch, lần thứ 8 liên tiếp** (chuỗi T01-237 §3: #187→#188 là lần 7). #188 sống **7.150 s** (1796477142 − 1796469992). Reboot giết cả 4 daemon T9 (pid 77514–77517 GONE, xác minh trực tiếp qua /proc lúc 13:27:06Z); T9 relaunch 13:28:21Z (gate sạch 13:28:07Z, driver tự gate lại trước probe). Khe mẫu: main 184 s (13:25:17→13:28:21Z), live 131 s (13:26:10→13:28:21Z).
- Bằng chứng khung đồng hồ: mẫu live cuối 13:26:10Z (date) vẫn mang boot_id `c46bc7b6` trong khi btime #189 = 13:25:42Z — date chạy NHANH ~33 s so với khung btime/journal (journal #189 entry đầu 13:25:59Z, khớp btime +17 s). Mọi đuôi mù xuyên reboot trong LIMITS này mang độ bất định ±33 s; verdict pin #188 đứng cả trong trường hợp xấu nhất (xem §2).

## §8. Kỷ luật W1/DECODE (T9 tự báo + ứng viên)

- Cửa đợt 237 (nguồn: P3-237 §13.1/§13.3, T4-237 §7.1/§7.2): D1 (smoke) 11:50:36–11:53:47Z; D2 (driver) 11:53:56–12:29:04Z (marker đặt 1 lần lúc driver khởi động, gỡ bởi trap khi driver xong — không stale gap, không reboot trong cửa); W1a 12:29:25–12:33:15Z; W1b 12:36:35–12:40:32Z; W1c 12:44:53–12:48:33Z. Marker DECODE hiện liên tục 11:50:36–12:29:04Z (D1+D2, 38m28s). P3 KHÔNG mở DECODE trong 10 phút đầu (marker đầu 11:50:36Z, 14m45s sau spawn 11:35:51Z).
- **F-237-T9-1 (T9 TỰ BÁO, W1, 1 sự kiện):** append của daemon b2watch vào `round237-t9/b2-spikes.log` lúc **12:46:46Z** trong W1c (12:44:53–12:48:33Z) — spike cuối trong W1c (load1 3,14, top hatch pid 698). T4-237 §7.2 đã liệt kê file này là ứng viên W1 #7. Bối cảnh: b2watch là daemon đo đạc chạy liên tục theo cadence (ghi khi load1 ≥3,0); bản thân các append của daemon là lớp đo đạc được miễn trừ theo tiền lệ đứng (p)-204..208 — parent phán vi phạm hay miễn trừ. T9 không tự phán.
- Append của daemon trong các cửa (lớp đo đạc được miễn trừ đứng — parent quyết):
  - Sampler chính: W1a 4 + W1b 4 + W1c 4 + D1 3 + D2 35 = **50 mẫu** trong cửa.
  - Sampler live: W1a 4 + W1b 4 + W1c 4 + D1 3 + D2 35 = **50 mẫu** trong cửa.
  - b2watch: W1a 29 + W1b 20 + W1c 7 + D1 29 + D2 138 = **223 spike** trong cửa.
- Mọi lần ghi CHỦ ĐỘNG của T9 đều kiểm gate trước và đều ngoài cửa: setup 11:42:39Z (copy script), driver 11:43:01Z, pin187.py 11:43:47Z + chạy 11:43:48Z, script analyze 11:45:12Z, windows.py 13:30:35Z (sau khi điền cửa từ P3/T4), relaunch daemon 13:28:21Z (gate sạch 13:28:07Z + driver tự gate lại trước probe open-237), freeze 14:01:33Z (gate sạch 14:01:22Z), analyze 14:01:46Z (gate sạch), pin188.py + chạy 14:02:22Z (gate sạch), LIMITS này 14:03:10Z (gate sạch). Bài học F-235-T9-2 đã áp dụng: KHÔNG script nào của T9 rơi vào cửa (khác đợt 235); KHÔNG nối lệnh ghi bằng `;` sau kiểm gate.
- Ứng viên khác (parent/T10 phán, T9 chỉ ghi lại):
  - **F-237-P3-1, F-237-P3-2** (P3 tự báo, W1): analysis lần 1 khởi động 12:29:31Z trong W1a dù gate báo BLOCKED (2 file); flush-pool lần 2 kết thúc 12:37:15Z trong W1b (2 file). P3: 0 vi phạm DECODE.
  - **F-237-P2-1** (P2 tự báo, DECODE): volkey attempt 1 chồng lấn DECODE — VOID (xem P2-237 §4.3, P3-237 §13.2).
  - **F-237-T4-9** (T4 quét, W1): 9 ứng viên (P1×6, P3×2, T9×1 — T9 chính là F-237-T9-1 trên đây); không có file repo-1 nào.
  - **F-237-T4-14** (T4 tự báo, thủ tục): sửa 2 script quét ~12:50Z không kiểm gate riêng trước — thực chất sạch (marker gỡ 12:29:04Z, không tạo lại); T4 đề xuất parent phán KHÔNG VI PHẠM.
  - T2-237: 1 lần ABORT đúng (sweep, DECODE hiện 11:51:5xZ, 0 byte) + chờ W1 2 lần — không vi phạm. P4: 1 BLOCKED (DECODE giết tsc-appsweb attempt1, ABORT 11:50:42Z — cơ chế gate hoạt động đúng). P1: xem P1-237. T5: 0 ứng viên. T7: 0 vi phạm. T56: 0 lần ghi trong cửa (1 lần thử prune bị GATE-BLOCKED 11:51:44Z, hoãn đúng luật).
- Chuỗi nền: DECODE 39 (sau (h)-236); W1 0 (sau (i)-236); marker 125 (đề xuất T01-237: 125 → 127 cách đọc A, dự phòng 126 — parent quyết).
- Boot #188 sống 7.150 s; #187 sống 7.006 s theo (g)-237/T01-237. Reboot #188→#189 13:25:42Z KHÔNG lên kế hoạch — lần thứ 8 liên tiếp giữa đợt (chuỗi (g)-236: #186→#187 là lần 6, #187→#188 là lần 7).

## §9. Tóm tắt các luồng khác (đọc từ LIMITS của họ)

- **P1-237: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Fix F-236-P1-1 artefact `stepOf` ĐẠT (0/10 cả 2 script); meter mixer khớp mức render thật ĐẠT (max |Δ| 0,232 dB ≤ 0,5 dB); volume keyframe parity ĐẠT có điều kiện — bug clamp thật đã tìm + sửa (pre-fix 3,55 dB; post-fix max 0,0983 dB; W1 0,0252 dB — parent quyết có áp tiền lệ (k)-229 cho W1 không); nested clips phase 1 KHÔNG LÀM (hết đợt).
- **P2-237: tone 0/56 ĐẠT** (max 0,048771 dB, biên +0,000229 dB — SÁT; chuỗi 0/56 0 → 1, đợt sạch đầu tiên kể từ 234); vid 0/28 ĐẠT (max 0,061189 dB); cửa sổ đầu vid 4/4 PASS SẠCH (RAMP không tái diễn, đợt sạch thứ 8 liên tiếp); volume keyframe MỚI max 0,244 dB ngoài cửa sổ đầu (CHƯA CÓ giới hạn đứng; P2 đề xuất ≤0,30 dB); F-237-P2-1 volkey attempt 1 chồng DECODE (tự báo, VOID); đồng hồ media 0,47–0,88× → F-227-P2-2 GIỮ MỞ; (A) cơ chế ĐẠT lần 2, đồng hồ KHÔNG ĐẠT.
- **P3-237: J live 34/34, 0 trượt; J15 0/819, biên 0,318 s KHÔNG ĐỔI (đợt thứ 4 liên tiếp); N11b n 42→44, median 2,474→2,502 s (ĐỔI), ĐẠT 40/44; playFalse 0 hit (chuỗi 235:1→236:1 ĐỨT); RMS=0 (A) 2 mẫu đơn lẻ — KHÔNG SẠCH (chuỗi sạch 236 = 1 ĐỨT); PFR 0/207; sampler v2 BẬT (early-rate 44,4% > 15% — lần đầu BẬT kể từ 232); drift xấu đi rõ (114 cụm, overBar 767); P3 tự báo 2 vi phạm W1 (F-237-P3-1, F-237-P3-2); (A) cơ chế ĐẠT, tiêu chí (4) chờ poll tải 5m17s — parent phán.** KHÔNG reboot giữa đợt lúc P3 nộp (reboot 13:25:42Z xảy ra SAU khi P3 nộp ~12:59Z).
- **P4-237: harness 55/56 ×3** (chỉ N2a, lần thứ 41, bit-identical với 206–236); N11b CHUẨN n=44, median 2,502, ĐẠT 40/44 — khớp P3 từng số; tsc 0 lỗi; vite PASS (bundle Be6dw1tm không đổi); parity test 40/40; wide 20/20; RMS=0 (A) 2 mẫu; playFalse 0; PFR 0/207; KHÔNG reboot giữa đợt lúc P4 nộp (reboot 13:25:42Z xảy ra SAU khi P4 nộp).
- **T5-237: Replay #186 = REPLAY ĐẦY ĐỦ 172/172** (đề xuất CHÍNH THỨC — caveat khe 797 s trước-cài; chuỗi FULL liên tiếp 2 → 3 đề xuất); **pin #186 = KHÔNG GHIM — xác nhận lại 38/38 MATCH với T9-236** (FINAL không đổi); **pin-cuối #187 = KHÔNG XÁC ĐỊNH ĐƯỢC (đề xuất — đồng thuận T9+T5, 31/32 khớp)**; fold GIỮ #17 (kiểm lần 25, byte-identical, md5 `6d9c3c49`).
- **T2-237: (m) #186 FINAL = 1 (đề xuất, 2 luồng T7+T2 đồng thuận); ENOSPC #186/#187 FINAL = UNDETERMINED (đề xuất, fail-closed); chuỗi ENOSPC đề xuất #186: 89→90, tập 34→35, liên tiếp 24→25; #187: 90→91, tập 35→36, liên tiếp 25→26;** blind #78 ĐỨNG; EPERM #154 TẮT (lần thứ 18 liên tiếp); hole #34 = 0 mới; evidence #101 = 0/6; (m) #56 attempt 78 +0 (lần thứ 17), tổng GIỮ 222.
- **T7-237: CA #68 KHÔNG TÍNH** (đề xuất — NHẠY; run 917d0ef6 SUCCEEDED, cf-cuối 7 s; họ CA GIỮ 53 = 29S/16T/8F; SUCCEEDED chain 0 → 1; chuỗi verdict nhạy 1 → 2); **OUTAGE: không mới** (cửa sổ đợt 236, gap max 1.800,000 s; tổng GIỮ 18); **(m) #187 thô 47,496/47,565/47,601 ms** (3 legs, run 917d0ef6 duy nhất → T2-238 FINAL); (m) #188 SƠ BỘ RỖNG; DR VẪN TẮT.
- **T56-237: POSTBOOT #187 FAIL** (từ hồ sơ đóng băng — replay không chạy trên #187 trong 96+ phút, dpkg.log 2 dòng; parent có thể hạ xuống UNDETERMINED); quan sát #188: postboot check-only exit 0 lúc 11:50:24Z, NEED 13/13 (CHỈ LÀ QUAN SÁT — POSTBOOT #188 chính thức thuộc T56-238); REDO ĐÃ ĐÓNG WONTFIX; prune 108 (queue 59→58, tồn đọng GIỮ 30); STALE GIỮ 15; ENOSPC #188 thô 57 @12:35:50Z.
- **T01-237: survey #188 12/12 nguồn khớp; #187 tái dựng đầy đủ (sống 7.006 s, reboot lần 7 liên tiếp); marker đề xuất 125 → 127 (cách đọc A), dự phòng 126; GAP §164 + §165 đã append dạng section đầy đủ.**
- **T4-237: yên #104 0/1 KHÔNG ĐẠT** (xem §7); sổ đề xuất 188/191, occ 280/299 — CHƯA THĂNG CẤP; median n GIỮ 61, mean GIỮ 48,1393; P3' GIỮ 66; labellag (b) + lag5 cả hai chuỗi 0 GIỮ 0.
- **T8-237: THIẾU cờ lúc T9 nộp** (không LIMITS/.done/paths lúc 14:03Z).

## §10. Nợ + bàn giao + kiểm ổn định

### §10.1 Bàn giao cho đợt 238
- (m) #188 thô → T7-238 (sơ bộ RỖNG theo T7-237 — T7-238 xác nhận lại); ENOSPC #188 FINAL + #189 thô → T2-238; (m) #187 FINAL → T2-238 (thô 47,496/47,565/47,601 ms); Replay #187 → T5-238; pin-cuối #188 → T5-238 (T9 đề xuất KHÔNG GHIM — xem §2); POSTBOOT #188 → T56-238; survey #189 → T01-238; blind #79 / EPERM #155 / hole #35 / (m) #56 attempt 79 → T2-238.
- E-247: VẪN MỞ; **#189 đang leo balloon nhanh (6.028.572 @14:01:22Z, 93,55% CEIL, đà +60.740 kB/phút cặp cuối) — T9-238 theo dõi sát, có thể ghìm ngay sau khi đợt 237 đóng.**
- F-237-T9-1, F-237-P3-1, F-237-P3-2, F-237-P2-1, F-237-T4-9, F-237-T4-14: parent/T10 phán (xem §8).
- Sổ đề xuất 188/191: parent quyết riêng có thăng cấp không (T4 đề xuất, chưa thăng cấp).
- F-227-P2-2 VẪN MỞ (thử nghiệm (A) cần nhưng chưa đủ — tiêu chí đồng hồ không đạt lần 2 liên tiếp).
- T8-237 thiếu cờ — T10/parent ghi nhận (harness/O8 đợt 237 chưa có bằng chứng trong tay T9).

### §10.2 File bàn giao (T9-237)
- `repo-1/docs/PHASE9_ROUND237_T9_LIMITS.md` (file này) + `.done` (0 B) + paths file NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round237-t9.txt` (2 entry).
- Scratch `hidden_files/round237-t9/`: `t9-237-windows.py`, `t9-237-analyze.py` + `.out`, `t9-237-live-analyze.py` + `.out`, `t9-237-b2-analyze.py` + `.out`, `t9-237-pin187.py` + `.out`, `t9-237-pin188.py` + `.out`, `t9-237-driver.sh` (md5 `bc253b9b…`), `driver.out` + `driver-FROZEN.out`, `ram-sampler-FROZEN.log` (137 dòng, md5 `ceee9bf1`), `autotrigger-live/round237-t9/ram-sampler-FROZEN.log` (138 dòng, md5 `2716b586`), `b2-spikes-FROZEN.log` (5.082 dòng, md5 `30a66630`), `headroom-log-FROZEN.txt` (6 dòng, md5 `1c293297`), `sampler.sh` (md5 `3d6306ab…`), `b2watch.sh` (`16516935…`), `probe-once.py` (`9972fe02…`), `sampler-autotrigger.py` (`ae337f5c…`) — 4 script đo giống hệt đợt 236 (copy byte-for-byte, md5 khớp §10.2 T9-236).
- Log đóng băng T9-236 đã xác minh trước khi đếm pin187: ram-sampler `fce8dff8`, live `3afca19b`, b2 `0ed1f83b`, headroom `3536ef6d` — đều khớp §10.2 T9-236.

### §10.3 Kiểm ổn định sau khi viết
- Kiểm lúc 14:03Z (trước khi viết LIMITS): agg-236 93.820 B / `414df610`, agg-234 `006b7c5d`, agg-235 `bb7c312c`, GAP 1.692.759 B / `dec055a5` — đều đúng bản parent/T01-237, KHÔNG ĐỔI.
- Bài học đợt 179/185: kiểm lại ổn định vài phút sau khi nộp (viết lại sau khi đóng đã xảy ra 2 lần) — T10/parent kiểm lại trước khi đóng đợt.

### §10.4 Nợ đứng (không đổi)
- G1 deinterlace: chờ quyết của user (hỏi 13:44 16/11, chưa trả lời). File oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`: số phận chưa quyết. ci-security.yml 403 chờ user. TTS 39 cấm kiểm lại. R9 (a) số đếm vẫn 16.

### §10.5 Ghi chú về reboot giữa đợt (CHỈ GHI LẠI — T9 không sửa gì)
- Reboot #188→#189 lúc 13:25:42Z xảy ra SAU khi 10/12 luồng đã nộp cờ (P1/P2/P3/P4/T01/T2/T4/T5/T56/T7 đều nộp trước 13:00Z; chỉ T8 thiếu và T9 đang đo). Các LIMITS đã nộp ghi "KHÔNG reboot giữa đợt" đều ĐÚNG tại thời điểm họ viết — nay đã LỖI THỜI ở điểm này; parent/T10 ghi nhận, không phải lỗi của các luồng đó.
- T9-237 là luồng duy nhất còn đo lúc reboot (sampler chạy tới 13:25:17Z/13:26:10Z); dữ liệu #188/#189 trong LIMITS này là bằng chứng trực tiếp duy nhất về reboot giữa đợt 237.
