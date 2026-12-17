# PHASE9_ROUND273_T9_LIMITS.md — T9-273 (sampler / daemon / pin / ENOSPC / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-273)

- **Pin #255 = KHÔNG GHIM (T5-273 phán FINAL; T9-273 KHỚP TUYỆT ĐỐI — profile + xcheck khớp từng số; xem §4).** 21 mẫu/sampler, 0 CEIL, runs [], maxbal 84,05%, mẫu cuối 69,59% (gap 30,41%); C2/C3/C4 ĐẠT mọi khung (C2 off40 3,05×/3,07×; C3 off40 1,991×; C4 bound off40 84,86%).
- **Pin #256 = KĐDK (T9-273 phán; T5-273 để hồ sơ, T5-274 xác nhận lại — xem §5).** 118 mẫu/sampler, **11 CEIL, runs [11]** (run 22:45:32Z–22:55:32Z — 11 phút tại CEIL); mẫu cuối 97,05% (gap 2,95%) đang leo; C2 off40 0,48×/0,46× FAIL, C3 off40 0,283×/0,272× FAIL, C4 bound off40 107,47% FAIL — không loại trừ ghim lại trong đuôi mù 33–76 s.
- **Pin #258 = HỒ SƠ (T5-274/T9-274 phán FINAL; T9-273 đề xuất KHÔNG GHIM — xem §6).** 18 mẫu/sampler, 0 CEIL, runs [], maxbal 85,55%, mẫu cuối 63,40% (gap 36,60%); C2/C3/C4 ĐẠT mọi khung, biên ≥5×.
- **RAM-min 272 ĐẦY ĐỦ = 302.232 main / 281.204 live (139/139 mẫu) — KHỚP T5-273 TUYỆT ĐỐI.** THẤP HƠN snapshot đóng băng 53.264/82.032 (min mới trong run CEIL 11 mẫu của #256). KHÔNG KỶ LỤC. **B2 #82 ĐẦY ĐỦ = 340 spike** (= snapshot đóng băng). **Live #90 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 9.959.** Birefnet 272 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2.
- **ENOSPC #256 = 0 (3/3) — ĐÃ ĐÓNG** (close 0 @22:35:49Z đã xác minh; T9-272 để ngỏ, nay đóng). **ENOSPC #257 = NO DATA (0/3, FINAL — T2-273 phán; T9-273 KHỚP TUYỆT ĐỐI). ENOSPC #258 = 1/3 UNDETERMINED** (relaunch 0 duy nhất; driver chết theo #78 trước mid).
- **Daemon lan 272b CHẾT THEO reboot #76 — KHÔNG chết giữa đời. Lan 273 CHẾT THEO reboot #78 — KHÔNG chết giữa đời. Lan 273b ĐANG CHẠY trên #259** (5 daemon; driver-259 chưa tạo — viết sau GO).
- **Sampler v2 273: early-rate / SAMPLER273-ON thuộc P3-273** (chưa công bố lúc T9 nộp — xem §1). **(A) 273 thuộc P3-273.**
- **Gate b2watch 273: 14 poll bị chặn trong W1-273 (GATE-SUPPRESSED thứ 5); 0 spike trong cửa W1-273.** Tổng suppressed toàn thời gian 117 (103 + 14).
- **Reboot #77 (#257→#258, 02:33:53Z, ~1m58s TRƯỚC khi đợt mở) + #78 (#258→#259, 03:06:26Z, GIỮA đợt, trong DECODE-273). /tmp WIPE #24 sau #77 + WIPE #25 sau #78** (đếm trực tiếp).
- **DECODE-273: T9 0 file ghi tay trong cửa** (trừ relaunch lan 273b append-only — xem §9/§13a). **Driver-258 relaunch probe ghi trong khe nhấp nháy W1 (02:54:14–16Z)** — xem §13a (F-273-T9-1 candidate).
- **W1-273: 1 cửa lớn [02:50:02Z, ~03:02:0xZ), attempts 1–3, 0 lượt hợp lệ** (T4-273 phán FINAL — chưa nộp LIMITS lúc T9 nộp; xem §10).
- **E-247: 23 → 24 (T5-273 phán: 1 ghìm MỚI trên #256, run CEIL 11 mẫu — T9-273 xác nhận run CEIL độc lập, xem §5/§7).**
- **BẢN NỘP SAU GO (03:40:34Z), TRƯỚC FREEZE (~04:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối cùng.

## §1. Sampler v2 — CHƯA CÔNG BỐ (thuộc P3-273)

- **P3-273 chưa công bố early-rate / SAMPLER273-ON lúc T9 viết (03:45Z).** T9 không phán thay. Trên đĩa lúc kiểm 02:56Z: chưa có file `SAMPLER273-ON`; dir round273-p3 có `early-rate-watcher273.sh` + `early-rate273.py` (watcher đang chạy).
- **(A) 273:** thuộc P3-273 — P3-273 chưa nộp LIMITS lúc T9 viết; T9 không phán thay.
- **Ghi nhận DECODE driver (không phải sampler v2):** driver-273 chạy long/a/b/c/d 5/5 OK att1 trên #259 (long 03:16:23Z, a 03:23:29Z, b 03:29:52Z, c 03:35:44Z, d ~03:39Z — audio-probe normal-d.json 03:39, 5.067.760 B; GO 03:40:34Z).
- **Chuỗi BẬT:** 272 là 6 (T9-272). 273 chờ P3-273 phán.

## §2. b2watch gate — 14 poll bị chặn trong W1-273 (GATE-SUPPRESSED thứ 5); 0 spike trong cửa

- **Gate chạy trên lan 273/273b** (`round273-t9/b2watch-gated-273.sh` — gate mọi poll bằng W1-ACTIVE tại 6 đường: `~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `round273-t4/W1-ACTIVE`, `round272-t4/W1-ACTIVE`, `round271-t4/W1-ACTIVE`, `round270-t4/W1-ACTIVE`; khi marker PRESENT thì KHÔNG ghi spike nào cả — chỉ đếm trong bộ nhớ, flush 1 dòng GATE-SUPPRESSED sau khi marker dọn).
- **W1-273: 1 cửa lớn [02:50:02Z, ~03:02:0xZ)** (xem §10). **0 spike trong cửa** (đếm độc lập bằng awk trên `b2-spikes.log`: 0 dòng `=== SPIKE` trong [02:50:02Z, 03:05:00Z)).
- **14 poll bị chặn (GATE-SUPPRESSED thứ 5):** `first=[2026-12-11T02:55:24Z load1=3.49] last=[2026-12-11T02:55:56Z load1=3.04] count=14` — 14 lần load1 ≥ 3,0 trong lúc W1-ACTIVE present, b2watch đếm trong bộ nhớ và KHÔNG ghi spike nào. Flush ghi 02:58:05Z (mtime `b2-spikes.log`) — trong khe nhấp nháy giữa attempt2/attempt3 (marker CLEAR ở poll 02:58:15Z; gate file-absent tại thời điểm flush — đúng thiết kế: flush SAU khi marker dọn). **Tổng suppressed toàn thời gian: 117** (103 từ 266–272 + 14 từ 273).
- **Tự báo: 0 vi phạm b2watch trong đợt 273 (tới 03:45:29Z).** Marker W1-ACTIVE vắng ở mọi lần kiểm của T9 ngoài cửa; 0 lần ghi T9 trong W1 ngoài khe driver-258 (xem §13a).

## §3. Daemon — lan 272b chết theo #76; lan 273 chết theo #78; lan 273b đang chạy trên #259

### §3a. Lan 272b chết THEO reboot #76 (23:06:25Z) — KHÔNG chết giữa đời

- **Btime #257 = 1796943985 = 23:06:25Z** (T56-272 kiểm trực tiếp 23:08Z; T01-273 xác nhận; boot_id `255405e3-c3a8-4cec-8075-adcdf29b59fd`). Mẫu cuối main 23:06:32Z (avail 516.560, bal 6.253.904 = 97,05%, load1 0,58) / live 23:06:29Z (avail 513.464, bal 6.253.904, load1 0,63); marker-watch cả hai cuối 23:06:52Z CLEAR; b2 spike cuối 22:11:06Z (không spike sau đó vì load1 < 3,0 — hệ nhàn sau khi đợt 272 đóng; xem §8a). **#256 sống tới 23:06:25Z** — các ghi cuối kẹt trong ~27 s quanh giờ reboot (lệch đồng hồ cũ/mới ~7–29 s). Lan chết THEO boot, không chết trước boot.
- **KHÔNG có lane nào trên #257:** 0 mẫu sampler + 0 spike b2 (chỉ watcher gen 25 của T56 spawn 23:09:07Z + T56 viết LIMITS 23:15:04Z trên #257). #257 sống 12.448 s (23:06:25Z → 02:33:53Z).
- **Mẫu "chết không do reboot" KHÔNG TÁI PHÁT lần thứ 5** (lan 271 → #73, lan 272 → #75, lan 272b → #76).

### §3b. Lan 273 trên #258 (relaunch sau #77) — CHẾT THEO reboot #78 (03:06:26Z)

| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler / b2watch / marker-watch-cũ / marker-watch-273 / autotrigger / driver) | Mẫu đầu (avail / balloon / load1) |
|---|---|---|---|---|
| 273 | #258 | 02:49:55Z | 21892 / 21894 / 21896 / 21898 / 21899 / 23348 (driver-258, relaunch lần 2) | 02:49:55Z: 1.421.640 / 5.251.392 (81,49%) / 0,94 |

- **Gate-check trước relaunch:** 02:48:13Z + ngay trước launch 02:49:43Z — CLEAR (không W1-ACTIVE/DECODE-MEASURING nào ở 12 đường; W1-273 mở 02:50:02Z, sau relaunch 7 s).
- **Launch với `nohup ... >/dev/null 2>&1` — 0 file `*-nohup.out` mới** (như lan 270/270b/271/272/272b). Kit `round273-t9/` lúc relaunch chỉ có file tạo TRƯỚC W1: `START-273.txt`, `b2watch-gated-273.sh`, `marker-watch-273.sh`, `t9-273-driver-258.sh`, `probe-once.py` (copy), `t9-273-pin255.py`, `t9-273-pin256.py`, `t9-273-xcheck-pin255.py`, `t9-273-xcheck-pin256.py`, `t9-273-full272.py`.
- **Lưu ý pids:** lệnh launch echo pids 21890/21891/21893/21895/21897 (pid của subshell `cd && nohup ... &`); pids trên bảng là pids thật xác minh bằng `ps` lúc 02:50:20Z (sampler 21892, b2watch 21894, marker-cũ 21896, marker-273 21898, autotrigger 21899). Cùng quirk subshell như T9-271/T9-272 — dùng pids ps làm chuẩn. Driver-258 echo pid 21900 (lần 1, lỗi Permission denied — xem §13a) / 23346 (lần 2); pid thật 23348 (ps 02:51:24Z).
- **Autotrigger LIVE** (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `.../round265-t9/autotrigger-live/round265-t9`; log live tiếp nối `autotrigger-live/round265-t9/ram-sampler.log`).
- **Chết THEO #78, không chết giữa đời:** mẫu cuối main+live 03:06:55Z (avail 1.193.756/1.157.936, bal 4.085.424 = 63,40%, load1 0,96); marker-watch cả hai cuối 03:06:55Z PRESENT (DECODE đang chạy). Tất cả kẹt trong ~29 s quanh btime #259 (03:06:26Z), lệch đồng hồ cũ/mới ~29 s. **#258 sống 1.953 s** (02:33:53Z → 03:06:26Z).
- **Driver-258 chết theo #78 TRƯỚC mid** (mid_epoch 03:16:14Z) — ENOSPC #258 = 1/3, xem §11.
- **Xác minh trực tiếp 02:50:20Z + 03:15:39Z:** 5 daemon sống tới khi reboot giết (kiểm 03:15:39Z — sau reboot — cả 5 đều DEAD theo `/proc/<pid>`; systemd/pid 1 mới start 03:06Z).

### §3c. Lan 273b trên #259 (relaunch sau #78) — ĐANG CHẠY

- **Relaunch 03:15:19Z** (5 daemon append-only: sampler / b2watch / marker-cũ / marker-273 / autotrigger; echo pids 8778/8779/8780/8782/8784; pids thật xác minh bằng `ps` + mẫu đầu — xem dưới). **Driver-259 CHƯA tạo** (file mới — chỉ viết khi gate CLEAR sau GO, xem §11).
- **Mẫu đầu #259: main 03:15:19Z avail 1.335.100 / bal 3.964.664 (61,53%) / load1 3,69; live 03:15:19Z avail 1.337.348 / bal 3.964.664 / load1 3,69.** Tới snapshot 03:45:29Z: 31 mẫu/sampler trên #259 (03:15:19Z–03:45:21Z main / 03:45:20Z live).
- **Khe mù liên-boot #78: 504 s** (mẫu cuối #258 03:06:55Z → mẫu đầu #259 03:15:19Z). **Đầu mù W273 844 s** (02:35:51Z–02:49:55Z). **Khe mù gộp trong W273 tới 03:45:29Z: 1.348 s.**
- **Relaunch TRONG DECODE-273 — 0 file mới, chỉ append (xem §13a):** lúc relaunch (03:15:19Z) marker DECODE-MEASURING đang PRESENT (P3 restart driver-273 03:11:26Z trên #259 sau #78). 5 daemon relaunch KHÔNG tạo file mới nào — chỉ append tiếp vào các log đã có (`ram-sampler.log`, `autotrigger-live/.../ram-sampler.log`, `b2-spikes.log`, `marker-watch.log` ×2), đúng các luồng append liên tục đã được caveat 0 F theo tiền lệ (n)-269/(n)-270/(n)-272. Lựa chọn này giữ đo lường liên tục trên #259 thay vì để mù tới GO (03:40:34Z) — T9 ghi rõ để parent/T10 xét (xem §13a). **Driver-259 (file mới) KHÔNG viết trong DECODE** — viết sau GO (T9-274).
- **Watcher gen 25** (pid 2265, spawn 23:09:07Z trên #257) chết theo #77 cùng #257. **Gen 26 CHƯA spawn lúc T9 nộp** (không có tiến trình replay-watch nào chạy 03:45Z; T56-273 phán — T56 chưa nộp LIMITS lúc 03:45Z). Khoảng không-watcher từ 02:33:53Z tới lúc gen 26 spawn (nếu có) thuộc T56-273.
- **START-273.txt** viết 02:48Z (gate CLEAR, trước W1); mục lan 273 + lan 273b append sau GO (gate CLEAR — xem §13b).

### §3d. /tmp wipe

- **WIPE #24 sau #77 — đếm TRỰC TIẾP lúc 02:41Z** (không chỉ trích tiền lệ): `find /tmp ! -newermt "2026-12-11 02:33:53 UTC"` = **0 kết quả**; birth `/tmp` = 02:34:10.191931909Z = boot+17,2 s; T01-273 đếm độc lập cùng kết quả (`ls /tmp | wc -l` = 0 lúc mở đợt 02:40:55Z).
- **WIPE #23 sau #76** (ghi theo T01-273 §1 — T9-273 chưa spawn lúc #76 xảy ra; tổng wipe 24 lúc mở đợt 273).
- **WIPE #25 sau #78 — đếm TRỰC TIẾP lúc 03:16:13Z:** `find /tmp ! -newermt "2026-12-11 03:06:26 UTC"` = **0 kết quả**; birth `/tmp` = 03:06:44.561469044Z = boot+18 s.
- T9-273 không dùng /tmp cho dữ liệu (script + output đều trong kit `round273-t9/`); không mất gì theo wipe.

## §4. Pin #255 — KHÔNG GHIM (T5-273 phán FINAL; T9-273 KHỚP TUYỆT ĐỐI)

Boot `a8df2a27`, chết 21:05:43Z theo #75 (btime ghi sổ; giờ chết thật chưa đo — lệch đồng hồ #255→#256 ~13–28 s). Script `t9-273-pin255.py` (copy nguyên `t9-272-pin252.py`, END = btime+40 s = 21:06:23Z theo tiền lệ T9-266) + xcheck `t9-273-xcheck-pin255.py` (split-based, không regex) — **KHỚP TỪNG SỐ** (xem `t9-273-pin255-death.out` + `t9-273-xcheck-pin255-death.out`); **T5-273 §2b KHỚP T9 từng số headline** (hai phương pháp độc lập + xcheck của T5 — xem T5-273 §2b/§6b). **Lưu ý nhãn:** header script ghi "(T5-268 phan; T9 KHONG phan truoc)" là nhãn template cũ — verdict KHÔNG GHIM dưới đây là phán FINAL của T5-273, T9-273 đồng ý tuyệt đối, parent quyết FINAL.

- **21 mẫu main / 21 mẫu live** (20:45:15Z–21:05:16Z main / 20:45:16Z–21:05:16Z live). **0 CEIL cả hai sampler (0%); runs []; run dài nhất 0.** Mẫu đầu 83,56% @20:45:15Z (bal 5.384.664, avail 1.043.736 main / 1.056.136 live, load1 2,48). Mẫu cuối **69,59% @21:05:16Z** (bal 4.483.960, gap 1.959.864 = 30,41%, avail 2.090.276 main / 2.138.720 live, load1 0,09).
- Maxbal 84,05% @20:46:15Z/20:46:16Z. Minavail 704.520 @20:48:16Z main (bal 4.952.684 = 76,86%) / 704.212 live. Max-rise 359.892 kB/min @21:01:16Z main / 358.408 live; cặp cuối **+249.632 kB/min (main) / +262.944 kB/min (live) — ĐANG LEO** (từ đáy 21:04:16Z bal 4.234.328). Load1 ≥3 ở 10/21 mẫu; load1max 8,27.
- **Khung đuôi — lệch đồng hồ ~13–28 s:** marker-watch cuối 21:05:56Z đồng hồ cũ vs btime #256 21:05:43Z đồng hồ mới (~13 s); b2 spike cuối 21:06:11Z đồng hồ cũ (+28 s). END = btime + 40 s = 21:06:23Z: naive 67 s; off33 100 s; off40 107 s.
- **C1:** mẫu cuối 69,59% — **XA CEIL (gap 30,41%)**. Balloon chưa bao giờ tới CEIL trên #255 (maxbal 84,05%).
- **C2: ĐẠT trên MỌI khung.** Repin @max-rise = **327 s (main) / 328 s (live)**. Naive (67 s): **4,88× / 4,90×**. Off40 (107 s, bảo thủ nhất): **3,05× / 3,07×**. Repin @last-pair = 471 s / 447 s (naive 7,03× / 6,67×; off40 4,40× / 4,18×).
- **C3: ĐẠT trên MỌI khung.** Burst-need naive: 29.251,7 kB/s = **3,180×** BURST_MAX (9.200 kB/s). Off40: 18.316,5 kB/s = **1,991×**.
- **C4: ĐẠT trên MỌI khung.** Bound = bal cuối + 9.200 × đuôi: naive 5.100.360 (79,15%); off40 5.468.360 (84,86%) — xa CEIL 15–21%.
- **Kết luận: KHÔNG GHIM — FINAL (T5-273 phán; T9-273 đồng ý tuyệt đối).** Mọi khung đều ĐẠT, biên ≥1,9×. Đề xuất của T9-272 (§6) được xác nhận bằng dữ liệu đầy đủ (T5-273 §2b: "mẫu cuối xa CEIL nhất từng phán: gap 30,41%").

## §5. Pin #256 — KĐDK (T9-273 phán; T5-273 để hồ sơ, T5-274 xác nhận lại)

Boot `bc5b4d1e`, chết 23:06:25Z theo #76 (btime ghi sổ 1796943985; giờ chết thật chưa đo — lệch đồng hồ #256→#257 ~7–29 s). Script + xcheck như §4 (END = btime #257 + 40 s = 23:07:05Z) — **KHỚP TỪNG SỐ** (xem `t9-273-pin256-death.out` + `t9-273-xcheck-pin256-death.out`); **T5-273 §2 hồ sơ #256 KHỚP T9 từng số gợi ý** (gap 189.920 kB; maxrise 327.880 kB/min → repin ≈ 34,8 s — T9 tính 35 s).

- **118 mẫu main / 118 mẫu live** (21:09:27Z–23:06:32Z main / 21:09:27Z–23:06:29Z live). **11 CEIL cả hai sampler; runs [11]** (main: run 11 @22:45:32Z–22:55:32Z; live: run 11 @22:45:28Z–22:55:29Z). Maxbal 100,00% CEIL. Minavail **302.232 @22:47:32Z** main (bal CEIL, load1 0,41) / **281.204 @22:45:28Z** live (bal CEIL, load1 0,06) — cả hai trong run 11.
- Mẫu đầu 21:09:27Z bal 5.139.720 (79,76%) / avail 1.072.872 main (load1 1,65) / 21:09:27Z avail 1.112.440 live (load1 1,65). Mẫu cuối **23:06:32Z bal 6.253.904 (97,05%) / avail 516.560 main (load1 0,58)** / **23:06:29Z bal 6.253.904 / avail 513.464 live (load1 0,63)**. Cặp cuối **+88.404 kB/min (main) / +88.404 kB/min (live) — ĐANG LEO** (23:05:32Z bal 6.165.500 → 23:06:32Z bal 6.253.904 main).
- **Chi tiết run CEIL (bằng chứng E-247 mới — T5-273 §3):** 11 mẫu liên tiếp tại CEIL, avail 302.232–399.584 kB, load1 0,05–0,80 (hệ nhàn — không phải tải nặng đẩy balloon lên). Balloon leo tới CEIL trong đoạn 22:38:32Z–22:45:32Z (5.942.684 → 6.443.824, ~+83.500 kB/min), ngồi tại CEIL 11 phút, rồi rơi về 5.686.472 @23:01:32Z trước khi leo lại tới 97,05% lúc chết.
- **Đuôi mù 33 s** (T9-naive: 23:06:32Z → END 23:07:05Z) / **36 s** (live) / **73 s** (T9-off40 main) / **76 s** (live off40).
- **C1:** mẫu cuối 97,05% — **KỀ CEIL (gap 189.920 = 2,95%), ĐANG LEO**. Balloon đã ở CEIL 11 phút trong đời quan sát — khác hẳn #253 (maxbal 86,06%, chưa bao giờ tới CEIL) / #255 (maxbal 84,05%).
- **C2: FAIL trên khung live-naive + MỌI khung bảo thủ; chỉ ĐẠT mong manh trên main-naive.** Repin @max-rise = **35 s** (max-rise 327.880 kB/min @21:51:29Z). T9-naive main (33 s): **1,05×** — ĐẠT hơn đuôi đúng 2 s. T9-naive live (36 s): **0,97× — FAIL**. Off33 (66/69 s): **0,53× / 0,50× FAIL**. Off40 (73/76 s, bảo thủ nhất): **0,48× / 0,46× FAIL**. Repin @last-pair = 129 s (naive 3,91× / 3,58×; off40 1,77× / 1,70×).
- **C3: FAIL trên MỌI khung.** Burst-need trên T9-naive: 5.755,2 kB/s (main) / 5.275,6 kB/s (live) = **0,626× / 0,573×** BURST_MAX (9.200 kB/s). Trên T9-off40 (bảo thủ nhất): 2.601,6 / 2.498,9 kB/s = **0,283× / 0,272×**.
- **C4: FAIL trên MỌI khung.** Bound = bal cuối + 9.200 × đuôi: T9-naive 6.557.504 (101,76% CEIL) / 6.560.704 (101,81%); T9-off40 (bảo thủ nhất) 6.925.504 (107,47%) / 6.953.104 (107,90%) — vượt CEIL 1,8–7,9%.
- **Kết luận: KĐDK.** Balloon đã chứng minh ghim được (11 phút tại CEIL trong cùng boot) và mẫu cuối kề CEIL đang leo; đuôi mù 33–76 s đủ cho ghim lại trên mọi khung bảo thủ (C2 off40 0,48×, C3 0,283×, C4 107%). Không dữ kiện nào phân biệt "đã ghim lại" với "vẫn dưới CEIL" lúc chết. **Điểm khác #252 (KĐDK "cứng"):** C2-main-naive ĐẠT 1,05× (biên 2 s — mỏng nhất từng phán); nhưng C2-live-naive đã FAIL (0,97×) và C3/C4 FAIL mọi khung — verdict KĐDK không lật theo khung (KHÔNG GHIM đòi C2/C3/C4 đều ĐẠT; chỉ một khung con C2-main-naive ĐẠT không đổi verdict).
- **E-247:** T5-273 phán **23 → 24** (1 ghìm MỚI trên #256 — run CEIL 11 mẫu 22:45:32Z–22:55:32Z; T9-273 xác nhận run CEIL độc lập bằng script + awk — xem §13c(6)). Quyết E-247 thuộc T5/parent; T9 chỉ cung cấp bằng chứng.
- **Lưu ý cho T5-274:** T5-273 §2 để #256 ở hồ sơ ("có thể lật theo khung (như #243/#249), KHÔNG được phán vội KHÔNG GHIM") — T9-273 đã tính đủ C1–C4 (script + xcheck, cả hai sampler, mọi khung) và phán KĐDK (không phải KHÔNG GHIM); T5-274 xác nhận lại, parent quyết FINAL.

## §6. Pin #258 — HỒ SƠ (T5-274/T9-274 phán FINAL; T9-273 đề xuất KHÔNG GHIM)

Boot `2829eaa7`, chết 03:06:26Z theo #78 (sống 1.953 s — ngắn thứ hai kể từ #255 với 1.835 s). Script chạy ra STDOUT lúc 03:16:13Z (không ghi file trong DECODE — đúng bài học F-271-T9-1; file .out do T9-274 tạo lại khi phán FINAL). END = btime #259 + 40 s = 03:07:06Z.

- **18 mẫu main / 18 mẫu live** (02:49:55Z–03:06:55Z main / 02:49:55Z–03:06:55Z live). **0 CEIL cả hai sampler (0%); runs []; run dài nhất 0.** Mẫu đầu 81,49% @02:49:55Z (bal 5.251.392, avail 1.421.640 main / 1.413.592 live, load1 0,94). Mẫu cuối **63,40% @03:06:55Z** (bal 4.085.424, gap 2.358.400 = 36,60%, avail 1.193.756 main / 1.157.936 live, load1 0,96).
- Maxbal 85,55% @02:53:55Z. Minavail 753.924 @02:50:55Z main (bal 5.144.140 = 79,83%) / 753.612 live. Max-rise 267.256 kB/min @03:03:55Z; cặp cuối **+115.956 kB/min (main) / +115.956 kB/min (live) — ĐANG LEO** (từ đáy 03:05:55Z bal 3.969.468). Load1 ≥3 ở 1/18 mẫu (mẫu đầu #259? không — mẫu 02:49:55Z load1 0,94; 1 mẫu load1max 3,04 @~03:0xZ); load1max 3,04.
- **Khung đuôi — lệch đồng hồ ~29 s:** btime #259 03:06:26Z đồng hồ mới vs mẫu cuối 03:06:55Z đồng hồ cũ (+29 s). END = btime + 40 s = 03:07:06Z: naive (script) 11 s; **đuôi thật ≈ 40 s** (03:06:26Z → 03:07:06Z) — nằm trong khung off33/off40 (44/51 s). Dùng off33/off40 làm khung quyết (naive bị bóp méo bởi lệch đồng hồ +29 s — xem §12).
- **C1:** mẫu cuối 63,40% — **XA CEIL (gap 36,60%)**. Balloon chưa bao giờ tới CEIL trên #258 (maxbal 85,55%).
- **C2: ĐẠT trên MỌI khung.** Repin @max-rise = **529 s**. Naive (11 s): **48,13×**. Off40 (51 s, bảo thủ nhất): **10,38×**. Repin @last-pair = 1.220 s (naive 110,94×; off40 23,93×).
- **C3: ĐẠT trên MỌI khung.** Burst-need naive: 214.400,0 kB/s = **23,304×** BURST_MAX. Off40: 46.243,1 kB/s = **5,026×**.
- **C4: ĐẠT trên MỌI khung.** Bound = bal cuối + 9.200 × đuôi: naive 4.186.624 (64,97%); off40 4.554.624 (70,68%) — xa CEIL 29–35%.
- **Đề xuất (không phải verdict FINAL): KHÔNG GHIM.** Mọi khung đều ĐẠT, biên ≥5× ngay cả ở khung bảo thủ nhất. **FINAL thuộc T5-274/T9-274** (tiền lệ: pin phán ở đợt sau khi boot chết — #251 phán ở 271, #252 phán ở 272, #255 phán ở 273).

## §7. RAM-min — 272 ĐẦY ĐỦ (T9 KHỚP T5 TUYỆT ĐỐI) + 273 LIVE

### §7a. RAM-min 272 ĐẦY ĐỦ = 302.232 main / 281.204 live (139/139 mẫu) — KHÔNG KỶ LỤC

- **Main: min 302.232 kB @22:47:32Z** (bal 6.443.824 = 100,00% CEIL, load1 0,41, #256) — **THẤP HƠN min đóng băng 355.496 kB đúng 53.264 kB**. **Live: min 281.204 kB @22:45:28Z** (bal 6.443.824 = 100,00% CEIL, load1 0,06) — **THẤP HƠN min đóng băng 363.236 kB đúng 82.032 kB**. Cả hai min mới đều nằm TRONG run CEIL 11 mẫu của §5 (22:45:28Z–22:55:32Z) — min đầy đủ bị kéo xuống bởi chính ghìm E-247 mới (T5-273 §4a).
- Chi tiết (từ `t9-273-full272.out`, END = 23:35:51Z cuối cửa W272 — KHÔNG phải giờ FREEZE, bài học F-271-T9-2): main n=139 (20:45:15Z–23:06:32Z), maxavail 4.128.456 @21:54:29Z (65,62% GUARD), maxbal 6.443.824 (100,00%), mean 1.441.584,9, gateA 84/139, <512k 19, <300k 0, CEILbal 11, bal≥6M 23, load1max 12,01, maxgap 251 s. Live n=139 (20:45:16Z–23:06:29Z), maxavail 4.101.596 @21:54:28Z (65,19% GUARD), maxbal 6.443.824 (100,00%), mean 1.457.229,4, gateA 86/139, <512k 19, <300k 2, CEILbal 11, load1max 11,75.
- <512k bands (main): [1, 17, 1] — band 17 là run CEIL (~17 phút avail < 512k). (Live): [1, 1, 1, 15, 1] — band 15.
- Theo boot (main): #255 n=21 (min 704.520 @20:48:16Z; maxavail 3.257.168; CEILbal 0); #256 n=118 (min 302.232 @22:47:32Z; maxavail 4.128.456; CEILbal 11). (Live: #255 n=21 min 704.212 @20:48:16Z; #256 n=118 min 281.204 @22:45:28Z.)
- **PHÁN KỶ LỤC: KHÔNG KỶ LỤC** (quy tắc parent (f)-266/(f)-268: kỷ lục đứng chỉ định nghĩa trên live 156.960 kB; RAM-min live đầy đủ 272 = 281.204 kB, cao hơn kỷ lục live tới 124.244 kB). Main 302.232 kB cũng không phải main thấp nhất từng quan sát (145.280 kB đợt 266 thấp hơn 156.952 kB). T5-273 §4a đồng ý KHÔNG KỶ LỤC; hai phương pháp độc lập KHỚP từng số (xem T5-273 §4a/§6b + §13c).
- **Khoảng mù trong W272 (ghi rõ — RAM-min 272 là "đầy đủ" trên mẫu quan sát được):** đầu mù 564 s main / 565 s live (20:35:51Z–20:45:15Z/20:45:16Z); đuôi mù 1.759 s main / 1.762 s live (23:06:32Z/23:06:29Z → 23:35:51Z — không sampler nào trên #257). Tổng mù ~2.323 s / ~2.327 s trên 10.800 s (~21,5%). Min chỉ tính trên mẫu quan sát được (T5-273 §4a: cùng số).
- **Lần này T9 đếm đúng cửa sổ ngay từ v1** (khác F-271-T9-2 — `t9-273-full272.py` dùng END = 23:35:51Z (cuối cửa W272) ngay từ đầu; T5-273 §6b ghi nhận script đã có 02:49Z).

### §7b. RAM-min 273 LIVE (snapshot 03:45:29Z, 49/49 mẫu — CHƯA đóng băng) = 482.772 main / 494.460 live

- **Main: min 482.772 kB @03:26:19Z** (bal 5.237.384 = 81,28%, load1 0,57, #259); maxavail 2.539.900 @03:02:55Z (40,37% GUARD); maxbal 5.512.916 (85,55% — của #258); mean 1.396.330,3; gateA 33/49; <512k 1 (band [1]); <300k 0; CEIL 0; bal≥6M 0; load1max 4,42; maxgap 504 s (khe reboot #78). **Live: min 494.460 kB @03:26:19Z** (bal 5.237.384, load1 0,57); maxavail 2.540.148 @03:02:55Z (40,37% GUARD); maxbal 5.512.916 (85,55%); mean 1.399.065,8; gateA 33/49; <512k 1 (band [1]); <300k 0; CEIL 0; load1max 4,42.
- Theo boot: #258 n=18/18 (min 753.924 @02:50:55Z / 753.612 live; maxavail 2.539.900 / 2.540.148); #259 n=31/31 (min 482.772 / 494.460 @03:26:19Z; maxavail 2.461.824 / 2.461.828). **PHÁN KỶ LỤC (live): KHÔNG KỶ LỤC** (live 494.460 > kỷ lục 156.960; main 482.772 > main thấp nhất 145.280 đợt 266).
- Số ĐÓNG BĂNG (FREEZE ~04:35:51Z) thuộc T10-273/T9-274.

## §8. B2 / live / birefnet — 272 ĐẦY ĐỦ + 273 LIVE

### §8a. B2 #82 ĐẦY ĐỦ = 340 spike (= snapshot đóng băng — b2watch dừng ghi 22:11:06Z)

- Tổng 340 spike trong W272 [20:35:51Z, 23:35:51Z); đầu 20:46:50Z, cuối 22:11:06Z; load1max 12,81. Theo boot: #255 120, #256 220. Theo giờ: 20: 118, 21: 130, 22: 92. Top comm (7 mục, tổng 340 ✓): chrome 207, MainThread 33, grep 30, WebKitWebProces 28, python3 18, ffmpeg 14, hatch 10. ps-still-top: 0.
- **Theo cửa DECODE-272 — HAI BỘ CỬA (ghi rõ cả hai, không tự sửa số của lane khác — T5-273 §6b(4) đính chính T9):**
  - **Cửa P3-272** (LIMITS §3/§14 — S1 [20:52:22Z, 20:54:28Z], G1 [20:54:28Z, 20:55:50Z], D1a [20:55:50Z, 21:40:09Z]): S1 3 (load1max 3,53; chrome 2, MainThread 1), G1 2 (load1max 3,28; grep 2), D1a 165 (load1max 8,62; chrome 157, hatch 8). **Tổng trong cửa = 170; ngoài cửa = 170.** (T5-273 §4b KHỚP; T9 đếm độc lập bằng awk: S1=3, G1=2, D1a=165 — KHỚP T5.)
  - **Cửa poll-based của T9** (T9-272 LIMITS §9 — S1 [20:52:36Z, 20:55:36Z), G1 [20:55:36Z, 20:55:56Z), D1a [20:55:56Z, 21:40:09Z]): S1 0, G1 4, D1a 163. **Tổng trong cửa = 167; ngoài cửa = 173.** (Chênh 3 spike do cửa S1/G1 khác nhau — chỉ khác nguồn cửa, tổng B2 #82 = 340 không đổi.)
  - **Đính chính:** `t9-273-full272.py` ghi "no decode-272-windows.txt published by P3-272" — CHƯA ĐẦY ĐỦ (T5-273 §6b(4) phát hiện): P3-272 không xuất file windows riêng nhưng ĐÃ công bố cửa trong LIMITS §3/§14. T9 nhận đính chính; breakdown theo cửa P3 (3/2/165) là chuẩn để đối chiếu.
- Theo cửa W1-272: 0 spike (xem §2/§10).
- **CAVEAT:** 340 là số quan sát được. B2 #82 có khe mù: b2watch dừng ghi sau spike cuối 22:11:06Z (không spike nào 22:11:06Z–23:06:32Z dù sampler còn chạy). Giải thích phù hợp với dữ kiện (không phải bằng chứng chắc chắn): load1 sampler tối đa 2,38 trong đoạn 22:11:06Z–23:06:32Z (< ngưỡng 3,0) — hệ nhàn sau khi đợt 272 đóng, không còn poll nào vượt ngưỡng; các daemon khác (sampler, marker-watch) chứng minh còn sống tới #76 (mẫu cuối 23:06:32Z, marker cuối 23:06:52Z). Giới hạn bằng chứng ghi rõ: T9 không có lần kiểm `ps` trực tiếp tiến trình b2watch sau relaunch lan 272b (21:09:27Z) — T5-273 §4b ghi "nguyên nhân dừng chưa rõ" vẫn đứng như câu hỏi mở; T9 chỉ bổ sung dữ kiện load1. T9 không cộng bù. T5-273 §4b đồng ý 340.

### §8b. B2 #83 LIVE (273) = 99 spike (snapshot 03:45:29Z)

- Tổng 99 spike trong W273 tới 03:45:29Z; đầu 03:15:19Z, cuối 03:45:28Z; load1max 5,42. Theo boot: #258 0, #259 99. Theo giờ: 03: 99. Top comm (4 mục, tổng 99 ✓): chrome 67, hatch 23, ffmpeg 5, python3 4. ps-still-top: 0.
- Spike đầu 03:15:19Z trùng giờ relaunch lan 273b (load1 3,69 — burst reboot + relaunch + P3 restart driver) — ghi rõ, không giấu. 0 spike trên #258 (load1 < 3,0 suốt 02:49:55Z–03:06:55Z; 1 mẫu sampler load1max 3,04 nhưng b2watch poll 2 s không bắt được ngưỡng tại thời điểm poll).
- Theo cửa DECODE-273 / W1-273: breakdown chờ P3-273/T4-273 công bố windows file (cả hai chưa nộp lúc T9 viết).

### §8c. Live #90 ĐẦY ĐỦ = KHÔNG ĐẠT (tổng 9.959); Live #91 LIVE = KHÔNG ĐẠT (tổng 10.008)

- **Live #90 ĐẦY ĐỦ:** 139 mẫu live trong W272, max avail **4.101.596 kB @21:54:28Z (#256) = 65,19% GUARD**; **0 lần chạm GUARD** → **KHÔNG ĐẠT** theo tiêu chí 2-liên-tiếp parent (f)-252 quyết. **Tổng live = 9.959** (9.820 + 139 ✓ — cộng từ mốc FULL #89 9.820, không cộng từ tổng đóng băng 9.914; T5-273 §5 KHỚP bằng 2 cách độc lập: analyzer parse log thô + shell đếm dòng).
- **Đính chính tổng đóng băng (nhắc lại từ (f)-272):** tổng LIVE #90 lúc snapshot = 9.914 (9.820 + 94) là số "đóng băng theo mốc FULL", không phải tổng FULL — tổng FULL đúng = 9.959 (9.820 + 139). Cùng họ lỗi (p)(10)-270/(f)-271 đã đính chính hai lần: cộng từ mốc FULL, không cộng từ mốc frozen/live.
- **Live #91 LIVE (273, snapshot 03:45:29Z): KHÔNG ĐẠT, tổng 10.008** (9.959 + 49 mẫu live trong W273; maxavail 2.540.148 kB @03:02:55Z = 40,37% GUARD, 0 lần chạm GUARD). **Birefnet 273 LIVE: 0 WOULD-FIRE** (49 mẫu live, consec≥1 = 0, max-consec 0); **tổng FIRE GIỮ 2.**
- **Birefnet:** 272 ĐẦY ĐỦ 0 WOULD-FIRE (139 mẫu live, consec≥1 = 0, max-consec 0); 273 LIVE 0 WOULD-FIRE (49 mẫu). **Tổng FIRE GIỮ 2.**

## §9. DECODE-273 — marker PRESENT ~03:05:0xZ → GO 03:40:34Z (ôm reboot #78); T9 0 file ghi tay trong cửa (trừ relaunch lan 273b append-only)

- **Cửa (marker-watch-273.log 20 s + driver-273.log — P3-273 chưa công bố windows file lúc T9 nộp):** marker PRESENT lần đầu ở poll 03:05:15Z (đặt giữa 03:04:55Z–03:05:15Z, sau khi W1 đóng ~03:02:0xZ); **GO 03:40:34Z** (driver-273.log: "03:40:34 MARKER DECODE-MEASURING GO (trap, driver-273 ket thuc/bi kill)" + "03:40:34 driver-273 ket thuc, load 1.81 2.33 1.97"; marker-watch CLEAR lần đầu ở poll 03:40:40Z — PRESENT cuối 03:40:20Z). Driver long/a/b/c/d 5/5 OK att1 trên #259 (long 03:16:23Z, a 03:23:29Z, b 03:29:52Z, c 03:35:44Z, d ~03:39Z — audio-probe normal-d.json 03:39, 5.067.760 B). "Bi kill" trong dòng trap là wording chung của trap — driver kết thúc sau khi d xong (file normal-d.json 03:39 + dòng "ket thuc" 03:40:34Z); P3-273 phán chi tiết.
- **D1a/S1/G1 phân cửa thuộc P3-273** (chưa nộp LIMITS lúc T9 nộp). Lưu ý: DECODE-273 ôm reboot #78 — driver P3 cũ chết theo #78 (chạy trên #258, marker PRESENT xuyên reboot vì file trên đĩa) và P3 restart driver 03:11:26Z trên #259 ("03:11:26 driver-273 bat dau, boot efb47299...; MARKER DECODE-MEASURING DAT"). Khe driver-chết ~03:06:26Z–03:11:26Z = 300 s, không có đo nào chạy.
- **Quét chính thức của P3 + windows file CHƯA CÓ lúc T9 nộp** — số F do P3/T10 phán từ file quét đó. T9 tự báo trước 0 file dưới đây để T10 đối chiếu.
- **T9: 0 file ghi tay trong cửa — NGOẠI TRỪ relaunch lan 273b append-only (xem §3c/§13a).** Mọi file T9 khác tạo/sửa đều TRƯỚC khi marker PRESENT (~03:05:0xZ) (kit + script 02:48–02:49Z; START-273.txt 02:48Z) hoặc SAU GO (03:40:34Z): `.out` files 03:44Z, live273.py + snapshot 03:45Z, LIMITS này (gate CLEAR — xem §13b). Driver-258 relaunch probe 02:54:16Z KHÔNG trong DECODE (trong khe W1 — xem §13a).
- **Daemon-append trong cửa (caveat, 0 F):** `ram-sampler.log` / `autotrigger-live/.../ram-sampler.log` / `b2-spikes.log` / `marker-watch.log` (cả hai lan) ghi liên tục qua cửa. Caveat đứng theo bài học (7)-264 + (n)-269/(n)-270/(n)-272: log daemon liên tục thoát quét mtime, KHÔNG cộng F (tiền lệ: `b2-spikes.log` caveat 0 F ở (n)-270; `replay-watch-269.log` caveat 0 F ở (n)-269).
- **Pin #258 chạy ra STDOUT trong DECODE (03:16:13Z) — KHÔNG ghi file** (đúng bài học F-271-T9-1: job phân tích trong cửa chỉ đọc + in stdout, không ghi .out; file .out do T9-274 tạo lại khi phán FINAL).

## §10. W1-273 — 1 cửa lớn [02:50:02Z, ~03:02:0xZ); attempts 1–3, 0 lượt hợp lệ (T4 phán FINAL — chưa nộp LIMITS)

- **W1-273: 1 cửa lớn (theo marker).** Mở 02:50:02Z (chain-t4.log: "CUA YEN MO poll #6 02:50:02Z — gate0 T4-check-only + gateA du (RAM=1386MB) — CHAY attempt1 NGAY"; marker W1-ACTIVE set ở 3 đường: repo-1, hidden_files root, round273-t4). Đóng ~03:02:0xZ (marker-watch CLEAR lần đầu ở poll 03:02:15Z — PRESENT cuối 03:01:55Z; chain-t4.log: attempt3 không hợp lệ, "DA HET 3 ATTEMPT/DT, khong co luot hop le — thoat poller").
- **Attempts 1–3, 0 lượt hợp lệ:** attempt3 "20/20 + LOP B DAT 5/5 NHUNG tickCost median=71.0ms >60 (cong F-146-T4-1) — luot KHONG hop le, KHONG dung verdict". Chi tiết attempts thuộc T4-273 LIMITS (chưa nộp lúc T9 nộp); T9 chỉ ghi nhận quan sát từ chain-t4.log + file `attempt-done-attempt1/2/3-2829eaa7`.
- **Marker nhấp nháy giữa các attempt (ghi rõ — xem §13a):** CLEAR ở poll 02:53:55Z + 02:54:15Z (khe ~40 s giữa attempt1/attempt2), CLEAR ở poll 02:58:15Z (khe ~20 s giữa attempt2/attempt3). Số cửa W1 theo định nghĩa của T4 (1 phiên hay 3 cửa con) thuộc T4 phán FINAL; T9 đếm theo marker: 1 cửa lớn [02:50:02Z, ~03:02:0xZ) với 2 lần vắng ở giữa. T2-273 (§3) đếm theo attempt: "cửa W1 attempt1 [02:50:02Z, ~02:54:1xZ)" + "cửa W1 thứ hai mở lại trước 02:56:25Z, đóng trước 03:02:15Z" — hai cách đếm khác nhau, cùng dữ kiện marker.
- **B2watch trong cửa W1:** 0 spike ghi (xem §2); 14 poll bị chặn (GATE-SUPPRESSED thứ 5). **T9 xác nhận độc lập:** 0 spike b2watch trong cửa W1 (awk); marker W1-ACTIVE vắng ở mọi lần kiểm của T9 ngoài cửa; 0 lần ghi T9 trong W1 ngoài khe driver-258 (xem §13a).
- **FINAL: 1 cửa W1 (theo marker), 0 lượt hợp lệ.** Các cửa W1 (nếu mở sau 03:02:0xZ, trước deadline T4) thuộc T4 phán FINAL; T9-274 không cần cập nhật W1-273 nữa (trừ khi T10 yêu cầu).

## §11. ENOSPC / driver

- **ENOSPC #256 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-256 (T9-272): relaunch 0 @21:55:45Z, mid 0 @22:20:48Z, close 0 @22:35:49Z (close_epoch 22:35:41Z, probe chạy sau 8 s do vòng sleep 20 s); driver done 22:35:49Z. Xác minh trực tiếp từ `driver-256.out` + `headroom-256-log.txt` (T9-272 để ngỏ close, nay T9-273 đóng). Headroom 30.000, ceiling 64.256 cả 3 probe.
- **ENOSPC #257 = NO DATA (0/3 điểm, FINAL — T2-273 phán; T9-273 KHỚP TUYỆT ĐỐI).** Bằng chứng 4 hướng (như #254): (1) 0 mẫu sampler trên #257 (cả hai log — T5-273 xcheck §6b xác nhận 0 mẫu sau 23:06:32Z/23:06:29Z); (2) 0 spike b2 trên #257 (`b2-spikes.log`: 0 block boot #257); (3) không driver nào chạy trên #257 (không có `t9-*-driver-257.sh` / `driver-257.out` / `headroom-257-log.txt` nào); (4) T01-273: không lane nào chạy trên #257 ngoài watcher gen 25 của T56 (spawn 23:09:07Z) + T56 viết LIMITS 23:15:04Z. Boot #257 đã chết (reboot #77) nên không thể có thêm dữ liệu → FINAL. Không vào set (tiền lệ #254: 0/3 → NO DATA, không vào set).
- **ENOSPC #258 = 1/3 điểm — KHÔNG HOÀN THÀNH (UNDETERMINED).** Driver-258 (T9-273, pid 23348, khởi ~02:51:1xZ sau 1 lần lỗi Permission denied — xem §13a): relaunch 0 @02:54:16Z (headroom 30.000, ceiling 64.256; enospc=0/inotify=0/failed=0); mid_epoch 1796958974 (03:16:14Z), close_epoch 1796959874 (03:31:14Z) — **driver BỊ KILL bởi reboot #78 (03:06:26Z) TRƯỚC mid**; mid/close không bao giờ chạy trên #258; boot #258 đã chết nên không thể đủ 3/3. T2-273 §2 ghi nhận điểm relaunch = 0 (đọc trực tiếp `driver-258.out` 03:01:38Z); ENOSPC #258 thuộc T2-274 (parent quyết nhãn). T9 ghi nhãn **UNDETERMINED (1/3)** — cùng loại với #255 (1/3 điểm, relaunch 0 duy nhất) và #248.
- **ENOSPC #259: driver-259 CHƯA tạo** (file mới — chỉ viết khi gate CLEAR sau GO; T9-274 tạo + launch khi #259 còn sống, hoặc ghi nhận nếu #259 chết trước). T9-273 ghi rõ để T9-274 không bỏ sót.
- **Set ENOSPC (T2-273 §2, parent quyết):** nhóm 0 hiện #249/#251/#252/#253/#256 (+ điểm relaunch #258 = 0 ghi nhận ngoài set); #248 UNDETERMINED; #250/#254/#257 NO DATA ngoài set; #255 1/3 + #258 1/3 UNDETERMINED ngoài set; #259 chờ T2-274.
- Driver script trong kit `hidden_files/round273-t9/`: `t9-273-driver-258.sh` (header btime ĐÚNG 1796956433 = 02:33:53Z — đã verify bằng `date -d`), `probe-once.py` (copy từ round272-t9; inotify headroom probe, cap 30.000, dùng /tmp tạm thời rồi dọn — /tmp đã wipe sau #77/#78, probe không giữ trạng thái trong /tmp).

## §12. Reboot — #77 (trước đợt mở) + #78 (GIỮA đợt, trong DECODE)

| Reboot | Thời điểm (giờ mới) | Boot chết → boot mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| #77 | 02:33:53Z | #257 → #258 | #257: 12.448 s | ~1m58s TRƯỚC khi đợt mở (02:35:51Z); /tmp WIPE #24 |
| #78 | 03:06:26Z | #258 → #259 | #258: 1.953 s | GIỮA đợt 273, TRONG DECODE-273; giết lan 273 + driver-258 + driver P3-273 (cũ) + marker-watch cả hai lan; /tmp WIPE #25 |

- Kernel GIỮ 7.0.0-56-generic xuyên suốt #247–#259. Boot_id: #257 `255405e3-c3a8-4cec-8075-adcdf29b59fd` (btime 1796943985 — T56-272 kiểm trực tiếp 23:08Z; T01-273 xác nhận), #258 `2829eaa7-51b5-47e1-ab3e-5c26264d4920` (btime 1796956433 — kiểm trực tiếp `/proc/stat` + `/proc/sys/kernel/random/boot_id` lúc 02:41Z; T01-273/T2-273 khớp từng số), #259 `efb47299-e6c6-48f7-a056-dc5761fff48d` (btime 1796958386 — kiểm trực tiếp lúc 03:15:19Z).
- **#77/#78 THẬT/KHÔNG thuộc parent** (T01-273 chỉ BÁO CÁO sự kiện, KHÔNG phán — tiền lệ #67/#68/#70/#71/#72/#73; T01-273 §3). T9 ghi nhận: #257 sống 12.448 s rồi chết ~2 phút trước khi đợt mở; #258 sống 1.953 s rồi chết giữa DECODE-273; không có dữ kiện nào cho thấy #77/#78 là giả (không có can thiệp tay nào trong các khoảng được ghi nhận; lúc 02:33:53Z không lane nào chạy — đợt 272 đã đóng, đợt 273 chưa mở; lúc 03:06:26Z chỉ có các lane đợt 273 đang chạy bình thường); ổ đĩa KHÔNG đầy (driver-258 relaunch headroom 30.000, enospc=0). **Nguyên nhân #77/#78 CHƯA XÁC MINH ĐƯỢC** (journal volatile chỉ giữ boot hiện tại; không kit nào ghi trigger reboot).
- **Lệch đồng hồ đo được: #256→#257 ~7–29 s** (mẫu cuối #256 23:06:32Z đồng hồ cũ vs btime #257 23:06:25Z đồng hồ mới); **#258→#259 ~29 s** (mẫu cuối #258 03:06:55Z đồng hồ cũ vs btime #259 03:06:26Z đồng hồ mới). Lệch dao động 7–40 s giữa các lần reboot — dùng khung off33/off40 + T9-END (btime+40 s) khi tính đuôi mù pin, không dùng btime thô. Lưu ý #258: đuôi naive (script) chỉ 11 s vì mẫu cuối mang giờ đồng hồ cũ (+29 s) — đuôi thật ≈ 40 s, nằm trong khung off33/off40 (44/51 s); xem §6.
- **Nhịp reboot gần đây (T01-273 §1):** #74→#75: 30m35s; #75→#76: 2h00m42s; #76→#77: 3h27m28s; #77→#78: 32m33s. Máy đang reboot ~1 lần/0,5–3,5 giờ quanh đợt 272–273.

## §13. F tự báo + đính chính của T9

### §13a. F tự báo: 2 quyết định cần parent/T4/T10 xét (KHÔNG có F mới tự nhận ngoài 2 mục này)

- **(1) Driver-258 relaunch probe ghi trong khe nhấp nháy W1 (02:54:14–02:54:16Z) — T9 phán KHÔNG tính là F, parent/T4 xét; nếu parent quyết tính, T9 chấp nhận F-273-T9-1.** Bằng chứng: `driver-258.out` ghi "DEFERRED 3x first-blocked=02:51:14Z blocked-by=.../W1-ACTIVE gate-clear=02:54:14Z" — wait_gate defer đúng thiết kế 3 lần trong lúc marker PRESENT, chỉ ghi khi gate file-check CLEAR (marker vắng ở poll 02:53:55Z + 02:54:15Z — khe ~40 s giữa attempt1/attempt2 của T4; marker PRESENT lại 02:54:35Z). Lúc ghi (02:54:14–16Z) không có attempt nào đang chạy (attempt1 đã xong, attempt2 chưa mở — T2-273 §3: "Attempt1 đóng ~02:54:1xZ; cửa W1 thứ hai mở lại trước 02:56:25Z"). Chỉ 3 dòng nhỏ (start + probe + headroom). Nếu parent/T4 quyết W1-273 là 1 phiên liên tục (không phải 3 cửa con) thì đây là ghi trong cửa W1. T9 ghi rõ cả hai cách đọc để parent quyết (tiền lệ lan 272b trong D1a — parent quyết 0 F ở (n)-272).
- **(2) Relaunch lan 273b trong DECODE-273 (03:15:19Z) — T9 phán KHÔNG tính là F, parent/T10 xét; nếu parent quyết tính, T9 chấp nhận F-273-T9-2.** Bằng chứng: 5 daemon relaunch trong lúc marker DECODE PRESENT — nhưng CHỈ append tiếp vào các log đã có (`ram-sampler.log`, `autotrigger-live/.../ram-sampler.log`, `b2-spikes.log`, `marker-watch.log` ×2), **0 file mới** được tạo; các luồng append này đã chạy liên tục trong DECODE từ trước reboot và được caveat 0 F theo tiền lệ (n)-269/(n)-270/(n)-272. Lựa chọn thay thế (để lane chết tới GO 03:40:34Z) sẽ tạo thêm 25 phút mù trên #259 và mất khả năng phân biệt "lan chết theo reboot" với "lan chết giữa đời". **Driver-259 (file mới) KHÔNG viết trong DECODE** — viết sau GO (T9-274). Đúng bài học T9-272 §14(1): "Khi reboot giết lan GIỮA DECODE, relaunch append-only ngay — đừng để mù tới GO; file mới (script driver) CHỈ viết khi gate CLEAR".
- **F-272-T9-1 candidate (relaunch lan 272b trong D1a): KHÔNG tái phát dưới dạng mới** — parent đã quyết 0 F ở (n)-272; mẫu relaunch append-only được lặp lại có chủ ý ở (2) trên với cùng lý do.
- **F-271-T9-1 (job nền ghi .out trong D1a): KHÔNG tái phát** — pin #258 chạy ra STDOUT (03:16:13Z), không ghi file; không đặt job nền ghi file mù nào trong đợt này (các waiter nền chỉ đọc + in stdout; các lệnh sleep nền chỉ chờ + đọc marker).
- **F-271-T9-2 (script full sai cửa sổ): KHÔNG tái phát** — `t9-273-full272.py` dùng END = 23:35:51Z (cuối cửa W272) ngay từ v1.
- **Lỗi launch driver-258 lần 1 (02:49:55Z):** script chưa chmod +x → Permission denied, stderr → /dev/null nên im lặng; phát hiện khi kiểm ps 02:50:36Z (không thấy driver-258) + `driver-258.out` không tồn tại; đã chmod +x và relaunch ~02:51:1xZ. Không phải F (không ghi sai, không mất dữ liệu — relaunch probe vẫn kịp trước mid); ghi rõ làm bài học: chmod +x mọi script .sh ngay khi tạo kit (b2watch/marker-watch đã chmod từ đầu, driver-258 bị sót).
- **Không có lần ghi TAY nào khác của T9 trong bất kỳ cửa S1/G1/D1a hay cửa W1 nào:** mọi file T9 khác tạo trước khi marker DECODE PRESENT (~03:05:0xZ) hoặc sau GO (03:40:34Z); daemon-append thoát quét mtime (xem §9).

### §13b. Gate-check trước khi viết LIMITS/.done/paths (bài học F-266-T9-1 + F-269-P2-1 + (o)-270)

- **Gate-check 02:44:16Z** (trước khi kiểm tra trạng thái daemon): CLEAR — không marker nào (find maxdepth 3 + ls trực tiếp).
- **Gate-check 02:48:13Z** (ngay trước khi tạo kit round273-t9): CLEAR.
- **Gate-check 02:49:43Z** (ngay trước khi relaunch lan 273): CLEAR — W1-273 mở 02:50:02Z, sau đó 19 s.
- **Gate-check 03:43:43Z** (ngay trước khi ghi .out files): CLEAR — GO 03:40:34Z, W1 đã đóng ~03:02:0xZ.
- **Gate-check 03:45:20Z** (ngay trước khi chạy snapshot live273 final): CLEAR.
- **Gate-check TRƯỚC KHI VIẾT LIMITS NÀY: 03:51:26Z** (kiểm ngay trước khi ghi; marker CLEAR, W1 đã đóng, DECODE đã GO).
- `.done` tạo SAU khi LIMITS này chốt; `.done` tạo LẠI sau lần sửa LIMITS cuối cùng (nếu có) — xem §15.

### §13c. Đính chính (T9-273 tự phát hiện + T5-273/T2-273/T01-273 phát hiện)

1. **T9-273-full272.py ghi "no decode-272-windows.txt published by P3-272" — CHƯA ĐẦY ĐỦ (T5-273 §6b(4) phát hiện):** P3-272 không xuất file windows riêng nhưng ĐÃ công bố cửa trong LIMITS §3/§14 (S1 [20:52:22Z, 20:54:28Z], G1 [20:54:28Z, 20:55:50Z], D1a [20:55:50Z, 21:40:09Z]). Breakdown B2 theo cửa P3: S1 3 / G1 2 / D1a 165 (T5-273 §4b; T9 đếm độc lập bằng awk KHỚP). Breakdown poll-based của T9 (0/4/163) chỉ là phương án thay thế khi chưa biết cửa P3; tổng B2 #82 = 340 không đổi. Không phải lỗi số liệu của lane nào; chỉ khác nguồn cửa.
2. **Brief đợt 273 ghi btime #77 "~02:34:1xZ" — số đo trực tiếp là 02:33:53Z** (T01-273 §3 + T2-273 §6b(3) + T9 kiểm trực tiếp `/proc/stat` + `uptime -s`). `who -b` làm tròn lên 02:34.
3. **(q)-272 giao "ENOSPC #257" giả định #257 còn sống trong đợt 273 — thực tế #257 chết 02:33:53Z**, ~2 phút TRƯỚC khi đợt mở, và không driver nào chạy trên #257 → NO DATA (0/3) FINAL theo tiền lệ #254 (T2-273 §6b(1) đính chính; T9-273 đồng ý).
4. **T9-272 §0 ghi "ENOSPC #256 = 2/3 lúc nộp (close chờ xác minh)" — NAY ĐÃ ĐÓNG:** close 0 @22:35:49Z → ENOSPC #256 = 0 (3/3) (xem §11).
5. **Tổng live #90 đóng băng 9.914 ≠ tổng FULL 9.959 — nhắc lại đính chính (f)-272:** cộng tổng tích lũy từ mốc FULL (9.820), không cộng từ mốc đóng băng (T5-273 §5 kiểm bằng 2 cách độc lập).
6. **Quy ước span CEIL-run — T5 vs T9 (không xung đột số, nhắc lại từ T9-272 §13c(5)):** T5 ghi span-end = mẫu cuối + 60 s (exclusive); T9 ghi span-end = mẫu cuối (inclusive). Run CEIL #256: T9 22:45:32Z..22:55:32Z (main) / 22:45:28Z..22:55:29Z (live); T5 ghi span tương ứng +60 s ở cuối. Độ dài run [11] KHỚP; E-247 +1 của T5-273 đứng trên cùng run này.

## §14. Handoff cho T9-274

- **RAM-min 273 ĐẦY ĐỦ / B2 #83 ĐẦY ĐỦ / live #91 ĐẦY ĐỦ — CHƯA ĐÓNG BĂNG (snapshot LIVE tới 03:45:29Z):** RAM-min 273 LIVE = 482.772 main / 494.460 live (49/49); B2 #83 LIVE = 99 spike (toàn #259); live #91 LIVE = KHÔNG ĐẠT, tổng 10.008; birefnet 273 LIVE = 0 WOULD-FIRE, tổng FIRE GIỮ 2. **FREEZE-273 ~04:35:51Z — T10-273 freeze; T9-274 đếm FULL với cửa W273 = [02:35:51Z, 05:35:51Z)** (lưu ý bài học F-271-T9-2: END = cuối cửa, KHÔNG phải giờ FREEZE). Đầu mù W273 844 s; khe reboot #78 504 s; #258 n=18, #259 n=31 tới 03:45:21Z (lan 273b còn chạy).
- **Pin #255: KHÔNG GHIM FINAL (T5-273 phán, T9-273 nhất trí tuyệt đối)** — parent quyết FINAL ở §14.2-273 (xem §4).
- **Pin #256: KĐDK (T9-273 phán; T5-273 để hồ sơ)** — T5-274 xác nhận lại khi phán; parent quyết FINAL ở §14.2-273 (xem §5). E-247 23 → 24 (T5-273 phán — 1 ghìm mới trên #256).
- **Pin #258: T5-274/T9-274 phán FINAL khi #258 chết (đã chết 03:06:26Z theo #78)** — hồ sơ đầy đủ §6: 18 mẫu/sampler, 0 CEIL, runs [], maxbal 85,55%, minavail 753.924/753.612, mẫu cuối 63,40% đang leo +115.956 kB/min, đuôi mù 11 s naive (script) / ~40 s thật (lệch đồng hồ ~29 s) / 51 s off40. **Đề xuất của T9-273: KHÔNG GHIM** (C2/C3/C4 ĐẠT mọi khung, biên ≥5×).
- **Pin #259: T5-274/T9-274 phán FINAL khi #259 chết** (lan 273b đang chạy; driver-259 chưa tạo — xem dưới).
- **E-247: 23 → 24 (T5-273 phán; xem §5)** — E-247 VẪN MỞ (quyết thuộc parent/T1).
- **ENOSPC #258 = 1/3 UNDETERMINED (relaunch 0 duy nhất; driver chết theo #78 trước mid)** — T2-274 phán nhãn FINAL. **ENOSPC #259: driver-259 CHƯA tạo — T9-274 tạo script + launch khi gate CLEAR** (dùng deadline TƯƠNG ĐỐI start+1500s/+2400s như driver-251/252/253/255/256/258; gate-check trước mỗi probe — mid/close defer đúng thiết kế khi DECODE/W1 present; CHÚ Ý: chmod +x script ngay khi tạo — bài học §13a). ENOSPC #257 = NO DATA FINAL (T2-273 phán; T9 khớp).
- **Daemon lan 273b ĐANG CHẠY trên #259** (5 daemon còn sống lúc nộp: sampler / b2watch-gated-273 / marker-watch-cũ / marker-watch-273 / autotrigger; driver-258 đã chết theo #78). Nếu #259 chết, relaunch lan mới (0 file nohup.out — redirect → /dev/null; autotrigger PHẢI dùng `--round-dir` tuyệt đối + `T9_AUTOTRIGGER_LIVE=1`). Lưu ý reboot #78: lan chết theo reboot thì relaunch append-only ngay cả khi marker PRESENT (chỉ append log đã có, 0 file mới — xem §3c/§13a); file mới (script driver) CHỈ viết khi gate CLEAR.
- **Lan 272b/273 có chết giữa đời không? — KHÔNG (ĐÃ TRẢ LỜI, xem §3a/§3b).** Mẫu "chết không do reboot" KHÔNG tái phát lần thứ 5. **T9-274 theo dõi lan 273b sát:** nếu lan 273b chết giữa đời #259, kiểm tra NGAY 4 log + journalctl/dmesg trong vòng 10 phút quanh giờ chết để bắt nguyên nhân khi còn nóng.
- **W1-273: 1 cửa lớn [02:50:02Z, ~03:02:0xZ), attempts 1–3, 0 lượt hợp lệ (T4-273 phán FINAL — chưa nộp LIMITS lúc T9 nộp).** Chuỗi 0-vi-phạm W1: parent phán (272 là đợt đầu tiên CÓ cửa W1 kể từ khi chuỗi đứt — tính lại từ 1 nếu 0 vi phạm; 273 cũng 0 vi phạm — xem §2/§10).
- **Reboot #77/#78 + WIPE #24/#25:** #77/#78 thuộc parent/T01-274 phán THẬT/KHÔNG; /tmp WIPE #24 đếm trực tiếp 02:41Z (0 file tiền-boot) + WIPE #25 đếm trực tiếp 03:16:13Z (0 file tiền-boot). **Lệch đồng hồ #256→#257 ~7–29 s, #258→#259 ~29 s** — dùng khi T9-274 tính khung đuôi pin #258/#259.
- **Đợt 273 ĐÃ CÓ reboot #78 giữa đợt** — T9-274 lưu ý nhịp reboot đang nhanh (#77→#78 chỉ 32m33s).

## §15. Trạng thái nộp — BẢN NỘP SAU GO (03:40:34Z), TRƯỚC FREEZE (~04:35:51Z)

- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND273_T9_LIMITS.md` — viết SAU GO (03:40:34Z), gate CLEAR 03:51:26Z (xem §13b). Stat cuối cùng của file xem báo cáo nộp của T9 (parent kiểm độc lập bằng `stat`/`md5sum`).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt (xem dưới).
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round273-t9.txt` (NUL-delimited, chỉ file text — LIMITS + .done, theo mẫu 269/270/271/272: 2 entry).
- [x] **BẢN NỘP SAU GO, TRƯỚC FREEZE:** snapshot final chạy 03:45:29Z (gate CLEAR) — §7b/§8b/§8c đã điền số LIVE 273; full272 chạy 03:44Z (gate CLEAR) — §7a/§8a/§8c đã điền số ĐẦY ĐỦ 272 KHỚP T5-273; §2/§10 cập nhật W1-273 = 1 cửa lớn, 14 poll bị chặn, 0 spike; §3/§11/§12 thêm lan 273/273b + driver-258 + reboot #77/#78 + WIPE #24/#25; §4/§5/§6 pin #255 KHÔNG GHIM + #256 KĐDK + #258 hồ sơ; `.done` tạo SAU lần sửa LIMITS cuối cùng (xem dưới). Nộp trước hạn cứng 05:35:51Z.
- [ ] **ENOSPC #259 — CHƯA TẠO DRIVER lúc nộp** (file mới — chỉ viết khi gate CLEAR sau GO; T9-274 tạo + launch — xem §11/§14). Driver-258 đã chết theo #78 (ENOSPC #258 = 1/3 UNDETERMINED).

## Phụ lục — dấu vết dữ liệu gốc (mọi số đều truy được)

- Sampler/live log: `round265-t9/ram-sampler.log` (1.449 dòng lúc snapshot 03:45:29Z: #253 110, #255 21, #256 118, #258 18, #259 31 tới 03:45:21Z) + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (1.450 dòng lúc snapshot 03:45:29Z).
- B2: `round265-t9/b2-spikes.log` (GATE-SUPPRESSED 5 dòng: 57+19+5 = 81 từ 266 + 22 từ 272 + 14 từ 273 = 117).
- Marker: `round273-t9/marker-watch.log` (CLEAR 02:49:55Z; PRESENT W1 02:50:15Z–03:01:55Z với 2 lần CLEAR nhấp nháy 02:53:55Z/02:54:15Z + 02:58:15Z; CLEAR 03:02:15Z–03:04:55Z; PRESENT DECODE 03:05:15Z–03:40:20Z; CLEAR từ 03:40:40Z) + `round265-t9/marker-watch.log` (lan cũ; ghi cuối 03:06:55Z PRESENT — chết theo #78).
- Pin: `round273-t9/t9-273-pin255.py` + `t9-273-pin255-death.out` (#255) + `t9-273-xcheck-pin255-death.out` (#255) + `t9-273-pin256.py` + `t9-273-pin256-death.out` (#256) + `t9-273-xcheck-pin256-death.out` (#256) (script + xcheck KHỚP từng số headline; T5-273 §2b KHỚP T9 từng số #255; T5-273 §2 hồ sơ #256: gap 189.920, repin ≈ 34,8 s — KHỚP T9 35 s). Pin #258: chạy ra STDOUT 03:16:13Z (không ghi file trong DECODE — xem §6).
- Full-272: `round273-t9/t9-273-full272.py` (END = 23:35:51Z cuối cửa W272 — đúng ngay từ v1) + `t9-273-full272.out` (RAM-min 272 FULL / B2 #82 FULL / live #90 FULL; KHỚP T5-273 từng số) + `t9-273-live273.py` + `t9-273-live273-final.out` (snapshot 03:45:29Z, gate CLEAR — số LIVE 273).
- DECODE: `round273-p3/driver-273.log` (long/a/b/c/d 5/5 OK att1 trên #259; GO 03:40:34Z; restart 03:11:26Z sau #78) + `round273-t4/chain-t4.log` (W1 mở 02:50:02Z; attempt3 không hợp lệ, hết 3 attempt) + `round273-t4/poll-t4.log`.
- ENOSPC: `round272-t9/driver-256.out` + `headroom-256-log.txt` (relaunch/mid/close đều 0 — ENOSPC #256 = 0 (3/3) ĐÃ ĐÓNG); `round273-t9/driver-258.out` + `headroom-258-log.txt` (relaunch 0 @02:54:16Z; mid/close KHÔNG CHẠY — driver chết theo #78); driver-257: KHÔNG TỒN TẠI (không file nào — ENOSPC #257 = NO DATA).
- Lan 273/273b: relaunch 02:49:55Z trên #258 (pids ps 21892/21894/21896/21898/21899; driver-258 23348 sau relaunch lần 2); relaunch 273b 03:15:19Z trên #259 (5 daemon, pids ps 8781/8783/8785/8787/8788); mẫu đầu #258 02:49:55Z (avail 1.421.640, bal 5.251.392 = 81,49%, load1 0,94); mẫu đầu #259 03:15:19Z (avail 1.335.100, bal 3.964.664 = 61,53%, load1 3,69); /tmp WIPE #24 đếm trực tiếp 02:41Z + WIPE #25 đếm trực tiếp 03:16:13Z; lan 272b chết theo #76 (mẫu cuối 23:06:32Z, marker cuối 23:06:52Z); lan 273 chết theo #78 (mẫu cuối 03:06:55Z, marker cuối 03:06:55Z).
- Đối chiếu: T5-273 LIMITS `docs/PHASE9_ROUND273_T5_LIMITS.md` (46.741 B — pin #255 KHÔNG GHIM FINAL, Replay #254 FULL FINAL, E-247 23→24, RAM-min 272 FULL 302.232/281.204 KHỚP T9, B2 #82 FULL 340 KHỚP T9, live #90 FULL 9.959 KHỚP T9, đính chính cửa DECODE-272 của T9); T2-273 LIMITS `docs/PHASE9_ROUND273_T2_LIMITS.md` (14.396 B — (m) #257 = 1 FINAL, ENOSPC #257 NO DATA FINAL KHỚP T9, OUTAGE #31 + #32 đề xuất, ENOSPC #258 ghi nhận relaunch 0); T01-273 LIMITS `docs/PHASE9_ROUND273_T01_LIMITS.md` (survey #258/#257/#256, reboot #77/#78, WIPE #24, GAP §199); T1-273 LIMITS (backfill lane ĐÃ ĐÓNG, sub-60 W273 TẠM 46/555, F-273-T1-1/F-273-T1-2); T7-273 LIMITS (CA #110 — xem T7).
