# PHASE9_ROUND318_T9_LIMITS.md — T9-318 (sampler / daemon / ENOSPC / FULL 317 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 317: RAM-min ĐẦY ĐỦ-trên-quan-sát = 174.024 main @00:04:44Z (n=117) / 170.144 live @01:09:43Z (n=117); B2 #127 = 486 spike; live #135 KHÔNG ĐẠT đề xuất trên quan sát (maxavail live 2.596.952 = 41,28% GUARD, 0 mẫu ≥ GUARD), tổng 14.557 + 117 = 14.674; birefnet 317 KHÔNG FIRE đề xuất (max-consec=0, 0 dòng consec≥1; tổng FIRE GIỮ 4 theo parent-317); CEILbal main 14 / live 14.** Cửa W317 = [23:35:51Z 16/12, 02:35:51Z 17/12), một boot quan sát được 0fda70d7 (n=117/117). Không phá kỷ lục 87.320/126.256 (đợt 314). Mù: đầu 23:35:51Z–23:39:41Z = 230 s; **đuôi 01:35:53Z–02:35:51Z = 3.598 s** (mẫu main cuối 01:35:53Z / live cuối 01:35:43Z / marker-watch-317 cuối 01:35:41Z trên 0fda70d7; boot kế quan sát được 96442d6f uptime -s 02:30:51Z — không lan nào chạy trong đuôi).
- **W1-317 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2). W1-317: 0 cửa quan sát (marker-watch-317 0 poll W1-ACTIVE, 110 poll PRESENT đều DECODE-MEASURING; T4-317 thẩm quyền 0 cửa, yên #181 0 attempt), suppressed +0. **W1-318: 0 cửa quan sát tính tới nộp (marker-watch-318 0 poll W1-ACTIVE tính tới 04:08Z; T4-318 chưa nộp tính tới nộp), suppressed +0 tính tới nộp; nếu W1 mở sau nộp thuộc T9-319 đếm.**
- **Sampler v2 318: CHẠY, chuỗi BẬT 51 → 52 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 10/20 = 50,0% (a 5/8 + long 5/12; neo 317: 37,5%); cờ `SAMPLER318-ON` 02:55:25Z sau normal-a OK 02:55:21Z, trước pass b; watcher xong 02:55:25Z. Kiểm ps lúc launch: không daemon/watcher nào chạy trước, watcher chạy duy nhất là pid 5002 của T9.
- **Daemon lan 318 relaunch trên boot sống 96442d6f (uptime -s 02:30:51Z 17/12) lúc 02:39:09Z gate CLEAR + lan-guard-318; reboot giữa đợt sang 06009125 (uptime -s 03:25:24Z), lan relaunch tay 03:27:05Z gate CLEAR, ĐANG CHẠY lúc nộp.** Lan-guard-317 0 RELAUNCH toàn đời (1 dòng start 23:39:41Z do T9 relaunch tay) và lan-guard-318 0 RELAUNCH tính tới nộp (2 dòng start 02:39:09Z + 03:27:05Z đều do T9) — guard không cứu được lan khi boot chết (kiểm trực tiếp ps + độ tươi log, không tin guard).
- **ENOSPC: boot 96442d6f = 0 tại 3 điểm (relaunch 02:39:12Z + mid 03:13:15Z + close 03:19:19Z, driver xong 03:19:19Z; mid defer DECODE 9 lần); boot 06009125 = 0 tại 3 điểm (relaunch 03:27:10Z + mid 03:52:16Z + close 04:07:18Z, driver xong 04:07:18Z).**
- **Gate b2watch 318: kiểm trực tiếp `round318-t4/W1-ACTIVE` + `round317-t4/W1-ACTIVE` + `round316-t4/W1-ACTIVE` + `round315-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 (02:43:23Z load1 3,16 / 02:43:28Z 3,62 / 02:43:33Z 3,73 trên 96442d6f; sau relaunch boot mới 03:27:05Z load1 4,92 / 03:27:10Z 5,17 / 03:27:15Z 5,64 trên 06009125) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 318** (mọi ghi mới landing ngay); 30 thư mục profile P3 (317: 29), df 50G trống (68%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-318: T9 0 file ghi tay trong cửa** (kit + FULL317 02:38Z–02:39Z gate CLEAR, marker PRESENT đầu tiên quan sát 02:41:49Z (smoke), driver-318 đặt marker 02:45:02Z, GO 03:12:44Z; trong cửa chỉ daemon-append + cờ SAMPLER318-ON 02:55:25Z). Ứng viên tự khai: daemon-append + cờ sampler trong cửa, chờ parent phán.
- **F tự báo: không F mới đợt 318.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (03:12:44Z), TRƯỚC FREEZE (04:35Z), trước hạn cứng (05:35Z); T4-318 chưa nộp tính tới nộp nên W1-318 chỉ là quan sát T9 (0 poll), thẩm quyền thuộc T4-318.** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 51 → 52 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-318** (launch 02:39:09Z cùng lan 318 trên boot 96442d6f, pid 5002; script `round318-t9/early-rate-watcher318.sh`, log kit T9, cờ ở `round318-p3/`). Kiểm ps trước launch: không watcher/daemon nào đang chạy. Watcher xong 02:55:25Z; không relaunch watcher sau reboot 03:25:24Z (cờ đã tạo, watcher đã xong).
- **Early-rate 10/20 = 50,0% > 15% → CHẠY.** long OK att1 02:50:16Z, normal-a OK att1 02:55:21Z; a 5/8, long 5/12 flush ≥ 6 s → 10/20 = 50,0% (neo 317: 6/16 = 37,5%). Cờ `SAMPLER318-ON` 02:55:25Z, watcher kiểm W1 mọi đường (vòng 318..270) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 03:01:53Z, c OK att1 03:07:44Z, d OK att1 03:12:44Z, GO 03:12:44Z. Số conc thuộc P3-318 phán.
- **DECODE-318:** marker PRESENT đầu tiên quan sát 02:41:49Z (smoke), driver-318 đặt marker 02:45:02Z, **GO 03:12:44Z** (poll PRESENT cuối 03:12:35Z, 93 poll PRESENT marker-watch-318). S1/G1/D chi tiết thuộc P3-318 phán.
- **Chuỗi BẬT:** 317 là 51 → 318 là **52 đề xuất**. Postfix thuộc P2-318, (A) thuộc P3-318.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-317/W1-318 suppressed +0

- Gate trên lan 318 (`round318-t9/b2watch-gated-318.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round318..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 318 chèn `round318-t4/W1-ACTIVE`, giữ `round317-t4/W1-ACTIVE` + `round316-t4/W1-ACTIVE` + `round315-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 02:43:23Z load1 3,16 / 02:43:28Z load1 3,62 / 02:43:33Z load1 3,73 trên 96442d6f; sau relaunch boot 06009125 ghi ngay 03:27:05Z load1 4,92 / 03:27:10Z load1 5,17 / 03:27:15Z load1 5,64.
- **W1-317: suppressed +0, tổng GIỮ 199** (0 cửa quan sát, 0 dòng GATE-SUPPRESSED mới).
- **W1-318: 0 cửa quan sát tính tới nộp** (marker-watch-318 0 poll W1-ACTIVE tính tới 04:08Z; T4-318 chưa nộp), suppressed **+0 tính tới nộp** (tổng vẫn 13 dòng/199). Nếu W1 mở sau nộp, suppressed thuộc T9-319 đếm.
- **B2 318 LIVE (snapshot ~04:08Z): 262 spike** từ 02:35:51Z (first 02:43:23Z, last 03:52:41Z load1 3,02, load1max 11,10). Số ĐẦY ĐỦ thuộc T9-319.

## §3. Daemon — lan 317 dừng sau 01:35:53Z; lan 318 hai boot + lan-guard + quota

### §3a. Lan 317 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main 01:35:53Z / live 01:35:43Z, marker-watch-317 cuối 01:35:41Z CLEAR (boot 0fda70d7) — lan dừng theo reboot, boot kế quan sát được 96442d6f uptime -s 02:30:51Z; **đuôi W317 mù 3.598 s** tính từ mẫu main cuối. **Lan-guard-317 0 RELAUNCH** (`round317-t9/lan-guard.log` chỉ 1 dòng start 23:39:41Z do T9 relaunch tay).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–317 (hai mươi mốt đợt) và 318 cũng 0 RELAUNCH tính tới nộp — guard chết theo reboot, không cứu được lan; T9 relaunch tay, kiểm ps + độ tươi log trực tiếp.

### §3b. Lan 318 trên 96442d6f → reboot → 06009125, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 318 | 96442d6f (uptime -s 02:30:51Z 17/12) | 02:39:09Z gate CLEAR | main avail 1.513.328 / bal 4.900.740 / load1 2,32 |
| 318 | 06009125 (uptime -s 03:25:24Z 17/12) | 03:27:05Z gate CLEAR | b2watch spike load1 4,92 ngay lúc relaunch |

- Pids launch boot 96442d6f (ps-xác-minh): marker318 4999 / marker-cũ 5000 / b2watch 5001 / watcher 5002 (xong 02:55:25Z) / lan-guard 5003 / driver-96442d6f 5004 (xong 03:19:19Z) / autotrigger 5005 / sampler 5007. Mẫu cuối boot này: main 03:25:12Z / live 03:25:11Z / marker-watch-318 03:25:59Z CLEAR; reboot sang 06009125 uptime -s 03:25:24Z. Pids relaunch boot 06009125: marker318 2645 / marker-cũ 2646 / b2watch 2647 / lan-guard 2648 / driver-06009125 2649 (xong 04:07:18Z) / autotrigger 2650 / sampler 2652. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 318** — ghi mới landing ngay từ kit 02:38Z; 30 thư mục `tmp-round*-p3-profiles` trong ~/workspace, df 50G trống (68%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-319 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round318-t9/lan-guard-318.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp (2 dòng start đều do T9 relaunch tay sau reboot). **Giới hạn thật: guard 0 RELAUNCH hai mươi mốt đợt 297–317, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W318: đầu 02:35:51Z–02:39:09Z = 198 s (boot 96442d6f từ 02:30:51Z, kit/gate-check; lan chết từ boot trước); khe reboot sampler main 03:25:12Z–03:27:05Z ≈ 113 s (mẫu đầu boot mới thuộc snapshot LIVE, số chính xác thuộc FULL318).
- **RAM-min 318 LIVE (snapshot ~04:08Z): main min 122.360 @03:54:06Z (n=89, bal 5.793.724) / live min 137.316 @03:54:05Z (n=89, bal 5.793.724).** Số đóng băng thuộc T10-318/T9-319. Daemon còn chạy lúc nộp: 5 daemon + lan-guard trên boot 06009125; watcher/driver xong.

## §4. FULL 317 — RAM-min / B2 #127 / live #135 không ĐẠT / birefnet không FIRE

Script `t9-318-full317.py` (END = 02:35:51Z cuối cửa W317, không phải FREEZE — bài học F-271-T9-2), output `t9-318-full317.out` ghi 02:39Z gate CLEAR trước marker; xcheck awk độc lập khớp từng số (main n=117 min=174.024 max=2.572.488 CEILbal=14; live n=117 min=170.144 max=2.596.952 CEILbal=14; B2 486; suppressed tổng 199).
- **RAM-min 317 ĐẦY ĐỦ-trên-quan-sát = 174.024 main @00:04:44Z (n=117) / 170.144 live @01:09:43Z (n=117), 23:39:41Z–01:35:53Z, một boot 0fda70d7**. Main: mean 1.068.204,2, gateA 55/117, <512k 25, <300k 6, maxavail 2.572.488 @23:54:43Z (40,89% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 14**, bal==0 0, load1max 17,09, maxgap 61 s; <512k bands [2,1,1,21]. Live: mean 1.052.929,5, gateA 51/117, <512k 25, <300k 8, maxavail 2.596.952 @23:54:42Z (41,28% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 14**, bal==0 0, load1max 17,54, maxgap 61 s; <512k bands [2,1,1,1,20]. Bal tại min: main 5.003.948 (77,65% CEIL) / live 5.624.808 (87,29% CEIL). Pin/E-247 thuộc T5-318 phán.
- Snapshot LIVE T9-317 lúc nộp (main 174.024/live 170.144, n=101/102) giữ nguyên tới cuối quan sát; đuôi mù 01:35:53Z–02:35:51Z không có dữ kiện, min thật trong đuôi không xác minh được.
- **Khoảng mù W317:** đầu 230 s (23:35:51Z–23:39:41Z); đuôi 3.598 s (01:35:53Z–02:35:51Z). Min chỉ trên mẫu quan sát được.
- **B2 #127 = 486 spike** (first 23:39:41Z, last 01:31:45Z, load1max 17,80; by boot 0fda70d7 486; by hour 23h 89/00h 374/01h 23; top comm chrome 188/MainThread 88/WebKitWebProces 68/python3 57/hatch 41/ffmpeg 25/privsep-test-fu 9/apt-get 4/exe 2/9 1/npm 1/WebKitNetworkPr 1/ffprobe 1; ps-still-top 0). Theo cửa DECODE-317 (smoke-marker 23:44:42Z–GO 00:22:08Z): 169 spike; (driver marker 23:48:44Z–GO): 124 spike. W1-317 0 cửa quan sát: GATE-SUPPRESSED +0 (tổng 199).
- **Live #135 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT đề xuất** (117 mẫu, maxavail 2.596.952 = 41,28% GUARD, 0 mẫu ≥ GUARD; **tổng 14.557 + 117 = 14.674**). **Birefnet 317 KHÔNG FIRE đề xuất**: consec≥1: 0 dòng, max-consec 0 < 3; không flag mới; **tổng FIRE GIỮ 4** (parent-317 phán).

## §5. ENOSPC / driver
- **ENOSPC boot 96442d6f = 0 tại 3 điểm** (driver launch 02:39:09Z cùng lan; relaunch 02:39:12Z / mid 03:13:15Z / close 03:19:19Z, headroom=30.000 cap cả 3 điểm; mid DEFERRED 9x first-blocked 03:04:13Z blocked-by DECODE-MEASURING gate-clear 03:13:14Z — mid/close cách nhau 364 s; driver xong 03:19:19Z).
- **ENOSPC boot 06009125 = 0 tại 3 điểm** (driver launch 03:27:05Z cùng lan relaunch sau reboot; relaunch 03:27:10Z / mid 03:52:16Z / close 04:07:18Z, headroom=30.000 cap cả 3 điểm, không defer; driver xong 04:07:18Z).
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 318..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-318 — T9 0 file ghi tay trong cửa, ứng viên daemon-append/cờ sampler
- Cửa theo quan sát T9: marker PRESENT đầu tiên 02:41:49Z (smoke), driver-318 đặt marker 02:45:02Z, **GO 03:12:44Z** (long/a/b/c/d att1 trên 96442d6f, không reboot trong cửa). S1/G1/D chi tiết thuộc P3-318 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 02:38Z + FULL317 02:39Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (driver-06009125 03:26Z + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F theo tiền lệ) + cờ SAMPLER318-ON 02:55:25Z (thiết bị đo). **Ứng viên tự khai: daemon-append + cờ sampler trong cửa, chờ parent phán — không tự kết luận FINAL.**
- Phân tích FULL317 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-318 — 0 cửa quan sát tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-318 tính tới nộp (04:08Z); T4-318 chưa nộp tính tới nộp, thẩm quyền thuộc T4-318. T9 không ghi tay trong cửa W1 nào (không có cửa quan sát).
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán. Nếu W1 mở sau nộp, T9-319 đếm suppressed.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 0fda70d7 | uptime -s 23:34:48Z 16/12 (T9-317) | Lan 317 relaunch 23:39:41Z; mẫu cuối main 01:35:53Z/live 01:35:43Z; ENOSPC 0 tại 3 điểm (mid defer DECODE) |
| 96442d6f | uptime -s 02:30:51Z 17/12, boot_id 96442d6f-563f-4777-9c6f-134b5e2c1318 | Lan 318 relaunch 02:39:09Z gate CLEAR; ENOSPC 0 tại 3 điểm (mid defer DECODE 9x); mẫu cuối main 03:25:12Z/live 03:25:11Z |
| 06009125 | uptime -s 03:25:24Z 17/12, boot_id 06009125-8309-4163-aca1-a1bde15ff1ed | Lan 318 relaunch 03:27:05Z gate CLEAR; ENOSPC 0 tại 3 điểm không defer; đang sống lúc nộp |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 318** (§6 ứng viên daemon-append/cờ sampler chờ parent phán).
- **F-299-T9-1 không tái phát:** b2watch-318 kiểm `round318-t4/W1-ACTIVE` + assert không đường trần + spike ghi load1 ≥ 3 ở cả hai boot (§2).
- **Quota không EDQUOT đợt 318** (30 thư mục profile, df 50G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W317 MÙ 3.598 s** (lan dừng sau 01:35:53Z, guard 0 RELAUNCH hai mươi mốt đợt 297–317, guard không cứu được) — ghi trung thực §4, min FULL317 chỉ trên quan sát, 117/117 mẫu.
- **Reboot giữa đợt 318** (96442d6f → 06009125 lúc ~03:25:24Z, sau GO) — lan relaunch tay 03:27:05Z, guard 0 RELAUNCH, watcher không relaunch (đã xong, cờ đã tạo).
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL317 trước marker, LIMITS sau GO.
- **Live #135 không ĐẠT (maxavail 41,28% GUARD) + birefnet 317 không FIRE (max-consec=0) + CEILbal 317 main 14/live 14** ghi trung thực §4 — verdict thuộc parent/T10.
- **ENOSPC mid boot 96442d6f defer DECODE 9 lần** ghi trung thực §5.
- **RAM-min LIVE 318 main 122.360/live 137.316** ghi trung thực §3b — số LIVE chưa đóng băng, FULL thuộc T9-319 phán.
- **T4-318 chưa nộp tính tới nộp** — W1-318 0 cửa chỉ là quan sát T9, không mạo nhận thẩm quyền T4.

## §10. Handoff cho T9-319
- **FULL 318** cửa W318 = [02:35:51Z 17/12, 05:35:51Z 17/12): RAM-min/B2 #128/live #136 (base live 14.674); đầu mù 198 s (02:35:51Z–02:39:09Z); khe reboot ~113 s; snapshot LIVE ~04:08Z: RAM-min main 122.360 @03:54:06Z (n=89)/live 137.316 @03:54:05Z (n=89), B2 262; W1-318 0 cửa quan sát suppressed +0 tổng 199 tính tới nộp. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–317 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (30 thư mục, ngưỡng ~38).
- **ENOSPC: 96442d6f = 0 tại 3 điểm (mid defer 9x), driver xong 03:19:19Z; 06009125 = 0 tại 3 điểm, driver xong 04:07:18Z.** Boot mới ở 319 cần driver mới khi gate CLEAR.
- **Daemon lan 318 + lan-guard đang chạy trên boot 06009125** (5 daemon + guard; watcher/driver xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 319: MỘT watcher duy nhất** (T9 sở hữu như 275–318; P3 không chạy watcher riêng).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND318_T9_LIMITS.md` — viết sau GO, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round318-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-318 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
