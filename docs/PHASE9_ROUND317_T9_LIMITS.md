# PHASE9_ROUND317_T9_LIMITS.md — T9-317 (sampler / daemon / ENOSPC / FULL 316 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 316: RAM-min ĐẦY ĐỦ-trên-quan-sát = 89.036 main @21:27:54Z (n=106) / 130.452 live @21:27:54Z (n=107); B2 #126 = 420 spike; live #134 KHÔNG ĐẠT đề xuất trên quan sát (maxavail live 2.947.020 = 46,84% GUARD, 0 mẫu ≥ GUARD), tổng 14.450 + 107 = 14.557; birefnet 316 KHÔNG FIRE đề xuất (max-consec=0, 0 dòng consec≥1; tổng FIRE GIỮ 4 theo parent-316); CEILbal main 8 / live 9.** Cửa W316 = [20:35:51Z, 23:35:51Z) 16/12, hai boot quan sát được 740a2fac (n=31/31) + 8374009b (n=75/76). Không phá kỷ lục 87.320/126.256 (đợt 314). Mù: đầu 20:35:51Z–20:52:27Z = 996 s; khe reboot sampler main 145 s / live 146 s; **đuôi 22:38:59Z–23:35:51Z = 3.412 s** (mẫu main cuối 22:38:59Z / live cuối 22:39:55Z / marker-watch-316 cuối 22:39:45Z trên 8374009b; boot kế 0fda70d7 uptime -s 23:34:48Z — không lan nào chạy trong đuôi).
- **W1-316 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2). W1-316: 1 cửa quan sát 22:10:24Z–22:14:04Z+ (12 poll marker-watch-316, CLEAR 22:14:24Z), B2 trong cửa = 0 spike ghi, suppressed +0 — không cửa W1-316 nào thêm sau khi T9-316 nộp (marker-watch-316 chạy tới 22:39:45Z, 0 poll W1 thêm). **W1-317: 0 cửa quan sát tính tới nộp (marker-watch-317 0 poll W1-ACTIVE; T4-317 thẩm quyền 0 cửa, yên #181 0 attempt), suppressed +0 tính tới nộp; nếu W1 mở sau nộp thuộc T9-318 đếm.**
- **Sampler v2 317: CHẠY, chuỗi BẬT 50 → 51 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 6/16 = 37,5% (a 4/6 + long 2/10; neo 316: 80,0%); cờ `SAMPLER317-ON` 00:02:44Z sau normal-a OK 00:02:30Z, trước pass b; watcher xong 00:02:44Z. Kiểm ps lúc launch: không daemon/watcher nào chạy trước, watcher chạy duy nhất là pid 7650 của T9.
- **Daemon lan 317 relaunch trên boot sống 0fda70d7 (uptime -s 23:34:48Z 16/12) lúc 23:39:41Z gate CLEAR + lan-guard-317, ĐANG CHẠY lúc nộp, không reboot giữa đợt tính tới nộp.** Lan-guard-316 0 RELAUNCH toàn đời (2 dòng start 20:52:27Z + 21:24:54Z đều do T9 relaunch tay) và lan-guard-317 0 RELAUNCH tính tới nộp (1 dòng start 23:39:41Z do T9) — guard không cứu được lan khi boot chết (kiểm trực tiếp ps + độ tươi log, không tin guard).
- **ENOSPC: boot 0fda70d7 = 0 tại 3 điểm (relaunch 23:39:47Z + mid 00:22:56Z + close 00:23:25Z, driver xong 00:23:25Z); mid defer DECODE 18 lần nên mid/close chỉ cách 29 s sau GO — không mạo nhận giãn cách mid–close.**
- **Gate b2watch 317: kiểm trực tiếp `round317-t4/W1-ACTIVE` + `round316-t4/W1-ACTIVE` + `round315-t4/W1-ACTIVE` + `round314-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 ngay từ launch (23:39:41Z load1 4,21 / 23:39:47Z 4,36 / 23:39:52Z 4,57) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 317** (mọi ghi mới landing ngay); 29 thư mục profile P3 (316: 28), df 50G trống (67%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-317: T9 0 file ghi tay trong cửa** (kit + FULL316 23:39Z–23:40Z gate CLEAR, marker PRESENT đầu tiên quan sát 23:44:42Z (smoke), driver-317 đặt marker 23:48:44Z, GO 00:22:08Z; trong cửa chỉ daemon-append + cờ SAMPLER317-ON 00:02:44Z). Ứng viên tự khai: daemon-append + cờ sampler trong cửa, chờ parent phán.
- **F tự báo: không F mới đợt 317.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch.
- **BẢN NỘP SAU GO (00:22:08Z) VÀ SAU KHI T4-317 CHỐT W1 0 CỬA (LIMITS T4 01:17Z), TRƯỚC FREEZE (01:35Z), trước hạn cứng (02:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 50 → 51 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-317** (launch 23:39:41Z cùng lan 317 trên boot 0fda70d7, pid 7650; script `round317-t9/early-rate-watcher317.sh`, log kit T9, cờ ở `round317-p3/`). Kiểm ps trước launch: không watcher/daemon nào đang chạy. Watcher xong 00:02:44Z.
- **Early-rate 6/16 = 37,5% > 15% → CHẠY.** long OK att1 23:55:05Z, normal-a OK att1 00:02:30Z; a 4/6, long 2/10 flush ≥ 6 s → 6/16 = 37,5% (neo 316: 16/20 = 80,0%). Cờ `SAMPLER317-ON` 00:02:44Z, watcher kiểm W1 mọi đường (vòng 317..270) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 00:08:29Z, c OK att1 00:13:57Z, d OK att1 00:22:08Z, GO 00:22:08Z. Số conc thuộc P3-317 phán.
- **DECODE-317:** marker PRESENT đầu tiên quan sát 23:44:42Z (smoke), CLEAR quan sát 23:48:43Z, driver-317 đặt marker 23:48:44Z, **GO 00:22:08Z** (poll PRESENT cuối 00:21:49Z, 110 poll PRESENT marker-watch-317). S1/G1/D chi tiết thuộc P3-317 phán.
- **Chuỗi BẬT:** 316 là 50 → 317 là **51 đề xuất**. Postfix thuộc P2-317, (A) thuộc P3-317.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-316/W1-317 suppressed +0

- Gate trên lan 317 (`round317-t9/b2watch-gated-317.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round317..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 317 chèn `round317-t4/W1-ACTIVE`, giữ `round316-t4/W1-ACTIVE` + `round315-t4/W1-ACTIVE` + `round314-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 23:39:41Z load1 4,21 / 23:39:47Z load1 4,36 / 23:39:52Z load1 4,57 trên 0fda70d7 ngay từ launch.
- **W1-316: suppressed +0, tổng GIỮ 199** (1 cửa quan sát §0, 0 spike ghi trong cửa, 0 dòng GATE-SUPPRESSED mới; không cửa thêm sau nộp T9-316).
- **W1-317: 0 cửa quan sát tính tới nộp** (marker-watch-317 0 poll W1-ACTIVE; T4-317 thẩm quyền 0 cửa), suppressed **+0 tính tới nộp** (tổng vẫn 13 dòng/199). Nếu W1 mở sau nộp, suppressed thuộc T9-318 đếm.
- **B2 317 LIVE (snapshot ~01:20Z): 483 spike** từ 23:35:51Z (first 23:39:41Z, last 01:09:55Z load1 3,03, load1max 17,80). Số ĐẦY ĐỦ thuộc T9-318.

## §3. Daemon — lan 316 dừng sau 22:39:55Z; lan 317 một boot + lan-guard + quota

### §3a. Lan 316 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main 22:38:59Z / live 22:39:55Z, marker-watch-316 cuối 22:39:45Z CLEAR (boot 8374009b) — lan dừng theo reboot, boot kế quan sát được 0fda70d7 uptime -s 23:34:48Z; **đuôi W316 mù 3.412 s** tính từ mẫu main cuối. **Lan-guard-316 0 RELAUNCH** (`round316-t9/lan-guard.log` chỉ 2 dòng start 20:52:27Z + 21:24:54Z do T9 relaunch tay).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–316 (hai mươi đợt) và 317 cũng 0 RELAUNCH tính tới nộp — guard chết theo reboot, không cứu được lan; T9 relaunch tay, kiểm ps + độ tươi log trực tiếp.

### §3b. Lan 317 trên 0fda70d7, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 317 | 0fda70d7 (uptime -s 23:34:48Z 16/12) | 23:39:41Z gate CLEAR | main avail 1.417.556 / bal 5.233.084 / load1 4,21 |

- Pids launch (ps-xác-minh): marker317 7647 / marker-cũ 7648 / b2watch 7649 / watcher 7650 (xong 00:02:44Z) / lan-guard 7651 / driver-0fda70d7 7652 (xong 00:23:25Z) / autotrigger 7653 / sampler 7656. Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 317** — ghi mới landing ngay từ kit 23:39Z; 29 thư mục `tmp-round*-p3-profiles` trong ~/workspace, df 50G trống (67%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-318 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round317-t9/lan-guard-317.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH hai mươi đợt 297–316, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W317: đầu 23:35:51Z–23:39:41Z = 230 s (boot 0fda70d7 từ 23:34:48Z, kit/gate-check; lan chết từ boot trước).
- **RAM-min 317 LIVE (snapshot ~01:20Z): main min 174.024 @00:04:44Z (n=101, bal 5.003.948) / live min 170.144 @01:09:43Z (n=102, bal 5.624.808).** Số đóng băng thuộc T10-317/T9-318. Daemon còn chạy lúc nộp: 5 daemon + lan-guard trên boot 0fda70d7; watcher/driver xong.

## §4. FULL 316 — RAM-min / B2 #126 / live #134 không ĐẠT / birefnet không FIRE

Script `t9-317-full316.py` (END = 23:35:51Z cuối cửa W316, không phải FREEZE — bài học F-271-T9-2), output `t9-317-full316.out` ghi 23:40Z gate CLEAR trước marker; xcheck awk độc lập khớp từng số (main n=106 min=89.036 max=2.944.984 CEILbal=8; live n=107 min=130.452 max=2.947.020 CEILbal=9; B2 420; suppressed tổng 199).
- **RAM-min 316 ĐẦY ĐỦ-trên-quan-sát = 89.036 main @21:27:54Z (n=106) / 130.452 live @21:27:54Z (n=107), 20:52:27Z–22:39:55Z, hai boot 740a2fac + 8374009b**. Main: mean 1.286.669,5, gateA 62/106, <512k 13, <300k 6, maxavail 2.944.984 @20:55:28Z (46,81% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 8**, bal==0 0, load1max 12,39, maxgap 145 s; <512k bands [1,1,1,10]. Live: mean 1.270.931,4, gateA 62/107, <512k 16, <300k 7, maxavail 2.947.020 @20:55:28Z (46,84% GUARD), maxbal 6.443.824 (100% CEIL), **CEILbal 9**, bal==0 0, load1max 12,33, maxgap 146 s; <512k bands [1,1,1,2,11]. Bal tại min: main/live 5.055.904 (78,46% CEIL). Pin/E-247 thuộc T5-317 phán.
- Theo boot: main 740a2fac n=31 min 481.916 @21:15:29Z CEILbal 0 / 8374009b n=75 min 89.036 CEILbal 8; live 740a2fac n=31 min 250.540 @21:15:28Z CEILbal 0 / 8374009b n=76 min 130.452 CEILbal 9.
- Snapshot LIVE T9-316 lúc nộp (main 89.036/live 130.452 @21:27:54Z, n=95) giữ nguyên tới cuối quan sát; đuôi mù 22:38:59Z–23:35:51Z không có dữ kiện, min thật trong đuôi không xác minh được.
- **Khoảng mù W316:** đầu 996 s (20:35:51Z–20:52:27Z); khe reboot 145/146 s; đuôi 3.412 s (22:38:59Z–23:35:51Z). Min chỉ trên mẫu quan sát được.
- **B2 #126 = 420 spike** (first 20:52:27Z, last 22:02:21Z, load1max 12,98; by boot 740a2fac 174/8374009b 246; by hour 20h 72/21h 320/22h 28; top comm chrome 227/WebKitWebProces 70/python3 57/hatch 20/ffmpeg 14/MainThread 12/grep 12/apt-get 4/khác 4; ps-still-top 0). Theo cửa DECODE-316 (smoke-marker 20:56:07Z–GO 21:35:39Z): 204 spike; (driver marker 20:59:08Z–GO): 175 spike. W1-316 1 cửa quan sát: 0 spike ghi, GATE-SUPPRESSED +0 (tổng 199).
- **Live #134 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT đề xuất** (107 mẫu, maxavail 2.947.020 = 46,84% GUARD, 0 mẫu ≥ GUARD; **tổng 14.450 + 107 = 14.557**). **Birefnet 316 KHÔNG FIRE đề xuất**: consec≥1: 0 dòng, max-consec 0 < 3; không flag mới; **tổng FIRE GIỮ 4** (parent-316 phán).

## §5. ENOSPC / driver
- **ENOSPC boot 0fda70d7 = 0 tại 3 điểm** (driver launch 23:39:41Z cùng lan; relaunch 23:39:47Z / mid 00:22:56Z / close 00:23:25Z, headroom=30.000 cap cả 3 điểm; mid DEFERRED 18x first-blocked 00:04:49Z blocked-by DECODE-MEASURING gate-clear 00:22:50Z — mid/close cách nhau 29 s, ghi trung thực không mạo nhận giãn cách; driver xong 00:23:25Z).
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 317..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-317 — T9 0 file ghi tay trong cửa, ứng viên daemon-append/cờ sampler
- Cửa theo quan sát T9: marker PRESENT đầu tiên 23:44:42Z (smoke), driver-317 đặt marker 23:48:44Z, **GO 00:22:08Z** (long/a/b/c/d att1 trên 0fda70d7, không reboot). S1/G1/D chi tiết thuộc P3-317 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 23:39Z + FULL316 23:40Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO (LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F theo tiền lệ) + cờ SAMPLER317-ON 00:02:44Z (thiết bị đo). **Ứng viên tự khai: daemon-append + cờ sampler trong cửa, chờ parent phán — không tự kết luận FINAL.**
- Phân tích FULL316 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-317 — 0 cửa quan sát, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 0 poll PRESENT trong marker-watch-317 tính tới nộp; T4-317 thẩm quyền 0 cửa (yên #181 0 attempt). T9 không ghi tay trong cửa W1 nào (không có cửa).
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán. Nếu W1 mở sau nộp, T9-318 đếm suppressed.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 740a2fac | uptime -s 20:34:29Z 16/12 (T9-316) | Lan 316 relaunch 20:52:27Z; chết giữa DECODE |
| 8374009b | uptime -s 21:22:40Z 16/12 (T9-316) | Lan relaunch 21:24:54Z; mẫu cuối main 22:38:59Z/live 22:39:55Z; ENOSPC 0 tại 3 điểm giãn cách |
| 0fda70d7 | uptime -s 23:34:48Z 16/12, boot_id 0fda70d7-4802-487c-bba8-96b691f10c86 | Lan 317 relaunch 23:39:41Z gate CLEAR; ENOSPC 0 tại 3 điểm (mid defer DECODE); đang sống lúc nộp |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 317** (§6 ứng viên daemon-append/cờ sampler chờ parent phán).
- **F-299-T9-1 không tái phát:** b2watch-317 kiểm `round317-t4/W1-ACTIVE` + assert không đường trần + spike ghi ngay từ launch load1 ≥ 3 (§2).
- **Quota không EDQUOT đợt 317** (29 thư mục profile, df 50G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W316 MÙ 3.412 s** (lan dừng sau 22:38:59Z, guard 0 RELAUNCH hai mươi đợt 297–316, guard không cứu được) — ghi trung thực §4, min FULL316 chỉ trên quan sát, 106/107 mẫu.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL316 trước marker, LIMITS sau GO và sau khi T4 chốt W1 0 cửa.
- **Live #134 không ĐẠT (maxavail 46,84% GUARD) + birefnet 316 không FIRE (max-consec=0) + CEILbal 316 main 8/live 9** ghi trung thực §4 — verdict thuộc parent/T10.
- **ENOSPC mid/close cách 29 s** (mid defer DECODE 18 lần) ghi trung thực §5 — không mạo nhận 3 điểm giãn cách đều.
- **RAM-min LIVE 317 main 174.024/live 170.144** ghi trung thực §3b — số LIVE chưa đóng băng, FULL thuộc T9-318 phán.

## §10. Handoff cho T9-318
- **FULL 317** cửa W317 = [23:35:51Z 16/12, 02:35:51Z 17/12): RAM-min/B2 #127/live #135 (base live 14.557); đầu mù 230 s (23:35:51Z–23:39:41Z); snapshot LIVE ~01:20Z: RAM-min main 174.024 @00:04:44Z (n=101)/live 170.144 @01:09:43Z (n=102), B2 483; W1-317 0 cửa quan sát suppressed +0 tổng 199 tính tới nộp. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–316 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (29 thư mục, ngưỡng ~38).
- **ENOSPC: 0fda70d7 = 0 tại 3 điểm (mid/close cách 29 s sau defer), driver xong 00:23:25Z.** Boot mới ở 318 cần driver mới khi gate CLEAR.
- **Daemon lan 317 + lan-guard đang chạy trên boot 0fda70d7** (5 daemon + guard; watcher/driver xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 318: MỘT watcher duy nhất** (T9 sở hữu như 275–317; P3 không chạy watcher riêng).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND317_T9_LIMITS.md` — viết sau GO và sau khi T4 chốt W1 0 cửa, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round317-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-317 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
