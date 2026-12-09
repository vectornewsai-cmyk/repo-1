# PHASE 9 — ROUND 204 — T56: INFRA / WATCHER / LOCK — LIMITS

**Đợt:** 204. **Luồng:** T56 — infra/watcher + POSTBOOT_PASS + lock + prune + marker.
**Trạng thái:** ĐÃ ĐÓNG. Watcher-204 đang chạy (pid 4146, START 05:44:53Z, boot a7ca9a1b, END 08:35:51Z). POSTBOOT_PASS #137 ĐÃ CÓ cờ (replay-day-du, poll=0, verify độc lập byte-identical). **#136 KHÔNG CÓ CỜ** — không watcher nào sống trong đời #136, không bù post-hoc được (F-204-T56-1).
**Kết quả chính:** HAI REBOOT trong khoảng không-watcher — #136 (btime 01:09:53Z, giết watcher-203) + #137 (btime 05:20:43Z, boot hiện tại). Host replay ĐẦY ĐỦ trên #137 (dpkg 2 → 1.510 dòng; webkit CÓ lại — khác mọi boot repair gần đây). Repair #135 kiểm lại ĐÚNG (tập 106 gói giống hệt #134 — lần thứ 5 liên tiếp; fold 2 → 1 đúng như T5-203 dự báo). Suite 9/9 × 6 + (A) 120/120 trên #137 (chuỗi 84 → 85 + lần 53 đề xuất). O8 T01 2/3 trên #137 (WebKit att1 FAIL trước repair). T4-204: 3 attempt, attempt3 HỢP LỆ (lượt yên #72 CÓ lượt hợp lệ, chuỗi 0 → 1 đề xuất). #136 + #137 đều KHÔNG GIẾT holder (chuỗi 11 → 13 đề xuất). Prune 78 xóa 4 file, NGOÀI W1, 0 vi phạm. Marker 85 → 86 đề xuất (87 nếu thêm #137). T56 0 vi phạm đợt này.

**Nguồn quyết DUY NHẤT:** aggregate 203 §14.2 (`docs/PHASE9_ROUND203_LIMITS.md`, 77.820 B, parent CHẤP NHẬN CÓ ĐIỀU KIỆN, lượt handoff 09:37 +07 28/11/2026, đếm lần thứ 171). Quyết dùng: (c) POSTBOOT #135 CÓ caveat (b1); #132 KHÔNG CÓ CỜ (tổng boot không cờ 32); #133/#134/#135 XÁC NHẬN, #136 ỨNG VIÊN; (e) marker 85 → 86; (i) holder chuỗi 10 → 11, (A) 120/120 lần 52, suite xanh 83 → 84, hướng (3) GIỮ 46; (j) V5 GIỮ LIVE; (m) #132/#133/#134 phân loại CUỐI; (n) S11 8.406 s = OUTAGE #9; (p) vi phạm W1: P1/P2/P3/P4/T2/T56 đều VI PHẠM NHẸ (T56 nặng nhất vì có xóa file), chuỗi 0 vi phạm GIỮ 0; (r) T56-204 respawn watcher + POSTBOOT #136 + kiểm lại repair #135. **Lưu ý (r)(11)-203 + (q)-203:** bản thật §14.2-202 có tiêu đề 'lượt handoff 06:35' (75.747 B sau khôi phục lần một / 75.992 B sau khôi phục lần ba) — T56-204 trích đúng bản này, không dùng tiêu đề 'lượt cron 06:35' của bản giả.
**Nguồn đọc:** `docs/PHASE9_ROUND203_T56_LIMITS.md`, `hidden_files/round203-t56/`, `hidden_files/round204-t56/`, `hidden_files/round204-t01.done`, `hidden_files/round204-t5.done`, `hidden_files/round204-t7.done`, `hidden_files/round204-t4/poll-t4.log`, `/var/lib/hatch/os-intent/ledger.jsonl`.
**Hạn cờ:** ~08:00Z 28/11/2026 (~15:00 +07). **Hạn cứng:** 08:35:51Z (END watcher-204). **Đóng T56:** ~06:27Z.

## §0. Trạng thái lúc mở (~05:41Z 28/11)

- Boot hiện tại lúc mở: `a7ca9a1b-9dd7-4a31-bc54-529a11fca53f`, btime 1795843243 = 05:20:43Z (#137 ứng viên). Không có `round-in-progress.md` (gate sạch — kiểm lúc mở 05:42Z).
- Watcher-203 ĐÃ CHẾT (chết theo reboot #136 01:09:53Z; ps ~05:44Z: 0 process watcher/replay-watch). Khoảng không-watcher: 01:09:53Z → START watcher-204 05:44:53Z = **16.500 s** (4h35m00s — RẤT DÀI, do T56-203 đã đóng ~00:40Z trước reboot; 2 reboot trong khoảng: #136 01:09:53Z + #137 05:20:43Z).
- Trạng thái lúc spawn: REPLAY ĐANG CHẠY (host os-intent replay, apt-get update pid 841 từ 05:35Z, preflight pid 820): dpkg.log **2 dòng**, md5 b341e941, mtime 05:35:42Z; cache 174; lists 3; GST hệ thống 0 file; apt/dpkg đang chạy.
- Marker kiểm lại lúc mở 05:42Z: `/home/hatch/.config/vcut-persistence-marker`, 239 B, md5 cb7102c0, mtime 2026-11-20 11:39:47Z — **SỐNG QUA BOOT #136 + #137**.

## §1. Timeline + Watcher + POSTBOOT_PASS

### §1.1 Timeline (giờ UTC 28/11/2026)

- 01:09:53Z — btime boot MỚI 43e3d296 (REBOOT #136 — xem §1.3). 01:09:53Z — watcher-203 CHẾT (không ai respawn).
- **05:20:43Z — btime boot MỚI a7ca9a1b (REBOOT #137 — xem §1.3).** 05:35:42Z — host replay reseed (dpkg-state 890 → 784; xem T5-204.done).
- 05:35:51Z — đợt 204 mở (run 215 — KHÔNG phải run 214 như (r)-203 giao; xem F-204-T56-5).
- 05:44:53Z — watcher-204 START (pid 4146, boot a7ca9a1b). 05:46:18Z — T01-204 ACQUIRED lock (O8); 05:52:48Z RELEASED (hold 390 s).
- 05:51:56Z — REPLAY_DONE #137 (dpkg 1.510 dòng, ổn định); 05:51:57Z — FLAG-WRITTEN #137 (replay-day-du poll=0). 05:54:41Z — verify độc lập #137 exit=0 (xem §1.4).
- 05:55:00Z — suite #137 START (pgid 14766); 9/9 × 6, DONE 05:57:11Z.
- 05:57:53Z — harness #137 START; chunk 1–4 30/30 ×4; HARNESS-END 06:05:02Z (120/120).
- 06:05:07Z — T4 W1 attempt1 mở; 06:08:42Z RELEASED (hold 215 s); attempt1 20/20 nhưng LỚP B VI PHẠM.
- 06:12:49Z — T4 W1 attempt2 mở; 06:16:39Z RELEASED (hold 230 s); attempt2 20/20 nhưng LỚP B VI PHẠM.
- 06:17:48Z — T4 W1 attempt3 mở; 06:21:17Z RELEASED (hold 209 s); attempt3 20/20 + lớp B 5/5 + tickCost median 47,0 ms — LƯỢT HỢP LỆ; poller thoát 06:21:40Z.
- 06:24:49Z — PRUNE 78 (xóa 4 file, NGOÀI W1 — xem §7). ~06:27Z — T56 đóng.

### §1.2 Watcher-204 (spawn)

- Script tạo mới bằng generator `hidden_files/round204-t56/gen-watcher-204.py` từ `round203-t56/replay-watch-203.sh` (thay DIR → round204-t56, OLD_T5_DIR → round203-t56, LOG → replay-watch-204.log, END_EPOCH → 2026-11-28 08:35:51 UTC, token REPLAY-WATCH-204/watcher-204; header viết lại cho 204; bash -n OK; generator tự kiểm tra token 203 còn sót — 0 sót chức năng; comment header ghi SAI khoảng không-watcher 15.900 s lúc sinh, đã sửa tay thành 16.500 s đúng trong cả script + generator — xem F-204-T56-10).
- Giữ SUA F-201-T56-1 (write_flag bỏ qua khi cờ cũ cùng boot — ALREADY-PASS; khởi động kiểm tra cờ cũ cùng boot → done=1 ngay). Fix CHƯA KÍCH HOẠT đợt này (không lần spawn nào rơi vào boot đã có cờ).
- **Spawn: START 05:44:53Z, pid 4146, boot a7ca9a1b, END 08:35:51Z.** INIT: dpkg 2 dòng, md5 b341e941, mtime 05:35:42Z, cache 174, lists 3, gst_sys 0, apt=[841] (replay đang chạy).
- Spawn bằng đường dẫn TUYỆT ĐỐI (`nohup bash /abs/path/replay-watch-204.sh > nohup.log 2>&1 & disown` — F-167-T5-2); verify độc lập bằng ps + START line + poll đầu (05:44:53Z, apt=[841]). Phiên exec spawn `proc_203d50eadccd` đã hoàn tất — **KHÔNG kill session này; watcher pid 4146 độc lập (disown).** Tương tự: session spawn suite `proc_5b67f4ddde79` + harness `proc_5902a5fab1e7` đã hoàn tất (output-drain timeout, tiến trình con vẫn chạy đúng thiết kế) — KHÔNG kill.
- Watcher-204 vẫn SỐNG lúc T56 đóng (06:27:17Z, elapsed ~42:24); poll đều 30 s, dpkg 1.510 md5 f166f64a, gst 269, cache 174, lists 71. Chỉ 1 FLAG-WRITTEN trong log (05:51:57Z).

### §1.3 REBOOT 01:09:53Z (#136) + REBOOT 05:20:43Z (#137) + REPLAY ĐẦY ĐỦ + POSTBOOT_PASS #137

- **Bằng chứng reboot #137:** boot_id mới `a7ca9a1b-9dd7-4a31-bc54-529a11fca53f`; btime 1795843243 = **05:20:43Z** (uptime -s khớp; uptime 20' lúc 05:41Z); journal list-boots chỉ còn idx 0 = a7ca9a1b (first 05:20:56Z); /tmp bị xóa sạch; wtmp begins 05:20:56Z. Gap #136 → #137 = **15.050 s** (4h10m50s). T01-204 survey 9 nguồn tươi 05:43:22Z + 05:45:31Z (xem T01-204.done). Gap #135 → #136 = 7.377 s (đứng từ (e)-203).
- **#136 KHÔNG CÓ CỜ POSTBOOT (F-204-T56-1):** không watcher nào sống trong đời #136 (watcher-203 chết 01:09:53Z, T56-203 đã đóng ~00:40Z; T56-204 mở 05:35:51Z — sau khi #136 đã chết theo reboot #137). Không thể POSTBOOT #136 nữa: journal/wtmp/dpkg của #136 đã mất theo reboot #137; T01-204 xác nhận KHÔNG survey 9 nguồn tươi được nữa, KHÔNG bù post-hoc. (r)-203 (8) giao POSTBOOT #136 — KHÔNG LÀM ĐƯỢC vì boot đã chết trước khi đợt mở; T56-204 làm POSTBOOT #137 thay thế theo thực tế đĩa. #136 là boot không cờ thứ hai trong chuỗi gần đây → **tổng boot không cờ 32 → 33 (đề xuất, parent quyết (c)-204)**. #136 thuộc đợt 204 (survey đầu tiên ở 204, theo quy tắc (e)-202). T5-204 xác nhận độc lập: KHÔNG CÓ repair #136 (không dòng ledger nào mang ts trong đời #136; lần ghi duy nhất trên #136 là fold 01:11:15Z).
- **HOST REPLAY ĐẦY ĐỦ trên #137 (KHÁC #135 — không replay; GIỐNG #131 — replay đầy đủ):** từ boot (05:20:43Z) tới DONE 05:51:56Z, replay chạy apt-get update (pid 841, từ ~05:35Z — cell khởi động chậm ~15 phút sau boot, F-204-T5-3) rồi cài đặt: dpkg.log 2 → 52 → 225 → 499 → 1.122 → 1.510 dòng; lists 3 → 71; GST 0 → 269; cache 174 (không đổi — cài từ cache sẵn). Ổn định từ 05:52:27Z (0 apt/dpkg, md5 f166f64a, 3 poll liên tiếp không đổi). Watcher TUYỆT ĐỐI không repair trong lúc apt chạy (thiết kế — poll nào cũng thấy apt=[...] tới 05:51:26Z); DONE theo đường replay khi dpkg >100 + ổn định 2 poll + 0 proc.
- **REPLAY_DONE 05:51:56Z → postboot poll0 exit=0 (hoàn tất 05:51:57Z) → FLAG-WRITTEN 05:51:57Z mode replay-day-du poll=0** (old=8ea1f5e3; cờ cũ #135 backup thành `POSTBOOT_PASS-8ea1f5e3`, md5 2da35aef — khớp cờ #135).
- **Hồ sơ #137 (giống #131/#128, KHÁC #133/#134/#135):** dpkg.log **1.510 dòng**, md5 f166f64a; dpkg -l **961 dòng**; cache **174**; lists 71; GST là **thư mục thật (apt)** 269=269 (isomp4 + libav đủ); **libwebkitgtk-6.0-4 CÓ** (ii 2.52.6-0ubuntu0.24.04.2 + libjavascriptcoregtk-6.0-1; ldconfig -p grep webkit = 1). Replay đầy đủ khôi phục cả webkit (ledger added 173 gồm webkit — khác early-repair chỉ cài 106 gói, không webkit). **Caveat đề xuất: (b2)** (replay đầy đủ, không caveat — như #131/#128, parent (c)-201).
- **Verify độc lập #137: exit=0**, log `t56-postboot-independent-a7ca9a1b.log` md5 **5c58867f** — **byte-identical với poll0 log của watcher** (8 dòng: PASS wrapper K1, 5/5 lib, GST thư mục thật 269=269 isomp4+libav, 11/11 apt, KẾT LUẬN ĐỦ ĐIỀU KIỆN). dpkg md5 f166f64a không đổi trước/sau (1.510 dòng) — verify chỉ đọc.
- **Chạy khi KHÔNG có cửa sổ (b) nào của T4 mở:** T4 W1 đầu tiên mở 06:05:07Z (sau verify ~10 phút); W1-ACTIVE không tồn tại lúc verify. Lưu ý trung thực: lúc verify 05:54:41Z, lock ĐANG ĐƯỢC T01 GIỮ (ACQUIRED 05:46:18Z, O8 đang chạy tới 05:52:48Z) — cùng lớp đợt 203 (verify lúc lock trống là đợt 202; verify lúc T01 giữ lock là đợt 203). Verify chỉ đọc (postboot check-only, không dùng lock, không chạm dpkg/apt); dpkg md5 f166f64a không đổi trước/sau (1.510 dòng) nên kết quả vẫn đứng. Verify 05:54:41Z nằm ngoài mọi cửa sổ (b) của T4 — đúng (p2)-198.
- **Ledger sau replay #137 (chi tiết thuộc T5-204 — đã đóng, verify 42/42 PASS 05:46Z):** ledger 1 dòng compacted (3.107 B, md5 1218397e, ts 1795823718, added 173 — xem §1.4); reseed #137 silenced ĐÚNG (dpkg-state 890 → 784 lúc 05:35:42Z; live == snapshot 784/784; ledger không append do reseed); recorder silenced trong lúc replay nên ledger KHÔNG ĐỔI (md5 1218397e giữ nguyên 05:42–05:47Z). **KHÔNG CÓ repair #136** (xem trên). F-199-T56-9 vẫn ĐÓNG.

### §1.4 Kiểm lại repair #135 (nhiệm vụ 3 của brief — TÁI DỰNG ĐỘC LẬP TỪ APT LOG)

- Apt log `t5-postboot-repair-apt-8ea1f5e3.log` (51.174 B, 687 dòng, md5 50ff6f16): **108 dòng "Setting up"** (tên trần, đã strip hậu tố `:amd64` — lần so đầu quên strip nên ra missing giả 106/106, đã sửa) = 108 dòng "Unpacking"; apt summary: **"2 upgraded, 106 newly installed, 0 to remove and 47 not upgraded"** → 108 − 2 = **106 gói mới** = ledger dòng 2 ts 1795823718 **added 106, removed 0** ✓ (khớp LIMITS T56-203 §1.4 + T5-203.done + T5-204.done). 2 gói upgrade đều là libelf1t64 + libssh-4.
- **Tập 106 gói GIỐNG HỆT repair #134** (diff `/tmp/pkgs-a7ca9a1b-repair135.txt` vs apt log repair #134 trong round202-t56 = IDENTICAL; đã lưu tập 106 vào `hidden_files/round204-t56/pkgs-repair135-106.txt`) — **lần thứ 5 liên tiếp cùng tập** (#130/#133/#134/#135).
- **Fold dòng 2 #135 → compacted ĐÚNG THEO NỘI DUNG (khớp dự báo T5-203 từng số):** ledger hiện tại 1 dòng, 3.107 B, md5 **1218397e**, ts **1795823718**, added **173**, removed [] (bản sao lưu tại `hidden_files/round204-t56/ledger-1line-137.jsonl` + `dpkg-state-137-prereplay.txt`). T5-204: fold lúc **01:11:15Z trên boot #136** (boot+82 s, preflight), tái fold bằng mã host thật → byte-identical; chỉ khác compacted cũ (0213b58d) ở ts — added giữ nguyên 173, thứ tự giữ nguyên. T5-203 dự báo: "compacted mới có ts 1795823718, added 173, 3.107 B" — khớp cả ba. T5-204 xác nhận độc lập lần hai: repair #135 ĐÚNG (42/42 PASS).
- T56-204 chỉ tái dựng #135 theo brief; #136/#137 do T5-204 kiểm (KHÔNG repair #136; reseed #137 silenced ĐÚNG).

## §2. GST + WebKit (h)-198

- GST #137: **thư mục thật (apt)**, 269 file hệ thống = 269 debroot (isomp4 + libav đủ). Giống #128/#131; khác #133/#134/#135 (symlink → debroot). Lúc spawn gst_sys=0 (chưa replay xong); sau replay 269.
- WebKit libs: #137 **CÓ** — kiểm 3 lớp đều dương tính: (1) `dpkg -l | grep webkit/javascriptcore` = 2 (libwebkitgtk-6.0-4 + libjavascriptcoregtk-6.0-1, ii 2.52.6); (2) `dpkg -l` 961 dòng; (3) `ldconfig -p | grep webkit` = 1. Khác #133/#134/#135 (VẮNG cả 3 lớp). NEED 11 gói đủ cả 11 (poll0 log: PASS apt 11/11). **KHÔNG cài tay** (đúng (h)-198 — webkit CÓ là do host replay đầy đủ, không phải T56 cài).
- Hệ quả: O8 WebKit T01-204 attempt2 21/21 PASS 05:51:58Z trên #137 (xem §4) — attempt1 FAIL 05:46:47Z trước khi replay xong (libevent VẮNG, dpkg 2); T01 chỉ ghi tương quan thời gian, KHÔNG kết luận nhân quả (xem F-204-T01 trong T01-204.done).

## §3. Cờ cũ — md5 (kiểm lại lúc đóng)

- #137 (mới, 05:51:57Z, replay-day-du poll=0): **0a52c427** (315 B)
- #135 (23:55:18Z, repair-som-quyet-h poll=1; backup POSTBOOT_PASS-8ea1f5e3 trong round204-t56): **2da35aef** (324 B, cả hai bản giống hệt)
- #134 (21:28:09Z, repair-som-quyet-h poll=1; backup POSTBOOT_PASS-bd22dffd): **f42af6ee** (324 B, mang từ LIMITS T56-203 §3 — không kiểm lại đợt này)
- #133 (20:50:33Z, repair-som-quyet-h poll=1; backup POSTBOOT_PASS-05bda90d): **86bb2696** (324 B, mang từ LIMITS T56-203 §3 — không kiểm lại đợt này)
- #131 (15:12:20Z, replay-day-du poll=0; backup POSTBOOT_PASS-7d642f2a): **f691ab08** (315 B, mang từ LIMITS T56-203 §3 — không kiểm lại đợt này)
- #136: **KHÔNG CÓ CỜ** (F-204-T56-1). #132: **KHÔNG CÓ CỜ** (đứng). Chỉ #137/#135 được kiểm lại trực tiếp đợt này.

## §4. T01-204 O8 + ENOSPC + (m) thô

- T01-204 O8 trên #137 (lock t01-round204 05:46:18–05:52:48Z, hold 390 s; theo T01-204.done — T56 chỉ ghi nhận): WebKit attempt1 exit=2 **FAIL** 05:46:47Z (S1 toggle fail + Target crashed; JSON 2 results/1 ok, md5 6b841b9c) + S1 probe exit=2 05:50:56Z (timeout chờ project mẫu tự load — chết ở S0); attempt2 exit=0 **21/21 PASS** 05:51:58Z (JSON 69f38e0d) + Chromium exit=0 **21/21 PASS** 05:52:48Z (JSON 6ea9ed31); 0 lỗi exit 127; WebKit 27.2; cây: preview.tsx 25dcc7cc (P1-204 đã đổi) + media.ts ac89aeb2. **Chân FULL PASS "O8 3/3" KHÔNG ĐẠT đợt này (2/3)** — khác đợt 203 (3/3 trên #135). Tương quan (không kết luận nhân quả): attempt1 FAIL trước repair (libevent VẮNG, dpkg 2); attempt2 PASS sau khi replay gần xong (S1 PASS 05:51:13.799Z, 43,2 s TRƯỚC cờ POSTBOOT 05:51:57Z).
- (m) thô (T01-204.done + T7-204.done, T2-204 phân loại CUỐI): **#136 THÔ = 1 requeue DƯƠNG trong cửa (+48,345 s)** (eid 11774 requeued_after_restart 01:10:41.345Z = btime+48,345 s; cửa [btime+33; btime+49,8] — biên CHỈ 1,455 s; eid 11775 dispatched +48,446 s + eid 11776 reattached +48,543 s cũng trong cửa; khoảng event bao trùm 640,421 s); **#137 THÔ = 0** (0 event trong cửa [05:21:16; 05:21:32.8Z]; event đầu sau btime eid 11811 reconciled 05:35:38.064Z = btime+895,064 s). T56 không truy vấn DB đợt này.
- Runs (T01-204.done + T7-204.done): run 213 **TIMEOUT** 02:37:52Z cf 121 s → **CA MỚI #34** (finished 121 s SAU hạn cứng 02:35:51Z; started 01:10:41Z = đúng giây requeue (m) #136). Run 214 **FAILED** 03:25:54Z cf 2.882 s → **CA MỚI #35** (started 03:07:49Z = đúng giây requeue eid 11804; daemon restart KHÔNG kèm reboot VM; KHÔNG để lại artifact đợt 204 nào). **Họ CA 33 → 35.** Run 215 RUNNING (02a70b43, sched/started 05:35:51Z đúng giờ — CHÍNH lượt cron đợt 204; **đợt 204 mở ở run 215, KHÔNG phải run 214 như (r)-203 giao** — xem F-204-T56-5). Run 208 finished_at_utc ỔN ĐỊNH 09:16:08Z (lần thứ 5 liên tiếp). Run 212 đọc lại ỔN ĐỊNH cf 103.
- Cửa slot 204 **KHÔNG LÀNH**: HB 8/12 đúng giờ + 1 muộn (+888 s) + 3 thiếu; DR 3/5 + 2 thiếu — chuỗi lành đề xuất **1 → 0**. Chuỗi SUCCEEDED GIỮ 0. **Lặng mới S12 = 7.783,786 s** (03:25:54Z → 05:35:38Z), có reboot 05:20:43Z bên trong → **đề xuất OUTAGE #10** (T7-204). Tổng lặng 28/11 UTC = 7.783,786 s.
- ENOSPC (T56 chỉ đếm thô — chuỗi thuộc T9-204): **#137 = 22 dòng** (đếm lúc ~06:25Z); dòng đầu 05:36:41Z = boot+958 s — KHÔNG về mẫu ~110 s như #135/#136 (xem F-204-T56-4). **Số vẫn tăng lúc T56 đóng** (đếm trong lúc boot còn sống; sau reboot journal cũ bị xóa — bài học đợt 202). dmesg = 0. Nguồn: home-assistant-ensure.service, inotify watch (giống mọi đợt).

## §5. Lock health (T6)

### §5.1 Số đếm cuối (06:22:34Z, analyze-log.py trên vite-lock-v2.log)

- total cleaned 3139; TICKET 910 / ACQUIRED 899 / RELEASED 886; COOLDOWN 420 / STALE-LOCK 13 / STALE-TICKET 1 / TIMEOUT 10; pairs 886; double-acquire 7; still_held_at_end=0; held_owners=[].
- So với T56-203 kiểm cuối (00:37:54Z: 3105; 900/889/876; COOLDOWN 416; STALE-LOCK 13; pairs 876; double-acquire 7; held 0): Δ cleaned +34, TICKET +10, ACQUIRED +10, RELEASED +10, COOLDOWN +4, STALE-LOCK 0, pairs +10, double-acquire 0. Chênh ACQ−REL = 899−886 = **13 = 13 STALE (giữ nguyên) + 0 đang giữ**.
- 34 dòng mới đối chiếu khớp từng dòng: t8-round203 ×22 (6 cycle: 84l10 WebKit TICKET+ACQ 00:52:00Z, REL 01:07:10Z hold 910 s — kẹt #32; 85m4 WebKit 01:07:25–01:09:46Z hold 141 s; 86n2 01:10:01–01:14:27Z hold 266 s — SAU reboot #136; 84l10 Chromium 01:15:29–01:16:40Z hold 71 s; 85m4 Chromium 01:16:55–01:19:07Z hold 131 s; 86n2 Chromium 01:19:22–01:23:14Z hold 232 s; + 4 COOLDOWN) + t01-round204 ×3 (TICKET+ACQUIRED+RELEASED 05:46:18–05:52:48Z, hold 390 s) + t4-round204 ×9 (3 attempt: TICKET+ACQUIRED+RELEASED — hold 215/230/209 s). 0 dòng nào của T56 trên log thật. 0 RELEASED không ACQUIRED trước, 0 TIMEOUT mới (cuối 19/11 15:50:28Z). **Kết luận: lock KHỎE, trống lúc đóng.**
- T01 O8 giữ lock 05:46:18–05:52:48Z (hold 390 s). T4 giữ lock attempt1 06:05:07–06:08:42Z (hold 215 s), attempt2 06:12:49–06:16:39Z (hold 230 s), attempt3 06:17:48–06:21:17Z (hold 209 s).

### §5.2 #136 + #137 KHÔNG GIẾT HOLDER — chuỗi 11 → 13 (nếu parent xác nhận số hiệu)

- #136: dòng lock cuối trước btime 01:09:53Z là t8-round203 COOLDOWN 01:09:47Z (sau RELEASED 01:09:46Z, hold 141 s). Lock trống **7 s** trước btime. **#136 KHÔNG GIẾT HOLDER.**
- #137: dòng lock cuối trước btime 05:20:43Z là t8-round203 RELEASED 01:23:14Z; 0 dòng 01:23:14–05:46:18Z. Lock trống **15.784 s** trước btime (tính tới TICKET t01 05:46:18Z). **#137 KHÔNG GIẾT HOLDER.**
- Chuỗi holder: 11 (#135, (i)-203) → **12 (#136) → 13 (#137)** (nếu #136 + #137 xác nhận).

### §5.3 Snapshot zombie / X11 (06:27Z)

- Snapshot: zombie 0; socket X11 **X193** (mtime 06:17Z — trùng giờ T4 attempt3 mở 06:17:48Z, có thể là display của attempt3) còn sót lại mà không còn tiến trình Xvfb nào (pgrep Xvfb = 0). Cùng lớp F-203-T56-7 (X193 trên #135) — X193 này là MỚI trên #137 (/tmp bị xóa theo reboot). Socket sót sẽ sạch ở reboot sau; không ảnh hưởng đo đạc (T4 đã đóng cả 3 attempt).

## §6. (A) + suite + monitor + T4-204 (ghi nhận)

- Script: suite `apps/web/scripts/test-vite-lock-v2.sh` md5 **a89c0676** (không đổi). Lock v2 md5 **520b8baa**; lock v1 md5 **fd21193c** (cả hai khớp đợt 203).
- 5 script 204 sinh bằng `hidden_files/round204-t56/gen-suite-204.py` từ bản 203 + **giữ SUA F-198-T56-3 (monitor + gate-check xem CẢ HAI đường poll log T4) + SUA F-199-T56-2 (gate-check chỉ xét dòng MỚI kể từ baseline)**: `t7-gate-monitor-204.sh`, `run-harness-204.sh`, `suite-runner-204.sh`, `t7-control-a204.sh`, `t7-block-a204.sh` (copy verbatim — không chứa token đợt). Tất cả bash -n OK; 0 token chức năng 203 sót.
- **Suite trên #137: 9/9 × 6 lượt, rc=0 cả 6** (05:55:00–05:57:11Z, pgid 14766 — lấy từ dòng SUITE-START trong suite-204.log, KHÔNG lấy `$!` — bài học F-203-T56-1 đã áp dụng đúng). Monitor suite 1 START / 1 END, đều "0 cua mo" (START 05:55:20Z pgid=14766, base_t4A=0 base_t4B=23 base_acquired_all=898; END 05:57:16Z). **Đã archive** thành `suite-204-a7ca9a1b.log` + `test-v2-t6-run{1..6}-a7ca9a1b.log`. **Chuỗi suite xanh 84 → 85 (đề xuất, trên #137).**
- **Harness (A) trên #137 (chạy đầy đủ): 120/120 PASS, 0 FAIL** (05:57:53–06:05:02Z; chunk 1–4 mỗi 30/30, rc=0). **(A) lần thứ 53 (tổng 6.360/6.360) — đề xuất, trên #137.** B1=1 B2=0 cả 120 lần (grep chính xác `^run [0-9]+ -> PASS` = 120, `-> FAIL` = 0; grep thô "PASS" ra 124 do đếm cả 4 dòng summary chunk — xem F-204-T56-7, cùng lớp F-203-T56-6). Churn delays #137 (120 dòng, đã tách `churn-delays-a7ca9a1b.txt` — file mới theo đợt, không gộp như F-202-T56-9): min 510 ms, max 3.387 ms, avg 1.843,01 ms. Gate-check mỗi chunk đều qua (acquired_raw=898). Monitor 4 s bọc mỗi chunk: 4 START / 4 END, đều "0 cua mo" (tổng monitor đợt này: suite 1 START / 1 END + harness 4 START / 4 END; 0 KILL). **Harness kết thúc 06:05:02Z, T4 W1 mở 06:05:07Z — cách nhau 5 s, 0 chồng lấn.**
- T4-204 monitor (cả hai đường log — F-198-T56-3): T4 chỉ ghi vào `hidden_files/round204-t4/poll-t4.log`; file gốc `hidden_files/round204-t4-poll.log` KHÔNG TỒN TẠI (lỗi cosmetic như F-203-T56-5 — xem F-204-T56-6). T4 poll-wait từ ~05:45Z trên #137 (poll #1–#35, gate0 T5 PASS từ poll #12 05:53:47Z khi cờ #137 đã có, chờ load1<2 + load5<2 + RAM≥1024 + LOCKOK + BLOCKERS=0). T4 thấy cờ #137 ở poll #12.
- **attempt1 #72: CUA YEN MO poll #27 06:05:07Z → ACQUIRED 06:05:07Z → RELEASED 06:08:42Z (hold 215 s); run-attempt exit=0, 20/20 NHƯNG LỚP B VI PHẠM (load1_max 5,56, RAM min 477 MB — tự-tải, xem classb-t4-attempt1-a7ca9a1b.txt) — lượt nhiễm, KHÔNG dùng verdict** (đã dùng ngân sách 1/3).
- **attempt2 #72: CUA YEN MO poll #33 06:12:49Z → ACQUIRED 06:12:49Z → RELEASED 06:16:39Z (hold 230 s); run-attempt exit=0, 20/20 NHƯNG LỚP B VI PHẠM (load1_max 4,91, RAM min 875 MB — xem classb-t4-attempt2-a7ca9a1b.txt) — lượt nhiễm, KHÔNG dùng verdict** (đã dùng 2/3).
- **attempt3 #72: CUA YEN MO poll #35 06:17:48Z → ACQUIRED 06:17:48Z → RELEASED 06:21:17Z (hold 209 s); run-attempt exit=0, 20/20 + LỚP B ĐẠT 5/5 + tickCost median=47,0 ms ≤ 60 — LƯỢT HỢP LỆ** (đã dùng 3/3; poller thoát 06:21:40Z).
- **Lượt yên #72: CÓ LƯỢT HỢP LỆ (attempt3) — chuỗi lượt yên hợp lệ 0 → 1 (ĐỀ XUẤT, theo số liệu T4; parent quyết (m)-204).** Live-check #23: chờ T9-204 xác nhận độc lập (T4 attempt3 hợp lệ là cơ sở; T9-204 chưa đóng lúc T56 đóng). Verdict thuộc T4-204/T9-204/T10-204 + parent; T56 chỉ ghi nhận. T4-204.done CHƯA có lúc T56 đóng (agent đang phân tích).
- .done 204 lúc T56 đóng: P3, T01, T5, T7 (4 file). Chưa đóng: P1, P2, P4, T2, T4, T8, T9, T10, T56 (đợt này). T8-204/T9-204 đang làm việc.

## §7. Prune 78

- Luật (đợt 125 §7, parent phê duyệt §12(c)): (a) xóa `cooldown-*` mtime >7 ngày (find -mtime +7 = ≥192h); (b) trần mềm 100 file; (c) không xóa file đợt hiện tại/ngay trước; (d) ghi tên + số file xóa; (e) chỉ chạy khi lock trống.
- Chạy 06:24:49Z. **NGOÀI W1 — 0 VI PHẠM:** lock TRỐNG (dòng cuối RELEASED t4 06:21:17Z), 0 file W1-ACTIVE, 0 tiến trình T4 thật (3 attempt-done đã có, poller đã thoát 06:21:40Z) — kiểm lock + W1 + tiến trình T4 thật TRONG CÙNG MỘT LỆNH ngay trước rm (bài học F-203-T56-2 đã áp dụng đúng). Lần chạy đầu ABORT GIẢ (pgrep -f tự-khớp chuỗi lệnh của chính shell + shell giám sát của agent khác — xem F-204-T56-2; đã sửa thành đối chiếu tên script .sh rồi chạy lại).
- **XÓA 4 FILE theo điều (a):** cooldown-t8-round150-test (Nov 20 01:31, ~197h), cooldown-t8-round150 (Nov 20 01:58, ~196h), cooldown-t8-round151-test (Nov 20 03:27, ~195h), cooldown-t8-round151 (Nov 20 04:48, ~194h). Queue: 88 file / 1.232 B → **84 file / 1.176 B**. Tầng tuổi lúc xóa: ≥192h: 4 → 0; ≥168h: 8; ≥72h: 55; ≥48h: 63. Điều (b) KHÔNG kích hoạt (84 < 100). Ghi `prune-time.txt` (đã sửa) + `prune-deleted.txt` + `prune-candidates.txt`. **F-147-T6-1 — CHUỖI VẪN 0, lần thứ 25 liên tiếp sau khi đứt tại 179** (4 file xóa đều qua mốc 168h lúc xóa; parent quyết có tính chuỗi không — cùng tiền lệ đợt 203).

## §8. Findings F-204-T56-n (ghi nhận)

- **F-204-T56-1 (POSTBOOT #136 KHÔNG LÀM ĐƯỢC — giao (r)-203 (8) gặp thực tế đĩa đã đổi):** (r)-203 giao T56-204 làm POSTBOOT #136, nhưng #136 đã chết theo reboot #137 (05:20:43Z) trước khi đợt 204 mở (05:35:51Z); không watcher nào sống trong đời #136 nên không có cờ, không có repair, không còn journal/dpkg để bù post-hoc. T56-204 ghi nhận #136 là boot không cờ (tổng 32 → 33 đề xuất) và làm POSTBOOT #137 thay thế. Bài học: giao việc theo boot phải kèm điều kiện "nếu boot còn sống lúc đợt mở".
- **F-204-T56-2 (prune lần đầu ABORT GIẢ do pgrep tự-khớp):** lệnh kiểm tra poller dùng `pgrep -f 'poll-wait-t4-204'` đã khớp chính shell exec của T56 (chuỗi lệnh chứa pattern) + shell giám sát của một agent khác (sleep 600 + pgrep cùng pattern) → đếm poller=3, abort oan. Đã sửa: đối chiếu tên script thật (`poll-wait-t4-204.sh` / `run-attempt-204.sh` / `t4-attempt-inner.sh` qua ps) → 0 tiến trình thật, prune lần 2 sạch. Bài học: pgrep -f với pattern trùng chuỗi lệnh của chính mình luôn tự-khớp trong môi trường exec này — dùng tên file script đầy đủ hoặc bracket trick.
- **F-204-T56-3 (replay #137 khôi phục webkit — khác early-repair):** replay đầy đủ cài cả libwebkitgtk-6.0-4 + libjavascriptcoregtk-6.0-1 (ledger added 173 gồm webkit); GST thư mục thật (không symlink); dpkg.log 1.510 dòng (vượt 777 của repair). Hệ quả: POSTBOOT #137 đề xuất caveat (b2) thay vì (b1) như các boot repair gần đây. Đây là lần thứ hai quan sát được replay đầy đủ thật (#131 là lần đầu).
- **F-204-T56-4 (ENOSPC #137 dòng đầu boot+958 s — lệch mẫu ~110 s):** dòng ENOSPC đầu #137 05:36:41Z = boot+958 s, trong khi #135/#136 đều ~110 s. Tương quan (không kết luận nhân quả): cell khởi động chậm ~15 phút sau boot #137 (reseed boot+899 s, F-204-T5-3) — các service hệ thống (kể cả home-assistant-ensure) khởi động muộn theo. T9-204 xác minh số cuối + chuỗi.
- **F-204-T56-5 ((r)-203 GHI SAI RUN MỞ ĐỢT 204):** (r)-203 giao "đợt 204 mở lượt cron 09:35 +07 28/11/2026, run 214" — **SAI: đợt 204 mở ở run 215** (02a70b43, sched/started 05:35:51Z đúng giờ); run 214 FAILED 03:25:54Z là lượt cron trước đó, không để lại artifact đợt 204 nào (T01-204.done + T7-204.done đồng thuận). Chỉ sai nhãn số hiệu, không sai nội dung khác; T2-204/T10-204 kiểm lại số hiệu run khi viết LIMITS (cùng lớp F-203-T10-1/F-203-T10-2).
- **F-204-T56-6:** lỗi cosmetic "No such file" cho đường poll log T4 gốc (round204-t4-poll.log không tồn tại — T4 chỉ ghi đường mới) lặp lại như F-203-T56-5; monitor/harness xử lý được (wc -l → 0), không ảnh hưởng gate-check.
- **F-204-T56-7:** artifact đếm "124" của runner lặp lại (F-203-T56-6): grep thô "PASS" trên t7-a204-churn.log đếm cả 4 dòng summary chunk → 124. Số thật 120/0 (grep `^run [0-9]+ -> PASS/FAIL`). Không sửa script giữa đợt.
- **F-204-T56-8:** socket X11 X193 mtime 06:17Z (trùng giờ T4 attempt3 mở) còn sót mà không còn tiến trình Xvfb nào. Cùng lớp F-203-T56-7. Sẽ sạch ở reboot sau; không ảnh hưởng đo đạc.
- **F-204-T56-9 (caveat chuỗi đo đợt này — O8 tách trước/sau repair):** suite/(A)/lượt yên #72/live-check #23 đều đo trên **#137**; chỉ O8 T01 tách 2 pha (attempt1 FAIL 05:46:47Z TRƯỚC khi replay xong, attempt2 + Chromium PASS 05:51:58–05:52:48Z SAU khi replay gần xong) — parent lưu ý khi đọc chân O8 (2/3). Khác đợt 203 (O8 3/3 đều sau repair #135).
- **F-204-T56-10:** gen-watcher-204.py lần sinh đầu ghi SAI khoảng không-watcher trong comment header (15.900 s thay vì 16.500 s đúng — trừ nhầm 10 phút khi tính tay 01:09:53Z → 05:44:53Z). Đã sửa tay thành 16.500 s trong cả script + generator (chỉ comment, không ảnh hưởng chức năng). Bài học: tính khoảng thời gian bằng `date -d` / python, không tính tay.
- **F-204-T56-11 (kiểm hai đường W1-ACTIVE — quy tắc mới từ F-204-P4-1):** 06:32:34Z kiểm cả hai — repo-root + `round204-t4/W1-ACTIVE` đều KHÔNG tồn tại. Đối chiếu giờ: suite 05:55–05:57Z, harness 05:57:53–06:05:02Z (hết 5 s trước W1a 06:05:07Z), prune 06:24:49Z (sau W1c 06:21:17Z + poller thoát 06:21:40Z), ghi file 06:30Z — **0 chồng lấn với cả 3 cửa W1**. Lúc prune T56 chỉ kiểm đường hidden_files qua find; đường repo-root xác minh vắng sau khi đóng — lần sau kiểm cả hai trước việc nặng.
- **Trạng thái F-203-T56-n:** -1 (sai pgid monitor suite) — KHÔNG tái diễn (pgid lấy từ SUITE-START log, đúng ngay lần đầu); -2 (prune trong W1) — KHÔNG tái diễn (prune sau khi poller thoát, 0 vi phạm); -3 (ENOSPC #135 tăng nhanh) — KHÔNG tái diễn dạng đó (#137: 22 dòng lúc đóng, ~0,5 dòng/phút); -4 (T4 0 lượt hợp lệ) — KHÔNG tái diễn (attempt3 hợp lệ); -5 (poll log gốc) — TÁI DIỄN thành F-204-T56-6; -6 (artifact 124) — TÁI DIỄN thành F-204-T56-7; -7 (X193) — TÁI DIỄN thành F-204-T56-8 (X193 mới trên #137); -8 (churn gộp) — ĐÃ SỬA (churn-delays-a7ca9a1b.txt đã tách per-boot); -9 (caveat chuỗi 3 boot) — KHÔNG tái diễn dạng đó (đợt 204 chỉ 1 boot #137 cho suite/(A)/yên; caveat mới là O8 tách — F-204-T56-9); -10 (caveat chuỗi 3 boot đợt 202) — xem F-204-T56-9.

## §9. Đề xuất cho parent (quyết ở aggregate 204)

- (a) Chấp nhận phần T56 đợt 204 (watcher-204 + respawn, POSTBOOT #137, lock, (A), suite, prune 78, marker) — 0 vi phạm phía T56 đợt này.
- (b) Cờ #137: **CÓ, caveat (b2)** (replay-day-du poll=0 05:51:57Z, dpkg 1.510, GST thư mục thật, webkit CÓ). Verify độc lập exit=0 byte-identical.
- (c) Xác nhận a7ca9a1b = **#137** (T01 survey 9 nguồn tươi); #136 = **#136** (T8/T9-203 bắt trực tiếp + DB (m) THÔ + marker — không survey tươi được nữa, parent quyết có xác nhận theo bằng chứng còn lại không); **tổng boot không cờ 32 → 33** (#136 không cờ — F-204-T56-1).
- (d) Holder #136 KHÔNG GIẾT → chuỗi 11 → 12; #137 KHÔNG GIẾT → chuỗi 12 → 13 (nếu số hiệu xác nhận).
- (e) (A) lần 53 (6.360/6.360, #137) + suite xanh chuỗi 85 (#137).
- (f) Prune 78 (xóa 4, queue 88 → 84); F-147-T6-1 chuỗi VẪN 0 lần 25 (parent quyết có tính không — 4 file xóa đều qua mốc 168h).
- (g) Hướng (3) GIỮ 46 (theo (i)-203; parent quyết).
- (h) WebKit libs — #137 CÓ hoàn toàn (libwebkitgtk-6.0-4 ii 2.52.6 + libjavascriptcoregtk-6.0-1). KHÔNG cài tay (đã có sẵn do replay). O8 WebKit attempt2 21/21 PASS trên #137 là kết quả của T01, không mâu thuẫn.
- (i) **Marker 85 ĐÃ XÁC MINH → 86 nếu #136 xác nhận (87 nếu thêm #137)**: đường dẫn `/home/hatch/.config/vcut-persistence-marker`, 239 B, mtime 2026-11-20 11:39:47Z, md5 cb7102c0 — sống qua 2 boot mới (#136 + #137). T56 chỉ ghi ỨNG VIÊN, không tự nâng (theo brief).
- (j) Ledger: fold dòng 2 #135 → compacted lúc 01:11:15Z trên #136 (đúng thiết kế, T5-204 đã tái fold byte-identical — khớp dự báo T5-203 từng số); repair #135 append dòng 2 (ts 1795823718, added 106) — T5-204 đối chiếu nội dung, verify 42/42 PASS; T56-204 tái dựng độc lập từ apt log: 108 − 2 = 106, tập giống hệt #134 (lần thứ 5 liên tiếp). KHÔNG CÓ repair #136. Host replay đầy đủ #137 (F-204-T56-3) — recorder silenced, ledger không đổi trong lúc replay.
- (k) Lượt yên #72: 3 attempt, attempt3 HỢP LỆ — chuỗi 0 → 1 (đề xuất, theo số liệu T4; parent quyết (m)-204). Live-check #23: chờ T9-204 xác nhận độc lập.
- (l) Chuỗi 12/12: CHƯA quyết được lúc T56 đóng (đợt chưa đóng sổ; T10-204 quyết theo (i)-203).
- (m) Tổng boot không cờ **32 → 33 (đề xuất)** (#136 không cờ; #137 CÓ cờ, không cộng thêm).
- (n) Watcher-205 spawn kịp thời sau 08:35:51Z (END watcher-204) — khoảng không-watcher đợt này 16.500 s là rất dài, do 2 reboot xảy ra trước khi T56-204 mở; T56-205 cần spawn ngay khi mở.
- (o) Replay #137: ĐÃ CÓ replay đầy đủ (không cần replay thêm). Mẫu host replay 3 đợt gần nhất: #135 không, #136 không có dữ kiện (không watcher), #137 đầy đủ — T5-205/host làm rõ nếu cần.
- (p) Chồng lấn W1: **T56 0 vi phạm đợt này** (suite/harness chạy trước khi W1 đầu tiên mở 06:05:07Z; harness kết thúc 06:05:02Z — cách W1 5 s; prune + mọi ghi file của T56 chỉ sau khi poller T4 thoát 06:21:40Z). T56 không ghi/xóa file nào trong W1.
- (q) Đính chính gap #136 → #137: **15.050 s** (4h10m50s). Đợt 204 (tính tới lúc T56 đóng) chỉ có 1 boot #137 cho suite/(A)/O8/lượt yên — trừ O8 T01 tách trước/sau replay (F-204-T56-9).
- (r) T56-205: spawn watcher-205 kịp thời + POSTBOOT boot mới (nếu có) + replay; kiểm pgid monitor từ SUITE-START log (F-203-T56-1 đã áp dụng đúng đợt này); KHÔNG ghi/xóa file trong W1 (F-203-T56-2 đã áp dụng đúng đợt này); tính khoảng thời gian bằng lệnh, không tính tay (F-204-T56-10); kiểm tra pgrep tự-khớp trước khi dùng làm điều kiện abort (F-204-T56-2).

## §10. Sai số của chính T56-204

- gen-watcher-204.py ghi sai khoảng không-watcher trong comment header (15.900 s thay vì 16.500 s) — chỉ comment, đã sửa, không ảnh hưởng chức năng (F-204-T56-10).
- So sánh tập gói repair #135 lần đầu quên strip hậu tố `:amd64` nên ra missing giả 106/106 — đã sửa phương pháp (strip hậu tố như T5-203), kết quả đúng: missing=[].
- Prune lần đầu abort giả do pgrep tự-khớp (F-204-T56-2) — đã sửa điều kiện kiểm tra, prune lần 2 sạch; không mất mát gì ngoài thời gian.
- Lock count lần 1 (05:48:49Z) lấy lúc T01 đang giữ lock (still_held=1 ['t01-round204']) — count cuối 06:22:34Z sau khi W1 đóng hẳn (held 0) mới là chuẩn. T10 dedup toàn cục là chuẩn.
- (m) #136/#137 THÔ không truy vấn được đợt này (chưa rõ bảng/eid trong muse.db) — giao T2-204; T01-204/T7-204 đã có (m) thô cả hai boot.
- Khoảng không-watcher 16.500 s là rất dài — do 2 reboot xảy ra trước khi T56-204 mở (05:35:51Z). Không phải lỗi kỹ thuật, ghi nhận để T56-205 spawn sớm hơn.

## §11. Batch stage

- 1 file mới: `docs/PHASE9_ROUND204_T56_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round204-t56-infra.txt` (NUL-delimited, 1 entry).
- KHÔNG stage file làm việc trong `hidden_files/round204-t56/` (chỉ để tham chiếu).
- Chờ push: 191–203 = 159/579/433/412 (theo aggregate 203 §14.2) + đợt 204 (T10-204 đếm lại) + 1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (chưa quyết).
