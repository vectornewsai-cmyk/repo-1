# PHASE9_ROUND279_T5_LIMITS.md — T5-279 (pin #267 GHIM FINAL + pin #268 KHÔNG QUAN SÁT FINAL + Replay #267 FAIL FINAL + #268 KHÔNG QUAN SÁT + RAM-min 278 ĐẦY ĐỦ-trên-quan-sát 349.080/347.080 + E-247 +1 → 25 đề xuất)

> **T5-279 — pin #267 = GHIM FINAL (120/120 mẫu, 11 CEIL: run 10 mẫu 19:23:16Z–19:32:16Z + dip 4 mẫu min 95,07% + mẫu cuối 19:37:16Z đúng CEIL 6.443.824, 20 s trước giờ chết 19:37:36Z, đang leo +33.216 kB/min) + pin #268 = KHÔNG QUAN SÁT FINAL (0 mẫu cả hai sampler — lan 278 chết theo reboot #87, không relaunch trên #268; #268 sống 3.257 s mù hoàn toàn) + Replay #267 = FAIL FINAL (gen 35, 174 poll ghi được đều dpkg_lines=2/md5 ce72da6b/gst_sys 0/cache 0/lists 5, đóng băng từ 17:35:41Z tới poll cuối 19:37:39Z; STALL-OBSERVED 18:15:47Z; không REPLAY_DONE) + Replay #268 = KHÔNG QUAN SÁT (0 poll, không watcher) — FULL tích lũy GIỮ 24, chuỗi liên tiếp 2 → 0 (gãy ở #267 FAIL; #268 không-quan-sát không tính vào chuỗi, tiền lệ #264) + RAM-min 278 ĐẦY ĐỦ-trên-quan-sát = 349.080 main / 347.080 live (120/120, BẰNG snapshot LIVE 19:16Z của T9-278; đuôi mù 3.515/3.520 s ≈ 32,5% cửa W278 vì lan chết theo reboot #87 + #268 không lan) + B2 #88 ĐẦY ĐỦ = 293 (bằng LIVE 293, spike cuối 19:08:30Z) + live #96 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 10.636) + birefnet 278 0 WOULD-FIRE + E-247 +1 → 25 ĐỀ XUẤT (run CEIL 10 mẫu trên #267 = 1 ghìm theo mọi luật gộp; brief neo "GIỮ 24" bị số đo bác — xem §3; caveat #268 mù hoàn toàn nên 25 là cận dưới trên quan sát).**
> Đợt mở 20:35:51Z 11/12/2026; FREEZE ~22:35:51Z; hạn cứng 23:35:51Z. **Boot hiện tại #269** (btime 20:31:53Z, boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec` — kiểm trực tiếp boot_id + uptime -s lúc mở đợt; khớp brief; T9-279 driver-269 xác nhận đánh số). Reboot #88 (#268→#269) xảy ra 3m58s trước khi đợt mở — parent phán THẬT/KHÔNG.
> Neo parent §14.2-278 (KHÔNG SẠCH, (q) parent-278 = 89): (f) Replay #265 FULL FINAL caveat + #266 FULL FINAL, FULL tích lũy 22 → 24 chuỗi 2; pin #265/#266 KĐDK FINAL; E-247 GIỮ 24; RAM-min 277 408.660/402.764 (121/121); B2 #87 363; live #95 KHÔNG ĐẠT tổng 10.516; birefnet FIRE GIỮ 2. (q) giao T5-279: pin/Replay #267/#268 + RAM-min 278 đầy đủ.
> **Gate:** MỌI ghi file của T5-279 (kit snapshot 20:38:12Z, analyzer, xcheck, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (marker DECODE-MEASURING + W1-ACTIVE tại repo-1 + hidden_files root + round279-t4 + round278-t4 + round277-t4) với `exit 1` THẬT SỰ trong cùng lệnh ghi/kiểm ngay trước ghi. Marker vắng ở mọi lần kiểm tới lúc nộp (xem §6a).

## §0. Bối cảnh + boot + hằng số

- **Boot #267** (btime 17:32:23Z, `e5d35a51-1acd-4b96-956c-f88ba71f604b`): CHẾT 19:37:36Z (reboot #87, parent §14.2-278 (b) phán THẬT), sống 7.513 s. **Boot #268** (btime 19:37:36Z, `afd2460e-b2cb-497c-9be3-041fd24e4cca`): CHẾT 20:31:53Z (reboot #88, btime #269), sống 3.257 s. **Boot #269** (hiện tại): btime 20:31:53Z, `1fec3d06…`; 0 mẫu boot=1fec3d06 trong cả hai sampler tại snapshot 20:38:12Z (lan 279 relaunch thuộc T9-279).
- **Lan 278 chết theo reboot #87, không relaunch trên #268:** sampler main mẫu cuối 19:37:16Z / live 19:37:11Z (cả hai boot=e5d35a51), replay gen 35 poll cuối 19:37:39Z, b2watch spike cuối 19:08:30Z; **0 mẫu boot=afd2460e trong cả hai sampler, 0 poll boot=afd2460e** — toàn bộ đời #268 (3.257 s) không quan sát. Khác 277 (lan dừng giữa đời boot còn sống): lần này lan chết cùng boot và đợt 278 đã nộp xong trước FREEZE nên không ai relaunch trong phần còn lại của W278. Hệ quả: pin/Replay #268 không phán được từ dữ kiện (lớp #264 không-quan-sát / #250 không-có-dữ-liệu), RAM/B2/live 278 đuôi mù ~32,5% cửa.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W278 = [17:35:51Z, 20:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; T9-off40 = death+40 − last.

## §1. Replay — #267 FAIL FINAL + #268 KHÔNG QUAN SÁT

### §1a. Replay #267 = FAIL — PHÁN FINAL (boot chết 19:37:36Z theo #87)
- **Gen 35** (pid 11550, spawn 17:39:07Z trên #267, log `round278-t56/replay-watch-278.log`): init dpkg 2 dòng/md5 `ce72da6b`/cache 0/lists 5/gst_sys 0, đóng băng từ 17:35:41Z; **174 poll ghi được, toàn bộ dpkg_lines=2** (xcheck grep `dpkg_lines=2 ` = 175 gồm dòng STALL-OBSERVED), apt/apt2/dpkg=[] gst_sys=0 cache=0 lists=5 không đổi; poll cuối 19:37:39Z (3 s sau btime #268 ghi sổ — daemon ghi nốt poll đang dở lúc reboot, trạng thái vẫn 2 dòng). 1 W1-SKIP-SUMMARY 18:15:47Z (119 dòng poll bị nuốt trong cửa DECODE-278 — daemon tự bỏ ghi; trạng thái hai đầu cửa đều 2 dòng). **STALL-OBSERVED 18:15:47Z** (boot_age 2.604 s, frozen 2.406 s, MONITOR-ONLY không repair). Không REPLAY_DONE, không poll0.
- **Kết luận: Replay #267 = FAIL FINAL** — replay không hề chạy trên #267 (dpkg 2 dòng suốt 7.513 s đời boot quan sát được, xa chuẩn FULL 1.569/gst 269); khớp parent §14.2-278 (g) "#267 FAIL/STALL QUAN SÁT" và (a)/(l) gốc hạ tầng chung O8/yên. Cùng lớp FAIL #261/#263.

### §1b. Replay #268 = KHÔNG QUAN SÁT — PHÁN FINAL (boot chết 20:31:53Z theo #88)
- 0 poll boot=afd2460e, không watcher nào spawn trên #268 (gen 35 chết theo #87; gen kế thuộc T56-279 trên #269). Không dữ kiện trạng thái package của #268 trong log T5 kiểm được. **Kết luận: KHÔNG QUAN SÁT** (tiền lệ #264) — không FULL, không FAIL.
- **Đếm FULL:** tích lũy **GIỮ 24** (#267 FAIL không cộng, #268 không-quan-sát không cộng). Chuỗi liên tiếp **2 → 0** (gãy ở #267 FAIL; #264/#268 không-quan-sát không tính vào chuỗi theo (f)-278). Chuỗi chỉ phục hồi khi có boot FULL quan sát được kế tiếp.

## §2. Pin #267 GHIM FINAL + pin #268 KHÔNG QUAN SÁT FINAL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (cần ≥1×); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

### §2a. Pin #267 = GHIM — PHÁN FINAL (chết 19:37:36Z theo #87)
- 120 mẫu/sampler (17:38:10Z–19:37:16Z main / –19:37:11Z live), **11 CEIL cả hai sampler, runs [(10, 19:23:16Z–19:32:16Z), (1, 19:37:16Z)] main / [(10, 19:23:11Z–19:32:11Z), (1, 19:37:11Z)] live**, maxbal = CEIL 6.443.824 (100,00%), ≥6M: 29/29, maxgap 61 s. Dip giữa hai run: 4 mẫu 19:33:16Z–19:36:16Z, minbal 6.125.848 (95,07%). Mẫu cuối main 19:37:16Z **đúng CEIL** (gap 0, avail 414.072), 20 s trước giờ chết, cặp cuối **+33.216 kB/min đang leo**; live mẫu cuối 19:37:11Z đúng CEIL, 25 s trước chết, cùng delta. Maxrise 258.820 kB/min cả hai.
- **Phán:** bal chạm CEIL tại mẫu cuối cách chết 20/25 s và đang leo, sau một run CEIL 10 mẫu liên tiếp chỉ 5 phút trước — chứng minh ghìm tại CEIL kề lúc chết theo định nghĩa khung; C2/C3/C4 không cần xét (gap = 0, repin = 0 s — mọi khung tail đều đã ở CEIL). **Kết luận: GHIM FINAL.** Đây là pin GHIM đầu tiên kể từ chuỗi KĐDK #262/#265/#266 (và #263/#264 theo §14.2-277 (f)).

### §2b. Pin #268 = KHÔNG QUAN SÁT — PHÁN FINAL (chết 20:31:53Z theo #88)
- **0 mẫu boot=afd2460e cả hai sampler** (xcheck grep = 0/0; mẫu cuối toàn log là #267 19:37:16Z/19:37:11Z). Không C1–C4 tính được; không chứng minh GHIM, không chứng minh KHÔNG GHIM, và khác KĐDK (KĐDK có mẫu nhưng khung không kết luận được — #268 không có mẫu nào). **Kết luận: KHÔNG QUAN SÁT FINAL** (lớp #250 không-có-dữ-liệu). Pin #269: 0 mẫu tại snapshot; T9-279 relaunch lan — T5-280 phán khi #269 chết, phụ thuộc lan ghi tới cuối đời boot.

## §3. E-247 — +1 → 25 ĐỀ XUẤT (brief neo GIỮ 24 bị số đo bác; VẪN MỞ)

- Chuẩn ghìm: run CEIL ≥10 mẫu (T5-270 §3), gộp chặt theo #200. **#267: run 10 mẫu 19:23:16Z–19:32:16Z = 1 ghìm**; dip 4 mẫu (min 95,07%) + run 1 mẫu cuối: nếu gộp chặt/lỏng thì vẫn là cùng 1 ghìm kéo dài tới chết, nếu không gộp thì run 1 < 10 không tính — **mọi luật gộp đều cho đúng +1**, không nhạy luật như #252. **#268: 0 mẫu** — một ghìm ≥10 mẫu trong 3.257 s mù hoàn toàn (nếu có) sẽ không được đếm.
- **E-247: 24 → 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được. Ghi rõ: brief T5-279 neo "(GIỮ 24, vẫn mở)" là neo trước khi đo — số đo run-10 bác neo này; T5 không giữ 24 cho khớp brief.

## §4. RAM-min 278 ĐẦY ĐỦ-trên-quan-sát + B2 #88 ĐẦY ĐỦ (đối chiếu T9-278 LIVE: BẰNG)

### §4a. RAM-min 278 = 349.080 main / 347.080 live (120/120, toàn bộ boot #267)
- **Main min 349.080 kB @18:07:12Z** (#267, bal 5.080.548 = 78,84% CEIL, load1 0,69) — **BẰNG snapshot LIVE 19:16Z của T9-278** (n 98→120, 22 mẫu sau snapshot không phá min; avail mẫu cuối 414.072). **Live min 347.080 kB @18:07:10Z** (#267, cùng bal, load1 0,69) — cũng **BẰNG LIVE 19:16Z**.
- Main n=120: maxavail 2.495.772 @17:46:11Z (39,67% GUARD); mean 1.106.199,8; ≥1MiB 55; <512k 20; <300k 0; CEIL 11; load1max 10,22; maxgap 61 s. Live n=120: maxavail 2.471.588 @17:46:10Z (39,28% GUARD); mean 1.104.486,4; ≥1MiB 55; <512k 19; <300k 0; CEIL 11; load1max 9,89; maxgap 61 s.
- **Khoảng mù trong W278:** đầu mù 139 s cả hai (17:35:51Z→17:38:10Z, relaunch lan, khớp T9-278); **đuôi mù 3.515 s main/3.520 s live** (19:37:16Z/11Z → 20:35:51Z — lan chết theo reboot #87, gồm toàn bộ đời #268 3.257 s + 238 s đầu #269). Tổng mù đầu+đuôi ~3.654 s/10.800 s (**~33,8%**) — số "đầy đủ" là đầy đủ trên mẫu quan sát được; min thật trong đuôi mù (đặc biệt trên #268) không biết được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 278 = 347.080 kB, cách kỷ lục 190.120 kB; thấp hơn live 277 đúng 55.684 kB nhưng so sánh yếu vì 278 mù 33,8% cửa).
- **Đối chiếu T9:** T9-278 LIVE 19:16Z (main 349.080/live 347.080, n=98/98, B2 293) khớp phần chồng lấp và bằng số đầy đủ; T9-279 FULL278 chưa nộp lúc T5-279 chốt — parent đối chiếu FULL-vs-FULL khi T9 nộp (T5 không chờ, tiền lệ nộp trước FREEZE).

### §4b. B2 #88 ĐẦY ĐỦ = 293 spike (bằng LIVE 293; spike cuối 19:08:30Z)
- **n=293** trong W278 (đầu 17:38:20Z load1 3,47; cuối 19:08:30Z load1 3,11; theo giờ 17: 101, 18: 189, 19: 3; theo boot #267: 293; load1max 10,79; sum=293) — **bằng LIVE 293 của T9-278 snapshot 19:16Z**, 0 spike sau snapshot. GATE-SUPPRESSED: 0 dòng mới trong 278 (8 dòng toàn log đều cũ, cuối 09:48:29Z 11/12; W1-278 0 cửa theo parent (o)-278), **tổng suppressed GIỮ 143**.
- **Đuôi mù B2:** không spike ghi được sau 19:08:30Z, cửa đóng 20:35:51Z, lan chết 19:37:36Z — khoảng [19:37:36Z, 20:35:51Z) chắc chắn không watcher; 293 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #96 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 10.636 + birefnet 278 0 WOULD-FIRE

- 120 mẫu live trong W278, max avail **2.471.588 kB @17:46:10Z = 39,28% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#96). Tổng live = **10.516 + 120 = 10.636**. Birefnet 278: 0 WOULD-FIRE (n=120, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat đuôi mù 33,8% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-279 — CLEAR ở mọi lần ghi của T5
- Gate-check (10 marker: 5 thư mục × DECODE-MEASURING/W1-ACTIVE) trước TỪNG lần ghi, `exit 1` trong cùng lệnh: kit snapshot 20:38:12Z CLEAR; analyzer write/run 20:38:34Z CLEAR; xcheck 20:38:58Z CLEAR; LIMITS này: gate-check ngay trước ghi CLEAR. Không lần ghi nào của T5-279 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-279 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập + đối chiếu T9
1. Analyzer `round279-t5/t5-279-analyze.py` (exit 0, output `t5-279-analyze.out`): parse snapshot thô, pin C1–C4 + runs/dip #267/#268 cả hai sampler, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-279-xcheck.txt` (awk/grep): main/live n=120/120 min 349.080@18:07:12Z/347.080@18:07:10Z CEIL 11/11, mẫu #267 main 120 / #268 0 / #269 0, B2 293, replay poll 174, GATE-SUPPRESSED 8 dòng — khớp analyzer từng số. 3. Đối chiếu T9-278 LIVE 19:16Z: bằng số đầy đủ (§4).
- Kiểm tay: 101+189+3 = 293 ✓; 10.516 + 120 = 10.636 ✓; 3.515/10.800 = 32,5% ✓; 347.080 − 156.960 = 190.120 ✓; 402.764 − 347.080 = 55.684 ✓; #268 sống 20:31:53 − 19:37:36 = 3.257 s ✓.

### §6c. Đính chính / ghi nhận
1. **E-247 neo brief "GIỮ 24" SAI theo số đo** — run CEIL 10 mẫu trên #267 là 1 ghìm theo mọi luật gộp; đề xuất 24 → 25 (§3). Brief là neo trước đo, không phải quyết định parent.
2. **#268 mù hoàn toàn (3.257 s, 0 mẫu/0 poll)** — pin/Replay KHÔNG QUAN SÁT FINAL, không KĐDK; E-247/RAM/B2/live 278 caveat mù ~33,8%. Nguyên nhân rõ hơn 277: lan chết theo reboot #87 sau khi 13/13 lane đã nộp, không cơ chế relaunch giữa cửa. Đề xuất parent/T9: nếu muốn tránh boot mù sau FREEZE, cần relaunch tự động theo boot mới — hiện relaunch chỉ ở đầu đợt kế.
3. **Poll replay cuối 19:37:39Z sau btime #268 3 s** — ghi nhận là poll dở của gen 35 ghi nốt lúc reboot; không đổi verdict FAIL (trạng thái 2 dòng).

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-280 / T9-279
- **Pin #267 = GHIM FINAL (run CEIL 10 + mẫu cuối đúng CEIL 20 s trước chết); pin #268 = KHÔNG QUAN SÁT FINAL (0 mẫu). Replay #267 = FAIL FINAL (174 poll dpkg=2); Replay #268 = KHÔNG QUAN SÁT; FULL tích lũy GIỮ 24, chuỗi 2 → 0. E-247 +1 → 25 đề xuất** (caveat #268 mù; VẪN MỞ). **RAM-min 278 ĐẦY ĐỦ-trên-quan-sát 349.080/347.080 (120/120) — KHÔNG KỶ LỤC**, bằng T9-278 LIVE, mù ~33,8% cửa. **B2 #88 ĐẦY ĐỦ 293** (suppressed tổng GIỮ 143). **Live #96 KHÔNG ĐẠT, tổng 10.636. Birefnet 278 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay #269: T5-280 phán khi #269 chết (cần lan 279 ghi tới cuối đời boot). POSTBOOT #267 FINAL: T56-279 (boot đã chết). Boot hiện tại #269 (1fec3d06, 20:31:53Z), reboot #88 ngay trước đợt mở — parent phán THẬT/KHÔNG.
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-279 không stage gì ngoài 3 cờ của lane.**

### §7b. Trạng thái nộp — trước FREEZE ~22:35:51Z
- [x] Kit `round279-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay278 (20:38:12Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND279_T5_LIMITS.md` (gate-check ngay trước ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND279_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round279-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).

## Phụ lục — dấu vết dữ liệu gốc
- Sampler: `round265-t9/ram-sampler.log` + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (snapshot kit 2.077/2.078 dòng: #267 120/120, #268 0/0, #269 0/0) + `round265-t9/b2-spikes.log` (snapshot 82.258 dòng) + T9-278 LIMITS LIVE 19:16Z.
- Replay: `round278-t56/replay-watch-278.log` (178 dòng; gen 35 #267 174 poll dpkg=2, STALL-OBSERVED 18:15:47Z, 1 W1-SKIP-SUMMARY).
- Boot: boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec` (#269, 20:31:53Z); #268 btime 19:37:36Z `afd2460e…`, #267 btime 17:32:23Z `e5d35a51…`.
