# PHASE9_ROUND308_T9_LIMITS.md — T9-308 (sampler / daemon / ENOSPC / FULL 307 / quota)

## §0. Verdict (parent phán FINAL ở §14.2-308)

- **FULL 307: RAM-min ĐẦY ĐỦ-trên-quan-sát = 320.192 main @17:06:31Z / 313.628 live @17:06:01Z (168/166 mẫu); B2 #117 = 549 spike; live #125 ĐẠT (maxavail 6.630.132 = 105,38% GUARD, 2 mẫu ≥ GUARD), tổng 13.443 + 166 = 13.609; birefnet 307 KHÔNG FIRE (max-consec=1, 2 dòng consec≥1; tổng FIRE GIỮ 3); CEILbal 1/0.** Cửa W307 = [14:35:51Z, 17:35:51Z) 15/12. KHÔNG KỶ LỤC live (313.628 cách kỷ lục 156.960 là 156.668). Mù: đầu 433 s (14:35:51Z–14:43:04Z); giữa reboot 15:41:36Z–15:44:24Z (maxgap 168 s); đuôi KHÔNG mù — lan sống qua hết cửa, mẫu cuối trong cửa 17:35:03Z, lan ghi tới 17:43:03Z rồi reboot 17:43:11Z.
- **W1-307 suppressed +0, tổng GIỮ 199 — khớp parent §14.2-307** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2; W1-307 0 cửa, W1-308 chưa quan sát cửa tính tới nộp: 0 poll W1-ACTIVE trong marker-watch-308).
- **Sampler v2 308: CHẠY, chuỗi BẬT 41 → 42 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 12/17 = 70,6% (a 4/6 + long 8/11); cờ `SAMPLER308-ON` 18:32:29Z sau normal-a OK 18:32:16Z, trước pass b; watcher xong 18:32:29Z. Script watcher của P3-308 tồn tại trên đĩa nhưng KHÔNG chạy (kiểm ps + không có early-rate308.log phía P3 tính tới lúc T9 launch 18:09:27Z).
- **Daemon lan 308 relaunch trên boot sống bc0490d0 (uptime -s 17:43:11Z) lúc 18:09:27Z + lan-guard-308 18:09:30Z, ĐANG CHẠY lúc nộp.** Lan 307 chết theo reboot 17:43:11Z (mẫu cuối 17:43:03Z, sau END W307 nên đuôi không mù); lan-guard-307 0 RELAUNCH. Relaunch 308 xảy ra khi marker DECODE PRESENT (smoke xong ~18:06Z, marker long đặt 18:07:20Z, hai lần gate-check `|| exit 1` chặn ghi tay trước đó) — append-only vào log dùng chung + log daemon mới trong kit, tự khai ứng viên §6.
- **ENOSPC: boot bc0490d0 = 0 tại 3 điểm dồn sau defer (relaunch 19:07:34Z + mid 19:07:41Z + close 19:07:44Z, driver chờ gate 58 lần từ 18:09:30Z tới GO — mid/close epoch đã qua nên 3 probe dồn, KHÔNG phải 3 điểm giãn cách; parent phán tính ĐÓNG hay không); boot 796822de = 0 tại 3 điểm giãn cách (relaunch 15:58:01Z + mid 16:23:05Z + close 16:38:09Z, driver-307); boot 9d3ee1eb = 0 tại 1 điểm.**
- **Gate b2watch 308: kiểm trực tiếp `round308-t4/W1-ACTIVE` + `round307-t4/W1-ACTIVE` + `round306-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 (18:10:29Z load1 19,90 boot bc0490d0, ghi liên tục tới lúc nộp 19:08:10Z load1 7,20) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 308** (mọi ghi mới landing ngay); 20 thư mục profile P3 (286–299, 303–308), df 55G trống (64%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-308: T9 0 file ghi tay trong cửa** (kit tạo 18:00Z–18:01Z gate CLEAR trước marker long 18:07:20Z; trong cửa chỉ daemon-append + relaunch lan 18:09:27Z + cờ SAMPLER308-ON 18:32:29Z; GO 19:06:36Z). Ứng viên tự khai §6.
- **F tự báo: không F mới đợt 308 ngoài ứng viên relaunch-trong-cửa tự khai §6** (parent phán caveat/F). Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (19:06:36Z), TRƯỚC FREEZE (19:35Z), trước hạn cứng (20:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 41 → 42 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-308** (launch 18:09:27Z cùng lan 308 trên boot bc0490d0, pid 12739; script `round308-t9/early-rate-watcher308.sh`, log kit T9, cờ ở `round308-p3/`). Kiểm trực tiếp lúc nộp: watcher xong 18:32:29Z, 0 process early-rate-watcher còn chạy; phía P3 chỉ có script, không log watcher P3.
- **Early-rate 12/17 = 70,6% > 15% → CHẠY.** long OK att1 18:13:20Z, normal-a OK att1 18:32:16Z; a 4/6, long 8/11 flush ≥ 6 s → 12/17 = 70,6% (neo 307: 5/17 = 29,4%). Cờ `SAMPLER308-ON` 18:32:29Z, watcher kiểm W1 trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 18:46:30Z, c OK att1 18:57:08Z, d OK att1 19:06:35Z + GO 19:06:36Z. Số conc thuộc P3-308 phán.
- **DECODE-308:** smoke marker tới ~18:06Z, driver-308 đặt marker 18:07:20Z, **GO 19:06:36Z** (long/a/b/c/d att1 trên bc0490d0). S1/G1/D chi tiết thuộc P3-308 phán.
- **Chuỗi BẬT:** 307 là 41 → 308 là **42 đề xuất**. Postfix thuộc P2-308, (A) thuộc P3-308.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-308 suppressed +0

- Gate trên lan 308 (`round308-t9/b2watch-gated-308.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round308..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 308 chèn `round308-t4/W1-ACTIVE`, giữ `round307-t4/W1-ACTIVE` + `round306-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 18:10:29Z load1 19,90 / 18:10:34Z 18,71 / 18:10:39Z 18,65 (boot bc0490d0) và còn ghi 19:08:05Z load1 7,21 / 19:08:10Z 7,20 lúc nộp — ghi liên tục khi load1 ≥ 3.
- **W1-308: chưa quan sát cửa nào tính tới nộp** (0 poll W1-ACTIVE trong marker-watch-308); suppressed **+0, tổng GIỮ 199**. Nếu W1 mở sau nộp, suppressed thuộc T9-309 đếm.
- **B2 308 LIVE (snapshot 19:08Z): 207 spike** từ 17:35:51Z. Số ĐẦY ĐỦ thuộc T9-309.

## §3. Daemon — lan 307 chết theo reboot 17:43:11Z; lan 308 trên bc0490d0 + lan-guard + quota

### §3a. Lan 307 dừng sau cửa, guard 0 RELAUNCH
- Mẫu cuối main/live 17:43:03Z / marker-watch-307 cuối 17:43:36Z (nhãn boot 796822de) — **sau** END W307 17:35:51Z nên đuôi W307 không mù. **Lan-guard-307 0 RELAUNCH** (`round307-t9/lan-guard.log` chỉ 2 dòng start hai boot) — guard chết theo reboot 17:43:11Z → bc0490d0; 0 daemon T9 lúc đợt 308 mở (kiểm ps 17:50Z–17:54Z).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–307 (mười một đợt liên tiếp); đợt 308 guard cũng 0 RELAUNCH tính tới nộp (1 dòng start) và không cứu được lan khi reboot — T9 relaunch tay 18:09:27Z.

### §3b. Lan 308 trên bc0490d0, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 308 | bc0490d0 (uptime -s 17:43:11Z) | 18:09:27Z (marker DECODE PRESENT, append-only, tự khai §6) | main avail 2.971.732 / bal 2.275.644 / load1 34,61 |

- Pids launch (ps-xác-minh): marker308 12734 / marker-cũ 12735 / b2watch 12736 / autotrigger 12737 / watcher 12739 (xong 18:32:29Z) / sampler 12741 / lan-guard 12769 / driver-bc0490d0 12770 (xong 19:07:44Z). Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 308** — ghi mới landing ngay từ kit 18:00Z; 20 thư mục `tmp-round*-p3-profiles` (286–299, 303–308) trong ~/workspace, df 55G trống (64%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-309 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round308-t9/lan-guard-308.sh` (setsid/nohup, start 18:09:30Z) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH mười một đợt 297–307, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W308: đầu 17:35:51Z–18:09:27Z = 2.016 s main/live (reboot 17:43:11Z + kit/gate chờ DECODE smoke/long).
- **RAM-min 308 LIVE (snapshot 19:08Z): main min 947.828 @18:45:26Z (n=66) / live min 1.095.572 @18:45:25Z (n=66); CEILbal 0/0.** Số đóng băng thuộc T10-308/T9-309. Daemon còn chạy lúc nộp: 5 daemon + lan-guard; watcher + driver xong.

## §4. FULL 307 — RAM-min / B2 #117 / live #125 / birefnet không FIRE

Script `t9-308-full307.py` (END = 17:35:51Z cuối cửa W307, không phải FREEZE — bài học F-271-T9-2), output `t9-308-full307.out` ghi 19:07Z gate CLEAR sau GO 19:06:36Z; xcheck awk độc lập khớp từng số (main n=168 min=320.192 max=6.603.912 CEILbal=1; live n=166 min=313.628 max=6.630.132 CEILbal=0; B2 549; suppressed tổng 199).
- **RAM-min 307 ĐẦY ĐỦ-trên-quan-sát = 320.192 main @17:06:31Z / 313.628 live @17:06:01Z (168/166 mẫu, 14:43:04Z–17:35:03Z cả hai; hai boot 9d3ee1eb n=58/58 + 796822de n=110/108)**. Main: mean 3.044.260,5, gateA 160/168, <512k 4, <300k 0, maxavail 6.603.912 @15:47:24Z (104,97% GUARD), maxbal 6.443.824 (100,00% CEIL), **CEILbal 1**, load1max 47,78, maxgap 168 s. Live: mean 3.058.020,1, gateA 159/166, <512k 3, <300k 0, maxavail 6.630.132 @17:07:01Z (105,38% GUARD), **CEILbal 0**, load1max 47,78, maxgap 168 s. Bal tại min main: 6.443.824 (100,00% CEIL — mẫu CEILbal duy nhất); live min bal 6.437.248 (99,90%). Pin/E-247 thuộc T5-308 phán.
- **KHÔNG KỶ LỤC** (live 313.628 cách kỷ lục live 156.960 là 156.668). Snapshot LIVE T9-307 lúc nộp (main 1.127.032/live 1.125.980 @15:06:52Z) — min hạ sâu sau snapshot, cả hai boot-796822de buổi chiều.
- **Khoảng mù W307:** đầu 433 s; giữa reboot 168 s; đuôi 0 (lan sống qua END tới 17:43:03Z). Min chỉ trên mẫu quan sát được.
- **B2 #117 = 549 spike** (first 14:47:46Z, last 17:24:02Z, load1max 98,44; by boot 9d3ee1eb: 187, 796822de: 362; by hour 14h 78/15h 180/16h 275/17h 16; top comm chrome 241/hatch 115/MainThread 83/WebKitWebProces 39/ffmpeg 30/python3 23/store 7/apt-get 6/find 2/dpkg-deb 1/dpkg-preconfigu 1/privsep-test-fu 1; ps-still-top 0). Theo cửa DECODE-307 (D1 14:51:15Z–reboot 15:41:19Z; D2 15:44:42Z–GO 15:57:31Z): D1 158, D2 60 spike. W1-307 0 cửa: 0 spike ghi trong cửa, GATE-SUPPRESSED +0 (tổng 199).
- **Live #125 ĐẦY ĐỦ-trên-quan-sát = ĐẠT** (166 mẫu, maxavail 6.630.132 = 105,38% GUARD, 2 mẫu ≥ GUARD; **tổng 13.443 + 166 = 13.609**). **Birefnet 307 KHÔNG FIRE**: consec≥1: 2 dòng, max-consec 1 < 3; không flag mới; **tổng FIRE GIỮ 3** (parent phán).

## §5. ENOSPC / driver
- **ENOSPC boot 796822de = 0 tại 3 điểm giãn cách** (relaunch 15:58:01Z + mid 16:23:05Z + close 16:38:09Z, driver-307 — đủ 3/3 trên đĩa, parent/T2 phán ĐÓNG). Boot 9d3ee1eb = 0 tại 1 điểm (T9-307).
- **ENOSPC boot bc0490d0 = 0 tại 3 điểm dồn** (driver launch 18:09:30Z cùng lan, wait_gate defer 58 lần vì DECODE, gate-clear 19:07:31Z sau GO; relaunch 19:07:34Z + mid 19:07:41Z + close 19:07:44Z — mid/close epoch tính từ launch đã qua nên probe dồn 13 s, không giãn cách như chuẩn 3 điểm; T9 không tự phán ĐÓNG).
- **ENOSPC neo cũ:** ac2d010b = 0 (3/3) ĐÃ ĐÓNG (T9-305); set cũ giữ nguyên.
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 308..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-308 — T9 0 file ghi tay trong cửa, ứng viên relaunch tự khai
- Cửa theo driver-308: smoke marker tới ~18:06Z, driver marker 18:07:20Z, **GO 19:06:36Z** (long/a/b/c/d att1 trên bc0490d0). S1/G1/D chi tiết thuộc P3-308 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 18:00Z–18:01Z, gate CLEAR từng lần `|| exit 1`; hai lần launch bị gate chặn 18:02Z–18:07Z không ghi gì) hoặc sau GO (FULL307 + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F), cờ SAMPLER308-ON 18:32:29Z (thiết bị đo), **relaunch lan 18:09:27Z khi marker PRESENT** theo tiền lệ handoff §10-307 (boot chết/lan dừng thì relaunch append-only ngay cả khi marker PRESENT) — log dùng chung append-only, nhưng 3 log daemon mới trong kit (marker-watch.log, lan-guard.log, early-rate308.log) birth trong cửa; driver-bc0490d0.out birth sau GO (wait_gate). **Tự khai ứng viên ghi-trong-cửa họ daemon-append/relaunch, parent phán caveat/F.** Lý do không chờ GO: watcher phải chạy trước normal-a OK để sampler bao b/c/d (chuỗi BẬT), lan mù đầu cửa đã 2.016 s.
- Phân tích FULL307 chạy sau GO; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-308 — chưa quan sát cửa tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-308 tính tới nộp. T9 không ghi tay trong cửa nào.
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 9d3ee1eb | uptime -s 12:57:39Z 15/12 (T9-307) | ENOSPC 0 tại 1 điểm; chết 15:41:19Z |
| 796822de | uptime -s 15:41:19Z; log nhãn boot này tới 17:43:36Z | Lan 307 sống qua hết W307; ENOSPC 0 tại 3 điểm giãn cách; chết 17:43:11Z |
| bc0490d0 | uptime -s 17:43:11Z, boot_id bc0490d0-a2c8-4653-b068-a3a74516fc37 | Lan 308 relaunch 18:09:27Z; ENOSPC 0 tại 3 điểm dồn sau defer |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Ứng viên tự khai §6:** relaunch lan 18:09:27Z trong cửa DECODE (3 log daemon mới birth trong cửa) — không tự kết luận F/caveat, parent phán. Ngoài ứng viên này không F mới đợt 308.
- **F-299-T9-1 không tái phát:** b2watch-308 kiểm `round308-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 (§2).
- **Quota không EDQUOT đợt 308** (20 thư mục profile, df 55G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W307 KHÔNG mù** (lan sống tới 17:43:03Z, sau END 17:35:51Z); lan-guard 0 RELAUNCH mười một đợt 297–307, guard không phải nguyên nhân.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật cùng lệnh (2 lần bị chặn, 0 ghi); FULL307 sau GO.
- **Birefnet 307 không FIRE (max-consec=1)** ghi trung thực §4 — verdict thuộc parent/T10. **CEILbal 307 1/0** (main 1 mẫu chạm trần tại min) giữ nguyên trong FULL.
- **ENOSPC bc0490d0 3 probe dồn** ghi trung thực §5 — không mạo nhận 3 điểm giãn cách.

## §10. Handoff cho T9-309
- **FULL 308** cửa W308 = [17:35:51Z, 20:35:51Z) 15/12: RAM-min/B2 #118/live #126 (base live 13.609); đầu mù 2.016 s (17:35:51Z–18:09:27Z); snapshot LIVE 19:08Z: RAM-min main 947.828 @18:45:26Z (n=66)/live 1.095.572 @18:45:25Z (n=66), CEILbal 0/0, B2 207; W1-308 suppressed +0 tổng 199 tính tới nộp, chưa quan sát cửa W1. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–307 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (20 thư mục, ngưỡng ~38).
- **ENOSPC: 9d3ee1eb = 0 tại 1 điểm; 796822de = 0 tại 3 điểm giãn cách; bc0490d0 = 0 tại 3 điểm dồn sau defer (driver xong 19:07:44Z); ac2d010b = 0 (3/3) đã đóng.** Boot mới ở 309 cần driver mới khi gate CLEAR; nếu bc0490d0 còn sống, cân nhắc driver giãn cách thật.
- **Daemon lan 308 + lan-guard đang chạy trên boot bc0490d0** (5 daemon + guard; watcher/driver xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 309: MỘT watcher duy nhất** (T9 sở hữu như 275–308; P3 không chạy watcher riêng — script P3 tồn tại nhưng không chạy đợt 308).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND308_T9_LIMITS.md` — viết sau GO, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round308-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-308 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
