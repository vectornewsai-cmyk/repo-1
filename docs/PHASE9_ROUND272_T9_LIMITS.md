# PHASE9_ROUND272_T9_LIMITS.md — T9-272 (sampler / daemon / pin / ENOSPC / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-272)

- **Pin #252 = KĐDK (T5-272 phán FINAL; T9-272 KHỚP TUYỆT ĐỐI — 2 phương pháp độc lập + xcheck).** 91 mẫu/sampler, 32 CEIL, runs [2, 13, 11, 6], mẫu cuối 92,69% đang rơi −97.280 kB/min, đuôi mù 8.973 s; C2 0,018× / C3 0,006× / C4 bound 1.379% CEIL — FAIL mọi khung, biên ≥54× ("KĐDK cứng", không lật theo khung).
- **Pin #253 = KHÔNG GHIM (T9-272 phán; T5-272 hoãn sang T5-273 — parent quyết FINAL).** 110 mẫu/sampler, 0 CEIL, runs [], maxbal 86,06%/85,28%, mẫu cuối 79,86%/78,84% (gap ~20–21%); C2/C3/C4 ĐẠT mọi khung (C2 off40 2,57×/2,42×; C3 off40 1,533×/1,439×; C4 bound off40 92,99%/93,54% < CEIL).
- **Pin #255 = HỒ SƠ (T9-273/T5-273 phán FINAL; T9-272 đề xuất KHÔNG GHIM).** 21 mẫu/sampler, 0 CEIL, maxbal 84,05%, mẫu cuối 69,59% (gap 30,41%); C2/C3/C4 ĐẠT mọi khung (C2 off40 3,05×; C3 off40 1,991×; C4 bound off40 84,86%).
- **RAM-min 271 ĐẦY ĐỦ = 395.296 main / 378.796 live (110/110 mẫu) — KHỚP T5-272 TUYỆT ĐỐI.** KHÔNG KỶ LỤC (live 378.796 > kỷ lục 156.960). **B2 #81 ĐẦY ĐỦ = 620 spike** (+331 so với đóng băng 289). **Live #89 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 9.820** (9.710 + 110). Birefnet 271 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2.
- **RAM-min 272 LIVE (snapshot 22:22:25Z, 94/94 mẫu) = 355.496 main / 363.236 live. B2 #82 LIVE = 340 spike. Live #90 LIVE = KHÔNG ĐẠT, tổng 9.914.** Birefnet 272 LIVE 0 WOULD-FIRE. KHÔNG KỶ LỤC. Số đóng băng thuộc T10-272/T9-273 (FREEZE ~22:35:51Z).
- **ENOSPC #254 = NO DATA (0/3 điểm, FINAL — boot đã chết; T2-272 đồng thuận 4 hướng). ENOSPC #255 = 1/3 KHÔNG HOÀN THÀNH (UNDETERMINED — relaunch 0 duy nhất, driver chết theo #75 trước mid; T2-272 đồng ý, parent quyết nhãn). ENOSPC #256 = 2/3 lúc nộp (relaunch 0 @21:55:45Z + mid 0 @22:20:48Z; close_epoch 22:35:41Z — 10 s trước FREEZE, T10-272/T9-273 xác minh).**
- **Daemon lan 271 CHẾT THEO reboot #73 — mẫu "chết không do reboot" KHÔNG tái phát lần thứ 4. Lan 272 CHẾT THEO reboot #75 — KHÔNG chết giữa đời. Lan 272b ĐANG CHẠY trên #256** (5 daemon + driver-256).
- **Sampler v2 272 CHẠY** (early-rate long+a 10/18 = 55,6% > 15%; `SAMPLER272-ON` 21:23:23.032Z; chuỗi BẬT 5 → 6).
- **Gate b2watch 272: 22 poll bị chặn trong W1 (GATE-SUPPRESSED thứ 4 — lần đầu có chặn mới kể từ 266); 0 spike trong cửa W1.** Tổng suppressed toàn thời gian 103 (81 + 22).
- **Reboot #75 (#255→#256, 21:05:43Z, TRONG DECODE-272; #255 sống 1.835 s). /tmp WIPE #21 sau #74 + WIPE #22 sau #75.**
- **DECODE-272: T9 0 file ghi tay trong cửa.** Daemon-append là caveat 0 F theo tiền lệ (xem §9). Relaunch lan 272b trong D1a chỉ append vào log đã có, 0 file mới (xem §3c/§13 — parent/T10 xét).
- **W1-272: 1 cửa (mở 21:40:41Z, đóng ~21:53Z; attempts 1–3, 0 lượt hợp lệ — T4-272 phán FINAL).** B2watch chặn 22 poll trong cửa.
- **BẢN NỘP SAU GO (21:40:09Z) + SAU KHI W1 ĐÓNG (~21:53Z), TRƯỚC FREEZE (~22:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối cùng (theo mẫu T9-269 §15 + T4-269 (p)(15)).

## §1. Sampler v2 — CHẠY (early-rate 10/18 = 55,6%); (A) thuộc P3

- **Early-rate long+a (D1a, trên #256, driver restart sau #75) = long 9/12 + a 1/6 = 10/18 = 55,6% > 15%** → `SAMPLER272-ON` tạo **21:23:23Z** (P3-272 `early-rate272.log`: "EARLY-RATE long+a: 10/18 = 55,6% (nguong 15%)"; "QUYET: CHAY sampler v2 cho b/c/d (vuot 15%)"; "21:23:23 da tao co SAMPLER272-ON"; "21:23:23 watcher ket thuc"). Birth trên đĩa `SAMPLER272-ON` = 21:23:23.032277502Z, 0 B.
- **(A) 272:** thuộc P3-272 — P3-272 đã nộp LIMITS lúc T9 viết bản này; T9 không phán thay (xem P3-272 LIMITS).
- **Chuỗi BẬT đề xuất: 5 (271) → 6 (272)** — lần thứ sáu liên tiếp BẬT (266: 58,8%; 268: 88,2%; 269: 83,3%; 270: 82,4%; 271: 82,4%; 272: 55,6%). Early-rate 272 thấp nhất kể từ 266 (a chỉ 1/6) nhưng vẫn vượt ngưỡng 3,7×. Parent phán FINAL.
- **Lưu ý:** early-rate 272 tính trên driver RESTART trên #256 (long att1 21:14:39Z, a 21:23:18Z) — long att1 trên #255 (21:00:51Z, trước #75) không được dùng (driver chết theo reboot; P3 chạy lại từ đầu).

## §2. b2watch gate — 22 poll bị chặn trong W1-272 (chặn-thành-công đầu tiên kể từ 266); 0 spike trong cửa

- **Gate chạy trên lan 272/272b** (`round272-t9/b2watch-gated-272.sh`, kế thừa từ 271 — gate mọi poll bằng W1-ACTIVE tại 6 đường: `~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `round272-t4/W1-ACTIVE`, `round271-t4/W1-ACTIVE`, `round270-t4/W1-ACTIVE`, `round269-t4/W1-ACTIVE`; khi marker PRESENT thì KHÔNG ghi spike nào cả — chỉ đếm trong bộ nhớ, flush 1 dòng GATE-SUPPRESSED sau khi marker dọn).
- **W1-272: 1 cửa [21:40:41Z, ~21:53:36Z)** (xem §10). **0 spike trong cửa** (đếm độc lập bằng awk trên `b2-spikes.log`: 0 dòng `=== SPIKE` trong cửa).
- **22 poll bị chặn (GATE-SUPPRESSED thứ 4):** `first=[2026-12-10T21:45:55Z load1=3.64] last=[2026-12-10T21:46:37Z load1=3.09] count=22` — 22 lần load1 ≥ 3,0 trong lúc W1-ACTIVE present, b2watch đếm trong bộ nhớ và KHÔNG ghi spike nào (flush 1 dòng sau khi marker dọn). **Tổng suppressed toàn thời gian: 103** (81 từ 266 + 22 từ 272).
- **Nói chính xác:** đây là lần đầu tiên kể từ 266 gate có bằng chứng "chặn thành công" bằng số đếm (22 poll load1 ≥ 3,0 đã bị chặn ghi) — khác các đợt 267–271 (0 cửa hoặc 0 poll cần chặn). Tuy nhiên cửa W1-272 chỉ có 1 cửa ngắn (~13 phút) và 0 lượt attempt hợp lệ (T4 phán FINAL) — chuỗi 0-vi-phạm W1: parent phán (270 GIỮ 0 vì 0 cửa; 271 cũng 0 cửa; 272 là đợt đầu tiên CÓ cửa W1 kể từ khi chuỗi đứt — chuỗi tính lại từ 1 nếu 0 vi phạm, theo tiền lệ (p)-185/(o)-270).
- **Tự báo: 0 vi phạm b2watch trong đợt 272 (tới 22:22:25Z).** Marker W1-ACTIVE vắng ở mọi lần kiểm của T9 ngoài cửa (20:41Z, 20:44Z, 20:45Z, 20:47Z, 20:51Z, 21:54Z, 22:22Z, 22:25Z); 0 lần ghi T9 trong W1.

## §3. Daemon — lan 271 chết theo #73; lan 272 chết theo #75; lan 272b đang chạy trên #256

### §3a. Lan 271 chết THEO reboot #73 (16:33:54Z) — KHÔNG chết giữa đời

- **Bằng chứng đĩa (4 log độc lập, cùng kẹt quanh giờ reboot):** sampler main cuối 16:33:42Z (avail 1.306.548, bal 5.146.000, load1 2,20); sampler live cuối 16:33:31Z (avail 1.386.140, bal 5.080.264, load1 2,33); b2 spike cuối 16:32:29Z (load1 3,04); marker-watch cả hai lan cuối 16:34:18Z CLEAR. **#253 sống tới 16:33:54Z** — các ghi cuối kẹt trong ~47 s quanh giờ reboot (16:32:29Z–16:34:18Z), lệch đồng hồ cũ/mới ~24 s (marker 16:34:18Z đồng hồ cũ vs btime 16:33:54Z đồng hồ mới — cùng mẫu #251→#252 ≥34 s). Lan chết THEO boot, không chết trước boot.
- **Mẫu "chết không do reboot" KHÔNG TÁI PHÁT lần thứ 4** (lan 268f → lan 4 → lan 270b → lan 271 SỐNG tới khi boot chết). T5-272 §0 đồng ý ("lan 271 CHẾT THEO #73, KHÔNG chết giữa đời").
- **Watcher gen 22** (pid 23264, spawn 14:50:37Z trên #253) chết theo #73 cùng lan 271. Khoảng không-watcher 16:33:54Z → 20:49:59Z = 4h16m05s (gen 23 spawn — xem §3c).

### §3b. Lan 272 trên #255 (relaunch sau #74) — CHẾT THEO reboot #75 (21:05:43Z)

| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler / b2watch / marker-watch-cũ / marker-watch-272 / autotrigger / driver) | Mẫu main đầu (avail / balloon / load1) |
|---|---|---|---|---|
| 272 | #255 | 20:45:10–20:45:15Z | 43684 / 43685 / 43686 / 43692 / 43693 / 43691 (driver-255) | 20:45:15Z: 1.043.736 / 5.384.664 (83,56%) / 2,48 |

- **Gate-check trước relaunch:** 20:44:12Z + ngay trước launch 20:45:10Z — CLEAR (không W1-ACTIVE/DECODE-MEASURING nào ở 12 đường; S1 mở 20:52:36Z, sau relaunch ~7 phút).
- **Launch với `nohup ... >/dev/null 2>&1` — 0 file `*-nohup.out` mới** (như lan 270/270b/271). Kit `round272-t9/` lúc relaunch chỉ có file tạo TRƯỚC S1: `START-272.txt`, `b2watch-gated-272.sh`, `marker-watch-272.sh`, `t9-272-driver-255.sh`, `probe-once.py` (copy), `t9-272-pin252.py`, `t9-272-xcheck-pin252.py`, `t9-272-full271.py`, `t9-272-live272.py`.
- **Lưu ý pids:** lệnh launch echo pids 43682/43683/43686/43687/43688/43689 (pid của subshell `cd && nohup ... &`); pids trên bảng là pids thật xác minh bằng `ps` lúc 20:45:38Z (sampler 43684, b2watch 43685, marker-cũ 43686, marker-272 43692, autotrigger 43693, driver-255 43691). Cùng quirk subshell như T9-271 — dùng pids ps làm chuẩn.
- **Autotrigger LIVE** (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `.../round265-t9/autotrigger-live/round265-t9`; log live tiếp nối `autotrigger-live/round265-t9/ram-sampler.log`).
- **Chết THEO #75, không chết giữa đời:** mẫu cuối main+live 21:05:16Z (avail 2.090.276/2.138.720, bal 4.483.960 = 69,59%, load1 0,09); b2 spike cuối 21:06:11Z (load1 3,04 — đồng hồ cũ, +28 s sau btime mới); marker-watch cả hai cuối 21:05:56Z/21:05:57Z PRESENT (DECODE đang chạy). Tất cả kẹt trong ~55 s quanh btime #256 (21:05:43Z), lệch đồng hồ cũ/mới ~13–28 s. **#255 sống 1.835 s** (20:35:08Z → 21:05:43Z).
- **Driver-255 chết theo #75 TRƯỚC mid** (mid_epoch 21:10:15Z) — ENOSPC #255 = 1/3, xem §11.
- **Xác minh trực tiếp 20:45:38Z + 20:52:01Z + 21:06:51Z:** cả 6 tiến trình sống tới khi reboot giết (kiểm 21:06:51Z — sau reboot — cả 6 đều DEAD theo `/proc/<pid>`; systemd/pid 1 mới start 21:06Z).

### §3c. Lan 272b trên #256 (relaunch sau #75) — ĐANG CHẠY

- **Relaunch 21:09:27Z** (5 daemon append-only: sampler / b2watch / marker-cũ / marker-272 / autotrigger; echo pids 3075/3076/3077/3078/3082; pids thật xác minh bằng `ps` + mẫu đầu — xem dưới). **Driver-256 HOÃN** tới khi gate clear (file mới — xem §11).
- **Mẫu đầu #256: main 21:09:27Z avail 1.072.872 / bal 5.139.720 (79,75%) / load1 1,65; live 21:09:27Z avail 1.112.440 / bal 5.139.720 / load1 1,65.** Tới snapshot 22:22:25Z: 73 mẫu/sampler trên #256 (21:09:27Z–22:21:31Z main / 22:21:28Z live).
- **Khe mù liên-boot: 251 s** (mẫu cuối #255 21:05:16Z → mẫu đầu #256 21:09:27Z). **Đầu mù W272 564 s** (20:35:51Z–20:45:15Z). **Khe mù gộp trong W272 tới 22:22:25Z: 815 s** (564 + 251).
- **Relaunch TRONG D1a — 0 file mới, chỉ append (xem §13):** lúc relaunch (21:09:27Z) marker DECODE-MEASURING đang PRESENT (D1a, driver P3 chết theo #75 nhưng marker file còn trên đĩa; P3 restart driver 21:09:34Z, marker DAT lại). 5 daemon relaunch KHÔNG tạo file mới nào — chỉ append tiếp vào các log đã có (`ram-sampler.log`, `autotrigger-live/.../ram-sampler.log`, `b2-spikes.log`, `marker-watch.log` ×2), đúng các luồng append liên tục đã được caveat 0 F theo tiền lệ (n)-269/(n)-270. Lựa chọn này giữ đo lường liên tục trên #256 thay vì để mù tới GO (21:40:09Z) — T9 ghi rõ để parent/T10 xét (xem §13). **Driver-256 (file mới: script + driver-256.out + headroom-256-log.txt) KHÔNG viết trong D1a** — viết sau GO + W1 đóng, gate CLEAR 2× (21:54:36Z), launch 21:55:41Z.
- **Watcher gen 23** (pid 54439, spawn 20:49:59Z trên #255, REPLAY_DONE + poll0 exit 0, OBSERVE-ONLY) chết theo #75 cùng lan 272 (poll cuối 20:55:35Z trên #255). **Gen 24 CHƯA spawn lúc T9 nộp** (không có tiến trình replay-watch nào chạy 22:25Z; T56-272 phán — T56 đã nộp POSTBOOT_FINAL #253/#254/#255, chưa nộp LIMITS lúc 22:25Z). Khoảng không-watcher từ 21:05:43Z tới lúc gen 24 spawn (nếu có) thuộc T56-272.
- **START-272.txt** viết 20:44Z (gate CLEAR, trước S1); mục bổ sung lan 272 + driver-255 append 20:46:13Z (gate CLEAR — TRƯỚC S1 20:52:36Z). Mục lan 272b + driver-256: T9-273 ghi (START-272.txt không sửa trong D1a/W1 — mọi append sau GO đều gate-checked).

### §3d. /tmp wipe

- **WIPE #21 sau #74 — đếm TRỰC TIẾP lúc 20:41Z** (không chỉ trích tiền lệ): `find /tmp ! -newermt "2026-12-10 20:35:08 UTC"` = **0 kết quả**; birth `/tmp` = 20:35:25.791905094Z = boot+17,8 s; T01-272 + T2-272 đếm độc lập cùng kết quả (0 item tiền-boot). Tổng wipe: #19 sau #72, #20 sau #73, **#21 sau #74 (hoàn tất chuỗi)**.
- **WIPE #22 sau #75 — đếm TRỰC TIẾP lúc 21:08:51Z:** `find /tmp ! -newermt "2026-12-10 21:05:43 UTC"` = **0 kết quả**; birth `/tmp` = 21:06:00.738658036Z = boot+17,7 s; T2-272 đếm độc lập 21:08:39Z cùng kết quả. /tmp đã có file mới của các lane sau reboot (node-compile-cache, round272-p1, tone272... — đều tạo sau boot).
- **Quirk chưa giải thích được (ghi rõ, không giấu):** `ls /tmp` lúc 20:40:58Z trống (0 item) trong khi 3 socket dir (`.ICE-unix`/`.XIM-unix`/`.font-unix`) mang mtime 20:35Z trong ls 20:50Z. Kiểm lại bằng find (0 file tiền-boot) + birth /tmp + 2 lần đếm độc lập → WIPE #21 chắc chắn; ls trống lúc mở đợt có thể do tmpfs chưa populate lúc exec đầu chạy — không ảnh hưởng verdict wipe.
- T9-272 không dùng /tmp cho dữ liệu (script + output đều trong kit `round272-t9/`); không mất gì theo wipe. (T5-272 bị wipe #22 xóa nháp + script phân tích — file của T5, đã viết lại + chạy lại, số KHỚP bản trước từng số theo T5-272 §6d(6).)

## §4. Pin #252 — KĐDK (T5-272 phán FINAL; T9-272 KHỚP TUYỆT ĐỐI)

Boot `0a46ad2b`, chết 14:31:46Z theo #72 (btime ghi sổ; giờ chết thật chưa đo — lệch đồng hồ #252→#253 chưa đo trực tiếp). Script `t9-272-pin252.py` (copy nguyên `t9-271-pin251.py`, END = btime+40 s = 14:32:26Z theo tiền lệ T9-266) + xcheck `t9-272-xcheck-pin252.py` (split-based, không regex) — **KHỚP TỪNG SỐ** (xem `t9-272-pin252-death.out` + `t9-272-xcheck-pin252-death.out`); **T5-272 §2a KHỚP T9 từng số headline** (hai phương pháp độc lập + xcheck awk/grep của T5 — xem T5-272 §2a/§6b). **Lưu ý nhãn:** header script ghi "(T5-268 phan; T9 KHONG phan truoc)" là nhãn template cũ — verdict KĐDK dưới đây là phán của T5-272, T9-272 đồng ý tuyệt đối, parent quyết FINAL.

- **91 mẫu main / 91 mẫu live** (10:32:10Z–12:02:13Z main / 10:32:14Z–12:02:15Z live). **32 CEIL cả hai sampler (35,16%); runs [2, 13, 11, 6]** (main: run 2 @10:51:11–10:52:11Z; run 13 @10:56:11–11:08:11Z; run 11 @11:14:11–11:24:12Z; run 6 @11:51:13–11:56:13Z; live lệch +4 s). Maxbal 100,00% CEIL. Minavail **228.228 @11:53:13Z** main (bal CEIL, load1 0,49) / **258.608 @11:53:15Z** live (bal CEIL, load1 0,45) — cả hai trong run 6.
- Mẫu đầu 10:32:10Z bal 5.232.228 (81,20%) / avail 1.345.996 main (load1 1,62) / 10:32:14Z avail 1.431.540 live (load1 1,57). Mẫu cuối **12:02:13Z bal 5.972.556 (92,69%) / avail 739.284 main (load1 0,61)** / **12:02:15Z bal 5.972.556 / avail 734.076 live (load1 0,56)**. Cặp cuối **−97.280 kB/min (main) / −97.280 kB/min (live) — ĐANG RƠI** (12:01:13Z bal 6.069.836 → 12:02:13Z bal 5.972.556).
- **Đính chính mẫu cuối (T9-271 §12c(2) — T5-272 §6d(1) đã đính chính, T9 xác nhận):** 94,20% = mẫu 12:01:13Z (bal 6.069.836), KHÔNG phải mẫu cuối; mẫu cuối thật 12:02:13Z là 92,69% và ĐANG RƠI. Aggregate (f)-271 kế thừa lỗi này ("mẫu cuối 94,20% đang leo") — parent đính chính ở §14.2-272. Không ảnh hưởng E-247 (các ghìm đều trong W270, trước đuôi mù).
- **Đuôi mù 8.973 s** (T5-neo: 12:02:13Z → chết ghi sổ 14:31:46Z) / **9.013 s** (T9-END: btime+40 s = 14:32:26Z) — hai cách là một (naive của T9 = off40 của T5; xem §13).
- **C1:** mẫu cuối 92,69% — gap 471.268 (7,31%), ĐANG RƠI (không phải đang leo như T5-271 viết sai). Balloon đã ở CEIL 32 lần trong đời quan sát (runs tới 13 phút) — không loại trừ đã ghim lại trong đuôi mù.
- **C2: FAIL trên MỌI khung.** Repin @max-rise = **166 s** (max-rise 170.436 kB/min @10:33:10Z). T9-naive (9.013 s): **0,018×**. T5-naive (8.973 s): 0,0185×. Off40 bảo thủ nhất: 0,018×. Balloon chỉ cần 166 s để ghim lại — đuôi mù dài gấp ~54×.
- **C3: FAIL trên MỌI khung.** Burst-need trên T9-naive: 52,3 kB/s = **0,006×** BURST_MAX (9.200 kB/s). Mọi khung đều ~0,006×.
- **C4: FAIL trên MỌI khung.** Bound = bal cuối + 9.200 × đuôi: T9-naive ~88.892.156 (1.379% CEIL); T5-naive 88.524.156 (1.374% CEIL) — vượt CEIL hơn 13×.
- **Kết luận: KĐDK ("cứng").** Khác #243/#249 (KĐDK lật theo khung): #252 FAIL mọi khung với biên lớn (C2 0,018×, C3 0,006×, C4 1.379%) — balloon chắc chắn CÓ THỂ đã ghim lại trong 8.973 s mù, nhưng cũng có thể đã ở thấp; không dữ kiện nào phân biệt hai khả năng (T5-272 §2a). Trạng thái lúc chết không thể biết.
- **E-247:** GIỮ 23 (T5-272: 0 ghìm mới trên #253/#254; #252 đã +2 → 23 ở (f)-271). E-247 VẪN MỞ (quyết thuộc parent/T1).

## §5. Pin #253 — KHÔNG GHIM (T9-272 phán; T5-272 hoãn sang T5-273; parent quyết FINAL)

Boot `ce8080be`, chết 16:33:54Z theo #73. Script + xcheck như §4 (END = btime #254 + 40 s = 16:34:34Z, tiền lệ T9-266) — **KHỚP TỪNG SỐ** (xem `t9-272-pin253-death.out` + `t9-272-xcheck-pin253-death.out`); **T5-272 xcheck.txt KHỚP T9 từng số headline** (#253 main n=110, live n=110, CEIL 0/0, maxbal main 5.545.252 — xem §13). **Lưu ý:** T5-272 §2 hoãn hồ sơ #253 cho T5-273 (không phán trong đợt này); verdict KHÔNG GHIM dưới đây là phán của T9-272 độc lập — parent quyết FINAL ở §14.2-272 (T5-273/T9-273 có thể xác nhận lại).

- **110 mẫu main / 110 mẫu live** (14:44:29Z–16:33:42Z main / 14:44:30Z–16:33:31Z live). **0 CEIL cả hai sampler (0%); runs []; run dài nhất 0.** Mẫu đầu 78,06% @14:44:29Z (bal 5.029.752, avail 1.479.996 main / 1.485.932 live, load1 3,71). Mẫu cuối **79,86% @16:33:42Z** (bal 5.146.000, gap 1.297.824 = 20,14%, avail 1.306.548, load1 2,20) / **78,84% @16:33:31Z** (bal 5.080.264, gap 1.363.560 = 21,16%, avail 1.386.140, load1 2,33).
- Maxbal 86,06% @15:28:33Z (main) / 85,28% @15:28:30Z (live) — KHỚP (f)-271. Minavail 395.296 @15:21:33Z (bal 5.070.524 = 78,69%) / live 378.796 @15:10:30Z (bal 4.537.924 = 70,42%). Max-rise 328.796 kB/min @16:15:41Z main / @16:15:31Z live; maxfall không in (xem T5-272). Cặp cuối **+200.920 kB/min (main) / +135.184 kB/min (live) — ĐANG LEO** (16:32:42Z bal 4.945.080 → 16:33:42Z bal 5.146.000 main). Load1 ≥3 ở 50/110 mẫu main / 52/110 live; load1max 13,53/13,84.
- **Khung đuôi — lệch đồng hồ ~24 s, KHÔNG dùng btime thô:** btime ghi sổ #254 (16:33:54Z) vs marker-watch cuối #253 16:34:18Z đồng hồ cũ — T9 dùng END = btime + 40 s = 16:34:34Z (tiền lệ T9-266): naive 52 s main / 63 s live; off33 85/96 s; off40 92/103 s.
- **C1:** mẫu cuối 79,86%/78,84% — **XA CEIL (gap ~20–21%)**, khác hẳn #241 (96,58%) / #243 (96,96%) / #249 (96,45%). Balloon chưa bao giờ tới CEIL trên #253 (maxbal 86,06%).
- **C2: ĐẠT (không thể ghim lại) trên MỌI khung.** Repin @max-rise = **237 s (main) / 249 s (live)**. T9-naive (52/63 s): **4,55× / 3,95×**. T9-off40 (92/103 s, bảo thủ nhất): **2,57× / 2,42×** — vẫn ĐẠT hơn 2×. Repin @last-pair = 388 s / 605 s (naive 7,45× / 9,61×; off40 4,21× / 5,88×). Không có khung nào lật.
- **C3: ĐẠT trên MỌI khung.** Burst-need trên T9-naive: 24.958,2 kB/s (main) / 21.643,8 kB/s (live) = **2,713× / 2,353×** BURST_MAX (9.200 kB/s). Trên T9-off40 (bảo thủ nhất): 14.106,8 / 13.238,4 kB/s = **1,533× / 1,439×** — vẫn ĐẠT (biên mỏng nhất 1,439×, vẫn xa 1).
- **C4: ĐẠT trên MỌI khung.** Bound = bal cuối + 9.200 × đuôi: T9-naive 5.624.400 (87,28%) / 5.659.864 (87,83%); T9-off40 (bảo thủ nhất) 5.992.400 (92,99%) / 6.027.864 (93,54%) — **xa CEIL 6–13%**.
- **Kết luận: KHÔNG GHIM.** Balloon chưa bao giờ tới CEIL trên #253 (maxbal 86,06%), mẫu cuối xa CEIL ~20%, và không thể ghim lại trong đuôi mù trên bất kỳ khung vật lý nào (C2/C3/C4 đều ĐẠT, biên ≥1,4× ngay cả ở khung bảo thủ nhất). **Điểm quyết cho parent (§14.2-272):** chấp nhận KHÔNG GHIM — biên mỏng hơn #251 (C3 off40 1,533× so với 3,504×) nhưng không có khung nào lật.

## §6. Pin #255 — HỒ SƠ (T5-273/T9-273 phán FINAL; T9-272 đề xuất KHÔNG GHIM)

Boot `a8df2a27`, chết 21:05:43Z theo #75 (sống 1.835 s — ngắn nhất kể từ #251). Script + xcheck như §4 (END = btime #256 + 40 s = 21:06:23Z) — **CHẠY RA STDOUT, KHÔNG GHI FILE** (lúc chạy 21:10:31Z marker DECODE đang PRESENT — bài học F-271-T9-1: không ghi file trong cửa; output xem báo cáo nộp của T9, file .out sẽ do T9-273 tạo lại khi phán FINAL). Script + xcheck KHỚP TỪNG SỐ.

- **21 mẫu main / 21 mẫu live** (20:45:15Z–21:05:16Z main / 20:45:16Z–21:05:16Z live). **0 CEIL cả hai sampler (0%); runs []; run dài nhất 0.** Mẫu đầu 83,56% @20:45:15Z (bal 5.384.664, avail 1.043.736 main / 1.056.136 live, load1 2,48). Mẫu cuối **69,59% @21:05:16Z** (bal 4.483.960, gap 1.959.864 = 30,41%, avail 2.090.276 main / 2.138.720 live, load1 0,09).
- Maxbal 84,05% @20:46:15Z/20:46:16Z. Minavail 704.520 @20:48:16Z main (bal 4.952.684 = 76,86%) / 704.212 live. Max-rise 359.892 kB/min @21:01:16Z main / 358.408 live; cặp cuối **+249.632 kB/min (main) / +262.944 kB/min (live) — ĐANG LEO** (từ đáy 21:04:16Z bal 4.234.328). Load1 ≥3 ở 10/21 mẫu; load1max 8,27.
- **Khung đuôi — lệch đồng hồ ~13–28 s:** marker-watch cuối 21:05:56Z đồng hồ cũ vs btime #256 21:05:43Z đồng hồ mới (~13 s); b2 spike cuối 21:06:11Z đồng hồ cũ (+28 s). END = btime + 40 s = 21:06:23Z: naive 67 s; off33 100 s; off40 107 s.
- **C1:** mẫu cuối 69,59% — **XA CEIL (gap 30,41%)**. Balloon chưa bao giờ tới CEIL trên #255 (maxbal 84,05%).
- **C2: ĐẠT trên MỌI khung.** Repin @max-rise = **327 s (main) / 328 s (live)**. Naive (67 s): **4,88× / 4,90×**. Off40 (107 s, bảo thủ nhất): **3,05× / 3,07×**. Repin @last-pair = 471 s / 447 s (naive 7,03× / 6,67×; off40 4,40× / 4,18×).
- **C3: ĐẠT trên MỌI khung.** Burst-need naive: 29.251,7 kB/s = **3,180×** BURST_MAX. Off40: 18.316,5 kB/s = **1,991×**.
- **C4: ĐẠT trên MỌI khung.** Bound naive 5.100.360 (79,15%); off40 5.468.360 (84,86%) — xa CEIL 15–21%.
- **Đề xuất (không phải verdict FINAL): KHÔNG GHIM.** Mọi khung đều ĐẠT, biên ≥1,9×. **FINAL thuộc T5-273/T9-273** (tiền lệ: pin phán ở đợt sau khi boot chết — #251 phán ở 271, #252 phán ở 272).

## §7. RAM-min — 271 ĐẦY ĐỦ (T9 KHỚP T5 TUYỆT ĐỐI) + 272 LIVE

### §7a. RAM-min 271 ĐẦY ĐỦ = 395.296 main / 378.796 live (110/110 mẫu) — KHÔNG KỶ LỤC

- **Main: min 395.296 kB @15:21:33Z** (bal 5.070.524 = 78,69%, load1 3,61, #253) — **KHÔNG ĐỔI so với đóng băng** (min đã có trong snapshot 15:34:51Z; 59 mẫu sau snapshot không phá min — T5-272: post-frozen min 504.064). **Live: min 378.796 kB @15:10:30Z** (bal 4.537.924 = 70,42%, load1 2,42) — **KHÔNG ĐỔI** (T5-272: post-frozen min 413.596).
- Chi tiết (từ `t9-272-full271.out`, END = 17:35:51Z cuối cửa W271 — KHÔNG phải giờ FREEZE, bài học F-271-T9-2): main n=110 (14:44:29Z–16:33:42Z), maxavail 3.109.988 @16:14:41Z (49,43% GUARD), maxbal 5.545.252 (86,06%), mean 1.398.634,4, gateA 79/110, <512k 2, <300k 0, CEIL 0, bal≥6M 0, load1max 13,53, maxgap 61 s. Live n=110 (14:44:30Z–16:33:31Z), maxavail 3.090.584 @16:14:31Z (49,12% GUARD), maxbal 5.495.156 (85,28%), mean 1.395.106,8, gateA 75/110, <512k 5, <300k 0, CEIL 0, load1max 13,84, maxgap 61 s.
- <512k bands (main): [1, 1]. (Live): [1, 1, 1, 1, 1].
- Theo boot (main): chỉ #253 (n=110/110). (Live tương tự.)
- **PHÁN KỶ LỤC: KHÔNG KỶ LỤC** (quy tắc parent (f)-266/(f)-268: kỷ lục đứng chỉ định nghĩa trên live 156.960 kB; RAM-min live đầy đủ 271 = 378.796 kB, cao hơn kỷ lục live tới 221.836 kB). Main 395.296 kB cũng không phải main thấp nhất từng quan sát (145.280 kB đợt 266 thấp hơn 250.016 kB). T5-272 §4a đồng ý KHÔNG KỶ LỤC; hai phương pháp độc lập KHỚP từng số (xem T5-272 §4a/§6b + §13).
- **Khoảng mù trong W271 (ghi rõ — RAM-min 271 là "đầy đủ" trên mẫu quan sát được):** đầu mù 518 s main / 519 s live (14:35:51Z–14:44:29Z/14:44:30Z); đuôi mù 3.729 s main / 3.740 s live (16:33:42Z/16:33:31Z → 17:35:51Z — không sampler nào trên #254). Tổng mù ~4.247 s / ~4.259 s trên 10.800 s (~39,3–39,4%). Min chỉ tính trên mẫu quan sát được (T5-272 §4a).
- **Lần này T9 đếm đúng cửa sổ ngay từ v1** (khác F-271-T9-2 — T5-272 §6b(3) ghi nhận): `t9-272-full271.py` dùng END = 17:35:51Z (cuối cửa W271) ngay từ đầu.

### §7b. RAM-min 272 LIVE (snapshot 22:22:25Z, 94/94 mẫu — CHƯA đóng băng) = 355.496 main / 363.236 live

- **Main: min 355.496 kB @21:25:28Z** (bal 5.148.288 = 79,89%, load1 0,25, #256); maxavail 4.128.456 @21:54:29Z (65,62% GUARD); maxbal 5.416.088 (84,05% — của #255); mean 1.799.722,2; gateA 75/94; <512k 1 (band [1]); <300k 0; CEIL 0; bal≥6M 0; load1max 12,01; maxgap 251 s (khe reboot #75). **Live: min 363.236 kB @21:25:28Z** (bal 5.148.288, load1 0,25); maxavail 4.101.596 @21:54:28Z (65,19% GUARD); maxbal 5.416.088 (84,05%); mean 1.815.197,1; gateA 76/94; <512k 2 (bands [1, 1]); <300k 0; CEIL 0; load1max 11,75; maxgap 251 s.
- Theo boot: #255 n=21/21 (min 704.520 @20:48:16Z / 704.212 live; maxavail 3.257.168 / 3.360.136); #256 n=73/73 (min 355.496 / 363.236 @21:25:28Z; maxavail 4.128.456 / 4.101.596). **PHÁN KỶ LỤC (live): KHÔNG KỶ LỤC** (live 363.236 > kỷ lục 156.960; main 355.496 > main thấp nhất 145.280 đợt 266).
- Maxavail 65,62% GUARD là cao nhất kể từ đợt 270 (49,43%) — vẫn 0 lần chạm GUARD (xem §8). Số ĐÓNG BĂNG (FREEZE ~22:35:51Z) thuộc T10-272/T9-273.

## §8. B2 / live / birefnet — 271 ĐẦY ĐỦ + 272 LIVE

### §8a. B2 #81 ĐẦY ĐỦ = 620 spike (+331 so với đóng băng)

- Tổng 620 spike trong W271 [14:35:51Z, 17:35:51Z); đầu 14:44:29Z, cuối 16:32:29Z; load1max 15,67. Theo boot: #253 620. Theo giờ: 14: 124, 15: 337, 16: 159. Top comm (12 mục, tổng 620 ✓): chrome 321, MainThread 78, hatch 61, WebKitWebProces 52, python3 49, ffmpeg 42, find 6, ffprobe 4, privsep-test-fu 4, pgrep 1, npm 1, Xvfb 1. ps-still-top: 0.
- **Theo cửa DECODE-271 (spike, từ full271 — cửa poll-based T9-271 §8):** S1 10 (load1max 4,45; chrome 7, hatch 3), G1 0, D1a 209 (load1max 10,05; chrome 174, hatch 34, MainThread 1). **Tổng trong cửa = 219; ngoài cửa = 401.**
- **CAVEAT:** 620 là số quan sát được. B2 #81 có khe mù: đầu mù #253 518 s + đuôi mù #254 3.729 s (b2watch chết ~16:33:54Z cùng lan 271 theo #73; spike trên #254 sau 16:33:54Z (nếu có) KHÔNG được ghi). T9 không cộng bù. T5-272 §4b đồng ý 620.
- **Đính chính T5-272 xcheck §E (xem §13):** xcheck của T5 ghi "B2 blocks in W271: 0" — SAI (T5-272 LIMITS §4b tự ghi 620; T9 đếm 620 bằng 2 phương pháp độc lập + awk xác nhận 620, trong đó 289 ≤15:34:51Z khớp snapshot T9-271).

### §8b. B2 #82 LIVE (272) = 340 spike (snapshot 22:22:25Z)

- Tổng 340 spike trong W272 tới 22:22:25Z; đầu 20:46:50Z, cuối 22:11:06Z; load1max 12,81. Theo boot: #255 120, #256 220. Theo giờ: 20: 118, 21: 130, 22: 92. Top comm (7 mục, tổng 340 ✓): chrome 207, MainThread 33, grep 30, WebKitWebProces 28, python3 18, ffmpeg 14, hatch 10. ps-still-top: 0.
- Theo cửa DECODE-272 (spike, cửa poll-based §9): S1 0, G1 4, D1a 163. **Tổng trong cửa = 167; ngoài cửa = 173.**
- Theo cửa W1-272: 0 spike (xem §2/§10).

### §8c. Live #89 ĐẦY ĐỦ = KHÔNG ĐẠT (tổng 9.820); Live #90 LIVE = KHÔNG ĐẠT (tổng 9.914)

- **Live #89 ĐẦY ĐỦ:** 110 mẫu live trong W271, max avail **3.090.584 kB @16:14:31Z (#253) = 49,12% GUARD**; **0 lần chạm GUARD** → **KHÔNG ĐẠT** theo tiêu chí 2-liên-tiếp parent (f)-252 quyết. **Tổng live = 9.820** (9.710 + 110 mẫu live trong W271 = 9.820 ✓ — cộng từ mốc FULL #88 9.710, không cộng từ tổng đóng băng 9.761; T5-272 §5/§6b đồng ý; kiểm bằng 2 cách: 9.710+110 = 9.820 và 9.761 đóng băng + 59 mẫu sau snapshot = 9.820 ✓ — hai đường cộng KHỚP nhau).
- **Đính chính tổng đóng băng (T5-272 §5, T9 xác nhận):** (f)-271 ghi tổng đóng băng live #89 = 9.701 (9.650 + 51) — SAI. Tổng đóng băng đúng = **9.761** (9.710 + 51 — dùng mốc FULL #88, không dùng mốc đóng băng 9.650). Parent đính chính ở §14.2-272.
- **Live #90 LIVE (272, snapshot 22:22:25Z): KHÔNG ĐẠT, tổng 9.914** (9.820 + 94 mẫu live trong W272; maxavail 4.101.596 kB @21:54:28Z = 65,19% GUARD, 0 lần chạm GUARD). **Birefnet 272 LIVE: 0 WOULD-FIRE** (94 mẫu live, consec≥1 = 0, max-consec 0); **tổng FIRE GIỮ 2.**
- **Birefnet:** 271 ĐẦY ĐỦ 0 WOULD-FIRE (110 mẫu live, consec≥1 = 0, max-consec 0); 272 LIVE 0 WOULD-FIRE (94 mẫu). **Tổng FIRE GIỮ 2.**

## §9. DECODE-272 — cửa poll-based (P3 chưa công bố windows file); T9 0 file trong cửa

- **Cửa (marker-watch-272.log 20 s + driver-272.log — P3-272 chưa công bố `decode-272-windows.txt` lúc T9 nộp):** **S1 [20:52:36Z, 20:55:36Z)** (PRESENT đầu 20:52:36Z sau CLEAR 20:52:16Z; PRESENT liên tục tới 20:55:16Z); **G1 [20:55:36Z, 20:55:56Z)** (đúng 1 poll CLEAR 20:55:36Z — khe ~20–40 s); **D1a [20:55:56Z, 21:40:09Z)** (driver DAT marker 20:55:50Z; GO 21:40:09Z — driver-272 log: "21:40:09 MARKER DECODE-MEASURING GO (driver-272 ket thuc binh thuong)" + dòng trap cùng giờ; marker-watch CLEAR 21:40:29Z). Driver long/a/b/c/d 5/5 OK att1 trên #256 (long 21:14:39Z, a 21:23:18Z, b 21:28:57Z, c 21:35:20Z, d 21:40:09Z — xem driver-272.log). Trên #255, long att1 đã xong 21:00:51Z trước #75; P3 chạy lại từ đầu trên #256.
- **D1a ôm reboot #75:** driver chết 21:05:43Z theo #75 (long att1 trên #255 đã xong); P3 restart driver 21:09:34Z trên #256 (marker DAT lại 21:09:34Z) và chạy lại long/a/b/c/d từ đầu. Marker file tồn tại xuyên reboot (file trên đĩa, chỉ /tmp wipe) — D1a không bị ngắt về mặt marker, chỉ ngắt về mặt tiến trình driver (khe driver-chết 21:05:43Z–21:09:34Z = 231 s, không có đo nào chạy).
- **Quét chính thức của P3 + windows file CHƯA CÓ lúc T9 nộp** (không có `decode-272-windows.txt` / `decode-scan272-out.txt` trên đĩa lúc 22:25Z) — số F do P3/T10 phán từ file quét đó. T9 tự báo trước 0 file dưới đây để T10 đối chiếu.
- **T9: 0 file ghi tay trong cửa.** Mọi file T9 tạo/sửa đều TRƯỚC S1 mở 20:52:36Z (kit + script 20:44–20:48Z; live272.py 20:51:29Z — TRƯỚC S1 đúng 67 s) hoặc SAU GO (21:40:09Z) + SAU khi W1 đóng (~21:53Z): driver-256 script 21:54Z, launch 21:55:41Z, snapshot live272 22:22:25Z, LIMITS này (gate CLEAR — xem §13).
- **Relaunch lan 272b trong D1a (21:09:27Z) — 0 file mới, chỉ append (xem §3c/§13):** 5 daemon append tiếp vào các log đã có; không tạo file kit mới nào trong cửa. Daemon-append là caveat 0 F theo tiền lệ.
- **Daemon-append trong cửa (caveat, 0 F):** `round265-t9/b2-spikes.log` (spike ghi liên tục trong D1a — b2watch chỉ gate bởi W1, không gate bởi DECODE), `ram-sampler.log` / `autotrigger-live/.../ram-sampler.log` / `marker-watch.log` (cả hai lan) ghi liên tục qua các cửa. Mtime của các log này tại lúc P3 quét sẽ quyết định chúng có xuất hiện trong quét không — **caveat đứng theo bài học (7)-264 + (n)-269/(n)-270: log daemon liên tục thoát quét mtime, KHÔNG cộng F** (tiền lệ: `b2-spikes.log` caveat 0 F ở (n)-270; `replay-watch-269.log` caveat 0 F ở (n)-269). T9 ghi rõ để T10/parent áp caveat — không tự báo F cho daemon-append.
- **Pin #255 chạy ra STDOUT trong D1a (21:10:31Z) — KHÔNG ghi file** (đúng bài học F-271-T9-1: job phân tích trong cửa chỉ đọc + in stdout, không ghi .out; file .out do T9-273 tạo lại khi phán FINAL).

## §10. W1-272 — 1 cửa [21:40:41Z, ~21:53:36Z); attempts 1–3, 0 lượt hợp lệ (T4 phán FINAL)

- **W1-272: 1 cửa.** Mở 21:40:41Z ("CUA YEN MO poll #75 21:40:41Z — gate0 T4-check-only + gateA du (RAM=1911MB) — CHAY attempt1 NGAY"; marker W1-ACTIVE set 21:40:41.70Z ở 3 đường: repo-1, hidden_files root, round272-t4). Đóng ~21:53:36Z (marker-watch CLEAR xác nhận 21:54:29Z/21:54:36Z — 2 lần, cách 60 s). T4 poller resume trên #256 21:07:29Z sau #75 (poll-wait-t4-272 restart; deadline 23:00:00Z, ngân sách 3 attempt).
- **Attempts 1–3, 0 lượt hợp lệ:** attempt3 `20/20 + LOP B DAT 5/5 NHUNG tickCost median=70.0ms >60 (cong F-146-T4-1) — luot KHONG hop le, KHONG dung verdict`; `attempt3 khong hop le — DA HET 3 ATTEMPT/DT, khong co luot hop le — thoat poller`. Chi tiết attempts thuộc T4-272 LIMITS (chưa nộp lúc T9 nộp); T9 chỉ ghi nhận quan sát.
- **Marker nhấp nháy giữa các attempt (ghi rõ):** waiter của T9 thấy marker vắng ở lần kiểm ~21:44:36Z rồi PRESENT lại 21:45:36Z — marker được dọn + đặt lại giữa các attempt. Số cửa W1 theo định nghĩa của T4 (1 phiên hay 3 cửa con) thuộc T4 phán FINAL; T9 đếm theo marker: 1 cửa lớn [21:40:41Z, ~21:53:36Z) với 1 lần vắng ~60 s ở giữa.
- **B2watch trong cửa W1:** 0 spike ghi (xem §2); 22 poll bị chặn (GATE-SUPPRESSED thứ 4). **T9 xác nhận độc lập:** 0 spike b2watch trong cửa W1; marker W1-ACTIVE vắng ở mọi lần kiểm của T9 ngoài cửa; 0 lần ghi T9 trong W1.
- **FINAL: 1 cửa W1, 0 lượt hợp lệ.** Các cửa W1 (nếu mở sau 22:22:25Z, trước deadline T4 23:00:00Z) thuộc T4 phán FINAL; T9-273 không cần cập nhật W1-272 nữa (trừ khi T10 yêu cầu).

## §11. ENOSPC / driver

- **ENOSPC #253 = 0 (3/3 điểm — parent (e)-271 đã quyết; T2-272 xác nhận lại từ `driver-253.out` + `headroom-253-log.txt`).** Driver-253 (T9-271): relaunch 0 @14:44:33Z, mid 0 @15:32:38Z (DEFERRED 23×), close 0 @15:33:01Z; headroom 30.000, ceiling 64.256.
- **ENOSPC #254 = NO DATA (0/3 điểm, FINAL — boot đã chết).** Bằng chứng 4 hướng: (1) 0 mẫu sampler trên #254 (cả hai log — T5-272 xcheck §D xác nhận #254 main n=0 live n=0); (2) 0 spike b2 trên #254 (T5-272 §0); (3) không driver nào chạy trên #254 (không có `t9-*-driver-254.sh` / `driver-254.out` / `headroom-254-log.txt` nào — các file `*driver-254*` tìm được đều là của ROUND 254, không phải boot #254); (4) T01-272: sau 17:00Z (poller T4 thoát) tới 20:35:08Z không có lane nào chạy trên #254. T2-272 §3 đồng thuận (tiền lệ #250: 0/3 → NO DATA, không vào set). Cùng loại với #242/#247/#250.
- **ENOSPC #255 = 1/3 điểm — KHÔNG HOÀN THÀNH (UNDETERMINED).** Driver-255 (T9-272, pid 43691, khởi 20:45:15Z, gate CLEAR): relaunch 0 @20:45:17Z (headroom 30.000, ceiling 64.256; enospc=0/inotify=0/failed=0); mid_epoch 1796937015 (~21:10:15Z), close_epoch 1796937915 (~21:25:15Z) — **driver BỊ KILL bởi reboot #75 (21:05:43Z) TRƯỚC mid**; mid/close không bao giờ chạy trên #255; boot #255 đã chết nên không thể đủ 3/3. T2-272 §3 đồng ý (không FINAL, không vào set; parent quyết nhãn NO DATA hay INCOMPLETE). T9 ghi nhãn **UNDETERMINED (1/3)** — cùng loại với #248 (1/3 điểm, relaunch 0 duy nhất). Điểm relaunch = 0 được ghi nhận ngoài set.
- **ENOSPC #256 = 2/3 điểm lúc nộp (relaunch 0 + mid 0; close chờ xác minh).** Driver-256 (pid 32227, khởi 21:55:41Z, gate CLEAR 2×): relaunch 0 @21:55:45Z (headroom 30.000, ceiling 64.256); mid 0 @22:20:48Z (mid_epoch 1796931241 = 22:20:41Z, probe chạy sau 7 s do vòng sleep 20 s); close_epoch 1796932141 = **22:35:41Z** (10 s TRƯỚC FREEZE ~22:35:51Z — T10-272/T9-273 xác minh từ `driver-256.out`; nếu close = 0 thì ENOSPC #256 = 0 (3/3), phán ở đợt sau). Driver-256 dùng deadline TƯƠNG ĐỐI start+1500s/+2400s như driver-251/252/253/255; gate-check trước mỗi probe — mid/close defer đúng thiết kế khi DECODE/W1 present (không defer lần nào tới lúc nộp).
- **ENOSPC #248 = UNDETERMINED (1/3 điểm, relaunch 0 duy nhất); ENOSPC #249/#251/#252/#253 = 0 (3/3).** Set ENOSPC (T2-272 §6 đề xuất, parent quyết): nhóm 0 hiện #249/#251/#252/#253 (+ điểm relaunch #255 = 0 ghi nhận ngoài set); #248 UNDETERMINED; #250/#254 NO DATA ngoài set; #255 1/3 ngoài set; #256 chờ close.
- Driver script trong kit `hidden_files/round272-t9/`: `t9-272-driver-255.sh` (header btime ĐÚNG 1796934908 = 20:35:08Z — đã verify bằng `date -d`), `t9-272-driver-256.sh` (header btime ĐÚNG 1796936743 = 21:05:43Z — đã verify bằng `date -d`), `probe-once.py` (copy từ round271-t9; inotify headroom probe, cap 30.000, dùng /tmp tạm thời rồi dọn — /tmp đã wipe sau #74/#75, probe không giữ trạng thái trong /tmp).

## §12. Reboot — #74 (trước đợt mở) + #75 (GIỮA đợt, trong DECODE)

| Reboot | Thời điểm (giờ mới) | Boot chết → boot mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| #74 | 20:35:08Z | #254 → #255 | #254: 14.474 s | ~43 giây TRƯỚC khi đợt mở (20:35:51Z); /tmp WIPE #21 |
| #75 | 21:05:43Z | #255 → #256 | #255: 1.835 s | GIỮA đợt 272, TRONG DECODE-272 (D1a); giết lan 272 + driver P3-272 + poller T4 i1; /tmp WIPE #22 |

- Kernel GIỮ 7.0.0-56-generic xuyên suốt #247–#256. Boot_id: #254 `563108a1-e929-4e3e-a4d8-e218566caf9d` (btime 1796920434 — T01-272/T2-272 kiểm trực tiếp), #255 `a8df2a27-3538-45aa-bc52-d8f29e7a55f3` (btime 1796934908 — kiểm trực tiếp `/proc/stat` + `/proc/sys/kernel/random/boot_id` lúc 20:40Z; T01-272/T2-272/T5-272/T7-272 khớp từng số), #256 `bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad` (btime 1796936743 — kiểm trực tiếp lúc 21:08:51Z; T2-272/T5-272 khớp từng số).
- **#74/#75 THẬT/KHÔNG thuộc parent** (T01-272 chỉ BÁO CÁO sự kiện, KHÔNG phán — tiền lệ #67/#68/#70/#71/#72/#73; T01-272 §2/§3). T9 ghi nhận: #254 sống 14.474 s rồi chết 43 giây trước khi đợt mở; #255 sống 1.835 s rồi chết giữa DECODE-272; không có dữ kiện nào cho thấy #74/#75 là giả (không có can thiệp tay nào trong các khoảng được ghi nhận; không có lane nào chạy lúc 20:35:08Z — đợt 271 đã đóng, đợt 272 chưa mở; lúc 21:05:43Z chỉ có các lane đợt 272 đang chạy bình thường); ổ đĩa KHÔNG đầy (driver-255 relaunch headroom 30.000, enospc=0; driver-256 relaunch headroom 30.000, enospc=0). **Nguyên nhân #74/#75 CHƯA XÁC MINH ĐƯỢC** (journal volatile chỉ giữ boot hiện tại; không kit nào ghi trigger reboot).
- **Lệch đồng hồ đo được: #253→#254 ~24 s** (marker-watch cuối #253 16:34:18Z đồng hồ cũ vs btime #254 16:33:54Z đồng hồ mới; b2 spike cuối #253 16:32:29Z); **#255→#256 ~13–28 s** (marker-watch cuối #255 21:05:56Z đồng hồ cũ vs btime #256 21:05:43Z đồng hồ mới ~13 s; b2 spike cuối #255 21:06:11Z đồng hồ cũ +28 s). **#251→#252 ≥34 s** (T9-271 đã đo). Lệch dao động 13–40 s giữa các lần reboot — dùng khung off33/off40 + T9-END (btime+40 s) khi tính đuôi mù pin, không dùng btime thô.
- **Máy đang reboot ~1 lần/2–4 giờ quanh đợt 270–272** (#73→#74 cách nhau 4h01m14s; #74→#75 cách nhau 30m35s — NHANH NHẤT kể từ đợt 269); nhịp #74→#75 ngắn bất thường (boot #255 chỉ sống 1.835 s).

## §13. F tự báo + đính chính của T9

### §13a. F tự báo: KHÔNG CÓ F MỚI trong đợt 272 (1 quyết định cần parent/T10 xét — xem dưới)

- **Relaunch lan 272b trong D1a (21:09:27Z) — KHÔNG tính là F (T9 phán), parent/T10 xét:** 5 daemon relaunch trong lúc marker DECODE PRESENT — nhưng CHỈ append tiếp vào các log đã có (`ram-sampler.log`, `autotrigger-live/.../ram-sampler.log`, `b2-spikes.log`, `marker-watch.log` ×2), **0 file mới** được tạo; các luồng append này đã chạy liên tục trong D1a từ trước reboot và được caveat 0 F theo tiền lệ (n)-269/(n)-270. Lựa chọn thay thế (để lane chết tới GO 21:40:09Z) sẽ tạo thêm 31 phút mù trên #256 và mất khả năng phân biệt "lan chết theo reboot" với "lan chết giữa đời". **Driver-256 (file mới) KHÔNG viết trong D1a** — viết sau GO + W1 đóng, gate CLEAR 2×. Nếu parent/T10 quyết relaunch này tính F, T9 chấp nhận và ghi F-272-T9-1.
- **F-271-T9-1 (job nền ghi .out trong D1a): KHÔNG tái phát** — pin #255 chạy ra STDOUT (21:10:31Z), không ghi file; không đặt job nền ghi file mù nào trong đợt này (các waiter nền chỉ đọc + in stdout).
- **F-271-T9-2 (script full sai cửa sổ): KHÔNG tái phát** — `t9-272-full271.py` dùng END = 17:35:51Z (cuối cửa W271) ngay từ v1 (T5-272 §6b(3) ghi nhận).
- **F-269-T9-1/2/3: KHÔNG tái phát** (không tạo script driver trong cửa — driver-255 viết 20:44Z trước S1, driver-256 viết 21:54Z sau GO+W1; không sửa `START-272.txt` trong cửa).
- **Không có lần ghi TAY nào khác của T9 trong bất kỳ cửa S1/G1/D1a hay cửa W1 nào:** mọi file T9 khác tạo trước S1 (20:52:36Z) hoặc sau GO (21:40:09Z) + sau khi W1 đóng (~21:53Z); daemon-append thoát quét mtime (xem §9).

### §13b. Gate-check trước khi viết LIMITS/.done/paths (bài học F-266-T9-1 + F-269-P2-1 + (o)-270)

- **Gate-check 20:41:17Z** (trước khi kiểm tra trạng thái daemon): CLEAR — không marker nào (ls trực tiếp 12 đường).
- **Gate-check 20:44:12Z** (ngay trước khi tạo kit + viết START-272.txt + relaunch lan 272): CLEAR.
- **Gate-check 20:45:10Z** (ngay trước khi launch lan 272): CLEAR — S1 mở 20:52:36Z, sau đó ~7 phút.
- **Gate-check 20:47:34Z** (ngay trước khi copy + chạy pin/full #252/#253/271): CLEAR.
- **Gate-check 20:51:29Z** (ngay trước khi viết live272.py): CLEAR — S1 mở 20:52:36Z, sau đó 67 s.
- **Gate-check 21:54:36Z** (W1-watcher xác nhận 2×, cách 60 s — ngay trước khi viết driver-256 script + launch): CLEAR — GO 21:40:09Z, W1 đóng ~21:53Z.
- **Gate-check 22:22:25Z** (ngay trước khi chạy snapshot live272 final — snapshot ghi `t9-272-live272-final.out`): CLEAR.
- **Gate-check TRƯỚC KHI VIẾT LIMITS NÀY: 22:25:21Z** (kiểm ngay trước khi ghi; marker CLEAR 22:25:12Z, W1 đã đóng, DECODE đã GO).
- `.done` tạo SAU khi LIMITS này chốt; `.done` tạo LẠI sau lần sửa LIMITS cuối cùng (nếu có) — xem §15.

### §13c. Đính chính (T9-272 tự phát hiện + T5-272/T2-272 phát hiện)

1. **T5-272 xcheck §E "B2 blocks in W271: 0" — SAI (T9 kiểm bằng 2 phương pháp độc lập):** T9 đếm 620 bằng script full271 (regex) + awk độc lập trên `b2-spikes.log` (620; trong đó 289 ≤15:34:51Z — khớp snapshot T9-271). T5-272 LIMITS §4b tự ghi 620 (analyzer của T5 đúng); chỉ xcheck script §E sai (có thể đọc sai file/pattern — T5 sửa script xcheck trước đợt sau). Không ảnh hưởng số B2 #81 FULL (620 — T5/T9 nhất trí).
2. **T5-271 §2c "mẫu cuối #252 94,20% đang leo" — SAI (T9-271 §12c(2) phát hiện; T5-272 §6d(1) đính chính; T9-272 xác nhận lần 3):** mẫu cuối thật 12:02:13Z bal 5.972.556 (92,69%) ĐANG RƠI −97.280 kB/min; 94,20% là mẫu áp cuối 12:01:13Z. Ba nguồn độc lập: T9 profile + xcheck, T5 analyze.out, START-271.txt. Aggregate (f)-271 kế thừa lỗi này — parent đính chính ở §14.2-272. Không ảnh hưởng E-247 (đã quyết +2 → 23).
3. **Tổng live #89 đóng băng (f)-271 = 9.701 — SAI (T5-272 §5 phát hiện; T9 xác nhận bằng 2 đường cộng):** tổng đóng băng đúng = **9.761** (9.710 + 51 — dùng mốc FULL #88, không dùng mốc đóng băng 9.650). Tổng FULL #89 = 9.820 (9.710 + 110) không đổi; snapshot LIVE 9.701 của T9-271 là số "đóng băng theo mốc cũ", không phải số FULL.
4. **Neo đuôi pin #252 — T5 vs T9 là một (T5-272 §6b):** T5 dùng btime ghi sổ 14:31:46Z làm naive (→ 8.973 s/8.971 s) + off33/off40. T9 dùng END = btime + 40 s = 14:32:26Z làm naive (→ 9.013 s/9.011 s) + off33/off40. **Naive của T9 = off40 của T5** (9.013 s/9.011 s; repin 166 s 0,02×; burst 52,3 kB/s 0,006× — KHỚP từng số). Khung bảo thủ nhất của T9 (off40: 9.053 s/9.051 s) vẫn cho C2 FAIL 0,018×, C3 FAIL 0,006×, C4 bound ~1.380% CEIL — verdict KĐDK không đổi trên bất kỳ neo nào.
5. **Quy ước span CEIL-run — T5 vs T9 (không xung đột số):** T5 ghi span-end = mẫu cuối + 60 s (exclusive); T9 ghi span-end = mẫu cuối (inclusive). Độ dài runs [2, 13, 11, 6] KHỚP; chỉ khác cách ghi giờ kết thúc (vd run 13: T9 10:56:11Z..11:08:11Z, T5 10:56:11Z..11:09:11Z). Ghi rõ để đợt sau khỏi tranh cãi.
6. **Pids lan 272/272b (đính chính phương pháp ghi):** lệnh launch echo pids là pid subshell; pids thật xác minh bằng `ps` (xem §3b/§3c). START-272.txt ghi pids echo — dùng pids ps trong LIMITS này làm chuẩn.
7. **DONG poll của DECODE trễ hơn GO thật (bài học T9-271 §14(5)):** GO thật D1a-272 là 21:40:09Z (driver log); marker-watch CLEAR 21:40:29Z (trễ 20 s do granularity 20 s). Đối chiếu giờ ghi file với GO thật trong driver log, đừng chỉ dùng giờ poll.
8. **Đính chính đợt 271 — KIỂM LẠI, TẤT CẢ ĐÚNG (như T9-271 §12c đã ghi):** không có đính chính mới cho đợt 271 ngoài các mục (2)/(3) trên (về mẫu cuối #252 của T5-271 và tổng live đóng băng — đều là số của T5-271/(f)-271, không phải số của T9-271).

## §14. Handoff cho T9-273

- **RAM-min 272 ĐẦY ĐỦ / B2 #82 ĐẦY ĐỦ / live #90 ĐẦY ĐỦ — CHƯA ĐÓNG BĂNG (snapshot LIVE tới 22:22:25Z):** RAM-min 272 LIVE = 355.496 main / 363.236 live (94/94); B2 #82 LIVE = 340 spike; live #90 LIVE = KHÔNG ĐẠT, tổng 9.914; birefnet 272 LIVE = 0 WOULD-FIRE, tổng FIRE GIỮ 2. **FREEZE-272 ~22:35:51Z — T10-272 freeze; T9-273 đếm FULL với cửa W272 = [20:35:51Z, 23:35:51Z)** (lưu ý bài học F-271-T9-2: END = cuối cửa, KHÔNG phải giờ FREEZE). Đầu mù W272 564 s; khe reboot #75 251 s; #255 n=21, #256 n=73 tới 22:21:31Z (lan 272b còn chạy).
- **Pin #252: KĐDK (T5-272 phán FINAL, T9-272 nhất trí tuyệt đối)** — parent quyết FINAL ở §14.2-272 (xem §4).
- **Pin #253: KHÔNG GHIM (T9-272 phán; T5-272 hoãn sang T5-273)** — parent quyết FINAL ở §14.2-272 (xem §5). T5-273/T9-273 có thể xác nhận lại khi phán pin #255.
- **Pin #255: T5-273/T9-273 phán FINAL — #255 ĐÃ CHẾT 21:05:43Z theo #75** (hồ sơ đầy đủ §6: 21 mẫu/sampler, 0 CEIL, runs [], maxbal 84,05%, minavail 704.520/704.212, mẫu cuối 69,59% đang leo +249.632 kB/min, đuôi mù 67 s naive / 107 s off40). **Lưu ý khung đuôi:** lệch đồng hồ #255→#256 ~13–28 s — tính khung đuôi bằng off33/off40 + khung T9-END (btime+40 s) như #252/#253, không dùng btime thô. **Đề xuất của T9-272: KHÔNG GHIM** (C2/C3/C4 ĐẠT mọi khung, biên ≥1,9×).
- **Pin #256: T5-273/T9-273 phán FINAL khi #256 chết** (lan 272b đang chạy; driver-256 sẽ done ~22:35:41Z).
- **E-247: GIỮ 23 (T5-272; 0 ghìm mới trên #253/#254)** — E-247 VẪN MỞ (quyết thuộc parent/T1).
- **ENOSPC #256 = 2/3 lúc nộp (relaunch 0 + mid 0; close_epoch 22:35:41Z — T10-272/T9-273 xác minh từ `driver-256.out`)** — nếu close = 0 thì ENOSPC #256 = 0 (3/3). Driver-256 done ~22:35:41Z+. T9-273 chỉ cần driver-257 khi có reboot mới (dùng deadline TƯƠNG ĐỐI start+1500s/+2400s như driver-251/252/253/255/256; gate-check trước mỗi probe — mid/close defer đúng thiết kế khi DECODE/W1 present).
- **Daemon lan 272b ĐANG CHẠY trên #256** (5 daemon còn sống lúc nộp: sampler / b2watch-gated-272 / marker-watch-cũ / marker-watch-272 / autotrigger; driver-256 chạy tới ~22:35:41Z). Nếu #256 chết, relaunch lan mới (0 file nohup.out — redirect → /dev/null; autotrigger PHẢI dùng `--round-dir` tuyệt đối + `T9_AUTOTRIGGER_LIVE=1`). **Lưu ý reboot #75:** lan chết theo reboot thì relaunch append-only ngay cả khi marker PRESENT (chỉ append log đã có, 0 file mới — xem §3c/§13a); file mới (script driver) CHỈ viết khi gate CLEAR.
- **Lan 271/272 có chết giữa đời không? — KHÔNG (ĐÃ TRẢ LỜI, xem §3a/§3b).** Mẫu "chết không do reboot" KHÔNG tái phát (lan 271 chết theo #73, lan 272 chết theo #75). **T9-273 theo dõi lan 272b sát:** nếu lan 272b chết giữa đời #256, kiểm tra NGAY 4 log + journalctl/dmesg trong vòng 10 phút quanh giờ chết để bắt nguyên nhân khi còn nóng.
- **W1-272: 1 cửa [21:40:41Z, ~21:53:36Z), attempts 1–3, 0 lượt hợp lệ.** T4-272 phán FINAL (chưa nộp LIMITS lúc T9 nộp); T9-273 không cần cập nhật W1-272 nữa (trừ khi T10 yêu cầu). Chuỗi 0-vi-phạm W1: parent phán (272 là đợt đầu tiên CÓ cửa W1 kể từ khi chuỗi đứt — tính lại từ 1 nếu 0 vi phạm).
- **Reboot #74/#75 + WIPE #21/#22:** #74/#75 thuộc parent/T01-273 phán THẬT/KHÔNG; /tmp WIPE #21 đếm trực tiếp 20:41Z (0 file tiền-boot) + WIPE #22 đếm trực tiếp 21:08:51Z (0 file tiền-boot). **Lệch đồng hồ #253→#254 ~24 s, #255→#256 ~13–28 s** — dùng khi T9-273 tính khung đuôi pin #255/#256.
- **DECODE-272 caveat:** daemon-append trong D1a (xem §9) — T10/parent áp caveat 0 F. **F mới của T9 trong 272: KHÔNG CÓ** (xem §13a — relaunch lan 272b trong D1a ghi rõ để parent/T10 xét).
- **Nợ đứng (không đổi):** RAM-min 169.860 kB đợt 210 (live, #144) kỷ lục-hay-không chưa quyết; oversize 6,4 MB chưa quyết; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179 nguyên nhân chưa rõ (host-side); DR vẫn off; G1 deinterlace chờ quyết user.
- **Bài học mới cho T9-273:** (1) Khi reboot giết lan GIỮA DECODE, relaunch append-only ngay (chỉ append log đã có, 0 file mới) — đừng để mù tới GO; file mới (script driver) CHỈ viết khi gate CLEAR (F-272-T9-1 candidate — xem §13a). (2) Phân tích trong cửa DECODE: chỉ chạy ra STDOUT, không ghi .out (pin #255 — đúng bài học F-271-T9-1). (3) Khi T5 xcheck báo 0 cho một đại lượng T9 đã đếm >0, kiểm lại bằng awk độc lập trước khi tin (T5-272 xcheck §E B2=0 sai). (4) Tổng live đóng băng phải dùng mốc FULL của đợt trước (9.710), không dùng mốc đóng băng (9.650) — đính chính 9.701 → 9.761.

## §15. Trạng thái nộp — BẢN NỘP SAU GO (21:40:09Z) + SAU KHI W1 ĐÓNG (~21:53Z), TRƯỚC FREEZE (~22:35:51Z)

- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND272_T9_LIMITS.md` — viết SAU GO (21:40:09Z) + SAU khi W1 đóng, gate CLEAR 22:25:21Z (xem §13b). Stat cuối cùng của file xem báo cáo nộp của T9 (parent kiểm độc lập bằng `stat`/`md5sum`).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt (xem dưới).
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round272-t9.txt` (NUL-delimited, chỉ file text — LIMITS + .done, theo mẫu 269/270/271: 2 entry).
- [x] **BẢN NỘP SAU GO, TRƯỚC FREEZE:** snapshot final chạy 22:22:25Z (gate CLEAR) — §7b/§8b/§8c đã điền số LIVE 272; full271 chạy 20:48:23Z (gate CLEAR) — §7a/§8a/§8c đã điền số ĐẦY ĐỦ 271 KHỚP T5-272; §2/§10 cập nhật W1-272 = 1 cửa, 22 poll bị chặn, 0 spike; §3/§11/§12 thêm lan 272/272b + driver-255/256 + reboot #74/#75 + WIPE #21/#22; §4/§5/§6 pin #252 KĐDK + #253 KHÔNG GHIM + #255 hồ sơ; `.done` tạo SAU lần sửa LIMITS cuối cùng (xem dưới). Nộp trước hạn cứng 23:35:51Z.
- [ ] **ENOSPC #256 close (22:35:41Z) — CHƯA XÁC MINH lúc nộp** (close_epoch 10 s trước FREEZE; T10-272/T9-273 xác minh từ `driver-256.out` — xem §11). Nếu close = 0, ENOSPC #256 = 0 (3/3).

## Phụ lục — dấu vết dữ liệu gốc (mọi số đều truy được)

- Sampler/live log: `round265-t9/ram-sampler.log` (1.282 dòng lúc 22:22Z: #253 110, #255 21, #256 73 tới 22:21:31Z) + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (1.283 dòng lúc 22:22Z).
- B2: `round265-t9/b2-spikes.log` (GATE-SUPPRESSED 4 dòng: 57+19+5 = 81 từ 266 + 22 từ 272).
- Marker: `round272-t9/marker-watch.log` (CLEAR 20:45:15Z–20:52:16Z; PRESENT DECODE 20:52:36Z–20:55:16Z; CLEAR 20:55:36Z (G1); PRESENT 20:55:56Z–21:40:09Z (D1a, ôm #75); CLEAR 21:40:29Z; PRESENT W1 21:41:49Z–~21:53Z; CLEAR từ 21:54:29Z) + `round265-t9/marker-watch.log` (lan cũ; ghi cuối 21:05:57Z PRESENT).
- Pin: `round272-t9/t9-272-pin252.py` + `t9-272-pin252-death.out` (#252) + `t9-272-pin253-death.out` (#253) + `t9-272-xcheck-pin252.py` + `t9-272-xcheck-pin252-death.out` (#252) + `t9-272-xcheck-pin253-death.out` (#253) (script + xcheck KHỚP từng số headline; T5-272 §2a/§6b KHỚP T9 từng số #252; T5-272 xcheck.txt KHỚP T9 từng số #253). Pin #255: chạy ra STDOUT 21:10:31Z (không ghi file trong D1a — xem §6).
- Full-271: `round272-t9/t9-272-full271.py` (END = 17:35:51Z cuối cửa W271 — đúng ngay từ v1) + `t9-272-full271.out` (RAM-min 271 FULL / B2 #81 FULL / live #89 FULL; KHỚP T5-272 từng số) + `t9-272-live272.py` + `t9-272-live272-final.out` (snapshot 22:22:25Z, gate CLEAR — số LIVE 272).
- DECODE: `round272-p3/decode-scan272.py` (quét chính thức CHƯA CHẠY lúc T9 nộp) + `round272-p3/early-rate272.log` (10/18 = 55,6%, SAMPLER272-ON 21:23:23Z) + `round272-p3/SAMPLER272-ON` (birth 21:23:23.032277502Z, 0 B) + `round272-p3/driver-272.log` (long/a/b/c/d 5/5 OK att1 trên #256; GO 21:40:09Z; long att1 trên #255 xong 21:00:51Z trước #75) + `round272-t4/chain-t4.log` (W1 mở poll #75 21:40:41Z; attempt3 không hợp lệ, hết 3 attempt) + `round272-t4/poll-t4.log` (poll #12 20:52:19Z — dừng ghi trong DECODE theo thiết kế).
- ENOSPC: `round272-t9/driver-255.out` + `headroom-255-log.txt` (relaunch 0 @20:45:17Z; mid/close KHÔNG CHẠY — driver chết theo #75) + `round272-t9/driver-256.out` + `headroom-256-log.txt` (relaunch 0 @21:55:45Z; mid 0 @22:20:48Z; close_epoch 22:35:41Z — chờ xác minh); driver-253: `round271-t9/driver-253.out` + `headroom-253-log.txt` (relaunch/mid/close đều 0).
- Lan 272/272b: relaunch 20:45:10–20:45:15Z trên #255 (pids ps 43684/43685/43686/43692/43693/43691); relaunch 272b 21:09:27Z trên #256 (5 daemon, echo pids 3075/3076/3077/3078/3082); mẫu đầu #255 20:45:15Z (avail 1.043.736, bal 5.384.664 = 83,56%, load1 2,48); mẫu đầu #256 21:09:27Z (avail 1.072.872, bal 5.139.720 = 79,75%, load1 1,65); /tmp WIPE #21 đếm trực tiếp 20:41Z + WIPE #22 đếm trực tiếp 21:08:51Z; lan 271 chết theo #73 (4 log kẹt 16:32:29Z–16:34:18Z); lan 272 chết theo #75 (mẫu cuối 21:05:16Z, spike cuối 21:06:11Z, marker cuối 21:05:56Z/57Z).
- Đối chiếu: T5-272 LIMITS `docs/PHASE9_ROUND272_T5_LIMITS.md` (51.133 B — pin #252 KĐDK FINAL, Replay #253 FULL FINAL, E-247 GIỮ 23, RAM-min 271 FULL 395.296/378.796 KHỚP T9, B2 #81 FULL 620 KHỚP T9, live #89 FULL 9.820 KHỚP T9, đính chính mẫu cuối #252 + tổng live đóng băng 9.701 → 9.761); T2-272 LIMITS `docs/PHASE9_ROUND272_T2_LIMITS.md` (19.300 B — (m) #252=1 + #254=1 FINAL, #251/#253/#255=0, #256=1 quan sát; ENOSPC #254 NO DATA / #255 1/3 KHỚP T9; OUTAGE #30 đề xuất, tổng 29 → 30); T01-272 LIMITS `docs/PHASE9_ROUND272_T01_LIMITS.md` (16.354 B — survey #255 12/12 + #254 hồ sơ + #74 báo cáo sự kiện, GAP §198 append); T1-272 LIMITS (backfill ĐỀ XUẤT ĐÓNG sau đọc #20, phantom GIỮ 3, sub-60 W272 tạm 45/543); T7-272 LIMITS (CA #108 = 02af67d7 KHÔNG TÍNH, run 272 chưa phán, worker đổi muộn 19 → 20, (c2) 14 → 15).
