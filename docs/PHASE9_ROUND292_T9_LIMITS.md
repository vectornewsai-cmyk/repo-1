# PHASE9_ROUND292_T9_LIMITS.md — T9-292 (sampler / daemon / ENOSPC / FULL 291 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-292)

- **FULL 291: RAM-min ĐẦY ĐỦ-trên-quan-sát = 215.056 main / 289.896 live (86/86); B2 #101 ĐẦY ĐỦ-trên-quan-sát = 277; live #109 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 11.929; birefnet 291 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W291 = [08:35:51Z, 11:35:51Z) 13/12. KHÔNG KỶ LỤC (live cách kỷ lục 156.960 là 132.936). **Mù ~52,7% cửa: đầu 87 s + đuôi main 5.607 s/live 5.611 s vì reboot cuối đợt 291 10:02:34Z giết lan 291 và không ai relaunch trên boot #291 1e4a2f3f suốt phần còn lại của W291** (lớp không-relaunch-sau-reboot-cuối-đợt, lặp lại đợt hai liên tiếp; boot 1e4a2f3f sống 5.468 s tới reboot 11:33:42Z, 129 s trước đợt 292 mở).
- **Sampler v2 292: CHẠY, chuỗi BẬT 25 → 26 — MỘT watcher duy nhất (T9 sở hữu; P3-292 có script trong kit nhưng 0 process lúc mở và không có `round292-p3/early-rate292.log` lúc nộp).** Early-rate 15/19 = 78,9%; cờ `SAMPLER292-ON` tạo 12:01:23Z sau pass a OK 12:01:17Z.
- **Daemon lan 292 relaunch append-only trên boot sống 33648f3b (btime 11:33:42Z, 129 s trước đợt mở 11:35:51Z) lúc 11:37:51Z, gate CLEAR — ĐANG CHẠY lúc nộp, 0 reboot giữa đợt tính tới lúc nộp.** Số thứ tự boot/reboot parent/T2 phán (khả năng boot #292/reboot #111; boot 1e4a2f3f là #291 sống 5.468 s; boot 0fb50db0 là #290 sống 5.248 s).
- **ENOSPC boot 33648f3b = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @11:37:57Z, mid 0 @12:26:02Z sau defer 23× trong DECODE, close 0 @12:26:24Z, driver done @12:26:24Z))**. Boot 1e4a2f3f (#291): không driver T9 trong hồ sơ — ứng viên NO DATA FINAL (parent/T2 phán FINAL). Neo giữ: #290/#288/#287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #289 = NO DATA FINAL, #286 = 0 (1/3) UNDETERMINED ngoài set, #284/#281/#268 = NO DATA FINAL (ngoài set), #277 = 0 (1/3), #276 = 0 (2/3), #273 = 0 (1/3), #272 = 0 (2/3) UNDETERMINED ngoài set, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 292: 0 cửa W1 tính tới snapshot nộp (marker-watch 0 poll W1-ACTIVE, CLEAR liên tục từ sau DECODE GO 12:25:58Z); 0 poll suppressed mới, tổng suppressed GIỮ 179.**
- **DECODE-292: T9 0 file ghi tay trong cửa** (mọi file kit tạo 11:37Z trước marker PRESENT đầu poll 11:42:32Z; trong cửa chỉ daemon-append + cờ SAMPLER292-ON thiết bị đo + early-rate log của watcher; driver defer mid trong cửa, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa/W1.** Driver gate loop rounds 292..270; bash -n + py_compile + test `gate_clear` hàm thật TRUE trước mọi launch — 0 daemon chạy trên bản lỗi. Mọi ghi tay đều qua gate-check mọi đường marker (repo-1 + hidden_files + /tmp + round292..270-t4) `|| exit 1` cùng lệnh.
- **BẢN NỘP SAU GO (12:25:58Z) + sau driver close (12:26:24Z), TRƯỚC FREEZE (13:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 25 → 26, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-292** (launch 11:37:51Z cùng lan 292, pid 5182; script `round292-t9/early-rate-watcher292.sh`, log ở kit T9, cờ ở `round292-p3/` cho P3 đọc). **Phối hợp P3:** kiểm trực tiếp lúc mở: P3 kit có `early-rate-watcher292.sh` nhưng 0 process watcher của P3; lúc nộp vẫn không tồn tại `round292-p3/early-rate292.log` — chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 12:01:23Z.
- **Early-rate 15/19 = 78,9% > 15% → CHẠY.** Pass a OK 12:01:17Z (driver-292.log); watcher bắt 12:01:23Z và chạy `early-rate292.py`: files 2 (long + a, trừ smoke), a 4/6, long 11/13 flush ≥ 6 s → 15/19 = 78,9% (neo 291: 15/20 = 75,0%). Cờ `SAMPLER292-ON` mtime 12:01:23Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` — gồm /tmp/W1-ACTIVE — trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 11:51:35Z, a OK 12:01:17Z, b OK 12:10:38Z, c OK 12:18:46Z, d OK 12:25:58Z (toàn bộ att1, một boot); `conc292-{b,c,d}.log` tồn tại. Số conc thuộc P3-292 phán — T9 không tính thay.
- **DECODE-292:** marker-watch T9 PRESENT đầu poll 11:42:32Z (smoke), PRESENT cuối 12:25:56Z, CLEAR từ 12:26:16Z; driver P3 đặt marker 11:45:49Z, **GO 12:25:58Z** (5/5 att1). S1/G1/D1 chi tiết thuộc P3-292 phán.
- **Chuỗi BẬT:** 291 là 25 → 292 là **26**. **Postfix thuộc P2-292, (A) thuộc P3-292** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 179 tại snapshot

- Gate trên lan 292 (`round292-t9/b2watch-gated-292.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + /tmp + round292..270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-292: 0 cửa tính tới snapshot nộp (~12:26Z)** (marker-watch 0 poll W1-ACTIVE; nếu cửa mở sau snapshot, suppressed thuộc T9-293/T4-292 phán). GATE-SUPPRESSED mới: 0. Verdict yên thuộc T4-292/parent phán.
- **Tổng suppressed toàn thời gian: GIỮ 179** (11 dòng toàn log, tổng count cộng awk = 179 khớp).
- **B2 292 LIVE (snapshot ~12:26Z): 265 spike** từ 11:37:51Z, spike cuối 12:25:34Z. Số ĐẦY ĐỦ thuộc T9-293.

## §3. Daemon — lan 291 chết theo reboot cuối đợt, không relaunch trên 1e4a2f3f; lan 292 một boot

### §3a. Lan 291 chết 10:02:34Z, đuôi W291 mù
- Mẫu cuối main 10:02:24Z / live 10:02:20Z / B2 spike cuối 09:34:17Z (toàn bộ nhãn boot 0fb50db0). Reboot 10:02:34Z (boot 1e4a2f3f) giết lan 291; **không ai relaunch trên 1e4a2f3f suốt 10:02:34Z–11:33:42Z** (0 mẫu nhãn 1e4a2f3f trong cả hai log; 0 driver ENOSPC cho boot đó trong hồ sơ T9), hệ quả FULL 291 đuôi mù 5.607/5.611 s (§4). Lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng như §9-286..291 — đợt này lặp lại đúng lớp reboot-sau-khi-T9-nộp lần hai liên tiếp. Lan 292 launch bằng setsid/nohup tách session như 281–291.

### §3b. Lan 292 trên boot 33648f3b
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-292/marker-cũ/b2watch/driver/watcher/autotrigger/sampler) | Mẫu đầu |
|---|---|---|---|---|
| 292 (33648f3b) | 33648f3b (btime 11:33:42Z) | 11:37:51Z | 5178 / 5179 / 5180 / 5181 (driver, done 12:26:24Z) / 5182 (watcher, xong 12:01:23Z) / 5183 / 5185 | 11:37:51Z: main avail 1.123.212 / bal 5.284.608 / load1 3,55; live 11:37:51Z avail 1.121.576 |

- Boot lúc mở đợt: btime 11:33:42Z, boot_id `33648f3b-0c5e-43fe-9449-fb08ae65fc72` (129 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon T9.
- Gate-check trước relaunch: CLEAR với `|| exit 1` thật sự mọi đường marker (kit tạo 11:37Z, launch 11:37:51Z). DECODE marker PRESENT đầu poll 11:42:32Z, sau relaunch ~4,7 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 291.
- Khe mù đầu W292: 11:35:51Z–11:37:51Z = 120 s main/live.
- **RAM-min 292 LIVE (snapshot ~12:26Z): main min 320.516 @12:23:54Z (n=49) / live min 568.792 @12:23:52Z (n=49); CEILbal 0/0.** Số đóng băng thuộc T10-292/T9-293. Daemon còn chạy lúc kiểm cuối: 5 daemon (marker-292/marker-cũ/b2watch/sampler/autotrigger); driver done @12:26:24Z, watcher xong 12:01:23Z.

## §4. FULL 291 — RAM-min / B2 #101 / live #109 / birefnet

Script `t9-292-full291.py` (END = 11:35:51Z cuối cửa W291, không phải FREEZE — bài học F-271-T9-2), output `t9-292-full291.out` ghi 11:37Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL/mean/gateA/<512k/<300k cả main+live, B2 count 277, suppressed tổng 179).
- **RAM-min 291 ĐẦY ĐỦ-trên-quan-sát = 215.056 main @09:05:20Z / 289.896 live @09:10:19Z (86/86 mẫu, 08:37:18Z–10:02:24Z / 08:37:18Z–10:02:20Z; một boot 0fb50db0)**. Main: mean 1.189.164,4, gateA 47/86, <512k 7, <300k 1, maxavail 2.373.652 @09:13:20Z (37,73% GUARD), maxbal 6.357.032 (98,65% CEIL), CEILbal 0, load1max 8,58, maxgap 61 s. Live: mean 1.182.665,5, gateA 46/86, <512k 8, <300k 1, maxavail 2.461.228 @09:13:19Z (39,12% GUARD), maxbal 6.437.760 (99,91%), CEILbal 0, load1max 8,98, maxgap 61 s. Main/live min khớp snapshot LIVE T9-291 (215.056/289.896 @09:18Z).
- **KHÔNG KỶ LỤC** (live 289.896 cách kỷ lục live 156.960 là 132.936). **CEILbal 0/0** (pin/E-247 thuộc T5-292 phán — T9 không phán thay).
- **Khoảng mù W291:** đầu mù 87 s main/live (08:35:51Z–08:37:18Z); không khe giữa (maxgap 61 s); đuôi mù 5.607 s main / 5.611 s live (10:02:24Z/10:02:20Z → 11:35:51Z, reboot cuối đợt + không relaunch trên 1e4a2f3f). Tổng mù ~5.694 s/10.800 s main (~52,7%) — min chỉ trên mẫu quan sát được.
- **B2 #101 ĐẦY ĐỦ-trên-quan-sát = 277 spike** (đầu 08:37:18Z, cuối 09:34:17Z, load1max 9,09; một boot 0fb50db0; theo giờ 08:105/09:172; top chrome 137, WebKitWebProces 44, MainThread 30, python3 27, ffmpeg 20, hatch 19, sum 277, ps-top 0). Theo cửa DECODE-291: S1 15, G1 7, D1 97; W1-291: 0 cửa, 0 spike ghi trong cửa. GATE-SUPPRESSED đợt 291: +0 (tổng GIỮ 179). Lưu ý: 0 spike ghi 09:34:17Z–10:02:34Z khi b2watch còn sống; sau đó mù tới cuối cửa.
- **Live #109 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (86 mẫu, maxavail 2.461.228 = 39,12% GUARD, 0 chạm GUARD; **tổng 11.843 + 86 = 11.929**). **Birefnet 291 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 33648f3b = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver tạo + launch 11:37:51Z gate CLEAR (trước DECODE), relaunch **0 @11:37:57Z** (headroom 30.000, ceiling 64.256); mid epoch 12:02:51Z rơi trong cửa DECODE nên driver defer 23× (first-blocked 12:02:59Z, blocked-by repo-1/DECODE-MEASURING), mid **0 @12:26:02Z** sau GO; close **0 @12:26:24Z** (close epoch 12:17:51Z đã qua trong lúc mid defer — close chạy ngay sau mid), driver done @12:26:24Z. 0 probe ghi trong cửa DECODE/W1.
- **Boot 1e4a2f3f (#291, 10:02:34Z–11:33:42Z, sống 5.468 s): 0 điểm ENOSPC trong hồ sơ T9** (không driver nào launch trên boot đó) — ứng viên NO DATA FINAL ngoài set, parent/T2 phán FINAL.
- Neo giữ nguyên: **#290/#288/#287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#289 = NO DATA FINAL**, **#286 = 0 (1/3) UNDETERMINED ngoài set**, **#284/#281/#268 NO DATA FINAL ngoài set**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#265 = 1/3 UNDETERMINED**; thêm boot 33648f3b = 0 (3/3) ĐÃ ĐÓNG vào set (parent xác nhận số thứ tự boot).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật trước launch. Driver gate dạng loop rounds 292..270 (không adapt chuỗi) — họ lỗi quote adapt 275–286 không tái phát đợt này.

## §6. DECODE-292 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 11:42:32Z, PRESENT cuối 12:25:56Z; driver P3: đặt marker 11:45:49Z, **GO 12:25:58Z** (5/5 att1, một boot). S1/G1/D1 chi tiết thuộc P3-292 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full291.out + START-292 11:37Z, gate CLEAR từng lần với `|| exit 1` mọi đường marker) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER292-ON 12:01:23Z (thiết bị đo, như SAMPLER291-ON caveat 0 F ở §6-291). Driver defer mid trong cửa, 0 probe ghi trong cửa.
- Phân tích FULL291 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-292 — 0 cửa tính tới snapshot, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 0 poll PRESENT tính tới snapshot nộp (~12:26Z, ~1 phút sau DECODE GO); marker-watch CLEAR liên tục từ 12:26:16Z. T9 không ghi tay lần nào sau GO ngoài LIMITS này (gate CLEAR `|| exit 1`).
- Hệ quả phía T9: b2watch 0 suppressed mới, tổng suppressed GIỮ **179**; 0 spike ghi trong cửa (không có cửa). Nếu T4 mở cửa sau snapshot, số suppressed thuộc T9-293. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (cuối đợt 291) | 10:02:34Z 13/12 | 0fb50db0 (#290) → 1e4a2f3f (#291) | 0fb50db0: 5.248 s (08:35:06Z→10:02:34Z) | giết lan 291; không relaunch trên 1e4a2f3f; số thứ tự parent/T2 phán |
| (trước đợt 292) | 11:33:42Z 13/12 | 1e4a2f3f (#291) → 33648f3b | 1e4a2f3f: 5.468 s (10:02:34Z→11:33:42Z) | 129 s trước đợt mở; 0 daemon lúc mở; ENOSPC 1e4a2f3f ứng viên NO DATA |
- Không reboot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Reboot cuối đợt 291 + không relaunch trên 1e4a2f3f** làm đuôi W291 mù ~52,7% cửa và boot #291 mất ENOSPC/POSTBOOT phía T9 — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp hoặc khi T9 còn sống trong đợt; lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng (đề xuất §9-286..291 chưa được giao lane), nay lặp hai đợt liên tiếp (290→291 và 291→292).
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check mọi đường marker `|| exit 1` thật sự cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-293
- **FULL 292** với cửa W292 = [11:35:51Z 13/12, 14:35:51Z 13/12): RAM-min/B2 #102/live #110 (base live 11.929); đầu mù 120 s main/live; snapshot LIVE ~12:26Z: RAM-min main 320.516 @12:23:54Z (n=49)/live 568.792 @12:23:52Z (n=49), CEILbal 0/0, B2 265 (cuối 12:25:34Z); W1-292 0 cửa tính tới snapshot, suppressed tổng 179.
- **ENOSPC boot 33648f3b = 0 (3/3) ĐÃ ĐÓNG; boot 1e4a2f3f (#291) ứng viên NO DATA; #290/#288/#287/#285/#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #289 NO DATA FINAL; #286 = 0 (1/3) UNDETERMINED; #284/#281/#268 NO DATA FINAL; #277 = 0 (1/3); #276 = 0 (2/3); #273 = 0 (1/3); #272 = 0 (2/3); #265 = 1/3 UNDETERMINED.** Boot mới ở 293 cần driver mới khi gate CLEAR.
- **Daemon lan 292 đang chạy trên boot 33648f3b** (5 daemon; driver done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 293: MỘT watcher duy nhất** (T9 sở hữu như 275–292; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND292_T9_LIMITS.md` — viết sau GO + sau driver close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round292-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-292 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
