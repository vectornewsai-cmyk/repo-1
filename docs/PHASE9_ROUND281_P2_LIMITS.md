# PHASE9_ROUND281_P2_LIMITS — P2-281 (tone / VID / vid head / volkey / W1' / đồng hồ / probe / postfix — BUNDLE DtJ4oPfW KHÔNG ĐỔI, KHE SAU DECODE GO, REBOOT GIỮA ĐỢT)

Đợt 281 mở 02:35:51Z 12/12/2026 (09:35:51 +07); FREEZE ~04:35:51Z; hạn cứng 05:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối, gate-check `|| exit 1` ngay trước lần ghi LIMITS cuối + .done (bài học F-280-P2-1).

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-280 (§14.2 (i)(q), agg `docs/PHASE9_ROUND280_LIMITS.md`, KHÔNG SẠCH, chuỗi sạch dừng #52):** tone ĐẠT max 0,049230 dB trên bundle mới DtJ4oPfW, chuỗi 33→34, biên 0,005770 dB; VID 0/28 max 0,070024 dB; vid head 1/4 SẠCH max |head| 0,211876 dB, chuỗi 4/4 GIỮ 0; volkey v2 8/8 max 0,165 dB; W1' 4/4 max 0,0312 dB, chuỗi ≤0,0315 dB 1→2 (sát bar 0,0003 dB); W1-head spike không tái phát đợt 17; đồng hồ KHÔNG ĐẠT chuẩn (ii) 2/44, trigger (f)-266 VẪN KÍCH HOẠT đợt 6 liên tiếp, chuẩn (ii) GIỮ NGUYÊN; probe 60,1/60,1 fps; postfix sạch ×4, chuỗi 15→16; F-280-P2-1 TÍNH (P2-280 ghi LIMITS + .done trong cửa W1), chuỗi 0-vi-phạm 1→0; (q) parent-280 = 93. Nhiệm vụ (q)-280 cho P2-281: tone + đồng hồ 2/44 + vid head 1/4 + kfvol chuỗi 2 sát bar; gate-check ngay trước lần ghi LIMITS cuối.
- **Boot: đổi TRƯỚC khi đợt mở VÀ một lần GIỮA đợt.** Mở đợt: boot `af33f0dc-9e15-49fc-b835-2fa70720de9f`, uptime -s 02:35:06Z (45 s trước khi đợt mở; khả năng #273/reboot #92 theo brief). **Reboot giữa đợt 03:11:46Z** → boot `7b3f9312-19cc-42e9-8785-934d0c16a00c` (khả năng #274/reboot #93 — T10/parent phán), giết waiter P2 + /tmp; kit trên đĩa còn nguyên, P2 relaunch waiter 03:12:44Z và đo nặng trọn vẹn sau GO trên boot mới; kiểm lại sau đo: boot_id + uptime không đổi.
- **Bundle KHÔNG ĐỔI cả đợt: `index-DtJ4oPfW.js` (1.863.147 B, md5 `9f3ebdd67c10a3b3dff20269aeecd1ca`)** — waiter thấy từ 02:37:22Z, P1-281 .done 03:46:34Z bundle vẫn DtJ4oPfW, kiểm lại sau đo không đổi. Mọi phép đo P2 trên DtJ4oPfW (pan JSON ghi `bundleName=index-DtJ4oPfW.js` cả 11 pass; volkey/profile cùng bundle). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269–280); `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–280).
- **DECODE-281 (P3-281 là thẩm quyền):** marker lên giữa 02:44:08–02:44:53Z (waiter P2 poll 45 s thấy 02:44:53Z; mtime marker 02:47:41Z — có thể marker được chạm lại theo pha S1; marker ở hidden_files + repo-1), reboot 03:11:46Z giữa cửa, **GO: marker dọn giữa 03:19:30–03:20:15Z** (waiter thấy 03:20:15Z). **P2 KHÔNG đo/ghi kit/repo trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 02:37–02:38Z trước marker; trong cửa chỉ waiter ghi log /tmp + soạn driver /tmp — không ghi kit/repo).
- **W1-281: KHÔNG cửa nào chồng lúc P2 đo.** Gate CLEAR trước từng run 03:20–03:53Z (gate281.sh 10 đường marker, `|| exit 1` thật theo brief); watcher `*-watch.log` trong /tmp/round281-p2: 0 file (không marker nào hiện trong bất kỳ run nặng nào). Gate-check ngay trước lần ghi LIMITS cuối + paths + .done (bài học F-280-P2-1). T4/parent phán W1/yên #145.
- **Kit:** `hidden_files/round281-p2/` + `round281-p2-postfix/`, copy từ kit 280 (loại `ref279/`/`ref279pf/` + trace zip cũ), dữ kiện 280 chuyển vào `ref280/` (86 file — `verify280-out.txt` không có trên đĩa, chỉ còn `verify280.err`; ghi trung thực) + `ref280pf/` (16 file), rename digit-safe 280→281 (35 file rename, sed 33 file code 340 chỗ; 0 file code còn "280" ngoài ref280 — kiểm `grep -P`). `gate281.sh` 10 đường marker. Waiter `wait281-p2.sh` chạy 02:37:22Z, reboot giết, relaunch 03:12:44Z, ghi chuyển trạng thái bundle/DECODE/P1 ở trên (timeout waiter 04:00Z).
- **Verification kit: KHỚP 6/6** trên dữ kiện 280 thật (chạy 02:37–02:38Z, gate CLEAR, trước DECODE; dữ kiện 280 stage dưới tên 281 rồi dọn, riêng `out/rvk280.wav` copy → `rvk281.wav` cho volkey-analyze): (1) analyze tone 0,049 / vid 0,070 / dropout thực [0,0,0,0]; (2) max tone 0,049230 / vid 0,070024 gồm cửa sổ đầu 0,049230/0,211876; (3) warmup head a −0,211876 / b −0,003666 / c −0,119049 / d −0,128403; (4) clock 2/44, diff +0,036 (min −0,042 / max +0,131); (5) volkey run2 v2 max 0,147; (6) kfvol run2 W1' v2 +0,0194/−0,0312, W1-head v2 −0,0700/−0,0505. Bằng chứng: `round281-p2/verify281-out.txt` 36.228 B, 457 dòng, 6 section, verify281.err 0 B.
- **Kỷ luật gate: gate-check `|| exit 1` thật sự NGAY TRƯỚC MỖI lần ghi/chạy** — setup/verify (02:37–02:38Z, trước DECODE), render + 11 pan + analyze/max/warmup/clock/head + render-vk/kfvol + probe + volkey ×8 + kfvol ×4 + postfix ×4/duck/1clip/preview + probe/profile/tsc (03:20–03:53Z, sau GO) đều kiểm gate trước từng run + copy kết quả ngay sau mỗi run; lần ghi LIMITS cuối + paths + .done cũng gate-check ngay trước từng ghi. **Gate không đỏ lần nào trong lúc P2 đo/nộp; 0 ứng viên chồng cửa DECODE/W1.**

## §1. Verdict — ĐO MỚI 281 (parent quyết FINAL ở §14.2-281)

- **Tone: ĐẠT — max 0,052710 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **34 → 35**. Biên tới ngưỡng 0,002290 dB (280: 0,005770 — hẹp hơn rõ; max cao nhất các đợt gần đây nhưng vẫn dưới điều kiện đo sâu gain smoothing >0,053 dB nên không đo sâu). Bundle DtJ4oPfW không đổi, `audioEngine.ts` không đổi. Tone gồm cửa sổ đầu = 0,052710 dB (không đổi — head tone sạch cả 4 pass, max |head tone| 0,022393 dB).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,084784 dB** (pass b, +0,5 R) — cao hơn 280 (0,070024) 0,014760 dB, biên tới giới hạn 0,035 dB.
- **Vid head: 1/4 SẠCH, max |head| 0,225754 dB** (a +0,029728 / b −0,186670 / c −0,225754 / d −0,087062; ngưỡng sạch 0,05 dB) — chuỗi 4/4 **GIỮ 0**, đợt thứ ba liên tiếp 1/4. Cơ chế lag-ct tái xác nhận: pass a sạch duy nhất mean ct cửa sổ đầu 0,471 s (warmup 291 frame, rAF vid-case 43,3 fps); b/c/d mean ct 0,267/0,277/0,330 s → nổ.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,159 dB** (run8) — thấp hơn max 280 (0,165). Lag-fit 37–39 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0304 dB** (run1 R). **Chuỗi ≤0,0315 dB: 2 → 3** (cả 4 run ≤0,0315, run1 cách bar 0,0011 dB). `probe281-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 18.** Max 0,1683 dB (run2 v2), xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (280: 2/44; 279: 4/44; 278: 2/44), **trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)** — đợt thứ 7 liên tiếp trong vùng trigger, lần đầu 0/44. rAF trung bình từng pass 30,5–41,9 fps; warmup 171–291 frame, 0/11 pass ≥300 (280: 0/11). Diff trung bình +0,067 (min −0,012 / max +0,177). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 602 frame/10,016 s, loaded 602/10,016 s, gap max 16,8 ms cả hai, load1 2,73) — khớp tuyệt đối baseline 273–280, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 60,1 fps loaded (0 longtask, gap max 16,8 ms), load1 2,06, bundle DtJ4oPfW** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–280 cả 4 run), start_time 0,978, PSNR inf. Chuỗi sạch đề xuất **16 → 17**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp 280 từng số ở lưới 2 số); preview đa-lá max |Δ| aligned 0,0140 dB, warmup-throwaway 326 frame.
- **tsc: exit 0** lúc 03:53:48Z (từ `apps/web`, bundle DtJ4oPfW).
- **P2: 0 F mới tự nhận; 0 file kit/repo trong cửa DECODE; 0 ứng viên chồng cửa W1 (gate CLEAR đầu mọi run + ngay trước ghi LIMITS/.done, 0 watch-log).**

## §2. Tone / VID / vid head (pan a–d 03:21:26–03:25:42Z; q1–q7 03:25:42–03:32:24Z; UI PASS mọi pass, bundle DtJ4oPfW)

### §2.1 Tone — max 0,052710 dB, 0/56 ĐẠT — SÁT NGƯỠNG HƠN

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | **0,052710** | mp3 −0,5 R | 1,12 | 291 |
| b | 0,048279 | mp3 −0,5 L | 0,62 | 195 |
| c | 0,046970 | wav −0,5 R | 0,39 | 216 |
| d | 0,046325 | mp3 −0,5 L | 6,79 | 192 |

- Max toàn đợt **0,052710 dB** (pass a). Cụm 4 pass 0,0463–0,0527. Biên tới ngưỡng 0,055 dB là **0,002290 dB** — hẹp nhất gần đây (280: 0,005770), nhưng vẫn dưới điều kiện đo sâu >0,053 dB (0,052710 < 0,053) nên không đo sâu gain smoothing theo luật đứng; parent quyết có hạ điều kiện đo sâu hay không.
- Bundle DtJ4oPfW không đổi (audioEngine `4cc961dd`): tone không hồi quy qua ngưỡng; không kết luận nhân quả từ bundle.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,084784 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,025697 | +0,0 L | 1,12 |
| b | **0,084784** | +0,5 R | 0,62 |
| c | 0,039207 | −0,5 R | 0,39 |
| d | 0,055112 | +0,5 L | 6,79 |

- Cao hơn 280 (0,070024); biên tới giới hạn 0,035 dB. VID gồm cửa sổ đầu = 0,225754 dB (head pass c — xem §2.3, không phải verdict VID ngoài cửa sổ đầu). Kết luận đứng giữ nguyên: VID là nhiễu pass theo nhịp rAF.

### §2.3 Vid head — 1/4 SẠCH, chuỗi 4/4 GIỮ 0 + cơ chế lag-ct tái xác nhận

| pass | head (dB) | load1 | warmup | rAF vid-case (fps) | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|---|
| a | +0,029728 | 1,12 | 291 | 43,3 | 0,471 |
| b | −0,186670 | 0,62 | 195 | 32,4 | 0,267 |
| c | −0,225754 | 0,39 | 216 | 31,7 | 0,277 |
| d | −0,087062 | 6,79 | 192 | 39,8 | 0,330 |

- Max |head| **0,225754 dB** (pass c) — chỉ a sạch, chuỗi **GIỮ 0**, đợt thứ ba liên tiếp 1/4 (279, 280, 281).
- **Cơ chế lag-ct tái xác nhận độc lập đợt này** (`head281-analysis.py/.txt`, so 280 vs 281): mean ct cửa sổ đầu 281 b/c/d = 0,267/0,277/0,330 s → head −0,187/−0,226/−0,087 dB; a mean ct 0,471 s → +0,030 dB sạch; ngưỡng thực nghiệm mean ct ≳0,37 s thì sạch qua 12 pass 279–281 (pass sạch: 279d 0,391, 280b 0,371, 281a 0,471). rAF vid-case thấp (31,7–39,8 fps ở b/c/d) là gốc lag; load1 không giải thích một mình (c load1 0,39 vẫn nổ −0,226). Chuẩn đo giữ nguyên theo brief, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [1,2,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (volkey 03:32:49–03:48:38Z; kfvol 03:48:39–03:50:32Z; bundle DtJ4oPfW, gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,159 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 3.803 | 199,4 | 0,148 | 39 | 0,041 |
| 2 | 4.390 | 92,5 | 0,142 | 39 | 0,038 |
| 3 | 4.812 | 76,9 | 0,157 | 37 | 0,019 |
| 4 | 4.966 | 93,5 | 0,154 | 38 | 0,023 |
| 5 | 4.110 | 109,7 | 0,147 | 38 | 0,031 |
| 6 | 4.544 | 68,3 | 0,152 | 38 | 0,030 |
| 7 | 4.628 | 102,1 | 0,156 | 38 | 0,025 |
| 8 | 5.358 | 49,8 | **0,159** | 37 | 0,018 |

- Max v2 **0,159 dB** (run8) — **8/8 ĐẠT**, thấp hơn max 280 (0,165). Lag-fit 37–39 ms.
- `probe281-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk281.mp4`).
- 0 file `*-watch.log`.

### §3.2 Kfvol / W1' — 4/4 ĐẠT, chuỗi ≤0,0315 dB 2 → 3

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) |
|---|---|---|---|
| 1 | +0,0178 / **−0,0304** | −0,1675 / −0,1534 | 0,0844 |
| 2 | +0,0194 / −0,0260 | −0,1683 / −0,1616 | 0,0637 |
| 3 | +0,0176 / −0,0296 | +0,0074 / +0,0170 | 0,0244 |
| 4 | +0,0177 / −0,0294 | −0,1635 / −0,1501 | 0,0562 |

- **W1' max 0,0304 dB (run1 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0186). Cả 4 run ≤0,0315 dB — **chuỗi ≤0,0315 dB 2 → 3** (run1 cách bar 0,0011 dB; parent quyết FINAL).
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 18.** Max 0,1683 dB (run2).
- Ramp R1 (chẩn đoán): run1 +0,1684/−0,0389; run2 −0,0238/−0,2203; run3 +0,1129/−0,0964; run4 −0,1045/−0,3087.
- `probe281-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 0/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT (pan a–d + q1–q7, 03:21:26–03:32:24Z, UI PASS mọi pass)

| pass | case ≥0,90× | warmup | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|---|
| a | 0/4 | 291 | 1,12 | 36,9 | +0,033 |
| b | 0/4 | 195 | 0,62 | 31,5 | +0,088 |
| c | 0/4 | 216 | 0,39 | 33,9 | +0,089 |
| d | 0/4 | 192 | 6,79 | 39,3 | +0,139 |
| q1 | 0/4 | 177 | 11,40 | 32,9 | +0,041 |
| q2 | 0/4 | 171 | 12,85 | 31,0 | +0,013 |
| q3 | 0/4 | 177 | 9,87 | 30,5 | +0,064 |
| q4 | 0/4 | 184 | 4,93 | 35,2 | +0,046 |
| q5 | 0/4 | 217 | 3,33 | 35,2 | +0,088 |
| q6 | 0/4 | 214 | 1,55 | 41,9 | +0,060 |
| q7 | 0/4 | 216 | 0,97 | 38,0 | +0,076 |

- **Tổng 0/44 case ≥0,90×** — kém hơn 280 (2/44), lần đầu 0/44. **Trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)**, đợt thứ 7 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0. Case cao nhất q6 vid 0,73× (rAF 48,1 fps) — vẫn xa 0,90×, tái xác nhận đồng hồ = nhịp rAF.
- **Điều kiện đo:** khe sau DECODE GO ~03:20Z trên boot mới sau reboot 03:11:46Z, không W1 chồng — load1 đầu pass 0,39–12,85 và rAF chỉ 30,5–41,9 fps. Warmup 171–291, 0/11 ≥300.
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,067**, min −0,012 / max +0,177 (280: +0,036; 279: +0,037). Chi tiết ct/wall: a 0,53/0,53/0,60/0,67×; b 0,43/0,43/0,44/0,45×; c 0,50/0,52/0,43/0,45×; d 0,54/0,49/0,54/0,49×; q1 0,51/0,49/0,53/0,50×; q2 0,49/0,52/0,50/0,50×; q3 0,44/0,45/0,45/0,44×; q4 0,52/0,53/0,54/0,58×; q5 0,48/0,52/0,53/0,48×; q6 0,52/0,64/0,66/0,73×; q7 0,56/0,54/0,61/0,52×. Chi tiết rAF từng case trong `clock281-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên (272–281 tái xác nhận). App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (03:52:24–03:52:47Z, load1 2,73)

- Idle 602 frame/10,016 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 602/10,016 s = **60,1 fps** (max 16,8 ms) — khớp tuyệt đối baseline 273–280. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/60,1 fps, 0 longtask (03:52:47–03:53:24Z, load1 2,06, bundle DtJ4oPfW)

- **60,1 fps** idle (721 frame/12,000 s, 0 longtask, gap max 16,8 ms); loaded 723 frame/12,034 s = **60,1 fps**, 0 longtask, gap max 16,8 ms; gap p99 16,8 ms cả hai. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — SẠCH ×4 + ducking + 1-clip + preview đa-lá (mix1–mix4 03:50:34–03:51:49Z; duck/1clip/preview 03:51:49–03:52:24Z)

- **AB flat240/nested240 4/4 byte-identical:** wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` (khớp 269–280 cả 4 run); start_time 0,978 cả hai; PSNR inf. Chuỗi sạch đề xuất **16 → 17**. Gate CLEAR trước từng lần, copy results → runN ngay sau mỗi lần; 0 watch-log.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–280); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp 280 từng số ở lưới 2 số thập phân); [5,75–6,00) null.
- **Preview đa-lá (bundle DtJ4oPfW):** max |Δ| aligned **0,0140 dB** (280: 0,0135); warmup-throwaway 326 frame; raw max 2,9166 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 03:20:52–03:21:26Z (gate CLEAR): RMS khớp 263–280 — pm1 L −27,11; pm0.5 L −27,82 / R −35,48; p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 03:53:48Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng)

- **DECODE-281 (P3):** marker lên giữa 02:44:08–02:44:53Z (mtime 02:47:41Z), reboot 03:11:46Z giữa cửa, GO giữa 03:19:30–03:20:15Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file kit/repo trong cửa DECODE.**
- **W1-281 (T4): không cửa nào chồng lúc P2 đo/nộp** — gate CLEAR đầu mọi run 03:20–03:53Z + ngay trước ghi LIMITS/paths/.done, 0 watch-log. P2 không tự phán W1/yên #145.
- **Reboot: 1 lần giữa đợt 03:11:46Z** — boot mở đợt af33f0dc… (02:35:06Z) → 7b3f9312…; waiter P2 chết theo reboot, relaunch 03:12:44Z; đo nặng trọn vẹn sau GO trên boot mới, boot giữ nguyên tới lúc đóng; số thứ tự boot/reboot do T10/parent phán.
- **Đã nộp .done lúc P2 đóng:** P1, P3, P4, T01, T1, T2, T56, T5, T7, T8 (10 lane). Chưa thấy .done: T4, T9, T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 280 thật (§0) — `verify281-out.txt` 36.228 B / 457 dòng.
- **Thiếu sót trung thực:** (1) Tone max 0,052710 dB sát ngưỡng (biên 0,002290 dB, hẹp nhất gần đây; vẫn dưới điều kiện đo sâu >0,053). (2) Vid head 1/4 SẠCH đợt thứ ba liên tiếp, max |head| 0,225754 dB, chuỗi 4/4 GIỮ 0 — cơ chế lag-ct (mean ct 0,267–0,330 s ở pass nổ). (3) Đồng hồ 0/44, trigger (f)-266 vẫn kích hoạt đợt 7 liên tiếp, lần đầu 0/44. (4) VID max 0,084784 dB cao hơn 280. (5) `verify280-out.txt` không có trên đĩa khi dựng kit (chỉ còn verify280.err) — ref280 vì vậy 86 file thay vì 87.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 282 (parent quyết FINAL ở §14.2-281)

1. **Tone: chuỗi 34 → 35** (ĐẠT 0/56, max 0,052710 dB trên DtJ4oPfW, biên 0,002290 dB — sát; parent quyết điều kiện đo sâu >0,053).
2. **VID: 0,084784 dB (0/28 ĐẠT, biên 0,035 dB). Vid head 1/4 SẠCH đợt 3 liên tiếp, max |head| 0,225754 — chuỗi 4/4 GIỮ 0; cơ chế lag-ct §2.3 (mean ct cửa sổ đầu 0,267–0,330 s ở pass nổ vs 0,471 s pass sạch).**
3. **Volkey v2: 8/8 ĐẠT (max 0,159 dB). W1': 4/4 ĐẠT, chuỗi ≤0,0315 dB 2 → 3 (max 0,0304). W1-head spike không tái phát đợt 18 (max 0,1683 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 0/44 + trigger (f)-266 VẪN KÍCH HOẠT đợt 7; diff +0,067; probe baseline 60,1 fps giữ nguyên; app 60,1/60,1 fps. Parent quyết lịch đo 282; P2 giữ mục chuẩn §4 + probe.**
5. **Postfix: SẠCH ×4, chuỗi 16 → 17.** Ducking khớp tuyệt đối; 1-clip đuôi khớp 280; preview đa-lá aligned 0,0140 dB.
6. **DECODE GO ~03:20Z; reboot giữa đợt 03:11:46Z (af33f0dc… → 7b3f9312…); W1 không chồng P2 — số DECODE/W1/yên do T10/parent.**
7. **P2: 0 F mới tự nhận; 0 file kit/repo trong cửa DECODE; 0 ứng viên chồng W1; gate-check ngay trước ghi LIMITS/.done; tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 281 (kit, xem `paths-loop/phase9-round281-p2.txt`):** `round281-p2/{pan281{a,b,c,d,q1..q7}-results.json, pan281*-run.log, analyze281-results.txt, max281-results.txt, warmup281-results.txt, clock281-results.txt, head281-analysis.{py,txt}, volkey281-preview-run{1..8}.json, volkey281-analyze-run{1..8}.txt, volkey281-run{1..8}.out, kfvol281-xcheck-results-run{1..4}.json, kfvol281-analyze-run{1..4}.txt, kfvol281-run{1..4}.out, render281-results.json, render281-vk-results.json, render281-kfvol-xcheck-results.json, probe281-{rvk,kfvol}.json, raf281-probe-results.json, profile281-results.json, verify281-out.txt, ref280/}` + `round281-p2-postfix/{measure281pf-ab-results-run{1..4}.json, render281pf-duck-results.json, render281pf-1clip-results.json, preview281pf-results.json}`.
