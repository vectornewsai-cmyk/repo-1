# PHASE9_ROUND271_P2_LIMITS — P2-271 (tone / volkey v2 / W1' / đồng hồ / postfix)

Đợt 271 — đợt thứ 78 thực chạy theo hướng mới (đợt 267 BỎ QUA vì chốt chặn main-chat).
Mở đợt: 14:35:51Z 10/12/2026 (21:35:51 +07). Hạn cứng 17:35:51Z (00:35:51 +07 11/12).
Nộp: LIMITS chốt ~16:20Z 10/12/2026 (xem mtime/.done). Trước FREEZE ~16:35:51Z.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-270 (agg `docs/PHASE9_ROUND270_LIMITS.md` 98.333 B / `d200b925`, KHÔNG SẠCH):** r270 = 15/35/35/31; 204–270 = 847/3.395/3.180/3.133; (q) parent-270 = 73. Tone ĐẠT 0/56, max 0,054786 dB, chuỗi 23→24 — NHƯNG biên chỉ 0,000214 dB, VƯỢT ngưỡng cảnh báo 0,053 dB; 1 lần vượt đơn lẻ dưới tải cao (load1 8,41), không phải hồi quy hệ thống. VID 0/28 (max 0,076108 dB); vid head 1/4 SẠCH, max |head| 0,413412 dB — KHÔNG ĐẠT (chuỗi 4/4 của 269 GÃY → 0); volkey 8/8 ĐẠT (max 0,166 dB); W1' 4/4 ĐẠT (max 0,0267 dB; chuỗi ≤0,0315 dB 2→3); W1-head spike KHÔNG tái phát (đợt thứ 7); đồng hồ KHÔNG ĐẠT chuẩn (ii) — 1/44 case ≥0,90× (tệ nhất kể từ 266); chuẩn (ii) GIỮ NGUYÊN theo quyết parent (i)-270 (trigger (f)-266 ĐÃ KÍCH HOẠT, warmup <300 là nguyên nhân trực tiếp, hạ chuẩn sẽ che mất vấn đề warmup); postfix SẠCH ×4 (chuỗi 5→6); (A) KHÔNG ĐẠT (long 61 mẫu RMS=0, 1,75 s), chuỗi 5→0 GÃY; sampler v2 CHẠY (chuỗi BẬT 3→4).
- **Boot lúc mở: #253** (btime 1796913106 = 14:31:46Z, boot_id `ce8080be-2d4a-4c26-98f1-917a37bf4c2a` — P2 kiểm trực tiếp lúc 14:41:24Z: uptime 577 s @14:41:01Z → boot ~14:31:47Z, KHỚP brief; kiểm lại 16:18:46Z: boot_id KHÔNG ĐỔI, uptime 6.419 s → boot 14:31:47Z). **Reboot #72** (#252→#253, 14:31:46Z, ~4 phút TRƯỚC khi đợt mở — T01-271 chỉ báo cáo sự kiện, parent quyết THẬT/KHÔNG ở §14.2-271). **KHÔNG có reboot nào trong đợt** (boot_id không đổi từ 14:41Z tới 16:18Z).
- **Bundle: `index-DSS_eF7i.js`, md5 `2fd52e17`, 1.861.653 B** — kiểm lúc mở đợt 14:41Z + trước khi đo 15:34:37Z + lúc đóng 16:19:14Z: md5/size KHÔNG ĐỔI. **Mọi phép đo âm thanh P2 đợt này đều trên DSS_eF7i.** `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269/270) → đường âm thanh giống hệt 270. `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–270). Render đối chiếu byte-identical 253–271 (xem §6).
- **P1-271 CHƯA XONG lúc P2 đóng (16:19Z):** LIMITS 9.337 B (14:55Z), CHƯA có `.done`; §4–§9 "chưa chạy"; bundle MỚI (rect-fix (a)) chưa có hash công bố — **tone trên bundle mới KHÔNG đo được đợt này** (xem §8.2 thiếu sót 1). Mọi phép đo P2 đợt này trên DSS_eF7i (bundle chung, như 270).
- **DECODE-271 (P3-271 là thẩm quyền, LIMITS 22.592 B / `15d766d1`, `.done` có): S1 [14:51:12Z, 14:53:28Z], G1 [14:53:28Z, 14:55:44Z] (136 s), D1a [14:55:44Z, 15:32:33Z], GO 15:32:33Z** (5/5 OK att1, single driver trên #253, không reboot). P2 xác nhận độc lập bằng wait-log: marker DECODE-MEASURING lên 14:51:35Z, xuống 14:54:35Z, lên lại 14:56:05Z, xuống hẳn 15:32:54Z (poll 45 s); marker vắng liên tục 60 s (15:33:01–15:34:01Z) trước khi đo. **P2 KHÔNG đo trước GO.** Mọi lần ghi của P2 đều NGOÀI cửa: setup kit + verify TRƯỚC S1 (14:41–14:50Z), mọi phép đo SAU GO (15:34:37Z trở đi).
- **Kit:** `hidden_files/round271-p2/` + `round271-p2-postfix/`, copy từ kit 270, rename digit-safe 270→271 (kể cả `out/`; đã sửa lỗi rename làm đổi tên cả thư mục `ref270/` → `ref271/` — khôi phục ngay), sed CHỈ file code/script (`*.mjs`/`*.py`/`*.sh`/`*.ts`) — **KHÔNG sed file `.json` dữ liệu** (`volkey271-gains.json` md5 `ccfe9470`, byte-identical file 270 — kiểm lại sau mọi thao tác). `wait271-p2.sh` timeout sửa `11:05Z` → `17:05:00Z` lúc 14:42Z, trước S1. `ref270/` 48 file + `ref270pf/` 8 file MỚI TẠO từ dữ kiện 270 thật trong kit root (theo mẫu P2-270 dựng `ref269/`). `wait271-p2.sh` chạy nền từ 14:46:19Z (pid 20424, log `/tmp/wait271-p2.log` — chỉ ghi stdout ra /tmp, không ghi file kit; dừng sạch ở cuối đợt, xem §7.3).
- **Verification kit: ĐÃ CHẠY + KHỚP 6/6** trên dữ kiện 270 pristine (`ref270/`) — xem §8. Chạy 14:44–14:46Z trên #253, trước S1. Kết quả ghi trong `/tmp/v2check271/verify271-out.txt` + bản sao trong kit (`round271-p2/verify271-out.txt`).
- **Kỷ luật gate (bài học F-269-P2-1): gate-check NGAY TRƯỚC MỖI lần ghi/chạy** — P2 kiểm `gate271.sh` trước mọi lần chạy đo, mọi lần ghi file kit, và trước khi viết LIMITS này (CLEAR 16:20:13Z). Các mốc gate CLEAR: 14:41:24Z, 14:46:11Z, 14:55:39Z, 15:34:01Z, 15:34:37Z (render), 15:35:13Z (pan a), 15:37:00Z (b), 15:38:13Z (c), 15:39:24Z (d), 15:40:36Z (q1), 15:41:41Z (q2), 15:42:45Z (q3), 15:43:48Z (q4), 15:44:51Z (q5), 15:45:54Z (q6), 15:46:53Z (q7), 15:47:50Z (analyze), 15:48:28Z (vk1) + trước mỗi lần copy preview-runN (15:50:23Z, 15:52:24Z, 15:54:23Z, 15:56:23Z, 15:58:20Z, 16:00:12Z, 16:02:04Z, 16:03:56Z), 16:04:10Z (render-vk), 16:04:52Z (kf1) + trước mỗi lần copy kfvol-runN (16:05:33Z, 16:06:27Z, 16:07:28Z, 16:08:32Z), 16:08:43Z (render-kfvol-xcheck), 16:10:25Z (pf-mix1) + trước mỗi lần copy AB-runN (16:12:57Z, 16:14:33Z, 16:15:10Z, 16:15:44Z), 16:16:11Z (duck), 16:16:16Z (1-clip), 16:16:25Z (preview đa-lá), 16:20:13Z (LIMITS). **P2: 0 file trong mọi cửa DECODE, 0 file trong mọi cửa W1** (không quan sát thấy marker W1-ACTIVE nào từ 14:41Z tới 16:20Z; số cửa W1 đợt 271 chờ T4 — T4 chưa nộp lúc P2 đóng).

## §1. Verdict — ĐO MỚI 271 (parent quyết FINAL ở §14.2-271)

- **Tone: ĐẠT — max 0,047333 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **24 → 25**. Biên tới ngưỡng 0,007667 dB — TRỞ LẠI DƯỚI ngưỡng cảnh báo 0,053 dB. **Lần vượt 0,054786 dB của 270 KHÔNG lặp lại:** cả 4 pass cụm 0,045141–0,047333 dB (như 269: 0,0469); không cần đo sâu gain smoothing đợt này (điều kiện (a)-270 là lặp lại >0,053 dB — không xảy ra). Kết luận 270 đứng: excursion đó là lần vượt đơn lẻ dưới tải, không phải hồi quy hệ thống.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,107909 dB** — TỆ HƠN 270 (0,076108) và 269 (0,065060), đang tiến sát giới hạn. Pass b là outlier (0,107909); a 0,065323 / c 0,070698 / d 0,053636. Xem §2.2.
- **Vid head (cửa sổ đầu): 2/4 SẠCH, max |head| 0,700022 dB** (a −0,037725 / b −0,661794 / c −0,700022 / d −0,032184; ngưỡng sạch 0,05 dB) — **KHÔNG ĐẠT** (không trọn 4/4); chuỗi 4/4 GIỮ 0 (đã 0 sau 270). MỚI đợt này: tương quan first-sound ↔ |head| ĐƠN ĐIỆU (31 ms → −0,032; 89 ms → −0,038; 185 ms → −0,700; 277 ms → −0,662) và warmup tách sạch (a 312 + d 273 sạch; b 187 + c 224 nổ) — khác 270 (c 79 ms nhanh nhất vẫn −0,194). Xem §2.3.
- **Volkey v2: 8/8 ĐẠT (giới hạn đứng ≤0,30 dB), max 0,166 dB** (run6 R [1,2)) — BẰNG 270 (0,166). KHÔNG outlier. Lag-fit 37–40 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB theo (k)-250), max 0,0276 dB** (run3 R). **Chuỗi ≤0,0315 dB 3 → 4** — cả 4 run đều ≤0,0315. Run4 R −0,0256 không còn cao nhất ("lời nguyền run4" tiếp tục gãy).
- **W1-head spike: KHÔNG tái phát.** Max 0,3037 dB (run1 v2) — spike ≥0,4 dB không xuất hiện đợt thứ 8 liên tiếp (sau 264).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (tệ nhất kể từ 266 (0/44); 270: 1/44; 269: 12/44). **0 pass ĐẠT TRỌN 4/4.** Warmup: 1/11 pass ≥300 (a 312 — lần đầu ≥300 kể từ 269) NHƯNG pass a vẫn chỉ 0,76–0,86× — warmup ≥300 KHÔNG khôi phục đồng hồ. Tỉ lệ cao nhất đợt: q6 vid 0,87×. Xem §4 — có quan sát MỚI về trần ~0,87× + hướng xử lý warmup đề xuất (chuẩn (ii) GIỮ NGUYÊN theo (i)-270).
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`), start_time 0,978 cả hai, PSNR inf. Chuỗi sạch đề xuất **6 → 7**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 6 liên tiếp 4/4).
- **(A) ĐẠT (P3-271): 0 mẫu RMS=0 sau first sound ở cả 6 pass** — chuỗi đề xuất **0 → 1** (phục hồi sau gãy 270). **Sampler v2 CHẠY (early-rate long+a 14/17 = 82,4%)** — chuỗi BẬT đề xuất **4 → 5** (caveat F-271-P3-1: watcher chết, sampler lỡ pass b).
- **tsc: exit 0** lúc 16:18:15Z (từ `apps/web`).
- **P2: 0 F mới đợt này** (tự báo — xem §8.2). **P2: 0 file trong mọi cửa DECODE, 0 vi phạm W1** (gate-check trước mỗi lần ghi — bài học F-269-P2-1 đã áp dụng xuyên suốt).

## §2. Tone / VID / vid head (pan a–d, 15:35:14–15:40:28Z; q1–q7, 15:40:39–15:47:43Z; UI 5/5, boot #253, bundle DSS_eF7i)

### §2.1 Tone — max 0,047333 dB, 0/56 ĐẠT — TRỞ LẠI DƯỚI NGƯỠNG CẢNH BÁO 0,053 dB

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) | first sound (ms) |
|---|---|---|---|---|---|
| a | 0,046782 | mp3 −0,5 R | 2,53 | 312 | 89 |
| b | **0,047333** | mp3 −0,5 R | 1,84 | 187 | 277 |
| c | 0,046544 | mp3 −0,5 L | 14,36 | 224 | 185 |
| d | 0,045141 | mp3 −0,5 L | 12,52 | 273 | 31 |

- Max toàn đợt **0,047333 dB** (pass b, mp3 −0,5 R). Top 5 toàn pan −0,5: b R +0,047333; a R +0,046782; c L +0,046544; d L +0,045141; (pass a wav −0,5 +0,044040). Cả 4 pass cụm 0,045–0,047 (như 269: 0,0469) — KHÔNG còn pass nào nhảy như d-270 (0,054786). Biên tới ngưỡng 0,055 dB là **0,007667 dB** (270: 0,000214 dB).
- **Không đo sâu gain smoothing đợt này:** điều kiện (a)-270 là "271 lặp lại >0,053 dB" — không xảy ra (max 0,047333 < 0,053). `audioEngine.ts` KHÔNG ĐỔI (md5 `4cc961dd`), pass b chạy lúc load thấp 1,84 — excursion 270 (load1 8,41) được xác nhận là lần vượt đơn lẻ dưới tải, không phải hồi quy hệ thống của smoothing. Không sửa code đợt này.
- Input RMS: wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,107909 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0,065323 | −0,5 L | 2,53 |
| b | **0,107909** | +0,0 R | 1,84 |
| c | 0,070698 | +0,5 R | 14,36 |
| d | 0,053636 | +0,5 L | 12,52 |

- Tệ hơn 270 (0,076108) và 269 (0,065060) — xu hướng tệ dần tiếp tục (268: 0,070592 → 269: 0,065060 → 270: 0,076108 → 271: 0,107909). Pass tệ nhất (b, 0,107909) chạy lúc load thấp 1,84; pass tốt nhất (d, 0,053636) chạy lúc load cao 12,52 — không còn tương quan tải; VID đợt này giống nhiễu pass hơn là xu hướng hệ thống (như 268/269/270). NHƯNG biên tới giới hạn 0,12 dB chỉ còn 0,012 dB — nếu 272 lại >0,10 dB thì phải xem là xu hướng thật, không còn là nhiễu pass.

### §2.3 Vid head (cửa sổ đầu) — 2/4 SẠCH; chuỗi 4/4 GIỮ 0

| pass | head (dB) | n mẫu cửa sổ đầu vid | load1 | first sound (ms) | warmup (frame) |
|---|---|---|---|---|---|
| a | −0,037725 | 22 | 2,53 | 89 | 312 |
| b | −0,661794 | 17 | 1,84 | 277 | 187 |
| c | −0,700022 | 20 | 14,36 | 185 | 224 |
| d | −0,032184 | 20 | 12,52 | 31 | 273 |

- Max |head| **0,700022 dB** — **2/4 SẠCH** (ngưỡng 0,05 dB), tệ hơn 270 (1/4, 0,413412). Chỉ a/d sạch (a −0,0377; d −0,0322); b/c nổ nặng. Chuỗi 4/4 GIỮ 0 vì không trọn 4/4.
- **MỚI: tương quan first-sound ↔ |head| ĐƠN ĐIỆU đợt này:** 31 ms → −0,032; 89 ms → −0,038; 185 ms → −0,700; 277 ms → −0,662. Và warmup tách sạch: a 312 + d 273 sạch; b 187 + c 224 nổ. Khác 270 (c 79 ms nhanh nhất vẫn −0,194 — phá đơn điệu). Hồ sơ leo mức 12 mẫu đầu case vid pass a: t=0,08s ct=0,00 L=cam → t=0,38s ct=0,14 L=−28,42 — mức leo chậm, cửa sổ đầu (ct 0,08–0,38s) bắt trọn đoạn ramp.
- **Kết luận đứng (cập nhật):** nổ head là hiện tượng ramp/late-start dưới tải — đợt này bằng chứng nghiêng về giả thuyết warmup + first sound là hai mặt của cùng một cơ chế (warmup ≥273 + first sound ≤89 ms → sạch cả hai pass; warmup ≤224 + first sound ≥185 ms → nổ cả hai pass). Đường steady-state không hồi quy (VID ngoài cửa sổ đầu vẫn ĐẠT 0,1079). Không đổi phương pháp đo head; 272 đo tiếp vào khe yên.
- Cửa sổ đầu tone: wav L +0,019604/−0,041498/+0,012960/+0,020463; mp3 L +0,021945/+0,026316/+0,017339/+0,019996 — max |tone head| 0,041498 dB (pass b wav, dưới 0,055). Tone max GỒM cửa sổ đầu = 0,047333 dB (bằng max ngoài cửa sổ đầu); vid max GỒM cửa sổ đầu = 0,700022 dB.
- Dropout thực **[0,0,0,0]** (thô [0,1,0,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,166 dB; KHÔNG outlier

| run | startedZ | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) | bundle |
|---|---|---|---|---|---|---|---|
| 1 | 15:48:30 | 4.832 | 41,8 | 0,163 | 37 | 0,018 | DSS_eF7i |
| 2 | 15:50:25 | 4.698 | 106,7 | 0,159 | 38 | 0,028 | DSS_eF7i |
| 3 | 15:52:25 | 4.070 | 98,0 | 0,148 | 40 | 0,043 | DSS_eF7i |
| 4 | 15:54:25 | 4.442 | 295,9 | 0,132 | 40 | 0,036 | DSS_eF7i |
| 5 | 15:56:25 | 5.046 | 89,1 | 0,142 | 40 | 0,054 | DSS_eF7i |
| 6 | 15:58:21 | 5.386 | 44,7 | **0,166** | 37 | 0,019 | DSS_eF7i |
| 7 | 16:00:13 | 5.401 | 45,8 | 0,162 | 37 | 0,016 | DSS_eF7i |
| 8 | 16:02:05 | 5.214 | 23,9 | 0,162 | 37 | 0,020 | DSS_eF7i |

- Max v2 toàn đợt **0,166 dB** (run6 R [1,2)) lấy ở cửa [1,2) cả 8 run. **Tất cả 8 run ≤0,30 dB → 8/8 ĐẠT.** BẰNG max 270 (0,166); KHÔNG outlier. Lag-fit 37–40 ms. Residual 0,016–0,054 dB (run5 0,054 cao nhất dải — trên dải 270: 0,023–0,061; ghi nhận, không vượt ngưỡng nào).
- **Thiếu sót ghi trung thực (như 270):** cột "load1 cuối run" KHÔNG tái hiện được — script volkey không log load1 (đã kiểm: không có dòng load1 nào trong log run của cả 270 lẫn 271; preview JSON cũng không có trường load1). Bỏ cột này, không bịa số.
- Frame dao động 4.070–5.401 (270: 3.266–4.081) và firstSound 23,9–295,9 ms (270: 95,6–224,9 ms) — cùng mẫu nhiễu tải. Không run nào vắt qua reboot (không có reboot đợt này; tất cả trên #253, bundle DSS_eF7i).
- Cửa sổ [0,1) Δ (lag tiếng đầu, không tính verdict): run1 −1,082/−1,090; run2 −1,075/−1,086; run3 −0,858/−0,870; run4 −0,686/−0,690; run5 −0,779/−0,786; run6 −0,722/−0,730; run7 −0,780/−0,790; run8 −1,083/−1,093 dB.

### §3.2 Kfvol / W1' — 4/4 ĐẠT (ngưỡng 0,049); chuỗi ≤0,0315 3 → 4

Chạy 16:04:54–16:08:32Z (cả 4 run trên #253, bundle DSS_eF7i — startedZ run1–4: 16:04:54 / 16:05:35 / 16:06:30 / 16:07:33Z). Gate CLEAR trước mỗi run. P1 KHÔNG đổi bundle trong lúc chạy (dist giữ DSS_eF7i suốt đợt).

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) | W1 cũ [0,2, 0,8) v1 |
|---|---|---|---|---|
| 1 | +0,0194 / **−0,0216** | −0,3037 / −0,3022 | 0,1150 | VƯỢT (head v1 −0,3011/−0,3026) |
| 2 | +0,0165 / **−0,0265** | −0,0227 / −0,0180 | 0,0262 | ĐẠT (head v1 −0,0354/−0,0288) |
| 3 | +0,0163 / **−0,0276** | +0,0044 / +0,0132 | 0,0254 | ĐẠT (head v1 +0,0287/+0,0373) |
| 4 | +0,0180 / **−0,0256** | −0,0804 / −0,0635 | 0,0235 | ĐẠT (head v1 −0,0375/−0,0207) |

- **W1' max 0,0276 dB (run3 R) — 4/4 ĐẠT** (ngưỡng 0,049 dB theo (k)-250). **Chuỗi ≤0,0315 dB 3 → 4:** cả 4 run đều ≤0,0315 (max 0,0276, cách ngưỡng 0,0039 dB).
- **Run4 KHÔNG còn cao nhất:** run4 R −0,0256 (thứ 3) — "lời nguyền run4" (264/265/266 run4 đều cao nhất) tiếp tục gãy (268 run4 thấp nhất; 269 run4 thứ 3; 270 run4 thứ 2; 271 run4 thứ 3).
- **W1-head: KHÔNG spike ≥0,4 dB.** Max 0,3037 dB (run1 v2) — spike −0,42 dB run3-264 KHÔNG lặp lại đợt thứ 8 liên tiếp. Lưu ý: run1 head −0,30 dB cả v1 lẫn v2 (không phải artifact v2) — cùng họ ramp/late-start như vid head §2.3 (run1 kfvol chạy 16:04:54Z, ngay sau volkey run8).
- W1 cũ (v1, [0,2, 0,8)): 3/4 ĐẠT (run2, run3, run4; run1 VƯỢT ở 0,1150) — bị kéo bởi W1-head; W1' là verdict đứng (4/4).
- Ramp R1 (chẩn đoán): run1 +0,0165/−0,1758; run2 −0,1030/−0,3147; run3 +0,1334/−0,0676; run4 −0,1414/−0,3467.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 0/44 case ≥0,90× (pan q1–q7 + a–d, 15:35:14–15:47:43Z, UI 5/5)

| pass | case ≥0,90× | warmup (frame) | load1 lúc bắt đầu | bundle |
|---|---|---|---|---|
| a | 0/4 | 312 | 2,53 | DSS_eF7i |
| b | 0/4 | 187 | 1,84 | DSS_eF7i |
| c | 0/4 | 224 | 14,36 | DSS_eF7i |
| d | 0/4 | 273 | 12,52 | DSS_eF7i |
| q1 | 0/4 | 201 | 7,23 | DSS_eF7i |
| q2 | 0/4 | 220 | 4,60 | DSS_eF7i |
| q3 | 0/4 | 281 | 2,14 | DSS_eF7i |
| q4 | 0/4 | 247 | 1,41 | DSS_eF7i |
| q5 | 0/4 | 218 | 1,38 | DSS_eF7i |
| q6 | 0/4 | 262 | 8,62 | DSS_eF7i |
| q7 | 0/4 | 260 | 7,64 | DSS_eF7i |

- **Tổng 0/44 case ≥0,90×** — tệ nhất kể từ 266 (0/44; 270: 1/44; 269: 12/44). **0 pass ĐẠT TRỌN 4/4** (269 có 2 pass trọn). Vẫn **KHÔNG ĐẠT** chuẩn (ii), chuỗi GIỮ 0. **Trigger (f)-266 vẫn KÍCH HOẠT: 0/44 ≤ 5/44** — parent đã quyết ở (i)-270: CHUẨN (ii) GIỮ NGUYÊN; P2 không tự đổi chuẩn.
- **Warmup: 1/11 pass ≥300 (a 312 — lần đầu ≥300 kể từ 269; 270 cao nhất 266) NHƯNG pass a vẫn chỉ 0,76–0,86× — warmup ≥300 KHÔNG khôi phục đồng hồ.** 10/11 pass còn lại 187–281. Tỉ lệ đồng hồ 0,45–0,87× ở mọi pass, kể cả pass load thấp (q4 load 1,41 vẫn chỉ 0,58–0,62×; q5 load 1,38 chỉ 0,49–0,72×) — sụt đồng đều toàn đợt, không phải warmup, không phải load lúc bắt đầu.
- **QUAN SÁT MỚI — trần ~0,87×:** tỉ lệ cao nhất đợt là q6 vid 0,87×; a sweep 0,85×; q7 wav-steps 0,81×; q6 sweep 0,83×. Dù warmup 187–312 và load 1,38–14,36, KHÔNG case nào vượt 0,87× — như có một trần hệ thống ~0,87× độc lập với warmup/load. Giả thuyết cần kiểm (chưa chứng minh): rAF callback bị bóp nhịp hiệu dụng (pass a sweep 378 frame / 7,35 s wall = 51,4 fps hiệu dụng; pass d sweep 305 frame / 7,31 s = 41,7 fps) — ct chỉ tiến khi rAF chạy, nên trần ct/wall phản ánh nhịp rAF thực, không phải warmup. **Hướng xử lý warmup đề xuất (giao P2/T2 đợt sau, KHÔNG đổi chuẩn):** (1) đo trực tiếp nhịp rAF hiệu dụng (frame/s) song song với tỉ lệ ct/wall ở cùng pass — nếu nhịp rAF ≈ tỉ lệ đồng hồ thì nguyên nhân là rAF, không phải warmup; (2) đo đồng hồ ngay sau reboot khi máy yên nhất (khe yên) để tách tải khỏi warmup — 271 đo ngay sau GO (15:35Z) vẫn dưới tải các lane khác; (3) giữ mục tiêu warmup ≥300 (đã đạt 1 lần ở 271 — chứng minh đạt được) nhưng đừng coi warmup là đòn bẩy duy nhất cho chuẩn (ii).
- **Chi tiết:** a 0,86/0,82/0,85/0,76×; b 0,50/0,54/0,54/0,47×; c 0,59/0,58/0,48/0,45×; d 0,71/0,67/0,68/0,67×; q1 0,61/0,54/0,51/0,52×; q2 0,56/0,57/0,56/0,50×; q3 0,55/0,59/0,67/0,70×; q4 0,60/0,62/0,61/0,58×; q5 0,72/0,66/0,49/0,54×; q6 0,67/0,81/0,83/0,87×; q7 0,81/0,79/0,80/0,77×.

## §5. Postfix — SẠCH ×4 run AB + ducking + 1-clip + preview đa-lá

### §5.1 AB mix flat240/nested240 — 4/4 byte-identical (16:10:26–16:15:44Z)

- flat240 == nested240 mọi run (cả 4 run, so sánh ngữ nghĩa sau khi loại timestamp + ffmpeg metadata — 4 run giống hệt nhau và giống hệt run1-269/270): wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0`; **start_time 0,978 cả hai**; PSNR inf; W1/W2/W3 dL = dR = 0,0000 (cả aligned); S1/S2 dL = dR = 0,0000; frames t=2 đỏ 253 / t=4 xanh 254 / t=0,5 đen / t=6,2 xanh 254 / t=7,5 đen (khớp 269/270); grid [5,50,5,75) L −31,6847 / R −31,7637.
- Chuỗi sạch đề xuất **6 → 7**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 6 liên tiếp 4/4 render byte-identical) — điều tra đóng, chỉ mở lại nếu gãy tái xuất.
- **Lưu ý chạy AB (trung thực):** chạy ĐÚNG driver `render271pf-mix.mjs` 4 lần (16:10:26Z / 16:12:58Z / 16:14:33Z / 16:15:10Z), mỗi lần copy `measure271pf-ab-results.json` → runN ngay sau khi driver xong + gate CLEAR.

### §5.2 Ducking + 1-clip

- Ducking M1: **−1,2185 / −1,2381 dB** (269/270: −1,2185 / −1,2381 — KHỚP TUYỆT ĐỐI tới 4 chữ số); M0 0,0000.
- 1-clip grid: −21,06…−21,08 dBFS tới 5,5 s ([0,00–0,25) L −21,4948 / R −21,4716; [5,25–5,50) L −21,0793 / R −21,0591 — khớp 270 tới 4 chữ số sau dấu phẩy ở các ô đã đối chiếu); số đuôi **[5,50, 5,75) L −31,6955 / R −31,7589** (270: −31,6955/−31,7589 — khớp tuyệt đối); [5,75–6,00) null (im sau khi clip hết).

### §5.3 Preview đa-lá (16:16:26Z — TRÊN BUNDLE DSS_eF7i)

- Max |Δ| aligned **0,0133 dB** (W1 +0,0050/−0,0085; W2 +0,0088/+0,0017; W3 +0,0133/+0,0091); warmup-throwaway 328 frame (270: 385). Raw max 2,9159 dB (chưa aligned — không phải verdict).
- Preview đa-lá + mọi phép đo P2 đợt này đều trên bundle DSS_eF7i (khác 269: chỉ preview + tsc trên bundle mới — 271 không có bundle mới).

## §6. Render đối chiếu 6-spec + tsc

- Render đối chiếu 15:34:37–15:35:07Z: 6-spec khớp 263/264/265/266/268/269/270 tới 4 chữ số; wav md5 byte-identical 253–271 (pm1 `921be1f1`, pm0.5 `02f78807`, p0 `450a043c`, p0.5 `42f8927e`, p1 `c9943822`, vid-p−0,5 `d646d1db5`); mp4 vid-p−0,5 `43665a55` (đã kiểm). `rvk271` windows [0] −28,67/−28,66, [1] −33,73/−33,60, [2] −34,30/−34,31 (khớp 270); `kfvol237` render rms −25,33/−25,34 (270: −25,33/−25,34).
- RMS (dBFS, 4 chữ số — từ `render271-results.json`):

| spec | L | R |
|---|---|---|
| pm1 | −27,1118 | — (mono L) |
| pm0.5 | −27,8237 | −35,4800 |
| p0 | −27,1095 | −27,1260 |
| p0.5 | −35,4752 | −27,7771 |
| p1 | — (mono R) | −27,1176 |
| vid-p−0,5 | −33,8378 | −41,5572 |

- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 16:18:15Z** (trên source hiện tại).

## §7. DECODE / W1 / reboot — timeline + đối chiếu luồng khác

### §7.1 DECODE-271 (P3-271 là thẩm quyền; LIMITS 22.592 B / `15d766d1`, `.done` có)

- S1 [14:51:12Z, 14:53:28Z]; G1 [14:53:28Z, 14:55:44Z] (136 s); D1a [14:55:44Z, 15:32:33Z]; **GO 15:32:33Z** (5/5 OK att1, single driver trên #253, không reboot). P2 KHÔNG đo trước GO. Mọi phép đo P2 sau GO (render đối chiếu đầu tiên 15:34:37Z).
- **P2: 0 file trong mọi cửa DECODE** (grep `round271-p2` trong `decode-scan271-out.txt` = 0 dòng; quét P3 15:33:13–15:35:08Z, 262.541 file; DECODE 270→291 (21 F) = S1 19 + G1 1 + D1a 1; repo-1 đổi trong cửa: 3 file — preview.tsx S1, T1 LIMITS S1, P1 LIMITS G1 — không file nào của P2).
- **(A) ĐẠT (P3-271 §10.1) — 0 mẫu RMS=0 sau first sound ở cả 6 pass (long/a/b/c/d/smoke); first-sound idx ph1 long 415, a 224, b 158, c 174, d 237, smoke 195; chuỗi 0 dài nhất sau tiếng đầu = 0 mọi pass.** Chuỗi (A) đề xuất **0 → 1** (phục hồi sau gãy 270). P2 ghi nhận: dropout thực của P2 [0,0,0,0] ở pass a–d KHÔNG mâu thuẫn — khác pass/media (P3 đo long/d, P2 đo a–d/q); P3 là thẩm quyền (A). **Sampler v2 CHẠY (early-rate long+a 14/17 = 82,4%)** — `SAMPLER271-ON` 15:20:54Z; chuỗi BẬT đề xuất **4 → 5**. **Caveat F-271-P3-1: watcher early-rate đầu chết lặng, sampler lỡ pass b** (b chạy 15:11–15:17Z, trước cờ; c/d có sampler). **Drift S2: 95/812/694 — MIXED** (raw tệ hơn, kept/clusters tốt hơn 270: 99/713/694), chuỗi cải thiện **GIỮ 0**. **N11b GIỮ 89** (0 điểm mới). **J live ph1 33/33** (0 trượt). **J15 1/1.798** (cùng 1 trượt 270-long #9; biên 0,318 s KHÔNG ĐỔI lần thứ 35). **Clamp (i)=0, chuỗi 0-(i) 4 → 5.** Re-decode 2/5 nhanh hơn → **196/260**. PFR 0/393. Demux pool 86 → 89 (+2, cả hai long rebuild ph1). Flush ph1 31/38, mọi pha 42/56.
- **Yên #135:** T4-271 chưa nộp lúc P2 đóng — số attempt/lượt hợp lệ chờ T4/T10. Góc P3: poller T4 alive poll #93 (15:55:09Z), 0 attempt, gate chưa mở.

### §7.2 Reboot — KHÔNG có reboot trong đợt

- Boot #253 sống suốt đợt (btime 1796913106, boot_id `ce8080be-…` — kiểm 14:41Z + kiểm lại 16:18:46Z, KHÔNG ĐỔI). Không có /tmp WIPE nào trong đợt (thư mục verify `/tmp/v2check271` + log chạy `/tmp/wait271-p2.log` còn nguyên tới lúc đóng; /tmp WIPE #19 là theo #72, TRƯỚC khi đợt mở).

### §7.3 W1-271 + đối chiếu luồng khác (kiểm trên đĩa lúc P2 đóng, ~16:19Z)

- **W1-271: T4 CHƯA NỘP lúc P2 đóng** — P2 không phán số cửa W1 (T4 là thẩm quyền). Gate `gate271.sh` CLEAR ở mọi lần kiểm của P2 (trước mỗi lần đo/volkey/kfvol/postfix/tsc và trước khi viết LIMITS này — lần cuối 16:20:13Z). **Mọi phép đo + mọi lần ghi của P2 đều NGOÀI cửa W1** (không quan sát thấy marker W1-ACTIVE nào từ 14:41Z tới 16:20Z). **P2: 0 vi phạm W1 đợt này** (bài học gate-check trước mỗi lần ghi đã áp dụng xuyên suốt).
- **`wait271-p2.sh` (pid 20424) đã dừng sạch ở cuối đợt** (kill theo đúng pid sau khi GO đã qua + mọi phép đo xong; log `/tmp/wait271-p2.log` còn nguyên; không dùng `pkill -f`).
- **P1-271 CHƯA NỘP** (LIMITS 9.337 B lúc 14:55Z, §4–§9 "chưa chạy"; chưa có `.done` lúc P2 kiểm 16:19Z): arm M (J + gaussian) + rect-fix (a) + FPS chưa phán. P1 KHÔNG đổi bundle trong đợt (dist giữ DSS_eF7i).
- **T01/T1/T2/T5/T7/T9/T56/P3 ĐÃ NỘP đủ 3 cờ** (`.done` có lúc P2 kiểm 16:19Z). **T4/P4/T8/P1 CHƯA NỘP** (P2 đang nộp đợt này) — W1/Yên #135/CA #106/O8/(m)-final chờ các luồng đó + T10 tổng hợp. P2 chỉ ghi quan sát trực tiếp của mình (§7).

## §8. Verification kit + thiếu sót

### §8.1 Verification — KHỚP 6/6 trên dữ kiện 270 pristine (ref270/)

Chạy 14:44–14:46Z trên #253 (`/tmp/v2check271`: copy ref270 → rename 270→271, key render JSON `r270-*` → `r271-*` (chỉ nhãn), sed WDIR đầy đủ; wav tham chiếu `rvk271.wav`/`kfvol237.wav` copy từ kit 271 — byte-identical 253–271 nên dùng làm reference cho 270 là hợp lệ):

| thành phần | tái hiện | đã công bố 270 |
|---|---|---|
| analyze (tone/vid/vid head) | TÓM TẮT stereo 0,055 dB / vid 0,076 dB (gồm cửa sổ đầu cũng 0,055 / 0,413); dropout thực [0,0,0,0] (thô [2,1,0,1]) | KHỚP §2-270 (tone 0,054786; vid 0,076108; head 0,413412) |
| max (6 chữ số) | tone max 0,054786 (d mp3 −0,5 R); vid max 0,076108 (b −0,5 L); top-5 khớp | khớp hoàn toàn |
| warmup | vid head L −0,413412/+0,018264/−0,193785/−0,137986 | khớp từng số |
| clock (a–d, q1–q7) | 0/4, 0/4, 0/4, 0/4, 0/4, 0/4, 1/4, 0/4, 0/4, 0/4, 0/4 (1/44) | khớp |
| volkey run4 | v2 max 0,137 dB; [0,1) Δ −0,586/−0,596; lag-fit 39 ms, residual 0,042 dB | khớp §3.1-270 từng số (run4 = 0,137) |
| kfvol run4 | W1' v2 R −0,0258 dB; W1-head v2 −0,0038/+0,0038; ramp R1 +0,0822/−0,1266 | khớp §3.2-270 từng số |

- **Ghi chú verify (trung thực):** lần chạy đầu các script `.py` trong thư mục verify vẫn trỏ WDIR cũ (`round271-p2` thay vì `/tmp/v2check271`) do thứ tự sed: biểu thức đổi đường dẫn WDIR chạy TRƯỚC biểu thức `270→271` nên không khớp (file lúc đó vẫn ghi `round270-p2`); đã sed lại WDIR sau khi rename và chạy lại: cả 6 khớp. Không sửa số đo, chỉ sửa nhãn/đường dẫn verify. (Bài học: khi rename kit, sed WDIR phải chạy SAU khi đổi số đợt, hoặc dùng đường dẫn tương đối.)
- **Kết quả verify ghi trong `/tmp/v2check271/verify271-out.txt`** + bản sao trong kit (`round271-p2/verify271-out.txt`) — không để duy nhất ở /tmp (reboot wipe).

### §8.2 Thiếu sót (trung thực)

1. **Tone trên bundle mới KHÔNG đo được:** P1-271 chưa xong lúc P2 đóng (LIMITS 9.337 B, §4–§9 "chưa chạy", chưa có `.done` 16:19Z; hash bundle mới chưa công bố). Mọi phép đo P2 đợt này trên DSS_eF7i. Nếu P1 công bố bundle mới sau khi P2 đóng, T10/parent quyết có cần đo bổ sung ở 272 không.
2. **T4/P4/T8/P1 chưa nộp lúc P2 đóng** — chưa có đối chiếu độc lập cho P2 đợt này; W1/Yên #135/CA #106/O8/(m)-final chờ các luồng đó; P2 chỉ ghi quan sát trực tiếp của mình (§7).
3. **VID 0,107909 dB — sát giới hạn 0,12 dB** (biên còn 0,012 dB). Pass b là outlier; nếu 272 lại >0,10 dB thì phải xem là xu hướng thật.
4. **Vid head 2/4 sạch (không trọn 4/4), max 0,700022 dB** — tệ hơn 270 (1/4); bằng chứng mới nghiêng về warmup + first sound cùng một cơ chế (§2.3); không đổi phương pháp đo head; 272 đo tiếp vào khe yên.
5. **Đồng hồ 0/44 — tệ nhất kể từ 266** — warmup ≥300 lần đầu kể từ 269 (a 312) vẫn không khôi phục đồng hồ; quan sát trần ~0,87× + hướng xử lý ở §4.
6. **Cột "load1 cuối run" của volkey không tái hiện được** — script volkey không log load1 (kiểm cả log 270/271 + preview JSON); bỏ cột, không bịa số.
7. **`pan271a-run.log` tái tạo từ transcript:** lần chạy pass a, stdout của driver không redirect vào file log (chỉ hiện trên exec) — P2 đã ghi lại đúng từng dòng transcript vào `pan271a-run.log` ngay sau khi chạy; file JSON kết quả (`pan271a-results.json`) là do driver ghi trực tiếp, không qua transcript. Các pass b–d/q1–q7 đều redirect stdout vào log ngay từ đầu.
8. **`ref270/`/`ref270pf/` nay đã có thật** — 272 verify trên đó (đừng dựng lại từ kit root), theo mẫu 270 dựng `ref269/`.

## §9. Đề xuất cho 272 (P2)

- (a) **Tone:** chuỗi 24 → 25 (đề xuất — ĐẠT 0/56, max 0,047333 dB, trở lại dưới ngưỡng cảnh báo). Không cần đo sâu smoothing (điều kiện (a)-270 không kích hoạt). Nếu P1 công bố bundle mới: đo lại tone trên bundle mới trước (ưu tiên hơn đo lại trên DSS_eF7i).
- (b) **VID:** 0,107909 — tệ hơn 270 (0,076108), sát giới hạn 0,12 dB. Giữ đo vào khe yên; nếu 272 VID lại >0,10 dB thì xem là xu hướng thật, điều tra nguyên nhân (không còn là nhiễu pass).
- (c) **Vid head:** 2/4 sạch (chuỗi 4/4 GIỮ 0). Theo dõi cặp warmup + first sound (§2.3: warmup ≥273 + first sound ≤89 ms → sạch cả hai pass đợt này); ngừng theo dõi tương quan n–head (đã bác ở 269).
- (d) **Volkey:** giữ nguyên 8 run; max 0,166 dB (bằng 270); residual run5 0,054 cao nhất dải — theo dõi, không vượt ngưỡng nào.
- (e) **W1':** chuỗi ≤0,0315 3 → 4 (đề xuất); max 0,0276 dB. Run4 không còn cao nhất — hết theo dõi "lời nguyền run4". W1-head run1 −0,30 dB — theo dõi cùng họ ramp/late-start với vid head.
- (f) **Đồng hồ:** 0/44 + 0 pass trọn — **trigger (f)-266 vẫn KÍCH HOẠT** (0/44 ≤ 5/44); parent đã quyết ở (i)-270: CHUẨN (ii) GIỮ NGUYÊN. Hướng xử lý warmup (§4): đo nhịp rAF hiệu dụng song song với tỉ lệ ct/wall; đo vào khe yên ngay sau reboot; giữ mục tiêu warmup ≥300 nhưng đừng coi warmup là đòn bẩy duy nhất.
- (g) **Postfix:** chuỗi sạch 6 → 7 (đề xuất). Gãy 263 đóng điều tra (6 đợt liền 4/4 không tái hiện).
- (h) **Kit verification:** chạy ĐẦU đợt như 265/266/268/269/270/271 — và NHỚ: (1) redirect stdout vào file kết quả ngay (đừng để duy nhất ở /tmp — reboot wipe); (2) rename cả `out/` khi copy kit; (3) kiểm timeout trong `wait*-p2.sh` sau mỗi lần sed-copy; (4) `clock*.py` phải truyền đủ suffix argv; (5) verify volkey/kfvol trên dữ kiện ĐỢT TRƯỚC THẬT (refNNN) và đối chiếu với số đã công bố trong LIMITS, KHÔNG tin file `*-analyze-run*.txt` trong kit nếu chưa kiểm; (6) KHÔNG gọi `node measure*pf.mjs` trực tiếp (chỉ là thư viện) — driver AB là `render*pf-mix.mjs`, chạy 4 lần; (7) **KHÔNG sed file dữ liệu số** — `volkey*-gains.json` và mọi file `.json` dữ liệu phải copy nguyên, chỉ sed file code/script; (8) verify cần copy thêm `volkey*-gains.json` + `media/tone-stereo-8s.wav` + `probe*-kfvol.json` + `probe*-rvk.json` + `out/rvk*.wav` vào thư mục verify (ref không chứa); (9) `ref270/`/`ref270pf/` nay đã có thật — 272 verify trên đó, đừng dựng lại từ kit root; (10) **gate-check NGAY TRƯỚC MỖI lần ghi** (kể cả sửa LIMITS) — bài học F-269-P2-1 đã áp dụng xuyên suốt đợt này, 0 vi phạm; (11) **khi rename kit, sed WDIR phải chạy SAU khi đổi số đợt** (xem §8.1); (12) **redirect stdout của driver vào file log ngay từ lần chạy đầu** (xem §8.2.7 — pass a-271 phải tái tạo log từ transcript).
- (i) **Reboot:** đợt này 0 reboot (#253 sống suốt đợt) — mẫu đúng: đợi GO thật rồi mới đo (KHÔNG đo theo trap-GO giả của driver bị giết; phân biệt trap handler chung với GO giả bằng dòng "ket thuc binh thuong" + 5/5 OK); mọi lần chạy bị giết thì CHẠY LẠI và LOẠI attempt lỗi hoàn toàn; kiểm lại btime/boot_id sau mỗi lần session bị gián đoạn.

---
*P2-271 nộp: `docs/PHASE9_ROUND271_P2_LIMITS.md` + `.done` + `paths-loop/phase9-round271-p2.txt`. Không viết §14.2. Không sửa MEMORY.md.*
