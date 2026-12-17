# PHASE9_ROUND312_T9_LIMITS.md — T9-312 (sampler / daemon / ENOSPC / FULL 311 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 311: RAM-min ĐẦY ĐỦ-trên-quan-sát = 191.596 main @05:45:01Z (n=62) / 192.844 live @05:45:01Z (n=62); B2 #121 = 319 spike; live #129 ĐẠT đề xuất trên quan sát (maxavail live 6.397.036 = 101,68% GUARD, 1 mẫu ≥ GUARD), tổng 14.005 + 62 = 14.067; birefnet 311 KHÔNG FIRE đề xuất (max-consec=1 < 3, 1 dòng consec≥1; tổng FIRE GIỮ 3 đề xuất); CEILbal 1/1 (mẫu đầu lan).** Cửa W311 = [05:35:51Z, 08:35:51Z) 16/12, một boot quan sát được a3cc344b. KHÔNG KỶ LỤC live (192.844 cách kỷ lục 156.960 là 35.884). Mù: đầu 05:35:51Z–05:40:01Z = 250 s; **đuôi 06:41:24Z–08:35:51Z = 6.867 s** (mẫu cuối 06:41:24Z trên a3cc344b, reboot 06:41:02Z theo brief parent + boot mới 08:35:01Z; lan/guard chết, không ai relaunch trong cửa — min chỉ trên 62 mẫu quan sát được, parent phán tính ĐẦY ĐỦ).
- **W1-311 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2; marker-watch-311 0 poll W1-ACTIVE, poll cuối 06:41:38Z CLEAR — đuôi 06:41:38Z–08:35:51Z không quan sát được, parent phán). W1-312 chưa quan sát cửa tính tới nộp (0 poll W1-ACTIVE trong marker-watch-312).
- **Sampler v2 312: CHẠY, chuỗi BẬT 45 → 46 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 13/17 = 76,5% (a 4/6 + long 9/11; neo 311: 75,0%); cờ `SAMPLER312-ON` 09:12:55Z sau normal-a OK 09:12:48Z, trước pass b; watcher xong 09:12:55Z. Script watcher của P3-312 tồn tại trên đĩa nhưng KHÔNG chạy (kiểm ps: 0 early-rate watcher còn chạy sau 09:12Z; watcher duy nhất lúc chạy là pid 12773 của T9).
- **Daemon lan 312 relaunch trên boot sống 8be502ea (uptime -s 08:35:01Z 16/12) lúc 08:40:07Z gate CLEAR + lan-guard-312 08:40:10Z; reboot fa341ec0 (uptime -s 09:37:57Z, sau GO) giết lan, T9 relaunch tay 09:40:45Z gate CLEAR trên fa341ec0 + lan-guard 09:40:48Z, ĐANG CHẠY lúc nộp.** Lan 311 chết sau mẫu cuối 06:41:24Z (boot a3cc344b); lan-guard-311 0 RELAUNCH, lan-guard-312 0 RELAUNCH tính tới nộp — guard chết theo reboot, không cứu được lan (kiểm trực tiếp, không tin guard).
- **ENOSPC: boot 8be502ea = 0 tại 3 điểm (relaunch 08:40:20Z + mid 09:36:25Z sau defer 31 lần vì DECODE + close 09:36:48Z — mid/close dồn 23 s, KHÔNG phải 3 điểm giãn cách đều; parent phán tính ĐÓNG hay không); boot fa341ec0 = 0 tại điểm relaunch 09:40:51Z tính tới nộp (driver mới chạy, mid/close thuộc T9-313); boot a3cc344b = 0 tại 3 điểm mid/close dồn (T9-311, parent-311 đã phán).**
- **Gate b2watch 312: kiểm trực tiếp `round312-t4/W1-ACTIVE` + `round311-t4/W1-ACTIVE` + `round310-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 trên boot 8be502ea (08:40:08Z load1 4,51 / 08:40:13Z 4,15 / 08:40:18Z 3,82) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 312** (mọi ghi mới landing ngay); 24 thư mục profile P3, df 52G trống (66%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-312: T9 0 file ghi tay trong cửa** (kit + FULL311 08:39Z–08:40Z gate CLEAR, marker PRESENT đầu tiên quan sát 08:44:28Z (smoke), driver-312 đặt marker 08:48:05Z, GO 09:36:07Z; trong cửa chỉ daemon-append + cờ SAMPLER312-ON 09:12:55Z). Không ứng viên ghi-trong-cửa tự khai ngoài daemon-append/cờ sampler (chờ parent phán như tiền lệ 311).
- **F tự báo: không F mới đợt 312.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (09:36:07Z), TRƯỚC FREEZE (10:35Z), trước hạn cứng (11:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 45 → 46 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-312** (launch 08:40:07Z cùng lan 312 trên boot 8be502ea, pid 12773; script `round312-t9/early-rate-watcher312.sh`, log kit T9, cờ ở `round312-p3/`). Kiểm trực tiếp: watcher xong 09:12:55Z, 0 process early-rate-watcher còn chạy sau đó; phía P3 chỉ có script `early-rate-watcher312.sh`, không chạy.
- **Early-rate 13/17 = 76,5% > 15% → CHẠY.** long OK att1 08:53:49Z, normal-a OK att1 09:12:48Z; a 4/6, long 9/11 flush ≥ 6 s → 13/17 = 76,5% (neo 311: 15/20 = 75,0%). Cờ `SAMPLER312-ON` 09:12:55Z, watcher kiểm W1 mọi đường (vòng 312..270) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 09:20:15Z, c OK att1 09:28:09Z, d OK att1 09:36:07Z + GO 09:36:07Z. Số conc thuộc P3-312 phán.
- **DECODE-312:** marker PRESENT đầu tiên quan sát 08:44:28Z (smoke), driver-312 đặt marker 08:48:05Z, **GO 09:36:07Z** (long/a/b/c/d att1 trên 8be502ea). S1/G1/D chi tiết thuộc P3-312 phán.
- **Chuỗi BẬT:** 311 là 45 → 312 là **46 đề xuất**. Postfix thuộc P2-312, (A) thuộc P3-312.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-312 suppressed +0

- Gate trên lan 312 (`round312-t9/b2watch-gated-312.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round312..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 312 chèn `round312-t4/W1-ACTIVE`, giữ `round311-t4/W1-ACTIVE` + `round310-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 08:40:08Z load1 4,51 / 08:40:13Z 4,15 / 08:40:18Z 3,82 (boot 8be502ea) — ghi liên tục khi load1 ≥ 3.
- **W1-312: chưa quan sát cửa nào tính tới nộp** (0 poll W1-ACTIVE trong marker-watch-312); suppressed **+0, tổng GIỮ 199**. Nếu W1 mở sau nộp, suppressed thuộc T9-313 đếm.
- **B2 312 LIVE (snapshot 09:37Z): 285 spike** từ 08:35:51Z (first 08:40:08Z, last 09:35:18Z). Số ĐẦY ĐỦ thuộc T9-313.

## §3. Daemon — lan 311 chết sau 06:41:24Z; lan 312 trên 8be502ea + lan-guard + quota

### §3a. Lan 311 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main 06:41:24Z / live 06:41:23Z, spike cuối 06:41:42Z, marker-watch-311 cuối 06:41:38Z CLEAR (nhãn boot a3cc344b) — reboot 06:41:02Z (brief parent) giết cả lan lẫn guard, boot tiếp theo 08:35:01Z (8be502ea) cũng không có lan; **đuôi W311 mù 6.867 s** tính từ mẫu cuối. **Lan-guard-311 0 RELAUNCH** (`round311-t9/lan-guard.log` chỉ 1 dòng start 05:40:04Z).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–311 (mười lăm đợt liên tiếp); đợt 312 guard cũng 0 RELAUNCH tính tới nộp (1 dòng start 08:40:10Z do T9 relaunch tay) và không cứu được lan khi reboot — T9 relaunch tay 08:40:07Z, kiểm ps + độ tươi log trực tiếp.

### §3b. Lan 312 trên 8be502ea, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 312 | 8be502ea (uptime -s 08:35:01Z 16/12) | 08:40:07Z gate CLEAR | main avail 739.316 / bal 5.224.996 / load1 4,51 |

- Pids launch (ps-xác-minh): marker312 12769 / marker-cũ 12770 / b2watch 12771 / autotrigger 12772 / watcher 12773 (xong 09:12:55Z) / sampler 12775 / lan-guard 13205 / driver-8be502ea 13206 (xong 09:36:48Z). Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 312** — ghi mới landing ngay từ kit 08:39Z; 24 thư mục `tmp-round*-p3-profiles` trong ~/workspace, df 52G trống (66%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-313 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round312-t9/lan-guard-312.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH mười lăm đợt 297–311, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W312: đầu 08:35:51Z–08:40:07Z = 256 s (boot 8be502ea từ 08:35:01Z, kit/gate-check; lan chết từ boot trước).
- **RAM-min 312 LIVE (snapshot 09:37Z): main min 245.344 @09:32:11Z (n=58) / live min 300.444 @09:32:08Z (n=58).** Số đóng băng thuộc T10-312/T9-313. Daemon còn chạy lúc nộp: 5 daemon + lan-guard + driver-fa341ec0 trên boot fa341ec0 (relaunch 09:40:45Z sau reboot 09:37:57Z, mẫu đầu avail 955.876 / bal 4.807.368 / load1 2,22; khe mù 09:38:11Z–09:40:45Z = 154 s); watcher + driver-8be502ea xong.

## §4. FULL 311 — RAM-min / B2 #121 / live #129 / birefnet không FIRE

Script `t9-312-full311.py` (END = 08:35:51Z cuối cửa W311, không phải FREEZE — bài học F-271-T9-2), output `t9-312-full311.out` ghi 08:39Z gate CLEAR trước marker; xcheck awk/grep độc lập khớp từng số (main n=62 min=191.596 max=6.393.176 CEILbal=1; live n=62 min=192.844 max=6.397.036 CEILbal=1; B2 319; suppressed tổng 199).
- **RAM-min 311 ĐẦY ĐỦ-trên-quan-sát = 191.596 main @05:45:01Z (n=62) / 192.844 live @05:45:01Z (n=62), 05:40:01Z–06:41:24Z, một boot a3cc344b**. Main: mean 2.193.511,5, gateA 51/62, <512k 3, <300k 2, maxavail 6.393.176 @05:50:15Z (101,62% GUARD), maxbal 6.443.824 (100,00% CEIL), **CEILbal 1**, bal==0 2, load1max 14,97, maxgap 70 s. Live: mean 2.199.432,9, gateA 51/62, <512k 3, <300k 2, maxavail 6.397.036 @05:50:15Z (101,68% GUARD), maxbal 6.443.824 (100,00% CEIL), **CEILbal 1**, bal==0 2, load1max 14,97, maxgap 71 s. Bal tại min: 5.487.224 (85,15% CEIL) cả hai thước. Pin/E-247 thuộc T5-312 phán.
- **KHÔNG KỶ LỤC** (live 192.844 cách kỷ lục live 156.960 là 35.884). Snapshot LIVE T9-311 lúc nộp (main 191.596/live 192.844 @05:45:01Z, n=56) — min không hạ thêm trên phần quan sát được sau snapshot (n=62); đuôi mù 06:41:24Z–08:35:51Z không có dữ kiện.
- **Khoảng mù W311:** đầu 250 s (05:35:51Z–05:40:01Z); đuôi 6.867 s (06:41:24Z–08:35:51Z). Min chỉ trên mẫu quan sát được.
- **B2 #121 = 319 spike** (first 05:40:01Z, last 06:41:42Z, load1max 17,32; by boot a3cc344b: 319; by hour 05h 142/06h 177; top comm chrome 152/hatch 54/python3 40/MainThread 38/WebKitWebProces 21/ffmpeg 6/bash 3/find 3/esbuild 1/npm 1; ps-still-top 0). Theo cửa DECODE-311 (marker driver 05:50:39Z–GO 06:33:09Z): 170 spike. W1-311 0 cửa quan sát: 0 spike ghi trong cửa, GATE-SUPPRESSED +0 (tổng 199).
- **Live #129 ĐẦY ĐỦ-trên-quan-sát = ĐẠT đề xuất** (62 mẫu, maxavail 6.397.036 = 101,68% GUARD, 1 mẫu ≥ GUARD; **tổng 14.005 + 62 = 14.067**). **Birefnet 311 KHÔNG FIRE đề xuất**: consec≥1: 1 dòng, max-consec 1 < 3; không flag mới; **tổng FIRE GIỮ 3** (parent phán).

## §5. ENOSPC / driver
- **ENOSPC boot 8be502ea = 0 tại 3 điểm, mid/close dồn** (driver launch 08:40:11Z cùng lan; relaunch 08:40:20Z headroom=30.000 cap; mid epoch 09:05:11Z defer 31 lần vì DECODE, gate-clear 09:36:22Z sau GO, mid 09:36:25Z; close 09:36:48Z — mid/close cách nhau 23 s, không giãn cách như chuẩn 3 điểm; T9 không tự phán ĐÓNG).
- **ENOSPC boot a3cc344b = 0 tại 3 điểm mid/close dồn** (T9-311: relaunch 05:40:06Z / mid 06:34:08Z sau defer 29 lần / close 06:34:29Z — parent-311 đã phán). Boot(s) giữa 06:41:02Z–08:35:01Z không đo (không lan).
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 312..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-312 — T9 0 file ghi tay trong cửa, ứng viên daemon-append/cờ sampler
- Cửa theo quan sát T9: marker PRESENT đầu tiên 08:44:28Z (smoke), driver-312 đặt marker 08:48:05Z, **GO 09:36:07Z** (long/a/b/c/d att1 trên 8be502ea). S1/G1/D chi tiết thuộc P3-312 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 08:39Z–08:40Z + FULL311 08:39Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F theo tiền lệ) + cờ SAMPLER312-ON 09:12:55Z (thiết bị đo). **Ứng viên tự khai: daemon-append + cờ sampler trong cửa, chờ parent phán — không tự kết luận FINAL.**
- Phân tích FULL311 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-312 — chưa quan sát cửa tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-312 tính tới nộp. T9 không ghi tay trong cửa nào.
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| a3cc344b | uptime -s 05:14:59Z 16/12 (T9-311) | Lan 311 relaunch 05:40:01Z; mẫu cuối 06:41:24Z; ENOSPC 0 tại 3 điểm mid/close dồn |
| (giữa) | reboot 06:41:02Z theo brief parent | Không lan, không đo ENOSPC; đuôi W311 mù |
| 8be502ea | uptime -s 08:35:01Z 16/12, boot_id 8be502ea-dd30-44e9-9f03-391b3f9988a2 | Lan 312 relaunch 08:40:07Z gate CLEAR; mẫu cuối 09:38:11Z; ENOSPC 0 tại 3 điểm mid/close dồn |
| fa341ec0 | uptime -s 09:37:57Z 16/12, boot_id fa341ec0-d60d-4487-aa79-e5616dd9c125 | Reboot sau GO 09:36:07Z giết lan; T9 relaunch 09:40:45Z gate CLEAR; ENOSPC 0 tại relaunch 09:40:51Z |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 312** (§6 ứng viên daemon-append/cờ sampler chờ parent phán).
- **F-299-T9-1 không tái phát:** b2watch-312 kiểm `round312-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 (§2).
- **Quota không EDQUOT đợt 312** (24 thư mục profile, df 52G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W311 MÙ 6.867 s** (lan chết sau 06:41:24Z, guard 0 RELAUNCH mười lăm đợt 297–311, guard không phải nguyên nhân cứu được) — ghi trung thực §4, min FULL311 chỉ trên quan sát, chỉ 62 mẫu.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL311 trước marker, LIMITS sau GO.
- **Birefnet 311 không FIRE (max-consec=1)** ghi trung thực §4 — verdict thuộc parent/T10. **CEILbal 311 1/1** (mẫu đầu lan) giữ nguyên trong FULL.
- **ENOSPC 8be502ea mid/close dồn 23 s** ghi trung thực §5 — không mạo nhận 3 điểm giãn cách.
- **Mẫu đầu lan 312 avail 739.316 bal 5.224.996** ghi trung thực §3b — thuộc cửa W312, FULL thuộc T9-313.

## §10. Handoff cho T9-313
- **FULL 312** cửa W312 = [08:35:51Z, 11:35:51Z) 16/12: RAM-min/B2 #122/live #130 (base live 14.067); đầu mù 256 s (08:35:51Z–08:40:07Z); snapshot LIVE 09:37Z: RAM-min main 245.344 @09:32:11Z (n=58)/live 300.444 @09:32:08Z (n=58), B2 285; W1-312 suppressed +0 tổng 199 tính tới nộp, chưa quan sát cửa W1. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–311 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (24 thư mục, ngưỡng ~38).
- **ENOSPC: a3cc344b = 0 tại 3 điểm mid/close dồn; 8be502ea = 0 tại 3 điểm mid/close dồn; fa341ec0 = 0 tại relaunch 09:40:51Z, driver-fa341ec0 đang chạy (mid ~10:05Z/close ~10:20Z epoch, gate-defer nếu DECODE/W1).** Boot mới ở 313 cần driver mới khi gate CLEAR.
- **Daemon lan 312 + lan-guard đang chạy trên boot fa341ec0** (5 daemon + guard + driver-fa341ec0; watcher/driver-8be502ea xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 313: MỘT watcher duy nhất** (T9 sở hữu như 275–312; P3 không chạy watcher riêng — script P3 tồn tại nhưng không chạy đợt 312).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND312_T9_LIMITS.md` — viết sau GO, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round312-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-312 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
