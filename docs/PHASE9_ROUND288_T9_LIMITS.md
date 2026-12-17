# PHASE9_ROUND288_T9_LIMITS.md — T9-288 (sampler / daemon / ENOSPC / FULL 287 / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-288)

- **FULL 287: RAM-min ĐẦY ĐỦ-trên-quan-sát = 381.212 main / 342.672 live (53/53); B2 #97 ĐẦY ĐỦ-trên-quan-sát = 268; live #105 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT, tổng 11.519; birefnet 287 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W287 = [20:35:51Z, 23:35:51Z). KHÔNG KỶ LỤC (live cách kỷ lục 156.960 là 185.712). **Đuôi mù main 7.597 s / live 7.600 s (mù tổng ~71,1% cửa) vì lan 287 chết theo reboot 21:29:25Z và KHÔNG ai relaunch trên boot 2e3fa8ba suốt phần còn lại của W287** — lớp "lan chết theo reboot + không relaunch" (như 285), khác 286 (dừng giữa đời boot).
- **Sampler v2 288: CHẠY, chuỗi BẬT 21 → 22 — MỘT watcher duy nhất (T9 sở hữu; P3-288 không chạy watcher riêng — không có `round288-p3/early-rate288.log`).** Early-rate 14/19 = 73,7% (a 5/7, long 9/12); cờ `SAMPLER288-ON` tạo 23:56:52Z sau pass a OK.
- **Daemon lan 288 relaunch append-only trên boot mới 2111f9e5 (btime 23:34:27Z 12/12, 84 s trước đợt mở 23:35:51Z) lúc 23:38:06Z, gate CLEAR, ĐANG CHẠY lúc nộp.** Kiểm ps lúc mở đợt: 0 daemon (boot mới). Không reboot giữa đợt tính tới lúc nộp. Số thứ tự boot/reboot parent/T2 phán.
- **ENOSPC boot 2111f9e5 = 0 (3/3 — ĐÃ ĐÓNG (relaunch 0 @23:38:09Z, mid 0 @00:15:12Z sau defer DECODE 12×, close 0 @00:18:15Z, driver done 00:18:15Z))**. Neo giữ: #283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG, #281 = 0/3 NO DATA FINAL (ngoài set), #277 = 0 (1/3), #276 = 0 (2/3), #273 = 0 (1/3), #272 = 0 (2/3) UNDETERMINED ngoài set, #268 = 0/3 NO DATA FINAL, #265 = 1/3 UNDETERMINED.
- **Gate b2watch 288: tính tới lúc nộp 0 cửa W1 (marker-watch 0 poll W1-ACTIVE); 0 poll suppressed mới, tổng suppressed GIỮ 152.**
- **DECODE-288: T9 0 file ghi tay trong cửa** (mọi file kit tạo 23:37–23:38Z trước marker PRESENT đầu poll 23:42:06Z; trong cửa chỉ daemon-append + cờ SAMPLER288-ON thiết bị đo + early-rate log của watcher; driver-2111f9e5 mid defer qua DECODE, 0 probe ghi trong cửa).
- **F tự báo: không F ghi-trong-cửa/W1.** Driver gate loop rounds 288..270 (như 287); bash -n + test `gate_clear` hàm thật TRUE trước launch — 0 daemon chạy trên bản lỗi. Mọi ghi đều qua gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` cùng lệnh (cộng marker repo-1/hidden_files).
- **BẢN NỘP SAU GO (00:14:59Z) + sau driver-2111f9e5 close (00:18:15Z), TRƯỚC FREEZE (01:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 21 → 22, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-288** (launch 23:38:06Z cùng lan 288, pid 6586; script `round288-t9/early-rate-watcher288.sh`, log ở kit T9, cờ ở `round288-p3/` cho P3 đọc). **Phối hợp P3:** kiểm trực tiếp lúc nộp: không tồn tại `round288-p3/early-rate288.log`; chỉ một log watcher (kit T9) và một lần tạo cờ. Watcher xong 23:56:52Z.
- **Early-rate 14/19 = 73,7% > 15% → CHẠY.** Pass a OK 23:56:44Z (driver-288.log); watcher bắt 23:56:52Z và chạy `early-rate288.py`: files 2 (long + a, trừ smoke), a 5/7, long 9/12 flush ≥ 6 s → 14/19 = 73,7% (neo 287: 15/20 = 75,0%). Cờ `SAMPLER288-ON` mtime 23:56:52Z, 0 B. Gate W1 lúc tạo cờ: CLEAR (watcher kiểm `has_w1` trước khi touch).
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 23:50:07Z, a OK 23:56:44Z, b OK 00:01:48Z, c OK 00:07:54Z, d OK 00:14:59Z; `conc288-{b,c,d}.log` tồn tại. Số conc thuộc P3-288 phán — T9 không tính thay.
- **DECODE-288:** marker-watch T9 PRESENT đầu poll 23:42:06Z, PRESENT cuối 00:14:49Z, CLEAR sau GO; driver P3 **GO 00:14:59Z** (toàn bộ pass att1, không reboot giữa cửa). S1/G1/D1 chi tiết thuộc P3-288 phán.
- **Chuỗi BẬT:** 287 là 21 → 288 là **22**. **Postfix thuộc P2-288, (A) thuộc P3-288** — T9 không phán thay.

## §2. b2watch gate — tổng suppressed GIỮ 152 tại snapshot

- Gate trên lan 288 (`round288-t9/b2watch-gated-288.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + round288/287/286/285/284/283/282/281/280/279/278/277/276/275/274/273/272/271/270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn).
- **W1-288 tính tới lúc nộp: 0 cửa** (marker-watch 0 poll W1-ACTIVE tới snapshot). Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-289 đếm. Verdict yên thuộc T4-288/parent phán.
- **Tổng suppressed toàn thời gian: 152** (0 dòng GATE-SUPPRESSED mới đợt 288; 10 dòng toàn log, dòng cuối count=8 @13:01:31Z đợt 284; tổng count cộng awk = 152 khớp).
- **B2 288 LIVE (snapshot 00:18Z): 174 spike** từ 23:38:06Z, spike cuối 00:17:48Z. Số ĐẦY ĐỦ thuộc T9-289.

## §3. Daemon — lan 287 chết theo reboot 21:29:25Z, không relaunch; lan 288 trên 2111f9e5

### §3a. Lan 287 chết theo reboot, không relaunch trên boot 2e3fa8ba
- Mẫu cuối main 21:29:14Z / live 21:29:11Z / marker-287 cuối 21:29:57Z / B2 spike cuối 21:30:00Z (toàn bộ nhãn boot 63cc1f8f). **0 mẫu nhãn 2e3fa8ba trong ram-sampler/live/b2/marker-watch** (grep trực tiếp = 0 cả 5 log) — không ai relaunch lan trên boot 21:29:25Z suốt phần còn lại của W287, hệ quả FULL 287 đuôi mù 7.597/7.600 s (§4). Driver-283 đã done 21:17:38Z nên ENOSPC #283 không mất điểm close. Lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng như §9-287. Lan 288 launch bằng setsid/nohup tách session như 281–287.

### §3b. Lan 288 trên boot 2111f9e5
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-cũ/marker-288/b2watch/sampler/driver/watcher/autotrigger) | Mẫu đầu |
|---|---|---|---|---|
| 288 (2111f9e5) | 2111f9e5 (btime 23:34:27Z) | 23:38:06Z | 6581 / 6582 / 6583 / 6584 / 6585 (driver-2111f9e5) / 6586 / 6587 | 23:38:06Z: main avail 2.069.156 / bal 4.212.684 / load1 4,26; live 23:38:06Z avail 2.081.216 |

- Boot lúc mở đợt: btime 23:34:27Z, boot_id `2111f9e5-5dac-460f-86ab-2495887b8207` (84 s trước đợt mở). Kiểm ps trực tiếp lúc mở: 0 daemon.
- Gate-check trước relaunch: CLEAR với `|| exit 1` thật sự (kit tạo 23:37Z, launch 23:38:06Z). DECODE marker PRESENT đầu poll 23:42:06Z, sau relaunch ~4 phút. Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung đã có (ram-sampler/b2-spikes/marker-watch cũ) — append-only như mẫu 287.
- Khe mù đầu W288: 23:35:51Z–23:38:06Z = 135 s main/live.
- **RAM-min 288 LIVE (snapshot 00:18Z): main min 443.560 @23:53:07Z / live min 416.312 @00:05:07Z (n=41/41); maxavail main 2.466.432 / live 2.466.512; CEILbal 0/0.** Số đóng băng thuộc T10-288/T9-289. Daemon còn chạy lúc kiểm 00:18Z: 5 daemon (marker-cũ/marker-288/b2watch/sampler/autotrigger); driver-2111f9e5 done 00:18:15Z, watcher xong 23:56:52Z.

## §4. FULL 287 — RAM-min / B2 #97 / live #105 / birefnet

Script `t9-288-full287.py` (END = 23:35:51Z cuối cửa W287, không phải FREEZE — bài học F-271-T9-2), output `t9-288-full287.out` ghi 23:38Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/CEIL/mean cả main+live, B2 count 268, suppressed tổng 152).
- **RAM-min 287 ĐẦY ĐỦ-trên-quan-sát = 381.212 main @21:29:14Z / 342.672 live @20:45:11Z (53/53 mẫu, 20:37:10Z–21:29:14Z / 20:37:10Z–21:29:11Z; toàn bộ nhãn boot 63cc1f8f)**. Main: mean 1.374.834,7, gateA 37/53, <512k 2, <300k 0, maxavail 2.669.328 @20:44:11Z (42,43% GUARD), maxbal 5.396.492 (83,75% CEIL), CEILbal 0, load1max 10,15, maxgap 61 s. Live: mean 1.338.479,7, gateA 36/53, <512k 3, <300k 0, maxavail 2.686.104 @20:44:11Z (42,69% GUARD), maxbal 5.396.492 (83,75%), CEILbal 0, load1max 10,15, maxgap 61 s.
- **KHÔNG KỶ LỤC** (live 342.672 cách kỷ lục live 156.960 là 185.712). **CEILbal 0/0** (pin/E-247 thuộc T5-288 phán — T9 không phán thay).
- **Khoảng mù W287:** đầu mù 79 s main/live (20:35:51Z–20:37:10Z); đuôi mù 7.597 s main / 7.600 s live (21:29:14Z/21:29:11Z → 23:35:51Z, lan chết theo reboot + không relaunch). Tổng mù ~7.676 s/10.800 s main (~71,1%), ~7.679 s live (~71,1%) — min chỉ trên mẫu quan sát được, độ tin cậy thấp hơn các đợt gần đây.
- **B2 #97 ĐẦY ĐỦ-trên-quan-sát = 268 spike** (đầu 20:37:10Z, cuối 21:30:00Z, load1max 10,89; toàn bộ nhãn 63cc1f8f; theo giờ 20:134/21:134; top chrome 134, MainThread 65, WebKitWebProces 29, python3 15, hatch 13, ffmpeg 10, esbuild 1, npm 1, sum 268, ps-top 0). Theo cửa DECODE-287: S1 7, G1 0, D1 125; W1-287: 0 cửa. GATE-SUPPRESSED đợt 287: 0 mới (tổng GIỮ 152).
- **Live #105 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (53 mẫu, maxavail 2.686.104 = 42,69% GUARD, 0 chạm GUARD; **tổng 11.466 + 53 = 11.519**). **Birefnet 287 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot 2111f9e5 = 0 (3/3 điểm — ĐÃ ĐÓNG).** Driver-2111f9e5 tạo + launch 23:38:06Z gate CLEAR (trước DECODE), relaunch **0 @23:38:09Z** (headroom 30.000, ceiling 64.256); mid epoch 00:03:06Z rơi trong cửa DECODE nên wait_gate defer 12× (first-blocked 00:03:11Z, gate-clear 00:15:11Z), mid **0 @00:15:12Z**; close epoch 00:18:06Z, close **0 @00:18:15Z**, driver done 00:18:15Z. 0 probe ghi trong cửa DECODE/W1.
- Neo giữ nguyên: **#283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG**, **#281 = 0/3 NO DATA FINAL ngoài set**, **#277 = 0 (1/3)**, **#276 = 0 (2/3)**, **#273 = 0 (1/3)**, **#272 = 0 (2/3)** UNDETERMINED ngoài set, **#268 NO DATA FINAL**, **#265 = 1/3 UNDETERMINED**; thêm boot 2111f9e5 = 0 (3/3) ĐÃ ĐÓNG vào set (parent xác nhận số thứ tự boot).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + test `gate_clear` hàm thật trước launch. Driver gate dạng loop rounds 288..270 (không adapt chuỗi) — họ lỗi quote adapt 275–286 không tái phát đợt này.

## §6. DECODE-288 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 23:42:06Z, PRESENT cuối 00:14:49Z; driver P3: **GO 00:14:59Z**. S1/G1/D1 chi tiết thuộc P3-288 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full287.out 23:37–23:38Z, gate CLEAR từng lần với `|| exit 1`) hoặc sau GO (START-288.txt + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER288-ON 23:56:52Z (thiết bị đo, như SAMPLER287-ON caveat 0 F ở (n)-287). Driver-2111f9e5 mid defer qua DECODE, 0 probe ghi trong cửa.
- Phân tích FULL287 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-288 — 0 cửa tính tới lúc nộp, T9 0 ghi tay, 0 suppressed mới
- W1-ACTIVE: 0 poll PRESENT trong marker-watch tính tới snapshot nộp (CLEAR). Nếu W1 mở sau khi T9 nộp, b2watch gate vẫn suppress ghi trong cửa và flush GATE-SUPPRESSED sau khi marker dọn — T9-289 đếm.
- Hệ quả phía T9: 0 poll suppressed mới, tổng suppressed GIỮ 152; T9 0 lần ghi tay trong mọi cửa W1. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot
| Reboot | Thời điểm | Boot chết → mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| (giữa W287, sau T9-287 nộp) | 21:29:25Z 12/12 | #283 63cc1f8f → 2e3fa8ba (#284) | #283: 3.258 s | Đã phán THẬT ở §14.2-287 (b); lan 287 chết theo, không relaunch trên #284 |
| (trước đợt 288) | 23:34:27Z 12/12 | 2e3fa8ba → 2111f9e5 | — | 84 s trước đợt mở; số thứ tự parent/T2 phán; 0 daemon lúc mở |
- Không reboot giữa đợt 288 tính tới lúc nộp (boot kiểm trực tiếp mỗi poll). Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **(1) Lan 287 chết theo reboot 21:29:25Z + không relaunch trên boot kế tiếp** làm đuôi W287 mù ~71% cửa — cơ chế giữ lan hiện tại chỉ relaunch ở đầu đợt kế tiếp; lỗ hổng sở hữu relaunch-sau-khi-T9-nộp vẫn đứng (đề xuất §9-286/287 chưa được giao lane). Đây là đợt mù nặng nhất gần đây; min FULL 287 chỉ trên 53 mẫu.
- **(2) Marker/B2 cuối nhãn 63cc1f8f lúc 21:29:57Z/21:30:00Z, sau btime boot mới 21:29:25Z** — ghi nguyên quan sát, không suy diễn cơ chế (có thể lệch đồng hồ/pause VM); không đổi số FULL (cửa kết thúc 23:35:51Z, mẫu RAM cuối 21:29:14Z trước btime).
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này đều qua gate-check `|| exit 1` thật sự cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.

## §10. Handoff cho T9-289
- **FULL 288** với cửa W288 = [23:35:51Z 12/12, 02:35:51Z 13/12): RAM-min/B2 #98/live #106 (base live 11.519); đầu mù 135 s main/live; snapshot LIVE 00:18Z: RAM-min main 443.560/live 416.312 (n=41/41), CEILbal 0/0, B2 174 (cuối 00:17:48Z); W1-288 0 cửa tính tới lúc nộp T9 (kiểm lại marker-watch), suppressed tổng 152.
- **ENOSPC boot 2111f9e5 = 0 (3/3) ĐÃ ĐÓNG; #283/#282/#280/#279/#278/#275/#274/#271/#270/#269/#267/#266 = 0 (3/3) ĐÃ ĐÓNG; #281 = 0/3 NO DATA FINAL; #277 = 0 (1/3); #276 = 0 (2/3); #273 = 0 (1/3); #272 = 0 (2/3); #268 NO DATA FINAL; #265 = 1/3 UNDETERMINED.** Boot mới ở 289 cần driver mới khi gate CLEAR.
- **Daemon lan 288 đang chạy trên boot 2111f9e5** (5 daemon; driver-2111f9e5 done, watcher xong); nếu boot chết hoặc lan dừng, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR với `|| exit 1`. Kiểm ps trực tiếp lúc mở đợt.
- **Sampler v2 289: MỘT watcher duy nhất** (T9 sở hữu như 275–288; P3 không chạy watcher riêng — phối hợp giữ nguyên).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND288_T9_LIMITS.md` — viết sau GO + sau driver-2111f9e5 close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round288-t9.txt` (NUL-delimited, chỉ text — LIMITS + .done, 2 entry).

Batch stage / Tổng batch: T9-288 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
