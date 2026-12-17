# PHASE9_ROUND287_T5_LIMITS.md — T5-287 (pin #282 KĐDK FINAL-có-CEIL + Replay #282 FAIL/KHÔNG FULL FINAL-trên-quan-sát + RAM-min 286 266.672/202.508 + E-247 GIỮ 25)

> **T5-287 — pin #282 = KĐDK FINAL-có-CEIL (107/107 mẫu cả hai sampler, 8 CEIL runs 2/3/3, mẫu cuối đúng CEIL 19:24:20Z/19:24:15Z, đuôi mù 4.247/4.252 s tới giờ chết — không chứng minh được GHIM hay KHÔNG GHIM lúc chết; tiền lệ pin #276) + Replay #282 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (gen 48, 141/141 poll dpkg_lines=2/gst_sys=0, không REPLAY_DONE/poll0, watcher dừng 19:23:55Z, mù 4.272 s tới giờ chết) — FULL tích lũy đề xuất GIỮ 31, chuỗi đề xuất GIỮ 0 + RAM-min 286 ĐẦY ĐỦ-trên-quan-sát = 266.672 main / 202.508 live (107/107; mù ~41,1% cửa W286) + B2 #96 ĐẦY ĐỦ-trên-quan-sát = 342 + live #104 ĐẦY ĐỦ-trên-quan-sát KHÔNG ĐẠT (tổng 11.466) + birefnet 286 0 WOULD-FIRE + E-247 GIỮ 25 (run CEIL dài nhất 3 < 10 trên quan sát; caveat đuôi mù #282).**
> Đợt mở 20:35:51Z 12/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. **Boot hiện tại 63cc1f8f** (btime 20:35:07Z, boot_id `63cc1f8f-d52a-4889-b51f-37b4a5075ba1` — kiểm trực tiếp 20:36:35Z/20:37:15Z; khả năng #283/reboot #102, #282 chết, parent phán). 0 mẫu boot=63cc1f8f trong cả hai sampler tại snapshot 20:36:53Z.
> Neo aggregate 286 §14.2 (f): Replay #280 FULL FINAL, #281 FAIL, FULL tích lũy 30 → 31, chuỗi 2 → 3 → 0; pin #280 KHÔNG GHIM FINAL, pin #281 KHÔNG QUAN SÁT FINAL; E-247 GIỮ 25; RAM-min 285 654.852/656.812 (60/61); B2 #95 303; live #103 KHÔNG ĐẠT tổng 11.359; birefnet FIRE GIỮ 2; suppressed tổng 152. (q) giao T5-287: pin/Replay #282 + RAM-min 286.
> **Gate:** ghi kit snapshot 20:36:53Z, chạy analyzer, xcheck 20:37:10Z, LIMITS này, .done, paths đều qua gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong cùng lệnh ghi (riêng file analyzer .py ghi bằng file tool ngay sau lần gate CLEAR 20:36:53Z, marker vắng — ghi nhận ở §6a). KHÔNG PUSH.

## §0. Bối cảnh + boot + hằng số

- **Boot #282** (btime 17:33:51Z, `192c7eb0-a3a7-4c87-9c7a-da60deec0860`): CHẾT 20:35:07Z (btime boot hiện tại, khả năng reboot #102, parent phán), sống 10.876 s. **Boot hiện tại 63cc1f8f**: btime 20:35:07Z, 44 s trước đợt mở; 0 mẫu tại snapshot.
- **Lan 286 dừng giữa đời #282, không phải chết theo reboot:** mẫu cuối main 19:24:20Z / live 19:24:15Z, poll replay cuối 19:23:55Z — cả ba dừng trong vòng 25 s quanh 19:24Z, ~4.250 s trước giờ chết boot. Khác đợt 285 (lan chết đúng reboot): đợt này lan dừng giữa boot còn sống (lớp 277–284) và không relaunch trong phần còn lại của đợt 286.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W286 = [17:35:51Z, 20:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay #282 = FAIL/KHÔNG FULL — PHÁN FINAL-trên-quan-sát (chết 20:35:07Z)

- **Gen 48** (pid 6880, spawn 17:38:17Z trên #282, log `round286-t56/replay-watch-286.log`): init dpkg 2/cache 0/lists 3/gst_sys 0, dpkg đóng băng từ 17:35:42Z (md5 `f172a5b3`). **141/141 poll dpkg_lines=2/gst_sys=0** (17:38:17Z–19:23:55Z), 1 W1-SKIP-SUMMARY (70 dòng bị nuốt trong cửa W1/DECODE). Không REPLAY_DONE, không poll0, không dòng STALL-OBSERVED trong log (khác gen 47). Khớp aggregate 286 §14.2 (f)/(g): #282 CHƯA PASS/STALL quan sát — nay boot đã chết nên phán FINAL-trên-quan-sát.
- Watcher dừng 19:23:55Z giữa đời #282 — mù 4.272 s tới giờ chết 20:35:07Z, trong khoảng mù không watcher nào chạy nên không cơ chế repair; trạng thái package cuối đời #282 không được poll trực tiếp (POSTBOOT #282 của T56-287 là đối chiếu chéo có thể bác).
- **Kết luận: Replay #282 = FAIL/KHÔNG FULL FINAL-trên-quan-sát** (cùng lớp #276/#277/#281). Đếm FULL đề xuất (parent quyết): tích lũy **GIỮ 31** (#282 FAIL +0), chuỗi **GIỮ 0** (#281 FAIL đã đưa chuỗi về 0, #282 FAIL giữ 0).
- **Boot hiện tại 63cc1f8f (khả năng #283): 0 poll replay, 0 mẫu sampler tại snapshot 20:36:53Z** — T5-288 phán khi boot chết (cần lan 287 relaunch + watcher gen 49 của T56-287).

## §2. Pin #282 = KĐDK-có-CEIL — PHÁN FINAL (chết 20:35:07Z)

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (ratio <1 = ĐẠT); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK/KHÔNG QUAN SÁT = còn lại.

- 107 mẫu/sampler (17:38:13Z–19:24:20Z main / –19:24:15Z live), **8 CEIL cả hai sampler, runs 2/3/3** (19:07–19:08, 19:11–19:13, 19:22–19:24), maxbal 6.443.824 (**100,00% CEIL**) cả hai, ≥6M: 22/22, maxgap 61 s cả hai, maxrise 249.796 kB/min cả hai, minavail 266.672 main / 202.508 live. Mẫu cuối main 19:24:20Z bal 6.443.824 (100,00%, gap 0, avail 284.336, load1 0,38), cách chết **4.247 s**; live mẫu cuối 19:24:15Z cùng bal, cách chết **4.252 s**.
- C1: mẫu cuối đúng CEIL nhưng cách chết ~71 phút. C2/C3 không tính được (gap = 0); C4 bound mọi khung đều ≥ CEIL (bal cuối đã bằng CEIL). Không chứng minh được GHIM lúc chết (đuôi mù 4.247 s đủ dài để balloon rời CEIL) và hiển nhiên không KHÔNG GHIM được. **Kết luận: KĐDK FINAL-có-CEIL** (tiền lệ pin #276: 7 CEIL runs 2/1/3/1, mẫu cuối đúng CEIL, đuôi mù 3.557 s). Pin boot hiện tại 63cc1f8f: 0 mẫu tại snapshot; T5-288 phán khi boot chết.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#282: 8 CEIL nhưng run dài nhất 3 < 10** (2/3/3, cách nhau bởi mẫu dưới CEIL) — không ghìm trên quan sát.
- **Caveat:** đuôi mù 4.247 s cuối đời #282 (~71 mẫu không ghi) hoàn toàn có thể chứa một run CEIL ≥10 mẫu, nhất là khi mẫu cuối đang đúng CEIL; caveat đuôi mù #270/#272/#274/#276/#278/#279/#281 vẫn đứng. **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được.

## §4. RAM-min 286 ĐẦY ĐỦ-trên-quan-sát + B2 #96 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 286 = 266.672 main / 202.508 live (107/107, toàn bộ #282)
- **Main min 266.672 kB @19:23:20Z** (bal 6.443.824 = 100,00% CEIL, load1 0,25). **Live min 202.508 kB @18:02:14Z** (bal 4.775.460 = 74,11% CEIL, load1 4,29). Min thật trong khoảng mù không biết được.
- Main n=107: maxavail 2.301.144 @18:38:18Z (36,58% GUARD); mean 1.104.782,0; ≥1MiB 53; <512k 18; <300k 4; CEIL 8; load1max 10,82; maxgap 61 s. Live n=107: maxavail 2.278.016 @17:51:14Z (36,21% GUARD); mean 1.099.565,3; ≥1MiB 54; <512k 19; <300k 5; CEIL 8; load1max 10,82; maxgap 61 s.
- **Khoảng mù trong W286:** đầu mù 142 s main/live (17:35:51Z→17:38:13Z, relaunch lan); **đuôi mù 4.291 s main/4.296 s live** (19:24:20Z/19:24:15Z → 20:35:51Z). Tổng mù đầu+đuôi ~4.433 s/10.800 s (**~41,1%** cả hai) — nhẹ hơn 285 (~67,2%), cùng dải 277–284 (~34–43%); số "đầy đủ" là đầy đủ trên mẫu quan sát được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 286 = 202.508 kB, cách kỷ lục 45.548 kB — gần nhất trong các đợt gần đây nhưng chưa phá).

### §4b. B2 #96 ĐẦY ĐỦ-trên-quan-sát = 342 spike (spike cuối 18:44:28Z)
- **n=342** trong W286 (đầu 17:38:13Z load1 8,08 boot 192c7eb0; cuối 18:44:28Z load1 3,01 boot 192c7eb0; theo giờ 17: 130, 18: 212; load1max 11,50; sum=342; toàn bộ boot #282). Sau spike cuối, sampler main còn 40 mẫu với load1max 1,97 (< ngưỡng spike) tới 19:24:20Z — không spike nào bị bỏ sót trong phần lan còn sống. GATE-SUPPRESSED: dòng cuối trong snapshot vẫn là 13:01:31Z count=8 (đã tính trong tổng 152 của §14.2-286 (o)), 0 dòng mới, **tổng suppressed GIỮ 152** (cận dưới).
- **Đuôi mù B2:** lan dừng ~19:24Z, cửa đóng 20:35:51Z — khoảng sau 19:24Z chắc chắn không watcher; 342 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #104 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 11.466 + birefnet 286 0 WOULD-FIRE

- 107 mẫu live trong W286, max avail **2.278.016 kB @17:51:14Z = 36,21% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#104). Tổng live = **11.359 + 107 = 11.466**. Birefnet 286: 0 WOULD-FIRE (n=107, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~41,1% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-287 — CLEAR ở mọi lần ghi của T5
- Gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong cùng lệnh ghi: kit snapshot 20:36:53Z CLEAR; analyzer run CLEAR; xcheck 20:37:10Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. Riêng analyzer .py ghi bằng file tool ngay sau gate CLEAR 20:36:53Z (không có gate-check trong cùng thao tác ghi — marker vắng tại thời điểm đó theo kiểm trực tiếp 20:36:35Z/20:36:53Z; ghi nhận trung thực, các lần ghi còn lại đều gate trong cùng lệnh). Không lần ghi nào của T5-287 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-287 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round287-t5/t5-287-analyze.py` (exit 0, output `t5-287-analyze.out`): parse snapshot thô, pin C1–C4 + runs #282 cả hai sampler, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-287-xcheck.txt` (awk/grep tay): main/live n=107/107 min 266.672@19:23:20Z/202.508@18:02:14Z maxavail 2.301.144/2.278.016 CEIL 8/8 maxbal 6.443.824, B2 342 (130+212), replay #282 141 poll/141 dpkg=2, mẫu boot hiện tại 0/0 — khớp analyzer từng số.
- Kiểm tay: 130+212 = 342 ✓; 11.359 + 107 = 11.466 ✓; (142+4.291)/10.800 = 41,05% ✓; 202.508 − 156.960 = 45.548 ✓; #282 sống 20:35:07 − 17:33:51 = 10.876 s ✓; mù Replay #282 20:35:07 − 19:23:55 = 4.272 s ✓; đuôi pin main 20:35:07 − 19:24:20 = 4.247 s ✓.

### §6c. Đính chính / ghi nhận
1. **Lan dừng giữa boot còn sống ~19:24Z, cả ba log cùng dừng trong 25 s** (replay 19:23:55Z, live 19:24:15Z, main 19:24:20Z) — không relaunch trong ~71 phút cuối đời #282. Hệ quả: pin #282 chỉ KĐDK được dù mẫu cuối đúng CEIL, E-247 caveat đuôi mù, RAM/B2/live 286 là cận trên ~59% cửa quan sát được. Cơ chế giữ/relaunch lan vẫn là nợ đo lường lớn nhất.
2. **CEIL quay lại sau 2 boot không CEIL quan sát (#280 0 CEIL, #281 không mẫu):** 8 CEIL trên #282 nhưng run dài nhất 3 — chưa chạm chuẩn ghìm E-247 trên quan sát.
3. **Snapshot đóng băng lúc 20:36:53Z** — log dùng chung chưa có mẫu boot hiện tại; mọi số tính trên snapshot kit, cửa W286 đóng 20:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-288 / T9-287
- **Pin #282 = KĐDK FINAL-có-CEIL (8 CEIL runs 2/3/3, mẫu cuối đúng CEIL, đuôi mù 4.247/4.252 s). Replay #282 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (141/141 poll dpkg=2/gst=0, mù 4.272 s); FULL tích lũy đề xuất GIỮ 31, chuỗi đề xuất GIỮ 0 (parent quyết). E-247 GIỮ 25** (run CEIL dài nhất 3 < 10; caveat đuôi mù #282; VẪN MỞ). **RAM-min 286 ĐẦY ĐỦ-trên-quan-sát 266.672/202.508 (107/107) — KHÔNG KỶ LỤC**, mù ~41,1% cửa. **B2 #96 ĐẦY ĐỦ-trên-quan-sát 342** (suppressed tổng GIỮ 152). **Live #104 KHÔNG ĐẠT, tổng 11.466.** **Birefnet 286 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 63cc1f8f (khả năng #283): T5-288 phán khi boot chết (cần lan 287 relaunch trên boot sống + ghi tới cuối đời boot + watcher gen 49 của T56-287). POSTBOOT #282 FINAL/STALL + boot mới quan sát: T56-287. Boot hiện tại 63cc1f8f (20:35:07Z), reboot 44 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#102?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-287 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 22:35Z
- [x] Kit `round287-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay286 (20:36:53Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND287_T5_LIMITS.md` (gate-check trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND287_T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round287-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
