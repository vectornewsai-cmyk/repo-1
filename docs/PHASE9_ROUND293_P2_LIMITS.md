# PHASE9_ROUND293_P2_LIMITS — P2-293 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, đo sau DECODE GO, W1 không thấy marker)

Đợt 293 mở 14:35:51Z 13/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy render gate-check `|| exit 1` MỌI đường marker DECODE/W1 (/tmp + hidden_files + repo-1 + repo-1/round293-t4 + hidden_files/round293-t4 + round293-p3) trong CÙNG lệnh, trước redirect. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 292 (aggregate §8 + §14.2 (i),(q)):** tone ĐẠT max 0,047310 dB bundle Dv4FYc5Y, chuỗi 46, biên 0,007690; VID 0/28 max 0,096510; vid head 1/4, chuỗi 4/4 GIỮ 0, mean ct 0,333/0,344/0,234/0,318; volkey 8/8 max 0,162; kfvol 4/4 hai thước max P2 0,0291/P4 0,0311, chuỗi ≤0,0315 dB 8→9; đồng hồ 0/44, trigger (f)-266 kích hoạt tiếp, chuỗi chuẩn (ii) GIỮ 0; postfix 6/8 (run7+run8 flat start_time=0), chuỗi sạch GIỮ 0; W1 0 cửa, DECODE GIỮ 303; (q) parent-292 = 117. Việc P2-293 theo (q): tone bundle Dv4FYc5Y (kiểm flip) + đồng hồ 0/44 trigger kích hoạt + vid head 1/4 + kfvol + postfix 6/8 + gate mọi đường marker.
- **Boot: ĐỔI ngay trước đợt mở — 14:35:08Z / `002c376c-8ae0-4905-9939-3da91723111d`** (kiểm trực tiếp 14:36Z và 15:47Z, không đổi suốt lúc P2 đo; số thứ tự T01/T2/parent phán). Boot cuối đợt 292 là 33648f3b (11:33:42Z).
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt: poll wait 14:38–15:36Z không đổi tên/md5 (P1 .done xuất hiện 15:36:42Z, bundle vẫn Dv4FYc5Y cùng md5); pan JSON ghi `bundleName=index-Dv4FYc5Y.js` cả 11 pass; kiểm lại 15:47Z vẫn Dv4FYc5Y cùng md5. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-293 (P3 thẩm quyền):** marker lên giữa 14:41:05–14:41:50Z (/tmp + hidden_files + repo-1, poll 45 s), dọn 14:44:05–14:44:50Z (hết S1/G1), lên lại 14:44:50–14:45:36Z (D1); **GO: marker dọn giữa 15:12:38–15:13:23Z**. P2 KHÔNG đo/ghi kit/repo trong cửa DECODE (setup/verify 14:37–14:38:01Z trước marker; trong cửa chỉ poll stdout, không ghi file). Đo bắt đầu 15:13:38Z sau GO.
- **W1-293: P2 không thấy marker W1 lần nào** (poll 14:38–15:36Z + gate trước mọi run + watcher flag mọi run nặng; **0 watch-log nào sinh**, /tmp/round293-p2 trống suốt). T4 (thẩm quyền W1) chưa nộp .done lúc P2 đóng ~15:48Z — cửa W1 thật hay không do T4/T10/parent phán. **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE đợt này.**
- **Kit:** `hidden_files/round293-p2/` + `round293-p2-postfix/`, copy từ kit 292, dữ kiện 292 → `ref292/` (77 file) + `ref292pf/` (24 file), loại ref291/ref291pf + trace zip, rename digit-safe 292→293 (36+7 file, sed 27+6 file code 324+44 chỗ); `head293-analysis.py` sửa tay nhãn 292 (1/4) + ref292; gate293/watch-flag/wait + GATE_MARKERS mọi script đo đã mang đường round293-t4/round293-p3.
- **Verification kit: KHỚP 6/6** trên dữ kiện 292 thật (14:37:23–14:37:57Z, gate CLEAR, trước DECODE; dữ kiện 292 stage dưới tên 293 rồi dọn, khóa render r292→r293): (1) analyze tone 0,047 / vid 0,097, dropout thực [0,0,0,0] (thô [1,1,1,2]); (2) max tone 0,047310 / vid 0,096510 khớp từng số; (3) clock 0/44, diff +0,048; (4) volkey run2 v2 max 0,159; (5) kfvol run2 W1' v2 +0,0177/−0,0254; (6) head mean ct 292 = 0,333/0,344/0,234/0,318. Bằng chứng: `round293-p2/verify293-out.txt`. `volkey293-gains.json` md5 `ccfe9470…` khớp 292.

## §1. Verdict — ĐO MỚI 293 (parent quyết FINAL ở §14.2-293)

- **Tone: ĐẠT — max 0,051440 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip). Chuỗi đề xuất **46 → 47**. Biên 0,003560 dB (292: 0,007690 — hẹp lại rõ, max cao nhất trong các đợt gần đây; pass c load1 7,37). Tone gồm cửa sổ đầu = 0,051440 dB.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,068724 dB** (pass c, −0,5 R, delta −0,068724) — thấp hơn 292 (0,096510), biên 0,051276 dB. VID gồm đầu = 0,205095 dB (pass a cửa sổ đầu).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GIỮ 0.** Head a **−0,205** / b **+0,019** / c **−0,008** / d **−0,086** dB (ngưỡng sạch 0,05). Mean ct đầu 0,285/0,491/0,384/0,331 s — hai pass sạch b/c có mean ct cao nhất, pass bẩn nhất a có mean ct thấp nhất; khớp cơ chế lag-ct theo thứ tự. Tốt hơn 292 (1/4) nhưng chưa 4/4. Warmup 355/244/205/202 (292: 230/225/201/240), load1 đầu pass 0,97/5,02/7,37/9,27. Dropout thực [0,0,0,0] (thô [0,2,1,1]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,160 dB** (run7). Lag-fit 37–39 ms, residual 0,017–0,049 dB.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0314 dB** (run3 R). Cả 4 ≤0,0315 theo thước P2 — chuỗi ≤0,0315 **9 → 10 theo thước P2** (P4 recon phán thước P4; biên run3 chỉ 0,0001 dưới 0,0315). `probe293-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 30.** Max 0,1146 dB (run1 v2), xa ngưỡng 0,4 dB, thấp hơn 292 (0,2257).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 2/44 case ≥0,90×** (292: 0/44) — cả 2 case ở pass a (2/4, rAF 50,7 fps), 10 pass còn lại 0/4; rAF trung bình pass 32,4–50,7 fps, warmup 183–355. **Trigger (f)-266 KÍCH HOẠT TIẾP** (2/44 ≤ 5/44) đợt thứ ba liên tiếp. Diff trung bình +0,041 (min −0,056 / max +0,141). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 60,1 fps idle / 59,9 fps loaded** (602/599 frame, gap max 16,8/50,0 ms, load1 2,0 lúc 15:46Z) — về ~60 như 291, khác 292 (50,8/51,2). **Profile app: 60,0 idle / 60,0 loaded fps, longtask 0/0** (bundle Dv4FYc5Y, load1 2,26).
- **Postfix: 8/8 SẠCH — bất thường KHÔNG tái phát đợt này.** Cả 8 run flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía, PSNR inf). Chuỗi sạch đề xuất **0 → 1**. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 292); preview đa-lá max |Δ| aligned 0,0149 dB, warmup 327 frame.
- **tsc: exit 0** (15:47Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE.**

## §2. Tone / VID / vid head (render 15:13:38Z; pan a–d 15:13:50–15:17:32Z; q1–q7 15:17:37–15:24:35Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,051440 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,045859 (mp3 −0,5 L) | 0,97 | 355 |
| b | 0,048043 (mp3 −0,5 R) | 5,02 | 244 |
| c | **0,051440** (wav −0,5 R) | 7,37 | 205 |
| d | 0,045564 (mp3 −0,5 L) | 9,27 | 202 |
Biên tới ngưỡng 0,003560 dB — hẹp nhất gần đây, ghi rõ để parent theo dõi; số là số thật của đợt, không đo lại chọn lọc. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,068724 dB, 0/28 ĐẠT
a 0,040902 (+1,0 R; gồm đầu 0,205095) / b 0,007599 (+0,5 L; gồm đầu 0,019434) / c **0,068724** (−0,5 R; gồm đầu 0,068724) / d 0,059356 (+0,0 R; gồm đầu 0,086165) (max ngoài đầu từng pass). Biên 0,051276 dB.

### §2.3 Vid head — 2/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,205** | 0,285 | 355 |
| b | **+0,019** | 0,491 | 244 |
| c | **−0,008** | 0,384 | 205 |
| d | −0,086 | 0,331 | 202 |
Thứ tự mean ct khớp thứ tự sạch/bẩn (b/c cao nhất và sạch; a thấp nhất và bẩn nhất) — cơ chế lag-ct vẫn đúng chiều. 2/4 tốt hơn 292 (1/4, mean ct 0,234–0,344) nhờ b/c mean ct 0,384–0,491. Dropout thực **[0,0,0,0]** (thô [0,2,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 thước P2 (volkey 15:25:07–15:40:36Z; kfvol 15:40:41–15:42:59Z)
Volkey v2 max từng run: 0,130 / 0,139 / 0,157 / 0,159 / 0,159 / 0,154 / **0,160** / 0,159 dB — **8/8 ĐẠT**. Lag-fit 37–39 ms; residual 0,017–0,049 dB (run1 residual 0,049 cao nhất). `probe293-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0167/−0,0287; run2 +0,0236/−0,0274; run3 +0,0183/**−0,0314**; run4 +0,0149/−0,0205 — **4/4 ĐẠT, max 0,0314 ≤0,0315, chuỗi P2 9→10** (biên 0,0001 — sát ngưỡng chuỗi, ghi rõ). W1-head v2 max 0,1146 (run1) — **không spike đợt 30**. Ramp R1: −0,0369/−0,2403; +0,0998/−0,1000; +0,1750/−0,0226; −0,0140/−0,2153.

## §4. Đồng hồ — 2/44, trigger (f)-266 kích hoạt tiếp (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | **2/4** | 355 | 50,7 | −0,006 |
| b | 0/4 | 244 | 39,1 | +0,003 |
| c | 0/4 | 205 | 40,4 | +0,038 |
| d | 0/4 | 202 | 35,1 | +0,071 |
| q1 | 0/4 | 269 | 43,2 | +0,093 |
| q2 | 0/4 | 215 | 37,2 | +0,107 |
| q3 | 0/4 | 188 | 34,5 | −0,022 |
| q4 | 0/4 | 183 | 32,6 | +0,024 |
| q5 | 0/4 | 257 | 32,4 | +0,033 |
| q6 | 0/4 | 224 | 33,9 | +0,035 |
| q7 | 0/4 | 235 | 39,3 | +0,076 |
Tổng **2/44**; diff toàn đợt **+0,041** (min −0,056 / max +0,141). Tốt hơn 292 (0/44) nhờ pass a máy yên hơn (rAF 50,7 fps, warmup 355), nhưng 10/11 pass vẫn 0/4 — khớp cơ chế nhịp rAF theo tải máy từng phiên; probe/profile cuối đợt (15:46–15:47Z) về 60,0–60,1 fps. Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (15:46Z, load1 2,0): idle **60,1** / loaded **59,9 fps**, gap max 16,8/50,0 ms. Profile app (15:46Z, load1 2,26, Dv4FYc5Y): **60,0 idle / 60,0 loaded, longtask 0/0**.

## §5. Postfix — 8/8 SẠCH (mix1–8 15:43:07–15:45:38Z; duck/1clip/preview 15:45:43–15:46:21Z)
8/8 run flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, PSNR inf) — bất thường start_time=0 của 289–292 (1–2/8 mỗi đợt) không tái phát đợt này. **Chuỗi sạch đề xuất 0 → 1.** render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0149 dB**; warmup-throwaway 327 frame; raw 2,9158 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 15:13:38Z: RMS khớp 263–292 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker 14:41:05–14:41:50Z → dọn 14:44:05–14:44:50Z → lên lại 14:44:50–14:45:36Z → GO 15:12:38–15:13:23Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE; marker W1 không thấy lần nào (poll + gate + watcher, 0 watch-log), P2 0 ứng viên** — T4 chưa nộp .done lúc ~15:48Z, cửa W1 thật do T4/T10/parent phán. Boot đổi ngay trước đợt mở 14:35:08Z, không đổi trong lúc P2 đo. Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T5, T7, T8, T9, T56 (11 lane; chưa thấy T4). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 292 (§0). Thiếu sót trung thực: (1) **Tone max 0,051440, biên chỉ 0,003560** — hẹp lại rõ so với 292 (0,007690) dù vẫn ĐẠT; pass c load1 7,37, không đo lại chọn lọc. (2) **Đồng hồ 2/44, trigger kích hoạt tiếp; vid head 2/4** — cả hai cải thiện so với 292 nhưng chưa đạt chuẩn/chuỗi. (3) **Kfvol max 0,0314 sát ngưỡng chuỗi 0,0315** (biên 0,0001 theo thước P2). (4) Đo bắt đầu ngay sau DECODE GO khi W1 chưa mở/không thấy marker để kịp FREEZE — gate/watcher đầy đủ, 0 ứng viên; nếu T4 mở cửa W1 sau ~15:48Z thì P2 đã đóng trước cửa đó.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head.

## §9. Đề xuất cho đợt 294 (parent quyết FINAL ở §14.2-293)
1. Tone chuỗi **46 → 47** (max 0,051440 bundle Dv4FYc5Y không flip, biên 0,003560 — theo dõi sát).
2. VID 0,068724 (0/28). Vid head 2/4 (b +0,019, c −0,008 sạch; a −0,205), chuỗi **GIỮ 0**; lag-ct đúng chiều.
3. Volkey 8/8 max 0,160. Kfvol thước P2 4/4 max 0,0314, chuỗi ≤0,0315 **9 → 10 theo P2**. W1-head không spike đợt 30.
4. Đồng hồ **2/44, trigger (f)-266 kích hoạt tiếp**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,041; probe 60,1/59,9 + app 60,0/60,0 fps.
5. Postfix **8/8 SẠCH, chuỗi đề xuất 0 → 1**.
6. **W1: P2 0 ứng viên, không thấy marker — gate mọi marker giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 293:** `round293-p2/{pan293{a,b,c,d,q1..q7}-results.json + -run.log, analyze293-results.txt, max293-results.txt, clock293-results.txt, head293-analysis.{py,txt}, warmup293-results.txt, volkey293-preview-run{1..8}.json, volkey293-analyze-run{1..8}.txt, volkey293-run{1..8}.out, kfvol293-xcheck-results-run{1..4}.json, kfvol293-analyze-run{1..4}.txt, kfvol293-run{1..4}.out, render293{-vk,-kfvol-xcheck}-results.json + -run.log, probe293-{rvk,kfvol}.json, raf293-probe-results.json + -run.log, profile293-results.json + -run.log, tsc293.out, verify293-out.txt, ref292/}` + `round293-p2-postfix/{measure293pf-ab-results-run{1..8}.json, measure293pf-ab-results.json, render293pf-mix-run{1..8}.log, render293pf-duck-results.json + -run.log, render293pf-1clip-results.json + -run.log, preview293pf-results.json + -run.log}`.
