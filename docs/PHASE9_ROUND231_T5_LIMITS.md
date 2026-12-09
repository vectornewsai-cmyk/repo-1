# PHASE9_ROUND231_T5_LIMITS.md — Luồng REPLAY/FOLD (đợt 231)

**Luồng:** T5-231 (lần 1 — viết LIMITS; không redo).
**Đợt:** 231 = đợt thứ 41 theo hướng mới, Editing Core — Audio Mixer. Mở lượt cron 12:35 +07 04/12/2026 (run 263).
**Boot:** mở trên #179 (btime 1796361145 = 05:12:25Z 04/12/2026, boot_id `2da672dd-…`); **reboot #178→#179 lúc 05:12:25Z TRONG LÚC T10-230 đóng sổ** (#178 sống 11.872 s); boot #178 ĐÃ CHẾT lúc T5 làm việc — log #178 nay đóng băng: replay #178 nay đủ dữ kiện để chốt, còn pin-cuối #178 thì KHÔNG XÁC ĐỊNH ĐƯỢC (đuôi mù 1.376 s — tiền đề "nay xác định được" trong brief KHÔNG đứng, xem §3.4).
**Nguồn quyết (parent, §14.2-230 — TRỐNG):** parent CHƯA viết quyết đợt 230 lúc T5 làm việc (aggregate-230 51.546 B / `55da3b3e`, §14.2 chỉ có "TRỐNG — chờ parent", kiểm lúc mở ~05:50Z và kiểm lại sau verify 05:57Z — không đổi). **Dùng §12/§13 của T10-230 làm bàn giao, GHI RÕ nguồn là §14.1/T10 chứ KHÔNG phải quyết parent.** Mọi verdict dưới đây là SƠ BỘ — chính thức thuộc parent lúc đóng 230/231. **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**
**Verify:** `verify-t5-231.py` (v1) → **88/88 PASS, 0 FAIL** (chạy 05:55:42Z; xem `hidden_files/round231-t5/verify-t5-231.out`). Đếm lại độc lập toàn bộ từ đĩa, không dùng lại số của T5-230/T9-230/T9-231 (chỉ đối chiếu sau khi đếm xong — xem từng §).
**(q):** brief đợt 231 không giao số đếm (q) cho T5 — T5 không kiểm độc lập chuỗi này, không phán.

## 1. Verdict: REPLAY #178 — REPLAY ĐẦY ĐỦ (đủ dữ kiện để parent chốt CHÍNH THỨC)

Boot `82de4239-…`, btime 1796349273 = 01:54:33Z 04/12/2026, **chết 05:12:25Z, sống 11.872 s**. **Verdict đợt này: #178 là REPLAY ĐẦY ĐỦ — dữ kiện ĐỦ để parent chốt CHÍNH THỨC** (nâng từ "(sơ bộ)" của T5-230 §2; con dấu chính thức thuộc parent lúc đóng 230/231). Bằng chứng (đếm lại độc lập từ bản đóng băng + cờ đã giữ — #178 đã chết nên T5-231 KHÔNG đo live lại được, ghi rõ ranh giới):

- **Chân 1 — cửa sổ cài (bản đóng băng):** `dpkg-log-1519-frozen-82de4239.log` 112.599 B / md5 `69a595e3`, 1.519 dòng — **khớp đúng giá trị live T5-230 đo lúc 02:51Z** (md5 live lúc đó cũng `69a595e3`); 2 dòng startup 01:55:21Z; cài đầu tiên 02:07:30Z (libaspell15) → cài cuối **02:09:10Z** (libwebkitgtk-6.0-4); **cửa sổ cài ~100 s**. 02:09:11Z là dòng triggers libc-bin, không phải dòng install cuối — cùng mẫu đính chính của T5-229 cho #175.
- **Chân 2 — tập cài (bản đóng băng):** **172/172 gói của tập replay đầy đủ #167** (đếm độc lập từ bản đóng băng): **tập cài == tập #167 CHÍNH XÁC** (symdiff 0); **libgtk-4-media-gstreamer ĐÃ CÀI**; 0 gói ngoài tập #167; 3 upgrade.
- **Chân 3 — POSTBOOT + watcher:** POSTBOOT #178 — **FLAG-WRITTEN 02:46:58Z, mode `replay-day-du`, poll=0 (old=`e67a2f23`)**; cờ tại `hidden_files/round230-t56/POSTBOOT_PASS` **315 B / md5 `97df827d`** (nội dung ghi boot 82de4239, btime 01:54:33Z, dpkg 1519 dòng, cache 175, lists 71); **poll0 PASS** ("KET LUAN: DU DIEU KIEN chay WebKit", hoàn tất 02:46:58Z); poll0 verify byte-identical (md5 `4468a9f2` cả hai); **GST thư mục thật (apt); 269 plugin hệ thống = 269 debroot**. **Bản đóng băng dpkg.log #178 ĐÃ CÓ** (xem chân 1) — chân thứ hai cho tập cài, ngoài đo live của T5-230. Watcher-230 START 02:46:57Z pid 163651 — **FLAG-WRITTEN 02:46:58Z mode `replay-day-du` poll=0 (old=`e67a2f23`)**; **KHÔNG có EARLY-REPAIR TRIGGER**; poll ổn định 1519/`69a595e3` cache 175 lists 71 gst 269, **280 dòng log, poll cuối 05:12:53Z theo đồng hồ cũ** (≈ 05:12:25Z giờ thật — **lệch đồng hồ lần thứ 4 liên tiếp: 11 s, 24 s, 20 s, 28 s**; watcher poll tới sát lúc chết).
- **Chân 4 — live legs (T5-230 đo LIVE lúc 02:51Z, KHÔNG đo lại được — boot đã chết):** `dpkg-query -W` **956 gói == live-167 CHÍNH XÁC** (symdiff 0); **gst-inspect-1.0 CÓ MẶT** (version 1.24.2); **GST thư mục thật (không symlink)**; **269 .so**; cache **175 .deb**. Các giá trị này ghi trong LIMITS-230 §2 (md5 + mốc đo đầy đủ); T5-231 KHÔNG dùng lại số mà không ghi rõ nguồn — chân này là "đo live đương thời đã ghi", không phải đếm lại độc lập đợt này.
- **LỆCH lists (ghi rõ, KHÔNG phải tiêu chí phân loại — nhắc lại từ T5-230 §2):** lists = **71** (thay vì 37 trên #175/#176/#177). Thành phần đã xác định: apt lists gồm **2 mirror (azure.archive.ubuntu.com + mirror.cogentco.com)**. Cơ chế CHƯA xác định; không làm đổi verdict.
- **BẢN ĐÓNG BĂNG LÀ BẢN DUY NHẤT CÒN LẠI CỦA LOG #178:** `/var/log/dpkg.log` hiện tại đã **RESET lần thứ 5 liên tiếp** (dòng đầu 05:13:11Z "startup packages configure", 1.679 dòng, **0 dòng nào trước btime #179 05:12:25Z** — toàn bộ là hoạt động của #179, 05:13:11–05:18:27Z). `history.log` cũng **RESET lần thứ 5**: **88 phiên, TẤT CẢ 05:13:53–05:18:27Z (của #179)** — 52 phiên của #178 đã biến mất. Journal chỉ còn boot #179 (idx 0 duy nhất, first entry 05:12:42Z); wtmp chỉ còn reboot 05:12:42Z. Tính toàn vẹn của bản đóng băng được bảo đảm bằng: md5 khớp giá trị live T5-230 đo + watcher poll ổn định 1519/`69a595e3` tới sát lúc chết + file đóng băng không đổi kể từ 02:48Z.

**Verdict: #178 REPLAY ĐẦY ĐỦ — đủ dữ kiện để parent chốt CHÍNH THỨC.** Mọi chân đều đủ bộ như #175/#176 (đã chính thức theo (f)-229): tập cài == #167 qua bản đóng băng, POSTBOOT poll=0 replay-day-du, poll0 byte-identical, watcher ổn định không repair. Nếu parent chấp nhận: chuỗi replay đầy đủ liên tiếp #172 → #175 → #176 → #177 → #178 (gián đoạn bởi #173 REPAIR và #174 không đủ dữ kiện); #177 vẫn chờ verdict chính thức (xem §2).

## 2. Pin-cuối #177 — KHÔNG GHIM (sơ bộ, kiểm lại độc lập — GIỮ NGUYÊN)

**Kết luận đợt này: pin-cuối #177 = KHÔNG GHIM (sơ bộ).** Đếm lại độc lập từ HAI log sampler của T9-229 (dữ liệu của T9, phép đếm của T5; KHÔNG sao chép kết luận của T9-229/T5-230) — **khớp từng mẫu với T5-230 §6 và T9-230 §1**:

- **Sampler chính** (`round229-t9/ram-sampler-FROZEN.log`, 130 dòng, byte-identical với bản live): **121 mẫu trên #177**, 23:53:37Z–01:53:44Z. **2 mẫu == CEIL** (01:45:44Z, 01:50:44Z). Mẫu cuối **01:53:44Z: bal 6.378.288 kB = 98,98% CEIL, avail 485.744 kB, load1 1,33** — KHÔNG ghim.
- **Sampler live** (`round229-t9/autotrigger-live/round229-t9/ram-sampler-FROZEN.log`, 129 dòng, byte-identical với bản live): **120 mẫu trên #177**, 23:55:05Z–01:54:05Z. **3 mẫu == CEIL** (01:50:05Z, 01:51:05Z, 01:53:05Z). Mẫu cuối **01:54:05Z: bal 6.378.288 kB = 98,98% CEIL, avail 486.644 kB, load1 1,23** — KHÔNG ghim.
- **Tổng: 5 mẫu đúng CEIL (chính 2 + live 3), 3 đợt ghim riêng biệt, trong cửa sổ 01:45:44–01:53:05Z.** Đợt ghim #2 kéo dài ≥ 60 s (live 01:50:05Z + chính 01:50:44Z + live 01:51:05Z); tất cả lúc load thấp (1,12–1,64) — ghim KHÔNG do tải.
- **Sàn xả 6.378.288 kB (= CEIL − 65.536 kB) xuất hiện 5 lần** (chính 01:51:44Z + 01:53:44Z; live 01:46:05Z + 01:52:05Z + 01:54:05Z) — **hai sampler đọc ĐÚNG 6.378.288 kB ở 01:53:44Z (chính) và 01:54:05Z (live), tức balloon ĐỨNG YÊN ≥ 21 s ở 98,98% CEIL** ngay trước khi chết.
- **Cửa mù:** live 28 s (01:54:05Z → chết 01:54:33Z); chính 49 s (01:53:44Z → 01:54:33Z). Không mẫu nào trong cửa mù.
- **Phân tích tốc độ (quyết định verdict):** tái ghim trong 28 s cần +65.536 kB = **2.340 kB/s sustained = 140k/phút**. Tốc độ leo 60 s nhanh nhất gần CEIL trên #177 (cửa sổ 01:35Z trở đi): **chính 98.740 kB/phút = 1.646 kB/s** (01:37:44Z→01:38:44Z); **live 95.508 kB/phút = 1.592 kB/s** (01:38:05Z→01:39:05Z). Lần leo sàn→CEIL gần nhất mất đúng 60 s (live 01:52:05Z→01:53:05Z, +65.536 kB). Ở tốc độ nhanh nhất từng thấy gần CEIL, 28 s chỉ leo được ~46k kB — chưa đủ 65.536 kB; cộng với balloon đang ĐỨNG YÊN ở sàn lúc mẫu cuối → **KHÔNG GHIM**.
- **CAVEAT (ghi rõ, không giấu — mức tin cậy THẤP HƠN pin-cuối #176):** (a) biên tốc độ chỉ ~1,4× (cần 140k/phút so với max quan sát 98,7k/phút); (b) balloon từng leo ~350k/phút ở đầu boot (live 00:21–00:24Z, lúc fill thấp ~50%, load cao) và tiền lệ burst cuối #173 ~9.200 kB/s trong 3 s cuối (theo T5-229 §4) — một burst kiểu đó trong cửa mù 28 s về lý thuyết đủ tái ghim; (c) balloon đang trong chế độ ghim lặp lại (3 đợt trong 8 phút trước khi chết). **T5 kết luận KHÔNG GHIM (sơ bộ) trên cân bằng bằng chứng — parent quyết chính thức, có thể hạ xuống KHÔNG XÁC ĐỊNH ĐƯỢC nếu cho rằng cửa mù 28 s là quá rộng.**
- **Đối chiếu T9-231:** T9-231 chưa viết LIMITS lúc T5 đóng cờ (sampler T9-231 mới chạy từ 05:46Z trên #179) — đếm trên là ĐỘC LẬP từ log thô; T9-230 §1 đã khớp T5-230 từng mẫu. Parent/T10 đối chiếu lúc đóng 231.

## 3. Pin-cuối #178 — KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL — tiền đề brief KHÔNG đứng)

### 3.1 Số liệu (đếm độc lập từ HAI log đóng băng T9-230, không copy T9-231)

- **Sampler chính** (`round230-t9/ram-sampler-FROZEN.log`, md5 `f9ca8c28`, byte-identical với bản live): **125 mẫu**, 02:45:25Z–04:49:29Z, toàn bộ boot #178 (`82de4239`). **1 mẫu == CEIL** (04:45:29Z). Mẫu cuối **04:49:29Z: bal 6.402.720 kB = 99,36% CEIL, avail 366.884 kB, load1 0,22**.
- **Sampler live** (`round230-t9/autotrigger-live/round230-t9/ram-sampler-FROZEN.log`, md5 `70774055`, byte-identical với bản live): **125 mẫu**, 02:45:26Z–04:49:28Z. **1 mẫu == CEIL** (04:45:28Z). Mẫu cuối **04:49:28Z: bal 6.402.720 kB = 99,36% CEIL, avail 366.080 kB, load1 0,22**.
- 5 phút cuối (cả hai sampler, trùng timestamp ±1 s): 99,50% @04:44:28/29Z → **GHIM 100% @04:45:28/29Z** → xả 97,40% @04:46:28/29Z → 98,50% @04:47:28/29Z → 99,68% @04:48:28/29Z → **99,36% @04:49:28/29Z** lúc mẫu cuối. Răng cưa chu kỳ ~2–4 phút.
- **Mẫu CEIL duy nhất mỗi sampler @04:45:28/29Z là ghim E-247 xác nhận lần 3 (đã tính ở 230) — đó là ghim GIỮA BOOT, không phải trạng thái LÚC CHẾT. Pin-cuối là câu hỏi khác.**

### 3.2 Đuôi mù 1.376 s — không bắc cầu được bằng lập luận tốc độ

- **Cửa mù: chính 1.376 s (04:49:29Z → chết 05:12:25Z); live 1.377 s (04:49:28Z → 05:12:25Z) — 22,9 phút.** Dài gấp **49 lần** cửa mù live của #177 (28 s).
- **Khoảng cách tới CEIL lúc mẫu cuối: chỉ 41.104 kB** (6.443.824 − 6.402.720).
- **Tốc độ leo 60 s nhanh nhất TOÀN LOG trên #178: +241.260 kB/phút** (03:31:27Z→03:32:27Z, cả hai sampler — khớp độc lập với T9-231). Tái ghim ở tốc độ đó chỉ cần **~10,2 s**. Ngay cả ở tốc độ leo gần CEIL nhanh nhất kiểu #177 (98.740 kB/phút) cũng chỉ cần **~25,0 s**. Tốc độ leo 60 s nhanh nhất trong 10 phút cuối: +101.320 kB/phút (04:39:29Z→04:40:29Z) — tái ghim cần ~24 s.
- **Cửa mù 1.376 s = 135 lần thời gian tái ghim nhanh nhất (~10,2 s).** Răng cưa chu kỳ ~2–4 phút → **~6–10 chu kỳ ghim→xả vừa trong cửa mù**. Balloon lúc chết có thể ở bất kỳ đâu trong khoảng ~62–100% (biên dao động quan sát được trên #178).
- Tiền lệ #177: cửa mù 28 s, cần 140k/phút so với max 98,7k/phút (biên 1,4×) → KHÔNG GHIM với caveat. Ở đây biên đảo ngược hoàn toàn: cần ~1.793 kB/phút (41.104 kB / 1.376 s) so với max quan sát 241.260 kB/phút — **chỉ 0,7% tốc độ tối đa từng thấy**. Không có lập luận tốc độ nào loại trừ được tái ghim.

### 3.3 Quét nguồn dữ liệu khác cho cửa mù — KHÔNG CÓ

T5-231 quét độc lập mọi file sửa trong cửa sổ 04:49:29Z–05:12:25Z (hidden_files toàn bộ + repo-1/docs): **chỉ 13 file, toàn bộ là file T9-230 tự đóng băng + LIMITS của T9-230** (2 log sampler + 2 FROZEN + b2-spikes-FROZEN + headroom-log-FROZEN + 4 file analyze/w1scan + baseline-notes + 1 .pyc + LIMITS T9-230 + .done) — **không file nào chứa số balloon sau 04:49:29Z**. Các nguồn khác đều vắng: **không sysstat** (không `/var/log/sysstat`, không binary `sar`); **không atop**; **journal #178 đã mất** (chỉ còn boot #179); **wtmp chỉ còn #179**; T4/T56/T8/T10-230 không có số balloon nào sau 04:49:29Z; daemon T9-230 chết theo reboot (T9-231 xác nhận 05:46Z: không daemon T9-230 nào còn sống). T9-231 (sampler trên #179, mở 05:46Z) không thể đo #178.

### 3.4 Verdict + đính chính tiền đề brief

**Verdict: pin-cuối #178 = KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL — fail-closed).** Đuôi mù 23 phút vượt xa mọi tiền lệ có thể bắc cầu (#177: 28 s; #173: ~55h56m mù, mẫu cuối 99,96% CEIL → KHÔNG XÁC ĐỊNH ĐƯỢC theo cùng logic fail-closed).

**ĐÍNH CHÍNH TIỀN ĐỀ BRIEF:** brief giao "pin-cuối #178 nay xác định được (boot chết)" — **KHÔNG ĐÚNG trên bằng chứng.** Boot chết chỉ đóng băng log ở 04:49:29Z; T9-230 đã dừng đo lúc 04:50:25Z (giết daemon sau khi đóng băng), tức **22 phút trước khi boot chết**. "Log đóng băng" không có nghĩa là "log kéo dài tới lúc chết". T5-231 đã kiểm độc lập và **T9-231 độc lập cũng kết luận KHÔNG XÁC ĐỊNH ĐƯỢC** (baseline-notes 05:48Z, phân tích 05:47Z từ cùng 2 log đóng băng: đuôi mù 1.376 s, leo nhanh nhất +241.260 kB/phút, "không bắc cầu được"). Hai bên khớp từng số (125/125 mẫu, 1 mẫu CEIL mỗi bên, mẫu cuối 99,36%, leo nhanh nhất +241.260). Parent/T10 quyết chính thức lúc đóng 231; FINAL #178 (ENOSPC + (m)) thuộc T2-231.

## 4. ĐÍNH CHÍNH caveat §7 T5-230 — hoán nhãn avail/bal (T9-230 §1.3 phát hiện, T5-231 xác minh độc lập)

T9-230 §1.3 phát hiện 2 lần đọc thủ công của T5-230 §7 bị hoán nhãn avail/bal. T5-231 kiểm lại độc lập từ log đóng băng T9-230 (cả hai sampler, tick :26Z) — **XÁC NHẬN**:

| Lần đọc T5-230 §7 | T5 ghi (sai nhãn) | Sampler T9 @cùng phút (đúng) | Kết luận |
|---|---|---|---|
| 02:46:26Z | bal 5.411.076 = 83,97%, avail 463.740 | bal **5.411.076** (chính 02:46:25Z + live 02:46:26Z), avail 445.076 / 450.552 | **KHÔNG hoán** — bal khớp đúng cả hai sampler |
| ~02:51Z | bal 2.059.068 = 31,95%, avail 4.413.380 | bal **4.413.380** (cả hai sampler @02:51:26Z), avail 2.072.096 / 2.073.104 | **HOÁN NHÃN** — giá trị T5 ghi là "avail" khớp ĐÚNG balloon |
| ~02:57Z | bal 1.677.620 = 26,03%, avail 4.938.244 | bal **4.938.244** (cả hai sampler @02:57:26Z), avail 1.763.676 / 1.768.372 | **HOÁN NHÃN** — giá trị T5 ghi là "avail" khớp ĐÚNG balloon |

- Bằng chứng hoán nhãn là **khớp ĐÚNG từng kB ở phía balloon** (4.413.380 và 4.938.244 xuất hiện đúng ở cả hai sampler tại đúng phút đó). Phía avail của T5 (2.059.068 / 1.677.620) không khớp đúng từng kB với sampler — đúng như kỳ vọng với đọc tay: T5 đọc ở giây không trùng tick sampler, mà avail dao động hàng trăm kB mỗi giây trong cửa sổ đó (ví dụ sampler chính: 1.024.724 @02:50:26Z → 2.072.096 @02:51:26Z → 950.540 @02:52:26Z; 855.884 @02:55:26Z → 1.957.284 @02:56:26Z → 1.763.676 @02:57:26Z → 762.880 @02:58:26Z). Giá trị avail tay của T5 nằm trong biên dao động đó (lệch ~13k ở lần 2, ~86–91k ở lần 3) — nhất quán với đọc lệch tick, không phải số bịa.
- **Răng cưa ĐÚNG: 84,0% @02:46:26Z → 68,5% @02:51:26Z → 76,6% @02:57:26Z** (5.411.076/6.443.824 = 83,97%; 4.413.380 = 68,49%; 4.938.244 = 76,63%). Kết luận "sawtooth 84% → 32%" của T5-230 §7 là **SAI VỀ NHÃN** — balloon không xả sâu tới 32% trong ~5 phút đó; nó xả từ 84,0% xuống 68,5% rồi leo lại 76,6%.
- **Kết luận "0 lần chạm CEIL do T5 quan sát trên #178" của T5-230 VẪN ĐỨNG** — cả ba giá trị balloon thật (5.411.076 / 4.413.380 / 4.938.244) đều ≪ CEIL 6.443.824. Lỗi chỉ ở nhãn, không ở số thô và không ở kết luận đó.
- Bài học: đọc tay balloon/avail phải ghi kèm tick sampler gần nhất để đối chiếu; từ đây T5 không dùng đọc tay làm bằng chứng pin-cuối — chỉ dùng log sampler.

## 5. #175 / #176 / #174 — CHÍNH THỨC theo (f)-229, GIỮ NGUYÊN, không làm lại

- **#175 = REPLAY ĐẦY ĐỦ (CHÍNH THỨC); #176 = REPLAY ĐẦY ĐỦ (CHÍNH THỨC)** — theo quyết parent §14.2-229 (f) (aggregate-229 bản parent 48.093 B / `753aaa89`, T5 xác minh trực tiếp đoạn (f) trong lúc verify). T5-231 KHÔNG đếm lại — giữ nguyên.
- **#174 = KHÔNG ĐỦ DỮ KIỆN (CHÍNH THỨC, fail-closed)** — theo (f)-229. Không có nguồn sống mới nào xuất hiện đợt này (journal/wtmp chỉ còn #179; không file `*e89d21fc*` mới).
- **Pin-cuối #176 = KHÔNG GHIM (CHÍNH THỨC)**; #175 = KHÔNG GHIM (giữ); #173 = KHÔNG XÁC ĐỊNH ĐƯỢC (giữ) — theo (f)-229.

## 6. Fold — kiểm lần thứ 19, GIỮ #16

Live ledger lúc fold (~05:56Z): 1 dòng compacted, ts **1796118827**, added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #17/#18), removed 0; sha256 `ed9bf64bda4c` (không đổi). Fold trên bản sao (host `os-intent-ledger.py`): → **byte-identical với ledger live (idempotent)**; re-fold byte-identical.

Ledger không đổi kể từ repair #173 (ts 1796118827 = thời điểm POSTBOOT #173 FLAG-WRITTEN 09:53:47Z 01/12) — qua 5 boot #174/#175/#176/#177/#178, không boot nào làm đổi tập ý định. **Chuỗi repair toàn cục GIỮ 10** (#173 đợt 228; #175/#176/#177/#178 đều replay, #174 không đủ dữ kiện — không thêm).

**Ghi chú đếm:** T5 đếm theo số lần kiểm (229 = lần 17, 230 = lần 18, **231 = lần 19**); trạng thái ledger và chuỗi repair mới là dữ kiện đứng, cả hai đều KHÔNG ĐỔI.

## 7. libevent + E-247 (quan sát, KHÔNG phán)

**libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 21 đo trực tiếp)**; `apt-cache policy`: Installed (none), Candidate (none), Version table rỗng. libevent-2.1-7t64 đã cài 2.1.12-stable-9ubuntu2.3.

**E-247 — GHIM TRÊN #178, xác nhận lần 3 (T5 xác minh độc lập từ log thô):** balloon chạm ĐÚNG CEIL 2 mẫu (chính 04:45:29Z + live 04:45:28Z), avail lúc ghim 349.224 / 355.812 kB, load1 0,32 cả hai — khớp từng mẫu với T9-230 §2. Đây là đợt ghim thứ 3 liên tiếp trên 3 boot (#176 đợt 228, #177 đợt 229, #178 đợt 230). Hành vi xả sau ghim: xả về 97,40% @04:46:28/29Z (6.276.404 kB) rồi leo lại — xả không dừng đúng SAG−1 (6.247.216 kB), cùng mẫu với #177. **E-247 VẪN ĐÓNG** theo (i)-228 / (g)-229 — T5 chỉ ghi nhận tái diễn làm xác nhận, KHÔNG tự phán mở lại; parent quyết ở §14.2-230/231. Lưu ý phân biệt: ghim E-247 @04:45:28Z là ghim giữa boot; **pin-cuối #178 là câu hỏi khác và KHÔNG XÁC ĐỊNH ĐƯỢC** (xem §3).

**token_usage:** thuộc T2-231 (theo lệ) — T5 KHÔNG kiểm để tránh đếm trùng chuỗi (m).

## 8. W1 / DECODE

**W1: 0 vi phạm. DECODE: 0 vi phạm, 0 tự báo.**

- **Gate kiểm trước mọi lần ghi:** 4 đường (`hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`, `repo-1/W1-ACTIVE`, `hidden_files/round231-t4/W1-ACTIVE`) — kiểm exec RIÊNG lúc 05:50:06Z: **cả 4 vắng**; kiểm lại ngay trước mỗi lần ghi (exec RIÊNG + nối `&&`, KHÔNG dùng `;`) — thời điểm kiểm ghi trong báo cáo cuối cho parent. Verify v1 chỉ đọc từ đĩa + ghi ra `/tmp` (ngoài cây đo W1/DECODE) — KHÔNG có lần ghi nào vào repo-1/hidden_files trong lúc chạy verify.
- W1: không có cửa nào trong lúc T5 làm việc (3 đường W1-ACTIVE vắng mọi lần kiểm; không có marker-t4-*). Daemon T9-231 append theo cadence (ram-sampler/b2watch) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5.
- Không có F-231-T5-x.

## 9. Nguồn đợt này — KHÔNG có sóng lật; quan sát #179 (không thuộc T5-231)

- **Aggregate-230 KHÔNG đổi trong lúc T5 làm việc:** 51.546 B / `55da3b3e` lúc mở (~05:50Z), lúc verify (05:55–05:57Z) và sau khi ghi cờ — kiểm lại sau ghi (xem §10).
- **GAP KHÔNG đổi trong lúc T5 làm việc:** 1.582.651 B / `94fcb746` / 2.945 dòng (baseline lúc mở = lúc verify = lúc đóng cờ). T01-231 chưa append §159 lúc T5 đóng cờ (GAP vẫn là bản parent đính chính §158 lúc 03:22:30Z).
- **KHÔNG có sóng lật nào trong lúc T5 làm việc:** không file nguồn nào đổi bất thường.
- **Quan sát #179 (ghi nhận cho điều phối/T56-231 — KHÔNG thuộc nhiệm vụ T5-231, T5 KHÔNG can thiệp):** watcher-231 (pid 248680, START 05:46:08Z) ghi `REPLAY_DONE nhung postboot FAIL (exit=1) — KHONG ghi co, cho T5 xu ly tay` — poll0 #179 FAIL: thiếu libEGL.so.1, chưa cài gstreamer1.0-plugins-bad + gstreamer1.0-gl, GST hệ thống chỉ 119/269 plugin; apt vẫn đang chạy (pid 261339 @05:47:08Z) — **replay trên #179 còn đang cài dở lúc T5 làm việc, POSTBOOT #179 CHƯA CÓ**. Phân loại #179 (replay/repair) thuộc T5-232 + T56-231; T5-231 không chạy postboot tay cho #179 vì (a) brief đợt 231 không giao, (b) apt còn chạy — xử lý tay lúc này là sớm. Điều phối/T56-231 theo dõi.

## 10. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND231_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND231_T5_LIMITS.md.done`, 0 B) + `hidden_files/round231-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round231-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round231-t5/` (`verify-t5-231.py` v1 + `verify-t5-231.out` 88 PASS/0 FAIL, ledger-now-231 + fold outputs, fold-idem-231).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round231-t5/stage-note-231.txt`.
- Kiểm ổn định sau khi ghi: aggregate-230 + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**

**Stage (ghi sau copy):** LIMITS mtime bản repo-1 lúc copy: 2026-12-04 05:59:53.008014244Z; .done mtime: 2026-12-04 05:59:53.008539212Z; paths md5 2364af791e3068815bdef7a759db9f13 (73 B, 2 entry NUL-delimited); md5sum chạy TRÊN ĐƯỜNG repo-1 sau copy (LIMITS md5 lúc copy 5f2e90641f9168ddfaf4be1417258293). Dòng này append sau copy nên mtime/md5 hiện tại của file mới hơn số ghi lúc copy — số cuối xem báo cáo T5-231 cho parent.

## 11. Bổ sung sau khi parent viết §14.2-230 (append lúc 06:01:45Z — sau khi T5 đã stage cờ)


**Parent viết §14.2-230 lúc 05:59:54Z** (aggregate-230 mtime 2026-12-04 05:59:54.272306713Z) — SAU khi T5 verify v1 kết thúc (05:57:25Z) và 1 giây SAU khi T5 stage cờ (copy LIMITS 05:59:53.008Z). Aggregate 51.546 B / `55da3b3e` → **75.937 B / `0cfd825b`** (+24.391 B, 19 bullet (a)–(s)). **GAP §159 do T01-231 append lúc 05:59:39Z** (1.582.651 B / `94fcb746` → **1.593.552 B / `ba4da3b6`**, +10.901 B; §159 ghi §14.2 TRỐNG khi T01-231 kiểm ~05:49Z — đúng lúc đó). **Cả hai đều là ghi HỢP PHÁP, KHÔNG phải sóng lật.** Các khẳng định "§14.2 TRỐNG" trong LIMITS này đúng tại thời điểm T5 kiểm (05:50Z, 05:57Z); §9/§10 nói "không đổi" nay được đính chính tại đây: aggregate + GAP ĐỔI sau verify của T5, do parent + T01-231 viết hợp pháp.

**Quyết parent (f)-230 liên quan trực tiếp tới T5-231:**
- **Pin-cuối #177 = KHÔNG GHIM (CHÍNH THỨC)** — parent đã quyết. Đếm độc lập của T5 (§2, verify v1 88/88) khớp từng số parent nêu (5 mẫu đúng CEIL, 3 đợt ghim, mẫu cuối 98,98% CEIL; tái ghim cần 140k/phút vs max quan sát 98,7k/phút; cửa mù live 28 s; mức tin cậy TRUNG BÌNH). §2 nay cập nhật: pin #177 CHÍNH THỨC, không còn "(sơ bộ)".
- **Replay #177 + #178: verdict chính thức thuộc T5-231** ((f) + (s)-230: "T5-231: replay #177 + #178 CHÍNH THỨC + pin-cuối #178 FINAL").
  - **#177: T5-231 xác minh lại độc lập toàn bộ chân từ bản đóng băng** (`verify-t5-231-177.py` → **26/26 PASS, 0 FAIL**): tập cài 172/172 == #167 chính xác (symdiff 0), libgtk-4-media-gstreamer đã cài, 3 upgrade, cửa sổ cài 23:52:34–23:58:42Z (~368 s), POSTBOOT 00:01:46Z poll=0 replay-day-du, poll0 byte-identical (`9e63e52d`), GST thật 269==269, watcher ổn định 1519/`211bb078` tới 01:54:53Z, không EARLY-REPAIR. **Verdict: #177 = REPLAY ĐẦY ĐỦ (CHÍNH THỨC).**
  - **#178: giữ verdict §1** (đủ dữ kiện để parent chốt CHÍNH THỨC — T5-231 đã đếm lại độc lập, verify v1 88/88).
  - **Pin-cuối #178: giữ verdict §3** (KHÔNG XÁC ĐỊNH ĐƯỢC — FINAL; parent (f) ghi "KHÔNG XÁC ĐỊNH ĐƯỢC (boot còn sống lúc đóng băng...)" ở thời điểm đóng 230; phân tích đuôi mù 1.376 s của T5-231 củng cố verdict này sau khi boot đã chết).
- **(g) E-247 VẪN ĐÓNG (xác nhận lần 3)** — khớp §7 của T5.
- **(q) đã ngã ngũ theo parent: T10-230 271→272; điều phối-230 = 273; parent-230 273→274 — parent-230 = lần thứ 274 liên tiếp.** (T01/T56 ghi sai "269→270" đã được parent đính chính.)
- **(r) Đợt 230 = ĐỢT SẠCH THỨ 22; tổng điền sẵn GIỮ 32; số lần viết lại sau khi đóng GIỮ 7.** Không có sóng lật trong đợt 230.
- **(i) QUY TẮC MỚI TỪ 231: quy trình đóng sổ của parent PHẢI kiểm gate W1/DECODE trước MỖI lần ghi khi đóng** — T5 ghi nhận; kỷ luật gate của T5 (§8) đã tuân thủ từ trước (1 lần ghi bị chặn đúng luật ở 05:54:02Z–~05:59:44Z, xem stage-note).
- **(h) #179 MỚI** (parent xác minh trực tiếp; (m) thô 44.590/44.684/44.750 ms; POSTBOOT #179 CHƯA CÓ — nợ T56-231). Phân loại #179 thuộc T5-232.
