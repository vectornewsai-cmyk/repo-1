# PHASE9_ROUND312_P2_LIMITS — P2-312 (tone/VID/vid head/volkey/kfvol/đồng hồ/probe/postfix — bundle FLIP Dv4FYc5Y→DsQD9ZZ3, tone ĐẠT max 0,050386 dB 0/56 chuỗi đề xuất 1→2, đồng hồ 0/44 trigger kích hoạt tiếp đề xuất, vid head 3/4 chuỗi GIỮ 0, volkey 8/8 max 0,161, kfvol parity max 0,0837 vượt 0,0315 / W1' max 0,0304 đạt, không W1-head spike, postfix 7/8 bẩn run4 nested start_time=0 chuỗi đề xuất 1→0, DECODE GO 09:36:07Z, tự khai 1 ứng viên W1 (raf chạy nặng chồng cửa W1, 0 ghi trong cửa), nộp trước FREEZE 10:35Z)

Đợt 312 mở sched 08:35:51Z 16/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. Setup/verify kit 08:38–08:39Z trước DECODE. DECODE: smoke marker 08:44:26Z (poll P2 thấy 08:44:31Z, clear ~08:48Z), driver P3 đặt marker 08:48:05Z, **GO 09:36:07Z** (log driver-312 P3; poll P2 clear 09:36:33Z). Đo chính 09:39:45–10:11:06Z; W1 xuất hiện 10:10:45Z giữa raf probe (xem §7), chờ clear (poll 10:14:48Z) rồi raf rerun + profile + tsc 10:15:00–10:17Z.
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy; watcher mọi run nặng, chỉ 1 watch-log (`/tmp/round312-p2/raf312-watch.log`, cửa W1 §7). LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 311 (§14.2 (i)(q)-311):** tone ĐẠT max 0,049912 dB 0/56 bundle Dv4FYc5Y, chuỗi 0→1; VID 0/28 max 0,071465; vid head 3/4 (P2), chuỗi GIỮ 0; đồng hồ 1/44 trigger kích hoạt tiếp; volkey 8/8 max 0,155; kfvol parity max 0,0759 vượt / W1' max 0,0314 đạt, chuỗi ≤0,0315 GIỮ 0; postfix 8/8 sạch, chuỗi 0→1. Việc P2-312 theo (q)-311: tone chuỗi 1 + đồng hồ + vid head + volkey/postfix/kfvol trên bundle hiện tại (kiểm bundle không flip).
- **Boot: HAI boot — mở `8be502ea-dd30-44e9-9f03-391b3f9988a2` uptime -s 08:35:01Z (setup/verify + chờ DECODE); reboot 09:37:57Z sang `fa341ec0-d60d-4487-aa79-e5616dd9c125`** (phát hiện khi kiểm cuối 10:18Z; boot cũ còn sống lúc kiểm 09:37:53Z, driver đo bắt đầu 09:39:45Z nên TOÀN BỘ đo chính trên boot mới fa341ec0, không đo nào bị cắt). Số thứ tự reboot/boot do T01/T2/parent phán.
- **Bundle: FLIP trong cửa DECODE — `index-Dv4FYc5Y.js` (md5 `42d07fbf…`, kiểm 08:38Z) → `index-DsQD9ZZ3.js` (md5 `6e67c686b99102953c6ba441754b7104`, kiểm 09:37Z + profile 10:15Z + mọi pan bundleName DsQD9ZZ3)**. Đo 312 trên bundle MỚI DsQD9ZZ3. `audioEngine.ts` md5 `4cc961dd…`, `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 08:38Z + 10:16Z).
- **DECODE-312 (P3 thẩm quyền):** gate P2 sạch 08:38–08:39Z (setup/verify); smoke marker thấy qua poll stdout 08:44:31Z; driver marker 08:48:05Z; GO **09:36:07Z** (log driver-312; poll P2 clear 09:36:33Z). Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (setup/verify xong 08:39:46Z; poller chỉ stdout).
- **W1-312: 1 ỨNG VIÊN TỰ KHAI (chạy nặng chồng cửa, 0 ghi trong cửa)** — raf probe lần 1 gate CLEAR lúc bắt đầu 10:10:43Z, W1-ACTIVE xuất hiện 10:10:45Z (watch-log + guarded-write của raf từ chối ghi file, chỉ in stdout: idle 54,90/loaded 58,60 fps — số này KHÔNG dùng làm verdict, đã rerun sạch 10:15:00Z). Driver dừng ở gate profile (exit 1, đúng thiết kế); P2 poll stdout tới clear 10:14:48Z rồi mới chạy tiếp. Mọi run nặng còn lại 0 watch-log. Chờ scan birth/mtime đối chiếu cửa thật (T3/T4/T10/parent phán FINAL).
- **Kit:** `hidden_files/round312-p2/` + `round312-p2-postfix/`, clone từ kit 311, dữ kiện 311 → `ref311/` (51 file) + `ref311pf/` (24 file), rename digit-safe 311→312; `head312-analysis.py` nhãn 311/312 + ref311 (sửa tay gate CLEAR); GATE_MARKERS mọi script đo + gate312.sh + watch-flag312 đủ 26 đường. Postfix ghi md5/start_time từng run (`postfix312-summary.txt`).
- **Verification kit: KHỚP trên dữ kiện 311 thật** (08:39Z, gate CLEAR, trước DECODE; dữ kiện 311 stage dưới tên 312 + khóa render r311→r312 rồi dọn trước đo thật): tone max 0,049912 / VID 0,071465 khớp từng số; clock 1/44 diff +0,052. Bằng chứng: `round312-p2/verify312-out.txt`.

## §1. Verdict — ĐO MỚI 312 (parent quyết FINAL ở §14.2-312)

- **Tone: ĐẠT — max 0,050386 dB, 0/56 ô kênh ngoài cửa sổ đầu vượt** (ngưỡng 0,055 dB) trên bundle DsQD9ZZ3 (flip từ Dv4FYc5Y). Max ở pass a, stereo-mp3-steps pan −0,5 R +0,050386. Pass a/b/c/d max lần lượt 0,050386 / 0,047187 / 0,049177 / 0,046729 dB. Chuỗi đề xuất **1 → 2**. Gồm cửa sổ đầu 0/64 vượt, max gồm đầu = 0,050386. Loop-wrap 0 cả 16 case.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,080335 dB** (pass c, −0,5 R) — biên 0,039665 dB (311: 0,071465). VID gồm đầu = 0,126516 dB (pass a cửa sổ đầu −0,126516; **1/32 vượt gồm đầu**).
- **Vid head: 3/4 — chuỗi đề xuất GIỮ 0** (311: 3/4). Head a **−0,127** / b **−0,072** / c **+0,017** / d **−0,004** dB. Mean ct đầu 0,301/0,337/0,392/0,392 s; warmup 335/250/256/231, load1 đầu pass 1,78/1,73/1,86/0,68. Dropout thực [0,0,0,0]; loop-wrap vid 0 cả 4.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,161 dB** — run1–8 max 0,138/0,156/0,145/0,124/0,140/0,160/0,152/0,161 dB. Lag-fit 37–41 ms, residual 0,018–0,046 dB. `probe312-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0304 dB ≤ 0,0315; parity 5 cửa sổ max 0,0837 dB > 0,0315 — chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ ở run1 0,0837, run3 0,0598, run4 0,0723; run2 0,0246 đạt). Parity từng run 0,0837/0,0246/0,0598/0,0723. W1' v2 max từng run 0,0293/0,0304/0,0295/0,0223. `probe312-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát theo ngưỡng 0,4** — v2 max từng run 0,1670/0,0134/0,1644/0,1704 dB. Chuỗi không-spike đề xuất **3 → 4** (nền 311 P2 đề xuất 2→3 — parent phán số nền).
- **Đồng hồ: 0/44 case ≥0,90×** (311: 1/44) — mọi pass 0/4; rAF trung bình pass 31,0–47,8 fps, warmup 175–335. **Trigger (f)-266 KÍCH HOẠT TIẾP đề xuất** (0/44 ≤ 5/44). Diff trung bình +0,052 (min −0,051 / max +0,169). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0**.
- **Probe rAF (rerun sạch 10:15Z): 60,10 fps idle / 60,10 fps loaded** (601/602 frame, gap max 16,8/16,8 ms). Lần chạy 10:10Z chồng cửa W1 (54,90/58,60) không dùng. **Profile app: 60,1 idle (longtask 0) / 59,7 loaded fps (longtask 0)** (bundle DsQD9ZZ3, load1 0,78 lúc 10:15Z).
- **Postfix: 7/8 — chuỗi sạch đề xuất 1 → 0. start_time=0 TÁI PHÁT ở run4 phía nested:** run1/2/3/5/6/7/8 flat==nested byte-identical sạch (wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978; bản s sạch `63f9fad3`/`999499c0`, start_time 0/0); **run4 nested240 start_time 0** (wav `5fc2ecd2`, mp4 `af1e35a4b`; flat + bản s vẫn sạch); ghi md5/start_time từng run trong từng `measure312pf-ab-results-run{1..8}.json` + `postfix312-summary.txt`. Ducking M1 −25,297/−25,320 (khớp), md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0135 dB (ref run8 phía nested sạch).
- **tsc: exit 0** (10:16Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE; 1 ứng viên W1 (raf lần 1 chạy nặng chồng cửa W1 từ 10:10:45Z, 0 ghi trong cửa, số không dùng, đã rerun sạch).** **Nộp trước FREEZE 10:35Z**, đủ 3 cờ.

## §2. Tone / VID / vid head (render 09:39Z; pan a–d/q1–q7 09:40–09:50Z, boot fa341ec0, bundle DsQD9ZZ3)
### §2.1 Tone — max 0,050386 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **0,050386** (mp3 −0,5 R) | 1,78 | 335 |
| b | 0,047187 (mp3 −0,5 L) | 1,73 | 250 |
| c | 0,049177 (wav −0,5 R) | 1,86 | 256 |
| d | 0,046729 (mp3 −0,5 R) | 0,68 | 231 |
Chuỗi đề xuất 1 → 2 (bundle flip giữa hai đợt — parent phán chuỗi qua flip). Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,080335 dB, 0/28 ĐẠT
a 0,064497 (gồm đầu 0,126516) / b 0,061772 / c **0,080335** / d 0,057602 (max ngoài đầu từng pass). Biên 0,039665 dB.
### §2.3 Vid head — 3/4, chuỗi đề xuất GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,127** | 0,301 | 335 |
| b | **−0,072** | 0,337 | 250 |
| c | **+0,017** | 0,392 | 256 |
| d | **−0,004** | 0,392 | 231 |
Dropout thực **[0,0,0,0]**.

## §3. Volkey v2 8/8 + kfvol W1' 4/4 max 0,0304, parity max 0,0837 vượt, không spike (volkey 09:50–10:06Z; kfvol 10:06–10:08Z)
Volkey v2 max từng run: 0,138 / 0,156 / 0,145 / 0,124 / 0,140 / 0,160 / 0,152 / 0,161 dB — **8/8 ĐẠT**. Lag-fit 37–41 ms; residual 0,018–0,046 dB. `probe312-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 **0,0837** / run2 0,0246 / run3 0,0598 / run4 0,0723 dB — 3/4 vượt 0,0315. W1' v2 max 0,0304 ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ, W1' vẫn đạt — hai thước lệch). W1-head v2 max từng run: 0,1670 / 0,0134 / 0,1644 / 0,1704 — **không spike (ngưỡng 0,4), chuỗi không-spike đề xuất 3 → 4**.

## §4. Đồng hồ — 0/44, trigger kích hoạt tiếp đề xuất (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 335 | 34,6 | +0,091 |
| b | 0/4 | 250 | 40,8 | +0,068 |
| c | 0/4 | 256 | 40,8 | +0,064 |
| d | 0/4 | 231 | 35,1 | +0,029 |
| q1 | 0/4 | 175 | 35,9 | −0,028 |
| q2 | 0/4 | 202 | 33,6 | +0,008 |
| q3 | 0/4 | 185 | 31,0 | +0,034 |
| q4 | 0/4 | 188 | 35,4 | +0,052 |
| q5 | 0/4 | 191 | 36,2 | +0,074 |
| q6 | 0/4 | 233 | 47,8 | +0,073 |
| q7 | 0/4 | 202 | 41,6 | +0,105 |
Tổng **0/44** (311: 1/44); diff toàn đợt **+0,052** (min −0,051 / max +0,169). Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF rerun sạch (10:15Z): idle **60,10** / loaded **60,10 fps**, gap max 16,8/16,8 ms (lần 10:10Z chồng W1 không dùng). Profile app (10:15Z, load1 0,78, DsQD9ZZ3): **60,1 idle (longtask 0) / 59,7 loaded (longtask 0)**.

## §5. Postfix — 7/8, start_time=0 tái phát run4 nested (mix 8 run 10:08–10:10Z; duck/1clip/preview 10:10Z)
Run1/2/3/5/6/7/8 flat==nested byte-identical sạch; **run4 nested240 start_time 0** (md5/start_time §1, từng run trong `measure312pf-ab-results-run{1..8}.json` + `postfix312-summary.txt`) — **chuỗi sạch đề xuất 1 → 0**. render.js không đổi `fac778ec`. Gate CLEAR trước từng run, 0 watch-log (mix/duck/1clip/preview đều xong trước khi W1 lên 10:10:45Z).
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5 §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0135 dB** (ref run8 nested).

## §6. Render đối chiếu + tsc
Render 09:39Z: RMS khớp 263–311 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / boot + các luồng khác (lúc P2 đóng)
DECODE smoke marker 08:44:26Z, driver marker 08:48:05Z, GO 09:36:07Z (log driver P3); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 1 ứng viên tự khai:** raf probe lần 1 bắt đầu gate CLEAR 10:10:43Z, W1-ACTIVE lên 10:10:45Z trong lúc raf chạy (watch-log `/tmp/round312-p2/raf312-watch.log`); guarded-write từ chối ghi file (chỉ stdout), số raf lần 1 không dùng, rerun sạch 10:15:00Z sau poll clear 10:14:48Z. **0 ghi file trong cửa W1**; driver tự dừng ở gate profile. Số cửa W1 thật + phán ứng viên do T4 (thẩm quyền)/T10/parent.
**Boot:** 8be502ea (mở) → reboot 09:37:57Z → fa341ec0 (toàn bộ đo chính). Bundle flip Dv4FYc5Y→DsQD9ZZ3 trong cửa DECODE; render.js/audioEngine không đổi.
Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T56, T5, T7, T8, T9 (11 lane, kiểm 10:16Z). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp trước FREEZE 10:35Z**, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 311 (§0). Thiếu sót trung thực: (1) **Bundle flip giữa hai đợt** (Dv4FYc5Y→DsQD9ZZ3 trong cửa DECODE) — chuỗi tone 1→2 đề xuất qua flip, parent phán. (2) **Vid head 3/4** (a −0,127) — chuỗi GIỮ 0. (3) **Kfvol parity 0,0837 vượt** (3/4 run) — chuỗi ≤0,0315 đề xuất GIỮ 0; W1' max 0,0304 đạt. (4) **Đồng hồ 0/44** — trigger kích hoạt tiếp đề xuất, chuẩn (ii) vẫn xa. (5) **Postfix 7/8** — start_time=0 tái phát run4 nested, chuỗi đề xuất 1→0. (6) **W1 chồng raf lần 1** — tự khai §7, 0 ghi trong cửa, số không dùng.
Tone ĐẠT 0/56, volkey 8/8, VID 0/28 đạt, probe/profile ~60 fps, tsc exit 0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 313 (parent quyết FINAL ở §14.2-312)
1. Tone chuỗi **1 → 2** đề xuất (max 0,050386, 0/56, bundle DsQD9ZZ3 sau flip; parent phán chuỗi qua flip).
2. VID 0,080335 (0/28). Vid head 3/4, chuỗi **GIỮ 0**.
3. Volkey **8/8** max 0,161. Kfvol parity max 0,0837 / W1' max 0,0304, chuỗi ≤0,0315 **GIỮ 0** đề xuất; **không W1-head spike — chuỗi không-spike 3 → 4 đề xuất**.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,052; probe 60,10/60,10 + app 60,1/59,7 fps.
5. Postfix **7/8, chuỗi đề xuất 1 → 0** (run4 nested start_time=0) — tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 0 ứng viên DECODE, 1 ứng viên W1 tự khai (raf chồng cửa, 0 ghi) — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 312:** `round312-p2/{pan312{a,b,c,d,q1..q7}-results.json, analyze312-results.txt, max312-results.txt, clock312-results.txt, head312-analysis.{py,txt}, warmup312-results.txt, volkey312-preview-run{1..8}.json, volkey312-analyze-run{1..8}.txt, kfvol312-xcheck-results-run{1..4}.json, kfvol312-analyze-run{1..4}.txt, render312{-vk,-kfvol-xcheck}-results.json, probe312-{rvk,kfvol}.json, raf312-probe-results.json, profile312-results.json, tsc312.out, verify312-out.txt, ref311/}` + `round312-p2-postfix/{measure312pf-ab-results-run{1..8}.json, measure312pf-ab-results.json, postfix312-summary.txt, render312pf-mix-run{1..8}.log, render312pf-duck-results.json + -run.log, render312pf-1clip-results.json + -run.log, preview312pf-results.json + -run.log}` + watch-log `/tmp/round312-p2/raf312-watch.log`.
