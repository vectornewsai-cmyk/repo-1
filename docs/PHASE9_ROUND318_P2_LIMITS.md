# PHASE9_ROUND318_P2_LIMITS — P2-318 (tone/VID/vid head/volkey/kfvol/đồng hồ/probe/postfix — bundle Y0EnfW16 GIỮ, tone ĐẠT max 0,049361 dB 0/56 chuỗi đề xuất 7→8, đồng hồ 1/44 trigger kích hoạt tiếp đề xuất, vid head 2/4 chuỗi GIỮ 0, volkey 8/8 max 0,163, kfvol parity max 0,0856 vượt 0,0315 / W1' max 0,0292 đạt, không W1-head spike, postfix run2/run3/run5/run7 attempt1 bẩn + rerun sạch đủ 8, DECODE GO poll clear 03:12:52Z, reboot giữa đợt 03:25:24Z, nộp trước FREEZE 04:35Z)

Đợt 318 mở sched 02:35:51Z 17/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. Setup/verify kit 02:37–02:38Z trước DECODE. DECODE: marker thấy qua poll 02:41:50Z, **GO poll clear 03:12:52Z**. Đo chính 03:14–03:54Z.
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy; watcher mọi run nặng, **0 watch-log**. LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH. Mọi phán ĐỀ XUẤT, parent FINAL.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 317 (§14.2 (q)-317):** tone ĐẠT max 0,049116 dB 0/56 bundle Y0EnfW16, chuỗi 7; VID 0/28 max 0,073695; vid head 2/4, chuỗi GIỮ 0; đồng hồ 0/44 trigger kích hoạt tiếp; volkey 8/8 max 0,164; kfvol parity max 0,0778 vượt / W1' max 0,0273 đạt, chuỗi ≤0,0315 GIỮ 0; postfix run6/run8 attempt1 bẩn, rerun sạch đủ 8, chuỗi GIỮ 0. Việc P2-318 theo (q)-317: tone bundle Y0EnfW16 chuỗi 7 + đồng hồ 0/44 trigger kích hoạt + vid head + volkey/postfix/kfvol + nộp trước FREEZE.
- **Boot: mở đợt `96442d6f-563f-4777-9c6f-134b5e2c1318` uptime -s 02:30:51Z; REBOOT GIỮA ĐỢT sang `06009125-8309-4163-aca1-a1bde15ff1ed` uptime -s 03:25:24Z** (kiểm 03:26:29Z sau khi lệnh volkey run1 bị gián đoạn bởi restart, không file kết quả nào ghi; volkey đo lại từ run1 trên boot mới). Số thứ tự boot/reboot do T01/T2/parent phán.
- **Bundle: GIỮ `index-Y0EnfW16.js` (md5 `59198dc76e53fd70a06f6293eca99a7f`, kiểm 02:38Z + mọi pan bundleName Y0EnfW16 + lúc đóng 03:54Z)**. `audioEngine.ts` md5 `4cc961dd…`, `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-318 (P3 thẩm quyền):** gate P2 sạch 02:37–02:38Z (setup/verify); marker thấy poll 02:41:50Z (4 đường DECODE-MEASURING); GO poll clear **03:12:52Z**. Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (verify xong 02:38:41Z; poller chỉ stdout).
- **W1-318: 0 ứng viên TỰ KHAI** — mọi run nặng gate CLEAR lúc bắt đầu + watcher 0 watch-log; gate chưa từng chặn P2 tới lúc đóng. Chờ scan birth/mtime đối chiếu cửa thật (T4/T10/parent phán FINAL — caveat/F).
- **Kit:** `hidden_files/round318-p2/` + `round318-p2-postfix/`, clone từ kit 317, dữ kiện 317 → `ref317/` (51 file) + `ref317pf/` (28 file), rename digit-safe 317→318; `head318-analysis.py` nhãn 317/318 + ref317; GATE_MARKERS mọi script đo + gate318.sh + watch-flag318 đủ 26 đường. Postfix ghi md5/start_time từng run + attempt/rerun (`postfix318-summary.txt`).
- **Verification kit: KHỚP trên dữ kiện 317 thật** (02:38Z, gate CLEAR, trước DECODE; dữ kiện 317 stage dưới tên 318 + khóa render r317→r318 rồi dọn trước đo thật): tone max 0,049116 / VID 0,073695 khớp từng số; clock 0/44 diff +0,042. Bằng chứng: `round318-p2/verify318-out.txt`.

## §1. Verdict — ĐO MỚI 318 (parent quyết FINAL ở §14.2-318)

- **Tone: ĐẠT — max 0,049361 dB, 0/56 ô kênh ngoài cửa sổ đầu vượt** (ngưỡng 0,055 dB) trên bundle Y0EnfW16 (giữ). Max ở pass c, stereo-mp3-steps pan −0,5 R +0,049361. Pass a/b/c/d max lần lượt 0,047588 / 0,047535 / 0,049361 / 0,046512 dB. Chuỗi đề xuất **7 → 8**. Gồm cửa sổ đầu 0/64 vượt, max gồm đầu = 0,049361. Loop-wrap 0 cả 16 case.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,071855 dB** (pass b, −0,5 R) — biên 0,048145 dB (317: 0,073695). VID gồm đầu = 0,150217 dB (pass a cửa sổ đầu −0,150217; **2/32 vượt gồm đầu**).
- **Vid head: 2/4 — chuỗi đề xuất GIỮ 0** (317: 2/4). Head a **−0,150** / b **−0,013** / c **+0,021** / d **−0,133** dB (giới hạn 0,12). Mean ct đầu 0,334/0,388/0,460/0,322 s; warmup 247/267/233/195, load1 đầu pass 0,99/0,56/0,22/6,67. Dropout thực [0,0,0,0]; loop-wrap vid 0 cả 4.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,163 dB** — run1–8 max 0,140/0,157/0,161/0,162/0,162/0,163/0,158/0,160 dB. Lag-fit 37–39 ms, residual 0,018–0,036 dB. `probe318-rvk.json` start_time 0,0. (Run1 attempt đầu bị reboot 03:25:24Z gián đoạn, không ghi file; đo lại đủ 8 run trên boot mới.)
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0292 dB ≤ 0,0315; parity 5 cửa sổ max 0,0856 dB > 0,0315 — chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ 4/4 run: 0,0362/0,0643/0,0576/0,0856). W1' v2 max từng run 0,0292/0,0270/0,0282/0,0251. `probe318-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát theo ngưỡng 0,4** — v2 max từng run 0,0696/0,1680/0,1052/0,1644 dB. Chuỗi không-spike đề xuất parent phán số nền.
- **Đồng hồ: 1/44 case ≥0,90×** (317: 0/44) — case đạt duy nhất q7 vid-mp4-steps-long 0,91× (rAF 55,4 fps, warmup 339); các pass còn lại 0/4; rAF trung bình pass 33,9–53,6 fps, warmup 195–339. **Trigger (f)-266 KÍCH HOẠT TIẾP đề xuất** (1/44 ≤ 5/44). Diff trung bình +0,030 (min −0,040 / max +0,084). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0**.
- **Probe rAF (03:52Z): 59,50 fps idle / 60,10 fps loaded** (596/601 frame, gap max 33,4/16,8 ms). **Profile app: 60,1 idle (longtask 0) / 59,5 loaded fps (longtask 1, tổng 52 ms)** (bundle Y0EnfW16, load1 3,02 lúc 03:52Z).
- **Postfix: run2/run3/run5 attempt1 bẩn nested + run7 attempt1 bẩn flat (wav bẩn `5fc2ecd2`, mp4 bẩn `af1e35a4`, start_time phía bẩn 0); rerun cả bốn sạch — 8 run sạch sau rerun** (flat==nested byte-identical, wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978; bản s sạch `63f9fad3`/`999499c0`, start_time 0/0) — **chuỗi sạch đề xuất GIỮ 0** (attempt bẩn tính theo tiền lệ 317). Ducking M1 −25,297/−25,320 (khớp), md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0136 dB.
- **tsc: exit 0** (03:54Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE; 0 ứng viên W1.** **Nộp trước FREEZE 04:35Z**, đủ 3 cờ.

## §2. Tone / VID / vid head (render 03:14Z; pan a–d/q1–q7 03:14–03:24Z, boot 96442d6f, bundle Y0EnfW16)
### §2.1 Tone — max 0,049361 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,047588 (mp3 −0,5 R) | 0,99 | 247 |
| b | 0,047535 (wav −0,5 R) | 0,56 | 267 |
| c | **0,049361** (mp3 −0,5 R) | 0,22 | 233 |
| d | 0,046512 (mp3 −0,5 L) | 6,67 | 195 |
Chuỗi đề xuất 7 → 8. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,071855 dB, 0/28 ĐẠT
a 0,043491 (gồm đầu 0,150217) / b **0,071855** (gồm đầu 0,071855) / c 0,062074 (gồm đầu 0,062074) / d 0,062833 (gồm đầu 0,133436) dB (max ngoài đầu từng pass). Biên 0,048145 dB.
### §2.3 Vid head — 2/4, chuỗi đề xuất GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,150** | 0,334 | 247 |
| b | **−0,013** | 0,388 | 267 |
| c | **+0,021** | 0,460 | 233 |
| d | **−0,133** | 0,322 | 195 |
Dropout thực **[0,0,0,0]**.

## §3. Volkey v2 8/8 max 0,163 + kfvol W1' 4/4 max 0,0292, parity max 0,0856 vượt, không spike (volkey 03:26–03:43Z boot 06009125 sau reboot; kfvol 03:44–03:46Z)
Volkey v2 max từng run: 0,140 / 0,157 / 0,161 / 0,162 / 0,162 / 0,163 / 0,158 / 0,160 dB — **8/8 ĐẠT**, 0 trùng W1, 0 watch-log. Lag-fit 37–39 ms; residual 0,018–0,036 dB. `probe318-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 0,0362 / run2 0,0643 / run3 0,0576 / run4 **0,0856** dB — 4/4 vượt 0,0315. W1' v2 max 0,0292 ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ, W1' vẫn đạt — hai thước lệch). W1-head v2 max từng run: 0,0696 / 0,1680 / 0,1052 / 0,1644 — **không spike (ngưỡng 0,4), chuỗi không-spike đề xuất parent phán số nền**.

## §4. Đồng hồ — 1/44, trigger kích hoạt tiếp đề xuất (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 247 | 33,9 | +0,030 |
| b | 0/4 | 267 | 39,3 | +0,019 |
| c | 0/4 | 233 | 38,7 | +0,062 |
| d | 0/4 | 195 | 37,0 | +0,073 |
| q1 | 0/4 | 284 | 45,4 | −0,012 |
| q2 | 0/4 | 261 | 39,5 | −0,013 |
| q3 | 0/4 | 260 | 44,6 | +0,008 |
| q4 | 0/4 | 283 | 42,4 | +0,053 |
| q5 | 0/4 | 271 | 40,3 | +0,037 |
| q6 | 0/4 | 278 | 50,0 | +0,032 |
| q7 | 1/4 | 339 | 53,6 | +0,037 |
Tổng **1/44** (317: 0/44; case đạt q7 vid 0,91×); diff toàn đợt **+0,030** (min −0,040 / max +0,084). Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF (03:52Z): idle **59,50** / loaded **60,10 fps**, gap max 33,4/16,8 ms. Profile app (03:52Z, load1 3,02, Y0EnfW16): **60,1 idle (longtask 0) / 59,5 loaded (longtask 1, 52 ms)**.

## §5. Postfix — run2/run3/run5/run7 attempt1 bẩn, rerun sạch đủ 8 (mix 03:46–03:51Z; duck/1clip/preview 03:51–03:52Z)
**Run2 attempt1 (03:46:42–03:47:06Z), run3 attempt1 (03:47:06–03:47:30Z), run5 attempt1 (03:48:12–03:48:34Z): nested240 bẩn** — wav `5fc2ecd2` / mp4 `af1e35a4`, start_time nested 0 (flat sạch); **run7 attempt1 (03:48:56–03:49:19Z): flat240 bẩn** — cùng md5 bẩn, start_time flat 0 (nested sạch). Gate CLEAR cả bốn lúc bắt đầu + watcher 0 watch-log (không trùng W1 theo gate). Rerun run2 03:49:47Z, run3 03:50:10Z, run5 03:50:31Z, run7 03:50:54Z đều sạch.
8 run sạch (run1, run2rerun, run3rerun, run4, run5rerun, run6, run7rerun, run8; md5/start_time §1, từng run + attempt trong `measure318pf-ab-results-run{1..8}.json` + `measure318pf-ab-results-run{2,3,5,7}attempt1.json` + `postfix318-summary.txt`) — **chuỗi sạch đề xuất GIỮ 0** (attempt bẩn tính, tiền lệ 317). render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5 §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0136 dB**.

## §6. Render đối chiếu + tsc
Render 03:14Z: RMS khớp 263–317 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / boot + các luồng khác (lúc P2 đóng)
DECODE marker thấy poll 02:41:50Z, GO poll clear 03:12:52Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai;** gate chưa từng chặn P2, watcher 0 watch-log suốt đo chính. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent.
**Boot:** mở đợt 96442d6f (uptime -s 02:30:51Z), **reboot giữa đợt 03:25:24Z sang 06009125** (volkey run1 attempt đầu gián đoạn, không ghi file; pan/render đo trên boot mở đợt, volkey/kfvol/postfix/probe/tsc trên boot mới). Bundle Y0EnfW16 giữ; render.js/audioEngine không đổi.
Đã nộp .done lúc P2 đóng (03:54Z): P1, P3, T01, T1, T2, T5, T7 (7 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp trước FREEZE 04:35Z**, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 317 (§0). Thiếu sót trung thực: (1) **Vid head 2/4** (a −0,150, b −0,013, c +0,021, d −0,133) — chuỗi GIỮ 0. (2) **VID gồm cửa sổ đầu 2/32 vượt** (verdict ngoài đầu 0/28 ĐẠT; tone gồm đầu 0/64). (3) **Kfvol parity 0,0856 vượt** (4/4 run) — chuỗi ≤0,0315 đề xuất GIỮ 0; W1' max 0,0292 đạt. (4) **Đồng hồ 1/44** — trigger kích hoạt tiếp đề xuất, chuẩn (ii) vẫn xa. (5) **Postfix run2/run3/run5/run7 attempt1 bẩn** (nested/flat, start_time 0) — rerun sạch đủ 8, chuỗi đề xuất GIỮ 0. (6) **Reboot giữa đợt 03:25:24Z** gián đoạn volkey run1 attempt đầu (không ghi file, đo lại đủ 8). (7) **Profile loaded longtask 1** (52 ms) — fps 59,5; probe idle gap max 33,4 ms.
Tone ĐẠT 0/56, volkey 8/8, VID 0/28 đạt, postfix 8 run sạch sau rerun, probe ~60 fps, tsc exit 0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 319 (parent quyết FINAL ở §14.2-318)
1. Tone chuỗi **7 → 8** đề xuất (max 0,049361, 0/56, bundle Y0EnfW16 giữ).
2. VID 0,071855 (0/28). Vid head 2/4, chuỗi **GIỮ 0**.
3. Volkey **8/8** max 0,163. Kfvol parity max 0,0856 / W1' max 0,0292, chuỗi ≤0,0315 **GIỮ 0** đề xuất; **không W1-head spike — chuỗi không-spike parent phán số nền**.
4. Đồng hồ **1/44, trigger (f)-266 kích hoạt tiếp** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,030; probe 59,50/60,10 + app 60,1/59,5 fps.
5. Postfix **run2/run3/run5/run7 attempt1 bẩn, rerun sạch đủ 8** — chuỗi đề xuất GIỮ 0; tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 318:** `round318-p2/{pan318{a,b,c,d,q1..q7}-results.json, analyze318-results.txt, max318-results.txt, clock318-results.txt, head318-analysis.{py,txt}, warmup318-results.txt, volkey318-preview-run{1..8}.json, volkey318-analyze-run{1..8}.txt, kfvol318-xcheck-results-run{1..4}.json, kfvol318-analyze-run{1..4}.txt, render318{-vk,-kfvol-xcheck}-results.json, probe318-{rvk,kfvol}.json, raf318-probe-results.json, profile318-results.json, tsc318.out, verify318-out.txt, ref317/}` + `round318-p2-postfix/{measure318pf-ab-results-run{1..8}.json, measure318pf-ab-results-run{2,3,5,7}attempt1.json, measure318pf-ab-results.json, postfix318-summary.txt, render318pf-mix-run{1,4,6,8}.log, render318pf-mix-run{2,3,5,7}attempt1.log, render318pf-mix-run{2,3,5,7}rerun.log, render318pf-duck-results.json + -run.log, render318pf-1clip-results.json + -run.log, preview318pf-results.json + -run.log}`.
