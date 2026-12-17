# PHASE9_ROUND315_P2_LIMITS — P2-315 (tone/VID/vid head/volkey/kfvol/đồng hồ/probe/postfix — bundle Y0EnfW16 GIỮ, tone ĐẠT max 0,048356 dB 0/56 chuỗi đề xuất 4→5, đồng hồ 0/44 trigger kích hoạt tiếp đề xuất, vid head 0/4 chuỗi GIỮ 0, volkey 8/8 max 0,162 (run7 attempt1 trùng W1 guarded-stdout, rerun sạch), kfvol parity max 0,0811 vượt 0,0315 / W1' max 0,0285 đạt, không W1-head spike, postfix mix1/mix4 trùng W1 + mix8/mix1rerun bẩn flat, rerun sạch đủ 8 chuỗi đề xuất parent phán, DECODE GO ~18:18:14Z poll, 3 watch-log tự khai, nộp trước FREEZE 19:35Z)

Đợt 315 mở sched 17:35:51Z 16/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. Setup/verify kit 17:37–17:39Z trước DECODE. DECODE: marker thấy qua poll 17:42:05Z, clear 17:45:24Z (smoke), marker lại 17:45:29Z (driver), **GO poll clear 18:18:14Z**. Đo chính 18:19–19:11Z.
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy (gatewait chờ khi W1 mở); watcher mọi run nặng, **3 watch-log** (volkey run7, pf mix1, pf mix4 — tự khai §5/§7). LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 314 (§14.2 (i)(q)-314):** tone ĐẠT max 0,052502 dB 0/56 bundle Y0EnfW16, chuỗi 4; VID 0/28 max 0,053701; vid head P2 1/4 (P4 0/4), chuỗi GIỮ 0; đồng hồ 0/44 trigger kích hoạt tiếp; volkey 8/8 max 0,162; kfvol parity max 0,0840 vượt / W1' đạt, chuỗi ≤0,0315 GIỮ 0; postfix attempt1 mix1 bẩn, chuỗi 1 → 0 (parent phán attempt bẩn tính). Việc P2-315 theo (q)-314: tone bundle Y0EnfW16 chuỗi 4 + đồng hồ 0/44 trigger kích hoạt + vid head + volkey/postfix/kfvol theo dõi + nộp trước FREEZE.
- **Boot: MỘT boot suốt đợt — `54ee29a0-2f49-45cc-993f-fd5ec29f3704` uptime -s 17:34:16Z** (kiểm lúc mở + lúc đóng 19:11Z, không reboot giữa đợt). Số thứ tự boot do T01/T2/parent phán.
- **Bundle: GIỮ `index-Y0EnfW16.js` (md5 `59198dc76e53fd70a06f6293eca99a7f`, kiểm 17:37Z + mọi pan bundleName Y0EnfW16 + profile bundleMd5 khớp)**. `audioEngine.ts` md5 `4cc961dd…`, `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 17:39Z).
- **DECODE-315 (P3 thẩm quyền):** gate P2 sạch 17:37–17:39Z (setup/verify); marker thấy 17:42:05Z, clear 17:45:24Z, marker lại 17:45:29Z, GO poll clear **18:18:14Z**. Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (verify xong 17:38:28Z; poller chỉ stdout).
- **W1-315: 3 ứng viên TỰ KHAI** — (1) volkey run7 attempt1 (§3): W1-ACTIVE lên 18:45:54Z giữa run (gatewait qua 18:45:52Z), guarded-write từ chối ghi results JSON (in stdout), rerun sạch 18:50:04Z sau khi W1 đóng. (2) pf mix1 attempt1 (§5): W1 lên 18:56:48Z giữa run, guarded-write từ chối results JSON (log chứa JSON stdout), out/ ghi trong cửa. (3) pf mix4 attempt1 (§5): W1 lên 19:01:34Z giữa render, script tự dừng GATE-BLOCKED exit=2, out/ flat/nested ghi trước/trong cửa. Các run nặng khác gate CLEAR lúc bắt đầu + watcher 0 watch-log. Chờ scan birth/mtime đối chiếu cửa thật (T4/T10/parent phán FINAL — caveat/F).
- **Kit:** `hidden_files/round315-p2/` + `round315-p2-postfix/`, clone từ kit 314, dữ kiện 314 → `ref314/` (52 file) + `ref314pf/` (25 file), rename digit-safe 314→315; `head315-analysis.py` nhãn 314/315 + ref314 (sửa tay gate CLEAR); GATE_MARKERS mọi script đo + gate315.sh + watch-flag315 đủ 26 đường. Postfix ghi md5/start_time từng run + rerun (`postfix315-summary.txt`).
- **Verification kit: KHỚP trên dữ kiện 314 thật** (17:38Z, gate CLEAR, trước DECODE; dữ kiện 314 stage dưới tên 315 + khóa render r314→r315 rồi dọn trước đo thật): tone max 0,052502 / VID 0,053701 khớp từng số; clock 0/44 diff +0,044. Bằng chứng: `round315-p2/verify315-out.txt`.

## §1. Verdict — ĐO MỚI 315 (parent quyết FINAL ở §14.2-315)

- **Tone: ĐẠT — max 0,048356 dB, 0/56 ô kênh ngoài cửa sổ đầu vượt** (ngưỡng 0,055 dB) trên bundle Y0EnfW16 (giữ). Max ở pass a, stereo-mp3-steps pan −0,5 L +0,048356. Pass a/b/c/d max lần lượt 0,048356 / 0,047668 / 0,046339 / 0,044103 dB. Chuỗi đề xuất **4 → 5**. Gồm cửa sổ đầu 0/64 vượt, max gồm đầu = 0,048356. Loop-wrap 0 cả 16 case.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,073547 dB** (pass d, +0,5 L) — biên 0,046453 dB (314: 0,053701). VID gồm đầu = 0,297297 dB (pass c cửa sổ đầu −0,297297; **4/32 vượt gồm đầu**).
- **Vid head: 0/4 — chuỗi đề xuất GIỮ 0** (314 P2: 1/4). Head a **−0,231** / b **−0,142** / c **−0,297** / d **−0,131** dB. Mean ct đầu 0,317/0,363/0,255/0,326 s; warmup 276/182/192/277, load1 đầu pass 5,34/4,58/2,13/0,93. Dropout thực [0,0,0,0]; loop-wrap vid 0 cả 4.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** — run1–8 max 0,148/0,150/0,158/0,125/0,159/0,162/0,159/0,161 dB (run7/8 là rerun sạch sau W1, §3). Lag-fit 37–41 ms, residual 0,017–0,055 dB. `probe315-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0285 dB ≤ 0,0315; parity 5 cửa sổ max 0,0811 dB > 0,0315 — chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ cả 4 run). Parity từng run 0,0654/0,0540/0,0811/0,0448. W1' v2 max từng run 0,0240/0,0231/0,0285/0,0272. `probe315-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát theo ngưỡng 0,4** — v2 max từng run 0,1633/0,1133/0,1638/0,1115 dB. Chuỗi không-spike đề xuất **6 → 7** (nền 314 P2 đề xuất 5→6 — parent phán số nền, P4 recon đối chiếu).
- **Đồng hồ: 0/44 case ≥0,90×** (314: 0/44) — mọi pass 0/4; rAF trung bình pass 31,2–42,8 fps, warmup 172–277. **Trigger (f)-266 KÍCH HOẠT TIẾP đề xuất** (0/44 ≤ 5/44). Diff trung bình +0,045 (min −0,037 / max +0,134). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0**.
- **Probe rAF (19:09Z): 60,10 fps idle / 60,10 fps loaded** (601/602 frame, gap max 16,8/16,8 ms). **Profile app: 60,1 idle (longtask 0) / 59,9 loaded fps (longtask 0)** (bundle Y0EnfW16, load1 0,58 lúc 19:09Z).
- **Postfix: mix1 attempt1 trùng W1 (guarded, tự khai) + mix4 attempt1 trùng W1 (GATE-BLOCKED exit=2, tự khai) + mix8 attempt1 BẨN flat (5fc2ecd2, start_time flat 0 vs nested 0,978) + mix1 rerun1 BẨN flat (5fc2ecd2); rerun sạch đủ 8 run** (flat==nested byte-identical, wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978; bản s sạch `63f9fad3`/`999499c0`, start_time 0/0) — **chuỗi sạch đề xuất parent phán** (attempt bẩn tính theo tiền lệ 314: chuỗi GIỮ 0; rerun thay thế: 0 → 1). Ducking M1 −25,297/−25,320 (khớp), md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0139 dB.
- **tsc: exit 0** (19:10Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE; 3 ứng viên W1 (volkey run7 attempt1, pf mix1 attempt1, pf mix4 attempt1).** **Nộp trước FREEZE 19:35Z**, đủ 3 cờ.

## §2. Tone / VID / vid head (render 18:19Z; pan a–d/q1–q7 18:20–18:32Z, boot 54ee29a0, bundle Y0EnfW16)
### §2.1 Tone — max 0,048356 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **0,048356** (mp3 −0,5 L) | 5,34 | 276 |
| b | 0,047668 (mp3 −0,5 L) | 4,58 | 182 |
| c | 0,046339 (mp3 −0,5 R) | 2,13 | 192 |
| d | 0,044103 (mp3 −0,5 L) | 0,93 | 277 |
Chuỗi đề xuất 4 → 5. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,073547 dB, 0/28 ĐẠT
a **0,053101** (gồm đầu 0,230662) / b 0,072646 (gồm đầu 0,141504) / c 0,069509 (gồm đầu 0,297297) / d 0,073547 (gồm đầu 0,130900) dB (max ngoài đầu từng pass). Biên 0,046453 dB.
### §2.3 Vid head — 0/4, chuỗi đề xuất GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,231** | 0,317 | 276 |
| b | **−0,142** | 0,363 | 182 |
| c | **−0,297** | 0,255 | 192 |
| d | **−0,131** | 0,326 | 277 |
Dropout thực **[0,0,0,0]**.

## §3. Volkey v2 8/8 (run7 attempt1 trùng W1, rerun sạch) + kfvol W1' 4/4 max 0,0285, parity max 0,0811 vượt, không spike (volkey 18:34–18:53Z; kfvol 18:54–18:56Z)
Volkey v2 max từng run: 0,148 / 0,150 / 0,158 / 0,125 / 0,159 / 0,162 / 0,159 / 0,161 dB — **8/8 ĐẠT**. Lag-fit 37–41 ms; residual 0,017–0,055 dB. `probe315-rvk.json` start_time 0,0.
**Run7 attempt1 (18:45:52Z): W1-ACTIVE lên 18:45:54Z giữa run** (watch-log FLAG-HIEN từ 18:45:54Z; gatewait đã qua trước khi W1 mở, guarded-write từ chối ghi results JSON — JSON in stdout, không file nào ghi trong cửa phía volkey). **Tự khai ứng viên trùng cửa W1.** Rerun run7 18:50:04Z + run8 18:51:58Z gate CLEAR sạch.
Kfvol parity 5 cửa sổ: run1 0,0654 / run2 0,0540 / run3 **0,0811** / run4 0,0448 dB — 4/4 vượt 0,0315. W1' v2 max 0,0285 ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ, W1' vẫn đạt — hai thước lệch). W1-head v2 max từng run: 0,1633 / 0,1133 / 0,1638 / 0,1115 — **không spike (ngưỡng 0,4), chuỗi không-spike đề xuất 6 → 7**.

## §4. Đồng hồ — 0/44, trigger kích hoạt tiếp đề xuất (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 276 | 32,9 | +0,009 |
| b | 0/4 | 182 | 33,2 | +0,034 |
| c | 0/4 | 192 | 31,2 | +0,024 |
| d | 0/4 | 277 | 36,9 | +0,065 |
| q1 | 0/4 | 205 | 34,9 | +0,102 |
| q2 | 0/4 | 178 | 31,4 | −0,005 |
| q3 | 0/4 | 177 | 32,0 | +0,012 |
| q4 | 0/4 | 172 | 33,0 | +0,026 |
| q5 | 0/4 | 197 | 42,8 | +0,050 |
| q6 | 0/4 | 193 | 34,8 | +0,077 |
| q7 | 0/4 | 221 | 37,4 | +0,097 |
Tổng **0/44** (314: 0/44); diff toàn đợt **+0,045** (min −0,037 / max +0,134). Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF (19:09Z): idle **60,10** / loaded **60,10 fps**, gap max 16,8/16,8 ms. Profile app (19:09Z, load1 0,58, Y0EnfW16): **60,1 idle (longtask 0) / 59,9 loaded (longtask 0)**.

## §5. Postfix — mix1/mix4 trùng W1, mix8+mix1rerun1 bẩn, rerun sạch đủ 8 (mix 18:56–19:08Z chờ W1; duck/1clip/preview 19:08–19:09Z)
**Mix1 attempt1 (18:56:36–18:56:51Z): W1-ACTIVE lên 18:56:48Z giữa run** (watch-log FLAG-HIEN từ 18:56:48Z; gatewait đã qua trước khi W1 mở, guarded-write từ chối ghi results JSON — JSON in stdout vào `render315pf-mix-run1attempt1.log`; md5 out/ lúc đó sạch `9247185e`). **Tự khai ứng viên ghi-trong-cửa W1: file out/ + log postfix của attempt1.**
**Mix4 attempt1 (19:01:30Z): W1-ACTIVE lên 19:01:34Z giữa render** — script tự phát hiện marker sau render flat/nested, dừng GATE-BLOCKED exit=2 (`render315pf-mix-run4attempt1.log`); summary run4 lúc đó ghi trên out/ cũ (không hợp lệ, đã thay bằng rerun). **Tự khai ứng viên ghi-trong-cửa W1: out/ flat/nested attempt1.**
**Mix8 attempt1 (19:06:18Z): BẨN** — flat240 start_time 0 vs nested240 0,978, flat240.wav md5 `5fc2ecd2` ≠ nested `9247185e` (không trùng W1, 0 watch-log). **Mix1 rerun1 (19:07:29Z) cũng BẨN** cùng md5 `5fc2ecd2`; rerun2 (19:08:20Z) sạch. Rerun mix4 (19:07:43Z) + mix8 (19:07:57Z) sạch.
8 run sạch sau rerun (md5/start_time §1, từng run + rerun trong `measure315pf-ab-results-run{1..8}.json` + `postfix315-summary.txt`) — **chuỗi sạch đề xuất parent phán** (attempt bẩn tính theo tiền lệ 314 → GIỮ 0; rerun thay thế → 0→1). render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5 §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0139 dB**.

## §6. Render đối chiếu + tsc
Render 18:19Z: RMS khớp 263–314 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / boot + các luồng khác (lúc P2 đóng)
DECODE marker thấy 17:42:05Z, clear 17:45:24Z, marker lại 17:45:29Z, GO poll clear 18:18:14Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 3 ứng viên tự khai (volkey run7 attempt1, pf mix1 attempt1, pf mix4 attempt1; §3/§5);** W1 cửa quan sát qua gate/watcher: mở ~18:45:54–18:50:04Z, lại ~18:56:48–19:00:51Z, lại ~19:01:34–19:05:25Z (gatewait chặn P2 ngoài 3 attempt trên). Số cửa W1 thật do T4 (thẩm quyền)/T10/parent.
**Boot:** 54ee29a0 suốt đợt, không reboot. Bundle Y0EnfW16 giữ; render.js/audioEngine không đổi.
Đã nộp .done lúc P2 đóng: P1, P3, T01, T1, T2, T4, T56, T5, T7, T8, T9 (11 lane, kiểm 19:11Z). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp trước FREEZE 19:35Z**, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 314 (§0). Thiếu sót trung thực: (1) **Vid head 0/4** (a −0,231, b −0,142, c −0,297, d −0,131) — chuỗi GIỮ 0. (2) **VID gồm cửa sổ đầu 4/32 vượt** (verdict ngoài đầu 0/28 ĐẠT; tone gồm đầu 0/64). (3) **Kfvol parity 0,0811 vượt** (4/4 run) — chuỗi ≤0,0315 đề xuất GIỮ 0; W1' max 0,0285 đạt. (4) **Đồng hồ 0/44** — trigger kích hoạt tiếp đề xuất, chuẩn (ii) vẫn xa. (5) **Postfix attempt bẩn/trùng W1** — mix8 + mix1rerun1 bẩn flat `5fc2ecd2`, mix1/mix4 attempt1 trùng W1 tự khai, rerun sạch đủ 8, chuỗi đề xuất parent phán. (6) **Volkey run7 attempt1 trùng W1** — guarded-stdout, rerun sạch.
Tone ĐẠT 0/56, volkey 8/8, VID 0/28 đạt, postfix 8 run sạch sau rerun, probe/profile ~60 fps, tsc exit 0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 316 (parent quyết FINAL ở §14.2-315)
1. Tone chuỗi **4 → 5** đề xuất (max 0,048356, 0/56, bundle Y0EnfW16 giữ).
2. VID 0,073547 (0/28). Vid head 0/4, chuỗi **GIỮ 0**.
3. Volkey **8/8** max 0,162. Kfvol parity max 0,0811 / W1' max 0,0285, chuỗi ≤0,0315 **GIỮ 0** đề xuất; **không W1-head spike — chuỗi không-spike 6 → 7 đề xuất**.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,045; probe 60,10/60,10 + app 60,1/59,9 fps.
5. Postfix **attempt bẩn/trùng W1 tự khai, rerun sạch đủ 8** — chuỗi đề xuất parent phán; tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 3 ứng viên W1 tự khai, 0 DECODE — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 315:** `round315-p2/{pan315{a,b,c,d,q1..q7}-results.json, analyze315-results.txt, max315-results.txt, clock315-results.txt, head315-analysis.{py,txt}, warmup315-results.txt, volkey315-preview-run{1..8}.json, volkey315-analyze-run{1..8}.txt, kfvol315-xcheck-results-run{1..4}.json, kfvol315-analyze-run{1..4}.txt, render315{-vk,-kfvol-xcheck}-results.json, probe315-{rvk,kfvol}.json, raf315-probe-results.json, profile315-results.json, tsc315.out, verify315-out.txt, ref314/}` + `round315-p2-postfix/{measure315pf-ab-results-run{1..8}.json, measure315pf-ab-results.json, postfix315-summary.txt, render315pf-mix-run{2,3,5,6,7}.log, render315pf-mix-run{1,4,8}attempt1.log, render315pf-mix-run{1,4,8}rerun.log, render315pf-mix-run1rerun2.log, render315pf-duck-results.json + -run.log, render315pf-1clip-results.json + -run.log, preview315pf-results.json + -run.log}` + watch-log `/tmp/round315-p2/{volkey315-run7,pf315-mix1,pf315-mix4}-watch.log`.
