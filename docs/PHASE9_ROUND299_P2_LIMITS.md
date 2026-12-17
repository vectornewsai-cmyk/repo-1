# PHASE9_ROUND299_P2_LIMITS — P2-299 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi 3→4 đề xuất, đồng hồ 2/44, vid head 1/4, postfix 8/8 SẠCH, 0 ứng viên DECODE/W1)

Đợt 299 mở 11:35:51Z 14/12/2026 (18:35:51 +07); FREEZE 13:35Z; hạn cứng 14:35Z. Đo 12:33:09–13:09:54Z 14/12 (trước FREEZE), sau DECODE GO 12:19:08Z và sau khi cả 3 cửa W1 đóng (cuối 12:31:29Z); postfix mix trọn 8 run 13:05:22–13:07:26Z, sau khi T4 đã nộp .done và W1 sạch bền >30 phút.
Nộp: .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường: repo-1/hidden_files//tmp × {DECODE,W1}×{ACTIVE,MEASURING} + repo-1/hidden_files + hidden_files/round299-t4 + repo-1/round299-t4 + hidden_files/round299-p3) trong CÙNG lệnh, trước redirect, và kiểm lại ngay trước ghi dài; log stdout ra /tmp/round299-p2(-postfix) rồi mới copy vào kit sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 298 (§14.2 (i)+(q)):** tone ĐẠT max 0,047100 dB 0/56 bundle Dv4FYc5Y, chuỗi 3; VID 0/28 max 0,062806; vid head 1/4, chuỗi GIỮ 0; volkey 8/8 max 0,163; kfvol hai thước cùng đạt, P2 max 0,0298, chuỗi ≤0,0315 = 3; đồng hồ 0/44, trigger (f)-266 kích hoạt tiếp đợt tám; postfix 7/8 BẨN run8 flat start_time=0, chuỗi sạch 0; F-298-P2-1 hai ứng viên W1, chuỗi 0-vi-phạm 2 → 0. Việc P2-299 theo (q): tone bundle Dv4FYc5Y chuỗi 3 + đồng hồ 0/44 trigger kích hoạt + vid head 1/4 + kfvol + postfix theo dõi tái phát start_time=0 + gate mọi đường marker, cân nhắc chờ sạch bền dài hơn trước postfix và không ghi trong cửa W1.
- **Boot: ĐỔI hai lần quanh đợt mở — 11:35:01Z / `716b1899-9988-4fd2-88d1-9bab6ff0ea8d` (50 s trước khi đợt mở), rồi reboot 11:43:35Z / `2675acc6-16c3-45bf-9afe-d6b84b92c104`** (kiểm trực tiếp `uptime -s` + boot_id; reboot thứ hai giết poller stdout của P2, không process redirect-file nào của P2 sống qua reboot). Mọi số đo P2 trên boot 2675acc6; kiểm lại 13:09Z vẫn cùng boot_id, không reboot nào trong cửa đo của P2. Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt: kiểm 11:38Z, poll DECODE/W1/bundle stdout 11:39–12:32Z (bundle vắng thoáng qua một poll 11:40:32Z rồi trở lại cùng tên/md5), pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, P1 .done đã có trước 13:05Z mà bundle vẫn Dv4FYc5Y, kiểm lại sau đo 13:09Z vẫn cùng md5. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-299 (P3 thẩm quyền):** marker DECODE-MEASURING (4 đường) thấy từ poll 11:44:02Z; reboot 11:43:35Z làm mất đường /tmp, marker trở lại 11:45:02Z; driver P3 đặt lại 11:48:23Z (driver-299.log: "MARKER DECODE-MEASURING DAT"), **GO 12:19:08Z** (driver-299.log: "MARKER DECODE-MEASURING GO (trap, driver-299 ket thuc/bi kill)"; normal-d xong 12:18Z). P2 setup/verify 11:37:27–11:38:55Z TRƯỚC marker; trong cửa DECODE chỉ poll stdout, không ghi file, không chạy nặng. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify299-out.txt ghi xong + staged dọn 11:38:55Z, trước marker ~5 phút; poller chỉ ghi stdout và chết theo reboot 11:43:35Z).
- **W1-299: CÓ 3 cửa thật, P2 0 ứng viên:** attempt1 đóng trước 12:20:36Z (marker đã UP khi P2 kiểm ngay sau DECODE GO), attempt2 marker 12:24Z → đóng 12:27:48Z, attempt3 marker lên 12:28:47Z → đóng 12:31:29Z (chain-t4.log). P2 KHÔNG chạy nặng/ghi file trong cả 3 cửa — chỉ poll stdout; đo bắt đầu 12:33:09Z sau sạch bền ~100 s và kiểm gate CLEAR; postfix chỉ chạy 13:05:22Z, sau khi T4 .done đã có và W1 sạch bền >30 phút (bài học F-298-P2-1). Watcher mọi run nặng: 0 watch-log. Số cửa/vi phạm do T4/T10/parent phán.
- **Kit:** `hidden_files/round299-p2/` + `round299-p2-postfix/`, clone từ kit 298, dữ kiện 298 → `ref298/` (86 file sau khi loại 2 trace zip) + `ref298pf/` (26 file), loại ref297/ref297pf, rename digit-safe 298→299 (34 file, sed 33 file code 427 chỗ — khớp mẫu setup 298); `head299-analysis.py` sửa tay nhãn 298 (1/4) + ref298; GATE_MARKERS mọi script đo + gate299.sh + watch-flag299 đủ 26 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 298 thật (11:38:25Z, gate CLEAR, trước DECODE; dữ kiện 298 stage dưới tên 299 + khóa render r298→r299 + copy rvk298.wav→rvk299.wav chỉ để verify rồi dọn): (1) analyze tone 0,047 / vid 0,063, dropout thực [0,0,0,0] (thô [1,0,1,0]); (2) max tone 0,047100 / vid 0,062806 khớp từng số; (3) clock 0/44, diff +0,053; (4) volkey run5 v2 max 0,158; (5) kfvol run2 W1' v2 +0,0175/−0,0293; (6) head mean ct 298 = 0,288/0,429/0,298/0,293. Bằng chứng: `round299-p2/verify299-out.txt`.

## §1. Verdict — ĐO MỚI 299 (parent quyết FINAL ở §14.2-299)

- **Tone: ĐẠT — max 0,046590 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên 0,008410 dB (rộng hơn biên 298: 0,007900). Max ở pass a, stereo-mp3-steps pan −0,5 L +0,046590; pass b/c/d max lần lượt 0,045542 / 0,045300 / 0,045942 dB. Chuỗi đề xuất **3 → 4**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = max ngoài đầu 0,046590 — cửa sổ đầu tone sạch cả 4 pass đợt này).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,072305 dB** (pass a, +0,5 R) — biên 0,047695 dB (hẹp hơn 298: 0,062806). VID gồm đầu = 0,186682 dB (pass c cửa sổ đầu; 3/32 vượt gồm đầu: a −0,151132, c −0,186682, d −0,120738; chỉ b +0,017397 đạt gồm đầu).
- **Vid head: 1/4 SẠCH — chuỗi 4/4 GIỮ 0** (298: 1/4). Head a −0,151 / b **+0,017 (sạch)** / c −0,187 / d −0,121 dB (ngưỡng sạch 0,05). Mean ct đầu 0,295/0,472/0,316/0,301 s — pass b mean ct cao nhất hẳn và là pass sạch duy nhất — lag-ct đúng chiều ở cực trị trên, lặp lại đúng mẫu 298. Warmup 216/220/211/216, load1 đầu pass 0,90/6,62/6,61/10,91. Dropout thực [0,0,0,0] (thô [1,0,0,1]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,166 dB** (run6). Lag-fit 36–39 ms, residual 0,018–0,039 dB. `probe299-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0272 dB** (run4 R −0,0272) — **≤ ngưỡng chuỗi 0,0315, chuỗi đề xuất 3 → 4** (P4 recon thước chặt phán). `probe299-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 36.** Max 0,1520 dB (run4 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 2/44 case ≥0,90×** (298: 0/44) — rAF trung bình pass 30,2–53,6 fps, warmup 175–295. **Trigger (f)-266 KÍCH HOẠT TIẾP** (2/44 ≤ 5/44) đợt thứ chín liên tiếp. Diff trung bình +0,052 (min −0,004 / max +0,113). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 60,1 fps idle / 60,1 fps loaded** (601/602 frame, gap max 16,8/16,8 ms, load1 1,03 lúc 13:08Z). **Profile app: 60,1 idle / 60,0 loaded fps, longtask 0/0** (bundle Dv4FYc5Y, load1 1,50).
- **Postfix: 8/8 SẠCH — chuỗi sạch đề xuất 0 → 1.** Cả 8 run flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía cả 8 run) — bất thường start_time=0 của 295/298 KHÔNG tái phát đợt này. Không đo lại chọn lọc. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295–298); preview đa-lá max |Δ| aligned 0,0138 dB, warmup 325 frame.
- **tsc: exit 0** (13:09Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1.**

## §2. Tone / VID / vid head (render 12:33:09Z; pan a–d 12:33:42–12:37:54Z; q1–q7 12:38:02–12:45:27Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,046590 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **0,046590** (mp3 −0,5 L) | 0,90 | 216 |
| b | 0,045542 (mp3 −0,5 R) | 6,62 | 220 |
| c | 0,045300 (wav −0,5 R) | 6,61 | 211 |
| d | 0,045942 (mp3 −0,5 R) | 10,91 | 216 |
Biên toàn đợt 0,008410 dB, rộng hơn biên 298 (0,007900). Chuỗi đề xuất 3 → 4. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,072305 dB, 0/28 ĐẠT
a **0,072305** (+0,5 R; gồm đầu 0,151132) / b 0,032096 (+0,5 L; gồm đầu 0,032096) / c 0,060365 (+0,0 L; gồm đầu 0,186682) / d 0,067551 (+0,5 R; gồm đầu 0,120738) (max ngoài đầu từng pass). Biên 0,047695 dB — hẹp lại so với 298 (0,057194) nhưng còn xa ngưỡng.

### §2.3 Vid head — 1/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều ở cực trị trên
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | −0,151 | 0,295 | 216 |
| b | **+0,017** | 0,472 | 220 |
| c | −0,187 | 0,316 | 211 |
| d | −0,121 | 0,301 | 216 |
Một pass sạch (298: 1/4, cũng pass b). b mean ct cao nhất hẳn (0,472) + head sạch duy nhất — cùng chiều lag-ct; a/c/d mean ct ~0,30 và head bẩn −0,12…−0,19 (bẩn hơn 298). Dropout thực **[0,0,0,0]** (thô [1,0,0,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4, chuỗi ≤0,0315 tính 3→4 (volkey 12:46:26–13:02:54Z; kfvol 13:02:59–13:04:51Z)
Volkey v2 max từng run: 0,140 / 0,155 / 0,149 / 0,149 / 0,154 / **0,166** / 0,163 / 0,160 dB — **8/8 ĐẠT**. Lag-fit 36–39 ms; residual 0,018–0,039 dB. `probe299-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0186/−0,0237; run2 +0,0179/−0,0268; run3 +0,0213/−0,0251; run4 +0,0188/**−0,0272** — **4/4 ĐẠT ngưỡng 0,049, max 0,0272 ≤ 0,0315, chuỗi P2 3→4 đề xuất** (P4 recon thước chặt). W1-head v2 max 0,1520 (run4) — **không spike đợt 36**. Ramp R1 dL/dR: −0,0390/−0,2361; +0,0968/−0,1118; +0,0019/−0,1863; −0,0503/−0,2458.

## §4. Đồng hồ — 2/44, trigger (f)-266 kích hoạt tiếp đợt chín (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 216 | 34,1 | +0,045 |
| b | 1/4 | 220 | 53,6 | +0,062 |
| c | 0/4 | 211 | 36,2 | +0,089 |
| d | 0/4 | 216 | 33,3 | +0,069 |
| q1 | 0/4 | 180 | 30,2 | +0,012 |
| q2 | 0/4 | 177 | 30,7 | +0,037 |
| q3 | 0/4 | 175 | 31,6 | +0,026 |
| q4 | 1/4 | 206 | 47,9 | +0,044 |
| q5 | 0/4 | 230 | 39,1 | +0,093 |
| q6 | 0/4 | 206 | 36,9 | +0,081 |
| q7 | 0/4 | 295 | 33,0 | +0,015 |
Tổng **2/44** (b stereo-mp3-steps 0,99×; q4 vid-mp4-steps-long 0,91×); diff toàn đợt **+0,052** (min −0,004 / max +0,113). Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (13:08Z, load1 1,03): idle **60,1** / loaded **60,1 fps**, gap max 16,8/16,8 ms. Profile app (13:08Z, load1 1,50, Dv4FYc5Y): **60,1 idle / 60,0 loaded, longtask 0/0**.

## §5. Postfix — 8/8 SẠCH (mix trọn 8 run 13:05:22–13:07:26Z; duck/1clip/preview 13:07:31–13:08:07Z)
Cả 8 run flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, bản s sạch cả 8 run) — **chuỗi sạch đề xuất 0 → 1**; bất thường start_time=0 của 295/298 không tái phát. render.js không đổi `fac778ec`. Postfix chạy sau khi T4 .done đã có + W1 sạch bền >30 phút, gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0138 dB**; warmup-throwaway 325 frame; raw 2,9164 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 12:33:09Z: RMS khớp 263–298 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker thấy 11:44:02Z → reboot 11:43:35Z làm mất đường /tmp → driver P3 đặt lại 11:48:23Z → GO 12:19:08Z (trap); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên:** 3 cửa thật (attempt1 đóng trước 12:20:36Z; attempt2 12:24–12:27:48Z; attempt3 12:28:47–12:31:29Z) — P2 chỉ poll stdout trong cả 3 cửa, đo bắt đầu 12:33:09Z sau sạch bền + gate CLEAR, postfix 13:05:22Z sau T4 .done + sạch bền >30 phút; watcher mọi run nặng 0 watch-log. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
Boot đổi 11:35:01Z (trước đợt mở) + reboot 11:43:35Z (trong cửa DECODE, trước mọi số đo P2); không reboot trong cửa đo P2. Đã nộp .done lúc P2 đóng: P1, P3, T01, T1, T2, T4, T5, T7, T8, T56 (10 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 298 (§0). Thiếu sót trung thực: (1) **Đồng hồ 2/44, trigger kích hoạt tiếp đợt chín** — khá hơn 0/44 của 298 nhưng chuẩn (ii) vẫn xa dù probe/profile 60 fps. (2) **Vid head 1/4** — giữ nguyên 298 (cũng pass b sạch), chuỗi 4/4 GIỮ 0; head a/c/d bẩn hơn 298. (3) **VID gồm đầu 3/32 vượt** (298: 1/32), max gồm đầu 0,186682. (4) Tone ĐẠT chuỗi 3→4 đề xuất, biên 0,008410 dB. (5) Postfix 8/8 sạch, chuỗi đề xuất 0 → 1 — start_time=0 không tái phát đợt này nhưng mới 1 đợt sạch sau 298 bẩn, chưa đủ kết luận hết hẳn.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 300 (parent quyết FINAL ở §14.2-299)
1. Tone chuỗi **3 → 4** (max 0,046590, 0/56, bundle Dv4FYc5Y không flip).
2. VID 0,072305 (0/28). Vid head 1/4, chuỗi **GIỮ 0**; lag-ct đúng chiều ở cực trị trên.
3. Volkey 8/8 max 0,166. Kfvol thước P2 4/4 max 0,0272, chuỗi ≤0,0315 **3 → 4 theo P2** (thước chặt P4 phán). W1-head không spike đợt 36.
4. Đồng hồ **2/44, trigger (f)-266 kích hoạt tiếp đợt chín**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,052; probe 60,1/60,1 + app 60,1/60,0 fps (longtask 0/0).
5. Postfix **8/8 SẠCH, chuỗi sạch đề xuất 0 → 1** — tiếp tục theo dõi tái phát start_time=0.
6. **W1/DECODE: 0 ứng viên — gate mọi marker + chờ T4 .done/sạch bền dài trước postfix giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 299:** `round299-p2/{pan299{a,b,c,d,q1..q7}-results.json + -run.log, analyze299-results.txt, max299-results.txt, clock299-results.txt, head299-analysis.{py,txt}, warmup299-results.txt, volkey299-preview-run{1..8}.json, volkey299-analyze-run{1..8}.txt, volkey299-run{1..8}.out, kfvol299-xcheck-results-run{1..4}.json, kfvol299-analyze-run{1..4}.txt, kfvol299-run{1..4}.out, render299{-vk,-kfvol-xcheck}-results.json + -run.log, probe299-{rvk,kfvol}.json, raf299-probe-results.json + -run.log, profile299-results.json + -run.log, tsc299.out, verify299-out.txt, ref298/}` + `round299-p2-postfix/{measure299pf-ab-results-run{1..8}.json, measure299pf-ab-results.json, render299pf-mix-run{1..8}.log, render299pf-duck-results.json + -run.log, render299pf-1clip-results.json + -run.log, preview299pf-results.json + -run.log}`.
