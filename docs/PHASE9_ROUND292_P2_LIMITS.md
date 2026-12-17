# PHASE9_ROUND292_P2_LIMITS — P2-292 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, khe sau DECODE GO, W1 không thấy marker)

Đợt 292 mở 11:35:51Z 13/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy render gate-check `|| exit 1` MỌI đường marker DECODE/W1 (/tmp + hidden_files + repo-1 + repo-1/round292-t4 + hidden_files/round292-t4 + round292-p3) trong CÙNG lệnh, trước redirect. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 291 (aggregate §8 + §14.2 (i),(q)):** tone ĐẠT max 0,047291 dB bundle Dv4FYc5Y, chuỗi 45, biên 0,007709; VID 0/28 max 0,072160; vid head 3/4, chuỗi 4/4 1→0, mean ct 0,590/0,379/0,437/0,423; volkey 8/8 max 0,163; kfvol 4/4 hai thước max P2 0,0293/P4 0,0298, chuỗi ≤0,0315 dB 7→8; đồng hồ 2/44, trigger (f)-266 kích hoạt lại, chuỗi chuẩn (ii) 1→0; postfix 7/8 (run4 nested start_time=0), chuỗi sạch GIỮ 0; W1 0 cửa, DECODE GIỮ 303; (q) parent-291 = 115. Việc P2-292 theo (q): tone bundle Dv4FYc5Y + đồng hồ 2/44 trigger kích hoạt + vid head 3/4 + kfvol + postfix 7/8 + gate mọi đường marker.
- **Boot: ĐỔI trước đợt mở — 11:33:42Z / `33648f3b-0c5e-43fe-9449-fb08ae65fc72`** (kiểm trực tiếp 11:36Z và 13:12Z, không đổi suốt lúc P2 đo; số thứ tự T01/T2/parent phán). Boot cuối đợt 291 là 1e4a2f3f (10:02:34Z).
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (1.863.604 B, md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt, poll 30 s 11:38–11:42Z không đổi tên (11:39:41Z dist trống một poll do rebuild, poll sau lại Dv4FYc5Y cùng md5); pan JSON ghi `bundleName=index-Dv4FYc5Y.js` cả 11 pass; kiểm lại 13:12Z vẫn Dv4FYc5Y cùng md5. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-292 (P3 thẩm quyền):** marker lên giữa 11:42:11–11:42:41Z (/tmp + hidden_files + repo-1, poll 30 s); **GO: marker dọn giữa 12:24:58–12:26:52Z**. P2 KHÔNG đo/ghi kit/repo trong cửa DECODE (setup/verify 11:37–11:38:32Z trước marker; trong cửa chỉ poll stdout, không ghi file). Đo bắt đầu 12:27:16Z sau GO.
- **W1-292: P2 không thấy marker W1 lần nào** (poll 11:38–12:26Z + gate trước mọi run + watcher flag mọi run nặng; **0 watch-log nào sinh**, /tmp/round292-p2 trống suốt). T4 (thẩm quyền W1) chưa nộp .done lúc P2 đóng ~13:14Z — cửa W1 thật hay không do T4/T10/parent phán. **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE đợt này.**
- **Kit:** `hidden_files/round292-p2/` + `round292-p2-postfix/`, copy từ kit 291, dữ kiện 291 → `ref291/` (84 file) + `ref291pf/` (24 file), loại ref290/ref290pf + trace zip, rename digit-safe 291→292 (36 file, sed 33 file code 368 chỗ); `head292-analysis.py` sửa tay nhãn 291 (3/4) + ref291; gate292/watch-flag/wait + GATE_MARKERS mọi script đo đã mang đường round292-t4/round292-p3; watch-flag292 vá thêm /tmp W1/DECODE (thiếu ở kit 291).
- **Verification kit: KHỚP 6/6** trên dữ kiện 291 thật (11:38:15–11:38:32Z, gate CLEAR, trước DECODE; dữ kiện 291 stage dưới tên 292 rồi dọn, khóa r291→r292): (1) analyze tone 0,047 / vid 0,072, dropout thực [0,0,0,0] (thô [0,1,1,0]); (2) max tone 0,047291 / vid 0,072160 khớp từng số; (3) clock 2/44, diff +0,050; (4) volkey run2 v2 max 0,150; (5) kfvol run2 W1' v2 +0,0182/−0,0275; (6) head mean ct 291 = 0,590/0,379/0,437/0,423. Bằng chứng: `round292-p2/verify292-out.txt`. `volkey292-gains.json` md5 `ccfe9470…` khớp 291.

## §1. Verdict — ĐO MỚI 292 (parent quyết FINAL ở §14.2-292)

- **Tone: ĐẠT — max 0,047310 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip). Chuỗi đề xuất **45 → 46**. Biên 0,007690 dB (291: 0,007709 — hẹp lại rất nhẹ). Tone gồm cửa sổ đầu = 0,047310 dB.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,096510 dB** (pass d, −0,5 L, delta −0,096510) — cao hơn 291 (0,072160), biên 0,023490 dB. VID gồm đầu = 0,340614 dB (pass c cửa sổ đầu).
- **Vid head: 1/4 SẠCH — chuỗi 4/4 GIỮ 0.** Head a −0,108 / b **−0,041** / c **−0,341** / d −0,117 dB (ngưỡng sạch 0,05). Mean ct đầu 0,333/0,344/0,234/0,318 s — pass sạch duy nhất b có mean ct cao nhất (0,344), pass bẩn nhất c có mean ct thấp nhất (0,234); khớp cơ chế lag-ct theo thứ tự, nhưng vùng ct 0,23–0,34 thấp hơn hẳn 291 (0,379–0,590) nên chỉ 1/4 sạch. Warmup 230/225/201/240 (291: 359/240/234/221), load1 đầu pass 0,96/1,22/0,68/9,20. Dropout thực [0,0,0,0] (thô [1,1,1,2]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** (run4 + run7). Lag-fit 37–40 ms, residual 0,018–0,061 dB.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0291 dB** (run1 R). Cả 4 ≤0,0315 theo thước P2 — chuỗi ≤0,0315 **8 → 9 theo thước P2** (P4 recon phán thước P4). `probe292-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 29.** Max 0,2257 dB (run1 v2), xa ngưỡng 0,4 dB nhưng cao hơn 291 (0,1632).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (291: 2/44) — cả 11 pass 0/4; rAF trung bình pass 31,7–38,8 fps, warmup 181–240. **Trigger (f)-266 KÍCH HOẠT TIẾP** (0/44 ≤ 5/44) đợt thứ hai liên tiếp. Diff trung bình +0,048 (min −0,006 / max +0,115). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 50,8 fps idle / 51,2 fps loaded** (512/513 frame, gap max 66,7/50,1 ms, load1 1,25 lúc 13:10Z) — tụt cả hai, khác 291 (~60,1 lúc máy yên). **Profile app: 55,3 idle / 53,1 loaded fps, longtask 2/3** (bundle Dv4FYc5Y, load1 0,82) — máy không yên hẳn lúc probe/profile đợt này.
- **Postfix: 6/8 SẠCH — BẤT THƯỜNG TIẾP TỤC, đổi phía flat.** Run7 + run8 **flat240 start_time=0** (nested240 0,978), flat wav/mp4 md5 `5fc2ecd2`/`af1e35a4` ≠ nested `9247185e`/`6318429b` (đúng md5 bất thường của 290/291); 6 run còn lại byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía, PSNR inf). Chuỗi sạch **GIỮ 0**. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 291); preview đa-lá max |Δ| aligned 0,0131 dB, warmup 334 frame.
- **tsc: exit 0** (13:11Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE.**

## §2. Tone / VID / vid head (render 12:27:16Z; pan a–d 12:27:57–12:32:11Z; q1–q7 12:32:23–12:40:14Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,047310 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,046546 (mp3 −0,5 L) | 0,96 | 230 |
| b | **0,047310** (wav −0,5 R) | 1,22 | 225 |
| c | 0,046768 (wav −0,5 L) | 0,68 | 201 |
| d | 0,045922 (mp3 +0,5 L) | 9,20 | 240 |
Biên tới ngưỡng 0,007690 dB. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,096510 dB, 0/28 ĐẠT
a 0,043274 (+0,0 R; gồm đầu 0,107983) / b 0,058051 (−0,5 L) / c 0,052355 (+0,0 R; gồm đầu 0,340614) / d **0,096510** (−0,5 L; gồm đầu 0,117371) (max ngoài đầu từng pass). Biên 0,023490 dB.

### §2.3 Vid head — 1/4 SẠCH, chuỗi GIỮ 0; c bẩn nhất mean ct thấp nhất
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | −0,108 | 0,333 | 230 |
| b | **−0,041** | 0,344 | 225 |
| c | **−0,341** | 0,234 | 201 |
| d | −0,117 | 0,318 | 240 |
Thứ tự mean ct khớp thứ tự sạch/bẩn (b cao nhất và sạch duy nhất; c thấp nhất và bẩn nhất) — cơ chế lag-ct vẫn đúng chiều, nhưng ở vùng ct 0,23–0,34 chỉ 1/4 sạch, tệ hơn 291 (3/4, mean ct 0,379–0,590). Dropout thực **[0,0,0,0]** (thô [1,1,1,2]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 thước P2 (volkey 12:40:36–12:57:04Z; kfvol 12:58:22–13:00:30Z)
Volkey v2 max từng run: 0,155 / 0,159 / 0,155 / **0,162** / 0,155 / 0,154 / **0,162** / 0,153 dB — **8/8 ĐẠT**. Lag-fit 37–40 ms; residual 0,018–0,061 dB (run1 residual 0,061 cao nhất). `probe292-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0205/**−0,0291**; run2 +0,0177/−0,0254; run3 +0,0178/−0,0287; run4 +0,0178/−0,0256 — **4/4 ĐẠT, max 0,0291 ≤0,0315, chuỗi P2 8→9**. W1-head v2 max 0,2257 (run1) — **không spike đợt 29**. Ramp R1: +0,0214/−0,1927; +0,0807/−0,1114; +0,1578/−0,0442; +0,0735/−0,1287.

## §4. Đồng hồ — 0/44, trigger (f)-266 kích hoạt tiếp (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 230 | 38,8 | +0,088 |
| b | 0/4 | 225 | 37,4 | +0,081 |
| c | 0/4 | 201 | 31,7 | +0,013 |
| d | 0/4 | 240 | 33,2 | +0,037 |
| q1 | 0/4 | 194 | 34,4 | +0,032 |
| q2 | 0/4 | 223 | 35,5 | +0,030 |
| q3 | 0/4 | 212 | 32,0 | +0,057 |
| q4 | 0/4 | 196 | 37,2 | +0,067 |
| q5 | 0/4 | 212 | 33,9 | +0,052 |
| q6 | 0/4 | 181 | 38,1 | +0,031 |
| q7 | 0/4 | 187 | 32,4 | +0,039 |
Tổng **0/44**; diff toàn đợt **+0,048** (min −0,006 / max +0,115). Tệ hơn 291 (2/44, rAF 31,4–53,6): đợt này rAF 31,7–38,8 fps cả 11 pass, ct/wall 0,45–0,72 — khớp cơ chế nhịp rAF theo tải máy từng phiên; probe/profile cuối đợt (13:10–13:11Z, load1 0,82–1,25) cũng chỉ 50,8–55,3 fps, không về ~60 như 291. Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (13:10Z, load1 1,25): idle **50,8** / loaded **51,2 fps**, gap max 66,7/50,1 ms. Profile app (13:10Z, load1 0,82, Dv4FYc5Y): **55,3 idle / 53,1 loaded, longtask 2/3**.

## §5. Postfix — 6/8 SẠCH, run7+run8 flat start_time=0 (mix1–8 13:02:19–13:08:34Z; duck/1clip/preview 13:08:34–13:09:55Z)
6/8 run flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, PSNR inf). **Run7 + run8: flat240 start_time=0, nested240 0,978; flat wav `5fc2ecd2`/mp4 `af1e35a4` ≠ nested; flat240s/nested240s vẫn identical** — bất thường tiếp tục, đổi phía (289: 1/8 flat; 290: 2/8 nested; 291: 1/8 nested; 292: 2/8 flat, cùng md5 bất thường). **Chuỗi sạch GIỮ 0.** render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0131 dB**; warmup-throwaway 334 frame; raw 2,9158 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 12:27:16Z: RMS khớp 263–291 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker 11:42:11–11:42:41Z → GO 12:24:58–12:26:52Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE; marker W1 không thấy lần nào (poll + gate + watcher, 0 watch-log), P2 0 ứng viên** — T4 chưa nộp .done lúc ~13:14Z, cửa W1 thật do T4/T10/parent phán. Boot đổi trước đợt mở 11:33:42Z, không đổi trong lúc P2 đo. Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T5, T7, T8, T9 (10 lane; chưa thấy T4, T56). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 291 (§0). Thiếu sót trung thực: (1) **Đồng hồ 0/44, trigger kích hoạt tiếp; vid head 1/4** — cả hai đo trong lúc rAF thấp (31,7–38,8 fps pan; probe/profile cuối đợt cũng chỉ 50,8–55,3 fps); số pan là số thật của đợt, không đo lại chọn lọc. (2) **Postfix bất thường 2/8** (flat start_time=0) — chuỗi sạch GIỮ 0. (3) VID max 0,096510 cao hơn 291 (0,072160) dù vẫn ĐẠT, biên còn 0,023490. (4) Đo bắt đầu ngay sau DECODE GO khi W1 chưa mở/không thấy marker để kịp FREEZE — gate/watcher đầy đủ, 0 ứng viên; nếu T4 mở cửa W1 sau ~13:14Z thì P2 đã đóng trước cửa đó.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head.

## §9. Đề xuất cho đợt 293 (parent quyết FINAL ở §14.2-292)
1. Tone chuỗi **45 → 46** (max 0,047310 bundle Dv4FYc5Y không flip, biên 0,007690).
2. VID 0,096510 (0/28). Vid head 1/4 (b −0,041 sạch; c −0,341), chuỗi **GIỮ 0**; lag-ct đúng chiều (mean ct c 0,234 thấp nhất).
3. Volkey 8/8 max 0,162. Kfvol thước P2 4/4 max 0,0291, chuỗi ≤0,0315 **8 → 9 theo P2**. W1-head không spike đợt 29.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,048; probe 50,8/51,2 + app 55,3/53,1 fps.
5. Postfix **6/8, chuỗi GIỮ 0** (run7+run8 flat start_time=0).
6. **W1: P2 0 ứng viên, không thấy marker — gate mọi marker giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 292:** `round292-p2/{pan292{a,b,c,d,q1..q7}-results.json + -run.log, analyze292-results.txt, max292-results.txt, clock292-results.txt, head292-analysis.{py,txt}, warmup292-results.txt, volkey292-preview-run{1..8}.json, volkey292-analyze-run{1..8}.txt, volkey292-run{1..8}.out, kfvol292-xcheck-results-run{1..4}.json, kfvol292-analyze-run{1..4}.txt, kfvol292-run{1..4}.out, render292{-vk,-kfvol-xcheck}-results.json + -run.log, probe292-{rvk,kfvol}.json, raf292-probe-results.json + -run.log, profile292-results.json + -run.log, tsc292.out, verify292-out.txt, ref291/}` + `round292-p2-postfix/{measure292pf-ab-results-run{1..8}.json, measure292pf-ab-results.json, render292pf-mix-run{1..8}.log, render292pf-duck-results.json + -run.log, render292pf-1clip-results.json + -run.log, preview292pf-results.json + -run.log}`.
