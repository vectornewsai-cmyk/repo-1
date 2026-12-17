# PHASE9_ROUND279_P2_LIMITS — P2-279 (tone / VID / vid head / volkey / W1' / đồng hồ / probe / postfix — ĐO TRÊN BUNDLE MỚI CALLX-R9, KHE SAU DECODE GO, REBOOT GIỮA ĐO VOLKEY)

Đợt 279 mở 20:35:51Z 11/12/2026 (03:35:51 +07 12/12); FREEZE ~22:35:51Z; hạn cứng 23:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-278 (§14.2 (i)(q), agg `docs/PHASE9_ROUND278_LIMITS.md`, KHÔNG SẠCH, chuỗi sạch dừng #52):** tone ĐẠT 0/56, max 0,049706 dB trên Bi4c_brg, chuỗi 31→32, biên 0,005294 dB; VID 0/28 max 0,080440 dB; vid head 4/4 SẠCH max |head| 0,035943 dB, chuỗi 4/4 0→1; volkey v2 8/8 max 0,162 dB; W1' 4/4 max 0,0326 dB, chuỗi ≤0,0315 dB GÃY 10→0 theo thước P2; W1-head spike không tái phát đợt 15; đồng hồ KHÔNG ĐẠT chuẩn (ii) 2/44, trigger (f)-266 VẪN KÍCH HOẠT đợt 4 liên tiếp, chuẩn (ii) GIỮ NGUYÊN; probe 60,1/60,1 fps; postfix sạch ×4, chuỗi 13→14; (q) parent-278 = 89.
- **Boot: đổi TRƯỚC khi đợt mở VÀ đổi GIỮA lúc P2 đo.** Boot đầu đợt `1fec3d06-4dcc-441b-87ed-747bb9e39aec`, uptime -s 20:31:53Z (trước mở đợt 20:35:51Z). **Reboot giữa đo: boot mới `991811fd-7902-4bea-9a2d-07643f51ebdc`, uptime -s 21:34:57Z** — giết driver P2 giữa volkey run2 (run1 xong 21:34:17Z trên boot cũ; volkey run2–8 + kfvol + postfix + probe/profile/tsc đo trên boot mới sau resume 21:36:28Z). Pan a–d/q1–q7 + render + analyze/max/warmup/clock + volkey run1 trên boot 1fec3d06…; phần còn lại trên boot 991811fd…. Bundle không đổi qua reboot (kiểm md5 trước/sau).
- **Bundle FLIP đầu đợt: `index-Bi4c_brg.js` (md5 `0afdb30f…`, lúc mở) → `index-CALLX-R9.js` (1.863.044 B, md5 `036751f14ba9ece8dc9a7db633b68522`, waiter thấy 20:41:47Z; P1-279 .done đã nộp, bundle không đổi sau đó, kiểm lại 21:58Z).** Mọi phép đo P2 trên CALLX-R9 (pan JSON ghi `bundleName=index-CALLX-R9.js` cả 11 pass; volkey/profile cùng bundle). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269–278); `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–278).
- **DECODE-279 (P3-279 là thẩm quyền):** marker lên giữa 20:44:02–20:44:47Z (waiter P2 poll 45 s), **GO: marker dọn giữa 21:19:21–21:20:06Z** (waiter thấy 21:20:06Z). **P2 KHÔNG đo/ghi trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 20:37–20:40Z trước marker; waiter chỉ ghi /tmp).
- **W1-279: KHÔNG cửa nào chồng lúc P2 đo.** Gate CLEAR trước + sau từng run 21:21–21:57Z (gate279.sh 8 đường marker + /tmp/W1-ACTIVE + /tmp/DECODE-MEASURING theo brief, `|| exit 1` thật); watcher `*-watch.log`: 0 file có nội dung trong /tmp/round279-p2 (không marker nào hiện trong bất kỳ run nặng nào; /tmp bị reboot xoá 21:34:57Z — watcher trước reboot cũng 0, driver log không báo watch nào trước khi chết). T4/parent phán W1/yên #143.
- **Kit:** `hidden_files/round279-p2/` + `round279-p2-postfix/`, copy từ kit 278 (loại `ref277/`/`ref277pf/` + `verify/` cũ), dữ kiện 278 chuyển vào `ref278/` (98 file) + `ref278pf/` (19 file), rename digit-safe 278→279 (43 file rename, sed 33 file code 340 chỗ; 0 file code còn "278" — kiểm `grep -P`). `gate279.sh` 10 đường marker (3 W1 + 5 DECODE + 2 /tmp). Waiter `wait279-p2.sh` chạy 20:38:46Z, log /tmp (mất theo reboot, số chuyển trạng thái đã ghi ở trên từ log đọc trực tiếp trước reboot), ghi chuyển trạng thái bundle/DECODE ở trên.
- **Verification kit: KHỚP 6/6** trên dữ kiện 278 thật (`verify/` dựng lại từ `ref278/`, chạy ~20:39Z, gate CLEAR, trước DECODE): (1) analyze tone 0,050 / vid 0,080 / dropout thực [0,0,0,0]; (2) max tone 0,049706 / vid 0,080440 gồm cửa sổ đầu 0,049706/0,080440; (3) warmup head a +0,031314 / b +0,029662 / c +0,018046 / d +0,035943; (4) clock 2/44, diff +0,043 (min −0,034 / max +0,124); (5) volkey run2 v2 max 0,159, lag-fit 39 ms, residual 0,029; (6) kfvol run2 W1' v2 +0,0177/−0,0278, W1-head v2 −0,1064/−0,0965. Bằng chứng: `round279-p2/verify279-out.txt` 36.034 B, 455 dòng, 6 section.
- **Kỷ luật gate: gate-check `|| exit 1` thật sự NGAY TRƯỚC MỖI lần ghi/chạy** — setup/verify (20:37–20:40Z, trước DECODE), render + 11 pan + analyze/max/warmup/clock + render-vk/kfvol + probe + volkey run1 (21:21–21:34Z, sau GO, boot cũ) + volkey run2–8 + 4 kfvol + postfix ×4/duck/1clip/preview + probe/profile/tsc (21:36–21:57Z, boot mới) đều kiểm gate trước từng run + copy kết quả ngay sau mỗi run. **Gate không đỏ lần nào trong lúc P2 đo; 0 ứng viên chồng cửa DECODE/W1.**

## §1. Verdict — ĐO MỚI 279 (parent quyết FINAL ở §14.2-279)

- **Tone: ĐẠT — max 0,047896 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **32 → 33**. Biên tới ngưỡng 0,007104 dB (278: 0,005294 — rộng hơn). Đo trên bundle MỚI CALLX-R9 (278: Bi4c_brg), `audioEngine.ts` không đổi. Không đo sâu gain smoothing (điều kiện lặp lại >0,053 dB không xảy ra). Tone gồm cửa sổ đầu = 0,047896 dB (không đổi — head tone sạch cả 4 pass, max |head tone| 0,023032 dB).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,073826 dB** (pass c, +0,5 L) — tốt hơn 278 (0,080440) 0,006614 dB, biên tới giới hạn 0,046 dB.
- **Vid head: 1/4 SẠCH, max |head| 0,471251 dB** (a −0,274241 / b −0,068068 / c −0,471251 / d +0,024731; ngưỡng sạch 0,05 dB) — chuỗi 4/4 **1 → 0**. Nổ lại sau 1 đợt sạch; cơ chế lag-ct §2.3 tái xác nhận: mean ct cửa sổ đầu a/b/c chỉ 0,279–0,312 s (278 cả 4 pass 0,384–0,557 s; pass d sạch duy nhất mean ct 0,391 s).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** (run1, trước reboot). Bằng 275/276/277/278 (0,162). Lag-fit 37–40 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0308 dB** (run4 R). **Chuỗi ≤0,0315 dB: 0 → 1** (gãy ở 278, đợt này cả 4 run ≤0,0315 — tính lại từ 1 theo tiền lệ đợt đầu tiên đạt lại sau khi gãy; parent quyết). `probe279-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 16.** Max 0,1691 dB (run2 v2), xa ngưỡng spike 0,4 dB — cao hơn 278 (0,1081), thấp hơn ngưỡng nhiều.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 4/44 case ≥0,90×** (278: 2/44; 276: 4/44), **trigger (f)-266 VẪN KÍCH HOẠT (4/44 ≤ 5/44)** — đợt thứ 5 liên tiếp trong vùng trigger. Case đạt: q3 sweep 0,95×, q5 mp3 0,92×, q7 mp3 0,94× + sweep 0,91× (rAF 55,5–57,2 fps). rAF trung bình từng pass 31,4–53,8 fps; warmup 188–342 frame, 2/11 pass ≥300 (q5 342, q6 312). Diff trung bình +0,037 (min −0,039 / max +0,105). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 601 frame/10,00 s, loaded 602/10,016 s, gap max 16,8 ms cả hai, load1 5,32, boot mới) — khớp tuyệt đối baseline 273–278, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 59,7 fps loaded (0 longtask, gap max 50,1 ms 1 lần), load1 4,56, bundle CALLX-R9** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–278 cả 4 run), start_time 0,978, PSNR inf. Chuỗi sạch đề xuất **14 → 15**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp 278 từng số ở lưới 2 số); preview đa-lá max |Δ| aligned 0,0134 dB, warmup-throwaway 335 frame.
- **tsc: exit 0** lúc 21:57:29Z (từ `apps/web`, bundle CALLX-R9, boot mới).
- **P2: 0 F mới tự nhận; 0 file trong cửa DECODE; 0 ứng viên chồng cửa W1 (gate CLEAR đầu/cuối mọi run, 0 watch-log có nội dung). Reboot giữa đo ghi trung thực ở §0/§7 — không run nào bị mất kết quả (volkey run2 chạy lại trọn vẹn sau reboot).**

## §2. Tone / VID / vid head (pan a–d 21:21:38–21:25:55Z; q1–q7 21:25:55–21:32:09Z; UI PASS mọi pass, boot 1fec3d06…, bundle CALLX-R9)

### §2.1 Tone — max 0,047896 dB, 0/56 ĐẠT — TRÊN BUNDLE MỚI CALLX-R9

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | **0,047896** | wav −0,5 R | 4,24 | 219 |
| b | 0,047069 | mp3 −0,5 L | 9,76 | 188 |
| c | 0,047411 | mp3 −0,5 L | 11,40 | 200 |
| d | 0,046466 | mp3 −0,5 L | 8,72 | 293 |

- Max toàn đợt **0,047896 dB** (pass a). Cụm 4 pass 0,0465–0,0479 — chặt hơn 278 (0,0455–0,0497). Biên tới ngưỡng 0,055 dB là **0,007104 dB**.
- Bundle mới CALLX-R9 (P1-279 build, không đụng audioEngine `4cc961dd`): tone không hồi quy; không kết luận nhân quả từ bundle.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,073826 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,060025 | +0,0 R | 4,24 |
| b | 0,055781 | +0,5 R | 9,76 |
| c | **0,073826** | +0,5 L | 11,40 |
| d | 0,063075 | −0,5 R | 8,72 |

- Tốt hơn 278 (0,080440); biên tới giới hạn 0,046 dB. VID gồm cửa sổ đầu = 0,471251 dB (head pass c — xem §2.3, không phải verdict VID ngoài cửa sổ đầu). Kết luận đứng giữ nguyên: VID là nhiễu pass theo nhịp rAF.

### §2.3 Vid head — 1/4 SẠCH, chuỗi 4/4 1 → 0 + cơ chế lag-ct tái xác nhận

| pass | head (dB) | load1 | warmup | rAF vid-case (fps) | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|---|
| a | −0,274241 | 4,24 | 219 | 31,8 | 0,282 |
| b | −0,068068 | 9,76 | 188 | 34,1 | 0,279 |
| c | −0,471251 | 11,40 | 200 | 31,5 | 0,312 |
| d | +0,024731 | 8,72 | 293 | 38,4 | 0,391 |

- Max |head| **0,471251 dB** (pass c) — chỉ d sạch, chuỗi **1 → 0**. Cả 3 pass nổ đều âm (analyser còn trên ramp).
- **Cơ chế lag-ct (278 §2.3) tái xác nhận độc lập đợt này** (`head279-analysis.py/.txt`): mean ct cửa sổ đầu 279 a/b/c = 0,282/0,279/0,312 s → head −0,274/−0,068/−0,471 dB; d mean ct 0,391 s → +0,025 dB sạch; 278 cả 4 pass mean ct 0,384–0,557 s → 4/4 sạch. Ngưỡng thực nghiệm mean ct ≳0,38 s thì sạch qua 12 pass 277–279 (277b 0,222→−0,704; 279c 0,312→−0,471; 279d 0,391→+0,025; 278a 0,384→+0,031). rAF vid-case thấp (31,5–34,1 fps ở a/b/c) là gốc lag; load1 không giải thích một mình (a load1 4,24 vẫn nổ −0,274). Chuẩn đo giữ nguyên theo brief, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [0,1,0,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (volkey run1 21:32:22–21:34:17Z boot cũ; run2–8 21:36:28–21:51:23Z boot mới; kfvol 21:51:23–21:53:28Z; bundle CALLX-R9, gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,162 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 5.124 | 79,7 | **0,162** | 37 | 0,022 |
| 2 | 3.915 | 124,6 | 0,149 | 38 | 0,038 |
| 3 | 3.687 | 100,2 | 0,152 | 39 | 0,024 |
| 4 | 3.809 | 302,3 | 0,159 | 38 | 0,027 |
| 5 | 4.525 | 167,6 | 0,155 | 38 | 0,024 |
| 6 | 3.595 | 90,7 | 0,155 | 39 | 0,043 |
| 7 | 4.819 | 101,6 | 0,151 | 40 | 0,042 |
| 8 | 5.127 | 31,9 | 0,153 | 37 | 0,021 |

- Max v2 **0,162 dB** (run1) — **8/8 ĐẠT**, bằng max 275–278. Lag-fit 37–40 ms. Frame thấp hơn 278 (3.595–5.127 vs 3.755–5.401) do tranh chấp phiên; verdict không đổi. Run1 trước reboot, run2–8 sau reboot — max ở run1, không có dấu hiệu reboot đổi thước.
- `probe279-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk279.mp4`).
- 0 file `*-watch.log` có nội dung.

### §3.2 Kfvol / W1' — 4/4 ĐẠT, chuỗi ≤0,0315 dB 0 → 1

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) |
|---|---|---|---|
| 1 | +0,0166 / −0,0289 | −0,0104 / +0,0003 | 0,0244 |
| 2 | +0,0196 / −0,0229 | −0,1691 / −0,1653 | 0,0682 |
| 3 | +0,0185 / −0,0285 | −0,1512 / −0,1345 | 0,0808 |
| 4 | +0,0177 / **−0,0308** | −0,1676 / −0,1535 | 0,0847 |

- **W1' max 0,0308 dB (run4 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0182). Cả 4 run ≤0,0315 dB — **chuỗi ≤0,0315 dB tính lại 0 → 1** sau khi gãy ở 278 (parent quyết FINAL).
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 16.** Max 0,1691 dB (run2) — cao hơn 278 (0,1081), xa ngưỡng.
- Ramp R1 (chẩn đoán): run1 +0,1488/−0,0529; run2 +0,0095/−0,1828; run3 +0,0341/−0,1700; run4 +0,1453/−0,0593.
- `probe279-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 4/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT (pan a–d + q1–q7, 21:21:38–21:32:09Z, UI PASS mọi pass)

| pass | case ≥0,90× | warmup | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|---|
| a | 0/4 | 219 | 4,24 | 34,7 | +0,014 |
| b | 0/4 | 188 | 9,76 | 33,2 | +0,077 |
| c | 0/4 | 200 | 11,40 | 31,4 | +0,038 |
| d | 0/4 | 293 | 8,72 | 45,8 | +0,065 |
| q1 | 0/4 | 231 | 4,40 | 36,2 | +0,093 |
| q2 | 0/4 | 194 | 2,03 | 32,8 | −0,011 |
| q3 | 1/4 | 210 | 1,35 | 42,6 | +0,006 |
| q4 | 0/4 | 213 | 1,37 | 41,1 | −0,000 |
| q5 | 1/4 | 342 | 2,10 | 48,5 | +0,034 |
| q6 | 0/4 | 312 | 7,28 | 52,4 | +0,062 |
| q7 | 2/4 | 287 | 6,35 | 53,8 | +0,028 |

- **Tổng 4/44 case ≥0,90×** — tốt hơn 278 (2/44), bằng 276 (4/44), vẫn dưới bar. **Trigger (f)-266 VẪN KÍCH HOẠT (4/44 ≤ 5/44)**, đợt thứ 5 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0. Case đạt đều khi rAF vọt 55,5–57,2 fps (q3 sweep 0,95×; q5 mp3 0,92×; q7 mp3 0,94× + sweep 0,91×) — tái xác nhận đồng hồ = nhịp rAF.
- **Điều kiện đo:** khe sau DECODE GO ~21:20Z, không W1 chồng — load1 đầu pass a–d cao (4,24–11,40) và rAF a/b/c chỉ 31,4–34,7 fps; q3–q5 load1 1,35–2,10 rAF 41,1–48,5 vẫn chỉ 2/12 case đạt. Warmup 188–342, 2/11 ≥300 (278: 1/11).
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,037**, min −0,039 / max +0,105 (278: +0,043; 277: +0,053). Chi tiết ct/wall: a 0,69/0,53/0,52/0,51×; b 0,47/0,45/0,49/0,50×; c 0,49/0,50/0,48/0,47×; d 0,78/0,74/0,69/0,58×; q1 0,53/0,52/0,49/0,50×; q2 0,56/0,56/0,52/0,53×; q3 0,60/0,63/0,95/0,64×; q4 0,67/0,69/0,71/0,67×; q5 0,59/0,92/0,82/0,77×; q6 0,73/0,86/0,81/0,85×; q7 0,78/0,94/0,91/0,85×. Chi tiết rAF từng case trong `clock279-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên (272–279 tái xác nhận). App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (21:55:51–21:56:15Z, load1 5,32, boot mới)

- Idle 601 frame/10,00 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 602/10,016 s = **60,1 fps** (max 16,8 ms) — khớp tuyệt đối baseline 273–278. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/59,7 fps, 0 longtask (21:56:15–21:56:53Z, load1 4,56, bundle CALLX-R9)

- `profile279.mjs` (rAF trong page + longtask observer + CDP trace, 2 phase × 12 s): idle 721 frame = **60,1 fps**, 0 longtask; loaded 722 frame/12,084 s = **59,7 fps**, 0 longtask, gap max 50,1 ms (1 gap); gap p99 16,8 ms cả hai. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — SẠCH ×4 + ducking + 1-clip + preview đa-lá (mix1–mix4 21:53:28–21:54:52Z; duck/1clip/preview 21:54:52–21:55:51Z, boot mới)

- **AB flat240/nested240 4/4 byte-identical:** wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` (khớp 269–278 cả 4 run); start_time 0,978 cả hai; PSNR inf. Chuỗi sạch đề xuất **14 → 15**. Gate CLEAR trước/sau từng lần, copy results → runN ngay sau mỗi lần; 0 watch-log.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–278); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp 278 từng số ở lưới 2 số thập phân); [5,75–6,00) null.
- **Preview đa-lá (bundle CALLX-R9):** max |Δ| aligned **0,0134 dB** (278: 0,0131); warmup-throwaway 335 frame; raw max 2,9161 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 21:21:10–21:21:38Z (gate CLEAR, boot cũ): RMS khớp 263–278 — pm1 L −27,11; pm0.5 L −27,82 / R −35,48; p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 21:57:29Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng ~21:59Z)

- **DECODE-279 (P3):** marker giữa 20:44:02–20:44:47Z, GO giữa 21:19:21–21:20:06Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file trong cửa DECODE.**
- **W1-279 (T4): không cửa nào chồng lúc P2 đo** — gate CLEAR đầu/cuối mọi run 21:21–21:57Z, 0 watch-log có nội dung. P2 không tự phán W1/yên #143.
- **Reboot: 1 lần giữa đo** — boot 1fec3d06… (20:31:53Z, trước đợt) → 991811fd… (21:34:57Z, giữa volkey run2, giết driver + waiter + /tmp). Volkey run2 chạy lại trọn vẹn sau reboot (21:36:28Z); không kết quả nào mất; bundle/md5 không đổi qua reboot. Nguyên nhân không xác minh được từ P2.
- **Đã nộp .done lúc P2 đóng:** T01, T1, T2, P1, P3, P4, T5, T7 (8 lane). Chưa thấy .done: T4, T56, T8, T9, T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 278 thật (§0) — `verify279-out.txt` 36.034 B / 455 dòng.
- **Thiếu sót trung thực:** (1) Vid head 1/4 SẠCH, max |head| 0,471251 dB, chuỗi 4/4 1 → 0 — cơ chế lag-ct (mean ct 0,279–0,312 s ở pass nổ). (2) Đồng hồ 4/44, trigger (f)-266 vẫn kích hoạt đợt 5 liên tiếp. (3) Reboot giữa đo volkey — run1 boot cũ, run2–8 boot mới; thước không đổi theo số đo nhưng điều kiện không đồng nhất, ghi rõ. (4) Profile loaded 59,7 fps (gap max 50,1 ms) thấp hơn baseline 60,0–60,1 — 0 longtask, load1 4,56 lúc đo. (5) Cột load1 cuối run volkey vẫn không tái hiện được (script không log) — bỏ cột, không bịa số.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 280 (parent quyết FINAL ở §14.2-279)

1. **Tone: chuỗi 32 → 33** (ĐẠT 0/56, max 0,047896 dB trên bundle mới CALLX-R9, biên 0,007104 dB).
2. **VID: 0,073826 dB (0/28 ĐẠT, biên 0,046 dB). Vid head 1/4 SẠCH, max |head| 0,471251 — chuỗi 4/4 1 → 0; cơ chế lag-ct §2.3 (mean ct cửa sổ đầu 0,279–0,312 s ở pass nổ vs 0,391 s pass sạch, 0,384–0,557 s ở 278).**
3. **Volkey v2: 8/8 ĐẠT (max 0,162 dB). W1': 4/4 ĐẠT, chuỗi ≤0,0315 dB 0 → 1 (max 0,0308). W1-head spike không tái phát đợt 16 (max 0,1691 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 4/44 + trigger (f)-266 VẪN KÍCH HOẠT đợt 5; diff +0,037; probe baseline 60,1 fps giữ nguyên; app 60,1/59,7 fps. Parent quyết lịch đo 280; P2 giữ mục chuẩn §4 + probe.**
5. **Postfix: SẠCH ×4, chuỗi 14 → 15.** Ducking khớp tuyệt đối; 1-clip đuôi khớp 278; preview đa-lá aligned 0,0134 dB.
6. **DECODE GO ~21:20Z; reboot giữa đo 21:34:57Z (boot 991811fd…); W1 không chồng P2 — số DECODE/W1/yên do T10/parent.**
7. **P2: 0 F mới tự nhận; 0 file trong cửa DECODE; 0 ứng viên chồng W1; tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 279 (kit, xem `paths-loop/phase9-round279-p2.txt`):** `round279-p2/{pan279{a,b,c,d,q1..q7}-results.json, pan279*-run.log, analyze279-results.txt, max279-results.txt, warmup279-results.txt, clock279-results.txt, head279-analysis.{py,txt}, volkey279-preview-run{1..8}.json, volkey279-analyze-run{1..8}.txt, volkey279-run{1..8}.out, kfvol279-xcheck-results-run{1..4}.json, kfvol279-analyze-run{1..4}.txt, kfvol279-run{1..4}.out, render279-results.json, render279-vk-results.json, render279-kfvol-xcheck-results.json, probe279-{rvk,kfvol}.json, raf279-probe-results.json, profile279-results.json, verify279-out.txt, ref278/}` + `round279-p2-postfix/{measure279pf-ab-results-run{1..4}.json, render279pf-duck-results.json, render279pf-1clip-results.json, preview279pf-results.json}`.
