# PHASE 9 — ROUND 208 — T56: INFRA / WATCHER / LOCK — LIMITS

**Đợt:** 208. **Luồng:** T56 — infra/watcher + POSTBOOT_PASS + harness (A) + prune + lock + marker.
**Trạng thái:** ĐÃ ĐÓNG. Watcher-208 (lượt 2, pid 3626, START 18:31:11Z, boot dca512b6 #142, END 20:35:51Z) đang chạy lúc đóng. **HAI reboot:** #141 (77a13500, btime 16:21:32Z — đã xác nhận (e)-207) + **#142 (dca512b6, btime 18:27:55Z — MỚI, T56 xác minh trực tiếp)**. **POSTBOOT #142 CÓ cờ** (aa38392c, 18:37:13Z, replay-day-du poll=0 — verify độc lập byte-identical md5 d8093789). **#141 KHÔNG CÓ CỜ** (repair bị reboot #142 giết giữa chừng — §1.4). **Harness (A): 120/120 PASS** (B1=1 B2=0 cả 120 lượt — chuỗi 55 → 56 đề xuất; 3 lần spawn do T4 mở W1a/W1b chen giữa). **Prune 80: XÓA 9 file** (round155 → round163; queue 85/1.190 B → 76/1.064 B) — ĐÚNG luật sau khi poller T4-208 thoát. **F-208-T56-4: chồng lấn kỹ thuật ~2 s** ở đuôi chunk 3 với W1b (2 dòng append log riêng của T56; 0 ảnh hưởng đo — parent phán (p)). Lock KHỎE, trống lúc đóng (950/939/926, COOLDOWN 440, STALE 13, ACQ−REL=13).
**Kết quả chính:** Đợt 208 chạy trên HAI boot. Khoảng không-watcher: 2.525 s + 196 s. Host replay #142 ĐẦY ĐỦ (dpkg 2 → 1.510 trong 557 s; REPLAY_DONE 18:37:12Z). Run 218 SUCCEEDED 17:10:59Z (T01-208); run 219 RUNNING. GAP §135 ĐÃ VIẾT bởi T01-208 (2.664 dòng, md5 036e271b). T4-208: yên #76 0/3 hợp lệ (poll log lúc đóng).

**Nguồn quyết DUY NHẤT:** aggregate 207 THẬT `docs/PHASE9_ROUND207_LIMITS.md` (99.166 B, md5 ff28ed36ab97a8ecde3233acc1b870b1, §14.2 parent 25 quyết (a)–(s), SẠCH lần thứ mười một); aggregate 206 THẬT 76.523 B md5 843864a9; 205 THẬT 74.724 B md5 ba445baa; 204 THẬT 53.362 B md5 9e93a3cc. KHÔNG trích bản giả aggregate 204 (57.310 B, md5 140c0a53) — đã cách ly. Quyết dùng: (c) #140 CÓ cờ (b2), #141 CHƯA CÓ cờ (tổng không cờ GIỮ 34); (e) #141 XÁC NHẬN, marker 89 → 90; (f) #140 FINAL DƯƠNG, #141 THÔ 0 HOÃN sang T2-208, n 64/70 → 65/71; (h) E-247 VẪN MỞ (#141 KHÔNG tính 2/3); (i) holder GIỮ 16, (A) 54 → 55, suite GIỮ 87; (k) replay #140 FULL, KHÔNG repair #140; (n) CA #38 GIỮ, họ CA 36 → 37; (p) P4 VI PHẠM NHẸ, F-207-T56-2 KHÔNG PHẢI vi phạm W1, chuỗi 0 vi phạm 1 → 0; (r)(8) T56-208: spawn watcher NGAY + POSTBOOT #141 + holder qua #141 + CHẠY harness (A) + kiểm poller bằng tên đầy đủ TRƯỚC KHI prune + đối chiếu reboot #141 có phải host không.
**Nguồn đọc:** `docs/PHASE9_ROUND207_T56_LIMITS.md`, `docs/PHASE9_ROUND207_T9_LIMITS.md` (§2/F-207-T9-6), `docs/PHASE9_ROUND207_T7_SCHEDULER_LIMITS.md` (§2/§5), `hidden_files/round208-t56/`, `hidden_files/round208-t4/poll-t4.log` + `windows.md`, `hidden_files/round208-t01.done`, `hidden_files/round208-t5.done`, `/var/lib/hatch/os-intent/ledger.jsonl`, `PHASE9_GAP_ANALYSIS.md` (§135).
**Hạn cờ:** ~20:00Z 28/11/2026. **Hạn cứng:** 20:35:51Z (END watcher-208). **Đóng T56:** ~19:03Z.

## §0. Trạng thái lúc mở (~18:14Z 28/11)

- Boot lúc mở: `77a13500-7fd9-4e58-827d-aaff577d4710`, btime 1795882892 = 16:21:32Z (#141, đã xác nhận (e)-207). **Boot #141 TRẦN — host replay KHÔNG chạy:** dpkg.log 2 dòng (md5 7b80b969, mtime 16:22:32Z); không apt history, không dpkg.log.1; cache 0; lists 3; GST 0; `dpkg -l` 789 (so với 961 trên #140); 0 apt/dpkg đang chạy; 0 lib webkit/gstreamer. Boot trần đầu tiên kể từ #136 (khác #137–#140 đều replay đầy đủ trong vài phút).
- Watcher-207 ĐÃ CHẾT theo reboot #141 (pid 538492, START 15:01:45Z, END 17:35:51Z chưa tới đã bị giết 16:21:32Z; log dòng cuối 16:21:49Z vẫn boot fc4892ae — xem F-208-T56-9). ps ~18:15Z: 0 watcher. Khoảng không-watcher lúc mở: 17:35:51Z → 18:17:56Z = **2.525 s** (tính bằng python; dài hơn 1.554 s đợt 207 vì T10-207b đóng muộn 17:54Z + parent viết §14.2 ~17:57Z).
- Marker lúc mở: 239 B, md5 cb7102c0, mtime 2026-11-20 11:39:47Z — **SỐNG QUA #138 + #139 + #140 + #141** (file vẫn đọc 86 — quyết (e)-207: 89 → 90).
- Ledger lúc mở: 1 dòng, 3.107 B, md5 1218397e — không đổi từ #139 (ts 1795823718, added 173). T4-208 lúc mở chưa spawn poller (ps ~18:15Z: 0 poll-wait; poller spawn 18:18Z, pid 263554 — sau khi T56 spawn watcher lượt 1).

## §1. Timeline + Watcher + POSTBOOT_PASS

### §1.1 Timeline (giờ UTC 28/11/2026)

- 16:21:32Z — btime boot #141 (77a13500). 16:22:32Z — dpkg.log #141 đóng băng ở 2 dòng. 17:35:51Z — END watcher-207 (không tới — đã chết theo #141).
- 18:17:56Z — watcher-208 lượt 1 START (pid 256288) + EARLY-REPAIR TRIGGER #141 ngay poll 1 (boot_age 6.984 s, frozen 6.924 s, dpkg 2 dòng). 18:17:58Z — verify form-B exit=1 → `--repair` chạy apt-get update. 18:18Z — poller T4-208 spawn (pid 263554).
- 18:27:55Z — **REBOOT #142 (dca512b6)** — giết watcher lượt 1 + poller T4-208 + phiên exec T56 + xóa /tmp. 18:28Z — host replay bắt đầu trên #142 (pid 813).
- 18:31:11Z — watcher-208 lượt 2 (respawn) START (pid 3626). 18:32:24Z — poller T4-208 mới spawn trên #142. 18:36:33Z — dpkg #142 đạt 1.510 dòng. 18:37:12Z — REPLAY_DONE #142. 18:37:13Z — **FLAG-WRITTEN POSTBOOT #142**.
- 18:38:32Z — harness (A) START (chunk 1–2: 60/60). 18:42:14Z — T4 mở W1a (chunk 3 dừng đúng luật). 18:47:19Z — resume chunk 3 (61–90 PASS). 18:49:03Z — T4 mở W1b (đuôi chunk 3 chồng ~2 s — F-208-T56-4). 18:53:54Z — resume chunk 4 (91–120 PASS). 18:55:44Z — T4 mở W1c (sau chunk 4 xong 5 s). 19:01:16Z — prune 80 (xóa 9 file). ~19:03Z — T56 đóng (watcher vẫn sống).

### §1.2 Watcher-208 lượt 1 — spawn + EARLY-REPAIR #141 (chưa hoàn thành)

- Script tạo mới bằng generator `hidden_files/round208-t56/gen-watcher-208.py` từ `round207-t56/replay-watch-207.sh` (thay DIR/OLD_T5_DIR/LOG/END_EPOCH/token sang 208; header viết lại với nguồn aggregate 207 THẬT — F-208-T56-0; bash -n OK; 0 token 207 sót). Giữ SUA F-201-T56-1 (ALREADY-PASS) — không kích hoạt (không có cờ #141).
- **Spawn lượt 1: START 18:17:56Z, pid 256288, boot 77a13500, END 20:35:51Z.** INIT: dpkg 2 dòng, md5 7b80b969, mtime 16:22:32Z, cache 0, lists 3, gst_sys 0. Spawn bằng đường dẫn TUYỆT ĐỐI (nohup + disown); verify bằng ps + START line + poll đầu.
- **EARLY-REPAIR TRIGGER ngay poll 1** (18:17:56Z): boot_age 6.984 s, frozen 6.924 s, dpkg 2 dòng, 0 apt/dpkg, chưa repair — đủ mọi điều kiện quyết (h). Verify form-B postboot check-only **exit=1** (18:17:58Z, đúng kỳ vọng — xem §1.4). `--repair` bắt đầu: vá GST symlink → debroot (269 file) + `apt-get update` (log `/tmp/l8-postboot-apt.log`).
- **Lượt 1 CHẾT 18:27:55Z theo reboot #142** (xem §1.5) — repair chưa tới phase install: dpkg.log #141 vẫn 2 dòng lúc chết; log repair chỉ tới dòng `INFO apt: lists có thể trống...`; `/tmp/l8-postboot-apt.log` MẤT theo reboot (F-208-T56-3). Không có dòng `--repair exit=` nào — chết giữa `--repair`.

### §1.3 Watcher-208 lượt 2 (respawn) + POSTBOOT #142 CÓ cờ

- **Respawn: START 18:31:11Z, pid 3626, boot dca512b6, END 20:35:51Z.** INIT: dpkg 358 dòng (đang tăng — host replay đang chạy), md5 dc96dca7, mtime 18:31:05Z, cache 44, lists 39, gst_sys 32. Guard `repaired-77a13500` đã tồn tại → `repaired=1` lúc khởi động (không repair lại); dpkg >100 dòng nên nhánh repair không thể kích hoạt trên #142. Spawn bằng đường dẫn tuyệt đối; verify bằng ps + START line + poll đầu (apt=[3577] — apt-get của host replay đang chạy).
- **Host replay #142 (pid 813, PPID 0, bắt đầu 18:28Z):** os-intent replay của host (cache-first `--no-download` rồi install thường). dpkg: 358 → 711 → 1.088 → 1.329 → **1.510 (18:36:33Z)**; gst_sys 32 → **269**; cache 44 → 174; lists 39. btime → REPLAY_DONE = **557 s** (cùng mẫu replay đầy đủ như #139/#140).
- **REPLAY_DONE 18:37:12Z** (dpkg 1.510, ổn định 2 poll, 0 apt/dpkg) → postboot poll0 **exit=0** (18:37:13Z) → **FLAG-WRITTEN boot=dca512b6 mode=replay-day-du poll=0 (old=)**. Cờ md5 **aa38392c** (311 B). Ghi chú `co cu khong-co`: watcher chỉ tìm cờ cũ ở DIR + OLD_T5_DIR (round207-t56) — cờ #140 (bf0510e3) nằm ở round206-t56 nên không được backup; cờ #140 vẫn nguyên tại round206-t56/POSTBOOT_PASS.
- **Verify độc lập #142 (T56-208, 18:37Z): exit=0**, log `t56-postboot-independent-dca512b6.log` md5 **d8093789** — **byte-identical với log poll0 của watcher** (PASS wrapper K1, 5/5 lib, GST thư mục thật 269=269, 11/11 apt). Postboot check script md5 **5003fd88** (không đổi). dpkg md5 0ce2f4bd không đổi trước/sau — verify chỉ đọc.
- **Chạy khi KHÔNG có cửa sổ (b) nào của T4 mở:** verify lúc 18:37Z — T4-208 đang poll-wait (poll #7 18:36:56Z, gate đóng, load1 2,75); W1-ACTIVE vắng cả hai đường; windows.md T4-208 ghi W1a/b/c CHƯA MỞ. Verify chỉ đọc (postboot check-only, không dùng lock, không chạm dpkg/apt).
- **Caveat (b2) GIỮ** theo (c)-207 (parent không gỡ caveat của owner khi không có bằng chứng ngược). **Tổng boot không cờ 34 → 35** (#141 KHÔNG CÓ CỜ — xem §1.4; #142 CÓ cờ nên không cộng thêm).
- **Ledger sau #142:** 1 dòng compacted (3.107 B, md5 1218397e, ts 1795823718, added 173); replay host TẮT recorder theo thiết kế nên ledger KHÔNG ĐỔI (T5-208 xác nhận — xem §4). **KHÔNG CÓ repair #142** (replay host đầy đủ, không cần repair).

### §1.4 #141 KHÔNG CÓ CỜ — repair chưa hoàn thành (F-208-T56-1)

- **Bằng chứng #141 trần:** dpkg.log 2 dòng suốt đời boot (16:22:32Z → 18:27:55Z, 7.583 s); không apt history; lists 3; cache 0; GST 0; `dpkg -l` 789. Host replay KHÔNG BAO GIỜ chạy trên #141 (2h06m23s — vượt xa mọi tiền lệ khởi động muộn: #45 +63', #128 +33m57s). Không có watcher nào khác sống trên #141 (watcher-207 chết 16:21:32Z; T56-208 lượt 1 là watcher duy nhất, spawn 18:17:56Z).
- **Repair #141 (T56-208 lượt 1):** trigger đúng luật (h) 18:17:56Z; verify form-B exit=1 18:17:58Z; `--repair` chạy 599 s nhưng CHỈ tới giữa `apt-get update` — chưa install gói nào (dpkg vẫn 2 dòng). Reboot #142 giết watcher + apt-get giữa chừng. **Kết quả: #141 KHÔNG CÓ cờ hình thức, KHÔNG có repair hoàn thành, KHÔNG có dòng ledger mới** (T5-208 xác nhận độc lập — xem §4).
- **Hệ quả chuỗi:** tổng boot không cờ **34 → 35** (đề xuất). #141 vào cùng nhóm với #132/#136/#138 (không cờ vì không watcher nào sống đủ lâu / không bù post-hoc — tiền lệ F-205-T56-1). Không viết cờ bù cho #141 sau khi boot đã chết.

### §1.5 Reboot #142 (18:27:55Z) — giết watcher lượt 1 + poller T4 + phiên exec (F-208-T56-2)

- **Xác minh trực tiếp boot #142 (T56-208, 18:31–18:32Z):** boot_id `dca512b6-453d-4afb-9fa0-53e056e2bd01` (khác 77a13500); btime 1795890475 = 18:27:55Z; `uptime -s` 2026-11-28 18:27:55; `who -b` Nov 28 18:28; `journalctl --list-boots` chỉ còn 1 boot (first entry 18:28:14Z); `wtmp` begins 18:28:14Z. **Đây là REBOOT thật** (btime + boot_id đều đổi), KHÔNG phải daemon restart. Gap #141 → #142 = **7.583 s** (2h06m23s). Số hiệu #142: không có boot xen giữa #141 → #142 (journal/wtmp chỉ thấy 2 boot liên tiếp) — T01-208/T10-208 xác nhận chính thức; T56 chỉ xác minh btime/boot_id.
- **Thiệt hại:** watcher-208 lượt 1 (pid 256288) chết; poller T4-208 (pid 263554) chết (poll cuối #13 18:28:05Z trên #141 — 10 s sau btime #142, do userspace cũ còn chạy vài giây trong lúc reboot); phiên exec `sleep 110` của T56 bị service restart giữa chừng ("service restarted while it was running"); **/tmp bị xóa sạch** (cả `/tmp/l8-postboot-apt.log` 5.210 B lẫn `/tmp/t56-208-precheck.log` đều mất — xem F-208-T56-3). Không mất dữ kiện nào khác (mọi file làm việc nằm trong `hidden_files/`, trên đĩa bền).
- **Dấu hiệu host:** host replay chỉ bắt đầu SAU reboot (18:28Z, PPID 0) — mẫu reboot do host (cell restart/deploy), giống mọi reboot trước; không có lệnh reboot nào từ guest (không shell history, không cron nào reboot; journal boot cũ đã mất theo reboot). Kết luận: reboot thật, do phía host/cell (không phải guest-initiated theo mọi dấu hiệu còn kiểm được).

### §1.6 Reboot #141 có phải do host không (F-207-T9-6 — đối chiếu)

- **Balloon xả về 0 — xác minh độc lập từ log thô `round207-t9/ram-sampler.log` (luồng chính):** 16:17:19Z 896.972 → 16:18:19Z 695.596 → 16:19:19Z 672.408 → **16:20:19Z 0 → 16:21:19Z 0** (mẫu cuối 13 s trước reboot 16:21:32Z). Luồng live xác nhận 0 lúc 16:20:15Z. Đây là lần ĐẦU TIÊN Balloon=0 trong lịch sử sampler T9 (cả hai luồng) — khớp từng số với T9-207 (F-207-T9-6).
- **Hệ thống khỏe lúc reboot:** RAM avail 5.470.440 kB lúc 16:21:19Z, load1 ~2,5–3,0 — không có áp lực bộ nhớ, không OOM. Không có lệnh reboot nào từ guest (không shell history, không cron nào reboot); các daemon T4/T8/T9 chạy bình thường tới lúc reboot (sampler còn mẫu 16:21:19Z; harness T8 đang chạy; lock trống từ 16:09:59Z).
- **Mẫu sau reboot giống mọi reboot host trước:** run 218 requeue + reattach 16:22:24Z (daemon startup recovery, đổi gen — T7-207), giống hệt run 216 sau reboot #140.
- **Caveat:** journal boot #140 đã mất (volatile) nên không có bản ghi trực tiếp "ai ra lệnh reboot". **Kết luận: reboot #141 do HOST khởi xướng, mức tin cậy CAO** (balloon xả về 0 lần đầu tiên trong ~4 phút trước reboot là chữ ký phía host; guest không tự xả balloon về 0 được; hệ thống khỏe, không trigger reboot từ guest).

## §2. GST + WebKit (h)-198

- GST #142: **thư mục thật (apt)**, 269 file hệ thống = 269 debroot (isomp4 + libav đủ) — verify độc lập 18:37Z xác nhận, không đổi từ đó (watcher poll 19:01:20Z vẫn 269).
- WebKit libs: #142 **CÓ** — verify độc lập PASS apt 11/11 (libwebkitgtk-6.0-4 + libjavascriptcoregtk-6.0-1, ii 2.52.6). **KHÔNG cài tay** (đúng (h)-198 — webkit CÓ là do host replay đầy đủ trên #142; repair #141 của T56 chưa install gì).
- `dpkg -l` 961, live 956 — giống hệt #140. dpkg.log #142: 1.510 dòng, md5 0ce2f4bd, mtime 18:36:33Z (khác md5 #140 3a8f682f do thứ tự/giờ install khác — T5-208 đối chiếu 173 gói).
- O8 đợt 208 thuộc T8-208 (giao (r)-207 (11), một luồng duy nhất); T01-208 KHÔNG chạy O8. T56 chỉ ghi nhận, không suy đoán chân O8.

## §3. Cờ cũ — md5 (kiểm lại lúc đóng)

- #142 (18:37:13Z, replay-day-du poll=0): **aa38392c** (311 B — kiểm lại trực tiếp đợt này)
- #140 (11:39:31Z, replay-day-du poll=0): **bf0510e3** (315 B, khớp LIMITS T56-207 §3 — không kiểm lại đợt này, mang từ §3 đợt 207)
- #139 (09:37:01Z, replay-day-du poll=0; backup POSTBOOT_PASS-f05ecfa6 trong round206-t56): **9e793f32** (315 B, mang từ LIMITS T56-206 §3)
- #137 (05:51:57Z, replay-day-du poll=0): **0a52c427** (315 B, mang từ LIMITS T56-205 §3)
- #135 (23:55:18Z, repair-som-quyet-h poll=1): **2da35aef** (324 B, mang từ LIMITS T56-205 §3)
- #134 (21:28:09Z, repair-som-quyet-h poll=1): **f42af6ee** (324 B, mang từ LIMITS T56-203 §3)
- #133 (20:50:33Z, repair-som-quyet-h poll=1): **86bb2696** (324 B, mang từ LIMITS T56-203 §3)
- #131 (15:12:20Z, replay-day-du poll=0): **f691ab08** (315 B, mang từ LIMITS T56-203 §3)
- #141: **KHÔNG CÓ CỜ** (đứng — F-208-T56-1). #138: **KHÔNG CÓ CỜ** (đứng). #136: **KHÔNG CÓ CỜ** (đứng). #132: **KHÔNG CÓ CỜ** (đứng). Chỉ #142 được kiểm lại trực tiếp đợt này.

## §4. T01-208/T5-208/T7-208 — run + GAP §135 (ghi nhận, T56 không tự phân loại)

- **T01-208 (đã đóng ~18:22Z, TRƯỚC reboot #142):** boot **#141 XÁC NHẬN 9 nguồn tươi** (77a13500, btime 16:21:32Z); **(m) #141 THÔ = 0 ĐỨNG**; #140 FINAL = 1 (parent (f)-207). **Run 218 SUCCEEDED 17:10:59Z** (cf vs claimed CUỐI = 12 s; claimed viết lại +9.296 s sau snapshot T7-207 — F-208-T01-1, phân loại thuộc T7-208 + parent). **Run 219 RUNNING**; run 208 finished_at_utc ổn định lần 9. T01-208 KHÔNG survey được #142 (đóng cờ trước reboot) — survey #142 thuộc T01-209/T10-208.
- **GAP §135 ĐÃ VIẾT bởi T01-208** (giao (r)-207 (5)): GAP 2.654 → 2.664 dòng, md5 **036e271b** (T56 kiểm trực tiếp trên đĩa — khớp .done T01-208); 25 mục parent (a)–(s) theo aggregate 207 THẬT; §135 ghi "T10-207b đóng sổ 17:54Z — MUỘN hơn hạn cứng (F-207-T10-1)". T01 là luồng DUY NHẤT sửa GAP đợt này.
- **T5-208 (đã đóng 18:36Z):** "KHONG CO repair #141 trong ledger"; verify **49/49 PASS**; libevent-2.1-7 tên cũ duy nhất (F-208-T5-4); ledger KHÔNG ĐỔI vì replay tắt recorder (F-208-T5-6). **F-208-T56-6:** .done T5-208 ghi "host replay bat dau 18:28:58Z" dưới nhãn "replay #141" — theo boot_id trực tiếp của T56, replay đó chạy trên **#142** (btime 18:27:55Z). T56 chỉ đối chiếu, không sửa LIMITS T5.
- **T7-208:** chưa đóng lúc T56 đóng. Kết cục run 218/219 + lặng/OUTAGE thuộc T7-208.
- **ENOSPC (T56 chỉ đếm thô — chuỗi thuộc T9-208):** **#142 = 10 dòng "No space left on device"** (journalctl từ btime 18:27:55Z tới ~19:01Z; nguồn: home-assistant-ensure.service, inotify watch). **KHÔNG dùng số 10 làm số chuẩn** — T9-208 xác minh số cuối theo phương pháp của T9 (điểm pre-freeze mới theo (l)-207).
- **O8:** không có dữ liệu lúc T56 đóng (thuộc T8-208). **.done 208 lúc T56 đóng:** P2, T01, T2, T5 (4 file). Chưa đóng: P1, P3, P4, T4, T7, T8, T9, T10, T56.

## §5. Lock health (T6)

### §5.1 Số đếm cuối (~19:01Z, đếm trực tiếp trên vite-lock-v2.log)

- total: TICKET 950 / ACQUIRED 939 / RELEASED 926; COOLDOWN 440 / STALE-LOCK 13 / STALE-TICKET 1 / TIMEOUT 10. (Lưu ý đếm: `grep -c TICKET` cho 951 vì dính 1 dòng STALE-TICKET 16/11 — số chuẩn là `awk $3=="TICKET"` = 950.)
- So với T56-207 kiểm cuối (~15:12Z: 937/926/913; COOLDOWN 435; STALE-LOCK 13): Δ TICKET +13, ACQUIRED +13, RELEASED +13, COOLDOWN +5, STALE-LOCK 0. Chênh ACQ−REL = 939−926 = **13 = 13 STALE (giữ nguyên) + 0 đang giữ**.
- 13 cặp mới đối chiếu khớp: t4-207 W1a/b/c ×3 (15:49/15:58/16:06Z) + t8-round207 ×7 (16:39–16:59Z, tới RELEASED cuối 17:01:07Z hold 81 s — TRƯỚC reboot #141) + t4-208 W1a/W1b/W1c ×3 (RELEASED 18:45:23Z hold 189 s; 18:52:53Z hold 230 s; 18:59:29Z hold 224 s — cả 3 trên #142). Kiểm toàn cục: 11 vé không ACQUIRED, TẤT CẢ đều từ 14–19/11 (r4-round115, s4-wT, t8-round117, t4-wb, t1, t4-wl, t1-smoke-wt, t9, t8-round119, t1-147-round147 ×2) — 0 vé mới nào trong đợt 207/208. 0 dòng nào của T56 trên log thật (T56 KHÔNG BAO GIỜ acquire lock thật). 0 RELEASED không ACQUIRED trước, 0 TIMEOUT mới (cuối 19/11 15:50:28Z). Dòng lock cuối lúc đóng là RELEASED 18:59:29Z — **lock trống lúc đóng.**
- Lock ACQUIRED giữ nguyên 936 suốt chunk 1–2, 937 suốt chunk 3 (sau W1a), 938 suốt chunk 4 (sau W1b) — 0 ACQUIRED mới nào trong lúc từng chunk chạy (trừ lần mở cửa đã dừng chunk — xem §6).

### §5.2 #141 + #142 ĐỀU KHÔNG GIẾT HOLDER — chuỗi 16 → 18 (đề xuất)

- **Reboot #141 (16:21:32Z):** lock cuối trước reboot là t4 RELEASED 16:09:59Z (hold 229 s); 0 dòng lock 16:10–16:21Z; lock TRỐNG → không giết holder.
- **Reboot #142 (18:27:55Z):** lock cuối trước reboot là t8-round207 RELEASED 17:01:07Z (hold 81 s); 0 dòng lock 17:01–18:27Z; lock TRỐNG → không giết holder.
- Tiền lệ đợt 204: 2 reboot đều không giết holder → chuỗi 11 → 13 (+1 mỗi boot). Áp cùng luật: **chuỗi holder 16 → 18** (đề xuất — parent quyết; (i)-207 chỉ giao xác minh qua #141, nay xác minh qua CẢ HAI reboot).

### §5.3 Snapshot zombie / X11 (~19:01Z)

- Zombie 0; socket X11 **0** (/tmp/.X11-unix trống sau reboot #142; pgrep Xvfb = 0). Giống đợt 207 — /tmp mới sau reboot nên không còn socket sót.

## §6. Harness (A) — 120/120 PASS (T56-208 CHẠY theo (r)-207 (8))

- Script: 5 script 208 sinh bằng `gen-suite-208.py` từ bản 207, giữ SUA F-198-T56-3 + F-199-T56-2: `t7-gate-monitor-208.sh`, `run-harness-208.sh`, `suite-runner-208.sh`, `t7-control-a208.sh`, `t7-block-a208.sh`. Tất cả bash -n OK; 0 token chức năng 207 sót (generator assert từng chuỗi gốc — xem F-208-T56-8). Postboot check md5 **5003fd88**; lock v2 md5 **520b8baa** (khớp đợt 205/206/207).
- **Harness (A): 120/120 PASS, 0 FAIL, rc=0 cả 4 chunk** (18:38:32–18:55:39Z, tổng 1.027 s — chạy 3 lần spawn do T4 chen cửa): chunk 1 (1–30) 30/30, chunk 2 (31–60) 30/30, chunk 3 (61–90) 30/30 (resume), chunk 4 (91–120) 30/30 (resume lần 2). Đếm chính xác trên `t7-a208-churn.log`: 120 dòng `run N -> PASS` (N = 1..120, mỗi số đúng 1 lần — kiểm bằng seq 1..120, 0 thiếu 0 trùng), 0 dòng `-> FAIL`. **B1=1 cả 120 lượt, B2=0 cả 120 lượt.** **Chuỗi (A) 55 → 56 (đề xuất)** — xem F-208-T56-7.
- **Gate-check + monitor (4/4 chunk "0 cua mo" — trừ đuôi chunk 3, F-208-T56-4):** mỗi chunk gate-check trước khi chạy (lock cuối RELEASED + 0 CUA YEN MO mới + ACQUIRED không tăng); monitor song song 5 s. Hai lần dừng đúng luật: chunk 3 dừng ở gate-check lần 1 (T4 mở W1a 18:42:14Z — ACQUIRED 937); chunk 4 dừng ở gate-check lần 1 trong resume đầu (T4 mở W1b 18:49:03Z — ACQUIRED 938). W1c mở 18:55:44Z — 5 s SAU khi chunk 4 xong, 0 chồng lấn. Tải nền: load1 0,94–2,75.
- **Suite: T56-208 KHÔNG CHẠY** (không giao ở (r)-207 (8); suite-runner-208.sh chỉ sinh để giữ bộ công cụ đồng bộ). Chuỗi suite xanh **GIỮ 87**. **Phân biệt:** (A) 120 lượt churn của T56 (chuỗi 55 → 56) KHÁC harness vite 6/6 của T8 và KHÁC O8 3/3 (cả hai thuộc T8-208 duy nhất).

## §7. Prune 80 — XÓA 9 FILE (chạy ĐÚNG luật — F-207-T56-2 không tái diễn)

- Luật (đợt 125 §7, parent phê duyệt §12(c)): (a) xóa `cooldown-*` mtime >7 ngày; (b) trần mềm 100 file; (c) không xóa file đợt hiện tại/ngay trước; (d) ghi tên + số file xóa; (e) chỉ chạy khi lock trống.
- Queue lúc kiểm 19:01:16Z: **85 file / 1.190 B**. **9 file đủ điều (a)** (>168h, tính bằng python — KHÔNG dùng `find -mtime +7` trần vì nó làm tròn ngày và chỉ bắt 1 file, xem F-208-T56-10): cooldown-t8-round155 (193,9h) → round163 (170,8h). Điều (b) KHÔNG kích hoạt (85 < 100). Điều (c) thỏa (file đợt 155–163, cũ). Tầng tuổi lúc xóa: ≥168h: 9 → 0; ≥72h: 45; ≥48h: 56.
- **XÓA 9 FILE theo điều (a)** (19:01:16Z): cooldown-t8-round155 → round163. Queue: 85 file / 1.190 B → **76 file / 1.064 B**. Ghi `prune-time.txt` + `prune-deleted.txt` (9 dòng rm -v) + `prune-candidates.txt` (9 đường dẫn).
- **Điều kiện (e) THỎA ĐẦY ĐỦ — khác đợt 207:** prune chạy trong CÙNG MỘT LỆNH kiểm tra: poller T4-208 đã THOÁT (ps -ef grep tên đầy đủ `poll-wait-t4-208.sh` → POLLER-ABSENT — poller tự thoát sau attempt3 18:59:29Z); W1-ACTIVE vắng CẢ HAI đường; lock cuối RELEASED 18:59:29Z (W1c đóng 107 s trước prune). **F-147-T6-1 — CHUỖI VẪN 0 (đề xuất):** 9 file xóa đều qua mốc 168h lúc xóa (170,8–193,9h).

## §8. Findings F-208-T56-n (ghi nhận)

- **F-208-T56-0 (generator 208 kiểm nguồn gốc aggregate bằng md5 trên đĩa):** header watcher-208 ghi đúng aggregate 207 THẬT (99.166 B, md5 ff28ed36, §14.2 parent 25 quyết (a)–(s), SẠCH lần thứ mười một) + aggregate 206 THẬT (843864a9) + aggregate 205 THẬT (ba445baa) + aggregate 204 THẬT (9e93a3cc, SẠCH lần thứ mười); KHÔNG trích bản giả 140c0a53.
- **F-208-T56-1 (boot #141 trần + repair chưa hoàn thành → KHÔNG CÓ CỜ):** xem §1.4. Host replay không chạy trên #141 trong 7.583 s; repair của T56 bị reboot #142 giết giữa `apt-get update`. Tổng boot không cờ 34 → 35 (đề xuất).
- **F-208-T56-2 (reboot #142 giết watcher lượt 1 + poller T4 + phiên exec + xóa /tmp):** xem §1.5. Watcher lượt 1 chết không để lại dòng `--repair exit=`; poller T4-208 chết (poll cuối #13 18:28:05Z); phiên exec T56 bị service restart; /tmp xóa sạch. Bài học: tiến trình nền dài không sống qua reboot cell — respawn là cơ chế phục hồi đứng; kiểm ps lại sau mỗi lần exec bị gián đoạn.
- **F-208-T56-3 (/tmp bị xóa theo reboot #142 — mất 2 log):** `/tmp/l8-postboot-apt.log` (repair #141, 5.210 B) + `/tmp/t56-208-precheck.log` (postboot check-only #141 exit=1) đều mất. Bài học: log repair PHẢI copy ra khỏi /tmp ngay khi có (F-173-T5-9 chỉ áp cho watcher sau `--repair` — lần này watcher chết trước bước copy). Không mất dữ kiện quyết định: repair #141 chưa install gì (dpkg #141 vẫn 2 dòng), T5-208 xác nhận độc lập không repair #141 trong ledger.
- **F-208-T56-4 (chồng lấn kỹ thuật ~2 s ở đuôi chunk 3 với W1b — parent phán (p)):** W1-ACTIVE (W1b) tạo 18:49:03.319Z; chunk 3 ghi 2 dòng cuối vào `t7-a208-churn.log` lúc **18:49:05.210Z — 1,891 s SAU khi W1b mở**; tiến trình churn giả (`sleep` 1,5 s) của run 90 có thể còn sống nốt vài trăm ms sau 18:49:03Z. Monitor 5 s bỏ lỡ (lần kiểm cuối ~18:49:01Z; MONITOR-END 18:49:07Z không kiểm lại log sau khi pgid chết). Mức độ: 2 dòng append vào log RIÊNG của T56 (không chạm file T4, lock log hay cây repo) + 1 `sleep` giả (0 CPU/I/O/lock); load1 lúc mở cửa 0,96 — không nhiễu đo được. Cùng lớp "ghi file trong W1" như F-207-T4-2 (P4 VI PHẠM NHẸ vì ghi `.done` trong W1a) nhưng nhỏ hơn nhiều (2 s đuôi chunk; log riêng vs cờ .done). **Đề xuất: GHI NHẬN, KHÔNG PHẠT** — parent quyết cuối (xem §9(p)).
- **F-208-T56-5 (windows.md T4-208 gán sai nguồn xác nhận #142):** windows.md ghi "#142 ỨNG VIÊN — T01-208 xác nhận số hiệu" — T01-208 đóng cờ ~18:22Z, TRƯỚC reboot #142 (18:27:55Z) nên KHÔNG THỂ xác nhận #142; .done T01-208 chỉ xác nhận #141. Số hiệu #142 do T56 xác minh btime/boot_id trực tiếp (§1.5) + T7-208/T10-208 xác nhận chính thức. T56 chỉ đối chiếu, không sửa windows.md của T4.
- **F-208-T56-6 (T5-208 gán replay 18:28:58Z cho #141 — thực tế là #142):** xem §4. Replay host bắt đầu 18:28:58Z chạy trên boot dca512b6 (btime 18:27:55Z), không phải #141. T56 chỉ đối chiếu, không sửa LIMITS T5 — parent/T10 phán.
- **F-208-T56-7 (brief (r)-207 (8) ghi chuỗi (A) "54 → 55" — đã cũ):** (i)-207 đã quyết (A) 54 → 55 (đợt 207 chạy xong 120/120). Đợt 208 chạy lại 120/120 nên chuỗi đề xuất là **55 → 56**, không phải 54 → 55. Brief sao chép số chuỗi từ (r)-206 (8) mà không cập nhật — T56 chạy theo giao việc (CHẠY harness (A)), số chuỗi lấy theo thực tế đĩa.
- **F-208-T56-8 (generator suite 208 bản nháp sed-mù — đã sửa trước khi chạy):** bản đầu dùng `sed s/207/208/ + s/206/207/` làm hỏng chuỗi history (vd. "dot 205, ke thua dot 207" không khớp nguồn thật "dot 206, ke thua dot 207") khiến assert token sót — T56 viết lại generator với assert từng chuỗi gốc, chạy lại PASS, 0 token sót. Bài học: không dùng sed mù đổi số đợt trong generator — viết lại chuỗi thay thế tường minh.
- **F-208-T56-9 (log watcher-207 dòng cuối 16:21:49Z vẫn boot #140 — 17 s sau btime #141):** watcher-207 (pid 538492) ghi poll 16:21:49Z với boot=fc4892ae trong khi btime #141 là 16:21:32Z. Giải thích có khả năng nhất: userspace cũ còn chạy vài giây trong lúc reboot (cùng mẫu poller T4-208 poll cuối 18:28:05Z — 10 s sau btime #142). Không ảnh hưởng kết luận nào (btime/boot_id là chuẩn).
- **F-208-T56-10 (`find -mtime +7` bắt thiếu file đủ tuổi):** `find vite.lock.queue -name "cooldown-*" -mtime +7` chỉ trả 1 file (round155) trong khi tính bằng python (mtime < now−168h) cho 9 file (round155–163, 170,8–193,9h) — `find` làm tròn xuống ngày đầy đủ nên ngưỡng thực tế là ~8 ngày, không phải 7 ngày. Bài học: tính tuổi prune bằng python (giây chính xác), không dùng `-mtime +N` trần.
- **F-207-T56-3 tái diễn (tiếng ồn `wc` trên log T4 chưa tồn tại — vô hại):** `run-harness-208.sh` + resume in lỗi `wc: ... round208-t4-poll.log: No such file` (T4LOG_A ở gốc hidden_files không tồn tại — T4-208 chỉ viết `round208-t4/poll-t4.log`); `|| echo 0` vẫn cho baseline 0 đúng, gate-check chạy bình thường. Tiếng ồn, không phải lỗi chức năng; không sửa script giữa đợt.
- **Trạng thái F-207-T56-n:** -0 (header watcher ghi sai aggregate 204) — ĐÃ SỬA (F-208-T56-0, header 208 ghi đúng); -1 (race snapshot lúc launch harness) — TÁI DIỄN dạng mới (F-208-T56-4: monitor 5 s bỏ lỡ cửa mở ở đuôi chunk — xem §8); -2 (prune chạy lúc poller đang chạy) — KHÔNG tái diễn (prune 208 chạy sau khi poller thoát — xem §7); -3 (tiếng ồn wc) — TÁI DIỄN (xem dòng tiếng ồn wc ngay trên — vô hại); -4 (ENOSPC #140 tiếp tục sau T9-206 đóng) — KHÔNG áp dụng (số #142 thuộc T9-208).

## §9. Đề xuất cho parent (quyết ở aggregate 208)

- (a) Chấp nhận phần T56 đợt 208 (watcher-208 2 lượt + POSTBOOT #142 + verify độc lập + harness (A) 120/120 + prune 80 + lock + marker) — trừ F-208-T56-4 để parent phán riêng ở (p).
- (b) Cờ #142: **CÓ, caveat (b2) GIỮ** (đứng từ (c)-207; T56 verify độc lập lại exit=0 byte-identical md5 d8093789). Cờ #141: **KHÔNG CÓ** (F-208-T56-1). Tổng boot không cờ **34 → 35**.
- (c) **CÓ 2 boot mới: #141 (đã xác nhận (e)-207) + #142 (T56 xác minh btime/boot_id trực tiếp; T01-209/T10-208 xác nhận số hiệu chính thức).** #141 trần, không cờ; #142 replay đầy đủ, có cờ.
- (d) Holder **16 → 18** (cả #141 lẫn #142 đều không giết holder — lock trống lúc cả hai reboot). Suite xanh **GIỮ 87** (T56 không chạy suite đợt này). **(A) 55 → 56** (120/120 PASS, B1=1 B2=0 cả 120 lượt).
- (e) (A) lần 56 thuộc T56-208 (đã chạy xong, 3 lần spawn do T4 chen cửa); harness vite 6/6 + O8 thuộc T8-208 (chủ duy nhất) — không đếm chung.
- (f) Prune 80 ĐÃ CHẠY (xóa 9 file +7d: cooldown-t8-round155 → round163; queue 85/1.190 B → 76/1.064 B). F-147-T6-1 chuỗi VẪN 0 (đề xuất — cả 9 file đều qua mốc 168h lúc xóa).
- (g) Hướng (3) GIỮ 46 (theo (i)-207; parent quyết — không có dữ kiện đổi hướng đợt này).
- (h) WebKit libs — #142 CÓ hoàn toàn (verify độc lập PASS apt 11/11). KHÔNG cài tay. #141 KHÔNG CÓ webkit (boot trần — không đo được gì trên #141).
- (i) **Marker 89 → 90 ĐÃ QUYẾT ở (e)-207** (file vẫn đọc 86 — quyết sống trong aggregate; marker sống qua #141 + #142 → ứng viên boot 91 nếu #142 xác nhận — parent quyết (e)-208; T01-209 dùng gốc 90).
- (j) Ledger: KHÔNG CÓ repair #141 hoàn thành; ledger không đổi (1 dòng, 3.107 B, md5 1218397e, ts 1795823718 = repair #135, added 173); replay #142 đầy đủ do host (dpkg 2 → 1.510 trong 557 s); reseed #142 silenced đúng (T5-208); fold refold byte-identical (T5-208 verify 49/49 PASS); replay #142 đóng băng 172/173 (live 956, dpkg -l 961).
- (k) Lượt yên #76: 0/3 hợp lệ (theo poll log T4-208 lúc đóng — att1/att2/att3 đều không hợp lệ; T4-208 chưa đóng cờ lúc T56 đóng nên chờ T4-208 xác nhận cuối). Live-check #27: chờ T9-208 xác nhận độc lập.
- (l) Chuỗi 12/12: CHƯA quyết được lúc T56 đóng (đợt chưa đóng sổ; T10-208 quyết theo (i)-207).
- (m) Tổng boot không cờ **34 → 35** (#141 không cờ; #142 có cờ).
- (n) Watcher-209 spawn kịp thời sau 20:35:51Z (END watcher-208) — khoảng không-watcher đợt này 2.525 s + 196 s; T56-209 spawn ngay khi mở.
- (o) Replay #142: ĐÃ CÓ replay đầy đủ từ host (không cần replay thêm). Mẫu replay: #139 đầy đủ (~23 phút), #140 đầy đủ (4m16s), #141 KHÔNG CÓ (trần 7.583 s), #142 đầy đủ (9m17s).
- (p) Chồng lấn W1: **T56 0 CHỒNG LẤN W1 có ảnh hưởng — NHƯNG có F-208-T56-4 để parent phán.** Mọi việc nặng (verify 18:37Z, chunk 1–2, chunk 4, prune 19:01:16Z) đều khi không có W1 nào mở (W1-ACTIVE vắng cả hai đường; lock cuối RELEASED); monitor 4/4 chunk "0 cua mo" (trừ đuôi chunk 3). Chunk 2 xong 18:42:11Z — 3 s trước W1a; chunk 4 xong 18:55:39Z — 5 s trước W1c; prune 107 s sau khi W1c đóng. **F-208-T56-4:** đuôi chunk 3 chồng ~2 s với W1b (W1-ACTIVE 18:49:03.319Z; T56 append 2 dòng log 18:49:05.210Z) — cùng lớp ghi file trong W1 như P4-207 (VI PHẠM NHẸ) nhưng nhỏ hơn nhiều (2 s, log riêng, 0 tải, load1 lúc mở cửa 0,96). **Đề xuất: GHI NHẬN, KHÔNG PHẠT → chuỗi 0 vi phạm GIỮ 0** (đã 0 từ (p)-207). Ghi file duy nhất ngoài `round208-t56/` là LIMITS này (docs, sau khi T4 thoát poller, ngoài W1). MEMORY.md lúc đóng: Đợt 205/206 còn, 202/203/204 vắng là ĐÚNG theo (s)-207 (demote hợp lệ — không phải tamper; T56 KHÔNG sửa MEMORY.md).
- (q) Gap #140 → #141: **18.486 s** (theo T7-207). Gap #141 → #142: **7.583 s**. Khoảng không-watcher đợt 208: **2.525 s + 196 s**. Harness (A) chạy trên #142 (sau khi có cờ), 0 lượt nào trên #141.
- (r) T56-209: spawn watcher-209 NGAY khi mở; chỉ prune sau khi poller T4 thoát hẳn + kiểm poller bằng tên đầy đủ (F-207-T56-2 đã sửa đúng đợt này); tính tuổi prune bằng python, không dùng `find -mtime +7` trần (F-208-T56-10); kiểm lại log T4 SAU khi chunk kết thúc để bắt đuôi chunk chồng cửa mở muộn (F-208-T56-4); kiểm MEMORY.md sau khi đóng; tính khoảng thời gian bằng lệnh, không tính tay; KHÔNG ghi/xóa file trong W1.

## §10. Sai số của chính T56-208

- **Chồng lấn kỹ thuật ~2 s ở đuôi chunk 3** (F-208-T56-4): monitor 5 s bỏ lỡ cửa W1b mở 18:49:03Z; 2 dòng log append lúc 18:49:05Z. 0 ảnh hưởng đo được — đã ghi công khai ở §6/§8/§9(p).
- **Bản nháp generator suite dùng sed mù** (F-208-T56-8): chuỗi history sai, assert bắt được TRƯỚC khi chạy — đã viết lại đúng, 0 script lỗi nào được chạy.
- **`find -mtime +7` bắt thiếu ứng viên prune** (F-208-T56-10): lúc đầu chỉ thấy 1 file đủ tuổi; tính lại bằng python mới đủ 9 file. Không xóa sai file nào (danh sách cuối kiểm bằng python trước khi rm).
- **Không copy log repair #141 ra khỏi /tmp kịp** (F-208-T56-3): watcher chết theo reboot trước bước copy; /tmp bị xóa theo reboot. Mất 2 log /tmp (không mất dữ kiện quyết định).
- **Nhầm tên ledger-1line-141 lúc đầu** (suýt lặp lỗi đợt 207): T56 định đặt `ledger-1line-141.jsonl` cho bản sao ledger hiện tại — kịp sửa thành `ledger-1line-142.jsonl` TRƯỚC khi lưu (ledger hiện tại thuộc boot #142, không phải #141); chỉ giữ bản 142 (md5 1218397e).
- ENOSPC #142 = 10 dòng là đếm thô journalctl của T56 (phương pháp khác T9) — KHÔNG dùng làm số chuẩn; T9-208 xác minh số cuối. Lock count cuối ~19:01Z lấy lúc T4-208 còn phân tích attempt3; T10 dedup toàn cục là chuẩn.
- (m) #142 THÔ không truy vấn được đợt này — giao T2-208/T7-208; T01-208 đã có (m) #141 THÔ = 0 ĐỨNG. O8 thuộc T8-208 — T56 không có dữ liệu, không tự suy đoán.
- T5-208 .done gán replay 18:28:58Z cho #141 (F-208-T56-6) và windows.md T4-208 gán xác nhận #142 cho T01-208 (F-208-T56-5) — T56 chỉ đối chiếu, không sửa file của luồng khác.

## §11. Batch stage

- 1 file mới: `docs/PHASE9_ROUND208_T56_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round208-t56-infra.txt` (NUL-delimited, 1 entry).
- KHÔNG stage file làm việc trong `hidden_files/round208-t56/` (chỉ để tham chiếu).
- Chờ push: đợt 204+205+206+207 = 52/152/137/126 (theo aggregate 207 §14.2 (q)) + đợt 208 (T10-208 đếm lại) + 1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (chưa quyết).
