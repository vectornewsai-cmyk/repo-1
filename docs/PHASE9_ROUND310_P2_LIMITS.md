# PHASE9_ROUND310_P2_LIMITS — P2-310 (tone/VID/vid head/volkey/kfvol/đồng hồ/probe/postfix — bundle Dv4FYc5Y không flip, tone KHÔNG ĐẠT max 0,719292 dB 1/50 ô vượt do stall mp3 pass a, chuỗi đề xuất 14→0, đồng hồ 2/44 trigger kích hoạt đề xuất, vid head 2/4 chuỗi GIỮ 0, volkey 8/8 max 0,163, kfvol parity max 0,0837 vượt 0,0315 / W1' max 0,0292 đạt, không W1-head spike, postfix 7/8 bẩn run5 nested start_time=0 chuỗi GIỮ 0, DECODE GO 03:37:31Z, nộp trước FREEZE 04:35Z)

Đợt 310 mở sched 02:35:51Z 16/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. Setup kit 02:37Z trước DECODE; marker smoke thấy qua poll stdout 02:42:00Z, khe gỡ 02:45:30Z, driver P3 đặt marker thật 02:46:06Z, **GO 03:37:31Z** (log driver-310; poll P2 thấy clear 03:37:41Z, xác nhận 03:39:11Z). Đo chính 03:38:57–04:18:32Z. Không đo lại chọn lọc: stall mp3 pass a, vid head b/d, kfvol parity run4, postfix run5 giữ nguyên.
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy; watcher mọi run nặng 0 watch-log (`/tmp/round310-p2/` 0 file sau đo). LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 309 (§14.2 (i)(q) parent-309 = 151):** tone max 0,048919 dB 0/56 bundle Dv4FYc5Y, chuỗi 14; VID 0/28 max 0,097255; vid head hai thước lệch P2 4/4 vs P4 3/4, chuỗi GIỮ 0 theo thước chặt; đồng hồ 7/44 trigger không kích hoạt; volkey 8/8 max 0,162; kfvol W1' max 0,0300 / parity max 0,0261, chuỗi ≤0,0315 0→1, không spike; postfix 7/8 bẩn run7 nested start_time=0, chuỗi GIỮ 0. Việc P2-310 theo (q): tone bundle Dv4FYc5Y chuỗi 14 + đồng hồ 7/44 trigger (f)-266 theo dõi + vid head + volkey/postfix/kfvol theo dõi + nộp trước FREEZE.
- **Boot: MỘT boot cả đợt — `11f004e3-7921-444b-8888-b805e0310888`, uptime -s 01:53:24Z 16/12** (kiểm 02:36Z, 03:32Z, 04:18Z; không reboot trong đợt theo quan sát P2). Số thứ tự reboot/boot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`): kiểm 02:37Z, mọi pan pass (bundleName Dv4FYc5Y cả 11 pass), profile 04:17Z, 04:18Z. `audioEngine.ts` md5 `4cc961dd…`, `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 02:37Z).
- **DECODE-310 (P3 thẩm quyền):** gate P2 sạch 02:37:10–02:37:54Z (setup/verify); marker smoke thấy qua poll stdout 02:42:00Z (4 đường DECODE-MEASURING), khe gỡ 02:45:30Z (P2 không ghi gì trong khe); driver P3 đặt marker 02:46:06Z, long OK 02:51:21Z, a OK 03:04:35Z, b OK 03:15:29Z, c OK 03:27:25Z, **GO 03:37:31Z** (log driver P3; poll P2 clear 03:37:41Z). Trong mọi cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (setup/verify xong 02:37:54Z; poller chỉ stdout).
- **W1-310: không thấy marker W1-ACTIVE ở bất kỳ gate-check/poll nào của P2** (setup, cửa DECODE, đo 03:38–04:18Z, tsc, copy LIMITS); watcher mọi run nặng 0 watch-log. **P2 0 ứng viên tự khai DECODE/W1, chờ scan birth/mtime đối chiếu cửa thật (T3/T4/T10/parent phán FINAL).**
- **Kit:** `hidden_files/round310-p2/` + `round310-p2-postfix/`, clone từ kit 309, dữ kiện 309 → `ref309/` (56 file) + `ref309pf/` (24 file), rename digit-safe 309→310; `head310-analysis.py` nhãn 309/310 + ref309 (sửa tay gate CLEAR 02:37:36Z); GATE_MARKERS mọi script đo + gate310.sh + watch-flag310 đủ 26 đường. Postfix ghi md5/start_time từng run (`postfix310-summary.txt`).
- **Verification kit: KHỚP trên dữ kiện 309 thật** (02:37:41Z, gate CLEAR, trước DECODE; dữ kiện 309 stage dưới tên 310 + khóa render r309→r310 rồi dọn trước đo thật): tone max 0,048919 / VID 0,097255 khớp từng số; clock 7/44 diff +0,028; head mean ct 309 = 0,662/0,358/0,357/0,322. Bằng chứng: `round310-p2/verify310-out.txt` (gồm traceback lần đầu do lỗi danh sách suffix khi stage — đã chạy lại đúng và khớp, giữ nguyên trong file).

## §1. Verdict — ĐO MỚI 310 (parent quyết FINAL ở §14.2-310)

- **Tone: KHÔNG ĐẠT — max 0,719292 dB, 1/50 ô kênh ngoài cửa sổ đầu vượt** (ngưỡng 0,055 dB; kỳ vọng 56 ô, thiếu 6 ô vì case stall) trên bundle Dv4FYc5Y (không flip). Max ở pass a, stereo-mp3-steps pan −0,5 L +0,719292: case mp3 pass a chỉ 19 frame/17,10 s, ct max 8,00 s, **loop-wrap=1** (stall thật, load1 đầu pass chỉ 1,2). Pass b/c/d max lần lượt 0,046536 / 0,045250 / 0,044879 dB (đều đạt). Chuỗi đề xuất **14 → 0**. Gồm cửa sổ đầu 1/57 vượt, max gồm đầu = 0,719292. Không chạy lại pass a (không đo lại chọn lọc) — parent phán chuỗi/verdict, kèm caveat stall đơn case.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,078151 dB** (pass d, +0,5 L) — biên 0,041849 dB (309: 0,097255). VID gồm đầu = 0,227979 dB (pass d cửa sổ đầu −0,227979; **2/32 vượt gồm đầu**, b −0,196867 + d −0,227979).
- **Vid head: 2/4 — chuỗi đề xuất GIỮ 0** (309: P2 4/4 vs P4 3/4, chuỗi GIỮ 0 thước chặt). Head a **−0,011** / b **−0,197** / c **−0,025** / d **−0,228** dB. Mean ct đầu 0,677/0,290/0,336/0,300 s; warmup 250/187/197/211, load1 đầu pass 1,2/7,96/11,46/8,68. Dropout thực [0,0,0,0] (thô [1,1,1,0]); loop-wrap vid 0 cả 4 (loop-wrap tone a = 1 ở § trên).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,163 dB** — run1–8 max 0,151/0,150/0,134/0,147/0,162/0,142/0,163/0,159 dB. Lag-fit 37–40 ms, residual 0,016–0,062 dB. `probe310-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0292 dB ≤ 0,0315; parity 5 cửa sổ max 0,0837 dB > 0,0315 — chuỗi ≤0,0315 đề xuất 1 → 0** (parity vỡ ở W1 run4 −0,0837, run2 −0,0506, run1 −0,0377; chỉ run3 0,0231 đạt). Parity từng run 0,0377/0,0506/0,0231/0,0837. W1' v2 (L/R): run1 +0,0178/−0,0288; run2 +0,0186/−0,0232; run3 +0,0184/−0,0289; run4 +0,0178/−0,0292. `probe310-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát theo ngưỡng 0,4** — v2 max từng run 0,0690/0,0754/0,0269/0,1686 dB (run4 −0,1686 lớn hơn hẳn 309 nhưng xa 0,4; cùng run parity vỡ). Chuỗi không-spike đề xuất **1 → 2**.
- **Đồng hồ: 2/44 case ≥0,90×** (309: 7/44) — q5 2/4, còn lại 0/4; rAF trung bình pass 32,1–48,2 fps, warmup 187–303. **Trigger (f)-266 KÍCH HOẠT đề xuất** (2/44 ≤ 5/44; 309 không kích hoạt — parent phán). Diff trung bình +0,047 (min −0,449 / max +0,170; min từ pass a stall). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0**.
- **Probe rAF: 60,10 fps idle / 60,10 fps loaded** (602/601 frame, gap max 16,8/16,8 ms, 04:16Z). **Profile app: 60,1 idle (longtask 0) / 60,0 loaded fps (longtask 0)** (bundle Dv4FYc5Y, load1 1,4 lúc 04:17Z).
- **Postfix: 7/8 SẠCH — chuỗi sạch đề xuất GIỮ 0. start_time=0 TÁI PHÁT run5 phía nested:** run1–4 + run6–8 flat==nested byte-identical sạch (wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978); **run5 nested240 start_time=0, wav `5fc2ecd2` ≠ flat sạch `9247185e` (flat start_time 0,978)** — cùng md5 bẩn như run7-nested đợt 309/run8-flat đợt 308; ghi md5/start_time từng run trong từng `measure310pf-ab-results-run{1..8}.json` + `postfix310-summary.txt`. Bản s sạch cả 8 run (`63f9fad3`/`999499c0`, start_time 0/0). Ducking M1 −25,297/−25,320 (khớp), start_time duck/duckoff 0/0, md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0138 dB (ref run8 phía nested sạch).
- **tsc: exit 0** (04:18Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1** (chờ scan đối chiếu). **Nộp trước FREEZE 04:35Z**, đủ 3 cờ.

## §2. Tone / VID / vid head (render 03:38Z; pan a–d 03:39–03:44Z, q1–q7 03:44–03:52Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y, boot 11f004e3)
### §2.1 Tone — max 0,719292 dB, 1/50 vượt, KHÔNG ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **0,719292** (mp3 −0,5 L, stall 19 frame/17,10 s, loop-wrap 1) | 1,2 | 250 |
| b | 0,046536 (mp3 −0,5 L) | 7,96 | 187 |
| c | 0,045250 (mp3 −0,5 L) | 11,46 | 197 |
| d | 0,044879 (wav −0,5 R) | 8,68 | 211 |
Chuỗi đề xuất 14 → 0. Gồm cửa sổ đầu: 1/57 vượt. Input RMS 0,0442 (−27,09 dBFS). `analyze310.py`/`warmup310.py` crash TypeError trên case stall (segment rỗng, ct None) — traceback giữ nguyên trong `analyze310-results.txt`/`warmup310-results.txt`; số verdict từ `max310.py` (chạy trọn) + tính tay vid head/dropout cùng công thức analyze (ghi §8).
### §2.2 VID — max 0,078151 dB, 0/28 ĐẠT
a 0,032465 / b 0,047553 (gồm đầu 0,196867) / c 0,046114 (gồm đầu 0,046114) / d **0,078151** (gồm đầu 0,227979) (max ngoài đầu từng pass). Biên 0,041849 dB.
### §2.3 Vid head — 2/4, chuỗi đề xuất GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,011** | 0,677 | 250 |
| b | **−0,197** | 0,290 | 187 |
| c | **−0,025** | 0,336 | 197 |
| d | **−0,228** | 0,300 | 211 |
Dropout thực **[0,0,0,0]** (thô [1,1,1,0]).

## §3. Volkey v2 8/8 + kfvol W1' 4/4 max 0,0292, parity max 0,0837 vượt, không spike (volkey 03:53–04:10Z; kfvol 04:11–04:13Z)
Volkey v2 max từng run: 0,151 / 0,150 / 0,134 / 0,147 / 0,162 / 0,142 / 0,163 / 0,159 dB — **8/8 ĐẠT**. Lag-fit 37–40 ms; residual 0,016–0,062 dB. `probe310-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 0,0377 / run2 0,0506 / run3 0,0231 / run4 **0,0837** dB — 3/4 vượt 0,0315 (W1). W1' v2 max 0,0292 ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất 1 → 0** (parity vỡ, W1' vẫn đạt — hai thước lệch). W1-head v2: −0,0690/−0,0558; −0,0742/−0,0754; +0,0172/+0,0269; −0,1686/−0,1549 — **không spike (ngưỡng 0,4), chuỗi không-spike đề xuất 1 → 2**.

## §4. Đồng hồ — 2/44, trigger kích hoạt đề xuất (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 250 | 35,5 | −0,116 |
| b | 0/4 | 187 | 33,4 | +0,034 |
| c | 0/4 | 197 | 37,0 | +0,055 |
| d | 0/4 | 211 | 36,6 | +0,072 |
| q1 | 0/4 | 199 | 38,1 | +0,130 |
| q2 | 0/4 | 212 | 37,8 | +0,068 |
| q3 | 0/4 | 197 | 32,1 | +0,037 |
| q4 | 0/4 | 198 | 38,7 | +0,002 |
| q5 | 2/4 | 303 | 48,2 | +0,019 |
| q6 | 0/4 | 225 | 45,8 | +0,083 |
| q7 | 0/4 | 234 | 37,2 | +0,135 |
Tổng **2/44** (309: 7/44); diff toàn đợt **+0,047** (min −0,449 / max +0,170). Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF (04:16Z): idle **60,10** / loaded **60,10 fps**, gap max 16,8/16,8 ms. Profile app (04:17Z, load1 1,4, Dv4FYc5Y): **60,1 idle (longtask 0) / 60,0 loaded (longtask 0)**.

## §5. Postfix — 7/8 SẠCH, start_time=0 tái phát run5 nested (mix 8 run 04:13–04:15Z; duck/1clip/preview 04:16Z)
Run1–4 + run6–8 flat==nested byte-identical sạch (md5/start_time §1, từng run trong `measure310pf-ab-results-run{1,2,3,4,6,7,8}.json`); **run5 nested240 bẩn start_time=0** (wav `5fc2ecd2e94e5dee6ff5672632334924`; flat sạch, bản s sạch cả 8 run) — **chuỗi sạch đề xuất GIỮ 0**, không chạy lại run5. Mọi run ghi md5 đủ 8 file + start_time đủ 4 phía trong JSON từng run + bảng `postfix310-summary.txt`. render.js không đổi `fac778ec`. Gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5/start_time §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0138 dB** (ref run8 nested).

## §6. Render đối chiếu + tsc
Render 03:38Z: RMS khớp 263–309 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / boot + các luồng khác (lúc P2 đóng)
DECODE marker smoke thấy 02:42:00Z (poll stdout, 0 ghi), khe gỡ 02:45:30Z không ghi gì, driver đặt marker 02:46:06Z, GO 03:37:31Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai:** không marker W1-ACTIVE ở mọi gate-check/poll P2, watcher mọi run nặng 0 watch-log; LIMITS soạn ở /tmp, copy sau gate CLEAR. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
**Boot:** 11f004e3 uptime -s 01:53:24Z suốt đợt theo quan sát P2 (không reboot). Bundle/render.js/audioEngine không đổi.
Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T4, T56, T5, T7, T8, T9 (12 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp trước FREEZE 04:35Z**, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 309 (§0). Thiếu sót trung thực: (1) **Tone KHÔNG ĐẠT** — stall mp3 pass a (19 frame/17,10 s, loop-wrap 1, load1 đầu 1,2) làm max 0,719292, 1/50 ô vượt, thiếu 6 ô; b/c/d đều đạt 0,044879–0,046536; không chạy lại chọn lọc, chuỗi đề xuất 14 → 0, parent phán. (2) **analyze310/warmup310 crash** TypeError trên segment rỗng của case stall — traceback giữ nguyên; verdict từ max310 trọn + vid head/dropout tính tay cùng công thức (segment [0,4,1,0) vid, dropout cửa 0,1 s sau first sound). (3) **Vid head 2/4** (b −0,197, d −0,228) — chuỗi GIỮ 0. (4) **Kfvol parity 0,0837 vượt** — chuỗi ≤0,0315 đề xuất 1 → 0; W1' vẫn đạt, W1-head run4 −0,1686 không spike. (5) **Đồng hồ 2/44** — trigger kích hoạt đề xuất, chuẩn (ii) vẫn xa. (6) **Postfix 7/8, start_time=0 tái phát run5 nested** — chuỗi đề xuất GIỮ 0. Volkey 8/8, VID 0/28 đạt, probe/profile ~60 fps, tsc exit 0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 311 (parent quyết FINAL ở §14.2-310)
1. Tone chuỗi **14 → 0** đề xuất (max 0,719292 stall mp3 pass a, 1/50 vượt, bundle Dv4FYc5Y không flip; b/c/d đạt).
2. VID 0,078151 (0/28). Vid head 2/4, chuỗi **GIỮ 0**.
3. Volkey **8/8** max 0,163. Kfvol parity max 0,0837 / W1' max 0,0292, chuỗi ≤0,0315 **1 → 0** đề xuất; **không W1-head spike — chuỗi không-spike 1 → 2 đề xuất**, theo dõi W1-head run4 −0,1686.
4. Đồng hồ **2/44, trigger (f)-266 kích hoạt** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,047; probe 60,10/60,10 + app 60,1/60,0 fps.
5. Postfix **7/8, chuỗi đề xuất GIỮ 0** — start_time=0 tái phát run5 nested, tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 310:** `round310-p2/{pan310{a,b,c,d,q1..q7}-results.json, analyze310-results.txt, max310-results.txt, clock310-results.txt, head310-analysis.{py,txt}, warmup310-results.txt, volkey310-preview-run{1..8}.json, volkey310-analyze-run{1..8}.txt, kfvol310-xcheck-results-run{1..4}.json, kfvol310-analyze-run{1..4}.txt, render310{-vk,-kfvol-xcheck}-results.json, probe310-{rvk,kfvol}.json, raf310-probe-results.json, profile310-results.json, tsc310.out, verify310-out.txt, ref309/}` + `round310-p2-postfix/{measure310pf-ab-results-run{1..8}.json, measure310pf-ab-results.json, postfix310-summary.txt, render310pf-mix-run{1..8}.log, render310pf-duck-results.json + -run.log, render310pf-1clip-results.json + -run.log, preview310pf-results.json + -run.log}`.
