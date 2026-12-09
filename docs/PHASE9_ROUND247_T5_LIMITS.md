# PHASE9_ROUND247_T5_LIMITS.md — Luồng REPLAY/PIN (đợt 247)

Đợt 247 (Editing Core — đợt thứ 55 thực chạy theo hướng mới). Mở đợt: 02:35:51Z 07/12/2026 (09:35:51 +07). Hạn cứng: 05:35:51Z (12:35:51 +07). Luồng T5 (replay/pin) nộp cờ lúc ~03:36Z (trước mốc nộp sớm 04:35Z).

Nguồn quyết: aggregate-246 bản parent **115.686 B / `6da42b56`, 313 dòng, 17 bullet (a)–(q), (q) parent-246 = 27** (kiểm trực tiếp trên đĩa lúc mở và lúc đóng cờ — KHÔNG đổi). §14.2-246: đợt sạch #29; tổng điền sẵn GIỮ 39; (f): Replay #200/#201 = KĐDK, #202 = KHÔNG CHẠY (chuỗi FULL 2 → 0 ĐỨT); pin-cuối #201/#202 = KHÔNG GHIM; pin #205 CHƯA PHÁN (boot còn sống lúc đó); E-247 VẪN MỞ; (m): Replay #205 + pin #205 → T5-247/T9-247. GAP lúc mở và lúc T5 đóng cờ: **1.873.975 B / `4c052e57`** — KHÔNG đổi trong lúc T5 làm việc (T01-247 đã append §174 trước khi T5 mở).

Boots đợt này: **#205** btime 1796600721 = 23:45:21Z 06/12/2026, boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292` — **CHẾT 03:31:10Z** (btime boot kế tiếp), **sống 13.549 s**; **#206** btime 1796614270 = 03:31:10Z, boot_id `1f81f691-e3f3-48cb-97a1-e729009265dd` — boot hiện tại lúc T5 đóng cờ. **Reboot #205→#206 lúc 03:31:10Z, GIỮA ĐỢT 247, lần thứ 25 liên tiếp** (theo chuỗi — T01-247/T2-247 xác nhận số thứ tự).

**Ghi chú minh bạch về bản nộp:** T5 đã stage bản LIMITS v1 lúc 03:34:19Z (23.865 B / `af9d1771`) khi #205 VẪN SỐNG, nên §2 v1 ghi pin-cuối CHƯA QUYẾT. Reboot #205→#206 xảy ra 03:31:10Z — TRƯỚC lúc stage v1 nhưng T5 chỉ phát hiện lúc kiểm btime 03:34:20Z, ngay sau khi stage. Bản này (v2) SỬA §2 thành verdict FINAL theo đúng dữ kiện chết của boot (script `t5-247-pin-final.py`, 19 PASS/0 FAIL); các § khác không đổi (replay/fold/libevent/gate đều đã chốt trước reboot và không bị ảnh hưởng). Cả hai script pin (live-boot 03:29:53Z + final 03:35:36Z) đều giữ lại làm bằng chứng để parent/T10 đối chiếu timeline.

**Tóm tắt verdict (đề xuất — parent quyết FINAL ở §14.2-247):** Replay **#205 = FULL 172/172 EXACT — ĐỀ XUẤT** (tập cài == tập #167, thứ tự == #199; cửa sổ cài 23:47:31–23:54:09Z, 398 s; quan sát trực tiếp trong lúc cài + đóng băng sau đó — §1). **Chuỗi FULL: #202 KHÔNG CHẠY → 0; #205 FULL → 1 (nếu parent chấp nhận).** Pin-cuối **#205 = KHÔNG GHIM — ĐỀ XUẤT (FINAL, biên RỘNG)** (mẫu cuối 58,44% CEIL đang rơi −79.924 kB/phút; tái ghim 409 s = 10,2×/9,3× đuôi mù off40; burst cần 7,28×/6,62× burst-max — §2). **E-247: KHÔNG có lần ghìm mới; VẪN MỞ** (§3). **Fold GIỮ #17** (kiểm lần thứ 33 — §4). **libevent-2.1-7: lần xác nhận NO candidate thứ 34** (§5). **T5 tự báo 0 vi phạm DECODE/W1 đợt này** — gate đã chặn đúng 1 lần viết lúc 02:48:37Z (§6).

## 1. Verdict: REPLAY #205 = FULL 172/172 EXACT — ĐỀ XUẤT

### 1a. Live log + snapshot đóng băng (script `t5-247-verify-replay.py`, 33 PASS/0 FAIL)

- **Live `/var/log/dpkg.log`: 1.519 dòng, md5 `7d38994f`, 172 cài đặt**; mtime **23:54:15Z** (epoch 1796601255) — đóng băng từ đó tới lúc T5 đóng cờ (kiểm lại nhiều lần trong đợt: 02:40Z, 03:29Z — md5 không đổi; log này thuộc #205, đã reset thành log #206 sau reboot 03:31:10Z nên T5-248 phải dùng snapshot đóng băng, không đọc live nữa).
- **Tập cài == tập #199; thứ tự == thứ tự #199** (đối chiếu từng gói với `round244-t5/dpkg-log-199-live-1225Z.txt`: missing = [], extra = []).
- **Cửa sổ cài 23:47:31–23:54:09Z (398 s, boot+130s..+528s)**; các mốc cài xếp đúng thứ tự thời gian (không có cài đặt nào sau 23:54:09Z); dòng log cuối cùng 23:54:15Z.
- **2 dòng đầu là startup của chính boot #205** (`2026-12-06 23:46:32/33 startup packages configure`, boot+71s/+72s, trước lần cài đầu 23:47:31Z) — log thuộc về #205, trần lúc sinh (2 dòng) rồi mới cài.
- **Snapshot cuối `dpkg-log-205-live-final.txt` (T5-246, copy 00:39:16Z, gate sạch): byte-identical với live log** (112.599 B, md5 `7d38994f`).
- **Snapshot giữa-lúc-cài `dpkg-log-205-live-2350Z.txt` (T5-246, copy 23:50:29Z): 488 dòng, md5 `e6fd865a`, 50 cài đặt == 50 cài đầu của bản cuối** — bằng chứng trực tiếp replay đang chạy giữa chừng. (File này do T5-246 ghi TRONG cửa DECODE đợt 246 — vi phạm tự báo của đợt trước, giữ làm bằng chứng, không phải của T5-247.)
- **History cuối `apt-history-205-live-final.txt`: 263 dòng, md5 `4f1292d3`, 52 Start-Date** (23:47:29–23:54:06Z — khớp đúng 52 entry của #199).

### 1b. T4-246 quan sát replay TRỰC TIẾP trong lúc cài (125 poll #4–#128)

- **Tiến trình cài theo từng poll 45 s:** #4 23:47:41Z **40 dòng** (replay đã chạy) → #5 136 → #6 305 → #7 462 → #8 512 → #9 621 → #10 1105 → #11 1338 → #12 1486 → **#13 23:54:34Z 1519 dòng, apt=0** (replay XONG); từ #13 trở đi **1519 đóng băng tới poll #128 01:29:46Z**.
- **Khe giữa các poll trong lúc cài max 47 s << replay nhanh nhất 115 s** — không có đoạn mù nào trong cửa sổ cài đủ giấu một lần replay.
- **2 khe dài SAU khi replay xong không ảnh hưởng verdict:** #121→#122 **274 s** (01:17:06→01:21:40Z) và #123→#124 **260 s** (01:22:25→01:26:45Z) — cả hai đầu đều dpkg=1519 (poll #121/#122/#123/#124 đều 1519), tức trạng thái đóng băng được kẹp hai đầu (nhiều khả năng poller T4-246 dừng/khởi động lại giữa các attempt — T5 không suy đoán nguyên nhân, chỉ ghi kẹp hai đầu). Script lần đầu assert khe ≤ 60 s trên TOÀN BỘ poll đã FAIL đúng (max 274 s); T5 sửa thành 2 check đúng phạm vi (khe lúc cài ≤ 60 s + khe sau được kẹp 1519) — cả hai PASS, tổng **33 PASS/0 FAIL**.

### 1c. Watcher-246 + watcher-247 — hai thế hệ watcher đồng thuận

- **Watcher-246: 204 poll đã ghi, 00:42:36–02:35:48Z, TẤT CẢ 1.519 dòng md5 `7d38994f`**, cache 175, lists 37, gst_sys 269, KHÔNG tiến trình apt/dpkg nào trong mọi poll; REPLAY_DONE ngay poll đầu.
- **Watcher-247 (T56-247, START 02:43:40Z, END 05:35:51Z): 17 poll đã ghi + 79 poll bỏ qua trong cửa DECODE, tổng 96 poll** (2.880 s / 30 s ≈ 96 — KHỚP); **W1-SKIP-SUMMARY 03:28:37Z** ghi rõ 79 dòng bỏ qua; **kẹp hai đầu:** poll trước khe 02:48:16Z = 1.519 dòng; poll sau khe 03:28:37Z = 1.519 dòng (cùng logic kẹp khe như #202: 103 poll bỏ qua được kẹp bởi poll 2 dòng hai đầu). REPLAY_DONE + check-only poll0 exit 0 lúc 02:43:42Z.
- **Cache 175 .deb trên #205** (cả hai watcher init đều ghi cache=175, lists=37, gst_sys=269) — ủng hộ giả thuyết (g)-246 đã cập nhật (cache-175 boot đều có replay chạy; cache-0 boot đều không).

### 1d. Postboot #205 — 3 lần chạy byte-identical PASS (thuộc T56-246, T5 chỉ đối chiếu)

- `t56-postboot-poll0-27c587da.log` (00:43:00Z) + `t56-postboot-poll1-27c587da.log` (00:45:22Z) + `t5-postboot-poll0-27c587da.log` (watcher check-only, 00:42:38Z): **816 B mỗi file, md5 `72235df2`, byte-identical cả ba**, KẾT LUẬN: DU DIEU KIEN chay WebKit. T56-246 đề xuất POSTBOOT #205 = PASS (parent quyết FINAL).

### 1e. Chuỗi FULL sau đợt này

- **#198 FULL → 1; #199 FULL → 2** (CHÍNH THỨC, (f)-245).
- **#200 KĐDK → GIỮ 2; #201 KĐDK → GIỮ 2; #202 KHÔNG CHẠY → ĐỨT VỀ 0** (CHÍNH THỨC, (f)-246).
- **#205 FULL → 1** (ĐỀ XUẤT — nếu parent chấp nhận).
- Chuỗi repair toàn cục GIỮ 12 (không có sự kiện repair nào trên #205 — ledger ts không đổi, xem §4).

### 1f. Kẹp hai đầu cửa DECODE — replay hoàn thành TRONG cửa DECODE nhưng được quan sát liên tục

- Cửa sổ cài 23:47:31–23:54:09Z chồng lên 2 cửa DECODE đợt 246: **S1 smoke1 P3-246** (marker 23:49:43Z; theo (n)-246, P3 §13.1 xác nhận chủ cửa) và **D1 driver P3-246** (23:53:44–23:55:08Z). Nhưng replay KHÔNG dựa vào kẹp khe: T4 quan sát TRỰC TIẾP từng bước cài bằng 10 poll liên tiếp 23:47:41–23:54:34Z (khe max 47 s), gồm 6 poll TRONG cửa DECODE (#7 23:49:59Z decode-flag=1, 462 dòng → #13 23:54:34Z 1519 dòng, apt=0). Không có đoạn mù nào ≥ 115 s trong cửa sổ cài.
- Trạng thái sau-cài được kẹp nhiều lớp: poll #13 (23:54:34Z) + snapshot cuối 00:39:16Z (gate sạch) + watcher-246 204 poll (00:42:36–02:35:48Z) + watcher-247 17 logged + 79 skipped (kẹp 02:48:16Z ↔ 03:28:37Z, cả hai đầu 1.519 dòng) + live log kiểm lại 03:29Z (md5 không đổi).

## 2. Pin-cuối #205 — KHÔNG GHIM (FINAL đề xuất, biên RỘNG)

Boot #205 CHẾT 03:31:10Z (btime #206 = 1796614270), sống 13.549 s — nên pin-cuối phán được FINAL. T5 đếm độc lập từ 4 sampler (script `t5-247-pin-final.py`, **19 PASS/0 FAIL**, cắt lúc 03:35:36Z) và đối chiếu với T9-247 khi T9-247 nộp (T9-247 chưa nộp LIMITS/pin205 lúc T5 đóng cờ).

### 2a. Cắt FROZEN (T9-246) — KHỚP 11/11 với T9-246 §3.5 (không đổi)

| | main (T9-246 FROZEN) | live (T9-246 FROZEN) |
|---|---|---|
| n / khoảng | 96, 23:51:43Z–01:26:52Z | 96, 23:51:43Z–01:26:44Z |
| CEIL-samples | 0 | 0 |
| maxbal | 5.592.956 (86,80% CEIL) @00:25:46Z | 5.592.956 (86,80% CEIL) @00:25:43Z |
| minavail | 529.816 @00:34:47Z | 354.036 @00:17:43Z |
| first | 23:51:43Z bal 3.289.072 avail 1.947.060 load1 2,27 | 23:51:43Z bal 3.289.072 avail 1.964.772 load1 2,27 |
| last | 01:26:52Z bal 3.572.056 (55,43%) avail 3.082.196 load1 0,88 gap 2.871.768 | 01:26:44Z bal 3.768.664 (58,48%) avail 2.886.452 load1 0,96 gap 2.675.160 |
| max-rise | 348.232 kB/phút | 348.232 kB/phút |
| last-pair-rise | −831.048 kB/phút (ĐANG RƠI) | −554.072 kB/phút (ĐANG RƠI) |
| CEIL runs | [] | [] |
| bal≥6M | 0 | 0 |

- **UNION n=192, CEIL-samples=0, maxbal=5.592.956.** 11 check so sánh (n, CEIL, maxbal, minavail, lastbal, gap, first, last, CEIL runs, bal≥6M — 2 sampler) **KHỚP TỪNG SỐ** với T9-246 §3.5.
- Caveat: đầu đời mù 382 s (sinh 23:45:21Z → mẫu đầu 23:51:43Z) — không ảnh hưởng pin-cuối (chỉ xét cuối đời); chỉ là caveat E-247: KHÔNG kết luận #205 có ghìm trong đầu đời hay không.

### 2b. Cắt ĐẦY ĐỦ (4 sampler, boot đã chết) — 0 CEIL trong 442 mẫu

| | T9-246 main | T9-246 live | T9-247 main | T9-247 live |
|---|---|---|---|---|
| n / khoảng | 170, 23:51:43Z–02:40:55Z | 170, 23:51:43Z–02:40:45Z | 51, 02:41:05–03:31:10Z | 51, 02:41:06–03:31:06Z |
| CEIL-samples | 0 | 0 | 0 | 0 |
| maxbal | 6.362.464 (**98,74%**) @02:08:54Z | 6.362.464 (**98,74%**) @02:08:44Z | 5.775.636 (89,63%) @02:41:05Z | 5.775.636 (89,63%) @02:41:06Z |
| minavail | 338.428 @02:25:55Z | 345.680 @02:27:44Z | 592.500 @03:16:09Z | 596.944 @03:18:06Z |
| last | 02:40:55Z bal 5.738.796 (89,06%) avail 695.248 load1 3,69 gap 705.028 | 02:40:45Z bal 5.738.796 (89,06%) avail 703.300 load1 3,72 gap 705.028 | **03:31:10Z bal 3.765.632 (58,44%) avail 1.441.560 load1 11,41 gap 2.678.192** | **03:31:06Z bal 3.765.632 (58,44%) avail 1.532.148 load1 10,48 gap 2.678.192** |
| max-rise | 348.232 kB/phút | 348.232 kB/phút | 393.196 kB/phút | 393.196 kB/phút |
| max-fall | −1.777.928 kB/phút | −1.581.320 kB/phút | −2.127.234 kB/phút | −2.162.688 kB/phút |
| last-pair-rise | −433.256 kB/phút (ĐANG RƠI) | −433.256 kB/phút (ĐANG RƠI) | **−79.924 kB/phút (ĐANG RƠI vào lúc chết)** | **−79.924 kB/phút (ĐANG RƠI vào lúc chết)** |
| đuôi mù naive/off33/off40 | — (sampler đã dừng, xem ghi chú) | — (sampler đã dừng, xem ghi chú) | **0 / 33 / 40 s** | **4 / 37 / 44 s** |
| tái ghim (max-rise) | — | — | **409 s = 10,2× đuôi off40** | **409 s = 9,3× đuôi off40** |
| burst cần / burst-max #173 | — | — | **66.954,8 kB/s = 7,28×** | **60.868,0 kB/s = 6,62×** |
| bal≥6M | 33 (01:56:53–02:39:55Z) | 35 (01:55:44–02:39:45Z) | 0 | 0 |
| CEIL runs | [] | [] | [] | [] |

- **UNION n=442, CEIL-samples=0, maxbal=6.362.464, minavail=338.428, bal≥6M=68.**
- **Bàn giao sampler không có đoạn mù:** T9-246 main dừng 02:40:55Z → T9-247 main bắt đầu 02:41:05Z (khe 10 s); live 02:40:45Z → 02:41:06Z (khe 21 s) — cả hai ≤ 1 nhịp lấy mẫu (60 s). Chỉ đuôi mù của sampler T9-247 mới có ý nghĩa cho pin-cuối (chúng chạy tới lúc chết); đuôi mù của sampler T9-246/frozen (3.015–7.498 s) là số giả — coverage của chúng được nối tiếp bởi T9-247, không phải mù thật. T5 nêu rõ để parent/T10 không dùng nhầm.
- **Điểm mới so với lúc freeze:** balloon leo lên **98,74% CEIL (6.362.464)** trong cửa sổ 01:55–02:40Z (68 mẫu ≥6M) nhưng **KHÔNG chạm trần lần nào** — dao động gần trần kiểu #196 (max 99,38%, 0 CEIL), rồi xả xuống 2,24M lúc 02:53Z, leo lại 4,72M lúc 03:29Z, và **RƠI về 3,77M (58,44%) lúc chết** (03:29:10Z 4,72M → 03:30:10Z 3,85M → 03:31:10Z 3,77M). Balloon co giãn mạnh theo tải (max-fall tới −2,16M kB/phút), không dính trần.

### 2c. Áp tiêu chí (C1–C4) — verdict KHÔNG GHIM, biên RỘNG

- **(C1)** Mẫu cuối dưới CEIL ở cả hai sampler sống tới lúc chết: 3.765.632 (58,44%), gap 2.678.192 kB, **last-pair-rise ÂM (−79.924 kB/phút — balloon ĐANG RƠI vào lúc chết)**, khác hẳn #202 (đang leo +134k/phút). Hướng KHÔNG GHIM — rõ ràng.
- **(C2)** Tái ghim ở max-rise (393.196 kB/phút): **409 s > đuôi off40 40 s (main, 10,2×)** và **409 s > 44 s (live, 9,3×)** → KHÔNG GHIM ở cả hai sampler, biên RỘNG (ngang #201: 15,4–19,3×; rộng hơn hẳn #202: 1,6× và #199: 1,5–1,7×).
- **(C3)** Burst cần 7,28× (main) / 6,62× (live) burst-max — **cả hai >> 1,0×** (khác #199: live 0,99× chia rẽ); ở offset 33 s thì main 8,82× / live 7,87× — vẫn >> 1,0×.
- **(C4)** Verdict KHÔNG GHIM đứng ở mọi offset 33–40 s trên mọi tiêu chí (naive: main tái ghim 409 s vs đuôi 0 s; burst 66.954,8 kB/s).
- **Kịch bản tái ghim đòi:** balloon đang RƠI −79.924 kB/phút ở mẫu cuối phải đảo chiều thành leo +393.196 kB/phút (tốc độ tối đa từng quan sát trên boot này) và duy trì suốt 40 s — trong khi 2 mẫu cuối đều rơi ~−80k kB/phút và load1 lúc chết 11,41/10,48 (máy đang bận, không phải nhàn). Không có tiền lệ nào cho kiểu đảo chiều này trong dữ liệu.
- **Đề xuất parent:** Pin-cuối #205 = **KHÔNG GHIM (FINAL)**, ghi rõ biên rộng. T9-247 đối chiếu thêm theo (m)-246.

## 3. E-247 — KHÔNG CÓ LẦN GHÌM MỚI; VẪN MỞ

- **Trên #205 (toàn bộ đời boot, 442 mẫu): KHÔNG có lần ghìm mới.** 0 mẫu CEIL trong 442 mẫu trên 4 sampler; CEIL runs = [] cả bốn sampler; mẫu cuối lúc chết 58,44% và đang rơi. Dao động gần trần 01:55–02:40Z (68 mẫu ≥6M, peak 98,74%) là mẫu #196 (chạm gần rồi xả — balloon rơi xuống 2,24M sau đó), KHÔNG phải ghìm. Chuẩn "lần ghìm" (T9-242 §4): chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon DÍNH đúng CEIL — không có chuỗi nào như vậy trên #205.
- **E-247 VẪN MỞ** (chuỗi ghìm: #176/#177/#178/#180/#187/#194/#195 + #199 thứ 8 + #200 thứ 9).

## 4. Fold — kiểm lần thứ 33, FOLD GIỮ #17 (ledger KHÔNG đổi)

Live ledger lúc fold (~02:47Z): `/var/lib/hatch/os-intent/ledger.jsonl`, 3.107 B, md5 `ff0cbd72` — **BYTE-IDENTICAL với ledger-now-246.jsonl**; ts **1796433683** (= 2026-12-05T01:21:23Z — KHÔNG ĐỔI so với fold-246; replay #205 ĐẦY ĐỦ 172 cài đặt cũng không đổi ts, như #198/#199/#200), added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #17: so sánh tập added 247 vs 246 = bằng nhau từng gói và cùng thứ tự, removed [] cả hai), sha256 field VẮNG trong JSON. Fold trên bản sao (snapshot → fold, tái tạo từ định dạng `install <added joined by space>\nremove <removed joined by space>\n` của fold-246.out): fold output **byte-identical với fold-246.out** (2.686 B, md5 `6d9c3c49`); re-fold byte-identical (xem `hidden_files/round247-t5/fold-247.out`, `fold-247-2.out` (= fold-idem), `ledger-now-247.jsonl`). Tự kiểm phương pháp: tái tạo fold từ ledger-now-246.jsonl cho đúng md5 `6d9c3c49` — KHỚP. **Ledger SỐNG QUA reboot #204→#205** (md5 không đổi — `/var/lib/hatch` persistent, khác với `/var/log/dpkg.log` bị reset theo cell).

**Ts ledger KHÔNG ĐỔI 1796433683** và **tập added không đổi** — không có trạng thái ledger mới; theo tiền lệ T5-228, **đây KHÔNG phải fold mới — FOLD GIỮ #17**. T5 ghi rõ cả hai số (ts không đổi + tập không đổi) để parent/T10 đối chiếu — không giấu ts sau lưng fold output (fold output không chứa ts nên byte-identical).

**Ghi chú đếm:** T5 đếm theo số lần kiểm (246 = lần 32, **247 = lần 33**); số fold (#17) theo trạng thái ledger; cả hai đều ghi rõ để parent/T10 đối chiếu. **Chuỗi repair toàn cục GIỮ 12 (xem §1e; #205 không có sự kiện repair).**

## 5. libevent + quan sát RAM-min (quan sát, KHÔNG phán)

- **libevent-2.1-7 trên #205: NO candidate — LẦN XÁC NHẬN THỨ 34.** `apt-cache policy libevent-2.1-7` trả về `Installed: (none) / Candidate: (none)` (exit 0) trên cell #205 ĐÃ PROVISIONING (replay xong 172 cài đặt; `/var/lib/apt/lists/` có 34 entry thật + lock/partial/auxfiles = 37 — khớp lists=37 của cả hai watcher). Đây là lần đo đúng phương pháp trên cell đã provisioning — **số đứng 33 → 34 lần NO candidate**.
- **RAM-min đợt 247 (quan sát):** minavail #205 = **338.428 kB** (main, @02:25:55Z, bal 5.592.956 — trùng maxbal của cắt frozen) / 345.680 kB (live, @02:27:44Z) — KHÔNG phải kỷ lục (kỷ lục 180.792 kB đợt 243 GIỮ). Mẫu 169.860 kB đợt 210 vẫn CHƯA QUYẾT record-or-not (nợ riêng).
- **Cache sống qua reboot — số của watcher (T5 không tự đo):** cache #205 = **175 .deb** (watcher-246 init 00:42:36Z + watcher-247 init 02:43:40Z, cả hai đều 175; .deb mtime cũ nhất Dec 1 — replay cài TỪ cache, không tải mới, theo T56-246). Giả thuyết (g)-246 đứng: 3 boot cache-175 (#199/#204/#205) đều có replay chạy.

## 6. W1 / DECODE — kiểm gate trước mọi lần ghi + 0 VI PHẠM (gate chặn đúng 1 lần)

**W1: 0 CỬA quan sát được. DECODE: 1 CỬA (chủ cửa P3-247 — ghi rõ theo đính chính (n)-246). T5-247 tự báo: 0 vi phạm.** T5-247 KHÔNG tự phán vi phạm thay parent — mọi ứng viên (nếu có) thuộc parent/T10 phán; T5 chỉ ghi đủ mốc giờ để parent phán.

- **Gate kiểm trước mọi lần ghi — 11 đường** (quy tắc (h)-234 + (i)-230 + bài học F-235-T5-1/F-244-T5-1/F-244-T5-2/F-246-T5-1): `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE` (goal), `repo-1/hidden_files/W1-ACTIVE`, `hidden_files/round247-t4/W1-ACTIVE`, `hidden_files/round247-t01/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` (goal), `repo-1/hidden_files/DECODE-MEASURING`, `hidden_files/round247-t4/DECODE-MEASURING`, `hidden_files/round247-t01/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`, `hidden_files/round247-p3/DECODE-MEASURING` (thêm đường P3 — chủ cửa DECODE).
- **Dòng thời gian gate đợt này (giờ wall):**
  - 02:47:33Z: kiểm 11 đường VẮNG → tạo thư mục round247-t5 + viết script verify/fold + chạy (SẠCH). Verify chạy lần đầu gặp lỗi regex (inst_times không khớp — xem §1b) và crash sau 8 PASS; fold chạy xong (GIỮ #17).
  - 02:48:26Z: **DECODE-MEASURING LÊN** (smoke1 P3-247 — xem dưới).
  - 02:48:37Z: kiểm — **DECODE-MEASURING HIỆN** → lệnh viết script sửa LỖI NGAY (exit 1, không ghi gì) — **gate đã chặn đúng** (khác mẫu vi phạm F-246-T5-1: lần này kiểm là điều kiện dừng lệnh, không phải dòng `ls` rồi chạy tiếp).
  - 02:48–03:08Z: vòng chờ 1 (kiểm mỗi 30 s, 40 lần) — marker VẪN HIỆN, 0 lần ghi.
  - 03:08–03:28:54Z: vòng chờ 2 (kiểm mỗi 60 s, 40 lần) — marker VẪN HIỆN tới lần kiểm thứ 21; **marker gỡ ~03:28:37Z** (watcher-247 resume poll 03:28:37Z sau 79 poll bỏ qua) — vòng chờ của T5 xác nhận VẮNG lúc 03:28:54Z.
  - 03:29:52Z: kiểm 11 đường VẮNG → viết lại script verify (sửa regex) + viết script pin (live-boot) + chạy cả hai (SẠCH — 33/33 + 17/17 PASS).
  - 03:30:20Z: kiểm VẮNG → vá script verify (2 check khe T4, xem §1b) + chạy lại (SẠCH — 33/33 PASS).
  - 03:34:19Z: kiểm VẮNG → viết LIMITS v1 + .done + paths (SẠCH — v1 ghi pin CHƯA QUYẾT vì #205 còn sống lúc đó).
  - 03:34:20Z: T5 kiểm btime, phát hiện **reboot #205→#206 lúc 03:31:10Z** (TRƯỚC lúc stage v1 1 phút) — v1 đã lỗi thời ở §2.
  - 03:35:17Z: kiểm VẮNG → viết script pin-final + chạy (SẠCH — 19/19 PASS).
  - 03:35:35Z: kiểm VẮNG → vá 2 assert đếm (51/51, UNION 442) + chạy lại (SẠCH — 19/19 PASS).
  - ~03:36Z: kiểm VẮNG → viết lại LIMITS bản này (v2) + stage-note mới (SẠCH — xem mốc ghi cuối file).
- **Cửa DECODE đợt 247 (chủ cửa P3-247 — ghi rõ từng pha):** marker lên **02:48:26Z** (smoke1 P3-247: `probe-247-longA-normal-smoke.log` ghi "02:48:26 co DECODE-MEASURING da dat (smoke)", smoke xong 02:50:51Z); driver-247 DAT lại marker **02:51:56Z** ("MARKER DECODE-MEASURING DAT (driver-247 bat dau, go khi TOAN BO driver xong)" — `driver-247.log`); các pha long / normal-a (xong 03:06:55Z) / normal-b (xong 03:14:32Z) / normal-c (xong 03:19:43Z) / normal-d (đang chạy lúc 03:27Z); **marker gỡ ~03:28:37Z** (watcher-247 resume). Tổng cửa ~40 phút (02:48:26Z → ~03:28:37Z). T5 không gán số cửa — parent/T10 phán.
- **0 lần ghi nào của T5 trong cửa DECODE/W1 đợt này.** Daemon T9-247/T56-247 append theo cadence (ram-sampler/watcher trên #205/#206) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5. Watcher-247 bỏ qua 79 poll trong cửa (ghi W1-SKIP-SUMMARY, không phải lần ghi của T5).
- **Không có F-247-T5-x nào.** Không tự phán vi phạm thay parent.

## 7. Nguồn đợt này — aggregate-246 + GAP KHÔNG đổi; reboot #25 GIỮA ĐỢT; đối chiếu chéo

- **Aggregate-246 KHÔNG đổi trong lúc T5 làm việc** (kiểm md5/size lúc mở ~02:41Z, lúc đóng v1 ~03:31Z và sau khi viết v2: 115.686 B / `6da42b56`, 313 dòng — KHÔNG đổi).
- **GAP KHÔNG đổi trong lúc T5 làm việc** (1.873.975 B / `4c052e57` lúc mở, lúc đóng v1 và sau v2 — T01-247 đã append §174 trước khi T5 mở; không có append nào thêm).
- **Reboot #205→#206 lúc 03:31:10Z, GIỮA ĐỢT 247, lần thứ 25 liên tiếp** (theo chuỗi #203→#204 lần 23, #204→#205 lần 24 — T01-247/T2-247 xác nhận số thứ tự). #205 sống 13.549 s (23:45:21Z → 03:31:10Z); #206 btime 1796614270, boot_id `1f81f691-e3f3-48cb-97a1-e729009265dd`.
- **#206 — QUAN SÁT (KHÔNG PHÁN VERDICT — thuộc T5-248):** watcher-247 poll 03:33:38Z/03:34:08Z: dpkg **2 dòng md5 `8e311756`**, apt=[831] (tiến trình apt đang chạy), gst_sys 0, cache 175, lists 3 — cell TRẦN, replay mới bắt đầu (khác #205: replay #206 bắt đầu ngay sau boot — T5-248 phán). T9-247 sampler đã relaunch trên #206 (mẫu đầu 03:32:56Z).
- **Đối chiếu chéo:** T9-246 LIMITS §3.5 (pin #205 frozen n=96/96, 0 CEIL, max 86,80% — T5 đếm lại **11/11 KHỚP**); T9-246 §4 (E-247 không lần ghìm mới tới freeze — T5 mở rộng tới lúc #205 chết 03:31:10Z, vẫn 0 CEIL/442 mẫu); T56-246 LIMITS (§1: watcher-246 init cache 175/lists 37/gst 269 + POSTBOOT #205 PASS đề xuất 3 poll byte-identical — T5 kiểm lại từng số: 204 poll watcher, 3 file 816 B md5 `72235df2`); T56-247 watcher-247 (START 02:43:40Z, 17 logged + 79 skipped = 96 poll, kẹp 1519 hai đầu — T5 đếm lại từ log); T4-246 poll-t4.log (125 poll #205, tiến trình 40→1519 — T5 đếm lại từng poll); T5-246 LIMITS §1d/§5/§6 (snapshot #205 488/1519 dòng + fold #17 + libevent lần 33 — T5-247 kiểm lại toàn bộ, khớp từng số; snapshot 488 dòng ghi trong cửa DECODE là vi phạm của đợt trước, không phải của đợt này).
- **T9-247 chưa nộp LIMITS/pin205 lúc T5 đóng cờ** (sampler đang chạy trên #206; pin #205 FINAL thuộc T9-247 đối chiếu + parent quyết — T5 trình số đếm độc lập ở §2). T01-247 + T7-247 đã nộp LIMITS trước T5.
- **P3-247/P4-247 chưa mở cửa DECODE nào khác lúc T5 đóng cờ ngoài cửa §6** (mọi lần kiểm gate của T5 sau 03:28:54Z đều VẮNG); nếu P3/P4 mở cửa sau đó thì không liên quan tới các lần ghi của T5.

## 8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND247_T5_LIMITS.md` (v2 — sửa §2 sau reboot 03:31:10Z; v1 23.865 B / `af9d1771` đã bị ghi đè, xem ghi chú minh bạch ở đầu file)
- `.done` cùng đường (`docs/PHASE9_ROUND247_T5_LIMITS.md.done`, 0 B) + `hidden_files/round247-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round247-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round247-t5/` (`t5-247-verify-replay.py` + `t5-247-verify-replay.out` 33 PASS/0 FAIL, `t5-247-pin.py` + `t5-247-pin.out` 17 PASS/0 FAIL (cắt live-boot 03:29:53Z), `t5-247-pin-final.py` + `t5-247-pin-final.out` 19 PASS/0 FAIL (cắt FINAL sau khi #205 chết), `t5-247-fold.py` + `t5-247-fold.out` + `fold-247.out`/`fold-247-2.out` (= fold-idem) + `ledger-now-247.jsonl`).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round247-t5/stage-note-247.txt`.
- Kiểm ổn định sau khi ghi: aggregate-246 + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
