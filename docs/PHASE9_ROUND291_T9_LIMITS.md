# PHASE9_ROUND291_T9_LIMITS.md — T9-291 (sampler / daemon / ENOSPC / FULL 290 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-291)

- **FULL 290: RAM-min ĐẦY ĐỦ-trên-quan-sát = 342.336 main / 346.584 live (95/95); B2 #100 ĐẦY ĐỦ-trên-quan-sát = 283; live #108 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 11.843; birefnet 290 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W290 = [05:35:51Z, 08:35:51Z) 13/12. KHÔNG KỶ LỤC (live cách kỷ lục 156.960 là 189.624). **Mù ~47,7% cửa: đầu 80 s + đuôi main 5.075 s/live 5.078 s vì reboot cuối đợt 290 07:11:12Z giết lan 290 và không ai relaunch trên boot 60392758 suốt phần còn lại của W290** (lớp không-relaunch-sau-reboot-cuối-đợt; boot 60392758 sống 5.034 s tới reboot 08:35:06Z, 45 s trước đợt 291 mở).
- **Sampler v2 291: CHẠY, chuỗi BẬT 24 → 25 — MỘT watcher duy nhất (T9 sở hữu; P3-291 có script trong kit nhưng 0 process lúc mở và không có `round291-p3/early-rate291.log` lúc nộp).** Early-rate 15/20 = 75,0%; cờ `SAMPLER291-ON` tạo 08:54:49Z sau pass a OK 08:54:45Z.
- **Daemon lan 291 relaunch append-only trên boot sống 0fb50db0 (btime 08:35:06Z, 45 s trước đợt mở 08:35:51Z) lúc 08:37:18Z, gate CLEAR — ĐANG CHẠY lúc nộp, 0 reboot giữa đợt tính tới lúc nộp.** Số thứ tự boot/reboot parent/T2 phán (khả năng boot #290/reboot #109; boot 60392758 khả năng #289 sống 5.034 s; boot 8342a40f khả năng #288 sống 5.913 s).
- **ENOSPC boot 0fb50db0 = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @08:37:21Z, mid 0 @09:14:23Z sau defer 12× trong DECODE, close 0 @09:17:30Z, driver done @09:17:31Z))**. Boot 60392758: không driver T9 trong hồ sơ — ứng viên NO DATA FINAL (parent/T2 phán số thứ tự + FINAL). Neo giữ: boot 8342a40f + #287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #286 = 0 (1/3) UNDETERMINED ngoài set, #284/#281/#268 = NO DATA FINAL (ngoài set), #277 = 0 (1/3), #276 = 0 (2/3), #273 = 0 (1/3), #272 = 0 (2/3) UNDETERMINED ngoài set, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 291: 0 cửa W1 tính tới snapshot nộp (marker-watch 0 poll W1-ACTIVE, CLEAR liên tục từ sau DECODE GO 09:13:57Z); 0 poll suppressed mới, tổng suppressed GIỮ 179.**
- **DECODE-291: T9 0 file ghi tay trong cửa** (mọi file kit tạo 08:37Z trước marker PRESENT đầu poll 08:40:58Z; trong cửa chỉ daemon-append + cờ SAMPLER291-ON thiết bị đo + early-rate log của watcher; driver defer mid trong cửa, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa/W1.** Driver gate loop rounds 291..270; bash -n + py_compile + test `gate_clear` hàm thật TRUE trước mọi launch — 0 daemon chạy trên bản lỗi. Mọi ghi tay đều qua gate-check mọi đường marker (repo-1 + hidden_files + /tmp + round291..270-t4) `|| exit 1` cùng lệnh.
- **BẢN NỘP SAU GO (09:13:57Z) + sau driver close (09:17:31Z), TRƯỚC FREEZE (10:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 24 → 25, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-291** (launch 08:37:18Z cùng lan 291, pid 5167; script `round291-t9/early-rate-watcher291.sh`, log ở kit T9, cờ ở `round291-p3/` cho P3 đọc). **Phối hợp P3:** kiểm trực tiếp lúc mở: P3 kit có `early-rate-watcher291.sh` nhưng 0 process watcher của P3; lúc nộp vẫn không tồn tại `round291-p3/early-rate291.log` — chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 08:54:49Z.
- **Early-rate 15/20 = 75,0% > 15% → CHẠY.** Pass a OK 08:54:45Z (driver-291.log); watcher bắt 08:54:49Z và chạy `early-rate291.py`: files 2 (long + a, trừ smoke), a 5/7, long 10/13 flush ≥ 6 s → 15/20 = 75,0% (neo 290: 14/20 = 70,0%). Cờ `SAMPLER291-ON` mtime 08:54Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` — gồm /tmp/W1-ACTIVE — trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 08:49:13Z, a OK 08:54:45Z, b OK 09:01:31Z, c OK 09:08:22Z, d OK 09:13:57Z (toàn bộ att1, một boot); `conc291-{b,c,d}.log` tồn tại. Số conc thuộc P3-291 phán — T9 không tính thay.
- **DECODE-291:** marker-watch T9 PRESENT đầu poll 08:40:58Z (smoke), PRESENT cuối 09:13:41Z, CLEAR từ 09:14:01Z; driver P3 đặt marker 08:44:01Z, **GO 09:13:57Z** (5/5 att1). S1/G1/D1 chi tiết thuộc P3-291 phán.
- **Chuỗi BẬT:** 290 là 24 → 291 là **25**. **Postfix thuộc P2-291, (A) thuộc P3-291** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 179 tại snapshot

- Gate trên lan 291 (`round291-t9/b2watch-gated-291.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + /tmp + round291..270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-291: 0 cửa tính tới snapshot nộp (~09:18Z)** (marker-watch 0 poll W1-ACTIVE; nếu cửa mở sau snapshot, suppressed thuộc T9-292/T4-291 phán). GATE-SUPPRESSED mới: 0. Verdict yên thuộc T4-291/parent phán.
- **Tổng suppressed toàn thời gian: GIỮ 179** (11 dòng toàn log, tổng count cộng awk = 179 khớp).
- **B2 291 LIVE (snapshot ~09:18Z): 154 spike** từ 08:37:18Z, spike cuối 09:17:41Z. Số ĐẦY ĐỦ thuộc T9-292.

## §3. Daemon — lan 290 chết theo reboot cuối đợt, không relaunch trên 60392758; lan 291 một boot

### §3a. Lan 290 chết 07:11:12Z, đuôi W290 mù
- Mẫu cuối main 07:11:16Z / live 07:11:13Z / B2 spike cuối 06:40:24Z (toàn bộ nhãn boot 8342a40f). Reboot 07:11:12Z (boot 60392758) giết lan 290; **không ai relaunch trên 60392758 suốt 07:11:12Z–08:35:06Z** (0 mẫu nhãn 60392758 trong cả hai log; 0 driver ENOSPC cho boot đó trong hồ sơ T9), hệ quả FULL 290 đuôi mù 5.075/5.078 s (§4). Lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng như §9-286/287/288/289/290 — đợt này là lớp reboot-sau-khi-T9-nộp. Lan 291 launch bằng setsid/nohup tách session như 281–290.

### §3b. Lan 291 trên boot 0fb50db0
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-291/marker-cũ/b2watch/driver/watcher/autotrigger/sampler) | Mẫu đầu |
|---|---|---|---|---|
| 291 (0fb50db0) | 0fb50db0 (btime 08:35:06Z) | 08:37:18Z | 5163 / 5164 / 5165 / 5166 (driver, done 09:17:31Z) / 5167 (watcher, xong 08:54:49Z) / 5169 / 5170 | 08:37:18Z: main avail 1.244.964 / bal 4.744.816 / load1 4,96; live 08:37:18Z avail 1.296.780 |

- Boot lúc mở đợt: btime 08:35:06Z, boot_id `0fb50db0-77ee-47e0-ba54-75d1565067ac` (45 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon T9.
- Gate-check trước relaunch: CLEAR với `|| exit 1` thật sự mọi đường marker (kit tạo 08:37Z, launch 08:37:18Z). DECODE marker PRESENT đầu poll 08:40:58Z, sau relaunch ~3,5 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 290.
- Khe mù đầu W291: 08:35:51Z–08:37:18Z = 87 s main/live.
- **RAM-min 291 LIVE (snapshot ~09:18Z): main min 215.056 @09:05:20Z (n=41) / live min 289.896 @09:10:19Z (n=41); CEILbal 0/0.** Số đóng băng thuộc T10-291/T9-292. Daemon còn chạy lúc kiểm cuối: 5 daemon (marker-291/marker-cũ/b2watch/sampler/autotrigger); driver done @09:17:31Z, watcher xong 08:54:49Z.

## §4. FULL 290 — RAM-min / B2 #100 / live #108 / birefnet

Script `t9-291-full290.py` (END = 08:35:51Z cuối cửa W290, không phải FREEZE — bài học F-271-T9-2), output `t9-291-full290.out` ghi 08:37Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL/mean/gateA/<512k/<300k cả main+live, B2 count 283, suppressed tổng 179).
- **RAM-min 290 ĐẦY ĐỦ-trên-quan-sát = 342.336 main @07:08:16Z / 346.584 live @06:07:11Z (95/95 mẫu, 05:37:11Z–07:11:16Z / 05:37:11Z–07:11:13Z; một boot 8342a40f)**. Main: mean 1.130.563,1, gateA 48/95, <512k 7, <300k 0, maxavail 2.562.460 @05:43:11Z (40,73% GUARD), maxbal 6.078.364 (94,33% CEIL), CEILbal 0, load1max 9,05, maxgap 61 s. Live: mean 1.141.101,6, gateA 49/95, <512k 8, <300k 0, maxavail 2.540.788 @05:43:11Z (40,38% GUARD), maxbal 6.078.364 (94,33%), CEILbal 0, load1max 9,05, maxgap 61 s. Main min thấp hơn snapshot LIVE T9-290 (447.924 @06:44Z) vì mẫu 07:08:16Z sau snapshot; live min khớp snapshot.
- **KHÔNG KỶ LỤC** (live 346.584 cách kỷ lục live 156.960 là 189.624). **CEILbal 0/0** (pin/E-247 thuộc T5-291 phán — T9 không phán thay).
- **Khoảng mù W290:** đầu mù 80 s main/live (05:35:51Z–05:37:11Z); không khe giữa (maxgap 61 s); đuôi mù 5.075 s main / 5.078 s live (07:11:16Z/07:11:13Z → 08:35:51Z, reboot cuối đợt + không relaunch trên 60392758). Tổng mù ~5.155 s/10.800 s main (~47,7%) — min chỉ trên mẫu quan sát được.
- **B2 #100 ĐẦY ĐỦ-trên-quan-sát = 283 spike** (đầu 05:37:11Z, cuối 06:40:24Z, load1max 10,15; một boot 8342a40f; theo giờ 05:112/06:171; top chrome 152, MainThread 45, WebKitWebProces 39, hatch 26, ffmpeg 14, python3 4, privsep-test-fu 2, find 1, sum 283, ps-top 0). Theo cửa DECODE-290: S1 23, G1 4, D1 87; W1-290: 0 cửa, 0 spike ghi trong cửa. GATE-SUPPRESSED đợt 290: +0 (tổng GIỮ 179). Lưu ý: 0 spike ghi 06:40:24Z–07:11:12Z khi b2watch còn sống; sau đó mù tới cuối cửa.
- **Live #108 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (95 mẫu, maxavail 2.540.788 = 40,38% GUARD, 0 chạm GUARD; **tổng 11.748 + 95 = 11.843**). **Birefnet 290 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 0fb50db0 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch 08:37:18Z gate CLEAR (trước DECODE), relaunch **0 @08:37:21Z** (headroom 30.000, ceiling 64.256); mid epoch 09:02:18Z rơi trong cửa DECODE nên driver defer 12× (first-blocked 09:02:22Z, blocked-by repo-1/DECODE-MEASURING), mid **0 @09:14:23Z** sau GO; close **0 @09:17:30Z**, driver done @09:17:31Z. 0 probe ghi trong cửa DECODE/W1.
- **Boot 60392758 (07:11:12Z–08:35:06Z, sống 5.034 s): 0 điểm ENOSPC trong hồ sơ T9** (không driver nào launch trên boot đó) — ứng viên NO DATA FINAL ngoài set, parent/T2 phán số thứ tự + FINAL.
- Neo giữ nguyên: **boot 8342a40f + #287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#286 = 0 (1/3) UNDETERMINED ngoài set**, **#284/#281/#268 NO DATA FINAL ngoài set**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#265 = 1/3 UNDETERMINED**; thêm boot 0fb50db0 = 0 (3/3) ĐÃ ĐÓNG vào set (parent xác nhận số thứ tự boot).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật trước launch. Driver gate dạng loop rounds 291..270 (không adapt chuỗi) — họ lỗi quote adapt 275–286 không tái phát đợt này.

## §6. DECODE-291 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 08:40:58Z, PRESENT cuối 09:13:41Z; driver P3: đặt marker 08:44:01Z, **GO 09:13:57Z** (5/5 att1, một boot). S1/G1/D1 chi tiết thuộc P3-291 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full290.out + START-291 08:37Z, gate CLEAR từng lần với `|| exit 1` mọi đường marker) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER291-ON 08:54:49Z (thiết bị đo, như SAMPLER290-ON caveat 0 F ở §6-290). Driver defer mid trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL290 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-291 — 0 cửa tính tới snapshot, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 0 poll PRESENT tính tới snapshot nộp (~09:18Z, ~4 phút sau DECODE GO); marker-watch CLEAR liên tục từ 09:14:01Z. T9 không ghi tay lần nào sau GO ngoài LIMITS này (gate CLEAR `|| exit 1`).
- Hệ quả phía T9: b2watch 0 suppressed mới, tổng suppressed GIỮ **179**; 0 spike ghi trong cửa (không có cửa). Nếu T4 mở cửa sau snapshot, số suppressed thuộc T9-292. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (cuối đợt 290) | 07:11:12Z 13/12 | 8342a40f → 60392758 | 8342a40f: 5.913 s (05:32:39Z→07:11:12Z) | giết lan 290; không relaunch trên 60392758; số thứ tự parent/T2 phán |
| (trước đợt 291) | 08:35:06Z 13/12 | 60392758 → 0fb50db0 | 60392758: 5.034 s (07:11:12Z→08:35:06Z) | 45 s trước đợt mở; 0 daemon lúc mở; ENOSPC 60392758 ứng viên NO DATA |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Reboot cuối đợt 290 + không relaunch trên 60392758** làm đuôi W290 mù ~47,7% cửa và boot 60392758 mất ENOSPC/POSTBOOT phía T9 — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp hoặc khi T9 còn sống trong đợt; lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng (đề xuất §9-286/287/288/289/290 chưa được giao lane).
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check mọi đường marker `|| exit 1` thật sự cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-292
- **FULL 291** với cửa W291 = [08:35:51Z 13/12, 11:35:51Z 13/12): RAM-min/B2 #101/live #109 (base live 11.843); đầu mù 87 s main/live; snapshot LIVE ~09:18Z: RAM-min main 215.056 @09:05:20Z (n=41)/live 289.896 @09:10:19Z (n=41), CEILbal 0/0, B2 154 (cuối 09:17:41Z); W1-291 0 cửa tính tới snapshot, suppressed tổng 179.
- **ENOSPC boot 0fb50db0 = 0 (3/3) ĐÃ ĐÓNG; boot 60392758 ứng viên NO DATA; boot 8342a40f + #287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #286 = 0 (1/3) UNDETERMINED; #284/#281/#268 NO DATA FINAL; #277 = 0 (1/3); #276 = 0 (2/3); #273 = 0 (1/3); #272 = 0 (2/3); #265 = 1/3 UNDETERMINED.** Boot mới ở 292 cần driver mới khi gate CLEAR.
- **Daemon lan 291 đang chạy trên boot 0fb50db0** (5 daemon; driver done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 292: MỘT watcher duy nhất** (T9 sở hữu như 275–291; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND291_T9_LIMITS.md` — viết sau GO + sau driver close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round291-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-291 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
