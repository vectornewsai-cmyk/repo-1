# PHASE9_ROUND258_P2_LIMITS.md — P2-258: Audio Mixer — tone/volkey/W1'/đồng hồ/postfix (v2 là phương pháp đứng)

**Đợt:** 258 = đợt thứ 66 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — tiếp tục chuỗi tone/volkey/W1'/đồng hồ + postfix mix; P1-258 rebuild arm A/B/C (time-33 / frame-2 / off) — 3 bundle khác nhau trong đợt. Mở lượt cron 18:35:51 +07 08/12/2026 (11:35:51Z) trên boot #223; **REBOOT #43 lúc 11:42:49Z → boot #224 (xem §9)**. Hạn nộp sớm ~13:35:51Z, hạn cứng 14:35:51Z 08/12/2026 (21:35:51 +07).

**CẢNH BÁO NGUỒN GỐC:** P2 trích các quyết ADOPTED dưới đây CHỈ từ §14.2-257 bản parent thật (agg `5c22c701`, (q) parent-257 = 49, ĐỢT SẠCH #38) — P2 đọc trực tiếp trên đĩa trong lượt này. P2 KHÔNG viết aggregate-257/258, KHÔNG viết §14.2-257/258, KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent.

**Quyết ADOPTED parent-257 (agg `5c22c701`):** r257 = 15/34/34/33; 204–257 = 678/3.013/2.829/2.785; tone 0/56 ĐẠT (max 0,048546 dB), **chuỗi 11 → 12**; VID 0/28 ĐẠT; **cửa sổ đầu vid 4/4 SẠCH lần 5 liên tiếp (chuỗi 4 → 5)**; volkey A 8/8 ĐẠT cả v1 (max 0,196 dB) và v2 (max 0,163 dB) — LẦN THỨ 3; **parent CHẤP NHẬN estimator v2 làm phương pháp đứng từ 257** (verdict volkey chỉ cần v2 + lag-fit cross-check; v1 giữ 258–259 để đối chiếu rồi bỏ); **W1' [0,4, 0,8) 4/4 ĐẠT (chuỗi ≤0,0315 dB 9 → 13)**; **đồng hồ KHÔNG ĐẠT (chuỗi 2 → 0)** — q3 yên chỉ 2/4; postfix mix 2/2 SẠCH; dị thường start_time KHÔNG tái diễn (0/2); CA #89 KHÔNG TÍNH (cf 50 s); F-218 41 → 42; (m) #221 = 1 FINAL; ENOSPC #220/#221 UNDETERMINED (chuỗi 122 → 124); Replay #220/#221 FULL FINAL (chuỗi 0 → 2); POSTBOOT #221 PASS FINAL; Marker 146 → 147; STALE 21 → 22; DECODE 99 → 101; yên #122 hợp lệ (P3' 75 → 76); O8 GIỮ 7 (pass trên bundle time ≠ frame-2 giao); Reboot #41.

## 0. Verdict: TONE 0/56 ĐẠT (MAX 0,047294 dB; CHUỖI 12 → 13, PARENT QUYẾT) — VID 0/28 ĐẠT (MAX 0,064884 dB) — CỬA SỔ ĐẦU VID 3/4 SẠCH: PASS d −0,201782 dB VƯỢT NGƯỠNG CHUỖI 0,05 dB — CHUỖI 5 → 0 (PARENT QUYẾT) — VOLKEY A 8/8 ĐẠT v2 (MAX 0,161 dB; v1 KÈM MAX 0,227 dB), LẦN THỨ 4 LIÊN TIẾP v2 MAX 0,161–0,163 dB — W1' 4/4 ĐẠT TRÊN ARM B FRAME-2 (v1 MAX 0,0301 / v2 MAX 0,0302 dB; CHUỖI ≤0,0315 dB 13 → 17, PARENT QUYẾT) — ĐỒNG HỒ ĐẠT THEO CHUẨN (ii): 2 PASS YÊN ĐẦU q1+q2 ĐỀU 4/4 (CHUỖI 0 → 1, PARENT QUYẾT; q6 YÊN NHƯNG 0/4) — POSTFIX MIX 2/2 SẠCH (DỊ THƯỜNG START_TIME KHÔNG TÁI DIỄN, 0/2) — P2 KHÔNG CHẠY TẢI NẶNG TRONG SLOT (A) (RENDER ĐẦU 11:45:58Z, SAU SLOT 7 GIÂY, TRƯỚC MARKER DECODE) — REBOOT #43 GIỮA LÚC CHỜ (11:42:49Z, KHÔNG MẤT SỐ ĐO) — GATE 0 VI PHẠM (W1 CHẶN ĐÚNG 2 LẦN)

- **TONE: 0/56 ĐẠT — max 0,047294 dB** (pass b, mp3 −0,5 L), ngưỡng 0,055 dB. Chuỗi 0/56: 12 → 13 (parent quyết).
- **VID: 0/28 ĐẠT — max 0,064884 dB** (pass d, +0,5 R), giới hạn 0,12 dB.
- **Cửa sổ đầu vid 3/4 SẠCH — pass d −0,201782 dB VƯỢT ngưỡng chuỗi 0,05 dB** (a +0,019534 / b +0,013527 / c −0,036422 / d −0,201782). Chuỗi 5 → 0 (parent quyết). Pass d warmup chỉ 228 frame (thấp nhất đợt) — giá trị gần bằng mốc không-warm-up 227a (−0,211298 dB).
- **VOLKEY A: 8/8 ĐẠT v2 (max 0,161 dB) và v1 kèm (max 0,227 dB)** — lần thứ 4 liên tiếp v2 max 0,161–0,163 dB (255: 0,163 / 256: 0,162 / 257: 0,163 / 258: 0,161). v2 [1,2) L −0,024 → +0,061 dB cả 8 run; v2 [1,2) R −0,076 → −0,161 dB là artefact render đã biết. Lag-fit trễ 37–46 ms cả 8 run (residual 0,018–0,211 dB — run 2 nhiễu nhất, v2 vẫn đưa về 0,076 dB). **Tất cả 8 run trên arm A DADCQ5Ks** (P1-258 run A).
- **VOLKEY B / W1': 4/4 ĐẠT (v1 max 0,0301 dB; v2 max 0,0302 dB) — LẦN ĐẦU ĐO TRÊN ARM B FRAME-2 (CRvYlVlt).** Chuỗi ≤0,0315 dB: vào đợt là 13 → **13 → 17** (parent quyết). Tiêu chí cũ W1 3/4 ĐẠT (run 1: 0,0673 VƯỢT).
- **ĐỒNG HỒ: load1 đã ghi đầy đủ 11/11 pass (a/b/c/d/q1–q7).** Yên (load1 ≤3,0 + warmup ≥300): **q1, q2, q3, q4, q5, q6 (6 pass q)** — q1–q5 đều 4/4, **q6 chỉ 0/4** (yên lúc bắt đầu nhưng máy mất yên giữa pass). 2 pass yên đầu (q1+q2) đều 4/4 → **ĐẠT theo chuẩn (ii) (chuỗi 0 → 1 nếu parent chấp nhận)**. Pass a yên nhưng chỉ 1/4; b/c/d không yên (warmup 243/230/228 < 300) và đều 0/4 — pass context. **25/44 case ≥0,90×** (257: 35/44).
- **POSTFIX MIX: 2/2 SẠCH — dị thường start_time KHÔNG tái diễn.** Cả 2 lần: flat/nested start_time 0,978/0,978, wav+mp4 byte-identical (9247185e/6318429b), aligned Δ 0,0000 dB. Ducking ΔM1 −1,2185/−1,2381 identical postfix-241→257; audiomix 6-spec byte-identical postfix-241; 1-clip `1b0e264c` identical; preview đa-lá aligned max 0,0135 dB ĐẠT (trên bundle arm C CmzBH1Ly — mode off).
- **(A): marker DECODE lên ~11:46:2xZ (+10m30s sau mở đợt) — KHÔNG SỚM.** P2 KHÔNG chạy tải CPU nặng trong slot (A) 11:35:51–11:45:51Z: render server-side chạy 11:45:58–11:46:23Z (sau khi slot kết thúc 7 giây, trước khi marker lên). P3 driver chạy xong bình thường 12:20:59Z (long+a+b+c+d đều OK att1). P2 chạy preview đầu tiên 12:23:16Z — sau khi marker xuống.
- **Code đợt này: 0 FILE ĐỔI trong repo-1** (P2 không đổi code sản phẩm; 3 lần rebuild của P1-258: A byte-identical 257, B byte-identical 256, C bundle mới CmzBH1Ly). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 254–257; GAIN_SMOOTHING_TC = 0,005 GIỮ. tsc exit 0; unit test `media.fpsProbe94P2.test.ts` PASS 12/12 FAIL 0.
- **Gate P2: 0 vi phạm.** DECODE: marker lên ~11:46:2xZ, xuống 12:20:59Z; P2: 0 file ghi vào repo-1 trong cửa. W1: lên 2 lần (12:25–~12:29 và 12:56–~13:03); P2 bị chặn đúng 2 lần (pan-c 12:25:04Z, mix postfix 12:56:51Z), chờ rồi chạy lại — 0 lần ghi trong cửa W1. **Reboot #43 (11:42:49Z) giết lệnh sleep chờ slot của P2 — không mất số đo** (xem §9).

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **Tone giữ vững lần thứ 13 liên tiếp (max 0,047294 dB — tốt hơn 257 là 0,048546 dB); volkey v2 ổn định tuyệt đối lần thứ 4 (max 0,161 dB); W1' 4/4 lần thứ 17 liên tiếp trong chuỗi ≤0,0315 dB — và lần đầu đo W1' trên arm B frame-2 (CRvYlVlt) thay vì chỉ arm A.** Không có hồi quy nào trên audio mixer sau 4 đợt.
2. **Đồng hồ HỒI PHỤC sau 1 đợt gãy:** q1+q2 (2 pass yên đầu) đều 4/4 → ĐẠT theo chuẩn (ii); 5/6 pass yên q đạt 4/4 (chỉ q6 rớt 0/4 — máy mất yên giữa pass, như q3-257). Pass a–d chậm hẳn do máy tải nặng lúc P1 rebuild + T4 W1 + P3 driver chạy dồn — là pass context, không tính vào verdict yên.
3. **Cửa sổ đầu vid là điểm gãy duy nhất của đợt:** pass d −0,201782 dB (vượt ngưỡng chuỗi 0,05 dB) — chuỗi 5 lần sạch liên tiếp ĐỨT. Warmup pass d chỉ 228 frame (thấp nhất đợt; a 352 / b 243 / c 230) — giá trị gần bằng mốc không-warm-up 227a (−0,211298 dB): cửa sổ đầu vid nhạy với warmup ngắn khi máy tải nặng.
4. **Postfix mix — dị thường start_time KHÔNG tái diễn đợt này (0/2).** Hồ sơ gộp: 251: 1/2; 253: 0/2; 254: 1/2 (flat); 255: 0/2; 256: 0/2; 257: 0/2; **258: 0/2**. Cả hai lần chạy giống hệt nhau hoàn toàn (cùng md5, cùng start_time 0,978/0,978).
5. **P1-258 rebuild 3 lần trong đợt, mỗi lần một arm/mode khác nhau** — P2 đo trên cả 3 bundle: pan a–d + volkey trên arm A time-33 (DADCQ5Ks, byte-identical 257); kfvol + q1–q7 trên arm B frame-2 (CRvYlVlt, byte-identical 256); postfix preview trên arm C off (CmzBH1Ly, mới). Audio không lệch giữa các lần build cùng arm (cùng md5 nên không thể lệch); W1' trên frame-2 vẫn 4/4 ĐẠT, max 0,0302 dB.
6. **Reboot #43 (11:42:49Z) giữa lúc chờ slot (A):** boot #223 chết sau 1.950 s; P2 chỉ mất lệnh sleep chờ (đã chạy lại sau reboot), không mất số đo nào — mọi lần đo đều chạy trên boot #224 sau reboot.

## 2. Bối cảnh + baseline (đối chiếu aggregate parent-257 §14.2 + LIMITS P2-257)

- **KHÔNG đổi code sản phẩm đợt này (P2):** `audioEngine.ts` md5 `4cc961dd` — KHỚP 254/255/256/257; GAIN_SMOOTHING_TC = 0,005 (:315; `setTargetAtTime` :824/:844). P2 không build lại dist.
- **Dist đổi 2 lần trong đợt đo của P2 (P1-258 rebuild 3 lần — A/B/C):** lúc mở đợt: `index-CRvYlVlt.js` (md5 `5f134995`, 1.811.983 B — bundle cuối đợt 257, arm B frame-2); **~11:47Z → `index-DADCQ5Ks.js` (md5 `6d3aec53`, 1.812.256 B — arm A time-33, run A "=== RUN A XONG 2026-12-08T11:47:07Z")** — pan a–d + volkey 1–8 chạy trên DADCQ5Ks; **~12:45–12:46Z → `index-CRvYlVlt.js` lại (md5 `5f134995` — arm B frame-2, run B bắt đầu 12:44:25Z, build "built in 10.87s", "=== RUN B XONG 12:56:46Z")** — kfvol 1–4 + q1–q7 chạy trên CRvYlVlt; **~13:01Z → `index-CmzBH1Ly.js` (md5 `2aea9a28`, arm C mode off, run C bắt đầu 12:57:32Z, retry 13:00:19Z, build258-runC.log 13:01)** — postfix preview chạy trên CmzBH1Ly (P2 kiểm md5 dist 13:04:18Z trước khi preview bắt đầu 13:04:19.842Z). **Không có lần build nào làm mất số đo của P2** (khác 257: run 8 attempt1 lỗi ENOENT — đợt này 0 lần chạy lỗi do rebuild).
- Media khớp 257 (md5): `volkey258-gains.json` byte-identical 257 (`7c4289a8` — cùng keyframes, cùng 801 điểm); `tone-stereo-8s.wav` + `vid-audio-8s.mp4` + `tone-stereo-8s.mp3` byte-identical 257.
- **Boot:** mở đợt trên #223 (btime 1796728219 = 11:10:19Z — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` lúc mở đợt: `uptime -s` = 2026-12-08 11:10:19, boot_id 01d82b30-8cbf-4717-8637-dcf1f78bb85f). **REBOOT #43 lúc ~11:42:49Z** (xem §9): boot mới #224, btime 1796730169, boot_id 246141d5-b95c-43b6-84c9-afc1d1fd7c54 (P2 xác minh trực tiếp 13:06:28Z: `uptime -s` = 2026-12-08 11:42:49). **Mọi lần đo của P2 (render, pan, volkey, kfvol, q, postfix, tsc, test) đều chạy trên #224.** (m) #223: T2-258 lo — P2 chỉ ghi boot.
- **Cửa DECODE đợt 258:** marker `DECODE-MEASURING` (hidden_files) **lên ~11:46:2xZ** (P2 kiểm gate 11:46:25Z còn VẮNG; kiểm 11:46:30Z đã HIỆN, file mtime 11:46; driver-258 log: marker ĐẶT 11:49:49Z lúc driver bắt đầu — S1 launch trước đó); **xuống 12:20:59Z** (driver-258 log: "MARKER DECODE-MEASURING GO (driver-258 ket thuc binh thuong)" — long OK 11:54:49Z, normal-a OK 12:03:29Z, normal-b OK 12:10:39Z, normal-c OK 12:16:04Z, normal-d OK 12:20:59Z, đều att1; P2 kiểm 12:23:06Z đã VẮNG). **P2: 0 file ghi vào repo-1 trong cửa S1/D1** — trong cửa P2 chỉ đọc file + kiểm pipeline trên dữ kiện 257 ở /tmp + chờ; KHÔNG chạy preview trong cửa (lần chạy preview đầu tiên: pan-a 12:23:16Z — sau khi marker xuống 12:20:59Z). Render server-side (ffmpeg) 11:45:58–11:46:23Z chạy TRƯỚC khi marker lên (gate sạch lúc đó) và SAU slot (A) — xem §3.9.
- **Cửa W1 của T4-258 (2 lần):** lần 1: marker `W1-ACTIVE` (cả 3 đường) **lên 12:25Z** (P2 bị chặn khi chạy pan-c 12:25:04Z; file mtime 12:25); **xuống trước 12:29:10Z** (P2 kiểm đã VẮNG). Lần 2: **lên 12:56Z** (P2 bị chặn khi chạy mix postfix 12:56:51Z; file mtime 12:56); **xuống trước 13:03:13Z** (P2 kiểm 13:00:04Z còn HIỆN, 13:03:13Z đã VẮNG). Trong lúc đo còn lại mọi lần kiểm gate của P2 đều SẠCH; P2: 0 file ghi trong cửa W1. T4-258 đo yên #123 — P2 chỉ ghi thời điểm marker + gate chặn đúng, không phán lượt hợp lệ.

## 3. Đo lường

### 3.1 Render 6-spec (đối chiếu byte-identical)

`render258.mjs` chạy 11:45:58–11:46:10Z (boot #224, render server-side, không dùng bundle; SAU slot (A) 7 giây, TRƯỚC marker DECODE). ffprobe: start_time = 0,0 cho cả 6 mp4 (P2 kiểm qua probe258.py — xem §8). Cả 6 mp4 **md5 byte-identical 253/254/255/256/257** (pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55 — khớp từng file). Cả 6 wav cũng byte-identical postfix-241 (pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5). `render.js` fac778ec không đổi, không có drift.

### 3.2 Tone — 0/56 ĐẠT (max 0,047294 dB)

Pan a/b/d/c — `pan258.mjs`, warm-up chuẩn, UI 5/5 cả 4 pass (trackPan50=0,5, quay lại 0). Sweep: 0 dropout THỰC cả 4 pass (thô 1 ở pass d — trước first sound, xem dưới). Loop-wrap 0 cả 4 pass × 4 case. Input giống 257: wav/mp3 L/R 0,0442 (−27,09 dBFS); vid L 0,0441/R 0,0442.

| pass | thời gian (Z) | boot | bundle | load1 | warmup | tone max ngoài cửa sổ đầu | vid max ngoài cửa sổ đầu |
|---|---|---|---|---|---|---|---|
| a | 12:23:16–12:24:05 | #224 | DADCQ5Ks (A) | 1,90 | 352 | 0,044 dB | 0,058 dB |
| b | 12:24:10–12:25:00 | #224 | DADCQ5Ks (A) | 1,30 | 243 | 0,047 dB | 0,039 dB |
| c | 12:29:14–12:30:06 | #224 | DADCQ5Ks (A) | 1,40 | 230 | 0,047 dB | 0,046 dB |
| d | 12:30:10–12:31:04 | #224 | DADCQ5Ks (A) | 1,29 | 228 | 0,045 dB | 0,065 dB |

**TONE: max CHÍNH XÁC 0,047294 dB — 0/56 ô vượt 0,055 dB** (top 5: b mp3 −0,5 L +0,047294; c wav −0,5 L +0,047262; b wav −0,5 R +0,045885; d wav −0,5 L +0,045105; d mp3 −0,5 L +0,044367 — toàn bộ top đều là pan −0,5, như 248–257). **VID: max 0,064884 dB — 0/28 ô vượt 0,12 dB** (top: d +0,5 R −0,064884; d +0,0 R +0,061404; a −0,5 L −0,057830; d −0,5 R −0,053151; a −0,5 R −0,047649). Chi tiết đầy đủ: `analyze258-results.txt` + `max258-results.txt`.

Đối chiếu 257: tone max 0,048546 dB → 258: 0,047294 dB (tốt hơn 0,00125 dB, biên an toàn còn 0,0077 dB); vid max 257: 0,042511 dB → 258: 0,064884 dB (tệ hơn 0,0224 dB — do pass d chậm, xem §3.7 — biên an toàn còn 0,055 dB so với ngưỡng 0,12). Chuỗi 0/56: 12 → 13 (parent-257 đã chấp nhận 11 → 12).

### 3.3 Cửa sổ đầu (warm-up chuẩn) — 3/4 SẠCH, PASS d VƯỢT (CHUỖI 5 → 0)

| pass | wav L | mp3 L | vid L |
|---|---|---|---|
| a | +0,018758 | +0,019285 | **+0,019534** |
| b | +0,017554 | +0,018424 | **+0,013527** |
| c | +0,018776 | +0,018738 | **−0,036422** |
| d | +0,018691 | +0,022422 | **−0,201782** |

Vid cửa sổ đầu max |Δ| = 0,201782 dB (pass d) — **3/4 sạch theo ngưỡng chuỗi 0,05 dB; pass d VƯỢT** (257: 4/4, max 0,018601 dB; 256: 4/4, max 0,037389 dB; 255: 4/4, max 0,012469 dB; 254: 4/4, max 0,019696 dB; 253: 4/4, max 0,031995 dB). Chuỗi vào đợt 258 là 5 (parent-257 đã chấp nhận 4 → 5); đợt này 3/4 nên **chuỗi 5 → 0 (parent quyết)**. Pass d warmup chỉ 228 frame (thấp nhất đợt; a 352 / b 243 / c 230) và là pass chậm nhất (1/4 case ≥0,90× ở §3.7) — giá trị −0,201782 dB gần bằng mốc không-warm-up 227a (−0,211298 dB), chứng tỏ cửa sổ đầu vid nhạy với warmup ngắn khi máy tải nặng. Chi tiết: `warmup258-results.txt`.

### 3.4 Volkey case A — 8/8 ĐẠT v2 (MAX 0,161 dB), v1 KÈM MAX 0,227 dB (LẦN THỨ 4 LIÊN TIẾP v2 MAX 0,161–0,163 dB)

Render `rvk258` (trong đợt render server-side 11:45:58–11:46:23Z, boot #224): wav md5 `e332aa90` — byte-identical rvk242–257; start_time 0,0. Gains kỳ vọng từ `computeClipGain` thật → 801 điểm, byte-identical 245–257 (md5 gains.json `7c4289a8`). Cửa sổ render các run byte-identical 257: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12. **Cả 8 run trên arm A DADCQ5Ks** (P1-258 run A; không có arm B mới để đối chiếu volkey A đợt này — arm B chỉ dùng cho kfvol/q).

| run | thời gian (Z, gate → lưu xong) | boot | bundle | warmup | frames | wall | ctMax | firstSound | v1 max ngoài [0,1) | v2 max ngoài [0,1) | lag-fit δ / residual | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 12:31:11–12:33:09 | #224 | DADCQ5Ks (A) | 236 | 4.438 | 90,04 s | 7,98 | 135,1 ms | **0,190 dB** | **0,122 dB** | 43 ms / 0,086 dB | **ĐẠT** |
| 2 | 12:33:14–12:35:08 | #224 | DADCQ5Ks (A) | 323 | 4.876 | 90,03 s | 7,98 | 87,8 ms | **0,227 dB** | **0,076 dB** | 46 ms / 0,211 dB | **ĐẠT** |
| 3 | 12:35:11–12:37:08 | #224 | DADCQ5Ks (A) | 320 | 4.912 | 90,02 s | 7,98 | 90,4 ms | **0,161 dB** | **0,156 dB** | 37 ms / 0,021 dB | **ĐẠT** |
| 4 | 12:37:12–12:39:04 | #224 | DADCQ5Ks (A) | 336 | 5.092 | 90,01 s | 7,98 | 99,7 ms | **0,141 dB** | **0,156 dB** | 38 ms / 0,019 dB | **ĐẠT** |
| 5 | 12:39:09–12:41:02 | #224 | DADCQ5Ks (A) | 317 | 4.273 | 90,04 s | 7,98 | 21,0 ms | **0,226 dB** | **0,160 dB** | 37 ms / 0,020 dB | **ĐẠT** |
| 6 | 12:41:05–12:42:59 | #224 | DADCQ5Ks (A) | 252 | 4.338 | 90,04 s | 7,98 | 34,2 ms | **0,120 dB** | **0,160 dB** | 38 ms / 0,037 dB | **ĐẠT** |
| 7 | 12:43:02–12:44:54 | #224 | DADCQ5Ks (A) | 362 | 5.314 | 90,05 s | 7,98 | 32,5 ms | **0,132 dB** | **0,161 dB** | 37 ms / 0,018 dB | **ĐẠT** |
| 8 | 12:44:57–12:46:50 | #224 | DADCQ5Ks (A) | 360 | 5.035 | 90,08 s | 7,98 | 33,7 ms | **0,133 dB** | **0,144 dB** | 39 ms / 0,030 dB | **ĐẠT** |

Tổng 38.278 sample (run 1–8). Không lần chạy nào lỗi do rebuild (khác 257: run 8 attempt1 ENOENT).

Bảng Δ chi tiết 8 run — v1 (preview − render, dB; L/R; in kèm để đối chiếu, verdict chính là v2):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,761/−0,768 | −0,833/−0,840 | −0,911/−0,925 | −1,089/−1,096 | −0,940/−0,954 | −0,935/−0,945 | −0,950/−0,961 | −0,968/−0,977 |
| [1,2) | −0,056/−0,190 | +0,227/+0,090 | −0,026/−0,161 | −0,005/−0,141 | −0,088/−0,226 | +0,120/−0,016 | +0,005/−0,132 | +0,008/−0,133 |
| [2,3) | +0,095/+0,102 | +0,107/+0,110 | −0,039/−0,028 | +0,048/+0,060 | −0,006/−0,000 | +0,090/+0,096 | +0,001/+0,008 | −0,127/−0,120 |
| [3,4) | +0,033/+0,042 | −0,001/+0,009 | +0,049/+0,057 | +0,054/+0,063 | +0,037/+0,046 | +0,043/+0,054 | +0,006/+0,015 | −0,020/−0,010 |
| [4,5) | −0,022/−0,032 | −0,007/−0,019 | −0,013/−0,028 | −0,012/−0,027 | −0,002/−0,012 | +0,003/−0,013 | +0,014/+0,001 | −0,011/−0,025 |
| [5,6) | +0,075/+0,076 | +0,000/+0,005 | −0,027/−0,024 | −0,049/−0,049 | −0,000/−0,003 | +0,049/+0,047 | −0,009/−0,007 | −0,004/−0,003 |
| [6,7) | +0,016/+0,014 | +0,011/+0,008 | +0,012/+0,015 | +0,013/+0,012 | +0,014/+0,008 | +0,010/+0,008 | +0,012/+0,012 | +0,014/+0,013 |
| [7,8) | −0,107/−0,107 | −0,113/−0,113 | −0,149/−0,150 | −0,099/−0,103 | −0,093/−0,093 | −0,117/−0,116 | −0,055/−0,054 | −0,043/−0,039 |

Bảng Δ chi tiết 8 run — v2 (nội suy lưới ct đều 10 ms; verdict chính từ 257):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,528/−0,535 | −0,637/−0,643 | −1,006/−1,021 | −1,084/−1,090 | −1,081/−1,095 | −1,077/−1,086 | −1,087/−1,098 | −1,087/−1,097 |
| [1,2) | +0,013/−0,122 | +0,061/−0,076 | −0,021/−0,156 | −0,021/−0,156 | −0,022/−0,160 | −0,023/−0,160 | −0,024/−0,161 | −0,005/−0,144 |
| [2,3) | +0,008/+0,016 | −0,000/+0,002 | +0,028/+0,039 | +0,024/+0,036 | +0,031/+0,037 | +0,013/+0,018 | +0,031/+0,038 | +0,029/+0,037 |
| [3,4) | +0,012/+0,022 | +0,020/+0,031 | +0,020/+0,027 | +0,020/+0,029 | +0,017/+0,025 | +0,013/+0,023 | +0,023/+0,032 | +0,022/+0,031 |
| [4,5) | +0,009/−0,002 | +0,006/−0,006 | +0,008/−0,009 | +0,005/−0,010 | +0,006/−0,005 | +0,004/−0,010 | +0,004/−0,009 | +0,006/−0,008 |
| [5,6) | −0,013/−0,013 | −0,018/−0,013 | −0,019/−0,016 | −0,019/−0,018 | −0,024/−0,022 | −0,018/−0,018 | −0,024/−0,022 | −0,013/−0,013 |
| [6,7) | +0,017/+0,016 | +0,011/+0,010 | +0,012/+0,016 | +0,014/+0,014 | +0,013/+0,008 | +0,011/+0,011 | +0,011/+0,011 | +0,012/+0,012 |
| [7,8) | +0,010/+0,011 | +0,010/+0,011 | +0,010/+0,008 | +0,012/+0,008 | +0,010/+0,011 | +0,009/+0,010 | +0,009/+0,010 | +0,009/+0,014 |

Chi tiết đầy đủ từng run: `volkey258-analyze-run1..8.txt`.

**Kết luận case A (8 run):** **8/8 ĐẠT v2 (max 0,161 dB) và v1 kèm (max 0,227 dB)** — lần thứ 4 liên tiếp v2 max 0,161–0,163 dB. v2 [1,2) L −0,024 → +0,061 dB cả 8 run (run 2: +0,061 — run nhiễu nhất, lag-fit residual 0,211 dB, v1 L +0,227 dB; v2 vẫn đưa về mức đạt); v2 [1,2) R −0,076 → −0,161 dB là artefact render đã biết (render R to hơn render L ~0,40 dB ở bin [1,2,1,5) — xem §3.5). Lag-fit trễ 37–46 ms cả 8 run (residual 0,018–0,211 dB) — khớp 254 (36–39 ms) / 255 (37–40 ms) / 256 (37–41 ms) / 257 (37–42 ms): fix τ=0,005 giữ nguyên hiệu quả. Phân bố mẫu [1,2) cân bằng 7/8 run (mean_ct 1,481–1,510; [1,0,1,2) n=10–15 vs [1,8,2,0) n=9–13); run 2 lệch (mean_ct 1,468; [1,0,1,2) n=11 vs [1,8,2,0) n=9) — đúng run có v1 max L +0,227 dB (nhiễu pha, v2 đưa về +0,061). Lịch sử case A: 248: 2/4 vượt; 249: 0/8 vượt (max 0,284 dB); 250: 1/8 vượt (0,342 dB); 251: 0/8 vượt (max 0,176 dB); 252: 1/8 vượt (0,413 dB); 253: 1/8 vượt (0,398 dB); 254: 1/8 vượt (0,318 dB — nhiễu pha); 255: 0/8 vượt (v1 max 0,235 dB; v2 max 0,163 dB); 256: 0/8 vượt (v1 max 0,220 dB; v2 max 0,162 dB); 257: 0/8 vượt (v1 max 0,196 dB; v2 max 0,163 dB); **258: 0/8 vượt (v1 max 0,227 dB; v2 max 0,161 dB)**.

**So sánh arm trên volkey A:** không thực hiện được đợt này — cả 8 run đều trên arm A DADCQ5Ks (P1-258 run B/C build sau khi volkey đã xong; CRvYlVlt trong dist lúc mở đợt là bundle cuối 257, chỉ pan a–d đợt 257 dùng — đợt này pan a–d đã chạy trên DADCQ5Ks).

### 3.5 Đo dày quanh biên t=1,0 s trong [1,2) — vẫn là trễ hằng số, không phải transient biên

`volkey258-dense.py` (8 run; bin 50 ms đầu cửa sổ, rồi 100/300/500 ms; `volkey258-dense.txt`): bin [1,0,1,05) KHÔNG phải lớn nhất trong bất kỳ run nào (lại bác giả thuyết transient ngay sau biên — như 249–257; [1,0,1,05) ΔL −0,049 → +0,001 dB, ΔR +0,040 → +0,096 dB). Artefact render kênh R ở [1,2,1,5) VẪN CÓ ở cả 8 run (ΔR −0,382 → −0,433 dB — đã biết từ 249). Δ sub-bin lớn nhất từng run ngoài artefact R: run 2 [1,5,2,0) ΔL +0,251 dB (v1) — v2 đưa về +0,061 ở [1,2) trong bảng window 1 s, chứng tỏ cũng là nhiễu pha (xem §3.4).

### 3.6 Volkey case B (kfvol237) + W1' = [0,4, 0,8) — LẦN ĐẦU ĐO TRÊN ARM B FRAME-2

Render `kfvol237` (trong đợt render server-side 11:45:58–11:46:23Z, boot #224): wav md5 `ded03b96` — byte-identical P1-237/242–257; start_time 0,0. Preview `kfvol258-xcheck.mjs` (4 run; **cả 4 trên arm B frame-2 CRvYlVlt** — P1-258 run B build xong ~12:45–12:46Z, trước kfvol run 1; warmup 368/353/387/365 frame).

| run | thời gian (Z) | boot | bundle | warmup | frames | wall | endCt | clock | W1 cũ max \|Δ\| | W1' v1 max \|Δ\| | W1' v2 max \|Δ\| | verdict cũ / W1' |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 12:46:55–12:47:32 | #224 | CRvYlVlt (B) | 368 | 475 | 10,94 s | 7,95 | 0,727× | **0,0673 dB** | **0,0226 dB** | **0,0252 dB** | **VƯỢT / ĐẠT** |
| 2 | 12:47:37–12:48:13 | #224 | CRvYlVlt (B) | 353 | 493 | 10,74 s | 7,93 | 0,738× | **0,0258 dB** | **0,0301 dB** | **0,0289 dB** | **ĐẠT / ĐẠT** |
| 3 | 12:48:17–12:48:52 | #224 | CRvYlVlt (B) | 387 | 479 | 8,27 s | 7,94 | 0,960× | **0,0219 dB** | **0,0298 dB** | **0,0296 dB** | **ĐẠT / ĐẠT** |
| 4 | 12:48:57–12:49:28 | #224 | CRvYlVlt (B) | 365 | 473 | 9,10 s | 7,90 | 0,868× | **0,0200 dB** | **0,0296 dB** | **0,0302 dB** | **ĐẠT / ĐẠT** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 | run 3 | run 4 |
|---|---|---|---|---|
| W1 [0,2,0,8) (cũ) | −0,0385/−0,0673 | +0,0045/−0,0258 | +0,0219/−0,0061 | +0,0073/−0,0200 |
| W1-head [0,2,0,4) v1 | −0,1353/−0,1308 | −0,0243/−0,0137 | +0,0301/+0,0417 | −0,0133/−0,0005 |
| W1-head [0,2,0,4) v2 | −0,1345/−0,1291 | −0,0133/−0,0038 | +0,0139/+0,0259 | −0,0127/+0,0003 |
| W1' [0,4,0,8) v1 (chuẩn đứng) | +0,0226/−0,0226 | +0,0206/−0,0301 | +0,0178/−0,0298 | +0,0175/−0,0296 |
| W1' [0,4,0,8) v2 | +0,0222/−0,0252 | +0,0220/−0,0289 | +0,0176/−0,0296 | +0,0180/−0,0302 |
| W2 [1,7,2,3) | +0,0223/+0,0103 | +0,0238/+0,0089 | +0,0250/+0,0080 | +0,0245/+0,0090 |
| R1 (chẩn đoán) | −0,0133/−0,2140 | +0,1106/−0,0987 | +0,1131/−0,0940 | +0,1978/−0,0073 |

**W1' 4/4 ĐẠT (v1 max 0,0301 dB; v2 max 0,0302 dB)** — chuỗi ≤0,0315 dB: vào đợt 13 → **13 → 17** (parent quyết). Tiêu chí cũ W1 3/4 ĐẠT đợt này (run 1: 0,0673 VƯỢT — 17/46 run 241–256 vượt + 1/4 run 257 vượt + 1/4 run 258 vượt). F-243-P2-1 ĐÃ ĐÓNG ở (k)-250 — lần vượt tiêu chí cũ này không mở lại F; parent quyết nếu cần F mới cho tiêu chí cũ (như 253/254/255/256/257).

**So sánh arm trên W1':** lần đầu có số đo W1' trên cả hai arm trong cùng một đợt theo nghĩa rộng — 257: 4/4 trên arm A (v1 max 0,0293 / v2 max 0,0294); 258: 4/4 trên arm B frame-2 (v1 max 0,0301 / v2 max 0,0302). **Không lệch đáng kể giữa arm A và arm B trên W1'** (chênh max 0,0008 dB). W1-head tệ nhất run 1 (v1 −0,1353 dB) nhưng W1' vẫn 0,0226/0,0252 dB — transient khởi động không lan sang đuôi cửa sổ.

### 3.7 Đồng hồ media — LOAD1 ĐÃ GHI ĐẦY ĐỦ 11/11 PASS; 6 PASS YÊN q (q1–q6), 2 PASS YÊN ĐẦU (q1+q2) ĐỀU 4/4 — ĐẠT THEO CHUẨN (ii)

Chuẩn (ii): yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy — `pan258.mjs` ghi `load1` + `load1Z` vào JSON từng pass). ĐẠT = cả 2 pass yên đầu đều 4/4 case ≥0,90× (tiền lệ 255/256/257 tính trên các pass q).

| pass | boot | bundle | load1 trước | warmup | wav | mp3 | sweep | vid | yên? | verdict tốc độ |
|---|---|---|---|---|---|---|---|---|---|---|
| a | #224 | DADCQ5Ks (A) | **1,90** | **352** | 0,98× | 0,74× | 0,71× | 0,59× | **YÊN** | context — 1/4 |
| b | #224 | DADCQ5Ks (A) | **1,30** | **243** | 0,79× | 0,74× | 0,68× | 0,67× | KHÔNG (warmup) | context — 0/4 |
| c | #224 | DADCQ5Ks (A) | **1,40** | **230** | 0,56× | 0,53× | 0,59× | 0,63× | KHÔNG (warmup) | context — 0/4 |
| d | #224 | DADCQ5Ks (A) | **1,29** | **228** | 0,56× | 0,54× | 0,49× | 0,54× | KHÔNG (warmup) | context — 0/4 |
| q1 | #224 | CRvYlVlt (B) | **1,28** | **359** | **0,96×** | **1,00×** | **1,00×** | **1,00×** | **YÊN** | **4/4** |
| q2 | #224 | CRvYlVlt (B) | **0,92** | **361** | **0,97×** | **0,99×** | **1,00×** | **1,00×** | **YÊN** | **4/4** |
| q3 | #224 | CRvYlVlt (B) | **0,60** | **359** | **1,00×** | **1,01×** | **0,99×** | **0,97×** | **YÊN** | **4/4** |
| q4 | #224 | CRvYlVlt (B) | **1,18** | **361** | **0,98×** | **1,01×** | **1,00×** | **1,00×** | **YÊN** | **4/4** |
| q5 | #224 | CRvYlVlt (B) | **1,04** | **347** | **0,94×** | **1,00×** | **1,00×** | **1,00×** | **YÊN** | **4/4** |
| q6 | #224 | CRvYlVlt (B) | **1,70** | **358** | **0,81×** | **0,69×** | **0,83×** | **0,72×** | **YÊN** | **0/4** |
| q7 | #224 | CRvYlVlt (B) | **3,62** | **360** | **1,01×** | **1,01×** | **0,94×** | **0,99×** | KHÔNG (load1) | 4/4 — ngoài chuẩn yên |

**Verdict đồng hồ đợt 258 — P2 báo dữ kiện, parent quyết:** theo chuẩn (ii) tính trên các pass q như tiền lệ 255/256/257: **6 pass yên q (q1–q6), trong đó 5 pass đạt 4/4 (q1–q5)**; 2 pass yên đầu (q1+q2) ĐỀU 4/4 → **ĐẠT (chuỗi 0 → 1 nếu parent chấp nhận cách tính này)**. q6 yên lúc bắt đầu (load1 1,70, warmup 358) nhưng máy không giữ được yên suốt pass — log q6 không có lỗi (UI 5/5 PASS, đủ 4 case: 291/248/360/220 frame); tải tăng giữa pass do các luồng khác chạy nặng. **Dữ kiện ngược để parent cân nhắc:** pass a YÊN theo chuẩn (load1 1,90 + warmup 352) nhưng chỉ 1/4 — nếu tính a là pass yên đầu theo thứ tự thời gian thì đồng hồ KHÔNG ĐẠT; q7 không yên (load1 3,62) nhưng vẫn 4/4. Tổng 7 pass yên (a, q1–q6): 6/7 đạt 4/4. Đồng hồ volkey (tính từ mẫu preview: 7,0 / t(ct≥7,0) — t là wall-time của mẫu đầu tiên có ct ≥ 7,0 s; phương pháp như 257): 0,646/0,874/0,880/0,948/0,922/0,692/1,003/0,835× (run 1–8) — run 1, 6 chậm (0,65–0,69×, máy tải nặng giữa đợt — P1 rebuild run B + các luồng khác); kfvol 4 run 0,727/0,738/0,960/0,868× (endCt/wall). Chi tiết ctMax/totalMs/frames: `clock258-results.txt`.

**Lưu ý:** pass a–d CHẬM HẲN (a 1/4, b/c/d 0/4) dù load1 lúc bắt đầu chỉ 1,29–1,90 — tải tăng mạnh giữa pass do P1 rebuild run B (12:44:25Z) + T4 W1 lần 1 (12:25Z) + P3 driver chạy dồn (long+a+b+c+d 11:49–12:20Z) + các luồng khác; warmup b/c/d chỉ 243/230/228 frame (< 300) là bằng chứng máy không giữ được yên suốt pass. P2 tính a–d là pass context (pass a–d đo tone, không phải pass yên chuyên dụng q), như tiền lệ 256/257.

### 3.8 Postfix mix — 2/2 SẠCH, DỊ THƯỜNG START_TIME KHÔNG TÁI DIỄN

Workdir `round258-p2-postfix/` (copy postfix-257, rename 257→258; copy CẢ `*.py` ngay từ đầu — `rms258pf.py` có mặt trước khi chạy, như 257). Mix flat240/nested240 (`render258pf-mix.mjs`, lần 1: 13:03:27–13:03:41Z; lần 2: 13:03:44–13:03:58Z), ducking (`render258pf-duck.mjs`, 13:04:03Z), audiomix 6-spec (`render258pf.mjs`, 12:56:30–12:56:42Z), 1-clip R-240-1 (`render258pf-1clip.mjs`, 13:04:10Z), preview đa-lá (`preview258pf.mjs`, 13:04:19–13:04:44Z, warmup 326 frame, bundle CmzBH1Ly arm C).

- **Mix flat↔nested — CẢ 2 LẦN SẠCH HOÀN TOÀN:** lần 1: flat240 start_time **0,978** (nested240 0,978), wav flat `9247185e` = nested `9247185e`, mp4 flat `6318429b` = nested `6318429b`, aligned Δ 0,0000 dB cả 3 cửa sổ; PSNR video inf. Biến thể s byte-identical (wav `63f9fad3`, mp4 `999499c0`). Lần 2: giống hệt lần 1 (cùng md5, cùng start_time, aligned Δ 0,0000 dB). Hồ sơ gộp: 251: 1/2 dị thường (nested); 253: 0/2; 254: 1/2 (flat); 255: 0/2; 256: 0/2; 257: 0/2; **258: 0/2 — dị thường KHÔNG tái diễn.** Kết luận: dị thường start_time vẫn là sự cố không xác định, không tái diễn đều (2/14 lần chạy gần nhất dị thường); nội dung luôn giống hệt sau khi căn chỉnh — chỉ start_time dao động 0 ↔ 0,978 s.
- **Ducking: ΔM1 −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246/247/248/249/250/251/252/253/254/255/256/257.** M0 −27,092/−27,139; M1 duck −25,297/−25,320 vs off −24,079/−24,082. start_time 0,0 cả hai.
- **Audiomix 6-spec: cả 6 wav byte-identical postfix-241** (md5: pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5); start_time 0,0 cả 6 (ffprobe 2 file mẫu: pm1 0,0 / p0 0,0 — kiểm qua probe258.py, xem §3.1).
- **1-clip R-240-1:** wav md5 `1b0e264c` — byte-identical oneclip248pf; timing đúng; ffprobe audio stream start_time 0,978 (như 257).
- **Preview đa-lá: aligned max |Δ| = 0,0135 dB — ĐẠT (≤0,1 dB)** (257: 0,0137 dB; 256: 0,0141 dB; 255: 0,0145 dB; 254: 0,0141 dB; 253: 0,0131 dB; 251: 0,0085 dB; 250: 0,0145 dB). Bundle CmzBH1Ly arm C (2aea9a28 — kiểm md5 dist lúc 13:04:18Z, trước khi preview bắt đầu 13:04:19.842Z).

### 3.9 (A) — marker KHÔNG sớm + P2 KHÔNG chạy tải nặng trong slot (A) (P2 quan sát; verdict thuộc P3-258/parent)

Slot (A) 11:35:51–11:45:51Z: marker DECODE đầu tiên **~11:46:2xZ** (P2 kiểm gate 11:46:25Z chưa HIỆN; kiểm 11:46:30Z đã HIỆN) — **~10m30s SAU khi mở đợt, ~30 giây SAU khi slot kết thúc** (257: marker 12m30s sau mở đợt). **KHÔNG SỚM.** **P2 đợt này KHÔNG chạy tải CPU nặng trong slot (A):** lần chạy nặng đầu tiên của P2 là render server-side (ffmpeg, `render258.mjs` + `render258-vk.mjs` + `render258-kfvol-xcheck.mjs`) lúc **11:45:58–11:46:23Z — SAU khi slot (A) kết thúc 7 giây, TRƯỚC khi marker DECODE lên**. Gate lúc đó SẠCH (chưa có marker nào), render không dùng Chromium/preview. Trong slot (A) P2 chỉ chạy lệnh nhẹ (copy/rename kit, kiểm pipeline trên dữ kiện 257 ở /tmp) + một lệnh `sleep 360` chờ hết slot — lệnh này bị reboot #43 giết lúc 11:42:49Z (xem §9). P2 không có dữ kiện RMS=0 (không phải phép đo của P2) nên không xác minh độc lập phần còn lại của (A); verdict (A) thuộc P3-258/parent — P2 chỉ ghi rõ thời điểm chạy render để đối chiếu. **Lưu ý thêm:** P3 driver chạy xong bình thường 12:20:59Z (long+a+b+c+d đều OK att1) — P2 ghi rõ để parent/P3 đối chiếu khi phán (A).

## 4. Đồng hồ — chi tiết ctMax / totalMs / frames (xem `clock258-results.txt`)

a wav 5,89/6,00/356; mp3 4,42/5,99/305; sweep 5,15/7,30/347; vid 3,00/5,07/207. b wav 4,75/5,99/269; mp3 4,46/6,00/256; sweep 4,96/7,31/271; vid 3,36/5,00/197. c wav 3,35/6,00/231; mp3 3,18/5,99/226; sweep 4,30/7,31/303; vid 3,14/5,00/211. d wav 3,39/6,07/235; mp3 3,27/6,00/223; sweep 3,72/7,51/255; vid 2,72/5,01/188. q1 wav 5,76/5,99/356; mp3 6,01/6,00/361; sweep 7,32/7,29/438; vid 4,98/4,99/300. q2 wav 5,79/5,99/358; mp3 5,94/5,99/359; sweep 7,33/7,29/438; vid 4,97/5,00/300. q3 wav 6,02/5,99/361; mp3 6,02/6,00/360; sweep 7,19/7,29/437; vid 4,84/4,99/297. q4 wav 5,86/5,99/346; mp3 6,02/5,99/360; sweep 7,30/7,31/440; vid 4,97/4,99/300. q5 wav 5,63/6,00/332; mp3 5,97/5,99/360; sweep 7,34/7,31/439; vid 4,98/4,99/300. q6 wav 4,88/5,99/291; mp3 4,14/5,99/248; sweep 6,09/7,31/360; vid 3,59/5,00/220. q7 wav 6,02/5,99/361; mp3 6,02/5,99/360; sweep 6,85/7,31/430; vid 4,96/4,99/300.

**25/44 case ≥0,90× ở pass a–d + q1–q7** (a 1 + b 0 + c 0 + d 0 + q1 4 + q2 4 + q3 4 + q4 4 + q5 4 + q6 0 + q7 4); 257: 35/44. Đồng hồ phân cực rõ: q1–q5 đạt 20/20 case, q6 chỉ 0/4 (yên lúc bắt đầu nhưng mất yên giữa pass), a–d chỉ 1/16 case (máy tải nặng dồn lúc P1 rebuild + T4 W1 + P3 driver).

## 5. Thay đổi code đợt này: 0 FILE trong repo-1 (P2) — CHỈ script đo trong hidden_files

**Không đổi code sản phẩm (P2).** `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 254/255/256/257; GAIN_SMOOTHING_TC = 0,005 GIỮ NGUYÊN (fix gốc đã đóng F-250-P2-1 — không đổi lại). P2 không build lại dist (3 lần build A/B/C là của P1-258: A byte-identical 257, B byte-identical 256, C bundle mới CmzBH1Ly).

**Thay đổi script đo (hidden_files, không nằm trong batch push — chỉ LIMITS.md được stage):** KHÔNG đổi logic so với 257 — toàn bộ script 258 là bản copy của 257 với rename 257→258 (P2 kiểm bằng diff sau rename: 0 diff trên toàn bộ file .mjs/.py/.sh ở cả 2 kit, sau khi chuẩn hóa tên; `rms258pf.py` copy CẢ `*.py` ngay từ đầu, như 257). `node --check` + `py_compile` PASS (ngầm qua các lần chạy thành công). Pipeline v2/kfvol/analyze/max/warmup/clock đã kiểm chứng TRƯỚC khi đo trên dữ kiện 257 thật trong cửa DECODE (chỉ đọc + /tmp): analyze258.py trên dữ kiện 257 cho stereo 0,049 / vid 0,043 dB (khớp 257); max258.py KHỚP TỪNG SỐ (tone 0,048546 / vid 0,042511 dB); warmup258.py KHỚP TỪNG SỐ (vid cửa sổ đầu −0,014413/−0,010901/+0,018601/+0,008601); clock258.py KHỚP TỪNG SỐ (a 4/4, b 4/4, c 0/4, d 1/4, q1–q7 như 257); volkey258-analyze.py trên run 5-257 KHỚP TỪNG SỐ (v2 max 0,156 dB; lag-fit 38 ms / 0,021 dB); kfvol258-xcheck-analyze.py trên run 1-257 KHỚP TỪNG SỐ (W1 cũ 0,0762 dB; W1' v1 0,0233 / v2 0,0231 dB).

**Kiểm chứng code:** `npx tsc --noEmit -p apps/web/tsconfig.json` — **exit 0** (13:05:18Z). Unit test `media.fpsProbe94P2.test.ts` (esbuild bundle + node, file ở `apps/web/src/`) — **PASS 12/12 FAIL 0** (13:05:41Z). **Không code giả/mock/placeholder.**

## 6. Gate — P2: 0 VI PHẠM + W1 CHẶN ĐÚNG 2 LẦN + REBOOT #43 (XEM §9)

- **Cửa DECODE của P3 (P2 đối chiếu bằng marker trên đĩa + driver-258.log):** marker `DECODE-MEASURING` (hidden_files) lên **~11:46:2xZ** (P2 kiểm gate 11:46:25Z còn VẮNG; kiểm 11:46:30Z đã HIỆN, file mtime 11:46; driver-258 log: marker ĐẶT 11:49:49Z lúc driver bắt đầu); xuống **12:20:59Z** (driver-258 log: "MARKER DECODE-MEASURING GO (driver-258 ket thuc binh thuong)" — long att1 OK 11:54:49Z, normal-a OK 12:03:29Z, normal-b OK 12:10:39Z, normal-c OK 12:16:04Z, normal-d OK 12:20:59Z; P2 kiểm 12:23:06Z đã VẮNG). **P2: 0 file ghi vào repo-1 trong cửa S1/D1** — trong cửa P2 chỉ đọc file + kiểm pipeline v2/kfvol/analyze trên dữ kiện 257 ở /tmp (`/tmp/v2check258/`, lag-fit) + sleep chờ gate; KHÔNG chạy preview trong cửa (lần chạy preview đầu tiên 12:23:16Z — sau khi marker xuống). Render server-side 11:45:58–11:46:23Z chạy TRƯỚC khi marker lên (gate sạch lúc đó) và SAU slot (A) — xem §3.9. P2 không phân biệt được S1 vs D1 từ marker duy nhất này (chỉ có 1 marker `DECODE-MEASURING` ở hidden_files; P3-258 lo chi tiết phase) — P2 ghi khoảng marker lên/xuống đã kiểm trực tiếp.
- **Cửa W1 của T4-258 (2 lần):** mọi lần kiểm gate của P2 trong lúc đo đều SẠCH trừ 2 lần bị chặn đúng — **pan-c 12:25:04Z** (gate báo `GATE DO — /home/hatch/workspace/repo-1/W1-ACTIVE ton tai`, P2 DỪNG ngay, không chạy gì; chạy lại pan-c 12:29:14Z sau khi marker xuống) và **mix postfix 12:56:51Z** (gate báo DO, P2 DỪNG ngay; chạy lại mix lần 1 13:03:27Z sau khi marker xuống). Marker `W1-ACTIVE` (cả 3 đường) **lần 1 lên 12:25Z, xuống trước 12:29:10Z**; **lần 2 lên 12:56Z, xuống trước 13:03:13Z** (P2 kiểm 13:00:04Z còn HIỆN). P2: 0 file ghi trong cửa W1. T4-258 đo yên #123 — P2 chỉ ghi thời điểm marker + gate chặn đúng, không phán lượt hợp lệ.
- **Kỷ luật gate của P2 đợt này:** kiểm gate TRỰC TIẾP trước mỗi lần chạy nặng (lệnh riêng, nối `&&` — không dùng `;` sau gate check); kiểm gate và lần ghi trong CÙNG MỘT exec (nối `&&`); script render đã có guarded-write (`saveJsonGuarded` — pan/volkey/kfvol/render 6-spec/rvk/kfvol/postfix đều có guard); log chạy tee ra **/tmp** rồi copy vào hidden_files chỉ sau gate sạch (sau mỗi lần chạy — bài học reboot #37 đợt 255). **Bằng chứng guard hoạt động:** 2 lần gate DO đều dừng đúng trước khi chạy (không có lần ghi nào bị chặn trong lúc đo); mọi lần copy log vào kit đều sau gate sạch.
- **(A) marker KHÔNG sớm (~11:46:2xZ, +10m30s sau mở đợt) — xem §3.9** (kèm lưu ý render server-side SAU slot (A) 7 giây, khác 256).

## 7. Nợ + đề xuất cho parent (chờ quyết ở §14.2)

1. **Tone 0/56 lần thứ 13 liên tiếp (max 0,047294 dB) — parent quyết chuỗi 12 → 13.**
2. **Cửa sổ đầu vid 3/4 SẠCH — pass d −0,201782 dB VƯỢT ngưỡng chuỗi 0,05 dB — parent quyết chuỗi 5 → 0.** Bằng chứng kèm: pass d warmup chỉ 228 frame (thấp nhất đợt), giá trị gần bằng mốc không-warm-up 227a (−0,211298 dB); các pass khác đều sạch (max 0,036422 dB).
3. **Volkey A 8/8 ĐẠT v2 (max 0,161 dB) — lần thứ 4 liên tiếp v2 max 0,161–0,163 dB; v1 kèm max 0,227 dB (đợt cuối cùng in v1 theo quyết parent-257: giữ 258–259 rồi bỏ — từ 260 chỉ in v2 trừ khi parent quyết khác).** Lag-fit cross-check khớp (37–46 ms; run 2 residual 0,211 dB là run nhiễu nhất, v2 vẫn đạt 0,076 dB).
4. **Volkey B / W1': 4/4 ĐẠT trên arm B frame-2 (v1 max 0,0301 dB; v2 max 0,0302 dB) — parent quyết chuỗi ≤0,0315 dB 13 → 17** + có cần F mới cho tiêu chí cũ W1 (1/4 đợt này — run 1: 0,0673 VƯỢT; 17/46 run 241–256 vượt + 1/4 run 257 vượt + 1/4 run 258 vượt) hay giữ nguyên W1' làm chuẩn duy nhất (như 253/254/255/256/257). **So sánh arm:** W1' trên frame-2 không lệch đáng kể so với arm A đợt 257 (chênh max 0,0008 dB).
5. **Đồng hồ: parent phán verdict** (dữ kiện: load1 đã ghi đầy đủ 11/11 pass; 6 pass yên q (q1–q6); q1+q2 (2 pass yên đầu theo chuẩn (ii) tính trên q) ĐỀU 4/4 — q3–q5 cũng 4/4, chỉ q6 0/4; pass a yên nhưng chỉ 1/4; q7 không yên nhưng 4/4; 25/44 case ≥0,90×). Nếu parent coi 2 pass yên đầu (q1+q2) là đủ theo chuẩn (ii) như tiền lệ 255/256/257 thì đồng hồ ĐẠT (chuỗi 0 → 1); nếu parent tính cả pass a (yên, 1/4, theo thứ tự thời gian) thì đồng hồ KHÔNG ĐẠT.
6. **Postfix mix: dị thường start_time KHÔNG tái diễn đợt này (0/2) — parent ghi nhận** (hồ sơ gộp 251–258: 2/16 lần chạy dị thường).
7. **Reboot #43 (11:42:49Z, #223→#224) — parent/T2/T10 ghi nhận** (P2 không mất lần chạy nào + không mất số đo; mọi lần đo đều trên #224; chi tiết §9). **(A): P2 KHÔNG chạy tải nặng trong slot (A) đợt này — parent/P3 đối chiếu khi phán (A)** (xem §3.9).
8. **P1-258 rebuild 3 lần (A/B/C) — parent ghi nhận:** volkey trên arm A time-33 (DADCQ5Ks, byte-identical 257); kfvol + q trên arm B frame-2 (CRvYlVlt, byte-identical 256); postfix preview trên arm C off (CmzBH1Ly, mới). P2 chỉ báo audio không lệch giữa các lần build cùng arm — cùng md5 nên không thể lệch; W1' trên frame-2 vẫn 4/4 ĐẠT.
9. **W1 chặn đúng P2 2 lần (pan-c, mix postfix) — parent ghi nhận:** cả 2 lần P2 dừng ngay trước khi chạy, không có lần ghi nào trong cửa W1; không mất số đo.

## 8. Workdir + file inventory

- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round258-p2/` — script: `pan258.mjs` (load1), `render258.mjs`, `render258-vk.mjs`, `render258-kfvol-xcheck.mjs`, `volkey258.mjs`, `volkey258-gains.ts/.json`, `volkey258-dense.py`, `volkey258-analyze.py` (v2 + lag-fit), `kfvol258-xcheck.mjs`, `kfvol258-xcheck-analyze.py` (argv thật + v2), `analyze258.py`, `max258.py`, `warmup258.py`, `clock258.py`, `gate258.sh`, `watch-flag258.sh`, `run-heavy258.sh`, `probe258.py`, `rms258.py`, `bob258.mjs`, `bob258-mae.py`; kết quả JSON: `pan258a/b/c/d/q1/q2/q3/q4/q5/q6/q7-results.json`, `render258-results.json`, `render258-vk-results.json`, `render258-kfvol-xcheck-results.json`, `volkey258-preview-run1/2/3/4/5/6/7/8.json`, `volkey258-preview.json` (= run8), `kfvol258-xcheck-results-run1/2/3/4.json`, `kfvol258-xcheck-results.json` (= run4), `probe258-rvk.json`, `probe258-kfvol.json`; phân tích: `analyze258-results.txt`, `max258-results.txt`, `warmup258-results.txt`, `clock258-results.txt`, `volkey258-analyze-run1/2/3/4/5/6/7/8.txt`, `volkey258-dense.txt`, `kfvol258-analyze-run1/2/3/4.txt`; `ref257/` (kết quả + phân tích 257); `media/`, `out/` (mp4/wav render); log chạy: `pan258-a/b/c/d/q1/q2/q3/q4/q5/q6/q7-run.log`, `volkey258-run1..8.log`, `kfvol258-run1..4.log`, `render258-run.log`, `render258-vk-run.log`, `render258-kfvol-run.log`, `probe258-run.log`.
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round258-p2-postfix/` — `measure258pf.mjs`, `render258pf-mix.mjs`, `render258pf-duck.mjs`, `render258pf.mjs`, `render258pf-1clip.mjs`, `preview258pf.mjs`, `rms258pf.py` (copy ngay từ đầu), spec `flat240/nested240/duck240/oneclip258pf/r251-*/rvk251/kfvol237.spec.json`; kết quả: `measure258pf-ab-results.json` (= lần chạy mix 2 — lần 1 giống hệt, dữ kiện trong LIMITS này §3.8 + log `render258pf-mix-run1.log`), `render258pf-duck-results.json`, `render258pf-results.json`, `render258pf-1clip-results.json`, `preview258pf-results.json`; `ref257/` (kết quả postfix-257); `media/`, `out/` (flat240/nested240/duck240/oneclip258pf mp4+wav, r251-* wav); log chạy: `render258pf-mix-run1.log`, `render258pf-mix-run2.log`, `render258pf-duck-run.log`, `render258pf-run.log`, `render258pf-1clip-run.log`, `preview258pf-run1.log`.
- **Stage:** LIMITS này là file TEXT duy nhất P2 stage đợt này (`docs/PHASE9_ROUND258_P2_LIMITS.md` + `.done`); paths file `phase9-round258-p2.txt` (NUL-delimited, 2 entry). Mọi script/kết quả JSON ở trong hidden_files, KHÔNG nằm trong batch push (như 257).

## 9. BỔ SUNG — REBOOT #43 GIỮA LÚC CHỜ SLOT (A) (P2 xác minh độc lập trên đĩa 13:06:28Z)

- **Reboot #43 THẬT, ~11:42:49Z:** boot #223 chết (btime 1796728219 = 11:10:19Z → btime mới 1796730169 = 11:42:49Z; #223 sống 1.950 s); boot mới #224, boot_id `246141d5-b95c-43b6-84c9-afc1d1fd7c54` (P2 xác minh trực tiếp: `uptime -s` = 2026-12-08 11:42:49, `/proc/stat` btime 1796730169, `/proc/sys/kernel/random/boot_id` = 246141d5-b95c-43b6-84c9-afc1d1fd7c54). Bằng chứng reboot thật: lệnh `sleep 360` P2 chạy lúc ~11:40:16Z để chờ hết slot (A) bị giết giữa chừng — runtime báo "no confirmed final result after a runtime restart" lúc 11:43:53Z; P2 chạy lại sleep 120 s và xác nhận slot đã hết 11:45:55Z. Boot_id mới trùng với token `246141d5` trong log driver-258 của P3 và tên file T4-258 — cùng một boot.
- **Quy chiếu boot theo mtime file (ranh giới 11:42:49Z):**
  - **Boot #223:** setup kit (copy + rename 257→258, 11:39–11:40Z) + lệnh `sleep 360` chờ hết slot (A) bị giết lúc 11:42:49Z. Không có lần đo nào trên #223.
  - **Boot #224:** kiểm pipeline trên dữ kiện 257 ở /tmp (11:46–11:47Z, chỉ đọc + tính toán — xem §5), toàn bộ lần đo (render 11:45:58–11:46:23Z, pan a–d 12:23–12:31Z, volkey 1–8 12:31–12:46Z, kfvol 1–4 12:46–12:49Z, q1–q7 12:49–12:55Z, toàn bộ phân tích 12:55–12:56Z, toàn bộ postfix 12:56–13:04Z, tsc 13:05:18Z, unit test 13:05:41Z).
  - **Không mất file /tmp nào do reboot:** mọi file /tmp của P2 (`/tmp/round258-p2/`, `/tmp/v2check258/`) đều tạo sau reboot (P2 kiểm lại 13:06:42Z: `/tmp/v2check258` còn nguyên). Lệnh sleep bị giết là thứ duy nhất mất — không phải dữ kiện.
- **Kiểm kê pass — CÒN 100%, MẤT 0:** mọi lần đo đều chạy sau reboot trên #224; không có kết quả nào mất; đo tone/volkey là đo biên độ, không nhạy boot; bundle và file render giống hệt hai bên reboot (DADCQ5Ks 6d3aec53 kiểm trước và sau reboot đều khớp). Verdict đồng hồ tính trên q (q1+q2) — cả 7 pass q đều chạy trên #224, không lẫn boot.
- **Ảnh hưởng verdict: KHÔNG đổi số nào.** Slot (A) đã qua (P2 không chạy tải nặng trong slot — chỉ sleep chờ, bị reboot giết) nên không còn ràng buộc tránh tải CPU trong slot (A) — không áp dụng cho đợt này nữa.

## 10. BỔ SUNG — XÁC MINH CHÉO REBOOT #43 THEO T7-258 (P2 kiểm lại độc lập 13:09:39Z, sau khi nộp 3 cờ lúc 13:09:07Z)

- **T7-258 xác minh độc lập KHỚP HOÀN TOÀN với §9 của P2:** boot #223 chết 11:42:49Z; boot mới #224, btime 1796730169, boot_id `246141d5-b95c-43b6-84c9-afc1d1fd7c54`. P2 kiểm lại trực tiếp 13:09:39Z: `uptime -s` = 2026-12-08 11:42:49, `/proc/stat` btime 1796730169, `/proc/sys/kernel/random/boot_id` = 246141d5-b95c-43b6-84c9-afc1d1fd7c54 — **vẫn là #224, KHÔNG có reboot #44** kể từ lúc P2 nộp cờ.
- **Kiểm kê toàn bộ run theo startedZ — 0 RUN NÀO ĐANG CHẠY DỞ LÚC #43, KHÔNG CẦN CHẠY LẠI RUN NÀO:** P2 đọc `startedZ`/`finishedZ` của toàn bộ 23 file kết quả có giờ (11 pan + 8 volkey + 4 kfvol) lúc 13:09:39Z. Lần đo sớm nhất là render server-side 11:45:58–11:46:23Z (3m09s SAU reboot); lần preview sớm nhất là pan-a started 12:23:16.820Z (40m27s SAU reboot). Toàn bộ volkey 1–8 (12:31:11–12:46:50Z), kfvol 1–4 (12:46:55–12:49:28Z), q1–q7 (12:49:34–12:55:09Z) đều bắt đầu sau reboot. Lúc 11:42:49Z P2 chỉ đang chạy lệnh `sleep 360` chờ hết slot (A) — không phải lần đo. **Kết luận: không có run volkey/tone/đồng hồ nào chạy dở lúc #43 nên không chạy lại run nào.**
- **Boot từng run đã ghi rõ trong LIMITS này:** toàn bộ bảng §3.2/§3.4/§3.6/§3.7 ghi boot #224 cho mọi run; md5 bundle lúc bắt đầu mỗi run đã kiểm ở gate trước mỗi lần chạy (§2, §6): pan a–d + volkey 1–8 trên DADCQ5Ks 6d3aec53; kfvol 1–4 + q1–q7 trên CRvYlVlt 5f134995; postfix preview trên CmzBH1Ly 2aea9a28. Không run nào đổi bundle giữa chừng (bundleName trong JSON từng run khớp md5 gate lúc bắt đầu).
- **/tmp — 0 FILE MẤT (P2 kiểm 13:09:39Z):** `/tmp/round258-p2/` và `/tmp/v2check258/` còn nguyên (mọi file /tmp của P2 đều tạo sau reboot). P2 KHÔNG xác nhận được "wipe lần 4" từ dữ kiện của mình — trước reboot P2 không có file nào trong /tmp (chỉ có tiến trình sleep bị giết, không để lại file); wipe tmpfs là hệ quả tất yếu của reboot nhưng không ảnh hưởng P2 (khác 257: P2-257 mất 2 log /tmp vì log chưa kịp copy vào kit — đợt này P2 copy log vào kit ngay sau mỗi lần chạy, xem §6).
- **Ảnh hưởng verdict: KHÔNG đổi số nào** (§0 giữ nguyên; chỉ bổ sung xác minh chéo này). LIMITS cập nhật cả 2 bản (kit + `docs/`); `.done` và paths file không đổi (vẫn 2 entry, cùng file LIMITS.md).
