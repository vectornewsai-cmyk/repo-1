# PHASE 9 — ROUND 207 — T56: INFRA / WATCHER / LOCK — LIMITS

**Đợt:** 207. **Luồng:** T56 — infra/watcher + POSTBOOT_PASS + harness (A) + prune + lock + marker.
**Trạng thái:** ĐÃ ĐÓNG. Watcher-207 đang chạy (pid 538492, START 15:01:45Z, boot fc4892ae #140, END 17:35:51Z). **KHÔNG CÓ reboot mới** — vẫn boot #140 (T01-207 xác nhận 9 nguồn tươi). POSTBOOT #140 ĐÃ CÓ cờ từ đợt 206 (bf0510e3, 11:39:31Z) — watcher-207 ALREADY-PASS ngay khi khởi động, không viết cờ mới; T56 verify độc lập lại exit=0, **byte-identical với log verify đợt 206 (md5 75f801a6)**. **KHÔNG CÓ repair #140** (ledger không đổi md5 1218397e, T5-207 verify 44/44 PASS khớp độc lập). **Harness (A): 120/120 PASS, 0 FAIL** (4 chunk × 30, B1=1 B2=0 cả 120 lượt — chuỗi (A) 54 → 55 đề xuất). **Prune 80: XÓA 2 file** (cooldown-t8-round153 + round154; queue 86/1.204 B → 84/1.176 B) — NHƯNG chạy lúc poller T4-207 đang chạy (F-207-T56-2 — vi phạm điều kiện (e), 0 chồng lấn W1 vì chưa có cửa sổ nào mở, 0 hậu quả quan sát được; parent phán chuỗi 0 vi phạm). **T56 0 chồng lấn W1** (0 cửa yên mở trong lúc T56 làm việc — xem §9(p)).
**Kết quả chính:** Đợt 207 chạy trên CÙNG boot #140 (không reboot mới). Khoảng không-watcher 14:35:51Z → 15:01:45Z = **1.554 s** (25m54s — dài hơn 1.564 s đợt 206 vì đợt 207 mở đúng lúc END watcher-206). Run 217 SUCCEEDED 14:57:25Z (cf thô 169 s — T7-207 + parent phân loại CA); run 218 RUNNING (đợt 207). GAP §134 ĐÃ VIẾT bởi T01-207 (2.654 dòng, md5 f6ce0bc0). T4-207 còn poll-wait lúc T56 đóng (poll #12 15:12:13Z, load1 4,61, gate đóng — chưa có attempt yên #75). Lock KHỎE, trống lúc đóng (ACQ−REL = 13 = 13 STALE + 0 đang giữ).

**Nguồn quyết DUY NHẤT:** aggregate 206 THẬT `docs/PHASE9_ROUND206_LIMITS.md` (76.523 B, md5 843864a9, §14.2 parent 25 quyết (a)–(s), ĐIỀN SẴN lần 21 — bản điền sẵn 14:37:03Z mạo nhận lượt handoff 21:24 +07 không tồn tại; parent viết lại trong lượt cron 21:35 +07 28/11/2026); aggregate 205 THẬT 74.724 B, md5 ba445baa; aggregate 204 THẬT 53.362 B, md5 9e93a3cc, §14.2 SẠCH (lần sạch thứ mười). KHÔNG trích bản giả aggregate 204 (57.310 B, md5 140c0a53) — đã cách ly tại `hidden_files/round204-fabricated-0904Z/`. Quyết dùng: (c) POSTBOOT #140 CÓ (b2), #138 không cờ, tổng boot không cờ GIỮ 34; (e) #140 XÁC NHẬN, marker 88 → 89; (f) (m) #138 FINAL DƯƠNG, #139 FINAL 0, #140 THÔ 0 HOÃN phân loại CUỐI sang T2-207, n 63/68 → 64/70; (h) E-247 VẪN MỞ (#140 KHÔNG tính boot sạch 2/3); (i) holder 15 → 16, (A) KHÔNG CHẠY chuỗi GIỮ 54, suite 86 → 87; (k) replay #140 FULL, KHÔNG repair #139; (n) run 216 SUCCEEDED, CA #37 KHÔNG TÍNH; (p) 0 vi phạm — chuỗi 0 vi phạm 0 → 1; (r)(8) T56-207 respawn watcher + POSTBOOT boot mới + CHẠY harness (A) + prune 80.
**Nguồn đọc:** `docs/PHASE9_ROUND206_T56_LIMITS.md`, `docs/PHASE9_ROUND207_T01_LIMITS.md` (12.973 B, md5 4be37505), `docs/PHASE9_ROUND207_T5_LIMITS.md` (18.936 B, md5 6a9a13da), `hidden_files/round207-t56/`, `hidden_files/round207-t5/`, `hidden_files/round207-t4/poll-t4.log`, `round207-t01.done`, `round207-t5.done`, `/var/lib/hatch/os-intent/ledger.jsonl`, `PHASE9_GAP_ANALYSIS.md` (§134).
**Hạn cờ:** ~17:00Z 28/11/2026. **Hạn cứng:** 17:35:51Z (END watcher-207). **Đóng T56:** ~15:13Z.

## §0. Trạng thái lúc mở (~14:55Z 28/11)

- Boot hiện tại lúc mở: `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`, btime 1795864406 = 11:13:26Z (#140, đã xác nhận ở (e)-206). **KHÔNG CÓ reboot mới** kể từ #140 (boot_id không đổi; journal/wtmp chỉ còn #140 — T01-207 xác nhận lại 9 nguồn tươi 14:57–15:00Z). Không có `round-in-progress.md` (gate sạch — kiểm lúc mở 14:55Z).
- Watcher-206 ĐÃ CHẾT ĐÚNG HẠN (END 14:35:51Z; log dòng cuối 14:36:08Z "REPLAY-WATCH-206-END han cung 14:35:51Z"; ps ~14:55Z: 0 process watcher/replay-watch). Khoảng không-watcher: 14:35:51Z → START watcher-207 15:01:45Z = **1.554 s** (25m54s — tính bằng python, không tính tay; bài học F-204-T56-10). Dài hơn 1.564 s đợt 206 vì đợt 207 mở (cron 21:35 +07 = 14:35:51Z) đúng lúc END watcher-206, và T56 spawn lúc 15:01:45Z.
- Trạng thái lúc spawn: REPLAY HOST ĐÃ XONG TỪ LÂU (dpkg.log 1.510 dòng, md5 3a8f682f, mtime 11:17:42Z — không đổi từ 11:17:42Z; 0 apt/dpkg đang chạy; cache 174; lists 37; dpkg -l 961; live 956; webkit 2). Ổn định từ 11:17:42Z (~3h44m trước spawn).
- Marker kiểm lại lúc mở 14:56Z: `/home/hatch/.config/vcut-persistence-marker`, 239 B, md5 cb7102c0, mtime 2026-11-20 11:39:47Z — **SỐNG QUA BOOT #138 + #139 + #140** (file trên đĩa vẫn đọc 86 — quyết (e)-206 sống trong aggregate: 88 → 89).
- Ledger lúc mở: 1 dòng, 3.107 B, md5 1218397e — không đổi từ #139.

## §1. Timeline + Watcher + POSTBOOT_PASS

### §1.1 Timeline (giờ UTC 28/11/2026)

- 11:13:26Z — btime boot #140 (fc4892ae). 11:17:42Z — replay #140 xong (dpkg 1.510). 11:39:31Z — POSTBOOT #140 CÓ cờ (watcher-206, poll=0).
- 14:35:51Z — END watcher-206 (hạn cứng đợt 206). 14:57:25Z — run 217 SUCCEEDED (T01-207). 15:01:45Z — watcher-207 START (pid 538492) + ALREADY-PASS #140.
- 15:03:13Z — verify độc lập POSTBOOT #140 exit=0, byte-identical với đợt 206. 15:03:44Z — harness (A) START. 15:07:22Z — prune 80 (xóa 2 file — xem §7 + F-207-T56-2). 15:11:14Z — harness (A) END 120/120 PASS.
- 15:12:13Z — T4-207 poll #12 (gate đóng, load1 4,61). ~15:13Z — T56 đóng (watcher vẫn sống, poll đều 30 s).

### §1.2 Watcher-207 (spawn)

- Script tạo mới bằng generator `hidden_files/round207-t56/gen-watcher-207.py` từ `round206-t56/replay-watch-206.sh` (thay DIR → round207-t56, OLD_T5_DIR → round206-t56, LOG → replay-watch-207.log, END_EPOCH → 2026-11-28 17:35:51 UTC, token REPLAY-WATCH-207/watcher-207; header viết lại cho 207 với nguồn aggregate 206 THẬT — xem F-207-T56-0; bash -n OK; generator tự kiểm tra token 206 còn sót — 0 sót chức năng; chỉ còn nhắc lịch sử trong comment header).
- Giữ SUA F-201-T56-1 (write_flag bỏ qua khi cờ cũ cùng boot — ALREADY-PASS; khởi động kiểm tra cờ cũ cùng boot → done=1 ngay). Lần này SUA KÍCH HOẠT NGAY (cờ #140 đã có từ đợt 206, cùng boot).
- **Spawn: START 15:01:45Z, pid 538492, boot fc4892ae, END 17:35:51Z.** INIT: dpkg 1.510 dòng, md5 3a8f682f, mtime 11:17:42Z, cache 174, lists 37, gst_sys 269, apt=[] (replay đã xong từ lâu).
- Spawn bằng đường dẫn TUYỆT ĐỐI (`nohup bash /abs/path/replay-watch-207.sh > nohup.log 2>&1 & disown` — F-167-T5-2); verify độc lập bằng ps + START line + poll đầu (15:01:45Z, apt=[]). Không lỗi spawn đợt này.
- Watcher-207 vẫn SỐNG lúc T56 đóng (~15:13Z, elapsed ~11 phút); poll đều 30 s, dpkg 1.510 md5 3a8f682f, gst 269, cache 174, lists 37. Log chỉ có 1 dòng ALREADY-PASS (15:01:45Z), 0 FLAG-WRITTEN (đúng — không viết cờ trùng), 0 REPLAY_DONE.

### §1.3 KHÔNG CÓ reboot mới + POSTBOOT #140 ĐỨNG (verify độc lập)

- **Bằng chứng không reboot:** boot_id không đổi `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`; btime 1795864406 = 11:13:26Z (uptime -s khớp); T01-207 XÁC NHẬN LẠI 9 nguồn tươi 14:57:16Z–15:00:36Z (uptime 13.430,05 s → boot_est = btime −0,05 s; 13.630,39 s → btime −0,39 s; journal idx 0 duy nhất first 11:13:44Z; wtmp begins 11:13:44Z; gen run 218 CÙNG gen với run 216/217 → không reboot). **Đợt 207 chạy trên cùng boot #140.**
- **POSTBOOT #140 ĐỨNG:** cờ `round206-t56/POSTBOOT_PASS` md5 **bf0510e3** (315 B, 11:39:31Z, replay-day-du poll=0 — khớp LIMITS T56-206 §3). Watcher-207 khởi động thấy cờ cũ cùng boot → **ALREADY-PASS 15:01:45Z** (ghi trong log: "co cu .../round206-t56/POSTBOOT_PASS da PASS — watcher chi giam sat, khong ghi lai"); **KHÔNG có POSTBOOT_PASS mới trong round207-t56/** (đúng SUA F-201-T56-1).
- **Verify độc lập #140 (T56-207, 15:03:13Z): exit=0**, log `t56-postboot-independent-fc4892ae.log` md5 **75f801a6** — **byte-identical với log verify của T56-206** (8 dòng: PASS wrapper K1, 5/5 lib, GST thư mục thật 269=269 isomp4+libav, 11/11 apt, KẾT LUẬN ĐỦ ĐIỀU KIỆN). Postboot check script md5 **5003fd88** (không đổi). dpkg md5 3a8f682f không đổi trước/sau — verify chỉ đọc.
- **Chạy khi KHÔNG có cửa sổ (b) nào của T4 mở:** T4-207 mới spawn poll-wait lúc verify (poll #1 ~15:03:5x, gate đóng); W1-ACTIVE không tồn tại (kiểm cả hai đường + find toàn cục); windows.md T4-207 KHÔNG TỒN TẠI lúc verify. Verify chỉ đọc (postboot check-only, không dùng lock, không chạm dpkg/apt). Verify 15:03:13Z nằm ngoài mọi cửa sổ (b) của T4 — đúng (p2)-198.
- **Caveat (b2) GIỮ** theo (c)-206 (parent không gỡ caveat của owner khi không có bằng chứng ngược). **Tổng boot không cờ GIỮ 34** (#140 CÓ cờ; không boot mới).
- **Ledger sau #140:** 1 dòng compacted (3.107 B, md5 1218397e, ts 1795823718, added 173 — xem §1.4); reseed #140 silenced ĐÚNG lần thứ 6 (T5-206); recorder silenced trong lúc replay nên ledger KHÔNG ĐỔI. **KHÔNG CÓ repair #140** (xem §1.4).

### §1.4 Kiểm lại repair #140 — KHÔNG CÓ REPAIR (xác minh độc lập 2 nguồn + T5-207)

- **Nguồn 1 — ledger:** `ledger-1line-140.jsonl` (bản sao lúc 15:04Z, md5 1218397e) byte-identical với ledger lúc #139/#140: 1 dòng compacted, ts 1795823718 = **2026-11-27 23:55:18Z (repair #135)**, added 173 (gồm cả `libevent-2.1-7` tên cũ + `libevent-2.1-7t64` — xem F-206-T5-4), removed []. Ledger mtime 01:11:15Z (trước cả đời #139). Không có entry mới → không có repair nào trong đời #140.
- **Nguồn 2 — apt history:** 52 Start-Date toàn log; 8 cuối cùng đều 11:17:20–11:17:40Z (replay boot #140); **0 Start-Date sau 11:17:42Z** (đời #140 sau replay của nó) và 0 Start-Date trong khoảng 09:30–11:13Z (đời #139 sau replay của nó). Không có apt activity nào khác → không repair tay, không cài thêm.
- **Nguồn 3 — T5-207 (độc lập, đã đóng 15:06Z, LIMITS 18.936 B md5 6a9a13da):** verify **44/44 PASS**; "KHONG CO repair #140"; ledger 1 dòng ts 1795823718 added 173 md5 1218397e; fold refold byte-identical (fold-idem-cur.jsonl md5 1218397e); replay #140 vẫn đóng băng 172/173 (live 956, dpkg.log 1.510, dpkg -l 961); reseed sau replay 11:17:42Z = btime+256s, KHÔNG re-reseed từ đó; `libevent-2.1-7` vẫn không candidate (-t64 đã cài — F-207-T5-4, nối F-205-T5-4/F-206-T5-4). T5-207 còn cross-check watcher-207 (pid 538492, START 15:01:45Z, ALREADY-PASS) — **KHỚP TOÀN BỘ**. KHỚP cả 3 nguồn.
- T56-207 chỉ lưu bản sao ledger hiện tại (`ledger-1line-140.jsonl`, md5 1218397e); không lưu thêm dpkg-state (T5-207 đã lưu `dpkg-state-956-140-postreplay.txt`, 956 dòng).

## §2. GST + WebKit (h)-198

- GST #140: **thư mục thật (apt)**, 269 file hệ thống = 269 debroot (isomp4 + libav đủ) — verify độc lập 15:03:13Z xác nhận lại, không đổi từ đợt 206.
- WebKit libs: #140 **CÓ** — verify độc lập PASS apt 11/11 (kể cả libwebkitgtk-6.0-4). **KHÔNG cài tay** (đúng (h)-198 — webkit CÓ là do host replay đầy đủ đợt 206, không phải T56 cài).
- Hệ quả: O8 đợt 207 thuộc T8-207 (giao (r)-206 (11), một luồng duy nhất); T01-207 KHÔNG chạy O8 (LIMITS T01-207 ghi rõ). T56 chỉ ghi nhận, không suy đoán chân O8.

## §3. Cờ cũ — md5 (kiểm lại lúc đóng)

- #140 (11:39:31Z, replay-day-du poll=0): **bf0510e3** (315 B — kiểm lại trực tiếp đợt này, khớp LIMITS T56-206 §3)
- #139 (09:37:01Z, replay-day-du poll=0; backup POSTBOOT_PASS-f05ecfa6 trong round206-t56): **9e793f32** (315 B, khớp LIMITS T56-206 §3 — không kiểm lại đợt này, mang từ §3 đợt 206)
- #137 (05:51:57Z, replay-day-du poll=0): **0a52c427** (315 B, mang từ LIMITS T56-205 §3)
- #135 (23:55:18Z, repair-som-quyet-h poll=1): **2da35aef** (324 B, mang từ LIMITS T56-205 §3)
- #134 (21:28:09Z, repair-som-quyet-h poll=1): **f42af6ee** (324 B, mang từ LIMITS T56-203 §3)
- #133 (20:50:33Z, repair-som-quyet-h poll=1): **86bb2696** (324 B, mang từ LIMITS T56-203 §3)
- #131 (15:12:20Z, replay-day-du poll=0): **f691ab08** (315 B, mang từ LIMITS T56-203 §3)
- #138: **KHÔNG CÓ CỜ** (đứng). #136: **KHÔNG CÓ CỜ** (đứng). #132: **KHÔNG CÓ CỜ** (đứng). Chỉ #140 được kiểm lại trực tiếp đợt này.

## §4. T01-207/T5-207/T7-207 — run + GAP §134 (ghi nhận, T56 không tự phân loại)

- **KHÔNG có boot mới — vẫn #140** (T01-207 XÁC NHẬN LẠI 9 nguồn tươi; LIMITS T01-207 12.973 B, md5 4be37505). **(m) #140 THÔ = 0 ĐỨNG** (requeue eid 11896 +50,082 s; KHÔNG có event requeue/reattach mới sau eid 11898 — DB tươi: event mới nhất eid 11945 dispatched 14:35:51Z (run 218) + eid 11943 succeeded 14:24:05Z). Phân loại CUỐI thuộc T2-207 + parent theo (f)-206. Đồng hồ local chậm ~1 s so với Cloudflare (14:57:38Z vs CF-Date 14:57:39 GMT) — cùng sai số đã biết, củng cố quyết HOÃN ở (f)-206.
- **Run 217 SUCCEEDED 14:57:25Z** (finished 1795875845; sched 11:35:51Z — chính lượt cron đợt 206; cf THÔ = finished − claimed CUỐI trong DB = 169 s — T01 CHỈ BÁO SỐ THÔ, phân loại CA thuộc T7-207 + parent (n)-207; lưu ý F-206-T10-4 — claimed có thể đã viết lại). **Run 218 RUNNING** (sched/started/claimed 14:35:51Z — chính lượt cron đợt 207; gen `cron_boot_77249e81…` CÙNG gen với run 216/217 sau reboot #140 → không reboot). Run 216 SUCCEEDED + run 215 TIMEOUT + run 214 FAILED + run 208 finished 09:16:08Z 27/11 — ỔN ĐỊNH, không viết lại thêm. Số run đợt 207 = 218 theo đĩa (khớp (r)-206; T7-207 xác định cuối — T7 chưa đóng lúc T56 đóng).
- **GAP §134 ĐÃ VIẾT bởi T01-207** (giao (r)-206 (5)): GAP 2.644 → 2.654 dòng, 1.248.719 B, md5 **f6ce0bc0** (T56 kiểm trực tiếp trên đĩa — khớp .done T01-207 từng số); 25 mục parent (a)–(s) theo aggregate 206 THẬT; §132/§133 KHÔNG cần sửa (0 chuỗi "KHÔNG SẠCH — lần điền sẵn thứ 20"; `140c0a53` còn 1 lần có chủ đích). T01 là luồng DUY NHẤT sửa GAP đợt này.
- **T5-207 (đã đóng 15:06Z):** xem §1.4. **T7-207:** chưa đóng lúc T56 đóng (chỉ có `appendix207.py`); kết cục run 217 + lặng/OUTAGE thuộc T7-207.
- **ENOSPC (T56 chỉ đếm thô — chuỗi thuộc T9-207):** **#140 = 188 dòng "No space left on device"** (journalctl từ btime 11:13:26Z tới ~15:06Z — đếm thô của T56, PHƯƠNG PHÁP KHÁC T9-206 (117 lúc đóng 13:53Z): journalctl đếm mọi dòng lỗi, và lỗi VẪN TIẾP TỤC sau khi T9-206 đóng — dòng cuối 15:06:15Z; dòng đầu 11:16:30Z = boot+184 s, khớp mẫu ~110–190 s). **KHÔNG dùng số 188 làm số chuẩn** — T9-207 xác minh số cuối theo phương pháp của T9. Nguồn: home-assistant-ensure.service, inotify watch (giống mọi đợt).
- **O8:** không có dữ liệu O8 lúc T56 đóng (thuộc T8-207).
- **.done 207 lúc T56 đóng:** T01, T5 (2 file). Chưa đóng: P1, P2, P3, P4, T2, T4, T7, T8, T9, T10, T56 (đợt này).

## §5. Lock health (T6)

### §5.1 Số đếm cuối (~15:12Z, đếm trực tiếp trên vite-lock-v2.log)

- total: TICKET 937 / ACQUIRED 926 / RELEASED 913; COOLDOWN 435 / STALE-LOCK 13 / STALE-TICKET 1 / TIMEOUT 10.
- So với T56-206 kiểm cuối (11:46Z: 925/914/901; COOLDOWN 430; STALE-LOCK 13): Δ TICKET +12, ACQUIRED +12, RELEASED +12, COOLDOWN +5, STALE-LOCK 0. Chênh ACQ−REL = 926−913 = **13 = 13 STALE (giữ nguyên) + 0 đang giữ**.
- 12 cặp mới đối chiếu khớp: t8-round206 ×12 (tới RELEASED cuối 13:34:28Z hold 210 s — harness/lock sau khi T56-206 đóng). 0 dòng nào của T56 trên log thật (T56 KHÔNG BAO GIỜ acquire lock thật). 0 RELEASED không ACQUIRED trước, 0 TIMEOUT mới (cuối 19/11 15:50:28Z). Dòng lock cuối lúc đóng vẫn là RELEASED 13:34:28Z — **0 dòng lock mới nào trong lúc T56-207 làm việc** (14:55–15:13Z). **Kết luận: lock KHỎE, trống lúc đóng.**
- Lock ACQUIRED giữ nguyên 926 suốt harness (gate-check đầu chunk 1 = 926; cuối chunk 4 = 926; monitor 4 chunk base_acquired_all=926) — 0 ACQUIRED mới trong lúc harness chạy.

### §5.2 #140 KHÔNG GIẾT HOLDER — chuỗi GIỮ 16 (không boot mới)

- Không có boot mới đợt này → không có sự kiện holder mới. Chuỗi holder **GIỮ 16** (#140, đã quyết ở (i)-206). Không cộng thêm.

### §5.3 Snapshot zombie / X11 (~15:12Z)

- Snapshot: zombie 0; socket X11 **0** (thư mục /tmp/.X11-unix trống; pgrep Xvfb = 0). Giống đợt 206 — /tmp mới sau reboot #140 nên không còn socket sót. Không ảnh hưởng đo đạc.

## §6. Harness (A) — 120/120 PASS (T56-207 CHẠY theo (r)-206 (8))

- Script: 5 script 207 sinh bằng `hidden_files/round207-t56/gen-suite-207.py` từ bản 206 + **giữ SUA F-198-T56-3 (monitor + gate-check xem CẢ HAI đường poll log T4) + SUA F-199-T56-2 (gate-check chỉ xét dòng MỚI kể từ baseline)**: `t7-gate-monitor-207.sh`, `run-harness-207.sh`, `suite-runner-207.sh`, `t7-control-a207.sh`, `t7-block-a207.sh` (copy verbatim — không chứa token đợt). Tất cả bash -n OK; 0 token chức năng 206 sót. Postboot check md5 **5003fd88**; lock v2 md5 **520b8baa** (khớp đợt 205/206 — không kiểm lại đợt này).
- **Harness (A): 120/120 PASS, 0 FAIL, rc=0 cả 4 chunk** (15:03:44–15:11:14Z, HARNESS-START 15:03:44Z → HARNESS-END 15:11:14Z): chunk 1 (1–30) 30/30, chunk 2 (31–60) 30/30, chunk 3 (61–90) 30/30, chunk 4 (91–120) 30/30. Đếm chính xác trên `t7-a207-churn.log`: 120 dòng `run N -> PASS`, 0 dòng `-> FAIL` (con số 124/4 ở cuối stdout harness là grep thô: 120 run-PASS + 4 dòng tổng kết chunk chứa "PASS=", và 4 dòng tổng kết chứa "FAIL=0" — KHÔNG phải 124 PASS / 4 FAIL). **B1=1 cả 120 lượt, B2=0 cả 120 lượt.** **Chuỗi (A) 54 → 55 (đề xuất)** — lần đầu chạy lại kể từ đợt 205 (đợt 206 không chạy).
- **Gate-check + monitor (4/4 chunk "0 cua mo"):** mỗi chunk gate-check trước khi chạy (lock cuối RELEASED + 0 CUA YEN MO mới + ACQUIRED không tăng — baseline t4A=0, t4B tăng dần 0→4→6→9 khi T4-207 bắt đầu poll, acquired_raw=926 không đổi); monitor song song 5 s (`gate-monitor-207.log`: 4 MONITOR-START / 4 MONITOR-END "0 cua mo", 0 dòng KILL/GATE-MO/ACQUIRED-MOI). **0 chồng lấn W1 trong suốt harness** (0 "CUA YEN MO"/"GATE_OPEN=1" trong poll-t4.log tới poll #12; windows.md T4-207 KHÔNG TỒN TẠI — chưa có cửa sổ nào mở).
- **Lưu ý F-207-T56-1 (race lúc launch — xem §10):** snapshot W1/poller lúc launch harness (~15:03:40Z) không thấy poller T4-207, nhưng poller thật ra đã spawn cùng phút 15:03Z (pid 539840). Per-chunk gate-check + monitor đã bao phủ toàn bộ 120 lượt (chunk 2 trở đi thấy t4logB tồn tại), nên race này 0 ảnh hưởng. Tải nền trong lúc harness: load1 lên 5,76 (poll #11 15:11:27Z) — gate vẫn đóng (load5 3,53 > 2), 0 cửa mở.
- **Suite: T56-207 KHÔNG CHẠY** (không giao ở (r)-206 (8) — chỉ giao harness (A); suite-runner-207.sh chỉ sinh để giữ bộ công cụ đồng bộ). Chuỗi suite xanh **GIỮ 87** (không tăng — T56 không chạy suite đợt này; nếu T8-207 chạy suite vite 6/6 thì đó là harness vite, khác suite lock của T56 — không đếm chung, như đã phân biệt ở (i)-206).
- **Phân biệt rõ:** (A) 120 lượt churn re-verification của T56 (chuỗi 54 → 55) KHÁC harness vite 6/6 của T8 (chuỗi 6/6 lần thứ 3 nếu đạt — thuộc T8-207) và KHÁC O8 3/3 (thuộc T8-207 duy nhất).

## §7. Prune 80 — XÓA 2 FILE (F-207-T56-2: chạy lúc poller đang chạy)

- Luật (đợt 125 §7, parent phê duyệt §12(c)): (a) xóa `cooldown-*` mtime >7 ngày; (b) trần mềm 100 file; (c) không xóa file đợt hiện tại/ngay trước; (d) ghi tên + số file xóa; (e) chỉ chạy khi lock trống.
- Queue lúc kiểm 15:07:22Z: **86 file / 1.204 B** (sau prune 79 đợt 205: 84 file / 1.176 B → đợt 206 kiểm 85 file / 1.190 B → nay 86 file). **2 file đủ điều (a)** (`find -mtime +7`, tức >7 ngày tròn): cooldown-t8-round153 (Nov 20 11:04, ~195,9h) + cooldown-t8-round154 (Nov 20 13:51, ~193,1h). Điều (b) KHÔNG kích hoạt (86 < 100). Điều (c) thỏa (file đợt 153/154, cũ). Tầng tuổi lúc xóa: ≥168h: 10 → 8; ≥72h: 56; ≥48h: 65.
- **XÓA 2 FILE theo điều (a):** cooldown-t8-round153 + cooldown-t8-round154. Queue: 86 file / 1.204 B → **84 file / 1.176 B**. Ghi `prune-time.txt` (15:07:22Z) + `prune-deleted.txt` (2 dòng rm -v) + `prune-candidates.txt` (2 đường dẫn đầy đủ).
- **F-207-T56-2 (VI PHẠM ĐIỀU KIỆN (e) — xem §8):** prune chạy lúc **poller T4-207 ĐANG CHẠY** (poll-wait-t4-207.sh pid 539840, spawn 15:03Z; prune 15:07:22Z rơi giữa poll #5 15:06:54Z và poll #6 15:07:39Z). Tiền lệ đợt 205 (§7): prune chỉ chạy sau khi poller T4 thoát + kiểm lock + W1 + tiến trình T4 thật TRONG CÙNG MỘT LỆNH ngay trước rm. Lần này T56 kiểm `pgrep -f poll-wait` trong cùng lệnh — kết quả trả về 5 PID lẫn cả wrapper exec của chính T56 (539656, harness) với poller thật (539838/539840) — T56 đọc nhầm toàn bộ là tự-khớp (bẫy F-205-T56-2) mà không xác minh bằng tên script đầy đủ. **Hậu quả: 0** — (1) 0 cửa sổ W1 nào mở lúc prune (0 CUA YEN MO trong poll log; windows.md chưa tồn tại); (2) poll #6 sau prune 17 s hoàn toàn bình thường (lock=khong, blockers=0, dpkg_lines=1510, không lỗi); (3) queue sau prune nhất quán 84 file / 1.176 B (đếm lại trực tiếp). Prune không chạm lock log (chỉ rm 2 file cooldown) nên không ảnh hưởng monitor harness. **F-147-T6-1 — CHUỖI VẪN 0 (đề xuất):** 2 file xóa đều đã qua mốc 168h lúc xóa (195,9h + 193,1h — cùng mẫu đợt 205: file xóa đã qua mốc 168h; parent quyết có tính chuỗi không — cùng tiền lệ đợt 204/205).

## §8. Findings F-207-T56-n (ghi nhận)

- **F-207-T56-0 (generator 207 kiểm nguồn gốc aggregate bằng md5 trên đĩa):** header watcher-207 ghi đúng aggregate 206 THẬT (76.523 B, md5 843864a9, §14.2 parent 25 quyết (a)–(s), ĐIỀN SẴN lần 21) + aggregate 205 THẬT (ba445baa) + aggregate 204 THẬT (9e93a3cc, SẠCH lần thứ mười); KHÔNG trích bản giả 140c0a53. Khắc phục triệt để F-206-T56-0 (header watcher-205 ghi sai aggregate 204).
- **F-207-T56-1 (race snapshot lúc launch harness — poller T4-207 spawn cùng phút):** snapshot W1/poller lúc launch harness (~15:03:40Z) không thấy poller, nhưng poller thật (pid 539840) đã spawn 15:03Z. Nguyên nhân: T4-207 spawn đúng lúc T56 launch harness — race vài chục giây. 0 ảnh hưởng (per-chunk gate-check + monitor 5 s bao phủ toàn bộ 120 lượt; chunk 2 trở đi thấy t4logB). Bài học: snapshot launch chỉ là lớp phòng thủ thứ nhất — gate-check trước mỗi chunk + monitor mới là lớp quyết định; ghi rõ race khi nó xảy ra thay vì khẳng định "poller=none" tuyệt đối.
- **F-207-T56-2 (prune chạy lúc poller T4-207 đang chạy — vi phạm điều kiện (e)):** xem §7. Nguyên nhân gốc: đọc nhầm kết quả `pgrep -f poll-wait` (lẫn wrapper exec của chính mình với poller thật). Bài học: kiểm poller bằng tên script đầy đủ (`ps -ef | grep poll-wait-t4-207.sh`) TRƯỚC KHI kết luận — không dùng `pgrep -f poll-wait` trần (tự-khớp, bẫy F-205-T56-2 tái diễn dạng mới). Hậu quả 0 (0 W1 mở lúc prune; poll #6 bình thường; queue nhất quán). Parent phán chuỗi 0 vi phạm (xem §9(p)).
- **F-207-T56-3 (harness script báo lỗi wc trên log T4 chưa tồn tại — vô hại):** `run-harness-207.sh` dòng 18/19/33 in lỗi `wc: ... round207-t4-poll.log: No such file` ở chunk 1 (T4-207 spawn cùng phút, log chưa có) — `|| echo 0` vẫn cho baseline 0 đúng, gate-check chạy bình thường. Tiếng ồn, không phải lỗi chức năng; không sửa script giữa đợt (giữ nguyên bản đã chứng minh đúng — sửa chỉ thêm rủi ro).
- **F-207-T56-4 (ENOSPC #140 vẫn tiếp tục sau khi T9-206 đóng):** đếm thô journalctl của T56 = 188 dòng (dòng cuối 15:06:15Z) vs 117 của T9-206 lúc đóng — lỗi KHÔNG dừng sau boot, vẫn lặp lại suốt phiên. Số chuẩn thuộc T9-207 (phương pháp khác nhau — xem §4).
- **Trạng thái F-206-T56-n:** -0 (header watcher ghi sai aggregate 204) — ĐÃ SỬA (F-207-T56-0, header 207 ghi đúng); -1 (monitor suite sai pgid) — KHÔNG áp dụng (không chạy suite đợt này; monitor harness lấy pgid từ `$!` của setsid — đúng vì chunk chạy qua setsid trực tiếp trong run-harness, khác suite-runner; 4/4 monitor END đúng); -2 (replay #140 nhanh) — KHÔNG tái diễn (không replay mới đợt này); -3 (prune 80 hoãn) — ĐÃ CHẠY (xóa 2 file — nhưng xem F-207-T56-2); -4 (ENOSPC #140 cận dưới 10 dòng) — TÁI DIỄN dạng khác (F-207-T56-4: lỗi vẫn tiếp tục, đếm thô 188).

## §9. Đề xuất cho parent (quyết ở aggregate 207)

- (a) Chấp nhận phần T56 đợt 207 (watcher-207 + ALREADY-PASS #140 + verify độc lập + harness (A) 120/120 + prune 80 + lock + marker) — trừ F-207-T56-2 để parent phán riêng ở (p).
- (b) Cờ #140: **CÓ, caveat (b2) GIỮ** (đứng từ (c)-206; T56 verify độc lập lại exit=0 byte-identical md5 75f801a6). Không có boot mới → không cờ mới. Tổng boot không cờ **GIỮ 34**.
- (c) **KHÔNG có boot mới** (vẫn #140, T01-207 xác nhận lại 9 nguồn tươi). Không có số hiệu mới để xác nhận.
- (d) Holder **GIỮ 16** (không boot mới, không sự kiện holder mới). Suite xanh **GIỮ 87** (T56 không chạy suite đợt này). **(A) 54 → 55** (120/120 PASS, B1=1 B2=0 cả 120 lượt).
- (e) (A) lần 55 thuộc T56-207 (đã chạy xong); harness vite 6/6 + O8 thuộc T8-207 (chủ duy nhất) — không đếm chung.
- (f) Prune 80 ĐÃ CHẠY (xóa 2 file +7d: cooldown-t8-round153 + round154; queue 86/1.204 B → 84/1.176 B). F-147-T6-1 chuỗi VẪN 0 (đề xuất — cả 2 file đều qua mốc 168h lúc xóa).
- (g) Hướng (3) GIỮ 46 (theo (i)-206; parent quyết — không có dữ kiện đổi hướng đợt này).
- (h) WebKit libs — #140 CÓ hoàn toàn (verify độc lập PASS apt 11/11). KHÔNG cài tay.
- (i) **Marker 88 → 89 ĐÃ QUYẾT ở (e)-206** (file trên đĩa vẫn đọc 86, chưa cập nhật — quyết sống trong aggregate; T01-207 dùng gốc 88). T56 chỉ ghi nhận, không tự nâng.
- (j) Ledger: KHÔNG CÓ repair #140; ledger không đổi (1 dòng, 3.107 B, md5 1218397e, ts 1795823718 = repair #135, added 173); reseed #140 silenced đúng (lần 6 — T5-206; T5-207 xác nhận không re-reseed từ 11:17:42Z); fold refold byte-identical (T5-207 verify 44/44 PASS); replay #140 vẫn đóng băng 172/173 (T5-207).
- (k) Lượt yên #75: CHƯA CÓ attempt lúc T56 đóng (T4-207 còn poll-wait, poll #12 load1 4,61, gate đóng; 0 CUA YEN MO; windows.md chưa tồn tại). Live-check #26: chờ T9-207 xác nhận độc lập.
- (l) Chuỗi 12/12: CHƯA quyết được lúc T56 đóng (đợt chưa đóng sổ; T10-207 quyết theo (i)-206).
- (m) Tổng boot không cờ **GIỮ 34** (không boot mới; #140 CÓ cờ).
- (n) Watcher-208 spawn kịp thời sau 17:35:51Z (END watcher-207) — khoảng không-watcher đợt này 1.554 s; T56-208 cần spawn ngay khi mở (đợt 207 mở đúng lúc END nên khoảng đã dài — bài học: cron mở đợt trùng END thì spawn càng sớm càng tốt).
- (o) Replay #140: ĐÃ CÓ replay đầy đủ từ đợt 206 (không cần replay thêm). Mẫu host replay: #139 đầy đủ (~23 phút), #140 đầy đủ (4m16s).
- (p) Chồng lấn W1: **T56 0 CHỒNG LẤN W1 đợt này — NHƯNG có F-207-T56-2 để parent phán chuỗi.** Bằng chứng đầy đủ: (1) 0 file W1-ACTIVE trong mọi lần kiểm CẢ HAI đường (`hidden_files/round207-t4/W1-ACTIVE` + repo-root `W1-ACTIVE`) + find toàn cục — T4-207 chưa từng mở cửa sổ nào trong lúc T56 làm việc (0 "CUA YEN MO"/"GATE_OPEN=1" trong poll-t4.log tới poll #12; windows.md KHÔNG TỒN TẠI); (2) mọi việc nặng của T56 (verify 15:03:13Z, harness 15:03:44–15:11:14Z, mọi ghi file trong `round207-t56/`) đều diễn ra khi không có W1 nào mở — monitor 4/4 chunk "0 cua mo", ACQUIRED giữ nguyên 926 suốt harness; (3) **F-207-T56-2:** prune 15:07:22Z chạy lúc poller T4-207 đang chạy — vi phạm điều kiện (e) của luật prune, NHƯNG prune không chồng lấn cửa sổ W1 nào (chưa có cửa sổ nào tồn tại lúc đó) và 0 hậu quả quan sát được (poll #6 sau prune 17 s bình thường; queue nhất quán). **Đề xuất của T56: F-207-T56-2 KHÔNG PHẢI vi phạm W1** (vi phạm W1 được định nghĩa bằng chồng lấn cửa sổ yên đang mở — tiền lệ (p)-204/(p)-205/(p)-206 đều phán theo chồng lấn cửa sổ; đây là vi phạm quy trình prune, đã ghi nhận công khai) → **chuỗi 0 vi phạm 1 → 2**. Parent quyết cuối — nếu parent phán đây là vi phạm thì chuỗi 1 → 0. Ghi file duy nhất ngoài `round207-t56/` là LIMITS này (docs, sau khi T4 vẫn poll-wait, ngoài W1). MEMORY.md lúc đóng: Đợt 202/203/204 VẮNG (đúng trạng thái sau demote hợp lệ 11:48 UTC — parent quyết KHÔNG khôi phục ở (s)-206; KHÔNG phải tamper — T56 KHÔNG sửa MEMORY.md, chỉ kiểm: grep "Đợt 20" còn 2 mục 205/206, khớp quyết (s)-206).
- (q) Đính chính gap #139 → #140: **7.156 s** (1h59m16s — giữ nguyên từ (q)-206). Khoảng không-watcher đợt 207: **1.554 s** (14:35:51Z → 15:01:45Z). Đợt 207 (tính tới lúc T56 đóng) có 0 boot mới — harness (A) + O8 chạy trên cùng boot #140.
- (r) T56-208: spawn watcher-208 NGAY khi mở (khoảng không-watcher đợt này đã 1.554 s vì đợt mở trùng END); kiểm poller bằng tên script đầy đủ TRƯỚC KHI prune (F-207-T56-2); gate-check trước mỗi chunk + monitor mới là lớp quyết định khi launch race với T4 spawn (F-207-T56-1); kiểm MEMORY.md sau khi đóng xem có mục nào bị xóa/sửa lạ không (F-205-T56-2 — đợt này 202/203/204 vắng là ĐÚNG theo (s)-206, không phải tamper); tính khoảng thời gian bằng lệnh, không tính tay (F-204-T56-10); KHÔNG ghi/xóa file trong W1 (F-203-T56-2 đã áp dụng đúng đợt này, trừ F-207-T56-2).

## §10. Sai số của chính T56-207

- **Đọc nhầm `pgrep -f poll-wait` trước prune** (F-207-T56-2): kết quả 5 PID lẫn wrapper exec của chính T56 với poller T4-207 thật — kết luận vội "tự-khớp" mà không xác minh bằng tên script đầy đủ. Prune chạy lúc poller đang chạy (vi phạm điều kiện (e)); 0 chồng lấn W1, 0 hậu quả — đã ghi công khai ở §7/§8/§9(p).
- **Race snapshot lúc launch harness** (F-207-T56-1): snapshot "poller=none" lúc ~15:03:40Z trong khi poller T4-207 đã spawn cùng phút 15:03Z. Per-chunk gate-check + monitor bao phủ toàn bộ — 0 ảnh hưởng.
- **`cp` nhầm tên ledger-1line-141.jsonl** lúc lưu bản sao ledger (boot #141 không tồn tại) — đã xóa ngay trong cùng lượt; chỉ giữ `ledger-1line-140.jsonl` (md5 1218397e).
- **Tiếng ồn `wc` trong run-harness** (F-207-T56-3): lỗi "No such file" ở chunk 1 vì log T4 chưa tồn tại — baseline 0 vẫn đúng; không sửa script giữa đợt.
- ENOSPC #140 = 188 dòng là đếm thô journalctl của T56 (phương pháp khác T9) — KHÔNG dùng làm số chuẩn; T9-207 xác minh số cuối.
- Lock count cuối ~15:12Z lấy lúc T4-207 còn poll-wait (chưa có dòng T4 mới); count sau khi W1 đóng hẳn mới là chuẩn. T10 dedup toàn cục là chuẩn.
- (m) #140 THÔ không truy vấn được đợt này (chưa rõ bảng/eid trong muse.db) — giao T2-207; T01-207 đã có (m) thô #140 = 0 ĐỨNG (biên mỏng 0,282 s).
- O8 đợt này: T56 không có dữ liệu O8 (thuộc T8-207) — không tự suy đoán; T10-207/parent xác nhận chân O8 từ nguồn khác.

## §11. Batch stage

- 1 file mới: `docs/PHASE9_ROUND207_T56_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round207-t56-infra.txt` (NUL-delimited, 1 entry).
- KHÔNG stage file làm việc trong `hidden_files/round207-t56/` (chỉ để tham chiếu).
- Chờ push: đợt 204+205+206 = 39/116/105/94 (theo aggregate 206 §14.2 (q)) + đợt 207 (T10-207 đếm lại) + 1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (chưa quyết).
