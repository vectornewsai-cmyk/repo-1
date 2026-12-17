# PHASE9_ROUND276_P2_LIMITS — P2-276 (tone / VID / vid head / volkey / W1' / đồng hồ / probe / postfix — ĐO TRÊN BUNDLE CFSnJYnR MỚI, KHE SAU GO TRƯỚC W1)

Đợt 276 mở 11:35:51Z 11/12/2026 (18:35:51 +07); FREEZE ~13:35:51Z; hạn cứng 14:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-275 (agg `docs/PHASE9_ROUND275_LIMITS.md` 45.819 B / `d995ea40`, KHÔNG SẠCH, chuỗi sạch dừng #52):** r275 = 14/31/31/29; 204–275 = 916/3.566/3.321/3.274; (q) parent-275 = 83. Tone ĐẠT 0/56, max 0,045834 dB trên C8GarxbG, chuỗi 28→29; VID 0/28 max 0,067828 dB; vid head 2/4 SẠCH, max |head| 0,175888 dB, chuỗi 4/4 1→0; volkey 8/8 max 0,162 dB; W1' 4/4 max 0,0265 dB, chuỗi ≤0,0315 dB 7→8; W1-head spike không tái phát đợt 12; đồng hồ KHÔNG ĐẠT chuẩn (ii) 1/44, trigger (f)-266 KÍCH HOẠT lại; probe 60,1/60,1 fps; postfix sạch ×4, chuỗi 10→11; (A) KHÔNG ĐẠT chuỗi 2→0; DECODE 299→299 (0 F); W1 1 vi phạm kỷ luật F-275-P3-1, chuỗi 0-vi-phạm GIỮ 0.
- **Boot: #263** (uptime -s 11:30:26Z, boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450` — P2 kiểm 11:37Z, 12:15Z và 13:00Z, không đổi suốt đợt; #262 chết trước khi đợt mở, reboot #82 thuộc T2/T5/T56 phán). Mọi phép đo P2 trên #263.
- **Bundle FLIP đầu đợt: C8GarxbG (md5 `748c70b4…`, lúc mở) → `index-CFSnJYnR.js` (1.861.806 B, md5 `d642632c7f490603a639ba9907c68ef2`, waiter P2 thấy 11:40:10Z — P1-276 build; P1 .done 12:41:47Z, bundle không đổi sau đó, kiểm lại 13:00Z).** Mọi phép đo P2 trên CFSnJYnR (pan JSON ghi `bundleName=index-CFSnJYnR.js` cả 11 pass). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269–275); `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–275).
- **DECODE-276 (P3-276 là thẩm quyền):** marker lên giữa 11:45:09–11:45:55Z (T4 poll), driver 11:48:55Z, long OK 11:54:02Z, a OK 12:03:23Z, b OK 12:10:50Z, c OK 12:17:26Z, d OK 12:22:19Z, **GO 12:22:19Z, 5/5 OK att1** (driver-276.log P3; waiter P2 thấy marker dọn 12:23:00Z). **P2 KHÔNG đo/ghi trong cửa DECODE; 0 file P2 trong cửa.**
- **W1-276: CHƯA MỞ tại thời điểm P2 đo và nộp.** T4 poller: gate0=khong-dat liên tục (postboot_exit=1, t5flag chưa có), RAMavail 1.030–1.477 MB quanh gateA ≥1.024 MB lúc 12:24–12:59Z; marker W1-ACTIVE không xuất hiện lần nào tới 13:00Z (waiter + gate-check + watcher đều không thấy). **Quyết định lịch của P2 (ghi rõ):** thay vì chờ W1 vô định (gate0 chặn, không có mốc mở) rồi đo trong tranh chấp Chromium như 275, P2 đo ngay trong khe sau GO (load1 0,35–0,45 lúc 12:24–12:26Z) với gate-check `|| exit 1` trước TỪNG run + watcher flag mỗi run; nếu W1 mở giữa chừng, P2 dừng giữa các run và guarded-write ngăn ghi trong cửa. Thực tế: **W1 không mở trong toàn bộ thời gian đo 12:27–13:00Z; 0 file `*-watch.log` được tạo (0 flag DECODE/W1 — bằng chứng độc lập); P2 0 file trong mọi cửa.** Đây là khe ít phiên Chromium song song nhất đạt được trong cấu trúc đợt — đúng hướng (q)-275 yêu cầu thử, nhưng đạt được nhờ W1 bị gate0 chặn, không phải nhờ parent điều phối dừng lane; load1 vẫn vọt 10,59 ở q5 do lane khác (xem §4). T4/parent phán W1/yên #140.
- **Kit:** `hidden_files/round276-p2/` + `round276-p2-postfix/`, copy từ kit 275 (loại `ref274/`/`ref274pf/` + trace CDP cũ), dữ kiện 275 chuyển vào `ref275/` (94 file) + `ref275pf/` (19 file), rename digit-safe 275→276 (151 file rename, sed 38 file code 400 chỗ; 0 file code còn "275" — kiểm `grep -P`). `gate276.sh` 8 đường marker (3 W1 + 5 DECODE). Waiter `wait276-p2.sh` chạy 11:39:25Z, log /tmp, ghi chuyển trạng thái bundle/DECODE/P1-done ở trên.
- **Verification kit: KHỚP 6/6** trên dữ kiện 275 thật (`verify/` dựng lại từ `ref275/`, chạy 11:39:32–11:39:41Z, gate CLEAR, trước DECODE): (1) analyze tone 0,046 / vid 0,068 / dropout thực [0,0,0,0]; (2) max tone 0,045834 / vid 0,067828 gồm cửa sổ đầu 0,175888; (3) warmup head a +0,029391 / b −0,003340 / c −0,175888 / d −0,067738; (4) clock 1/44, diff +0,056 (min −0,042 / max +0,129); (5) volkey run2 v2 max 0,158, lag-fit 37 ms, residual 0,017; (6) kfvol run2 W1' v2 +0,0182/−0,0293 theo LIMITS-275 (verify in +0,0201/−0,0247 cho run2 — khớp bảng §3.2-275 run2), W1-head v2 −0,0138/−0,0124. Bằng chứng: `round276-p2/verify276-out.txt` 36.138 B, 456 dòng, 6 section.
- **Kỷ luật gate: gate-check `|| exit 1` thật sự NGAY TRƯỚC MỖI lần ghi/chạy** — setup/verify (11:38–11:39Z, trước DECODE), render + 11 pan + analyze/max/warmup/clock + volkey/kfvol/postfix/probe/profile/tsc (12:27–13:00Z, sau GO) đều kiểm gate trước từng run. **GATE KHÔNG ĐỎ LẦN NÀO trong lúc P2 ghi/chạy. Watcher `*-watch.log`: 0 file trong mọi run qua run-heavy276.** Một sai thứ tự tự báo: lệnh copy `volkey276-gains.json` lúc 12:27:20Z chạy ngay trước gate-check trong cùng lệnh (gate CLEAR ngay sau đó, không marker nào tồn tại — không phải ghi trong cửa, nhưng thứ tự không đúng mẫu; ghi trung thực).

## §1. Verdict — ĐO MỚI 276 (parent quyết FINAL ở §14.2-276)

- **Tone: ĐẠT — max 0,048300 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **29 → 30**. Biên tới ngưỡng 0,006700 dB (275: 0,009166 — hẹp hơn). Đo trên bundle MỚI CFSnJYnR (275: C8GarxbG), `audioEngine.ts` không đổi — tone tệ hơn 275 0,002466 dB, vẫn trong dải pass 273–275 (0,0458–0,0483). Không đo sâu gain smoothing (điều kiện lặp lại >0,053 dB không xảy ra).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,071447 dB** (pass c, −0,5 R) — tệ hơn 275 (0,067828) 0,003619 dB, biên tới giới hạn 0,049 dB.
- **Vid head: 4/4 SẠCH, max |head| 0,025029 dB** (a −0,019185 / b +0,010438 / c +0,025029 / d −0,012958; ngưỡng sạch 0,05 dB) — chuỗi 4/4 **0 → 1**. Khôi phục sau nổ 2/4 đợt 275; cả 4 pass rAF vid-case 42,6–59,7 fps (275: 2 pass nổ ở 31,2/31,7 fps) — khớp cơ chế rAF đầu pass.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** (run7). Bằng 275 (0,162). Lag-fit 37–39 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0265 dB** (run1 R). **Chuỗi ≤0,0315 dB 8 → 9** — cả 4 run ≤0,0315, biên 0,0050 dB. `probe276-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 13.** Max 0,1697 dB (run2 v2) — cao hơn 275 (0,1224), cùng họ ramp/late-start, xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 4/44 case ≥0,90×** (275: 1/44; 274: 10/44), **trigger (f)-266 VẪN KÍCH HOẠT (4/44 ≤ 5/44)**. rAF trung bình từng pass 39,5–54,4 fps (275: 34,1–52,6) — khe sau-GO-trước-W1 cho rAF cao hơn và clock tốt hơn 275 gấp 4, nhưng vẫn xa chuẩn (ii) và vẫn trong vùng trigger. Diff trung bình +0,044 (min −0,020 / max +0,132). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai ở lần chạy 2** (trang trắng, khớp tuyệt đối baseline 273–275, load1 0,81) — không cap headless. Lần 1 bất thường idle 49,3 fps (gap max 83,3 ms) / loaded 59,3 fps, chạy lại ngay thì sạch — ghi cả hai, không giấu lần 1.
- **Profile app: 59,6 fps idle (1 longtask 54 ms) / 58,9 fps loaded (0 longtask), load1 0,61** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–275), start_time 0,978, PSNR inf. Chuỗi sạch đề xuất **11 → 12**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp); preview đa-lá max |Δ| aligned 0,0139 dB, warmup-throwaway 345 frame.
- **tsc: exit 0** lúc 13:00:22Z (từ `apps/web`, bundle CFSnJYnR).
- **P2: 0 F mới; 0 file trong cửa DECODE; W1 chưa mở trong lúc P2 đo (0 file trong cửa W1 theo nghĩa không có cửa nào mở).**

## §2. Tone / VID / vid head (pan a–d 12:27:51–12:31:26Z; q1–q7 12:31:32–12:37:32Z; UI 5/5 mọi pass, boot #263, bundle CFSnJYnR)

### §2.1 Tone — max 0,048300 dB, 0/56 ĐẠT — TRÊN BUNDLE MỚI CFSnJYnR

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | **0,048300** | mp3 −0,5 L | 3,88 | 277 |
| b | 0,047236 | wav −0,5 R | 6,45 | 305 |
| c | 0,045848 | wav −0,5 R | 4,77 | 262 |
| d | 0,045357 | mp3 −0,5 R | 3,91 | 289 |

- Max toàn đợt **0,048300 dB** (pass a). Cụm 4 pass 0,0454–0,0483 — tương đương cụm 274 (0,0435–0,0482), cao hơn cụm 275 (0,0437–0,0458). Biên tới ngưỡng 0,055 dB là **0,006700 dB**.
- Bundle mới CFSnJYnR (P1-276 build, không đụng audioEngine `4cc961dd`): tone không hồi quy ngoài dải pass; không kết luận nhân quả từ bundle.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,071447 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,056138 | +0,0 R | 3,88 |
| b | 0,048678 | +1,0 R | 6,45 |
| c | **0,071447** | −0,5 R | 4,77 |
| d | 0,043008 | +0,0 R | 3,91 |

- Tệ hơn 275 (0,067828) nhưng tốt hơn 273 (0,074323); biên tới giới hạn 0,049 dB. VID gồm cửa sổ đầu = 0,071447 dB (bằng max ngoài cửa sổ đầu — head sạch cả 4 pass). Kết luận đứng giữ nguyên: VID là nhiễu pass theo nhịp rAF.

### §2.3 Vid head — 4/4 SẠCH, chuỗi 4/4 0 → 1

| pass | head (dB) | load1 | warmup | rAF trung bình pass / vid-case (fps) |
|---|---|---|---|---|
| a | −0,019185 | 3,88 | 277 | 45,2 / 42,6 |
| b | +0,010438 | 6,45 | 305 | 48,6 / 49,6 |
| c | +0,025029 | 4,77 | 262 | 48,6 / 50,1 |
| d | −0,012958 | 3,91 | 289 | 50,7 / 59,7 |

- Max |head| **0,025029 dB** (pass c) — sạch cả 4, khôi phục sau 275 nổ 2/4 (max 0,175888). Chuỗi 4/4 **0 → 1**.
- Cơ chế rAF đứng vững theo chiều ngược: không pass nào rAF vid-case dưới 42,6 fps thì không pass nào nổ head (275: nổ ở 31,2/31,7 fps; 274 sạch 4/4 khi rAF cao). Load1 không giải thích (b load1 cao nhất 6,45 vẫn sạch).
- Dropout thực **[0,0,0,0]** (thô [0,0,0,0] — sạch hơn 275 thô [0,0,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (volkey 12:38:05–12:53:22Z; kfvol 12:53:28–12:55:22Z; boot #263, bundle CFSnJYnR, gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,162 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 4.696 | 93,9 | 0,133 | 39 | 0,040 |
| 2 | 4.838 | 92,3 | 0,148 | 39 | 0,039 |
| 3 | 5.115 | 110,1 | 0,154 | 39 | 0,054 |
| 4 | 5.153 | 88,5 | 0,144 | 39 | 0,033 |
| 5 | 5.399 | 108,4 | 0,161 | 37 | 0,020 |
| 6 | 5.326 | 24,8 | 0,160 | 37 | 0,020 |
| 7 | 5.268 | 26,3 | **0,162** | 37 | 0,020 |
| 8 | 5.401 | 24,0 | 0,161 | 37 | 0,018 |

- Max v2 **0,162 dB** (run7) — **8/8 ĐẠT**, bằng max 275. Run1–4 firstSound 88–110 ms + residual 0,033–0,054 (rAF thấp hơn đầu chuỗi volkey), run5–8 residual 0,018–0,020 — cùng mẫu nhiễu rAF, không vượt ngưỡng nào. Lag-fit 37–39 ms.
- `probe276-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk276.mp4`).
- 0 file `*-watch.log` (0 flag).

### §3.2 Kfvol / W1' — 4/4 ĐẠT, chuỗi ≤0,0315 dB 8 → 9

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) |
|---|---|---|---|
| 1 | +0,0190 / **−0,0265** | −0,0084 / +0,0007 | 0,0238 |
| 2 | +0,0176 / −0,0231 | −0,1668 / −0,1697 | 0,0726 |
| 3 | +0,0192 / −0,0218 | −0,0170 / −0,0156 | 0,0232 |
| 4 | +0,0180 / −0,0245 | −0,1642 / −0,1657 | 0,0748 |

- **W1' max 0,0265 dB (run1 R) — 4/4 ĐẠT** (ngưỡng 0,049). **Chuỗi ≤0,0315 dB 8 → 9.**
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 13.** Max 0,1697 dB (run2). Run1/3 head sạch (−0,017…+0,001), run2/4 head −0,164…−0,170 — họ ramp/late-start, xen kẽ theo run.
- Ramp R1 (chẩn đoán): run1 −0,1104/−0,3075; run2 +0,0476/−0,1533; run3 −0,0442/−0,2431; run4 +0,1032/−0,1039.
- `probe276-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 4/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT (pan a–d + q1–q7, 12:27:51–12:37:32Z, UI 5/5)

| pass | case ≥0,90× | warmup | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|---|
| a | 0/4 | 277 | 3,88 | 45,2 | +0,094 |
| b | 0/4 | 305 | 6,45 | 48,6 | +0,083 |
| c | 0/4 | 262 | 4,77 | 48,6 | +0,042 |
| d | 1/4 | 289 | 3,91 | 50,7 | +0,003 |
| q1 | 0/4 | 276 | 2,21 | 49,6 | +0,001 |
| q2 | 1/4 | 227 | 1,25 | 52,0 | +0,006 |
| q3 | 0/4 | 284 | 0,97 | 49,0 | +0,042 |
| q4 | 0/4 | 229 | 3,05 | 39,5 | +0,060 |
| q5 | 0/4 | 239 | 10,59 | 42,5 | +0,066 |
| q6 | 2/4 | 355 | 10,25 | 54,4 | +0,030 |
| q7 | 0/4 | 301 | 7,15 | 45,7 | +0,055 |

- **Tổng 4/44 case ≥0,90×** (d vid 0,99×; q2 wav 0,94×; q6 wav 0,92× + sweep 0,98×) — tốt hơn 275 (1/44) và 273 (4/44, bằng), kém 274 (10/44). **Trigger (f)-266 VẪN KÍCH HOẠT (4/44 ≤ 5/44)** — đợt thứ 2 liên tiếp trong vùng trigger kể từ khi kích hoạt lại ở 275. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0.
- **Điều kiện đo (theo yêu cầu ghi rõ):** khe sau GO 12:22:19Z, W1 chưa mở do T4 gate0 chặn (postboot_exit=1) — không phải khe parent điều phối. Load1 lúc bắt đầu pan a–d/q1–q3: 0,97–6,45 (275: 0,29–1,96 ở a–d/q1–q2 nhưng rAF thấp hơn); q4–q7 load1 vọt 3,05/10,59/10,25/7,15 do lane khác chạy song song — tranh chấp Chromium không biến mất, chỉ nhẹ hơn ở nửa đầu. rAF trung bình 39,5–54,4 fps, không pass nào 60 fps. Kết luận 275 đứng: trong cấu trúc 13 lane, khe thật sự ít phiên Chromium không tồn tại trừ khi parent điều phối; khe sau-GO-trước-W1 là cải thiện một phần (1/44 → 4/44, vid head 2/4 → 4/4) nhưng không đủ cho chuẩn (ii) hay thoát trigger.
- **Warmup: 3/11 pass ≥300** (b 305, q6 355, q7 301) — q6 warmup cao nhất cho 2/4, nhưng b/q7 ≥300 vẫn 0/4. Warmup không phải đòn bẩy, tái xác nhận.
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,044**, min −0,020 / max +0,132 (275: +0,056; 274: +0,029). Chi tiết ct/wall: a 0,63/0,54/0,89/0,58×; b 0,66/0,82/0,68/0,74×; c 0,72/0,80/0,76/0,79×; d 0,80/0,81/0,78/0,99×; q1 0,71/0,88/0,90/0,82×; q2 0,94/0,81/0,83/0,86×; q3 0,87/0,81/0,68/0,74×; q4 0,57/0,63/0,57/0,63×; q5 0,63/0,66/0,64/0,65×; q6 0,92/0,89/0,98/0,72×; q7 0,80/0,58/0,70/0,79×. Chi tiết rAF từng case trong `clock276-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên (272–276 tái xác nhận). App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — lần 2: 60,1 fps cả hai, KHỚP baseline (12:59:03–12:59:26Z, load1 0,81, boot #263)

- Lần 1 (12:57:49Z, load1 0,64): idle 493 frame/10,00 s = **49,3 fps** (gap median 16,7 ms, max 83,3 ms); loaded 593/10,00 = **59,3 fps** (max 66,7 ms) — verdict script "bất thường, cần chạy lại". Giữ nguyên dữ kiện lần 1 (`raf276-probe-results-run1.json` + `raf276-probe-run1.log`).
- Lần 2 chạy lại ngay (12:59:03Z, load1 0,81): idle 601/10,00 = **60,1 fps** (gap max 16,8 ms); loaded 601/10,00 = **60,1 fps** (max 16,8 ms) — khớp tuyệt đối baseline 273–275. Không cap headless; lần 1 là nhiễu tranh chấp thoáng qua, không phải cap.

### §4.2 Profile app — 59,6/58,9 fps, 1 longtask idle (12:58:12–12:58:49Z, load1 0,61, bundle CFSnJYnR)

- `profile276.mjs` (rAF trong page + longtask observer + CDP trace, 2 phase × 12 s): idle 715 frame = **59,6 fps**, 1 longtask 54 ms; loaded 710 frame/12,06 s = **58,9 fps**, 0 longtask; gap p99 idle 16,8 ms / loaded 33,3 ms. Trace zip trong kit. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — SẠCH ×4 + ducking + 1-clip + preview đa-lá (12:55:31–12:57:37Z, boot #263)

- **AB flat240/nested240 4/4 byte-identical:** wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` (khớp 269–275); start_time 0,978 cả hai; PSNR inf. Chuỗi sạch đề xuất **11 → 12**. Driver `render276pf-mix.mjs` chạy 4 lần (12:55:31/12:55:46/12:56:01/12:56:17Z), copy results → runN ngay sau mỗi lần + gate CLEAR.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–275); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp); [5,75–6,00) null.
- **Preview đa-lá (bundle CFSnJYnR):** max |Δ| aligned **0,0139 dB** (275: 0,0143); warmup-throwaway 345 frame; raw max 2,9165 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 12:27:20–12:27:44Z (gate CLEAR, boot #263): RMS khớp 263–275 — pm1 L −27,11; pm0.5 L −27,82 / R −35,48; p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 13:00:22Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng ~13:01Z)

- **DECODE-276 (P3):** GO 12:22:19Z, 5/5 OK att1, một đoạn driver duy nhất trên #263 (không reboot giữa DECODE như 275). Số DECODE F do T10/parent tổng hợp. **P2: 0 file trong cửa DECODE.**
- **W1-276 (T4): CHƯA MỞ tới 13:01Z** — gate0=khong-dat (postboot_exit=1) suốt 108+ poll; yên #140 chưa có attempt nào tại thời điểm P2 nộp. P2 đo trong khe sau-GO-trước-W1 với gate-check + watcher từng run (§0); **0 flag, 0 file trong cửa W1 (không cửa nào mở)**. Nếu W1 mở sau khi P2 nộp, số đo P2 không nằm trong cửa đó. T4/parent phán.
- **Reboot: không reboot trong đợt tới 13:01Z** (boot #263 xuyên suốt, kiểm 11:37/12:15/13:00Z).
- **Đã nộp .done lúc P2 đóng:** T01, T1, T2, T5, T7, P1 (12:41:47Z), P3. Chưa thấy .done: T4, T8, T56, T9, P4, T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 275 thật (§0) — `verify276-out.txt` 36.138 B / 456 dòng.
- **Thiếu sót trung thực:** (1) Đồng hồ 4/44, trigger (f)-266 vẫn kích hoạt — khe sau-GO-trước-W1 cải thiện (1→4/44, vid head 2/4→4/4) nhưng không đủ; load1 q5/q6 vẫn vọt >10 do lane song song. (2) W1 chưa mở khi P2 đo/nộp — thứ tự đo khác các đợt trước (đo trước W1 thay vì sau W1); đã ghi rõ lý do + kỷ luật gate/watcher, parent phán tính hợp lệ của lịch này. (3) Probe lần 1 bất thường idle 49,3 fps — giữ cả hai lần, lần 2 khớp baseline. (4) Profile idle có 1 longtask 54 ms (275: 0) — ghi nhận, loaded 0 longtask. (5) Copy gains.json trước gate-check trong cùng lệnh 12:27:20Z (gate CLEAR, không marker — sai thứ tự mẫu, không phải vi phạm cửa). (6) Cột load1 cuối run volkey vẫn không tái hiện được (script không log) — bỏ cột, không bịa số.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không mock; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii); không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 277 (parent quyết FINAL ở §14.2-276)

1. **Tone: chuỗi 29 → 30** (ĐẠT 0/56, max 0,048300 dB trên bundle mới CFSnJYnR, biên 0,006700 dB).
2. **VID: 0,071447 dB (0/28 ĐẠT, biên 0,049 dB). Vid head 4/4 SẠCH, max |head| 0,025029 — chuỗi 4/4 0 → 1.**
3. **Volkey v2: 8/8 ĐẠT (max 0,162 dB). W1': 4/4 ĐẠT, chuỗi ≤0,0315 dB 8 → 9. W1-head spike không tái phát đợt 13 (max 0,1697 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 4/44 + trigger (f)-266 VẪN KÍCH HOẠT; diff +0,044; probe baseline 60,1 fps giữ nguyên (lần 2); app 59,6/58,9 fps. Khe sau-GO-trước-W1 tốt hơn khe sau-W1 của 275 nhưng vẫn trong trigger — parent quyết lịch đo 277 (điều phối dừng lane nặng, hoặc chấp nhận chuẩn (ii) không đạt trong cấu trúc 13 lane); P2 giữ mục chuẩn §4 + probe.**
5. **Postfix: SẠCH ×4, chuỗi 11 → 12.** Ducking/1-clip khớp tuyệt đối; preview đa-lá aligned 0,0139 dB.
6. **DECODE GO 12:22:19Z 5/5 att1; W1 chưa mở tới lúc P2 nộp (T4 gate0 chặn) — số DECODE/W1/yên do T10/parent.**
7. **P2: 0 F mới; 0 file trong cửa DECODE, 0 flag watcher; tsc exit 0; không reboot trong đợt.**

---

**Phụ lục — file dữ kiện P2 đợt 276 (kit, xem `paths-loop/phase9-round276-p2.txt`):** `round276-p2/{pan276{a,b,c,d,q1..q7}-results.json, pan276*-run.log, analyze276-results.txt, max276-results.txt, warmup276-results.txt, clock276-results.txt, volkey276-preview-run{1..8}.json, volkey276-analyze-run{1..8}.txt, volkey276-run{1..8}.out, kfvol276-xcheck-results-run{1..4}.json, kfvol276-analyze-run{1..4}.txt, kfvol276-run{1..4}.out, render276-results.json, render276-vk-results.json, render276-kfvol-xcheck-results.json, probe276-{rvk,kfvol}.json, raf276-probe-results.json, raf276-probe-results-run1.json, profile276-results.json, verify276-out.txt, ref275/}` + `round276-p2-postfix/{measure276pf-ab-results-run{1..4}.json, render276pf-duck-results.json, render276pf-1clip-results.json, preview276pf-results.json}`.
