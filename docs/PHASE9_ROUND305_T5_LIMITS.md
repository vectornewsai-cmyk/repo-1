# PHASE9_ROUND305_T5_LIMITS.md — T5-305 (pin #314 KĐDK-đứt-quan-sát sát CEIL + Replay #314 FULL + RAM-min 304 375.580/448.904 + B2 #114 = 386 + E-247 GIỮ 25)

> **T5-305 — pin #314 (9657dc45) = KĐDK-đứt-quan-sát đề xuất (104 mẫu main 02:37:46–04:20:53Z / 105 mẫu live –04:21:48Z; 0 CEIL cả hai, maxbal = mẫu cuối 6.207.820 = 96,34% CEIL main / 6.297.804 = 97,73% live, balloon leo đều ~88–120k kB/phút ở các mẫu cuối load thấp; giờ chết chỉ khoanh [04:21:52Z, 05:35:51Z] — daemon cuối marker-cũ CLEAR 04:21:52Z, đợt 305 mở 05:35:51Z đã thấy boot mới ac2d010b; khung last+40 đã TRƯỢT C4 cả hai sampler (102,05%/103,44%) và C2 phía live (0,770×), khung deathHI trượt cả ba — ở tốc độ leo quan sát balloon chạm CEIL chỉ ~1,5–2,5 phút sau mẫu cuối nếu máy còn chạy, nhưng 0 CEIL quan sát nên không chứng minh được GHIM, và đuôi mù 4.443–4.498 s không cho phán KHÔNG GHIM) + Replay #314 = FULL đề xuất (gen72 spawn 02:37:48Z init dpkg 544/gst_sys 32, REPLAY_DONE 03:13:28Z dpkg 1.569/gst_sys 269, 113/120 poll FULL, 148 dòng poll bỏ ghi DECODE/W1) — FULL tích lũy đề xuất 42 → 43, chuỗi đề xuất 2 → 3 (neo §14.2(f)-304: tích lũy 42, chuỗi 2 sau #313 FULL) + RAM-min 304 ĐẦY ĐỦ-trên-quan-sát = 375.580 main / 448.904 live (104/105; mù ~42,7%/42,2% cửa: đầu 115 s + đuôi 4.498/4.443 s, không khe giữa, maxgap 61 s) + B2 #114 = 386 spike ghi được, suppressed +2 trong W304 tổng 199 (khớp §14.2(o)-304) + live #122 KHÔNG ĐẠT (tổng 13.155) + birefnet 304 0 WOULD-FIRE, FIRE GIỮ 2 + E-247 GIỮ 25 (run CEIL dài nhất quan sát #314 = 0; caveat đầu mù trước relaunch 02:37:46Z + đuôi mù 4.443 s đều chứa nổi run ≥10 — không loại trừ được, GIỮ 25 theo tiền lệ chỉ cộng run chứng minh được, parent FINAL).**
> Đợt 305 mở sched 05:35:51Z 15/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. **Boot #314 9657dc45** (parent §14.2(b)-304 phán reboot #133 THẬT, btime biểu kiến 00:12:28Z lệch suspend, giờ chết #313 theo log) **ĐÃ CHẾT trước khi đợt 305 mở**; boot hiện tại `ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7`, `uptime -s` 05:27:46Z (kiểm trực tiếp 05:38–05:40Z). Giờ chết thật của #314 chỉ khoanh **[04:21:52Z, 05:35:51Z]** (mọi daemon dừng cụm 04:20:53–04:21:52Z: sampler main 04:20:53Z, gen72 poll cuối 04:21:31Z, marker-304 04:21:38Z, sampler live 04:21:48Z, marker-cũ 04:21:52Z; lan-guard-304 chỉ 1 dòng start 02:37:49Z, 0 RELAUNCH). Parent phán số thứ tự/reboot boot hiện tại; T5 chỉ báo cáo sự kiện kiểm trực tiếp.
> Neo aggregate 304 §14.2(f)/(g)/(q): Replay #313 FULL, FULL tích lũy 42, chuỗi 2; pin #313 KĐDK-đứt-quan-sát; E-247 GIỮ 25; RAM-min 303 291.888/310.856 (89/89); B2 #113 = 366; live #121 KHÔNG ĐẠT tổng 13.050; birefnet FIRE GIỮ 2; suppressed tổng 199. (q) giao T5-305: pin/Replay #314 + RAM-min 304.
> **Gate:** kit snapshot 05:39:18Z, analyzer 05:39:22Z, xcheck 05:40:38Z, LIMITS này, .done, paths đều qua gate-check mọi đường marker DECODE/W1 (repo-1 + hidden_files + /tmp + repo-1/hidden_files + round270–305-t4/p3: DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `gate || exit 1` thật trong cùng lệnh ghi. **Tự khai process redirect stdout:** T5-305 không spawn process nền/redirect stdout nào; analyzer/xcheck chạy foreground. KHÔNG PUSH. Không viết §14.2/MEMORY/log. Chỉ đề xuất, parent FINAL.

## §0. Bối cảnh + boot + hằng số

- **Boot #314 9657dc45:** lan 304 relaunch 02:37:46Z (T9-304) — mẫu đầu main/live cùng 02:37:46Z balloon 4.705.748; trước đó không mẫu nào của boot này (boot sinh trong khoảng chết #313 [01:25:54Z, 02:35:51Z] theo phán parent, đầu mù không khoanh chặt được). Mẫu cuối main 04:20:53Z / live 04:21:48Z; maxgap 61 s cả hai, 0 khe >120 s trong đời quan sát. Mọi daemon dừng cụm 04:20:53–04:21:52Z, lan-guard-304 0 RELAUNCH — guard chết cùng máy. 0 mẫu mang boot hiện tại ac2d010b trong snapshot — lan chưa relaunch tính tới snapshot (relaunch thuộc T9-305).
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W304 = [02:35:51Z, 05:35:51Z) 15/12. Khung tail pin: last+40 bảo thủ; deathHI = 05:35:51Z − last (đuôi mù tối đa). C2 = gap/(maxrise/60×đuôi) cần ≥1×; C3 burst cần = gap/đuôi cần > 9.200; C4 bound = bal cuối + 9.200×đuôi cần < CEIL. maxrise đời quan sát = 284.296 kB/min cả hai sampler.

## §1. Replay #314 FULL (đề xuất)

- **Gen72** (log `round304-t56/replay-watch-304-gen72.log`): START 02:37:48Z pid 5668, init dpkg **544**/gst_sys **32**/cache 58/lists 37 (replay đang chạy dở khi watcher spawn, khớp §14.2(g)-304 POSTBOOT PASS quan sát); dpkg leo 544 → 621 → 720 → 1.149 → 1.256 → 1.366 → 1.475 trong 02:37:48–02:40:49Z rồi 125 dòng poll bỏ ghi trong cửa DECODE; **REPLAY_DONE 03:13:28Z** (dpkg 1.569/gst_sys 269/cache 180/lists 37, postboot poll0 exit=0); **113/120 poll FULL**, tổng 148 dòng bỏ ghi (125 DECODE + 8 + 7 + 8 W1), poll cuối 04:21:31Z vẫn 1.569/269 — FULL đã latch bằng REPLAY_DONE từ 03:13:28Z, đuôi mù sau 04:21:31Z không đổi verdict.
- **Kết luận đề xuất: Replay #314 = FULL. FULL tích lũy đề xuất: 42 → 43; chuỗi đề xuất: 2 → 3** (#313 FULL chuỗi 1 → 2 theo §14.2(f)-304; #314 FULL chuỗi 2 → 3).

## §2. Pin #314 KĐDK-đứt-quan-sát (sát CEIL)

> Khung: C1 mẫu cuối; C2/C3/C4 như §0. KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung kể cả đuôi mù tối đa; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

- **104 mẫu main / 105 mẫu live, 0 CEIL cả hai**, ge6M 5/6, maxbal = mẫu cuối **6.207.820 (96,34%) main / 6.297.804 (97,73%) live** — balloon cao nhất đời quan sát nằm ngay ở mẫu cuối và **đang leo đều ở load thấp**: live 5.796.472 → 5.884.768 → 6.005.592 → 6.110.400 → 6.207.820 → 6.297.804 (+88k đến +121k kB/phút, load1 0,32–1,21), avail live tụt 887.676 → 481.168. Đây là mẫu cuối sát CEIL nhất trong các boot gần đây (so #313: 84,80%).
- **Mẫu cuối gap CEIL 236.004 main / 146.020 live:** khung last+40 main C2 1,245× ĐẠT, C3 5.900 TRƯỢT, C4 102,05% TRƯỢT; live C2 0,770× TRƯỢT, C3 3.650 TRƯỢT, C4 103,44% TRƯỢT — **ngay khung bảo thủ nhất đã trượt**, khác #313 (last+40 đạt cả ba). Khung deathHI (đuôi 4.498/4.443 s) C2 0,011×/0,007×, C3 52/33 kB/s, C4 738,53%/732,07% — trượt cả ba. Ở tốc độ leo quan sát ~90–120k kB/phút, balloon chạm CEIL sau ~1,5 phút (live) đến ~2,5 phút (main) nếu máy còn chạy; ngược lại nếu máy chết ngay ~04:21:52Z (mọi daemon dừng cụm 59 s) thì balloon chết ở 97,73%, chưa ghìm. Hai kịch bản đều khớp đĩa, không phân biệt được; không có mẫu CEIL nào để phán GHIM.
- **Kết luận đề xuất: pin #314 = KĐDK-đứt-quan-sát** (cùng dạng #313 nhưng sát CEIL hơn nhiều; không đủ dữ kiện phán KHÔNG GHIM vì đuôi mù dài + balloon đang leo thẳng về CEIL và đã trượt khung last+40, không chứng cứ GHIM vì 0 CEIL quan sát). Pin boot hiện tại ac2d010b thuộc T5-306 khi boot chết (cần lan T9-305 relaunch + giữ ghi).

## §3. E-247 — GIỮ 25 (VẪN MỞ)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#314: run dài nhất quan sát = 0** (0 CEIL/104–105 mẫu cả hai sampler; **nhưng đầu mù trước relaunch 02:37:46Z + đuôi mù 4.443 s đều chứa nổi run ≥10 về mặt thời gian**, và balloon mẫu cuối 97,73% đang leo — run ≥10 trong đuôi mù là kịch bản hoàn toàn khả thi, không loại trừ được).
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; không run nào chứng minh được để cộng. Caveat hai khoảng mù ghi rõ.

## §4. RAM-min 304 ĐẦY ĐỦ-trên-quan-sát + B2 #114 = 386

### §4a. RAM-min 304 = 375.580 main / 448.904 live (104/105)
- **Main min 375.580 kB @02:47:46Z** (bal 4.636.436, load1 2,92 — khớp snapshot LIVE của T9-304). **Live min 448.904 kB @02:47:46Z** (cùng bal/load). Min thật trong đuôi mù không biết được; avail mẫu cuối 477.088/481.168 vẫn trên min quan sát.
- Main n=104: maxavail 2.918.304 @03:48:52Z (46,39% GUARD); mean 1.440.440,4; ≥1MiB 75; <512k 2; <300k 0; CEIL 0; load1max 12,78; load1≥3: 33 mẫu. Live n=105: maxavail 2.704.800 @04:02:47Z (42,99% GUARD); mean 1.403.094,5; ≥1MiB 72; <512k 4; <300k 0; CEIL 0; load1max 12,78; load1≥3: 33 mẫu.
- **Khoảng mù trong W304:** đầu mù 115 s cả hai (02:35:51→02:37:46Z); không khe giữa (maxgap 61 s); **đuôi mù 4.498 s main / 4.443 s live** (04:20:53/04:21:48→05:35:51Z — máy dừng/chết ~04:21:52Z, không relaunch trên boot hiện tại trong cửa). Tổng mù 4.613 s main (**~42,71%**) / 4.558 s live (**~42,20%**).
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 304 = 448.904 kB; main 375.580 kB cũng trên kỷ lục live).

### §4b. B2 #114 ĐẦY ĐỦ-trên-quan-sát = 386 spike ghi được
- **n=386 trong W304** (toàn bộ boot #314; đầu 02:37:46Z load1 6,20, cuối 03:45:13Z load1 3,05, loadmax 14,63; theo giờ 02h: 117, 03h: 269) — 1 dòng GATE-SUPPRESSED mới trong W304 (03:53:58Z count=2, cửa W1 a2 — khớp §14.2(o)-304 suppressed +2), **tổng suppressed = 199**. Spike cuối 03:45:13Z; đuôi mù sau 04:21:52Z không quan sát được — số 386 là số ghi được trên quan sát. Lưu ý: sau 03:54Z không spike mới dù sampler load1≥3 còn mẫu — b2watch có thể đã dừng trước khi máy chết hoặc load không chạm ngưỡng ghi; T9-305 kiểm cơ chế (bài học F-299-T9-1), T5 chỉ ghi sự kiện.

## §5. Live #122 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 13.155 + birefnet 304 0 WOULD-FIRE

- 105 mẫu live trong W304, max avail **2.704.800 kB @04:02:47Z = 42,99% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252). Tổng live = **13.050 + 105 = 13.155**. Birefnet 304: 0 WOULD-FIRE (n=105, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~42,20% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-305 — CLEAR ở mọi lần ghi của T5
- Gate-check mọi đường marker (repo-1 + hidden_files + /tmp + repo-1/hidden_files + round270–305-t4/p3 — DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `gate || exit 1` thật trong cùng lệnh ghi: kit snapshot 05:39:18Z CLEAR; analyzer 05:39:22Z CLEAR; xcheck 05:40:38Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. T5 không spawn process nền/redirect stdout nào (tự khai § đầu). Nếu DECODE-305 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer foreground (`round305-t5/t5-305-analyze.py` + `.out`, kế thừa analyzer T5-304 đổi boot/cửa/neo): parse snapshot thô, pin C1–C4 + runs #314/boot hiện tại cả hai sampler, RAM/B2/live/birefnet/E-247/replay gen72. C2 tính đúng định nghĩa gap/(maxrise/60×đuôi). 2. Xcheck awk/grep tay 05:40:38Z: main/live n=104/105, min 375.580/448.904, REPLAY_DONE 1, dòng dpkg 1.569 = 114 (113 poll + 1 DONE), B2 W304 = 386 — khớp analyzer từng số.
- Kiểm tay: 13.050 + 105 = 13.155 ✓; (115 + 4.498)/10.800 = 42,71% ✓; (115 + 4.443)/10.800 = 42,20% ✓; 117 + 269 = 386 ✓; suppressed 197 + 2 = 199 ✓; gap CEIL live 6.443.824 − 6.297.804 = 146.020 ✓.

### §6c. Đính chính / ghi nhận
1. **Balloon mẫu cuối sát CEIL nhất gần đây (97,73% live) và khung last+40 đã trượt** — khác #313 (84,80%, last+40 đạt cả ba): pin #314 KĐDK với biên GHIM mỏng hơn nhiều; chỉ cần máy sống thêm ~1,5 phút sau mẫu cuối live là chạm CEIL. Vẫn không phán GHIM vì 0 CEIL quan sát.
2. **Mọi daemon dừng cụm 59 s (04:20:53–04:21:52Z)**, lan-guard-304 0 RELAUNCH — cùng mẫu chết đột ngột như #313; đuôi W304 mù 4.443–4.498 s. Guard vẫn không cứu được đuôi cửa (đợt thứ tám liên tiếp guard 0 RELAUNCH khi máy chết).
3. **B2 spike cuối 03:45:13Z**, trước giờ chết ~36 phút, trong khi sampler còn ghi load1≥3 sau đó — ghi nhận cho T9-305 kiểm b2watch còn sống tới lúc máy chết hay đã dừng sớm; suppressed +2 khớp parent §14.2(o)-304.
4. **Gen72 init dpkg 544/gst_sys 32** (replay chạy dở trước watcher) nhưng REPLAY_DONE thật 03:13:28Z sau cửa DECODE — FULL không đổi; 148 dòng poll bỏ ghi DECODE/W1 là hành vi gate đúng.
5. **Snapshot đóng băng lúc 05:39:18Z** — cửa W304 đóng 05:35:51Z, snapshot sau khi cửa đóng nên W304 trọn trên quan sát; boot hiện tại ac2d010b (`uptime -s` 05:27:46Z) kiểm trực tiếp, parent phán reboot/số thứ tự.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-306 / T9-305
- **Pin #314 = KĐDK-đứt-quan-sát đề xuất (104/105 mẫu, 0 CEIL, maxbal = mẫu cuối 96,34%/97,73% đang leo, giờ chết chỉ khoanh [04:21:52Z, 05:35:51Z], khung last+40 đã trượt C4 cả hai + C2 live, deathHI trượt cả ba). Replay #314 = FULL đề xuất (gen72 REPLAY_DONE 03:13:28Z, 113/120 poll FULL, skip 148); FULL tích lũy đề xuất 42 → 43, chuỗi đề xuất 2 → 3. E-247 GIỮ 25** (run quan sát dài nhất = 0; caveat đầu mù + đuôi mù 4.443 s mở; VẪN MỞ). **RAM-min 304 ĐẦY ĐỦ-trên-quan-sát 375.580/448.904 (104/105) — KHÔNG KỶ LỤC**, mù ~42,7%/42,2% cửa. **B2 #114 = 386 spike ghi được, suppressed +2 tổng 199.** **Live #122 KHÔNG ĐẠT, tổng 13.155.** **Birefnet 304 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin boot hiện tại ac2d010b: thuộc T5-306 khi boot chết (cần lan T9-305 relaunch + giữ ghi; snapshot 05:39:18Z chưa có mẫu nào). Parent phán số thứ tự/reboot boot hiện tại + giờ chết #314 trong khoảng T5 khoanh.
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-305 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 07:35Z
- [x] Kit `round305-t5/`: analyzer .py/.out, xcheck, snapshot sampler-main/live, b2, replay gen72, marker-304, marker-old, lan-guard304 (05:39:18Z, gate CLEAR mọi đường marker).
- [x] LIMITS → `docs/PHASE9_ROUND305_T5_LIMITS.md` + bản sao `hidden_files/round305-t5/T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND305_T5_LIMITS.md.done` + bản sao hidden `T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round305-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
