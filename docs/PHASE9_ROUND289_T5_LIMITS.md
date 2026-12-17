# PHASE9_ROUND289_T5_LIMITS.md — T5-289 (pin #285 KĐDK-có-CEIL FINAL + Replay #285 FAIL + RAM-min 288 302.640/277.480 + E-247 GIỮ 25)

> **T5-289 — pin #285 (2111f9e5) = KĐDK-có-CEIL FINAL (108/108 mẫu cả hai sampler, 12 CEIL cả hai: run 8 @01:06–01:13Z + run 4 @01:22–01:25Z, maxbal 100,00% CEIL, mẫu cuối đúng CEIL cách chết 4.180/4.184 s — không chứng minh được GHIM lúc chết, hiển nhiên không KHÔNG GHIM; tiền lệ pin #282/#276) + Replay #285 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (148 poll, dừng dpkg 1.750/gst_sys 120, REPLAY_DONE 00:40:04Z nhưng postboot poll0 exit=1, watcher dừng 01:25:42Z, mù 4.150 s tới giờ chết) — FULL tích lũy đề xuất GIỮ 32, chuỗi đề xuất GIỮ 0 + RAM-min 288 ĐẦY ĐỦ-trên-quan-sát = 302.640 main / 277.480 live (108/108; mù ~40,5% cửa W288) + B2 #98 ĐẦY ĐỦ-trên-quan-sát = 281 + live #106 ĐẦY ĐỦ-trên-quan-sát KHÔNG ĐẠT (tổng 11.627) + birefnet 288 0 WOULD-FIRE + E-247 GIỮ 25 (không run CEIL ≥10 liên tục trên quan sát: dài nhất 8; caveat đuôi mù 4.180 s).**
> Đợt mở 02:35:51Z 13/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. **Boot hiện tại 7af61380** (btime 02:34:52Z, boot_id `7af61380-9d95-448a-a6ae-2663c1148d9c` — kiểm trực tiếp 02:36:32Z/02:37:14Z; khả năng #286/reboot #105, #285 chết, parent phán). 0 mẫu boot=7af61380 trong cả hai sampler tại snapshot 02:37:14Z.
> Neo aggregate 288 §14.2 (f): Replay #283 FULL / #284 FAIL, FULL tích lũy 32, chuỗi 0; pin #283 KHÔNG GHIM FINAL, pin #284 KHÔNG QUAN SÁT FINAL; E-247 GIỮ 25; RAM-min 287 381.212/342.672 (53/53); B2 #97 268; live #105 KHÔNG ĐẠT tổng 11.519; birefnet FIRE GIỮ 2; suppressed tổng 152. (q) giao T5-289: pin/Replay #285 + RAM-min 288.
> **Gate:** kit snapshot 02:37:14Z, analyzer ghi+chạy 02:37:28Z, xcheck 02:37:34Z, LIMITS này, .done, paths đều qua gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong cùng lệnh ghi. KHÔNG PUSH.

## §0. Bối cảnh + boot + hằng số

- **Boot #285** (btime 23:34:27Z 12/12, `2111f9e5-5dac-460f-86ab-2495887b8207`): CHẾT 02:34:52Z 13/12 (btime boot hiện tại, khả năng reboot #105, parent phán), sống 10.825 s. **Boot hiện tại 7af61380**: btime 02:34:52Z, 59 s trước đợt mở; 0 mẫu tại snapshot.
- **Lan 288 dừng giữa đời #285 và KHÔNG relaunch:** mẫu cuối main 01:25:12Z / live 01:25:08Z (4.180/4.184 s trước giờ chết); replay watcher dừng 01:25:42Z; B2 spike cuối 00:34:08Z. Khác đợt 287 (lan chết đúng reboot): đợt này lan/watcher dừng ~69 phút trước khi boot chết, không ai relaunch trong phần còn lại của đợt 288.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W288 = [23:35:51Z, 02:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; death+40.

## §1. Replay #285 FAIL/KHÔNG FULL FINAL-trên-quan-sát

- **#285 — FAIL/KHÔNG FULL FINAL-trên-quan-sát.** Gen 51 (pid 7305, spawn 23:38:35Z, log `round288-t56/replay-watch-288.log`): 148 poll (66 dòng poll bị nuốt trong cửa W1 theo W1-SKIP-SUMMARY 00:15:18Z), dpkg leo 2→709→…→1.750, gst_sys 0→33→107→120 rồi đóng băng ở **1.750/120 (93 poll)**. Dòng `REPLAY_DONE 00:40:04Z dpkg_lines=1750 gst_sys=120` là nhãn của watcher cho trạng thái dở dang, **postboot poll0 exit=1** ("REPLAY_DONE nhung postboot FAIL — KHONG ghi co") — không phải FULL (chuẩn 1.569/269; thiếu `gstreamer1.0-plugins-bad` theo §14.2-288 (g)). Watcher dừng 01:25:42Z giữa đời #285 — **mù 4.150 s tới giờ chết 02:34:52Z**, không watcher nào chạy trong khoảng mù nên không cơ chế repair được quan sát; khớp §14.2-288 (g) #285 CHƯA PASS, nay boot đã chết nên phán FINAL-trên-quan-sát (cùng lớp #276/#277/#281/#282/#284).
- **Đếm FULL đề xuất (parent quyết): tích lũy GIỮ 32 (#285 FAIL +0); chuỗi GIỮ 0.**
- **Boot hiện tại 7af61380 (khả năng #286): 0 poll replay, 0 mẫu sampler tại snapshot 02:37:14Z** — T5-290 phán khi boot chết (cần lan 289 relaunch + watcher gen 52 của T56-289).

## §2. Pin #285 KĐDK-có-CEIL FINAL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (ratio <1 = ĐẠT); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK/KHÔNG QUAN SÁT = còn lại.

- **#285: 108 mẫu/sampler** (23:38:06Z–01:25:12Z main / –01:25:08Z live), **12 CEIL cả hai** (run 8 @01:06:11–01:13:11Z main / 01:06:08–01:13:08Z live, cách nhau 8 mẫu dưới CEIL nhưng ≥6.058.548, run 4 @01:22:12–01:25:12Z / 01:22:08–01:25:08Z), **30 mẫu ≥6M**, maxbal 6.443.824 (**100,00% CEIL**) cả hai, maxgap 61 s, maxrise 265.140 kB/min cả hai, minavail 302.640 main / 277.480 live. Mẫu cuối bal đúng CEIL (gap 0) cách chết 4.180 s main / 4.184 s live.
- C2/C3/C4 không áp được theo hướng KHÔNG GHIM (gap cuối = 0, balloon đang ở CEIL khi quan sát dừng); đồng thời đuôi mù 4.180 s quá dài để chứng minh còn ghìm lúc chết. **Kết luận: pin #285 = KĐDK-có-CEIL FINAL** (cả hai sampler; tiền lệ trực tiếp pin #282: 8 CEIL, mẫu cuối đúng CEIL cách chết 4.247 s).
- Pin boot hiện tại 7af61380: 0 mẫu tại snapshot; T5-290 phán khi boot chết.

## §3. E-247 — GIỮ 25 (VẪN MỞ, cận dưới trên quan sát)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#285: 12 CEIL nhưng run liên tục dài nhất 8** (8 + 4, cách nhau 8 mẫu dưới CEIL) — không đạt chuẩn ≥10 liên tục trên quan sát; nếu parent áp gộp chặt khác (12 CEIL trong 20 phút) thì đây là điểm parent cân, T5 đề xuất không gộp qua 8 mẫu dưới CEIL.
- **Caveat:** đuôi mù 4.180 s cuối đời #285 hoàn toàn có thể chứa một run CEIL ≥10 mẫu. **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; 25 là cận dưới trên phạm vi quan sát được.

## §4. RAM-min 288 ĐẦY ĐỦ-trên-quan-sát + B2 #98 ĐẦY ĐỦ-trên-quan-sát

### §4a. RAM-min 288 = 302.640 main / 277.480 live (108/108, toàn bộ #285)
- **Main min 302.640 kB @01:23:12Z** (bal đúng CEIL, load1 0,37). **Live min 277.480 kB @01:23:08Z** (bal đúng CEIL, load1 0,40). Min thật trong khoảng mù không biết được.
- Main n=108: maxavail 2.466.432 @23:44:06Z (39,20% GUARD); mean 1.150.441,4; ≥1MiB 54; <512k 21; <300k 0; CEIL 12; load1max 12,17; maxgap 61 s. Live n=108: maxavail 2.466.512 @23:44:06Z (39,20% GUARD); mean 1.124.159,6; ≥1MiB 52; <512k 21; <300k 1; CEIL 12; load1max 11,66; maxgap 61 s.
- **Khoảng mù trong W288:** đầu mù 135 s (23:35:51Z→23:38:06Z, relaunch lan); **đuôi mù 4.239 s main/4.243 s live** (01:25:12Z/01:25:08Z → 02:35:51Z, gồm 4.180 s cuối đời #285 + 59 s đầu boot hiện tại). Tổng mù ~4.374 s/10.800 s (**~40,5%** cả hai) — nhẹ hơn 287 (~71,1%), ngang 286 (~41,1%); số "đầy đủ" là đầy đủ trên mẫu quan sát được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 288 = 277.480 kB, cách kỷ lục 120.520 kB).

### §4b. B2 #98 ĐẦY ĐỦ-trên-quan-sát = 281 spike (spike cuối 00:34:08Z)
- **n=281** trong W288 (đầu 23:38:06Z load1 4,26; cuối 00:34:08Z load1 3,14; theo giờ 23: 89, 00: 192; load1max 12,17; toàn bộ nhãn #285). GATE-SUPPRESSED: dòng cuối trong snapshot vẫn là 13:01:31Z 12/12 count=8 (đã tính trong tổng 152 của §14.2-288 (o)), 0 dòng mới, **tổng suppressed GIỮ 152** (cận dưới).
- **Đuôi mù B2:** spike cuối 00:34:08Z, cửa đóng 02:35:51Z — ~2 h 02 m cuối cửa không spike ghi (watcher dừng cùng lan ~01:25Z hoặc sớm hơn); 281 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #106 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 11.627 + birefnet 288 0 WOULD-FIRE

- 108 mẫu live trong W288, max avail **2.466.512 kB @23:44:06Z = 39,20% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#106). Tổng live = **11.519 + 108 = 11.627**. Birefnet 288: 0 WOULD-FIRE (n=108, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~40,5% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-289 — CLEAR ở mọi lần ghi của T5
- Gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong cùng lệnh ghi: kit snapshot 02:37:14Z CLEAR; analyzer ghi+chạy 02:37:28Z CLEAR; xcheck 02:37:34Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. Không lần ghi nào của T5-289 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-289 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer `round289-t5/t5-289-analyze.py` (exit 0, output `t5-289-analyze.out`): parse snapshot thô, pin C1–C4 + runs #285 cả hai sampler, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-289-xcheck.txt` (awk/grep tay): main/live n=108/108 min 302.640/277.480, CEIL lọc theo boot 12/12, B2 281 (89+192), replay #285 148 poll/93 poll 1.750 — khớp analyzer từng số.
- Kiểm tay: 89+192 = 281 ✓; 11.519 + 108 = 11.627 ✓; (135+4.239)/10.800 = 40,50% ✓; 277.480 − 156.960 = 120.520 ✓; #285 sống 02:34:52 − 23:34:27 = 10.825 s ✓; mù Replay #285 02:34:52 − 01:25:42 = 4.150 s ✓; đuôi pin 02:34:52 − 01:25:12 = 4.180 s ✓.

### §6c. Đính chính / ghi nhận
1. **Lan/watcher dừng giữa đời #285 (~01:25Z) và không relaunch suốt ~69 phút còn lại của đợt 288** — hệ quả: pin #285 KĐDK-có-CEIL thay vì phán được GHIM/KHÔNG GHIM, E-247 caveat đuôi mù, RAM/B2/live 288 là cận trên ~59,5% cửa quan sát được. Cơ chế giữ/relaunch lan vẫn là nợ đo lường lớn nhất; T9-289 relaunch lan trên boot sống là việc then chốt.
2. **Nhãn REPLAY_DONE của watcher trên #285 gây hiểu nhầm:** dpkg 1.750/gst 120 + postboot exit=1 là FAIL dở dang, không phải FULL — phán theo chuẩn 1.569/269 + poll0, không theo nhãn (lần thứ hai liên tiếp sau #284).
3. **Balloon chạm CEIL thật trên #285** (12 mẫu, hai run 8+4, avail xuống 277.480 kB live) — khác #283 (0 CEIL, maxbal 83,75%); áp lực RAM đợt 288 cao hơn hẳn đợt 287 trên phần quan sát được.
4. **Snapshot đóng băng lúc 02:37:14Z** — log dùng chung chưa có mẫu boot hiện tại; mọi số tính trên snapshot kit, cửa W288 đóng 02:35:51Z.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-290 / T9-289
- **Pin #285 = KĐDK-có-CEIL FINAL (12 CEIL, mẫu cuối đúng CEIL cách chết 4.180 s). Replay #285 = FAIL/KHÔNG FULL FINAL-trên-quan-sát (1.750/120, mù 4.150 s); FULL tích lũy đề xuất GIỮ 32, chuỗi đề xuất GIỮ 0 (parent quyết). E-247 GIỮ 25** (run CEIL dài nhất 8 < 10; caveat đuôi mù 4.180 s; VẪN MỞ). **RAM-min 288 ĐẦY ĐỦ-trên-quan-sát 302.640/277.480 (108/108) — KHÔNG KỶ LỤC**, mù ~40,5% cửa. **B2 #98 ĐẦY ĐỦ-trên-quan-sát 281** (suppressed tổng GIỮ 152). **Live #106 KHÔNG ĐẠT, tổng 11.627.** **Birefnet 288 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay boot hiện tại 7af61380 (khả năng #286): T5-290 phán khi boot chết (cần lan 289 relaunch trên boot sống + ghi tới cuối đời boot + watcher gen 52 của T56-289). POSTBOOT #285 FINAL/STALL + boot mới quan sát: T56-289. Boot hiện tại 7af61380 (02:34:52Z), reboot 59 s trước đợt mở — parent phán THẬT/KHÔNG + số thứ tự (#105?).
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-289 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 04:35Z
- [x] Kit `round289-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay288 (02:37:14Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND289_T5_LIMITS.md` (gate-check trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND289_T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round289-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
