# PHASE9_ROUND253_T5_LIMITS.md — Luồng REPLAY/PIN (đợt 253)

Đợt 253 (Editing Core — đợt thứ 61 thực chạy theo hướng mới). Mở đợt: 20:35:51Z 07/12/2026 (03:35:51 +07 08/12). Hạn cứng: 23:35:51Z (06:35:51 +07 08/12). Luồng T5 (replay/pin) nộp cờ lúc **~22:30Z** (trước mốc nộp sớm ~22:35:51Z; số liệu B2 #63/live #71 đo 22:23:50Z) — mọi lần ghi đều kiểm gate trước (xem §6), trừ 1 lần ghi `.out` lúc freeze (xem tự báo §6); gate PASS mọi lần kiểm, 0 lần FAIL.

Nguồn quyết: aggregate-252 bản parent thật **92.254 B / `e722a369`, 323 dòng, §14.2 đầy 17 bullet (a)–(q), ĐỢT SẠCH #33, tổng điền sẵn GIỮ 41, (q) parent-252 = 39** (T5 kiểm trực tiếp trên đĩa lúc mở đợt — md5/size khớp brief). r252 = 13/39/39/33; 111–252 = 1.546/4.754/4.238/4.021; 204–252 = 609/2.826/2.658/2.614; 1–252 = 2.194/10.624/7.004/7.004. Chờ push 204–252 = 609 batch / 2.826 entry / 2.658 đường dẫn / 2.614 file mới.

**CẢNH BÁO NGUỒN GỐC — T5 KHÔNG viết §14.2, KHÔNG viết mục "ĐÓNG HẲN", KHÔNG gán bất kỳ khẳng định nào cho parent.** Mọi phán quyết trong file này là ĐỀ XUẤT — parent quyết FINAL ở §14.2-253 tại main chat. T5 không đọc/ trích bất kỳ nháp §14.2 nào (nếu có); dữ kiện chỉ lấy từ aggregate-252 bản parent thật + 12 file LIMITS đợt 252 + log T9-252/T01-252/T56-252/T9-253/T01-253/T56-253 trên đĩa + đếm độc lập của T5.

Boots đợt này: **#213** btime 1796664867 = 17:34:27Z, boot_id `8cdb2242-17ec-47a2-befb-2a4d490ff604` — **CHẾT 19:36:25Z** (btime boot kế tiếp), **sống 7.318 s** (2h01m58s); **#214** btime 1796672185 = 19:36:25Z, boot_id `25a8b073-315b-4b10-996a-8095fa5e5885` — **CHẾT 21:38:36Z** (btime boot kế tiếp), **sống 7.331 s** (2h02m11s); **#215** btime 1796679516 = 21:38:36Z, boot_id `7a958744-835d-497b-a56e-135c2112a270` — **boot hiện tại, CÒN SỐNG** (kiểm trực tiếp `/proc/stat` btime + `boot_id` nhiều lần). Reboot #213→#214 **lần 33** (trước khi mở đợt); reboot #214→#215 **lần 34 GIỮA ĐỢT 253** (21:38:36Z — giết sleep chờ freeze của T5 (SIGTERM), watcher-253 kiếp 1, daemon T9-253 cả 4; T9-253 + T56-253 đã hồi sinh daemon/watcher trên #215 lúc 21:40:31–50Z). Vì #213 và #214 ĐÃ CHẾT trước khi T5 nộp cờ nên mọi phán quyết về hai boot này giờ FINAL-eligible; #215 còn sống — replay/pin #215 thuộc T5-254.

**Tóm tắt verdict (parent quyết FINAL ở §14.2-253; riêng replay #213/pin #213/replay #214/pin #214: PHÁN FINAL tại đây):** Replay **#213 = FULL — PHÁN FINAL** (watcher-252 REPLAY_DONE 17:41:52Z; dpkg 1.519 dòng md5 `3ceeab64` đóng băng từ boot+3m38s; 2 poll T56 byte-identical 816 B md5 `d977efd9` exit=0; parent (f)-252 đã CHẤP NHẬN đề xuất — đếm độc lập của T5 khớp từng số; §1a). Replay **#214 = FULL — PHÁN FINAL** (dpkg 1.519 dòng md5 `9d925950`, đóng băng từ boot+16m58s; watcher-253 REPLAY_DONE 20:40:59Z + 52 poll ổn định tới 21:38:50Z; poll0 T56 816 B md5 `aa41c080` exit=0; boot #214 ĐÃ CHẾT 21:38:36Z nên FINAL-eligible — §1b). Pin-cuối **#213 = KHÔNG GHIM — PHÁN FINAL** (117 mẫu/sampler, 0 CEIL, gap ~30%, tái ghim ~300 s ≫ đuôi off40 ≤23 s; §2a). Pin-cuối **#214 = KHÔNG GHIM — PHÁN FINAL** (59/56 mẫu, 0 CEIL, gap ~55–57%, tái ghim ~540–560 s ≫ đuôi off40 ≤53 s; §2b). Replay **#215 = ĐANG CHẠY — KHÔNG PHÁN** (thuộc T5-254; §1d). **E-247: KHÔNG CÓ LẦN GHÌM MỚI — tổng GHÌM GIỮ 11; E-247 VẪN MỞ** (§3). **Fold GIỮ #17** (kiểm lần thứ 39 — §4). **libevent-2.1-7: ĐẾM ĐƯỢC — lần NO-candidate thứ 38** (số đứng 37 → 38; lần đo thứ 39; §4). **B2 #62 (252, HOÀN CHỈNH) = 458 spike** (frozen T9 426 + 32 sau freeze; §5a). **Live-check #70 (252, HOÀN CHỈNH) = KHÔNG ĐẠT** (117 mẫu, 1 lần chạm GUARD đơn lẻ @18:05:41Z — không đủ 2 liên tiếp theo tiêu chí parent (f)-252; tổng live = 7.289; §5b). **RAM-min đợt 252 (cửa sổ đầy đủ) = 563.872/725.512 kB — KHÔNG phải kỷ lục** (§5b). **B2 #63 + live-check #71 (253, FROZEN LÚC NỘP — 2 boot #214 + #215)** — xem §5c (số liệu tạm thời, T5-254 hoàn chỉnh). **Đối chiếu độc lập với T9-252: 23/23 PASS** (tập frozen — §5d); **đối chiếu với phân tích đầy đủ của T9-253: KHỚP TỪNG SỐ** (B2 #62 458 + live #70 117 + sampler min/max — §5d). **T5 tự báo 0 vi phạm DECODE/W1 đợt này** (§6).

## 1. Verdict: REPLAY

### 1a. Replay #213 = FULL — PHÁN FINAL (boot đã chết; parent (f)-252 đã chấp nhận đề xuất — xác nhận lại bằng kiểm độc lập)

- **Watcher-252 (T01-252, 134 dòng, START 17:41:52Z):** init_lines=1519, init_md5=`3ceeab64`, init_mtime=17:39:05Z, cache=177, lists=37, gst_sys=269. **REPLAY_DONE 17:41:52Z** (boot `8cdb2242`, dpkg 1.519, gst 269, cache 177, lists 37) + `postboot poll0 exit=0 (hoan tat 17:41:54Z)`. **126 dòng poll, TẤT CẢ dpkg_lines=1519 md5=`3ceeab64`, apt=[] apt2=[] dpkg=[]** — ổn định từ poll đầu tới poll cuối 19:36:32Z (7 s sau btime #214 — lệch đồng hồ, xem §1c). 3 dòng W1-SKIP-SUMMARY: 82 + 8 + 12 = **102 dòng poll bị bỏ qua trong cửa** (không ghi — đúng luật watcher).
- **T56 postboot polls #213:** poll0 và poll1 đều **816 B, md5 `d977efd9`, byte-identical, meta exit=0** — PASS libs (đủ libevent/libEGL/libavif/libdw/libevdev), PASS GST (đủ isomp4 + libav), PASS apt (đủ 13 package), KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit. POSTBOOT #213 = PASS — FINAL (parent (f)-252 (g)).
- **T01 selfcheck #213 (17:40:58Z):** 6/6 lib HAVE, GST 1.624 plugin / 269 .so / 79 libgst*, dpkg 1.519 dòng.
- **B2 #62:** **0 dòng apt/apt-get/dpkg nào sau khi replay xong** (log T9-252 khởi động 17:40:41Z — sau khi dpkg đóng băng 17:39:05Z; §5a) — bằng chứng độc lập replay đã xong trước khi đợt 252 bắt đầu đo.
- **Kết luận:** replay #213 FULL — **PHÁN FINAL** (đếm độc lập của T5 khớp từng số với T5-252 và với quyết (f)-252; boot ĐÃ CHẾT 19:36:25Z nên FINAL-eligible). Chuỗi FULL: #210 FULL → #211 KHÔNG CHẠY (đứt, về 0) → #212 FULL (chuỗi = 1) → **#213 FULL (chuỗi = 2)** (parent (f)-252).

### 1b. Replay #214 = FULL — PHÁN FINAL (boot đã chết 21:38:36Z)

- **dpkg.log hiện tại (#214, đo trực tiếp nhiều lần):** **1.519 dòng, md5 `9d925950`**, dòng đầu 19:37:16Z (`startup packages configure`), dòng cuối 19:53:23Z (`status installed libc-bin`). **Đóng băng từ 19:53:23Z = boot+16m58s** (mtime không đổi qua nhiều lần kiểm; watcher-253 xác nhận ổn định 1.519/`9d925950` từ 20:40:59Z). **0 dòng 17:xx** (không lẫn log #213); tất cả 1.519 dòng đều 19:xx. Phân bố theo phút: **19:37: 2, 19:51: 365, 19:52: 1.006, 19:53: 146** — khoảng lặng 19:37→19:51 (14 phút, apt-get update/download) rồi burst cài 19:51–19:53. Không còn tiến trình apt/dpkg nào (`pgrep` trống).
- **libwebkitgtk-6.0-4: 7 dòng**, cài 19:53:22–19:53:23Z (`status installed libwebkitgtk-6.0-4` dòng cuối cùng nhóm webkit). **history.log:** `Install: libjavascriptcoregtk-6.0-1` 19:53:20–19:53:21Z; `Install: libwebkitgtk-6.0-4 + xdg-dbus-proxy` 19:53:22–19:53:23Z.
- **Cache/lists/GST (đo trực tiếp):** cache **177 .deb**; lists **37** (34 thực + 3 hệ thống lock/partial/auxfiles); gstreamer-1.0 **269** file plugin; gst-inspect **1.624** plugin; libgst\* **79** — **KHỚP TỪNG SỐ với #213** (269/1.624/79).
- **Watcher-253 (T56-253, pid 112171, START 20:40:59Z):** init_lines=1519, init_md5=`9d925950`, init_mtime=19:53:23Z, cache=177, lists=37, gst_sys=269. **REPLAY_DONE 20:40:59Z** + `postboot poll0 exit=0 (hoan tat 20:41:00Z)` + OBSERVE-ONLY (ghi rõ KHÔNG PHẢI CỜ POSTBOOT #214 — thuộc T56-253).
- **T56 poll0-214:** **816 B, md5 `aa41c080`, meta exit=0, gate_retries=0** — byte-identical với check-only poll0 của watcher-253; **bằng poll0-213 modulo timestamp boot trong header** (cùng 5 dòng PASS + KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit; md5 khác chỉ vì header ghi btime 19:36:25Z thay vì 17:34:27Z).
- **T01 selfcheck #214 (20:40:08Z):** 6/6 lib HAVE, GST 1.624/269/79, dpkg 1.519 dòng md5 `9d925950`, cache 177, lists 37, apt/dpkg không chạy; MemAvailable 788.188 kB, Balloon 5.825.476 kB; journal CHỈ 1 boot (`25a8b073`, first entry 19:36:42Z).
- **Bracket (từ dpkg.log):** bắt đầu trong **(19:36:25Z, 19:37:16Z] = (boot+0s, boot+51s]**; xong trong **(19:52:59Z, 19:53:23Z] = (boot+16m34s, boot+16m58s]**. Không có watcher nào chứng kiến lúc replay chạy (watcher-253 khởi động 20:40:59Z, sau khi replay xong 47 phút) — nhưng dpkg.log + history.log + cache/lists/GST + 2 poll exit=0 chứng minh replay chạy xong trước khi watcher spawn (cùng mẫu #213 ở đợt 252).
- **Chậm hơn #213:** #214 xong boot+16m58s so với #213 boot+3m38s và #212 boot+9m48s — chậm nhất trong 3 boot FULL gần đây (khoảng lặng update/download 14 phút là phần lớn; burst cài chỉ ~2 phút). Ghi nhận quan sát, không ảnh hưởng verdict.
- **Kết luận:** replay #214 FULL — **PHÁN FINAL** (chạy và xong boot+16m58s; boot #214 ĐÃ CHẾT 21:38:36Z nên FINAL-eligible — T5-254 KHÔNG cần phán lại). Chuỗi FULL: #210 FULL → #211 KHÔNG CHẠY (đứt, về 0) → #212 FULL (1) → #213 FULL (2) → **#214 FULL (3)**.
- **Chốt sau reboot (script `t5-253-finalize-214.py`, 24 PASS/0 FAIL):** btime hiện tại 1796679516 = 21:38:36Z, boot_id `7a958744...` — #214 chết, #215 sinh; #214 sống **7.331 s**. Watcher-253 kiếp 1: **52 dòng poll boot `25a8b073`, TẤT CẢ dpkg_lines=1519 md5=`9d925950`, apt=[]** — poll cuối 21:38:50Z (14 s sau btime #215 — lệch đồng hồ), vẫn 1.519/`9d925950` ổn định tới lúc chết. T56 poll0-214 + T01 selfcheck #214 trên đĩa không đổi (poll0 vẫn 816 B md5 `aa41c080`; selfcheck vẫn ghi dpkg 1.519 md5 `9d925950`). `/var/log/dpkg.log` hiện tại là của #215 (2 dòng lúc watcher poll 21:40:50Z, đã tăng nhanh sau đó — replay #215 đang chạy) — **không dùng làm bằng chứng #214**; bằng chứng #214 là bộ đã đo trước reboot (verify-replay 61 PASS lúc 20:44Z) + 52 poll watcher + poll0/selfcheck trên đĩa.

### 1d. Replay #215 = ĐANG CHẠY — KHÔNG PHÁN (thuộc T5-254)

- Boot #215 (btime 1796679516 = 21:38:36Z, boot_id `7a958744-835d-497b-a56e-135c2112a270`) sinh giữa đợt 253. dpkg.log #215: 2 dòng lúc 21:39:40Z (`startup packages configure` 21:39:39–40Z), đã lên 305 dòng lúc 21:42:11Z (21:39: 2, 21:41: 263, 21:42: 40; 0 dòng 19:xx; 0 dòng libwebkitgtk lúc đó) — replay đang cài (apt-get install `libevent-2.1-7t64` pid 6874 lúc 21:42Z; payload replay pid 808 chạy `apt-get update` trước đó).
- Watcher-253 đã restart trên #215 (REPLAY-WATCH-253-START 21:40:50Z pid 4452, init_lines=2, init_md5=`b178a908`, init_mtime=21:39:40Z, cache=177, lists=3, gst_sys=0; poll đầu apt=[834]). T56-253 đã có `t56-postboot-poll0-7a958744.log` + `poll0-215-meta.txt` (T5 chưa đọc nội dung — thuộc T56-253/T5-254).
- **T5-253 KHÔNG phán replay #215** — bàn giao T5-254 (phán khi #215 chết; nếu #215 còn sống lúc T5-254 nộp thì phán PHÁN theo cùng mẫu).

### 1c. Lệch đồng hồ watcher/sampler (ghi nhận, không ảnh hưởng verdict)

- Watcher-252 poll cuối vẫn thấy boot #213 lúc 19:36:32Z (7 s sau btime #214 19:36:25Z). Mẫu sampler #213 cuối: main 19:36:53Z (+28 s), live 19:36:42Z (+17 s) sau btime #214. Cùng mẫu lệch đã biết (tiền lệ đợt 250/251/252: watcher poll cuối #210 lúc 13:35:41Z, +31 s; mẫu #212 cuối +5/+4 s). T5 dùng quy ước đuôi off33/off40 cho pin (§2) và bracket cho replay (§1b) để trung hòa lệch này; không có verdict nào đổi nếu dùng btime thô.

## 2. Verdict: PIN-CUỐI

CEIL = 6.443.824 (tiền lệ #209). Đuôi (tail) tính từ mẫu cuối tới btime boot kế tiếp, cộng off33/off40 theo quy ước (lệch đồng hồ + chu kỳ sampler 60 s). Tái ghim tối đa = gap / (max_rise_per_min / 60). BURST_MAX = 9.200 kB/s (#173).

### 2a. Pin-cuối #213 = KHÔNG GHIM — PHÁN FINAL (rõ ràng mọi chiều, cả hai sampler giống hệt)

- Hồ sơ đầy đủ: **117 mẫu/sampler** (main 17:40:40–19:36:53Z; live 17:40:41–19:36:42Z); tập frozen T9 = 91 mẫu (tới 19:10:51Z/19:10:42Z, FREEZE.txt 19:11:29Z — đúng prefix của tập đầy đủ); tập T5-252 lúc freeze 19:19:17Z = 99 mẫu; **18 mẫu sau freeze T5** (19:19–19:36Z). Không mẫu nào sau 19:36:53Z/19:36:42Z (daemon chết theo reboot).
- **0 mẫu CEIL** cả hai sampler; maxbal **5.748.540 (89,21% CEIL)** cả hai; bal ≥ 6M = 0 mẫu; lt512k = 0; lt300k = 0.
- Mẫu cuối: main bal **4.502.844 (69,88%)**, avail 1.520.844, load1 1,16 — **gap 1.940.980 (30,12%)**; live bal **4.458.808 (69,20%)**, avail 1.613.736, load1 1,00 — **gap 1.985.016 (30,80%)**.
- **Cặp cuối LÊN: +185.284 (main) / +182.864 (live)** — balloon đang leo lại lúc chết, nhưng quá chậm: tái ghim theo cặp cuối 629/651 s.
- Đuôi: naive −28 s (main) / −17 s (live) — mẫu cuối sau btime #214 do lệch đồng hồ (§1c); off33 5/16 s; off40 **12/23 s**.
- Tái ghim theo max_rise (393.216/phút — bằng #211): **296 s (main) / 303 s (live)** — gấp **24,68× (main) / 13,17× (live)** đuôi off40. Burst cần: 161.748,3/86.305,0 kB/s = **17,58×/9,38× BURST_MAX** — burst cũng không đủ (khác #212: burst đủ nhưng thời gian không). Ngay cả leo với tốc độ nhanh nhất từng thấy trong boot, balloon cũng cần ~300 s trong khi chỉ còn tối đa 12/23 s.
- RAM-min #213: main 563.872 kB @18:35:48Z (bal 4.425.584, load1 4,75); live 725.512 kB @19:00:41Z (bal 4.316.520, load1 3,15) — xem §5b.
- Ghi nhận: balloon đọc = 0 ở 2 mẫu main / 3 mẫu live (cùng các mẫu đó trong tập frozen — T9-252 đếm `bal==0=2/3`); artefact đọc sampler, không ảnh hưởng verdict (không mẫu CEIL, gap lớn).
- **Kết luận:** pin-cuối #213 KHÔNG GHIM — **PHÁN FINAL** (boot đã chết; rõ ràng mọi chiều: 0 CEIL, gap ~30%, tái ghim gấp 13–25× đuôi dài nhất). Parent quyết FINAL ở §14.2-253.

### 2b. Pin-cuối #214 = KHÔNG GHIM — PHÁN FINAL (rõ ràng mọi chiều, cả hai sampler giống hệt)

- Hồ sơ đầy đủ: **main 59 mẫu** (20:40:42–21:38:46Z); **live 56 mẫu** (20:43:22–21:38:23Z) — tất cả boot `25a8b073`; các mẫu boot #215 (relaunch 21:40:31Z) đã lọc ra, không tính vào cửa sổ #214. Blind gap sampler 105 s / live 129 s quanh reboot (21:38:46Z → 21:40:31Z / 21:38:23Z → 21:40:32Z) là khoảng daemon chết, không phải khoảng thiếu đo trong đời #214 (mẫu cuối #214 sát lúc chết: main +10 s, live −13 s so với btime #215).
- **0 mẫu CEIL** cả hai sampler; maxbal **5.468.512 (84,86%, main) / 5.206.116 (80,79%, live)**; bal ≥ 6M = 0 mẫu; lt300k = 0; bal==0 = 0.
- Mẫu cuối: main bal **2.890.492 (44,86%)**, avail 2.835.056, load1 3,37 — **gap 3.553.332 (55,14%)**; live bal **2.772.996 (43,03%)**, avail 3.386.212, load1 3,50 — **gap 3.670.828 (56,97%)**. Balloon đã xả sâu trước khi chết (từ max ~5,4M về ~2,8M).
- **Cặp cuối LÊN: +379.640 (main) / +374.660 (live)** — balloon đang leo lại lúc chết, nhưng quá chậm: tái ghim theo cặp cuối 562/588 s.
- Đuôi: naive −10 s (main — mẫu cuối sau btime #215 10 s do lệch đồng hồ) / +13 s (live); off33 23/46 s; off40 **30/53 s**.
- Tái ghim theo max_rise (393.216/phút — bằng #211/#213): **542 s (main) / 560 s (live)** — gấp **18,07× (main) / 10,57× (live)** đuôi off40. Burst cần: 118.444,4/69.261,9 kB/s = **12,87×/7,53× BURST_MAX** — burst cũng không đủ.
- RAM-min #214: main 395.152 kB @21:16:44Z (bal 5.053.828, load1 0,99); live 544.724 kB @21:17:22Z (bal 4.464.004, load1 1,28) — xem §5c. lt512k = 1 (main, đúng mẫu min) / 0 (live).
- **Kết luận:** pin-cuối #214 KHÔNG GHIM — **PHÁN FINAL** (boot đã chết 21:38:36Z; rõ ràng mọi chiều: 0 CEIL, gap ~55–57%, tái ghim gấp 10–18× đuôi dài nhất). Parent quyết FINAL ở §14.2-253. Pin #215 CHỈ QUAN SÁT (boot còn sống): tới lúc nộp, 0 mẫu CEIL (§5c).

## 3. E-247 — KHÔNG CÓ LẦN GHÌM MỚI (tổng GHÌM GIỮ 11; E-247 VẪN MỞ)

- **#213:** **0 mẫu CEIL cả hai sampler trong cửa sổ ĐẦY ĐỦ (117 mẫu/sampler)** — không run nào, không ghìm. **#214:** **0 mẫu CEIL cả hai sampler trong cửa sổ ĐẦY ĐỦ (59 main / 56 live)** — không run nào, không ghìm (§2b). **#212:** 1 run 4 mẫu CEIL (đã quyết ở (f)-252 — run n=4 dưới ngưỡng ≥10 theo tiền lệ #209, KHÔNG tính). **#211:** 0 mẫu CEIL. **#210:** 0 mẫu CEIL trong 226 mẫu (T5-251).
- **Tổng lần ghìm GIỮ 11. E-247 VẪN MỞ — T5 không tự đóng.**
- Theo dõi tiếp trên #215: tới lúc nộp, 0 mẫu CEIL cả hai sampler (§5c).

## 4. Fold + libevent-2.1-7

- **Fold GIỮ #17 (kiểm lần thứ 39):** ledger `/var/lib/hatch/os-intent/ledger.jsonl` byte-identical với ledger-now-252 (3.107 B, md5 `ff0cbd72`; ts 1796433683; added 173 gói, removed []; có `libevent-2.1-7t64`). Fold tái tạo từ ledger: 2.686 B, md5 **`6d9c3c49`** — byte-identical với fold-252; re-fold idem. (`t5-253-fold.py` + `.out` 14 PASS/0 FAIL; `fold-253.out`/`fold-253-2.out`; `ledger-now-253.jsonl`.)
- **libevent-2.1-7: ĐẾM ĐƯỢC — lần NO-candidate thứ 38 (số đứng 37 → 38); lần đo thứ 39.** Đo trên boot #214 ĐÃ REPLAY XONG: `apt-cache policy libevent-2.1-7` → `Installed: (none), Candidate: (none)` — **2 lần độc lập giống hệt**. `apt-cache policy libevent-2.1-7t64` → Installed = Candidate = **2.1.12-stable-9ubuntu2.3** (500 noble-updates/noble-security); `dpkg-query -W libevent-2.1-7t64` → đã cài 2.1.12-stable-9ubuntu2.3. Giải thích đứng: tên cũ `libevent-2.1-7` không còn candidate vì gói đã đổi tên thành `libevent-2.1-7t64` (tiền lệ T5-250).

## 5. B2 / live-check / RAM-min / đối chiếu T9

### 5a. B2 #62 (đợt 252, HOÀN CHỈNH) = 458 spike

- Log T9-252 `b2-spikes.log`: 6.412 dòng, **458 khối spike** (tập frozen T9 426 khối — 426 là số LÚC FREEZE 19:11:29Z; frozen T5 445 khối lúc 19:19:17Z; **32 spike sau freeze T9, 13 spike sau freeze T5, 19 spike giữa hai freeze** — khớp chính xác chênh 19 spike parent (f)-252 ghi nhận giữa T5 (445) và T9 (426)). Log ổn định (mtime 19:34:20Z — spike cuối; không đổi sau reboot; không còn tiến trình b2watch-252 nào sống).
- Theo giờ: **17: 166, 18: 228, 19: 64**. Theo boot: **#213 (`8cdb2242`): 458** (tất cả).
- Top comm: **chrome 192, MainThread 81, hatch 69, python3 41, find 35, ffmpeg 18, WebKitWebProces 11, privsep-test-fu 6, ffprobe 1, esbuild 1, grep 1, dpkg-query 1, npm 1** (tổng 458; 458/458 khối có topcomm; `ps still top` = 0). Delta frozen-T9 → đầy đủ: MainThread +10, hatch +8, chrome +1, python3 +1, find +1, **WebKitWebProces +11 (cả 11 spike 19:17:25–19:18:20Z — burst 55 s, top WebKitWebProces liên tục)**.
- Spike đầu 17:40:49Z, cuối **19:34:20Z** (không spike nào sau 19:34:20Z dù sampler chạy tới 19:36:53Z — load1 đuôi #213 thấp).
- **Dòng apt: 0** — không apt nào sau replay #213 xong 17:39:05Z (trước khi T9-252 khởi động 17:40:41Z) — bằng chứng độc lập thứ tư cho replay #213 FULL (§1a).

### 5b. Live-check #70 (đợt 252, HOÀN CHỈNH) = KHÔNG ĐẠT; RAM-min 252 đầy đủ

- Live sampler T9-252: **117 mẫu** (frozen T9: 91; frozen T5: 99) — first 17:40:41Z, last 19:36:42Z; trigger **all `watch`**; birefnet trigger log không tồn tại (như đợt 251/252 — autotrigger chạy `--dry-run`, không fire).
- **Max avail = 6.316.568 kB @18:05:41Z = 100,4% GUARD (6.291.456)**; **1 lần chạm GUARD, ĐƠN LẺ** (run liên tiếp dài nhất = 1) → **KHÔNG ĐẠT** theo tiêu chí 2-liên-tiếp parent (f)-252 quyết (1 lần chạm đơn lẻ là spike, không phải áp lực bền). **Tổng live tích lũy = 7.289** (7.172 sau 251 + 117). Main max avail 6.184.772 kB (98,3% GUARD) — main không chạm GUARD lần nào.
- **RAM-min đợt 252 (cửa sổ đầy đủ): main 563.872 kB @18:35:48Z (#213, bal 4.425.584, load1 4,75); live 725.512 kB @19:00:41Z (#213, bal 4.316.520, load1 3,15). KHÔNG phải kỷ lục** (kỷ lục GIỮ 163.380 kB, live, #144 — 563.872 > 163.380). Số này KHỚP số frozen T5-252 (min xảy ra trước freeze) và KHỚP T9-252 frozen từng số.
- Nợ đứng: **mẫu 169.860 kB đợt 210 (live, #144)** — parent quyết record-or-not (chưa quyết tới lúc T5 nộp).

### 5c. B2 #63 + live-check #71 (đợt 253, FROZEN LÚC NỘP 22:23:50Z — 2 boot #214 + #215) — T5-254 hoàn chỉnh sau

- **B2 #63 = 492 khối spike** (log T9-253 `b2-spikes.log` 6.874 dòng; 20:42:48–22:23:47Z; giờ 20: 93, 21: 345, 22: 54; boot #214: 289, #215: 203; 492/492 khối có topcomm). Top comm: **chrome 271, python3 62, MainThread 56, hatch 24, apt-get 23, ffmpeg 21, find 18, WebKitWebProces 9, dpkg 3, grep 3, ffprobe 2** (tổng 492 ✓). `ps still top` = 0. **Dòng apt: 61 — TẤT CẢ trên #215** (apt-get 49, dpkg 10, dpkg-deb 2; 21:40:58–21:45:09Z — cửa sổ replay #215 đang cài); **0 dòng apt trên #214** (replay #214 đã xong trước khi daemon khởi động 20:40:42Z).
- **Live-check #71 = 100 mẫu** (#214: 56, #215: 44) — first 20:43:22Z, last 22:23:32Z; trigger all `watch`; **max avail 5.363.264 kB @20:50:22Z (#214) = 85,2% GUARD**; **0 lần chạm GUARD** → **KHÔNG ĐẠT (tạm thời)** theo tiêu chí 2-liên-tiếp (0 lần chạm — cùng verdict với #69; khác #70 có 1 lần chạm đơn lẻ). **Tổng live tích lũy = 7.389** (7.289 sau 252 + 100). Max avail #215 chỉ 2.536.540 kB @21:43:32Z (replay #215 đang chạy, balloon cao, avail thấp). Birefnet trigger log không tồn tại (autotrigger chạy `--dry-run`).
- **RAM-min 253 (tạm thời — T5-254 hoàn chỉnh): main 395.152 kB @21:16:44Z (#214, bal 5.053.828, load1 0,99); live 522.256 kB @22:17:32Z (#215, bal 5.476.280, load1 1,54). KHÔNG phải kỷ lục** (kỷ lục GIỮ 163.380 kB). Theo boot: main #214 min 395.152 / #215 min 524.512 @22:19:34Z; live #214 min 544.724 @21:17:22Z / #215 min 522.256 @22:17:32Z.
- **Pin #215: CHỈ QUAN SÁT** (boot còn sống lúc nộp): n=44/sampler, 0 mẫu CEIL, maxbal 5.476.280 (84,98%), mẫu cuối bal 5.080.576 (78,84%), avail main 817.380 / live 706.232, load1 2,44, gap 1.363.248 (21,16%). Pin #214 FINAL xem §2b.

- Daemon T9-253 (cho T5-254/T9-253 đối chiếu): sampler pid 109677 START 20:40:42Z; b2watch pid 120102 START 20:42:44Z; autotrigger-live pid 121549 START 20:43:22Z (`--dry-run`); driver-relaunch pid 121555 START 20:43:22Z; open-253 20:43:22Z **enospc=33, headroom=0**. Lần khởi động đầu 20:40:42Z CHỈ sampler sống (b2watch/live/driver chết do lỗi `cd ... && nohup ... &` — nohup chạy với cwd=/home/hatch, `./script` không tìm thấy; T9-253 đã relaunch bằng setsid + cwd tuyệt đối). **Blind gap đợt 253: sampler từ 20:40:42Z (mở đợt 20:35:51Z — thiếu 4m51s đầu); b2watch từ ~20:42:44Z; live/driver từ 20:43:22Z** (ghi theo START.txt của T9-253).
- **REBOOT #34 (21:38:36Z):** #214 chết, #215 sinh; cả 4 daemon chết theo reboot; T9-253 hồi sinh 21:40:31–32Z (sampler pid 3809, b2watch pid 3810, autotrigger-live pid 3811, driver-relaunch pid 3812 — đều chạy trên #215, log cũ tiếp tục append); T56-253 restart watcher-253 21:40:50Z (pid 4452, trên #215). **Blind gap #2: sampler 105 s (21:38:46Z → 21:40:31Z); live 129 s (21:38:23Z → 21:40:32Z)** (ghi theo START.txt của T9-253). Driver: relaunch-253 21:40:42Z **enospc=0, headroom=30.000** (boot mới, chưa có ENOSPC).
- **Pin #215: CHỈ QUAN SÁT** (boot còn sống lúc nộp): n=44/sampler, 0 mẫu CEIL, maxbal 5.476.280 (84,98%), mẫu cuối bal 5.080.576 (78,84%), avail main 817.380 / live 706.232, load1 2,44, gap 1.363.248 (21,16%). Pin #214 FINAL xem §2b (không còn là quan sát nữa).

### 5d. Đối chiếu độc lập với T9-252 — 23/23 PASS (tập frozen)

- T5 đếm độc lập từ log gốc (không đọc file `.out` của T9 trước khi đếm — các số frozen được ghi cụ thể trong script rồi khóa lại bằng đếm độc lập), rồi đối chiếu với `t9-252-analyze-252frozen.out` + `t9-252-live-analyze-252frozen.out` + `t9-252-b2-252frozen.out` bằng script riêng `t5-253-xcheck-t9.py` → **23/23 PASS, 0 FAIL**.
- Khớp từng số, gồm: frozen main/live 91 mẫu (FREEZE.txt 19:11:29Z), first/last 17:40:40Z/19:10:51Z + 17:40:41Z/19:10:42Z, min 563.872/725.512, max 6.184.772/6.316.568, ceil 0/0, guard 0/1, load1max 14,25, bal==0 2/3 (cả tập đầy đủ cũng 2/3), B2 frozen 426 khối (giờ 17:166/18:228/19:32; top 12 comm KHÔNG có WebKitWebProces; first 17:40:49Z last 19:04:05Z), delta frozen→đầy đủ 32 spike (MainThread +10, hatch +8, WebKitWebProces +11, chrome/python3/find +1 mỗi loại).
- Lưu ý phương pháp: T9 đếm B2 frozen = 426 là ĐÚNG cho tập frozen (file `b2-spikes-FROZEN.log` — T5 kiểm trực tiếp: file này KHÔNG có spike WebKitWebProces nào); số đầy đủ 458 (§5a) là phần T5 hoàn chỉnh sau freeze — không mâu thuẫn. **Đính chính nháp của chính T5:** bản nháp đầu của script xcheck ghi nhầm top frozen có WebKitWebProces 11 (đó là số của tập frozen-T5 445, không phải frozen-T9 426) — đã sửa sau khi kiểm trực tiếp file FROZEN (full[:426] == frozen-file byte-wise theo từng khối).
- **Đối chiếu thêm với phân tích đầy đủ của T9-253 (viết 20:45Z, sau khi T5 đã đếm xong): KHỚP TỪNG SỐ** — `t9-253-analyze-252full.out` (main n=117, min 563.872 @18:35:48Z, max 6.184.772 @18:05:46Z, ceil 0, guard 0, load1max 14,25, bal==0=2), `t9-253-live-analyze-252full.out` (live n=117, min 725.512 @19:00:41Z, max 6.316.568 @18:05:41Z, ceil 0, guard 1, load1max 14,25, bal==0=3), `t9-253-b2-252full.out` (B2 458 khối, giờ 166/228/64, top 13 comm khớp §5a, first 17:40:49Z, last 19:34:20Z, load1 max 16,21, ps still top 0). Ba nguồn độc lập (T5 + T9-252 frozen + T9-253 full) đồng thuận toàn bộ số #62/#70.

## 6. Gate + vi phạm

- **0 vi phạm DECODE/W1 đợt này.** Gate kiểm 2 lần (cách 5 s) trước MỖI lần ghi (script `t5-253-gate.sh`, theo mẫu T10-251 — kiểm `W1-ACTIVE` tại repo-1 + hidden_files + round253-t4, và `DECODE-MEASURING` tại round253-t4 + hidden_files + repo-1): pre-scripts PASS 20:42:40Z, pre-fold PASS 20:44:39Z, pre-draft PASS 20:46:25Z, pre-pin214 PASS 21:40:48Z, pre-draft-update PASS 21:42:59Z, pre-submit PASS 22:24:52Z, pre-copy PASS 22:25:47Z. Không lần kiểm PASS nào THẤY marker HIỆN; 0 lần FAIL. **Lưu ý:** reboot #34 (21:38:36Z) giết sleep chờ freeze của T5 bằng SIGTERM (không phải vi phạm — T5 không ghi gì trong lúc đó; mọi lần ghi sau reboot đều gate-check lại).
- **Tự báo sơ suất thủ tục (T5):** lần ghi `.out` của script freeze B2 #63/live #71 lúc 22:23:50Z KHÔNG có gate-check mới ngay trước đó (gate gần nhất là pre-draft-update PASS 21:42:59Z). Kiểm hồi tố: cửa DECODE duy nhất của đợt (T4-253 ghi trong chain-t4.log) đóng 21:20:24Z — TRƯỚC gate 21:42:59Z; không marker nào hiện lúc gate pre-submit 22:24:52Z; không lần ghi nào khác của T5 rơi vào khoảng 21:42:59–22:24:52Z ngoài lần `.out` đó. KHÔNG có vi phạm nội dung (không lần ghi nào trong cửa) — chỉ thiếu một lần kiểm theo luật; ghi nhận để rút kinh nghiệm, không giấu.
- Không push, không release/tag, không code giả. Chỉ stage text (LIMITS + .done).

## 7. Nợ chuyển tiếp (cho T2-253 / T56-253 / T5-254 / parent)

- **Replay #215 + pin #215 FINAL → T5-254** (boot #215 còn sống lúc T5 nộp; replay #215 đang chạy lúc 21:42Z — xem §1d; pin #215 chỉ quan sát tới lúc nộp, 0 mẫu CEIL — xem §5c).
- **B2 #63 + live-check #71 (253, hoàn chỉnh) + RAM-min 253 đầy đủ → T5-254** (số frozen lúc nộp xem §5c — 2 boot #214 + #215).
- **(m) #214 FINAL + ENOSPC #213 FINAL → T2-253** (theo (m)-252; ENOSPC #213: open-252 4 @17:40:41Z, mid-252 81 @19:10:09Z, close-252 20:30Z thuộc T9-253; open-253 33 @20:43:22Z + relaunch-253 0 @21:40:42Z thuộc T9-253).
- **POSTBOOT #214 FINAL (poll1/poll2) → T56-253 / parent §14.2-253** (poll0 816 B md5 `aa41c080` exit=0 đã có; T56-253 poll sớm — bài học đợt 252 đã được làm theo).
- **Mẫu 169.860 kB đợt 210 (live, #144)** — parent quyết record-or-not (nợ đứng).

## 8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND253_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND253_T5_LIMITS.md.done`, 0 B) + `hidden_files/round253-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round253-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round253-t5/` (`t5-253-verify-replay.py` + `t5-253-verify-replay.out` 61 PASS/0 FAIL, `t5-253-pin213.py` + `t5-253-pin213.out` 33 PASS/0 FAIL, `t5-253-pin214.py` + `t5-253-pin214.out` 28 PASS/0 FAIL, `t5-253-finalize-214.py` + `t5-253-finalize-214.out` 24 PASS/0 FAIL, `t5-253-b2-live.py` + `t5-253-b2-live.out` 35 PASS/0 FAIL, `t5-253-b2-live-253.py` + `t5-253-b2-live-253.out` 9 PASS/0 FAIL, `t5-253-fold.py` + `t5-253-fold.out` 14 PASS/0 FAIL + `fold-253.out`/`fold-253-2.out` (= fold-idem, md5 `6d9c3c49`) + `ledger-now-253.jsonl` (md5 `ff0cbd72`), `t5-253-xcheck-t9.py` + `t5-253-xcheck-t9.out` 23 PASS/0 FAIL, `t5-253-gate.sh`, `DRAFT-LIMITS.md`).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round253-t5/stage-note-253.txt`.
- Kiểm ổn định sau khi ghi: GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
