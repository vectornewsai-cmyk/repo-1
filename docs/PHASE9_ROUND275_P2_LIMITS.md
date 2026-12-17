# PHASE9_ROUND275_P2_LIMITS — P2-275 (tone / VID / vid head / volkey / W1' / đồng hồ / probe / postfix — ĐO TRÊN BUNDLE C8GarxbG MỚI)

Đợt 275 mở 08:35:51Z 11/12/2026 (15:35:51 +07); FREEZE ~10:35:51Z; hạn cứng 11:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-274 (agg `docs/PHASE9_ROUND274_LIMITS.md` 78.178 B / `f7f587fd`, ĐỢT SẠCH #52):** r274 = 13/28/28/27; 204–274 = 902/3.535/3.292/3.245; (q) parent-274 = 81. Tone ĐẠT 0/56, max 0,048203 dB trên DA3R7cKv, chuỗi 27→28; VID 0/28 max 0,054342 dB; vid head 4/4 SẠCH lần đầu, max |head| 0,021446 dB, chuỗi 4/4 0→1; volkey 8/8 max 0,163 dB; W1' 4/4 max 0,0293 dB, chuỗi ≤0,0315 dB 6→7; W1-head spike không tái phát đợt 11; đồng hồ KHÔNG ĐẠT chuẩn (ii) 10/44, trigger (f)-266 không kích hoạt; probe 60,1/60,1 fps; profile per-frame busy 1,26 ms/frame loaded, 0 longtask; postfix sạch ×4, chuỗi 9→10; (A) ĐẠT chuỗi 1→2; sampler BẬT 7→8; DECODE 294→299; W1 1 vi phạm kỷ luật F-274-P3-1, chuỗi 0-vi-phạm GIỮ 0.
- **Boot lúc mở: #261** (btime 07:06:48Z, boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5` — P2 kiểm 08:36Z). **Reboot #81 TRONG ĐỢT (#261→#262, 09:07:30Z, boot_id `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`), GIỮA cửa DECODE:** giết driver đoạn 1 (pass c) + waiter của P2 + /tmp WIPE. P2 phát hiện 09:08:31Z (boot_id đổi, `uptime -s` 09:07:30Z, log waiter /tmp biến mất). Mọi phép đo P2 (09:51–10:23Z) trên #262; setup/verify (08:37–08:39Z) trên #261. Không mất dữ kiện đã nộp (kit trong hidden_files).
- **Bundle FLIP trong đợt: DA3R7cKv (1.861.794 B, md5 `2ae285d9…`, lúc mở) → `index-C8GarxbG.js` (1.861.705 B, md5 `748c70b480895a605de6b97a09fb2c82`, dist mtime 08:43:05Z, waiter P2 thấy 08:43:33Z — P1-275 arm P).** Mọi phép đo P2 trên C8GarxbG (pan JSON ghi `bundleName=index-C8GarxbG.js` cả 11 pass; profile ghi bundleMd5 `748c70b4…`). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269–274); `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–274).
- **DECODE-275 (P3-275 là thẩm quyền, ĐÃ NỘP .done 10:03Z):** S1 [08:46:12Z, 08:48:06Z] theo marker; driver đoạn 1 08:49:09Z trên #261 (long OK 08:54:06, a OK 08:59:40, b OK 09:04:32, c bị reboot #81 cắt); đoạn 2 09:08:50Z trên #262 chạy lại toàn bộ (long OK 09:14:01, a 09:19:55, b 09:26:34, c 09:32:56, d 09:38:36); **GO 09:38:36Z, 5/5 OK att1 đoạn 2.** Sampler ON 08:59:53Z (early-rate 5/18 = 27,8%, một watcher T9 — gộp theo (p)(11)-274), bao cả 5 pass đoạn 2. **(A) KHÔNG ĐẠT (2 mẫu RMS=0 pass d) — chuỗi (A) 2→0 (P3). P2 KHÔNG đo/ghi trước GO; 0 file trong mọi cửa DECODE.**
- **W1-275 (T4-275, ĐÃ NỘP .done 10:01Z): 3 attempt SAU GO trên #262:** att1 09:38:53–09:42:37Z, att2 09:43:06–09:46:53Z, att3 09:47:17–09:51:09Z (marker birth P2 kiểm trực tiếp: 09:38:53 / 09:43:06 / 09:47:17; marker vắng lúc P2 kiểm 09:51:29Z). Yên #139 0 lượt hợp lệ (tickCost median 70,0/70,0/73,0 ms > 60 — T4 là thẩm quyền). P2 phép đo đầu tiên (render) 09:51:34Z, sau khi marker att3 dọn (09:51:09Z) + gate CLEAR — T4 cũng ghi `r275-pm1.spec.json` của P2 mtime 09:51:34Z nằm SAU marker. **P2: 0 file trong mọi cửa W1.**
- **Kit:** `hidden_files/round275-p2/` + `round275-p2-postfix/`, copy từ kit 274 (loại `ref*/` cũ + trace CDP lớn), dữ kiện 274 chuyển vào `ref274/` (102 file) + `ref274pf/` (19 file), rename digit-safe 274→275 (43 file rename, sed 32 file code 329 chỗ; 0 file code còn "274" — kiểm `grep -P`). `gate275.sh` 8 đường marker (3 W1 + 5 DECODE, bổ sung `round275-p3/DECODE-MEASURING` mà gate274 thiếu; 6 script .mjs cũng bổ sung marker p3 vào GATE_MARKERS). Waiter `wait275-p2.sh` chạy 08:39:01Z, log /tmp, chết theo reboot #81 — mốc bundle/DECODE ở trên lấy từ log waiter trước reboot + stat marker + driver log P3.
- **Verification kit: KHỚP 6/6** trên dữ kiện 274 thật (`ref274/`, chạy 08:38:17–08:38:57Z trên #261, gate CLEAR): (1) analyze tone 0,048 / vid 0,054 / dropout thực [0,0,0,0]; (2) max tone 0,048203 / vid 0,054342 gồm cửa sổ đầu 0,054342; (3) warmup head a −0,014882 / b −0,021446 / c −0,010109 / d +0,002387; (4) clock 10/44, diff +0,029 (min −0,025 / max +0,080); (5) volkey run2 v2 max 0,163, lag-fit 37 ms, residual 0,018; (6) kfvol run2 W1' v2 +0,0182/−0,0293, W1-head v2 −0,1660/−0,1566. Bằng chứng: `round275-p2/verify275-out.txt` 36.287 B, 456 dòng, 6 section. (Lần chạy clock đầu thiếu tham số suffix → ZeroDivisionError, chạy lại đủ a–d q1–q7 — ghi trung thực, bản cuối khớp.)
- **Kỷ luật gate: gate-check `|| exit 1` thật sự NGAY TRƯỚC MỖI lần ghi/chạy** — setup/verify (08:37–08:39Z), render + 11 pan + volkey/kfvol/postfix/probe/profile/tsc (09:51–10:23Z) đều kiểm gate trước từng run. **GATE KHÔNG ĐỎ LẦN NÀO trong lúc P2 ghi/chạy. Watcher `*-watch.log`: 0 file được tạo trong mọi run qua run-heavy275 (0 flag DECODE/W1 — bằng chứng độc lập).**

## §1. Verdict — ĐO MỚI 275 (parent quyết FINAL ở §14.2-275)

- **Tone: ĐẠT — max 0,045834 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **28 → 29**. Biên tới ngưỡng 0,009166 dB (274: 0,006797 — rộng hơn). Đo trên bundle MỚI C8GarxbG (274: DA3R7cKv), `audioEngine.ts` không đổi — tone tốt hơn 274 0,002369 dB, trong dải pass. Không đo sâu gain smoothing (điều kiện (a)-270 lặp lại >0,053 dB không xảy ra).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,067828 dB** (pass c, +0,5 R) — tệ hơn 274 (0,054342) 0,013486 dB, vẫn trong dải nhiễu pass 269–274, biên tới giới hạn 0,052 dB.
- **Vid head: 2/4 SẠCH, max |head| 0,175888 dB** (a +0,029391 sạch / b −0,003340 sạch / c −0,175888 nổ / d −0,067738 nổ; ngưỡng sạch 0,05 dB) — chuỗi 4/4 **1 → 0**. Cả 2 pass nổ có rAF vid-case thấp (c 31,2 fps, d 31,7 fps) so với a 52,8 / b 40,4 fps — khớp cơ chế rAF đầu pass đã ghi 272–274. Xem §2.3.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** (run4 + run6). Tốt hơn 274 (0,163) 0,001 dB — tương đương. Lag-fit 37–41 ms. Run4 đồng cao nhất — "lời nguyền run4" quay lại dạng đồng hạng (không vượt ngưỡng nào).
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0265 dB** (run3 R). **Chuỗi ≤0,0315 dB 7 → 8** — cả 4 run ≤0,0315, biên 0,0050 dB. Lần này có `probe275-kfvol.json` thật (start_time 0,0 — sửa thiếu sót 274 mà P4 chỉ ra; số không đổi vì st=0).
- **W1-head spike: KHÔNG tái phát đợt thứ 12.** Max 0,1224 dB (run3 v2) — thấp hơn 274 (0,1669).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 1/44 case ≥0,90×** (274: 10/44; 273: 4/44), **trigger (f)-266 KÍCH HOẠT lại (1/44 ≤ 5/44)**. rAF trung bình từng pass 34,1–52,6 fps, không pass nào đạt 60 fps dù load1 lúc bắt đầu pan a–d/q1–q2 chỉ 0,29–1,96 — khe yên sau W1 (load1 0,80 lúc 09:51:29Z) vẫn không cho rAF 60 fps như pass a-274, vì các lane khác vẫn chạy phiên Chromium song song (load1 q3–q6 vọt 7,01–9,52). Diff trung bình +0,056 (min −0,042 / max +0,129) — lớn hơn 274 (+0,029), giả thuyết rAF vẫn đứng nhưng diff phình ở pass rAF thấp. Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (trang trắng, khớp tuyệt đối baseline 273/274, load1 1,32) — không cap headless.
- **Profile app (không CDP đợt này — thời gian sau reboot/GO muộn): app 60,0 fps idle / 59,9 fps loaded, 0 longtask >50 ms cả hai phase 12 s, load1 1,02** — tái xác nhận kết luận 274: nhịp rAF thấp trong pan không do app nặng.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–274), start_time 0,978, PSNR inf. Chuỗi sạch đề xuất **10 → 11**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,6955/−31,7589 (khớp); preview đa-lá max |Δ| aligned 0,0143 dB, warmup-throwaway 326 frame.
- **tsc: exit 0** lúc 10:23:06Z (từ `apps/web`, trên #262, bundle C8GarxbG).
- **P2: 0 F mới; 0 file trong mọi cửa DECODE, 0 file trong mọi cửa W1.** Reboot #81 giữa DECODE (không giết phép đo P2 nào — P2 chưa đo lúc đó).

## §2. Tone / VID / vid head (pan a–d 09:51:46–09:55:20Z; q1–q7 09:55:22–10:02:00Z; UI 5/5 mọi pass, boot #262, bundle C8GarxbG)

### §2.1 Tone — max 0,045834 dB, 0/56 ĐẠT — TRÊN BUNDLE MỚI C8GarxbG

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | 0,045422 | mp3 −0,5 R | 1,28 | 356 |
| b | **0,045834** | wav −0,5 R | 1,96 | 214 |
| c | 0,044852 | mp3 −0,5 L | 1,31 | 277 |
| d | 0,043683 | wav −0,5 L | 0,77 | 204 |

- Max toàn đợt **0,045834 dB** (pass b). Cụm 4 pass 0,0437–0,0458 — hẹp và thấp hơn cụm 274 (0,0435–0,0482). Biên tới ngưỡng 0,055 dB là **0,009166 dB**.
- Bundle mới C8GarxbG (P1 arm P — thay đổi stabilize, không đụng audioEngine `4cc961dd`): tone không hồi quy, ngược lại tốt nhất kể từ khi chuỗi đo hiện tại bắt đầu ghi max từng đợt gần đây (273: 0,048223; 274: 0,048203). Không kết luận nhân quả từ bundle — chênh trong sai số pass.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,067828 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,047574 | +0,5 L | 1,28 |
| b | 0,063583 | +0,0 R | 1,96 |
| c | **0,067828** | +0,5 R | 1,31 |
| d | 0,050318 | +0,0 R | 0,77 |

- Tệ hơn 274 (0,054342) nhưng tốt hơn 273 (0,074323); biên tới giới hạn 0,052 dB. VID gồm cửa sổ đầu = 0,175888 dB (head pass c — xem §2.3, không phải verdict VID ngoài cửa sổ đầu). Kết luận đứng giữ nguyên: VID là nhiễu pass theo nhịp rAF, không phải hồi quy.

### §2.3 Vid head — 2/4 SẠCH, chuỗi 4/4 1 → 0

| pass | head (dB) | load1 | warmup | rAF trung bình pass / vid-case (fps) |
|---|---|---|---|---|
| a | +0,029391 | 1,28 | 356 | 52,6 / 52,8 |
| b | −0,003340 | 1,96 | 214 | 37,8 / 40,4 |
| c | **−0,175888** | 1,31 | 277 | 34,1 / 31,2 |
| d | −0,067738 | 0,77 | 204 | 35,2 / 31,7 |

- Max |head| **0,175888 dB** (pass c) — nổ lớn nhất kể từ 273b (−0,087870) trong chuỗi gần đây, vẫn nhỏ hơn 227a không-warmup (−0,211298). Chuỗi 4/4 **1 → 0**.
- Cơ chế rAF đứng vững: 2 pass nổ là 2 pass rAF vid-case thấp nhất (31,2 / 31,7 fps); pass b warmup chỉ 214 vẫn sạch nhất (−0,003340) — warmup ≥300 không phải điều kiện cần/đủ, như phản ví dụ 273d/274d. Load1 không giải thích (d load1 thấp nhất 0,77 vẫn nổ).
- Cửa sổ đầu tone: wav L +0,019132/+0,015982/+0,019306/+0,017531; mp3 L +0,019613/+0,013642/+0,020271/+0,024602 — max |tone head| 0,024602 dB, dưới ngưỡng 0,055. Tone max gồm cửa sổ đầu = 0,045834 dB (bằng max ngoài cửa sổ đầu).
- Dropout thực **[0,0,0,0]** (thô [0,0,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (volkey 10:02:25–10:17:54Z; kfvol 10:18:01–10:19:55Z; boot #262, bundle C8GarxbG, gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,162 dB

| run | startedZ | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|---|
| 1 | 10:02:25 | 3.544 | 95,8 | 0,125 | 41 | 0,068 |
| 2 | 10:04:24 | 4.776 | 8,8 | 0,158 | 37 | 0,017 |
| 3 | 10:06:28 | 5.158 | 13,7 | 0,160 | 37 | 0,016 |
| 4 | 10:08:26 | 5.403 | 24,5 | **0,162** | 37 | 0,019 |
| 5 | 10:10:17 | 4.970 | 87,2 | 0,148 | 38 | 0,026 |
| 6 | 10:12:13 | 5.350 | 30,3 | **0,162** | 37 | 0,023 |
| 7 | 10:14:08 | 4.870 | 24,7 | 0,158 | 39 | 0,035 |
| 8 | 10:16:01 | 5.209 | 71,0 | 0,154 | 39 | 0,042 |

- Max v2 **0,162 dB** (run4 + run6 đồng hạng) — **8/8 ĐẠT**. Run1 thấp bất thường 0,125 với residual cao nhất 0,068 + frame ít nhất 3.544 (rAF thấp nhất đợt volkey) — ghi nhận, không vượt ngưỡng. Lag-fit 37–41 ms (run1 41 ms đi cùng residual cao).
- `probe275-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk275.mp4`) — analyze trừ start_time đúng quy tắc; số render windows khớp 274 ([0] −28,67/−28,66 … [7] −33,12/−33,12).
- 0 file `*-watch.log` (0 flag).

### §3.2 Kfvol / W1' — 4/4 ĐẠT, chuỗi ≤0,0315 dB 7 → 8

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) |
|---|---|---|---|
| 1 | +0,0203 / −0,0245 | −0,0150 / −0,0089 | 0,0256 |
| 2 | +0,0201 / −0,0247 | −0,0138 / −0,0124 | 0,0242 |
| 3 | +0,0185 / **−0,0265** | −0,1224 / −0,1117 | 0,0484 |
| 4 | +0,0180 / −0,0249 | −0,1121 / −0,1005 | 0,0437 |

- **W1' max 0,0265 dB (run3 R) — 4/4 ĐẠT** (ngưỡng 0,049). **Chuỗi ≤0,0315 dB 7 → 8.**
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 12.** Max 0,1224 dB (run3). Run1–2 head sạch (−0,009…−0,015), run3–4 head −0,10…−0,12 — cùng họ ramp/late-start.
- Ramp R1 (chẩn đoán): run1 +0,2237/+0,0279; run2 +0,0198/−0,1866; run3 −0,0495/−0,2451; run4 −0,0590/−0,2492.
- `probe275-kfvol.json` thật: start_time 0,0 — sửa thiếu sót 274 (P4 (p)(6)-274: thiếu probe nên st=0 mặc định; đợt này st=0 có chứng cứ ffprobe, số W1' so sánh được trực tiếp).

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 1/44 case ≥0,90×, TRIGGER (f)-266 KÍCH HOẠT LẠI (pan a–d + q1–q7, 09:51:46–10:02:00Z, UI 5/5)

| pass | case ≥0,90× | warmup | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|---|
| a | 0/4 | 356 | 1,28 | 52,6 | +0,103 |
| b | 0/4 | 214 | 1,96 | 37,8 | +0,099 |
| c | 0/4 | 277 | 1,31 | 34,1 | +0,040 |
| d | 0/4 | 204 | 0,77 | 35,2 | −0,004 |
| q1 | 0/4 | 219 | 0,31 | 50,3 | +0,009 |
| q2 | 0/4 | 254 | 0,29 | 38,7 | +0,072 |
| q3 | 0/4 | 196 | 8,36 | 35,9 | +0,061 |
| q4 | 0/4 | 217 | 9,52 | 39,1 | +0,115 |
| q5 | 0/4 | 309 | 9,32 | 47,8 | +0,068 |
| q6 | 0/4 | 299 | 7,01 | 41,6 | +0,065 |
| q7 | **1/4** | 207 | 3,61 | 42,5 | −0,015 |

- **Tổng 1/44 case ≥0,90×** (case duy nhất q7 vid 0,94×, rAF 56,7 fps) — tệ nhất kể từ 271 (0/44) trong chuỗi gần đây, dù khe sau W1 yên về load1 (0,80). **Trigger (f)-266 KÍCH HOẠT (1/44 ≤ 5/44)** — lần 2, sau 273 (4/44), gãy 1 đợt ở 274 (10/44). Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0.
- **Phối hợp lịch ít phiên Chromium song song (theo (q)-274) — ĐÃ THỬ, KHÔNG ĐỦ:** P2 đo ngay khi W1 xong (09:51:34Z, load1 0,80) — khe yên nhất có thể trong cấu trúc đợt; nhưng các lane khác (P1/P3/P4/T8/T56…) vẫn chạy Chromium song song suốt 09:51–10:02Z (load1 q3–q6: 8,36/9,52/9,32/7,01). Ngay pass a (load1 1,28, warmup 356) rAF chỉ 52,6 fps — không tái hiện 60,0 fps của pass a-274. Kết luận: trong cấu trúc 13 lane song song, không tồn tại khe thật sự ít phiên Chromium cho P2 trừ khi parent điều phối dừng lane khác — ngoài thẩm quyền P2; ghi nhận cho parent quyết ở §14.2-275.
- **Warmup: 3/11 pass ≥300** (a 356, q5 309, q6 299≈300) — warmup cao nhất (a 356) vẫn 0/4. Warmup không phải đòn bẩy, tái xác nhận.
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,056**, min −0,042 / max +0,129 (274: +0,029; 273: +0,035). Diff phình chủ yếu ở pass a/b/q4 (+0,099…+0,115) — ct/wall tụt nhanh hơn fps/60 khi rAF thấp kéo dài; giả thuyết rAF vẫn đứng về hướng (ct/wall ≈ fps/60 − 0,06) nhưng hệ số lệch không còn hằng số +0,03. Chi tiết ct/wall: a 0,81/0,74/0,76/0,77×; b 0,49/0,55/0,53/0,56×; c 0,57/0,52/0,53/0,49×; d 0,61/0,61/0,65/0,50×; q1 0,68/0,87/0,89/0,88×; q2 0,66/0,60/0,52/0,51×; q3 0,54/0,53/0,54/0,54×; q4 0,52/0,55/0,58/0,50×; q5 0,76/0,69/0,84/0,62×; q6 0,88/0,56/0,56/0,51×; q7 0,72/0,58/0,65/0,94×. Chi tiết rAF từng case trong `clock275-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên (272–275 tái xác nhận). App không nặng (§4.1/§4.2). Vấn đề là tranh chấp phiên Chromium song song của 13 lane — cần parent điều phối lịch nếu muốn chuẩn (ii) có cơ hội đạt; P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — baseline 60,1 fps KHỚP 273/274 (10:21:37–10:21:59Z, load1 1,32, boot #262)

- `raf275-probe.mjs` cổng 5195, trang trắng: idle 601 frame/10,00 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 601/10,00 = **60,1 fps** (video loop phát thật, ct 2,399, paused=false). Khớp tuyệt đối baseline.

### §4.2 Profile app — 60,0/59,9 fps, 0 longtask (10:21:59–10:22:36Z, load1 1,02, bundle C8GarxbG)

- `profile275.mjs` (rAF trong page + longtask observer, 2 phase × 12 s): idle 720 frame = **60,0 fps**; loaded 726 frame/12,12 s = **59,9 fps** (phát vid qua engine thật); **0 longtask >50 ms** cả hai; gap p99 16,8 ms. Không chạy CDP tracing đợt này (GO muộn do reboot #81 + W1 tới 09:51Z, ưu tiên nộp trước FREEZE; phân rã per-frame 274: busy 1,26 ms/frame loaded — không có lý do tin nó đổi vì audioEngine/bundle audio không đổi). Ghi trung thực là thiếu sót so với 274.

## §5. Postfix — SẠCH ×4 + ducking + 1-clip + preview đa-lá (10:20:03–10:21:32Z, boot #262)

- **AB flat240/nested240 4/4 byte-identical:** wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` (khớp 269–274); start_time 0,978 cả hai; PSNR inf; W1/W2/W3 dL=dR=0,0000; frames t=2 đỏ 253 / t=4 xanh 254 / t=0,5 đen / t=6,2 xanh 254 / t=7,5 đen. Chuỗi sạch đề xuất **10 → 11**. Driver `render275pf-mix.mjs` chạy 4 lần (10:20:03/10:20:17/10:20:30/10:20:44Z), copy results → runN ngay sau mỗi lần + gate CLEAR.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–274); M0 0,0000.
- **1-clip:** [0,00–0,25) L −21,4948 / R −21,4716; đuôi **[5,50, 5,75) L −31,6955 / R −31,7589** (khớp tuyệt đối); [5,75–6,00) null.
- **Preview đa-lá (bundle C8GarxbG):** max |Δ| aligned **0,0143 dB** (274: 0,0139); warmup-throwaway 326 frame; raw max 2,9169 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 09:51:34–09:51:46Z (gate CLEAR, boot #262): RMS khớp 263–274 tới 4 chữ số — pm1 L −27,1118; pm0.5 L −27,8237 / R −35,4800; p0 L −27,1095 / R −27,1260; p0.5 L −35,4752 / R −27,7771; p1 R −27,1176; vid-p−0,5 L −33,8378 / R −41,5572. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 10:23:06Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng ~10:24Z)

- **DECODE-275 (P3):** GO 09:38:36Z sau 2 đoạn driver do reboot #81; sampler ON 08:59:53Z bao cả 5 pass đoạn 2; **(A) KHÔNG ĐẠT, chuỗi 2→0** (P3 — P2 dropout thực [0,0,0,0] ở pan a–d, khác pass/media, không mâu thuẫn); repo-1 đổi trong cửa DECODE 0 file (P3). Số DECODE F do T10/parent tổng hợp. **P2: 0 file trong mọi cửa DECODE.**
- **W1-275 (T4):** 3 attempt sau GO 09:38:53–09:51:09Z, 0 spike, yên #139 0 lượt hợp lệ (tickCost 70,0/70,0/73,0 ms). T4 nêu 1 ứng viên kỷ luật của P3 (`drule275-out.txt` mtime 09:47:58Z trong marker att3) — parent phán, P2 không phán thay. **P2: 0 file trong mọi cửa W1** (đo đầu tiên 09:51:34Z, sau marker dọn 09:51:09Z).
- **Reboot #81:** #261→#262, 09:07:30Z, giữa DECODE; /tmp WIPE (waiter P2 chết, log mất — mốc bundle/DECODE khôi phục từ stat/driver log P3, ghi rõ nguồn từng mốc ở §0). Parent phán THẬT/KHÔNG.
- **Đã nộp .done lúc P2 đóng:** T01, T1, T2, T5, T7, P3 (10:03Z), T4 (10:01Z), P1 (10:09Z — arm P, bundle flip C8GarxbG), T8 (10:15Z), T56 (10:18Z), P4 (10:21Z). Chưa thấy .done: T9 (LIMITS có 09:53Z), T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 274 thật (§0) — `verify275-out.txt` 36.287 B / 456 dòng.
- **Thiếu sót trung thực:** (1) Đồng hồ 1/44, trigger (f)-266 kích hoạt lại — khe yên sau W1 không đủ vì 13 lane Chromium song song; cần parent điều phối lịch nếu muốn khác. (2) Vid head nổ 2/4, chuỗi 4/4 về 0. (3) Không chạy CDP profile per-frame đợt này (chỉ profile rAF/longtask) do GO muộn sau reboot #81. (4) Waiter chết theo reboot, log /tmp mất — mốc khôi phục từ nguồn khác đã ghi rõ. (5) Cột load1 cuối run volkey vẫn không tái hiện được (script không log) — bỏ cột, không bịa số.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không mock; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii); không sửa code sản phẩm (chỉ kit: bổ sung marker p3 vào gate/scripts).

## §9. Đề xuất cho đợt 276 (parent quyết FINAL ở §14.2-275)

1. **Tone: chuỗi 28 → 29** (ĐẠT 0/56, max 0,045834 dB trên bundle mới C8GarxbG, biên 0,009166 dB).
2. **VID: 0,067828 dB (0/28 ĐẠT, biên 0,052 dB). Vid head 2/4 SẠCH, max |head| 0,175888 — chuỗi 4/4 1 → 0.**
3. **Volkey v2: 8/8 ĐẠT (max 0,162 dB). W1': 4/4 ĐẠT, chuỗi ≤0,0315 dB 7 → 8. W1-head spike không tái phát đợt 12 (max 0,1224 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 1/44 + trigger (f)-266 KÍCH HOẠT lại; diff +0,056; probe baseline 60,1 fps giữ nguyên; app 60,0/59,9 fps 0 longtask. Đề xuất: parent điều phối khe đo ít phiên Chromium thật sự (dừng lane nặng) hoặc chấp nhận chuẩn (ii) không đạt trong cấu trúc 13 lane — P2 giữ mục chuẩn §4 + probe.**
5. **Postfix: SẠCH ×4, chuỗi 10 → 11.** Ducking/1-clip khớp tuyệt đối; preview đa-lá aligned 0,0143 dB.
6. **(A) KHÔNG ĐẠT chuỗi 2→0 (P3); sampler ON bao 5 pass; DECODE/W1 số do T10/parent.**
7. **P2: 0 F mới; 0 file trong mọi cửa DECODE/W1; tsc exit 0; reboot #81 giữa DECODE.**

---

**Phụ lục — file dữ kiện P2 đợt 275 (kit, xem `paths-loop/phase9-round275-p2.txt`):** `round275-p2/{pan275{a,b,c,d,q1..q7}-results.json, pan275*-run.log, analyze275-results.txt, max275-results.txt, warmup275-results.txt, clock275-results.txt, volkey275-preview-run{1..8}.json, volkey275-analyze-run{1..8}.txt, volkey275-run{1..8}.out, kfvol275-xcheck-results-run{1..4}.json, kfvol275-analyze-run{1..4}.txt, kfvol275-run{1..4}.out, render275-results.json, render275-vk-results.json, render275-kfvol-xcheck-results.json, probe275-{rvk,kfvol}.json, raf275-probe-results.json, profile275-results.json, verify275-out.txt, ref274/}` + `round275-p2-postfix/{measure275pf-ab-results-run{1..4}.json, render275pf-duck-results.json, render275pf-1clip-results.json, preview275pf-results.json}`.
