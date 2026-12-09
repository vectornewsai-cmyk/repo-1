# PHASE9_ROUND249_T5_LIMITS.md — Luồng REPLAY/PIN (đợt 249)

Đợt 249 (Editing Core — đợt thứ 57 thực chạy theo hướng mới). Mở đợt: 08:35:51Z 07/12/2026 (15:35:51 +07). Hạn cứng: 11:35:51Z (18:35:51 +07). Luồng T5 (replay/pin) nộp cờ lúc ~09:29Z (trước mốc nộp sớm ~10:35Z); **bổ sung §7 sau reboot #208→#209 (09:57:31Z, lần 28) rồi đóng cờ cuối lúc ~10:00Z** — mọi lần ghi đều kiểm gate trước (xem §6).

Nguồn quyết: aggregate-248 bản parent **109.300 B / `a1ce72bd`**, 381 dòng, 17 bullet (a)–(q), (q) parent-248 = 31 (kiểm trực tiếp trên đĩa lúc mở ~08:39Z và lúc đóng cờ — KHÔNG đổi). GAP lúc mở: **1.892.483 B / `d4d7cb17`**; lúc T5 đóng cờ: **1.912.569 B / `9fa56c74`** (+20.086 B — T01-249 append §176 lúc 08:42Z, gate CLEAR, trích §14.2-248 bản parent thật — hợp lệ, không phải thay đổi ngoài; xem §7).

Boots đợt này: **#207** btime 1796621179 = 05:26:19Z, boot_id `e6adf81d-9fc8-4968-81e2-56c09a163c93` — **CHẾT 07:39:45Z** (btime boot kế tiếp), **sống 8.006 s** (2h13m26s); **#208** btime 1796629185 = 07:39:45Z, boot_id `2f550321-ce94-4ef7-8f3d-235fe862b5a3` — boot hiện tại lúc T5 đóng cờ (kiểm trực tiếp `/proc/stat` btime + `boot_id`). **Reboot #207→#208 lúc 07:39:45Z, TRƯỚC khi mở đợt 56m06s, lần thứ 27** (theo chuỗi — #206→#207 lần 26 ở (g)-248; T01-249 §4 xác nhận số thứ tự; xảy ra 13m45s SAU khi parent đóng đợt 248). Vì #207 ĐÃ CHẾT trước khi mở đợt nên mọi phán quyết về #207 giờ FINAL-eligible. **BỔ SUNG SAU KHI GHI CỜ (xem §7): #208 CHẾT 09:57:31Z (reboot #208→#209 lần 28 — TRẦN cả đời, replay không chạy lần nào); boot hiện tại lúc đóng cờ cuối là #209** (btime 1796637451 = 09:57:31Z, boot_id `57e4b5f6-f22d-460b-bbed-e8e319ff3079` — kiểm trực tiếp `/proc/stat` + `boot_id` lúc ~09:59Z).

**Tóm tắt verdict (đề xuất — parent quyết FINAL ở §14.2-249):** Replay **#207 = FULL — ĐỀ XUẤT** (fingerprint 1.519 dòng + tail history 4/4 + quan sát trực tiếp lúc cài + POSTBOOT PASS đã FINAL; **hạn chế nêu rõ ở §1d: KHÔNG có đối chiếu từng gói ở mức dpkg-log** vì không có bản sao đóng băng — parent có thể hạ verdict; §1). **Chuỗi FULL: #205 FULL → 1; #206 FULL → 2; #207 FULL → 3 (nếu parent chấp nhận; nếu hạ xuống KĐDK thì GIỮ 2).** Pin-cuối **#207 = KHÔNG GHIM — ĐỀ XUẤT** (cắt ĐẦY ĐỦ 238 mẫu, 0 mẫu CEIL, max 96,85% CEIL, mẫu cuối gap 598.128 kB, tái ghim 95 s ≫ đuôi off40 29/33 s, burst cần 2,24×/1,97× burst-max; §2). **E-247: KHÔNG có lần ghìm mới trên #207** (0 mẫu CEIL trong 238 mẫu) — **tổng lần ghìm GIỮ 10; E-247 VẪN MỞ** (§3). **Fold GIỮ #17** (kiểm lần thứ 35 — §4). **libevent-2.1-7: KHÔNG đếm được lần 36 đợt này** (cell #208 TRẦN, replay chưa chạy — xem §4; số đứng GIỮ 35). **B2 #58 (248, HOÀN CHỈNH) = 392 spike; live-check #66 (248, HOÀN CHỈNH) = KHÔNG ĐẠT** (tổng live 6.732 — §5). **T5 tự báo 0 vi phạm DECODE/W1 đợt này** — gate đã chặn đúng 1 lần viết (08:46:43Z) + T5 chờ 2.341 s cho cửa DECODE P3-249 đóng (§6). **Xung đột đánh số B2/live-check — parent quyết (xem §5):** brief giao "#59/#67" theo handoff T9-248, nhưng tiền lệ 3 đợt + draft T9-249 đều cho số hoàn chỉnh đợt 248 là **#58/#66**; #59/#67 là số ĐÔNG BANG đợt 249 (T9-249 chưa freeze lúc T5 đóng cờ — TBD).

## 1. Verdict: REPLAY #207 = FULL — ĐỀ XUẤT

### 1a. Watcher-248 quan sát TRỰC TIẾP + poller T4-248 (script `t5-249-verify-replay.py`, 20 PASS/0 FAIL)

- **Watcher-248 (T56-248, 30 s, 144 poll VIẾT + 94 dòng poll BỎ QUA trong cửa W1/DECODE = 238 poll đã lấy trên #207, 05:41:05–07:40:05Z):** init dpkg **1.519 dòng md5 `dbbb2b8d`** (đóng băng từ 05:37:41Z) → **mọi poll viết đều 1.519/`dbbb2b8d`, apt=[], cache 175, lists 39, gst_sys 269** (không đổi suốt 1h59m). 4 lần bỏ qua (6 + 75 + 6 + 7 dòng, trong cửa DECODE S1/D1 + W1a/W1b đợt 248 — giá trị các poll bị bỏ qua KHÔNG được ghi lại; trạng thái đóng băng được kẹp bởi poll viết trước/sau mỗi lần bỏ qua, không có đoạn mù nào sau khi cài xong ngoài các cửa đó).
- **Đính chính đếm poll của T01-249 §1:** T01 ghi "147 poll boot=e6adf81d" — SAI NHẸ: 147 là số dòng khớp chuỗi `boot=e6adf81d` (gồm 3 dòng header START/REPLAY_DONE/OBSERVE-ONLY); **poll viết thật = 144** (T5 đếm trực tiếp từng dòng: 153 dòng tổng − 9 dòng không-phải-poll). Không ảnh hưởng verdict (mọi poll đều 1.519/`dbbb2b8d`).
- **Cửa sổ cài: 05:35:40Z (entry đầu "startup packages configure") → 05:37:41Z (entry cuối "status installed libc-bin"), boot+9m21s..+11m22s** (T56-248 §1 — từ `dpkg.log` live lúc #207 còn sống). T5-248 §7 quan sát live lúc 06:28:43Z: installs **05:36:00–05:37:41Z, 220 dòng `status installed` / 179 gói duy nhất (== #199/#205)**.
- **Không có quan sát trực tiếp LÚC CÀI ở mức poll-by-poll như #206** (watcher-247 theo dõi #206 từ 03:33:08Z trong lúc cài; watcher-248 spawn 05:41:05Z — SAU khi #207 cài xong 05:37:41Z, chỉ thấy trạng thái ĐÃ ĐÓNG BĂNG). Bù lại: T01-248 selfcheck **05:42:34Z** (lib 6/6, GST 1624/269, dpkg 1.519 md5 `dbbb2b8d`, cache 175, lists 39 — khớp từng số với watcher) + T5-248 quan sát live 06:28:43Z + watcher 238 poll đóng băng — ba lớp quan sát độc lập cùng kết quả.

### 1b. Tail history — 4/4 transaction cuối KHỚP #199 và #205

- Nguồn: `round248-t4/apt-history-before-attempt1-e6adf81d.txt` (T4-248 copy `tail` của `/var/log/apt/history.log` trước attempt1 — 20 dòng, 4 Start-Date cuối, 05:37:35–05:37:40Z; file attempt2 byte-identical, md5 `972cf341`).
- 4 transaction cuối #207 (cùng gói, cùng phiên bản, cùng thứ tự): `xfonts-scalable:amd64 (1:1.0.3-1.3)` 05:37:35Z → `gstreamer1.0-tools:amd64 (1.24.2-1ubuntu0.2)` 05:37:36Z → `libjavascriptcoregtk-6.0-1:amd64 (2.52.6-0ubuntu0.24.04.2)` 05:37:39Z → `libwebkitgtk-6.0-4:amd64 (2.52.6-0ubuntu0.24.04.2), xdg-dbus-proxy:amd64 (0.1.5-1ubuntu0.2, automatic)` 05:37:40Z — **KHỚP TỪNG GÓI với 4 transaction cuối của #199** (`apt-history-199-live-1225Z.txt`, 52 Start-Date, 11:54:27–11:54:43Z 06/12) **và của #205** (`apt-history-205-live-final.txt`, 52 Start-Date, 23:53:38–23:54:06Z 06/12).

### 1c. Fingerprint + POSTBOOT — trạng thái cuối KHỚP #199/#205

- **dpkg log 1.519 dòng trên cả ba boot:** #199 (snapshot `round244-t5/dpkg-log-199-live-1225Z.txt`), #205 (`round246-t5/dpkg-log-205-live-final.txt`), #207 (watcher 238 poll + T01 selfcheck + T5-248 live — đồng thuận 1.519, md5 `dbbb2b8d`; md5 khác #199/#205 chỉ do timestamp cài khác nhau, nội dung đếm dòng trùng khớp).
- **POSTBOOT #207 = PASS (parent ĐÃ FINAL ở (g)-248 — T5 chỉ kiểm lại file):** 3 poll byte-identical, **816 B, md5 `fdda071513619c5f492f04b26246add7`** (`t56-postboot-poll0/poll1-e6adf81d.log` + `t5-postboot-poll0-e6adf81d.log` trong `round248-t56/`, 05:41:06Z/05:41:19Z/05:44:29Z) — 13/13 package cần thiết có mặt sau replay.
- **Cache sống qua reboot — mẫu thứ 5:** #207 cache **175 .deb** (watcher init + mọi poll đều 175), lists 39 (36 entry thật, gồm 2 entry `cli.github.com_*` mới so với 34 thật của #205), gst_sys 269 — khớp #199/#204/#205/#206; tương quan cache-175 ↔ có replay đứng vững (F-247-T56-9). Ngược lại #208 cache **0** (xem §4/§7).

### 1d. Hạn chế nêu rõ — vì sao verdict là ĐỀ XUẤT có caveat, không phải FULL tuyệt đối như #205

- **KHÔNG có bản sao đóng băng dpkg log #207 trên đĩa** (grep toàn bộ `round248-*`: không file nào tên `dpkg-log-207*`/`dpkg-log-e6adf81d*`; md5 `dbbb2b8d` chỉ xuất hiện trong `replay-watch-248.log`, `t5-248-verify-replay.out` và `selfcheck-postboot-248t01-boot-e6adf81d.txt`; `/var/log/dpkg.log` live hiện tại là của #208 — 2 dòng). Không luồng nào copy log #207 trước reboot 07:39:45Z — log reset theo boot, nội dung #207 đã mất. **Cùng hạn chế như #206** (parent đã chấp nhận ở (f)-248).
- Hệ quả: **KHÔNG đối chiếu được từng gói ở mức dpkg-log** như #205 (T5-247 §1a: missing=[], extra=[], thứ tự == #199). Bằng chứng T5-249 dùng: (i) fingerprint số dòng 1.519 (trùng khớp tuyệt đối 3 boot), (ii) tail history 4/4 khớp, (iii) 3 lớp quan sát trực tiếp lúc boot còn sống (watcher 238 poll + T01 selfcheck + T5-248 live — khớp từng số), (iv) POSTBOOT 13/13 PASS (parent FINAL). Replay chạy từ cùng seed os-intent + cùng cache 175 (ledger ts không đổi — §4); một tập cài khác mà vẫn cho đúng 1.519 dòng + đúng tail-4 + đúng postboot là cực kỳ khó xảy ra — nhưng T5 KHÔNG khẳng định từng gói, parent quyết có chấp nhận mức bằng chứng này cho FULL hay hạ xuống KĐDK.
- **Chuỗi FULL sau đợt này:** #198 FULL → 1; #199 FULL → 2 (CHÍNH THỨC, (f)-245); #200 KĐDK → GIỮ 2; #201 KĐDK → GIỮ 2; #202 KHÔNG CHẠY → ĐỨT VỀ 0 (CHÍNH THỨC, (f)-246); **#205 FULL → 1** (CHÍNH THỨC, (f)-247); **#206 FULL → 2** (CHÍNH THỨC, (f)-248); **#207 FULL → 3 (ĐỀ XUẤT — nếu parent chấp nhận; nếu hạ KĐDK thì GIỮ 2)**.
- Chuỗi repair toàn cục GIỮ 12 (không có sự kiện repair nào trên #207 — ledger ts không đổi, xem §4).

### 1e. Kẹp hai đầu — replay hoàn thành TRƯỚC mọi cửa DECODE/W1 đợt 248

- Cửa sổ cài 05:35:40–05:37:41Z nằm TRƯỚC cửa DECODE đợt 248 (S1 05:46:02–05:49:04Z; D1 05:49:48–06:27:44Z) và trước mọi cửa W1 đợt 248 (W1a 06:59:24–07:02:05Z; W1b 07:03:25–07:06:54Z). Không chồng lấn cửa nào. Trạng thái sau-cài được kẹp nhiều lớp: T01 selfcheck 05:42:34Z + watcher 238 poll đóng băng (05:41:05–07:40:05Z) + POSTBOOT 3 poll byte-identical (05:41:06–05:44:29Z) + T4 `apt-history-before-attempt1/2-e6adf81d.txt` (4 transaction cuối) + T5-248 live 06:28:43Z.

## 2. Pin-cuối #207 — KHÔNG GHIM — ĐỀ XUẤT

Boot #207 CHẾT 07:39:45Z (btime #208 = 1796629185), sống 8.006 s — nên pin-cuối phán được FINAL. T5 đếm độc lập từ 2 sampler T9-248 (script `t5-249-pin207.py`, **34 PASS/0 FAIL**) và đối chiếu với T9-249 khi T9-249 công bố `t9-249-pin207.out` — **KHỚP TỪNG SỐ** (xem §2c). Khác #206: cả hai sampler chạy XUYÊN freeze tới sát lúc chết (không có đợt giám sát chết sớm như #206).

### 2a. Cắt ĐẦY ĐỦ (2 sampler, boot đã chết) — 0 mẫu CEIL trong 238 mẫu, đuôi mù ~0 s

| | T9-248 main | T9-248 live |
|---|---|---|
| n / khoảng | 119, 05:41:51Z–07:39:56Z | 119, 05:41:51Z–07:39:52Z |
| CEIL-samples | 0 | 0 |
| maxbal | 6.240.648 (**96,85%**) | 6.240.648 (**96,85%**) |
| minavail | 376.140 @07:36:56Z | 405.284 @07:36:52Z |
| first | 05:41:51Z bal 3.993.412 avail 2.134.408 load1 3,88 | 05:41:51Z bal 3.993.412 avail 2.121.056 load1 3,88 |
| last | **07:39:56Z bal 5.845.696 (90,72%) avail 763.548 load1 0,08 gap 598.128** | **07:39:52Z bal 5.845.696 (90,72%) avail 727.136 load1 0,08 gap 598.128** |
| max-rise | 378.972 kB/phút (05:47:51→05:48:51Z) | 378.972 kB/phút (05:47:51→05:48:51Z) |
| max-fall | −1.769.472 kB/phút (07:01:56→07:02:56Z) | −1.719.564 kB/phút (07:01:52→07:02:52Z) |
| last-pair-rise | **+120.968 kB/phút (ĐANG LEO vào lúc mẫu cuối)** | **+120.968 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **−11 / 22 / 29 s** | **−7 / 26 / 33 s** |
| tái ghim (max-rise) | **95 s = 3,3× đuôi off40** | **95 s = 2,9× đuôi off40** |
| tái ghim (last-pair-rise) | 297 s | 297 s |
| burst cần / burst-max #173 | **20.625,1 kB/s = 2,24×** | **18.125,1 kB/s = 1,97×** |
| bal≥6M | 6 (07:29:56–07:36:56Z) | 6 (07:29:52–07:36:52Z) |
| CEIL runs | [] | [] |

- **UNION n=238, CEIL-samples=0, maxbal=6.240.648, minavail=376.140.**
- **Đầu đời mù 932 s** (sinh 05:26:19Z → mẫu đầu 05:41:51Z; wall-corrected ~899 s) — không ảnh hưởng pin-cuối (chỉ xét cuối đời).
- **Đuôi mù cuối đời ~0 s (naive ÂM):** mẫu cuối main 07:39:56Z / live 07:39:52Z — đóng dấu SAU btime chết 07:39:45Z 11 s / 7 s; poll watcher cuối 07:40:05Z — sau btime 20 s. Đây là lệch đồng hồ tường (đồng hồ #207 chạy NHANH ~33 s theo lệ đứng T01-247 §9 — T01-249 §9 xác nhận lại: poll cuối wall 07:40:05Z ≈ true ~07:39:32Z, 13 s TRƯỚC reboot). Đuôi off33/off40 = 22/26 s và 29/33 s là ước lượng true-time nhất quán với quy ước đứng — đuôi THỰC ~22–33 s, ngắn hơn mọi đuôi từng đo nếu tính theo khung naive (đuôi #200 naive 11 s là ngắn nhất trước đây theo khung naive; theo khung off40, đuôi #207 29/33 s DÀI HƠN 11 s đó — T5 trình cả hai khung, không gộp thành một câu "ngắn nhất"). Dù theo khung nào, đuôi cũng chỉ vài chục giây — nhỏ hơn 2 bậc so với đuôi #206 (1.220 s).
- **Diễn biến cuối đời:** balloon leo lên ≥6M lần đầu 07:29:56Z, đạt đỉnh 6.240.648 (96,85%) lúc 07:36:56Z, rồi **XẢ −602.372 kB trong 1 phút** (07:36:56Z → 07:37:56Z: 6.240.648 → 5.638.276 — cả hai sampler cùng giá trị), sau đó leo lại +86.452 rồi +120.968 kB/phút trong 2 phút cuối tới mẫu cuối 5.845.696. Balloon **KHÔNG chạm trần lần nào trong 238 mẫu**; 6 mẫu ≥6M đều trong dải 07:29:56–07:36:56Z.
- **Đính chính số xả của T9-249 draft §3.1/§4.1:** T9 ghi "−602.408 kB" — SAI 36 kB; đúng là **−602.372 kB** (6.240.648 − 5.638.276, T5 kiểm trực tiếp từ cả hai log). Không ảnh hưởng verdict nào.

### 2b. Áp tiêu chí (C1–C4) — verdict KHÔNG GHIM

- **(C1)** Mẫu cuối dưới CEIL với gap ĐÁNG KỂ (**598.128 kB = 9,28% CEIL** — lớn hơn gap #206 3.620 kB ~165×) NHƯNG đang LEO (+120.968 kB/phút) — không thỏa trọn nhánh KHÔNG GHIM (gap đáng kể + đang rơi/đứng); cũng không thỏa nhánh GHIM (gap ≠ 0, chưa từng chạm CEIL trong 238 mẫu). Hướng KHÔNG GHIM-leaning, cần C2/C3 quyết (cùng cách đọc của T9-249 draft §3.1).
- **(C2)** Tái ghim ở max-rise: **95 s ≫ đuôi off40 29/33 s (2,9–3,3×)**; ở last-pair-rise: 297 s ≫ đuôi — balloon KHÔNG thể tái ghim trong đuôi mù ở bất kỳ tốc độ leo nào quan sát được trên chính boot này (ngược hẳn #206: 1 s ≪ 1.260 s).
- **(C3)** Burst cần 20.625,1/18.125,1 kB/s = **2,24×/1,97×** burst-max #173 (9.200 kB/s) — cần một burst nhanh hơn bất kỳ burst nào từng quan sát ở CẢ HAI sampler (ngược #206: 0,00×).
- **(C4)** Verdict KHÔNG GHIM đứng ở mọi offset 33–40 s (đuôi off33 22/26 s → tái ghim 95 s = 4,3×/3,7×; đuôi off40 29/33 s → 3,3×/2,9×) — ổn định. Ngay cả với đuôi generous nhất (off40 33 s) và tốc độ leo nhanh nhất từng thấy trên boot này (378.972 kB/phút), balloon vẫn cần 95 s — gấp ~3× đuôi.
- **Caveat trình đủ để parent quyết:** mẫu cuối đang leo +120.968 kB/phút (không rơi/đứng như #205 — mẫu cuối #205 đứng yên). Nếu parent thấy nhánh (C1) chưa đủ vì đang leo, có thể hạ xuống KĐDK — nhưng C2 (95 s ≫ 29/33 s, biên ~3×) + C3 (burst > max ở cả hai sampler) là hai tiêu chí độc lập cùng hướng KHÔNG GHIM, và đuôi mù chỉ ~30 s nên không có chỗ cho một lần chạm-trần-rồi-xả kín đáo nào ngoài mẫu cuối đã quan sát. **Đề xuất parent: KHÔNG GHIM.**

### 2c. Đối chiếu T9-249 — KHỚP TỪNG SỐ

- T9-249 công bố `t9-249-pin207.py` + `t9-249-pin207.out` (trước khi T5 chạy script chính thức). T5 tính độc lập bằng script riêng (`t5-249-pin207.py`, 34 PASS/0 FAIL): **n=119/119, UNION 238, CEIL 0/0 (UNION 0), maxbal 6.240.648, minavail 376.140/405.284, mẫu cuối 5.845.696 gap 598.128, max-rise 378.972, max-fall −1.769.472/−1.719.564, last-pair-rise 120.968, đuôi naive −11/−7 s, off40 29/33 s, tái ghim 95 s, burst 20.625,1/18.125,1 kB/s, runs [], bal≥6M 6/6 — KHỚP TỪNG SỐ với `t9-249-pin207.out`** (cùng script phân tích, cùng nguồn log — T5 đếm lại độc lập từng con số trước khi đọc file out của T9; xem §7).
- **Ghi chú nhỏ về nhãn trong file out của T9:** `t9-249-pin207.out` ghi header "== T9-247 main/live (#207) ==" — NHÃN SAI (log là của T9-248, sampler pid 12805/12806); số liệu đúng, chỉ sai nhãn — T5 ghi rõ để parent/T10 không nhầm nguồn log.
- **T9-249 CHƯA nộp LIMITS lúc T5 đóng cờ** (chỉ có `DRAFT-LIMITS.md`, chưa có `docs/PHASE9_ROUND249_T9_LIMITS.md`) — verdict pin-cuối/E-247 của T9 trong bản draft KHỚP T5 từng số, nhưng bản FINAL của T9 chưa có; parent quyết FINAL.

### 2d. Vì sao sampler KHÔNG chết sớm như #206 — đuôi mù chỉ ~30 s

- **Sampler T9-248 (main pid 12805 / live pid 12806) mẫu cuối 07:39:56Z/52Z; watcher-248 (pid 10121) poll cuối 07:40:05Z (wall); driver T9-248 (pid 12808) mid-248 07:07:16Z rồi im (close-248 08:30Z không bao giờ chạy trên #207 vì reboot 07:39:45Z giết driver trước).** Cả sampler + watcher sống tới sát lúc chết — ngược hẳn #206 (sampler ngừng 05:05:59Z, watcher chết ~05:06:25Z, cả hai trước reboot 20 phút do sự kiện runtime). Nhờ đó đuôi mù #207 chỉ ~22–33 s (true-time), thay vì 1.220 s như #206.
- **B2watch T9-248 (pid 12807) ngừng ghi 07:04:42Z** (spike cuối; log md5 không đổi sau freeze — xem §5). Không xác định được b2watch chết hay chỉ hết spike (sampler load1 < 3,0 suốt sau đó — xem §5).

## 3. E-247 — KHÔNG CÓ LẦN GHÌM MỚI TRÊN #207; VẪN MỞ, TỔNG GIỮ 10

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242 — T5 áp nguyên văn)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ 31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN). Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1 trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần).

### 3a. Trên #207 — KHÔNG có lần ghìm mới

- **0 mẫu CEIL trong 238 mẫu (119 main + 119 live); max 96,85% CEIL — chưa chạm trần lần nào.** 6 mẫu ≥6M (07:29:56–07:36:56Z) đều dưới CEIL, balloon xả ngay sau đỉnh (−602.372 kB trong 1 phút — xem §2a). Không có chuỗi CEIL liên tiếp nào trên cả hai sampler — không thỏa chuẩn lần ghìm ở bất kỳ điểm nào.
- **Tổng lần ghìm GIỮ 10** (#176/#177/#178/#180/#187/#194/#195 + #199 thứ 8 + #200 thứ 9 + **#206 thứ 10 — parent đã CHẤP NHẬN ở (f)-248**). E-247 VẪN MỞ (parent (f)-248: tổng 9 → 10, E-247 VẪN MỞ — T5 không tự đóng E-247).

### 3b. Trên #208 (mới) — chưa có dữ kiện

- Sampler T9-249 trên #208 (khởi động 08:40:24Z, boot_id `2f550321-…`): đã chạy tới lúc #208 chết 09:57:31Z (mẫu cuối 09:57:28Z); sampler nay chạy trên #209 (mẫu đầu 09:59:20Z). **Chưa phán gì về #208** (boot đã chết TRẦN — xem §7); T9-249/T5-250 theo dõi #209 tiếp.

## 4. Fold — kiểm lần thứ 35, FOLD GIỮ #17 (ledger KHÔNG đổi); libevent KHÔNG đếm được lần 36

Live ledger lúc fold (~09:27Z): `/var/lib/hatch/os-intent/ledger.jsonl`, 3.107 B, md5 `ff0cbd72` — **BYTE-IDENTICAL với ledger-now-248.jsonl**; ts **1796433683** (= 2026-12-05T01:21:23Z — KHÔNG ĐỔI so với fold-248; replay #207 ĐẦY ĐỦ cũng không đổi ts, như #198/#199/#200/#205/#206), added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #17: so sánh tập added 249 vs 248 = bằng nhau từng gói và cùng thứ tự, removed [] cả hai), sha256 field VẮNG trong JSON. Fold trên bản sao (snapshot → fold, tái tạo từ định dạng `install <added joined by space>\nremove <removed joined by space>\n` của fold-248.out): fold output **byte-identical với fold-248.out** (2.686 B, md5 `6d9c3c49`); re-fold byte-identical (xem `hidden_files/round249-t5/fold-249.out`, `fold-249-2.out` (= fold-idem), `ledger-now-249.jsonl`). Tự kiểm phương pháp: tái tạo fold từ ledger-now-248.jsonl cho đúng md5 `6d9c3c49` — KHỚP. **Ledger SỐNG QUA reboot #207→#208** (md5 không đổi — `/var/lib/hatch` persistent, khác với `/var/log/dpkg.log` bị reset theo boot).

**Ts ledger KHÔNG ĐỔI 1796433683** và **tập added không đổi** — không có trạng thái ledger mới; theo tiền lệ T5-228, **đây KHÔNG phải fold mới — FOLD GIỮ #17**. T5 ghi rõ cả hai số (ts không đổi + tập không đổi) để parent/T10 đối chiếu — không giấu ts sau lưng fold output (fold output không chứa ts nên byte-identical).

**Ghi chú đếm:** T5 đếm theo số lần kiểm (248 = lần 34, **249 = lần 35**); số fold (#17) theo trạng thái ledger; cả hai đều ghi rõ để parent/T10 đối chiếu. **Chuỗi repair toàn cục GIỮ 12 (xem §1d; #207 không có sự kiện repair).**

## 4b. libevent + quan sát RAM-min (quan sát, KHÔNG phán)

- **libevent-2.1-7 trên #208: KHÔNG ĐO ĐƯỢC ĐÚNG PHƯƠNG PHÁP đợt này — số đứng GIỮ 35 (không tăng lên 36).** `apt-cache policy libevent-2.1-7` trên #208 trả về stdout RỖNG, exit 0 (T5 chạy 2 lần độc lập, cùng kết quả) — vì cell #208 TRẦN: `/var/lib/apt/lists/` chỉ có **2 entry thật** (`cli.github.com_*` InRelease + Packages), `/var/log/dpkg.log` chỉ 2 dòng, cache **0 .deb**, replay CHƯA CHẠY (T01-249 §3 — xem §7). Gói libevent hoàn toàn chưa biết trên cell này (không phải "Candidate: (none)" như trên cell đã provisioning) — **đây KHÔNG phải lần xác nhận NO candidate đúng phương pháp** (T5-248 §5: đo trên cell ĐÃ PROVISIONING, lists 36 entry thật). T5 ghi rõ kết quả thô + lý do không đếm, để parent/T10 không tưởng số 36 đã đạt. Khi #208 (hoặc boot kế tiếp) provisioning xong, đo lại mới tính. **BỔ SUNG: #208 đã CHẾT TRẦN 09:57:31Z (reboot lần 28 — xem §7), không bao giờ provisioning — lần 36 vẫn chờ một boot đã provisioning (hiện là #209).**
- **RAM-min đợt 248 (cửa sổ đầy đủ — quan sát):** minavail #207 = **376.140 kB** (main, @07:36:56Z, bal 6.240.648, load 0,35) / **405.284 kB** (live, @07:36:52Z, bal 6.240.648, load 0,29) — **KHÔNG phải kỷ lục** (cao hơn kỷ lục mới 163.380 kB (live, (f)-248) 212.760 kB main / 241.904 kB live; cao hơn cả kỷ lục cũ 180.792 kB). Cả hai mẫu đều sau freeze T9-248 (07:07:50Z) nhưng trong cửa sổ đợt 248 — cùng mẫu đính chính như B2 #57 / RAM-min 247 (T9-248 §11). Bands RAM<512k: main 6 mẫu (2 dải: 07:29:56–07:32:56Z n=4; 07:35:56–07:36:56Z n=2), live 6 mẫu (cùng 2 dải, −4 s); <300k: 0/0. Max avail cửa sổ đầy đủ đợt 248: 3.974.604 kB main / 3.974.752 kB live (@05:45:51Z — KHÔNG ĐỔI so với bản frozen, max nằm trong tập frozen). T5 CHỈ GHI NHẬN, KHÔNG tuyên kỷ lục — T9-249 §2 đồng thuận từng số.
- **Cache sống qua reboot — số của watcher (T5 không tự đo):** cache #207 = **175 .deb** (watcher-248 init 05:41:05Z + mọi poll, cả hai đều 175); cache #208 = **0 .deb** (watcher-249 init 08:44:02Z — T01-249 §3). Giả thuyết (g)-246 đứng: 5 boot cache-175 (#199/#204/#205/#206/#207) đều có replay chạy; 4 boot cache-0 (#196/#201/#202/#208) đều không có replay lúc đo.

## 5. B2 #58 (248, HOÀN CHỈNH) + live-check #66 (248, HOÀN CHỈNH) — đếm độc lập, KHỚP T9

**XUNG ĐỘT ĐÁNH SỐ — parent quyết ở §14.2-249 (T5 KHÔNG tự đổi số):** Brief giao cho T5-249 là "B2 #59 + live-check #67", theo handoff T9-248 §11 ("B2 #59 + live-check #67 (T9-249, từ log T9-248 sau freeze)"). Nhưng TIỀN LỆ 3 đợt liên tiếp cho thấy số GAN THEO ĐỢT, hoàn chỉnh đợt sau giữ NGUYÊN số đông bang: T9-246 §5/§11 (#55 = 245 hoàn chỉnh 718; #56 = 246 đông bang 464) → T9-247 §5/§11 (#56 = 246 hoàn chỉnh 520; #57 = 247 đông bang 416) → T9-248 §5/§11 (#57 = 247 hoàn chỉnh 427; #58 = 248 đông bang 392). Theo tiền lệ này, số hoàn chỉnh đợt 248 là **#58 (B2) / #66 (live-check)** — đúng như draft T9-249 §5 ("B2 #58 (đợt 248, cửa sổ đầy đủ): 392"; "Live-check #66 (đợt 248, cửa sổ đầy đủ): KHÔNG ĐẠT"). Dòng handoff của T9-247 ("live-check #66 + B2 #58 (T9-248, từ log T9-247 sau freeze)") và T9-248 ("B2 #59 + live-check #67...") đều mắc CÙNG lỗi lệch +1: chúng nêu số ĐÔNG BANG của đợt KẾ TIẾP thay vì số HOÀN CHỈNH cần làm từ log sau freeze. T5-249 báo cáo theo TIỀN LỆ (#58/#66 cho đợt 248 hoàn chỉnh); **#59/#67 là số ĐÔNG BANG đợt 249** — T9-249 chưa freeze lúc T5 đóng cờ nên TBD (xem cuối §5). Parent quyết giữ tiền lệ hay theo brief.

### 5a. B2 #58 (đợt 248, cửa sổ đầy đủ [05:35:51Z, 08:35:51Z]) = 392 spike — HOÀN CHỈNH (quan sát được)

- Nguồn: log T9-248 `b2-spikes.log`, md5 `c8523929` — **byte-identical với FROZEN** (0 spike mới sau freeze 07:07:50Z). Script `t5-249-b2-live.py` (**23 PASS/0 FAIL** — tính cả live-check §5b).
- Theo giờ: 05:xx **89**, 06:xx **298**, 07:xx **5**. Theo top comm: chrome **207**, WebKitWebProces **83**, python3 **51**, hatch **23**, MainThread **18**, find **6**, privsep-test-fu **3**, ffmpeg **1**. `ps still top` = 0. Theo boot: **#207 392** (tổng 392 — KHỚP). Spike đầu 05:41:51Z, cuối 07:04:42Z; load1 max (watcher) 8,89.
- **Đối chiếu T9:** T9-249 `t9-249-b2-248full.out` (total spikes 392; by hour 89/298/5; by top comm chrome 207 / WebKitWebProces 83 / python3 51 / hatch 23 / MainThread 18 / find 6 / privsep-test-fu 3 / ffmpeg 1; by boot e6adf81d 392) — **KHỚP TỪNG SỐ**.
- **Caveat (ghi rõ, như #57):** (i) Đầu đợt mù 6 phút (05:35:51–05:41:51Z, b2watch T9-248 chưa chạy — reboot 05:26:19Z giết b2watch T9-247 ~05:06Z); (ii) b2watch ngừng ghi 07:04:42Z — khoảng 07:04:42–07:39:45Z (35 phút): sampler load1 < 3,0 trong cả 72 mẫu (36 main + 36 live; max 2,64 main / 2,87 live) nên không spike nào được kỳ vọng theo tiền lệ #57 — NHƯNG b2watch poll mỗi 2 s, sampler mỗi 60 s: spike ngắn giữa hai mẫu sampler có thể lọt — 392 là số spike QUAN SÁT ĐƯỢC, không phải số đã chứng minh đầy đủ; (iii) khoảng 07:39:45–08:35:51Z (56 phút, trên #208): b2watch T9-248 chết theo reboot, b2watch T9-249 chỉ chạy từ 08:40:24Z (sau khi cửa sổ đóng) — hoàn toàn không quan sát được.

### 5b. Live-check #66 (đợt 248, cửa sổ đầy đủ) = KHÔNG ĐẠT — HOÀN CHỈNH

- Live 119 mẫu trong cửa sổ đợt 248 (frozen 86 + sau freeze 33, 07:07:52–07:39:52Z); max avail **3.974.752 kB** (#207 @05:45:51Z) = **63,2% GUARD** (6.291.456 kB — KHÔNG ĐỔI so với bản frozen, max nằm trong tập frozen). **0/119 mẫu ≥ GUARD.** **Tổng live = 6.699 + 33 = 6.732** (sau khi hoàn chỉnh #66).
- **Đối chiếu T9:** T9-249 `t9-249-live-analyze-248full.out` (n=119, min 405.284, max 3.974.752, guard=0, <512k 6, bal≥6M 6) + draft §5 ("Live-check #66... KHÔNG ĐẠT... Tổng live = 6.699 + 33 = 6.732") — **KHỚP TỪNG SỐ**.
- **Caveat:** live 07:39:52–08:35:51Z không quan sát được (sampler chết theo reboot; sampler mới chỉ chạy từ 08:40:24Z, sau khi cửa sổ đóng) — 119 là số mẫu QUAN SÁT ĐƯỢC.
- **Birefnet: 0 WOULD-FIRE, tổng FIRE GIỮ 2** (không có `birefnet-trigger.log` trong `autotrigger-live/round248-t9/`; 119/119 mẫu live đợt 248 đều `trigger=watch consec=0` — kiểm trực tiếp).
- **B2 #59 + live-check #67 (đợt 249, ĐÔNG BANG): TBD** — T9-249 chưa freeze lúc T5 đóng cờ (~09:30Z; không có file `*-FROZEN.*` trong `round249-t9/`, chỉ có `DRAFT-LIMITS.md`). T5-250/T9-250 hoàn chỉnh từ log T9-249 sau freeze theo tiền lệ. T5 ghi rõ TBD để parent/T10 không tưởng #59/#67 đã đếm xong trong đợt này.

## 6. W1 / DECODE — kiểm gate trước mọi lần ghi + 0 VI PHẠM (gate chặn đúng 1 lần + chờ 2.341 s)

**W1: 0 CỬA quan sát được bởi T5. DECODE: 1 CỬA (chủ cửa P3-249 — smoke + driver, xem dưới). T5-249 tự báo: 0 vi phạm.** T5-249 KHÔNG tự phán vi phạm thay parent — mọi ứng viên (nếu có) thuộc parent/T10 phán; T5 chỉ ghi đủ mốc giờ để parent phán.

- **Gate kiểm trước mọi lần ghi — 11 đường** (quy tắc (h)-234 + (i)-230 + bài học F-235-T5-1/F-244-T5-1/F-244-T5-2/F-246-T5-1/F-247-T5-1/F-248-P1-2/F-248-P1-3): `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE` (goal), `repo-1/hidden_files/W1-ACTIVE`, `hidden_files/round249-t4/W1-ACTIVE`, `hidden_files/round249-t01/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` (goal), `repo-1/hidden_files/DECODE-MEASURING`, `hidden_files/round249-t4/DECODE-MEASURING`, `hidden_files/round249-t01/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`, `hidden_files/round249-p3/DECODE-MEASURING` (đường P3 — chủ cửa DECODE). **KHÔNG pipe gate-check qua tail/head với `&&`** (bài học đứng F-248-P1-2/3 — T5 kiểm trực tiếp bằng vòng `for` + `[ -e ]`, không pipe).
- **Dòng thời gian gate đợt này (giờ wall):**
  - 08:39–08:45Z: đọc nguồn (aggregate/GAP/T5-248/T9-248/T56-248/T01-248 — chỉ đọc, không ghi); kiểm gate lần đầu 08:39:43Z: 11 đường VẮNG. Kiểm lại 08:44:07Z / 08:44:55Z / 08:45:22Z: VẮNG → viết 2 script + chạy cả hai (SẠCH — pin 34/34, verify 20/20).
  - **08:46:43Z: kiểm — `hidden_files/DECODE-MEASURING` HIỆN** (P3-249 smoke lên marker 08:46:05Z) → KHÔNG viết gì — **gate đã chặn đúng lần 1** (cùng mẫu F-247-T5-1/F-248-T5: kiểm là điều kiện dừng lệnh; T5 chuyển sang vòng chờ thay vì ghi).
  - 08:46:43–09:25:57Z: vòng chờ (kiểm mỗi 60 s) — marker VẪN HIỆN, 0 lần ghi. **Chờ 2.341 s = 39m01s** (cùng mẫu T5-248 chờ 38m01s ở đợt 248).
  - **09:25:57Z: marker GỠ** (vòng chờ báo GATE-CLEAR) → kiểm lại 09:26:02Z: 11 đường VẮNG → viết script B2/live + chạy (SẠCH — 23/23 PASS). Kiểm lại 09:26:29Z: VẮNG → viết script fold + chạy (SẠCH — fold GIỮ #17).
  - 09:27:12Z: kiểm VẮNG → viết LIMITS này + `.done` + paths (SẠCH — xem mốc ghi cuối file).
- **Cửa DECODE đợt 249 (chủ cửa P3-249):** marker lên 08:46:05Z (mtime file; smoke log `probe-249-longA-normal-smoke.log` bắt đầu 08:46:13Z), gỡ 09:25:57Z — tổng ~39m52s. T5 không ghi gì trong cửa. Chi tiết smoke/driver (mốc S1/D1, số file trong cửa) thuộc P3-249/T4-249/T10-249 — T5 chỉ ghi mốc marker quan sát được.
- **0 lần ghi nào của T5 trong cửa DECODE/W1 đợt này.** Daemon T9-249/T56-249 append theo cadence (ram-sampler/b2watch/watcher trên #208) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5. Watcher-248 bỏ qua 94 dòng poll trong cửa W1 đợt 248 theo lệ đứng — không phải lần ghi của T5 (xem §1a).
- **Không có F-249-T5-x nào.** Không tự phán vi phạm thay parent.

## 7. Nguồn đợt này — aggregate-248 + GAP §176; reboot #27 TRƯỚC đợt; đối chiếu chéo; #208 TRẦN

- **Aggregate-248 KHÔNG đổi trong lúc T5 làm việc** (kiểm md5/size lúc mở ~08:39Z và lúc đóng cờ: 109.300 B / `a1ce72bd`, 381 dòng — KHÔNG đổi).
- **GAP ĐỔI trong lúc T5 làm việc — hợp lệ:** 1.892.483 B / `d4d7cb17` lúc mở → **1.912.569 B / `9fa56c74`** lúc đóng cờ (+20.086 B — T01-249 append **§176** lúc 08:42Z, gate CLEAR, trích §14.2-248 bản parent thật + số đếm ADOPTED (q)-248; §176 ghi rõ nguồn và "KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill"). T5 xác minh trực tiếp đuôi GAP (§176, dòng 3226) — đúng nguồn parent thật.
- **Reboot #207→#208 lúc 07:39:45Z, TRƯỚC khi mở đợt 56m06s, lần thứ 27** (theo chuỗi #206→#207 lần 26 — T01-249 §4 xác nhận số thứ tự trong LIMITS của họ; T5 kiểm trực tiếp btime 1796629185 + boot_id `2f550321-…` lúc đóng cờ). #207 sống 8.006 s (05:26:19Z → 07:39:45Z); #208 là boot hiện tại. **4 daemon pid T9-248 (sampler 12805, live 12806, b2watch 12807, driver 12808) ĐÃ CHẾT cùng reboot** (T01-249 §4 kiểm trực tiếp 08:40Z — T9-249 KHÔNG cần kill thêm; bàn giao (m)-248 tự thỏa bởi reboot).
- **#208 — QUAN SÁT (KHÔNG PHÁN VERDICT — thuộc T5-250):** cell TRẦN lúc T5 viết LIMITS (~09:27Z, boot+107m): live dpkg log 2 dòng md5 `108bac3c`, 0 `status installed`; cache 0 .deb; lists 2 entry thật; không apt/dpkg nào đang chạy (kiểm 08:42Z + 09:26Z); replay os-intent CHƯA CHẠY — khác hẳn #207 (xong boot+11m22s) và #205/#206 (xong trong ~20 phút đầu). T01-249 §3 + T56-249 watcher-249 (init 08:44:02Z: dpkg 2 dòng, cache 0, lists 5, gst_sys 0) đồng thuận.
- **#208 CHẾT TRẦN — BỔ SUNG SAU KHI GHI CỜ (T5 chờ freeze T9-249 thì reboot xảy ra):** reboot **#208→#209 lúc 09:57:31Z, lần thứ 28** (btime #209 = 1796637451; journal first entry 09:57:55Z; wtmp `system boot 7.0.0-44-generic Mon Dec 7 09:57 still running`). #208 sống **8.266 s** (07:39:45Z → 09:57:31Z = 2h17m46s). Watcher-249: **69 poll viết, tất cả dpkg 2 dòng md5 `108bac3c`, cache 0, lists 5** (08:44:02–09:57:50Z wall ≈ true ~09:57:17Z — 14 s trước khi chết, theo offset tường-nhanh ~33 s); **replay #208 KHÔNG CHẠY LẦN NÀO trong cả đời 8.266 s** (không chỉ "chưa chạy lúc đo" — watcher kẹp từ boot+64m tới sát lúc chết; một replay cần ~2 phút nên không thể chạy xong trong 14 s mù cuối). **#208 là boot cache-0 thứ 4 CHẾT TRẦN** (sau #196/#201/#202 — cả ba đều không có replay lúc đo; #208 nay đã FINAL-eligible cho T5-250 phán replay: không chạy trong đời boot). T5-249 không suy đoán nguyên nhân replay chưa chạy.
- **#209 — QUAN SÁT (thuộc T5-250):** boot hiện tại lúc đóng cờ cuối (~09:59Z, boot+~2m): btime 1796637451 = 09:57:31Z, boot_id `57e4b5f6-f22d-460b-bbed-e8e319ff3079`; live dpkg log 2 dòng md5 `c0489cf4` (entry 09:58:36/37Z "startup packages configure"); sampler T9-249 đã chạy mẫu đầu trên #209 lúc 09:59:20Z (avail 1.390.716, bal 5.150.172, load1 3,89 — sampler tự hồi sinh sau reboot hoặc T9-249 relaunch; T5 chỉ ghi nhận, không phán cơ chế). T9-249 vẫn chưa freeze/nộp LIMITS lúc T5 đóng cờ cuối (~10:00Z) — #59/#67 vẫn TBD (xem §5).
- **Đối chiếu chéo:** T9-249 `t9-249-pin207.out` (T5 đếm độc lập **34/34 PASS, KHỚP TỪNG SỐ**, §2c); T9-249 `t9-249-analyze-248full.out` + `t9-249-live-analyze-248full.out` + `t9-249-b2-248full.out` (T5 đếm độc lập **23/23 PASS, KHỚP TỪNG SỐ**, §5); T9-249 draft §2/§4/§5 (RAM-min 376.140/405.284 + E-247 + B2 #58/live #66 — KHỚP T5 từng số, trừ 2 điểm nhỏ: xả −602.408 sai 36 kB → −602.372 (§2a); nhãn "T9-247" trong pin207.out (§2c)); T56-248 LIMITS §1 (watcher-248: dpkg 2 → 1.519 @05:37:41Z md5 `dbbb2b8d`, POSTBOOT #207 PASS đề xuất — T5 kiểm lại từng số từ log gốc: 144 poll viết + 94 poll bỏ qua trong W1 + 3 file postboot); T4-248 `apt-history-before-attempt1/2-e6adf81d.txt` (tail-4 — T5 đếm lại từng transaction, khớp #199/#205); T5-248 LIMITS §1/§2/§7 (snapshot #207 live + pin #206 FINAL + quan sát #207 lúc đầu — T5-249 kiểm lại toàn bộ, khớp từng số; pin #206 KĐDK đã được parent chấp nhận ở (f)-248); T01-249 LIMITS §1/§3/§4/§9 (bằng chứng đóng băng #207 12/12 + #208 trần + reboot lần 27 + đồng hồ tường nhanh ~33 s — T5 kiểm lại từng số, khớp, trừ đếm poll "147" → 144 (§1a)).
- **T9-249 chưa nộp LIMITS lúc T5 đóng cờ** (không có `docs/PHASE9_ROUND249_T9_LIMITS.md` lúc ~09:30Z — T9 mới công bố `t9-249-pin207.out` + 3 file `*-248full.out` + `DRAFT-LIMITS.md`; verdict pin-cuối/E-247/B2/live-check của T9 trong bản draft KHỚP T5 từng số — parent quyết FINAL). P3-249/P4-249/T4-249 chưa nộp LIMITS lúc T5 đóng cờ ngoài cửa DECODE §6 (mọi lần kiểm gate của T5 sau 09:26:02Z đều VẮNG); nếu P3/P4/T4 mở cửa sau đó thì không liên quan tới các lần ghi của T5.
- **Ghi chú đếm:** T5 đếm pin theo 2 sampler T9-248 (không có sampler thế hệ thứ ba trên #207 — T9-249 chỉ chạy sampler trên #208); UNION n=238 (không phải 188 như #206 — #206 sampler chết sớm, chỉ 94 mẫu/sampler).

## 8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND249_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND249_T5_LIMITS.md.done`, 0 B) + `hidden_files/round249-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round249-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round249-t5/` (`t5-249-pin207.py` + `t5-249-pin207.out` 34 PASS/0 FAIL, `t5-249-verify-replay.py` + `t5-249-verify-replay.out` 20 PASS/0 FAIL, `t5-249-b2-live.py` + `t5-249-b2-live.out` 23 PASS/0 FAIL, `t5-249-fold.py` + `t5-249-fold.out` + `fold-249.out`/`fold-249-2.out` (= fold-idem) + `ledger-now-249.jsonl`).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round249-t5/stage-note-249.txt`.
- Kiểm ổn định sau khi ghi: aggregate-248 + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
