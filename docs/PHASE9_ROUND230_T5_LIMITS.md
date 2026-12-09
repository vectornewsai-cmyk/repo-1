# PHASE9_ROUND230_T5_LIMITS.md — Luồng REPLAY/FOLD (đợt 230)

**Luồng:** T5-230 (lần 1 — viết LIMITS; không redo).
**Đợt:** 230 = đợt thứ 40 theo hướng mới, Editing Core — Audio Mixer. Mở lượt cron 09:35 +07 04/12/2026.
**Boot:** mở trên #178 (btime 1796349273 = 01:54:33Z 04/12/2026, boot_id `82de4239-…`); reboot #177→#178 lúc 01:54:33Z TRONG LÚC T9-229 đóng cờ (#177 sống 7.430 s); reboot #176→#177 23:50:43Z (#176 sống 7.905 s). POSTBOOT #178 ĐÃ CÓ (FLAG-WRITTEN 02:46:58Z, T56-230 — xem §2; verify v1/v2 của T5 kiểm nhầm đường `round229-t56/POSTBOOT_PASS` nên ghi CHƯA CÓ — đính chính ở §2 sau khi kiểm độc lập đường đúng `round230-t56/`).
**Nguồn quyết (parent, §14.2-229 — TRỐNG):** parent CHƯA viết quyết đợt 229 lúc T5 làm việc (aggregate-229 26.025 B / `c2adba96`, §14.2 chỉ có "TRỐNG — chờ parent", kiểm lúc mở ~02:38Z và kiểm lại sau verify 02:51Z — không đổi). **Dùng §12/§13 của T10-229 làm bàn giao, GHI RÕ nguồn là §14.1/T10 chứ KHÔNG phải quyết parent.** Mọi verdict dưới đây là SƠ BỘ — chính thức thuộc parent lúc đóng 229/230. **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**
**Verify:** `verify-t5-230.py` (v3) → **97/97 PASS, 0 FAIL** (chạy lần cuối 02:57:36Z; xem `hidden_files/round230-t5/verify-t5-230.out`). Lần chạy v1 02:51:24Z FAIL 7 check — toàn bộ là lỗi kỳ vọng của T5 (GAP §158 append hợp pháp của T01-230 trong lúc chạy; cửa sổ cài #178 kết 02:09:10Z không phải 02:09:11Z; hằng mtime lists sai; sàn xả đếm 5 lần không phải 4; tốc độ leo gần CEIL cao nhất 98.740/95.508 không phải 85.176/83.172); v2 sửa xong 86/86 nhưng còn 1 lỗi phương pháp: kiểm POSTBOOT #178 nhầm đường `round229-t56/` nên kết luận sai "CHƯA CÓ" — v3 sửa đường kiểm sang `round230-t56/` + thêm chân bản đóng băng #178 và chạy lại toàn bộ (xem §2).
**(q) theo brief điều phối:** T10-230 trước 269 → sau 270; điều phối-230 = 271; parent-230 trước 271 → sau 272 — T5 không kiểm độc lập chuỗi này, không phán. (Parent-229 = 271 theo (q)-229 của T10 — chờ parent xác nhận ở §14.2-229, hiện TRỐNG.)

## 1. Verdict sơ bộ: REPLAY #177 — REPLAY ĐẦY ĐỦ (172/172)

Boot `e67a2f23-…`, btime 1796341843 = 23:50:43Z 03/12/2026, chết 01:54:33Z 04/12, sống 7.430 s. Số hiệu #177 do parent quyết lúc đóng 229 — §14.2-229 hiện TRỐNG nên số hiệu vẫn CHỜ parent xác nhận; T5 dùng "#177" theo brief + §13 aggregate-229. **Verdict sơ bộ đợt này: #177 là REPLAY ĐẦY ĐỦ.** Verdict chính thức thuộc parent lúc đóng 229/230. Bằng chứng (đếm lại độc lập từ bản đóng băng `round229-t56/` + POSTBOOT + watcher — #177 đã chết nên T5-230 KHÔNG đo live lại được, ghi rõ ranh giới):

- **Chân 1 — cửa sổ cài:** bản đóng băng `dpkg-log-1519-frozen-e67a2f23.log` 112.599 B / md5 `211bb078`, 1.519 dòng; 2 dòng startup 23:51:56Z; cài đầu tiên 23:52:34Z (libaspell15) → cài cuối 23:58:42Z (libwebkitgtk-6.0-4); **cửa sổ cài ~368 s** (chậm hơn #176's 155 s, #178's ~100 s — cache .deb đã ấm cả ba, chênh lệch do tải host lúc replay).
- **Chân 2 — tập cài:** **172/172 gói của tập replay đầy đủ #167** (đếm độc lập từ bản đóng băng): **tập cài == tập #167 CHÍNH XÁC** (symdiff 0); **libgtk-4-media-gstreamer ĐÃ CÀI**; 0 gói ngoài tập #167; 3 upgrade.
- **Chân 3 — POSTBOOT + watcher:** POSTBOOT #177 — **FLAG-WRITTEN 00:01:46Z, mode `replay-day-du`, poll=0 (old=`ff7da2af`)**; cờ hiện tại `POSTBOOT_PASS` **315 B / md5 `1de9f01e`** (nội dung ghi boot e67a2f23, btime 23:50:43Z, dpkg 1519 dòng, cache 175, lists 37); **poll0 PASS** ("KET LUAN: DU DIEU KIEN chay WebKit"); poll0 verify byte-identical (md5 `9e63e52d` cả hai); **GST là thư mục thật (apt), KHÔNG phải symlink** — mẫu replay đầy đủ; **269 plugin hệ thống = 269 debroot**. Watcher-229 v2 START 00:01:44Z pid 15902 — **FLAG-WRITTEN 00:01:46Z mode `replay-day-du` poll=0 (old=`ff7da2af`)**; **KHÔNG có EARLY-REPAIR TRIGGER**; poll ổn định 1519/`211bb078` tới 01:54:53Z (poll cuối ghi SAU btime boot mới 01:54:33Z — lệch đồng hồ ~20 s lúc reboot, cùng mẫu F-229-T56-3: #175→#176 lệch 11 s, #176→#177 lệch 24 s).
- **Chân 4 — history:** 52 phiên trong history.log của #177 (cùng mẫu #172/#175/#176) — **đã mất theo reset ở boot #178** (xem §4: history.log hiện chỉ còn 52 phiên của #178 — lần reset thứ 4 liên tiếp).
- **LƯU Ý BẢO TOÀN BẰNG CHỨNG (đã xử lý):** lúc T5 verify v1/v2, **chưa có bản sao `POSTBOOT_PASS-e67a2f23` nào** (chỉ có cờ hiện tại `POSTBOOT_PASS` giữ cờ #177) — T5 đã định tự sao lưu. **T56-230 đã giữ bản sao** tại `hidden_files/round230-t56/POSTBOOT_PASS-e67a2f23` (315 B / md5 `1de9f01e` — T5 kiểm độc lập, khớp đúng cờ #177) khi ghi POSTBOOT #178 lúc 02:46:58Z. T5-230 vẫn sao lưu thêm một bản vào `hidden_files/round230-t5/POSTBOOT_PASS-e67a2f23-copy` (sau khi cửa marker đóng) làm bản dự phòng thứ hai.

**Verdict: #177 REPLAY ĐẦY ĐỦ (sơ bộ).** Đủ mọi marker phân loại replay đầy đủ (tập cài == tập #167 chính xác, GST thật, gst-inspect có — qua poll0, FLAG poll=0 replay-day-du, watcher ổn định không repair). Khớp hoàn toàn quan sát sơ bộ của T5-229 §6 và T56-229 §1. Nếu parent chấp nhận cả #175 lẫn #176 lẫn #177: chuỗi replay đầy đủ liên tiếp #172 → #175 → #176 → #177 (gián đoạn bởi #173 REPAIR và #174 không đủ dữ kiện).

## 2. Verdict sơ bộ: REPLAY #178 — REPLAY ĐẦY ĐỦ (172/172, đo LIVE)

Boot `82de4239-…`, btime 1796349273 = 01:54:33Z 04/12/2026, **CÒN SỐNG** lúc T5 làm việc. **Verdict sơ bộ đợt này: #178 là REPLAY ĐẦY ĐỦ.** Verdict chính thức thuộc parent lúc đóng 230. Bằng chứng (đo LIVE bởi T5-230 lúc 02:51Z — lợi thế so với #177: boot còn sống nên đối chiếu tập chạy được trực tiếp, không qua bản đóng băng):

- **Chân 1 — cửa sổ cài (live dpkg.log):** 1.519 dòng, md5 `69a595e3`, 112.599 B; 2 dòng startup 01:55:21Z; cài đầu tiên 02:07:30Z (libaspell15) → cài cuối **02:09:10Z** (libwebkitgtk-6.0-4); **cửa sổ cài ~100 s**. **Đính chính 1 s:** 02:09:11Z là dòng triggers libc-bin, không phải dòng install cuối — cùng mẫu đính chính của T5-229 cho #175 (20:38:04Z không phải 20:38:05Z).
- **Chân 2 — tập cài (live):** **172/172 == tập #167 CHÍNH XÁC** (symdiff 0, tính trực tiếp trên live dpkg.log); **libgtk-4-media-gstreamer ĐÃ CÀI**; 0 gói ngoài tập #167; 3 upgrade.
- **Chân 3 — live == snapshot (live):** `dpkg-query -W` **956 gói == live-167 CHÍNH XÁC** (symdiff 0); **gst-inspect-1.0 CÓ MẶT** (version 1.24.2); **GST thư mục thật (không symlink)**; **269 .so**; cache **175 .deb**.
- **LỆCH lists (ghi rõ, KHÔNG phải tiêu chí phân loại):** lists = **71** (thay vì 37 trên #175/#176/#177). Thành phần đã xác định: apt lists gồm **2 mirror (azure.archive.ubuntu.com + mirror.cogentco.com)**, mỗi mirror đủ bộ 4 suite × 4 component (30 file Packages + 8 InRelease + 30 Translation + lock/partial/auxfiles = 71). **Cơ chế CHƯA xác định** (fetch đủ 2 mirror trong lúc replay vs khôi phục đủ tập lists từ baseline — T56-230 F-230-T56-4 đồng ý chưa xác định; không có `apt-get update` nào trong apt history #178, InRelease mtimes 03/12 19:57/22:28/22:30 — không refresh); thư mục lists sửa lần cuối **02:07:26Z** (trong cửa sổ replay, TRƯỚC khi đợt 230 mở 02:35:51Z — không luồng đợt 230 nào chạm vào). Đây là biến thiên host-side ở khâu apt lists, KHÔNG đổi tập cài (172/172) hay live (956/956) — **không làm đổi verdict**, chỉ ghi nhận để T56-230/T01-231 đối chiếu các boot sau.
- **Chân 4 — POSTBOOT + watcher (ĐÃ ĐỦ — kiểm độc lập):** **POSTBOOT #178 ĐÃ CÓ — FLAG-WRITTEN 02:46:58Z, mode `replay-day-du`, poll=0 (old=`e67a2f23`)**; cờ tại `hidden_files/round230-t56/POSTBOOT_PASS` **315 B / md5 `97df827d`** (nội dung ghi boot 82de4239, btime 01:54:33Z, dpkg 1519 dòng, cache 175, lists 71). **Poll0 PASS** ("KET LUAN: DU DIEU KIEN chay WebKit", hoàn tất 02:46:58Z); poll0 verify byte-identical (md5 `4468a9f2` cả hai); **GST thư mục thật (apt); 269 plugin hệ thống = 269 debroot**. **Bản đóng băng dpkg.log #178 ĐÃ CÓ:** `dpkg-log-1519-frozen-82de4239.log`, 112.599 B / md5 `69a595e3` (khớp live), 1.519 dòng, **172 installs, tập == #167 CHÍNH XÁC** (đếm lại độc lập từ bản đóng băng — chân thứ hai cho tập cài, ngoài đo live ở chân 2). Watcher-230 START 02:46:57Z pid 163651 — **FLAG-WRITTEN 02:46:58Z mode `replay-day-du` poll=0 (old=`e67a2f23`)**; **KHÔNG có EARLY-REPAIR TRIGGER**; poll ổn định 1519/`69a595e3`. Khoảng không-watcher 229→230 = 52m04s (poll cuối watcher-229 v2 01:54:53Z → START watcher-230 02:46:57Z — dài vì đợt 230 mở muộn sau reboot, xem F-230-T56-2).
- **ĐÍNH CHÍNH LỖI KIỂM CỦA T5 (verify v1/v2):** T5 kết luận "POSTBOOT #178 CHƯA CÓ" lúc 02:51Z vì kiểm nhầm đường `round229-t56/POSTBOOT_PASS` (file này giữ cờ #177, T56-230 không bao giờ ghi đè nó — cờ mỗi đợt nằm ở thư mục round của đợt đó). Thực tế POSTBOOT #178 đã tồn tại từ 02:46:58Z, TRƯỚC khi T5 verify. Lỗi phương pháp của T5 (kiểm sai đường), không phải lỗi dữ kiện của T56-230 — đã sửa ở verify v3 (kiểm đúng `round230-t56/`) và chạy lại 86+/86 PASS. Bài học: cờ POSTBOOT của đợt N nằm ở `roundN-t56/POSTBOOT_PASS`, không phải thư mục round trước.

**Verdict: #178 REPLAY ĐẦY ĐỦ (sơ bộ).** Mọi chân đều đủ bộ như #177 (tập cài == #167 qua cả đo live lẫn bản đóng băng, live 956 == live-167, GST thật, 269 .so, POSTBOOT poll=0 replay-day-du, watcher ổn định không repair).

## 3. #175 — XÁC NHẬN ĐỦ DỮ KIỆN ĐỂ CHỐT REPLAY ĐẦY ĐỦ (kiểm lại độc lập)

Brief giao: xác nhận/chốt #175 nếu đủ dữ kiện. T5-230 chạy lại TOÀN BỘ chân của T5-229 §1 từ bản đóng băng (không dùng lại số của T5-229):

- Bản đóng băng `dpkg-log-1519-frozen-19114ccf.log` md5 `80538a0a`, 1.519 dòng; **172 installs, tập == #167 CHÍNH XÁC** (symdiff 0); libgtk-4-media-gstreamer ĐÃ CÀI; 3 upgrade; cửa sổ 20:36:23–20:38:04Z.
- POSTBOOT #175 giữ tại `round229-t56/POSTBOOT_PASS-19114ccf` 315 B / md5 `77fac86a`; poll0 verify byte-identical (md5 `b7b3a3ac` cả hai, KET LUAN đủ điều kiện WebKit, GST thật).
- **Kết luận: dữ kiện ĐỦ để parent chốt #175 = REPLAY ĐẦY ĐỦ (chính thức).** Mọi chân khớp từng số với T5-229 §1 — không có dữ kiện mới nào làm lung lay verdict sơ bộ. Verdict chính thức vẫn thuộc parent (lúc đóng 229/230 — §14.2-229 hiện TRỐNG nên chưa có quyết chính thức nào cho #175).

## 4. #174 — KHÔNG ĐỦ DỮ KIỆN (giữ nguyên, kiểm lại)

- **KHÔNG có bản đóng băng dpkg.log nào:** tìm theo tên file `*e89d21fc*` trên `round227/228/229-t56/`, `round227/228/229-t5/`, `round227/228/229-t9/`, `round227-t10/` — trống hoàn toàn (kiểm lại độc lập đợt này, mở rộng thêm thư mục round229).
- **KHÔNG có POSTBOOT:** không có file `POSTBOOT_PASS-e89d21fc` ở `round228-t56/` hay `round229-t56/`.
- **Journal đã mất (volatile):** `journalctl --list-boots` chỉ còn boot hiện tại (#178).
- **ĐÍNH CHÍNH history.log (lần reset thứ 4 liên tiếp — kiểm lại trực tiếp):** history.log hiện chỉ còn **52 phiên, TẤT CẢ 02:07:30–02:09:10Z (cửa sổ cài #178)** — các phiên của #177 (23:52:34–23:58:42Z) đã biến mất theo reboot #177→#178. Cùng với 3 lần reset đã chứng minh ở T5-229 (#175→#176→#177), đây là lần thứ 4: **history.log RESET THEO REBOOT, không giữ phiên boot trước**. Chân "0 entry trong khung 17:32–20:34Z" của parent (l)-228 vẫn KHÔNG đủ sức phân biệt "không replay trên #174" với "có replay rồi bị reset xóa" — T5-230 nhắc lại điểm này, **KHÔNG lật quyết của parent**; FINAL #174 thuộc parent/T2-230.
- **Không có watcher nào bao phủ đời #174** (khoảng trống 58h24m08s, parent (n)-228) — không thay đổi.

**Verdict: #174 KHÔNG ĐỦ DỮ KIỆN (giữ nguyên).** Không có nguồn sống nào còn lại để đếm lại tập cài.

## 5. #176 — khoảng trống bằng chứng GIỮ NGUYÊN (verdict vẫn SƠ BỘ)

- **KHÔNG có bản đóng băng dpkg.log nào của #176:** tìm `*ff7da2af*` trên `round229-t56/` + `round229-t9/` chỉ ra 3 file (POSTBOOT + 2 poll0 log) — không có file dpkg-log/frozen nào. T56-229 §1 cũng ghi bản frozen #176 "CHƯA ghi đợt này".
- Các chân còn lại vẫn đứng như T5-229 §3 (POSTBOOT `e24660b3` 23:43:01Z poll=0 replay-day-du; poll0 byte-identical `e2c29015`; watcher-229 v1 FLAG-WRITTEN 23:43:01Z, không EARLY-REPAIR; live đọc 23:47Z: dpkg 1519 dòng md5 `03b05d79`, 172 installs, live 956, gst-inspect có, GST thật, 269 .so).
- **Verdict #176 vẫn SƠ BỘ** (khoảng trống đối chiếu tập #176 == #167 vẫn tồn tại — chỉ thiếu phép đối chiếu trực tiếp này; mọi marker khác khớp mẫu replay đầy đủ). Parent quyết chính thức lúc đóng 229 — §14.2-229 hiện TRỐNG.

## 6. Pin-cuối #177 — KHÔNG GHIM (sơ bộ, với caveat ghi rõ)

**Kết luận sơ bộ đợt này: pin-cuối #177 = KHÔNG GHIM.** Boot chết 01:54:33Z (btime boot #178 = 1796349273; #177 sống 7.430 s). Bằng chứng (đếm lại độc lập từ HAI log sampler của T9-229 — dữ liệu của T9, phép đếm của T5; KHÔNG sao chép kết luận của T9-229):

- **Sampler chính** (`round229-t9/ram-sampler-FROZEN.log`, 130 dòng, byte-identical với bản live): **121 mẫu trên #177**, 23:53:37Z–01:53:44Z. **2 mẫu == CEIL** (01:45:44Z, 01:50:44Z). Mẫu cuối **01:53:44Z: bal 6.378.288 kB = 98,98% CEIL, avail 485.744 kB, load1 1,33** — KHÔNG ghim.
- **Sampler live** (`round229-t9/autotrigger-live/round229-t9/ram-sampler-FROZEN.log`, 129 dòng, byte-identical với bản live): **120 mẫu trên #177**, 23:55:05Z–01:54:05Z. **3 mẫu == CEIL** (01:50:05Z, 01:51:05Z, 01:53:05Z). Mẫu cuối **01:54:05Z: bal 6.378.288 kB = 98,98% CEIL, avail 486.644 kB, load1 1,23** — KHÔNG ghim.
- **Tổng: 5 mẫu đúng CEIL (chính 2 + live 3), 3 đợt ghim riêng biệt, trong cửa sổ 01:45:44–01:53:05Z** — khớp từng mẫu với T9-229 §2 (đếm độc lập, không sao chép). Đợt ghim #2 kéo dài ≥ 60 s (live 01:50:05Z + chính 01:50:44Z + live 01:51:05Z); tất cả lúc load thấp (1,12–1,64) — ghim KHÔNG do tải.
- **Sàn xả 6.378.288 kB (= CEIL − 65.536 kB) xuất hiện 5 lần** (chính 01:51:44Z + 01:53:44Z; live 01:46:05Z + 01:52:05Z + 01:54:05Z) — balloon xả về đúng mức này sau mỗi đợt ghim rồi ngồi yên: **hai sampler đọc ĐÚNG 6.378.288 kB ở 01:53:44Z (chính) và 01:54:05Z (live), tức balloon ĐỨNG YÊN ≥ 21 s ở 98,98% CEIL** ngay trước khi chết.
- **Cửa mù:** live 28 s (01:54:05Z → chết 01:54:33Z); chính 49 s (01:53:44Z → 01:54:33Z). Không mẫu nào trong cửa mù (cả hai sampler đã dừng trước reboot).
- **Phân tích tốc độ (quyết định verdict):** tái ghim trong 28 s cần +65.536 kB = **2.340 kB/s sustained = 140k/phút**. Tốc độ leo 60 s nhanh nhất gần CEIL trên #177 (cửa sổ 01:35Z trở đi): **chính 98.740 kB/phút = 1.646 kB/s** (01:37:44Z→01:38:44Z); **live 95.508 kB/phút = 1.592 kB/s** (01:38:05Z→01:39:05Z). Lần leo sàn→CEIL gần nhất mất đúng 60 s (live 01:52:05Z→01:53:05Z, +65.536 kB). Ở tốc độ nhanh nhất từng thấy gần CEIL, 28 s chỉ leo được ~46k kB — chưa đủ 65.536 kB; cộng với balloon đang ĐỨNG YÊN ở sàn lúc mẫu cuối → **KHÔNG GHIM**.
- **CAVEAT (ghi rõ, không giấu — mức tin cậy THẤP HƠN pin-cuối #176):** (a) biên tốc độ chỉ ~1,4× (cần 140k/phút so với max quan sát 98,7k/phút) — không áp đảo như #176 (cần 424.000 kB/s, gấp 46 lần burst nhanh nhất); (b) balloon từng leo ~350k/phút ở đầu boot (live 00:21–00:24Z, lúc fill thấp ~50%, load cao) và tiền lệ burst cuối #173 ~9.200 kB/s trong 3 s cuối (theo T5-229 §4) — một burst kiểu đó trong cửa mù 28 s về lý thuyết đủ tái ghim; (c) balloon đang trong chế độ ghim lặp lại (3 đợt trong 8 phút trước khi chết). **T5 kết luận KHÔNG GHIM (sơ bộ) trên cân bằng bằng chứng — parent quyết chính thức, có thể hạ xuống KHÔNG XÁC ĐỊNH ĐƯỢC nếu cho rằng cửa mù 28 s là quá rộng.**
- **Đối chiếu T9-230:** LIMITS của T9-230 chưa được viết lúc T5 đóng cờ (sampler T9-230 mới chạy từ 02:45Z trên #178) — đếm trên là ĐỘC LẬP từ log thô; xác nhận hoặc bất đồng của T9-230 sẽ nằm trong LIMITS của T9; parent/T10 đối chiếu lúc đóng 230.

## 7. Pin-cuối #178 — CHƯA XÁC ĐỊNH (boot còn sống; chỉ quan sát)

Boot #178 còn sống lúc T5 làm việc → pin-cuối KHÔNG xác định được. Quan sát tay của T5 (không phải sampler — chỉ 2 lần đọc rời rạc, KHÔNG thay thế sampler của T9-230):

- 02:46:26Z: Balloon **5.411.076 kB = 83,97% CEIL**, MemAvailable 463.740 kB.
- ~02:51Z (lúc verify v1): Balloon **2.059.068 kB = 31,95% CEIL**, MemAvailable 4.413.380 kB — balloon đã XẢ mạnh (~3,35M kB trong ~5 phút), cùng mẫu cưa răng như #177.
- ~02:57Z (lúc verify v3): Balloon **1.677.620 kB = 26,03% CEIL**, MemAvailable 4.938.244 kB — vẫn thấp, đang xả/đi ngang sau đợt leo đầu boot.
- **0 lần chạm CEIL do T5 quan sát trên #178** (chỉ 2 mẫu tay — không kết luận được gì về cả boot; sampler T9-230 chạy từ 02:45Z mới là nguồn chính, dữ kiện nằm trong LIMITS của T9-230).

## 8. Fold — kiểm lần thứ 18

Live ledger lúc fold (02:52Z): 1 dòng compacted, ts **1796118827**, added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #17), removed 0; sha256 `ed9bf64bda4c` (không đổi). Fold trên bản sao (host `os-intent-ledger.py`): → **byte-identical với ledger live (idempotent)**; re-fold byte-identical.

Ledger không đổi kể từ repair #173 (ts 1796118827 = thời điểm POSTBOOT #173 FLAG-WRITTEN 09:53:47Z 01/12) — qua 4 boot #174/#175/#176/#177/#178, không boot nào làm đổi tập ý định. **Chuỗi repair toàn cục GIỮ 10** (thêm #173 đợt 228; #175/#176/#177/#178 đều replay, #174 không đủ dữ kiện — không thêm).

**Ghi chú đếm:** brief ghi "fold #15 ở 229" — T5 đếm theo số lần kiểm (229 = lần 17, 230 = lần 18); trạng thái ledger và chuỗi repair mới là dữ kiện đứng, cả hai đều KHÔNG ĐỔI.

## 9. libevent + E-247 (quan sát, KHÔNG phán)

**libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 20 đo trực tiếp)**; `apt-cache policy`: Installed (none), Candidate (none), Version table rỗng. libevent-2.1-7t64 đã cài 2.1.12-stable-9ubuntu2.3.

**E-247 — TÁI DIỄN ĐÃ QUAN SÁT trên #177, T5 KHÔNG tự phán mở lại:** balloon chạm ĐÚNG CEIL 5 mẫu (chính 2 + live 3), 3 đợt ghim riêng biệt 01:45:44–01:53:05Z, avail lúc ghim 387–447k, load1 1,12–1,64 — cùng chữ ký với đợt 228 (E-247 đã ĐÓNG theo parent (i)-228). Hành vi xả sau ghim KHÁC đợt 228: xả về sàn 6.378.288 kB (98,98%) thay vì đúng SAG−1 (6.247.216 kB). Trên #178, balloon đang cưa răng (84% → 32% trong ~5 phút, §7) — theo dõi tiếp thuộc T9-230. **Mở lại E-247 hay ghi E mới: parent quyết ở §14.2-229/230.**

**token_usage:** thuộc T2-230 (theo lệ) — T5 KHÔNG kiểm để tránh đếm trùng chuỗi (m).

## 10. W1 / DECODE

**W1: 0 vi phạm. DECODE: 0 vi phạm, 0 tự báo.**

- **DECODE-MEASURING MỞ lúc 02:51:52Z trong lúc T5 chạy verify** (P3-230 đang đo). Verify v1/v2 chỉ đọc từ đĩa + ghi ra `/tmp` (ngoài cây đo W1/DECODE) — KHÔNG có lần ghi nào vào repo-1/hidden_files trong lúc marker hiện. **Mọi lần ghi của T5 (LIMITS/.done/paths + copy evidence) đều chờ cửa đóng và kiểm gate 4 đường ngay trước mỗi lần ghi** (exec RIÊNG + nối `&&`, KHÔNG dùng `;`) — thời điểm kiểm ghi trong báo cáo cuối cho parent.
- W1: không có cửa nào trong lúc T5 làm việc (3 đường W1-ACTIVE vắng mọi lần kiểm; không có marker-t4-*). Daemon T9-230 append theo cadence (ram-sampler/b2watch) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5.
- Không có F-230-T5-x.

## 11. Nguồn đợt này — GAP §158 append hợp pháp; KHÔNG có sóng lật

- **Aggregate-229 KHÔNG đổi trong lúc T5 làm việc:** 26.025 B / `c2adba96` lúc mở (~02:38Z), lúc verify (02:51–02:52Z) và sau khi ghi cờ — kiểm lại sau ghi (xem §12).
- **GAP đổi 1 lần — append §158 HỢP PHÁP của T01-230:** 1.567.657 B / `21e7198c` (2.934 dòng, baseline lúc mở) → **1.578.739 B / `529fe9e2` (2.943 dòng)**; prefix 1.567.657 B đầu md5 vẫn `21e7198c`; phần thêm bắt đầu `\n## §158. Đợt 229`; §158 ghi rõ §14.2-229 TRỐNG lúc T01-230 kiểm ~02:45Z (khớp kiểm của T5) và tóm tắt tạm theo §14.1 của T10-229, chờ parent đính chính. **Đây là append hợp pháp — T5 KHÔNG dừng viết.**
- **KHÔNG có sóng lật nào trong lúc T5 làm việc:** ngoài append §158 có chủ đích của T01-230, không file nguồn nào khác đổi bất thường.

## 12. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND230_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND230_T5_LIMITS.md.done`, 0 B) + `hidden_files/round230-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round230-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round230-t5/` (`verify-t5-230.py` v3 + `verify-t5-230.out` 97 PASS/0 FAIL, ledger-now-230 + fold outputs, fold-idem-230, `POSTBOOT_PASS-e67a2f23-copy` 315 B / md5 `1de9f01e` — bản sao lưu cờ #177 trước khi T56-230 ghi đè bằng cờ #178).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round230-t5/stage-note-230.txt`.
- Kiểm ổn định sau khi ghi: aggregate-229 + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**

**Stage (ghi sau copy):** LIMITS mtime bản repo-1 lúc copy: 2026-12-04 02:58:14.361271487Z; .done mtime: 2026-12-04 02:58:14.371208392Z; paths md5 3994b7a7120598bad5b7a47c3236fac5 (73 B, 2 entry NUL-delimited); md5sum chạy TRÊN ĐƯỜNG repo-1 sau copy (LIMITS md5 lúc copy 94408155ad3cdc14e74b1af6b23ad890). Dòng này append sau copy nên mtime/md5 hiện tại của file mới hơn số ghi lúc copy — số cuối xem báo cáo T5-230 cho parent.
