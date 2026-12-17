# PHASE9_ROUND283_P2_LIMITS — P2-283 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle DXaPSjKo, khe sau DECODE GO)

Đợt 283 mở 08:35:51Z 12/12/2026 (15:35:51 +07); FREEZE ~10:35:51Z; hạn cứng 11:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối, gate-check `|| exit 1` thật ngay trước từng lần ghi.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 282 (aggregate `docs/PHASE9_ROUND282_LIMITS.md` §14.2 (i),(q) + P2-282 LIMITS):** tone ĐẠT max 0,049028 dB bundle DXaPSjKo, chuỗi 35→36; VID 0/28 max 0,054430; vid head 1/4 SẠCH max |head| 0,328853 (lần thứ tư liên tiếp 1/4), chuỗi 4/4 GIỮ 0; volkey v2 8/8 max 0,162; kfvol chuỗi ≤0,0315 dB **GÃY 3→0 theo thước P4** (P2 4/4 max 0,0260 vs P4 3/4 run1 0,0341); W1-head spike không tái phát đợt 19; đồng hồ KHÔNG ĐẠT chuẩn (ii) 0/44 lần thứ hai, trigger (f)-266 VẪN KÍCH HOẠT đợt 8, chuẩn (ii) GIỮ NGUYÊN; probe 60,1/60,1 fps; postfix sạch ×4, chuỗi 17→18; (q) parent-282 = 97, bàn giao P2-283: tone bundle DXaPSjKo + đồng hồ trigger + vid head 1/4 + kfvol chuỗi gãy.
- **Boot: đổi 2 lần quanh đợt.** Mở đợt boot `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8`, uptime -s 08:34:59Z (52 s trước khi đợt mở). **Reboot giữa đợt 09:01:13Z** boot `0fdc00b1-e4ce-4088-a870-7e18e816632d` (trong cửa DECODE; waiter/poller P2 chết theo reboot, /tmp bị wipe; P2 nối lại poll đọc sau reboot, 0 ghi). Số thứ tự boot/reboot do T01/T2/parent phán. Kiểm lại sau đo: boot 0fdc00b1… giữ nguyên.
- **Bundle: `index-DXaPSjKo.js` (1.863.178 B, md5 `d756f41b60a599b2ae99c1e1791aceb3`) KHÔNG ĐỔI suốt đợt** — kiểm lúc mở, sau reboot, sau đo; pan JSON ghi `bundleName=index-DXaPSjKo.js` cả 11 pass; profile cùng bundle/md5. `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI.
- **DECODE-283 (P3 là thẩm quyền):** marker lên giữa 08:43:32–08:44:02Z (waiter P2 poll 30 s thấy 08:44:02Z, marker ở hidden_files + repo-1; mtime marker 08:47:14Z), **GO: marker dọn giữa 09:27:46–09:28:16Z** (poll 30 s thấy vắng 09:28:16Z). **P2 KHÔNG đo/ghi kit/repo trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 08:36–08:38Z trước marker; trong cửa chỉ waiter/poll ghi /tmp).
- **W1-283: cửa mở SAU khi P2 đo xong.** Gate CLEAR trước từng run 09:28–10:01Z (gate283.sh 10 đường marker, `|| exit 1` thật); watcher `*-watch.log`: 0 file. **W1-ACTIVE lên 10:01:32Z** (sau lần ghi đo cuối của P2 10:01:28Z, gate CLEAR lúc đó), **đóng ~10:05:17Z, rồi MỞ LẠI 10:05:42Z và đóng ~10:09:32Z**. **TỰ KHAI ỨNG VIÊN W1: file LIMITS này ghi xuống đĩa lúc 10:05:46Z — 4 s SAU khi W1 mở lại** (gate-check ngay trước ghi 10:05:20Z CLEAR, nhưng lần ghi qua file-tool không nằm trong cùng lệnh với gate-check nên marker kịp lên giữa chừng; bài học: gate-check + ghi phải cùng một lệnh `|| exit 1`). Paths/.done ghi sau khi W1 đóng lần hai, gate-check + ghi cùng lệnh. T4/parent phán W1/yên #147 + ứng viên này.
- **Kit:** `hidden_files/round283-p2/` + `round283-p2-postfix/`, copy từ kit 282 (loại ref281/ref281pf + trace zip cũ), dữ kiện 282 chuyển vào `ref282/` (81 file) + `ref282pf/` (15 file), rename digit-safe 282→283 (38+16 file rename, sed 25+6 file code 282+41 chỗ; 0 file code còn "282" ngoài ref282 — kiểm grep; `head283-analysis.py` sửa tay ref281→ref282; `probe283.py`/`raf283-probe.mjs` khôi phục từ ref rồi sed). `gate283.sh` 10 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 282 thật (chạy 08:37Z, gate CLEAR, trước DECODE; dữ kiện 282 stage dưới tên 283 rồi dọn, riêng `out/rvk282.wav` copy → `rvk283.wav`): (1) analyze tone 0,049 / vid 0,054, dropout thực [0,0,0,0]; (2) max tone 0,049028 / vid 0,054430 gồm cửa sổ đầu 0,049028/0,328853; (3) warmup head vid a −0,005202 / b −0,131898 / c −0,328853 / d −0,052952; (4) clock 0/44, diff +0,042 (min −0,058 / max +0,144); (5) volkey run2 v2 max 0,149; (6) kfvol run2 W1' v2 +0,0178/−0,0257, W1-head v2 −0,0138/−0,0068. Bằng chứng: `round283-p2/verify283-out.txt` 36.223 B, 6 section.
- **Kỷ luật gate: gate-check `|| exit 1` thật sự NGAY TRƯỚC MỖI lần ghi/chạy** — setup/verify (08:36–08:38Z, trước DECODE), render + 11 pan + analyze/max/warmup/clock/head + render-vk/kfvol + probe + volkey ×8 + kfvol ×4 + postfix ×8/duck/1clip/preview + probe/profile/tsc (09:28–10:01Z, sau GO) đều kiểm gate trước từng run + copy kết quả ngay sau mỗi run; lần ghi LIMITS cuối + paths + .done cũng gate-check ngay trước từng ghi (sau W1 đóng). **Gate không đỏ lần nào trong lúc P2 đo; 0 ứng viên chồng cửa DECODE/W1.**

## §1. Verdict — ĐO MỚI 283 (parent quyết FINAL ở §14.2-283)

- **Tone: ĐẠT — max 0,047589 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle DXaPSjKo. Chuỗi đề xuất **36 → 37**. Biên tới ngưỡng 0,007411 dB (282: 0,005972 — rộng thêm). Tone gồm cửa sổ đầu = 0,047589 dB (không đổi — head tone sạch cả 4 pass, max |head tone| 0,023807 dB).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,044882 dB** (pass c, +0,5 L) — thấp hơn 282 (0,054430) 0,009548 dB, biên tới giới hạn 0,075 dB.
- **Vid head: 4/4 SẠCH, max |head| 0,039407 dB** (a +0,039407 / b +0,017696 / c −0,003057 / d +0,007490; ngưỡng sạch 0,05 dB) — **lần đầu 4/4 sau 4 đợt liên tiếp 1/4 (279–282)**, chuỗi 4/4 đề xuất **0 → 1**. Cơ chế lag-ct tái xác nhận theo chiều ngược: mean ct cửa sổ đầu cả 4 pass 0,425–0,498 s (đều trên ngưỡng thực nghiệm ≳0,37 s của 282) → cả 4 sạch. VID gồm cửa sổ đầu = 0,044882 dB (không đổi).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** (run5 + run6 + run8) — bằng max 282 (0,162). Lag-fit 36–39 ms. (Thước P4 recon: max 0,1516 dB, 8/8 — khớp verdict.)
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0293 dB** (run1 R). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **0 → 1 theo thước P2**. **Thước P4 (recon độc lập, P4-283 §6): run3 0,0317 > 0,0315, 3/4 ≤0,0315, max 0,0317 — chuỗi GIỮ 0 theo thước chặt P4** (tiền lệ (i)-282: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict; parent phán FINAL). Ghi cả hai thước theo brief. `probe283-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 20.** Max 0,1150 dB (run3 v2, thước P2; P4 max 0,1045), xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 1/44 case ≥0,90×** (282: 0/44; 281: 0/44; 280: 2/44), **trigger (f)-266 VẪN KÍCH HOẠT (1/44 ≤ 5/44)** — đợt thứ 9 liên tiếp trong vùng trigger. Case đạt duy nhất: pass a stereo-wav-sweep 0,92× (rAF 54,0 fps). rAF trung bình từng pass 32,2–52,7 fps; warmup 194–315 frame, 1/11 pass ≥300 (282: 0/11). Diff trung bình +0,028 (min −0,041 / max +0,123). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 601 frame/10,000 s, loaded 602/10,016 s, gap max 16,8 ms cả hai, load1 2,21) — khớp baseline 273–282, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 59,9 fps loaded (0 longtask, gap max 33,4 ms), load1 1,64, bundle DXaPSjKo** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: KHÔNG SẠCH ×4 — 7/8 run AB byte-identical, run3 bất thường.** Run1/2/4 (+ run5–8 chạy thêm để đặc trưng) flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–282), start_time 0,978, PSNR inf. **Run3 (09:57:16Z): nested240 wav md5 `5fc2ecd2` ≠ flat, nested240 mp4 `af1e35a4` ≠ flat, start_time nested240 = 0 (không phải 0,978); flat240 + cả hai bản s vẫn khớp tuyệt đối.** Chuỗi sạch 18: P2 đề xuất **parent phán** (7/8 sạch, 1 run lệch nested — không tự tuyên chuỗi 18→19; tiền lệ chuỗi chỉ tăng khi sạch ×4). Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp 282 từng số); preview đa-lá max |Δ| aligned 0,0138 dB, warmup-throwaway 328 frame.
- **tsc: exit 0** lúc 10:00:04Z (từ `apps/web`, bundle DXaPSjKo).
- **P2: 1 ứng viên W1 tự khai (LIMITS ghi 10:05:46Z, 4 s sau W1 mở lại 10:05:42Z — xem §0); 0 file kit/repo trong cửa DECODE; 0 ứng viên chồng cửa lúc ĐO (gate CLEAR đầu mọi run, 0 watch-log).**

## §2. Tone / VID / vid head (pan a–d 09:28:39–09:32:15Z; q1–q7 09:32:15–09:38:49Z; UI PASS mọi pass, bundle DXaPSjKo)

### §2.1 Tone — max 0,047589 dB, 0/56 ĐẠT

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | **0,047589** | mp3 −0,5 R | 1,46 | 315 |
| b | 0,046099 | mp3 −0,5 R | 2,27 | 205 |
| c | 0,046199 | wav −0,5 R | 1,22 | 258 |
| d | 0,046743 | mp3 −0,5 R | 0,78 | 244 |

- Max toàn đợt **0,047589 dB** (pass a). Cụm 4 pass 0,0461–0,0476 — chặt hơn 282 (0,0441–0,0490). Biên tới ngưỡng 0,055 dB là **0,007411 dB**; dưới điều kiện đo sâu >0,053 dB nên không đo sâu gain smoothing theo luật đứng.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,044882 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,026192 | +0,0 L | 1,46 |
| b | 0,043769 | +0,5 L | 2,27 |
| c | **0,044882** | +0,5 L | 1,22 |
| d | 0,042456 | −0,5 R | 0,78 |

- Thấp hơn 282 (0,054430); biên tới giới hạn 0,075 dB. VID gồm cửa sổ đầu = 0,044882 dB (không đổi — head sạch cả 4, xem §2.3).

### §2.3 Vid head — 4/4 SẠCH lần đầu sau 4 đợt 1/4, chuỗi đề xuất 0 → 1 + cơ chế lag-ct tái xác nhận chiều ngược

| pass | head (dB) | load1 | warmup | rAF vid-case (fps) | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|---|
| a | +0,039407 | 1,46 | 315 | 36,4 | 0,425 |
| b | +0,017696 | 2,27 | 205 | 52,9 | 0,498 |
| c | −0,003057 | 1,22 | 258 | 46,2 | 0,447 |
| d | +0,007490 | 0,78 | 244 | 39,3 | 0,435 |

- Max |head| **0,039407 dB** (pass a) — cả 4 dưới ngưỡng sạch 0,05 dB, chuỗi đề xuất **0 → 1**, phá chuỗi 1/4 của 279–282.
- **Cơ chế lag-ct tái xác nhận** (`head283-analysis.py/.txt`, so 282 vs 283): mean ct cửa sổ đầu 283 = 0,425/0,498/0,447/0,435 s — cả 4 trên ngưỡng thực nghiệm ≳0,37 s rút ra ở 282 (pass nổ 282 b/c/d mean ct 0,323/0,276/0,333 s; pass sạch 282a 0,606 s) → cả 4 sạch, đúng dự đoán cơ chế. Chuẩn đo giữ nguyên theo brief, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [0,0,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 thước P2, 3/4 thước P4 (volkey 09:39:01–09:54:36Z; kfvol 09:54:36–09:56:48Z; bundle DXaPSjKo, gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,162 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 4.014 | 97,1 | 0,160 | 38 | 0,032 |
| 2 | 3.787 | 186,3 | 0,146 | 38 | 0,041 |
| 3 | 3.657 | 92,7 | 0,158 | 37 | 0,020 |
| 4 | 4.826 | 183,6 | 0,150 | 39 | 0,036 |
| 5 | 5.344 | 31,0 | **0,162** | 37 | 0,018 |
| 6 | 4.851 | 32,7 | **0,162** | 36 | 0,018 |
| 7 | 5.016 | 85,3 | 0,144 | 39 | 0,045 |
| 8 | 4.906 | 14,8 | **0,162** | 37 | 0,014 |

- Max v2 **0,162 dB** (run5 + run6 + run8) — **8/8 ĐẠT**, bằng max 282 (0,162). Lag-fit 36–39 ms.
- `probe283-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk283.mp4`).
- 0 file `*-watch.log`.

### §3.2 Kfvol / W1' — 4/4 thước P2 (max 0,0293), 3/4 thước P4 (run3 0,0317) — hai thước lệch verdict chuỗi

| run | W1' [0,4, 0,8) v2 thước P2 (dB) | W1' max thước P4 (dB) | W1-head [0,2, 0,4) v2 thước P2 (dB) | max \|Δ\| 5 cửa sổ (v1) |
|---|---|---|---|---|
| 1 | +0,0168 / −0,0293 | 0,0274 | +0,0292 / +0,0339 | 0,0231 |
| 2 | +0,0194 / −0,0267 | 0,0300 | −0,0160 / −0,0043 | 0,0265 |
| 3 | +0,0211 / −0,0214 | **0,0317** | −0,1139 / −0,1150 | 0,0534 |
| 4 | +0,0172 / −0,0283 | 0,0278 | −0,1081 / −0,0947 | 0,0430 |

- **W1' max thước P2 0,0293 dB (run1 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0197). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **0 → 1 theo thước P2** (run tệ nhất cách bar 0,0022 dB).
- **Thước P4 (P4-283 recon độc lập từ JSON/WAV thô): W1' max từng run 0,0274/0,0300/0,0317/0,0278 — run3 0,0317 > 0,0315, 3/4 ≤0,0315 — chuỗi GIỮ 0 theo thước chặt P4.** Lệch thước run3 0,0103 dB nằm trong dải lệch thước lịch sử ~0,005–0,011 dB. Tiền lệ (i)-282: chuỗi đếm theo thước chặt hơn khi hai thước lệch verdict — **parent phán FINAL**, P2 ghi cả hai thước.
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 20.** Max 0,1150 dB (run3, thước P2; P4 max 0,1045).
- Ramp R1 (chẩn đoán): run1 +0,0044/−0,1938; run2 −0,1045/−0,2970; run3 +0,0408/−0,1616; run4 −0,0726/−0,2673.
- `probe283-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 1/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT (pan a–d + q1–q7, 09:28:39–09:38:49Z, UI PASS mọi pass)

| pass | case ≥0,90× | warmup | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|
| a | 1/4 | 315 | 1,46 | 47,8 | −0,020 |
| b | 0/4 | 205 | 2,27 | 52,7 | +0,021 |
| c | 0/4 | 258 | 1,22 | 40,9 | +0,002 |
| d | 0/4 | 244 | 0,78 | 37,9 | +0,052 |
| q1 | 0/4 | 266 | 5,11 | 38,3 | +0,050 |
| q2 | 0/4 | 222 | 9,15 | 37,4 | +0,060 |
| q3 | 0/4 | 255 | 8,68 | 39,3 | +0,096 |
| q4 | 0/4 | 223 | 8,05 | 41,7 | +0,019 |
| q5 | 0/4 | 264 | 5,66 | 38,3 | +0,009 |
| q6 | 0/4 | 194 | 5,19 | 32,2 | −0,001 |
| q7 | 0/4 | 200 | 2,04 | 36,7 | +0,034 |

- **Tổng 1/44 case ≥0,90×** — hơn 282/281 (0/44) đúng 1 case (pass a sweep 0,92×, rAF 54,0 fps). **Trigger (f)-266 VẪN KÍCH HOẠT (1/44 ≤ 5/44)**, đợt thứ 9 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0. Case cao tiếp theo b wav 0,87× / mp3 0,85× / vid 0,85× — vẫn dưới 0,90×, tái xác nhận đồng hồ = nhịp rAF.
- **Điều kiện đo:** khe sau DECODE GO ~09:28Z trên bundle DXaPSjKo, không W1 chồng — load1 đầu pass 0,78–9,15 và rAF 32,2–52,7 fps. Warmup 194–315, 1/11 ≥300 (pass a 315 — cũng là pass duy nhất có case đạt).
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,028**, min −0,041 / max +0,123 (282: +0,042; 281: +0,067). Chi tiết ct/wall: a 0,84/0,86/0,92/0,65×; b 0,87/0,85/0,86/0,85×; c 0,63/0,66/0,68/0,74×; d 0,54/0,62/0,55/0,60×; q1 0,72/0,61/0,50/0,51×; q2 0,55/0,61/0,56/0,54×; q3 0,54/0,55/0,59/0,55×; q4 0,54/0,71/0,67/0,67×; q5 0,72/0,63/0,56/0,67×; q6 0,52/0,53/0,55/0,55×; q7 0,56/0,59/0,55/0,61×. Chi tiết rAF từng case trong `clock283-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên (272–283 tái xác nhận). App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (09:58:40–09:59:02Z, load1 2,21)

- Idle 601 frame/10,000 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 602/10,016 s = **60,1 fps** (max 16,8 ms) — khớp baseline 273–282. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/59,9 fps, 0 longtask (09:59:03–09:59:39Z, load1 1,64, bundle DXaPSjKo)

- **60,1 fps** idle (721 frame/12,000 s, 0 longtask, gap max 16,8 ms); loaded 721 frame/12,039 s = **59,9 fps**, 0 longtask, gap max 33,4 ms, p99 16,8 ms. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — 7/8 SẠCH, run3 nested bất thường + ducking + 1-clip + preview đa-lá (mix1–mix8 09:56:48–10:01:28Z; duck/1clip/preview 09:57:59–09:58:40Z)

- **AB flat240/nested240: 7/8 run byte-identical** (run1/2/4/5/6/7/8: wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` — khớp 269–282; start_time 0,978 cả hai; PSNR inf). **Run3 (bắt đầu 09:57:16Z) KHÔNG identical:** nested240.wav md5 `5fc2ecd2e94e5dee6ff5672632334924` ≠ flat `9247185e…`, nested240.mp4 `af1e35a4b65b7ceb0804aa6dfafd9183` ≠ flat `6318429b…`, start_time nested240 = **0** (flat vẫn 0,978); flat240 + flat240s/nested240s vẫn khớp tuyệt đối cả 4 md5; mọi case status 0. P2 chạy thêm run5–8 (10:00:33–10:01:28Z) để đặc trưng: cả 4 sạch byte-identical — tỉ lệ bất thường 1/8 run đợt này. **Chuỗi sạch 18: parent phán** (không sạch ×4 trong 4 run đầu; 7/8 sạch tính cả run thêm). Gate CLEAR trước từng lần, copy results → runN ngay sau mỗi lần; 0 watch-log.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–282); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp 282 từng số ở lưới 2 số thập phân); [5,75–6,00) null.
- **Preview đa-lá (bundle DXaPSjKo):** max |Δ| aligned **0,0138 dB** (282: 0,0137); warmup-throwaway 328 frame; raw max 2,9164 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 09:28:26–09:28:39Z (gate CLEAR): RMS khớp 263–282 — pm1 L −27,11; pm0.5 L −27,82 / R −35,48; p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 10:00:04Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng)

- **DECODE-283 (P3):** marker lên giữa 08:43:32–08:44:02Z, GO giữa 09:27:46–09:28:16Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file kit/repo trong cửa DECODE** (kể cả qua reboot 09:01:13Z giữa cửa).
- **W1-283 (T4): hai cửa 10:01:32–~10:05:17Z và 10:05:42–~10:09:32Z, SAU khi P2 đo xong** — gate CLEAR đầu mọi run 09:28–10:01Z, 0 watch-log lúc đo; **1 ứng viên tự khai: LIMITS ghi 10:05:46Z trong cửa W1 thứ hai** (gate CLEAR 10:05:20Z nhưng ghi không cùng lệnh); paths/.done sau W1 đóng lần hai. P2 không tự phán W1/yên #147.
- **Reboot: 1 lần giữa đợt** — boot mở đợt fbb07eeb… (08:34:59Z) → 0fdc00b1… (09:01:13Z, trong cửa DECODE) giữ tới lúc đóng; số thứ tự boot/reboot do T01/T2/parent phán.
- **Đã nộp .done lúc P2 đóng:** P1, P3, P4, T01, T1, T2, T5, T56, T7 (9 lane). Chưa thấy .done: T4, T8, T9, T10 (closer). P2 không phán thay các luồng khác. P4 recon khớp P2 từng số (tone/VID/head/clock) trừ thước kfvol/volkey đã ghi §3.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 282 thật (§0) — `verify283-out.txt` 36.223 B.
- **Thiếu sót trung thực:** (1) **Postfix run3 nested bất thường** (nested start_time 0, wav/mp4 lệch flat; 7/8 run sạch) — chuỗi 18 chờ parent phán, nguyên nhân chưa xác minh (render.js không đổi, flat + bản s sạch ngay trong cùng run). (2) Đồng hồ 1/44, trigger (f)-266 vẫn kích hoạt đợt 9. (3) Kfvol hai thước lệch verdict chuỗi (P2 4/4 max 0,0293 vs P4 run3 0,0317) — parent phán theo tiền lệ thước chặt. (4) Reboot giữa cửa DECODE giết waiter P2 (/tmp wipe) — mốc marker/GO của P2 là khoảng poll 30 s, P3 là thẩm quyền mốc chính xác.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 284 (parent quyết FINAL ở §14.2-283)

1. **Tone: chuỗi 36 → 37** (ĐẠT 0/56, max 0,047589 dB bundle DXaPSjKo, biên 0,007411 dB).
2. **VID: 0,044882 dB (0/28 ĐẠT, biên 0,075 dB). Vid head 4/4 SẠCH lần đầu sau 4 đợt 1/4, max |head| 0,039407 — chuỗi 4/4 đề xuất 0 → 1; cơ chế lag-ct §2.3 (mean ct cửa sổ đầu 0,425–0,498 s cả 4 pass sạch).**
3. **Volkey v2: 8/8 ĐẠT (max 0,162 dB). Kfvol: thước P2 4/4 max 0,0293 (chuỗi 0→1) vs thước P4 3/4 run3 0,0317 (chuỗi GIỮ 0) — parent phán. W1-head spike không tái phát đợt 20 (max 0,1150 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 1/44 + trigger (f)-266 VẪN KÍCH HOẠT đợt 9; diff +0,028; probe baseline 60,1 fps giữ nguyên; app 60,1/59,9 fps. Parent quyết lịch đo 284; P2 giữ mục chuẩn §4 + probe.**
5. **Postfix: 7/8 SẠCH, run3 nested bất thường (start_time 0) — chuỗi 18 parent phán.** Ducking khớp tuyệt đối; 1-clip đuôi khớp 282; preview đa-lá aligned 0,0138 dB.
6. **DECODE GO ~09:28Z; reboot 09:01:13Z giữa cửa DECODE; W1 hai cửa 10:01:32–~10:05:17Z + 10:05:42–~10:09:32Z sau khi P2 đo xong — số DECODE/W1/yên do T10/parent.**
7. **P2: 1 ứng viên W1 tự khai (LIMITS ghi 10:05:46Z trong cửa W1 thứ hai, §0); tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 283 (kit, xem `paths-loop/phase9-round283-p2.txt`):** `round283-p2/{pan283{a,b,c,d,q1..q7}-results.json, pan283*-run.log, analyze283-results.txt, max283-results.txt, warmup283-results.txt, clock283-results.txt, head283-analysis.{py,txt}, volkey283-preview-run{1..8}.json, volkey283-analyze-run{1..8}.txt, volkey283-run{1..8}.out, kfvol283-xcheck-results-run{1..4}.json, kfvol283-analyze-run{1..4}.txt, kfvol283-run{1..4}.out, render283-results.json, render283-vk-results.json, render283-kfvol-xcheck-results.json, probe283-{rvk,kfvol}.json, raf283-probe-results.json, profile283-results.json, verify283-out.txt, ref282/}` + `round283-p2-postfix/{measure283pf-ab-results-run{1..8}.json, render283pf-duck-results.json, render283pf-1clip-results.json, preview283pf-results.json}`.
