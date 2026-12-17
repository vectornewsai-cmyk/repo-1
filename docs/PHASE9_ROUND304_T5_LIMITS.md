# PHASE9_ROUND304_T5_LIMITS.md — T5-304 (pin #313 KĐDK-đứt-quan-sát + Replay #313 FULL + RAM-min 303 291.888/310.856 + B2 #113 = 366 + E-247 GIỮ 25)

> **T5-304 — pin #313 (b1fccf62) = KĐDK-đứt-quan-sát đề xuất (89/89 mẫu 23:37:20Z–01:25:43Z main / –01:25:37Z live; 0 CEIL, maxbal = mẫu cuối 5.464.348 = 84,80% CEIL main / 5.435.404 = 84,35% live, balloon đang leo ~88–116k kB/phút ở 6 mẫu cuối, avail đang tụt; giờ chết KHÔNG xác định được trong [01:25:54Z, 02:35:51Z] — mọi daemon dừng ghi trong 01:25:34–01:25:54Z, đuôi mù tới 4.208/4.214 s; khung last+40 C2/C3/C4 ĐẠT cả hai sampler nhưng khung deathHI (đuôi 4.208 s) TRƯỢT cả ba — không chứng minh được KHÔNG GHIM, cũng không có CEIL nào để phán GHIM) + Replay #313 = FULL đề xuất (gen71 spawn 23:38:05Z init dpkg 488/gst_sys 32, poll FULL đầu 23:40:35Z dpkg 1.569/gst_sys 269, REPLAY_DONE 23:41:06Z, 105/110 poll FULL, 62 poll bỏ ghi W1/DECODE) — FULL tích lũy đề xuất 41 → 42, chuỗi đề xuất 1 → 2 (neo §14.2(f)-303: tích lũy 41, chuỗi 1 sau #312 FULL) + RAM-min 303 ĐẦY ĐỦ-trên-quan-sát = 291.888 main / 310.856 live (89/89; mù ~51,6% cửa: đầu 89 s + khe EDQUOT 1.275 s + đuôi 4.208/4.214 s) + B2 #113 = 366 spike ghi được, suppressed +0 tổng GIỮ 197 + live #121 KHÔNG ĐẠT (tổng 13.050) + birefnet 303 0 WOULD-FIRE, FIRE GIỮ 2 + E-247 GIỮ 25 (run CEIL dài nhất quan sát #313 = 0; caveat đầu mù 505 s + khe EDQUOT 1.275 s + đuôi mù tới 4.208 s đều chứa nổi run ≥10 — không loại trừ được, GIỮ 25 theo tiền lệ chỉ cộng run chứng minh được, parent FINAL).**
> Đợt 304 mở 02:35:51Z 15/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. **Boot #313 b1fccf62** (btime 23:28:55Z 14/12, boot_id `b1fccf62-1889-4fd0-983e-2637c601f4b3`, parent §14.2(b)-303 phán reboot #132 THẬT) **ĐÃ CHẾT trước khi đợt 304 mở**; boot hiện tại `9657dc45-e658-4513-a30d-6e7c653c7850`, `uptime -s` 00:12:28Z (kiểm trực tiếp 02:36:42Z + 02:37:38Z). **CẢNH BÁO giờ chết: `uptime -s` 00:12:28Z của boot hiện tại KHÔNG phải giờ chết của #313** — sampler ghi liên tục qua mốc 00:12:28Z (mẫu 00:11:36/00:12:36/00:13:36Z balloon 4.470.880/4.628.664/3.890.692, không đứt đoạn) tới 01:25:43Z; btime biểu kiến bị lệch bởi suspend (uptime không tính thời gian treo). Giờ chết thật của #313 chỉ khoanh được trong **[01:25:54Z, 02:35:51Z]** (daemon cuối marker-watch 01:25:54Z CLEAR; đợt 304 mở 02:35:51Z đã thấy boot mới; 0 file hidden_files sửa trong 01:26–02:35Z theo find). Đời #313: tối thiểu 7.008 s, tối đa 11.216 s. Parent phán số thứ tự/reboot boot hiện tại; T5 chỉ báo cáo sự kiện kiểm trực tiếp.
> Neo aggregate 303 §14.2(f)/(q): Replay #311 KHÔNG FULL, #312 FULL, FULL tích lũy 41, chuỗi 1; pin #311 KHÔNG GHIM, pin #312 NO DATA; E-247 GIỮ 25; RAM-min 302 296.544/247.796 (59/59); B2 #112 = 223; live #120 KHÔNG ĐẠT tổng 12.961; birefnet FIRE GIỮ 2; suppressed tổng 197. (q) giao T5-304: pin/Replay #313 + RAM-min 303.
> **Gate:** kit snapshot 02:37:38Z, analyzer 02:37:55Z, xcheck 02:38:06Z, LIMITS này, .done, paths đều qua gate-check mọi đường marker DECODE/W1 (repo-1 + hidden_files + /tmp + repo-1/hidden_files + round270–304-t4: DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `gate || exit 1` thật trong cùng lệnh ghi. **Tự khai process redirect stdout:** T5-304 không spawn process nền/redirect stdout nào; analyzer/xcheck chạy foreground. KHÔNG PUSH. Không viết §14.2/MEMORY/log. Chỉ đề xuất, parent FINAL.

## §0. Bối cảnh + boot + hằng số

- **Boot #313 b1fccf62** (btime 23:28:55Z 14/12): CHẾT trong [01:25:54Z, 02:35:51Z] 15/12, sống 7.008–11.216 s. Lan 303 relaunch 23:37:20Z (T9-303) — mẫu đầu cách btime **505 s**; **khe EDQUOT 23:41:20Z → 00:02:35Z (gap 1.275 s)** mọi ghi workspace không landing (parent §14.2(p)(2)-303); mẫu cuối 01:25:43Z main / 01:25:37Z live. Mọi daemon dừng ghi cụm 01:25:34Z (replay gen71 poll cuối) – 01:25:54Z (marker-watch cũ CLEAR cuối, 264 dòng trong W303, 94 PRESENT); lan-guard-303 chỉ 1 dòng start 23:37:22Z, 0 RELAUNCH. 0 mẫu mang boot hiện tại 9657dc45 trong snapshot — lan chưa relaunch tính tới snapshot (relaunch thuộc T9-304).
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W303 = [23:35:51Z 14/12, 02:35:51Z 15/12). Khung tail pin: last+40 bảo thủ; deathHI = 02:35:51Z − last (đuôi mù tối đa); deathLO ≈ 01:25:54Z (đuôi ~0–17 s). C2 = gap/(maxrise/60×đuôi) cần ≥1×; C3 burst cần = gap/đuôi cần > 9.200; C4 bound = bal cuối + 9.200×đuôi cần < CEIL.

## §1. Replay #313 FULL (đề xuất)

- **Gen71** (log `round303-t56/replay-watch-303-gen71.log`): START 23:38:05Z pid 5183, init dpkg **488**/gst_sys **32**/cache 180/lists 71 (replay đã chạy dở trước khi watcher spawn — khớp §14.2(g)-303 POSTBOOT PASS quan sát poll0b exit=0 23:41:03Z); **poll FULL đầu 23:40:35Z** (dpkg 1.569/gst_sys 269), **REPLAY_DONE 23:41:06Z** (dpkg 1.569/gst_sys 269/cache 180/lists 71, postboot poll0 exit=0); **105/110 poll FULL**, 62 poll bỏ ghi trong cửa W1/DECODE, WRITE-FAIL-SUMMARY 00:33:53Z (1 lần ghi log thất bại, họ EDQUOT); poll cuối 01:25:34Z vẫn 1.569/269 — FULL đã latch bằng REPLAY_DONE từ 23:41:06Z, đuôi mù sau 01:25:34Z không đổi verdict.
- **Kết luận đề xuất: Replay #313 = FULL. FULL tích lũy đề xuất: 41 → 42; chuỗi đề xuất: 1 → 2** (#312 FULL chuỗi 0 → 1 theo §14.2(f)-303; #313 FULL chuỗi 1 → 2).

## §2. Pin #313 KĐDK-đứt-quan-sát

> Khung: C1 mẫu cuối; C2/C3/C4 như §0. KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung kể cả đuôi mù tối đa; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

- **89 mẫu/sampler** (23:37:20Z–01:25:43Z main / –01:25:37Z live), **0 CEIL cả hai**, ge6M 0/0, maxbal = mẫu cuối **5.464.348 (84,80%) main / 5.435.404 (84,35%) live** — balloon cao nhất đời boot nằm ngay ở mẫu cuối và **đang leo đều**: 6 mẫu cuối main 4.967.484 → 5.080.920 → 5.191.008 → 5.284.400 → 5.376.384 → 5.464.348 (+88k đến +116k kB/phút, load1 chỉ 0,5–0,86), avail tụt 893.628 → 410.876. maxgap 1.275 s (khe EDQUOT), maxrise 251.660 kB/min, minavail 291.888 main / 310.856 live. Đầu mù 505 s.
- **Mẫu cuối gap CEIL 979.476 main / 1.008.420 live:** khung last+40 C2 5,838×/6,011×, C3 24.487/25.210 kB/s, C4 90,51%/90,06% CEIL — **ĐẠT cả ba**; nhưng khung deathHI (đuôi 4.208/4.214 s) C2 0,055×/0,057×, C3 233/239 kB/s, C4 685,59%/685,99% — **TRƯỢT cả ba**. Ở tốc độ leo quan sát ~90k kB/phút, balloon chạm CEIL sau ~11 phút nếu máy còn chạy — đuôi mù tối đa 70 phút chứa thừa khoảng đó; ngược lại nếu máy treo/chết ngay ~01:25:54Z (mọi daemon dừng cụm 20 s) thì balloon chết ở 84,80%, không ghìm. Hai kịch bản đều khớp đĩa, không phân biệt được.
- **Kết luận đề xuất: pin #313 = KĐDK-đứt-quan-sát** (tiền lệ dạng #306 KĐDK-đứt-quan-sát, khác ở chỗ #306 có CEIL còn #313 0 CEIL; không đủ dữ kiện phán KHÔNG GHIM vì đuôi mù dài + balloon đang leo về CEIL, không chứng cứ GHIM vì 0 CEIL quan sát). Pin boot hiện tại 9657dc45 thuộc T5-305 khi boot chết (cần lan T9-304 relaunch + giữ ghi).

## §3. E-247 — GIỮ 25 (VẪN MỞ)

- Chuẩn ghìm: run CEIL ≥10 mẫu, gộp chặt theo #200. **#313: run dài nhất quan sát = 0** (0 CEIL/89 mẫu cả hai sampler; **nhưng đầu mù 505 s + khe EDQUOT 1.275 s + đuôi mù tới 4.208 s đều chứa nổi run ≥10 về mặt thời gian**, và balloon mẫu cuối 84,80% đang leo — không loại trừ được run ≥10 trong các khoảng mù).
- **E-247: GIỮ 25 (đề xuất, parent quyết), VẪN MỞ**; không run nào chứng minh được để cộng. Caveat ba khoảng mù ghi rõ.

## §4. RAM-min 303 ĐẦY ĐỦ-trên-quan-sát + B2 #113 = 366

### §4a. RAM-min 303 = 291.888 main / 310.856 live (89/89)
- **Main min 291.888 kB @00:08:36Z** (boot #313, bal 4.576.444, load1 0,63 — khớp snapshot LIVE của T9-303). **Live min 310.856 kB @00:08:35Z** (bal 4.576.444, load1 0,63). Min thật trong khe EDQUOT + đuôi mù không biết được.
- Main n=89 (toàn bộ #313): maxavail 2.538.300 @00:52:41Z (40,35% GUARD); mean 1.191.238,8; ≥1MiB 48; <512k 4; <300k 1; CEIL 0; load1max 15,95; load1≥3: 33 mẫu. Live n=89: maxavail 2.427.360 @00:42:36Z (38,58% GUARD); mean 1.174.714,3; ≥1MiB 48; <512k 4; <300k 0; CEIL 0; load1max 15,14; load1≥3: 30 mẫu.
- **Khoảng mù trong W303:** đầu mù 89 s cả hai (23:35:51→23:37:20Z); khe EDQUOT 1.275 s (23:41:20→00:02:35Z, gap duy nhất >120 s); **đuôi mù 4.208 s main / 4.214 s live** (01:25:43/01:25:37→02:35:51Z — máy dừng/chết ~01:25:54Z, không relaunch trên boot hiện tại trong cửa). Tổng mù 5.572 s main (**~51,59%**) / 5.578 s live (**~51,65%**).
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 303 = 310.856 kB; main 291.888 kB cũng trên kỷ lục live).

### §4b. B2 #113 ĐẦY ĐỦ-trên-quan-sát = 366 spike ghi được
- **n=366 trong W303** (toàn bộ boot #313; đầu 23:37:20Z load1 6,37, cuối 01:14:44Z load1 3,13, loadmax 15,67; theo giờ 23h: 42, 00h: 262, 01h: 62) — 0 dòng GATE-SUPPRESSED mới trong W303, **tổng suppressed GIỮ 197** (dòng cuối vẫn 12:21:01Z 14/12 count=18 của W299). Spike cuối 01:14:44Z; khe EDQUOT + đuôi mù sau 01:25:54Z không quan sát được — số 366 là số ghi được trên quan sát, suppressed +0 cũng trên quan sát.

## §5. Live #121 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 13.050 + birefnet 303 0 WOULD-FIRE

- 89 mẫu live trong W303, max avail **2.427.360 kB @00:42:36Z = 38,58% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252). Tổng live = **12.961 + 89 = 13.050**. Birefnet 303: 0 WOULD-FIRE (n=89, consec≥1: 0, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat mù ~51,65% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-304 — CLEAR ở mọi lần ghi của T5
- Gate-check mọi đường marker (repo-1 + hidden_files + /tmp + repo-1/hidden_files + round270–304-t4 — DECODE-ACTIVE/W1-ACTIVE/DECODE-MEASURING/W1-MEASURING) với `gate || exit 1` thật trong cùng lệnh ghi: kit snapshot 02:37:38Z CLEAR; analyzer 02:37:55Z CLEAR; xcheck 02:38:06Z CLEAR; LIMITS này CLEAR (giờ trong log lệnh ghi); .done + paths gate-check lại trước khi ghi. T5 không spawn process nền/redirect stdout nào (tự khai § đầu). Nếu DECODE-304 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập
1. Analyzer foreground (`round304-t5/t5-304-analyze.py` + `.out`): parse snapshot thô, pin C1–C4 + runs #313/boot hiện tại cả hai sampler, RAM/B2/live/birefnet/E-247/replay gen71. C2 tính đúng định nghĩa gap/(maxrise/60×đuôi). 2. Xcheck grep/awk tay 02:38:06Z: main/live #313 n=89/89, boot hiện tại n=0, W303 minmain 291.888, REPLAY_DONE 1, poll 1.569 = 105, B2 W303 = 366 spike, suppressed 12 dòng — khớp analyzer từng số.
- Kiểm tay: 12.961 + 89 = 13.050 ✓; (89 + 1.275 + 4.208)/10.800 = 51,59% ✓; 42 + 262 + 62 = 366 ✓; suppressed +0 → 197 ✓; đời #313 tối thiểu 01:25:54 − 23:28:55 = 7.008 s, tối đa 02:35:51 − 23:28:55 = 11.216 s ✓.

### §6c. Đính chính / ghi nhận
1. **`uptime -s` 00:12:28Z của boot hiện tại không phải giờ chết #313:** brief lane ghi "reboot mới sau #313 đã chết" kèm btime boot hiện tại — đĩa cho thấy sampler/replay/marker ghi liên tục tới 01:25:34–01:25:54Z, qua mốc 00:12:28Z hơn 73 phút không đứt đoạn. Btime biểu kiến lệch do suspend. Giờ chết #313 chỉ khoanh [01:25:54Z, 02:35:51Z]; mọi khung pin tính trên khoảng này, không ép chết = 00:12:28Z (mẫu sau mốc đó sẽ thành mẫu sau giờ chết hàng loạt — vô lý).
2. **Balloon mẫu cuối là max đời boot và đang leo:** khác #311 (balloon hạ sâu trước chết, KHÔNG GHIM) — #313 leo đều ~90k/phút ở load thấp ngay trước khi máy dừng, nên đuôi mù dài làm pin KĐDK chứ không KHÔNG GHIM được.
3. **Khe EDQUOT 1.275 s** (23:41:20→00:02:35Z) là gap duy nhất >120 s; lan ghi đều 60 s ngoài khe, tới cụm dừng 01:25:34–01:25:54Z. Lan-guard-303 0 RELAUNCH — guard chết cùng máy, không relaunch trên boot hiện tại trong W303.
4. **Gen71 init dpkg 488/gst_sys 32** (replay chạy dở trước watcher) nhưng REPLAY_DONE thật 23:41:06Z — FULL không đổi; WRITE-FAIL-SUMMARY 00:33:53Z 1 lần, họ EDQUOT.
5. **Snapshot đóng băng lúc 02:37:38Z** — cửa W303 đóng 02:35:51Z, snapshot sau khi cửa đóng nên W303 trọn trên quan sát; boot hiện tại 9657dc45 (`uptime -s` 00:12:28Z) kiểm trực tiếp, parent phán reboot/số thứ tự.

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-305 / T9-304
- **Pin #313 = KĐDK-đứt-quan-sát đề xuất (89/89 mẫu, 0 CEIL, maxbal = mẫu cuối 84,80%/84,35% đang leo, giờ chết chỉ khoanh [01:25:54Z, 02:35:51Z], khung last+40 đạt nhưng deathHI trượt cả ba). Replay #313 = FULL đề xuất (gen71 REPLAY_DONE 23:41:06Z, 105/110 poll FULL, skip 62); FULL tích lũy đề xuất 41 → 42, chuỗi đề xuất 1 → 2. E-247 GIỮ 25** (run quan sát dài nhất = 0; caveat đầu mù 505 s + EDQUOT 1.275 s + đuôi mù 4.208 s mở; VẪN MỞ). **RAM-min 303 ĐẦY ĐỦ-trên-quan-sát 291.888/310.856 (89/89) — KHÔNG KỶ LỤC**, mù ~51,6% cửa. **B2 #113 = 366 spike ghi được, suppressed +0 tổng 197.** **Live #121 KHÔNG ĐẠT, tổng 13.050.** **Birefnet 303 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin boot hiện tại 9657dc45: thuộc T5-305 khi boot chết (cần lan T9-304 relaunch + giữ ghi; snapshot 02:37:38Z chưa có mẫu nào). Parent phán số thứ tự/reboot boot hiện tại + giờ chết #313 trong khoảng T5 khoanh.
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-304 không stage gì ngoài 3 cờ của lane, KHÔNG PUSH.**

### §7b. Trạng thái nộp — trước FREEZE 04:35Z
- [x] Kit `round304-t5/`: analyzer .py/.out, snapshot sampler-main/live, b2, replay gen71, marker-old, lan-guard303 (02:37:38Z, gate CLEAR mọi đường marker).
- [x] LIMITS → `docs/PHASE9_ROUND304_T5_LIMITS.md` + bản sao `hidden_files/round304-t5/T5_LIMITS.md` (gate-check mọi đường marker trong cùng lệnh ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND304_T5_LIMITS.md.done` + bản sao hidden `T5_LIMITS.md.done`, gate-check trong cùng lệnh); paths `~/workspace/repo-1-push/paths-loop/phase9-round304-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check trong cùng lệnh).
