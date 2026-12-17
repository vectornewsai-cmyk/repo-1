# PHASE9_ROUND305_T9_LIMITS.md — T9-305 (sampler / daemon / ENOSPC / FULL 304 / quota / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-305)

- **FULL 304: RAM-min ĐẦY ĐỦ-trên-quan-sát = 375.580 main / 448.904 live (104/105 mẫu); B2 #114 = 386 spike; live #122 KHÔNG ĐẠT, tổng 13.155; birefnet 304 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2; CEILbal 0/0.** Cửa W304 = [02:35:51Z, 05:35:51Z) 15/12. KHÔNG KỶ LỤC live (448.904 cách kỷ lục live 156.960 là 291.944). **Mù: đầu 115 s main/live + đuôi main 4.498 s/live 4.443 s** — lan 304 mẫu cuối main 04:20:53Z/live 04:21:48Z, marker-304 cuối 04:21:38Z, marker-cũ cuối 04:21:52Z, spike cuối trong cửa 03:45:13Z; sau đó lan + lan-guard-304 dừng hẳn (guard log chỉ 1 dòng start 02:37:49Z, 0 RELAUNCH), boot sống lúc đợt 305 mở là ac2d010b (uptime -s 05:27:46Z, khác 9657dc45) và 0 daemon T9 lúc mở — đuôi W304 từ ~04:21:52Z tới 05:35:51Z không mẫu/spike nào.
- **W1-304 suppressed +2, tổng 197 → 199 — đối chiếu khớp T4-304/parent §14.2-304** (1 dòng GATE-SUPPRESSED mới first 03:53:58Z last 03:54:00Z count=2 trong cửa a2; tổng toàn log 199; W1 a1/a2/a3 0 spike ghi trong cửa).
- **Sampler v2 305: CHẠY, chuỗi BẬT 38 → 39 đề xuất — MỘT watcher duy nhất (T9 sở hữu; kit P3-305 có bản sao script nhưng 0 process watcher P3).** Early-rate 13/17 = 76,5% (a 5/6 + long 8/11); cờ `SAMPLER305-ON` tạo 06:29:08Z sau normal-a OK 06:29:07Z; watcher xong 06:29:08Z.
- **Daemon lan 305 relaunch trên boot sống ac2d010b lúc 05:40:05Z gate CLEAR + lan-guard-305 giữ 5 daemon dài hạn sau nộp; ĐANG CHẠY lúc nộp.** 0 daemon T9 lúc đợt mở. Mẫu đầu 05:40:05Z main avail 5.408.888 / bal 917.504 / load1 12,34.
- **ENOSPC: boot ac2d010b = 0 (3/3) ĐÃ ĐÓNG (relaunch 0 @05:40:08Z, mid 0 @07:05:22Z deferred 60x vì DECODE, close 0 @07:05:49Z, driver done @07:05:50Z, headroom 30.000/64.256 cả ba); boot 9657dc45 = 0 (3/3) ĐÃ ĐÓNG (T9-304).**
- **Gate b2watch 305: kiểm trực tiếp `round305-t4/W1-ACTIVE` + `round304-t4/W1-ACTIVE`, không còn đường thư mục trần (assert regex, grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 (05:40:05Z load1=12,34; 05:40:10Z 12,95; 05:40:15Z 13,28 — boot=ac2d010b, và liên tục sau đó) — bài học F-299-T9-1 đã kiểm, không tái phát.** W1-305 chưa quan sát cửa nào tính tới nộp (0 poll W1-ACTIVE), suppressed +0 tính tới nộp (tổng GIỮ 199).
- **Quota workspace: ghi landing suốt đợt 305, không EDQUOT tái phát tính tới nộp; KHÔNG xóa profile nào đợt này.** df 48G trống (69%); thư mục `tmp-round*-p3-profiles` 37 lúc mở → 38 lúc nộp (~416 MB mỗi đợt cũ, tmp-round304 416M, tmp-round303 còn 100M) — quota chưa nguy cấp nên không dọn theo đúng brief; rủi ro EDQUOT vẫn còn nếu profile tích thêm.
- **DECODE-305: T9 0 file ghi tay trong cửa** (kit + FULL304 tạo 05:40Z–05:41Z gate CLEAR trước marker PRESENT đầu poll 05:44:45Z; trong cửa chỉ daemon-append + cờ SAMPLER305-ON thiết bị đo + early-rate log watcher; GO 07:04:34Z).
- **F tự báo: không F mới đợt 305.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (07:04:34Z) + sau driver ac2d010b close (07:05:50Z), TRƯỚC FREEZE (07:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 38 → 39 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-305** (launch 05:40:05Z cùng lan 305 trên boot ac2d010b, pid 4838; script `round305-t9/early-rate-watcher305.sh`, log ở kit T9, cờ ở `round305-p3/`). Kiểm trực tiếp: chỉ 1 process early-rate-watcher (T9), kit P3 có bản sao `early-rate-watcher305.sh`/`early-rate305.py` nhưng không chạy — một log watcher, một lần tạo cờ. Watcher xong 06:29:08Z.
- **Early-rate 13/17 = 76,5% > 15% → CHẠY.** normal-a OK 06:29:07Z (driver-305.log, att1; long OK 05:54:07Z, a chậm bất thường ~35 phút); watcher chạy `early-rate305.py`: files 2 (long + a, trừ smoke), a 5/6, long 8/11 flush ≥ 6 s → 13/17 = 76,5% (neo 304: 12/20 = 60,0%). Cờ `SAMPLER305-ON` mtime 06:29:08Z, 0 B; watcher kiểm W1 trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: long OK 05:54:07Z, a OK 06:29:07Z, b OK 06:41:51Z, c OK 06:54:29Z, d OK + GO 07:04:34Z, att1 một boot ac2d010b. Số conc thuộc P3-305 phán.
- **DECODE-305:** marker-watch T9 PRESENT đầu poll 05:44:45Z, PRESENT cuối 07:04:17Z, GO 07:04:34Z (driver-305 log P3). S1/G1/D chi tiết thuộc P3-305 phán.
- **Chuỗi BẬT:** 304 là 38 → 305 là **39 đề xuất**. Postfix thuộc P2-305, (A) thuộc P3-305.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-305 suppressed +0

- Gate trên lan 305 (`round305-t9/b2watch-gated-305.sh`, marker W1-ACTIVE tại repo-1 + hidden_files + /tmp + round305..270-t4; khi PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 305 chèn `round305-t4/W1-ACTIVE` giữ nguyên `round304-t4/W1-ACTIVE`; assert regex không còn đường `roundNNN-t4"` trần (bug F-299-T9-1) trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp (bài học F-299-T9-1):** load1 lúc launch 12,34 và b2watch ghi spike 05:40:05Z 12,34 / 05:40:10Z 12,95 / 05:40:15Z 13,28 (boot=ac2d010b) — ghi liên tục khi load1 ≥ 3.
- **W1-305: chưa quan sát cửa nào tính tới nộp** (0 poll W1-ACTIVE trong marker-watch-305 tới ~07:08Z); suppressed **+0 tính tới nộp, tổng GIỮ 199** (0 dòng GATE-SUPPRESSED mới; dòng cuối vẫn 15/12 03:53:58Z count=2 của W1-304). Cửa W1 chi tiết thuộc T4-305 phán; nếu W1 mở sau nộp, suppressed thuộc T9-306 đếm.
- **B2 305 LIVE (snapshot 07:08:55Z): 372 spike** từ 05:35:51Z. Số ĐẦY ĐỦ thuộc T9-306.

## §3. Daemon — lan 304 dừng sau 04:21:52Z, đuôi W304 mù; lan 305 + lan-guard + quota

### §3a. Lan 304 dừng, guard 0 RELAUNCH
- Mẫu cuối main 04:20:53Z / live 04:21:48Z / spike cuối trong W304 03:45:13Z / marker-watch-304 cuối 04:21:38Z / marker-cũ cuối 04:21:52Z (toàn bộ nhãn boot 9657dc45). **Lan-guard-304 0 RELAUNCH** (`round304-t9/lan-guard.log` chỉ 1 dòng start 02:37:49Z) — guard dừng cùng lan; hệ quả toàn bộ W304 sau ~04:21:52Z không mẫu/spike. 0 daemon T9 lúc đợt 305 mở.
- Kiểm lan-guard theo lệnh parent §14.2(q)-304 ("đừng tin guard"): guard 0 RELAUNCH cả 297–304 (tám đợt liên tiếp) qua ba kiểu hỏng (lan dừng trên boot sống, guard chết theo reboot, EDQUOT ghi không landing) — cơ chế hiện tại không cứu được đuôi cửa trong cả ba kiểu.
- Boot sống lúc mở đợt 305: `uptime -s` 05:27:46Z 15/12, boot_id `ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7` (kiểm trực tiếp). Boot 9657dc45 đã chết; mốc chết chính xác + số thứ tự thuộc parent/T2 phán, T9 chỉ báo cáo boot sống + thời điểm lan dừng ghi quan sát trực tiếp.

### §3b. Lan 305 trên boot ac2d010b, lan-guard giữ lan sau nộp, quota
| Lan | Boot | Relaunch | Pids ps-xác-minh (marker-305/marker-cũ/b2watch/autotrigger/watcher/driver/sampler/lan-guard) | Mẫu đầu |
|---|---|---|---|---|
| 305 | ac2d010b (uptime -s 05:27:46Z) | 05:40:05Z | 4834 / 4835 / 4836 / 4837 / 4838 (watcher, xong 06:29:08Z) / 4839 (driver, xong 07:05:50Z) / 4843 / 4946 | 05:40:05Z: main avail 5.408.888 / bal 917.504 / load1 12,34 |

- Gate-check trước relaunch: CLEAR `|| exit 1` mọi đường marker (kit tạo 05:40Z, launch 05:40:05Z, FULL304 chạy xong trước marker PRESENT đầu poll 05:44:45Z). Launch setsid/nohup redirect → /dev/null, 0 file nohup.out mới. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `round265-t9/autotrigger-live/round265-t9`). Mọi log append vào log dùng chung (ram-sampler/b2-spikes/marker-watch cũ).
- **Quota:** ghi workspace landing từ kit 05:40Z tới nộp (daemon-append + ghi tay đều landing, không EDQUOT); df 48G trống (69%) suốt đợt. Thư mục `tmp-round*-p3-profiles` 37 lúc mở → **38 lúc nộp** (tmp-round304 416M, tmp-round303 còn 100M) — **không xóa profile nào đợt 305** vì quota chưa nguy cấp và ghi vẫn landing (brief: chỉ xóa khi nguy cấp). Rủi ro: EDQUOT 303 xảy ra khi df còn 48G nên df không phải chỉ báo quota; nếu ghi ngừng landing ở đợt sau, giải phóng profile đợt đã đóng theo tiền lệ 256/258/303.
- **Cơ chế giữ lan sau nộp: `round305-t9/lan-guard-305.sh` (pid 4946 trên boot ac2d010b, setsid/nohup tách session) — mỗi 30 s kiểm 5 daemon dài hạn (marker-305/marker-cũ/b2watch/sampler/autotrigger) bằng `pgrep -f` đường dẫn script; thiếu process nào thì relaunch setsid/nohup APPEND-ONLY vào log dùng chung (0 file mới), ghi dòng RELAUNCH vào `lan-guard.log`.** Không guard watcher/driver (hữu hạn). 0 RELAUNCH tính tới nộp (log chỉ dòng start 05:40:08Z). **Giới hạn thật: lan-guard 0 RELAUNCH cả tám đợt 297–304 và không phát hiện được EDQUOT (process sống, ghi không landing) — cơ chế này KHÔNG đảm bảo đuôi cửa được quan sát.** Nếu boot ac2d010b chết, lan dừng, hoặc EDQUOT tái phát trước đợt 306 mở, đuôi W305 mù như W297–W304.
- Khe mù W305: đầu 05:35:51Z–05:40:05Z = 254 s main, 05:35:51Z–05:40:31Z = 280 s live.
- **RAM-min 305 LIVE (snapshot 07:09:13Z): main min 365.760 @06:11:38Z (n=88) / live min 363.900 @06:11:37Z (n=88); CEILbal 1/1 (bal chạm CEIL 6.443.824 tại đúng mẫu min cả hai phía).** Số đóng băng thuộc T10-305/T9-306. Daemon còn chạy lúc kiểm cuối: 5 daemon + lan-guard; watcher + driver xong.

## §4. FULL 304 — RAM-min / B2 #114 / live #122 / birefnet

Script `t9-305-full304.py` (END = 05:35:51Z cuối cửa W304, không phải FREEZE — bài học F-271-T9-2), output `t9-305-full304.out` ghi trước marker PRESENT đầu poll 05:44:45Z gate CLEAR; xcheck awk độc lập khớp từng số (n/min/maxavail/maxbal/mean/gateA/CEILbal main+live, B2 386, suppressed tổng 199).
- **RAM-min 304 ĐẦY ĐỦ-trên-quan-sát = 375.580 main @02:47:46Z / 448.904 live @02:47:46Z (104/105 mẫu, 02:37:46Z–04:20:53Z / 02:37:46Z–04:21:48Z; một boot 9657dc45)**. Main: mean 1.440.440,4, gateA 75/104, <512k 2 (bands [1,1]), <300k 0, maxavail 2.918.304 @03:48:52Z (46,39% GUARD), maxbal 6.207.820 (96,34% CEIL), **CEILbal 0**, load1max 12,78, maxgap 61 s. Live: mean 1.403.094,5, gateA 72/105, <512k 4 (bands [1,1,2]), <300k 0, maxavail 2.704.800 @04:02:47Z (42,99% GUARD), maxbal 6.297.804 (97,73%), **CEILbal 0**, load1max 12,78, maxgap 61 s. Bal tại min: main/live 4.636.436 (71,95% CEIL). Pin/E-247 thuộc T5-305 phán.
- **KHÔNG KỶ LỤC** (live 448.904 cách kỷ lục live 156.960 là 291.944). Snapshot LIVE T9-304 lúc nộp (main 375.580/live 448.904, CEILbal 0/0 @03:18:37Z) GIỮ NGUYÊN trong FULL — min không sâu thêm sau nộp, CEILbal không lên, dù lan sống tới 04:21Z.
- **Khoảng mù W304:** đầu mù 115 s main/live (02:35:51Z–02:37:46Z); đuôi mù 4.498 s main / 4.443 s live (04:20:53Z/04:21:48Z → 05:35:51Z, lan + guard dừng sau 04:21:52Z, boot ac2d010b trong cửa không có lan). Min chỉ trên mẫu quan sát được.
- **B2 #114 = 386 spike** (first 02:37:46Z, last 03:45:13Z, load1max 14,63; by boot 9657dc45: 386; by hour 02h 117/03h 269; top comm chrome 217/WebKitWebProces 57/MainThread 54/ffmpeg 23/hatch-execd 12/apt-get 11/hatch 5/python3 4/find 2/privsep-test-fu 1; ps-still-top 0). Theo cửa DECODE-304 (P3-304/T4-304: S1 [02:41:02Z,02:43:11Z] G1 [02:43:11Z,02:44:15Z] D [02:44:15Z,03:13:11Z]): S1 12, G1 7, D 121 spike. W1-304 a1/a2/a3: 0 spike ghi trong cửa; GATE-SUPPRESSED +2 (tổng 199, khớp T4-304).
- **Live #122 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT** (105 mẫu, maxavail 2.704.800 = 42,99% GUARD, 0 chạm GUARD; **tổng 13.050 + 105 = 13.155**). **Birefnet 304 ĐẦY ĐỦ 0 WOULD-FIRE** (consec≥1: 0, max-consec 0); **tổng FIRE GIỮ 2.**

## §5. ENOSPC / driver
- **ENOSPC boot ac2d010b = 0 (3/3) ĐÃ ĐÓNG.** Driver tạo + launch 05:40:05Z gate CLEAR, relaunch **0 @05:40:08Z**, mid **0 @07:05:22Z** (DEFERRED 60x, first-blocked 06:05:09Z bởi DECODE-MEASURING, gate-clear 07:05:16Z), close **0 @07:05:49Z**, driver done @07:05:50Z (headroom 30.000/64.256 cả ba).
- **ENOSPC neo cũ:** boot 9657dc45 = 0 (3/3) ĐÃ ĐÓNG (T9-304: relaunch 0 @02:37:50Z, mid 0 @03:13:53Z, close 0 @03:18:00Z); set cũ giữ nguyên, cộng ac2d010b mới đóng. EDQUOT 303 không gộp chuỗi ENOSPC (tiền lệ 256/257).
- Driver script chmod +x ngay khi tạo (bài học F-273-T9-1); bash -n + py_compile trước launch. Driver gate loop rounds 305..270 + mọi đường -ACTIVE/-MEASURING (không adapt chuỗi).

## §6. DECODE-305 — T9 0 file ghi tay trong cửa
- Cửa theo marker-watch T9: PRESENT đầu poll 05:44:45Z, PRESENT cuối 07:04:17Z, **GO 07:04:34Z** (long/a/b/c/d att1 một boot ac2d010b, driver-305 log P3). S1/G1/D chi tiết thuộc P3-305 phán.
- **Mọi file T9 tạo/sửa đều trước marker (kit + script + full304.out 05:40Z–05:41Z, gate CLEAR từng lần `|| exit 1` mọi đường marker) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F đứng), cờ SAMPLER305-ON 06:29:08Z (thiết bị đo, caveat 0 F như SAMPLER304-ON). Driver probe mid tự defer qua wait_gate tới sau GO, close sau GO, 0 probe ghi trong cửa.
- Phân tích FULL304 chạy xong trước cửa; không job phân tích nào ghi file trong cửa (bài học F-274-T9-1 không tái phát).

## §7. W1-305 — chưa quan sát cửa tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-305 tính tới ~07:08Z. T9 không ghi tay lần nào trong cửa nào (kit/FULL trước DECODE, LIMITS này viết gate CLEAR `|| exit 1` sau GO).
- Hệ quả phía T9: b2watch sống + lan-guard giữ, suppressed **+0 tính tới nộp, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 9657dc45 | uptime -s 00:12:28Z 15/12 (T9-304); log nhãn boot này tới 04:21:52Z 15/12 | Lan 304 + guard dừng sau 04:21:52Z; ENOSPC 0 (3/3) đã đóng |
| ac2d010b | uptime -s 05:27:46Z 15/12, boot_id ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7 lúc đợt 305 mở | Lan 305 relaunch 05:40:05Z trên boot này; số thứ tự parent/T2 phán |
- Không đổi boot nào khác tính tới lúc nộp (boot kiểm trực tiếp mỗi lần kiểm). Nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 305.** F-299-T9-1 không tái phát: b2watch-305 kiểm đường `round305-t4/W1-ACTIVE` + assert không đường thư mục trần + kiểm spike ghi liên tục khi load1 ≥ 3 (§2).
- **Đuôi W304 mù 4.498 s main** (lan + guard dừng sau 04:21:52Z) — lan-guard 0 RELAUNCH tám đợt liên tiếp 297–304 với ba kiểu hỏng khác nhau; snapshot LIVE lúc nộp 304 giữ nguyên trong FULL lần này.
- **Quota:** không EDQUOT đợt 305, không xóa profile; 38 thư mục profile P3 tích lũy là rủi ro đứng — df không phản ánh quota (EDQUOT 303 khi df còn 48G).
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file đợt này qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh ghi; 0 file T9 ghi tay trong DECODE/W1.
- **CEILbal 305 LIVE 1/1 tại mẫu min 06:11:37–38Z** — ghi trung thực, không phải lỗi đo phía T9; verdict thuộc parent/T10.

## §10. Handoff cho T9-306
- **FULL 305** với cửa W305 = [05:35:51Z, 08:35:51Z) 15/12: RAM-min/B2 #115/live #123 (base live 13.155); đầu mù 254 s main/280 s live; snapshot LIVE 07:09:13Z: RAM-min main 365.760 @06:11:38Z (n=88)/live 363.900 @06:11:37Z (n=88), CEILbal 1/1, B2 372 @07:08:55Z; W1-305 suppressed +0 tổng 199 tính tới nộp, chưa quan sát cửa W1. Kiểm `lan-guard.log` xem có RELAUNCH nào sau nộp không — guard 0 RELAUNCH cả 297–304 và mù EDQUOT, đừng tin guard. Kiểm b2watch còn ghi spike khi load1 ≥ 3 (bài học F-299-T9-1) và kiểm ghi workspace còn landing không (EDQUOT có thể tái phát — 38 thư mục profile P3 tích lũy, cân nhắc dọn profile đợt đã đóng nếu ghi ngừng landing).
- **ENOSPC boot ac2d010b = 0 (3/3) ĐÃ ĐÓNG (relaunch 0 @05:40:08Z, mid 0 @07:05:22Z, close 0 @07:05:49Z, driver done @07:05:50Z); neo cũ giữ (§5).** Boot mới ở 306 cần driver mới khi gate CLEAR.
- **Daemon lan 305 + lan-guard đang chạy trên boot ac2d010b** (5 daemon + guard; watcher xong, driver xong lúc nộp); nếu boot chết, lan dừng, hoặc ghi không landing (EDQUOT), relaunch append-only ngay cả khi marker PRESENT (0 file mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp lúc mở đợt — process sống không đủ, phải kiểm nội dung log có tiến không.
- **Sampler v2 306: MỘT watcher duy nhất** (T9 sở hữu như 275–305; P3 không chạy watcher riêng — phối hợp giữ nguyên, kiểm process/log P3 lúc mở).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND305_T9_LIMITS.md` — viết sau GO + driver ac2d010b close, gate CLEAR, trước FREEZE (xem báo cáo nộp).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round305-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-305 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
