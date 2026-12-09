# PHASE9_ROUND229_T5_LIMITS.md — Luồng REPLAY/FOLD (đợt 229)

**Luồng:** T5-229 (lần 1 — viết LIMITS; không redo).
**Đợt:** 229 = đợt thứ 39 theo hướng mới, Editing Core — Audio Mixer. Mở lượt cron 06:35 +07 04/12/2026.
**Boot:** mở trên #176 (btime 1796333938 = 21:38:58Z 03/12/2026, boot_id `ff7da2af-…`); reboot #176 → #177 lúc 23:50:43Z TRONG LÚC T5 làm việc (xem §3/§4/§6). Boot #177 (btime 1796341843, boot_id `e67a2f23-…`) — chỉ quan sát, KHÔNG verdict (thuộc T5-230).
**Nguồn quyết (parent, §14.2-228 — 19 bullet (a)–(s), aggregate-228 bản parent 70.124 B / `3bac7015`):** parent đã viết §14.2-228 TRONG LÚC T5 làm việc (23:53:58Z) — baseline lúc mở của brief (aggregate-228 46.426 B / `7d049c85`, §14.2 TRỐNG) đã được thay thế bằng bản parent; xem §8. **Đợt 228 = ĐỢT SẠCH THỨ 20** (provenance); tổng điền sẵn GIỮ 32. **E-247 ĐÓNG** (parent (i)-228 — chứng minh bằng quan sát trực tiếp). Boot #174/#175 ĐÃ XÁC NHẬN, #176 MỚI (parent (m)-228). **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết** (trừ trích dẫn parent (f)/(m) đã xác minh qua muse.db — ghi rõ nguồn).
**Verify:** `verify-t5-229.py` (v2) → **64/64 PASS, 0 FAIL** (chạy lần cuối 00:06:38Z; xem `hidden_files/round229-t5/verify-t5-229.out`). Lần chạy v1 23:53:34Z FAIL 18 check — toàn bộ do reboot #176→#177 lúc 23:50:43Z (live dpkg.log reset; aggregate-228/GAP đổi bởi parent trong lúc chạy) + 1 lỗi kỳ vọng của T5 (cửa sổ cài #175 — xem §1); đã sửa thành v2 và chạy lại 64/64.
**(q) theo brief điều phối:** T10-229 trước 268 → sau 269; điều phối-229 = 270; parent-229 trước 270 → sau 271 — T5 không kiểm độc lập chuỗi này, không phán. (Parent-228 = 270, lần thứ 270 liên tiếp — §14.2 (p)-228.)

## 1. Verdict sơ bộ: REPLAY #175 — REPLAY ĐẦY ĐỦ (172/172)

Boot `19114ccf-…`, btime 1796330077 = 20:34:37Z 03/12/2026, chết 21:38:58Z, sống 3.861 s, ĐÃ XÁC NHẬN (parent (m)-228). **Verdict sơ bộ đợt này: #175 là REPLAY ĐẦY ĐỦ.** Verdict chính thức thuộc parent lúc đóng 229. Bằng chứng (đếm lại độc lập từ bản đóng băng `round228-t56/` + chân live của T5-228 — #175 đã chết nên T5-229 KHÔNG đo live lại được, ghi rõ ranh giới):

- **Chân 1 — cửa sổ cài:** dpkg.log đóng băng 1.519 dòng md5 `80538a0a`; 2 dòng startup 20:35:42–43Z; cài đầu tiên 20:36:23Z (libaspell15) → cài cuối 20:38:04Z (libwebkitgtk-6.0-4); **cửa sổ cài ~101 s** (cache .deb đã ấm).
- **Chân 2 — tập cài:** **172/172 gói của tập replay đầy đủ #167** (đếm độc lập từ bản đóng băng): **tập cài == tập #167 CHÍNH XÁC** (symdiff 0); **libgtk-4-media-gstreamer ĐÃ CÀI**; 0 gói ngoài tập #167; 3 upgrade.
- **Chân 3 — live == snapshot (đo live bởi T5-228 20:45–20:59Z 03/12, preserved 64/64 PASS — T5-229 KHÔNG đo lại):** live dpkg **956 dòng** (= 784 base + 172); live-175 == live-167 **CHÍNH XÁC** (symdiff 0); dpkg-state.txt 956 dòng, tập == live (md5 `009d4eb4`).
- **Chân 4 — POSTBOOT + watcher:** POSTBOOT_PASS-19114ccf **315 B / md5 `77fac86a`** (cờ gốc ở `round228-t56/POSTBOOT_PASS`, bản sao giữ tại `round229-t56/POSTBOOT_PASS-19114ccf`, md5 khớp); **poll0 PASS** ("KET LUAN: DU DIEU KIEN chay WebKit"); poll0 verify byte-identical (md5 `b7b3a3ac` cả hai); **GST là thư mục thật (apt), KHÔNG phải symlink** — mẫu replay đầy đủ; **gst-inspect-1.0 CÓ MẶT** (đo live bởi T5-228); 269 .so; lists 37, cache 175 .deb. Watcher-228 START 21:11:32Z pid 47939 — **FLAG-WRITTEN 21:11:32Z mode `replay-day-du` poll=0 (old=`ea6a7aec`)**; **KHÔNG có EARLY-REPAIR TRIGGER**; poll cuối 21:39:09Z ổn định (1519 dòng / `80538a0a`); watcher chết theo reboot #175→#176, không có dòng END (cùng mẫu watcher-227 v2, F-228-T56-2).
- **Chân 5 — history:** 52 phiên trong history.log của #175 (cùng mẫu #172) — đã mất theo reset ở boot #176 (xem §2: history.log reset theo reboot).

**Verdict: #175 REPLAY ĐẦY ĐỦ (sơ bộ).** Đủ mọi marker phân loại replay đầy đủ (tập cài == tập #167 chính xác, GST thật, gst-inspect có, FLAG poll=0 replay-day-du, live == snapshot). Khớp hoàn toàn quan sát sơ bộ của T5-228 §6 và parent (l)-228 ("#175 sơ bộ giống REPLAY") — **1 đính chính nhỏ: cài cuối 20:38:04Z, không phải 20:38:05Z** (20:38:05Z là dòng triggers libc-bin; T5-228 §6 ghi 20:38:05Z — lệch 1 s, không ảnh hưởng verdict).

## 2. Verdict sơ bộ: REPLAY #174 — KHÔNG ĐỦ DỮ KIỆN (và đính chính chân history.log)

Boot `e89d21fc-…`, btime 1796319143 = 17:32:23Z 03/12/2026, chết ~20:34:37Z, sống 10.934 s, ĐÃ XÁC NHẬN (parent (m)-228). **Verdict sơ bộ đợt này: #174 KHÔNG ĐỦ DỮ KIỆN để phân loại FULL/REPAIR.** Bằng chứng (kiểm độc lập):

- **KHÔNG có bản đóng băng dpkg.log nào:** tìm theo tên file `*e89d21fc*` trên `round227-t56/`, `round228-t56/`, `round227-t5/`, `round228-t5/`, `round227-t9/`, `round228-t9/`, `round227-t10/` — trống hoàn toàn. Không có file nào nhắc tới `e89d21fc` trong `round227-t10/` hay `round227-coord-verify/`.
- **KHÔNG có POSTBOOT:** không có file `POSTBOOT_PASS-e89d21fc` ở `round228-t56/` hay `round229-t56/`.
- **Journal đã mất (volatile):** `journalctl --list-boots` chỉ còn boot hiện tại (#177 — sau reboot 23:50:43Z; lúc T5 mở đợt chỉ còn #176).
- **KHÔNG có watcher nào bao phủ đời #174:** watcher-227 v2 poll cuối 10:47:24Z 01/12 → watcher-228 START 21:11:32Z 03/12 — khoảng trống 58h24m08s (dài nhất từng ghi, parent (n)-228).
- **ĐÍNH CHÍNH CHÂN HISTORY.LOG (phát hiện mới của T5-229):** T56-228 §10 và parent (l)-228 viết "apt history.log 03/12 có 0 entry trong khung 17:32–20:34Z — host KHÔNG replay trên #174". **Chân này KHÔNG đủ sức chứng minh, vì history.log RESET THEO REBOOT — T5-229 chứng minh trực tiếp trên 3 boot liên tiếp:** (a) lúc 23:49:07Z (trên #176), history.log chỉ có đúng 52 phiên, TẤT CẢ 21:56:57–21:59:31Z (cửa sổ cài #176) — **0 phiên 20:xx: các phiên của #175 (20:36–20:38Z) đã biến mất**; (b) sau reboot #176→#177, history.log chỉ còn các phiên của #177 (23:52:34–23:58:42Z, 52 phiên) — **các phiên của #176 cũng biến mất**; (c) không có `history.log.1.gz` nào. Vì reset xóa cả phiên của boot trước, số 0 entry trong khung 17:32–20:34Z đúng cả khi #174 có replay (bị reset ở boot #175 20:34:37Z xóa) lẫn khi không có — **không phân biệt được hai trường hợp**. T5-229 ghi rõ điểm này, **KHÔNG lật quyết của parent** — FINAL #174 thuộc parent/T2-229 (parent (l)/(c)-228 đã giao), parent quyết với đầy đủ bằng chứng này.
- **Bối cảnh bổ sung (không phải bằng chứng phân loại):** parent (f)-228 đính chính cơ chế OUTAGE — "host chết cùng boot #174" là KHÔNG CHÍNH XÁC: cell còn sống trên #174 tới 20:34:37Z (parent tự chạy exec thành công 18:24:03Z/18:24:52Z trong lúc đóng đợt 227); nguyên nhân khoảng lặng scheduler 18:15:34Z→20:34:37Z CHƯA XÁC ĐỊNH. T7-228: không có event scheduler nào trong khoảng lặng (gap 8.403,727 s, OUTAGE #13 đã xác nhận).

**Verdict: #174 KHÔNG ĐỦ DỮ KIỆN (sơ bộ).** Không có nguồn sống nào còn lại để đếm lại tập cài — dpkg.log, history.log, journal đều đã mất theo 2 lần reboot sau đó. Tiền lệ #169: không xác nhận chính thức, chỉ đánh số theo chuỗi.

## 3. Verdict sơ bộ: REPLAY #176 — REPLAY ĐẦY ĐỦ (172/172, có 1 khoảng trống bằng chứng đã ghi rõ)

Boot `ff7da2af-…`, btime 1796333938 = 21:38:58Z 03/12/2026, chết 23:50:43Z, sống 7.905 s, ĐÃ XÁC NHẬN (parent (m)-228; chết trong lúc T5 làm việc — xem dưới). **Verdict sơ bộ đợt này: #176 là REPLAY ĐẦY ĐỦ.** Verdict chính thức thuộc parent lúc đóng 229. Bằng chứng:

- **Chân live BẢO LƯU (T5-229 đo live 23:47Z, TRƯỚC reboot 23:50:43Z — dpkg.log đã reset nên KHÔNG đo lại được):** dpkg.log **1.519 dòng, md5 `03b05d79`**; **172 installs** (cài đầu 21:56:57Z libaspell15 → cài cuối 21:59:32Z libwebkitgtk-6.0-4; cửa sổ ~155 s); live dpkg **956 dòng**; **gst-inspect-1.0 CÓ MẶT; GST thư mục thật (không symlink); 269 .so**. Các số này khớp từng số với quan sát của T01-229 §157 (được parent (r)-228 chấp nhận: dpkg.log 1.519 dòng md5 `03b05d79` @ 23:43–23:44Z) và với watcher-229 (init 1519/`03b05d79`, poll ổn định tới 23:46:33Z).
- **Chân POSTBOOT + watcher (còn trên đĩa, kiểm lại độc lập):** POSTBOOT #176 — **FLAG-WRITTEN 23:43:01Z, mode `replay-day-du`, poll=0 (old=`19114ccf`)**, do T56-229 làm TRONG lúc T5 chạy (sau khi brief giao — brief ghi "POSTBOOT #176 CHƯA CÓ", nay ĐÃ CÓ; ghi rõ nguồn + thời điểm). File `POSTBOOT_PASS-ff7da2af` **315 B / md5 `e24660b3`** (cờ hiện tại `POSTBOOT_PASS` nay giữ cờ #177 — xem §6). Poll0 PASS ("KET LUAN: DU DIEU KIEN chay WebKit"); poll0 verify byte-identical (md5 `e2c29015` cả hai); **GST thư mục thật (apt)**. Watcher-229 START 23:43:00Z pid 75933 — **KHÔNG có EARLY-REPAIR TRIGGER**; 0 dòng balloon/meminfo.
- **KHOẢNG TRỐNG BẰNG CHỨNG (ghi rõ, không giấu):** (1) **KHÔNG có bản đóng băng dpkg.log nào của #176** (chỉ có watcher log nhắc md5 `03b05d79`; T56-229 chỉ đóng băng log của #177 — xem §6); (2) **đối chiếu tập cài == tập #167 (symdiff 0) KHÔNG được tính live trước reboot** — verify v1 chạy 23:53:34Z, SAU khi dpkg.log đã reset (lúc đó live log chỉ còn 34 installs của #177). Verdict dựa trên: 172 installs + 1.519 dòng + cửa sổ + gói đầu/cuối giống hệt mẫu #172/#175 + live 956 + gst-inspect + GST thật + 269 .so + POSTBOOT poll0 replay-day-du. Mọi marker đều khớp mẫu replay đầy đủ; chỉ thiếu phép đối chiếu tập trực tiếp. **Đây là verdict SƠ BỘ — parent quyết chính thức lúc đóng 229, có thể chấp nhận hoặc hạ cấp.**
- **Lưu ý (m)-228:** parent (m) ghi "POSTBOOT #176 CHƯA CÓ (nợ T56-229)" — đó là trạng thái lúc parent soạn §14.2 (trước 23:43:01Z); T56-229 đã hoàn thành trong đợt 229 — trạng thái mới thay thế, không phải lỗi của parent.

**Verdict: #176 REPLAY ĐẦY ĐỦ (sơ bộ, với khoảng trống bằng chứng trên).** Nếu parent chấp nhận cả #175 lẫn #176: chuỗi replay đầy đủ liên tiếp #172 → #175 → #176 (gián đoạn bởi #173 REPAIR và #174 không đủ dữ kiện).

## 4. Pin-cuối #176 — KHÔNG GHIM (boot đã chết trong lúc T5 làm việc — nay đủ dữ kiện để kết luận)

**Kết luận sơ bộ đợt này: pin-cuối #176 = KHÔNG GHIM.** Boot chết 23:50:43Z (btime boot #177 = 1796341843; #176 sống 7.905 s). Lúc mở đợt boot còn sống nên brief ghi CHƯA XÁC ĐỊNH — nay boot đã chết và dữ kiện cuối đời đầy đủ, T5 kết luận theo dữ kiện hiện có (verdict chính thức thuộc parent lúc đóng 229). Bằng chứng (đếm lại độc lập từ log sampler của T9-229 + mẫu tay của T5):

- **Sampler chính T9-229 (`round229-t9/ram-sampler.log`, 9 mẫu trên #176, 23:42:53–23:50:54Z):** 70,7% → 28,0% → 6,7% → 4,6% → 3,6% → 9,6% → 15,6% → 21,5% → **27,6% CEIL**. **0 mẫu == CEIL** trong 9 mẫu; **max 4.559.152 kB = 70,7% CEIL @23:42:53Z**; **mẫu cuối 1.780.992 kB = 27,6% CEIL @23:50:54Z**. Balloon đang XẢ sau đợt ghim 22:19–22:32Z (đợt 228), chạm đáy 3,6% @23:46:54Z rồi leo lại chậm ~390k kB/phút.
- **Mẫu tay của T5 (23:49:25Z, đo live trên #176):** Balloon **1.256.704 kB = 19,5% CEIL** (MemAvailable 3.803.032 kB) — nằm giữa hai mẫu sampler kề (15,6% @23:48:54Z, 21,5% @23:49:54Z), phương pháp đo khớp.
- **Dị thường đồng hồ 11 s (ghi rõ, không ảnh hưởng verdict):** mẫu sampler cuối ghi 23:50:54Z, tức 11 s SAU btime của boot mới (23:50:43Z). `sampler.sh` đọc TS + boot_id tươi mỗi vòng lặp, nên dòng này là lần đọc thật trên #176 — đồng hồ wall-clock đã lùi ~11 s khi reboot (đồng bộ giờ host). Mẫu được lấy trong vòng vài giây trước khi chết dù hiểu theo cách nào. Từ 27,6% mà chạm CEIL trong ≤11 s cần ~424.000 kB/s — gấp ~46 lần burst nhanh nhất từng thấy (#173: ~9.200 kB/s trong 3 s cuối) và gấp ~4.000 lần nhịp leo lúc đó (~107 kB/s). **Kết luận KHÔNG GHIM là chắc chắn.**
- **Đối chiếu với T9-229:** kết luận này do T5 tính độc lập từ log sampler của T9-229 (dữ liệu của T9, phép đếm của T5 — không sao chép kết luận của T9). **LIMITS của T9-229 chưa được viết lúc T5 đóng cờ (dự kiến đóng băng ~01:55Z)** — xác nhận hoặc bất đồng của T9-229 sẽ nằm trong LIMITS của T9; parent đối chiếu lúc đóng 229. T5-229 KHÔNG chờ T9 vì dữ kiện #176 đã đầy đủ và đóng băng (boot đã chết — không còn mẫu #176 mới nào nữa).
- **Hệ quả:** E-247 đã ĐÓNG theo parent (i)-228 — pin-cuối #176 không còn là điều kiện của E-247. Chuỗi không-pin GIỮ 0 (pin đã quan sát đợt 228; pin-cuối #176 KHÔNG GHIM không tạo chuỗi mới — tiền lệ: chuỗi chỉ đếm boot sạch không-pin theo chuẩn T9; parent quyết nếu cần).

## 5. Fold — kiểm lần thứ 17

Live ledger lúc fold (00:06Z): 1 dòng compacted, ts **1796118827**, added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #16), removed 0; sha256 `ed9bf64bda4c` (không đổi). Fold trên bản sao (host `os-intent-ledger.py`): → **byte-identical với ledger live (idempotent)**; re-fold byte-identical.

Ledger không đổi kể từ repair #173 (ts 1796118827 = thời điểm POSTBOOT #173 FLAG-WRITTEN 09:53:47Z 01/12) — qua 3 boot #174/#175/#176/#177, không boot nào làm đổi tập ý định. **Chuỗi repair toàn cục GIỮ 10** (thêm #173 đợt 228; #175/#176 đều replay, #174 không đủ dữ kiện — không thêm).

## 6. libevent + quan sát boot #177 (KHÔNG phải verdict) + E-247 sau khi đóng

**libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 19 đo trực tiếp)**; `apt-cache policy`: Installed (none), Candidate (none), Version table rỗng. libevent-2.1-7t64 đã cài 2.1.12-stable-9ubuntu2.3.

**Boot #177 — QUAN SÁT, KHÔNG verdict (thuộc T5-230):** boot_id `e67a2f23-…`, btime 1796341843 = 23:50:43Z 03/12/2026. Host replay chạy 23:52:34–23:58:42Z (~368 s — chậm hơn #176's 155 s): **172 installs, tập == #167 CHÍNH XÁC** (đối chiếu live bởi T5-229 lúc 00:06Z, trước khi viết LIMITS — dpkg.log 1.519 dòng md5 `211bb078`); live dpkg 956; 52 phiên history.log. **POSTBOOT #177 ĐÃ CÓ** — FLAG-WRITTEN 00:01:46Z 04/12, mode `replay-day-du`, poll=0 (old=`ff7da2af`); cờ hiện tại `POSTBOOT_PASS` md5 `1de9f01e`; poll0 verify byte-identical. **Bản đóng băng dpkg.log #177 ĐÃ CÓ:** `round229-t56/dpkg-log-1519-frozen-e67a2f23.log`, 112.599 B / md5 `211bb078`, 1.519 dòng (khớp live — đóng băng đúng). Watcher-229 sống qua reboot nhờ respawn của T56-229 (poll #177 1519/`211bb078` ổn định). T9-229 sampler respawn 23:53Z.

**E-247 sau khi đóng (quan sát thêm, không phải verdict):** balloon #177 lúc 00:07:30Z = 3.903.720 kB = 60,6% CEIL (đang leo trong lúc cài — cùng mẫu các boot trước). E-247 ĐÃ ĐÓNG theo parent (i)-228; T9-229 theo dõi tái diễn nếu có (nợ T9-229, xem (s)-228).

**token_usage:** thuộc T2-229 (kiểm lần 5, theo (s)-228) — T5 KHÔNG kiểm để tránh đếm trùng chuỗi (m).

## 7. W1 / DECODE

**W1: 0 vi phạm. DECODE: 0 vi phạm, 0 tự báo.**

- Lúc mở đợt (23:41–23:53Z): **cửa DECODE-MEASURING MỞ** (P3-229 đang đo — marker `hidden_files/DECODE-MEASURING` hiện từ lúc mở tới ~23:59Z). T5 KHÔNG ghi gì trong lúc marker hiện: mọi thao tác nặng (verify v1 23:53:34Z, v2 00:06:38Z) chỉ ghi ra `/tmp` (ngoài cây đo W1/DECODE) và chỉ đọc từ repo/hidden_files. **GATE-CLEAR 23:59:29Z** (marker vắng; kiểm lại 00:05:29Z, 00:06:38Z, 00:07:30Z — vắng cả 4 đường mỗi lần). Mọi lần ghi của T5 (LIMITS/.done/paths + copy evidence ~00:0xZ) đều kiểm gate 4 đường ngay trước mỗi lần ghi (exec RIÊNG + nối `&&`, KHÔNG dùng `;`).
- W1: không có cửa nào trong lúc T5 làm việc (3 đường W1-ACTIVE vắng mọi lần kiểm; không có marker-t4-*). Daemon T9-229 append theo cadence (ram-sampler/b2watch) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5.
- Lưu ý: reboot #176→#177 lúc 23:50:43Z giết watcher-229 + sampler T9-229 + driver P3-229 (marker DECODE vẫn còn trên đĩa sau reboot cho tới khi P3 dọn/kết thúc pass — T5 chỉ chờ marker vắng, không tự gỡ). T56-229 respawn watcher + POSTBOOT #177 (00:01:46Z); T9-229 respawn sampler 23:53Z.
- Không có F-229-T5-x.

## 8. Nguồn đợt này — parent viết §14.2-228 + GAP §157 trong lúc T5 làm việc; KHÔNG có sóng lật

**Aggregate-228 đổi 2 lần trong lúc T5 làm việc — CẢ HAI đều là thao tác của parent (đã xác minh, KHÔNG phải sóng lật):**
- 46.426 B / `7d049c85` (baseline lúc mở, §14.2 TRỐNG) → 70.124 B / `a60e71e4` (trạng thái giữa lúc viết, T5 bắt gặp lúc 23:53:34Z) → **70.124 B / `3bac7015`** (bản cuối, mtime 23:53:58Z). Cùng độ dài vì parent sửa "T01-229: GAP §158" → "T01-230: GAP §158" bằng muse.edit (3 ký tự → 3 ký tự) — **chính parent ghi trong `round228-parent-verify/PARENT-NOTE.md`** ("Swap §14.2-228 bằng `write142-228.py` … sau sửa … `3bac7015` — cùng độ dài, chỉ đổi md5"). T5 đã đọc toàn bộ §14.2 bản cuối (19 bullet (a)–(s)) và trích dẫn trong LIMITS này. Bản giữa `a60e71e4` không còn bản sao — chênh lệch nội dung với bản cuối không xác định được, nhưng bản cuối là bản parent đã ký (PARENT-NOTE.md + §14.2 khớp nhau).
- **GAP đổi 1 lần — append §157 HỢP PHÁP + ghi chú đính chính của parent:** 1.555.669 B / `6eb7fcdf` (2.926 dòng, baseline lúc mở) → **1.567.657 B / `21e7198c` (2.934 dòng)**; prefix 1.555.669 B đầu md5 vẫn `6eb7fcdf`; phần thêm bắt đầu `## §157.`; cuối file có ghi chú đính chính do parent viết trực tiếp. §157 do T01-229 viết 23:44Z theo §14.1 của T10 (ghi rõ KHÔNG phải quyết parent); parent CHẤP NHẬN + append đính chính (xem (r)-228). **Đây là append hợp pháp — T5 KHÔNG dừng viết.**
- **KHÔNG có sóng lật nào trong lúc T5 làm việc:** ngoài 2 thay đổi có chủ đích của parent trên, không file nguồn nào khác đổi bất thường. T5 kiểm lại aggregate-228 + GAP sau khi ghi cờ (xem §9).

## 9. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND229_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND229_T5_LIMITS.md.done`, 0 B) + `hidden_files/round229-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round229-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round229-t5/` (`verify-t5-229.py` v2 + `verify-t5-229.out` 64 PASS/0 FAIL, ledger-now-229 + fold outputs, fold-idem-229).
- Kiểm ổn định sau khi ghi: aggregate-228 + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
