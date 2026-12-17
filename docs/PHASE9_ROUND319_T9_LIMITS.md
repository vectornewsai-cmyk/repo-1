# PHASE9_ROUND319_T9_LIMITS.md — T9-319 (sampler / daemon / ENOSPC / FULL 318 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 318: RAM-min ĐẦY ĐỦ-trên-quan-sát = 122.360 main @03:54:06Z (n=158) / 137.316 live @03:54:05Z (n=158); B2 #128 = 339 spike; live #136 KHÔNG ĐẠT đề xuất trên quan sát (maxavail live 2.653.456 = 42,18% GUARD, 0 mẫu ≥ GUARD), tổng 14.674 + 158 = 14.832; birefnet 318 KHÔNG FIRE đề xuất (max-consec=0, 0 dòng consec≥1; tổng FIRE GIỮ 4 theo parent-318); CEILbal main 61 / live 61.** Cửa W318 = [02:35:51Z, 05:35:51Z) 17/12, hai boot quan sát được 96442d6f (n=47/47) + 06009125 (n=111/111). Không phá kỷ lục 87.320/126.256 (đợt 314). Mù: đầu 02:35:51Z–02:39:09Z = 198 s; khe reboot sampler main 03:25:12Z–03:27:05Z = 113 s (maxgap 113/114 s); **đuôi 05:17:09Z–05:35:51Z = 1.122 s** (mẫu main cuối 05:17:09Z / live cuối 05:17:06Z / marker-watch-318 cuối 05:17:52Z trên 06009125; boot sống quan sát được 19478f6c uptime -s 05:09:51Z — không lan nào chạy trong đuôi, lan 319 relaunch 05:39:42Z ngoài cửa).
- **W1-318 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2; marker-watch-318 0 poll W1-ACTIVE trong 474 poll, T4-318 thẩm quyền 0 cửa theo parent-318). **W1-319: 0 cửa quan sát tính tới nộp (marker-watch-319 0 poll W1-ACTIVE tính tới 06:23Z; T4-319 chưa nộp tính tới nộp), suppressed +0 tính tới nộp; nếu W1 mở sau nộp thuộc T9-320 đếm.**
- **Sampler v2 319: CHẠY, chuỗi BẬT 52 → 53 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 14/20 = 70,0% (a 5/8 + long 9/12; neo 318: 50,0%); cờ `SAMPLER319-ON` 06:01:13Z sau normal-a OK 06:01:09Z, trước pass b; watcher xong 06:01:13Z. Kiểm ps lúc launch + 05:40Z: không daemon/watcher nào chạy trước, watcher chạy duy nhất là pid 8044 của T9 (P3-319 có file watcher riêng trên đĩa nhưng không có process chạy).
- **Daemon lan 319 relaunch trên boot sống 19478f6c (uptime -s 05:09:51Z 17/12, boot_id 19478f6c-c7d4-4865-a21f-6e2bf09584f2) lúc 05:39:42Z gate CLEAR + lan-guard-319, ĐANG CHẠY lúc nộp.** Lan-guard-318 0 RELAUNCH toàn đời (2 dòng start 02:39:09Z + 03:27:05Z đều do T9 relaunch tay) và lan-guard-319 0 RELAUNCH tính tới nộp (1 dòng start 05:39:42Z do T9) — guard không cứu được lan khi boot chết (kiểm trực tiếp ps + độ tươi log, không tin guard). **Bất thường thứ tự boot: btime 19478f6c (05:09:51Z) SỚM HƠN btime c2ecdc04 (05:17:19Z, boot #342 theo parent-318) 448 s — T9 chỉ báo sự kiện đo trực tiếp, parent phán số thứ tự reboot/boot.**
- **ENOSPC: boot 19478f6c = 0 tại 3 điểm (relaunch 05:39:44Z + mid 06:17:47Z + close 06:19:53Z, driver xong 06:19:53Z; mid defer DECODE 13 lần).**
- **Gate b2watch 319: kiểm trực tiếp `round319-t4/W1-ACTIVE` + `round318-t4/W1-ACTIVE` + `round317-t4/W1-ACTIVE` + `round316-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 (05:39:52Z load1 3,64 / 05:39:57Z 3,43 / 05:40:02Z 3,15 trên 19478f6c) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 319** (mọi ghi mới landing ngay); 31 thư mục profile P3 (318: 30), df 49G trống (68%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-319: T9 0 file ghi tay trong cửa** (kit + FULL318 05:39Z–05:40Z gate CLEAR, marker PRESENT đầu tiên quan sát 05:44:02Z, GO 06:17:40Z; trong cửa chỉ daemon-append + cờ SAMPLER319-ON 06:01:13Z). Ứng viên tự khai: daemon-append + cờ sampler trong cửa, chờ parent phán.
- **F tự báo: không F mới đợt 319.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (06:17:40Z), TRƯỚC FREEZE (07:35Z), trước hạn cứng (08:35Z); T4-319 chưa nộp tính tới nộp nên W1-319 chỉ là quan sát T9 (0 poll), thẩm quyền thuộc T4-319.** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 52 → 53 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-319** (launch 05:39:42Z cùng lan 319 trên boot 19478f6c, pid 8044; script `round319-t9/early-rate-watcher319.sh`, log kit T9, cờ ở `round319-p3/`). Kiểm ps trước launch: không watcher/daemon nào đang chạy; kiểm lại 05:40Z watcher duy nhất là pid 8044 của T9. Watcher xong 06:01:13Z.
- **Early-rate 14/20 = 70,0% > 15% → CHẠY.** long OK att1 05:53:02Z, normal-a OK att1 06:01:09Z; a 5/8, long 9/12 flush ≥ 6 s → 14/20 = 70,0% (neo 318: 10/20 = 50,0%). Cờ `SAMPLER319-ON` 06:01:13Z, watcher kiểm W1 mọi đường (vòng 319..270) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 06:06:58Z, c OK att1 06:12:06Z, d OK att1 06:17:40Z, GO 06:17:40Z. Số conc thuộc P3-319 phán.
- **DECODE-319:** marker PRESENT đầu tiên quan sát 05:44:02Z, **GO 06:17:40Z** (poll PRESENT cuối 06:17:26Z, 100 poll PRESENT marker-watch-319). S1/G1/D chi tiết thuộc P3-319 phán.
- **Chuỗi BẬT:** 318 là 52 → 319 là **53 đề xuất**. Postfix thuộc P2-319, (A) thuộc P3-319.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-318/W1-319 suppressed +0

- Gate trên lan 319 (`round319-t9/b2watch-gated-319.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round319..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 319 chèn `round319-t4/W1-ACTIVE`, giữ `round318-t4/W1-ACTIVE` + `round317-t4/W1-ACTIVE` + `round316-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 05:39:52Z load1 3,64 / 05:39:57Z load1 3,43 / 05:40:02Z load1 3,15 trên 19478f6c.
- **W1-318: suppressed +0, tổng GIỮ 199** (0 cửa quan sát, 0 dòng GATE-SUPPRESSED mới).
- **W1-319: 0 cửa quan sát tính tới nộp** (marker-watch-319 0 poll W1-ACTIVE tính tới 06:23Z; T4-319 chưa nộp), suppressed **+0 tính tới nộp** (tổng vẫn 13 dòng/199). Nếu W1 mở sau nộp, suppressed thuộc T9-320 đếm.
- **B2 319 LIVE (snapshot ~06:23Z): 162 spike** từ 05:35:51Z (first 05:39:42Z, last 06:20:12Z, load1max 11,58). Số ĐẦY ĐỦ thuộc T9-320.

## §3. Daemon — lan 318 dừng sau 05:17:09Z; lan 319 trên 19478f6c + lan-guard + quota

### §3a. Lan 318 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main 05:17:09Z / live 05:17:06Z, marker-watch-318 cuối 05:17:52Z CLEAR (boot 06009125) — lan dừng theo reboot, boot sống quan sát được 19478f6c uptime -s 05:09:51Z (bất thường thứ tự so với c2ecdc04 05:17:19Z theo parent-318, xem §0/§8); **đuôi W318 mù 1.122 s** tính từ mẫu main cuối. **Lan-guard-318 0 RELAUNCH** (`round318-t9/lan-guard.log` chỉ 2 dòng start do T9 relaunch tay).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–318 (hai mươi hai đợt) và 319 cũng 0 RELAUNCH tính tới nộp — guard chết theo reboot, không cứu được lan; T9 relaunch tay, kiểm ps + độ tươi log trực tiếp.

### §3b. Lan 319 trên 19478f6c, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 319 | 19478f6c (uptime -s 05:09:51Z 17/12) | 05:39:42Z gate CLEAR | main avail 1.065.764 / bal 5.538.808 / load1 3,36 |

- Pids launch (ps-xác-minh): marker319 8041 / marker-cũ 8042 / b2watch 8043 / watcher 8044 (xong 06:01:13Z) / lan-guard 8045 / driver-19478f6c 8046 (xong 06:19:53Z) / autotrigger 8047 / sampler 8049. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 319** — ghi mới landing ngay từ kit 05:39Z; 31 thư mục `tmp-round*-p3-profiles` trong ~/workspace, df 49G trống (68%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-320 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round319-t9/lan-guard-319.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp (1 dòng start do T9 relaunch tay). **Giới hạn thật: guard 0 RELAUNCH hai mươi hai đợt 297–318, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W319: đầu 05:35:51Z–05:39:42Z = 231 s (boot 19478f6c từ 05:09:51Z, kit/gate-check; lan chết từ boot trước).
- **RAM-min 319 LIVE (snapshot ~06:23Z): main min 412.176 @05:40:42Z (n=44) / live min 412.372 @05:40:42Z (n=44).** Số đóng băng thuộc T10-319/T9-320. Daemon còn chạy lúc nộp: 5 daemon + lan-guard trên boot 19478f6c; watcher/driver xong.

## §4. FULL 318 — RAM-min / B2 #128 / live #136 không ĐẠT / birefnet không FIRE

Script `t9-319-full318.py` (END = 05:35:51Z cuối cửa W318, không phải FREEZE — bài học F-271-T9-2), output `t9-319-full318.out` ghi 05:40Z gate CLEAR trước marker; xcheck awk độc lập khớp từng số (main n=158 min=122.360 max=2.653.456 CEILbal=61; live n=158 min=137.316 max=2.653.456 CEILbal=61; B2 339; suppressed tổng 199).
- **RAM-min 318 ĐẦY ĐỦ-trên-quan-sát = 122.360 main @03:54:06Z (n=158) / 137.316 live @03:54:05Z (n=158), 02:39:09Z–05:17:09Z, hai boot 96442d6f + 06009125**. Main: mean 829.941,8, gateA 39/158, <512k 59, <300k 3, maxavail 2.653.456 @03:31:05Z (42,18% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 61**, bal==0 0, load1max 10,07, maxgap 113 s; <512k bands [1,1,1,1,2,1,13,1,3,1,21,2,1,5,5]. Live: mean 825.364,6, gateA 38/158, <512k 57, <300k 4, maxavail 2.653.456 @03:31:05Z (42,18% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 61**, bal==0 0, load1max 10,07, maxgap 114 s; <512k bands [1,2,1,1,2,1,12,1,3,24,1,1,6,1]. Bal tại min: main 5.793.724 (89,91% CEIL) / live 5.793.724 (89,91% CEIL). Per-boot: 96442d6f n=47 min main 159.436/live 166.532 CEILbal 0; 06009125 n=111 min main 122.360/live 137.316 CEILbal 61. Pin/E-247 thuộc T5-319 phán.
- Snapshot LIVE T9-318 lúc nộp (main 122.360/live 137.316, n=89/89) giữ nguyên tới cuối quan sát; đuôi mù 05:17:09Z–05:35:51Z không có dữ kiện, min thật trong đuôi không xác minh được.
- **Khoảng mù W318:** đầu 198 s (02:35:51Z–02:39:09Z); khe reboot 113/114 s; đuôi 1.122 s (05:17:09Z–05:35:51Z). Min chỉ trên mẫu quan sát được.
- **B2 #128 = 339 spike** (first 02:43:23Z, last 04:34:31Z, load1max 11,10; by boot 96442d6f 181 / 06009125 158; by hour 02h 78/03h 184/04h 77; top comm chrome 183/MainThread 51/hatch 31/ffmpeg 25/python3 23/WebKitWebProces 17/apt-get 4/privsep-test-fu 2/pgrep 1/dpkg-preconfigu 1/exe 1; ps-still-top 0). Theo cửa DECODE-318 (smoke-marker 02:41:49Z–GO 03:12:44Z): 116 spike; (driver marker 02:45:02Z–GO): 105 spike. W1-318 0 cửa quan sát: GATE-SUPPRESSED +0 (tổng 199).
- **Live #136 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT đề xuất** (158 mẫu, maxavail 2.653.456 = 42,18% GUARD, 0 mẫu ≥ GUARD; **tổng 14.674 + 158 = 14.832**). **Birefnet 318 KHÔNG FIRE đề xuất**: consec≥1: 0 dòng, max-consec 0 < 3; không flag mới; **tổng FIRE GIỮ 4** (parent-318 phán).

## §5. ENOSPC / driver
- **ENOSPC boot 19478f6c = 0 tại 3 điểm** (driver launch 05:39:42Z cùng lan; relaunch 05:39:44Z / mid 06:17:47Z / close 06:19:53Z, headroom=30.000 cap cả 3 điểm; mid DEFERRED 13x first-blocked 06:04:46Z blocked-by DECODE-MEASURING gate-clear 06:17:46Z — mid/close cách nhau 126 s; driver xong 06:19:53Z).
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 319..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-319 — T9 0 file ghi tay trong cửa, ứng viên daemon-append/cờ sampler
- Cửa theo quan sát T9: marker PRESENT đầu tiên 05:44:02Z, **GO 06:17:40Z** (long/a/b/c/d att1 trên 19478f6c, không reboot trong cửa). S1/G1/D chi tiết thuộc P3-319 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 05:39Z + FULL318 05:40Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F theo tiền lệ) + cờ SAMPLER319-ON 06:01:13Z (thiết bị đo). **Ứng viên tự khai: daemon-append + cờ sampler trong cửa, chờ parent phán — không tự kết luận FINAL.**
- Phân tích FULL318 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-319 — 0 cửa quan sát tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-319 tính tới nộp (06:23Z); T4-319 chưa nộp tính tới nộp, thẩm quyền thuộc T4-319. T9 không ghi tay trong cửa W1 nào (không có cửa quan sát).
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán. Nếu W1 mở sau nộp, T9-320 đếm suppressed.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 96442d6f | uptime -s 02:30:51Z 17/12 (T9-318) | Lan 318 relaunch 02:39:09Z; mẫu cuối main 03:25:12Z/live 03:25:11Z; ENOSPC 0 tại 3 điểm (mid defer DECODE) |
| 06009125 | uptime -s 03:25:24Z 17/12 (T9-318) | Lan 318 relaunch 03:27:05Z; mẫu cuối main 05:17:09Z/live 05:17:06Z, marker318 cuối 05:17:52Z; ENOSPC 0 tại 3 điểm |
| c2ecdc04 | btime 05:17:19Z 17/12 theo parent-318 (boot #342) | T9-319 không quan sát trực tiếp boot này |
| 19478f6c | uptime -s 05:09:51Z 17/12, boot_id 19478f6c-c7d4-4865-a21f-6e2bf09584f2 | Lan 319 relaunch 05:39:42Z gate CLEAR; ENOSPC 0 tại 3 điểm (mid defer DECODE 13x); đang sống lúc nộp; **btime sớm hơn c2ecdc04 448 s — bất thường thứ tự, parent phán** |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 319** (§6 ứng viên daemon-append/cờ sampler chờ parent phán).
- **F-299-T9-1 không tái phát:** b2watch-319 kiểm `round319-t4/W1-ACTIVE` + assert không đường trần + spike ghi load1 ≥ 3 (§2).
- **Quota không EDQUOT đợt 319** (31 thư mục profile, df 49G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W318 MÙ 1.122 s** (lan dừng sau 05:17:09Z, guard 0 RELAUNCH hai mươi hai đợt 297–318, guard không cứu được) — ghi trung thực §4, min FULL318 chỉ trên quan sát, 158/158 mẫu.
- **Bất thường thứ tự boot 19478f6c** (btime 05:09:51Z sớm hơn c2ecdc04 05:17:19Z theo parent-318) ghi trung thực §0/§8 — T9 không tự đánh số reboot/boot.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL318 trước marker, LIMITS sau GO.
- **Live #136 không ĐẠT (maxavail 42,18% GUARD) + birefnet 318 không FIRE (max-consec=0) + CEILbal 318 main 61/live 61** ghi trung thực §4 — verdict thuộc parent/T10.
- **ENOSPC mid boot 19478f6c defer DECODE 13 lần** ghi trung thực §5.
- **RAM-min LIVE 319 main 412.176/live 412.372** ghi trung thực §3b — số LIVE chưa đóng băng, FULL thuộc T9-320 phán.
- **T4-319 chưa nộp tính tới nộp** — W1-319 0 cửa chỉ là quan sát T9, không mạo nhận thẩm quyền T4.

## §10. Handoff cho T9-320
- **FULL 319** cửa W319 = [05:35:51Z 17/12, 08:35:51Z 17/12): RAM-min/B2 #129/live #137 (base live 14.832); đầu mù 231 s (05:35:51Z–05:39:42Z); snapshot LIVE ~06:23Z: RAM-min main 412.176 @05:40:42Z (n=44)/live 412.372 @05:40:42Z (n=44), B2 162; W1-319 0 cửa quan sát suppressed +0 tổng 199 tính tới nộp. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–318 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (31 thư mục, ngưỡng ~38). **Bất thường btime 19478f6c sớm hơn c2ecdc04 — chờ parent phán số thứ tự.**
- **ENOSPC: 19478f6c = 0 tại 3 điểm (mid defer 13x), driver xong 06:19:53Z.** Boot mới ở 320 cần driver mới khi gate CLEAR.
- **Daemon lan 319 + lan-guard đang chạy trên boot 19478f6c** (5 daemon + guard; watcher/driver xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 320: MỘT watcher duy nhất** (T9 sở hữu như 275–319; P3 không chạy watcher riêng).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND319_T9_LIMITS.md` — viết sau GO, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round319-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-319 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
