# PHASE9_ROUND310_T9_LIMITS.md — T9-310 (sampler / daemon / ENOSPC / FULL 309 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 309: RAM-min ĐẦY ĐỦ-trên-quan-sát = 860.452 main @21:09:37Z / 860.984 live @21:09:37Z (129/129 mẫu); B2 #119 = 661 spike; live #127 ĐẠT (maxavail live 6.427.000 = 102,15% GUARD, 2 mẫu ≥ GUARD), tổng 13.721 + 129 = 13.850; birefnet 309 KHÔNG FIRE (max-consec=1, 2 dòng consec≥1; tổng FIRE GIỮ 3 đề xuất); CEILbal 0/0.** Cửa W309 = [20:35:51Z, 23:35:51Z) 15/12. KHÔNG KỶ LỤC live (860.984 cách kỷ lục 156.960 là 704.024). Mù: đầu 20:35:51Z–20:46:37Z = 646 s; giữa reboot 21:57:35Z–22:00:05Z = 150 s (maxgap main 150 s / live 151 s); đuôi 23:00:06Z–23:35:51Z = 2.145 s (lan 309 mẫu cuối 23:00:06Z trên 045ef44a, chết theo reboot sau đó, không ai relaunch trong cửa).
- **W1-309 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2; marker-watch-309 0 poll W1-ACTIVE — nhưng đuôi 23:00Z–23:35:51Z không quan sát được, parent phán). W1-310 chưa quan sát cửa tính tới nộp (0 poll W1-ACTIVE trong marker-watch-310).
- **Sampler v2 310: CHẠY, chuỗi BẬT 43 → 44 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 13/20 = 65,0% (a 4/7 + long 9/13; neo 309: 33,3%); cờ `SAMPLER310-ON` 03:04:45Z sau normal-a OK 03:04:35Z, trước pass b; watcher xong 03:04:45Z. Script watcher của P3-310 tồn tại trên đĩa nhưng KHÔNG chạy (kiểm ps: chỉ watcher round310-t9).
- **Daemon lan 310 relaunch trên boot sống 11f004e3 (uptime -s 01:53:24Z 16/12) lúc 02:37:59Z gate CLEAR + lan-guard-310 02:38:02Z, ĐANG CHẠY lúc nộp.** Lan 309 chết sau mẫu cuối 23:00:06Z 15/12 (boot 045ef44a); lan-guard-309 0 RELAUNCH, lan-guard-310 0 RELAUNCH tính tới nộp — guard chết theo reboot, không cứu được lan (kiểm trực tiếp, không tin guard).
- **ENOSPC: boot 11f004e3 = 0 tại 3 điểm (relaunch 02:38:04Z + mid 03:38:08Z sau defer 35 lần vì DECODE + close 03:38:29Z — mid/close dồn 21 s, KHÔNG phải 3 điểm giãn cách đều; parent phán tính ĐÓNG hay không); boot 045ef44a = 0 tại 3 điểm giãn cách (relaunch 22:00:10Z / mid 22:25:14Z / close 22:40:16Z 15/12, driver xong — đề xuất ĐÓNG); boot fb8d0a5b và boot(s) giữa 23:00Z 15/12–01:53Z 16/12 KHÔNG đo (lan chết, không driver).**
- **Gate b2watch 310: kiểm trực tiếp `round310-t4/W1-ACTIVE` + `round309-t4/W1-ACTIVE` + `round308-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 trên boot 11f004e3 (02:38:21Z load1 3,06 / 02:38:29Z 4,18 / 02:38:34Z 4,48) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 310** (mọi ghi mới landing ngay); 22 thư mục profile P3 (286–299, 303–310), df 54G trống (65%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-310: T9 0 file ghi tay trong cửa** (kit + FULL309 02:37Z–02:38Z gate CLEAR, marker PRESENT đầu tiên quan sát 02:41:59Z (smoke), driver-310 đặt marker 02:46:06Z, GO 03:37:31Z; trong cửa chỉ daemon-append + cờ SAMPLER310-ON 03:04:45Z). Không ứng viên ghi-trong-cửa tự khai.
- **F tự báo: không F mới đợt 310.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (03:37:31Z), TRƯỚC FREEZE (04:35Z), trước hạn cứng (05:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 43 → 44 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-310** (launch 02:37:59Z cùng lan 310 trên boot 11f004e3, pid 6557; script `round310-t9/early-rate-watcher310.sh`, log kit T9, cờ ở `round310-p3/`). Kiểm trực tiếp: watcher xong 03:04:45Z, 0 process early-rate-watcher còn chạy sau đó; phía P3 chỉ có script, không chạy.
- **Early-rate 13/20 = 65,0% > 15% → CHẠY.** long OK att1 02:51:21Z, normal-a OK att1 03:04:35Z; a 4/7, long 9/13 flush ≥ 6 s → 13/20 = 65,0% (neo 309: 6/18 = 33,3%). Cờ `SAMPLER310-ON` 03:04:45Z, watcher kiểm W1 mọi đường (vòng 310..270) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 03:15:29Z, c OK att1 03:27:25Z, d OK att1 03:37:31Z + GO 03:37:31Z. Số conc thuộc P3-310 phán.
- **DECODE-310:** marker PRESENT đầu tiên quan sát 02:41:59Z (smoke), driver-310 đặt marker 02:46:06Z, **GO 03:37:31Z** (long/a/b/c/d att1 trên 11f004e3). S1/G1/D chi tiết thuộc P3-310 phán.
- **Chuỗi BẬT:** 309 là 43 → 310 là **44 đề xuất**. Postfix thuộc P2-310, (A) thuộc P3-310.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-310 suppressed +0

- Gate trên lan 310 (`round310-t9/b2watch-gated-310.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round310..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 310 chèn `round310-t4/W1-ACTIVE`, giữ `round309-t4/W1-ACTIVE` + `round308-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 02:38:21Z load1 3,06 / 02:38:29Z 4,18 / 02:38:34Z 4,48 (boot 11f004e3) — ghi liên tục khi load1 ≥ 3.
- **W1-310: chưa quan sát cửa nào tính tới nộp** (0 poll W1-ACTIVE trong marker-watch-310); suppressed **+0, tổng GIỮ 199**. Nếu W1 mở sau nộp, suppressed thuộc T9-311 đếm.
- **B2 310 LIVE (snapshot 03:39Z): 251 spike** từ 02:35:51Z (first 02:38:21Z, last 03:37:14Z). Số ĐẦY ĐỦ thuộc T9-311.

## §3. Daemon — lan 309 chết sau 23:00:06Z; lan 310 trên 11f004e3 + lan-guard + quota

### §3a. Lan 309 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main 23:00:06Z / live 23:00:05Z / marker-watch-309 cuối 23:00:46Z (nhãn boot 045ef44a) — reboot sau đó giết cả lan lẫn guard; **đuôi W309 mù 2.145 s**. **Lan-guard-309 0 RELAUNCH** (`round309-t9/lan-guard.log` chỉ 2 dòng start 20:46:39Z + 22:00:07Z).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–309 (mười ba đợt liên tiếp); đợt 310 guard cũng 0 RELAUNCH tính tới nộp (1 dòng start 02:38:02Z do T9 relaunch tay) và không cứu được lan khi reboot — T9 relaunch tay 02:37:59Z, kiểm ps + độ tươi log trực tiếp.

### §3b. Lan 310 trên 11f004e3, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 310 | 11f004e3 (uptime -s 01:53:24Z 16/12) | 02:37:59Z gate CLEAR | main avail 2.538.072 / bal 3.113.812 / load1 2,54 |

- Pids launch (ps-xác-minh): marker310 6553 / marker-cũ 6554 / b2watch 6555 / autotrigger 6556 / watcher 6557 (xong 03:04:45Z) / sampler 6560 / lan-guard 6618 / driver-11f004e3 6619 (xong 03:38:29Z). Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 310** — ghi mới landing ngay từ kit 02:37Z; 22 thư mục `tmp-round*-p3-profiles` (286–299, 303–310) trong ~/workspace, df 54G trống (65%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-311 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round310-t9/lan-guard-310.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH mười ba đợt 297–309, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W310: đầu 02:35:51Z–02:37:59Z = 128 s (boot 11f004e3 từ 01:53:24Z, kit/gate-check; lan chết từ boot trước).
- **RAM-min 310 LIVE (snapshot 03:39Z): main min 1.599.432 @02:59:15Z (n=61) / live min 1.605.808 @02:59:14Z (n=61).** Số đóng băng thuộc T10-310/T9-311. Daemon còn chạy lúc nộp: 5 daemon + lan-guard; watcher + driver xong.

## §4. FULL 309 — RAM-min / B2 #119 / live #127 / birefnet không FIRE

Script `t9-310-full309.py` (END = 23:35:51Z cuối cửa W309, không phải FREEZE — bài học F-271-T9-2), output `t9-310-full309.out` ghi 02:38Z gate CLEAR trước marker; xcheck awk độc lập khớp từng số (main n=129 min=860.452 max=6.429.480 CEILbal=0; live n=129 min=860.984 max=6.427.000 CEILbal=0; B2 661; suppressed tổng 199).
- **RAM-min 309 ĐẦY ĐỦ-trên-quan-sát = 860.452 main @21:09:37Z / 860.984 live @21:09:37Z (129/129 mẫu, 20:46:37Z–23:00:06Z/23:00:05Z; hai boot 4c389910 n=71/71 + 045ef44a n=58/58)**. Main: mean 3.113.005,6, gateA 124/129, <512k 0, <300k 0, maxavail 6.429.480 @22:40:22Z (102,19% GUARD), maxbal 5.961.700 (92,52% CEIL), **CEILbal 0**, bal==0 5, load1max 25,81, maxgap 150 s. Live: mean 3.114.359,8, gateA 124/129, <512k 0, <300k 0, maxavail 6.427.000 @22:40:22Z (102,15% GUARD), **CEILbal 0**, load1max 25,81, maxgap 151 s. Bal tại min cả hai: 5.961.700 (92,52% CEIL). Pin/E-247 thuộc T5-310 phán.
- **KHÔNG KỶ LỤC** (live 860.984 cách kỷ lục live 156.960 là 704.024). Snapshot LIVE T9-309 lúc nộp (main 860.452/live 860.984 @21:09Z, n=72) — min không hạ thêm sau snapshot trên phần quan sát được; đuôi mù 23:00:06Z–23:35:51Z không có dữ kiện.
- **Khoảng mù W309:** đầu 646 s (20:35:51Z–20:46:37Z); giữa reboot 150 s (21:57:35Z–22:00:05Z); đuôi 2.145 s (23:00:06Z–23:35:51Z). Min chỉ trên mẫu quan sát được.
- **B2 #119 = 661 spike** (first 20:46:37Z, last 22:58:03Z, load1max 30,57; by boot 4c389910: 331 / 045ef44a: 330; by hour 20h 124/21h 207/22h 330; top comm chrome 318/hatch 162/MainThread 81/python3 45/WebKitWebProces 35/ffmpeg 11/privsep-test-fu 4/find 1/store 1/exe 1/dpkg-deb 1/esbuild 1; ps-still-top 0). Theo cửa DECODE-309 (marker driver 20:55:50Z–GO 21:56:16Z): 237 spike. W1-309 0 cửa quan sát: 0 spike ghi trong cửa, GATE-SUPPRESSED +0 (tổng 199).
- **Live #127 ĐẦY ĐỦ-trên-quan-sát = ĐẠT** (129 mẫu, maxavail 6.427.000 = 102,15% GUARD, 2 mẫu ≥ GUARD; **tổng 13.721 + 129 = 13.850**). **Birefnet 309 KHÔNG FIRE**: consec≥1: 2 dòng, max-consec 1 < 3; không flag mới; **tổng FIRE GIỮ 3** (parent phán).

## §5. ENOSPC / driver
- **ENOSPC boot 11f004e3 = 0 tại 3 điểm, mid/close dồn** (driver launch 02:38:02Z cùng lan; relaunch 02:38:04Z headroom=30.000 cap; mid epoch 03:03:02Z defer 35 lần vì DECODE, gate-clear 03:38:05Z sau GO, mid 03:38:08Z; close 03:38:29Z — mid/close cách nhau 21 s, không giãn cách như chuẩn 3 điểm; T9 không tự phán ĐÓNG).
- **ENOSPC boot 045ef44a = 0 tại 3 điểm giãn cách, driver xong** (relaunch 22:00:10Z / mid 22:25:14Z / close 22:40:16Z 15/12 — đề xuất ĐÓNG). Boot 4c389910 = 0 tại 3 điểm mid/close dồn (T9-309); fb8d0a5b KHÔNG đo; boot(s) giữa 23:00Z 15/12–01:53Z 16/12 KHÔNG đo (lan/guard chết, không driver nào chạy trên các boot đó trong cửa 309/310).
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 310..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-310 — T9 0 file ghi tay trong cửa, không ứng viên
- Cửa theo quan sát T9: marker PRESENT đầu tiên 02:41:59Z (smoke), driver-310 đặt marker 02:46:06Z, **GO 03:37:31Z** (long/a/b/c/d att1 trên 11f004e3). S1/G1/D chi tiết thuộc P3-310 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 02:37Z–02:38Z + FULL309 02:38Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F) + cờ SAMPLER310-ON 03:04:45Z (thiết bị đo). **Không ứng viên ghi-trong-cửa tự khai.**
- Phân tích FULL309 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-310 — chưa quan sát cửa tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-310 tính tới nộp. T9 không ghi tay trong cửa nào.
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 4c389910 | uptime -s 20:34:59Z 15/12 (T9-309) | Lan 309 relaunch 20:46:37Z; ENOSPC 0 tại 3 điểm mid/close dồn; chết 21:57:00Z |
| 045ef44a | uptime -s 21:57:00Z 15/12 (T9-309) | Lan 309 relaunch lại 22:00:05Z; mẫu cuối 23:00:06Z; ENOSPC 0 tại 3 điểm giãn cách, driver xong |
| (chưa rõ) | giữa 23:00Z 15/12–01:53Z 16/12 | Không lan/driver quan sát được; đuôi W309 mù 2.145 s; ENOSPC không đo |
| 11f004e3 | uptime -s 01:53:24Z 16/12, boot_id 11f004e3-7921-444b-8888-b805e0310888 | Lan 310 relaunch 02:37:59Z gate CLEAR; ENOSPC 0 tại 3 điểm mid/close dồn |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 310, không ứng viên ghi-trong-cửa** (§6).
- **F-299-T9-1 không tái phát:** b2watch-310 kiểm `round310-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 (§2).
- **Quota không EDQUOT đợt 310** (22 thư mục profile, df 54G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W309 MÙ 2.145 s** (lan chết sau 23:00:06Z, guard 0 RELAUNCH mười ba đợt 297–309, guard không phải nguyên nhân cứu được) — ghi trung thực §4, min FULL309 chỉ trên quan sát.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL309 trước marker, LIMITS sau GO.
- **Birefnet 309 không FIRE (max-consec=1)** ghi trung thực §4 — verdict thuộc parent/T10. **CEILbal 309 0/0** giữ nguyên trong FULL.
- **ENOSPC 11f004e3 mid/close dồn 21 s** ghi trung thực §5 — không mạo nhận 3 điểm giãn cách.

## §10. Handoff cho T9-311
- **FULL 310** cửa W310 = [02:35:51Z, 05:35:51Z) 16/12: RAM-min/B2 #120/live #128 (base live 13.850); đầu mù 128 s (02:35:51Z–02:37:59Z); snapshot LIVE 03:39Z: RAM-min main 1.599.432 @02:59:15Z (n=61)/live 1.605.808 @02:59:14Z (n=61), B2 251; W1-310 suppressed +0 tổng 199 tính tới nộp, chưa quan sát cửa W1. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–309 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (22 thư mục, ngưỡng ~38).
- **ENOSPC: fb8d0a5b + boot(s) 23:00Z–01:53Z không đo; 4c389910 = 0 tại 3 điểm mid/close dồn; 045ef44a = 0 tại 3 điểm giãn cách (đề xuất ĐÓNG); 11f004e3 = 0 tại 3 điểm mid/close dồn.** Boot mới ở 311 cần driver mới khi gate CLEAR.
- **Daemon lan 310 + lan-guard đang chạy trên boot 11f004e3** (5 daemon + guard; watcher/driver xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 311: MỘT watcher duy nhất** (T9 sở hữu như 275–310; P3 không chạy watcher riêng — script P3 tồn tại nhưng không chạy đợt 310).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND310_T9_LIMITS.md` — viết sau GO, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round310-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-310 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
