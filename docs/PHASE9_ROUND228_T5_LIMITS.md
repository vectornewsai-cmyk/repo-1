# PHASE9_ROUND228_T5_LIMITS.md — Luồng REPLAY/FOLD (đợt 228)

**Luồng:** T5-228 (lần 1 — viết LIMITS; không redo).
**Boot:** #175 (btime 1796330077 = 20:34:37Z 03/12/2026, boot_id `19114ccf-…` — số hiệu đề xuất theo §156, parent quyết lúc đóng 228). Đợt mở trên #175; reboot #174 → #175 ngay trước giờ mở (~1 phút).
**Nguồn quyết (parent, run d7b65d91):** agg-227 BẢN PARENT **105.561 B / `c2ec0f08`**; GAP **1.549.162 B / `48ef7da2` / 2.919 dòng** (pre-§156). **Đã kiểm md5 aggregate-227 + GAP lúc 20:38Z (đầu đợt), 20:56Z và 21:01Z — aggregate KHỚP baseline; GAP chỉ đổi bởi append §156 HỢP PHÁP của T01-228 (xem §8).** Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG. KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết (trừ truy vấn token_usage §5, chỉ để ghi INFO).
**Verify:** `verify-t5-228.py` → **64/64 PASS, 0 FAIL** (chạy lần cuối 20:59:10Z; xem `hidden_files/round228-t5/verify-t5-228.out`). Lần chạy đầu 20:58:29Z FAIL 1 check do script đếm dòng text-mode trên apt log chứa ký tự CR trần của apt progress (732 thay vì 710) — đã sửa check sang đếm LF nhị phân (710 LF + 463 CR) và chạy lại 64/64.
**(q) theo brief điều phối:** T10-227 264→265; điều phối-227 = 266; parent-227 265→266 — T5 không kiểm độc lập chuỗi này, không phán. (Aggregate-227 (m) ghi parent-227 = 267 — đó là số SAU khi parent xác minh độc lập; T5 chỉ trích brief, không phán.)

## 1. Verdict chính thức: REPLAY #172 — REPLAY ĐẦY ĐỦ (172/172)

Boot `11d65114-…`, btime 1796109936 = 07:25:36Z 01/12/2026, chết 09:25:45Z, sống 7.209 s, ĐÃ XÁC NHẬN (marker 112 → 113, theo §14.2-227 bản parent). **Verdict chính thức đợt này: #172 là REPLAY ĐẦY ĐỦ — lần đầu tiên đủ trọn tập kể từ #167.** Bằng chứng (đếm lại độc lập từ bản đóng băng `round227-t56/` + chân live lấy từ `verify-t5-227.out` 71/71 PASS của T5-227 — #172 đã chết nên T5-228 KHÔNG đo live lại được, ghi rõ ranh giới):

- **Chân 1 — cửa sổ cài:** dpkg.log đóng băng 1.519 dòng md5 `ddde626d`; 2 dòng startup 07:26:22–23Z; cài đầu tiên 07:36:56Z (libaspell15) → cài cuối 07:38:43Z (libwebkitgtk-6.0-4) → triggers libc-bin cuối 07:38:44Z; **cửa sổ cài chỉ ~107 s** (cache .deb đã ấm).
- **Chân 2 — tập cài:** **172/172 gói của tập replay đầy đủ #167** (đếm độc lập từ bản đóng băng): **tập cài == tập #167 CHÍNH XÁC** (symdiff 0); **libgtk-4-media-gstreamer ĐÃ CÀI** — gói thiếu duy nhất ở #171 nay đủ; 0 gói ngoài tập #167; 3 upgrade.
- **Chân 3 — live == snapshot (đo live bởi T5-227 08:40Z 01/12, preserved 71/71 PASS — T5-228 KHÔNG đo lại):** live dpkg **956 dòng** (= 784 base + 172); live-172 == live-167 **CHÍNH XÁC** (symdiff 0 cả hai chiều); `/var/lib/hatch/os-intent/dpkg-state.txt` 956 dòng, tập == live dpkg.
- **Chân 4 — history (đo live bởi T5-227):** **52 phiên** trong history.log (tất cả 07:36:56–07:38:43Z); ledger libevent-2.1-7 (không candidate) KHÔNG BAO GIỜ được gọi tên (0 lần nhắc chính xác).
- **Chân 5 — POSTBOOT + watcher:** POSTBOOT_PASS-11d65114 **315 B / md5 `cd362ca6`**; **poll0 PASS** ("KET LUAN: DU DIEU KIEN chay WebKit"); **GST là thư mục thật (apt), KHÔNG phải symlink** — mẫu replay đầy đủ; **gst-inspect-1.0 CÓ MẶT** (đo live bởi T5-227); 269 .so; lists 30, cache 175 .deb. Watcher-227 v1 START 08:39:10Z pid 300071 — **KHÔNG có EARLY-REPAIR TRIGGER** trong phần v1 của log (dpkg.log không hề đóng băng trong suốt replay); **FLAG-WRITTEN 08:39:11Z mode `replay-day-du` poll=0 (old=`5a83b732`)**. POSTBOOT_PASS-5a83b732 mang sang md5 `0347e08f`.

**Verdict: #172 REPLAY ĐẦY ĐỦ.** Đủ mọi marker phân loại replay đầy đủ (tập cài == tập #167 chính xác, GST thật, gst-inspect có, FLAG poll=0 replay-day-du, live == snapshot). Khớp hoàn toàn quan sát sơ bộ của T5-227 §2 — **không đính chính nào**.

## 2. Verdict chính thức: REPLAY #173 — REPAIR (106/106 == tập repair #170)

Boot `ea6a7aec-…`, btime 1796117145 = 09:25:45Z 01/12/2026, chết trước 17:32:23Z 03/12, sống ≤ 201.998 s (~56,1 giờ — xem §3). **Verdict chính thức đợt này: #173 là REPAIR.** Bằng chứng (đếm lại độc lập từ bản đóng băng `round227-t56/`):

- **Chân 1 — host KHÔNG replay:** dpkg.log RESET 2 dòng 09:26:26Z, **giữ nguyên đúng 2 dòng tới 09:53:35Z** (đếm độc lập: 0 dòng dpkg nào trước 09:53:35 ngoài 2 dòng startup lúc reset); lúc watcher v2 respawn (09:27:12Z): cache 0, lists 5, gst_sys 0, 0 proc apt/dpkg. Khác hẳn #171/#172, nơi host replay chạy trong vài phút đầu đời.
- **Chân 2 — tập cài:** **106/106 gói == tập repair #170 CHÍNH XÁC** (đếm độc lập từ `dpkg-log-786-frozen-ea6a7aec.log`, 786 dòng, md5 `a2caa61f`); **thiếu toàn bộ 66 gói replay-only** (gồm libwebkitgtk-6.0-4, libgtk-4-1/4-bin/4-common, libgtk-4-media-gstreamer, libjavascriptcoregtk-6.0-1, gstreamer1.0-tools, gdb, ghostscript, imagemagick-…); **0 gói replay-only được cài (0/66)**; 0 gói ngoài tập #167; 3 upgrade; **0 dòng trong dpkg.log nhắc tới libgtk-4-media-gstreamer**. Cửa sổ cài **09:53:36–09:53:44Z (8 giây)** — toàn bộ 106 gói từ cache sau apt-get update/download 09:41–09:53Z.
- **Chân 3 — form-B lạnh trước repair:** `t5-postboot-repair-ea6a7aec.log`: check-only FAIL libs (thiếu 5: libevent/libEGL/libavif/libdw/libevdev), FAIL GST (thư mục `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` KHÔNG tồn tại; 0 plugin hệ thống vs 269 debroot), FAIL apt (thiếu 11 gói) → REPAIRED GST symlink lại → debroot (269 file) → apt-get update OK → REPAIRED apt (cài đủ 11) → RE-CHECK libs PASS. Boot lạnh hoàn toàn, không có gì của replay.
- **Chân 4 — POSTBOOT + watcher:** **EARLY-REPAIR TRIGGER 09:41:14Z** (boot_age 929 s ≥ 900 s + frozen 888 s ≥ 600 s + dpkg 2 dòng < 100 + 0 proc); `--repair` 09:41:14Z → 09:53:47Z (~12m33s; apt log 710 dòng LF + 463 CR do apt progress); **POSTBOOT #173 — FLAG-WRITTEN 09:53:47Z, mode `repair-som-quyet-h`, poll=1**; file `POSTBOOT_PASS` (hiện tại) **324 B / md5 `59f7723b`**; **poll1 exit=0** ("KET LUAN: DU DIEU KIEN chay WebKit"); **GST là SYMLINK → debroot** (mẫu repair — ngược với replay: thư mục thật); **gst-inspect-1.0 VẮNG** (T8-227 §1 — mẫu repair); poll1 verify byte-identical (md5 `422d845a` cả hai); marker `repaired-ea6a7aec` 0 B (09:41Z); dpkg 786, cache 109, lists 68, gst_sys 269; poll cuối watcher 10:47:24Z ổn định (786 dòng / `a2caa61f`).
- **Chân 5 — ledger không đổi tập:** ledger live added vẫn 173 (tập == #167 set + libevent-2.1-7 — tập Ý ĐỊNH, không phải tập cài thực tế); repair chỉ cài phần thiếu để đạt trạng thái đủ điều kiện WebKit, không cài lại toàn bộ tập ý định (xem §4).

**Verdict: #173 REPAIR.** Đủ mọi marker phân loại repair (host không replay, tập cài == tập repair #170 chính xác, 0 gói replay-only, FLAG poll=1 repair-som-quyet-h, GST symlink, gst-inspect vắng). Khớp hoàn toàn quan sát sơ bộ của T56-227 §2 / T5-227 — **không đính chính nào**. Đây là repair đầu tiên kể từ #170 (sau 2 replay #171/#172); **chuỗi repair toàn cục 9 → 10 (thêm #173)** — tiền lệ: 7 → 8 (thêm #168, đợt 224), 8 → 9 (thêm #170, đợt 225), GIỮ 9 (đợt 226–227, #171/#172 đều replay).

## 3. Pin-cuối #173 — UNDETERMINABLE (fail-closed)

**Kết luận chính thức đợt này: pin-cuối #173 KHÔNG XÁC ĐỊNH ĐƯỢC (fail-closed).** Bằng chứng + cửa mù:

- **Mẫu cuối quan sát được** (log đóng băng T9-227, đếm lại độc lập): chính + live **10:36:23–24Z 01/12 bal 6.441.420 kB = 99,96% CEIL** (avail 501.156 / 491.900 kB, load1 0,09) — **KHÔNG GHIM, thiếu 2.404 kB**. Diễn biến cuối: 6.258.660 (97,1%) @10:34:24Z → 6.353.740 (98,6%) @10:35:24Z → 6.441.420 (99,96%) @10:36:24Z — leo đơn điệu, ~27.580 kB trong 3 s cuối quan sát. **0 mẫu == CEIL trong 118 + 118 mẫu** (grep trực tiếp `balloon_kB=6443824` trên log đóng băng → 0).
- **Cửa mù: 10:36:31Z 01/12 → ~17:32:23Z 03/12 ≈ 55h55m52s (~55h56m)** — từ lúc T9-227 đóng băng log (kill daemon 10:36:31Z) tới lúc boot #174 bắt đầu (btime 1796319143 = 17:32:23Z 03/12). #173 sống ≤ 201.998 s (09:25:45Z 01/12 → 17:32:23Z 03/12 ≈ 56,1 giờ).
- **Quét nguồn độc lập** (cùng phương pháp T9-228 đã làm 20:42–20:50Z, T5-228 kiểm lại từng nguồn): (a) ram-sampler-FROZEN.log == ram-sampler.log (md5 `86c455f7`, 118 dòng: 48 mẫu #172 + 70 mẫu #173), mẫu cuối đúng 10:36:24Z; (b) `journalctl --list-boots` chỉ còn boot hiện tại 19114ccf — journal #173 đã mất (volatile), không còn đường nào đếm ngược; (c) grep `balloon_kB`/`MemAvailable`/`6443824` ngoài round227-t9: chỉ bản sao LIMITS trong round227-t10 + dòng lệnh trong ps snapshot của T4 (không có số đo) + round228-t9 (boot hiện tại, không phải #173); (d) T2-227/T7-227 LIMITS: 0 lần nhắc balloon; (e) replay-watch-227.log 231 dòng, entry cuối 10:47:24Z, chỉ poll dpkg — 0 dòng balloon/meminfo (kiểm trực tiếp); (f) P3/P4/T8-227 nhắc `ea6a7aec` chỉ để định danh boot, không có meminfo; (g) T5-227 §E-247: chỉ 3 điểm đo tay trên #172 (08:39–08:40Z), không điểm nào trên #173; (h) không còn daemon round227 nào sống sót sau đóng băng.
- **Chuẩn áp dụng:** cùng chuẩn fail-closed đã áp cho pin-cuối #171 (mù đuôi 7 phút 55 s → UNDETERMINABLE, T9-227 §2) và #170. Cửa mù #173 dài gấp ~424 lần #171 (55h56m / 7m55s). Giả thuyết "có thể đã ghim sau đóng băng" KHÔNG xác nhận cũng KHÔNG loại trừ được: balloon đang leo rất nhanh lúc mất quan sát (99,96%, +27.580 kB/3 s cuối) — nhưng ngoại suy KHÔNG phải bằng chứng (tiền lệ: #172 đã xả 96,9% → 78,6% CEIL trong ~1 phút đầu quan sát; chính #173 đã xả 79,7% → 68,1% rồi mới leo lại 99,96%).
- **Hệ quả: E-247 VẪN MỞ; chuỗi không-pin GIỮ 0** (theo T9-227 §2 — #173 không đủ chuẩn sạch: mù đầu đời ~98 s + còn sống lúc đóng băng + đang ở 99,96% CEIL chưa xả). **T9-228 đã kết luận sơ bộ độc lập cùng UNDETERMINABLE** (baseline-notes, điều tra 20:42–20:50Z) — KHỚP với kết luận độc lập của T5-228 trên bằng chứng của mình (không sao chép kết luận của T9).
- **Đính chính số:** #173 sống **201.998 s** (trừ trực tiếp hai btime 1796319143 − 1796117145) — KHÔNG phải 7.209 s (đó là tuổi thọ của #172; §156 đã đính chính) và KHÔNG phải ~201.758 s (baseline-notes của T9-228, lệch −240 s). T5-228 dùng 201.998 s.

## 4. Fold — kiểm lần thứ 16

Live ledger lúc fold (20:59Z): 1 dòng compacted, ts **1796118827**, added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #15), removed 0; sha256 `ed9bf64bda4c` (đổi từ `900f6e2c` do ts đổi). Fold trên bản sao (host `os-intent-ledger.py`): → **byte-identical với ledger live (idempotent)**; re-fold byte-identical.

**Ts đổi 1796097110 → 1796118827** (đúng thời điểm POSTBOOT #173 FLAG-WRITTEN 09:53:47Z — recorder compact lại cuối repair #173, khi dpkg-post-invoke cuối cùng hoàn tất). Tập added không đổi — chỉ ts đổi; đây là fold đầu tiên của trạng thái ledger mới (khác fold #13/#14/#15 vốn cùng ts 1796097110). Ghi chú: mtime ledger.jsonl là Dec 1 11:35 (không phải 09:53:47Z) — chênh lệch chưa giải thích được; nội dung mới là căn cứ fold, mtime không ảnh hưởng. (Số "Fold #14" trong (m)-227 bản parent là cách đếm của parent — T5 đếm theo lần kiểm: 12→13→14→15 các đợt 224–227, đợt này là lần thứ 16; parent/T10 quyết số ghi vào aggregate.)

**Chuỗi repair toàn cục 9 → 10 (thêm #173 — xem §2).**

## 5. libevent + token_usage

**libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 18 đo trực tiếp)**; `apt-cache policy`: Installed (none), Candidate (none), Version table rỗng. libevent-2.1-7t64 đã cài 2.1.12-stable-9ubuntu2.3 (cài lại ở cả #172 07:37:15Z và #173 09:53:36Z+ — theo dpkg log đóng băng hai boot).

**`agent.token_usage`: 0 dòng, min/max `created_at` NULL/NULL** (truy vấn `muse.db` mới lúc ~20:57Z 03/12/2026: `SELECT COUNT(*), MIN(created_at), MAX(created_at) FROM agent.token_usage`). **WIPE lần 2 VẪN TỒN TẠI (3.009 → 0, bảng trống) — KHÔNG có bằng chứng wipe lần 3** (bảng vẫn rỗng từ lần wipe 2; một lần wipe lại trên bảng đã rỗng thì không phân biệt được — ghi rõ giới hạn này, không khẳng định "wipe lần 3" hay "không có").

## 6. E-247 — đo rời rạc trên boot #175 + quan sát boot #175 (KHÔNG phải verdict)

**E-247 one-shot trên boot #175 (T9-228 sở hữu phép đo liên tục):** CEIL = 6.443.824 kB. Bốn điểm đo độc lập của T5 (đọc `/proc/meminfo`, cùng phương pháp T9): 20:45:52Z Balloon **2.949.112 kB = 45,8% CEIL** (MemAvailable 2.627.076 kB); 20:48:53Z Balloon **2.923.540 kB = 45,4% CEIL** (MemAvailable 2.336.776 kB); 20:56:29Z Balloon **3.413.120 kB = 53,0% CEIL** (MemAvailable 3.160.676 kB); 20:59:11Z Balloon **3.639.984 kB = 56,5% CEIL** (MemAvailable 2.007.600 kB). **KHÔNG GHIM CEIL ở bất kỳ điểm đo nào; balloon dao động 45–57% sau khi cài xong** (đã xả so với lúc cài). Đối chiếu sampler T9-228: 20:45:15Z 54,1% → 20:46:15Z 41,7% → 20:47:15Z 46,5% — cùng chiều, cùng thang (điểm tay 20:45:52Z 45,8% nằm giữa hai mẫu sampler kề) — phương pháp đo khớp. Đây là 4 điểm rời rạc, KHÔNG phải verdict liên tục — chuỗi không-pin + pin-cuối #175 thuộc T9-228/T9-229.

**Quan sát boot #175 (KHÔNG phải verdict — verdict chính thức thuộc T5-229):** dpkg.log **1.519 dòng, md5 `80538a0a`** — RESET theo reboot (dòng đầu 20:35:42 "startup packages configure"; trùng số dòng 1.519 với #172 nhưng md5 khác `ddde626d` do timestamp khác); cài **172/172 == tập #167 CHÍNH XÁC** (cài đầu 20:36:23Z libaspell15 → cài cuối 20:38:05Z libwebkitgtk-6.0-4); live dpkg **956 dòng == live-167 CHÍNH XÁC** (symdiff 0); dpkg-state.txt 956 dòng, tập == live (md5 `009d4eb4` khác `2d94df68` của #172 — file ghi cả version; chênh md5 chưa đối chiếu được do không có bản sao đóng băng dpkg-state.txt của #172 — chỉ ghi nhận, không ảnh hưởng tập); **gst-inspect-1.0 CÓ MẶT; GST thư mục thật; 269 .so**. Boot #175 (btime 1796330077, boot_id `19114ccf-…`) — số hiệu đề xuất #175 theo §156 (parent quyết lúc đóng 228). Boot #174 (`e89d21fc`, btime 1796319143 = 17:32:23Z, sống 10.934 s = 3h02m14s) KHÔNG có T01 survey trong đời và KHÔNG có POSTBOOT (tiền lệ #169: không xác nhận chính thức, chỉ đánh số theo chuỗi).

## 7. W1 / DECODE

**W1: 0 vi phạm. DECODE: 0 vi phạm, 0 tự báo.**

- Lúc mở đợt (20:38–20:45Z): cả 8 đường marker vắng. **Cửa DECODE-MEASURING mở ~20:46–20:56Z (P3-228)** — T5 CHỜ, không ghi gì trong lúc marker hiện: waiter kiểm 30 s/lần, **GATE-CLEAR 20:56:22Z** sau 15 lần kiểm (~7 phút). Mọi lần ghi của T5 (script verify 20:58:29Z + chạy lại 20:59:10Z sau khi sửa check; LIMITS/.done/paths ~21:01Z) đều kiểm gate 8 đường ngay trước mỗi lần ghi (nối gate + chạy nặng bằng `&&`, KHÔNG dùng `;`) — vắng cả 8 đường mỗi lần.
- W1: không có cửa nào trong lúc T5 làm việc (T4-228 chưa mở cửa lúc T5 đóng cờ — kiểm lại lúc viết LIMITS 21:01:11Z, vắng cả 4 đường W1). Daemon T9-228 append theo cadence (ram-sampler/b2watch) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5.
- Không có F-228-T5-x. (F-227-P2-1 — vi phạm DECODE do nối lệnh `;` thay vì `&&` — T5-228 dùng `&&` cho mọi lần nối gate + chạy nặng trong đợt này.)

## 8. Nguồn đợt này — GAP §156 append HỢP PHÁP; KHÔNG có sóng lật trong lúc T5 làm việc

**GAP đổi đúng 1 lần trong lúc T5 làm việc — append §156 HỢP PHÁP của T01-228:** GAP 1.549.162 B / `48ef7da2` (baseline lúc mở, 2.919 dòng) → **1.555.669 B / `6eb7fcdf` (2.926 dòng)** lúc ~20:56Z; prefix 1.549.162 B đầu md5 vẫn `48ef7da2`; phần thêm = 6.507 B bắt đầu `## §156. Bổ sung sau §155 — survey 2 boot mới + mở đợt 228 (04/12/2026, lượt cron 03:35 +07 04/12 — run d7b65d91…)`; tổng = baseline + 6.507. Nội dung §156: số hiệu đề xuất #174/#175; đính chính #173 sống 201.998 s; đính chính dòng cuối §155 (đợt 228 thực mở trên boot #175, không phải #174); trạng thái mở đợt 228 (12/12 luồng đã spawn). **Đây là append hợp pháp theo luật dừng trong brief — T5 KHÔNG dừng viết.** Lưu ý: thư mục `round228-t01/` chưa tồn tại lúc T5 kiểm (20:56Z) nên T5 không đối chiếu được với file `section156.md` riêng — xác minh từ chính GAP (prefix + header §156 + tổng số), đủ theo tiền lệ T5-227 §7 (đợt đó có section154.md để đối chiếu; đợt này không có — ghi rõ khác biệt này).

**KHÔNG có sóng lật nào trong lúc T5 làm việc (20:38–21:01Z):** aggregate-227 giữ nguyên 105.561 B / `c2ec0f08` qua 3 lần kiểm (20:38Z, 20:56Z, 21:01Z); GAP chỉ đổi bởi append §156 hợp pháp trên. MEMORY.md / AGENTS.md không dùng làm nguồn — không kiểm md5 chúng (theo brief).

## 9. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND228_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND228_T5_LIMITS.md.done`, 0 B) + `hidden_files/round228-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round228-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round228-t5/` (`verify-t5-228.py` + `verify-t5-228.out` 64 PASS/0 FAIL, ledger-now-228 + fold outputs, fold-idem-228).

**KHÔNG PUSH.**
