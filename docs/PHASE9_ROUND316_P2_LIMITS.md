# PHASE9_ROUND316_P2_LIMITS — P2-316 (tone/VID/vid head/volkey/kfvol/đồng hồ/probe/postfix — bundle Y0EnfW16 GIỮ, tone ĐẠT max 0,049694 dB 0/56 chuỗi đề xuất 5→6, đồng hồ 0/44 trigger kích hoạt tiếp đề xuất, vid head 2/4 chuỗi GIỮ 0, volkey 8/8 max 0,162, kfvol parity max 0,0603 vượt 0,0315 / W1' max 0,0285 đạt, không W1-head spike, postfix mix2 attempt1 trùng W1 GATE-BLOCKED tự khai + rerun sạch đủ 8, DECODE GO poll clear 21:35:42Z, reboot giữa cửa DECODE 21:22:40Z, nộp trước FREEZE 22:35Z)

Đợt 316 mở sched 20:35:51Z 16/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. Setup/verify kit 20:43–20:51Z trước DECODE. DECODE: marker thấy qua poll 20:56:34Z, reboot 21:22:40Z giữa cửa (marker khôi phục poll 21:25:11Z), **GO poll clear 21:35:42Z**. Đo chính 21:36–22:23Z.
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy (gatewait chờ khi W1 mở); watcher mọi run nặng, **0 watch-log** (pf mix2 attempt1 trùng W1 nhưng watcher không kịp tick 2 s — tự khai §5 qua GATE-BLOCKED). LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 315 (§14.2 (q)-315):** tone ĐẠT max 0,048356 dB 0/56 bundle Y0EnfW16, chuỗi 5; VID 0/28 max 0,073547; vid head 0/4, chuỗi GIỮ 0; đồng hồ 0/44 trigger kích hoạt tiếp; volkey 8/8 max 0,162; kfvol parity max 0,0811 vượt / W1' max 0,0285 đạt, chuỗi ≤0,0315 GIỮ 0; postfix attempt bẩn/trùng W1, rerun sạch đủ 8. Việc P2-316 theo (q)-315: tone bundle Y0EnfW16 chuỗi 5 + đồng hồ 0/44 trigger kích hoạt + vid head + volkey/postfix/kfvol + nộp trước FREEZE.
- **Boot: HAI boot — mở đợt `740a2fac-081b-453c-b4db-f4429f5b23aa` uptime -s 20:34:29Z; reboot 21:22:40Z giữa cửa DECODE, boot đo chính `8374009b-73c9-40d2-94d0-f78325967aee`** (kiểm 21:24Z + lúc đóng 22:23Z). Số thứ tự boot do T01/T2/parent phán.
- **Bundle: GIỮ `index-Y0EnfW16.js` (md5 `59198dc76e53fd70a06f6293eca99a7f`, kiểm 20:43Z + mọi pan bundleName Y0EnfW16 + 22:23Z)**. `audioEngine.ts` md5 `4cc961dd…`, `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 20:51Z + 22:23Z).
- **DECODE-316 (P3 thẩm quyền):** gate P2 sạch 20:43–20:51Z (setup/verify); marker thấy poll 20:56:34Z; reboot 21:22:40Z (wait-poller chết, marker /tmp mất rồi khôi phục poll 21:25:11Z); GO poll clear **21:35:42Z**. Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (verify xong 20:51:48Z; poller chỉ stdout).
- **W1-316: 1 ứng viên TỰ KHAI** — pf mix2 attempt1 (§5): W1-ACTIVE lên giữa run ~22:10:19–22:10:33Z (gate qua 22:10:19Z, flat240/nested240 render xong, flat240s GATE-BLOCKED exit=2), out/ flat/nested ghi trước/trong cửa; watcher 0 watch-log (không kịp tick). Gatewait chặn P2 22:11:15–22:14:35Z tới khi W1 đóng. Các run nặng khác gate CLEAR lúc bắt đầu + watcher 0 watch-log. Chờ scan birth/mtime đối chiếu cửa thật (T4/T10/parent phán FINAL — caveat/F).
- **Kit:** `hidden_files/round316-p2/` + `round316-p2-postfix/`, clone từ kit 315, dữ kiện 315 → `ref315/` (57 file) + `ref315pf/` (14 file), rename digit-safe 315→316; `head316-analysis.py` nhãn 315/316 + ref315 (sửa tay gate CLEAR); GATE_MARKERS mọi script đo + gate316.sh + watch-flag316 đủ 26 đường. Postfix ghi md5/start_time từng run + rerun (`postfix316-summary.txt`).
- **Verification kit: KHỚP trên dữ kiện 315 thật** (20:51Z, gate CLEAR, trước DECODE; dữ kiện 315 stage dưới tên 316 + khóa render r315→r316 rồi dọn trước đo thật): tone max 0,048356 / VID 0,073547 khớp từng số; clock 0/44 diff +0,045. Bằng chứng: `round316-p2/verify316-out.txt`.

## §1. Verdict — ĐO MỚI 316 (parent quyết FINAL ở §14.2-316)

- **Tone: ĐẠT — max 0,049694 dB, 0/56 ô kênh ngoài cửa sổ đầu vượt** (ngưỡng 0,055 dB) trên bundle Y0EnfW16 (giữ). Max ở pass d, stereo-mp3-steps pan −0,5 L +0,049694. Pass a/b/c/d max lần lượt 0,045570 / 0,047117 / 0,046687 / 0,049694 dB. Chuỗi đề xuất **5 → 6**. Gồm cửa sổ đầu 0/64 vượt, max gồm đầu = 0,049694. Loop-wrap 0 cả 16 case.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,065811 dB** (pass d, +0,5 R) — biên 0,054189 dB (315: 0,073547). VID gồm đầu = 0,558015 dB (pass d cửa sổ đầu −0,558015; **2/32 vượt gồm đầu**).
- **Vid head: 2/4 — chuỗi đề xuất GIỮ 0** (315: 0/4). Head a **+0,007** / b **−0,113** / c **−0,239** / d **−0,558** dB (giới hạn 0,12). Mean ct đầu 0,382/0,317/0,287/0,206 s; warmup 206/263/225/212, load1 đầu pass 1,08/1,31/0,52/0,36. Dropout thực [0,0,0,0]; loop-wrap vid 0 cả 4.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** — run1–8 max 0,156/0,152/0,162/0,144/0,149/0,154/0,155/0,161 dB. Lag-fit 37–39 ms, residual 0,019–0,043 dB. `probe316-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0285 dB ≤ 0,0315; parity 5 cửa sổ max 0,0603 dB > 0,0315 — chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ cả 4 run). Parity từng run 0,0549/0,0589/0,0603/0,0506. W1' v2 max từng run 0,0235/0,0285/0,0279/0,0248. `probe316-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát theo ngưỡng 0,4** — v2 max từng run 0,1144/0,1657/0,1641/0,1250 dB. Chuỗi không-spike đề xuất **7 → 8** (nền 315 P2 đề xuất 6→7 — parent phán số nền, P4 recon đối chiếu).
- **Đồng hồ: 0/44 case ≥0,90×** (315: 0/44) — mọi pass 0/4; rAF trung bình pass 30,3–46,8 fps, warmup 177–269. **Trigger (f)-266 KÍCH HOẠT TIẾP đề xuất** (0/44 ≤ 5/44). Diff trung bình +0,053 (min −0,017 / max +0,126). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0**.
- **Probe rAF (22:20Z): 60,10 fps idle / 60,10 fps loaded** (601/601 frame, gap max 16,8/16,8 ms). **Profile app: 60,1 idle (longtask 0) / 60,1 loaded fps (longtask 0)** (bundle Y0EnfW16, load1 0,25 lúc 22:21Z).
- **Postfix: mix2 attempt1 trùng W1 (GATE-BLOCKED exit=2, tự khai); 8 run sạch sau rerun** (flat==nested byte-identical, wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978; bản s sạch `63f9fad3`/`999499c0`, start_time 0/0; 0 run bẩn flat) — **chuỗi sạch đề xuất parent phán** (attempt trùng W1 tính theo tiền lệ: chuỗi GIỮ 0; rerun thay thế: 0 → 1). Ducking M1 −25,297/−25,320 (khớp), md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0135 dB.
- **tsc: exit 0** (22:23Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE; 1 ứng viên W1 (pf mix2 attempt1).** **Nộp trước FREEZE 22:35Z**, đủ 3 cờ.

## §2. Tone / VID / vid head (render 21:36Z; pan a–d/q1–q7 21:37–21:48Z, boot 8374009b, bundle Y0EnfW16)
### §2.1 Tone — max 0,049694 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,045570 (mp3 −0,5 L) | 1,08 | 206 |
| b | 0,047117 (wav −0,5 R) | 1,31 | 263 |
| c | 0,046687 (mp3 −0,5 R) | 0,52 | 225 |
| d | **0,049694** (mp3 −0,5 L) | 0,36 | 212 |
Chuỗi đề xuất 5 → 6. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,065811 dB, 0/28 ĐẠT
a 0,055552 (gồm đầu 0,055552) / b 0,060416 (gồm đầu 0,113188) / c 0,054263 (gồm đầu 0,239151) / d **0,065811** (gồm đầu 0,558015) dB (max ngoài đầu từng pass). Biên 0,054189 dB.
### §2.3 Vid head — 2/4, chuỗi đề xuất GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **+0,007** | 0,382 | 206 |
| b | **−0,113** | 0,317 | 263 |
| c | **−0,239** | 0,287 | 225 |
| d | **−0,558** | 0,206 | 212 |
Dropout thực **[0,0,0,0]**.

## §3. Volkey v2 8/8 max 0,162 + kfvol W1' 4/4 max 0,0285, parity max 0,0603 vượt, không spike (volkey 21:50–22:06Z; kfvol 22:07–22:09Z)
Volkey v2 max từng run: 0,156 / 0,152 / 0,162 / 0,144 / 0,149 / 0,154 / 0,155 / 0,161 dB — **8/8 ĐẠT**, 0 trùng W1, 0 watch-log. Lag-fit 37–39 ms; residual 0,019–0,043 dB. `probe316-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 0,0549 / run2 0,0589 / run3 **0,0603** / run4 0,0506 dB — 4/4 vượt 0,0315. W1' v2 max 0,0285 ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ, W1' vẫn đạt — hai thước lệch). W1-head v2 max từng run: 0,1144 / 0,1657 / 0,1641 / 0,1250 — **không spike (ngưỡng 0,4), chuỗi không-spike đề xuất 7 → 8**.

## §4. Đồng hồ — 0/44, trigger kích hoạt tiếp đề xuất (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 206 | 46,8 | +0,014 |
| b | 0/4 | 263 | 40,2 | +0,038 |
| c | 0/4 | 225 | 39,8 | +0,084 |
| d | 0/4 | 212 | 34,1 | +0,072 |
| q1 | 0/4 | 196 | 30,3 | +0,017 |
| q2 | 0/4 | 203 | 33,7 | +0,035 |
| q3 | 0/4 | 177 | 31,2 | +0,034 |
| q4 | 0/4 | 198 | 35,1 | +0,050 |
| q5 | 0/4 | 195 | 33,9 | +0,070 |
| q6 | 0/4 | 210 | 42,2 | +0,120 |
| q7 | 0/4 | 269 | 43,9 | +0,049 |
Tổng **0/44** (315: 0/44); diff toàn đợt **+0,053** (min −0,017 / max +0,126). Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF (22:20Z): idle **60,10** / loaded **60,10 fps**, gap max 16,8/16,8 ms. Profile app (22:21Z, load1 0,25, Y0EnfW16): **60,1 idle (longtask 0) / 60,1 loaded (longtask 0)**.

## §5. Postfix — mix2 attempt1 trùng W1, rerun sạch đủ 8, 0 bẩn (mix 22:10–22:17Z chờ W1; duck/1clip/preview 22:18Z)
**Mix2 attempt1 (22:10:19Z): W1-ACTIVE lên giữa run** — flat240/nested240 render xong, flat240s GATE-BLOCKED exit=2 (`render316pf-mix-run2attempt1.log`); watcher 0 watch-log (W1 lên gần cuối run, không kịp tick 2 s). **Tự khai ứng viên ghi-trong-cửa W1: out/ flat/nested attempt1.** Gatewait 22:11:15–22:14:35Z; rerun mix2 22:16:05Z sạch.
8 run sạch (run1, run2rerun, run3–8; md5/start_time §1, từng run trong `measure316pf-ab-results-run{1..8}.json` + `postfix316-summary.txt`) — **chuỗi sạch đề xuất parent phán** (attempt trùng W1 tính → GIỮ 0; rerun thay thế → 0→1). render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5 §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0135 dB**.

## §6. Render đối chiếu + tsc
Render 21:36Z: RMS khớp 263–315 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / boot + các luồng khác (lúc P2 đóng)
DECODE marker thấy poll 20:56:34Z, reboot 21:22:40Z giữa cửa, marker khôi phục poll 21:25:11Z, GO poll clear 21:35:42Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 1 ứng viên tự khai (pf mix2 attempt1; §5);** W1 cửa quan sát qua gate: mở ~22:10:2x–22:14:35Z (gatewait chặn P2 ngoài attempt trên). Số cửa W1 thật do T4 (thẩm quyền)/T10/parent.
**Boot:** 740a2fac mở đợt → reboot 21:22:40Z → 8374009b suốt đo chính. Bundle Y0EnfW16 giữ; render.js/audioEngine không đổi.
Đã nộp .done lúc P2 đóng: P1, P3, T01, T1, T2, T5, T7 (7 lane, kiểm 22:23Z; T56 LIMITS chưa .done, T8 LIMITS chưa .done). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp trước FREEZE 22:35Z**, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 315 (§0). Thiếu sót trung thực: (1) **Vid head 2/4** (a +0,007, b −0,113, c −0,239, d −0,558) — chuỗi GIỮ 0. (2) **VID gồm cửa sổ đầu 2/32 vượt** (verdict ngoài đầu 0/28 ĐẠT; tone gồm đầu 0/64). (3) **Kfvol parity 0,0603 vượt** (4/4 run) — chuỗi ≤0,0315 đề xuất GIỮ 0; W1' max 0,0285 đạt. (4) **Đồng hồ 0/44** — trigger kích hoạt tiếp đề xuất, chuẩn (ii) vẫn xa. (5) **Postfix mix2 attempt1 trùng W1 tự khai** — rerun sạch đủ 8, 0 bẩn, chuỗi đề xuất parent phán.
Tone ĐẠT 0/56, volkey 8/8, VID 0/28 đạt, postfix 8 run sạch sau rerun, probe/profile ~60 fps, tsc exit 0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 317 (parent quyết FINAL ở §14.2-316)
1. Tone chuỗi **5 → 6** đề xuất (max 0,049694, 0/56, bundle Y0EnfW16 giữ).
2. VID 0,065811 (0/28). Vid head 2/4, chuỗi **GIỮ 0**.
3. Volkey **8/8** max 0,162. Kfvol parity max 0,0603 / W1' max 0,0285, chuỗi ≤0,0315 **GIỮ 0** đề xuất; **không W1-head spike — chuỗi không-spike 7 → 8 đề xuất**.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,053; probe 60,10/60,10 + app 60,1/60,1 fps.
5. Postfix **mix2 attempt1 trùng W1 tự khai, rerun sạch đủ 8** — chuỗi đề xuất parent phán; tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 1 ứng viên W1 tự khai, 0 DECODE — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 316:** `round316-p2/{pan316{a,b,c,d,q1..q7}-results.json, analyze316-results.txt, max316-results.txt, clock316-results.txt, head316-analysis.{py,txt}, warmup316-results.txt, volkey316-preview-run{1..8}.json, volkey316-analyze-run{1..8}.txt, kfvol316-xcheck-results-run{1..4}.json, kfvol316-analyze-run{1..4}.txt, render316{-vk,-kfvol-xcheck}-results.json, probe316-{rvk,kfvol}.json, raf316-probe-results.json, profile316-results.json, tsc316.out, verify316-out.txt, ref315/}` + `round316-p2-postfix/{measure316pf-ab-results-run{1..8}.json, measure316pf-ab-results.json, postfix316-summary.txt, render316pf-mix-run{1,3,4,5,6,7,8}.log, render316pf-mix-run2attempt1.log, render316pf-mix-run2rerun.log, render316pf-duck-results.json + -run.log, render316pf-1clip-results.json + -run.log, preview316pf-results.json + -run.log}`.
