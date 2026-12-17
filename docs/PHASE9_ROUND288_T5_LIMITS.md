# PHASE9_ROUND288_T5_LIMITS.md — T5-288 (pin #283 KHÔNG GHIM FINAL + pin #284 KHÔNG QUAN SÁT FINAL + Replay #283 FULL / #284 FAIL + RAM-min 287 381.212/342.672 + E-247 GIỮ 25)

> **T5-288 — pin #283 = KHÔNG GHIM FINAL (53/53 mẫu cả hai sampler, 0 CEIL, maxbal 83,75% CEIL, mẫu cuối bal 65,43% CEIL cách chết 11/14 s, C2/C3/C4 ĐẠT mọi khung) + pin #284 = KHÔNG QUAN SÁT FINAL (0/0 mẫu, lan chết theo reboot #103, không relaunch suốt đời #284 7.502 s) + Replay #283 = FULL FINAL (REPLAY_DONE 21:16:44Z dpkg 1.569/gst 269, poll0 exit=0, 27 poll full) / Replay #284 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (dừng ở dpkg 419/gst 2, postboot exit=1, watcher dừng 22:19:53Z, mù 4.474 s tới giờ chết) — FULL tích lũy đề xuất 31 → 32 (#283) → GIỮ 32 (#284), chuỗi đề xuất 0 → 1 → 0 + RAM-min 287 ĐẦY ĐỦ-trên-quan-sát = 381.212 main / 342.672 live (53/53; mù ~71,1% cửa W287) + B2 #97 ĐẦY ĐỦ-trên-quan-sát = 268 + live #105 ĐẦY ĐỦ-trên-quan-sát KHÔNG ĐẠT (tổng 11.519) + birefnet 287 0 WOULD-FIRE + E-247 GIỮ 25 (0 CEIL trên #283; caveat toàn bộ đời #284 không quan sát).**
> Đợt mở 23:35:51Z 12/12/2026; FREEZE 01:35Z 13/12; hạn cứng 02:35Z. **Boot hiện tại 2111f9e5** (btime 23:34:27Z, boot_id `2111f9e5-5dac-460f-86ab-2495887b8207` — kiểm trực tiếp 23:37:02Z/23:37:44Z; khả năng #104/reboot #104, #284 chết, parent phán). 0 mẫu boot=2111f9e5 trong cả hai sampler tại snapshot 23:37:48Z.
> Neo aggregate 287 §14.2 (f): Replay #282 FAIL, FULL tích lũy GIỮ 31, chuỗi GIỮ 0; pin #282 KĐDK-có-CEIL FINAL; E-247 GIỮ 25; RAM-min 286 266.672/202.508 (107/107); B2 #96 342; live #104 KHÔNG ĐẠT tổng 11.466; birefnet FIRE GIỮ 2; suppressed tổng 152. (q) giao T5-288: pin/Replay #283/#284 + RAM-min 287.
> **Gate:** kit snapshot 23:37:48Z, analyzer ghi+chạy 23:38:02Z, xcheck 23:38:19Z, LIMITS này, .done, paths đều qua gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong cùng lệnh ghi. KHÔNG PUSH.

## §0. Bối cảnh + boot + hằng số

- **Boot #283** (btime 20:35:07Z, `63cc1f8f-d52a-4889-b51f-37b4a5075ba1`): CHẾT 21:29:25Z (reboot #103 THẬT theo §14.2-287 (b)), sống 3.258 s. **Boot #284** (btime 21:29:25Z, `2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938`): CHẾT 23:34:27Z (btime boot hiện tại, khả năng reboot #104, parent phán), sống 7.502 s. **Boot hiện tại 2111f9e5**: btime 23:34:27Z, 84 s trước đợt mở; 0 mẫu tại snapshot.
- **Lan 287 chết theo reboot #103 và KHÔNG relaunch trên #284:** mẫu cuối main 21:29:14Z / live 21:29:11Z (11/14 s trước giờ chết #283); 0 mẫu boot=2e3fa8ba cả hai sampler — toàn bộ đời #284 (7.502 s, ~125 mẫu kỳ vọng) không quan sát. Khác đợt 286 (lan dừng giữa boot): đợt này lan chết đúng reboot nhưng không ai relaunch trong phần còn lại của đợt 287 (~2 h 06 m cửa). Watcher replay gen 50 thì có spawn trên #284 (T56) nhưng dừng 22:19:53Z giữa đời boot.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W287 = [20:35:51Z, 23:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay #283 FULL FINAL + #284 FAIL/KHÔNG FULL FINAL-trên-quan-sát

- **#283 — FULL FINAL.** Gen 49 (pid 5076, spawn 20:37:32Z, log `round287-t56/replay-watch-287.log`): 35 poll (8 poll dpkg=2/gst=0 đầu, 114 dòng poll bị nuốt trong cửa DECODE/W1 theo W1-SKIP-SUMMARY, rồi 27 poll dpkg=1.569/gst=269). **REPLAY_DONE 21:16:44Z dpkg 1.569/gst 269/cache 180/lists 71, postboot poll0 exit=0** — khớp aggregate 287 §14.2 (g) POSTBOOT #283 PASS FINAL. Hai poll cuối mang timestamp 21:29:27Z/21:29:58Z (sau giờ chết 21:29:25Z, nhãn boot cũ — ghi đệm sau reboot; không ảnh hưởng verdict vì FULL đã chốt 21:16:44Z).
- **#284 — FAIL/KHÔNG FULL FINAL-trên-quan-sát.** Gen 50 (pid 1964, spawn 21:30:36Z): 99 poll, dpkg leo 2→37→112→134→204→248→388→419 rồi đóng băng ở **419/gst 2 (78 poll)**; dòng `REPLAY_DONE 21:41:44Z dpkg=419/gst=2` là nhãn của watcher cho trạng thái dở dang, **postboot poll0 exit=1** ("REPLAY_DONE nhung postboot FAIL — KHONG ghi co") — không phải FULL (chuẩn 1.569/269). Watcher dừng 22:19:53Z giữa đời #284 — **mù 4.474 s tới giờ chết 23:34:27Z**, không watcher nào chạy trong khoảng mù nên không cơ chế repair được quan sát; khớp aggregate 287 §14.2 (g) #284 CHƯA PASS/dở dang, nay boot đã chết nên phán FINAL-trên-quan-sát (cùng lớp #276/#277/#281/#282).
- **Đếm FULL đề xuất (parent quyết): tích lũy 31 → 32 (#283 FULL +1) → GIỮ 32 (#284 FAIL +0); chuỗi 0 → 1 (#283) → 0 (#284 FAIL).**
- **Boot hiện tại 2111f9e5 (khả năng #104): 0 poll replay, 0 mẫu sampler tại snapshot 23:37:48Z** — T5-289 phán khi boot chết (cần lan 288 relaunch + watcher gen 51 của T56-288).

## §2. Pin #283 KHÔNG GHIM FINAL + pin #284 KHÔNG QUAN SÁT FINAL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (ratio <1 = ĐẠT); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK/KHÔNG QUAN SÁT = còn lại.

- **#283: 53 mẫu/sampler** (20:37:10Z–21:29:14Z main / –21:29:11Z live), **0 CEIL cả hai, 0 mẫu ≥6M**, maxbal 5.396.492 (**83,75% CEIL**) cả hai, maxgap 61 s, maxrise 278.140 kB/min cả hai, minavail 381.212 main / 342.672 live. Mẫu cuối bal 4.216.024 (65,43% CEIL, gap 2.227.800) cách chết 11 s main / 14 s live.
- C2: repin 480,6 s, ratio death 43,7×/34,3×, last+40 12,0×, death+40 9,4×/8,9× — mọi khung ≥1×. C3 ratio 0,045–0,223× <1 mọi khung. C4 bound 67,0–73,1% CEIL < CEIL mọi khung. **Kết luận: pin #283 = KHÔNG GHIM FINAL** (cả hai sampler, mọi khung; balloon cách CEIL >2,2M kB lúc chết, không đường nào chạm CEIL trong đuôi).
- **#284: 0/0 mẫu — pin = KHÔNG QUAN SÁT FINAL** (tiền lệ pin #281). Không dữ kiện nào về balloon suốt đời #284.
- Pin boot hiện tại 2111f9e5: 0 mẫu tại snapshot; T5-289 phán khi boot chết.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#283: 0 CEIL** — không ghìm trên quan sát. **#284: 0 mẫu** — không quan sát được gì.
- **Caveat:** toàn bộ đời #284 (7.502 s, ~125 mẫu không ghi) hoàn toàn có thể chứa một run CEIL ≥10 mẫu; caveat đuôi mù các đợt trước nay nâng thành caveat toàn-boot. **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được.

## §4. RAM-min 287 ĐẦY ĐỦ-trên-quan-sát + B2 #97 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 287 = 381.212 main / 342.672 live (53/53, toàn bộ #283)
- **Main min 381.212 kB @21:29:14Z** (mẫu cuối, bal 4.216.024 = 65,43% CEIL, load1 8,81). **Live min 342.672 kB @20:45:11Z** (bal 4.220.880 = 65,50% CEIL, load1 0,36). Min thật trong khoảng mù không biết được.
- Main n=53: maxavail 2.669.328 @20:44:11Z (42,43% GUARD); mean 1.374.834,7; ≥1MiB 37; <512k 2; <300k 0; CEIL 0; load1max 10,15; maxgap 61 s. Live n=53: maxavail 2.686.104 @20:44:11Z (42,69% GUARD); mean 1.338.479,7; ≥1MiB 36; <512k 3; <300k 0; CEIL 0; load1max 10,15; maxgap 61 s.
- **Khoảng mù trong W287:** đầu mù 79 s (20:35:51Z→20:37:10Z, relaunch lan); **đuôi mù 7.597 s main/7.600 s live** (21:29:14Z/21:29:11Z → 23:35:51Z, gồm toàn bộ đời #284 + 84 s đầu boot hiện tại). Tổng mù ~7.676 s/10.800 s (**~71,1%** cả hai) — nặng hơn 286 (~41,1%), gần mức 285 (~67,2%); số "đầy đủ" là đầy đủ trên mẫu quan sát được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 287 = 342.672 kB, cách kỷ lục 185.712 kB).

### §4b. B2 #97 ĐẦY ĐỦ-trên-quan-sát = 268 spike (spike cuối 21:30:00Z)
- **n=268** trong W287 (đầu 20:37:10Z load1 4,72; cuối 21:30:00Z load1 8,89 nhãn boot=63cc1f8f — timestamp 35 s sau giờ chết #283, ghi đệm sau reboot, tính theo timestamp trong cửa; theo giờ 20: 134, 21: 134; load1max 10,89; toàn bộ nhãn #283). GATE-SUPPRESSED: dòng cuối trong snapshot vẫn là 13:01:31Z count=8 (đã tính trong tổng 152 của §14.2-287 (o)), 0 dòng mới, **tổng suppressed GIỮ 152** (cận dưới).
- **Đuôi mù B2:** lan chết 21:29:25Z, cửa đóng 23:35:51Z — ~2 h 06 m cuối cửa chắc chắn không watcher; 268 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #105 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 11.519 + birefnet 287 0 WOULD-FIRE

- 53 mẫu live trong W287, max avail **2.686.104 kB @20:44:11Z = 42,69% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#105). Tổng live = **11.466 + 53 = 11.519**. Birefnet 287: 0 WOULD-FIRE (n=53, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~71,1% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-288 — CLEAR ở mọi lần ghi của T5
- Gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong cùng lệnh ghi: kit snapshot 23:37:48Z CLEAR; analyzer ghi+chạy 23:38:02Z CLEAR; xcheck 23:38:19Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. Không lần ghi nào của T5-288 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-288 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round288-t5/t5-288-analyze.py` (exit 0, output `t5-288-analyze.out`): parse snapshot thô, pin C1–C4 + runs #283/#284 cả hai sampler, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-288-xcheck.txt` (awk/grep tay): main/live n=53/53 min 381.212/342.672 maxbal 5.396.492, mẫu #284/#104-khả-năng 0/0, B2 268 (134+134), replay #283 35 poll/27 full, #284 99 poll/78 poll 419 — khớp analyzer từng số.
- Kiểm tay: 134+134 = 268 ✓; 11.466 + 53 = 11.519 ✓; (79+7.597)/10.800 = 71,07% ✓; 342.672 − 156.960 = 185.712 ✓; #283 sống 21:29:25 − 20:35:07 = 3.258 s ✓; #284 sống 23:34:27 − 21:29:25 = 7.502 s ✓; mù Replay #284 23:34:27 − 22:19:53 = 4.474 s ✓.

### §6c. Đính chính / ghi nhận
1. **Lan không relaunch sau reboot #103 suốt ~2 h 06 m còn lại của đợt 287** — hệ quả: pin #284 KHÔNG QUAN SÁT, E-247 caveat toàn-boot, RAM/B2/live 287 là cận trên ~29% cửa quan sát được (mù 71,1%, nặng nhất từ 285). Cơ chế giữ/relaunch lan vẫn là nợ đo lường lớn nhất; T9-288 relaunch lan trên boot sống là việc then chốt.
2. **Nhãn REPLAY_DONE của watcher trên #284 gây hiểu nhầm:** dpkg 419/gst 2 + postboot exit=1 là FAIL dở dang, không phải FULL — phán theo chuẩn 1.569/269 + poll0, không theo nhãn.
3. **Ghi đệm sau reboot:** 2 poll replay #283 (21:29:27Z/21:29:58Z) + spike B2 cuối (21:30:00Z) mang timestamp sau giờ chết #283 với nhãn boot cũ — tính theo timestamp trong cửa, ghi nhận rõ, không đổi verdict nào.
4. **Snapshot đóng băng lúc 23:37:48Z** — log dùng chung chưa có mẫu boot hiện tại; mọi số tính trên snapshot kit, cửa W287 đóng 23:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-289 / T9-288
- **Pin #283 = KHÔNG GHIM FINAL (0 CEIL, maxbal 83,75%, C2/C3/C4 ĐẠT mọi khung). Pin #284 = KHÔNG QUAN SÁT FINAL (0/0 mẫu). Replay #283 = FULL FINAL; Replay #284 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (419/2, mù 4.474 s); FULL tích lũy đề xuất 31 → 32 → GIỮ 32, chuỗi đề xuất 0 → 1 → 0 (parent quyết). E-247 GIỮ 25** (0 CEIL #283; caveat toàn bộ đời #284; VẪN MỞ). **RAM-min 287 ĐẦY ĐỦ-trên-quan-sát 381.212/342.672 (53/53) — KHÔNG KỶ LỤC**, mù ~71,1% cửa. **B2 #97 ĐẦY ĐỦ-trên-quan-sát 268** (suppressed tổng GIỮ 152). **Live #105 KHÔNG ĐẠT, tổng 11.519.** **Birefnet 287 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 2111f9e5 (khả năng #104): T5-289 phán khi boot chết (cần lan 288 relaunch trên boot sống + ghi tới cuối đời boot + watcher gen 51 của T56-288). POSTBOOT #284 FINAL/STALL + boot mới quan sát: T56-288. Boot hiện tại 2111f9e5 (23:34:27Z), reboot 84 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#104?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-288 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 01:35Z
- [x] Kit `round288-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay287 (23:37:48Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND288_T5_LIMITS.md` (gate-check trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND288_T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round288-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
