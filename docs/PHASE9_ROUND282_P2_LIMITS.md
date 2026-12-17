# PHASE9_ROUND282_P2_LIMITS — P2-282 (tone / VID / vid head / volkey / W1' / đồng hồ / probe / postfix — BUNDLE MỚI DXaPSjKo, KHE SAU DECODE GO)

Đợt 282 mở 05:35:51Z 12/12/2026 (12:35:51 +07); FREEZE ~07:35:51Z; hạn cứng 08:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối, gate-check `|| exit 1` thật ngay trước từng lần ghi (bài học F-280-P2-1: gate-check báo BLOCKED mà ghi vẫn chạy = vi phạm).

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 281 (aggregate `docs/PHASE9_ROUND281_LIMITS.md` §14.1 + (q); §14.2 còn TRỐNG khi P2-282 đọc lúc mở đợt — chờ parent):** tone ĐẠT max 0,052710 dB trên bundle DtJ4oPfW, chuỗi đề xuất 34→35, biên 0,002290 dB sát ngưỡng; VID 0/28 max 0,084784 dB; vid head 1/4 SẠCH max |head| 0,225754 dB (lần thứ ba liên tiếp 1/4), chuỗi 4/4 GIỮ 0; volkey v2 8/8 max 0,159 dB; W1' 4/4 max 0,0304 dB, chuỗi ≤0,0315 dB 2→3; W1-head spike không tái phát đợt 18; đồng hồ KHÔNG ĐẠT chuẩn (ii) 0/44, trigger (f)-266 VẪN KÍCH HOẠT đợt 7 liên tiếp, chuẩn (ii) GIỮ NGUYÊN; probe 60,1/60,1 fps; postfix sạch ×4, chuỗi 16→17; (q) T10-281 = 94 → parent-281 = 95 đề xuất. Nhiệm vụ (q)-281 cho P2-282: tone (biên sát) + đồng hồ (trigger vẫn kích hoạt, 0/44) + probe rAF + vid head 1/4 + kfvol chuỗi 3; gate-check ngay trước lần ghi LIMITS cuối.
- **Boot: đổi TRƯỚC khi đợt mở, giữ nguyên suốt đợt.** Boot `7b13ed33-1a54-44d1-8d40-53171bbbfcc9`, uptime -s 05:30:43Z (5m08s trước khi đợt mở; khả năng #275/reboot #94 theo brief — T10/parent phán). Kiểm lại sau đo: boot_id + uptime không đổi, 0 reboot giữa đợt.
- **Bundle ĐỔI giữa đợt, trước DECODE:** mở đợt `index-DtJ4oPfW.js` (md5 `9f3ebdd6…`, bundle 280–281); waiter P2 thấy flip **05:40:41Z → `index-DXaPSjKo.js` (1.863.178 B, md5 `d756f41b60a599b2ae99c1e1791aceb3`)**; P1-282 .done xuất hiện 06:46:05Z bundle vẫn DXaPSjKo; kiểm lại sau đo không đổi. **Mọi phép đo P2 trên DXaPSjKo** (pan JSON ghi `bundleName=index-DXaPSjKo.js` cả 11 pass; profile cùng bundle). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269–281); `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–281).
- **DECODE-282 (P3-282 là thẩm quyền):** marker lên giữa 05:42:12–05:42:57Z (waiter P2 poll 45 s thấy 05:42:57Z; marker ở hidden_files + repo-1), **GO: marker dọn giữa 06:22:01–06:22:46Z** (waiter thấy 06:22:46Z). **P2 KHÔNG đo/ghi kit/repo trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 05:36–05:37Z trước marker; trong cửa chỉ waiter ghi log /tmp — không ghi kit/repo).
- **W1-282: KHÔNG cửa nào chồng lúc P2 đo.** Gate CLEAR trước từng run 06:23–06:57Z (gate282.sh 10 đường marker, `|| exit 1` thật); watcher `*-watch.log` trong /tmp/round282-p2: 0 file (không marker nào hiện trong bất kỳ run nặng nào). Gate-check ngay trước lần ghi LIMITS cuối + paths + .done. T4/parent phán W1/yên #146.
- **Kit:** `hidden_files/round282-p2/` + `round282-p2-postfix/`, copy từ kit 281 (loại `ref280/`/`ref280pf/` + trace zip cũ), dữ kiện 281 chuyển vào `ref281/` (86 file) + `ref281pf/` (16 file), rename digit-safe 281→282 (29+7 file rename, sed 27+6 file code 299+41 chỗ; 0 file code còn "281" ngoài ref281 — kiểm `grep`; riêng `head282-analysis.py` sửa tay ref280→ref281). `gate282.sh` 10 đường marker. Waiter `wait282-p2.sh` chạy 05:37:41Z, ghi chuyển trạng thái bundle/DECODE/P1 ở trên, thoát 06:46:05Z khi P1 .done.
- **Verification kit: KHỚP 6/6** trên dữ kiện 281 thật (chạy 05:37Z, gate CLEAR, trước DECODE; dữ kiện 281 stage dưới tên 282 rồi dọn, riêng `out/rvk281.wav` copy → `rvk282.wav` cho volkey-analyze): (1) analyze tone 0,053 / vid 0,085, dropout thực [0,0,0,0]; (2) max tone 0,052710 / vid 0,084784 gồm cửa sổ đầu 0,052710/0,225754; (3) warmup head a +0,029728 / b −0,186670 / c −0,225754 / d −0,087062; (4) clock 0/44, diff +0,067 (min −0,012 / max +0,177); (5) volkey run2 v2 max 0,142; (6) kfvol run2 W1' v2 +0,0194/−0,0260, W1-head v2 −0,1683/−0,1616. Bằng chứng: `round282-p2/verify282-out.txt` 36.300 B, 6 section.
- **Kỷ luật gate: gate-check `|| exit 1` thật sự NGAY TRƯỚC MỖI lần ghi/chạy** — setup/verify (05:36–05:37Z, trước DECODE), render + 11 pan + analyze/max/warmup/clock/head + render-vk/kfvol + probe + volkey ×8 + kfvol ×4 + postfix ×4/duck/1clip/preview + probe/profile/tsc (06:23–06:57Z, sau GO) đều kiểm gate trước từng run + copy kết quả ngay sau mỗi run; lần ghi LIMITS cuối + paths + .done cũng gate-check ngay trước từng ghi. **Gate không đỏ lần nào trong lúc P2 đo/nộp; 0 ứng viên chồng cửa DECODE/W1.**

## §1. Verdict — ĐO MỚI 282 (parent quyết FINAL ở §14.2-282)

- **Tone: ĐẠT — max 0,049028 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle MỚI DXaPSjKo. Chuỗi đề xuất **35 → 36**. Biên tới ngưỡng 0,005972 dB (281: 0,002290 — rộng lại rõ, hết sát ngưỡng; dưới điều kiện đo sâu >0,053 dB nên không đo sâu). `audioEngine.ts` không đổi. Tone gồm cửa sổ đầu = 0,049028 dB (không đổi — head tone sạch cả 4 pass, max |head tone| 0,023399 dB).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,054430 dB** (pass d, +0,0 L) — thấp hơn 281 (0,084784) 0,030354 dB, biên tới giới hạn 0,066 dB.
- **Vid head: 1/4 SẠCH, max |head| 0,328853 dB** (a −0,005202 / b −0,131898 / c −0,328853 / d −0,052952; ngưỡng sạch 0,05 dB) — chuỗi 4/4 **GIỮ 0**, đợt thứ tư liên tiếp 1/4. Cơ chế lag-ct tái xác nhận: pass a sạch duy nhất mean ct cửa sổ đầu 0,606 s (warmup 258 frame, rAF vid-case 51,9 fps); b/c/d mean ct 0,323/0,276/0,333 s → nổ (d chỉ vượt ngưỡng 0,002952 dB).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** (run4 + run8) — cao hơn max 281 (0,159) 0,003 dB. Lag-fit 37–38 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0260 dB** (run4 R; run1 R 0,0258). **Chuỗi ≤0,0315 dB: 3 → 4** (cả 4 run ≤0,0315, run tệ nhất cách bar 0,0055 dB). `probe282-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 19.** Max 0,1672 dB (run3 v2), xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (281: 0/44; 280: 2/44; 279: 4/44), **trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)** — đợt thứ 8 liên tiếp trong vùng trigger, lần thứ hai liên tiếp 0/44. rAF trung bình từng pass 33,4–49,7 fps; warmup 181–287 frame, 0/11 pass ≥300 (281: 0/11). Diff trung bình +0,042 (min −0,058 / max +0,144). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 601 frame/10,000 s, loaded 602/10,016 s, gap max 16,8 ms cả hai, load1 2,19) — khớp baseline 273–281, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 59,3 fps loaded (0 longtask, gap max 66,7 ms — một gap đơn), load1 1,85, bundle DXaPSjKo** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–281 cả 4 run), start_time 0,978, PSNR inf. Chuỗi sạch đề xuất **17 → 18**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp 281 từng số ở lưới 2 số); preview đa-lá max |Δ| aligned 0,0137 dB, warmup-throwaway 327 frame.
- **tsc: exit 0** lúc 06:57:13Z (từ `apps/web`, bundle DXaPSjKo).
- **P2: 0 F mới tự nhận; 0 file kit/repo trong cửa DECODE; 0 ứng viên chồng cửa W1 (gate CLEAR đầu mọi run + ngay trước ghi LIMITS/.done, 0 watch-log).**

## §2. Tone / VID / vid head (pan a–d 06:23:21–06:27:14Z; q1–q7 06:27:14–06:33:59Z; UI PASS mọi pass, bundle DXaPSjKo)

### §2.1 Tone — max 0,049028 dB, 0/56 ĐẠT — BIÊN RỘNG LẠI

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | 0,046619 | mp3 −0,5 L | 1,39 | 258 |
| b | 0,044072 | wav −0,5 L | 2,01 | 181 |
| c | 0,047414 | mp3 −0,5 R | 0,97 | 225 |
| d | **0,049028** | mp3 −0,5 L | 0,69 | 227 |

- Max toàn đợt **0,049028 dB** (pass d). Cụm 4 pass 0,0441–0,0490. Biên tới ngưỡng 0,055 dB là **0,005972 dB** — rộng lại so với 281 (0,002290, sát nhất gần đây); dưới điều kiện đo sâu >0,053 dB nên không đo sâu gain smoothing theo luật đứng.
- Bundle DXaPSjKo mới (audioEngine `4cc961dd` không đổi): tone không hồi quy; không kết luận nhân quả từ bundle.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,054430 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,044849 | −0,5 R | 1,39 |
| b | 0,053751 | +0,0 R | 2,01 |
| c | 0,032614 | +0,5 R | 0,97 |
| d | **0,054430** | +0,0 L | 0,69 |

- Thấp hơn 281 (0,084784); biên tới giới hạn 0,066 dB. VID gồm cửa sổ đầu = 0,328853 dB (head pass c — xem §2.3, không phải verdict VID ngoài cửa sổ đầu). Kết luận đứng giữ nguyên: VID là nhiễu pass theo nhịp rAF.

### §2.3 Vid head — 1/4 SẠCH lần thứ tư liên tiếp, chuỗi 4/4 GIỮ 0 + cơ chế lag-ct tái xác nhận

| pass | head (dB) | load1 | warmup | rAF vid-case (fps) | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|---|
| a | −0,005202 | 1,39 | 258 | 51,9 | 0,606 |
| b | −0,131898 | 2,01 | 181 | 33,7 | 0,323 |
| c | −0,328853 | 0,97 | 225 | 33,2 | 0,276 |
| d | −0,052952 | 0,69 | 227 | 38,2 | 0,333 |

- Max |head| **0,328853 dB** (pass c) — chỉ a sạch, chuỗi **GIỮ 0**, đợt thứ tư liên tiếp 1/4 (279, 280, 281, 282). Pass d −0,052952 chỉ vượt ngưỡng sạch 0,002952 dB.
- **Cơ chế lag-ct tái xác nhận độc lập đợt này** (`head282-analysis.py/.txt`, so 281 vs 282): mean ct cửa sổ đầu 282 b/c/d = 0,323/0,276/0,333 s → head −0,132/−0,329/−0,053 dB; a mean ct 0,606 s → −0,005 dB sạch; ngưỡng thực nghiệm mean ct ≳0,37 s thì sạch qua 16 pass 279–282 (pass sạch: 279d 0,391, 280b 0,371, 281a 0,471, 282a 0,606; pass nổ cao nhất 282d 0,333). rAF vid-case thấp (33,2–38,2 fps ở b/c/d) là gốc lag; load1 không giải thích một mình (c load1 0,97 vẫn nổ −0,329, d load1 0,69 nổ nhẹ). Chuẩn đo giữ nguyên theo brief, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [1,1,0,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (volkey 06:34:53–06:50:19Z; kfvol 06:50:21–06:52:45Z; bundle DXaPSjKo, gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,162 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 3.478 | 104,2 | 0,154 | 38 | 0,027 |
| 2 | 3.547 | 86,9 | 0,149 | 37 | 0,026 |
| 3 | 4.861 | 111,5 | 0,159 | 38 | 0,026 |
| 4 | 4.901 | 39,2 | **0,162** | 37 | 0,019 |
| 5 | 4.945 | 32,1 | 0,160 | 38 | 0,018 |
| 6 | 5.397 | 36,1 | 0,161 | 37 | 0,021 |
| 7 | 5.399 | 83,0 | 0,159 | 37 | 0,021 |
| 8 | 5.227 | 42,3 | **0,162** | 37 | 0,021 |

- Max v2 **0,162 dB** (run4 + run8) — **8/8 ĐẠT**, cao hơn max 281 (0,159) 0,003 dB. Lag-fit 37–38 ms.
- `probe282-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk282.mp4`).
- 0 file `*-watch.log`.

### §3.2 Kfvol / W1' — 4/4 ĐẠT, chuỗi ≤0,0315 dB 3 → 4

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) |
|---|---|---|---|
| 1 | +0,0235 / −0,0258 | −0,0208 / −0,0134 | 0,0260 |
| 2 | +0,0178 / −0,0257 | −0,0138 / −0,0068 | 0,0264 |
| 3 | +0,0189 / −0,0243 | −0,1672 / −0,1668 | 0,0733 |
| 4 | +0,0187 / **−0,0260** | −0,1311 / −0,1196 | 0,0621 |

- **W1' max 0,0260 dB (run4 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0230). Cả 4 run ≤0,0315 dB — **chuỗi ≤0,0315 dB 3 → 4** (run tệ nhất cách bar 0,0055 dB; parent quyết FINAL).
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 19.** Max 0,1672 dB (run3); run1/run2 head gần 0 (−0,021/−0,014).
- Ramp R1 (chẩn đoán): run1 −0,0049/−0,2092; run2 +0,0151/−0,1907; run3 −0,2287/−0,4273; run4 −0,0497/−0,2453.
- `probe282-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 0/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT (pan a–d + q1–q7, 06:23:21–06:33:59Z, UI PASS mọi pass)

| pass | case ≥0,90× | warmup | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|---|
| a | 0/4 | 258 | 1,39 | 46,3 | +0,060 |
| b | 0/4 | 181 | 2,01 | 33,4 | +0,040 |
| c | 0/4 | 225 | 0,97 | 35,0 | +0,105 |
| d | 0/4 | 227 | 0,69 | 38,5 | +0,118 |
| q1 | 0/4 | 217 | 9,20 | 35,6 | +0,022 |
| q2 | 0/4 | 239 | 11,08 | 39,6 | −0,031 |
| q3 | 0/4 | 239 | 8,38 | 36,8 | −0,024 |
| q4 | 0/4 | 204 | 8,07 | 33,4 | +0,020 |
| q5 | 0/4 | 209 | 3,58 | 34,3 | +0,029 |
| q6 | 0/4 | 217 | 1,53 | 49,7 | +0,045 |
| q7 | 0/4 | 230 | 3,03 | 40,4 | +0,081 |

- **Tổng 0/44 case ≥0,90×** — bằng 281 (0/44), lần thứ hai liên tiếp 0/44. **Trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)**, đợt thứ 8 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0. Case cao nhất q6 vid 0,85× (rAF 53,9 fps) + q2 mp3 0,81× — vẫn dưới 0,90×, tái xác nhận đồng hồ = nhịp rAF.
- **Điều kiện đo:** khe sau DECODE GO ~06:22Z trên bundle mới DXaPSjKo, không W1 chồng — load1 đầu pass 0,69–11,08 và rAF chỉ 33,4–49,7 fps. Warmup 181–287, 0/11 ≥300.
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,042**, min −0,058 / max +0,144 (281: +0,067; 280: +0,036). Chi tiết ct/wall: a 0,86/0,49/0,73/0,77×; b 0,51/0,54/0,52/0,53×; c 0,51/0,47/0,46/0,46×; d 0,53/0,52/0,51/0,53×; q1 0,59/0,56/0,55/0,56×; q2 0,71/0,81/0,70/0,54×; q3 0,62/0,55/0,68/0,69×; q4 0,53/0,53/0,53/0,56×; q5 0,55/0,56/0,57/0,49×; q6 0,61/0,84/0,83/0,85×; q7 0,60/0,58/0,64/0,56×. Chi tiết rAF từng case trong `clock282-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên (272–282 tái xác nhận). App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (06:55:40–06:56:03Z, load1 2,19)

- Idle 601 frame/10,000 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 602/10,016 s = **60,1 fps** (max 16,8 ms) — khớp baseline 273–281. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/59,3 fps, 0 longtask (06:56:03–06:56:40Z, load1 1,85, bundle DXaPSjKo)

- **60,1 fps** idle (721 frame/12,000 s, 0 longtask, gap max 16,8 ms); loaded 717 frame/12,087 s = **59,3 fps**, 0 longtask, gap max 66,7 ms (một gap đơn, p99 vẫn 16,8 ms). Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — SẠCH ×4 + ducking + 1-clip + preview đa-lá (mix1–mix4 06:53:43–06:55:03Z; duck/1clip/preview 06:55:03–06:55:40Z)

- **AB flat240/nested240 4/4 byte-identical:** wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` (khớp 269–281 cả 4 run); start_time 0,978 cả hai; PSNR inf. Chuỗi sạch đề xuất **17 → 18**. Gate CLEAR trước từng lần, copy results → runN ngay sau mỗi lần; 0 watch-log.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–281); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp 281 từng số ở lưới 2 số thập phân); [5,75–6,00) null.
- **Preview đa-lá (bundle DXaPSjKo):** max |Δ| aligned **0,0137 dB** (281: 0,0140); warmup-throwaway 327 frame; raw max 2,9163 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 06:23:03–06:23:21Z (gate CLEAR): RMS khớp 263–281 — pm1 L −27,11; pm0.5 L −27,82 / R −35,48; p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 06:57:13Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng)

- **DECODE-282 (P3):** marker lên giữa 05:42:12–05:42:57Z, GO giữa 06:22:01–06:22:46Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file kit/repo trong cửa DECODE.**
- **W1-282 (T4): không cửa nào chồng lúc P2 đo/nộp** — gate CLEAR đầu mọi run 06:23–06:57Z + ngay trước ghi LIMITS/paths/.done, 0 watch-log. P2 không tự phán W1/yên #146.
- **Reboot: 0 lần giữa đợt** — boot mở đợt 7b13ed33… (05:30:43Z, khả năng #275/reboot #94 theo brief) giữ nguyên tới lúc đóng; số thứ tự boot/reboot do T10/parent phán.
- **Đã nộp .done lúc P2 đóng:** P1, P3, P4, T01, T1, T2, T5, T7, T8 (9 lane). Chưa thấy .done: T4, T56, T9, T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 281 thật (§0) — `verify282-out.txt` 36.300 B.
- **Thiếu sót trung thực:** (1) Vid head 1/4 SẠCH đợt thứ tư liên tiếp, max |head| 0,328853 dB (cao hơn 281), chuỗi 4/4 GIỮ 0 — cơ chế lag-ct (mean ct 0,276–0,333 s ở pass nổ vs 0,606 s pass sạch; pass d chỉ vượt ngưỡng 0,002952 dB). (2) Đồng hồ 0/44 lần thứ hai liên tiếp, trigger (f)-266 vẫn kích hoạt đợt 8. (3) Profile loaded 59,3 fps với một gap 66,7 ms (p99 16,8 ms, 0 longtask) — thấp hơn baseline 60,1 các đợt trước, ghi nhận không kết luận. (4) §14.2-281 còn trống khi P2-282 mở đợt — neo chuỗi lấy từ §14.1 + (q)-281 đề xuất, parent quyết FINAL.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 283 (parent quyết FINAL ở §14.2-282)

1. **Tone: chuỗi 35 → 36** (ĐẠT 0/56, max 0,049028 dB trên bundle mới DXaPSjKo, biên 0,005972 dB — hết sát ngưỡng).
2. **VID: 0,054430 dB (0/28 ĐẠT, biên 0,066 dB). Vid head 1/4 SẠCH đợt 4 liên tiếp, max |head| 0,328853 — chuỗi 4/4 GIỮ 0; cơ chế lag-ct §2.3 (mean ct cửa sổ đầu 0,276–0,333 s ở pass nổ vs 0,606 s pass sạch).**
3. **Volkey v2: 8/8 ĐẠT (max 0,162 dB). W1': 4/4 ĐẠT, chuỗi ≤0,0315 dB 3 → 4 (max 0,0260). W1-head spike không tái phát đợt 19 (max 0,1672 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 0/44 lần thứ hai liên tiếp + trigger (f)-266 VẪN KÍCH HOẠT đợt 8; diff +0,042; probe baseline 60,1 fps giữ nguyên; app 60,1/59,3 fps. Parent quyết lịch đo 283; P2 giữ mục chuẩn §4 + probe.**
5. **Postfix: SẠCH ×4, chuỗi 17 → 18.** Ducking khớp tuyệt đối; 1-clip đuôi khớp 281; preview đa-lá aligned 0,0137 dB.
6. **DECODE GO ~06:22Z; 0 reboot giữa đợt (boot 7b13ed33… từ 05:30:43Z); W1 không chồng P2 — số DECODE/W1/yên do T10/parent.**
7. **P2: 0 F mới tự nhận; 0 file kit/repo trong cửa DECODE; 0 ứng viên chồng W1; gate-check ngay trước ghi LIMITS/.done; tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 282 (kit, xem `paths-loop/phase9-round282-p2.txt`):** `round282-p2/{pan282{a,b,c,d,q1..q7}-results.json, pan282*-run.log, analyze282-results.txt, max282-results.txt, warmup282-results.txt, clock282-results.txt, head282-analysis.{py,txt}, volkey282-preview-run{1..8}.json, volkey282-analyze-run{1..8}.txt, volkey282-run{1..8}.out, kfvol282-xcheck-results-run{1..4}.json, kfvol282-analyze-run{1..4}.txt, kfvol282-run{1..4}.out, render282-results.json, render282-vk-results.json, render282-kfvol-xcheck-results.json, probe282-{rvk,kfvol}.json, raf282-probe-results.json, profile282-results.json, verify282-out.txt, ref281/}` + `round282-p2-postfix/{measure282pf-ab-results-run{1..4}.json, render282pf-duck-results.json, render282pf-1clip-results.json, preview282pf-results.json}`.
