# Đợt 214 — T9 LIMITS (headroom / balloon / ENOSPC / E-247 / B2 / live-check)

Đợt 214 mở lượt cron 18:35:51 +07 29/11/2026 (= 11:35:51Z, run 225). Hạn cờ ~14:00Z, hạn cứng 14:35:51Z 29/11/2026. Luồng NỀN: headroom/balloon/ENOSPC + E-247 + B2 #25 + live-check #33 + pin watch #150/#151. Chủ đề đợt 214: Editing Core — Audio Mixer tiếp (đợt thứ 24 theo hướng mới).

**Nguồn quyết:** aggregate-213 (59.278 B, md5 `c938be81`, §14.2-213 do parent viết — **SẠCH lần thứ mười lăm, tổng điền sẵn GIỮ 23**; parent đếm khớp T10-213 từng số, lần thứ 211 liên tiếp). T9 xác minh md5 trên đĩa lúc mở đợt (11:39Z): khớp. T9 KHÔNG viết §14.2, KHÔNG mạo nhận parent.

- **VERDICT: ⚠️ E-247 — BALLOON GHIM CEIL TRÊN #151 (15 mẫu == CEIL liên tiếp, 1 run duy nhất 13:37:52–13:51:52Z, VẪN GHIM lúc đóng băng — boot thứ ba chạm CEIL trong ba đợt liên tiếp: #148 đợt 212, #150 đợt 213, #151 đợt 214). #150 đợt 214: 0 mẫu == CEIL trong 49 mẫu quan sát (KHÔNG ghim lại sau khi xả). Birefnet 0 lần chạy thành công — lần thứ 63 (GIỮ). ENOSPC #150 FINAL KHÔNG XÁC ĐỊNH (journal mất theo reboot #151; số cuối biết 32 @11:41:56Z theo T56-214); #151 = 64 @13:52:31Z; đề xuất chuỗi 60 → 61. Yên #82 0/1 hợp lệ (theo T4-214). B2 #25 = 343 spike — CAO NHẤT TỪ TRƯỚC (vượt 328 của #22). Live-check #33 KHÔNG ĐẠT. Reboot #151 giữa đợt (12:27:25Z) giết daemon T9 lần thứ 3 liên tiếp.**

## §1. Headroom + ENOSPC (probe K8, cap 30.000; trần inotify 63.737 KHÔNG ĐỔI)

| Lần đo | Thời điểm (Z) | Boot | headroom | ENOSPC (cả hai grep khớp) |
|---|---|---|---|---|
| open-214 | 11:39:41 | #150 | 0 | 29/29 |
| postboot-214 | 12:29:53 | #151 | 0 | 0/0 |
| mid-214 | 12:45:34 | #151 | 0 | 12/12 |
| close-214 | 13:52:16 | #151 | 1 | 64/64 |
| prefreeze-214 | 13:52:31 | #151 | 1 | 64/64 |

- **Headroom 0/0/0/1/1** (open/postboot/mid/close/prefreeze) — thực chất KHÔNG CÓ headroom (0–1 watch so với cap 30.000; 1 watch ở close/prefreeze là nhiễu — 1 watch được giải phóng nhất thời, cùng mẫu F-213-T9-6). Trần inotify 63.737 KHÔNG ĐỔI.
- **ENOSPC #150 FINAL = KHÔNG XÁC ĐỊNH** (xem F-214-T9-3). Journal #150 ĐÃ MẤT theo reboot #151 (list-boots chỉ còn #151) — không đếm được tổng cuối. Số cuối BIẾT: T9 đo 29 @11:39:41Z; T56-214 đo 32 @11:41:56Z. Đuôi 11:41:56Z → 12:27:25Z (~45m29s, nhịp ~70 s/dòng) không kiểm chứng được — ước tính thô ~+39 dòng (không phải số đo). Dòng đầu #150: 10:35:01Z = boot+1m44s (theo (l)-213; T56 xác nhận lại trước khi journal mất).
- **ENOSPC #151 = 64 @13:52:16Z/13:52:31Z** (cả hai grep khớp — xem §1.1). Dòng đầu 12:30:22Z = boot+2m57s (muộn nhất từ trước: #147 +1m51s, #148 +1m52s, #149 +2m01s, #150 +1m44s). Nhịp: ~63 s/dòng giai đoạn đầu (12:30:22, 12:31:25, ...), sau đó ~70 s/dòng (13:50:18, 13:51:28). 64 dòng trong 12:30:22Z → 13:51:28Z (~81 phút, ~0,79 dòng/phút). Nguồn dòng: home-assistant-ensure.service (như các đợt trước).
- **Chuỗi ENOSPC: đề xuất 60 → 61** (theo T56-214; cơ số 60 đã phán ở (l)-213; cả #150 và #151 đều có lỗi thật).

### §1.1. Hai grep ENOSPC (đồng thuận)
- (1) `journalctl -b | grep -c 'No space left on device'`
- (2) `journalctl -b | grep -c 'Failed to add control inotify watch descriptor'`
- Cả hai cho cùng số ở mọi lần đo (29/29, 0/0, 12/12, 64/64). Đếm trên boot hiện tại (`-b`); journal boot cũ mất theo reboot nên không đếm ngược được.

## §2. E-247 — balloon / CEIL (CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; sàn GIỮ 6, sag GIỮ 9)

- **#150 (phần đợt 214, 11:39:30Z → 12:27:33Z): KHÔNG ghim.** Balloon max **5.026.468 kB = 78,0% CEIL**; 0 mẫu == CEIL; bal≥6M: 0 mẫu. (Cả hai sampler khớp từng số.)
- **Pin đợt 213 trên #150 ĐÃ XẢ trước 11:39:30Z.** Đợt 213 đóng băng lúc 11:00:17Z vẫn ghim CEIL; mẫu đầu đợt 214 (11:39:30Z) balloon chỉ 4.281.136 kB. Khoảng mù 11:00:17Z → 11:39:30Z (39m13s) — thời điểm xả chính xác KHÔNG biết được. Run ghim đợt 213 do đó dài ít nhất 13 mẫu (10:47:40–10:59:40Z), có thể dài hơn vào khoảng mù — T9 không kéo dài run qua khoảng mù.
- **#151 (12:28:48Z → 13:51:52Z): GHIM — 15 mẫu == CEIL LIÊN TIẾP, 1 RUN DUY NHẤT 13:37:52Z → 13:51:52Z, VẪN GHIM LÚC ĐÓNG BĂNG.** Lần chạm đầu **13:37:52Z** (cả hai sampler: chính 13:37:52Z, live 13:37:49Z). Balloon leo từ 3.205.672 (12:44:49Z) lên CEIL trong ~53 phút, load1 ~0,02–0,14 suốt lúc leo và lúc ghim — balloon phồng KHÔNG do tải (host balloon driver), cùng mẫu #150 đợt 213. bal≥6M: 24 mẫu (13:27:52Z → 13:51:52Z, gồm 9 mẫu leo 6,01–6,43M + 15 mẫu CEIL). Sau khi chạm CEIL: **KHÔNG XẢ** — 15/15 mẫu ở đúng CEIL, avail 346.420–406.060 kB (RAM<512k: 15 mẫu, trùng run).
- **So sánh các boot ghim:** #148 (đợt 212): 12 mẫu, 6 run, có xả. #150 (đợt 213): 13 mẫu, 1 run liên tục, không xả. **#151 (đợt 214): 15 mẫu, 1 run liên tục, không xả — ghim DÍNH, nặng nhất từ trước theo cả số mẫu và độ dài run (14 phút).**
- **Chuỗi không-pin: GIỮ 0** (đã 0 từ #141 ghim đợt 209; (h)-212 đã phán). **E-247 VẪN MỞ — nay 3 boot liên tiếp chạm CEIL (#148, #150, #151) trong 3 đợt liên tiếp.** Yêu cầu 3 boot sạch để đóng E-247: #150 đợt 214 KHÔNG ghim nhưng có cửa mù 39m13s đầu đợt + chết giữa đợt nên cũng KHÔNG được tính là boot sạch hoàn toàn (theo chuẩn (h)-212: #147 cũng không được tính là không-pin vì cửa mù 54 phút); #151 GHIM → không tính.
- **#150 mù ghim 11:00:17Z (đóng băng đợt 213) → 11:39:30Z (daemon khởi động, 39m13s) + 75 s reboot 12:27:33Z → 12:28:48Z.** #151 chỉ 1m23s đầu đời không sampler (daemon khởi động lại boot+1m23s sau reboot).

## §3. Birefnet — KHÔNG chạy lại (chẩn đoán đã xong đợt 210)

- Không chạy chẩn đoán thủ công, không chạy bgremove tay. **0 lần chạy thành công — lần thứ 63 (GIỮ).**
- Autotrigger live chạy suốt đợt; `birefnet-trigger.log` KHÔNG TỒN TẠI (0 dòng FIRE/WOULD-FIRE/defer — file không tồn tại vì chưa từng có sự kiện nào gọi log()); mọi mẫu trigger=watch consec=0 (avail luôn << GUARD 6.291.456 kB; guard=0 cả hai sampler).
- Tổng live: **2.887 (qua 213) + 133 = 3.020 mẫu** kể từ 03:14Z 25/11. Tổng FIRE: **GIỮ 2** (không FIRE mới đợt này).

## §4. RAM — thống kê sampler (n=133 mỗi sampler, 11:39:30Z → 13:51:52Z)

- **Chính:** #150 n=49, min 972.716, max 2.724.000, mean 1.755.142,0, gateA 47/49, load1max 8,69, <512k=0, <300k=0, bal≥6M=0, ceil=0. #151 n=84, min 301.684, max 2.959.892, mean 1.048.287,6, gateA 39/84, load1max 10,63, <512k=21, <300k=0, bal≥6M=24, ceil=15. **TOÀN ĐỢT: min 301.684 (13:36:52Z #151), max 2.959.892, mean 1.308.707,7, gateA 86/133, <512k=21, <300k=0.**
- **Live:** #150 n=49, min 970.408, max 2.770.340, mean 1.758.400,3, gateA 48/49, load1max 8,69, <512k=0. #151 n=84, min 300.704, max 2.959.944, mean 1.044.350,1, gateA 39/84, load1max 10,63, <512k=21. **TOÀN ĐỢT: min 300.704, max 2.959.944, gateA 87/133, <512k=21.**
- Gap lớn nhất: **75 s (chính) / 77 s (live)** — reboot #151 12:27:25Z; còn lại 60–61 s.
- **RAM min — ghi cả hai số, chờ parent phán (xem F-214-T9-6):** chính 301.684 kB (13:36:52Z, bal 6.429.696 — sát CEIL) KHÔNG phá kỷ lục 301.032 kB đợt 212 (cao hơn 652 kB); live 300.704 kB (13:36:49Z, bal 6.429.696) THẤP HƠN kỷ lục 301.032 kB đúng 328 kB. Kỷ lục 169.860 kB (đợt 210, do chẩn đoán tự gây ra) không bị phá.
- Balloon #150: min 3.453.624, max 5.026.468. Balloon #151: min 3.205.672, max 6.443.824 (= CEIL).

## §5. B2 #25 — ĐO ĐƯỢC (b2watch sống cả hai boot; mù 75 s theo reboot)

- **Tổng 343 spike** (204 trên #150, 139 trên #151), đầu 11:39:30Z, cuối 12:53:52Z. load1 max (b2watch) **11,14** @12:45:54Z (#151); sampler load1max 10,63 (cadence 60 s bỏ sót đỉnh 2 s của b2watch — nhất quán). Theo giờ: 11:xx 138; 12:xx 205. **0 spike sau 12:53:52Z** — load < 3,0 suốt ~59 phút cuối, kể cả toàn bộ lúc balloon ghim CEIL (13:37:52Z →).
- **Top comm (top-1 mỗi spike, đã lọc `ps` theo phương pháp T9-213 §5 — xem F-214-T9-5):** chrome 118, hatch 69, MainThread 61, WebKitWebProces 36, ffmpeg 18, apt-get 15, dpkg 7, find 6, python3 4, fc-cache 3, privsep-test-fu 2, grep 1, ffprobe 1, npm 1, hatch-execd 1 (tổng 343, khớp).
- **Theo boot:** #150 (n=204, load1max 8,71 @11:47:36Z): MainThread 59, chrome 57, hatch 46, WebKitWebProces 15, ffmpeg 12, find 6, python3 4, grep 1, ffprobe 1, npm 1, privsep-test-fu 1, hatch-execd 1. #151 (n=139, load1max 11,14 @12:45:54Z): chrome 61, hatch 23, WebKitWebProces 21, apt-get 15, dpkg 7, ffmpeg 6, fc-cache 3, MainThread 2, privsep-test-fu 1.
- **B2 #25 = 343 spike — CAO NHẤT TỪ TRƯỚC** (vượt 328 của #22 đợt 211; #24 đợt 213 là 321). Đợt tải cao 12:44–12:47Z: 46 spike, load1 4,21–11,14 (đỉnh đợt). apt-get/dpkg top-1 cụm 12:29–12:31Z trên #151 (replay #151 chạy apt — xem T56-214).
- **Phương pháp đếm (như 212/213, có 1 thay đổi):** b2watch poll load1 mỗi 2 s; spike khi load1 ≥ 3,0; sau mỗi spike sleep 5 s; top comm từ `ps -eo pid,comm,%cpu --sort=-%cpu` đã lọc `ps` (T9-213 §5); header mỗi spike ghi boot= (8 ký tự đầu boot_id); đếm theo boot từ header, KHÔNG theo timestamp. **Thay đổi đợt này:** b2watch.sh thêm `boot=` vào header (bản 187 chưa có) — xem baseline-notes.
- **W1a: 23 spike** (12:02:13Z load1 3,05 → 12:02:43Z 5,43 → 12:04:04Z 3,24; top WebKitWebProces/MiniBrowser đầu cửa, hatch/MainThread cuối cửa) — **khớp T4-214 từng số (23 entry)**. **W1b: 0 spike. W1c: 0 spike.** Khớp T4 (W1b/W1c load1_max 1,68/2,81 < 3,0; W1a load1_max 5,43 > 3,0).
- Reboot gap: b2watch chết theo reboot #151 (mù theo timestamp ~12:27:33Z → 12:28:48Z, ~75 s); **nhưng đồng hồ #150 chạy nhanh** (bằng chứng: spike cuối #150 ghi 12:28:05Z, SAU giờ reboot 12:27:25Z theo đồng hồ #151 — xem F-214-T9-1) nên khoảng mù THẬT ngắn hơn 75 s, không xác định chính xác được. B2watch khởi động lại lúc 12:28:48Z thấy load1 5,00 và **ghi spike ngay 12:28:48Z** (đã xác minh trong log) — tải cao kéo dài qua reboot, số spike bỏ sót trong khoảng mù (nếu có) không xác định được; T9 ghi nhận giới hạn này thay vì khẳng định 0.

## §6. Đối chiếu yên #82 + live-check #33 (T4-214 đã .done; LIMITS 26.502 B, sửa cuối 12:23:57Z)

- **Yên #82: 0/1 lượt hoàn thành HỢP LỆ (theo T4-214, luật fail-closed).** W1a (attempt1-73d18d5a): MỞ 12:01:54Z → ĐÓNG NGOÀI 12:05:31Z — tickCost median **65,0 ms** (n=514) — **KHÔNG HỢP LỆ** (LOP B VI PHẠM B2, load1 max 5,43 + median > 60). W1b (attempt2): MỞ 12:07:29Z → ĐÓNG NGOÀI 12:12:30Z — probe 17/20, exit 3, WEDGED — KHÔNG TÍNH lượt. W1c (attempt3): MỞ 12:12:54Z → ĐÓNG NGOÀI 12:15:59Z — 20/20 pass NHƯNG exit 2 (PAGE-WEDGED sau pass 20) — KHÔNG TÍNH lượt theo luật fail-closed (F-214-T4-3 — T4 khuyến nghị cách đọc (i); parent phán; nếu chọn (ii) thì yên #82 = 1/2, median-chain n=54 → 55). Ngân sách dùng 3/3. **Chuỗi 0 lượt hợp lệ LẬP LẠI LẦN THỨ 2** (#81 0/1 → #82 0/1). P3' GIỮ 59; median-chain n=54, mean 47,8.
- Sampler T9 theo cửa (biên ngoài rộng nhất, chain-mở → watcher-đóng): W1a chính n=3 (avail 1.248.828–1.554.148, load1 2,21–5,10, gateA 3/3, ceil 0, balmax 4.746.320) / live n=4 (avail 1.277.056–1.639.252, load1max 5,10); W1b chính n=5 (avail 1.085.160–2.224.408, load1 0,66–0,88, gateA 5/5, ceil 0, balmax 4.880.072) / live n=6 (avail 1.093.444–2.336.248, load1max 1,47); W1c chính n=3 (avail 1.181.728–1.421.052, load1 1,36–2,71, gateA 3/3, ceil 0, balmax 4.652.596) / live n=3 (avail 1.171.832–1.409.036, load1max 2,71). T4 load-mid: W1a load1_max=5,43 (RAM min 992 MB); W1b load1_max=1,68; W1c load1_max=2,81. B2watch T9: W1a n=23, W1b n=0, W1c n=0 — khớp T4 từng số.
- **Live-check #33 — KHÔNG ĐẠT (không quan sát được FIRE trong cửa).** Cả 3 cửa: avail trong cửa max **2.336.248 kB** (live, W1b 12:07:30Z; chính max 2.224.408 kB) — xa dưới GUARD 6.291.456 kB; trigger=watch consec=0 cả hai sampler (133/133 mẫu); trigger log không tồn tại. Không FIRE nào trong cửa. Giống #32 (213), #31 (212), #30 (211), #29 (210). (Lưu ý: balloon chạm CEIL từ 13:37:52Z — NGOÀI mọi cửa W1 (cửa cuối đóng 12:15:59Z) — nên live-check #33 không bị ảnh hưởng.)
- **Hệ quả FULL-PASS:** live-check #33 không đạt → theo định nghĩa 5 chân đợt 195, FULL PASS KHÔNG đạt; chuỗi GIỮ 0. (Các chân khác: harness T8-214 4/6 (kẹt #35) + P4 55/56 ×3; O8 xem T8-214; T10 phán cuối.)

## §7. Chồng lấn W1 — kiểm mtime độc lập của T9 (script tự viết mới `t9-214-w1scan.py`, chạy 13:56Z)

- Biên ngoài rộng nhất (chain-mở → watcher-đóng, theo T4-214): W1a 12:01:54–12:05:31Z, W1b 12:07:29–12:12:30Z, W1c 12:12:54–12:15:59Z. Quét `hidden_files` (maxdepth 3) + `repo-1` (prune node_modules/.git/dist). Tổng **31 file** có mtime trong cửa (chủ yếu file T4-own).
- **W1a (10 file): TOÀN file T4-own** (ps-before, dpkg-lines-before, apt-history-before, marker, vite log, preview JSON, run-webkit log, load-mid, stop-sampler, ps-after — attempt1). **0 file luồng khác — SẠCH.** Khớp T4-214 §7.
- **W1b (11 file): 10 file T4-own + 1 file luồng khác: `round214-p3/driver-214.log` (mtime 12:09:10Z, P3 driver append listing `ls`, 489 B)** — F-214-T4-5 (file log, miễn theo tiền lệ (p2); parent phán riêng). Khớp T4-214 §7.
- **W1c (10 file): TOÀN file T4-own** (attempt3). **0 file luồng khác — SẠCH.** Khớp T4-214 §7.
- **T9: 0 lần ghi tay trong cửa** (setup 11:39Z + mọi lần ghi khác đều ngoài cửa; mọi lần ghi đều kiểm W1 ở exec riêng trước — xem §8/F-214-T9-7). Daemon append trong cửa (lớp đo lường đứng, đã phán 0 vi phạm ở (p)-204..208 + (p2)-212): ram-sampler.log chính 3 mẫu W1a / 5 mẫu W1b / 3 mẫu W1c; live 4/6/3 mẫu; b2-spikes.log 23 entry W1a, 0 W1b/W1c. build-loop-log: 0 append của T9 trong cửa.
- Lưu ý phương pháp (F-214-T4-4 — T9 áp dụng): mtime chỉ thấy lần ghi CUỐI của file append liên tục — T9 ghi nhận giới hạn này và đối chiếu thêm NỘI DUNG log có timestamp (b2-spikes/ram-sampler như trên), không chỉ dựa vào mtime.

## §8. Findings (F-214-T9-* — số tạm của T9; parent/T10 chốt số cuối)

- **F-214-T9-1 — REBOOT #151 (12:27:25Z) GIẾT CẢ 3 DAEMON T9 (lần thứ 3 liên tiếp một reboot giữa đợt giết daemon T9 — #148 đợt 212, #150 đợt 213, #151 đợt 214); khoảng mù sampler 75 s (chính) / 77 s (live) THEO TIMESTAMP — nhưng đồng hồ #150 chạy nhanh (tiền lệ T9-213 §5): spike cuối #150 ghi 12:28:05Z, mẫu sampler cuối #150 ghi 12:27:33Z, đều SAU giờ reboot 12:27:25Z theo đồng hồ #151 — nên khoảng mù THẬT ngắn hơn con số timestamp, không xác định chính xác được; T9 ghi số timestamp (75 s/77 s) làm cận trên.** Daemon khởi động lại 12:28:48Z (sampler pid 2030, b2watch pid 2031, live pid 2032). Lệnh sleep chờ probe giữa của T9 bị SIGTERM theo reboot (duration ~2.882 s thay vì 3.600 s). #150 sống 1h54m08s (10:33:17Z → ~12:27:25Z). Journal #150 MẤT theo reboot (list-boots chỉ còn #151) — ENOSPC #150 FINAL không đếm được (xem F-214-T9-3). **Lưu ý:** T4-214 LIMITS §1 ghi "Không có reboot nào GIỮA đợt 214" — ĐÚNG lúc T4 đóng cờ (~12:23Z, trước reboot 12:27:25Z); reboot xảy ra SAU khi T4 đóng. T4 không sai, chỉ là số liệu đã cũ theo thời gian.
- **F-214-T9-2 — BALLOON GHIM CEIL TRÊN #151 (E-247).** 15 mẫu == CEIL liên tiếp, 1 run duy nhất 13:37:52–13:51:52Z (chính; live 13:37:49–13:51:49Z), VẪN GHIM lúc đóng băng; lần đầu 13:37:52Z; KHÔNG XẢ giữa các mẫu. Nặng nhất từ trước (vượt #150 đợt 213: 13 mẫu; #148 đợt 212: 12 mẫu/6 run). Theo định nghĩa (h)-212: #151 GHIM. E-247 VẪN MỞ (3 boot liên tiếp chạm CEIL).
- **F-214-T9-3 — ENOSPC #150 FINAL KHÔNG XÁC ĐỊNH (đính chính).** Bản ghi sớm trong `t9-214-baseline-notes.md` (viết 12:30Z) ghi "FINAL = 29 @11:39:41Z" là **SAI cách gọi** — 29 chỉ là số cuối T9 đo được, không phải tổng cuối; điều phối cập nhật 12:47Z chỉ đạo rõ FINAL là KHÔNG XÁC ĐỊNH, không suy diễn số. T9 đính chính tại đây và trong baseline-notes (sửa 12:47Z): FINAL #150 KHÔNG XÁC ĐỊNH; số cuối biết: T9 29 @11:39:41Z, T56-214 32 @11:41:56Z. T56-214 §6 cũng ghi "T56 KHÔNG đếm được FINAL (journal #150 ĐÃ MẤT)" — hai bên nhất trí.
- **F-214-T9-4 — B2 #25 = 343 SPIKE, CAO NHẤT TỪ TRƯỚC** (204 #150 / 139 #151; vượt 328 của #22 đợt 211 và 321 của #24 đợt 213). Đợt tải cao 12:44–12:47Z (46 spike, load1 tới 11,14) + tải #150 buổi sáng (204 spike, load1max 8,71) là hai nguồn chính. Không phải do một luồng đơn lẻ: top-1 trải đều chrome 118 / hatch 69 / MainThread 61 / WebKitWebProces 36 / ffmpeg 18 / apt-get 15.
- **F-214-T9-5 — `ps` TỰ ĐO ARTEFACT TRONG B2 (phương pháp).** `ps` đứng top-1 thô trong 27/343 spike (tập trung 12:44–12:47Z lúc tải cao nhất) — tiến trình `ps` của chính b2watch lọt vào snapshot của mình. T9 đã lọc `ps` khi tính top-1 theo đúng phương pháp T9-213 §5 ("đã lọc `ps`"); số top-1 đã lọc tổng 343 khớp. Ghi rõ để T10 không đọc 27 là "ps là nguồn tải". (Đợt 213: ps top 0 — khác biệt có thể do tải đợt này cao hơn hẳn trong khung 12:44–12:47Z.)
- **F-214-T9-6 — RAM MIN LIVE 300.704 kB THẤP HƠN KỶ LỤC 301.032 kB ĐỢT 212 ĐÚNG 328 kB (chưa phán là phá kỷ lục).** Mẫu chính gần nhất (13:36:52Z, lệch 3 s) là 301.684 kB — cao hơn kỷ lục 652 kB. Hai sampler đo cùng một đợt rơi avail nhanh (balloon 6.429.696 kB sát CEIL, 13:36:49–52Z). T9 ghi cả hai số; kỷ lục giữ bằng sampler nào (chính hay live) chờ parent phán — T9 không tự tuyên bố phá kỷ lục.
- **F-214-T9-7 — W1: T9 0 LẦN GHI TAY TRONG CỬA (giữ kỷ luật).** Setup lần 1 KHÔNG bị chặn đợt này (không có W1-ACTIVE lúc 11:39Z; W1a mở muộn 12:01:54Z). Mọi lần ghi (baseline-notes, probe log, analyzer, LIMITS) đều kiểm W1 ở exec riêng ngay trước — 0 lần ghi trong cửa. Quét mtime độc lập 31 file khớp T4-214 §7 từng file (xem §7).
- **F-214-T9-8 — SCRATCH ĐỢT 213 KHÔNG CÒN TRÊN ĐĨA.** `hidden_files/round213-t9/` và `round213-t9/` đều KHÔNG tồn tại lúc T9-214 mở đợt (cùng mẫu round212-t9) — T9-213 LIMITS §11 ghi scratch ở hidden_files/round213-t9 nhưng thư mục đã mất. Script đợt này lấy từ `round187-t9/` (bản mới nhất còn nguyên trên đĩa); sampler-autotrigger.py md5 `11e6afa0...` (bản 187 — khác md5 `ae337f5c` mà T9-213 ghi là "bản 212", T9 không xác minh được bản 212 vì file đã mất; logic trigger không đổi: GUARD 6.291.456, consec ≥ 2, live). T9-214 lưu đầy đủ scratch tại `hidden_files/round214-t9/` (xem §11).

### §8.1. Nguồn quyết + (q)

- Nguồn quyết: aggregate-213 bản 59.278 B, md5 `c938be81` (§14.2-213 SẠCH lần thứ mười lăm, tổng điền sẵn GIỮ 23; parent-213 = 211, lần thứ 211 liên tiếp). T9 xác minh md5 trên đĩa lúc mở đợt.
- Chuỗi (q) đợt 214 (theo T56-214): **T10-214 trước 209 → sau 210; parent-214 trước 211 → sau 212.**

## §9. Timeline (Z, 29/11/2026)

- 10:33:17 #149 CHẾT → #150 sinh (73d18d5a). 10:35:01 dòng ENOSPC đầu tiên #150. 10:47:40–10:59:40 balloon #150 GHIM CEIL đợt 213 (13 mẫu, 1 run). 11:00:17 đóng băng đợt 213 (vẫn ghim). 11:35:51 đợt 214 mở (run 225). 11:38–11:40 T01-214 survey #150 (đề xuất XÁC NHẬN, marker 96 → 97). 11:39:12 watcher-214 spawn (T56) + POSTBOOT #150 CÓ cờ (poll0). 11:39:30 daemon T9-214 khởi động (pids 145087/145088/145089) — balloon #150 đã xả (4.281.136 kB). 11:39:41 open-214 headroom 0 + ENOSPC #150 29. 11:41:56 T56 đo ENOSPC #150 32 (số cuối biết). 12:01:54 W1a MỞ (attempt1) → 12:05:31Z ĐÓNG NGOÀI (attempt1 65,0 ms KHÔNG HỢP LỆ). 12:07:29 W1b MỞ → 12:12:30Z ĐÓNG NGOÀI (attempt2 wedged 17/20). 12:12:54 W1c MỞ → 12:15:59Z ĐÓNG NGOÀI (attempt3 20/20 pass nhưng exit 2). **12:27:25 REBOOT → boot #151 (24427582).** 12:27:33 mẫu cuối #150 (giờ đồng hồ #150, chạy nhanh — xem F-214-T9-1). 12:28:48 daemon T9 KHỞI ĐỘNG LẠI (pids 2030/2031/2032). 12:28:48 spike đầu #151 (load1 5,00). 12:28:54 watcher-214 respawn (T56, pid 2085; khoảng không-watcher 60 s). 12:29:53 postboot-214 headroom 0 + ENOSPC #151 0. 12:30:22 dòng ENOSPC đầu tiên #151 (boot+2m57s). 12:32:55 POSTBOOT #151 CÓ cờ (poll0, md5 `22b7ec00`). 12:42:17 prune 86 ĐÃ CHẠY (T56). 12:45:34 mid-214 headroom 0 + ENOSPC #151 12. 12:45:54 load1 đỉnh đợt 11,14 (b2watch). 12:47:28 điều phối cập nhật: ENOSPC #150 FINAL KHÔNG XÁC ĐỊNH; #151 = 10 @12:43:13Z; đề xuất 60 → 61. 12:53:52 spike B2 cuối cùng. **13:37:52 balloon #151 CHẠM CEIL LẦN ĐẦU (đợt này). 13:37:52–13:51:52 CEIL RUN n=15 liên tục, VẪN GHIM.** 13:52:16 close-214 headroom 1 + ENOSPC #151 64. 13:52:31 prefreeze-214 headroom 1 + ENOSPC #151 64; đóng băng log + kill daemon.

## §10. Caveats + các luồng khác (từ .done/LIMITS, để T10 tổng hợp)

- #150 mù ghim 11:00:17Z → 11:39:30Z (39m13s đầu đợt) + 75 s reboot; #151 chỉ 1m23s đầu đời không sampler.
- B2 khoảng mù reboot 75 s CÓ THỂ bỏ sót spike (cả hai đầu mù đều ≥ 3,0 — xem §5); số spike bỏ sót không xác định được.
- Mtime-final có thể bỏ sót file ghi cả trong lẫn sau cửa (build-loop-log.md — xem §7 + F-214-T4-4).
- T7-214 CHƯA ĐÓNG lúc T9 đóng (~13:59Z) — run 224/225 verdict + CA #44 + (m) đối chiếu xem LIMITS T7-214.
- Các luồng khác (đọc .done/LIMITS lúc ~13:57Z): T01 đề xuất XÁC NHẬN #150 (marker 96 → 97), GAP §141 ĐÃ VIẾT; T2: FINAL #149 = 1 + FINAL #150 = 1 (cả hai DƯƠNG, robust MẠNH); T4 yên #82 0/1 (att1 65,0 ms KHÔNG HỢP LỆ; att2 wedged; att3 20/20 pass nhưng exit 2 — F-214-T4-3 chờ parent phán); T56: watcher-214 spawn 11:39:12Z, respawn 12:28:54Z sau reboot #151, POSTBOOT #150/#151 đều CÓ cờ, prune 86 ĐÃ CHẠY, holder GIỮ 0, (A) GIỮ 59; T8 harness **4/6 TRÊN MỘT BOOT #151** (WebKit 84l10 ✗ E4 FAIL + WebKit 85m4 ✗ kẹt #35 thật, V2 bắt live @140 s; chuỗi 6/6 GIỮ 6); P4 harness 55/56 ×3 (chỉ N2a, lần 18; lần 1+2 trên #150, lần 3 trên #151); P3 sàn J 15 s ĐÃ TRIỂN KHAI; P1/P2/P5 xem LIMITS riêng. T10 phán cuối.
- Chuỗi đếm cho T10: parent-213 = 211 (lần thứ 211 liên tiếp). Chuỗi (q) đợt 214: T10-214 trước 209 → sau 210; parent-214 trước 211 → sau 212.

## §11. Kích thước / stage

- File này: `docs/PHASE9_ROUND214_T9_LIMITS.md` (< 37.768 B — kiểm sau khi viết).
- Paths file: `phase9-round214-t9-headroom.txt` — 1 entry (LIMITS này), NUL-delimited, chỉ file text.
- Scratch: `hidden_files/round214-t9/` — sampler.sh, b2watch.sh (đã sửa: header spike thêm boot=), probe-once.py, sampler-autotrigger.py (md5 `11e6afa0b1a0e2a8d0462c41d7d7d7a8`), t9-214-driver.sh, pids-214.txt, headroom-log.txt + headroom-log-FROZEN.txt (5 dòng), ram-sampler.log + ram-sampler-FROZEN.log (133 dòng), autotrigger-live/ram-sampler.log + autotrigger-live/ram-sampler-FROZEN.log (133 dòng), b2-spikes.log + b2-spikes-FROZEN.log (4.802 dòng), sampler.out, sampler-autotrigger.out, b2watch.out, t9-214-baseline-notes.md, t9-214-analyze.py + output, t9-214-live-analyze.py + output, t9-214-b2-analyze.py + output, t9-214-w1scan.py + output.
