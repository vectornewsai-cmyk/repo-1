# PHASE9_ROUND293_T9_LIMITS.md — T9-293 (sampler / daemon / ENOSPC / FULL 292 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-293)

- **FULL 292: RAM-min ĐẦY ĐỦ-trên-quan-sát = 320.516 main / 568.792 live (105/105); B2 #102 ĐẦY ĐỦ-trên-quan-sát = 545; live #110 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 12.034; birefnet 292 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W292 = [11:35:51Z, 14:35:51Z) 13/12. KHÔNG KỶ LỤC (live cách kỷ lục 156.960 là 411.832). **Mù ~42,1% cửa: đầu 120 s + đuôi main 4.428 s/live 4.438 s vì lan 292 chết ~13:22Z (mẫu cuối main 13:22:03Z/live 13:21:53Z/marker-watch cuối 13:22:24Z) trong khi boot 33648f3b còn sống tới reboot 14:35:08Z — không ai relaunch trong phần còn lại của W292** (lớp lan-chết-không-relaunch, biến thể mới: chết khi boot còn sống, khác reboot-cuối-đợt 290→291/291→292).
- **Sampler v2 293: CHẠY, chuỗi BẬT 26 → 27 đề xuất — MỘT watcher duy nhất (T9 sở hữu; P3-293 có script trong kit nhưng 0 process lúc mở và không có `round293-p3/early-rate293.log` lúc nộp).** Early-rate 11/20 = 55,0%; cờ `SAMPLER293-ON` tạo 14:55:32Z sau pass a OK 14:55:20Z.
- **Daemon lan 293 relaunch append-only trên boot sống 002c376c (btime 14:35:08Z, 43 s trước đợt mở 14:35:51Z) lúc 14:37:30Z, gate CLEAR — ĐANG CHẠY lúc nộp, 0 reboot giữa đợt tính tới lúc nộp.** Số thứ tự boot/reboot parent/T2 phán (khả năng boot #293/reboot #112; boot 33648f3b là #292 sống 11:33:42Z→14:35:08Z = 10.886 s).
- **ENOSPC boot 002c376c = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @14:37:32Z, mid 0 @15:13:35Z sau defer 11× trong DECODE, close 0 @15:17:40Z, driver done @15:17:40Z))**. Neo giữ: #292/#290/#288/#287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #291/#289 = NO DATA FINAL, #286 = 0 (1/3) UNDETERMINED ngoài set, #284/#281/#268 = NO DATA FINAL (ngoài set), #277 = 0 (1/3), #276 = 0 (2/3), #273 = 0 (1/3), #272 = 0 (2/3) UNDETERMINED ngoài set, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 293: 0 cửa W1 tính tới snapshot nộp (marker-watch 0 poll W1-ACTIVE, CLEAR liên tục từ sau DECODE GO 15:13:07Z); 0 poll suppressed mới, tổng suppressed GIỮ 179.**
- **DECODE-293: T9 0 file ghi tay trong cửa** (mọi file kit tạo 14:37–14:38Z trước marker PRESENT đầu poll 14:41:51Z; trong cửa chỉ daemon-append + cờ SAMPLER293-ON thiết bị đo + early-rate log của watcher; driver defer mid trong cửa, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa/W1.** Driver gate loop rounds 293..270; bash -n + py_compile + test `gate_clear` hàm thật TRUE trước mọi launch — 0 daemon chạy trên bản lỗi. Mọi ghi tay đều qua gate-check mọi đường marker (repo-1 + hidden_files + /tmp + round293..270-t4) `|| exit 1` cùng lệnh.
- **BẢN NỘP SAU GO (15:13:07Z) + sau driver close (15:17:40Z), TRƯỚC FREEZE (16:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 26 → 27 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-293** (launch 14:37:30Z cùng lan 293, pid 4763; script `round293-t9/early-rate-watcher293.sh`, log ở kit T9, cờ ở `round293-p3/` cho P3 đọc). **Phối hợp P3:** kiểm trực tiếp lúc mở: P3 kit có `early-rate-watcher293.sh` nhưng 0 process watcher của P3; lúc nộp vẫn không tồn tại `round293-p3/early-rate293.log` — chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 14:55:32Z.
- **Early-rate 11/20 = 55,0% > 15% → CHẠY.** Pass a OK 14:55:20Z (driver-293.log); watcher bắt 14:55:31Z và chạy `early-rate293.py`: files 2 (long + a, trừ smoke), a 2/7, long 9/13 flush ≥ 6 s → 11/20 = 55,0% (neo 292: 15/19 = 78,9%). Cờ `SAMPLER293-ON` mtime 14:55:32Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` — gồm /tmp/W1-ACTIVE — trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 14:50:05Z, a OK 14:55:20Z, b OK 15:00:24Z, c/d OK tới GO 15:13:07Z (toàn bộ att1, một boot); `conc293-{b,c,d}.log` tồn tại. Số conc thuộc P3-293 phán — T9 không tính thay.
- **DECODE-293:** marker-watch T9 PRESENT đầu poll 14:41:51Z (marker đã có trước khi driver P3 đặt 14:44:51Z — nguồn marker sớm thuộc P3/parent phán), PRESENT cuối 15:12:53Z, CLEAR từ sau GO; driver P3 đặt marker 14:44:51Z, **GO 15:13:07Z** (5/5 att1). S1/G1/D1 chi tiết thuộc P3-293 phán.
- **Chuỗi BẬT:** 292 là 26 → 293 là **27 đề xuất**. **Postfix thuộc P2-293, (A) thuộc P3-293** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 179 tại snapshot

- Gate trên lan 293 (`round293-t9/b2watch-gated-293.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + /tmp + round293..270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-293: 0 cửa tính tới snapshot nộp (~15:18Z)** (marker-watch 0 poll W1-ACTIVE; nếu cửa mở sau snapshot, suppressed thuộc T9-294/T4-293 phán). GATE-SUPPRESSED mới: 0. Verdict yên thuộc T4-293/parent phán.
- **Tổng suppressed toàn thời gian: GIỮ 179** (11 dòng toàn log, tổng count cộng awk = 179 khớp).
- **B2 293 LIVE (snapshot ~15:18Z): 137 spike** từ 14:37:30Z, spike cuối 15:18:26Z. Số ĐẦY ĐỦ thuộc T9-294.

## §3. Daemon — lan 292 chết ~13:22Z khi boot còn sống; lan 293 một boot

### §3a. Lan 292 chết ~13:22Z, đuôi W292 mù
- Mẫu cuối main 13:22:03Z / live 13:21:53Z / marker-watch 292 cuối 13:22:24Z / B2 spike cuối 13:16:30Z (toàn bộ nhãn boot 33648f3b). Boot 33648f3b sống tiếp tới reboot 14:35:08Z; **không ai relaunch trong 13:22Z–14:35:08Z** (0 mẫu sau 13:22:03Z trong cả hai log), hệ quả FULL 292 đuôi mù 4.428/4.438 s (§4). Nguyên nhân lan chết chưa xác minh (không reboot tại 13:22Z theo boot_id liên tục 33648f3b trong mẫu cuối và btime kế 14:35:08Z). Lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng như §9-286..292 — nay thêm biến thể lan chết giữa boot sống. Lan 293 launch bằng setsid/nohup tách session như 281–292.

### §3b. Lan 293 trên boot 002c376c
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-293/marker-cũ/b2watch/driver/watcher/autotrigger/sampler) | Mẫu đầu |
|---|---|---|---|---|
| 293 (002c376c) | 002c376c (btime 14:35:08Z) | 14:37:30Z | 4759 / 4760 / 4761 / 4762 (driver, done 15:17:40Z) / 4763 (watcher, xong 14:55:32Z) / 4764 / 4765 | 14:37:30Z: main avail 1.108.684 / bal 5.243.040 / load1 3,06; live 14:37:30Z avail 1.095.344 |

- Boot lúc mở đợt: btime 14:35:08Z, boot_id `002c376c-8ae0-4905-9939-3da91723111d` (43 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon T9.
- Gate-check trước relaunch: CLEAR với `|| exit 1` thật sự mọi đường marker (kit tạo 14:37–14:38Z, launch 14:37:30Z). DECODE marker PRESENT đầu poll 14:41:51Z, sau relaunch ~4,4 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 292.
- Khe mù đầu W293: 14:35:51Z–14:37:30Z = 99 s main/live.
- **RAM-min 293 LIVE (snapshot ~15:18Z): main min 534.604 @15:09:32Z (n=41) / live min 671.404 @15:09:31Z (n=41); CEILbal 0/0.** Số đóng băng thuộc T10-293/T9-294. Daemon còn chạy lúc kiểm cuối: 5 daemon (marker-293/marker-cũ/b2watch/sampler/autotrigger); driver done @15:17:40Z, watcher xong 14:55:32Z.

## §4. FULL 292 — RAM-min / B2 #102 / live #110 / birefnet

Script `t9-293-full292.py` (END = 14:35:51Z cuối cửa W292, không phải FREEZE — bài học F-271-T9-2), output `t9-293-full292.out` ghi 14:37–14:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail main+live, B2 count 545, suppressed tổng 179).
- **RAM-min 292 ĐẦY ĐỦ-trên-quan-sát = 320.516 main @12:23:54Z / 568.792 live @12:23:52Z (105/105 mẫu, 11:37:51Z–13:22:03Z / 11:37:51Z–13:21:53Z; một boot 33648f3b)**. Main: mean 1.333.112,6, gateA 76/105, <512k 2, <300k 0, maxavail 2.670.600 @11:44:52Z (42,45% GUARD), maxbal 5.762.476 (89,43% CEIL), CEILbal 0, load1max 12,77, maxgap 61 s. Live: mean 1.364.210,1, gateA 76/105, <512k 0, <300k 0, maxavail 2.670.836 @11:44:51Z (42,45% GUARD), maxbal 5.717.572 (88,73%), CEILbal 0, load1max 12,31, maxgap 61 s. Main/live min khớp snapshot LIVE T9-292 (320.516/568.792 @~12:26Z).
- **KHÔNG KỶ LỤC** (live 568.792 cách kỷ lục live 156.960 là 411.832). **CEILbal 0/0** (pin/E-247 thuộc T5-293 phán — T9 không phán thay).
- **Khoảng mù W292:** đầu mù 120 s main/live (11:35:51Z–11:37:51Z); không khe giữa (maxgap 61 s); đuôi mù 4.428 s main / 4.438 s live (13:22:03Z/13:21:53Z → 14:35:51Z, lan chết ~13:22Z khi boot còn sống + không relaunch). Tổng mù ~4.548 s/10.800 s main (~42,1%) — min chỉ trên mẫu quan sát được.
- **B2 #102 ĐẦY ĐỦ-trên-quan-sát = 545 spike** (đầu 11:37:51Z, cuối 13:16:30Z, load1max 12,77; một boot 33648f3b; theo giờ 11:142/12:300/13:103; top chrome 245, WebKitWebProces 99, MainThread 66, hatch 42, ffmpeg 40, python3 23, apt-get 12, find 6, ffprobe 4, privsep-test-fu 2, stat 2, npm 1, esbuild 1, dpkg-preconfigu 1, dpkg-query 1, sum 545, ps-top 0). Theo cửa DECODE-292: S1 27, G1 11, D1 194; W1-292: 0 cửa, 0 spike ghi trong cửa. GATE-SUPPRESSED đợt 292: +0 (tổng GIỮ 179). Lưu ý: 0 spike ghi 13:16:30Z–13:22Z khi b2watch còn sống; sau đó mù tới cuối cửa.
- **Live #110 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (105 mẫu, maxavail 2.670.836 = 42,45% GUARD, 0 chạm GUARD; **tổng 11.929 + 105 = 12.034**). **Birefnet 292 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 002c376c = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch 14:37:30Z gate CLEAR (trước DECODE), relaunch **0 @14:37:32Z** (headroom 30.000, ceiling 64.256); mid epoch 15:02:30Z rơi trong cửa DECODE nên driver defer 11× (first-blocked 15:02:34Z, blocked-by repo-1/DECODE-MEASURING), mid **0 @15:13:35Z** sau GO; close **0 @15:17:40Z**, driver done @15:17:40Z. 0 probe ghi trong cửa DECODE/W1.
- Neo giữ nguyên: **#292/#290/#288/#287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#291/#289 = NO DATA FINAL**, **#286 = 0 (1/3) UNDETERMINED ngoài set**, **#284/#281/#268 NO DATA FINAL ngoài set**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#265 = 1/3 UNDETERMINED**; thêm boot 002c376c = 0 (3/3) ĐÃ ĐÓNG vào set (parent xác nhận số thứ tự boot).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật trước launch. Driver gate dạng loop rounds 293..270 (không adapt chuỗi) — họ lỗi quote adapt 275–286 không tái phát đợt này.

## §6. DECODE-293 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 14:41:51Z, PRESENT cuối 15:12:53Z; driver P3: đặt marker 14:44:51Z, **GO 15:13:07Z** (5/5 att1, một boot). Marker đã PRESENT 14:41:51Z, trước driver P3 ~3 phút — nguồn thuộc P3/parent phán. S1/G1/D1 chi tiết thuộc P3-293 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full292.out + START-293 14:37–14:38Z, gate CLEAR từng lần với `|| exit 1` mọi đường marker) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER293-ON 14:55:32Z (thiết bị đo, như SAMPLER292-ON caveat 0 F ở §6-292). Driver defer mid trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL292 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-293 — 0 cửa tính tới snapshot, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 0 poll PRESENT tính tới snapshot nộp (~15:18Z, ~5 phút sau DECODE GO); marker-watch CLEAR liên tục từ sau GO. T9 không ghi tay lần nào sau GO ngoài LIMITS này (gate CLEAR `|| exit 1`).
- Hệ quả phía T9: b2watch 0 suppressed mới, tổng suppressed GIỮ **179**; 0 spike ghi trong cửa (không có cửa). Nếu T4 mở cửa sau snapshot, số suppressed thuộc T9-294. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (trước đợt 293) | 14:35:08Z 13/12 | 33648f3b (#292) → 002c376c | 33648f3b: 10.886 s (11:33:42Z→14:35:08Z) | 43 s trước đợt mở; 0 daemon lúc mở; lan 292 đã chết ~13:22Z trước reboot |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lan 292 chết ~13:22Z khi boot 33648f3b còn sống + không relaunch** làm đuôi W292 mù ~42,1% cửa — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp hoặc khi T9 còn sống trong đợt; lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng (đề xuất §9-286..292 chưa được giao lane), nay thêm biến thể lan chết giữa boot sống (không cần reboot).
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check mọi đường marker `|| exit 1` thật sự cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-294
- **FULL 293** với cửa W293 = [14:35:51Z 13/12, 17:35:51Z 13/12): RAM-min/B2 #103/live #111 (base live 12.034); đầu mù 99 s main/live; snapshot LIVE ~15:18Z: RAM-min main 534.604 @15:09:32Z (n=41)/live 671.404 @15:09:31Z (n=41), CEILbal 0/0, B2 137 (cuối 15:18:26Z); W1-293 0 cửa tính tới snapshot, suppressed tổng 179.
- **ENOSPC boot 002c376c = 0 (3/3) ĐÃ ĐÓNG; #292/#290/#288/#287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #291/#289 NO DATA FINAL; #286 = 0 (1/3) UNDETERMINED; #284/#281/#268 NO DATA FINAL; #277 = 0 (1/3); #276 = 0 (2/3); #273 = 0 (1/3); #272 = 0 (2/3); #265 = 1/3 UNDETERMINED.** Boot mới ở 294 cần driver mới khi gate CLEAR.
- **Daemon lan 293 đang chạy trên boot 002c376c** (5 daemon; driver done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 294: MỘT watcher duy nhất** (T9 sở hữu như 275–293; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND293_T9_LIMITS.md` — viết sau GO + sau driver close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round293-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-293 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
