# PHASE9 ROUND207 — T9 LIMITS (headroom / balloon / ENOSPC + auto-trigger + E-247)

- Luồng: T9-207 (nền: headroom/balloon/ENOSPC + auto-trigger + E-247). Đợt thứ 17 theo hướng mới (Editing Core — preview/render parity).
- Nguồn quyết duy nhất: aggregate đợt 206 THẬT docs/PHASE9_ROUND206_LIMITS.md (76.523 B, md5 843864a9, §14.2 parent 25 quyết (a)–(s), ĐIỀN SẴN lần 21). Aggregate 205 THẬT 74.724 B md5 ba445baa; 204 THẬT 53.362 B md5 9e93a3cc. KHÔNG trích bản giả aggregate 204 (57.310 B, md5 140c0a53).
- Đợt 207 mở lượt cron 21:35 +07 28/11/2026 (run 218). Hạn cờ ~17:00Z, hạn cứng 17:35:51Z 28/11/2026.
- File đổi: `docs/PHASE9_ROUND207_T9_LIMITS.md` (file này). Stage: `phase9-round207-t9-headroom.txt` (1 entry / 1 đường dẫn / 1 file mới — xem §11).
- **REBOOT GIỮA PHIÊN 16:21:32Z — boot #140 kết thúc, boot mới `77a13500` bắt đầu** (số hiệu chờ T01/T10 xác nhận — dự kiến #141; T01-207 survey lúc 14:57–15:00Z vẫn là #140, reboot xảy ra SAU survey). Mọi số dưới đây tách theo từng boot.

## §1. Headroom / ENOSPC

- **Headroom inotify (probe K8, cap 30.000): 4 lần đo, 2 boot — 0 / 0 / 0 / 0** (trần inotify **63.737 KHÔNG ĐỔI**). Headroom cuối phiên: 0 (cạn hoàn toàn).
  - open-207: 0 lúc 14:58:30Z (boot #140, boot+3h45m).
  - mid-207: 0 lúc 16:03:18Z (boot #140) — **defer 3 lần vì W1** (16:00:18Z, 16:01:18Z, 16:02:18Z — W1b attempt2 đang mở; bắn ngay khi W1 đóng, giữa W1b và W1c — xem F-207-T9-3).
  - postboot-207: 0 lúc 16:25:40Z (boot mới, boot+4m08s — bắn tay ngay sau khi khởi động lại daemon, theo F-201-T9-1: probe headroom TRƯỚC khi kiểm trạng thái sau reboot).
  - close-207: 0 lúc 16:45:12Z (boot mới, boot+23m40s; driver tự kiểm W1 — không defer, W1 vắng).
- **Cửa sổ thoáng: KHÔNG QUAN SÁT ĐƯỢC ở cả 2 boot.** #140 (11:14:27–11:14:58Z) đã đóng từ đợt 206. Boot mới (boot+61–92s ≈ 16:22:33–16:23:04Z) trôi qua trong lúc daemon chết vì reboot (khởi động lại 16:23:51Z) — như #137/#139/#140 đợt 206.
- **ENOSPC #140 ≥ 238 lúc đo cuối** (3 → 181 lúc mở 14:58:29Z → 238 lúc mid 16:03:18Z; cả hai grep KHỚP từng lần; nhịp mở→mid ~0,88 dòng/phút). **Số cuối CHÍNH XÁC của #140 KHÔNG khôi phục được** (journal chỉ giữ boot hiện tại — `journalctl --list-boots` chỉ còn boot mới, `-b -1` = 0 dòng; /var/log/syslog không tồn tại) — xem F-207-T9-4. Ước tính theo nhịp ≈ 254 lúc reboot 16:21:32Z — CHỈ LÀ ƯỚC TÍNH, không phải số đếm. Dòng đầu #140 11:16:30Z (boot+184s).
- **ENOSPC boot mới: 22 lúc đóng băng** (2 lúc 16:25:40Z → 19 lúc close 16:45:12Z → 22 lúc freeze 16:48:10Z; cả hai grep KHỚP từng lần; nhịp ~1 dòng/phút). Dòng đầu 16:23:38Z (boot+126s — sớm hơn #140: boot+184s).
- **Chuỗi đợt có lỗi thật 53 → 54 (ĐỀ XUẤT)** — cả 2 boot đợt này đều có lỗi ENOSPC thật (#140 ≥238, boot mới 22 và vẫn tăng).

## §2. E-247 (vẫn MỞ)

- **Boot #140 (cửa sổ đợt 207, 14:59:14–16:21:19Z): 0 CEIL / 83 mẫu chính + 83 mẫu live — 0 đợt ghim.** Balloon #140 dao động 0–4.993.716 kB; ≥6,0M: 0 mẫu cả hai luồng; **Balloon = 0: 2 lần mỗi luồng** (16:20:15/16:20:19Z + 16:21:15/16:21:19Z — LẦN ĐẦU TIÊN Balloon=0 trong cửa sổ T9; đợt 206: 0 lần — xem F-207-T9-6). **Sàn 6.050.608 kB: 0 lần. Sag 6.247.216 kB: 0 lần.**
- **Boot mới `77a13500` (16:23:51–16:47:52Z): 0 CEIL / 25 mẫu chính + 25 mẫu live — 0 đợt ghim.** Balloon dao động 4.868.396–6.434.280 kB; **≥6,0M: 6 mẫu liên tiếp** (16:34:52–16:39:52Z chính / 16:34:51–16:39:51Z live); Balloon = 0: 0 lần. **Sàn 6.050.608 kB: 1 lần mỗi luồng** (16:39:52Z chính / 16:39:51Z live — balloon đúng bằng sàn, trên đường hạ từ đỉnh) **— tổng sàn 5 → 6 (ĐỀ XUẤT)**. **Sag 6.247.216 kB: 0 lần** (suýt: 6.246.732 lúc 16:36:52Z — thiếu 484, KHÔNG tính).
- **Đỉnh balloon boot mới 6.434.280 kB (16:38:52Z) — chỉ thiếu 9.544 kB là chạm CEIL 6.443.824 (99,85%) — lần tiến sát CEIL nhất từng quan sát** (đợt 206 max 5.828.124). Cùng mẫu đó RAM avail min toàn đợt 388.832 kB. Xem F-207-T9-7.
- **Chuỗi không-pin: ĐỀ XUẤT boot mới tính là boot sạch 2/3 (parent quyết).** Căn cứ: sampler phủ từ boot+2m19s (mẫu đầu 16:23:51Z cả hai luồng) — mù chỉ 2m19s, VƯỢT XA ngưỡng tiền lệ #135/#137 (mù 22 phút → KHÔNG được tính); lần ghim sớm nhất từng quan sát (#138, boot+11m53s) nằm TRONG vùng phủ. **Caveat:** phủ boot mới chỉ ~24 phút (16:23:51–16:47:52Z) và balloon đang TĂNG lúc đóng băng (5.571.300 → 5.678.372 → 5.781.596 kB, ~100k/phút) — có thể ghim SAU khi T9 đóng băng; nếu parent yêu cầu phủ dài hơn thì boot này giữ CHƯA tính. **E-247 GIỮ MỞ** cho tới khi đủ 3 boot (cần thêm 1 boot sạch nữa sau boot này nếu được tính).
- **#140 KHÔNG đổi phán quyết (h)-206** (KHÔNG tính là boot sạch 2/3 — mù ~25 phút đầu boot); chuỗi không-pin GIỮ 1 nếu boot mới không được tính, → 2 nếu được tính.

## §3. Birefnet / auto-trigger

- **Birefnet: 0 lần chạy — lần thứ 59 liên tiếp.** Guard: 0 mẫu ≥ guard 6.291.456 kB (max avail 5.480.468 kB live / 5.476.280 kB chính — đều trên #140).
- **Auto-trigger: LIVE 108 mẫu đợt này, tất cả `trigger=watch consec=0`, 0 FIRE.** Tổng live từ 03:14Z 25/11: **2.236 mẫu (2.128 + 108), 0 FIRE.** Không có file birefnet-trigger.log (0 sự kiện). 0 WOULD-FIRE / 0 DEFER / 0 MISSED-WINDOW. Live chạy suốt 3 cửa sổ T4, 0 FIRE trong W1a/W1b/W1c. Lần FIRE thật đầu tiên vẫn chưa verify end-to-end (điểm yếu (b) đợt 147).
- Live sampler khởi động đầu THÀNH CÔNG NGAY (env `T9_AUTOTRIGGER_LIVE=1` có từ đầu; kiểm `.out` ngay sau khởi động — không lặp F-206-T9-1). Sau reboot, live khởi động lại 16:23:51Z cùng sampler chính, đồng bộ từng mẫu.
- Kiểm lại trước khởi động live: clip1.mp4 104.028 B md5 5dfbd51551392d2a6773d61b7087409b; bgremove.py 23.500 B md5 1221edd13d6560c76735cda4d048e8f9; birefnet-general.onnx 972.666.916 B; u2net.onnx 175.997.641 B — đều KHỚP T9-189..206. Code sampler-autotrigger.py / probe-once.py / sampler.sh / b2watch.sh KHÔNG ĐỔI so với đợt 206 (md5 IDENTICAL). GUARD_KB=6291456, CONSEC_NEEDED=2, LOAD1_MAX=4.0.

## §4. RAM (sampler chính + live)

- **108 mẫu chính + 108 mẫu live, 14:59:14–16:47:52Z, 2 boot.** Gap lớn nhất 152 s (chính) / 156 s (live): 16:21:19Z (#140) → 16:23:51Z (boot mới) — gap reboot, đã giải thích (F-207-T9-1); ngoài ra không có gap >61 s.
- **Boot #140:** n=83+83. Min **783.440 kB** (chính) / 685.652 kB (live); max 5.476.280 / 5.480.468 kB; mean 2.072.137 / 2.074.930 kB. Gate A (≥1.048.576 kB) 73/83 / 74/83. Load1 max 7,63 / 7,63. RAM <512.000 kB: 0 mẫu. RAM <300.000 kB: 0 mẫu.
- **Boot mới:** n=25+25. Min **388.832 kB** (chính, 16:38:52Z) / 388.800 kB (live, 16:38:51Z) — **KHÔNG phá kỷ lục thấp nhất 325.284 kB** (đợt 204). Max 1.910.292 / 1.909.196 kB; mean 1.029.496 / 1.030.122 kB. Gate A 12/25 / 12/25. Load1 max 3,13 / 3,13. RAM <512.000 kB: 1 mẫu (16:38:52Z — cùng mẫu đỉnh balloon). RAM <300.000 kB: 0 mẫu.
- **Toàn đợt:** min 388.800 kB (live); max 5.480.468 kB (live); gateA 85/108 (chính) / 86/108 (live); load1 <4,0: 97/108 (chính) / 96/108 (live); load1 max 7,63.
- RAM balloon T8 / các số khác thuộc T8 — không trích.

## §5. B2 (spike load1 ≥ 3,0 — b2watch, cadence 2 s)

- **342 spike THẬT** (330 trên #140 + 12 trên boot mới; 14:59:20–16:46:30Z). Load1 max (watcher) 8,29. Top comm: chrome 197, MainThread 61, WebKitWebProces 46, find 16, grep 11, hatch 4, python3 3, privsep-test-fu 2, awk 2. `ps` vẫn top: 0 lần (lọc F-198-T9-5 đứng).
- **W1a 30 / W1b 34 / W1c 16 spike — KHỚP T4 từng số** (windows.md + LIMITS T4: B2 dữ kiện #19 — KHÔNG CÓ W1 HỢP LỆ). Max theo cửa: 8,29 @15:51:06Z / 7,77 @16:00:12Z / 5,37 @16:07:58Z.
- **F-207-T9-5:** số "Sampler load1_max" 8,29 / 7,77 / 5,37 trong windows.md T4 KHÔNG phải số sampler T9 — đó là max của **b2watch** (cadence 2 s). Sampler T9 (cadence 60 s) theo cửa: chính 7,56 / 7,54 / 3,97; live 7,56 / 7,54 / 4,32. Sampler T9 KHÔNG có mẫu nào ≥8,0 (max toàn đợt 7,63). T10 không trích 8,29/7,77/5,37 thành số T9 (cùng lớp F-206-T9-5).

## §6. Yên #75 / live-check #26 — đối chiếu với T4-207

- **Yên #75: 0/3 hợp lệ — KHÔNG CÓ LƯỢT HỢP LỆ** (T4 LIMITS + windows.md; T9 xác nhận độc lập qua B2 + sampler: W1a B1 VI PHẠM + B2 VI PHẠM + tickCost median 84,5 ms; W1b B1 VI PHẠM + B2 VI PHẠM + 86,0 ms; W1c B1 ĐẠT nhưng B2 VI PHẠM + 84,0 ms).
- **Live-check #26: KHÔNG ĐẠT (đề xuất T4)** — 0 cửa sổ hợp lệ. T9 xác nhận: 0 FIRE auto-trigger trong cả 3 cửa; B2 30/34/16 spike.
- (Ghi chú: brief T9-207 ghi "yên #74/live #25" — số cũ của đợt 206; số đúng đợt 207 là **#75/#26** theo (r)-206 (7) + T4 LIMITS. Đối chiếu ở đây dùng #75/#26.)
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `ccaf93b2` trong cả 3 attempt (T4).

## §7. Chồng lấn W1 + vi phạm (đề xuất — parent phán ở (p))

- Kiểm kê theo mtime (phương pháp đợt 205/206, theo windows.md T4 + tự kiểm T9):
  - **W1a (15:49:33–15:53:17Z): 1 file — `round207-p4.done` 15:51:44Z (P4 viết cờ .done TRONG cửa sổ; P4 kiểm W1 11 lần, lần cuối 15:47:43Z — TRƯỚC khi W1a mở 15:49:33Z, không kiểm lại trước khi ghi .done — F-207-T4-2)** + b2-spikes.log append ×30 + sampler chính/live append ×4+×4 (T9 daemon).
  - **W1b (15:58:35–16:02:21Z): 1 file — `round207-t9/w1-check-mid.log` 15:59:45Z (T9 kiểm W1, thấy W1-ACTIVE đúng — F-207-T9-2)** + b2-spikes.log append ×34 + sampler ×4+×4.
  - **W1c (16:06:10–16:09:54Z): 2 file — `vite-lock-v2.log` + `vite.lock.queue/cooldown-t4`, cả hai 16:09:59Z (log RELEASED của chính T4, đúng giây cửa sổ đóng — như F-206-T4-2)** + b2-spikes.log append ×16 + sampler ×4+×4.
  - T8 waiter: 0 dòng trong W1. T56 prune 80: chạy TRƯỚC khi W1a mở — 0 chồng lấn.
- **Đề xuất:**
  - **P4 — VI PHẠM NHẸ** (ghi file `.done` trong W1a; lần kiểm W1 cuối trước khi cửa sổ mở, không kiểm lại trước khi ghi — khác mẫu P4-206 sạch: job nặng cuối kết thúc 56 s TRƯỚC W1a + tsc sau W1c). Parent phán cuối.
  - **T9 — đề xuất KHÔNG VI PHẠM** (tự báo F-207-T9-2 minh bạch): (i) append b2-spikes.log + sampler chính/live trong cả 3 W1 là daemon đo lường đứng, cùng mẫu đã phán 0 vi phạm ở (p)-204/(p)-205/(p)-206; (ii) `w1-check-mid.log` ghi tay trong W1b — nhưng chính lần kiểm này đã xác nhận W1-ACTIVE đang mở và để driver defer mid probe (F-207-T9-3); đây là log kiểm tra tuân thủ W1, cùng lớp với log daemon đứng, không phải workload nặng hay ghi file sản phẩm — tiền lệ (p)-206 đã phán KHÔNG vi phạm cho log cùng loại.
  - **T4 — đề xuất KHÔNG VI PHẠM** (2 file log là log đóng cửa sổ của chính T4, đúng giây cửa sổ đóng — tiền lệ (p)-206).
  - **T8 / T56 — KHÔNG VI PHẠM.**
  - Các luồng còn lại (P1/P2/P3/T01/T2/T5/T7): tự báo 0 vi phạm; T9 chưa kiểm độc lập đầy đủ trong lượt này (thời gian dồn cho reboot) — T10 đối chiếu thêm trước khi phán.
  - **Chuỗi 0 vi phạm 1 → 0 (ĐỀ XUẤT, nếu parent chấp nhận P4 vi phạm)** — đợt 206 vừa lập chuỗi 1 ở (p)-206; vi phạm P4 đợt này (nếu xác nhận) đứt chuỗi ngay đợt sau.

## §8. Findings T9 đợt 207

- **F-207-T9-1:** REBOOT 16:21:32Z giết cả 4 daemon T9 (sampler chính/live, b2watch, driver) — không còn tiến trình nào lúc kiểm 16:22:42Z; waiter exec của T9 cũng bị SIGTERM 16:22Z (cùng sự kiện). Không có lỗi trong `.out` (chết do reboot, không phải OOM/crash). Khởi động lại 16:23:51Z bằng `setsid nohup` (pids 3096–3099, tách session để không bị kill theo process group nữa); sampler gap 152 s (chính) / 156 s (live) — gap reboot, đã giải thích. Bài học: daemon T9 từ đợt sau chạy bằng setsid ngay từ đầu.
- **F-207-T9-2:** `w1-check-mid.log` của T9 nằm trong W1b (15:59:45Z) — tự báo minh bạch; đề xuất KHÔNG vi phạm (xem §7).
- **F-207-T9-3:** W1-GUARD MỚI của driver hoạt động: mid probe defer 3 lần (16:00:18Z, 16:01:18Z, 16:02:18Z) rồi bắn 16:03:18Z — đúng khe giữa W1b đóng (16:02:28Z) và W1c mở (16:06:10Z), 0 chồng lấn. Đề xuất GIỮ guard này cho các đợt sau (ngăn lặp F-206-T9-4 — đợt 206 phải kill driver bằng tay 21 s trước khi probe bắn).
- **F-207-T9-4:** Số ENOSPC cuối của #140 KHÔNG khôi phục được (journal chỉ giữ boot hiện tại; `-b -1` = 0; không có /var/log/syslog). Đợt này chỉ giữ được "≥238" (đo lần cuối 16:03:18Z). Bài học: từ đợt sau, T9 đếm ENOSPC thêm 1 điểm ngay trước khi đóng cờ (trước khi ngủ chờ close) để giảm rủi ro mất số cuối nếu reboot — phương pháp 6 điểm vẫn giữ, thêm điểm "pre-freeze".
- **F-207-T9-5:** Số "Sampler load1_max" 8,29/7,77/5,37 của T4 là max b2watch, không phải sampler (xem §5). T10 không trích thành số T9.
- **F-207-T9-6:** Balloon = 0 lần đầu tiên trong cửa sổ T9: 2 mẫu mỗi luồng trên #140 (16:20:15/16:20:19Z + 16:21:15/16:21:19Z), balloon xả 896.972 → 695.596 → 672.408 → 0 trong ~4 phút, ngay trước reboot 16:21:32Z. Tương quan với reboot chưa rõ — giao T7/T56 đối chiếu (reboot có phải do host không, hay balloon xả là dấu hiệu trước reboot).
- **F-207-T9-7:** Boot mới tiến sát CEIL nhất từng quan sát: balloon 6.434.280 kB lúc 16:38:52Z (thiếu 9.544 kB = 0,15% là chạm CEIL), 6 mẫu liên tiếp ≥6,0M, sàn 6.050.608 trúng đúng 1 lần trên đường hạ. 0 CEIL vẫn giữ, nhưng đây là boot "suýt ghim" — parent lưu ý khi phán E-247 (xem §2).

## §9. Timeline phiên T9-207 (giờ UTC)

- 14:55:48Z spawn; 14:58:13Z W1 kiểm lúc mở: cả hai đường vắng.
- 14:58:29Z ENOSPC mở #140 = 181/181; 14:58:30Z headroom mở = 0.
- 14:59:12–14Z daemon khởi động (sampler pid 537424, live pid 537425, b2watch pid 537426, driver pid 537427); 14:59:14Z mẫu đầu cả hai sampler.
- 15:59:45Z kiểm W1 trước mid: W1b đang mở (đường round207-t4) — driver defer mid probe 3 lần.
- 16:03:18Z mid probe: headroom 0, ENOSPC #140 = 238/238.
- 16:21:19Z mẫu cuối #140 (chính); 16:21:15Z (live). **16:21:32Z REBOOT** (btime; journal first 16:21:51Z; uptime -s 16:21:32Z).
- 16:22:42Z phát hiện cả 4 daemon chết; 16:23:51Z khởi động lại (setsid, pids 3096–3099), mẫu đầu boot mới cả hai sampler.
- 16:25:40Z postboot probe tay: headroom 0; ENOSPC boot mới = 2/2.
- 16:45:12Z close probe (driver, không defer): headroom 0, ENOSPC boot mới = 19/19. 16:45:21Z kiểm W1: cả hai đường vắng.
- 16:47:52Z mẫu cuối; 16:48:10Z freeze: ENOSPC boot mới = 22/22; kill daemon; đóng băng log.

## §10. Caveat

- W1-ACTIVE — quy tắc đứng từ (p)-204: kiểm CẢ HAI đường (`repo-1/W1-ACTIVE` VÀ `hidden_files/round207-t4/W1-ACTIVE`) trước mọi việc nặng. Đường đúng đợt này vẫn là `hidden_files/round207-t4/`.
- Số hiệu boot mới (`77a13500`, btime 16:21:32Z) CHƯA được survey — T01-207 survey lúc 14:57–15:00Z (trước reboot) nên chỉ khẳng định #140; số #141 là DỰ KIẾN, chờ T01/T10 xác nhận.
- E-247: boot mới đề xuất tính 2/3 với caveat phủ chỉ ~24 phút + balloon đang tăng lúc đóng băng (xem §2) — parent quyết.
- ENOSPC #140 chốt "≥238", không có số cuối chính xác (F-207-T9-4).
- P4 vi phạm nhẹ là ĐỀ XUẤT (F-207-T4-2) — parent phán cuối ở (p); chuỗi 0 vi phạm theo đó.
- T56 chưa thấy dữ kiện boot mới trong lượt này (postboot log T56 chỉ có #140) — T10 đối chiếu thêm nếu T56 bổ sung watcher boot mới.

## §11. Kích thước LIMITS vs trần push + file stage

- **Trần push: 37.768 B/file.** LIMITS này: kiểm trên đĩa sau khi ghi (xem .done).
- Stage: `phase9-round207-t9-headroom.txt` — 1 entry / 1 đường dẫn / 1 file mới (`docs/PHASE9_ROUND207_T9_LIMITS.md`).
