# PHASE9_ROUND279_T9_LIMITS.md — T9-279 (sampler / daemon / ENOSPC / FULL 278 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-279)

- **FULL 278: RAM-min ĐẦY ĐỦ-trên-quan-sát = 349.080 main / 347.080 live (120/120) — KHỚP T5-279 TUYỆT ĐỐI; B2 #88 ĐẦY ĐỦ = 293; live #96 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 10.636; birefnet 278 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 11/11.** Cửa W278 = [17:35:51Z, 20:35:51Z). KHÔNG KỶ LỤC. Đuôi mù 3.515/3.520 s (~32,5% cửa) vì lan 278 chết theo reboot #87 19:37:36Z (#267→#268) và không relaunch trên #268 (sau FREEZE/nộp 278; #268 sống 3.257 s mù hoàn toàn).
- **Sampler v2 279: CHẠY, chuỗi BẬT 12 → 13 — MỘT watcher duy nhất (T9 sở hữu; P3-279 không chạy watcher riêng — không có `round279-p3/early-rate279.log`).** Early-rate 8/18 = 44,4% (long 5/11, a 3/7); `SAMPLER279-ON` tạo 21:01:26Z.
- **Daemon lan 279 relaunch append-only trên boot sống #269 (1fec3d06, btime 20:31:53Z) lúc 20:38:39Z, gate CLEAR; reboot GIỮA ĐỢT 21:34:57Z (#269→991811fd, khả năng #270) giết lan; relaunch lại append-only 21:36:21Z trên boot sống mới, gate CLEAR, ĐANG CHẠY lúc nộp.** Kiểm ps lúc mở đợt: 0 daemon (boot mới) — không có lan dừng giữa đời boot đợt này; lan chết đều do reboot.
- **ENOSPC boot #269 = 0 (3/3) — ĐÃ ĐÓNG (relaunch 0 @20:38:41Z, mid 0 @21:20:45Z sau defer DECODE, close 0 @21:21:10Z, driver done 21:21:10Z). ENOSPC boot mới 991811fd (khả năng #270) = 0 (3/3) — ĐÃ ĐÓNG (relaunch 0 @21:36:27Z, mid 0 @22:01:32Z, close 0 @22:16:35Z, driver done 22:16:35Z).** Neo giữ: #267 = 0 (3/3) ĐÃ ĐÓNG, #266 = 0 (3/3) ĐÃ ĐÓNG, #265 = 1/3 UNDETERMINED, #268 không có driver (0 điểm — parent/T2 phán nhãn).
- **Gate b2watch 279: W1-279 0 cửa thật (T4-279: yên #143 0 attempt, poller hết hạn 22:12Z); 0 poll suppressed mới, tổng suppressed GIỮ 143.**
- **DECODE-279: T9 0 file ghi tay trong cửa** (mọi file kit tạo 20:38Z trước S1 20:44:26Z; trong cửa chỉ daemon-append + cờ SAMPLER279-ON thiết bị đo + early-rate log của watcher — P3-279 §13 xếp caveat daemon 0 F; driver-269 mid defer trong cửa, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa. Bug adapt kế thừa ở b2watch-gated-278 (hai đường W1 trong một quote `"$H/round276-t4/W1-ACTIVE $H/round275-t4/W1-ACTIVE"` — đường 275/276 không bao giờ khớp) được sửa khi adapt sang 279 và kiểm bằng mắt + bash -n + test `gate_clear` hàm thật (TRUE) TRƯỚC launch cả hai driver.**
- **BẢN NỘP SAU GO (21:20:02Z) + SAU W1 chốt 0 cửa (T4 nộp, poller thoát 22:12:41Z) + sau driver-270 done (22:16:35Z), TRƯỚC FREEZE (~22:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 12 → 13, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-279** (launch 20:38:39Z cùng lan 279, pid 6724; script `round279-t9/early-rate-watcher279.sh`, log ở kit T9, cờ ở `round279-p3/` cho P3 đọc). **Phối hợp P3:** kit P3-279 có sẵn script watcher copy từ template nhưng P3 không launch — kiểm trực tiếp: không tồn tại `round279-p3/early-rate279.log` ở mọi lần kiểm; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher không relaunch sau reboot 21:34:57Z (đã xong 21:01:26Z, cờ đã đặt).
- **Early-rate 8/18 = 44,4% > 15% → CHẠY.** Pass a OK 21:01:25Z (driver-279.log); watcher bắt và chạy `early-rate279.py`: files 2 (long + a, trừ smoke), long 5/11 flush ≥ 6 s, a 3/7 → 8/18 = 44,4% (neo 278: 7/18 = 38,9%). Cờ `SAMPLER279-ON` mtime 21:01:26Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch; W1-279 không mở lần nào cả đợt).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 20:52:32Z, a OK 21:01:25Z, b OK 21:07:34Z, c OK 21:14:42Z, d OK 21:20:02Z; `conc279-{b,c,d}.log` tồn tại (48/48/47 dòng). Số conc thuộc P3-279 phán — T9 không tính thay.
- **DECODE-279:** S1 [20:44:26Z, 20:46:25Z], G1 [20:46:25Z, 20:47:31Z], D1a [20:47:31Z, 21:20:02Z], **GO 21:20:02Z**, không reboot trong cửa (mốc P3-279 §13). Marker-watch T9: PRESENT đầu poll 20:44:40Z, CLEAR sau GO.
- **Chuỗi BẬT:** 278 là 12 → 279 là **13**. **(A) 279 thuộc P3-279.**

## §2. b2watch gate — tổng suppressed GIỮ 143 tại snapshot

- Gate trên lan 279 (`round279-t9/b2watch-gated-279.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). Bug hai-đường-một-quote kế thừa từ bản 278 đã sửa ở bản 279 (§9).
- **W1-279: 0 cửa thật** (marker-watch T9: 0 poll PRESENT W1-ACTIVE cả đợt tính tới lúc nộp; T4-279 xác nhận yên #143 0 attempt, poller hết hạn 22:12Z, thoát 22:12:41Z).
- **Tổng suppressed toàn thời gian: 143** (57+19+5+22+14+18+6+2 trên 8 dòng GATE-SUPPRESSED trong log, cuối là 2 dòng của W1-275 count=6+2; 0 poll suppressed mới đợt 279; T4-279 kiểm trực tiếp tổng count=143).
- **B2 279 LIVE (snapshot 22:17Z): 500 spike** từ 20:38:39Z (cuối 21:58:27Z). Số ĐẦY ĐỦ thuộc T9-280.

## §3. Daemon — lan 278 chết theo reboot #87; lan 279 trên #269, reboot giữa đợt, relaunch trên boot mới

### §3a. Lan 278 chết 19:37Z theo reboot, không relaunch trên #268
- Mẫu cuối main 19:37:16Z / live 19:37:11Z / marker-watch cuối 19:37:56Z (boot #267 e5d35a51); reboot #87 19:37:36Z (#267→#268 afd2460e, sau FREEZE 278 và sau khi 13/13 lane nộp). **0 mẫu từ 19:37:16Z tới khi lan 279 relaunch 20:38:39Z** — gồm toàn bộ đời #268 (19:37:36Z→20:31:53Z, 3.257 s) và khe đầu W279; hệ quả FULL 278 đuôi mù 3.515/3.520 s (§4). Khác đợt 277 (lan dừng giữa đời boot không rõ nguyên nhân): lần này lan chết đúng reboot, nguyên nhân rõ.

### §3b. Lan 279 trên boot #269 (relaunch append-only 20:38:39Z, gate CLEAR)
| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler/b2watch/marker-cũ/marker-279/autotrigger/driver/watcher) | Mẫu đầu |
|---|---|---|---|---|
| 279 (#269) | 1fec3d06 (#269) | 20:38:39Z | 6719 / 6718 / 6720 / 6721 / 6722 / 6723 / 6724 | 20:38:39Z: main avail 1.508.472 / bal 4.883.344 / load1 2,69; live 20:38:39Z avail 1.503.872 |
| 279 (boot mới) | 991811fd (khả năng #270) | 21:36:21Z | 2146 / 2145 / 2147 / 2148 / 2149 / 2150 / — (watcher đã xong) | 21:36:21Z: main avail 1.126.716 / bal 5.090.232 / load1 4,16; live 21:36:21Z avail 1.122.972 |

- Boot lúc mở đợt: btime 20:31:53Z, boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec` (#269 theo P3-279/T5-279; reboot trước đợt mở 238 s). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 20:38Z, launch 20:38:39Z). DECODE-279 S1 marker 20:44:26Z, sau relaunch ~6 phút. Launch redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 278.
- Khe mù đầu W279: 20:35:51Z–20:38:39Z = 168 s main/live.
- **Reboot giữa đợt 21:34:57Z** (#269→991811fd): mẫu cuối main 21:34:43Z / live 21:34:40Z trên #269; T9 phát hiện khi kiểm boot trực tiếp, relaunch append-only 21:36:21Z gate CLEAR (kit driver-270 tạo + bash -n + test `gate_clear` TRUE trước launch). Khe mù reboot: main 21:34:43Z→21:36:21Z = 98 s, live 101 s. Watcher sampler không relaunch (đã xong, cờ đã đặt 21:01:26Z).
- **RAM-min 279 LIVE (snapshot 22:17Z): main min 325.732 @22:12:24Z / live min 316.432 @22:12:21Z (n=98/98); maxavail main 2.276.656 / live 2.270.104.** Số đóng băng thuộc T10-279/T9-280. 5 daemon (sampler/b2watch/marker-cũ/marker-279/autotrigger) còn chạy lúc kiểm 22:17Z; driver-269 done 21:21:10Z, driver-270 done 22:16:35Z, watcher xong 21:01:26Z.

## §4. FULL 278 — RAM-min / B2 #88 / live #96 / birefnet (KHỚP T5-279 TUYỆT ĐỐI)

Script `t9-279-full278.py` (END = 20:35:51Z cuối cửa W278, không phải FREEZE — bài học F-271-T9-2), output `t9-279-full278.out` ghi 20:39Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail cả main+live, B2 count); **T5-279 khớp T9 từng số headline (main/live/B2/live96/birefnet/CEILbal) — FULL-vs-FULL.**
- **RAM-min 278 ĐẦY ĐỦ-trên-quan-sát = 349.080 main @18:07:12Z / 347.080 live @18:07:10Z (120/120 mẫu, 17:38:10Z–19:37:16Z/19:37:11Z; toàn bộ boot #267)** — bằng đúng snapshot LIVE 19:16Z của T9-278 (22 mẫu sau snapshot không phá min). Main: mean 1.106.199,8, gateA 55/120, <512k 20, <300k 0, maxavail 2.495.772 @17:46:11Z (39,67% GUARD), maxbal 6.443.824 (100,00% CEIL), CEILbal 11, load1max 10,22, maxgap 61 s. Live: mean 1.104.486,4, gateA 55/120, <512k 19, <300k 0, maxavail 2.471.588 @17:46:10Z (39,28% GUARD), maxbal 6.443.824 (100,00%), CEILbal 11, load1max 9,89, maxgap 61 s.
- **KHÔNG KỶ LỤC** (live 347.080 cách kỷ lục live 156.960 đúng 190.120 kB). **CEILbal 11/11 trên #267** (run 10 mẫu 19:23Z–19:32Z + mẫu cuối đúng CEIL 20/25 s trước giờ chết — chi tiết pin/E-247 thuộc T5-279: pin #267 GHIM FINAL, E-247 +1 → 25 đề xuất; T9 không phán thay).
- **Khoảng mù W278:** đầu mù 139 s main/live (17:35:51Z–17:38:10Z); đuôi mù 3.515 s main / 3.520 s live (19:37:16Z/19:37:11Z → 20:35:51Z, lan chết theo reboot #87, #268 không lan). Tổng mù ~3.654 s/10.800 s (~33,8%) — min chỉ trên mẫu quan sát được.
- **B2 #88 ĐẦY ĐỦ = 293 spike** (đầu 17:38:20Z, cuối 19:08:30Z, load1max 10,79; theo boot #267: 293; theo giờ 17:101/18:189/19:3; top chrome 143, WebKitWebProces 38, MainThread 33, hatch 31, python3 25, ffmpeg 21, npm 1, ffprobe 1, sum 293, ps-top 0). Theo cửa DECODE-278: S1 13, G1 8, D1a 110; W1-278: 0 cửa. GATE-SUPPRESSED đợt 278: 0 poll (tổng 143).
- **Live #96 ĐẦY ĐỦ = KHÔNG ĐẠT** (120 mẫu, maxavail 2.471.588 = 39,28% GUARD, 0 chạm GUARD; **tổng 10.516 + 120 = 10.636**). **Birefnet 278 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot #269 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch 20:38:39Z gate CLEAR (trước DECODE), relaunch **0 @20:38:41Z**, mid **0 @21:20:45Z** (epoch mid 21:03:39Z rơi trong DECODE-279 nên wait_gate defer 17×, first-blocked 21:03:42Z, gate-clear 21:20:42Z sau GO 21:20:02Z — 0 probe ghi trong cửa), close **0 @21:21:10Z** (headroom 30.000 cả ba, ceiling 64.256; driver done 21:21:10Z).
- **ENOSPC boot mới 991811fd (khả năng #270) = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-270 tạo + launch 21:36:21Z gate CLEAR sau reboot giữa đợt, relaunch **0 @21:36:27Z**, mid **0 @22:01:32Z**, close **0 @22:16:35Z** (headroom 30.000 cả ba, ceiling 64.256; driver done 22:16:35Z, trước FREEZE ~22:35:51Z; 0 defer — W1/DECODE không mở trong đời driver này).
- Neo giữ nguyên: **#267 = 0 (3/3) ĐÃ ĐÓNG**, **#266 = 0 (3/3) ĐÃ ĐÓNG**, **#265 = 1/3 UNDETERMINED**; **#268 không có driver (0 điểm)** — nhãn thuộc parent/T2 phán. Set 0 (3/3) thêm #269 + boot 991811fd (parent xác nhận số thứ tự).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch cả hai driver (bài học §9-275/276/277/278).

## §6. DECODE-279 — T9 0 file ghi tay trong cửa
- Cửa theo P3-279 §13: S1 [20:44:26Z, 20:46:25Z], G1 [20:46:25Z, 20:47:31Z], D1a [20:47:31Z, 21:20:02Z], **GO 21:20:02Z**, không reboot trong cửa. Marker-watch T9: PRESENT đầu poll 20:44:40Z, CLEAR sau GO.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 20:38Z, START-279.txt + full278.out 20:39Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (driver-270 kit 21:36Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng, P3-279 §13 xếp early-rate279.log là caveat daemon), cờ SAMPLER279-ON 21:01:26Z (thiết bị đo, như SAMPLER278-ON caveat 0 F ở (n)-278). Driver-269 mid defer trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL278 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-279 — 0 cửa, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE không mở lần nào (marker-watch T9 0 poll PRESENT W1; T4-279: yên #143 0 attempt, poller hết hạn 22:12Z, thoát 22:12:41Z).
- Hệ quả phía T9: 0 poll suppressed mới, tổng suppressed GIỮ 143; T9 0 lần ghi tay trong W1 (không có cửa; LIMITS viết sau khi T4 chốt). Chuỗi 0-vi-phạm thuộc parent/T4 phán (T4 đề xuất GIỮ 1 vì 0 cửa).

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 20:31:53Z | #268 afd2460e → #269 1fec3d06 | #268: 3.257 s (19:37:36Z → 20:31:53Z) | 238 s trước đợt mở; #268 không lan, không driver ENOSPC |
| (giữa đợt) | 21:34:57Z | #269 1fec3d06 → 991811fd (khả năng #270) | #269: 3.784 s (20:31:53Z → 21:34:57Z) | Sau GO + sau driver-269 done; lan relaunch 21:36:21Z, khe mù 98/101 s; driver-270 ENOSPC 0 (3/3) |
- Số thứ tự reboot/boot theo P3-279/T5-279 (#269) và khả năng #270 cho boot mới, parent/T2 phán THẬT/KHÔNG + số thứ tự. Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Bug b2watch kế thừa được sửa khi adapt (không phải F đợt này):** `b2watch-gated-278.sh` có dòng `"$H/round276-t4/W1-ACTIVE $H/round275-t4/W1-ACTIVE"` (hai đường trong một quote) nên marker round275/276-t4 không bao giờ khớp ở đợt 278 — hệ quả thực tế đợt 278 = 0 (W1-278 0 cửa, marker chính round278-t4 vẫn đúng). Bản 279 tách thành hai đường riêng + thêm round279-t4; kiểm bằng mắt + bash -n trước launch. Cùng họ lỗi adapt §9-275/276/277/278 — lần này bắt ở khâu adapt, 0 probe/daemon chạy trên bản lỗi.
- **(2) #268 mù hoàn toàn** (không lan, không driver ENOSPC) là hệ quả reboot sau FREEZE 278 + không lane nào sở hữu relaunch giữa hai đợt — ghi rõ ở §3a/§4/§5 để parent cân nhãn ENOSPC/pin/Replay #268 (T5-279: pin/Replay #268 KHÔNG QUAN SÁT FINAL).
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-280
- **FULL 279** với cửa W279 = [20:35:51Z, 23:35:51Z): RAM-min/B2 #89/live #97 (base live 10.636); đầu mù 168 s + khe reboot 98/101 s; snapshot LIVE 22:17Z: RAM-min main 325.732/live 316.432 (n=98/98), B2 500; W1-279 0 cửa 0 suppressed mới.
- **ENOSPC #269 = 0 (3/3) ĐÃ ĐÓNG; boot 991811fd (khả năng #270) = 0 (3/3) ĐÃ ĐÓNG; #267/#266 = 0 (3/3) ĐÃ ĐÓNG; #265 = 1/3 UNDETERMINED; #268 0 điểm.** Boot mới ở 280 cần driver mới khi gate CLEAR.
- **Daemon lan 279 đang chạy trên boot 991811fd** (5 daemon; driver-269/270 đã done, watcher đã xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt (bài học lan dừng 16:41Z đợt 277).
- **Sampler v2 280: MỘT watcher duy nhất** (T9 sở hữu như 275–279; P3 không chạy watcher riêng — phối hợp giữ nguyên).
- CEILbal 278 11/11 trên #267; pin #267 GHIM FINAL + E-247 → 25 thuộc T5-279/parent phán.

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND279_T9_LIMITS.md` — viết sau GO + sau W1 chốt 0 cửa + sau driver-270 done, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round279-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-279 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
