# PHASE9_ROUND269_T9_LIMITS.md — T9-269 (sampler / daemon / pin / ENOSPC / balloon / FREEZE)

> Đợt 269 mở 02:35:51Z 10/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z (12:35:51 +07); FREEZE-269 04:35:51Z.
> Boot lúc mở #248 (btime 1796870107 = 02:35:07Z, boot_id `be72c7f7-f8fc-4e1b-89f4-3b987929946e`; reboot #67 ~44 s TRƯỚC khi đợt mở — KHỚP brief).
> **Bản này nộp SAU FREEZE-269** (P3 LIMITS xong 04:01Z; T5 LIMITS đã có; giờ nộp chính xác của T9 xem §15), trước hạn cứng 05:35:51Z. Mọi verdict là **ĐỀ XUẤT** — parent phán FINAL ở §14.2-269.
> Neo parent §14.2-268 (agg 123.625 B / `7ce42729`, KHÔNG SẠCH, (q) parent-268 = 69): r268 = 14/32/32/29; 204–268 = 818/3.324/3.117/3.073. RAM-min 266 ĐẦY ĐỦ = 145.280/408.512 — KHÔNG KỶ LỤC (live-only). B2 #77 ĐẦY ĐỦ = 716 spike (CẬN DƯỚI); B2 #78 ĐÓNG BĂNG = 574; live #85 ĐẦY ĐỦ = KHÔNG ĐẠT (tổng live 9.266); live #86 ĐÓNG BĂNG = KHÔNG ĐẠT (tổng live 9.374); birefnet tổng FIRE GIỮ 2. DECODE 139 → 142 (3 F). E-247 12 → 13 (run CEIL 29 trên #241, quy về 268). Reboot #61–#66 đều THẬT. /tmp WIPE tổng 13 sau #66. OUTAGE tổng 24 (gap max toàn cục 4.803,312 s). CA #99/#100 đều KHÔNG TÍNH (nhạy); F-218 51 → 53. (m) #240/#241 = 1 FINAL (n 126/150 → 128/152). Marker 157 → 161; STALE 27 → 29. Yên #132: 0 lượt hợp lệ; P3' GIỮ 82.

## §0. Verdict (parent phán FINAL ở §14.2-269)

- **Sampler v2 269: CHẠY.** Early-rate long+a **15/18 = 83,3% > 15%** (long 10/11, a 5/7); `SAMPLER269-ON` tạo 03:06:47Z. **Chuỗi BẬT đề xuất 2 → 3** (266: 58,8%; 268: 88,2%; 269: 83,3%). (A) ĐẠT, chuỗi 4 → 5 (P3-269 §10.1 — xem §1).
- **b2watch gate 269: TRIỂN KHAI XUYÊN SUỐT, KIỂM CHỨNG THẬT LẦN ĐẦU TIÊN KỂ TỪ 266.** Gate chạy trên cả 2 lan (269 + 269b); **W1-269: 3 cửa** (attempt1/2/3 trên #249 — xem §2); **0 spike trong mọi cửa W1; 0 poll bị chặn** (load1 < 3,0 ở mọi poll 2 s trong cửa — không có dòng GATE-SUPPRESSED mới); **0 vi phạm b2watch — T9 TỰ BÁO 0 F.** Chuỗi 0-vi-phạm đề xuất **0 → 1** (đợt đầu tiên có cửa W1 thật mà 0 vi phạm kể từ khi chuỗi đứt — tiền lệ đợt 179; xem §2).
- **Daemon: 2 lan, 1 reboot TRONG đợt (#68).** Lan 269 chết theo #68 (02:52:04Z, giữa S1); lan 269b đang chạy trên #249 (pids 14540–14547, relaunch 03:10:2xZ). **Daemon lan 268f (T9-268, trên #247) chết ~00:53:06–00:54:04Z — KHÔNG do reboot** (lần thứ hai liên tiếp: lan 4 trên #241 chết ~15:52Z; xem §3). Blind gap #67 nominal 6.612 s (hiệu chỉnh đồng hồ ~6.632–6.652 s); blind gap #68 nominal 1.083 s (hiệu chỉnh ~1.092–1.123 s) — xem §3.
- **Pin #247: HỒ SƠ ĐẦY ĐỦ** (296/297 mẫu, 155 CEIL, runs [1,6,2,12,11,14,11,13,8,9,11,13,10,1,11,11,11], mẫu cuối 94,25%/95,83%, đuôi mù 6.121/6.067 s) — **T9 PHÁN GHIM (đề xuất FINAL)** — xem §4. **Pin #248: HỒ SƠ NGẮN** (9 mẫu, 0 CEIL, mẫu cuối 49,91% đang rơi, cả 4 tiêu chí ĐẠT biên ≥8×) — **T9 PHÁN KHÔNG GHIM (đề xuất FINAL)** — xem §5. **Pin #249:** đang chạy trên #249 (T5-270/T9-270 theo dõi).
- **RAM-min 268 ĐẦY ĐỦ = 343.740 main / 351.832 live** (166/166 mẫu; main KHÔNG ĐỔI so với frozen, live THAY frozen 370.416 — KHỚP T5-269 từng số, hai phương pháp độc lập). **KHÔNG KỶ LỤC** (live 351.832 kB cao hơn kỷ lục live 156.960 kB tới 194.872 kB). **RAM-min 269 ĐÓNG BĂNG = 559.436 main / 615.432 live** (95/95 mẫu — xem §7).
- **B2 #78 ĐẦY ĐỦ = 813 spike** (574 frozen + 239 tail; #246: 191, #247: 119 — xem §8). **B2 #79 ĐÓNG BĂNG (269) = 449 spike** (xem §8). **Live #86 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng live 9.432. Live #87 ĐÓNG BĂNG (269) = KHÔNG ĐẠT, tổng live 9.527.** Birefnet: 0 WOULD-FIRE mọi cửa; tổng FIRE GIỮ 2 (xem §8).
- **DECODE-269: P3 đề xuất 142 → 219 (77 F)** = S1 9 + G1 6 + D1a 62 (quét 03:31:53Z, 258.002 file; GO 03:29:41Z, 5/5 OK att1). **T9 có 5 file trong các cửa** — T9 TỰ BÁO **3 F** (F-269-T9-1/2/3, ghi tay) + 2 file daemon-launch đề xuất 0 F (xem §9/§13). Parent phán FINAL.
- **W1-269: 3 cửa, yên #133: 0 lượt hợp lệ** (3/3 attempt đã dùng; attempt3 20/20 nhưng vi phạm lớp B — nhiễm tải; T4 phán FINAL — T4 chưa nộp LIMITS lúc T9 chốt, số liệu từ chain-t4.log/poll-t4.log; xem §10).
- **ENOSPC:** #242/#247 = **KHÔNG CÓ DỮ LIỆU** (T2-269 phán); #248 = **UNDETERMINED** (1/3 điểm, relaunch 0 duy nhất — driver chết theo #68); #249 = **0 (đề xuất FINAL)** — đủ 3/3 điểm (relaunch 0 @03:30:22Z + mid 0 @03:36:04Z + close 0 @03:51:10Z, headroom 30.000 suốt — xem §11).
- **E-247: +8 → 21 (đề xuất T5-269)** — 8 ghìm trên #247 (luật gộp chặt theo #200; T9 kiểm độc lập 4 dip gộp, KHỚP từng số). Phương án thay thế: không gộp 11 → 24; gộp lỏng 4 → 17. **T9 GIỮ Ý KIẾN KHÁC về quy về đâu** (khoảng liên-đợt, không quy về đợt 269 — như đã giữ ở (f)-266/(f)-268; parent đã bác ý kiến này 2 lần trước — xem §4). E-247 VẪN MỞ.
- **Reboot #67/#68:** T01-269 chỉ BÁO CÁO sự kiện, KHÔNG phán THẬT/KHÔNG — parent quyết ở §14.2-269. **P3-269 đánh số SAI** (gọi #68 là "#67" — xem §12). /tmp WIPE #14 (trên #248) + #15 (trên #249).
- **F tự báo của T9 trong đợt 269: 3 F** (F-269-T9-1/2/3 — xem §13). **Đính chính của T9 trong đợt (xem §13):** (1) driver-249.sh header comment ghi sai btime #249 (1796870107 của #248 — chỉ sai comment, không sửa trong lúc bash chạy); (2) các đính chính đợt 268 (blind gap, cửa S1a, khung tail pin, script driver-246 sai nhãn) — T9 kiểm lại từng điểm trên đĩa, TẤT CẢ ĐÚNG.

## §1. Sampler v2 — CHẠY, chuỗi BẬT đề xuất 2 → 3; (A) ĐẠT, chuỗi 4 → 5

- **Early-rate long+a (D1a, trên #249) = long 10/11 + a 5/7 = 15/18 = 83,3% > 15%** → `SAMPLER269-ON` tạo **03:06:47Z** (3 s sau "normal-a OK"; P3-269 `early-rate269.log` + `SAMPLER269-ON` 0 B — T9 kiểm trực tiếp: `long: 10/11 flush >= 6 s`, `a: 5/7`, `EARLY-RATE long+a: 15/18 = 83.3%`, `QUYET: CHAY sampler v2 cho b/c/d`; birth trên đĩa `SAMPLER269-ON` = 03:06:47.297Z). Watcher P3: pid 3596 start 02:54:00Z trên #249 (sau #68), kết thúc 03:06:47Z sau "pass a OK" (đã xong việc — không restart nữa; KHÔNG dùng `pkill -f`, luật §13.2-265).
- **`conc269-b.log` (n=46) + `conc269-c.log` (n=50) + `conc269-d.log` (n=47)** đều tồn tại — sampler chạy cho b/c/d (cờ bật sau pass a); long/a n=0 mẫu (đúng thiết kế: long chạy trước pass a, a chạy trước khi cờ bật — P3-269 §10).
- **Chuỗi BẬT đề xuất: 2 (268) → 3 (269)** — lần thứ ba liên tiếp BẬT (266: 58,8%; 268: 88,2%; 269: 83,3%).
- **(A) ĐẠT, chuỗi 4 → 5** (P3-269 §10.1): 0 mẫu RMS=0 sau first sound ở mọi pass (long/a/b/c/d/smoke, ph1); 0 chuỗi ≥3 mẫu 0 liên tiếp.

## §2. b2watch gate — triển khai xuyên suốt, KIỂM CHỨNG THẬT lần đầu tiên kể từ 266

- **Gate chạy trên cả 2 lan** (`round269-t9/b2watch-gated.sh`, kế thừa từ 268 — gate mọi poll bằng W1-ACTIVE tại 6 đường: `~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `round269-t4/W1-ACTIVE`, `round268-t4/W1-ACTIVE`, `round267-t4/W1-ACTIVE`, `round266-t4/W1-ACTIVE`; khi marker PRESENT thì KHÔNG ghi spike nào cả — chỉ đếm trong bộ nhớ, flush 1 dòng GATE-SUPPRESSED sau khi marker dọn).
- **W1-269: 3 cửa** (T4 chain-t4.log, marker tao/xoa — T4 chưa nộp LIMITS lúc T9 chốt nên T9 trích trực tiếp chain log):
  - **W1-1 (attempt1-bb895581): [04:14:59Z, 04:19:24Z]** (rc=3; marker birth 04:14:59.182Z; attempt-done birth 04:19:24.725Z).
  - **W1-2 (attempt2-bb895581): [04:19:25Z, 04:23:12Z]** (rc=0; attempt-done birth 04:23:12.397Z).
  - **W1-3 (attempt3-bb895581): [04:23:12Z, 04:26:57Z]** (rc=0; attempt-done birth 04:26:57.385Z).
  - Marker-watch-269 của T9 (poll 20 s) KHỚP từng cửa: PRESENT liên tục 04:15:05Z–04:19:05Z, CLEAR 1 poll 04:19:25Z, PRESENT 04:19:45Z–04:26:45Z, CLEAR từ 04:27:05Z.
- **Hệ quả — LẦN ĐẦU GATE CÓ CỬA W1 THẬT KỂ TỪ 266** (266: 3 cửa, 81 poll load1 ≥ 3,0 bị chặn; 267: bị bỏ qua; 268: 0 cửa — gate chưa được kiểm chứng thêm):
  - **0 spike trong mọi cửa W1** (đếm trực tiếp từ `b2-spikes.log`: 0 block trong [04:14:59Z, 04:26:57Z]; freeze script: W1-1/W1-2/W1-3 đều n=0).
  - **0 poll bị chặn** (không có dòng GATE-SUPPRESSED mới nào — tổng vẫn 3 dòng, tất cả từ đợt 266; xem `t9-269-freeze.out`): load1 < 3,0 ở mọi poll 2 s của b2watch trong suốt 3 cửa (sampler 60 s trong cửa: load1 0,24–2,08, max 2,08 @04:14:25Z — máy lặng trong lúc yên chạy).
  - **Nói chính xác:** gate đã triển khai và đã "gặp" cửa W1 thật (khác 268: 0 cửa), nhưng tải trong cửa thấp nên không có poll nào cần chặn — đây là kiểm chứng "0 lọt" (không spike nào lọt vào cửa), KHÔNG phải kiểm chứng "chặn thành công" (chưa có poll load1 ≥ 3,0 nào để chặn). Lần kiểm chứng chặn-thành-công gần nhất vẫn là 266 (81 poll).
- **Tự báo: 0 vi phạm b2watch trong đợt 269.** Chuỗi 0-vi-phạm đề xuất **0 → 1** (đợt đầu tiên có cửa W1 thật mà 0 vi phạm kể từ khi chuỗi đứt ở 266 — tiền lệ đợt 179: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1; parent-185 đã áp dụng đúng tiền lệ này cho chuỗi 0-vi-phạm — xem AGENTS.md). Parent phán FINAL.

## §3. Daemon — 2 lan, 1 reboot trong đợt; lan 268f chết KHÔNG do reboot (lần 2)

### §3a. Các lan 269 (0 file mới mỗi lần relaunch — tái dùng script, nohup → /dev/null, chỉ append vào log đã có; ngoại lệ xem §13)

| Lan | Boot | Relaunch | Pids (sampler / b2watch / marker-watch / marker-watch-269 / autotrigger) | Mẫu main đầu (avail / balloon / load1) |
|---|---|---|---|---|
| 269 | #248 | 02:44:1xZ | 38702 / 38700 / 38705 / 38703 / 38704 | 02:44:16Z: 1.415.580 / 5.206.448 (80,80%) / 5,50 |
| 269b | #249 | 03:10:2xZ | 14544 / 14540 / 14547 / 14542 / 14543 | 03:10:20Z: 910.456 / 4.344.572 (67,42%) / 5,06 |

- **Gate-check trước mỗi relaunch:** lan 269: marker CLEAR (kiểm `ls` W1-ACTIVE/DECODE-MEASURING 02:44:06Z). Lan 269b: DECODE-MEASURING PRESENT (P3 đang đo lại trên #249) — relaunch vẫn tiến hành vì daemon chỉ ghi vào kit `hidden_files` (không ghi repo-1); tiền lệ lan 268b relaunch giữa S1 ở 268.
- **START-269.txt** viết 02:46:17Z (birth trên đĩa) — TRƯỚC S1 mở 02:50:04Z; bổ sung §269b lúc 03:12:24Z (TRONG D1a — xem F-269-T9-3 ở §13).
- **Autotrigger LIVE cả 2 lan** (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối; `dry_run=False` trong `autotrigger-269.out` / `autotrigger-269b.out`).

### §3b. Blind gap giữa các lan (nominal — từ timestamp thô; hiệu chỉnh đồng hồ xem dưới)

| Reboot | Mẫu main cuối (đồng hồ cũ) → mẫu main đầu (đồng hồ mới) | Nominal | Lệch đồng hồ | Hiệu chỉnh |
|---|---|---|---|---|
| #67 | 00:53:06Z (#247) → 02:44:16Z (#248) | 6.612 s | chưa đo chính xác (~20–40 s theo tiền lệ) | ~6.632–6.652 s |
| #68 | 02:52:17Z (#248) → 03:10:20Z (#249) | 1.083 s | P3-269 §13.2: ~9–40 s | ~1.092–1.123 s |

- **Công thức đúng (bài học (p)-268 (17), đã sửa từ đợt 268): gap thật = nominal + lệch** (đồng hồ cũ chạy NHANH hơn — last write của boot cũ có timestamp SAU btime của boot mới; vd #68: mẫu cuối #248 02:52:17Z giờ cũ vs btime #249 02:52:04Z giờ mới — lệch ≥13 s). Lần này T9 tính đúng chiều ngay từ đầu (không lặp lại sai lầm trừ-lệch của tóm tắt cũ đợt 268).
- **Khe mù #67 chi tiết:** daemon chết ~00:54:04Z (marker-watch cuối) → #248 sinh 02:35:07Z = **6.063 s** (máy mù); tới mẫu đầu #248 02:44:16Z = **6.612 s** (daemon mù, gồm 549 s đầu-mù #248 do T9 spawn lan 269 lúc 02:44Z).
- **Freeze script báo maxgap 1.083 s** (nominal, tính trên timestamp thô — đúng theo định nghĩa của script; không hiệu chỉnh đồng hồ).

### §3c. Daemon lan 268f (T9-268, trên #247) chết ~00:53:06–00:54:04Z — KHÔNG do reboot (LẦN 2)

- **Lần ghi cuối:** sampler main 00:53:06Z (bal 6.073.472, avail 648.724, load1 0,08), live 00:54:00Z (avail 536.964, bal 6.175.204), marker-watch-268 00:54:04Z CLEAR, marker-watch (round265-t9) 00:54:04Z CLEAR — tất cả dừng trong ~1 phút. **Không có reboot** trong khoảng đó (#247 sống tới 02:35:07Z); không có bản ghi kill trong log đã kiểm. Blind gap #247 ≈ 00:54:04Z → 02:44:16Z (~1h50m tới lan 269; 6.063 s tới lúc #247 chết 02:35:07Z).
- **Cùng mẫu với lan 4 (T9-266, trên #241, chết ~15:51:39–15:52:00Z):** cả hai lần, cả 5 tiến trình daemon dừng trong ~1 phút giữa đời boot, máy vẫn sống thêm ~1h40m, không reboot, không kill log. **Đây là lần thứ hai trong 2 ngày — có thể là cùng một nguyên nhân hệ thống.** T5-269 §2h ghi nhận cùng sự kiện + hậu quả đo lường (pin #247 đuôi mù 6.121 s; E-247 #247 chỉ quan sát được tới 00:54:00Z).
- **Điều tra nguyên nhân — KHÔNG TÌM RA từ dữ liệu hiện có:** (1) journal chỉ còn boot hiện tại (`journalctl --list-boots` lúc kiểm chỉ có 1 boot; wtmp bắt đầu 02:35:24Z) — không còn journal của #247 để đối chiếu; (2) nohup .out của lan 268f là /dev/null (không có log lỗi); (3) load1 lúc chết rất thấp (0,08–0,28) — không phải OOM/load; (4) không có reboot/suspend ghi nhận (btime #248 02:35:07Z là reboot đầu tiên sau đó). T9-270 theo dõi xem lan 269b có chết cùng mẫu không (nếu lan 269b cũng chết giữa đời #249 thì mẫu hệ thống càng rõ).
- **Hậu quả:** pin #247 đuôi mù 6.121/6.067 s (xem §4); B2 #78 là số quan sát được tới 00:54Z trên #247 (b2watch chết cùng daemon — spike sau 22:44:24Z trên #247 không quan sát được; nhưng W268 kết thúc 20:35:51Z nên B2 #78 FULL không bị ảnh hưởng — xem §8); RAM-min 269 mù từ 00:54Z (không thuộc cửa 269).

### §3d. /tmp wipe

- **2 lần wipe trong đợt 269:** #67 (02:35:07Z) = WIPE #14; #68 (02:52:04Z) = WIPE #15 (T2-269 §7 — T9 không tự đếm lại; tổng 13 sau #66 theo parent (g)-268).
- T9-269 không dùng /tmp cho dữ liệu (script + output đều trong kit `round269-t9/`); không mất gì theo wipe.

## §4. Pin #247 — HỒ SƠ ĐẦY ĐỦ (T9 PHÁN GHIM — đề xuất FINAL)

Boot `9018aeb3`, chết 02:35:07Z theo #67 (sống 24.026 s). Script `t9-269-pin.py` + xcheck `t9-269-xcheck-pin.py` (split-based, không regex) — **KHỚP TỪNG SỐ** (xem `t9-269-pin247-death.out` + `t9-269-xcheck-pin247-death.out`); T5-269 §2g KHỚP T9 từng số headline (ba phương pháp: pin T9 + xcheck T9 + analyzer T5).

- **296 mẫu main / 297 mẫu live** (19:57:58Z–00:53:06Z main / –00:54:00Z live). **155 CEIL cả hai sampler (52,4% số mẫu); runs [1, 6, 2, 12, 11, 14, 11, 13, 8, 9, 11, 13, 10, 1, 11, 11, 11]; run dài nhất 14.** Mẫu đầu 69,37% @19:57:58Z (bal 4.469.884, avail 1.725.972 main / 1.733.372 live, load1 5,32). Mẫu cuối **94,25% @00:53:06Z** (bal 6.073.472, gap 370.352 = 5,75%, avail 648.724, load1 0,08) / **95,83% @00:54:00Z** (bal 6.175.204, gap 268.620 = 4,17%, avail 536.964, load1 0,28).
- Maxbal 100,00% CEIL @20:29:59Z main / @20:29:58Z live. Minavail 266.700 @00:16:05Z (bal CEIL) / live 261.700 @20:44:59Z (bal CEIL). Max-rise 234.316 kB/min cả hai (@20:05:58Z); maxfall −523.868 / −541.188 kB/min (T5-269 §2g). Cặp cuối **+111.240 kB/min main / +101.732 kB/min live (đang leo)**.
- **Khung đuôi ĐÚNG (tới lúc CHẾT 02:35:07Z — T5 §6d(3)):** naive 6.121 s main / 6.067 s live; off40 6.161/6.107 s. (C2) re-pin@max-rise 95 s = 0,02× / 69 s = 0,01× off40 → FAIL; (C3) burst 60,5 kB/s = 0,007× / 44,3 kB/s = 0,005× → FAIL; (C4) bound 62.386.672 (968,16% CEIL) / 61.991.604 (962,03% CEIL) → FAIL. Khung cũ của T9 (tới endpoint btime+40 s = 02:35:47Z): naive 6.161/6.107 s — verdict không đổi (xem `t9-269-pin247-endpoint.out`).
- **Quỹ đạo cuối (main):** 00:46:05Z CEIL → 00:47:05Z CEIL → 00:48:05Z CEIL → 00:49:05Z 6.050.608 → 00:50:06Z 5.705.264 (88,54% — xả sâu nhất cuối đợt) → 00:51:06Z 5.840.524 → 00:52:06Z 5.962.232 → 00:53:06Z 6.073.472 (xả khỏi CEIL 00:49Z rồi leo lại đều — không đơn điệu).
- **E-247 trên #247 — 11 run ≥10 → 8 ghìm (luật gộp chặt theo tiền lệ #200, T5-269 §3b):** chỉ gộp khi dip VỪA ngắn (≤4 mẫu) VỪA nông (min ≥96,85%). T9 kiểm độc lập 4 dip gộp trên log thô — **KHỚP T5 từng số**: dip B 2 mẫu min 6.280.756 = 97,47%; dip C 3 mẫu min 6.247.216 = 96,95%; dip D 3 mẫu min 6.247.216 = 96,95%; dip F 3 mẫu min 6.247.216 = 96,95%. Các dip KHÔNG gộp: 5 mẫu @93,90–95,05% (vi phạm cả hai chiều: dài hơn 4 mẫu VÀ sâu hơn 96,85% — balloon đã NHẢ thật ~6%, ~393 kB rồi ghim lại), 8 mẫu @88,59%, 7 mẫu @92,22%, 20 mẫu @92,23%/80,90%. 8 ghìm: A (run 12, 20:52–21:03Z), B (11+14, 21:09–21:35Z), C (11+13, 21:41–22:07Z), D (11+13, 22:45–23:11Z), E (run 10, 23:32–23:41Z), F (1+11, 00:02–00:16Z), G (run 11, 00:22–00:32Z), H (run 11, 00:38–00:48Z). Load1 trong các run CEIL: tối đa 0,10–0,72 (riêng run 11 lúc 22:45Z load1max 2,20) — máy nhàn trong lúc ghìm (cùng mẫu #199/#200/#241).
- **CAVEAT — 8 là CẬN DƯỚI:** đuôi mù 6.067–6.121 s không quan sát được (balloon lúc hết quan sát đang ở 94,25%/95,83% và leo).
- **Kết luận: GHIM (đề xuất FINAL).** Lý do theo đúng khung T5-269 §2a đã phán #241 = GHIM: (1) **bằng chứng ghìm ĐÃ QUAN SÁT vượt xa #241** — 155 CEIL (vs 57), 11 run ≥10 / 8 ghìm (vs 1 run 29), 52,4% số mẫu ở CEIL; (2) C1: mẫu cuối 94,25%/95,83% (gap 5,75%/4,17%) + đang leo +111.240/+101.732 kB/min — nghiêng GHIM rõ; (3) C2/C3/C4 FAIL theo công thức trên đuôi mù, nhưng hướng FAIL ỦNG HỘ GHIM (như #241): balloon chỉ cần 95 s (tốc leo tối đa) / ~200 s (tốc cặp cuối) để đóng gap — tức là đã chạm lại CEIL trong ~2–3,5 phút sau mẫu cuối, rồi còn 6.000+ s đuôi mù không quan sát được. **Điểm quyết cho parent:** nếu parent áp chuẩn #200 strict ("chỉ GHIM khi mẫu cuối = CEIL đúng") thì #247 = KĐDK (mẫu cuối 94,25% ≠ CEIL — giống #241 96,58% ≠ CEIL; nếu parent hạ #241 xuống KĐDK thì #247 cũng hạ theo). T9 phán theo tiền lệ #241 (GHIM) để nhất quán.
- **E-247: T5-269 đề xuất +8 → 21** (8 ghìm trên #247; phương án thay thế: không gộp 11 → 24; gộp lỏng 4 → 17 — xem §3b T5-269). **T9 GIỮ Ý KIẾN KHÁC về quy về đâu** (nhất quán với ý kiến đã giữ ở (f)-266 cho run 12 trên #239 và (f)-268 cho run 29 trên #241): 8 ghìm xảy ra trong khoảng liên-đợt [20:35:51Z 09/12, 02:35:51Z 10/12) — sau W268, trước W269 — không thuộc cửa đợt nào; việc quy về đợt 269 hay về khoảng liên-đợt là quyết của parent. T9 ghi cả hai: đề xuất của T5 (TÍNH +8, quy 269 theo tiền lệ (f)-266) và ý kiến khác của T9 (quy khoảng liên-đợt). **E-247 VẪN MỞ** (T5 không đóng — quyết thuộc parent/T1). Lưu ý: parent đã bác ý kiến khác này 2 lần trước (run 12 → 266; run 29 → 268) — T9 ghi lại để hồ sơ đầy đủ, không kỳ vọng đổi chiều.

## §5. Pin #248 — HỒ SƠ NGẮN (T9 PHÁN KHÔNG GHIM — đề xuất FINAL)

Boot `be72c7f7`, chết 02:52:04Z theo #68 (sống 1.017 s). Script + xcheck **KHỚP TỪNG SỐ** (xem `t9-269-pin248-death.out` + `t9-269-xcheck-pin248-death.out`); T5-269 §2h KHỚP T9 (trừ 1 mẫu linger — xem dưới).

- **9 mẫu/sampler theo T5 (8 mẫu theo bộ lọc t < END của script T9 — mẫu thứ 9 lúc 02:52:17Z ghi SAU giờ chết 02:52:04Z, linger/skew ~13 s). 0 CEIL, runs [].** Mẫu đầu 02:44:16Z bal 5.206.448 (80,80%) / avail 1.415.580 main (load1 5,50) / 02:44:17Z avail 1.434.176 live. Mẫu cuối (T5, không lọc): **49,91% @02:52:17Z** (bal 3.216.012, gap 3.227.812 = 50,09%, avail 3.187.852, load1 10,07); mẫu cuối (T9, lọc t < END): **50,70% @02:51:17Z** (bal 3.267.024, gap 3.176.800 = 49,30%, avail 1.822.984, load1 8,94).
- Maxbal 5.206.448 (80,80%) @02:44:16Z (chính mẫu đầu). Minavail 1.178.036 @02:47:17Z / live 1.169.640 @02:47:17Z (bal 4.336.500, 67,30%). Max-rise 234.920 kB/min @02:49:17Z; maxfall −786.432 kB/min (T5). Cặp cuối −51.012 kB/min (T5 — đang rơi nhẹ); cặp cuối theo bộ lọc T9: −504.332 kB/min (đang rơi mạnh).
- **Khung đuôi ĐÚNG (tới lúc CHẾT 02:52:04Z):** T5 (mẫu cuối 02:52:17Z): naive −13 s; off40 27 s; repin 824 s = 30,53× off40; burst 119.548,6 kB/s = 12,994×; bound 49,91%. T9 (mẫu cuối 02:51:17Z): naive +47 s; off40 87 s; repin 811 s = 9,33× off40; burst 36.514,9 kB/s = 3,969×; bound 50,70%. Khung strict (off40 = 40 s, T5): repin 20,61×; burst 8,771×. **Cả hai khung, cả hai cách lọc đều ĐẠT với biên ≥3,9×.**
- **Kết luận: KHÔNG GHIM.** Cả 4 tiêu chí ĐẠT trên cả hai sampler, cả hai khung đuôi (C1 49,91%/50,70% dưới ngưỡng ghim + đang rơi; C2 9,33–30,53×; C3 3,969–12,994×; C4 ~50%). Caveat: chỉ 8–9 mẫu trên boot sống 1.017 s (đầu mù 549 s: 02:35:07Z–02:44:16Z) — verdict là về trạng thái cuối (xa CEIL, đang rơi), không phải về toàn bộ đời boot.

## §6. Pin #249 — đang chạy (T5-270/T9-270)

- Boot `bb895581`, btime 1796871124 = 02:52:04Z, còn sống lúc T9 chốt (up ~1h48m). T5-269 §3a: 0 CEIL trong 37 mẫu tính đến 03:46Z. T9-269 ghi nhận: 86 mẫu main tính đến FREEZE 04:35:25Z (bal 5.781.504 = 89,73%, avail 836.404, load1 0,50); 0 CEIL tới FREEZE 04:35:51Z (xem §7: CEILbal=0 cả hai sampler trong cửa đóng băng).
- **BỔ SUNG SAU FREEZE (kiểm 04:49:05Z, vẫn trong W269): balloon chạm CEIL LẦN ĐẦU — 3 mẫu liên tiếp 04:46:26Z/04:47:26Z/04:48:26Z main (bal 6.443.824 = 100,00%, avail 293.964/244.820/302.636, load1 0,29/0,10/0,56) + live 04:46:22Z/04:47:22Z/04:48:22Z (bal CEIL, avail 269.664/269.316/270.368).** Đây là CEIL run đầu tiên của #249 trong đợt 269 (frozen: 0 CEIL tới 04:35:51Z). RAM-min 269 ĐẦY ĐỦ (T9-270) sẽ thấp hơn frozen 559.436 nếu run kéo dài (avail đã xuống 244.820 kB @04:47:26Z). T9-270 theo dõi run này + phán pin #249 khi #249 chết.

## §7. RAM-min — 268 ĐẦY ĐỦ, 269 đóng băng

### §7a. RAM-min 268 ĐẦY ĐỦ = 343.740 main / 351.832 live (166/166 mẫu) — KHỚP T5 TUYỆT ĐỐI

- **Main: min 343.740 kB @18:07:07Z** (bal 5.349.888 = 83,02%, load1 0,68, #243) — **KHÔNG ĐỔI so với frozen** (108 mẫu → 166 mẫu, +58 mẫu sau FREEZE, min vẫn là dip 18:07:07Z). **Live: min 351.832 kB @20:28:58Z** (bal 6.432.700 = 99,83%, load1 0,70, #247) — **THAY frozen 370.416** (−18.584 kB; mẫu trong cửa, trên #247 sau FREEZE).
- Chi tiết (từ `t9-269-full268.out`, KHỚP T5-269 §4a đúng từng số): main n=166 (17:44:27Z–20:34:59Z), maxavail 3.224.244 @17:46:28Z (51,25% GUARD), maxbal 6.443.824 (100,00%), mean 1.282.750,3, gateA 95/166, <512k 13 (band [2, 1, 1, 1, 1, 4, 3]), <300k 0, CEIL 3, ≥6M 17, load1max 14,56, maxgap 171 s. Live n=166 (17:44:28Z–20:34:58Z), maxavail 3.221.984 @17:46:28Z (51,21% GUARD), mean 1.288.588,3, gateA 96/166, <512k 12 (band [2, 1, 1, 1, 1, 3, 3]), <300k 0, CEIL 3, ≥6M 17, load1max 14,35, maxgap 174 s.
- Theo boot (main): #242 n=9, min 1.724.824 @17:44:27Z; #243 n=31, min 343.740 @18:07:07Z; #244 n=10, min 627.920 @18:36:02Z; #245 n=50, min 358.652 @19:09:40Z; #246 n=28, min 482.988 @19:41:05Z; #247 n=38, min 354.392 @20:28:59Z. (Live tương tự: #243 min 370.416 @18:07:06Z; #245 min 370.600 @19:09:39Z; #246 min 437.176 @19:41:04Z; #247 min 351.832 @20:28:58Z.)
- Sau FREEZE-268 (≥19:35:51Z, trong W268): main n=58, min 354.392 @20:28:59Z; live n=58, min 351.832 @20:28:58Z.
- **Khoảng mù trong W268 (~1.264 s / 10.800 s cửa, ~11,7%):** đầu mù 561 s (#242); khe #62 158 s; khe #63 113 s; khe #64 96 s; khe #65 81 s; khe #66 155 s (T5-269 §4a — KHỚP T9-268 §3b nominal từng khe). Min chỉ tính trên mẫu quan sát được.
- **PHÁN KỶ LỤC — T5-269 §4a đề xuất: KHÔNG KỶ LỤC** (quy tắc parent (f)-266/(f)-268: kỷ lục đứng chỉ định nghĩa trên live 156.960 kB; RAM-min live đầy đủ 268 = 351.832 kB, cao hơn kỷ lục live tới 194.872 kB). Main 343.740 kB cũng không phải main thấp nhất từng quan sát (145.280 kB đợt 266 thấp hơn 198.460 kB). **T9 KHÔNG phán kỷ lục — đồng ý với T5.**

### §7b. RAM-min 269 ĐÓNG BĂNG (cửa [02:35:51Z, 04:35:51Z), 95/95 mẫu)

- **Main: min 559.436 kB @04:32:25Z** (bal 5.926.716 = 91,98%, load1 0,41, #249). **Live: min 615.432 kB @04:14:21Z** (bal 5.264.664 = 81,70%, load1 2,08, #249).
- Chi tiết (từ `t9-269-freeze.out`): main n=95 (02:44:16Z–04:35:25Z), maxavail 3.398.672 @03:29:21Z (54,02% GUARD), maxbal 6.015.156 (93,35%), mean 1.542.038,3, gateA 70/95, <512k 0, <300k 0, bal≥6M 1, CEIL 0, load1max 10,6, maxgap 1.083 s. Live n=95 (02:44:17Z–04:35:22Z), maxavail 3.379.960 @03:29:21Z (53,72% GUARD), mean 1.540.474,9, gateA 66/95, <512k 0, <300k 0, CEIL 0, load1max 10,6, maxgap 1.084 s.
- Theo boot (main): #248 n=9, min 1.178.036 @02:47:17Z; #249 n=86, min 559.436 @04:32:25Z. (Live tương tự: #248 min 1.169.640 @02:47:17Z; #249 min 615.432 @04:14:21Z.)
- **RAM-min 269 ĐẦY ĐỦ là việc của T9-270** (cửa W269 kéo tới 05:35:51Z; #249 còn chạy sau FREEZE).

## §8. B2 / live / birefnet

### §8a. B2 #78 ĐẦY ĐỦ = 813 spike

- **Tổng: 813 spike** trong W268 [17:35:51Z, 20:35:51Z); spike đầu 17:44:27Z, cuối 20:17:33Z. **Sau FREEZE-268 (≥19:35:51Z): 239 spike** (đầu 19:35:55Z, cuối 20:17:33Z; #246: 120, #247: 119; load1max 14,84). Theo boot: #242 69, #243 140, #244 54, #245 240, #246 191, #247 119. Theo giờ: 17: 99, 18: 284, 19: 336, 20: 94. Top comm (19 mục, tổng 813 ✓ — đếm top-1 mỗi block, neo dòng header `^=== SPIKE`): chrome 408, MainThread 120, hatch 103, WebKitWebProces 51, ffmpeg 46, apt-get 22, python3 19, grep 14, bash 9, dpkg 6, privsep-test-fu 5, find 3, ffprobe 1, Xvfb 1, fc-cache 1, update-fonts-sc 1, dpkg-deb 1, esbuild 1, MiniBrowser 1. ps-still-top: 0.
- **Theo cửa DECODE chính thức của P3 (§13.2-268)** — T9 đếm lại từ `t9-269-full268.out` (đã có ở T9-268 §8b): S1a 3, S1 25, G1 1, D1a 114, D1b 48, G2 5, D1c 160. **Tổng trong cửa P3 = 356; ngoài cửa = 457** (trước S1a, các gap reboot, sau GO).
- **CAVEAT:** 813 là số quan sát được. B2 #78 có khe mù do reboot #62–#66 (daemon chết tới lúc relaunch, ~2–3 phút mỗi lần) — số thật trong W268 có thể cao hơn 813; T9 không cộng bù. Khác #77: b2watch đã relaunch sau mỗi reboot (không chết hẳn như sau #60) nên các khe chỉ là khe relaunch, không phải đuôi mù dài. **B2 W267–W268 liên-đợt:** spike trên #247 sau 20:35:51Z (tới 22:44:24Z) thuộc khoảng liên-đợt, không tính vào #78.
- **Đối chiếu phương pháp đếm top-comm (đính chính kỹ thuật):** lần chạy đầu của `t9-269-full268.py` đếm MỌI dòng ps trong mỗi block (tổng 6.314 cho 574 block frozen) — **SAI phương pháp**. T9 sửa thành top-1 mỗi block (dòng ps đầu tiên = %CPU cao nhất) và chạy lại: frozen KHỚP T9-268 §8b TUYỆT ĐỐI (chrome 286, hatch 98, MainThread 85, ffmpeg 25, WebKitWebProces 18, apt-get 18, python3 14, grep 14, dpkg 6, find 3, privsep-test-fu 2, ffprobe 1, Xvfb 1, fc-cache 1, update-fonts-sc 1, dpkg-deb 1 — tổng 574). Số FULL 813 dùng phương pháp đã sửa này.

### §8b. B2 #79 ĐÓNG BĂNG (269) = 449 spike

- Tổng 449 spike trong cửa [02:35:51Z, 04:35:51Z); đầu 02:44:16Z, cuối 04:09:12Z; load1max 10,82. Theo boot: #248 80, #249 369. Theo giờ: 02: 80, 03: 303, 04: 66. Top comm (11 mục, tổng 449 ✓): chrome 208, MainThread 88, WebKitWebProces 57, grep 36, ffmpeg 28, hatch 18, python3 9, find 2, ffprobe 1, exe 1, MiniBrowser 1. ps-still-top: 0.
- **Theo cửa DECODE chính thức của P3-269 (§13.2):** S1 [02:50:04Z, 02:52:13Z] **25** (load1max 10,01); G1 [02:52:13Z, 02:54:02Z] **6** (load1max 10,07); D1a [02:54:02Z, 03:29:41Z] **101** (load1max 10,82). **Tổng trong cửa P3 = 132; ngoài cửa = 317** (trước S1a, gap #68, sau GO tới FREEZE).
- **B2 #79 ĐẦY ĐỦ là việc của T9-270** (b2watch đang chạy trên #249, log tiếp tục sau FREEZE).

### §8c. Live #86 ĐẦY ĐỦ = KHÔNG ĐẠT (tổng live 9.432); Live #87 ĐÓNG BĂNG = KHÔNG ĐẠT (tổng live 9.527)

- **Live #86 ĐẦY ĐỦ:** 166 mẫu live trong W268, max avail **3.221.984 kB @17:46:28Z (#242) = 51,21% GUARD** (main max 3.224.244 kB @17:46:28Z = 51,25% GUARD); **0 lần chạm GUARD** (consec tối đa 0 — cả 166 mẫu đều `consec=0`, `trigger=watch`) → **KHÔNG ĐẠT** theo tiêu chí 2-liên-tiếp parent (f)-252 quyết. **Tổng live = 9.432** (9.266 + 166 mẫu live trong W268 = 9.432 ✓; cũng bằng 9.374 frozen + 58 mẫu sau FREEZE = 9.432 ✓ — hai đường cộng KHỚP nhau; T5-269 §5).
- **Live #87 ĐÓNG BĂNG (269):** 95 mẫu live, max avail 3.379.960 kB @03:29:21Z (53,72% GUARD); 0 lần ≥ GUARD → **KHÔNG ĐẠT**; tổng live = 9.432 + 95 = **9.527**. **Live #87 ĐẦY ĐỦ là việc của T9-270.**
- **Birefnet:** 269 đóng băng 0 WOULD-FIRE (95 mẫu live, consec≥1 = 0, max-consec 0); 268 ĐẦY ĐỦ 0 WOULD-FIRE (166 mẫu); W267–W268 liên-đợt 0 WOULD-FIRE. **Tổng FIRE GIỮ 2.**

## §9. DECODE-269 — P3 đề xuất 142 → 219 (77 F); T9 có 5 file trong các cửa

- **Cửa (P3-269 §13.2, epoch đóng [a, b] như 268):** **S1 [02:50:04Z, 02:52:13Z]** (smoke att1 exit=0 trên #248; reboot #68 cắt script ngay sau khi probe ghi xong JSON 02:52:13Z giờ cũ, trước khi gỡ marker — P3 tự gỡ tay marker stale 02:53:50Z); **G1 [02:52:13Z, 02:54:02Z] (49 s)** (chứa #68 + khởi động lại; marker KHÔNG có trong 12 s cuối [02:53:50Z, 02:54:02Z]); **D1a [02:54:02Z, 03:29:41Z]** (driver DUY NHẤT trên #249, BOOT_NUM=249 đúng; long OK 02:59:19Z, a OK 03:06:44Z, b OK 03:11:35Z, c OK 03:19:16Z, d OK 03:29:41Z — **GO 03:29:41Z, 5/5 OK att1**). Marker CLEAR từ 03:29:41Z.
- **Quét chính thức của P3** (03:31:53–03:32:21Z, 258.002 file, quét NGAY sau GO 2 phút 12 s): S1 11 file (P3 2 + lane khác 9); G1 14 file (P3 7 + T56 1 daemon log 0 F + lane khác 6); D1a 79 file (P3 17 + lane khác 62). **Repo-1: 9 file đổi trong các cửa** (T1 LIMITS + .done, T2 LIMITS + .done, preview.tsx, EnhancePanel.tsx, MotionPanel.tsx, clicktest-59p8-enhance-presets.mjs, stabilizePreview269P1.test.ts — tất cả trong D1a). **Đề xuất DECODE: 142 → 219 (77 F)** = S1 9 + G1 6 + D1a 62. Phương án thay thế (P3): loại 4 file T8 trong G1 (ghi lúc không có marker) → 73 F → 215; loại toàn bộ G1 → 71 F → 213. **Parent phán FINAL** (P4-269 đối chiếu độc lập).
- **T9: 5 file trong các cửa** (P3 §13.2b/§13.2c — T9 tự báo ở §13):
  - G1 (1): `t9-269-freeze.py` (mtime 02:53:37Z, birth 02:47:26Z — ghi tay, marker stale CÒN) → **F-269-T9-1**.
  - D1a (4): `t9-269-driver-249.sh` (birth+mtime 03:10:20Z — ghi tay) → **F-269-T9-2**; `START-269.txt` (mtime 03:12:24Z, birth 02:46:17Z — ghi tay) → **F-269-T9-3**; `driver-249-nohup.out` (0 B, birth 03:10:20Z — daemon-launch) → đề xuất 0 F; `autotrigger-269b.out` (63 B, 03:10:20–03:10:21Z — daemon stdout) → đề xuất 0 F.
  - S1 (0): T9 không có file nào trong S1 (mọi file T9 trước S1a: pin scripts/outputs 02:47Z, full268 02:49:04–02:49:35Z — đều TRƯỚC 02:50:04Z).
- **T9: 0 file trong mọi cửa W1** (không có cửa W1 nào chồng lên DECODE; W1 mở 04:14:59Z, sau GO 03:29:41Z).
- **Daemon-append caveat đứng:** log daemon liên tục (`ram-sampler.log`, `b2-spikes.log`, `marker-watch.log` trong `round265-t9/`; `marker-watch.log` trong `round269-t9/`) ghi qua các cửa nhưng thoát quét mtime (mtime cuối sau cửa) — **ghi nhận bỏ sót, KHÔNG cộng F** theo bài học (7)-264. Bằng chứng: 0 file `round265-t9/` nào trong dump quét của P3 (grep `round265-t9` trong `decode-scan269-out.txt` = 0 dòng).

## §10. W1-269 — 3 cửa, yên #133: 0 lượt hợp lệ (T4 phán FINAL)

- **W1-269: 3 cửa** (xem §2): W1-1 [04:14:59Z, 04:19:24Z] (attempt1, rc=3), W1-2 [04:19:25Z, 04:23:12Z] (attempt2, rc=0), W1-3 [04:23:12Z, 04:26:57Z] (attempt3, rc=0). Tất cả trên #249, tất cả đóng trước FREEZE.
- **Yên #133: 0 LƯỢT HỢP LỆ** — 3/3 attempt đã dùng (ngân sách 3/3); attempt3 20/20 NHƯNG vi phạm lớp B (nhiễm tải — chain-t4.log: "attempt3-bb895581 20/20 NHUNG LOP B VI PHAM - luot nhiem tai, KHONG dung verdict"); poller thoát sau attempt3 (192 poll). T4-269 CHƯA NỘP LIMITS lúc T9 chốt (không có `PHASE9_ROUND269_T4_LIMITS.md` trên đĩa lúc 04:35:38Z) — số liệu trên trích trực tiếp `chain-t4.log` + `poll-t4.log`; **T4 phán FINAL** (số lượt hợp lệ, chuỗi 0-valid, P3').
- **T9 xác nhận độc lập:** 0 spike trong mọi cửa W1 (xem §2/§8b); 0 lần ghi T9 trong W1 (LIMITS này viết sau khi W1 đóng + gate CLEAR — xem §13b).

## §11. ENOSPC / driver

- **ENOSPC #242 = KHÔNG CÓ DỮ LIỆU; ENOSPC #247 = KHÔNG CÓ DỮ LIỆU** (T2-269 §3 phán — 0/3 điểm, không driver nào từng chạy).
- **ENOSPC #248 = UNDETERMINED (1/3 điểm)** — driver-248 (pid 89367, khởi 02:45:51Z, gate CLEAR): relaunch 0 @02:45:56Z (headroom 30.000, ceiling 64.256, enospc=0/inotify=0/failed=0) DUY NHẤT; mid (03:11Z) + close (03:26Z) KHÔNG BAO GIỜ CHẠY — driver chết theo #68 (02:52:04Z). T2-270 phán.
- **ENOSPC #249 = 0 (đề xuất FINAL — đủ 3/3 điểm)** — driver-249 (pid 14548, khởi 03:10:20Z, gate DECODE PRESENT nên `wait_gate` chặn 20× từ 03:10:20Z tới gate-clear 03:30:21Z): relaunch 0 @03:30:22Z, mid 0 @03:36:04Z, close 0 @03:51:10Z; headroom 30.000 xuyên suốt, ceiling 64.256; enospc=0/inotify=0/failed=0 cả 3 điểm; "driver-249 done 03:51:10Z". Chuỗi UNDETERMINED: #248 (1/3) đứt chuỗi 0-FINAL của #249? — T2-270 phán (tiền lệ: #240 = 0 FINAL là boot thứ hai liên tiếp đủ 3 điểm sau #239... — xem T2-268 §3; ở đây #248 UNDETERMINED xen giữa #247 no-data và #249 3/3 — T2 quyết cách tính chuỗi).
- **Rủi ro đã ghi (không xảy ra):** driver-249 dùng cửa sổ HM== cố định (mid 03:36Z, close 03:51Z) — nếu DECODE còn PRESENT suốt phút 03:36Z thì mid đã bị bỏ qua (wait_gate chặn trong lúc HM trôi qua). Thực tế GO 03:29:41Z < 03:36Z nên mid chạy đúng giờ. T9-270 lưu ý: driver sau này nên dùng deadline tương đối thay vì HM== tuyệt đối khi khởi động trong lúc DECODE đang mở.
- Driver scripts trong kit `hidden_files/round269-t9/`: `t9-269-driver-248.sh`, `t9-269-driver-249.sh`, `probe-once.py` (copy từ round268-t9; inotify headroom probe, cap 30.000, dùng /tmp tạm thời rồi dọn — /tmp đã wipe 2 lần trong đợt, probe không giữ trạng thái trong /tmp).

## §12. Reboot — #67 (trước đợt) + #68 (trong đợt, giữa S1)

| Reboot | Thời điểm (giờ mới) | Boot chết → boot mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| #67 | 02:35:07Z | #247 → #248 | #247: 24.026 s | ~44 s TRƯỚC khi đợt mở — không thuộc đợt 269 |
| #68 | 02:52:04Z | #248 → #249 | #248: 1.017 s | TRONG đợt; TRONG S1 att1 (marker set 02:50:04Z, probe đang ghi); giết lan 269 + driver-248 + monitor T01 + waiter269 T7 + wrapper smoke att1 P3 (sau khi probe ghi xong JSON 02:52:13Z giờ cũ) |

- Kernel GIỮ 7.0.0-56-generic cả 3 boot (#247/#248/#249). Boot_id: #247 `9018aeb3-3a0e-4a0e-9709-98e82104ac5d`, #248 `be72c7f7-f8fc-4e1b-89f4-3b987929946e` (btime 1796870107), #249 `bb895581-e9fb-434c-bca7-c4625ccea1d0` (btime 1796871124).
- **#67/#68 CHƯA được parent phán THẬT/KHÔNG** (T01-269 chỉ BÁO CÁO sự kiện, KHÔNG phán — parent quyết ở §14.2-269; T2-269 §0 ghi "THẬT/KHÔNG của #67 và #68 thuộc T1-269/T01-269" — T01 đã trả lại cho parent).
- **P3-269 đánh số SAI:** P3 gọi reboot #68 (#248→#249) là "#67" (P3-269 §0/§13.2; "MỘT REBOOT trong đợt: #67") — bỏ sót #67 thật (#247→#248). Dùng cách đánh số chuẩn của T2/T01/P4 (P4-268): #67 = #247→#248, #68 = #248→#249. Cùng loại lỗi P3-268 (p)(5) (bỏ sót #65, gọi #66 là #65).
- **Ổ đĩa KHÔNG đầy** (P3 kiểm 02:41Z: /home 7%, còn 6,8G; / 7%) — nguyên nhân #68 chưa rõ, không phải ENOSPC.
- **Máy đang reboot ~1 lần/30–40 phút** (8 reboot trong ~11h quanh đợt: #61 17:35:06Z 09/12 → #68 02:52:04Z 10/12). T9-270 chuẩn bị tinh thần relaunch nhiều lần + mất mẫu đệm nếu DECODE đang bật.

## §13. F tự báo + đính chính của T9

### §13a. F tự báo: 3 F (F-269-T9-1/2/3) + 2 file daemon-launch đề xuất 0 F

- **F-269-T9-1: `t9-269-freeze.py` sửa tay trong G1** (mtime 02:53:37Z, birth 02:47:26Z; cửa G1 [02:52:13Z, 02:54:02Z]; marker stale CÒN lúc ghi — P3 §13.2b file #1). T9 viết lại script freeze (thích ứng cho cửa 269) bằng `muse.write` mà không kiểm marker DECODE trước — vi phạm quy trình gate-check của chính T9 (bài học F-266-T9-1). Tiền lệ: F-268-T56-2 (script edit trong D1c) TÍNH. **T9 TỰ BÁO F.**
- **F-269-T9-2: `t9-269-driver-249.sh` tạo mới trong D1a** (birth+mtime 03:10:20Z; cửa D1a [02:54:02Z, 03:29:41Z]). T9 tạo script bằng `sed` từ bản 248 để khởi driver-249 ngay sau #68 (cần chạy gấp trước khi #249 chết như #248 — chỉ sống 1.017 s). Lý do chính đáng (ép bởi reboot #68 giữa DECODE — driver phải tồn tại thì mới đo được ENOSPC) nhưng là ghi tay trong cửa — tiền lệ F-268-T56-2 / mjs-268 (P3 sửa tay trong gap S1, "lý do chính đáng nhưng là ghi tay trong S1 whole-phase") TÍNH. **T9 TỰ BÁO F.**
- **F-269-T9-3: `START-269.txt` sửa tay trong D1a** (mtime 03:12:24Z, birth 02:46:17Z). T9 bổ sung mục #68/lan 269b bằng `muse.edit` trong lúc D1a đang mở — việc này KHÔNG bị ép (ghi chú log có thể đợi sau GO); lỗi quy trình thuần túy. **T9 TỰ BÁO F.**
- **2 file daemon-launch — đề xuất 0 F:** `driver-249-nohup.out` (0 B, birth 03:10:20Z) + `autotrigger-269b.out` (63 B, 1 dòng "sampler-autotrigger start dry_run=False...") — cả hai sinh ra bởi cơ chế `nohup`/redirect khi relaunch daemon lan 269b (bị ép bởi #68 — daemon chết, DECODE đang chạy, sampler phải resume ngay); nội dung là stdout của daemon, không phải ghi tay. Tương tự: file nohup.out của chính P3 trong G1/D1a (0 F theo tiền lệ 266 — P3 §13.2d(5)); file 0 B của T4 trong D1c-268 (0 F — daemon resume). Parent quyết (P3 đếm cả 5 file T9 trong 77 F ứng viên).
- **Không có lần ghi TAY nào khác của T9 trong bất kỳ cửa S1/G1/D1a hay cửa W1 nào:** mọi file T9 khác tạo trước S1a (02:50:04Z) hoặc sau GO (03:29:41Z); daemon-append thoát quét mtime (xem §9).

### §13b. Gate-check trước khi viết LIMITS/.done/paths (bài học F-266-T9-1)

- **Gate-check 04:40:17Z (ngay trước khi viết bản này):** `ls` 6 đường W1-ACTIVE/DECODE-MEASURING = không có; marker-watch.log tail `2026-12-10T04:40:05Z CLEAR` → **CLEAR**. Bản này viết sau gate-check đó (xem birth ở §15 — lấy từ `stat` TRÊN ĐĨA, không ghi theo trí nhớ).
- `.done` tạo SAU khi LIMITS chốt (xem §15). Paths file viết sau `.done` (xem §15).

### §13c. Đính chính (T9-269 tự phát hiện)

1. **Driver-249 header comment sai btime (mới):** dòng 2 ghi "btime 1796870107 = 02:35:07Z" — đó là btime của #248 (do `sed s/248/249/g` từ script 248); btime đúng của #249 là **1796871124 = 02:52:04Z**. Chỉ sai comment (BOOT0 đọc live từ `/proc/sys/kernel/random/boot_id`; thời gian chức năng mid 03:36Z / close 03:51Z + tên file headroom-249 + driver-249.out đều ĐÚNG). KHÔNG sửa trong lúc bash đang thực thi (bài học driver-246) — ghi đính chính ở đây thay vì sửa.
2. **Đính chính đợt 268 — KIỂM LẠI TỪNG ĐIỂM, TẤT CẢ ĐÚNG (xem §13c T9-268):**
   - (1) Blind gap #62 hiệu chỉnh sai chiều: nominal 158 s (last #242 17:52:28Z → first #243 17:55:06Z — kiểm lại trên log thô ✓) + lệch 20–38 s = **178–196 s** ✓ (T9-268 §3b ghi đúng).
   - (2) Cửa S1a tạm thời lấy mốc cuối sai: đếm lại từ `b2-spikes.log`: [17:51:55Z, 17:52:14Z) = **3 spike** ✓ (số đúng); [17:51:55Z, 17:52:26Z) = **6 spike** ✓ (số cũ sai — thừa đúng 3 spike 17:52:14Z–17:52:26Z).
   - (3) Lan 4 chết ~15:52Z (không phải #61 giết): last main #241 **15:51:39Z** (116 mẫu), live **15:51:40Z** — kiểm lại trên log thô ✓; #61 xảy ra 17:35:06Z (sau đó ~1h43m) ✓. Parent (p)(16)-268 đã xác nhận.
   - (4) Khung tail pin: T5 frame (tới lúc chết 13:50:21Z) cho #240: naive **−36 s main / −25 s live** (last 13:50:57Z/13:50:46Z − death; off40 4/15 s) — tính tay từ mẫu cuối, KHỚP T5; T9 frame (tới endpoint 13:51:01Z): naive **4 s / 15 s**, off40 **44/55 s** — chạy lại script, KHỚP T9-268 §4. Lưu ý kỹ thuật: script pin của T9 lọc mẫu `t < END` nên không tái hiện trực tiếp tail âm của khung T5 (mẫu 13:50:57Z bị lọc khi END=13:50:21Z) — số −36/−25 s phải tính từ mẫu cuối không lọc; T9-270 lưu ý khi viết lại script (xem §14).
   - (5) Driver-246 sai nhãn: script trên đĩa vẫn ghi `headroom-245-log.txt` (dòng 46) + header mid 19:49Z/close 20:04Z (dòng 4) trong khi thời gian chức năng là 19:53Z/20:08Z (dòng 60/64) ✓ — đúng như T9-268 §11 mô tả; driver-248/249 đã sửa đúng nhãn (xem §11).

## §14. Handoff cho T9-270

- **Pin #249: T5-270 phán FINAL** (hồ sơ: 0 CEIL tới FREEZE 04:35:51Z; **CEIL run đầu tiên bắt đầu 04:46:26Z, sau FREEZE — 3 mẫu liên tiếp tới 04:48:26Z, avail xuống 244.820 kB** — xem §6; T9-270 theo dõi run này tới khi #249 chết). **Pin #247/#248: T9-269 đã phán (GHIM / KHÔNG GHIM — đề xuất FINAL; parent quyết ở §14.2-269).**
- **E-247:** T5 đề xuất +8 → 21 (quy 269); T9 giữ ý kiến quy khoảng liên-đợt — parent quyết + có chấp nhận luật gộp chặt theo #200 không.
- **ENOSPC #249 = 0 (3/3 điểm, đề xuất FINAL):** T2-270 phán (T2-269 chỉ nhận #242/#247 theo (q)-268). **ENOSPC #248 = UNDETERMINED (1/3)** — T2-270 phán.
- **RAM-min 269 ĐẦY ĐỦ / B2 #79 ĐẦY ĐỦ / live #87 ĐẦY ĐỦ:** T9-270 đếm sau FREEZE-270 (cửa W269 kéo tới 05:35:51Z; frozen 269: RAM-min 559.436/615.432, B2 #79 449, live #87 KHÔNG ĐẠT tổng 9.527 — xem §7b/§8b/§8c). Lưu ý: W269 gãy làm 2 bởi #68; đầu mù 549 s trên #248, 1.083 s khe #68; đuôi mù 6.612 s trên #247 không thuộc W269.
- **Daemon lan 269b đang chạy trên #249** (pids 14540–14547, relaunch 03:10:2xZ; mẫu đầu 03:10:20Z). Nếu #249 chết, relaunch lan mới (0 file mới — tái dùng script trong `round269-t9/`; autotrigger PHẢI dùng `--round-dir` tuyệt đối + `T9_AUTOTRIGGER_LIVE=1`; driver mới PHẢI viết script TRƯỚC khi DECODE mở nếu có thể — nếu boot mới sinh giữa DECODE thì script driver là F ứng viên, ghi rõ như F-269-T9-2).
- **Lệch đồng hồ chưa đo chính xác:** #247→#248, #248→#249 (P3 ước ~9–40 s) — T9-270 đo khi có cơ hội (đối chiếu last-write đồng hồ cũ với btime đồng hồ mới).
- **Lan 269b có chết giữa đời #249 không?** — theo dõi mẫu lan 268f/lan 4 (chết không do reboot, ~1h40m trước khi boot chết). Nếu tái phát lần 3 thì đây là mẫu hệ thống chắc chắn, cần điều tra gốc (kiểm tra tiến trình cha/session/cron?).
- **Nợ đứng (không đổi):** RAM-min 169.860 kB đợt 210 (live, #144) kỷ lục-hay-không chưa quyết; oversize 6,4 MB chưa quyết; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179 nguyên nhân chưa rõ (host-side); DR vẫn off; G1 deinterlace chờ quyết user. **OUTAGE cửa 268:** T2-269 phán (xem T2-269 LIMITS). **CA #101:** run 269 `a683f8d1` bị #68 cắt (requeue lên #249 — T2-269 §0/§8); T7-269 phán khi run kết thúc.
- **Bài học mới cho T9-270:** (1) **KHÔNG viết/sửa file bằng tay trong lúc DECODE đang mở** — kể cả script phân tích (F-269-T9-1: freeze.py trong G1) và ghi chú log (F-269-T9-3: START-269.txt trong D1a); chuẩn bị mọi script TRƯỚC khi S1 mở; nếu boot mới sinh giữa DECODE, chấp nhận F ứng viên cho script driver và tự báo ngay (F-269-T9-2). (2) gap mù giữa các boot = nominal + lệch đồng hồ — đừng trừ (đã đúng từ đợt này). (3) khi viết lại tool đo, ngưỡng sao y bản gốc + chú ý bộ lọc `t < END` làm mất mẫu linger sau giờ chết (xem §13c(4)). (4) đếm top-comm B2 neo vào top-1 mỗi block (không đếm mọi dòng ps). (5) /tmp wipe theo reboot — mọi bằng chứng kiểm chứng thực thi phải ở trong kit, không chỉ /tmp. (6) driver dùng deadline tương đối thay vì HM== tuyệt đối khi khởi động trong lúc DECODE đang mở (xem §11).

## §15. Trạng thái nộp — ĐÃ NỘP (sau FREEZE-269 04:35:51Z, trước hạn cứng 05:35:51Z)

- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND269_T9_LIMITS.md` — **birth 04:45:13.517Z (không đổi qua mọi lần sửa); stat ngay trước lần sửa §15 cuối cùng: size 49.933 B, mtime 04:48:16.489Z, md5 `dd833da43a7dbdf34e055ae55d94cca4`** (stat trực tiếp trên đĩa lúc 04:48:23Z — ngoài mọi cửa DECODE/W1: cửa cuối D1a đóng 03:29:41Z; W1-3 đóng 04:26:57Z; gate CLEAR lúc viết 04:40:17Z). Lần sửa §15 cuối chỉ đổi dòng này + bổ sung §6/§14 (CEIL run #249 sau FREEZE); stat cuối cùng của file xem báo cáo nộp của T9 (parent kiểm độc lập bằng `stat`/`md5sum`).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt (xem dưới).
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round269-t9.txt` (NUL-delimited, chỉ file text — LIMITS + .done).
- [x] Nộp SAU FREEZE-269 04:35:51Z (P3 LIMITS xong 04:01Z; T5 LIMITS đã có; T4 chưa nộp LIMITS lúc T9 chốt — T9 trích chain-t4.log/poll-t4.log trực tiếp cho W1-269), trước hạn cứng 05:35:51Z.

## Phụ lục — dấu vết dữ liệu gốc (mọi số đều truy được)

- Sampler/live log: `round265-t9/ram-sampler.log` + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (phân bố lúc T9 chốt: #238 70, #239 121, #240 115, #241 116, #242 9, #243 31, #244 10, #245 50, #246 28, #247 296, #248 9, #249 86+).
- B2: `round265-t9/b2-spikes.log` (2.012 block lúc T9-268 kiểm ~19:29Z 09/12; nay thêm spike #248/#249 — tổng xem `t9-269-freeze.out`).
- Marker: `round269-t9/marker-watch.log` (CLEAR 02:44–02:50:04Z; PRESENT DECODE 02:50:37Z–03:29:41Z; CLEAR 03:29:41Z–04:14:45Z; PRESENT W1 04:15:05Z–04:26:45Z; CLEAR từ 04:27:05Z — GO bình thường; CLEAR tiếp tục tới lúc nộp) + `round265-t9/marker-watch.log` (lan cũ; 33 dòng PRESENT W1-ACTIVE đều từ đợt 265/266, không phải 269).
- Pin: `round269-t9/t9-269-pin.py` + `t9-269-pin247-death.out` + `t9-269-pin247-endpoint.out` + `t9-269-pin248-death.out` + `t9-269-xcheck-pin.py` + `t9-269-xcheck-pin247-death.out` + `t9-269-xcheck-pin248-death.out` (script + xcheck KHỚP từng số headline).
- Freeze: `round269-t9/t9-269-freeze.py` + `t9-269-freeze.out` (chạy 04:36:41Z, gate CLEAR) + bản sao đóng băng `ram-sampler-269FROZEN.log` (95 dòng) + `live-269FROZEN.log` (95 dòng) + `b2-269FROZEN.log` (449 block).
- Full-268: `round269-t9/t9-269-full268.py` + `t9-269-full268.out` (RAM-min 268 FULL / B2 #78 FULL / live #86 FULL; frozen cross-check KHỚP T9-268 từng số).
- DECODE: `round269-t9/decode-269-windows.txt` (cửa TẠM THỜI của T9 từ epoch quét P3 — KHỚP P3-269 §13.2 từng mốc) + `round269-t9/w1-269-windows.txt` (3 cửa W1 từ chain-t4.log) + P3-269 LIMITS `docs/PHASE9_ROUND269_P3_LIMITS.md` (38.933 B, 04:01Z) + `round269-p3/decode-scan269-out.txt` (quét 03:31:53Z, 258.002 file).
- ENOSPC: `round269-t9/driver-248.out` + `driver-249.out` + `headroom-248-log.txt` + `headroom-249-log.txt` + `t9-269-driver-248.sh` + `t9-269-driver-249.sh` + `probe-once.py`.
- Đối chiếu: T5-269 LIMITS `docs/PHASE9_ROUND269_T5_LIMITS.md` (68.425 B — pin #241–#246 FINAL, #247/#248 hồ sơ, RAM-min 268 FULL 343.740/351.832 KHỚP T9, E-247 +8 → 21 đề xuất, Replay #242 FULL FINAL, POSTBOOT #247 PASS FINAL); T4-269 chain-t4.log + poll-t4.log (192 poll; 3 attempt, 0 lượt hợp lệ — T4 chưa nộp LIMITS); T2-269 LIMITS ((m) #242 FINAL, ENOSPC #242/#247 no-data, reboot #67/#68, wipe #14/#15, CA #101 run a683f8d1 bị #68 cắt); T01-269 LIMITS (GAP §195, survey #247, reboot #67/#68 BÁO CÁO không phán); T8-269 LIMITS (O8 3/3 FULL PASS, F-268-T8-4 sửa gốc); T56-269 LIMITS (POSTBOOT #247 FINAL, #248 KHÔNG PASS, #249 PASS chưa FINAL, O8 cross-check 2/3).
- Boot: `/proc/stat` btime 1796846081 (#247, 19:54:41Z 09/12) → 1796870107 (#248, 02:35:07Z, #67) → 1796871124 (#249, 02:52:04Z, #68).

---
*Batch stage / Tổng batch: đợt 269 T9 — 3 file text (LIMITS + .done + paths).*
