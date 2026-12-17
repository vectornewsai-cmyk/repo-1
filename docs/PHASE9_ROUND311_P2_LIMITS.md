# PHASE9_ROUND311_P2_LIMITS — P2-311 (tone/VID/vid head/volkey/kfvol/đồng hồ/probe/postfix — bundle Dv4FYc5Y không flip, tone ĐẠT max 0,049912 dB 0/56 chuỗi đề xuất 0→1, đồng hồ 1/44 trigger kích hoạt tiếp đề xuất, vid head 3/4 chuỗi GIỮ 0, volkey 8/8 max 0,155, kfvol parity max 0,0759 vượt 0,0315 / W1' max 0,0314 đạt, không W1-head spike, postfix 8/8 SẠCH chuỗi đề xuất 0→1, DECODE GO 06:33:09Z, reboot giữa đo 06:41:02Z, nộp trước FREEZE 07:35Z)

Đợt 311 mở sched 05:35:51Z 16/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. Setup/verify kit 05:38–05:39Z trước DECODE; marker DECODE-MEASURING thấy qua poll stdout 05:45:57Z, **GO 06:33:09Z** (log driver-311 P3; poll P2 thấy clear 06:34:44Z). Đo chính 06:37:41–07:12:38Z. **Reboot giữa đo: boot a3cc344b (uptime -s 05:14:59Z) chết, boot mới 9fa6ae32 uptime -s 06:41:02Z** — driver đo bị SIGTERM sau pan c (06:41:35Z gate), P2 resume từ pan d 06:42:47Z trên boot mới, không đo lại a/b/c/render (dữ kiện đã ghi trọn trên đĩa, kiểm trực tiếp). Không đo lại chọn lọc.
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy; watcher mọi run nặng 0 watch-log (`/tmp/round311-p2/` 0 file sau đo; watch-log trước reboot ở /tmp đã wipe cùng reboot — ghi rõ). LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 310 (§14.2 (i)(q) parent-310 = 153):** tone KHÔNG ĐẠT max 0,719292 dB 1/50 bundle Dv4FYc5Y, chuỗi 14→0; VID 0/28 max 0,078151; vid head 2/4, chuỗi GIỮ 0; đồng hồ 2/44 trigger kích hoạt tiếp; volkey 8/8 max 0,163; kfvol parity max 0,0837 vượt / W1' max 0,0292, chuỗi ≤0,0315 1→0; postfix 7/8 bẩn run5 nested start_time=0, chuỗi GIỮ 0. Việc P2-311 theo (q): tone bundle Dv4FYc5Y chuỗi 0 + đồng hồ 2/44 trigger + vid head + volkey/postfix/kfvol theo dõi + nộp trước FREEZE.
- **Boot: HAI boot trong đợt — mở `a3cc344b-c4a8-4d20-9b72-60f7cb5fb020` uptime -s 05:14:59Z; reboot 06:41:02Z sang `9fa6ae32-2ca3-4428-b39c-2253dab5e86a`** (kiểm 05:37Z, 06:35Z, 06:42Z, 07:04Z). Pan a/b/c + render trên boot cũ; pan d/q1–q7 + volkey/kfvol/postfix/probe/profile/tsc trên boot mới. Số thứ tự reboot/boot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`): kiểm 05:38Z, mọi pan pass (bundleName Dv4FYc5Y cả 11 pass, gồm pass sau reboot), profile 07:11Z. `audioEngine.ts` md5 `4cc961dd…`, `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 05:39Z).
- **DECODE-311 (P3 thẩm quyền):** gate P2 sạch 05:38–05:39Z (setup/verify); marker thấy qua poll stdout 05:45:57Z, còn ở 06:14:26Z; driver P3 GO **06:33:09Z** (log driver-311; poll P2 clear 06:34:44Z). Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (setup/verify xong 05:39:49Z; poller chỉ stdout).
- **W1-311: không thấy marker W1-ACTIVE ở bất kỳ gate-check/poll nào của P2** (setup, cửa DECODE, đo 06:37–07:12Z, tsc, copy LIMITS); watcher mọi run nặng 0 watch-log. **P2 0 ứng viên tự khai DECODE/W1, chờ scan birth/mtime đối chiếu cửa thật (T3/T4/T10/parent phán FINAL).**
- **Kit:** `hidden_files/round311-p2/` + `round311-p2-postfix/`, clone từ kit 310, dữ kiện 310 → `ref310/` (52 file) + `ref310pf/` (28 file), rename digit-safe 310→311; `head311-analysis.py` nhãn 310/311 + ref310 (sửa tay gate CLEAR); GATE_MARKERS mọi script đo + gate311.sh + watch-flag311 đủ 26 đường. Postfix ghi md5/start_time từng run (`postfix311-summary.txt`). Hai lỗi setup tự sửa gate CLEAR trước đo: script postfix `.mjs` bị dọn nhầm vào ref310pf (khôi phục 4 file 06:36Z) + `volkey311-gains.json` khôi phục từ ref310 (06:36Z).
- **Verification kit: KHỚP trên dữ kiện 310 thật** (05:39Z, gate CLEAR, trước DECODE; dữ kiện 310 stage dưới tên 311 + khóa render r310→r311 rồi dọn trước đo thật): tone max 0,719292 / VID 0,078151 khớp từng số; clock 2/44 diff +0,047. Bằng chứng: `round311-p2/verify311-out.txt` (gồm traceback lần đầu do clock thiếu suffix — đã chạy lại đúng và khớp, giữ nguyên trong file).

## §1. Verdict — ĐO MỚI 311 (parent quyết FINAL ở §14.2-311)

- **Tone: ĐẠT — max 0,049912 dB, 0/56 ô kênh ngoài cửa sổ đầu vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip). Max ở pass c, stereo-wav-steps pan −0,5 R +0,049912. Pass a/b/c/d max lần lượt 0,046122 / 0,043911 / 0,049912 / 0,042497 dB. Chuỗi đề xuất **0 → 1**. Gồm cửa sổ đầu 0/64 vượt, max gồm đầu = 0,049912. Loop-wrap 0 cả 16 case. Caveat: pan a/b/c boot cũ, pan d boot mới (reboot 06:41:02Z giữa đo) — parent phán chuỗi/verdict.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,071465 dB** (pass d, −0,5 R) — biên 0,048535 dB (310: 0,078151). VID gồm đầu = 0,197746 dB (pass c cửa sổ đầu −0,197746; **1/32 vượt gồm đầu**).
- **Vid head: 3/4 — chuỗi đề xuất GIỮ 0** (310: 2/4, chuỗi GIỮ 0). Head a **−0,064** / b **−0,031** / c **−0,198** / d **+0,005** dB. Mean ct đầu 0,333/0,359/0,292/0,362 s; warmup 201/201/226/231, load1 đầu pass 3,18/2,29/1,05/2,29. Dropout thực [0,0,0,0] (thô [0,0,1,1]); loop-wrap vid 0 cả 4.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,155 dB** — run1–8 max 0,154/0,155/0,147/0,155/0,138/0,147/0,138/0,139 dB. Lag-fit 38–40 ms, residual 0,023–0,043 dB. `probe311-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0314 dB ≤ 0,0315 (run3 sát ngưỡng); parity 5 cửa sổ max 0,0759 dB > 0,0315 — chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ ở W1 run4 −0,0759, run2 −0,0744; run1 0,0230 + run3 0,0283 đạt). Parity từng run 0,0230/0,0744/0,0283/0,0759. W1' v2 max từng run 0,0267/0,0278/0,0314/0,0247. `probe311-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát theo ngưỡng 0,4** — v2 max từng run 0,0128/0,1525/0,0476/0,1692 dB. Chuỗi không-spike đề xuất **2 → 3** (310 parent phán chuỗi ≤0,0315 1→0 theo thước chặt; chuỗi không-spike P2 đề xuất 1→2 ở 310 — parent phán số nền).
- **Đồng hồ: 1/44 case ≥0,90×** (310: 2/44) — q7 1/4, còn lại 0/4; rAF trung bình pass 31,3–48,7 fps, warmup 184–275. **Trigger (f)-266 KÍCH HOẠT TIẾP đề xuất** (1/44 ≤ 5/44). Diff trung bình +0,052 (min −0,011 / max +0,106). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0**.
- **Probe rAF: 60,10 fps idle / 60,10 fps loaded** (601/602 frame, gap max 16,8/16,8 ms, 07:11Z). **Profile app: 60,1 idle (longtask 0) / 60,0 loaded fps (longtask 0)** (bundle Dv4FYc5Y, load1 1,34 lúc 07:11Z).
- **Postfix: 8/8 SẠCH — chuỗi sạch đề xuất 0 → 1. Không start_time=0 tái phát:** cả 8 run flat==nested byte-identical sạch (wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978); bản s sạch cả 8 run (`63f9fad3`/`999499c0`, start_time 0/0); ghi md5/start_time từng run trong từng `measure311pf-ab-results-run{1..8}.json` + `postfix311-summary.txt`. Ducking M1 −25,297/−25,320 (khớp), start_time duck/duckoff 0/0, md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0138 dB (ref run8 phía nested sạch).
- **tsc: exit 0** (07:12Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1** (chờ scan đối chiếu). **Nộp trước FREEZE 07:35Z**, đủ 3 cờ.

## §2. Tone / VID / vid head (render 06:37Z; pan a–c 06:38–06:41Z boot a3cc344b, reboot 06:41:02Z, pan d/q1–q7 06:42–06:50Z boot 9fa6ae32; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)
### §2.1 Tone — max 0,049912 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup | boot |
|---|---|---|---|---|
| a | 0,046122 (wav −0,5 R) | 3,18 | 201 | a3cc344b |
| b | 0,043911 (mp3 −0,5 L) | 2,29 | 201 | a3cc344b |
| c | **0,049912** (wav −0,5 R) | 1,05 | 226 | a3cc344b |
| d | 0,042497 (mp3 −0,5 R) | 2,29 | 231 | 9fa6ae32 |
Chuỗi đề xuất 0 → 1. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS). Driver đo bị SIGTERM bởi reboot sau pan c; resume pan d không đo lại a/b/c.
### §2.2 VID — max 0,071465 dB, 0/28 ĐẠT
a 0,067520 / b 0,045829 / c 0,035923 (gồm đầu 0,197746) / d **0,071465** (max ngoài đầu từng pass). Biên 0,048535 dB.
### §2.3 Vid head — 3/4, chuỗi đề xuất GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,064** | 0,333 | 201 |
| b | **−0,031** | 0,359 | 201 |
| c | **−0,198** | 0,292 | 226 |
| d | **+0,005** | 0,362 | 231 |
Dropout thực **[0,0,0,0]** (thô [0,0,1,1]).

## §3. Volkey v2 8/8 + kfvol W1' 4/4 max 0,0314, parity max 0,0759 vượt, không spike (volkey 06:50–07:06Z; kfvol 07:06–07:08Z, boot 9fa6ae32)
Volkey v2 max từng run: 0,154 / 0,155 / 0,147 / 0,155 / 0,138 / 0,147 / 0,138 / 0,139 dB — **8/8 ĐẠT**. Lag-fit 38–40 ms; residual 0,023–0,043 dB. `probe311-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 0,0230 / run2 0,0744 / run3 0,0283 / run4 **0,0759** dB — 2/4 vượt 0,0315 (W1). W1' v2 max 0,0314 ≤ 0,0315 cả 4 run (run3 sát ngưỡng). **Chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ, W1' vẫn đạt — hai thước lệch). W1-head v2 max từng run: 0,0128 / 0,1525 / 0,0476 / 0,1692 — **không spike (ngưỡng 0,4), chuỗi không-spike đề xuất 2 → 3**.

## §4. Đồng hồ — 1/44, trigger kích hoạt tiếp đề xuất (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 201 | 33,8 | +0,036 |
| b | 0/4 | 201 | 36,4 | +0,047 |
| c | 0/4 | 226 | 36,6 | +0,087 |
| d | 0/4 | 231 | 40,0 | +0,055 |
| q1 | 0/4 | 275 | 36,2 | +0,082 |
| q2 | 0/4 | 234 | 37,3 | +0,082 |
| q3 | 0/4 | 208 | 36,6 | +0,077 |
| q4 | 0/4 | 188 | 31,3 | +0,038 |
| q5 | 0/4 | 184 | 45,3 | −0,003 |
| q6 | 0/4 | 205 | 34,3 | +0,044 |
| q7 | 1/4 | 210 | 48,7 | +0,025 |
Tổng **1/44** (310: 2/44); diff toàn đợt **+0,052** (min −0,011 / max +0,106). Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF (07:11Z): idle **60,10** / loaded **60,10 fps**, gap max 16,8/16,8 ms. Profile app (07:11Z, load1 1,34, Dv4FYc5Y): **60,1 idle (longtask 0) / 60,0 loaded (longtask 0)**.

## §5. Postfix — 8/8 SẠCH, không start_time=0 tái phát (mix 8 run 07:08–07:10Z; duck/1clip/preview 07:10–07:11Z)
Cả 8 run flat==nested byte-identical sạch (md5/start_time §1, từng run trong `measure311pf-ab-results-run{1..8}.json` + `postfix311-summary.txt`) — **chuỗi sạch đề xuất 0 → 1**. render.js không đổi `fac778ec`. Gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5/start_time §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0138 dB** (ref run8 nested).

## §6. Render đối chiếu + tsc
Render 06:37Z: RMS khớp 263–310 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / boot + các luồng khác (lúc P2 đóng)
DECODE marker thấy 05:45:57Z (poll stdout, 0 ghi), GO 06:33:09Z (log driver P3); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai:** không marker W1-ACTIVE ở mọi gate-check/poll P2, watcher mọi run nặng 0 watch-log; LIMITS soạn ở /tmp, copy sau gate CLEAR. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
**Boot:** a3cc344b uptime -s 05:14:59Z tới reboot 06:41:02Z, rồi 9fa6ae32 suốt phần đo còn lại. Bundle/render.js/audioEngine không đổi.
Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T56, T5, T7, T9 (10 lane, kiểm 07:13Z). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp trước FREEZE 07:35Z**, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 310 (§0). Thiếu sót trung thực: (1) **Reboot giữa đo 06:41:02Z** — pan a/b/c + render boot a3cc344b, phần còn lại boot 9fa6ae32; driver SIGTERM sau pan c, resume pan d, không đo lại chọn lọc; watch-log /tmp trước reboot bị wipe (0 watch-log quan sát được sau đo trên boot mới; render/pan a–c gate CLEAR trước từng run theo stdout driver). (2) **Vid head 3/4** (c −0,198) — chuỗi GIỮ 0. (3) **Kfvol parity 0,0759 vượt** — chuỗi ≤0,0315 đề xuất GIỮ 0; W1' max 0,0314 sát ngưỡng 0,0315, W1-head run4 −0,1692 không spike. (4) **Đồng hồ 1/44** — trigger kích hoạt tiếp đề xuất, chuẩn (ii) vẫn xa. Tone ĐẠT 0/56, postfix 8/8 sạch, volkey 8/8, VID 0/28 đạt, probe/profile ~60 fps, tsc exit 0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 312 (parent quyết FINAL ở §14.2-311)
1. Tone chuỗi **0 → 1** đề xuất (max 0,049912, 0/56, bundle Dv4FYc5Y không flip; caveat reboot giữa đo).
2. VID 0,071465 (0/28). Vid head 3/4, chuỗi **GIỮ 0**.
3. Volkey **8/8** max 0,155. Kfvol parity max 0,0759 / W1' max 0,0314, chuỗi ≤0,0315 **GIỮ 0** đề xuất; **không W1-head spike — chuỗi không-spike 2 → 3 đề xuất**, theo dõi W1' run3 sát ngưỡng.
4. Đồng hồ **1/44, trigger (f)-266 kích hoạt tiếp** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,052; probe 60,10/60,10 + app 60,1/60,0 fps.
5. Postfix **8/8, chuỗi đề xuất 0 → 1** — tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 311:** `round311-p2/{pan311{a,b,c,d,q1..q7}-results.json, analyze311-results.txt, max311-results.txt, clock311-results.txt, head311-analysis.{py,txt}, warmup311-results.txt, volkey311-preview-run{1..8}.json, volkey311-analyze-run{1..8}.txt, kfvol311-xcheck-results-run{1..4}.json, kfvol311-analyze-run{1..4}.txt, render311{-vk,-kfvol-xcheck}-results.json, probe311-{rvk,kfvol}.json, raf311-probe-results.json, profile311-results.json, tsc311.out, verify311-out.txt, ref310/}` + `round311-p2-postfix/{measure311pf-ab-results-run{1..8}.json, measure311pf-ab-results.json, postfix311-summary.txt, render311pf-mix-run{1..8}.log, render311pf-duck-results.json + -run.log, render311pf-1clip-results.json + -run.log, preview311pf-results.json + -run.log}`.
