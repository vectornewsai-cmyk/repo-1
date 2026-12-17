# PHASE9_ROUND292_T5_LIMITS.md — T5-292 (pin #290 KĐDK-chưa-CEIL + pin #291 KĐDK/KHÔNG QUAN SÁT + Replay #290/#291 FAIL + RAM-min 291 215.056/289.896 + E-247 GIỮ 25)

> **T5-292 — pin #290 (0fb50db0) = KĐDK-chưa-CEIL FINAL đề xuất (86/86 mẫu cả hai sampler tới cách giờ chết 10/14 s, 0 CEIL, nhưng maxbal 98,65% main / 99,91% live, mẫu cuối 96,54% CEIL; khung death thật C2/C3/C4 đều đạt, nhưng khung bảo thủ last+40/death+40 thì C3/C4 KHÔNG đạt cả hai sampler và C2 live death+40 = 0,955× < 1 — không đủ chuẩn KHÔNG GHIM "đạt mọi khung" như #288, cũng không chứng minh được GHIM) + pin #291 (1e4a2f3f) = KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát (0 mẫu cả hai sampler suốt đời 5.468 s — lan không relaunch sau reboot cuối đợt 291) + Replay #290 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (gen 55: 106 poll thật, mọi poll dpkg 2/gst_sys 0, STALL-OBSERVED 09:14:01Z frozen 2.301 s, 0 poll FULL, không REPLAY_DONE) + Replay #291 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (0 watcher, 0 poll suốt đời boot) — FULL tích lũy đề xuất GIỮ 34, chuỗi đề xuất GIỮ 0 (FAIL rồi FAIL) + RAM-min 291 ĐẦY ĐỦ-trên-quan-sát = 215.056 main / 289.896 live (86/86; mù ~52,7% cửa, toàn bộ đời #291 mù) + B2 #101 = 277 + live #109 KHÔNG ĐẠT (tổng 11.929) + birefnet 291 0 WOULD-FIRE, FIRE GIỮ 2 + E-247 GIỮ 25 (0 CEIL #290 quan sát tới sát giờ chết, đầu mù 132 s không chứa nổi run ≥10 mẫu; caveat #291 mù toàn bộ).**
> Đợt mở 11:35:51Z 13/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. **Boot hiện tại 33648f3b** (btime 11:33:42Z, boot_id `33648f3b-0c5e-43fe-9449-fb08ae65fc72` — kiểm trực tiếp 11:36:43Z; khả năng #292, #291 chết 129 s trước đợt mở, parent phán). 0 mẫu boot=33648f3b trong cả hai sampler tại snapshot 11:37:15Z.
> Neo aggregate 291 §14.2 (f): Replay #288 FULL/#289 FAIL, FULL tích lũy 34, chuỗi 0; pin #288 KHÔNG GHIM FINAL, pin #289 KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát; E-247 GIỮ 25; RAM-min 290 342.336/346.584 (95/95); B2 #100 283; live #108 KHÔNG ĐẠT tổng 11.843; birefnet FIRE GIỮ 2; suppressed tổng 179. (q) giao T5-292: pin/Replay #290/#291 + RAM-min 291.
> **Gate:** kit snapshot 11:37:15Z, analyzer ghi+chạy 11:37:38Z, xcheck 11:38:00Z, LIMITS này, .done, paths đều qua gate-check mọi đường marker (`/tmp`, hidden_files, repo-1, `round*-t4/` — cả W1-ACTIVE lẫn DECODE-MEASURING) với `|| exit 1` trong cùng lệnh ghi. KHÔNG PUSH.

## §0. Bối cảnh + boot + hằng số

- **Boot #290** (btime 08:35:06Z, `0fb50db0-77ee-47e0-ba54-75d1565067ac`): CHẾT 10:02:34Z (reboot #110, §14.2-291 (b)), sống 5.248 s. **Boot #291** (btime 10:02:34Z, `1e4a2f3f-d3f8-4544-9763-8e33d4060ecc`): CHẾT 11:33:42Z (btime boot hiện tại; khả năng reboot #111, parent phán), sống 5.468 s. **Boot hiện tại 33648f3b**: btime 11:33:42Z, 129 s trước đợt mở; 0 mẫu tại snapshot.
- **Lan/watcher KHÔNG relaunch trên #291:** mẫu sampler cuối 10:02:24Z main / 10:02:20Z live (boot #290, cách giờ chết 10/14 s), replay gen 55 poll cuối 10:02:51Z (lệch đồng hồ +17 s so với btime kế), B2 spike cuối 09:34:17Z. Không file replay-watch nào mới sau gen 55; 0 mẫu/poll boot=1e4a2f3f ở mọi log. Bệnh relaunch lặp đợt thứ tư liên tiếp (288, 289, 290, nay 291): mù toàn bộ một đời boot lần thứ hai liên tiếp (#289 rồi #291), xen kẽ #290 có lan nhưng replay stall.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W291 = [08:35:51Z, 11:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay #290 FAIL + #291 FAIL/KHÔNG FULL FINAL-trên-quan-sát

- **#290 — FAIL/KHÔNG FULL FINAL-trên-quan-sát.** Gen 55 (spawn 08:37:37Z pid 6872 + 08:37:52Z pid 7901, log `round291-t56/replay-watch-291-gen55.log`): **106 poll thật** (dòng thứ 107 chứa " poll " là W1-SKIP-SUMMARY 09:14:01Z, bỏ qua 112 dòng poll trong cửa DECODE/W1), **mọi poll dpkg_lines=2/gst_sys=0** đóng băng từ 08:35:40Z, **STALL-OBSERVED 09:14:01Z** (boot_age 2.335 s, frozen 2.301 s, monitor-only không repair), 0 poll đạt chuẩn FULL 1.569/269, không REPLAY_DONE, không postboot poll0 exit=0. Poll cuối 10:02:51Z vẫn dpkg 2 — replay không hoàn tất trong suốt đời boot trên quan sát, khớp §14.2-291 (g) POSTBOOT #290 STALL-OBSERVED. Đây là FAIL có bằng chứng stall trực tiếp, nặng hơn FAIL-trên-quan-sát thuần.
- **#291 — FAIL/KHÔNG FULL FINAL-trên-quan-sát.** Không watcher gen kế nào spawn trên #291 (tìm file replay-watch mới sau 10:00Z: chỉ gen 55 của #290), **0 poll** suốt đời boot 10:02:34–11:33:42Z. Không bằng chứng FULL trên quan sát (chuẩn 1.569/269 + poll0 exit=0); cùng lớp #289 FAIL 0 poll tuyệt đối ngay đợt trước.
- **Đếm FULL đề xuất (parent quyết): tích lũy GIỮ 34 (#290 FAIL +0, #291 FAIL +0); chuỗi GIỮ 0** (đã về 0 ở #289, hai FAIL tiếp theo không đổi).
- **Boot hiện tại 33648f3b (khả năng #292): 0 poll replay, 0 mẫu sampler tại snapshot 11:37:15Z** — T5-293 phán khi boot chết (cần lan 292 relaunch + watcher gen kế của T56-292).

## §2. Pin #290 KĐDK-chưa-CEIL FINAL đề xuất + pin #291 KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (ratio <1 = ĐẠT, tức burst cần > 9.200); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

- **#290: 86 mẫu/sampler** (08:37:18–10:02:24Z main / –10:02:20Z live, mẫu cuối cách giờ chết 10/14 s), **0 CEIL cả hai**, maxbal main 6.357.032 (**98,65% CEIL**) @09:59:23Z / live 6.437.760 (**99,91% CEIL**, cách CEIL chỉ 6.064 kB) @10:00:20Z, ge6M 7/7, maxgap 61 s, maxrise 251.136 main / 259.752 live kB/min, minavail 215.056 main / 289.896 live. **Mẫu cuối bal 6.220.584 (96,54% CEIL, gap 223.240)** cả hai sampler, đang leo lại (+102.104 kB trong phút cuối từ 6.118.480).
  - Khung **death thật** (đuôi 10 s main / 14 s live): C2 ratio 5,334×/3,683× ĐẠT; C3 burst cần 22.324/15.946 kB/s > 9.200 ĐẠT; C4 bound 97,96%/98,53% < CEIL ĐẠT. Theo khung thật, balloon không thể chạm CEIL trước giờ chết.
  - Khung **last+40** (đuôi 40 s): C2 1,333×/1,289× ĐẠT; C3 burst cần 5.581 kB/s < 9.200 **KHÔNG ĐẠT**; C4 bound 102,25% **KHÔNG ĐẠT**. Khung **death+40** (đuôi 50/54 s): C2 main 1,067× ĐẠT nhưng live **0,955× KHÔNG ĐẠT**; C3 4.465/4.134 kB/s KHÔNG ĐẠT; C4 103,67%/104,25% KHÔNG ĐẠT.
  - **Kết luận đề xuất: pin #290 = KĐDK-chưa-CEIL FINAL** (parent quyết). Lý do không KHÔNG GHIM: chuẩn đứng là C2/C3/C4 đạt **mọi khung** kể cả death+40 (tiền lệ #275/#288); ở đây 2/3 khung bảo thủ gãy cả hai sampler, maxbal live 99,91% kề CEIL, mẫu cuối 96,54% đang leo — khác hẳn #288 (max 94,33%, cuối 91,99%, đạt mọi khung). Lý do không GHIM: 0 CEIL trên 86/86 mẫu, mẫu cuối cách CEIL 223.240 kB, khung death thật đạt cả ba thước. Luận điểm ngược ghi rõ cho parent: nếu chỉ tính khung death thật thì đây là KHÔNG GHIM; T5 giữ chuẩn mọi-khung như các đợt trước nên đề xuất KĐDK-chưa-CEIL (cùng họ pin #277/#278/#279 KĐDK-chưa-CEIL, nhưng #290 quan sát tới sát giờ chết chứ không đuôi mù dài).
- **#291: 0 mẫu cả hai sampler** suốt đời 5.468 s (lan không relaunch, §0). Không chứng minh được KHÔNG GHIM, cũng không chứng minh được GHIM. **Kết luận: pin #291 = KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát** (mù toàn bộ đời boot — như #289 ngay đợt trước).
- Pin boot hiện tại 33648f3b: 0 mẫu tại snapshot; T5-293 phán khi boot chết.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#290: 0 CEIL** trên quan sát 08:37:18–10:02:24Z tới cách giờ chết 10 s; đầu mù btime→mẫu đầu = 132 s (tối đa ~3 mẫu kỳ vọng) và đuôi mù 10/14 s đều không chứa nổi run ≥10 mẫu — không run nào bị giấu trên #290. **#291: 0 mẫu** — toàn bộ 5.468 s (~91 mẫu kỳ vọng) hoàn toàn có thể chứa run CEIL ≥10.
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được, caveat chính nay là #291 mù toàn bộ (thay caveat #289 đợt trước).

## §4. RAM-min 291 ĐẦY ĐỦ-trên-quan-sát + B2 #101 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 291 = 215.056 main / 289.896 live (86/86)
- **Main min 215.056 kB @09:05:20Z** (boot #290, bal 4.727.636 = 73,37% CEIL, load1 0,91). **Live min 289.896 kB @09:10:19Z** (boot #290, bal 5.080.132 = 78,84% CEIL, load1 1,97). Min thật trong khoảng mù (toàn bộ #291) không biết được.
- Main n=86 (toàn bộ #290): maxavail 2.373.652 @09:13:20Z (37,73% GUARD); mean 1.189.164,4; ≥1MiB 47; <512k 7; <300k 1; CEIL 0; load1max 8,58. Live n=86: maxavail 2.461.228 @09:13:19Z (39,12% GUARD); mean 1.182.665,5; ≥1MiB 46; <512k 8; <300k 1; CEIL 0; load1max 8,98.
- **Khoảng mù trong W291:** đầu mù 87 s (08:35:51→08:37:18Z, relaunch lan); không gap nội bộ >120 s (maxgap 61 s); **đuôi mù 5.607 s main / 5.611 s live** (10:02:24/10:02:20→11:35:51Z, gồm toàn bộ đời #291 5.468 s + 129 s đầu boot hiện tại, trừ lệch đồng hồ). Tổng mù ~5.694 s main (**~52,7%**) / ~5.698 s live (**~52,8%**) — nặng hơn 290 (~47,7%) và 289 (~34,4%); số "đầy đủ" là đầy đủ trên mẫu quan sát được, hơn nửa cửa mù.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 291 = 289.896 kB, cách kỷ lục 132.936 kB).

### §4b. B2 #101 ĐẦY ĐỦ-trên-quan-sát = 277 spike (spike cuối 09:34:17Z)
- **n=277** trong W291 (đầu 08:37:18Z load1 4,96; cuối 09:34:17Z load1 3,05; theo giờ 08: 105, 09: 172; toàn bộ boot #290; load1max 9,09). GATE-SUPPRESSED: 0 dòng mới trong W291 (dòng cuối vẫn là 03:49:55Z count=27 của cửa 289), **tổng suppressed GIỮ 179** (cận dưới).
- **Đuôi mù B2:** spike cuối 09:34:17Z, cửa đóng 11:35:51Z — ~121 phút cuối cửa không spike ghi (watcher im từ 09:34Z dù boot #290 sống tới 10:02Z và load1 sampler có lúc 8,58; không relaunch trên #291); 277 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #109 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 11.929 + birefnet 291 0 WOULD-FIRE

- 86 mẫu live trong W291, max avail **2.461.228 kB @09:13:19Z = 39,12% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#109). Tổng live = **11.843 + 86 = 11.929**. Birefnet 291: 0 WOULD-FIRE (n=86, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~52,8% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-292 — CLEAR ở mọi lần ghi của T5
- Gate-check mọi đường marker (`/tmp/W1-ACTIVE`, `/tmp/DECODE-MEASURING`, hidden_files gốc, repo-1 gốc, `round*-t4/` cả hai marker) với `|| exit 1` thật trong cùng lệnh ghi: kit snapshot 11:37:15Z CLEAR; analyzer ghi+chạy 11:37:38Z CLEAR; xcheck 11:38:00Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. Nếu DECODE-292 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round292-t5/t5-292-analyze.py` (exit 0, output `t5-292-analyze.out`): parse snapshot thô, pin C1–C4 + runs #290/#291 cả hai sampler, RAM/B2/live/birefnet/E-247/replay gen55. 2. Xcheck `t5-292-xcheck.txt` (awk/grep tay): main/live #290 n=86/86, #291 n=0/0, minavail 215.056/289.896, maxbal 6.357.032/6.437.760, CEIL 0, B2 277 (hai cách grep), gen55 107 dòng chứa " poll " (106 poll thật + 1 W1-SKIP-SUMMARY), dpkg 1.569 = 0 — khớp analyzer từng số.
- Kiểm tay: 105+172 = 277 ✓; 11.843 + 86 = 11.929 ✓; (87+5.607)/10.800 = 52,72% ✓; 289.896 − 156.960 = 132.936 ✓; #290 sống 10:02:34 − 08:35:06 = 5.248 s ✓; #291 sống 11:33:42 − 10:02:34 = 5.468 s ✓; 6.443.824 − 6.437.760 = 6.064 ✓.

### §6c. Đính chính / ghi nhận
1. **Lan/watcher không relaunch trên #291 — mù toàn bộ một đời boot (5.468 s), bệnh relaunch đợt thứ tư liên tiếp.** Hệ quả: pin #291 KĐDK/KHÔNG QUAN SÁT, Replay #291 FAIL 0 poll, E-247 caveat #291, RAM/B2/live 291 là cận trên ~47% cửa quan sát được. T9-292 relaunch lan trên boot sống + giữ tới cuối đời boot + watcher gen kế là việc then chốt; cơ chế autotrigger hiện tại rõ ràng không tự phục hồi sau reboot cuối đợt.
2. **Replay #290 stall thật, không phải mù:** dpkg đóng băng 2 dòng từ 08:35:40Z suốt đời boot, STALL-OBSERVED 09:14:01Z, monitor-only không repair — gốc của yên 0 attempt + O8 gate thay-thế đợt 291 (§14.2-291 (p)(8)). Hai boot liên tiếp không FULL vì hai cơ chế khác nhau: #290 stall có watcher, #291 không watcher.
3. **Balloon #290 kề CEIL nhưng không chạm:** maxbal live 99,91% (cách CEIL 6.064 kB), mẫu cuối 96,54% đang leo — pin KĐDK-chưa-CEIL đề xuất vì khung bảo thủ gãy, dù khung death thật đạt. Đối nghịch #288 KHÔNG GHIM sạch (max 94,33%).
4. **B2 watcher im từ 09:34:17Z, ~28 phút trước reboot 10:02:34Z** — đuôi B2 mù bắt đầu trước khi boot chết, không chỉ do reboot (như đợt 290).
5. **Snapshot đóng băng lúc 11:37:15Z** — log dùng chung chưa có mẫu boot hiện tại; mọi số tính trên snapshot kit, cửa W291 đóng 11:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-293 / T9-292
- **Pin #290 = KĐDK-chưa-CEIL FINAL đề xuất (0 CEIL, maxbal 98,65%/99,91%, mẫu cuối 96,54%; khung death đạt, khung bảo thủ gãy). Pin #291 = KĐDK/KHÔNG QUAN SÁT FINAL-trên-quan-sát (0 mẫu toàn bộ đời). Replay #290 = FAIL (stall dpkg 2, 106 poll, 0 FULL); Replay #291 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (0 watcher, 0 poll); FULL tích lũy đề xuất GIỮ 34, chuỗi đề xuất GIỮ 0 (parent quyết). E-247 GIỮ 25** (caveat #291 mù toàn bộ; VẪN MỞ). **RAM-min 291 ĐẦY ĐỦ-trên-quan-sát 215.056/289.896 (86/86) — KHÔNG KỶ LỤC**, mù ~52,7% cửa. **B2 #101 ĐẦY ĐỦ-trên-quan-sát 277** (suppressed tổng GIỮ 179). **Live #109 KHÔNG ĐẠT, tổng 11.929.** **Birefnet 291 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 33648f3b (khả năng #292): T5-293 phán khi boot chết (cần lan 292 relaunch trên boot sống + ghi tới cuối đời boot + watcher gen kế của T56-292). Boot hiện tại 33648f3b (11:33:42Z), reboot 129 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#111?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-292 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 13:35Z
- [x] Kit `round292-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay gen55 (11:37:15Z, gate CLEAR mọi đường marker).
- [x] LIMITS → `docs/PHASE9_ROUND292_T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND292_T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round292-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
