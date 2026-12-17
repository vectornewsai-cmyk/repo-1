# PHASE9_ROUND316_T9_LIMITS.md — T9-316 (sampler / daemon / ENOSPC / FULL 315 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 315: RAM-min ĐẦY ĐỦ-trên-quan-sát = 421.440 main @19:19:15Z (n=101) / 395.312 live @19:19:11Z (n=101); B2 #125 = 336 spike; live #133 KHÔNG ĐẠT đề xuất trên quan sát (maxavail live 2.782.080 = 44,22% GUARD, 0 mẫu ≥ GUARD), tổng 14.349 + 101 = 14.450; birefnet 315 KHÔNG FIRE đề xuất (max-consec=0, 0 dòng consec≥1; tổng FIRE GIỮ 4 theo parent-315); CEILbal 0/0.** Cửa W315 = [17:35:51Z, 20:35:51Z) 16/12, một boot quan sát được 54ee29a0 (n=101). Min nằm ở mẫu cuối quan sát được và xu hướng đang hạ — đuôi mù lớn (xem dưới), tính ĐẦY ĐỦ parent phán. Mù: đầu 17:35:51Z–17:39:09Z = 198 s; **đuôi 19:19:15Z–20:35:51Z = 4.596 s** (mẫu main cuối 19:19:15Z / live cuối 19:19:11Z / marker-watch-315 cuối 19:19:02Z trên 54ee29a0; boot kế 78772dfa btime 19:18:31Z và 740a2fac uptime -s 20:34:29Z theo hồ sơ đợt — không lan nào chạy trong đuôi).
- **W1-315 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2). W1-315 mở SAU khi T9-315 nộp: 3 cửa quan sát 18:46:00Z–18:49:41Z+ / 18:57:01Z–19:00:42Z+ / 19:01:42Z–19:05:02Z+ (35 poll marker-watch-315), B2 trong 3 cửa = 0 spike ghi, suppressed +0. **W1-316: 1 cửa quan sát tính tới nộp (12 poll 22:10:24Z–22:14:04Z), suppressed +0 tính tới nộp; nếu W1 mở thêm sau nộp thuộc T9-317 đếm.**
- **Sampler v2 316: CHẠY, chuỗi BẬT 49 → 50 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 16/20 = 80,0% (a 6/7 + long 10/13; neo 315: 70,0%); cờ `SAMPLER316-ON` 21:12:14Z sau normal-a OK 21:12:03Z, trước pass b; watcher xong 21:12:14Z. Script watcher của P3-316 tồn tại trên đĩa nhưng watcher chạy duy nhất là pid 5563 của T9 (kiểm ps lúc launch và sau pass a).
- **Daemon lan 316 relaunch trên boot sống 740a2fac (uptime -s 20:34:29Z) lúc 20:52:27Z gate CLEAR + lan-guard-316; reboot giữa DECODE sang 8374009b (uptime -s 21:22:40Z), T9 relaunch append-only 21:24:54Z khi marker DECODE còn PRESENT (0 file tay mới), ĐANG CHẠY lúc nộp.** Lan-guard 0 RELAUNCH cả 316 tính tới nộp (2 dòng start 20:52:27Z + 21:24:54Z đều do T9 relaunch tay) — guard không cứu được lan khi boot chết (kiểm trực tiếp, không tin guard).
- **ENOSPC: boot 740a2fac = 0 tại 1 điểm (relaunch 20:52:30Z; driver chết theo reboot trước mid/close); boot 8374009b = 0 tại 3 điểm giãn cách (relaunch 21:36:50Z + mid 22:01:55Z + close 22:16:57Z, driver-8374009b xong 22:16:57Z).**
- **Gate b2watch 316: kiểm trực tiếp `round316-t4/W1-ACTIVE` + `round315-t4/W1-ACTIVE` + `round314-t4/W1-ACTIVE` + `round313-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 trên cả hai boot (740a2fac 20:52:27Z load1 5,84 / 20:52:32Z 6,73; 8374009b spike tới 22:02:21Z load1 3,09) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 316** (mọi ghi mới landing ngay); 28 thư mục profile P3 (315: 27), df 51G trống (67%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-316: T9 0 file ghi tay trong cửa** (kit + FULL315 20:51Z–20:52Z gate CLEAR, marker PRESENT đầu tiên quan sát 20:56:07Z (smoke), driver-316 đặt marker 20:59:08Z, reboot 21:22:40Z giữa pass c, resume marker 21:24:38Z, GO 21:35:39Z; trong cửa chỉ daemon-append + cờ SAMPLER316-ON 21:12:14Z + relaunch append-only 21:24:54Z). Ứng viên tự khai: daemon-append + cờ sampler + relaunch append-only trong cửa, chờ parent phán.
- **F tự báo: không F mới đợt 316.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch. Một lỗi comment vô hại tự khai §9.
- **BẢN NỘP SAU GO (21:35:39Z) VÀ SAU CỬA W1-316 QUAN SÁT ĐẦU TIÊN ĐÓNG (poll cuối 22:14:04Z), TRƯỚC FREEZE (22:35Z), trước hạn cứng (23:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 49 → 50 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-316** (launch 20:52:27Z cùng lan 316 trên boot 740a2fac, pid 5563; script `round316-t9/early-rate-watcher316.sh`, log kit T9, cờ ở `round316-p3/`). Watcher xong 21:12:14Z, trước reboot.
- **Early-rate 16/20 = 80,0% > 15% → CHẠY.** long OK att1 21:04:26Z, normal-a OK att1 21:12:03Z; a 6/7, long 10/13 flush ≥ 6 s → 16/20 = 80,0% (neo 315: 14/20 = 70,0%). Cờ `SAMPLER316-ON` 21:12:14Z, watcher kiểm W1 mọi đường (vòng 316..270) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 21:17:22Z, reboot 21:22:40Z giữa pass c, c OK resume-att1 21:29:47Z, d OK resume-att1 21:35:39Z, GO 21:35:39Z. Số conc thuộc P3-316 phán.
- **DECODE-316:** marker PRESENT đầu tiên quan sát 20:56:07Z (smoke), driver-316 đặt marker 20:59:08Z, resume đặt lại marker 21:24:38Z, **GO 21:35:39Z**. S1/G1/D chi tiết thuộc P3-316 phán.
- **Chuỗi BẬT:** 315 là 49 → 316 là **50 đề xuất**. Postfix thuộc P2-316, (A) thuộc P3-316.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-315/W1-316 suppressed +0

- Gate trên lan 316 (`round316-t9/b2watch-gated-316.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round316..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 316 chèn `round316-t4/W1-ACTIVE`, giữ `round315-t4/W1-ACTIVE` + `round314-t4/W1-ACTIVE` + `round313-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 20:52:27Z load1 5,84 / 20:52:32Z load1 6,73 trên 740a2fac và tiếp tục trên 8374009b sau relaunch (spike cuối snapshot nộp 22:02:21Z load1 3,09).
- **W1-315: suppressed +0, tổng GIỮ 199** (3 cửa quan sát §0, 0 spike ghi trong cửa, 0 dòng GATE-SUPPRESSED mới).
- **W1-316: 1 cửa quan sát tính tới nộp** (12 poll 22:10:24Z–22:14:04Z, CLEAR lại 22:14:24Z theo poll kế), suppressed **+0 tính tới nộp** (tổng vẫn 13 dòng/199). Nếu W1 mở thêm sau nộp, suppressed thuộc T9-317 đếm.
- **B2 316 LIVE (snapshot ~22:28Z): 420 spike** từ 20:35:51Z (first 20:52:27Z, last 22:02:21Z; by boot 740a2fac 174 / 8374009b 246). Số ĐẦY ĐỦ thuộc T9-317.

## §3. Daemon — lan 315 dừng sau 19:19:15Z; lan 316 hai boot + lan-guard + quota

### §3a. Lan 315 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main 19:19:15Z / live 19:19:11Z, marker-watch-315 cuối 19:19:02Z CLEAR (boot 54ee29a0) — lan dừng theo reboot sang 78772dfa (btime 19:18:31Z theo hồ sơ đợt), không lan nào chạy trên 78772dfa, boot kế 740a2fac uptime -s 20:34:29Z; **đuôi W315 mù 4.596 s** tính từ mẫu main cuối. **Lan-guard-315 0 RELAUNCH** (`round315-t9/lan-guard.log` chỉ 1 dòng start 17:39:09Z do T9 relaunch tay).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–315 (mười chín đợt) và 316 cũng 0 RELAUNCH tính tới nộp — guard chết theo reboot, không cứu được lan; T9 relaunch tay, kiểm ps + độ tươi log trực tiếp.

### §3b. Lan 316 trên 740a2fac → 8374009b, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 316 | 740a2fac (uptime -s 20:34:29Z 16/12) | 20:52:27Z gate CLEAR | main avail 669.824 / bal 4.907.348 / load1 5,84 |
| 316 (relaunch) | 8374009b (uptime -s 21:22:40Z 16/12) | 21:24:54Z append-only, marker DECODE PRESENT | main avail 1.494.648 / bal 5.248.336 / load1 0,89 |

- Pids launch đầu (ps-xác-minh): marker316 5560 / marker-cũ 5561 / b2watch 5562 / watcher 5563 (xong 21:12:14Z) / lan-guard 5564 / driver-740a2fac 5565 (chết theo reboot) / autotrigger 5567 / sampler 5569. Pids relaunch 8374009b: marker316 2160 / marker-cũ 2161 / b2watch 2162 / lan-guard 2163 / autotrigger 2165 / sampler 2167; driver-8374009b 7057 (xong 22:16:57Z). Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 316** — ghi mới landing ngay từ kit 20:51Z; 28 thư mục `tmp-round*-p3-profiles` trong ~/workspace, df 51G trống (67%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-317 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round316-t9/lan-guard-316.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH mười chín đợt 297–315, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W316: đầu 20:35:51Z–20:52:27Z = 996 s (boot 740a2fac từ 20:34:29Z, kit/gate-check/FULL315; lan chết từ boot trước); khe reboot sampler 21:22:29Z–21:24:54Z = 145 s (marker-watch 21:23:11Z–21:24:54Z = 103 s; b2 spike cuối trên 740a2fac 21:23:13Z).
- **RAM-min 316 LIVE (snapshot ~22:28Z): main min 89.036 @21:27:54Z (n=95) / live min 130.452 @21:27:54Z (n=95), bal tại min 5.055.904, load1 3,84.** Số đóng băng thuộc T10-316/T9-317. Daemon còn chạy lúc nộp: 5 daemon + lan-guard trên boot 8374009b; watcher/driver xong.

## §4. FULL 315 — RAM-min / B2 #125 / live #133 không ĐẠT / birefnet không FIRE

Script `t9-316-full315.py` (END = 20:35:51Z cuối cửa W315, không phải FREEZE — bài học F-271-T9-2), output `t9-316-full315.out` ghi ~20:52Z gate CLEAR trước marker; xcheck awk độc lập khớp từng số (main n=101 min=421.440 max=2.683.896 CEILbal=0; live n=101 min=395.312 max=2.782.080 CEILbal=0; B2 336; suppressed tổng 199).
- **RAM-min 315 ĐẦY ĐỦ-trên-quan-sát = 421.440 main @19:19:15Z (n=101) / 395.312 live @19:19:11Z (n=101), 17:39:09Z–19:19:15Z, một boot 54ee29a0**. Main: mean 1.338.227,4, gateA 64/101, <512k 5, <300k 0, maxavail 2.683.896 @18:51:14Z (42,66% GUARD), maxbal 6.261.992 (97,18% CEIL), **CEILbal 0**, bal==0 0, load1max 11,44, maxgap 61 s. Live: mean 1.365.900,8, gateA 68/101, <512k 5, <300k 0, maxavail 2.782.080 @18:51:10Z (44,22% GUARD), maxbal 6.261.992 (97,18% CEIL), **CEILbal 0**, bal==0 0, load1max 12,0, maxgap 61 s. Bal tại min: main/live 6.261.992 (97,18% CEIL). Pin/E-247 thuộc T5-316 phán.
- **Min nằm ở mẫu cuối quan sát được** — snapshot LIVE T9-315 lúc nộp (main 426.952/live 462.744 @18:15:10Z, n=61) đã hạ thêm tới 421.440/395.312 ở mẫu cuối; đuôi mù 19:19:15Z–20:35:51Z không có dữ kiện, min thật trong đuôi không xác minh được.
- **Khoảng mù W315:** đầu 198 s (17:35:51Z–17:39:09Z); đuôi 4.596 s (19:19:15Z–20:35:51Z). Min chỉ trên mẫu quan sát được.
- **B2 #125 = 336 spike** (first 17:39:09Z, last 18:38:51Z, load1max 12,44; by boot 54ee29a0 336; by hour 17h 104/18h 232; top comm chrome 156/MainThread 59/WebKitWebProces 48/python3 24/hatch 23/ffmpeg 20/apt-get 3/dpkg-preconfigu 1/dpkg 1/esbuild 1; ps-still-top 0). Theo cửa DECODE-315 (smoke 17:42:09Z–GO 18:18:12Z): 154 spike; (driver marker 17:45:25Z–GO): 138 spike. W1-315 3 cửa quan sát: 0 spike ghi, GATE-SUPPRESSED +0 (tổng 199).
- **Live #133 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT đề xuất** (101 mẫu, maxavail 2.782.080 = 44,22% GUARD, 0 mẫu ≥ GUARD; **tổng 14.349 + 101 = 14.450**). **Birefnet 315 KHÔNG FIRE đề xuất**: consec≥1: 0 dòng, max-consec 0 < 3; không flag mới; **tổng FIRE GIỮ 4** (parent-315 phán).

## §5. ENOSPC / driver
- **ENOSPC boot 740a2fac = 0 tại 1 điểm** (driver launch 20:52:27Z cùng lan; relaunch 20:52:30Z headroom=30.000 cap; driver chết theo reboot 21:22:40Z trước mid/close — không mạo nhận 3 điểm).
- **ENOSPC boot 8374009b = 0 tại 3 điểm giãn cách** (driver launch 21:36:49Z sau GO gate CLEAR; relaunch 21:36:50Z / mid 22:01:55Z / close 22:16:57Z, headroom=30.000 cap cả 3 điểm; driver xong 22:16:57Z).
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 316..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-316 — T9 0 file ghi tay trong cửa, ứng viên daemon-append/cờ sampler/relaunch
- Cửa theo quan sát T9: marker PRESENT đầu tiên 20:56:07Z (smoke), driver-316 đặt marker 20:59:08Z, reboot 21:22:40Z giữa pass c, resume đặt lại marker 21:24:38Z, **GO 21:35:39Z** (long/a/b att1 trên 740a2fac; c/d resume-att1 trên 8374009b). S1/G1/D chi tiết thuộc P3-316 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 20:51Z + FULL315 ~20:52Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (driver-8374009b 21:36Z + LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F theo tiền lệ) + cờ SAMPLER316-ON 21:12:14Z (thiết bị đo) + relaunch append-only 21:24:54Z (script có sẵn, 0 file tay mới). **Ứng viên tự khai: daemon-append + cờ sampler + relaunch append-only trong cửa, chờ parent phán — không tự kết luận FINAL.**
- Phân tích FULL315 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-316 — 1 cửa quan sát, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 12 poll PRESENT trong marker-watch-316 tính tới nộp (22:10:24Z–22:14:04Z, gồm `round316-t4/W1-ACTIVE`). T9 không ghi tay trong cửa W1; LIMITS viết sau khi cửa đóng, gate CLEAR.
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán. Nếu W1 mở thêm sau nộp, T9-317 đếm suppressed.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 54ee29a0 | uptime -s 17:34:16Z 16/12 (T9-315) | Lan 315 relaunch 17:39:09Z; mẫu cuối 19:19:15Z; ENOSPC 0 tại 3 điểm (mid defer DECODE) |
| 78772dfa | btime 19:18:31Z 16/12 (hồ sơ đợt, không quan sát trực tiếp) | Không lan nào chạy; đuôi W315 mù 4.596 s |
| 740a2fac | uptime -s 20:34:29Z 16/12, boot_id 740a2fac-081b-453c-b4db-f4429f5b23aa | Lan 316 relaunch 20:52:27Z gate CLEAR; ENOSPC 0 tại 1 điểm; chết giữa DECODE pass c |
| 8374009b | uptime -s 21:22:40Z 16/12, boot_id 8374009b-73c9-40d2-94d0-f78325967aee | Lan relaunch append-only 21:24:54Z; ENOSPC 0 tại 3 điểm giãn cách |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 316** (§6 ứng viên daemon-append/cờ sampler/relaunch chờ parent phán).
- **F-299-T9-1 không tái phát:** b2watch-316 kiểm `round316-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 trên hai boot (§2).
- **Quota không EDQUOT đợt 316** (28 thư mục profile, df 51G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W315 MÙ 4.596 s** (lan dừng sau 19:19:15Z, guard 0 RELAUNCH mười chín đợt 297–315, guard không cứu được) — ghi trung thực §4, min FULL315 chỉ trên quan sát, 101 mẫu, min ở mẫu cuối.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL315 trước marker, LIMITS sau GO và sau cửa W1 quan sát đóng.
- **Live #133 không ĐẠT (maxavail 44,22% GUARD) + birefnet 315 không FIRE (max-consec=0) + CEILbal 315 0/0** ghi trung thực §4 — verdict thuộc parent/T10.
- **ENOSPC 740a2fac chỉ 1 điểm** (driver chết theo reboot) ghi trung thực §5 — không mạo nhận 3 điểm; 8374009b đủ 3 điểm giãn cách.
- **Lỗi comment vô hại tự khai:** comment đầu `t9-316-driver-8374009b.sh` ghi boot_id suffix của boot trước (sed thay tiền tố trước khi thay chuỗi đầy đủ); boot0 thật trong `driver-8374009b.out` đúng 8374009b-73c9-40d2-94d0-f78325967aee, không ảnh hưởng đo. Không sửa script đang chạy để tránh rủi ro bash đọc lại.
- **RAM-min LIVE 316 main 89.036/live 130.452 @21:27:54Z** ghi trung thực §3b — số LIVE chưa đóng băng, FULL thuộc T9-317 phán.

## §10. Handoff cho T9-317
- **FULL 316** cửa W316 = [20:35:51Z, 23:35:51Z) 16/12: RAM-min/B2 #126/live #134 (base live 14.450); đầu mù 996 s (20:35:51Z–20:52:27Z), khe reboot sampler 145 s; snapshot LIVE ~22:28Z: RAM-min main 89.036 @21:27:54Z (n=95)/live 130.452 @21:27:54Z (n=95), B2 420; W1-316 1 cửa quan sát suppressed +0 tổng 199 tính tới nộp. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–315 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (28 thư mục, ngưỡng ~38).
- **ENOSPC: 740a2fac = 0 tại 1 điểm; 8374009b = 0 tại 3 điểm giãn cách, driver xong 22:16:57Z.** Boot mới ở 317 cần driver mới khi gate CLEAR.
- **Daemon lan 316 + lan-guard đang chạy trên boot 8374009b** (5 daemon + guard; watcher/driver xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 317: MỘT watcher duy nhất** (T9 sở hữu như 275–316; P3 không chạy watcher riêng).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND316_T9_LIMITS.md` — viết sau GO và sau cửa W1 quan sát đóng, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round316-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-316 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
