# PHASE9_ROUND302_T5_LIMITS.md — T5-302 (pin #309 KHÔNG GHIM + Replay #309 KHÔNG FULL/STALL + RAM-min 301 323.184/210.016 + B2 #111 = 236 + E-247 GIỮ 25)

> **T5-302 — pin #309 (45de28aa) = KHÔNG GHIM FINAL-trên-quan-sát đề xuất (52/52 mẫu 17:37:11–18:28:15Z main / 17:37:11–18:28:12Z live; loại mẫu timestamp sau giờ chết 18:28:09Z còn 51/51, mẫu cuối trước chết 18:27:15/18:27:12Z bal 3.846.664 = 59,70% CEIL cách chết 54/57 s, 0 CEIL, maxbal 5.407.480 = 83,92% CEIL @17:56:12/17:56:11Z, C2/C3/C4 ĐẠT mọi khung death/last+40/death+40 cả hai sampler cả hai cách tính; caveat đầu mù 126 s) + Replay #309 = KHÔNG FULL đề xuất (gen68 spawn 17:37:48Z init dpkg 2/gst_sys 0, 36/36 poll ghi đều 2/0, 113 poll bỏ ghi trong W1/DECODE, 0 poll FULL, STALL-OBSERVED 18:13:57Z, poll cuối ghi 18:28:39Z sau giờ chết vẫn 2/0) — FULL tích lũy đề xuất GIỮ 40, chuỗi đề xuất 4 → 0 + RAM-min 301 ĐẦY ĐỦ-trên-quan-sát = 323.184 main / 210.016 live (52/52; mù ~71,6% cửa vì lan chết theo reboot 18:28:09Z và không relaunch trên boot 22840421 lẫn boot hiện tại suốt phần còn lại của cửa) + B2 #111 = 236 spike ghi được, suppressed +0 tổng GIỮ 197 + live #119 KHÔNG ĐẠT (tổng 12.902) + birefnet 301 0 WOULD-FIRE, FIRE GIỮ 2 + E-247 GIỮ 25 (run CEIL dài nhất quan sát #309 = 0; đầu mù 126 s và đuôi 54/57 s đều không chứa nổi run ≥10).**
> Đợt mở 20:35:51Z 14/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. **Boot #309 45de28aa** (btime 17:35:05Z, boot_id `45de28aa-6886-4573-a7c3-df7a22ea6c15`) **CHẾT 18:28:09Z**, sống 3.184 s (parent §14.2(b)-301 phán reboot #128/#129 THẬT); **boot #310 22840421** (btime 18:28:09Z) **0 mẫu sampler trong snapshot** — lan không relaunch trên boot này; **boot hiện tại 5077fc1e** (boot_id `5077fc1e-67ed-435b-a25a-80dbc626946a`, `uptime -s` 18:59:34Z — kiểm trực tiếp 20:36:41Z + 20:37:27Z; 0 mẫu sampler) — parent phán số thứ tự/reboot của boot hiện tại, T5 chỉ báo cáo sự kiện kiểm trực tiếp.
> Neo aggregate 301 §14.2(f)/(q): Replay #307 FULL, FULL tích lũy 40, chuỗi 4; pin #307 KHÔNG GHIM; E-247 GIỮ 25; RAM-min 300 356.048/331.712 (97/97); B2 #110 = 406; live #118 KHÔNG ĐẠT tổng 12.850; birefnet FIRE GIỮ 2; suppressed tổng 197. (q) giao T5-302: pin/Replay #309 (boot 45de28aa) + RAM-min 301 (+ E-247 theo brief lane).
> **Gate:** kit snapshot 20:37:27Z, analyzer 20:37:45Z, xcheck 20:37:59–20:38:19Z, LIMITS này, .done, paths đều qua gate-check mọi đường marker DECODE/W1 (repo-1 + hidden_files + /tmp + round270–302-t4: DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `gate || exit 1` thật trong cùng lệnh ghi. **Tự khai process redirect stdout:** T5-302 không spawn process nền/redirect stdout nào; analyzer/xcheck chạy foreground trong lệnh gate. KHÔNG PUSH. Không viết §14.2/MEMORY/log. Chỉ đề xuất, parent FINAL.

## §0. Bối cảnh + boot + hằng số

- **Boot #309** (btime 17:35:05Z, `45de28aa-6886-4573-a7c3-df7a22ea6c15`): CHẾT 18:28:09Z, sống **3.184 s**. Lan relaunch 17:37:11Z (T9-301), mẫu cuối timestamp 18:28:15Z main / 18:28:12Z live — 6/3 s SAU giờ chết danh nghĩa (daemon-append quanh reboot, tiền lệ #307 đợt 301); mẫu cuối trước giờ chết 18:27:15/18:27:12Z cách chết 54/57 s. Marker-watch cũ cuối trong W301 18:28:35Z CLEAR (cùng họ timestamp sau giờ chết; 155 dòng trong W301, 98 PRESENT); lan-guard-301 chỉ 1 dòng start 17:37:14Z, 0 RELAUNCH.
- **Boot #310 22840421** (btime 18:28:09Z) và **boot hiện tại 5077fc1e** (`uptime -s` 18:59:34Z, kiểm trực tiếp): **0 mẫu** main/live trong snapshot cả hai — lan + guard chết theo reboot #129, không ai relaunch trên hai boot này, nên đuôi W301 mù toàn bộ từ ~18:28:15Z tới cuối cửa 20:35:51Z.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W301 = [17:35:51Z, 20:35:51Z) 14/12. Khung tail pin: death = giờ chết − last; last+40 bảo thủ; death+40. C2 = gap/(maxrise/60×đuôi) cần ≥1×; C3 burst cần = gap/đuôi cần > 9.200; C4 bound = bal cuối + 9.200×đuôi cần < CEIL.

## §1. Replay #309 = KHÔNG FULL / STALL (đề xuất)

- **#309 gen68** (spawn 17:37:48Z pid 4780, log `round301-t56/replay-watch-301-gen68.log`): spawn ~2m43s sau btime, init dpkg **2**/gst_sys **0**/cache 0/lists 5 (dpkg đóng băng từ 17:35:40Z), **0 REPLAY_DONE, 0 poll FULL**; **36/36 poll ghi đều dpkg 2/gst_sys 0** 17:37:48–18:28:39Z; 113 poll bị bỏ ghi trong cửa W1/DECODE (W1-SKIP-SUMMARY 113 @18:13:57Z) — poll ghi đầu sau khoảng bỏ vẫn 2/0; **STALL-OBSERVED 18:13:57Z** (boot_age 2.332 s, frozen 2.297 s, MONITOR-ONLY không repair). Poll cuối timestamp 18:28:39Z nằm sau giờ chết 18:28:09Z 30 s (daemon-append quanh reboot) — bỏ poll đó vẫn 35/35 poll 2/0, 0 FULL. Khớp §14.2(g)-301: POSTBOOT #309 KHÔNG PASS/STALL quan sát (T56-302 phán FINAL POSTBOOT; T5 phán phía Replay).
- **Kết luận đề xuất: Replay #309 = KHÔNG FULL** (không đạt chuẩn FULL dpkg ≥1.569/gst_sys ≥269 ở bất kỳ poll nào suốt đời boot; khác hẳn #304–#307 init-FULL/REPLAY_DONE ngay). **FULL tích lũy đề xuất: GIỮ 40, chuỗi đề xuất: 4 → 0** (parent quyết FINAL).

## §2. Pin #309 KHÔNG GHIM

> Khung: C1 mẫu cuối; C2/C3/C4 như §0. KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

- **#309: 52 mẫu/sampler** (17:37:11–18:28:15Z main / 17:37:11–18:28:12Z live), **0 CEIL cả hai**, ge6M 0/0, maxbal 5.407.480 (83,92% CEIL) @17:56:12Z main / 17:56:11Z live, maxgap 61 s, maxrise 264.284 kB/min, minavail 323.184 main / 210.016 live. Đầu mù btime→mẫu đầu = 126 s cả hai.
- **Cách tính chính (loại mẫu timestamp sau giờ chết): 51/51 mẫu**, mẫu cuối 18:27:15/18:27:12Z bal 3.846.664 (59,70%), gap 2.597.160 cách chết 54/57 s: khung death C2 ratio 10,919×/10,344×, C3 burst cần 48.096/45.564 kB/s, C4 bound 67,41%/67,83% CEIL; last+40 C2 14,741×, C3 64.929, C4 65,41%; death+40 C2 6,273×/6,079×, C3 27.629/26.775, C4 73,12%/73,54% — **ĐẠT cả ba mọi khung cả hai sampler**.
- **Độ nhạy (giữ mẫu sau giờ chết): 52/52 mẫu**, mẫu cuối bal 3.180.620 main (49,36%) / 3.377.228 live (52,41%), gap 3.263.204/3.066.596: last+40 C2 18,521×/17,405×, C3 81.580/76.665, C4 55,07%/58,12%; death+40 C2 21,789×/18,816×, C3 95.977/82.881, C4 54,21%/57,69% — ĐẠT cả ba (khung death thuần không áp dụng vì timestamp mẫu sau giờ chết danh nghĩa). Balloon cuối đời ~3,2–3,8 triệu kB, cách CEIL 2,60–3,26 triệu kB, xa hơn hẳn khả năng leo trong đuôi ≤97 s theo cả ba thước; maxbal 83,92% @17:56 không phải CEIL và balloon đã hạ sâu trước khi chết.
- **Kết luận đề xuất: pin #309 = KHÔNG GHIM FINAL-trên-quan-sát** (dạng #305/#307: mẫu cuối sát giờ chết, gap lớn; caveat đầu mù 126 s ghi rõ — pin phán trạng thái lúc chết, đầu mù không đổi khung tail).
- Pin boot #310 22840421 và boot hiện tại 5077fc1e: 0 mẫu cả hai (lan không relaunch) — không phán được từ sampler, ghi rõ là NO DATA phía T5; pin boot hiện tại thuộc T5-303 khi boot chết (cần lan T9-302 giữ ghi).

## §3. E-247 — GIỮ 25 (VẪN MỞ)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#309: run dài nhất quan sát = 0** (0 CEIL/52 mẫu cả hai sampler; đầu mù 126 s ~2 mẫu kỳ vọng không chứa nổi run ≥10, maxgap nội bộ 61 s, đuôi trước chết 54/57 s không chứa nổi). Không caveat chứa run ≥10 trên boot này.
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; #309 không cộng thêm run nào.

## §4. RAM-min 301 ĐẦY ĐỦ-trên-quan-sát + B2 #111 = 236

### §4a. RAM-min 301 = 323.184 main / 210.016 live (52/52)
- **Main min 323.184 kB @17:52:12Z** (boot #309, bal 4.685.324, load1 4,45). **Live min 210.016 kB @18:04:11Z** (boot #309, bal 5.017.860, load1 1,03). Min thật trong đuôi mù sau 18:28:15Z (toàn bộ đời boot #310 + boot hiện tại trong cửa) không biết được.
- Main n=52 (toàn bộ #309): maxavail 2.548.244 @17:43:11Z (40,50% GUARD); mean 1.347.187,8; ≥1MiB 33; <512k 3; <300k 0; CEIL 0; load1max 12,18; load1≥3: 22 mẫu. Live n=52: maxavail 2.543.924 @17:43:11Z (40,43% GUARD); mean 1.319.199,8; ≥1MiB 32; <512k 3; <300k 1; CEIL 0; load1max 12,18; load1≥3: 22 mẫu.
- **Khoảng mù trong W301:** đầu mù 80 s cả hai (17:35:51→17:37:11Z); không gap nội bộ >120 s (maxgap 61 s); **đuôi mù 7.656 s main / 7.659 s live** (18:28:15/18:28:12→20:35:51Z — reboot #129 giết lan, không relaunch trên #310 lẫn boot hiện tại, lan-guard-301 0 RELAUNCH). Tổng mù 7.736 s main (**~71,63%**) / 7.739 s live (**~71,66%**) — toàn bộ dồn ở đuôi vì reboot giữa cửa + không relaunch hai boot liên tiếp.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 301 = 210.016 kB; main 323.184 kB cũng trên kỷ lục live).

### §4b. B2 #111 ĐẦY ĐỦ-trên-quan-sát = 236 spike ghi được
- **n=236 trong W301** (toàn bộ boot #309; đầu 17:37:21Z load1 3,09, cuối 18:28:13Z load1 3,14, loadmax 12,98; theo giờ 17h: 114, 18h: 122) — 0 dòng GATE-SUPPRESSED mới trong W301, **tổng suppressed GIỮ 197** (dòng cuối vẫn 12:21:01Z count=18 của W299). Spike cuối 18:28:13Z, sau đó b2watch chết theo reboot 18:28:09Z và đuôi mù tới cuối cửa không quan sát được — số 236 là số ghi được trên quan sát.

## §5. Live #119 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 12.902 + birefnet 301 0 WOULD-FIRE

- 52 mẫu live trong W301, max avail **2.543.924 kB @17:43:11Z = 40,43% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252). Tổng live = **12.850 + 52 = 12.902**. Birefnet 301: 0 WOULD-FIRE (n=52, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~71,66% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-302 — CLEAR ở mọi lần ghi của T5
- Gate-check mọi đường marker (repo-1 + hidden_files + /tmp + round270–302-t4 — DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `gate || exit 1` thật trong cùng lệnh ghi: kit snapshot 20:37:27Z CLEAR; analyzer 20:37:45Z CLEAR; xcheck 20:37:59Z + sửa dòng b2 20:38:19Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. T5 không spawn process nền/redirect stdout nào (tự khai § đầu). Nếu DECODE-302 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer foreground (`round302-t5/t5-302-analyze.py` + `.out`): parse snapshot thô, pin C1–C4 + runs #309 cả hai sampler (cả hai cách tính mẫu sau giờ chết), RAM/B2/live/birefnet/E-247/replay gen68. C2 tính đúng định nghĩa gap/(maxrise/60×đuôi). 2. Xcheck `t5-302-xcheck.txt` (grep/awk/sed tay): main/live #309 n=52/52, 22840421 n=0/0, 5077fc1e n=0, minmain 323.184, minlive 210.016, maxbal 5.407.480, CEIL 0; gen68 36 poll/36 dpkg-2/0 FULL + STALL 1 + skip 113; B2 W301 = 236 spike; suppressed 12 dòng, dòng cuối 12:21:01Z count=18 — khớp analyzer từng số.
- Kiểm tay: 12.850 + 52 = 12.902 ✓; (80 + 7.656)/10.800 = 71,63% ✓; #309 sống 18:28:09 − 17:35:05 = 3.184 s ✓; 114 + 122 = 236 ✓; suppressed +0 → 197 ✓.

### §6c. Đính chính / ghi nhận
1. **Đuôi W301 mù vì reboot + không relaunch hai boot liên tiếp, không phải lan dừng giữa đời boot sống:** lan ghi liên tục maxgap 61 s tới sát reboot #129 (mẫu cuối timestamp 18:28:15/18:28:12Z), nhưng boot #310 22840421 và boot hiện tại 5077fc1e đều không có mẫu nào — không cơ chế tự relaunch sau reboot trong phạm vi lane, lan-guard-301 chết theo reboot (0 RELAUNCH). Hệ quả: W301 mù ~71,6%, pin/RAM/B2/live chỉ trên quan sát #309. Sở hữu relaunch thuộc T9-302.
2. **Boot hiện tại 5077fc1e (`uptime -s` 18:59:34Z) khác boot #310 22840421 trong aggregate 301** — T5 kiểm trực tiếp boot_id + uptime lúc mở đợt 302 và ghi sự kiện; parent phán reboot/số thứ tự (T5 không tự đánh số boot hiện tại, không phán FINAL).
3. **Timestamp sau giờ chết:** mẫu sampler cuối (+6/+3 s), poll gen68 cuối (+30 s), marker-watch cũ cuối (+26 s) đều mang timestamp sau 18:28:09Z — họ daemon-append quanh reboot như #307 đợt 301; mọi verdict đã kiểm cả hai cách tính (loại/giữ) và không đổi.
4. **Replay KHÔNG FULL sau bốn boot FULL liên tiếp #304–#307** (xen #308 không watcher/không dữ kiện) — FULL tích lũy đề xuất GIỮ 40, chuỗi đề xuất 4 → 0; gen68 dpkg 2/gst_sys 0 suốt đời, STALL-OBSERVED, không repair.
5. **Snapshot đóng băng lúc 20:37:27Z** — cửa W301 đóng 20:35:51Z, snapshot sau khi cửa đóng nên W301 trọn trên quan sát; không mẫu nào của boot #310/boot hiện tại trong snapshot.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-303 / T9-302
- **Pin #309 = KHÔNG GHIM FINAL-trên-quan-sát đề xuất (52/52 mẫu, 0 CEIL, maxbal 83,92%, mẫu cuối trước chết 59,70% cách chết 54/57 s, C2/C3/C4 đạt mọi khung cả hai cách tính). Replay #309 = KHÔNG FULL đề xuất (gen68 36/36 poll dpkg 2/gst_sys 0, 0 FULL, STALL-OBSERVED 18:13:57Z, skip 113); FULL tích lũy đề xuất GIỮ 40, chuỗi đề xuất 4 → 0 (parent quyết). E-247 GIỮ 25** (run quan sát dài nhất #309 = 0, không caveat chứa run ≥10; VẪN MỞ). **RAM-min 301 ĐẦY ĐỦ-trên-quan-sát 323.184/210.016 (52/52) — KHÔNG KỶ LỤC**, mù ~71,6% cửa. **B2 #111 = 236 spike ghi được, suppressed +0 tổng 197.** **Live #119 KHÔNG ĐẠT, tổng 12.902.** **Birefnet 301 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin boot #310 22840421 + boot hiện tại 5077fc1e: NO DATA phía T5 (0 mẫu cả hai); pin/Replay boot hiện tại thuộc T5-303 khi boot chết (cần lan T9-302 + watcher gen kế của T56-302 giữ ghi). Parent phán số thứ tự/reboot boot hiện tại 5077fc1e (btime 18:59:34Z kiểm trực tiếp).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-302 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 22:35Z
- [x] Kit `round302-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay gen68, marker-old, lan-guard301 (20:37:27Z, gate CLEAR mọi đường marker).
- [x] LIMITS → `docs/PHASE9_ROUND302_T5_LIMITS.md` + bản sao `hidden_files/round302-t5/T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND302_T5_LIMITS.md.done` + bản sao hidden `T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round302-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
