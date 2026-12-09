# PHASE9_ROUND231_T9_LIMITS.md — T9 đợt 231 (HEADROOM/ENOSPC: E-247 + PIN-CUỐI #178 FINAL + PIN-CUỐI #179 + LIVE-CHECK #50 + B2 #42 + BIREFNET 80 + ENOSPC #179/#180)

T9 đợt 231 — HEADROOM/ENOSPC. Phase 9 VCut build loop, đợt thứ 41 theo hướng mới (Editing Core — Audio Mixer). Mở lượt cron 12:35 +07 04/12/2026 (= 05:35:51Z). Hạn cứng 08:35:51Z 04/12/2026. **Hai boot trong đợt:** #179 (btime 1796361145 = 05:12:25Z, boot_id `2da672dd-e1ee-4706-8509-ea6879672d10`) lúc mở; **#180 MỚI** (btime 1796368881 = 07:21:21Z, boot_id `e94fd474-314d-43da-a9bd-3eefc461e91c`) sau reboot giữa đợt 07:21:21Z. **#179 sống 7.736 s** (05:12:25Z → 07:21:21Z = 2h 8m 56s — số btime trừ trực tiếp, điều phối đã đính chính từ 7.556 s sai; xem §0.1).

Nguồn điều hành đợt 230: **quyết parent §14.2-230** (aggregate-230 75.937 B / md5 `0cfd825b…`, parent viết 05:59:54Z, T9 xác minh trực tiếp trên đĩa 06:39Z — đọc đầy đủ 19 bullet (a)–(s)) — KHÔNG phải §14.1/T10. Baseline lúc mở: aggregate-230 51.546 B / `55da3b3e` (§14.2 TRỐNG lúc đó); GAP 1.582.651 B / `94fcb746` / 2.945 dòng. Thay đổi nguồn TRONG đợt (đã xác minh, hợp pháp): parent viết §14.2-230 05:59:54Z → aggregate-230 75.937 B / `0cfd825b` (rơi vào khe sạch giữa DECODE #1 đóng 05:59:20Z và DECODE #2 mở 06:14:51Z, trước W1a 06:19:27Z — P3-231 §8 xác nhận; quy tắc mới (i)-230 được tuân thủ); parent đính chính §159 06:11:27Z → GAP 1.597.120 B / `2969c2a3` / 2.959 dòng. Nguồn ổn định lúc đóng (xem §10).

## §0. Verdict — PIN #178 KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL) + PIN #179 KHÔNG GHIM + E-247 GHIM TRÊN #180 (xác nhận lần 4) — E-247 VẪN ĐÓNG

- **Pin-cuối #178: KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL)** — khớp T5-231 độc lập từng số (xem §1). Parent (f)-230 đã quyết như vậy; phân tích đuôi mù 1.376 s của T9/T5 củng cố verdict.
- **Pin-cuối #179: KHÔNG GHIM** (verdict T9-231 — boot chết trong đợt, dữ liệu đủ; T5-232 đối chiếu độc lập + parent quyết chính thức). 96 mẫu mỗi sampler, 0 mẫu CEIL, max 91,31%, mẫu cuối 90,26% @07:21:27Z (wall), cách CEIL 627.884 kB; tái ghim cần 101,5 s ở tốc độ leo nhanh nhất từng thấy, vượt xa đuôi mù ~0–22 s (xem §2).
- **E-247: GHIM trên #180 — xác nhận lần 4** (boot thứ 4 có ghim: #176, #177, #178, #180 — #179 có 0). 4 mẫu CEIL mỗi sampler (07:35:01Z + 07:46/47/48:01Z, vẫn đang ghim lúc đóng băng) + đọc tay prefreeze CEIL @07:48:15Z. **E-247 VẪN ĐÓNG** theo (g)-230 — T9 chỉ ghi nhận tái diễn, KHÔNG tự phán mở lại; parent quyết (xem §3).
- **Live-check #50: KHÔNG ĐẠT** (avail max live 3.375.088 kB = 53,6% GUARD trên #179; consec=0 cả 122 mẫu; 0 FIRE; tổng live 4.900; tổng FIRE GIỮ 2).
- **B2 #42: 163 spike, TOÀN BỘ trên #179** (05:46:24–06:26:49Z; 0 spike sau 06:26:49Z; 0 spike trên #180) — GIẢM từ 238 (#41).
- **ENOSPC #179: 64/63/63 @06:41Z (cuối quan sát được) — FINAL = UNDETERMINED (đề xuất, fail-closed)** — đuôi mù ~40 phút tới lúc chết + journal mất; chuỗi đề xuất 82 → 83 (nếu #178 → 82 được chấp nhận). **ENOSPC #180: 21/21/21 @prefreeze 07:48:15Z.**
- **RAM min: #179 chính 361.756 kB @07:06:27Z / live 376.100 kB @07:06:24Z; #180 chính 450.256 kB / live 438.168 kB (cả hai @07:47:01Z); tay prefreeze #180 474.580 kB.** Kỷ lục 196.692 kB GIỮ. RAM<512k: chính 12 (7 #179 + 5 #180) / live 11 (6 + 5).
- **Headroom: 0 / 0 / 0** (open-231 #179 / mid-231 #179 / close-231 #180, thủ công vì driver chết theo reboot); trần inotify 63.737 không đổi cả 3 lần đo.
- **Birefnet lần 80: 0 lần chạy thành công — GIỮ.**
- **Yên #98: 1/1 ĐẠT** (T4-231) — chuỗi 0-valid 2 → 0 (KHÔI PHỤC); P3' 62 → 63.
- **FULL PASS đợt 231: KHÔNG** (T8 harness 1/6 + O8 không chạy; chân yên ĐẠT).
- **T9 đợt 231: 0 vi phạm.** Daemon chết theo reboot (không phải vi phạm); khởi động lại 07:23:00Z trên #180 sau kiểm gate sạch; close probe chạy thủ công 07:44:32Z sau kiểm gate sạch.

### 0.1 Đính chính số học — #179 sống 7.736 s (không phải 7.556 s, không phải 7.772 s)
- Btime trừ trực tiếp: 1796368881 − 1796361145 = **7.736 s** = 2h 8m 56s (05:12:25Z → 07:21:21Z). Điều phối cập nhật khẩn ~07:42Z ghi "7.556 s" là SAI (7.556 s ứng với chết lúc 07:18:21Z, mâu thuẫn btime); điều phối đã đính chính thành **7.736 s** (xác minh trực tiếp btime #180) — T9 dùng 7.736 s.
- T8-231 §1 ghi "#179 sống 7.772 s" — **lệch +36 s** so với số btime (7.772 s ứng với chết lúc 07:21:57Z). T8 có thể dùng mốc systemd/wtmp khác; T9 giữ 7.736 s theo btime (chuẩn đã dùng cho mọi boot trước) và gắn cờ cho T10/parent đối chiếu.
- Reboot #179→#180: btime 07:21:21Z; systemd 07:21:37Z; wtmp 07:21:37Z; journal first entry 07:21:38Z (chênh 16–17 s kiểu mọi boot — xem T2-231 §4: head #179 +17 s).

## §1. Pin-cuối #178 — KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL — khớp T5-231 từng số)

### 1.1 Số liệu T9 độc lập (từ 2 log đóng băng T9-230, phân tích 05:47Z — `t9-231-pin178.out`)
- Mẫu cuối #178: chính @04:49:29Z bal **6.402.720 = 99,36% CEIL**, avail 366.884, load1 0,22; live @04:49:28Z bal 6.402.720 = 99,36%, avail 366.080, load1 0,22.
- Đuôi mù: chính **1.376 s (22,9 phút)**, live **1.377 s** (04:49:28/29Z → reboot 05:12:25Z).
- Mẫu CEIL duy nhất mỗi sampler @04:45:28Z (live) / @04:45:29Z (chính) — ghim E-247 xác nhận lần 3 (đã tính ở 230; pin-cuối là câu hỏi khác: trạng thái LÚC CHẾT).
- 5 phút cuối: 99,50% → GHIM 100% @04:45:29Z → xả 97,40% @04:46:29Z → 98,50% → 99,68% → 99,36% @04:49:29Z. Răng cưa chu kỳ ~2–4 phút; leo 60 s nhanh nhất trên #178: **+241.260 kB/phút** (03:31:27→03:32:27Z) — khoảng cách tới CEIL lúc đóng băng chỉ 41.104 kB (~10 s leo ở tốc độ đó), nhưng xả 167k/60 s cũng quan sát được ngay sau ghim. Trong 23 phút mù có ~6–10 chu kỳ răng cưa; balloon lúc chết có thể ở bất kỳ đâu 62–100%.
- Không nguồn dữ liệu nào khác cho cửa mù: journal #178 đã mất (chỉ còn boot #179 lúc kiểm); T4/T56/T8/T10-230 không có số balloon nào sau 04:49:29Z (T9 quét độc lập mọi file sửa trong cửa sổ 04:49:29Z–05:12:25Z: chỉ 13 file, toàn bộ là file T9-230 tự đóng băng + LIMITS); không sysstat/atop; daemon T9-230 chết theo reboot.

### 1.2 Đối chiếu T5-231 §3 (độc lập, khớp từng số)
- T5-231 §3: pin-cuối #178 = **KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL — fail-closed)**. Đếm lại độc lập của T5 khớp T9 từng số: 125/125 mẫu, 1 mẫu CEIL mỗi bên, mẫu cuối 99,36%, leo nhanh nhất +241.260 kB/phút, đuôi mù 1.376 s.
- T5 đính chính tiền đề brief ("pin-cuối #178 nay xác định được vì boot chết") là **KHÔNG ĐÚNG**: boot chết chỉ đóng băng log ở 04:49:29Z; T9-230 đã dừng đo lúc 04:50:25Z, tức 22 phút trước khi boot chết. "Log đóng băng" không có nghĩa là "log kéo dài tới lúc chết". **T9-231 ĐỒNG Ý** — cùng kết luận từ cùng 2 log, phép đếm độc lập.
- Parent (f)-230 đã quyết pin #178 = KHÔNG XÁC ĐỊNH ĐƯỢC (lúc boot còn sống); phân tích này củng cố verdict sau khi boot đã chết. **FINAL — parent quyết chính thức lúc đóng 231.**

## §2. Pin-cuối #179 — KHÔNG GHIM (verdict T9-231; T5-232 đối chiếu + parent quyết chính thức)

### 2.1 Số liệu T9 độc lập (từ 2 log sampler T9-231, boot #179 — `t9-231-pin179.out`)
- Chính: **96 mẫu** #179, 05:46:24Z–07:21:27Z. **0 mẫu == CEIL.** Max bal **5.884.060 = 91,31% CEIL**. Mẫu cuối @07:21:27Z (wall): bal **5.815.940 = 90,26% CEIL**, avail 429.544, load1 0,09.
- Live: **96 mẫu** #179, 05:46:24Z–07:21:24Z. **0 mẫu == CEIL.** Max bal **5.858.856 = 90,92% CEIL**. Mẫu cuối @07:21:24Z: bal 5.815.940 = 90,26%, avail 427.308, load1 0,10.
- Khoảng cách tới CEIL lúc mẫu cuối: **627.884 kB**.
- Tốc độ leo 60 s nhanh nhất trên #179: **+371.280 kB/phút** (06:13:25Z→06:14:25Z, cả hai sampler) — tái ghim ở tốc độ đó cần **101,5 s**. Tốc độ leo 5 phút cuối (07:17–07:21Z): +85.772 kB/phút ổn định — tái ghim cần ~439 s.
- Đuôi mù: mẫu cuối chính wall 07:21:27Z vs btime #180 07:21:21Z — wall-clock mẫu cuối SỚM HƠN btime 6 s là không thể nếu đồng hồ chuẩn (sampler chết theo boot); giải thích bằng **lệch đồng hồ kiểu T56** (đồng hồ cũ chạy NHANH hơn giờ thật: các lần đo trước 11/24/20/28 s; watcher-230 poll cuối 05:12:53Z theo đồng hồ cũ ≈ 05:12:25Z giờ thật, lệch 28 s). Đuôi mù thật chỉ **~0–22 s** (22 s nếu lệch 28 s như lần lớn nhất từng thấy).
- Kiểm burst cực đoan (tiền lệ #173: ~9.200 kB/s trong 3 s cuối, theo T5-229 §4): ngay cả burst 9.200 kB/s kéo dài toàn bộ 22 s đuôi mù cũng chỉ leo được 202.400 kB < 627.884 kB. Cần 28.540 kB/s sustained trong 22 s — gấp 3,1× burst #173 và gấp 4,6× tốc độ leo 60 s nhanh nhất từng thấy trên #179. **Không có cơ chế quan sát được nào tái ghim được trong đuôi mù.**

### 2.2 Verdict
- **Pin-cuối #179 = KHÔNG GHIM.** Mức tin cậy CAO (khác #177: ở #177 biên tốc độ chỉ 1,4× và caveat burst; ở #179 biên là 101,5 s / ~22 s ≈ 4,6×, và ngay cả burst cực đoan cũng không đủ).
- Ghi rõ ranh giới: verdict dựa trên 96 mẫu mỗi sampler tới sát lúc chết (mẫu cuối cách btime ≤ 22 s theo giờ thật); T5-232 đối chiếu độc lập từ cùng 2 log đóng băng; parent quyết chính thức lúc đóng 231.
- (m) #179 thô 44.590/44.684/44.750 ms (parent (b)-230, khớp T7-231) → FINAL #179 thuộc T2-232.

## §3. E-247 trên #180 — GHIM 07:35:01Z + 07:46–07:48:01Z (xác nhận lần 4; E-247 VẪN ĐÓNG)

Hằng số: CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; SAG−1 = 6.247.216 kB; giá trị sàn 6.378.288 kB (= CEIL − 65.536).

### 3.1 Hai đợt ghim trên #180 (cả hai sampler, trùng timestamp ±1 s)
- **Đợt 1 @07:35:01Z: chính bal 6.443.824 = CEIL ĐÚNG, avail 506.980 kB, load1 0,03; live bal 6.443.824 = CEIL ĐÚNG, avail 506.096 kB, load1 0,03, trigger=watch consec=0.** 1 mẫu mỗi sampler.
- **Đợt 2 @07:46:01Z–07:48:01Z: 3 mẫu CEIL LIÊN TIẾP mỗi sampler, vẫn đang ghim lúc đóng băng:**
  - 07:46:01Z: chính avail 491.768 / live 491.760, load1 0,03.
  - 07:47:01Z: chính avail 450.256 / live 438.168, load1 0,01.
  - 07:48:01Z: chính avail 466.804 / live 466.756, load1 0,08.
  - Đọc tay prefreeze @07:48:15Z: bal **6.443.824 = CEIL ĐÚNG**, avail 474.580 kB, load1 0,06 — ghim vẫn tiếp diễn sau mẫu sampler cuối.
- Suýt chạm: 07:45:01Z bal 6.442.316 = 99,98% CEIL (avail 510.732, load1 0,10) — ngay trước đợt 2.
- Tổng trên #180: **4 mẫu CEIL mỗi sampler, 2 đợt ghim** (26 mẫu mỗi sampler, 07:23:00Z–07:48:01Z). Trên #179: **0 mẫu CEIL** (96 mẫu mỗi sampler).

### 3.2 Hình răng cưa trên #180 — leo lúc máy rỗi, không do tải
- 79,99% @07:23:00Z (bal 5.154.288, lúc khởi động lại) → 93,25% @07:30:01Z (bal 6.013.976) → **GHIM @07:35:01Z** → xả **6.247.216 = SAG−1 ĐÚNG @07:36:01Z** → leo 98,34% @07:37:01Z → xả 94,72% @07:39:01Z → leo 99,98% @07:45:01Z → **GHIM 3 mẫu liên tiếp @07:46–07:48:01Z** → vẫn CEIL @07:48:15Z (tay).
- **ĐIỂM MỚI: xả sau ghim đợt 1 dừng ĐÚNG SAG−1 (6.247.216 kB)** — lần đầu quan sát được xả dừng đúng SAG−1 (trên #177/#178 xả không dừng đúng SAG−1: 6.276.404 kB sau ghim @04:45:29Z). Chưa rõ đây là hành vi mới hay dao động lấy mẫu (mẫu 60 s có thể bỏ qua điểm dừng thật) — ghi nhận cho T9-232.
- Mọi lần leo gần CEIL đều ở tải THẤP (load1 0,01–0,10 quanh các mẫu ghim; load1max trên #180 chỉ 2,65) — chữ ký E-247, không do tải gây ra.

### 3.3 Vị thế E-247
- E-247 VẪN ĐÓNG ((g)-230). Tái diễn trên #180 = **xác nhận lần 4** (boot thứ 4 có ghim: #176 đợt 228, #177 đợt 229, #178 đợt 230, #180 đợt 231 — **#179 là boot đầu tiên kể từ #175 không có ghim**). T9 không tự phán mở lại, không gán số E mới — parent quyết.
- Lưu ý cho T9-232: #180 vẫn đang ghim lúc T9-231 đóng băng (3 mẫu liên tiếp + đọc tay) — theo dõi đợt ghim có kéo dài qua đợt 232 hay không.

## §4. Birefnet lần 80 — 0 lần chạy thành công — GIỮ

- Không chạy thủ công (chẩn đoán xong đợt 210). Autotrigger dry-run: 0 FIRE kỳ vọng và quan sát được; không có file `birefnet-trigger.log` trong `autotrigger-live/round231-t9/` (xác minh lúc đóng băng — chỉ có 2 log sampler).
- Live trigger = watch consec=0 cả 122 mẫu (xem §7). **Tổng số lần chạy thành công GIỮ 0; lần thử 80.**

## §5. RAM — min 361.756 kB (#179) / 438.168 kB (#180); kỷ lục GIỮ

### 5.1 Theo từng boot (KHÔNG trộn số #179 với #180)
- **Chính #179:** 96 mẫu, 05:46:24Z–07:21:27Z. Min **361.756 kB @07:06:27Z** (bal 5.853.064, load1 0,36); max 3.385.304 kB @06:13:25Z (bal 2.971.368, load1 2,22); mean 1.602.331,6 kB. load1max 7,58. bal min 2.804.160 / max 5.884.060 kB. bal==0: 0; sag=0; floor=0; <300k: 0.
- **Live #179:** 96 mẫu, 05:46:24Z–07:21:24Z. Min **376.100 kB @07:06:24Z** (bal 5.853.064, load1 0,36); max 3.375.088 kB @06:13:24Z; mean 1.589.152,7 kB. load1max 7,58. <300k: 0.
- **Chính #180:** 26 mẫu, 07:23:00Z–07:48:01Z. Min **450.256 kB @07:47:01Z** (bal CEIL 6.443.824, load1 0,01); max 1.599.112 kB @07:23:00Z; mean 825.954,9 kB. load1max 2,65. bal min 5.154.288 / max 6.443.824 kB. <300k: 0.
- **Live #180:** 26 mẫu, 07:23:00Z–07:48:01Z. Min **438.168 kB @07:47:01Z** (bal CEIL, load1 0,01); max 1.620.900 kB @07:23:00Z; mean 824.055,8 kB. load1max 2,65. <300k: 0.
- **Đọc thủ công prefreeze @07:48:15Z (#180): avail 474.580 kB** (bal CEIL 6.443.824, load1 0,06). Đây là đọc tay duy nhất sau mẫu sampler cuối 07:48:01Z.
- **Kỷ lục 196.692 kB GIỮ** (min thấp nhất đợt 361.756 kB, cao hơn kỷ lục >160k).
- Khe hở lớn nhất giữa các mẫu: **93 s (chính) / 96 s (live) qua reboot** (07:21:27Z #179 → 07:23:00Z #180); ngoài ra 61 s ×3 (chính, trôi đồng hồ như các đợt trước). Không mất mẫu nào ngoài khe reboot (122 + 122).
- RAM<512k — chính **12 mẫu**: #179 n=7 (07:04:27–07:07:27Z n=4; 07:15:27–07:16:27Z n=2; 07:21:27Z n=1); #180 n=5 (07:35:01Z n=1; 07:45:01–07:48:01Z n=4).
- RAM<512k — live **11 mẫu**: #179 n=6 (07:05:24–07:07:24Z n=3; 07:09:24Z n=1; 07:16:24Z n=1; 07:21:24Z n=1); #180 n=5 (07:35:01Z n=1; 07:45:01–07:48:01Z n=4).
- Đối chiếu T8-231 §3: RAM rơi trong cả hai kẹt live (84l10 + 86n2-hb128); balloon T8 ghi trong kẹt 84l10 là 5.800.008 kB — nhất quán sampler T9 (bal ~5,8M quanh 07:0x–07:2xZ trên #179).

## §6. ENOSPC #179/#180 + headroom + trần inotify

### 6.1 ENOSPC #179 (ba grep — LỆCH NHAU từ giữa đợt; xem 6.3)
27/27/27 @05:46:24Z (driver open, cả ba khớp) → 63/62/62 @06:40:06Z (driver mid) → **64/63/63 @06:41Z (đọc tay — cuối quan sát được)** → boot chết 07:21:21Z (journal mất). Tốc độ ~0,7/phút. **FINAL #179 = UNDETERMINED (đề xuất, fail-closed)** — đuôi mù 06:41Z → 07:21:21Z ≈ **40 phút** không quan sát được, journal mất theo reboot; cùng logic fail-closed như FINAL #178 của T2-231 §2.2 (đuôi 23m20s → UNDETERMINED) và tiền lệ #176 (đuôi 2m47s), #177 (đuôi 48 s). Chuỗi đề xuất: nếu #178 → 82 được parent chấp nhận (T2-231 §2.2) thì #179 UNDETERMINED → **82 → 83**; tập 27 → 28; liên tiếp 17 → 18. **Parent/T2-232 quyết.**

### 6.2 ENOSPC #180 (ba grep KHỚP NHAU mọi lần đo)
1/1/1 @07:23:43Z (đọc tay, dòng đầu 07:23:16Z home-assistant-ensure.service) → 18/18/18 @07:44:32Z (driver close, thủ công) → **21/21/21 @07:48:15Z (prefreeze)**. Tốc độ ~0,8/phút. FINAL #180 thuộc T9-232/T2-232.

### 6.3 Dòng ENOSPC lạ trên #179 — `hatch-ca-trust.path` (không phải inotify)
- Từ mid-231, ba grep lệch nhau đúng 1 (63 vs 62/62; 64 vs 63/63) — lần đầu lệch trong lịch sử đo của T9 (trước đây luôn khớp). Dòng thừa duy nhất: `Dec 04 05:49:08 htch-runtime systemd[1]: hatch-ca-trust.path: Failed to enter waiting state: No space left on device` — KHÔNG phải inotify, KHÔNG phải home-assistant-ensure.service (1 dòng duy nhất, lúc boot sớm ~05:49Z, btime +3m43s).
- Mọi dòng còn lại (63 dòng @06:41Z) đều là `home-assistant-ensure.service` inotify. Trên #180, ba grep khớp nhau mọi lần đo (dòng đầu cũng là home-assistant-ensure.service inotify).
- Hệ quả đếm: số "plain" (grep `No space left on device`) cao hơn số inotify đúng 1 trên #179 trong cả đợt sau 05:49:08Z. T9 báo cả ba số ở mọi mốc; FINAL dùng số nào do T2-232/parent quyết (tiền lệ các đợt trước dùng ba grep khớp nhau nên không phân biệt được).

### 6.4 Headroom (probe-once.py, cap 30.000)
- open-231 05:46:24Z (#179): **headroom=0**, ceiling=63.737.
- mid-231 06:40:06Z (#179): **headroom=0**, ceiling=63.737 — chạy đúng giờ, không hoãn (không có cửa DECODE/W1 nào mở lúc đó).
- close-231 07:44:32Z (#180, THỦ CÔNG — driver chết theo reboot): **headroom=0**, ceiling=63.737.
- prefreeze 07:48:15Z (#180): chỉ đọc tay meminfo + journal (không chạy probe thêm — probe close vừa chạy 4 phút trước).
- **Trần inotify 63.737 không đổi cả 3 lần đo.**

## §7. Yên #98 + live-check #50 + B2 #42

### 7.1 Yên #98 (T4-231 §1) — 1/1 ĐẠT
- att1: median **50,0 ms** (≤ 60 ✓) + LOP B **ĐẠT 5/5** (load1 max 2,41; **0 spike ≥3,0**; RAM min 1.358 MB) — lượt hợp lệ, dùng 1/3 ngân sách. Poller thoát 06:23:25Z sau khi tuyên lượt hợp lệ.
- Lần đầu yên ĐẠT kể từ #95 (228-att2, 229/230 đều 0/1). **Chuỗi 0-valid 2 → 0 (KHÔI PHỤC).** P3' **62 → 63**. Chuỗi median n=57 → 58.
- Đối chiếu độc lập của T9: b2watch ghi **0 spike trong W1a** 06:19:27–06:22:59Z (cả outer lẫn inner) — corroborate LOP B ĐẠT của T4. Sampler trong cửa W1a (cả hai): 0 mẫu == CEIL; load1 0,69–1,66.
- **Chân yên của FULL PASS đợt 231: ĐẠT.**

### 7.2 Live-check #50 — KHÔNG ĐẠT
- Live avail max **3.375.088 kB = 53,6% GUARD** (6.291.456 kB) trên #179 @06:13:24Z; trên #180 max chỉ 1.620.900 kB @07:23:00Z. 0 mẫu ≥ GUARD trong 122 mẫu live (guard=0 cả hai boot).
- trigger=watch consec=0 **cả 122/122 mẫu**; consec max 0; **0 FIRE** (trigger reset consec khi đổi boot, đúng thiết kế).
- Tổng live: 4.778 + 122 = **4.900 mẫu**; tổng FIRE **GIỮ 2**.

### 7.3 B2 #42 — 163 spike, toàn bộ trên #179 (giảm từ 238)
- Tổng 163 spike, 05:46:24Z–06:26:49Z, **toàn bộ boot #179** (theo header boot=); theo giờ: 05:xx 77, 06:xx 86; **0 spike sau 06:26:49Z** (máy yên ~55 phút cuối #179 + toàn bộ #180 tới lúc đóng băng); **0 spike trên #180**.
- Top comm: chrome 60, MainThread 41, hatch 17, ffmpeg 13, find 9, ffprobe 8, bash 6, grep 4, python3 3, store 1, npm 1. load1 max (watcher) **9,15** (chrome pid 318390 @05:52:48Z, trong D1).
- Đối chiếu cửa DECODE (b2watch): D1 52 spike (load1max 9,15, top chrome 40); D2 13 spike (load1max 4,49); D3 14 spike (load1max 3,84); D4 0; D5 0. D1 là cửa nặng nhất, trùng smoke+long lúc mở đợt.
- Đối chiếu cửa W1 (T4 att1 LOP B ĐẠT 5/5, load1 max 2,41): b2watch 0 spike ≥3,0 trong W1a — KHỚP.

## §8. Kỷ luật W1/DECODE — T9: 0 vi phạm

### 8.1 Daemon T9 (hai kiếp: #179 rồi #180)
- Kiếp 1 — 4 daemon chạy 05:46:24Z (gate clear 05:46Z) trên #179: sampler chính pid 255670, live autotrigger pid 255671 (dry-run), b2watch pid 255672, driver pid 255673 (open-231 / mid-231 06:40:06Z / close-231 chưa tới). **Chết theo reboot #179→#180 lúc 07:21:21Z** (không phải vi phạm — cùng số phận mọi daemon đợt này).
- Kiếp 2 — 3 daemon khởi động lại 07:23:00Z trên #180 (gate clear 07:23:00Z, setsid + disown): sampler pid 1943, live pid 1944, b2watch pid 1945. Driver KHÔNG khởi động lại (close-231 chạy thủ công 07:44:32Z sau kiểm gate sạch; xem §8.2).
- Script tái dùng từ round230-t9, md5 đã xác minh lúc setup: sampler.sh `3d6306ab…`, b2watch.sh `16516935…`, probe-once.py `9972fe02…`, sampler-autotrigger.py `ae337f5c…`; driver `t9-231-driver.sh` md5 `2b38e16b…` (open-231/mid-231 06:40Z/close-231 07:45Z + reboot watch; W1 path round231-t4).
- Khe lấy mẫu qua reboot: chính 93 s, live 96 s (mẫu cuối #179 → mẫu đầu #180). Không mất mẫu nào khác (122 + 122).
- **Cửa chặn 0 lần ghi trong đợt này** (không có lần ghi nào của T9 bị chặn — khác đợt 230 có 1 lần; các probe đều rơi vào khe sạch). Mid probe 06:40:06Z chạy đúng giờ, không hoãn.

### 8.2 Các lần ghi của T9 (kiểm gate trước mỗi lần — quy tắc mới (i)-230)
- Setup 05:46Z (copy script + mkdir + launch daemon): gate sạch 05:46Z (kiểm 4 đường).
- Ghi baseline-notes 05:48Z + append 06:41Z + append 07:24Z: gate sạch trước mỗi lần ghi (05:47:57Z, 06:41:12Z, 07:24:14Z).
- Ghi analyzer + windows 07:43Z: gate sạch 07:43:32Z.
- Close probe thủ công 07:44:32Z: gate sạch 07:44:32Z (kiểm trong cùng lệnh sleep).
- Ghi LIMITS này + .done + paths: gate sạch trước mỗi đợt ghi (xem §10.4); **kiểm lại marker ngay trước khi ghi .done/paths** theo caveat (i)-230.
- Daemon append (ram-sampler.log ×2, b2-spikes.log): lớp đo đứng (standing measurement class) — được miễn theo tiền lệ (p)-204..208; b2-spikes.log dừng append sau spike cuối 06:26:49Z (#179) và không có spike nào trên #180.

### 8.3 Cửa DECODE đợt 231 — 5 cửa, toàn bộ trên #179 (chủ sở hữu marker: P3-231 §8; T4 poller đối chiếu)
- D1: **05:50:57Z – 05:59:20Z** (smoke+long; T4 poller: 05:51:28–05:59:48Z, sai số poll 45 s). ~8,4 phút.
- D2: **06:14:51Z – 06:18:46Z** (pass a; T4 poller: 06:14:55–06:19:27Z).
- D3: **06:23:43Z – 06:27:37Z** (pass b).
- D4: **06:28:39Z – 06:34:04Z** (pass c).
- D5: **06:34:37Z – 06:39:01Z** (pass d).
- T9 không quan sát trực tiếp marker các cửa D2–D5 (không có lần ghi nào rơi vào các cửa đó để kiểm); dùng giờ marker của P3 (chủ sở hữu) + poller T4 đối chiếu D1/D2. Sampler trong các cửa DECODE (cả hai): 0 mẫu == CEIL (D1 n=8, D2 n=4, D3 n=4, D4 n=5, D5 n=4 mỗi sampler).
- **Parent viết §14.2-230 lúc 05:59:54Z: rơi vào KHE SẠCH** giữa D1 đóng 05:59:20Z và D2 mở 06:14:51Z, trước W1a 06:19:27Z (P3-231 §8; T8-231 §6 cũng xác nhận) — quy tắc mới (i)-230 được tuân thủ ở lần ghi này.

### 8.4 Cửa W1 đợt 231 — 1 cửa duy nhất (T4-231 §2/§7; marker file đối chiếu)
- W1a **06:19:27–06:22:59Z** (inner-end 06:22:51Z; attempt1, 20/20, exit 0, yên #98 ĐẠT).
- Sampler trong cửa W1a (cả hai): 0 mẫu == CEIL (n=3 mỗi sampler; load1 0,69–1,66). b2watch: 0 spike trong W1a (xem §7.1).

### 8.5 Ứng viên vi phạm đợt 231 (T4-231 §7 + P3-231 §8 + T8-231 §6/§7; parent/T10 phán — T9 chỉ ghi nhận, không phán)
- **F-231-P2-1:** P2 TỰ BÁO — DECODE mở giữa lúc chạy pan-c; đã chạy lại sạch sau khi cờ gỡ; số chồng lấn KHÔNG tính vào verdict. Mẫu §7.1(2) (giống F-230-P2-1 đã phán KHÔNG vi phạm).
- **F-231-P4-8:** P4 TỰ BÁO — 7 lần ghi setup trong D1 (05:51:29–05:55:40Z: 2 script repo-1 + 4 script scratch + 1 `__pycache__`) vì setup không kiểm gate trước khi ghi.
- **F-231-T8-1:** T8 TỰ BÁO — 2 lần ghi trong D1 (05:52:34Z, 05:53:18Z: `/tmp/transform-231.py` qua muse.edit) + 1 lần không xác định thời điểm.
- **F-231-T2-?:** T8 PHÁT HIỆN, T2 CHƯA tự báo — `hidden_files/round231-t2/m56-231.log` mtime **06:34:54.704Z** (51.433 B) rơi **17,7 s BÊN TRONG** D5 (06:34:37–06:39:01Z). T2 §7.1/§10 ghi wrapper giữ output trong bộ nhớ, DECODE mở lúc kết thúc run, "chờ 60 s rồi ghi", "sạch sau 1 wait"; T2 tự kiểm 0 vi phạm (phần T2). Hai cách đọc (T8-231 §6): (i) gate-check của wrapper diễn ra trong khe 33 s (06:34:04–06:34:37Z, sạch) nhưng lần ghi rơi 06:34:54Z sau khi D5 mở — check-then-write race; (ii) giờ mở D5 của P3 lệch >17 s (yếu hơn — P3 §8 ghi marker 06:34:37Z). **T10/parent xác minh bằng log wrapper + marker.** T8 KHÔNG gán số F, KHÔNG phán.
- Tự báo 0 vi phạm: P1 (0 W1/DECODE), P3 (0, F-231-P3-12), T01 (0 — abort đúng luật 05:52:25Z), T2 (0 phần T2 — xem ứng viên trên), T4 (0 phía T4), T5 (0/0), T7 (0/0), T9 (0 — xem §8.1/§8.2).
- **F-231-T56-1 (tự báo, không phải vi phạm DECODE):** 7 lần ghi đầu đợt của T56 (05:46:08–05:50:01Z) chỉ kiểm 3 đường gate, thiếu đường W1 thứ 3 (`hidden_files/round231-t4/W1-ACTIVE`); 0 ảnh hưởng (không có W1 nào trước 06:07Z; đã sửa từ lần ghi thứ 9). Trả nợ (j)-230 ("xác minh gate check của T56 thực sự kiểm những đường nào").
- **Chuỗi DECODE: 13** (sau (j)-230); 13 → 14/15/16/17 tùy parent phán bao nhiêu trong 4 ứng viên trên (mỗi vi phạm +1 theo cách đọc (j)-230). **Chuỗi W1 0-vi-phạm: GIỮ 0** (sau (i)-230; T4 đề xuất 0 ứng viên W1 đợt 231 — T9 w1scan corroborate, xem §8.6).

### 8.6 Đối chiếu w1scan độc lập của T9 (F-231-T4-6 tương đương)
- T9 quét mtime toàn bộ repo-1 + hidden_files lúc ~07:50Z: **10 file có mtime trong W1a** (`t9-231-w1scan.out`) — **toàn bộ T4-own** (ps-before/dpkg/apt-history/marker-t4/vite-log/run-webkit-log/preview-json/load-mid/stop-sampler/ps-after của attempt1). **0 file của luồng khác / parent / điều phối trong W1a** — KHỚP T4-231 §7 (đề xuất 0 ứng viên vi phạm W1).
- 0 file trong khoảng inner-end→outer-close (file cuối cửa đúng bằng inner-end 06:22:51Z: ps-after-t4-attempt1).

## §9. Các luồng khác đợt 231 (đọc từ LIMITS của họ; T9 chỉ tóm tắt + đối chiếu)

- **P1-231: E20 ĐẠT** (ducking × pan −1 đối xứng +1 trong 0,00 dB; render thật 3 lần giống hệt từng số). **B2 KHÔNG tái hiện (12/20 vs OP 11/20, Fisher p = 1,0)** — đệm nhánh nhạc đã duck **LOẠI TRỪ HOÀN TOÀN**; B1/B2/B3/BC ĐÓNG với kết luận BÁC BỎ; không đề xuất sửa code ship. 0 vi phạm W1/DECODE (1 lần hoãn).
- **P2-231: ĐẠT.** Tone 0/56 SẠCH — chuỗi 0/56 **1 → 2**. Vid 0/28 SẠCH, cửa sổ đầu 4/4 SẠCH — **F-220-P2-2: đợt sạch thứ 2 liên tiếp** (đề xuất parent ĐÓNG; parent quyết). F-227-P2-2 GIỮ MỞ (đồng hồ media 0,57–0,82×). F-231-P2-1 tự báo DECODE (xem §8.5).
- **P3-231: J live 30/30, 0 trượt; J15 0/638; D-sàn12 H3 thử nghiệm đợt 4 (CUỐI): 0/638** (nâng preload thật 203/638, 31,8%); H2 0/638 (nâng thật 361/638); N11b +2 điểm (a 1,675 s; b 2,380 s), n 31→33, median 2,588→2,475 s (**ĐỔI, chuỗi đổi = 4**), mean 3,177→3,107 s, ĐẠT 30/33; sampler v2 **CHẠY** cho b/c/d (early-rate 23,5% > 15%) — chuỗi TẮT (1) ĐỨT → BẬT; playFalse **ĐỨT CẢ HAI chuỗi sạch** (pha 1: pass d; pha 2: pass c — cùng ph 270,5, chẩn đoán play() false tại biên cửa sổ [270,300], không phải dropout; nợ theo dõi 232); PFR 0/171; drift 82 cụm (S2, khớp P4); biên R2-gốc hẹp nhất lịch sử mới 0,028 s (long #1). P3: 0 vi phạm W1/DECODE (F-231-P3-12).
- **P4-231: harness 55/56 ×3, chỉ N2a CHƯA ĐẠT (lần 35, bit-identical 206–231).** N11b bản ghi đứng n=33 / median 2,475 / mean 3,107 / ĐẠT 30/33 — **KHỚP TỪNG SỐ với P3** (ghi long riêng n=34); mâu thuẫn F-230-P3-8 ĐÃ NGÃ NGŨ theo (l)-230. Gate wrapper **ĐÃ SỬA** (kiểm gate TRƯỚC khi tạo file log; F-231-P4-9). F-231-P4-8 tự báo 7 lần ghi setup trong D1 (xem §8.5). playFalse d ph1 + c ph2 khớp P3 từng số (F-231-P4-4). Sampler v2 BẬT.
- **T01-231: GAP §159 append 05:59:39Z; survey boot #179 18/18 nguồn khớp; 0 vi phạm DECODE/W1** (lần chạy đầu ABORT 05:52:25Z đúng luật khi DECODE #1 mở; chạy lại 05:59:39Z gate sạch). T01 ghi "pin-cuối #178 + replay #178 nay XÁC ĐỊNH ĐƯỢC" — **tiền đề này KHÔNG ĐÚNG cho pin-cuối** (xem §1.2: T5-231 §3.4 + T9-231 §1; replay thì đủ dữ kiện).
- **T2-231: (m) FINAL #178 = 1, robust STRONG** (thô 46.444/46.507/46.564 ms — khớp T7-230/T7-231); d+φ #178 THIẾU. **FINAL #178 ENOSPC = UNDETERMINED** (đuôi 23m20s) → chuỗi đề xuất 81 → 82, tập 26 → 27, liên tiếp 16 → 17. (m) #179 CHƯA FINAL (boot đang sống lúc T2 đóng) → T2-232. Blind #72 / EPERM #148 / hole-recheck #28 / evidence-check đã chạy (nợ (o)-230 đã trả). T2 tự kiểm 0 vi phạm W1/DECODE (phần T2) — xem ứng viên F-231-T2-? ở §8.5.
- **T4-231: yên #98 1/1 ĐẠT** (xem §7.1). W1a là cửa duy nhất; đề xuất 0 ứng viên vi phạm W1; 0 vi phạm DECODE phía T4. Poller giữ đúng luật hợp nhất trong cả 2 cửa DECODE poller-logged (F-231-T4-6).
- **T5-231: #178 = REPLAY ĐẦY ĐỦ** (verdict chính thức — đủ dữ kiện để parent chốt CHÍNH THỨC); **#177 = REPLAY ĐẦY ĐỦ** (chính thức); pin-cuối #177 = KHÔNG GHIM (CHÍNH THỨC); **pin-cuối #178 = KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL)** — khớp T9-231 từng số (xem §1.2); E-247 ghim trên #178 xác nhận lần 3 (xác minh độc lập); fold #18; chuỗi repair GIỮ 10; POSTBOOT #179 CHƯA CÓ lúc T5 đóng (nợ T56-231 — đã PASS poll1 06:06:53Z sau đó).
- **T56-231: Watcher-231 pid 248680, START 05:46:08Z. POSTBOOT #179 PASS poll1 06:06:53Z** (sau repair có giám sát — poll0 FAIL thiếu libEGL/GST; repair 05:46:51Z → ~06:03Z). **REDO unit ĐÃ CÀI LẠI + enabled + xác minh (md5 `c4b21575`) — thử live CHƯA CÓ** (không reboot trong lúc T56 làm việc; reboot 07:21:21Z xảy ra SAU khi T56 đóng cờ — unit có chạy trên #180 hay không là câu hỏi mở cho T56-232, xem §10.1). Prune 102: 0 file xóa, queue 59 → 59, tồn đọng 21 file quá mốc GIỮ. F-231-T56-1 tự báo (gate-check thiếu 1 đường W1 ở 7 lần ghi đầu — xem §8.5).
- **T7-231: Run 262 SUCCEEDED; CA #62 KHÔNG TÍNH** (cf-cuối 5 s; verdict nhạy theo viết-lại, chuỗi nhạy 0 → 1); họ CA 50 → 51 = 27S/16T/8F; SUCCEEDED chain 0 → 1. **OUTAGE: 0 gap vượt ngưỡng mới 1.900 s** (gap max 1.799,915 s — khớp parent (b)-230). **DR CHẾT: điều tra XONG — NGUYÊN NHÂN UNDETERMINED** (loại trừ 3 hướng). (m) #179 thô 44.590/44.684/44.750 ms (khớp parent (b)-230 y hệt). F-218-T7-1 trường hợp thứ 15 (chuỗi liên tiếp 4); F-219-T7-1 prune ĐÚNG dự báo lần 9.
- **T8-231: Harness 1/6 — KHÔNG HOÀN THÀNH** (chỉ webkit 85m4 PASS; 84l10 TIMEOUT 124 — kẹt live A, playhead 0,733; 86n2-hb128 KHÔNG HOÀN THÀNH — kẹt live B, playhead 0,233, driver chết cùng reboot 07:21:37Z; Chromium 3 pha CHƯA CHẠY). **O8 KHÔNG CHẠY** (chuỗi GIỮ 5/5). **2 kẹt live mới**; kẹt cộng dồn đề xuất 37 → 39 (parent gán số). **FULL PASS đợt 231: KHÔNG.** Marker per-block đã triển khai trong test suite. F-231-T8-1 tự báo DECODE (xem §8.5). **Đính chính số học:** T8 ghi "#179 sống 7.772 s" — lệch +36 s so với 7.736 s theo btime (xem §0.1).

## §10. Nợ + giao phẩm + kiểm ổn định

### 10.1 Nợ sang đợt 232 (và parent/T10)
- **T9-232:** pin-cuối #180 FINAL (#180 vẫn đang ghim lúc T9-231 đóng băng — theo dõi đợt ghim có kéo dài qua 232) + E-247 watch trên #180 (đã xác nhận lần 4 ở 231) + live-check #51 + B2 #43 + birefnet lần 81 + ENOSPC #180 FINAL.
- **T5-232:** replay #179 + #180 CHÍNH THỨC + pin-cuối #179 đối chiếu độc lập (T9-231: KHÔNG GHIM, xem §2) + pin-cuối #180.
- **T2-232:** FINAL #179 (m) (thô parent-đo 44.590/44.684/44.750 ms) + ENOSPC #179/#180 FINAL (đề xuất #179 UNDETERMINED → 82 → 83, xem §6.1).
- **T56-232:** POSTBOOT #180 + watcher-232 + **REDO: kiểm tra unit có chạy trên #180 sau reboot 07:21:21Z không** (unit đã cài lại + enabled trước reboot; reboot này là live test tự nhiên — nếu unit không chạy thì thử live vẫn nợ) + điều tra lists 37 → 71 (F-230-T56-4) + queue −1 (F-230-T56-5).
- **T7-232:** verdict run 263 + CA #63? + OUTAGE theo ngưỡng 1.900 s + slot-lành.
- **T4-232:** yên #99.
- **Parent/T10 phán:** F-231-P2-1, F-231-P4-8, F-231-T8-1, F-231-T2-? (DECODE — chuỗi 13 → 13/14/15/16/17); F-220-P2-2 (đợt sạch thứ 2 liên tiếp — có ĐÓNG hay không); E-247 (xác nhận lần 4 trên #180 — có mở lại hay không; (g)-230: VẪN ĐÓNG); pin-cuối #179 KHÔNG GHIM (T9-231 — chờ T5-232 đối chiếu); FINAL #178 ENOSPC UNDETERMINED + chuỗi 81 → 82 (T2-231); #179 sống 7.736 s (đính chính T8-231 ghi 7.772 s); (q) chain: P3-231 đề xuất T10-231 trước 274 → sau 275, điều phối-231 = 276, parent-231 trước 276 → sau 277.
- **(r) tension cần parent/T10 đối chiếu:** T01-231 §6 nói "pin-cuối #178 + replay #178 nay XÁC ĐỊNH ĐƯỢC" — chỉ đúng một nửa (replay đủ dữ kiện; pin-cuối KHÔNG XÁC ĐỊNH ĐƯỢC theo T5-231 §3.4 + T9-231 §1).

### 10.2 Log đóng băng (round231-t9)
- `ram-sampler-FROZEN.log`: 122 dòng, md5 `3cd708d1c328f12a87c7371603f88cc0` (96 #179 05:46:24Z–07:21:27Z + 26 #180 07:23:00Z–07:48:01Z).
- `autotrigger-live/round231-t9/ram-sampler-FROZEN.log`: 122 dòng, md5 `a7a5b3d822bd2faf1ec393d7c695630b` (96 #179 + 26 #180).
- `b2-spikes-FROZEN.log`: 2.282 dòng, md5 `0450508ad3c3ed08dfe58c1230d474db` (163 spike, toàn bộ #179).
- `headroom-log-FROZEN.txt`: md5 `e150f0d40c7ea038d2d4fcf7a8005d6f` (3 probe: open/mid #179 + close #180, headroom=0 cả 3).
- Phân tích: `t9-231-analyze.out`, `t9-231-live-analyze.out`, `t9-231-b2-analyze.out`, `t9-231-w1scan.out` (10 file, toàn bộ T4-own). Cửa sổ: `t9-231-windows.py` (W1a + D1–D5). Pin: `t9-231-pin178.out`, `t9-231-pin179.out`.
- Boot: #179 sống suốt từ mở đợt tới reboot 07:21:21Z (7.736 s); #180 từ 07:21:21Z, còn sống lúc đóng băng 07:48:15Z (tuổi 1.614 s lúc prefreeze; balloon đang GHIM CEIL). POSTBOOT #180 CHƯA CÓ (nợ T56-232).

### 10.3 Giao phẩm
- `docs/PHASE9_ROUND231_T9_LIMITS.md` (file này) + file `.done` 0 B cùng tên + file paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round231-t9.txt` (2 entry).
- Stage theo quy tắc parent (k)-229: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1 vào LIMITS (xem §10.4).

### 10.4 Kiểm ổn định sau ghi
- Nguồn lúc đóng (xác minh 07:49Z, trước khi ghi LIMITS): aggregate-230 75.937 B / md5 `0cfd825bf56d6b261e93c095ecd47829` (mtime 05:59:54Z — bản parent, không đổi kể từ lúc parent viết); GAP 1.597.120 B / `2969c2a3` / 2.959 dòng (mtime 06:11:27Z — không đổi kể từ đính chính §159 của parent). **Không sóng lật trong đợt 231.**
- Repo-1 mtime của LIMITS này lúc stage: **2026-12-04 07:56:49.955Z** (36.572 B / md5 `6eec10bc…` lúc đó; lần sửa cuối thêm §10.4 này đổi mtime/md5 — md5 cuối xem báo cáo parent).
- T9 đợt 231: **0 vi phạm.** Tất cả 12 luồng đã đóng cờ trước T9 (P1, P2, P3, P4, T01, T2, T4, T5, T56, T7, T8 — mỗi luồng LIMITS + .done); chỉ còn T10 tổng hợp.
