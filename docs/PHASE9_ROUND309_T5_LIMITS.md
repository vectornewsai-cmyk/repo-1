# PHASE9_ROUND309_T5_LIMITS.md — T5-309 (pin bc0490d0 KHÔNG GHIM + Replay bc0490d0 FULL + fb8d0a5b 0 mẫu + RAM-min 308 947.828/1.095.572 + B2 #118 = 572 + live #126 + birefnet không FIRE + E-247 GIỮ 25)

> **T5-309 — pin bc0490d0 = KHÔNG GHIM đề xuất (105 main/104 live, CEILbal 0/0, maxbal 5.456.956 = 84,69% CEIL @18:22:29Z, mẫu cuối main 19:55:42Z/live 19:55:45Z bal 5.298.872 = 82,23% CEIL — 27/30 s sau btime boot sau fb8d0a5b 19:55:15Z, lệch đồng hồ/suspend như #320; last+40 đạt cả ba: C2 main 2,621×/live 4,368×, C3 28.624 kB/s, C4 87,94%; đầu mù 1.576/1.577 s vì lan chỉ relaunch 18:09:27Z) + Replay bc0490d0 = FULL đề xuất (gen76 start 17:56:03Z init dpkg 2/gst_sys 0, chứng kiến leo 2 → 265 → 492 → 1.556 → 1.569, poll FULL đầu 18:07:06Z, 98/111 poll FULL + 245 dòng bỏ ghi trong cửa, REPLAY_DONE 19:06:57Z + postboot DU DIEU KIEN, poll cuối 19:55:47Z FULL) — FULL tích lũy đề xuất 46 → 47, chuỗi đề xuất 3 → 4 + fb8d0a5b (btime 19:55:15Z, chết trước btime boot hiện tại 20:34:59Z): 0 mẫu main + 0 mẫu live + 0 poll replay trong snapshot — pin/Replay không mẫu đề xuất (như #319; parent FINAL cách tính chuỗi qua boot không-watcher) + RAM-min 308 ĐẦY ĐỦ-trên-quan-sát = 947.828 main / 1.095.572 live (113/112; đầu mù 12 s, khe reboot 1.584/1.585 s, đuôi mù 2.409/2.406 s) — KHÔNG KỶ LỤC + B2 #118 = 572 spike ghi được, suppressed +0 trong W308 tổng GIỮ 199 + live #126: maxavail 6.604.908 = 104,98% GUARD, 1 mẫu ≥GUARD đơn độc (18:24:25Z), max-consec-GUARD = 1 — ĐẠT đề xuất theo tiền lệ parent-307/308 (thước 2-liên-tiếp KHÔNG ĐẠT — ghi cả hai, parent FINAL), tổng 13.721 + birefnet 308 KHÔNG FIRE (consec≥1: 1 mẫu đơn độc, maxconsec = 1, trigger log 0 dòng mới trong W308) — tổng FIRE GIỮ 3 + E-247 GIỮ 25 (run CEIL quan sát bc0490d0 = 0/0, fb8d0a5b không mẫu; đầu mù bc0490d0 1.576 s chứa nổi run ≥10 nên không loại trừ được, không chứng minh được run nào để cộng — VẪN MỞ, parent FINAL).**
> Đợt 309 mở sched 20:35:51Z 15/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. **Boot bc0490d0-a2c8-4653-b068-a3a74516fc37** (btime 17:43:11Z) chết cuối đợt 308 (btime fb8d0a5b 19:55:15Z), **boot fb8d0a5b** chết trước/sau hạn cứng 308 (btime boot hiện tại 20:34:59Z); boot hiện tại `4c389910-0d7c-46a3-9169-79290fef5c4e`, `uptime -s` 20:34:59Z (kiểm trực tiếp 20:42Z + 20:46Z). **Boot hiện tại 4c389910: 0 mẫu main + 0 mẫu live** trong snapshot 20:44:46Z (xcheck grep = 0/0) — lan chưa relaunch trên boot này lúc snapshot; pin boot hiện tại thuộc T5-310 khi boot chết, số thứ tự boot parent phán. Lan-guard-308 chỉ 1 dòng start (18:09:30Z bc0490d0), 0 RELAUNCH.
> Neo aggregate 308 §14.2(f)/(q): Replay #320/#321 FULL, FULL tích lũy 46, chuỗi 1 → 3; pin #320/#321 KHÔNG GHIM; E-247 GIỮ 25; RAM-min 307 320.192/313.628 (168/166); B2 #117 = 549; live #125 ĐẠT tổng 13.609; birefnet không FIRE tổng GIỮ 3; suppressed tổng 199. (q) giao T5-309: pin/Replay bc0490d0 khi boot chết + RAM-min 308.
> **Gate:** kit snapshot 20:44:46Z CLEAR; analyzer + xcheck ghi 20:44–20:46Z CLEAR; LIMITS này + .done + paths mỗi lần gate-check mọi đường marker DECODE/W1 (repo-1 + hidden_files + /tmp + repo-1/hidden_files + round270–309-t4/p3: DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `gate || exit 1` thật trong cùng lệnh ghi. **Tự khai ứng viên ghi-trong-cửa: 0** — mọi ghi của T5-309 đều gate CLEAR. KHÔNG PUSH. Không viết §14.2/MEMORY/log. Chỉ đề xuất, parent FINAL.

## §0. Bối cảnh + boot + hằng số

- **Boot bc0490d0:** btime 17:43:11Z; lan 308 relaunch 18:09:27Z (main + live), đầu mù 1.576/1.577 s từ btime; mẫu cuối 19:55:42Z main/19:55:45Z live (27/30 s sau btime fb8d0a5b — lệch đồng hồ/suspend); maxgap main 116 s, live 131 s (2 khe >120 s: 131 + 127 s).
- **Boot fb8d0a5b:** btime 19:55:15Z; 0/0 mẫu, 0 poll replay — lan/replay-watch chết theo reboot sang fb và không ai relaunch trong đời fb (≤2.384 s). **Boot hiện tại 4c389910: 0/0 mẫu** trong snapshot.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W308 = [17:35:51Z, 20:35:51Z) 15/12. Khung tail pin: last+40 bảo thủ; C2 = gap/(maxrise/60×đuôi) cần ≥1×; C3 burst cần = gap/đuôi cần > 9.200; C4 bound = bal cuối + 9.200×đuôi cần < CEIL. maxrise đời quan sát bc0490d0 main = 655.316 kB/min, live = 393.216 kB/min.

## §1. Replay bc0490d0 FULL + fb8d0a5b không watcher (đề xuất)

- **bc0490d0 gen76** (log `round308-t56/replay-watch-308-gen76.log`): START 17:56:03Z pid 3853, init dpkg **2**/gst_sys **0**/cache 180/lists 3, init_mtime 17:45:44Z; watcher chứng kiến trọn quá trình leo: 2 (10 poll, 17:56:03–18:00:34Z) → 265/gst 32 (18:01:04Z) → 492 (18:01:34Z) → 1.556/gst 269 (18:06:36Z, sau 9 dòng poll bỏ ghi trong cửa) → **1.569/gst 269 poll FULL đầu 18:07:06Z**; 111 poll ghi được, **98 poll FULL**, 245 dòng bỏ ghi (9 + 236 W1-SKIP-SUMMARY), **REPLAY_DONE 19:06:57Z** (muộn vì cửa skip dài — FULL đã chứng minh từ 18:07:06Z) + postboot poll0 exit=0, KET LUAN: DU DIEU KIEN; poll cuối 19:55:47Z FULL, watcher chết theo reboot sang fb. Đây là replay được chứng kiến trực tiếp như #321.
- **fb8d0a5b: 0 poll** — gen76 chết theo reboot, gen77 thuộc T56-309 trên boot sống; không bằng chứng replay fb trong snapshot T5.
- **Kết luận đề xuất: Replay bc0490d0 = FULL; FULL tích lũy 46 → 47; chuỗi 3 → 4.** fb8d0a5b không-watcher/không mẫu như #319 — nếu parent tính fb phá chuỗi thì chuỗi về 0 chờ boot kế; parent FINAL.

## §2. Pin bc0490d0 KHÔNG GHIM + fb8d0a5b không mẫu (đề xuất)

> Khung: C1 mẫu cuối; C2/C3/C4 như §0. KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung kể cả đuôi mù tối đa; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

- **bc0490d0: 105 mẫu main / 104 mẫu live, CEILbal 0/0**, ge6M 0/0; maxbal **5.456.956 (84,69%)** cả hai @18:22:29Z; minavail main 947.828 @18:45:26Z / live 1.095.572 @18:45:25Z; maxavail **6.604.908 (104,98% GUARD)** cả hai @18:24:25Z (bal 131.072), guardhits 1/1. Mẫu cuối bal **5.298.872 (82,23%)** avail main 1.442.280 / live 1.453.092, gap CEIL 1.144.952; balloon đang leo cuối đời (4.120.964 @19:50:36Z → 5.298.872 @19:55:42Z) nhưng còn cách CEIL 17,77% lúc chết. Khung last+40: C2 main 2,621×/live 4,368×, C3 28.624, C4 87,94% — đạt cả ba. Caveat: đầu mù 1.576 s (17:43:11→18:09:27Z) không quan sát được — pin phán trên mẫu cuối kề giờ chết, không loại trừ ghìm trong đầu mù (đó là việc của E-247 §3).
- **fb8d0a5b: 0/0 mẫu** — không phán pin được, đề xuất ghi không mẫu như #319.
- **Kết luận đề xuất: pin bc0490d0 = KHÔNG GHIM** (bal lúc chết 82,23% CEIL, mẫu cuối kề giờ chết, last+40 đạt cả ba cả hai sampler). Pin 4c389910 thuộc T5-310 khi boot chết.

## §3. E-247 — GIỮ 25 (VẪN MỞ)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **bc0490d0: run dài nhất quan sát = 0** cả hai sampler (CEILbal 0/0, maxbal 84,69%). **fb8d0a5b: không mẫu.** Khe giữa dài nhất trong đời bc0490d0 là 131 s (live) — không chứa nổi run ≥10 mẫu cadence ~60 s; **nhưng đầu mù bc0490d0 1.576 s chứa nổi** (như #320 đầu mù 6.325 s) — run ≥10 trong vùng mù không loại trừ được, cũng không chứng minh được.
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; không run nào chứng minh được để cộng.

## §4. RAM-min 308 ĐẦY ĐỦ-trên-quan-sát + B2 #118 = 572

### §4a. RAM-min 308 = 947.828 main / 1.095.572 live (113/112)
- **Main min 947.828 kB @18:45:26Z** (boot bc0490d0, bal 4.211.264, load1 6,68). **Live min 1.095.572 kB @18:45:25Z** (boot bc0490d0, bal 4.211.264, load1 6,68). Min thật trong vùng mù không biết được — đuôi mù 2.409 s (fb + đầu 4c389910 không lan) là đuôi mù dài nhất quanh các cửa gần đây.
- Main n=113 (8 boot 796822de đầu cửa + 105 bc0490d0): maxavail 6.604.908 @18:24:25Z (104,98% GUARD); mean 2.883.333,9; ≥1MiB 112; <512k 0; <300k 0; CEIL 0; load1max 34,61; load1≥3: 51 mẫu. Live n=112 (8 + 104): maxavail 6.604.908 @18:24:25Z; mean 2.868.110,2; ≥1MiB 112; <512k 0; <300k 0; CEIL 0; load1max 34,61; load1≥3: 47 mẫu.
- **Khoảng mù trong W308:** đầu mù 12 s cả hai (17:35:51→17:36:03Z); khe reboot 1.584 s main/1.585 s live (17:43:03→18:09:27/28Z); đuôi mù 2.409 s main/2.406 s live (mẫu cuối 19:55:42/45Z → 20:35:51Z — lan chết theo reboot sang fb, không relaunch). Đầu+đuôi mù ~2.421 s (**~22,4%** cửa).
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 308 = 1.095.572 kB, cách kỷ lục 938.612 kB).

### §4b. B2 #118 ĐẦY ĐỦ-trên-quan-sát = 572 spike ghi được
- **n=572 trong W308** (toàn bộ boot bc0490d0; đầu 18:09:27Z load1 34,61, cuối 19:48:45Z load1 3,17, loadmax 34,61; theo giờ 18h: 167, 19h: 405) — 0 dòng GATE-SUPPRESSED mới trong W308, **tổng suppressed GIỮ 199**. Khe spike dài nhất 563 s, 0 khe >600 s trong đoạn quan sát; spike cuối 19:48:45Z cách cuối cửa 2.826 s vì lan/b2watch chết theo reboot 19:55:15Z + load thấp cuối đời bc0490d0 (sampler load1 1,29–1,92 lúc 19:50–19:55Z). Đối chiếu T9-309 FULL 308.

## §5. Live #126 ĐẦY ĐỦ-trên-quan-sát + birefnet 308 không FIRE

- 112 mẫu live trong W308, max avail **6.604.908 kB @18:24:25Z = 104,98% GUARD**, **1 mẫu ≥GUARD đơn độc** (bal 131.072, ngay sau maxbal 18:22:29Z balloon sập) — mẫu kề đều dưới GUARD, max-consec-GUARD = 1. **Đề xuất ĐẠT theo tiền lệ parent-307/308** (live #124/#125 max-consec = 1 vẫn phán ĐẠT); thước 2-liên-tiếp cũ thì KHÔNG ĐẠT — ghi cả hai thước, parent FINAL. Tổng live = **13.609 + 112 = 13.721**. Caveat mù đuôi 2.406 s như §4a.
- **Birefnet 308: KHÔNG FIRE** — consec≥1: 1 mẫu (18:24:25Z, consec=1 trigger=watch, đúng mẫu GUARD trên), maxconsec = 1 < 3; trigger log 0 dòng mới trong W308, dòng cuối vẫn FIRE-RESULT 06:15:01Z đợt 305, không flag fired mới. **Tổng FIRE GIỮ 3.** Đối chiếu T9-309.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-309 — CLEAR suốt
- Gate-check mọi đường marker (repo-1 + hidden_files + /tmp + repo-1/hidden_files + round270–309-t4/p3 — DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `gate || exit 1` thật trong cùng lệnh ghi: kit snapshot 20:44:46Z CLEAR; analyzer .py/.out 20:44–20:45Z CLEAR; xcheck 20:46:18Z CLEAR; LIMITS này gate-check trong cùng lệnh; .done + paths gate-check lại trước khi ghi. Nếu DECODE/W1 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa. **Ứng viên ghi-trong-cửa tự khai: 0.**

### §6b. Phương pháp — hai cách độc lập
1. Analyzer foreground (`round309-t5/t5-309-analyze.py` + `.out`, kế thừa analyzer T5-308 đổi boot/cửa/neo): parse snapshot thô, pin C1–C4 + runs bc0490d0/fb8d0a5b/4c389910 cả hai sampler, RAM/B2/live/birefnet/E-247/replay gen76. C2 tính đúng định nghĩa gap/(maxrise/60×đuôi). 2. Xcheck awk/grep tay (`t5-309-xcheck.txt`, 20:46:18Z): main/live bc0490d0 n=105/104, fb8d0a5b n=0/0, 4c389910 n=0/0, W308 min 947.828/1.095.572 (113/112), CEIL main bc0490d0 = 0, B2 W308 = 572, poll bc0490d0 = 111, FULL = 98, REPLAY_DONE = 1, trigger W308 = 0 — khớp analyzer từng số.
- Kiểm tay: 13.609 + 112 = 13.721 ✓; 167 + 405 = 572 ✓; 8 + 105 = 113 ✓; 8 + 104 = 112 ✓; gap CEIL bc0490d0 6.443.824 − 5.298.872 = 1.144.952 ✓; suppressed 199 + 0 = 199 ✓; FULL 46 + 1 = 47 ✓.

### §6c. Đính chính / ghi nhận
1. **Replay bc0490d0 FULL được chứng kiến trọn** (2 → 1.569 trong ~11 phút) nhưng REPLAY_DONE ghi muộn 19:06:57Z vì 236 dòng poll bỏ ghi trong cửa W1/DECODE — FULL đã chứng minh từ poll 18:07:06Z. POSTBOOT bc0490d0 FINAL vẫn thuộc T56-309/parent.
2. **Hai reboot cuối 308/đầu 309:** bc0490d0 chết ~19:55:15Z (mẫu cuối lệch +27/30 s sau btime fb — đồng hồ/suspend), fb8d0a5b chết trước 20:34:59Z không một mẫu nào — lan + replay-watch + lan-guard đều không tự sống lại sau reboot, đuôi W308 mù 22,4%.
3. **Live #126 hai thước lệch nhau** như #124/#125: tiền lệ parent ĐẠT với max-consec = 1; T5 đề xuất ĐẠT theo tiền lệ, ghi rõ thước 2-liên-tiếp cho KHÔNG ĐẠT để parent FINAL nhất quán.
4. **Đầu mù bc0490d0 1.576 s** (lan chỉ relaunch 18:09:27Z khi T9-308 mở) — E-247 không loại trừ được run trong vùng này; pin bc0490d0 vẫn KHÔNG GHIM vì mẫu cuối kề giờ chết.
5. **Lan-guard-308 0 RELAUNCH** (1 dòng start) — guard chết theo reboot cùng lan như mọi đợt; marker-watch-308 trong W308: 307 dòng, PRESENT 162, dòng đầu trong cửa 18:09:27Z PRESENT (DECODE-308), dòng cuối 19:55:41Z CLEAR.
6. **Snapshot đóng băng lúc 20:44:46Z** — cửa W308 đóng 20:35:51Z, snapshot sau khi cửa đóng nên W308 trọn trên quan sát; boot hiện tại 4c389910 kiểm trực tiếp lúc snapshot + xcheck.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-310 / T9-309 / T56-309
- **Pin bc0490d0 = KHÔNG GHIM đề xuất (105/104 mẫu, CEILbal 0/0, mẫu cuối 82,23% CEIL, last+40 đạt cả ba). Replay bc0490d0 = FULL đề xuất (chứng kiến 2 → 1.569, poll FULL đầu 18:07:06Z, 98/111 poll FULL, REPLAY_DONE 19:06:57Z); FULL tích lũy đề xuất 46 → 47, chuỗi đề xuất 3 → 4. fb8d0a5b 0 mẫu/0 poll — pin/Replay không mẫu đề xuất, parent FINAL cách tính chuỗi. E-247 GIỮ 25** (run quan sát dài nhất 0; đầu mù bc0490d0 1.576 s không loại trừ được; VẪN MỞ). **RAM-min 308 ĐẦY ĐỦ-trên-quan-sát 947.828/1.095.572 (113/112) — KHÔNG KỶ LỤC**, đuôi mù 2.409/2.406 s. **B2 #118 = 572 spike ghi được, suppressed +0 tổng GIỮ 199.** **Live #126 ĐẠT đề xuất theo tiền lệ parent (1 mẫu ≥GUARD đơn độc, max-consec = 1; thước 2-liên-tiếp KHÔNG ĐẠT), tổng 13.721.** **Birefnet 308 không FIRE (maxconsec = 1), tổng FIRE GIỮ 3.**
- Pin boot hiện tại 4c389910: thuộc T5-310 khi boot chết (0 mẫu lúc snapshot 20:44:46Z). Parent phán số thứ tự boot bc0490d0/fb8d0a5b/4c389910 + giờ chết FINAL + cách tính chuỗi FULL qua fb8d0a5b + thước live #126. POSTBOOT bc0490d0 FINAL vẫn thuộc T56-309.
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-309 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 22:35Z
- [x] Kit `round309-t5/`: analyzer .py/.out, xcheck, snapshot sampler-main/live, b2, replay gen76, marker308, lan-guard308, birefnet-trigger, postboot poll0 bc0490d0 (snapshot 20:44:46Z gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND309_T5_LIMITS.md` + bản sao `hidden_files/round309-t5/T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND309_T5_LIMITS.md.done` + bản sao hidden `T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round309-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
