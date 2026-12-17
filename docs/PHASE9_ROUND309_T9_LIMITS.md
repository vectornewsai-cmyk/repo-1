# PHASE9_ROUND309_T9_LIMITS.md — T9-309 (sampler / daemon / ENOSPC / FULL 308 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 308: RAM-min ĐẦY ĐỦ-trên-quan-sát = 947.828 main @18:45:26Z / 1.095.572 live @18:45:25Z (113/112 mẫu); B2 #118 = 572 spike; live #126 ĐẠT (maxavail 6.604.908 = 104,98% GUARD, 1 mẫu ≥ GUARD), tổng 13.609 + 112 = 13.721; birefnet 308 KHÔNG FIRE (max-consec=1, 1 dòng consec≥1; tổng FIRE GIỮ 3 đề xuất); CEILbal 0/0.** Cửa W308 = [17:35:51Z, 20:35:51Z) 15/12. KHÔNG KỶ LỤC live (1.095.572 cách kỷ lục 156.960 là 938.612). Mù: giữa 17:43:03Z–18:09:27Z (gap 1.584 s, reboot 17:43:11Z, lan 307 còn ghi 8 mẫu đầu cửa 17:36:03Z–17:43:03Z trên 796822de); đuôi 19:55:42Z–20:35:51Z = 2.409 s (reboot ~19:55Z sang fb8d0a5b, lan 308 chết, không ai relaunch trong cửa).
- **W1-308 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2; marker-watch-308 0 poll W1-ACTIVE — nhưng đuôi 19:55Z–20:35:51Z không quan sát được, parent phán). W1-309 chưa quan sát cửa tính tới nộp (0 poll W1-ACTIVE trong marker-watch-309).
- **Sampler v2 309: CHẠY, chuỗi BẬT 42 → 43 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 6/18 = 33,3% (a 3/7 + long 3/11); cờ `SAMPLER309-ON` 21:23:23Z sau normal-a OK 21:23:16Z, trước pass b; watcher xong 21:23:23Z. Script watcher của P3-309 tồn tại trên đĩa nhưng KHÔNG chạy (kiểm ps: chỉ watcher round309-t9).
- **Daemon lan 309 relaunch trên boot sống 4c389910 (uptime -s 20:34:59Z) lúc 20:46:37Z gate CLEAR + lan-guard-309 20:46:39Z; reboot 21:57:00Z sang 045ef44a, relaunch lại 22:00:05Z gate CLEAR (sau GO 21:56:16Z) + lan-guard 22:00:07Z, ĐANG CHẠY lúc nộp.** Lan 308 chết theo reboot ~19:55Z (mẫu cuối 19:55:42Z); lan-guard-308 0 RELAUNCH, lan-guard-309 0 RELAUNCH cả hai boot tính tới nộp — guard chết theo reboot, không cứu được lan (kiểm trực tiếp, không tin guard).
- **ENOSPC: boot 4c389910 = 0 tại 3 điểm (relaunch 20:46:42Z + mid 21:56:44Z sau defer 45 lần vì DECODE + close 21:57:07Z — mid/close dồn 23 s, KHÔNG phải 3 điểm giãn cách đều; parent phán tính ĐÓNG hay không); boot 045ef44a = 0 tại 1 điểm relaunch 22:00:10Z (driver đang chạy, mid/close epoch 22:25:07Z/22:40:07Z); boot fb8d0a5b KHÔNG đo (lan chết, không driver).**
- **Gate b2watch 309: kiểm trực tiếp `round309-t4/W1-ACTIVE` + `round308-t4/W1-ACTIVE` + `round307-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 cả hai boot (20:46:37Z load1 3,61 boot 4c389910; 22:00:15Z load1 8,59 boot 045ef44a) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 309** (mọi ghi mới landing ngay); 21 thư mục profile P3 (286–299, 303–309), df 54G trống (65%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-309: T9 0 file ghi tay trong cửa** (kit + FULL308 20:45Z–20:48Z gate CLEAR, marker PRESENT đầu tiên quan sát 20:50:57Z, driver đặt marker 20:55:50Z, GO 21:56:16Z; trong cửa chỉ daemon-append + cờ SAMPLER309-ON 21:23:23Z). Không ứng viên ghi-trong-cửa tự khai.
- **F tự báo: không F mới đợt 309.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (21:56:16Z), TRƯỚC FREEZE (22:35Z), trước hạn cứng (23:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 42 → 43 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-309** (launch 20:46:37Z cùng lan 309 trên boot 4c389910, pid 6151; script `round309-t9/early-rate-watcher309.sh`, log kit T9, cờ ở `round309-p3/`). Kiểm trực tiếp: watcher xong 21:23:23Z, 0 process early-rate-watcher còn chạy sau đó; phía P3 chỉ có script, không chạy.
- **Early-rate 6/18 = 33,3% > 15% → CHẠY.** long OK att1 21:01:07Z, normal-a OK att1 21:23:16Z; a 3/7, long 3/11 flush ≥ 6 s → 6/18 = 33,3% (neo 308: 12/17 = 70,6%). Cờ `SAMPLER309-ON` 21:23:23Z, watcher kiểm W1 trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 21:33:01Z, c OK att1 21:45:35Z, d OK att1 21:56:16Z + GO 21:56:16Z. Số conc thuộc P3-309 phán.
- **DECODE-309:** marker PRESENT đầu tiên quan sát 20:50:57Z (smoke), driver-309 đặt marker 20:55:50Z, **GO 21:56:16Z** (long/a/b/c/d att1 trên 4c389910). S1/G1/D chi tiết thuộc P3-309 phán.
- **Chuỗi BẬT:** 308 là 42 → 309 là **43 đề xuất**. Postfix thuộc P2-309, (A) thuộc P3-309.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-309 suppressed +0

- Gate trên lan 309 (`round309-t9/b2watch-gated-309.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round309..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 309 chèn `round309-t4/W1-ACTIVE`, giữ `round308-t4/W1-ACTIVE` + `round307-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 20:46:37Z load1 3,61 / 20:46:42Z 3,32 / 20:46:47Z 3,22 (boot 4c389910) và sau relaunch 22:00:15Z load1 8,59 / 22:00:20Z 7,59 / 22:00:25Z 7,46 (boot 045ef44a) — ghi liên tục khi load1 ≥ 3 cả hai boot.
- **W1-309: chưa quan sát cửa nào tính tới nộp** (0 poll W1-ACTIVE trong marker-watch-309); suppressed **+0, tổng GIỮ 199**. Nếu W1 mở sau nộp, suppressed thuộc T9-310 đếm.
- **B2 309 LIVE (snapshot 22:00Z): 340 spike** từ 20:35:51Z. Số ĐẦY ĐỦ thuộc T9-310.

## §3. Daemon — lan 308 chết theo reboot ~19:55Z; lan 309 hai boot + lan-guard + quota

### §3a. Lan 308 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main 19:55:42Z / live 19:55:45Z / marker-watch-308 cuối 19:55:41Z (nhãn boot bc0490d0) — reboot sang fb8d0a5b (uptime -s 19:55:15Z theo parent §14.2-308) giết cả lan lẫn guard; **đuôi W308 mù 2.409 s**. **Lan-guard-308 0 RELAUNCH** (`round308-t9/lan-guard.log` chỉ 1 dòng start 18:09:30Z).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–308 (mười hai đợt liên tiếp); đợt 309 guard cũng 0 RELAUNCH cả hai boot tính tới nộp (2 dòng start 20:46:39Z + 22:00:07Z, cả hai do T9 relaunch tay) và không cứu được lan khi reboot — T9 relaunch tay 20:46:37Z và 22:00:05Z, kiểm ps + độ tươi log trực tiếp mỗi lần.

### §3b. Lan 309 trên 4c389910 → 045ef44a, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 309 | 4c389910 (uptime -s 20:34:59Z) | 20:46:37Z gate CLEAR | main avail 2.334.600 / bal 3.342.972 / load1 3,61 |
| 309 | 045ef44a (uptime -s 21:57:00Z) | 22:00:05Z gate CLEAR sau GO | main avail 1.132.948 / bal 5.432.976 / load1 9,59 |

- Pids launch đầu (ps-xác-minh): marker309 6147 / marker-cũ 6148 / b2watch 6149 / autotrigger 6150 / watcher 6151 (xong 21:23:23Z) / sampler 6154 / lan-guard 6300 / driver-4c389910 6301 (xong 21:57:07Z). Relaunch sau reboot: marker309 2737 / b2watch 2739 / autotrigger 2740 / sampler 2743 / lan-guard 2866 / driver-045ef44a 2867. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 309** — ghi mới landing ngay từ kit 20:45Z; 21 thư mục `tmp-round*-p3-profiles` (286–299, 303–309) trong ~/workspace, df 54G trống (65%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-310 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round309-t9/lan-guard-309.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH mười hai đợt 297–308, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W309: đầu 20:35:51Z–20:46:37Z = 646 s (boot 4c389910 từ 20:34:59Z, kit/gate-check); giữa reboot 21:57:35Z–22:00:05Z = 150 s (mẫu cuối boot cũ 21:57:35Z, mẫu đầu boot mới 22:00:05Z).
- **RAM-min 309 LIVE (snapshot 22:00Z): main min 860.452 @21:09:37Z (n=72) / live min 860.984 @21:09:37Z (n=72).** Số đóng băng thuộc T10-309/T9-310. Daemon còn chạy lúc nộp: 5 daemon + lan-guard + driver-045ef44a; watcher + driver-4c389910 xong.

## §4. FULL 308 — RAM-min / B2 #118 / live #126 / birefnet không FIRE

Script `t9-309-full308.py` (END = 20:35:51Z cuối cửa W308, không phải FREEZE — bài học F-271-T9-2), output `t9-309-full308.out` ghi 20:48Z gate CLEAR trước marker; xcheck awk độc lập khớp từng số (main n=113 min=947.828 max=6.604.908 CEILbal=0; live n=112 min=1.095.572 max=6.604.908 CEILbal=0; B2 572; suppressed tổng 199).
- **RAM-min 308 ĐẦY ĐỦ-trên-quan-sát = 947.828 main @18:45:26Z / 1.095.572 live @18:45:25Z (113/112 mẫu, 17:36:03Z–19:55:42Z/19:55:45Z; hai boot 796822de n=8/8 + bc0490d0 n=105/104)**. Main: mean 2.883.333,9, gateA 112/113, <512k 0, <300k 0, maxavail 6.604.908 @18:24:25Z (104,98% GUARD), maxbal 5.456.956 (84,69% CEIL), **CEILbal 0**, bal==0 1, load1max 34,61, maxgap 1.584 s. Live: mean 2.868.110,2, gateA 112/112, <512k 0, <300k 0, maxavail 6.604.908 @18:24:25Z (104,98% GUARD), **CEILbal 0**, load1max 34,61, maxgap 1.585 s. Bal tại min cả hai: 4.211.264 (65,35% CEIL). Pin/E-247 thuộc T5-309 phán.
- **KHÔNG KỶ LỤC** (live 1.095.572 cách kỷ lục live 156.960 là 938.612). Snapshot LIVE T9-308 lúc nộp (main 947.828/live 1.095.572 @18:45Z) — min không hạ thêm sau snapshot trên phần quan sát được; đuôi mù 19:55:42Z–20:35:51Z không có dữ kiện.
- **Khoảng mù W308:** đầu cửa có 8 mẫu lan 307 tới 17:43:03Z; giữa gap 1.584 s (17:43:03Z–18:09:27Z); đuôi 2.409 s (19:55:42Z–20:35:51Z). Min chỉ trên mẫu quan sát được.
- **B2 #118 = 572 spike** (first 18:09:27Z, last 19:48:45Z, load1max 34,61; by boot bc0490d0: 572; by hour 18h 167/19h 405; top comm chrome 271/WebKitWebProces 115/hatch 70/MainThread 43/ffmpeg 40/python3 18/find 6/privsep-test-fu 5/pgrep 2/ffprobe 2; ps-still-top 0). Theo cửa DECODE-308 (D1 18:07:20Z–GO 19:06:36Z): D1 197 spike. W1-308 0 cửa quan sát: 0 spike ghi trong cửa, GATE-SUPPRESSED +0 (tổng 199).
- **Live #126 ĐẦY ĐỦ-trên-quan-sát = ĐẠT** (112 mẫu, maxavail 6.604.908 = 104,98% GUARD, 1 mẫu ≥ GUARD; **tổng 13.609 + 112 = 13.721**). **Birefnet 308 KHÔNG FIRE**: consec≥1: 1 dòng, max-consec 1 < 3; không flag mới; **tổng FIRE GIỮ 3** (parent phán).

## §5. ENOSPC / driver
- **ENOSPC boot 4c389910 = 0 tại 3 điểm, mid/close dồn** (driver launch 20:46:39Z cùng lan; relaunch 20:46:42Z headroom=30.000 cap; mid epoch 21:11:39Z defer 45 lần vì DECODE, gate-clear 21:56:43Z sau GO, mid 21:56:44Z; close 21:57:07Z — mid/close cách nhau 23 s, không giãn cách như chuẩn 3 điểm; T9 không tự phán ĐÓNG).
- **ENOSPC boot 045ef44a = 0 tại 1 điểm** (driver launch 22:00:07Z sau GO; relaunch 22:00:10Z headroom=30.000 cap; mid/close epoch 22:25:07Z/22:40:07Z, driver còn chạy lúc nộp).
- **ENOSPC boot fb8d0a5b KHÔNG đo** (lan/guard chết theo reboot ~19:55Z, không driver nào chạy trên boot đó trong cửa 308/309). Boot bc0490d0 = 0 tại 3 điểm dồn sau defer (T9-308); 796822de = 0 tại 3 điểm giãn cách; ac2d010b = 0 (3/3) đã đóng.
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 309..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-309 — T9 0 file ghi tay trong cửa, không ứng viên
- Cửa theo quan sát T9: marker PRESENT đầu tiên 20:50:57Z (smoke), driver-309 đặt marker 20:55:50Z, **GO 21:56:16Z** (long/a/b/c/d att1 trên 4c389910). S1/G1/D chi tiết thuộc P3-309 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 20:45Z–20:46Z + FULL308 20:48Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (driver-045ef44a + relaunch 22:00Z + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F) + cờ SAMPLER309-ON 21:23:23Z (thiết bị đo). **Không ứng viên ghi-trong-cửa tự khai.**
- Phân tích FULL308 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-309 — chưa quan sát cửa tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-309 tính tới nộp. T9 không ghi tay trong cửa nào.
- b2watch sống cả hai boot + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| bc0490d0 | uptime -s 17:43:11Z 15/12 (T9-308) | Lan 308 mẫu cuối 19:55:42Z; ENOSPC 0 tại 3 điểm dồn |
| fb8d0a5b | uptime -s 19:55:15Z (parent §14.2-308) | Không lan/driver quan sát được; đuôi W308 mù; ENOSPC không đo |
| 4c389910 | uptime -s 20:34:59Z, boot_id 4c389910-0d7c-46a3-9169-79290fef5c4e | Lan 309 relaunch 20:46:37Z gate CLEAR; ENOSPC 0 tại 3 điểm mid/close dồn; chết 21:57:00Z |
| 045ef44a | uptime -s 21:57:00Z, boot_id 045ef44a-4982-4e85-897f-82c21b6484ce | Lan 309 relaunch lại 22:00:05Z gate CLEAR sau GO; ENOSPC 0 tại 1 điểm |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 309, không ứng viên ghi-trong-cửa** (§6).
- **F-299-T9-1 không tái phát:** b2watch-309 kiểm `round309-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 cả hai boot (§2).
- **Quota không EDQUOT đợt 309** (21 thư mục profile, df 54G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W308 MÙ 2.409 s** (lan chết theo reboot ~19:55Z, guard 0 RELAUNCH mười hai đợt 297–308, guard không phải nguyên nhân cứu được) — ghi trung thực §4, min FULL308 chỉ trên quan sát.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL308 trước marker, LIMITS sau GO.
- **Birefnet 308 không FIRE (max-consec=1)** ghi trung thực §4 — verdict thuộc parent/T10. **CEILbal 308 0/0** giữ nguyên trong FULL.
- **ENOSPC 4c389910 mid/close dồn 23 s** ghi trung thực §5 — không mạo nhận 3 điểm giãn cách.

## §10. Handoff cho T9-310
- **FULL 309** cửa W309 = [20:35:51Z, 23:35:51Z) 15/12: RAM-min/B2 #119/live #127 (base live 13.721); đầu mù 646 s (20:35:51Z–20:46:37Z), giữa reboot mù 150 s (21:57:35Z–22:00:05Z); snapshot LIVE 22:00Z: RAM-min main 860.452 @21:09:37Z (n=72)/live 860.984 @21:09:37Z (n=72), B2 340; W1-309 suppressed +0 tổng 199 tính tới nộp, chưa quan sát cửa W1. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–308 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (21 thư mục, ngưỡng ~38).
- **ENOSPC: fb8d0a5b không đo; 4c389910 = 0 tại 3 điểm mid/close dồn; 045ef44a = 0 tại 1 điểm (driver chạy tới ~22:40Z, kiểm mid/close trên đĩa); bc0490d0 = 0 tại 3 điểm dồn; ac2d010b = 0 (3/3) đã đóng.** Boot mới ở 310 cần driver mới khi gate CLEAR.
- **Daemon lan 309 + lan-guard đang chạy trên boot 045ef44a** (5 daemon + guard + driver; watcher xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 310: MỘT watcher duy nhất** (T9 sở hữu như 275–309; P3 không chạy watcher riêng — script P3 tồn tại nhưng không chạy đợt 309).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND309_T9_LIMITS.md` — viết sau GO, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round309-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-309 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
