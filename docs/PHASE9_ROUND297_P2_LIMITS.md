# PHASE9_ROUND297_P2_LIMITS — P2-297 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi 1→2, đồng hồ 1/44, vid head 0/4, postfix 8/8)

Đợt 297 mở 02:35:51Z 14/12/2026 (09:35:51 +07); FREEZE 04:35Z; hạn cứng 05:35Z. Đo 03:15:55–03:51:19Z 14/12 (trước FREEZE), sau DECODE GO.
Nộp: .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường: repo-1/hidden_files//tmp × {DECODE,W1}×{ACTIVE,MEASURING} + repo-1/hidden_files + hidden_files/round297-t4 + repo-1/round297-t4 + hidden_files/round297-p3) trong CÙNG lệnh, trước redirect; log stdout ra /tmp/round297-p2 rồi mới copy vào kit sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 296 (§14.2 (q)):** tone ĐẠT max 0,047456 dB 0/56 bundle Dv4FYc5Y, chuỗi 0 → 1; VID 0/28 max 0,054871; vid head 1/4, chuỗi GIỮ 0; volkey 8/8 max 0,163; kfvol thước P2 4/4 max 0,0292, chuỗi ≤0,0315 0 → 1; đồng hồ 0/44, trigger (f)-266 kích hoạt đợt sáu; postfix 8/8, chuỗi sạch 0 → 1. Việc P2-297 theo (q): tone bundle Dv4FYc5Y chuỗi 1 + đồng hồ 0/44 trigger kích hoạt đợt bảy + vid head 1/4 + kfvol thước P2 + postfix 8/8 chuỗi 1 + VID/volkey/probe như mẫu + gate mọi đường marker.
- **Boot: ĐỔI ngay trước đợt mở — 02:34:56Z 14/12 / `428fff07-6846-4a84-8cb0-b5ad27c3e683`** (55 s trước khi đợt mở, kiểm trực tiếp 02:36Z; boot cuối 296 `056eaa41…` đã chết); **KHÔNG reboot giữa đợt** (kiểm lại 03:13Z + 03:51Z vẫn cùng boot_id). Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt: kiểm 02:37Z, poller DECODE/W1/bundle stdout, pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, P1 .done xuất hiện 03:35:54Z mà bundle vẫn Dv4FYc5Y (poller), kiểm lại sau đo 03:51Z vẫn cùng. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-297 (P3 thẩm quyền):** marker DECODE-MEASURING (/tmp + hidden_files + repo-1 + repo-1/hidden_files) lên 02:41:01Z (poller stdout 45 s; đoạn smoke), driver P3 đặt lại 02:43:36Z (driver-297.log: "MARKER DECODE-MEASURING DAT"), **GO 03:13:23Z** (driver-297.log: "MARKER DECODE-MEASURING GO (driver-297 ket thuc binh thuong)", normal-d xong cùng giây; poller thấy marker vắng 03:14:05Z, xác nhận sạch bền >150 s tới 03:16:09Z). Cửa chính ~29,8 phút. P2 KHÔNG đo/ghi kit/repo trong cửa DECODE (setup/verify 02:37:15–02:37:46Z trước marker; trong cửa chỉ poll stdout, không redirect file). Đo bắt đầu 03:15:55Z sau GO. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify297-out.txt ghi xong + staged dọn 02:37:46Z, trước marker ~3,3 phút; hai poller của P2 chỉ ghi stdout).
- **W1-297: P2 không thấy marker W1 lần nào** (poll 02:38–03:35Z + gate trước mọi run + watcher flag mọi run nặng; 0 file *-watch.log sinh ra). T4 (thẩm quyền W1) chưa nộp .done lúc P2 đóng — cửa W1 thật hay không do T4/T10/parent phán. **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE đợt này** (stdout log ở /tmp, copy vào kit chỉ sau gate CLEAR từng run).
- **Kit:** `hidden_files/round297-p2/` + `round297-p2-postfix/`, clone từ kit 296, dữ kiện 296 → `ref296/` (77 file) + `ref296pf/` (23 file), loại ref295/ref295pf + trace zip, rename digit-safe 296→297 (44 file, sed 33 file code 427 chỗ — khớp mẫu setup 296); `head297-analysis.py` sửa tay nhãn 296 (1/4) + ref296; GATE_MARKERS mọi script đo + gate297.sh + watch-flag297 đủ 26 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 296 thật (02:37:37–02:37:44Z, gate CLEAR, trước DECODE; dữ kiện 296 stage dưới tên 297 + khóa render r296→r297 + copy rvk296.wav→rvk297.wav chỉ để verify rồi dọn): (1) analyze tone 0,047 / vid 0,055, dropout thực [0,0,0,0] (thô [1,1,1,1]); (2) max tone 0,047456 / vid 0,054871 khớp từng số; (3) clock 0/44, diff +0,038; (4) volkey run5 v2 max 0,161; (5) kfvol run2 W1' v2 +0,0187/−0,0211; (6) head mean ct 296 = 0,333/0,310/0,323/0,378. Bằng chứng: `round297-p2/verify297-out.txt`.

## §1. Verdict — ĐO MỚI 297 (parent quyết FINAL ở §14.2-297)

- **Tone: ĐẠT — max 0,048589 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên 0,006411 dB. Max ở pass b, stereo-mp3-steps pan −0,5 R +0,048589; pass a/c/d max lần lượt 0,047122 / 0,045975 / 0,048059 dB. Chuỗi đề xuất **1 → 2**. Gồm cửa sổ đầu 1/64 vượt (a mp3 −1,0 L −0,215648 dB — artefact cửa sổ đầu, ngoài verdict theo (k)-229; b/c/d cửa sổ đầu ≤0,046046).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,076592 dB** (pass a, +0,5 R) — biên 0,043408 dB (tăng so với 296: 0,054871). VID gồm đầu = 0,480355 dB (pass c cửa sổ đầu; 3/32 vượt gồm đầu: a −0,385680, b −0,245585, c −0,480355; d −0,113877 đạt).
- **Vid head: 0/4 SẠCH — chuỗi 4/4 GIỮ 0** (296: 1/4). Head a −0,386 / b −0,246 / c −0,480 / d −0,114 dB (ngưỡng sạch 0,05). Mean ct đầu 0,267/0,263/0,236/0,323 s — pass d mean ct cao nhất và head đỡ bẩn nhất, c mean ct thấp nhất và head bẩn nhất — lag-ct đúng chiều ở cả hai cực trị. Warmup 208/213/203/184, load1 đầu pass 0,68/4,69/13,08/12,68. Dropout thực [0,0,0,0] (thô [1,1,1,1]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** (run5). Lag-fit 37–39 ms, residual 0,017–0,052 dB. `probe297-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0297 dB** (run3 R −0,0297) — **≤ ngưỡng chuỗi 0,0315, chuỗi đề xuất 1 → 2** (P4 recon thước chặt phán). `probe297-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 34.** Max 0,1547 dB (run3 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 1/44 case ≥0,90×** (296: 0/44) — chỉ q7 vid-mp4-steps-long 0,92× (55,3 fps) đạt; 10 pass còn lại 0/4; rAF trung bình pass 31,1–52,2 fps, warmup 184–339. **Trigger (f)-266 KÍCH HOẠT TIẾP** (1/44 ≤ 5/44) đợt thứ bảy liên tiếp. Diff trung bình +0,048 (min −0,018 / max +0,116). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 60,1 fps idle / 60,1 fps loaded** (601/602 frame, gap max 16,8/16,8 ms, load1 1,01 lúc 03:49Z). **Profile app: 60,0 idle / 46,2 loaded fps, longtask 0/2 (118 ms)** (bundle Dv4FYc5Y, load1 0,92 — loaded tụt + 2 longtask, khai rõ).
- **Postfix: 8/8 SẠCH.** Cả 8 run flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía) — bất thường start_time=0 của 295 không tái phát đợt hai. Chuỗi sạch đề xuất **1 → 2**. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295/296); preview đa-lá max |Δ| aligned 0,0139 dB, warmup 326 frame.
- **tsc: exit 0** (03:50Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE.**

## §2. Tone / VID / vid head (render 03:15:55Z; pan a–d 03:16:40–03:21:10Z; q1–q7 03:21:13–03:27:49Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,048589 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,047122 (mp3 −0,5 L) | 0,68 | 208 |
| b | **0,048589** (mp3 −0,5 R) | 4,69 | 213 |
| c | 0,045975 (wav −0,5 R) | 13,08 | 203 |
| d | 0,048059 (mp3 −0,5 L) | 12,68 | 184 |
Biên toàn đợt 0,006411 dB, hẹp hơn biên 296 (0,007544). Chuỗi đề xuất 1 → 2. Gồm cửa sổ đầu: a mp3 −1,0 L −0,215648 (1/64 vượt, artefact đầu — verdict loại cửa sổ đầu theo (k)-229). Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,076592 dB, 0/28 ĐẠT
a **0,076592** (+0,5 R; gồm đầu 0,385680) / b 0,064572 (+0,5 R; gồm đầu 0,245585) / c 0,054328 (+0,5 L; gồm đầu 0,480355) / d 0,066641 (+0,5 L; gồm đầu 0,113877) (max ngoài đầu từng pass). Biên 0,043408 dB — hẹp lại so với 296 (0,065129).

### §2.3 Vid head — 0/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều ở hai cực trị
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | −0,386 | 0,267 | 208 |
| b | −0,246 | 0,263 | 213 |
| c | −0,480 | 0,236 | 203 |
| d | −0,114 | 0,323 | 184 |
Không pass nào sạch (296: 1/4, chỉ d). d mean ct cao nhất + head đỡ bẩn nhất; c mean ct thấp nhất + head bẩn nhất — cùng chiều lag-ct. Dropout thực **[0,0,0,0]** (thô [1,1,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4, chuỗi ≤0,0315 tính 1→2 (volkey 03:28:02–03:44:26Z; kfvol 03:44:37–03:46:38Z)
Volkey v2 max từng run: 0,153 / 0,147 / 0,156 / 0,149 / **0,162** / 0,160 / 0,132 / 0,159 dB — **8/8 ĐẠT**. Lag-fit 37–39 ms; residual 0,017–0,052 dB. `probe297-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0181/−0,0245; run2 +0,0175/−0,0294; run3 +0,0203/**−0,0297**; run4 +0,0186/−0,0264 — **4/4 ĐẠT ngưỡng 0,049, max 0,0297 ≤ 0,0315, chuỗi P2 1→2 đề xuất** (P4 recon thước chặt). W1-head v2 max 0,1547 (run3) — **không spike đợt 34**. Ramp R1 dL/dR: +0,2081/−0,0000; +0,1465/−0,0582; +0,1043/−0,0946; −0,0416/−0,2349.

## §4. Đồng hồ — 1/44, trigger (f)-266 kích hoạt tiếp đợt bảy (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 208 | 32,9 | +0,040 |
| b | 0/4 | 213 | 33,2 | +0,083 |
| c | 0/4 | 203 | 33,7 | +0,074 |
| d | 0/4 | 184 | 31,1 | +0,051 |
| q1 | 0/4 | 228 | 33,1 | +0,009 |
| q2 | 0/4 | 184 | 34,6 | +0,053 |
| q3 | 0/4 | 207 | 47,3 | +0,063 |
| q4 | 0/4 | 339 | 45,6 | +0,059 |
| q5 | 0/4 | 279 | 42,0 | +0,063 |
| q6 | 0/4 | 302 | 52,2 | +0,045 |
| q7 | 1/4 | 291 | 47,5 | −0,011 |
Tổng **1/44** (case đạt duy nhất: q7 vid 0,92×, 55,3 fps); diff toàn đợt **+0,048** (min −0,018 / max +0,116). Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (03:49Z, load1 1,01): idle **60,1** / loaded **60,1 fps**, gap max 16,8/16,8 ms. Profile app (03:49Z, load1 0,92, Dv4FYc5Y): **60,0 idle / 46,2 loaded, longtask 0/2 (118 ms)** — loaded tụt so với 296 (59,8, longtask 0/0), khai rõ.

## §5. Postfix — 8/8 SẠCH (mix1–8 03:46:44–03:48:42Z; duck/1clip/preview 03:48:45–03:49:21Z)
Cả 8 run flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, bản s sạch cả 8). Bất thường start_time=0 của 295 không tái phát đợt hai — **chuỗi sạch đề xuất 1 → 2**. render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0139 dB**; warmup-throwaway 326 frame; raw 2,9165 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 03:15:55Z: RMS khớp 263–296 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker smoke 02:41:01Z → driver P3 đặt 02:43:36Z → GO 03:13:23Z (cửa chính ~29,8 phút); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.** W1: P2 không thấy marker lần nào (poll + gate + watcher, 0 watch-log), **0 ứng viên tự khai**; T4 chưa nộp lúc P2 đóng nên cửa W1 thật do T4/T10/parent phán. Boot đổi ngay trước đợt mở 02:34:56Z, không reboot giữa đợt. Đã nộp .done lúc P2 đóng: P1, P3, T01, T2, T5, T7, T9 (7 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 296 (§0). Thiếu sót trung thực: (1) **Vid head 0/4** — tụt từ 1/4 của 296, chuỗi GIỮ 0; cả 4 pass head bẩn, d đỡ nhất −0,114. (2) **Đồng hồ 1/44, trigger kích hoạt tiếp đợt bảy** — 1 case đạt (q7 vid) nhưng chuẩn (ii) vẫn xa. (3) Tone ĐẠT chuỗi 1→2 nhưng biên 0,006411 dB vẫn hẹp; gồm cửa sổ đầu a mp3 −0,215648 (1/64). (4) VID max tăng 0,054871 → 0,076592, biên hẹp lại. (5) Profile app loaded 46,2 fps + 2 longtask (296: 59,8, 0 longtask) dù probe rAF 60,1/60,1 — nhịp loaded của app tụt đợt này, khai rõ.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 298 (parent quyết FINAL ở §14.2-297)
1. Tone chuỗi **1 → 2** (max 0,048589, 0/56, bundle Dv4FYc5Y không flip).
2. VID 0,076592 (0/28). Vid head 0/4, chuỗi **GIỮ 0**; lag-ct đúng chiều ở hai cực trị.
3. Volkey 8/8 max 0,162. Kfvol thước P2 4/4 max 0,0297, chuỗi ≤0,0315 **1 → 2 theo P2** (thước chặt P4 phán). W1-head không spike đợt 34.
4. Đồng hồ **1/44, trigger (f)-266 kích hoạt tiếp đợt bảy**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,048; probe 60,1/60,1 + app 60,0/46,2 fps (longtask 0/2).
5. Postfix **8/8, chuỗi sạch đề xuất 1 → 2**.
6. **W1: 0 ứng viên tự khai — gate mọi marker giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 297:** `round297-p2/{pan297{a,b,c,d,q1..q7}-results.json + -run.log, analyze297-results.txt, max297-results.txt, clock297-results.txt, head297-analysis.{py,txt}, warmup297-results.txt, volkey297-preview-run{1..8}.json, volkey297-analyze-run{1..8}.txt, volkey297-run{1..8}.out, kfvol297-xcheck-results-run{1..4}.json, kfvol297-analyze-run{1..4}.txt, kfvol297-run{1..4}.out, render297{-vk,-kfvol-xcheck}-results.json + -run.log, probe297-{rvk,kfvol}.json, raf297-probe-results.json + -run.log, profile297-results.json + -run.log, tsc297.out, verify297-out.txt, ref296/}` + `round297-p2-postfix/{measure297pf-ab-results-run{1..8}.json, measure297pf-ab-results.json, render297pf-mix-run{1..8}.log, render297pf-duck-results.json + -run.log, render297pf-1clip-results.json + -run.log, preview297pf-results.json + -run.log}`.
