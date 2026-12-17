# PHASE9_ROUND280_T9_LIMITS.md — T9-280 (sampler / daemon / ENOSPC / FULL 279 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-280)

- **FULL 279: RAM-min ĐẦY ĐỦ-trên-quan-sát = 325.732 main / 316.432 live (112/112) — KHỚP T5-280 TUYỆT ĐỐI; B2 #89 ĐẦY ĐỦ = 507; live #97 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 10.748; birefnet 279 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 10 main / 11 live.** Cửa W279 = [20:35:51Z, 23:35:51Z). KHÔNG KỶ LỤC. Đuôi mù 3.927/3.930 s (~36,4% cửa) vì lan 279 dừng 22:30:24Z/22:30:21Z GIỮA đời boot #270 (chết 23:35:05Z) — cùng lớp lan dừng giữa đời boot đợt 277, nguyên nhân chưa xác minh được.
- **Sampler v2 280: CHẠY, chuỗi BẬT 13 → 14 — MỘT watcher duy nhất (T9 sở hữu; P3-280 không chạy watcher riêng — không có `round280-p3/early-rate280.log`).** Early-rate 8/19 = 42,1% (long 6/12, a 2/7); `SAMPLER280-ON` tạo 23:59:05Z.
- **Daemon lan 280 relaunch append-only trên boot sống 5621a351 (khả năng #271, btime 23:35:05Z) lúc 23:38:18Z, gate CLEAR; reboot GIỮA ĐỢT (btime mới 00:51:41Z, boot 75f3a05a, khả năng #272) giết lan + attempt W1 đang chạy; relaunch lại append-only 00:53:00Z trên boot sống mới (marker W1 stale PRESENT — 0 file mới), ĐANG CHẠY lúc nộp.** Kiểm ps lúc mở đợt: 0 daemon (boot mới).
- **ENOSPC boot 5621a351 (khả năng #271) = 0 (3/3) — ĐÃ ĐÓNG (relaunch 0 @23:38:23Z, mid 0 @00:16:28Z sau defer DECODE, close 0 @00:18:33Z, driver done 00:18:34Z). ENOSPC boot 75f3a05a (khả năng #272) = 0 (2/3 lúc nộp — relaunch 0 @00:55:23Z, mid 0 @01:20:27Z; close epoch 01:35:20Z, driver còn chạy lúc nộp, điểm close thuộc T10-280/T9-281 đọc driver-272.out).** Neo giữ: #270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #268 = 0/3 NO DATA FINAL, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 280: W1-280 CÓ cửa thật (4 cửa marker: attempt trên #271 bị reboot giết + 3 attempt trên boot mới, hết 3 attempt không lượt hợp lệ theo poll-t4.log); 1 poll suppressed mới flush được (count=1 @00:53:00Z), tổng suppressed 143 → 144.** Suppressed trong bộ nhớ của b2watch cũ trước reboot (cửa 00:49:44Z–00:51:41Z) mất theo reboot, không flush được — tổng 144 là cận dưới.
- **DECODE-280: T9 0 file ghi tay trong cửa** (mọi file kit tạo 23:37–23:38Z trước marker PRESENT đầu poll 23:44:19Z; trong cửa chỉ daemon-append + cờ SAMPLER280-ON thiết bị đo + early-rate log của watcher; driver-271 mid defer trong cửa, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa/W1. Lỗi adapt quote ở driver-271 (thêm round279-t4 vào cả dạng `[ ! -e ... ]` lẫn dạng list) bị test `gate_clear` hàm thật bắt TRƯỚC launch, sửa xong test TRUE mới launch — 0 daemon chạy trên bản lỗi.**
- **BẢN NỘP SAU GO (00:15:40Z) + SAU W1 chốt (3 attempt hết 01:10:41Z, marker CLEAR) + sau driver-272 mid (01:20:27Z), TRƯỚC FREEZE (~01:35:51Z); driver-272 close (epoch 01:35:20Z) còn chờ lúc nộp.** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 13 → 14, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-280** (launch 23:38:18Z cùng lan 280, pid 6936; script `round280-t9/early-rate-watcher280.sh`, log ở kit T9, cờ ở `round280-p3/` cho P3 đọc). **Phối hợp P3:** kit P3-280 có sẵn script watcher copy từ template nhưng P3 không launch — kiểm trực tiếp: không tồn tại `round280-p3/early-rate280.log`; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 23:59:05Z, trước reboot giữa đợt, không cần relaunch.
- **Early-rate 8/19 = 42,1% > 15% → CHẠY.** Pass a OK 23:58:49Z (driver-280.log); watcher bắt và chạy `early-rate280.py`: files 2 (long + a, trừ smoke), long 6/12 flush ≥ 6 s, a 2/7 → 8/19 = 42,1% (neo 279: 8/18 = 44,4%). Cờ `SAMPLER280-ON` mtime 23:59:05Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch; W1-280 mở lần đầu 00:49:44Z, sau cờ).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 23:52:10Z, a OK 23:58:49Z, b OK 00:03:40Z, c OK 00:09:18Z, d OK 00:15:40Z; `conc280-{b,c,d}.log` tồn tại (47/48/47 dòng). Số conc thuộc P3-280 phán — T9 không tính thay.
- **DECODE-280:** marker-watch T9 PRESENT đầu poll 23:44:19Z, PRESENT cuối 00:15:21Z, CLEAR sau GO; driver P3 đặt marker 23:47:14Z, GO 00:15:40Z (driver-280.log). S1/G1/D1a chi tiết thuộc P3-280 §13 phán.
- **Chuỗi BẬT:** 279 là 13 → 280 là **14**. **(A) 280 thuộc P3-280.**

## §2. b2watch gate — tổng suppressed 143 → 144 tại snapshot

- Gate trên lan 280 (`round280-t9/b2watch-gated-280.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-280: 4 cửa marker** (marker-watch T9, poll 20 s): [00:49:44Z PRESENT đầu … 00:53:00Z PRESENT cuối, CLEAR 00:53:20Z] (attempt trên 5621a351 bị reboot giết, marker stale qua reboot), [00:57:20Z … 01:01:00Z, CLEAR 01:01:20Z], [01:01:40Z … 01:05:21Z, CLEAR 01:05:41Z], [01:06:21Z … 01:10:01Z, CLEAR 01:10:21Z] (3 attempt trên 75f3a05a; poll-t4.log: hết 3 attempt, không lượt hợp lệ, poller thoát ~01:10:41Z).
- **Tổng suppressed toàn thời gian: 144** (143 cũ + 1 dòng GATE-SUPPRESSED mới count=1, first=last=00:53:00Z load1=3,06 — poll đầu tiên của b2watch relaunch khi marker stale còn PRESENT; 3 cửa attempt sau reboot 0 poll suppressed mới flush được vì load1 < 3,0 trong các cửa đó). Suppressed bộ nhớ của b2watch cũ trong cửa đầu (trước reboot 00:51:41Z) mất, không đếm được.
- **B2 280 LIVE (snapshot 01:20Z): 317 spike** từ 23:38:18Z (cuối 00:54:38Z; không spike ghi sau đó tính tới snapshot — W1 windows + load thấp). Số ĐẦY ĐỦ thuộc T9-281.

## §3. Daemon — lan 279 dừng giữa đời #270; lan 280 trên 5621a351, reboot giữa đợt, relaunch trên 75f3a05a

### §3a. Lan 279 dừng 22:30Z giữa đời boot #270, không relaunch giữa hai đợt
- Mẫu cuối main 22:30:24Z / live 22:30:21Z / marker-watch cuối 22:30:43Z / B2 cuối 22:30:25Z (boot #270 991811fd); #270 sống tiếp tới 23:35:05Z. **0 mẫu từ 22:30:24Z tới khi lan 280 relaunch 23:38:18Z** — hệ quả FULL 279 đuôi mù 3.927/3.930 s (§4). T5-280 xác nhận cùng mốc dừng (thêm replay watcher dừng 22:30:31Z). Nguyên nhân chưa xác minh được; lan 280 đợt này launch bằng setsid/nohup để tách khỏi session lane.

### §3b. Lan 280 trên boot 5621a351 + relaunch sau reboot giữa đợt
| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler/b2watch/marker-cũ/marker-280/autotrigger/driver/watcher) | Mẫu đầu |
|---|---|---|---|---|
| 280 (5621a351) | 5621a351 (khả năng #271) | 23:38:18Z | 6930 / 6931 / 6932 / 6933 / 6938 / 6935 / 6936 | 23:38:18Z: main avail 1.857.048 / bal 3.938.880 / load1 9,06; live 23:38:19Z avail 1.860.660 |
| 280 (75f3a05a) | 75f3a05a (khả năng #272) | 00:53:00Z | 1928 / 1927 / 1929 / 1930 / 1933 / 5994 (driver-272, launch 00:55:20Z) / — (watcher đã xong) | 00:53:00Z: main avail 1.601.832 / bal 5.063.608 / load1 3,06; live 00:53:00Z avail 1.602.800 |

- Boot lúc mở đợt: btime 23:35:05Z, boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239` (khả năng #271/reboot #90; 46 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `gate || exit 1` thật sự (kit tạo 23:37Z, launch 23:38:18Z). DECODE marker PRESENT đầu poll 23:44:19Z, sau relaunch ~6 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 279.
- Khe mù đầu W280: 23:35:51Z–23:38:18Z = 147 s main/live.
- **Reboot giữa đợt (btime mới 00:51:41Z, 5621a351→75f3a05a):** mẫu cuối main 00:51:24Z / live 00:52:20Z trên boot cũ (live timestamp sau btime mới — đồng hồ/boot ghi nhận lệch, ghi nguyên số đo); T9 phát hiện khi kiểm boot trực tiếp 00:52:47Z, relaunch append-only 00:53:00Z khi marker W1 stale còn PRESENT (0 file mới, đúng handoff (q)-279). Khe mù reboot: main 00:51:24Z→00:53:00Z = 96 s, live 00:52:20Z→00:53:00Z = 40 s. Watcher sampler không relaunch (đã xong, cờ đã đặt 23:59:05Z). Driver-272 tạo + launch 00:55:20Z sau khi marker CLEAR (00:53:20Z), gate CLEAR, bash -n + test `gate_clear` TRUE trước launch.
- **RAM-min 280 LIVE (snapshot 01:20Z): main min 209.376 @00:00:19Z / live min 205.620 @00:00:19Z (n=102/103); maxavail main 2.423.084 / live 2.423.280.** Số đóng băng thuộc T10-280/T9-281. 5 daemon (sampler/b2watch/marker-cũ/marker-280/autotrigger) + driver-272 còn chạy lúc kiểm 01:20Z; driver-271 done 00:18:34Z, watcher xong 23:59:05Z.

## §4. FULL 279 — RAM-min / B2 #89 / live #97 / birefnet (KHỚP T5-280 TUYỆT ĐỐI)

Script `t9-280-full279.py` (END = 23:35:51Z cuối cửa W279, không phải FREEZE — bài học F-271-T9-2), output `t9-280-full279.out` ghi 23:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail cả main+live, B2 count); **T5-280 khớp T9 từng số headline (main/live/B2/live97/birefnet/CEILbal) — FULL-vs-FULL.**
- **RAM-min 279 ĐẦY ĐỦ-trên-quan-sát = 325.732 main @22:12:24Z / 316.432 live @22:12:21Z (112/112 mẫu, 20:38:39Z–22:30:24Z/22:30:21Z; #269 57 + #270 55)** — bằng đúng snapshot LIVE 22:17Z của T9-279 (14 mẫu sau snapshot không phá min). Main: mean 1.141.069,2, gateA 59/112, <512k 15, <300k 0, maxavail 2.276.656 @21:25:42Z (36,19% GUARD), maxbal 6.443.824 (100,00% CEIL), CEILbal 10, load1max 12,46, maxgap 98 s. Live: mean 1.117.446,4, gateA 57/112, <512k 17, <300k 0, maxavail 2.270.104 @21:25:40Z (36,08% GUARD), maxbal 6.443.824 (100,00%), CEILbal 11, load1max 12,46, maxgap 101 s.
- **KHÔNG KỶ LỤC** (live 316.432 cách kỷ lục live 156.960 đúng 159.472 kB). **CEILbal 10/11, toàn bộ trên #270** (chi tiết pin/E-247 thuộc T5-280: pin #269 KHÔNG GHIM FINAL, pin #270 KĐDK FINAL, E-247 GIỮ 25; T9 không phán thay).
- **Khoảng mù W279:** đầu mù 168 s main/live (20:35:51Z–20:38:39Z); khe reboot 98 s main / 101 s live; đuôi mù 3.927 s main / 3.930 s live (22:30:24Z/22:30:21Z → 23:35:51Z, lan dừng giữa đời #270). Tổng mù ~4.193 s/10.800 s (~38,8%) — min chỉ trên mẫu quan sát được.
- **B2 #89 ĐẦY ĐỦ = 507 spike** (đầu 20:39:44Z, cuối 22:30:25Z, load1max 13,01; theo boot #269: 258, #270: 249; theo giờ 20:105/21:395/22:7; top chrome 245, MainThread 90, WebKitWebProces 55, hatch 47, python3 37, ffmpeg 28, privsep-test-fu 3, find 1, ffprobe 1, sum 507, ps-top 0). Theo cửa DECODE-279: S1 0, G1 0, D1a 110; W1-279: 0 cửa. GATE-SUPPRESSED đợt 279: 0 poll (tổng lúc đó 143).
- **Live #97 ĐẦY ĐỦ = KHÔNG ĐẠT** (112 mẫu, maxavail 2.270.104 = 36,08% GUARD, 0 chạm GUARD; **tổng 10.636 + 112 = 10.748**). **Birefnet 279 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 5621a351 (khả năng #271) = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch 23:38:18Z gate CLEAR (trước DECODE), relaunch **0 @23:38:23Z**, mid **0 @00:16:28Z** (epoch mid 00:03:18Z rơi trong DECODE-280 nên wait_gate defer 13×, first-blocked 00:03:25Z, gate-clear 00:16:25Z sau GO 00:15:40Z — 0 probe ghi trong cửa), close **0 @00:18:33Z** (headroom 30.000 cả ba, ceiling 64.256; driver done 00:18:34Z).
- **ENOSPC boot 75f3a05a (khả năng #272) = 0 (2/3 điểm lúc nộp).** Driver-272 tạo + launch 00:55:20Z gate CLEAR sau reboot giữa đợt + marker CLEAR, relaunch **0 @00:55:23Z**, mid **0 @01:20:27Z** (headroom 30.000 cả hai, ceiling 64.256; 0 defer — probe mid sau W1 chốt); close epoch 01:35:20Z, driver còn chạy lúc nộp — điểm close đọc ở `round280-t9/driver-272.out` bởi T10-280/T9-281.
- Neo giữ nguyên: **#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#268 = 0/3 NO DATA FINAL**, **#265 = 1/3 UNDETERMINED**. Set 0 (3/3) thêm 5621a351 (parent xác nhận số thứ tự).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + kiểm `gate_clear` bằng mắt + chạy thử hàm thật trước launch cả hai driver (bài học §9-275/276/277/278/279).

## §6. DECODE-280 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 23:44:19Z, PRESENT cuối 00:15:21Z; driver P3: marker đặt 23:47:14Z, **GO 00:15:40Z**, không reboot trong cửa. S1/G1/D1a chi tiết thuộc P3-280 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script 23:37Z, START-280.txt + full279.out 23:38Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (driver-272 kit 00:55Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER280-ON 23:59:05Z (thiết bị đo, như SAMPLER279-ON caveat 0 F ở (n)-279). Driver-271 mid defer trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL279 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-280 — 4 cửa thật, T9 0 ghi tay, 1 suppressed mới flush được
- W1-ACTIVE mở 4 cửa (§2): attempt trên 5621a351 bị reboot giữa đợt giết (marker stale tới CLEAR 00:53:20Z), rồi 3 attempt trên 75f3a05a hết ngân sách không lượt hợp lệ (poll-t4.log, poller thoát ~01:10:41Z). Verdict yên thuộc T4-280/parent phán.
- Hệ quả phía T9: 1 poll suppressed mới flush được, tổng suppressed 143 → 144 (cận dưới — suppressed bộ nhớ trước reboot mất); T9 0 lần ghi tay trong mọi cửa W1 (relaunch lan 00:53:00Z append-only 0 file mới khi marker stale PRESENT; driver-272 + LIMITS viết sau marker CLEAR, gate-check `|| exit 1` từng lần). Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt) | 23:35:05Z | #270 991811fd → 5621a351 (khả năng #271) | #270: 7.208 s (21:34:57Z → 23:35:05Z) | 46 s trước đợt mở; lan 279 đã dừng từ 22:30Z nên đuôi #270 mù 3.881 s |
| (giữa đợt) | 00:51:41Z (btime mới) | 5621a351 → 75f3a05a (khả năng #272) | 5621a351: 4.596 s (23:35:05Z → 00:51:41Z) | Trong cửa W1 attempt đầu; giết lan + attempt + b2watch suppressed bộ nhớ; lan relaunch 00:53:00Z, khe mù 96/40 s; driver-272 ENOSPC 0 (2/3 lúc nộp) |
- Số thứ tự reboot/boot theo khả năng #271/#272, parent/T2 phán THẬT/KHÔNG + số thứ tự. Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lỗi adapt quote driver-271 bắt ở khâu adapt (không phải F đợt này):** khi thêm round279-t4 vào gate list, phép thay chuỗi chạm cả dạng `[ ! -e "$H/round280-t4/W1-ACTIVE" ]` tạo `[ ! -e "..." "..." ]` (binary operator expected) — test `gate_clear` hàm thật bắt ngay, sửa, test TRUE, rồi mới launch. 0 daemon/probe chạy trên bản lỗi. Cùng họ lỗi adapt §9-275/276/277/278/279 — test hàm thật trước launch là chốt chặn hiệu quả.
- **(2) Lan 279 dừng giữa đời boot #270** (22:30Z, ~5 phút trước FREEZE 279) làm đuôi W279 mù ~36,4% và pin/Replay #270 không kết luận được (T5-280) — lan 280 launch setsid/nohup tách session; nếu lan vẫn dừng sau khi T9 nộp, nguyên nhân nằm ngoài session lane, parent cân cơ chế giữ lan giữa hai đợt.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-281
- **FULL 280** với cửa W280 = [23:35:51Z, 02:35:51Z): RAM-min/B2 #90/live #98 (base live 10.748); đầu mù 147 s + khe reboot 96/40 s; snapshot LIVE 01:20Z: RAM-min main 209.376/live 205.620 (n=102/103), B2 317; W1-280 4 cửa, suppressed tổng 144 (cận dưới).
- **ENOSPC 5621a351 = 0 (3/3) ĐÃ ĐÓNG; 75f3a05a = 0 (2/3 lúc nộp, close epoch 01:35:20Z — đọc driver-272.out); #270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #268 NO DATA FINAL; #265 = 1/3 UNDETERMINED.** Boot mới ở 281 cần driver mới khi gate CLEAR.
- **Daemon lan 280 đang chạy trên boot 75f3a05a** (5 daemon + driver-272; driver-271 đã done, watcher đã xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 281: MỘT watcher duy nhất** (T9 sở hữu như 275–280; P3 không chạy watcher riêng — phối hợp giữ nguyên).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND280_T9_LIMITS.md` — viết sau GO + sau W1 chốt + sau driver-272 mid, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round280-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-280 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
