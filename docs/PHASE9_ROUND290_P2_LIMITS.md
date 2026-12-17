# PHASE9_ROUND290_P2_LIMITS — P2-290 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, khe sau DECODE GO, W1 0 cửa)

Đợt 290 mở 05:35:51Z 13/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy render gate-check `|| exit 1` MỌI đường marker DECODE/W1 (/tmp + hidden_files + repo-1 + repo-1/round290-t4 + hidden_files/round290-t4 + round290-p3) trong CÙNG lệnh, trước redirect (bài học F-289-P2-1). KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 289 (aggregate §8 + §14.2 (i),(o),(q)):** tone ĐẠT max 0,048245 dB bundle Dv4FYc5Y, chuỗi 43, biên 0,006755; VID 0/28 max 0,060334; vid head 2/4 (a −0,087, d −0,288), chuỗi 4/4 GIỮ 0, lag-ct đúng 3/4 (c ngoại lệ ngưỡng); volkey 8/8 max 0,164; kfvol 4/4 hai thước max P2 0,0302/P4 0,0299, chuỗi ≤0,0315 dB 5→6; đồng hồ 3/44, trigger (f)-266 đợt 15; postfix 7/8 bất thường quay lại, chuỗi sạch 2→0; W1 1 cửa có vi phạm F-289-P2-1, chuỗi 0-vi-phạm 1→0, suppressed 179; DECODE GIỮ 303; (q) parent-289 = 111.
- **Boot: ĐỔI 2 lần.** Trước đợt mở: **05:32:39Z / `8342a40f-2f18-4727-a2e5-d5da3771fc1c`** (kiểm trực tiếp 05:36Z; số thứ tự T01/T2/parent phán, T4 ghi khả năng #287→#288). **Reboot cuối đợt 07:11:12Z / `60392758-ac92-4867-b7c0-26ea4b55e695`** giữa volkey run7 (attempt đầu chết, /tmp bị wipe; run7/8 đo lại sau reboot). Toàn bộ đo còn lại trên boot 8342a40f.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (1.863.604 B, md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt, poll 30 s từ 05:37:58Z không đổi; pan JSON ghi `bundleName=index-Dv4FYc5Y.js` cả 11 pass. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-290 (P3 thẩm quyền):** marker lên giữa 05:40:29–05:40:59Z (/tmp + hidden_files + repo-1, poll 30 s); **GO: marker dọn giữa 06:17:04–06:17:34Z** (T4 ghi GO 06:17:30Z). P2 KHÔNG đo/ghi kit/repo trong cửa DECODE (setup/verify 05:37–05:40:16Z trước marker; trong cửa chỉ poll stdout, không ghi file).
- **W1-290: 0 CỬA THẬT** (T4 LIMITS xác nhận: 0 attempt, marker W1 không từng đặt; poll P2 05:37–07:10Z không thấy marker W1 lần nào). P2 chờ tới 06:50Z (33 phút sau DECODE GO, blocker vite/clicktest của lane khác) rồi mới đo để kịp FREEZE — mọi run gate-check `|| exit 1` mọi marker trước redirect + watcher flag; **0 watch-log nào sinh** (/tmp/round290-p2 trống suốt; sau reboot watcher run7/8 cũng 0 log). **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE đợt này** — bài học F-289-P2-1 đã áp dụng (gate mọi đường, không chỉ /tmp).
- **Kit:** `hidden_files/round290-p2/` + `round290-p2-postfix/`, copy từ kit 289, dữ kiện 289 → `ref289/` (81 file) + `ref289pf/` (23 file), loại ref288/ref288pf + trace zip, rename digit-safe 289→290 (44 file, sed 33 file code 340 chỗ); `head290-analysis.py` sửa tay nhãn 289 (2/4) + ref289; bổ sung marker `repo-1/round290-t4/{W1-ACTIVE,DECODE-MEASURING}` vào gate290/watch-flag/wait + GATE_MARKERS mọi script đo.
- **Verification kit: KHỚP 6/6** trên dữ kiện 289 thật (05:37Z, gate CLEAR, trước DECODE; dữ kiện 289 stage dưới tên 290 rồi dọn, khóa r289→r290): (1) analyze tone 0,048 / vid 0,060, dropout thực [0,0,0,0], head gom 0,263/0,288; (2) max tone 0,048245 / vid 0,060334 khớp từng số; (3) clock 3/44, diff +0,043; (4) volkey run2 v2 max 0,096; (5) kfvol run2 W1' v2 +0,0184/−0,0292, W1-head v2 −0,1663/−0,1522; (6) head mean ct 289 = 0,316/0,383/0,340/0,271. Bằng chứng: `round290-p2/verify290-out.txt` 31.881 B, 0 traceback. `volkey290-gains.json` md5 `ccfe9470…` khớp 289.

## §1. Verdict — ĐO MỚI 290 (parent quyết FINAL ở §14.2-290)

- **Tone: ĐẠT — max 0,046009 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip). Chuỗi đề xuất **43 → 44**. Biên 0,008991 dB (289: 0,006755 — rộng tiếp). Tone gồm cửa sổ đầu = 0,046009 dB (không còn head bẩn).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,030162 dB** (pass b, +1,0 R) — thấp hơn hẳn 289 (0,060334), biên 0,089838 dB. VID gồm đầu = 0,030162 dB.
- **Vid head: 4/4 SẠCH — chuỗi 4/4 đề xuất 0 → 1.** Head a −0,014 / b −0,014 / c −0,010 / d −0,012 dB (ngưỡng sạch 0,05). Mean ct đầu 0,685/0,688/0,698/0,687 s (289: 0,271–0,383) — **cơ chế lag-ct dự đoán đúng 4/4**: mean ct ≳0,37 s cả 4 pass, cả 4 sạch; ngoại lệ c đợt 289 không tái diễn ở vùng ct cao. Warmup 360 frame cả 4 pass (289: 183–213), rAF ~60 fps — máy yên khi đo.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,164 dB** (run7 đo lại sau reboot) — bằng 289 (0,161–0,164 cả 8 run, rất ổn định). Lag-fit 36–37 ms, residual 0,016–0,022 dB.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0291 dB** (run2 R). Cả 4 ≤0,0315 theo thước P2 — chuỗi ≤0,0315 **6 → 7 theo thước P2** (P4 recon phán thước P4). `probe290-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 27.** Max 0,1657 dB (run1 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: ĐẠT chuẩn (ii) — 44/44 case ≥0,90×** (289: 3/44) — cả 11 pass 4/4, rAF trung bình pass 59,2–60,2 fps, warmup 358–361 cả 11 pass. **Trigger (f)-266 KHÔNG kích hoạt đợt này** (44/44 > 5/44) sau 15 đợt liên tiếp trong vùng trigger. Diff trung bình −0,000 (min −0,057 / max +0,010). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất 0 → 1 (parent quyết).
- **Probe rAF: 60,1 fps cả idle/loaded** (601/601 frame, gap max 16,8 ms, load1 1,74). **Profile app: 59,7 idle / 60,0 loaded fps, longtask idle 1 cái 94 ms / loaded 0** (bundle Dv4FYc5Y).
- **Postfix: 6/8 SẠCH — BẤT THƯỜNG TIẾP TỤC, đổi phía.** Run1+run2 **nested240 start_time=0** (flat240 0,978), nested wav/mp4 md5 `5fc2ecd2`/`af1e35a4` ≠ flat `9247185e`/`6318429b`; 6 run còn lại byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía, PSNR inf). Chuỗi sạch **GIỮ 0**. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 289); preview đa-lá max |Δ| aligned 0,0138 dB, warmup 327 frame.
- **tsc: exit 0** (~07:22Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE.**

## §2. Tone / VID / vid head (render 06:50:23Z; pan a–d 06:50:33–06:53:38Z; q1–q7 06:53:38–06:58:50Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,046009 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,045323 (mp3 −0,5 R) | 0,41 | 360 |
| b | 0,045263 (mp3 −0,5 L) | 0,37 | 360 |
| c | 0,044231 (mp3 −0,5 R) | 1,14 | 360 |
| d | **0,046009** (mp3 −0,5 L) | 0,89 | 360 |
Biên tới ngưỡng 0,008991 dB — rộng 3 đợt liên tiếp. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,030162 dB, 0/28 ĐẠT
a 0,029443 (+0,5 L) / b **0,030162** (+1,0 R) / c 0,026492 / d 0,029049 (max ngoài đầu từng pass). Biên 0,089838 dB.

### §2.3 Vid head — 4/4 SẠCH, chuỗi đề xuất 0→1; lag-ct đúng 4/4
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | −0,014 | 0,685 | 360 |
| b | −0,014 | 0,688 | 360 |
| c | −0,010 | 0,698 | 360 |
| d | −0,012 | 0,687 | 360 |
Cả 4 sạch, mean ct đều ≳0,37 s — khớp cơ chế lag-ct (289 c mean ct 0,340 vẫn sạch là ngoại lệ vùng biên; đợt này không pass nào ở vùng biên). Dropout thực **[0,0,0,0]** (thô [0,0,0,0] — lần đầu thô cũng 0); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 thước P2 (volkey 06:59:12–07:15:53Z, reboot 07:11:12Z giữa run7, run7/8 đo lại; kfvol 07:16:05–07:17:59Z)
Volkey v2 max từng run: 0,161 / 0,161 / 0,160 / 0,161 / 0,161 / 0,158 / **0,164** / 0,160 dB — **8/8 ĐẠT**. Lag-fit 36–37 ms; residual 0,016–0,022 dB. `probe290-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0168/−0,0288; run2 +0,0156/**−0,0291**; run3 +0,0182/−0,0247; run4 +0,0194/−0,0241 — **4/4 ĐẠT, max 0,0291 ≤0,0315, chuỗi P2 6→7**. W1-head v2 max 0,1657 (run1) — **không spike đợt 27**. Ramp R1: +0,0307/−0,1655; +0,1207/−0,0874; −0,0325/−0,2230; +0,0069/−0,1962.

## §4. Đồng hồ — 44/44 ĐẠT chuẩn (ii), trigger KHÔNG kích hoạt (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 4/4 | 360 | 60,2 | +0,001 |
| b | 4/4 | 360 | 60,2 | −0,001 |
| c | 4/4 | 360 | 60,0 | −0,000 |
| d | 4/4 | 360 | 60,1 | −0,001 |
| q1 | 4/4 | 359 | 59,9 | −0,000 |
| q2 | 4/4 | 359 | 60,1 | +0,002 |
| q3 | 4/4 | 360 | 60,0 | +0,002 |
| q4 | 4/4 | 361 | 60,1 | +0,001 |
| q5 | 4/4 | 361 | 60,2 | +0,000 |
| q6 | 4/4 | 358 | 59,2 | −0,009 |
| q7 | 4/4 | 359 | 60,1 | +0,002 |
Tổng **44/44**; diff toàn đợt **−0,000** (min −0,057 / max +0,010). Khác hẳn 289 (3/44, rAF 31,5–54,3, warmup 183–309): đợt này máy yên, rAF ~60 fps mọi pass, warmup ~360 — khớp cơ chế nhịp rAF từng phiên. Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (07:20Z, load1 1,74): idle/loaded đều **60,1 fps**, gap max 16,8 ms. Profile app (07:21Z, load1 1,26, Dv4FYc5Y): **59,7 idle (1 longtask 94 ms) / 60,0 loaded (0 longtask)**.

## §5. Postfix — 6/8 SẠCH, run1+run2 nested start_time=0 (mix1–8 07:18:07–07:19:57Z; duck/1clip/preview 07:20:03–07:20:46Z)
6/8 run flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, PSNR inf). **Run1+run2: nested240 start_time=0, flat240 0,978; nested wav `5fc2ecd2`/mp4 `af1e35a4` ≠ flat; flat240s/nested240s vẫn identical** — bất thường tiếp tục sau 289 (7/8, phía flat), đợt này 2/8 phía nested. **Chuỗi sạch GIỮ 0.** render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0138 dB**; warmup-throwaway 327 frame; raw 2,9164 dB (không phải verdict). Preview attempt đầu exit 2 (thiếu measure290pf-ab-results.json do đã rename run1–8) — copy run8 thành file gốc rồi chạy lại PASS, ghi rõ.

## §6. Render đối chiếu + tsc
Render 06:50:23Z: RMS khớp 263–289 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker ~05:40:59Z → GO ~06:17:34Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE; W1 0 cửa thật cả đợt (T4 xác nhận), P2 0 ứng viên** — gate mọi marker `|| exit 1` trước mọi run/redirect, 0 watch-log. Reboot trước đợt mở 05:32:39Z + reboot cuối đợt 07:11:12Z giữa volkey run7 (đo lại run7/8 sau reboot, kết quả khớp dải 6 run trước). Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T4, T56, T5, T7, T8, T9 (12 lane — P2 nộp cuối). P2 không phán thay luồng khác; recon P4 (nếu có) đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 289 (§0). Thiếu sót trung thực: (1) **Postfix bất thường 2/8** (nested start_time=0) — chuỗi sạch GIỮ 0, tần suất tăng so với 289 (1/8). (2) Reboot giữa volkey run7 — attempt đầu bỏ, đo lại sau reboot. (3) Đo bắt đầu 06:50Z khi W1 chưa mở (W1 cuối cùng 0 cửa) để kịp FREEZE — gate/watcher đầy đủ, 0 ứng viên, nhưng không phải khe sau W1 đóng như brief gốc vì cửa không tồn tại. (4) Profile idle có 1 longtask 94 ms (289: 0).
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head.

## §9. Đề xuất cho đợt 291 (parent quyết FINAL ở §14.2-290)
1. Tone chuỗi **43 → 44** (max 0,046009 bundle Dv4FYc5Y không flip, biên 0,008991).
2. VID 0,030162 (0/28). Vid head 4/4 sạch chuỗi **0 → 1**; lag-ct đúng 4/4 (mean ct 0,685–0,698).
3. Volkey 8/8 max 0,164. Kfvol thước P2 4/4 max 0,0291, chuỗi ≤0,0315 **6 → 7 theo P2**. W1-head không spike đợt 27.
4. Đồng hồ **44/44 ĐẠT chuẩn (ii)**, trigger (f)-266 không kích hoạt sau 15 đợt; diff −0,000; probe/app ~60 fps.
5. Postfix **6/8, chuỗi GIỮ 0** (run1+run2 nested start_time=0).
6. **W1: 0 cửa, P2 0 ứng viên — gate mọi marker giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 290:** `round290-p2/{pan290{a,b,c,d,q1..q7}-results.json + -run.log, analyze290-results.txt, max290-results.txt, clock290-results.txt, head290-analysis.{py,txt}, warmup290-results.txt, volkey290-preview-run{1..8}.json, volkey290-analyze-run{1..8}.txt, volkey290-run{1..8}.out, kfvol290-xcheck-results-run{1..4}.json, kfvol290-analyze-run{1..4}.txt, kfvol290-run{1..4}.out, render290{-vk,-kfvol-xcheck}-results.json + -run.log, probe290-{rvk,kfvol}.json, raf290-probe-results.json + -run.log, profile290-results.json + -run.log, tsc290.out, verify290-out.txt, ref289/}` + `round290-p2-postfix/{measure290pf-ab-results-run{1..8}.json, measure290pf-ab-results.json, render290pf-mix-run{1..8}.log, render290pf-duck-results.json + -run.log, render290pf-1clip-results.json + -run.log, preview290pf-results.json + -run.log}`.
