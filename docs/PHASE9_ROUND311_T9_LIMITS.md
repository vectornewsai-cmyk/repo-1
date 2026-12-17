# PHASE9_ROUND311_T9_LIMITS.md — T9-311 (sampler / daemon / ENOSPC / FULL 310 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 310: RAM-min ĐẦY ĐỦ-trên-quan-sát = 590.212 main @04:37:51Z (n=153) / 577.804 live @05:09:38Z (n=155); B2 #120 = 502 spike; live #128 ĐẠT đề xuất (maxavail live 6.619.016 = 105,21% GUARD, 5 mẫu ≥ GUARD), tổng 13.850 + 155 = 14.005; birefnet 310 KHÔNG FIRE đề xuất (max-consec=2 < 3, 5 dòng consec≥1; tổng FIRE GIỮ 3 đề xuất); CEILbal 0/0.** Cửa W310 = [02:35:51Z, 05:35:51Z) 16/12, một boot 11f004e3. KHÔNG KỶ LỤC live (577.804 cách kỷ lục 156.960 là 420.844). Mù: đầu 02:35:51Z–02:37:59Z = 128 s; đuôi 05:14:21Z–05:35:51Z = 1.290 s (mẫu cuối 05:14:21Z trên 11f004e3, reboot a3cc344b uptime -s 05:14:59Z giết lan, không ai relaunch trong cửa).
- **W1-310 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2; marker-watch-310 0 poll W1-ACTIVE, poll cuối 05:15:01Z CLEAR — nhưng đuôi 05:15Z–05:35:51Z không quan sát được, parent phán). W1-311 chưa quan sát cửa tính tới nộp (0 poll W1-ACTIVE trong marker-watch-311).
- **Sampler v2 311: CHẠY, chuỗi BẬT 44 → 45 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 15/20 = 75,0% (a 5/8 + long 10/12; neo 310: 65,0%); cờ `SAMPLER311-ON` 06:06:02Z sau normal-a OK 06:05:55Z, trước pass b; watcher xong 06:06:02Z. Script watcher của P3-311 tồn tại trên đĩa nhưng KHÔNG chạy (kiểm ps: 0 early-rate watcher còn chạy sau 06:06Z).
- **Daemon lan 311 relaunch trên boot sống a3cc344b (uptime -s 05:14:59Z 16/12) lúc 05:40:01Z gate CLEAR + lan-guard-311 05:40:04Z, ĐANG CHẠY lúc nộp.** Lan 310 chết sau mẫu cuối 05:14:21Z (boot 11f004e3); lan-guard-310 0 RELAUNCH, lan-guard-311 0 RELAUNCH tính tới nộp — guard chết theo reboot, không cứu được lan (kiểm trực tiếp, không tin guard).
- **ENOSPC: boot a3cc344b = 0 tại 3 điểm (relaunch 05:40:06Z + mid 06:34:08Z sau defer 29 lần vì DECODE + close 06:34:29Z — mid/close dồn 21 s, KHÔNG phải 3 điểm giãn cách đều; parent phán tính ĐÓNG hay không); boot 11f004e3 = 0 tại 3 điểm mid/close dồn (T9-310, parent-310 đã phán ở §14.2).**
- **Gate b2watch 311: kiểm trực tiếp `round311-t4/W1-ACTIVE` + `round310-t4/W1-ACTIVE` + `round309-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 trên boot a3cc344b (05:40:01Z load1 6,07 / 05:40:06Z 5,66 / 05:40:11Z 5,53) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 311** (mọi ghi mới landing ngay); 23 thư mục profile P3 (286–299, 303–311), df 53G trống (65%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-311: T9 0 file ghi tay trong cửa** (kit + FULL310 05:39Z–05:40Z gate CLEAR, marker PRESENT đầu tiên quan sát 05:45:22Z (smoke), driver-311 đặt marker 05:50:39Z, GO 06:33:09Z; trong cửa chỉ daemon-append + cờ SAMPLER311-ON 06:06:02Z). Không ứng viên ghi-trong-cửa tự khai ngoài daemon-append/cờ sampler (chờ parent phán như tiền lệ 310).
- **F tự báo: không F mới đợt 311.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (06:33:09Z), TRƯỚC FREEZE (07:35Z), trước hạn cứng (08:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 44 → 45 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-311** (launch 05:40:01Z cùng lan 311 trên boot a3cc344b, pid 6643; script `round311-t9/early-rate-watcher311.sh`, log kit T9, cờ ở `round311-p3/`). Kiểm trực tiếp: watcher xong 06:06:02Z, 0 process early-rate-watcher còn chạy sau đó; phía P3 chỉ có script `early-rate-watcher311.sh`, không chạy.
- **Early-rate 15/20 = 75,0% > 15% → CHẠY.** long OK att1 05:56:08Z, normal-a OK att1 06:05:55Z; a 5/8, long 10/12 flush ≥ 6 s → 15/20 = 75,0% (neo 310: 13/20 = 65,0%). Cờ `SAMPLER311-ON` 06:06:02Z, watcher kiểm W1 mọi đường (vòng 311..270) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 06:16:08Z, c OK att1 06:23:58Z, d OK att1 06:33:09Z + GO 06:33:09Z. Số conc thuộc P3-311 phán.
- **DECODE-311:** marker PRESENT đầu tiên quan sát 05:45:22Z (smoke), driver-311 đặt marker 05:50:39Z, **GO 06:33:09Z** (long/a/b/c/d att1 trên a3cc344b). S1/G1/D chi tiết thuộc P3-311 phán.
- **Chuỗi BẬT:** 310 là 44 → 311 là **45 đề xuất**. Postfix thuộc P2-311, (A) thuộc P3-311.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-311 suppressed +0

- Gate trên lan 311 (`round311-t9/b2watch-gated-311.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round311..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 311 chèn `round311-t4/W1-ACTIVE`, giữ `round310-t4/W1-ACTIVE` + `round309-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 05:40:01Z load1 6,07 / 05:40:06Z 5,66 / 05:40:11Z 5,53 (boot a3cc344b) — ghi liên tục khi load1 ≥ 3.
- **W1-311: chưa quan sát cửa nào tính tới nộp** (0 poll W1-ACTIVE trong marker-watch-311); suppressed **+0, tổng GIỮ 199**. Nếu W1 mở sau nộp, suppressed thuộc T9-312 đếm.
- **B2 311 LIVE (snapshot 06:35Z): 270 spike** từ 05:35:51Z (first 05:40:01Z, last 06:35:32Z). Số ĐẦY ĐỦ thuộc T9-312.

## §3. Daemon — lan 310 chết sau 05:14:21Z; lan 311 trên a3cc344b + lan-guard + quota

### §3a. Lan 310 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main/live 05:14:21Z, marker-watch-310 cuối 05:15:01Z CLEAR (nhãn boot 11f004e3) — reboot a3cc344b (uptime -s 05:14:59Z) giết cả lan lẫn guard; **đuôi W310 mù 1.290 s** tính từ mẫu cuối. **Lan-guard-310 0 RELAUNCH** (`round310-t9/lan-guard.log` chỉ 1 dòng start 02:38:02Z).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–310 (mười bốn đợt liên tiếp); đợt 311 guard cũng 0 RELAUNCH tính tới nộp (1 dòng start 05:40:04Z do T9 relaunch tay) và không cứu được lan khi reboot — T9 relaunch tay 05:40:01Z, kiểm ps + độ tươi log trực tiếp.

### §3b. Lan 311 trên a3cc344b, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 311 | a3cc344b (uptime -s 05:14:59Z 16/12) | 05:40:01Z gate CLEAR | main avail 385.444 / bal 6.443.824 (CEIL) / load1 6,07 |

- Pids launch (ps-xác-minh): marker311 6639 / marker-cũ 6640 / b2watch 6641 / autotrigger 6642 / watcher 6643 (xong 06:06:02Z) / sampler 6647 / lan-guard 8302 / driver-a3cc344b 8303 (xong 06:34:30Z). Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 311** — ghi mới landing ngay từ kit 05:39Z; 23 thư mục `tmp-round*-p3-profiles` (286–299, 303–311) trong ~/workspace, df 53G trống (65%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-312 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round311-t9/lan-guard-311.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH mười bốn đợt 297–310, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W311: đầu 05:35:51Z–05:40:01Z = 250 s (boot a3cc344b từ 05:14:59Z, kit/gate-check; lan chết từ boot trước).
- **RAM-min 311 LIVE (snapshot 06:35Z): main min 191.596 @05:45:01Z (n=56) / live min 192.844 @05:45:01Z (n=56).** Số đóng băng thuộc T10-311/T9-312. Daemon còn chạy lúc nộp: 5 daemon + lan-guard; watcher + driver xong.

## §4. FULL 310 — RAM-min / B2 #120 / live #128 / birefnet không FIRE

Script `t9-311-full310.py` (END = 05:35:51Z cuối cửa W310, không phải FREEZE — bài học F-271-T9-2), output `t9-311-full310.out` ghi 05:40Z gate CLEAR trước marker; xcheck awk độc lập khớp từng số (main n=153 min=590.212 max=6.521.620 CEILbal=0; live n=155 min=577.804 max=6.619.016 CEILbal=0; B2 502; suppressed tổng 199).
- **RAM-min 310 ĐẦY ĐỦ-trên-quan-sát = 590.212 main @04:37:51Z (n=153) / 577.804 live @05:09:38Z (n=155), 02:37:59Z–05:14:21Z, một boot 11f004e3**. Main: mean 3.248.031,5, gateA 141/153, <512k 0, <300k 0, maxavail 6.521.620 @02:45:08Z (103,66% GUARD), maxbal 6.234.036 (96,74% CEIL), **CEILbal 0**, bal==0 4, load1max 18,89, maxgap 142 s. Live: mean 3.322.397,1, gateA 143/155, <512k 0, <300k 0, maxavail 6.619.016 @04:44:38Z (105,21% GUARD), maxbal 6.207.692 (96,34% CEIL), **CEILbal 0**, bal==0 5, load1max 19,60, maxgap 119 s. Bal tại min: main 6.156.764 (95,55% CEIL), live 6.207.692 (96,34% CEIL). Pin/E-247 thuộc T5-311 phán.
- **KHÔNG KỶ LỤC** (live 577.804 cách kỷ lục live 156.960 là 420.844). Snapshot LIVE T9-310 lúc nộp (main 1.599.432/live 1.605.808 @02:59Z) — min hạ thêm nhiều sau snapshot trên phần quan sát được; đuôi mù 05:14:21Z–05:35:51Z không có dữ kiện.
- **Khoảng mù W310:** đầu 128 s (02:35:51Z–02:37:59Z); đuôi 1.290 s (05:14:21Z–05:35:51Z). Min chỉ trên mẫu quan sát được.
- **B2 #120 = 502 spike** (first 02:38:21Z, last 05:12:11Z, load1max 19,60; by boot 11f004e3: 502; by hour 02h 99/03h 314/04h 78/05h 11; top comm chrome 250/hatch 100/WebKitWebProces 58/MainThread 57/python3 14/ffmpeg 10/privsep-test-fu 5/esbuild 2/dpkg 2/exe 1/find 1/dpkg-deb 1/python 1; ps-still-top 0). Theo cửa DECODE-310 (marker driver 02:46:06Z–GO 03:37:31Z): 203 spike. W1-310 0 cửa quan sát: 0 spike ghi trong cửa, GATE-SUPPRESSED +0 (tổng 199).
- **Live #128 ĐẦY ĐỦ-trên-quan-sát = ĐẠT đề xuất** (155 mẫu, maxavail 6.619.016 = 105,21% GUARD, 5 mẫu ≥ GUARD; **tổng 13.850 + 155 = 14.005**). **Birefnet 310 KHÔNG FIRE đề xuất**: consec≥1: 5 dòng, max-consec 2 < 3; không flag mới; **tổng FIRE GIỮ 3** (parent phán).

## §5. ENOSPC / driver
- **ENOSPC boot a3cc344b = 0 tại 3 điểm, mid/close dồn** (driver launch 05:40:04Z cùng lan; relaunch 05:40:06Z headroom=30.000 cap; mid epoch 06:05:04Z defer 29 lần vì DECODE, gate-clear 06:34:07Z sau GO, mid 06:34:08Z; close 06:34:29Z — mid/close cách nhau 21 s, không giãn cách như chuẩn 3 điểm; T9 không tự phán ĐÓNG).
- **ENOSPC boot 11f004e3 = 0 tại 3 điểm mid/close dồn** (T9-310: relaunch 02:38:04Z / mid 03:38:08Z sau defer 35 lần / close 03:38:29Z — parent-310 đã phán ở §14.2). Boot(s) trước 11f004e3 không đo thuộc các đợt trước.
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 311..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-311 — T9 0 file ghi tay trong cửa, ứng viên daemon-append/cờ sampler
- Cửa theo quan sát T9: marker PRESENT đầu tiên 05:45:22Z (smoke), driver-311 đặt marker 05:50:39Z, **GO 06:33:09Z** (long/a/b/c/d att1 trên a3cc344b). S1/G1/D chi tiết thuộc P3-311 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 05:39Z–05:40Z + FULL310 05:40Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F theo tiền lệ) + cờ SAMPLER311-ON 06:06:02Z (thiết bị đo). **Ứng viên tự khai: daemon-append + cờ sampler trong cửa, chờ parent phán — không tự kết luận FINAL.**
- Phân tích FULL310 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-311 — chưa quan sát cửa tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-311 tính tới nộp. T9 không ghi tay trong cửa nào.
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 11f004e3 | uptime -s 01:53:24Z 16/12 (T9-310) | Lan 310 relaunch 02:37:59Z; mẫu cuối 05:14:21Z; ENOSPC 0 tại 3 điểm mid/close dồn |
| a3cc344b | uptime -s 05:14:59Z 16/12, boot_id a3cc344b-c4a8-4d20-9b72-60f7cb5fb020 | Lan 311 relaunch 05:40:01Z gate CLEAR; ENOSPC 0 tại 3 điểm mid/close dồn |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 311** (§6 ứng viên daemon-append/cờ sampler chờ parent phán).
- **F-299-T9-1 không tái phát:** b2watch-311 kiểm `round311-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 (§2).
- **Quota không EDQUOT đợt 311** (23 thư mục profile, df 53G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W310 MÙ 1.290 s** (lan chết sau 05:14:21Z, guard 0 RELAUNCH mười bốn đợt 297–310, guard không phải nguyên nhân cứu được) — ghi trung thực §4, min FULL310 chỉ trên quan sát.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL310 trước marker, LIMITS sau GO.
- **Birefnet 310 không FIRE (max-consec=2)** ghi trung thực §4 — verdict thuộc parent/T10. **CEILbal 310 0/0** giữ nguyên trong FULL.
- **ENOSPC a3cc344b mid/close dồn 21 s** ghi trung thực §5 — không mạo nhận 3 điểm giãn cách.
- **Mẫu đầu lan 311 bal=CEIL (6.443.824) avail 385.444** ghi trung thực §3b — thuộc cửa W311, FULL thuộc T9-312.

## §10. Handoff cho T9-312
- **FULL 311** cửa W311 = [05:35:51Z, 08:35:51Z) 16/12: RAM-min/B2 #121/live #129 (base live 14.005); đầu mù 250 s (05:35:51Z–05:40:01Z); snapshot LIVE 06:35Z: RAM-min main 191.596 @05:45:01Z (n=56)/live 192.844 @05:45:01Z (n=56), B2 270; W1-311 suppressed +0 tổng 199 tính tới nộp, chưa quan sát cửa W1. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–310 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (23 thư mục, ngưỡng ~38).
- **ENOSPC: 11f004e3 = 0 tại 3 điểm mid/close dồn; a3cc344b = 0 tại 3 điểm mid/close dồn.** Boot mới ở 312 cần driver mới khi gate CLEAR.
- **Daemon lan 311 + lan-guard đang chạy trên boot a3cc344b** (5 daemon + guard; watcher/driver xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 312: MỘT watcher duy nhất** (T9 sở hữu như 275–311; P3 không chạy watcher riêng — script P3 tồn tại nhưng không chạy đợt 311).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND311_T9_LIMITS.md` — viết sau GO, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round311-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-311 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
