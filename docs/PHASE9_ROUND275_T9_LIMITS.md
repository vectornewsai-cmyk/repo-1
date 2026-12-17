# PHASE9_ROUND275_T9_LIMITS.md — T9-275 (sampler / daemon / ENOSPC / FULL 274 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-275)

- **FULL 274: RAM-min ĐẦY ĐỦ = 216.560 main / 220.768 live (78/78) — KHỚP T5-275 TUYỆT ĐỐI; B2 #84 ĐẦY ĐỦ = 280; live #92 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 10.168; birefnet 274 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2.** Cửa W274 = [05:35:51Z, 08:35:51Z). KHÔNG KỶ LỤC.
- **Sampler v2 275: CHẠY, chuỗi ON 8 → 9 — MỘT watcher duy nhất (T9 sở hữu, theo (p)(11)-274 gộp watcher; P3-275 không chạy watcher riêng — không có `round275-p3/early-rate275.log`).** Early-rate 5/18 = 27,8% (long 5/12, a 0/6); `SAMPLER275-ON` tạo 08:59:53Z. Reboot #81 cắt driver giữa pass c; driver restart trên #262 chạy lại đủ long/a/b/c/d att1, GO 09:38:36Z.
- **Daemon lan 274 chết theo reboot #80; lan 275 relaunch trên #261 08:38:21Z; reboot #81 (09:07:30Z, GIỮA DECODE-275) giết lan 275; lan 275b relaunch append-only trên #262 09:08:42Z, ĐANG CHẠY.**
- **ENOSPC #261 = 1/3 điểm (relaunch 0 @08:39:42Z; mid/close không kịp — driver chết theo #81 khi mid đang defer trong DECODE) — UNDETERMINED, không vào set (mẫu #255/#258). ENOSPC #262 = 0 (3/3) — ĐÃ ĐÓNG (relaunch 0 @09:52:37Z, mid 0 @10:17:40Z, close 0 @10:32:41Z, driver done 10:32:41Z).**
- **Gate b2watch 275: 0 spike trong W1-275; 8 poll bị chặn (6 + 2, GATE-SUPPRESSED thứ 7+8); tổng suppressed 135 → 143.**
- **DECODE-275: T9 0 file ghi tay trong cửa** (mọi file kit tạo trước marker 08:46:12Z hoặc sau GO/W1; daemon-append + cờ SAMPLER275-ON là thiết bị đo; relaunch append-only 09:08:42Z khi marker stale PRESENT — 0 file mới, xem §6/§9).
- **W1-275: mở 09:38:53Z (17 s sau GO), 3 attempt tickCost 70,0/70,0/73,0 ms > 60, 0 lượt hợp lệ, đóng ~09:51:37Z (T4 phán FINAL).**
- **F tự báo: driver-261 attempt1 lỗi `gate_clear` do replace trùng (0 probe, kill + sửa + relaunch — §9). Không F ghi-trong-cửa nào.**
- **BẢN NỘP SAU GO (09:38:36Z) + SAU W1 ĐÓNG (~09:51:37Z), TRƯỚC FREEZE (~10:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi ON 8 → 9, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-275** (launch 08:38:21Z cùng lan 275, pid 108813; script `round275-t9/early-rate-watcher275.sh`, log ở kit T9, cờ ở `round275-p3/` cho P3 đọc). **Phối hợp P3:** kit P3-275 có sẵn script watcher copy từ template nhưng P3 không launch — kiểm trực tiếp: không tồn tại `round275-p3/early-rate275.log` ở mọi lần kiểm (08:42Z, 08:52Z, sau GO); chỉ một log watcher (kit T9) và một lần tạo cờ. Đợt 274 có 2 watcher cùng chạy ((p)(11)-274); đợt 275 đã gộp về một đúng quyết parent.
- **Early-rate 5/18 = 27,8% > 15% → CHẠY.** Pass a OK 08:59:40Z (driver-275.log); watcher bắt ở poll 08:59:53Z, chạy `early-rate275.py`: files 2 (long + a, trừ smoke), long 5/12 flush ≥ 6 s, a 0/6 → 5/18 = 27,8%. Cờ `SAMPLER275-ON` mtime 08:59:53.349Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (W1-275 mở 09:38:53Z, sau đó ~39 phút; watcher kiểm `has_w1` trước khi touch).
- **Sampler bao b/c/d (lần chạy đầu) + long/a/b/c/d (rerun sau reboot):** cờ ON trước pass b đầu (b OK 09:04:32Z); reboot #81 cắt pass c đầu; driver restart 09:08:50Z trên #262 với cờ đã ON nên conc bao cả long/a/b/c/d của rerun: `conc275-{long,a,b,c,d}.log` đều tồn tại (64/48/48/48/48 dòng lúc kiểm 09:52Z). Số conc thuộc P3-275 phán — T9 không tính thay.
- **DECODE-275 hai đoạn:** đoạn 1 trên #261: marker 08:46:12Z (smoke), driver bắt đầu 08:49:09Z, long OK 08:54:06Z, a OK 08:59:40Z, b OK 09:04:32Z, c bị reboot #81 cắt ~09:07:30Z. Đoạn 2 trên #262: driver restart 09:08:50Z (cảnh báo marker stale, đặt lại), long OK 09:14:01Z, a OK 09:19:55Z, b OK 09:26:34Z, c OK 09:32:56Z, d OK 09:38:36Z, **GO 09:38:36Z**. Phân cửa S1/G1/D1a thuộc P3-275.
- **Chuỗi ON:** 274 là 8 → 275 là **9**. **(A) 275 thuộc P3-275.**

## §2. b2watch gate — 0 spike trong W1-275; 8 poll bị chặn; tổng suppressed 143

- Gate trên lan 275/275b (`round275-t9/b2watch-gated-275.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-275 [09:38:53Z, ~09:51:37Z): 0 spike** (đếm độc lập trên `b2-spikes.log`: 0 dòng `=== SPIKE` trong cửa).
- **8 poll bị chặn, 2 dòng flush:** `first=[2026-12-11T09:44:16Z load1=3.09] last=[09:44:50Z load1=3.03] count=6` + `first=[09:48:27Z load1=3.03] last=[09:48:29Z load1=3.03] count=2` (marker nhấp nháy giữa attempt nên flush 2 lần). **Tổng suppressed toàn thời gian: 143** (135 + 8).
- **B2 275 LIVE (snapshot 09:52Z): 240 spike** từ 08:38:21Z (đầu load1 7,64 burst relaunch; cuối 09:35:52Z load1 3,15; #261: 125, #262: 115). Số ĐẦY ĐỦ thuộc T9-276.

## §3. Daemon — lan 274 chết theo #80; lan 275 trên #261; reboot #81; lan 275b trên #262

### §3a. Lan 274 chết THEO reboot #80 (07:06:48Z)
- Btime #261 = 1796972808 = 07:06:48Z, boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5`, kernel 7.0.0-56-generic. #260 sống 7.147 s.
- 7/7 pid lan 274 DEAD (sampler 65155, b2watch 65154, marker-cũ 65156, marker-274 65157, autotrigger 65160, driver-260 65164, watcher 65171 — kiểm `/proc/<pid>` 08:39Z). Mẫu cuối #260: main 07:06:25Z (avail 596.880, bal 4.669.248 = 72,46%, load1 2,32) / live 07:06:23Z (avail 613.752); marker-watch-274 cuối 07:07:04Z CLEAR (đồng hồ cũ, +16 s sau btime #261 — lệch đồng hồ cũ/mới).
- /tmp WIPE #27: đếm trực tiếp 08:39Z — `find /tmp ! -newermt btime` = 0; birth /tmp 07:07:04.834Z = boot+16,8 s.

### §3b. Lan 275 trên #261 (relaunch 08:38:21Z, gate CLEAR)
| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler/b2watch/marker-cũ/marker-275/autotrigger/driver/watcher) | Mẫu đầu |
|---|---|---|---|---|
| 275 | #261 | 08:38:21Z | 108812 / 108803→121043 / 108804 / 108805 / 108816 / 108811→121044 / 108813 | 08:38:21Z: main avail 671.060 / bal 5.420.112 (84,11%) / load1 7,64; live avail 650.284 |
- Gate-check trước relaunch: CLEAR 08:37:39Z (tạo kit) + 08:38:21Z (launch), với `gate || exit 1` thật sự. DECODE-275 mở 08:46:12Z, sau relaunch ~8 phút. Launch redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9).
- b2watch restart 08:39:36Z (pid 121043) để thêm đường gate round273-t4 bị thiếu khi adapt script; driver-261 restart cùng lúc sau khi sửa lỗi gate_clear (xem §9). Khe mù: mẫu cuối #260 07:06:25Z → mẫu đầu #261 08:38:21Z = 5.516 s; đầu mù W275 150 s (08:35:51Z–08:38:21Z).

### §3c. Reboot #81 (09:07:30Z) + lan 275b trên #262
- Btime #262 = 1796980050 = 09:07:30Z, boot_id `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`. #261 sống 7.242 s. Reboot GIỮA DECODE-275 (pass c đoạn 1), giết lan 275 + driver-275 đoạn 1 + driver-261 (mid đang defer). Mẫu cuối #261: main 09:07:23Z (avail 1.353.476, bal 5.229.544 = 81,16%, load1 1,09) / live 09:07:22Z (avail 1.350.968); marker-watch cuối trước reboot 09:07:43Z PRESENT (đồng hồ cũ).
- **Lan 275b relaunch append-only 09:08:42Z trên #262** (sampler 2071 / b2watch 2072 / marker-cũ 2073 / marker-275 2074 / autotrigger 2080; mẫu đầu main 09:08:42Z avail 1.576.808 / bal 4.977.476 (77,24%) / load1 3,79; live 09:08:43Z avail 1.570.492). Lúc relaunch marker DECODE stale còn PRESENT (driver đoạn 1 bị giết, trap không chạy) — chỉ append log đã có, **0 file mới** (tiền lệ T9-273 §3c); driver-262 (file mới) KHÔNG tạo lúc đó, chờ gate CLEAR sau GO+W1 (xem §5). Watcher không relaunch (đã xong, cờ đã tạo).
- /tmp WIPE #28: đếm trực tiếp — 0 file tiền-boot; birth /tmp 09:07:47.720Z = boot+17,7 s. Khe mù liên-boot #81: mẫu cuối #261 09:07:23Z → mẫu đầu #262 09:08:42Z = 79 s.
- **RAM-min 275 LIVE (snapshot 09:52Z): main min 179.008 @09:35:44Z (#262, bal 4.662.728 = 72,36%, load1 3,54; n=74: #261 30 + #262 44) / live min 368.400 @09:18:43Z (#262; n=75). CEIL 0 cả hai.** Số đóng băng thuộc T10-275/T9-276.

## §4. FULL 274 — RAM-min / B2 #84 / live #92 / birefnet (KHỚP T5-275 TUYỆT ĐỐI)

Script `t9-275-full274.py` (END = 08:35:51Z cuối cửa W274, không phải FREEZE — bài học F-271-T9-2), output `t9-275-full274.out` ghi 08:39Z gate CLEAR; xcheck awk độc lập khớp từng số; **T5-275 §4/§5 khớp T9 từng số headline.**
- **RAM-min 274 ĐẦY ĐỦ = 216.560 main @06:12:23Z / 220.768 live @06:12:22Z (78/78 mẫu, 05:49:21Z–07:06:25Z/07:06:23Z, toàn #260)** — bằng đúng snapshot LIVE 06:45Z của T9-274 (22 mẫu sau snapshot không phá min). Main: mean 1.593.800,5, gateA 59/78, <512k 3 (bands [1,1,1]), <300k 1, maxavail 3.235.648 @05:55:22Z (51,43% GUARD), maxbal 5.570.712 (86,45%), CEIL 0, load1max 17,77, maxgap 61 s. Live: mean 1.591.947,2, gateA 57/78, <512k 2, <300k 1, maxavail 3.235.792 (51,43% GUARD), CEIL 0.
- **KHÔNG KỶ LỤC** (live 220.768 cách kỷ lục live 156.960 đúng 63.808 kB); live thấp nhất chuỗi gần đây (272: 281.204; 273: 292.208), lần thứ ba liên tiếp min live đầy đủ <300k.
- **Khoảng mù W274:** đầu mù **810 s** (05:35:51Z–05:49:21Z — đính chính: T9-274/T5-275 ghi 821 s là sai 11 s; 05:49:21 − 05:35:51 = 810 s); đuôi mù 5.366 s main / 5.368 s live (07:06:25Z/07:06:23Z → 08:35:51Z, reboot #80 giết lan, không relaunch trong cửa). Tổng mù ~6.176 s/10.800 s (~57,2%) — cửa mù nhất gần đây; min chỉ trên mẫu quan sát được.
- **B2 #84 ĐẦY ĐỦ = 280 spike** (đầu 05:49:21Z load1 17,77, cuối 07:05:53Z load1 3,08, load1max 18,43, toàn #260; theo giờ 05:118/06:152/07:10; top chrome 117, WebKitWebProces 50, python3 45, grep 31, MainThread 26, hatch 8, ffmpeg 3, sum 280, ps-top 0). Theo cửa DECODE-274: S1 22, G1 17 (grep 17), D1a 88; W1-274: 0. GATE-SUPPRESSED đợt 274: 18 poll (tổng khi đó 135).
- **Live #92 ĐẦY ĐỦ = KHÔNG ĐẠT** (78 mẫu, maxavail 3.235.792 = 51,43% GUARD, 0 chạm GUARD; **tổng 10.090 + 78 = 10.168**). **Birefnet 274 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**
- Pin #259 = KHÔNG GHIM FINAL (T5-275 phán; hồ sơ T9-274 §5 khớp). E-247 GIỮ 24 (T5-275; #260 0 CEIL). Pin #260/#261 thuộc T5-276/T9-276 khi đủ hồ sơ.

## §5. ENOSPC / driver
- **ENOSPC #261 = 1/3 điểm — UNDETERMINED.** Driver-261 start 08:39:36Z (attempt2 sau sửa lỗi §9), relaunch **0 @08:39:42Z** (headroom 30.000, ceiling 64.256); mid epoch 09:04:36Z rơi trong DECODE-275 nên wait_gate defer đúng thiết kế (0 ghi trong cửa), rồi reboot #81 09:07:30Z giết driver trước khi gate mở — mid/close không bao giờ chạy. Boot đã chết → 1/3 là FINAL về số điểm, nhãn UNDETERMINED, không vào set (mẫu #255/#258).
- **ENOSPC #262 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-262 chỉ tạo + launch sau khi W1 đóng (gate CLEAR 09:52:34Z/09:52:35Z) vì khe GO→W1 chỉ 17 s — tạo file trong W1 sẽ là vi phạm, T9 không làm. Relaunch 0 @09:52:37Z, mid 0 @10:17:40Z, close 0 @10:32:41Z (headroom 30.000 cả ba, ceiling 64.256; driver done 10:32:41Z, trước FREEZE ~10:35:51Z). Xác minh trực tiếp `driver-262.out` + `headroom-262-log.txt`.
- ENOSPC #260 = 0 (3/3) đã đóng (274); #259 = NO DATA (0/3) FINAL; #258 = 1/3 UNDETERMINED. Set không đổi đợt này ngoài #261 1/3 ngoài set.
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1 không tái phát); bash -n trước launch cả hai driver.

## §6. DECODE-275 — T9 0 file ghi tay trong cửa
- Cửa theo marker: PRESENT 08:46:12Z (smoke) → driver đoạn 1 08:49:09Z → reboot #81 09:07:30Z (marker stale) → driver đoạn 2 09:08:50Z đặt lại marker → **GO 09:38:36Z**. Marker-watch: PRESENT đầu 08:46:22Z, CLEAR 09:38:45Z (poll sau GO).
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 08:37–08:39Z, START-275.txt + full274.out 08:39Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO/W1 (driver-262 09:52Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER275-ON 08:59:53Z (thiết bị đo, như SAMPLER274-ON caveat 0 F ở (n)-274), và relaunch append-only 09:08:42Z (0 file mới, chỉ append log daemon đã có khi marker stale — tiền lệ T9-273 §3c/(n)-273 daemon-append; parent/T10 xét).
- Phân tích FULL274 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát: mọi lệnh ghi đều có `gate || exit 1` thật sự, kiểm chứng ở §9).

## §7. W1-275 — 3 attempt, 0 lượt hợp lệ, 0 spike
- Mở 09:38:53Z (marker mtime 09:38:53.79Z, 17 s sau GO), đóng ~09:51:37Z (chain-t4: poller thoát 09:51:37Z; marker-watch CLEAR đầu 09:51:25Z, PRESENT cuối 09:51:05Z; marker nhấp nháy giữa attempt — CLEAR 09:47:05Z).
- Attempts 1–3 đều 20/20 + LOP B 5/5 nhưng tickCost median 70,0/70,0/73,0 ms > 60 → 0 lượt hợp lệ (chain-t4.log; T4-275 phán FINAL).
- B2watch: 0 spike trong cửa, 8 poll suppressed (§2). T9 0 lần ghi tay trong W1 (driver-262 tạo sau khi W1 đóng).

## §8. Reboot #80/#81
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| #80 | 07:06:48Z | #260 → #261 | #260: 7.147 s | Trước đợt mở; /tmp WIPE #27; giết lan 274 |
| #81 | 09:07:30Z | #261 → #262 | #261: 7.242 s | GIỮA DECODE-275 pass c; /tmp WIPE #28; giết lan 275 + driver đoạn 1 + driver-261 |
- Kernel giữ 7.0.0-56-generic. Nhịp reboot: #79→#80 1h59m07s; #80→#81 2h00m42s. Nguyên nhân chưa xác minh được (journal volatile). THẬT/KHÔNG thuộc parent/T01.

## §9. F tự báo + đính chính
- **(1) Driver-261 attempt1 lỗi gate_clear (tự báo, không phải F ghi-trong-cửa):** script adapt bằng replace hai bước làm hỏng dòng gate_clear thành `[ ! -e A B ]` (test không hợp lệ → luôn false → driver kẹt wait_gate, 0 probe, 0 file ghi). T9 phát hiện 08:39Z khi driver-261.out không xuất hiện, kill attempt1 (08:39:21Z), lần sửa đầu assert sai nên chưa ghi mà đã relaunch bản lỗi (kill ngay 08:39:29Z, vẫn 0 probe), sửa đúng + kiểm dòng gate_clear trực tiếp, relaunch attempt2 08:39:36Z — relaunch probe 0 @08:39:42Z. Bài học: sau khi adapt script bằng replace, phải kiểm hàm gate bằng mắt/test thật, không chỉ bash -n (bash -n không bắt lỗi test hai đối số).
- **(2) b2watch-gated-275 bản đầu thiếu đường gate round273-t4** (adapt sed làm mất một đường) — sửa + restart 08:39:36Z trước DECODE/W1; không cửa W1 nào bị bỏ sót (W1-275 mở 09:38:53Z, gate đủ 7 đường).
- **(3) Relaunch append-only 09:08:42Z khi marker stale PRESENT** — tự báo để P3/T10 đối chiếu quét DECODE: 0 file mới, chỉ daemon append log đã có (sampler/b2watch/marker-watch/autotrigger). Nếu parent tính khác tiền lệ daemon-append, T9 chấp nhận phán quyết.
- **(4) Đính chính đầu mù W274: 810 s** (không phải 821 s như T9-274 §3b/§14 và T5-275 §4a ghi) — tổng mù W274 ~6.176 s (~57,2%), không phải 6.187 s. Không số verdict nào đổi.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua `gate || exit 1` thật sự (gate in CLEAR + exit code chặn ghi khi BLOCKED); 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-276
- **FULL 275** với cửa W275 = [08:35:51Z, 11:35:51Z): RAM-min/B2 #85/live #93 (base live 10.168); đầu mù 150 s, khe reboot #81 79 s; snapshot LIVE 09:52Z: RAM-min main 179.008/live 368.400, B2 240.
- **ENOSPC #262 = 0 (3/3) ĐÃ ĐÓNG; #261 = 1/3 UNDETERMINED FINAL về số điểm.** Boot mới ở 276 cần driver mới khi gate CLEAR.
- **Daemon lan 275b đang chạy trên #262** (5 daemon + driver-262); nếu #262 chết, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`.
- **Sampler v2 276: MỘT watcher duy nhất** (T9 sở hữu như 275; P3 không chạy watcher riêng — phối hợp giữ nguyên).
- Pin #260/#261: hồ sơ khi boot chết đủ dữ kiện (T5/T9-276). E-247 GIỮ 24, vẫn mở.

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND275_T9_LIMITS.md` — viết sau GO + sau W1 đóng, gate CLEAR (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round275-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-275 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
