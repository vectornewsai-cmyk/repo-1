# PHASE9_ROUND246_T5_LIMITS.md — Luồng REPLAY/PIN (đợt 246)

Đợt 246 (Editing Core — đợt thứ 54 thực chạy theo hướng mới). Mở đợt: 23:35:51Z 06/12/2026 (06:35:51 +07 07/12). Hạn cứng: 02:35:51Z 07/12/2026. Luồng T5 (replay/pin) nộp cờ lúc ~00:42Z (trước hạn cứng, trước mốc nộp sớm 01:35Z).

Nguồn quyết: aggregate-245 bản parent **111.389 B / `7fd5fc35`, 278 dòng, 17 bullet (a)–(q), (q) parent-245 = 25** (kiểm trực tiếp trên đĩa lúc mở và lúc đóng cờ — KHÔNG đổi). §14.2-245: đợt sạch #28; tổng điền sẵn GIỮ 39; (f): Replay #198/#199 = ĐẦY ĐỦ 172/172 EXACT (chuỗi FULL 0 → 1 → 2); pin-cuối #199 = KHÔNG GHIM (biên CỰC MỎNG); pin #200 = GHIM — LẦN ĐẦU TIÊN; E-247 CHẤP NHẬN ghìm #8 (#199) + #9 (#200), VẪN MỞ; (m): Replay #200/#201/#202 + pin #201/#202 → T5-246/T9-246 (pin #201 KHÔNG GHIM đề xuất; pin #202: 1 mẫu CEIL rồi xả — KHÔNG phải ghìm). GAP lúc mở: §172 **1.841.544 B / `74060614`**, 3.168 dòng; **T01-246 append §173 trong lúc T5 làm việc** (xem §8) → GAP lúc T5 đóng cờ **1.857.586 B / `5df1eb14`**, 3.187 dòng.

Boots đợt này: **#203** btime 1796586163 = 19:42:43Z, boot_id `8b01a539-…` (theo §173/T01-246); **#204** btime 1796599715 = 23:28:35Z, boot_id `a7d0401f-4110-4479-873b-b7f0dada0c61` — boot lúc đợt mở, **sống 1.006 s, chết 23:45:21Z**; **#205** btime 1796600721 = 23:45:21Z, boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292` — boot hiện tại lúc T5 đóng cờ. **Reboot #203→#204 lúc 23:28:35Z = lần thứ 23 liên tiếp** (trước đợt mở 7m16s); **reboot #204→#205 lúc 23:45:21Z = lần thứ 24 liên tiếp, GIỮA ĐỢT** (9m30s sau khi đợt mở). Số lần reboot theo chuỗi: #201→#202 lần 21, #202→#203 lần 22 (theo §14.2-245) → #203→#204 lần 23 → #204→#205 lần 24; T01-246 xác nhận số thứ tự (survey #204/#205 thuộc T01-246).

**Tóm tắt verdict (đề xuất — parent quyết FINAL ở §14.2-246):** Replay **#200 = KHÔNG ĐỦ DỮ KIỆN — ĐỀ XUẤT** (0 nhân chứng trong toàn bộ 7.311 s đời boot — §1a). Replay **#201 = KHÔNG ĐỦ DỮ KIỆN — ĐỀ XUẤT** (quan sát trần tới 17:58:24Z nhưng đuôi mù 169 s > replay nhanh nhất từng quan sát 115 s — hạ theo quy tắc #187 — §1b). Replay **#202 = KHÔNG CHẠY — ĐỀ XUẤT** (95 poll ghi log + 103 poll bỏ qua trong cửa DECODE nhưng được kẹp hai đầu, đuôi mù tối đa 12 s << 115 s — §1c). **Chuỗi FULL: #198 = 1 → #199 = 2 (đã chấp nhận ở (f)-245); #200 KĐDK → GIỮ 2; #201 KĐDK → GIỮ 2; #202 KHÔNG CHẠY → ĐỨT VỀ 0 (nếu parent chấp nhận cả ba).** Pin-cuối **#201 = KHÔNG GHIM — ĐỀ XUẤT** (T5 đếm độc lập **18/18 MATCH** với `t9-245-pin201.out`; biên RỘNG — §2). Pin-cuối **#202 = KHÔNG GHIM — ĐỀ XUẤT** (đếm độc lập ĐẦY ĐỦ từ live log T9-245, gồm đuôi sau-freeze 15/16 mẫu; biên MỎNG phía sampler main: tái ghim 103 s = 1,6× đuôi mù, burst cần 1,17× burst-max — §3). **E-247: KHÔNG có lần ghìm mới** (#202 chỉ 1 mẫu CEIL rồi xả ngay — KHÔNG phải ghìm; #201 0 CEIL); **VẪN MỞ** (§4). **Fold GIỮ #17** (kiểm lần thứ 32 — §5). **libevent-2.1-7: lần xác nhận NO candidate thứ 33** (đo thật trên #205 đã provisioning — §6). **T5 tự báo 1 vi phạm DECODE** (2 file snapshot #205 ghi lúc 23:50:29Z trong cửa DECODE — parent gán số — §7).

## 1. Verdict: REPLAY #200/#201 KĐDK; #202 KHÔNG CHẠY — ĐỀ XUẤT

### 1a. #200 — KHÔNG ĐỦ DỮ KIỆN — ĐỀ XUẤT

Boot `2cb09932-…`, btime 1796564464 = 13:41:04Z, **chết 15:42:55Z (= btime #201), sống 7.311 s**. Bằng chứng (script `t5-246-verify-replay.py`, 32 PASS/0 FAIL):

- **Watcher-244: 0 dòng mang boot `2cb09932`** trong toàn bộ `replay-watch-244.log` (17 poll #198 + 154 poll #199; poll cuối 13:41:24Z trên #199 — watcher chết cùng reboot #199→#200 13:41:04Z).
- **Không có snapshot dpkg/history nào cho #200** trên toàn cây `hidden_files/` (tìm theo tên `*200*` + `dpkg`/`history` — 0 file).
- **T01-245 §4 đồng thuận:** "#199/#200 KHÔNG survey được 12/12 — ghi rõ 'không đủ dữ kiện'"; "dpkg.log: reset theo boot — nay là log #201; log #199/#200 đã mất"; "KHÔNG có selfcheck nào cho #200 trên đĩa; cell-health #200 là KHÔNG BIẾT".
- **T56-245 đồng thuận (POSTBOOT #200 = UNDETERMINED, FINAL đề xuất):** không có poll postboot nào từng chạy trên #200; journal volatile chỉ còn #201 rồi #202; các luồng LÀM VIỆC trên #200 (T4 stats, T9 sampler/driver, T10-verify) nhưng không luồng nào chạy postboot check (T8-244 ACQ cuối 13:00:02Z — TRƯỚC reboot; T9-244 sampler chỉ đo RAM).
- **Tiền lệ: #197 = KHÔNG ĐỦ DỮ KIỆN (FINAL, (f)-244) — cùng mẫu** (không watcher, không snapshot, không selfcheck, log reset theo reboot). Bằng chứng gián tiếp (#200 gần như chắc chắn trần như #196 — T9 sampler chạy 13:42–14:30Z không thấy dấu hiệu provisioning; ENOSPC #200 THÔ 42 @14:30:02Z) KHÔNG đủ để phán KHÔNG CHẠY: FAIL/KHÔNG CHẠY cần một lần quan sát trực tiếp, còn đây là không có quan sát nào.
- **Đề xuất parent:** chấp nhận #200 KHÔNG ĐỦ DỮ KIỆN (không phải KHÔNG CHẠY).

### 1b. #201 — KHÔNG ĐỦ DỮ KIỆN — ĐỀ XUẤT (hạ theo quy tắc #187)

Boot `70780d92-…`, btime 1796571775 = 15:42:55Z, **chết 18:01:13Z (= btime #202), sống 8.298 s**. Bằng chứng:

- **Watcher-245 kiếp 1: 29 poll (17:44:12–17:58:24Z), TẤT CẢ 2 dòng md5 `522d1bd4`**, cache 0, lists 3, gst_sys 0, KHÔNG tiến trình apt/dpkg nào trong mọi poll; khe giữa các poll max **31 s**; START 17:44:12Z init 2 dòng/`522d1bd4`, init_mtime 15:43:57Z (boot+62s); STALL-OBSERVED 17:44:12Z (boot_age 7.277 s, frozen 7.215 s — MONITOR-ONLY).
- **Snapshot `dpkg-log-201-live-1745Z.txt`** (copy 17:46Z, gate sạch): **2 dòng, 94 B, md5 `522d1bd4`** — khớp từng poll.
- **Corroboration độc lập:** T01-245 selfcheck 17:42:01Z (lib 0/6, GST 0, dpkg 2 dòng, cache 0, lists 3); T8-245 selfcheck 17:45:26Z (lib 0/6, dpkg 2 dòng, cache 0); T56 poll0 17:42:06Z FAIL (thiếu 5 lib, GST 0, apt 0/13); **T4-245: 18 poll trên #201, TẤT CẢ dpkg_lines=2**, poll cuối #18 17:58:21Z.
- **Vấn đề — watcher kiếp 1 chết SỚM không rõ nguyên nhân (F-245-T56-14):** poll cuối **17:58:24Z**; tiến trình chết trong khung (17:58:24Z, 18:01:13Z] — TRƯỚC reboot 2m49s (poller T4 còn sống tới 18:00:36Z trong bộ nhớ nên cell chưa chết lúc đó); không có dòng NEWBOOT/END/STOP nào. **Không có nhân chứng nào khác quan sát dpkg của #201 sau 17:58:24Z:** T4 poll #18 (17:58:21Z) còn SỚM HƠN poll cuối của watcher 3 s; T9-245 sampler chỉ đo RAM (mẫu 17:59:59Z/18:00:59Z không có dpkg); P3-245 smoke driver (17:58:51–18:01:13Z) không ghi dpkg (grep `dpkg` trong round245-p3 = 0 file); T56 poll1-runner #201 chết cùng reboot trong lúc sleep-chờ 18:50Z.
- **Đuôi mù: naive 169 s, off33 202 s, off40 209 s** (poll cuối 17:58:24Z wall → chết 18:01:13Z true). **Replay nhanh nhất từng quan sát là 115 s** (#198: 11:36:19–11:38:14Z) — **169 s > 115 s**: một lần replay tốc độ #198 CÓ THỂ bắt đầu sau 17:58:24Z và hoàn thành trước 18:01:13Z mà không để lại nhân chứng nào. Theo **quy tắc hạ #187** (đuôi mù 1.212 s đã đủ hạ NOT RUN → KĐDK) và tiền lệ #196 (NOT RUN chỉ đứng khi đuôi mù tối đa 27 s << 115 s), T5 KHÔNG thể phán KHÔNG CHẠY cho #201.
- **Đề xuất parent:** chấp nhận #201 KHÔNG ĐỦ DỮ KIỆN. T5 nêu rõ: đây là hạ verdict vì THIẾU nhân chứng trong 169 s cuối — không phải vì có dấu hiệu replay (mọi quan sát tới 17:58:24Z đều trần, đóng băng từ boot+62s).

### 1c. #202 — KHÔNG CHẠY — ĐỀ XUẤT

Boot `f6fe816f-…`, btime 1796580073 = 18:01:13Z, **chết 19:42:43Z (= btime #203), sống 6.090 s**. Bằng chứng:

- **Watcher-245 kiếp 2: 95 poll ĐÃ GHI (18:04:16–19:43:11Z), TẤT CẢ 2 dòng md5 `df91b25e`**, cache 0, lists 5, gst_sys 0, KHÔNG tiến trình apt/dpkg nào; START 18:04:16Z init 2 dòng/`df91b25e`, init_mtime 18:02:26Z (boot+73s).
- **103 poll BỎ QUA trong cửa DECODE run2 (18:04:41–~18:55:46Z)** — W1-SKIP-SUMMARY 18:56:06Z; tổng poll = 95 đã ghi + 103 bỏ qua = 198 poll trong 18:04:16–19:43:11Z (5.935 s / 30 s ≈ 198 — KHỚP). **Kẹp hai đầu:** poll trước khe 18:04:16Z = 2 dòng; poll sau khe 18:56:06Z = 2 dòng — một lần replay trong khe sẽ để lại dpkg.log 1.519 dòng VĨNH VIỄN và poll sau khe sẽ thấy >2 dòng. Không có. (Cùng logic kẹp khe như #196: khe 2.168 s được kẹp bởi poll 2 dòng hai đầu.)
- **Khe giữa các poll ĐÃ GHI (trừ khe W1): max 32 s** (top gaps: 3.110 s [khe W1], 32, 32, 31, 31 s). Không có dòng REPLAY nào trong log.
- **Corroboration độc lập:** T56 poll0 18:04:15Z + poll1 chính thức 19:00:03Z byte-identical FAIL (1.146 B / `40389b86` — thiếu 5 lib, GST 0, apt 0/13); T8-245 selfcheck 19:02:54Z + 19:31:04Z (lib 0/6, GST 0, dpkg 2 dòng, cache 0, lists 5); **T4-245: 112 poll trên #202, TẤT CẢ dpkg_lines=2** (#19 18:03:28Z → #130 19:29:46Z); T8 O8-GATE poll 19:28:52–19:38:53Z đều `dpkg=2`; `/var/log/apt/` KHÔNG TỒN TẠI trên #202.
- **Đuôi mù: naive −28 s, off33 5 s, off40 12 s** (poll cuối 19:43:11Z wall — wall nhanh ~33–40 s nên true ≈ 19:42:31–38Z, trước chết 19:42:43Z). **Tối đa 12 s << replay nhanh nhất 115 s** — không một lần replay nào có thể ẩn trong đuôi mù.
- **Đề xuất parent:** chấp nhận #202 KHÔNG CHẠY.

### 1d. Chuỗi FULL sau đợt này

- **#198 FULL → #198 = 1; #199 FULL → #199 = 2** (CHÍNH THỨC, (f)-245 — parent đã chấp nhận).
- **#200 KĐDK → chuỗi GIỮ 2** (KĐDK không FULL nên không tăng, không đứt — tiền lệ #197 KĐDK giữ chuỗi 0 ở (f)-244).
- **#201 KĐDK → chuỗi GIỮ 2.**
- **#202 KHÔNG CHẠY → chuỗi ĐỨT VỀ 0** (nếu parent chấp nhận cả ba đề xuất).
- Chuỗi repair toàn cục GIỮ 12 (không có sự kiện repair nào trên #200/#201/#202 — ledger ts không đổi, xem §5).

### 1e. #204 / #205 — QUAN SÁT (KHÔNG PHÁN VERDICT — thuộc T5-247)

- **#204 — trần lúc đo, KHÔNG có snapshot file.** Boot `a7d0401f-…`, btime 1796599715 = 23:28:35Z, chết 23:45:21Z (sống 1.006 s). T5 quan sát trực tiếp lúc ~23:43Z (exec): live dpkg.log **2 dòng, md5 `879ce6be`** (`2026-12-06 23:35:40/41 startup packages configure` ×2 — boot+7m05s). **KHÔNG kịp snapshot trước reboot 23:45:21Z** — live log đã reset thành log #205; quan sát trên chỉ là dòng exec trong phiên, KHÔNG phải file đóng băng. T9-246 sampler có 5 mẫu trên #204 (ram-sampler.log). T5 ghi rõ giới hạn này cho T5-247, không tô vẽ thành bằng chứng snapshot.
- **#205 — REPLAY ĐÃ CHẠY XONG trong lúc T5 làm việc.** Boot `27c587da-…`, btime 1796600721 = 23:45:21Z. Snapshot giữa-lúc-cài `dpkg-log-205-live-2350Z.txt` (copy 23:50:29Z — **TRONG CỬA DECODE, xem §7**): **488 dòng, 35.935 B, md5 `e6fd865a`, 50 cài đặt** (đầu 23:47:31 libaspell15, cuối 23:50:21 librsvg2-common); history `apt-history-205-live-2350Z.txt` 92 dòng, 13.077 B, 18 Start-Date (đầu 23:47:29, cuối 23:50:20). Snapshot cuối `dpkg-log-205-live-final.txt` (copy 00:39:16Z, gate sạch): **1.519 dòng, 112.599 B, md5 `7d38994f`, 172 cài đặt, tập == tập #167** (thiếu = [], ngoài tập = []), **thứ tự == thứ tự #199**; cửa sổ cài **23:47:31–23:54:09Z (398 s, boot+130s..+528s)**; history cuối `apt-history-205-live-final.txt` 263 dòng, 39.177 B, md5 `4f1292d3`, **52 Start-Date** (23:47:29–23:54:06Z — khớp đúng 52 entry của #199). **Verdict replay #205 thuộc T5-247** — T5-246 chỉ đóng băng bằng chứng (2 snapshot + history).

## 2. Pin-cuối #201 — KHÔNG GHIM (T5-246 đếm độc lập, 18/18 MATCH với T9-245)

| | main (T9-245 FROZEN) | live (T9-245 FROZEN) |
|---|---|---|
| n / khoảng | 15, 17:46:57–18:00:59Z | 16, 17:46:58–18:01:10Z |
| CEIL-samples | 0 | 0 |
| maxbal | 2.189.180 (33,97%) | 2.308.120 (35,82%) |
| minavail | 2.359.012 | 2.329.672 |
| first | 17:46:57Z bal 693.356 avail 5.801.860 load1 4,13 | 17:46:58Z bal 693.356 avail 5.798.240 load1 4,13 |
| last | 18:00:59Z bal 1.125.316 (17,46%) avail 2.852.048 load1 9,46 gap 5.318.508 | 18:01:10Z bal 1.125.316 (17,46%) avail 3.155.148 load1 9,47 gap 5.318.508 |
| max-rise | 384.868 kB/phút (17:50:57→17:51:57Z) | 384.868 kB/phút (17:51:10→17:52:10Z) |
| last-pair-rise | +62.380 kB/phút | −68.692 kB/phút |
| đuôi mù naive/off33/off40 | 14 s / 47 s / 54 s | 3 s / 36 s / 43 s |
| tái ghim (max-rise) | 829 s (15,4× đuôi off40) | 829 s (19,3× đuôi off40) |
| burst cần / burst-max #173 | 98.490,9 kB/s = **10,71×** | 123.686,2 kB/s = **13,44×** |

- **UNION n=31, CEIL-samples=0, maxbal=2.308.120.** CEIL segments = [] cả hai sampler.
- **Đối chiếu T9-245** (`t9-245-pin201.out`): **18/18 MATCH** (9 chỉ số × 2 sampler, khớp từng số; re-pin 829,14 → 829 làm tròn). Script `t5-246-pin.py`: **33 PASS, 0 FAIL** (18 so sánh #201 + 15 assert #202).
- **Hướng: KHÔNG GHIM** — 0 CEIL trong 31 mẫu, max chỉ 35,82% (xa trần), mẫu cuối 17,46% với gap 5.318.508 kB, tái ghim 829 s = 15,4–19,3× đuôi mù, burst cần 10,71–13,44× burst-max. Biên RỘNG. **Caveat:** đầu đời mù ~7.409/7.410 s (sinh 15:42:55Z → mẫu đầu 17:46:57Z) — không ảnh hưởng pin-cuối (chỉ xét cuối đời); chỉ là caveat E-247: KHÔNG kết luận #201 có ghìm trong đầu đời hay không.
- **Đề xuất parent:** Pin-cuối #201 = KHÔNG GHIM (FINAL). T9-246 đối chiếu thêm theo (m)-245.

## 3. Pin-cuối #202 — KHÔNG GHIM (T5-246 đếm độc lập ĐẦY ĐỦ từ live log; biên MỎNG phía main)

| | main (T9-245 LIVE log) | live (T9-245 LIVE log) |
|---|---|---|
| n / khoảng | 99, 18:04:10–19:42:20Z | 100, 18:04:12–19:43:13Z |
| CEIL-samples | 1 | 1 |
| maxbal | 6.443.824 (**100,00%** CEIL) | 6.443.824 (**100,00%** CEIL) |
| minavail | 319.120 (@18:51:13Z) | 323.176 (@18:40:12Z) |
| first | 18:04:10Z bal 3.719.140 avail 1.414.424 load1 7,73 | 18:04:12Z bal 3.719.140 avail 1.384.936 load1 7,73 |
| last | 19:42:20Z bal 5.766.792 (89,49%) avail 899.496 load1 1,04 gap 677.032 | 19:43:13Z bal 5.846.276 (90,73%) avail 813.444 load1 0,77 gap 597.548 |
| max-rise | 393.216 kB/phút (19:20:20→19:21:20Z) | 393.216 kB/phút (19:20:13→19:21:13Z) |
| last-pair-rise | **+133.984 kB/phút (ĐANG LEO)** | **+122.560 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | 23 s / 56 s / 63 s | −30 s / 3 s / 10 s |
| tái ghim (max-rise) | 103 s (**1,6×** đuôi off40) | 91 s (9,1× đuôi off40) |
| burst cần / burst-max #173 | 10.746,5 kB/s = **1,17×** | 59.754,8 kB/s = **6,50×** |

- **UNION n=199, CEIL-samples=2, maxbal=6.443.824.**
- **Chuỗi CEIL: đúng 1 mẫu mỗi sampler** (main 18:51:13Z / live 18:51:12Z, bal = CEIL, avail 319.120/347.876, load1 2,14); mẫu trước 6.376.788 (98,96% CEIL), mẫu sau 5.002.032 (77,6% CEIL) — **chạm rồi XẢ ngay trong 60 s**, KHÔNG phải ghìm (xem §4).
- **Đuôi sau-freeze (19:27:54Z → chết): 15 mẫu main + 16 mẫu live, 0 CEIL**, maxbal 5.766.792/5.846.276 — hình ảnh frozen (1 CEIL) KHÔNG đổi khi cộng đuôi. Bal ≥ 6M: 14/14 mẫu (18:36–18:51Z, peak 99,06% trước khi chạm) là dao động gần trần như #196.
- **Áp tiêu chí (C1–C4):** (C1) mẫu cuối dưới CEIL (89,49%/90,73%) với gap 677.032/597.548 kB → hướng KHÔNG GHIM — NHƯNG last-pair-rise DƯƠNG ở cả hai sampler (balloon ĐANG LEO về trần, khác #199/#196 đang rơi); (C2) tái ghim 103 s > đuôi off40 63 s (main, **chỉ 1,6×**) và 91 s > 10 s (live, 9,1×) → KHÔNG GHIM ở cả hai sampler, biên phía main MỎNG (ngang #199: 1,5–1,7×); (C3) burst cần 1,17× (main) / 6,50× (live) burst-max — **cả hai > 1,0×** (khác #199: live 0,99× chia rẽ); ở offset 33 s thì main 1,31× — vẫn > 1,0×; (C4) verdict KHÔNG GHIM đứng ở mọi offset 33–40 s trên mọi tiêu chí (naive: main 4,5×/3,20×).
- **Kịch bản tái ghim đòi:** balloon đang leo +133.984 kB/phút ở mẫu cuối phải tăng tốc lên tốc độ burst 10.746,5 kB/s (1,17× burst nhanh nhất từng quan sát, 1,64× max-rise bền vững của chính #202) và duy trì suốt 63 s — trong khi 3 mẫu cuối chỉ leo ~+130k kB/phút. Không có tiền lệ nào cho kiểu tăng tốc này trong dữ liệu.
- **T5 nêu rõ biên mỏng, không giấu:** phía main (1,6× đuôi mù; 1,17× burst-max) là biên mỏng thứ hai từ trước đến nay sau #199 (1,5–1,7×; 0,99×) — nhưng khác #199 ở chỗ (C3) KHÔNG chia rẽ (cả hai sampler > 1,0×) và (C1) gap còn lớn (677k/598k kB). **Đề xuất parent:** Pin-cuối #202 = KHÔNG GHIM (FINAL), ghi rõ biên mỏng phía main. T9-246 đối chiếu thêm theo (m)-245.

## 4. E-247 — KHÔNG CÓ LẦN GHÌM MỚI; VẪN MỞ

- **Trên #201: KHÔNG có lần ghìm mới.** 0 mẫu CEIL trong 31 mẫu (UNION), max 35,82%.
- **Trên #202: KHÔNG có lần ghìm mới.** Đúng **1 mẫu CEIL** mỗi sampler (18:51:13Z main / 18:51:12Z live) rồi XẢ ngay (18:52:13Z còn 77,6% CEIL) — chạm rồi xả trong ~1 phút, cùng mẫu #192 (3 run n=1 rời rạc, chạm xong xả) — KHÔNG phải ghìm. 14 mẫu bal≥6M là dao động gần trần như #196 (0 CEIL trong 274 mẫu, max 99,38%).
- **Trên #200: KHÔNG có lần ghìm mới được xác nhận thêm đợt này** — hồ sơ ghìm #9 đã chấp nhận ở (f)-245 (102 mẫu = 63+26+13, dip 4+2 ngắn + nông, VẪN GHÌM lúc chết); T5-246 không đếm lại (log T9-244 đã đóng băng).
- **E-247 VẪN MỞ** (chuỗi ghìm: #176/#177/#178/#180/#187/#194/#195 + #199 thứ 8 + #200 thứ 9).

## 5. Fold — kiểm lần thứ 32, FOLD GIỮ #17 (ledger KHÔNG đổi)

Live ledger lúc fold (~00:41Z): `/var/lib/hatch/os-intent/ledger.jsonl`, 3.107 B, md5 `ff0cbd72` — **BYTE-IDENTICAL với ledger-now-245.jsonl**; ts **1796433683** (= 2026-12-05T01:21:23Z — KHÔNG ĐỔI so với fold-245; replay #205 ĐẦY ĐỦ 172 cài đặt cũng không đổi ts, như #198/#199/#200), added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #17: so sánh tập added 246 vs 245 = bằng nhau từng gói và cùng thứ tự, removed [] cả hai), sha256 field VẮNG trong JSON. Fold trên bản sao (snapshot → fold, tái tạo từ định dạng `install <added joined by space>\nremove <removed joined by space>\n` của fold-245.out): fold output **byte-identical với fold-245.out** (2.686 B, md5 `6d9c3c49`); re-fold byte-identical (xem `hidden_files/round246-t5/fold-246.out`, `fold-246-2.out` (= fold-idem), `ledger-now-246.jsonl`). Tự kiểm phương pháp: tái tạo fold từ ledger-now-245.jsonl cho đúng md5 `6d9c3c49` — KHỚP. **Ledger SỐNG QUA CẢ BA reboot #202→#203, #203→#204, #204→#205** (md5 không đổi — `/var/lib/hatch` persistent, khác với `/var/log/dpkg.log` bị reset theo cell).

**Ts ledger KHÔNG ĐỔI 1796433683** và **tập added không đổi** — không có trạng thái ledger mới; theo tiền lệ T5-228, **đây KHÔNG phải fold mới — FOLD GIỮ #17**. T5 ghi rõ cả hai số (ts không đổi + tập không đổi) để parent/T10 đối chiếu — không giấu ts sau lưng fold output (fold output không chứa ts nên byte-identical).

**Ghi chú đếm:** T5 đếm theo số lần kiểm (245 = lần 31, **246 = lần 32**); số fold (#17) theo trạng thái ledger; cả hai đều ghi rõ để parent/T10 đối chiếu. **Chuỗi repair toàn cục GIỮ 12 (xem §1d; #200/#201/#202 không có sự kiện repair).**

## 6. libevent + quan sát RAM-min (quan sát, KHÔNG phán)

- **libevent-2.1-7 trên #205: NO candidate — LẦN XÁC NHẬN THỨ 33.** `apt-cache policy libevent-2.1-7` trả về `Installed: (none) / Candidate: (none)` (exit 0) trên cell #205 ĐÃ PROVISIONING (replay xong 172 cài đặt; `/var/lib/apt/lists/` có 34 entry thật — khác lần đo #201: cell trần, 0 lists, output rỗng, INCONCLUSIVE). Đây là lần đo đúng phương pháp trên cell đã provisioning — **số đứng 32 → 33 lần NO candidate**.
- **RAM-min đợt 246 (quan sát):** minavail #202 = **319.120 kB** (main, @18:51:13Z, bal = CEIL, load1 2,14) / 323.176 kB (live, @18:40:12Z, bal = CEIL) — KHÔNG phải kỷ lục (kỷ lục 180.792 kB đợt 243 GIỮ). Mẫu 169.860 kB đợt 210 vẫn CHƯA QUYẾT record-or-not (nợ riêng).
- **Cache sống qua reboot — T5-246 KHÔNG ĐO trên #205 (ghi rõ, không đoán):** T5-246 không có số cache nào cho #205 — watcher-246/T56-246 chưa có dữ liệu lúc T5 đóng cờ (thư mục round246-t56 TRỐNG lúc T5 kiểm; không có poll nào của watcher-246 trên đĩa). Hồ sơ đứng: 3 mẫu cache-0 (#196, #201, #202) vs 1 mẫu cache-sống (#199: 175 .deb). **T56-246/T01-246 đo cache #205** khi watcher-246 chạy; T5-246 không tự gán số 175 hay bất kỳ số nào khác cho #205.

## 7. W1 / DECODE — kiểm gate trước mọi lần ghi + TỰ BÁO 1 VI PHẠM

**W1: 0 ỨNG VIÊN TỰ BÁO. DECODE: 1 VI PHẠM TỰ BÁO (xem dưới).** T5-246 KHÔNG tự phán vi phạm thay parent — mọi ứng viên (nếu có) thuộc parent/T10 phán; T5 chỉ ghi đủ mốc giờ để parent phán.

- **Gate kiểm trước mọi lần ghi — 10 đường** (quy tắc (h)-234 + (i)-230 + bài học F-235-T5-1/F-244-T5-1/F-244-T5-2): `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE` (goal), `repo-1/hidden_files/W1-ACTIVE`, `hidden_files/round246-t4/W1-ACTIVE`, `hidden_files/round246-t01/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` (goal), `repo-1/hidden_files/DECODE-MEASURING`, `hidden_files/round246-t4/DECODE-MEASURING`, `hidden_files/round246-t01/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`.
- **Dòng thời gian gate đợt này (giờ wall):**
  - 23:44:08Z: kiểm 10 đường VẮNG → tạo thư mục round246-t5 (SẠCH).
  - 23:50:29Z: kiểm — **DECODE-MEASURING HIỆN** (lên 23:49:43Z) — nhưng 2 lệnh `cp` snapshot #205 trong CÙNG exec chạy vô điều kiện ngay sau đó, không dừng khi thấy marker hiện → **VI PHẠM (tự báo dưới)**.
  - 23:59:11Z: vòng chờ ghi nhận marker ĐÃ GỠ; 23:59:21Z marker LẠI LÊN (driver-246 run 2 DAT) → kiểm BLOCKED → **KHÔNG ghi gì** (gate đã chặn đúng — không có lần ghi nào trong cửa này).
  - 00:38:31Z: vòng chờ ghi nhận marker ĐÃ GỠ (driver-246 run 2 xong ~00:21–00:38Z).
  - 00:39:16Z: kiểm 10 đường VẮNG → viết 3 script + snapshot cuối #205 (SẠCH).
  - 00:39:22Z: kiểm VẮNG → chạy verify-replay script (SẠCH).
  - 00:40:53Z: kiểm VẮNG → chạy pin script (SẠCH).
  - 00:40:57Z: kiểm VẮNG → chạy fold script (SẠCH).
  - 00:41:22Z: kiểm VẮNG (xác minh nền) → viết LIMITS này (SẠCH — xem mốc ghi cuối file).
- **VI PHẠM TỰ BÁO (parent gán số ở §14.2-246): 2 file snapshot #205 ghi lúc ~23:50:29Z trong cửa DECODE** — `dpkg-log-205-live-2350Z.txt` (488 dòng, md5 `e6fd865a`) + `apt-history-205-live-2350Z.txt` (92 dòng, 13.077 B). Marker lên **23:49:43Z** (mtime file), ~46 s trước lần ghi; lệnh kiểm marker chạy trước trong cùng exec (và ĐÃ HIỆN marker) nhưng các lệnh `cp` chạy vô điều kiện ngay sau đó, không dừng khi thấy marker hiện. **Đúng mẫu F-244-T9-1 / F-245-T9-1** (T9-245 §8: 3 script analyze 17:58:58Z trong cửa D1, 7 s sau khi marker lên). T5 giữ nguyên 2 file làm bằng chứng, KHÔNG viết lại, KHÔNG xóa. Chủ cửa chưa xác định từ log P3-246 (driver-246 log chỉ ghi DAT 23:53:44Z cho lượt chạy sau; marker 23:49:43Z có thể là P4-246 hoặc lượt chạy trước của P3 — T5 không suy đoán). **Bài học:** kiểm marker PHẢI là điều kiện dừng lệnh (`[ -e marker ] && exit`), không phải một dòng `ls` rồi chạy tiếp vô điều kiện — T5-246 đã áp dụng đúng điều này cho MỌI lần ghi sau đó (gate-check 00:0xZ BLOCKED đã dừng lệnh ghi; các lần ghi 00:39–00:41Z đều có kiểm VẮNG ngay trước trong cùng lệnh).
- **Cửa DECODE đợt 246 (theo marker + driver-246.log):** cửa 1 mở 23:49:43Z → gỡ ~23:59:11Z (P3 driver-246 run 1: DAT 23:53:44Z, GO 23:55:08Z — marker được tạo lại 23:55:36Z sau GO, nên cửa kéo dài qua 2 lượt DAT/GO); cửa 2: DAT 23:59:21Z (driver-246 run 2) → gỡ ~00:38:31Z. T5 không gán số cửa — parent/T10 phán.
- Daemon T9-246/T56-246 append theo cadence (ram-sampler/b2watch/replay-watch trên #205) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5.
- **Không có F-246-T5-x nào khác.** Không tự phán vi phạm thay parent.

## 8. Nguồn đợt này — aggregate-245 đổi KHÔNG; GAP §173 append bởi T01-246; reboot #204→#205 giữa đợt; đối chiếu chéo

- **Aggregate-245 KHÔNG đổi trong lúc T5 làm việc** (kiểm md5/size lúc 23:49Z và lúc đóng: 111.389 B / `7fd5fc35`, 278 dòng — KHÔNG đổi).
- **GAP ĐÃ ĐỔI trong đợt 246 — kiểm trước/sau thật:** baseline lúc mở 1.841.544 B / `74060614`, 3.168 dòng, tới §172; lúc T5 đóng cờ **1.857.586 B / `5df1eb14`**, 3.187 dòng (+16.042 B / +19 dòng) — **T01-246 append §173 (Đợt 245)** trong lúc T5 làm việc (file `round246-t01/gap173-draft.md` + `append-gap173.py` trên đĩa; §173 trích §14.2-245 bản parent THẬT + số đếm ADOPTED (q)-245 — hợp lệ, không phải viết lại nền bất hợp lệ). GAP không đổi thêm tới lúc đóng cờ.
- **Reboot #203→#204 lúc 23:28:35Z, lần thứ 23** — xảy ra TRƯỚC khi đợt 246 mở 7m16s (đợt mở trên #204 đã sống ~7m16s). **Reboot #204→#205 lúc 23:45:21Z, lần thứ 24, GIỮA ĐỢT** (9m30s sau mở) — giết mọi daemon T9-246/T56-246 tiềm năng trên #204 (T9-246 sampler có 5 mẫu trên #204 trước reboot; T56-246 chưa spawn watcher lúc đó — thư mục round246-t56 TRỐNG lúc T5 kiểm 23:4xZ). #204 sống 1.006 s (23:28:35Z → 23:45:21Z); #203 sống 13.552 s (19:42:43Z → 23:28:35Z).
- **Đối chiếu chéo:** T01-246 gap173-draft (§14.2-245 (f)/(m)/(q) — KHỚP brief: pin #201 KHÔNG GHIM đề xuất; pin #202 1 mẫu CEIL rồi xả; (q) parent-245 = 25; #203 btime 1796586163, boot_id `8b01a539-…`); T56-245 LIMITS (§1: watcher-245 2 kiếp + F-245-T56-14 kiếp 1 chết sớm + POSTBOOT #200 UNDETERMINED + #201/#202 FAIL đề xuất — KHỚP từng số T5 đếm lại: 29 poll #201, 95 + 103 poll #202, blind tail, snapshot md5); T9-245 `t9-245-pin201.out` (T5 đếm độc lập **18/18 MATCH**); T9-245 §1/§4.3 (frozen #202 n=84/84, CEIL 1/1, minavail 319.120/323.176 — T5 kiểm lại từ frozen log: KHỚP từng số; 1 mẫu CEIL rồi xả — KHỚP đếm live log đầy đủ); T8-245 LIMITS (§5/§77/§107–108: selfcheck #201 17:45:26Z + #202 19:02:54Z/19:31:04Z dpkg 2 dòng; O8-GATE poll 19:28:52–19:38:53Z dpkg=2 — KHỚP); T4-245 poll-t4.log (18 poll #201 + 112 poll #202, TẤT CẢ dpkg_lines=2 — KHỚP); T5-245 LIMITS (§1d snapshot #201 2 dòng/`522d1bd4` — KHỚP; §5/§6 pin #199/#200 — T5-246 KHÔNG đếm lại).
- **T9-246 chưa nộp LIMITS lúc T5 đóng cờ** (sampler đang chạy trên #205: 5 mẫu #204 + 4 mẫu #205 lúc T5 kiểm 23:5xZ); pin #201/#202 FINAL thuộc T9-246 đối chiếu + parent quyết (T5 trình số đếm độc lập ở §2/§3).
- **P3-246/P4-246 chưa mở cửa DECODE nào khác lúc T5 đóng cờ ngoài 2 cửa §7** (mọi lần kiểm gate của T5 sau 00:38Z đều VẮNG); nếu P3/P4 mở cửa sau đó thì không liên quan tới các lần ghi của T5.

## 9. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND246_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND246_T5_LIMITS.md.done`, 0 B) + `hidden_files/round246-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round246-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round246-t5/` (`t5-246-verify-replay.py` + `t5-246-verify-replay.out` 32 PASS/0 FAIL, `t5-246-pin.py` + `t5-246-pin.out` 33 PASS/0 FAIL, `t5-246-fold.py` + `t5-246-fold.out` + `fold-246.out`/`fold-246-2.out` (= fold-idem) + `ledger-now-246.jsonl`, `dpkg-log-205-live-2350Z.txt` 488 dòng md5 `e6fd865a` (**ghi trong cửa DECODE — vi phạm tự báo, giữ làm bằng chứng**), `apt-history-205-live-2350Z.txt` 92 dòng (**cùng vi phạm**), `dpkg-log-205-live-final.txt` 1.519 dòng md5 `7d38994f` (gate sạch), `apt-history-205-live-final.txt` 263 dòng md5 `4f1292d3` (gate sạch)).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round246-t5/stage-note-246.txt`.
- Kiểm ổn định sau khi ghi: aggregate-245 + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
