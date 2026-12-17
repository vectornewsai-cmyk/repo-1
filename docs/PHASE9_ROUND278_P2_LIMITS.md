# PHASE9_ROUND278_P2_LIMITS — P2-278 (tone / VID / vid head / volkey / W1' / đồng hồ / probe / postfix — ĐO TRÊN BUNDLE MỚI Bi4c_brg, KHE SAU DECODE GO, KHÔNG W1 CHỒNG)

Đợt 278 mở 17:35:51Z 11/12/2026 (00:35:51 +07 12/12); FREEZE ~19:35:51Z; hạn cứng 20:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-277 (§14.2 (i)(q), agg `docs/PHASE9_ROUND277_LIMITS.md`, KHÔNG SẠCH, chuỗi sạch dừng #52):** tone ĐẠT 0/56, max 0,049553 dB trên Hc_mF8-U, chuỗi 30→31, biên 0,005447 dB; VID 0/28 max 0,082630 dB; vid head 1/4 SẠCH max |head| 0,703586 dB, chuỗi 4/4 1→0; volkey v2 8/8 max 0,162 dB; W1' 4/4 max 0,0291 dB, chuỗi ≤0,0315 dB 9→10; W1-head spike không tái phát đợt 14; đồng hồ KHÔNG ĐẠT chuẩn (ii) 0/44, trigger (f)-266 VẪN KÍCH HOẠT, chuẩn (ii) GIỮ NGUYÊN; probe 60,1/60,1 fps; postfix sạch ×4, chuỗi 12→13; (q) parent-277 = 87.
- **Boot: đổi TRƯỚC khi đợt mở, không đổi trong đợt.** Boot hiện tại `e5d35a51-1acd-4b96-956c-f88ba71f604b`, uptime -s 17:32:23Z (3,5 phút trước mở đợt); kiểm lại 18:51Z boot không đổi. Mọi phép đo P2 trên boot này.
- **Bundle FLIP đầu đợt: `index-Hc_mF8-U.js` (md5 `ec41680e…`, lúc mở) → `index-Bi4c_brg.js` (md5 `0afdb30f8108ed35dc6ae6fe16d342a0`, waiter thấy 17:41:52Z, P1-278 build; P1 .done 18:38:12Z theo waiter, bundle không đổi sau đó, kiểm lại 18:51Z).** Mọi phép đo P2 trên Bi4c_brg (pan JSON ghi `bundleName=index-Bi4c_brg.js` cả 11 pass). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269–277); `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–277).
- **DECODE-278 (P3-278 là thẩm quyền):** marker lên giữa 17:44:07–17:44:52Z (waiter P2 poll 45 s), **GO: marker dọn giữa 18:14:54–18:15:39Z** (waiter thấy 18:15:39Z). **P2 KHÔNG đo/ghi trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 17:37–17:38Z trước marker; waiter chỉ ghi /tmp).
- **W1-278: KHÔNG cửa nào chồng lúc P2 đo.** Gate CLEAR trước + sau từng run 18:17–18:51Z; watcher `*-watch.log`: 0 file trong /tmp/round278-p2 (không marker nào hiện trong bất kỳ run nặng nào). T4/parent phán W1/yên #142.
- **Kit:** `hidden_files/round278-p2/` + `round278-p2-postfix/`, copy từ kit 277 (loại `ref276/`/`ref276pf/` + `verify/` cũ), dữ kiện 277 chuyển vào `ref277/` (95 file) + `ref277pf/` (19 file), rename digit-safe 277→278 (43 file rename, sed 32 file code 336 chỗ; 0 file code còn "277" — kiểm `grep -P`). `gate278.sh` 8 đường marker (3 W1 + 5 DECODE). Waiter `wait278-p2.sh` chạy 17:38:51Z, log /tmp, ghi chuyển trạng thái bundle/DECODE/P1-done ở trên.
- **Verification kit: KHỚP 6/6** trên dữ kiện 277 thật (`verify/` dựng lại từ `ref277/`, chạy 17:38:37Z, gate CLEAR, trước DECODE): (1) analyze tone 0,050 / vid 0,083 / dropout thực [0,0,0,0]; (2) max tone 0,049553 / vid 0,082630 gồm cửa sổ đầu 0,703586; (3) warmup head a −0,076612 / b −0,703586 / c +0,009388 / d −0,197546; (4) clock 0/44, diff +0,053 (min −0,047 / max +0,156); (5) volkey run2 v2 max 0,155, lag-fit 38 ms, residual 0,025; (6) kfvol run2 W1' v2 +0,0166/−0,0267, W1-head v2 −0,1642/−0,1552. Bằng chứng: `round278-p2/verify278-out.txt` 36.290 B, 458 dòng, 6 section.
- **Kỷ luật gate: gate-check `|| exit 1` thật sự NGAY TRƯỚC MỖI lần ghi/chạy** — setup/verify (17:37–17:38Z, trước DECODE), render + 11 pan + analyze/max/warmup/clock + render-vk/kfvol + probe + 8 volkey + 4 kfvol + postfix ×4/duck/1clip/preview + probe/profile/tsc (18:17–18:51Z, sau GO) đều kiểm gate trước từng run + copy kết quả từ /tmp về kit. **Gate không đỏ lần nào trong lúc P2 đo; 0 ứng viên chồng cửa DECODE/W1.**

## §1. Verdict — ĐO MỚI 278 (parent quyết FINAL ở §14.2-278)

- **Tone: ĐẠT — max 0,049706 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **31 → 32**. Biên tới ngưỡng 0,005294 dB (277: 0,005447 — hẹp hơn nhẹ). Đo trên bundle MỚI Bi4c_brg (277: Hc_mF8-U), `audioEngine.ts` không đổi. Không đo sâu gain smoothing (điều kiện lặp lại >0,053 dB không xảy ra). Tone gồm cửa sổ đầu = 0,049706 dB (không đổi — head tone sạch cả 4 pass).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,080440 dB** (pass b, −0,5 R) — tốt hơn 277 (0,082630) 0,002190 dB, biên tới giới hạn 0,040 dB.
- **Vid head: 4/4 SẠCH, max |head| 0,035943 dB** (a +0,031314 / b +0,029662 / c +0,018046 / d +0,035943; ngưỡng sạch 0,05 dB) — chuỗi 4/4 **0 → 1**. Phục hồi hoàn toàn sau nổ 0,703586 của 277; cả 4 head dương nhỏ. Cơ chế §2.3: cửa sổ đầu tính theo wall t nhưng media ct lag — 277b mean ct trong cửa sổ chỉ 0,222 s (analyser còn trên ramp) vs 278 cả 4 pass mean ct 0,384–0,557 s.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** (run3). Bằng 275/276/277 (0,162). Lag-fit 37–39 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0326 dB** (run1 R). **Chuỗi ≤0,0315 dB GÃY 10 → 0** — run1 0,0326 vượt mốc chuỗi 0,0011 dB (vẫn ĐẠT ngưỡng verdict, biên 0,0164 dB). `probe278-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 15.** Max 0,1081 dB (run1 v2), xa ngưỡng spike 0,4 dB — thấp hơn 277 (0,1652).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 2/44 case ≥0,90×** (277: 0/44; 276: 4/44), **trigger (f)-266 VẪN KÍCH HOẠT (2/44 ≤ 5/44)** — đợt thứ 4 liên tiếp trong vùng trigger. Cả 2 case đạt ở q7 (sweep 0,92× + vid 0,94×, rAF 54–55 fps). rAF trung bình từng pass 32,8–47,2 fps; warmup 188–305 frame, 1/11 pass ≥300 (q5). Diff trung bình +0,043 (min −0,034 / max +0,124). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 601 frame/10,00 s, loaded 602/10,016 s, gap max 16,8 ms cả hai, load1 1,44) — khớp tuyệt đối baseline 273–277, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 60,0 fps loaded (0 longtask), load1 1,02, bundle Bi4c_brg** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–277), start_time 0,978, PSNR inf. Chuỗi sạch đề xuất **13 → 14**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (277: −31,68/−31,76 — lệch 0,02 dB kênh L ở lưới làm tròn 2 số, ghi trung thực); preview đa-lá max |Δ| aligned 0,0131 dB, warmup-throwaway 327 frame.
- **tsc: exit 0** lúc 18:51:01Z (từ `apps/web`, bundle Bi4c_brg).
- **P2: 0 F mới tự nhận; 0 file trong cửa DECODE; 0 ứng viên chồng cửa W1 (gate CLEAR đầu/cuối mọi run, 0 watch-log).**

## §2. Tone / VID / vid head (pan a–d 18:18:07–18:22:02Z; q1–q7 18:22:09–18:29:01Z; UI 5/5 mọi pass, boot e5d35a51…, bundle Bi4c_brg)

### §2.1 Tone — max 0,049706 dB, 0/56 ĐẠT — TRÊN BUNDLE MỚI Bi4c_brg

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | 0,045864 | mp3 −0,5 R | 3,94 | 188 |
| b | 0,048265 | mp3 −0,5 L | 8,14 | 240 |
| c | 0,045450 | mp3 −0,5 L | 8,68 | 242 |
| d | **0,049706** | wav −0,5 R | 8,74 | 207 |

- Max toàn đợt **0,049706 dB** (pass d). Cụm 4 pass 0,0455–0,0497. Biên tới ngưỡng 0,055 dB là **0,005294 dB**.
- Bundle mới Bi4c_brg (P1-278 build, không đụng audioEngine `4cc961dd`): tone không hồi quy ngoài dải pass; không kết luận nhân quả từ bundle.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,080440 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,075248 | −0,5 L | 3,94 |
| b | **0,080440** | −0,5 R | 8,14 |
| c | 0,053097 | −0,5 R | 8,68 |
| d | 0,020969 | +0,5 L | 8,74 |

- Tốt hơn 277 (0,082630); biên tới giới hạn 0,040 dB. VID gồm cửa sổ đầu = 0,080440 dB (head không còn là max). Kết luận đứng giữ nguyên: VID là nhiễu pass theo nhịp rAF.

### §2.3 Vid head — 4/4 SẠCH, chuỗi 4/4 0 → 1 + cơ chế nổ 277

| pass | head (dB) | load1 | warmup | rAF vid-case (fps) | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|---|
| a | +0,031314 | 3,94 | 188 | 42,4 | 0,384 |
| b | +0,029662 | 8,14 | 240 | 37,8 | 0,387 |
| c | +0,018046 | 8,68 | 242 | 42,0 | 0,557 |
| d | +0,035943 | 8,74 | 207 | 40,5 | 0,428 |

- Max |head| **0,035943 dB** (pass d) — sạch 4/4, chuỗi **0 → 1**. Cả 4 head dương (277: 3/4 âm, nổ −0,704).
- **Cơ chế nổ 277 (điều tra theo brief, không đổi chuẩn đo; `head278-analysis.py/.txt`):** cửa sổ đầu verdict tính theo wall t ∈ [0,4, 1,0) s, nhưng media currentTime (ct) lag sau wall theo nhịp rAF/decode đầu pass, và RMS analyser còn trên đoạn ramp leo mức khi ct còn nhỏ. 277b (nổ −0,703586): ct trong cửa sổ đầu chỉ 0,062–0,341 s, **mean ct 0,222 s**, 16 mẫu — phần lớn cửa sổ nằm trên ramp nên RMS bị kéo xuống. 277c (sạch duy nhất +0,009388): mean ct 0,468 s. 278 cả 4 pass: mean ct **0,384–0,557 s**, ct đầu cửa sổ 0,221–0,299 s — ramp đã qua phần lớn trước khi cửa sổ mở, head chỉ còn +0,018…+0,036 dB. Tương quan mean-ct ↔ head qua 8 pass 277+278 đơn điệu rõ (0,222→−0,704; 0,284→−0,198; 0,337→−0,077; 0,384→+0,031; 0,387→+0,030; 0,428→+0,036; 0,468→+0,009; 0,557→+0,018). Load1 không giải thích (278b/c/d load1 8,14–8,74 vẫn sạch; 277d load1 0,44 vẫn nổ). Kết luận: vid head là artefact lag ct đầu pass so với cửa sổ wall cố định, không phải hồi quy audio; chuẩn đo giữ nguyên theo brief, parent quyết có ghi nhận cơ chế này vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [0,1,0,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (volkey 18:29:49–18:45:17Z; kfvol 18:45:22–18:47:23Z; boot e5d35a51…, bundle Bi4c_brg, gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,162 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 3.755 | 100,7 | 0,137 | 38 | 0,045 |
| 2 | 5.249 | 86,3 | 0,159 | 39 | 0,029 |
| 3 | 5.241 | 84,3 | **0,162** | 38 | 0,018 |
| 4 | 5.220 | 24,8 | 0,161 | 37 | 0,019 |
| 5 | 5.330 | 34,8 | 0,161 | 37 | 0,021 |
| 6 | 5.395 | 30,2 | 0,160 | 37 | 0,018 |
| 7 | 5.295 | 25,4 | 0,155 | 37 | 0,022 |
| 8 | 5.401 | 31,2 | 0,161 | 37 | 0,018 |

- Max v2 **0,162 dB** (run3) — **8/8 ĐẠT**, bằng max 275/276/277. Lag-fit 37–39 ms; run1 frame thấp (3.755) + residual 0,045 là outlier nhiễu rAF, v2 max thấp nhất đợt (0,137).
- `probe278-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk278.mp4`).
- 0 file `*-watch.log` (0 flag trong các run này).

### §3.2 Kfvol / W1' — 4/4 ĐẠT, chuỗi ≤0,0315 dB GÃY 10 → 0

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) |
|---|---|---|---|
| 1 | +0,0169 / **−0,0326** | −0,1081 / −0,0903 | 0,0641 |
| 2 | +0,0177 / −0,0278 | −0,1064 / −0,0965 | 0,0437 |
| 3 | +0,0157 / −0,0264 | +0,0020 / +0,0045 | 0,0236 |
| 4 | +0,0199 / −0,0214 | −0,0133 / −0,0027 | 0,0216 |

- **W1' max 0,0326 dB (run1 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0164). **Chuỗi ≤0,0315 dB gãy 10 → 0** vì run1 vượt mốc chuỗi 0,0011 dB; 3/4 run còn lại ≤0,0315.
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 15.** Max 0,1081 dB (run1) — thấp hơn 277 (0,1652).
- Ramp R1 (chẩn đoán): run1 +0,0327/−0,1725; run2 −0,0643/−0,2583; run3 +0,1517/−0,0502; run4 −0,0277/−0,2275.
- `probe278-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 2/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT (pan a–d + q1–q7, 18:18:07–18:29:01Z, UI 5/5)

| pass | case ≥0,90× | warmup | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|---|
| a | 0/4 | 188 | 3,94 | 41,2 | +0,094 |
| b | 0/4 | 240 | 8,14 | 37,5 | +0,077 |
| c | 0/4 | 242 | 8,68 | 47,2 | +0,050 |
| d | 0/4 | 207 | 8,74 | 39,2 | −0,003 |
| q1 | 0/4 | 245 | 5,38 | 34,5 | −0,026 |
| q2 | 0/4 | 190 | 3,88 | 32,8 | +0,028 |
| q3 | 0/4 | 195 | 1,37 | 40,7 | +0,042 |
| q4 | 0/4 | 225 | 0,81 | 36,0 | +0,077 |
| q5 | 0/4 | 305 | 0,49 | 39,4 | +0,087 |
| q6 | 0/4 | 211 | 9,70 | 42,6 | +0,057 |
| q7 | 2/4 | 210 | 9,79 | 45,4 | −0,014 |

- **Tổng 2/44 case ≥0,90×** — tốt hơn 277 (0/44), kém 276 (4/44). **Trigger (f)-266 VẪN KÍCH HOẠT (2/44 ≤ 5/44)**, đợt thứ 4 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0. Cả 2 case đạt ở q7 cuối (sweep 0,92× rAF 54,3 fps; vid 0,94× rAF 55,2 fps) — khi nhịp rAF phiên vọt lên, ct/wall đạt ngay, tái xác nhận đồng hồ = nhịp rAF.
- **Điều kiện đo:** khe sau DECODE GO ~18:15Z, không W1 chồng — load1 đầu pass cao (a–d 3,94–8,74; q6/q7 9,70/9,79 do lane song song) nhưng q3–q5 load1 0,49–1,37 vẫn 0/12 và rAF 36,0–40,7 — tranh chấp phiên song song + nhịp rAF từng phiên, không phải load1 đơn thuần. Warmup 188–305, 1/11 ≥300 (277: 0/11; 276: 3/11).
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,043**, min −0,034 / max +0,124 (277: +0,053; 276: +0,044). Chi tiết ct/wall: a 0,45/0,59/0,76/0,58×; b 0,55/0,53/0,55/0,56×; c 0,71/0,79/0,81/0,64×; d 0,63/0,66/0,65/0,69×; q1 0,63/0,58/0,58/0,61×; q2 0,53/0,52/0,52/0,50×; q3 0,53/0,76/0,67/0,58×; q4 0,54/0,50/0,52/0,53×; q5 0,69/0,53/0,51/0,54×; q6 0,64/0,63/0,65/0,69×; q7 0,65/0,58/0,92/0,94×. Chi tiết rAF từng case trong `clock278-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên (272–278 tái xác nhận). App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (18:49:23–18:49:46Z, load1 1,44, boot e5d35a51…)

- Idle 601 frame/10,00 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 602/10,016 s = **60,1 fps** (max 16,8 ms) — khớp tuyệt đối baseline 273–277. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/60,0 fps, 0 longtask (18:49:52–18:50:29Z, load1 1,02, bundle Bi4c_brg)

- `profile278.mjs` (rAF trong page + longtask observer + CDP trace, 2 phase × 12 s): idle 721 frame = **60,1 fps**, 0 longtask; loaded 723 frame/12,058 s = **60,0 fps**, 0 longtask; gap p99 16,8 ms cả hai. Trace zip trong kit. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — SẠCH ×4 + ducking + 1-clip + preview đa-lá (mix1–mix4 18:47:30–18:48:37Z; duck/1clip/preview 18:48:43–18:49:19Z, boot e5d35a51…)

- **AB flat240/nested240 4/4 byte-identical:** wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` (khớp 269–277); start_time 0,978 cả hai; PSNR inf. Chuỗi sạch đề xuất **13 → 14**. Driver `render278pf-mix.mjs` chạy sạch 4 lần liên tiếp, gate CLEAR trước/sau từng lần, copy results → runN ngay sau mỗi lần; 0 watch-log.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–277); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (277: −31,68/−31,76; lệch L 0,02 dB ở lưới 2 số thập phân — render không byte-identical ở clip này theo số đo, ghi trung thực, không phải verdict); [5,75–6,00) null.
- **Preview đa-lá (bundle Bi4c_brg):** max |Δ| aligned **0,0131 dB** (277: 0,0180); warmup-throwaway 327 frame; raw max 2,9158 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 18:17:21–18:17:59Z (gate CLEAR, boot e5d35a51…): RMS khớp 263–277 — pm1 L −27,11; pm0.5 L −27,82 / R −35,48; p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 18:51:01Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng ~18:52Z)

- **DECODE-278 (P3):** marker giữa 17:44:07–17:44:52Z, GO giữa 18:14:54–18:15:39Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file trong cửa DECODE.**
- **W1-278 (T4): không cửa nào chồng lúc P2 đo** — gate CLEAR đầu/cuối mọi run 18:17–18:51Z, 0 watch-log. P2 không tự phán W1/yên #142.
- **Reboot: không reboot trong đợt** (boot e5d35a51… từ 17:32:23Z, kiểm 18:51Z không đổi).
- **Đã nộp .done lúc P2 đóng:** T01, T1, T2, P1, P3, T5, T7, T8 (8 lane). Chưa thấy .done: P4, T4, T56, T9, T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 277 thật (§0) — `verify278-out.txt` 36.290 B / 458 dòng.
- **Thiếu sót trung thực:** (1) Đồng hồ 2/44, trigger (f)-266 vẫn kích hoạt đợt 4 liên tiếp — chỉ q7 đạt 2 case khi rAF vọt 54–55 fps. (2) Chuỗi W1' ≤0,0315 dB gãy 10 → 0 (run1 0,0326, vượt mốc 0,0011 dB; verdict 4/4 ĐẠT không đổi). (3) 1-clip đuôi L lệch 0,02 dB so 277 ở lưới làm tròn (−31,70 vs −31,68). (4) Cột load1 cuối run volkey vẫn không tái hiện được (script không log) — bỏ cột, không bịa số.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 279 (parent quyết FINAL ở §14.2-278)

1. **Tone: chuỗi 31 → 32** (ĐẠT 0/56, max 0,049706 dB trên bundle mới Bi4c_brg, biên 0,005294 dB).
2. **VID: 0,080440 dB (0/28 ĐẠT, biên 0,040 dB). Vid head 4/4 SẠCH, max |head| 0,035943 — chuỗi 4/4 0 → 1; cơ chế lag-ct §2.3 (mean ct cửa sổ đầu 0,222 s ở pass nổ 277b vs 0,384–0,557 s ở 278).**
3. **Volkey v2: 8/8 ĐẠT (max 0,162 dB). W1': 4/4 ĐẠT nhưng chuỗi ≤0,0315 dB gãy 10 → 0 (max 0,0326). W1-head spike không tái phát đợt 15 (max 0,1081 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 2/44 + trigger (f)-266 VẪN KÍCH HOẠT; diff +0,043; probe baseline 60,1 fps giữ nguyên; app 60,1/60,0 fps. Parent quyết lịch đo 279; P2 giữ mục chuẩn §4 + probe.**
5. **Postfix: SẠCH ×4, chuỗi 13 → 14.** Ducking khớp tuyệt đối; 1-clip đuôi L lệch 0,02 dB; preview đa-lá aligned 0,0131 dB.
6. **DECODE GO ~18:15Z, không reboot trong đợt; W1 không chồng P2 — số DECODE/W1/yên do T10/parent.**
7. **P2: 0 F mới tự nhận; 0 file trong cửa DECODE; 0 ứng viên chồng W1; tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 278 (kit, xem `paths-loop/phase9-round278-p2.txt`):** `round278-p2/{pan278{a,b,c,d,q1..q7}-results.json, pan278*-run.log, analyze278-results.txt, max278-results.txt, warmup278-results.txt, clock278-results.txt, head278-analysis.{py,txt}, volkey278-preview-run{1..8}.json, volkey278-analyze-run{1..8}.txt, volkey278-run{1..8}.out, kfvol278-xcheck-results-run{1..4}.json, kfvol278-analyze-run{1..4}.txt, kfvol278-run{1..4}.out, render278-results.json, render278-vk-results.json, render278-kfvol-xcheck-results.json, probe278-{rvk,kfvol}.json, raf278-probe-results.json, profile278-results.json, verify278-out.txt, ref277/}` + `round278-p2-postfix/{measure278pf-ab-results-run{1..4}.json, render278pf-duck-results.json, render278pf-1clip-results.json, preview278pf-results.json}`.
