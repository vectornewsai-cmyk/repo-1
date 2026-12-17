# PHASE9_ROUND285_P2_LIMITS — P2-285 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle MỚI 81gEgalN, khe sau DECODE GO, reboot giữa đợt)

Đợt 285 mở 14:35:51Z 12/12/2026 (21:35:51 +07); FREEZE ~16:35:51Z; hạn cứng 17:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; **mọi lần ghi đều gate-check `|| exit 1` trong CÙNG lệnh** (bài học F-283-P2-1) — kể cả lần ghi LIMITS/paths/.done này. Mọi run nặng đều gate-wait (chờ gate sạch mới bắt đầu) + watcher flag; **0 lần gate đỏ trong toàn bộ quá trình đo** (không cửa W1/DECODE nào mở trong lúc P2 đo sau GO — tránh chồng đuôi W1 đạt trọn đợt này, khác 284).

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 284 (aggregate `docs/PHASE9_ROUND284_LIMITS.md` §14.2 (i),(o),(q) + P2-284 LIMITS):** tone ĐẠT max 0,049347 dB bundle DXaPSjKo, chuỗi 37→38; VID 0/28 max 0,067627; vid head 4/4 SẠCH lần hai max |head| 0,043846, chuỗi 1→2; volkey v2 8/8 max 0,165; kfvol 4/4 cả hai thước max 0,0307 (P4)/0,0308 (P2), chuỗi ≤0,0315 dB 0→1; đồng hồ 0/44, trigger (f)-266 kích hoạt đợt 10; postfix bất thường 2/8 (run3 flat + run5 nested), chuỗi GIỮ 0; W1 3 cửa 0 vi phạm, ứng viên chồng đuôi P2 = caveat gate-at-start; (q) parent-284 = 101, bàn giao P2-285: tone bundle DXaPSjKo + đồng hồ trigger + vid head 4/4 + kfvol + postfix bất thường 2/8 + tránh chồng đuôi W1 (không bắt đầu render sát cửa yên).
- **Boot: ĐỔI HAI LẦN quanh đợt.** Mở đợt: uptime -s 14:35:07Z, boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f` (khả năng #280/reboot #99 theo brief). **Reboot giữa đợt lúc 15:36:29Z**, boot_id mới `8f7fdd54-5585-4ae5-a80b-2292bd30a20b` (khả năng #281/reboot #100; số thứ tự do T01/T2/parent phán) — giết runner P2 giữa volkey run4 (bắt đầu 15:35:56Z, chưa nộp kết quả); P2 resume 15:37:39Z chạy lại volkey run4–8 + kfvol + postfix + probe/profile/tsc. Dữ kiện pan/volkey run1–3 (JSON trong kit) nguyên vẹn qua reboot; **log stdout render/pan/volkey run1–3 + watch-log giai đoạn trước reboot nằm ở /tmp và MẤT theo reboot** (ghi trung thực §8; kết quả JSON + analyze/max/warmup/clock/head txt trong kit còn đủ, gate sạch trước từng run theo log runner đã in).
- **Bundle: FLIP trước DECODE — `index-81gEgalN.js` (md5 `05fd5eb7e75bab42f984771a87559125`, 1.863.861 B) thay `index-DXaPSjKo.js` lúc 14:43:32Z**, ngay trước marker DECODE (14:43:33–14:43:53Z). Toàn bộ đo P2 (11 pan + volkey/kfvol/preview/profile) trên bundle MỚI 81gEgalN — pan JSON + profile ghi `bundleName=index-81gEgalN.js` cả 11 pass; bundle không đổi nữa tới lúc đóng (kiểm 15:53–15:54Z). `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-285 (P3 là thẩm quyền):** marker lên giữa 14:43:33–14:43:53Z (poll 20 s; ở hidden_files + repo-1), **GO: marker dọn giữa 15:18:03–15:18:23Z**. **P2 KHÔNG đo/ghi kit/repo trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 14:36–14:37Z trước marker; trong cửa chỉ poll stdout, không ghi file).
- **W1-285: 0 cửa quan sát được trong lúc P2 đo** (15:18–15:53Z) — gate-wait trước từng run không lần nào phải chờ; watcher `*-watch.log` giai đoạn sau reboot: 0 file có nội dung; giai đoạn trước reboot watch-log mất theo /tmp nhưng runner log cho thấy gate sạch trước mọi run và không lần chờ gate nào. T4/parent phán W1/yên. **Không ứng viên chồng đuôi nào đợt này.**
- **Kit:** `hidden_files/round285-p2/` + `round285-p2-postfix/`, copy từ kit 284, dữ kiện 284 chuyển vào `ref284/` (78 file) + `ref284pf/` (25 file), loại ref283/ref283pf + trace zip cũ, rename digit-safe 284→285 (44 file rename, sed 33 file code 340 chỗ; 0 file code còn "284" ngoài ref284 — kiểm grep; `head285-analysis.py` sửa tay ref283→ref284 + mốc so 284). `gate285.sh` 10 đường marker. `volkey285-gains.json` md5 `ccfe9470…` khớp 284 (audioEngine không đổi).
- **Verification kit: KHỚP 6/6** trên dữ kiện 284 thật (chạy 14:37:23–14:37:35Z, gate CLEAR, trước DECODE; dữ kiện 284 stage dưới tên 285 rồi dọn, khóa r284→r285, `out/rvk284.wav` copy → `rvk285.wav`): (1) analyze tone 0,049 / vid 0,068, dropout thực [0,0,0,0], head 0,044/0,021/0,006/0,023; (2) max tone 0,049347 / vid 0,067627 gồm cửa sổ đầu; (3) warmup/clock 0/44, diff +0,055 (min −0,020 / max +0,120); (4) volkey run2 v2 max 0,165, lag 37 ms; (5) kfvol run2 W1' v2 +0,0185/−0,0294, W1-head v2 −0,1126/−0,0952. Bằng chứng: `round285-p2/verify285-out.txt` 36.427 B, 6 section, 0 traceback.
- **Kỷ luật gate: gate-check `|| exit 1` / gate-wait trong CÙNG lệnh với mọi lần ghi/chạy** — setup/verify (14:36–14:37Z, trước DECODE), render + probe + 11 pan + analyze/max/warmup/clock/head + volkey ×8 + kfvol ×4 + postfix ×8/duck/1clip/preview + probe/profile/tsc (15:18–15:53Z, sau GO, qua reboot 15:36Z) đều kiểm gate trước từng run trong cùng lệnh + copy kết quả ngay sau mỗi run. Lần ghi LIMITS + paths + .done cũng gate-check cùng lệnh.

## §1. Verdict — ĐO MỚI 285 (parent quyết FINAL ở §14.2-285)

- **Tone: ĐẠT — max 0,049800 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle MỚI 81gEgalN. Chuỗi đề xuất **38 → 39** (parent quyết tính liên tục qua flip bundle). Biên tới ngưỡng 0,005200 dB (284: 0,005653 — hẹp lại). Tone gồm cửa sổ đầu = 0,049800 dB (không đổi).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,064855 dB** (pass d, +0,5 R) — thấp hơn 284 (0,067627) 0,002772 dB, biên tới giới hạn 0,055 dB. VID gồm cửa sổ đầu = 0,383912 dB (head b bẩn, xem dưới).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GÃY 2 → 0.** Head a +0,011 / b **−0,384** / c +0,015 / d **−0,166** dB (ngưỡng sạch 0,05 dB). **Cơ chế lag-ct khớp tuyệt đối:** mean ct cửa sổ đầu a 0,461 / c 0,396 s (trên ngưỡng thực nghiệm ≳0,37 s → sạch) vs b 0,260 / d 0,330 s (dưới ngưỡng → bẩn, đúng thứ tự độ lớn) — dự đoán của cơ chế đúng cả 4 pass, gồm cả hai pass bẩn. Load1 lúc pan b/c/d cao (7,06/9,46/5,34) nhưng c vẫn sạch nhờ mean ct cao — biến quyết là mean ct, không phải load trực tiếp.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,164 dB** (run6) — thấp hơn max 284 (0,165) 0,001 dB. Lag-fit 37–39 ms. Run1–3 trước reboot, run4 (chạy lại) –8 sau reboot — cùng verdict hai phía reboot.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0302 dB** (run4 R). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **1 → 2 theo thước P2** (run tệ nhất cách bar 0,0013 dB). **Thước P4 recon quyết chuỗi theo tiền lệ thước chặt** — P2 ghi thước P2, parent phán FINAL khi có recon P4-285. `probe285-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 22.** Max 0,1698 dB (run2 v2, thước P2), xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (284/282/281: 0/44; 283: 1/44), **trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)** — đợt thứ 11 liên tiếp trong vùng trigger. rAF trung bình từng pass 30,4–50,0 fps; warmup 173–340 frame, 2/11 pass ≥300. Diff trung bình +0,066 (min −0,015 / max +0,130). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 602 frame/10,016 s, loaded 601/10,000 s, gap max 16,8 ms cả hai, load1 1,57) — khớp baseline, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 59,9 fps loaded (0 longtask, gap max 33,4 ms), load1 1,12, bundle 81gEgalN** — app không nặng; nhịp rAF thấp trong pan không do app. (profile-parse.py lỗi IndexError vì trace zip rỗng 2.400/2.428 B — số fps/longtask đọc trực tiếp từ `profile285-results.json`, xem §8.)
- **Postfix: KHÔNG SẠCH ×1 — 7/8 run AB byte-identical, run7 bất thường.** Run1–6/8 flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–284), start_time 0,978, PSNR inf. **Run7 (bắt đầu 15:50:40Z): flat240 wav md5 `5fc2ecd2` ≠ nested, flat240 mp4 `af1e35a4`, start_time flat240 = 0** (nested + cả hai bản s sạch) — cùng dạng lỗi start_time=0, hash trùng từng byte với bất thường 283/284. Tỉ lệ bất thường 1/8 run đợt này (284: 2/8; 283: 1/8). Chuỗi sạch **GIỮ 0**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp 284 từng số); preview đa-lá max |Δ| aligned 0,0133 dB, warmup-throwaway 326 frame.
- **tsc: exit 0** lúc 15:53:10Z (từ `apps/web`, bundle 81gEgalN).
- **P2 tự khai: 0 ứng viên W1/DECODE** — 0 file kit/repo trong cửa DECODE; 0 cửa W1 quan sát được lúc đo; gate sạch trước mọi run. Reboot 15:36:29Z giữa volkey run4 (run4 chạy lại sau reboot, kết quả run4 gốc chưa nộp nên không trùng số).

## §2. Tone / VID / vid head (pan a–d 15:19:19–15:22:59Z; q1–q7 15:22:59–15:29:50Z; UI PASS mọi pass, bundle 81gEgalN)

### §2.1 Tone — max 0,049800 dB, 0/56 ĐẠT

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | 0,047158 | mp3 −0,5 R | 4,00 | 340 |
| b | **0,049800** | mp3 −0,5 R | 7,06 | 228 |
| c | 0,046160 | mp3 −0,5 R | 9,46 | 247 |
| d | 0,044820 | mp3 −0,5 R | 5,34 | 301 |

- Max toàn đợt **0,049800 dB** (pass b). Cụm 4 pass 0,0448–0,0498. Biên tới ngưỡng 0,055 dB là **0,005200 dB**; dưới điều kiện đo sâu >0,053 dB nên không đo sâu gain smoothing theo luật đứng.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,064855 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,043611 | +0,0 L | 4,00 |
| b | 0,052521 | −0,5 R | 7,06 |
| c | 0,052385 | −0,5 L | 9,46 |
| d | **0,064855** | +0,5 R | 5,34 |

- Thấp hơn 284 (0,067627); biên tới giới hạn 0,055 dB. VID gồm cửa sổ đầu = 0,383912 dB (head b, §2.3) — không phải verdict VID.

### §2.3 Vid head — 2/4 SẠCH, chuỗi 4/4 gãy 2 → 0; cơ chế lag-ct khớp cả 4

| pass | head (dB) | load1 | warmup | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|
| a | +0,011 | 4,00 | 340 | 0,461 |
| b | **−0,384** | 7,06 | 228 | 0,260 |
| c | +0,015 | 9,46 | 247 | 0,396 |
| d | **−0,166** | 5,34 | 301 | 0,330 |

- Chỉ a/c dưới ngưỡng sạch 0,05 dB — chuỗi 4/4 **2 → 0**.
- **Cơ chế lag-ct tiếp tục khớp và dự đoán đúng cả pass bẩn** (`head285-analysis.py/.txt`, so 284 vs 285): mean ct cửa sổ đầu 285 = 0,461/0,260/0,396/0,330 s — hai pass trên ngưỡng thực nghiệm ≳0,37 s đều sạch, hai pass dưới ngưỡng đều bẩn và bẩn nặng hơn khi mean ct thấp hơn (0,260 → −0,384; 0,330 → −0,166). Chuẩn đo giữ nguyên, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [1,0,0,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 thước P2 (volkey run1–3 15:29:53–15:35:55Z trước reboot, run4–8 15:37:39–15:47:01Z sau reboot; kfvol 15:47:02–15:48:55Z; bundle 81gEgalN, gate CLEAR trước mỗi run, 0 watch-log có nội dung)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,164 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 3.411 | 115,7 | 0,141 | 39 | 0,032 |
| 2 | 4.029 | 96,6 | 0,138 | 39 | 0,036 |
| 3 | 4.869 | 106,5 | 0,152 | 38 | 0,026 |
| 4 | 5.334 | 25,5 | 0,162 | 37 | 0,018 |
| 5 | 5.176 | 38,5 | 0,162 | 37 | 0,019 |
| 6 | 5.403 | 27,6 | **0,164** | 37 | 0,019 |
| 7 | 5.402 | 18,1 | 0,160 | 37 | 0,016 |
| 8 | 5.401 | 12,2 | 0,159 | 38 | 0,020 |

- Max v2 **0,164 dB** (run6) — **8/8 ĐẠT**. Lag-fit 37–39 ms.
- `probe285-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk285.mp4`).

### §3.2 Kfvol / W1' — 4/4 thước P2 (max 0,0302) — thước P4 quyết chuỗi

| run | W1' [0,4, 0,8) v2 thước P2 (dB) | W1-head [0,2, 0,4) v2 thước P2 (dB) |
|---|---|---|
| 1 | +0,0182 / −0,0293 | −0,1662 / −0,1588 |
| 2 | +0,0183 / −0,0300 | −0,1698 / −0,1574 |
| 3 | +0,0190 / −0,0286 | +0,0019 / +0,0094 |
| 4 | +0,0192 / −0,0302 | −0,0159 / −0,0001 |

- **W1' max thước P2 0,0302 dB (run4 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0188). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **1 → 2 theo thước P2** (run tệ nhất cách bar 0,0013 dB); **thước chặt P4 quyết FINAL**, parent phán khi có recon P4-285.
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 22.** Max 0,1698 dB (run2, thước P2).
- Ramp R1 (chẩn đoán): run1 +0,1546/−0,0581; run2 +0,1710/−0,0375; run3 +0,0864/−0,1283; run4 +0,1356/−0,0722.
- `probe285-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 0/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT đợt 11 (pan a–d + q1–q7, 15:19:19–15:29:50Z, UI PASS mọi pass)

| pass | case ≥0,90× | warmup | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|
| a | 0/4 | 340 | 45,1 | +0,063 |
| b | 0/4 | 228 | 42,5 | +0,081 |
| c | 0/4 | 247 | 39,7 | +0,087 |
| d | 0/4 | 301 | 36,1 | −0,000 |
| q1 | 0/4 | 173 | 31,4 | −0,000 |
| q2 | 0/4 | 178 | 30,4 | +0,026 |
| q3 | 0/4 | 200 | 33,9 | +0,039 |
| q4 | 0/4 | 228 | 50,0 | +0,066 |
| q5 | 0/4 | 217 | 36,7 | +0,085 |
| q6 | 0/4 | 318 | 42,9 | +0,086 |
| q7 | 0/4 | 221 | 36,3 | +0,125 |

- **Tổng 0/44 case ≥0,90×** — **trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)**, đợt thứ 11 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0.
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,066**, min −0,015 / max +0,130 (284: +0,055). Chi tiết từng case trong `clock285-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên. App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (15:51:44–15:52:06Z, load1 1,57)

- Idle 602 frame/10,016 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 601 frame/10,000 s = **60,1 fps** (max 16,8 ms) — khớp baseline. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/59,9 fps, 0 longtask (15:52:06–15:52:43Z, load1 1,12, bundle 81gEgalN)

- **60,1 fps** idle (721 frame/12,000 s, 0 longtask, gap max 16,8 ms); loaded 721 frame/12,045 s = **59,9 fps**, 0 longtask, gap max 33,4 ms, p99 16,8 ms. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng. Trace zip rỗng nên profile-parse.py không chạy được — số trên từ `profile285-results.json` trực tiếp.

## §5. Postfix — 7/8 SẠCH, run7 flat bất thường + ducking + 1-clip + preview đa-lá (mix1–mix8 15:48:56–15:51:07Z; duck/1clip/preview 15:51:07–15:51:43Z)

- **AB flat240/nested240: 7/8 run byte-identical** (run1–6/8: wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` — khớp 269–284; start_time 0,978 cả hai; PSNR inf). **Run7 (bắt đầu 15:50:40Z) KHÔNG identical phía flat:** flat240.wav md5 `5fc2ecd2e94e5dee6ff5672632334924`, flat240.mp4 `af1e35a4b65b7ceb0804aa6dfafd9183`, start_time flat240 = **0**; nested240 + flat240s/nested240s sạch. Hash bất thường trùng từng byte với bất thường 283/284 — cùng một dạng lỗi start_time=0. Tỉ lệ 1/8 run (284: 2/8). **Chuỗi sạch GIỮ 0.** Gate CLEAR trước từng lần, copy results → runN ngay sau mỗi lần, 0 watch-log có nội dung.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–284); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp 284 từng số); [5,75–6,00) null.
- **Preview đa-lá (bundle 81gEgalN):** max |Δ| aligned **0,0133 dB** (284: 0,0134); warmup-throwaway 326 frame; raw max 2,9161 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 15:18:43–15:19:18Z (gate CLEAR): RMS khớp 263–284 — p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; pm0.5 L −27,82 / R −35,48; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 15:53:10Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng)

- **DECODE-285 (P3):** marker lên giữa 14:43:33–14:43:53Z, GO giữa 15:18:03–15:18:23Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file kit/repo trong cửa DECODE.**
- **W1-285 (T4): 0 cửa quan sát được trong lúc P2 đo (15:18–15:53Z)** — gate-wait không lần nào phải chờ, 0 watch-log có nội dung (giai đoạn sau reboot; watch-log trước reboot mất theo /tmp nhưng runner log ghi gate sạch trước mọi run). **0 ứng viên tự khai** — tránh chồng đuôi W1 đạt trọn đợt này. P2 không tự phán W1/yên.
- **Reboot: 1 lần giữa đợt** — 15:36:29Z, boot c5dd0fcf… (14:35:07Z) → 8f7fdd54…; số thứ tự do T01/T2/parent phán. Volkey run4 bị giết giữa chừng và chạy lại sau reboot; mọi kết quả nộp đều từ run hoàn chỉnh.
- **Đã nộp .done lúc P2 đóng:** P1, P3, P4, T01, T1, T2, T5, T7, T9 (9 lane). Chưa thấy .done: T4, T56, T8, T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 284 thật (§0) — `verify285-out.txt` 36.427 B.
- **Thiếu sót trung thực:** (1) **Vid head 2/4 bẩn (b −0,384, d −0,166), chuỗi 4/4 gãy 2→0** — cơ chế lag-ct dự đoán đúng cả hai (mean ct 0,260/0,330 < ≳0,37 s). (2) **Postfix bất thường 1/8 run** (run7 flat, start_time=0, hash trùng dạng 283/284) — chuỗi GIỮ 0, nguyên nhân chưa xác minh (render.js không đổi, bản s + phía còn lại sạch ngay trong cùng run). (3) Đồng hồ 0/44, trigger (f)-266 vẫn kích hoạt đợt 11. (4) Kfvol thước P2 4/4 max 0,0302 cách bar 0,0013 dB — thước P4 quyết chuỗi. (5) **Reboot 15:36:29Z giết runner giữa volkey run4; log stdout render/pan/volkey run1–3 + watch-log trước reboot ở /tmp mất** — JSON kết quả + txt phân tích trong kit còn đủ; run4 chạy lại hoàn chỉnh sau reboot. (6) profile-parse.py IndexError (trace zip rỗng) — số profile đọc từ results JSON.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 286 (parent quyết FINAL ở §14.2-285)

1. **Tone: chuỗi 38 → 39** (ĐẠT 0/56, max 0,049800 dB bundle MỚI 81gEgalN, biên 0,005200 dB) — parent quyết tính liên tục qua flip bundle.
2. **VID: 0,064855 dB (0/28 ĐẠT, biên 0,055 dB). Vid head 2/4 (b −0,384, d −0,166) — chuỗi 4/4 gãy 2→0; cơ chế lag-ct §2.3 dự đoán đúng cả 4 (mean ct 0,461/0,260/0,396/0,330 s).**
3. **Volkey v2: 8/8 ĐẠT (max 0,164 dB). Kfvol thước P2 4/4 max 0,0302 (chuỗi 1→2) — thước P4 quyết. W1-head spike không tái phát đợt 22 (max 0,1698 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 0/44 + trigger (f)-266 VẪN KÍCH HOẠT đợt 11; diff +0,066; probe baseline 60,1 fps giữ nguyên; app 60,1/59,9 fps.**
5. **Postfix: 7/8 SẠCH, run7 flat bất thường start_time=0 (1/8, hash trùng dạng 283/284) — chuỗi GIỮ 0.** Ducking khớp tuyệt đối; 1-clip đuôi khớp 284; preview đa-lá aligned 0,0133 dB.
6. **DECODE GO ~15:18Z; W1 0 cửa quan sát được lúc P2 đo, 0 ứng viên — tránh chồng đuôi đạt; reboot 15:36:29Z giữa volkey run4 (chạy lại sau reboot); số DECODE/W1/yên do T10/parent.**
7. **Gate-check + ghi cùng lệnh mọi lần (bài học F-283-P2-1 áp dụng); tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 285 (kit, xem `paths-loop/phase9-round285-p2.txt`):** `round285-p2/{pan285{a,b,c,d,q1..q7}-results.json, analyze285-results.txt, max285-results.txt, warmup285-results.txt, clock285-results.txt, head285-analysis.{py,txt}, volkey285-preview-run{1..8}.json, volkey285-analyze-run{1..8}.txt, volkey285-run{4..8}.out, kfvol285-xcheck-results-run{1..4}.json, kfvol285-analyze-run{1..4}.txt, kfvol285-run{1..4}.out, render285-results.json, render285-vk-results.json, render285-kfvol-xcheck-results.json, probe285-{rvk,kfvol}.json, raf285-probe-results.json, raf285-probe-run.log, profile285-results.json, profile285-run.log, verify285-out.txt, ref284/}` + `round285-p2-postfix/{measure285pf-ab-results-run{1..8}.json, render285pf-mix-run{1..8}.log, render285pf-duck-results.json, render285pf-duck-run.log, render285pf-1clip-results.json, render285pf-1clip-run.log, preview285pf-results.json, preview285pf-run.log}`. (Log render/pan/volkey run1–3 mất theo reboot §8.)
