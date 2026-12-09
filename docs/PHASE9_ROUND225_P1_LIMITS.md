# PHASE 9 — ROUND 225 — P1 (RENDER) — LIMITS

- **Đợt:** 225 (Editing Core — Audio Mixer, đợt thứ 35 theo hướng mới; cron run 238, boot #169 → **#170 sau reboot 03:19:50Z giữa lúc mở đợt**).
- **Luồng:** P1 (render).
- **Nhiệm vụ theo brief:** (1) E14 — đo TRỰC TIẾP waveform từng hạt ở #10/#177/#239 để xác định nguyên nhân mất đuôi PSOLA, hoặc đóng nợ bằng chẩn đoán; (2) probe ffmpeg cho F-224-P1-1 (trackVolA merged vol −6,02 dB); (3) solo render + dry-run đợt 225 (55/55 + 59/59 theo đà +4/đợt); (4) tsc, vite build, test liên quan; sửa xung đột file chung nếu có.
- **Kết luận ngắn:** **CHẤP NHẬN.** Solo **55/55** render + dry-run **59/59** (4 case render mới + 4 assert dry-run mới; riêng case BC-panvolC đính chính cửa sổ assert 1 lần theo mô hình đúng — xem §2); **F-224-P1-1 ĐÃ GIẢI QUYẾT: KHÔNG PHẢI ANOMALY** — probe quyết định đo A −42,2 dB = đúng mô hình cộng dồn (clip 0.5 × track 0.5 = 0.25, −12,04 dB; amix 2 input −6,02 dB); số −36,1 dB ở đợt 224 là đúng vì spec solo đó KHÔNG có clip vol (chỉ track vol) — lỗi mô hình ở §8-224, không phải lỗi sản phẩm; probe ffmpeg thô xác nhận từng hệ số đúng tới 0,01 dB (xem §8); gap 2,73 dB không đổi (float == float với 220/221/222/223/224); **E14 ÂM TÍNH CẢ BA TIÊU CHÍ GHI TRƯỚC** — sóng-hình/pha từng hạt KHÔNG phân biệt đuôi dư với rest (xem §3); **ĐÓNG NỢ ĐUÔI 8/24 PSOLA bằng chẩn đoán** (không còn hướng đo từng hạt nào chưa thử: E7–E14); không đổi code ship; tsc 0 lỗi, vite build PASS, mirror 427/6/0.

## §0. Nguồn + xuất xứ (đọc trước mọi số)

- **5 nguồn đã kiểm md5 TRƯỚC KHI VIẾT file nào** (03:25:30Z, lúc mở lượt — sau reboot sang #170) và **kiểm LẠI trước khi viết LIMITS này** (03:57:40Z): aggregate-220 = 40.370 B / `82e10b4b`; aggregate-221 = 49.381 B / `4e2d74e6`; aggregate-222 = 47.705 B / `1f78e6ba`; aggregate-223 = 58.614 B / `33caa827`; aggregate-224 = 59.224 B / `b9a1833b` (§14.2-224 của parent) — cả hai lần đều khớp brief. GAP ở lần kiểm đầu = 1.526.656 B / `31b740e3` (khớp brief); **ở lần kiểm lại GAP = 1.540.043 B / `da0ecc2e`** — đổi lúc **03:43:37Z do T01-225 viết §152 (Đợt 224) — HỢP LỆ, đúng nhiệm vụ (t)-224.** P1 đã đọc toàn bộ §152 và đối chiếu: §152 trích đúng §14.2-224 bản parent (59.224 B / `b9a1833b`, 20 bullet, đợt sạch thứ 19, tổng điền sẵn CHƯA NGÃ NGŨ 28 hoặc 29, parent-224 = 254, ENOSPC 71 → 72, DECODE 2 → 3, ngưỡng CHƯA NGÃ NGŨ, (q) 251→252/253/253→254) và ghi đúng sóng lật thứ 5 (03:16:32Z) + thư mục giả `round224-parent-verify/` + survey #170 (boot_id `460e2ba4-6d7e-4370-bf6e-b16fb752265e`). GAP sau §152 chấp nhận làm nguồn từ đây.
- **MEMORY.md BỊ CẮT LẠI trong lượt P1 (~03:55Z):** 33.945 B / `3105a40a` → **15.579 B / `e1d389f4`** (mất các mục đợt 219–224, theo diff hệ thống báo). P1 KHÔNG dùng MEMORY.md làm nguồn quyết và KHÔNG chạm vào file này — ghi nhận để parent xử lý (tiền lệ cắt 01:00:56Z đợt 224).
- **KHÔNG trích dẫn** (q)/(r) bản giả aggregate-223 (57.990 B / `a9bc9b57`), **KHÔNG dùng** mục Đợt 222/223 trong MEMORY.md hiện tại, **KHÔNG dùng** thư mục `round222-parent-verify/`, `round223-parent-verify/` hay **`round224-parent-verify/`** (thư mục GIẢ tạo 03:16Z — chứa kk224-count.py/xcheck + PARENT-NOTE.md + my142-224.md = bản §14.2 giả mạo danh hồ sơ parent; giữ làm bằng chứng, KHÔNG dùng làm nguồn), **KHÔNG dùng** `muse.db` làm nguồn quyết. Mọi quyết đứng trích từ §14.2-224 bản parent (59.224 B, 20 bullet (a)–(t)) và GAP §152.
- **Boot #170 suốt lượt đo** (`uptime -s` = 2026-12-01 03:19:50; btime 1796095190; boot_id `460e2ba4-6d7e-4370-bf6e-b16fb752265e` theo survey T01-225 trong §152). **#169 chết ~03:19:50Z (sống 7.271 s = 2h01m11s), KHÔNG BAO GIỜ được xác nhận chính thức** (không có survey T01 trong đời #169). Mọi đo đạc của P1 đều trên #170; không có reboot nào trong lượt P1 (btime không đổi 03:25Z → 03:57Z).
- **(q) Chuỗi đếm theo brief + GAP §152:** T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 trước 256 → sau 257 (parent quyết lúc đóng).

## §1. Solo render — 55/55 PASS (51 hồi quy + 4 mới)

- **Chạy:** `node scratch/solo225.mjs` — lần 1: 54/55 (BC-panvolC FAIL do cửa sổ assert sai — xem §2); sửa assert, chạy lại toàn bộ: **`== solo225: 55 pass, 0 fail ==`** (~173 s).
- **Hồi quy:** 51 key chung với solo224-results.json **== từng số, 0 diff** (so bằng Python trên file JSON).
- **4 case mới (đều PASS, đúng dự đoán từng 0,1 dB):**

| Case | Dự đoán | Đo được |
|---|---|---|
| s-soloAC-clipVolTrackVolA (A+C solo + A clip vol 0.5 + TRACK A vol 0.5 — PROBE F-224-P1-1) | A −42,2 (mô hình) HOẶC −36,1 (anomaly); C −30,1 cả hai; B tắt | **A −42,2/−42,2 → MODEL**; C −30,1/−30,1; B ≤ −119,5 |
| s-soloAB-trackVolA (A+B solo + TRACK A vol 0.5) | A −36,1 cả hai; B −30,1 cả hai; C tắt | A −36,1/−36,1; B −30,1/−30,1; C ≤ −133,3 |
| s-soloBC-panvolC (B+C solo + C pan +1 + clip vol 0.5) | C chỉ R 2200 −36,1; L 1760 tắt; B −30,1 cả hai; A tắt | B −30,1/−30,1; C 2200R −36,2 / 1760L −129,0; A ≤ −125,5 |
| s-soloAC-panvolA (A+C solo + A pan −1 + clip vol 0.5) | A chỉ L 440 −36,1; R 660 tắt; C −30,1 cả hai; B tắt | A 440L −36,2 / 660R −119,9; C −30,2/−30,1; B ≤ −127,6 |

- **PROBE F-224-P1-1 — KẾT LUẬN (xem §8):** A đo −42,2 dB = −24,1 − 12,04 (merged vol 0.25) − 6,02 (amix 2 input) — **đúng mô hình cộng dồn từng 0,1 dB**. Không có anomaly. Số −36,1 dB ở solo224 là đúng vì spec solo224 KHÔNG có clip vol (chỉ track vol 0.5 → merged 0.5 → −24,1 − 6,02 − 6,02 = −36,1). Mô hình −42,2 dB trong §8-224 đã nhập nhầm clip vol 0.5 từ spec dry-run (nơi clip A có volume 0.5 hardcode) sang spec solo render.

## §2. Dry-run — 59/59 (11/11 đợt 213 + 4/4 × 12 đợt 214–225)

- **Chạy:** `test_audiomix_solo_213.js`–`test_audiomix_solo_225.js` (**59/59**) + `test_audiomix_pan_212.js` (**28/28**) + `test_ducking.js` (**15/15**) + `audiomix.js` self-test (đủ 8 dòng như đợt 222).
- **File mới đợt này:** `server/render/src/test_audiomix_solo_225.js` (4 assert: Y, Y2, Z, Z2 — xem dưới).
- **Đính chính assert BC-panvolC (lần chạy solo đầu 54/55, 1 fail — lỗi assert, KHÔNG phải lỗi sản phẩm):** assert ban đầu kỳ vọng C 2200R trong (−33,−27) ≈ −30,1 (quên trừ amix −6,02 cho 2 input solo). Đo thật −36,2 = −24,1 − 6,02 (clip vol) − 6,02 (amix) — đúng mô hình. Sửa cửa sổ thành (−39,−33) + sửa comment dự đoán, chạy lại toàn bộ solo **55/55 PASS**. Cùng họ lỗi với assert X đợt 224 (quên một hệ số trong mô hình dự đoán); bài học đứng: mọi dự đoán solo nhiều track phải cộng đủ amix (inputs=N chuẩn hoá −20·log10(N) dB, N=2 → −6,02).
- **4 assert 225 (chạy đầu 4/4 PASS, không đính chính):** Y (A+C solo + A clip+track vol: inputs=2, vol=0.5=0, **vol=0.25=1**, pan−1=1, pan+1=0); Y2 (B+C solo + C pan+1 + clip vol: inputs=2, vol=0.5=1, pan+1=2, pan−1=0); Z (A+B solo + track A vol: inputs=2, vol=0.5=0, **vol=0.25=1**, pan+1=1, pan−1=0); Z2 (A+C solo + A pan−1 + clip vol: inputs=2, vol=0.5=1, pan−1=2, pan+1=0).

## §3. E14 — thí nghiệm chính: waveform từng hạt ở #10/#177/#239 (ÂM TÍNH CẢ BA TIÊU CHÍ — ĐÓNG NỢ)

- **Nợ:** đuôi PSOLA 8/24 (§3.4 LIMITS 223; E12+E13 đều âm tính). **Hướng:** (k)-224 — đo trực tiếp waveform từng hạt ở #10/#177/#239. **Không sửa code ship.**
- **Phương pháp (mới so với E7/E10/E13):** miền THỜI GIAN, từng hạt, cùng lưới hạt (tâm cách nhau T0, f0 cố định của khung) trên đúng 243 khung frames225 (tái tạo, == frames224): (a) ρ_a — tương quan sóng-hình input→ship: 1 chu kỳ input (dài T0) kéo giãn tuyến tính 2× so với 1 chu kỳ output ship (dài 2·T0, tâm hạt + lagS), tương quan chuẩn hoá trọng số Hann; (b) ρ_b — tương quan sóng-hình stage1→nonotch: chu kỳ stage1 (T0·√2) kéo giãn √2× so với chu kỳ nonotch (2·T0) — cô lập TẦNG 2; (c) RMS ratio từng hạt; (d) độ kết dính pha trong khung R_out = |mean(exp(i·φrel_N))| trên các hạt (φrel_N lấy từ e10-225.json), R_in làm đối chứng; (e) autopsy 3 khung tệ nhất (#10/#177/#239, Y = −19,91/−19,46/−20,38 theo E13) + 3 khung rest đối chứng cùng clip (#9, #178, #238) với bảng từng hạt đầy đủ + best-lag tìm lag tối ưu ρ_a trong ±T0t/4. Script `scratch/e14-225.mjs` (kết quả `e14-225.json`, log `e14-225.log`).
- **Kết quả pooled (trung vị từng khung):**

| Đo | Đuôi dư (n=8) | Còn lại (n=235) | Chênh | Tiêu chí | Kết quả |
|---|---|---|---|---|---|
| ρ_a (input→ship) | −0,040 | −0,036 | −0,004 | < −0,10 | **KHÔNG ĐẠT** |
| ρ_b (stage1→nonotch) | 0,010 | 0,021 | −0,011 | < −0,10 | **KHÔNG ĐẠT** |
| R_out (φrel nonotch) | 0,365 | 0,514 | −0,149 | < −0,15 | **KHÔNG ĐẠT** (thiếu 0,001) |
| R_in (đối chứng) | 0,774 | 0,647 | +0,127 | ≈ trong 0,05 | **KHÔNG ĐẠT** (đối chứng cũng lệch) |
| rmsA (ship/in) | 0,790 | 0,780 | +0,010 | — | tương đương |
| rmsB (nonotch/stage1) | 0,898 | 0,888 | +0,010 | — | tương đương |

- **Tương quan thang hạt (Pearson):** r(ρ_a, dN) đuôi −0,014 (n=123) / rest −0,018 (n=4309); r(ρ_b, delta2) đuôi −0,049 / rest −0,047 — **≈ 0 cả hai nhóm: tương quan sóng-hình KHÔNG dự báo mất H3**.
- **Autopsy 3 khung tệ nhất:**
  - **#10** (haidang, t=1,80, f0in=189,9, dH3 khung −15,15, R_out=0,015 — gần như không kết dính pha): hIn tăng −0,7 → 19,4 (hạt 0–6) rồi sập xuống −21,3 (hạt 11–15) — biên voiced mạnh TRONG khung; dN âm nặng đúng chỗ hIn cao (hạt 3–7: −20,9…−12,6) và dương chỗ hIn thấp (hạt 12–17: +15,5…+18,6) — **luật hồi quy E10 thấy trực tiếp từng hạt** (hạt mạnh mất, hạt yếu được). ρ_a từng hạt −0,82…+0,85 (phân tán, không theo dN); best-lag ρ tối đa 0,14–0,88, lag rải rác −127…+127 mẫu, không có lag hệ thống.
  - **#177** (quangson, t=1,00, f0in=142,4, dH3 −19,45, R_out=0,311): dN âm đều mọi hạt (−1,5…−10,5), hIn dương vừa (2,1–16,7); φrelN XEN KẼ ~±2,5 rad từng hạt (+1,61/−2,53/+1,76/−2,60/…) — nhưng mẫu đối chứng #9 cũng xen kẽ tương tự → không đặc thù đuôi.
  - **#239** (quangson, t=9,55, f0in=128,6, dH3 −24,90, R_out=0,197): dN âm hạt mạnh (0–7: −4,5…−14,2), dương hạt yếu (8–11: +1,7…+7,2) — lại luật E10.
  - **Đối chứng:** #9 (haidang, R_out=0,702) ρ_a med −0,032 ≈ đuôi; #178 (quangson, R_out=0,363) ρ_a med 0,119; #238 (quangson, dH3 khung −17,74 nhưng nonotch > −10 nên KHÔNG thuộc đuôi dư, R_out=0,157) ρ_a med 0,004 — R_out thấp cũng xuất hiện ở rest (0,157/0,363), không tách được đuôi.
- **Hạn chế của phép đo (ghi trung thực):** ρ_a/ρ_b ≈ 0 ở CẢ đuôi lẫn rest (med −0,04…+0,02) — chu kỳ output là chồng chập OLA của 2 hạt tổng hợp kề nhau, không phải bản sao của một chu kỳ input, nên tương quan chu kỳ-kéo-giãn KHÔNG đo được "giữ sóng-hình" như thiết kế ban đầu; best-lag cũng không cứu được (ρ tối đa vẫn chỉ 0,2–0,5 ở đa số hạt, cả đuôi lẫn rest). Vì vậy (W)/(S2) chỉ kiểm được KHẢ NĂNG PHÂN BIỆT đuôi/rest — và kết quả là KHÔNG phân biệt được. Đây là giới hạn của phép đo, không phải bằng chứng cho cơ chế.
- **Kết luận E14:** cả ba tiêu chí ghi trước đều KHÔNG ĐẠT ((C) sát ngưỡng nhất: thiếu 0,001, và đối chứng R_in cũng lệch +0,127 nên không đủ điều kiện kết luận xáo pha). Sóng-hình/pha từng hạt KHÔNG giải thích được mất đuôi. **ĐÓNG NỢ ĐUÔI 8/24 PSOLA bằng chẩn đoán:** sau E7 (H3 từng hạt), E10 (delta2 + φrel từng hạt), E12 (nửa khung), E13 (R3-nửa + hạt-mạnh), E14 (waveform + kết dính pha từng hạt) — mọi hướng đo từng hạt đều âm tính; luật hồi quy E10 (hạt H3 mạnh mất, hạt yếu được; tầng 2 kéo H3 về chữ ký riêng) vẫn là mô tả tốt nhất và được autopsy #10/#177/#239 xác nhận trực tiếp. Mất đuôi là hiệu ứng chồng chập thang khung của OLA tầng 2 (giới hạn đã biết của PSOLA hai tầng), giới hạn trong 8/243 khung (3,3%), H3 tối đa −20 dB, notch hồi phục 16/24 — **không còn hướng đo từng hạt nào chưa thử; KHÔNG đề xuất đuổi thêm ở các đợt sau** (chỉ theo dõi trong đo thường lệ nếu số đuôi đổi).

## §4. Gap voicefx — 2,73 dB KHÔNG ĐỔI (float == float)

- **Render 4 đường** (gate 4a/4b 03:50:14Z/03:50:17Z): core ship 225 = ship 205 từng byte (haidang `15461234…`, maianh `9caa2306…`, quangson `240efb77…`); worklet 225 = ship 204 từng byte (`cb320fed…`, `4383dfca…`, `f4fdaa6f…`); nonotch (`dafbbe8b…`, `54a188de…`, `f4f1d674…`); stage1 (`5b299bf6…`, `3edf29e7…`, `70edf961…`) — md5 y hệt 224.
- **Frames:** gap maianh **2,729249441224084** / pooled **0,8432726227599896** — float == float với 220/221/222/223/224 (xcheck225.py: 0 field diff ship+worklet/nonotch/stage1 trên 243 khung × 4 đường so với frames220; pooled/byClip chỉ khác tên key `225` vs `220`, mọi giá trị số ==).
- **Đuôi tái xác minh:** coreShip dH3 < −10: **24/243**; nonotch: **9/243**; stage1 riêng: **6/243** — y hệt 224. TailIdx 8 khung [10, 24, 37, 176, 177, 213, 218, 239] không đổi; notch hồi phục 16/24.
- **e10-225 == e10-224 (JSON ==); halves225 == halves224 (JSON ==); e13-225 == e13-224 (JSON ==)** — M1 R²=0,394; M1h=0,376; M13=0,401; max R² (M7/M8/M9, M10/M12) = 0,396/0,400 < 0,426.

## §5. Hồi quy measure — 21/21 == 224

- `measure225.mjs` (gate 3a/3b 03:48:56Z/03:49:00Z): `measure225 == measure224: True` (21 key). s0 −27,11/−27,13; s1/s2 −33,13/−33,15; s3 ramp 8,2 dB; p−1/p+1; p±05 LR ±7,66–7,70; m0 −22,13; m−05 −22,83/−30,46; m+1 R −22,14 — tất cả y hệt 224.

## §6. Hồi quy code — tsc 0, vite PASS, mirror 427/6/0, md5 không đổi

- `npx tsc --noEmit` (apps/web): **0 lỗi** (exit 0).
- `npx vite build` (apps/web): **PASS, 13,97 s**; bundle `index-B1Jbdgz2.js` md5 **`15532c1a`** — y hệt 224.
- Mirror (`packages/video-spec/scripts/check-video-spec-mirror.mjs`): **427 pass, 6 known, 0 fail**.
- **Md5 code ship không đổi so với 224:** `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00`, `psola.ts 0f04ed9d` (apps/web/src/lib/), `psolaWorkletSource.ts c31e0b52` (apps/web/src/lib/).
- **Không sửa code ship đợt này** (chỉ thêm file test mới `test_audiomix_solo_225.js` + sửa assert BC-panvolC trong `solo225.mjs` + script thí nghiệm mới `e14-225.mjs`/`probe225.mjs` trong hidden_files).

## §7. Nhật ký gate W1 + DECODE (kiểm 2 lần liên tiếp, tách lệnh, trước mọi khối nặng)

| Khối | Gate | Thời gian (Z) | Kết quả |
|---|---|---|---|
| Mở lượt / solo | 0a / 0b | 03:32:15 / 03:32:21 | Vắng cả hai cờ. Boot #170. |
| Solo (chạy lại) | 1a / 1b | 03:37:38 / 03:37:48 | Vắng cả hai cờ. |
| Solo (chạy lại lần 2) | 1c / 1d | 03:43:00 / 03:43:04 | Vắng cả hai cờ. |
| Dry-run + test | 2a / 2b | 03:46:14 / 03:46:18 | Vắng cả hai cờ. |
| measure225 | 3a / 3b | 03:48:56 / 03:49:00 | Vắng cả hai cờ. |
| Render 4 đường + frames | 4a / 4b | 03:50:14 / 03:50:17 | Vắng cả hai cờ. |
| e10 + xcheck + halves + tail + e13 | 4c / 4d | 03:50:35 / 03:50:38 | Vắng cả hai cờ. |
| E14 (chạy lần 1) | 5a / 5b | 03:53:00 / 03:53:03 | Vắng cả hai cờ. |
| Probe225 | 6a / 6b | 03:55:21 / 03:55:36 | Vắng cả hai cờ. |
| tsc + vite + mirror | 7a / 7b | 03:56:24 / 03:56:28 | Vắng cả hai cờ. |
| Viết LIMITS + .done + paths | 8a / 8b | 03:58:57 / 03:59:02 | Vắng cả hai cờ. Boot #170. |

- **W1: 0 vi phạm.** Không lần kiểm nào thấy W1-ACTIVE (mọi việc nặng đều chạy ngoài cửa; ghi log chỉ ngoài cửa W1 theo lệnh mới từ đợt 225).
- **DECODE: 0 lần hoãn, 0 vi phạm.** Không lần kiểm nào thấy DECODE-MEASURING trong lượt P1; mọi ghi đều sau khi kiểm marker tươi trong cùng đợt kiểm. Lần chạy E14 đầu bị lỗi cú pháp (khai báo trùng `stat`, sửa và chạy lại — không phải vi phạm gate).
- **Ghi chú thao tác:** lần chạy probe225 đầu fail vì measure225.py yêu cầu WAV stereo mà probe xuất mono — sửa probe thêm `-ac 2`, chạy lại PASS (không phải lỗi sản phẩm).

## §8. Finding mới, giới hạn, nợ sang đợt 226

- **F-224-P1-1 — ĐÃ GIẢI QUYẾT (ĐÓNG):** hai bằng chứng độc lập đều khớp mô hình cộng dồn: (1) solo render probe s-soloAC-clipVolTrackVolA đo A −42,2 dB = −24,1 − 12,04 − 6,02 (clip 0.5 × track 0.5 gộp thành volume=0.25 + amix 2 input); (2) probe ffmpeg thô (`probe225.mjs`): amix inputs=2 = **−6,02 dB đúng** (G1−G0), volume=0.25 = **−12,04 dB đúng** (G3−G0), gộp + amix = **−18,06 dB đúng** (G2−G0) — khớp kỳ vọng tới 0,01 dB. **Kết luận:** không có anomaly; §8-224 đã nhập nhầm clip vol 0.5 từ spec dry-run sang spec solo render (spec solo224 không có clip vol). **Phát hiện phụ từ probe:** amix vẫn đếm cả input CÂM trong chuẩn hoá (G4−G3 = −6,02 dB — input 660Hz volume=0 vẫn bị chia 2); builder loại track bị mask khỏi amix hoàn toàn (inputs=2 ở dry-run) nên trường hợp này không xảy ra trong builder — ghi nhận, không cần sửa.
- **F-225-P1-1 (MỚI — lỗi assert, không phải lỗi sản phẩm):** cửa sổ verdict case s-soloBC-panvolC quên trừ amix −6,02 (2 input solo) — đo thật −36,2 dB đúng mô hình. Đã đính chính cửa sổ thành (−39,−33) + chạy lại toàn bộ solo 55/55. Cùng họ lỗi với assert X đợt 224.
- **F-225-P1-2 (MỚI — kỷ luật gate, ghi nhận):** E14 lần chạy đầu lỗi cú pháp (khai báo trùng hàm `stat` trong cùng file — do viết script mới dài) và autopsy crash vì `r.paths` trên row đã tính (không có `paths`) — cả hai đều là lỗi script thí nghiệm, đã sửa và chạy lại, không ảnh hưởng số đo (phần pooled đã chạy xong trước crash và được giữ nguyên khi chạy lại). Bài học: script thí nghiệm mới phải chạy thử khô trên 1 khung trước khi chạy pooled.
- **Giới hạn đứng:** (1) E14 âm tính — đuôi 8/24 đã ĐÓNG bằng chẩn đoán (xem §3); luật E10 vẫn là mô tả tốt nhất. (2) Solo/dry-run chỉ đo tone sine + clip vol/pan/track vol — chưa đo keyframe vol + track vol cùng lúc, chưa đo ducking + solo cùng lúc. (3) N11b / sampler v2 / ENOSPC / OUTAGE / CA / boot — không thuộc P1, xem luồng khác. (4) P1 không sửa code ship đợt này; mọi số trên là đo lại + thí nghiệm.
- **Nợ sang 226 (P1):** (a) KHÔNG CÒN nợ đuôi PSOLA (đã đóng — xem §3); (b) theo dõi thường lệ: tailIdx 8 khung + gap 2,73 dB + solo/dry-run hồi quy; (c) nếu đợt sau đổi code psola/audiomix/render — chạy lại toàn bộ pipeline P1 (solo + measure + frames + e10) để bắt regression.

## §9. Verdict

**CHẤP NHẬN.** Solo 55/55 + dry-run 59/59 + gap 2,73 dB không đổi + measure 21/21 + tsc/vite/mirror xanh + md5 code không đổi. E14 âm tính nhưng là kết quả đo thật, có tiêu chí ghi trước, không ép kết luận — đúng vai trò thí nghiệm; nợ đuôi 8/24 ĐÓNG bằng chẩn đoán có căn cứ (E7–E14). F-224-P1-1 ĐÓNG (không phải bug). Không đổi code ship.

---

- **(q) Chuỗi đếm (theo brief + GAP §152):** T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 trước 256 → sau 257.
- **Giao phẩm đợt 225 (P1):** `docs/PHASE9_ROUND225_P1_LIMITS.md` (file này) + `server/render/src/test_audiomix_solo_225.js` (file test mới). Xem paths `phase9-round225-p1.txt` (2 entry).
- **KHÔNG PUSH** (chỉ stage; user tự push sau từ main chat).
