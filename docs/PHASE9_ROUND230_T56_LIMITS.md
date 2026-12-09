# T56-230 — WATCHER / POSTBOOT #178 + PRUNE 101 + REDO

## §0. Nguồn đã kiểm (lúc mở đợt, trước khi viết gì + kiểm lại trước khi viết cờ)

| Nguồn | Lúc mở (~02:43Z) | Lúc đóng cờ (~02:51Z) | Kết luận |
|---|---|---|---|
| aggregate-229 (§14.2-229) | 26.025 B / `c2adba96` (§14.2 TRỐNG) | **26.025 B / `c2adba96`, mtime 02:31:11Z — KHÔNG ĐỔI** (§14.2 vẫn TRỐNG) | Parent CHƯA đóng 229; dùng §12/§13 của T10-229 làm bàn giao theo brief |
| GAP | 1.567.657 B / `21e7198c` / 2.934 dòng (§157) | **1.578.739 B / `529fe9e2` / 2.943 dòng** (§158) | T01-230 viết §158 lúc ~02:45–02:47Z — HỢP PHÁP theo brief (§158 thuộc T01-230) |
| MEMORY.md | (không dùng làm nguồn quyết — xem §0.1) | — | — |

### §0.1. Không có sóng lật trong đợt 230 tới lúc đóng cờ T56

- Aggregate-229 KHÔNG đổi (26.025 B / `c2adba96`, mtime 02:31:11Z giữ nguyên từ lúc brief tới lúc đóng cờ). GAP đổi +11.082 B / +9 dòng đúng bằng §158 của T01-230 (02:47:05Z) — T01-230 ghi rõ §158 viết tạm theo §14.1 của T10-229, parent đính chính lúc đóng 229/230; §155/§156/§157 nguyên vẹn (đã đọc đuôi GAP, §157 còn đủ + đính chính parent).
- T01-230 §158 xác nhận độc lập: §14.2-229 TRỐNG khi kiểm ~02:45Z; không có reboot mới kể từ 01:54:33Z; survey #178 khớp T56 (btime/boot_id/journal/dpkg `69a595e3`/marker `cb7102c0`).
- Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết cho (q) (chỉ dùng brief + §158 của T01-230 để xác minh provenance).

**Verdict: CHẤP NHẬN.** Watcher-230 chạy, POSTBOOT #178 đã ghi + xác minh độc lập, prune 101 XONG 2 file, REDO sau reboot VẪN HỎNG (unit mất — xem §7).

## §1. Watcher-230 + POSTBOOT #178 (mới)

- **Watcher-230: pid 163651, START 02:46:57Z, boot #178.** Spawn ~4 phút sau khi nhận brief (handoff giao 09:43:10 +07 = 02:43:10Z) — nhanh. Khoảng không-watcher 229→230 = **52m04s** (poll cuối watcher-229 v2 01:54:53Z → START watcher-230 02:46:57Z) — dài vì đợt 230 mở muộn sau reboot #178 (01:54:33Z) + T56 nhận brief muộn, không phải vì spawn chậm; replay của host đã xong từ 02:09:11Z.
- **POSTBOOT #178 — FLAG-WRITTEN 02:46:58Z**, mode `replay-day-du`, poll=0. File `hidden_files/round230-t56/POSTBOOT_PASS`: **315 B, md5 `97df827d`**. Nội dung: `boot 82de4239-39c8-4f07-a689-31c28de49855 (btime 2026-12-04 01:54:33Z; watcher-230) — replay-day-du: dpkg 1519 dong; cache 175 .deb; lists 71; postboot PASS poll0 doc lap exit 0 luc 2026-12-04T02:46:58Z; POSTBOOT_PASS moi ghi 2026-12-04T02:46:58Z poll=0 (replay-day-du); co cu e67a2f23 luu POSTBOOT_PASS-e67a2f23`.
- **Poll0 #178: exit=0 (hoàn tất 02:46:58Z — ngay poll đầu, dpkg đã đóng băng từ 02:09:11Z nên stable=1 ngay).** PASS wrapper K1, PASS libs (đủ 5), PASS GST (isomp4 + libav; 269 plugin hệ thống = 269 debroot), PASS apt (đủ 11 gói WebKit/GST, kể cả libevdev2) — **KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit**. Log: `t5-postboot-poll0-82de4239.log` (790 B).
- **Verify độc lập #178 (T56 chạy lại check-only 02:47:53Z): exit=0**, KẾT LUẬN đủ điều kiện WebKit — byte-identical với poll0 gốc (cả hai 790 B, md5 `4468a9f2`). Log: `t5-postboot-poll0-verify-230-82de4239.log`.
- **Cờ cũ #177 giữ nguyên** tại `POSTBOOT_PASS-e67a2f23` (315 B, md5 `1de9f01e` — khớp đúng md5 POSTBOOT_PASS #177 đợt 229); cờ #176 giữ tại `POSTBOOT_PASS-ff7da2af` trong `round229-t56` (315 B / `e24660b3`); cờ #175 giữ tại `POSTBOOT_PASS-19114ccf` (315 B / `77fac86a`).
- **dpkg.log #178: 1519 dòng, md5 `69a595e3`, mtime 02:09:11Z** (bản sao frozen `dpkg-log-1519-frozen-82de4239.log`, md5 khớp live, ghi 02:48:08Z). Host replay CÓ chạy trên #178: dpkg.log reset 01:55:21 "startup packages configure" (btime +48 s — lần thứ 4 liên tiếp reset 1.519 dòng, md5 khác mỗi boot); apt history nhiều entry 02:07:30–02:09:11Z (os-intent replay-reset, cài emacsen-common/aspell/enchant-2/gstreamer… + libwebkitgtk-6.0-4 + xdg-dbus-proxy). Cache 175, lists 71 (xem F-230-T56-3), gst_sys 269.
- **Replay #178 = REPLAY (quan sát sơ bộ — verdict chính thức thuộc T5-230).** Tổng thời gian boot → cờ: 52m25s (01:54:33Z → 02:46:58Z — dài vì đợt 230 mở muộn sau reboot + T56 nhận brief muộn, không phải vì replay chậm; replay của host xong từ 02:09:11Z).
- **Watcher còn sống lúc đóng cờ** (pid 163651, poll ổn định dpkg 1519/`69a595e3`, 0 W1-SKIP). Watcher chỉ sống trong đợt 230 (END 05:35:51Z); T56-231 PHẢI spawn watcher-231 kịp thời sau 05:35:51Z. Việc T8-230 dùng POSTBOOT #178 làm gate thuộc LIMITS của luồng đó.

## §2. Boot #174/#175/#176/#177/#178 — tóm tắt trạng thái cờ

- **#174: KHÔNG có POSTBOOT** — nợ, không khôi phục được (tiền lệ #169). Số hiệu #174/#175 ĐÃ XÁC NHẬN theo §14.2-228 (m) bản parent.
- **#175: POSTBOOT PASS 21:11:32Z** (poll0, 315 B / `77fac86a`, đợt 228). Cờ giữ tại `round229-t56/POSTBOOT_PASS-19114ccf`.
- **#176: POSTBOOT PASS 23:43:01Z** (poll0, 315 B / `e24660b3`, đợt 229). Cờ giữ tại `round229-t56/POSTBOOT_PASS-ff7da2af`.
- **#177: POSTBOOT PASS 00:01:46Z** (poll0, 315 B / `1de9f01e`, đợt 229). Cờ giữ tại `round230-t56/POSTBOOT_PASS-e67a2f23`.
- **#178: POSTBOOT PASS 02:46:58Z** (poll0, 315 B / `97df827d`, đợt này). Số hiệu #178 là MỚI (parent quyết lúc đóng 230 — đề xuất theo chuỗi).
- **#174 là boot duy nhất trong chuỗi #174–#178 chưa có POSTBOOT.** Tổng boot không-cờ toàn cục theo LIMITS-229 §2 là 37 (sau #176); T56-230 không tự đếm lại tổng toàn cục — để T10-230/parent xác nhận.

## §3. Prune 101 — XONG 2 phần (queue 60 → 58)

| Phần | File | mtime | Mốc 168h | Xóa lúc | Queue |
|---|---|---|---|---|---|
| 1 | `cooldown-t01-round198` | 2026-11-27 00:16:30.865750Z | 2026-12-04 00:16:30Z | 2026-12-04T02:48:23Z | 60 → 58 |
| 2 | `cooldown-t8-round198` | 2026-11-27 01:59:07.088822Z | 2026-12-04 01:59:07Z | 2026-12-04T02:48:23Z | 60 → 58 |

- **Cả hai file đều ĐÃ quá mốc khi xóa** (kiểm mtime trên đĩa trước khi xóa; cả hai mốc rơi trong đợt 229 — đúng nhịp thường lệ như prune 100 đợt 229 xóa 2 file có mốc rơi trong đợt 228). Xóa trực tiếp trong CÙNG lệnh với gate-check (guard-then-act): W1 vắng cả 3 đường, DECODE vắng, 0 attempt-230, lock cuối `t8-round229 RELEASED hold_s=181` 01:22:22Z, boot `82de4239` khớp; gate kiểm lại ngay trước khi ghi 3 file prune-txt. Bằng chứng: `prune-deleted.txt` (2 dòng `removed ...`), `prune-candidates.txt`, `prune-time.txt` (02:48:23Z). **Queue cuối đợt: 58.**
- **TỒN ĐỌNG — 21 file khác vẫn quá mốc** (danh sách đầy đủ như LIMITS-229 §3, không đổi: t8-round185; t0/t8-round186; t0/t8-round187; t0/t8-round188; t0/t8-round189; t01/t8-round191; t01/t8-round192; t01/t8-round193; t01/t8-round194; t01/t8-round195; t01/t8-round196). T56-230 CHỈ xóa file brief chỉ định theo nhịp, KHÔNG xóa tồn đọng — theo quyết GIỮ NHỊP của điều phối.
- **Chênh lệch queue −1 (F-230-T56-4):** cuối đợt 229 queue 59; từ đó +2 file mới (`cooldown-t4` 00:28:30Z, `cooldown-t8-round229` 01:22:22Z) = 61 kỳ vọng, nhưng đĩa chỉ có 60 trước prune 101. Không có dòng xóa nào trong `vite-lock-v2.log`; nguyên nhân chưa xác định — xem §7. Số đếm đợt 229 KHÔNG viết lại; queue trên đĩa sau prune 101 = 58.

## §4. Số đứng — xác minh độc lập từ `vite-lock-v2.log`

| Chỉ số | Lúc mở (02:43Z) | Lúc đóng (~02:51Z) | Thay đổi |
|---|---|---|---|
| TICKET | 1.135 | 1.135 | 0 |
| ACQUIRED | 1.123 | 1.123 | 0 |
| RELEASED | 1.109 | 1.109 | 0 |
| COOLDOWN | 531 | 531 | 0 |
| **STALE-LOCK** | **14** | **14** | 0 |
| STALE-TICKET | 1 | 1 | 0 |

- **STALE đứng = 14** (chỉ STALE-LOCK), GIỮ nguyên so với đợt 229. ACQ−REL = 1.123 − 1.109 = **14 ✓**. Thay đổi so với lúc T56-229 đóng cờ: +10/+10/+10/+5 (các chu kỳ lock T4/T8 đợt 229, 00:16–01:22Z). 0 chu kỳ lock mới trong đợt 230 tới lúc đóng cờ T56 (sự kiện lock cuối: `t8-round229 RELEASED hold_s=181` 01:22:22Z — không có lock đang giữ).
- Marker boot `~/.config/vcut-persistence-marker` **không đổi** (md5 `cb7102c0cd6ea296759d9a5293159492`, 239 B — khớp T01-225 §10 / T56-226 §3 / T56-227 §4 / T56-228 §4 / T56-229 §4 / GAP §156/§157/§158).
- **(A) 59 / green-suite 87 — GIỮ** (không có chạy sạch 120/120 mới nào trên #178 để làm căn cứ +1 — tiền lệ 211; T56 không chạy harness).

## §5. ENOSPC thô — prefreeze, FINAL thuộc T2

### #178 (đang chạy)

- T56 đếm: **43 dòng @ 02:49:43Z** (dòng đầu 01:56:27Z = btime +114 s; dòng cuối lúc đếm 02:48:50Z). Đối chiếu: T01-230 §158 đếm 39 dòng @ 02:44:10Z — khớp nhịp (39 → 43 trong ~5,5 phút). **Tất cả đều là `home-assistant-ensure.service`** (0 dòng ngoài service này). Đây là số thô prefreeze lúc đóng cờ T56; FINAL #178 thuộc T2-230.
- **Tự đính chính phương pháp:** lần đếm đầu của T56 trong đợt này dùng mẫu `enospc` cho 0 dòng — SAI mẫu (journal ghi "No space left on device", không chứa chuỗi "enospc"); đã đếm lại đúng mẫu "No space left on device" = 43 dòng. Xem F-230-T56-5.

### #177 (chết 01:54:33Z — journal MẤT theo reboot)

- Số thô cuối cùng của T56-229: **22 dòng @prefreeze 01:53:45Z**. FINAL #177 thuộc T2-230 (xem (m)-229: ENOSPC #177 = 22 @prefreeze).

### #176 (chết 23:50:43Z — journal mất)

- Số thô cuối cùng của T56-229: **104 dòng @ 23:47:56Z**. FINAL #176 KHÔNG đếm lại được từ journal; T2-230 quyết (kỳ vọng UNDETERMINED nếu không có observer khác — fail-closed).

### #175/#174 (chết 21:38:58Z / 20:34:37Z — không đếm được)

- FINAL #175/#174 thuộc T2-230 (xem LIMITS-229 §5).

## §6. Kỷ luật W1 / DECODE — 0 cửa W1, 0 cửa DECODE trong đợt 230 tới lúc đóng cờ T56

- **W1: 0 cửa** (không có file W1-ACTIVE nào xuất hiện ở cả 3 đường tại mọi lần kiểm: 02:43Z, 02:46:57Z, 02:47:53Z, 02:48:08Z, 02:48:23Z ×2, 02:50:37Z; watcher log 0 W1-SKIP-SUMMARY, chỉ 1 dòng FLAG-WRITTEN).
- **DECODE: 0 cửa** (không có file DECODE-MEASURING nào xuất hiện tại mọi lần kiểm trên).
- **Mọi lần ghi/việc nặng của T56 trong đợt (kèm trạng thái gate):** (1) mkdir + sed script watcher 02:43Z — gate sạch ✓; (2) sửa header script watcher (2 lần muse.edit) 02:44–02:45Z — gate sạch ✓ (kiểm 02:43Z, không có marker nào xuất hiện giữa các lần ghi; watcher chưa spawn nên không có log nào bị ảnh hưởng); (3) spawn watcher-230 02:46:57Z — gate sạch ✓; (4) verify poll0 #178 02:47:53Z — gate sạch ✓; (5) bản sao frozen dpkg.log #178 + cập nhật marker redo 02:48:08Z — gate sạch ✓; (6) prune 101 xóa 2 file 02:48:23Z — gate sạch ✓ (đủ 4 điều kiện + kiểm lại gate trước khi ghi prune-txt); (7) viết LIMITS này — phát sau kiểm gate 02:50:37Z ✓; (8) .done + paths — gate kiểm lại trước khi ghi ✓. **0 lần chạy việc nặng nào phát ra trong lúc marker hiện; 0 lần ghi trễ gate.**
- **Chuỗi (nền cho 230 — parent phán ở §14.2-229; T56 không tự phán):** W1 **0** sau (g)-228 (F-228-T7-1 + F-228-T56-1(2) VI PHẠM → chuỗi 1 → 0); 0 vi phạm W1 mới trong đợt 229 tới lúc T56-229 đóng cờ (các ứng viên F-229-T4-8/9/10 chờ §14.2-229); 0 vi phạm W1 mới trong đợt 230 tới lúc đóng cờ T56. DECODE riêng **9** sau (h)-228 (F-228-P1-2 ×2 + F-228-T56-1(1) VI PHẠM → chuỗi 6 → 9); đếm theo luật đứng 9 → 10 hoặc 9 → 11 tùy F-229-T2-1/F-229-T4-17 (§14.2-229 quyết); 0 vi phạm DECODE mới trong đợt 230 tới lúc đóng cờ T56.

## §7. Findings mới

- **F-230-T56-1 — REDO sau reboot VẪN HỎNG: unit systemd KHÔNG TỒN TẠI (xác minh lần 2 trong đợt).** Kiểm lúc mở đợt (02:43Z) + kiểm lại sau spawn watcher (02:48Z): `systemctl is-enabled t56-redo-after-reboot.service` → "not-found" (exit 4); không có file unit nào trong `/etc/systemd/system/`, `/usr/lib/systemd/system/`, hay symlink trong `multi-user.target.wants/`; `systemctl list-unit-files | grep t56` trống. Đây là lần thứ 2 liên tiếp unit được xác nhận mất (F-229-T56-1). **T56-230 KHÔNG tự cài lại unit** (fail-closed, parent quyết — như brief). Marker `t56-redo-request` thì còn nguyên và đã được T56-230 cập nhật cho round230 (md5 `08dee792` → `2c69b879`, BOOT8 `82de4239`, END 1796362551, ROUND_DIR/SCRIPT round230-t56) — nếu unit được khôi phục, marker đã sẵn sàng cho reboot tiếp theo trong đợt. Script redo `hidden_files/t56-redo-after-reboot.sh` còn nguyên. Nợ: parent quyết cài lại unit (T56-231 có thể cài theo lệnh rõ ràng) + test sống lại ở reboot tiếp theo.
- **F-230-T56-2 — Khoảng không-watcher trong đợt 230 = 52m04s (reboot #177→#178 + đợt mở muộn).** Watcher-229 v2 (pid 15902) poll cuối 01:54:53Z, chết theo reboot (btime #178 01:54:33Z — poll cuối ghi 20 s SAU btime mới). Watcher-230 (pid 163651) START 02:46:57Z. Khoảng trống dài chủ yếu vì đợt 230 mở muộn (brief giao 02:43:10Z, reboot đã xảy ra 01:54:33Z); T56 spawn trong ~4 phút sau khi nhận brief. Nếu REDO hoạt động, khoảng trống đã chỉ còn ~1–2 phút.
- **F-230-T56-3 — Lệch đồng hồ lúc reboot (mẫu lặp lại lần 3).** Ba reboot gần nhất đều cho poll cuối của watcher cũ ghi SAU btime của boot mới: #175→#176 lệch 11 s (21:39:09Z vs 21:38:58Z); #176→#177 lệch 24 s (23:51:07Z vs 23:50:43Z); #177→#178 lệch 20 s (01:54:53Z vs 01:54:33Z). Journal của boot mới bắt đầu đúng ở mốc poll cuối (first entry #178 = 01:54:52Z, btime +19 s; /proc/1 start 01:54:51.75Z theo F-229-T56-3). Giải thích khả dĩ nhất (như F-229-T56-3): đồng hồ VM nhảy lùi ~11–24 s lúc reboot. Hệ quả thực hành: đo khoảng không-watcher từ poll cuối (không từ btime), và đừng dùng btime để suy ra giờ chết chính xác của watcher cũ tới từng giây. Không ảnh hưởng số liệu đo nào khác.
- **F-230-T56-4 — lists count nhảy 37 → 71 trên #178 (chưa giải thích được, không chặn postboot).** Trên #176/#177 lists = 37; trên #178 lists = 71 (gồm 30 file Translation). Không có `apt-get update` nào trong apt history trên #178 (InRelease mtimes 03/12 19:57/22:28/22:30 — không refresh); apt history chỉ có các entry os-intent replay-reset install 02:07:30–02:09:11Z. Cơ chế chưa xác định (có thể replay khôi phục đủ tập lists từ baseline). Postboot PASS không phụ thuộc lists count (kiểm package đã cài) — không ảnh hưởng verdict. Ghi nhận để T2/T5 đối chiếu nếu cần.
- **F-230-T56-5 — Chênh lệch queue −1 không giải thích được (xem §3).** Cuối 229 queue 59 + 2 file mới = 61 kỳ vọng, đĩa chỉ có 60 trước prune 101. Không có dòng xóa nào trong `vite-lock-v2.log` (log chỉ ghi TICKET/ACQUIRED/RELEASED/COOLDOWN, không ghi xóa file); không có snapshot thư mục queue lúc 00:03Z để đối chiếu file nào đã mất. Khả năng: T56-229 đếm 61 lúc 00:03Z đã lệch, hoặc 1 file cooldown đã bị hệ lock dọn/ghi đè trong lúc T56-229 đóng cờ. T56-230 KHÔNG viết lại số đợt 229; queue trên đĩa sau prune 101 = 58 (đếm trực tiếp).
- **F-230-T56-6 — Tự đính chính mẫu đếm ENOSPC (T56 tự báo cáo; 0 ảnh hưởng số liệu cuối).** Lần đếm ENOSPC đầu trong đợt này dùng `grep -ci enospc` cho 0 dòng — sai mẫu vì journal ghi "No space left on device" (không chứa chuỗi "enospc"). Đã đếm lại đúng mẫu ngay trong cùng lượt: 43 dòng @ 02:49:43Z, khớp nhịp với T01-230 §158 (39 dòng @ 02:44:10Z). Số 0 ban đầu KHÔNG được dùng ở đâu khác.
- **F-230-T56-7 — Boot sống ngắn liên tiếp (chuỗi kéo dài: #174 10.934 s, #175 3.861 s, #176 7.905 s, #177 7.430 s).** Bốn reboot trong ~8,5 giờ (17:32Z → 20:34Z → 21:38Z → 23:50Z 03/12 → 01:54Z 04/12). Tần suất reboot cao bất thường so với giai đoạn ổn định trước (boot #173 sống 201.998 s ≈ 56,1 giờ). Nguyên nhân host-side, chưa xác định — nợ điều phối/host. Hệ quả trực tiếp: watcher chết 3 lần trong 3 đợt liên tiếp; POSTBOOT phải làm lại mỗi boot; FINAL ENOSPC liên tục mất journal. **KHÔNG có reboot mới trong đợt 230 tới lúc đóng cờ T56** (boot vẫn #178, btime 1796349273, boot_id `82de4239-…` khớp mọi lần kiểm 02:43–02:50Z).
- **Nợ .done đợt 226 — NHẮC LẠI, chưa có quyết mới:** (q)-226 ghi ".done của P1/T56/T9 tồn tại trên đĩa nhưng không có trong paths file của chính luồng". Đợt 230 này T56 nộp đủ cả `.done` trong paths (2 entry: LIMITS + docs .done) theo tiền lệ 227/228/229.
- **5 script T4-227 MẤT KHỎI repo-1 — nhắc lại từ (o)-228:** nợ T4-230/điều phối push (T4-230 copy lại từ `hidden_files/round227-t4/` + xác minh md5 trong cửa marker sạch, theo giao §158); không thuộc T56.

## §8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND230_T56_LIMITS.md` (size/md5/mtime bản repo-1 xem báo cáo cuối của T56-230 cho điều phối — T10 md5 độc lập lúc đóng sổ).
- `.done`: `hidden_files/round230-t56/.done` (0 B) + `docs/PHASE9_ROUND230_T56_LIMITS.md.done` (0 B).
- Paths: `phase9-round230-t56.txt` (NUL-delimited, 2 entry: LIMITS + docs .done).
- Evidence tại `hidden_files/round230-t56/`: `POSTBOOT_PASS` (#178, 315 B / `97df827d`), `POSTBOOT_PASS-e67a2f23` (#177, 315 B / `1de9f01e`), `replay-watch-230.sh` + `replay-watch-230.log` (poll ổn định dpkg 1519/`69a595e3`, 1 FLAG-WRITTEN, 0 W1-SKIP), `dpkg-log-1519-frozen-82de4239.log` (1519 dòng / `69a595e3`), `t5-postboot-poll0-82de4239.log` + `t5-postboot-poll0-verify-230-82de4239.log` (790 B, byte-identical, md5 `4468a9f2`), `prune-deleted.txt` + `prune-candidates.txt` + `prune-time.txt`, `nohup.log`.
- REDO: `hidden_files/t56-redo-after-reboot.sh` (còn nguyên) + `hidden_files/t56-redo-request` (md5 `2c69b879`, đã cập nhật round230: BOOT8 `82de4239`, END 1796362551) + **unit `/etc/systemd/system/t56-redo-after-reboot.service` KHÔNG TỒN TẠI (xem F-230-T56-1)**.

## §9. (q) — chuỗi đếm (theo brief đợt 230 + (q)-229 của T10; §14.2-229 vẫn TRỐNG — parent chưa xác nhận)

T10-230 trước 269 → sau 270; điều phối-230 = 271; parent-230 trước 271 → sau 272.

**Căn cứ:** (q)-229 của T10: T10-229 trước 268 → sau 269; điều phối-229 = 270; parent-229 trước 270 → sau 271 (chờ parent xác nhận lúc đóng 229 — §14.2-229 vẫn TRỐNG khi T01-230 kiểm ~02:45Z và khi T56-230 đóng cờ). T10-230 trước = T10-229 sau = 269. **KHÔNG dùng** §14.1 (q) của T10-229 làm nguồn chính ngoài chuỗi đã nêu **hay** §7 của aggregate-226 (T7-226, xem F-228-T56-4 — đã biết sai −3).

Không push GitHub.
