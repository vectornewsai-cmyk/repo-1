# PHASE9_ROUND277_P2_LIMITS — P2-277 (tone / VID / vid head / volkey / W1' / đồng hồ / probe / postfix — ĐO TRÊN BUNDLE MỚI Hc_mF8-U, KHE SAU DECODE GO, W1 MỞ GIỮA POSTFIX)

Đợt 277 mở 14:35:51Z 11/12/2026 (21:35:51 +07); FREEZE ~16:35:51Z; hạn cứng 17:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-276 (§14.2 (i)(q), agg `docs/PHASE9_ROUND276_LIMITS.md`, KHÔNG SẠCH, chuỗi sạch dừng #52):** tone ĐẠT 0/56, max 0,048300 dB trên CFSnJYnR, chuỗi 29→30, biên 0,006700 dB; VID 0/28 max 0,071447 dB; vid head 4/4 SẠCH max |head| 0,025029 dB, chuỗi 4/4 0→1; volkey v2 8/8 max 0,162 dB; W1' 4/4 max 0,0265 dB, chuỗi ≤0,0315 dB 8→9; W1-head spike không tái phát đợt 13; đồng hồ KHÔNG ĐẠT chuẩn (ii) 4/44, trigger (f)-266 VẪN KÍCH HOẠT; probe 60,1/60,1 fps; app 59,6/58,9 fps; postfix sạch ×4, chuỗi 11→12; (q) parent-276 = 85.
- **Boot: đổi giữa đợt.** Mở đợt boot 04d6cb04-1ded-4095-b59a-3db2c07b84c9 (uptime -s 14:34:59Z). **Reboot 15:10:56Z** → boot 79f32260-32b3-4ff2-966d-f67166648a1d, giết DECODE driver giữa normal-b + waiter P2. Mọi phép đo P2 (15:43–16:26Z) trên boot 79f32260…; setup/verify trước reboot trên boot 04d6cb04….
- **Bundle FLIP đầu đợt: CFSnJYnR (md5 `d642632c…`, lúc mở) → `index-Hc_mF8-U.js` (md5 `ec41680ed970c9fe7257f3068af10cda`, waiter thấy 14:42:55Z, P1-277 build; P1 .done 16:07:35Z theo waiter, bundle không đổi sau đó, kiểm lại 16:26Z).** Mọi phép đo P2 trên Hc_mF8-U (pan JSON ghi `bundleName=index-Hc_mF8-U.js` cả 11 pass; profile JSON cùng bundle/md5). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269–276); `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–276).
- **DECODE-277 (P3-277 là thẩm quyền):** marker lên giữa 14:43:40–14:44:25Z (waiter P2 poll 45 s), driver 14:47:16Z, long OK 14:52:37Z, normal-a OK 14:58:54Z, **reboot 15:10:56Z giữa normal-b**; driver chạy lại 15:12:10Z (marker stale được đặt lại), long OK 15:17:11Z, a OK 15:24:21Z, b OK 15:29:50Z, c OK 15:34:42Z, **GO 15:41:48Z** (waiter thấy marker dọn 15:42:01Z). **P2 KHÔNG đo/ghi trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 14:38–14:39Z trước marker; waiter chỉ ghi /tmp).
- **W1-277: MỞ GIỮA LÚC P2 ĐO POSTFIX.** P2 đo render/pan/volkey/kfvol 15:43–16:13Z trong khe sau GO, gate CLEAR trước từng run. Gate-check 16:13:53Z bắt W1-ACTIVE (marker mtime 16:13Z, attempt1) — P2 dừng, không ghi; marker dọn giữa 16:15:37–16:17:30Z. Postfix mix1 chạy 16:17:34–16:17:58Z (gate CLEAR); **mix2 bắt đầu 16:17:58Z gate CLEAR, W1 attempt2 mở giữa run (marker mtime 16:18Z), guarded-write chặn ghi kết quả, mix2 exit 2 lúc 16:18:09Z, gate-check ngay sau ĐỎ — P2 dừng, không copy kết quả mix2**; marker dọn giữa 16:21:41–16:23:26Z; mix2 chạy lại sạch 16:23:32Z + mix3/mix4/duck/1clip/preview/probe/profile/tsc 16:23–16:26Z gate CLEAR từng run. **File P2 trong cửa W1: cần T4/parent quét phán** — ứng viên duy nhất là output render postfix `out/` + log mix2 ghi trong khoảng 16:17:58–16:18:09Z khi marker lên giữa run (kết quả JSON bị guarded-write chặn, không ghi); mọi run khác bắt đầu/kết thúc ngoài cửa theo gate-check. Watcher `*-watch.log`: 0 file trong /tmp/round277-p2 (watcher không kịp ghi log trong ~giây marker lên trước khi mix2 thoát — ghi trung thực, không dùng làm bằng chứng 0 flag cho mix2). T4/parent phán W1/yên #141.
- **Kit:** `hidden_files/round277-p2/` + `round277-p2-postfix/`, copy từ kit 276 (loại `ref275/`/`ref275pf/` + `verify/` cũ), dữ kiện 276 chuyển vào `ref276/` (97 file) + `ref276pf/` (19 file), rename digit-safe 276→277 (43 file rename, sed 32 file code 336 chỗ; 0 file code còn "276" — kiểm `grep -P`). `gate277.sh` 8 đường marker (3 W1 + 5 DECODE). Waiter `wait277-p2.sh` chạy 14:39:54Z (chết theo reboot 15:10:56Z), khởi lại 15:11:57Z, log /tmp, ghi chuyển trạng thái bundle/DECODE/P1-done ở trên; waiter thoát khi P1 .done 16:07:35Z nên không ghi chuyển trạng thái W1 — gate-check bắt W1 trực tiếp.
- **Verification kit: KHỚP 6/6** trên dữ kiện 276 thật (`verify/` dựng lại từ `ref276/`, chạy 14:38:50–14:39:21Z, gate CLEAR, trước DECODE): (1) analyze tone 0,048 / vid 0,071 / dropout thực [0,0,0,0]; (2) max tone 0,048300 / vid 0,071447 gồm cửa sổ đầu bằng nhau; (3) warmup head a −0,019185 / b +0,010438 / c +0,025029 / d −0,012958; (4) clock 4/44, diff +0,044 (min −0,020 / max +0,132); (5) volkey run2 v2 max 0,148, lag-fit 39 ms, residual 0,039; (6) kfvol run2 W1' v2 +0,0176/−0,0231, W1-head v2 −0,1668/−0,1697. Bằng chứng: `round277-p2/verify277-out.txt` 36.043 B, 455 dòng, 6 section.
- **Kỷ luật gate: gate-check `|| exit 1` thật sự NGAY TRƯỚC MỖI lần ghi/chạy** — setup/verify (14:38–14:39Z, trước DECODE), render + probe + 11 pan + analyze/max/warmup/clock + 8 volkey + 4 kfvol (15:43–16:13Z, sau GO, trước W1), postfix/probe/profile/tsc (16:17–16:26Z, quanh 2 cửa W1) đều kiểm gate trước từng run + copy kết quả. **Gate ĐỎ 3 lần và P2 dừng đúng:** 16:13:53Z (W1 attempt1, trước postfix), 16:18:09Z (sau mix2 bị guarded-write chặn, W1 attempt2), và không ghi gì trong lúc chờ marker dọn.

## §1. Verdict — ĐO MỚI 277 (parent quyết FINAL ở §14.2-277)

- **Tone: ĐẠT — max 0,049553 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **30 → 31**. Biên tới ngưỡng 0,005447 dB (276: 0,006700 — hẹp hơn). Đo trên bundle MỚI Hc_mF8-U (276: CFSnJYnR), `audioEngine.ts` không đổi — tone tệ hơn 276 0,001253 dB. Không đo sâu gain smoothing (điều kiện lặp lại >0,053 dB không xảy ra). Tone gồm cửa sổ đầu 0,066217 dB (pass a, không phải verdict).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,082630 dB** (pass a, −0,5 R) — tệ hơn 276 (0,071447) 0,011183 dB, biên tới giới hạn 0,037 dB.
- **Vid head: 1/4 SẠCH, max |head| 0,703586 dB** (a −0,076612 / b −0,703586 / c +0,009388 / d −0,197546; ngưỡng sạch 0,05 dB) — chuỗi 4/4 **1 → 0**. Nổ nặng nhất từ trước tới nay ở pass b (rAF vid-case 28,5 fps, warmup 187 frame — thấp nhất đợt); pass c sạch duy nhất có rAF vid-case 37,4 fps + warmup 237. Khớp cơ chế rAF/warmup đầu pass.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** (run6 và run8). Bằng 275/276 (0,162). Lag-fit 37–41 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0291 dB** (run4 R). **Chuỗi ≤0,0315 dB 9 → 10** — cả 4 run ≤0,0315, biên 0,0024 dB. `probe277-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 14.** Max 0,1652 dB (run1 v2), xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (276: 4/44; 275: 1/44), **trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)** — đợt thứ 3 liên tiếp trong vùng trigger. rAF trung bình từng pass 30,0–42,9 fps (276: 39,5–54,4) — thấp hơn hẳn 276 dù khe sau GO; warmup 187–237 frame, 0/11 pass ≥300 (276: 3/11). Diff trung bình +0,053 (min −0,047 / max +0,156). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 601 frame/10,00 s, loaded 602/10,016 s, gap max 16,8 ms cả hai, load1 2,19) — khớp tuyệt đối baseline 273–276, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 60,1 fps loaded (0 longtask), load1 1,63, bundle Hc_mF8-U** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–276), start_time 0,978, PSNR inf. Chuỗi sạch đề xuất **12 → 13**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,68/−31,76 (khớp); preview đa-lá max |Δ| aligned 0,0180 dB, warmup-throwaway 326 frame.
- **tsc: exit 0** lúc 16:26:31Z (từ `apps/web`, bundle Hc_mF8-U).
- **P2: 0 F mới tự nhận; 0 file trong cửa DECODE; W1 mở giữa postfix mix2 — guarded-write chặn kết quả, ứng viên file trong cửa W1 để T4/parent quét phán (§0).**

## §2. Tone / VID / vid head (pan a–d 15:44:13–15:48:27Z; q1–q7 15:48:39–15:55:41Z; UI 5/5 mọi pass, boot 79f32260…, bundle Hc_mF8-U)

### §2.1 Tone — max 0,049553 dB, 0/56 ĐẠT — TRÊN BUNDLE MỚI Hc_mF8-U

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | **0,049553** | mp3 −0,5 L | 4,68 | 196 |
| b | 0,046489 | mp3 −0,5 R | 2,31 | 187 |
| c | 0,044151 | wav −0,5 R | 0,73 | 237 |
| d | 0,049488 | mp3 −0,5 R | 0,44 | 197 |

- Max toàn đợt **0,049553 dB** (pass a). Cụm 4 pass 0,0442–0,0496. Biên tới ngưỡng 0,055 dB là **0,005447 dB**.
- Bundle mới Hc_mF8-U (P1-277 build, không đụng audioEngine `4cc961dd`): tone không hồi quy ngoài dải pass; không kết luận nhân quả từ bundle.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,082630 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | **0,082630** | −0,5 R | 4,68 |
| b | 0,041011 | +0,5 R | 2,31 |
| c | 0,030611 | −0,5 L | 0,73 |
| d | 0,060416 | +0,0/+0,5 L | 0,44 |

- Tệ hơn 276 (0,071447); biên tới giới hạn 0,037 dB. VID gồm cửa sổ đầu = 0,703586 dB (head pass b). Kết luận đứng giữ nguyên: VID là nhiễu pass theo nhịp rAF.

### §2.3 Vid head — 1/4 SẠCH, chuỗi 4/4 1 → 0

| pass | head (dB) | load1 | warmup | rAF trung bình pass / vid-case (fps) |
|---|---|---|---|---|
| a | −0,076612 | 4,68 | 196 | 34,3 / 37,6 |
| b | **−0,703586** | 2,31 | 187 | 30,0 / 28,5 |
| c | +0,009388 | 0,73 | 237 | 39,0 / 37,4 |
| d | −0,197546 | 0,44 | 197 | 33,3 / 34,1 |

- Max |head| **0,703586 dB** (pass b) — nổ 3/4, chỉ c sạch. Chuỗi 4/4 **1 → 0**.
- Cơ chế rAF/warmup đứng vững: pass nổ nặng nhất b có rAF vid-case thấp nhất (28,5 fps) + warmup thấp nhất (187); pass sạch duy nhất c có warmup cao nhất trong a–d (237). Load1 không giải thích (d load1 thấp nhất 0,44 vẫn nổ −0,198).
- Dropout thực **[0,0,0,0]** (thô [0,1,0,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (volkey 15:55:49–16:11:40Z; kfvol 16:11:44–16:13:36Z; boot 79f32260…, bundle Hc_mF8-U, gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,162 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 3.541 | 181,7 | 0,136 | 39 | 0,035 |
| 2 | 4.799 | 97,0 | 0,155 | 38 | 0,025 |
| 3 | 3.883 | 84,5 | 0,158 | 37 | 0,021 |
| 4 | 4.221 | 201,4 | 0,119 | 41 | 0,075 |
| 5 | 5.088 | 111,8 | 0,161 | 38 | 0,028 |
| 6 | 4.782 | 32,3 | **0,162** | 37 | 0,018 |
| 7 | 4.948 | 91,5 | 0,147 | 39 | 0,032 |
| 8 | 5.403 | 37,6 | **0,162** | 37 | 0,021 |

- Max v2 **0,162 dB** (run6/run8) — **8/8 ĐẠT**, bằng max 275/276. Lag-fit 37–41 ms; run4 residual 0,075 + lag 41 ms là outlier nhiễu rAF, v2 max vẫn thấp nhất đợt (0,119).
- `probe277-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk277.mp4`).
- 0 file `*-watch.log` (0 flag trong các run này; W1 chưa mở).

### §3.2 Kfvol / W1' — 4/4 ĐẠT, chuỗi ≤0,0315 dB 9 → 10

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) |
|---|---|---|---|
| 1 | +0,0173 / −0,0284 | −0,1652 / −0,1602 | 0,0808 |
| 2 | +0,0166 / −0,0267 | −0,1642 / −0,1552 | 0,0793 |
| 3 | +0,0180 / −0,0231 | −0,0435 / −0,0435 | 0,0351 |
| 4 | +0,0185 / **−0,0291** | −0,1219 / −0,1079 | 0,0748 |

- **W1' max 0,0291 dB (run4 R) — 4/4 ĐẠT** (ngưỡng 0,049). **Chuỗi ≤0,0315 dB 9 → 10.**
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 14.** Max 0,1652 dB (run1).
- Ramp R1 (chẩn đoán): run1 +0,1455/−0,0605; run2 +0,1239/−0,0854; run3 +0,1524/−0,0461; run4 −0,0774/−0,2778.
- `probe277-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 0/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT (pan a–d + q1–q7, 15:44:13–15:55:41Z, UI 5/5)

| pass | case ≥0,90× | warmup | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|---|
| a | 0/4 | 196 | 4,68 | 34,3 | +0,098 |
| b | 0/4 | 187 | 2,31 | 30,0 | −0,003 |
| c | 0/4 | 237 | 0,73 | 39,0 | −0,017 |
| d | 0/4 | 197 | 0,44 | 33,3 | +0,051 |
| q1 | 0/4 | 189 | 9,13 | 33,0 | +0,065 |
| q2 | 0/4 | 210 | 11,15 | 34,5 | +0,105 |
| q3 | 0/4 | 189 | 11,03 | 42,9 | +0,096 |
| q4 | 0/4 | 212 | 7,68 | 37,2 | +0,137 |
| q5 | 0/4 | 234 | 3,70 | 39,3 | +0,011 |
| q6 | 0/4 | 190 | 2,11 | 35,9 | +0,016 |
| q7 | 0/4 | 237 | 0,85 | 37,4 | +0,022 |

- **Tổng 0/44 case ≥0,90×** — tệ hơn 276 (4/44) và 275 (1/44). **Trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)**, đợt thứ 3 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0.
- **Điều kiện đo:** khe sau DECODE GO 15:41:48Z, trước W1 (W1 mở 16:13Z) — cùng khe như 276 nhưng rAF thấp hơn hẳn (30,0–42,9 vs 39,5–54,4 fps) và warmup thấp hơn (187–237, 0/11 ≥300 vs 276: 262–355, 3/11 ≥300). Load1 q1–q4 vọt 7,68–11,15 do lane song song; nhưng a–d load1 0,44–4,68 vẫn 0/16 và rAF 30,0–39,0 — tranh chấp phiên song song + nhịp rAF từng phiên, không phải load1 đơn thuần. Reboot giữa DECODE đẩy lịch đo muộn hơn 276 ~75 phút, vào vùng nhiều lane cùng nộp/đo cuối đợt.
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,053**, min −0,047 / max +0,156 (276: +0,044; 275: +0,056). Chi tiết ct/wall: a 0,46/0,48/0,47/0,48×; b 0,51/0,50/0,52/0,48×; c 0,63/0,64/0,73/0,67×; d 0,48/0,50/0,49/0,50×; q1 0,47/0,54/0,47/0,47×; q2 0,46/0,47/0,46/0,47×; q3 0,52/0,47/0,73/0,75×; q4 0,57/0,63/0,57/0,63×; q5 0,74/0,75/0,62/0,47×; q6 0,57/0,63/0,58/0,54×; q7 0,59/0,59/0,54/0,69×. Chi tiết rAF từng case trong `clock277-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên (272–277 tái xác nhận). App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (16:25:04–16:25:26Z, load1 2,19, boot 79f32260…)

- Idle 601 frame/10,00 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 602/10,016 s = **60,1 fps** (max 16,8 ms) — khớp tuyệt đối baseline 273–276. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/60,1 fps, 0 longtask (16:25:26–16:26:03Z, load1 1,63, bundle Hc_mF8-U)

- `profile277.mjs` (rAF trong page + longtask observer + CDP trace, 2 phase × 12 s): idle 721 frame = **60,1 fps**, 0 longtask; loaded 723 frame/12,028 s = **60,1 fps**, 0 longtask; gap p99 16,8 ms cả hai. Trace zip trong kit. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — SẠCH ×4 + ducking + 1-clip + preview đa-lá (mix1 16:17:34Z; mix2 bị W1 chặn 16:18:09Z, chạy lại 16:23:32Z; mix3/mix4/duck/1clip/preview 16:23:46–16:24:54Z, boot 79f32260…)

- **AB flat240/nested240 4/4 byte-identical:** wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` (khớp 269–276); start_time 0,978 cả hai; PSNR inf. Chuỗi sạch đề xuất **12 → 13**. Driver `render277pf-mix.mjs` chạy sạch 4 lần (16:17:34/16:23:32/16:23:46/16:24:00Z) + 1 lần bị W1 guarded-write chặn (16:17:58–16:18:09Z, không tính, chạy lại); copy results → runN ngay sau mỗi lần sạch + gate CLEAR.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–276); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,68 / R −31,76** (khớp); [5,75–6,00) null.
- **Preview đa-lá (bundle Hc_mF8-U):** max |Δ| aligned **0,0180 dB** (276: 0,0139); warmup-throwaway 326 frame; raw max 2,9168 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 15:43:19–15:44:03Z (gate CLEAR, boot 79f32260…): RMS khớp 263–276 — pm1 L −27,11; pm0.5 L −27,82 / R −35,48; p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 16:26:31Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng ~16:27Z)

- **DECODE-277 (P3):** marker ~14:44Z, driver 14:47:16Z, reboot 15:10:56Z giữa normal-b, driver chạy lại 15:12:10Z, GO 15:41:48Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file trong cửa DECODE.**
- **W1-277 (T4): 2 cửa mở trong lúc P2 đo postfix** — attempt1 marker 16:13Z, dọn giữa 16:15:37–16:17:30Z; attempt2 marker 16:18Z giữa postfix mix2, dọn giữa 16:21:41–16:23:26Z. P2 dừng đúng gate cả hai lần; mix2 bị guarded-write chặn kết quả và chạy lại sạch sau khi marker dọn. **Ứng viên file P2 trong cửa W1 attempt2: output render/log postfix mix2 ghi 16:17:58–16:18:09Z — T4/parent quét phán** (P2 không tự phán 0 file cho khoảng này). Ngoài khoảng đó, mọi run P2 gate CLEAR đầu/cuối.
- **Reboot: 15:10:56Z giữa DECODE** (04d6cb04… → 79f32260…); không reboot trong lúc P2 đo (kiểm 16:26Z boot không đổi).
- **Đã nộp .done lúc P2 đóng:** T01, T1, T2, T5, T7, P1, P3, P4, T4, T56, T8, T9 (12 lane). Chưa thấy .done: T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 276 thật (§0) — `verify277-out.txt` 36.043 B / 455 dòng.
- **Thiếu sót trung thực:** (1) Đồng hồ 0/44, trigger (f)-266 vẫn kích hoạt, tệ hơn 276 (4/44) — rAF/warmup thấp hơn hẳn dù cùng khe sau-GO-trước-W1; reboot giữa DECODE đẩy lịch đo muộn vào vùng tranh chấp cuối đợt. (2) Vid head nổ 3/4, max 0,703586 dB — nặng nhất từ trước tới nay, chuỗi 4/4 gãy 1→0. (3) W1 mở giữa postfix mix2: guarded-write chặn kết quả JSON nhưng output render/log trong ~11 s đầu run có thể nằm trong cửa attempt2 — để T4/parent quét; watcher không kịp ghi `*-watch.log`. (4) Cột load1 cuối run volkey vẫn không tái hiện được (script không log) — bỏ cột, không bịa số.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không mock; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii); không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 278 (parent quyết FINAL ở §14.2-277)

1. **Tone: chuỗi 30 → 31** (ĐẠT 0/56, max 0,049553 dB trên bundle mới Hc_mF8-U, biên 0,005447 dB).
2. **VID: 0,082630 dB (0/28 ĐẠT, biên 0,037 dB). Vid head 1/4 SẠCH, max |head| 0,703586 — chuỗi 4/4 1 → 0.**
3. **Volkey v2: 8/8 ĐẠT (max 0,162 dB). W1': 4/4 ĐẠT, chuỗi ≤0,0315 dB 9 → 10. W1-head spike không tái phát đợt 14 (max 0,1652 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 0/44 + trigger (f)-266 VẪN KÍCH HOẠT; diff +0,053; probe baseline 60,1 fps giữ nguyên; app 60,1/60,1 fps. Parent quyết lịch đo 278 (điều phối dừng lane nặng / đo sớm hơn, hoặc chấp nhận chuẩn (ii) không đạt trong cấu trúc 13 lane); P2 giữ mục chuẩn §4 + probe.**
5. **Postfix: SẠCH ×4, chuỗi 12 → 13.** Ducking/1-clip khớp tuyệt đối; preview đa-lá aligned 0,0180 dB.
6. **DECODE GO 15:41:48Z sau reboot giữa cửa + driver chạy lại; W1 2 cửa, mix2 bị chặn + chạy lại — số DECODE/W1/yên do T10/parent.**
7. **P2: 0 F mới tự nhận; 0 file trong cửa DECODE; ứng viên file trong W1 attempt2 (mix2 ~11 s) để T4/parent quét; tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 277 (kit, xem `paths-loop/phase9-round277-p2.txt`):** `round277-p2/{pan277{a,b,c,d,q1..q7}-results.json, pan277*-run.log, analyze277-results.txt, max277-results.txt, warmup277-results.txt, clock277-results.txt, volkey277-preview-run{1..8}.json, volkey277-analyze-run{1..8}.txt, volkey277-run{1..8}.out, kfvol277-xcheck-results-run{1..4}.json, kfvol277-analyze-run{1..4}.txt, kfvol277-run{1..4}.out, render277-results.json, render277-vk-results.json, render277-kfvol-xcheck-results.json, probe277-{rvk,kfvol}.json, raf277-probe-results.json, profile277-results.json, verify277-out.txt, ref276/}` + `round277-p2-postfix/{measure277pf-ab-results-run{1..4}.json, render277pf-duck-results.json, render277pf-1clip-results.json, preview277pf-results.json}`.
