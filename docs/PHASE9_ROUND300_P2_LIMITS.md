# PHASE9_ROUND300_P2_LIMITS — P2-300 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi 4→5 đề xuất, đồng hồ 0/44, vid head 2/4, postfix 8/8 SẠCH, 0 ứng viên DECODE/W1)

Đợt 300 mở 14:35:51Z 14/12/2026 (21:35:51 +07); FREEZE 16:35Z; hạn cứng 17:35Z. Đo 15:45:20–16:22:14Z 14/12 (trước FREEZE), sau DECODE GO ~15:45Z và sau khi W1 đóng ~14:59Z; postfix mix trọn 8 run 16:16:34–16:21:41Z (chạy lại trọn sau reboot 16:15:26Z giết driver giữa mix run2 lần đầu), W1 sạch bền >75 phút.
Nộp: .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường) trong CÙNG lệnh, trước redirect; log stdout ra /tmp/round300-p2(-postfix) rồi mới copy vào kit sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 299 (§14.2 (i)+(q)):** tone ĐẠT max 0,046590 dB 0/56 bundle Dv4FYc5Y, chuỗi 4; VID 0/28 max 0,072305; vid head 1/4, chuỗi GIỮ 0; volkey 8/8 max 0,166; kfvol lệch thước: P2 max 0,0272 đạt, P4 max 0,0319 vượt 0,0315 — chuỗi ≤0,0315 gãy 3→0 theo thước chặt; đồng hồ 2/44, trigger (f)-266 kích hoạt tiếp đợt chín; postfix 8/8 SẠCH, chuỗi sạch 0→1. Việc P2-300 theo (q): tone bundle Dv4FYc5Y chuỗi 4 + đồng hồ 2/44 trigger kích hoạt + vid head 1/4 + kfvol lệch thước theo dõi + postfix 8/8 sạch theo dõi tái phát start_time=0 + gate mọi đường marker, chờ sạch bền dài trước postfix, không ghi trong cửa W1.
- **Boot: ĐỔI hai lần — 14:35:08Z / `172c9691-d270-419a-8492-5756ebadc2ef` (43 s trước khi đợt mở), rồi reboot 16:15:26Z / `e3604290-3b93-4ee0-b748-600fdecd7708`** (kiểm trực tiếp `uptime -s` + boot_id). Mọi số đo pan/volkey/kfvol/probe/profile trên boot 172c9691; postfix mix lần đầu run1 xong 16:15:56Z trên boot cũ rồi driver bị giết theo reboot, P2 chạy lại trọn 8 run trên boot e3604290 (16:16:34–16:21:41Z) — số postfix nộp là của lần chạy lại. Log stdout pan/volkey/kfvol trong /tmp mất theo reboot (kết quả JSON trong kit còn nguyên); log postfix là của lần chạy lại. Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt: kiểm 14:38Z, poll DECODE/W1/bundle stdout 14:40–15:45Z (bundle không đổi), pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, P1 .done đã có trước 16:22Z mà bundle vẫn Dv4FYc5Y, kiểm lại sau đo 16:23Z vẫn cùng md5. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-300 (P3 thẩm quyền):** marker DECODE-MEASURING thấy từ poll 14:43:26Z (smoke), sạch 14:46:26Z; cửa chính marker lên ~14:59:11Z, **GO ~15:45:00Z** (poll stdout P2, chu kỳ 45 s). P2 setup/verify 14:38–14:40Z TRƯỚC marker; trong cửa DECODE chỉ poll stdout, không ghi file, không chạy nặng. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify300-out.txt ghi xong 14:40:08Z, trước marker ~3 phút; poller chỉ ghi stdout).
- **W1-300: marker lên 14:47:11Z, sạch 14:54:41Z, lên lại 14:55:26Z, sạch ~14:59:11Z (cùng poll DECODE chính lên), P2 0 ứng viên.** P2 KHÔNG chạy nặng/ghi file trong cửa W1 — chỉ poll stdout; đo bắt đầu 15:45:20Z sau DECODE GO + gate CLEAR; postfix chỉ chạy 16:16:34Z, W1 sạch bền >75 phút (bài học F-298-P2-1). Watcher mọi run nặng: 0 watch-log. Số cửa/vi phạm do T4/T10/parent phán.
- **Kit:** `hidden_files/round300-p2/` + `round300-p2-postfix/`, clone từ kit 299, dữ kiện 299 → `ref299/` (80 file) + `ref299pf/` (23 file), loại ref298/ref298pf, rename digit-safe 299→300; `head300-analysis.py` sửa tay nhãn 299 (1/4) + ref299; GATE_MARKERS mọi script đo + gate300.sh + watch-flag300 đủ 26 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 299 thật (14:39:48Z, gate CLEAR, trước DECODE; dữ kiện 299 stage dưới tên 300 + khóa render r299→r300 + copy rvk299.wav→rvk300.wav chỉ để verify rồi dọn): (1) analyze tone 0,047 / vid 0,072, dropout thực [0,0,0,0] (thô [1,0,0,1]); (2) max tone 0,046590 / vid 0,072305 khớp từng số; (3) clock 2/44, diff +0,052; (4) volkey run6 v2 max 0,166; (5) kfvol run4 W1' v2 +0,0188/−0,0272, W1-head −0,1520; (6) head mean ct 299 = 0,295/0,472/0,316/0,301. Bằng chứng: `round300-p2/verify300-out.txt`.

## §1. Verdict — ĐO MỚI 300 (parent quyết FINAL ở §14.2-300)

- **Tone: ĐẠT — max 0,050363 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên 0,004637 dB (hẹp hơn biên 299: 0,008410). Max ở pass d, stereo-mp3-steps pan −0,5 R +0,050363; pass a/b/c/d max lần lượt 0,045887 / 0,046109 / 0,047344 / 0,050363 dB. Chuỗi đề xuất **4 → 5**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = max ngoài đầu 0,050363).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,080211 dB** (pass c, −0,5 R) — biên 0,039789 dB (hẹp hơn 299: 0,072305). VID gồm đầu = 0,352442 dB (pass a cửa sổ đầu; 1/32 vượt gồm đầu: chỉ a −0,352442; b −0,075511 / c −0,004 / d −0,035 đều trong 0,12 gồm đầu).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GIỮ 0** (299: 1/4). Head a −0,352 / b −0,076 / c **−0,004 (sạch)** / d **−0,035 (sạch)** dB (ngưỡng sạch 0,05). Mean ct đầu 0,300/0,312/0,349/0,343 s — hai pass sạch mean ct cao nhất, pass bẩn nhất a mean ct thấp nhất — lag-ct đúng chiều ở cực trị. Warmup 220/229/328/189, load1 đầu pass 2,31/1,35/1,14/0,78. Dropout thực [0,0,0,0] (thô [1,1,0,1]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,161 dB** (run6). Lag-fit 38–41 ms, residual 0,022–0,054 dB. `probe300-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT ngưỡng 0,049 dB, max 0,0344 dB** (run2 R −0,0344) — **vượt ngưỡng chuỗi 0,0315 ngay trên thước P2, chuỗi ≤0,0315 GIỮ 0** (đã gãy ở 299 theo thước chặt P4; P4 recon phán). `probe300-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 37.** Max 0,1700 dB (run1 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (299: 2/44) — rAF trung bình pass 31,1–38,3 fps, warmup 171–328. **Trigger (f)-266 KÍCH HOẠT TIẾP** (0/44 ≤ 5/44) đợt thứ mười liên tiếp. Diff trung bình +0,036 (min −0,037 / max +0,113). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 60,1 fps idle / 60,1 fps loaded** (602/601 frame, gap max 16,8/16,8 ms, load1 1,63 lúc 16:14Z). **Profile app: 60,1 idle / 59,8 loaded fps, longtask 0/0** (bundle Dv4FYc5Y, load1 1,48).
- **Postfix: 8/8 SẠCH — chuỗi sạch đề xuất 1 → 2.** Cả 8 run (chạy lại trọn sau reboot) flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía cả 8 run) — bất thường start_time=0 của 295/298 KHÔNG tái phát đợt này. Run1 lần đầu trước reboot cũng sạch cùng md5/start_time. Không đo lại chọn lọc. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295–299); preview đa-lá max |Δ| aligned 0,0137 dB.
- **tsc: exit 0** (16:23Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1.**

## §2. Tone / VID / vid head (render 15:45:20Z; pan a–d 15:45:45–15:49:25Z; q1–q7 15:49:28–15:56:42Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,050363 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,045887 (mp3 −0,5 R) | 2,31 | 220 |
| b | 0,046109 (mp3 −0,5 R) | 1,35 | 229 |
| c | 0,047344 (mp3 −0,5 R) | 1,14 | 328 |
| d | **0,050363** (mp3 −0,5 R) | 0,78 | 189 |
Biên toàn đợt 0,004637 dB, hẹp hơn biên 299 (0,008410). Chuỗi đề xuất 4 → 5. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,080211 dB, 0/28 ĐẠT
a 0,060402 (+0,0 R; gồm đầu 0,352442) / b 0,060834 (−0,5 R; gồm đầu 0,075511) / c **0,080211** (−0,5 R; gồm đầu 0,080211) / d 0,057243 (+0,0 L; gồm đầu 0,057243) (max ngoài đầu từng pass). Biên 0,039789 dB — hẹp lại so với 299 (0,047695) nhưng còn xa ngưỡng.

### §2.3 Vid head — 2/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều ở cực trị
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | −0,352 | 0,300 | 220 |
| b | −0,076 | 0,312 | 229 |
| c | **−0,004** | 0,349 | 328 |
| d | **−0,035** | 0,343 | 189 |
Hai pass sạch (299: 1/4) nhưng chưa 4/4. c/d mean ct cao nhất + head sạch; a mean ct thấp nhất + head bẩn nhất (−0,352, bẩn nhất kể từ lâu) — cùng chiều lag-ct. Dropout thực **[0,0,0,0]** (thô [1,1,0,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 ngưỡng 0,049, max 0,0344 vượt 0,0315 (volkey 15:57:00–16:12:50Z; kfvol 16:12:50–16:14:41Z)
Volkey v2 max từng run: 0,156 / 0,146 / 0,155 / 0,152 / 0,156 / **0,161** / 0,130 / 0,159 dB — **8/8 ĐẠT**. Lag-fit 38–41 ms; residual 0,022–0,054 dB. `probe300-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0178/−0,0239; run2 +0,0188/**−0,0344**; run3 +0,0171/−0,0282; run4 +0,0176/−0,0293 — **4/4 ĐẠT ngưỡng 0,049, max 0,0344 > 0,0315, chuỗi ≤0,0315 GIỮ 0** (P4 recon thước chặt phán). W1-head v2 max 0,1700 (run1) — **không spike đợt 37**. Ramp R1 dL/dR: +0,0053/−0,1869; −0,1745/−0,3807; −0,0579/−0,2523; −0,1053/−0,3096.

## §4. Đồng hồ — 0/44, trigger (f)-266 kích hoạt tiếp đợt mười (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 220 | 38,3 | +0,088 |
| b | 0/4 | 229 | 37,9 | +0,064 |
| c | 0/4 | 328 | 33,9 | −0,013 |
| d | 0/4 | 189 | 32,3 | −0,013 |
| q1 | 0/4 | 195 | 34,2 | +0,007 |
| q2 | 0/4 | 202 | 32,0 | +0,021 |
| q3 | 0/4 | 292 | 37,1 | +0,062 |
| q4 | 0/4 | 171 | 34,7 | +0,091 |
| q5 | 0/4 | 208 | 34,6 | +0,052 |
| q6 | 0/4 | 179 | 31,1 | +0,005 |
| q7 | 0/4 | 181 | 34,3 | +0,029 |
Tổng **0/44** (299: 2/44); diff toàn đợt **+0,036** (min −0,037 / max +0,113). Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (16:14Z, load1 1,63): idle **60,1** / loaded **60,1 fps**, gap max 16,8/16,8 ms. Profile app (16:15Z, load1 1,48, Dv4FYc5Y): **60,1 idle / 59,8 loaded, longtask 0/0**.

## §5. Postfix — 8/8 SẠCH (mix trọn 8 run chạy lại 16:16:34–16:21:41Z sau reboot; duck/1clip/preview 16:21:41–16:22:14Z)
Cả 8 run flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, bản s sạch cả 8 run) — **chuỗi sạch đề xuất 1 → 2**; bất thường start_time=0 của 295/298 không tái phát. Lần đầu trước reboot: mix run1 xong 16:15:56Z cũng sạch cùng md5/start_time, driver bị reboot 16:15:26Z giết giữa chừng nên chạy lại trọn 8 run, không chọn lọc. render.js không đổi `fac778ec`. Postfix chạy khi W1 sạch bền >75 phút, gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0137 dB**; raw 2,9163 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 15:45:20Z: RMS khớp 263–299 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker smoke thấy 14:43:26Z → sạch 14:46:26Z → cửa chính ~14:59:11Z → GO ~15:45:00Z (poll stdout P2); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên:** marker 14:47:11–14:54:41Z và 14:55:26–~14:59:11Z (poll stdout P2) — P2 chỉ poll stdout trong cửa W1, đo bắt đầu 15:45:20Z sau DECODE GO + gate CLEAR, postfix 16:16:34Z khi W1 sạch bền >75 phút; watcher mọi run nặng 0 watch-log. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
Boot đổi 14:35:08Z (trước đợt mở) + reboot 16:15:26Z (sau probe/profile, giữa postfix lần đầu — postfix chạy lại trọn trên boot mới; log stdout pan/volkey/kfvol trong /tmp mất theo reboot, kết quả JSON còn nguyên). Đã nộp .done lúc P2 đóng: P1, P3, T01, T1, T2, T5 (6 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 299 (§0). Thiếu sót trung thực: (1) **Đồng hồ 0/44, trigger kích hoạt tiếp đợt mười** — thụt so với 2/44 của 299, chuẩn (ii) vẫn xa dù probe/profile ~60 fps. (2) **Vid head 2/4** — khá hơn 299 (1/4) nhưng chuỗi 4/4 GIỮ 0; head a −0,352 bẩn nhất kể từ lâu. (3) **Kfvol max thước P2 0,0344 vượt ngưỡng chuỗi 0,0315** ngay trên thước P2 (299 chỉ lệch thước P4) — chuỗi GIỮ 0. (4) Tone ĐẠT chuỗi 4→5 đề xuất nhưng biên hẹp lại 0,004637 dB. (5) Postfix 8/8 sạch, chuỗi đề xuất 1 → 2 — start_time=0 không tái phát hai đợt liên tiếp. (6) Reboot 16:15:26Z làm mất log stdout pan/volkey/kfvol trong /tmp và giết postfix lần đầu; kết quả JSON + lần chạy lại trọn postfix là bằng chứng nộp.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 301 (parent quyết FINAL ở §14.2-300)
1. Tone chuỗi **4 → 5** (max 0,050363, 0/56, bundle Dv4FYc5Y không flip; biên hẹp 0,004637).
2. VID 0,080211 (0/28). Vid head 2/4, chuỗi **GIỮ 0**; lag-ct đúng chiều ở cực trị.
3. Volkey 8/8 max 0,161. Kfvol thước P2 4/4 max 0,0344 > 0,0315, chuỗi ≤0,0315 **GIỮ 0** (thước chặt P4 phán). W1-head không spike đợt 37.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp đợt mười**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,036; probe 60,1/60,1 + app 60,1/59,8 fps (longtask 0/0).
5. Postfix **8/8 SẠCH, chuỗi sạch đề xuất 1 → 2** — tiếp tục theo dõi tái phát start_time=0.
6. **W1/DECODE: 0 ứng viên — gate mọi marker + chờ sạch bền dài trước postfix giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 300:** `round300-p2/{pan300{a,b,c,d,q1..q7}-results.json, analyze300-results.txt, max300-results.txt, clock300-results.txt, head300-analysis.{py,txt}, warmup300-results.txt, volkey300-preview-run{1..8}.json, volkey300-analyze-run{1..8}.txt, kfvol300-xcheck-results-run{1..4}.json, kfvol300-analyze-run{1..4}.txt, render300{-vk,-kfvol-xcheck}-results.json, probe300-{rvk,kfvol}.json, raf300-probe-results.json, profile300-results.json, tsc300.out, verify300-out.txt, ref299/}` (log stdout pan/volkey/kfvol mất theo reboot 16:15:26Z — xem §7) + `round300-p2-postfix/{measure300pf-ab-results-run{1..8}.json, measure300pf-ab-results.json, render300pf-mix-run{1..8}.log, render300pf-duck-results.json + -run.log, render300pf-1clip-results.json + -run.log, preview300pf-results.json + -run.log}`.
