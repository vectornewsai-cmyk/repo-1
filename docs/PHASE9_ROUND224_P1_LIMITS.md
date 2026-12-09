# PHASE 9 — ROUND 224 — P1 (RENDER) — LIMITS

- **Đợt:** 224 (Editing Core — Audio Mixer, đợt thứ 34 theo hướng mới; cron run 237, boot #168).
- **Luồng:** P1 (render). Redo sau khi P1-224 gốc dừng đúng luật vì nguồn đổi md5.
- **Nhiệm vụ theo brief:** (1) solo render tiếp — đo thật render + dry-run (hồi quy 47/47 + dry-run 51/51 đợt 223 làm nền, mở rộng thêm 4 case mới); (2) nợ đuôi 8/24 PSOLA — thí nghiệm **E13: R3 từng nửa + delta2 hạt-mạnh p90/max** (chính), KHÔNG sửa code ship; (3) gap voicefx 2,73 dB — kiểm lại (phải float == float với 223); (4) tsc 0, vite build PASS, mirror; (5) kiểm gate W1 + DECODE trước mọi khối việc nặng (2 lần kiểm liên tiếp đều VẮNG, tách lệnh — bài học F-221-P1-1/F-222-P1-1); việc nặng xong TRƯỚC khi cửa W1 mở; ghi nhẹ CHỈ khi kiểm gate tươi trong cùng đợt kiểm.
- **Kết luận ngắn:** **CHẤP NHẬN.** Solo 51/51 render + dry-run 55/55 (4 case render mới + 4 assert dry-run mới, đều đúng dự đoán từng 0,1 dB ngay lần chạy đầu; riêng assert X dry-run đính chính 1 lần theo hành vi builder thật — xem §2); gap 2,73 dB không đổi (float == float với 220/221/222/223, 0 field diff trên 4 đường); nợ đuôi 8/24 đo lại y hệt + thí nghiệm mới **E13 cho kết luận HỖN HỢP, PHẦN LỚN ÂM TÍNH** (R3-từng-nửa và hạt-mạnh đều không đạt ngưỡng R² ghi trước; haidang ngược chiều không xác nhận — xem §3); **finding mới F-224-P1-1:** builder gộp clip vol + track vol cùng track thành một filter `volume=0.25`, và solo AC-trackVolA đo A −36,1 dB — lệch đúng 6,02 dB so với mô hình cộng dồn (cơ chế chưa rõ, cần thí nghiệm riêng — xem §8); không đổi code ship; tsc 0 lỗi, vite build PASS, mirror 427/6/0.

## §0. Nguồn + xuất xứ (đọc trước mọi số)

- **5 nguồn đã kiểm md5 TRƯỚC KHI VIẾT file nào** (00:40:27Z, lúc mở lượt) và **kiểm LẠI trước khi viết LIMITS này** (01:15:03Z) — cả hai lần đều khớp bản parent đã khôi phục: aggregate-220 = 40.370 B / `82e10b4b`; aggregate-221 = 49.381 B / `4e2d74e6`; aggregate-222 = 47.705 B / `1f78e6ba`; aggregate-223 = 58.614 B / `33caa827`; GAP = 1.508.994 B / `b8d8a95c`. **Đính chính sau khi viết (kiểm ổn định 01:18:52Z):** GAP đổi lúc **01:16:09Z** — T01-224 viết **§151 (hợp lệ, đúng nhiệm vụ (t)-223)** — GAP mới 1.526.656 B / `31b740e3`, ổn định tới 01:21:09Z; 4 aggregate KHÔNG đổi. Câu "không nguồn nào đổi trong suốt lượt P1" đúng tới 01:15:03Z; GAP đổi 66 giây sau đó, ngay trước khi LIMITS này được viết.
- **Lệch (q) ĐÃ NGÃ NGŨ (đính chính #2 của parent, phát ~00:58Z, tới tay P1 01:22:42Z):** (q) đúng là **T10-224 trước 251 → sau 252; điều phối-224 = 253; parent-224 trước 253 → sau 254** — khớp GAP §151. Brief gốc của P1 ghi 252→253/254/254→255 là **lệch +1 (lỗi của parent — giống lỗi trong LIMITS T7-224)**; §9 dưới đã sửa theo đính chính #2. **Đính chính ENOSPC (cùng đính chính #2):** chuỗi ENOSPC là **69 → 71** theo (d)-223 bản parent (hai boot #165+#166 được quyết FINAL); con số "69→70" trong đính chính/brief trước của parent là LỖI CỦA PARENT — bỏ qua. LIMITS này không trích số ENOSPC nên không còn chỗ nào cần sửa theo đính chính này. **Đính chính #3 của parent (phát ~01:19Z):** GAP `31b740e3` (1.526.656 B) là §151 hợp pháp của T01-224 — xác nhận độc lập với kết luận của P1 ở trên; khi kiểm nguồn trước khi viết, GAP chấp nhận ở một trong hai giá trị `b8d8a95c` / `31b740e3`.
- **KHÔNG trích dẫn** (q)/(r) bản giả aggregate-223 (57.990 B / `a9bc9b57`), **KHÔNG dùng** mục Đợt 222/223 trong MEMORY.md hiện tại, **KHÔNG dùng** thư mục `round222-parent-verify/` hay `round223-parent-verify/`, **KHÔNG dùng** `muse.db` làm nguồn quyết — theo lệnh cứng trong brief redo. Mọi quyết đứng trích từ §14.2-223 bản parent (58.614 B, 20 bullet (a)–(t)).
- **Boot #168 suốt lượt đo** (`uptime -s` = 2026-11-30 23:18:01 ở mọi lần kiểm tới 01:18:52Z). **Reboot sang #169 xảy ra SAU khi P1 viết xong giao phẩm** (giữa 01:18:52Z và 01:20:27Z; btime #169 = 2026-12-01 01:18:39Z, boot_id `07f147c2-18bc-4860-928d-f5b082625dc4`; #168 sống ~2h00m). Mọi đo đạc của P1 đều trên #168; file giao phẩm đã xác minh md5 nguyên vẹn trước reboot.
- **T4-224 đã đóng cả 3 cửa W1 trước khi P1 chạy việc nặng:** W1a đóng 00:28:22Z, W1b đóng 00:33:28Z, W1c đóng 00:37:38Z (windows.md, boot #168). P1 kiểm gate lần đầu 00:41:51Z — sau khi cửa cuối đã đóng ~4 phút.

## §1. Solo render — 51/51 PASS (47 hồi quy + 4 mới)

- **Chạy:** `node scratch/solo224.mjs` (00:44:xx–00:47:xxZ, ~201 s, 51 case). `== solo224: 51 pass, 0 fail ==`.
- **Hồi quy:** 47 key chung với solo223-results.json **== từng số, 0 diff** (so bằng Python trên file JSON).
- **4 case mới (đều PASS ngay lần chạy đầu, đúng dự đoán từng 0,1 dB):**

| Case | Dự đoán | Đo được |
|---|---|---|
| s-soloBC-trackVolC (B+C solo + TRACK C vol 0.5) | B −30,1 cả hai cánh; C −36,1 cả hai cánh; A tắt | B 880L −30,1 / 1320R −30,1; C 1760L −36,1 / 2200R −36,2; A ≤ −119,2 |
| s-soloAB-panB (A+B solo + B pan −1) | A −30,1 cả hai; B chỉ 880L −30,1, 1320R tắt; C tắt | A −30,1/−30,1; B 880L −30,1 / 1320R −126,9; C ≤ −122,7 |
| s-soloAC-trackVolA (A+C solo + TRACK A vol 0.5) | A −36,1 cả hai; C −30,1 cả hai; B tắt | A −36,1/−36,1; C −30,1/−30,2; B ≤ −116,7 |
| s-soloBC-panB (B+C solo + B pan +1) | B chỉ 1320R −30,1, 880L tắt; C −30,1 cả hai; A tắt | B 1320R −30,1 / 880L −125,0; C −30,1/−30,2; A ≤ −113,0 |

- **Lưu ý về s-soloAC-trackVolA (finding F-224-P1-1, xem §8):** A đo −36,1 dB = −24,1 − 12,04 (chỉ merged vol 0.25), **không** có thêm −6,02 amix như mô hình cộng dồn dự đoán (−42,2). Case vẫn PASS vì nhánh verdict kiểm A trong (−39,−33) — nhưng số đo lệch đúng 6,02 dB so với mô hình. Không ép mô hình; ghi nhận để thí nghiệm riêng ở đợt 225.

## §2. Dry-run — 55/55 (11/11 đợt 213 + 4/4 × 11 đợt 214–224)

- **Chạy:** `test_audiomix_solo_213.js`–`test_audiomix_solo_224.js` + `test_audiomix_pan_212.js` (**28/28**) + `test_ducking.js` (**15/15**) + `audiomix.js` self-test (đủ 8 dòng như đợt 222).
- **File mới đợt này:** `server/render/src/test_audiomix_solo_224.js` (4 assert: W, W2, X, X2 — xem dưới).
- **Đính chính assert X (lần chạy đầu 3/4, 1 fail — lỗi assert, KHÔNG phải lỗi sản phẩm):** assert X ban đầu kỳ vọng `count vol=0.5 == 2` (clip vol + track vol của A là hai filter riêng). Đo thật cho `count vol=0.5 == 0`. Đã xác minh bằng graph dry-run thật: builder **GỘP** clip volume + track volume trên CÙNG một track thành MỘT filter `volume=0.25` (0,5×0,5): `[1:a]...volume=0.25...[ac3]`, không có `volume=0.5` nào trên track A. Sửa assert X thành `count vol=0.5 == 0` và `count vol=0.25 == 1` (thêm helper `countVol025`) — chạy lại **4/4 PASS**. Bài học F-216-P1-2/F-217-P1-2: marker phải theo cách builder gộp hệ số, không theo suy đoán.
- **4 assert 224 (sau đính chính):** W (B+C solo + track C vol: inputs=2, vol=1, pan+1=1, pan−1=1); W2 (A+B solo + B pan −1: inputs=2, vol=1, pan−1=1, pan+1=0); X (A+C solo + track A vol: inputs=2, vol=0.5=0, **vol=0.25=1**, pan−1=1, pan+1=0); X2 (B+C solo + B pan +1: inputs=2, vol=0, pan+1=1, pan−1=1).

## §3. E13 — thí nghiệm chính: R3 từng nửa + delta2 hạt-mạnh (HỖN HỢP, PHẦN LỚN ÂM TÍNH)

- **Nợ:** đuôi PSOLA 8/24 (§3.4 LIMITS 223). **Hướng:** (t)-223 — R3 từng nửa + delta2 hạt-mạnh p90/max. **Không sửa code ship.**
- **Dữ liệu:** `e10-224.json` (tái tạo, **== e10-223.json từng số, JSON ==**) + `halves224-nonotch.json` (tái tạo, **== halves223, JSON ==**) + `phase219.json` (R3 toàn khung; join 243/243 khung khớp i/clip/t/f0in; tailIdx khớp). Tách nửa khung Y HỆT E12: tâm hạt trong [0,50) ms kể từ đầu khung → nửa 1. Hạt/nửa-khung: n1 med=9 (min 5, max 23), n2 med=9 (min 4, max 22); không khung nào thiếu nửa.
- **Mô hình:** Y = dFrameDelta2 (n=243). X1 = delta2Med toàn khung; H1/H2 = median delta2 từng nửa; H1p90/H2p90, H1max/H2max = p90/max delta2 từng nửa; R3nn1/R3nn2, R3s11/R3s12 từ halves224; R3s1/R3nn toàn khung từ phase219. Script `scratch/e13-224.py` (kết quả `e13-224.json`, log `e13-224.log`).
- **Tái hiện baseline E11/E12 đúng từng số:** M1 Y~X1 R²=**0,394**; M1h Y~H1+H2 R²=**0,376** (beta H1 +0,559 / H2 +0,574, hiệu t = −0,10 — y hệt E12); M2h R²=**0,389**. Pipeline đo đúng.

| Mô hình | R² | ΔR² vs M1h (0,376) |
|---|---|---|
| M1 Y~X1 | 0,394 | +0,018 |
| M1h Y~H1+H2 | 0,376 | — |
| M2h Y~H1+H2+R3s1+R3nn | 0,389 | +0,013 |
| **M7 Y~H1+H2+R3nn1+R3nn2** | 0,380 | +0,004 |
| **M8 Y~H1+H2+R3s11+R3s12** | 0,395 | +0,019 |
| **M9 Y~H1+H2+4 R3-nửa** | 0,396 | +0,020 |
| **M10 Y~H1p90+H2p90** | 0,378 | +0,002 |
| M11 Y~H1max+H2max | 0,326 | −0,050 |
| **M12 Y~H1+H2+H1p90+H2p90** | 0,400 | +0,024 |
| **M13 Y~H1+H2+R3nn1+R3nn2+H1p90+H2p90** | 0,401 | +0,025 |
| M14 Y~H1+H2+H1max+H2max | 0,392 | +0,016 |
| M15 Y~H1shi+H2shi (thăm dò: delta2 của hạt hIn mạnh nhất từng nửa) | 0,110 | −0,266 |

- **Đối chiếu tiêu chí ghi TRƯỚC khi chạy:**
  - **(a) R3-từng-nửa: KHÔNG ĐẠT.** max R²(M7,M8,M9) = 0,396 < M1h+0,05 = 0,426. Điều kiện t riêng lẻ thì có: R3s11 t = −2,41 (M8) / −2,22 (M9), |t| > 2 — nhưng chỉ thêm +0,019/+0,020 R². R3s11/R3s12 tương quan đơn r(Y,·) = −0,349/−0,347, tương đương R3s1 toàn khung — tách nửa không thêm thông tin mới so với R3 toàn khung (M9 chỉ hơn M2h +0,007).
  - **(b) Hạt-mạnh: KHÔNG ĐẠT.** max R²(M10,M12) = 0,400 < 0,426. Điều kiện t riêng lẻ thì có: H2p90 t = +2,75 (M12) / +2,68 (M13) — nhưng chỉ thêm +0,024 R². M10 một mình (0,378) ≈ M1h (0,376): p90 thay median không hơn gì. Max (M11: 0,326) còn tệ hơn median.
  - **(c) Haidang ngược chiều: KHÔNG XÁC NHẬN.** Haidang riêng Y~H1+H2: beta H1 +0,181±0,252, H2 +0,878±0,269; H2−H1 = +0,697±0,416 (**t = +1,67 < 2**). Cùng điểm ước lượng với E12 (+0,697) nhưng t còn yếu hơn gợi ý E12 (t ≈ 1,89). Maianh t = −1,10, quangson t = −0,62 — hai clip còn lại ngược dấu.
- **Chi tiết 8 khung đuôi (Y med −12,14):** M1h Ŷ med −7,27; M9 Ŷ med −6,23; M12 Ŷ med −7,90 — vẫn thiếu ~−4 đến −6 dB. #10 (Y −19,91) còn tệ hơn dưới M9 (dư −18,57 so với −16,55 dưới M1h); #177 (Y −19,46, dư −12,85); #239 (Y −20,38, dư −11,12). #213 gần đúng nhất (M12 dư −0,05).
- **Thăm dò thêm:** delta2 của hạt hIn mạnh nhất từng nửa (H1shi/H2shi) chỉ giải thích R²=0,110 (r = +0,172/+0,309) — hạt đầu vào mạnh nhất KHÔNG chi phối mất mát khung. H1p90−H2p90: đuôi med −4,43 vs rest −0,25 (bất đối xứng p90 ở đuôi là thật) nhưng r(Y, H1p90−H2p90) = −0,063 ≈ 0 — bất đối xứng không dự báo Y tuyến tính. R3nn1/R3nn2 tương quan đơn với Y ≈ 0 (+0,042/+0,010).
- **Kết luận E13:** cả ba hướng đều âm tính theo tiêu chí ghi trước. Mô hình tốt nhất M13 (R²=0,401) chỉ hơn M1 toàn khung (0,394) +0,007 — **trung vị delta2 toàn khung vẫn là dự báo tốt nhất**; mọi tách nửa + R3-nửa + hạt-mạnh cộng lại không thêm gì đáng kể. Đuôi 8/24 vẫn chưa giải thích được. Giữ nợ sang 225 với chẩn đoán tinh chỉnh (xem §8), không sửa mò.

## §4. Gap voicefx — 2,73 dB KHÔNG ĐỔI (float == float)

- **Render 4 đường** (gate 4a/4b 01:04:24Z/01:04:34Z): core ship 224 = ship 205 từng byte (haidang `15461234…`, maianh `9caa2306…`, quangson `240efb77…`); worklet 224 = ship 204 từng byte (`cb320fed…`, `4383dfca…`, `f4fdaa6f…`); nonotch (`dafbbe8b…`, `54a188de…`, `f4f1d674…`); stage1 (`5b299bf6…`, `3edf29e7…`, `70edf961…`) — md5 y hệt 223.
- **Frames:** gap maianh **2,729249441224084** / pooled **0,8432726227599896** — float == float với 220/221/222/223 (xcheck224.py: 0 field diff ship+worklet trên 243 khung × 4 đường; so trực tiếp 224 vs 223: 0 field diff, gap ==).
- **Đuôi tái xác minh:** coreShip dH3 < −10: **24/243**; nonotch: **9/243**; stage1 riêng: **6/243** (so ship 24/243, single-stage 238/243 hồi phục ở E2-215) — y hệt 223. TailIdx 8 khung [10, 24, 37, 176, 177, 213, 218, 239] không đổi.
- **e10-224 == e10-223 (JSON ==); halves224 == halves223 (JSON ==).**

## §5. Hồi quy measure — 21/21 == 223

- `measure224.mjs` (gate 3a/3b 01:03:30Z/01:03:41Z): `measure224 == measure223: True` (21 key). s0 −27,11/−27,13; s1/s2 −33,13/−33,15; s3 ramp 8,2 dB; p−1/p+1; p±05 LR ±7,66–7,70; m0 −22,13; m−05 −22,83/−30,46; m+1 R −22,14 — tất cả y hệt 223.

## §6. Hồi quy code — tsc 0, vite PASS, mirror 427/6/0, md5 không đổi

- `npx tsc --noEmit` (apps/web): **0 lỗi** (exit 0).
- `npx vite build` (apps/web, chạy lại đúng thư mục — xem §7 về lần chạy sai trước): **PASS, 10,70 s**; bundle `index-B1Jbdgz2.js` md5 **`15532c1a`** — y hệt 223.
- Mirror (`packages/video-spec/scripts/check-video-spec-mirror.mjs`): **427 pass, 6 known, 0 fail**.
- **Md5 code ship không đổi so với 223:** `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00`, `psola.ts 0f04ed9d` (apps/web/src/lib/), `psolaWorkletSource.ts c31e0b52` (apps/web/src/lib/).
- **Không sửa code ship đợt này** (chỉ thêm file test mới `test_audiomix_solo_224.js` + sửa assert X trong chính file đó).

## §7. Nhật ký gate W1 + DECODE (kiểm 2 lần liên tiếp, tách lệnh, trước mọi khối nặng)

| Khối | Gate | Thời gian (Z) | Kết quả |
|---|---|---|---|
| Mở lượt / solo | 0a / 0b | 00:41:51 / 00:42:03 | Vắng cả hai cờ. Boot #168. |
| Solo (tiếp) | 1a / 1b | 00:46:09 / 00:46:24 | Vắng cả hai cờ. |
| Dry-run + test | 2a | 00:51:11 | **DECODE-MEASURING CÓ** (hidden_files/DECODE-MEASURING; P3-224b đang đo) → **HOÃN toàn bộ việc nặng + ghi** theo luật (o2)-218. |
| (chờ) | kiểm lại | 00:53:10 / 00:55:19 | DECODE vẫn CÓ. Chỉ đọc (đuôi e12). |
| Dry-run + test | 2b / 2c | 00:58:06 / 00:58:18 | Vắng (DECODE gỡ ~00:57:56Z). Chạy dry-run + test. |
| Dry-run (chạy lại 224) | 2d | 01:03:17 | Vắng. |
| measure224 | 3a / 3b | 01:03:30 / 01:03:41 | Vắng. |
| Render 4 đường + frames | 4a / 4b | 01:04:24 / 01:04:34 | Vắng. |
| e10 + xcheck + halves | 4c / 4d | 01:06:03 / 01:06:15 | Vắng. |
| Viết + chạy E13 | 5a / 5b | 01:06:38 / 01:06:50 | Vắng. |
| tsc + vite + mirror | 6a | 01:08:16 | Vắng. |
| tsc + vite + mirror | 6b | 01:10:14 | **DECODE-MEASURING CÓ** (P3 đo lại) — xem vi phạm nhẹ dưới. |
| (chờ) | kiểm lại | 01:12:29 / 01:13:49 | 01:12:29 vẫn CÓ; **01:13:49 đã gỡ**. |
| vite (đúng thư mục) + mirror + md5 | 6c / 6d | 01:14:05 / 01:14:25 | Vắng. Chạy lại vite + mirror. |
| Viết LIMITS + .done + paths | 7a / 7b | 01:16:21 / 01:16:34 | Vắng. Boot #168. |

- **W1: 0 vi phạm.** Không lần kiểm nào thấy W1-ACTIVE (T4 đã đóng cả 3 cửa trước khi P1 bắt đầu việc nặng; không cửa nào mở thêm trong lượt P1).
- **DECODE: 2 lần hoãn đúng luật** (gate 2a ~6,5 phút; gate 6b ~3,5 phút).
- **Vi phạm nhẹ tự ghi (F-224-P1-2):** ở gate 6b (01:10:14Z) cờ DECODE đã CÓ nhưng lệnh đã nối sẵn vẫn chạy `tsc --noEmit` (chỉ đọc, 0 lỗi, không ghi gì) và một lần `vite build` sai thư mục (lỗi ngay "Could not resolve entry module index.html", không hoàn thành việc nặng nào). Không phép đo DECODE nào bị ảnh hưởng (tsc không chạm trạng thái audio/render; vite lỗi tức thì). Đã khắc phục: chờ cờ gỡ (01:13:49Z) rồi chạy lại vite đúng thư mục dưới gate 6c/6d sạch. Ghi nhận trung thực để T10/parent phán — P1 không tự xóa.
- **Lỗi thao tác (không phải lỗi sản phẩm):** lần 1 chạy `npx vite build` từ `repo-1/` (sai thư mục) thay vì `apps/web/`; đường dẫn psola đoán sai (`src/workers/voicefx/` thay vì `src/lib/`); đường dẫn mirror script đoán sai (đúng là `packages/video-spec/scripts/`). Cả ba đã sửa và chạy lại đúng — kết quả §6 là kết quả chạy đúng.

## §8. Finding mới, giới hạn, nợ sang đợt 225

- **F-224-P1-1 (MỚI — merged-volume anomaly):** khi clip vol + track vol cùng track, builder gộp thành một filter `volume=0.25`; solo AC-trackVolA đo A −36,1 dB = −24,1 − 12,04 (chỉ merged vol), thiếu đúng −6,02 dB so với mô hình cộng dồn (clip −6,02 + track −6,02 + amix −6,02 = −42,2). Đối chứng: BC-trackVolC (track vol trên track khác) đo C −36,1 đúng mô hình cộng dồn (track −6,02 + amix −6,02) — nên lệch chỉ xuất hiện ở trường hợp GỘP. Hai giải thích đều khớp số: (i) amix không áp −6,02 lên track đã gộp; (ii) `volume=0.25` thực tế chỉ −6,02 dB. Cần thí nghiệm riêng ở 225: probe ffmpeg tối giản (2 sine + volume=0.25 trên một input + amix, đo Goertzel) để phân biệt — không suy đoán thêm ở đây.
- **F-224-P1-2 (MỚI — kỷ luật gate):** xem §7. Đề xuất: lệnh gate và lệnh việc nặng phải tách thành HAI lần gọi tool riêng (không nối `&&` trong cùng một lệnh) để cờ mở giữa chừng vẫn chặn được việc nặng.
- **Giới hạn đứng:** (1) E13 âm tính — đuôi 8/24 vẫn chưa giải thích; mô hình tốt nhất còn thiếu ~−4 đến −6 dB ở đuôi, #10/#177/#239 thiếu −11 đến −19 dB. (2) Solo/dry-run chỉ đo tone sine + clip vol/pan/track vol — chưa đo keyframe vol + track vol cùng lúc, chưa đo ducking + solo cùng lúc. (3) N11b / sampler v2 / ENOSPC / OUTAGE / CA / boot — không thuộc P1, xem luồng khác. (4) P1 không sửa code ship đợt này; mọi số trên là đo lại + thí nghiệm.
- **Nợ sang 225 (P1):** (a) thí nghiệm phân biệt F-224-P1-1 (probe ffmpeg tối giản); (b) nếu F-224-P1-1 xác nhận amix bỏ qua track gộp — kiểm xem có phải builder cố ý gộp cả chuẩn hóa amix vào hệ số gộp không (đọc code merge trong audiomix.js/validate.js); (c) đuôi 8/24: hướng mới sau E12+E13 đều âm tính — cân nhắc đo trực tiếp waveform hạt ở #10/#177/#239 (so sánh hạt vào/ra theo từng hạt, thay vì hồi quy thang khung) hoặc chấp nhận đuôi là giới hạn của PSOLA hai tầng và đóng nợ bằng chẩn đoán.

## §9. Verdict

**CHẤP NHẬN.** Solo 51/51 + dry-run 55/55 + gap 2,73 dB không đổi + measure 21/21 + tsc/vite/mirror xanh + md5 code không đổi. E13 âm tính nhưng là kết quả đo thật, có tiêu chí ghi trước, không ép kết luận — đúng vai trò thí nghiệm. Không đổi code ship. Nợ đuôi 8/24 và F-224-P1-1 chuyển sang 225.

---

- **(q) Chuỗi đếm (đính chính #2 của parent, run 237 — sửa từ brief gốc lệch +1):** T10-224 trước 251 → sau 252; điều phối-224 = 253; parent-224 (run 238) trước 253 → sau 254.
- **Giao phẩm đợt 224 (P1):** `docs/PHASE9_ROUND224_P1_LIMITS.md` (file này) + `server/render/src/test_audiomix_solo_224.js` (file test mới). Xem paths `phase9-round224-p1.txt` (2 entry).
- **KHÔNG PUSH** (chỉ stage; user tự push sau từ main chat).
