# PHASE9_ROUND315_T9_LIMITS.md — T9-315 (sampler / daemon / ENOSPC / FULL 314 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 314: RAM-min ĐẦY ĐỦ-trên-quan-sát = 87.320 main @14:55:01Z (n=101) / 126.256 live @14:55:00Z (n=101); B2 #124 = 259 spike; live #132 KHÔNG ĐẠT đề xuất trên quan sát (maxavail live 2.688.348 = 42,73% GUARD, 0 mẫu ≥ GUARD), tổng 14.248 + 101 = 14.349; birefnet 314 KHÔNG FIRE đề xuất (max-consec=0, 0 dòng consec≥1; tổng FIRE GIỮ 4 theo parent-314); CEILbal 4/4.** Cửa W314 = [14:35:51Z, 17:35:51Z) 16/12, hai boot quan sát được 041842c6 (n=33) + 1e5edbca (n=68). **Live 126.256 THẤP HƠN kỷ lục live FULL trước 156.960 là 30.704 trên phần quan sát được — kỷ lục mới hay không parent phán** (đuôi mù lớn, xem dưới). Mù: đầu 14:35:51Z–14:39:00Z = 189 s; khe reboot 15:11:01Z–15:11:31Z = 30 s; **đuôi 16:18:36Z–17:35:51Z = 4.635 s** (mẫu main cuối 16:18:36Z / live cuối 16:18:32Z / marker-watch-314 cuối 16:18:44Z trên 1e5edbca, lan dừng sau đó, boot mới 54ee29a0 uptime -s 17:34:16Z — min chỉ trên 101 mẫu quan sát được, parent phán tính ĐẦY ĐỦ).
- **W1-314 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2). W1-315: 0 poll W1-ACTIVE trong marker-watch-315 tính tới nộp (~18:40Z), suppressed +0 tính tới nộp; nếu W1 mở sau nộp thuộc T9-316 đếm.
- **Sampler v2 315: CHẠY, chuỗi BẬT 48 → 49 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 14/20 = 70,0% (a 5/8 + long 9/12; neo 314: 71,4%); cờ `SAMPLER315-ON` 17:57:10Z sau normal-a OK 17:56:59Z, trước pass b; watcher xong 17:57:10Z. Script watcher của P3-315 tồn tại trên đĩa nhưng watcher chạy là pid 7422 của T9 (kiểm ps lúc launch).
- **Daemon lan 315 relaunch trên boot sống 54ee29a0 (uptime -s 17:34:16Z 16/12) lúc 17:39:09Z gate CLEAR + lan-guard-315 17:39:09Z, ĐANG CHẠY lúc nộp.** Lan 314 dừng sau mẫu cuối 16:18:36Z trên 1e5edbca (boot #334 đã chết theo brief; thời điểm chết chính xác không quan sát được); lan-guard-314 0 RELAUNCH, lan-guard-315 0 RELAUNCH tính tới nộp — guard không cứu được lan khi boot chết/lan dừng (kiểm trực tiếp, không tin guard).
- **ENOSPC: boot 54ee29a0 = 0 tại 3 điểm (relaunch 17:39:12Z + mid 18:18:15Z sau defer 14 lần vì DECODE + close 18:19:19Z, driver-54ee29a0 xong 18:19:19Z; mid/close cách nhau 64 s do defer — parent phán tính giãn cách).** ENOSPC 314 theo parent-314: #334 ĐÃ ĐÓNG; 041842c6 0 tại 1 điểm, 1e5edbca 0 tại 3 điểm giãn cách (T9-314).
- **Gate b2watch 315: kiểm trực tiếp `round315-t4/W1-ACTIVE` + `round314-t4/W1-ACTIVE` + `round313-t4/W1-ACTIVE` + `round312-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 trên boot 54ee29a0 (17:39:09Z load1 6,69 / 17:39:14Z 6,32 / 17:39:19Z 5,81 … 17:40:50Z 3,15) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 315** (mọi ghi mới landing ngay); 27 thư mục profile P3 (314: 26), df 51G trống (67%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-315: T9 0 file ghi tay trong cửa** (kit + FULL314 17:38Z–17:39Z gate CLEAR, marker PRESENT đầu tiên quan sát 17:42:09Z (smoke), driver-315 đặt marker 17:45:25Z, GO 18:18:12Z; trong cửa chỉ daemon-append + cờ SAMPLER315-ON 17:57:10Z). Không ứng viên ghi-trong-cửa tự khai ngoài daemon-append/cờ sampler (chờ parent phán như tiền lệ 314).
- **F tự báo: không F mới đợt 315.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (18:18:12Z), TRƯỚC FREEZE (19:35Z), trước hạn cứng (20:35Z); W1-315 chưa mở tính tới nộp.** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 48 → 49 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-315** (launch 17:39:09Z cùng lan 315 trên boot 54ee29a0, pid 7422; script `round315-t9/early-rate-watcher315.sh`, log kit T9, cờ ở `round315-p3/`). Watcher xong 17:57:10Z.
- **Early-rate 14/20 = 70,0% > 15% → CHẠY.** long OK att1 17:50:41Z, normal-a OK att1 17:56:59Z; a 5/8, long 9/12 flush ≥ 6 s → 14/20 = 70,0% (neo 314: 15/21 = 71,4%). Cờ `SAMPLER315-ON` 17:57:10Z, watcher kiểm W1 mọi đường (vòng 315..270) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 18:04:16Z, c OK att1 18:12:08Z, d OK att1 18:18:12Z, GO 18:18:12Z. Số conc thuộc P3-315 phán.
- **DECODE-315:** marker PRESENT đầu tiên quan sát 17:42:09Z (smoke), driver-315 đặt marker 17:45:25Z, **GO 18:18:12Z** (long/a/b/c/d att1 trên 54ee29a0). S1/G1/D chi tiết thuộc P3-315 phán.
- **Chuỗi BẬT:** 314 là 48 → 315 là **49 đề xuất**. Postfix thuộc P2-315, (A) thuộc P3-315.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-314/W1-315 suppressed +0

- Gate trên lan 315 (`round315-t9/b2watch-gated-315.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round315..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 315 chèn `round315-t4/W1-ACTIVE`, giữ `round314-t4/W1-ACTIVE` + `round313-t4/W1-ACTIVE` + `round312-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 17:39:09Z load1 6,69 / 17:39:14Z 6,32 / 17:39:19Z 5,81 và tiếp tục khi load1 ≥ 3 (17:40:40Z 3,19 / 17:40:45Z 3,34 / 17:40:50Z 3,15; snapshot nộp spike cuối 18:38:51Z load1 3,01).
- **W1-314: suppressed +0, tổng GIỮ 199** (T9 quan sát 1 cửa 15:50:02Z–16:02:43Z; T4 thẩm quyền 3 cửa theo parent-314; 0 dòng GATE-SUPPRESSED mới).
- **W1-315: 0 poll W1-ACTIVE tính tới nộp**, suppressed **+0 tính tới nộp** (tổng vẫn 13 dòng/199). Nếu W1 mở sau nộp, suppressed thuộc T9-316 đếm.
- **B2 315 LIVE (snapshot ~18:39Z): 336 spike** từ 17:35:51Z (first 17:39:09Z, last 18:38:51Z). Số ĐẦY ĐỦ thuộc T9-316.

## §3. Daemon — lan 314 dừng sau 16:18:36Z; lan 315 trên 54ee29a0 + lan-guard + quota

### §3a. Lan 314 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main 16:18:36Z / live 16:18:32Z, marker-watch-314 cuối 16:18:44Z CLEAR (boot 1e5edbca) — lan dừng sau đó, boot #334 đã chết (brief), boot mới 54ee29a0 uptime -s 17:34:16Z; **đuôi W314 mù 4.635 s** tính từ mẫu main cuối. **Lan-guard-314 0 RELAUNCH** (`round314-t9/lan-guard.log` chỉ 2 dòng start 14:39:00Z + 15:11:31Z do T9 relaunch tay).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–314 (mười tám đợt liên tiếp theo T9-314 là mười bảy đợt 297–313 cộng 314); đợt 315 guard cũng 0 RELAUNCH tính tới nộp (1 dòng start 17:39:09Z) và không cứu được lan khi boot chết — T9 relaunch tay, kiểm ps + độ tươi log trực tiếp.

### §3b. Lan 315 trên 54ee29a0, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 315 | 54ee29a0 (uptime -s 17:34:16Z 16/12) | 17:39:09Z gate CLEAR | main avail 1.021.556 / bal 4.459.244 / load1 6,69 |

- Pids launch (ps-xác-minh): marker315 7419 / marker-cũ 7420 / b2watch 7421 / watcher 7422 (xong 17:57:10Z) / lan-guard 7423 / driver-54ee29a0 7424 (xong 18:19:19Z) / sampler 7427 / autotrigger 7426. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 315** — ghi mới landing ngay từ kit 17:38Z; 27 thư mục `tmp-round*-p3-profiles` trong ~/workspace, df 51G trống (67%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-316 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round315-t9/lan-guard-315.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH mười tám đợt 297–314, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W315: đầu 17:35:51Z–17:39:09Z = 198 s (boot 54ee29a0 từ 17:34:16Z, kit/gate-check/FULL314; lan chết từ boot trước).
- **RAM-min 315 LIVE (snapshot ~18:39Z): main min 426.952 @18:15:10Z (n=61) / live min 462.744 @18:15:10Z (n=61).** Số đóng băng thuộc T10-315/T9-316. Daemon còn chạy lúc nộp: 5 daemon + lan-guard trên boot 54ee29a0; watcher/driver xong.

## §4. FULL 314 — RAM-min / B2 #124 / live #132 không ĐẠT / birefnet không FIRE

Script `t9-315-full314.py` (END = 17:35:51Z cuối cửa W314, không phải FREEZE — bài học F-271-T9-2), output `t9-315-full314.out` ghi 17:38Z gate CLEAR trước marker; xcheck awk độc lập khớp từng số (main n=101 min=87.320 max=2.616.312 CEILbal=4; live n=101 min=126.256 max=2.688.348 CEILbal=4; B2 259; suppressed tổng 199).
- **RAM-min 314 ĐẦY ĐỦ-trên-quan-sát = 87.320 main @14:55:01Z (n=101) / 126.256 live @14:55:00Z (n=101), 14:39:00Z–16:18:36Z, hai boot 041842c6 (n=33, min main 87.320/live 126.256) + 1e5edbca (n=68, min main 228.652 @15:15:31Z/live 220.484 @15:15:31Z)**. Main: mean 1.167.136,1, gateA 56/101, <512k 10, <300k 3, maxavail 2.616.312 @15:39:35Z (41,59% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 4**, bal==0 0, load1max 15,46, maxgap 61 s. Live: mean 1.196.480,4, gateA 59/101, <512k 10, <300k 4, maxavail 2.688.348 @15:39:32Z (42,73% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 4**, bal==0 0, load1max 15,94, maxgap 61 s. Bal tại min: main/live 5.237.208 (81,27% CEIL). Pin/E-247 thuộc T5-315 phán.
- **Live 126.256 thấp hơn kỷ lục live FULL trước 156.960 là 30.704 trên quan sát** — kỷ lục mới hay không parent phán vì đuôi mù 4.635 s. Snapshot LIVE T9-314 lúc nộp (main 87.320/live 126.256, n=82) — min không hạ thêm trên phần quan sát được sau snapshot (n=101); đuôi mù 16:18:36Z–17:35:51Z không có dữ kiện.
- **Khoảng mù W314:** đầu 189 s (14:35:51Z–14:39:00Z); khe reboot 30 s (15:11:01Z–15:11:31Z); đuôi 4.635 s (16:18:36Z–17:35:51Z). Min chỉ trên mẫu quan sát được.
- **B2 #124 = 259 spike** (first 14:39:38Z, last 15:43:53Z, load1max 15,94; by boot 041842c6 79 / 1e5edbca 180; by hour 14h 32/15h 227; top comm chrome 128/WebKitWebProces 57/hatch 20/apt-get 14/ffmpeg 13/python3 11/MainThread 10/privsep-test-fu 2/esbuild 2/ffprobe 1/dpkg-preconfigu 1; ps-still-top 0). Theo cửa DECODE-314 (marker driver 14:46:43Z–GO 15:17:34Z): 91 spike. W1-314 cửa T9 quan sát 15:50:02Z–16:02:43Z: 0 spike, GATE-SUPPRESSED +0 (tổng 199).
- **Live #132 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT đề xuất** (101 mẫu, maxavail 2.688.348 = 42,73% GUARD, 0 mẫu ≥ GUARD; **tổng 14.248 + 101 = 14.349**). **Birefnet 314 KHÔNG FIRE đề xuất**: consec≥1: 0 dòng, max-consec 0 < 3; không flag mới; **tổng FIRE GIỮ 4** (parent-314 phán).

## §5. ENOSPC / driver
- **ENOSPC boot 54ee29a0 = 0 tại 3 điểm** (driver launch 17:39:09Z cùng lan; relaunch 17:39:12Z / mid 18:18:15Z sau defer 14 lần vì DECODE (first-blocked 18:04:13Z, gate-clear 18:18:14Z) / close 18:19:19Z, headroom=30.000 cap cả 3 điểm; mid/close cách 64 s — parent phán tính giãn cách; driver xong 18:19:19Z).
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 315..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-315 — T9 0 file ghi tay trong cửa, ứng viên daemon-append/cờ sampler
- Cửa theo quan sát T9: marker PRESENT đầu tiên 17:42:09Z (smoke), driver-315 đặt marker 17:45:25Z, **GO 18:18:12Z** (long/a/b/c/d att1 trên 54ee29a0). S1/G1/D chi tiết thuộc P3-315 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 17:38Z + FULL314 17:38Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F theo tiền lệ) + cờ SAMPLER315-ON 17:57:10Z (thiết bị đo). **Ứng viên tự khai: daemon-append + cờ sampler trong cửa, chờ parent phán — không tự kết luận FINAL.**
- Phân tích FULL314 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-315 — 0 poll tính tới nộp, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-315 tính tới nộp (~18:40Z). T9 không ghi tay trong cửa W1 nào tính tới nộp; LIMITS viết sau GO, gate CLEAR.
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán. Nếu W1 mở sau nộp, T9-316 đếm suppressed.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 041842c6 | uptime -s 14:35:08Z 16/12 (T9-314) | Lan 314 relaunch 14:39:00Z; mẫu cuối 15:11:01Z; ENOSPC 0 tại 1 điểm |
| 1e5edbca | uptime -s 15:10:27Z 16/12 (T9-314), boot #334 đã chết (brief) | Lan relaunch append-only 15:11:31Z; mẫu cuối 16:18:36Z; ENOSPC 0 tại 3 điểm giãn cách; đuôi W314 mù 4.635 s |
| 54ee29a0 | uptime -s 17:34:16Z 16/12, boot_id 54ee29a0-2f49-45cc-993f-fd5ec29f3704 | Lan 315 relaunch 17:39:09Z gate CLEAR; ENOSPC 0 tại 3 điểm (mid defer DECODE) |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 315** (§6 ứng viên daemon-append/cờ sampler chờ parent phán).
- **F-299-T9-1 không tái phát:** b2watch-315 kiểm `round315-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 (§2).
- **Quota không EDQUOT đợt 315** (27 thư mục profile, df 51G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W314 MÙ 4.635 s** (lan dừng sau 16:18:36Z, guard 0 RELAUNCH mười tám đợt 297–314, guard không cứu được) — ghi trung thực §4, min FULL314 chỉ trên quan sát, 101 mẫu.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL314 trước marker, LIMITS sau GO.
- **Live #132 không ĐẠT (maxavail 42,73% GUARD) + birefnet 314 không FIRE (max-consec=0) + CEILbal 314 4/4** ghi trung thực §4 — verdict thuộc parent/T10.
- **ENOSPC 54ee29a0 mid/close cách 64 s do defer DECODE** ghi trung thực §5 — không mạo nhận giãn cách đầy đủ.
- **RAM-min LIVE 315 main 426.952/live 462.744 @18:15:10Z** ghi trung thực §3b — số LIVE chưa đóng băng, FULL thuộc T9-316 phán.

## §10. Handoff cho T9-316
- **FULL 315** cửa W315 = [17:35:51Z, 20:35:51Z) 16/12: RAM-min/B2 #125/live #133 (base live 14.349); đầu mù 198 s (17:35:51Z–17:39:09Z); snapshot LIVE ~18:39Z: RAM-min main 426.952 @18:15:10Z (n=61)/live 462.744 @18:15:10Z (n=61), B2 336; W1-315 0 poll suppressed +0 tổng 199 tính tới nộp. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–314 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (27 thư mục, ngưỡng ~38).
- **ENOSPC: 54ee29a0 = 0 tại 3 điểm (mid defer DECODE, mid/close cách 64 s), driver xong 18:19:19Z.** Boot mới ở 316 cần driver mới khi gate CLEAR.
- **Daemon lan 315 + lan-guard đang chạy trên boot 54ee29a0** (5 daemon + guard; watcher/driver xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 316: MỘT watcher duy nhất** (T9 sở hữu như 275–315; P3 không chạy watcher riêng).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND315_T9_LIMITS.md` — viết sau GO, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round315-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-315 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
