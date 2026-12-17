# PHASE9_ROUND278_T5_LIMITS.md — T5-278 (pin #265 KĐDK FINAL + pin #266 KĐDK FINAL đuôi mù 3.082 s + Replay #265 FULL FINAL caveat + #266 FULL FINAL + RAM-min 277 ĐẦY ĐỦ-trên-quan-sát 408.660/402.764)

> **T5-278 — pin #265 = KĐDK FINAL (33/33 mẫu, 0 CEIL, mẫu cuối đúng giây chết 15:10:56Z bal 98,53% đang leo +85.020 kB/min, cách CEIL 94.696 kB; C2/C4 FAIL khung bảo thủ last+40/T9-off40: C2 0,467×, C4 bound 104,24% — không chứng minh KHÔNG GHIM theo khung, cũng không GHIM) + pin #266 = KĐDK FINAL (88/88 mẫu, 0 CEIL, mẫu cuối 16:41:01Z bal 93,91% đang leo +114.172 kB/min, đuôi mù 3.082 s tới giờ chết 17:32:23Z — C2/C3/C4 FAIL mọi khung thật) + Replay #265 = FULL FINAL caveat (gen 33 poll 2→73 rồi DECODE nuốt log; T56 đọc trực tiếp 14:52:39Z dpkg 1.569/gst_sys 269/cache 211/lists 28; không poll0, đuôi mù 1.097 s sau lần đọc) + Replay #266 = FULL FINAL (gen 34, 103 poll ổn định `1569/0601b07b`, gst_sys 269, lists 37, REPLAY_DONE + poll0 exit=0 15:42:20Z, poll cuối 16:41:48Z, đuôi mù 3.035 s) — đếm FULL tích lũy 22 → 24, chuỗi liên tiếp đề xuất 2 (parent quyết cách tính #264 không-quan-sát) + RAM-min 277 ĐẦY ĐỦ-trên-quan-sát = 408.660 main / 402.764 live (121/121, BẰNG snapshot LIVE 16:25Z của T9-277 và KHỚP TUYỆT ĐỐI T9-278 FULL277; đuôi mù 3.290/3.294 s ≈ 30,5% cửa W277 vì lan dừng ghi 16:41Z) + B2 #87 ĐẦY ĐỦ = 363 (bằng LIVE 363, spike cuối 16:07:47Z) + live #95 ĐẦY ĐỦ KHÔNG ĐẠT (tổng 10.516) + birefnet 277 0 WOULD-FIRE + E-247 GIỮ 24 (#265/#266: 0 CEIL trên mẫu quan sát; caveat đuôi mù #266).**
> Đợt mở 17:35:51Z 11/12/2026; FREEZE ~19:35:51Z; hạn cứng 20:35:51Z. **Boot hiện tại #267** (btime 17:32:23Z, boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b` — kiểm trực tiếp boot_id + uptime -s lúc mở đợt; khớp brief). Reboot #86 (#266→#267) xảy ra 3m28s trước khi đợt mở.
> Neo parent §14.2-277 (KHÔNG SẠCH, (q) parent-277 = 87): (f) Replay #263 FAIL FINAL, #264 KHÔNG QUAN SÁT, FULL tích lũy GIỮ 22 chuỗi liên tiếp 0; pin #263 KHÔNG GHIM FINAL, #264 KĐDK FINAL; E-247 GIỮ 24; RAM-min 276 488.320/360.780 (93/93); B2 #86 339; live #94 KHÔNG ĐẠT tổng 10.395; birefnet FIRE GIỮ 2. (q) giao T5-278: pin/Replay #265/#266 + RAM-min 277 đầy đủ.
> **Gate:** MỌI ghi file của T5-278 (kit snapshot 17:37:58Z, analyzer, xcheck, LIMITS này, .done, paths) đều qua gate-check DECODE/W1 (marker DECODE-MEASURING + W1-ACTIVE tại repo-1 + hidden_files root + round278-t4 + round277-t4 + round276-t4) với `exit 1` THẬT SỰ trong cùng lệnh ghi/kiểm ngay trước ghi. Marker vắng ở mọi lần kiểm tới lúc nộp (xem §6a).

## §0. Bối cảnh + boot + hằng số

- **Boot #265** (btime 14:34:59Z, `04d6cb04-1ded-4095-b59a-3db2c07b84c9`): CHẾT 15:10:56Z (reboot #85, parent §14.2-277 (b) phán THẬT), sống 2.157 s. **Boot #266** (btime 15:10:56Z, `79f32260-32b3-4ff2-966d-f67166648a1d`): CHẾT 17:32:23Z (reboot #86, btime #267), sống 8.487 s. **Boot #267** (hiện tại): btime 17:32:23Z, `e5d35a51…`; 0 mẫu boot=e5d35a51 trong cả hai sampler tại snapshot 17:37:58Z.
- **Lan 277 dừng ghi ~16:41Z trên #266, không relaunch:** sampler main mẫu cuối 16:41:01Z / live 16:40:57Z, replay gen 34 poll cuối 16:41:48Z, b2watch spike cuối 16:07:47Z (không spike sau đó — không phân biệt được watcher chết hay không spike; sampler/replay dừng cùng phút 16:41 là bằng chứng lan dừng). Nguyên nhân không xác minh được từ đĩa của T5. Hệ quả: pin #266 đuôi mù 3.082 s, RAM/B2/live 277 đuôi mù ~30,5% cửa — cùng lớp caveat #262 (lan dừng 10:51:48Z) và 276 (lan chết theo reboot), lần này lan dừng giữa đời boot còn sống thêm 51 phút.
- **Hằng số:** CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; BURST_MAX = 9.200 kB/s. W277 = [14:35:51Z, 17:35:51Z). Khung tail pin: death = btime kế − last; last+40 bảo thủ; T9-off40 = death+40 − last.

## §1. Replay — #265 FULL FINAL (caveat) + #266 FULL FINAL

### §1a. Replay #265 = FULL — PHÁN FINAL caveat (boot chết 15:10:56Z theo #85)
- **Gen 33** (pid 6768, spawn 14:38:39Z trên #265, log `round277-t56/replay-watch-277.log`): init 2 dòng/md5 `bf3f7ac4`/cache 214/lists 3/gst_sys 0; 11 poll quan sát trực tiếp 2→73 dòng (lists 3→28) tới poll cuối ghi được 14:43:47Z, rồi cửa DECODE-277 nuốt log (marker poll đầu 14:44:14Z), gen 33 chết theo reboot #85 trước GO 15:41:48Z — không REPLAY_DONE, không poll0.
- **Bằng chứng hoàn thành:** T56-277 đọc trực tiếp 14:52:39Z trên #265: dpkg.log **1.569 dòng**, entry cuối libc-bin 2.39-0ubuntu8.13 lúc 14:51:30Z, **gst_sys 269**, cache 211, lists 28 — đúng mẫu chuẩn dpkg/gst của các boot FULL (#258–#260, #262, #266); POSTBOOT #265 = PASS FINAL (caveat không poll0) parent đã chấp nhận §14.2-277 (g). Khác chuẩn duy nhất: lists 28 ≠ 37 (apt lists chưa fetch đủ trong DECODE — không phải trạng thái package; các boot FAIL #261/#263 sai ở dpkg/gst: 1.608/0 và 1.729/119).
- **Caveat:** không poll ổn định sau hoàn thành, không poll0/selfcheck; đuôi mù 14:52:39Z → 15:10:56Z = 1.097 s không quan sát trạng thái package. **Kết luận: Replay #265 = FULL FINAL (caveat lists 28 + không poll0 + đuôi mù)** — replay chứng minh đã về chuẩn dpkg/gst trước khi chết; parent quyết có vào đếm FULL hay giữ lớp không-quan-sát như #264 (khác #264: gen 33 watcher tồn tại + đọc trực tiếp trên chính boot).

### §1b. Replay #266 = FULL — PHÁN FINAL (boot chết 17:32:23Z theo #86)
- **Gen 34** (pid 16819, spawn 15:42:20Z trên #266 sau GO): init đã chuẩn 1.569 dòng/md5 `0601b07b`/cache 213/lists 37/gst_sys 269 (replay xong trong DECODE, entry cuối 15:30:49Z); **REPLAY_DONE + postboot poll0 exit=0 ngay 15:42:20Z**; **103 poll ổn định `1569/0601b07b`** (apt=[] dpkg=[]) tới poll cuối 16:41:48Z, cộng 2 W1-SKIP-SUMMARY (8+8 poll bị nuốt trong 2 cửa W1-277 — daemon tự bỏ ghi, trạng thái hai đầu cửa đều chuẩn).
- **Caveat đuôi mù:** 16:41:48Z → 17:32:23Z = 3.035 s không watcher (lan dừng §0); trạng thái đóng băng chuẩn suốt 59m28s quan sát trước đó, không cơ chế nào ghi dpkg khi không apt/dpkg chạy. **Kết luận: Replay #266 = FULL FINAL (caveat đuôi mù 3.035 s).**
- **Đếm FULL:** tích lũy **22 → 24** nếu parent chấp nhận cả #265 lẫn #266 (22 → 23 nếu chỉ #266). Chuỗi liên tiếp: #263 FAIL gãy về 0, #264 không-quan-sát, #265/#266 FULL — đề xuất **2** trên chuỗi boot quan sát được; cách tính nghiêm theo từng boot (kể cả #264) thuộc parent.

## §2. Pin #265 KĐDK FINAL + pin #266 KĐDK FINAL

> Khung: C1 mẫu cuối; C2 repin@maxrise/đuôi (cần ≥1×); C3 burst cần/BURST_MAX (cần ≥1×); C4 bound = bal cuối + 9.200×đuôi (cần < CEIL). KHÔNG GHIM = C2/C3/C4 ĐẠT mọi khung; GHIM = chứng minh đã ghìm tại/kề CEIL lúc chết; KĐDK = còn lại.

### §2a. Pin #265 = KĐDK — PHÁN FINAL (chết 15:10:56Z theo #85)
- 33 mẫu/sampler (14:38:53Z–15:10:56Z main / 14:38:54Z–15:10:54Z live), **0 CEIL, runs []**, maxbal 6.349.128 cả hai (**98,53%**), ≥6M: 4/4, maxgap 61/60 s. Mẫu cuối main **đúng giây chết** 15:10:56Z bal 6.349.128 (98,53%, gap 94.696 = 1,47%, avail 408.660); live 2 s trước chết cùng bal. Cặp cuối **+85.020 kB/min đang leo** vào CEIL. Maxrise 304.072 main/283.272 live kB/min, repin@maxrise 18,7/20,1 s.
- **Khung death (đuôi 0/2 s):** không tính được/ tầm thường — mẫu tại giây chết chứng minh bal < CEIL tại thời điểm chết ghi sổ, nên **không GHIM**. **Khung bảo thủ last+40 và T9-off40 (đuôi 40/42 s): C2 FAIL** (0,467× main / 0,501×–0,478× live — repin 18,7 s ngắn hơn đuôi 40 s), **C3 ĐẠT** (burst cần 2.367,4 kB/s, 3,886×), **C4 FAIL** (bound 6.717.128 = 104,24%, vượt CEIL 273.304 kB). Theo luật khung đứng (mọi khung, gồm +40 bảo thủ như #263), không chứng minh được KHÔNG GHIM.
- **Kết luận: KĐDK FINAL** — sát CEIL nhất trong chuỗi gần đây lúc mất dấu (98,53%, cách 1,47%) nhưng 0 mẫu CEIL và mẫu giây-chết dưới CEIL: không GHIM, không KHÔNG GHIM theo khung. Nếu parent nới khung +40 cho boot có mẫu đúng giây chết, số liệu ủng hộ KHÔNG GHIM-tại-chết — T5 không tự nới.

### §2b. Pin #266 = KĐDK — PHÁN FINAL (chết 17:32:23Z theo #86)
- 88 mẫu/sampler (15:13:56Z–16:41:01Z main / –16:40:57Z live), **0 CEIL, runs []**, maxbal 6.120.140 main (94,98%)/6.084.052 live (94,42%), ≥6M: 3/2, maxgap 61 s. Mẫu cuối 93,91% main (bal 6.051.292, gap 392.532 = 6,09%)/93,34% live, cặp cuối **+114.172/+112.696 kB/min đang leo**. Maxrise 317.964 kB/min cả hai, repin 74,1/81,0 s.
- **Đuôi mù 3.082 s main/3.086 s live** (lan dừng 16:41Z, boot sống tới 17:32:23Z): khung death C2 0,024×/0,026× FAIL, C4 bound vượt CEIL ~27,96 triệu kB FAIL (C3 ĐẠT hình thức 72× vì đuôi dài — không cứu verdict). Ngay khung giả định last+40 cũng C3 FAIL (0,938×/0,857×) dù C2/C4 ĐẠT — mẫu cuối đang leo nhanh sát ngưỡng burst.
- **Kết luận: KĐDK FINAL** — cùng lớp #262 (đuôi mù do lan dừng), đuôi dài hơn (3.082 s vs 2.318 s) và mẫu cuối cao hơn (93,91% vs 88,88%); không chứng minh KHÔNG GHIM, không chứng minh GHIM lúc chết. Pin #267: 0 mẫu tại snapshot; T9-278 relaunch lan — T5-279 phán khi #267 chết, phụ thuộc lan ghi tới cuối đời boot.

## §3. E-247 — GIỮ 24 (#265/#266: 0 CEIL; caveat đuôi mù #266)

- #265: 33 mẫu/sampler quan sát tới đúng giây chết, 0 CEIL, maxbal 98,53% — không ghìm mới, không caveat. #266: 88 mẫu, 0 CEIL trên phạm vi quan sát; đuôi mù 3.082 s — một ghìm ≥10 mẫu trong đuôi mù (nếu có) sẽ không được đếm, và mẫu cuối đang leo 93,91% khiến caveat này nặng hơn #262. **E-247 GIỮ 24, VẪN MỞ**; 24 là số trên phạm vi quan sát được.

## §4. RAM-min 277 ĐẦY ĐỦ-trên-quan-sát + B2 #87 ĐẦY ĐỦ (đối chiếu T9: KHỚP TUYỆT ĐỐI)

### §4a. RAM-min 277 = 408.660 main / 402.764 live (121/121, boot #265+#266)
- **Main min 408.660 kB @15:10:56Z** (#265, bal 6.349.128 = 98,53% CEIL, load1 2,15) — **BẰNG snapshot LIVE 16:25Z của T9-277** (n 105→121, 16 mẫu sau snapshot không phá min). **Live min 402.764 kB @15:10:54Z** (#265, cùng bal, load1 1,81) — cũng **BẰNG LIVE 16:25Z**. Cả hai min rơi vào giây reboot #85.
- Main n=121: maxavail 3.005.652 @16:23:01Z (47,77% GUARD); mean 1.349.574,7; ≥1MiB 80; <512k 8; <300k 0; CEIL 0; load1max 11,84; maxgap 180 s (khe reboot). Live n=121: maxavail 3.077.588 @16:22:57Z (48,92% GUARD); mean 1.345.911,8; ≥1MiB 78; <512k 8; <300k 0; CEIL 0; load1max 11,84; maxgap 182 s.
- **Khoảng mù trong W277:** đầu mù 182/183 s (14:35:51Z→14:38:53Z/54Z, relaunch lan); khe reboot 180/182 s giữa cửa; **đuôi mù 3.290 s main/3.294 s live** (16:41:01Z/57Z → 17:35:51Z — lan dừng ghi, gồm reboot #86 17:32:23Z). Tổng mù đầu+đuôi ~3.472 s/10.800 s (**~32,1%**, chưa kể khe reboot) — số "đầy đủ" là đầy đủ trên mẫu quan sát được; min thật trong đuôi mù không biết được.
- **PHÁN KỶ LỤC — KHÔNG KỶ LỤC** (kỷ lục đứng trên live 156.960 kB; live 277 = 402.764 kB, cách kỷ lục 245.804 kB; cao hơn live 276 đúng 41.984 kB, nhưng so sánh yếu vì 277 mù 32,1% cửa và min rơi vào giây reboot).
- **Đối chiếu T9:** T9-277 LIVE 16:25Z (main 408.660/live 402.764, n=105, B2 363) khớp phần chồng lấp; **T9-278 FULL277 (`round278-t9/t9-278-full277.out`, đọc trực tiếp trước khi chốt): n=121/121, min/maxavail/mean/CEIL 0/0, B2 363 (89/274 theo boot, 89/234/40 theo giờ), live tổng 10.516, birefnet 0 — KHỚP TUYỆT ĐỐI từng số FULL-vs-FULL.**

### §4b. B2 #87 ĐẦY ĐỦ = 363 spike (bằng LIVE 363; spike cuối 16:07:47Z)
- **n=363** trong W277 (đầu 14:38:53Z load1 8,59 burst relaunch; cuối 16:07:47Z; theo giờ 14: 89, 15: 234, 16: 40; theo boot #265: 89, #266: 274; load1max 11,92; sum=363) — **bằng LIVE 363 của T9-277 snapshot 16:25Z**, 0 spike sau snapshot. GATE-SUPPRESSED: 0 dòng mới trong 277 (8 dòng toàn log đều cũ, cuối 09:48:29Z 11/12; W1-277 2 cửa 0 suppressed theo T9), **tổng suppressed GIỮ 143**.
- **Đuôi mù B2:** không spike ghi được sau 16:07:47Z, cửa đóng 17:35:51Z, lan dừng ~16:41Z — khoảng [~16:41Z, 17:35:51Z) chắc chắn không watcher; 363 là đếm đầy đủ trên phạm vi quan sát được.

## §5. Live #95 ĐẦY ĐỦ-trên-quan-sát — KHÔNG ĐẠT, tổng 10.516 + birefnet 277 0 WOULD-FIRE

- 121 mẫu live trong W277, max avail **3.077.588 kB @16:22:57Z = 48,92% GUARD**; 0 lần chạm GUARD, max-consec-GUARD = 0 → **KHÔNG ĐẠT** (tiêu chí 2-liên-tiếp (f)-252; cùng verdict #69–#95). Tổng live = **10.395 + 121 = 10.516**. Birefnet 277: 0 WOULD-FIRE (n=121, maxconsec 0) → **tổng FIRE GIỮ 2**. Caveat đuôi mù 32,1% cửa như §4a.

## §6. Gate / phương pháp / đính chính

### §6a. Gate DECODE/W1-278 — CLEAR ở mọi lần ghi của T5
- Gate-check (10 marker: 5 thư mục × DECODE-MEASURING/W1-ACTIVE) trước TỪNG lần ghi, `exit 1` trong cùng lệnh: kit snapshot 17:37:58Z CLEAR; analyzer write/run 17:38:15Z CLEAR; xcheck 17:38:45Z CLEAR; LIMITS này: gate-check 17:38:50Z CLEAR ngay trước ghi. Không lần ghi nào của T5-278 nằm trong cửa DECODE/W1 theo marker. Nếu DECODE-278 mở sau khi T5 nộp, T5 không sửa gì thêm trong cửa.

### §6b. Phương pháp — hai cách độc lập + đối chiếu T9
1. Analyzer `round278-t5/t5-278-analyze.py` (exit 0, output `t5-278-analyze.out`): parse snapshot thô, pin C1–C4 #265/#266 cả hai sampler mọi khung, RAM/B2/live/birefnet/E-247/replay. 2. Xcheck `t5-278-xcheck.txt` (awk/grep): main/live n=121/121 min 408.660@15:10:56Z/402.764@15:10:54Z, mẫu #265/#266 main 33/88, B2 363, replay #266 poll 1569 ×103, GATE-SUPPRESSED 8 dòng — khớp analyzer từng số. 3. Đối chiếu T9-277 LIVE 16:25Z + T9-278 FULL277: khớp tuyệt đối (§4).
- Kiểm tay: 94.696/(304.072/60) = 18,7 s ✓; 392.532/(317.964/60) = 74,1 s ✓; 10.395 + 121 = 10.516 ✓; 89+234+40 = 363 ✓; 3.290/10.800 = 30,5% ✓; 402.764 − 360.780 = 41.984 ✓.

### §6c. Đính chính / ghi nhận
1. **Lan 277 dừng ghi ~16:41Z giữa đời #266** — nguyên nhân không xác minh được từ đĩa của T5 (sampler/replay dừng cùng phút; không log dừng). Hệ quả: pin #266 KĐDK đuôi mù 3.082 s, E-247/RAM/B2/live 277 caveat mù ~32,1%. Đề xuất parent/T9: ghi rõ lý do dừng lan vào log khi chủ động dừng, để đợt sau không suy từ vắng mặt (lần 3 liên tiếp caveat đuôi mù: 276 reboot giết lan, 277 lan dừng).
2. **Pin #265 sát CEIL 98,53% tại giây chết** — phán KĐDK theo luật khung +40 đứng; ghi rõ số liệu để parent quyết có tiền lệ khung death-tail-0 hay không (§2a).
3. **Replay #265 lists 28 ≠ 37** — phán FULL theo chuẩn dpkg/gst + POSTBOOT PASS FINAL đã chấp nhận; parent quyết đếm (§1a).

## §7. Handoff + nộp

### §7a. Handoff cho parent / T5-279 / T9-278
- **Pin #265 = KĐDK FINAL (98,53% tại giây chết, C2/C4 FAIL khung +40); pin #266 = KĐDK FINAL (đuôi mù 3.082 s). Replay #265 = FULL FINAL caveat (lists 28, không poll0); Replay #266 = FULL FINAL (103 poll ổn định, đuôi mù 3.035 s); đếm FULL tích lũy 22 → 24 đề xuất, chuỗi liên tiếp đề xuất 2. E-247 GIỮ 24** (caveat đuôi mù #266). **RAM-min 277 ĐẦY ĐỦ-trên-quan-sát 408.660/402.764 (121/121) — KHÔNG KỶ LỤC**, khớp T9-277 LIVE + T9-278 FULL tuyệt đối, mù ~32,1% cửa. **B2 #87 ĐẦY ĐỦ 363** (suppressed tổng GIỮ 143). **Live #95 KHÔNG ĐẠT, tổng 10.516. Birefnet 277 0 WOULD-FIRE, tổng FIRE GIỮ 2.**
- Pin/Replay #267: T5-279 phán khi #267 chết (cần lan 278 ghi tới cuối đời boot). POSTBOOT #266 FINAL: T56-278 (boot đã chết). Boot hiện tại #267 (e5d35a51, 17:32:23Z), reboot #86 ngay trước đợt mở — parent phán THẬT/KHÔNG.
- Nợ đứng (không đổi): RAM-min 169.860 đợt 210 chưa quyết; oversize 6,4 MB; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179; DR off; G1 deinterlace chờ user; **push #12 chờ user ("push đi") — T5-278 không stage gì ngoài 3 cờ của lane.**

### §7b. Trạng thái nộp — trước FREEZE ~19:35:51Z
- [x] Kit `round278-t5/`: analyzer .py/.out, xcheck .txt, snapshot sampler-main/live, b2, replay277 (17:37:58Z, gate CLEAR).
- [x] LIMITS → `docs/PHASE9_ROUND278_T5_LIMITS.md` (gate-check ngay trước ghi); `.done` tạo sau lần sửa LIMITS cuối (tên chính xác `PHASE9_ROUND278_T5_LIMITS.md.done`, gate-check lại trước khi tạo); paths `~/workspace/repo-1-push/paths-loop/phase9-round278-t5.txt` (NUL-delimited, trailing NUL, chỉ text: LIMITS + .done, 2 entry; gate-check lại trước khi ghi).

## Phụ lục — dấu vết dữ liệu gốc
- Sampler: `round265-t9/ram-sampler.log` + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (snapshot kit 1.957/1.958 dòng: #265 33/33, #266 88/88, #267 0/0) + `round265-t9/b2-spikes.log` (snapshot 78.156 dòng) + T9-277 LIMITS LIVE 16:25Z + T9-278 `t9-278-full277.out` (khớp tuyệt đối).
- Replay: `round277-t56/replay-watch-277.log` (123 dòng; gen 33 #265 11 poll 2→73, gen 34 #266 103 poll ổn định 1569/0601b07b) + `round277-t56/POSTBOOT_FINAL-04d6cb04-T56-277.txt` (đọc trực tiếp dpkg 1.569/gst 269/lists 28).
- Boot: boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b` (#267, 17:32:23Z); #266 btime 15:10:56Z `79f32260…`, #265 btime 14:34:59Z `04d6cb04…`.
