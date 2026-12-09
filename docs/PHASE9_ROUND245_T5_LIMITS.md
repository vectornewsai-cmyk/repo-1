# PHASE9_ROUND245_T5_LIMITS.md — Luồng REPLAY/PIN (đợt 245)

Đợt 245 (Editing Core — đợt thứ 53 thực chạy theo hướng mới). Mở đợt: 17:35:51Z 07/12/2026 (00:35:51 +07). Hạn cứng: 20:35:51Z. Luồng T5 (replay/pin) nộp cờ lúc ~17:52Z (trước hạn cứng, trước mốc nộp sớm 19:35Z).

Nguồn quyết: aggregate-244 bản parent **83.498 B / `c957e9a6`, 203 dòng, 17 bullet (a)–(q), (q) parent-244 = 23** (kiểm trực tiếp trên đĩa lúc mở verify và lúc đóng cờ — KHÔNG đổi). §14.2-244 (f): Replay #196 = KHÔNG CHẠY (FINAL); #197 = KHÔNG ĐỦ DỮ KIỆN (FINAL); chuỗi FULL = 0; Pin-cuối #196 = KHÔNG GHIM (FINAL); Pin #198 (số thô T9): n=10/10, CEIL 0, max 68,48% — KHÔNG GHIM (đề xuất); Pin #199 CHƯA QUYẾT — T9-245 phán (ứng viên ghìm E-247 thứ 8); Pin #200 (số thô, chỉ tới 14:31Z): chuỗi CEIL 13:56:22–14:31:22Z n=36, VẪN GHÌM lúc hết log — ứng viên thứ hai, T9-245/T5-245 phán. §14.2-244 (g): #200 btime 1796564464 = 13:41:04Z, boot_id `2cb09932-…`; reboot #199→#200 = lần 19. §14.2-244 (m): Replay #197/#198/#199 + pin #197/#198/#199/#200 → T5-245 / T9-245.

Boots đợt này: **#200** btime 1796564464 = 13:41:04Z, chết 15:42:55Z, sống 7.311 s. **#201** btime 1796571775 = 15:42:55Z, boot_id `70780d92-49ec-4411-be1d-831df3d21f8e` — boot hiện tại lúc T5 đóng cờ (T5 kiểm trực tiếp `uptime -s` + `/proc/sys/kernel/random/boot_id`; T01-245 survey 12/12 khớp độc lập). **Reboot #200→#201 lúc 15:42:55Z = lần thứ 20 liên tiếp không lên kế hoạch** (xảy ra SAU khi parent đóng đợt 244 lúc 15:22Z, TRƯỚC khi đợt 245 mở 17:35:51Z). **KHÔNG có reboot mới trong đợt 245 tính đến lúc T5 nộp cờ** (uptime -s vẫn 15:42:55Z lúc 17:49:51Z; T01-245 đồng thuận).

**Tóm tắt verdict (đề xuất — parent quyết FINAL ở §14.2-245):** Replay **#198 = ĐẦY ĐỦ (FULL) 172/172 EXACT — ĐỀ XUẤT** (caveat đuôi mù 177 s — §1a). Replay **#199 = ĐẦY ĐỦ (FULL) 172/172 EXACT — ĐỀ XUẤT** (mạnh hơn #198: có quan sát ĐANG CÀI + watcher corroboration tới sát chết — §1b). **Chuỗi FULL: #198 = 1 (mở chuỗi mới) → #199 = 2 (nếu parent chấp nhận cả hai).** Pin-cuối **#196 = KHÔNG GHIM** (đếm độc lập lần 2, **18/18 MATCH** với T9-244 — §2). Pin **#197 = KHÔNG ĐỦ DỮ KIỆN** (0 mẫu — §3). Pin **#198 = KHÔNG GHIM** (đếm độc lập, **18/18 MATCH** với T9-244 — §4). Pin **#199 — T5 KHÔNG TỰ QUYẾT** (đếm độc lập **18/18 MATCH** với số thô T9-244; ứng viên ghìm E-247 thứ 8: 1 chuỗi CEIL 22 mẫu, đã XẢ trước chết; biên CỰC MỎNG — re-pin 65 s chỉ 1,5–1,7× đuôi mù, burst cần 0,99–1,10× burst-max #173 — verdict thuộc T9-245/parent — §5). Pin **#200 — T5 KHÔNG TỰ QUYẾT** (đếm độc lập ĐẦY ĐỦ từ live log: 3 chuỗi CEIL 63+26+13 = 102 mẫu/sampler, 2 dip NGẮN + NÔNG, VẪN GHÌM lúc chết; ứng viên ghìm thứ hai, dài hơn hẳn tiền lệ #195 — verdict thuộc T9-245/parent — §6). **E-247: KHÔNG có lần ghìm mới ĐƯỢC XÁC NHẬN đợt này; VẪN MỞ** (§7). **Fold GIỮ #17** (kiểm lần thứ 31 — §8). **T5 tự báo 0 vi phạm DECODE/W1 đợt này** (§10).

## 1. Verdict: REPLAY #198 + #199 ĐẦY ĐỦ (FULL) 172/172 EXACT — ĐỀ XUẤT

### 1a. #198 — REPLAY ĐẦY ĐỦ — ĐỀ XUẤT

Boot `3ac284a3-…`, btime 1796556807 = 11:33:27Z, **chết 11:48:44Z (= btime #199), sống 917 s**. Bằng chứng (T5-245 đếm lại độc lập từ snapshot + watcher log của T5-244/T56-244 — script `t5-245-verify-replay.py`, 33 PASS/0 FAIL):

- **Snapshot `dpkg-log-198-live-1141Z.txt`** (copy 11:42:29Z — TRƯỚC reboot 11:48:44Z): **1.519 dòng, 112.599 B, md5 `c794a6a5`, 172 cài đặt, tập == tập #167** (thiếu = [], ngoài tập = []); cửa sổ cài **11:36:19–11:38:14Z (115 s, boot+171s..+287s)**; khe trong-lúc-cài max **7 s** (≤ 60 s theo tiêu chí (f)-237 — KHÔNG đình trệ trong lúc cài).
- **Watcher-244: 14 poll trên #198 (11:39:15–11:45:47Z), TẤT CẢ 1519/`c794a6a5`**, cache 175, lists 39, gst_sys 269; START 11:39:15Z init đã 1519/`c794a6a5` (init_mtime 11:38:15Z — 1 s sau lần cài cuối 11:38:14Z — khớp khít); REPLAY_DONE gắn cờ ngay poll đầu.
- **Snapshot nay là BẢN GHI DUY NHẤT của log #198** (live log đã là #201; log #198 reset theo reboot #198→#199, rồi lại reset lúc #199→#200 và #200→#201).
- **CAVEAT — đuôi mù 177 s:** poll cuối 11:45:47Z wall vs death 11:48:44Z true → naive **177 s**, off33 **210 s**, off40 **217 s** — DÀI HƠN replay nhanh nhất từng quan sát 115 s. T5 KHÔNG giấu: trong 177 s cuối đời #198, không còn nhân chứng nào quan sát dpkg.log.
- **Vì sao vẫn đề xuất FULL (không hạ KĐDK):** (a) tiền lệ #189/#195 — parent đã CHẤP NHẬN FULL với snapshot tính TRƯỚC reboot + mất log gốc; đuôi mù của #195 cũng ~2 phút (snapshot ~05:47Z, chết 05:49:08Z); (b) quy tắc hạ #187 áp cho claim KHÔNG CHẠY (một lần replay có thể ẩn trong đuôi mù) — ở đây claim là FULL: lần replay ĐÃ được quan sát trực tiếp HOÀN THÀNH (cửa sổ cài đóng 11:38:14Z với 172/172, tập == #167; watcher init 11:39:15Z đã 1519); một lần replay THỨ HAI giả định trong đuôi mù không thể hủy lần replay đã hoàn thành — verdict FULL nói về lần replay đó; (c) không có dấu hiệu nào của apt activity sau 11:38:14Z trong mọi nhân chứng còn sống (14 poll ổn định 1519, cache/lists/gst không đổi). **Đề xuất parent:** chấp nhận #198 FULL, ghi rõ caveat đuôi mù 177 s như trên.

### 1b. #199 — REPLAY ĐẦY ĐỦ — ĐỀ XUẤT (mạnh hơn #198)

Boot `6aef000a-…`, btime 1796557724 = 11:48:44Z, **chết 13:41:04Z (= btime #200), sống 6.740 s**. Bằng chứng:

- **Snapshot `dpkg-log-199-live-1225Z.txt`** (copy 12:25:37Z, gate sạch): **1.519 dòng, 112.599 B, md5 `d588ec10`, 172 cài đặt, tập == tập #167** (thiếu = [], ngoài tập = []); cửa sổ cài **11:50:13–11:54:44Z (271 s, boot+89s..+360s)**; khe trong-lúc-cài max **7 s**.
- **Watcher-244 bắt gặp replay ĐANG CHẠY:** poll 11:51:26Z (boot+162s) **444 dòng, md5 `4f2662f5`, apt pid 4221, gst_sys 32** — quan sát trực tiếp giữa cửa sổ cài (khác #198: ở đó watcher chỉ tới sau khi cài xong).
- **Watcher corroboration tới sát chết:** từ poll 12:21:34Z, TẤT CẢ poll đều **1519/`d588ec10`** (cache 175, lists 39, gst_sys 269) tới poll cuối **13:41:24Z wall** (đuôi mù naive −20 s, off33 **13 s**, off40 **20 s** — NHỎ HƠN NHIỀU so với replay nhanh nhất 115 s).
- **history.log snapshot `apt-history-199-live-1225Z.txt`: 52 Start-Date 11:50:13–11:54:43Z, md5 `71f78a6e`** — khớp cửa sổ cài từng giây.
- **Đề xuất parent:** chấp nhận #199 FULL. Đây là verdict FULL có bằng chứng mạnh nhất kể từ #195 (quan sát ĐANG CÀI + snapshot + history + watcher tới sát chết).

### 1c. Chuỗi FULL + #197 (giữ nguyên)

- **#197 = KHÔNG ĐỦ DỮ KIỆN (CHÍNH THỨC, (f)-244); #196 = KHÔNG CHẠY (CHÍNH THỨC, (f)-244)** — T5-245 KHÔNG đếm lại.
- **Chuỗi FULL (CHÍNH THỨC, nhánh (i) đã chốt): #193 KHÔNG CHẠY → 6 ĐỨT về 0; #194 FULL mở chuỗi mới #194 = 1; #195 FULL → 2; #196 KHÔNG CHẠY → ĐỨT về 0; #197 KĐDK không FULL → chuỗi GIỮ 0; #198 FULL (nếu parent chấp nhận đề xuất) → MỞ CHUỖI MỚI #198 = 1; #199 FULL (nếu parent chấp nhận đề xuất) → #199 = 2.** Chuỗi repair toàn cục GIỮ 12 (không có sự kiện repair nào trên #198/#199/#200 — ledger ts không đổi, xem §8).

### 1d. #201 — SNAPSHOT QUAN SÁT (KHÔNG PHÁN VERDICT — thuộc T5-246)

- **Live dpkg.log lúc T5 đóng cờ: 2 dòng, md5 `522d1bd4`** (`2026-12-06 15:43:57 startup packages configure` ×2) — **CELL TRẦN, chưa replay sau ~2h kể từ boot 15:42:55Z**. Snapshot `dpkg-log-201-live-1745Z.txt` (copy 17:46:xxZ, gate sạch) đã đóng băng trạng thái này cho T5-246.
- **Độc lập đồng thuận:** watcher-245 (T56-245) START 17:44:12Z init 2 dòng/`522d1bd4`, cache 0, lists 3, gst_sys 0; STALL-OBSERVED 17:44:12Z (boot_age 7.277 s, frozen 7.215 s); polls tới 17:49:15Z TẤT CẢ 2/`522d1bd4`. T01-245 selfcheck 17:42:01Z: lib 0/6 THIẾU, cache 0, lists 3 — CELL TRẦN. Postboot poll0 T56-245 (`t56-postboot-poll0-70780d92.log`, 1.146 B): FAIL libs (thiếu 5, gồm libevent-2.1.so.7) + FAIL GST (0 plugin) — T5 chỉ ghi quan sát, POSTBOOT #201 thuộc T56-245.
- **Caveat đứng (T01-245 §2): replay giữa phiên VẪN CÓ THỂ xảy ra sau lúc đo** (tiền lệ #199: trần lúc boot+~1m nhưng được replay giữa phiên) — snapshot này chỉ chứng minh trần TẠI LÚC ĐO.

## 2. Pin-cuối #196 — KHÔNG GHIM (T5-245 đếm độc lập lần 2, 18/18 MATCH với T9-244)

**Tóm tắt:** 0 mẫu CEIL trong 274 mẫu (2 sampler); max 6.403.936 = **99,38%** CEIL @07:43:09Z (live) / 07:43:11Z (main), gap chỉ 39.888 kB; mẫu cuối 6.239.000 = 96,82% CEIL, gap 204.824 kB, balloon ĐANG RƠI −145.252 kB/phút; tái ghim cần 41 s = 5,9×/4,1× đuôi mù off40. **Hướng: KHÔNG GHIM — biên MỎNG (ghi rõ dưới).** Script `t5-245-pin.py` đếm lại độc lập từ log gốc (không copy số T9): **79 PASS, 0 FAIL**.

| | main (T9-243) | live (T9-243) |
|---|---|---|
| n / khoảng | 137, 05:51:08–08:07:12Z | 137, 05:51:08–08:07:09Z |
| CEIL-samples | 0 | 0 |
| maxbal | 6.403.936 (99,38%) | 6.403.936 (99,38%) |
| minavail | 244.188 | 249.976 |
| first | 05:51:08Z bal 4.635.828 avail 1.514.468 load1 2,68 | 05:51:08Z bal 4.635.828 avail 1.506.008 load1 2,68 |
| last | 08:07:12Z bal 6.239.000 (96,82%) avail 427.892 load1 0,66 gap 204.824 | 08:07:09Z bal 6.239.000 (96,82%) avail 423.388 load1 0,63 gap 204.824 |
| max-rise | 297.400 kB/phút (06:20:09→06:21:09Z, d=297.400) | 297.400 kB/phút (06:20:08→06:21:08Z, d=297.400) |
| last-pair-rise | −145.252 kB/phút | −145.252 kB/phút |
| đuôi mù naive/off33/off40 | −33 s / 0 s / 7 s | −30 s / 3 s / 10 s |
| tái ghim (max-rise) | 41 s (5,9× đuôi off40) | 41 s (4,1× đuôi off40) |
| burst cần / burst-max #173 | 29.260,6 kB/s = **3,18×** | 20.482,4 kB/s = **2,23×** |

- **UNION n=274, CEIL-samples=0, maxbal=6.403.936.** CEIL segments = [] cả hai sampler.
- **Đối chiếu T9-244** (`t9-244-pin196.out`): 9 chỉ số × 2 sampler = **18/18 MATCH** (n, CEIL, maxbal, minavail, last-bal, gap, max-rise, last-pair-rise, re-pin — khớp từng số, kể cả cửa sổ max-rise 06:20:09Z/06:20:08Z). Đây là lần đếm độc lập THỨ HAI khớp T9-244 từng số (lần đầu: T5-244, 16 PASS).
- **Biên MỎNG (T5 không giấu):** tái ghim 41 s chỉ gấp 4,1–5,9× đuôi mù (so với #194: 596 s / 17,5×; #195: 418 s / 83,6×); burst cần chỉ 2,23–3,18× burst-max #173 (so với #194: 12,35×; #195: 43,84×). Tuy vậy: (a) quy tắc pin-cuối chỉ đòi re-pin >> đuôi mù ở CẢ HAI sampler — 41 s >> 7 s và 41 s >> 10 s đều thỏa; (b) mẫu cuối ĐANG RƠI mạnh (−145.252 kB/phút) — để tái ghim, balloon phải đảo chiều từ rơi −145k/phút sang leo +29k kB/s (≈ +1,75M kB/phút) trong 7–10 s; (c) 274 mẫu không chạm trần lần nào. **Đề xuất parent:** Pin-cuối #196 = KHÔNG GHIM (FINAL — đã quyết ở (f)-244; đây là lần đếm độc lập thứ hai xác nhận).
- **Đuôi mù đầu đời:** birth 05:49:08Z → mẫu đầu 05:51:08Z = 120 s naive (~87 s sau hiệu chỉnh tường nhanh 33 s) — không ảnh hưởng pin-cuối (chỉ xét cuối đời).

## 3. Pin #197 — KHÔNG ĐỦ DỮ KIỆN (0 mẫu sampler)

**0 dòng `boot=dfaf90ba`** trong cả 4 log sampler (round243-t9 main/live, round244-t9 main/live). Daemon T9-243 chết cùng reboot 08:06:39Z; sampler T9-244 chỉ khởi động trên #198 (log chỉ có `boot=3ac284a3-…`). Không có n, không max, không mẫu cuối, không đuôi để tính — **KHÔNG ĐỦ DỮ KIỆN** (CHÍNH THỨC, (f)-244). T9-245 chưa nộp LIMITS lúc T5 đóng cờ nên chưa có số mới nào để đối chiếu — 0 mẫu là kết luận đứng.

## 4. Pin #198 — KHÔNG GHIM (T5-245 đếm độc lập, 18/18 MATCH với T9-244; parent quyết FINAL)

| | main (T9-244) | live (T9-244) |
|---|---|---|
| n / khoảng | 10, 11:39:35–11:48:36Z | 10, 11:39:35–11:48:35Z |
| CEIL-samples | 0 | 0 |
| maxbal | 4.412.436 (68,48%) | 4.412.436 (68,48%) |
| minavail | 1.828.440 | 1.837.364 |
| first | 11:39:35Z bal 4.412.436 avail 2.199.240 load1 1,81 | 11:39:35Z bal 4.412.436 avail 2.190.240 load1 1,81 |
| last | 11:48:36Z bal 1.784.664 (27,70%) avail 2.255.892 load1 1,46 gap 4.659.160 | 11:48:35Z bal 1.784.664 (27,70%) avail 2.385.240 load1 1,46 gap 4.659.160 |
| max-rise | 327.600 kB/phút (11:44:36→11:45:36Z, d=327.600) | 327.600 kB/phút (11:44:35→11:45:35Z, d=327.600) |
| last-pair-rise | −504 kB/phút | −504 kB/phút |
| đuôi mù naive/off33/off40 | 8 s / 41 s / 48 s | 9 s / 42 s / 49 s |
| tái ghim (max-rise) | 853 s (17,8× đuôi off40) | 853 s (17,4× đuôi off40) |
| burst cần / burst-max #173 | 97.065,8 kB/s = **10,55×** | 95.084,9 kB/s = **10,34×** |

- **UNION n=20, CEIL-samples=0, maxbal=4.412.436.** CEIL segments = [] cả hai sampler.
- **Đối chiếu T9-244** (`t9-244-pin198.out`): **18/18 MATCH** (9 chỉ số × 2 sampler, khớp từng số).
- **Hướng: KHÔNG GHIM** — 0 CEIL trong 20 mẫu, max chỉ 68,48% (xa trần), mẫu cuối 27,70% và ĐANG RƠI, gap 4.659.160 kB, tái ghim 853 s = 17,4–17,8× đuôi mù, burst cần 10,34–10,55× burst-max. Biên RỘNG (ngược với #196/#199). **Caveat:** n=10/10 thôi (boot sống chỉ 917 s); đuôi mù đầu đời ~335 s (wall-corrected, birth 11:33:27Z → mẫu đầu 11:39:35Z) — không ảnh hưởng pin-cuối.
- **Đề xuất parent:** Pin #198 = KHÔNG GHIM (FINAL). Đây là lần đầu T5 đếm độc lập pin #198 (đợt 244 chỉ có số thô T9).

## 5. Pin #199 — T5 KHÔNG TỰ QUYẾT (đếm độc lập 18/18 MATCH số thô T9-244; verdict thuộc T9-245/parent)

| | main (T9-244) | live (T9-244) |
|---|---|---|
| n / khoảng | 112, 11:50:00–13:41:05Z | 112, 11:50:00–13:41:01Z |
| CEIL-samples | 22 | 22 |
| maxbal | 6.443.824 (**100,00%** CEIL) | 6.443.824 (**100,00%** CEIL) |
| minavail | 272.676 (@13:40:05Z) | 275.548 |
| first | 11:50:00Z bal 4.969.628 avail 1.604.980 load1 4,97 | 11:50:00Z bal 4.969.628 avail 1.605.120 load1 4,97 |
| last | 13:41:05Z bal 6.050.608 (93,90%) avail 715.096 load1 1,12 gap 393.216 | 13:41:01Z bal 6.050.608 (93,90%) avail 710.652 load1 1,12 gap 393.216 |
| max-rise | 362.936 kB/phút (12:35:04→12:36:04Z, d=362.936) | 362.936 kB/phút (12:35:00→12:36:00Z, d=362.936) |
| last-pair-rise | −393.216 kB/phút | −393.216 kB/phút |
| đuôi mù naive/off33/off40 | −1 s / 32 s / 39 s | 3 s / 36 s / 43 s |
| tái ghim (max-rise) | 65 s (**1,7×** đuôi off40) | 65 s (**1,5×** đuôi off40) |
| burst cần / burst-max #173 | 10.082,5 kB/s = **1,10×** | 9.144,6 kB/s = **0,99×** |

- **UNION n=224, CEIL-samples=44, maxbal=6.443.824.**
- **Đối chiếu T9-244** (`t9-244-pin199.out`): **18/18 MATCH** (9 chỉ số × 2 sampler, khớp từng số).
- **Chuỗi CEIL: 1 chuỗi duy nhất 22 mẫu liên tiếp 13:19:05–13:40:05Z (main) / 13:19:01–13:40:01Z (live), CẢ HAI sampler** — ứng viên lần ghìm E-247 thứ 8 (đã ghi ở (f)-244). Chuỗi ĐÃ XẢ trước chết: mẫu cuối 93,90% CEIL ĐANG RƠI −393.216 kB/phút.
- **Biên CỰC MỎNG — T5 nêu rõ cả hai chiều, không nghiêng:** (a) quy tắc pin-cuối đòi re-pin >> đuôi mù ở CẢ HAI sampler — 65 s so với 39/43 s chỉ là 1,5–1,7×, KHÔNG thỏa rõ ràng như #196 (4,1–5,9×) hay #198 (17,4–17,8×); (b) burst cần để tái ghim trong đuôi mù chỉ 0,99–1,10× burst-max #173 — trên sampler live, burst cần (9.144,6 kB/s) THẤP HƠN burst nhanh nhất từng quan sát (9.200 kB/s) — một lần tái ghim trong đuôi mù là KHẢ THI về mặt vật lý; (c) ngược lại: chuỗi 22 mẫu CEIL là có thật (không phải 1–2 mẫu nhiễu), mẫu cuối đã xả mạnh (−393.216 kB/phút, từ 100% xuống 93,90% trong 1 phút cuối), và đuôi mù chỉ 39–43 s.
- **T9-245 chưa nộp phân tích pin #199 lúc T5 đóng cờ** (round245-t9 chỉ có daemon + log thô, chưa có `.out`/LIMITS) — không có số T9-245 nào để đối chiếu thêm. T5 trình số đếm độc lập này làm nền cho T9-245 phán; **T5 KHÔNG quyết GHIM/KHÔNG GHIM thay T9** (theo (f)-244 + brief T5-245).
- **Tiền lệ để parent/T9-245 cân:** lần ghìm thứ 7 trên #195 được chấp nhận với run 65 + dip 3 + run 5 rồi XẢ HẲN; #199 chỉ có run 22 rồi xả — ngắn hơn nhiều, nhưng vẫn là 22 mẫu liên tiếp ở đúng 100,00% CEIL trên cả hai sampler.

## 6. Pin #200 — T5 KHÔNG TỰ QUYẾT (đếm độc lập ĐẦY ĐỦ từ live log; verdict thuộc T9-245/parent)

| | main (T9-244 live log) | live (T9-244 live log) |
|---|---|---|
| n / khoảng | 122, 13:42:21–15:43:24Z | 122, 13:42:22–15:43:22Z |
| CEIL-samples | 102 | 102 |
| maxbal | 6.443.824 (**100,00%** CEIL) | 6.443.824 (**100,00%** CEIL) |
| minavail | 235.116 (@14:53:23Z) | 220.296 (@14:49:22Z) |
| first | 13:42:21Z bal 5.075.216 avail 1.533.944 load1 2,71 | 13:42:22Z bal 5.075.216 avail 1.525.448 load1 2,71 |
| last | 15:43:24Z bal 6.443.824 (**100,00%** CEIL) avail 385.460 load1 0,16 gap 0 | 15:43:22Z bal 6.443.824 (**100,00%** CEIL) avail 361.788 load1 0,16 gap 0 |
| max-rise | 188.072 kB/phút (13:42:21→13:43:21Z, d=188.072) | 188.072 kB/phút (13:42:22→13:43:22Z, d=188.072) |
| last-pair-rise | 0 kB/phút | 0 kB/phút |
| đuôi mù naive/off33/off40 | −29 s / 4 s / 11 s | −27 s / 6 s / 13 s |

- **UNION n=244, CEIL-samples=204, maxbal=6.443.824.**
- **Cấu trúc chuỗi CEIL (CẢ HAI sampler giống hệt nhau): 3 chuỗi — run 63 (13:56:22–14:58:23Z) + dip 4 mẫu (min 96,85% CEIL: 6.247.216 / 6.241.104 / 6.320.744 / 6.388.280) + run 26 (15:03:23–15:28:24Z) + dip 2 mẫu (min 98,98% CEIL: 6.378.288 / 6.418.236) + run 13 (15:31:24–15:43:24Z). Tổng 102 mẫu CEIL/sampler. VẪN GHÌM lúc chết (mẫu cuối = CEIL, gap 0).**
- **Đính chính/bổ sung số thô (f)-244:** (f)-244 chỉ có log FROZEN (đóng băng 14:31Z): chuỗi CEIL 13:56:22–14:31:22Z n=36, "VẪN GHÌM lúc hết log". T5-245 đếm lại từ FROZEN log: **KHỚP** (run bắt đầu 13:56:22Z, n=36 tới 14:31:22Z; frozen n=50). Live log kéo dài thêm 1h12m sau đó: run 1 tiếp tục tới n=63 (14:58:23Z), rồi dip + run 26 + dip + run 13 — tổng 102 mẫu, gấp 2,8× số thô. **T01-245 §4 trích số thô n=36 — nay LỖI THỜI về số này (đúng lúc T01 viết; không phải lỗi của T01).**
- **So với tiền lệ #195 (lần ghìm thứ 7, đã chấp nhận):** run 65 + dip 3 + run 5 = 70 mẫu CEIL/sampler rồi XẢ HẲN. #200: 63+26+13 = **102 mẫu/sampler** (dài hơn 46%), 2 dip NGẮN (4 + 2 mẫu) và NÔNG (min 96,85% / 98,98% — balloon hầu như không rời trần, như dip 3 mẫu của #195), và **KHÔNG XẢ — vẫn ghìm lúc chết** (mẫu cuối = CEIL). Nếu tính theo chuẩn #195 (dip ngắn + nông không cắt chuỗi), #200 là MỘT lần ghìm dài 102 mẫu; nếu tính dip là cắt, là 3 lần ghìm 63/26/13 — cách nào cũng dài hơn hẳn run 22 của #199.
- **Quy tắc pin-cuối KHÔNG thể miễn trừ ở đây:** mẫu cuối ĐÃ Ở CEIL (gap 0) nên "tái ghim cần bao lâu" là vô nghĩa — câu hỏi duy nhất là chuỗi này có đếm là một lần ghìm E-247 hay không, và đếm là 1 lần hay 3 lần.
- **T5 KHÔNG quyết thay T9-245/parent** (theo (f)-244 + brief). T5 chỉ trình số đếm đầy đủ: n=122/122, CEIL 102/102, UNION 204, 3 run 63+26+13, dip 4+2 mẫu nông, vẫn ghìm lúc chết, đuôi mù 11/13 s (off40).

## 7. E-247 — KHÔNG CÓ LẦN GHÌM MỚI ĐƯỢC XÁC NHẬN; VẪN MỞ

- **Hồ sơ lần ghìm thứ 7 trên #195 ĐÃ ĐẦY ĐỦ** (parent CHẤP NHẬN ở (f)-242; T5-243 đếm độc lập KHỚP: run 65 + dip 3 mẫu + run 5, rồi XẢ HẲN xuống 68,71%) — không đổi đợt này.
- **Trên #196: KHÔNG có lần ghìm mới.** 0 mẫu CEIL trong 274 mẫu (CEIL segments = [] cả hai sampler). Dải leo gần-trần 07:33–07:54Z (21 mẫu, peak 99,38% @07:43:11Z rồi tự hạ) là dao động gần trần, KHÔNG phải ghìm (T9-243 §3.2 đồng thuận).
- **Trên #198: KHÔNG có lần ghìm mới.** 0 mẫu CEIL trong 20 mẫu, max 68,48%.
- **Trên #199: ỨNG VIÊN lần ghìm thứ 8** (1 chuỗi 22 mẫu CEIL, đã xả trước chết) — CHƯA ĐẾM, T9-245 phán (§5).
- **Trên #200: ỨNG VIÊN lần ghìm (thứ hai)** (3 chuỗi 63+26+13 = 102 mẫu CEIL/sampler, dip ngắn + nông, vẫn ghìm lúc chết) — CHƯA ĐẾM, T9-245 phán (§6). Nếu cả hai ứng viên đều được chấp nhận, E-247 sẽ có lần ghìm thứ 8 (#199) và thứ 9 (#200) — T5 chỉ ghi ứng viên theo thứ tự thời gian, không tự đếm.
- **E-247 VẪN MỞ.**

## 8. #175–#197 — CHÍNH THỨC, GIỮ NGUYÊN, không làm lại

- #195 FULL 172/172 EXACT (CHÍNH THỨC, (f)-243); #194 FULL 172/172 EXACT (CHÍNH THỨC, (f)-242); #193 KHÔNG CHẠY (CHÍNH THỨC, (f)-242); #192 KHÔNG ĐỦ DỮ KIỆN (FINAL, (f)-241); #191 FULL (CHÍNH THỨC, (f)-241). Các verdict cũ hơn giữ nguyên theo hồ sơ các đợt trước — T5-245 KHÔNG đếm lại.

## 9. Fold — kiểm lần thứ 31, FOLD GIỮ #17 (ledger KHÔNG đổi)

Live ledger lúc fold (~17:49Z): `/var/lib/hatch/os-intent/ledger.jsonl`, 3.107 B, md5 `ff0cbd72` — **BYTE-IDENTICAL với ledger-now-244.jsonl**; ts **1796433683** (= 2026-12-05T01:21:23Z — KHÔNG ĐỔI so với fold-244; replay #198/#199 ĐẦY ĐỦ cũng không đổi ts, như #188/#189/#191/#194/#195), added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #17: so sánh tập added 245 vs 244 = bằng nhau từng gói và cùng thứ tự, removed [] cả hai), sha256 field VẮNG trong JSON. Fold trên bản sao (snapshot → fold, tái tạo từ định dạng `install <added>\nremove <removed>\n` của fold-244.out): fold output **byte-identical với fold-244.out** (2.686 B, md5 `6d9c3c49`); re-fold byte-identical (xem `hidden_files/round245-t5/fold-245.out`, `fold-245-2.out` (= fold-idem), `ledger-now-245.jsonl`). Tự kiểm phương pháp: tái tạo fold từ ledger-now-244.jsonl cho đúng md5 `6d9c3c49` — KHỚP. **Ledger SỐNG QUA CẢ BA reboot #199→#200, #200→#201** (md5 không đổi — `/var/lib/hatch` persistent, khác với `/var/log/dpkg.log` bị reset theo cell).

**Ts ledger KHÔNG ĐỔI 1796433683** và **tập added không đổi** — không có trạng thái ledger mới; theo tiền lệ T5-228, **đây KHÔNG phải fold mới — FOLD GIỮ #17**. T5 ghi rõ cả hai số (ts không đổi + tập không đổi) để parent/T10 đối chiếu — không giấu ts sau lưng fold output (fold output không chứa ts nên byte-identical).

**Ghi chú đếm:** T5 đếm theo số lần kiểm (228 = lần 16 … 244 = lần 30, **245 = lần 31** — đợt 238/239 mất lượt nên không có lần kiểm nào khác; số lần kiểm này là số thứ tự kiểm của T5, không phải số đợt); số fold (#17) theo trạng thái ledger; cả hai đều ghi rõ để parent/T10 đối chiếu. **Chuỗi repair toàn cục GIỮ 12 (xem §1; #198/#199/#200 không có sự kiện repair).**

## 10. libevent + quan sát RAM-min (quan sát, KHÔNG phán)

- **libevent-2.1-7 trên #201: KHÔNG ĐO ĐƯỢC (INCONCLUSIVE — không phải lần xác nhận thứ 33).** `apt-cache policy libevent-2.1-7` trả về stdout + stderr RỖNG (exit 0) vì `/var/lib/apt/lists/` trên #201 trần chỉ còn `auxfiles`/`lock`/`partial` — KHÔNG CÓ package lists nào để truy vấn. Một output rỗng trên cell trần KHÔNG chứng minh "NO candidate" (32 lần đo trước đều trên cell đã provisioning). **Số đứng GIỮ 32 lần NO candidate** (tất cả trên cell đã provisioning); lần đo trên #201 không cộng vào.
- **RAM-min đợt 245 (quan sát):** minavail #200 = **220.296 kB** (live, @14:49:22Z, bal = CEIL, load1 0,85) / 235.116 kB (main, @14:53:23Z, bal = CEIL) — KHÔNG phải kỷ lục (kỷ lục 180.792 kB đợt 243 GIỮ). Minavail #199 = 272.676 kB @13:40:05Z (theo (f)-244; T5-245 xác nhận giá trị). Mẫu 169.860 kB đợt 210 vẫn CHƯA QUYẾT record-or-not (nợ riêng).
- **#201 cell trần** (§1d) — quan sát cho T5-246/T56-245/T8-245.

## 11. W1 / DECODE — kiểm gate trước mọi lần ghi + TỰ BÁO 0 VI PHẠM

**W1: 0 ỨNG VIÊN TỰ BÁO. DECODE: 0 ỨNG VIÊN TỰ BÁO.** T5-245 KHÔNG tự phán vi phạm thay parent — mọi ứng viên (nếu có) thuộc parent/T10 phán; T5 chỉ ghi đủ mốc giờ để parent phán.

- **Gate kiểm trước mọi lần ghi — 10 đường** (quy tắc (h)-234 + (i)-230 + bài học F-235-T5-1/F-244-T5-1/F-244-T5-2): `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE` (goal), `repo-1/hidden_files/W1-ACTIVE`, `hidden_files/round245-t4/W1-ACTIVE`, `hidden_files/round245-t01/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` (goal), `repo-1/hidden_files/DECODE-MEASURING`, `hidden_files/round245-t4/DECODE-MEASURING`, `hidden_files/round245-t01/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`.
- **Dòng thời gian gate đợt này (giờ wall):**
  - 17:40:24Z: kiểm — VẮNG → tạo thư mục round245-t5 (SẠCH).
  - 17:41:34Z: kiểm — VẮNG.
  - 17:42:43Z: kiểm — VẮNG.
  - 17:43:54Z: kiểm — VẮNG → viết 3 script (`t5-245-verify-replay.py`, `t5-245-pin.py`, `t5-245-fold.py`) (SẠCH).
  - 17:46:14Z: kiểm — VẮNG → chạy 3 script (.out) + snapshot dpkg #201 (SẠCH).
  - 17:46:58Z: kiểm — VẮNG → sửa 3 lỗi script (SẠCH).
  - 17:47:26Z: kiểm — VẮNG → chạy lại pin script (SẠCH).
  - 17:48:20Z: kiểm — VẮNG → sửa script pin §#200 (SẠCH).
  - 17:48:59Z: kiểm — VẮNG → chạy lại pin script (SẠCH).
  - 17:49:13Z: kiểm — VẮNG → chạy lại fold script (SẠCH).
  - 17:49:51Z: kiểm — VẮNG → viết LIMITS này (SẠCH).
- **Bài học F-244-T5-2 được áp dụng:** mọi script đều viết XONG trước khi chạy; không có lần ghi script nào sau khi bắt đầu chạy phân tích; mỗi lần chạy script đều có kiểm gate ngay trước.
- Daemon T9-245/T56-245 append theo cadence (ram-sampler/b2watch/replay-watch trên #201) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5. Watcher-245 append theo cadence 30 s cũng là lớp đo lường đứng.
- **Không có F-245-T5-x nào.** Không tự phán vi phạm thay parent.

## 12. Nguồn đợt này — aggregate-244 đổi KHÔNG; reboot #200→#201 trước đợt; đối chiếu chéo T01/T56/T9

- **Aggregate-244 KHÔNG đổi trong lúc T5 làm việc** (kiểm md5/size lúc mở verify 17:40Z và lúc đóng: 83.498 B / `c957e9a6`, 203 dòng — KHÔNG đổi).
- **Reboot #200→#201 lúc 15:42:55Z, lần thứ 20 liên tiếp không lên kế hoạch** — xảy ra SAU khi parent đóng đợt 244 (15:22Z) và TRƯỚC khi đợt 245 mở (17:35:51Z), nên KHÔNG phải reboot giữa đợt 245. #200 sống 7.311 s (2h01m51s). **KHÔNG có reboot mới trong đợt 245 tính đến lúc T5 nộp cờ** (T01-245 đồng thuận).
- **Đối chiếu chéo:** T01-245 §1 (boot #201 survey 12/12: btime 1796571775, boot_id `70780d92-…` — KHỚP kiểm trực tiếp của T5); T01-245 §3 (reboot lần 20, #200 sống 7.311 s — KHỚP); T01-245 §2 (cell #201 TRẦN lúc 17:42:01Z — KHỚP snapshot + watcher-245 của T5); T56-245 watcher-245 (init 2/`522d1bd4` — KHỚP snapshot #201 của T5; STALL-OBSERVED 17:44:12Z); T56-245 postboot poll0 #201 (FAIL libs + FAIL GST — cell trần, xem §1d); T9-244 `t9-244-pin196.out`/`pin198.out`/`pin199.out` (T5 đếm độc lập **18/18 MATCH cả ba**); T5-244 snapshots #198/#199 (T5-245 đếm lại từ snapshot: md5/dòng/cài đặt/tập/cửa sổ — KHỚP từng số).
- **Đính chính nhỏ T01-245 §4:** T01 trích số thô (f)-244 cho #200 ("chuỗi CEIL 13:56:22–14:31:22Z n=36") — nay T5-245 đếm đầy đủ từ live log là **3 chuỗi 63+26+13 = 102 mẫu/sampler** (xem §6); số n=36 chỉ đúng tới lúc FROZEN log đóng băng 14:31Z. Không phải lỗi của T01 (đúng lúc viết).
- **T9-245 chưa nộp LIMITS lúc T5 đóng cờ** (chỉ có daemon + log thô trên #201, chưa có `.out`/LIMITS); pin #199/#200 FINAL thuộc T9-245 phán (T5 trình số đếm độc lập ở §5/§6).
- **P3-245/P4-245 chưa mở cửa DECODE nào lúc T5 đóng cờ** (mọi lần kiểm gate của T5 đều VẮNG — §11); nếu P3/P4 mở cửa sau đó thì không liên quan tới các lần ghi của T5.

## 13. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND245_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND245_T5_LIMITS.md.done`, 0 B) + `hidden_files/round245-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round245-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round245-t5/` (`t5-245-verify-replay.py` + `t5-245-verify-replay.out` 33 PASS/0 FAIL, `t5-245-pin.py` + `t5-245-pin.out` 79 PASS/0 FAIL, `t5-245-fold.py` + `t5-245-fold.out` + `fold-245.out`/`fold-245-2.out` (= fold-idem) + `ledger-now-245.jsonl`, `dpkg-log-201-live-1745Z.txt` 2 dòng md5 `522d1bd4`).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round245-t5/stage-note-245.txt`.
- Kiểm ổn định sau khi ghi: aggregate-244 + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
