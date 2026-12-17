# PHASE9_ROUND317_P2_LIMITS — P2-317 (tone/VID/vid head/volkey/kfvol/đồng hồ/probe/postfix — bundle Y0EnfW16 GIỮ, tone ĐẠT max 0,049116 dB 0/56 chuỗi đề xuất 6→7, đồng hồ 0/44 trigger kích hoạt tiếp đề xuất, vid head 2/4 chuỗi GIỮ 0, volkey 8/8 max 0,164, kfvol parity max 0,0778 vượt 0,0315 / W1' max 0,0273 đạt, không W1-head spike, postfix run6/run8 attempt1 bẩn flat/nested + rerun sạch đủ 8, DECODE GO poll clear 00:22:41Z, nộp trước FREEZE 01:35Z)

Đợt 317 mở sched 23:35:51Z 16/12/2026; FREEZE 01:35Z 17/12; hạn cứng 02:35Z. Setup/verify kit 23:37–23:39Z trước DECODE. DECODE: marker thấy qua poll 23:45:10Z, **GO poll clear 00:22:41Z**. Đo chính 00:23–01:09Z.
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy; watcher mọi run nặng, **0 watch-log**. LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 316 (§14.2 (q)-316):** tone ĐẠT max 0,049694 dB 0/56 bundle Y0EnfW16, chuỗi 6; VID 0/28 max 0,065811; vid head 2/4, chuỗi GIỮ 0; đồng hồ 0/44 trigger kích hoạt tiếp; volkey 8/8 max 0,162; kfvol parity max 0,0603 vượt / W1' max 0,0285 đạt, chuỗi ≤0,0315 GIỮ 0; postfix mix2 attempt1 trùng W1, rerun sạch đủ 8, chuỗi GIỮ 0. Việc P2-317 theo (q)-316: tone bundle Y0EnfW16 chuỗi 6 + đồng hồ 0/44 trigger kích hoạt + vid head + volkey/postfix/kfvol + nộp trước FREEZE.
- **Boot: MỘT boot suốt đợt `0fda70d7-4802-487c-bba8-96b691f10c86` uptime -s 23:34:48Z** (kiểm 23:37Z + lúc đóng). Số thứ tự boot do T01/T2/parent phán.
- **Bundle: GIỮ `index-Y0EnfW16.js` (md5 `59198dc76e53fd70a06f6293eca99a7f`, kiểm 23:37Z + mọi pan bundleName Y0EnfW16 + lúc đóng)**. `audioEngine.ts` md5 `4cc961dd…`, `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-317 (P3 thẩm quyền):** gate P2 sạch 23:37–23:39Z (setup/verify); marker thấy poll 23:45:10Z; GO poll clear **00:22:41Z**. Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (verify xong 23:38:39Z; poller chỉ stdout).
- **W1-317: 0 ứng viên TỰ KHAI** — mọi run nặng gate CLEAR lúc bắt đầu + watcher 0 watch-log; gate chưa từng chặn P2 tới lúc đóng. Chờ scan birth/mtime đối chiếu cửa thật (T4/T10/parent phán FINAL — caveat/F).
- **Kit:** `hidden_files/round317-p2/` + `round317-p2-postfix/`, clone từ kit 316, dữ kiện 316 → `ref316/` (52 file) + `ref316pf/` (25 file), rename digit-safe 316→317; `head317-analysis.py` nhãn 316/317 + ref316; GATE_MARKERS mọi script đo + gate317.sh + watch-flag317 đủ 26 đường. Postfix ghi md5/start_time từng run + attempt/rerun (`postfix317-summary.txt`).
- **Verification kit: KHỚP trên dữ kiện 316 thật** (23:38Z, gate CLEAR, trước DECODE; dữ kiện 316 stage dưới tên 317 + khóa render r316→r317 rồi dọn trước đo thật): tone max 0,049694 / VID 0,065811 khớp từng số; clock 0/44 diff +0,053. Bằng chứng: `round317-p2/verify317-out.txt`.

## §1. Verdict — ĐO MỚI 317 (parent quyết FINAL ở §14.2-317)

- **Tone: ĐẠT — max 0,049116 dB, 0/56 ô kênh ngoài cửa sổ đầu vượt** (ngưỡng 0,055 dB) trên bundle Y0EnfW16 (giữ). Max ở pass c, stereo-mp3-steps pan −0,5 R +0,049116. Pass a/b/c/d max lần lượt 0,048898 / 0,044571 / 0,049116 / 0,046075 dB. Chuỗi đề xuất **6 → 7**. Gồm cửa sổ đầu 0/64 vượt, max gồm đầu = 0,049116. Loop-wrap 0 cả 16 case.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,073695 dB** (pass b, +0,5 R) — biên 0,046305 dB (316: 0,065811). VID gồm đầu = 0,261354 dB (pass b cửa sổ đầu −0,261354; **2/32 vượt gồm đầu**).
- **Vid head: 2/4 — chuỗi đề xuất GIỮ 0** (316: 2/4). Head a **−0,139** / b **−0,261** / c **+0,019** / d **−0,060** dB (giới hạn 0,12). Mean ct đầu 0,305/0,290/0,430/0,336 s; warmup 169/191/197/204, load1 đầu pass 0,73/0,47/7,61/12,05. Dropout thực [0,0,0,0]; loop-wrap vid 0 cả 4.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,164 dB** — run1–8 max 0,162/0,154/0,142/0,151/0,157/0,160/0,164/0,162 dB. Lag-fit 37–40 ms, residual 0,019–0,038 dB. `probe317-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0273 dB ≤ 0,0315; parity 5 cửa sổ max 0,0778 dB > 0,0315 — chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ 3/4 run: 0,0356/0,0491/0,0778/0,0243). W1' v2 max từng run 0,0259/0,0232/0,0273/0,0227. `probe317-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát theo ngưỡng 0,4** — v2 max từng run 0,0721/0,0719/0,1633/0,0133 dB. Chuỗi không-spike đề xuất parent phán số nền (316 P2 đề xuất 7→8, parent §14.2-316 không chốt riêng chuỗi này; P4 recon đối chiếu).
- **Đồng hồ: 0/44 case ≥0,90×** (316: 0/44) — mọi pass 0/4; rAF trung bình pass 29,8–40,3 fps, warmup 169–228. **Trigger (f)-266 KÍCH HOẠT TIẾP đề xuất** (0/44 ≤ 5/44). Diff trung bình +0,042 (min −0,020 / max +0,139). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0**.
- **Probe rAF (01:07Z): 60,10 fps idle / 60,10 fps loaded** (601/602 frame, gap max 16,8/16,8 ms). **Profile app: 59,9 idle (longtask 0) / 59,0 loaded fps (longtask 2, tổng 111 ms)** (bundle Y0EnfW16, load1 2,05 lúc 01:08Z).
- **Postfix: run6 attempt1 bẩn flat (wav `5fc2ecd2`, mp4 `af1e35a4`, start_time flat 0) + run8 attempt1 bẩn nested (cùng md5 bẩn, start_time nested 0); rerun cả hai sạch — 8 run sạch sau rerun** (flat==nested byte-identical, wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978; bản s sạch `63f9fad3`/`999499c0`, start_time 0/0) — **chuỗi sạch đề xuất parent phán** (attempt bẩn tính theo tiền lệ: chuỗi GIỮ 0; rerun thay thế: 0 → 1). Ducking M1 −25,297/−25,320 (khớp), md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0151 dB.
- **tsc: exit 0** (01:09Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE; 0 ứng viên W1.** **Nộp trước FREEZE 01:35Z**, đủ 3 cờ.

## §2. Tone / VID / vid head (render 00:23Z; pan a–d/q1–q7 00:24–00:37Z, boot 0fda70d7, bundle Y0EnfW16)
### §2.1 Tone — max 0,049116 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,048898 (mp3 −0,5 L) | 0,73 | 169 |
| b | 0,044571 (wav −0,5 L) | 0,47 | 191 |
| c | **0,049116** (mp3 −0,5 R) | 7,61 | 197 |
| d | 0,046075 (mp3 +0,5 L) | 12,05 | 204 |
Chuỗi đề xuất 6 → 7. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,073695 dB, 0/28 ĐẠT
a 0,047982 (gồm đầu 0,138538) / b **0,073695** (gồm đầu 0,261354) / c 0,048376 (gồm đầu 0,048376) / d 0,059051 (gồm đầu 0,059853) dB (max ngoài đầu từng pass). Biên 0,046305 dB.
### §2.3 Vid head — 2/4, chuỗi đề xuất GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,139** | 0,305 | 169 |
| b | **−0,261** | 0,290 | 191 |
| c | **+0,019** | 0,430 | 197 |
| d | **−0,060** | 0,336 | 204 |
Dropout thực **[0,0,0,0]**.

## §3. Volkey v2 8/8 max 0,164 + kfvol W1' 4/4 max 0,0273, parity max 0,0778 vượt, không spike (volkey 00:42–00:58Z; kfvol 00:59–01:01Z)
Volkey v2 max từng run: 0,162 / 0,154 / 0,142 / 0,151 / 0,157 / 0,160 / 0,164 / 0,162 dB — **8/8 ĐẠT**, 0 trùng W1, 0 watch-log. Lag-fit 37–40 ms; residual 0,019–0,038 dB. `probe317-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 0,0356 / run2 0,0491 / run3 **0,0778** / run4 0,0243 dB — 3/4 vượt 0,0315. W1' v2 max 0,0273 ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ, W1' vẫn đạt — hai thước lệch). W1-head v2 max từng run: 0,0721 / 0,0719 / 0,1633 / 0,0133 — **không spike (ngưỡng 0,4), chuỗi không-spike đề xuất parent phán số nền**.

## §4. Đồng hồ — 0/44, trigger kích hoạt tiếp đề xuất (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 169 | 33,9 | +0,005 |
| b | 0/4 | 191 | 31,0 | +0,051 |
| c | 0/4 | 197 | 33,0 | +0,028 |
| d | 0/4 | 204 | 32,7 | +0,047 |
| q1 | 0/4 | 198 | 31,1 | −0,009 |
| q2 | 0/4 | 213 | 33,4 | +0,012 |
| q3 | 0/4 | 199 | 31,3 | +0,071 |
| q4 | 0/4 | 191 | 40,3 | +0,059 |
| q5 | 0/4 | 225 | 38,3 | +0,095 |
| q6 | 0/4 | 228 | 34,0 | +0,064 |
| q7 | 0/4 | 181 | 29,8 | +0,040 |
Tổng **0/44** (316: 0/44); diff toàn đợt **+0,042** (min −0,020 / max +0,139). Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF (01:07Z): idle **60,10** / loaded **60,10 fps**, gap max 16,8/16,8 ms. Profile app (01:08Z, load1 2,05, Y0EnfW16): **59,9 idle (longtask 0) / 59,0 loaded (longtask 2, 111 ms)**.

## §5. Postfix — run6/run8 attempt1 bẩn, rerun sạch đủ 8 (mix 01:02–01:06Z; duck/1clip/preview 01:06–01:07Z)
**Run6 attempt1 (01:03:47–01:04:08Z): flat240 bẩn** — wav `5fc2ecd2` / mp4 `af1e35a4`, start_time flat 0 (nested sạch); **run8 attempt1 (01:04:29–01:04:50Z): nested240 bẩn** — cùng md5 bẩn, start_time nested 0 (flat sạch). Gate CLEAR cả hai lúc bắt đầu + watcher 0 watch-log (không trùng W1 theo gate). Rerun run6 01:05:49Z + run8 01:06:10Z đều sạch.
8 run sạch (run1–5, run6rerun, run7, run8rerun; md5/start_time §1, từng run + attempt trong `measure317pf-ab-results-run{1..8}.json` + `measure317pf-ab-results-run{6,8}attempt1.json` + `postfix317-summary.txt`) — **chuỗi sạch đề xuất parent phán** (attempt bẩn tính → GIỮ 0; rerun thay thế → 0→1). render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5 §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0151 dB**.

## §6. Render đối chiếu + tsc
Render 00:23Z: RMS khớp 263–316 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / boot + các luồng khác (lúc P2 đóng)
DECODE marker thấy poll 23:45:10Z, GO poll clear 00:22:41Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai;** gate chưa từng chặn P2, watcher 0 watch-log suốt đo chính. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent.
**Boot:** 0fda70d7 suốt đợt. Bundle Y0EnfW16 giữ; render.js/audioEngine không đổi.
Đã nộp .done lúc P2 đóng: P1, P3, T01, T1, T2, T5, T7, T8, T56 (9 lane, kiểm 01:09Z). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp trước FREEZE 01:35Z**, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 316 (§0). Thiếu sót trung thực: (1) **Vid head 2/4** (a −0,139, b −0,261, c +0,019, d −0,060) — chuỗi GIỮ 0. (2) **VID gồm cửa sổ đầu 2/32 vượt** (verdict ngoài đầu 0/28 ĐẠT; tone gồm đầu 0/64). (3) **Kfvol parity 0,0778 vượt** (3/4 run) — chuỗi ≤0,0315 đề xuất GIỮ 0; W1' max 0,0273 đạt. (4) **Đồng hồ 0/44** — trigger kích hoạt tiếp đề xuất, chuẩn (ii) vẫn xa. (5) **Postfix run6/run8 attempt1 bẩn** (flat/nested, start_time 0) — rerun sạch đủ 8, chuỗi đề xuất parent phán. (6) **Profile loaded longtask 2** (111 ms) — fps 59,0.
Tone ĐẠT 0/56, volkey 8/8, VID 0/28 đạt, postfix 8 run sạch sau rerun, probe ~60 fps, tsc exit 0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 318 (parent quyết FINAL ở §14.2-317)
1. Tone chuỗi **6 → 7** đề xuất (max 0,049116, 0/56, bundle Y0EnfW16 giữ).
2. VID 0,073695 (0/28). Vid head 2/4, chuỗi **GIỮ 0**.
3. Volkey **8/8** max 0,164. Kfvol parity max 0,0778 / W1' max 0,0273, chuỗi ≤0,0315 **GIỮ 0** đề xuất; **không W1-head spike — chuỗi không-spike parent phán số nền**.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,042; probe 60,10/60,10 + app 59,9/59,0 fps.
5. Postfix **run6/run8 attempt1 bẩn, rerun sạch đủ 8** — chuỗi đề xuất parent phán; tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 317:** `round317-p2/{pan317{a,b,c,d,q1..q7}-results.json, analyze317-results.txt, max317-results.txt, clock317-results.txt, head317-analysis.{py,txt}, warmup317-results.txt, volkey317-preview-run{1..8}.json, volkey317-analyze-run{1..8}.txt, kfvol317-xcheck-results-run{1..4}.json, kfvol317-analyze-run{1..4}.txt, render317{-vk,-kfvol-xcheck}-results.json, probe317-{rvk,kfvol}.json, raf317-probe-results.json, profile317-results.json, tsc317.out, verify317-out.txt, ref316/}` + `round317-p2-postfix/{measure317pf-ab-results-run{1..8}.json, measure317pf-ab-results-run{6,8}attempt1.json, measure317pf-ab-results.json, postfix317-summary.txt, render317pf-mix-run{1,2,3,4,5,7}.log, render317pf-mix-run{6,8}attempt1.log, render317pf-mix-run{6,8}rerun.log, render317pf-duck-results.json + -run.log, render317pf-1clip-results.json + -run.log, preview317pf-results.json + -run.log}`.
