# PHASE9_ROUND274_T9_LIMITS.md — T9-274 (sampler / daemon / pin / ENOSPC / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-274)

- **Pin #258 = KHÔNG GHIM (T5-274 phán FINAL; T9-274 KHỚP TUYỆT ĐỐI — script + xcheck khớp từng số; xem §4).** 18 mẫu/sampler, 0 CEIL, runs [], maxbal 85,55%, mẫu cuối 63,40% (gap 36,60%); C2/C3/C4 ĐẠT mọi khung (C2 off40 10,38×; C3 off40 5,03×; C4 bound off40 70,68%).
- **Pin #259 = HỒ SƠ (T5-275/T9-275 phán FINAL; T9-274 đề xuất KHÔNG GHIM — xem §5).** 113 mẫu/sampler, **9 CEIL, runs [9]** (run 04:41:23Z–04:49:24Z — 9 phút tại CEIL); mẫu cuối 84,82% (gap 15,18%) ĐANG RƠI; C2 off40 2,19×/2,10×, C3 off40 1,096×/1,053×, C4 bound off40 98,67%/99,24% — ĐẠT mọi khung nhưng **biên mỏng nhất từng phán** (C3-live-off40 1,053×, C4-live-off40 99,24% — cách CEIL đúng 49.068 kB).
- **Pin #256 = KĐDK FINAL (T5-274 phán; T9-273 phán KĐDK trước — T5 xác nhận độc lập).** T9-274 không tính lại (xem §14).
- **RAM-min 273 ĐẦY ĐỦ = 306.600 main / 292.208 live (131/131 mẫu) — KHỚP T5-274 TUYỆT ĐỐI.** THẤP HƠN snapshot đóng băng 176.172/202.252 (min mới trong run CEIL 9 mẫu của #259). KHÔNG KỶ LỤC. **B2 #83 ĐẦY ĐỦ = 233 spike** (= T5-274 từng số). **Live #91 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 10.090.** Birefnet 273 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2.
- **ENOSPC #259 = NO DATA (0/3) FINAL — KHỚP T2-274 TUYỆT ĐỐI.** Driver-259 KHÔNG BAO GIỜ tồn tại (find toàn workspace chỉ trả file ROUND 259 không liên quan; xem §11). **ENOSPC #258 = 1/3 UNDETERMINED** (T2-274 xác nhận). **ENOSPC #260 = 0 (3/3) — ĐÃ ĐÓNG** (driver-260 done 06:41:31Z; relaunch 0 + mid 0 + close 0).
- **Daemon lan 273b CHẾT THEO reboot #79 — KHÔNG chết giữa đời. Lan 274 ĐANG CHẠY trên #260** (7 daemon; driver-260 + watcher sampler v2).
- **Sampler v2 274: CHẠY, chuỗi ON 7 → 8** (early-rate 10/19 = 52,6%; `SAMPLER274-ON` tạo 06:10:52Z bởi watcher T9 — trước watcher P3 7 s; cùng tính toán; xem §1). **(A) 274 thuộc P3-274.**
- **Gate b2watch 274: 18 poll bị chặn trong W1-274 (GATE-SUPPRESSED thứ 6); 0 spike trong cửa W1-274.** Tổng suppressed toàn thời gian 135 (117 + 18).
- **B2watch dừng ghi 04:11:29Z (B2 #83): KHÔNG PHẢI chết giữa đời — hệ nhàn, load1 < 3,0 suốt 56 phút sau đó (max 1,71/1,86).** T5-274 §4b/§6d(2) ghi "chết giữa đời lần 2" là KHÔNG ĐƯỢC DỮ KIỆN ỦNG HỘ (xem §8a/§13c(2)).
- **Reboot #79 (#259→#260, 05:07:41Z, ~28 phút TRƯỚC khi đợt mở) + /tmp WIPE #26** (đếm trực tiếp). #259 sống 7.275 s (btime→btime; T2-274 ghi 7.235 s — chênh 40 s, xem §13c(1)).
- **DECODE-274: T9 0 file ghi tay trong cửa — NGOẠI TRỪ `t9-274-full273.out` (F-274-T9-1 candidate — T9 tự báo; xem §9/§13a).** File ghi trong lúc marker PRESENT, 0–4 s sau khi marker lên; gate-check đã báo BLOCKED nhưng lệnh ghi vẫn chạy (lỗi thiết kế lệnh của T9 — xem §13a).
- **W1-274: 1 cửa lớn [06:28:40Z, ~06:41:44Z), attempts 1–3, 0 lượt hợp lệ** (T4-274 phán FINAL — chưa nộp LIMITS lúc T9 nộp; xem §10).
- **E-247: GIỮ 24 (T5-274 phán; T9-274 đồng ý — run 9 CEIL trên #259 < ngưỡng 10, xem §6).**
- **BẢN NỘP SAU GO (06:27:08Z) + SAU KHI W1-274 ĐÓNG (~06:41:44Z), TRƯỚC FREEZE (~07:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi ON 7 → 8

- **Early-rate 10/19 = 52,6% (long 9/12, a 1/7); `SAMPLER274-ON` tạo 06:10:52Z.** Watcher T9-274 bắt "normal-a OK" 06:10:52Z (cùng giây pass a OK 06:10:52Z — poll 15 s) và chạy `early-rate274.py` (copy `early-rate273.py` của P3-273, đổi 273→274): files 2 (long + a, trừ smoke), long 9/12 flush ≥ 6 s, a 1/7 → 10/19 = 52,6% > ngưỡng 15% → QUYET: CHAY. Gate-check W1 trước khi ghi cờ: CLEAR (W1-274 chưa mở — mở 06:28:40Z, sau đó 18 phút).
- **Hai watcher cùng chạy, cùng kết quả:** P3-274 cũng launch watcher của mình 05:56:13Z (lúc driver-274 bắt đầu; pid 72509) — T9 không biết trước (kit P3-274 có sẵn script từ 273). P3 watcher bắt pass a 06:10:59Z (chênh pha poll 7 s) và tính đúng 10/19 = 52,6%, touch cùng cờ 06:10:59Z. Cờ `SAMPLER274-ON` mtime 06:10 (0 B). Hai watcher tính độc lập, khớp từng số; cờ idempotent (touch 2 lần, cùng nội dung 0 B) — không xung đột. **T9 giữ quyền sở hữu watcher theo brief của parent (giao sampler v2-274 cho T9); P3 giữ script của mình — parent/T10 xét có cần gộp về một watcher ở 275 không.**
- **Sampler BAO b/c/d (như 272/273):** cờ ON trước khi pass b launch (06:15:42Z); `conc274-b.log` / `conc274-c.log` / `conc274-d.log` đều tồn tại (JSON-lines, total ~513–522 dòng/pass). Số conc (n sampler mỗi pass) thuộc P3-274 phán — T9 không tính thay.
- **DECODE-274 5/5 OK att1:** long OK 06:01:16Z, a OK 06:10:52Z, b OK 06:15:42Z, c OK 06:21:18Z, d OK 06:27:08Z; **GO 06:27:08Z** (driver-274 ket thuc binh thuong). Marker DAT 05:56:13Z (lúc driver bắt đầu; smoke JSON done 05:54Z trước đó).
- **Chuỗi ON:** 273 là 7 (P3-273 §10.2). 274 → **8**.
- **(A) 274:** thuộc P3-274 — P3-274 chưa nộp LIMITS lúc T9 viết; T9 không phán thay.

## §2. b2watch gate — 18 poll bị chặn trong W1-274 (GATE-SUPPRESSED thứ 6); 0 spike trong cửa

- **Gate chạy trên lan 274** (`round274-t9/b2watch-gated-274.sh` — gate mọi poll bằng W1-ACTIVE tại 7 đường: `~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `round274-t4/W1-ACTIVE`, `round273-t4/W1-ACTIVE`, `round272-t4/W1-ACTIVE`, `round271-t4/W1-ACTIVE`, `round270-t4/W1-ACTIVE`; khi marker PRESENT thì KHÔNG ghi spike nào cả — chỉ đếm trong bộ nhớ, flush 1 dòng GATE-SUPPRESSED sau khi marker dọn).
- **W1-274: 1 cửa lớn [06:28:40Z, ~06:41:44Z)** (xem §10). **0 spike trong cửa** (đếm độc lập bằng awk trên `b2-spikes.log`: 0 dòng `=== SPIKE` trong [06:28:40Z, 06:41:44Z)).
- **18 poll bị chặn (GATE-SUPPRESSED thứ 6):** `first=[2026-12-11T06:38:17Z load1=3.07] last=[2026-12-11T06:39:05Z load1=3.11] count=18` — 18 lần load1 ≥ 3,0 trong lúc W1-ACTIVE present (attempt3 đang chạy), b2watch đếm trong bộ nhớ và KHÔNG ghi spike nào. Flush ghi sau khi marker dọn (~06:41:44Z). **Tổng suppressed toàn thời gian: 135** (117 từ 266–273 + 18 từ 274).
- **Tự báo: 0 vi phạm b2watch trong đợt 274 (tới 06:45Z).** Marker W1-ACTIVE vắng ở mọi lần kiểm của T9 ngoài cửa; 0 lần ghi T9 trong W1 ngoài khe full273.out (xem §13a — khe đó thuộc DECODE, không phải W1).
- **B2 trên #260 (W274 tới 06:45Z): 167 spike** (đầu 05:49:21Z load1 17,77 — burst relaunch lan + các lane đợt 274 khởi động; spike cuối lúc kiểm 06:20:34Z load1 3,22). Chi tiết B2 #84 ĐẦY ĐỦ thuộc T9-275.

## §3. Daemon — lan 273b chết theo #79; lan 274 đang chạy trên #260

### §3a. Lan 273b chết THEO reboot #79 (05:07:41Z) — KHÔNG chết giữa đời

- **Btime #260 = 1796965661 = 05:07:41Z** (kiểm trực tiếp `uptime -s` + `/proc/sys/kernel/random/boot_id` lúc 05:39Z; T2-274/T5-274 khớp từng số). Boot_id `f4abdf9b-baed-40e1-aa40-66cfa48b0f25`. Kernel 7.0.0-56-generic (kiểm `uname -r` 06:43:33Z — giữ xuyên suốt #247–#260).
- **5/5 pid lan 273b DEAD** (kiểm `/proc/<pid>` lúc 05:40Z: sampler 8781, b2watch 8783, marker-watch-cũ 8785, marker-watch-273 8787, autotrigger 8788 — tất cả DEAD).
- **Mẫu cuối #259: main 05:07:24Z** (avail 1.264.532, bal 5.465.556 = 84,82%, load1 0,56) / **live 05:07:20Z** (avail 1.201.912, bal 5.465.556, load1 0,61); **marker-watch cuối 05:08:04Z CLEAR** (đồng hồ cũ). Khác #256/#258 (mẫu cuối GHI SAU giờ chết ghi sổ +29 s): mẫu cuối #259 ghi TRƯỚC giờ chết 17 s (main) / 21 s (live) — KHÔNG có lệch dương lần này (T5-274 §2c ghi cùng kết quả). **#259 sống 7.275 s** (03:06:26Z → 05:07:41Z, btime→btime).
- **Lan chết THEO boot, không chết trước boot.** Mẫu "chết không do reboot" KHÔNG tái phát (lan 271 → #73, lan 272 → #75, lan 272b → #76, lan 273 → #78, lan 273b → #79 — 5 lần liên tiếp chết theo reboot).

### §3b. Lan 274 trên #260 (relaunch sau #79) — ĐANG CHẠY

| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler / b2watch / marker-watch-cũ / marker-watch-274 / autotrigger / driver / watcher) | Mẫu đầu (avail / balloon / load1) |
|---|---|---|---|---|
| 274 | #260 | 05:49:21Z | 65155 / 65154 / 65156 / 65157 / 65160 / 65164 (driver-260) / 65171 (watcher) | 05:49:21Z: 1.338.036 / 4.327.020 (67,15%) / 17,77 |

- **Gate-check trước relaunch:** 05:46:41Z + ngay trước launch 05:49:21Z — CLEAR (không W1-ACTIVE/DECODE-MEASURING nào ở mọi đường; DECODE-274 mở ~05:52:4xZ, sau relaunch 3 phút; W1-274 mở 06:28:40Z).
- **Launch với `nohup ... >/dev/null 2>&1` — 0 file `*-nohup.out` mới** (như lan 270/270b/271/272/272b/273/273b). Kit `round274-t9/` lúc relaunch chỉ có file tạo TRƯỚC DECODE/W1: `START-274.txt`, `b2watch-gated-274.sh`, `marker-watch-274.sh`, `t9-274-driver-260.sh`, `probe-once.py` (copy), `early-rate274.py`, `early-rate-watcher274.sh`, `t9-274-pin.py`, `t9-274-xcheck-pin.py` (copy từ 273), `t9-274-full273.py`.
- **Lưu ý pids:** lệnh launch echo pids 65153/65154/65156/65157/65159/65162/65170 (pid của subshell `cd && nohup ... &`); pids trên bảng là pids thật xác minh bằng `ps` lúc 05:50Z + 06:03Z (sampler 65155, b2watch 65154, marker-cũ 65156, marker-274 65157, autotrigger 65160, driver-260 65164, watcher 65171). Cùng quirk subshell như T9-271/T9-272/T9-273 — dùng pids ps làm chuẩn.
- **Autotrigger LIVE** (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `.../round265-t9/autotrigger-live/round265-t9`; log live tiếp nối `autotrigger-live/round265-t9/ram-sampler.log`).
- **Tới snapshot 06:45Z: 56 mẫu/sampler trên #260** (05:49:21Z–~06:44:2xZ); minavail 216.560 @06:12:23Z main (bal 4.897.752 = 76,00%) / 220.768 @06:12:22Z live; CEIL 0 cả hai; maxbal #260 tới 06:45Z chưa tính (thuộc FULL 274 của T9-275).
- **Khe mù liên-boot #79: 2.517 s** (mẫu cuối #259 05:07:24Z → mẫu đầu #260 05:49:21Z). **Đầu mù W274 821 s** (05:35:51Z–05:49:21Z).
- **Watcher gen 26** (T56-273/274): gen 26 spawn trên #259, REPLAY_DONE #259 03:11:22Z (T5-274 §1c); gen 27 chưa spawn lúc T5 nộp — thuộc T56-274.
- **START-274.txt** viết 05:48Z (gate CLEAR, trước DECODE/W1); mục lan 274 append sau GO (gate CLEAR 06:43:19Z — xem §13b).

### §3c. /tmp wipe

- **WIPE #26 sau #79 — đếm TRỰC TIẾP lúc 05:51:46Z** (không chỉ trích tiền lệ): `find /tmp ! -newermt "2026-12-11 05:07:41 UTC"` = **0 kết quả**; birth `/tmp` = 05:07:58.956253365Z = boot+17,9 s; `ls /tmp | wc -l` = 42 (toàn file sau boot). Lệnh find nền sau đó (proc_ec433a8dd02d) xác nhận cùng kết quả (wipe26-count 0, birth 05:07:58.956Z).
- T9-274 không dùng /tmp cho dữ liệu (script + output đều trong kit `round274-t9/`); không mất gì theo wipe.

## §4. Pin #258 — KHÔNG GHIM (T5-274 phán FINAL; T9-274 KHỚP TUYỆT ĐỐI)

Boot `2829eaa7`, chết 03:06:26Z theo #78 (sống 1.953 s). Script `t9-274-pin.py` (copy nguyên `t9-273-pin256.py`, END = btime #259 + 40 s = 03:07:06Z theo tiền lệ T9-266) + xcheck `t9-274-xcheck-pin.py` (split-based, không regex) — **KHỚP TỪNG SỐ** (xem `t9-274-pin258.out` + `t9-274-xcheck-pin258.out`); **T5-274 §2b KHỚP T9 từng số headline** (hai phương pháp độc lập + xcheck của T5 — xem T5-274 §2b/§6b). **Lưu ý nhãn:** header script ghi "(T5-268 phan; T9 KHONG phan truoc)" là nhãn template cũ — verdict KHÔNG GHIM dưới đây là phán FINAL của T5-274, T9-274 đồng ý tuyệt đối, parent quyết FINAL.

- **18 mẫu main / 18 mẫu live** (02:49:55Z–03:06:55Z). **0 CEIL cả hai sampler (0%); runs []; run dài nhất 0.** Mẫu đầu 81,49% @02:49:55Z (bal 5.251.392, avail 1.421.640 main / 1.413.592 live, load1 0,94). Mẫu cuối **63,40% @03:06:55Z** (bal 4.085.424, gap 2.358.400 = 36,60%, avail 1.193.756 main / 1.157.936 live, load1 0,96).
- Maxbal 85,55% @02:53:55Z. Minavail 753.924 @02:50:55Z main (bal 5.144.140 = 79,83%) / 753.612 live. Max-rise 267.256 kB/min @03:03:55Z; cặp cuối **+115.956 kB/min (main) / +115.956 kB/min (live) — ĐANG LEO** (từ đáy 03:05:55Z bal 3.969.468). Load1 ≥3 ở 1/18 mẫu (mẫu 02:55:55Z load1 3,04 — trong cửa W1, xem §13c(3)); load1max 3,04.
- **Khung đuôi — lệch đồng hồ ~29 s:** btime #259 03:06:26Z đồng hồ mới vs mẫu cuối 03:06:55Z đồng hồ cũ (+29 s). END = btime + 40 s = 03:07:06Z: naive (script) 11 s; **đuôi thật ≈ 40 s** (03:06:26Z → 03:07:06Z) — nằm trong khung off33/off40 (44/51 s). Dùng off33/off40 làm khung quyết (naive bị bóp méo bởi lệch đồng hồ +29 s — xem T9-273 §6/§12).
- **C1:** mẫu cuối 63,40% — **XA CEIL (gap 36,60%)**. Balloon chưa bao giờ tới CEIL trên #258 (maxbal 85,55%).
- **C2: ĐẠT trên MỌI khung.** Repin @max-rise = **529 s**. Naive (11 s): **48,13×**. Off40 (51 s, bảo thủ nhất): **10,38×**. Repin @last-pair = 1.220 s (naive 110,94×; off40 23,93×).
- **C3: ĐẠT trên MỌI khung.** Burst-need naive: 214.400,0 kB/s = **23,304×** BURST_MAX. Off40: 46.243,1 kB/s = **5,026×**.
- **C4: ĐẠT trên MỌI khung.** Bound = bal cuối + 9.200 × đuôi: naive 4.186.624 (64,97%); off40 4.554.624 (70,68%) — xa CEIL 29–35%.
- **Kết luận: KHÔNG GHIM — FINAL (T5-274 phán; T9-274 đồng ý tuyệt đối).** Mọi khung đều ĐẠT, biên ≥5× ngay cả ở khung bảo thủ nhất. Đề xuất của T9-273 (§6) được xác nhận bằng dữ liệu đầy đủ (T5-274 §2b: "biên mỏng nhất C3 5,03×").

## §5. Pin #259 — HỒ SƠ (T5-275/T9-275 phán FINAL; T9-274 đề xuất KHÔNG GHIM — biên mỏng nhất từng phán)

Boot `efb47299`, chết 05:07:41Z theo #79 (sống 7.275 s). Script + xcheck như §4 (END = btime #260 + 40 s = 05:08:21Z) — **KHỚP TỪNG SỐ** (xem `t9-274-pin259.out` + `t9-274-xcheck-pin259.out`); **T5-274 §2c hồ sơ #259 KHỚP T9 từng số gợi ý** (113 mẫu/sampler, 9 CEIL run [9], mẫu cuối 84,82% — xem T5-274 §2c/§6b). **Lưu ý phạm vi:** T5-274 để #259 ở HỒ SƠ và giao FINAL cho T5-275 (brief T5-274 chỉ giao pin #256 + #258; parent không giao pin #259 cho đợt 274) — T9-274 làm đúng vậy: chỉ cung cấp profile đầy đủ + đề xuất, KHÔNG phán FINAL.

- **113 mẫu main / 113 mẫu live** (03:15:19Z–05:07:24Z main / 03:15:19Z–05:07:20Z live). **9 CEIL cả hai sampler; runs [9]** (main: run 9 @04:41:23Z–04:49:24Z; live: run 9 @04:41:20Z–04:49:20Z). Maxbal 100,00% CEIL. Minavail **306.600 @04:42:23Z** main (bal CEIL, load1 0,14) / **292.208 @04:48:20Z** live (bal CEIL, load1 0,84) — cả hai trong run 9.
- Mẫu đầu 03:15:19Z bal 3.964.664 (61,53%) / avail 1.335.100 main (load1 3,69) / 1.337.348 live (load1 3,69). Mẫu cuối **05:07:24Z bal 5.465.556 (84,82%) / avail 1.264.532 main (load1 0,56)** / **05:07:20Z bal 5.465.556 / avail 1.201.912 live (load1 0,61)**. Cặp cuối **−140.204 kB/min (main) / −93.376 kB/min (live) — ĐANG RƠI** (05:06:24Z bal 5.605.760 → 05:07:24Z bal 5.465.556 main).
- **Chi tiết run CEIL (bằng chứng suýt-ghìm — T5-274 §3):** 9 mẫu liên tiếp tại CEIL, avail 306.600–358.308 kB main / 292.208–358.532 kB live, load1 0,01–0,85 (hệ nhàn — không phải tải nặng đẩy balloon lên). Vai trước: 04:38:23Z 97,61% → 04:39:23Z 98,75% → 04:40:23Z 99,86% (main) — leo liền vào CEIL. Vai sau: 04:50:24Z 88,54% (rơi −738.600 kB/min — thoát CEIL sạch, không dip gộp) → 04:51:24Z 83,38%. **Không có run CEIL thứ hai** (runs=[9] duy nhất cả hai sampler) nên không thể gộp theo luật #200/#252-Ghìm-I. Hai cặp ≥96,85% rời rạc sau run (04:59:24Z/05:00:24Z + 05:04:24Z/05:05:24Z, bal 6.267.340–6.345.364) là mẫu đơn lẻ, không thành run — không đếm.
- **Đuôi mù 57 s** (T9-naive main: 05:07:24Z → END 05:08:21Z) / **61 s** (live) / **90 s** (T9-off33 main) / **94 s** (live off33) / **97 s** (T9-off40 main) / **101 s** (live off40). **Đuôi thật ≈ 86 s** (mẫu cuối 05:07:24Z đồng hồ cũ ≈ 05:06:55Z đồng hồ mới → END 05:08:21Z; lệch #259→#260 ~29 s theo tiền lệ #258→#259 — xem §12). Khác #258: mẫu cuối #259 ghi TRƯỚC giờ chết ghi sổ (17 s/21 s) nên hệ khung T5 (naive = death − last = 17 s/21 s) DƯƠNG và dùng được (T5-274 §2c); hệ T9 (END = btime + 40 s) cho naive 57 s/61 s. Hai hệ khung đều tính đủ ở dưới — verdict không lật theo hệ khung.
- **C1:** mẫu cuối 84,82% — **XA CEIL (gap 978.268 = 15,18%), ĐANG RƠI**. Balloon đã ở CEIL 9 phút trong đời quan sát — khác #255 (maxbal 84,05%, chưa bao giờ tới CEIL) / #258 (maxbal 85,55%).
- **C2: ĐẠT trên MỌI khung.** Repin @max-rise = **212 s** (max-rise 276.524 kB/min @03:59:22Z). T9-naive main (57 s): **3,72×**. T9-naive live (61 s): **3,48×**. Off33 (90/94 s): **2,36× / 2,26×**. Off40 (97/101 s, bảo thủ nhất): **2,19× / 2,10×**. Repin @last-pair = vô cùng (cặp cuối đang RƠI — không leo lại được bằng đà hiện tại).
- **C3: ĐẠT trên MỌI khung — nhưng mỏng.** Burst-need trên T9-naive: 17.162,6 kB/s (main) / 16.037,2 kB/s (live) = **1,865× / 1,743×** BURST_MAX (9.200 kB/s). Trên T9-off40 (bảo thủ nhất): 10.085,2 / 9.685,8 kB/s = **1,096× / 1,053×**.
- **C4: ĐẠT trên MỌI khung — nhưng mỏng nhất từng phán.** Bound = bal cuối + 9.200 × đuôi: T9-naive 5.989.956 (92,96%) / 6.026.756 (93,53%); T9-off40 (bảo thủ nhất) 6.357.956 (98,67%) / 6.394.756 (99,24%) — dưới CEIL đúng 85.868 kB (1,33%) main / 49.068 kB (0,76%) live.
- **Đề xuất (không phải verdict FINAL): KHÔNG GHIM.** C2/C3/C4 đều ĐẠT trên mọi khung cả hai hệ khung (T5-naive 17 s/21 s còn dễ hơn hệ T9) và cả hai sampler — không có khung nào FAIL. Điểm khác #256 (KĐDK): #256 mẫu cuối 97,05% ĐANG LEO + C2-live-naive FAIL + C3/C4 FAIL mọi khung; #259 mẫu cuối 84,82% ĐANG RƠI + C2/C3/C4 ĐẠT mọi khung. **Nhưng đây là KHÔNG GHIM mỏng nhất từng phán:** C3-live-off40 chỉ 1,053× và C4-live-off40 chỉ cách CEIL 0,76% — parent/T5-275 cân nhắc khi quyết FINAL. **FINAL thuộc T5-275/T9-275** (tiền lệ: pin phán ở đợt sau khi boot chết — #259 chết sau khi 273 đóng, trước khi 274 mở; T5-274 giao FINAL cho 275).
- **E-247:** xem §6 — run 9 < 10 nên KHÔNG tính ghìm mới.

## §6. E-247 — GIỮ 24 (T5-274 phán; T9-274 đồng ý)

- **0 ghìm mới — run 9 CEIL trên #259 < ngưỡng 10.** Run duy nhất 04:41:23Z–04:49:24Z (9 mẫu liên tiếp, xem §5). **Kiểm run không bị tách bởi khe lấy mẫu:** 0 khe >90 s trong toàn bộ 113 mẫu #259 (xcheck T5-274 §C) — run đúng 9 mẫu liên tiếp cách nhau 60 s, không phải run 10+ bị sampler bỏ sót. **Run 9 thiếu đúng 1 mẫu so với ngưỡng 10** — gần nhất kể từ run 6 (không tính, (f)-272) — nhưng luật là luật: <10 không tính, không làm tròn lên.
- **E-247 VẪN MỞ** (quyết thuộc parent/T1). T9 chỉ cung cấp bằng chứng run + xác nhận đếm của T5-274 (§3).

## §7. RAM-min — 273 ĐẦY ĐỦ (T9 KHỚP T5 TUYỆT ĐỐI) + 274 LIVE

### §7a. RAM-min 273 ĐẦY ĐỦ = 306.600 main / 292.208 live (131/131 mẫu) — KHÔNG KỶ LỤC

- **Main: min 306.600 kB @04:42:23Z** (bal 6.443.824 = 100,00% CEIL, load1 0,14, #259) — **THẤP HƠN min đóng băng 482.772 kB đúng 176.172 kB**. **Live: min 292.208 kB @04:48:20Z** (bal 6.443.824 = 100,00% CEIL, load1 0,84) — **THẤP HƠN min đóng băng 494.460 kB đúng 202.252 kB**. Cả hai min mới đều nằm TRONG run CEIL 9 mẫu của §5 (04:41:23Z–04:49:24Z) — min đầy đủ bị kéo xuống bởi chính run suýt-ghìm của #259.
- Chi tiết (từ `t9-274-full273.out`, END = 05:35:51Z cuối cửa W273 — KHÔNG phải giờ FREEZE, bài học F-271-T9-2): main n=131 (02:49:55Z–05:07:24Z), maxavail 2.539.900 @03:02:55Z (40,37% GUARD), maxbal 6.443.824 (100,00%), mean 1.120.484,9, gateA 63/131, <512k 19, <300k 0, CEILbal 9, bal≥6M 29, load1max 9,24, maxgap 504 s. Live n=131 (02:49:55Z–05:07:20Z), maxavail 2.571.624 @03:59:20Z (40,87% GUARD), maxbal 6.443.824 (100,00%), mean 1.122.682,7, gateA 63/131, <512k 18, <300k 2, CEILbal 9, bal≥6M 29, load1max 9,24, maxgap 504 s.
- <512k bands (main): [1, 1, 1, 13, 1, 2] — band 13 là run CEIL + vai. (Live): [1, 1, 1, 12, 1, 2] — band 12. <300k live: 2 mẫu (292.208 @04:48:20Z + 294.048 @04:49:20Z — cả hai trong run CEIL).
- Theo boot (main): #258 n=18 (min 753.924 @02:50:55Z; maxavail 2.539.900; CEILbal 0); #259 n=113 (min 306.600 @04:42:23Z; maxavail 2.461.824; CEILbal 9). (Live: #258 n=18 min 753.612 @02:50:55Z; #259 n=113 min 292.208 @04:48:20Z.)
- **PHÁN KỶ LỤC: KHÔNG KỶ LỤC** (quy tắc parent (f)-266/(f)-268: kỷ lục đứng chỉ định nghĩa trên live 156.960 kB; RAM-min live đầy đủ 273 = 292.208 kB, cao hơn kỷ lục live tới 135.248 kB). Main 306.600 kB cũng không phải main thấp nhất từng quan sát (145.280 kB đợt 266 thấp hơn 161.320 kB). **Ghi nhận:** live 292.208 kB là RAM-min live đầy đủ THẤP THỨ HAI từng ghi (sau 281.204 kB đợt 272 — cao hơn 11.004 kB); lần thứ hai liên tiếp min live đầy đủ <300k (272: 281.204; 273: 292.208).
- **Khoảng mù trong W273 (ghi rõ — RAM-min 273 là "đầy đủ" trên mẫu quan sát được):** đầu mù 844 s cả hai sampler (02:35:51Z–02:49:55Z); khe mù liên-boot 504 s (03:06:55Z→03:15:19Z); đuôi mù 1.707 s main / 1.711 s live (05:07:24Z/05:07:20Z → 05:35:51Z — không sampler nào trên #260 lúc đóng cửa). Tổng mù ~2.551 s / ~2.555 s trên 10.800 s (~23,6%/23,7%). Min chỉ tính trên mẫu quan sát được (T5-274 §4a: cùng số).
- **Đối chiếu T5-274: KHỚP TUYỆT ĐỐI trên mọi số chính** (T5-274 §4a/§6b: min 306.600/292.208, mean, gateA, <512k, <300k, CEIL 9, bands, per-boot, mù — khớp từng số; thêm xcheck awk độc lập của T9: MAIN n=131 min 306.600 @04:42:23Z CEIL 9; LIVE n=131 min 292.208 @04:48:20Z CEIL 9).

### §7b. RAM-min 274 LIVE (snapshot 06:45Z, 56/56 mẫu — CHƯA đóng băng) = 216.560 main / 220.768 live

- **Main: min 216.560 kB @06:12:23Z** (bal 4.897.752 = 76,00%, #260); **live: min 220.768 kB @06:12:22Z** (bal 4.897.752). CEIL 0 cả hai sampler. Số ĐÓNG BĂNG (FREEZE ~07:35:51Z) thuộc T10-274/T9-275.

## §8. B2 / live / birefnet — 273 ĐẦY ĐỦ + 274 LIVE

### §8a. B2 #83 ĐẦY ĐỦ = 233 spike (T9 KHỚP T5 TUYỆT ĐỐI)

- Tổng 233 spike trong W273 [02:35:51Z, 05:35:51Z); đầu 03:15:19Z, cuối 04:11:29Z; load1max 10,77. Theo boot: #259 233, #258 0. Theo giờ: 03: 196, 04: 37. Top comm (8 mục, tổng 233 ✓): chrome 128, MainThread 30, WebKitWebProces 30, hatch 24, python3 10, ffmpeg 9, npm 1, privsep-test-fu 1. ps-still-top: 0.
- **Theo cửa DECODE-273 (cửa P3-273 — S1 [03:07:45Z, 03:09:47Z], G1 [03:09:47Z, 03:11:26Z], D1a [03:11:26Z, 03:40:34Z]):** S1 0, G1 0, D1a 90 (load1max 5,42; chrome 67, hatch 23). 9 spike còn lại của phần frozen nằm trong [03:40:34Z, 03:45:29Z] (sau GO, trước snapshot); 134 spike post-frozen đều ngoài DECODE. Tổng 90 + 9 + 134 = 233 ✓ (T5-274 §4b: cùng số).
- Theo cửa W1-273: 0 spike (toàn span [02:50:02Z, 03:02:36Z) + 0/0/0 theo từng attempt — xem §2/§10).
- **B2watch dừng ghi 04:11:29Z — ĐIỀU TRA (T5-274 §4b giao T9-274): KHÔNG PHẢI chết giữa đời.** Bằng chứng: (1) 56 mẫu sampler main sau 04:11:29Z (04:11:29Z–05:07:24Z), **0 mẫu load1 ≥ 3,0** (max 1,71 main / 1,86 live); b2watch poll 2 s ngưỡng 3,0 nên đúng là không ghi gì — hệ nhàn sau khi đợt 273 đóng, không còn poll nào vượt ngưỡng. (2) Spike cuối 04:11:29Z khớp mẫu sampler cuối có load1 ≥ 3,0 (04:11:23Z load1 3,35) — watcher còn sống và phản hồi đúng tại thời điểm spike cuối. (3) Cùng mẫu #82 (T9-273 §8a: dừng ghi 22:11:06Z, load1 max 2,38 sau đó — alive-but-quiet). **Kết luận: b2watch KHÔNG chết; T5-274 §4b/§6d(2) ghi "b2watch chết giữa đời lần 2 liên tiếp" là KHÔNG ĐƯỢC DỮ KIỆN ỦNG HỘ** (xem §13c(2)). Giới hạn bằng chứng ghi rõ: T9 không có lần kiểm `ps` trực tiếp tiến trình b2watch sau relaunch lan 273b (03:15:19Z) — "còn sống" suy từ dữ kiện load1, không phải kiểm tiến trình trực tiếp; cùng caveat như #82. T9 không cộng bù. 233 là số quan sát được.
- **Đối chiếu T5-274: KHỚP TUYỆT ĐỐI** (T5-274 §4b: n=233, first/last, by boot/hour, top comm, D1a 90, W1 0/0/0 — khớp từng số; thêm xcheck awk độc lập của T9: B2 n=233, toàn boot efb47299).

### §8b. B2 #84 LIVE (274) = 167 spike (snapshot 06:45Z)

- Tổng 167 spike trên #260 tới 06:45Z; đầu 05:49:21Z load1 17,77 (burst relaunch + các lane đợt 274 khởi động), cuối lúc kiểm 06:20:34Z load1 3,22. 0 spike trong cửa W1-274 [06:28:40Z, 06:41:44Z) (xem §2). Số ĐẦY ĐỦ thuộc T9-275.

### §8c. Live #91 ĐẦY ĐỦ = KHÔNG ĐẠT (tổng 10.090); Live #92 LIVE = KHÔNG ĐẠT

- **Live #91 ĐẦY ĐỦ:** 131 mẫu live trong W273, max avail **2.571.624 kB @03:59:20Z (#259) = 40,87% GUARD**; **0 lần chạm GUARD** → **KHÔNG ĐẠT** theo tiêu chí 2-liên-tiếp parent (f)-252 quyết. **Tổng live = 10.090** (9.959 + 131 ✓ — cộng từ mốc FULL #90 9.959, không cộng từ tổng đóng băng 10.008; T5-274 §5 KHỚP bằng 2 cách độc lập: analyzer parse log thô + shell đếm dòng).
- **Live #92 LIVE (274, snapshot 06:45Z): KHÔNG ĐẠT** (56 mẫu live trên #260; maxavail chưa tính đầy đủ — thuộc T9-275; 0 lần chạm GUARD tới 06:45Z). **Birefnet 274 LIVE: 0 WOULD-FIRE** (56 mẫu live, consec≥1 = 0, max-consec 0 — kiểm bằng Python trực tiếp trên live log tới 06:45:00Z); **tổng FIRE GIỮ 2.**
- **Birefnet:** 273 ĐẦY ĐỦ 0 WOULD-FIRE (131 mẫu live, consec≥1 = 0, max-consec 0); 274 LIVE 0 WOULD-FIRE (55 mẫu). **Tổng FIRE GIỮ 2.**

## §9. DECODE-274 — marker PRESENT ~05:52:4xZ → GO 06:27:08Z; T9 1 file ghi tay trong cửa (F-274-T9-1 candidate)

- **Cửa (driver-274.log — P3-274 chưa công bố windows file lúc T9 nộp):** marker PRESENT lần đầu ở poll 05:53:01Z (đặt giữa 05:52:41Z–05:53:01Z; file marker mtime 05:52); **GO 06:27:08Z** (driver-274.log: "06:27:08 MARKER DECODE-MEASURING GO (driver-274 ket thuc binh thuong)" + "06:27:08 driver-274 ket thuc, load 0.38 1.03 1.96"; marker-watch CLEAR lần đầu ở poll 06:27:50Z — PRESENT cuối 06:26:50Z). Driver long/a/b/c/d 5/5 OK att1 trên #260 (long 06:01:16Z, a 06:10:52Z, b 06:15:42Z, c 06:21:18Z, d 06:27:08Z — audio-probe normal-d.json 06:26, 4.815.129 B; smoke JSON done 05:54Z trước khi driver bắt đầu 05:56:13Z). "Bi kill" trong dòng trap thứ hai là wording chung của trap — driver kết thúc bình thường sau khi d xong (file normal-d.json 06:26 + dòng "ket thuc" 06:27:08Z); P3-274 phán chi tiết.
- **D1a/S1/G1 phân cửa thuộc P3-274** (chưa nộp LIMITS lúc T9 nộp). Lưu ý: DECODE-274 chạy HOÀN TOÀN trên #260, không reboot trong cửa (khác 273: reboot #78 trong DECODE).
- **Quét chính thức của P3 + windows file CHƯA CÓ lúc T9 nộp** — số F do P3/T10 phán từ file quét đó. T9 tự báo trước 1 file dưới đây để T10 đối chiếu.
- **T9: 1 file ghi tay trong cửa — `t9-274-full273.out` (F-274-T9-1 candidate, xem §13a).** Mọi file T9 khác tạo/sửa đều TRƯỚC khi marker PRESENT (~05:52:4xZ) (kit + script 05:47–05:48Z; START-274.txt 05:48Z; lan 274 relaunch 05:49:21Z) hoặc SAU GO (06:27:08Z): pin .outs 06:43Z, START-274.txt append 06:43Z, LIMITS này (gate CLEAR — xem §13b). Driver-260 mid probe 06:27:29Z + close probe 06:41:31Z đều SAU GO (mid defer 13x trong DECODE, close defer 12x trong W1 — đúng thiết kế wait_gate).
- **Daemon-append trong cửa (caveat, 0 F):** `ram-sampler.log` / `autotrigger-live/.../ram-sampler.log` / `b2-spikes.log` / `marker-watch.log` (cả hai lan) ghi liên tục qua cửa. Caveat đứng theo bài học (7)-264 + (n)-269/(n)-270/(n)-272/(n)-273: log daemon liên tục thoát quét mtime, KHÔNG cộng F (tiền lệ: `b2-spikes.log` caveat 0 F ở (n)-270; `replay-watch-269.log` caveat 0 F ở (n)-269; relaunch lan 273b append-only 0 F ở (n)-273).
- **Pin #258/#259 chạy ra STDOUT trong DECODE (05:53Z–05:56Z) — KHÔNG ghi file** (đúng bài học F-271-T9-1: job phân tích trong cửa chỉ đọc + in stdout, không ghi .out; file .out do T9-274 tạo lại sau GO 06:43Z).

## §10. W1-274 — 1 cửa lớn [06:28:40Z, ~06:41:44Z); attempts 1–3, 0 lượt hợp lệ (T4 phán FINAL — chưa nộp LIMITS)

- **W1-274: 1 cửa lớn (theo marker).** Mở 06:28:40Z (marker W1-ACTIVE mtime 06:28:40.09Z ở 3 đường: repo-1, hidden_files root, round274-t4; chain-t4.log: CHECK-FILES attempt1 OK rồi chạy attempt). Đóng ~06:41:44Z (wait-loop của T9: CLEAR lần đầu 06:41:44Z — PRESENT cuối 06:40:44Z; marker-watch CLEAR lần đầu ở poll 06:42:03Z — PRESENT cuối 06:41:03Z; chain-t4.log: poller thoát 06:41:38Z "DA HET 3 ATTEMPT/DT, khong co luot hop le").
- **Attempts 1–3, 0 lượt hợp lệ:** attempt3 "20/20 + LOP B DAT 5/5 NHUNG tickCost median=73.0ms >60 (cong F-146-T4-1) — luot KHONG hop le, KHONG dung verdict" (chain-t4.log 06:41:38Z). Chi tiết attempts thuộc T4-274 LIMITS (chưa nộp lúc T9 nộp); T9 chỉ ghi nhận quan sát từ chain-t4.log.
- **Marker nhấp nháy giữa các attempt (ghi rõ):** CLEAR ở poll 06:32:43Z (khe ~1 phút giữa attempt1/attempt2 — wait-loop của T9 cũng bắt CLEAR #1 lúc 06:32:44Z rồi PRESENT lại 06:33:44Z). Số cửa W1 theo định nghĩa của T4 (1 phiên hay 3 cửa con) thuộc T4 phán FINAL; T9 đếm theo marker: 1 cửa lớn [06:28:40Z, ~06:41:44Z) với 1 lần vắng ở giữa.
- **B2watch trong cửa W1:** 0 spike ghi (xem §2); 18 poll bị chặn (GATE-SUPPRESSED thứ 6). **T9 xác nhận độc lập:** 0 spike b2watch trong cửa W1 (awk); marker W1-ACTIVE vắng ở mọi lần kiểm của T9 ngoài cửa; 0 lần ghi T9 trong W1 (full273.out rơi vào DECODE, không phải W1 — xem §13a).
- **FINAL: 1 cửa W1 (theo marker), 0 lượt hợp lệ.** Các cửa W1 (nếu mở sau 06:41:44Z, trước deadline T4) thuộc T4 phán FINAL; T9-275 không cần cập nhật W1-274 nữa (trừ khi T10 yêu cầu).

## §11. ENOSPC / driver

- **ENOSPC #260 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-260 (T9-274): relaunch 0 @05:49:26Z, mid 0 @06:27:29Z (DEFERRED 13x trong DECODE-274, first-blocked 06:14:27Z, gate-clear 06:27:27Z), close 0 @06:41:31Z (DEFERRED 12x trong W1-274, first-blocked 06:29:29Z, gate-clear 06:41:29Z); driver done 06:41:31Z. Xác minh trực tiếp từ `driver-260.out` + `headroom-260-log.txt` (headroom 30.000, ceiling 64.256 cả 3 probe). Mid/close defer đúng thiết kế wait_gate — không phải vi phạm (tiền lệ driver-258 defer 3x trong W1, parent phán 0 F ở (o)-273).
- **ENOSPC #259 = NO DATA (0/3 điểm, FINAL — T2-274 phán; T9-274 KHỚP TUYỆT ĐỐI).** Bằng chứng 4 hướng (như #254/#257): (1) 0 file driver-259 nào tồn tại: `find` toàn `~/workspace` chỉ trả file của **ROUND 259** (round259-t56/o8-driver-259t56.sh, round259-p3/driver-259-nohup.out + driver-259.log, round259-t8/o8-driver-259t8.sh + .bak-boot225) — không liên quan; `grep -rl "driver-259|headroom-259"` toàn hidden_files chỉ trả các file ROUND 259 đó + round259-t9/DRAFT_LIMITS.md; (2) T9-273 START-273.txt dòng 29: "Driver-259: CHƯA tạo (file mới — chỉ viết khi gate CLEAR sau GO; xem LIMITS §11)"; (3) sampler CÓ chạy trên #259 (113 mẫu/sampler) nhưng sampler đo headroom đĩa, KHÔNG phải ENOSPC driver — 3 checkpoint relaunch/mid/close của ENOSPC driver = 0/3 vì driver chưa từng tồn tại (phân biệt T2-274 §2 ghi rõ; ở #257 thì cả driver lẫn sampler đều vắng); (4) **Boot #259 đã chết (reboot #79, 05:07:41Z) nên không thể có thêm dữ liệu → FINAL.** Không vào set (tiền lệ #254/#257: 0/3 → NO DATA, không vào set). Giao (q)-273 cho T9-274 "tạo driver-259 khi gate CLEAR" đã bị reboot #79 vượt qua — #259 chết 05:07:41Z, trước khi đợt 274 mở; driver cho boot đã chết không còn ý nghĩa (T2-274 §6b(1) đính chính; T9-274 đồng ý).
- **ENOSPC #258 = 1/3 điểm — XÁC NHẬN nhãn UNDETERMINED (T2-274 §2).** Driver-258 chết theo #78 trước mid; điểm relaunch = 0 duy nhất. Không FINAL, không vào set (theo mẫu #255).
- **Set ENOSPC (T2-274 §2, parent quyết):** nhóm 0 hiện #249/#251/#252/#253/#256/#260 (+ điểm relaunch #258 = 0 ghi nhận ngoài set); #248 UNDETERMINED; #250/#254/#257/#259 NO DATA ngoài set; #255/#258 1/3 UNDETERMINED ngoài set.
- Driver script trong kit `hidden_files/round274-t9/`: `t9-274-driver-260.sh` (header btime ĐÚNG 1796965661 = 05:07:41Z — đã verify bằng `date -d` trước launch), `probe-once.py` (copy từ round273-t9; inotify headroom probe, cap 30.000, dùng /tmp tạm thời rồi dọn — /tmp đã wipe sau #79, probe không giữ trạng thái trong /tmp). **chmod +x ngay khi tạo** (bài học F-273-T9-1 driver-258 Permission denied — không tái phát).

## §12. Reboot — #79 (TRƯỚC đợt mở, ngoài cửa đo)

| Reboot | Thời điểm (giờ mới) | Boot chết → boot mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| #79 | 05:07:41Z | #259 → #260 | #259: 7.275 s | ~28 phút TRƯỚC khi đợt mở (05:35:51Z); /tmp WIPE #26; giết lan 273b |

- Kernel GIỮ 7.0.0-56-generic xuyên suốt #247–#260. Boot_id: #259 `efb47299-e6c6-48f7-a056-dc5761fff48d` (btime 1796958386 — kiểm trực tiếp lúc 03:15:19Z), #260 `f4abdf9b-baed-40e1-aa40-66cfa48b0f25` (btime 1796965661 — kiểm trực tiếp `/proc/stat` + `/proc/sys/kernel/random/boot_id` lúc 05:39Z; T2-274/T5-274 khớp từng số).
- **#79 THẬT/KHÔNG thuộc parent** (T01-274 chỉ BÁO CÁO sự kiện, KHÔNG phán — tiền lệ #67/#68/#70/#71/#72/#73; T01-274 §3). T9 ghi nhận: #259 sống 7.275 s rồi chết ~28 phút trước khi đợt mở; không có dữ kiện nào cho thấy #79 là giả (không có can thiệp tay nào trong khoảng được ghi nhận; lúc 05:07:41Z chỉ có các lane đợt 273 đang chạy bình thường — T10-273 đã đóng 05:00:50Z, parent đang đóng 273); ổ đĩa KHÔNG đầy (driver-260 relaunch headroom 30.000, enospc=0). **Nguyên nhân #79 CHƯA XÁC MINH ĐƯỢC** (journal volatile chỉ giữ boot hiện tại; không kit nào ghi trigger reboot).
- **Lệch đồng hồ đo được: #258→#259 ~29 s** (mẫu cuối #258 03:06:55Z đồng hồ cũ vs btime #259 03:06:26Z đồng hồ mới); **#259→#260 ~29 s suy ra từ khung pin** (mẫu cuối #259 05:07:24Z đồng hồ cũ, đuôi thật ≈ 86 s tới END 05:08:21Z — T5-274 §2c: mẫu cuối TRƯỚC giờ chết ghi sổ 17 s/21 s, khác #256/#258). Lệch dao động 7–40 s giữa các lần reboot — dùng khung off33/off40 + T9-END (btime+40 s) khi tính đuôi mù pin, không dùng btime thô.
- **Nhịp reboot gần đây:** #77→#78: 32m33s; #78→#79: 2h01m15s (#259 sống 7.275 s). Máy đang reboot ~1 lần/0,5–3,5 giờ quanh đợt 272–274.

## §13. F tự báo + đính chính của T9

### §13a. F tự báo: 1 quyết định cần parent/T10 xét (KHÔNG có F mới tự nhận ngoài mục này)

- **(1) `t9-274-full273.out` ghi trong cửa DECODE-274 (05:52:45.96Z) — T9 phán KHÔNG tính là F, parent/T10 xét; nếu parent quyết tính, T9 chấp nhận F-274-T9-1.** Bằng chứng: file birth 05:52:45.963855793Z, mtime 05:52:46.996855833Z, 2.927 B. Marker DECODE-MEASURING lên giữa poll marker-watch 05:52:41Z (CLEAR) và 05:53:01Z (PRESENT); lệnh chạy script full273 của T9 bắt đầu sau khi marker đã lên (gate-check trong cùng lệnh in "GATE BLOCKED") — **lỗi của T9: gate-check chỉ IN cảnh báo mà không chặn lệnh ghi** (chuỗi `find ... | grep -q . && echo "GATE BLOCKED" || echo "GATE CLEAR ..."` rồi chạy python vô điều kiện ở dòng sau — không có `exit 1`). Nội dung file là phân tích chỉ-đọc trên log đợt 273 (không chạm dữ kiện DECODE-274; số liệu đã được T5-274 xác nhận độc lập từng số) — nhưng file sẽ hiện trong quét DECODE-274 của P3 (birth/mtime trong S1) như một file T9 trong cửa, đúng mẫu F-271-T9-1. T9 KHÔNG xóa file (giữ nguyên làm bằng chứng; xóa sẽ giấu vết khỏi quét). **Bài học: gate-check phải `|| exit 1` thật sự — cảnh báo in ra không có tác dụng nếu lệnh sau vẫn chạy. T9-275 kiểm lại mẫu lệnh này trước mọi lần ghi.**
- **(2) Relaunch lan 274 (05:49:21Z) TRƯỚC khi DECODE-274 mở — KHÔNG phải F.** Gate CLEAR lúc relaunch; DECODE mở ~05:52:4xZ, sau relaunch 3 phút. Các daemon chỉ append log đã có sau đó (caveat 0 F, xem §9).
- **(3) Driver-260 mid/close defer trong DECODE/W1 — KHÔNG phải F.** wait_gate defer đúng thiết kế 13x/12x, chỉ ghi khi gate CLEAR (tiền lệ driver-258 defer 3x trong W1, parent phán 0 F ở (o)-273).
- **F-273-T9-1 candidate (driver-258 probe trong khe W1): KHÔNG tái phát dưới dạng mới** — parent đã quyết 0 F ở (o)-273; driver-260 defer đúng thiết kế, không ghi trong khe nhấp nháy.
- **F-273-T9-2 candidate (relaunch lan 273b trong DECODE): KHÔNG tái phát** — lan 274 relaunch trước khi DECODE-274 mở; không relaunch nào trong DECODE đợt này.
- **F-271-T9-1 (job nền ghi .out trong D1a): TÁI PHÁT DƯỚI DẠNG MỚI** — chính là mục (1) trên (full273.out trong S1 của DECODE-274). Khác 271 ở chỗ: lần này T9 ĐÃ chạy gate-check (và thấy BLOCKED) nhưng lệnh ghi không bị chặn — lỗi ở cấu trúc lệnh, không phải quên kiểm gate.
- **F-271-T9-2 (script full sai cửa sổ): KHÔNG tái phát** — `t9-274-full273.py` dùng END = 05:35:51Z (cuối cửa W273) ngay từ v1.
- **Không có lần ghi TAY nào khác của T9 trong bất kỳ cửa S1/G1/D1a hay cửa W1 nào:** mọi file T9 khác tạo trước khi marker DECODE PRESENT (~05:52:4xZ) hoặc sau GO (06:27:08Z) / sau khi W1 đóng (~06:41:44Z); daemon-append thoát quét mtime (xem §9).

### §13b. Gate-check trước khi viết LIMITS/.done/paths (bài học F-266-T9-1 + F-269-P2-1 + (o)-270 + F-274-T9-1)

- **Gate-check 05:46:41Z** (trước khi tạo kit round274-t9): CLEAR — không marker nào (find maxdepth 2 + ls trực tiếp).
- **Gate-check 05:49:21Z** (ngay trước khi relaunch lan 274 + driver-260 + watcher): CLEAR — DECODE-274 mở ~05:52:4xZ, sau đó ~3 phút.
- **Gate-check 05:50:44Z / 05:51:46Z** (trước khi kiểm tra trạng thái daemon/lan): CLEAR.
- **Gate-check 05:52:5xZ** (trước khi chạy script full273): **BLOCKED — marker DECODE-MEASURING đã PRESENT — nhưng lệnh ghi vẫn chạy** (xem §13a(1) — lỗi T9, đã tự báo).
- **Gate-check 06:28:50Z** (GO 2x CLEAR, wait-loop): CLEAR (DECODE đã GO 06:27:08Z; W1 chưa mở — mở 06:28:40Z).
- **Gate-check 06:42:44Z** (2x CLEAR sau khi W1-274 đóng ~06:41:44Z): CLEAR — DECODE đã GO, W1 đã đóng, poller T4 đã thoát 06:41:38Z.
- **Gate-check TRƯỚC KHI VIẾT LIMITS NÀY: 06:43:19Z** (kiểm ngay trước khi ghi pin .outs; marker CLEAR, W1 đã đóng, DECODE đã GO).
- `.done` tạo SAU khi LIMITS này chốt; `.done` tạo LẠI sau lần sửa LIMITS cuối cùng (nếu có) — xem §15.

### §13c. Đính chính (T9-274 tự phát hiện + T5-274/T2-274 phát hiện)

1. **T2-274 ghi "#259 sống 7.235 s" — T9 tính btime→btime = 7.275 s** (03:06:26Z → 05:07:41Z = 1796965661 − 1796958386 = 7.275 s; T5-274 §1 ghi 7.275 s — KHỚP T9). Chênh đúng 40 s — có thể T2 dùng mốc 03:07:06Z (= btime + 40 s, mốc END của pin) làm đầu khoảng. Parent/T10 xét; T9 dùng 7.275 s (chuẩn btime→btime như #258: 1.953 s).
2. **T5-274 §4b/§6d(2) ghi "b2watch chết giữa đời lần 2 liên tiếp" (dừng ghi 04:11:29Z) — KHÔNG ĐƯỢC DỮ KIỆN ỦNG HỘ** (T9-274 điều tra theo giao §4b): 56 mẫu sampler sau 04:11:29Z, 0 mẫu load1 ≥ 3,0 (max 1,71 main / 1,86 live); spike cuối 04:11:29Z khớp mẫu sampler cuối có load1 ≥ 3,0 (04:11:23Z @3,35) — watcher còn sống và phản hồi đúng tại thời điểm spike cuối. Cùng mẫu #82 (dừng ghi 22:11:06Z, load1 max 2,38 sau đó). Kết luận T9: alive-but-quiet, KHÔNG chết (xem §8a). Giới hạn bằng chứng: không có lần kiểm `ps` trực tiếp sau 03:15:39Z — ghi rõ, không khẳng định tuyệt đối.
3. **T9-273 §6 ghi "Load1 ≥3 ở 1/18 mẫu (1 mẫu load1max 3,04 @~03:0xZ)" — SAI GIỜ, T9-274 đính chính:** mẫu duy nhất load1 ≥ 3,0 trên #258 là **02:55:55Z load1 3,04** (trong cửa W1-273, lúc attempt1/attempt2; 14 poll b2watch bị chặn 02:55:24–02:55:56Z bao trùm mẫu này). T5-274 §6b(4) ghi "không xác minh lại chi tiết này" — nay T9-274 xác minh bằng awk trực tiếp trên log. Không ảnh hưởng verdict pin #258 (C1–C4 không dùng load1).
4. **T9-273 §1 ghi "Sampler v2 273: early-rate / SAMPLER273-ON thuộc P3-273" — đợt 274 parent giao sampler v2 cho T9** (brief T9-274 nhiệm vụ 4). T9-274 đã chạy watcher + tạo cờ (xem §1); P3-274 cũng chạy watcher riêng (cùng kết quả) — parent/T10 xét có cần gộp về một watcher ở 275 không.
5. **T9-273 §14 ghi "ENOSPC #259: driver-259 CHƯA tạo — T9-274 tạo script + launch khi gate CLEAR" — ĐÃ BỊ REBOOT #79 VƯỢT QUA** (#259 chết 05:07:41Z trước khi đợt 274 mở; T2-274 §6b(1) đính chính; T9-274 đồng ý — xem §11).
6. **Quy ước span CEIL-run — T5 vs T9 (không xung đột số, nhắc lại từ T9-272 §13c(5)/T9-273 §13c(6)):** T5 ghi span-end = mẫu cuối + 60 s (exclusive); T9 ghi span-end = mẫu cuối (inclusive). Run CEIL #259: T9 04:41:23Z..04:49:24Z (main) / 04:41:20Z..04:49:20Z (live); T5 ghi span tương ứng +60 s ở cuối. Độ dài run [9] KHỚP; E-247 GIỮ 24 đứng trên cùng run này.

## §14. Handoff cho T9-275

- **RAM-min 274 ĐẦY ĐỦ / B2 #84 ĐẦY ĐỦ / live #92 ĐẦY ĐỦ — CHƯA ĐÓNG BĂNG (snapshot LIVE tới 06:45Z):** RAM-min 274 LIVE = 216.560 main / 220.768 live (56/56); B2 #84 LIVE = 167 spike (toàn #260); live #92 LIVE = KHÔNG ĐẠT; birefnet 274 LIVE = 0 WOULD-FIRE, tổng FIRE GIỮ 2. **FREEZE-274 ~07:35:51Z — T10-274 freeze; T9-275 đếm FULL với cửa W274 = [05:35:51Z, 08:35:51Z)** (lưu ý bài học F-271-T9-2: END = cuối cửa, KHÔNG phải giờ FREEZE). Đầu mù W274 821 s; khe reboot #79 2.517 s; #260 n=56 tới 06:45Z (lan 274 còn chạy).
- **Pin #258: KHÔNG GHIM FINAL (T5-274 phán, T9-274 nhất trí tuyệt đối)** — parent quyết FINAL ở §14.2-274 (xem §4).
- **Pin #259: T5-275/T9-275 phán FINAL khi có đủ hồ sơ** — hồ sơ đầy đủ §5: 113 mẫu/sampler, 9 CEIL run [9], maxbal 100%, minavail 306.600/292.208, mẫu cuối 84,82% đang rơi −140.204/−93.376 kB/min, đuôi mù 57 s naive (script) / ~86 s thật (lệch đồng hồ ~29 s) / 101 s off40 live. **Đề xuất của T9-274: KHÔNG GHIM** (C2/C3/C4 ĐẠT mọi khung, biên mỏng nhất C3-live-off40 1,053× / C4-live-off40 99,24%).
- **Pin #260: T5-275/T9-275 phán FINAL khi #260 chết** (lan 274 đang chạy; driver-260 đã done — ENOSPC #260 = 0 (3/3) đã đóng, xem §11).
- **E-247: GIỮ 24 (T5-274 phán — xem §6)** — E-247 VẪN MỞ (quyết thuộc parent/T1).
- **ENOSPC #260 = 0 (3/3) ĐÃ ĐÓNG** (relaunch 0 @05:49:26Z, mid 0 @06:27:29Z, close 0 @06:41:31Z — xem §11). **ENOSPC #259 = NO DATA (0/3) FINAL** (T2-274 phán; T9 khớp). **ENOSPC #258 = 1/3 UNDETERMINED** (T2-274 xác nhận).
- **Daemon lan 274 ĐANG CHẠY trên #260** (7 daemon còn sống lúc nộp: sampler / b2watch-gated-274 / marker-watch-cũ / marker-watch-274 / autotrigger / driver-260 (đã done, thoát sau close) / watcher sampler v2 (đã xong, thoát sau khi tạo cờ)). Nếu #260 chết, relaunch lan mới (0 file nohup.out — redirect → /dev/null; autotrigger PHẢI dùng `--round-dir` tuyệt đối + `T9_AUTOTRIGGER_LIVE=1`). Lưu ý reboot #79: lan chết theo reboot thì relaunch append-only ngay cả khi marker PRESENT (chỉ append log đã có, 0 file mới — xem T9-273 §3c/§13a); file mới (script driver) CHỈ viết khi gate CLEAR; **gate-check phải `|| exit 1` thật sự (bài học F-274-T9-1 — xem §13a(1)).**
- **Lan 273b có chết giữa đời không? — KHÔNG (ĐÃ TRẢ LỜI, xem §3a).** Mẫu "chết không do reboot" KHÔNG tái phát lần thứ 6 (sampler/marker-watch). **B2watch "dừng ghi" 04:11:29Z cũng KHÔNG phải chết giữa đời** (hệ nhàn — xem §8a/§13c(2)). **T9-275 theo dõi lan 274 sát:** nếu lan 274 chết giữa đời #260, kiểm tra NGAY 4 log + journalctl/dmesg trong vòng 10 phút quanh giờ chết để bắt nguyên nhân khi còn nóng.
- **W1-274: 1 cửa lớn [06:28:40Z, ~06:41:44Z), attempts 1–3, 0 lượt hợp lệ (T4-274 phán FINAL — chưa nộp LIMITS lúc T9 nộp).** Chuỗi 0-vi-phạm W1: parent phán (272 là đợt đầu tiên CÓ cửa W1 kể từ khi chuỗi đứt — tính lại từ 1 nếu 0 vi phạm; 273: 0 vi phạm; 274: 0 vi phạm — xem §2/§10).
- **Sampler v2 275:** watcher T9-275 chạy như 274 (copy `early-rate274.py` → `early-rate275.py`, đổi 274→275; DIR round275-p3; log ở kit T9; cờ `SAMPLER275-ON` ở round275-p3). **Lưu ý 2 watcher ở 274** (T9 + P3 cùng chạy, cùng kết quả) — parent/T10 quyết có gộp về một watcher ở 275 không (xem §1).
- **Reboot #79 + WIPE #26:** #79 thuộc parent/T01-275 phán THẬT/KHÔNG; /tmp WIPE #26 đếm trực tiếp 05:51:46Z (0 file tiền-boot; birth /tmp 05:07:58.9Z = boot+17,9 s). **Lệch đồng hồ #259→#260 ~29 s** (suy ra từ khung pin; mẫu cuối #259 TRƯỚC giờ chết ghi sổ 17 s/21 s — khác #256/#258).
- **Đợt 274 ĐÃ CÓ reboot #79 trước đợt mở** — T9-275 lưu ý nhịp reboot đang nhanh (#77→#78 32m33s; #78→#79 2h01m15s).

## §15. Trạng thái nộp — BẢN NỘP SAU GO (06:27:08Z) + SAU KHI W1-274 ĐÓNG (~06:41:44Z), TRƯỚC FREEZE (~07:35:51Z)

- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND274_T9_LIMITS.md` — viết SAU GO (06:27:08Z) + SAU khi W1 đóng, gate CLEAR 06:43:19Z (xem §13b). Stat cuối cùng của file xem báo cáo nộp của T9 (parent kiểm độc lập bằng `stat`/`md5sum`).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt (xem dưới).
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round274-t9.txt` (NUL-delimited, chỉ file text — LIMITS + .done, theo mẫu 269/270/271/272/273: 2 entry).

Batch stage / Tổng batch: T9-274 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
*Kiểm cờ sau khi nộp (06:50Z, trước FREEZE): LIMITS 48557 B / md5 c45447bd505972f0758c2b9cf3a7eccc / mtime 2026-12-11T06:50:34Z (size/mtime: toàn file; md5: của nội dung trên dòng footer này — kiểm bằng: head -n -1 file | md5sum).*
