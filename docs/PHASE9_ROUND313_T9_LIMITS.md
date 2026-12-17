# PHASE9_ROUND313_T9_LIMITS.md — T9-313 (sampler / daemon / ENOSPC / FULL 312 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 312: RAM-min ĐẦY ĐỦ-trên-quan-sát = 245.344 main @09:32:11Z (n=108) / 300.444 live @09:32:08Z (n=108); B2 #122 = 440 spike; live #130 KHÔNG ĐẠT đề xuất trên quan sát (maxavail live 2.499.884 = 39,73% GUARD, 0 mẫu ≥ GUARD), tổng 14.067 + 108 = 14.175; birefnet 312 KHÔNG FIRE đề xuất (max-consec=0, 0 dòng consec≥1; tổng FIRE GIỮ 4 theo parent-312); CEILbal 4/4.** Cửa W312 = [08:35:51Z, 11:35:51Z) 16/12, hai boot quan sát được 8be502ea + fa341ec0. KHÔNG KỶ LỤC live (300.444 cách kỷ lục 156.960 là 143.484). Mù: đầu 08:35:51Z–08:40:07Z = 256 s; khe reboot 09:38:11Z–09:40:45Z = 154 s; **đuôi 10:28:49Z–11:35:51Z = 4.022 s** (mẫu cuối 10:28:49Z trên fa341ec0, lan/guard chết, boot mới 186daf4c 11:23:24Z không có lan trong cửa — min chỉ trên 108 mẫu quan sát được, parent phán tính ĐẦY ĐỦ).
- **W1-312 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2; marker-watch-312 có 12 poll W1-ACTIVE PRESENT 10:10:51Z–10:14:31Z sau khi T9-312 nộp, 0 spike ghi trong cửa poll, suppressed không tăng — load1 không ≥ 3 trong cửa hoặc b2watch suppress trong bộ nhớ rồi không flush vì lan chết; ghi cả hai khả năng, parent phán). W1-313 chưa quan sát cửa tính tới nộp (0 poll W1-ACTIVE trong marker-watch-313).
- **Sampler v2 313: CHẠY, chuỗi BẬT 46 → 47 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 14/20 = 70,0% (a 5/7 + long 9/13; neo 312: 76,5%); cờ `SAMPLER313-ON` 12:02:31Z sau normal-a OK 12:02:19Z, trước pass b; watcher xong 12:02:31Z. Script watcher của P3-313 tồn tại trên đĩa nhưng KHÔNG chạy (kiểm ps: 0 early-rate watcher còn chạy sau 12:02Z; watcher duy nhất lúc chạy là pid 7525 của T9).
- **Daemon lan 313 relaunch trên boot sống 186daf4c (uptime -s 11:23:24Z 16/12) lúc 11:39:45Z gate CLEAR + lan-guard-313 11:39:48Z, ĐANG CHẠY lúc nộp.** Lan 312 chết sau mẫu cuối 10:28:49Z (boot fa341ec0); lan-guard-312 0 RELAUNCH, lan-guard-313 0 RELAUNCH tính tới nộp — guard chết theo reboot, không cứu được lan (kiểm trực tiếp, không tin guard).
- **ENOSPC: boot fa341ec0 = 0 tại 3 điểm giãn cách (relaunch 09:40:51Z + mid 10:05:55Z + close 10:20:57Z, driver-fa341ec0 xong 10:20:57Z); boot 186daf4c = 0 tại 3 điểm (relaunch 11:39:49Z + mid 12:21:52Z sau defer 17 lần vì DECODE + close 12:22:13Z — mid/close dồn 21 s, KHÔNG phải 3 điểm giãn cách đều; parent phán tính ĐÓNG hay không); boot 8be502ea = 0 tại 3 điểm mid/close dồn (T9-312, parent-312 đã phán ĐÃ ĐÓNG).**
- **Gate b2watch 313: kiểm trực tiếp `round313-t4/W1-ACTIVE` + `round312-t4/W1-ACTIVE` + `round311-t4/W1-ACTIVE` + `round310-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 trên boot 186daf4c (11:40:46Z load1 6,42 / 11:40:51Z 6,79 / 11:40:56Z 6,88 / 11:41:01Z 6,65 / 11:41:06Z 7,08) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 313** (mọi ghi mới landing ngay); 25 thư mục profile P3, df 52G trống (66%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-313: T9 0 file ghi tay trong cửa** (kit + FULL312 11:39Z–11:41Z gate CLEAR, marker PRESENT đầu tiên quan sát 11:44:25Z (smoke), driver-313 đặt marker 11:47:56Z, GO 12:21:34Z; trong cửa chỉ daemon-append + cờ SAMPLER313-ON 12:02:31Z). Không ứng viên ghi-trong-cửa tự khai ngoài daemon-append/cờ sampler (chờ parent phán như tiền lệ 312).
- **F tự báo: không F mới đợt 313.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (12:21:34Z), TRƯỚC FREEZE (13:35Z), trước hạn cứng (14:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 46 → 47 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-313** (launch 11:39:45Z cùng lan 313 trên boot 186daf4c, pid 7525; script `round313-t9/early-rate-watcher313.sh`, log kit T9, cờ ở `round313-p3/`). Kiểm trực tiếp: watcher xong 12:02:31Z, 0 process early-rate-watcher còn chạy sau đó; phía P3 chỉ có script `early-rate-watcher313.sh`, không chạy.
- **Early-rate 14/20 = 70,0% > 15% → CHẠY.** long OK att1 11:53:13Z, normal-a OK att1 12:02:19Z; a 5/7, long 9/13 flush ≥ 6 s → 14/20 = 70,0% (neo 312: 13/17 = 76,5%). Cờ `SAMPLER313-ON` 12:02:31Z, watcher kiểm W1 mọi đường (vòng 313..270) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 12:07:23Z, c OK att1 12:13:58Z, d OK att1 12:21:34Z + GO 12:21:34Z. Số conc thuộc P3-313 phán.
- **DECODE-313:** marker PRESENT đầu tiên quan sát 11:44:25Z (smoke), driver-313 đặt marker 11:47:56Z, **GO 12:21:34Z** (long/a/b/c/d att1 trên 186daf4c). S1/G1/D chi tiết thuộc P3-313 phán.
- **Chuỗi BẬT:** 312 là 46 → 313 là **47 đề xuất**. Postfix thuộc P2-313, (A) thuộc P3-313.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-313 suppressed +0

- Gate trên lan 313 (`round313-t9/b2watch-gated-313.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round313..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 313 chèn `round313-t4/W1-ACTIVE`, giữ `round312-t4/W1-ACTIVE` + `round311-t4/W1-ACTIVE` + `round310-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 11:40:46Z load1 6,42 / 11:40:51Z 6,79 / 11:40:56Z 6,88 / 11:41:01Z 6,65 / 11:41:06Z 7,08 (boot 186daf4c) — ghi liên tục khi load1 ≥ 3.
- **W1-313: chưa quan sát cửa nào tính tới nộp** (0 poll W1-ACTIVE trong marker-watch-313); suppressed **+0, tổng GIỮ 199**. Nếu W1 mở sau nộp, suppressed thuộc T9-314 đếm.
- **B2 313 LIVE (snapshot 12:22Z): 222 spike** từ 11:35:51Z (first 11:40:46Z, last 12:21:03Z). Số ĐẦY ĐỦ thuộc T9-314.

## §3. Daemon — lan 312 chết sau 10:28:49Z; lan 313 trên 186daf4c + lan-guard + quota

### §3a. Lan 312 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main 10:28:49Z / live 10:28:46Z, spike cuối 10:04:01Z, marker-watch-312 cuối 10:29:32Z CLEAR (nhãn boot fa341ec0) — reboot sau đó giết cả lan lẫn guard, boot tiếp theo 11:23:24Z (186daf4c) cũng không có lan trong cửa W312; **đuôi W312 mù 4.022 s** tính từ mẫu cuối. **Lan-guard-312 0 RELAUNCH** (`round312-t9/lan-guard.log` chỉ 2 dòng start 08:40:10Z + 09:40:48Z).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–312 (mười sáu đợt liên tiếp); đợt 313 guard cũng 0 RELAUNCH tính tới nộp (1 dòng start 11:39:48Z do T9 relaunch tay) và không cứu được lan khi reboot — T9 relaunch tay 11:39:45Z, kiểm ps + độ tươi log trực tiếp.

### §3b. Lan 313 trên 186daf4c, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 313 | 186daf4c (uptime -s 11:23:24Z 16/12) | 11:39:45Z gate CLEAR | main avail 800.976 / bal 6.032.892 / load1 2,78 |

- Pids launch (ps-xác-minh): marker313 7521 / marker-cũ 7522 / b2watch 7523 / autotrigger 7524 / watcher 7525 (xong 12:02:31Z) / sampler 7528 / lan-guard 7552 / driver-186daf4c 7553 (xong 12:22:13Z). Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 313** — ghi mới landing ngay từ kit 11:39Z; 25 thư mục `tmp-round*-p3-profiles` trong ~/workspace, df 52G trống (66%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-314 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round313-t9/lan-guard-313.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH mười sáu đợt 297–312, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W313: đầu 11:35:51Z–11:39:45Z = 234 s (boot 186daf4c từ 11:23:24Z, kit/gate-check; lan chết từ boot trước).
- **RAM-min 313 LIVE (snapshot 12:22Z): main min 311.488 @12:18:47Z (n=43) / live min 190.256 @12:05:45Z (n=43).** Số đóng băng thuộc T10-313/T9-314. Daemon còn chạy lúc nộp: 5 daemon + lan-guard trên boot 186daf4c; watcher + driver-186daf4c xong.

## §4. FULL 312 — RAM-min / B2 #122 / live #130 không ĐẠT / birefnet không FIRE

Script `t9-313-full312.py` (END = 11:35:51Z cuối cửa W312, không phải FREEZE — bài học F-271-T9-2), output `t9-313-full312.out` ghi 11:41Z gate CLEAR trước marker; xcheck awk độc lập khớp từng số (main n=108 min=245.344 max=2.470.252 CEILbal=4; live n=108 min=300.444 max=2.499.884 CEILbal=4; B2 440; suppressed tổng 199).
- **RAM-min 312 ĐẦY ĐỦ-trên-quan-sát = 245.344 main @09:32:11Z (n=108) / 300.444 live @09:32:08Z (n=108), 08:40:07Z–10:28:49Z, hai boot 8be502ea (n=59) + fa341ec0 (n=49)**. Main: mean 1.245.815,6, gateA 63/108, <512k 11, <300k 2, maxavail 2.470.252 @10:01:48Z (39,26% GUARD), maxbal 6.443.824 (100,00% CEIL), **CEILbal 4**, bal==0 0, load1max 10,13, maxgap 154 s. Live: mean 1.246.954,0, gateA 63/108, <512k 12, <300k 0, maxavail 2.499.884 @10:01:46Z (39,73% GUARD), maxbal 6.443.824 (100,00% CEIL), **CEILbal 4**, bal==0 0, load1max 10,13, maxgap 157 s. Bal tại min: 5.626.176 (87,31% CEIL) cả hai thước. Pin/E-247 thuộc T5-313 phán.
- **KHÔNG KỶ LỤC** (live 300.444 cách kỷ lục live 156.960 là 143.484). Snapshot LIVE T9-312 lúc nộp (main 245.344/live 300.444, n=58) — min không hạ thêm trên phần quan sát được sau snapshot (n=108); đuôi mù 10:28:49Z–11:35:51Z không có dữ kiện.
- **Khoảng mù W312:** đầu 256 s (08:35:51Z–08:40:07Z); khe reboot 154 s (09:38:11Z–09:40:45Z); đuôi 4.022 s (10:28:49Z–11:35:51Z). Min chỉ trên mẫu quan sát được.
- **B2 #122 = 440 spike** (first 08:40:08Z, last 10:04:01Z, load1max 10,40; by boot 8be502ea 285/fa341ec0 155; by hour 08h 134/09h 262/10h 44; top comm chrome 261/WebKitWebProces 62/MainThread 48/python3 33/hatch 23/ffmpeg 9/find 1/privsep-test-fu 1/esbuild 1/store 1; ps-still-top 0). Theo cửa DECODE-312 (marker driver 08:48:05Z–GO 09:36:07Z): 209 spike. W1-312 1 cửa quan sát (12 poll PRESENT 10:10:51Z–10:14:31Z): 0 spike ghi trong cửa poll, GATE-SUPPRESSED +0 (tổng 199).
- **Live #130 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT đề xuất** (108 mẫu, maxavail 2.499.884 = 39,73% GUARD, 0 mẫu ≥ GUARD; **tổng 14.067 + 108 = 14.175**). **Birefnet 312 KHÔNG FIRE đề xuất**: consec≥1: 0 dòng, max-consec 0 < 3; không flag mới; **tổng FIRE GIỮ 4** (parent-312 phán; T9-312 từng đề xuất GIỮ 3, parent thắng 4).

## §5. ENOSPC / driver
- **ENOSPC boot fa341ec0 = 0 tại 3 điểm giãn cách** (driver launch 09:40:48Z cùng lan; relaunch 09:40:51Z / mid 10:05:55Z / close 10:20:57Z, headroom=30.000 cap cả 3 điểm; driver xong 10:20:57Z trước khi lan chết 10:28:49Z).
- **ENOSPC boot 186daf4c = 0 tại 3 điểm, mid/close dồn** (driver launch 11:39:48Z cùng lan; relaunch 11:39:49Z headroom=30.000 cap; mid epoch 12:04:48Z defer 17 lần vì DECODE, gate-clear 12:21:51Z sau GO, mid 12:21:52Z; close 12:22:13Z — mid/close cách nhau 21 s, không giãn cách như chuẩn 3 điểm; T9 không tự phán ĐÓNG).
- **ENOSPC boot 8be502ea = 0 tại 3 điểm mid/close dồn** (T9-312: relaunch 08:40:20Z / mid 09:36:25Z sau defer 31 lần / close 09:36:48Z — parent-312 đã phán ĐÃ ĐÓNG).
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 313..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-313 — T9 0 file ghi tay trong cửa, ứng viên daemon-append/cờ sampler
- Cửa theo quan sát T9: marker PRESENT đầu tiên 11:44:25Z (smoke), driver-313 đặt marker 11:47:56Z, **GO 12:21:34Z** (long/a/b/c/d att1 trên 186daf4c). S1/G1/D chi tiết thuộc P3-313 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 11:39Z + FULL312 11:41Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F theo tiền lệ) + cờ SAMPLER313-ON 12:02:31Z (thiết bị đo). **Ứng viên tự khai: daemon-append + cờ sampler trong cửa, chờ parent phán — không tự kết luận FINAL.**
- Phân tích FULL312 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-313 — chưa quan sát cửa tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-313 tính tới nộp. T9 không ghi tay trong cửa nào.
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 8be502ea | uptime -s 08:35:01Z 16/12 (T9-312) | Lan 312 relaunch 08:40:07Z; mẫu cuối 09:38:11Z; ENOSPC 0 tại 3 điểm mid/close dồn |
| fa341ec0 | uptime -s 09:37:57Z 16/12 (T9-312) | Lan relaunch 09:40:45Z; mẫu cuối 10:28:49Z; ENOSPC 0 tại 3 điểm giãn cách; W1-312 12 poll 10:10:51Z–10:14:31Z |
| 186daf4c | uptime -s 11:23:24Z 16/12, boot_id 186daf4c-3b63-4a1e-8c56-174db0c7865a | Không lan trong cửa W312; lan 313 relaunch 11:39:45Z gate CLEAR; ENOSPC 0 tại 3 điểm mid/close dồn |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 313** (§6 ứng viên daemon-append/cờ sampler chờ parent phán).
- **F-299-T9-1 không tái phát:** b2watch-313 kiểm `round313-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 (§2).
- **Quota không EDQUOT đợt 313** (25 thư mục profile, df 52G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W312 MÙ 4.022 s** (lan chết sau 10:28:49Z, guard 0 RELAUNCH mười sáu đợt 297–312, guard không phải nguyên nhân cứu được) — ghi trung thực §4, min FULL312 chỉ trên quan sát, chỉ 108 mẫu.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL312 trước marker, LIMITS sau GO.
- **Live #130 không ĐẠT (maxavail 39,73% GUARD) + birefnet 312 không FIRE (max-consec=0)** ghi trung thực §4 — verdict thuộc parent/T10. **CEILbal 312 4/4** giữ nguyên trong FULL.
- **ENOSPC 186daf4c mid/close dồn 21 s** ghi trung thực §5 — không mạo nhận 3 điểm giãn cách.
- **Mẫu đầu lan 313 avail 800.976 bal 6.032.892** ghi trung thực §3b — thuộc cửa W313, FULL thuộc T9-314.

## §10. Handoff cho T9-314
- **FULL 313** cửa W313 = [11:35:51Z, 14:35:51Z) 16/12: RAM-min/B2 #123/live #131 (base live 14.175); đầu mù 234 s (11:35:51Z–11:39:45Z); snapshot LIVE 12:22Z: RAM-min main 311.488 @12:18:47Z (n=43)/live 190.256 @12:05:45Z (n=43), B2 222; W1-313 suppressed +0 tổng 199 tính tới nộp, chưa quan sát cửa W1. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–312 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (25 thư mục, ngưỡng ~38).
- **ENOSPC: 8be502ea = 0 tại 3 điểm mid/close dồn; fa341ec0 = 0 tại 3 điểm giãn cách; 186daf4c = 0 tại 3 điểm mid/close dồn 21 s, driver-186daf4c xong 12:22:13Z.** Boot mới ở 314 cần driver mới khi gate CLEAR.
- **Daemon lan 313 + lan-guard đang chạy trên boot 186daf4c** (5 daemon + guard; watcher/driver-186daf4c xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 314: MỘT watcher duy nhất** (T9 sở hữu như 275–313; P3 không chạy watcher riêng — script P3 tồn tại nhưng không chạy đợt 313).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND313_T9_LIMITS.md` — viết sau GO, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round313-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-313 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
