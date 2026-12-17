# PHASE9_ROUND313_P2_LIMITS — P2-313 (tone/VID/vid head/volkey/kfvol/đồng hồ/probe/postfix — bundle FLIP DsQD9ZZ3→Y0EnfW16, tone ĐẠT max 0,046220 dB 0/56 chuỗi đề xuất 2→3, đồng hồ 0/44 trigger kích hoạt tiếp đề xuất, vid head 2/4 chuỗi GIỮ 0, volkey 8/8 max 0,162, kfvol parity max 0,0841 vượt 0,0315 / W1' max 0,0299 đạt, không W1-head spike, postfix 8/8 sạch chuỗi đề xuất 0→1, DECODE GO 12:21:34Z, reboot giữa đo kfvol 12:51:57Z, 0 ứng viên DECODE/W1, nộp trước FREEZE 13:35Z)

Đợt 313 mở sched 11:35:51Z 16/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. Setup/verify kit 11:38–11:42Z trước DECODE. DECODE: smoke marker thấy qua poll 11:44:56Z, clear 11:47:36Z; driver marker thấy 11:48:20Z, **GO 12:21:34Z** (log driver P3; poll P2 clear 12:21:41Z). Đo chính 12:24:28–12:58:39Z (reboot 12:51:57Z cắt kfvol run2, rerun sạch — §7).
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy; watcher mọi run nặng, **0 watch-log** toàn đợt. LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 312 (§14.2 (i)(q)-312):** tone ĐẠT max 0,050386 dB 0/56 bundle DsQD9ZZ3, chuỗi 2; VID 0/28 max 0,080335; vid head P2 3/4, chuỗi GIỮ 0; đồng hồ 0/44 trigger kích hoạt tiếp; volkey 8/8 max 0,161; kfvol parity max 0,0837 vượt / W1' max 0,0304 đạt, chuỗi ≤0,0315 GIỮ 0; postfix 7/8 bẩn run4 nested, chuỗi 0. Việc P2-313 theo (q)-312: tone bundle DsQD9ZZ3 chuỗi 2 + đồng hồ 0/44 trigger kích hoạt + vid head + volkey/postfix/kfvol theo dõi + nộp trước FREEZE.
- **Boot: HAI boot — mở `186daf4c-3b63-4a1e-8c56-174db0c7865a` uptime -s 11:23:24Z (setup/verify + chờ DECODE + đo chính tới volkey/kfvol run1); reboot 12:51:57Z sang `1ad079bb-bfa1-4324-b60f-59cddad27ec7`** (cắt kfvol run2 đang chạy — partial results FAIL đã bỏ, rerun run2–4 sạch trên boot mới; mọi đo còn lại trên boot mới). Số thứ tự reboot/boot do T01/T2/parent phán.
- **Bundle: FLIP trong cửa DECODE — `index-DsQD9ZZ3.js` (md5 `6e67c686…`, kiểm 11:38Z) → `index-Y0EnfW16.js` (md5 `59198dc76e53fd70a06f6293eca99a7f`, kiểm 12:22Z + mọi pan/profile bundleName Y0EnfW16)**. Đo 313 trên bundle MỚI Y0EnfW16. `audioEngine.ts` md5 `4cc961dd…`, `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 11:41Z + 12:22Z).
- **DECODE-313 (P3 thẩm quyền):** gate P2 sạch 11:38–11:42Z (setup/verify); smoke marker thấy qua poll stdout 11:44:56Z, clear 11:47:36Z; driver marker thấy 11:48:20Z; GO **12:21:34Z** (LIMITS P3; poll P2 clear 12:21:41Z). Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (setup/verify xong 11:41:52Z; poller chỉ stdout).
- **W1-313: 0 ứng viên tự khai** — mọi run nặng gate CLEAR lúc bắt đầu + watcher 0 watch-log (`/tmp/round313-p2/*-watch.log` không tồn tại lúc driver xong 12:58:39Z). Chờ scan birth/mtime đối chiếu cửa thật (T3/T4/T10/parent phán FINAL).
- **Kit:** `hidden_files/round313-p2/` + `round313-p2-postfix/`, clone từ kit 312, dữ kiện 312 → `ref312/` (52 file) + `ref312pf/` (24 file), rename digit-safe 312→313; `head313-analysis.py` nhãn 312/313 + ref312 (sửa tay gate CLEAR); GATE_MARKERS mọi script đo + gate313.sh + watch-flag313 đủ 26 đường. Postfix ghi md5/start_time từng run (`postfix313-summary.txt`).
- **Verification kit: KHỚP trên dữ kiện 312 thật** (11:41Z, gate CLEAR, trước DECODE; dữ kiện 312 stage dưới tên 313 + khóa render r312→r313 rồi dọn trước đo thật): tone max 0,050386 / VID 0,080335 khớp từng số; clock 0/44 diff +0,052. Bằng chứng: `round313-p2/verify313-out.txt`.

## §1. Verdict — ĐO MỚI 313 (parent quyết FINAL ở §14.2-313)

- **Tone: ĐẠT — max 0,046220 dB, 0/56 ô kênh ngoài cửa sổ đầu vượt** (ngưỡng 0,055 dB) trên bundle Y0EnfW16 (flip từ DsQD9ZZ3). Max ở pass a, stereo-mp3-steps pan −0,5 L +0,046220. Pass a/b/c/d max lần lượt 0,046220 / 0,044035 / 0,045869 / 0,045070 dB. Chuỗi đề xuất **2 → 3** (qua flip — parent phán). Gồm cửa sổ đầu 0/64 vượt, max gồm đầu = 0,046220. Loop-wrap 0 cả 16 case.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,062799 dB** (pass b, −0,5 L) — biên 0,057201 dB (312: 0,080335). VID gồm đầu = 0,164866 dB (pass b cửa sổ đầu −0,164866; **2/32 vượt gồm đầu**, pass a −0,147118).
- **Vid head: 2/4 — chuỗi đề xuất GIỮ 0** (312: 3/4). Head a **−0,147** / b **−0,165** / c **0,000** / d **−0,069** dB. Mean ct đầu 0,347/0,296/0,352/0,285 s; warmup 211/315/246/226, load1 đầu pass 0,30/0,11/3,80/8,41. Dropout thực [0,0,0,0]; loop-wrap vid 0 cả 4.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** — run1–8 max 0,158/0,153/0,150/0,149/0,156/0,162/0,160/0,162 dB. Lag-fit 36–38 ms, residual 0,019–0,034 dB. `probe313-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0299 dB ≤ 0,0315; parity 5 cửa sổ max 0,0841 dB > 0,0315 — chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ cả 4 run). Parity từng run 0,0776/0,0614/0,0841/0,0827. W1' v2 max từng run 0,0262/0,0268/0,0299/0,0291. `probe313-kfvol.json` start_time 0,0. Run1 trên boot cũ, run2–4 rerun trên boot mới sau reboot (§7).
- **W1-head spike: KHÔNG tái phát theo ngưỡng 0,4** — v2 max từng run 0,1658/0,1632/0,1630/0,1640 dB. Chuỗi không-spike đề xuất **4 → 5** (nền 312 đề xuất 3→4 — parent phán số nền).
- **Đồng hồ: 0/44 case ≥0,90×** (312: 0/44) — mọi pass 0/4; rAF trung bình pass 30,5–48,7 fps, warmup 177–315. **Trigger (f)-266 KÍCH HOẠT TIẾP đề xuất** (0/44 ≤ 5/44). Diff trung bình +0,058 (min −0,039 / max +0,172). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0**.
- **Probe rAF (12:57Z): 60,10 fps idle / 60,10 fps loaded** (601/601 frame, gap max 16,8/16,8 ms). **Profile app: 60,1 idle (longtask 0) / 60,1 loaded fps (longtask 0)** (bundle Y0EnfW16, load1 1,01 lúc 12:57Z). Profile-parse lỗi IndexError (trace zip không có .json — số fps/longtask từ profile313-results.json, không ảnh hưởng verdict).
- **Postfix: 8/8 SẠCH — chuỗi sạch đề xuất 0 → 1.** Cả 8 run flat==nested byte-identical sạch (wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978; bản s sạch `63f9fad3`/`999499c0`, start_time 0/0); ghi md5/start_time từng run trong từng `measure313pf-ab-results-run{1..8}.json` + `postfix313-summary.txt`. Ducking M1 −25,297/−25,320 (khớp), md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0135 dB (ref run8 phía nested sạch).
- **tsc: exit 0** (12:58Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE; 0 ứng viên W1.** **Nộp trước FREEZE 13:35Z**, đủ 3 cờ.

## §2. Tone / VID / vid head (render 12:24Z; pan a–d/q1–q7 12:24–12:35Z, boot 186daf4c, bundle Y0EnfW16)
### §2.1 Tone — max 0,046220 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **0,046220** (mp3 −0,5 L) | 0,30 | 211 |
| b | 0,044035 (mp3 +0,5 L) | 0,11 | 315 |
| c | 0,045869 (mp3 −0,5 R) | 3,80 | 246 |
| d | 0,045070 (mp3 −0,5 L) | 8,41 | 226 |
Chuỗi đề xuất 2 → 3 (bundle flip giữa hai đợt — parent phán chuỗi qua flip). Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,062799 dB, 0/28 ĐẠT
a 0,060901 (gồm đầu 0,147118) / b **0,062799** (gồm đầu 0,164866) / c 0,041605 / d 0,058700 (max ngoài đầu từng pass). Biên 0,057201 dB.
### §2.3 Vid head — 2/4, chuỗi đề xuất GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,147** | 0,347 | 211 |
| b | **−0,165** | 0,296 | 315 |
| c | **0,000** | 0,352 | 246 |
| d | **−0,069** | 0,285 | 226 |
Dropout thực **[0,0,0,0]**.

## §3. Volkey v2 8/8 + kfvol W1' 4/4 max 0,0299, parity max 0,0841 vượt, không spike (volkey 12:36–12:51Z boot cũ; kfvol run1 12:51Z boot cũ, run2–4 12:53–12:54Z boot mới)
Volkey v2 max từng run: 0,158 / 0,153 / 0,150 / 0,149 / 0,156 / 0,162 / 0,160 / 0,162 dB — **8/8 ĐẠT**. Lag-fit 36–38 ms; residual 0,019–0,034 dB. `probe313-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 **0,0776** / run2 0,0614 / run3 **0,0841** / run4 0,0827 dB — 4/4 vượt 0,0315. W1' v2 max 0,0299 ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ, W1' vẫn đạt — hai thước lệch). W1-head v2 max từng run: 0,1658 / 0,1632 / 0,1630 / 0,1640 — **không spike (ngưỡng 0,4), chuỗi không-spike đề xuất 4 → 5**.

## §4. Đồng hồ — 0/44, trigger kích hoạt tiếp đề xuất (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 211 | 37,4 | +0,063 |
| b | 0/4 | 315 | 40,5 | +0,080 |
| c | 0/4 | 246 | 35,2 | +0,066 |
| d | 0/4 | 226 | 37,5 | +0,123 |
| q1 | 0/4 | 177 | 30,5 | −0,002 |
| q2 | 0/4 | 186 | 34,9 | +0,000 |
| q3 | 0/4 | 180 | 32,3 | +0,024 |
| q4 | 0/4 | 192 | 32,0 | +0,034 |
| q5 | 0/4 | 219 | 36,1 | +0,069 |
| q6 | 0/4 | 283 | 48,7 | +0,109 |
| q7 | 0/4 | 220 | 40,3 | +0,075 |
Tổng **0/44** (312: 0/44); diff toàn đợt **+0,058** (min −0,039 / max +0,172). Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF (12:57Z): idle **60,10** / loaded **60,10 fps**, gap max 16,8/16,8 ms. Profile app (12:57Z, load1 1,01, Y0EnfW16): **60,1 idle (longtask 0) / 60,1 loaded (longtask 0)**.

## §5. Postfix — 8/8 sạch (mix 8 run 12:54–12:56Z; duck/1clip/preview 12:56–12:57Z, boot mới)
Cả 8 run flat==nested byte-identical sạch (md5/start_time §1, từng run trong `measure313pf-ab-results-run{1..8}.json` + `postfix313-summary.txt`) — **chuỗi sạch đề xuất 0 → 1**. render.js không đổi `fac778ec`. Gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5 §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0135 dB** (ref run8 nested).

## §6. Render đối chiếu + tsc
Render 12:24Z: RMS khớp 263–312 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / boot + các luồng khác (lúc P2 đóng)
DECODE smoke marker thấy 11:44:56Z, driver marker thấy 11:48:20Z, GO 12:21:34Z (log driver P3); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên:** mọi run nặng gate CLEAR + watcher 0 watch-log. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent.
**Boot:** 186daf4c (mở) → reboot 12:51:57Z → 1ad079bb (kfvol run2–4 + postfix + raf/profile/tsc; kfvol run2 attempt1 bị reboot cắt, partial FAIL đã bỏ, rerun sạch). Bundle flip DsQD9ZZ3→Y0EnfW16 trong cửa DECODE; render.js/audioEngine không đổi.
Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T56, T5, T7, T9 (10 lane, kiểm 13:01Z). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp trước FREEZE 13:35Z**, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 312 (§0). Thiếu sót trung thực: (1) **Bundle flip giữa hai đợt** (DsQD9ZZ3→Y0EnfW16 trong cửa DECODE) — chuỗi tone 2→3 đề xuất qua flip, parent phán. (2) **Vid head 2/4** (a −0,147, b −0,165) — chuỗi GIỮ 0. (3) **Kfvol parity 0,0841 vượt** (4/4 run) — chuỗi ≤0,0315 đề xuất GIỮ 0; W1' max 0,0299 đạt. (4) **Đồng hồ 0/44** — trigger kích hoạt tiếp đề xuất, chuẩn (ii) vẫn xa. (5) **Reboot 12:51:57Z giữa kfvol** — run2 attempt1 partial đã bỏ + rerun; run1 boot cũ / run2–4 boot mới. (6) **Profile-parse IndexError** — trace zip không có .json; fps/longtask lấy từ profile313-results.json.
Tone ĐẠT 0/56, volkey 8/8, VID 0/28 đạt, postfix 8/8 sạch, probe/profile ~60 fps, tsc exit 0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 314 (parent quyết FINAL ở §14.2-313)
1. Tone chuỗi **2 → 3** đề xuất (max 0,046220, 0/56, bundle Y0EnfW16 sau flip; parent phán chuỗi qua flip).
2. VID 0,062799 (0/28). Vid head 2/4, chuỗi **GIỮ 0**.
3. Volkey **8/8** max 0,162. Kfvol parity max 0,0841 / W1' max 0,0299, chuỗi ≤0,0315 **GIỮ 0** đề xuất; **không W1-head spike — chuỗi không-spike 4 → 5 đề xuất**.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,058; probe 60,10/60,10 + app 60,1/60,1 fps.
5. Postfix **8/8 sạch, chuỗi đề xuất 0 → 1** — tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 0 ứng viên cả hai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 313:** `round313-p2/{pan313{a,b,c,d,q1..q7}-results.json, analyze313-results.txt, max313-results.txt, clock313-results.txt, head313-analysis.{py,txt}, warmup313-results.txt, volkey313-preview-run{1..8}.json, volkey313-analyze-run{1..8}.txt, kfvol313-xcheck-results-run{1..4}.json, kfvol313-analyze-run{1..4}.txt, render313{-vk,-kfvol-xcheck}-results.json, probe313-{rvk,kfvol}.json, raf313-probe-results.json, profile313-results.json, tsc313.out, verify313-out.txt, ref312/}` + `round313-p2-postfix/{measure313pf-ab-results-run{1..8}.json, measure313pf-ab-results.json, postfix313-summary.txt, render313pf-mix-run{1..8}.log, render313pf-duck-results.json + -run.log, render313pf-1clip-results.json + -run.log, preview313pf-results.json + -run.log}`.
