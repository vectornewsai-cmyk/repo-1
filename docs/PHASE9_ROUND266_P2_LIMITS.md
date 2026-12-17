# PHASE9_ROUND266_P2_LIMITS — P2-266 (tone / volkey v2 / W1' / đồng hồ / postfix)

Đợt 266 — đợt thứ 74 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT).
Mở đợt: 11:35:51Z 09/12/2026 (18:35:51 +07). Hạn cứng 14:35:51Z (21:35:51 +07).
Nộp: LIMITS lần đầu 13:34:58Z (TRONG W1-266 — xem §7.3, F-266-P2-1 tự báo); đính chính sau khi W1 đóng ~13:42Z; `.done` tạo LẠI sau lần sửa cuối. Trước hạn cứng 14:35:51Z ~53 phút (quá hạn nộp sớm ~13:35:51Z do chờ W1 đóng để đính chính).

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-265 (agg `docs/PHASE9_ROUND265_LIMITS.md` 100.870 B / `e4ad042a`, ĐỢT SẠCH #46, (q) parent-265 = 65):** r265 = 14/33/33/31; 204–265 = 790/3.260/3.059/3.015. Tone chuỗi 19 → 20; (A) chuỗi 1 → 2; sampler v2 KHÔNG CHẠY (chuỗi BẬT 1 → 0 GÃY); O8 GIỮ 13; 84l10-clean 1 → 2; 86n2-clean 9 → 10; DECODE 134 → 137 (cộng T9 ghi tay LIMITS trong S1 — F-265-T9-1); F-265-T9-2 TÍNH (b2watch viết trong W1-1); Yên #130 1 lượt hợp lệ (chuỗi 0 → 1 HỒI PHỤC), P3' 81 → 82; (m) #237 = 1 FINAL (n → 124/148); Marker 154 → 155; STALE 25 → 26; CA #97 KHÔNG TÍNH (cf 6 s), F-218 49 → 50; Reboot #58 THẬT (#238 sống 7.251 s).
- **Boot lúc mở: #239** (btime 1796809845 = 09:50:45Z, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c` — P2 kiểm trực tiếp lúc 11:38:54Z).
- **REBOOT #59 giữa đợt, TRONG cửa D1a (xem §7):** btime mới 1796817232 = **11:53:52Z** (`/proc/stat` btime, khớp P3-266 §13.2), boot mới **#240**, boot_id mới `09416c60-d2ad-48d9-bf85-4e96d0104f2d` — P2 phát hiện độc lập lúc 11:55:06Z khi kiểm lại đĩa sau khi session chờ bị runtime restart gián đoạn (xem §7.2). Boot #239 sống 09:50:45Z → 11:53:52Z (**7.387 s**). Mọi phép đo P2 đều SAU GO (12:30:44Z), toàn bộ trên #240 — không phép đo nào vắt qua #59. (Lưu ý: `stat /proc/1` cho 1796817256 = 11:54:16Z là giờ process init, KHÔNG phải btime — dùng `/proc/stat` btime 1796817232.)
- **Bundle: `index-BxpVwgFl.js`, md5 `d02b0425fcdd21253de025f71e6c4e8c`, 1.814.120 B** — KHÔNG ĐỔI sau reboot (kiểm 12:04:54Z + lúc render 12:35:59Z). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI. `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263/264/265).
- **Kit:** `hidden_files/round266-p2/` + `round266-p2-postfix/`, copy từ kit 265, rename digit-safe 265→266, **0 leftover 265** trong code (trừ `ref*/`); `ref265/` 48 file, `ref264/` 48 file, `ref263/` 48 file, `ref265pf/` 7 file. `volkey266-gains.json` byte-identical 263/264/265 (`7c4289a8`). **Sửa trong lúc setup:** `wait266-p2.sh` timeout stale `11:05Z` (kế thừa từ sed-copy — đợt 266 mở 11:35:51Z nên timeout này đã qua trước khi đợt mở) → sửa tay thành `14:05:00Z` lúc 11:40Z, trước S1.
- **Verification kit: ĐÃ CHẠY + KHỚP 6/6** trên dữ kiện 265 pristine (`ref265/`) — xem §8. Chạy sau GO (12:34:36–12:35:07Z).

## §1. Verdict — ĐO MỚI 266 (parent quyết FINAL ở §14.2-266)

- **Tone: ĐẠT — max 0,046872 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **20 → 21**. Tốt hơn 265 (0,047644); biên mở lại 0,0074 → **0,0081 dB**. Không cần xem lại gain smoothing ở pan −0,5 (dưới 0,053 dB).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,075901 dB** — TỆ HƠN 265 (0,068863) và 264 (0,054600). Cả 4 pass đều chạy lúc load1 11,24–14,17 (cao nhất kể từ khi đo tone) — nghi do tải, không phải hồi quy sản phẩm (cùng bundle, cùng audioEngine, render đối chiếu byte-identical 253–266) — xem §2.2.
- **Vid head (cửa sổ đầu): 0/4 SẠCH, max |head| 2,678009 dB** (a −2,678 / b −1,304 / c −0,111 / d −0,656) — **GÃY so với 265 (4/4 SẠCH, max 0,047928)**. 0/4 pass yên (load1 11–14) → chuỗi GIỮ 0 (đã 0 từ 265; đầu 0/4 sạch nên không có cơ sở hồi phục). Cửa sổ đầu tone cũng nổ: max 1,494623 dB (pass d wav L) — đều LOẠI khỏi verdict theo (k)-229/F-217-P2-1, nhưng là tín hiệu tải rõ nhất đợt này — xem §2.3.
- **Volkey v2: 8/8 ĐẠT (giới hạn đứng ≤0,30 dB), max 0,219 dB** (run1–8: 0,133 / 0,219 / 0,148 / 0,161 / 0,145 / 0,146 / 0,154 / 0,145). **Dải ổn định 0,159–0,163 dB (12 đợt liên tiếp) GÃY** — run2 outlier [1,2) L +0,219 dB dưới tải (lag-fit residual 0,219, firstSound 297 ms, phân bố mẫu lệch). 7 run còn lại 0,133–0,161 dB, phần lớn DƯỚI band cũ. Lag-fit 37–43 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB theo (k)-250), max 0,0330 dB** (run1–4 R: −0,0252 / −0,0208 / −0,0231 / −0,0330). **Chuỗi ≤0,0315 dB GÃY 4 → 0** — run4 R −0,0330 VƯỢT ngưỡng chuỗi đúng 0,0015 dB (run4-264/265 đều −0,0293, chỉ cách 0,0022 dB — lần này đã vượt).
- **W1-head spike: KHÔNG tái phát.** Max 0,1637 dB (run4 v2) — trong dải 0,16 dB quen thuộc; spike ≥0,4 dB không xuất hiện đợt thứ 4 liên tiếp (sau 264).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (tệ nhất kể từ khi đo theo (ii); 265: 4/44; 264: 10/44); **0 pass yên** → chuỗi GIỮ 0. Warmup 139–236 frame, không pass nào ≥300. Load1 mọi pass 7,27–14,17 — máy chưa lúc nào yên trong khung đo.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`), start_time 0,978 cả hai, PSNR inf. Chuỗi sạch đề xuất **2 → 3**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 2 liên tiếp 4/4).
- **(A) ĐẠT (P3-266): 0 mẫu RMS=0 ở mọi pass** — chuỗi đề xuất **2 → 3**. **Sampler v2 CHẠY (early-rate 10/17 = 58,8%)** — chuỗi BẬT đề xuất **0 → 1 (HỒI PHỤC)** sau khi gãy ở 265.
- **tsc: exit 0** lúc 13:29:28Z (từ `apps/web`).
- **P2: 0 file trong mọi cửa DECODE S1/G1/D1a/D1b** (quét scan-2 của P3-266 §13.2). **NHƯNG VI PHẠM W1 — F-266-P2-1 (P2 tự báo, xem §7.3):** mọi PHÉP ĐO P2 đều ngoài W1 (xong 13:29:28Z), nhưng LIMITS/.done/paths đều ghi TRONG W1-266 (LIMITS birth 13:34:58Z, .done + paths 13:36:03Z; W1 mở 13:33:56Z). Đính chính sau khi W1 đóng (§7.3).

## §2. Tone / VID / vid head (pan a–d, 12:48:46–12:53:54Z, UI 5/5, boot #240)

### §2.1 Tone — max 0,046872 dB, 0/56 ĐẠT

| pass | tone max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0,046562 | wav −0,5 R | 11,53 |
| b | 0,046613 | wav −0,5 R | 11,24 |
| c | **0,046872** | wav −0,5 L | 12,89 |
| d | 0,046082 | mp3 −0,5 L | 14,17 |

- Max toàn đợt **0,046872 dB** (pass c, wav −0,5 L). Top 5 toàn pan −0,5 (c wav −0,5 L +0,046872; b wav −0,5 R +0,046613; a wav −0,5 R +0,046562; a mp3 −0,5 R +0,046375; a wav −0,5 L +0,046159) — khác 265 (top 5 mp3 chiếm đa số): đợt này wav chiếm 4/5 top. Tốt hơn 265 (0,047644 dB); biên tới ngưỡng 0,055 dB mở lại 0,0074 → **0,0081 dB**. Không cần xem lại gain smoothing ở pan −0,5 (dưới 0,053 dB).
- Input RMS: wav/mp3 0,0442 (−27,09 dBFS); vid L 0,0441 (−27,11) / R 0,0442 (−27,10).

### §2.2 VID — max 0,075901 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0,052159 | +0,5 L | 11,53 |
| b | 0,071483 | +0,0 L | 11,24 |
| c | **0,075901** | +0,0 R | 12,89 |
| d | 0,056892 | +0,5 R | 14,17 |

- Tệ hơn 265 (0,068863) và 264 (0,054600) — đợt thứ 2 liên tiếp VID tệ dần (0,0546 → 0,0689 → 0,0759). Cả 4 pass đều dưới load1 ≥11,24 (265: a/b load cao 6,93/4,90 tệ hơn c/d yên 3,51/1,35; 266: KHÔNG có pass yên nào để đối chiếu) — tương quan tải vẫn là giải thích phù hợp nhất: cùng bundle, cùng audioEngine, render đối chiếu byte-identical 253–266. Ghi nhận để parent/T10 đối chiếu với load lúc đo của các luồng khác; cân nhắc đo vid vào khe máy yên như đồng hồ (đề xuất cũ (b)-265, chưa thực hiện được đợt này vì load cao suốt khung đo).

### §2.3 Vid head (cửa sổ đầu) — 0/4 SẠCH, GÃY so với 265

| pass | head (dB) | load1 |
|---|---|---|
| a | −2,678009 | 11,53 |
| b | −1,304460 | 11,24 |
| c | −0,111358 | 12,89 |
| d | −0,655574 | 14,17 |

- Max |head| **2,678009 dB >> 0,05 → 0/4 SẠCH** (265: 4/4 sạch, max 0,047928). Đây là lần đầu kể từ 258 vid head 0/4 sạch? — đối chiếu: 262 chỉ 1/4 sạch (max 0,251382) → chuỗi gãy 1 → 0 (tiền lệ 258); 266: chuỗi đã 0 nên **GIỮ 0**.
- Cửa sổ đầu tone cũng nổ theo: wav L a +0,0195 / b +0,0149 / c −1,1219 / d −1,4946 dB; mp3 L a −0,1313 / b −0,0418 / c +0,0188 / d +0,0169 dB (theo `warmup266-results.txt`). Tone max GỒM cửa sổ đầu = 1,494623 dB (265: 0,047644 — cửa sổ đầu 265 hoàn toàn sạch); vid max GỒM cửa sổ đầu = 2,678009 dB.
- **Giải thích phù hợp nhất: tải cực cao lúc khởi động phát.** First sound sweep a 620 / b 307 / c 276 / d 408 ms (265: 97/95/95/74 ms — chậm hơn 3–6 lần); warmup a 203 / b 139 / c 182 / d 203 frame (265: 354/224/199/260). Cửa sổ đầu là ramp khởi động — dưới load1 11–14, media element khởi động giật, mẫu đầu phân bố lệch. KHÔNG phải hồi quy sản phẩm (verdict ngoài cửa sổ đầu vẫn ĐẠT cả tone lẫn VID; render đối chiếu byte-identical). Không đo sâu first-sound thêm — first-sound kfvol/volkey đã ghi ở §3.
- Dropout thực **[0,0,0,0]** (thô [1,2,1,2] — toàn bộ trước first sound, loại theo F-217-P2-2); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (toàn bộ trên #240; gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,219 dB; band 0,159–0,163 GÃY

| run | bắt đầu (Z) | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) | load1 cuối run |
|---|---|---|---|---|---|---|---|
| 1 | 13:06:09 | 3.228 | 200,0 | 0,133 | 41 | 0,050 | 7,94 |
| 2 | 13:08:36 | 2.986 | 297,1 | **0,219** | 43 | 0,219 | 8,28 |
| 3 | 13:10:54 | 5.026 | 174,2 | 0,148 | 39 | 0,030 | 7,37 |
| 4 | 13:12:57 | 4.787 | 12,5 | 0,161 | 37 | 0,015 | 6,75 |
| 5 | 13:14:57 | 3.503 | 104,5 | 0,145 | 38 | 0,033 | 7,40 |
| 6 | 13:17:10 | 3.623 | 182,6 | 0,146 | 39 | 0,055 | 7,44 |
| 7 | 13:19:22 | 4.522 | 220,6 | 0,154 | 39 | 0,029 | 6,69 |
| 8 | 13:21:30 | 4.887 | 98,9 | 0,145 | 39 | 0,041 | 6,27 |

- V2 max toàn đợt **0,219 dB** (run2). Tất cả 8 run ≤0,30 dB (giới hạn đứng) → **8/8 ĐẠT**. Nhưng **dải ổn định 0,159–0,163 dB qua 12 đợt (255–265) GÃY**: chỉ run4 (0,161) nằm trong band cũ; run1/3/5/6/7/8 ở 0,133–0,154 (DƯỚI band), run2 ở 0,219 (TRÊN band).
- **Run2 là outlier đơn lẻ, không phải drift hệ thống:** max 0,219 dB đến toàn bộ từ cửa sổ [1,2) L (+0,219; các cửa sổ khác 0,012–0,028 dB); phân bố mẫu [1,2) lệch (n=60, [1,0,1,2) n=18, [1,8,2,0) n=15, mean_ct 1,516 — so với mẫu cân bằng 265); lag-fit residual 0,219 dB (cao nhất đợt, gấp ~7 lần các run còn lại 0,015–0,055); firstSound 297,1 ms (muộn nhất đợt). Cùng mẫu nhiễu pha như run5-254 (đã fix bằng v2) nhưng lần này v2 KHÔNG đưa về được vì mẫu preview trong [1,2) quá thưa/lệch dưới tải (load1 cuối run 8,28, cao nhất 8 run).
- Frame dao động mạnh 2.986–5.026 (265: 4.451–5.400) và firstSound 12,5–297,1 ms (265: 13,0–75,5 ms) — cùng một nguyên nhân: tải cao + không đều giữa các run. Không run nào vắt qua reboot (tất cả sau GO, trên #240).
- Cửa sổ [0,1) Δ (lag tiếng đầu, không tính verdict): run1 −0,840/−0,852; run2 −0,819/−0,832; run3 −0,838/−0,849; run4 −1,023/−1,032; run5 −1,015/−1,024; run6 −0,795/−0,803; run7 −0,759/−0,771; run8 −1,053/−1,061 dB.

### §3.2 Kfvol / W1' — 4/4 ĐẠT (ngưỡng 0,049); chuỗi ≤0,0315 GÃY ở run4

Chạy 13:25:08–13:27:45Z, toàn bộ trên #240 (gate CLEAR trước mỗi run; load1 cuối run 5,93 / 6,02 / 5,89 / 5,77). W1-266 CHƯA MỞ trong lúc đo (xem §7.3) — cả 4 run đều NGOÀI W1.

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) | W1 cũ [0,2, 0,8) v1 |
|---|---|---|---|---|
| 1 | +0,0176 / **−0,0252** | −0,1624 / −0,1566 | 0,0635 | −0,1495 / −0,1427 (VƯỢT) |
| 2 | +0,0190 / **−0,0208** | −0,0120 / −0,0033 | 0,0253 | −0,0247 / −0,0166 (ĐẠT) |
| 3 | +0,0189 / **−0,0231** | −0,0770 / −0,0650 | 0,0513 | −0,1141 / −0,1040 (VƯỢT) |
| 4 | +0,0205 / **−0,0330** | −0,1637 / −0,1608 | 0,0673 | −0,1318 / −0,1290 (VƯỢT) |

- **W1' max 0,0330 dB (run4 R) — 4/4 ĐẠT** (ngưỡng 0,049 dB theo (k)-250). Nhưng **chuỗi ≤0,0315 dB GÃY 4 → 0**: run4 R −0,0330 vượt ngưỡng chuỗi đúng 0,0015 dB. Run4-264 và run4-265 đều R −0,0293 (cách ngưỡng 0,0022 dB) — "lời nguyền run4" lần này đã thành hiện thực; kênh R W1' trôi âm dần qua các run trong đợt (run1 −0,0252 → run2 −0,0208 → run3 −0,0231 → run4 −0,0330).
- **W1-head: KHÔNG spike ≥0,4 dB.** Max 0,1637 dB (run4 v2) — trong dải 0,16 dB quen thuộc (261/262/263/265); run2 sạch 0,0120. Spike −0,42 dB run3-264 KHÔNG lặp lại đợt thứ 4 liên tiếp. Không đo sâu first-sound thêm.
- W1 cũ (v1, [0,2, 0,8)): chỉ 1/4 ĐẠT (run2) — bị kéo bởi W1-head; W1' là verdict đứng (4/4).
- Ramp R1 (chẩn đoán): run1 dL −0,0365 / dR −0,2286; run2 +0,2450 / +0,0506; run3 +0,0972 / −0,1108; run4 −0,0912 / −0,2979.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 0/44 case ≥0,90× (pan q1–q7, 12:54:14–13:01:40Z, UI 5/5, boot #240)

| pass | case ≥0,90× | warmup (frame) | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0/4 | 203 | 11,53 |
| b | 0/4 | 139 | 11,24 |
| c | 0/4 | 182 | 12,89 |
| d | 0/4 | 203 | 14,17 |
| q1 | 0/4 | 194 | 8,86 |
| q2 | 0/4 | 216 | 8,33 |
| q3 | 0/4 | 223 | 7,74 |
| q4 | 0/4 | 229 | 7,27 |
| q5 | 0/4 | 210 | 7,39 |
| q6 | 0/4 | 219 | 7,64 |
| q7 | 0/4 | 236 | 8,09 |

- **Tổng 0/44 case ≥0,90×** — tệ nhất kể từ khi đo theo chuẩn (ii) (265: 4/44; 264: 10/44; 263: 23/44). **0 pass yên** → **KHÔNG ĐẠT** chuẩn (ii), chuỗi GIỮ 0. Tỉ lệ cao nhất chỉ 0,71× (q4 vid, q5 wav-steps); đa số 0,44–0,68×.
- Warmup GIỮ ≥300? Không — **0/11 pass ≥300 frame** (cao nhất q7 236, thấp nhất b 139). Warmup thấp nhất kể từ khi theo dõi (265: 170–354, 3/11 pass ≥300).
- Load là yếu tố áp đảo đợt này: mọi pass đều chạy lúc load1 ≥7,27 (q4 thấp nhất), a–d ≥11,24 — máy chưa lúc nào yên trong khung đo (P1-266 cũng ghi loadavg 8–16, FPS sập cả 4 run). Khác 265 (q1–q3 yên 0,54–0,72 mà đồng hồ vẫn tệ) — đợt này KHÔNG có pass yên nào để tách yếu tố tải ra khỏi yếu tố hệ thống; kết luận "tải không phải yếu tố duy nhất" của 265 vẫn đứng, nhưng 266 không bổ sung bằng chứng mới cho phía đó.
- P2 không đo thêm pass lặp để xác minh (hạn nộp ~13:35Z + W1 có thể mở sau đó); số đã đủ để verdict KHÔNG ĐẠT.

## §5. Postfix — SẠCH ×4 run AB + ducking + 1-clip + preview đa-lá (boot #240)

### §5.1 AB mix flat240/nested240 — 4/4 byte-identical (12:36:55–12:45:25Z)

- flat240 == nested240 mọi run (cả 4 run, cùng thứ tự flat→nested): wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0`; **start_time 0,978 cả hai**; PSNR inf; W1/W2/W3 dL = dR = 0,0000 (cả aligned); S1/S2 dL = dR = 0,0000; frames t=2 đỏ / t=4 xanh / t=0,5 đen / t=6,2 xanh / t=7,5 đen (khớp 265); grid [5,50,5,75) L −31,6847 / R −31,7637.
- Chuỗi sạch đề xuất **2 → 3**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 2 liên tiếp 4/4 render byte-identical) — điều tra đóng, chỉ mở lại nếu gãy tái xuất (khi đó chạy `ffmpeg -v debug` + giữ file gãy làm bằng chứng, theo P1 §6.4-265).

### §5.2 Ducking + 1-clip

- Ducking M1: **−1,2185 / −1,2381 dB** (265: −1,2185 / −1,2381 — KHỚP TUYỆT ĐỐI tới 4 chữ số); M0 0,0000.
- 1-clip grid: −21,06…−21,08 dBFS tới 5,5 s ([0,00–0,25) L −21,4948 / R −21,4716; [5,25–5,50) L −21,0793 / R −21,0591); số đuôi **[5,50, 5,75) L −31,6955 / R −31,7589** (265: −31,6955/−31,7589 — khớp tuyệt đối); [5,75–6,00) null (im sau khi clip hết).

### §5.3 Preview đa-lá

- Max |Δ| aligned **0,0125 dB** (W1 +0,0061/−0,0105; W2 −0,0064/+0,0001; W3 +0,0125/+0,0090); warmup-throwaway 343 frame (265: 324).

## §6. Render đối chiếu 6-spec + tsc

- Render đối chiếu 12:35:39–12:36:23Z: 6-spec khớp 263/264/265 tới 2 chữ số; md5 byte-identical 253–266 (wav pm1 `921be1f1`, pm0.5 `02f78807`, p0 `450a043c`, p0.5 `42f8927e`, p1 `c9943822`, vid-p−0,5 `d646d1db5`; mp4 pm1 `0c5bc256`, pm0.5 `5f97ac06`, p0 `34f3d604`, p0.5 `a6c9a27c`, p1 `737405b3`, vid-p−0,5 `43665a55`). `rvk266.wav` `e332aa90`; `kfvol237.wav` `ded03b96`, rms −25,33/−25,34.
- RMS (dBFS, 4 chữ số — từ `render266-results.json`):

| spec | L | R |
|---|---|---|
| pm1 | −27,1118 | — (mono L) |
| pm0.5 | −27,8237 | −35,4800 |
| p0 | −27,1095 | −27,1260 |
| p0.5 | −35,4752 | −27,7771 |
| p1 | — (mono R) | −27,1176 |
| vid-p−0,5 | −33,8378 | −41,5572 |

- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 13:29:28Z** (sau khi W1 chưa mở — xem §7.3).

## §7. DECODE / W1 / reboot — timeline + đối chiếu luồng khác

### §7.1 DECODE-266 (P3-266 là thẩm quyền; P3 đã nộp — LIMITS mtime 13:26:49Z)

- S1 **[11:45:10Z, 11:48:18Z]** (smoke att1 exit=0 trên #239; SỚM 1m18s so mốc dự kiến 11:46:28Z trong brief — P3 làm nhanh). G1 **[11:48:18Z, 11:49:20Z]** (62 s — không phải 3 s danh nghĩa như 265; marker HẠ trong gap). D1a **[11:49:20Z, 11:54:27Z]** (driver rerun sau reboot, xem §7.2). D1b **[11:56:38Z, 12:30:44Z]** (driver restart trên #240). **GO 12:30:44Z** (driver log: "MARKER DECODE-MEASURING GO (trap, driver-266 ket thuc/bi kill)"; P2 quan sát marker VẮNG lúc 12:33:49Z, gate CLEAR 12:34:26Z).
- Quét DECODE scan-2 (CHÍNH THỨC) 13:14:20–13:17:38Z, 253.861 file: S1 3 file, G1 11 file, D1a 7 file, D1b 16 file. **P2: 0 file trong mọi cửa** (P3 §13.2: "T56/T10/T7/T5/T8/T1/T2/P1/P2 vắng mặt mọi cửa theo quét"; repo-1: 0 file đổi trong mọi cửa). Đề xuất DECODE 266: **137 → 139 (2 F: T01 qua S1; T4 qua D1a)** — parent/T10 phán.
- **Tranh chấp S1 (P3 §13.3, P2 không phán — ghi nhận hai phía):** file nháp `round266-t01/gap-append-266-draft.md` (birth+mtime 11:47:34Z) nằm trong S1 theo định nghĩa đứng (cửa smoke [11:45:10Z, 11:48:18Z]) và theo mốc brief (11:46:28Z) → P3 đề xuất F-266-T01-1; T01/T2/T56 tính S1 mở 11:49:20Z theo birth của file marker → nháp SẠCH. Parent/T10 phán.
- **(A) ĐẠT — 0 mẫu RMS=0 ở mọi pass** (P3 §10.1: long/a/b/c/d/smoke, ph1, sau first sound; 0 chuỗi ≥3). Chuỗi (A) đề xuất **2 → 3**. **Sampler v2 CHẠY (early-rate long+a 10/17 = 58,8% > 15%)** — `SAMPLER266-ON` 12:11:51Z; chuỗi BẬT đề xuất **0 → 1 (HỒI PHỤC)** sau khi gãy ở 265.

### §7.2 Reboot #59 — 11:53:52Z, TRONG cửa D1a

- Boot #239 sống 09:50:45Z → 11:53:52Z (7.387 s); boot #240 btime 1796817232, boot_id `09416c60-d2ad-48d9-bf85-4e96d0104f2d`. **Reboot #59 — P2 phát hiện độc lập lúc 11:55:06Z** (boot_id đổi + uptime 1 phút); P3-266 §13.2 xác nhận cùng mốc 11:53:52Z (T01/T2/T56 ghi S1 theo marker-birth — theo cửa P3, reboot nằm trong **D1a**, không phải S1). Số hiệu #59 theo chuỗi liên tục (#58 ở 265) — T01/T2/T10 phán, parent phán cuối THẬT/KHÔNG.
- Giết: session chờ của P2 (proc_1cea141b1d50 — sleep + ls chỉ-đọc, KHÔNG ghi gì; P2 kiểm lại đĩa trực tiếp thay vì tin kết quả cũ, phát hiện #59 nhờ lần kiểm này — cùng mẫu T56/T10 ở 265) + driver D1a của P3 (long OK att1 xong 11:54:27Z? — xem ghi chú dưới) + /tmp WIPE (lần 7; `/tmp/v2check266` chưa tạo nên không mất gì). Không giết phép đo nào của P2 (mọi đo P2 đều sau GO 12:30:44Z, trên #240).
- P3 driver restart 11:56:38Z trên #240 (log: "CANH BAO: marker DECODE da co truoc khi driver bat dau (stale tu lan chay truoc/reboot?) — dat lai, tiep tuc"); long OK att1 12:02:14Z, normal-a OK 12:11:44Z, normal-b OK 12:19:13Z, normal-c/d sau đó, GO 12:30:44Z, 5/5 OK att1.
- Ghi chú giờ: driver-266.log dòng "11:54:27 long att1 xong exit=0" nằm TRƯỚC dòng restart 11:56:38Z — đó là long att1 của lần chạy TRƯỚC reboot (trên #239, trong D1a), không phải sau reboot; P3 là thẩm quyền cho timeline driver.

### §7.3 W1-266 — 1 cửa duy nhất W1-1 [13:33:56Z, ~13:37:42Z+]; P2 VI PHẠM W1 KHI NỘP (F-266-P2-1, tự báo)

- W1-1 mở **13:33:56Z** (3 marker W1-ACTIVE cùng birth 13:33:56.21Z: repo-1, hidden_files, round266-t4 — T4 attempt1, boot #240); `attempt-done-attempt1-09416c60` **13:37:42Z** (dài ~3m46s); marker VẮNG lúc P2 kiểm 13:41:13Z; gate CLEAR 13:41:24Z. Cửa chính xác (giờ đóng) chờ T4 quét — T4 là thẩm quyền. Yên #131 chờ T4-266 phán (T4 chưa nộp lúc P2 đính chính).
- **Mọi PHÉP ĐO P2 đều NGOÀI W1** (phép đo cuối: tsc 13:29:28Z; kfvol run4 xong 13:27:45Z; volkey run8 xong 13:23:35Z — tất cả TRƯỚC khi W1 mở 13:33:56Z). Số đo không bị ảnh hưởng.
- **F-266-P2-1 (W1) — P2 TỰ BÁO:** P2 ghi **LIMITS (birth 13:34:58Z, +62 s sau khi W1 mở) + 4 lần sửa (13:35:26–13:35:55Z) + `.done` + paths (13:36:03Z) — TẤT CẢ TRONG W1-1**. Nguyên nhân gốc: P2 kiểm gate lần cuối lúc 13:29:28Z (sau tsc, W1 chưa mở) rồi làm 3 lượt exec chỉ-đọc gom số (~13:29–13:31Z) và viết LIMITS mà KHÔNG gate-check lại ngay trước khi viết — đúng bẫy F-242-P2-4 (P2 viết chunk LIMITS 21 s sau khi W1 mở). Tác động: 1 file LIMITS 29 KB + 2 file cờ 0/34 B ghi trong cửa yên; tải ghi không đáng kể, nhưng luật W1 tính theo lần ghi, không theo tải — P2 không tự miễn trừ. **Đính chính này viết SAU khi W1 đóng (gate CLEAR 13:41:24Z); `.done` tạo LẠI sau lần sửa cuối (theo tiền lệ P2-260/T9-265).** T4 quét W1-266 sẽ thấy các file này — parent/T10 phán F-266-P2-1 TÍNH/KHÔNG và chuỗi 0-vi-phạm.
- Bài học đứng mới (cho 267): **gate-check NGAY TRƯỚC khi viết LIMITS/.done/paths, không chỉ trước khi đo** — cửa W1 có thể mở trong vài phút gom số/viết file (đợt này: 13:29:28Z sạch → 13:33:56Z mở, chỉ 4m28s sau).
- Quan sát thêm (không phán — T4 là thẩm quyền): T4-266 `poll-wait-t4-266` start 11:39:57Z ghi `deadline=2026-12-09T11:00:00Z` — mốc này ĐÃ QUA lúc poller spawn (kế thừa từ sed-copy kit 265, như lỗi timeout của `wait266-p2.sh` mà P2 đã sửa). T4 phán deadline poller của mình có ảnh hưởng gì không.
- P1-266 (đã nộp): **arm I BỊ BÁC** (pooled stab10 I = 19,6458 vs B = 19,6813, −0,04; cùng đợt I tốt hơn B 2,30 nhưng vẫn xa bar ≤15); **H1 VẪN MỞ**; FPS KHÔNG ĐẠT (cả 4 run sập, loadavg 8–16); delayMs = 0 mọi snapshot ở cả 2 rep I (arm I live đúng thiết kế) — giả thuyết "khung hiển thị lệch" bị LOẠI TRỪ ở vai trò gốc chính; trục tiếp theo: estimator.
- T7/T2/T5/T56/T8/T9/T10: T2/T7/T8/T56 đã nộp (T56 LIMITS có, chưa `.done` lúc P2 kiểm 13:29Z); T4/T5/T9/T10 chưa nộp lúc P2 nộp — (m)/ENOSPC/Replay/pin/CA/Yên #131 do các luồng đó + T10 tổng hợp.

## §8. Verification kit + thiếu sót

### §8.1 Verification — KHỚP 6/6 trên dữ kiện 265 pristine (ref265/)

Chạy sau GO 12:34:36–12:35:07Z (`/tmp/v2check266`: copy ref265 → rename 265→266, key render JSON `r265-*` → `r266-*` (chỉ nhãn), sed WDIR đầy đủ; wav tham chiếu `rvk266.wav`/`kfvol237.wav` byte-identical 253–266 nên dùng làm reference cho 265 là hợp lệ):

| thành phần | tái hiện | đã công bố 265 |
|---|---|---|
| analyze (tone/vid/vid head) | tone max 0,047644 (pass c mp3 −0,5 L); vid max 0,068863; vid head a +0,019479 | khớp từng số (chỉ khác nhãn `pan265a`→`pan266a`) |
| max (6 chữ số) | diff stdout-vs-265 exit 0 | khớp |
| warmup | a 354 / b 224 / c 199 / d 260 | khớp từng số (chỉ khác nhãn `ĐỢT 265`→`ĐỢT 266`) |
| clock (a–d, q1–q7) | 1/4, 0/4, 0/4, 0/4, 1/4, 0/4, 0/4, 0/4, 0/4, 0/4, 2/4 (4/44); diff exit 0 | khớp |
| volkey run4 | v2 max 0,144 dB; lag-fit 38 ms (n=105, residual 0,032 dB); diff exit 0 (trừ nhãn `rvk265`→`rvk266`, `đợt 265`→`đợt 266`) | khớp |
| kfvol run4 | W1' v2 R −0,0293 dB; diff exit 0 (trừ nhãn `P2-265`→`P2-266`) | khớp |

- **Bài học verification đợt này (ghi lại để 267 không lặp):** lần chạy đầu, P2 diff file `analyze266-results.txt`/`max266-results.txt`/`warmup266-results.txt` trong `/tmp/v2check266` với `expected/` và thấy "KHỚP" — nhưng đó là so file với chính nó: các script analyze/max/warmup **chỉ in ra stdout, KHÔNG ghi file kết quả** (file trong kit là bản P2-265 redirect tay từ stdout). P2 phát hiện khi thấy mtime file 11:39 (giờ rename) sau khi chạy script 13:01Z, và đã chạy LẠI đúng cách (diff stdout vs expected) — KHỚP thật. **Lệ mới: sau khi chạy analyze/max/warmup/clock, LUÔN redirect stdout vào file `*-results.txt` ngay (`python3 analyze266.py > analyze266-results.txt`); verification diff stdout, không diff file.**
- Cạm bẫy gặp khi setup verify (như 265): analyzer đọc WDIR hardcode (không nhận argv path) — phải copy script + sed WDIR; `volkey266-analyze.py` cần thêm `volkey266-gains.json` + `probe266-rvk.json` + `out/rvk266.wav` + `media/tone-stereo-8s.wav` trong thư mục verify; key render JSON phải sed `r265-` → `r266-` trong nội dung (chỉ rename tên file thì `KeyError: 'r266-pm1'`); `out/rvk265.wav` trong kit KHÔNG được rename (rename chỉ top-level) — phải copy tay thành `out/rvk266.wav` trong thư mục verify.

### §8.2 Thiếu sót (trung thực)

1. **Vid head 0/4 SẠCH + đồng hồ 0/44 dưới tải cực cao nhưng P2 không đo lại pass lặp vào khe yên** (hạn nộp ~13:35Z; load cao suốt khung đo, không có khe yên nào). Verdict KHÔNG ĐẠT đã đủ dữ kiện, nhưng không tách được yếu tố tải khỏi yếu tố hệ thống đợt này — parent/T10 đối chiếu load các luồng khác.
2. **T4/T5/T9/T10 chưa nộp lúc P2 nộp** — W1-266 (chưa mở), (m)/ENOSPC/Replay/pin/CA/Yên #131 chờ các luồng đó; P2 chỉ ghi quan sát trực tiếp của mình (§7.3).
3. **MEMORY.md BỊ SỬA NGOÀI LẦN 7 trong đợt 266** (tiến trình bảo trì bộ nhớ nền xóa mục đợt 243 + 244 để vừa ngân sách — P2 phát hiện qua system file watcher trong lúc làm việc; MEMORY.md mtime 12:54:43Z lúc P2 kiểm; nội dung thêm mới về mockup VCut v2 là ĐÚNG). P2 KHÔNG sửa MEMORY.md (luật cứng); parent xử lý theo lệ đứng (khôi phục dạng ngắn như lần 6).
4. **Kit copy có 2 di vật sed:** `wait266-p2.sh` timeout stale 11:05Z (đã sửa → 14:05Z trước S1) và `out/rvk265.wav` không rename (không ảnh hưởng đo — render266-vk.mjs tạo mới `rvk266.wav`; chỉ ảnh hưởng setup verify, đã xử lý tay — xem §8.1). Đề xuất 267: rename cả `out/` khi copy kit.
5. **Volkey run2 outlier (0,219 dB) không chạy lại** — 8/8 ĐẠT theo giới hạn đứng ≤0,30 dB nên không cần chạy lại để verdict; số outlier giữ nguyên làm dữ kiện (không giấu, không làm tròn xuống band cũ).
6. **F-266-P2-1 (W1, tự báo — xem §7.3):** LIMITS/.done/paths ghi trong W1-266 (13:34:58–13:36:03Z; W1 mở 13:33:56Z) vì P2 không gate-check lại ngay trước khi viết. Đính chính sau khi W1 đóng; `.done` tạo LẠI sau lần sửa cuối. Chuỗi 0-vi-phạm chờ parent phán (F-265-T9-2 đã TÍNH ở 265 nên chuỗi đang 0).

## §9. Đề xuất cho 267 (P2)

- (a) **Tone:** chuỗi 20 → 21 (đề xuất). Biên 0,0081 dB — an toàn nhất kể từ 264 (0,0063). Chưa cần xem lại gain smoothing.
- (b) **VID:** tệ dần 3 đợt (0,0546 → 0,0689 → 0,0759) — nhưng cả 3 đợt đều trùng với load đo tăng; nếu 267 đo được pass yên mà VID vẫn >0,07 thì mới xem là xu hướng thật. Đo vid vào khe máy yên (đề xuất (b)-265, chưa làm được 2 đợt liền).
- (c) **Vid head:** 0/4 sạch đợt này — theo dõi sát ở 267: nếu head lại sạch 4/4 khi load bình thường thì xác nhận nguyên nhân tải; nếu vẫn nổ khi load bình thường thì điều tra ramp khởi động (first-sound muộn 276–620 ms là manh mối).
- (d) **Volkey:** giữ nguyên 8 run; band 0,159–0,163 đã gãy — KHÔNG cố ép số về band cũ (run2 outlier giữ nguyên). Theo dõi phân bố mẫu [1,2): nếu lại lệch (n<70 hoặc mean_ct lệch >0,02) thì ghi nhận là nhiễu tải, không phải lỗi gain.
- (e) **W1':** chuỗi ≤0,0315 GÃY 4 → 0 (run4 −0,0330). Tính lại từ 0 ở 267; theo dõi run4 tiếp (3 đợt liền run4 cao nhất: −0,0293/−0,0293/−0,0330 — mẫu hệ thống, không phải ngẫu nhiên).
- (f) **Đồng hồ:** 0/44 là tệ nhất kể từ (ii). Giữ chuẩn (ii) + warmup ≥300 mục tiêu; đo vào khe máy yên; nếu 267 vẫn ≤5/44 thì đề xuất parent xem lại chuẩn (ii) hay chấp nhận đồng hồ là điểm yếu đứng của preview (không sửa code trên bằng chứng này) — đề xuất cũ (f)-265, vẫn đứng.
- (g) **Postfix:** chuỗi sạch 2 → 3 (đề xuất). Gãy 263 đóng điều tra (2 đợt liền 4/4 không tái hiện).
- (h) **Kit verification:** chạy ĐẦU đợt như 265/266 — và NHỚ redirect stdout vào file kết quả ngay (bài học §8.1); rename cả `out/` khi copy kit; kiểm timeout trong `wait*-p2.sh` sau mỗi lần sed-copy (bài học §0).
- (i) **Reboot:** mọi đo P2 đợt 266 đều sau GO trên #240 nên không run nào vắt qua #59 — mẫu đúng: đợi GO rồi mới đo (như 265, trừ volkey run4 attempt 1 chết theo #58). Giữ nguyên.

---
*P2-266 nộp: `docs/PHASE9_ROUND266_P2_LIMITS.md` + `.done` + `paths-loop/phase9-round266-p2.txt`. Không viết §14.2. Không sửa MEMORY.md.*
