# PHASE9_ROUND298_T5_LIMITS.md — T5-298 (pin #302 KĐDK-đứt-quan-sát + pin #303 KĐDK/KHÔNG QUAN SÁT + Replay #302 FAIL/KHÔNG FULL + Replay #303 KHÔNG QUAN SÁT + RAM-min 297 159.612/171.336 + E-247 GIỮ 25)

> **T5-298 — pin #302 (428fff07) = KĐDK-đứt-quan-sát FINAL-trên-quan-sát đề xuất (92/92 mẫu 02:37:32–04:08:38Z, 0 CEIL, maxbal 5.785.448 = 89,78% CEIL, mẫu cuối 5.473.484 = 84,94% — nhưng lan dừng ghi ~04:08Z trong khi boot sống tới 07:31:52Z, đuôi mù 12.194 s nên khung death gãy cả ba, không phán được KHÔNG GHIM/GHIM) + pin #303 (ae1de9bb) = KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát đề xuất (0/0 mẫu suốt đời 3.796 s 07:31:52–08:35:08Z) + Replay #302 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (gen63: 116 poll ghi + 65 poll bỏ ghi trong cửa DECODE, dpkg 2→1.770 vượt chuẩn 1.569 nhưng gst_sys dừng 119 < 269, REPLAY_DONE 03:57:54Z nhưng postboot poll0 exit=1, 0 poll FULL) + Replay #303 = KHÔNG QUAN SÁT FINAL-trên-quan-sát (0 watcher, 0 poll suốt đời) — FULL tích lũy GIỮ 36, chuỗi GIỮ 0 + RAM-min 297 ĐẦY ĐỦ-trên-quan-sát = 159.612 main / 171.336 live (92/92; mù ~49,4% cửa, đuôi mù 5.233/5.238 s từ 04:08Z tới cuối cửa) + B2 #107 = 292 + live #115 KHÔNG ĐẠT (tổng 12.541) + birefnet 297 0 WOULD-FIRE, FIRE GIỮ 2 + E-247 GIỮ 25 (run CEIL dài nhất quan sát #302 = 0, #303 mù toàn bộ; caveat đuôi mù #302 12.194 s + #303 mù toàn bộ đều chứa nổi run ≥10).**
> Đợt mở 08:35:51Z 14/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. **Boot hiện tại a9b2b1fe** (btime 08:35:08Z, boot_id `a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883` — kiểm trực tiếp 08:36:47Z + 08:37:31Z; #303 ae1de9bb chết 08:35:08Z, 43 s trước đợt mở, parent phán số thứ tự/reboot THẬT-KHÔNG, khả năng #304/reboot #123). 0 mẫu sampler trên boot hiện tại tại snapshot 08:37:31Z (lan chết từ ~04:08Z, chưa relaunch — T9-298 sở hữu relaunch).
> Neo aggregate 297 §14.2(b)/(f)/(q): reboot #121/#122 THẬT, #302 = 428fff07 sống 17.816 s, #303 = ae1de9bb; Replay #299/#300 FAIL, #301 KHÔNG QUAN SÁT, FULL tích lũy 36, chuỗi GIỮ 0; pin #299 KHÔNG GHIM, #300 KĐDK-có-CEIL, #301 KĐDK/KHÔNG QUAN SÁT; E-247 GIỮ 25; RAM-min 296 324.640/329.184 (101/101); B2 #106 258; live #114 KHÔNG ĐẠT tổng 12.449; birefnet FIRE GIỮ 2; suppressed tổng 179. (q) giao T5-298: pin/Replay #302/#303 + RAM-min 297.
> **Gate:** kit snapshot 08:37:31Z, analyzer 08:37:49Z (lần chạy đầu lỗi regex B2/replay ở phần cuối sau khi đã in pin/RAM, sửa + chạy bổ sung 08:38:05Z trọn), xcheck 08:38:06Z (dòng awk B2 đầu sai 4.088 do biến t giữ qua dòng không-SPIKE, đã bổ sung dòng sửa 292 trong cùng file), LIMITS này, .done, paths đều qua gate-check mọi đường marker DECODE/W1 (find maxdepth 2 trên `/tmp`, repo-1 gốc + `hidden_files/`, hidden_files gốc — DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `|| exit 1` thật trong cùng lệnh ghi. **Tự khai process redirect stdout:** T5-298 không spawn process nền/redirect stdout nào; analyzer/xcheck chạy foreground trong lệnh gate. KHÔNG PUSH. Không viết §14.2/MEMORY/log.

## §0. Bối cảnh + boot + hằng số

- **Boot #302** (btime 02:34:56Z, `428fff07-6846-4a84-8cb0-b5ad27c3e683`): CHẾT 07:31:52Z (reboot #122, sau hạn cứng 297), sống **17.816 s**. Lan sampler/watcher gen63/marker-watch/b2watch relaunch 02:37:32Z nhưng **toàn bộ dừng ghi ~04:08Z** (mẫu main cuối 04:08:38Z, live 04:08:33Z, poll gen63 cuối 04:08:27Z, marker-watch-297 cuối 04:08:43Z CLEAR, b2 spike cuối 03:54:58Z) trong khi boot còn sống thêm 12.194 s — lan-guard-297 không ghi RELAUNCH nào sau dòng start 02:37:35Z (guard chết cùng lúc hoặc không bắt được; nguyên nhân CHƯA XÁC MINH). **Boot #303** (btime 07:31:52Z, `ae1de9bb-28a8-4c53-9a11-74a359003bb7`): CHẾT 08:35:08Z, sống **3.796 s**, 0 mẫu/0 poll suốt đời. **Boot hiện tại a9b2b1fe**: btime 08:35:08Z, 43 s trước đợt mở, 0 mẫu tại snapshot.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W297 = [02:35:51Z, 05:35:51Z) 14/12. Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay #302 FAIL/KHÔNG FULL + Replay #303 KHÔNG QUAN SÁT (đề xuất)

- **#302 gen63** (spawn 02:37:49Z pid 3556, log `round297-t56/replay-watch-297-gen63.log`): **116 poll ghi** (02:37:49–04:08:27Z), thêm **65 poll bỏ ghi** trong cửa DECODE (W1-SKIP-SUMMARY 03:13:28Z; nhãn W1 của watcher, cửa thực là DECODE 02:40–03:13Z), dpkg tiến thật 2 → **1.770** (vượt chuẩn FULL 1.569 từ ~03:51Z), gst_sys 0 → **119** rồi đóng băng (chuẩn 269), cache 180, lists 37; **REPLAY_DONE 03:57:54Z ở dpkg 1.770/gst_sys 119 nhưng postboot poll0 exit=1** ("REPLAY_DONE nhung postboot FAIL — KHONG ghi co"), trạng thái đóng băng 1.770/119 từ 03:57:24Z tới poll cuối 04:08:27Z, **0 poll FULL** 1.569/269. Đây là lần replay tiến xa nhất kể từ hai FULL #295/#296 (dpkg vượt chuẩn) nhưng gst_sys thiếu 150. **Kết luận đề xuất: Replay #302 = FAIL/KHÔNG FULL FINAL-trên-quan-sát.**
- **#303: 0 watcher, 0 poll suốt đời 3.796 s** (không log gen64 nào trên đĩa lúc snapshot; gen63 dừng ghi 04:08:27Z trên #302, không ai spawn gen kế trên #303; không bằng chứng dpkg nào khác trên đĩa cho boot này). Giống #301/#294: trạng thái FULL không được quan sát lẫn không bị bác trực tiếp. **Kết luận đề xuất: Replay #303 = KHÔNG QUAN SÁT FINAL-trên-quan-sát** (không tính FULL).
- **FULL tích lũy đề xuất: GIỮ 36, chuỗi GIỮ 0** (FAIL #302, KHÔNG QUAN SÁT #303; parent quyết FINAL). Năm boot liên tiếp #299–#303 không FULL (3 FAIL + 2 không quan sát, xen #300 FAIL).

## §2. Pin #302 KĐDK-đứt-quan-sát + pin #303 KĐDK/KHÔNG QUAN SÁT

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (ratio <1 = ĐẠT, tức burst cần > 9.200); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

- **#302: 92 mẫu/sampler** (02:37:32–04:08:38Z main / –04:08:33Z live), **0 CEIL cả hai**, maxbal 5.785.448 (89,78% CEIL), ge6M 0/0, maxgap 61 s, maxrise 274.896 kB/min, minavail 159.612 main / 171.336 live. Đầu mù btime→mẫu đầu = 156 s. Mẫu cuối bal 5.473.484 (84,94%), gap 970.340: khung last+40 C2 ratio 5,295×, C3 burst cần 24.258 kB/s, C4 bound 90,65% CEIL — ĐẠT cả ba **nhưng đuôi thật tới giờ chết là 12.194 s main / 12.199 s live** (lan dừng ghi 04:08Z, boot chết 07:31:52Z): khung death C2 ratio 0,017×, C3 burst cần 80 kB/s, C4 bound 1.825,91% CEIL — **gãy cả ba**; death+40 gãy cả ba. Sáu mẫu cuối main tăng đều 5.037.628 → 5.473.484 (balloon đang dâng lúc lan tắt). Không loại trừ được balloon chạm CEIL trong 12.194 s mù, cũng không chứng minh được GHIM. **Kết luận đề xuất: pin #302 = KĐDK-đứt-quan-sát FINAL-trên-quan-sát** (khác KHÔNG GHIM #299/#297: ở đó mẫu cuối cách chết 20 s; ở đây đuôi mù 3,39 giờ).
- **#303: 0 mẫu/sampler suốt đời 3.796 s** (07:31:52–08:35:08Z) — lan đã chết từ 04:08Z trên #302, không ai relaunch (dạng #301/#294). **Kết luận đề xuất: pin #303 = KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát.**
- Pin boot hiện tại a9b2b1fe: 0 mẫu tại snapshot 08:37:31Z; T5-299 phán khi boot chết (cần T9-298 relaunch lan trên boot sống).

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#302: run dài nhất quan sát = 0** (0 CEIL/92 mẫu) nhưng đuôi mù 12.194 s (~203 mẫu kỳ vọng) hoàn toàn chứa nổi run ≥10. **#303: mù toàn bộ đời 3.796 s** (~63 mẫu kỳ vọng) chứa nổi run CEIL ≥10.
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; caveat nay là đuôi mù #302 + #303 mù toàn bộ (thay caveat #301 đợt trước).

## §4. RAM-min 297 ĐẦY ĐỦ-trên-quan-sát + B2 #107 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 297 = 159.612 main / 171.336 live (92/92)
- **Main min 159.612 kB @04:02:38Z** (boot #302, bal 5.182.408, load1 0,98). **Live min 171.336 kB @04:02:33Z** (boot #302, bal 5.247.944, load1 0,89). Min thật trong đuôi mù sau 04:08:38Z không biết được.
- Main n=92: maxavail 2.799.636 @02:54:33Z (44,50% GUARD); mean 1.274.131,0; ≥1MiB 56; <512k 5; <300k 1; CEIL 0; load1max 13,18. Live n=92: maxavail 2.799.352 @02:54:32Z (44,49% GUARD); mean 1.270.957,7; ≥1MiB 52; <512k 6; <300k 1; CEIL 0; load1max 13,18.
- **Khoảng mù trong W297:** đầu mù 101 s (02:35:51→02:37:32Z); không gap nội bộ >120 s; **đuôi mù 5.233 s main / 5.238 s live** (04:08:38/04:08:33→05:35:51Z, lan dừng ghi giữa cửa dù boot sống). Tổng mù 5.334 s main (**~49,39%**) / 5.339 s live (**~49,44%**) — nặng hơn 296 (~44,0%), toàn bộ dồn ở đuôi vì lan dừng ghi ~04:08Z và lan-guard không relaunch được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 297 = 171.336 kB; main 159.612 kB sát kỷ lục nhưng kỷ lục tính trên live).

### §4b. B2 #107 ĐẦY ĐỦ-trên-quan-sát = 292 spike (spike cuối 03:54:58Z)
- **n=292** trong W297 (đầu 02:37:32Z load1 4,74; cuối 03:54:58Z load1 3,11; theo giờ 02: 84, 03: 208; toàn bộ boot #302; load1max 13,69). Sau 03:54:58Z không spike ghi (b2watch dừng cùng lan ~04:08Z, sau đó mù tới cuối cửa). GATE-SUPPRESSED: 0 dòng mới trong W297 (dòng cuối vẫn là 03:49:55Z 13/12 count=27 của cửa 289; 11 dòng, tổng awk = 179), **tổng suppressed GIỮ 179 trên quan sát** (cận dưới; đuôi mù sau ~04:08Z không quan sát được).

## §5. Live #115 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 12.541 + birefnet 297 0 WOULD-FIRE

- 92 mẫu live trong W297, max avail **2.799.352 kB @02:54:32Z = 44,49% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252). Tổng live = **12.449 + 92 = 12.541**. Birefnet 297: 0 WOULD-FIRE (n=92, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~49,44% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-298 — CLEAR ở mọi lần ghi của T5
- Gate-check mọi đường marker (find maxdepth 2 trên `/tmp`, repo-1, hidden_files gốc — DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `|| exit 1` thật trong cùng lệnh ghi: kit snapshot 08:37:31Z CLEAR; analyzer 08:37:49Z CLEAR (lỗi regex phần B2/replay ở cuối, 0 ghi ngoài kit; phần pin/RAM đã in trọn), chạy bổ sung 08:38:05Z CLEAR; xcheck 08:38:06Z CLEAR (dòng awk B2 đầu sai, đã bổ sung dòng sửa); LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. T5 không spawn process nền/redirect stdout nào (tự khai § đầu). Nếu DECODE-298 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer foreground (output `round298-t5/t5-298-analyze.out`; lần đầu lỗi regex cuối file, đã sửa + chạy bổ sung trọn): parse snapshot thô, pin C1–C4 + runs #302/#303 cả hai sampler, RAM/B2/live/birefnet/E-247/replay gen63. 2. Xcheck `t5-298-xcheck.txt` (grep/awk/sed tay): main #302 n=92, #303 n=0; live 92; minmain 159.612, minlive 171.336; B2 W297 = 292 (dòng awk sửa); gen63 116 poll, poll cuối 1.770/119 — khớp analyzer từng số.
- Kiểm tay: 84 + 208 = 292 ✓; 12.449 + 92 = 12.541 ✓; (101 + 5.233)/10.800 = 49,39% ✓; #302 sống 07:31:52 − 02:34:56 = 17.816 s ✓; #303 sống 08:35:08 − 07:31:52 = 3.796 s ✓; đuôi #302 07:31:52 − 04:08:38 = 12.194 s ✓.

### §6c. Đính chính / ghi nhận
1. **Lan dừng ghi giữa đời boot sống, lần nữa:** toàn bộ lan (sampler main/live, gen63, marker-watch, b2watch) dừng ~04:08Z trên #302 dù boot sống tới 07:31:52Z và lan-guard-297 được dựng để chống đúng lỗ này — guard không ghi RELAUNCH nào. Hệ quả: pin #302 KĐDK (đuôi mù 12.194 s), #303 mù toàn bộ, W297 mù ~49,4%. Sở hữu relaunch/guard thuộc T9-298/T56-298.
2. **Replay #302 tiến xa nhất từ #296** (dpkg 1.770 vượt chuẩn 1.569) nhưng gst_sys dừng 119/269, postboot exit=1 — vẫn FAIL/KHÔNG FULL. FULL tích lũy đề xuất GIỮ 36, chuỗi GIỮ 0.
3. **RAM-min main 159.612 kB sát kỷ lục live 156.960** nhưng live 171.336 nên KHÔNG KỶ LỤC theo thước live; đuôi mù có thể chứa min thấp hơn không quan sát được.
4. **Snapshot đóng băng lúc 08:37:31Z** — 0 mẫu boot mới a9b2b1fe (lan chưa relaunch); mọi số W297 tính trên snapshot kit, cửa đóng 05:35:51Z. Boot hiện tại a9b2b1fe btime 08:35:08Z — parent phán reboot/số thứ tự (khả năng #123, boot khả năng #304).

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-299 / T9-298
- **Pin #302 = KĐDK-đứt-quan-sát FINAL-trên-quan-sát đề xuất (92/92 mẫu, 0 CEIL, maxbal 89,78%, mẫu cuối 84,94% cách chết 12.194 s). Pin #303 = KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát đề xuất (0/0 mẫu, đời 3.796 s). Replay #302 = FAIL/KHÔNG FULL (gen63 116 poll + 65 bỏ ghi, 1.770/119, postboot exit=1), Replay #303 = KHÔNG QUAN SÁT (0 watcher/poll); FULL tích lũy đề xuất GIỮ 36, chuỗi GIỮ 0 (parent quyết). E-247 GIỮ 25** (run quan sát dài nhất #302 = 0; caveat đuôi mù #302 + #303 mù toàn bộ; VẪN MỞ). **RAM-min 297 ĐẦY ĐỦ-trên-quan-sát 159.612/171.336 (92/92) — KHÔNG KỶ LỤC**, mù ~49,4% cửa. **B2 #107 ĐẦY ĐỦ-trên-quan-sát 292** (suppressed tổng GIỮ 179 trên quan sát). **Live #115 KHÔNG ĐẠT, tổng 12.541.** **Birefnet 297 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại a9b2b1fe: T5-299 phán khi boot chết (cần T9-298 relaunch lan + watcher gen kế của T56-298; tại snapshot 08:37:31Z chưa có mẫu/poll nào trên boot mới).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-298 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 10:35Z
- [x] Kit `round298-t5/`: analyzer .out, xcheck .txt, snapshot sampler-main/live, b2, replay gen63, marker (08:37:31Z, gate CLEAR mọi đường marker).
- [x] LIMITS → `docs/PHASE9_ROUND298_T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND298_T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round298-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
