# PHASE9_ROUND277_T9_LIMITS.md — T9-277 (sampler / daemon / ENOSPC / FULL 276 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-277)

- **FULL 276: RAM-min ĐẦY ĐỦ-trên-quan-sát = 488.320 main / 360.780 live (93/93) — KHỚP T5-277 TUYỆT ĐỐI; B2 #86 ĐẦY ĐỦ = 339; live #94 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 10.395; birefnet 276 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2.** Cửa W276 = [11:35:51Z, 14:35:51Z). KHÔNG KỶ LỤC. Đuôi mù 5.105/5.109 s (~47,3% cửa) vì lan 276 chết theo reboot #83 và không relaunch trên #264.
- **Sampler v2 277: CHẠY, chuỗi ON 10 → 11 — MỘT watcher duy nhất (T9 sở hữu; P3-277 không chạy watcher riêng — không có `round277-p3/early-rate277.log`).** Early-rate 14/17 = 82,4% (long 10/11, a 4/6); `SAMPLER277-ON` tạo 14:58:56Z.
- **Daemon lan 277 relaunch append-only trên boot 04d6cb04 lúc 14:38:53Z; reboot giữa đợt 15:10:56Z (boot mới 79f32260) giết lan; relaunch append-only 15:13:56Z trên boot mới, ĐANG CHẠY.**
- **ENOSPC boot 79f32260 = 0 (3/3) — ĐÃ ĐÓNG (relaunch 0 @15:43:56Z, mid 0 @16:09:01Z, close 0 @16:24:03Z, driver done 16:24:03Z). ENOSPC boot 04d6cb04 = 0 điểm relaunch duy nhất (1/3 — mid/close mất theo reboot, driver chết khi đang defer trong DECODE). Neo giữ: #263 = 0 (3/3) ĐÃ ĐÓNG, #261 = 1/3 UNDETERMINED.**
- **Gate b2watch 277: W1-277 mở 2 cửa (poll PRESENT 16:14:00–16:17:21Z và 16:18:21–16:22:01Z); 0 poll suppressed mới, tổng suppressed GIỮ 143.**
- **DECODE-277: T9 0 file ghi tay trong cửa** (mọi file kit tạo 14:37–14:39Z trước marker poll đầu 14:44:14Z; trong cửa chỉ daemon-append + cờ SAMPLER277-ON thiết bị đo; relaunch sau reboot 15:13:56Z append-only 0 file mới; driver boot mới tạo sau GO 15:41:48Z).
- **F tự báo: không F ghi-trong-cửa. Lỗi adapt `gate_clear` hai đối số (mẫu §9-275/276) lại xuất hiện khi chèn đường round276-t4 và bị bắt bằng mắt + test thật TRƯỚC launch, không probe nào chạy trên bản lỗi.**
- **BẢN NỘP SAU GO (15:41:48Z) + SAU W1 đóng (16:22:21Z), TRƯỚC FREEZE (~16:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi ON 10 → 11, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-277** (launch 14:38:53Z cùng lan 277, pid 7076; script `round277-t9/early-rate-watcher277.sh`, log ở kit T9, cờ ở `round277-p3/` cho P3 đọc). **Phối hợp P3:** kit P3-277 có sẵn script watcher copy từ template nhưng P3 không launch — kiểm trực tiếp: không tồn tại `round277-p3/early-rate277.log` ở mọi lần kiểm (14:43Z, 15:01Z, sau GO); chỉ một log watcher (kit T9) và một lần tạo cờ.
- **Early-rate 14/17 = 82,4% > 15% → CHẠY.** Pass a OK 14:58:54Z (driver-277.log, lượt chạy đầu trên boot 04d6cb04); watcher bắt ở poll 14:58:55Z, chạy `early-rate277.py`: files 2 (long + a, trừ smoke), long 10/11 flush ≥ 6 s, a 4/6 → 14/17 = 82,4% (neo 276: 11/19 = 57,9%). Cờ `SAMPLER277-ON` mtime 14:58:56.165Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch; W1-277 chưa mở).
- **Sampler bao b/c/d:** cờ ON trước pass b; sau reboot 15:10:56Z P3 chạy lại driver (long OK 15:17:11Z, a OK 15:24:21Z, b OK 15:29:50Z, c OK 15:34:42Z, d OK 15:41:48Z); `conc277-{long,a,b,c,d}.log` tồn tại (62/48/49/47/47 dòng lúc kiểm 16:25Z). Số conc thuộc P3-277 phán — T9 không tính thay.
- **DECODE-277:** marker PRESENT từ poll marker-watch 14:44:14Z; driver lượt 1 bắt đầu 14:47:16Z (long OK 14:52:37Z, a OK 14:58:54Z, reboot giết giữa pass b); driver lượt 2 bắt đầu 15:12:10Z trên boot 79f32260 (marker stale được đặt lại), **GO 15:41:48Z**. Phân cửa S1/G1/D1a thuộc P3-277.
- **Chuỗi ON:** 276 là 10 → 277 là **11**. **(A) 277 thuộc P3-277.**

## §2. b2watch gate — tổng suppressed GIỮ 143 tại snapshot

- Gate trên lan 277 (`round277-t9/b2watch-gated-277.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-277 mở 2 cửa** (marker-watch: PRESENT 16:14:00–16:17:21Z, CLEAR 16:17:41Z; PRESENT 16:18:21–16:22:01Z, CLEAR 16:22:21Z — attempt1/attempt2 của T4, tickCost median 71,5 ms > 60, lượt không hợp lệ thuộc T4 phán).
- **Tổng suppressed toàn thời gian: 143** (không đổi từ 276; 8 dòng GATE-SUPPRESSED trong log, cuối là 2 dòng của W1-275 count=6+2; 0 poll suppressed mới đợt 277 — load1 < 3,0 suốt 2 cửa W1 nên không spike nào bị suppress, cũng không spike nào ghi trong W1).
- **B2 277 LIVE (snapshot 16:25Z): 363 spike** từ 14:38:53Z (cuối 16:07:47Z, trước W1). Số ĐẦY ĐỦ thuộc T9-278.

## §3. Daemon — lan 276 chết theo reboot #83; lan 277 hai boot

### §3a. Lan 276 chết 13:10:46Z, không relaunch trên #264
- Mẫu cuối main 13:10:46Z / live 13:10:42Z / marker-watch cuối 13:10:46Z (boot #263 1dedbcc6); reboot #83 13:10:24Z (#263 → #264 9ce9044c). **0 mẫu boot=9ce9044c trong cả hai sampler** (T5-277 xác nhận PIN264 0/0) — không ai relaunch lan trong 84 phút còn lại của #264; hệ quả FULL 276 đuôi mù 5.105/5.109 s (§4). Bài học T5-277 §6 đã ghi; đợt 277 T9 relaunch ngay sau reboot giữa đợt (§3c).

### §3b. Lan 277 trên boot 04d6cb04 (relaunch append-only 14:38:53Z, gate CLEAR)
| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler/b2watch/marker-cũ/marker-277/autotrigger/driver/watcher) | Mẫu đầu |
|---|---|---|---|---|
| 277 | 04d6cb04 | 14:38:53Z | 7072 / 7070 / 7071 / 7073 / 7077 / 7075 / 7076 | 14:38:53Z: main avail 1.192.616 / bal 4.491.764 (69,71%) / load1 8,59; live 14:38:54Z avail 1.180.140 |
- Boot lúc mở đợt: btime 1796999699 = 14:34:59Z, boot_id `04d6cb04-1ded-4095-b59a-3db2c07b84c9`, kernel 7.0.0-56-generic (boot sau #264 — số thứ tự #265 theo chuỗi parent, parent phán FINAL). Reboot ~52 s trước khi đợt mở; /tmp birth 14:35:22.352Z = boot+23,4 s.
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 14:37–14:38Z, launch 14:38:53Z). DECODE-277 marker poll đầu 14:44:14Z, sau relaunch ~5 phút. Launch redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 276.
- Khe mù đầu W277: 14:35:51Z–14:38:53Z = 182 s main / 183 s live.

### §3c. Reboot giữa đợt 15:10:56Z → boot 79f32260; relaunch append-only 15:13:56Z
- Btime 1797001856 = 15:10:56Z, boot_id `79f32260-32b3-4ff2-966d-f67166648a1d`, kernel giữ 7.0.0-56-generic. Boot 04d6cb04 sống 2.157 s (14:34:59Z → 15:10:56Z). Mẫu cuối boot cũ: main 15:10:56Z avail 408.660 (bal 6.349.128 = 98,53%) / live 15:10:54Z avail 402.764 — min LIVE 277 tại snapshot nằm ngay giây reboot. Marker-watch cuối boot cũ 15:11:15Z PRESENT.
- **Relaunch append-only 15:13:56Z trong khi DECODE marker PRESENT** (0 file mới — chỉ append log dùng chung, đúng tiền lệ handoff T9-276 §10): sampler 2577 / b2watch 2572 / marker-cũ 2573 / marker-277 2574 / autotrigger 2578. Mẫu đầu boot mới 15:13:56Z main avail 877.096 / bal 4.461.324 (69,24%) / load1 3,11. Khe mù reboot: main 15:10:56Z → 15:13:56Z = 180 s. Watcher sampler KHÔNG relaunch (đã xong 14:58:56Z, cờ ON đã có — relaunch sẽ tạo watcher thứ hai). Driver boot mới KHÔNG tạo trong cửa DECODE (file mới) — tạo sau GO (§5).
- **RAM-min 277 LIVE (snapshot 16:25Z): main min 408.660 @15:10:56Z (bal 6.349.128 = 98,53%, n=105) / live min 402.764 @15:10:54Z (bal 6.349.128, n=105); maxavail main 3.005.652 / live 3.077.588.** Số đóng băng thuộc T10-277/T9-278.

## §4. FULL 276 — RAM-min / B2 #86 / live #94 / birefnet (KHỚP T5-277 TUYỆT ĐỐI)

Script `t9-277-full276.py` (END = 14:35:51Z cuối cửa W276, không phải FREEZE — bài học F-271-T9-2), output `t9-277-full276.out` ghi 14:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail cả main+live, B2 count); **T5-277 khớp T9 từng số headline (main/live/B2/live94/birefnet) — T5 đọc trực tiếp output T9 và đối chiếu FULL-vs-FULL.**
- **RAM-min 276 ĐẦY ĐỦ-trên-quan-sát = 488.320 main @12:20:43Z / 360.780 live @12:09:41Z (93/93 mẫu, 11:38:40Z–13:10:46Z/13:10:42Z; chỉ boot #263)** — bằng đúng snapshot LIVE 13:04Z của T9-276 (7 mẫu sau snapshot không phá min; lan chết 13:10Z). Main: mean 1.369.980,4, gateA 65/93, <512k 2, <300k 0, maxavail 2.945.464 @11:53:42Z (46,82% GUARD), maxbal 5.677.872 (88,11%), CEILbal 0, load1max 10,18, maxgap 61 s. Live: mean 1.371.798,8, gateA 67/93, <512k 4, <300k 0, maxavail 2.935.444 (46,66% GUARD), maxbal 5.664.092 (87,90%), CEILbal 0.
- **KHÔNG KỶ LỤC** (live 360.780 cách kỷ lục live 156.960 đúng 203.820 kB). **CEILbal 0/0 trên #263** — khác #262 (main 6/live 9); hệ quả cho E-247/pin thuộc T5-277 phán (pin #263 KHÔNG GHIM FINAL).
- **Khoảng mù W276:** đầu mù 169 s main / 170 s live (11:35:51Z–11:38:40Z/41Z); đuôi mù 5.105 s main / 5.109 s live (13:10:46Z/42Z → 14:35:51Z, lan chết theo reboot #83, không relaunch trên #264). Tổng mù ~5.274 s/10.800 s (~48,8%) — min chỉ trên mẫu quan sát được.
- **B2 #86 ĐẦY ĐỦ = 339 spike** (đầu 11:38:40Z load1 3,24, cuối 13:02:44Z, load1max 12,13; theo giờ 11:125/12:197/13:17; top chrome 148, WebKitWebProces 52, MainThread 45, python3 28, hatch 28, apt-get 16, ffmpeg 9, grep 6, dpkg 4, hatch_messenger 1, update-default- 1, dpkg-preconfigu 1, sum 339, ps-top 0). Theo cửa DECODE-276: S1 24, G1 12 (grep 5/apt-get 4/dpkg 2), D1a 106; W1-276: không cửa nào mở. GATE-SUPPRESSED đợt 276: 0 poll (tổng 143).
- **Live #94 ĐẦY ĐỦ = KHÔNG ĐẠT** (93 mẫu, maxavail 2.935.444 = 46,66% GUARD, 0 chạm GUARD; **tổng 10.302 + 93 = 10.395**). **Birefnet 276 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 04d6cb04 = 0 tại điểm relaunch duy nhất (1/3).** Driver start 14:38:53Z gate CLEAR, relaunch **0 @14:39:03Z** (headroom 30.000, ceiling 64.256); mid epoch 15:03:53Z rơi trong DECODE-277 nên wait_gate defer, reboot 15:10:56Z giết driver khi đang defer — mid/close không bao giờ chạy. Boot đã chết: phán UNDETERMINED (1/3) hay NO-DATA-một-phần thuộc parent/T2.
- **ENOSPC boot 79f32260 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch sau GO (15:43:51Z gate CLEAR — không tạo file mới trong DECODE), relaunch **0 @15:43:56Z**, mid **0 @16:09:01Z**, close **0 @16:24:03Z** (headroom 30.000 cả ba; driver done 16:24:03Z, trước FREEZE ~16:35:51Z; close chạy sau W1 đóng 16:22:21Z, không defer).
- Neo giữ nguyên: **#263 = 0 (3/3) ĐÃ ĐÓNG**, **#261 = 1/3 UNDETERMINED**, #262 = 0 (3/3) ĐÃ ĐÓNG. Set 0 (3/3) thêm boot 79f32260 (parent xác nhận; số thứ tự boot thuộc parent).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch (bài học §9-275/276 — lần này lại bắt được lỗi adapt trước khi launch, xem §9).

## §6. DECODE-277 — T9 0 file ghi tay trong cửa
- Cửa theo marker: PRESENT từ poll 14:44:14Z → driver lượt 1 14:47:16Z → reboot 15:10:56Z → driver lượt 2 15:12:10Z → **GO 15:41:48Z**. Marker-watch: PRESENT đầu 14:44:14Z, CLEAR sau GO (poll 15:43:38Z CLEAR; marker dọn 15:41:48Z theo driver-277.log).
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 14:37–14:38Z, START-277.txt + full276.out 14:38–14:39Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (driver boot mới 15:43Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER277-ON 14:58:56Z (thiết bị đo, như SAMPLER276-ON caveat 0 F ở (n)-276), và relaunch append-only 15:13:56Z sau reboot (0 file mới). Driver boot 04d6cb04 mid defer trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL276 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-277 — 2 cửa, T9 0 ghi tay, 0 suppressed mới
- Cửa 1: marker PRESENT poll 16:14:00–16:17:21Z (CLEAR 16:17:41Z). Cửa 2: PRESENT 16:18:21–16:22:01Z (CLEAR 16:22:21Z). T4 attempt1/attempt2 đều tickCost median 71,5 ms > 60 — lượt không hợp lệ, poller thoát 16:22:32Z hết ngân sách (thuộc T4-277 phán).
- Hệ quả phía T9: 0 spike ghi trong W1, 0 poll suppressed mới (load1 < 3,0 suốt 2 cửa), tổng suppressed GIỮ 143; T9 0 lần ghi tay trong W1 (LIMITS viết sau khi W1 đóng). Driver-266 close epoch 16:23:51Z sau W1 nên không defer.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 14:34:59Z | #264 9ce9044c → 04d6cb04 | #264: 5.075 s (13:10:24Z → 14:34:59Z) | ~52 s trước đợt mở; /tmp birth boot+23,4 s |
| (giữa đợt) | 15:10:56Z | 04d6cb04 → 79f32260 | 04d6cb04: 2.157 s | Giữa DECODE pass b; giết lan 277 + driver + watcher đã xong; P3 chạy lại driver |
- Kernel giữ 7.0.0-56-generic xuyên suốt. Số thứ tự reboot/boot thuộc parent/T01 (chuỗi §14.2-276: #83 = #263→#264; hai reboot trên là ứng viên #84/#85, boot ứng viên #265/#266). Nguyên nhân chưa xác minh được (journal volatile). THẬT/KHÔNG thuộc parent/T01.

## §9. F tự báo + đính chính
- **(1) Lỗi adapt `gate_clear` hai đối số bị bắt TRƯỚC launch (không phải F):** chèn đường round276-t4 vào driver bằng sed tạo dòng `[ ! -e A && [ ! -e B ]` đúng mẫu lỗi §9-275/276, đồng thời sed chạm cả dòng blocking_marker; T9 kiểm hàm bằng mắt sau adapt, phát hiện, sửa cả hai chỗ, rồi chạy thử hàm thật (`gate_clear=TRUE` khi CLEAR) mới launch. 0 probe chạy trên bản lỗi, 0 file ghi sai.
- **(2) Lan 276 không relaunch trên #264** — không phải việc T9-276 (lane đã nộp 13:05Z, reboot 13:10Z sau khi nộp) nhưng hệ quả FULL 276 mù 48,8% ghi rõ ở §4; đợt 277 T9 relaunch append-only 3 phút sau reboot giữa đợt (§3c) để không lặp lại.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-278
- **FULL 277** với cửa W277 = [14:35:51Z, 17:35:51Z): RAM-min/B2 #87/live #95 (base live 10.395); đầu mù 182 s; khe reboot 180 s; snapshot LIVE 16:25Z: RAM-min main 408.660/live 402.764 (n=105/105), B2 363; W1-277 2 cửa 0 suppressed mới.
- **ENOSPC boot 79f32260 = 0 (3/3) ĐÃ ĐÓNG; boot 04d6cb04 = 0 điểm relaunch (1/3, boot đã chết); #263 = 0 (3/3) ĐÃ ĐÓNG; #261 = 1/3 UNDETERMINED.** Boot mới ở 278 cần driver mới khi gate CLEAR.
- **Daemon lan 277 đang chạy trên boot 79f32260** (5 daemon; driver-266 đã done, watcher đã xong); nếu boot chết, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`.
- **Sampler v2 278: MỘT watcher duy nhất** (T9 sở hữu như 275/276/277; P3 không chạy watcher riêng — phối hợp giữ nguyên).
- CEILbal 276 0/0; bal boot 04d6cb04 chạm 98,53% tại giây reboot — E-247/pin boot 04d6cb04/79f32260 thuộc T5 phán.

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND277_T9_LIMITS.md` — viết sau GO + sau W1 đóng, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round277-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-277 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
