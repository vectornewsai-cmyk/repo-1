# PHASE9_ROUND274_P2_LIMITS — P2-274 (tone / volkey v2 / W1' / đồng hồ / profile per-frame / postfix — ĐO TRÊN BUNDLE DA3R7cKv, CÙNG BUNDLE VỚI 273)

Đợt 274 — đợt thứ 81 thực chạy theo hướng mới (đợt 267 BỎ QUA vì chốt chặn main-chat).
Mở đợt: 05:35:51Z 11/12/2026 (12:35:51 +07). Hạn cứng 08:35:51Z (15:35:51 +07 11/12); FREEZE ~07:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-273 (agg `docs/PHASE9_ROUND273_LIMITS.md` 91.204 B / `2785ec8d`, ĐỢT SẠCH #51):** r273 = 14/31/31/29; 204–273 = 889/3.507/3.265/3.218; (q) parent-273 = 79. Tone ĐẠT 0/56, max 0,048223 dB trên bundle DA3R7cKv, chuỗi 26→27; VID 0/28 (max 0,074323 dB); vid head 3/4 SẠCH, max |head| 0,087870 dB (chuỗi 4/4 GIỮ 0); volkey 8/8 ĐẠT (max 0,162 dB); W1' 4/4 ĐẠT (max 0,0298 dB; chuỗi ≤0,0315 dB 5→6); W1-head spike KHÔNG tái phát (đợt thứ 10); đồng hồ KHÔNG ĐẠT chuẩn (ii) — 4/44 case ≥0,90×, trigger (f)-266 KÍCH HOẠT lần đầu kể từ 266; probe rAF idle-vs-loaded trang trắng 60,1 fps cả hai; postfix SẠCH ×4 (chuỗi 8→9); (A) ĐẠT (chuỗi 0→1); sampler v2 CHẠY (chuỗi BẬT 6→7); DECODE 292→294 (2 F); OUTAGE #31 + #32; F-218 62→64; (c2) 15→16. F-273-P2-1 (39 file trong cửa W1 att1, chuỗi 0-vi-phạm gãy 1→0) — bài học trực tiếp của lane này.
- **Boot lúc mở: #260** (btime 05:07:41Z, boot_id `f4abdf9b-baed-40e1-aa40-66cfa48b0f25` — P2 kiểm trực tiếp 05:40Z; reboot #79 sau khi T10-273 đóng 05:00:50Z, ngoài cửa đo; /tmp WIPE #26).
- **Reboot #80 TRONG ĐỢT (#260→#261, 07:06:48Z, boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5`):** giết volkey run7 attempt đầu (bắt đầu 07:05:40Z; `volkey274-run7.out` còn 46 B, không có preview-run7). P2 phát hiện 07:07:53Z khi kiểm đĩa sau gián đoạn runtime, xác minh trực tiếp: boot_id đổi, `uptime -s` 07:06:48Z. **Run7 + run8 chạy lại trên #261** (07:08:05Z + 07:09:58Z, exit 0); kfvol/postfix/probe/profile/tsc đều trên #261. Mọi phép đo pan/render/volkey run1–6 trên #260. Không mất dữ kiện đã nộp (kit trong hidden_files). /tmp WIPE #27 kèm reboot #80. P3-274 LIMITS viết "không reboot trong đợt 274; boot #260 sống suốt" — đúng tại thời điểm P3 đóng (trước 07:06:48Z); parent đối chiếu §14.2-274.
- **Bundle KHÔNG ĐỔI cả đợt: `index-DA3R7cKv.js`, 1.861.794 B, md5 `2ae285d9c9916a07b478cbd5914fb3ab`** (kiểm 05:40Z + trước mỗi lần chạy đo + 07:08Z sau reboot — không đổi; P1-274 KHÔNG flip bundle, không có `PHASE9_ROUND274_P1_LIMITS.md` lúc P2 chốt). Tone 274 so với 273 là **so sánh CÙNG BUNDLE** (khác 273 so xuyên bundle). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269–273); `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–273) — render đối chiếu byte-identical tiếp (xem §6).
- **DECODE-274 (P3-274 là thẩm quyền, ĐÃ NỘP .done):** marker lên 05:52:42Z (hidden + repo), tắt ngắn 05:55:47–05:56:32Z (smoke), driver D1a single 05:56:13Z, long OK att1 06:01:16Z, a OK 06:10:52Z, b OK 06:15:42Z, c OK 06:21:18Z, d OK 06:27:08Z; **GO THẬT 06:27:08Z** (5/5 OK att1, "ket thuc binh thuong"). P2 xác nhận GO bằng 2 lần kiểm marker vắng cách 71 s (06:28:09Z + 06:29:20Z — bài học bẫy GO giả). Sampler ON 06:10:59Z (early-rate 10/19 = 52,6% — bao cả b/c/d). **P2 KHÔNG đo trước GO.** P3 đề xuất DECODE 294→299 (5 F), (A) ĐẠT chuỗi 1→2, N11b n 93→96, drift cải thiện — số do T10/parent tổng hợp, xem §7.1. **P2: 0 file trong mọi cửa DECODE.**
- **W1-274 (T4-274): 3 attempt CHẠY SAU GO (như 272, khác 273):** att1 06:28:50–06:32:35Z, att2 06:33:20–06:37:05Z, att3 06:37:51–06:41:36Z (mốc từ watcher wait274-p2 + marker mtime 06:32:57Z/06:37:13Z). P2 KHÔNG đo trong bất kỳ cửa W1 nào — phép đo đầu tiên (render) 06:43:57Z, sau khi cả 3 attempt xong + gate CLEAR. P3 ghi tickCost att2 median 71,0 ms / att3 73,0 ms (yên 0 lượt hợp lệ — T4 là thẩm quyền).
- **Kit:** `hidden_files/round274-p2/` + `round274-p2-postfix/`, copy từ kit 273, rename digit-safe 273→274 (`setup274-rename.py`: 199 file rename, 35 file sed 371 chỗ; 0 file code còn "273" — kiểm bằng `grep -P`); dữ liệu kết quả 273 (mang tên 274 sau rename) đã chuyển vào `ref273/` (105 file) + `ref273pf/` (20 file) trước khi đo để kit root sạch; `wait274-p2.sh` timeout 08:05Z; `gate274.sh` 8 đường marker (thêm round274-p3/DECODE-MEASURING). File mới đợt này: `profile274.mjs` + `profile274-cdp.mjs` + `profile274-parse.py` (profile per-frame — xem §4.2).
- **Verification kit: ĐÃ CHẠY + KHỚP 6/6** trên dữ kiện 273 thật (`ref273/`) — xem §8.1. Chạy 05:45–05:46Z trên #260, trước S1, gate CLEAR trước mỗi lần ghi.
- **Kỷ luật gate (bài học F-273-P2-1): gate-check NGAY TRƯỚC MỖI lần ghi/chạy** — setup/verify (05:42–05:46Z), render + 11 pan + volkey/kfvol/postfix/probe/profile (06:43–07:17Z) đều kiểm gate trước. **GATE KHÔNG ĐỎ LẦN NÀO trong lúc P2 ghi/chạy. P2: 0 file trong mọi cửa DECODE; 0 file trong mọi cửa W1.** Watcher `*-watch.log`: 0 file được tạo (0 flag trong mọi run volkey/kfvol qua run-heavy — bằng chứng độc lập).

## §1. Verdict — ĐO MỚI 274 (parent quyết FINAL ở §14.2-274)

- **Tone: ĐẠT — max 0,048203 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **27 → 28**. Biên tới ngưỡng 0,006797 dB. Đo trên CÙNG bundle DA3R7cKv như 273 (0,048223) — chênh 0,000020 dB, trong sai số pass. Không cần đo sâu gain smoothing (điều kiện (a)-270 là lặp lại >0,053 dB — không xảy ra).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,054342 dB** — TỐT HƠN 273 (0,074323) 0,019981 dB, tốt nhất kể từ 269; 20/20 ô bước-pan ≤0,063 dB (kể cả cửa sổ đầu). Xem §2.2.
- **Vid head (cửa sổ đầu): 4/4 SẠCH, max |head| 0,021446 dB** (a −0,014882 / b −0,021446 / c −0,010109 / d +0,002387; ngưỡng sạch 0,05 dB) — **TRỌN 4/4 lần đầu** trong chuỗi đo hiện tại; chuỗi 4/4 đề xuất **0 → 1**. Xem §2.3.
- **Volkey v2: 8/8 ĐẠT (giới hạn đứng ≤0,30 dB), max 0,163 dB** (run2). Tệ hơn 273 (0,162) 0,001 dB — tương đương. Lag-fit 37–39 ms. Run4 (0,157) KHÔNG cao nhất — "lời nguyền run4" gãy đợt thứ 2 liên tiếp ở volkey. Run7 attempt đầu chết theo reboot #80, chạy lại exit 0.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0293 dB** (run2 R). **Chuỗi ≤0,0315 dB 6 → 7** — cả 4 run đều ≤0,0315. Run2 cao nhất (không phải run4) — "lời nguyền run4" gãy cả ở W1' đợt này.
- **W1-head spike: KHÔNG tái phát.** Max 0,1669 dB (run1 v2) — spike ≥0,4 dB không xuất hiện đợt thứ 11 liên tiếp (sau 264).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) nhưng CẢI THIỆN RÕ — 10/44 case ≥0,90×** (273: 4/44; 272: 7/44; 269: 12/44). **Pass a ĐẠT TRỌN 4/4** (rAF trung bình 60,0 fps — đầu tiên kể từ 272); q1 + q5 mỗi pass 2/4. **Trigger (f)-266 KHÔNG kích hoạt (10/44 > 5/44)** — gãy chuỗi kích hoạt ngay đợt sau. Warmup: 5/11 pass ≥300 (273: 2/11). Giả thuyết rAF vẫn đứng: diff trung bình +0,029. Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Profile per-frame (MỚI, theo (q)-273): công việc JS của trang app RẤT NHỎ — main-thread busy 0,69 ms/frame (idle) / 1,26 ms/frame (loaded, RunTask), FunctionCall 0,12 / 0,44 ms/frame, 0 longtask >50 ms trong 12 s mỗi phase; app chạy 60,1 fps idle + 59,9 fps loaded khi máy yên.** Nhịp rAF 38–58 fps trong pass pan KHÔNG đến từ công việc per-frame của app — mà từ tranh chấp compositor/CPU giữa các phiên Chromium của các lane (bằng chứng: pass a load1 5,05 vẫn 60 fps; q3–q6 load1 1,25–2,32 chỉ 39–41 fps). Xem §4.2.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (trang trắng, khớp tuyệt đối baseline 273) — không cap headless, không bóp nhịp do tải media thô. Xem §4.1.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–273), start_time 0,978 cả hai, PSNR inf. Chuỗi sạch đề xuất **9 → 10**. Ducking M1 −1,2185/−1,2381 dB (khớp 273 tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,6955/−31,7589 (khớp 273); preview đa-lá max |Δ| aligned 0,0139 dB, warmup-throwaway 325 frame.
- **(A): ĐẠT (P3-274) — chuỗi đề xuất 1 → 2. Sampler v2: CHẠY (early-rate 52,6%, ON 06:10:59Z, bao cả b/c/d) — chuỗi BẬT đề xuất 7 → 8.**
- **tsc: exit 0** lúc 07:16:56Z (từ `apps/web`, trên #261).
- **P2: 0 F mới đợt này. P2: 0 file trong mọi cửa DECODE, 0 file trong mọi cửa W1.** Reboot #80 trong đợt (volkey run7 attempt đầu chết, chạy lại thành công — xem §7.2).

## §2. Tone / VID / vid head (pan a–d, 06:44:30–06:47:45Z; q1–q7, 06:47:57–06:53:52Z; UI 5/5 mọi pass, boot #260, bundle DA3R7cKv)

### §2.1 Tone — max 0,048203 dB, 0/56 ĐẠT — CÙNG BUNDLE VỚI 273

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) | first sound sweep (ms) |
|---|---|---|---|---|---|
| a | 0,044363 | wav −0,5 R | 5,05 | 318 | 20 |
| b | **0,048203** | mp3 −0,5 R | 4,66 | 323 | 88 |
| c | 0,043503 | mp3 +0,5 L | 5,17 | 338 | 114 |
| d | 0,047179 | mp3 −0,5 L | 6,54 | 246 | 89 |

- Max toàn đợt **0,048203 dB** (pass b, mp3 −0,5 R). Cả 4 pass cụm 0,0435–0,0482 (như 273: 0,045–0,048). Biên tới ngưỡng 0,055 dB là **0,006797 dB** (273: 0,006777 dB — tương đương).
- **So sánh CÙNG BUNDLE:** 274 0,048203 vs 273 0,048223 (cùng DA3R7cKv, cùng `audioEngine.ts` `4cc961dd`) — chênh 0,000020 dB, trong sai số pass ±0,001 dB. Đường âm thanh ổn định tuyệt đối qua 2 đợt.
- **Không đo sâu gain smoothing đợt này:** điều kiện (a)-270 là lặp lại >0,053 dB, không xảy ra (max 0,048203 < 0,053). Không sửa code đợt này.
- Input RMS: wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,054342 dB, 0/28 ĐẠT (giới hạn 0,12 dB) — TỐT NHẤT KỂ TỪ 269

| pass | vid max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0,031153 | +0,0 R | 5,05 |
| b | 0,047985 | +0,0 L | 4,66 |
| c | **0,054342** | +0,5 L | 5,17 |
| d | 0,033077 | +0,5 L | 6,54 |

- Tốt hơn 273 (0,074323) 0,019981 dB; biên tới giới hạn 0,12 dB là 0,066 dB. **20/20 ô bước-pan ≤0,063 dB kể cả cửa sổ đầu** (273: 18/20). Xu hướng tệ 269→271 tiếp tục gãy. Kết luận đứng: VID là nhiễu pass, không phải hồi quy.

### §2.3 Vid head (cửa sổ đầu) — 4/4 SẠCH LẦN ĐẦU; chuỗi 4/4 0 → 1

| pass | head (dB) | load1 | warmup (frame) | rAF trung bình pass (fps) |
|---|---|---|---|---|
| a | −0,014882 | 5,05 | 318 | 60,0 |
| b | −0,021446 | 4,66 | 323 | 56,0 |
| c | −0,010109 | 5,17 | 338 | 55,5 |
| d | +0,002387 | 6,54 | 246 | 45,2 |

- Max |head| **0,021446 dB** — **4/4 SẠCH** (ngưỡng 0,05 dB), tốt hơn hẳn 273 (3/4, 0,087870). Chuỗi 4/4 đề xuất **0 → 1**.
- **Cả 4 pass đều có warmup ≥246 và rAF ≥45 fps** — không pass nào rơi vào vùng rAF thấp (31–44 fps) như các pass nổ head trước đây (273b rAF 44,6 → nổ −0,0879). Phù hợp cơ chế đồng hồ/rAF đã ghi 272/273: head sạch khi nhịp rAF đầu pass đủ nhanh. Warmup d 246 (<300) vẫn sạch — warmup ≥300 không phải điều kiện cần, như phản ví dụ 273d.
- Cửa sổ đầu tone: wav L +0,018709/+0,019819/+0,017813/+0,020262; mp3 L +0,020302/+0,021210/+0,021847/+0,019831 — max |tone head| 0,021847 dB (pass c mp3, dưới 0,055). Tone max GỒM cửa sổ đầu = 0,048203 dB; vid max GỒM cửa sổ đầu = 0,054342 dB (bằng max ngoài cửa sổ đầu cả hai).
- Dropout thực **[0,0,0,0]** (thô [0,0,1,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (volkey run1–6: 06:54:27–07:05:40Z trên #260; run7–8 chạy lại 07:08:05–07:11:50Z trên #261 sau reboot #80; kfvol run1–4: ~07:12–07:13Z trên #261; gate CLEAR trước mỗi run; bundle DA3R7cKv)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,163 dB; KHÔNG outlier

| run | startedZ | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|---|
| 1 | 06:54:27 | 5.356 | 37,7 | 0,162 | 38 | 0,037 |
| 2 | 06:56:20 | 5.402 | 8,2 | **0,163** | 37 | 0,018 |
| 3 | 06:58:10 | 4.838 | 48,3 | 0,158 | 38 | 0,030 |
| 4 | 07:00:01 | 5.170 | 93,3 | 0,157 | 38 | 0,024 |
| 5 | 07:01:55 | 5.255 | 28,5 | 0,162 | 37 | 0,019 |
| 6 | 07:03:46 | 4.733 | 90,5 | 0,141 | 39 | 0,051 |
| 7 | 07:08:05 (chạy lại) | 5.341 | 12,9 | 0,161 | 37 | 0,018 |
| 8 | 07:09:58 (chạy lại) | 5.401 | 39,5 | 0,161 | 37 | 0,013 |

- Max v2 toàn đợt **0,163 dB** (run2). **Tất cả 8 run ≤0,30 dB → 8/8 ĐẠT.** Tệ hơn 273 (0,162) 0,001 dB — tương đương. KHÔNG outlier. Lag-fit 37–39 ms. Residual 0,013–0,051 dB (run6 0,051 cao nhất dải 272–274, đồng thời max run6 thấp nhất 0,141 — ghi nhận, không vượt ngưỡng nào).
- **Run2 cao nhất (không phải run4):** "lời nguyền run4" gãy đợt thứ 2 liên tiếp ở volkey (273 run7 cao nhất). Run4 đứng thứ 6/8.
- **Reboot #80 giết run7 attempt đầu** (07:05:40Z, giữa run — xem §7.2); run7/run8 chạy lại trên #261 exit 0, số đo cùng dải run1–6 (0,161/0,161) — reboot không để lại dấu vết trong số đo.
- Cột "load1 cuối run" KHÔNG tái hiện được (như 270–273). File `volkey274-runN.out` là stdout driver thật; 0 file `*-watch.log` (0 flag).

### §3.2 Kfvol / W1' — 4/4 ĐẠT (ngưỡng 0,049); chuỗi ≤0,0315 dB 6 → 7

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) |
|---|---|---|---|
| 1 | +0,0199 / −0,0251 | −0,1669 / −0,1593 | 0,0639 |
| 2 | +0,0182 / **−0,0293** | −0,1660 / −0,1566 | 0,0830 |
| 3 | +0,0173 / −0,0284 | −0,1664 / −0,1615 | 0,0808 |
| 4 | +0,0188 / −0,0268 | +0,0058 / +0,0099 | 0,0244 |

- **W1' max 0,0293 dB (run2 R) — 4/4 ĐẠT** (ngưỡng 0,049 dB). **Chuỗi ≤0,0315 dB 6 → 7:** cả 4 run đều ≤0,0315 (max 0,0293, cách ngưỡng 0,0022 dB).
- **Run2 cao nhất:** "lời nguyền run4" (264/265/266 + 272/273 run4 cao nhất W1') GÃY đợt này — run4 max |Δ| 5 cửa sổ thấp nhất (0,0244) và W1-head run4 SẠCH (+0,0058/+0,0099) trong khi run1–3 head −0,16.
- **W1-head: KHÔNG spike ≥0,4 dB.** Max 0,1669 dB (run1 v2) — spike −0,42 dB run3-264 KHÔNG lặp lại đợt thứ 11 liên tiếp. Run1–3 head −0,156…−0,167 dB cả v1 lẫn v2 (cùng họ ramp/late-start như vid head §2.3).
- Ramp R1 (chẩn đoán): run1 −0,0628/−0,2549; run2 +0,1595/−0,0525; run3 +0,1445/−0,0614; run4 +0,0517/−0,1563.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii) nhưng 10/44 case ≥0,90× (pan q1–q7 + a–d, 06:44:30–06:53:52Z, UI 5/5) — TRIGGER (f)-266 KHÔNG KÍCH HOẠT

| pass | case ≥0,90× | warmup (frame) | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình | bundle |
|---|---|---|---|---|---|---|
| a | **4/4 TRỌN** | 318 | 5,05 | 60,0 | +0,003 | DA3R7cKv |
| b | 1/4 | 323 | 4,66 | 56,0 | +0,033 | DA3R7cKv |
| c | 1/4 | 338 | 5,17 | 55,5 | +0,054 | DA3R7cKv |
| d | 0/4 | 246 | 6,54 | 45,2 | +0,043 | DA3R7cKv |
| q1 | 2/4 | 358 | 5,16 | 49,9 | +0,042 | DA3R7cKv |
| q2 | 0/4 | 248 | 4,09 | 44,8 | +0,035 | DA3R7cKv |
| q3 | 0/4 | 340 | 2,32 | 41,0 | +0,059 | DA3R7cKv |
| q4 | 0/4 | 221 | 1,63 | 39,2 | +0,015 | DA3R7cKv |
| q5 | 2/4 | 243 | 1,25 | 52,6 | +0,013 | DA3R7cKv |
| q6 | 0/4 | 208 | 1,30 | 40,8 | −0,014 | DA3R7cKv |
| q7 | 0/4 | 240 | 5,64 | 41,4 | +0,041 | DA3R7cKv |

- **Tổng 10/44 case ≥0,90×** — tốt hơn hẳn 273 (4/44) và 272 (7/44), gần 269 (12/44). **Pass a ĐẠT TRỌN 4/4** (0,99/1,00/1,00/1,00×, rAF 60,0 fps — đầu tiên kể từ 272a). Vẫn **KHÔNG ĐẠT** chuẩn (ii) toàn đợt, chuỗi GIỮ 0. **Trigger (f)-266 KHÔNG kích hoạt: 10/44 > 5/44** — gãy chuỗi kích hoạt ngay đợt sau lần kích hoạt đầu tiên (273).
- **Warmup: 5/11 pass ≥300** (a 318, b 323, c 338, q1 358, q3 340 — nhiều nhất kể từ khi đo warmup; 273: 2/11). Nhưng q3 warmup 340 → 0/4 (rAF 41,0 fps) trong khi q5 warmup 243 → 2/4 — warmup ≥300 vẫn KHÔNG đủ một mình, như 272/273.
- **KHE YÊN SAU GO — MỘT PHẦN:** load1 ngay sau GO 0,21 (06:28Z) nhưng W1-274 chiếm 06:28:50–06:41:36Z; pass a chạy 06:44:30Z (17 phút sau GO) load1 đã 5,05 — TUY NHIÊN pass a vẫn đạt rAF 60,0 fps trọn 4/4. Ngược lại q3–q6 chạy lúc load1 thấp nhất đợt (1,25–2,32) chỉ đạt rAF 39–41 fps. **Nhịp rAF từng pass tiếp tục KHÔNG giải thích được bằng load1** — là thuộc tính từng phiên Chromium (tranh chấp compositor với các lane khác tại thời điểm đó), ổn định trong pass, dao động mạnh giữa các pass (38–60 fps).
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,029** (273: +0,035; 272: +0,027), min −0,025 / max +0,080. **ct/wall ≈ fps/60 trong ±0,06 ở đa số case — giả thuyết rAF vẫn đứng.** Chi tiết rAF từng case: a 60,0/60,0/60,1/60,1; b 56,3/53,4/57,9/56,4; c 56,0/54,9/58,0/53,1; d 45,0/43,9/46,6/45,3; q1 59,2/58,2/38,1/44,0; q2 42,2/41,2/43,1/52,5; q3 38,3/44,1/39,3/42,2; q4 41,0/36,7/39,3/39,9; q5 38,4/54,9/58,2/58,8; q6 43,5/37,8/39,6/42,2; q7 40,6/41,5/41,7/41,9. **Chi tiết ct/wall:** a 0,99/1,00/1,00/1,00×; b 0,89/0,85/0,97/0,89×; c 0,87/0,86/0,92/0,84×; d 0,74/0,68/0,73/0,69×; q1 0,99/0,93/0,57/0,66×; q2 0,64/0,67/0,69/0,85×; q3 0,56/0,70/0,61/0,63×; q4 0,64/0,60/0,64/0,64×; q5 0,62/0,90/0,96/0,98×; q6 0,72/0,65/0,66/0,72×; q7 0,65/0,64/0,65/0,66×.
- **Kết luận:** đồng hồ = nhịp rAF từng pass (đã chứng minh 272, tái xác nhận 273/274). Profile per-frame §4.2 cho thấy công việc JS của app chỉ ~0,44 ms/frame (loaded) — nhịp rAF thấp KHÔNG do app nặng, mà do tranh chấp tài nguyên giữa các phiên Chromium song song. Hướng xử lý tiếp theo (giao P2/T2 đợt sau, KHÔNG đổi chuẩn): (1) phối hợp lịch để P2 đo khi ít phiên Chromium song song nhất (khe yên THẬT = ít lane nặng, không chỉ load1 thấp); (2) giữ mục chuẩn §4; (3) giữ mục tiêu warmup ≥300 nhưng không coi là đòn bẩy duy nhất.

### §4.1 Probe rAF idle-vs-loaded — baseline 60,1 fps KHỚP 273 (07:15:26–07:15:48Z, load1 1,42, boot #261)

- **Cách chạy:** `raf274-probe.mjs` (cổng 5195, tuần tự sau postfix) — trang trắng riêng, đếm rAF thô 10 s idle + 10 s loaded (video `vid-audio-8s.mp4` loop phát thật có tiếng, ct=2,395 lúc kiểm, paused=false). Gate CLEAR 07:15:25Z.
- **Kết quả:** idle 601 frame / 10,00 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 601 frame / 10,00 s = **60,1 fps** (gap median 16,7 ms, gap max 16,8 ms). **Khớp tuyệt đối baseline 273** (60,1/60,1). Không cap headless, không bóp nhịp do tải media thô — tái xác nhận.

### §4.2 Profile công việc per-frame của trang app — MỚI (theo (q)-273; 07:15:48–07:17:30Z, boot #261, bundle DA3R7cKv)

- **Cách chạy:** `profile274.mjs` (đếm rAF trong page + longtask observer, 2 phase × 12 s: app idle / app phát `vid-audio-8s.mp4` loop qua engine thật `eng.update` mỗi rAF, KHÔNG đọc RMS) + `profile274-cdp.mjs` (CDP Tracing `devtools.timeline` + frame categories, cùng 2 phase × 12 s — Playwright tracing zip chỉ chứa protocol events, không có timeline, nên dùng CDP trực tiếp; ghi chú trung thực ở §8.2). Gate CLEAR trước mỗi lần chạy; load1 lúc bắt đầu 1,42.
- **rAF trong app:** idle 721 frame/12,00 s = **60,1 fps**; loaded 722 frame/12,05 s = **59,9 fps** (gap median 16,7 ms, p99 16,8 ms, max 16,8 ms cả hai phase; **0 longtask >50 ms** cả hai phase). Trang app thật (không phải trang trắng) chạy đủ 60 fps cả idle lẫn đang phát video qua engine khi máy yên.
- **Phân rã main-thread (CDP, main thread renderer):**

| phase | RunTask (busy) | FunctionCall | FireAnimationFrame | Commit | slice >16,7 ms | slice >50 ms |
|---|---|---|---|---|---|---|
| idle (721 frame) | 496 ms = 0,69 ms/frame | 88 ms = 0,12 ms/frame | 61 ms = 0,09 ms/frame | 219 ms = 0,30 ms/frame | 2 | 0 |
| loaded (722 frame) | 912 ms = 1,26 ms/frame | 318 ms = 0,44 ms/frame | 0 (gộp trong RunTask) | — | 3 | 0 |

- **Ý nghĩa:** công việc JS per-frame của app (FunctionCall 0,44 ms/frame loaded; tổng busy main-thread 1,26 ms/frame) chỉ chiếm ~8% ngân sách frame 16,7 ms — **KHÔNG thể là nguyên nhân nhịp rAF 38–58 fps trong pass pan**. Kết hợp probe trang trắng 60,1 fps (§4.1) + app thật 59,9–60,1 fps khi yên + rAF từng pass không tương quan load1 (§4): nguyên nhân là **tranh chấp compositor/CPU giữa nhiều phiên Chromium chạy song song của các lane** (mỗi phiên bị chia sẻ nhân CPU/compositor, nhịp vsync thực tế của từng phiên tụt xuống 38–58 fps và ổn định trong phiên). Hướng xử lý: phối hợp lịch đo (ít phiên song song), không phải tối ưu JS per-frame của app. File: `profile274-results.json`, `profile274-cdp-{idle,loaded}.json` (40.838 + 70.614 trace events), `profile274-trace-{idle,loaded}.zip` (Playwright, chỉ protocol — giữ làm bằng chứng phụ).

## §5. Postfix — SẠCH ×4 run AB + ducking + 1-clip + preview đa-lá (07:13:51–07:15:21Z, boot #261, bundle DA3R7cKv)

### §5.1 AB mix flat240/nested240 — 4/4 byte-identical

- flat240 == nested240 mọi run (cả 4 run, giống hệt nhau và giống hệt run1-269–273): wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0`; **start_time 0,978 cả hai**; PSNR inf; W1/W2/W3 dL = dR = 0,0000; frames t=2 đỏ 253 / t=4 xanh 254 / t=0,5 đen / t=6,2 xanh 254 / t=7,5 đen (khớp 269–273); grid [5,50, 5,75) L −31,6847 / R −31,7637.
- Chuỗi sạch đề xuất **9 → 10**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 9 liên tiếp 4/4 render byte-identical) — điều tra đóng, chỉ mở lại nếu gãy tái xuất.
- **Lưu ý chạy AB (trung thực):** chạy ĐÚNG driver `render274pf-mix.mjs` 4 lần (07:13:51Z / 07:14:05Z / 07:14:19Z / 07:14:33Z), mỗi lần copy `measure274pf-ab-results.json` → runN ngay sau khi driver xong + gate CLEAR.

### §5.2 Ducking + 1-clip

- Ducking M1: duck240 −25,2974/−25,3200 vs off −24,0790/−24,0820 → **−1,2185 / −1,2381 dB** (269–273: −1,2185/−1,2381 — KHỚP TUYỆT ĐỐI tới 4 chữ số); M0 0,0000.
- 1-clip grid: [0,00–0,25) L −21,4948 / R −21,4716 (khớp 273); đuôi **[5,50, 5,75) L −31,6955 / R −31,7589** (273: −31,6955/−31,7589 — khớp tuyệt đối); [5,75–6,00) null.

### §5.3 Preview đa-lá (07:14:56Z — TRÊN BUNDLE DA3R7cKv)

- Max |Δ| aligned **0,0139 dB** (273: 0,0135); warmup-throwaway 325 frame (273: 326). Raw max 2,9165 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render đối chiếu 06:43:57–06:44:15Z (gate CLEAR 06:43:57Z, boot #260): 6-spec khớp 263–273 tới 4 chữ số; wav md5 byte-identical tiếp (pm1 `921be1f1` họ — kiểm từ `render274-results.json`); `rvk274` windows khớp 273 ([0] −28,67/−28,66, [1] −33,73/−33,60, [2] −34,30/−34,31, [3] −28,99/−29,00, [4] −28,14/−28,13, [5] −30,97/−30,97, [6] −33,12/−33,12, [7] −33,12/−33,12 — từ volkey analyze); `kfvol237` render rms −25,33/−25,34 họ.
- RMS (dBFS, 4 chữ số — từ `render274-results.json`):

| spec | L | R |
|---|---|---|
| pm1 | −27,1118 | — (mono L) |
| pm0.5 | −27,8237 | −35,4800 |
| p0 | −27,1095 | −27,1260 |
| p0.5 | −35,4752 | −27,7771 |
| p1 | — (mono R) | −27,1176 |
| vid-p−0,5 | −33,8378 | −41,5572 |

- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 07:16:56Z** (trên #261).

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (tình trạng lúc P2 đóng — P2 chỉ ghi quan sát trực tiếp, KHÔNG phán thay họ)

### §7.1 DECODE-274 (P3-274 là thẩm quyền — LIMITS ĐÃ NỘP, .done có)

- GO THẬT 06:27:08Z (driver D1a single trên #260; 5/5 OK att1; long 06:01:16Z, a 06:10:52Z, b 06:15:42Z, c 06:21:18Z, d 06:27:08Z). Sampler ON 06:10:59Z (early-rate long 9/12 + a 1/7 = 10/19 = 52,6% — bao cả b/c/d; conc b/c/d n=46; decode 274 sampler n=58). Chuỗi BẬT đề xuất 7 → 8.
- **(A) ĐẠT (P3-274 §10.1): 0 mẫu RMS=0 sau tiếng đầu ở cả 6 pass.** Chuỗi (A) đề xuất **1 → 2**. P2 ghi nhận: pass a–d của P2 có dropout thực [0,0,0,0] — không mâu thuẫn, khác pass/media; P3 là thẩm quyền (A).
- **DECODE 294 → 299 (5 F) ĐỀ XUẤT của P3** (= S1 2 + G1 0 + D1a 3; parent quyết FINAL). DECODE scan 06:49:06–06:51:05Z (271.546 file, stderr 1 lỗi stat). Repo-1 đổi trong cửa DECODE: 2 file (T5 LIMITS + .done — theo P3).
- **N11b: n 93 → 96** (+3; median 2,388, mean 2,962, ĐẠT 87/96). Drift cải thiện (P3 §10 — số do T10 tổng hợp).
- P2: 0 file trong mọi cửa DECODE.

### §7.2 Reboot trong đợt

| # | từ → tới | thời điểm (Z) | nguồn gốc theo P2 |
|---|---|---|---|
| #79 | #259 → #260 | 05:07:41 | btime lúc mở (sau T10-273 đóng 05:00:50Z; ngoài cửa đo; parent quyết THẬT/KHÔNG) |
| #80 | #260 → #261 | 07:06:48 | P2 phát hiện trực tiếp 07:07:53Z (volkey run7 attempt đầu chết giữa run; boot_id `eab773e5…`, `uptime -s` 07:06:48Z); P3-274 viết "không reboot trong đợt" trước thời điểm này — parent đối chiếu; run7/run8 + kfvol/postfix/probe/profile/tsc chạy lại/trên #261, số đo cùng dải |

- /tmp WIPE #26 (lúc mở, kèm #79) + **#27 (07:06:48Z, kèm reboot #80 — KHÔNG mất dữ kiện P2: kit trong hidden_files; watcher log /tmp trống = 0 flag)**. Wait script `wait274-p2.sh` chạy từ 05:52:02Z, log chuyển trạng thái marker đầy đủ tới W1 att3 hết 06:41:36Z (bằng chứng mốc cửa §0).

### §7.3 W1 (T4-274 — đối chiếu)

- T4-274: att1 06:28:50–06:32:35Z, att2 06:33:20–06:37:05Z, att3 06:37:51–06:41:36Z — **cả 3 attempt SAU GO** (như 272). P3 ghi tickCost att2 median 71,0 ms / att3 73,0 ms, yên 0 lượt hợp lệ (T4 là thẩm quyền). P2 KHÔNG đo trong bất kỳ cửa W1 nào; phép đo đầu tiên 06:43:57Z sau gate CLEAR. **P2: 0 file trong mọi cửa DECODE; 0 file trong mọi cửa W1.**

### §7.4 Đối chiếu các luồng khác lúc P2 đóng

- **ĐÃ NỘP (.done có, lúc P2 kiểm ~07:17Z):** T01, T1, T2, T5, T7, T8, T9, P3. **LIMITS có, chưa .done:** P4, T56. **Chưa nộp lúc P2 đóng:** P1 (arm P — bundle KHÔNG flip, tone đối chiếu độc lập do T10 tổng hợp nếu P1 nộp sau), T4 (W1/yên #138), T10 (closer — sẽ đóng sau).
- **P2 KHÔNG phán thay các luồng khác.** Các số P3/T4/T56/P4 do T10 tổng hợp từ LIMITS của họ.

## §8. Verification + thiếu sót

### §8.1 Verification kit — KHỚP 6/6 (chạy 05:45–05:46Z trên #260, trước S1, gate CLEAR)

- Khái niệm: so khớp 273-thực (pan273{a..d,q1..q7} + volkey/kfvol render) bằng script 274 trên dữ kiện 273 pristine (`ref273/`; analyze/max/warmup/clock/volkey-analyze/kfvol-analyze copy từ kit root vào `round274-p2/verify/` + đổi WDIR sang verify; render JSON đổi tên key r273-* → r274-* BẰNG python; `warmup274.py` tham chiếu `round227-p2` đã tồn tại).
- **KHỚP 6/6:** (1) analyze tone 0,048 / vid 0,074 / dropout [0,0,0,0] (thô [0,1,0,0]); (2) max tone 0,048223 / vid 0,074323 / gồm cửa sổ đầu 0,087870; (3) warmup head a −0,012539 / b −0,087870 / c +0,030765 / d +0,023074 (số 273 thật); (4) clock 4/44, diff trung bình +0,035 (min −0,057 / max +0,080); (5) volkey run4 v2 max 0,159, lag-fit 38 ms, residual 0,017 (khớp bảng §3.1-273; văn §8.1-273 ghi 37 ms/0,019 — lệch làm tròn văn bản, bảng đúng); (6) kfvol run4 W1' v2 R −0,0298, W1-head v2 −0,0162/−0,0158, ramp R1 +0,1280/−0,0694.
- **Bằng chứng trên đĩa:** `round274-p2/verify274-out.txt` 36.182 B, 456 dòng, 6 section. `ref273/verify273-out.txt` (bản 273).
- **Hai lỗi setup đã sửa trong lúc verify (trung thực):** (a) lần chạy đầu volkey-analyze FileNotFoundError `verify/out/rvk274.wav` + thiếu `probe274-rvk.json` — copy `out/rvk273.wav` → `verify/out/rvk274.wav` + `ref273/probe274-rvk.json` vào verify; (b) `verify/` cũ của 273 chứa dữ kiện 272 đổi tên 2 lần — xóa sạch, dựng lại từ `ref273/`. Sau sửa, 6/6 khớp tuyệt đối.

### §8.2 Những gì P2 KHÔNG làm được / thiếu sót (trung thực — giao cho 275)

1. **Đồng hồ vẫn KHÔNG ĐẠT chuẩn (ii)** — 10/44 (tốt hơn 273: 4/44) + 1 pass trọn 4/4. Trigger (f)-266 KHÔNG kích hoạt. Chuẩn (ii) GIỮ NGUYÊN (P2 không tự đổi).
2. **Khe yên sau GO bị W1 chiếm** (06:28:50–06:41:36Z) — pass a chạy 17 phút sau GO, load1 5,05, nhưng vẫn trọn 4/4; q3–q6 load1 thấp nhất đợt lại rAF thấp nhất. Khe yên thật cần phối hợp lịch phiên Chromium, không chỉ chờ load lắng (xem §4.2).
3. **Reboot #80 (07:06:48Z) giết volkey run7 attempt đầu** — chạy lại exit 0 trên #261, số cùng dải; không mất dữ kiện. P2 kiểm boot_id cùng bundle md5 trước mỗi lần chạy đo (bài học §8.2.8-273 đã áp dụng — phát hiện reboot trong ~1 phút).
4. **Profile per-frame: Playwright tracing zip không chứa timeline** (chỉ protocol events, 2,4 KB) — P2 phát hiện khi parse lỗi, chuyển sang CDP Tracing trực tiếp (`profile274-cdp.mjs`) trong cùng lượt, số phân rã ở §4.2 là từ CDP thật. `profile274-parse.py` (bản zip) giữ lại làm bằng chứng lỗi; parse CDP làm inline (số đã ghi §4.2, trace thô `profile274-cdp-{idle,loaded}.json` trên đĩa để kiểm lại).
5. **Tone không có đối chiếu độc lập của P1 lúc P2 chốt** (P1-274 chưa nộp, bundle không flip) — T10 tổng hợp nếu P1 nộp sau.
6. **Cột "load1 cuối run" của volkey KHÔNG tái hiện được** — script volkey không log load1 (đã kiểm 270–274 đều không có). Bỏ cột, không bịa số.

### §8.3 Những gì P2 KHÔNG làm (theo luật đứng)

- Không PUSH (stage-only), không release/tag, không code giả/mock/placeholder.
- Không viết §14.2 aggregate, không sửa MEMORY.md (parent quyết ở §14.2-274).
- Không đổi chuẩn đồng hồ (ii) — parent quyết.
- Không sửa code sản phẩm đợt này (chỉ thêm `profile274.mjs` + `profile274-cdp.mjs` + `profile274-parse.py` trong kit — theo (q)-273).

## §9. Đề xuất cho đợt 275 (parent quyết FINAL ở §14.2-274)

1. **Tone: chuỗi 27 → 28** (ĐẠT 0/56, max 0,048203 trên DA3R7cKv, cùng bundle 273, chênh 0,000020 dB).
2. **VID: ghi nhận 0,054342 (tốt hơn 273, 20/20 ô ≤0,063 dB; biên 0,066 dB).**
3. **Vid head: 4/4 SẠCH lần đầu, max |head| 0,021446 — chuỗi 4/4 0 → 1.**
4. **Volkey v2: 8/8 ĐẠT (max 0,163 dB). W1': 4/4 ĐẠT, chuỗi ≤0,0315 dB 6 → 7. W1-head spike KHÔNG tái phát (đợt thứ 11).** "Lời nguyền run4" gãy cả volkey (run2 cao nhất) lẫn W1' (run2 cao nhất) đợt này — theo dõi tiếp.
5. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 10/44 + 1 pass trọn 4/4 (a) + trigger (f)-266 KHÔNG kích hoạt. Giả thuyết rAF tái xác nhận (diff +0,029). Profile per-frame ĐÃ CHẠY: JS app chỉ 0,44 ms/frame (loaded), app 59,9–60,1 fps khi yên — nhịp rAF thấp do tranh chấp phiên Chromium song song, không do app. Đề xuất 275: phối hợp lịch đo ít phiên song song; giữ mục chuẩn §4; giữ warmup ≥300 không coi là đòn bẩy duy nhất; probe rAF baseline 60,1 fps giữ nguyên.**
6. **Postfix: SẠCH ×4, chuỗi 9 → 10.** Ducking M1 −1,2185/−1,2381 dB (khớp 273 tuyệt đối); 1-clip đuôi −31,6955/−31,7589 (khớp 273); preview đa-lá max |Δ| aligned 0,0139 dB, warmup-throwaway 325 frame.
7. **(A): ĐẠT (P3-274) — chuỗi 1 → 2. Sampler v2: CHẠY, chuỗi BẬT 7 → 8. DECODE 294 → 299 (5 F, đề xuất P3). N11b n 96.**
8. **P2: 0 F mới; 0 file trong mọi cửa DECODE/W1; tsc exit 0; reboot #80 trong đợt (volkey run7 chạy lại thành công trên #261).**

---

**Phụ lục — file dữ kiện P2 đợt 274 (kit, xem `paths-loop/phase9-round274-p2.txt`):** `round274-p2/{pan274{a,b,c,d,q1..q7}-results.json, pan274*-run.log, analyze274-results.txt, max274-results.txt, warmup274-results.txt, clock274-results.txt, volkey274-preview-run{1..8}.json, volkey274-analyze-run{1..8}.txt, volkey274-run{1..8}.out, kfvol274-xcheck-results-run{1..4}.json, kfvol274-analyze-run{1..4}.txt, kfvol274-run{1..4}.out, render274-results.json, render274-vk-results.json, render274-kfvol-xcheck-results.json, raf274-probe-results.json, raf274-probe-run.log, profile274-results.json, profile274-cdp-{idle,loaded}.json, profile274.mjs, profile274-cdp.mjs, verify274-out.txt, ref273/}` + `round274-p2-postfix/{measure274pf-ab-results-run{1..4}.json, render274pf-duck-results.json, render274pf-1clip-results.json, preview274pf-results.json}`.
