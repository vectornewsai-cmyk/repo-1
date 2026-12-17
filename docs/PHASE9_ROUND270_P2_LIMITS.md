# PHASE9_ROUND270_P2_LIMITS — P2-270 (tone / volkey v2 / W1' / đồng hồ / postfix)

Đợt 270 — đợt thứ 77 thực chạy theo hướng mới (đợt 267 BỎ QUA vì chốt chặn main-chat).
Mở đợt: 08:35:51Z 10/12/2026 (15:35:51 +07). Hạn cứng 11:35:51Z (18:35:51 +07).
Nộp: LIMITS chốt ~10:24Z 10/12/2026 (xem mtime/.done). Trước FREEZE ~10:35:51Z.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-269 (agg `docs/PHASE9_ROUND269_LIMITS.md` 132.971 B / `52244a9d`, ĐỢT SẠCH #48):** r269 = 14/36/36/29; 204–269 = 832/3.360/3.148/3.102. Tone chuỗi 22 → 23 (max 0,046882 dB, biên 0,0081 dB); (A) chuỗi 4 → 5; sampler v2 CHẠY (chuỗi BẬT 2 → 3); đồng hồ KHÔNG ĐẠT chuẩn (ii) (12/44) nhưng 2 pass trọn 4/4 lần thứ 2 liên tiếp; O8 13 → 14 FULL PASS; F-268-T8-4 ĐÃ SỬA GỐC — parent phán ĐÓNG; DECODE 142 → 219 (77 F — kỷ lục); W1 3 cửa + 4 file lane khác vi phạm (F-269-P2-1 + F-269-T56-1 + F-269-T8-3 TÍNH; chuỗi 0-vi-phạm GIỮ 0); CA #101/#102/#103 parent đã phán (đều KHÔNG TÍNH, nhạy); F-218 53 → 56; (m) #242 = 0 FINAL; OUTAGE #25 + #26 TÍNH (tổng 26); N11b n GIỮ 88; re-decode 190/250; (q) parent-269 = 71.
- **Boot lúc mở: #251** (btime 1796891301 = 08:28:21Z, boot_id `39eb89b3-501f-4915-9adc-a7b80b27f974` — P2 kiểm trực tiếp lúc 08:46:07Z, KHỚP brief; kiểm lại 10:23:40Z: btime/boot_id KHÔNG ĐỔI). **KHÔNG có reboot nào trong đợt** (reboot #70 #250→#251 ~7m30s TRƯỚC khi đợt mở).
- **Bundle: `index-DSS_eF7i.js`, md5 `2fd52e17`, 1.861.653 B** — build 04:03:12Z đợt 269 (P1-269); kiểm lại lúc mở đợt 08:46Z + trước khi đo 09:34:34Z: md5/size KHÔNG ĐỔI. **Mọi phép đo âm thanh P2 đợt này đều trên DSS_eF7i** (pan/volkey/kfvol/preview đều ghi `bundleName=index-DSS_eF7i.js`). P1-270 KHÔNG build lại bundle trong đợt (P1 LIMITS vẫn đang viết lúc P2 đóng, chưa có `.done`; dist mtime giữ 04:03Z). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269) → đường âm thanh giống hệt 269. `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–269). Render đối chiếu byte-identical 253–270 (xem §6).
- **DECODE-270 (P3-270 là thẩm quyền): S1 [08:51:41Z, 08:55:27Z], khe, D1a từ 08:56:12Z, GO 09:33:46Z** (marker vắng; P2 xác nhận marker vắng liên tục 45 s lúc 09:34:23Z). P2 KHÔNG đo trước GO. Mọi lần ghi của P2 đều NGOÀI cửa: setup kit + verify TRƯỚC S1 (08:46–08:50Z), mọi phép đo SAU GO (09:34:34Z trở đi).
- **Kit:** `hidden_files/round270-p2/` + `round270-p2-postfix/`, copy từ kit 269, rename digit-safe 269→270 (kể cả `out/`), sed CHỈ file code/script (`*.mjs`/`*.py`/`*.sh`/`*.ts`) — **KHÔNG sed file `.json` dữ liệu** (`volkey270-gains.json` md5 `ccfe9470`, byte-identical file 269 — kiểm lại sau mọi thao tác). `wait270-p2.sh` timeout sửa `05:05Z` → `11:05:00Z` lúc 08:47Z, trước S1. `ref269/` 48 file + `ref269pf/` 8 file MỚI TẠO từ dữ kiện 269 thật trong kit root (theo mẫu P2-269 dựng `ref268/`). `wait270-p2.sh` chạy nền từ 08:50:11Z (pid 59291, log `/tmp/wait270-p2.log` — chỉ ghi stdout ra /tmp, không ghi file kit).
- **Verification kit: ĐÃ CHẠY + KHỚP 6/6** trên dữ kiện 269 pristine (`ref269/`) — xem §8. Chạy 08:48–08:49Z trên #251, trước S1. Kết quả ghi trong `/tmp/v2check270/verify270-out.txt` (bản sao tóm tắt trong §8.1 dưới).
- **Kỷ luật gate (bài học F-269-P2-1): gate-check NGAY TRƯỚC MỖI lần ghi/chạy** — P2 kiểm `gate270.sh` trước mọi lần chạy đo, mọi lần ghi file kit, và trước khi viết LIMITS này (CLEAR 10:23:54Z). **P2: 0 file trong mọi cửa DECODE, 0 file trong mọi cửa W1** (không có cửa W1 nào mở trong lúc P2 đo/viết — gate CLEAR ở mọi lần kiểm; T4-270 chưa nộp lúc P2 đóng nên số cửa W1 đợt 270 chờ T4/T10).

## §1. Verdict — ĐO MỚI 270 (parent quyết FINAL ở §14.2-270)

- **Tone: ĐẠT — max 0,054786 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **23 → 24**. NHƯNG biên chỉ còn **0,000214 dB** (269: 0,0081 dB) — **VƯỢT ngưỡng cảnh báo 0,053 dB** nên đã xem lại gain smoothing ở pan −0,5 (xem §2.1): `audioEngine.ts` KHÔNG ĐỔI, pass d là excursion đơn lẻ dưới tải cao (load1 8,41 lúc bắt đầu), không phải hồi quy hệ thống của smoothing — KHÔNG sửa code đợt này; nếu 271 lặp lại >0,053 dB thì phải đo sâu smoothing (xem §2.1 cuối).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,076108 dB** — TỆ HƠN 269 (0,065060). Xu hướng tệ dần đảo chiều ở 269 nay lại nhích lên (chưa vượt 0,07 ở 268 — nay 0,0761; xem §2.2).
- **Vid head (cửa sổ đầu): 1/4 SẠCH, max |head| 0,413412 dB** (a −0,413412 / b +0,018264 / c −0,193785 / d −0,137986; ngưỡng sạch 0,05 dB) — **KHÔNG ĐẠT**; chuỗi 4/4 sạch của 269 (0 → 1) **GÃY → 0**. Chỉ pass b sạch. Đây là hiện tượng ramp/late-start dưới tải (warmup 166–266, first sound 79–301 ms), không phải hồi quy đường steady-state (VID ngoài cửa sổ đầu vẫn ĐẠT 0,0761) — xem §2.3.
- **Volkey v2: 8/8 ĐẠT (giới hạn đứng ≤0,30 dB), max 0,166 dB** (run1–8: 0,152 / 0,166 / 0,132 / 0,137 / 0,143 / 0,137 / 0,131 / 0,135). Hơi tệ hơn 269 (max 0,163); KHÔNG outlier. Lag-fit 38–40 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB theo (k)-250), max 0,0267 dB** (run1–4 R: −0,0262 / −0,0267 / −0,0244 / −0,0258). **Chuỗi ≤0,0315 dB 2 → 3** — cả 4 run đều ≤0,0315. Run4 R −0,0258 không còn cao nhất ("lời nguyền run4" tiếp tục gãy).
- **W1-head spike: KHÔNG tái phát.** Max 0,0506 dB (run1 v2) — spike ≥0,4 dB không xuất hiện đợt thứ 7 liên tiếp (sau 264).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 1/44 case ≥0,90×** (tệ nhất kể từ 266 (0/44); 269: 12/44). **0 pass ĐẠT TRỌN 4/4** (269 có 2 pass trọn). Warmup TẤT CẢ <300 (166–266). Chuỗi GIỮ 0. **Đề xuất (f)-266 KÍCH HOẠT: 1/44 ≤ 5/44** — parent quyết có xem lại chuẩn (ii) không (xem §4).
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`), start_time 0,978 cả hai, PSNR inf. Chuỗi sạch đề xuất **5 → 6**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 5 liên tiếp 4/4).
- **(A) KHÔNG ĐẠT (P3-270): long 61 mẫu RMS=0 sau first sound + d 1 mẫu** — chuỗi 5 → 0 GÃY (lần đầu có mẫu RMS=0 sau first sound kể từ 266). **Sampler v2 CHẠY (early-rate 14/17 = 82,4%)** — chuỗi BẬT đề xuất **3 → 4**.
- **tsc: exit 0** lúc 10:22:38Z (từ `apps/web`).
- **P2: 0 file trong mọi cửa DECODE, 0 file trong mọi cửa W1** (setup + verify trước S1; mọi phép đo sau GO; gate CLEAR ở mọi lần kiểm).

## §2. Tone / VID / vid head (pan a–d, 09:35:49–09:40:20Z; q1–q7, 09:40:25–09:48:42Z; UI 5/5, boot #251, bundle DSS_eF7i)

### §2.1 Tone — max 0,054786 dB, 0/56 ĐẠT — VƯỢT NGƯỠNG CẢNH BÁO 0,053 dB

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) | first sound (ms) |
|---|---|---|---|---|---|
| a | 0,046155 | mp3 −0,5 R | 1,40 | 226 | 301 |
| b | 0,046507 | mp3 −0,5 R | 0,70 | 166 | 201 |
| c | 0,047598 | mp3 −0,5 L | 0,33 | 266 | 79 |
| d | **0,054786** | mp3 −0,5 R | 8,41 | 186 | 294 |

- Max toàn đợt **0,054786 dB** (pass d, mp3 −0,5 R). Top 5 toàn pan −0,5: d R +0,054786; c L +0,047598; d L +0,046685; b R +0,046507; a R +0,046155. Ba pass a/b/c cụm 0,046–0,048 (như 269: 0,0469); chỉ pass d nhảy lên 0,0548. Biên tới ngưỡng 0,055 dB chỉ còn **0,000214 dB** (269: 0,0081 dB).
- **Xem lại gain smoothing ở pan −0,5 (chỉ thị (i)-269 — ĐÃ LÀM, kết quả dưới đây):** (1) `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 269 — smoothing code không hề đổi, không có hồi quy code. (2) Phía render GIỐNG HỆT mọi pass (cùng `render270-results.json`): ở ô mp3 −0,5 R, render nằm −0,045 dB so với lý thuyết ở CẢ 4 pass (Δprev-ren +0,046/+0,047/+0,045/+0,055 trong khi Δprev-lýthuyết +0,001/+0,001/0,000/+0,010) — offset render-side −0,045 dB này là hằng số, không phải nguyên nhân pass d vượt. (3) Phần vượt của pass d nằm ở phía preview: preview R ở mp3 −0,5 là −35,425 dB, cao hơn a/b/c (−35,43) đúng **+0,008 dB**; ô wav −0,5 R ỔN ĐỊNH qua 4 pass (+0,041/+0,044/+0,042/+0,041) nên smoothing ở wav không lệch. (4) Pass d chạy lúc load1 8,41 (cao nhất nhóm a–d; a 1,40 / b 0,70 / c 0,33) + first sound 294 ms — excursion trùng với tải cao. **Kết luận: excursion đơn lẻ do tải (mp3-decode + smoothing jitter dưới load), KHÔNG phải hồi quy hệ thống của gain smoothing; không sửa code đợt này.** Nhưng biên đã hết: nếu 271 lặp lại >0,053 dB thì phải đo sâu smoothing — đo trực tiếp hằng số thời gian smoothing ở pan −0,5 dưới tải có kiểm soát (load ≤3,0), thay vì chỉ đọc max pass.
- Input RMS: wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,076108 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0,040575 | +1,0 R | 1,40 |
| b | **0,076108** | −0,5 L | 0,70 |
| c | 0,051376 | +0,5 R | 0,33 |
| d | 0,062155 | +0,0 R | 8,41 |

- Tệ hơn 269 (0,065060) và 268 (0,070592) — xu hướng tệ dần đảo chiều ở 269 nay lại nhích lên. Pass tệ nhất (b, 0,076108) chạy lúc load thấp 0,70; pass a tốt nhất (0,040575) chạy lúc load 1,40 — không còn tương quan tải; VID đợt này giống nhiễu pass hơn là xu hướng hệ thống (như 268/269).

### §2.3 Vid head (cửa sổ đầu) — 1/4 SẠCH; chuỗi 4/4 của 269 GÃY

| pass | head (dB) | n mẫu cửa sổ đầu vid | load1 | first sound (ms) | warmup (frame) |
|---|---|---|---|---|---|
| a | −0,413412 | 21 | 1,40 | 301 | 226 |
| b | +0,018264 | 22 | 0,70 | 201 | 166 |
| c | −0,193785 | 20 | 0,33 | 79 | 266 |
| d | −0,137986 | 18 | 8,41 | 294 | 186 |

- Max |head| **0,413412 dB** — **1/4 SẠCH** (ngưỡng 0,05 dB), chỉ pass b sạch; chuỗi đề xuất **1 → 0 GÃY**. Hồ sơ leo mức 12 mẫu đầu case vid pass a: t=0,10s ct=0,00 L=cam → t=0,50s ct=0,14 L=−28,02 — mức leo chậm, cửa sổ đầu (ct 0,10–0,37s) bắt trọn đoạn ramp.
- Tương quan first-sound ↔ |head| KHÔNG đơn điệu: a 301 ms → −0,413; c 79 ms (nhanh nhất) → −0,194; d 294 ms → −0,138; b 201 ms → +0,018 (sạch). First sound nhanh không cứu được head (c là bằng chứng) — yếu tố quyết định là profile ramp trong cửa sổ đầu, thay đổi theo pass dưới tải. **Kết luận đứng:** nổ head là hiện tượng ramp/late-start dưới tải (warmup 166–266, tất cả <300; first sound 79–301 ms — so với 269: warmup 307–356, first sound 28–99 ms, 4/4 sạch); đường steady-state không hồi quy (VID ngoài cửa sổ đầu vẫn ĐẠT 0,0761). Không đổi phương pháp đo head; 271 đo tiếp vào khe yên.
- Cửa sổ đầu tone: wav L −0,007619/−0,007000/+0,017799/−0,051392; mp3 L +0,020755/−0,095087/+0,019624/+0,015559 — max |tone head| 0,095087 dB (pass b mp3, vượt 0,055 nhưng cửa sổ đầu LOẠI khỏi verdict theo (k)-229; ghi làm quan sát). Tone max GỒM cửa sổ đầu = 0,095087 dB (bằng max ngoài cửa sổ đầu 0,054786 + head); vid max GỒM cửa sổ đầu = 0,413412 dB.
- Dropout thực **[0,0,0,0]** (thô [2,1,0,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,166 dB; KHÔNG outlier

| run | xong (Z) | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) | bundle |
|---|---|---|---|---|---|---|---|
| 1 | 09:53:04 | 3.837 | 224,9 | 0,152 | 38 | 0,030 | DSS_eF7i |
| 2 | 09:55:04 | 3.880 | 98,9 | **0,166** | 38 | 0,023 | DSS_eF7i |
| 3 | 09:57:07 | 3.374 | 106,6 | 0,132 | 40 | 0,061 | DSS_eF7i |
| 4 | 09:59:16 | 3.475 | 111,8 | 0,137 | 39 | 0,042 | DSS_eF7i |
| 5 | 10:01:31 | 4.081 | 115,8 | 0,143 | 39 | 0,043 | DSS_eF7i |
| 6 | 10:03:34 | 3.266 | 95,6 | 0,137 | 40 | 0,032 | DSS_eF7i |
| 7 | 10:06:02 | 3.664 | 128,1 | 0,135 | 39 | 0,038 | DSS_eF7i |
| 8 | 10:08:09 | 3.411 | 161,2 | 0,135 | 38 | 0,040 | DSS_eF7i |

- Max v2 toàn đợt **0,166 dB** (run2) lấy ở cửa [1,2) cả 8 run. **Tất cả 8 run ≤0,30 dB → 8/8 ĐẠT.** Hơi tệ hơn 269 (max 0,163); KHÔNG outlier. Lag-fit 38–40 ms. Residual 0,023–0,061 dB (run3 0,061 cao nhất — trên dải 269: 0,018–0,042; ghi nhận, không vượt ngưỡng nào).
- **Thiếu sót ghi trung thực:** cột "load1 cuối run" của 269 KHÔNG tái hiện được — script volkey không log load1 (đã kiểm: không có dòng load1 nào trong log run của cả 269 lẫn 270; preview JSON cũng không có trường load1). Bỏ cột này, không bịa số.
- Frame dao động 3.266–4.081 (269: 3.137–4.824) và firstSound 95,6–224,9 ms (269: 12,3–187,2 ms) — cùng mẫu nhiễu tải. Không run nào vắt qua reboot (không có reboot đợt này; tất cả trên #251, bundle DSS_eF7i).
- Cửa sổ [0,1) Δ (lag tiếng đầu, không tính verdict): run1 −0,783/−0,796; run2 −1,027/−1,038; run3 −0,600/−0,608; run4 −0,586/−0,596; run5 −0,579/−0,589; run6 −0,923/−0,937; run7 −0,823/−0,833; run8 −0,860/−0,873 dB.

### §3.2 Kfvol / W1' — 4/4 ĐẠT (ngưỡng 0,049); chuỗi ≤0,0315 2 → 3

Chạy 10:08:36–10:12:49Z (cả 4 run trên #251, bundle DSS_eF7i — startedZ run1–4: 10:08:36 / 10:09:55 / 10:10:57 / 10:11:59Z). Gate CLEAR trước mỗi run. P1 KHÔNG đổi bundle trong lúc chạy (dist giữ DSS_eF7i suốt đợt).

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) | W1 cũ [0,2, 0,8) v1 |
|---|---|---|---|---|
| 1 | +0,0195 / **−0,0262** | −0,0506 / −0,0433 | 0,0472 | ĐẠT (head v1 −0,0860) |
| 2 | +0,0178 / **−0,0267** | +0,0202 / +0,0352 | 0,0244 | ĐẠT (head v1 +0,0379) |
| 3 | +0,0193 / **−0,0244** | −0,0096 / −0,0018 | 0,0553 | VƯỢT (head v1 −0,0939) |
| 4 | +0,0197 / **−0,0258** | −0,0038 / +0,0038 | 0,0229 | ĐẠT (head v1 +0,0045) |

- **W1' max 0,0267 dB (run2 R) — 4/4 ĐẠT** (ngưỡng 0,049 dB theo (k)-250). **Chuỗi ≤0,0315 dB 2 → 3:** cả 4 run đều ≤0,0315 (max 0,0267, cách ngưỡng 0,0048 dB).
- **Run4 KHÔNG còn cao nhất:** run4 R −0,0258 — "lời nguyền run4" (264/265/266 run4 đều cao nhất) tiếp tục gãy (268 run4 thấp nhất; 269 run4 thứ 3; 270 run4 thứ 2).
- **W1-head: KHÔNG spike ≥0,4 dB.** Max 0,0506 dB (run1 v2) — spike −0,42 dB run3-264 KHÔNG lặp lại đợt thứ 7 liên tiếp.
- W1 cũ (v1, [0,2, 0,8)): 3/4 ĐẠT (run1, run2, run4; run3 VƯỢT ở 0,0553) — bị kéo bởi W1-head; W1' là verdict đứng (4/4).
- Ramp R1 (chẩn đoán): run1 −0,0102 / −0,2067; run2 +0,2093 / +0,0071; run3 +0,1595 / −0,0419; run4 +0,0822 / −0,1266.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 1/44 case ≥0,90× (pan q1–q7 + a–d, 09:35:49–09:48:42Z, UI 5/5)

| pass | case ≥0,90× | warmup (frame) | load1 lúc bắt đầu | bundle |
|---|---|---|---|---|
| a | 0/4 | 226 | 1,40 | DSS_eF7i |
| b | 0/4 | 166 | 0,70 | DSS_eF7i |
| c | 0/4 | 266 | 0,33 | DSS_eF7i |
| d | 0/4 | 186 | 8,41 | DSS_eF7i |
| q1 | 0/4 | 180 | 14,11 | DSS_eF7i |
| q2 | 0/4 | 214 | 12,97 | DSS_eF7i |
| q3 | **1/4** | 204 | 6,01 | DSS_eF7i |
| q4 | 0/4 | 197 | 3,47 | DSS_eF7i |
| q5 | 0/4 | 206 | 3,40 | DSS_eF7i |
| q6 | 0/4 | 176 | 1,07 | DSS_eF7i |
| q7 | 0/4 | 188 | 12,98 | DSS_eF7i |

- **Tổng 1/44 case ≥0,90×** — tệ nhất kể từ 266 (0/44; 269: 12/44; 268: 10/44). **0 pass ĐẠT TRỌN 4/4** (269 có 2 pass trọn c/d). Vẫn **KHÔNG ĐẠT** chuẩn (ii), chuỗi GIỮ 0. Case duy nhất đạt: q3 sweep 0,92× (q3 mp3-steps 0,82×, vid 0,70× — gần đạt nhưng không trọn).
- **Warmup TẤT CẢ <300:** cao nhất c 266, thấp nhất b 166 — 0/11 pass đạt mục tiêu warmup ≥300 (269: 5/11). Tỉ lệ đồng hồ 0,40–0,74× ở mọi pass, kể cả pass load thấp (c load 0,33 vẫn chỉ 0,46–0,74×) — sụt đồng đều toàn đợt, không phải warmup, không phải load lúc bắt đầu. Các lane khác chạy nặng song song trong cửa đo (P1 arm L, T8/T56 harness; load1 lúc bắt đầu q1 14,11 / q2 12,97 / q7 12,98) — đồng hồ sập là hiệu ứng tải toàn cục.
- **Đề xuất (f)-266 KÍCH HOẠT: 1/44 ≤ 5/44** (269: 12/44 > 5/44 nên chưa kích hoạt) — parent quyết có xem lại chuẩn (ii) không. P2 không tự đổi chuẩn: giữ chuẩn (ii) + mục tiêu warmup ≥300; đo vào khe yên, ĐẶC BIỆT ngay sau reboot khi máy yên nhất.
- **Chi tiết:** a 0,50/0,53/0,56/0,53×; b 0,49/0,51/0,60/0,55×; c 0,65/0,74/0,58/0,46×; d 0,45/0,45/0,46/0,52×; q1 0,48/0,51/0,50/0,51×; q2 0,57/0,57/0,54/0,52×; q3 0,55/0,82/0,92/0,70×; q4 0,45/0,52/0,48/0,49×; q5 0,48/0,49/0,47/0,40×; q6 0,47/0,50/0,47/0,48×; q7 0,45/0,48/0,48/0,53×.

## §5. Postfix — SẠCH ×4 run AB + ducking + 1-clip + preview đa-lá

### §5.1 AB mix flat240/nested240 — 4/4 byte-identical (10:13:30–10:18:32Z)

- flat240 == nested240 mọi run (cả 4 run, so sánh ngữ nghĩa sau khi loại timestamp + ffmpeg metadata — 4 run giống hệt nhau và giống hệt run1-269): wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0`; **start_time 0,978 cả hai**; PSNR inf; W1/W2/W3 dL = dR = 0,0000 (cả aligned); S1/S2 dL = dR = 0,0000; frames t=2 đỏ 253 / t=4 xanh 254 / t=0,5 đen / t=6,2 xanh 254 / t=7,5 đen (khớp 269); grid [5,50,5,75) L −31,6847 / R −31,7637.
- Chuỗi sạch đề xuất **5 → 6**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 5 liên tiếp 4/4 render byte-identical) — điều tra đóng, chỉ mở lại nếu gãy tái xuất.
- **Lưu ý chạy AB (trung thực):** chạy ĐÚNG driver `render270pf-mix.mjs` 4 lần (10:13:30Z / 10:14:48Z / 10:15:31Z / 10:16:57Z), mỗi lần copy `measure270pf-ab-results.json` → runN ngay sau khi driver xong + gate CLEAR.

### §5.2 Ducking + 1-clip

- Ducking M1: **−1,2185 / −1,2381 dB** (269: −1,2185 / −1,2381 — KHỚP TUYỆT ĐỐI tới 4 chữ số); M0 0,0000.
- 1-clip grid: −21,06…−21,08 dBFS tới 5,5 s ([0,00–0,25) L −21,4948 / R −21,4716; [5,25–5,50) L −21,0793 / R −21,0591 — khớp 269 tới 4 chữ số sau dấu phẩy ở các ô đã đối chiếu); số đuôi **[5,50, 5,75) L −31,6955 / R −31,7589** (269: −31,6955/−31,7589 — khớp tuyệt đối); [5,75–6,00) null (im sau khi clip hết).

### §5.3 Preview đa-lá (10:19:19Z — TRÊN BUNDLE DSS_eF7i)

- Max |Δ| aligned **0,0133 dB** (W1 +0,0087/−0,0133; W2 +0,0055/−0,0036; W3 +0,0121/+0,0105); warmup-throwaway 385 frame (269: 324). Raw max 2,9147 dB (chưa aligned — không phải verdict).
- Preview đa-lá + mọi phép đo P2 đợt này đều trên bundle DSS_eF7i (khác 269: chỉ preview + tsc trên bundle mới).

## §6. Render đối chiếu 6-spec + tsc

- Render đối chiếu 09:34:42–09:35:05Z: 6-spec khớp 263/264/265/266/268/269 tới 4 chữ số; wav md5 byte-identical 253–270 (pm1 `921be1f1`, pm0.5 `02f78807`, p0 `450a043c`, p0.5 `42f8927e`, p1 `c9943822`, vid-p−0,5 `d646d1db5`); mp4 vid-p−0,5 `43665a55` (đã kiểm). `rvk270` windows [0] −28,67/−28,66, [1] −33,73/−33,60, [2] −34,30/−34,31 (khớp 269); `kfvol237` render rms −25,33/−25,34 (269: −25,33/−25,34).
- RMS (dBFS, 4 chữ số — từ `render270-results.json`):

| spec | L | R |
|---|---|---|
| pm1 | −27,1118 | — (mono L) |
| pm0.5 | −27,8237 | −35,4800 |
| p0 | −27,1095 | −27,1260 |
| p0.5 | −35,4752 | −27,7771 |
| p1 | — (mono R) | −27,1176 |
| vid-p−0,5 | −33,8378 | −41,5572 |

- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 10:22:38Z** (trên source hiện tại).

## §7. DECODE / W1 / reboot — timeline + đối chiếu luồng khác

### §7.1 DECODE-270 (P3-270 là thẩm quyền; P3 đã nộp — LIMITS 39.654 B, `.done` có)

- S1 [08:51:41Z, 08:55:27Z]; khe marker hạ; D1a từ 08:56:12Z; **GO 09:33:46Z** (marker vắng; P2 xác nhận vắng liên tục 45 s lúc 09:34:23Z). P2 KHÔNG đo trước GO. Mọi phép đo P2 sau GO.
- **P2: 0 file trong mọi cửa DECODE** (setup kit + verify trước S1 08:51:41Z; mọi lần ghi kit sau GO 09:33:46Z).
- **(A) KHÔNG ĐẠT (P3-270 §10.1) — long 61 mẫu RMS=0 sau first sound (idx 3573–3633), d 1 mẫu (idx 515); a/b/c/smoke 0 mẫu.** Chuỗi (A) đề xuất **5 → 0 GÃY** (lần đầu có mẫu RMS=0 sau first sound kể từ 266 — 266/268/269 đều 0 mẫu). P2 ghi nhận: dropout thực của P2 [0,0,0,0] ở pass a–d KHÔNG mâu thuẫn — khác pass/media (P3 đo long/d, P2 đo a–d/q); P3 là thẩm quyền (A). **Sampler v2 CHẠY (early-rate long+a 14/17 = 82,4% > 15%)** — `SAMPLER270-ON` 09:12:12Z; chuỗi BẬT đề xuất **3 → 4**. **Drift S2: 99/713/694 — TỆ HƠN cả 3 số** (269: 75/542/517), chuỗi cải thiện **0 GIỮ 0**. **N11b n 88 → 89** (1 điểm mới: d 5,062 s, loadPreClick 0,90; median 2,395, mean 3,015, ĐẠT 80/89 — P2 ghi đúng n=89, KHÔNG lặp lỗi "n 88 → 90" của (p)(4)-269). Re-decode 4/5 nhanh hơn → **194/255** (b chậm hơn +107 ms, lần thứ 2 liên tiếp). PFR 0/387. Demux pool 86 → 87. Flush ph1 31/38, mọi pha 41/59 (tệ hơn). J live ph1 32/33 (1 trượt: long rebuild #9). J15 1/1.765 (lần đầu trượt trong pool; biên 0,318 s KHÔNG ĐỔI lần thứ 34). Clamp (i)=0.
- **Yên #134:** T4-270 chưa nộp lúc P2 đóng — số attempt/lượt hợp lệ chờ T4/T10.

### §7.2 Reboot — KHÔNG có reboot trong đợt

- Boot #251 sống suốt đợt (btime 1796891301, boot_id `39eb89b3-…` — kiểm 08:46Z + kiểm lại 10:23:40Z, KHÔNG ĐỔI). Không có /tmp WIPE nào trong đợt (thư mục verify `/tmp/v2check270` + log chạy `/tmp/round270-p2/` còn nguyên tới lúc đóng).

### §7.3 W1-270 + đối chiếu luồng khác (kiểm trên đĩa lúc P2 đóng, ~10:23Z)

- **W1-270: T4 CHƯA NỘP lúc P2 đóng** — P2 không phán số cửa W1 (T4 là thẩm quyền). Gate `gate270.sh` CLEAR ở mọi lần kiểm của P2 (trước mỗi lần đo/volkey/kfvol/postfix/tsc và trước khi viết LIMITS này — lần cuối 10:23:54Z). **Mọi phép đo + mọi lần ghi của P2 đều NGOÀI cửa W1** (không có cửa W1 nào mở trong lúc P2 làm việc — không quan sát thấy marker W1-ACTIVE nào từ 08:46Z tới 10:23Z). **P2: 0 vi phạm W1 đợt này** (khác 269: F-269-P2-1 — bài học gate-check trước mỗi lần ghi đã áp dụng xuyên suốt).
- **P1-270 CHƯA NỘP** (LIMITS 6.549 B lúc 09:34Z, chỉ mới §0–§1 preregistration arm L; chưa có `.done` lúc P2 kiểm 10:23Z): arm L = J + MIN_TRACKED 5 → 6 (c-only), đang chạy; rect-fix đang verify; FPS chưa phán. P1 KHÔNG build lại bundle trong đợt (dist giữ DSS_eF7i).
- **P3-270 ĐÃ NỘP (LIMITS 39.654 B, `.done` có)** — xem §7.1.
- **T1/T2/T5/T9/T01 ĐÃ NỘP đủ 3 cờ** (`.done` có lúc P2 kiểm 10:23Z). **T4/T8/T56/P1/P2 CHƯA NỘP** (P2 đang nộp đợt này) — (m)/ENOSPC/Replay/pin/CA/O8/DECODE-final/Yên #134 chờ các luồng đó + T10 tổng hợp. P2 chỉ ghi quan sát trực tiếp của mình (§7).

## §8. Verification kit + thiếu sót

### §8.1 Verification — KHỚP 6/6 trên dữ kiện 269 pristine (ref269/)

Chạy 08:48–08:49Z trên #251 (`/tmp/v2check270`: copy ref269 → rename 269→270, key render JSON `r269-*` → `r270-*` (chỉ nhãn), sed WDIR đầy đủ; wav tham chiếu `rvk270.wav`/`kfvol237.wav` copy từ kit 269 — byte-identical 253–270 nên dùng làm reference cho 269 là hợp lệ):

| thành phần | tái hiện | đã công bố 269 |
|---|---|---|
| analyze (tone/vid/vid head) | TÓM TẮT stereo 0,046882 dB / vid 0,065060 dB (gồm cửa sổ đầu cũng 0,046882 / 0,065060); dropout thực [0,0,0,0] (thô [0,0,0,0]) | KHỚP §2-269 (tone 0,046882; vid 0,065060) |
| max (6 chữ số) | tone max 0,046882 (b mp3 −0,5 L); vid max 0,065060 (a −0,5 L); top-5 khớp | khớp hoàn toàn |
| warmup | vid head L +0,023684/−0,011052/−0,012885/−0,013633 | khớp từng số |
| clock (a–d, q1–q7) | 0/4, 0/4, 4/4, 4/4, 2/4, 0/4, 0/4, 0/4, 0/4, 2/4, 0/4 (12/44) | khớp |
| volkey run4 | v2 max 0,162 dB; [0,1) Δ −0,986/−0,996; lag-fit 37 ms, residual 0,023 dB | khớp §3.1-269 từng số (run4 = 0,162) |
| kfvol run4 | W1' v2 R −0,0248 dB; W1-head v2 −0,1687/−0,1576; ramp R1 +0,2258/+0,0184 | khớp §3.2-269 từng số |

- **Ghi chú verify (trung thực):** lần chạy đầu analyze/max/warmup lỗi `KeyError: 'r270-pm1'` (key render JSON trong `render270-results.json` vẫn là `r269-*` — chưa rename nhãn); volkey run4 lỗi `FileNotFoundError: out/rvk270.wav` (chưa copy wav tham chiếu). Đã sửa đúng theo quy trình 269 (sed key `r269-` → `r270-` chỉ nhãn; copy `rvk269.wav` → `out/rvk270.wav`) và chạy lại: cả 6 khớp. Không sửa số đo, chỉ sửa nhãn/đường dẫn verify.
- **Kết quả verify ghi trong `/tmp/v2check270/verify270-out.txt`** (không để duy nhất ở /tmp — số đã ghi trong LIMITS này; kit `ref269/` trong hidden_files còn nguyên nên đợt sau verify lại được).

### §8.2 Thiếu sót (trung thực)

1. **P1/T4/T8/T56/T10 chưa nộp lúc P2 đóng** — chưa có đối chiếu độc lập cho P2 đợt này; DECODE-final/W1/Yên #134/CA/O8/(m) chờ các luồng đó; P2 chỉ ghi quan sát trực tiếp của mình (§7).
2. **Tone biên chỉ còn 0,000214 dB** (max 0,054786 dB, vượt ngưỡng cảnh báo 0,053 dB) — đã xem lại gain smoothing ở pan −0,5 (§2.1): không có hồi quy code, excursion đơn lẻ dưới tải; nhưng biên đã hết — 271 phải đo sâu smoothing nếu lặp lại >0,053 dB.
3. **Vid head 1/4 sạch (chuỗi 269 gãy)** — hiện tượng ramp/late-start dưới tải; không đổi phương pháp đo head; 271 đo tiếp vào khe yên.
4. **Đồng hồ 1/44 — tệ nhất kể từ 266** — sụt đồng đều toàn đợt dưới tải (warmup tất cả <300); đề xuất (f)-266 kích hoạt, parent quyết có xem lại chuẩn (ii) không.
5. **Cột "load1 cuối run" của volkey không tái hiện được** — script volkey không log load1 (kiểm cả log 269/270 + preview JSON); bỏ cột, không bịa số.
6. **Kfvol run4 đợt 269 bắt đầu 3 s trước khi P1 đổi bundle — KHÔNG lặp lại đợt này:** P1-270 không đổi bundle; cả 4 run kfvol đều trên DSS_eF7i (startedZ ghi trong results JSON).
7. **`ref269/`/`ref269pf/` nay đã có thật** — 271 verify trên đó (đừng dựng lại từ kit root), theo mẫu 269 dựng `ref268/`.

## §9. Đề xuất cho 271 (P2)

- (a) **Tone:** chuỗi 23 → 24 (đề xuất — ĐẠT 0/56 nhưng biên 0,0002 dB). Nếu 271 lại >0,053 dB: đo sâu gain smoothing ở pan −0,5 dưới tải có kiểm soát (load ≤3,0), đo trực tiếp hằng số thời gian smoothing thay vì chỉ đọc max pass.
- (b) **VID:** 0,076108 — tệ hơn 269 (0,065060). Giữ đo vào khe yên; nếu 271 VID lại >0,07 ở pass yên thì mới xem là xu hướng thật.
- (c) **Vid head:** 1/4 sạch (chuỗi 1 → 0 GÃY). Ngừng theo dõi tương quan n–head (đã bác ở 269); theo dõi ramp/late-start dưới tải thay cho n.
- (d) **Volkey:** giữ nguyên 8 run; max 0,166 dB (269: 0,163); residual run3 0,061 cao nhất dải — theo dõi, không vượt ngưỡng nào.
- (e) **W1':** chuỗi ≤0,0315 2 → 3 (đề xuất); max 0,0267 dB. Run4 không còn cao nhất — hết theo dõi "lời nguyền run4".
- (f) **Đồng hồ:** 1/44 + 0 pass trọn — **đề xuất (f)-266 KÍCH HOẠT** (1/44 ≤ 5/44); parent quyết có xem lại chuẩn (ii) không. Giữ chuẩn (ii) + warmup ≥300 mục tiêu tới khi parent quyết; đo vào khe yên, ĐẶC BIỆT ngay sau reboot khi máy yên nhất.
- (g) **Postfix:** chuỗi sạch 5 → 6 (đề xuất). Gãy 263 đóng điều tra (5 đợt liền 4/4 không tái hiện).
- (h) **Kit verification:** chạy ĐẦU đợt như 265/266/268/269/270 — và NHỚ: (1) redirect stdout vào file kết quả ngay (đừng để duy nhất ở /tmp — reboot wipe); (2) rename cả `out/` khi copy kit; (3) kiểm timeout trong `wait*-p2.sh` sau mỗi lần sed-copy; (4) `clock*.py` phải truyền đủ suffix argv; (5) verify volkey/kfvol trên dữ kiện ĐỢT TRƯỚC THẬT (refNNN) và đối chiếu với số đã công bố trong LIMITS, KHÔNG tin file `*-analyze-run*.txt` trong kit nếu chưa kiểm; (6) KHÔNG gọi `node measure*pf.mjs` trực tiếp (chỉ là thư viện) — driver AB là `render*pf-mix.mjs`, chạy 4 lần; (7) **KHÔNG sed file dữ liệu số** — `volkey*-gains.json` và mọi file `.json` dữ liệu phải copy nguyên, chỉ sed file code/script; (8) verify cần copy thêm `volkey*-gains.json` + `media/tone-stereo-8s.wav` + `probe*-kfvol.json` + `probe*-rvk.json` + `out/rvk*.wav` vào thư mục verify (ref không chứa); (9) `ref269/`/`ref269pf/` nay đã có thật — 271 verify trên đó, đừng dựng lại từ kit root; (10) **gate-check NGAY TRƯỚC MỖI lần ghi** (kể cả sửa LIMITS) — bài học F-269-P2-1 đã áp dụng xuyên suốt đợt này, 0 vi phạm.
- (i) **Reboot:** đợt này 0 reboot (#251 sống suốt đợt) — mẫu đúng: đợi GO thật rồi mới đo (KHÔNG đo theo trap-GO giả của driver bị giết; phân biệt trap handler chung với GO giả bằng dòng "ket thuc binh thuong" + 5/5 OK); mọi lần chạy bị giết thì CHẠY LẠI và LOẠI attempt lỗi hoàn toàn; kiểm lại btime/boot_id sau mỗi lần session bị gián đoạn.

---
*P2-270 nộp: `docs/PHASE9_ROUND270_P2_LIMITS.md` + `.done` + `paths-loop/phase9-round270-p2.txt`. Không viết §14.2. Không sửa MEMORY.md.*
