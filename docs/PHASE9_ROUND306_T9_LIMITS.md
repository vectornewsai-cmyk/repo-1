# PHASE9_ROUND306_T9_LIMITS.md — T9-306 (sampler / daemon / ENOSPC / FULL 305 / quota)

## §0. Verdict (parent phán FINAL ở §14.2-306)

- **FULL 305: RAM-min ĐẦY ĐỦ-trên-quan-sát = 365.760 main @06:11:38Z / 363.900 live @06:11:37Z (120/121 mẫu); B2 #115 = 673 spike; live #123 ĐẠT (maxavail 6.698.000 = 106,46% GUARD, 3 mẫu ≥ GUARD), tổng 13.155 + 121 = 13.276; birefnet 305 FIRE 1 lần 06:15:01Z consec=3 rc=-9 (tổng FIRE đề xuất 2 → 3); CEILbal 1/1 tại mẫu min.** Cửa W305 = [05:35:51Z, 08:35:51Z) 15/12. KHÔNG KỶ LỤC live (363.900 cách kỷ lục 156.960 là 206.940). Mù: đầu 254 s main/280 s live; đuôi main 3.275 s (07:41:16Z → 08:35:51Z)/live 3.235 s (07:41:56Z →) — lan 305 + lan-guard-305 chết theo reboot 07:41:17Z ac2d010b → 1ae901f7, không ai relaunch trên 1ae901f7, boot đó cũng chết trước 08:35:00Z.
- **W1-305 suppressed +0, tổng GIỮ 199 — đối chiếu khớp parent §14.2-305** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2 của W1-304; W1-305 0 cửa).
- **Sampler v2 306: CHẠY, chuỗi BẬT 39 → 40 đề xuất — MỘT watcher duy nhất (T9; kit P3-306 có bản sao script nhưng 0 process watcher P3).** Early-rate 8/19 = 42,1% (a 1/7 + long 7/12); cờ `SAMPLER306-ON` 09:31:00Z sau normal-a OK 09:30:59Z, trước pass b resume; watcher xong 09:31:00Z.
- **Daemon lan 306 relaunch trên boot sống 5f6c474f (uptime -s 08:35:00Z, KHÔNG phải 1ae901f7 như bàn giao cũ) lúc 08:41:27Z gate CLEAR + lan-guard-306; reboot giữa đợt 09:34:43Z → 86e9300e, lan relaunch append-only 09:37:42Z + lan-guard restart 09:37:45Z, ĐANG CHẠY lúc nộp.** 0 daemon T9 lúc đợt mở.
- **ENOSPC: boot 5f6c474f = 0 tại 1 điểm duy nhất (relaunch 08:41:30Z; mid/close bị DECODE defer rồi reboot giết driver — không đủ 3 điểm); boot 86e9300e relaunch 0 @11:05:35Z, driver đang chạy (mid/close sau nộp); boot ac2d010b = 0 (3/3) ĐÃ ĐÓNG (T9-305).**
- **Gate b2watch 306: kiểm trực tiếp `round306-t4/W1-ACTIVE` + `round305-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 trên cả hai boot (08:41:27Z load1 6,93 boot 5f6c474f; 09:37:42Z load1 9,45 boot 86e9300e, liên tục) — F-299-T9-1 không tái phát.** W1-306 chưa quan sát cửa nào tính tới nộp (0 poll W1-ACTIVE), suppressed +0 (tổng GIỮ 199).
- **Quota workspace: EDQUOT TÁI PHÁT đầu đợt 306 (~08:42Z, ghi mới không landing dù df 48G trống) — T9 xóa 20 thư mục profile P3 đợt đã đóng (264–284, ~8,3 GB) lúc 08:44:19Z gate CLEAR, ghi landing trở lại ngay; còn 18 thư mục.** df sau xóa 55G trống (64%).
- **DECODE-306: T9 0 file ghi tay trong cửa** (kit + FULL305 tạo 08:41Z–08:44Z gate CLEAR trước marker PRESENT đầu poll 08:48:28Z; trong cửa chỉ daemon-append + cờ SAMPLER306-ON + relaunch append-only sau reboot 09:37:42Z 0 file mới; GO 10:56:50Z).
- **F tự báo: không F mới đợt 306.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh; bash -n + py_compile trước launch. Daemon-append tự khai: ram-sampler/b2-spikes/marker-watch/early-rate log + cờ SAMPLER306-ON trong cửa (caveat 0 F đứng).
- **BẢN NỘP SAU GO (10:56:50Z), SAU FREEZE (10:35Z — DECODE resume b/c/d sau reboot + b att2 là nguyên nhân), TRƯỚC hạn cứng (11:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 39 → 40 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-306** (launch 08:41:27Z cùng lan 306 trên boot 5f6c474f, pid 3330; script `round306-t9/early-rate-watcher306.sh`, log kit T9, cờ ở `round306-p3/`). Kiểm trực tiếp: chỉ 1 process early-rate-watcher (T9), kit P3 có bản sao script nhưng không chạy. Watcher xong 09:31:00Z (trước reboot 09:34:43Z).
- **Early-rate 8/19 = 42,1% > 15% → CHẠY.** normal-a OK 09:30:59Z att1 (long OK att2 09:00:53Z); a 1/7, long 7/12 flush ≥ 6 s → 8/19 = 42,1% (neo 305: 13/17 = 76,5%). Cờ `SAMPLER306-ON` 09:31:00Z, 0 B; watcher kiểm W1 trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK att2 09:00:53Z, a OK 09:30:59Z, reboot 09:34:43Z, resume b OK att2 10:26:24Z, c OK 10:42:38Z, d OK + GO 10:56:50Z. Số conc thuộc P3-306 phán.
- **DECODE-306:** marker-watch T9 PRESENT đầu poll 08:48:28Z (driver-306 đặt marker 08:53:22Z theo log P3), GO 10:56:50Z. S1/G1/D chi tiết thuộc P3-306 phán.
- **Chuỗi BẬT:** 305 là 39 → 306 là **40 đề xuất**. Postfix thuộc P2-306, (A) thuộc P3-306.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-306 suppressed +0

- Gate trên lan 306 (`round306-t9/b2watch-gated-306.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round306..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 306 chèn `round306-t4/W1-ACTIVE` giữ nguyên `round305-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** load1 launch 6,93 và b2watch ghi spike 08:41:27Z 6,93 / 08:41:32Z 6,94 / 08:41:37Z 7,18 (boot 5f6c474f); sau reboot relaunch ghi 09:37:42Z 9,45 / 09:37:47Z 9,41 / 09:37:52Z 8,98 (boot 86e9300e) — ghi liên tục khi load1 ≥ 3 trên cả hai boot.
- **W1-306: chưa quan sát cửa nào tính tới nộp** (0 poll W1-ACTIVE trong marker-watch-306); suppressed **+0, tổng GIỮ 199**. Nếu W1 mở sau nộp, suppressed thuộc T9-307 đếm.
- **B2 306 LIVE (snapshot 11:05:28Z): 544 spike** từ 08:35:51Z. Số ĐẦY ĐỦ thuộc T9-307.

## §3. Daemon — lan 305 dừng 07:41Z, đuôi W305 mù; lan 306 hai boot + lan-guard + quota EDQUOT

### §3a. Lan 305 dừng, guard 0 RELAUNCH
- Mẫu cuối main 07:41:16Z / live 07:41:56Z / spike cuối trong W305 07:41:58Z / marker-watch-305 cuối 07:41:53Z (toàn bộ nhãn boot ac2d010b). **Lan-guard-305 0 RELAUNCH** (`round305-t9/lan-guard.log` chỉ 1 dòng start 05:40:08Z) — guard chết theo reboot 07:41:17Z; 0 daemon T9 trên boot 1ae901f7 và lúc đợt 306 mở (boot đã đổi sang 5f6c474f uptime -s 08:35:00Z). Đuôi W305 sau ~07:41Z không mẫu/spike.
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–305 (chín đợt liên tiếp); đợt 306 guard cũng 0 RELAUNCH tính tới nộp (2 dòng start hai boot) và không cứu được lan khi reboot — T9 relaunch tay append-only 09:37:42Z.

### §3b. Lan 306 trên hai boot, quota EDQUOT tái phát + xóa profile
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 306 | 5f6c474f (uptime -s 08:35:00Z) | 08:41:27Z gate CLEAR | main avail 5.239.156 / bal 1.048.576 / load1 6,93 |
| 306 resume | 86e9300e (uptime -s 09:34:43Z) | 09:37:42Z append-only (marker DECODE PRESENT, 0 file mới) | main avail 1.227.940 / bal 5.424.220 / load1 9,45 |

- Pids launch đầu (ps-xác-minh): marker306 3326 / marker-cũ 3327 / b2watch 3328 / autotrigger 3329 / watcher 3330 (xong 09:31:00Z) / driver-5f6c474f 3331 (chết theo reboot) / sampler 3334 / lan-guard 3423. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota EDQUOT tái phát:** ~08:42Z ghi file mới trong workspace không landing (`Disk quota exceeded`) dù df 48G trống (69%) và 38 thư mục `tmp-round*-p3-profiles` tích lũy (~416 MB/đợt, tmp-round305 473M) — đúng rủi ro T9-305 cảnh báo, df không phản ánh quota. **T9 xóa 20 thư mục profile đợt đã đóng 264,265,266,268–284 lúc 08:44:19Z gate CLEAR `|| exit 1`** (tiền lệ 256/258/303), ghi landing trở lại ngay (FULL305.out ghi được 08:44Z), còn **18 thư mục** (285–299, 303–305), df 55G trống (64%) lúc nộp. Daemon-append vào file cũ vẫn landing trong lúc EDQUOT (sampler 08:42:27Z/08:43:27Z có mẫu), chỉ ghi mới bị chặn.
- **Cơ chế giữ lan sau nộp: `round306-t9/lan-guard-306.sh` (setsid/nohup, restart trên boot 86e9300e 09:37:45Z) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH chín đợt 297–305, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.** Nếu boot 86e9300e chết/lan dừng/EDQUOT tái phát trước đợt 307, đuôi W306 mù như W297–W305.
- Khe mù W306: đầu 08:35:51Z–08:41:27Z = 336 s main/live; giữa đợt reboot 09:34:32Z (mẫu main cuối boot cũ) → 09:37:42Z.
- **RAM-min 306 LIVE (snapshot 11:05:09Z): main min 649.188 @10:12:38Z (n=139) / live min 633.672 @10:12:35Z (n=139); CEILbal 0/0.** Số đóng băng thuộc T10-306/T9-307. Daemon còn chạy lúc nộp: 5 daemon + lan-guard + driver-86e9300e; watcher xong.

## §4. FULL 305 — RAM-min / B2 #115 / live #123 / birefnet FIRE

Script `t9-306-full305.py` (END = 08:35:51Z cuối cửa W305, không phải FREEZE — bài học F-271-T9-2), output `t9-306-full305.out` ghi 08:44Z gate CLEAR trước marker PRESENT đầu poll 08:48:28Z; xcheck awk độc lập khớp từng số (n/min/max/CEILbal/mean main+live, B2 673, suppressed tổng 199).
- **RAM-min 305 ĐẦY ĐỦ-trên-quan-sát = 365.760 main @06:11:38Z / 363.900 live @06:11:37Z (120/121 mẫu, 05:40:05Z–07:41:16Z / 05:40:31Z–07:41:56Z; một boot ac2d010b)**. Main: mean 2.701.645,4, gateA 109/120, <512k 5 (bands [4,1]), <300k 0, maxavail 6.698.000 @06:14:01Z (106,46% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 1**, load1max 15,15, maxgap 89 s. Live: mean 2.691.059,9, gateA 109/121, <512k 4 (bands [4]), <300k 0, maxavail 6.698.000, **CEILbal 1**, load1max 15,15, maxgap 84 s. Bal tại min: 6.443.824 = CEIL cả hai phía. Pin/E-247 thuộc T5-306 phán.
- **KHÔNG KỶ LỤC** (live 363.900 cách kỷ lục live 156.960 là 206.940). Snapshot LIVE T9-305 lúc nộp (main 365.760/live 363.900, CEILbal 1/1) GIỮ NGUYÊN trong FULL.
- **Khoảng mù W305:** đầu 254 s main/280 s live; đuôi 3.275 s main/3.235 s live (lan + guard chết theo reboot 07:41:17Z, 0 lan trên 1ae901f7). Min chỉ trên mẫu quan sát được.
- **B2 #115 = 673 spike** (first 05:40:05Z, last 07:41:58Z, load1max 16,15; by boot ac2d010b: 673; by hour 05h 129/06h 182/07h 362; top comm chrome 228/hatch 140/MainThread 123/WebKitWebProces 105/python3 25/ffmpeg 23/python 16/find 5/privsep-test-fu 4/stat 2/awk 1/ffprobe 1; ps-still-top 0). Theo cửa DECODE-305 (S1 [05:44:29Z,05:47:23Z] G1 [05:47:23Z,05:48:26Z] D [05:48:26Z,07:04:34Z]): S1 21, G1 9, D 278 spike. W1-305 0 cửa: 0 spike ghi trong cửa, GATE-SUPPRESSED +0 (tổng 199).
- **Live #123 ĐẦY ĐỦ-trên-quan-sát = ĐẠT** (121 mẫu, maxavail 6.698.000 = 106,46% GUARD, 3 mẫu ≥ GUARD; **tổng 13.155 + 121 = 13.276**). **Birefnet 305 FIRE 1 lần**: consec≥1: 3 dòng, max-consec 3; FIRE 06:15:01Z avail 6.295.940 consec=3, FIRE-RESULT 06:20:17Z rc=-9, flag `birefnet-fired-ac2d010b.flag`; **tổng FIRE đề xuất 2 → 3** (parent phán).

## §5. ENOSPC / driver
- **ENOSPC boot 5f6c474f = 0 tại 1 điểm** (relaunch 0 @08:41:30Z, headroom 30.000/64.256; mid/close defer vì DECODE rồi reboot 09:34:43Z giết driver — không đủ 3 điểm, T9 không phán ĐÓNG).
- **ENOSPC boot 86e9300e đang đo**: driver tạo + launch 11:05:17Z gate CLEAR sau GO, relaunch **0 @11:05:35Z** (headroom 30.000/64.256), mid/close chạy sau nộp (driver + lan-guard giữ).
- **ENOSPC neo cũ:** ac2d010b = 0 (3/3) ĐÃ ĐÓNG (T9-305); set cũ giữ nguyên. EDQUOT 306 không gộp chuỗi ENOSPC (tiền lệ 256/257/303).
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 306..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-306 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 08:48:28Z, **GO 10:56:50Z** (long att2/a att1 trên 5f6c474f, resume b att2/c/d trên 86e9300e, driver-306 log P3). S1/G1/D chi tiết thuộc P3-306 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + FULL305 08:41Z–08:44Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (driver-86e9300e + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F), cờ SAMPLER306-ON 09:31:00Z (thiết bị đo), relaunch lan append-only 09:37:42Z sau reboot (0 file mới, daemon-append). Xóa profile quota 08:44:19Z trước marker. Driver-5f6c474f probe mid/close tự defer, không ghi trong cửa.
- Phân tích FULL305 chạy xong trước cửa; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-306 — chưa quan sát cửa tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-306 tính tới nộp. T9 không ghi tay trong cửa nào.
- b2watch sống hai boot + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| ac2d010b | uptime -s 05:27:46Z 15/12 (T9-305); log nhãn boot này tới 07:41:58Z | Lan 305 + guard chết theo reboot 07:41:17Z; ENOSPC 0 (3/3) đã đóng |
| 1ae901f7 | từ 07:41:17Z (aggregate 305); chết trước 08:35:00Z | 0 lan T9 trên boot này; đuôi W305 mù |
| 5f6c474f | uptime -s 08:35:00Z 15/12, boot_id 5f6c474f-f653-4572-99e8-cb144952544f lúc đợt 306 mở | Lan 306 relaunch 08:41:27Z; ENOSPC 0 tại 1 điểm; chết 09:34:43Z giữa DECODE |
| 86e9300e | uptime -s 09:34:43Z 15/12, boot_id 86e9300e-f19e-49e9-8e88-bf482dca3e82 | Lan resume append-only 09:37:42Z; driver ENOSPC launch 11:05:17Z sau GO |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 306.** F-299-T9-1 không tái phát: b2watch-306 kiểm `round306-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 hai boot (§2).
- **EDQUOT tái phát đầu đợt 306** dù T9-305 đã cảnh báo 38 thư mục profile — xóa 20 thư mục đợt đã đóng giải phóng ~8,3 GB, còn 18; nếu profile tích lại ~38 sẽ tái phát, T9-307 cân nhắc dọn tiếp profile đợt đã đóng trước khi ghi mới bị chặn.
- **Đuôi W305 mù 3.275 s main** (lan + guard chết theo reboot, 0 lan trên boot trung gian) — lan-guard 0 RELAUNCH chín đợt 297–305; snapshot LIVE lúc nộp 305 giữ nguyên trong FULL.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file qua gate-check `|| exit 1` thật cùng lệnh; 0 file T9 ghi tay trong DECODE/W1; relaunch sau reboot append-only 0 file mới tự khai §6.
- **Birefnet FIRE 305 rc=-9** ghi trung thực §4 — verdict thuộc parent/T10. **CEILbal 305 1/1 tại mẫu min** giữ nguyên trong FULL.

## §10. Handoff cho T9-307
- **FULL 306** cửa W306 = [08:35:51Z, 11:35:51Z) 15/12: RAM-min/B2 #116/live #124 (base live 13.276); đầu mù 336 s; snapshot LIVE 11:05:09Z: RAM-min main 649.188 @10:12:38Z (n=139)/live 633.672 @10:12:35Z (n=139), CEILbal 0/0, B2 544 @11:05:28Z; W1-306 suppressed +0 tổng 199 tính tới nộp, chưa quan sát cửa W1. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–305 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và ghi workspace còn landing không (18 thư mục profile còn lại).
- **ENOSPC: 5f6c474f = 0 tại 1 điểm (không đủ 3); 86e9300e driver đang chạy từ 11:05:17Z (relaunch 0 @11:05:35Z, mid/close sau nộp — kiểm `driver-86e9300e.out`); ac2d010b = 0 (3/3) đã đóng.** Boot mới ở 307 cần driver mới khi gate CLEAR.
- **Daemon lan 306 + lan-guard đang chạy trên boot 86e9300e** (5 daemon + guard + driver; watcher xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 307: MỘT watcher duy nhất** (T9 sở hữu như 275–306; P3 không chạy watcher riêng).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND306_T9_LIMITS.md` — viết sau GO, gate CLEAR, sau FREEZE trước hạn cứng (DECODE resume sau reboot).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round306-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-306 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
