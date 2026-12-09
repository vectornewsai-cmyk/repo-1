# PHASE9_ROUND257_P2_LIMITS.md — P2-257: Audio Mixer — tone/volkey/W1'/đồng hồ/postfix + đề xuất v2 làm phương pháp đứng

**Đợt:** 257 = đợt thứ 65 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — tiếp tục chuỗi tone/volkey/W1'/đồng hồ + postfix mix; P1-257 rebuild arm A 3 lần byte-identical (không có arm B mới trong đợt). Mở lượt cron 15:35:51 +07 08/12/2026 (08:35:51Z) trên boot #221; **KHÔNG reboot trong đợt**. Hạn nộp sớm ~10:35:51Z, hạn cứng 11:35:51Z 08/12/2026 (18:35:51 +07).

**CẢNH BÁO NGUỒN GỐC:** P2 trích các quyết ADOPTED dưới đây CHỈ từ §14.2-256 bản parent thật (agg `730ab427`, (q) parent-256 = 47, ĐỢT SẠCH #37) — P2 đọc trực tiếp trên đĩa trong lượt này. P2 KHÔNG viết aggregate-256/257, KHÔNG viết §14.2-256/257, KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent.

**Quyết ADOPTED parent-256 (agg `730ab427`):** r256 = 14/38/38/35; 204–256 = 663/2.979/2.796/2.752; tone 0/56 ĐẠT (max 0,049266 dB), **chuỗi 10 → 11**; VID 0/28 ĐẠT; **cửa sổ đầu vid 4/4 SẠCH lần 4 liên tiếp (chuỗi 3 → 4)**; volkey A 8/8 ĐẠT cả v1 (max 0,220 dB) và v2 (max 0,162 dB) — LẦN THỨ 2; estimator v2 sửa nhiễu pha; lag-fit trễ 37–41 ms cả 8 run (τ=0,005 còn hiệu lực); **W1' [0,4,0,8) 4/4 ĐẠT (chuỗi ≤0,0315 dB 5 → 9)**; **đồng hồ ĐẠT (chuỗi 1 → 2)** — 6 pass yên q2–q7, 2 pass yên đầu q2+q3 đều 4/4 (tính theo q2+q3); postfix mix 2/2 SẠCH; dị thường start_time KHÔNG tái diễn (0/2); CA #88 KHÔNG TÍNH (cf 12 s); F-218 40 → 41; (m) #218 = 1, #219 = 0, #220 = 1 FINAL; ENOSPC #217/#218/#219 UNDETERMINED FINAL; Replay #218 = FULL FINAL; #219 KHÔNG CHẠY (chuỗi FULL 1 → 0); RAM-min 255 đầy đủ 249.112/286.808 — THAY THẾ số frozen; POSTBOOT #218 PASS / #219 FAIL / #220 PASS FINAL; Marker 145 → 146; STALE GIỮ 21; DECODE 95 → 99 (4 F); yên #121 0 lượt hợp lệ (P3' GIỮ 75); harness 5/5 PASS; O8 chuỗi GIỮ 7; EDQUOT thoáng qua 07:49–07:51Z.

## 0. Verdict: TONE 0/56 ĐẠT (CHUỖI 11 → 12, PARENT QUYẾT) — VID 0/28 ĐẠT — CỬA SỔ ĐẦU VID 4/4 SẠCH LẦN 5 LIÊN TIẾP (CHUỖI 4 → 5, PARENT QUYẾT) — VOLKEY A 8/8 ĐẠT CẢ v1 (MAX 0,196 dB) VÀ v2 (MAX 0,163 dB), LẦN THỨ 3 LIÊN TIẾP — W1' 4/4 ĐẠT (MAX v1 0,0293 / v2 0,0294 dB; CHUỖI ≤0,0315 dB 9 → 13, PARENT QUYẾT) — ĐỒNG HỒ: 2 PASS YÊN ĐẦU THEO CHUẨN (ii) (q2+q3) KHÔNG CÙNG ĐẠT 4/4 (q3 CHỈ 2/4 — vid 0,62×, sweep 0,85×) — KHÔNG ĐẠT THEO CÁCH TÍNH q CỦA 255/256, CHUỖI 2 → 0 (PARENT QUYẾT; pass a/b YÊN VÀ 4/4 — XEM §3.7) — POSTFIX MIX 2/2 SẠCH (DỊ THƯỜNG START_TIME KHÔNG TÁI DIỄN) — P2 KHÔNG CHẠY TẢI NẶNG TRONG SLOT (A) (RENDER SAU KHI SLOT KẾT THÚC, TRƯỚC KHI MARKER DECODE LÊN) — P3 DRIVER BỊ W1 GIẾT 1 LẦN RỒI CHẠY LẠI XONG BÌNH THƯỜNG — 2 SỰ CỐ NHỎ TRONG ĐỢT (VOLKEY RUN 8 ATTEMPT1 + SERVICE RESTART WIPE /tmp), ĐỀU KHẮC PHỤC KHÔNG MẤT SỐ ĐO

- **TONE: 0/56 ĐẠT — max 0,048546 dB** (pass b, wav −0,5 R), ngưỡng 0,055 dB. Chuỗi 0/56: 11 → 12 (parent quyết).
- **VID: 0/28 ĐẠT — max 0,042511 dB** (pass d, +1,0 R), giới hạn 0,12 dB.
- **Cửa sổ đầu vid 4/4 SẠCH lần thứ 5 liên tiếp:** a −0,014413 / b −0,010901 / c +0,018601 / d +0,008601 dB (max 0,018601 dB < ngưỡng chuỗi 0,05 dB). Chuỗi vào đợt là 4 — **parent quyết chuỗi có lên 5 hay không**.
- **VOLKEY A: 8/8 ĐẠT cả v1 (max 0,196 dB) và v2 (max 0,163 dB)** — lần thứ 3 liên tiếp 8/8 cả hai estimator. v2 Δ[1,2) L ≈ 0,00 dB cả 8 run (−0,024 → +0,009); v2 [1,2) R −0,129 → −0,163 dB là artefact render đã biết. Lag-fit trễ 37–42 ms cả 8 run (residual 0,016–0,065 dB) — khớp 254 (36–39 ms) / 255 (37–40 ms) / 256 (37–41 ms): fix τ=0,005 giữ nguyên hiệu quả. **Tất cả 8 run trên arm A DADCQ5Ks** (P1-257 chỉ rebuild arm A; không có arm B mới đợt này).
- **VOLKEY B / W1': 4/4 ĐẠT (v1 max 0,0293 dB; v2 max 0,0294 dB).** Chuỗi ≤0,0315 dB: vào đợt là 9 → **9 → 13** (parent quyết). Tiêu chí cũ W1 3/4 ĐẠT đợt này (run 2: 0,0238 / run 3: 0,0419 / run 4: 0,0136; run 1: 0,0762 VƯỢT — lần đầu tiêu chí cũ đạt 3 run trong một đợt; 241–256: 17/46 run vượt; 257: 1/4 vượt).
- **ĐỒNG HỒ: load1 đã ghi đầy đủ 11/11 pass (a/b/c/d/q1–q7).** Yên (load1 ≤3,0 + warmup ≥300): **q2, q3, q6, q7 (4 pass q)** — q2 4/4, **q3 chỉ 2/4 (sweep 0,85×, vid 0,62×)**, q6 4/4, q7 4/4. 2 pass yên đầu theo chuẩn (ii) tính trên q (q2+q3) KHÔNG cùng 4/4 → **KHÔNG ĐẠT theo cách tính của 255/256 (chuỗi 2 → 0 nếu parent chấp nhận)**. Dữ kiện ngược: pass a/b YÊN theo chuẩn (load1 0,64/0,47 + warmup 359/361) và đều 4/4; q1/q4/q5 không yên nhưng đều 4/4. **Parent quyết verdict đồng hồ** (xem §3.7).
- **POSTFIX MIX: 2/2 SẠCH — dị thường start_time KHÔNG tái diễn.** Cả 2 lần: flat/nested start_time 0,978/0,978, wav+mp4 byte-identical (9247185e/6318429b), aligned Δ 0,0000 dB. Ducking ΔM1 −1,2185/−1,2381 identical postfix-241→256; audiomix 6-spec byte-identical postfix-241; 1-clip `1b0e264c` identical; preview đa-lá aligned max 0,0137 dB ĐẠT (trên bundle arm A DADCQ5Ks).
- **(A): marker DECODE lên 08:48:21Z (+12m30s sau mở đợt) — KHÔNG SỚM.** P2 KHÔNG chạy tải CPU nặng trong slot (A) 08:35:51–08:45:51Z: render server-side chạy 08:46:48–08:46:58Z (sau khi slot kết thúc, trước khi marker lên). P3 driver bị W1 giết 08:49:38Z rồi chạy lại, kết thúc bình thường 09:19:34Z (long+a+b+c+d đều OK att1). P2 chạy preview đầu tiên 09:20:27Z — sau khi marker xuống.
- **Code đợt này: 0 FILE ĐỔI trong repo-1** (P2 không đổi code sản phẩm; 3 lần rebuild arm A của P1-257 đều byte-identical DADCQ5Ks 6d3aec53). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 254/255/256; GAIN_SMOOTHING_TC = 0,005 GIỮ. tsc exit 0; unit test `media.fpsProbe94P2.test.ts` PASS 12/12 FAIL 0.
- **Gate P2: 0 vi phạm.** DECODE: 0 file trong cửa (marker lên 08:48:21Z, xuống 08:49:35Z do driver bị giết, lên lại 08:50:56Z, xuống 09:19:34Z khi driver xong bình thường; lần chạy preview đầu tiên 09:20:27Z — sau khi marker xuống). W1: lên 08:47:15Z–~08:50:46Z (T4); P2 không ghi file nào vào repo-1 khi marker HIỆN (render xong 08:46:58Z, trước khi W1 lên). **2 sự cố nhỏ:** volkey run 8 attempt1 lỗi ENOENT do P1 rebuild (xem §6); service restart ~09:41:59Z wipe /tmp (xem §6) — đều khắc phục, không mất số đo.
- **ĐỀ XUẤT v2 LÀM PHƯƠNG PHÁP ĐỨNG CHO VOLKEY TỪ 257 (xem §7.3):** v2 max ổn định 0,161–0,163 dB qua 3 đợt (24 run: 255: 0,163 / 256: 0,162 / 257: 0,163), v1 dao động 0,196–0,235; v2 [1,2) L ≈ 0,00 cả 24 run; lag-fit cross-check khớp. Đề xuất: từ 257 verdict volkey chỉ cần v2 (+ lag-fit cross-check); v1 giữ lại 1–2 đợt để đối chiếu rồi bỏ.

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **Chuỗi đo giữ vững lần thứ 3 liên tiếp trên volkey, lần thứ 12 trên tone:** tone 12 (max 0,048546 dB — tốt hơn 256 là 0,049266 dB), cửa sổ đầu vid sạch lần 5, volkey A 8/8 cả hai estimator lần 3, W1' 4/4 (chuỗi ≤0,0315 dB lên 13). Không có hồi quy nào trên audio mixer sau 3 đợt.
2. **Tiêu chí cũ W1 lần đầu đạt 3/4 run trong một đợt** (chỉ run 1 vượt 0,0762 dB) — transient khởi động [0,2,0,4) tiếp tục bớt tệ so với 256 (2/4). W1' (chuẩn đứng) vẫn 4/4 ĐẠT, max 0,0294 dB.
3. **Đồng hồ là điểm gãy duy nhất của đợt:** q3 yên lúc bắt đầu (load1 1,55) nhưng chỉ 2/4 — sweep 0,85×, vid 0,62× (máy không giữ được yên suốt pass). 5/6 pass yên đạt 4/4 (a, b, q2, q6, q7); chỉ q3 rớt. Parent quyết cách tính (xem §3.7).
4. **Postfix mix — dị thường start_time KHÔNG tái diễn đợt này (0/2).** Hồ sơ gộp: 251: 1/2; 253: 0/2; 254: 1/2 (flat); 255: 0/2; 256: 0/2; **257: 0/2**. Cả hai lần chạy giống hệt nhau hoàn toàn (cùng md5, cùng start_time 0,978/0,978).
5. **P1-257 rebuild arm A 3 lần đều byte-identical** (DADCQ5Ks 6d3aec53 — đúng hash arm A 256): volkey/W1'/đồng hồ/postfix đo trên cùng một bundle duy nhất, không có nhiễu A/B đợt này. Pan a–d đo trên bundle cuối 256 (CRvYlVlt arm B frame-2) trước khi dist đổi.
6. **Kỷ luật slot (A) đã sửa:** đợt này P2 KHÔNG chạy tải nặng trong slot (A) (khác 256: render 05:41:29Z trong slot). Render dời sang 08:46:48Z — sau slot, trước marker DECODE.

## 2. Bối cảnh + baseline (đối chiếu aggregate parent-256 §14.2 + LIMITS P2-256)

- **KHÔNG đổi code sản phẩm đợt này (P2):** `audioEngine.ts` md5 `4cc961dd` — KHỚP 254/255/256; GAIN_SMOOTHING_TC = 0,005 (:315; `setTargetAtTime` :824/:844). P2 không build lại dist.
- **Dist đổi 1 lần trong đợt đo của P2 (P1-257 rebuild arm A — 3 lần, đều byte-identical):** lúc mở đợt: `index-CRvYlVlt.js` (md5 `5f134995`, 1.811.983 B — bundle cuối đợt 256, arm B frame-2); **~09:23:07Z → `index-DADCQ5Ks.js` (md5 `6d3aec53`, 1.812.256 B — arm A time-33, build257-runA-attempt1 "built in 16.59s")** — pan-d bắt đầu 09:22:53Z vẫn dùng CRvYlVlt (ghi bundle lúc bắt đầu); volkey run 1 bắt đầu 09:23:54Z đã dùng DADCQ5Ks. **Attempt2 ~09:37:45Z** (build257-runA-attempt2.log) — làm `dist/assets` vắng mặt thoáng qua, gây lỗi volkey run 8 attempt1 (xem §6). **Lần 3 ~09:43:40Z** (build257-runA.log "built in 8.66s"; file dist mtime 09:43:40Z) — kfvol run 4 bắt đầu 09:43:22Z vẫn ghi DADCQ5Ks. Cả 3 lần build đều cho cùng md5 `6d3aec53` (P2 kiểm md5 sau mỗi lần đổi: 09:23:43Z, 09:29:45Z, 09:38:18Z, 09:40:35Z, 09:52:04Z — đều 6d3aec53). Pan a–d trên CRvYlVlt; volkey 1–8 + kfvol 1–4 + q1–q7 + preview postfix trên DADCQ5Ks. **Không có arm B mới đợt này → không so sánh được arm trên volkey/W1'/đồng hồ** (chỉ pan a–d trên B vs q trên A cho context đồng hồ).
- Media khớp 256 (md5): `volkey257-gains.json` byte-identical 256 (`7c4289a8` — cùng keyframes, cùng 801 điểm); `tone-stereo-8s.wav` + `vid-audio-8s.mp4` + `tone-stereo-8s.mp3` byte-identical 256.
- **Boot:** mở đợt trên #221 (btime 1796715626 = 07:40:26Z — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` lúc mở đợt: `uptime -s` = 2026-12-08 07:40:26, boot_id f881ee35-0a9c-43a0-89a6-27e500ad62c3). **KHÔNG reboot trong đợt** (P3 driver log cũng ghi boot f881ee35 lúc bắt đầu lại 08:54:08Z). (m) #221: T2-257 lo — P2 chỉ ghi boot.
- **Cửa DECODE đợt 257:** marker `DECODE-MEASURING` (hidden_files) **lên 08:48:21Z** (P2 kiểm 08:47:12Z còn VẮNG; file mtime 08:48:21.67Z; P3 orchestrator: S1 launch 08:48:06Z, smoke done 08:48:06Z, driver+watcher launched 08:48:21Z); **xuống 08:49:35Z** (trap — driver bị giết vì W1 của T4 lên, xem dưới); **lên lại 08:50:56Z** (P3 recovery: W1 đã đóng ~08:50:46Z +10 s, smoke attempt 1, load 0,71); **xuống lần cuối 09:19:34Z** (driver kết thúc bình thường — long+a+b+c+d đều OK att1; P2 kiểm 09:20:18Z đã VẮNG). **P2: 0 file ghi vào repo-1 trong cửa S1/D1** — trong cửa P2 chỉ đọc file + kiểm pipeline v2/kfvol/analyze trên dữ kiện 256 ở /tmp + chờ; KHÔNG chạy preview trong cửa (lần chạy preview đầu tiên: pan-a 09:20:27Z — sau khi marker xuống 09:19:34Z). Render server-side (ffmpeg) 08:46:48–08:46:58Z chạy TRƯỚC khi marker lên (gate sạch lúc đó) và SAU slot (A) — xem §3.9.
- **Cửa W1 của T4-257:** marker `W1-ACTIVE` (cả 3 đường: repo-1 + hidden_files + round257-t4) **lên 08:47:15Z** (file mtime; P2 kiểm 08:47:12Z còn sạch — probe ffprobe chạy 08:47:11Z, xong trước khi W1 lên); **xuống ~08:50:46Z** (P3 recovery log: "W1 da dong +10s" lúc 08:50:56Z; P2 kiểm 08:52:17Z đã VẮNG). Trong lúc đo (09:20–09:52Z) mọi lần kiểm gate của P2 đều SẠCH — **0 lần W1-ACTIVE HIỆN**; P2: 0 file ghi trong cửa W1 (không có cửa nào trong lúc đo). T4-257 đo yên #122 — P2 chỉ ghi thời điểm marker + gate chặn đúng, không phán lượt hợp lệ. **Lưu ý:** W1 lên 08:47:15Z là NGUYÊN NHÂN P3 driver bị giết 08:49:38Z (driver chờ W1 đóng rồi chạy lại).

## 3. Đo lường

### 3.1 Render 6-spec (đối chiếu byte-identical)

`render257.mjs` chạy 08:46:48–08:46:55Z (boot #221, render server-side, không dùng bundle; SAU slot (A), TRƯỚC marker DECODE). ffprobe: start_time = 0,0 cho cả 6 mp4 (P2 kiểm qua probe257.py — xem §8). Cả 6 mp4 **md5 byte-identical 253/254/255/256** (pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55 — khớp từng file). Cả 6 wav cũng byte-identical postfix-241 (pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5). `render.js` fac778ec không đổi, không có drift.

### 3.2 Tone — 0/56 ĐẠT (max 0,048546 dB)

Pan a/b/d/c — `pan257.mjs`, warm-up chuẩn, UI 5/5 cả 4 pass (trackPan50=0,5, quay lại 0). Sweep: 0 dropout THỰC cả 4 pass. Loop-wrap 0 cả 4 pass × 4 case. Input giống 256: wav/mp3 L/R 0,0442 (−27,09 dBFS); vid L 0,0441/R 0,0442.

| pass | thời gian (Z) | boot | bundle | load1 | warmup | tone max ngoài cửa sổ đầu | vid max ngoài cửa sổ đầu |
|---|---|---|---|---|---|---|---|
| a | 09:20:27–09:21:11 | #221 | CRvYlVlt | 0,64 | 359 | 0,046 dB | 0,029 dB |
| b | 09:21:15–09:21:58 | #221 | CRvYlVlt | 0,47 | 361 | 0,049 dB | 0,032 dB |
| c | 09:22:01–09:22:48 | #221 | CRvYlVlt | 3,10 | 318 | 0,047 dB | 0,036 dB |
| d | 09:22:53–09:23:43 | #221 | CRvYlVlt | 3,22 | 204 | 0,048 dB | 0,043 dB |

**TONE: max CHÍNH XÁC 0,048546 dB — 0/56 ô vượt 0,055 dB** (top 5: b wav −0,5 R +0,048546; d mp3 −0,5 L +0,047929; c wav −0,5 R +0,046509; b mp3 −0,5 L +0,046463; d mp3 −0,5 R +0,046433 — toàn bộ top đều là pan −0,5, như 248–256). **VID: max 0,042511 dB — 0/28 ô vượt 0,12 dB** (top: d +1,0 R +0,042511; d +0,5 L +0,040492; d +0,0 L −0,036580; c +1,0 R +0,035604). Chi tiết đầy đủ: `analyze257-results.txt` + `max257-results.txt`.

Đối chiếu 256: tone max 0,049266 dB → 257: 0,048546 dB (tốt hơn 0,00072 dB, biên an toàn còn 0,0065 dB); vid max 256: 0,059405 dB → 257: 0,042511 dB (tốt hơn 0,0169 dB, biên an toàn còn 0,077 dB so với ngưỡng 0,12). Chuỗi 0/56: 11 → 12 (parent-256 đã chấp nhận 10 → 11).

### 3.3 Cửa sổ đầu (warm-up chuẩn) — 4/4 SẠCH LẦN 5 LIÊN TIẾP

| pass | wav L | mp3 L | vid L |
|---|---|---|---|
| a | +0,018908 | +0,021067 | **−0,014413** |
| b | +0,018249 | +0,020842 | **−0,010901** |
| c | +0,020862 | +0,019863 | **+0,018601** |
| d | +0,019900 | +0,019346 | **+0,008601** |

Vid cửa sổ đầu max |Δ| = 0,018601 dB (pass c) — **4/4 sạch theo ngưỡng chuỗi 0,05 dB** (256: 4/4, max 0,037389 dB; 255: 4/4, max 0,012469 dB; 254: 4/4, max 0,019696 dB; 253: 4/4, max 0,031995 dB). Chuỗi vào đợt 257 là 4 (parent-256 đã chấp nhận 3 → 4); đợt này 4/4 nên **parent quyết chuỗi có lên 5 hay không**. Chi tiết: `warmup257-results.txt`.

### 3.4 Volkey case A — 8/8 ĐẠT CẢ v1 VÀ v2 (LẦN THỨ 3 LIÊN TIẾP)

Render `rvk257` (trong đợt render server-side 08:46:48–08:46:58Z, boot #221): wav md5 `e332aa90` — byte-identical rvk242–256; start_time 0,0. Gains kỳ vọng từ `computeClipGain` thật → 801 điểm, byte-identical 245–256 (md5 gains.json `7c4289a8`). Cửa sổ render các run byte-identical 256: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12. **Cả 8 run trên arm A DADCQ5Ks** (P1-257 chỉ rebuild arm A; không có arm B mới để đối chiếu).

| run | thời gian (Z, gate → lưu xong) | boot | bundle | warmup | frames | wall | ctMax | firstSound | v1 max ngoài [0,1) | v2 max ngoài [0,1) | lag-fit δ / residual | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 09:23:54–09:25:46 | #221 | DADCQ5Ks (A) | 290 | 4.634 | 90,04 s | 7,98 | 34,5 ms | **0,101 dB** | **0,163 dB** | 37 ms / 0,016 dB | **ĐẠT** |
| 2 | 09:25:50–09:27:46 | #221 | DADCQ5Ks (A) | 294 | 4.182 | 90,08 s | 7,98 | 112,0 ms | **0,136 dB** | **0,147 dB** | 38 ms / 0,042 dB | **ĐẠT** |
| 3 | 09:27:51–09:29:45 | #221 | DADCQ5Ks (A) | 302 | 4.181 | 90,05 s | 7,98 | 27,4 ms | **0,196 dB** | **0,161 dB** | 37 ms / 0,020 dB | **ĐẠT** |
| 4 | 09:29:50–09:31:46 | #221 | DADCQ5Ks (A) | 223 | 4.030 | 90,03 s | 7,98 | 97,5 ms | **0,194 dB** | **0,131 dB** | 42 ms / 0,065 dB | **ĐẠT** |
| 5 | 09:31:50–09:33:43 | #221 | DADCQ5Ks (A) | 350 | 4.760 | 90,04 s | 7,98 | 36,2 ms | **0,126 dB** | **0,156 dB** | 38 ms / 0,021 dB | **ĐẠT** |
| 6 | 09:33:48–09:35:42 | #221 | DADCQ5Ks (A) | 192 | 4.683 | 90,02 s | 7,98 | 161,9 ms | **0,158 dB** | **0,129 dB** | 40 ms / 0,056 dB | **ĐẠT** |
| 7 | 09:35:48–09:37:41 | #221 | DADCQ5Ks (A) | 347 | 5.114 | 90,06 s | 7,98 | 84,5 ms | **0,142 dB** | **0,158 dB** | 37 ms / 0,019 dB | **ĐẠT** |
| 8 | 09:38:47–09:40:35 | #221 | DADCQ5Ks (A) | 361 | 5.386 | 90,01 s | 7,98 | 32,4 ms | **0,124 dB** | **0,161 dB** | 37 ms / 0,019 dB | **ĐẠT** |

Run 8 attempt1 lỗi 09:37:44Z (ENOENT — P1 rebuild làm `dist/assets` vắng mặt thoáng qua; xem §6) — attempt2 (bảng trên) chạy 09:38:47–09:40:35Z thành công. Run 7 để lại vite preview + chromium mồ côi (P2 kill theo PID trước khi chạy lại run 8 — xem §6).

Bảng Δ chi tiết 8 run — v1 (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,868/−0,878 | −1,098/−1,109 | −1,001/−1,012 | −0,884/−0,892 | −0,825/−0,837 | −0,865/−0,877 | −1,076/−1,082 | −0,955/−0,966 |
| [1,2) | +0,037/−0,101 | +0,002/−0,136 | −0,059/−0,196 | +0,194/+0,056 | +0,008/−0,126 | −0,021/−0,158 | −0,006/−0,142 | +0,012/−0,124 |
| [2,3) | +0,062/+0,068 | −0,003/+0,004 | +0,050/+0,059 | +0,032/+0,039 | −0,039/−0,030 | −0,083/−0,074 | +0,018/+0,026 | −0,008/−0,001 |
| [3,4) | +0,017/+0,025 | +0,029/+0,039 | +0,030/+0,039 | −0,039/−0,030 | +0,043/+0,051 | −0,018/−0,012 | +0,025/+0,033 | −0,000/+0,009 |
| [4,5) | −0,007/−0,022 | +0,083/+0,068 | −0,045/−0,061 | +0,015/+0,001 | +0,002/−0,012 | +0,083/+0,070 | +0,015/−0,000 | +0,017/+0,006 |
| [5,6) | −0,049/−0,045 | +0,009/+0,011 | −0,014/−0,015 | +0,069/+0,070 | +0,027/+0,030 | −0,037/−0,037 | −0,026/−0,026 | −0,003/−0,001 |
| [6,7) | +0,011/+0,011 | +0,010/+0,009 | +0,010/+0,012 | +0,015/+0,015 | +0,012/+0,011 | +0,015/+0,012 | +0,012/+0,010 | +0,012/+0,012 |
| [7,8) | −0,093/−0,091 | −0,076/−0,078 | −0,115/−0,115 | −0,066/−0,067 | −0,115/−0,113 | −0,090/−0,088 | −0,090/−0,092 | −0,115/−0,114 |

Bảng Δ chi tiết 8 run — v2 (nội suy lưới ct đều 10 ms; verdict chính):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,779/−0,789 | −1,001/−1,013 | −1,087/−1,097 | −1,014/−1,024 | −0,725/−0,738 | −0,836/−0,848 | −1,336/−1,341 | −1,087/−1,098 |
| [1,2) | −0,024/−0,163 | −0,012/−0,147 | −0,024/−0,161 | +0,006/−0,131 | −0,022/−0,156 | +0,009/−0,129 | −0,023/−0,158 | −0,024/−0,161 |
| [2,3) | +0,029/+0,035 | +0,008/+0,015 | +0,030/+0,039 | +0,021/+0,027 | +0,027/+0,036 | +0,011/+0,020 | +0,020/+0,028 | +0,032/+0,039 |
| [3,4) | +0,023/+0,031 | +0,015/+0,027 | +0,023/+0,032 | +0,017/+0,025 | +0,023/+0,031 | +0,010/+0,016 | +0,022/+0,030 | +0,023/+0,031 |
| [4,5) | +0,006/−0,008 | +0,009/−0,007 | +0,006/−0,010 | +0,009/−0,004 | +0,006/−0,008 | +0,012/−0,002 | +0,008/−0,007 | +0,005/−0,007 |
| [5,6) | −0,021/−0,016 | −0,019/−0,015 | −0,021/−0,023 | −0,013/−0,013 | −0,023/−0,020 | −0,010/−0,010 | −0,023/−0,024 | −0,023/−0,021 |
| [6,7) | +0,011/+0,011 | +0,013/+0,010 | +0,011/+0,013 | +0,013/+0,013 | +0,013/+0,011 | +0,014/+0,011 | +0,012/+0,010 | +0,011/+0,011 |
| [7,8) | +0,009/+0,012 | +0,011/+0,008 | +0,010/+0,011 | +0,013/+0,009 | +0,009/+0,011 | +0,011/+0,014 | +0,011/+0,009 | +0,010/+0,011 |

Chi tiết đầy đủ từng run: `volkey257-analyze-run1..8.txt`.

**Kết luận case A (8 run):** **8/8 ĐẠT cả v1 (max 0,196 dB) và v2 (max 0,163 dB)** — lần thứ 3 liên tiếp kể từ khi đo volkey A. v2 [1,2) L ≈ 0,00 dB cả 8 run (−0,024 → +0,009); v2 [1,2) R −0,129 → −0,163 dB là artefact render đã biết (render R to hơn render L ~0,40 dB ở bin [1,2,1,5) — xem §3.5). Lag-fit trễ 37–42 ms cả 8 run (residual 0,016–0,065 dB) — khớp 254 (36–39 ms) / 255 (37–40 ms) / 256 (37–41 ms): fix τ=0,005 còn hiệu lực trên arm A. Phân bố mẫu [1,2) cân bằng 7/8 run (mean_ct 1,492–1,505; [1,0,1,2) n=12–15 vs [1,8,2,0) n=12–14); run 4 lệch (mean_ct 1,466; [1,0,1,2) n=11 vs [1,8,2,0) n=6) — đúng run có v1 max L +0,194 dB (nhiễu pha, v2 đưa về +0,006). Lịch sử case A: 248: 2/4 vượt; 249: 0/8 vượt (max 0,284 dB); 250: 1/8 vượt (0,342 dB); 251: 0/8 vượt (max 0,176 dB); 252: 1/8 vượt (0,413 dB); 253: 1/8 vượt (0,398 dB); 254: 1/8 vượt (0,318 dB — nhiễu pha); 255: 0/8 vượt (v1 max 0,235 dB; v2 max 0,163 dB); 256: 0/8 vượt (v1 max 0,220 dB; v2 max 0,162 dB); **257: 0/8 vượt (v1 max 0,196 dB; v2 max 0,163 dB)**.

**So sánh arm trên volkey A:** không thực hiện được đợt này — cả 8 run đều trên arm A DADCQ5Ks (P1-257 không build arm B mới; CRvYlVlt trong dist lúc mở đợt là bundle cuối 256, chỉ pan a–d dùng).

### 3.5 Đo dày quanh biên t=1,0 s trong [1,2) — vẫn là trễ hằng số, không phải transient biên

`volkey257-dense.py` (8 run; bin 50 ms đầu cửa sổ, rồi 100/300/500 ms; `volkey257-dense.txt`): bin [1,0,1,05) KHÔNG phải lớn nhất trong bất kỳ run nào (lại bác giả thuyết transient ngay sau biên — như 249–256; [1,0,1,05) ΔL −0,071 → +0,009 dB, ΔR +0,026 → +0,121 dB). Artefact render kênh R ở [1,2,1,5) VẪN CÓ ở cả 8 run (ΔR −0,367 → −0,451 dB — đã biết từ 249). Δ sub-bin lớn nhất từng run ngoài artefact R: run 1 [1,05,1,1) ΔL −0,126 dB (v1) — v2 đưa về +0,029 ở [2,3) trong bảng window 1 s, chứng tỏ cũng là nhiễu pha (xem §3.4).

### 3.6 Volkey case B (kfvol237) + W1' = [0,4, 0,8) — ĐO THEO QUYẾT (k)-250/(k)-254

Render `kfvol237` (trong đợt render server-side 08:46:48–08:46:58Z, boot #221): wav md5 `ded03b96` — byte-identical P1-237/242–256; start_time 0,0. Preview `kfvol257-xcheck.mjs` (4 run; cả 4 trên arm A DADCQ5Ks; warmup 361–373 frame).

| run | thời gian (Z) | boot | bundle | warmup | frames | wall | endCt | clock | W1 cũ max \|Δ\| | W1' v1 max \|Δ\| | W1' v2 max \|Δ\| | verdict cũ / W1' |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 09:40:41–09:41:07 | #221 | DADCQ5Ks (A) | 373 | 474 | 7,97 s | 7,91 | 0,992× | **0,0762 dB** | **0,0233 dB** | **0,0231 dB** | **VƯỢT / ĐẠT** |
| 2 | 09:42:17–09:42:47 | #221 | DADCQ5Ks (A) | 361 | 477 | 7,97 s | 7,92 | 0,994× | **0,0238 dB** | **0,0293 dB** | **0,0294 dB** | **ĐẠT / ĐẠT** |
| 3 | 09:42:50–09:43:18 | #221 | DADCQ5Ks (A) | 366 | 496 | 9,55 s | 7,92 | 0,829× | **0,0419 dB** | **0,0238 dB** | **0,0239 dB** | **ĐẠT / ĐẠT** |
| 4 | 09:43:22–09:43:53 | #221 | DADCQ5Ks (A) | 368 | 478 | 9,00 s | 7,92 | 0,880× | **0,0136 dB** | **0,0274 dB** | **0,0281 dB** | **ĐẠT / ĐẠT** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 | run 3 | run 4 |
|---|---|---|---|---|
| W1 [0,2,0,8) (cũ) | −0,0482/−0,0762 | +0,0037/−0,0238 | −0,0187/−0,0419 | +0,0125/−0,0136 |
| W1-head [0,2,0,4) v1 | −0,1818/−0,1859 | −0,0272/−0,0126 | −0,0880/−0,0790 | +0,0065/+0,0157 |
| W1-head [0,2,0,4) v2 | −0,1646/−0,1692 | −0,0148/+0,0011 | −0,1054/−0,0947 | +0,0071/+0,0183 |
| W1' [0,4,0,8) v1 (chuẩn đứng) | +0,0167/−0,0233 | +0,0190/−0,0293 | +0,0154/−0,0238 | +0,0163/−0,0274 |
| W1' [0,4,0,8) v2 | +0,0165/−0,0231 | +0,0187/−0,0294 | +0,0160/−0,0239 | +0,0164/−0,0281 |
| W2 [1,7,2,3) | +0,0238/+0,0110 | +0,0231/+0,0096 | +0,0229/+0,0111 | +0,0249/+0,0131 |
| R1 (chẩn đoán) | +0,0571/−0,1475 | +0,1455/−0,0616 | +0,1996/−0,0058 | +0,1415/−0,0572 |

**W1' 4/4 ĐẠT (v1 max 0,0293 dB; v2 max 0,0294 dB)** — chuỗi ≤0,0315 dB: vào đợt 9 → **9 → 13** (parent quyết). Tiêu chí cũ W1 3/4 ĐẠT đợt này (run 1: 0,0762 VƯỢT — lần đầu tiêu chí cũ đạt 3 run trong một đợt; 241–256: 17/46 run vượt; 257: 1/4 vượt). F-243-P2-1 ĐÃ ĐÓNG ở (k)-250 — lần vượt tiêu chí cũ này không mở lại F; parent quyết nếu cần F mới cho tiêu chí cũ (như 253/254/255/256).

**So sánh arm trên W1':** không thực hiện được đợt này — cả 4 run đều trên arm A (xem §3.4). W1-head tệ nhất run 1 (v1 −0,1859 dB) nhưng W1' vẫn 0,0233/0,0231 dB — transient khởi động không lan sang đuôi cửa sổ.

### 3.7 Đồng hồ media — LOAD1 ĐÃ GHI ĐẦY ĐỦ 11/11 PASS; 4 PASS YÊN q (q2, q3, q6, q7), 2 PASS YÊN ĐẦU (q2+q3) KHÔNG CÙNG 4/4

Chuẩn (ii): yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy — `pan257.mjs` ghi `load1` + `load1Z` vào JSON từng pass). ĐẠT = cả 2 pass yên đầu đều 4/4 case ≥0,90× (tiền lệ 255/256 tính trên các pass q).

| pass | boot | bundle | load1 trước | warmup | wav | mp3 | sweep | vid | yên? | verdict tốc độ |
|---|---|---|---|---|---|---|---|---|---|---|
| a | #221 | CRvYlVlt (B) | **0,64** | **359** | 1,01× | 1,00× | 1,00× | 1,00× | **YÊN** | context — 4/4 |
| b | #221 | CRvYlVlt (B) | **0,47** | **361** | 0,99× | 1,00× | 0,99× | 1,00× | **YÊN** | context — 4/4 |
| c | #221 | CRvYlVlt (B) | **3,10** | **318** | 0,83× | 0,87× | 0,71× | 0,74× | KHÔNG (load1) | context — 0/4 |
| d | #221 | CRvYlVlt (B) | **3,22** | **204** | 0,80× | 0,64× | 0,65× | 0,95× | KHÔNG (load1 + warmup) | context — 1/4 |
| q1 | #221 | DADCQ5Ks (A) | **3,38** | **361** | **1,00×** | **1,00×** | **1,00×** | **0,95×** | KHÔNG (load1 3,38 > 3,0) | 4/4 — ngoài chuẩn yên |
| q2 | #221 | DADCQ5Ks (A) | **2,23** | **361** | **0,96×** | **0,98×** | **1,00×** | **1,00×** | **YÊN** | **4/4** |
| q3 | #221 | DADCQ5Ks (A) | **1,55** | **356** | **1,00×** | **1,00×** | 0,85× | 0,62× | **YÊN** | **2/4** |
| q4 | #221 | DADCQ5Ks (A) | **5,33** | **361** | **1,00×** | **0,95×** | **0,99×** | **0,99×** | KHÔNG (load1) | 4/4 — ngoài chuẩn yên |
| q5 | #221 | DADCQ5Ks (A) | **3,21** | **356** | **1,01×** | **1,00×** | **1,00×** | **1,00×** | KHÔNG (load1 3,21 > 3,0) | 4/4 — ngoài chuẩn yên |
| q6 | #221 | DADCQ5Ks (A) | **2,09** | **358** | **1,01×** | **1,01×** | **0,95×** | **1,00×** | **YÊN** | **4/4** |
| q7 | #221 | DADCQ5Ks (A) | **1,98** | **360** | **0,97×** | **0,99×** | **1,00×** | **1,00×** | **YÊN** | **4/4** |

**Verdict đồng hồ đợt 257 — P2 báo dữ kiện, parent quyết:** theo chuẩn (ii) tính trên các pass q như tiền lệ 255/256: **4 pass yên q (q2, q3, q6, q7), trong đó 3 pass đạt 4/4 (q2, q6, q7)**; 2 pass yên đầu (q2+q3) KHÔNG cùng 4/4 (q3 chỉ 2/4: sweep 0,85×, vid 0,62×) → **KHÔNG ĐẠT (chuỗi ĐẠT 2 → 0 nếu parent chấp nhận cách tính này)**. q3 yên lúc bắt đầu (load1 1,55, warmup 356) nhưng máy không giữ được yên suốt pass — log q3 không có lỗi (UI 5/5 PASS, đủ 4 case: 360/360/385/207 frame); tải tăng giữa pass do các luồng khác chạy nặng. **Dữ kiện ngược để parent cân nhắc:** pass a/b YÊN theo chuẩn (load1 0,64/0,47 + warmup 359/361) và đều 4/4 — nếu tính a/b là 2 pass yên đầu theo thứ tự thời gian thì đồng hồ ĐẠT (chuỗi 2 → 3); q1/q4/q5 không yên nhưng đều 4/4 (q1 load1 3,38 chỉ vượt 0,38; q5 load1 3,21 chỉ vượt 0,21). Tổng 6 pass yên (a, b, q2, q3, q6, q7): 5/6 đạt 4/4. Đồng hồ volkey (tính từ mẫu preview: 7,0 / t(ct≥7,0) — t là wall-time của mẫu đầu tiên có ct ≥ 7,0 s; phương pháp ghi rõ ở đây): 0,936/0,687/0,924/0,584/0,948/0,560/0,950/1,003× (run 1–8) — run 1, 3, 5, 7, 8 đạt ~0,92–1,00×; run 2, 4, 6 chậm (0,56–0,69×, máy tải nặng giữa đợt — P1 rebuild + các luồng khác); kfvol 4 run 0,829–0,994× (endCt/wall). Chi tiết ctMax/totalMs/frames: `clock257-results.txt`. **Lưu ý phương pháp:** dãy số đồng hồ volkey của 256 (0,784/0,693/0,543/0,809/1,002/0,998/0,942/1,003×) P2 KHÔNG tái tạo được từ dữ kiện preview 256 đã lưu (đã thử 7,0/t(ct≥7,0), ct(t=7,0)/7,0, ct(t=10)/7,0, hồi quy tuyến tính ct~t — không khớp) — nên đợt này P2 ghi rõ phương pháp tính mới và KHÔNG dùng dãy 256 làm baseline so sánh; parent lưu ý khi đối chiếu.

**Lưu ý:** pass c/d KHÔNG yên (load1 3,10/3,22 — tải các luồng khác cao lúc đó; P1 rebuild arm A lúc ~09:22:50–09:23:07Z trùng với pass d nhưng bắt đầu sau khi pass c đã xong, nên không quy tải của pass c cho build) và chậm hẳn (c 0/4, d 1/4) — P2 tính c/d là pass context (pass a–d đo tone, không phải pass yên chuyên dụng q), như tiền lệ 256 (pass c 256 yên nhưng chỉ 3/4, vẫn tính context).

### 3.8 Postfix mix — 2/2 SẠCH, DỊ THƯỜNG START_TIME KHÔNG TÁI DIỄN

Workdir `round257-p2-postfix/` (copy postfix-256, rename 256→257; **copy CẢ `*.py` ngay từ đầu — `rms257pf.py` có mặt trước khi chạy, trả nợ 256**). Mix flat240/nested240 (`render257pf-mix.mjs`, lần 1: 09:50:49–09:51:02Z; lần 2: 09:51:05–09:51:20Z), ducking (`render257pf-duck.mjs`, 09:51:23Z), audiomix 6-spec (`render257pf.mjs`, 09:50:40Z), 1-clip R-240-1 (`render257pf-1clip.mjs`, 09:51:26Z), preview đa-lá (`preview257pf.mjs`, 09:51:36–09:52:04Z, warmup 305 frame, bundle DADCQ5Ks arm A).

- **Mix flat↔nested — CẢ 2 LẦN SẠCH HOÀN TOÀN:** lần 1: flat240 start_time **0,978** (nested240 0,978), wav flat `9247185e` = nested `9247185e`, mp4 flat `6318429b` = nested `6318429b`, aligned Δ 0,0000 dB cả 3 cửa sổ; PSNR video inf. Biến thể s byte-identical (wav `63f9fad3`, mp4 `999499c0`). Lần 2: giống hệt lần 1 (cùng md5, cùng start_time, aligned Δ 0,0000 dB). Hồ sơ gộp: 251: 1/2 dị thường (nested); 253: 0/2; 254: 1/2 (flat); 255: 0/2; 256: 0/2; **257: 0/2 — dị thường KHÔNG tái diễn.** Kết luận: dị thường start_time vẫn là sự cố không xác định, không tái diễn đều (2/12 lần chạy gần nhất dị thường); nội dung luôn giống hệt sau khi căn chỉnh — chỉ start_time dao động 0 ↔ 0,978 s.
- **Ducking: ΔM1 −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246/247/248/249/250/251/252/253/254/255/256.** M0 −27,092/−27,139; M1 duck −25,297/−25,320 vs off −24,079/−24,082. start_time 0,0 cả hai.
- **Audiomix 6-spec: cả 6 wav byte-identical postfix-241** (md5: pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5); start_time 0,0 cả 6 (ffprobe 2 file mẫu: pm1 0,0 / p0 0,0 — kiểm qua probe257.py, xem §3.1).
- **1-clip R-240-1:** wav md5 `1b0e264c` — byte-identical oneclip248pf; timing đúng; ffprobe start_time 0,978 (như 256).
- **Preview đa-lá: aligned max |Δ| = 0,0137 dB — ĐẠT (≤0,1 dB)** (256: 0,0141 dB; 255: 0,0145 dB; 254: 0,0141 dB; 253: 0,0131 dB; 251: 0,0085 dB; 250: 0,0145 dB). Bundle DADCQ5Ks arm A (6d3aec53 — kiểm md5 dist lúc 09:52:04Z).

### 3.9 (A) — marker KHÔNG sớm + P2 KHÔNG chạy tải nặng trong slot (A) (P2 quan sát; verdict thuộc P3-257/parent)

Slot (A) 08:35:51–08:45:51Z: marker DECODE đầu tiên **08:48:21Z** (P2 kiểm 08:47:12Z chưa HIỆN; file mtime 08:48:21.67Z; P3 orchestrator: S1 launch 08:48:06Z) — **12m30s SAU khi mở đợt, 2m30s SAU khi slot kết thúc** (256: marker 13m20s sau mở đợt). **KHÔNG SỚM.** **P2 đợt này KHÔNG chạy tải CPU nặng trong slot (A):** lần chạy nặng đầu tiên của P2 là render server-side (ffmpeg, `render257.mjs` + `render257-vk.mjs` + `render257-kfvol-xcheck.mjs`) lúc **08:46:48–08:46:58Z — SAU khi slot (A) kết thúc 57 giây, TRƯỚC khi marker DECODE lên 1m23s**. Gate lúc đó SẠCH (chưa có marker nào), render không dùng Chromium/preview. Khác 256 (render 05:41:29Z trong slot): đợt này P2 phối hợp giờ chạy bằng cách chờ slot (A) kết thúc + kiểm marker trước mọi lần chạy (xem §6). P2 không có dữ kiện RMS=0 (không phải phép đo của P2) nên không xác minh độc lập phần còn lại của (A); verdict (A) thuộc P3-257/parent — P2 chỉ ghi rõ thời điểm chạy render để đối chiếu. **Lưu ý thêm:** P3 driver bị W1 giết 08:49:38Z rồi chạy lại, kết thúc bình thường 09:19:34Z — P2 ghi rõ để parent/P3 đối chiếu khi phán (A) (driver lần 1 chỉ chạy 08:48:21–08:49:38Z, chưa xong pass nào ngoài smoke).

## 4. Đồng hồ — chi tiết ctMax / totalMs / frames (xem `clock257-results.txt`)

a wav 6,03/6,00/362; mp3 6,02/6,00/360; sweep 7,33/7,31/439; vid 4,98/4,99/300. b wav 5,95/5,99/357; mp3 6,02/6,00/360; sweep 7,27/7,31/436; vid 4,97/4,99/298. c wav 4,99/6,02/309; mp3 5,20/6,00/316; sweep 5,19/7,32/330; vid 3,67/4,99/222. d wav 4,80/5,99/318; mp3 3,87/6,01/252; sweep 4,75/7,31/322; vid 4,75/5,00/285. q1 wav 6,02/5,99/360; mp3 5,99/6,00/361; sweep 7,33/7,30/439; vid 4,72/4,99/293. q2 wav 5,73/5,99/355; mp3 5,90/5,99/356; sweep 7,33/7,31/439; vid 4,99/5,00/301. q3 wav 6,02/6,00/360; mp3 6,01/6,00/360; sweep 6,23/7,29/385; vid 3,13/5,05/207. q4 wav 6,02/6,00/361; mp3 5,72/6,00/354; sweep 7,22/7,31/438; vid 4,97/5,00/300. q5 wav 6,03/6,00/362; mp3 6,00/6,00/360; sweep 7,33/7,30/438; vid 4,97/4,99/300. q6 wav 6,02/5,99/361; mp3 6,02/5,99/360; sweep 6,95/7,30/411; vid 4,98/4,99/300. q7 wav 5,81/5,99/347; mp3 5,96/5,99/360; sweep 7,34/7,32/440; vid 4,98/4,99/300.

**35/44 case ≥0,90× ở pass a–d + q1–q7** (a 4 + b 4 + c 0 + d 1 + q1 4 + q2 4 + q3 2 + q4 4 + q5 4 + q6 4 + q7 4); 256: 30/44. Đồng hồ phân cực rõ: q1–q2 đạt 8/8 case, q3 chỉ 4/8 case (sweep 0,85×, vid 0,62×), q4–q7 lại 16/16 case.

## 5. Thay đổi code đợt này: 0 FILE trong repo-1 (P2) — CHỈ script đo trong hidden_files

**Không đổi code sản phẩm (P2).** `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 254/255/256; GAIN_SMOOTHING_TC = 0,005 GIỮ NGUYÊN (fix gốc đã đóng F-250-P2-1 — không đổi lại). P2 không build lại dist (3 lần build DADCQ5Ks byte-identical là của P1-257).

**Thay đổi script đo (hidden_files, không nằm trong batch push — chỉ LIMITS.md được stage):** KHÔNG đổi logic so với 256 — toàn bộ script 257 là bản copy của 256 với rename 256→257 (P2 kiểm bằng diff sau rename: 19/20 file .mjs/.py/.sh + 7/7 file postfix giống hệt sau khi chuẩn hóa tên; file duy nhất khác là `bob257.mjs` — WIN_W sửa lại 2560, xem dưới — và `rms257pf.py` lần này copy CẢ `*.py` ngay từ đầu, trả nợ 256). `node --check` + `py_compile` PASS. Pipeline v2/kfvol/analyze/max/warmup/clock đã kiểm chứng TRƯỚC khi đo trên dữ kiện 256 thật trong cửa DECODE (chỉ đọc + /tmp): volkey run 5-256 cho số KHỚP TỪNG SỐ với analyze-256 (v1 max 0,211 / v2 max 0,162 dB; lag-fit 37 ms / 0,018 dB); kfvol run 1-256 KHỚP TỪNG SỐ (W1 cũ 0,0339 dB; W1' v1 0,0280 / v2 0,0274 dB); analyze/max/warmup/clock trên dữ kiện 256 KHỚP TỪNG SỐ (chỉ khác chữ số đợt 6→7 trong nhãn in).

**Sửa kit lúc chạy:** (1) `gate257.sh`/`run-heavy257.sh`/`watch-flag257.sh` mất quyền thực thi khi copy qua sed — P2 `chmod +x` lúc 08:46:48Z trước khi chạy render (lần chạy render đầu 08:46:45Z lỗi exit 126 vì thiếu quyền — không chạy gì cả, chạy lại ngay sau khi chmod). (2) `bob257.mjs:37` — sed rename làm hỏng `WIN_W = 2560` → `2570` — P2 sửa lại 2560 trước khi chạy (bob không dùng đợt này). (3) `probe257.py` — P2 chạy nhầm bằng `node` lần đầu (SyntaxError) — chạy lại bằng `python3` với argv đúng, xong 08:47:11Z.

**Kiểm chứng code:** `npx tsc --noEmit -p apps/web/tsconfig.json` — **exit 0** (09:52:47Z). Unit test `media.fpsProbe94P2.test.ts` (esbuild bundle + node, file ở `apps/web/src/`) — **PASS 12/12 FAIL 0** (09:53:25Z). **Không code giả/mock/placeholder.**

## 6. Gate — P2: 0 VI PHẠM + P3 DRIVER BỊ W1 GIẾT 1 LẦN + 2 SỰ CỐ NHỎ (VOLKEY RUN 8 + SERVICE RESTART WIPE /tmp)

- **Cửa DECODE của P3 (P2 đối chiếu bằng marker trên đĩa):** marker `DECODE-MEASURING` (hidden_files) lên **08:48:21Z** (S1 launch 08:48:06Z theo P3 orchestrator; driver+watcher launched 08:48:21Z); xuống **08:49:35Z** (trap — driver bị giết vì W1 của T4 lên 08:47:15Z; driver log 08:49:38Z "DA KILL (run-all + run-normal-long), cho W1 cua T4 dong roi chay lai smoke->driver"); lên lại **08:50:56Z** (P3 recovery: W1 đã đóng ~08:50:46Z +10 s, smoke attempt 1); xuống lần cuối **09:19:34Z** (driver kết thúc bình thường — long att1 OK 08:59:07Z, normal-a OK 09:04:16Z, normal-b OK 09:09:10Z, normal-c OK 09:14:07Z, normal-d OK 09:19:33Z; P2 kiểm 09:20:18Z đã VẮNG). **P2: 0 file ghi vào repo-1 trong cửa S1/D1** — trong cửa P2 chỉ đọc file + kiểm pipeline v2/kfvol/analyze trên dữ kiện 256 ở /tmp (`/tmp/v2check257/`, lag-fit) + sleep chờ gate; KHÔNG chạy preview trong cửa (lần chạy preview đầu tiên 09:20:27Z — sau khi marker xuống). Render server-side 08:46:48–08:46:58Z chạy TRƯỚC khi marker lên (gate sạch lúc đó) và SAU slot (A) — xem §3.9. P2 không phân biệt được S1 vs D1 từ marker duy nhất này (chỉ có 1 marker `DECODE-MEASURING` ở hidden_files; P3-257 lo chi tiết phase) — P2 ghi khoảng marker lên/xuống đã kiểm trực tiếp.
- **Cửa W1 của T4-257:** mọi lần kiểm gate của P2 trong lúc đo (09:20–09:52Z) đều SẠCH — **0 lần W1-ACTIVE HIỆN**; P2: 0 file ghi trong cửa W1 (không có cửa nào trong lúc đo). Marker `W1-ACTIVE` (cả 3 đường) **lên 08:47:15Z, xuống ~08:50:46Z** (T4-257 đo yên #122 — P2 chỉ ghi thời điểm marker + gate chặn đúng, không phán lượt hợp lệ). P2 KHÔNG ghi file nào vào repo-1 khi marker HIỆN: render xong 08:46:58Z (trước W1 lên 17 giây); probe ffprobe 08:47:11Z (chỉ đọc, xong trước W1 lên 4 giây).
- **Sự cố 1 — volkey run 8 attempt1 lỗi (09:37:44Z):** `node volkey257.mjs` exit=1 ngay lúc khởi động: `Error: ENOENT: no such file or directory, scandir '.../apps/web/dist/assets'` — P1-257 build attempt2 làm `dist/assets` vắng mặt thoáng qua (build257-runA-attempt2.log mtime 09:37:45Z). P2 kiểm tra: dist đã có lại (DADCQ5Ks 6d3aec53, không đổi md5); phát hiện vite preview (pid 140443) + chromium (pid 138976) của run 7 còn mồ côi, chiếm cổng 5193 — P2 kill theo PID (không dùng pkill -f), kiểm cổng 5193/5194 trống, rồi chạy lại run 8 (attempt2) 09:38:47–09:40:35Z thành công (5.386 frame, 90,01 s). **Bản copy sai đã xóa ngay:** lệnh copy sau attempt1 lỗi đã copy nhầm `volkey257-preview.json` của run 7 thành `volkey257-preview-run8.json` — P2 phát hiện và `rm` ngay trong cùng lượt kiểm tra (09:37:48Z), file run8 hiện tại là của attempt2 thật. Log attempt1 lỗi không còn (file log /tmp bị ghi đè bởi attempt2 rồi /tmp bị wipe — xem Sự cố 2); P2 ghi lại diễn biến ở đây; file log trong workdir là của attempt2 thành công.
- **Sự cố 2 — service restart wipe /tmp (~09:41:59Z):** lệnh chạy kfvol run 2 bị gián đoạn giữa chừng do service restart; kiểm tra sau restart: **toàn bộ /tmp đã bị wipe** (mất thư mục `/tmp/round257-p2/` + `/tmp/v2check257/` — các log chạy chưa copy vào kit; các file kit trong hidden_files còn nguyên). Kfvol run 2 chưa hề bắt đầu (không có log, không có JSON mới). P2 tạo lại `/tmp/round257-p2/`, **xóa bản copy run2 giả** (lệnh copy sau lần chạy lỗi đã copy nhầm kết quả run 1 thành `kfvol257-xcheck-results-run2.json` — vì redirect log lỗi exit=1 nên node không chạy), rồi chạy lại run 2 sạch 09:42:17–09:42:47Z (PASS 2/2). Không mất số đo nào (mọi kết quả JSON đã ở hidden_files trước restart).
- **Kỷ luật gate của P2 đợt này:** kiểm gate TRỰC TIẾP trước mỗi lần chạy nặng (lệnh riêng, nối `&&` — không dùng `;` sau gate check); kiểm gate và lần ghi trong CÙNG MỘT exec (nối `&&`); script render đã có guarded-write (`saveJsonGuarded` — pan/volkey/kfvol/render 6-spec/rvk/kfvol/postfix đều có guard); log chạy tee ra **/tmp** rồi copy vào hidden_files chỉ sau gate sạch (sau mỗi lần chạy — bài học reboot #37 đợt 255). **Bằng chứng guard hoạt động:** không lần ghi JSON nào bị chặn đợt này trong lúc đo (gate sạch suốt các lần ghi).
- **(A) marker KHÔNG sớm (08:48:21Z, +12m30s sau mở đợt) — xem §3.9** (kèm lưu ý render server-side SAU slot (A), khác 256).

## 7. Nợ + đề xuất cho parent (chờ quyết ở §14.2)

1. **Tone 0/56 lần thứ 12 liên tiếp (max 0,048546 dB) — parent quyết chuỗi 11 → 12.**
2. **Cửa sổ đầu vid 4/4 SẠCH lần 5 liên tiếp (max 0,018601 dB) — parent quyết chuỗi 4 → 5.**
3. **Volkey A 8/8 ĐẠT cả v1 và v2 lần thứ 3 liên tiếp (v1 max 0,196 dB; v2 max 0,163 dB) — parent quyết estimator v2 có thành phương pháp đứng từ 257 hay không. ĐỀ XUẤT CỦA P2: CHẤP NHẬN v2 làm phương pháp đứng.** Bằng chứng v2 vs v1 (24 run, 3 đợt 255–257):
   - **v2 max ổn định tuyệt đối:** 255: 0,163 / 256: 0,162 / 257: 0,163 dB — dao động chỉ 0,001 dB qua 24 run.
   - **v1 max dao động:** 255: 0,235 / 256: 0,220 / 257: 0,196 dB — dao động 0,039 dB; v1 [1,2) L dao động −0,059 → +0,220 dB (256) / −0,059 → +0,194 dB (257) theo phân bố mẫu rAF (run 4 đợt này: mean_ct 1,466, [1,0,1,2) n=11 vs [1,8,2,0) n=6 → v1 L +0,194 dB, v2 đưa về +0,006 dB).
   - **v2 [1,2) L ≈ 0,00 dB cả 24 run** (255: −0,015 → +0,008; 256: −0,015 → +0,008; 257: −0,024 → +0,009) — loại được thiên lệch phân bố mẫu; v2 [1,2) R −0,127 → −0,163 dB là artefact render đã biết, ổn định qua 3 đợt (không phải nhiễu đo).
   - **W1' v1/v2 tương đương:** 256: v1 max 0,0300 / v2 max 0,0304; 257: v1 max 0,0293 / v2 max 0,0294 — đổi sang v2 không làm thay đổi verdict W1'.
   - **Lag-fit cross-check độc lập khớp:** trễ 37–42 ms cả 8 run đợt này (residual 0,016–0,065 dB), khớp 254/255/256 — v2 không che giấu trễ thật.
   - Đề xuất cụ thể: từ 257, verdict volkey (A + W1') chỉ cần v2 (+ lag-fit cross-check); **v1 giữ lại 1–2 đợt để đối chiếu rồi bỏ** (đợt 258–259 vẫn in v1 kèm; từ 260 chỉ in v2 trừ khi parent quyết khác). Nếu parent KHÔNG chấp nhận, P2 tiếp tục in cả hai như 255–257.
4. **Volkey B / W1': 4/4 ĐẠT (v1 max 0,0293 dB; v2 max 0,0294 dB) — parent quyết chuỗi ≤0,0315 dB 9 → 13** + có cần F mới cho tiêu chí cũ W1 (1/4 đợt này — run 1: 0,0762 VƯỢT; 17/46 run 241–256 vượt + 1/4 run 257 vượt) hay giữ nguyên W1' làm chuẩn duy nhất (như 253/254/255/256).
5. **Đồng hồ: parent phán verdict** (dữ kiện: load1 đã ghi đầy đủ 11/11 pass; 4 pass yên q (q2, q3, q6, q7); q2+q3 (2 pass yên đầu theo chuẩn (ii) tính trên q) KHÔNG cùng 4/4 — q3 chỉ 2/4 (sweep 0,85×, vid 0,62×); pass a/b yên và đều 4/4; q1/q4/q5 không yên nhưng đều 4/4; 35/44 case ≥0,90×). Nếu parent coi 2 pass yên đầu (q2+q3) là đủ theo chuẩn (ii) như tiền lệ 255/256 thì đồng hồ KHÔNG ĐẠT (chuỗi 2 → 0); nếu parent tính cả pass a/b (yên, 4/4, theo thứ tự thời gian) thì đồng hồ ĐẠT (chuỗi 2 → 3).
6. **Postfix mix: dị thường start_time KHÔNG tái diễn đợt này (0/2) — parent ghi nhận** (hồ sơ gộp 251–257: 2/14 lần chạy dị thường). **Nợ setup ĐÃ TRẢ trong đợt:** `rms257pf.py` copy CẢ `*.py` ngay từ đầu — không còn lỗi thiếu file như 256; đợt sau giữ nguyên cách copy này.
7. **P3 driver bị W1 giết 1 lần rồi chạy lại xong bình thường — parent/T2/T10 ghi nhận** (P2 không mất lần chạy nào + không mất số đo; driver lần 2: long+a+b+c+d đều OK att1, marker xuống 09:19:34Z). **(A): P2 KHÔNG chạy tải nặng trong slot (A) đợt này — parent/P3 đối chiếu khi phán (A)** (xem §3.9).
8. **P1-257 rebuild arm A 3 lần byte-identical — parent ghi nhận:** volkey/W1'/đồng hồ/postfix đo trên cùng một bundle DADCQ5Ks; không có arm B mới để so sánh đợt này (P1-257 phán MAE theo arm; P2 chỉ báo audio không lệch giữa các lần build — cùng md5 nên không thể lệch).
9. **2 sự cố nhỏ đợt này — parent ghi nhận:** (a) volkey run 8 attempt1 ENOENT do P1 rebuild (đã chạy lại thành công; bản copy sai đã xóa); (b) service restart wipe /tmp ~09:41:59Z (kfvol run 2 chạy lại sạch; không mất số đo). Bài học: sau mỗi lần chạy, copy log vào kit NGAY (P2 đã làm — chỉ log /tmp chưa kịp copy mới mất, không ảnh hưởng kết quả); khi copy kết quả sau lần chạy lỗi, kiểm tra exit code TRƯỚC khi copy (cả 2 lần copy sai đợt này đều do copy sau exit≠0 — P2 đã xóa và chạy lại, nhưng quy trình cần chặt: chỉ copy khi exit=0).

## 8. Workdir + file inventory

- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round257-p2/` — script: `pan257.mjs` (load1), `render257.mjs`, `render257-vk.mjs`, `render257-kfvol-xcheck.mjs`, `volkey257.mjs`, `volkey257-gains.ts/.json`, `volkey257-dense.py`, `volkey257-analyze.py` (v2 + lag-fit), `kfvol257-xcheck.mjs`, `kfvol257-xcheck-analyze.py` (argv thật + v2), `analyze257.py`, `max257.py`, `warmup257.py`, `clock257.py`, `gate257.sh`, `watch-flag257.sh`, `run-heavy257.sh`, `probe257.py`, `rms257.py`, `bob257.mjs`, `bob257-mae.py`; kết quả JSON: `pan257a/b/c/d/q1/q2/q3/q4/q5/q6/q7-results.json`, `render257-results.json`, `render257-vk-results.json`, `render257-kfvol-xcheck-results.json`, `volkey257-preview-run1/2/3/4/5/6/7/8.json`, `volkey257-preview.json` (= run8), `kfvol257-xcheck-results-run1/2/3/4.json`, `kfvol257-xcheck-results.json` (= run4), `probe257-rvk.json`, `probe257-kfvol.json`; phân tích: `analyze257-results.txt`, `max257-results.txt`, `warmup257-results.txt`, `clock257-results.txt`, `volkey257-analyze-run1/2/3/4/5/6/7/8.txt`, `volkey257-dense.txt`, `kfvol257-analyze-run1/2/3/4.txt`; `ref256/` (kết quả + phân tích 256); `media/`, `out/` (mp4/wav render); log chạy: `pan257-a/b/c/d/q1/q2/q3/q4/q5/q6/q7-run.log`, `volkey257-run1..8.log`, `kfvol257-run1..4.log`, `render257-run.log`, `render257-vk-run.log`, `render257-kfvol-run.log`, `probe257-run.log`.
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round257-p2-postfix/` — `measure257pf.mjs`, `render257pf-mix.mjs`, `render257pf-duck.mjs`, `render257pf.mjs`, `render257pf-1clip.mjs`, `preview257pf.mjs`, `rms257pf.py` (copy ngay từ đầu — trả nợ 256), spec `flat240/nested240/duck240/oneclip257pf/r251-*/rvk251/kfvol237.spec.json`; kết quả: `measure257pf-ab-results.json` (= lần chạy mix 2 — lần 1 giống hệt, dữ kiện trong LIMITS này §3.8 + log `render257pf-mix-run1.log`), `render257pf-duck-results.json`, `render257pf-results.json`, `render257pf-1clip-results.json`, `preview257pf-results.json`; `ref256/` (kết quả postfix-256); `media/`, `out/` (flat240/nested240/duck240/oneclip257pf mp4+wav, r251-* wav); log chạy: `render257pf-mix-run1.log`, `render257pf-mix-run2.log`, `render257pf-duck-run.log`, `render257pf-run.log`, `render257pf-1clip-run.log`, `preview257pf-run1.log`.
- **LƯU Ý LOG:** log volkey run 8 attempt1 lỗi (09:37:44Z, ENOENT) không còn — file log /tmp bị ghi đè bởi attempt2 rồi /tmp bị wipe (xem §6); diễn biến đã ghi lại trong LIMITS này; file log trong workdir là của attempt2 thành công. Log kfvol run 2 attempt1 (bị service restart gián đoạn ~09:41:59Z) KHÔNG còn — lần chạy chưa bắt đầu, không có log; log trong workdir là của lần chạy lại thành công. Các log /tmp khác chưa kịp copy vào kit đã mất khi /tmp bị wipe (chỉ log chạy, không mất kết quả JSON).
- **Stage:** LIMITS này là file TEXT duy nhất P2 stage đợt này (`docs/PHASE9_ROUND257_P2_LIMITS.md` + `.done`); paths file `phase9-round257-p2.txt` (NUL-delimited, 2 entry). Mọi script/kết quả JSON ở trong hidden_files, KHÔNG nằm trong batch push (như 256).

## 9. BỔ SUNG — REBOOT #41 GIỮA ĐỢT 257 (ghi sau khi nộp 3 cờ lúc 10:02:42Z; P2 xác minh độc lập trên đĩa ~10:04Z)

- **Reboot #41 THẬT, ~09:41:08Z:** boot #221 chết (btime 1796715626 = 07:40:26Z → btime mới 1796722868 = 09:41:08Z; #221 sống 7.242 s); boot mới #222, boot_id `3cd0cb61-0e3c-49c0-b450-638e5da2077b` (P2 xác minh trực tiếp: `uptime -s` = 2026-12-08 09:41:08, `/proc/stat` btime 1796722868, `/proc/sys/kernel/random/boot_id` = 3cd0cb61-0e3c-49c0-b450-638e5da2077b; `journalctl --list-boots` chỉ còn idx 0 = #222 — journal #221 ĐÃ MẤT). Bằng chứng reboot thật (không phải di chuyển phiên như #38): triple requeue @09:41:53Z cho run d617361b (T2-257) — theo worker xác minh lúc 09:45:20Z, P2 ghi lại, không tự xác minh requeue của T2.
- **ĐÍNH CHÍNH 1:** dòng đầu file "KHÔNG reboot trong đợt" là **SAI** — có reboot #41 lúc ~09:41:08Z, giữa kfvol run 1 (xong 09:41:07Z) và kfvol run 2 (chạy lại 09:42:17Z). §2 đoạn Boot "KHÔNG reboot trong đợt" cũng SAI theo cùng lý do. Giữ nguyên văn bản cũ làm bằng chứng, đọc kèm §9 này.
- **ĐÍNH CHÍNH 2 — "Sự cố 2" (§6):** "service restart ~09:41:59Z wipe /tmp" thực chất LÀ reboot #41 (/tmp là tmpfs, bị wipe khi boot mới lên 09:41:08Z; P2 phát hiện /tmp trống lúc ~09:41:59Z). Kfvol run 2 attempt1 bị gián đoạn vì reboot giết tiến trình — không phải service restart riêng lẻ.
- **Quy chiếu boot theo mtime file (ranh giới 09:41:08Z):**
  - **Boot #221:** render 6-spec + rvk + kfvol (08:46:48–08:46:58Z), probe (08:47:11Z), pan a–d (09:20:27–09:23:43Z), volkey run 1–8 (09:23:54–09:40:35Z), kfvol run 1 (09:40:41–09:41:07Z).
  - **Boot #222:** kfvol run 2–4 (09:42:17–09:43:53Z), q1–q7 (09:43:58–09:49:38Z), toàn bộ file phân tích (analyze/max/warmup/clock 09:49:43Z, volkey-analyze/kfvol-analyze 09:50:05–09:50:17Z, volkey-dense 09:54:00Z), toàn bộ postfix (render/mix/duck/1clip/preview 09:50:40–09:52:04Z), tsc (09:52:47Z), unit test (09:53:25Z).
  - Cột "boot #221" trong các bảng §3.4/§3.6/§3.7 đọc theo bảng quy chiếu này: kfvol run 2–4, q1–q7, postfix, tsc/test thực tế chạy trên **#222**.
- **Kiểm kê pass — CÒN 100%, MẤT 0:** P2 kiểm độc lập ~10:04Z: 30/30 JSON kit chính parse OK (pan a/b/c/d + q1–q7, volkey preview run 1–8, kfvol run 1–4, render/rvk/kfvol/probe); 5/5 JSON postfix parse OK; volkey đủ 36.970 sample (run 1–8: 4.634/4.182/4.181/4.030/4.760/4.683/5.114/5.386 — khớp từng số với bảng §3.4); kfvol run 1 nguyên vẹn (started 09:40:41.319Z, finished 09:41:07.852Z — xong trước khi boot chết ~0,15 s; đủ windows W1–W5, bundle DADCQ5Ks 6d3aec53); render md5 còn nguyên (r257-pm1.mp4 `0c5bc256`, r257-p0.mp4 `34f3d604`, rvk257.wav `e332aa90`, kfvol237.wav `ded03b96`).
- **KHÔNG chạy lại pass nào trên #222** (theo "chạy lại nếu cần" — không cần): không có kết quả nào mất; đo tone/volkey là đo biên độ, không nhạy boot; bundle (DADCQ5Ks 6d3aec53) và file render giống hệt hai bên reboot; verdict đồng hồ tính trên q (q2+q3) — cả 7 pass q đều chạy trên #222, không lẫn boot. Parent có thể quyết khác ở §14.2-257 (nếu muốn chạy lại tone/volkey trên #222 thì P2 chạy trong đợt sau).
- **Ảnh hưởng verdict: KHÔNG đổi số nào** (§0 giữ nguyên; chỉ sửa quy chiếu boot). Slot (A) của P3 đã qua (P3 nộp xong 09:39Z) nên không còn ràng buộc tránh tải CPU trong slot (A) — không áp dụng cho đợt này nữa.
- **Nộp bổ sung:** LIMITS này cập nhật cả 2 bản (kit + `docs/`); `.done` giữ nguyên (đã tạo 10:02:42Z); paths file không đổi (vẫn 2 entry, cùng file LIMITS.md).
