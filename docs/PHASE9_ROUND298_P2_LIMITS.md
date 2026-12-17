# PHASE9_ROUND298_P2_LIMITS — P2-298 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi 2→3 đề xuất, đồng hồ 0/44, vid head 1/4, postfix 7/8 BẨN run8, 2 ứng viên W1 tự khai)

Đợt 298 mở 08:35:51Z 14/12/2026 (15:35:51 +07); FREEZE 10:35Z; hạn cứng 11:35Z. Đo 09:16:41–10:09:58Z 14/12 (trước FREEZE), sau DECODE GO; postfix trọn 8 run 10:05:38–10:07:34Z sau khi W1 đóng (2 lần abort vì W1 mở giữa mix, §7).
Nộp: .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường: repo-1/hidden_files//tmp × {DECODE,W1}×{ACTIVE,MEASURING} + repo-1/hidden_files + hidden_files/round298-t4 + repo-1/round298-t4 + hidden_files/round298-p3) trong CÙNG lệnh, trước redirect; log stdout ra /tmp/round298-p2(-postfix) rồi mới copy vào kit sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 297 (§14.2 (q)):** tone ĐẠT max 0,048589 dB 0/56 bundle Dv4FYc5Y, chuỗi 2; VID 0/28 max 0,076592; vid head 0/4, chuỗi GIỮ 0; volkey 8/8 max 0,162; kfvol thước P2 4/4 max 0,0297, chuỗi ≤0,0315 = 2; đồng hồ 1/44, trigger (f)-266 kích hoạt tiếp; postfix 8/8, chuỗi sạch 2. Việc P2-298 theo (q): tone bundle Dv4FYc5Y chuỗi 2 + đồng hồ 1/44 trigger kích hoạt tiếp + vid head 0/4 + kfvol hai thước + postfix 8/8 + gate mọi đường marker.
- **Boot: ĐỔI ngay trước đợt mở — 08:35:08Z 14/12 / `a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883`** (43 s trước khi đợt mở, kiểm trực tiếp 08:36Z); **KHÔNG reboot giữa đợt** (kiểm lại 10:09Z vẫn cùng boot_id). Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt: kiểm 08:37Z, poller DECODE/W1/bundle stdout 08:38–09:16Z, pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, P1 .done đã có lúc 10:09Z mà bundle vẫn Dv4FYc5Y, kiểm lại sau đo 10:09Z vẫn cùng. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-298 (P3 thẩm quyền):** marker DECODE-MEASURING (/tmp + hidden_files + repo-1 + repo-1/hidden_files) thấy từ poll 08:41:37Z (đoạn smoke), driver P3 đặt lại 08:44:33Z (driver-298.log: "MARKER DECODE-MEASURING DAT"), **GO 09:15:27Z** (driver-298.log: "MARKER DECODE-MEASURING GO (driver-298 ket thuc binh thuong)", normal-d xong cùng giây; poller thấy marker vắng 09:16:10Z). Cửa chính ~30,9 phút. P2 KHÔNG đo/ghi kit/repo trong cửa DECODE (setup/verify 08:37:47–08:38:28Z trước marker; trong cửa chỉ poll stdout, không redirect file). Đo bắt đầu 09:16:41Z sau GO. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify298-out.txt ghi xong + staged dọn 08:38:28Z, trước marker ~3,1 phút; poller của P2 chỉ ghi stdout).
- **W1-298: CÓ cửa thật, P2 tự khai 2 ứng viên** (§7): marker W1-ACTIVE (5 đường) lên 09:48:57,62Z (attempt1) và 09:53:31,77Z (attempt2) GIỮA hai lần chạy postfix mix của P2 (gate CLEAR lúc bắt đầu từng run; nested240s.mp4 ghi xong trong cửa cả hai lần, watcher flag + script tự dừng sạch). Attempt3 W1 thấy UP 09:59:36Z, đóng trước 10:03:34Z — P2 không chạy nặng trong attempt3 (chỉ poll stdout). Postfix trọn 8 run chạy lại 10:05:38Z sau khi sạch bền. Số F/vi phạm do T4/T10/parent phán.
- **Kit:** `hidden_files/round298-p2/` + `round298-p2-postfix/`, clone từ kit 297, dữ kiện 297 → `ref297/` (77 file) + `ref297pf/` (23 file), loại ref296/ref296pf + trace zip, rename digit-safe 297→298 (44 file, sed 33 file code 427 chỗ — khớp mẫu setup 297); `head298-analysis.py` sửa tay nhãn 297 (0/4) + ref297; GATE_MARKERS mọi script đo + gate298.sh + watch-flag298 đủ 26 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 297 thật (08:38:09Z, gate CLEAR, trước DECODE; dữ kiện 297 stage dưới tên 298 + khóa render r297→r298 + copy rvk297.wav→rvk298.wav chỉ để verify rồi dọn): (1) analyze tone 0,049 / vid 0,077, dropout thực [0,0,0,0] (thô [1,1,1,1]); (2) max tone 0,048589 / vid 0,076592 khớp từng số; (3) clock 1/44, diff +0,048; (4) volkey run5 v2 max 0,162; (5) kfvol run2 W1' v2 +0,0175/−0,0294; (6) head mean ct 297 = 0,267/0,263/0,236/0,323. Bằng chứng: `round298-p2/verify298-out.txt`.

## §1. Verdict — ĐO MỚI 298 (parent quyết FINAL ở §14.2-298)

- **Tone: ĐẠT — max 0,047100 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên 0,007900 dB (rộng hơn biên 297: 0,006411). Max ở pass c, stereo-mp3-steps pan −0,5 L +0,047100; pass a/b/d max lần lượt 0,043971 / 0,045729 / 0,045055 dB. Chuỗi đề xuất **2 → 3**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = max ngoài đầu 0,047100 — cửa sổ đầu tone sạch cả 4 pass đợt này).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,062806 dB** (pass c, +0,0 R) — biên 0,057194 dB (giảm so với 297: 0,076592). VID gồm đầu = 0,120765 dB (pass a cửa sổ đầu; 1/32 vượt gồm đầu: chỉ a −0,120765, vượt 0,000765; b +0,015976 / c −0,118948 / d −0,104092 đều đạt gồm đầu).
- **Vid head: 1/4 SẠCH — chuỗi 4/4 GIỮ 0** (297: 0/4). Head a −0,121 / b **+0,016 (sạch)** / c −0,119 / d −0,104 dB (ngưỡng sạch 0,05). Mean ct đầu 0,288/0,429/0,298/0,293 s — pass b mean ct cao nhất hẳn và là pass sạch duy nhất — lag-ct đúng chiều ở cực trị trên. Warmup 252/206/232/283, load1 đầu pass 1,69/1,23/0,56/0,22. Dropout thực [0,0,0,0] (thô [1,0,1,0]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,163 dB** (run8). Lag-fit 37–39 ms, residual 0,016–0,054 dB. `probe298-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0298 dB** (run4 R −0,0298) — **≤ ngưỡng chuỗi 0,0315, chuỗi đề xuất 2 → 3** (P4 recon thước chặt phán). `probe298-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 35.** Max 0,1679 dB (run1 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (297: 1/44) — rAF trung bình pass 31,5–45,0 fps, warmup 177–283. **Trigger (f)-266 KÍCH HOẠT TIẾP** (0/44 ≤ 5/44) đợt thứ tám liên tiếp. Diff trung bình +0,053 (min −0,041 / max +0,136). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 60,1 fps idle / 60,1 fps loaded** (602/601 frame, gap max 16,8/16,8 ms, load1 0,92 lúc 10:08Z). **Profile app: 60,1 idle / 60,0 loaded fps, longtask 0/0** (bundle Dv4FYc5Y, load1 0,74 — phục hồi hẳn so với 297: 46,2 loaded + 2 longtask).
- **Postfix: 7/8 SẠCH — run8 BẨN, chuỗi sạch đề xuất 2 → 0.** Run1–7 flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía). **Run8: flat240 start_time = 0** (nested 0,978), flat wav `5fc2ecd2` / mp4 `af1e35a4` khác nested, grid đầu flat null tới 0,75 s, W1 dL −1,317 — bất thường start_time=0 của 295 TÁI PHÁT sau 2 đợt sạch. Không đo lại chọn lọc. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295–297); preview đa-lá max |Δ| aligned 0,0141 dB, warmup 327 frame.
- **tsc: exit 0** (10:09Z, từ `apps/web`).
- **P2 tự khai: 2 ứng viên W1 (§7), 0 ứng viên DECODE.**

## §2. Tone / VID / vid head (render 09:16:41Z; pan a–d 09:17:10–09:20:56Z; q1–q7 09:21:02–09:28:14Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,047100 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,043971 (wav −0,5 R) | 1,69 | 252 |
| b | 0,045729 (mp3 −0,5 L) | 1,23 | 206 |
| c | **0,047100** (mp3 −0,5 L) | 0,56 | 232 |
| d | 0,045055 (mp3 −0,5 R) | 0,22 | 283 |
Biên toàn đợt 0,007900 dB, rộng hơn biên 297 (0,006411). Chuỗi đề xuất 2 → 3. Gồm cửa sổ đầu: 0/64 vượt (297: 1/64). Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,062806 dB, 0/28 ĐẠT
a 0,042514 (+0,5 R; gồm đầu 0,120765) / b 0,057881 (−0,5 L; gồm đầu 0,057881) / c **0,062806** (+0,0 R; gồm đầu 0,118948) / d 0,028940 (+1,0 R; gồm đầu 0,104092) (max ngoài đầu từng pass). Biên 0,057194 dB — rộng lại so với 297 (0,043408).

### §2.3 Vid head — 1/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều ở cực trị trên
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | −0,121 | 0,288 | 252 |
| b | **+0,016** | 0,429 | 206 |
| c | −0,119 | 0,298 | 232 |
| d | −0,104 | 0,293 | 283 |
Một pass sạch (297: 0/4). b mean ct cao nhất hẳn (0,429) + head sạch duy nhất — cùng chiều lag-ct; a/c/d mean ct ~0,29 và head bẩn ~−0,11. Dropout thực **[0,0,0,0]** (thô [1,0,1,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4, chuỗi ≤0,0315 tính 2→3 (volkey 09:28:50–09:45:21Z; kfvol 09:46:53–09:48:45Z)
Volkey v2 max từng run: 0,153 / 0,161 / 0,157 / 0,144 / 0,158 / 0,152 / 0,159 / **0,163** dB — **8/8 ĐẠT**. Lag-fit 37–39 ms; residual 0,016–0,054 dB. `probe298-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0193/−0,0229; run2 +0,0175/−0,0293; run3 +0,0168/−0,0271; run4 +0,0180/**−0,0298** — **4/4 ĐẠT ngưỡng 0,049, max 0,0298 ≤ 0,0315, chuỗi P2 2→3 đề xuất** (P4 recon thước chặt). W1-head v2 max 0,1679 (run1) — **không spike đợt 35**. Ramp R1 dL/dR: +0,0162/−0,1773; −0,0957/−0,2973; +0,2348/+0,0283; +0,1513/−0,0543.

## §4. Đồng hồ — 0/44, trigger (f)-266 kích hoạt tiếp đợt tám (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 252 | 36,9 | +0,094 |
| b | 0/4 | 206 | 39,6 | +0,076 |
| c | 0/4 | 232 | 40,2 | +0,092 |
| d | 0/4 | 283 | 38,6 | +0,045 |
| q1 | 0/4 | 234 | 34,9 | −0,009 |
| q2 | 0/4 | 177 | 32,2 | −0,001 |
| q3 | 0/4 | 192 | 37,3 | +0,052 |
| q4 | 0/4 | 205 | 45,0 | +0,067 |
| q5 | 0/4 | 218 | 38,5 | +0,074 |
| q6 | 0/4 | 274 | 34,8 | +0,105 |
| q7 | 0/4 | 177 | 31,5 | −0,008 |
Tổng **0/44**; diff toàn đợt **+0,053** (min −0,041 / max +0,136). Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (10:08Z, load1 0,92): idle **60,1** / loaded **60,1 fps**, gap max 16,8/16,8 ms. Profile app (10:08Z, load1 0,74, Dv4FYc5Y): **60,1 idle / 60,0 loaded, longtask 0/0** — phục hồi hẳn so với 297 (46,2 loaded, longtask 0/2).

## §5. Postfix — 7/8, run8 BẨN start_time=0 (mix trọn 8 run 10:05:38–10:07:34Z; duck/1clip/preview 10:07:46–10:08:22Z)
Run1–7 flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, bản s sạch cả 8 run kể cả run8). **Run8 BẨN: flat240 start_time = 0** (nested 0,978), flat wav `5fc2ecd2` / mp4 `af1e35a4`, grid flat null [0, 0,75), W1 dL −1,317/dR −1,311 — bất thường start_time=0 của 295 tái phát sau 2 đợt sạch (296/297); **chuỗi sạch đề xuất 2 → 0**. render.js không đổi `fac778ec`. Hai lần chạy mix trước đó abort vì W1 mở giữa run (§7) không tính vào 8 run này.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0141 dB**; warmup-throwaway 327 frame; raw 2,9168 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 09:16:41Z: RMS khớp 263–297 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker smoke thấy 08:41:37Z → driver P3 đặt 08:44:33Z → GO 09:15:27Z (cửa chính ~30,9 phút); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 2 ứng viên tự khai:** (1) Mix attempt1 bắt đầu 09:48:52Z gate CLEAR 26 đường; marker W1-ACTIVE (5 đường) birth 09:48:57,62Z giữa render nested240s; watcher flag 09:48:58,48Z; nested240s.mp4 mtime 09:48:58,99Z TRONG cửa (flat/nested/flat240s ghi xong trước marker); script tự báo "CỬA MỞ GIỮA RENDER" + dừng sạch exit 2, không ghi results. (2) Mix attempt2 (run1 sạch 09:53:10–09:53:26Z) run2 bắt đầu 09:53:26Z gate CLEAR; marker birth 09:53:31,77Z giữa nested240s; watcher flag 09:53:32,77Z; nested240s.mp4 mtime 09:53:33,09Z TRONG cửa; script dừng sạch exit 2. Attempt3 W1 UP lúc poll 09:59:36Z, đóng trước 10:03:34Z — P2 chỉ poll stdout, 0 run nặng. Postfix trọn 8 run chạy lại 10:05:38Z gate CLEAR, 0 watch-log. Bằng chứng: `round298-p2-postfix/mix298pf-abort{1,2}-watch.log`. Số F/vi phạm + cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
Boot đổi ngay trước đợt mở 08:35:08Z, không reboot giữa đợt. Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T4, T5, T7, T8, T9, T56 (12 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 297 (§0). Thiếu sót trung thực: (1) **Postfix 7/8 — run8 flat start_time=0 tái phát bất thường 295**, chuỗi sạch đề xuất 2 → 0; không đo lại chọn lọc. (2) **2 ứng viên W1 tự khai** (§7) — nested240s.mp4 ghi trong cửa cả hai lần dù gate CLEAR lúc bắt đầu và script dừng sạch. (3) **Đồng hồ 0/44, trigger kích hoạt tiếp đợt tám** — chuẩn (ii) vẫn xa dù probe/profile 60 fps. (4) **Vid head 1/4** — khá hơn 0/4 của 297 nhưng chuỗi 4/4 GIỮ 0. (5) Tone ĐẠT chuỗi 2→3 đề xuất, biên 0,007900 dB.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 299 (parent quyết FINAL ở §14.2-298)
1. Tone chuỗi **2 → 3** (max 0,047100, 0/56, bundle Dv4FYc5Y không flip).
2. VID 0,062806 (0/28). Vid head 1/4, chuỗi **GIỮ 0**; lag-ct đúng chiều ở cực trị trên.
3. Volkey 8/8 max 0,163. Kfvol thước P2 4/4 max 0,0298, chuỗi ≤0,0315 **2 → 3 theo P2** (thước chặt P4 phán). W1-head không spike đợt 35.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp đợt tám**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,053; probe 60,1/60,1 + app 60,1/60,0 fps (longtask 0/0).
5. Postfix **7/8 BẨN run8 (flat start_time=0), chuỗi sạch đề xuất 2 → 0** — theo dõi tái phát start_time=0.
6. **W1: 2 ứng viên tự khai (§7) — gate mọi marker giữ nguyên, cân nhắc chờ T4 .done/sạch bền dài hơn trước postfix.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 298:** `round298-p2/{pan298{a,b,c,d,q1..q7}-results.json + -run.log, analyze298-results.txt, max298-results.txt, clock298-results.txt, head298-analysis.{py,txt}, warmup298-results.txt, volkey298-preview-run{1..8}.json, volkey298-analyze-run{1..8}.txt, volkey298-run{1..8}.out, kfvol298-xcheck-results-run{1..4}.json, kfvol298-analyze-run{1..4}.txt, kfvol298-run{1..4}.out, render298{-vk,-kfvol-xcheck}-results.json + -run.log, probe298-{rvk,kfvol}.json, raf298-probe-results.json + -run.log, profile298-results.json + -run.log, tsc298.out, verify298-out.txt, ref297/}` + `round298-p2-postfix/{measure298pf-ab-results-run{1..8}.json, measure298pf-ab-results.json, render298pf-mix-run{1..8}.log, render298pf-duck-results.json + -run.log, render298pf-1clip-results.json + -run.log, preview298pf-results.json + -run.log, mix298pf-abort{1,2}-watch.log}`.
