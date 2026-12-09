# PHASE 9 — ROUND 206 — T56: INFRA / WATCHER / LOCK — LIMITS

**Đợt:** 206. **Luồng:** T56 — infra/watcher + POSTBOOT_PASS + lock + suite + marker.
**Trạng thái:** ĐÃ ĐÓNG. Watcher-206 đang chạy (pid 49109, START 11:39:30Z, boot fc4892ae, END 14:35:51Z). POSTBOOT_PASS #140 ĐÃ CÓ cờ (replay-day-du, poll=0, verify độc lập byte-identical). **KHÔNG CÓ repair #139** (ledger không đổi, T5-206 verify 38/38 PASS khớp độc lập). **#140 KHÔNG GIẾT holder** (chuỗi 15 → 16 đề xuất). Suite 9/9 × 6 trên #140 (chuỗi 86 → 87 đề xuất). **T56 0 vi phạm W1 đợt này** (không có W1 nào mở trong lúc T56 làm việc — xem §9(p)).
**Kết quả chính:** MỘT REBOOT trong đợt — #140 (btime 11:13:26Z, giết watcher-205 pid 27359; khoảng không-watcher 1.564 s, ngắn hơn nhiều so với 7.717 s đợt 205). Host replay ĐẦY ĐỦ trên #140 nhưng NHANH (xong 11:17:42Z, boot+4m16s — xem F-206-T56-2). T4-206 còn poll-wait lúc T56 đóng (poll #10 11:47:00Z, load1 2,01, gate chưa mở — chưa có attempt #74). Prune 80 HOÃN (xem §7). Marker 88 → 89 nếu #140 xác nhận (T01-206 đề xuất).

**Nguồn quyết DUY NHẤT:** aggregate 205 THẬT `docs/PHASE9_ROUND205_LIMITS.md` (74.724 B, md5 ba445baa, §14.2 parent đính chính lượt handoff 18:19 +07 28/11/2026 — đợt 205 ĐIỀN SẴN thứ 20); aggregate 204 THẬT 53.362 B, md5 9e93a3cc, §14.2 SẠCH (lần sạch thứ mười). KHÔNG trích bản giả aggregate 204 (57.310 B, md5 140c0a53) — đã cách ly tại `hidden_files/round204-fabricated-0904Z/`. Quyết dùng: (c) POSTBOOT #139 CÓ (b2), #138 không cờ, tổng boot không cờ 33 → 34; (e) #139 XÁC NHẬN, marker 87 → 88; (i) holder 13 → 15, (A) 54, suite 85 → 86; (k) replay #139 FULL, không repair #136/#137/#138; (r)(8) T56-206 respawn watcher + POSTBOOT boot mới + kiểm repair #139.
**Nguồn đọc:** `docs/PHASE9_ROUND205_T56_LIMITS.md`, `docs/PHASE9_ROUND206_T01_LIMITS.md` (13.994 B, md5 c0bc1fa3), `docs/PHASE9_ROUND206_T5_LIMITS.md` (20.100 B, md5 22006f77), `hidden_files/round206-t56/`, `hidden_files/round206-t5/`, `hidden_files/round206-t4/poll-t4.log`, `hidden_files/round206-t01.done`, `round206-t5.done`, `/var/lib/hatch/os-intent/ledger.jsonl`.
**Hạn cờ:** ~14:00Z 28/11/2026. **Hạn cứng:** 14:35:51Z (END watcher-206). **Đóng T56:** ~11:48Z.

## §0. Trạng thái lúc mở (~11:37Z 28/11)

- Boot hiện tại lúc mở: `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`, btime 1795864406 = 11:13:26Z (#140 ứng viên). Không có `round-in-progress.md` (gate sạch — kiểm lúc mở 11:37Z).
- Watcher-205 ĐÃ CHẾT (chết theo reboot 11:13:26Z; ps ~11:37Z: 0 process watcher/replay-watch). Khoảng không-watcher: 11:13:26Z → START watcher-206 11:39:30Z = **1.564 s** (26m04s — tính bằng python, không tính tay; bài học F-204-T56-10). Không có reboot nào trong khoảng (chính #140 là reboot giết watcher-205).
- Trạng thái lúc spawn: REPLAY HOST ĐÃ XONG (dpkg.log 1.510 dòng, md5 3a8f682f, mtime 11:17:42Z; apt history: libwebkitgtk-6.0-4 cài 11:17:40–11:17:42Z; 0 apt/dpkg đang chạy; cache 174; lists 37; dpkg -l 961; live 956; webkit 2). Ổn định từ 11:17:42Z (~22 phút trước spawn).
- Marker kiểm lại lúc mở 11:38Z: `/home/hatch/.config/vcut-persistence-marker`, 239 B, md5 cb7102c0, mtime 2026-11-20 11:39:47Z — **SỐNG QUA BOOT #138 + #139 + #140**.
- Ledger lúc mở: 1 dòng, 3.107 B, md5 1218397e — không đổi từ #139.

## §1. Timeline + Watcher + POSTBOOT_PASS

### §1.1 Timeline (giờ UTC 28/11/2026)

- 09:14:10Z — btime boot #139 (f05ecfa6). 09:37:01Z — POSTBOOT #139 CÓ (watcher-205). 10:35:50Z — dòng lock cuối (t8-round205 RELEASED, hold 233 s).
- **11:13:26Z — btime boot MỚI fc4892ae (REBOOT #140 — xem §1.3).** 11:13:44Z — journal first entry + wtmp begins. 11:14:21Z — dpkg.log bắt đầu ghi lại; 11:17:42Z — replay xong (dpkg 1.510).
- 11:39:30Z — watcher-206 START (pid 49109, boot fc4892ae). 11:39:31Z — REPLAY_DONE → postboot poll0 exit=0 → FLAG-WRITTEN #140 (replay-day-du poll=0).
- 11:40:04Z — verify độc lập #140 exit=0, byte-identical (xem §1.4). 11:41:16Z — suite #140 START (pgid 71271); 11:45:07Z — SUITE-DONE 9/9 × 6.
- 11:47:26Z — T56 đóng (watcher vẫn sống, poll đều 30 s, dpkg 1.510 md5 3a8f682f, gst 269, cache 174, lists 37).

### §1.2 Watcher-206 (spawn)

- Script tạo mới bằng generator `hidden_files/round206-t56/gen-watcher-206.py` từ `round205-t56/replay-watch-205.sh` (thay DIR → round206-t56, OLD_T5_DIR → round205-t56, LOG → replay-watch-206.log, END_EPOCH → 2026-11-28 14:35:51 UTC, token REPLAY-WATCH-206/watcher-206; header viết lại cho 206 — xem F-206-T56-0; bash -n OK; generator tự kiểm tra token 205 còn sót — 0 sót chức năng; chỉ còn nhắc lịch sử trong comment header).
- Giữ SUA F-201-T56-1 (write_flag bỏ qua khi cờ cũ cùng boot — ALREADY-PASS; khởi động kiểm tra cờ cũ cùng boot → done=1 ngay). Fix CHƯA KÍCH HOẠT đợt này (cờ cũ #139 khác boot).
- **Spawn: START 11:39:30Z, pid 49109, boot fc4892ae, END 14:35:51Z.** INIT: dpkg 1.510 dòng, md5 3a8f682f, mtime 11:17:42Z, cache 174, lists 37, gst_sys 269, apt=[] (replay đã xong).
- Spawn bằng đường dẫn TUYỆT ĐỐI (`nohup bash /abs/path/replay-watch-206.sh > nohup.log 2>&1 & disown` — F-167-T5-2); verify độc lập bằng ps + START line + poll đầu (11:39:30Z, apt=[]). Không lỗi spawn đợt này (khác 205: phiên exec báo lỗi `head` sai cwd — lần này không dùng `head` tương đối).
- Watcher-206 vẫn SỐNG lúc T56 đóng (11:47:26Z, elapsed ~7:56); poll đều 30 s, dpkg 1.510 md5 3a8f682f, gst 269, cache 174, lists 37. Chỉ 1 FLAG-WRITTEN trong log (11:39:31Z), 0 ALREADY-PASS.

### §1.3 REBOOT 11:13:26Z (#140) + REPLAY ĐẦY ĐỦ + POSTBOOT_PASS #140

- **Bằng chứng reboot #140:** boot_id mới `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`; btime 1795864406 = **11:13:26Z** (uptime -s khớp 11:13:26; journal list-boots chỉ còn idx 0 = fc4892ae, first 11:13:44Z); wtmp begins 11:13:44Z. Gap #139 → #140 = **7.156 s** (1h59m16s). T01-206 XÁC NHẬN 9 nguồn tươi 11:41Z (round206-t01.done + LIMITS T01-206 §2) — số hiệu #140 đứng, parent quyết (e)-206.
- **HOST REPLAY ĐẦY ĐỦ trên #140, NHANH (F-206-T56-2):** từ boot (11:13:26Z) tới xong 11:17:42Z = boot+4m16s (đợt #139 mất ~23 phút tới DONE 09:37:01Z). dpkg.log ghi lại từ 11:14:21Z ("startup packages configure") tới 11:17:42Z (trigproc libc-bin); toàn bộ 1.510 dòng đều ngày 2026-11-28; apt history: 6 Start-Date cuối 11:17:25–11:17:40Z, cài libwebkitgtk-6.0-4 (2.52.6) + xdg-dbus-proxy, End 11:17:42Z. Lists 3 → 37 (lúc mở đã 37); GST 0 → 269 (lúc mở đã 269). Ổn định từ 11:17:42Z (0 apt/dpkg, md5 3a8f682f không đổi qua 11:39–11:47Z, 16+ poll watcher).
- **REPLAY_DONE 11:39:30Z → postboot poll0 exit=0 (hoàn tất 11:39:31Z) → FLAG-WRITTEN 11:39:31Z mode replay-day-du poll=0** (old=f05ecfa6; cờ cũ #137 backup thành `POSTBOOT_PASS-f05ecfa6`, md5 9e793f32 — khớp cờ #139).
- **Hồ sơ #140 (giống #139/#137/#131/#128, KHÁC #133/#134/#135):** dpkg.log **1.510 dòng**, md5 3a8f682f (khác #139: 63e28345 — nội dung ghi khác nhau, cùng số dòng); dpkg -l **961 dòng**; cache **174**; lists **37** (giống #139); GST là **thư mục thật (apt)** 269=269 (isomp4 + libav đủ); **libwebkitgtk-6.0-4 CÓ** (ii 2.52.6-0ubuntu0.24.04.2 + libjavascriptcoregtk-6.0-1; ldconfig -p grep webkit = 1). Replay đầy đủ khôi phục cả webkit. **Caveat đề xuất: (b2)** (replay đầy đủ, không caveat — như #139/#137/#131/#128, parent (c)-201).
- **Verify độc lập #140: exit=0**, log `t56-postboot-independent-fc4892ae.log` md5 **75f801a6** — **byte-identical với poll0 log của watcher** (8 dòng: PASS wrapper K1, 5/5 lib, GST thư mục thật 269=269 isomp4+libav, 11/11 apt, KẾT LUẬN ĐỦ ĐIỀU KIỆN). dpkg md5 3a8f682f không đổi trước/sau (1.510 dòng) — verify chỉ đọc.
- **Chạy khi KHÔNG có cửa sổ (b) nào của T4 mở:** T4-206 còn poll-wait lúc verify 11:40:03Z (poll #1 11:40:03Z load1 3,80, gate đóng); W1-ACTIVE không tồn tại (kiểm cả hai đường + find toàn cục); windows.md T4-206 CHƯA TỒN TẠI lúc verify. Verify chỉ đọc (postboot check-only, không dùng lock, không chạm dpkg/apt). Verify 11:40:03Z nằm ngoài mọi cửa sổ (b) của T4 — đúng (p2)-198.
- **Ledger sau replay #140:** 1 dòng compacted (3.107 B, md5 1218397e, ts 1795823718, added 173 — xem §1.4); reseed #140 silenced ĐÚNG lần thứ 6 (T5-206 verify 38/38 PASS); recorder silenced trong lúc replay nên ledger KHÔNG ĐỔI. **KHÔNG CÓ repair #139** (xem §1.4).

### §1.4 Kiểm lại repair #139 — KHÔNG CÓ REPAIR (xác minh độc lập 2 nguồn + T5-206)

- **Nguồn 1 — ledger:** `ledger-1line-140.jsonl` (bản sao lúc 11:40Z, md5 1218397e) byte-identical với ledger lúc #139: 1 dòng compacted, ts 1795823718 = **2026-11-27 23:55:18Z (repair #135)**, added 173 (gồm cả `libevent-2.1-7` tên cũ + `libevent-2.1-7t64` — xem F-205-T5-4), removed []. Ledger mtime 01:11:15Z (trước cả đời #139). Không có entry mới → không có repair nào trong đời #139.
- **Nguồn 2 — apt history:** 0 Start-Date trong khoảng 09:30–11:13Z (đời #139 sau replay của nó); 52 Start-Date toàn log, 6 cuối cùng đều 11:17:25–11:17:40Z (replay boot mới). Không có apt activity nào khác trong đời #139 → không repair tay, không cài thêm.
- **Nguồn 3 — T5-206 (độc lập, đã đóng 11:41:55Z):** verify 38/38 PASS; "KHONG repair #139"; ledger 1 dòng ts 1795823718 added 173 md5 1218397e; replay boot mới DONE 172/173, live 956, dpkg.log 1.510, dpkg -l 961. KHỚP cả 3 nguồn.
- T56-206 chỉ lưu bản sao ledger hiện tại (`ledger-1line-140.jsonl`, md5 1218397e) + snapshot dpkg-state sau replay (`dpkg-state-140-postreplay.txt`, 961 dòng — khớp live 961 của T5-206; khác bản 205 ở chỗ 205 lưu 956 dòng live — 961 là `dpkg -l`, xem §1.3).

## §2. GST + WebKit (h)-198

- GST #140: **thư mục thật (apt)**, 269 file hệ thống = 269 debroot (isomp4 + libav đủ). Giống #139/#137/#128/#131; khác #133/#134/#135 (symlink → debroot). Lúc spawn gst_sys=269 (replay đã xong — khác #139 lúc spawn gst_sys=0).
- WebKit libs: #140 **CÓ** — kiểm 3 lớp đều dương tính: (1) `dpkg -l | grep webkit/javascriptcore` = 2 (libwebkitgtk-6.0-4 + libjavascriptcoregtk-6.0-1, ii 2.52.6); (2) `dpkg -l` 961 dòng; (3) `ldconfig -p | grep webkit` = 1. NEED 11 gói đủ cả 11 (poll0 log: PASS apt 11/11). **KHÔNG cài tay** (đúng (h)-198 — webkit CÓ là do host replay đầy đủ, không phải T56 cài).
- Hệ quả: O8 đợt 206 thuộc T8-206 (giao (r)-205 (11), một luồng duy nhất); T01-206 KHÔNG chạy O8 (LIMITS T01-206 ghi rõ). T56 chỉ ghi nhận, không suy đoán chân O8.

## §3. Cờ cũ — md5 (kiểm lại lúc đóng)

- #140 (mới, 11:39:31Z, replay-day-du poll=0): **bf0510e3** (315 B)
- #139 (09:37:01Z, replay-day-du poll=0; backup POSTBOOT_PASS-f05ecfa6 trong round206-t56): **9e793f32** (315 B, khớp LIMITS T56-205 §3)
- #137 (05:51:57Z, replay-day-du poll=0; backup POSTBOOT_PASS-a7ca9a1b trong round205-t56): **0a52c427** (315 B, mang từ LIMITS T56-205 §3 — không kiểm lại đợt này)
- #135 (23:55:18Z, repair-som-quyet-h poll=1; backup POSTBOOT_PASS-8ea1f5e3 trong round204-t56): **2da35aef** (324 B, mang từ LIMITS T56-205 §3 — không kiểm lại đợt này)
- #134 (21:28:09Z, repair-som-quyet-h poll=1; backup POSTBOOT_PASS-bd22dffd): **f42af6ee** (324 B, mang từ LIMITS T56-203 §3 — không kiểm lại đợt này)
- #133 (20:50:33Z, repair-som-quyet-h poll=1; backup POSTBOOT_PASS-05bda90d): **86bb2696** (324 B, mang từ LIMITS T56-203 §3 — không kiểm lại đợt này)
- #131 (15:12:20Z, replay-day-du poll=0; backup POSTBOOT_PASS-7d642f2a): **f691ab08** (315 B, mang từ LIMITS T56-203 §3 — không kiểm lại đợt này)
- #138: **KHÔNG CÓ CỜ** (đứng). #136: **KHÔNG CÓ CỜ** (đứng). #132: **KHÔNG CÓ CỜ** (đứng). Chỉ #140/#139 được kiểm lại trực tiếp đợt này.

## §4. T01-206/T5-206/T7-206 — (m) thô + run + cửa slot (ghi nhận, T56 không tự phân loại)

- **Boot #140: T01-206 XÁC NHẬN 9 nguồn tươi** (round206-t01.done 11:41Z; LIMITS T01-206 13.994 B, md5 c0bc1fa3). Gap #139 → #140 = 7.156 s (khớp python của T56). **Marker 88 → 89 nếu #140 xác nhận** (T01 đề xuất; parent quyết (e)-206; file marker trên đĩa vẫn đọc 86, chưa cập nhật). #138 giữ ứng viên.
- **(m) #140 THÔ = 0** (T01-206: requeue +50,082 s, NGOÀI cửa 0,282 s — biên mỏng kỷ lục, xem F-206-T01-1). Phân loại CUỐI thuộc T2-206. T56 không tự phân loại.
- **GAP:** T01-206 sửa §132 trích dẫn aggregate 204 THẬT (53.362 B, md5 9e93a3cc, §14.2 SẠCH lần sạch thứ mười) thay cho bản giả; §133 quét 0 sai. GAP md5 sau sửa 0e31103895bc1fc72de1b9e6f04abf42.
- **T5-206 (đã đóng 11:41:55Z, LIMITS 20.100 B md5 22006f77):** verify 38/38 PASS; KHÔNG repair #139; reseed boot mới silenced ĐÚNG lần 6; replay boot mới DONE 172/173; F-206-T5-4: `libevent-2.1-7` vẫn không candidate (-t64 đã cài).
- **Run:** run 217 = run đợt 206 theo (r)-205 (T7-206 xác định theo đĩa — T56 ghi nhận, chưa thấy T7-206.done lúc đóng). Run 216 (đợt 205) kết cục thuộc T7-206.
- **ENOSPC (T56 chỉ đếm thô — chuỗi thuộc T9-206):** **#140 = 10 dòng** (đếm lúc ~11:47Z — cận dưới, journal còn sống; T9-206 xác minh số cuối); dòng đầu 11:16:30Z = boot+184 s — về mẫu ~110–190 s như #135/#136/#139 (khác #137 boot+958 s). dmesg = 0 (không kiểm lại đợt này — T9 đo). Nguồn: home-assistant-ensure.service, inotify watch (giống mọi đợt).
- **O8:** không có dữ liệu O8 lúc T56 đóng (thuộc T8-206).
- **.done 206 lúc T56 đóng:** T01, T5 (2 file). Chưa đóng: P1, P2, P3, P4, T2, T4, T7, T8, T9, T10, T56 (đợt này).

## §5. Lock health (T6)

### §5.1 Số đếm cuối (11:46Z, analyze-log.py trên vite-lock-v2.log)

- total cleaned 3194; TICKET 925 / ACQUIRED 914 / RELEASED 901; COOLDOWN 430 / STALE-LOCK 13 / STALE-TICKET 1 / TIMEOUT 10; pairs 901; double-acquire 7; still_held_at_end=0; held_owners=[].
- So với T56-205 kiểm cuối (10:02:37Z: 3171; 919/908/895; COOLDOWN 425; STALE-LOCK 13; pairs 895; double-acquire 7; held 0): Δ cleaned +23, TICKET +6, ACQUIRED +6, RELEASED +6, COOLDOWN +5, STALE-LOCK 0, pairs +6, double-acquire 0. Chênh ACQ−REL = 914−901 = **13 = 13 STALE (giữ nguyên) + 0 đang giữ**.
- 6 cặp mới đối chiếu khớp từng dòng: t8-round205 ×6 (10:19:54–10:35:50Z; hold 81/142/242/61/121/233 s — harness/lock sau khi T56-205 đóng). 0 dòng nào của T56 trên log thật. 0 RELEASED không ACQUIRED trước, 0 TIMEOUT mới (cuối 19/11 15:50:28Z). **Kết luận: lock KHỎE, trống lúc đóng.**
- Lock ACQUIRED giữ nguyên 916 suốt suite (monitor base 11:41:36Z = 916; đếm lại 11:47Z = 916) — 0 ACQUIRED mới trong lúc suite chạy.

### §5.2 #140 KHÔNG GIẾT HOLDER — chuỗi 15 → 16 (nếu parent xác nhận số hiệu)

- #140: dòng lock cuối trước btime 11:13:26Z là t8-round205 RELEASED 10:35:50Z (hold 233 s). Lock trống **2.256 s** trước btime. 0 dòng lock sau 11:13:26Z. **#140 KHÔNG GIẾT HOLDER.**
- Chuỗi holder: 15 (#139, (i)-205) → **16 (#140)** (nếu #140 xác nhận).

### §5.3 Snapshot zombie / X11 (11:46Z)

- Snapshot: zombie 0; socket X11 **0** (thư mục /tmp/.X11-unix trống; pgrep Xvfb = 0). Khác đợt 205 (X193 sót trên #139) — /tmp mới sau reboot nên không còn socket sót. Không ảnh hưởng đo đạc.

## §6. Suite + T4-206 (ghi nhận)

- Script: suite `apps/web/scripts/test-vite-lock-v2.sh` md5 **a89c0676** (không đổi). Lock v2 md5 **520b8baa**; lock v1 md5 **fd21193c** (cả hai khớp đợt 205 — không kiểm lại đợt này, mang từ LIMITS T56-205 §6). Postboot check md5 **5003fd88** (không đổi).
- 5 script 206 sinh bằng `hidden_files/round206-t56/gen-suite-206.py` từ bản 205 + **giữ SUA F-198-T56-3 (monitor + gate-check xem CẢ HAI đường poll log T4) + SUA F-199-T56-2 (gate-check chỉ xét dòng MỚI kể từ baseline)**: `t7-gate-monitor-206.sh`, `run-harness-206.sh`, `suite-runner-206.sh`, `t7-control-a206.sh`, `t7-block-a206.sh` (copy verbatim — không chứa token đợt). Tất cả bash -n OK; 0 token chức năng 205 sót.
- **Suite trên #140: 9/9 × 6 lượt, rc=0 cả 6** (11:41:16–11:45:07Z, pgid 71271 — lấy từ dòng SUITE-START trong suite-206.log, KHÔNG lấy `$!` — bài học F-203-T56-1; xem F-206-T56-1 về lần monitor đầu sai pgid). Monitor suite 1 START hợp lệ / 1 END "0 cua mo" (START 11:41:36Z pgid=71271, base_t4A=0 base_t4B=4 base_acquired_all=916; END 11:45:08Z). **Đã archive** thành `suite-206-fc4892ae.log` (md5 6b657be8) + `test-v2-t6-run{1..6}-fc4892ae.log`. **Chuỗi suite xanh 86 → 87 (đề xuất, trên #140).**
- **Harness (A): T56-206 KHÔNG CHẠY** (thuộc T8-206 theo (r)-205 (11) — một luồng duy nhất chạy harness + O8). `run-harness-206.sh` chỉ sinh để giữ bộ công cụ đồng bộ, không chạy. (A) lần 55 (nếu có) thuộc T8-206/T10-206, T56 không tự đếm.
- T4-206 (ghi nhận từ poll-t4.log, cả hai đường log — F-198-T56-3): T4 poll-wait từ 11:39:47Z trên #140 (poll #1–#10 tới 11:47:00Z, gate0 T5 PASS từ poll #1 khi cờ #140 đã có, chờ load1<2 + load5<2 + RAM≥1024 + LOCKOK + BLOCKERS=0). Poll #10 load1 2,01 (sát ngưỡng mở cửa). T4 thấy cờ #140 ở poll #1 (t5flag=PASS, postboot_exit=0, pb_age=0x45s). **Lượt yên #74: CHƯA CÓ attempt nào lúc T56 đóng** (0 "CUA YEN MO" trong poll log; windows.md T4-206 CHƯA TỒN TẠI). Verdict thuộc T4-206/T9-206/T10-206 + parent; T56 chỉ ghi nhận.

## §7. Prune 80 — HOÃN (không chạy đợt này)

- Luật (đợt 125 §7, parent phê duyệt §12(c)): (a) xóa `cooldown-*` mtime >7 ngày; (b) trần mềm 100 file; (c) không xóa file đợt hiện tại/ngay trước; (d) ghi tên + số file xóa; (e) chỉ chạy khi lock trống.
- Queue lúc kiểm 11:46Z: **85 file / 1.190 B** (sau prune 79: 84 file / 1.176 B — tăng 1 file mới). **1 file đủ điều (a):** cooldown-t8-round153 (mtime +7d). Điều (b) KHÔNG kích hoạt (85 < 100).
- **KHÔNG CHẠY vì T4-206 poller ĐANG CHẠY** (poll-wait-t4-206.sh, poll #10 11:47:00Z). Tiền lệ đợt 205 (§7): prune chỉ chạy sau khi poller T4 thoát (10:00:52Z) + kiểm lock + W1 + tiến trình T4 thật TRONG CÙNG MỘT LỆNH ngay trước rm. Chạy prune lúc poller đang poll có rủi ro nhỏ (lock script đọc queue trong lúc T4 kiểm LOCKOK) mà lợi ích chỉ là 1 file hết hạn — hoãn sang T56-207 (khi T4-206 đã đóng). **F-147-T6-1 — CHUỖI KHÔNG ĐỔI, không tính lần này** (không xóa file nào; parent quyết có tính chuỗi không — cùng tiền lệ đợt 205).

## §8. Findings F-206-T56-n (ghi nhận)

- **F-206-T56-0 (ĐÍNH CHÍNH NGUỒN GỐC — header watcher-205 ghi sai aggregate 204):** header `replay-watch-205.sh` ghi "aggregate 204 §14.2, 57.310 B, md5 140c0a53 — BẢN THẬT". **SAI:** đó là BẢN GIẢ viết lại lúc 09:04:05Z (đã cách ly tại `hidden_files/round204-fabricated-0904Z/`). Aggregate 204 THẬT: 53.362 B, md5 9e93a3cc, §14.2 SẠCH (lần sạch thứ mười) — parent khôi phục + đính chính ở §14.2-205. Header watcher-206 đã viết ĐÚNG nguồn (aggregate 205 THẬT ba445baa + aggregate 204 THẬT 9e93a3cc). Ảnh hưởng: chỉ là comment header — watcher-205 chạy đúng chức năng (cờ #139 thật, md5 9e793f32). Bài học: generator sau phải kiểm nguồn gốc aggregate trong header bằng md5 trên đĩa, không copy lời ghi của header cũ.
- **F-206-T56-1 (monitor suite lần đầu sai pgid — lấy `$!` thay vì SUITE-START log):** monitor đầu launch 11:41:18Z với pgid=71265 (pid của tiến trình setsid cha, lấy từ `$!` của lệnh setsid) trong khi pgid thật của suite là 71271 (SUITE-START log). Monitor sai thoát lặng (không có END) vì `kill -0 -71265` thất bại. Phát hiện sau 18 s (kiểm ps + log), kill monitor sai, launch lại 11:41:36Z với pgid=71271 lấy từ SUITE-START log (F-203-T56-1 đã áp dụng đúng ở lần 2). **0 ảnh hưởng:** cửa sổ không monitor 11:41:16–11:41:36Z (20 s) — T4 gate đóng (poll #1/#2 load1 3,80/6,26), 0 ACQUIRED mới (916 giữ nguyên suốt suite), 0 W1. Monitor đúng chạy trọn suite (START 11:41:36Z → END 11:45:08Z "0 cua mo").
- **F-206-T56-2 (replay #140 nhanh — xong boot+4m16s, khác #139 ~23 phút):** dpkg.log ghi lại 11:14:21–11:17:42Z; apt cài libwebkitgtk-6.0-4 lúc 11:17:40–11:17:42Z. Nhanh vì cài từ cache sẵn (cache 174 không đổi) + apt-get update nhanh đợt này. Không ảnh hưởng tiêu chí cờ (dpkg >100, ổn định, postboot exit 0, GST/webkit đủ) — chỉ ghi nhận khác biệt, không đổi caveat (b2).
- **F-206-T56-3 (prune 80 hoãn — T4 poller còn chạy):** xem §7. 1 file +7d (cooldown-t8-round153) chờ đợt sau; queue 85 < 100 nên không gấp.
- **F-206-T56-4 (ENOSPC #140: 10 dòng, dòng đầu boot+184 s):** về mẫu ~110–190 s như #135/#136/#139 (khác #137 boot+958 s — xem F-204-T56-4). Số 10 là cận dưới lúc 11:47Z (journal còn sống); T9-206 xác minh số cuối.
- **Trạng thái F-205-T56-n:** -1 (POSTBOOT #138 không làm được) — KHÔNG tái diễn (#140 còn sống lúc T56-206 mở, POSTBOOT làm được ngay); -2 (MEMORY.md mất 2 mục) — KHÔNG tái diễn (202/203/204/205 đủ lúc đóng; "Đợt 206" duy nhất là câu cuối mục 205 — hợp lệ; xem §9(p) cuối); -3 (lists #139 = 37 khác #137 = 71) — KHÔNG tái diễn dạng đó (#140 lists 37 = #139, nhất quán); -4 (harness kết thúc 1 s trước W1a) — KHÔNG áp dụng (T56-206 không chạy harness); -5 (lượt yên #73 0 lượt hợp lệ) — CHƯA BIẾT (#74 chưa có attempt lúc đóng); -6 (gốc marker T01 lệch 1) — KHÔNG tái diễn (T01-206 dùng gốc đúng 88); -7 (poll log T4 gốc không tồn tại) — KHÔNG tái diễn (T4-206 ghi cả hai đường? — T4-206 ghi `round206-t4/poll-t4.log`; file gốc `round206-t4-poll.log` chưa kiểm — monitor vẫn xem cả hai đường, base_t4A=0); -8 (artifact đếm 124) — KHÔNG áp dụng (không chạy harness); -9 (socket X193) — KHÔNG tái diễn (/tmp mới, 0 socket sót).

## §9. Đề xuất cho parent (quyết ở aggregate 206)

- (a) Chấp nhận phần T56 đợt 206 (watcher-206 + respawn, POSTBOOT #140, lock, suite, marker) — 0 vi phạm phía T56 đợt này.
- (b) Cờ #140: **CÓ, caveat (b2)** (replay-day-du poll=0 11:39:31Z, dpkg 1.510, GST thư mục thật, webkit CÓ). Verify độc lập exit=0 byte-identical.
- (c) Xác nhận fc4892ae = **#140** (T01 survey 9 nguồn tươi); **tổng boot không cờ GIỮ 34** (#140 CÓ cờ, không cộng thêm).
- (d) Holder #140 KHÔNG GIẾT → chuỗi 15 → 16 (nếu số hiệu xác nhận).
- (e) (A) lần 55 (nếu có) thuộc T8-206 — T56 không chạy harness đợt này; suite xanh chuỗi 86 → 87 (#140).
- (f) Prune 80 HOÃN (T4-206 poller còn chạy; 1 file +7d cooldown-t8-round153 chờ đợt sau; queue 85 < 100). F-147-T6-1 chuỗi không đổi, không tính lần này.
- (g) Hướng (3) GIỮ 46 (theo (i)-205; parent quyết — không có dữ kiện đổi hướng đợt này).
- (h) WebKit libs — #140 CÓ hoàn toàn (libwebkitgtk-6.0-4 ii 2.52.6 + libjavascriptcoregtk-6.0-1). KHÔNG cài tay (đã có sẵn do replay).
- (i) **Marker 88 ĐÃ XÁC MINH → 89 nếu #140 xác nhận**: đường dẫn `/home/hatch/.config/vcut-persistence-marker`, 239 B, mtime 2026-11-20 11:39:47Z, md5 cb7102c0 — sống qua 3 boot mới (#138 + #139 + #140). T56 chỉ ghi ỨNG VIÊN, không tự nâng (theo brief). T01-206 đề xuất 88 → 89 (gốc đúng, khác lỗi lệch 1 đợt 205).
- (j) Ledger: KHÔNG CÓ repair #139; ledger không đổi (1 dòng, 3.107 B, md5 1218397e, ts 1795823718 = repair #135, added 173); reseed #140 silenced đúng lần thứ 6; replay #140 DONE 172/173 (T5-206 verify 38/38 PASS).
- (k) Lượt yên #74: CHƯA CÓ attempt lúc T56 đóng (T4-206 còn poll-wait, poll #10 load1 2,01 sát ngưỡng mở cửa). Live-check #25: chờ T9-206 xác nhận độc lập.
- (l) Chuỗi 12/12: CHƯA quyết được lúc T56 đóng (đợt chưa đóng sổ; T10-206 quyết theo (i)-205).
- (m) Tổng boot không cờ **GIỮ 34** (#140 CÓ cờ; #139 CÓ cờ, không cộng thêm).
- (n) Watcher-207 spawn kịp thời sau 14:35:51Z (END watcher-206) — khoảng không-watcher đợt này 1.564 s, ngắn nhất kể từ đợt 204 (16.500 s) và 205 (7.717 s); T56-207 cần spawn ngay khi mở.
- (o) Replay #140: ĐÃ CÓ replay đầy đủ (không cần replay thêm). Mẫu host replay 3 đợt gần nhất: #138 không có dữ kiện (không watcher), #139 đầy đủ (~23 phút), #140 đầy đủ (4m16s — nhanh kỷ lục).
- (p) Chồng lấn W1: **T56 0 vi phạm đợt này.** Bằng chứng đầy đủ: (1) 0 file W1-ACTIVE trong 6 lần kiểm CẢ HAI đường (`hidden_files/round206-t4/W1-ACTIVE` + repo-root `W1-ACTIVE`) + find toàn cục — T4-206 chưa từng mở cửa sổ nào trong lúc T56 làm việc; (2) `windows.md` của T4-206 CHƯA TỒN TẠI lúc T56 đóng (T4 còn poll-wait — không có windows để đối chiếu, ghi rõ thay vì bịa); (3) 0 dòng "CUA YEN MO"/"GATE_OPEN" trong `round206-t4/poll-t4.log` (poll #1–#10, gate đóng suốt, load1 2,01–12,11); (4) lock ACQUIRED giữ nguyên 916 suốt suite (11:41:36Z → 11:47Z); (5) mọi việc nặng của T56 (verify 11:40:03Z, suite 11:41:16–11:45:07Z, mọi ghi file trong `round206-t56/`) đều diễn ra khi không có W1 nào mở. Ghi file duy nhất ngoài `round206-t56/` là LIMITS này (docs, sau khi T4 vẫn poll-wait, ngoài W1). MEMORY.md lúc đóng: Đợt 202/203/204/205 đủ (2 nhắc mỗi mục); "Đợt 206" duy nhất là câu cuối mục 205 ("Đợt 206 mở lượt cron 18:35...") — hợp lệ, không dấu hiệu sửa lạ; T56 KHÔNG sửa MEMORY.md.
- (q) Đính chính gap #139 → #140: **7.156 s** (1h59m16s). Gap #138 → #139: 7.254 s (T01-205). Đợt 206 (tính tới lúc T56 đóng) chỉ có 1 boot #140 cho suite — harness/O8 thuộc T8-206, chưa có dữ liệu lúc đóng.
- (r) T56-207: spawn watcher-207 kịp thời + POSTBOOT boot mới (nếu có) + replay; kiểm pgid monitor từ SUITE-START log, KHÔNG lấy `$!` của setsid (F-206-T56-1); prune 80 (cooldown-t8-round153) khi T4-207 poller đã thoát; generator sau kiểm nguồn gốc aggregate trong header bằng md5 trên đĩa (F-206-T56-0); KHÔNG ghi/xóa file trong W1 (F-203-T56-2 đã áp dụng đúng đợt này); tính khoảng thời gian bằng lệnh, không tính tay (F-204-T56-10); kiểm MEMORY.md sau khi đóng xem có mục nào bị xóa/sửa lạ không (F-205-T56-2).

## §10. Sai số của chính T56-206

- Monitor suite lần đầu launch sai pgid (71265 thay vì 71271 — lấy `$!` của setsid thay vì SUITE-START log); sửa trong 18 s, 0 ảnh hưởng (xem F-206-T56-1). Lần 2 đã lấy đúng từ log.
- Phiên exec chờ suite (sleep 150) bị background sau 138 s do yield mặc định — không mất dữ liệu, chỉ phải chờ kết quả tự về; lần sau đặt yield_ms cao hơn ngay từ đầu.
- `dpkg-state-140-postreplay.txt` lưu 961 dòng (`dpkg -l`) trong khi bản 205 lưu 956 dòng (live) — khác đơn vị đếm, đã ghi rõ trong §1.4 để tránh nhầm khi đối chiếu.
- ENOSPC #140 = 10 dòng là cận dưới lúc 11:47Z (journal còn sống, số có thể tăng; T9-206 xác minh số cuối).
- Lock count cuối 11:46Z lấy lúc T4-206 còn poll-wait (chưa có dòng T4 mới); count sau khi W1 đóng hẳn mới là chuẩn. T10 dedup toàn cục là chuẩn.
- (m) #140 THÔ không truy vấn được đợt này (chưa rõ bảng/eid trong muse.db) — giao T2-206; T01-206 đã có (m) thô #140 = 0 (biên mỏng 0,282 s).
- O8 đợt này: T56 không có dữ liệu O8 (thuộc T8-206) — không tự suy đoán; T10-206/parent xác nhận chân O8 từ nguồn khác.

## §11. Batch stage

- 1 file mới: `docs/PHASE9_ROUND206_T56_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round206-t56-infra.txt` (NUL-delimited, 1 entry).
- KHÔNG stage file làm việc trong `hidden_files/round206-t56/` (chỉ để tham chiếu).
- Chờ push: đợt 204+205 = 26/77/72/62 (theo aggregate 205 §14.2) + đợt 206 (T10-206 đếm lại) + 1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (chưa quyết).
