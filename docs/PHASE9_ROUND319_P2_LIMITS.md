# PHASE9_ROUND319_P2_LIMITS — P2-319 (tone/VID/vid head/volkey/kfvol/đồng hồ/probe/postfix — bundle Y0EnfW16 GIỮ, tone ĐẠT max 0,049496 dB 0/56 chuỗi đề xuất 8→9, đồng hồ 0/44 trigger kích hoạt tiếp đề xuất, vid head 3/4 chuỗi GIỮ 0, volkey 8/8 max 0,163, kfvol parity max 0,0568 vượt 0,0315 / W1' max 0,0295 đạt, không W1-head spike, postfix 8/8 sạch attempt1 chuỗi đề xuất 0→1, DECODE GO poll clear 06:17:55Z, W1 chặn gate 3 đợt chờ, nộp trước FREEZE 07:35Z)

Đợt 319 mở sched 05:35:51Z 17/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. Setup/verify kit 05:38–05:39Z trước DECODE. DECODE: marker thấy qua poll 05:43:45Z, **GO poll clear 06:17:55Z**. Đo chính 06:18–07:06Z.
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy; watcher mọi run nặng, **0 watch-log**. LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH. Mọi phán ĐỀ XUẤT, parent FINAL.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 318 (§14.2 (i)(q)-318):** tone ĐẠT max 0,049361 dB 0/56 bundle Y0EnfW16, chuỗi 8; VID 0/28 max 0,071855; vid head 2/4, chuỗi GIỮ 0; đồng hồ 1/44 trigger kích hoạt tiếp; volkey 8/8 max 0,163; kfvol parity max 0,0856 vượt / W1' max 0,0292 đạt, chuỗi ≤0,0315 GIỮ 0; postfix run2/run3/run5/run7 attempt1 bẩn, rerun sạch đủ 8, chuỗi GIỮ 0. Việc P2-319 theo (q)-318: tone bundle Y0EnfW16 chuỗi 8 + đồng hồ 1/44 trigger kích hoạt + vid head + volkey/postfix/kfvol + nộp trước FREEZE.
- **Boot: `19478f6c-c7d4-4865-a21f-6e2bf09584f2` uptime -s 05:09:51Z suốt đợt** (kiểm 05:37Z, 06:18Z, lúc đóng 07:06Z — không reboot giữa đợt P2). Số thứ tự boot/reboot do T01/T2/parent phán.
- **Bundle: GIỮ `index-Y0EnfW16.js` (md5 `59198dc76e53fd70a06f6293eca99a7f`, kiểm 05:38Z + mọi pan bundleName Y0EnfW16 + lúc đóng 07:06Z)**. `audioEngine.ts` md5 `4cc961dd…`, `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-319 (P3 thẩm quyền):** gate P2 sạch 05:38–05:39Z (setup/verify); marker thấy poll 05:43:45Z (4 đường DECODE-MEASURING); GO poll clear **06:17:55Z**. Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (verify xong 05:39:15Z; poller chỉ stdout).
- **W1-319: 0 ứng viên TỰ KHAI** — gate CHẶN P2 3 đợt (kfvol bị chặn 06:48Z, 06:52Z, và script chờ gate 06:57:51–07:00:51Z) — P2 chỉ poll stdout chờ, không ghi/chạy nặng trong cửa; mọi run nặng gate CLEAR lúc bắt đầu + watcher 0 watch-log. Chờ scan birth/mtime đối chiếu cửa thật (T4/T10/parent phán FINAL — caveat/F).
- **Kit:** `hidden_files/round319-p2/` + `round319-p2-postfix/`, clone từ kit 318, dữ kiện 318 → `ref318/` (51 file) + `ref318pf/` (32 file), rename digit-safe 318→319; `head319-analysis.py` nhãn 318/319 + ref318; GATE_MARKERS mọi script đo + gate319.sh + watch-flag319 đủ 26 đường. Postfix ghi md5/start_time từng run + attempt/rerun (`postfix319-summary.txt`).
- **Verification kit: KHỚP trên dữ kiện 318 thật** (05:39Z, gate CLEAR, trước DECODE; dữ kiện 318 stage dưới tên 319 + khóa render r318→r319 rồi dọn trước đo thật): tone max 0,049361 / VID 0,071855 khớp từng số; clock 1/44 diff +0,030. Bằng chứng: `round319-p2/verify319-out.txt`.

## §1. Verdict — ĐO MỚI 319 (parent quyết FINAL ở §14.2-319)

- **Tone: ĐẠT — max 0,049496 dB, 0/56 ô kênh ngoài cửa sổ đầu vượt** (ngưỡng 0,055 dB) trên bundle Y0EnfW16 (giữ). Max ở pass a, stereo-wav-steps pan −0,5 R +0,049496. Pass a/b/c/d max lần lượt 0,049496 / 0,048335 / 0,048533 / 0,044753 dB. Chuỗi đề xuất **8 → 9**. Gồm cửa sổ đầu 0/64 vượt, max gồm đầu = 0,049496. Loop-wrap 0 cả 16 case.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,061643 dB** (pass c, −0,5 R) — biên 0,058357 dB (318: 0,071855). VID gồm đầu = 0,201364 dB (pass d cửa sổ đầu −0,201364; **1/32 vượt gồm đầu**).
- **Vid head: 3/4 — chuỗi đề xuất GIỮ 0** (318: 2/4). Head a **−0,113** / b **−0,059** / c **−0,079** / d **−0,201** dB (giới hạn 0,12). Mean ct đầu 0,321/0,334/0,363/0,333 s; warmup 231/191/191/174, load1 đầu pass 1,79/3,91/2,35/0,94. Dropout thực [0,0,0,0]; loop-wrap vid 0 cả 4.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,163 dB** — run1–8 max 0,150/0,146/0,151/0,152/0,134/0,160/0,163/0,162 dB. Lag-fit 37–41 ms, residual 0,017–0,058 dB. `probe319-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0295 dB ≤ 0,0315; parity 5 cửa sổ max 0,0568 dB > 0,0315 — chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ 2/4 run: 0,0231/0,0446/0,0232/0,0568). W1' v2 max từng run 0,0256/0,0295/0,0281/0,0295. `probe319-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát theo ngưỡng 0,4** — v2 max từng run 0,0052/0,1199/0,0117/0,1628 dB. Chuỗi không-spike đề xuất parent phán số nền.
- **Đồng hồ: 0/44 case ≥0,90×** (318: 1/44) — rAF trung bình pass 30,7–38,6 fps, warmup 174–244. **Trigger (f)-266 KÍCH HOẠT TIẾP đề xuất** (0/44 ≤ 5/44). Diff trung bình +0,045 (min −0,045 / max +0,141). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0**.
- **Probe rAF (07:05Z): 60,10 fps idle / 60,10 fps loaded** (601/602 frame, gap max 16,8/16,8 ms). **Profile app: 60,1 idle (longtask 0) / 60,0 loaded fps (longtask 0)** (bundle Y0EnfW16, load1 0,77 lúc 07:05Z). `profile319-parse.py` lỗi IndexError (trace zip không có .json) — số profile lấy trực tiếp từ `profile319-results.json`, ghi trung thực.
- **Postfix: 8/8 run sạch attempt1** (flat==nested byte-identical, wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978; bản s sạch `63f9fad3`/`999499c0`, start_time 0/0) — **chuỗi sạch đề xuất 0 → 1** (không attempt bẩn, khác 318). Ducking M1 −25,297/−25,320 (khớp), md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0136 dB.
- **tsc: exit 0** (07:06Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE; 0 ứng viên W1** (gate chặn 3 đợt, P2 chờ poll). **Nộp trước FREEZE 07:35Z**, đủ 3 cờ.

## §2. Tone / VID / vid head (render 06:18Z; pan a–d/q1–q7 06:18–06:30Z, bundle Y0EnfW16)
### §2.1 Tone — max 0,049496 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **0,049496** (wav −0,5 R) | 1,79 | 231 |
| b | 0,048335 (mp3 −0,5 L) | 3,91 | 191 |
| c | 0,048533 (wav −0,5 R) | 2,35 | 191 |
| d | 0,044753 (wav −0,5 L) | 0,94 | 174 |
Chuỗi đề xuất 8 → 9. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,061643 dB, 0/28 ĐẠT
a 0,058492 (gồm đầu 0,112534) / b 0,044983 (gồm đầu 0,059452) / c **0,061643** (gồm đầu 0,079237) / d 0,057062 (gồm đầu 0,201364) dB (max ngoài đầu từng pass). Biên 0,058357 dB.
### §2.3 Vid head — 3/4, chuỗi đề xuất GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,113** | 0,321 | 231 |
| b | **−0,059** | 0,334 | 191 |
| c | **−0,079** | 0,363 | 191 |
| d | **−0,201** | 0,333 | 174 |
Dropout thực **[0,0,0,0]**.

## §3. Volkey v2 8/8 max 0,163 + kfvol W1' 4/4 max 0,0295, parity max 0,0568 vượt, không spike (volkey 06:31–06:47Z; kfvol 07:00–07:02Z sau chờ W1)
Volkey v2 max từng run: 0,150 / 0,146 / 0,151 / 0,152 / 0,134 / 0,160 / 0,163 / 0,162 dB — **8/8 ĐẠT**, 0 trùng W1, 0 watch-log. Lag-fit 37–41 ms; residual 0,017–0,058 dB. `probe319-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 0,0231 / run2 0,0446 / run3 0,0232 / run4 **0,0568** dB — 2/4 vượt 0,0315. W1' v2 max 0,0295 ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ, W1' vẫn đạt — hai thước lệch). W1-head v2 max từng run: 0,0052 / 0,1199 / 0,0117 / 0,1628 — **không spike (ngưỡng 0,4), chuỗi không-spike đề xuất parent phán số nền**.

## §4. Đồng hồ — 0/44, trigger kích hoạt tiếp đề xuất (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 231 | 31,9 | +0,009 |
| b | 0/4 | 191 | 32,0 | −0,002 |
| c | 0/4 | 191 | 33,8 | +0,029 |
| d | 0/4 | 174 | 33,4 | +0,046 |
| q1 | 0/4 | 217 | 38,6 | +0,109 |
| q2 | 0/4 | 210 | 35,0 | +0,071 |
| q3 | 0/4 | 216 | 34,7 | +0,109 |
| q4 | 0/4 | 181 | 30,7 | +0,023 |
| q5 | 0/4 | 182 | 33,3 | +0,020 |
| q6 | 0/4 | 191 | 31,8 | +0,033 |
| q7 | 0/4 | 244 | 32,7 | +0,052 |
Tổng **0/44** (318: 1/44); diff toàn đợt **+0,045** (min −0,045 / max +0,141). Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF (07:05Z): idle **60,10** / loaded **60,10 fps**, gap max 16,8/16,8 ms. Profile app (07:05Z, load1 0,77, Y0EnfW16): **60,1 idle (longtask 0) / 60,0 loaded (longtask 0)**.

## §5. Postfix — 8/8 sạch attempt1 (mix 07:02–07:04Z; duck/1clip/preview 07:04–07:05Z)
8 run sạch attempt1 (md5/start_time §1, từng run trong `measure319pf-ab-results-run{1..8}.json` + `postfix319-summary.txt`) — **chuỗi sạch đề xuất 0 → 1**. render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5 §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0136 dB**.

## §6. Render đối chiếu + tsc
Render 06:18Z: RMS khớp 263–318 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / boot + các luồng khác (lúc P2 đóng)
DECODE marker thấy poll 05:43:45Z, GO poll clear 06:17:55Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai;** gate chặn P2 3 đợt (06:48Z, 06:52Z, chờ 06:57:51–07:00:51Z), watcher 0 watch-log suốt đo chính. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent.
**Boot:** `19478f6c` uptime -s 05:09:51Z suốt đợt, không reboot giữa đợt P2. Bundle Y0EnfW16 giữ; render.js/audioEngine không đổi.
Đã nộp .done lúc P2 đóng (07:08Z): P1, P3, P4, T01, T1, T2, T4, T56, T5, T7, T8, T9 (12 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp trước FREEZE 07:35Z**, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 318 (§0). Thiếu sót trung thực: (1) **Vid head 3/4** (d −0,201) — chuỗi GIỮ 0. (2) **VID gồm cửa sổ đầu 1/32 vượt** (verdict ngoài đầu 0/28 ĐẠT; tone gồm đầu 0/64). (3) **Kfvol parity 0,0568 vượt** (2/4 run) — chuỗi ≤0,0315 đề xuất GIỮ 0; W1' max 0,0295 đạt. (4) **Đồng hồ 0/44** — trigger kích hoạt tiếp đề xuất, chuẩn (ii) vẫn xa. (5) **`profile319-parse.py` lỗi IndexError** (trace zip không chứa .json) — số profile đọc trực tiếp `profile319-results.json`. (6) **W1 chặn gate 3 đợt** — P2 chờ poll, kfvol/postfix lùi tới 07:00Z.
Tone ĐẠT 0/56, volkey 8/8, VID 0/28 đạt, postfix 8/8 sạch attempt1, probe 60,10/60,10 fps, tsc exit 0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 320 (parent quyết FINAL ở §14.2-319)
1. Tone chuỗi **8 → 9** đề xuất (max 0,049496, 0/56, bundle Y0EnfW16 giữ).
2. VID 0,061643 (0/28). Vid head 3/4, chuỗi **GIỮ 0**.
3. Volkey **8/8** max 0,163. Kfvol parity max 0,0568 / W1' max 0,0295, chuỗi ≤0,0315 **GIỮ 0** đề xuất; **không W1-head spike — chuỗi không-spike parent phán số nền**.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,045; probe 60,10/60,10 + app 60,1/60,0 fps.
5. Postfix **8/8 sạch attempt1** — chuỗi đề xuất 0 → 1; tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 319:** `round319-p2/{pan319{a,b,c,d,q1..q7}-results.json, analyze319-results.txt, max319-results.txt, clock319-results.txt, head319-analysis.{py,txt}, warmup319-results.txt, volkey319-preview-run{1..8}.json, volkey319-analyze-run{1..8}.txt, kfvol319-xcheck-results-run{1..4}.json, kfvol319-analyze-run{1..4}.txt, render319{-vk,-kfvol-xcheck}-results.json, probe319-{rvk,kfvol}.json, raf319-probe-results.json, profile319-results.json, tsc319.out, verify319-out.txt, ref318/}` + `round319-p2-postfix/{measure319pf-ab-results-run{1..8}.json, measure319pf-ab-results.json, postfix319-summary.txt, render319pf-mix-run{1..8}.log, render319pf-duck-results.json + -run.log, render319pf-1clip-results.json + -run.log, preview319pf-results.json + -run.log}`.
