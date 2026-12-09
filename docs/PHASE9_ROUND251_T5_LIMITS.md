# PHASE9_ROUND251_T5_LIMITS.md — Luồng REPLAY/PIN (đợt 251)

Đợt 251 (Editing Core — đợt thứ 59 thực chạy theo hướng mới). Mở đợt: 14:35:51Z 07/12/2026 (21:35:51 +07). Hạn cứng: 17:35:51Z (00:35:51 +07 08/12). Luồng T5 (replay/pin) nộp cờ lúc ~14:49Z (trước mốc nộp sớm ~16:35Z) — mọi lần ghi đều kiểm gate trước (xem §6); gate không chặn lần nào (0 lần kiểm THẤY marker HIỆN).

Nguồn quyết: aggregate-250 bản T10 **69.086 B / `727d3ec5`**, §0–§14.1, §14.2 TRỐNG HOÀN TOÀN lúc T10 đóng (T5 kiểm trực tiếp trên đĩa lúc mở đợt ~14:40Z — KHỚP brief). GAP lúc mở và lúc T5 đóng cờ: **1.935.661 B / `73e4daa7`** (KHÔNG đổi). Neo đếm (T10-250 §14.1): r250 = 13/37/37/34; 111–250 = 1.521/4.681/4.175/3.958; 204–250 = 584/2.753/2.595/2.551; 1–250 = 2.169/10.551/6.941/6.941; (q) T10-250 = 34.

**CẢNH BÁO NGUỒN GỐC — aggregate-250 ĐỔI TRONG LÚC T5 LÀM VIỆC (parent đang đóng lại đợt 250):** lúc ~14:47Z, aggregate-250 trên đĩa là **98.104 B / `c99e4373`** (T10 đóng 69.086 B / `727d3ec5`) — parent main-chat đang viết §14.2-250 ngay lúc này, đúng như brief cảnh báo. T5 **KHÔNG đọc nội dung mới, KHÔNG trích bất kỳ quyết nào từ bản đang đóng lại, KHÔNG viết aggregate-250, KHÔNG viết §14.2-250, KHÔNG đụng thư mục round250-parent-close* / round250-parent-close-REAL***. Mọi dữ kiện đợt 250 trong file này chỉ lấy từ aggregate T10-250 §0–§14.1 (bản 69.086 B đã kiểm lúc mở) + 12 file LIMITS đợt 250. Các quyết parent về đợt 250 (pin #209, E-247 #11, Replay #210…) vẫn CHƯA CÓ đối với T5 cho tới khi bản đóng lại được công bố — T5 trình ĐỀ XUẤT, không coi là đã quyết.

Boots đợt này: **#210** btime 1796643084 = 11:31:24Z, boot_id `04048042-18bf-4493-9ce7-7dbc4b526508` — **CHẾT 13:35:10Z** (btime boot kế tiếp), **sống 7.426 s** (2h03m46s); **#211** btime 1796650510 = 13:35:10Z, boot_id `8b9ff158-f8c7-4146-9949-5870c66e1ce2` — boot hiện tại lúc T5 đóng cờ (kiểm trực tiếp `/proc/stat` btime + `boot_id` nhiều lần). Reboot #210→#211 **lần 30**, GIỮA đợt 250 (sau khi mọi phép đo đợt 250 xong — T01-251 §4). Vì #210 ĐÃ CHẾT trước khi mở đợt nên mọi phán quyết về #210 giờ FINAL-eligible.

**Tóm tắt verdict (đề xuất — parent quyết FINAL ở §14.2-251):** Replay **#210 = FULL — ĐỀ XUẤT** (replay chạy và xong boot+11m56s; chuỗi FULL 0 → 1; §1). Replay **#211 = CHƯA PHÁN** (boot còn sống; quan sát: TRẦN, dpkg 2 dòng đóng băng từ boot+62s, không replay trong boot+68m đầu — §1b). Pin-cuối **#210 = KHÔNG GHIM — ĐỀ XUẤT** (khung log đầy đủ 113 mẫu: mẫu cuối XẢ mạnh, gap 12,62%/9,57%, tái ghim 129/98 s ≫ đuôi off40 29/33 s; §2). **KHUNG ĐỐI CHIẾU: khung frozen 112 mẫu cho KĐDK** (tái ghim 41/46 s < đuôi off40 89/93 s) — T9-251 chọn khung frozen làm chính theo brief của họ; T5 chọn khung đầy đủ làm chính theo tiền lệ #209 (xem §2e — parent quyết khung). Pin-cuối **#209 = KĐDK (GHIM-leaning) — ĐỀ XUẤT của T10-250, parent CHƯA quyết** (không cộng vào chuỗi pin; §3). **E-247: LẦN GHÌM #11 TRÊN #209 — ĐỀ XUẤT** (đếm độc lập KHỚP từng số; tổng GHÌM GIỮ 10 cho tới khi parent chấp nhận; E-247 VẪN MỞ; §3). **Fold GIỮ #17** (kiểm lần thứ 37 — §4). **libevent-2.1-7: KHÔNG ĐẾM ĐƯỢC lần 37** (stdout RỖNG — gói hoàn toàn chưa biết trên #211 trần, cùng mẫu #208; số đứng GIỮ 36 — §4). **ENOSPC close-250 14:30Z = KHÔNG BAO GIỜ CHẠY** (không driver nào lúc 14:30Z — §1c; T01-251 §4 đồng thuận). **B2 #60 (250, HOÀN CHỈNH) = 402 spike; live-check #68 (250, HOÀN CHỈNH) = KHÔNG ĐẠT** (113 mẫu, tổng live 7.001 — §5). **RAM-min đợt 250 (cửa sổ đầy đủ) = 358.808/401.464 kB — KHÔNG phải kỷ lục** (§5). **T5 tự báo 0 vi phạm DECODE/W1 đợt này** (§6).

## 1. Verdict: REPLAY #210 = FULL — ĐỀ XUẤT; REPLAY #211 = CHƯA PHÁN (quan sát trần)

### 1a. Replay #210 = FULL (bằng chứng đóng băng đầy đủ — watcher kẹp tới sát lúc chết)

- **Watcher-250 (T56-250, pid 20338, 30 s, 149 dòng, START 11:43:45Z):** init dpkg **1.519 dòng md5 `d268172c`** (đóng băng từ 11:43:20Z) → **mọi poll đều dpkg 1.519/`d268172c`, apt=[], apt2=[], dpkg=[], gst_sys=269, cache=175, lists=37** (không đổi tới poll cuối). **REPLAY_DONE đã kích hoạt** (dpkg 1.519 dòng — fingerprint replay-hoàn-thành, cùng số dòng #205/#206/#207). Poll cuối **13:35:41Z wall, vẫn boot 04048042, dpkg 1.519** — 31 s SAU btime #211 theo giờ tường (lệch đồng hồ ~33 s theo lệ đứng; true ~13:35:08Z, ngay trước reboot — cùng cách đọc poll cuối watcher-249 ở đợt 249). T5 đếm trực tiếp từ log gốc (script `t5-251-verify-replay.py`, **38 PASS/0 FAIL**).
- **Kẹp replay (bracket):** hoạt động apt đầu **11:36:09Z (boot+4m45s)** → cài cuối libwebkitgtk-6.0-4 (+ xdg-dbus-proxy) **11:43:17–11:43:20Z (boot+11m56s)** → dpkg.log đóng băng 1.519 dòng md5 `d268172c` từ 11:43:20Z (T56-250 §1 — T5 đối chiếu: watcher init 11:43:45Z đã ghi đúng 1.519/`d268172c`; T5-250 §7 quan sát trực tiếp 11:47:41Z dpkg 1.519/`d268172c`, cache 175, lists 34 entry thật, 0 tiến trình apt/dpkg).
- **POSTBOOT #210 = PASS (ĐỀ XUẤT — T56-250):** **4 poll byte-identical PASS 816 B / `0b7645e7`** (2 check-only watcher độc lập 11:43:38Z/11:43:46Z + 2 chính thức 12:25:01Z/12:25:08Z — T5 kiểm lại từng file: size + md5 KHỚP). Poll0 chính thức 11:42:39Z (boot+11m15s) **exit 1, 869 B, md5 `afbab790` — FAIL giữa replay** (chỉ thiếu libwebkitgtk-6.0-4; apt pid 16002 đang cài gdb lúc đó) — bằng chứng kẹp: FAIL lúc boot+11m15s → PASS lúc boot+12m14s.
- **Đuôi replay trong B2 #60 (bằng chứng độc lập):** 2 dòng tiến trình `apt-get` pid 17443 trong spike #1 (11:43:16Z, 16,7% CPU) + spike #2 (11:43:21Z, 11,9%) — đúng đuôi cài cuối 11:43:17–11:43:20Z; sau 11:43:21Z không còn apt nào trong toàn bộ 402 spike (§5). T01-250 selfcheck 11:42:48Z corroborate: lib 6/6, GST 269, dpkg 1.464 dòng ĐANG TĂNG, cache 170, lists 37.
- **Chuỗi FULL sau #210:** #207 FULL (3, parent FINAL) → #208 KHÔNG CHẠY → **ĐỨT VỀ 0** → #209 KHÔNG CHẠY → GIỮ 0 → **#210 FULL → 1 (ĐỀ XUẤT)**. (m) #210 → T2-251 (T2-250: (m) #210 RỖNG tới nay, boot còn sống nên KHÔNG FINAL-eligible lúc đó; nay boot đã chết → FINAL-eligible).
- **Caveat nêu rõ:** dpkg.log #210 đã mất theo reboot (log chỉ còn của #211 — cùng cơ chế mất log như #208/#209); bằng chứng là đóng băng (watcher-250 log + 4 poll POSTBOOT + selfcheck T01-250 + B2 tail), không còn đo lại live được. Nhưng đây là hồ sơ mạnh nhất trong các boot đã phán (watcher sống kẹp tới sát lúc chết + 4 poll byte-identical), mạnh hơn #209 (không watcher, không poll).

### 1b. Replay #211 = CHƯA PHÁN (boot còn sống — quan sát trần, cửa sổ chuẩn đã qua)

- **#211 TRẦN tính đến lúc đo (boot+~68m, 14:41–14:44Z):** `/var/log/dpkg.log` **2 dòng md5 `c48f28f2`** ("startup packages configure" ×2, 13:36:12Z — đóng băng từ boot+62s, KHÔNG tăng trong suốt 1h08m đầu đời); **cache 0 .deb**; **lists 3 entry (partial/auxfiles/lock — 0 entry thật)**; **GST 0 plugin**; **lib 0/6** (T01-251 selfcheck 14:43:14Z: cả 6 đều MISS — libgstreamer-1.0.so.0, libEGL.so.1, libavif.so, libdw.so.1, libevdev.so.2, libevent-2.1.so.7); **`/var/log/apt/history.log` VẮNG HOÀN TOÀN** (chưa từng có transaction apt nào — T01-251 §3); **0 tiến trình apt/dpkg** lúc đo.
- **T56-251 poll0 #211 (check-only): FAIL — CHƯA DU** (thiếu 5 lib + GST không tồn tại + apt 0/13 chưa cài, gồm libevent-2.1-7t64; exit 1 — T5 đọc trực tiếp `t56-postboot-poll0-8b9ff158.log`). **Watcher-251 (T01-251, pid 292018, START 14:43:14Z):** init dpkg 2 dòng md5 `c48f28f2`, cache 0, lists 3, gst_sys 0; **STALL-OBSERVED boot_age 4.084 s, frozen 4.022 s** (MONITOR-ONLY).
- **Cửa sổ replay chuẩn đã qua mà không có replay:** replay các boot trước xong boot+11–12m (#207: boot+11m22s; #210: boot+11m56s); #211 tới boot+68m vẫn 2 dòng — cùng mẫu #208 (trần cả đời, replay không chạy lần nào; POSTBOOT #208 = FAIL FINAL ở (g)-249). NHƯNG boot còn sống nên T5 KHÔNG phán FINAL (tiền lệ #75: trigger muộn từng ghi; T5-251 ghi rõ mốc để T5-252 phán khi #211 chết — nếu replay khởi động muộn trong đợt 251, T56-251/T5-252 ghi rõ mốc).
- **Khoảng mù quan sát trên #211:** không watcher/sampler nào trên #211 từ khi mở đợt 251 (14:35:51Z) tới khi T01-251/T9-251 spawn daemon 14:43:14Z (boot+68m) — cửa sổ [13:35:51Z, 14:43:14Z) chỉ có quan sát điểm của T5 (14:41–14:44Z) + selfcheck T01-251 + poll0 T56-251 + watcher-251 STALL-OBSERVED. T9-251 sampler (pid 294243–294246) vừa chạy 14:43Z — số liệu #211 thuộc đợt 251, không thuộc đợt 250.
- **Cell đóng băng ~11:16:23Z — KHÔNG tái diễn trên #210:** sampler T9-250 mẫu cuối 13:35:21Z/17Z + watcher-250 poll cuối 13:35:41Z wall — cả hai viết tới sát reboot #211; không có khoảng im lặng nào trên #210 sau 11:43:16Z (TOP GAPS sampler chỉ 61 s jitter). Anomaly đóng băng là riêng #209 (T9-251/host-side tiếp tục theo dõi trên #211 — sampler T9-251 mới chạy 14:43Z).

### 1c. ENOSPC close-250 14:30Z = KHÔNG BAO GIỜ CHẠY (không driver nào lúc 14:30Z)

- **Driver T9-250 (pid 17680) ĐÃ CHẾT theo reboot #210→#211 ~13:35:10Z** (T5 kiểm trực tiếp `/proc`: cả 4 daemon T9-250 pid 17677–17680 đều không còn; T10-250 + T01-251 §4 đồng thuận). Không driver nào tồn tại lúc 14:30Z để chạy probe close-250.
- **`driver.out` (round250-t9) dừng ở mid-250 13:10:00Z (enospc 46)** — không có dòng close-250, không có dòng "driver done" (T5 grep trực tiếp). **Journal #210 ĐÃ MẤT** (`journalctl --list-boots` chỉ còn idx 0 = #211, first entry 13:35:36Z) — không thể đếm lại từ đĩa (khác close-248 — journal #208 còn sống lúc đó; cùng mẫu close-249 — T9-250 §6).
- **ENOSPC #210 FINAL do T2-251 phán từ dữ kiện khác** (tiền lệ #209 → UNDETERMINED ở (d)-250 đề xuất). Các mốc đã đo trên #210: open-250 **7 @11:43:16Z** (headroom 0); mid-250 **46 @13:10:00Z** (bắn ĐÚNG 1 lần — done-flag mới hoạt động; headroom **2** — lần đầu > 0 kể từ mid-247 = 1). T9-251 driver chạy trên journal #211 nên không đo được ENOSPC #210 — close-250 không thể chạy lại nữa.

## 2. Pin-cuối #210 — KHÔNG GHIM (ĐỀ XUẤT, khung log đầy đủ); khung frozen cho KĐDK (T9-251 chọn làm chính)

Cả hai khung đều tính từ cùng 2 sampler T9-250 (script `t5-251-pin.py`, **34 PASS/0 FAIL** — đếm độc lập TRƯỚC khi đọc file .out của T9-251; xem §2e). Tiêu chí (C1–C4) áp nguyên văn từ T9-249 §3 / T5-250 §2.

### 2a. Khung CHÍNH của T5 — log đầy đủ 113 mẫu/sampler (tới mẫu cuối 13:35:21Z/17Z)

| | T9-250 main | T9-250 live |
|---|---|---|
| n / khoảng | 113, 11:43:16Z–13:35:21Z | 113, 11:43:16Z–13:35:17Z |
| CEIL-samples | 0 | 0 |
| maxbal | 6.315.496 (**98,01%**) | 6.289.292 (**97,60%**) |
| minavail | 358.808 @13:29:21Z | 401.464 @13:29:17Z |
| first | 11:43:16Z bal 2.897.692 avail 2.693.576 load1 13,04 | 11:43:16Z bal 2.897.692 avail 2.665.544 load1 13,04 |
| last | **13:35:21Z bal 5.630.372 (87,38%) avail 834.936 load1 1,01 gap 813.452** | **13:35:17Z bal 5.826.980 (90,43%) avail 719.468 load1 1,01 gap 616.844** |
| max-rise | 378.140 kB/phút (12:45:19→12:46:19Z) | 378.140 kB/phút (12:45:17→12:46:17Z) |
| max-fall | −1.114.112 kB/phút (12:14:17→12:15:17Z) | −1.114.112 kB/phút (12:14:16→12:15:16Z) |
| last-pair-rise | **−553.204 kB/phút (ĐANG XẢ vào lúc mẫu cuối)** | **−326.900 kB/phút (ĐANG XẢ)** |
| đuôi mù naive/off33/off40 | **−11 / 22 / 29 s** | **−7 / 26 / 33 s** |
| tái ghim (max-rise) | **129 s = 4,5× đuôi off40** | **98 s = 3,0× đuôi off40** |
| tái ghim (last-pair-rise) | ∞ (đang xả — không bao giờ tái ghim ở tốc độ này) | ∞ (đang xả) |
| burst cần / burst-max #173 | **28.050,1 kB/s = 3,05×** | **18.692,2 kB/s = 2,03×** |
| bal≥6M | 13 | 13 |
| CEIL runs | [] | [] |

- **UNION n=226, CEIL-samples=0, maxbal=6.315.496, minavail=358.808.**
- **Đầu đời mù 712 s** (sinh 11:31:24Z → mẫu đầu 11:43:16Z; wall-corrected ~679 s — T9-251) — không ảnh hưởng pin-cuối (chỉ xét cuối đời).
- **Đuôi mù ÂM theo khung naive (−11/−7 s):** mẫu cuối main 13:35:21Z / live 13:35:17Z viết SAU btime chết 13:35:10Z theo giờ tường — lệch đồng hồ lúc reboot (đồng hồ tường nhanh ~33 s theo lệ đứng; true mẫu cuối ~13:34:48Z/44Z, trước khi reboot hoàn tất). Đây KHÔNG phải mẫu lỗi: cả hai sampler độc lập cùng ghi một mẫu cuối XẢ (main −553.204, live −326.900 kB/phút; avail +365.108/+233.176 kB; load1 1,01 cả hai) — cùng một lần xả thật, không phải artifact flush. Tương tự poll cuối watcher-250 13:35:41Z wall vẫn boot #210 — T56-250/T10-250 đã chấp nhận poll đó là bằng chứng #210 hợp lệ; mẫu sampler 13:35:21Z/17Z có cùng tư cách.
- **Diễn biến cuối đời:** balloon dao động quanh 6,0–6,3M trong 13:14–13:34Z (13 mẫu ≥6M), chạm đỉnh đời 6.315.496 @13:29:21Z (98,01%), rồi leo lại tới 6.183.576 @13:34:21Z, sau đó **XẢ −553.204 kB trong phút cuối** tới mẫu cuối 5.630.372. Balloon **KHÔNG chạm trần lần nào trong 226 mẫu**.
- **Đính chính làm tròn (T5 phát hiện, T9-251 đã sửa trong file .out của họ):** maxbal main 6.315.496 = **98,01%** CEIL (T9-250 §1/§2 ghi 98,04% — SAI; đúng 98,0085…%); live 6.289.292 = **97,60%** (T9-250 §2 ghi 97,62% — SAI; đúng 97,6019…%). T9-251 `t9-251-pin210.out`/`-full.out` in đúng 98,01%/97,60% (chỉ comment trong `t9-251-pin210.py` còn sót "98.04%" — nhãn cũ, không ảnh hưởng số).
- **Ghi chú trùng hợp:** max-fall −1.114.112 kB/phút của #210 **bằng đúng từng kB** max-fall của #209 (T5-250 §2c: −1.114.112, 10:09:21→10:10:21Z) — hai boot khác nhau, cùng một bước xả lớn nhất. Có thể balloon driver xả theo chunk cố định; T5 chỉ ghi nhận, không suy ra cơ chế.

### 2b. Áp tiêu chí (C1–C4) #210, khung đầy đủ — verdict KHÔNG GHIM

- **(C1)** Mẫu cuối dưới CEIL với gap LỚN (**813.452 kB = 12,62% / 616.844 kB = 9,57% CEIL**) VÀ đang XẢ (−553.204/−326.900 kB/phút) — thỏa trọn nhánh KHÔNG GHIM (gap đáng kể + đang rơi/đứng). Mạnh hơn #208 (mẫu cuối đang LEO +200.068 — phải nhờ C2/C3 quyết).
- **(C2)** Tái ghim ở max-rise: **129/98 s ≫ đuôi off40 29/33 s (3,0–4,5×)**; ở last-pair-rise (đang xả): không bao giờ tái ghim — balloon KHÔNG thể tái ghim trong đuôi mù ở bất kỳ tốc độ nào quan sát được.
- **(C3)** Burst cần 28.050,1/18.692,2 kB/s = **3,05×/2,03×** burst-max #173 (9.200 kB/s) — cần một burst nhanh hơn bất kỳ burst nào từng quan sát ở CẢ HAI sampler, gấp 2–3 lần.
- **(C4)** Verdict KHÔNG GHIM đứng ở mọi offset 33–40 s và mọi tốc độ leo quan sát được — ổn định. Ngay cả với đuôi generous nhất (off40 33 s) và tốc độ leo nhanh nhất (378.140 kB/phút), balloon vẫn cần 98 s — gấp ~3× đuôi.
- **Đề xuất parent: KHÔNG GHIM** (khung đầy đủ). Không caveat nào về hướng leo (mẫu cuối đang xả); caveat duy nhất là khung đuôi (xem §2c).

### 2c. Khung ĐỐI CHIẾU — frozen 112 mẫu/sampler (T9-251 chọn làm chính) — verdict KĐDK

| | T9-250 main (frozen) | T9-250 live (frozen) |
|---|---|---|
| n / khoảng | 112, 11:43:16Z–13:34:21Z | 112, 11:43:16Z–13:34:17Z |
| CEIL-samples | 0 | 0 |
| maxbal / minavail | 6.315.496 (98,01%) / 358.808 | 6.289.292 (97,60%) / 401.464 |
| last | **13:34:21Z bal 6.183.576 (95,96%) avail 469.828 load1 0,30 gap 260.248** | **13:34:17Z bal 6.153.880 (95,50%) avail 486.292 load1 0,33 gap 289.944** |
| max-rise / max-fall | 378.140 / −1.114.112 kB/phút | 378.140 / −1.114.112 kB/phút |
| last-pair-rise | **+91.832 kB/phút (ĐANG LEO)** | **+93.548 kB/phút (ĐANG LEO)** |
| đuôi mù naive/off33/off40 | **49 / 82 / 89 s** | **53 / 86 / 93 s** |
| tái ghim (max-rise) | **41 s = 0,5× đuôi off40** | **46 s = 0,5× đuôi off40** |
| tái ghim (last-pair-rise) | 170 s | 186 s |
| burst cần / burst-max #173 | **2.924,1 kB/s = 0,32×** | **3.117,7 kB/s = 0,34×** |

- Áp tiêu chí, khung frozen: (C1) gap NHỎ (260.248 kB = 4,04% / 289.944 kB = 4,50%) VÀ đang LEO (+91.832/+93.548) VÀ đã ở 98,01% 5 phút trước mẫu cuối — hướng GHIM, không thỏa nhánh KHÔNG GHIM; nhưng gap ≠ 0 nên cũng không thỏa nhánh GHIM. (C2) tái ghim 41/46 s < đuôi off40 89/93 s (0,5×) — balloon DỄ DÀNG tái ghim trong đuôi mù → KHÔNG loại trừ được pin (cùng mẫu #206: tái ghim 1 s ≪ đuôi 1.260 s → KĐDK). (C3) burst 0,32×/0,34× — tầm thường, trong tầm burst từng quan sát. (C4) verdict KĐDK đứng ở mọi offset 33–40 s. **Khung frozen → KĐDK (GHIM-leaning).**
- **Vì sao hai khung đảo verdict:** chỉ 1 mẫu/sampler khác nhau (mẫu cuối 13:35:21Z/17Z) — mẫu đó cho thấy balloon XẢ −553k/−327k trong phút cuối, đảo (C1) từ leo→xả, (C2) từ 0,5×→3,0–4,5×, (C3) từ 0,32×→2,03–3,05×. Mọi tiêu chí cùng đảo chiều vì cùng một lần xả thật cuối đời.
- **Vì sao T5 chọn khung đầy đủ làm chính:** (i) **Tiền lệ #209 (parent đã chấp nhận):** pin #209 dùng LOG ĐẦY ĐỦ (78 mẫu/sampler, gồm 42 mẫu sau freeze T9-249 10:35:18Z) — frozen chỉ là snapshot lúc T9 đóng cờ, không phải chuẩn pin. Áp cùng chuẩn cho #210 → log đầy đủ 113 mẫu. (ii) Mẫu cuối là đo thật: hai sampler độc lập cùng ghi một lần xả, khớp từng hướng (bal xuống, avail lên, load 1,01 cả hai). (iii) Nhất quán với watcher: poll cuối watcher-250 13:35:41Z wall (sau btime 31 s) đã được chấp nhận là bằng chứng #210 — không thể chấp nhận poll 13:35:41Z mà loại mẫu 13:35:21Z. (iv) T9-251 tự ghi trong script của họ: khung đầy đủ "can only LOWER the last-sample balloon… never raise it" — tức khung đầy đủ chỉ có thể làm verdict nhẹ hơn (KHÔNG GHIM), không thể làm nặng hơn.
- **T5 trình CẢ HAI khung đầy đủ để parent quyết** — nếu parent áp chuẩn fail-closed như POSTBOOT #187 (chỉ dùng dữ kiện trước mốc freeze chính thức), verdict cho #210 là KĐDK; nếu parent áp tiền lệ #209 (log đầy đủ), verdict là KHÔNG GHIM. T5 ĐỀ XUẤT KHÔNG GHIM theo tiền lệ #209.

### 2d. Pin #209 — KĐDK (đề xuất T10-250, parent CHƯA quyết — không cộng chuỗi)

- T10-250 §14.1 dòng 120 + T5-250 §2d + T9-250 §3.2 đồng thuận: pin-cuối #209 = **KĐDK (GHIM-leaning) — ĐỀ XUẤT** (mẫu cuối 6.314.676, gap 129.148 kB = 2,00% CEIL, đang leo +80.692 kB/phút, tái ghim 30 s ≪ đuôi naive 901 s; đứng ở cả hai khung đuôi naive + freeze-frame). Parent **CHƯA quyết** (bản đóng lại §14.2-250 đang viết — T5 không trích nội dung đó).
- **T5 KHÔNG cộng #209 vào chuỗi pin** (theo brief: KĐDK không cộng). Chuỗi pin phụ thuộc quyết parent về #208 (KHÔNG GHIM — đề xuất) + #209 (KĐDK — đề xuất) — T5 không tự tính số chuỗi; parent/T10 quyết ở §14.2-251.
- Pin #208 = KHÔNG GHIM (đề xuất T10-250, parent chưa quyết) — không có dữ kiện mới trong đợt 251 (log T9-249 đầy đủ đã dùng hết ở đợt 250).

### 2e. Đối chiếu T9-251 — KHỚP TỪNG SỐ (dữ kiện); khác nhau ở chọn khung chính

- T9-251 công bố `t9-251-pin210.out` (frozen 112) + `t9-251-pin210-full.out` (đầy đủ 113) + `t9-251-analyze-250full.out` + `t9-251-live-analyze-250full.out` + `t9-251-b2-250full.out`. T5 tính độc lập bằng script riêng (`t5-251-pin.py` **34 PASS/0 FAIL** + `t5-251-b2-live.py` **45 PASS/0 FAIL**) **TRƯỚC khi đọc bất kỳ file .out nào của T9-251** — KHỚP TỪNG SỐ:
  - **Pin khung đầy đủ:** n=113/113, CEIL 0/0, maxbal 6.315.496/6.289.292 (98,01%/97,60%), minavail 358.808/401.464, mẫu cuối 5.630.372/5.826.980, gap 813.452/616.844, max-rise 378.140/378.140 (12:45:19Z/17Z), max-fall −1.114.112, last-pair −553.204/−326.900, đuôi naive −11/−7 s, off40 29/33 s, tái ghim 129/98 s, burst 28.050,1/18.692,2 kB/s, bal≥6M 13/13, <512k 7/6, <300k 0/0.
  - **Pin khung frozen:** n=112/112, mẫu cuối 6.183.576/6.153.880, gap 260.248/289.944, last-pair +91.832/+93.548, đuôi naive 49/53 s, off40 89/93 s, tái ghim 41/46 s, 170/186 s, burst 2.924,1/3.117,7 kB/s (T5 tính lại độc lập sau khi đọc file .out của T9 — KHỚP từng số).
  - **B2 #60 / live #68 / RAM-min:** xem §5 — KHỚP từng số với 3 file `*-250full.out` của T9-251.
- **Điểm khác duy nhất: chọn khung chính.** T9-251 chọn frozen làm chính "per brief" (ghi trong comment `t9-251-pin210.py`); T5 chọn đầy đủ làm chính theo tiền lệ #209 (§2c). Dữ kiện KHÔNG khác nhau — parent quyết khung nào làm chính ở §14.2-251.
- **Ghi chú nhỏ về file .out của T9:** `t9-251-pin210-full.out` ghi "re-pin-time … (= 4.5x off40 tail, 129.1x naive tail)" — hệ số "129.1× naive tail" KHÔNG tái tạo được từ đuôi naive −11 s (129/−11 = −11,7×; 129/11 = 11,7×) — có vẻ script kẹp đuôi tối thiểu 1 s rồi chia (129,09/1 ≈ 129,1×). Hệ số off40 4,5× là đúng; hệ số naive là vô nghĩa khi đuôi âm — T5 không dùng nó. Không ảnh hưởng verdict.

## 3. E-247 — LẦN GHÌM #11 TRÊN #209 — ĐỀ XUẤT (đếm độc lập KHỚP từng số; T9-251 phán chính, parent quyết)

### Chuẩn "lần ghìm" (từ T9-242 §4 + (f)-241/(f)-242 — T5 áp nguyên văn)

- Chuỗi mẫu CEIL LIÊN TIẾP trên CẢ HAI sampler, máy hoàn toàn nhàn, balloon DÍNH đúng CEIL (không phải dao động gần trần). Tiền lệ: #187 = 23 mẫu liên tiếp (đã chấp nhận); #194 chấp nhận với 10 mẫu lúc freeze (hồ sơ đầy đủ 31+5); #195 = 33 lúc freeze (hồ sơ đầy đủ 65 + dip 3 + run 5, rồi XẢ HẲN). Ngược lại KHÔNG phải ghìm: #192 (3 run n=1 rời rạc, chạm xong xả về SAG−1 trong ~1 phút); #196 (0 CEIL, max 99,38% — dao động gần trần). Đính chính #195 (T9-243 §3): "ghìm chịu được tải, không phải chỉ ghìm lúc máy nhàn".

### 3a. Đếm độc lập của T5-251 (từ log gốc T9-249 — KHỚP T5-250/T9-250 từng số)

| Run | Khoảng (main / live) | n | load1 (main) | B2 spike trong run | Xả sau run |
|---|---|---|---|---|---|
| 1 | 10:27:21–10:30:22Z / 10:27:20–10:30:20Z | **4** | 1,04–1,10 | **0** | 10:31:22Z/20Z → 6.247.216 (SAG) |
| 2 | 10:48:22–10:49:22Z / 10:48:20–10:49:20Z | **2** | 1,09–1,20 | **0** | xả ngay sau (10:50:22Z dưới trần) |
| 3 | 10:55:22–11:05:23Z / 10:55:20–11:05:20Z | **11** | 1,06–3,46 | **10** (11:04:03–11:05:19Z) | 11:06:23Z → 6.050.608 |
| 4 | 11:13:23Z / 11:13:20Z | **1** | 1,10 / 1,20 | **0** | 11:14:23Z → 6.378.288; 11:15:23Z → 6.233.984 |

- **Tổng hồ sơ: 18 mẫu CEIL trong 4 run (4+2+11+1), tất cả bal = 6.443.824 = 100,00% CEIL đúng từng kB, cả hai sampler.** Balloon DÍNH đúng trần, xả hẳn sau mỗi run (cùng mẫu #195).
- **Run 3 (n=11):** 11 mẫu LIÊN TIẾP cả hai sampler, bắt đầu lúc máy khá nhàn rồi VẪN DÍNH trần khi tải tăng dần tới 3,46 — đúng mẫu đính chính #195. Run 3 VƯỢT ngưỡng 10 mẫu lúc freeze của #194 (đã chấp nhận).
- **ĐÍNH CHÍNH (T5-251 phát hiện — cả T9-250 §4.2 lẫn T5-250 §3b đều ghi sai):** load1 6 mẫu đầu run 3 là **1,06–1,40**, KHÔNG phải 1,06–1,21 — mẫu thứ 5 (10:59:22Z main / 10:59:20Z live) = **1,40** trên CẢ HAI sampler (T5 đếm trực tiếp từ log gốc; main [1,15, 1,21, 1,16, 1,06, **1,40**, 1,21], live giống hệt). Toàn run 3 main: [1,15, 1,21, 1,16, 1,06, 1,40, 1,21, 1,85, 2,56, 2,87, 2,91, 3,46]; live mẫu cuối 3,24 (không phải 3,46). Đính chính này KHÔNG đổi verdict (1,40 vẫn < 3,0; 0 B2 spike tới 11:03Z — run vẫn "khá nhàn" lúc bắt đầu) — nhưng làm caveat "không hoàn toàn nhàn" mạnh hơn một chút.
- **Spike trong run 3 = 10** (11:04:03–11:05:19Z — đính chính của T9-250, T5 đếm lại độc lập KHỚP); cửa sổ rộng 11:04:03–11:05:59Z = **18** (T5-250 §3b — 8 spike còn lại rơi vào xả ngay sau run, 11:05:24–11:05:59Z — T5 đếm lại KHỚP).
- **Trên #208: 0 mẫu CEIL trong 156 mẫu (78 main + 78 live); max 93,66% CEIL — không có lần ghìm mới.** Trên #210: 0 mẫu CEIL trong 226 mẫu — không có lần ghìm mới.
- **Đề xuất của T5 (đối chiếu, T9-251 phán chính): GHÌM #11 TRÊN #209 — ĐỀ XUẤT**, căn cứ chính là run 3 (n=11 liên tiếp, cả hai sampler, dính đúng CEIL, giữ qua tải tăng — theo đính chính #195), hồ sơ tổng 18 mẫu/4 run làm bối cảnh củng cố. Caveat nêu rõ như đợt 250: (i) theo nghĩa chặt "hoàn toàn nhàn" từng mẫu, không run nào của #209 đạt chuẩn; (ii) tổng hồ sơ 18 < 36 của #194; (iii) các run bị ngắt bởi xả. **Tổng lần ghìm 10 → 11 nếu parent chấp nhận; E-247 VẪN MỞ** (T5 không tự đóng E-247). T9-251 chưa nộp LIMITS lúc T5 đóng cờ — parent/T10 đối chiếu phán chính của T9 khi T9 nộp cờ.

## 4. Fold — kiểm lần thứ 37, FOLD GIỮ #17 (ledger KHÔNG đổi); libevent lần 37 KHÔNG ĐẾM ĐƯỢC

Live ledger lúc fold (~14:44Z): `/var/lib/hatch/os-intent/ledger.jsonl`, 3.107 B, md5 `ff0cbd72` — **BYTE-IDENTICAL với ledger-now-250.jsonl**; ts **1796433683** (= 2026-12-05T01:21:23Z — KHÔNG ĐỔI so với fold-250; replay #210 chạy xong cũng không đổi ts, như #198/#199/#200/#205/#206/#207/#208/#209), added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #17: so sánh tập added 251 vs 250 = bằng nhau từng gói và cùng thứ tự, removed [] cả hai), sha256 field VẮNG trong JSON. Fold trên bản sao (snapshot → fold, tái tạo từ định dạng `install <added joined by space>\nremove <removed joined by space>\n` của fold-250.out): fold output **byte-identical với fold-250.out** (2.686 B, md5 `6d9c3c49`); re-fold byte-identical (xem `hidden_files/round251-t5/fold-251.out`, `fold-251-2.out` (= fold-idem), `ledger-now-251.jsonl`). Tự kiểm phương pháp: tái tạo fold từ ledger-now-250.jsonl cho đúng md5 `6d9c3c49` — KHỚP. **Ledger SỐNG QUA 2 reboot #210→#211** (md5 không đổi — `/var/lib/hatch` persistent, khác với `/var/log/dpkg.log` bị reset theo boot).

**Ts ledger KHÔNG ĐỔI 1796433683** và **tập added không đổi** — không có trạng thái ledger mới; theo tiền lệ T5-228, **đây KHÔNG phải fold mới — FOLD GIỮ #17**. T5 ghi rõ cả hai số (ts không đổi + tập không đổi) để parent/T10 đối chiếu — không giấu ts sau lưng fold output (fold output không chứa ts nên byte-identical).

**Ghi chú đếm:** T5 đếm theo số lần kiểm (250 = lần 36, **251 = lần 37**); số fold (#17) theo trạng thái ledger; cả hai đều ghi rõ để parent/T10 đối chiếu. **Chuỗi repair toàn cục GIỮ 12** (không có sự kiện repair nào trên #210/#211 — ledger ts không đổi; replay #211 chưa chạy).

## 4b. libevent + quan sát RAM-min (quan sát, KHÔNG phán)

- **libevent-2.1-7 trên #211: KHÔNG ĐẾM ĐƯỢC — lần 37 (số đứng GIỮ 36).** `apt-cache policy libevent-2.1-7` trên #211 trả về **stdout RỖNG** (2 lần độc lập, cùng kết quả, exit 0, stderr rỗng) — gói hoàn toàn chưa biết, **cùng mẫu #208** (T5-250 §4b: stdout RỖNG = không đếm được), khác hẳn #210 (trả về đúng dạng no-candidate — đếm được lần 36). Cell #211 trần lúc đo (~14:44Z): lists **0 entry thật**, cache **0 .deb**, dpkg.log **2 dòng**, không tiến trình apt/dpkg nào đang chạy. Corroboration: `libevent-2.1-7t64` cũng stdout RỖNG; `dpkg-query` = no packages found matching libevent-2.1-7t64 (exit 1). Không thể kết luận "không còn candidate" trên cell chưa từng cập nhật lists — T5 ghi KHÔNG ĐẾM ĐƯỢC, không suy đoán.
- **RAM-min đợt 250 (cửa sổ đầy đủ — quan sát):** minavail #210 = **358.808 kB** (main, @13:29:21Z, bal CEIL-98,01%, load 0,13) / **401.464 kB** (live, @13:29:17Z, bal 97,60%, load 0,14) — **KHÔNG phải kỷ lục** (cao hơn kỷ lục mới 163.380 kB (live, (f)-248) 195.428 kB main / 238.084 kB live; cao hơn cả kỷ lục cũ 180.792 kB). Mẫu sau freeze (main 13:35:21Z avail 834.936 / live 13:35:17Z avail 719.468) đều > min nên min không đổi so với bản frozen của T9-250. Bands RAM<512k: main 7 mẫu, live 6 mẫu (dải chính 13:15–13:34Z quanh đỉnh balloon); <300k: 0/0. Max avail cửa sổ đầy đủ đợt 250: 4.894.780 kB main / live (@11:47:16Z, #210). T5 CHỈ GHI NHẬN, KHÔNG tuyên kỷ lục — T9-251 §2 đồng thuận từng số qua file `*-250full.out` (xem §5).
- **Cache sống qua reboot — số của watcher (T5 không tự đo):** cache #210 = **175 .deb** (watcher-250 init + mọi poll — ổn định); cache #211 = **0 .deb** (T5 đo trực tiếp lúc fold ~14:44Z + T01-251 selfcheck 14:43:14Z). Tương quan đứng vững thêm một điểm: **7 boot cache-sống (#199/#204/#205/#206/#207/#210 + …) đều có replay chạy; 5 boot cache-0 (#196/#201/#202/#208/#211) đều không có replay lúc đo** — #211 là cache-0 thứ 5 (chưa có replay tới boot+68m).

## 5. B2 #60 (250, HOÀN CHỈNH) + live-check #68 (250, HOÀN CHỈNH) — đếm độc lập, KHỚP T9-251

Theo tiền lệ T5-250 §5 (hoàn chỉnh số đợt trước từ log sau freeze): B2 #60 / live-check #68 là số ĐÔNG BANG đợt 250 lúc T9-250 freeze (402 spike / 112 mẫu) — nay hoàn chỉnh từ log sống tới lúc sampler/b2watch dừng (13:35:21Z/12:58:16Z).

### 5a. B2 #60 (đợt 250, cửa sổ đầy đủ [11:35:51Z, 14:35:51Z]) = 402 spike — HOÀN CHỈNH (quan sát được)

- Nguồn: log T9-250 `b2-spikes.log` (live, không phải FROZEN) — **402 spike** (frozen 402 + 0 sau freeze — log live = frozen, 5.628 dòng cả hai). Script đối chiếu: T5 đếm độc lập từ log gốc (read-only, trước khi đọc file out của T9-251) — KHỚP TỪNG SỐ với `t9-251-b2-250full.out`.
- Theo giờ: 11:xx **93**, 12:xx **309**. Theo top comm: chrome **223**, WebKitWebProces **76**, hatch **38**, MainThread **37**, python3 **14**, ffmpeg **9**, find **3**, privsep-test-fu **2**. `ps still top` = 0. Theo boot: **#210 402** (tổng 402 — KHỚP). Spike đầu 11:43:16Z, cuối 12:58:16Z; load1 max (watcher) **13,38** (số của T9-251).
- **Đuôi replay trong B2:** 2 dòng tiến trình `apt-get` pid 17443 (spike #1 11:43:16Z 16,7% + spike #2 11:43:21Z 11,9%) — đuôi cài cuối của replay #210 (§1a); sau 11:43:21Z không còn apt/apt-get/dpkg nào trong toàn bộ log.
- **Caveat (ghi rõ, như #59):** (i) Đầu đợt mù 7m25s (11:35:51–11:43:16Z, b2watch chưa chạy); (ii) không có reboot trong đợt 250 nên không khe nào; (iii) b2watch dừng ghi 12:58:16Z — spike 12:58:16–14:35:51Z (nếu có) không quan sát được (tải < 3,0 suốt ~1h37m cuối: sampler load1 max sau 12:58Z là 2,76 — không spike nào được kỳ vọng trong khoảng đó; b2watch + sampler chết theo reboot #211 13:35:10Z, sau đó không sampler nào trên #211 tới 14:43:14Z); 402 là số spike QUAN SÁT ĐƯỢC, không phải số đã chứng minh đầy đủ.
- **B2 #61 (đợt 251, ĐÔNG BANG): TBD** — T9-251 vừa spawn b2watch 14:43Z trên #211; T5-252/T9-252 hoàn chỉnh từ log T9-251 sau freeze theo tiền lệ.

### 5b. Live-check #68 (đợt 250, cửa sổ đầy đủ) = KHÔNG ĐẠT — HOÀN CHỈNH

- Live 113 mẫu trong cửa sổ đợt 250 (frozen 112 + sau freeze 1, 13:35:17Z); max avail **4.894.780 kB** (#210 @11:47:16Z) = **77,8% GUARD** (6.291.456 kB — KHÔNG ĐỔI so với bản frozen, max nằm trong tập frozen). **0/113 mẫu ≥ GUARD.** **Tổng live = 7.000 + 1 = 7.001** (sau khi hoàn chỉnh #68 — mẫu sau freeze 13:35:17Z nằm trong cửa sổ đợt 250 [11:35:51Z, 14:35:51Z) nên được cộng; tiền lệ #67: frozen 114 + sau-freeze 42 = 156).
- **Đối chiếu T9:** T9-251 `t9-251-live-analyze-250full.out` (n=113, first 11:43:16Z last 13:35:17Z; min 401.464 max 4.894.780 gateA 78/113 ceil 0 guard 0 <512k 6 bal≥6M 13) + `t9-251-analyze-250full.out` (main: n=113 min 358.808 max 4.894.780 gateA 79/113 ceil 0 guard 0 <512k 7 bal≥6M 13) — **KHỚP TỪNG SỐ** (T5 đếm độc lập từ log gốc trước khi đọc file out của T9-251).
- **Caveat:** live 13:35:17–14:35:51Z không quan sát được (sampler chết theo reboot #211; sampler mới T9-251 chỉ chạy từ 14:43:14Z, trên #211 — mẫu sau 14:43:14Z thuộc đợt 251, không thuộc đợt 250) — 113 là số mẫu QUAN SÁT ĐƯỢC trong cửa sổ đợt 250.
- **Birefnet: 0 WOULD-FIRE, tổng FIRE GIỮ 2** (không có `birefnet-trigger.log` trong `autotrigger-live/round250-t9/`; 113/113 mẫu live đợt 250 đều `trigger=watch consec=0` — kiểm trực tiếp).
- **Live-check #69 (đợt 251, ĐÔNG BANG): TBD** — như B2 #61.

## 6. W1 / DECODE — kiểm gate trước mọi lần ghi + 0 VI PHẠM (0 lần kiểm THẤY marker HIỆN)

**W1: 0 CỬA quan sát được bởi T5 trong đợt 251 tính tới lúc đóng cờ. DECODE: 0 CỬA quan sát được bởi T5 tính tới lúc đóng cờ. T5-251 tự báo: 0 vi phạm.** T5-251 KHÔNG tự phán vi phạm thay parent — mọi ứng viên (nếu có) thuộc parent/T10 phán; T5 chỉ ghi đủ mốc giờ để parent phán. Cửa DECODE/W1 đợt 251 (nếu P3-251/T4-251 mở sau khi T5 đóng cờ) thuộc P3-251/T4-251/T10-251 — T5 chỉ ghi mốc marker quan sát được tới lúc đóng cờ.

- **Gate kiểm trước mọi lần ghi — 11 đường** (quy tắc (h)-234 + (i)-230 + bài học F-235-T5-1/F-244-T5-1/F-244-T5-2/F-246-T5-1/F-247-T5-1/F-248-P1-2/F-248-P1-3): `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE` (goal), `repo-1/hidden_files/W1-ACTIVE`, `hidden_files/round251-t4/W1-ACTIVE`, `hidden_files/round251-t01/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` (goal), `repo-1/hidden_files/DECODE-MEASURING`, `hidden_files/round251-t4/DECODE-MEASURING`, `hidden_files/round251-t01/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`, `hidden_files/round251-p3/DECODE-MEASURING` (đường P3 — chủ cửa DECODE). **KHÔNG pipe gate-check qua tail/head với `&&`** (bài học đứng F-248-P1-2/3 — T5 kiểm trực tiếp bằng vòng `for` + `[ -e ]`, không pipe).
- **Dòng thời gian gate đợt này (giờ wall):**
  - 14:40–14:41Z: đọc nguồn (aggregate/GAP/T5-250/T9-250/T56-250/T2-250/T01-250 — chỉ đọc, không ghi); kiểm gate 14:41:12Z: 11 đường VẮNG → tạo thư mục scratch `round251-t5/` (SẠCH).
  - 14:42:40Z: kiểm — VẮNG → viết script pin + chạy (SẠCH — 34/34 PASS). Kiểm lại 14:43:25Z: VẮNG → viết script verify-replay + chạy (SẠCH — 38/38 PASS sau khi sửa 1 check quá chặt, xem dưới). Kiểm lại 14:44:13Z: VẮNG → viết script fold + chạy (SẠCH — 17/17 PASS). Kiểm lại 14:44:33Z: VẮNG → viết script b2-live + chạy (SẠCH — 45/45 PASS sau khi sửa 2 check, xem dưới).
  - 14:48:19Z: kiểm — VẮNG → viết LIMITS này (phần 1). Kiểm lại 14:49:27Z: VẮNG → append LIMITS này (phần 2). Kiểm lại trước khi ghi `.done` + paths (xem mốc ghi cuối file).
- **2 lần sửa check trong lúc chạy (không phải vi phạm gate — đều là sửa kỳ vọng đếm, không phải sửa dữ kiện):** (i) verify-replay: check "không sampler/watcher/driver nào đang chạy" FAIL vì T01-251 vừa spawn watcher-251 (pid 292018, 14:43:14Z) + T9-251 vừa spawn sampler (14:43Z) trong lúc script chạy — sửa check thành "không daemon ĐỢT 250 nào còn chạy + daemon ĐỢT 251 đang chạy" rồi chạy lại sạch (38/38 PASS). (ii) b2-live: check "0 dòng apt" FAIL — 2 dòng apt-get pid 17443 trong spike #1/#2 (đuôi replay #210, §1a/§5a); check "load1 6 mẫu đầu run 3 max 1,21" FAIL — giá trị đúng là 1,40 (§3a đính chính). Cả hai đều sửa kỳ vọng theo dữ kiện log gốc, chạy lại sạch (45/45 PASS).
- **0 lần ghi nào của T5 trong cửa DECODE/W1 đợt này** (không có cửa nào tồn tại trong lúc T5 làm việc). Daemon T9-251/T56-251 append theo cadence (ram-sampler/b2watch/watcher trên #211, từ 14:43:14Z) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5.
- **Không có F-251-T5-x nào.** Không tự phán vi phạm thay parent.

## 7. Nguồn đợt này — aggregate-250 T10 + GAP §177/§178; reboot #30 GIỮA đợt 250; đối chiếu chéo; #211 trần

- **Aggregate-250 ĐỔI trong lúc T5 làm việc — parent đang đóng lại (xem đầu file):** 69.086 B / `727d3ec5` lúc mở (~14:40Z) → **98.104 B / `c99e4373`** lúc ~14:47Z. T5 KHÔNG đọc nội dung mới, KHÔNG trích quyết nào từ đó. **GAP KHÔNG đổi trong lúc T5 làm việc** (1.935.661 B / `73e4daa7`, 3.263 dòng — kiểm md5/size lúc mở và lúc đóng cờ).
- **Reboot #210→#211 lúc 13:35:10Z, GIỮA đợt 250, lần thứ 30** (T01-251 §4 xác nhận số thứ tự; T5 kiểm trực tiếp btime 1796650510 + boot_id `8b9ff158-…` nhiều lần lúc đóng cờ). #210 sống 7.426 s (11:31:24Z → 13:35:10Z); #211 là boot hiện tại, đã sống 3.641 s lúc mở đợt 251. **4 daemon T9-250 (pid 17677–17680) + 2 watcher-250 (pid 19398 T01-250 + 20338 T56-250) ĐÃ CHẾT cùng reboot #211** (T5 kiểm `/proc` trực tiếp; T01-251 kiểm lại watcher 14:41Z — DEAD).
- **#211 — QUAN SÁT (KHÔNG PHÁN VERDICT — thuộc T5-252/T56-251):** cell TRẦN cả đời tính đến lúc đo (lib 0/6, GST 0, dpkg 2 dòng md5 `c48f28f2`, cache 0, lists 0 entry thật, không history.log apt — §1b). T56-251 poll0 FAIL CHƯA DU; T01-251 survey 12/12 (boot #211); watcher-251 STALL-OBSERVED frozen 4.022 s; T9-251 sampler vừa chạy 14:43Z. T5 không phán Replay/POSTBOOT #211, chỉ ghi quan sát để T56-251/T01-251/T9-251 đối chiếu.
- **Đối chiếu chéo:** T9-251 `t9-251-pin210.out` + `t9-251-pin210-full.out` + 3 file `*-250full.out` (T5 đếm độc lập **TRƯỚC khi đọc file .out của T9: pin 34/34 PASS, B2/live 45/45 PASS — KHỚP TỪNG SỐ**, §2e/§5); T01-251 LIMITS (32.121 B / `982b23c0` — #210 sống 7.426 s + reboot lần 30 + #211 survey 12/12 + #211 trần cả đời + watcher-250 DEAD + ENOSPC close-250 never-ran — T5 kiểm lại từng số, khớp; T01-251 §4 ghi rõ ENOSPC close-250 KHÔNG BAO GIỜ CHẠY, đồng thuận §1c); T56-250 LIMITS §1 (watcher-250: dpkg 1.519 md5 `d268172c`, cache 175, lists 37, POSTBOOT #210 PASS đề xuất 4 poll — T5 kiểm lại từng số từ log gốc: 149 dòng watcher + 4 file poll size/md5, §1a); T56-251 poll0 #211 FAIL (T5 đọc trực tiếp file log); T2-250 LIMITS §1/§2 ((m) #208 = 0, #209 = 1 FINAL đề xuất, n 105/122 → 106/123; ENOSPC #208/#209 = UNDETERMINED FINAL đề xuất, chuỗi 110 → 111 → 112; (m) #210 RỖNG + ENOSPC #210 → T2-251); T5-250 LIMITS §2/§3/§4 (pin #208/#209 + E-247 #11 + fold #17 + libevent lần 36 — T5-251 kiểm lại toàn bộ từ log gốc, khớp từng số, trừ 2 đính chính: maxbal #210 98,01%/97,60% không phải 98,04%/97,62% (§2a) + load1 6 mẫu đầu run 3 là 1,06–1,40 không phải 1,06–1,21 (§3a)); T9-250 LIMITS §1/§2/§5/§6 (sampler #210 112 frozen + 1 sau freeze; B2 #60 frozen 402; live #68 frozen 112, tổng 7.000; ENOSPC mid-250 46 + close-250 sẽ không chạy — T5 hoàn chỉnh thành 113 mẫu + tổng 7.001, §5; T9-250 §6 dự báo đúng close-250 không chạy).
- **T9-251 chưa nộp LIMITS lúc T5 đóng cờ** (chỉ có `t9-251-pin210.out`/`-full.out` + 3 file `*-250full.out` + script; verdict pin-cuối/E-247 của T9 trong LIMITS của họ chưa có — parent/T10 đối chiếu khi T9 nộp cờ). P1/P2/P3/P4/T2/T4/T56/T7/T8-251 chưa nộp LIMITS lúc T5 đóng cờ (chỉ T01-251 đã nộp); nếu các luồng mở cửa sau đó thì không liên quan tới các lần ghi của T5.
- **Ghi chú đếm:** T5 đếm pin theo 2 sampler T9-250 (không có sampler thế hệ thứ ba trên #210 — T9-251 chỉ chạy sampler trên #211); UNION n=226 cho #210 (113/sampler — không phải 224 như khung frozen).
- **Nợ chuyển tiếp (không phải của T5):** (m) #210 + ENOSPC #210 FINAL → T2-251; CA #82 (run 3e98bcf4) → T7-251; Replay #211 + pin #211 → T5-252/T9-252 (phán khi #211 chết); POSTBOOT #211 → T56-251; E-247 lần ghìm #11 → T9-251 phán chính, parent quyết (tổng GIỮ 10); pin #209 KĐDK + pin #208 KHÔNG GHIM → parent quyết ở §14.2-250 bản đóng lại (T5 không trích); khung pin #210 (đầy đủ vs frozen) → parent quyết ở §14.2-251; B2 #61 + live-check #69 (đợt 251, ĐÔNG BANG) → T9-252/T5-252 hoàn chỉnh; ENOSPC close-251 14:30Z → T9-252 (driver T9-251 chạy trên #211); cell đóng băng ~11:16:23Z → KHÔNG tái diễn trên #210 (sampler + watcher viết tới sát reboot) — T9-251/host-side theo dõi tiếp trên #211; mẫu 169.860 kB đợt 210 chưa quyết record-or-not — nợ đứng (parent quyết).

## 8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND251_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND251_T5_LIMITS.md.done`, 0 B) + `hidden_files/round251-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round251-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round251-t5/` (`t5-251-pin.py` + `t5-251-pin.out` 34 PASS/0 FAIL, `t5-251-verify-replay.py` + `t5-251-verify-replay.out` 38 PASS/0 FAIL, `t5-251-fold.py` + `t5-251-fold.out` 17 PASS/0 FAIL + `fold-251.out`/`fold-251-2.out` (= fold-idem) + `ledger-now-251.jsonl`, `t5-251-b2-live.py` + `t5-251-b2-live.out` 45 PASS/0 FAIL).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round251-t5/stage-note-251.txt`.
- Kiểm ổn định sau khi ghi: aggregate-250 (bản đóng lại đang viết — KHÔNG dùng làm neo) + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
