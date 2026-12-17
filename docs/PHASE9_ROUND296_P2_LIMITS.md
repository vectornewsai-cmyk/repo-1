# PHASE9_ROUND296_P2_LIMITS — P2-296 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT lại sau gãy 295, postfix 8/8)

Đợt 296 mở 23:35:51Z 13/12/2026 (06:35:51 +07 14/12); FREEZE 01:35Z; hạn cứng 02:35Z. Đo 00:17:12–00:49:34Z 14/12 (trước FREEZE), sau DECODE GO.
Nộp: .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường: repo-1/hidden_files//tmp × {DECODE,W1}×{ACTIVE,MEASURING} + repo-1/hidden_files + hidden_files/round296-t4 + repo-1/round296-t4 + hidden_files/round296-p3) trong CÙNG lệnh, trước redirect; log stdout ra /tmp/round296-p2 rồi mới copy vào kit sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 295 (§14.2 (q)):** tone KHÔNG ĐẠT max 5,880613 dB 3/56 bundle Dv4FYc5Y, chuỗi 48 → 0 (artefact lag bước-pan pass a mp3, b/c/d ≤0,047611); VID 0/28 max 0,071975; vid head 1/4, chuỗi GIỮ 0; volkey 8/8 max 0,162; kfvol thước P2 4/4 max 0,0316, chuỗi ≤0,0315 1 → 0; đồng hồ 0/44, trigger (f)-266 kích hoạt đợt năm; postfix 6/8, chuỗi sạch 2 → 0; (q) parent-295 = 123. Việc P2-296 theo (q): tone bundle Dv4FYc5Y chuỗi 0 + đồng hồ 0/44 trigger kích hoạt + vid head 1/4 + kfvol + postfix 6/8 + gate mọi đường marker.
- **Boot: ĐỔI ngay trước đợt mở — 23:35:08Z 13/12 / `1e9f2640-91b8-4579-b140-72df87a49d6c`** (43 s trước khi đợt mở, kiểm trực tiếp 23:36Z; boot 295 `865e7e35…` đã chết); **reboot GIỮA đợt 00:13:17Z 14/12 sang `056eaa41-7eae-42a8-8e18-42232f0e93e5`** (kiểm trực tiếp 00:14Z) — đúng giây DECODE GO (xem dưới), trước khi P2 đo nên không giết run nào của P2; poller stdout của P2 bị runtime restart cắt, không file nào ghi dở. Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt: kiểm 23:38Z, poll DECODE, pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, kiểm lại sau đo 00:50Z vẫn cùng. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-296 (P3 thẩm quyền):** marker DECODE-MEASURING (/tmp + hidden_files + repo-1) lên giữa 23:41:20–23:41:40Z (poll 20 s; đoạn smoke), xuống 23:44:21–23:44:41Z rồi driver P3 đặt lại 23:44:50Z (driver-296.log: "MARKER DECODE-MEASURING DAT"), **GO 00:13:17Z** (driver-296.log: "MARKER DECODE-MEASURING GO (driver-296 ket thuc binh thuong)", normal-d xong cùng giây; P2 poll thấy marker vắng 00:13:32Z, xác nhận sạch bền >150 s tới 00:16:16Z). Cửa chính ~28,5 phút. P2 KHÔNG đo/ghi kit/repo trong cửa DECODE (setup/verify 23:37:25–23:38:11Z trước marker; trong cửa chỉ poll stdout, không redirect file). Đo bắt đầu 00:17:12Z sau GO. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify296-out.txt ghi xong + staged dọn 23:38:11Z, trước marker ~3,5 phút).
- **W1-296: P2 không thấy marker W1 lần nào** (poll 23:38–00:16Z + gate trước mọi run + watcher flag mọi run nặng; 0 file *-watch.log sinh ra). T4 (thẩm quyền W1) chưa nộp .done lúc P2 đóng — cửa W1 thật hay không do T4/T10/parent phán. **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE đợt này** (stdout log ở /tmp, copy vào kit chỉ sau gate CLEAR từng run).
- **Kit:** `hidden_files/round296-p2/` + `round296-p2-postfix/`, copy từ kit 295, dữ kiện 295 → `ref295/` (77 file) + `ref295pf/` (23 file), loại ref294/ref294pf + trace zip, rename digit-safe 295→296 (44 file, sed 33 file code 427 chỗ — khớp mẫu setup 295); `head296-analysis.py` sửa tay nhãn 295 (1/4) + ref295; GATE_MARKERS mọi script đo + gate296.sh + watch-flag296 đủ 26 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 295 thật (23:37:49–23:38:02Z, gate CLEAR, trước DECODE; dữ kiện 295 stage dưới tên 296 + khóa render r295→r296 + copy rvk295.wav→rvk296.wav chỉ để verify rồi dọn): (1) analyze tone 5,881 / vid 0,072, dropout thực [0,0,0,0] (thô [1,1,1,1]); (2) max tone 5,880613 / vid 0,071975 khớp từng số; (3) clock 0/44, diff +0,038; (4) volkey run5 v2 max 0,162; (5) kfvol run2 W1' v2 +0,0211/−0,0316; (6) head mean ct 295 = 0,387/0,236/0,343/0,337. Bằng chứng: `round296-p2/verify296-out.txt`.

## §1. Verdict — ĐO MỚI 296 (parent quyết FINAL ở §14.2-296)

- **Tone: ĐẠT — max 0,047456 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên 0,007544 dB. Max ở pass d, stereo-mp3-steps pan −0,5 R +0,047456; pass a/b/c max lần lượt 0,045064 / 0,046083 / 0,046784 dB. Chuỗi đề xuất **0 → 1** (đợt đầu ĐẠT sau gãy 48 → 0 ở 295; artefact lag bước-pan của 295 không tái phát). Gồm cửa sổ đầu vẫn 0/64, max cùng 0,047456.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,054871 dB** (pass d, +0,0 R) — biên 0,065129 dB. VID gồm đầu = 0,176206 dB (pass b cửa sổ đầu; 2/32 vượt gồm đầu: b −0,176206, c −0,130525).
- **Vid head: 1/4 SẠCH — chuỗi 4/4 GIỮ 0.** Head a −0,085 / b −0,176 / c −0,131 / d **−0,043** dB (ngưỡng sạch 0,05). Mean ct đầu 0,333/0,310/0,323/0,378 s — pass sạch duy nhất d có mean ct cao nhất, lag-ct đúng chiều ở cực trị (như 295). Giữ nguyên 1/4 như 295. Warmup 252/181/206/243, load1 đầu pass 6,87/3,47/1,56/1,33. Dropout thực [0,0,0,0] (thô [1,1,1,1]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,163 dB** (run7 + run8). Lag-fit 37–38 ms, residual 0,014–0,029 dB. `probe296-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0292 dB** (run1 R −0,0292) — **≤ ngưỡng chuỗi 0,0315, chuỗi đề xuất 0 → 1** (295 đứt 1 → 0 vì 0,0316; P4 recon thước chặt phán). `probe296-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 33.** Max 0,1711 dB (run4 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (295: 0/44) — cả 11 pass 0/4; rAF trung bình pass 31,7–51,4 fps, warmup 181–313. **Trigger (f)-266 KÍCH HOẠT TIẾP** (0/44 ≤ 5/44) đợt thứ sáu liên tiếp. Diff trung bình +0,038 (min −0,029 / max +0,100). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 58,9 fps idle / 60,1 fps loaded** (589/601 frame, gap max 50,1/16,8 ms, load1 3,88 lúc 00:48Z — idle gap max 50,1 ms một frame, khai rõ). **Profile app: 60,0 idle / 59,8 loaded fps, longtask 0/0** (bundle Dv4FYc5Y, load1 2,74).
- **Postfix: 8/8 SẠCH.** Cả 8 run flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía) — bất thường start_time=0 của 295 (mix2/mix7) không tái phát. Chuỗi sạch đề xuất **0 → 1**. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295); preview đa-lá max |Δ| aligned 0,0129 dB, warmup 326 frame.
- **tsc: exit 0** (00:49Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE.**

## §2. Tone / VID / vid head (render 00:17:12Z; pan a–d 00:17:40–00:21:52Z; q1–q7 00:21:52–00:28:19Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,047456 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,045064 (wav −0,5 L) | 6,87 | 252 |
| b | 0,046083 (wav −0,5 R) | 3,47 | 181 |
| c | 0,046784 (mp3 −0,5 L) | 1,56 | 206 |
| d | **0,047456** (mp3 −0,5 R) | 1,33 | 243 |
Không pass nào có artefact lag bước-pan như pass a mp3 của 295 (rAF case không sụp; đồng hồ §4). Biên toàn đợt 0,007544 dB, hẹp hơn biên 294 (0,005434 là biên lúc max 0,049566 — biên đợt này rộng hơn). Chuỗi đề xuất 0 → 1. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,054871 dB, 0/28 ĐẠT
a 0,045645 (+1,0 R; gồm đầu 0,084768) / b 0,050704 (+0,0 R; gồm đầu 0,176206) / c 0,037672 (+0,0 R; gồm đầu 0,130525) / d **0,054871** (+0,0 R; gồm đầu 0,054871) (max ngoài đầu từng pass). Biên 0,065129 dB — rộng nhất nhiều đợt gần đây (295: 0,048025).

### §2.3 Vid head — 1/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều ở cực trị
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | −0,085 | 0,333 | 252 |
| b | −0,176 | 0,310 | 181 |
| c | −0,131 | 0,323 | 206 |
| d | **−0,043** | 0,378 | 243 |
Pass sạch duy nhất d có mean ct cao nhất; b mean ct thấp nhất và head bẩn nhất — cùng chiều lag-ct như 295. Giữ 1/4 (295: 1/4, chỉ a sạch). Dropout thực **[0,0,0,0]** (thô [1,1,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4, chuỗi ≤0,0315 tính lại từ 1 (volkey 00:28:26–00:43:32Z; kfvol 00:43:38–00:45:35Z)
Volkey v2 max từng run: 0,148 / 0,144 / 0,150 / 0,159 / 0,161 / 0,160 / **0,163** / **0,163** dB — **8/8 ĐẠT**. Lag-fit 37–38 ms; residual 0,014–0,029 dB. `probe296-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0184/**−0,0292**; run2 +0,0187/−0,0211; run3 +0,0181/−0,0245; run4 +0,0181/−0,0216 — **4/4 ĐẠT ngưỡng 0,049, max 0,0292 ≤ 0,0315, chuỗi P2 0→1 đề xuất** (P4 recon thước chặt). W1-head v2 max 0,1711 (run4) — **không spike đợt 33**. Ramp R1 dL/dR: +0,0622/−0,1393; +0,0518/−0,1502; +0,0782/−0,1240; +0,0585/−0,1462.

## §4. Đồng hồ — 0/44, trigger (f)-266 kích hoạt tiếp đợt sáu (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 252 | 33,7 | −0,001 |
| b | 0/4 | 181 | 31,7 | +0,018 |
| c | 0/4 | 206 | 32,3 | +0,062 |
| d | 0/4 | 243 | 36,0 | +0,078 |
| q1 | 0/4 | 228 | 51,4 | +0,053 |
| q2 | 0/4 | 218 | 37,4 | +0,092 |
| q3 | 0/4 | 265 | 45,0 | +0,006 |
| q4 | 0/4 | 202 | 34,5 | +0,007 |
| q5 | 0/4 | 232 | 33,1 | +0,027 |
| q6 | 0/4 | 313 | 39,7 | +0,022 |
| q7 | 0/4 | 230 | 36,8 | +0,050 |
Tổng **0/44**; diff toàn đợt **+0,038** (min −0,029 / max +0,100). rAF pass cao hơn 295 (31,7–51,4 so với 27,6–32,3) nhưng vẫn xa chuẩn 0,90×. Probe/profile cuối đợt (00:48Z) 58,9–60,1 fps — nhịp rAF trong pan bị bóp theo tải từng phiên, không phải cap headless. Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (00:48Z, load1 3,88): idle **58,9** / loaded **60,1 fps**, gap max 50,1/16,8 ms. Profile app (00:48Z, load1 2,74, Dv4FYc5Y): **60,0 idle / 59,8 loaded, longtask 0/0**.

## §5. Postfix — 8/8 SẠCH (mix1–8 00:45:36–00:47:26Z; duck/1clip/preview 00:47:26–00:48:05Z)
Cả 8 run flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, bản s sạch cả 8). Bất thường start_time=0 của 295 không tái phát — **chuỗi sạch đề xuất 0 → 1**. render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0129 dB**; warmup-throwaway 326 frame; raw 2,9155 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 00:17:12Z: RMS khớp 263–295 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker smoke 23:41:20–23:41:40Z → xuống 23:44:21–23:44:41Z → driver P3 đặt 23:44:50Z → GO 00:13:17Z (cửa chính ~28,5 phút); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.** W1: P2 không thấy marker lần nào (poll + gate + watcher, 0 watch-log), **0 ứng viên tự khai**; T4 chưa nộp lúc P2 đóng nên cửa W1 thật do T4/T10/parent phán. Boot đổi ngay trước đợt mở 23:35:08Z + reboot giữa đợt 00:13:17Z đúng giây DECODE GO, trước khi P2 đo (không run P2 nào bị giết; poller stdout bị runtime restart cắt, không ghi dở). Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T5, T56, T7, T8 (10 lane; chưa: T4, T9, T10). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 295 (§0). Thiếu sót trung thực: (1) **Vid head 1/4** — giữ nguyên mức 295, chuỗi GIỮ 0; chỉ d sạch. (2) **Đồng hồ 0/44, trigger kích hoạt tiếp đợt sáu** — rAF pass cải thiện nhưng chuẩn (ii) vẫn xa. (3) Tone ĐẠT lại nhưng biên 0,007544 dB vẫn hẹp; chuỗi mới 0 → 1, chưa phải chuỗi dài. (4) Probe rAF idle 58,9 fps, gap max 50,1 ms (một frame) — khai rõ, loaded vẫn 60,1. (5) Reboot đúng giây DECODE GO làm poller P2 bị cắt; GO xác nhận bằng driver-296.log của P3 + poll sạch bền >150 s sau reboot, không dựa vào poller đã chết.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 297 (parent quyết FINAL ở §14.2-296)
1. Tone chuỗi **0 → 1** (max 0,047456, 0/56, bundle Dv4FYc5Y không flip; artefact 295 không tái phát).
2. VID 0,054871 (0/28). Vid head 1/4 (chỉ d sạch), chuỗi **GIỮ 0**; lag-ct đúng chiều ở cực trị.
3. Volkey 8/8 max 0,163. Kfvol thước P2 4/4 max 0,0292, chuỗi ≤0,0315 **0 → 1 theo P2** (thước chặt P4 phán). W1-head không spike đợt 33.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp đợt sáu**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,038; probe 58,9/60,1 + app 60,0/59,8 fps.
5. Postfix **8/8, chuỗi sạch đề xuất 0 → 1** (start_time=0 không tái phát).
6. **W1: 0 ứng viên tự khai — gate mọi marker giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 296:** `round296-p2/{pan296{a,b,c,d,q1..q7}-results.json + -run.log, analyze296-results.txt, max296-results.txt, clock296-results.txt, head296-analysis.{py,txt}, warmup296-results.txt, volkey296-preview-run{1..8}.json, volkey296-analyze-run{1..8}.txt, volkey296-run{1..8}.out, kfvol296-xcheck-results-run{1..4}.json, kfvol296-analyze-run{1..4}.txt, kfvol296-run{1..4}.out, render296{-vk,-kfvol-xcheck}-results.json + -run.log, probe296-{rvk,kfvol}.json, raf296-probe-results.json + -run.log, profile296-results.json + -run.log, tsc296.out, verify296-out.txt, ref295/}` + `round296-p2-postfix/{measure296pf-ab-results-run{1..8}.json, measure296pf-ab-results.json, render296pf-mix-run{1..8}.log, render296pf-duck-results.json + -run.log, render296pf-1clip-results.json + -run.log, preview296pf-results.json + -run.log}`.
