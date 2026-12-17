# PHASE9_ROUND289_P2_LIMITS — P2-289 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle MỚI Dv4FYc5Y, khe sau DECODE GO + W1 đóng)

Đợt 289 mở 02:35:51Z 13/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi gate-check trong CÙNG lệnh (từ sau sự cố §0: kiểm cả marker /tmp + hidden_files + repo-1 + round289-t4). KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 288 (aggregate §8 + §14.2 (i),(o),(q)):** tone ĐẠT max 0,051786 dB bundle DkcwVePQ, chuỗi 42, biên 0,003214; VID 0/28 max 0,078468; vid head 2/4 (c −0,132, d −0,088), chuỗi 4/4 GIỮ 0, lag-ct dự đoán đúng cả 4 đợt thứ hai; volkey 8/8 max 0,161; kfvol 4/4 hai thước max P2 0,0283/P4 0,0300, chuỗi ≤0,0315 dB 4→5; đồng hồ 0/44, trigger (f)-266 đợt 14; postfix SẠCH 8/8 đợt hai, chuỗi 1→2; W1 0 cửa 0 vi phạm, suppressed GIỮ 152, chuỗi 0-vi-phạm GIỮ 1; DECODE GIỮ 303; (q) parent-288 = 109.
- **Boot: ĐỔI 2 lần.** Mở đợt: 02:34:52Z / `7af61380` (brief). Reboot giữa đợt **03:25:31Z / `f2190a67-2e7b-4a26-a46e-33a72198d70c`** (kiểm trực tiếp sau khi exec bị service restart; /tmp bị wipe). Số thứ tự do T01/T2/parent phán. Toàn bộ đo P2 sau reboot, trên boot f2190a67.
- **Bundle: FLIP DkcwVePQ → `index-Dv4FYc5Y.js`** (1.863.604 B, md5 `42d07fbf09c5054e2bd685b06d8590fe`), quan sát giữa 02:38:36–02:39:37Z (poll 15 s/60 s), trước DECODE marker. Toàn bộ đo P2 trên bundle MỚI Dv4FYc5Y — pan JSON ghi `bundleName=index-Dv4FYc5Y.js` cả 11 pass; bundle không đổi nữa tới lúc đóng. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-289 (P3 thẩm quyền):** marker lên giữa 02:42:07–02:42:22Z (/tmp + hidden_files + repo-1); hidden/repo marker mtime 02:45:42Z; reboot 03:25:31Z trong cửa (/tmp marker bị wipe, hidden/repo còn); /tmp marker được tạo lại ~03:31Z; **GO: marker dọn giữa 03:46:47–03:48:28Z**. P2 KHÔNG đo/ghi kit/repo trong cửa DECODE (setup/verify 02:37–02:38Z trước marker; trong cửa chỉ poll stdout).
- **W1-289 — TỰ KHAI 1 ỨNG VIÊN CHỒNG ĐUÔI:** W1 mở 03:47:37Z (marker hidden_files/repo-1/round289-t4, KHÔNG có /tmp/W1-ACTIVE). Lúc 03:48:31Z P2 chạy render289 với gate chỉ kiểm /tmp (đúng chữ brief nhưng thiếu marker hidden/repo) → script tự dừng exit 3 trước khi ghi spec, NHƯNG redirect đã tạo `round289-p2/render289-run.log` (272 B, mtime 03:48:32Z) + watcher `/tmp/round289-p2/render289-watch.log` (3 dòng FLAG-HIEN 03:48:31.894–.896Z) trong cửa W1. Đây là ứng viên chồng đuôi tự khai đầy đủ; parent/T4 phán F hay không. Sau đó P2 gate mọi marker trước từng run; W1 đóng giữa 03:51:09–03:52:51Z; mọi đo thật 03:52:55Z trở đi, 0 watch-log nào khác (chỉ 1 file render289-watch.log trong /tmp/round289-p2).
- **Kit:** `hidden_files/round289-p2/` + `round289-p2-postfix/`, copy từ kit 288, dữ kiện 288 → `ref288/` (79 file) + `ref288pf/` (23 file), loại ref287/ref287pf + trace zip, rename digit-safe 288→289 (44 file, sed 41 file code/spec 348 chỗ); `head289-analysis.py` sửa tay nhãn 288 (2/4) + ref288.
- **Verification kit: KHỚP 6/6** trên dữ kiện 288 thật (02:38Z, gate CLEAR, trước DECODE; dữ kiện 288 stage dưới tên 289 rồi dọn, khóa r288→r289): (1) analyze tone 0,052 / vid 0,078, dropout thực [0,0,0,0], head −0,004/+0,025/−0,132/−0,088; (2) max tone 0,051786 / vid 0,078468, vid gồm đầu 0,131675; (3) clock 0/44, diff +0,050; (4) volkey run2 v2 max 0,156; (5) kfvol run2 W1' v2 +0,0186/−0,0256, W1-head v2 −0,1688/−0,1677. Bằng chứng: `round289-p2/verify289-out.txt` 36.177 B, 0 traceback. `volkey289-gains.json` md5 `ccfe9470…` khớp 288.

## §1. Verdict — ĐO MỚI 289 (parent quyết FINAL ở §14.2-289)

- **Tone: ĐẠT — max 0,048245 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle MỚI Dv4FYc5Y. Chuỗi đề xuất **42 → 43**. Biên 0,006755 dB (288: 0,003214 — rộng lại). Tone gồm cửa sổ đầu = 0,263115 dB (head b wav −0,263, đối chiếu, không phải verdict).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,060334 dB** (pass a, +1,0 R) — thấp hơn 288 (0,078468), biên 0,059666 dB. VID gồm đầu = 0,288211 dB (head d).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GIỮ 0.** Head a **−0,087** / b −0,005 / c −0,019 / d **−0,288** dB (ngưỡng sạch 0,05). **Cơ chế lag-ct dự đoán đúng 3/4 đợt này** (hai đợt trước 4/4): mean ct a 0,316 (bẩn ✓) / b 0,383 (sạch ✓) / c 0,340 (sạch, dưới ngưỡng ≳0,37 — dự đoán sai) / d 0,271 (bẩn ✓). Thứ tự độ bẩn vẫn đơn điệu theo mean ct.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,164 dB** (run5) — 288: 0,161. Lag-fit 37–46 ms.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0302 dB** (run3 R). Cả 4 ≤0,0315 theo thước P2 — chuỗi ≤0,0315 **5 → 6 theo thước P2** (P4 recon phán thước P4). `probe289-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 26.** Max 0,1691 dB (run4 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 3/44 case ≥0,90×** (288: 0/44) — cả 3 ở pass q6 (3/4, rAF 54,3 fps, warmup 309), 10 pass còn lại 0/4. **Trigger (f)-266 VẪN KÍCH HOẠT (3/44 ≤ 5/44)** — đợt thứ 15 liên tiếp. rAF trung bình pass 31,5–54,3 fps; warmup 183–309, 1/11 pass ≥300 (q6). Diff trung bình +0,043 (min −0,018 / max +0,108). Chuẩn (ii) GIỮ NGUYÊN.
- **Probe rAF: 60,1 fps cả idle/loaded** (601/601 frame, gap max 16,8 ms, load1 3,22). **Profile app: 60,1/60,0 fps, 0 longtask** (gap max loaded 33,3 ms, bundle Dv4FYc5Y).
- **Postfix: 7/8 SẠCH — BẤT THƯỜNG QUAY LẠI.** Run4 flat240 start_time=0 (nested 0,978), flat wav/mp4 md5 `5fc2ecd2`/`af1e35a4` ≠ nested `9247185e`/`6318429b`; 7 run còn lại byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978, PSNR inf). Chuỗi sạch đề xuất **2 → 0**. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 288); preview đa-lá max |Δ| aligned 0,0139 dB, warmup 326 frame.
- **tsc: exit 0** (~04:28Z, từ `apps/web`).
- **P2 tự khai: 1 ứng viên W1 (§0), 0 ứng viên DECODE.**

## §2. Tone / VID / vid head (render 03:52:55Z; pan a–d 03:54:05–03:58:20Z; q1–q7 03:58:20–04:05:06Z; UI PASS mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,048245 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu (JSON) | warmup |
|---|---|---|---|
| a | ~0,046 | 0,64 | 183 |
| b | **0,048245** (mp3 −0,5 R) | 0,38 | 213 |
| c | 0,047327 (mp3 −0,5 R) | 0,32 | 194 |
| d | 0,047934 (wav −0,5 R) | 7,93 | 197 |
Biên tới ngưỡng 0,006755 dB — rộng lại sau 2 đợt hẹp dần. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,060334 dB, 0/28 ĐẠT
a **0,060334** (+1,0 R) / b 0,014376 / c 0,046606 / d 0,038886 (max ngoài đầu từng pass). Biên 0,059666 dB.

### §2.3 Vid head — 2/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng 3/4
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,087** | 0,316 | 183 |
| b | −0,005 | 0,383 | 213 |
| c | −0,019 | 0,340 | 194 |
| d | **−0,288** | 0,271 | 197 |
b/c sạch, a/d bẩn. Ngưỡng ≳0,37 s sai ở c (0,340 vẫn sạch −0,019); độ bẩn đơn điệu theo mean ct (d<a<c<b theo ct tăng dần khớp |head| giảm dần). Dropout thực **[0,0,0,0]** (thô [1,0,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 thước P2 (volkey 04:06:10–04:21:47Z; kfvol 04:21:47–04:23:40Z)
Volkey v2 max từng run: 0,115 / 0,096 / 0,149 / 0,153 / **0,164** / 0,154 / 0,124 / 0,161 dB — **8/8 ĐẠT**. Frame 3.676–5.401; firstSound 29,6–179,3 ms; lag-fit 37–46 ms; residual 0,020–0,082 dB. `probe289-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0181/−0,0277; run2 +0,0184/−0,0292; run3 +0,0169/**−0,0302**; run4 +0,0193/−0,0229 — **4/4 ĐẠT, max 0,0302 ≤0,0315, chuỗi P2 5→6**. W1-head v2 max 0,1691 (run4) — **không spike đợt 26**. Ramp R1: −0,0429/−0,2350; −0,0820/−0,2824; +0,0309/−0,1753; +0,0138/−0,1798.

## §4. Đồng hồ — 3/44, TRIGGER (f)-266 đợt 15 (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 183 | 31,8 | +0,012 |
| b | 0/4 | 213 | 36,2 | +0,009 |
| c | 0/4 | 194 | 31,5 | +0,010 |
| d | 0/4 | 197 | 33,2 | +0,083 |
| q1 | 0/4 | 204 | 38,3 | +0,078 |
| q2 | 0/4 | 194 | 37,5 | +0,097 |
| q3 | 0/4 | 198 | 33,5 | +0,037 |
| q4 | 0/4 | 195 | 32,8 | +0,050 |
| q5 | 0/4 | 283 | 39,7 | +0,030 |
| q6 | **3/4** | 309 | 54,3 | +0,011 |
| q7 | 0/4 | 237 | 37,9 | +0,057 |
Tổng **3/44**; diff toàn đợt **+0,043** (min −0,018 / max +0,108). q6 là pass duy nhất warmup ≥300 và rAF 54,3 — lại khớp cơ chế nhịp rAF từng phiên. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0.
Probe rAF (04:27Z, load1 3,22): idle/loaded đều **60,1 fps**, gap max 16,8 ms. Profile app (04:27Z, load1 2,85, Dv4FYc5Y): **60,1 idle / 60,0 loaded, 0 longtask**.

## §5. Postfix — 7/8 SẠCH, run4 bất thường start_time=0 (mix1–8 04:24:19–04:26:10Z; duck/1clip/preview 04:26:10–04:26:45Z)
7/8 run flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, PSNR inf). **Run4: flat240 start_time=0, nested240 0,978; flat wav `5fc2ecd2`/mp4 `af1e35a4` ≠ nested; flat240s/nested240s vẫn identical** — bất thường quay lại sau 2 đợt sạch trọn (287/288), đúng dạng 283–286. **Chuỗi sạch đề xuất 2 → 0.** render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76; [5,75,6,00) null. Preview đa-lá aligned max |Δ| **0,0139 dB**; warmup-throwaway 326 frame; raw 2,9165 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 03:52:55–03:53:57Z: RMS khớp 263–288 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker 02:42Z → GO 03:46:47–03:48:28Z, reboot 03:25:31Z trong cửa; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE; 1 ứng viên W1 tự khai §0** (render log 03:48:32Z trong cửa W1 03:47:37–~03:52Z; gate thiếu marker hidden/repo — bài học: gate phải kiểm mọi đường marker, không chỉ /tmp). Reboot giữa đợt 1 lần (03:25:31Z). Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T4, T56, T5, T7, T8 (11 lane). P2 không phán thay luồng khác; recon P4 (nếu có) đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 288 (§0). Thiếu sót trung thực: (1) **1 ứng viên chồng đuôi W1 tự khai** (§0) — tránh chồng đuôi KHÔNG đạt trọn đợt này. (2) Vid head 2/4, chuỗi GIỮ 0; lag-ct chỉ đúng 3/4. (3) Đồng hồ 3/44, trigger đợt 15. (4) **Postfix bất thường quay lại 1/8** — chuỗi sạch gãy. (5) Reboot giữa đợt + DECODE GO muộn ép đo dồn 03:52–04:28Z.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head.

## §9. Đề xuất cho đợt 290 (parent quyết FINAL ở §14.2-289)
1. Tone chuỗi **42 → 43** (max 0,048245 bundle MỚI Dv4FYc5Y, biên 0,006755).
2. VID 0,060334 (0/28). Vid head 2/4 (a −0,087, d −0,288) chuỗi GIỮ 0; lag-ct đúng 3/4 (c ngoại lệ ngưỡng).
3. Volkey 8/8 max 0,164. Kfvol thước P2 4/4 max 0,0302, chuỗi ≤0,0315 **5 → 6 theo P2**. W1-head không spike đợt 26.
4. Đồng hồ 3/44, trigger (f)-266 đợt 15; diff +0,043; probe/app 60,1 fps.
5. Postfix **7/8, chuỗi 2 → 0** (run4 start_time=0 quay lại).
6. **W1: 1 ứng viên tự khai P2 (§0) — gate mọi marker từ nay.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 289:** `round289-p2/{pan289{a,b,c,d,q1..q7}-results.json + -run.log, analyze289-results.txt, max289-results.txt, warmup289-results.txt, clock289-results.txt, head289-analysis.{py,txt}, volkey289-preview-run{1..8}.json, volkey289-analyze-run{1..8}.txt, volkey289-run{1..8}.out, kfvol289-xcheck-results-run{1..4}.json, kfvol289-analyze-run{1..4}.txt, kfvol289-run{1..4}.out, render289{-vk,-kfvol-xcheck}-results.json + -run.log, probe289-{rvk,kfvol}.json, raf289-probe-results.json + -run.log, profile289-results.json + -run.log, tsc289.out, verify289-out.txt, ref288/}` + `round289-p2-postfix/{measure289pf-ab-results-run{1..8}.json, render289pf-mix-run{1..8}.log, render289pf-duck-results.json + -run.log, render289pf-1clip-results.json + -run.log, preview289pf-results.json + -run.log}` + `/tmp/round289-p2/render289-watch.log` (bằng chứng ứng viên W1).
