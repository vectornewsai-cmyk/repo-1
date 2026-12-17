# PHASE9_ROUND302_P2_LIMITS — P2-302 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi 6→7 đề xuất, đồng hồ 4/44 trigger vẫn kích hoạt, vid head 2/4, kfvol max 0,0307 ≤0,0315, postfix 7/8 SẠCH start_time=0 TÁI PHÁT run3 nested, 0 ứng viên DECODE/W1 tự khai — kiểm birth/mtime đối chiếu cửa trước khi nộp)

Đợt 302 mở 20:35:51Z 14/12/2026 (03:35:51 +07 15/12); FREEZE 22:35Z; hạn cứng 23:35Z. Đo 21:13:50–21:51:34Z 14/12 (trước FREEZE), sau DECODE GO 21:13:31Z; postfix mix 8 run 21:46:06–21:49:40Z, duck/1clip/preview tới 21:51:34Z.
Nộp: .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường) trong CÙNG lệnh, trước redirect; log stdout ra /tmp/round302-p2(-postfix) rồi mới copy vào kit sau gate CLEAR. KHÔNG PUSH. Bài học P2_LIMITS-301: LIMITS soạn ở /tmp, chỉ copy vào hidden/docs sau gate CLEAR và kiểm birth/mtime trên đĩa đối chiếu cửa W1 trước khi tự khai 0 ứng viên.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 301 (§14.2 (i)+(q)):** tone ĐẠT max 0,050343 dB 0/56 bundle Dv4FYc5Y, chuỗi 6; VID 0/28 max 0,072011; vid head 2/4, chuỗi GIỮ 0; volkey 8/8 max 0,160; kfvol lệch thước xuôi: P2 max 0,0303 đạt, P4 run4 0,0327 vượt 0,0315 — chuỗi ≤0,0315 GIỮ 0 theo thước chặt; đồng hồ 5/44, trigger (f)-266 kích hoạt tiếp đợt mười một; postfix 6/8 BẨN start_time=0 tái phát run1+run8, chuỗi sạch 2 → 0; W1 vi phạm P2_LIMITS-301 birth trong cửa attempt1, chuỗi 0-vi-phạm 2 → 0. Việc P2-302 theo (q): tone bundle Dv4FYc5Y chuỗi 6 + đồng hồ 5/44 trigger kích hoạt + vid head 2/4 + kfvol lệch thước xuôi theo dõi + postfix 6/8 bẩn start_time=0 tái phát theo dõi + gate mọi đường marker, **không ghi LIMITS khi W1 sắp mở — kiểm birth/mtime đối chiếu cửa trước khi tự khai 0 ứng viên**.
- **Boot: ĐỔI hai lần so với neo 301 — boot 18:59:34Z / `5077fc1e-67ed-435b-a25a-80dbc626946a` khi đợt mở, rồi reboot 21:35:56Z / `22cd3e57-ba42-49ed-ae17-73e3f4181805` giữa volkey** (kiểm trực tiếp `uptime -s` + boot_id). Render/pan a–d/q1–q7 + volkey run1–run5 trên boot 5077fc1e; reboot giết volkey run6 lúc mới bắt đầu (chưa có kết quả — chạy lại run6 trọn trên boot mới, không chọn lọc), volkey run6–run8 + kfvol/probe/profile/postfix trên boot 22cd3e57. Log stdout render/pan/volkey run1–run5 trong /tmp mất theo reboot (kết quả JSON trong kit còn nguyên). Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B) suốt đợt: kiểm 20:36Z, poll DECODE/W1/bundle stdout 20:38–21:36Z (bundle không đổi, poller chết theo reboot 21:35:56Z), pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, profile bundle Dv4FYc5Y, P1 .done đã có trước 21:46Z mà bundle vẫn Dv4FYc5Y, kiểm lại sau đo 21:53Z vẫn cùng md5. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-302 (P3 thẩm quyền):** marker DECODE-MEASURING thấy từ poll 20:41:22Z, **GO 21:13:31Z** (dòng MARKER GO trong driver-302.log của P3, poll P2 thấy marker sạch 21:13:41Z). P2 setup/verify 20:37–20:38Z TRƯỚC marker; trong cửa DECODE chỉ poll stdout, không ghi file, không chạy nặng. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify302-out.txt ghi xong 20:38:19Z, trước marker ~3 phút; poller chỉ ghi stdout).
- **W1-302: marker W1-ACTIVE KHÔNG thấy trong poll stdout P2 (chu kỳ 45 s, 20:38–21:36Z) và gate-check CLEAR trước mọi lần ghi/chạy nặng tới lúc soạn LIMITS 21:53Z; P2 0 ứng viên tự khai, chờ kiểm birth/mtime LIMITS trên đĩa đối chiếu cửa W1 thật (T4 thẩm quyền) trước khi FINAL.** P2 KHÔNG chạy nặng/ghi file trong cửa W1 nào đã thấy — đo bắt đầu 21:13:50Z sau DECODE GO + gate CLEAR; postfix chỉ chạy 21:46:06Z (DECODE sạch bền ~33 phút từ GO). Watcher mọi run nặng: 0 watch-log. Số cửa/vi phạm do T4/T10/parent phán.
- **Kit:** `hidden_files/round302-p2/` + `round302-p2-postfix/`, clone từ kit 301, dữ kiện 301 → `ref301/` (53 file) + `ref301pf/` (23 file), rename digit-safe 301→302; `head302-analysis.py` sửa tay nhãn 301 (2/4) + ref301; GATE_MARKERS mọi script đo + gate302.sh + watch-flag302 đủ 26 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 301 thật (20:38:04Z, gate CLEAR, trước DECODE; dữ kiện 301 stage dưới tên 302 + khóa render r301→r302 + copy rvk301.wav→rvk302.wav chỉ để verify rồi dọn): (1) analyze tone 0,050 / vid 0,072, dropout thực [0,0,0,0] (thô [0,0,1,0]); (2) max tone 0,050343 / vid 0,072011 khớp từng số; (3) clock 5/44, diff +0,039; (4) volkey run4 v2 max 0,160; (5) kfvol run3 W1' v2 +0,0171/−0,0303; (6) head mean ct 301 = 0,382/0,292/0,320/0,636. Bằng chứng: `round302-p2/verify302-out.txt`.

## §1. Verdict — ĐO MỚI 302 (parent quyết FINAL ở §14.2-302)

- **Tone: ĐẠT — max 0,049290 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên 0,005710 dB (301: 0,004657). Max ở pass d, stereo-mp3-steps pan −0,5 L +0,049290; pass a/b/c/d max lần lượt 0,045753 / 0,046252 / 0,046555 / 0,049290 dB. Chuỗi đề xuất **6 → 7**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = max ngoài đầu 0,049290).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,062606 dB** (pass b, +0,0 R) — biên 0,057394 dB (rộng hơn 301: 0,072011). VID gồm đầu = 0,135452 dB (pass c cửa sổ đầu; 1/32 vượt gồm đầu: c −0,135452; a −0,014072 / b −0,076503 / d +0,028177 trong 0,12 gồm đầu).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GIỮ 0** (301: 2/4). Head a **−0,014 (sạch)** / b −0,077 / c −0,135 / d **+0,028 (sạch)** dB (ngưỡng sạch 0,05). Mean ct đầu 0,638/0,365/0,310/0,473 s — pass sạch nhất a mean ct cao nhất, pass bẩn nhất c mean ct thấp nhất — lag-ct đúng chiều ở cực trị. Warmup 349/356/207/189, load1 đầu pass 1,29/1,91/5,24/5,58. Dropout thực [0,0,0,0] (thô [0,0,2,0]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,159 dB** (run4). Lag-fit 37–39 ms, residual 0,025–0,043 dB. `probe302-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT ngưỡng 0,049 dB, max 0,0307 dB** (run3 R −0,0307) — **≤ ngưỡng chuỗi 0,0315 ngay trên thước P2, chuỗi đề xuất 0 → 1 nếu thước chặt P4 cũng đạt** (P4 recon phán; 301 lệch thước xuôi, 300 lệch thước ngược). `probe302-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 39.** Max 0,1670 dB (run4 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 4/44 case ≥0,90×** (301: 5/44) — rAF trung bình pass 30,7–60,1 fps, warmup 167–356. **Trigger (f)-266 KÍCH HOẠT TIẾP** (4/44 ≤ 5/44) đợt thứ mười hai liên tiếp. Diff trung bình +0,044 (min −0,048 / max +0,147). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết). 4 case đạt đều ở pass a (load1 1,29, rAF 60,1 fps); b–d/q1–q7 đều 0/4.
- **Probe rAF: 60,1 fps idle / 60,0 fps loaded** (602/600 frame, gap max 16,8/33,2 ms, load1 3,24 lúc 21:44Z). **Profile app: 60,0 idle / 53,1 loaded fps, longtask 0/0** (bundle Dv4FYc5Y, load1 2,38).
- **Postfix: 7/8 SẠCH — chuỗi sạch GIỮ 0. Bất thường start_time=0 TÁI PHÁT: run3 nested240 start_time=0 (flat 0,978)** — run3 flat≠nested (wav nested `5fc2ecd2` vs flat `9247185e`, mp4 nested `af1e35a4` vs flat `6318429b`); run1/2/4–8 flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, start_time 0,978 hai phía); bản s sạch cả 8 run (`63f9fad3`/`999499c0`). Không đo lại chọn lọc. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295–301); preview đa-lá max |Δ| aligned 0,0147 dB (ref nested run8 start_time 0,978).
- **tsc: exit 0** (21:53Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1** (chờ kiểm birth/mtime đối chiếu cửa W1 thật — T4/T10/parent phán FINAL).

## §2. Tone / VID / vid head (render 21:13:50Z; pan a–d 21:14:01–21:17:31Z; q1–q7 21:17:36–21:24:48Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,049290 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,045753 (mp3 −0,5 L) | 1,29 | 349 |
| b | 0,046252 (mp3 −0,5 L) | 1,91 | 356 |
| c | 0,046555 (mp3 −0,5 R) | 5,24 | 207 |
| d | **0,049290** (mp3 −0,5 L) | 5,58 | 189 |
Biên toàn đợt 0,005710 dB, rộng hơn biên 301 (0,004657). Chuỗi đề xuất 6 → 7. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,062606 dB, 0/28 ĐẠT
a 0,038245 (+0,0 R; gồm đầu 0,038245) / b **0,062606** (+0,0 R; gồm đầu 0,076503) / c 0,052243 (+0,0 R; gồm đầu 0,135452) / d 0,016863 (−0,5 L; gồm đầu 0,028177) (max ngoài đầu từng pass). Biên 0,057394 dB — rộng lại so với 301 (0,047394).

### §2.3 Vid head — 2/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều ở cực trị
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,014** | 0,638 | 349 |
| b | −0,077 | 0,365 | 356 |
| c | −0,135 | 0,310 | 207 |
| d | **+0,028** | 0,473 | 189 |
Hai pass sạch (301: 2/4, cùng a/d sạch) nhưng chưa 4/4. a mean ct cao nhất + head sạch nhất; c mean ct thấp nhất + head bẩn nhất — cùng chiều lag-ct. Dropout thực **[0,0,0,0]** (thô [0,0,2,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 max 0,0307 ≤0,0315 (volkey 21:25:08–21:42:36Z, reboot 21:35:56Z giết run6 lần đầu, run6 chạy lại trọn; kfvol 21:42:49–21:44:54Z)
Volkey v2 max từng run: 0,151 / 0,141 / 0,143 / **0,159** / 0,145 / 0,154 / 0,157 / 0,147 dB — **8/8 ĐẠT**. Lag-fit 37–39 ms; residual 0,025–0,043 dB. `probe302-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0219/−0,0252; run2 +0,0181/−0,0292; run3 +0,0151/**−0,0307**; run4 +0,0160/−0,0205 — **4/4 ĐẠT ngưỡng 0,049, max 0,0307 ≤ 0,0315, chuỗi ≤0,0315 đề xuất 0 → 1** (thước chặt P4 phán). W1-head v2 max 0,1670 (run4) — **không spike đợt 39**. Ramp R1 dL/dR: +0,1227/−0,0842; +0,0871/−0,1192; +0,1631/−0,0410; −0,0518/−0,2445.

## §4. Đồng hồ — 4/44, trigger (f)-266 kích hoạt tiếp đợt mười hai (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 4/4 | 349 | 60,1 | +0,010 |
| b | 0/4 | 356 | 34,6 | +0,051 |
| c | 0/4 | 207 | 35,3 | −0,017 |
| d | 0/4 | 189 | 34,7 | −0,008 |
| q1 | 0/4 | 167 | 32,1 | +0,032 |
| q2 | 0/4 | 223 | 35,3 | +0,049 |
| q3 | 0/4 | 207 | 34,2 | +0,129 |
| q4 | 0/4 | 192 | 37,0 | +0,125 |
| q5 | 0/4 | 197 | 31,6 | +0,059 |
| q6 | 0/4 | 176 | 36,1 | +0,023 |
| q7 | 0/4 | 183 | 30,7 | +0,026 |
Tổng **4/44** (301: 5/44); diff toàn đợt **+0,044** (min −0,048 / max +0,147). Chuẩn (ii) GIỮ NGUYÊN. 4 case đạt đều ở pass a.
Probe rAF (21:44Z, load1 3,24): idle **60,1** / loaded **60,0 fps**, gap max 16,8/33,2 ms. Profile app (21:45Z, load1 2,38, Dv4FYc5Y): **60,0 idle / 53,1 loaded, longtask 0/0**.

## §5. Postfix — 7/8 SẠCH, start_time=0 tái phát run3 nested (mix 8 run 21:46:06–21:49:40Z; duck/1clip/preview 21:50:24–21:51:34Z)
Run1/2/4–8 flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, bản s sạch cả 8 run); **run3 nested240 start_time=0** — bất thường start_time=0 của 295/298/301 TÁI PHÁT, **chuỗi sạch GIỮ 0**. render.js không đổi `fac778ec`. Postfix chạy khi DECODE sạch bền ~33 phút từ GO và chưa thấy marker W1 nào tới lúc đó, gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0147 dB**.

## §6. Render đối chiếu + tsc
Render 21:13:50Z: RMS khớp 263–301 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker thấy 20:41:22Z → GO 21:13:31Z (driver P3; poll P2 thấy sạch 21:13:41Z); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai:** marker W1-ACTIVE không thấy trong poll stdout P2 20:38–21:36Z (chu kỳ 45 s), gate CLEAR trước mọi ghi/chạy nặng sau đó tới 21:53Z; LIMITS soạn ở /tmp và chỉ copy vào hidden/docs sau gate CLEAR, kiểm birth/mtime trên đĩa đối chiếu cửa W1 thật trước khi tự khai FINAL (bài học P2_LIMITS-301). Đo bắt đầu 21:13:50Z sau DECODE GO + gate CLEAR, postfix 21:46:06Z khi DECODE sạch bền ~33 phút; watcher mọi run nặng 0 watch-log. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
Boot đổi 18:59:34Z (trước đợt mở) + reboot 21:35:56Z (giữa volkey run6 — run6 chạy lại trọn trên boot mới; log stdout render/pan/volkey run1–run5 trong /tmp mất theo reboot, kết quả JSON còn nguyên). Đã nộp .done lúc P2 đóng: P1, P3, T01, T1, T2, T5, T56, T7, T9 (9 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 301 (§0). Thiếu sót trung thực: (1) **Postfix 7/8, start_time=0 tái phát run3 (nested)** — chuỗi sạch GIỮ 0. (2) **Đồng hồ 4/44, trigger kích hoạt tiếp đợt mười hai** — kém hơn 5/44 của 301, vẫn ≤5/44, chuẩn (ii) vẫn xa; chỉ pass a đạt 4/4. (3) **Vid head 2/4** — chuỗi 4/4 GIỮ 0. (4) Tone ĐẠT chuỗi 6→7 đề xuất, biên 0,005710 dB. (5) Kfvol thước P2 max 0,0307 ≤0,0315 — chuỗi đề xuất 0 → 1 chờ thước chặt P4. (6) Reboot 21:35:56Z làm mất log stdout render/pan/volkey run1–run5 trong /tmp và giết volkey run6 lần đầu; kết quả JSON + run6 chạy lại trọn là bằng chứng nộp.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 303 (parent quyết FINAL ở §14.2-302)
1. Tone chuỗi **6 → 7** (max 0,049290, 0/56, bundle Dv4FYc5Y không flip; biên 0,005710).
2. VID 0,062606 (0/28). Vid head 2/4, chuỗi **GIỮ 0**; lag-ct đúng chiều ở cực trị.
3. Volkey 8/8 max 0,159. Kfvol thước P2 4/4 max 0,0307 ≤0,0315, chuỗi ≤0,0315 **đề xuất 0 → 1** (thước chặt P4 phán). W1-head không spike đợt 39.
4. Đồng hồ **4/44, trigger (f)-266 kích hoạt tiếp đợt mười hai**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,044; probe 60,1/60,0 + app 60,0/53,1 fps (longtask 0/0).
5. Postfix **7/8 SẠCH, start_time=0 tái phát run3 nested, chuỗi sạch GIỮ 0** — tiếp tục theo dõi tái phát start_time=0.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 + chờ sạch bền dài trước postfix giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 302:** `round302-p2/{pan302{a,b,c,d,q1..q7}-results.json, analyze302-results.txt, max302-results.txt, clock302-results.txt, head302-analysis.{py,txt}, warmup302-results.txt, volkey302-preview-run{1..8}.json, volkey302-analyze-run{1..8}.txt, kfvol302-xcheck-results-run{1..4}.json, kfvol302-analyze-run{1..4}.txt, render302{-vk,-kfvol-xcheck}-results.json, probe302-{rvk,kfvol}.json, raf302-probe-results.json, profile302-results.json, tsc302.out, verify302-out.txt, ref301/}` (log stdout render/pan/volkey run1–run5 mất theo reboot 21:35:56Z — xem §7) + `round302-p2-postfix/{measure302pf-ab-results-run{1..8}.json, measure302pf-ab-results.json, render302pf-mix-run{1..8}.log, render302pf-duck-results.json + -run.log, render302pf-1clip-results.json + -run.log, preview302pf-results.json + -run.log}`.
