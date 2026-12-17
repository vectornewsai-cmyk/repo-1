# PHASE9_ROUND280_P2_LIMITS — P2-280 (tone / VID / vid head / volkey / W1' / đồng hồ / probe / postfix — ĐO TRÊN BUNDLE MỚI DtJ4oPfW, KHE SAU DECODE GO)

Đợt 280 mở 23:35:51Z 11/12/2026 (06:35:51 +07 12/12); FREEZE ~01:35:51Z 12/12; hạn cứng 02:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-279 (§14.2 (i)(q), agg `docs/PHASE9_ROUND279_LIMITS.md`, KHÔNG SẠCH, chuỗi sạch dừng #52):** tone ĐẠT max 0,047896 dB trên CALLX-R9, chuỗi 32→33, biên 0,007104 dB; VID 0/28 max 0,073826 dB; vid head 1/4 SẠCH max |head| 0,471251 dB, chuỗi 4/4 1→0; volkey v2 8/8 max 0,162 dB; W1' 4/4 max 0,0308 dB, chuỗi ≤0,0315 dB 0→1; W1-head spike không tái phát đợt 16; đồng hồ KHÔNG ĐẠT chuẩn (ii) 4/44, trigger (f)-266 VẪN KÍCH HOẠT đợt 5 liên tiếp, chuẩn (ii) GIỮ NGUYÊN; probe 60,1/60,1 fps; postfix sạch ×4, chuỗi 14→15; (q) parent-279 = 91. Nhiệm vụ (q)-279 cho P2-280: tone + đồng hồ 4/44 + vid head 1/4 + kfvol chuỗi 1.
- **Boot: đổi TRƯỚC khi đợt mở, KHÔNG đổi trong lúc P2 đo.** Boot `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`, uptime -s 23:35:05Z 11/12 (46 s trước khi đợt mở; khả năng #271/reboot #90 theo brief — T10/parent phán). Kiểm lại sau đo 00:49Z: boot_id + uptime không đổi.
- **Bundle FLIP đầu đợt: `index-CALLX-R9.js` (md5 `036751f1…`, lúc mở) → `index-DtJ4oPfW.js` (1.863.147 B, md5 `9f3ebdd67c10a3b3dff20269aeecd1ca`, waiter thấy 23:39:57Z; P1-280 .done 00:42:20Z, bundle không đổi sau đó, kiểm lại 00:49Z).** Mọi phép đo P2 trên DtJ4oPfW (pan JSON ghi `bundleName=index-DtJ4oPfW.js` cả 11 pass; volkey/profile cùng bundle). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269–279); `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–279).
- **DECODE-280 (P3-280 là thẩm quyền):** marker lên giữa 23:43:23–23:44:28Z (waiter P2 poll 45 s; marker ở hidden_files + repo-1), **GO: marker dọn giữa 00:15:16–00:16:01Z** (waiter thấy 00:16:01Z; driver P2 thấy GO 00:15:52Z). **P2 KHÔNG đo/ghi trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 23:38–23:39Z trước marker; waiter chỉ ghi /tmp).
- **W1-280: KHÔNG cửa nào chồng lúc P2 đo.** Gate CLEAR trước từng run 00:16–00:48Z (gate280.sh 10 đường marker + `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` thật theo brief); watcher `*-watch.log` trong /tmp/round280-p2: 0 file có nội dung (không marker nào hiện trong bất kỳ run nặng nào). T4/parent phán W1/yên #144.
- **Kit:** `hidden_files/round280-p2/` + `round280-p2-postfix/`, copy từ kit 279 (loại `ref278/`/`ref278pf/` + `verify/` + trace zip cũ), dữ kiện 279 chuyển vào `ref279/` (87 file) + `ref279pf/` (16 file), rename digit-safe 279→280 (35 file rename, sed 33 file code 340 chỗ; 0 file code còn "279" ngoài ref279 — kiểm `grep -P`). `gate280.sh` 10 đường marker. Waiter `wait280-p2.sh` chạy 23:38:27Z, ghi chuyển trạng thái bundle/DECODE/P1 ở trên (timeout waiter sửa 22:20Z cũ → 01:20Z 12/12 trước khi chạy).
- **Verification kit: KHỚP 6/6** trên dữ kiện 279 thật (chạy ~23:38–23:39Z, gate CLEAR, trước DECODE; dữ kiện 279 stage dưới tên 280 rồi dọn, riêng `out/rvk279.wav` copy → `rvk280.wav` cho volkey-analyze): (1) analyze tone 0,048 / vid 0,074 / dropout thực [0,0,0,0]; (2) max tone 0,047896 / vid 0,073826 gồm cửa sổ đầu 0,047896/0,471251; (3) warmup head a −0,274241 / b −0,068068 / c −0,471251 / d +0,024731; (4) clock 4/44, diff +0,037 (min −0,039 / max +0,105); (5) volkey run2 v2 max 0,149, lag-fit 38 ms, residual 0,038; (6) kfvol run2 W1' v2 +0,0196/−0,0229, W1-head v2 −0,1691/−0,1653. Bằng chứng: `round280-p2/verify280-out.txt` 36.282 B, 457 dòng, 6 section.
- **Kỷ luật gate: gate-check `|| exit 1` thật sự NGAY TRƯỚC MỖI lần ghi/chạy** — setup/verify (23:38–23:39Z, trước DECODE), render + 11 pan + analyze/max/warmup/clock/head + render-vk/kfvol + probe + volkey ×8 + kfvol ×4 + postfix ×4/duck/1clip/preview + probe/profile/tsc (00:16–00:48Z, sau GO) đều kiểm gate trước từng run + copy kết quả ngay sau mỗi run. **Gate không đỏ lần nào trong lúc P2 đo; 0 ứng viên chồng cửa DECODE/W1.**

## §1. Verdict — ĐO MỚI 280 (parent quyết FINAL ở §14.2-280)

- **Tone: ĐẠT — max 0,049230 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **33 → 34**. Biên tới ngưỡng 0,005770 dB (279: 0,007104 — hẹp hơn). Đo trên bundle MỚI DtJ4oPfW (279: CALLX-R9), `audioEngine.ts` không đổi. Không đo sâu gain smoothing (điều kiện lặp lại >0,053 dB không xảy ra). Tone gồm cửa sổ đầu = 0,049230 dB (không đổi — head tone sạch cả 4 pass, max |head tone| 0,022261 dB).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,070024 dB** (pass a, +0,5 L) — tốt hơn 279 (0,073826) 0,003802 dB, biên tới giới hạn 0,050 dB.
- **Vid head: 1/4 SẠCH, max |head| 0,211876 dB** (a −0,211876 / b −0,003666 / c −0,119049 / d −0,128403; ngưỡng sạch 0,05 dB) — chuỗi 4/4 **GIỮ 0**. Nổ đợt thứ hai liên tiếp nhưng nhẹ hơn 279 (0,471251); cơ chế lag-ct §2.3 tái xác nhận: mean ct cửa sổ đầu a/c/d 0,237–0,322 s (pass b sạch duy nhất mean ct 0,371 s).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,165 dB** (run5) — cao hơn max 275–279 (0,162) 0,003 dB, vẫn xa ngưỡng. Lag-fit 36–39 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0312 dB** (run2 R). **Chuỗi ≤0,0315 dB: 1 → 2** (cả 4 run ≤0,0315, nhưng run2 R −0,0312 chỉ cách bar 0,0003 dB — parent quyết). `probe280-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 17.** Max 0,1667 dB (run1 v2), xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 2/44 case ≥0,90×** (279: 4/44; 278: 2/44), **trigger (f)-266 VẪN KÍCH HOẠT (2/44 ≤ 5/44)** — đợt thứ 6 liên tiếp trong vùng trigger. Cả 2 case đạt ở q5 (sweep 0,93× rAF 56,8 fps, vid 0,99× rAF 59,4 fps). rAF trung bình từng pass 31,3–49,9 fps; warmup 182–275 frame, 0/11 pass ≥300 (279: 2/11). Diff trung bình +0,036 (min −0,042 / max +0,131). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 601 frame/10,00 s, loaded 602/10,016 s, gap max 16,8 ms cả hai, load1 2,15) — khớp tuyệt đối baseline 273–279, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 60,0 fps loaded (0 longtask, gap max 16,8 ms), load1 1,54, bundle DtJ4oPfW** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–279 cả 4 run), start_time 0,978, PSNR inf. Chuỗi sạch đề xuất **15 → 16**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp 279 từng số ở lưới 2 số); preview đa-lá max |Δ| aligned 0,0135 dB, warmup-throwaway 327 frame.
- **tsc: exit 0** lúc 00:48:39Z (từ `apps/web`, bundle DtJ4oPfW).
- **P2: 0 F mới tự nhận; 0 file trong cửa DECODE; 0 ứng viên chồng cửa W1 (gate CLEAR đầu mọi run, 0 watch-log có nội dung).**

## §2. Tone / VID / vid head (pan a–d 00:16:50–00:20:46Z; q1–q7 00:20:46–00:27:26Z; UI PASS mọi pass, bundle DtJ4oPfW)

### §2.1 Tone — max 0,049230 dB, 0/56 ĐẠT — TRÊN BUNDLE MỚI DtJ4oPfW

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | 0,046127 | mp3 −0,5 L | 1,13 | 237 |
| b | 0,047171 | mp3 −0,5 L | 0,66 | 275 |
| c | 0,049184 | wav −0,5 R | 8,34 | 202 |
| d | **0,049230** | wav −0,5 R | 13,30 | 182 |

- Max toàn đợt **0,049230 dB** (pass d). Cụm 4 pass 0,0461–0,0492. Biên tới ngưỡng 0,055 dB là **0,005770 dB**.
- Bundle mới DtJ4oPfW (P1-280 build, không đụng audioEngine `4cc961dd`): tone không hồi quy; không kết luận nhân quả từ bundle.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,070024 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | **0,070024** | +0,5 L | 1,13 |
| b | 0,050858 | +0,0 L | 0,66 |
| c | 0,065004 | +0,5 L | 8,34 |
| d | 0,044285 | +0,0 R | 13,30 |

- Tốt hơn 279 (0,073826); biên tới giới hạn 0,050 dB. VID gồm cửa sổ đầu = 0,211876 dB (head pass a — xem §2.3, không phải verdict VID ngoài cửa sổ đầu). Kết luận đứng giữ nguyên: VID là nhiễu pass theo nhịp rAF.

### §2.3 Vid head — 1/4 SẠCH, chuỗi 4/4 GIỮ 0 + cơ chế lag-ct tái xác nhận

| pass | head (dB) | load1 | warmup | rAF vid-case (fps) | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|---|
| a | −0,211876 | 1,13 | 237 | 31,5 | 0,237 |
| b | −0,003666 | 0,66 | 275 | 39,0 | 0,371 |
| c | −0,119049 | 8,34 | 202 | 30,2 | 0,322 |
| d | −0,128403 | 13,30 | 182 | 35,4 | 0,308 |

- Max |head| **0,211876 dB** (pass a) — chỉ b sạch, chuỗi **GIỮ 0**. Cả 4 pass đều âm (analyser còn trên ramp), b gần 0.
- **Cơ chế lag-ct tái xác nhận độc lập đợt này** (`head280-analysis.py/.txt`, so 279 vs 280): mean ct cửa sổ đầu 280 a/c/d = 0,237/0,322/0,308 s → head −0,212/−0,119/−0,128 dB; b mean ct 0,371 s → −0,004 dB sạch; 279d mean ct 0,391 s → +0,025 dB sạch, 279a/b/c 0,279–0,312 s → nổ. Ngưỡng thực nghiệm mean ct ≳0,37 s thì sạch qua 8 pass 279–280. rAF vid-case thấp (30,2–35,4 fps ở a/c/d) là gốc lag; load1 không giải thích một mình (a load1 1,13 vẫn nổ −0,212). Chuẩn đo giữ nguyên theo brief, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [1,0,2,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (volkey 00:27:42–00:43:20Z; kfvol 00:43:20–00:45:20Z; bundle DtJ4oPfW, gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,165 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 3.956 | 277,0 | 0,150 | 38 | 0,032 |
| 2 | 3.564 | 84,4 | 0,147 | 39 | 0,029 |
| 3 | 4.757 | 87,8 | 0,162 | 38 | 0,021 |
| 4 | 4.187 | 72,8 | 0,162 | 37 | 0,024 |
| 5 | 4.709 | 156,0 | **0,165** | 36 | 0,028 |
| 6 | 5.319 | 173,6 | 0,159 | 37 | 0,018 |
| 7 | 4.387 | 93,1 | 0,160 | 38 | 0,024 |
| 8 | 5.055 | 85,6 | 0,162 | 38 | 0,021 |

- Max v2 **0,165 dB** (run5) — **8/8 ĐẠT**, cao hơn max 275–279 (0,162) 0,003 dB. Lag-fit 36–39 ms.
- `probe280-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk280.mp4`).
- 0 file `*-watch.log` có nội dung.

### §3.2 Kfvol / W1' — 4/4 ĐẠT, chuỗi ≤0,0315 dB 1 → 2

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) |
|---|---|---|---|---|
| 1 | +0,0180 / −0,0245 | −0,1651 / −0,1667 | 0,0748 |
| 2 | +0,0194 / **−0,0312** | −0,0700 / −0,0505 | 0,0385 |
| 3 | +0,0193 / −0,0261 | −0,0568 / −0,0430 | 0,0248 |
| 4 | +0,0194 / −0,0229 | −0,1242 / −0,1256 | 0,0565 |

- **W1' max 0,0312 dB (run2 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0178). Cả 4 run ≤0,0315 dB — **chuỗi ≤0,0315 dB 1 → 2** (run2 cách bar 0,0003 dB; parent quyết FINAL).
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 17.** Max 0,1667 dB (run1).
- Ramp R1 (chẩn đoán): run1 +0,0794/−0,1228; run2 +0,0245/−0,1804; run3 −0,1252/−0,3199; run4 +0,0112/−0,1823.
- `probe280-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 2/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT (pan a–d + q1–q7, 00:16:50–00:27:26Z, UI PASS mọi pass)

| pass | case ≥0,90× | warmup | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|---|
| a | 0/4 | 237 | 1,13 | 38,8 | +0,021 |
| b | 0/4 | 275 | 0,66 | 38,8 | +0,034 |
| c | 0/4 | 202 | 8,34 | 32,2 | +0,017 |
| d | 0/4 | 182 | 13,30 | 35,1 | +0,042 |
| q1 | 0/4 | 218 | — | 35,5 | +0,096 |
| q2 | 0/4 | 204 | — | 37,4 | +0,115 |
| q3 | 0/4 | 186 | — | 31,3 | −0,025 |
| q4 | 0/4 | 194 | — | 32,3 | −0,008 |
| q5 | 2/4 | 209 | — | 47,6 | +0,001 |
| q6 | 0/4 | 260 | — | 48,4 | +0,028 |
| q7 | 0/4 | 269 | — | 49,9 | +0,075 |

- **Tổng 2/44 case ≥0,90×** — kém hơn 279 (4/44), bằng 278 (2/44), vẫn dưới bar. **Trigger (f)-266 VẪN KÍCH HOẠT (2/44 ≤ 5/44)**, đợt thứ 6 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0. Cả 2 case đạt ở q5 khi rAF vọt 56,8–59,4 fps (sweep 0,93×, vid 0,99×) — tái xác nhận đồng hồ = nhịp rAF. (load1 q1–q7 không ghi trong clock output — bỏ cột, không bịa số; load1 driver lúc bắt đầu từng pass có trong driver log /tmp.)
- **Điều kiện đo:** khe sau DECODE GO ~00:16Z, không W1 chồng — load1 đầu pass a–d 0,66–13,30 và rAF a–d chỉ 32,2–38,8 fps; q6/q7 rAF 48,4–49,9 vẫn 0/8 case đạt. Warmup 182–275, 0/11 ≥300 (279: 2/11).
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,036**, min −0,042 / max +0,131 (279: +0,037; 278: +0,043). Chi tiết ct/wall: a 0,72/0,76/0,53/0,49×; b 0,71/0,59/0,55/0,60×; c 0,55/0,54/0,51/0,49×; d 0,54/0,55/0,54/0,55×; q1 0,51/0,51/0,49/0,50×; q2 0,49/0,54/0,52/0,53×; q3 0,55/0,56/0,53/0,54×; q4 0,53/0,54/0,55/0,57×; q5 0,64/0,61/0,93/0,99×; q6 0,80/0,87/0,81/0,64×; q7 0,82/0,77/0,81/0,62×. Chi tiết rAF từng case trong `clock280-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên (272–280 tái xác nhận). App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (00:47:13–00:47:35Z, load1 2,15)

- Idle 601 frame/10,00 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 602/10,016 s = **60,1 fps** (max 16,8 ms) — khớp tuyệt đối baseline 273–279. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/60,0 fps, 0 longtask (00:47:35–00:48:13Z, load1 1,54, bundle DtJ4oPfW)

- **60,1 fps** idle (721 frame/12,006 s, 0 longtask, gap max 16,8 ms); loaded 722 frame/12,031 s = **60,0 fps**, 0 longtask, gap max 16,8 ms; gap p99 16,8 ms cả hai. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — SẠCH ×4 + ducking + 1-clip + preview đa-lá (mix1–mix4 00:45:20–00:46:38Z; duck/1clip/preview 00:46:38–00:47:13Z)

- **AB flat240/nested240 4/4 byte-identical:** wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` (khớp 269–279 cả 4 run); start_time 0,978 cả hai; PSNR inf. Chuỗi sạch đề xuất **15 → 16**. Gate CLEAR trước từng lần, copy results → runN ngay sau mỗi lần; 0 watch-log.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–279); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp 279 từng số ở lưới 2 số thập phân); [5,75–6,00) null.
- **Preview đa-lá (bundle DtJ4oPfW):** max |Δ| aligned **0,0135 dB** (279: 0,0134); warmup-throwaway 327 frame; raw max 2,9162 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 00:16:25–00:16:50Z (gate CLEAR): RMS khớp 263–279 — pm1 L −27,11; pm0.5 L −27,82 / R −35,48; p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 00:48:39Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng ~00:50Z)

- **DECODE-280 (P3):** marker giữa 23:43:23–23:44:28Z, GO giữa 00:15:16–00:16:01Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file trong cửa DECODE.**
- **W1-280 (T4): không cửa nào chồng lúc P2 đo** — gate CLEAR đầu mọi run 00:16–00:48Z, 0 watch-log có nội dung. P2 không tự phán W1/yên #144.
- **Reboot: không có trong lúc P2 đo** — boot 5621a351… (23:35:05Z, trước đợt) giữ nguyên tới lúc đóng; số thứ tự boot/reboot do T10/parent phán.
- **Đã nộp .done lúc P2 đóng:** P1, P3, P4, T01, T1, T2, T5, T56, T7, T8 (10 lane). Chưa thấy .done: T4, T9, T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 279 thật (§0) — `verify280-out.txt` 36.282 B / 457 dòng.
- **Thiếu sót trung thực:** (1) Vid head 1/4 SẠCH, max |head| 0,211876 dB, chuỗi 4/4 GIỮ 0 — cơ chế lag-ct (mean ct 0,237–0,322 s ở pass nổ). (2) Đồng hồ 2/44, trigger (f)-266 vẫn kích hoạt đợt 6 liên tiếp. (3) Volkey max 0,165 dB cao hơn trần 0,162 của 275–279 (vẫn 8/8 ĐẠT ≤0,30). (4) W1' run2 −0,0312 dB chỉ cách bar chuỗi ≤0,0315 là 0,0003 dB. (5) Cột load1 q1–q7 không tái hiện được từ clock output — bỏ, không bịa số.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 281 (parent quyết FINAL ở §14.2-280)

1. **Tone: chuỗi 33 → 34** (ĐẠT 0/56, max 0,049230 dB trên bundle mới DtJ4oPfW, biên 0,005770 dB).
2. **VID: 0,070024 dB (0/28 ĐẠT, biên 0,050 dB). Vid head 1/4 SẠCH, max |head| 0,211876 — chuỗi 4/4 GIỮ 0; cơ chế lag-ct §2.3 (mean ct cửa sổ đầu 0,237–0,322 s ở pass nổ vs 0,371 s pass sạch).**
3. **Volkey v2: 8/8 ĐẠT (max 0,165 dB). W1': 4/4 ĐẠT, chuỗi ≤0,0315 dB 1 → 2 (max 0,0312). W1-head spike không tái phát đợt 17 (max 0,1667 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 2/44 + trigger (f)-266 VẪN KÍCH HOẠT đợt 6; diff +0,036; probe baseline 60,1 fps giữ nguyên; app 60,1/60,0 fps. Parent quyết lịch đo 281; P2 giữ mục chuẩn §4 + probe.**
5. **Postfix: SẠCH ×4, chuỗi 15 → 16.** Ducking khớp tuyệt đối; 1-clip đuôi khớp 279; preview đa-lá aligned 0,0135 dB.
6. **DECODE GO ~00:16Z; boot 5621a351… giữ nguyên; W1 không chồng P2 — số DECODE/W1/yên do T10/parent.**
7. **P2: 0 F mới tự nhận; 0 file trong cửa DECODE; 0 ứng viên chồng W1; tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 280 (kit, xem `paths-loop/phase9-round280-p2.txt`):** `round280-p2/{pan280{a,b,c,d,q1..q7}-results.json, pan280*-run.log, analyze280-results.txt, max280-results.txt, warmup280-results.txt, clock280-results.txt, head280-analysis.{py,txt}, volkey280-preview-run{1..8}.json, volkey280-analyze-run{1..8}.txt, volkey280-run{1..8}.out, kfvol280-xcheck-results-run{1..4}.json, kfvol280-analyze-run{1..4}.txt, kfvol280-run{1..4}.out, render280-results.json, render280-vk-results.json, render280-kfvol-xcheck-results.json, probe280-{rvk,kfvol}.json, raf280-probe-results.json, profile280-results.json, verify280-out.txt, ref279/}` + `round280-p2-postfix/{measure280pf-ab-results-run{1..4}.json, render280pf-duck-results.json, render280pf-1clip-results.json, preview280pf-results.json}`.
