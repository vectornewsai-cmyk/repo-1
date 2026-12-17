# PHASE9_ROUND290_T9_LIMITS.md — T9-290 (sampler / daemon / ENOSPC / FULL 289 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-290)

- **FULL 289: RAM-min ĐẦY ĐỦ-trên-quan-sát = 302.764 main / 294.936 live (120/121); B2 #99 ĐẦY ĐỦ-trên-quan-sát = 422; live #107 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 11.748; birefnet 289 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 12/12.** Cửa W289 = [02:35:51Z, 05:35:51Z) 13/12. KHÔNG KỶ LỤC (live cách kỷ lục 156.960 là 137.976). **Mù tổng ~34,4% cửa: đầu 84 s + khe giữa 409 s (reboot giữa đợt) + đuôi main 3.219 s/live 3.163 s vì lan 289 dừng ~04:42Z — TRƯỚC reboot 05:32:39Z ~50 phút — và không ai relaunch suốt phần còn lại của W289** (lớp dừng-giữa-đời-boot + không relaunch, như 288).
- **Sampler v2 290: CHẠY, chuỗi BẬT 23 → 24 — MỘT watcher duy nhất (T9 sở hữu; P3-290 có script trong kit nhưng 0 process và không có `round290-p3/early-rate290.log`).** Early-rate 14/20 = 70,0%; cờ `SAMPLER290-ON` tạo 05:58:12Z sau pass a OK 05:58:01Z.
- **Daemon lan 290 relaunch append-only trên boot mới 8342a40f (btime 05:32:39Z, 192 s trước đợt mở 05:35:51Z) lúc 05:37:11Z, gate CLEAR — ĐANG CHẠY lúc nộp, 0 reboot giữa đợt tính tới lúc nộp.** Số thứ tự boot/reboot parent/T2 phán (khả năng #288, reboot #107; boot cũ f2190a67 sống 7.628 s).
- **ENOSPC boot 8342a40f = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @05:37:14Z, mid 0 @06:18:17Z sau defer 16× trong DECODE, close 0 @06:18:40Z, driver done @06:18:40Z))**. Neo giữ: #287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #286 = 0 (1/3) UNDETERMINED ngoài set, #284/#281/#268 = NO DATA FINAL (ngoài set), #277 = 0 (1/3), #276 = 0 (2/3), #273 = 0 (1/3), #272 = 0 (2/3) UNDETERMINED ngoài set, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 290: 0 cửa W1 tính tới snapshot nộp (marker-watch 0 poll W1-ACTIVE, CLEAR liên tục từ sau DECODE GO 06:17:30Z); 0 poll suppressed mới, tổng suppressed GIỮ 179.**
- **DECODE-290: T9 0 file ghi tay trong cửa** (mọi file kit tạo 05:36–05:37Z trước marker PRESENT đầu poll 05:41:11Z; trong cửa chỉ daemon-append + cờ SAMPLER290-ON thiết bị đo + early-rate log của watcher; driver defer mid trong cửa, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa/W1.** Driver gate loop rounds 290..270 (như 289); bash -n + py_compile + test `gate_clear` hàm thật TRUE trước mọi launch — 0 daemon chạy trên bản lỗi. Mọi ghi tay đều qua gate-check mọi đường marker (repo-1 + hidden_files + /tmp + round290..270-t4) `|| exit 1` cùng lệnh.
- **BẢN NỘP SAU GO (06:17:30Z) + sau driver close (06:18:40Z), TRƯỚC FREEZE (07:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 23 → 24, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-290** (launch 05:37:11Z cùng lan 290, pid 3704; script `round290-t9/early-rate-watcher290.sh`, log ở kit T9, cờ ở `round290-p3/` cho P3 đọc). **Phối hợp P3:** kiểm trực tiếp lúc mở: P3 kit có `early-rate-watcher290.sh` nhưng 0 process watcher của P3; lúc nộp vẫn không tồn tại `round290-p3/early-rate290.log` — chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 05:58:12Z.
- **Early-rate 14/20 = 70,0% > 15% → CHẠY.** Pass a OK 05:58:01Z (driver-290.log); watcher bắt 05:58:12Z và chạy `early-rate290.py`: files 2 (long + a, trừ smoke), a 5/7, long 9/13 flush ≥ 6 s → 14/20 = 70,0% (neo 289: 15/18 = 83,3%). Cờ `SAMPLER290-ON` mtime 05:58Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 05:49:12Z, a OK 05:58:01Z, b OK 06:05:09Z, c OK 06:10:42Z, d OK 06:17:30Z (toàn bộ att1, một boot); `conc290-{b,c,d}.log` tồn tại. Số conc thuộc P3-290 phán — T9 không tính thay.
- **DECODE-290:** marker-watch T9 PRESENT đầu poll 05:41:11Z (smoke), PRESENT cuối 06:17:14Z, CLEAR từ 06:17:34Z; driver P3 đặt marker 05:43:58Z, **GO 06:17:30Z** (5/5 att1). S1/G1/D1 chi tiết thuộc P3-290 phán.
- **Chuỗi BẬT:** 289 là 23 → 290 là **24**. **Postfix thuộc P2-290, (A) thuộc P3-290** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 179 tại snapshot

- Gate trên lan 290 (`round290-t9/b2watch-gated-290.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round290/289/288/287/286/285/284/283/282/281/280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-290: 0 cửa tính tới snapshot nộp (~06:44Z)** (marker-watch 0 poll W1-ACTIVE; T4 vẫn poll gate0 sau GO — nếu cửa mở sau snapshot, suppressed thuộc T9-291/T4-290 phán). GATE-SUPPRESSED mới: 0. Verdict yên thuộc T4-290/parent phán.
- **Tổng suppressed toàn thời gian: GIỮ 179** (11 dòng toàn log, tổng count cộng awk = 179 khớp).
- **B2 290 LIVE (snapshot ~06:44Z): 283 spike** từ 05:37:11Z, spike cuối 06:40:24Z. Số ĐẦY ĐỦ thuộc T9-291.

## §3. Daemon — lan 289 dừng ~04:42Z không relaunch; lan 290 một boot

### §3a. Lan 289 dừng giữa đời boot f2190a67, không relaunch
- Mẫu cuối main 04:42:12Z / live 04:43:08Z / B2 spike cuối 04:37:38Z (toàn bộ nhãn boot f2190a67). Boot f2190a67 sống tới reboot 05:32:39Z — **lan dừng ~50 phút trước khi boot chết, 0 mẫu sau 04:42:12Z, không ai relaunch suốt đuôi W289**, hệ quả FULL 289 đuôi mù 3.219/3.163 s (§4). Nguyên nhân lan dừng CHƯA XÁC MINH ĐƯỢC (không reboot tại 04:42Z theo btime boot kế; có thể VM pause/kill session — ghi nguyên quan sát). Lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng như §9-287/288/289. Lan 290 launch bằng setsid/nohup tách session như 281–289.

### §3b. Lan 290 trên boot 8342a40f
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-cũ/marker-290/b2watch/sampler/driver/watcher/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 290 (8342a40f) | 8342a40f (btime 05:32:39Z) | 05:37:11Z | 3699 / 3700 / 3701 / 3707 / 3703 (driver, done 06:18:40Z) / 3704 (watcher, xong 05:58:12Z) / 3708 | 05:37:11Z: main avail 1.713.112 / bal 4.717.876 / load1 3,74; live 05:37:11Z avail 1.729.768 |

- Boot lúc mở đợt: btime 05:32:39Z, boot_id `8342a40f-2f18-4727-a2e5-d5da3771fc1c` (192 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `|| exit 1` thật sự mọi đường marker (kit tạo 05:36–05:37Z, launch 05:37:11Z). DECODE marker PRESENT đầu poll 05:41:11Z, sau relaunch ~4 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 289.
- Khe mù đầu W290: 05:35:51Z–05:37:11Z = 80 s main/live.
- **RAM-min 290 LIVE (snapshot ~06:44Z): main min 447.924 @05:47:12Z (n=67) / live min 346.584 @06:07:11Z (n=68); CEILbal 0/0.** Số đóng băng thuộc T10-290/T9-291. Daemon còn chạy lúc kiểm cuối: 5 daemon (marker-cũ/marker-290/b2watch/sampler/autotrigger); driver done @06:18:40Z, watcher xong 05:58:12Z.

## §4. FULL 289 — RAM-min / B2 #99 / live #107 / birefnet

Script `t9-290-full289.py` (END = 05:35:51Z cuối cửa W289, không phải FREEZE — bài học F-271-T9-2), output `t9-290-full289.out` ghi 05:37Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL/mean cả main+live, B2 count 422, suppressed tổng 179).
- **RAM-min 289 ĐẦY ĐỦ-trên-quan-sát = 302.764 main @03:05:17Z / 294.936 live @03:05:15Z (120/121 mẫu, 02:37:15Z–04:42:12Z / 02:37:15Z–04:43:08Z; hai boot 7af61380 + f2190a67)**. Main: mean 1.109.129,0, gateA 55/120, <512k 24, <300k 0, maxavail 2.885.352 @04:20:12Z (45,86% GUARD), maxbal 6.443.824 (100,00% CEIL), CEILbal 12, load1max 15,41, maxgap 409 s. Live: mean 1.103.016,7, gateA 55/121, <512k 25, <300k 1, maxavail 2.967.556 @04:20:08Z (47,17% GUARD), maxbal 6.443.824 (100,00%), CEILbal 12, load1max 15,41, maxgap 412 s. Theo boot: 7af61380 n=49/49 min 302.764/294.936 CEILbal 12/12; f2190a67 n=71/72 min 364.492/371.884 CEILbal 0/0.
- **KHÔNG KỶ LỤC** (live 294.936 cách kỷ lục live 156.960 là 137.976). **CEILbal 12/12** (pin/E-247 thuộc T5-290 phán — T9 không phán thay; khớp snapshot LIVE T9-289).
- **Khoảng mù W289:** đầu mù 84 s main/live (02:35:51Z–02:37:15Z); khe giữa main 409 s (03:25:18Z–03:32:07Z, reboot giữa đợt); đuôi mù 3.219 s main / 3.163 s live (04:42:12Z/04:43:08Z → 05:35:51Z, lan dừng giữa đời boot + không relaunch). Tổng mù ~3.712 s/10.800 s main (~34,4%) — min chỉ trên mẫu quan sát được.
- **B2 #99 ĐẦY ĐỦ-trên-quan-sát = 422 spike** (đầu 02:37:15Z, cuối 04:37:38Z, load1max 16,40; theo boot 7af61380: 187, f2190a67: 235; theo giờ 02:137/03:152/04:133; top chrome 223, WebKitWebProces 52, MainThread 44, hatch 43, ffmpeg 25, python3 18, apt-get 15, dpkg 2, sum 422, ps-top 0). Theo cửa DECODE-289: S1 24, G1 0, D1 98, R1 7, D2 61; W1-289: 0 spike ghi trong cửa (27 suppressed). GATE-SUPPRESSED đợt 289: +27 (tổng 152 → 179).
- **Live #107 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (121 mẫu, maxavail 2.967.556 = 47,17% GUARD, 0 chạm GUARD; **tổng 11.627 + 121 = 11.748**). **Birefnet 289 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 8342a40f = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch 05:37:11Z gate CLEAR (trước DECODE), relaunch **0 @05:37:14Z** (headroom 30.000, ceiling 64.256); mid epoch 06:02:11Z rơi trong cửa DECODE nên driver defer 16× (first-blocked 06:02:15Z, blocked-by repo-1/DECODE-MEASURING), mid **0 @06:18:17Z** sau GO; close **0 @06:18:40Z**, driver done @06:18:40Z. 0 probe ghi trong cửa DECODE/W1.
- Neo giữ nguyên: **#287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#286 = 0 (1/3) UNDETERMINED ngoài set**, **#284/#281/#268 NO DATA FINAL ngoài set**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#265 = 1/3 UNDETERMINED**; thêm boot 8342a40f = 0 (3/3) ĐÃ ĐÓNG vào set (parent xác nhận số thứ tự boot).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật trước launch. Driver gate dạng loop rounds 290..270 (không adapt chuỗi) — họ lỗi quote adapt 275–286 không tái phát đợt này.

## §6. DECODE-290 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 05:41:11Z, PRESENT cuối 06:17:14Z; driver P3: đặt marker 05:43:58Z, **GO 06:17:30Z** (5/5 att1, một boot). S1/G1/D1 chi tiết thuộc P3-290 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full289.out + START-290 05:36–05:37Z, gate CLEAR từng lần với `|| exit 1` mọi đường marker) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER290-ON 05:58:12Z (thiết bị đo, như SAMPLER289-ON caveat 0 F ở (n)-289). Driver defer mid trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL289 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-290 — 0 cửa tính tới snapshot, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 0 poll PRESENT tính tới snapshot nộp (~06:44Z, ~27 phút sau DECODE GO); marker-watch CLEAR liên tục từ 06:17:34Z. T9 không ghi tay lần nào sau GO ngoài LIMITS này (gate CLEAR `|| exit 1`).
- Hệ quả phía T9: b2watch 0 suppressed mới, tổng suppressed GIỮ **179**; 0 spike ghi trong cửa (không có cửa). Nếu T4 mở cửa sau snapshot, số suppressed thuộc T9-291. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt 290) | 05:32:39Z 13/12 | f2190a67 → 8342a40f | f2190a67: 7.628 s (03:25:31Z→05:32:39Z) | 192 s trước đợt mở; số thứ tự parent/T2 phán; 0 daemon lúc mở; lan 289 đã dừng từ ~04:42Z |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lan 289 dừng ~04:42Z giữa đời boot + không relaunch** làm đuôi W289 mù ~34,4% cửa — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp hoặc khi T9 còn sống trong đợt; lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng (đề xuất §9-286/287/288/289 chưa được giao lane).
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check mọi đường marker `|| exit 1` thật sự cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-291
- **FULL 290** với cửa W290 = [05:35:51Z 13/12, 08:35:51Z 13/12): RAM-min/B2 #100/live #108 (base live 11.748); đầu mù 80 s main/live; snapshot LIVE ~06:44Z: RAM-min main 447.924 @05:47:12Z (n=67)/live 346.584 @06:07:11Z (n=68), CEILbal 0/0, B2 283 (cuối 06:40:24Z); W1-290 0 cửa tính tới snapshot, suppressed tổng 179.
- **ENOSPC boot 8342a40f = 0 (3/3) ĐÃ ĐÓNG; #287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #286 = 0 (1/3) UNDETERMINED; #284/#281/#268 NO DATA FINAL; #277 = 0 (1/3); #276 = 0 (2/3); #273 = 0 (1/3); #272 = 0 (2/3); #265 = 1/3 UNDETERMINED.** Boot mới ở 291 cần driver mới khi gate CLEAR.
- **Daemon lan 290 đang chạy trên boot 8342a40f** (5 daemon; driver done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 291: MỘT watcher duy nhất** (T9 sở hữu như 275–290; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND290_T9_LIMITS.md` — viết sau GO + sau driver close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round290-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-290 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
