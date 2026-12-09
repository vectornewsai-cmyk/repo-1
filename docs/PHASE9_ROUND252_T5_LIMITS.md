# PHASE9_ROUND252_T5_LIMITS.md — Luồng REPLAY/PIN (đợt 252)

Đợt 252 (Editing Core — đợt thứ 60 thực chạy theo hướng mới). Mở đợt: 17:35:51Z 07/12/2026 (00:35:51 +07 08/12). Hạn cứng: 20:35:51Z (03:35:51 +07 08/12). Luồng T5 (replay/pin) nộp cờ lúc **~19:31Z** (trước mốc nộp sớm ~19:35Z; số liệu B2 #62/live #70 đo 19:19:17Z) — mọi lần ghi đều kiểm gate trước (xem §6); gate chặn 1 lần (cửa W1, xem §6) rồi CLEAR mới ghi.

Nguồn quyết: aggregate-251 bản T10 **53.434 B / `3b25d89d`, 206 dòng, §14.2 TRỐNG HOÀN TOÀN** lúc T5 mở đợt (brief + mục log prep kiểm 17:36Z — KHỚP). **CẬP NHẬT NEO 18:43Z: parent ĐÃ ĐÓNG 251 ở main chat — agg-251 sau swap 83.003 B / `2354ae6d`, ĐỢT SẠCH #32, (q) parent-251 = 37; r251 = 12/34/34/30 (P3 MẤT — 11/12 cờ); 111–251 = 1.533/4.715/4.205/3.988; 204–251 = 596/2.787/2.625/2.581; 1–251 = 2.181/10.585/6.971/6.971.** Các quyết (f)-251 liên quan T5 xem §2c/§3/§7. GAP lúc mở: **1.965.980 B / `265f0e9e`** (T5 kiểm trực tiếp trên đĩa lúc mở đợt — tới §178; §179 HOÃN theo quyết T01-252). **T01-252 append §179 lúc ~18:48:29Z** (sau khi parent đóng 251 — trích §14.2-251 bản thật `2354ae6d`); **GAP lúc T5 đóng cờ: 1.996.899 B / `40d90f19`** (tới §179, dòng 3283–3301 — T5 kiểm trực tiếp 19:31Z). Neo đếm (T10-251 §14.1, theo brief): r251 chưa công bố trong brief — T5 không trích neo r251; các chuỗi dùng trong file này lấy từ quyết parent §14.2-250 bản đóng lại (agg `c99e4373`) + LIMITS đợt 251 + đếm độc lập của T5.

**CẢNH BÁO NGUỒN GỐC — §14.2-251 ĐÃ CÓ BẢN PARENT THẬT (lúc 18:43Z, sau khi T5 mở đợt):** parent đóng 251 ở main chat trong lúc T5 làm việc (prep agent soạn nháp §14.2-251; kit làm việc `round251-parent-close/` aa251-* — đó là tài liệu làm việc của prep, KHÔNG phải quyết parent). T5 **KHÔNG đọc nội dung nháp, KHÔNG trích bất kỳ quyết nào từ đó, KHÔNG viết aggregate-251, KHÔNG viết §14.2-251, KHÔNG đụng thư mục round251-parent-close/**. Mọi dữ kiện đợt 251 trong file này chỉ lấy từ aggregate T10-251 §0–§14.1 (bản 53.434 B) + 12 file LIMITS đợt 251 (11 cờ — P3-251 MẤT, không LIMITS/.done/paths) + log T9-251/T56-251/T01-251 trên đĩa + **các quyết (f)-251 parent truyền trực tiếp cho T5 lúc 18:43Z** (ghi nhận nguyên văn, không phán lại — xem §2c/§3/§7).

Boots đợt này: **#211** btime 1796650510 = 13:35:10Z, boot_id `8b9ff158-f8c7-4146-9949-5870c66e1ce2` — **CHẾT 15:36:00Z** (btime boot kế tiếp), **sống 7.250 s** (2h00m50s); **#212** btime 1796657760 = 15:36:00Z, boot_id `a43f3892-2c12-48d8-ae0f-36e2bac5e82c` — **CHẾT 17:34:27Z**, **sống 7.107 s** (1h58m27s); **#213** btime 1796664867 = 17:34:27Z, boot_id `8cdb2242-17ec-47a2-befb-2a4d490ff604` — **boot hiện tại, CÒN SỐNG** (kiểm trực tiếp `/proc/stat` btime + `boot_id` nhiều lần). Reboot #211→#212 **lần 31**, #212→#213 **lần 32**. Vì #211 và #212 ĐÃ CHẾT trước khi mở đợt nên mọi phán quyết về hai boot này giờ FINAL-eligible; #213 còn sống — replay phán được (đã chạy xong), pin CHỈ QUAN SÁT.

**Tóm tắt verdict (parent quyết FINAL ở §14.2-252; riêng replay #211/#212: PHÁN FINAL tại đây theo (f)/(m)-251):** Replay **#211 = KHÔNG CHẠY — PHÁN FINAL** (dpkg 2 dòng đóng băng từ boot+62s suốt boot, 0 apt, 2 postboot poll FAIL libs; §1a). Replay **#212 = FULL — PHÁN FINAL** (dpkg 2 → 1.519 dòng, md5 `350940fe`, cache 175, lists 37, GST 269; REPLAY_DONE boot+9m48s; poll1 PASS; parent (f)-251 xác nhận CHẠY VÀ XONG, bracket (1m26s, 9m08s]; §1b). Replay **#213 = FULL — PHÁN** (dpkg 1.519 dòng md5 `3ceeab64`, đóng băng từ boot+3m38s, cache 177, lists 37, GST 269; watcher-252 REPLAY_DONE; poll0 exit=0 PASS — POSTBOOT #213 FINAL thuộc T56-252; §1c). Pin-cuối **#211 = KHÔNG GHIM — ĐỀ XUẤT** (53 mẫu/sampler: 0 CEIL, mẫu cuối XẢ mạnh, gap 30,66%, tái ghim 301 s ≫ đuôi off40 52/57 s; §2a). Pin-cuối **#212 = KHÔNG GHIM (SÁT NÚT) — ĐỀ XUẤT** (118 mẫu/sampler: 4 mẫu CEIL 17:29:32–17:32:32Z rồi xả, mẫu cuối 97,23%, gap 2,77%, tái ghim 42 s > đuôi off40 35/36 s — chỉ hơn 6/7 s; §2b). Pin-cuối **#210 = KHÔNG GHIM — parent ĐÃ QUYẾT ở (f)-251** (khung log đầy đủ 113 mẫu; §2c). **E-247: KHÔNG CÓ LẦN GHÌM MỚI — parent (f)-251 CHẤP NHẬN; tổng GHÌM GIỮ 11; E-247 VẪN MỞ — NHƯNG ĐÍNH CHÍNH BẰNG CHỨNG: (f)-251 ghi "(0 mẫu CEIL)" là SAI đối với #212 (T5 đếm độc lập 4 mẫu CEIL/sampler — xem §3).** **Fold GIỮ #17** (kiểm lần thứ 38 — §4). **libevent-2.1-7: ĐẾM ĐƯỢC — lần NO-candidate thứ 37** (số đứng 36 → 37; lần đo thứ 38; §4). **B2 #61 (251, HOÀN CHỈNH) = 373 spike; live-check #69 (251, HOÀN CHỈNH) = KHÔNG ĐẠT** (171 mẫu, tổng live 7.172 — §5a; parent (f)-251 ghi số frozen: 359 spike / 88 mẫu / tổng 7.089). **RAM-min đợt 251 (cửa sổ đầy đủ) = 291.948/292.960 kB — KHÔNG phải kỷ lục** (§5b). **B2 #62 + live-check #70 (252, FROZEN LÚC NỘP)** — xem §5c (số liệu tạm thời, T5-253 hoàn chỉnh). **Đối chiếu độc lập với T9-251: 45/45 PASS** (tập frozen — §5d). **T5 tự báo 0 vi phạm DECODE/W1 đợt này** (§6).

## 1. Verdict: REPLAY

### 1a. Replay #211 = KHÔNG CHẠY — PHÁN (boot trần suốt đời boot)

- **Watcher-251 (T01-251, 30 s, 261 dòng, START 14:43:14Z):** 24 poll boot `8b9ff158`, **mọi poll đều dpkg_lines=2, md5=`c48f28f2`, apt=[], apt2=[], dpkg=[], gst_sys=0, cache=0, lists=3** — không đổi từ poll đầu 14:43:14Z tới poll cuối 15:36:13Z (13 s sau btime #212 — lệch đồng hồ watcher, xem §1d). **Không có dòng REPLAY_DONE nào cho #211.** Dòng STALL-OBSERVED duy nhất (14:43:14Z): `boot_age=4084s frozen=4022s dpkg_lines=2 — MONITOR-ONLY: KHONG repair` — dpkg đóng băng từ **13:36:12Z = boot+62s** (init_mtime của watcher).
- **Selfcheck #211 (T01-251, 14:43:14Z):** `2 /var/log/dpkg.log`, md5 `c48f28f2`, **0/6 lib** (MISS cả 6: libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1), GST 0, `gst-plugin-scanner MISSING`.
- **T56 postboot polls #211:** poll0 và poll1 đều **1.146 B, md5 `0a5b4ef7`, FAIL libs**, meta exit=1 cả hai. Boot trần hoàn toàn.
- **B2 #61:** **0 dòng apt/apt-get/dpkg nào trên #211** (54 dòng apt đều thuộc #212, 15:37:34–15:45:06Z — §5a). Không tiến trình apt nào từng chạy trên #211.
- **Kết luận:** replay #211 KHÔNG CHẠY — **PHÁN FINAL** (theo (f)/(m)-251: parent giao T5-252 phán FINAL; đếm độc lập khớp "gần như chắc chắn KHÔNG CHẠY"). Chuỗi FULL sau đợt 250 (FULL 0 → 1 nhờ #210) — #211 không chạy nên chuỗi FULL về lại **0** (T2-252/T10-252 xác nhận chuỗi; T5 chỉ ghi nhận: #210 FULL, #211 KHÔNG CHẠY).

### 1b. Replay #212 = FULL — PHÁN (chạy và xong boot+9m48s)

- **Watcher-251:** 227 poll boot `a43f3892`. Poll đầu 15:38:16Z đã `dpkg_lines=225 md5=8d832938 apt=[3794] cache=26 lists=37 gst_sys=3` — replay đang chạy. Tăng trưởng liên tục: 292 → 415 → 521 → 621 → 720 → 1.097 → 1.204 → 1.256 → 1.320 → 1.373 → 1.412 → 1.464 → 1.499 (15:44:47Z) → **1.519 md5 `350940fe` lần đầu 15:45:17Z** (apt=[] từ đây). **213/227 poll ở 1.519** (213 poll + 1 dòng REPLAY_DONE = 214 lần xuất hiện `dpkg_lines=1519`). Ổn định 1.519/`350940fe`/cache=175/lists=37/gst_sys=269 tới poll cuối 17:35:03Z (vẫn boot `a43f3892`, 36 s sau btime #213 — lệch đồng hồ, xem §1d).
- **REPLAY_DONE 15:45:48Z = boot+9m48s:** `REPLAY_DONE boot=a43f3892 dpkg_lines=1519 gst_sys=269 cache=175 lists=37 — chay postboot check-only (poll0)` (1 dòng duy nhất trong log).
- **Bracket (độc lập từ watcher):** bắt đầu trong **(15:36:13Z, 15:38:16Z] = (boot+13s, boot+2m16s]** (poll #211 cuối → poll #212 đầu đã chạy); xong trong **(15:44:47Z, 15:45:17Z] = (boot+8m47s, boot+9m17s]**; REPLAY_DONE tuyên bố boot+9m48s. **Bracket brief (boot+1m26s, boot+9m08s] = (15:37:26Z, 15:45:08Z] nằm trong bracket watcher — NHẤT QUÁN** (brief lấy từ timestamp dòng dpkg.log mà T56-251 đọc trước khi log mất theo reboot; T5 không đọc được dpkg.log #212 nữa nên không xác minh độc lập hai mốc hẹp đó, chỉ xác minh chúng nằm trong bracket của mình).
- **Selfcheck #212 (T01-251):** 15:37:54Z (boot+1m54s) dpkg.log đã **73 dòng md5 `c72b2134`**, cache 14 — replay đang chạy; 15:38:16Z **225 dòng md5 `8d832938`**, apt pid 3794; 0/6 lib lúc boot+1m54s (replay mới bắt đầu); GST 0 → 3 .so.
- **T56 postboot polls #212:** poll0 **1.146 B, md5 `5b0f9eff`, FAIL libs** (meta exit=1 — chạy trước khi replay xong); poll1 **816 B, md5 `c757fb93`, PASS libs** (meta exit=0 — chạy sau REPLAY_DONE). POSTBOOT #212 FINAL thuộc parent §14.2-251 (T56-252/T2-252 phối hợp legs).
- **B2 #61:** 54 dòng tiến trình apt/apt-get/dpkg, **tất cả trên #212, 15:37:34–15:45:06Z** (apt-get 52, dpkg 2; pid 2632…12568 — con của replay; pid 3794 trùng watcher) — khớp cửa sổ replay.
- **Kết luận:** replay #212 FULL — **PHÁN FINAL** (parent (f)-251 xác nhận: replay CHẠY VÀ XONG, bracket (1m26s, 9m08s], dpkg 1.519 dòng md5 `350940fe` — đếm độc lập của T5 khớp từng số, bracket hẹp nằm trong bracket watcher của T5). Chuỗi FULL: #210 FULL → #211 KHÔNG CHẠY (đứt) → #212 FULL — **chuỗi FULL = 1 sau #212** (đếm lại từ #211; T10-252 xác nhận).

### 1c. Replay #213 = FULL — PHÁN (chạy và xong boot+3m38s; POSTBOOT FINAL thuộc T56-252)

- **dpkg.log hiện tại (#213, đo trực tiếp nhiều lần):** **1.519 dòng, md5 `3ceeab64`**, 2 dòng đầu `startup packages configure` 17:35:32Z, dòng cuối 17:39:05Z (`status installed libc-bin`), có `libwebkitgtk-6.0-4`. **Đóng băng từ 17:39:05Z = boot+3m38s** (mtime watcher-252 xác nhận). Không còn tiến trình apt/dpkg nào (`ps` trống).
- **Cache/lists:** cache **177 .deb**; lists **37 mục theo cách đếm watcher** (`ls /var/lib/apt/lists/ | wc -l` — gồm lock/partial/auxfiles; 34 mục thực + 3 mục hệ thống — T5 đối chiếu trực tiếp, không lệch với watcher).
- **Watcher-252 (T01-252, START 17:41:52Z):** init_lines=1519, init_md5=`3ceeab64`, init_mtime=17:39:05Z, cache=177, lists=37, gst_sys=269. **REPLAY_DONE 17:41:52Z** (boot `8cdb2242`, dpkg 1.519, gst 269, cache 177, lists 37) + `postboot poll0 exit=0 (hoan tat 17:41:54Z)`. Dòng OBSERVE-ONLY ghi rõ đây là QUAN SÁT, KHÔNG PHẢI CỜ POSTBOOT #213 (thuộc T56-252).
- **T56 poll0-213:** **816 B, md5 `d977efd9`, meta exit=0** — PASS libs (đủ libevent/libEGL/libavif/libdw/libevdev), PASS GST (đủ isomp4 + libav), PASS apt (đủ 13 package WebKit/GST), **KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit**. T01 selfcheck #213 (17:40:58Z): 6/6 lib HAVE, GST 269, dpkg 1.519 dòng.
- **Kết luận:** replay #213 FULL (chạy và xong trước khi watcher-252 khởi động; xong sớm nhất trong 3 boot gần đây: boot+3m38s so với #212 boot+9m48s, #210 boot+11m56s). POSTBOOT #213 FINAL (poll1/poll2 byte-identical) thuộc T56-252 — T5 không phán. Pin #213 CHỈ QUAN SÁT (boot còn sống): tới lúc nộp, 0 mẫu CEIL cả hai sampler (xem §5c).

### 1d. Lệch đồng hồ watcher (ghi nhận, không ảnh hưởng verdict)

- Watcher-251 poll cuối vẫn thấy boot #211 lúc 15:36:13Z (3 s sau btime #212 15:36:00Z) và boot #212 lúc 17:35:03Z (36 s sau btime #213 17:34:27Z). Mẫu sampler #212 cuối 17:34:32Z (main) / 17:34:31Z (live) cũng sau btime #213 5/4 s. Mẫu sampler #210 đợt 250 cũng sau btime #211 11 s. Đây là lệch đồng hồ hệ thống đã biết (tiền lệ đợt 250: watcher poll cuối #210 lúc 13:35:41Z, 31 s sau btime #211). T5 dùng quy ước đuôi off33/off40 cho pin (§2) và bracket cho replay (§1b) để trung hòa lệch này; không có verdict nào đổi nếu dùng btime thô.

## 2. Verdict: PIN-CUỐI

CEIL = 6.443.824 (tiền lệ #209). Đuôi (tail) tính từ mẫu cuối tới btime boot kế tiếp, cộng off33/off40 theo quy ước (lệch đồng hồ + chu kỳ sampler 60 s). Tái ghim tối đa = gap / (max_rise_per_min / 60); tái ghim theo cặp cuối = gap / (last_pair_rise / 60). BURST_MAX = 9.200 kB/s (#173).

### 2a. Pin-cuối #211 = KHÔNG GHIM — ĐỀ XUẤT (rõ ràng, cả hai sampler giống hệt)

- Hồ sơ đầy đủ: **53 mẫu/sampler** (main 14:43:42–15:35:48Z; live 14:43:43–15:35:43Z); tập frozen = tập đầy đủ (boot chết trước freeze 16:11:38Z — T9-251 frozen khớp từng số, §5d).
- **0 mẫu CEIL** cả hai sampler; maxbal 5.345.268 (82,95% CEIL); bal ≥ 6M = 0 mẫu.
- Mẫu cuối: bal **4.468.052 (69,34%)**, avail 1.295.472 (main) / 1.368.856 (live), load1 2,45/2,40 — **gap 1.975.772 (30,66%)**.
- **Cặp cuối XẢ mạnh: −526.032** cả hai sampler (từ 4.994.084 → 4.468.052).
- Đuôi: naive 12 s (main) / 17 s (live); off33 45/50 s; off40 **52/57 s**.
- Tái ghim theo max_rise (393.216/phút): **301 s** — gấp **5,80× (main) / 5,29× (live)** đuôi off40. Tái ghim theo cặp cuối: vô cực (cặp cuối âm). Burst cần: 37.995,6/34.662,7 kB/s = **4,13×/3,77× BURST_MAX** — không thể.
- RAM-min #211: main 483.100 kB @15:13:46Z (bal 4.929.660, load1 3,99); live 376.636 kB @15:13:43Z (bal 5.126.268, load1 3,99). lt512k = 1 mẫu/sampler; lt300k = 0.
- **Kết luận:** pin-cuối #211 KHÔNG GHIM — rõ ràng mọi chiều (gap lớn, xả mạnh, tái ghim gấp ~6× đuôi). Parent quyết FINAL ở §14.2-252.

### 2b. Pin-cuối #212 = KHÔNG GHIM (SÁT NÚT) — ĐỀ XUẤT (parent quyết FINAL; biên mỏng nhất từ trước tới nay)

- Hồ sơ đầy đủ: **118 mẫu/sampler** (main 15:37:29–17:34:32Z; live 15:37:29–17:34:31Z); tập frozen chỉ 35 mẫu (tới 16:11:30Z) — 83 mẫu sau freeze, gồm toàn bộ run CEIL (xem dưới).
- **4 mẫu CEIL liên tiếp cả hai sampler:** main 17:29:32–17:32:32Z, live 17:29:30–17:32:30Z (load1 0,40/0,21/0,64/0,90 — tải thấp; 0 spike trong run — §3). Maxbal = CEIL (100%).
- Sau run: **xả −261.144** về 6.181.680 lúc 17:33:32Z, rồi **lên +83.460** về mẫu cuối.
- Mẫu cuối: bal **6.265.140 (97,23%)**, avail 390.488 (main) / 403.168 (live), load1 0,26/0,29 — **gap 178.684 (2,77%)**.
- Đuôi: naive −5 s (main) / −4 s (live) — mẫu cuối sau btime #213 do lệch đồng hồ (§1d); off33 28/29 s; off40 **35/36 s**.
- Tái ghim theo max_rise (252.788/phút): **42 s** — vẫn **hơn đuôi off40 35/36 s (tỉ lệ 1,21×/1,18×)** và hơn đuôi off33 28/29 s (1,51×/1,46×). Tái ghim theo cặp cuối (+83.460/phút): **128 s** ≫ đuôi. Burst cần: 5.105,3/4.963,4 kB/s = 0,55×/0,54× BURST_MAX — burst thì đủ sức, nhưng **thời gian thì không**: ngay cả leo với tốc độ nhanh nhất từng thấy trong boot, balloon cũng cần 42 s trong khi chỉ còn tối đa 35/36 s.
- RAM-min #212: main 291.948 kB @17:29:32Z (đúng mẫu CEIL đầu, load1 0,40); live 292.960 kB @17:32:30Z (mẫu CEIL cuối, load1 0,98). bal ≥ 6M = 26 mẫu/sampler; lt512k = 21 (main) / 21 (live); lt300k = 2 (main) / 1 (live) — cả hai đều trong run CEIL.
- **Kết luận:** pin-cuối #212 KHÔNG GHIM — nhưng SÁT NÚT: balloon ĐÃ ở CEIL 2 phút trước khi chết, xả rồi leo lại, chỉ thiếu 6/7 s so với đuôi dài nhất. Đây là biên mỏng nhất T5 từng đo (so #210: tái ghim 129/98 s vs đuôi 29/33 s, tỉ lệ ~3–4×; #211: ~6×). Nếu parent dùng đuôi dài hơn off40 (ví dụ off60: đuôi 55/56 s > 42 s) thì verdict sẽ đổi — T5 ghi rõ để parent quyết: **với quy ước off33/off40 đứng, verdict là KHÔNG GHIM**. Parent quyết FINAL ở §14.2-252.

### 2c. Pin-cuối #210 — ĐÃ QUYẾT Ở (f)-251 (ghi nhận, không phán lại)

- Parent (f)-251 **QUYẾT NGAY: pin #210 = KHÔNG GHIM, khung log đầy đủ 113 mẫu** (khung frozen 112 mẫu cho KĐDK chỉ là nhạy cảm, không phải verdict chính — parent CHẤP NHẬN đề xuất T5-251). T5-252 ghi nhận, không phán lại, không cộng vào chuỗi pin.
- Các quyết (f)-251 khác liên quan: **Replay #210 = FULL — parent CHẤP NHẬN (chuỗi FULL 0 → 1)**; **(m) FINAL #210 = 0** (0 sự kiện requeue/reattach trong cửa sổ đầy đủ; 8 sự kiện `dispatched` đều thuộc các run khác — bài học: đếm (m) phải lọc theo loại sự kiện + run); **(m) FINAL #211 = 1 — parent PHÁN NGAY** (triple eids 13965/13966/13967 @13:36:05,548304/.712674/.813591Z, legs 55,548/55,713/55,814 ms LÀM TRÒN; boot #211 ĐÃ CHẾT nên FINAL-eligible ngay); n (m) 106/123 → **107/124**; **ENOSPC #210 = UNDETERMINED** (chuỗi 112 → 113); **POSTBOOT #211 = FAIL, #212 = PASS** (cả hai FINAL); **Marker 139 → 141** (+#211, +#212); **CA #83 KHÔNG TÍNH** (run 141d2dde, cf 10 s); **F-218 35 → 36**; (c2) GIỮ 11.

## 3. E-247 — KHÔNG CÓ LẦN GHÌM MỚI (tổng GHÌM GIỮ 11; E-247 VẪN MỞ) — ĐÍNH CHÍNH BẰNG CHỨNG "(0 mẫu CEIL)" CỦA (f)-251

**ĐÍNH CHÍNH (T5-252, đếm độc lập 2 lần — grep trực tiếp + script `t5-252-pin.py`/`t5-252-b2-live.py`, 18:45Z): thông điệp (f)-251 ghi "KHÔNG có lần ghìm mới trên #210/#211/#212 (0 mẫu CEIL)" — phần "(0 mẫu CEIL)" là SAI đối với #212 trong cửa sổ ĐẦY ĐỦ.** Có **4 mẫu CEIL/sampler trên #212, liên tiếp**: main dòng 166–169 `ram-sampler.log` (17:29:32Z, 17:30:32Z, 17:31:32Z, 17:32:32Z; boot `a43f3892-...`, avail 291.948/348.356/387.928/297.556, load1 0,40/0,21/0,64/0,90); live dòng 166–169 `autotrigger-live/round251-t9/ram-sampler.log` (17:29:30Z–17:32:30Z; avail 305.148/353.048/348.000/292.960, load1 0,43/0,22/0,61/0,98). File md5 lúc kiểm lại: main `1f0539bf`, live `002300b8` (171 dòng mỗi file — không đổi từ lúc T5 đếm). **Tập FROZEN có 0 mẫu CEIL cả hai sampler** (khớp T9-251 frozen: "CEIL RUNS: (none)") — (f)-251 có lẽ chỉ nhìn tập frozen (run CEIL 17:29Z+ xảy ra SAU freeze 16:11:38Z). **QUYẾT "không có lần ghìm mới, tổng GIỮ 11" VẪN ĐÚNG** (xem dưới — run 4 không đạt mẫu ghìm) — chỉ bằng chứng "(0 mẫu CEIL)" cần đính chính thành **"4 mẫu CEIL trên #212 (không đủ mẫu ghìm)"**. #210: 0 mẫu CEIL trong 226 mẫu (T5-251) — ĐÚNG. #211: 0 mẫu CEIL trong 106 mẫu — ĐÚNG.

- **#211:** 0 mẫu CEIL cả hai sampler (53 mẫu/sampler). Không ghìm.
- **#212:** **1 run 4 mẫu CEIL liên tiếp cả hai sampler** (main 17:29:32–17:32:32Z; live 17:29:30–17:32:30Z). Load1 trong run: 0,40/0,21/0,64/0,90 (main) — **tải thấp**; **0 spike** trong cửa sổ run (B2 dừng spike từ 17:02:37Z). Avail trong run: 291.948–387.928 kB (main).
- **Vì sao run 4 này KHÔNG tính là ghìm:** tiền lệ #209 (T5-251 đếm độc lập, parent chấp nhận ở (f)-250): #209 có các run CEIL [4, 2, 11, 1] trên cả hai sampler — **chỉ run 11 mẫu (10:55:22–11:05:23Z, load1 1,06–1,40 trong 6 mẫu đầu, 10 spike trong run — "ghìm chịu được tải") được tính là ghìm #11**; run 4 mẫu của #209 KHÔNG tính. Run 4 trên #212 còn yếu hơn: chỉ 4 mẫu, tải thấp (load1 < 1,0), 0 spike — balloon dính CEIL lúc hệ thống gần như idle, không phải "ghìm chịu được tải". **Tổng ghìm GIỮ 11. E-247 VẪN MỞ — T5 không tự đóng.**
- **#210:** 0 mẫu CEIL trong 226 mẫu (T5-251). **#208:** 0 mẫu CEIL trong 156 mẫu (T5-251).
- Theo dõi tiếp trên #213: tới lúc nộp, 0 mẫu CEIL cả hai sampler (§5c).

## 4. Fold + libevent-2.1-7

- **Fold GIỮ #17 (kiểm lần thứ 38):** ledger `/var/lib/hatch/os-intent/ledger.jsonl` byte-identical với ledger-now-251 (3.107 B, md5 `ff0cbd72`; ts 1796433683; added 173 gói, removed []; có `libevent-2.1-7t64`). Fold tái tạo từ ledger: 2.686 B, md5 **`6d9c3c49`** — byte-identical với fold-251; re-fold idem. (`t5-252-fold.py` + `.out` 10 PASS/0 FAIL; `fold-252.out`/`fold-252-2.out`; `ledger-now-252.jsonl`.)
- **libevent-2.1-7: ĐẾM ĐƯỢC — lần NO-candidate thứ 37 (số đứng 36 → 37); lần đo thứ 38.** Đo trên boot #213 ĐÃ REPLAY XONG (khác đợt 251 đo trên #211 trần): `apt-cache policy libevent-2.1-7` → `Installed: (none), Candidate: (none)` — **2 lần độc lập giống hệt**. `apt-cache policy libevent-2.1-7t64` → Installed = Candidate = **2.1.12-stable-9ubuntu2.3** (500 noble-updates/noble-security); `dpkg-query -W libevent-2.1-7t64` → đã cài 2.1.12-stable-9ubuntu2.3. Giải thích đứng: tên cũ `libevent-2.1-7` không còn candidate vì gói đã đổi tên thành `libevent-2.1-7t64` (tiền lệ T5-250). Lịch sử: lần NO-candidate thứ 33 (đợt 245, trên #205) → 36 (đợt 250) → lần đo 37 KHÔNG ĐẾM ĐƯỢC (đợt 251, stdout RỖNG trên #211 trần) → **37 (đợt 252, lần đo thứ 38)**.

## 5. B2 / live-check / RAM-min / đối chiếu T9

### 5a. B2 #61 (đợt 251, HOÀN CHỈNH) = 373 spike — ĐÍNH CHÍNH số frozen 359

- Log T9-251 `b2-spikes.log`: 5.222 dòng, **373 khối spike** (tập frozen 359 khối — 359 là số LÚC FREEZE 16:11:38Z, không phải số đầy đủ; parent (f)-251 ghi **B2 #61 (251, frozen) = 359** — đúng cho tập frozen; số đầy đủ 373 là phần T5-252 hoàn chỉnh sau freeze). **14 spike sau freeze** (16:12:07–17:02:37Z; giờ 16: 12, giờ 17: 2). Log ổn định (mtime 17:02:37Z, không đổi sau 20 s kiểm tra; không còn tiến trình b2watch-251 nào sống).
- Theo giờ: **14: 160, 15: 199, 16: 12, 17: 2**. Theo boot: **#211 (`8b9ff158`): 292; #212 (`a43f3892`): 81** (frozen: 292/67 — 14 spike sau freeze đều thuộc #212).
- Top comm: **chrome 203, MainThread 49, hatch 29, apt-get 21, python3 20, find 17, ffmpeg 16, WebKitWebProces 9, dpkg-preconfigu 3, grep 2, esbuild 2, ffprobe 1, dpkg 1** (tổng 373; 12/12 khối có topcomm; `ps still top` = 0).
- Spike đầu 14:43:42Z, cuối **17:02:37Z** (không spike nào sau 17:02:37Z dù sampler chạy tới 17:34:32Z — load1 đuôi #212 thấp).
- **Dòng apt: 54 dòng, TẤT CẢ trên #212, 15:37:34–15:45:06Z** (apt-get 52, dpkg 2; pid 2632…12568) — khớp cửa sổ replay #212 (§1b); **0 dòng apt trên #211** — bằng chứng độc lập thứ tư cho replay #211 KHÔNG CHẠY (§1a).

### 5b. Live-check #69 (đợt 251, HOÀN CHỈNH) = KHÔNG ĐẠT; RAM-min 251 đầy đủ

- Live sampler T9-251: **171 mẫu** (#211: 53; #212: 118; frozen: 88) — first 14:43:43Z, last 17:34:31Z; trigger **all `watch`**; birefnet trigger log không tồn tại (như đợt 250). Parent (f)-251 ghi **live-check #69 (251, frozen) = KHÔNG ĐẠT (88 mẫu; tổng live = 7.001 + 88 = 7.089)** — đúng cho tập frozen; số đầy đủ: 171 mẫu, **tổng live = 7.172**.
- **Max avail = 4.928.112 kB @14:55:43Z = 78,3% GUARD (6.291.456)**; **0 lần chạm GUARD** → **KHÔNG ĐẠT** (cùng tiêu chí đợt 250: max 4.894.780, 0 lần chạm). **Tổng live tích lũy = 7.172** (7.001 sau 250 + 171).
- **RAM-min đợt 251 (cửa sổ đầy đủ): main 291.948 kB @17:29:32Z (#212, mẫu CEIL đầu, bal 6.443.824, load1 0,40); live 292.960 kB @17:32:30Z (#212, mẫu CEIL cuối, bal 6.443.824, load1 0,98). KHÔNG phải kỷ lục** (kỷ lục GIỮ 163.380 kB, live, #144 — 291.948 > 163.380). Main max avail 4.961.828 kB. (Số frozen T9-251: 483.100/376.636 kB — đã được thay bằng số đầy đủ này.)
- Nợ đứng: **mẫu 169.860 kB đợt 210 (live, #144)** — parent quyết record-or-not (chưa quyết tới lúc T5 nộp). **Đính chính theo (f)-251: RAM-min cửa sổ đầy đủ đợt 250 = 358.808/401.464 kB @13:29:21Z/17Z, #210** — timestamp "@10:56:22Z, #209" trong agg §12 là của đợt 249, không phải 250.

### 5c. B2 #62 + live-check #70 (đợt 252, FROZEN LÚC NỘP 19:19:17Z) — T5-253 hoàn chỉnh sau

- **B2 #62: 445 khối spike** (log T9-252 `b2-spikes.log` 6.230 dòng; 17:40:49–19:19:01Z; giờ 17: 166, 18: 228, 19: 51; tất cả boot `8cdb2242` #213; 445/445 khối có topcomm). Top comm: **chrome 191, MainThread 71, hatch 69, python3 40, find 34, ffmpeg 18, WebKitWebProces 11, privsep-test-fu 6, ffprobe 1, esbuild 1, grep 1, dpkg-query 1 (@18:44:47Z), npm 1 (@19:01:20Z)** (tổng 445 ✓). **Apt proc lines = 0** — không apt nào sau replay #213 xong 17:39:05Z (trước khi T9-252 khởi động 17:40:41Z).
- **Live-check #70: 99 mẫu** (17:40:41–19:18:42Z; trigger all `watch`); **max avail 6.316.568 kB @18:05:41Z = 100,4% GUARD — 1 lần chạm GUARD → ĐẠT (frozen lúc nộp)** (tiêu chí: chạm GUARD ≥ 1 lần; #68/#69: 0 lần → KHÔNG ĐẠT; T5-253 xác nhận lại trên cửa sổ đầy đủ). **Tổng live tích lũy = 7.271** (7.172 sau 251 + 99). 0 mẫu CEIL.
- Main #213 (tạm thời): 99 mẫu (17:40:40–19:18:52Z); max avail 6.184.772 kB (98,3% GUARD); 0 mẫu CEIL; mẫu cuối bal 5.083.512 (78,89%), avail 1.146.016, load1 3,63.
- **RAM-min 252 (tạm thời — T5-253 hoàn chỉnh): main 563.872 kB @18:35:48Z (bal 4.425.584, load1 4,75); live 725.512 kB @19:00:41Z (bal 4.316.520, load1 3,15). Không phải kỷ lục** (kỷ lục GIỮ 163.380 kB).
- **Pin #213: CHỈ QUAN SÁT** (boot còn sống lúc nộp, 99 mẫu/sampler, 0 mẫu CEIL) — KHÔNG PHÁN; T5-253 phán khi boot chết.
- Driver-252 (cho T2-252): open (nhãn nhầm `open-251` — thực chất open-252, T9-252 đã ghi CORRECTION) 17:40:41Z **enospc=4, headroom=0**; **mid-252 19:10:09Z enospc=81, headroom=0**; close-252 chưa chạy lúc T5 nộp.

### 5d. Đối chiếu độc lập với T9-251 — 45/45 PASS (tập frozen)

- T5 đếm độc lập TRƯỚC khi đọc file `.out` của T9 (mẫu đợt 251: pin 34/34, B2/live 45/45 khớp từng số), rồi đối chiếu với `t9-251-analyze-251frozen.out` + `t9-251-live-analyze-251frozen.out` + `t9-251-b2-251frozen.out` bằng script riêng `t5-252-xcheck-t9.py` → **45/45 PASS, 0 FAIL**.
- Khớp từng số, gồm: frozen main/live 88 mẫu, first/last, #211 n=53 min 483.100/376.636 max 4.961.828/4.928.112 ceil 0 lt512k 1, #212 frozen n=35 min 582.552/558.044 max 2.252.828/2.287.008 ceil 0, bal min/max #211 776.460/5.345.268, load1max #211 10,82, min row 15:13:46Z/15:13:43Z, max row 14:55:45Z/14:55:43Z, gap reboot 101 s (15:35:48→15:37:29Z), B2 frozen 359 khối (giờ 14:160/15:199; top 12 comm; boot 292/67; first 14:43:42Z last 15:53:47Z; ps still top 0).
- Lưu ý phương pháp: T9 đếm B2 frozen = 359 là ĐÚNG cho tập frozen; số đầy đủ 373 (§5a) là phần T5 hoàn chỉnh sau freeze — không mâu thuẫn.

## 6. Gate + vi phạm

- **0 vi phạm DECODE/W1 đợt này.** Gate kiểm 2 lần (cách 5 s) trước MỖI lần ghi (script `t5-252-gate.sh`, theo mẫu T10-251 — kiểm `W1-ACTIVE` tại repo-1 + hidden_files + round252-t4, và `DECODE-MEASURING` tại round252-t4 + hidden_files + repo-1): pre-replay PASS 17:42:56Z, draft-limits PASS 17:52:46Z, update-neo-251 PASS 18:46:12Z, pre-submit lần 1 **FAIL 19:20:02Z (W1-ACTIVE HIỆN cả 3 vị trí — cửa W1 mở 19:16:43Z; T5 KHÔNG ghi, chờ tới 19:30:08Z marker hết)**, pre-submit lần 2 PASS 19:30:19Z. Không lần kiểm PASS nào THẤY marker HIỆN; 1 lần FAIL đã chặn đúng 1 lần ghi (không vi phạm nào xảy ra).
- **Cửa DECODE đợt 252 (ghi nhận):** một cửa DECODE-MEASURING mở 17:55:30Z (lý do parent HOÃN swap §14.2-251 một lần); hook báo marker hết 18:37:43Z; parent gate-check lại toàn bộ marker rồi swap. **Mọi lần ghi của T5 đều ngoài cửa này** (scripts/.out/DRAFT tới ~17:54Z — trước khi cửa mở; cập nhật neo 18:46Z — sau khi cửa đóng; T5 kiểm lại bằng `find` 18:45Z: không còn marker nào ở maxdepth 2). Không lần ghi nào của T5 rơi vào cửa DECODE.
- Không push, không release/tag, không code giả. Chỉ stage text (LIMITS + .done).

## 7. Nợ chuyển tiếp (cho T2-252 / T56-252 / T5-253 / parent) — CẬP NHẬT SAU (f)-251

- **(m) FINAL #211 = 1 — ĐÃ QUYẾT Ở (f)-251** (parent phán ngay; n 106/123 → 107/124). T2-252 KHÔNG cần final hoá nữa.
- **ENOSPC #211 → T2-252 (chưa quyết).** Dữ kiện driver-251 (`round251-t9/driver.out`): `open-251 14:43:43Z enospc=60` (trên #211); `relaunch-251 15:37:31Z enospc=0`; `mid-251 16:10:13Z enospc=4`; `close-251 17:30:15Z enospc=4` (trên #212); `driver done 17:30:15Z`. Headroom: open 0, relaunch 30.000, mid 11, close 20 (cap 30.000, ceiling 63.737).
- **CA #83 — ĐÃ QUYẾT Ở (f)-251: KHÔNG TÍNH** (run 141d2dde, cf 10 s); F-218 35 → 36; (c2) GIỮ 11.
- **POSTBOOT #211/#212 FINAL — ĐÃ QUYẾT Ở (f)-251: #211 = FAIL, #212 = PASS.**
- **Pin #210 FINAL — ĐÃ QUYẾT Ở (f)-251: KHÔNG GHIM** (khung đầy đủ 113 mẫu).
- **POSTBOOT #213 FINAL (poll1/poll2) → T56-252 / parent §14.2-252.**
- **B2 #62 + live-check #70 (252, hoàn chỉnh) + pin #213 FINAL → T5-253** (boot #213 còn sống lúc T5 nộp).
- **GAP §179 — ĐÃ APPEND bởi T01-252 lúc ~18:48:29Z** (sau khi parent đóng 251; trích §14.2-251 bản thật `2354ae6d`; dòng 3283–3301; GAP 1.996.899 B / `40d90f19`). T01-253 không cần làm lại.
- **P3-251 MẤT** (không LIMITS/.done/paths) — đợt 251 đóng với 11/12 cờ; T10-252 ghi nhận.
- **Mẫu 169.860 kB đợt 210 (live, #144)** — parent quyết record-or-not (nợ đứng).

## 8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND252_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND252_T5_LIMITS.md.done`, 0 B) + `hidden_files/round252-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round252-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round252-t5/` (`t5-252-verify-replay.py` + `t5-252-verify-replay.out` 79 PASS/0 FAIL, `t5-252-pin.py` + `t5-252-pin.out` 24 PASS/0 FAIL, `t5-252-b2-live.py` + `t5-252-b2-live.out` 40 PASS/0 FAIL, `t5-252-b2-live-252.py` + `t5-252-b2-live-252.out` (thống kê 19:19:17Z, 0 check), `t5-252-fold.py` + `t5-252-fold.out` 10 PASS/0 FAIL + `fold-252.out`/`fold-252-2.out` (= fold-idem) + `ledger-now-252.jsonl`, `t5-252-xcheck-t9.py` + `t5-252-xcheck-t9.out` 45 PASS/0 FAIL, `t5-252-gate.sh`, `DRAFT-LIMITS.md`).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round252-t5/stage-note-252.txt`.
- Kiểm ổn định sau khi ghi: aggregate-251 (parent đang đóng lại — KHÔNG dùng làm neo) + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
