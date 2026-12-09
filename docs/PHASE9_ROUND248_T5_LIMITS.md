# PHASE9_ROUND248_T5_LIMITS.md — Luồng REPLAY/PIN (đợt 248)

Đợt 248 (Editing Core — đợt thứ 56 thực chạy theo hướng mới). Mở đợt: 05:35:51Z 07/12/2026 (12:35:51 +07). Hạn cứng: 08:35:51Z (15:35:51 +07). Luồng T5 (replay/pin) nộp cờ lúc ~06:30Z (trước mốc nộp sớm 07:35Z).

Nguồn quyết: aggregate-247 bản parent **67.431 B / `3014ee52`**, 426 dòng, 17 bullet (a)–(q), (q) parent-247 = 29 (kiểm trực tiếp trên đĩa lúc mở ~05:39Z và lúc đóng cờ 06:28:43Z — KHÔNG đổi). GAP lúc mở: **1.873.975 B / `4c052e57`**; lúc T5 đóng cờ: **1.892.483 B / `d4d7cb17`** (+18.508 B — T01-248 append §175 lúc 05:45Z, gate CLEAR, trích §14.2-247 bản parent thật — hợp lệ, không phải thay đổi ngoài; xem §7).

Boots đợt này: **#206** btime 1796614270 = 03:31:10Z, boot_id `1f81f691-e3f3-48cb-97a1-e729009265dd` — **CHẾT 05:26:19Z** (btime boot kế tiếp), **sống 6.909 s**; **#207** btime 1796621179 = 05:26:19Z, boot_id `e6adf81d-9fc8-4968-81e2-56c09a163c93` — boot hiện tại lúc T5 đóng cờ (kiểm trực tiếp `/proc/stat` btime + `boot_id` lúc 06:28:43Z). **Reboot #206→#207 lúc 05:26:19Z, TRƯỚC khi mở đợt 9m32s, lần thứ 26** (theo chuỗi — #205→#206 lần 25 ở (g)-247; T01-248/T2-248 xác nhận số thứ tự). Vì #206 ĐÃ CHẾT trước khi mở đợt nên mọi phán quyết về #206 giờ FINAL-eligible — không lặp lỗi v1/v2 của đợt 247 (T5 stage v1 tưởng #205 còn sống).

**Tóm tắt verdict (đề xuất — parent quyết FINAL ở §14.2-248):** Replay **#206 = FULL — ĐỀ XUẤT** (fingerprint 1.519 dòng + tail history 4/4 + 2 quan sát trực tiếp + POSTBOOT PASS; **hạn chế nêu rõ ở §1d: KHÔNG có đối chiếu từng gói ở mức dpkg-log** vì không có bản sao đóng băng — parent có thể hạ verdict; §1). **Chuỗi FULL: #205 FULL → 1; #206 FULL → 2 (nếu parent chấp nhận; nếu hạ xuống KĐDK thì GIỮ 1).** Pin-cuối **#206 = KHÔNG ĐỦ DỮ KIỆN (KĐDK) — ĐỀ XUẤT** (mẫu cuối 99,94% CEIL đang LEO +61.916 kB/phút, đuôi mù 1.220 s — dài gấp 111× đuôi #200; tái ghim 1 s ≪ đuôi; balloon chạm-trần-rồi-xả 3/3 lần — trạng thái lúc chết KHÔNG xác định được; §2). **E-247: lần ghìm #10 trên #206 — ĐỀ XUẤT** (run 6 mẫu CEIL liên tiếp cả hai sampler 04:46:59–04:51:59Z, máy nhàn; caveat load 0,51/0,77 ở 2/6 mẫu — parent quyết; §3). **Fold GIỮ #17** (kiểm lần thứ 34 — §4). **libevent-2.1-7: lần xác nhận NO candidate thứ 35** (§4). **T5 tự báo 0 vi phạm DECODE/W1 đợt này** — gate đã chặn đúng 2 lần viết (05:47Z + ~05:50Z) + T5 chờ 38m01s cho cửa driver P3-248 đóng (§6).

## 1. Verdict: REPLAY #206 = FULL — ĐỀ XUẤT

### 1a. Watcher-247 kiếp 2 + poller T4-247 quan sát TRỰC TIẾP trong lúc cài (script `t5-248-verify-replay.py`, 24 PASS/0 FAIL)

- **Watcher-247 (T56-247, 30 s, 173 poll trên #206, 03:33:08–05:06:25Z):** dpkg **2 dòng md5 `8e311756`** (trần, apt-get update pid 831 đang chạy) → **73 (03:45:12Z)** → 292 → 415 → 488 → 621 → **1.145 (03:47:44Z)** → 1.329 → 1.438 → **1.519 md5 `69231c03` (03:49:14Z)** → **đóng băng 1.519/`69231c03` qua 141 poll tới 05:06:25Z** (1h17m11s). Khe poll max trong cửa cài **31 s** (03:44:42–03:49:14Z). apt=[] sau khi đạt 1.519 (không tiến trình apt/dpkg).
- **Poller T4-247 (45 s, 38 poll #61–#98 trên #206, 03:33:33–04:04:53Z):** dpkg_lines đơn điệu KHÔNG GIẢM; **poll #82 03:49:31Z dpkg=1.519, apt=0** (replay XONG). Khe poll max trong cửa cài **47 s**. Hai quan sát độc lập KHỚP từng điểm giao: **03:45:42Z (T4) == 03:45:43Z (watcher) == 292 dòng**; **03:48:44Z (watcher) == 03:48:45Z (T4) == 1.438 dòng**.
- **Cửa sổ cài: 03:44:42Z (2 dòng, poll cuối trước khi tăng) → 03:49:14Z (1.519 dòng), ≤ 272 s, boot+13m32s..+18m04s.** apt-get update pid 831 chạy 03:32–~03:44Z (fetch index qua mạng, chậm như #206 ở 247 — T56-247 §1); cài từ cache sau đó (cache giữ 175 suốt quá trình, lists 3 → 37, gst_sys 0 → 269 — khớp mẫu #205).
- **2 khe dài SAU khi replay xong không ảnh hưởng verdict:** watcher poll cách nhau 30 s đều đặn tới 05:06:25Z (khi watcher chết cùng sampler — xem §2d); dpkg đóng băng được kẹp bởi 141 poll liên tiếp, không có đoạn mù nào sau khi cài xong.

### 1b. Tail history — 4/4 transaction cuối KHỚP #199 và #205

- Nguồn duy nhất còn lại của history #206: `round247-t4/apt-history-before-attempt1-1f81f691.txt` (T4-247 copy `tail` của `/var/log/apt/history.log` trước attempt1 — 20 dòng, 4 Start-Date cuối, 03:48:53–03:49:06Z; file attempt2 byte-identical, md5 `848acd0f`).
- 4 transaction cuối #206 (cùng gói, cùng phiên bản, cùng thứ tự): `xfonts-scalable:amd64 (1:1.0.3-1.3)` 03:48:53Z → `gstreamer1.0-tools:amd64 (1.24.2-1ubuntu0.2)` 03:48:56Z → `libjavascriptcoregtk-6.0-1:amd64 (2.52.6-0ubuntu0.24.04.2)` 03:49:01Z → `libwebkitgtk-6.0-4:amd64 (2.52.6-0ubuntu0.24.04.2), xdg-dbus-proxy:amd64 (0.1.5-1ubuntu0.2, automatic)` 03:49:04Z — **KHỚP TỪNG GÓI với 4 transaction cuối của #199** (`apt-history-199-live-1225Z.txt`, 52 Start-Date) **và của #205** (`apt-history-205-live-final.txt`, 52 Start-Date).

### 1c. Fingerprint + POSTBOOT — trạng thái cuối KHỚP #199/#205

- **dpkg log 1.519 dòng trên cả ba boot:** #199 (snapshot `round244-t5/dpkg-log-199-live-1225Z.txt`, md5 `d588ec10`), #205 (`round246-t5/dpkg-log-205-live-final.txt`), #206 (watcher + T4 đồng thuận 1.519, md5 `69231c03` — md5 khác #199/#205 chỉ do timestamp cài khác nhau, nội dung đếm dòng trùng khớp).
- **POSTBOOT #206 = PASS (parent ĐÃ FINAL ở (g)-247 — T5 chỉ kiểm lại file):** 3 poll byte-identical, **816 B, md5 `a04114de85b05b929aa3efd6b7156aaa`** (`t56-postboot-poll0/poll1-1f81f691.log` + `t5-postboot-poll0-1f81f691.log` trong `round247-t56/`, 03:49:45Z/03:50:32Z/03:53:31Z) — 13/13 package cần thiết có mặt sau replay.
- **Cache sống qua reboot — mẫu thứ 4:** #206 cache **175 .deb** (watcher init + poll cuối), lists 37, gst_sys 269 — khớp #199/#204/#205; tương quan cache-175 ↔ có replay đứng vững (F-247-T56-9).

### 1d. Hạn chế nêu rõ — vì sao verdict là ĐỀ XUẤT có caveat, không phải FULL tuyệt đối như #205

- **KHÔNG có bản sao đóng băng dpkg log #206 trên đĩa** (grep md5 `69231c03` chỉ thấy trong `replay-watch-247.log`; không file 1.519 dòng nào trong các `round247-*`; `/var/log/dpkg.log.1` KHÔNG tồn tại; live log hiện tại là của #207). Không luồng nào copy log #206 trước reboot 05:26:19Z — log reset theo boot, nội dung #206 đã mất.
- Hệ quả: **KHÔNG đối chiếu được từng gói ở mức dpkg-log** như #205 (T5-247 §1a: missing=[], extra=[], thứ tự == #199). Bằng chứng T5-248 dùng: (i) fingerprint số dòng 1.519 (trùng khớp tuyệt đối 3 boot), (ii) tail history 4/4 khớp, (iii) 2 quan sát trực tiếp lúc cài với khe ≤ 47 s, (iv) POSTBOOT 13/13 PASS (parent FINAL). Replay chạy từ cùng seed os-intent + cùng cache 175 (ledger ts không đổi — §4); một tập cài khác mà vẫn cho đúng 1.519 dòng + đúng tail-4 + đúng postboot là cực kỳ khó xảy ra — nhưng T5 KHÔNG khẳng định từng gói, parent quyết có chấp nhận mức bằng chứng này cho FULL hay hạ xuống KĐDK.
- **Chuỗi FULL sau đợt này:** #198 FULL → 1; #199 FULL → 2 (CHÍNH THỨC, (f)-245); #200 KĐDK → GIỮ 2; #201 KĐDK → GIỮ 2; #202 KHÔNG CHẠY → ĐỨT VỀ 0 (CHÍNH THỨC, (f)-246); **#205 FULL → 1** (CHÍNH THỨC, (f)-247); **#206 FULL → 2 (ĐỀ XUẤT — nếu parent chấp nhận; nếu hạ KĐDK thì GIỮ 1)**.
- Chuỗi repair toàn cục GIỮ 12 (không có sự kiện repair nào trên #206 — ledger ts không đổi, xem §4).

### 1e. Kẹp hai đầu cửa DECODE — replay hoàn thành TRƯỚC cửa DECODE đợt 247

- Cửa sổ cài 03:44:42–03:49:14Z nằm TRƯỚC cửa DECODE đợt 247 (S1 02:48:26–02:51:50Z đã xong; D1 02:51:56–03:28:12Z đã xong 03:28:12Z — cài bắt đầu sau khi marker D gỡ 16 phút). Không chồng lấn cửa nào. Trạng thái sau-cài được kẹp nhiều lớp: poll #82 T4 (03:49:31Z) + watcher 141 poll đóng băng (03:49:14–05:06:25Z) + POSTBOOT 3 poll byte-identical (03:49:45–03:53:31Z) + T4 `dpkg-lines-before-attempt1/2-1f81f691.txt` (1.519 dòng lúc ~04:00Z/04:04Z).

## 2. Pin-cuối #206 — KHÔNG ĐỦ DỮ KIỆN (KĐDK) — ĐỀ XUẤT

Boot #206 CHẾT 05:26:19Z (btime #207 = 1796621179), sống 6.909 s — nên pin-cuối phán được FINAL. T5 đếm độc lập từ 2 sampler T9-247 (script `t5-248-pin206.py`, **37 PASS/0 FAIL**) và đối chiếu với T9-248 khi T9-248 công bố `t9-248-pin206.out` lúc 05:43Z — **KHỚP TỪNG SỐ** (xem §2d).

### 2a. Cắt ĐẦY ĐỦ (2 sampler, boot đã chết) — 20 mẫu CEIL trong 188 mẫu, đuôi mù 1.220 s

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

- **UNION n=188, CEIL-samples=20, maxbal=6.443.824, minavail=163.380.**
- **Đầu đời mù 106 s** (sinh 03:31:10Z → mẫu đầu 03:32:56Z; wall-corrected ~73 s) — không ảnh hưởng pin-cuối (chỉ xét cuối đời); chỉ là caveat E-247.
- **Đuôi mù cuối đời 1.220 s (naive) / 1.260 s (off40):** sampler ngừng 05:05:59Z, boot chết 05:26:19Z — xem §2d. Đây là đuôi mù dài nhất kể từ khi đo pin (gấp ~31× đuôi #205: 40 s; gấp ~111× đuôi #200: 11 s).
- **Diễn biến cuối đời:** balloon leo từ ~2,21M (đầu đời) lên ≥6M lần đầu 04:30:58Z, chạm trần lần đầu 04:35:59Z, rồi dao động 5,80M–CEIL trong 35 phút cuối với 10 mẫu CEIL; mẫu cuối 6.440.204 (99,94%) đang LEO +61.916 kB/phút. Balloon co giãn mạnh theo tải (max-fall −1,52M kB/phút ngay sau boot; xả ~590k/phút sau run CEIL đầu).

### 2b. Áp tiêu chí (C1–C4) — verdict KĐDK, không phải GHIM, không phải KHÔNG GHIM

- **(C1)** Mẫu cuối dưới CEIL nhưng gap KHÔNG đáng kể (**3.620 kB = 0,06% CEIL**) VÀ đang LEO (+61.916 kB/phút) — không thỏa nhánh KHÔNG GHIM (gap đáng kể + đang rơi/đứng); cũng không thỏa nhánh GHIM (gap ≠ 0, rise ≠ 0 — khác #200: gap 0, last-pair-rise 0). Hướng GHIM-leaning nhưng KHÔNG đủ chuẩn GHIM.
- **(C2)** Tái ghim ở max-rise: **1 s ≪ đuôi off40 1.260 s (0,0×)**; ở last-pair-rise: 4 s ≪ 1.260 s — balloon có thể tái ghim ~1.260 lần trong đuôi mù. Tiêu chí này KHÔNG loại trừ được pinning (ngược hẳn #205: 409 s = 10,2× đuôi; #201: 15,4–19,3×). Kết luận này đứng ở mọi tốc độ leo hợp lý: ngay cả với tốc độ leo bền cuối đời ~21,5k kB/phút (04:52:59→05:02:59Z), tái ghim cũng chỉ ~10 s ≪ 1.260 s.
- **(C3)** Burst cần 2,9 kB/s = **0,00×** burst-max — tầm thường, không loại trừ được gì (ngược #205: 7,28×/6,62×).
- **(C4)** Verdict KĐDK đứng ở mọi offset 33–40 s (đuôi 1.220–1.262 s; tái ghim 1 s ≪ mọi đuôi) — nhưng tính ổn định này không cứu được verdict: ở mọi offset đều KHÔNG đủ dữ kiện.
- **Điểm quyết định — mẫu hành vi chạm-trần-rồi-xả 3/3 lần:** sau run CEIL nào balloon cũng xả trong 60 s (run A 04:35:59–04:37:59Z → 5.854.000 lúc 04:38:59Z; run B 04:46:59–04:51:59Z → 6.206.988 lúc 04:52:59Z; mẫu đơn 05:03:59Z → 6.378.288 lúc 05:04:59Z). Với 1.220 s không quan sát được sau mẫu cuối, trạng thái lúc chết là KHÔNG thể biết: balloon có thể đã dính trần (GHIM) hoặc đã xả (KHÔNG GHIM) — không dữ kiện nào phân biệt hai khả năng.
- **Đối chiếu tiền lệ GHIM #200:** mẫu cuối = CEIL đúng cả hai sampler, gap 0, last-pair-rise 0, đuôi mù 11/13 s, balloon lúc chết ≥ 99,34% CEIL. #206 không đạt bất kỳ điểm nào trong bốn điểm đó (gap 3.620, rise +61.916, đuôi 1.220 s). **Không thể phán GHIM.**
- **KĐDK này khác KĐDK #203:** #203 = 0 mẫu (không có dữ kiện gì); #206 = 188 mẫu nhưng đuôi mù cuối đời 1.220 s che mất đúng khoảnh khắc quyết định. T5 ghi rõ để parent/T10 không gộp hai loại KĐDK.
- **Đề xuất parent:** Pin-cuối #206 = **KHÔNG ĐỦ DỮ KIỆN (KĐDK)** — ghi rõ đuôi mù 1.220 s là nguyên nhân, không phải thiếu mẫu.

### 2c. Đối chiếu T9-248 — KHỚP TỪNG SỐ

- T9-248 công bố `t9-248-pin206.py` + `t9-248-pin206.out` lúc 05:43Z (trước khi T5 chạy script chính thức 05:49:45Z). T5 tính độc lập bằng script riêng (`t5-248-pin206.py`, 37 PASS/0 FAIL): **n=94/94, UNION 188, CEIL 10/10 (UNION 20), maxbal 6.443.824, minavail 193.328/163.380, mẫu cuối 6.440.204 gap 3.620, max-rise 385.276, max-fall −1.520.776, last-pair-rise 61.916, đuôi naive 1.220/1.222 s, off40 1.260/1.262 s, tái ghim 1 s, burst 2,9 kB/s, runs [3,6,1], bal≥6M 31/31 — KHỚP TỪNG SỐ với `t9-248-pin206.out`** (cùng script phân tích, cùng nguồn log — T5 đếm lại độc lập từng con số trước khi đọc file out của T9; xem §7).
- **T9-248 CHƯA nộp LIMITS lúc T5 đóng cờ** (không có `docs/PHASE9_ROUND248_T9_LIMITS.md` lúc 06:28:43Z) — verdict pin-cuối/E-247 của T9 chưa biết; T5 chỉ đối chiếu được SỐ ĐO, parent quyết verdict FINAL.

### 2d. Vì sao sampler ngừng 05:05:59Z — đuôi mù 1.220 s từ đâu ra

- **Sampler T9-247 (main pid 1996 / live pid 1997) mẫu cuối 05:05:59Z/05:05:57Z; watcher-247 kiếp 2 (pid 2526) poll cuối 05:06:25Z; driver T9-247 (pid 1999) mid-247 04:09:18Z rồi im — close-247 05:30Z KHÔNG BAO GIỜ chạy.** Cả ba lớp giám sát chết trong cùng cửa sổ ~05:06Z, TRƯỚC reboot #206→#207 05:26:19Z đúng 20 phút — nên KHÔNG phải reboot giết (T9-248 ghi trong `t9-248-pin206.py`: "sampler stopped 05:05:59Z (runtime event, NOT reboot)").
- **Nguyên nhân chưa xác định được trên đĩa** (cùng mẫu gián đoạn runtime đã ghi ở 03:29–03:33Z trong T9-247 §8: lệnh monitor nền bị runtime restart giết; nohup-206.log 0 B, không để lại dấu vết). T5 không suy đoán thêm — chỉ ghi: giám sát chết ~05:06Z, boot sống tiếp tới 05:26:19Z, đuôi mù 1.220 s là hệ quả trực tiếp.
- **Hệ quả cho các luồng khác:** B2 #57 full = 422 spike (T9-248 `t9-248-b2-247full.out` 05:44Z — frozen 416 + 6 sau freeze, spike cuối 04:19:08Z; sau đó b2watch cũng im vì chết cùng đợt giám sát, KHÔNG phải vì hết spike); live-check #65 full + RAM-min đợt 247 full thuộc T9-248 (từ log sau freeze — `t9-248-analyze-247full.out` 05:43Z đã tính: #206 main minavail 193.328 — KHỚP số của T5).

## 3. E-247 — LẦN GHÌM #10 TRÊN #206 (ĐỀ XUẤT); VẪN MỞ CHO TỚI KHI PARENT CHẤP NHẬN

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242 — T5 áp nguyên văn)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ 31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN). Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1 trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần).

### 3a. Trên #206 — run B là lần ghìm #10 (đề xuất)

- **Run B: 04:46:59–04:51:59Z, 6 mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler** (main :59 + live :57, cùng giá trị 6.443.824 từng mẫu), balloon DÍNH đúng CEIL suốt 6 phút, **máy nhàn: load1 0,11/0,11/0,15/0,51/0,77/0,28; 0 B2 spike trong cửa sổ run** (spike cuối 04:19:08Z; B2 #57 full 422 spike, 04:xx chỉ 11 spike, tất cả trước 04:19:08Z — T9-248 `t9-248-b2-247full.out`).
- **Vì sao 6 mẫu đủ chuẩn:** dài gấp 6× run n=1 của #192 (bị bác); tương đương run phụ n=5 của #194/#195 (đã chấp nhận trong hồ sơ ghìm); là chuỗi liên tiếp trên CẢ HAI sampler (không phải chạm đơn lẻ); balloon xả ngay sau run (04:52:59Z → 6.206.988) — cùng mẫu #195 (xả hẳn sau ghìm mà vẫn chấp nhận).
- **Run A (04:35:59–04:37:59Z, 3 mẫu liên tiếp, load 0,10/0,13/0,16 — nhàn tuyệt đối) + mẫu đơn 05:03:59Z (1 mẫu, load 0,11): chạm-trần rồi xả, KHÔNG đếm riêng.** Một boot tối đa 1 lần ghìm (tiền lệ #195: 65+dip3+run5 = 1 lần; #199: 22 mẫu = 1 lần; #200: 102 mẫu = 1 lần) — run A + mẫu đơn là cùng hiện tượng ghìm trên #206, không phải 2 lần nữa.
- **Caveat nêu rõ để parent quyết:** load1 0,51 (04:49:59Z) và 0,77 (04:50:59Z) ở 2/6 mẫu của run B — không "hoàn toàn nhàn" theo nghĩa chặt nhất (dù < 1,0 và 0 B2 spike). Nếu parent thấy ngưỡng "hoàn toàn nhàn" không thỏa, lần ghìm này bị bác và E-247 VẪN MỞ ở 9. T5 trình đủ số để parent phán, không giấu caveat.
- **Tổng lần ghìm nếu parent chấp nhận: 9 → 10** (#176/#177/#178/#180/#187/#194/#195 + #199 thứ 8 + #200 thứ 9 + **#206 thứ 10**). E-247 VẪN MỞ cho tới khi parent chấp nhận #10 (T5 không tự đóng E-247).

### 3b. Trên #207 (mới) — chưa có lần ghìm

- Sampler T9-248 trên #207 (khởi động 05:41:51Z, boot_id `e6adf81d-…`): **47 mẫu/sampler (94 tổng) tới 06:27:53Z, 0 mẫu CEIL**, balloon lúc mẫu cuối 4.393.128 (68,2% CEIL), load1 1,64. **Chưa có lần ghìm mới trên #207** (boot mới 62 phút tuổi lúc T5 đóng cờ; T9-248/T5-249 theo dõi tiếp). Caveat: đầu đời mù 932 s (sinh 05:26:19Z → mẫu đầu 05:41:51Z) — không kết luận #207 có ghìm trong đầu đời hay không (chỉ xét pin-cuối #207 sau này).

## 4. Fold — kiểm lần thứ 34, FOLD GIỮ #17 (ledger KHÔNG đổi); libevent lần 35

Live ledger lúc fold (~05:49Z): `/var/lib/hatch/os-intent/ledger.jsonl`, 3.107 B, md5 `ff0cbd72` — **BYTE-IDENTICAL với ledger-now-247.jsonl**; ts **1796433683** (= 2026-12-05T01:21:23Z — KHÔNG ĐỔI so với fold-247; replay #206 ĐẦY ĐỦ cũng không đổi ts, như #198/#199/#200/#205), added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #17: so sánh tập added 248 vs 247 = bằng nhau từng gói và cùng thứ tự, removed [] cả hai), sha256 field VẮNG trong JSON. Fold trên bản sao (snapshot → fold, tái tạo từ định dạng `install <added joined by space>\nremove <removed joined by space>\n` của fold-247.out): fold output **byte-identical với fold-247.out** (2.686 B, md5 `6d9c3c49`); re-fold byte-identical (xem `hidden_files/round248-t5/fold-248.out`, `fold-248-2.out` (= fold-idem), `ledger-now-248.jsonl`). Tự kiểm phương pháp: tái tạo fold từ ledger-now-247.jsonl cho đúng md5 `6d9c3c49` — KHỚP. **Ledger SỐNG QUA reboot #205→#206 và #206→#207** (md5 không đổi — `/var/lib/hatch` persistent, khác với `/var/log/dpkg.log` bị reset theo boot).

**Ts ledger KHÔNG ĐỔI 1796433683** và **tập added không đổi** — không có trạng thái ledger mới; theo tiền lệ T5-228, **đây KHÔNG phải fold mới — FOLD GIỮ #17**. T5 ghi rõ cả hai số (ts không đổi + tập không đổi) để parent/T10 đối chiếu — không giấu ts sau lưng fold output (fold output không chứa ts nên byte-identical).

**Ghi chú đếm:** T5 đếm theo số lần kiểm (247 = lần 33, **248 = lần 34**); số fold (#17) theo trạng thái ledger; cả hai đều ghi rõ để parent/T10 đối chiếu. **Chuỗi repair toàn cục GIỮ 12 (xem §1d; #206 không có sự kiện repair).**

## 5. libevent + quan sát RAM-min (quan sát, KHÔNG phán)

- **libevent-2.1-7 trên #207: NO candidate — LẦN XÁC NHẬN THỨ 35.** `apt-cache policy libevent-2.1-7` trả về `Installed: (none) / Candidate: (none)` (exit 0) trên cell #207 ĐÃ PROVISIONING (replay xong; `/var/lib/apt/lists/` có 36 entry thật + lock/partial/auxfiles = 39 — 36 thật gồm 2 entry `cli.github.com_*` mới so với 34 thật của #205; xem §6 ghi chú). Đây là lần đo đúng phương pháp trên cell đã provisioning — **số đứng 34 → 35 lần NO candidate**.
- **RAM-min #206 (quan sát):** minavail #206 = **193.328 kB** (main, @04:49:59Z, bal CEIL, load 0,51) / **163.380 kB** (live, @04:51:57Z, bal CEIL, load 0,28) — **live 163.380 kB THẤP HƠN kỷ lục đứng 180.792 kB (đợt 243) và thấp hơn cả mẫu 169.860 kB đợt 210 (vẫn CHƯA QUYẾT record-or-not)**. T5 CHỈ GHI NHẬN, KHÔNG tuyên kỷ lục mới: mẫu live 163.380 kB là mẫu đơn lẻ (main 2 s sau đó đo 239.432 kB — avail dao động nhanh khi balloon dính trần); việc mẫu này có tính là kỷ lục hay không thuộc parent/T9 phán (tiền lệ mẫu 169.860 kB vẫn treo). T9-248 `t9-248-analyze-247full.out` đã ghi main min 193.328 (KHỚP T5); live min 163.380 là T5 đếm độc lập (T9-248 chưa công bố live-full lúc T5 đóng cờ).
- **Cache sống qua reboot — số của watcher (T5 không tự đo):** cache #206 = **175 .deb** (watcher-247 init 03:33:08Z + poll cuối 05:06:25Z, cả hai đều 175); cache #207 = **175 .deb** (live log + history 52 transaction cài TỪ cache, không tải mới). Giả thuyết (g)-246 đứng: 5 boot cache-175 (#199/#204/#205/#206/#207) đều có replay chạy.

## 6. W1 / DECODE — kiểm gate trước mọi lần ghi + 0 VI PHẠM (gate chặn đúng 2 lần + chờ 38m01s)

**W1: 0 CỬA quan sát được. DECODE: 2 CỬA (chủ cửa P3-248 — smoke + driver, xem dưới). T5-248 tự báo: 0 vi phạm.** T5-248 KHÔNG tự phán vi phạm thay parent — mọi ứng viên (nếu có) thuộc parent/T10 phán; T5 chỉ ghi đủ mốc giờ để parent phán.

- **Gate kiểm trước mọi lần ghi — 11 đường** (quy tắc (h)-234 + (i)-230 + bài học F-235-T5-1/F-244-T5-1/F-244-T5-2/F-246-T5-1/F-247-T5-1): `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE` (goal), `repo-1/hidden_files/W1-ACTIVE`, `hidden_files/round248-t4/W1-ACTIVE`, `hidden_files/round248-t01/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` (goal), `repo-1/hidden_files/DECODE-MEASURING`, `hidden_files/round248-t4/DECODE-MEASURING`, `hidden_files/round248-t01/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`, `hidden_files/round248-p3/DECODE-MEASURING` (đường P3 — chủ cửa DECODE).
- **Dòng thời gian gate đợt này (giờ wall):**
  - 05:39–05:45Z: đọc nguồn (aggregate/GAP/T5-247/T9-247 — chỉ đọc, không ghi); kiểm gate lần đầu 05:45:10Z: 11 đường VẮNG.
  - **05:47Z: kiểm — `hidden_files/DECODE-MEASURING` HIỆN** (P3-248 smoke lên marker 05:46Z) → lệnh viết script DỪNG NGAY (exit 1, không ghi gì) — **gate đã chặn đúng lần 1** (cùng mẫu F-247-T5-1: kiểm là điều kiện dừng lệnh).
  - 05:48–05:49Z: vòng chờ (kiểm mỗi 60 s); **marker gỡ ~05:49:13Z** (smoke xong).
  - 05:49:45Z: kiểm 11 đường VẮNG → viết 3 script + chạy cả ba (SẠCH — pin 37/37, verify 20/24 với 4 FAIL là lỗi assert của script, xem dưới; fold sạch). **Lưu ý biên 2 s: marker driver lên lại 05:49:48Z** (`driver-248.log`: "MARKER DECODE-MEASURING DAT (driver-248 bat dau)" 05:49:48Z) — mọi lần ghi của T5 xong lúc 05:49:46Z, TRƯỚC khi marker lên 2 s; 0 lần ghi trong cửa.
  - **~05:50Z: kiểm — DECODE-MEASURING HIỆN** (driver P3-248) → lệnh vá script verify DỪNG NGAY (exit 1, không ghi gì) — **gate đã chặn đúng lần 2**.
  - 05:50–06:28:10Z: vòng chờ 2 (kiểm mỗi 60 s, 38 lần) — marker VẪN HIỆN, 0 lần ghi. Driver P3-248: long att1 xong 05:55:11Z; normal-a xong 06:05:31Z; normal-b xong 06:14:02Z; normal-c xong 06:21:30Z; **marker gỡ 06:28:10Z** (sau 2.281 s = 38m01s chờ).
  - 06:28:22Z: kiểm 11 đường VẮNG → vá script verify (2 assert: T4 #82 lookup + postboot md5 8-ký-tự) + chạy lại (SẠCH — **24/24 PASS**).
  - 06:28:43Z: kiểm VẮNG → đọc kiểm ổn định (aggregate/GAP/boot_id/sampler #207/live dpkg — chỉ đọc).
  - ~06:29Z: kiểm VẮNG → viết LIMITS này + `.done` + paths (SẠCH — xem mốc ghi cuối file).
- **4 FAIL ở lần chạy verify đầu (05:49:45Z) là lỗi assert của script, KHÔNG phải lỗi dữ kiện — đã sửa và chạy lại 24/24 PASS:** (1) T4 poll #82: script lấy `tpolls[-1]` (poll #98, 04:04:53Z) thay vì poll #82 (03:49:31Z, dpkg=1.519 — đã xác minh trực tiếp từ `poll-t4.log`); (2–4) postboot: script so md5 đầy đủ 32 ký tự với tiền tố 8 ký tự `a04114de` trong LIMITS T56-247 (file thật: 816 B, md5 `a04114de85b05b929aa3efd6b7156aaa` — cả ba file giống nhau, đã xác minh trực tiếp). T5 ghi rõ cả hai lỗi để parent/T10 không tưởng dữ kiện sai.
- **Cửa DECODE đợt 248 (chủ cửa P3-248):** smoke 05:46–~05:49Z (marker lên 05:46Z, gỡ ~05:49:13Z — `probe-248-longA-normal-smoke.log` DECODE-END 05:48:05Z); driver 05:49:48–06:28:10Z (long + normal-a/b/c, 4/4 OK att1 — `driver-248.log`; normal-d chưa thấy dòng "xong" lúc marker gỡ — P3-248 xác nhận pha cuối; T5 không gán số cửa — parent/T10 phán). Tổng cửa ~42 phút. T5 không ghi gì trong cả hai cửa.
- **0 lần ghi nào của T5 trong cửa DECODE/W1 đợt này.** Daemon T9-248/T56-248 append theo cadence (ram-sampler/b2watch/watcher trên #207) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5. Watcher-248 (T56-248) bỏ qua poll trong cửa theo lệ đứng — không phải lần ghi của T5.
- **Không có F-248-T5-x nào.** Không tự phán vi phạm thay parent.

## 7. Nguồn đợt này — aggregate-247 + GAP §175; reboot #26 TRƯỚC đợt; đối chiếu chéo

- **Aggregate-247 KHÔNG đổi trong lúc T5 làm việc** (kiểm md5/size lúc mở ~05:39Z và lúc đóng cờ 06:28:43Z: 67.431 B / `3014ee52`, 426 dòng — KHÔNG đổi).
- **GAP ĐỔI trong lúc T5 làm việc — hợp lệ:** 1.873.975 B / `4c052e57` lúc mở → **1.892.483 B / `d4d7cb17`** lúc đóng cờ (+18.508 B — T01-248 append **§175** lúc 05:45Z, gate CLEAR, trích §14.2-247 bản parent thật + số đếm ADOPTED (q)-247; §175 ghi rõ nguồn và "KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill"). T5 xác minh trực tiếp đuôi GAP (§175, dòng 3207) — đúng nguồn parent thật.
- **Reboot #206→#207 lúc 05:26:19Z, TRƯỚC khi mở đợt 9m32s, lần thứ 26** (theo chuỗi #205→#206 lần 25 — T01-248/T2-248 xác nhận số thứ tự trong LIMITS của họ; T5 kiểm trực tiếp btime 1796621179 + boot_id `e6adf81d-…` lúc 06:28:43Z). #206 sống 6.909 s (03:31:10Z → 05:26:19Z); #207 là boot hiện tại.
- **#207 — QUAN SÁT (KHÔNG PHÁN VERDICT — thuộc T5-249):** live dpkg log 1.519 dòng md5 `dbbb2b8d`, installs 05:36:00–05:37:41Z (boot+9m41s..+11m22s), 220 dòng `status installed` / 179 gói duy nhất (== #199/#205); history `/var/log/apt/history.log` 52 Start-Date, tail `libwebkitgtk-6.0-4 + xdg-dbus-proxy` End 05:37:41Z; sampler T9-248 chạy từ 05:41:51Z (47 mẫu/sampler tới 06:27:53Z, 0 CEIL — §3b); replay #207 có vẻ xong boot+11m22s — T5-249 phán khi #207 chết.
- **Đối chiếu chéo:** T9-248 `t9-248-pin206.out` (05:43Z — T5 đếm độc lập **37/37 PASS, KHỚP TỪNG SỐ**, §2c); T9-248 `t9-248-analyze-247full.out` (05:43Z — #206 main n=94, minavail 193.328, CEIL runs [3,6,1], bal≥6M 31 — KHỚP T5; B2 #57 full 422 spike, spike cuối 04:19:08Z — T5 dùng cho §3a); T56-247 LIMITS §1 (watcher-247 kiếp 2: dpkg 2 → 1.145 → 1.519 @03:49:14Z md5 `69231c03`, POSTBOOT #206 PASS đề xuất — T5 kiểm lại từng số từ log gốc: 173 poll watcher + 38 poll T4 + 3 file postboot); T4-247 `poll-t4.log` (poll #61–#98, dpkg_lines + postboot_exit — T5 đếm lại từng poll); T5-247 LIMITS §1/§2/§7 (snapshot #205 + pin #205 FINAL + quan sát #206 lúc đầu — T5-248 kiểm lại toàn bộ, khớp từng số; pin #205 FINAL đã được parent chấp nhận ở (f)-247).
- **T9-248 chưa nộp LIMITS lúc T5 đóng cờ** (không có `docs/PHASE9_ROUND248_T9_LIMITS.md` lúc 06:28:43Z — T9 mới công bố `t9-248-pin206.out` + 2 file `*-247full.out`; verdict pin-cuối/E-247 của T9 chưa biết — parent quyết FINAL). P3-248/P4-248 chưa nộp LIMITS lúc T5 đóng cờ ngoài cửa DECODE §6 (mọi lần kiểm gate của T5 sau 06:28:22Z đều VẮNG); nếu P3/P4/T4 mở cửa sau đó thì không liên quan tới các lần ghi của T5.
- **Ghi chú đếm:** T5 đếm pin theo 2 sampler T9-247 (không có sampler thế hệ thứ ba trên #206 — T9-248 chỉ chạy sampler trên #207); UNION n=188 (không phải 442 như #205 — #205 có 2 thế hệ sampler).

## 8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND248_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND248_T5_LIMITS.md.done`, 0 B) + `hidden_files/round248-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round248-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round248-t5/` (`t5-248-pin206.py` + `t5-248-pin206.out` 37 PASS/0 FAIL, `t5-248-verify-replay.py` + `t5-248-verify-replay.out` 24 PASS/0 FAIL (bản chạy lại 06:28:22Z; bản đầu 20/24 với 4 FAIL lỗi assert — xem §6), `t5-248-fold.py` + `t5-248-fold.out` + `fold-248.out`/`fold-248-2.out` (= fold-idem) + `ledger-now-248.jsonl`).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round248-t5/stage-note-248.txt`.
- Kiểm ổn định sau khi ghi: aggregate-247 + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
