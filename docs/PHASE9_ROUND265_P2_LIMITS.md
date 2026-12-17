# PHASE9_ROUND265_P2_LIMITS — P2-265 (tone / volkey v2 / W1' / đồng hồ / postfix)

Đợt 265 — đợt thứ 73 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT).
Mở đợt: 08:35:51Z 09/12/2026 (15:35:51 +07). Hạn cứng 11:35:51Z (18:35:51 +07).
Nộp: ~10:13Z 09/12/2026 (trước hạn cứng ~1h22m).

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-264 (agg `docs/PHASE9_ROUND264_LIMITS.md` 92.504 B / `521533d3`, ĐỢT SẠCH #45, (q) parent-264 = 63):** r264 = 14/33/33/30; 204–264 = 776/3.227/3.028/2.984. Tone chuỗi 18 → 19; vid cửa sổ đầu chuỗi GIỮ 0; W1' chuỗi 2 → 3; postfix sạch 0 → 1; (A) chuỗi 0 → 1; sampler v2 BẬT 0 → 1; O8 GIỮ 13; 84l10-clean 0 → 1; 86n2-clean GIỮ 9; DECODE GIỮ 134; Marker GIỮ 154; STALE GIỮ 25. CA #96 = KHÔNG TÍNH (parent phán ngay ở (h)-264). F-218 48 → 49. Reboot #55/#56/#57 đều REBOOT THẬT. (m) #235 = 1 FINAL, #236 = 0 FINAL, #237 RAW = 1; n (m) 123/147. ENOSPC #233–#236 UNDETERMINED FINAL, chuỗi 135 → 139.
- **Boot lúc mở: #238** (btime 1796802594 = 07:49:54Z, boot_id `ac4c77c3-3eb6-431c-82e1-d8d05983e932`).
- **REBOOT #58 giữa đợt, GIỮA volkey run 4 (xem §7):** btime mới 1796809845 = **09:50:45Z**, boot mới **#239**, boot_id mới `41c46b4e-6863-486c-8105-88e578ea3a4c` — **parent kiểm trực tiếp lúc 10:01:40Z** (P2 xác minh lại độc lập lúc 10:14:56Z: btime + boot_id trên đĩa vẫn đúng #239, không có reboot thêm). Boot #238 sống 7.251 s (07:49:54Z → 09:50:45Z). Mọi phép đo tới 09:50:45Z đều trên #238; mọi phép đo sau đó trên #239 — ghi rõ boot từng phép.
- **Bundle: `index-BxpVwgFl.js`, md5 `d02b0425fcdd21253de025f71e6c4e8c`, 1.814.120 B** — KHÔNG ĐỔI sau reboot (kiểm lại 09:52:32Z + 10:00:56Z qua waiter). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI. `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263/264). Parent quyết GIỮ hay rebuild lại ở §14.2-265.
- **Kit:** `hidden_files/round265-p2/` + `round265-p2-postfix/`, copy từ kit 264, rename digit-safe 264→265, **0 leftover 264** trong code (trừ `ref*/`); `ref264/` 48 file, `ref263/` 48 file, `ref264pf/` 7 file. `volkey265-gains.json` byte-identical 263/264 (`7c4289a8`).
- **Verification kit: ĐÃ CHẠY + KHỚP 6/6** trên dữ kiện 263 pristine (`ref263/`) — xem §8. Lần chạy đầu (trước reboot) KHỚP; `/tmp/v2check265` bị reboot wipe nên chạy LẠI sau reboot (10:10–10:12Z), KHỚP lại toàn bộ (max/clock diff exit 0 sau chuẩn hoá nhãn; volkey/kfvol diff exit 0).

## §1. Verdict — ĐO MỚI 265 (parent quyết FINAL ở §14.2-265)

- **Tone: ĐẠT — max 0,047644 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **19 → 20**. Tốt hơn 264 (0,048732); biên mở lại 0,0063 → 0,0074 dB.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,068863 dB** — TỆ HƠN 264 (0,054600). Nghi do tải (a/b chạy lúc load1 6,93/4,90; c/d yên hơn 3,51/1,35), không phải hồi quy sản phẩm — xem §2.3.
- **Vid head (cửa sổ đầu): 4/4 SẠCH** (max 0,047928 < 0,05), nhưng **0/4 pass yên** → chuỗi GIỮ 0 (tiền lệ 260/261).
- **Volkey v2: 8/8 ĐẠT, max 0,162 dB** (run1–8: 0,159 / 0,159 / 0,162 / 0,144 / 0,159 / 0,161 / 0,160 / 0,158). Lần thứ 12 liên tiếp v2 max 0,159–0,163 dB. Lag-fit 37–38 ms.
- **W1' (kfvol v2): 4/4 ĐẠT, max 0,0295 dB** (run1–4 R: −0,0295 / −0,0272 / −0,0280 / −0,0293). Chuỗi ≤0,0315 dB đề xuất **3 → 4**. Run4 R −0,0293 — GIỐNG HỆT 264, vẫn chỉ cách ngưỡng chuỗi 0,0022 dB.
- **W1-head spike: KHÔNG tái phát.** Max 0,1671 dB (run4 v2) — trở lại dải 0,16 dB của 261/262/263; spike −0,42 dB của run3-264 KHÔNG lặp lại. Không cần đo sâu first-sound thêm (first-sound kfvol đã ghi ở §3.2).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 4/44 case ≥0,90×** (a 1, q1 1, q7 2); chỉ **1 pass yên (q2, 0/4)** → chuỗi GIỮ 0. Tệ thứ hai kể từ 262 (264: 10/44; 265: 4/44). q1–q3 máy yên (load1 0,54–0,72) mà đồng hồ vẫn tệ — tải không phải yếu tố quyết định duy nhất (nhất quán các đợt trước).
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`), start_time 0,978 cả hai, PSNR inf. Chuỗi sạch đề xuất **1 → 2**. P1-265 xác nhận độc lập: gãy postfix 263 KHÔNG TÁI HIỆN (4/4 render 0,978, byte-identical bản flat 263) — xem §5.4.
- **(A) ĐẠT (P3-265): 0 mẫu RMS=0 ở mọi pass** — chuỗi đề xuất **1 → 2**. **Sampler v2 KHÔNG CHẠY 265 (early-rate 0/14 = 0,0%)** — chuỗi BẬT đề xuất **1 → 0 (GÃY)** sau lần chạy đầu tiên ở 264.
- **tsc: exit 0** lúc 10:09:52Z (từ `apps/web`).
- **P2: 0 file trong mọi cửa DECODE S1/G1/D1** (quét P3-265 §13.2) **và 0 file trong W1-265** (cửa W1 mở SAU mọi đo P2 — xem §7.3).

## §2. Tone / VID / vid head (pan a–d, 09:33:48–09:37:18Z, UI 5/5, boot #238)

### §2.1 Tone — max 0,047644 dB, 0/56 ĐẠT

| pass | tone max (dB) | tại |
|---|---|---|
| a | 0,046649 | mp3 −0,5 R |
| b | 0,046692 | wav −0,5 R |
| c | **0,047644** | mp3 −0,5 L |
| d | 0,047358 | mp3 −0,5 L |

- Max toàn đợt **0,047644 dB** (pass c, mp3 −0,5 L). Top 5 toàn pan −0,5. Tốt hơn 264 (0,048732 dB, pass b wav −0,5 R); biên tới ngưỡng 0,055 dB mở lại 0,0063 → **0,0074 dB**. Không cần xem lại gain smoothing ở pan −0,5 (brief chỉ yêu cầu khi vượt 0,053 dB).
- Input RMS: wav/mp3 0,0442 (−27,09 dBFS); vid L 0,0441 (−27,11) / R 0,0442 (−27,10).

### §2.2 VID — max 0,068863 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | **0,068863** | −0,5 R | 6,93 |
| b | 0,063381 | −0,5 R | 4,90 |
| c | 0,028598 | +0,5 L | 3,51 |
| d | 0,016536 | −0,5 R | 1,35 |

- Tệ hơn 264 (0,054600). a/b (load1 cao) tệ hơn hẳn c/d (yên hơn) — tương quan tải rõ, nhưng chưa đủ kết luận hồi quy sản phẩm: cùng bundle, cùng audioEngine, render đối chiếu byte-identical 253–265. Ghi nhận để parent/T10 đối chiếu với load lúc đo của các luồng khác.

### §2.3 Vid head (cửa sổ đầu) — 4/4 SẠCH, 0/4 yên

| pass | head (dB) |
|---|---|
| a | +0,019479 |
| b | −0,002461 |
| c | +0,030460 |
| d | −0,047928 |

- Max |head| **0,047928 dB < 0,05 → 4/4 SẠCH**, nhưng **0/4 pass yên** (chuẩn yên: head ≤0,05 dB VÀ pass yên — theo tiền lệ 260/261, 4/4 sạch mà 0/4 yên thì chuỗi GIỮ 0). Chuỗi vid cửa sổ đầu đề xuất **GIỮ 0**.
- Dropout thực **[0,0,0,0]**; first sound a 97 / b 95 / c 95 / d 74 ms; loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (boot #238: run1–3; boot #239: run4–8 + kfvol 1–4)

### §3.1 Volkey v2 — 8/8 ĐẠT, max 0,162 dB

| run | boot | bắt đầu (Z) | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|---|---|
| 1 | #238 | 09:44:35 | 5.296 | 72,3 | 0,159 | 37 | 0,019 |
| 2 | #238 | 09:46:28 | 5.291 | 23,1 | 0,159 | 37 | 0,017 |
| 3 | #238 | 09:48:20 | 4.778 | 13,0 | 0,162 | 37 | 0,022 |
| 4 | #239 | 09:52:47 | 5.197 | 75,5 | 0,144 | 38 | 0,032 |
| 5 | #239 | 09:54:47 | 5.400 | 33,4 | 0,159 | 37 | 0,019 |
| 6 | #239 | 09:56:39 | 5.400 | 30,3 | 0,161 | 37 | 0,019 |
| 7 | #239 | 09:58:28 | 5.119 | 32,6 | 0,160 | 37 | 0,017 |
| 8 | #239 | 10:00:19 | 4.451 | 38,3 | 0,158 | 37 | 0,019 |

- **Run 4 attempt 1 CHẾT theo reboot #58:** bắt đầu 09:50:15Z trên #238, reboot #58 lúc 09:50:45Z (30 s sau, run cần ~90 s) giết cả vòng volkey + waiter P2 (session chết theo runtime restart). Trên đĩa KHÔNG có `volkey265-preview-run4.json` của attempt 1. **Run 4 chạy LẠI sạch trên #239, 09:52:45–09:54:45Z** (5.197 frame) — đây là run4 của record; KHÔNG còn lần đo nào khác của P2 vắt qua #58 (kfvol bắt đầu 10:02:45Z, tsc 10:09:52Z — đều sau reboot, trên #239). Waiter khởi động lại 09:52:41Z.
- V2 max toàn đợt **0,162 dB** (run3). Lần thứ 12 liên tiếp v2 max 0,159–0,163 dB — dải ổn định, không drift.
- Cửa sổ [0,1) Δ (lag tiếng đầu, không tính verdict): run1 −0,994/−1,005; run2 −0,784/−0,794; run3 −1,049/−1,058; run4 −1,237/−1,246; run5 −1,089/−1,099; run6 −0,788/−0,796; run7 −1,088/−1,099; run8 −0,716/−0,724 dB.
- Load1 lúc kết thúc từng run: run4 3,07 / run5 1,78 / run6 0,81 / run7 0,54 / run8 1,22.

### §3.2 Kfvol / W1' — 4/4 ĐẠT, max 0,0295 dB; W1-head KHÔNG spike

Chạy 10:02:45–10:04:35Z, toàn bộ trên #239 (gate CLEAR trước mỗi run; load1 2,48 / 2,23 / 1,61 / 1,58).

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) | W1 cũ [0,2, 0,8) v1 |
|---|---|---|---|---|
| 1 | +0,0165 / **−0,0295** | −0,1626 / −0,1524 | 0,0567 | −0,0294 / −0,0567 (VƯỢT R) |
| 2 | +0,0163 / **−0,0272** | −0,1636 / −0,1610 | 0,0779 | −0,0498 / −0,0779 (VƯỢT) |
| 3 | +0,0157 / **−0,0280** | −0,0090 / −0,0081 | 0,0231 | +0,0076 / −0,0212 (ĐẠT) |
| 4 | +0,0177 / **−0,0293** | −0,1671 / −0,1531 | 0,0837 | −0,0566 / −0,0837 (VƯỢT) |

- **W1' max 0,0295 dB (run1 R) — 4/4 ĐẠT.** Chuỗi ≤0,0315 dB đề xuất **3 → 4**. Run4 R −0,0293 = đúng số run4-264, vẫn cách ngưỡng chuỗi 0,0022 dB — chuỗi còn mong manh, theo dõi tiếp run4-266.
- **W1-head: KHÔNG spike ≥0,4 dB.** Max 0,1671 dB (run4 v2) — trở lại dải 0,16 dB của 261/262/263 (run1/run2/run4 đều ~0,16; run3 sạch 0,009). Spike −0,42 dB run3-264 KHÔNG lặp lại (lần thứ 3 trong 6 đợt KHÔNG xảy ra). Không đo sâu first-sound thêm — first-sound kfvol: run1–4 đều trong dải thường (xem JSON gốc `kfvol265-xcheck-results-runN.json`).
- W1 cũ (v1, [0,2, 0,8)): chỉ 1/4 ĐẠT (run3) — bị kéo bởi W1-head; W1' là verdict đứng (4/4).
- Ramp R1 (chẩn đoán): run1 dL −0,1050 / dR −0,3041; run2 +0,1120 / −0,0947; run3 +0,0642 / −0,1504; run4 +0,1699 / −0,0386.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 4/44 case ≥0,90× (pan q1–q7, 09:37:23–09:43:33Z, UI 5/5, boot #238)

| pass | case ≥0,90× | warmup (frame) | load1 lúc bắt đầu |
|---|---|---|---|
| a | 1/4 | 354 | 6,93 |
| b | 0/4 | 224 | 4,90 |
| c | 0/4 | 199 | 3,51 |
| d | 0/4 | 260 | 1,35 |
| q1 | 1/4 | 274 | 0,54 |
| q2 | 0/4 | 344 | 0,72 |
| q3 | 0/4 | 228 | 0,55 |
| q4 | 0/4 | 170 | 5,19 |
| q5 | 0/4 | 180 | 11,09 |
| q6 | 0/4 | 307 | 10,20 |
| q7 | 2/4 | 270 | 6,77 |

- **Tổng 4/44 case ≥0,90×** (a 1, q1 1, q7 2); chỉ **1 pass yên (q2, 0/4)** → **KHÔNG ĐẠT** chuẩn (ii), chuỗi GIỮ 0. Tệ thứ hai kể từ 262 (264: 10/44; 263: 23/44).
- Warmup GIỮ ≥300? Không — chỉ 3/11 pass ≥300 frame (a 354, q2 344, q6 307); thấp nhất q4 170. Warmup vẫn dao động 170–354 như các đợt trước, không phải nguyên nhân đơn lẻ.
- q1–q3 máy yên (load1 0,54–0,72) mà đồng hồ vẫn tệ (1/4, 0/4, 0/4) — nhất quán kết luận các đợt trước: tải không phải yếu tố quyết định duy nhất. Tránh chồng lịch đo nặng đã được tuân thủ trong khung đo đồng hồ (P1 đo H xong trước đó; P3 driver D1 đang chạy nền là tải đứng, không tránh được).

## §5. Postfix — SẠCH ×4 run AB + ducking + 1-clip + preview đa-lá (boot #238)

### §5.1 AB mix flat240/nested240 — 4/4 byte-identical (09:28:19–09:32:59Z)

- flat240 == nested240 mọi run (cả 4 run, pass A flat→nested + pass B nested→flat theo P1-265 §6.3 — P2 đo AB độc lập, P1 render lại xác nhận): wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0`; **start_time 0,978 cả hai**; PSNR inf; 337.920 frame = 7,04 s mỗi file.
- Chuỗi sạch đề xuất **1 → 2**.

### §5.2 Ducking + 1-clip

- Ducking M1: **−1,2185 / −1,2381 dB** (264: −1,2184 / −1,2380 — sai khác 0,0001 dB, trong nhiễu đo); M0 0,0000.
- 1-clip grid: −21,06…−21,08 dBFS tới 5,5 s ([0,00–0,25) L −21,4948 / R −21,4716; [5,25–5,50) L −21,0793 / R −21,0591); số đuôi **[5,50, 5,75) L −31,6955 / R −31,7589** (264: ≈ −31,70/−31,76 — khớp); [5,75–6,00) null (im sau khi clip hết).

### §5.3 Preview đa-lá

- Max |Δ| aligned **0,0133 dB** (W1 +0,0056/−0,0103; W2 +0,0122/+0,0119; W3 +0,0133/+0,0101); warmup 324 frame.

### §5.4 Gãy postfix 263 — P1-265 điều tra song song, KHÔNG tái hiện

- P1-265 §6: render lại flat240 + nested240 hai pass đổi thứ tự (flat trước / nested trước): cả 2 pass đều start_time flat = nested = **0,978**, wav/mp4 **byte-identical với bản flat của 263** (wav `9247185e`, mp4 `6318429b`), PSNR inf, dL = 0,0000 mọi cửa sổ. `dpkg -l | grep libav` (09:36Z): libav 6.1.1 song song 8.1.2; `ffmpeg -version` = **8.1.2**; dry-run render.js: lệnh ffmpeg giống hệt nhau từng byte trừ tên file output; filter graph audio giống hệt (1.208 ký tự).
- Kết luận P1 (P2 đồng thuận từ dữ kiện AB của mình): sự kiện nested start_time = 0 ở 263 là **1 lần duy nhất**, không lặp lại trong 4 lần render nested/flat ở 265 — giải thích phù hợp nhất: ffmpeg amix/adelay first-frame PTS nondeterminism hoặc trạng thái thoáng qua lúc chạy 263; **chưa ngã ngũ, không bịa nguyên nhân**. Không có thay đổi nào cho render.js (md5 `fac778ec` không đổi).

## §6. Render đối chiếu 6-spec + tsc

- Render đối chiếu 09:25:39–09:26:02Z: 6-spec khớp 263/264 tới 2 chữ số; md5 byte-identical 253–265 (wav pm1 `921be1f1`, pm0.5 `02f78807`, p0 `450a043c`, p0.5 `42f8927e`, p1 `c9943822`, vid-p−0,5 `d646d1db5`; mp4 pm1 `0c5bc256`, pm0.5 `5f97ac06`, p0 `34f3d604`, p0.5 `a6c9a27c`, p1 `737405b3`, vid-p−0,5 `43665a55`). `rvk265.wav` `e332aa90`; `kfvol237.wav` `ded03b96`, rms −25,33/−25,34.
- RMS (dBFS, 4 chữ số — từ `render265-results.json`):

| spec | L | R |
|---|---|---|
| pm1 | −27,1118 | — (mono L) |
| pm0.5 | −27,8237 | −35,4800 |
| p0 | −27,1095 | −27,1260 |
| p0.5 | −35,4752 | −27,7771 |
| p1 | — (mono R) | −27,1176 |
| vid-p−0,5 | −33,8378 | −41,5572 |

- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 10:09:52Z** (sau khi W1 đóng — xem §7.3).

## §7. DECODE / W1 / reboot — timeline + đối chiếu luồng khác

### §7.1 DECODE-265 (P3-265 là thẩm quyền; P3 đã nộp 09:46Z)

- Marker `DECODE-MEASURING` lên **08:46:54Z** (waiter P2 poll 45 s — S1 thật [08:46:28Z, 08:49:34Z] theo P3 §13.2), xuống **09:24:27Z** (waiter GO trong khoảng 09:23:42–09:24:27Z; GO thật 09:23:53Z).
- S1 **[08:46:28Z, 08:49:34Z]**: 31 file (P3 2 + T56 27 + T10 2). G1 **[08:49:34Z, 08:49:37Z]**: 4 file (toàn P3). D1 **[08:49:37Z, 09:23:53Z]**: 17 file (P3 13 + T56 4 — cùng nhóm T56 đã tính ở S1, không thêm F). Chỉ 1 cửa D1 duy nhất (không D1a/D1b/D1c như 264). **P2: 0 file trong mọi cửa** (P3 §13.2: "T7/P1/P2/T8/T1/T01/T4/T5/P4 vắng mặt hoàn toàn trong mọi cửa theo quét"). Đề xuất DECODE 265: **134 → 136 (2 F: T56 qua S1; T10 qua S1)** — parent/T10 phán.
- Caveat quét (P3): quét chạy 09:35:53Z, ~12 phút sau GO — rủi ro bỏ sót tương đương 264. Log ghi liên tục thoát quét mtime (T9 daemon, T4 poll-t4.log) — theo bài học đứng (7)-264 của parent (quét mtime là định nghĩa vận hành), P3 ghi nhận bỏ sót nhưng KHÔNG đề xuất +F (trạng thái F hai nhóm không đổi).
- **(A) ĐẠT — 0 mẫu RMS=0 ở mọi pass** (khoang đói lớn nhất 797,2 ms, pass c; vùng ph 290–291: 1.199 mẫu, 0 RMS=0). Chuỗi (A) đề xuất **1 → 2**. **Sampler v2 KHÔNG CHẠY (early-rate 0/14 = 0,0%)** — chuỗi BẬT đề xuất **1 → 0 (GÃY)** sau lần chạy đầu tiên ở 264.

### §7.2 Reboot giữa đợt — 09:50:45Z, giữa volkey run 4

- Boot #238 sống 07:49:54Z → 09:50:45Z (7.251 s); boot #239 btime 1796809845, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c`. **Reboot #58 — parent kiểm trực tiếp lúc 10:01:40Z** (P2 xác minh lại độc lập lúc 10:14:56Z: btime + boot_id vẫn đúng #239). P1 ghi #58 theo chuỗi liên tục (#53/#54 ở 263, #55/#56/#57 ở 264); T01/T2/T10 phán, parent phán cuối.
- Giết: volkey run 4 attempt 1 (bắt đầu 09:50:15Z, chết 30 s sau khi bắt đầu) + waiter P2 (session chết theo runtime restart) + wipe `/tmp` (gồm `/tmp/v2check265` verification lần 1 + log waiter). Không giết phép đo nào khác của P2 (pan/clock/render/postfix xong trước 09:43:33Z; volkey run1–3 đã lưu trên đĩa).
- Mọi bằng chứng đo nằm ở `hidden_files/round265-p2/` + `round265-p2-postfix/` (persistent), nguyên vẹn — đã verify lại sau reboot: bundle md5, audioEngine.ts, render.js, volkey run1–3 JSON, phân tích đã ghi. Verification chạy LẠI sau reboot, KHỚP (xem §8).
- T2-265 nộp TRƯỚC reboot nên chưa xử lý (m) #238: (m) #237 = 1 FINAL (đề xuất); n (m) 123/147. (m) #238/#239 chờ T10/parent.

### §7.3 W1-265 — mở SAU mọi đo P2

- Marker `W1-ACTIVE` (T4-265 attempt1, #239) lên **10:05:10Z**, `attempt-done-attempt1-41c46b4e` **10:08Z** (P2 quan sát trực tiếp trên đĩa lúc 10:05–10:10Z; T4 chưa nộp LIMITS lúc P2 nộp nên cửa chính xác chờ T4 quét — T4 là thẩm quyền).
- Mọi đo P2 xong TRƯỚC W1 mở: kfvol run4 xong 10:04:35Z; tsc chạy 10:09:23–10:09:52Z (SAU khi W1 đóng). P2 không ghi file nào vào repo-1 trong cửa W1. Gate CLEAR lúc viết LIMITS (10:12:13Z, `gate265.sh`: "sach (3 W1 + 4 DECODE vang)").
- P1-265 (nộp 10:01Z): **arm H BỊ BÁC** (pooled stab10 H = 19,9425 vs B = 17,4114, +2,53); **H1 VẪN MỞ**; FPS KHÔNG ĐẠT (cả 2 rep H đều sập off < 18); GIỮ REVERT frame-2 + tracked=1 + −3, MODE `frame`; tsc exit 0; tests 245–265 PASS; vite build exit 0 byte-identical với dist; click-test enhance-preview 8/8 PASS; W1-265 chưa xuất hiện tới lúc P1 nộp.
- T7-265: **CA #97 = run 7c03d959 — CHƯA PHÁN** (run đang chạy lúc T7 nộp); CA #96 parent đã phán KHÔNG TÍNH ở (h)-264. P2 không phán CA.

## §8. Verification kit + thiếu sót

### §8.1 Verification — KHỚP 6/6 trên dữ kiện 263 pristine (ref263/)

Chạy lần 1 trước reboot (KHỚP) + chạy lại sau reboot 10:10–10:12Z (KHỚP lại; `/tmp/v2check265` rebuilt: copy ref263 → rename 263→265, key render JSON `r263-*` → `r265-*` (chỉ nhãn), sed WDIR đầy đủ; wav tham chiếu `rvk265.wav`/`kfvol237.wav` byte-identical 253–265 nên dùng làm reference cho 263 là hợp lệ):

| thành phần | tái hiện | đã công bố 263 |
|---|---|---|
| analyze (tone/vid/vid head) | tone max 0,051036 (pass c mp3 −0,5 R); vid max 0,054872; vid head a +0,025374 | khớp từng số |
| max (6 chữ số) | diff vs `max263-results.txt` exit 0 (sau chuẩn hoá nhãn) | khớp |
| warmup | a 318 / b 260 / c 270 / d 199 | khớp từng số |
| clock (a–d, q1–q7) | 1/4, 0/4, 0/4, 0/4, 2/4, 4/4, 4/4, 4/4, 4/4, 4/4, 0/4 (23/44); diff exit 0 | khớp |
| volkey run4 | v2 max 0,158 dB; lag-fit 37 ms (n=101, residual 0,021 dB); diff exit 0 | khớp |
| kfvol run4 | W1' v2 R −0,0296 dB; diff exit 0 (trừ 1 dòng cảnh báo path probe trong bản 263) | khớp |

- Đính chính ghi chú cũ của P2: lag-fit volkey run4-263 là **37 ms** (file `volkey263-analyze-run4.txt` trên đĩa), không phải 38 ms như P2 ghi nhầm trong tóm tắt trước đó. Re-run xác nhận 37 ms.
- Cạm bẫy gặp khi chạy lại sau reboot: analyzer đọc WDIR hardcode (không nhận argv path) — phải copy script + sed WDIR; `volkey265-analyze.py` cần thêm `volkey265-gains.json` + `probe265-rvk.json` + `out/rvk265.wav` + `media/tone-stereo-8s.wav` trong thư mục verify (thiếu thì exit 1 ở bước lag-fit, sau khi đã in max); `kfvol265-xcheck-analyze.py` cảnh báo thiếu `probe263-kfvol.json` (path hardcode trong script 265) rồi fallback st=0.0 — cùng hành vi như bản 263, không ảnh hưởng số.

### §8.2 Thiếu sót (trung thực)

1. **Volkey run 4 attempt 1 chết theo reboot #58** (09:50:15Z → reboot 09:50:45Z) — không có file run4 của attempt 1; run4 của record là bản chạy lại trên #239 (09:52:45–09:54:45Z). Volkey 265 vì vậy chia 2 boot (run1–3 #238, run4–8 #239) — có tiền lệ 263 (chia #234/#235 do #54). **Không lần đo nào khác vắt qua #58** (kfvol + tsc đều sau reboot, trên #239).
2. **Verification lần 1 bị wipe khỏi /tmp theo reboot** — đã chạy lại đầy đủ sau reboot, KHỚP 6/6 (xem §8.1). File verify hiện tại nằm ở `/tmp/v2check265/` (ephemeral — sẽ mất nếu reboot nữa; số đã ghi trong LIMITS này là record).
3. **T4 chưa nộp LIMITS lúc P2 nộp** — cửa W1-265 chính xác (giờ mở/đóng + quét P2 có file trong W1 không) chờ T4; P2 chỉ ghi quan sát trực tiếp của mình (§7.3).
4. **T7/T2/T10/T5/T56/T8/P4 chưa đối chiếu hết lúc P2 nộp** — chỉ đọc P1/P3/T7/T2 (đã nộp). Các luồng còn lại do T10 tổng hợp.
5. Đồng hồ 265 tệ (4/44) nhưng P2 không đo thêm pass lặp để xác minh (hạn cứng + W1 mở sau đó); số đã đủ để verdict KHÔNG ĐẠT.

## §9. Đề xuất cho 266 (P2)

- (a) **Tone:** chuỗi 19 → 20 (đề xuất). Biên 0,0074 dB — vẫn an toàn, chưa cần xem lại gain smoothing.
- (b) **VID:** theo dõi a/b vs c/d theo load — nếu 266 vid lại tệ ở pass load cao thì ghi nhận là nhiễu tải đứng, không phải hồi quy; cân nhắc đo vid vào khe máy yên như đồng hồ.
- (c) **Volkey:** giữ nguyên 8 run; không đổi gì (dải 0,159–0,163 dB ổn định 12 đợt).
- (d) **W1':** theo dõi SÁT run4-266 — run4-265 R −0,0293, vẫn chỉ cách ngưỡng chuỗi 0,0315 đúng 0,0022 dB; nếu vượt thì chuỗi gãy ở 4.
- (e) **W1-head:** spike −0,42 dB không tái phát 265 — hạ theo dõi về mức thường (ghi max từng run như hiện tại, chỉ đo sâu nếu lại ≥0,4 dB).
- (f) **Đồng hồ:** 265 là đợt tệ thứ hai kể từ 262 (4/44). Giữ chuẩn (ii) + warmup ≥300 mục tiêu; đo vào khe máy yên; nếu 266 vẫn ≤5/44 thì đề xuất parent xem lại chuẩn (ii) hay chấp nhận đồng hồ là điểm yếu đứng của preview (không sửa code trên bằng chứng này).
- (g) **Postfix:** chuỗi sạch 1 → 2 (đề xuất). Gãy 263 đã có kết luận (không tái hiện 4/4 render) — đóng điều tra, chỉ mở lại nếu gãy tái xuất (khi đó chạy `ffmpeg -v debug` + giữ file gãy làm bằng chứng, đừng render lại mù — theo P1 §6.4).
- (h) **Kit verification:** chạy ĐẦU đợt như 265 (đã làm đúng lệ mới) — và chạy LẠI sau reboot nếu có (bài học 265: /tmp bị wipe).
- (i) **Reboot:** volkey run đang chạy khi reboot thì chạy lại run đó trên boot mới và ghi rõ boot từng run (như 265).

---
*P2-265 nộp: `docs/PHASE9_ROUND265_P2_LIMITS.md` + `.done` + `paths-loop/phase9-round265-p2.txt`. Không viết §14.2. Không sửa MEMORY.md.*
