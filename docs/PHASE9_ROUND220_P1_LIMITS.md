# PHASE9 — Đợt 220 — P1: Audio Mixer phía RENDER (solo tiếp + nợ đuôi 8/24 PSOLA: thí nghiệm E9a nửa tầng 2 + E9b lưới mark tầng 2 + sửa bug probe boot.num)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 30 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN.** Solo render thật **35/35 PASS** (31 hồi quy 219 khớp từng số + 4 mới) + dry-run **39/39** (11/11 của 213 + 4/4 × 7 đợt 214–220); gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 219, 0 field diff trên 243 khung × 2 đường × 12 trường + 0 diff nonotch + 0 diff stage1); **thí nghiệm E9a (CHÍNH): mất H3 KHÔNG tích lũy trong tầng 2 — tập trung ở NỬA ĐẦU khung** (đuôi dư dNN1 med −14,39 dB, 6/8 < −10, vs dNN2 med −5,58 dB, 3/8 < −10; Δ med +9,51 dB; Pearson(t, dH3 nonotch) ≈ 0 xuyên clip); **thí nghiệm E9b (CHÍNH): GIẢ THUYẾT LƯỚI MARK TẦNG 2 BỊ BÁC** — lưới tầng 2 đúng trên 6/8 khung đuôi (|dTsm| < 1,2%), lỗi lưới phổ biến ở rest (70/243 > 5%) mà không gây mất H3, mọi tương quan với dH3 ≈ 0, snap không bao giờ chạm biên ±T/4 — xem §3. **Bug probe boot.num 160 ĐÃ SỬA** (xem §3.6): `benchmarks/reverse219/audio-probe-219.mjs` nay lấy số boot qua env `VCUT_BOOT_NUM`, không có thì `null`, không hardcode nữa; đã kiểm trên #162 (bootId/btime khớp live). **KHÔNG sửa code ship khác, KHÔNG đổi split, KHÔNG kẹp depth, KHÔNG tắt notch**; nợ đuôi GIỮ sang 221 với chẩn đoán mới (xem §3.5). **GHI NHẬN CHO T10/PARENT XÁC NHẬN: (i) windows.md của T4-220 CHỈ CÓ GHI CHÚ BOOT lúc P1 đọc 11:58Z — không có cửa W1 nào mở trong lúc P1 làm việc nặng; NHƯNG T4 MỞ W1a lúc 12:00:24Z, sau khi P1 xong việc nặng (11:57:39Z) và TRƯỚC khi P1 ghi LIMITS/.done/paths (12:01:40–12:01:52Z) — 3 lần ghi nhẹ rơi trong W1a, P1 ghi rõ ở §6 để T10 phán (không tự kết luận vi phạm hay không); (ii) 1 lần hoãn đúng luật DECODE-MEASURING 11:44–11:52Z (P3-220 đo decode); (iii) (q) của P1-219 SAI (dùng số lượt cron — xem §8).**
- **Boot đo:** **#162** (`btime 1796037187` = 11:13:07Z 30/11; boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e`; kiểm lúc mở đợt 11:38Z và trước mỗi bước đo — vẫn #162 tới lần kiểm cuối 11:58Z; uptime 37 phút lúc 11:50Z). **Không reboot nào trong lúc P1 làm việc.** Mọi phép đo của P1 đều chạy trên #162.
- **NGUỒN QUYẾT:** aggregate-219 `docs/PHASE9_ROUND219_LIMITS.md` — **71.967 B, md5 `adb1513b`** (bản PARENT viết trực tiếp, kiểm lúc mở đợt 11:38Z: KHỚP — đúng bản brief dặn, không phải bản §14.2 BỊ ĐIỀN SẴN 69.943 B / `fec180f8`). Quyết liên quan P1: **(d1)/(r)-219 nợ đuôi 8/24 PSOLA GIỮ sang 220 — hướng kiểm: (i) đo dH3 + R3 theo từng NỬA tầng 2 trên đường nonotch; (ii) kiểm giả thuyết "lưới mark tầng 2"; (r) P1-220 solo + nợ đuôi theo (d1) + sửa bug probe hardcode boot.num 160**. P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md/AGENTS.md/build-loop-log, không khôi phục gì.
- **CỜ GHI NHẬN (không phán tác giả):** (r)-219 ghi "đợt 220 ... trên boot #161" — ĐÃ LỖI THỜI lúc mở đợt: đợt này mở lượt cron **18:35 +07 30/11, run 233, trên boot #162** (sau reboot 11:13:07Z giết #161; brief điều phối + btime tự kiểm + windows.md T4-220 đều ghi như vậy; #161 sống 7.162 s theo T4-220). P1 chỉ ghi cờ, không tự phán tác giả.
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + nợ đuôi 8/24 + sửa bug probe — §14.2 (d1)/(r)-219, bản parent); không có dấu hiệu hoán đổi ID.

## 0. Phạm vi

- Nhiệm vụ theo brief: (1) solo render tiếp — đo thật render + dry-run (hồi quy 31/31 + dry-run 35/35 đợt 219 làm nền, mở rộng thêm 4 case mới); (2) nợ đuôi 8/24 PSOLA — thí nghiệm E9a đo dH3 + R3 theo từng NỬA tầng 2 trên đường nonotch (chính) + E9b kiểm giả thuyết "lưới mark tầng 2" (chính), KHÔNG sửa code ship, KHÔNG kẹp depth, KHÔNG đổi split, KHÔNG tắt notch; (3) sửa bug probe hardcode boot.num 160 (chính) — probe lấy boot hiện tại động, kiểm lại trên #162; (4) gap voicefx 2,73 dB — kiểm lại (phải float==float với 219); (5) tsc 0, vite build PASS, mirror; (6) kiểm gate W1 đủ 3 đường + cờ DECODE-MEASURING tươi trước mọi lần ghi/chạy nặng + đối chiếu với quét mtime (bài học F-218-P1-1 + luật (o2)-218).
- Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js`/`psola.ts`/`psolaWorkletSource.ts` md5 y hệt 219 — xem §5). File duy nhất ngoài test mới mà P1 sửa là **probe đo** `benchmarks/reverse219/audio-probe-219.mjs` (bug boot.num — theo đúng lệnh brief, không phải code ship). Solo đã SHIP từ 213, không còn nợ solo.

## 1. Solo render tiếp — đo thật 35/35 render

- **Phương pháp:** y hệt 219 (`solo220.mjs`, render thật qua `render.js`, video đen 320×240 4 s + track audio chồng nhau, đo Goertzel bằng `measure220.py`). 31 case hồi quy 219 + 4 case MỚI (xem bảng). Ngưỡng như 219: hiện diện ≥ −35 dB, vắng mặt ≤ −60 dB (AAC leakage), null = kênh câm tuyệt đối.
- **Media:** dùng lại media 219 (`tone-stereo.wav`, `tone880.wav`, `tone1760.wav`, `vid-audio.mp4`, `black.mp4` — copy sang `hidden_files/round220-p1/media/`, không stage). Check `vid-audio.mp4`: RMS L=−27,10 / R=−27,11 (khớp 219: −27,10/−27,11).
- **Hồi quy 31/31: mọi số KHỚP 219 từng số** (đối chiếu bằng python trên `solo220-results.json` vs `solo219-results.json`: 31/31 measure == nhau, 0 diff — xem §5). Bảng dưới chỉ ghi 4 case MỚI.

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base → s-soloC-pan (31 case hồi quy 219) | như 219 | khớp 219 từng số (python ==, 0 diff) | ✓ PASS ×31 |
| **s-soloC-kfvol (MỚI)** | C solo + clip volume keyframes 1→0,25 | 1760L −29,5 / 2200R −29,5; A −113,5/−113,1; B −109,2/−108,9; RMS −30,63/−30,58; cửa sổ L −27,9/−29,9/−32,4/−36,1 (ramp 8,2 dB) | ✓ PASS — solo giữ ramp keyframe trên track C (gương s-soloA/B-kfvol) |
| **s-soloAB-panvol (MỚI)** | A solo + B solo + A pan −1 + A clip volume 0,5 | 440L −36,1; 660R −123,6 (câm); B 880L −30,1 / 1320R −30,1; C −128,0/−131,7; RMS −32,15/−33,12 | ✓ PASS — A −36,1 = −24,1 (pan −1) − 6,02 (vol) − 6,02 (amix 2 input); xem đính chính dưới |
| **s-soloV-pan (MỚI)** | Video solo + pan −1 | 440L −24,1; 660R câm; B −117,0; RMS L −27,12 | ✓ PASS — video inherit qua chung buildAudioChain nên pan có tác dụng (chỉ L 440) |
| **s-soloC-panvol (MỚI)** | C solo + pan +1 + clip volume 0,5 | 2200R −30,2; 1760L câm; A −133,9; B −134,1; RMS R −33,16 | ✓ PASS — chỉ R 2200 (gương s-soloA-panvol, đổi track/cánh) |

- **ĐÍNH CHÍNH NGƯỠNG (không phải lỗi sản phẩm):** lần chạy đầu s-soloAB-panvol FAIL vì P1 đặt ngưỡng A 440L trong (−33, −27) — quên trừ −6,02 dB của amix 2 input (tiền lệ s-soloAB-vol-218: A về −36,1 với cùng cơ chế). Số đo thực −36,1 khớp đúng mô hình (−24,1 pan −1 − 6,02 vol − 6,02 amix) từng 0,1 dB; P1 sửa ngưỡng trong script kiểm (ghi rõ lý do trong `solo220.mjs`) rồi chạy lại toàn bộ: **35/35 PASS**. Không sửa code ship, không sửa ngưỡng đo âm thanh — chỉ sửa kỳ vọng sai của chính test.
- **Tổng: render thật 35/35 PASS** (`solo220-results.json`).

## 2. Dry-run mở rộng — 4/4 mới + 35/35 hồi quy

- **File mới:** `server/render/src/test_audiomix_solo_220.js` (4 assert — bổ sung cho `test_audiomix_solo_213.js` + `214` + `215` + `216` + `217` + `218` + `219`, chạy lại nguyên vẹn, không sửa).

| case | ý nghĩa | kết quả |
|---|---|---|
| W | C solo + clip volumeKeyframes 1→0,25 → chỉ C, giữ biểu thức keyframe | ✅ PASS — inputs=1, expr keyframe (`:eval=frame` + `if(lt(t,4)`) có mặt, count vol=0.5=0, B-pan=false, count pan−1=0 (gương U2-219, đổi sang track C) |
| W2 | A solo + B solo + A pan −1 + A clip volume 0,5 → cả A lẫn B | ✅ PASS — inputs=2, count vol=0.5=1, count pan−1=1 (của A), B=true (gương V-219, thêm clip volume cho A) |
| X | Video solo + pan −1 → chỉ video | ✅ PASS — inputs=1, count pan−1=1 (của video track), count vol=0.5=0, B=false |
| X2 | C solo + pan +1 + clip volume 0,5 → chỉ C | ✅ PASS — inputs=1, count vol=0.5=1 (của C), count pan+1=1 (của C — B bị mask nên không góp marker), count pan−1=0 (gương U-219, đổi sang track C / cánh phải) |

- **Tổng dry-run: 39/39 PASS** (11/11 của 213 + 4/4 × 7 đợt 214–220).
- **Lưu ý marker (bài học F-216-P1-2/F-217-P1-2):** chuỗi pan +1 (`pan=stereo|c0=0*c0|c1=1*c1`) dùng chung cho B hoặc C nên test 220 ĐẾM số lần xuất hiện thay vì dùng hasB mù — X2 đếm ==1 (của C); chuỗi pan −1 dùng chung cho A/C/video nên W2/X đếm ==1.

## 3. Nợ đuôi 8/24 PSOLA — THÍ NGHIỆM MỚI E9a (nửa tầng 2) + E9b (lưới mark tầng 2) + TÁI HIỆN E8b

### 3.1. Xác nhận lại đuôi dư trên dữ liệu 220 (tái hiện y hệt 219)

- **Số liệu gốc (frames220, y hệt 219):** coreShip dH3 < −10: **24/243** (haidang 7 / maianh 6 / quangson 11); dH3 > 10: 35/243. Pooled coreShip: dH3 med −0,64; maianh −0,35.
- **Đối chứng notch (frames220-nonotch):** tắt notch → **16/24 hồi phục**, pooled dH3 med −0,64 → **+11,86 dB**; maianh −0,35 → +16,03; dH3 > 10: 35 → 142/243; H3>H1 ở đầu ra: 9 → 52/243; |errSt| med không đổi (0,146); H2−H1 out med −5,65 → −5,07 (không vượt bar). **8 khung VẪN < −10 khi tắt notch** — cùng 8 khung, cùng giá trị như 219.
- **8 khung đuôi dư (ship < −10 VÀ nonotch < −10, y hệt 219):**

| # | clip | t (s) | f0in (Hz) | h3in (dB) | ship dH3 | nonotch dH3 | stage1 dH3 (E8b) |
|---|---|---|---|---|---|---|---|
| 10 | haidang | 1,80 | 189,9 | +9,51 | −15,15 | −10,48 | +9,43 |
| 24 | haidang | 2,50 | 161,7 | +5,98 | −14,03 | −12,68 | −7,26 |
| 37 | haidang | 4,45 | 212,0 | +8,24 | −19,29 | −14,49 | −20,48 |
| 176 | quangson | 0,95 | 142,8 | +0,84 | −11,12 | −10,98 | +4,34 |
| 177 | quangson | 1,00 | 142,4 | +6,57 | −19,45 | −19,42 | +0,04 |
| 213 | quangson | 4,35 | 138,8 | +6,74 | −11,44 | −12,01 | −3,05 |
| 218 | quangson | 6,00 | 159,6 | +0,96 | −24,96 | −15,32 | −11,89 |
| 239 | quangson | 9,55 | 128,6 | +6,98 | −24,90 | −25,33 | −4,95 |

- f0in đuôi dư: **128,6–212,0 Hz** (med 159,6 Hz, so với rest med 184,5 Hz); **8/8 có h3in > 0 dB** (6/8 có h3in > +5 dB). Cao độ đuôi vẫn đúng: 3/8 khung đo được errSt, |errSt| ≤ 0,004 st (#24: 0,0026; #176: 0,0018; #177: 0,0039; 5 khung còn lại không đo được f0 ra — như 219).
- **Tái hiện E8b trên dữ liệu 220 (không cần chạy lại thí nghiệm, WAV bit-identical — đối chiếu JSON):** stage1 dH3 med pooled **+11,60 dB** (haidang +11,97 / maianh +11,10 / quangson +13,69); dH3 < −10: **6/243**; delta tầng 2 (nonotch − stage1) đuôi dư med **−12,14 dB** vs rest **−0,07 dB** — y hệt 219 từng số. Phân loại 6/8 mất ở tầng 2, #37 mất ở tầng 1, #218 mất ở cả hai tầng — GIỮ NGUYÊN.

### 3.2. Thí nghiệm E9a (CHÍNH) — dH3 + R3 theo từng NỬA tầng 2 trên đường nonotch: MẤT TẬP TRUNG Ở NỬA ĐẦU, KHÔNG TÍCH LŨY

- **Phương pháp (`halves220-nonotch.mjs`):** mỗi khung 100 ms chia hai nửa 50 ms (phương pháp halves218-ss/E7b: Goertzel nửa khung, f0 cố định của khung, lag từng khung qua xcorr như frames220); đo dH3 từng nửa trên 3 đường: input (đối chứng), nonotch (two-stage tắt notch — tầng 2 thuần), stage1 (tầng 1 riêng — đối chứng). Đồng thời đo R3 từng nửa bằng phương pháp hạt phase219 (lưới hạt T0, DFT Hann tại H3/H1) giới hạn trong từng nửa. Sanity: dH3 cả khung theo phương pháp halves khớp frames220 với med |chênh| **0,00 dB** cả hai đường — phương pháp đúng.
- **Kết quả — dH3 từng nửa (trung vị):**

| nhóm / đường | nửa 1 | nửa 2 | Δ (nửa 2 − nửa 1) |
|---|---|---|---|
| đuôi dư / nonotch | **−14,39 dB** (6/8 < −10) | **−5,58 dB** (3/8 < −10) | **+9,51 dB** |
| còn lại / nonotch | +13,30 dB | +14,27 dB | +1,24 dB |
| đuôi dư / stage1 (đối chứng) | −2,12 dB | +1,14 dB | +0,54 dB |
| còn lại / stage1 | +11,11 dB | +13,11 dB | −0,44 dB |

- **(a) Mất H3 KHÔNG tích lũy trong tầng 2 — ngược lại, tập trung ở NỬA ĐẦU khung.** Đuôi dư mất nặng ở nửa 1 (−14,39 dB, 6/8 khung < −10) và hồi phục phần lớn ở nửa 2 (−5,58 dB, chỉ 3/8 < −10); Δ med +9,51 dB. Rest gần như phẳng (+1,24 dB). Nếu mất do trôi tích lũy (lưới mark trôi dần / pha xáo dần trong tầng 2) thì nửa 2 phải tệ hơn — thực tế ngược lại.
- **(b) Vị trí nửa mất KHÔNG nhất quán từng khung — hiệu ứng cục bộ, không phải trôi đều.** Δ từng khung đuôi: #10 +9,2; #24 −0,9; #37 +38,9; #176 −14,6; #177 +6,0; #213 +9,8; #218 +27,0; #239 +13,7 (trải từ −14,6 tới +38,9). #10/#218/#239 mất chủ yếu nửa 1 (dNN1 −10,83/−19,46/−17,40 vs dNN2 −1,66/+7,58/−3,68); #176 mất chủ yếu nửa 2 (−5,41 vs −19,98); #177 mất cả hai nửa (−20,07/−14,05). Không có khung nào cho mẫu "nửa 2 luôn tệ hơn".
- **(c) Pha từng nửa (R3):** đuôi dư nonotch R3nn1 med **0,79** vs R3nn2 **0,62** (nửa 2 giữ pha kém hơn một chút); rest 0,51 vs 0,53 (phẳng); stage1 đuôi 0,78 vs 0,89; input đuôi 0,92 vs 0,96. Pha nửa 2 có kém hơn ở đuôi nhưng n=8 nhiễu lớn (R3nn2 trải 0,09–0,98) và KHÔNG đi kèm mất biên độ (nửa 2 hồi phục biên độ dù R3 thấp hơn) — pha không giải thích được phân bố nửa.
- **(d) Trục thời gian xuyên clip: KHÔNG tích lũy.** Pearson(t, dH3 nonotch): haidang −0,019; maianh −0,018; quangson +0,028; pooled +0,009; r(t, dH3 ship) −0,008. Nửa đầu clip vs nửa sau clip (dNN med): haidang 12,57 vs 10,69; maianh 16,78 vs 13,71; quangson 6,14 vs 10,50 — hướng lộn xộn, không có xu hướng xấu dần theo thời gian. Lưới mark tầng 2 (nếu trôi) phải làm khung muộn tệ hơn — không thấy.
- **Chi tiết 8 khung đuôi (dNN1/dNN2, R3nn1/R3nn2):** #10 −10,83/−1,66 (0,25/0,61); #24 −11,44/−12,35 (0,43/0,62); #37 −3,36/+35,49 (0,88/0,59); #176 −5,41/−19,98 (0,92/0,98); #177 −20,07/−14,05 (0,96/0,09); #213 −17,33/−7,49 (0,85/0,82); #218 −19,46/+7,58 (0,12/0,25); #239 −17,40/−3,68 (0,74/0,95).

### 3.3. Thí nghiệm E9b (CHÍNH) — lưới mark tầng 2 vs chu kỳ thật của y1: GIẢ THUYẾT BỊ BÁC

- **Phương pháp (`marks220.mjs`):** tái tạo ĐÚNG thuật toán mark của `psolaPitchShift` trên y1 (track = `estimatePitchTrack(y1)` mặc định ship; mark bước theo T(t) = `periodAt(track, pos)`, neo đỉnh |smooth| trong ±T/4 trên bản làm mịn `movingAverage` W = trung vị T/2; `localPeakPos` chép đúng từ `psola.ts`). Mỗi khung đo: T_assumed vs T_true (trực tiếp trên y1, `estimatePeriodFrame` fMin 80) + T_true_sm (trên bản smooth — tín hiệu mark thực sự neo vào); khoảng cách mark liên tiếp − T_true; trôi tích lũy trong khung (mark_k − (mark_đầu + k·T_true)); tỉ lệ snap chạm biên ±T/4. Đối chứng: lưới tầng 1 trên đầu vào gốc. Tương quan từng thước với dH3(nonotch).
- **Kết quả — sai số lưới (trung vị):**

| thước | đuôi dư | còn lại |
|---|---|---|
| \|dT2smPct\| (lưới tầng 2 vs chu kỳ thật y1 smooth) | **0,94%** | 1,55% |
| \|dT2pct\| (vs y1 gốc) | 1,71% | 1,36% |
| spacingErr2 (khoảng cách mark − T_true, mẫu) | 8,02 | 3,92 |
| satFrac2 (tỉ lệ snap chạm biên ±T/4) | 0,00 | 0,00 |
| \|driftEnd2\| (trôi cuối khung, mẫu) | 371,58 | 234,55 |

- **(a) Lưới tầng 2 ĐÚNG trên 6/8 khung đuôi.** |dT2smPct| từng khung đuôi: #10 73,4%; #24 9,4%; #37 1,1%; #176 0,4%; #177 0,0%; #213 0,5%; #218 0,9%; #239 1,0% — 6/8 dưới 1,2%. Trung vị đuôi (0,94%) thậm chí NHỎ HƠN rest (1,55%). Khung đuôi không phải là nơi lưới lệch.
- **(b) Lỗi lưới PHỔ BIẾN ở rest mà không gây mất H3.** Số khung |dT2smPct| > 5%: **70/243** toàn bộ, nhưng chỉ **2/8** trong đuôi dư. Nếu lỗi lưới gây mất H3 thì đuôi dư phải giàu lỗi lưới — thực tế đuôi dư NGHÈO lỗi lưới hơn rest. Đối chứng tầng 1 cũng vậy (|dT1pct| đuôi 1,02% vs rest 1,20%).
- **(c) Mọi tương quan với dH3(nonotch) ≈ 0 (Pearson, 243 khung):** r(|dT2pct|, dH3nn) = **0,012**; r(|dT2smPct|, dH3nn) = **0,064**; r(|spacingErr2|, dH3nn) = **−0,080**; r(driftMax2, dH3nn) = **−0,018**; r(satFrac2, dH3nn) = **0,050**; r(|dT1pct|, dH3s1) [tầng 1] = **−0,037**. Không thước lưới nào dự đoán được khung nào mất H3.
- **(d) Snap KHÔNG BAO GIỜ chạm biên.** satFrac med 0,00 cả đuôi lẫn rest, cả hai tầng — mark luôn tìm được đỉnh trong ±T/4, không có mark nào bị ép biên. Không có bằng chứng lưới giả định lệch ≥ T/4.
- **(e) Hai ngoại lệ đáng ghi — không đổi kết luận:** #10: track tầng 2 lỗi quãng (Tass 92,6 mẫu ≈ 519 Hz vs Ttrue 351,5 mẫu, dT −73,64%; 22 mark trong khung thay vì ~10) — track estimatePitchTrack trên y1 nhảy quãng tại đúng khung này (conf 0,46 < ngưỡng voiced 0,5); #239: T_true đo trực tiếp trên y1 gốc SAI (132,1 mẫu ≈ 363 Hz vs Tass 535,7 mẫu đúng với f0t1 = 90,9 Hz — estimatePeriodFrame nhảy hài 4× ở conf 0,45), trong khi T_true_sm đúng (dTsm +1,00%). Cả hai đều là lỗi đo/track cục bộ ở conf thấp, không phải lỗi lưới hệ thống — và #10/#239 vẫn mất H3 theo cùng mẫu với 6 khung lưới-đúng còn lại.
- **(f) Thước trôi (drift) KHÔNG DÙNG ĐƯỢC — nhiễu artefact, ghi nhận để 221 khỏi dùng lại.** |driftEnd2| med đuôi 372 vs rest 235 mẫu, max tới 9.140 mẫu — thước này trộn trôi thật với nhảy quãng cục bộ của track (vệt mark dày: #177 có 18 mark/khung, spacingErr −329 mẫu; #10 có 22 mark/khung). Trôi trong khung không tách được khỏi lỗi track cục bộ bằng định nghĩa hiện tại; kết luận E9b dựa trên dTsm/spacing/saturation/tương quan (sạch), không dựa trên drift.
- **Kết luận E9b: giả thuyết "lưới mark tầng 2" BỊ BÁC làm nguyên nhân phân biệt đuôi dư.** Lưới đúng ở đuôi, sai ở rest, không tương quan với mất H3.

### 3.4. Tái hiện E7/E8a trên dữ liệu 220 — KHÔNG chạy lại (WAV bit-identical; grains219/phase219 đã đủ — xem §7)

- E7 (hạt): WAV 220 = WAV 219 từng byte nên mọi số hạt y hệt 219 (spread h3in đuôi 26,08 vs rest 23,45 dB; Pearson h3in vs dH3 hạt r = −0,776 đuôi / −0,773 rest; dH3 không-kết-hợp đuôi −4,24 dB vs kết-hợp −17,22 dB). Không chạy lại — không có gì mới để đo.
- E8a (pha): cùng lý do — R3 đuôi ≈ R3 rest, Pearson ≈ 0, #176 giữ pha hoàn hảo mà vẫn mất −11,12 dB. E9a bổ sung: R3 từng nửa cũng không phân biệt được nửa mất/nửa giữ.

### 3.5. Kết luận nợ đuôi — GIỮ sang 221 với chẩn đoán MỚI, KHÔNG sửa code

- **24/243 = 16 khung do notch H3 (CÓ CHỦ Ý — giữ nguyên, xem 214) + 8 khung đuôi dư do two-stage PSOLA (3,3% số khung).**
- **Mười một thí nghiệm đến nay:** (E1-215) không phải artefact đo; (E4-215) không phải do f0 thấp; (E2-215) single-stage không phải lối thoát (lock 238/243 — NHƯNG E7b cho thấy single-stage giữ H3 cả biên độ lẫn pha, chỉ lock mới là vấn đề); (E3-215) đổi split không phải lối thoát (lock 52/243 và 174/243); (E5-216) không phải do f0 glide / biến thiên phổ GIỮA các khung; (E6-217) biến thiên H3 TRONG khung chỉ tương quan yếu; (E7-218) mất H3 chủ yếu là lệch pha theo thời gian trong đầu ra two-stage (biên độ hạt chỉ −4,24 dB; kết-hợp 100 ms −17,22 dB); **(E8a-219) xáo pha có thật nhưng không phân biệt đuôi/rest (Pearson ≈ 0; #176 mất H3 mà pha giữ nguyên)**; **(E8b-219) TẦNG 2 LÀ NƠI MẤT H3 (tầng 1 riêng +11,60 dB; tầng 2 lấy đi của đuôi −12,14 dB vs rest −0,07 dB)**; **(E9a-220) mất KHÔNG tích lũy trong tầng 2 — tập trung nửa đầu khung (dNN1 −14,39 vs dNN2 −5,58; Δ +9,51 dB) và không xấu dần xuyên clip (r ≈ 0)**; **(E9b-220) LƯỚI MARK TẦNG 2 KHÔNG PHẢI NGUYÊN NHÂN (lưới đúng ở 6/8 đuôi; lỗi lưới phổ biến ở rest; mọi tương quan ≈ 0; snap không chạm biên)**.
- **Chẩn đoán tinh chỉnh cho 221:** đuôi dư = khung H3 đầu vào mạnh (8/8 h3in > 0 dB) mà (a) tầng 2 PSOLA kéo biên độ H3 về chữ ký riêng theo luật hồi quy r ≈ −0,77 ở thang hạt (hạt mạnh mất, hạt yếu được) — hiệu ứng chính, phân biệt đuôi/rest, và E9a cho thấy nó đánh mạnh ngay nửa đầu khung chứ không trôi dần; (b) cả hai tầng xáo pha H3 theo thời gian (hiệu ứng toàn cục, ~−9–13 dB ở thang 100 ms, không phân biệt đuôi/rest); (c) notch cắt phần dư +12 dB mà hai tầng tạo ra (theo thiết kế, giữ nguyên); (d) lưới mark tầng 2 LOẠI KHỎI danh sách nghi phạm (E9b). Cao độ vẫn đúng (|errSt| med pooled 0,146; đuôi đo được ≤ 0,004 st). **Hướng kiểm 221 (đề xuất): (E10) phân rã delta tầng 2 theo từng HẠT — đo dH3(stage2) = dH3(nonotch) − dH3(stage1) ở thang hạt và tương quan với (i) h3in của hạt đó (luật hồi quy có giữ ở thang tầng-2-riêng không?) và (ii) độ kết-hợp pha của hạt đó (pha có điều tiết delta tầng 2 không, dù pha toàn khung thì không?) — dùng grains220.mjs + phase220.mjs làm nền, chỉ đo trên đường nonotch/stage1.** KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch, KHÔNG kẹp depth — mọi hướng sửa đã thử bằng đo đều tệ hơn (median vọt +11,86 dB nếu tắt notch; cao độ sai hàng chục khung nếu đổi split/single-stage).
- Cả hai đường vẫn DƯỚI bar 3 (dH3 med maianh −0,35 / pooled −0,64 core; worklet 2,38 / 0,20) → **KHÔNG xử lý, không ép bằng nhau**.
- Worklet tail 45/243 (y hệt 219) ghi nhận làm bối cảnh, không phải nợ của P1 (đường preview — P4).

### 3.6. SỬA BUG PROBE — boot.num hardcode 160 → lấy động, kiểm trên #162

- **Bug (F-219-P3-1, theo (r)-219):** `benchmarks/reverse219/audio-probe-219.mjs` dòng 373 ghi `boot: { num: 160, bootId, btime: bootBtime }` — `num` là hằng số, chỉ `bootId`/`btime` đọc live. Hậu quả đợt 219: JSON a/b/c/d ghi `boot.num=160` SAI (thực tế #161) trong khi `bootId`/`btime` đúng.
- **Sửa (P1-220, file duy nhất ngoài test mới):** thay bằng `bootNum` tính động — đọc env `VCUT_BOOT_NUM` khi người chạy biết số thứ tự boot (theo brief/T01), không có thì `null`; **không hardcode, không đoán**. Lý do không tính được số từ kernel: số thứ tự boot (#160/#161/#162...) do T01 gán từ lịch sử aggregate, kernel không có nguồn live nào cho nó (journal chỉ giữ 1 boot; không có registry bootId→số trên đĩa — đã kiểm: `~/.config/vcut-persistence-marker` là marker T5-154, không phải bộ đếm boot). `bootId` + `btime` vẫn đọc live và là chuẩn nhận diện boot. Ghi chú giải thích viết trong code tại chỗ sửa.
- **Kiểm trên #162 (11:51:13Z, trước khi chạy việc nặng tiếp):** `node --check` probe **SYNTAX OK**; chạy đúng đoạn đọc boot trong file đã sửa: không env → `{"boot":{"num":null,"bootId":"7af21eea-430c-4aeb-af2e-00b91294e02e","btime":1796037187}}`; với `VCUT_BOOT_NUM=162` → `num:162`, cùng `bootId`/`btime` — khớp live (`/proc/sys/kernel/random/boot_id` + `/proc/stat btime`) từng ký tự. Không còn số 160 hardcode trong file (grep kiểm: 0 lần `num: 160`).
- **Lưu ý cho P3-221 (không phải lỗi):** P3-220 đã tự sửa bản sao của họ `benchmarks/reverse220/audio-probe-220.mjs` theo cùng mẫu (dòng 373–374: `bootNum` từ env `P220_BOOT_NUM`, không có thì `null`) — P1 KHÔNG chạm file đó (đang chạy live lúc P1 sửa; md5 `5dd1ecf1` không đổi). Hai file dùng tên env khác nhau (`VCUT_BOOT_NUM` chung cho file mẫu 219 vs `P220_BOOT_NUM` riêng đợt của P3-220) — đề xuất 221 thống nhất về `VCUT_BOOT_NUM` khi copy probe mẫu. File 219 đã sửa: md5 `9817ed25` (trước sửa `6d457491`).
- **Phạm vi kiểm:** chỉ kiểm đoạn đọc boot (nhẹ, ~0,4 s node) — probe đầy đủ cần Chrome + video + hogs, là công cụ của P3, P1 không chạy lại toàn bộ probe.

## 4. Gap voicefx — KHÔNG ĐỔI (float == float với 219)

- Đo lại bằng đúng script 219 đổi tag 220 (`render220core.mjs` / `render220worklet.mjs` / `frames220.mjs`, 243 khung y hệt): coreShip220 dH3 med maianh **−0,35** / pooled **−0,64**; worklet220 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 219** (xcheck trực tiếp 220 vs 219: gap == True cả hai; **0 field diff** trên 243 khung × 2 đường × 12 trường; 0 diff trên cả nonotch và stage1). (xcheck220.py theo mẫu cũ so với 218 cũng cho 0 diff — khớp bắc cầu.)
- WAV bit-identical: ship220 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet220 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). `psola.ts` md5 `0f04ed9d`, `psolaWorkletSource.ts` `c31e0b52` (không đổi — không ai sửa voicefx đợt này).
- WAV đối chứng không-notch (chỉ đo, không ship): haidang `dafbbe8b…`, maianh `54a188de…`, quangson `f4f1d674…` (y hệt 219 — đối chứng xác định).
- WAV tầng 1 riêng (chỉ đo, không ship): haidang `5b299bf6…`, maianh `3edf29e7…`, quangson `70edf961…` (y hệt 219).
- Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212/213/214/215/216/217/218/219).
- `frames220.json` + `frames220-nonotch.json` + `frames220-stage1.json` + `halves220-nonotch.json` + `marks220.json` (nằm trong `hidden_files/round220-p1/`, không stage — file đo, không phải file repo).

## 5. Hồi quy volume/pan/keyframes + test / build

- `measure220.mjs` (21 spec): **mọi số khớp đợt 219 trong 0,00 dB** — python đối chiếu `measure220-results.json` == `measure219-results.json`: **True, 21/21 key** (solo không làm đổi mix khi không có solo nào bật; filtergraph y hệt cũ).

| spec | đo 220 (dBFS L/R) | đợt 219 | verdict |
|---|---|---|---|
| s0 | −27,11 / −27,13 | −27,11 / −27,13 | ✓ y hệt |
| s1 (clip vol 0,5) | −33,13 / −33,15 | −33,13 / −33,15 | ✓ −6,02 dB |
| s2 (trackVol 0,5) | −33,13 / −33,15 | −33,13 / −33,15 | ✓ −6,02 dB |
| s3 (keyframes 1→0,25) | cửa sổ −27,9 / −29,9 / −32,4 / −36,1 | y hệt | ✓ khớp ramp |
| p−1 | L −27,11 / R câm | y hệt | ✓ |
| p+1 | L câm / R −27,12 | y hệt | ✓ |
| p−05 | −27,82 / −35,48 (LR −7,66) | y hệt | ✓ |
| p+05 | −35,48 / −27,78 (LR +7,70) | y hệt | ✓ |
| m0 (mono pan 0) | −22,13 / −22,13 | −22,11 (lý thuyết) | ✓ upmix −3,01 |
| m−05 (mono pan −0,5) | −22,83 / −30,46 (LR −7,63) | −22,79 / −30,45 (ffmpeg trực tiếp) | ✓ ≤0,04 |
| m+1 (mono pan +1) | L câm / R −22,14 | R −22,11 (ffmpeg trực tiếp) | ✓ ≤0,03 |

- `test_audiomix_solo_213.js` (hồi quy): **11/11 PASS**.
- `test_audiomix_solo_214.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_215.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_216.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_217.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_218.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_219.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_220.js` (mới): **4/4 PASS** (lần đầu 4/4, không lỗi assert).
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS**.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 219; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212–220): **0 lỗi**.
- `npx vite build` (apps/web): **PASS 9,61 s** → bundle `index-B1Jbdgz2.js` (md5 `15532c1a` — Y HỆT 214/215/216/217/218/219; P1 không chạm `apps/web/src/*`).
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (cả ba = 219, không đổi), `psola.ts 0f04ed9d` (= 219), `psolaWorkletSource.ts c31e0b52` (= 219), `test_audiomix_pan_212.js b161617f` (= 219), `test_audiomix_solo_213.js 4968797f` (= 219), `test_audiomix_solo_214.js 0cf7501d` (= 219), `test_audiomix_solo_215.js a44dee7b` (= 219), `test_audiomix_solo_216.js bce1e01f` (= 219), `test_audiomix_solo_217.js 6d06721a` (= 219), `test_audiomix_solo_218.js bf2548f2` (= 219), `test_audiomix_solo_219.js 16c767e9` (= 219), `test_audiomix_solo_220.js 8d1e2a2f` (mới), `audio-probe-219.mjs 9817ed25` (**ĐÃ SỬA** — trước sửa `6d457491`), `audio-probe-220.mjs 5dd1ecf1` (của P3-220, P1 không chạm).

## 6. Kỷ luật cửa sổ yên W1 + cờ DECODE-MEASURING + boot — 0 VI PHẠM (tự báo)

- **W1: 0 vi phạm VIỆC NẶNG (tự báo, chờ T10 phán về 3 lần ghi nhẹ trong W1a — xem đính chính dưới).** P1 kiểm gate đủ **CẢ BA đường marker** (`~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round220-t4/W1-ACTIVE`) + cờ `hidden_files/DECODE-MEASURING` **TRONG CÙNG lệnh trước mọi lần ghi/chạy nặng** (bài học F-218-P1-1 + luật (o2)-218).
- **Cửa W1 đợt 220 (theo `round220-t4/windows.md`, đọc lúc 11:58Z và kiểm lại 12:01:50Z): KHÔNG CÓ CỬA NÀO trong lúc P1 làm việc nặng (11:38–11:57:39Z)** — file lúc 11:58Z chỉ có tiêu đề ("yên #88, boot #162") + 1 ghi chú boot (11:38Z, T4-220 tự kiểm: (r)-219 ghi "yên #88 trên #161" là SAI do viết trước reboot 11:13:07Z; #161 chết ~11:13:07Z, sống 7.162 s; yên #88 đo HOÀN TOÀN trên #162, ngân sách 3/3 nguyên). **W1a MỞ 12:00:24Z** (kiểm lại 12:01:50Z — xem đính chính dưới).
- **Hoãn theo luật DECODE-MEASURING (o2)-218 — bằng chứng luật hoạt động (lần 2):** cờ `DECODE-MEASURING` xuất hiện 11:43:46Z (P3-220 chạy `audio-probe-220.mjs`, Chrome renderer 105% CPU lúc kiểm 11:50:45Z) đúng lúc P1 chuẩn bị chạy lại solo220 sau lần FAIL do ngưỡng — gate chain đứt ngay, P1 **HOÃN toàn bộ việc nặng, không chạy gì nặng trong lúc cờ có** (chỉ làm việc nhẹ: viết test dry-run 220 + sửa probe (text edit) + viết script E9a/E9b + kiểm boot bằng đoạn node ~0,4 s — không render, không đo nặng). Cờ gỡ lúc ~11:52:49Z (kiểm lại: vắng); P1 chạy tiếp solo220 11:52:54Z sau khi kiểm gate sạch lại. Thời gian hoãn ~8 phút, không ảnh hưởng hạn cờ (hạn cờ ~14:00Z).
- **Nhật ký kiểm gate (giờ UTC 30/11, đủ 3 đường + DECODE — SẠCH trừ 1 lần hoãn đúng luật):** 11:38 (mở đợt + setup) — VẮNG; 11:42:25 (solo220 lần 1) — VẮNG; ~11:44 (chạy lại solo220 — **CỜ DECODE CÓ → HOÃN**, không chạy); 11:45:11 (kiểm lại — cờ vẫn có, tiếp tục hoãn); 11:47:11 (kiểm lại — cờ vẫn có, mtime 11:46:43); 11:50:45 (kiểm lại — cờ vẫn có, P3 probe đang chạy, tiếp tục hoãn); 11:51:36 (kiểm lại — cờ vẫn có); 11:52:49 (kiểm lại — **cờ đã gỡ, VẮNG**); 11:52:54 (solo220 lần 2) — VẮNG; 11:53:57 (dry-run 213–220) — VẮNG; 11:54:30 (render220 core/worklet/nonotch/stage1) — VẮNG; 11:54:39 (frames220 ×3) — VẮNG; 11:55:55 (halves220 E9a) — VẮNG; 11:56:21 (marks220 E9b) — VẮNG; 11:57:02 (measure220) — VẮNG; 11:57:39 (tsc + vite build + mirror) — VẮNG; 11:58:50 (md5 + đọc windows.md — VẮNG, windows.md vẫn chỉ có ghi chú boot).
- **ĐÍNH CHÍNH W1 (ghi lúc chốt .done, 12:01Z — SAU khi viết LIMITS lần đầu, sửa lại 12:02Z):** T4-220 **MỞ W1a lúc 12:00:24Z** (attempt1-`7af21eea`, marker `round220-t4/W1-ACTIVE` CÓ lúc kiểm 12:01:50Z và vẫn CÓ lúc chốt cuối; windows.md ghi "MỞ 2026-11-30T12:00:24Z ... (đang đo)"). Việc nặng của P1 đã xong từ **11:57:39Z** (tsc/vite/mirror) — TRƯỚC khi W1a mở 2m45s — nên **không có lần đo/render nào của P1 chạy trong cửa yên**. Tuy nhiên MỌI lần ghi NHẸ của P1 rơi TRONG W1a: LIMITS viết lần đầu 12:01:40Z (39.503 B) rồi sửa lại 12:02:33Z (40.572 B — chính là thêm đính chính này), `.done` chạm 12:01:52Z rồi chạm lại sau lần sửa cuối, paths 12:01:52Z (120 B) — đều là ghi text nhỏ (0–41 KB), không phải đo/render. P1 KHÔNG tự kết luận đây có phải vi phạm không — **ghi rõ để T10 phán** (tiền lệ P1-219 §6: viết LIMITS sau khi hết việc nặng thì T10 phán). Nếu T10 tính ghi nhẹ trong cửa là vi phạm thì chuỗi 0 vi phạm đứt ở đây; nếu chỉ tính việc nặng thì chuỗi GIỮ.
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này.
- **Boot:** không reboot nào trong lúc P1 làm việc (btime 1796037187 ổn định từ 11:38Z tới 11:58Z). #161 chết ~11:13:07Z (trước khi đợt mở 11:35:51Z), #162 sống từ đó.

## 7. File đổi (stage)

- `docs/PHASE9_ROUND220_P1_LIMITS.md` — file này.
- `server/render/src/test_audiomix_solo_220.js` — test dry-run mới (4 assert: W/W2/X/X2).
- `benchmarks/reverse219/audio-probe-219.mjs` — sửa bug probe hardcode boot.num 160 → lấy động qua env `VCUT_BOOT_NUM`, không có thì `null` (xem §3.6).
- Tổng batch P1: **3 entry / 3 đường dẫn / 2 file mới + 1 file sửa.** Không binary. Script đo + WAV đo + WAV đối chứng + WAV tầng 1 nằm trong `hidden_files/round220-p1/` (không stage): `scratch/{measure220.py, measure220.mjs, solo220.mjs, render220core.mjs, render220worklet.mjs, render220core-nonotch.mjs, render220stage1.mjs, frames220.mjs, frames220nonotch.mjs, frames220-stage1.mjs, xcheck220.py, tail220.py, tail220-nonotch.py, halves220-nonotch.mjs, marks220.mjs, grains220.mjs, phase220.mjs}`, `measure220-results.json`, `solo220-results.json`, `frames220.json`, `frames220-nonotch.json`, `frames220-stage1.json`, `halves220-nonotch.json`, `marks220.json`, `ab220/*.wav` (12 file: ship/worklet/nonotch/stage1 × 3 clip), `media/*`, `out/*.mp4|*.wav`. (`grains220.mjs`/`phase220.mjs` chỉ là bản copy đổi tag từ 219, KHÔNG chạy lại đợt này — WAV bit-identical nên E7/E8a không cần chạy lại; E9a/E9b chạy mới đã đủ. `halves220-ss.mjs`, `f0jitter220.mjs`, `glide220.py` chỉ là bản copy đổi tag từ 219, KHÔNG chạy lại đợt này.)

## 8. Nợ / theo dõi / giao parent

- **Solo render ĐÃ XONG từ 213, 214–220 đo tiếp + mở rộng xong** (35/35 render, 39/39 dry-run) — không còn nợ solo. Mute thắng solo-OR cả hai chiều + track-volume ≡ clip-volume cả audio lẫn video track + solo giữ ramp keyframe cả 3 track audio (A-217, B-219, C-220) + video track (V-kfvol-218) + solo + pan + clip volume cùng lúc (s-soloA-panvol-219, s-soloAB-panvol-220 với amix 2 input) + pan trên video track (s-soloV-pan-220 — video inherit qua chung buildAudioChain) + C solo + pan +1 + clip volume (s-soloC-panvol-220).
- **Gap voicefx 2,73 dB GIỮ NGUYÊN** (float == float với 219); cả hai đường dưới bar 3.
- **Nợ đuôi 8/24 GIỮ sang 221 với chẩn đoán MỚI (§3.5):** 16/24 do notch H3 có chủ ý (by design — không sửa); 8/24 đuôi dư do two-stage PSOLA, nay loại thêm 2 nghi phạm: **(E9a) mất KHÔNG tích lũy — tập trung nửa đầu khung, không xấu dần xuyên clip; (E9b) lưới mark tầng 2 KHÔNG phải nguyên nhân (lưới đúng ở 6/8 đuôi; lỗi lưới phổ biến ở rest; mọi tương quan ≈ 0)**. Hướng kiểm 221: **(E10) phân rã delta tầng 2 theo từng hạt** — dH3(stage2) ở thang hạt vs h3in hạt + độ kết-hợp pha hạt. **KHÔNG kẹp depth** — đã chứng minh mọi hướng sửa đều tệ hơn.
- **Bug probe boot.num 160 ĐÃ SỬA** (§3.6) — probe mẫu 219 nay lấy động qua `VCUT_BOOT_NUM`, không có thì `null`; đã kiểm trên #162. Đề xuất 221 thống nhất tên env `VCUT_BOOT_NUM` (P3-220 dùng `P220_BOOT_NUM` riêng cho file 220 của họ).
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi; giữ như 219).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở như 219.
- **W1: P1 tự báo 0 vi phạm VIỆC NẶNG** (không có cửa nào mở trong lúc làm việc nặng; 1 lần hoãn đúng luật DECODE-MEASURING 11:44–11:52Z; **3 lần ghi nhẹ LIMITS/.done/paths 12:01:40–12:01:52Z rơi trong W1a mở 12:00:24Z — chờ T10 phán**, xem §6). T10 xác nhận lại với windows.md lúc đóng.
- **(q) đợt 220 (tính từ aggregate-219 BẢN PARENT, theo đính chính của parent ở §14.2-219 — KHÔNG dùng số lượt cron): parent-219 = 235; T10-220 trước 233 → sau 234; điều phối-220 = 235; parent-220 trước 235 → sau 236.** Đính chính: (q) của P1-219 ghi "T10-219 trước 230 → sau 231; điều phối-219 = 232; parent-219 trước 232 → sau 233" là SAI — đó là số lượt cron (run 230/231/232), không phải chuỗi (q); chuỗi đúng theo parent là T10-219 232 → 233 / điều phối 234 / parent 234 → 235. P1-220 đã tính lại từ mốc parent-219 = 235.

## Verdict

**CHẤP NHẬN.** Solo 35/35 render + dry-run 39/39 (mở rộng thật — 4 case render mới + 4 assert dry-run mới, gồm C solo + ramp keyframe, A+B solo + A pan −1 + clip volume, video solo + pan −1, C solo + pan +1 + clip volume — đều đúng dự đoán từng 0,1 dB sau 1 lần đính chính ngưỡng do chính P1 đặt sai, không phải lỗi sản phẩm); gap 2,73 dB không đổi (float == float với 219); nợ đuôi 8/24 đo lại y hệt 219 + hai thí nghiệm mới E9a/E9b cho kết luận PHÂN BIỆT RÕ: **mất H3 tập trung nửa đầu khung, không tích lũy** (dNN1 −14,39 vs dNN2 −5,58; r(t, dH3) ≈ 0) và **lưới mark tầng 2 không phải nguyên nhân** (lưới đúng ở 6/8 đuôi; lỗi lưới phổ biến ở rest; mọi tương quan ≈ 0) — giữ nợ sang 221 với chẩn đoán tinh chỉnh thay vì sửa mò; bug probe boot.num 160 đã sửa và kiểm trên #162; không đổi code ship khác; tsc 0 lỗi, vite build PASS, mirror 427/6/0. **GHI NHẬN CHO T10/PARENT XÁC NHẬN: W1 0 vi phạm việc nặng (windows.md chỉ có ghi chú boot lúc P1 đọc 11:58Z; 1 lần hoãn đúng luật DECODE-MEASURING; NHƯNG 3 lần ghi nhẹ LIMITS/.done/paths 12:01:40–12:01:52Z rơi trong W1a mở 12:00:24Z — chờ T10 phán) + (q) của P1-219 sai (dùng số lượt cron) đã đính chính ở §8.**
