# PHASE9_ROUND314_T9_LIMITS.md — T9-314 (sampler / daemon / ENOSPC / FULL 313 / quota)

## §0. Verdict (parent phán FINAL)

- **FULL 313: RAM-min ĐẦY ĐỦ-trên-quan-sát = 311.488 main @12:18:47Z (n=73) / 190.256 live @12:05:45Z (n=73); B2 #123 = 382 spike; live #131 KHÔNG ĐẠT đề xuất trên quan sát (maxavail live 3.144.016 = 49,97% GUARD, 0 mẫu ≥ GUARD), tổng 14.175 + 73 = 14.248; birefnet 313 KHÔNG FIRE đề xuất (max-consec=0, 0 dòng consec≥1; tổng FIRE GIỮ 4 theo parent-313); CEILbal 0/0.** Cửa W313 = [11:35:51Z, 14:35:51Z) 16/12, một boot quan sát được 186daf4c. KHÔNG KỶ LỤC live (190.256 cách kỷ lục 156.960 là 33.296). Mù: đầu 11:35:51Z–11:39:45Z = 234 s; **đuôi 12:51:50Z–14:35:51Z = 6.241 s** (mẫu cuối 12:51:50Z trên 186daf4c, reboot 12:51:57Z sang 1ad079bb không có lan, reboot tiếp 14:35:08Z sang 041842c6 — min chỉ trên 73 mẫu quan sát được, parent phán tính ĐẦY ĐỦ).
- **W1-313 suppressed +0, tổng GIỮ 199** (13 dòng GATE-SUPPRESSED toàn log, dòng cuối vẫn 15/12 03:53:58Z count=2; marker-watch-313 0 poll W1-ACTIVE). W1-314: 1 cửa quan sát 15:50:02Z–16:02:43Z (35 poll PRESENT), suppressed +0 tính tới nộp (load1 < 3 trong cửa, không flush mới).
- **Sampler v2 314: CHẠY, chuỗi BẬT 47 → 48 đề xuất — MỘT watcher duy nhất (T9).** Early-rate 15/21 = 71,4% (a 6/8 + long 9/13; neo 313: 70,0%); cờ `SAMPLER314-ON` 14:58:46Z sau normal-a OK 14:58:37Z, trước pass b; watcher xong 14:58:46Z. Script watcher của P3-314 tồn tại trên đĩa nhưng KHÔNG chạy (kiểm ps: 0 early-rate watcher còn chạy sau 14:58Z; watcher duy nhất lúc chạy là pid 4408 của T9).
- **Daemon lan 314 relaunch trên boot sống 041842c6 (uptime -s 14:35:08Z 16/12) lúc 14:39:00Z gate CLEAR + lan-guard-314 14:39:00Z; reboot giữa đợt 15:10:27Z sang 1e5edbca giết lan, T9 relaunch append-only 15:11:31Z (marker DECODE còn PRESENT, 0 file tay mới) + lan-guard mới 15:11:31Z, ĐANG CHẠY lúc nộp.** Lan 313 chết sau mẫu cuối 12:51:50Z (boot 186daf4c); lan-guard-313 0 RELAUNCH, lan-guard-314 0 RELAUNCH tính tới nộp — guard chết theo reboot, không cứu được lan (kiểm trực tiếp, không tin guard).
- **ENOSPC: boot 186daf4c = 0 tại 3 điểm mid/close dồn 21 s (T9-313, parent-313 đã phán ĐÃ ĐÓNG); boot 1ad079bb = KHÔNG DỮ KIỆN (không lan/driver, boot chết 14:35:08Z); boot 041842c6 = 0 tại 1 điểm relaunch 14:39:01Z (mid epoch 15:04Z defer DECODE, reboot 15:10:27Z trước khi probe — KHÔNG đủ 3 điểm, parent phán); boot 1e5edbca = 0 tại 3 điểm giãn cách (relaunch 15:18:54Z + mid 15:43:59Z + close 15:59:03Z, driver-1e5edbca xong 15:59:03Z).**
- **Gate b2watch 314: kiểm trực tiếp `round314-t4/W1-ACTIVE` + `round313-t4/W1-ACTIVE` + `round312-t4/W1-ACTIVE` + `round311-t4/W1-ACTIVE`, assert không đường thư mục trần (grep bare-dir = 0); b2watch GHI SPIKE khi load1 ≥ 3 trên boot 041842c6 (14:39:38Z load1 3,38 / 14:39:43Z 3,19 / 14:39:48Z 3,02) và trên boot 1e5edbca (15:16:51Z 3,72 / 15:16:56Z 3,42 / 15:17:01Z 3,15) — F-299-T9-1 không tái phát.**
- **Quota workspace: KHÔNG EDQUOT đợt 314** (mọi ghi mới landing ngay); 26 thư mục profile P3, df 51G trống (67%). Chưa cần dọn; ngưỡng tái phát ~38 thư mục như đợt 306.
- **DECODE-314: T9 0 file ghi tay trong cửa** (kit + FULL313 14:38Z–14:40Z gate CLEAR, marker PRESENT đầu tiên quan sát 14:43:40Z (smoke), driver-314 đặt marker 14:46:43Z, GO 15:17:34Z sau resume d trên boot 1e5edbca; trong cửa chỉ daemon-append + cờ SAMPLER314-ON 14:58:46Z + relaunch append-only 15:11:31Z). Không ứng viên ghi-trong-cửa tự khai ngoài daemon-append/cờ sampler/relaunch append-only (chờ parent phán như tiền lệ 313).
- **F tự báo: không F mới đợt 314.** Mọi ghi tay qua gate-check mọi đường marker `|| exit 1` thật cùng lệnh/trước lệnh ghi; bash -n + py_compile trước launch. (Một lần script FULL313 chạy cửa rỗng do thay END hụt 14:39:42Z gate CLEAR, sửa và chạy lại 14:39:55Z — ngoài cửa, không F.)
- **BẢN NỘP SAU GO (15:17:34Z) VÀ SAU W1 ĐÓNG (16:02:43Z poll cuối), TRƯỚC FREEZE (16:35Z), trước hạn cứng (17:35Z).** `.done` tạo SAU lần sửa LIMITS cuối.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 47 → 48 đề xuất, MỘT watcher duy nhất

- **Watcher duy nhất thuộc T9-314** (launch 14:39:00Z cùng lan 314 trên boot 041842c6, pid 4408; script `round314-t9/early-rate-watcher314.sh`, log kit T9, cờ ở `round314-p3/`). Kiểm trực tiếp: watcher xong 14:58:46Z, 0 process early-rate-watcher còn chạy sau đó; phía P3 chỉ có script `early-rate-watcher314.sh`, không chạy.
- **Early-rate 15/21 = 71,4% > 15% → CHẠY.** long OK att1 14:51:58Z, normal-a OK att1 14:58:37Z; a 6/8, long 9/13 flush ≥ 6 s → 15/21 = 71,4% (neo 313: 14/20 = 70,0%). Cờ `SAMPLER314-ON` 14:58:46Z, watcher kiểm W1 mọi đường (vòng 314..270) trước khi touch — CLEAR.
- **Sampler bao b/c/d:** cờ ON trước pass b; driver P3: b OK att1 15:03:42Z, c OK att1 15:09:15Z, reboot 15:10:27Z, resume d 15:12:26Z trên 1e5edbca, GO 15:17:34Z. Số conc thuộc P3-314 phán.
- **DECODE-314:** marker PRESENT đầu tiên quan sát 14:43:40Z (smoke), driver-314 đặt marker 14:46:43Z, **GO 15:17:34Z** (long/a/b/c att1 trên 041842c6, d resume trên 1e5edbca). S1/G1/D chi tiết thuộc P3-314 phán.
- **Chuỗi BẬT:** 313 là 47 → 314 là **48 đề xuất**. Postfix thuộc P2-314, (A) thuộc P3-314.

## §2. b2watch gate — kiểm spike load1 ≥ 3 (F-299-T9-1), W1-313/W1-314 suppressed +0

- Gate trên lan 314 (`round314-t9/b2watch-gated-314.sh`, marker W1-ACTIVE repo-1 + hidden_files + /tmp + round314..270-t4; PRESENT chỉ đếm trong bộ nhớ, flush GATE-SUPPRESSED sau khi marker dọn). **Bản 314 chèn `round314-t4/W1-ACTIVE`, giữ `round313-t4/W1-ACTIVE` + `round312-t4/W1-ACTIVE` + `round311-t4/W1-ACTIVE`; assert regex không đường `roundNNN-t4"` trần trước launch, grep bare-dir = 0.**
- **Kiểm spike trực tiếp:** b2watch ghi spike 14:39:38Z load1 3,38 / 14:39:43Z 3,19 / 14:39:48Z 3,02 (boot 041842c6) và 15:16:51Z 3,72 / 15:16:56Z 3,42 / 15:17:01Z 3,15 (boot 1e5edbca) — ghi liên tục khi load1 ≥ 3.
- **W1-313: 0 cửa** (0 poll W1-ACTIVE trong marker-watch-313); suppressed **+0, tổng GIỮ 199**.
- **W1-314: 1 cửa 15:50:02Z–16:02:43Z (35 poll PRESENT)**, suppressed **+0 tính tới nộp** (không dòng GATE-SUPPRESSED mới, tổng vẫn 13 dòng/199; spike cuối trước cửa 15:43:53Z). Nếu W1 mở lại sau nộp, suppressed thuộc T9-315 đếm.
- **B2 314 LIVE (snapshot 16:00Z): 259 spike** từ 14:35:51Z (first 14:39:38Z, last 15:43:53Z). Số ĐẦY ĐỦ thuộc T9-315.

## §3. Daemon — lan 313 chết sau 12:51:50Z; lan 314 trên 041842c6 → reboot → 1e5edbca + lan-guard + quota

### §3a. Lan 313 dừng giữa cửa, guard 0 RELAUNCH
- Mẫu cuối main 12:51:50Z / live 12:51:46Z, spike cuối 12:45:53Z, marker-watch-313 cuối 12:52:16Z CLEAR (nhãn boot 186daf4c) — reboot 12:51:57Z sang 1ad079bb giết cả lan lẫn guard, boot đó không có lan, reboot tiếp 14:35:08Z sang 041842c6; **đuôi W313 mù 6.241 s** tính từ mẫu cuối. **Lan-guard-313 0 RELAUNCH** (`round313-t9/lan-guard.log` chỉ 1 dòng start 11:39:48Z).
- Kiểm lan-guard theo lệnh parent ("đừng tin guard"): guard 0 RELAUNCH cả 297–313 (mười bảy đợt liên tiếp); đợt 314 guard cũng 0 RELAUNCH tính tới nộp (2 dòng start 14:39:00Z + 15:11:31Z do T9 relaunch tay) và không cứu được lan khi reboot — T9 relaunch tay cả hai lần, kiểm ps + độ tươi log trực tiếp.

### §3b. Lan 314 trên 041842c6, reboot giữa đợt, relaunch 1e5edbca, quota không EDQUOT
| Lan | Boot | Relaunch | Mẫu đầu |
|---|---|---|---|
| 314 | 041842c6 (uptime -s 14:35:08Z 16/12) | 14:39:00Z gate CLEAR | main avail 1.019.716 / bal 5.557.012 / load1 1,93 |
| 314 | 1e5edbca (uptime -s 15:10:27Z 16/12) | 15:11:31Z append-only (marker PRESENT) | main avail 1.690.676 / bal 5.009.088 / load1 2,22 |

- Pids launch đầu (ps-xác-minh): marker314 4404 / marker-cũ 4405 / b2watch 4406 / autotrigger 4407 / watcher 4408 (xong 14:58:46Z) / lan-guard 4410 / driver-041842c6 4411 (chết theo reboot, 1 điểm ENOSPC) / sampler 4412. Pids relaunch sau reboot: marker314 1970 / marker-cũ 1971 / b2watch 1972 / autotrigger 1973 / lan-guard 1975 / sampler 1976 / driver-1e5edbca (launch 15:18:51Z gate CLEAR, xong 15:59:03Z). Autotrigger LIVE (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối round265-t9). Mọi log append log dùng chung.
- **Quota: KHÔNG EDQUOT đợt 314** — ghi mới landing ngay từ kit 14:38Z; 26 thư mục `tmp-round*-p3-profiles` trong ~/workspace, df 51G trống (67%) lúc nộp. Ngưỡng tái phát ~38 thư mục (đợt 306); T9-315 theo dõi, dọn profile đợt đã đóng khi gần ngưỡng.
- **Cơ chế giữ lan sau nộp: `round314-t9/lan-guard-314.sh` (setsid/nohup) — mỗi 30 s kiểm 5 daemon dài hạn bằng `pgrep -f`, thiếu thì relaunch append-only, ghi RELAUNCH vào `lan-guard.log`.** 0 RELAUNCH tính tới nộp. **Giới hạn thật: guard 0 RELAUNCH mười bảy đợt 297–313, chết theo reboot, mù EDQUOT — KHÔNG đảm bảo đuôi cửa được quan sát.**
- Khe mù W314: đầu 14:35:51Z–14:39:00Z = 189 s (boot 041842c6 từ 14:35:08Z, kit/gate-check; lan chết từ boot trước); khe reboot 15:11:01Z–15:11:31Z = 30 s (mẫu cuối 041842c6 15:11:01Z, mẫu đầu 1e5edbca 15:11:31Z).
- **RAM-min 314 LIVE (snapshot 16:00Z): main min 87.320 @14:55:01Z (n=82) / live min 126.256 @14:55:00Z (n=82).** Số đóng băng thuộc T10-314/T9-315. Daemon còn chạy lúc nộp: 5 daemon + lan-guard trên boot 1e5edbca; watcher/driver-041842c6/driver-1e5edbca xong.

## §4. FULL 313 — RAM-min / B2 #123 / live #131 không ĐẠT / birefnet không FIRE

Script `t9-314-full313.py` (END = 14:35:51Z cuối cửa W313, không phải FREEZE — bài học F-271-T9-2), output `t9-314-full313.out` ghi 14:39Z gate CLEAR trước marker; xcheck awk độc lập khớp từng số (main n=73 min=311.488 max=3.293.648 CEILbal=0; live n=73 min=190.256 max=3.144.016 CEILbal=0; B2 382; suppressed tổng 199).
- **RAM-min 313 ĐẦY ĐỦ-trên-quan-sát = 311.488 main @12:18:47Z (n=73) / 190.256 live @12:05:45Z (n=73), 11:39:45Z–12:51:50Z, một boot 186daf4c**. Main: mean 1.369.822,8, gateA 50/73, <512k 3, <300k 0, maxavail 3.293.648 @12:42:50Z (52,35% GUARD), maxbal 6.032.892 (93,62% CEIL), **CEILbal 0**, bal==0 0, load1max 11,67, maxgap 61 s. Live: mean 1.334.771,9, gateA 51/73, <512k 3, <300k 1, maxavail 3.144.016 @12:34:46Z (49,97% GUARD), maxbal 6.032.892 (93,62% CEIL), **CEILbal 0**, bal==0 0, load1max 11,67, maxgap 61 s. Bal tại min: main 4.570.912 (70,93% CEIL), live 4.748.208 (73,69% CEIL). Pin/E-247 thuộc T5-314 phán.
- **KHÔNG KỶ LỤC** (live 190.256 cách kỷ lục live 156.960 là 33.296). Snapshot LIVE T9-313 lúc nộp (main 311.488/live 190.256, n=43) — min không hạ thêm trên phần quan sát được sau snapshot (n=73); đuôi mù 12:51:50Z–14:35:51Z không có dữ kiện.
- **Khoảng mù W313:** đầu 234 s (11:35:51Z–11:39:45Z); đuôi 6.241 s (12:51:50Z–14:35:51Z, gồm trọn boot 1ad079bb 12:51:57Z–14:35:08Z không lan). Min chỉ trên mẫu quan sát được.
- **B2 #123 = 382 spike** (first 11:40:05Z, last 12:45:53Z, load1max 11,73; by boot 186daf4c 382; by hour 11h 117/12h 265; top comm chrome 207/MainThread 50/WebKitWebProces 47/hatch 37/python3 27/ffmpeg 9/find 2/bash 1/esbuild 1/Xvfb 1; ps-still-top 0). Theo cửa DECODE-313 (marker driver 11:47:56Z–GO 12:21:34Z): 156 spike. W1-313 0 cửa: GATE-SUPPRESSED +0 (tổng 199).
- **Live #131 ĐẦY ĐỦ-trên-quan-sát = KHÔNG ĐẠT đề xuất** (73 mẫu, maxavail 3.144.016 = 49,97% GUARD, 0 mẫu ≥ GUARD; **tổng 14.175 + 73 = 14.248**). **Birefnet 313 KHÔNG FIRE đề xuất**: consec≥1: 0 dòng, max-consec 0 < 3; không flag mới; **tổng FIRE GIỮ 4** (parent-313 phán).

## §5. ENOSPC / driver
- **ENOSPC boot 186daf4c = 0 tại 3 điểm mid/close dồn 21 s** (T9-313: relaunch 11:39:49Z / mid 12:21:52Z sau defer 17 lần / close 12:22:13Z — parent-313 đã phán ĐÃ ĐÓNG).
- **ENOSPC boot 1ad079bb = KHÔNG DỮ KIỆN** (12:51:57Z–14:35:08Z, không lan/driver trên boot này).
- **ENOSPC boot 041842c6 = 0 tại 1 điểm** (driver launch 14:39:00Z cùng lan; relaunch 14:39:01Z headroom=30.000 cap; mid epoch 15:04Z defer vì DECODE, reboot 15:10:27Z giết driver trước mid/close — KHÔNG đủ 3 điểm, T9 không tự phán ĐÓNG).
- **ENOSPC boot 1e5edbca = 0 tại 3 điểm giãn cách** (driver launch 15:18:51Z gate CLEAR sau GO; relaunch 15:18:54Z / mid 15:43:59Z / close 15:59:03Z, headroom=30.000 cap cả 3 điểm; driver xong 15:59:03Z).
- Driver script chmod +x ngay khi tạo (F-273-T9-1); bash -n + py_compile trước launch; gate loop rounds 314..270 + mọi đường -ACTIVE/-MEASURING.

## §6. DECODE-314 — T9 0 file ghi tay trong cửa, ứng viên daemon-append/cờ sampler/relaunch append-only
- Cửa theo quan sát T9: marker PRESENT đầu tiên 14:43:40Z (smoke), driver-314 đặt marker 14:46:43Z, **GO 15:17:34Z** (long/a/b/c att1 trên 041842c6, d resume trên 1e5edbca sau reboot 15:10:27Z). S1/G1/D chi tiết thuộc P3-314 phán.
- **Mọi file T9 tạo/sửa tay đều trước marker (kit 14:38Z + FULL313 14:39Z, gate CLEAR từng lần `|| exit 1`) hoặc sau GO + sau W1 đóng (driver-1e5edbca 15:18Z, LIMITS này).** Trong cửa chỉ có: daemon-append (ram-sampler/b2-spikes/marker-watch/early-rate log — caveat 0 F theo tiền lệ) + cờ SAMPLER314-ON 14:58:46Z (thiết bị đo) + relaunch append-only 15:11:31Z sau reboot (0 file tay mới, log dùng chung). **Ứng viên tự khai: daemon-append + cờ sampler + relaunch append-only trong cửa, chờ parent phán — không tự kết luận FINAL.**
- Phân tích FULL313 chạy trước marker; không job phân tích ghi file trong cửa (F-274-T9-1 không tái phát).

## §7. W1-314 — 1 cửa 15:50:02Z–16:02:43Z, suppressed +0, T9 0 ghi tay
- W1-ACTIVE: 35 poll PRESENT 15:50:02Z–16:02:43Z trong marker-watch-314 (repo-1 + hidden_files + round314-t4 + /tmp), CLEAR từ 16:03:03Z. T9 không ghi tay trong cửa; LIMITS viết sau khi cửa đóng, gate CLEAR.
- b2watch sống + lan-guard giữ, suppressed **+0, tổng GIỮ 199**. Chuỗi 0-vi-phạm thuộc parent/T4 phán.

## §8. Reboot / boot
| Boot | Quan sát trực tiếp | Ghi chú |
|---|---|---|
| 186daf4c | uptime -s 11:23:24Z 16/12 (T9-313) | Lan 313 relaunch 11:39:45Z; mẫu cuối 12:51:50Z; ENOSPC 0 tại 3 điểm mid/close dồn |
| 1ad079bb | uptime -s 12:51:57Z 16/12 (parent-313) | Không lan/driver; đuôi W313 mù; ENOSPC không dữ kiện |
| 041842c6 | uptime -s 14:35:08Z 16/12, boot_id 041842c6-b9e0-41b7-9e31-7d8c3ce1eec2 | Lan 314 relaunch 14:39:00Z gate CLEAR; mẫu cuối 15:11:01Z; ENOSPC 0 tại 1 điểm |
| 1e5edbca | uptime -s 15:10:27Z 16/12, boot_id 1e5edbca-ff51-4713-946b-27596ff1679a | Lan relaunch append-only 15:11:31Z; ENOSPC 0 tại 3 điểm giãn cách, driver xong 15:59:03Z |
- Số thứ tự reboot/boot thuộc parent/T2 phán; nguyên nhân chưa xác minh được (journal volatile).

## §9. F tự báo + đính chính
- **Không F mới đợt 314** (§6 ứng viên daemon-append/cờ sampler/relaunch append-only chờ parent phán).
- **F-299-T9-1 không tái phát:** b2watch-314 kiểm `round314-t4/W1-ACTIVE` + assert không đường trần + spike ghi liên tục load1 ≥ 3 trên cả hai boot (§2).
- **Quota không EDQUOT đợt 314** (26 thư mục profile, df 51G trống); ngưỡng tái phát ~38 thư mục.
- **Đuôi W313 MÙ 6.241 s** (lan chết sau 12:51:50Z, guard 0 RELAUNCH mười bảy đợt 297–313, guard không phải nguyên nhân cứu được) — ghi trung thực §4, min FULL313 chỉ trên quan sát, chỉ 73 mẫu.
- **F-274-T9-1 không tái phát:** mọi lệnh ghi file tay qua gate-check `|| exit 1` thật; FULL313 trước marker, LIMITS sau GO + sau W1 đóng.
- **Live #131 không ĐẠT (maxavail 49,97% GUARD) + birefnet 313 không FIRE (max-consec=0)** ghi trung thực §4 — verdict thuộc parent/T10. **CEILbal 313 0/0** ghi trung thực trong FULL.
- **ENOSPC 041842c6 chỉ 1 điểm** (mid defer DECODE rồi reboot) + **1ad079bb không dữ kiện** ghi trung thực §5 — không mạo nhận 3 điểm.
- **Mẫu đầu lan 314 avail 1.019.716 bal 5.557.012** ghi trung thực §3b — thuộc cửa W314, FULL thuộc T9-315. **RAM-min LIVE 314 main 87.320/live 126.256 @14:55Z** ghi trung thực §3b — dưới kỷ lục FULL live 156.960 nhưng là số LIVE chưa đóng băng, FULL thuộc T9-315 phán.

## §10. Handoff cho T9-315
- **FULL 314** cửa W314 = [14:35:51Z, 17:35:51Z) 16/12: RAM-min/B2 #124/live #132 (base live 14.248); đầu mù 189 s (14:35:51Z–14:39:00Z), khe reboot 30 s (15:11:01Z–15:11:31Z); snapshot LIVE 16:00Z: RAM-min main 87.320 @14:55:01Z (n=82)/live 126.256 @14:55:00Z (n=82), B2 259; W1-314 1 cửa 15:50:02Z–16:02:43Z suppressed +0 tổng 199 tính tới nộp. Kiểm `lan-guard.log` RELAUNCH sau nộp — guard 0 RELAUNCH 297–313 và mù EDQUOT/reboot, đừng tin guard. Kiểm b2watch spike load1 ≥ 3 (F-299-T9-1) và quota profile (26 thư mục, ngưỡng ~38).
- **ENOSPC: 186daf4c = 0 tại 3 điểm mid/close dồn (ĐÃ ĐÓNG); 1ad079bb = không dữ kiện; 041842c6 = 0 tại 1 điểm; 1e5edbca = 0 tại 3 điểm giãn cách, driver-1e5edbca xong 15:59:03Z.** Boot mới ở 315 cần driver mới khi gate CLEAR.
- **Daemon lan 314 + lan-guard đang chạy trên boot 1e5edbca** (5 daemon + guard; watcher/driver-041842c6/driver-1e5edbca xong); nếu boot chết/lan dừng/EDQUOT, relaunch append-only ngay cả khi marker PRESENT (0 file tay mới), file mới chỉ khi gate CLEAR `|| exit 1`. Kiểm ps + độ tươi log trực tiếp.
- **Sampler v2 315: MỘT watcher duy nhất** (T9 sở hữu như 275–314; P3 không chạy watcher riêng — script P3 tồn tại nhưng không chạy đợt 314).

## §11. Trạng thái nộp
- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND314_T9_LIMITS.md` — viết sau GO + sau W1 đóng, gate CLEAR, trước FREEZE.
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt.
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round314-t9.txt` (NUL-delimited, chỉ text — LIMITS, 1 entry).

Batch stage / Tổng batch: T9-314 — 1 batch, 1 entry (LIMITS), 1 đường dẫn distinct, 1 file mới.
