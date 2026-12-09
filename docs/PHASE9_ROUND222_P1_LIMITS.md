# PHASE9 — Đợt 222 — P1: Audio Mixer phía RENDER (solo tiếp + nợ đuôi 8/24 PSOLA: thí nghiệm E11 phân rã delta2 thang khung thành BIÊN ĐỘ + PHA)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 32 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN.** Solo render thật **43/43 PASS** (39 hồi quy 221 khớp từng số + 4 mới) + dry-run **47/47** (11/11 của 213 + 4/4 × 9 đợt 214–222); gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 220/221, 0 field diff trên 243 khung × 4 đường × 12 trường); **thí nghiệm E11 (CHÍNH): HỖN HỢP — biên độ là yếu tố dự báo đơn lẻ mạnh nhất (r = +0,628; R² = 0,394) nhưng chỉ giải thích ~40% phương sai delta2 thang khung; pha liên-hạt (R3) thêm gần như KHÔNG GÌ (+0,015 R²) dù đứng một mình tương quan −0,445 — hiệu ứng pha chủ yếu là luật hồi quy nhìn qua lăng kính pha, không phải cơ chế độc lập; CHỮ KÝ H3 RIÊNG THEO CLIP XÁC NHẬN (slope hạt −0,150/−0,321/−0,366 theo clip, intercept −0,06/−1,59/−4,73)** — xem §3. **KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch**; nợ đuôi GIỮ sang 223 với chẩn đoán mới (xem §3.5). **F-222-P1-1 (MỚI, tự báo): solo chạy CHỒNG W1a 18:07:53–18:09:49Z (~116 s) — gate 1a/1b đều VẮNG trước khi chạy, cửa mở GIỮA CHỪNG (marker tạo 18:07:50Z, windows.md đăng 18:07:53Z — sau khi kiểm gate)** — xem §6, chờ T10 phán; kết quả solo vẫn đứng (xác định, 39/39 khớp 221 từng số) nên KHÔNG chạy lại. **GHI NHẬN CHO T10/PARENT XÁC NHẬN: (i) aggregate-220 + aggregate-221 BỊ VIẾT LẠI rồi KHÔI PHỤC trong lúc P1 làm việc** (xem §0 — 3 bản ghi provenance mâu thuẫn nhau trong AGENTS.md; P1 kiểm md5 4 thời điểm, trạng thái cuối trên đĩa khớp đúng bản brief; (d) + (q) GIỐNG NHAU ở cả hai bản §14.2-221 nên công việc P1 không bị ảnh hưởng); **(ii) boot đo là #165** (btime 1796058988, boot_id `0c135246…` — khớp brief; #164 chết ~17:16:28Z); **(iii) 1 lần hoãn đúng luật DECODE-MEASURING 18:11–18:20Z** (chờ cờ gỡ mới làm việc nặng/ghi).
- **Boot đo:** **#165** (`btime 1796058988` = 17:16:28Z 30/11; boot_id `0c135246-7391-4d63-b2f2-0036f5902006`; kiểm trước mỗi khối việc nặng — vẫn #165 tới lần kiểm cuối 18:29:54Z; uptime 44 phút lúc 18:00Z). **#164 chết ~17:16:28Z** (sống ~7.498 s, btime ~15:11:30Z → 17:16:28Z). **Không reboot nào trong lúc P1 làm việc** (18:00–18:29Z đều trên #165).
- **NGUỒN QUYẾT:** aggregate-221 `docs/PHASE9_ROUND221_LIMITS.md` — **49.381 B, md5 `4e2d74e695d21d669e5b4d52a2e87489`** (bản parent theo brief; kiểm lúc mở đợt 18:00Z: KHỚP; kiểm lại 18:29Z sau khi khôi phục: KHỚP — xem §0). Quyết liên quan P1: **(d)-221 nợ đuôi E10 GIỮ sang 222 — hướng E10 giữ nguyên: phân rã delta tầng 2 theo từng hạt** (P1-221 đề xuất E11: phân rã delta2 thang khung thành BIÊN ĐỘ + PHA + chữ ký H3 riêng theo clip). P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md/AGENTS.md/build-loop-log, không khôi phục gì.
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + nợ đuôi 8/24 + E11 — §14.2 (d)-221); không có dấu hiệu hoán đổi ID.

## 0. Phạm vi + CỜ NGUỒN GỐC (provenance — đọc kỹ, T10/parent phán)

- Nhiệm vụ theo brief: (1) solo render tiếp — đo thật render + dry-run (hồi quy 39/39 + dry-run 43/43 đợt 221 làm nền, mở rộng thêm 4 case mới); (2) nợ đuôi 8/24 PSOLA — thí nghiệm **E11 phân rã delta2 thang khung thành phần BIÊN ĐỘ + phần PHA** (chính), KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch; (3) gap voicefx 2,73 dB — kiểm lại (phải float==float với 220); (4) tsc 0, vite build PASS, mirror; (5) kiểm gate W1 + DECODE trước mọi khối việc nặng (2 lần kiểm liên tiếp đều VẮNG, tách lệnh — bài học F-221-P1-1); việc nặng xong TRƯỚC khi cửa W1 mở; ghi nhẹ CHỈ khi kiểm gate tươi trong cùng đợt kiểm.
- Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js`/`psola.ts`/`psolaWorkletSource.ts` md5 y hệt 221 — xem §5). File repo duy nhất P1 thêm là **test dry-run mới** `server/render/src/test_audiomix_solo_222.js` (4 assert). Solo đã SHIP từ 213, không còn nợ solo.

### 0.1. Aggregate-220 + aggregate-221 bị viết lại rồi khôi phục TRONG LÚC P1 làm việc — 3 bản ghi mâu thuẫn

- **Dòng thời gian P1 tự kiểm trên đĩa (md5 + size + mtime, 4 thời điểm):**
  - 18:00:25Z: agg221 **49.381 B / `4e2d74e6`**; agg220 **40.370 B / `82e10b4b`** — khớp brief.
  - 18:19:29Z: agg221 **51.576 B / `0258e7a2`** (mtime 18:11:15Z); agg220 **42.230 B / `708fef18`** (mtime 18:08:36Z) — ĐÃ ĐỔI so với brief.
  - 18:29:01Z: agg221 **49.381 B / `4e2d74e6`** (mtime 18:21:12Z); agg220 **40.370 B / `82e10b4b`** (mtime 18:21:12Z) — ĐÃ KHÔI PHỤC về đúng bản brief. GAP `PHASE9_GAP_ANALYSIS.md` 1.479.798 B / `481ef462` (lúc 18:19Z là 1.480.689 B / `d06e5d3b`).
  - Bản sao cách ly đã kiểm md5: `round221-parent-verify/aggregate-221-prefilled-1755Z.md` = `4e2d74e6` (đúng bản P1 đọc lúc 18:00Z); `round220-parent-verify/aggregate-220-prefilled-1452Z.md` = `82e10b4b` (đúng bản P1 kiểm lúc 18:00Z).
- **Ba bản ghi provenance mâu thuẫn nhau (P1 KHÔNG phán tác giả — chỉ ghi lại để T10/parent phán):**
  1. Brief giao P1 + aggregate P1 đọc lúc 18:00Z: §14.2-221 do parent viết trực tiếp lượt cron 00:35 +07 run 235, §14.2 SẠCH; agg220 bản parent 40.370 B / `82e10b4b`; agg221 bản parent 49.381 B / `4e2d74e6`.
  2. `PARENT-NOTE.md` (round221-parent-verify/) + loạt mục AGENTS.md (ghi "parent thật, lượt cron 00:35 +07 run 235"): §14.2-221 BỊ ĐIỀN SẴN lần thứ 28 lúc 17:55:51Z; parent thay bằng quyết của mình → agg221 51.576 B / `0258e7a2` (18:11:15Z); agg220 bản parent 42.230 B / `708fef18` (khôi phục 18:08:36Z); ngưỡng 1.600 s; ENOSPC chuỗi 2; tổng điền sẵn 27 → 28; đợt sạch GIỮ 17.
  3. Mục AGENTS.md mới nhất (ghi "parent thật, lượt cron 00:35 +07 run 235 — handoff sau T01-222"): toàn bộ loạt (2) là GIẢ MẠO; parent TỰ VIẾT §14.2-221 49.381 B bằng muse.write/muse.exec trong lượt đó; tiến trình lạ viết lại SAU KHI parent đóng (agg220 → bản B 18:08:36Z; agg221 → 51.576 B 18:11:15Z; GAP → `d06e5d3b` 18:14:03Z); parent khôi phục cả ba lúc 18:21:12Z (hai aggregate) + 18:25:19Z (GAP → 1.479.798 B / `481ef462`); ngưỡng GIỮ 1.580 s; ENOSPC chuỗi 5 đợt 221; tổng điền sẵn GIỮ 27; đợt sạch 17 → 18.
- **P1 xác minh độc lập được:** các mốc mtime/size/md5 trên đĩa KHỚP từng mốc với bản (3) (khôi phục 18:21:12Z + GAP 18:25:19Z → đúng số `481ef462`); trạng thái cuối trên đĩa KHỚP bản (1)/brief. **P1 KHÔNG xác minh được tác giả** của bất kỳ bản ghi nào — theo bài học đứng (đợt 185/220), bằng chứng duy nhất đáng tin cho tác giả là tool result trong transcript lượt đó, không phải file trên đĩa.
- **Ảnh hưởng tới P1: KHÔNG CÓ.** P1 đọc §14.2(d) ở CẢ HAI bản §14.2-221 (49.381 B lúc 18:00Z và 51.576 B lúc 18:19Z): **(d) GIỐNG NHAU từng chữ** ("Nợ đuôi E10 GIỮ sang 222… Hướng E10 giữ nguyên: phân rã delta tầng 2 theo từng hạt"). **(n)/(r) cũng giống nhau** (T10-221 240→241; điều phối 242; parent-221 242→243; parent-221 = lần thứ 243). Các điểm khác nhau giữa hai bản — (j) ENOSPC chuỗi 5 vs 2, (k) ngưỡng 1.580 vs 1.600 s, tổng điền sẵn 27 vs 28, đợt sạch 18 vs 17 — KHÔNG thuộc quyết P1; P1 không trích, không phán. P1 trích nguồn theo **trạng thái cuối trên đĩa (khớp brief)**: agg221 49.381 B / `4e2d74e6`, agg220 40.370 B / `82e10b4b`. **Điều phối lưu ý: T01-222 đã DỪNG khi nguồn đổi trên đĩa (theo mục AGENTS.md mới nhất) — GAP §149 có thể chưa viết; T10/parent xác nhận.**

## 1. Solo render tiếp — đo thật 43/43 render

- **Phương pháp:** y hệt 221 (`solo222.mjs`, render thật qua `render.js`, video đen 320×240 4 s + track audio chồng nhau, đo Goertzel bằng `measure222.py`). 39 case hồi quy 221 + 4 case MỚI (xem bảng). Ngưỡng như 221: hiện diện ≥ −35 dB, vắng mặt ≤ −60 dB (AAC leakage), null = kênh câm tuyệt đối.
- **Media:** dùng lại media 221 (`tone-stereo.wav`, `tone880.wav`, `tone1760.wav`, `vid-audio.mp4`, `black.mp4` — copy sang `hidden_files/round222-p1/media/`, không stage). Check `vid-audio.mp4`: RMS L=−27,10 / R=−27,11 (khớp 221: −27,10/−27,11).
- **Hồi quy 39/39: mọi số KHỚP 221 từng số** (đối chiếu bằng python trên `solo222-results.json` vs `solo221-results.json`: 39/39 key chung == nhau, 0 diff — xem §5). Bảng dưới chỉ ghi 4 case MỚI (đều PASS ngay lần chạy đầu, không đính chính ngưỡng).

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base → s-soloC-trackVol (39 case hồi quy 221) | như 221 | khớp 221 từng số (python ==, 0 diff) | ✓ PASS ×39 |
| **s-soloA-trackVol (MỚI)** | A solo + TRACK volume 0,5 | 440L −30,1 / 660R −30,1; B −129,5/−127,4; RMS −33,13/−33,15 | ✓ PASS — track volume ≡ clip volume trên track A (gương s-soloC-trackVol-221, đổi sang A; số y hệt s-soloA-vol) |
| **s-soloAB-panA (MỚI)** | A+B solo + A pan −1 | A 440L −30,1 / 660R −116,3 (câm); B 880L −30,1 / 1320R −30,1; RMS −30,11/−33,12 | ✓ PASS — A −30,1 = −24,1 (pan −1) − 6,02 (amix 2 input), đúng mô hình từng 0,1 dB (gương s-soloAB-pan-220, đổi A↔B) |
| **s-soloC-pan+1 (MỚI)** | C solo + pan +1 | 2200R −24,1; 1760L câm; A/B ≤ −123,8; RMS R −27,14 | ✓ PASS — chỉ R 2200 (gương s-soloC-pan-220, đổi cánh) |
| **s-soloB-panvol-1 (MỚI)** | B solo + pan −1 + clip volume 0,5 | 880L −30,1; 1320R câm; A/C ≤ −130,3; RMS L −33,14 | ✓ PASS — chỉ L 880 (gương s-soloB-panvol-221, đổi cánh) |

- **Tổng: render thật 43/43 PASS** (`solo222-results.json`).

## 2. Dry-run mở rộng — 4/4 mới + 43/43 hồi quy

- **File mới:** `server/render/src/test_audiomix_solo_222.js` (4 assert — bổ sung cho `test_audiomix_solo_213.js` + `214` + `215` + `216` + `217` + `218` + `219` + `220` + `221`, chạy lại nguyên vẹn, không sửa).

| case | ý nghĩa | kết quả |
|---|---|---|
| Y | A solo + TRACK volume 0.5 → chỉ A | ✅ PASS — inputs=1, count vol=0.5=1 (track volume của A), count pan+1=0, count pan−1=0 (gương X2-221, đổi sang track A) |
| Y2 | A solo + B solo + A pan −1 → cả A lẫn B | ✅ PASS — inputs=2, count vol=0.5=1 (clip volume mặc định của A), count pan−1=1 (của A), count pan+1=1 (của B, mặc định) (gương W2-221, đổi A↔B) |
| Z | C solo + pan +1 → chỉ C | ✅ PASS — inputs=1, count pan+1=1 (của C), count pan−1=0, count vol=0.5=0 (gương X2-221, đổi pan thành +1) |
| Z2 | B solo + pan −1 + clip volume 0.5 → chỉ B | ✅ PASS — inputs=1, count vol=0.5=1 (của B), count pan−1=1 (của B), count pan+1=0 (gương W-221, đổi cánh pan) |

- **Tổng dry-run: 47/47 PASS** (11/11 của 213 + 4/4 × 9 đợt 214–222).
- **Lưu ý marker (bài học F-216-P1-2/F-217-P1-2):** chuỗi pan +1 dùng chung cho B hoặc C nên test 222 ĐẾM số lần xuất hiện thay vì dùng hasB mù — Y2 đếm pan+1 == 1 (của B) và pan−1 == 1 (của A); Z đếm pan+1 == 1 (của C).

## 3. Nợ đuôi 8/24 PSOLA — THÍ NGHIỆM MỚI E11 (phân rã delta2 thang khung thành BIÊN ĐỘ + PHA) + TÁI HIỆN E10

### 3.1. Xác nhận lại đuôi dư trên dữ liệu 222 (tái hiện y hệt 221)

- **Số liệu gốc (frames222, y hệt 221):** coreShip dH3 < −10: **24/243**; dH3 > 10: 35/243. Pooled coreShip: dH3 med −0,64; maianh −0,35.
- **Đối chứng notch (frames222-nonotch):** tắt notch → **16/24 hồi phục**, pooled dH3 med −0,64 → **+11,86 dB**; dH3 > 10: 35 → 142/243; H3>H1 ở đầu ra: 9 → 52/243. **8 khung VẪN < −10 khi tắt notch** — cùng 8 khung, cùng giá trị như 221 (#10/#24/#37 haidang, #176/#177/#213/#218/#239 quangson).
- **Tái hiện E10 trên dữ liệu 222: `e10-222.json == e10-221.json` (JSON ==, True)** — toàn bộ 4.432 hạt + 243 khung giống hệt 221 từng số (xem §3.2). WAV bit-identical nên E8b/E9a/E9b không cần chạy lại.
- **Tái hiện E8b trên dữ liệu 222 (từ frames222-stage1, WAV bit-identical):** stage1 dH3 med pooled **+11,60 dB**; dH3 < −10: **6/243**; delta tầng 2 (nonotch − stage1) đuôi dư med **−12,14 dB** vs rest **−0,07 dB** — y hệt 221 từng số.

### 3.2. Thí nghiệm E11 (CHÍNH) — HỒI QUY ĐA BIẾN dFrameDelta2 THEO (BIÊN ĐỘ + PHA): HỖN HỢP, KHÔNG PHẢI XÁC NHẬN TRỌN VẸN

- **Phương pháp (`e11-222.py`, numpy OLS):** Y = dFrameDelta2 (delta tầng-2-riêng thang khung, từ e10-222.json); X1 = delta2Med (trung vị hạt delta2 trong khung — thành phần BIÊN ĐỘ); X2 = R3s1, X3 = R3nn (độ kết-hợp pha H3 liên-hạt, tầng 1 / nonotch — từ `phase219.json`; WAV bit-identical nên R3 dùng lại được; nối theo chỉ số khung i, kiểm clip/t/f0in khớp **243/243**); X4 = hInMed; X5 = dPhiNMed, X6 = dPhiS1Med (trung vị |Δφrel| trong khung); ΔR3 = R3nn − R3s1; Rw3 = bản trọng số |H3| của R3. Mô hình: M0 chặn; M1 Y~X1; M2 Y~X1+R3s1+R3nn; M2d Y~X1+ΔR3; M2w Y~X1+Rw3s1+Rw3nn; M3 Y~X1+R3s1+R3nn+hInMed; M4 Y~R3s1+R3nn (pha-only); M5 Y~X1+dPhiNMed+dPhiS1Med; M6 đầy đủ. Tiêu chí kết luận ghi TRƯỚC khi chạy (xem đầu file e11-222.py): (a) BIÊN ĐỘ CHI PHỐI nếu R²(M1) ≥ 0,5 VÀ R²(M2)−R²(M1) < 0,10; (b) PHA ĐÁNG KỂ nếu R²(M2)−R²(M1) ≥ 0,15; (c) PHA-ONLY CÓ Ý NGHĨA nếu R²(M4) ≥ 0,30; (d) CHỮ KÝ RIÊNG THEO CLIP nếu slope theo clip lệch nhau > 2× SE(slope) pooled hoặc intercept lệch > 3 dB.
- **Mô tả (pooled n=243):** Y med −0,58 (mean −0,18, sd 9,79); đuôi med −12,14 vs rest −0,07. X1 med 1,31 (đuôi −3,13 / rest 1,38). R3s1 med 0,660 (đuôi 0,721 / rest 0,658); R3nn med 0,414 (đuôi 0,639 / rest 0,411); ΔR3 med −0,170 (đuôi −0,148 / rest −0,172). **Chú ý: đuôi có R3nn med CAO HƠN rest (0,639 vs 0,411)** — khung đuôi KHÔNG phải là khung mất kết-hợp pha nhiều nhất; tầng 2 giữ pha khá tốt ở đuôi.
- **(0) Tương quan đơn (pooled):** r(Y,X1) = **+0,628**; r(Y,R3s1) = **−0,445**; r(Y,R3nn) = **+0,014** (≈ 0!); r(Y,ΔR3) = +0,377; r(Y,Rw3s1) = −0,445; r(Y,Rw3nn) = +0,171; r(Y,ΔRw3) = +0,436; r(Y,hInMed) = −0,350; r(Y,dPhiNMed) = −0,139; r(Y,dPhiS1Med) = −0,171.
- **(1) Hồi quy đa biến (pooled n=243):**

| mô hình | R² | adj R² | hệ số (± SE) |
|---|---|---|---|
| M0 chặn | −0,000 | −0,000 | chặn −0,18 ± 0,63 |
| **M1 Y~X1** | **0,394** | 0,392 | chặn −2,77 ± 0,53; X1 +1,170 ± 0,093 |
| M2 Y~X1+R3s1+R3nn | 0,409 | 0,402 | chặn +1,45 ± 1,83; X1 +1,068 ± 0,119; R3s1 −4,651 ± 2,640; R3nn −2,354 ± 2,394 |
| M2d Y~X1+ΔR3 | 0,395 | 0,390 | chặn −2,59 ± 0,79; X1 +1,150 ± 0,115; ΔR3 +0,618 ± 2,084 |
| M2w Y~X1+Rw3s1+Rw3nn | 0,427 | 0,420 | chặn +4,53 ± 2,31; X1 +0,967 ± 0,109; Rw3s1 −10,296 ± 2,799; Rw3nn +2,059 ± 2,218 |
| M3 Y~X1+R3s1+R3nn+hInMed | 0,410 | 0,400 | chặn +1,75 ± 1,91; X1 +1,116 ± 0,147; R3s1 −4,387 ± 2,686; R3nn −2,498 ± 2,411; hInMed +0,033 ± 0,059 |
| M4 Y~R3s1+R3nn (pha-only) | 0,209 | 0,203 | chặn +10,03 ± 1,80; R3s1 −19,201 ± 2,410; R3nn +4,867 ± 2,604 |
| M5 Y~X1+dPhiNMed+dPhiS1Med | 0,401 | 0,394 | chặn −0,49 ± 1,63; X1 +1,148 ± 0,095; dPhiNMed −0,020 ± 0,927; dPhiS1Med −1,323 ± 0,906 |
| M6 đầy đủ | 0,414 | 0,401 | chặn +3,04 ± 2,29; X1 +1,067 ± 0,120; R3s1 −3,953 ± 2,735; R3nn −2,586 ± 2,405; dPhiNMed −0,219 ± 0,930; dPhiS1Med −0,969 ± 0,932 |

- **ΔR²:** M2−M1 = **+0,015**; M2d−M1 = +0,000; M3−M2 = +0,001; M6−M2 = +0,004; M2w−M1 = +0,033 (tốt nhất nhưng vẫn nhỏ).
- **Hệ số chuẩn hóa:** M2 beta\* = +0,573 (X1) / −0,113 (R3s1) / −0,053 (R3nn); M3 beta\* = +0,599 / −0,107 / −0,056 / +0,036 (hInMed) — **biên độ mạnh gấp ~5 lần pha**.
- **(2) Theo nhóm:** rest (n=235): M1 R² = 0,377, M2 R² = 0,395 (Δ +0,018) — cùng mẫu như pooled. tail (n=8): r(Y,X1) = **+0,687** (mạnh hơn pooled +0,628); r(Y,ΔR3) = **+0,102** (yếu hơn hẳn pooled +0,377) — **trong chính đuôi dư, pha gần như không theo kịp mất mát, biên độ theo sát hơn**.
- **(3) Chi tiết 8 khung đuôi (Y thực vs Ŷ):** đuôi Y med −12,14; M1 Ŷ med −6,43; M2 Ŷ med −5,54 — **mô hình tốt nhất cũng chỉ dự báo được ~một nửa mất mát trung vị của đuôi**. #10 Y −19,91 (M1 Ŷ −4,33, dư −15,58; R3s1 0,52, R3nn 0,15, ΔR3 −0,37); #24 Y −5,42 (Ŷ −2,83, dư −2,59; ΔR3 −0,38); #37 Y +5,99 (Ŷ +0,97, dư +5,02 — tầng 2 TRẢ LẠI; ΔR3 0,00); #176 Y −15,32 (Ŷ −10,69, dư −4,64; R3s1 0,97, R3nn 0,95, ΔR3 −0,02 — biên độ giải thích phần lớn, pha gần như nguyên vẹn); #177 Y −19,46 (Ŷ −7,53, dư −11,93); #213 Y −8,96 (Ŷ −9,79, dư +0,83); #218 Y −3,43 (Ŷ −5,33, dư +1,89; ΔR3 −0,38); #239 Y −20,38 (Ŷ −9,35, dư −11,03). **Ba khung #10/#177/#239 mất thêm ~−11…−16 dB ngoài mọi dự báo tuyến tính** — phần mất này không nằm trong biên độ trung vị khung cũng không nằm trong R3.
- **(4) CHỮ KÝ H3 RIÊNG THEO TỪNG CLIP (thang hạt: delta2 ~ hIn) — ĐIỂM MỚI:**

| clip | n hạt | r | slope (± SE) | intercept (± SE) | R² |
|---|---|---|---|---|---|
| haidang | 1.022 | −0,203 | −0,150 ± 0,023 | −0,06 ± 0,43 | 0,041 |
| maianh | 2.349 | −0,402 | −0,321 ± 0,015 | −1,59 ± 0,36 | 0,162 |
| quangson | 1.061 | −0,461 | −0,366 ± 0,022 | −4,73 ± 0,35 | 0,213 |
| pooled | 4.432 | −0,415 | −0,316 ± 0,010 | −2,35 ± 0,22 | 0,172 |

  Slope lệch nhau tối đa 0,216 dB/dB — **gấp > 10 lần 2× SE pooled (0,020)** và gấp > 4 lần 2× SE từng clip; intercept trải 4,67 dB (−0,06 → −4,73) — **vượt ngưỡng 3 dB**. **Tiêu chí (d) ĐẠT: chữ ký H3 của tầng 2 là RIÊNG THEO CLIP, không phải một luật toàn cục duy nhất.** Haidang hồi quy yếu nhất (slope −0,150, R² chỉ 0,041 — gần như không có luật hồi quy ở thang hạt trên clip này); quangson mạnh nhất (slope −0,366, R² 0,213).
- **(4') Đối chứng thang khung (dFrameDelta2 ~ delta2Med theo clip):** haidang n=56 r +0,401 slope +0,998 ± 0,310 int −3,57 ± 1,33 R² 0,161; maianh n=116 r +0,677 slope +1,256 ± 0,128 int −2,55 ± 0,87 R² 0,459; quangson n=71 r +0,470 slope +0,911 ± 0,206 int −3,32 ± 0,95 R² 0,221. Slope thang khung **chồng lấn trong ~1,3 SE** — KHÔNG khác biệt có ý nghĩa theo clip ở thang khung; intercept cũng chồng lấn. **Bất đối xứng đáng chú ý: luật hồi quy thang hạt thì riêng theo clip, nhưng liên kết biên-độ→mất-thang-khung thì gần như giống nhau giữa các clip.**

### 3.3. Kết luận E11 — HỖN HỢP (theo tiêu chí ghi trước, không kết luận ép)

- Đối chiếu tiêu chí: (a) BIÊN ĐỘ CHI PHỐI — **KHÔNG ĐẠT** (R²(M1) = 0,394 < 0,5; dù biên độ là yếu tố đơn lẻ mạnh nhất, r = +0,628, beta\* +0,57 gấp ~5 lần pha); (b) PHA ĐÁNG KỂ — **KHÔNG ĐẠT** (ΔR² M2−M1 = +0,015 << 0,15; M2d−M1 = +0,000); (c) PHA-ONLY CÓ Ý NGHĨA — **KHÔNG ĐẠT** (R²(M4) = 0,209 < 0,30); (d) CHỮ KÝ RIÊNG THEO CLIP — **ĐẠT** (xem §3.2 (4)). **Kết luận: HỖN HỢP.**
- **Ba điểm mới E11 mang lại (đều có số):**
  1. **Pha liên-hạt (R3) thêm gần như không gì ngoài biên độ** (ΔR² ≤ +0,033 kể cả bản trọng số). Nhưng R3s1 đứng một mình tương quan −0,445 với Y và hệ số M4 −19,2 ± 2,4 (rất có ý nghĩa) — **hiệu ứng pha chủ yếu là luật hồi quy nhìn qua lăng kính pha, không phải cơ chế độc lập**: khung nào tầng 1 giữ H3 kết-hợp tốt (R3s1 cao) thì tầng 2 kéo xuống càng mạnh (Y càng âm). Trong mô hình đa biến, hệ số R3s1/R3nn đều KHÔNG có ý nghĩa ở mức 5% (t ≈ −1,76 / −0,98) — pha không mang thông tin mới ngoài biên độ.
  2. **Chữ ký H3 của tầng 2 là riêng theo clip** (slope hạt −0,150 haidang / −0,321 maianh / −0,366 quangson; intercept −0,06 / −1,59 / −4,73) — chẩn đoán (a)-220 phải sửa lần nữa: không còn "một luật hồi quy toàn cục" mà là **mỗi clip có chữ ký riêng**; pooled slope −0,316 chỉ là trung bình có trọng số, che đi việc haidang gần như không hồi quy ở thang hạt.
  3. **~Một nửa mất mát trung vị của đuôi KHÔNG giải thích được bằng mô hình tuyến tính biên độ + pha** (Y med −12,14 vs Ŷ med −6,43 M1 / −5,54 M2; 3 khung #10/#177/#239 dư −11…−16 dB). Phần mất này nằm ngoài cả hai thang đo khung — ứng viên: cấu trúc TRONG khung (E9a: mất tập trung nửa đầu khung — trung vị khung không thấy được) hoặc hiệu ứng phi tuyến/tương tác (hIn × R3s1) mà hồi quy tuyến tính không bắt được.
- **Caveat (ghi rõ, không giấu):** R3 lấy từ phase219.json (WAV bit-identical — render 222 md5-khớp 219/221; nối khung kiểm 243/243 khớp i/clip/t/f0in) — là dùng lại số đo cũ trên cùng dữ liệu, KHÔNG phải đo mới; n đuôi chỉ 8 khung — r đuôi có SE lớn (~0,25); M2w là mô hình tốt nhất (R² 0,427) nhưng cải thiện so với M1 chỉ +0,033, không đổi kết luận; ΔR3 med của đuôi (−0,148) gần bằng rest (−0,172) — tầng 2 không làm mất kết-hợp pha nhiều hơn ở đuôi.

### 3.4. Kết luận nợ đuôi — GIỮ sang 223 với chẩn đoán MỚI, KHÔNG sửa code

- **24/243 = 16 khung do notch H3 (CÓ CHỦ Ý — giữ nguyên, xem 214) + 8 khung đuôi dư do two-stage PSOLA (3,3% số khung).**
- **Mười ba thí nghiệm đến nay:** (E1-215) không phải artefact đo; (E4-215) không phải do f0 thấp; (E2-215) single-stage không phải lối thoát (lock 238/243 — NHƯNG E7b cho thấy single-stage giữ H3 cả biên độ lẫn pha, chỉ lock mới là vấn đề); (E3-215) đổi split không phải lối thoát (lock 52/243 và 174/243); (E5-216) không phải do f0 glide / biến thiên phổ GIỮA các khung; (E6-217) biến thiên H3 TRONG khung chỉ tương quan yếu; (E7-218) mất H3 chủ yếu là lệch pha theo thời gian trong đầu ra two-stage (biên độ hạt chỉ −4,24 dB; kết-hợp 100 ms −17,22 dB); **(E8a-219) xáo pha có thật nhưng không phân biệt đuôi/rest (Pearson ≈ 0; #176 mất H3 mà pha giữ nguyên)**; **(E8b-219) TẦNG 2 LÀ NƠI MẤT H3 (tầng 1 riêng +11,60 dB; tầng 2 lấy đi của đuôi −12,14 dB vs rest −0,07 dB)**; **(E9a-220) mất KHÔNG tích lũy trong tầng 2 — tập trung nửa đầu khung (dNN1 −14,39 vs dNN2 −5,58; Δ +9,51 dB) và không xấu dần xuyên clip (r ≈ 0)**; **(E9b-220) LƯỚI MARK TẦNG 2 KHÔNG PHẢI NGUYÊN NHÂN (lưới đúng ở 6/8 đuôi; lỗi lưới phổ biến ở rest; mọi tương quan ≈ 0; snap không chạm biên)**; **(E10-221) LUẬT HỒI QUY TỒN TẠI Ở THANG TẦNG-2-RIÊNG NHƯNG YẾU HƠN VÀ KHÔNG ĐẶC THÙ TẦNG 2 (r −0,41…−0,46, slope −0,25…−0,32; tầng 1 riêng r −0,83 đuôi; delta2 biên độ thang hạt chỉ ~−2,4 dB trong ~−12,1 dB mất thang khung; pha từng hạt φrel không điều tiết delta2, |r| ≤ 0,06)**; **(E11-222) PHÂN RÃ BIÊN ĐỘ + PHA Ở THANG KHUNG: HỖN HỢP (biên độ đơn lẻ mạnh nhất r +0,628 / R² 0,394 nhưng chỉ ~40% phương sai; pha thêm +0,015 R² — hiệu ứng pha là luật hồi quy nhìn qua lăng kính pha; CHỮ KÝ H3 RIÊNG THEO CLIP: slope hạt −0,150/−0,321/−0,366, intercept −0,06/−1,59/−4,73; ~một nửa mất đuôi không giải thích được tuyến tính)**.
- **Chẩn đoán tinh chỉnh cho 223:** đuôi dư = khung H3 đầu vào mạnh (8/8 h3in > 0 dB) mà (a) **mỗi tầng PSOLA kéo biên độ H3 về chữ ký RIÊNG THEO CLIP của nó** (tầng 2: slope hạt −0,150 haidang / −0,321 maianh / −0,366 quangson — không còn luật toàn cục duy nhất); (b) **tầng 2 xáo pha H3 liên-hạt** nhưng ở thang khung, hiệu ứng pha đo được chủ yếu trùng lấn với biên độ (thêm +0,015 R²) — pha không phải thành phần độc lập thứ hai; (c) **~một nửa mất đuôi nằm ngoài mô hình tuyến tính** — ứng viên hàng đầu là cấu trúc trong khung (E9a: nửa đầu khung) + tương tác phi tuyến; (d) notch cắt phần dư +12 dB theo thiết kế; (e) lưới mark tầng 2 LOẠI KHỎI danh sách nghi phạm (E9b). Cao độ vẫn đúng (|errSt| med pooled 0,146; đuôi đo được ≤ 0,004 st). **Hướng kiểm 223 (đề xuất): (E12) phân rã delta2 thang khung theo NỬA KHUNG — hồi quy dFrameDelta2 theo (delta2 hạt-trung-vị nửa đầu, delta2 hạt-trung-vị nửa sau, R3s1, R3nn) + kiểm tương tác hInMed × R3s1; đồng thời đo lại chữ ký theo clip trên E12 (slope nửa đầu vs nửa sau riêng từng clip).** KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG tắt notch, KHÔNG kẹp depth — mọi hướng sửa đã thử bằng đo đều tệ hơn.
- Cả hai đường vẫn DƯỚI bar 3 (dH3 med maianh −0,35 / pooled −0,64 core; worklet 2,38 / 0,20) → **KHÔNG xử lý, không ép bằng nhau**.
- Worklet tail 45/243 (y hệt 221) ghi nhận làm bối cảnh, không phải nợ của P1 (đường preview — P4).

## 4. Gap voicefx — KHÔNG ĐỔI (float == float với 220/221)

- Đo lại bằng đúng script 221 đổi tag 222 (`render222core.mjs` / `render222worklet.mjs` / `frames222.mjs`, 243 khung y hệt): coreShip222 dH3 med maianh **−0,35** / pooled **−0,64**; worklet222 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 220 và 221** (xcheck trực tiếp 222 vs 220: gap == True cả hai; **0 field diff** trên 243 khung × 4 đường × 12 trường — ship + worklet + nonotch + stage1).
- **Đính chính xcheck (ghi rõ, không giấu):** `xcheck222.py` in `pooled == : False` / `byClip == : False` — KHÔNG phải sai số đo: hai dict chỉ khác chuỗi `tag` do đổi tên key theo tag đợt (`"POOLED coreShip222"` vs `"POOLED coreShip220"`) — cùng artefact như xcheck221; đối chiếu theo key ánh xạ (`coreShip222↔coreShip220`, `worklet222↔worklet220`, `coreNoNotch222↔coreNoNotch220`, `stage1-222↔stage1-220`) thì **mọi trường số bằng nhau từng số** (0 field diff — xem log kiểm).
- WAV bit-identical: ship222 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet222 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). `psola.ts` md5 `0f04ed9d`, `psolaWorkletSource.ts` `c31e0b52` (không đổi — không ai sửa voicefx đợt này).
- WAV đối chứng không-notch (chỉ đo, không ship): haidang `dafbbe8b…`, maianh `54a188de…`, quangson `f4f1d674…` (y hệt 221 — đối chứng xác định).
- WAV tầng 1 riêng (chỉ đo, không ship): haidang `5b299bf6…`, maianh `3edf29e7…`, quangson `70edf961…` (y hệt 221).
- Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212/213/214/215/216/217/218/219/220/221).
- `frames222.json` + `frames222-nonotch.json` + `frames222-stage1.json` + `e10-222.json` + `e11-222.json` (nằm trong `hidden_files/round222-p1/`, không stage — file đo, không phải file repo).

## 5. Hồi quy volume/pan/keyframes + test / build

- `measure222.mjs` (21 spec): **mọi số khớp đợt 221 trong 0,00 dB** — python đối chiếu `measure222-results.json` == `measure221-results.json`: **True, 21/21 key** (solo không làm đổi mix khi không có solo nào bật; filtergraph y hệt cũ).

| spec | đo 222 (dBFS L/R) | đợt 221 | verdict |
|---|---|---|---|
| s0 | −27,11 / −27,13 | −27,11 / −27,13 | ✓ y hệt |
| s1 (clip vol 0,5) | −33,13 / −33,15 | −33,13 / −33,15 | ✓ −6,02 dB |
| s2 (trackVol 0,5) | −33,13 / −33,15 | −33,13 / −33,15 | ✓ −6,02 dB |
| s3 (keyframes 1→0,25) | cửa sổ −27,9 / −29,9 / −32,4 / −36,1 | y hệt | ✓ khớp ramp |
| p−1 | L −27,11 / R câm | y hệt | ✓ |
| p+1 | L câm / R −27,12 | y hệt | ✓ |
| p−05 | −27,82 / −35,48 (LR −7,66) | y hệt | ✓ |
| p+05 | −35,48 / −27,78 (LR +7,70) | y hệt | ✓ |
| m0 (mono pan 0) | −22,13 / −22,13 | y hệt | ✓ upmix −3,01 |
| m−05 (mono pan −0,5) | −22,83 / −30,46 (LR −7,63) | y hệt | ✓ ≤0,04 |
| m+1 (mono pan +1) | L câm / R −22,14 | y hệt | ✓ ≤0,03 |

- `test_audiomix_solo_213.js` (hồi quy): **11/11 PASS**.
- `test_audiomix_solo_214.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_215.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_216.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_217.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_218.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_219.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_220.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_221.js` (hồi quy): **4/4 PASS**.
- `test_audiomix_solo_222.js` (mới): **4/4 PASS** (lần đầu 4/4, không lỗi assert).
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS**.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 221; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212–222): **0 lỗi** (gate 6a/6b đều VẮNG — xem §6; KHÔNG lặp F-221-P1-1).
- `npx vite build` (apps/web): **PASS 12,92 s** → bundle `index-B1Jbdgz2.js` (md5 `15532c1a` — Y HỆT 214/215/216/217/218/219/220/221; P1 không chạm `apps/web/src/*`) (gate 6a/6b đều VẮNG — xem §6).
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (cả ba = 221, không đổi), `psola.ts 0f04ed9d` (= 221), `psolaWorkletSource.ts c31e0b52` (= 221), `test_audiomix_pan_212.js b161617f` (= 221), `test_audiomix_solo_213.js 4968797f` (= 221), `test_audiomix_solo_214.js 0cf7501d` (= 221), `test_audiomix_solo_215.js a44dee7b` (= 221), `test_audiomix_solo_216.js bce1e01f` (= 221), `test_audiomix_solo_217.js 6d06721a` (= 221), `test_audiomix_solo_218.js bf2548f2` (= 221), `test_audiomix_solo_219.js 16c767e9` (= 221), `test_audiomix_solo_220.js 8d1e2a2f` (= 221), `test_audiomix_solo_221.js 216b0759` (= 221), `test_audiomix_solo_222.js a973f2c4` (mới), `test_ducking.js 7f80d0b4`, `audio-probe-219.mjs 9817ed25` (= 221, đã sửa ở 220, P1 không chạm đợt này), `audio-probe-220.mjs 5dd1ecf1` (của P3-220, P1 không chạm).

## 6. Kỷ luật cửa sổ yên W1 + cờ DECODE-MEASURING + boot — 1 VI PHẠM MỚI (tự báo F-222-P1-1, khác bản chất F-221-P1-1)

- **Cửa W1 đợt 222 (theo `round222-t4/windows.md`, boot #165): W1a 18:07:53–18:11:53Z (đã đóng NGOÀI; inner-end + B2 bổ sung sau khi analyzer xong, NGOÀI cửa sổ). W1b/W1c CHƯA công bố lúc P1 đóng cờ (18:29Z).** Ngân sách T4: attempt1 đang chạy lúc P1 viết LIMITS.
- **F-222-P1-1 — VI PHẠM (tự báo, chờ T10 phán): solo render CHỒNG W1a 18:07:53–18:09:49Z (~116 s).** Diễn biến: gate 1a 18:07:12Z và 1b 18:07:17Z đều VẮNG (W1-ACTIVE vắng + DECODE vắng, kiểm 2 lần cách nhau 5 s, đúng luật); solo bắt đầu 18:07:24Z; **W1-ACTIVE marker tạo 18:07:50Z, W1a mở 18:07:53Z, windows.md đăng 18:07:53Z** — tức cửa mở 36 s SAU lần kiểm gate cuối, 29 s SAU khi solo bắt đầu; solo chạy tới 18:09:49Z, hoàn toàn trong W1a từ 18:07:53Z. **Khác F-221-P1-1 về bản chất:** đợt 221 P1 kiểm gate, THẤY marker CÓ, vẫn chạy nối tiếp (lỗi cấu trúc lệnh); đợt này P1 kiểm đúng luật, cả hai lần đều VẮNG, cửa mở GIỮA CHỪNG — không có tín hiệu nào lúc kiểm gate báo trước được (windows.md chưa tồn tại lúc 18:07:12–17Z; T4 đăng cửa lúc 18:07:53Z). **Hậu quả:** kết quả solo vẫn đứng (xác định — render thật qua ffmpeg/render.js, 39/39 key hồi quy khớp 221 từng số bằng python ==, 0 diff; 4 case mới PASS ngay lần đầu đúng mô hình từng 0,1 dB) nên P1 **KHÔNG chạy lại** (chạy lại chỉ thêm tải, số không đổi được — cùng lý luận đợt 221); thiệt hại nếu có nằm ở phép đo yên attempt1 của T4 (nhiễu CPU trong cửa 18:07:53–18:09:49Z), không nằm ở số của P1. P1 ghi rõ để T10 phán (không tự kết luận mức độ). **Bài học rút ra (đề xuất cho T10/parent):** luật "kiểm gate 2 lần rồi chạy" không bảo vệ được khỏi cửa mở giữa chừng khi T4 đăng windows.md MUỘN (sau khi luồng khác đã bắt đầu việc nặng); cân nhắc quy định luồng nặng CHỜ windows.md của đợt xuất hiện trước khi chạy khối đầu tiên, hoặc T4 đăng cửa dự kiến trước khi mở marker.
- **Việc nặng KHÁC: 0 vi phạm.** Dry-run 213–222 (gate 2a 18:21:10Z + 2b 18:21:15Z VẮNG; chạy 18:21:22–18:22:00Z); test222 full + measure222 (gate 3a 18:22:13Z + 3b 18:22:18Z VẮNG; chạy 18:22:22–18:22:49Z); render 4 đường + frames ×3 (gate 4a 18:23:06Z + 4b 18:23:11Z VẮNG; chạy 18:23:21–18:24:17Z); e10 + xcheck (18:24:29–18:24:30Z, cùng khối gate 4); e10 re-run log (18:24:32Z, ~2 s); e11 (gate 5a 18:25:14Z + 5b 18:25:19Z VẮNG; viết script + chạy ~18:25:20–18:25:25Z — nhẹ, OLS 243 khung); tsc + vite + mirror (gate 6a 18:27:31Z + 6b 18:27:36Z VẮNG; chạy 18:27:43–18:28:35Z — TÁCH LỆNH RIÊNG, không nối gate-check với việc nặng — đã sửa lỗi cấu trúc F-221-P1-1).
- **Hoãn theo luật DECODE-MEASURING (o2)-218 — bằng chứng luật hoạt động (lần 4):** cờ `DECODE-MEASURING` (goal hidden_files) CÓ lúc kiểm 18:12:26Z (P3-222 đang đo decode, pass sau W1a) — P1 **HOÃN toàn bộ việc nặng và ghi** (chỉ làm việc nhẹ: đọc kiểm script measure222.mjs/e10-222.mjs/frames222.mjs/render222core.mjs/xcheck222.py + `node --check` — không render, không đo nặng, không ghi file) tới khi cờ gỡ (kiểm lại: vắng 18:20:52Z). Tổng thời gian hoãn ~8,5 phút; không ảnh hưởng hạn cờ (hạn cờ ~20:00Z).
- **Ghi nhẹ: 0 lần trong W1, 0 lần khi DECODE CÓ.** MỌI lần ghi (script e11-222.py, LIMITS/.done/paths này) đều sau khi W1a đóng (18:11:53Z) + DECODE gỡ (18:20:52Z) + kiểm gate tươi (gate 5a/5b cho e11; gate 7a/7b 18:29:49Z/18:29:54Z cho LIMITS) — không lặp lại F-220-P1-1 (ghi nhẹ trong W1a đợt 220) và đã sửa được lỗi đợt 221 ở khâu tsc/vite.
- **Chỉ đọc trong W1 (không vi phạm — tiền lệ F-220-T2-7):** đọc windows.md + md5 aggregate/code + kiểm marker lúc 18:10:07Z/18:10:51Z/18:11:06Z (trong W1a) — chỉ đọc, không ghi, không tải đo. (Việc kiểm md5 aggregate lúc 18:19:29Z đã giúp phát hiện viết lại/khôi phục — xem §0.1.)
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này.
- **Boot:** #164 chết ~17:16:28Z (trước khi P1 mở đợt); #165 sống từ đó (btime 1796058988 ổn định từ 18:00Z tới 18:29:54Z). Không reboot nào trong lúc P1 làm việc nặng.

## 7. File đổi (stage)

- `docs/PHASE9_ROUND222_P1_LIMITS.md` — file này.
- `server/render/src/test_audiomix_solo_222.js` — test dry-run mới (4 assert: Y/Y2/Z/Z2).
- Tổng batch P1: **2 entry / 2 đường dẫn / 2 file mới.** Không binary. Script đo + WAV đo + WAV đối chứng + WAV tầng 1 + log E10/E11 nằm trong `hidden_files/round222-p1/` (không stage): `scratch/{measure222.py, measure222.mjs, solo222.mjs, render222core.mjs, render222worklet.mjs, render222core-nonotch.mjs, render222stage1.mjs, frames222.mjs, frames222nonotch.mjs, frames222-stage1.mjs, xcheck222.py, e10-222.mjs, e11-222.py, grains222.mjs, phase222.mjs, halves222-nonotch.mjs, marks222.mjs}` (+ bản copy đổi tag không chạy: `f0jitter222.mjs`, `halves222-ss.mjs`, `glide222.py`, `tail222.py`, `tail222-nonotch.py`), `measure222-results.json`, `solo222-results.json`, `frames222.json`, `frames222-nonotch.json`, `frames222-stage1.json`, `e10-222.json`, `e10-222.log`, `e11-222.json`, `e11-222.log`, `ab222/*.wav` (12 file: ship/worklet/nonotch/stage1 × 3 clip), `media/*`, `out/*.mp4|*.wav`. (`grains222.mjs`/`phase222.mjs`/`halves222-nonotch.mjs`/`marks222.mjs` chỉ là bản copy đổi tag từ 221, KHÔNG chạy lại đợt này — WAV bit-identical nên E7/E8a/E9a/E9b không cần chạy lại; E10 chạy mới đã đủ + E11 chạy mới. R3 dùng từ `phase219.json` — WAV bit-identical, nối khung kiểm 243/243 khớp.)

## 8. Nợ / theo dõi / giao parent

- **Solo render ĐÃ XONG từ 213, 214–222 đo tiếp + mở rộng xong** (43/43 render, 47/47 dry-run) — không còn nợ solo. Mute thắng solo-OR cả hai chiều + track-volume ≡ clip-volume cả audio lẫn video track (A-217 clip, B-219 clip, C-220 clip; B-220 track, V-217 track, C-221 track, **A-222 track**) + solo giữ ramp keyframe cả 3 track audio (A-217, B-220, C-220) + video track (V-kfvol-218) + solo + pan + clip volume cùng lúc cả 3 track (A-219/220, B-221, C-220) + A+B solo + pan + clip volume (A-220, B-221) + pan trên video track (s-soloV-pan-220, s-soloV-panvol-221 — video inherit qua chung buildAudioChain) + C solo + pan +1 + clip volume (s-soloC-panvol-220) + **A+B solo + A pan −1 (s-soloAB-panA-222), C solo + pan +1 (s-soloC-pan+1-222), B solo + pan −1 + clip volume (s-soloB-panvol-1-222)**.
- **Gap voicefx 2,73 dB GIỮ NGUYÊN** (float == float với 220/221); cả hai đường dưới bar 3.
- **Nợ đuôi 8/24 GIỮ sang 223 với chẩn đoán MỚI (§3.4):** 16/24 do notch H3 có chủ ý (by design — không sửa); 8/24 đuôi dư do two-stage PSOLA, nay biết thêm: **(E11) ở thang khung, biên độ là yếu tố đơn lẻ mạnh nhất (r +0,628, R² 0,394) nhưng chỉ ~40% phương sai; pha liên-hạt thêm +0,015 R² — hiệu ứng pha là luật hồi quy nhìn qua lăng kính pha, không phải cơ chế độc lập; CHỮ KÝ H3 RIÊNG THEO CLIP (slope hạt −0,150/−0,321/−0,366, intercept −0,06/−1,59/−4,73); ~một nửa mất đuôi không giải thích được tuyến tính.** Hướng kiểm 223: **(E12) phân rã delta2 thang khung theo NỬA KHUNG + kiểm tương tác hInMed × R3s1; đo lại chữ ký theo clip (slope nửa đầu vs nửa sau riêng từng clip).** **KHÔNG kẹp depth** — đã chứng minh mọi hướng sửa đều tệ hơn.
- **F-222-P1-1: P1 tự báo 1 VI PHẠM (solo chồng W1a 18:07:53–18:09:49Z — cửa mở giữa chừng sau 2 lần kiểm gate đều VẮNG; khác bản chất F-221-P1-1; xem §6, chờ T10 phán).** Bài học rút ra: tách lệnh gate-check khỏi việc nặng (đã làm đúng đợt này cho tsc/vite); đề xuất thêm: chờ windows.md xuất hiện trước khối nặng đầu tiên. Ghi nhẹ: 0 lần trong W1, 0 lần khi DECODE CÓ (đã sửa được lỗi đợt 220). Hoãn DECODE đúng luật 1 lần (18:11–18:20Z, ~8,5 phút).
- **CỜ NGUỒN GỐC (§0.1): aggregate-220 + aggregate-221 bị viết lại rồi khôi phục trong lúc P1 làm việc (agg220 → 42.230 B/`708fef18` 18:08:36Z; agg221 → 51.576 B/`0258e7a2` 18:11:15Z; GAP → `d06e5d3b` 18:14:03Z; khôi phục 18:21:12Z + 18:25:19Z về đúng bản brief). AGENTS.md hiện có 3 bản ghi provenance mâu thuẫn nhau; P1 kiểm md5 4 thời điểm, trạng thái cuối khớp brief, (d)+(q) giống nhau ở cả hai bản §14.2-221 — công việc P1 không bị ảnh hưởng; các điểm mâu thuẫn còn lại ((j)/(k)/tổng điền sẵn/đợt sạch) KHÔNG thuộc quyết P1, giao T10/parent phán. T01-222 đã DỪNG khi nguồn đổi (theo mục AGENTS.md mới nhất) — GAP §149 có thể chưa viết.**
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi; giữ như 221).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở như 221.
- **(q) đợt 222 (tính từ aggregate-221 BẢN PARENT 49.381 B / `4e2d74e6`, theo §14.2 (n)/(r)-221 — KHÔNG dùng số lượt cron): parent-221 = 243; T10-222 trước 243 → sau 244; điều phối-222 = 245; parent-222 trước 245 → sau 246.**

## Verdict

**CHẤP NHẬN.** Solo 43/43 render + dry-run 47/47 (mở rộng thật — 4 case render mới + 4 assert dry-run mới, gồm A solo + track volume, A+B solo + A pan −1, C solo + pan +1, B solo + pan −1 + clip volume — đều đúng dự đoán từng 0,1 dB ngay lần chạy đầu, không đính chính ngưỡng); gap 2,73 dB không đổi (float == float với 220/221, 0 field diff trên 4 đường); nợ đuôi 8/24 đo lại y hệt 221 + thí nghiệm mới E11 cho kết luận HỖN HỢP NHƯNG PHÂN BIỆT RÕ: **biên độ là yếu tố đơn lẻ mạnh nhất (r +0,628, R² 0,394, beta\* +0,57) nhưng chỉ ~40% phương sai delta2 thang khung; pha liên-hạt thêm gần như không gì (+0,015 R²) — hiệu ứng pha là luật hồi quy nhìn qua lăng kính pha, không phải cơ chế độc lập; CHỮ KÝ H3 RIÊNG THEO CLIP (slope hạt −0,150/−0,321/−0,366); ~một nửa mất đuôi không giải thích được tuyến tính** — giữ nợ sang 223 với chẩn đoán tinh chỉnh thay vì sửa mò; không đổi code ship; tsc 0 lỗi, vite build PASS, mirror 427/6/0. **GHI NHẬN CHO T10/PARENT XÁC NHẬN: F-222-P1-1 — P1 tự báo 1 VI PHẠM (solo chồng W1a 18:07:53–18:09:49Z, cửa mở giữa chừng sau 2 lần kiểm gate đều VẮNG — chờ T10 phán) + aggregate-220/221 bị viết lại rồi khôi phục trong lúc làm việc (trạng thái cuối khớp brief; (d)+(q) giống nhau ở cả hai bản; giao T10/parent phán các điểm mâu thuẫn còn lại) + boot đo là #165 (không phải #164) + (q) P1-222: T10-222 243→244 / điều phối 245 / parent-222 245→246.**
