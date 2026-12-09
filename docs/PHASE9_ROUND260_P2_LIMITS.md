# PHASE9_ROUND260_P2_LIMITS.md — P2-260: Audio Mixer — tone/volkey/W1'/đồng hồ/postfix (v2 đứng; flip giữa đợt + reboot #46)

**Đợt:** 260 = đợt thứ 68 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — tiếp tục chuỗi tone/volkey/W1'/đồng hồ + postfix mix; P1-260 sửa gốc bước lùi −3 frame (dung sai 2 → 4) + A/B/C + FPS, flip bundle giữa đợt (DJQzwyP8 → kGV2iAMw lúc 19:11:32Z). Mở lượt cron 00:35:51 +07 09/12/2026 (17:35:51Z) trên boot #226; **REBOOT #46 lúc ~17:52:58Z → boot #227 (xem §4)**. Hạn nộp sớm ~19:35:51Z (P2 nộp TRỄ hơn hạn sớm do GO muộn 18:24:48Z + P1 flip 19:11:32Z + phải đo lại toàn bộ trên bundle cuối), hạn cứng 20:35:51Z 08/12/2026 (03:35:51 +07 09/12).

**CẢNH BÁO NGUỒN GỐC:** P2 trích các quyết ADOPTED dưới đây CHỈ từ §14.2-259 bản parent thật (agg `51c66d3e`, (q) parent-259 = 53, ĐỢT SẠCH #40) — P2 đọc trực tiếp trên đĩa trong lượt này. P2 KHÔNG viết aggregate-259/260, KHÔNG viết §14.2-259/260, KHÔNG sửa MEMORY.md / HEARTBEAT.md, KHÔNG tự xưng parent. Bổ sung reboot #46 theo nhiệm vụ parent (xác minh trực tiếp trên đĩa 18:42:30Z — xem §4).

**Quyết ADOPTED parent-259 (agg `51c66d3e`):** r259 = 14/31/31/28; 204–259 = 706/3.075/2.887/2.843; tone 0/56 ĐẠT trên cả 2 bundle (arm A max 0,049627 dB; frame-2 max 0,045797 dB), **chuỗi 13 → 14**; VID 0/28 ĐẠT cả 2 bundle; **cửa sổ đầu vid: ARM A 1/4 SẠCH nhưng đo lại trên frame-2 lúc máy yên 4/4 SẠCH — chuỗi vid đầu cửa sổ GIỮ 0 (parent phán: KHÔNG tính bản đo lại — tiền lệ 258)**; volkey B 8/8 v2 trên frame-2 (max 0,162 dB; v1 chỉ 7/8 — run13 0,318 dB VƯỢT) — lần thứ 6 liên tiếp v2 max 0,159–0,163 dB; **W1' 4/4 ĐẠT (v2 max 0,0319 dB) nhưng chuỗi ≤0,0315 dB GÃY ở run4 (0,0319 > 0,0315 đúng 0,0004 dB) — chuỗi 17 → 0**; **đồng hồ KHÔNG ĐẠT theo chuẩn (ii) — 2 pass yên đầu q2+q4 chỉ 2/4 + 0/4 (chuỗi 1 → 0)**; postfix mix SẠCH (FLAT/NESTED BYTE-IDENTICAL; PREVIEW ĐA-LÁ PASS, MAX 0,0160 dB); **DECODE 107 → 113 (6 F)**; (A) ĐẠT (chuỗi 0 → 1); **BÀN GIAO (q)-259: v2 là verdict đứng (BỎ v1 SAU 260); đồng hồ theo chuẩn (ii).**

## 0. Verdict: TONE 0/56 ĐẠT TRÊN BUNDLE CUỐI kGV2iAMw (MAX 0,050639 dB; CHUỖI 14 → 15 ĐỀ XUẤT) — VID 0/28 ĐẠT (MAX 0,050953 dB) — CỬA SỔ ĐẦU VID: 4/4 SẠCH TRÊN BUNDLE CUỐI (MAX 0,016002 dB; CHUỖI 0 → 1 ĐỀ XUẤT) — VOLKEY 8/8 ĐẠT v2 TRÊN BUNDLE CUỐI (RUN 4–11, MAX 0,162 dB; v1 CŨNG 8/8, MAX 0,183 dB — LẦN THỨ 7 LIÊN TIẾP v2 MAX 0,159–0,163 dB) — W1' 4/4 ĐẠT (v2 MAX 0,0290 dB; CHUỖI ≤0,0315 dB 0 → 4 ĐỀ XUẤT) — ĐỒNG HỒ ĐẠT THEO CHUẨN (ii): 2 PASS YÊN ĐẦU a+b ĐỀU 4/4 (CHUỖI 0 → 1 ĐỀ XUẤT) — POSTFIX MIX SẠCH (FLAT/NESTED BYTE-IDENTICAL; PREVIEW ĐA-LÁ PASS, MAX 0,0137 dB) — **P2: 0 FILE TRONG S1/G1/D1 (P3-260 XÁC NHẬN) + 0 FILE TRONG CỬA W1 — KHÔNG VI PHẠM GATE** — (A) ĐẠT (P3-260 §13.1, CHUỖI 1 → 2 ĐỀ XUẤT) — REBOOT #46 GIỮA ĐỢT (17:52:58Z; 0 RUN ĐO CỦA P2 CHẾT DỞ — XEM §4) — ĐÍNH CHÍNH 253 VẪN ĐỨNG (LAG-FIT 37–38 MS)

- **TONE: 0/56 ĐẠT trên bundle cuối kGV2iAMw (max 0,050639 dB, pass c, mp3 −0,5 R; ngưỡng 0,055 dB).** Cao nhất trong chuỗi 252–260 (252: 0,0496 / 259A: 0,049627 / 259B: 0,045797) — biên chỉ còn 0,0044 dB. Trên bundle cũ DJQzwyP8 (đo trước flip, máy tải nặng): max 0,048114 dB, cũng 0/56 ĐẠT. Chuỗi 0/56: 14 → 15 (đề xuất, parent quyết).
- **VID: 0/28 ĐẠT trên bundle cuối (max 0,050953 dB, pass d, +0,0 L; giới hạn 0,12 dB).** Trên DJQ: max 0,071711 dB (pass d, −0,5 R).
- **Cửa sổ đầu vid bundle cuối: 4/4 SẠCH** (a −0,016002 / b −0,013760 / c +0,012324 / d −0,012314 dB — max 0,016002 dB; cả 4 pass yên: load1 0,24–1,62, warmup 328–360). Chuỗi: 0 → 1 (đề xuất — lần này bản đo 4/4 là trên bundle cuối, máy yên, KHÔNG phải bản đo lại sau pass tải nặng như 259; parent quyết). Trên DJQ (máy tải nặng, warmup 202–268): chỉ 1/4 SẠCH (a −0,161104 / b −0,024126 / c −0,101071 / d −0,050477) — đúng mẫu 258/259: cửa sổ đầu vid gãy khi máy tải nặng.
- **VOLKEY headline (run 4–11, kGV2iAMw): 8/8 ĐẠT v2 (max 0,162 dB); v1 cũng 8/8 (max 0,183 dB) — lần thứ 7 liên tiếp v2 max 0,159–0,163 dB** (255: 0,163 / 256: 0,162 / 257: 0,163 / 258: 0,161 / 259A: 0,159 / 259B: 0,162 / 260: 0,162). Lag-fit 37–38 ms cả 8 run (residual 0,016–0,028 dB). **v1 BỎ từ 261** (đợt này là đợt đối chiếu cuối theo bàn giao (q)-259 — v1 đo đầy đủ lần cuối, không còn outlier: max 0,183 dB, khác hẳn 259 run13 0,318 dB).
- **Run volkey 3 LOẠI KHỎI headline:** bundleName/bundleMd5 TRỐNG (flip 19:11:32Z, run bắt đầu 19:11:38Z — đúng lúc P1 xóa bundle cũ 19:11:43Z; không xác minh được bundle đã đo — xem §3.2). Run 1–2 trên DJQ (v2 0,163/0,161) là set đối chiếu bundle cũ.
- **W1' [0,4, 0,8): 4/4 ĐẠT (v1 max 0,0286 dB; v2 max 0,0290 dB).** Chuỗi ≤0,0315 dB: 0 → 4 (đề xuất — cả 4 run đều ≤0,0290, cách ngưỡng 0,0025 dB). Run4 có dị thường W1-head [0,2, 0,4): v2 −0,5225 dB (xem §3.3) — W1' không bị ảnh hưởng.
- **ĐỒNG HỒ: ĐẠT theo chuẩn (ii).** Cả 11 pass đều yên (load1 0,24–1,62 + warmup 328–361). 2 pass yên đầu theo thứ tự thời gian: **a (4/4) + b (4/4)** → ĐẠT (chuỗi 0 → 1 đề xuất). Đọc theo q-only cũng ĐẠT (q1+q2 đều 4/4). **39/44 case ≥0,90×** (259: 21/44).
- **POSTFIX MIX: SẠCH.** flat/nested byte-identical cả wav (9247185e) lẫn mp4 (6318429b); ducking M0 identical 0,0000 dB, M1 duck −1,2185/−1,2381 dB; 1-clip RMS −21,06…−21,10 dBFS ổn định tới 5,5 s, câm từ 5,75 s; preview đa-lá PASS (max |Δ| aligned 0,0137 dB).
- **(A): 0 mẫu RMS=0 ở mọi pass (P3-260 §13.1) → ĐẠT; chuỗi 1 → 2 (đề xuất).** P2 KHÔNG chạy tải CPU nặng trong slot (A) — chỉ restore kit (cp + python, tải nhẹ) 17:40:28Z; render đầu chạy 18:40:37Z, sau khi D1 đóng.
- **P2: 0 VI PHẠM GATE.** 0 file trong S1/G1/D1 (P3-260 §13: "P2, T7, T01, P4 không có file trong S1/D1"); 0 file trong 3 cửa W1 (T4-260: W1-1 P1 3 + P3 1 → F-260-T4-1; W1-2 SẠCH; W1-3 T8 1 → F-260-T4-2). **DECODE đề xuất 113 → 120 (7 F — P3-260); P2: 0 F.**
- **Code đợt này: P2 KHÔNG đổi code sản phẩm; P1 đổi code (sửa gốc bước lùi −3: dung sai 2 → 4 frame).** `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 254–259; GAIN_SMOOTHING_TC = 0,005 GIỮ. tsc exit 0; unit test `media.fpsProbe94P2.test.ts` PASS 12 FAIL 0 (chạy bằng esbuild bundle theo header file — KHÔNG phải vitest, xem §6).
- **Gate P2: 0 vi phạm; W1: 0 vi phạm.** **Reboot #46 (17:52:58Z)** — 0 run đo của P2 chết dở (xem §4).

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **Tone giữ vững lần thứ 15 liên tiếp (0/56 ĐẠT trên bundle cuối) — nhưng biên mỏng nhất trong chuỗi 252–260: max 0,050639 dB, chỉ còn cách ngưỡng 0,055 dB đúng 0,0044 dB.** Pass c (mp3 −0,5 R) là pass tệ nhất; cả 4 pass đều có top-Δ ở pan −0,5 (như mọi đợt). Đây là điểm cần theo dõi ở 261: nếu xu hướng tăng tiếp tục, tone có thể chạm ngưỡng.
2. **Volkey v2 ổn định tuyệt đối lần thứ 7 liên tiếp (max 0,159–0,163 dB qua 255–260, trên 4 bundle và 3 boot)** — và đợt này v1 cũng sạch 8/8 (max 0,183 dB, không còn outlier 0,318 dB như 254/259). **Đề xuất bỏ v1 từ 261** (đúng bàn giao (q)-259: v1 đo đối chiếu lần cuối ở 260).
3. **Đồng hồ HỒI PHỤC sau 1 đợt KHÔNG ĐẠT:** cả 11 pass đều yên (lần đầu tiên kể từ chuẩn (ii) — 259 chỉ có 5/11 pass yên) và 2 pass yên đầu a+b đều 4/4 → ĐẠT. 39/44 case ≥0,90× (259: 21/44) — tốt nhất kể từ khi đo đồng hồ theo chuẩn (ii). Máy yên là yếu tố quyết định: 4 pass yên đầu (a/b/q1/q2) đều 4/4, trong khi 2 pass c/d (vẫn yên nhưng ct thấp hơn) chỉ 2/4 + 1/4 — đồng hồ vẫn nhạy với dao động nhỏ ngay cả khi yên.
4. **Cửa sổ đầu vid là bằng chứng tải-máy rõ nhất từ trước, lần thứ 3 liên tiếp:** cùng script, chỉ khác tải máy — DJQ (load1 1,91–8,36; warmup 202–268) chỉ 1/4 sạch (a −0,161104 dB); kGV lúc máy yên (load1 0,24–1,62; warmup 328–360) 4/4 sạch, max 0,016002 dB. **Kết luận đứng từ 258/259 được củng cố lần nữa: cửa sổ đầu vid nhạy với warmup ngắn khi máy tải nặng — không phải lỗi code.**
5. **W1' 4/4 ĐẠT, chuỗi ≤0,0315 dB xây lại 0 → 4** (v2 max 0,0290 dB). Kênh R W1' vẫn trôi âm dần qua các run (−0,0268 → −0,0290) nhưng CHẬM HƠN 259 (−0,0213 → −0,0319) và chưa chạm ngưỡng. Run4 có dị thường W1-head −0,52 dB (xem §3.3) — cần theo dõi ở 261.
6. **P1-260 sửa gốc bước lùi −3 frame CÓ HIỆU LỰC chẩn đoán (P1 §2.1): diag ghi nhãn cho thấy rVFC chạy trước currentTime đúng +3/+4 frame ở cuối lượt phát + tick/ct lùi 1 frame sau pause → sửa dung sai 2 → 4 frame.** MAE A/B/C vẫn chưa đạt (A 18,31 / B 20,25 / C 16,00 — H1 VẪN MỞ). Bundle cuối kGV2iAMw (flip 19:11:32Z) — P2 đã đo lại TOÀN BỘ headline trên bundle cuối (pan a–d + volkey run 9–11 bổ sung + kfvol + q1–q7).
7. **Postfix mix sạch toàn diện lần thứ 6 liên tiếp:** flat/nested byte-identical; preview đa-lá PASS 0,0137 dB (tốt hơn 259: 0,0160 dB); ducking −1,22 dB ổn định.
8. **Reboot #46 (17:52:58Z) giữa đợt:** boot #226 chết sau 7.236 s; /tmp bị wipe toàn phần lần 2; P3 driver attempt 1 bị giết giữa D1 — đã chạy lại attempt 2, GO 18:24:48Z. P2: 0 run đo chết dở (xem §4).

## 2. Bối cảnh + baseline (đối chiếu aggregate parent-259 §14.2 + LIMITS P2-259)

- **P2 KHÔNG đổi code sản phẩm đợt này.** `audioEngine.ts` md5 `4cc961dd` — KHỚP 254/255/256/257/258/259; GAIN_SMOOTHING_TC = 0,005. P2 không build lại dist.
- **P1-260 (LIMITS đã nộp 19:15:09Z, 21.520 B):** sửa gốc bước lùi −3 (dung sai 2 → 4 frame, bằng chứng diag ghi nhãn: rVFC +3/+4 frame ở cuối lượt phát, tick/ct lùi 1 frame sau pause); A/B/C MAE stab10 A 18,31 / B 20,25 / C 16,00 — H1 VẪN MỞ; FPS sạch 1,00× trên 2/5 run sạch; 23/23 slot valid mọi run (5 run), chỉ 1 slot cần attempt 2 (A rep1); /tmp wipe là TOÀN BỘ /tmp lúc reboot (mâu thuẫn 259 đã khép). **Bundle cuối: `index-kGV2iAMw.js`, 1.812.403 B, md5 `ca7c2bf17554fec6459c0e052eff88ab`; flip 19:11:32Z; bundle cũ DJQzwyP8 đã xóa khỏi dist/assets lúc 19:11:43Z sau gate CLEAR; `index.html` trỏ kGV2iAMw; MODE frame.** P1: tsc exit 0; tests 150 OK lines (stabilizePreview).
- **Dist đổi 1 lần trong đợt đo của P2 (P1 flip 19:11:32Z):** lúc mở đợt → 19:11:32Z: `index-DJQzwyP8.js` md5 `2fbf1676` (bundle cuối 259; P3-260 build lại 17:41:37Z để smoke kịp mốc S1 — cùng md5); 19:11:32Z → cuối đợt: `index-kGV2iAMw.js` md5 `ca7c2bf1`. **P2 đo lại TOÀN BỘ headline trên bundle cuối** (pan a–d 19:23:25–19:26:27Z, volkey run 9–11 bổ sung 19:31:54–19:37:26Z, kfvol 19:37:50–19:39:58Z, q1–q7 19:26:34–19:31:46Z) — xem §3. Pan DJQ (19:03:37–19:07:16Z) + volkey run 1–2 (19:07:48/19:09:48Z) giữ làm set đối chiếu bundle cũ; volkey run3 LOẠI (bundle trống — xem §3.2).
- Media khớp 259 (md5): `volkey260-gains.json` byte-identical 259 (`7c4289a8`); `tone-stereo-8s.wav` + `vid-audio-8s.mp4` + `tone-stereo-8s.mp3` + toàn bộ 8 file media byte-identical 259. Render đối chiếu 18:40:37–18:41:25Z: cả 6 mp4 + 6 wav **byte-identical 253–259** (pm1 `0c5bc256`, pm0.5 `5f97ac06`, p0 `34f3d604`, p0.5 `a6c9a27c`, p1 `737405b3`, vid-p−0,5 `43665a55`; wav pm1 `921be1f1`, pm0.5 `02f78807`, p0 `450a043c`, p0.5 `42f8927e`, p1 `c9943822`, vid-p−0,5 `d646d1db5`). `rvk260.wav` `e332aa90`; `kfvol237.wav` `ded03b96`. Cả 8 mp4 `start_time = 0,0`.
- **Boot:** mở đợt trên #226 (btime 1796745142 = 15:52:22Z, boot_id `86e54f40-e21d-45a5-a8e8-a037757c5afb` — brief). **REBOOT #46 lúc ~17:52:58Z** (xem §4): boot mới #227, btime 1796752378, boot_id `a4ea1cdc-f647-47fb-9516-efc94bb9c6fc`. **Mọi lần đo headline của P2 (pan đo lại, volkey run 4–11, kfvol, q1–q7, postfix, tsc, test) đều chạy trên #227**; kit setup + fix-up + kit verification chạy trên #226 trước reboot (kit trên đĩa persistent, nguyên vẹn — xem §4).
- **Cửa DECODE đợt 260 (P3-260 §13):** S1 **[17:45:27Z, 17:48:49Z]** (smoke att1 exit=0; +9m36s sau mở đợt, TRƯỚC mốc 10 phút 24 s — sớm hơn 259: +9m54s); G1 **[17:48:49Z, 17:49:13Z]** 24 s (dài hơn 259: 4 s); D1 **[17:49:13Z, 18:24:48Z]** (35m35s — dài hơn 259 do reboot giữa D1 + chờ load rảnh giữa các pass). Driver attempt 1 bị giết bởi reboot #46 giữa D1; attempt 2 restart 17:54:58Z, 5/5 OK att1; marker GO 18:24:48Z. **P2: 0 file trong S1/G1/D1** (P3-260 §13: "P2, T7, T01, P4 không có file trong S1/D1"). Quét DECODE của P3: S1 15 file (P3 §13.2). **P2 KHÔNG chạy preview trong cửa S1/D1** (lần chạy preview đầu tiên: pan-a DJQ 19:03:37Z — sau khi marker xuống 18:24:48Z). Render server-side (ffmpeg) 18:40:37–18:41:25Z chạy SAU khi D1 đóng.
- **Cửa W1 của T4-260 (3 cửa):** W1-1 18:25:34–18:29:07Z (P1 3 file + P3 1 file → **F-260-T4-1 mới**); W1-2 18:29:34–18:32:00Z (**SẠCH**, 0 file); W1-3 18:32:22–18:35:50Z (T8 1 file → **F-260-T4-2 mới**). Chuỗi 0-vi-phạm GIỮ 0 (đề xuất). **P2: 0 file ghi trong cửa W1** (kit setup 17:40:28Z + fix-up 17:44:02Z đều trước mọi cửa W1; render đầu 18:40:37Z sau khi W1-3 đóng 18:35:50Z). P2 kiểm gate trước MỌI lần chạy nặng trong đợt (gate260.sh nối `&&` cùng exec); mọi lần kiểm đều SẠCH.

## 3. Đo lường

### 3.1 Tone — pan a–d (bundle cuối kGV2iAMw + set đối chiếu DJQzwyP8)

**Bundle cuối kGV2iAMw (`ca7c2bf1`), 19:23:25–19:26:27Z — UI 5/5 cả 4 pass.** load1: a 0,24 / b 0,94 / c 1,26 / d 1,62 (máy yên). Warmup: a 359 / b 360 / c 333 / d 328 frame (đều ≥300 — cả 4 pass yên). Phân tích lưu `analyze260-results.txt` / `max260-results.txt` / `warmup260-results.txt` (dữ kiện gốc `pan260a/b/c/d-results.json`).

- **TONE max 0,050639 dB (pass c, stereo-mp3-steps, pan −0,5 R) — 0/56 ĐẠT** (ngưỡng 0,055 dB). Per-pass tone max: a 0,045370 / b 0,044038 / c 0,050639 / d 0,047395. Top 4 toàn pan −0,5 (như 248–259); riêng pass d top là stereo-wav-steps pan −0,5 R (0,047395 dB). Biên chỉ còn 0,0044 dB — mỏng nhất trong chuỗi 252–260.
- **VID max 0,050953 dB (pass d, vid-mp4-steps-long, pan +0,0 L) — 0/28 ĐẠT** (giới hạn 0,12 dB). Per-pass vid max: a 0,027619 / b 0,029443 / c 0,041703 / d 0,050953.
- **Cửa sổ đầu vid kGV: a −0,016002 / b −0,013760 / c +0,012324 / d −0,012314 dB → 4/4 SẠCH** (max 0,016002 dB — nhỏ hơn ngưỡng chuỗi 0,05 dB hơn 3 lần).
- Dropout thực **[0,0,0,0]** (thô [0,0,0,0]).

**Set đối chiếu DJQzwyP8 (`2fbf1676`), 19:03:37–19:07:16Z — UI 5/5 cả 4 pass.** load1: a 1,91 / b 5,59 / c 8,36 / d 7,66. Warmup: a 233 / b 258 / c 268 / d 202 frame (đều <300 → không pass nào yên). Phân tích lưu `/tmp/djq-a.txt` / `/tmp/djq-m.txt` / `/tmp/djq-w.txt` (tính lại trong /tmp từ dữ kiện gốc `pan260a/b/c/d-results-DJQ.json` — bản phân tích DJQ không ghi vào kit vì kit giữ bản kGV; số đã đối chiếu khớp từng số với log chạy 19:07:23Z).

- **TONE max 0,048114 dB (pass b, stereo-mp3-steps, pan −0,5 R) — 0/56 ĐẠT.** Per-pass tone max: a 0,047135 / b 0,048114 / c 0,046427 / d 0,047069.
- **VID max 0,071711 dB (pass d, vid-mp4-steps-long, pan −0,5 R) — 0/28 ĐẠT.** Per-pass vid max: a 0,054276 / b 0,044476 / c 0,050340 / d 0,071711.
- **Cửa sổ đầu vid DJQ: a −0,161104 / b −0,024126 / c −0,101071 / d −0,050477 dB → 1/4 SẠCH** (chỉ b trong ngưỡng chuỗi 0,05 dB; d −0,050477 vượt đúng 0,000477 dB).
- Dropout thực **[0,0,0,0]** (thô [0,0,1,1] — pass c, d raw 1 trước first sound).

**Đề xuất về chuỗi cửa sổ đầu vid (parent quyết):** P2 đề xuất **tính bản kGV (4/4 SẠCH) — chuỗi 0 → 1** — vì (1) kGV là bundle cuối, bundle giao; (2) cả 4 pass đều yên (load1 ≤3,0 + warmup ≥300) — khác 259, bản đo lại khi đó cũng yên nhưng parent vẫn phán KHÔNG tính (tiền lệ 258: bản đo lại sau pass tải nặng không tính); P2 ghi rõ cả 2 số để parent phán: nếu parent tính DJQ (1/4) thì chuỗi GIỮ 0; nếu tính kGV (4/4) thì chuỗi 0 → 1. Lưu ý khác 259: ở 259, arm A là pass ĐẦU TIÊN trên bundle cũ rồi mới đo lại trên bundle cuối; ở 260, DJQ cũng là pass đầu tiên trên bundle cũ rồi đo lại trên bundle cuối — cùng cấu trúc, chỉ khác là ở 260 bundle cuối là bundle MỚI (P1 sửa code) chứ không phải cùng bundle như 259. Parent quyết.

### 3.2 Volkey — run 1–11 (headline run 4–11 trên kGV2iAMw; run 3 loại)

**Run 1–2 — DJQzwyP8 (set đối chiếu bundle cũ), 19:07:48/19:09:48Z.** Wall 90,03 s, ctMax 7,98; warmup 226/180 (run1 warmup-throwaway 226 frame — máy tải); frames 4120/5094; firstSound 96,2/28,7 ms. Phân tích lưu `volkey260-analyze-run1..2.txt`.

- v1 max: 0,162 / 0,114 dB → 2/2 ĐẠT v1.
- v2 max: 0,163 / 0,161 dB → 2/2 ĐẠT v2.
- Lag-fit: 37 / 38 ms; residual 0,030 / 0,017 dB.

**Run 3 — LOẠI KHỎI HEADLINE (bundle không xác minh được), bắt đầu 19:11:38.431Z.** P1 flip 19:11:32Z; bundle cũ DJQ bị xóa khỏi dist/assets lúc 19:11:43Z — run3 bắt đầu đúng giữa lúc P1 đang copy bundle mới (6 s sau flip, 5 s trước khi xóa xong). JSON kết quả ghi `bundleName`/`bundleMd5` TRỐNG (script không đọc được bundle lúc khởi động — dist đang dở dang). v1 max 0,204 / v2 max 0,162 dB; lag-fit 37 ms / 0,018 dB — số nhất quán với cả 2 bundle (không phân biệt được). **P2 LOẠI run3 khỏi mọi set headline** (không đoán bundle theo giờ — tiền lệ 259 §3.2: xác nhận bundle từ JSON, không đoán theo giờ). Run3 giữ làm dữ kiện context.

**Run 4–11 — HEADLINE, kGV2iAMw (`ca7c2bf1`), 19:13:30–19:37:26Z.** Wall 90,00–90,06 s, ctMax 7,98; warmup 361/360/285/357/361/359/361/357 frame (run 4–11; run6 warmup 285 <300 — tải lúc P1 flip + T4/T8 chạy); frames 5402/5369/4448/5370/5402/5398/5402/5400; firstSound 27,3/12,3/173,4/58,0/33,9/26,0/29,0/41,3 ms (run6 firstSound 173,4 ms + frames 4448 — tải lúc P1 flip + T4/T8 chạy). Phân tích lưu `volkey260-analyze-run4..11.txt`.

- v1 max từng run: 0,138 / 0,114 / 0,180 / 0,159 / 0,146 / 0,182 / 0,123 / 0,183 dB → **8/8 ĐẠT v1, max 0,183 dB** (không còn outlier >0,25 dB — khác 259 run13 0,318 dB; không cần phân tích dense).
- v2 max từng run: 0,159 / 0,162 / 0,158 / 0,162 / 0,159 / 0,160 / 0,161 / 0,161 dB → **8/8 ĐẠT v2, max 0,162 dB.** Lần thứ 7 liên tiếp v2 max 0,159–0,163 dB (255: 0,163 / 256: 0,162 / 257: 0,163 / 258: 0,161 / 259A: 0,159 / 259B: 0,162 / 260: 0,162).
- Lag-fit từng run: **38 / 37 / 38 / 37 / 37 / 37 / 38 / 37 ms**; residual 0,016 / 0,019 / 0,028 / 0,019 / 0,017 / 0,021 / 0,020 / 0,016 dB.
- Toàn 11 run (cả 2 bundle + run3): v2 max 0,163 dB (run1, DJQ); không run nào v2 >0,163 dB.

**Đối chiếu v1 vs v2 + đề xuất (nợ (d) §14.2-259):** v2 đã là phương pháp đứng từ 257 theo quyết parent-257; đợt 260 là đợt đối chiếu cuối theo bàn giao (q)-259 (v1 đo đầy đủ lần cuối). Bằng chứng 3 đợt đối chiếu (258–260): v2 max ổn định 0,159–0,163 dB qua 27 run / 4 bundle / 3 boot; v1 vọt outlier 0,318 dB trên run có lag-fit sạch (run13-259; run outlier 254 cũng 0,318 dB) nhưng đợt 260 v1 sạch 8/8 (max 0,183 dB) — v1 không phải lúc nào cũng sai, chỉ là không ổn định bằng v2. **P2 đề xuất: v2 GIỮ làm phương pháp đứng duy nhất; v1 BỎ từ 261** (không cần đo v1 nữa; lag-fit giữ làm cross-check). Parent quyết.

**Đính chính 253 VẪN ĐỨNG:** trễ thật ~37–38 ms, xa 61–66 ms và hoàn toàn không phải 108 ms (108 ms là do độ dốc sai 3,70 dB/s; độ dốc thật ~6,9 dB/s; fit per-sample P2-254 cho 253 là 61–66 ms cả 8 run; sau fix τ 30→5 ms: 254: 36–39 / 255: 37–40 / 256: 37–41 / 257: 37–42 / 258: 37–46 / 259A: 38–41 / 259B: 37–38 / **260: 37–38 ms**).

### 3.3 Kfvol 1–4 + đồng hồ a–d + q1–q7 (kGV2iAMw, 19:26:34–19:39:58Z)

Kfvol warmup 369/360/375/366 frame (run1–4); started 19:37:51.852Z / 19:38:24.867Z / 19:38:56.932Z / 19:39:28.461Z.

- **Max |Δ| trên 5 cửa sổ × 2 kênh: run1 0,0472 / run2 0,0232 / run3 0,0355 / run4 0,1639 dB** (run4 driven bởi W1-head — xem dưới).
- W1 cũ [0,2, 0,8): run1 −0,0184/−0,0472; run2 +0,0197/−0,0114; run3 −0,0065/−0,0355; run4 −0,1340/−0,1639 → **3/4 ĐẠT** (run4 VƯỢT ngưỡng 0,049). GIỮ W1' làm chuẩn duy nhất (như 253–259); không cần F mới (parent quyết).
- **W1' [0,4, 0,8): 4/4 ĐẠT** (ngưỡng 0,049 dB theo quyết (k)-250): v1 max 0,0286 dB (run4 R −0,0286); v2 max **0,0290 dB** (run4 R −0,0290). v2 từng run: 0,0268 / 0,0274 / 0,0238 / 0,0290.
- **Chuỗi ≤0,0315 dB: 0 → 4 (đề xuất — cả 4 run đều ≤0,0290 dB, cách ngưỡng 0,0025 dB).** Kênh R W1' vẫn trôi đơn điệu âm dần qua các run (run1 −0,0268 → run4 −0,0290) nhưng CHẬM HƠN 259 (−0,0213 → −0,0319, gãy ở run4). Nợ 261: theo dõi R có tiếp tục trôi qua ngưỡng không.
- **Dị thường run4 W1-head [0,2, 0,4): v2 −0,5225/−0,5212 dB** (preview thấp hơn render ~0,52 dB trong 0,2 s đầu cửa sổ; v1 −0,4701/−0,4675 dB). W2–W5 của run4 đều sạch (max 0,0238 dB) và W1' [0,4, 0,8) sạch (0,0290 dB) — đây là gain-ramp/settle lúc bắt đầu phát (first sound muộn), không phải lỗi gain hằng. Mẫu tương tự từng thấy ở run1-260 (W1-head v2 −0,0770 dB) và run3-260 (−0,1245 dB) — run4 chỉ là mạnh hơn. P2 ghi nhận để 261 theo dõi: nếu W1-head tiếp tục tăng, cần xem lại settle sau first sound.
- **Đồng hồ (kGV, tất cả 11 pass đều yên — load1 0,24–1,62 + warmup 328–361):** a 4/4 (load1 0,24, warmup 359); b 4/4 (0,94, 360); c 2/4 (1,26, 333 — mp3 0,87× + vid 0,86×); d 1/4 (1,62, 328 — chỉ mp3 0,97× ĐẠT); **q1 4/4** (1,57, 349); **q2 4/4** (1,07, 360); **q3 4/4** (0,78, 361); **q4 4/4** (0,53, 361); **q5 4/4** (0,50, 360); **q6 4/4** (0,66, 360); **q7 4/4** (1,11, 358). Hai pass yên đầu theo thứ tự thời gian là **a (4/4) + b (4/4)** → **đồng hồ ĐẠT theo chuẩn (ii)** (chuỗi 0 → 1, đề xuất, parent quyết). Đọc theo q-only cũng ĐẠT (q1+q2 đều 4/4).
- Tổng case ≥0,90×: a 4 + b 4 + c 2 + d 1 + q1 4 + q2 4 + q3 4 + q4 4 + q5 4 + q6 4 + q7 4 = **39/44** (259: 21/44). Phân tích lưu `clock260-results.txt`.

### 3.4 Render đối chiếu + postfix

**Render đối chiếu (sau khi D1 đóng, 18:40:37–18:41:25Z, gate sạch):** cả 6 mp4 + 6 wav byte-identical 253–259 (xem §2). Cửa sổ render rvk: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12. Tất cả 8 mp4 `start_time = 0,0`.

**Postfix (kit `round260-p2-postfix/`, 19:40:15–19:41:07Z, gate sạch trước mỗi lần chạy):**
- **Mix flat240/nested240 ×2: SẠCH.** flat vs nested byte-identical (wav `9247185e`, mp4 `6318429b`; bản ngắn wav `63f9fad3`, mp4 `999499c0`). PSNR inf (identical). W1/W2/W3 aligned Δ 0,0000 dB. Dị thường start_time: flat240/nested240 start_time 0,978/0,978 — giống hệt nhau (không phải dị thường lệch).
- **Ducking: M0 identical (0,0000 dB); M1 duck −1,2185/−1,2381 dB** (nhạc nén khi thoại) — khớp postfix-241→259.
- **Audiomix 6-spec:** r260-pm1 RMS L −27,11 / mono −30,13; pm0.5 L −35,48 R −27,78 LR +7,70; p0 L −27,11 R −27,13 LR −0,02; p0.5 L −35,48 R −27,78 LR +7,70; p1 R −27,12 / mono −33,14; vid-p−0,5 L −33,84 R −41,56 LR −7,72 — khớp mẫu 251 (chênh ≤0,01 dB do làm tròn).
- **1-clip:** status 0, dur 8; grid RMS −21,06…−21,10 dBFS ổn định tới 5,5 s, [5,50, 5,75) −31,7 dB (đuôi), câm từ 5,75 s.
- **Preview đa-lá (nested audio, 2 lá a-tone + a-880): PASS 1/1** — max |Δ| aligned 0,0137 dB (legacy misaligned max 2,9163 dB); warmup 327 frame.

## 4. Reboot #46 giữa đợt 260 (bổ sung theo nhiệm vụ parent — xác minh trực tiếp trên đĩa)

**Loại reboot: reboot THẬT (boot mới, journal reset, /tmp wipe toàn phần, process chết).** Không phải di chuyển phiên, không phải treo tạm thời.

- **Boot cũ #226 CHẾT ~17:52:58Z; boot mới #227, btime 1796752378 = 17:52:58Z, boot_id `a4ea1cdc-f647-47fb-9516-efc94bb9c6fc`; /proc/1 start 17:53:14Z (1796752394).** P2 xác minh trực tiếp trên đĩa lúc 18:42:30Z (`cat /proc/sys/kernel/random/boot_id`, `stat /proc/1`, `uptime -s`, `journalctl --list-boots`, `date -d @1796752378`). **#226 sống 7.236 s** (btime 1796745142 = 15:52:22Z → 1796752378).
- **Journal: chỉ còn 1 entry #227 (reset).** /tmp: **0 file trước reboot** (wipe toàn phần — /tmp/v2check260 của P2 (kit verification trên dữ kiện 259) cũng mất; kết quả verification đã ghi trong ghi chú P2, có thể chạy lại từ `ref259/` nếu cần).
- **dpkg.log:** T5-260 xác minh reset về 94 B lúc 18:39:14Z; P2 kiểm 18:42:30Z thấy 112.641 B (đã tăng lại sau reset do apt replay sau boot — mốc 94 B của T5 không xác minh trực tiếp được bởi P2).
- **T5-260 đã xác minh độc lập 5/5** (nộp 18:39:14Z): btime/boot_id mới, journal reset, dpkg.log reset 94 B, triple (m) #227 eids 14288–14290, /tmp wipe lại. **(m) #227 RAW = 1** (legs 46,891/46,975/47,049 ms — cho T2-261).
- **Run đo nào chết dở / chạy lại (P2): KHÔNG CÓ.** P2 chưa chạy run đo preview nào trước reboot: kit setup (17:40:28Z) + fix-up (17:44:02Z) + kit verification (17:44–17:52Z) đều chạy trên #226 nhưng trên đĩa persistent (workspace) — không chết theo reboot. Render đầu 18:40:37Z + mọi run headline (pan DJQ 19:03:37Z, volkey run 1–11, kfvol, q1–q7, postfix, tsc, test) đều chạy trên #227, sau reboot. **KHÔNG chạy lại run đã hoàn tất** (tiền lệ 258 — không tính lại run đã xong).
- **Kit re-baseline sau reboot (bằng `comm` trên file checksum):** script 0 thiếu (0 diff cả 2 kit `round260-p2/` + `round260-p2-postfix/`), ref259 40 file nguyên vẹn, **0 tham chiếu boot cũ** (86e54f40/1796745142) trong kit. Kit setup chạy 17:40:28Z trên #226 (trước S1 17:45:27Z, gate sạch); fix-up 17:44:02Z cũng trước S1, gate sạch.
- **Các luồng khác bị ảnh hưởng (ghi từ LIMITS đã nộp):** P3 driver attempt 1 bị giết giữa D1 (restart 17:54:58Z, attempt 2 5/5 OK att1, GO 18:24:48Z); T4 poller i3 + monitor chết theo #46 (3 attempt yên chạy lại 18:25–18:35Z trên #227, không attempt nào chết dở — không chạy lại attempt đã hoàn tất, tiền lệ 258); P1 diag chạy sau #46 trên #227 (18:36:51–18:37:53Z).
- **Ảnh hưởng tới số đo P2: KHÔNG.** Mọi số headline đều đo trên #227, bundle cuối kGV2iAMw, máy yên (load1 0,24–1,62). Reboot chỉ làm trễ lịch đo (~45 phút so với kế hoạch ban đầu) + mất /tmp verification (đã ghi lại kết quả).

## 5. Đối chiếu các luồng khác (đã nộp 260)

- **P1-260 (LIMITS 19:15:09Z, 21.520 B):** sửa gốc bước lùi −3 (dung sai 2 → 4 frame, diag ghi nhãn); MAE A 18,31 / B 20,25 / C 16,00 — H1 VẪN MỞ; bundle cuối kGV2iAMw md5 `ca7c2bf1`, flip 19:11:32Z; `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (254–259). **P2 đã đo lại toàn bộ headline trên bundle cuối** — pan a–d + volkey run 9–11 bổ sung + kfvol + q1–q7 đều trên kGV2iAMw. Không mâu thuẫn.
- **P3-260 (LIMITS đã nộp):** DECODE đề xuất **113 → 120 (7 F)**; (A) ĐẠT (0 mẫu RMS=0 ở mọi pass, chuỗi 1 → 2 đề xuất); sampler BẬT chuỗi GIỮ 0; **P2: 0 file trong S1/D1** (xác nhận trực tiếp — xem §7); S1 [17:45:27Z, 17:48:49Z] (P2 ghi nhận: brief bổ sung của parent nói S1 17:45:45Z — đó là giờ parent kiểm marker, còn cửa S1 thực tế bắt đầu 17:45:27Z theo P3 LIMITS + P1 LIMITS; kit setup 17:40:28Z + fix-up 17:44:02Z đều trước 17:45:27Z nên vẫn 0 file trong S1).
- **T4-260 (LIMITS đã nộp):** yên #125: 1 lượt hợp lệ (attempt3); **P3' 77 → 78 (đề xuất)**; W1 3 cửa — 2 có sự kiện (F-260-T4-1: P1 3 + P3 1; F-260-T4-2: T8 1); chuỗi 0-vi-phạm GIỮ 0 (đề xuất); **P2: 0 file trong cửa W1**. Không mâu thuẫn.
- **T5-260 (LIMITS đã nộp 18:39:14Z):** (m) #227 RAW = 1 (legs 46,891/46,975/47,049 ms); xác minh #46 độc lập 5/5 — khớp xác minh của P2 (§4).
- **T7-260 / T1-260 / T2-260 / T01-260 / T56-260:** đã nộp LIMITS (đều có `.done`). P2 không đối chiếu CA (T7) / (m) (T2) — parent/T10 phán ở §14.2-260.
- **P4-260: CHƯA đối chiếu.** P4 cross-check tone SAU khi P2 nộp (theo brief) — P4 LIMITS chưa nộp lúc P2 chốt LIMITS này (19:43Z). P2 ghi rõ: **nếu P4 chốt trước khi parent đóng đợt, parent đối chiếu trực tiếp với §3.1** (tone max kGV 0,050639 dB, pass c mp3 −0,5 R; DJQ 0,048114 dB, pass b mp3 −0,5 R).

## 6. Kiểm chứng

- **Kit verification trên dữ kiện 259 pristine** (trước reboot, trong /tmp/v2check260 — đã mất theo wipe, kết quả ghi trong ghi chú P2): analyze/max/warmup/clock(q1–q7)/volkey(run5, run13)/dense(run13)/kfvol đều **KHỚP TỪNG SỐ** với số đã công bố của 259 (chỉ khác nhãn số đợt/tên file). Kit 260 = copy từ kit 259, rename 259→260 (181 file, 26 script, xóa 121 file kết quả cũ, tạo `ref259/` 32 file + `ref259pf/` 5 file dữ kiện 259 pristine).
- **Lỗi rename đã phát hiện + sửa** (fix-up 17:44:02Z, gate sạch, 45 chỗ, 0 leftover, float `0.002585` nguyên vẹn): regex digit-safe đầu tiên bỏ sót các `259.` (dấu `.` sau) nên `GATE_MARKERS_260` (định nghĩa) vs `GATE_MARKERS_259` (chỗ dùng) gây ReferenceError ở 5 script, cộng `rvk259.wav/.mp4/.spec.json`, `rms259.py`, `watch-flag259.sh`; đã sửa bằng pattern `(?<![0-9.])259\.(?![0-9])` + meta spec JSON.
- **tsc: exit 0** (19:41:37Z, trên #227, repo-1).
- **Unit test `media.fpsProbe94P2.test.ts`: PASS 12 FAIL 0** (chạy bằng esbuild bundle theo header file — KHÔNG phải vitest; vitest báo "No test suite found" là cách chạy sai — ghi rõ để 261 không nhầm).
- **Gate kiểm tra trước MỌI lần ghi/chạy nặng trong đợt** (gate260.sh nối `&&` cùng exec; mọi lần kiểm đều SẠCH — lần kiểm cuối 19:43:10Z trước khi viết LIMITS này). Khung giờ kiểm gate: kit setup 17:40:28Z, fix-up 17:44:02Z (cả hai trước S1), render 18:40:37Z (sau GO + sau W1-3 đóng 18:35:50Z), pan DJQ 19:03:37Z, pan kGV 19:23:25Z, volkey run 4–11, kfvol, q1–q7, postfix 19:40:15Z, tsc/test 19:41:37Z, LIMITS 19:43:10Z.
- **Mã đo:** script P2 trong kit (`analyze260.py`, `max260.py`, `warmup260.py`, `clock260.py`, `volkey260.py`, `kfvol260.py`, `render260.py`, `render260pf.py`, `measure260pf.py`, `preview260pf.py` + hậu tố `pf` cho postfix) — 26 script, 0 lỗi sau fix-up; mọi số trong LIMITS này đều đọc từ JSON kết quả / log chạy, không ước tính.

## 7. Vi phạm gate / tự báo (P2)

- **S1 [17:45:27Z, 17:48:49Z]: P2 0 file.** Ghi đè/ghi sau quét: không. **G1 [17:48:49Z, 17:49:13Z]: P2 0 file. D1 [17:49:13Z, 18:24:48Z]: P2 0 file.** (P3-260 §13 xác nhận: "P2, T7, T01, P4 không có file trong S1/D1".)
- **Cửa W1 (T4-260): P2 0 file** trong W1-1 (18:25:34–18:29:07Z), W1-2 (18:29:34–18:32:00Z), W1-3 (18:32:22–18:35:50Z).
- **Tổng kết: P2 KHÔNG VI PHẠM GATE đợt 260** — khác 259 (P2 tự báo 60 file trong S1, quét P3 đếm 57 — ứng viên F-259-P2-1). Bài học 259 đã áp dụng: kiểm gate trước MỌI lần ghi; mọi lần ghi của P2 đợt này đều ngoài S1/G1/D1/W1 (kit setup + fix-up trước S1; render + đo preview sau GO).
- **Không F mới từ P2.** F-260-T4-1 (P1 3 + P3 1, W1-1) và F-260-T4-2 (T8 1, W1-3) là của T4-260 — xem T4 LIMITS.

## 8. Nợ / đề xuất cho parent (quyết ở §14.2-260)

1. **Tone biên mỏng:** max 0,050639 dB (biên 0,0044 dB) — cao nhất chuỗi 252–260. Đề xuất 261: theo dõi pass c (mp3 −0,5 R) — nếu max vượt 0,052 dB thì xem lại gain smoothing ở pan −0,5 (không phải đổi code ngay).
2. **Bỏ v1 từ 261** (đợt 260 là đợt đối chiếu cuối theo bàn giao (q)-259): v2 đứng duy nhất; lag-fit giữ làm cross-check. v1 đợt 260 sạch 8/8 (max 0,183 dB) — không còn outlier — nhưng v2 ổn định hơn qua 27 run / 4 bundle / 3 boot.
3. **Cửa sổ đầu vid — parent phán chuỗi:** kGV 4/4 SẠCH (đề xuất chuỗi 0 → 1) vs DJQ 1/4 (chuỗi GIỮ 0 nếu tính DJQ). P2 đã ghi cả 2 số (§3.1) — parent quyết theo tiền lệ 258/259.
4. **W1-head run4 −0,52 dB:** dị thường settle đầu lượt phát (tăng dần qua run1→run4: −0,0770 → −0,1245 → −0,5225 dB). Đề xuất 261: theo dõi W1-head; nếu tiếp tục tăng, xem lại settle sau first sound (không đổi W1' — W1' vẫn sạch).
5. **Kênh R W1' trôi âm dần** (−0,0268 → −0,0290 qua 4 run): chưa chạm ngưỡng 0,0315 dB nhưng cần theo dõi 261.
6. **P4-260 chưa đối chiếu** (cross-check sau khi P2 nộp) — parent đối chiếu trực tiếp với §3.1 khi P4 chốt.
7. **DECODE 113 → 120 (7 F — P3-260 đề xuất); (A) chuỗi 1 → 2 (P3-260 đề xuất); P3' 77 → 78 (T4-260 đề xuất).** Parent phán ở §14.2-260.
8. **H1 VẪN MỞ** (P1-260: MAE A 18,31 / B 20,25 / C 16,00 — không arm nào ≤15). P2 không đề xuất hướng sửa H1 (thuộc P1).

## 9. Kit / bằng chứng

- **Kit P2:** `~/workspace/goals/capcut-clone-video-editor/hidden_files/round260-p2/` (26 script + dữ kiện gốc + kết quả phân tích + `ref259/` 32 file + `ref258/` dữ kiện 258 pristine; gate `gate260.sh`).
- **Kit postfix:** `~/workspace/goals/capcut-clone-video-editor/hidden_files/round260-p2-postfix/` (script `*260pf*` + JSON kết quả + `ref259pf/` 5 file).
- **Dữ kiện gốc đo lường (trong kit P2):** `pan260{a,b,c,d}-results.json` (kGV) + `pan260{a,b,c,d}-results-DJQ.json` (DJQ); `volkey260-results-run{1..11}.json` + `volkey260-analyze-run{1..11}.txt`; `kfvol260-xcheck-results-run{1..4}.json` + `kfvol260-analyze-run{1..4}.txt`; `clock260-results.txt`; `render260-results.json`; `volkey260-gains.json` (byte-identical 259, md5 `7c4289a8`).
- **Dữ kiện gốc postfix (trong kit postfix):** `measure260pf-ab-results.json`, `render260pf-duck-results.json`, `render260pf-1clip-results.json`, `preview260pf-results.json`.
- **Phân tích DJQ tái tạo trong /tmp:** `/tmp/djq-a.txt`, `/tmp/djq-m.txt`, `/tmp/djq-w.txt` (từ `/tmp/djq260/` — bản sao script + JSON DJQ; /tmp có thể bị wipe ở reboot sau — dữ kiện gốc DJQ JSON nằm trong kit P2, phân tích chạy lại được).
- **LIMITS này:** `~/workspace/repo-1/docs/PHASE9_ROUND260_P2_LIMITS.md` (+ `.done` 0 B sau khi chốt) — cờ 1/3. Cờ 2: `~/workspace/repo-1-push/paths-loop/phase9-round260-p2.txt` (NUL-delimited, chỉ file text).
- **Đối chiếu:** P1-260 LIMITS (`~/workspace/repo-1/docs/PHASE9_ROUND260_P1_LIMITS.md`, 21.520 B); P3-260 LIMITS; T4-260 LIMITS; T5-260 LIMITS; P2-259 LIMITS (quy trình đứng).
