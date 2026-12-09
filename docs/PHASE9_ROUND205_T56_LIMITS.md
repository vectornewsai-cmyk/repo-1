# PHASE 9 — ROUND 205 — T56: INFRA / WATCHER / LOCK — LIMITS

**Đợt:** 205. **Luồng:** T56 — infra/watcher + POSTBOOT_PASS + lock + prune + marker.
**Trạng thái:** ĐÃ ĐÓNG. Watcher-205 đang chạy (pid 27359, START 09:21:53Z, boot f05ecfa6, END 11:35:51Z). POSTBOOT_PASS #139 ĐÃ CÓ cờ (replay-day-du, poll=0, verify độc lập byte-identical). **#138 KHÔNG CÓ CỜ** — không watcher nào sống trong đời #138, không bù post-hoc được (F-205-T56-1, cùng lớp F-204-T56-1).
**Kết quả chính:** MỘT REBOOT trong đợt — #139 (btime 09:14:10Z, giết watcher-204 đã chết từ #138; khoảng không-watcher 7.717 s). Host replay ĐẦY ĐỦ trên #139 (dpkg 2 → 1.510 dòng; webkit CÓ lại — giống #137). Suite 9/9 × 6 + (A) 120/120 trên #139 (chuỗi 85 → 86 + lần 54 đề xuất). T4-205: 3 attempt, 0 lượt hợp lệ (lượt yên #73 KHÔNG CÓ lượt hợp lệ, chuỗi 1 → 0 đề xuất). #138 + #139 đều KHÔNG GIẾT holder (chuỗi 13 → 15 đề xuất). Prune 79 xóa 1 file, NGOÀI W1, 0 vi phạm. Marker 87 → 88 đề xuất (nếu #139 xác nhận). **CẢNH BÁO MẠO DANH MỚI (F-205-T56-2): MEMORY.md mất 2 mục (Đợt 202, Đợt 203) lúc 09:54:09Z trong lúc đợt 205 đang chạy — T56 KHÔNG sửa MEMORY.md.** T56 0 vi phạm đợt này.

**Nguồn quyết DUY NHẤT:** aggregate 204 §14.2 (`docs/PHASE9_ROUND204_LIMITS.md`, 57.310 B, md5 140c0a53, parent CHẤP NHẬN CÓ ĐIỀU KIỆN, lượt cron 15:35 +07 28/11/2026 — BẢN THẬT; §14.2 KHÔNG SẠCH, lần điền sẵn thứ 20; bản giả cách ly tại `hidden_files/round204-fabricated-0850Z/`). Quyết dùng: (c) POSTBOOT #137 CÓ (b2); #136 không cờ (tổng 33); #138 ỨNG VIÊN; (e) #137 XÁC NHẬN; marker 86 → 87; ghost restart ~03:07Z chờ T01-205; (i) holder chuỗi 11 → 13, (A) lần 53, suite 84 → 85, hướng (3) GIỮ 46; (m) #135 DƯƠNG (CUỐI), #136 THÔ DƯƠNG, #137 THÔ 0; (n) S12 = OUTAGE #10, CA #34/#35, họ CA 33 → 35, cửa slot KHÔNG LÀNH (chuỗi 1 → 0); (p) vi phạm W1: P1/P2/P3/P4 VI PHẠM NHẸ, T56 KHÔNG VI PHẠM, chuỗi 0 vi phạm GIỮ 0 + đính chính W1-ACTIVE (kiểm CẢ HAI đường); (r) T56-205 respawn watcher + POSTBOOT #138, T01 survey #138 + ghost restart, T2 (m) #136/#137 CUỐI + FULL178, T9 theo dõi E-247.
**Nguồn đọc:** `docs/PHASE9_ROUND204_T56_LIMITS.md`, `docs/PHASE9_ROUND204_T7_SCHEDULER_LIMITS.md` (tên đúng theo đính chính của parent — không phải `..._T7_LIMITS.md`), `hidden_files/round204-t56/`, `hidden_files/round205-t56/`, `hidden_files/round205-t01.done`, `round205-t5.done`, `round205-t7.done`, `hidden_files/round205-t4/poll-t4.log`, `/var/lib/hatch/os-intent/ledger.jsonl`.
**Hạn cờ:** ~11:00Z 28/11/2026 (~18:00 +07). **Hạn cứng:** 11:35:51Z (END watcher-205). **Đóng T56:** ~10:07Z.

## §0. Trạng thái lúc mở (~09:18Z 28/11)

- Boot hiện tại lúc mở: `f05ecfa6-426d-4d9d-a6e4-2ac2a00ed18d`, btime 1795857250 = 09:14:10Z (#139 ứng viên). Không có `round-in-progress.md` (gate sạch — kiểm lúc mở 09:18Z).
- Watcher-204 ĐÃ CHẾT (chết theo reboot #138 07:13:16Z; ps ~09:18Z: 0 process watcher/replay-watch). Khoảng không-watcher: 07:13:16Z → START watcher-205 09:21:53Z = **7.717 s** (2h08m37s — tính bằng python, không tính tay; bài học F-204-T56-10).
- Trạng thái lúc spawn: REPLAY ĐANG CHẠY (host os-intent replay, apt-get update pid 813 từ 09:14Z, preflight pid 792): dpkg.log **2 dòng**, md5 96b1bb62, mtime 09:14:42Z; cache 174; lists 3; GST hệ thống 0 file; apt/dpkg đang chạy.
- Marker kiểm lại lúc mở 09:18Z: `/home/hatch/.config/vcut-persistence-marker`, 239 B, md5 cb7102c0, mtime 2026-11-20 11:39:47Z — **SỐNG QUA BOOT #138 + #139**.

## §1. Timeline + Watcher + POSTBOOT_PASS

### §1.1 Timeline (giờ UTC 28/11/2026)

- 07:13:16Z — btime boot MỚI c19e6a98 (REBOOT #138 — xem §1.3). 07:13:16Z — watcher-204 CHẾT (không ai respawn).
- 08:35:51Z — đợt 205 mở (run 216 — T7-205 xác định theo đĩa, xem §4).
- **09:14:10Z — btime boot MỚI f05ecfa6 (REBOOT #139 — xem §1.3).** 09:14:42Z — dpkg.log reseed (2 dòng, md5 96b1bb62).
- 09:21:53Z — watcher-205 START (pid 27359, boot f05ecfa6). 09:31:24Z — dpkg 2 → 3 (cài đặt bắt đầu); 09:32:24Z — dpkg 318.
- 09:36:59Z — dpkg 1.510 (ổn định); 09:37:01Z — REPLAY_DONE #139 → FLAG-WRITTEN #139 (replay-day-du poll=0). 09:38:18Z — verify độc lập #139 exit=0 (xem §1.4).
- 09:38:56Z — suite #139 START (pgid 121468); 9/9 × 6, DONE 09:41:10Z.
- 09:41:53Z — harness #139 START; chunk 1–4 30/30 ×4; HARNESS-END 09:49:19Z (120/120).
- 09:49:20Z — T4 W1 attempt1 mở; 09:52:46Z RELEASED (hold 206 s); attempt2 09:53:28–09:56:30Z (hold 181 s); attempt3 09:56:53–10:00:26Z (hold 213 s); poller thoát 10:00:52Z.
- 10:03:09Z — PRUNE 79 (xóa 1 file, NGOÀI W1 — xem §7). ~10:07Z — T56 đóng.

### §1.2 Watcher-205 (spawn)

- Script tạo mới bằng generator `hidden_files/round205-t56/gen-watcher-205.py` từ `round204-t56/replay-watch-204.sh` (thay DIR → round205-t56, OLD_T5_DIR → round204-t56, LOG → replay-watch-205.log, END_EPOCH → 2026-11-28 11:35:51 UTC, token REPLAY-WATCH-205/watcher-205; header viết lại cho 205; bash -n OK; generator tự kiểm tra token 204 còn sót — 0 sót chức năng; khoảng không-watcher trong header sửa tay 7.650 s → **7.717 s** đúng theo START thật — chỉ comment, không ảnh hưởng chức năng).
- Giữ SUA F-201-T56-1 (write_flag bỏ qua khi cờ cũ cùng boot — ALREADY-PASS; khởi động kiểm tra cờ cũ cùng boot → done=1 ngay). Fix CHƯA KÍCH HOẠT đợt này (không lần spawn nào rơi vào boot đã có cờ).
- **Spawn: START 09:21:53Z, pid 27359, boot f05ecfa6, END 11:35:51Z.** INIT: dpkg 2 dòng, md5 96b1bb62, mtime 09:14:42Z, cache 174, lists 3, gst_sys 0, apt=[813] (replay đang chạy).
- Spawn bằng đường dẫn TUYỆT ĐỐI (`nohup bash /abs/path/replay-watch-205.sh > nohup.log 2>&1 & disown` — F-167-T5-2); verify độc lập bằng ps + START line + poll đầu (09:21:53Z, apt=[813]). Phiên exec spawn `proc_ff05e6f507a3` báo lỗi exit 1 (lệnh `head` chạy sai cwd — `cd` nằm trong lệnh nền nên `head` tương đối không thấy log) — chỉ lỗi cosmetic của phiên spawn, watcher pid 27359 độc lập (disown), **KHÔNG kill session này**. Tương tự: 3 phiên chờ nền thừa (sleep 420/540/600) đã kill bằng SIGTERM sau khi vòng chờ chính báo replay tiến triển — không mất dữ liệu.
- Watcher-205 vẫn SỐNG lúc T56 đóng (10:06:18Z, elapsed ~44:25); poll đều 30 s, dpkg 1.510 md5 63e28345, gst 269, cache 174, lists 37. Chỉ 1 FLAG-WRITTEN trong log (09:37:01Z).

### §1.3 REBOOT 07:13:16Z (#138) + REBOOT 09:14:10Z (#139) + REPLAY ĐẦY ĐỦ + POSTBOOT_PASS #139

- **Bằng chứng reboot #139:** boot_id mới `f05ecfa6-426d-4d9d-a6e4-2ac2a00ed18d`; btime 1795857250 = **09:14:10Z** (uptime -s khớp; journal list-boots chỉ còn idx 0 = f05ecfa6, first 09:14:22Z); /tmp bị xóa sạch; wtmp begins 09:14:22Z. Gap #138 → #139 = **7.254 s** (2h00m54s). T01-205 survey 9 nguồn tươi 09:28:55Z + 09:29:17Z (boot_est btime−0,20 s/−0,27 s; /proc/1 start_ticks 1200 = btime+12,00 s; CF-Date chênh +1 s — đồng hồ local chậm ~1 s) — ỨNG VIÊN #139, parent quyết (e)-205. Gap #137 → #138 = 6.753 s (T01-205 LIMITS).
- **#138 KHÔNG CÓ CỜ POSTBOOT (F-205-T56-1):** không watcher nào sống trong đời #138 (watcher-204 chết 07:13:16Z, T56-205 mở 08:35:51Z — sau khi #138 đã chết theo reboot #139 09:14:10Z). Không thể POSTBOOT #138 nữa: journal/wtmp/dpkg của #138 đã mất theo reboot #139; T01-205 xác nhận KHÔNG survey 9 nguồn tươi được nữa, KHÔNG bù post-hoc (tiền lệ #136/#122/#124/#125/#127). (r)-204 (4) giao POSTBOOT #138 — KHÔNG LÀM ĐƯỢC vì boot đã chết trước khi T56-205 spawn; T56-205 làm POSTBOOT #139 thay thế theo thực tế đĩa. #138 là boot không cờ thứ ba trong chuỗi gần đây → **tổng boot không cờ 33 → 34 (đề xuất, parent quyết (c)-205)**. #138 thuộc đợt 205 (survey đầu tiên ở 205, theo quy tắc (e)-202). Bằng chứng còn lại: T8-204 bắt trực tiếp (reboot sau harness ALL DONE 07:11:31Z 105 s; giết phiên exec T8 + watcher-204 + daemon T9) + T9-204 đo trực tiếp trên #138 (headroom postboot 30.000 = CAP lúc boot+44s; ENOSPC #138 = 31; E-247 ghim 25 CEIL/47 mẫu) + (m) THÔ DƯƠNG (xem §4). T5-205 xác nhận độc lập: KHÔNG CÓ repair #136/#137/#138.
- **HOST REPLAY ĐẦY ĐỦ trên #139 (GIỐNG #137, KHÁC #135 — không replay):** từ boot (09:14:10Z) tới DONE 09:37:01Z, replay chạy apt-get update (pid 813, từ ~09:14Z) rồi cài đặt: dpkg.log 2 → 3 (09:31:24Z) → 318 (09:32:24Z) → 1.510 (09:36:59Z); lists 3 → 37; GST 0 → 269; cache 174 (không đổi — cài từ cache sẵn). Ổn định từ 09:37:31Z (0 apt/dpkg, md5 63e28345, 3 poll liên tiếp không đổi). Watcher TUYỆT ĐỐI không repair trong lúc apt chạy (thiết kế — poll nào cũng thấy apt=[813] tới 09:31:58Z); DONE theo đường replay khi dpkg >100 + ổn định 2 poll + 0 proc.
- **REPLAY_DONE 09:37:01Z → postboot poll0 exit=0 (hoàn tất 09:37:01Z) → FLAG-WRITTEN 09:37:01Z mode replay-day-du poll=0** (old=a7ca9a1b; cờ cũ #137 backup thành `POSTBOOT_PASS-a7ca9a1b`, md5 0a52c427 — khớp cờ #137).
- **Hồ sơ #139 (giống #137/#131/#128, KHÁC #133/#134/#135):** dpkg.log **1.510 dòng**, md5 63e28345; dpkg -l **961 dòng**; cache **174**; lists **37** (khác #137: 71 — xem F-205-T56-3); GST là **thư mục thật (apt)** 269=269 (isomp4 + libav đủ); **libwebkitgtk-6.0-4 CÓ** (ii 2.52.6-0ubuntu0.24.04.2 + libjavascriptcoregtk-6.0-1; ldconfig -p grep webkit = 1). Replay đầy đủ khôi phục cả webkit (T5-205: live 956, dpkg -l 961 — y hệt #137; replay DONE 172/173 — 1 tên cũ libevent-2.1-7 không còn candidate, đã đổi -t64, chức năng đủ — KHÔNG CÓ BÁO ĐỘNG). **Caveat đề xuất: (b2)** (replay đầy đủ, không caveat — như #137/#131/#128, parent (c)-201).
- **Verify độc lập #139: exit=0**, log `t56-postboot-independent-f05ecfa6.log` md5 **0ed2f4f2** — **byte-identical với poll0 log của watcher** (8 dòng: PASS wrapper K1, 5/5 lib, GST thư mục thật 269=269 isomp4+libav, 11/11 apt, KẾT LUẬN ĐỦ ĐIỀU KIỆN). dpkg md5 63e28345 không đổi trước/sau (1.510 dòng) — verify chỉ đọc.
- **Chạy khi KHÔNG có cửa sổ (b) nào của T4 mở:** T4 W1 đầu tiên mở 09:49:20Z (sau verify ~11 phút); W1-ACTIVE không tồn tại lúc verify (kiểm cả hai đường). Lưu ý trung thực: lúc verify 09:38:18Z, lock TRỐNG (không ai giữ — khác đợt 203/204 verify lúc T01 giữ lock). Verify chỉ đọc (postboot check-only, không dùng lock, không chạm dpkg/apt); dpkg md5 63e28345 không đổi trước/sau (1.510 dòng) nên kết quả vẫn đứng. Verify 09:38:18Z nằm ngoài mọi cửa sổ (b) của T4 — đúng (p2)-198.
- **Ledger sau replay #139 (chi tiết thuộc T5-205 — đã đóng, verify 37/37 PASS):** ledger 1 dòng compacted (3.107 B, md5 1218397e, ts 1795823718, added 173 — xem §1.4); reseed #139 silenced ĐÚNG lần thứ 5 (784 dòng, boot+20 s — T5-205: btime ghi 09:14:22Z là giờ first-entry của journal, không phải btime thật 09:14:10Z); recorder silenced trong lúc replay nên ledger KHÔNG ĐỔI (md5 1218397e giữ nguyên 09:18–10:04Z). **KHÔNG CÓ repair #136/#137/#138** (T5-205). F-199-T56-9 vẫn ĐÓNG.

### §1.4 Kiểm lại repair #135 — KHÔNG LÀM LẠI đợt này

- T56-204 đã tái dựng #135 độc lập từ apt log (108 − 2 = 106 gói, tập giống hệt #134, lần thứ 5 liên tiếp — LIMITS T56-204 §1.4). Đợt 205 không có repair mới để tái dựng (T5-205: KHÔNG CÓ repair #136/#137/#138; ledger không đổi). T56-205 chỉ lưu bản sao ledger hiện tại (`ledger-1line-139.jsonl`, md5 1218397e — khớp bản 204) + snapshot dpkg-state sau replay (`dpkg-state-139-postreplay.txt`, 956 dòng — khớp live 956 của T5-205).

## §2. GST + WebKit (h)-198

- GST #139: **thư mục thật (apt)**, 269 file hệ thống = 269 debroot (isomp4 + libav đủ). Giống #137/#128/#131; khác #133/#134/#135 (symlink → debroot). Lúc spawn gst_sys=0 (chưa replay xong); sau replay 269.
- WebKit libs: #139 **CÓ** — kiểm 3 lớp đều dương tính: (1) `dpkg -l | grep webkit/javascriptcore` = 2 (libwebkitgtk-6.0-4 + libjavascriptcoregtk-6.0-1, ii 2.52.6); (2) `dpkg -l` 961 dòng; (3) `ldconfig -p | grep webkit` = 1. Khác #133/#134/#135 (VẮNG cả 3 lớp). NEED 11 gói đủ cả 11 (poll0 log: PASS apt 11/11). **KHÔNG cài tay** (đúng (h)-198 — webkit CÓ là do host replay đầy đủ, không phải T56 cài).
- Hệ quả: T01-205 KHÔNG chạy O8 đợt này (LIMITS T01-205 18.615 B không nhắc WebKit/Chromium/O8 — chỉ survey + GAP); chân O8 đợt 205 chờ T10-205/parent xác nhận từ nguồn khác. T56 chỉ ghi nhận, không suy đoán.

## §3. Cờ cũ — md5 (kiểm lại lúc đóng)

- #139 (mới, 09:37:01Z, replay-day-du poll=0): **9e793f32** (315 B)
- #137 (05:51:57Z, replay-day-du poll=0; backup POSTBOOT_PASS-a7ca9a1b trong round205-t56): **0a52c427** (315 B, khớp LIMITS T56-204 §3)
- #135 (23:55:18Z, repair-som-quyet-h poll=1; backup POSTBOOT_PASS-8ea1f5e3 trong round204-t56): **2da35aef** (324 B, mang từ LIMITS T56-204 §3 — không kiểm lại đợt này)
- #134 (21:28:09Z, repair-som-quyet-h poll=1; backup POSTBOOT_PASS-bd22dffd): **f42af6ee** (324 B, mang từ LIMITS T56-203 §3 — không kiểm lại đợt này)
- #133 (20:50:33Z, repair-som-quyet-h poll=1; backup POSTBOOT_PASS-05bda90d): **86bb2696** (324 B, mang từ LIMITS T56-203 §3 — không kiểm lại đợt này)
- #131 (15:12:20Z, replay-day-du poll=0; backup POSTBOOT_PASS-7d642f2a): **f691ab08** (315 B, mang từ LIMITS T56-203 §3 — không kiểm lại đợt này)
- #138: **KHÔNG CÓ CỜ** (F-205-T56-1). #136: **KHÔNG CÓ CỜ** (đứng). #132: **KHÔNG CÓ CỜ** (đứng). Chỉ #139/#137 được kiểm lại trực tiếp đợt này.

## §4. T01-205/T7-205 — (m) thô + run + cửa slot (ghi nhận, T56 không tự phân loại)

- **Ghost restart ~03:07Z — ĐÃ CÓ KẾT LUẬN (T01-205 LIMITS §2): DAEMON/RUNTIME RESTART, KHÔNG PHẢI REBOOT VM; số boot #137/#138 ĐỨNG YÊN** (beat :00:00 vắng 03:00:00Z + tiền lệ vắng 20:00 27/11 không reboot + một lần ngừng daemon duy nhất giải thích cả hai). Số hiệu #139 không còn caveat lệch +1.
- **(m) thô (T01-205.done + T7-205.done đồng thuận, T2-205 phân loại CUỐI): #138 THÔ = 1 requeue DƯƠNG trong cửa (+37,550 s, biên 12,25 s)**; **#139 THÔ = 0** (requeue +31,624 s, TRƯỚC cửa 1,376 s — sát biên dưới). T7-205 độc lập KHỚP cả hai số.
- Runs (T7-205.done): run 215 **TIMEOUT** 08:40:21Z cf 235 s → **CA MỚI #36** (họ CA 35 → 36; 31 dòng DB + 5 hồ sơ); (n)-204 CHƯA GHI #36 (F-205-T7-2; T10-205 phải đưa vào (n)-205). Run 216 (29d27415) = **run đợt 205 theo đĩa** (sched 08:35:51Z), RUNNING; dispatch muộn +270,803 s (chờ run 215 timeout xong); requeue sau boot mới 09:14:10Z. Run 213/214/212/211/210/208 ỔN ĐỊNH (run 208 finished_at 09:16:08Z). **Chuỗi SUCCEEDED GIỮ 0.**
- Cửa slot 205 **LÀNH**: HB 7/7 đúng giờ + DR 4/4 đúng giờ — chuỗi lành đề xuất **0 → 1**. **0 lặng mới** (max gap 1.579,863 s, dưới ngưỡng 0,137 s — sát nhất từ trước tới nay; gap thứ hai 1.579,784 s, dưới ngưỡng 0,216 s). S12 = OUTAGE #10 ĐÃ CHỐT ở (n)-204. W1-ACTIVE: cả hai đường VẮNG lúc T7 kiểm 09:18Z + 09:27Z.
- ENOSPC (T56 chỉ đếm thô — chuỗi thuộc T9-205): **#139 = 26 dòng** (đếm lúc ~10:04Z — cận dưới, journal còn sống; T9-205 xác minh số cuối); dòng đầu 09:16:10Z = boot+120 s — VỀ mẫu ~110 s như #135/#136 (khác #137 boot+958 s — xem F-204-T56-4). dmesg = 0. Nguồn: home-assistant-ensure.service, inotify watch (giống mọi đợt).
- GAP: §133 viết xong (2.644 dòng, verify 16/16) + bullet ĐÍNH CHÍNH §132 bằng quyết parent 204 (aggregate THẬT md5 140c0a53; §14.2 KHÔNG SẠCH — điền sẵn thứ 20) + sửa inline watcher-204 chết theo #138. GAP 2.644 dòng, 1.234.963 B. T01 là luồng DUY NHẤT sửa GAP đợt này.
- O8: không có dữ liệu O8 trong LIMITS T01-205 (xem §2).

## §5. Lock health (T6)

### §5.1 Số đếm cuối (10:02:37Z, analyze-log.py trên vite-lock-v2.log)

- total cleaned 3171; TICKET 919 / ACQUIRED 908 / RELEASED 895; COOLDOWN 425 / STALE-LOCK 13 / STALE-TICKET 1 / TIMEOUT 10; pairs 895; double-acquire 7; still_held_at_end=0; held_owners=[].
- So với T56-204 kiểm cuối (06:22:34Z: 3139; 910/899/886; COOLDOWN 420; STALE-LOCK 13; pairs 886; double-acquire 7; held 0): Δ cleaned +32, TICKET +9, ACQUIRED +9, RELEASED +9, COOLDOWN +5, STALE-LOCK 0, pairs +9, double-acquire 0. Chênh ACQ−REL = 908−895 = **13 = 13 STALE (giữ nguyên) + 0 đang giữ**.
- 9 cặp mới đối chiếu khớp từng dòng: t8-round204 ×6 (sau khi T56-204 đóng, 06:22–07:11Z — dòng cuối RELEASED 07:11:31Z hold 222 s) + t4-round205 ×3 (3 attempt — xem §6). 0 dòng nào của T56 trên log thật. 0 RELEASED không ACQUIRED trước, 0 TIMEOUT mới (cuối 19/11 15:50:28Z). **Kết luận: lock KHỎE, trống lúc đóng.**
- T4 giữ lock attempt1 09:49:20–09:52:46Z (hold 206 s), attempt2 09:53:28–09:56:30Z (hold 181 s, wait 1 s), attempt3 09:56:53–10:00:26Z (hold 213 s).

### §5.2 #138 + #139 KHÔNG GIẾT HOLDER — chuỗi 13 → 15 (nếu parent xác nhận số hiệu)

- #138: dòng lock cuối trước btime 07:13:16Z là t8-round204 RELEASED 07:11:31Z (hold 222 s). Lock trống **105 s** trước btime. **#138 KHÔNG GIẾT HOLDER.**
- #139: dòng lock cuối trước btime 09:14:10Z vẫn là t8-round204 RELEASED 07:11:31Z; 0 dòng 07:11:31–09:14:10Z. Lock trống **7.359 s** trước btime. **#139 KHÔNG GIẾT HOLDER.**
- Chuỗi holder: 13 (#137, (i)-204) → **14 (#138) → 15 (#139)** (nếu #136 + #137 + số hiệu xác nhận).

### §5.3 Snapshot zombie / X11 (10:06Z)

- Snapshot: zombie 0; socket X11 **X193** (mtime 09:56Z — trùng giờ T4 attempt2/3) còn sót lại mà không còn tiến trình Xvfb nào (pgrep Xvfb = 0). Cùng lớp F-204-T56-8 (X193 trên #137) — X193 này là MỚI trên #139 (/tmp bị xóa theo reboot). Socket sót sẽ sạch ở reboot sau; không ảnh hưởng đo đạc (T4 đã đóng cả 3 attempt).

## §6. (A) + suite + monitor + T4-205 (ghi nhận)

- Script: suite `apps/web/scripts/test-vite-lock-v2.sh` md5 **a89c0676** (không đổi). Lock v2 md5 **520b8baa**; lock v1 md5 **fd21193c** (cả hai khớp đợt 204). Postboot check md5 **5003fd88**.
- 5 script 205 sinh bằng `hidden_files/round205-t56/gen-suite-205.py` từ bản 204 + **giữ SUA F-198-T56-3 (monitor + gate-check xem CẢ HAI đường poll log T4) + SUA F-199-T56-2 (gate-check chỉ xét dòng MỚI kể từ baseline)**: `t7-gate-monitor-205.sh`, `run-harness-205.sh`, `suite-runner-205.sh`, `t7-control-a205.sh`, `t7-block-a205.sh` (copy verbatim — không chứa token đợt). Tất cả bash -n OK; 0 token chức năng 204 sót.
- **Suite trên #139: 9/9 × 6 lượt, rc=0 cả 6** (09:38:56–09:41:10Z, pgid 121468 — lấy từ dòng SUITE-START trong suite-205.log, KHÔNG lấy `$!` — bài học F-203-T56-1 đã áp dụng đúng). Monitor suite 1 START / 1 END, đều "0 cua mo" (START 09:38:59Z pgid=121468, base_t4A=0 base_t4B=24 base_acquired_all=907; END 09:41:14Z). **Đã archive** thành `suite-205-f05ecfa6.log` + `test-v2-t6-run{1..6}-f05ecfa6.log`. **Chuỗi suite xanh 85 → 86 (đề xuất, trên #139).**
- **Harness (A) trên #139 (chạy đầy đủ): 120/120 PASS, 0 FAIL** (09:41:53–09:49:19Z; chunk 1–4 mỗi 30/30, rc=0). **(A) lần thứ 54 (tổng 6.480/6.480) — đề xuất, trên #139.** B1=1 B2=0 cả 120 lần (grep chính xác `^run [0-9]+ -> PASS` = 120, `-> FAIL` = 0; grep thô "PASS" ra 124 do đếm cả 4 dòng summary chunk — xem F-205-T56-8, cùng lớp F-204-T56-7). Churn delays #139 (120 dòng, đã tách `churn-delays-f05ecfa6.txt` — file mới theo đợt, không gộp như F-202-T56-9): min 502 ms, max 3.492 ms, avg 2.002,71 ms. Gate-check mỗi chunk đều qua (acquired_raw=907). Monitor 4 s bọc mỗi chunk: 4 START / 4 END, đều "0 cua mo" (tổng monitor đợt này: suite 1 START / 1 END + harness 4 START / 4 END; 0 KILL). **Harness kết thúc 09:49:19Z, T4 W1 mở 09:49:20Z — cách nhau 1 s, 0 chồng lấn** (xem F-205-T56-4).
- T4-205 monitor (cả hai đường log — F-198-T56-3): T4 chỉ ghi vào `hidden_files/round205-t4/poll-t4.log`; file gốc `hidden_files/round205-t4-poll.log` KHÔNG TỒN TẠI (lỗi cosmetic như F-204-T56-6 — xem F-205-T56-7). T4 poll-wait từ 09:22:48Z trên #139 (poll #1–#38, gate0 T5 PASS từ poll #20 09:37:16Z khi cờ #139 đã có, chờ load1<2 + load5<2 + RAM≥1024 + LOCKOK + BLOCKERS=0). T4 thấy cờ #139 ở poll #20.
- **attempt1 #73: CUA YEN MO poll #36 09:49:20Z → ACQUIRED 09:49:20Z → RELEASED 09:52:46Z (hold 206 s); run-attempt exit=2 — PAGE-WEDGED (writePartial c2DrawLog TIMEOUT 30.000 ms, cả 3 fetch timeout; thoát sau pass 17/20, partial JSON đã ghi; tickCost timeout n=275, blendTick n=219, c2DrawLog n=530) — lượt lỗi, KHÔNG dùng verdict** (đã dùng ngân sách 1/3). Lớp B: load1_max 2,96, RAM min 925 MB (10 mẫu RAM<1024MB), dpkg delta 0, apt/dpkg 0.
- **attempt2 #73: CUA YEN MO poll #37 09:53:28Z → ACQUIRED 09:53:29Z (wait 1 s) → RELEASED 09:56:30Z (hold 181 s); run-attempt exit=2 — PAGE-WEDGED (thoát sau pass 14/20, partial JSON đã ghi; tickCost timeout n=284, blendTick n=226, c2DrawLog n=547) — lượt lỗi, KHÔNG dùng verdict** (đã dùng 2/3). Lớp B: load1_max 4,47, RAM min 1.623 MB, dpkg delta 0, apt/dpkg 0.
- **attempt3 #73: CUA YEN MO poll #38 09:56:53Z → ACQUIRED 09:56:53Z → RELEASED 10:00:26Z (hold 213 s); run-attempt exit=0, 20/20 + LỚP B ĐẠT 5/5 + tickCost median=67,0 ms > 60 — LƯỢT KHÔNG HỢP LỆ** (đã dùng 3/3; poller thoát 10:00:52Z). Lớp B: load1_max 3,45, RAM min 1.476 MB, dpkg delta 0, apt/dpkg 0.
- **Lượt yên #73: KHÔNG CÓ LƯỢT HỢP LỆ — chuỗi lượt yên hợp lệ 1 → 0 (ĐỀ XUẤT, theo số liệu T4; parent quyết (m)-205).** Live-check #24: chờ T9-205 xác nhận độc lập (không có lượt yên hợp lệ làm cơ sở). Verdict thuộc T4-205/T9-205/T10-205 + parent; T56 chỉ ghi nhận. T4-205.done CHƯA có lúc T56 đóng (agent đang phân tích — cùng tiền lệ T56-204 đóng khi T4-204.done chưa có).
- .done 205 lúc T56 đóng: P1, P2, P3, P4, T01, T5, T7 (7 file). Chưa đóng: T2, T4, T8, T9, T10, T56 (đợt này).

## §7. Prune 79

- Luật (đợt 125 §7, parent phê duyệt §12(c)): (a) xóa `cooldown-*` mtime >7 ngày (find -mtime +7 = ≥192h); (b) trần mềm 100 file; (c) không xóa file đợt hiện tại/ngay trước; (d) ghi tên + số file xóa; (e) chỉ chạy khi lock trống.
- Chạy 10:03:09Z. **NGOÀI W1 — 0 VI PHẠM:** lock TRỐNG (dòng cuối RELEASED t4 10:00:26Z), 0 file W1-ACTIVE (kiểm CẢ HAI đường), 0 tiến trình T4 thật (3 attempt-done đã có, poller đã thoát 10:00:52Z) — kiểm lock + W1 + tiến trình T4 thật TRONG CÙNG MỘT LỆNH ngay trước rm (bài học F-203-T56-2 đã áp dụng đúng; kiểm tiến trình bằng tên script .sh đầy đủ, không dùng pgrep -f pattern trùng chuỗi lệnh — bài học F-204-T56-2).
- **XÓA 1 FILE theo điều (a):** cooldown-t8-round152 (Nov 20 06:33, ~195h). Queue: 85 file / 1.190 B → **84 file / 1.176 B**. Tầng tuổi lúc xóa: ≥192h: 1 → 0; ≥168h: 9; ≥72h: 57; ≥48h: 65. Điều (b) KHÔNG kích hoạt (84 < 100). Ghi `prune-time.txt` + `prune-deleted.txt` + `prune-candidates.txt`. **F-147-T6-1 — CHUỖI VẪN 0, lần thứ 26 liên tiếp sau khi đứt tại 179** (file xóa đã qua mốc 168h lúc xóa; parent quyết có tính chuỗi không — cùng tiền lệ đợt 204).

## §8. Findings F-205-T56-n (ghi nhận)

- **F-205-T56-1 (POSTBOOT #138 KHÔNG LÀM ĐƯỢC — giao (r)-204 (4) gặp thực tế đĩa đã đổi):** (r)-204 giao T56-205 làm POSTBOOT #138, nhưng #138 đã chết theo reboot #139 (09:14:10Z) trước khi T56-205 spawn (09:21:53Z); không watcher nào sống trong đời #138 nên không có cờ, không còn journal/dpkg để bù post-hoc. T56-205 ghi nhận #138 là boot không cờ (tổng 33 → 34 đề xuất) và làm POSTBOOT #139 thay thế. Bài học: giao việc theo boot phải kèm điều kiện "nếu boot còn sống lúc đợt mở" (cùng lớp F-204-T56-1).
- **F-205-T56-2 (MEMORY.md MẤT 2 MỤC TRONG LÚC ĐỢT 205 ĐANG CHẠY — CẢNH BÁO MẠO DANH):** lúc ~10:02Z, system file watcher báo MEMORY.md đổi trên đĩa (mtime 09:54:09Z, 13.961 B): 2 bullet "Đợt 202" + "Đợt 203" đã bị XÓA (diff ghi "[2 removed lines not shown]"; kiểm trực tiếp trên đĩa: grep chỉ còn "Đợt 204", không còn "Đợt 202"/"Đợt 203"). Thời điểm xóa 09:54:09Z rơi vào lúc T4 attempt2 đang chạy (09:53:28–09:56:30Z). **T56 KHÔNG sửa MEMORY.md** (không được sửa; chỉ đọc để xác minh). Cùng lớp đợt 204 (MEMORY.md bị sửa trong lúc parent đóng — lần đầu tiên). Parent/main agent cần kiểm lại và khôi phục nếu cần; T56 chỉ ghi nhận, không tự viết lại.
- **F-205-T56-3 (lists #139 = 37, khác #137 = 71 — cùng dpkg 1.510 dòng):** replay #139 cài đúng tập như #137 (dpkg.log 1.510 dòng, dpkg -l 961, live 956, GST 269, webkit đủ — T5-205 xác nhận 37/37 PASS, replay DONE 172/173) nhưng `/var/lib/apt/lists/` chỉ có 37 file thay vì 71 như #137. Không ảnh hưởng tiêu chí cờ (dpkg >100, ổn định, postboot exit 0, GST/webkit đủ) — chỉ ghi nhận khác biệt, không đổi caveat (b2). T5-205 không báo động.
- **F-205-T56-4 (harness kết thúc 1 s trước W1a — biên sát nhất từng ghi):** HARNESS-END 09:49:19Z, T4 CUA YEN MO poll #36 09:49:20Z. 0 chồng lấn (monitor cuối END 09:49:16Z "0 cua mo"; gate-check chunk 4 qua lúc acquired_raw=907, trước khi T4 TICKET 09:49:20Z). So sánh: đợt 204 biên 5 s. Biên 1 s vẫn đứng nhờ monitor + gate-check, nhưng là biên sát nhất — T56-206 lưu ý không kéo dài harness sát giờ T4 mở cửa.
- **F-205-T56-5 (lượt yên #73: 0 lượt hợp lệ — attempt1/2 PAGE-WEDGED, attempt3 tickCost 67,0 ms):** attempt1/2 exit=2 do trang wedged (writePartial c2DrawLog timeout 30 s, cả 3 fetch timeout; thoát sau pass 17/20 và 14/20); attempt3 20/20 + lớp B 5/5 nhưng tickCost median 67,0 ms > 60 (cộng F-146-T4-1). Chuỗi lượt yên hợp lệ 1 → 0 đề xuất; live-check #24 chờ T9-205. Verdict thuộc T4/T9/T10 + parent.
- **F-205-T56-6 (ĐÍNH CHÍNH SỐ HỌC MARKER — T01-205 đọc lệch 1, tiếp nối F-204-T10-6):** T01-205 LIMITS ghi "Marker 86 — ĐÃ QUYẾT ở (e)-204; 87 nếu #138 xác nhận" — **SAI SỐ GỐC.** Chuỗi đã xác minh: (e)-202 marker 82 → 85; T56-203 đề xuất 85 → 86 nếu #135 xác nhận; (e)-203 chốt 86 (T56-204 header ghi "marker 85 -> 86"); (e)-204 "Marker 86 → 87 (#137 xác nhận; #136 chưa xác nhận — nếu T01-205 xác nhận #136 sau, marker → 88)" — tức **giá trị sau 204 là 87**, không phải 86. T01 đã lấy vế trái của mũi tên (86) làm giá trị đã quyết. **Số đúng đợt này: 87 → 88 nếu #139 xác nhận (T01 survey 9 nguồn tươi); 89 nếu cả #138 + #139 đều xác nhận; #138 không cộng thêm trừ khi parent xác nhận từ bằng chứng còn lại.** T56 chỉ ghi ỨNG VIÊN, không tự nâng (theo brief). Parent quyết (e)-205.
- **F-205-T56-7:** lỗi cosmetic "No such file" cho đường poll log T4 gốc (round205-t4-poll.log không tồn tại — T4 chỉ ghi đường mới) lặp lại như F-204-T56-6; monitor/harness xử lý được (wc -l → 0), không ảnh hưởng gate-check.
- **F-205-T56-8:** artifact đếm "124" của runner lặp lại (F-204-T56-7): grep thô "PASS" trên t7-a205-churn.log đếm cả 4 dòng summary chunk → 124. Số thật 120/0 (grep `^run [0-9]+ -> PASS/FAIL`). Không sửa script giữa đợt.
- **F-205-T56-9:** socket X11 X193 mtime 09:56Z (trùng giờ T4 attempt2/3) còn sót mà không còn tiến trình Xvfb nào. Cùng lớp F-204-T56-8. Sẽ sạch ở reboot sau; không ảnh hưởng đo đạc.
- **Trạng thái F-204-T56-n:** -1 (POSTBOOT #136 không làm được) — TÁI DIỄN thành F-205-T56-1 (#138); -2 (prune abort giả do pgrep tự-khớp) — KHÔNG tái diễn (kiểm bằng tên script đầy đủ); -3 (replay #137 khôi phục webkit) — TÁI DIỄN dạng tích cực (#139 replay đầy đủ, webkit CÓ); -4 (ENOSPC #137 dòng đầu boot+958 s) — KHÔNG tái diễn dạng đó (#139: boot+120 s, về mẫu ~110 s); -5 ((r)-203 ghi sai run) — KHÔNG tái diễn ((r)-204 không ghi số run; T7-205 xác định run 216 theo đĩa); -6 (poll log gốc) — TÁI DIỄN thành F-205-T56-7; -7 (artifact 124) — TÁI DIỄN thành F-205-T56-8; -8 (X193) — TÁI DIỄN thành F-205-T56-9 (X193 mới trên #139); -9 (caveat O8 tách trước/sau repair) — KHÔNG áp dụng đợt này (không có dữ liệu O8 từ T01-205); -10 (tính tay khoảng thời gian sai) — KHÔNG tái diễn (mọi khoảng tính bằng python/date).

## §9. Đề xuất cho parent (quyết ở aggregate 205)

- (a) Chấp nhận phần T56 đợt 205 (watcher-205 + respawn, POSTBOOT #139, lock, (A), suite, prune 79, marker) — 0 vi phạm phía T56 đợt này.
- (b) Cờ #139: **CÓ, caveat (b2)** (replay-day-du poll=0 09:37:01Z, dpkg 1.510, GST thư mục thật, webkit CÓ). Verify độc lập exit=0 byte-identical.
- (c) Xác nhận f05ecfa6 = **#139** (T01 survey 9 nguồn tươi; ghost restart ~03:07Z là daemon restart, không phải reboot — số hiệu đứng); #138 = **#138** (ứng viên — không survey tươi được nữa, parent quyết có xác nhận theo bằng chứng còn lại không: T8/T9-204 bắt trực tiếp + (m) THÔ DƯƠNG + T9 đo trực tiếp); **tổng boot không cờ 33 → 34** (#138 không cờ — F-205-T56-1).
- (d) Holder #138 KHÔNG GIẾT → chuỗi 13 → 14; #139 KHÔNG GIẾT → chuỗi 14 → 15 (nếu số hiệu xác nhận).
- (e) (A) lần 54 (6.480/6.480, #139) + suite xanh chuỗi 86 (#139).
- (f) Prune 79 (xóa 1, queue 85 → 84); F-147-T6-1 chuỗi VẪN 0 lần 26 (parent quyết có tính không — file xóa đã qua mốc 168h).
- (g) Hướng (3) GIỮ 46 (theo (i)-204; parent quyết).
- (h) WebKit libs — #139 CÓ hoàn toàn (libwebkitgtk-6.0-4 ii 2.52.6 + libjavascriptcoregtk-6.0-1). KHÔNG cài tay (đã có sẵn do replay).
- (i) **Marker 87 ĐÃ XÁC MINH → 88 nếu #139 xác nhận (89 nếu thêm #138)**: đường dẫn `/home/hatch/.config/vcut-persistence-marker`, 239 B, mtime 2026-11-20 11:39:47Z, md5 cb7102c0 — sống qua 2 boot mới (#138 + #139). T56 chỉ ghi ỨNG VIÊN, không tự nâng (theo brief). **Đính chính F-205-T56-6:** T01-205 ghi gốc 86 là LỆCH 1 (giá trị sau 204 là 87 theo (e)-204).
- (j) Ledger: KHÔNG CÓ repair #136/#137/#138; ledger không đổi (1 dòng, 3.107 B, md5 1218397e, ts 1795823718, added 173); reseed #139 silenced đúng lần thứ 5; replay #139 DONE 172/173 (T5-205 verify 37/37 PASS).
- (k) Lượt yên #73: 3 attempt, 0 lượt hợp lệ — chuỗi 1 → 0 (đề xuất, theo số liệu T4; parent quyết (m)-205). Live-check #24: chờ T9-205 xác nhận độc lập.
- (l) Chuỗi 12/12: CHƯA quyết được lúc T56 đóng (đợt chưa đóng sổ; T10-205 quyết theo (i)-204).
- (m) Tổng boot không cờ **33 → 34 (đề xuất)** (#138 không cờ; #139 CÓ cờ, không cộng thêm).
- (n) Watcher-206 spawn kịp thời sau 11:35:51Z (END watcher-205) — khoảng không-watcher đợt này 7.717 s, ngắn hơn nhiều so với 16.500 s đợt 204, nhưng vẫn có 1 reboot (#139) xảy ra trong khoảng; T56-206 cần spawn ngay khi mở.
- (o) Replay #139: ĐÃ CÓ replay đầy đủ (không cần replay thêm). Mẫu host replay 3 đợt gần nhất: #137 đầy đủ, #138 không có dữ kiện (không watcher), #139 đầy đủ — T5-206/host làm rõ nếu cần.
- (p) Chồng lấn W1: **T56 0 vi phạm đợt này** (verify + suite + harness đều chạy trước khi W1 đầu tiên mở 09:49:20Z; harness kết thúc 09:49:19Z — cách W1 1 s, 0 chồng lấn; prune + mọi ghi file của T56 chỉ sau khi poller T4 thoát 10:00:52Z). T56 không ghi/xóa file nào trong W1.
- (q) Đính chính gap #138 → #139: **7.254 s** (2h00m54s). Gap #137 → #138: 6.753 s (T01-205). Đợt 205 (tính tới lúc T56 đóng) chỉ có 1 boot #139 cho suite/(A)/lượt yên — O8 không có dữ liệu từ T01-205.
- (r) T56-206: spawn watcher-206 kịp thời + POSTBOOT boot mới (nếu có) + replay; kiểm pgid monitor từ SUITE-START log (F-203-T56-1 đã áp dụng đúng đợt này); KHÔNG ghi/xóa file trong W1 (F-203-T56-2 đã áp dụng đúng đợt này); tính khoảng thời gian bằng lệnh, không tính tay (F-204-T56-10); kiểm tra pgrep tự-khớp trước khi dùng làm điều kiện abort (F-204-T56-2); kiểm số gốc marker theo chuỗi (e)-202/(e)-203/(e)-204 trước khi ghi (F-205-T56-6); kiểm MEMORY.md sau khi đóng xem có mục nào bị xóa/sửa lạ không (F-205-T56-2).

## §10. Sai số của chính T56-205

- Phiên exec spawn watcher báo lỗi exit 1 (lệnh `head` chạy sai cwd do `cd` nằm trong lệnh nền) — chỉ lỗi cosmetic của phiên spawn; watcher đã verify độc lập (ps + START line + poll đầu). Không ảnh hưởng chức năng.
- Chạy 3 phiên chờ nền thừa (sleep 420/540/600) rồi kill bằng SIGTERM sau khi vòng chờ chính báo replay tiến triển — không mất dữ liệu, chỉ thừa phiên.
- Poll `process.poll` lặp lại nhiều lần trong lúc chờ replay/suite thay vì kết thúc lượt và chờ kết quả tự về — tốn lượt, không ảnh hưởng dữ liệu.
- Header watcher ghi "~7.650 s" lúc sinh (ước lượng trước spawn) — đã sửa thành 7.717 s đúng theo START thật (chỉ comment).
- ENOSPC #139 = 26 dòng là cận dưới lúc 10:04Z (journal còn sống, số có thể tăng nhẹ; T9-205 xác minh số cuối).
- Lock count lần 1 (09:25Z) lấy lúc chưa có dòng T4 (baseline); count cuối 10:02:37Z sau khi W1 đóng hẳn (held 0) mới là chuẩn. T10 dedup toàn cục là chuẩn.
- (m) #138/#139 THÔ không truy vấn được đợt này (chưa rõ bảng/eid trong muse.db) — giao T2-205; T01-205/T7-205 đã có (m) thô cả hai boot, đồng thuận.
- O8 đợt này: T56 không có dữ liệu O8 (T01-205 LIMITS không nhắc O8) — không tự suy đoán; T10-205/parent xác nhận chân O8 từ nguồn khác.

## §11. Batch stage

- 1 file mới: `docs/PHASE9_ROUND205_T56_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round205-t56-infra.txt` (NUL-delimited, 1 entry).
- KHÔNG stage file làm việc trong `hidden_files/round205-t56/` (chỉ để tham chiếu).
- Chờ push: đợt 204 = 13/39/38/31 (theo aggregate 204 §14.2) + đợt 205 (T10-205 đếm lại) + 1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (chưa quyết).
