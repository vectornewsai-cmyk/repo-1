# PHASE9_ROUND268_T9_LIMITS.md — T9-268 (sampler / daemon / pin / ENOSPC / balloon / FREEZE)

> Đợt 268 mở 17:35:51Z 09/12/2026 (00:35:51 +07 10/12); hạn cứng 20:35:51Z (03:35:51 +07 10/12); FREEZE-268 19:35:51Z.
> Boot lúc mở #242 (btime 1796837706 = 17:35:06Z, boot_id `b062a815-f7c5-41fe-a1a7-28f72747e7d8`; reboot #61 ~45 s TRƯỚC khi đợt mở — KHỚP brief).
> **Bản này nộp SAU FREEZE-268** (P3 LIMITS chỉ xong 19:47Z; T5 nộp ~19:53Z; giờ nộp chính xác của T9 xem §15), trước hạn cứng 20:35:51Z. Mọi verdict là **ĐỀ XUẤT** — parent phán FINAL ở §14.2-268.
> Neo parent §14.2-266 (agg 107.942 B / `85af5269`, ĐỢT SẠCH #47, tổng điền sẵn GIỮ 41, (q) parent-266 = 67): r266 = 14/32/32/29; 204–266 = 804/3.292/3.088/3.044. RAM-min 266 frozen = 145.280/487.456 (118/119 mẫu). B2 #77 frozen = 700; live #85 frozen = KHÔNG ĐẠT (tổng live 9.211); birefnet 0 WOULD-FIRE, tổng FIRE GIỮ 2. Pin #239 HỒ SƠ ĐẦY ĐỦ (121 mẫu, 23 CEIL, runs [12,9,2], mẫu cuối 47,42%) — T5-267 phán. Pin #240 HỒ SƠ TÓM TẮT (115 mẫu, 0 CEIL, mẫu cuối 50,15%) — T5-267 phán FINAL. Replay #238/#239 FULL FINAL (chuỗi FULL 9 → 10 → 11). E-247 11 → 12 (run CEIL 12 trên #239, quy về đợt 266; T9 giữ ý kiến khác — xem §5). **Đợt 267 BỊ BỎ QUA** (chốt chặn `round-in-progress.md` — đợt main-chat triển khai giao diện v4; lượt cron 267 không spawn luồng nào) — mọi bàn giao (q)-266 cho 267 dồn sang 268.

## §0. Verdict (parent phán FINAL ở §14.2-268)

- **Sampler v2 268: CHẠY.** Early-rate long+a **15/17 = 88,2% > 15%** (long 11/12, a 4/5); `SAMPLER268-ON` tạo 18:10:56Z. **Chuỗi BẬT 1 (266) → 2 (268)** — lần thứ hai liên tiếp BẬT. (A) ĐẠT, chuỗi 3 → 4 (P3-268 §10.1 — xem §1).
- **b2watch gate 268: TRIỂN KHAI XUYÊN SUỐT, KHÔNG CÓ SỰ KIỆN ĐỂ KIỂM CHỨNG.** Gate chạy trên cả 6 lan (268–268f); **0 cửa W1 trong đợt 268** (T4-268 §8: 0 attempt → 0 cửa) nên 0 poll bị chặn trong đợt; 3 dòng GATE-SUPPRESSED trong log đều từ đợt 266 (57 + 19 + 5). **0 spike trong cửa W1** (không có cửa). **0 vi phạm b2watch — T9 TỰ BÁO 0 F.** Chuỗi 0-vi-phạm đề xuất **GIỮ 0** (parent-266 đã phán GIỮ 0 sau F-266-P2-1 + F-266-T9-1 TÍNH; đợt 268 không thêm vi phạm).
- **Daemon: 6 lan, 5 reboot TRONG đợt (#62–#65) + 1 reboot SAU FREEZE (#66, 19:54:41Z).** Lan 268f đang chạy trên #247 (pids 4810–4816, relaunch 19:57:5xZ). Daemon lan 4 (T9-266, trên #241) chết ~15:51:39–15:52:00Z KHÔNG do reboot — nguyên nhân chưa rõ (xem §3). Blind gap #62 nominal 158 s (hiệu chỉnh đồng hồ ~178–196 s — xem §3).
- **Pin #240: HỒ SƠ ĐẦY ĐỦ** (115 mẫu, 0 CEIL, mẫu cuối 50,15% @13:50:57Z, maxbal 84,49%) — T5-268 đề xuất **KHÔNG GHIM FINAL** (xem §4). **Pin #241: HỒ SƠ ĐẦY ĐỦ** (116 mẫu, 57/56 CEIL, run dài nhất 29, mẫu cuối 96,58%) — T5-269 phán (xem §5). **Pin #242–#245: HỒ SƠ ĐẦY ĐỦ** (T5-268 §2d–2g; sơ bộ: #242 KHÔNG GHIM, #243 GHIM, #244 KHÔNG GHIM, #245 KHÔNG GHIM — T5-269 phán FINAL; xem §6). **Pin #246: 28 mẫu** (19:28:03Z–19:55:07Z, 0 CEIL, minavail 482.988 @19:41:05Z) — T5-269/T9-269 theo dõi (xem §6).
- **RAM-min 266 ĐẦY ĐỦ = 145.280 main / 408.512 live** (174/174 mẫu; main KHÔNG ĐỔI so với frozen, live THAY frozen 487.456). **KHÔNG KỶ LỤC** theo định nghĩa live-only (kỷ lục live 156.960 kB, đợt 254) — main 145.280 là giá trị main thấp nhất từng quan sát trên số đo ĐẦY ĐỦ (xem §7). RAM-min 267 chỉ có PARTIAL (284.260/296.148, 76 mẫu — không bao giờ đầy đủ).
- **B2 #77 ĐẦY ĐỦ = 716 spike** (700 frozen + 16 sau FREEZE, tất cả #240) — **CẬN DƯỚI** (b2watch chết theo #60; spike trên #241 sau 13:50:56Z không quan sát được — xem §8). **B2 #78 ĐÓNG BĂNG (268) = 574 spike** (xem §8). **Live #85 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng live 9.266. Live #86 ĐÓNG BĂNG (268) = KHÔNG ĐẠT, tổng live 9.374.** Birefnet: 0 WOULD-FIRE mọi cửa; tổng FIRE GIỮ 2 (xem §8).
- **DECODE-268: 139 → 139 (0 F)** — quét chính thức của P3 (256.395 file, 19:30:09Z; cửa S1a/S1/G1/D1a/D1b/G2/D1c, GO 19:11:29Z, 5/5 OK att1). **0 file T9 trong mọi cửa.** Daemon-append caveat đứng (xem §9).
- **W1-268: 0 cửa — KHÔNG CÓ SỰ KIỆN** (T4-268 §8; Yên #132: 0 lượt hợp lệ, gate không mở). **0 F W1.**
- **ENOSPC:** #240 = **0 FINAL (đề xuất)** — T2-268 phán; #241 = **KHÔNG CÓ DỮ LIỆU** (không driver nào chạy trên #241); #242/#243/#244 = không driver (boot chết trong DECODE); #245 = relaunch 0 DUY NHẤT, mid + close MẤT → **UNDETERMINED**; #246 = relaunch 0 + mid 0 (19:53:16Z), close MẤT theo #66 → **UNDETERMINED** (2/3 điểm); #247 = KHÔNG khởi driver (đợt đang đóng — T9-269 sở hữu; xem §11).
- **E-247: run CEIL 29 trên #241** (15:03:37Z–15:31:38Z, cả hai sampler khớp từng mẫu) — T5-268 đề xuất **TÍNH +1, tổng 12 → 13**, quy về đợt 268. **T9 GIỮ Ý KIẾN KHÁC** (như đã giữ ở (f)-266 cho run 12 trên #239): run xảy ra trong khoảng liên-đợt W267 [14:35:51Z, 17:35:51Z), không thuộc cửa đợt nào — parent quyết quy về đâu (xem §5).
- **F tự báo của T9 trong đợt 268: 0 F** (xem §13). **Đính chính của T9 trong đợt (xem §13):** (1) hiệu chỉnh blind gap #62 trong tóm tắt cũ sai chiều (trừ thay vì cộng lệch đồng hồ); (2) cửa S1a tạm thời của T9 lấy mốc cuối sai (btime #62 thay vì lúc marker dọn); (3) T2-268 §0 viết sai về cái chết của lan 4 (không phải #61 giết; quan sát tới 15:51:39Z, không phải 14:20Z).
- **Reboot #66 (19:54:41Z, SAU FREEZE):** #246 → #247 (btime 1796846081, boot_id `9018aeb3-3a0e-4a0e-9709-98e82104ac5d`); #246 sống 1.698 s. T2-269/T01-269 phán #61–#66 THẬT/KHÔNG.

## §1. Sampler v2 — CHẠY, chuỗi BẬT 1 → 2

- **Early-rate long+a (D1a, trên #243) = long 11/12 + a 4/5 = 15/17 = 88,2% > 15%** → `SAMPLER268-ON` tạo **18:10:56Z** (9 s sau "normal-a OK"; P3-268 `early-rate268.log` + `SAMPLER268-ON` 0 B — T9 kiểm trực tiếp: `long: 11/12 flush >= 6 s`, `EARLY-RATE long+a: 15/17 = 88.2%`, `QUYET: CHAY sampler v2 cho b/c/d`). Watcher P3: kiếp 1 pid 118360 start 17:48:49Z, chết theo #62; kiếp 2 pid 4768 restart 17:58:39Z sau reboot, kết thúc 18:10:56Z sau "normal-a OK" (đã xong việc — không restart nữa; KHÔNG dùng `pkill -f`, luật §13.2-265).
- **`conc268-long.log` (n=61) + `conc268-a.log` (n=47) + `conc268-b/c/d.log` (n=47 mỗi log)** đều tồn tại — sampler chạy cho cả 5 pass D1c (long rerun + a/b/c/d) vì cờ đã bật từ D1a (P3-268 §10.2).
- **Chuỗi BẬT: 1 (266) → 2 (268)** — lần thứ hai liên tiếp BẬT (266: 58,8%; 268: 88,2% — cao hơn hẳn). Sampler v2 HỒI PHỤC ở 266 sau gãy ở 265, và GIỮ BẬT ở 268.
- **(A) ĐẠT, chuỗi 3 → 4** (P3-268 §10.1): 0 mẫu RMS=0 sau first sound ở mọi pass (long/a/b/c/d/smoke, ph1); 0 chuỗi ≥3 mẫu 0 liên tiếp. **Lưu ý:** long #244 (D1b, bảo toàn trong `round268-p3/boot244/`) có **235 mẫu RMS=0 liên tiếp (idx 1524–1758), im lặng 13,7 s**, playhead đóng băng ~250,37, do rebuild #3 decode 43.654 ms — sự kiện (A) thật đầu tiên sau nhiều đợt, xảy ra dưới tải nặng (loadPreClick 5,42) — NHƯNG không tính vào (A) chính thức của 268 vì long #244 là pass bị supersede (JSON tại chỗ đã bị long #245 ghi đè; quy ước đứng: chỉ JSON tại chỗ mới tính; tiền lệ long #239 ở 266). Ghi nhận để T1/T5/T01 đối chiếu (P3-268 §10.10).

## §2. b2watch gate — triển khai xuyên suốt, 0 cửa W1 trong đợt

- **Gate chạy trên cả 6 lan** (`round268-t9/b2watch-gated.sh`, kế thừa từ 266 — gate mọi poll bằng W1-ACTIVE tại 5 đường: `~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `round268-t4/W1-ACTIVE`, `round267-t4/W1-ACTIVE`, `round266-t4/W1-ACTIVE`; khi marker PRESENT thì KHÔNG ghi spike nào cả — chỉ đếm trong bộ nhớ, flush 1 dòng GATE-SUPPRESSED sau khi marker dọn).
- **W1-268: 0 cửa** (T4-268 §8: 0 attempt → không cửa W1 nào mở → không file W1-ACTIVE nào từng tồn tại trong đợt; grep poll-t4.log + chain-t4.log = 0; ls 3 đường = không có). T9 xác nhận độc lập: grep TOÀN BỘ `round268-t9/marker-watch.log` (không chỉ tail) = **0 dòng PRESENT cho W1-ACTIVE** trong đợt 268; marker-watch-268 poll 20 s, CLEAR liên tục tới lúc nộp.
- **Hệ quả:** gate không có sự kiện nào để chặn trong đợt 268 (khác 266: 3/3 cửa, 81 poll load1 ≥ 3,0 bị chặn, 0 spike lọt). **3 dòng GATE-SUPPRESSED trong `b2-spikes.log` đều từ đợt 266** (57 dòng 13:35:14Z–13:37:07Z + 19 dòng 13:44:59Z–13:46:12Z + 5 dòng 13:50:45Z–13:50:54Z — khớp parent (o)-266). Không có dòng GATE-SUPPRESSED mới nào trong 268.
- **Spike vẫn chảy bình thường ngoài cửa DECODE/W1:** 574 spike trong cửa đóng băng 268 (xem §8); load1 thường xuyên ≥ 3,0 trên #246/#247 (load1max 15,39 trong cửa đóng băng).
- **Tự báo: 0 vi phạm b2watch trong đợt 268.** Mọi spike trong cửa W1 đều là vi phạm thật theo brief — nhưng không có cửa W1 nào, nên không có spike nào trong cửa W1. Chuỗi 0-vi-phạm đề xuất **GIỮ 0**.

## §3. Daemon — 6 lan, 5 reboot trong đợt + 1 sau FREEZE; lan 4 chết không do reboot

### §3a. Các lan 268 (0 file mới mỗi lần relaunch — tái dùng script, nohup → /dev/null, chỉ append vào log đã có)

| Lan | Boot | Relaunch | Pids (sampler / b2watch / marker-watch / marker-watch-268 / autotrigger) | Mẫu main đầu (avail / balloon / load1) |
|---|---|---|---|---|
| 268 | #242 | 17:44:27Z | 39374 / 39373 / 39376 / 39377 / 39378→94619* | 17:44:27Z: 1.724.824 / 4.005.228 (62,16%) / 6,47 |
| 268b | #243 | 17:55:06Z | 2896–2900 | 17:55:06Z: 1.058.208 / 4.078.588 (63,30%) / 7,36 |
| 268c | #244 | 18:27:01Z | 2186–2190 | 18:27:01Z: 1.399.404 / 5.143.472 (79,83%) / 4,14 |
| 268d | #245 | 18:37:38Z | 3111–3115 | 18:37:38Z: 1.482.516 / 5.070.608 (78,69%) / 4,21 |
| 268e | #246 | 19:28:03Z | 3120–3124 | 19:29:03Z: 1.274.524 / 4.947.216 (76,80%) / 3,28 |
| 268f | #247 | 19:57:5xZ | 4810 / 4811 / 4812 / 4813 / 4816 | 19:57:58Z: 1.725.972 / 4.469.884 (69,38%) / 5,32 |

\* Autotrigger lần đầu (pid 39378) viết nhầm cwd `~/autotrigger-live/` (do `--round-dir` tương đối resolve theo cwd của process); T9 kill bằng PID chính xác 39378 lúc 17:47:19Z, relaunch pid 94619 với `--round-dir` tuyệt đối. 3 mẫu live lạc (17:44:28Z/17:45:28Z/17:46:28Z) đã merge vào log live thật; thư mục lạc đã xóa. Không dùng `pkill -f` (luật §13.2-265).

- **Gate-check trước mỗi relaunch:** marker CLEAR (kiểm `ls` W1-ACTIVE/DECODE-MEASURING + tail marker-watch.log). Relaunch không tạo file mới — script đã có từ trước, log append-only.
- **START-268.txt** viết 17:45:01Z (birth 17:45:01.474Z trên đĩa, stat trực tiếp) — TRƯỚC S1a mở 17:51:55Z (xem §13).

### §3b. Blind gap giữa các lan (nominal — từ timestamp thô; hiệu chỉnh đồng hồ xem dưới)

| Reboot | Mẫu main cuối (đồng hồ cũ) → mẫu main đầu (đồng hồ mới) | Nominal | Lệch đồng hồ đo được | Hiệu chỉnh |
|---|---|---|---|---|
| #62 | 17:52:28Z (#242) → 17:55:06Z (#243) | 158 s | T4 ~20 s (poll #9); P3 ~38 s (trap-GO) | ~178–196 s |
| #63 | 18:25:08Z (#243) → 18:27:01Z (#244) | 113 s | T4 ~20 s; P3 ~33 s | ~133–146 s |
| #64 | 18:36:02Z (#244) → 18:37:38Z (#245) | 96 s | chưa đo chính xác (T4) | ~116–136 s (nếu lệch ~20–40 s) |
| #65 | 19:26:42Z (#245) → 19:28:03Z (#246) | 101 s | chưa đo (T5) | ~121–141 s (nếu lệch ~20–40 s) |
| #66 | 19:55:07Z (#246) → 19:57:58Z (#247) | 171 s | chưa đo | ~191–211 s (nếu lệch ~20–40 s) |

- **ĐÍNH CHÍNH (1):** tóm tắt cũ của T9 ghi blind gap #62 "158 s nominal, ~118–123 s hiệu chỉnh đồng hồ" là **SAI CHIỀU** (trừ thay vì cộng). Đồng hồ cũ chạy NHANH hơn (last write của boot cũ có timestamp SAU btime của boot mới), nên gap thật = nominal + lệch (không phải nominal − lệch). Với lệch đo được ~20 s (T4, qua poll) đến ~38 s (P3, qua trap-GO), gap #62 hiệu chỉnh ≈ **178–196 s**. Hai phép đo lệch khác nhau vì cả hai đều lẫn thời gian tắt/mở máy (shutdown/boot duration) chưa đo được — lệch thật nằm trong khoảng 20–38 s, không xác định chính xác hơn từ dữ liệu hiện có. T5-268 §7a ghi các gap nominal 158/113/96/101 s — khớp T9.
- **Freeze script báo maxgap 158 s** (nominal, tính trên timestamp thô — đúng theo định nghĩa của script; không hiệu chỉnh đồng hồ).

### §3c. Daemon lan 4 (T9-266, trên #241) chết ~15:52Z — KHÔNG do reboot

- **Lần ghi cuối:** sampler main 15:51:39Z, live 15:51:40Z, marker-watch-266 15:51:59Z, marker-watch (round265-t9) 15:52:00Z — tất cả dừng trong ~20 s. **Không có reboot** trong khoảng đó (#241 sống tới 17:35:06Z); không có bản ghi kill trong log đã kiểm. Blind gap #241 ≈ 15:52Z → 17:44:27Z (~2h52m tới lan 268; 6.207 s tới lúc #241 chết 17:35:06Z; 6.768 s tới mẫu đầu #242 17:44:27Z).
- **ĐÍNH CHÍNH (3):** T2-268 §0 viết "#61 giết lan 4" và "không có quan sát nào sau 14:20Z" — **cả hai đều SAI trên đĩa**: lan 4 chết ~15:52Z, còn #61 xảy ra 17:35:06Z (sau đó ~1h43m); quan sát sampler trên #241 kéo tới 15:51:39Z (116 mẫu, tới 15:51:39Z — xem §5). T5-268 §2d xác nhận độc lập thời điểm chết ~15:51:39–15:52:00Z.
- **Trùng thời gian (chỉ ghi nhận, không suy nguyên nhân):** cửa sổ triển khai giao diện v4 của main-chat (Giai đoạn 1, 13:20Z–16:34Z) — T5-268 §2d ghi nhận trùng thời gian. Khoảng cách giữa lúc daemon chết (~15:52Z) và lúc bắt đầu stall scheduler 16:15:34Z (gap 4.803,312 s, xem T2-268 §5 — ứng viên OUTAGE #24, parent phán) là ~23 phút — **không thể quy một nguyên nhân chung cho cả hai từ dữ liệu hiện có**.
- **Hậu quả:** RAM-min 267 không bao giờ đầy đủ (76 mẫu quan sát, 1h44m mù); pin #241 có đuôi mù 6.207 s (xem §5); B2 #77 là cận dưới (xem §8).

### §3d. /tmp wipe

- **5 lần wipe trong/xung quanh đợt 268:** #62 (17:52:26Z), #63 (18:25:14Z), #64 (18:36:22Z), #65 (19:26:23Z), #66 (19:54:41Z). T5-268 nộp nháp ở /tmp bị wipe 4 lần, tái tạo 4 lần từ context — mọi số chính KHỚP TUYỆT ĐỐI qua mọi lần chạy (xem T5 §6a). **Số đếm tích lũy KHÁC NHAU giữa T4 và T5:** T4-268 §1 ghi "tổng wipe 8 (cuối 266) → 12" sau #62–#65; T5-268 §6a ghi "#62 = WIPE #10 … #65 = WIPE #13" (tức 9 trước đợt). Lệch 1 — T9 không tự quyết; **T10/parent đối chiếu lại** (theo T5: #66 = WIPE #14; theo T4: #66 = WIPE #13).
- T9-268 không dùng /tmp cho dữ liệu (script + output đều trong kit `round268-t9/`); không mất gì theo wipe.

## §4. Pin #240 — HỒ SƠ ĐẦY ĐỦ (T5-268 đề xuất KHÔNG GHIM FINAL)

Boot `09416c60`, chết 13:50:21Z theo #60 (giờ chết ghi sổ; endpoint tính toán 13:51:01Z = btime #241 + 40 s, theo tiền lệ #239 ở (f)-266). Script `t9-268-pin.py` + xcheck `t9-268-xcheck-pin.py` (split-based, không regex) — **KHỚP TỪNG SỐ** (xem `t9-268-pin240.out` + `t9-268-xcheck-pin240.out`).

- **115 mẫu/sampler. 0 CEIL, 0 run.** Mẫu đầu 81,96% @11:56:40Z (bal 5.281.168, avail 1.260.280, load1 4,14) / live 78,91% @11:56:44Z (bal 5.084.560, avail 1.528.152, load1 4,21). Mẫu cuối **50,15% @13:50:57Z** (bal 3.231.404, gap 3.212.420 = 49,85%, avail 3.688.300, load1 4,28) / live 50,15% @13:50:46Z (avail 2.245.188, load1 3,09).
- Maxbal 84,49% @12:15:42Z (bal 5.444.260) / live 83,95% @12:07:44Z (bal 5.409.728). Minavail 145.280 @12:15:42Z (= RAM-min 266) / live 561.336 @12:15:44Z. Max-rise 379.357 kB/min @13:40:57Z / live 385.680 @13:40:46Z; cặp cuối +339.652 kB/min cả hai (đang leo).
- Đuôi (khung T9 — tới endpoint 13:51:01Z): naive 4 s main / 15 s live; off40 44/55 s. (C2) re-pin@max 508/500 s = 11,55×/9,09× off40 → ĐẠT; (C3) burst 7,94×/6,35× off40 → ĐẠT; (C1) hỗn hợp (mẫu cuối 50,15%, gap ~50%, nhưng đang leo +339.652); (C4) tỉ số >6× trên mọi offset 25–57 s → ĐẠT.
- **Khung đuôi của T5 (tới lúc CHẾT 13:50:21Z — khung ĐÚNG cho phán FINAL, T5 §6d(3)):** naive −36 s main / −25 s live (mẫu cuối GHI SAU giờ chết ghi sổ — linger/skew ~25–36 s, cùng mẫu #239); off40 4/15 s. (C2) khung strict (naive = 0 → off40 = 40 s): 12,5×/12,5× — vẫn ĐẠT. (C3) khung strict: 80.310,5 kB/s = 8,730× cả hai — vẫn ĐẠT. **Cả hai khung đều ĐẠT C2/C3 — verdict không đổi.** T9 ghi nhận đính chính khung tail của T5: script pin của T9 tính tail tới endpoint (btime boot sau + 40 s), không phải tới giờ chết ghi sổ — lần sau dùng khung tới lúc chết cho phán FINAL.
- **T5-268 §2b đề xuất: KHÔNG GHIM FINAL.** C1: 50,15% — dưới ngưỡng ghim (~100% + CEIL), ĐẠT với caveat sát vạch 50% (chỉ +9.492 kB trên vạch 50% = 3.221.912 kB; gap 49,85%) + đang leo. Tiền lệ #238 phán C1 ĐẠT ở 64,12% với caveat đang leo — 50,15% còn thấp hơn 14 điểm. Khớp T9-266 §3.13 đúng từng số tóm tắt. **T9 KHÔNG phán trước — T5-268 đã phán, parent quyết FINAL.**

## §5. Pin #241 — HỒ SƠ ĐẦY ĐỦ (T5-269 phán; T9 KHÔNG phán)

Boot `fde9d008`, chết 17:35:06Z theo #61 (reboot #61, 45 s TRƯỚC khi đợt 268 mở; endpoint = btime #242; đuôi mù 6.207 s do daemon chết ~15:52Z — xem §3c). Script + xcheck **KHỚP TỪNG SỐ** (xem `t9-268-pin241.out` + `t9-268-xcheck-pin241.out`).

- **116 mẫu/sampler (13:56:35Z–15:51:39Z main / 13:56:39Z–15:51:40Z live). 57 CEIL main / 56 live; runs main [4, 1, 1, 4, 8, 6, 29, 1, 1, 2], live [3, 1, 4, 1, 8, 6, 29, 1, 1, 2]; run dài nhất 29.** Mẫu đầu 91,18% @13:56:35Z (bal 5.875.532, avail 828.852, load1 1,56). Maxbal 100,00% CEIL @14:02:35Z / live @14:02:39Z. Minavail 284.260 @14:42:37Z (bal CEIL) / live 296.148 @14:42:39Z. Mẫu cuối **96,58% @15:51:39Z** (bal 6.223.680, gap 220.144 = 3,42%, avail 616.984, load1 0,37) / live @15:51:40Z (avail 637.872). load1max 1,56/1,60 — máy lặng suốt (0 mẫu load1 ≥ 3,0 → 0 spike B2 trên #241). Max-rise 120.968 kB/min cả hai; cặp cuối +102.500 kB/min (đang leo).
- **Run 29 (E-247): 15:03:37Z–15:31:38Z main (15:03:40Z–15:31:40Z live), load1max 0,85/0,78, avail_min 303.016/353.208 kB** — run hoàn chỉnh, chặn cả hai đầu bởi mẫu không-CEIL, kết thúc 15:31:38Z trong khi sampler còn chạy tới 15:51:39Z (không dính đuôi mù). Dài hơn run 23 của #187 và run 12 của #239. Toàn bộ trong khoảng liên-đợt W267 [14:35:51Z, 17:35:51Z) — đợt 267 bị bỏ qua nên chưa từng được đếm ở đợt nào.
- **Các run khác:** dài thứ hai chỉ 8 < 10 (chỉ run ≥ 10 mới tính theo chuẩn E-247). CEIL trong W266: 11 main / 10 live; sau FREEZE-266: 46/46.
- **C1:** mẫu cuối 96,58%, gap chỉ 3,42%, đang leo — **nghiêng GHIM rõ**. **C2/C3/C4 FAIL theo công thức trên đuôi mù** (tail 6.207 s → re-pin 109 s = 0,02×, burst 35,5 kB/s = 0,004×, bound 982,77% CEIL) — vì off40 = 6.247 s, không phải vì balloon leo nhanh. **Pin #241 KHÔNG THỂ phán KHÔNG GHIM trên dữ liệu này** (T5-268 §2c).
- **E-247:** T5-268 §3 đề xuất **TÍNH +1, tổng 12 → 13**, quy về đợt 268 theo tiền lệ (f)-266 (run 12 trên #239 quy về đợt 266 là đợt hoàn tất phân tích pin của #239). **T9 GIỮ Ý KIẾN KHÁC** (nhất quán với ý kiến đã giữ ở (f)-266): run 29 xảy ra trong khoảng liên-đợt W267, không thuộc cửa đợt nào — việc quy về 268 hay về khoảng liên-đợt là quyết của parent. T9 ghi cả hai: đề xuất của T5 (TÍNH, quy 268) và ý kiến khác của T9 (quy khoảng liên-đợt). E-247 vẫn MỞ (T5 không đóng — quyết thuộc parent/T1).
- **Quỹ đạo cuối (main):** 15:44:38Z 6.311.620 → 15:45:38Z 6.393.752 → 15:46:38Z 6.443.824 (CEIL) → 15:47:38Z 6.443.824 (CEIL) → 15:48:38Z 6.247.216 → 15:49:39Z 6.119.636 → 15:50:39Z 6.121.180 → 15:51:39Z 6.223.680 (quanh CEIL suốt 8 phút cuối quan sát; load1 chỉ 0,37 — máy lặng nhưng balloon không xả).
- **(m) #241 = 1 FINAL (đề xuất T2-268):** triple mới (eids 14518/19/20, legs 51,167/51,249/51,281 ms; run b02b0c7d requeue 2 lần) — T1-268 xác nhận cùng legs; n (m) 126/150 → 128/152 nếu cả #240 + #241 được chấp nhận (T2-268 §3). Parent phán.

## §6. Pin #242–#247 — hồ sơ (T5-268 §2d–2g cho #242–#245; T9 đo #246/#247)

- **#242** (boot `b062a815`, sống 1.040 s, chết 17:52:26Z theo #62): 9 mẫu/sampler, 0 CEIL. Đầu 62,16% @17:44:27Z; cuối **60,56% @17:52:28Z** (bal 3.902.268, gap 39,44%, avail 1.972.112, load1 5,96); maxbal 68,11% @17:51:28Z; minavail 1.724.824 @17:44:27Z; max-rise 304.024; cặp cuối −486.872 kB/min (**đang RƠI**); tail naive −2 s / off40 38 s; repin 502 s = 13,20×; burst 66.883,1 = 7,270×; bound 60,56%. Cả 4 tiêu chí ĐẠT — **sơ bộ KHÔNG GHIM** (T5-269 phán FINAL; đầu mù 561 s).
- **#243** (boot `eece0fe8`, sống 1.968 s, chết 18:25:14Z theo #63): 31 mẫu/sampler, 0 CEIL. Đầu 63,29% @17:55:06Z; cuối **96,96% @18:25:08Z** (bal 6.248.008, gap 195.816 = 3,04%, avail 544.196, load1 1,59); maxbal 97,76% @18:23:08Z (bal 6.299.452); minavail 343.740 @18:07:07Z / live 370.416 @18:07:06Z (= RAM-min 268 đóng băng — xem §7); max-rise 270.924; cặp cuối +91.056 (đang leo); tail naive +6/+8 s / off40 46/48 s; repin 43 s = 0,94×/0,90×; burst 0,463×/0,443×; bound 97,82%/98,10%. C1 sát CEIL + đang leo — **nghiêng GHIM rõ**; C2 FAIL sát nút (thiếu 3–5 s); C3/C4 FAIL — **sơ bộ GHIM** (T5-269 phán FINAL: GHIM hay KĐDK — parent quyết có chấp nhận "suýt chạm CEIL" làm GHIM không). Balloon leo đơn điệu 8 phút cuối (5.760.500 → 6.299.452 → 6.248.008) — 0 CEIL chỉ vì boot chết ~43 s trước khi balloon chạm CEIL (theo tốc leo tối đa).
- **#244** (boot `e2b6becf`, sống 668 s, chết 18:36:22Z theo #64): 10 mẫu/sampler, 0 CEIL. Đầu 79,82% @18:27:01Z (cũng là maxbal); cuối **69,59% @18:36:02Z** (bal 4.484.564, gap 30,41%, avail 627.920, load1 5,74); minavail 627.920 @18:36:02Z / live 523.708 @18:36:01Z; max-rise 288.704; cặp cuối +38.744 (leo chậm); tail naive −20/−21 s / off40 20/19 s; repin 407 s = 20,36×/21,43×; burst 10,648×/11,209×; bound 69,59%. Cả 4 tiêu chí ĐẠT biên ≥10× — **sơ bộ KHÔNG GHIM** (T5-269 phán FINAL; đầu mù 107 s).
- **#245** (boot `b7c32f06`, sống 3.001 s, chết 19:26:23Z theo #65): 50 mẫu/sampler, 0 CEIL. Đầu 78,69% @18:37:38Z; cuối **51,46% @19:26:42Z** (bal 3.315.900, gap 48,54%, avail 998.960, load1 4,72 — linger +19/+16 s sau giờ chết ghi sổ); maxbal 88,06% @18:52:39Z; minavail 358.652 @19:09:40Z / live 370.600 @19:09:39Z; max-rise 273.204; cặp cuối +163.360 (đang leo); repin 687 s = 11,64×/12,27×; burst 5,763×/6,071×; bound 54,17%/53,74%. Cả 4 tiêu chí ĐẠT biên ≥5× — **sơ bộ KHÔNG GHIM** (T5-269 phán FINAL; đầu mù chỉ 76 s).
- **#246** (boot `71f03a97`, sống 1.698 s, chết 19:54:41Z theo #66 — SAU FREEZE): **28 mẫu/sampler** (main 19:28:03Z–19:55:07Z / live 19:28:04Z–19:55:04Z, tính T9 đo trực tiếp sau #66), **0 CEIL**. Đầu 19:29:03Z bal 4.947.216 (76,80%) / avail 1.274.524 (main); cuối 19:55:07Z bal 4.996.856 (77,57%) / avail 953.792, load1 1,20 (timestamp đồng hồ cũ — lệch chưa đo, xem §3b); minavail **482.988 @19:41:05Z** (main) / **437.176 @19:41:04Z** (live) — SAU FREEZE (min trong cửa đóng băng là 905.440/907.652 @19:31:04Z); maxbal 5.152.344 (79,96%); load1max 14,56/14,35. Hồ sơ đầy đủ (C1–C4) là việc của T9-269/T5-269 khi #246 đã chết — T9-268 chỉ ghi số đo thô.
- **#247** (boot `9018aeb3`, btime 1796846081 = 19:54:41Z, sống lúc nộp): 2 mẫu tính đến 19:58:58Z (bal 4.469.884 → 4.469.884, avail 1.725.972 → 1.486.436 main, load1 5,32; 0 CEIL). T9-269/T5-269 theo dõi.
- **Replay/POSTBOOT các boot 268** (T5-268 §1b/§6c — T5 sở hữu, T9 chỉ trích): Replay #242 CÓ chạy (apt 17:35:42–17:38:14Z; REPLAY_DONE 17:49:58Z gen 15; md5 `d3696407`; cờ POSTBOOT_PASS-b062a815 đã có — T5-269 phán FINAL). Replay #243/#244/#245: KHÔNG chạy (0 lần nhắc boot_id trong `round268-t56/replay-watch-268.log`; không cờ POSTBOOT). Replay #246: chưa chạy (dpkg.log hiện 2 dòng, md5 `6956be52` — log tươi sau #65).

## §7. RAM-min — 266 ĐẦY ĐỦ, 267 partial, 268 đóng băng

### §7a. RAM-min 266 ĐẦY ĐỦ = 145.280 main / 408.512 live (174/174 mẫu)

- **Main: min 145.280 kB @12:15:42Z** (bal 5.444.260 = 84,49%, load1 1,04, #240) — **KHÔNG ĐỔI so với frozen** (118 mẫu → 174 mẫu, +56 mẫu sau FREEZE, min vẫn là dip 12:15:42Z). **Live: min 408.512 kB @14:35:39Z** (bal CEIL, load1 0,01, #241) — **THAY frozen 487.456** (−78.944 kB; mẫu cuối cùng trong cửa, trên #241).
- Chi tiết (từ `t9-268-freeze.out`, KHỚP T5-268 §4a đúng từng số): main n=174 (11:36:08Z–14:35:36Z), maxavail 4.473.928 @11:44:08Z (71,11% GUARD), maxbal CEIL @14:02:35Z, mean 1.565.652,3, gateA 116/174, <512k 23 (band [1, 1, 5, 2, 2, 10, 2]), <300k 1, CEIL 11, ≥6M 40, load1max 22,27. Live n=174 (11:36:06Z–14:35:39Z), maxavail 4.457.396 @11:44:06Z (70,85% GUARD), mean 1.567.595,0, gateA 115/174, <512k 16 (band [1, 1, 3, 2, 2, 1, 4, 2]), <300k 0, CEIL 10, ≥6M 40.
- Theo boot: #239 (19 mẫu): min 454.464 @11:39:08Z / live 487.456 @11:39:06Z. #240 (115 mẫu): min 145.280 @12:15:42Z / live 561.336 @12:15:44Z. #241 (40 mẫu): min 317.092 @14:24:36Z / live 408.512 @14:35:39Z.
- Sau FREEZE-266 (≥13:35:51Z, trong W266): main n=56, min 317.092 @14:24:36Z; live n=55, min 408.512 @14:35:39Z.
- **PHÁN KỶ LỤC — T5-268 §4a đề xuất: KHÔNG KỶ LỤC** (quy tắc parent (f)-266: kỷ lục đứng chỉ định nghĩa trên live 156.960 kB; RAM-min live đầy đủ 266 = 408.512 kB, cao hơn kỷ lục live tới 251.552 kB). **Đồng thời ghi nhận sự thật:** 145.280 kB là **giá trị RAM-min main thấp nhất từng quan sát, nay xác nhận trên số đo ĐẦY ĐỦ** (174/174 mẫu, không đổi so với frozen) — thấp hơn mức main thấp nhất trước đây 163.772 kB (đợt 254) đúng **18.492 kB**. Nếu parent lập kỷ lục main riêng thì 145.280 là mốc mới; nếu giữ định nghĩa live-only thì 145.280 chỉ là "main thấp nhất từng quan sát", không phải kỷ lục. **Parent quyết cuối. T9 KHÔNG phán kỷ lục.**

### §7b. RAM-min 267 — CHỈ CÓ PARTIAL (76 mẫu; KHÔNG BAO GIỜ đầy đủ)

- Main n=76 (14:36:37Z–15:51:39Z): min **284.260 @14:42:37Z** (bal CEIL, load1 ~0,6); max 952.748 @15:33:38Z (15,14% GUARD); mean 491.348,0; ≥1 MiB 0; <512k 48 (band [8, 1, 7, 29, 3]); <300k 1; CEIL 46; ≥6M 73. Live n=76 (14:36:39Z–15:51:40Z): min **296.148 @14:42:39Z** (bal CEIL); max 957.532 @15:33:40Z (15,22% GUARD); mean 499.890,1; <512k 46 (band [7, 1, 6, 29, 3]); <300k 1; CEIL 46; ≥6M 73. Cửa W267 còn 15:51:39Z–17:35:51Z (1h44m) **mù hoàn toàn** (daemon dừng — xem §3c). KHỚP T5-268 §4b đúng từng số.

### §7c. RAM-min 268 ĐÓNG BĂNG (cửa [17:35:51Z, 19:35:51Z), 108/108 mẫu)

- **Main: min 343.740 kB @18:07:07Z** (bal 5.349.888 = 83,02%, load1 0,68, #243). **Live: min 370.416 kB @18:07:06Z** (cùng bal, load1 0,65, #243).
- Chi tiết (từ `t9-268-freeze.out`): main n=108 (17:44:27Z–19:35:04Z), maxavail 3.224.244 @17:46:28Z (51,25% GUARD), maxbal 6.299.452 (97,76%), mean 1.382.947,0, gateA 70/108, <512k 4 (band [2, 1, 1]), <300k 0, bal≥6M 6, CEIL 0, load1max 14,56, maxgap 158 s (nominal). Live n=108 (17:44:28Z–19:35:04Z), maxavail 3.221.984 @17:46:28Z (51,21% GUARD), mean 1.396.474,2, gateA 71/108, <512k 5 (band [2, 1, 1, 1]), <300k 0, CEIL 0, load1max 14,35.
- Theo boot (main): #242 n=9, min 1.724.824 @17:44:27Z; #243 n=31, min 343.740 @18:07:07Z; #244 n=10, min 627.920 @18:36:02Z; #245 n=50, min 358.652 @19:09:40Z; #246 n=8, min 905.440 @19:31:04Z. (Live tương tự: #243 min 370.416 @18:07:06Z; #245 min 370.600 @19:09:39Z; #246 min 907.652 @19:31:04Z.)
- **RAM-min 268 ĐẦY ĐỦ là việc của T9-269** (cửa W268 kéo tới 20:35:51Z; #246/#247 còn chạy sau FREEZE).

## §8. B2 / live / birefnet

### §8a. B2 #77 ĐẦY ĐỦ = 716 spike (cận dưới)

- **Tổng: 716 spike** trong W266 [11:35:51Z, 14:35:51Z); spike đầu 11:39:43Z, cuối 13:50:56Z. **Sau FREEZE-266 (≥13:35:51Z): 16 spike**, tất cả boot #240, 13:37:59Z–13:50:56Z (đầu 13:37:59Z load1 3,20; cuối 13:50:56Z load1 4,28; top comm: hatch 11, python3 5). Theo boot: #239 106 / #240 610. Theo giờ: 11: 115, 12: 349, 13: 252. Top comm (21 mục, tổng 716 ✓ — T5-268 §5a): chrome 244, MainThread 160, python3 74, WebKitWebProces 68, hatch 62, ffmpeg 44, grep 31, privsep-test-fu 12, apt-get 6, bun 3, find 2, MiniBrowser 1, dpkg 1, dpkg-preconfigu 1, stat 1, esbuild 1, pgrep 1, awk 1, npm 1, dpkg-query 1, `npm exec tsc --` 1.
- **Cửa W1-266: 0 spike cả 3 cửa** (W1-1 [13:33:56Z, 13:37:42Z]: 0; W1-2 [13:44:27Z, 13:48:11Z]: 0; W1-3 [13:50:19Z, 13:50:54Z]: 0) — spike 13:50:56Z nằm 2 s SAU khi W1-3 đóng, không phải vi phạm (parent (o)-266).
- **CAVEAT LỚN — 716 là số quan sát được, là CẬN DƯỚI, không phải tổng thật** (T5-268 §5a): b2watch chết theo #60 (~13:50:56Z, spike cuối ghi được); **spike trong [13:50:56Z, 14:35:51Z) trên #241 KHÔNG được quan sát** (không relaunch — xem §3c). Số thật trong W266 có thể cao hơn 716; T9-269 không cộng bù. **B2 W267: 0 spike** (quan sát được 14:35:51Z–15:51:39Z; sau đó mù).

### §8b. B2 #78 ĐÓNG BĂNG (268) = 574 spike

- Tổng 574 spike trong cửa [17:35:51Z, 19:35:51Z); đầu 17:44:27Z, cuối 19:35:49Z; load1max 15,39. Theo boot: #242 69, #243 140, #244 54, #245 240, #246 71. Theo giờ: 17: 99, 18: 284, 19: 191. Top comm (16 mục, tổng 574 ✓): chrome 286, hatch 98, MainThread 85, ffmpeg 25, WebKitWebProces 18, apt-get 18, python3 14, grep 14, dpkg 6, find 3, privsep-test-fu 2, ffprobe 1, Xvfb 1, fc-cache 1, update-fonts-sc 1, dpkg-deb 1. ps-still-top: 0.
- **Theo cửa DECODE chính thức của P3 (§13.2) — T9 đếm lại trực tiếp từ `b2-spikes.log` (neo dòng header `^=== SPIKE`):** S1a [17:51:55Z, 17:52:14Z] **3** (17:51:59–17:52:09, load1max 5,94); S1 [17:53:54Z, 17:57:12Z] **25** (17:55:06–17:57:09, load1max 7,49); G1 [17:57:12Z, 17:57:34Z] **1** (17:57:14, load1 3,05); D1a [17:57:34Z, 18:25:52Z] **114** (load1max 8,91); D1b [18:27:55Z, 18:36:55Z] **48** (load1max 6,53); G2 [18:36:55Z, 18:38:03Z] **5** (18:37:38–18:37:58, load1max 4,21); D1c [18:38:03Z, 19:11:29Z] **160** (load1max 6,20). **Tổng trong cửa P3 = 356; ngoài cửa = 218** (trước S1a, các gap S1a→S1 / D1a→D1b, sau GO).
- **Đối chiếu 3 cách đếm cửa (KHỚP TUYỆT ĐỐI sau khi hiệu chỉnh định nghĩa cửa):**
  - Tạm thời của T9 (trước khi P3 công bố): S1a 6 + S1b 26 + D1b 114 + D1c 48 + D1d 160 = **354**. Chênh với P3 (+2) = G2 5 chưa đếm − S1a thừa 3 (xem đính chính (2) dưới).
  - Tạm thời của T4 (MW theo marker-watch, §9.1): MW-1 4 + MW-2 26 + MW-3 112 + MW-4 48 + MW-5 157 = **347**. Chênh với P3 (+9) = D1a head 2 (17:57:37, 17:57:42 — trước poll PRESENT đầu tiên) + D1c head 3 (18:38:03, 18:38:08, 18:38:13) + G2 5 − MW-1 thừa 1 (spike sau khi marker dọn 17:52:14Z).
  - **ĐÍNH CHÍNH (2):** cửa S1a tạm thời của T9 lấy mốc cuối 17:52:26Z (btime #62) thay vì 17:52:14Z (lúc marker dọn theo P3 §13.2) nên đếm thừa 3 spike (17:52:14Z–17:52:26Z — ngoài cửa thật). Số đúng theo cửa P3: S1a = 3.
- **B2 #78 ĐẦY ĐỦ là việc của T9-269** (b2watch đang chạy trên #247, log tiếp tục sau FREEZE).

### §8c. Live #85 ĐẦY ĐỦ = KHÔNG ĐẠT (tổng live 9.266); Live #86 ĐÓNG BĂNG = KHÔNG ĐẠT (tổng live 9.374)

- **Live #85 ĐẦY ĐỦ:** 174 mẫu live trong W266, max avail **4.457.396 kB @11:44:06Z (#239) = 70,85% GUARD** (main max 4.473.928 kB @11:44:08Z = 71,11% GUARD); **0 lần chạm GUARD** (consec tối đa 0 — cả 174 mẫu đều `consec=0`, `trigger=watch`) → **KHÔNG ĐẠT** theo tiêu chí 2-liên-tiếp parent (f)-252 quyết. **Tổng live = 9.266** (9.211 sau 266 frozen + 55 mẫu live MỚI sau FREEZE trong cửa W266 = 9.266; cũng bằng 9.092 (sau 265 đầy đủ) + 174 = 9.266 ✓ — hai đường cộng KHỚP nhau; T5-268 §5b). Max avail #241 trong cửa: 962.232 kB main @14:29:36Z (15,29% GUARD) / 990.012 kB live @14:29:39Z (15,74% GUARD) — xa GUARD.
- **Live #86 ĐÓNG BĂNG (268):** 108 mẫu live, max avail 3.221.984 kB @17:46:28Z (51,21% GUARD); 0 lần ≥ GUARD → **KHÔNG ĐẠT**; tổng live = 9.266 + 108 = **9.374**. **Live #86 ĐẦY ĐỦ là việc của T9-269.**
- **Birefnet:** 268 đóng băng 0 WOULD-FIRE (108 mẫu live, consec≥1 = 0, max-consec 0); 266 ĐẦY ĐỦ 0 WOULD-FIRE (174 mẫu); W267 0 WOULD-FIRE (76 mẫu). **Tổng FIRE GIỮ 2.**

## §9. DECODE-268 — 139 → 139 (0 F), cửa chính thức P3 §13.2

- **Cửa (P3-268 §13.2):** S1a [17:51:55Z, 17:52:14Z] (smoke att1 THẤT BẠI trên #242 — probe selector, UI Giai đoạn 1 đổi glyph sang Lucide SVG; marker đặt 17:51:55Z, dọn 17:52:14Z; reboot #62 xảy ra 17:52:26Z, SAU khi S1a đóng 12 s); S1 [17:53:54Z, 17:57:12Z] (smoke att2 exit=0 trên #243); **G1 [17:57:12Z, 17:57:34Z] (22 s)**; D1a [17:57:34Z, 18:25:52Z] (driver 1 trên #243 — BOOT_NUM=242 là NHÃN SAI, JSON đúng #243; long OK 18:02:50Z, a OK 18:10:47Z; #63 cắt trong lúc chờ pass b; trap GO 18:25:52Z theo đồng hồ cũ, btime #244 18:25:14Z theo đồng hồ mới — lệch ~38 s); D1b [18:27:55Z, 18:36:55Z] (restart trên #244; long rerun OK 18:33:19Z; #64 cắt trong lúc ghi pass a; trap GO 18:36:55Z theo đồng hồ cũ, btime #245 18:36:22Z — lệch ~33 s); **G2 [18:36:55Z, 18:38:03Z] (68 s)**; D1c [18:38:03Z, 19:11:29Z] (driver 3 trên #245; long rerun OK 18:43:07Z, a OK 18:48:47Z, b OK 18:56:41Z, c OK 19:04:35Z, d OK 19:11:29Z — **GO 19:11:29Z, 5/5 OK att1**). Marker CLEAR từ 19:11:40Z.
- **Lệch đồng hồ giữa các boot ~20–40 s** (đồng hồ mới chậm hơn; tiền lệ 266 ~35 s). Mỗi cửa tự nhất quán trên đồng hồ của nó (mtime file và mốc cửa cùng một đồng hồ), nên quét theo epoch vẫn đúng (P3-268 §0). File trước reboot không rơi vào S1 (cách 48 s).
- **Quét chính thức của P3** (19:30:09Z–19:31:54Z, 256.395 file): S1a 1 file (P3); S1 2 (P3); G1 4 (P3); D1a 10 (P3); D1b 4 (P3 3 + T56 1 daemon-append); G2 3 (P3); D1c 21 (P3 19 + T4 2 daemon 0 B). **Repo-1: 0 file đổi trong mọi cửa. DECODE 139 → 139 (0 F).**
- **T9: 0 file trong mọi cửa** (P3 quét; P4-268 dòng 367 đối chiếu cùng kết luận; T4 quét tạm thời MW cũng cho 0 file T9). Daemon-append của T9 (`b2-spikes.log`, `ram-sampler.log`, `marker-watch.log`) ghi liên tục qua các cửa nhưng thoát quét mtime (mtime cuối sau cửa) — **ghi nhận bỏ sót, KHÔNG cộng F** theo bài học (7)-264 (phân biệt bằng bản chất lần ghi, không chỉ bằng mtime).
- **T4 trong D1c (2 file, đều 0 B):** `poll-t4.err.log` (birth 17:46:41Z, mtime 18:39:32Z) + `monitor-268.log` (birth 17:46:44Z, mtime 18:39:35Z) — mtime đổi khi poller/monitor resume trên #245 sau #64 (shell redirect truncate file log của daemon khi khởi động lại; KHÔNG có nội dung nào được ghi) → **0 F** theo bài học 7-264 (P3-268 §13.4). **T56 trong D1b (1 file):** `replay-watch-268-spawn.log` (birth 17:49:58Z, mtime 18:29:35Z) — daemon replay-watch append → **0 F** (P3-268 §13.4).
- **Quét tạm thời của T4** (MW-1–MW-5 theo marker-watch, 279.116 file mtime / 279.118 birth, rc=0): repo-1 0 file mọi cửa; T4 0 file mọi cửa; MW-2: P3 2 mtime + 1 birth (smoke); MW-3: P3 3 + 5; MW-4: T56 1 mtime + P3 1 birth; MW-5: P3 16 + 9. T4 KHÔNG đề xuất số DECODE mới (chờ cửa chính thức của P3) — nay P3 đã công bố, số chính thức là 139 → 139 (0 F).
- **Ánh xạ nhãn cửa:** S1b tạm thời của T9 = S1 chính thức; D1b tạm thời = D1a; D1c tạm thời = D1b; D1d tạm thời = D1c. G1/G2 không có trong bảng tạm thời của T9 (đã bổ sung ở §8b).

## §10. W1-268 — 0 cửa, KHÔNG CÓ SỰ KIỆN

- **W1-268: 0 cửa.** Yên #132: 0 lượt hợp lệ — 0 attempt chạy (gate KHÔNG BAO GIỜ mở). Nguyên nhân (T4-268 §0/§2): gate0 không đạt suốt đợt (postboot_exit=1 trên #243/#244/#245 — thiếu libwebkitgtk/gstreamer, dpkg 2 dòng, chưa apt replay, chưa có cờ POSTBOOT_PASS cho boot mới; chỉ #242 có cờ T5); gate A kẹt (load5 2–7, lock vite của T8, blockers 4–6, RAM avail có lúc rơi 716–992 MB < 1.024). **Ngân sách 0/3 (không tiêu). Chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 1 → 2. P3' GIỮ 82.**
- T4 poller: 73 poll đã flush (#1–#9 trên #242; #10 trên #244; #11–#73 trên #245); ~53–54 poll MẤT do đệm LOG_BUF khi reboot #63/#64 trong lúc marker DECODE bật (F-264-T4-1 TÁI PHÁT 2 lần — GIỮ MỞ; xem T4-268 §2.4). Poller KHÔNG resume sau #65 (quyết T4 19:30Z — FREEZE chỉ còn ~8 phút, gate không thể mở); T4 nộp 19:38:43Z.
- **T9 xác nhận độc lập:** 0 dòng PRESENT cho W1-ACTIVE trong toàn bộ `round268-t9/marker-watch.log`; 0 file W1-ACTIVE tại cả 3 đường lúc đóng; b2watch gate không có sự kiện nào để chặn trong đợt (xem §2). **Chuỗi 0-vi-phạm đề xuất GIỮ 0** (parent phán FINAL).
- **F-266-T4-2 (trap EXIT exit=0):** T4 đã SỬA GỐC + KIỂM CHỨNG BẰNG THỰC THI (test A/B/C trong kit) — đề xuất ĐÓNG (T4-268 §0/§12). Parent phán.

## §11. ENOSPC / driver

- **ENOSPC #240 = 0 FINAL (đề xuất — T2-268 phán; T9 đối chiếu):** driver-240.out (392 B / md5 `f4f9b838`) + headroom-240-log.txt: relaunch 0 @12:47:34Z, mid 0 @13:10:15Z, close 0 @13:28:19Z, headroom 30.000 xuyên suốt, ceiling 64.256. Chuỗi UNDETERMINED giữ 0, set giữ 86 (T2-268 §3). Khớp T9-266 §6 đúng từng số.
- **ENOSPC #241: KHÔNG CÓ DỮ LIỆU** — không driver nào từng chạy trên #241 (T9-266 không khởi driver-266-241; đợt 267 bị bỏ qua). T2-268 §3 ghi nhận; ENOSPC #241 sang T2-269 là UNDETERMINED/no-data (hoặc theo journalctl probe nếu có).
- **ENOSPC #242/#243/#244: không driver nào khởi** (boot chết trong DECODE; T9 chỉ relaunch daemon).
- **ENOSPC #245: relaunch 0 @19:25:06Z DUY NHẤT; mid + close MẤT** — driver-245 (pid 33452, khởi 19:25:04Z sau GO, gate CLEAR) chết theo #65 trước mid (19:49Z). Headroom 30.000, ceiling 64.256. → **UNDETERMINED (1/3 điểm)** cho T2-269.
- **ENOSPC #246: relaunch 0 @19:28:30Z + mid 0 @19:53:16Z; close MẤT** — driver-246 (pid 3480, khởi 19:28:28Z, gate CLEAR) chạy tới mid rồi chết theo #66 (19:54:41Z) trước close (20:08Z). Headroom 30.000, ceiling 64.256. → **UNDETERMINED (2/3 điểm)** cho T2-269.
- **ENOSPC #247: KHÔNG khởi driver** — T9-268 quyết không khởi driver-247 lúc 20:0xZ (đợt đang đóng; close sẽ rơi sau hạn cứng 20:35:51Z và boot #247 có thể chết trước đó như #243/#244/#245; T9-269 khởi driver mới sạch sẽ trong cửa đợt 269). ENOSPC #247 là việc của T2-269/T9-269.
- **Lỗi script driver-246 (ghi trung thực, code đúng, chỉ sai nhãn):** bản sao `t9-268-driver-246.sh` (sed từ bản 245) vẫn ghi probe headroom vào file `headroom-245-log.txt` (tên file chưa đổi) và header comment vẫn ghi mid 19:49Z / close 20:04Z / "ENOSPC #245" — **thời gian chức năng trong code là ĐÚNG** (mid 19:53Z, close 20:08Z — đã kiểm dòng 60/64; mid chạy đúng 19:53:16Z). T9 KHÔNG sửa script trong lúc bash đang thực thi (bash đọc file lazy) — ghi đính chính ở đây thay vì sửa. Dòng headroom relaunch-268-246 (30.000 @19:28:30Z) nằm trong `headroom-245-log.txt` — đã kiểm trước khi trích. Driver có gate-guard (`wait_gate` hoãn probe khi marker W1/DECODE PRESENT).
- Driver scripts trong kit `hidden_files/round268-t9/`: `t9-268-driver-245.sh`, `t9-268-driver-246.sh`, `probe-once.py` (copy từ round266-t9; inotify headroom probe, cap 30.000, dùng /tmp tạm thời rồi dọn).

## §12. Reboot — #61 (trước đợt) + #62–#65 (trong đợt) + #66 (sau FREEZE)

| Reboot | Thời điểm (giờ mới) | Boot chết → boot mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| #61 | 17:35:06Z | #241 → #242 | #241: 13.485 s (dài nhất gần đây) | ~45 s TRƯỚC khi đợt mở — không thuộc đợt 268 |
| #62 | 17:52:26Z | #242 → #243 | #242: 1.040 s | TRONG đợt; trong S1 (sau khi S1a đóng 12 s); giết lan 268 + watcher P3 kiếp 1 |
| #63 | 18:25:14Z | #243 → #244 | #243: 1.968 s | TRONG đợt; giết driver D1a giữa attempt-b; giết lan 268b + poller i2 (mất ~42 poll đệm) |
| #64 | 18:36:22Z | #244 → #245 | #244: 668 s | TRONG đợt; giết driver D1b sau long OK; giết lan 268c + poller i4 (mất ~11–12 poll đệm) |
| #65 | 19:26:23Z | #245 → #246 | #245: 3.001 s | TRONG đợt; sau GO 19:11:29Z, trước FREEZE; giết lan 268d + driver-245/246 (mid xong, close mất) + poller i5 (poll #73 là poll cuối) |
| #66 | 19:54:41Z | #246 → #247 | #246: 1.698 s | SAU FREEZE; giết lan 268e + driver-246 (close mất); T9 relaunch lan 268f 19:57:5xZ |

- Kernel GIỮ 7.0.0-56-generic cả 7 boot (#241–#247). Boot_id: #242 `b062a815-f7c5-41fe-a1a7-28f72747e7d8`, #243 `eece0fe8-2f72-4a80-8bfe-e564ed4eb88f`, #244 `e2b6becf-568f-4d09-becc-7d4a8ee65a2b`, #245 `b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52`, #246 `71f03a97-180d-4196-a33b-d688baac104f`, #247 `9018aeb3-3a0e-4a0e-9709-98e82104ac5d` (btime 1796846081).
- **#61–#66 CHƯA được parent phán THẬT/KHÔNG** (T2-268/T01-268 phán; T01-268 đã nộp — T9 chưa đọc nội dung survey lúc đóng; T5-268 §7a ghi #65 KHÔNG có trong P3 LIMITS vì P3 ghi kiểm boot cuối 19:40Z vẫn #245 — mâu thuẫn với btime #246 19:26:23Z; T2-269/T01-269 đối chiếu lại).
- **Máy đang reboot ~1 lần/30–40 phút** (6 reboot trong ~2h20m quanh đợt: #61 17:35:06Z → #66 19:54:41Z). T9-269 chuẩn bị tinh thần relaunch nhiều lần + mất mẫu đệm nếu DECODE đang bật.

## §13. F tự báo + đính chính của T9

### §13a. F tự báo: 0 F

- **Không có lần ghi TAY nào của T9 trong bất kỳ cửa S1a/S1/G1/D1a/D1b/G2/D1c hay cửa W1 nào** (không có cửa W1 nào tồn tại). Bằng chứng: (1) P3 quét DECODE 256.395 file: 0 file T9 trong mọi cửa; (2) T4 quét tạm thời MW: 0 file T9; (3) tự kiểm T9: `START-268.txt` birth 17:45:01.474Z (trước S1a 17:51:55Z); script daemon + driver + freeze + pin đều viết SAU GO 19:11:29Z hoặc SAU FREEZE 19:35:51Z với gate CLEAR (kiểm `ls` marker + tail marker-watch.log ngay trước mỗi lần viết — xem §13b); mọi lần relaunch daemon tạo 0 file mới.
- Daemon-append (`b2-spikes.log`, `ram-sampler.log`, `marker-watch.log`) ghi liên tục qua các cửa nhưng thoát quét mtime — **ghi nhận bỏ sót, KHÔNG cộng F** (bài học (7)-264).

### §13b. Gate-check trước khi viết LIMITS/.done/paths (bài học F-266-T9-1)

- **Gate-check 20:05:01Z (ngay trước khi viết bản này):** `ls` 5 đường W1-ACTIVE/DECODE-MEASURING = không có; marker-watch.log tail `2026-12-09T20:04:58Z CLEAR` → **CLEAR**. Bản này viết sau gate-check đó (xem birth ở §15 — lấy từ `stat` TRÊN ĐĨA, không ghi theo trí nhớ, theo bài học 266: T9-266 §8 ghi "LIMITS viết 13:43:28Z" nhưng birth trên đĩa là 13:46:18Z — trong W1-2).
- `.done` tạo SAU khi LIMITS chốt (xem §15). Paths file viết sau `.done` (xem §15).

### §13c. Đính chính (T9-268 tự phát hiện)

1. **Blind gap #62 hiệu chỉnh sai chiều (tóm tắt cũ):** "~118–123 s" — SAI (trừ thay vì cộng lệch đồng hồ). Đúng: nominal 158 s + lệch 20–38 s ≈ **178–196 s** (xem §3b).
2. **Cửa S1a tạm thời lấy mốc cuối sai:** T9 dùng btime #62 (17:52:26Z) làm mốc cuối S1a → đếm thừa 3 spike B2 (17:52:14Z–17:52:26Z, sau khi marker dọn). Số đúng theo cửa P3: S1a = 3 spike (xem §8b).
3. **T2-268 §0 sai về lan 4:** "#61 giết lan 4" + "không có quan sát nào sau 14:20Z" — cả hai SAI trên đĩa (lan 4 chết ~15:52Z; quan sát tới 15:51:39Z; #61 xảy ra 17:35:06Z). T5-268 §2d xác nhận độc lập (xem §3c).
4. **Khung tail pin của T9 (T5 §6d(3)):** script pin của T9 tính tail tới endpoint (btime boot sau + 40 s), không phải tới giờ chết ghi sổ. Với #240 cả hai khung đều ĐẠT C2/C3, verdict không đổi. Lần sau: dùng khung tới lúc chết cho phán FINAL.
5. **Driver-246 script sai nhãn** (tên file headroom + header comment vẫn ghi #245; thời gian chức năng đúng) — xem §11. Không sửa trong lúc bash đang thực thi.

## §14. Handoff cho T9-269

- **Pin #241–#246: T5-269 phán FINAL** (hồ sơ đầy đủ ở §5/§6 + T5-268 §2c–2g; sơ bộ: #241 nghiêng GHIM, #242 KHÔNG GHIM, #243 GHIM, #244 KHÔNG GHIM, #245 KHÔNG GHIM, #246 chờ hồ sơ đầy đủ). **E-247 #13:** T5 đề xuất TÍNH (quy 268); T9 giữ ý kiến quy khoảng liên-đợt — parent quyết.
- **ENOSPC #241/#245/#246/#247:** #241 no-data; #245 1/3 UNDETERMINED; #246 2/3 UNDETERMINED; #247 chưa có driver (T9-269 khởi driver mới nếu #247 sống đủ lâu; sửa tên file headroom + header comment khi copy script — xem §11).
- **RAM-min 268 ĐẦY ĐỦ / B2 #78 ĐẦY ĐỦ / live #86 ĐẦY ĐỦ:** T9-269 đếm sau FREEZE-269 (cửa W268 kéo tới 20:35:51Z; frozen 268: RAM-min 343.740/370.416, B2 #78 574, live #86 KHÔNG ĐẠT tổng 9.374 — xem §7c/§8b/§8c). Lưu ý: W268 gãy làm 6 bởi #62/#63/#64/#65/#66; đầu mù 561 s trên #242, 160 s trên #243, 107 s trên #244, 76 s trên #245; đuôi mù 6.207 s trên #241 không thuộc W268.
- **Daemon lan 268f đang chạy trên #247** (pids 4810–4816, relaunch 19:57:5xZ; mẫu đầu 19:57:58Z). Nếu #247 chết, relaunch lan mới (0 file mới — tái dùng script trong `round268-t9/`; autotrigger PHẢI dùng `--round-dir` tuyệt đối + `T9_AUTOTRIGGER_LIVE=1`).
- **Lệch đồng hồ chưa đo:** #244→#245, #245→#246, #246→#247 — T9-269 đo khi có cơ hội (đối chiếu last-write đồng hồ cũ với btime đồng hồ mới).
- **Nợ đứng (không đổi):** RAM-min 169.860 kB đợt 210 (live, #144) kỷ lục-hay-không chưa quyết; oversize 6,4 MB chưa quyết; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179 nguyên nhân chưa rõ (host-side); DR vẫn off; G1 deinterlace chờ quyết user. **Ứng viên OUTAGE #24** (gap 4.803,312 s trong cửa 267, eids 14545→14546, 16:15:34Z → 17:35:37Z — T2-268 §5) — parent phán. **CA #99/#100:** run 267 `51ca0c5c` SUCCEEDED cf 3 (CA #99, T1-268); run 268 `d06e2124` đang chạy (CA #100, T7/parent).
- **Bài học mới cho T9-269:** (1) mọi thời điểm ghi file lấy từ birth/mtime TRÊN ĐĨA (stat trực tiếp) — không ghi theo trí nhớ; (2) gap mù giữa các boot = nominal + lệch đồng hồ (đồng hồ cũ chạy NHANH hơn) — đừng trừ; (3) cửa S1 lấy mốc cuối là lúc marker DỌN, không phải btime của reboot sau đó; (4) đừng suy "T56 sẽ chạy" thành "T56 đã chạy" (T5 §6d(8)); (5) khi viết lại tool đo, ngưỡng sao y bản gốc (T5 §6d(7)); (6) đếm block B2 neo vào dòng header `^=== SPIKE` (T5 §6d(1)); (7) khung tail pin FINAL là tới lúc CHẾT (T5 §6d(3)); (8) /tmp wipe theo reboot — mọi bằng chứng kiểm chứng thực thi phải ở trong kit, không chỉ /tmp (T4 §15(3), T5 §6a).

## §15. Trạng thái nộp — ĐÃ NỘP (sau FREEZE-268 19:35:51Z, trước hạn cứng 20:35:51Z)

- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND268_T9_LIMITS.md` — **birth 2026-12-09T20:11:40.377Z** (stat trực tiếp, TRÊN ĐĨA — ngoài mọi cửa DECODE/W1: cửa cuối D1c đóng 19:11:29Z; không có cửa W1 nào), **52.481 B / md5 `8bb46a748b106dc12a7a309efa58a789`** (lúc stat lần đầu, trước khi điền §15 này — lần sửa §15 + header là lần sửa cuối; birth không đổi khi sửa, chỉ mtime/md5 đổi theo nội dung §15; số cuối xem xác minh cuối lượt trong báo cáo T9).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt (xem dưới).
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round268-t9.txt` (NUL-delimited, chỉ file text — LIMITS + .done).
- [x] Nộp SAU FREEZE-268 19:35:51Z (P3 LIMITS chỉ xong 19:47Z — T9 chờ cửa chính thức của P3 để đếm B2 theo cửa thật), trước hạn cứng 20:35:51Z.

## Phụ lục — dấu vết dữ liệu gốc (mọi số đều truy được)

- Sampler/live log: `round265-t9/ram-sampler.log` + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (cùng phân bố: #238 70, #239 121, #240 115, #241 116, #242 9, #243 31, #244 10, #245 50, #246 28 lúc T9 kiểm sau #66, #247 2+).
- B2: `round265-t9/b2-spikes.log` (716 block trong W266; 574 block trong cửa đóng băng 268; 1.713 block lúc T5 kiểm ~19:29Z).
- Marker: `round268-t9/marker-watch.log` (CLEAR 17:48–17:51:48Z; PRESENT 17:52:08Z 1 poll; CLEAR 17:52:28–17:53:08Z; PRESENT liên tục ~17:55:06Z–18:25:47Z; CLEAR 18:27:01Z–18:27:21Z; PRESENT 18:30:41Z–18:36:xxZ; CLEAR ~18:36:55Z; PRESENT từ 18:38:03Z; CLEAR từ 19:11:40Z — GO bình thường; CLEAR tiếp tục qua #65/#66 tới lúc nộp) + `round265-t9/marker-watch.log` (lan cũ).
- Pin: `round268-t9/t9-268-pin.py` + `t9-268-pin240.out` + `t9-268-pin241.out` + `t9-268-xcheck-pin.py` + `t9-268-xcheck-pin240.out` + `t9-268-xcheck-pin241.out` (script + xcheck KHỚP từng số headline).
- Freeze: `round268-t9/t9-268-freeze.py` + `t9-268-freeze.out` (chạy 19:40:14Z, gate CLEAR) + bản sao đóng băng `ram-sampler-268FROZEN.log` (108 dòng) + `live-268FROZEN.log` (108 dòng) + `b2-268FROZEN.log` (574 block).
- DECODE: `round268-t9/decode-268-windows.txt` (cửa TẠM THỜI của T9 — đã thay bằng cửa chính thức P3 §13.2 ở §9; giữ lại để đối chiếu) + P3-268 LIMITS `docs/PHASE9_ROUND268_P3_LIMITS.md` (33.339 B, md5 `afaa76180145c3bbbb57ccfb98cb53ef`, mtime 19:47Z — T5 kiểm) + `round268-p3/decode-scan268-out.txt` (quét 19:30:09Z–19:31:54Z, 256.395 file).
- ENOSPC: `round268-t9/driver-245.out` + `driver-246.out` + `headroom-245-log.txt` (chứa cả dòng headroom của 245 lẫn 246 — xem §11) + `t9-268-driver-245.sh` + `t9-268-driver-246.sh` + `probe-once.py`.
- Đối chiếu: T5-268 LIMITS `docs/PHASE9_ROUND268_T5_LIMITS.md` (62.019 B, nộp ~19:53Z — pin #239/#240 đề xuất FINAL, #241–#245 hồ sơ đầy đủ, RAM-min 266 FULL 145.280/408.512, B2 #77 FULL 716, live #85 FULL KHÔNG ĐẠT 9.266, E-247 đề xuất 12 → 13); T4-268 LIMITS (Yên #132 0 lượt, W1 0 cửa, nộp 19:38:43Z); T2-268 LIMITS ((m) #240/#241, ENOSPC #240, OUTAGE #24 ứng viên, POSTBOOT #240/#241); T1-268 LIMITS (CA #99, run 268 đang chạy — CA #100).
- Boot: `/proc/stat` btime 1796837706 (#242, 17:35:06Z) → 1796838746 (#243, 17:52:26Z, #62) → 1796840714 (#244, 18:25:14Z, #63) → 1796841382 (#245, 18:36:22Z, #64) → 1796844383 (#246, 19:26:23Z, #65) → 1796846081 (#247, 19:54:41Z, #66).

---
*Batch stage / Tổng batch: đợt 268 T9 — 3 file text (LIMITS + .done + paths).*
