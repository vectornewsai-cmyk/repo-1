# PHASE9_ROUND256_P2_LIMITS.md — P2-256: Audio Mixer — tone/volkey/W1'/đồng hồ/postfix + 3 bundle A/B

**Đợt:** 256 = đợt thứ 64 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — tiếp tục chuỗi tone/volkey/W1'/đồng hồ + postfix mix; P1 A/B time-33 vs frame-2 vs off chạy cùng đợt. Mở lượt cron 12:35:51 +07 08/12/2026 (05:35:51Z) trên boot #219; **REBOOT #39 (#219→#220) lúc 05:40:07Z GIỮA ĐỢT** (xem §6). Hạn nộp sớm ~07:35:51Z, hạn cứng 08:35:51Z 08/12/2026 (15:35:51 +07).

**CẢNH BÁO NGUỒN GỐC:** P2 trích các quyết ADOPTED dưới đây CHỈ từ §14.2-255 bản parent thật (agg `f4cdeb44`, (q) parent-255 = 45, ĐỢT SẠCH #36) — P2 đọc trực tiếp trên đĩa trong lượt này. P2 KHÔNG viết aggregate-255/256, KHÔNG viết §14.2-255/256, KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent.

**Quyết ADOPTED parent-255 (agg `f4cdeb44`):** r255 = 14/39/39/35; 204–255 = 649/2.941/2.761/2.717; tone 0/56 ĐẠT (max 0,049335 dB), **chuỗi 9 → 10**; VID 0/28 ĐẠT; **cửa sổ đầu vid 4/4 SẠCH lần 3 liên tiếp (chuỗi 2 → 3)**; volkey A 8/8 ĐẠT cả v1 (max 0,235 dB) và v2 (max 0,163 dB) — LẦN ĐẦU; estimator v2 sửa nhiễu pha; lag-fit trễ 37–40 ms cả 8 run (τ=0,005 còn hiệu lực); **W1' [0,4,0,8) 4/4 ĐẠT (chuỗi ≤0,0315 dB 1 → 5)**; **đồng hồ ĐẠT (chuỗi đứt 0 → 1)** — load1 ghi đầy đủ 11/11 pass; 5 pass yên q1–q5, q1–q4 đạt 4/4; postfix mix 2/2 SẠCH; dị thường start_time KHÔNG tái diễn (0/2); CA #87 TÍNH (cf 64 s); F-218 39 → 40; (m) #217 = 1 FINAL; ENOSPC #215/#216 UNDETERMINED FINAL; Replay #217 KHÔNG CHẠY (chuỗi FULL 5 → 0); RAM-min 254 live 156.960 kB — CÔNG NHẬN kỷ lục mới; POSTBOOT #217 = FAIL FINAL; #218 = PASS (chưa FINAL); Marker 144 → 145; STALE GIỮ 21; DECODE 92 → 95 (3 F); W1 F-255-T4-1 = F NHẸ; yên #120 hợp lệ (P3' 74 → 75); O8 FULL PASS (chuỗi 6 → 7); harness 5/5 PASS.

## 0. Verdict: TONE 0/56 ĐẠT (CHUỖI 10 → 11) — VID 0/28 ĐẠT — CỬA SỔ ĐẦU VID 4/4 SẠCH LẦN 4 LIÊN TIẾP (CHUỖI 3 → 4) — VOLKEY A 8/8 ĐẠT CẢ v1 (MAX 0,220 dB) VÀ v2 (MAX 0,162 dB) — W1' 4/4 ĐẠT (MAX v1 0,0300 / v2 0,0304 dB; CHUỖI ≤0,0315 dB 5 → 9) — ĐỒNG HỒ: 6 PASS YÊN (q2–q7), 2 PASS YÊN ĐẦU (q2+q3) ĐỀU 4/4 — ĐỦ ĐIỀU KIỆN ĐẠT THEO CHUẨN (ii), CHUỖI 1 → 2 (PARENT QUYẾT) — POSTFIX MIX 2/2 SẠCH (DỊ THƯỜNG START_TIME KHÔNG TÁI DIỄN) — 3 BUNDLE A/B TRONG ĐỢT, KHÔNG CHÊNH LỆCH ĐO ĐƯỢC GIỮA CÁC ARM — REBOOT #39 GIỮA ĐỢT (05:40:07Z), P2 KHÔNG MẤT SỐ ĐO

- **TONE: 0/56 ĐẠT — max 0,049266 dB** (pass a, mp3 −0,5 R), ngưỡng 0,055 dB. Chuỗi 0/56: 10 → 11 (parent quyết).
- **VID: 0/28 ĐẠT — max 0,059405 dB** (pass c, −0,5 R), giới hạn 0,12 dB.
- **Cửa sổ đầu vid 4/4 SẠCH lần thứ 4 liên tiếp:** a −0,037389 / b −0,022351 / c +0,019085 / d +0,015505 dB (max 0,037389 dB < ngưỡng chuỗi 0,05 dB). Chuỗi vào đợt là 3 — **parent quyết chuỗi có lên 4 hay không**.
- **VOLKEY A: 8/8 ĐẠT cả v1 (max 0,220 dB) và v2 (max 0,162 dB)** — lần thứ 2 liên tiếp 8/8 cả hai estimator. v2 Δ[1,2) L ≈ 0,00 dB cả 8 run (−0,015 → +0,008); v2 [1,2) R −0,127 → −0,162 dB là artefact render đã biết. Lag-fit trễ 37–41 ms cả 8 run (residual 0,017–0,064 dB) — khớp 254 (36–39 ms) / 255 (37–40 ms): fix τ=0,005 giữ nguyên hiệu quả trên cả 3 bundle đợt này.
- **VOLKEY B / W1': 4/4 ĐẠT (v1 max 0,0300 dB; v2 max 0,0304 dB).** Chuỗi ≤0,0315 dB: vào đợt là 5 → **5 → 9** (parent quyết). Tiêu chí cũ W1 2/4 ĐẠT (run 1: 0,0339 / run 3: 0,0163 dB — lần đầu tiêu chí cũ đạt 2 run trong một đợt; run 2: 0,0643 / run 4: 0,0845 VƯỢT, toàn bộ ở đầu [0,2,0,4)).
- **ĐỒNG HỒ: load1 đã ghi đầy đủ 11/11 pass (a/b/c/d/q1–q7).** Yên (load1 ≤3,0 + warmup ≥300): **q2–q7 (6 pass)** — q1 không yên (load1 3,03, chỉ vượt 0,03). Tốc độ: **q2+q3 (2 pass yên đầu) đều 4/4**; q4+q7 4/4; q5/q6 3/4 (vid 0,89×). Pass a–d không yên (warmup a/b/d <300; load1 d 7,47). **Parent quyết verdict đồng hồ** (dữ kiện nghiêng về ĐẠT nếu chuẩn (ii) tính theo 2 pass yên đầu — q2+q3 đều 4/4, như tiền lệ 255 tính q1+q2; nếu tính cả 6 pass yên thì 4/6 đạt 4/4 — xem §3.7).
- **POSTFIX MIX: 2/2 SẠCH — dị thường start_time KHÔNG tái diễn.** Cả 2 lần: flat/nested start_time 0,978/0,978, wav+mp4 byte-identical (9247185e/6318429b), aligned Δ 0,0000 dB. Ducking ΔM1 −1,2185/−1,2381 identical postfix-241→255; audiomix 6-spec byte-identical postfix-241; 1-clip `1b0e264c` identical; preview đa-lá aligned max 0,0141 dB ĐẠT (trên bundle arm B).
- **3 BUNDLE A/B TRONG ĐỢT (P1-256):** pan a–d + volkey run 1 trên DG2okmXj (f29f2c8a — bundle cuối 255); volkey run 2–8 + kfvol run 1–2 trên **arm A time-33 = index-DADCQ5Ks.js** (6d3aec53); kfvol run 3–4 + q1–q7 + preview postfix trên **arm B frame-2 = index-CRvYlVlt.js** (5f134995). Cả 2 bundle mới đều chứa fix τ=0,005. **Không chênh lệch đo được giữa các arm** trên volkey/W1'/đồng hồ (xem §3.4/§3.6/§3.7).
- **REBOOT #39 giữa đợt (05:40:07Z, #219→#220):** P2 KHÔNG mất số đo (kit setup + kiểm pipeline xong TRƯỚC reboot; render chạy SAU reboot trên #220; chưa bắt đầu preview nào trước reboot). Xem §6.
- **Code đợt này: 0 FILE ĐỔI trong repo-1** (P2 không đổi code sản phẩm; 3 bundle mới là của P1-256). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 254/255; GAIN_SMOOTHING_TC = 0,005 GIỮ. tsc exit 0; unit test `media.fpsProbe94P2.test.ts` PASS 12/12 FAIL 0.
- **Gate P2: 0 vi phạm.** DECODE: 0 file trong cửa (marker lên ~05:49:11Z, xuống ~06:41:42Z; lần chạy preview đầu tiên 06:43:53Z — sau khi marker xuống). W1: 0 lần marker HIỆN trong mọi lần kiểm gate của P2 (06:43–07:16Z); **W1-ACTIVE lên lúc 07:17:21Z (SAU khi P2 đo xong, trong lúc P2 viết LIMITS)** — P2 KHÔNG ghi file nào vào repo-1 khi marker HIỆN (LIMITS viết vào kit trước, copy sang repo-1 sau khi marker xuống — xem §6).
- **LƯU Ý (A):** P2 chạy render server-side (ffmpeg) 05:41:29–05:42:19Z, TRONG slot (A) 05:35:51–05:45:51Z (sau reboot #39, trước khi marker DECODE lên) — P2 ghi rõ để parent/P3 đối chiếu khi phán (A); P2 không chạy preview/Chromium nào trong slot. Marker DECODE lên sau slot → KHÔNG SỚM (xem §3.9).

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **Chuỗi đo giữ vững toàn diện lần thứ 2 liên tiếp:** tone 11, cửa sổ đầu vid sạch lần 4, volkey A 8/8 cả hai estimator lần 2, W1' 4/4 (chuỗi ≤0,0315 dB lên 9), đồng hồ đủ điều kiện ĐẠT lần 2. Không có hồi quy nào trên audio mixer sau 2 đợt.
2. **A/B của P1 không làm lệch audio:** volkey/W1'/đồng hồ đo trên cả 3 bundle (DG2okmXj + arm A time-33 + arm B frame-2) cho số khớp nhau trong 0,01–0,03 dB — chế độ ước lượng stabilize không chạm tới gain chain. Lag-fit trễ 37–41 ms trên cả 3 bundle, chứng minh fix τ=0,005 còn hiệu lực sau mọi lần rebuild.
3. **Tiêu chí cũ W1 lần đầu đạt 2/4 run trong một đợt** (run 1: 0,0339 / run 3: 0,0163 dB) — transient khởi động [0,2,0,4) đã bớt tệ so với 255 (0/4). W1' (chuẩn đứng) vẫn 4/4 ĐẠT.
4. **Đồng hồ media — lần thứ 2 liên tiếp đủ dữ kiện phán:** 6 pass yên (q2–q7), 4/6 đạt 4/4; 2 pass yên đầu q2+q3 đều 4/4. Máy yên hẳn sau khi DECODE xuống (load1 q1–q7: 3,03 → 0,82).
5. **Postfix mix — dị thường start_time KHÔNG tái diễn đợt này (0/2).** Hồ sơ gộp: 251: 1/2; 253: 0/2; 254: 1/2 (flat); 255: 0/2; **256: 0/2**. Cả hai lần chạy giống hệt nhau hoàn toàn.
6. **Reboot #39 giữa đợt** — lần thứ 2 liên tiếp reboot rơi giữa đợt đo của P2 (#37 ở 255, #39 ở 256); lần này P2 không mất gì (chưa bắt đầu preview trước reboot).

## 2. Bối cảnh + baseline (đối chiếu aggregate parent-255 §14.2 + LIMITS P2-255)

- **KHÔNG đổi code sản phẩm đợt này (P2):** `audioEngine.ts` md5 `4cc961dd` — KHỚP 254/255; GAIN_SMOOTHING_TC = 0,005 (:315; `setTargetAtTime` :824/:844). P2 không build lại dist.
- **Dist đổi 2 lần trong đợt (P1-256 rebuild A/B — P2 ghi `bundleName`/`bundleMd5` từng run nên mọi bảng đều đối chiếu đúng bundle):** lúc mở đợt: `index-DG2okmXj.js` (md5 `f29f2c8a`, 1.812.167 B — bundle cuối đợt 255); **~06:50–06:52Z → `index-DADCQ5Ks.js` (md5 `6d3aec53`, 1.812.256 B — arm A time-33, theo log run-A của P1-256)** — volkey run 2 bắt đầu 06:50:03Z đã dùng DADCQ5Ks; **~07:04:50Z → `index-CRvYlVlt.js` (md5 `5f134995`, 1.811.983 B — arm B frame-2, theo log run-B của P1-256)** — kfvol run 3 bắt đầu 07:05:09Z đã dùng CRvYlVlt. Cả 2 bundle mới đều chứa fix τ=0,005 (CRvYlVlt: grep thấy `setTargetAtTime(0,a,.005)` + `setTargetAtTime(0,i,.005)` + 1 node `.001`; DADCQ5Ks đã bị thay thế trước khi P2 grep — P2 chỉ xác minh qua lag-fit volkey 37–41 ms trên DADCQ5Ks, khớp code chưa fix ~62 ms). Pan a–d + volkey run 1 trên DG2okmXj; volkey run 2–8 + kfvol run 1–2 trên DADCQ5Ks; kfvol run 3–4 + q1–q7 + preview postfix trên CRvYlVlt.
- Media khớp 255 (md5): `volkey256-gains.json` byte-identical 255 (`7c4289a8` — cùng keyframes, cùng 801 điểm); `tone-stereo-8s.wav` + `vid-audio-8s.mp4` + `tone-stereo-8s.mp3` byte-identical 255.
- **Boot:** mở đợt trên #219 (btime 1796704963 = 04:42:43Z — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` lúc mở đợt). **REBOOT #39 (#219→#220) lúc 05:40:07Z** (btime mới 1796708407; boot_id mới c913aebb-8dce-4d0b-bde0-46f61e0e716d; journal #219 ĐÃ MẤT — P2 tự kiểm 05:49Z: `uptime -s` = 05:40:07, journalctl chỉ idx 0 = c913aebb; worker báo P2 lúc 05:48:46Z, T10-256b đã ghi nhận trước đó). #219 sống 3.444 s. Phân bổ boot theo phép đo: setup kit + kiểm pipeline v2/kfvol trên **#219** (hoàn tất trước reboot); render 6-spec/rvk/kfvol + mọi lần chạy preview (pan a–d, volkey 8 run, kfvol 4 run, q1–q7, postfix) trên **#220**. (m) #219/#220: T2-256 lo — P2 chỉ ghi thời điểm reboot.
- **Cửa DECODE đợt 256:** marker `DECODE-MEASURING` (hidden_files) **chưa HIỆN lúc P2 kiểm 05:48:45Z, ĐÃ HIỆN lúc kiểm 05:49:11Z** (file mtime 05:52:38Z — P3 chạm lại hoặc tạo lại marker sau khi lên); xuống lúc **~06:41:42Z** (driver-256.log của P3: `06:41:42 MARKER DECODE-MEASURING GO (trap, driver-256 ket thuc/bi kill)`; P2 kiểm 06:43:41Z đã VẮNG). P2: 0 file ghi vào repo-1 trong cửa; trong cửa P2 chỉ đọc file + kiểm pipeline v2/kfvol trên dữ kiện 255 ở /tmp + chờ; KHÔNG chạy preview trong cửa (lần chạy preview đầu tiên: pan-a 06:43:53Z — sau khi marker xuống 06:41:42Z). **Ngoại lệ duy nhất: render server-side (ffmpeg) 05:41:29–05:42:19Z — TRƯỚC khi marker lên, nhưng TRONG slot (A); xem §3.9.**
- **Cửa W1 của T4-256:** P2 kiểm gate trước mọi lần chạy 06:43–07:16Z — **0 lần W1-ACTIVE HIỆN**. Marker **W1-ACTIVE (repo-1) lên lúc 07:17:21Z** (file mtime; gate P2 07:15:10Z còn sạch; gate ~07:19Z đã DO — SAU khi P2 đo xong toàn bộ, trong lúc P2 viết LIMITS). T4-256 đo yên #121 — P2 chỉ ghi thời điểm + gate chặn đúng, không phán lượt hợp lệ.

## 3. Đo lường

### 3.1 Render 6-spec (đối chiếu byte-identical)

`render256.mjs` chạy 05:41:29–05:42:01Z (boot #220, render server-side, không dùng bundle). ffprobe: start_time = 0,0 cho cả 6 mp4 (P2 kiểm qua probe256.py — xem §8). Cả 6 mp4 **md5 byte-identical 253/254/255** (pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55 — khớp từng file). `render.js` fac778ec không đổi, không có drift.

### 3.2 Tone — 0/56 ĐẠT (max 0,049266 dB)

Pan a/b/d/c — `pan256.mjs`, warm-up chuẩn, UI 5/5 cả 4 pass (trackPan50=0,5, quay lại 0). Sweep: 0 dropout THỰC cả 4 pass. Loop-wrap 0 cả 4 pass × 4 case. Input giống 255: wav/mp3 L/R 0,0442 (−27,09 dBFS); vid L 0,0441/R 0,0442.

| pass | thời gian (Z) | boot | bundle | load1 | warmup | tone max ngoài cửa sổ đầu | vid max ngoài cửa sổ đầu |
|---|---|---|---|---|---|---|---|
| a | 06:43:53–06:44:52 | #220 | DG2okmXj | 2,09 | 211 | 0,049 dB | 0,044 dB |
| b | 06:44:56–06:45:56 | #220 | DG2okmXj | 0,92 | 219 | 0,044 dB | 0,044 dB |
| c | 06:45:58–06:46:51 | #220 | DG2okmXj | 2,59 | 342 | 0,046 dB | 0,059 dB |
| d | 06:46:55–06:47:52 | #220 | DG2okmXj | 7,47 | 274 | 0,047 dB | 0,045 dB |

**TONE: max CHÍNH XÁC 0,049266 dB — 0/56 ô vượt 0,055 dB** (top 5: a mp3 −0,5 R +0,049266; a mp3 −0,5 L +0,049213; d mp3 −0,5 R +0,046823; c mp3 −0,5 L +0,046496; d mp3 −0,5 L +0,045840 — toàn bộ top đều là pan −0,5, như 248–255). **VID: max 0,059405 dB — 0/28 ô vượt 0,12 dB** (top: c −0,5 R +0,059405; d −0,5 L +0,044777; a −0,5 L −0,044315; b +1,0 R +0,043833; c −0,5 L +0,036598). Chi tiết đầy đủ: `analyze256-results.txt` + `max256-results.txt`.

Đối chiếu 255: tone max 0,049335 dB → 256: 0,049266 dB (tốt hơn 0,00007 dB, biên an toàn còn 0,0057 dB); vid max 255: 0,047211 dB → 256: 0,059405 dB (tệ hơn 0,012 dB — vẫn trong biên an toàn 0,061 dB so với ngưỡng 0,12). Chuỗi 0/56: 10 → 11 (parent-255 đã chấp nhận 9 → 10).

### 3.3 Cửa sổ đầu (warm-up chuẩn) — 4/4 SẠCH LẦN 4 LIÊN TIẾP

| pass | wav L | mp3 L | vid L |
|---|---|---|---|
| a | +0,018155 | +0,023376 | **−0,037389** |
| b | +0,016146 | +0,020318 | **−0,022351** |
| c | +0,019223 | +0,020785 | **+0,019085** |
| d | +0,017301 | +0,019492 | **+0,015505** |

Vid cửa sổ đầu max |Δ| = 0,037389 dB (pass a) — **4/4 sạch theo ngưỡng chuỗi 0,05 dB** (255: 4/4, max 0,012469 dB; 254: 4/4, max 0,019696 dB; 253: 4/4, max 0,031995 dB). Chuỗi vào đợt 256 là 3 (parent-255 đã chấp nhận 2 → 3); đợt này 4/4 nên **parent quyết chuỗi có lên 4 hay không**. Chi tiết: `warmup256-results.txt`.

### 3.4 Volkey case A — 8/8 ĐẠT CẢ v1 VÀ v2 (LẦN THỨ 2 LIÊN TIẾP)

Render `rvk256` (05:42:01–05:42:11Z, boot #220): wav md5 `e332aa90` — byte-identical rvk242–255; start_time 0,0. Gains kỳ vọng từ `computeClipGain` thật → 801 điểm, byte-identical 245–255 (md5 gains.json `7c4289a8`). Cửa sổ render các run byte-identical 255: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12.

| run | thời gian (Z, gate → lưu xong) | boot | bundle | warmup | frames | wall | ctMax | firstSound | v1 max ngoài [0,1) | v2 max ngoài [0,1) | lag-fit δ / residual | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 06:48:00–06:50:03 | #220 | DG2okmXj | 245 | 3.819 | 90,07 s | 7,98 | 111,0 ms | **0,220 dB** | **0,152 dB** | 39 ms / 0,037 dB | **ĐẠT** |
| 2 | 06:50:03–06:52:03 | #220 | DADCQ5Ks (A) | 281 | 3.721 | 90,09 s | 7,98 | 185,4 ms | **0,202 dB** | **0,142 dB** | 39 ms / 0,032 dB | **ĐẠT** |
| 3 | 06:52:03–06:54:06 | #220 | DADCQ5Ks (A) | 197 | 4.618 | 90,10 s | 7,98 | 187,1 ms | **0,123 dB** | **0,148 dB** | 38 ms / 0,029 dB | **ĐẠT** |
| 4 | 06:54:06–06:56:00 | #220 | DADCQ5Ks (A) | 359 | 5.341 | 90,01 s | 7,98 | 36,4 ms | **0,202 dB** | **0,156 dB** | 37 ms / 0,019 dB | **ĐẠT** |
| 5 | 06:56:00–06:57:53 | #220 | DADCQ5Ks (A) | 357 | 5.284 | 90,05 s | 7,98 | 45,2 ms | **0,211 dB** | **0,162 dB** | 37 ms / 0,018 dB | **ĐẠT** |
| 6 | 06:57:53–06:59:49 | #220 | DADCQ5Ks (A) | 293 | 4.813 | 90,00 s | 7,98 | 93,8 ms | **0,125 dB** | **0,159 dB** | 37 ms / 0,017 dB | **ĐẠT** |
| 7 | 06:59:49–07:01:43 | #220 | DADCQ5Ks (A) | 301 | 3.418 | 90,03 s | 7,98 | 114,2 ms | **0,139 dB** | **0,149 dB** | 41 ms / 0,064 dB | **ĐẠT** |
| 8 | 07:01:43–07:03:42 | #220 | DADCQ5Ks (A) | 212 | 4.239 | 90,04 s | 7,98 | 276,4 ms | **0,198 dB** | **0,127 dB** | 40 ms / 0,054 dB | **ĐẠT** |

Bảng Δ chi tiết 8 run — v1 (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −1,008/−1,021 | −1,021/−1,031 | −0,657/−0,669 | −0,961/−0,974 | −0,992/−0,999 | −0,928/−0,937 | −0,949/−0,959 | −0,913/−0,922 |
| [1,2) | +0,220/+0,082 | −0,067/−0,202 | +0,012/−0,123 | −0,069/−0,202 | −0,073/−0,211 | +0,011/−0,125 | +0,139/+0,004 | +0,198/+0,061 |
| [2,3) | −0,061/−0,053 | +0,108/+0,117 | +0,066/+0,075 | +0,080/+0,088 | +0,010/+0,019 | −0,007/+0,005 | +0,123/+0,130 | +0,099/+0,103 |
| [3,4) | +0,066/+0,075 | +0,059/+0,066 | −0,013/−0,005 | +0,023/+0,034 | +0,023/+0,030 | −0,008/−0,000 | −0,011/−0,002 | −0,011/−0,004 |
| [4,5) | +0,007/−0,007 | +0,038/+0,025 | +0,003/−0,012 | +0,004/−0,010 | −0,006/−0,019 | +0,019/+0,004 | +0,027/+0,016 | −0,004/−0,020 |
| [5,6) | −0,004/−0,005 | −0,047/−0,044 | +0,029/+0,029 | −0,024/−0,022 | −0,014/−0,012 | −0,028/−0,025 | −0,072/−0,073 | −0,021/−0,023 |
| [6,7) | +0,013/+0,012 | +0,013/+0,013 | +0,012/+0,012 | +0,010/+0,009 | +0,012/+0,012 | +0,011/+0,011 | +0,014/+0,012 | +0,011/+0,012 |
| [7,8) | −0,146/−0,144 | −0,108/−0,105 | −0,030/−0,031 | −0,068/−0,071 | −0,039/−0,036 | −0,074/−0,072 | −0,076/−0,077 | −0,072/−0,069 |

Bảng Δ chi tiết 8 run — v2 (nội suy lưới ct đều 10 ms; verdict chính):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,949/−0,963 | −0,944/−0,953 | −0,475/−0,488 | −1,027/−1,041 | −1,087/−1,094 | −0,953/−0,961 | −0,958/−0,967 | −0,881/−0,891 |
| [1,2) | −0,015/−0,152 | −0,008/−0,142 | −0,012/−0,148 | −0,022/−0,156 | −0,023/−0,162 | −0,024/−0,159 | −0,014/−0,149 | +0,008/−0,127 |
| [2,3) | +0,024/+0,031 | +0,023/+0,032 | +0,032/+0,042 | +0,031/+0,039 | +0,030/+0,038 | +0,033/+0,044 | +0,021/+0,029 | +0,031/+0,036 |
| [3,4) | +0,017/+0,025 | +0,019/+0,025 | +0,018/+0,027 | +0,023/+0,033 | +0,023/+0,030 | +0,023/+0,031 | +0,017/+0,026 | +0,003/+0,011 |
| [4,5) | +0,008/−0,006 | +0,011/−0,003 | +0,006/−0,009 | +0,004/−0,010 | +0,006/−0,007 | +0,008/−0,008 | +0,011/−0,001 | +0,005/−0,010 |
| [5,6) | −0,018/−0,019 | −0,007/−0,003 | −0,016/−0,017 | −0,024/−0,022 | −0,023/−0,022 | −0,023/−0,021 | −0,018/−0,020 | −0,021/−0,024 |
| [6,7) | +0,012/+0,012 | +0,012/+0,013 | +0,012/+0,012 | +0,010/+0,009 | +0,012/+0,012 | +0,011/+0,012 | +0,012/+0,012 | +0,014/+0,015 |
| [7,8) | +0,010/+0,009 | +0,008/+0,011 | +0,011/+0,011 | +0,009/+0,011 | +0,011/+0,014 | +0,011/+0,011 | +0,011/+0,010 | +0,008/+0,011 |

Chi tiết đầy đủ từng run: `volkey256-analyze-run1..8.txt`.

**Kết luận case A (8 run):** **8/8 ĐẠT cả v1 (max 0,220 dB) và v2 (max 0,162 dB)** — lần thứ 2 liên tiếp kể từ khi đo volkey A. v2 [1,2) L ≈ 0,00 dB cả 8 run (−0,015 → +0,008); v2 [1,2) R −0,127 → −0,162 dB là artefact render đã biết (render R to hơn render L ~0,40 dB ở bin [1,2,1,5) — xem §3.5). Lag-fit trễ 37–41 ms cả 8 run (residual 0,017–0,064 dB) — khớp 254 (36–39 ms) / 255 (37–40 ms): fix τ=0,005 còn hiệu lực trên cả 3 bundle. Phân bố mẫu [1,2) cân bằng cả 8 run (mean_ct 1,462–1,508; [1,0,1,2) n=11–16 vs [1,8,2,0) n=10–15). Lịch sử case A: 248: 2/4 vượt; 249: 0/8 vượt (max 0,284 dB); 250: 1/8 vượt (0,342 dB); 251: 0/8 vượt (max 0,176 dB); 252: 1/8 vượt (0,413 dB); 253: 1/8 vượt (0,398 dB); 254: 1/8 vượt (0,318 dB — nhiễu pha); 255: 0/8 vượt (v1 max 0,235 dB; v2 max 0,163 dB); **256: 0/8 vượt (v1 max 0,220 dB; v2 max 0,162 dB)**.

**So sánh arm trên volkey A:** run 1 (DG2okmXj): v1 0,220 / v2 0,152, lag 39 ms; run 2–8 (arm A time-33): v1 max 0,211 / v2 max 0,162, lag 37–41 ms — **không chênh lệch đo được giữa DG2okmXj và arm A**. (Arm B frame-2 không có run volkey A đợt này — kfvol + đồng hồ đo trên arm B, xem §3.6/§3.7.)

### 3.5 Đo dày quanh biên t=1,0 s trong [1,2) — vẫn là trễ hằng số, không phải transient biên

`volkey256-dense.py` (8 run; bin 50 ms đầu cửa sổ, rồi 100/300/500 ms; `volkey256-dense.txt`): bin [1,0,1,05) KHÔNG phải lớn nhất trong bất kỳ run nào (lại bác giả thuyết transient ngay sau biên — như 249–255; [1,0,1,05) ΔL −0,070 → +0,111 dB, ΔR +0,020 → +0,218 dB). Artefact render kênh R ở [1,2,1,5) VẪN CÓ ở cả 8 run (ΔR −0,373 → −0,574 dB — đã biết từ 249). Δ sub-bin lớn nhất từng run ngoài artefact R: run 1 [1,5,2,0) +0,221/+0,215 (v1) — v2 đưa về +0,011/+0,014 ở [1,5,2,0) trong bảng window 1 s, chứng tỏ cũng là nhiễu pha (xem §3.4).

### 3.6 Volkey case B (kfvol237) + W1' = [0,4, 0,8) — ĐO THEO QUYẾT (k)-250/(k)-254

Render `kfvol237` (05:42:11–05:42:19Z, boot #220): wav md5 `ded03b96` — byte-identical P1-237/242–255; start_time 0,0. Preview `kfvol256-xcheck.mjs` (4 run; run 1–2 trên arm A DADCQ5Ks, run 3–4 trên arm B CRvYlVlt; warmup 355–382 frame).

| run | thời gian (Z) | boot | bundle | warmup | frames | wall | endCt | clock | W1 cũ max \|Δ\| | W1' v1 max \|Δ\| | W1' v2 max \|Δ\| | verdict cũ / W1' |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 07:03:59–07:04:32 | #220 | DADCQ5Ks (A) | 373 | 477 | 8,52 s | 7,94 | 0,932× | **0,0339 dB** | **0,0280 dB** | **0,0274 dB** | **ĐẠT / ĐẠT** |
| 2 | 07:04:33–07:05:08 | #220 | DADCQ5Ks (A) | 382 | 489 | 8,96 s | 7,94 | 0,886× | **0,0643 dB** | **0,0300 dB** | **0,0297 dB** | **VƯỢT / ĐẠT** |
| 3 | 07:05:09–07:05:41 | #220 | CRvYlVlt (B) | 360 | 478 | 7,98 s | 7,92 | 0,992× | **0,0163 dB** | **0,0231 dB** | **0,0226 dB** | **ĐẠT / ĐẠT** |
| 4 | 07:05:42–07:06:11 | #220 | CRvYlVlt (B) | 355 | 477 | 7,95 s | 7,92 | 0,996× | **0,0845 dB** | **0,0300 dB** | **0,0304 dB** | **VƯỢT / ĐẠT** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 | run 3 | run 4 |
|---|---|---|---|---|
| W1 [0,2,0,8) (cũ) | −0,0032/−0,0339 | −0,0312/−0,0643 | +0,0163/−0,0112 | −0,0571/−0,0845 |
| W1-head [0,2,0,4) v1 | −0,0409/−0,0414 | −0,1287/−0,1302 | +0,0151/+0,0128 | −0,2087/−0,1976 |
| W1-head [0,2,0,4) v2 | −0,0303/−0,0342 | −0,1663/−0,1671 | +0,0093/+0,0060 | −0,1612/−0,1490 |
| W1' [0,4,0,8) v1 (chuẩn đứng) | +0,0174/−0,0280 | +0,0186/−0,0300 | +0,0169/−0,0231 | +0,0163/−0,0300 |
| W1' [0,4,0,8) v2 | +0,0167/−0,0274 | +0,0187/−0,0297 | +0,0171/−0,0226 | +0,0163/−0,0304 |
| W2 [1,7,2,3) | +0,0223/+0,0083 | +0,0224/+0,0126 | +0,0246/+0,0102 | +0,0251/+0,0103 |
| R1 (chẩn đoán) | +0,2986/+0,1068 | −0,1701/−0,3723 | −0,0344/−0,2306 | +0,1865/−0,0164 |

**W1' 4/4 ĐẠT (v1 max 0,0300 dB; v2 max 0,0304 dB)** — chuỗi ≤0,0315 dB: vào đợt 5 → **5 → 9** (parent quyết). Tiêu chí cũ W1 2/4 ĐẠT đợt này (run 1: 0,0339 / run 3: 0,0163 — lần đầu tiêu chí cũ đạt 2 run trong một đợt; 241–255: 15/42 run vượt; 256: 2/4 vượt). F-243-P2-1 ĐÃ ĐÓNG ở (k)-250 — lần vượt tiêu chí cũ này không mở lại F; parent quyết nếu cần F mới cho tiêu chí cũ (như 253/254/255).

**So sánh arm trên W1':** arm A (run 1–2): v1 max 0,0300 / v2 max 0,0297; arm B (run 3–4): v1 max 0,0300 / v2 max 0,0304 — **không chênh lệch đo được giữa arm A và arm B**. W1-head tệ nhất run 4 (arm B, v1 −0,2087 dB) nhưng W1' vẫn 0,0300/0,0304 dB — transient khởi động không lan sang đuôi cửa sổ.

### 3.7 Đồng hồ media — LOAD1 ĐÃ GHI ĐẦY ĐỦ 11/11 PASS; 6 PASS YÊN (q2–q7), 2 PASS YÊN ĐẦU (q2+q3) ĐỀU 4/4

Chuẩn (ii): yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy — `pan256.mjs` ghi `load1` + `load1Z` vào JSON từng pass). ĐẠT = cả 2 pass yên đầu đều 4/4 case ≥0,90× (tiền lệ 255: q1+q2).

| pass | boot | bundle | load1 trước | warmup | wav | mp3 | sweep | vid | yên? | verdict tốc độ |
|---|---|---|---|---|---|---|---|---|---|---|
| a | #220 | DG2okmXj | **2,09** | **211** | 0,69× | 0,59× | 0,58× | 0,55× | KHÔNG (warmup) | context — 0/4 |
| b | #220 | DG2okmXj | **0,92** | **219** | 0,57× | 0,75× | 0,58× | 0,73× | KHÔNG (warmup) | context — 0/4 |
| c | #220 | DG2okmXj | **2,59** | **342** | 0,96× | 0,92× | 0,91× | 0,62× | **YÊN** | context — 3/4 |
| d | #220 | DG2okmXj | **7,47** | **274** | 0,94× | 0,80× | 0,72× | 0,62× | KHÔNG (load1 + warmup) | context — 1/4 |
| q1 | #220 | CRvYlVlt (B) | **3,03** | **359** | **0,99×** | **0,99×** | **0,94×** | **1,00×** | KHÔNG (load1 3,03 > 3,0) | 4/4 — ngoài chuẩn yên |
| q2 | #220 | CRvYlVlt (B) | **1,50** | **360** | **0,95×** | **1,01×** | **1,00×** | **0,99×** | **YÊN** | **4/4** |
| q3 | #220 | CRvYlVlt (B) | **1,15** | **359** | **1,00×** | **1,00×** | **1,00×** | **0,95×** | **YÊN** | **4/4** |
| q4 | #220 | CRvYlVlt (B) | **1,32** | **356** | **1,00×** | **0,93×** | **0,97×** | **1,00×** | **YÊN** | **4/4** |
| q5 | #220 | CRvYlVlt (B) | **1,68** | **357** | 0,91× | **1,01×** | 0,96× | 0,89× | **YÊN** | 3/4 |
| q6 | #220 | CRvYlVlt (B) | **1,13** | **301** | 0,93× | **1,00×** | 0,94× | 0,89× | **YÊN** | 3/4 |
| q7 | #220 | CRvYlVlt (B) | **0,82** | **355** | **1,00×** | **0,94×** | **1,00×** | **1,00×** | **YÊN** | **4/4** |

**Verdict đồng hồ đợt 256 — P2 báo dữ kiện, parent quyết:** lần thứ 2 liên tiếp có đủ cả hai điều kiện yên để phán theo chuẩn (ii): **6 pass yên (q2–q7), trong đó 4 pass đạt 4/4 (q2, q3, q4, q7)**; q5/q6 yên nhưng chỉ 3/4 (vid 0,89× — sát ngưỡng). 2 pass yên đầu (q2+q3) đều 4/4 → **ĐẠT theo chuẩn (ii) như tiền lệ 255** (chuỗi ĐẠT sau đứt ở 253: 1 → 2 nếu parent chấp nhận). Nếu tính cả 6 pass yên thì 4/6 đạt 4/4. **Dữ kiện bổ sung:** q1 đạt 4/4 nhưng load1 3,03 — chỉ vượt ngưỡng yên 0,03 (nếu nới ngưỡng lên 3,1 thì 7 pass yên, 5/7 đạt 4/4); máy tải nặng lúc mở đợt preview (load1 pass d: 7,47 — các luồng khác bắt đầu chạy nặng sau khi DECODE xuống); sau đó yên hẳn (load1 q2–q7: 0,82–1,68). Đồng hồ volkey (ct 7,0 @wall, tính từ mẫu preview): 0,784/0,693/0,543/0,809/1,002/0,998/0,942/1,003× (run 1–8) — run 1–4 chậm (máy tải nặng lúc DECODE vừa xuống), run 5–8 về ~1,00×; kfvol 4 run 0,886–0,996× (endCt/wall). Chi tiết ctMax/totalMs/frames: `clock256-results.txt`.

**Lưu ý:** pass c YÊN theo chuẩn (load1 2,59 + warmup 342) nhưng chỉ 3/4 (vid 0,62×) — P2 tính c là pass context (pass a–d đo tone, không phải pass yên chuyên dụng q); chuẩn (ii) tính trên các pass q. Nếu tính c vào thì 2 pass yên đầu theo thứ tự thời gian là c+q2 (3/4 + 4/4) — P2 ghi rõ để parent quyết cách tính (tiền lệ 255 chỉ tính các pass q).

### 3.8 Postfix mix — 2/2 SẠCH, DỊ THƯỜNG START_TIME KHÔNG TÁI DIỄN

Workdir `round256-p2-postfix/` (copy postfix-255, rename 255→256; bổ sung `rms256pf.py` bị thiếu lúc copy — xem §5). Mix flat240/nested240 (`render256pf-mix.mjs`, lần 1: 07:13:14–07:13:37Z; lần 2: 07:13:37–07:13:58Z), ducking (`render256pf-duck.mjs`, 07:14:03Z), audiomix 6-spec (`render256pf.mjs`, 07:12:47Z), 1-clip R-240-1 (`render256pf-1clip.mjs`, 07:14:14Z), preview đa-lá (`preview256pf.mjs`, 07:14:28–07:14:59Z, warmup 305 frame, bundle CRvYlVlt arm B).

- **Mix flat↔nested — CẢ 2 LẦN SẠCH HOÀN TOÀN:** lần 1: flat240 start_time **0,978** (nested240 0,978), wav flat `9247185e` = nested `9247185e`, mp4 flat `6318429b` = nested `6318429b`, aligned Δ 0,0000 dB cả 3 cửa sổ; PSNR video inf. Biến thể s byte-identical (wav `63f9fad3`, mp4 `999499c0`). Lần 2: giống hệt lần 1 (cùng md5, cùng start_time, aligned Δ 0,0000 dB). Hồ sơ gộp: 251: 1/2 dị thường (nested); 253: 0/2; 254: 1/2 (flat); 255: 0/2; **256: 0/2 — dị thường KHÔNG tái diễn.** Kết luận: dị thường start_time vẫn là sự cố không xác định, không tái diễn đều (2/10 lần chạy gần nhất dị thường); nội dung luôn giống hệt sau khi căn chỉnh — chỉ start_time dao động 0 ↔ 0,978 s.
- **Lần chạy postfix đầu TIÊN LỖI (07:12:26–07:13:02Z, status=2) — P2 tự sửa:** mix/duck/1clip/preview đều fail ở bước đo RMS vì `rms256pf.py` THIẾU trong kit mới (P2 copy kit chỉ lấy `*.mjs` — xem §5). Render mp4/wav vẫn thành công (file đã có trong `out/` trước khi fail). P2 xác minh nguyên nhân đúng (thiếu file, không phải lỗi render) → copy `rms255pf.py` → `rms256pf.py` (diff 0 sau rename) → chạy lại thành công cả 2 lần mix + duck + 1clip + preview (07:13:14–07:14:59Z). Log lần lỗi ĐÃ GIỮ (`render256pf-mix-run1.log` bản đầu trong /tmp — P2 ghi lại ở đây; file log trong workdir hiện là của lần chạy lại thành công). Audiomix 6-spec chạy thành công ngay lần đầu (07:12:47Z, không dùng rms256pf.py).
- **Ducking: ΔM1 −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246/247/248/249/250/251/252/253/254/255.** M0 −27,092/−27,139; M1 duck −25,297/−25,320 vs off −24,079/−24,082. start_time 0,0 cả hai.
- **Audiomix 6-spec: cả 6 wav byte-identical postfix-241** (md5: pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5); start_time 0,0 cả 6 (ffprobe 2 file mẫu: pm1 0,0 / p0 0,0).
- **1-clip R-240-1:** wav md5 `1b0e264c` — byte-identical oneclip248pf; timing đúng; ffprobe start_time 0,978 (như 255).
- **Preview đa-lá: aligned max |Δ| = 0,0141 dB — ĐẠT (≤0,1 dB)** (255: 0,0145 dB; 254: 0,0141 dB; 253: 0,0131 dB; 251: 0,0085 dB; 250: 0,0145 dB). Bundle CRvYlVlt arm B (5f134995).

### 3.9 (A) — marker KHÔNG sớm (P2 quan sát; verdict thuộc P3-256/parent)

Slot (A) 05:35:51–05:45:51Z: marker DECODE đầu tiên **05:49:11Z** (P2 kiểm 05:48:45Z chưa HIỆN; file mtime 05:52:38Z) — **13m20s SAU khi mở đợt, 3m20s SAU khi slot kết thúc** (255: marker 12m30s sau mở đợt). **KHÔNG SỚM.** **Tuy nhiên, P2 ghi rõ 1 điểm để parent/P3 đối chiếu:** P2 chạy render server-side (ffmpeg, `render256.mjs` + `render256-vk.mjs` + `render256-kfvol-xcheck.mjs`) lúc **05:41:29–05:42:19Z — TRONG slot (A)**, sau reboot #39 (05:40:07Z), trước khi marker DECODE lên. Gate lúc đó SẠCH (chưa có marker nào), render không dùng Chromium/preview, nhưng ffmpeg là tải CPU nặng ~30–50 s. P2 không có dữ kiện RMS=0 (không phải phép đo của P2) nên không xác minh độc lập phần còn lại của (A); verdict (A) thuộc P3-256/parent — P2 chỉ ghi rõ thời điểm chạy render để đối chiếu (khác 255: lần chạy nặng đầu tiên của P2-255 là 03:34:01Z, sau slot ~48 phút).

## 4. Đồng hồ — chi tiết ctMax / totalMs / frames (xem `clock256-results.txt`)

a wav 4,25/6,12/250; mp3 3,55/6,06/217; sweep 4,29/7,37/264; vid 2,74/5,00/165. b wav 3,46/6,11/204; mp3 4,51/5,99/286; sweep 4,30/7,37/253; vid 3,67/5,01/234. c wav 5,77/5,99/350; mp3 5,54/6,00/338; sweep 6,62/7,25/403; vid 3,15/5,08/197. d wav 5,64/5,99/348; mp3 4,78/5,99/297; sweep 5,26/7,31/346; vid 3,15/5,08/202. q1 wav 5,96/6,00/361; mp3 5,95/5,98/353; sweep 6,84/7,31/405; vid 4,99/5,00/301. q2 wav 5,70/6,00/343; mp3 6,03/6,00/361; sweep 7,33/7,30/440; vid 4,96/4,99/300. q3 wav 5,98/5,99/359; mp3 6,03/6,00/359; sweep 7,28/7,31/439; vid 4,73/5,00/290. q4 wav 5,98/5,99/360; mp3 5,60/6,00/347; sweep 7,06/7,31/427; vid 4,97/4,99/300. q5 wav 5,47/6,00/342; mp3 6,03/5,99/360; sweep 7,05/7,32/433; vid 4,42/4,99/274. q6 wav 5,59/5,99/341; mp3 5,99/6,00/360; sweep 6,90/7,33/431; vid 4,45/5,01/286. q7 wav 5,99/5,99/359; mp3 5,65/6,00/350; sweep 7,33/7,31/440; vid 5,00/5,00/301.

**30/44 case ≥0,90× ở pass a–d + q1–q7** (a 0 + b 0 + c 3 + d 1 + q1 4 + q2 4 + q3 4 + q4 4 + q5 3 + q6 3 + q7 4); 255: 27/44. Đồng hồ phân cực rõ: q1–q4 đạt 16/16 case, q5–q6 chỉ 6/8 case (vid 0,89× cả hai), q7 lại 4/4.

## 5. Thay đổi code đợt này: 0 FILE trong repo-1 (P2) — CHỈ script đo trong hidden_files

**Không đổi code sản phẩm (P2).** `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 254/255; GAIN_SMOOTHING_TC = 0,005 GIỮ NGUYÊN (fix gốc đã đóng F-250-P2-1 — không đổi lại). P2 không build lại dist (2 bản build mới DADCQ5Ks/CRvYlVlt là của P1-256, A/B time-33/frame-2).

**Thay đổi script đo (hidden_files, không nằm trong batch push — chỉ LIMITS.md được stage):** KHÔNG đổi logic so với 255 — toàn bộ script 256 là bản copy của 255 với rename 255→256 (diff sau rename = 0 dòng cho 19 file .mjs/.py/.sh + 6 file postfix .mjs; `node --check` + `py_compile` PASS). Pipeline v2/kfvol đã kiểm chứng TRƯỚC khi đo trên dữ kiện 255 thật trong cửa DECODE (chỉ đọc + /tmp): volkey run 5-255 cho số KHỚP TỪNG SỐ với analyze-255 (v1 max 0,148 / v2 max 0,163 dB; lag-fit 37 ms / 0,019 dB); kfvol run 1-255 KHỚP TỪNG SỐ (max |Δ| 0,0728 dB).

**Sửa kit lúc chạy (postfix):** `rms256pf.py` bị thiếu do copy kit chỉ lấy `*.mjs` — P2 copy bổ sung từ `rms255pf.py` (diff 0 sau rename) lúc 07:13:14Z, chạy lại thành công (xem §3.8). Bài học: setup kit phải copy cả `*.py` trong thư mục postfix (không chỉ `*.mjs`).

**Kiểm chứng code:** `npx tsc --noEmit -p apps/web/tsconfig.json` — **exit 0** (07:16:08Z). Unit test `media.fpsProbe94P2.test.ts` (esbuild bundle + node, file ở `apps/web/src/`) — **PASS 12/12 FAIL 0** (07:16:26Z). **Không code giả/mock/placeholder.**

## 6. Gate — P2: 0 VI PHẠM + REBOOT #39 GIỮA ĐỢT + W1 LÊN SAU KHI ĐO XONG

- **Cửa DECODE của P3 (P2 đối chiếu bằng marker trên đĩa):** marker `DECODE-MEASURING` (hidden_files) lên giữa **05:48:45Z (P2 kiểm — chưa HIỆN) và 05:49:11Z (P2 kiểm — ĐÃ HIỆN)** (file mtime 05:52:38Z); xuống lúc **~06:41:42Z** (driver-256.log của P3; P2 kiểm 06:43:41Z đã VẮNG). **P2: 0 file ghi vào repo-1 trong cửa S1/D1** — trong cửa P2 chỉ đọc file + kiểm pipeline v2/kfvol trên dữ kiện 255 ở /tmp (`/tmp/v2check256/`, lag-fit) + sleep chờ gate; KHÔNG chạy preview trong cửa (lần chạy preview đầu tiên 06:43:53Z — sau khi marker xuống). Render server-side 05:41:29–05:42:19Z chạy TRƯỚC khi marker lên (gate sạch lúc đó) nhưng TRONG slot (A) — xem §3.9. P2 không phân biệt được S1 vs D1 từ marker duy nhất này (chỉ có 1 marker `DECODE-MEASURING` ở hidden_files; P3-256 lo chi tiết phase) — P2 ghi khoảng marker lên/xuống đã kiểm trực tiếp.
- **Cửa W1 của T4-256:** mọi lần kiểm gate của P2 trong lúc đo (06:43–07:16Z) đều SẠCH — **0 lần W1-ACTIVE HIỆN**; P2: 0 file ghi trong cửa W1 (không có cửa nào trong lúc đo). Marker `W1-ACTIVE` (repo-1) **lên lúc 07:17:21Z** (file mtime; gate P2 07:15:10Z còn sạch khi copy log postfix; gate ~07:19Z đã DO — SAU khi P2 đo xong toàn bộ, trong lúc P2 viết LIMITS). **P2 KHÔNG ghi file nào vào repo-1 khi marker HIỆN:** LIMITS này viết xong vào kit (`round256-p2/PHASE9_ROUND256_P2_LIMITS.md`) lúc W1 đang HIỆN, chỉ copy sang `repo-1/docs/` + stage paths + `.done` SAU khi marker W1 xuống (marker xuống giữa 07:19:27Z và 07:24:35Z; P2 kiểm gate sạch 07:24:41Z rồi copy ngay). T4-256 đo yên #121 — P2 chỉ ghi thời điểm marker + gate chặn đúng, không phán lượt hợp lệ.
- **REBOOT #39 (#219→#220) lúc 05:40:07Z GIỮA ĐỢT:** `uptime -s` sau reboot = 2026-12-08 05:40:07; boot_id mới c913aebb-8dce-4d0b-bde0-46f61e0e716d; journal #219 ĐÃ MẤT. Hậu quả với P2: (a) KHÔNG mất lần chạy nào — setup kit + kiểm pipeline v2/kfvol hoàn tất TRƯỚC reboot (05:39–05:40Z); render 6-spec/rvk/kfvol chạy SAU reboot trên #220 (05:41:29–05:42:19Z); chưa bắt đầu preview nào trước reboot; (b) KHÔNG mất số đo — mọi JSON kết quả đã ở hidden_files (workspace bền qua reboot); /tmp trước reboot không chứa gì quan trọng của P2 (v2check tạo sau reboot). P2 tự xác minh boot #220 lúc 05:49Z (`uptime -s`, `journalctl --list-boots` chỉ idx 0 = c913aebb, `md5sum` bundle f29f2c8a KHÔNG ĐỔI sau reboot — file DG2okmXj.js chỉ đổi mtime 05:45:53Z, nội dung byte-identical).
- **Kỷ luật gate của P2 đợt này:** kiểm gate TRỰC TIẾP trước mỗi lần chạy nặng (lệnh riêng, nối `&&` — không dùng `;` sau gate check); kiểm gate và lần ghi trong CÙNG MỘT exec (nối `&&`); script render đã có guarded-write (`saveJsonGuarded` — pan/volkey/kfvol/render 6-spec/rvk/kfvol/postfix đều có guard); log chạy tee ra **/tmp** rồi copy vào hidden_files chỉ sau gate sạch (sau mỗi lần chạy — bài học reboot #37 đợt 255). **Bằng chứng guard hoạt động:** không lần ghi JSON nào bị chặn đợt này trong lúc đo (gate sạch suốt các lần ghi — trừ 1 lần gate DO lúc viết LIMITS, đúng thiết kế: P2 hoãn copy sang repo-1).
- **(A) marker KHÔNG sớm (05:49:11Z, +13m20s sau mở đợt) — xem §3.9** (kèm lưu ý render server-side trong slot).

## 7. Nợ + đề xuất cho parent (chờ quyết ở §14.2)

1. **Tone 0/56 lần thứ 11 liên tiếp (max 0,049266 dB) — parent quyết chuỗi 10 → 11.**
2. **Cửa sổ đầu vid 4/4 SẠCH lần 4 liên tiếp (max 0,037389 dB) — parent quyết chuỗi 3 → 4.**
3. **Volkey A 8/8 ĐẠT cả v1 và v2 lần thứ 2 liên tiếp (v1 max 0,220 dB; v2 max 0,162 dB) — parent ghi nhận + quyết estimator v2 có thành phương pháp đứng từ 257 hay không** (đề xuất từ 255: nếu parent chấp nhận v2 làm verdict chính thì verdict volkey từ 256 chỉ cần v2 (+ lag-fit cross-check); v1 giữ lại 1–2 đợt để đối chiếu rồi bỏ — đợt này v1/v2 khớp nhau trong 0,06 dB ở max toàn đợt).
4. **Volkey B / W1': 4/4 ĐẠT (v1 max 0,0300 dB; v2 max 0,0304 dB) — parent quyết chuỗi ≤0,0315 dB 5 → 9** + có cần F mới cho tiêu chí cũ W1 (2/4 đợt này — lần đầu đạt 2 run; 15/42 run 241–255 vượt + 2/4 run 256 vượt) hay giữ nguyên W1' làm chuẩn duy nhất (như 253/254/255).
5. **Đồng hồ: parent phán verdict** (dữ kiện: load1 đã ghi đầy đủ 11/11 pass; 6 pass yên q2–q7; q2+q3 (2 pass yên đầu) đều 4/4; q5/q6 yên nhưng chỉ 3/4 (vid 0,89×); q1 đạt 4/4 nhưng load1 3,03 — chỉ vượt ngưỡng yên 0,03; pass c yên nhưng chỉ 3/4 — P2 tính c là context, parent quyết có tính c vào chuẩn (ii) hay không). Nếu parent coi 2 pass yên đầu (q2+q3) là đủ theo chuẩn (ii) như tiền lệ 255 thì đồng hồ ĐẠT (chuỗi 1 → 2).
6. **Postfix mix: dị thường start_time KHÔNG tái diễn đợt này (0/2) — parent ghi nhận** (hồ sơ gộp 251–256: 2/12 lần chạy dị thường). **Nợ setup ĐÃ TRẢ trong đợt:** `rms256pf.py` thiếu lúc copy kit — P2 đã copy bổ sung + chạy lại thành công; đợt sau copy cả `*.py` khi setup kit postfix.
7. **Reboot #39 giữa đợt — parent/T2 ghi nhận** (P2 không mất lần chạy nào + không mất số đo; T10-256b đã ghi nhận reboot vào cc256-status-open.md). **(A): P2 chạy render server-side trong slot (A) 05:41:29–05:42:19Z — parent/P3 đối chiếu khi phán (A)** (xem §3.9).
8. **3 bundle A/B trong đợt — parent ghi nhận:** volkey/W1'/đồng hồ không chênh lệch đo được giữa DG2okmXj / arm A time-33 / arm B frame-2 (P1-256 phán MAE theo arm; P2 chỉ báo audio không lệch).

## 8. Workdir + file inventory

- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round256-p2/` — script: `pan256.mjs` (load1), `render256.mjs`, `render256-vk.mjs`, `render256-kfvol-xcheck.mjs`, `volkey256.mjs`, `volkey256-gains.ts/.json`, `volkey256-dense.py`, `volkey256-analyze.py` (v2 + lag-fit), `kfvol256-xcheck.mjs`, `kfvol256-xcheck-analyze.py` (argv thật + v2), `kfvol256-xcheck-analyze-run1.py` (bản cũ 255 — không dùng), `analyze256.py`, `max256.py`, `warmup256.py`, `clock256.py`, `gate256.sh`, `watch-flag256.sh`, `run-heavy256.sh`, `probe256.py`, `rms256.py`, `bob256.mjs`, `bob256-mae.py`, `DIAGNOSIS255.md` (trong ref255/); kết quả JSON: `pan256a/b/c/d/q1/q2/q3/q4/q5/q6/q7-results.json`, `render256-results.json`, `render256-vk-results.json`, `render256-kfvol-xcheck-results.json`, `volkey256-preview-run1/2/3/4/5/6/7/8.json`, `volkey256-preview.json` (= run8), `kfvol256-xcheck-results-run1/2/3/4.json`, `kfvol256-xcheck-results.json` (= run4), `probe256-rvk.json`, `probe256-kfvol.json`; phân tích: `analyze256-results.txt`, `max256-results.txt`, `warmup256-results.txt`, `clock256-results.txt`, `volkey256-analyze-run1/2/3/4/5/6/7/8.txt`, `volkey256-dense.txt`, `kfvol256-analyze-run1/2/3/4.txt`; `ref255/` (kết quả + phân tích 255); `media/`, `out/` (mp4/wav render); log chạy: `pan256-a/b/c/d/q1/q2/q3/q4/q5/q6/q7-run.log`, `volkey256-run1..8.log`, `kfvol256-run1..4.log`.
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round256-p2-postfix/` — `measure256pf.mjs`, `render256pf-mix.mjs`, `render256pf-duck.mjs`, `render256pf.mjs`, `render256pf-1clip.mjs`, `preview256pf.mjs`, `rms256pf.py` (bổ sung lúc chạy — xem §5), spec `flat240/nested240/duck240/oneclip256pf/r251-*/rvk251/kfvol237.spec.json`; kết quả: `measure256pf-ab-results.json` (= lần chạy mix 2 — lần 1 giống hệt, dữ kiện trong LIMITS này §3.8 + log `render256pf-mix-run1.log`), `render256pf-duck-results.json`, `render256pf-results.json`, `render256pf-1clip-results.json`, `preview256pf-results.json`; `ref255/` (kết quả postfix-255); `media/`, `out/` (flat240/nested240/duck240/oneclip256pf mp4+wav, r251-* wav); log chạy: `render256pf-mix-run1.log`, `render256pf-mix-run2.log`, `render256pf-duck-run.log`, `render256pf-run.log`, `render256pf-1clip-run.log`, `preview256pf-run1.log`.
- **LƯU Ý LOG:** log lần chạy postfix đầu lỗi (07:12:26–07:13:02Z, thiếu rms256pf.py) chỉ còn trong /tmp (`/tmp/render256pf-*-run.log` bản đầu đã bị ghi đè bởi lần chạy lại — P2 ghi lại diễn biến ở §3.8; file log trong workdir là của lần chạy lại thành công). Log lần chạy trước reboot #39: không có (P2 chưa chạy gì cần log trước reboot).
- **Stage:** LIMITS này là file TEXT duy nhất P2 stage đợt này (`docs/PHASE9_ROUND256_P2_LIMITS.md` + `.done`); paths file `phase9-round256-p2.txt` (NUL-delimited, 2 entry). Mọi script/kết quả JSON ở trong hidden_files, KHÔNG nằm trong batch push (như 255).
