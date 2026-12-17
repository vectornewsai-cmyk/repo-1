# PHASE9_ROUND309_P2_LIMITS — P2-309 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi đề xuất 13→14 max 0,048919 biên 0,006081, đồng hồ 7/44 trigger KHÔNG kích hoạt đề xuất, vid head 4/4 SẠCH chuỗi đề xuất 0→1, volkey 8/8 max 0,162, kfvol parity max 0,0261 / W1' max 0,0300, không W1-head spike, postfix 7/8 bẩn run7 nested start_time=0 chuỗi đề xuất GIỮ 0, DECODE GO 21:56:16Z, reboot 21:57:00Z, nộp SAU FREEZE 22:35Z trước hạn cứng 23:35Z)

Đợt 309 mở sched 20:35:51Z 15/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. Setup kit 20:45–20:49Z trước DECODE; marker smoke thấy 20:50:59Z (poll stdout, 0 ghi), khe gỡ 20:54:40Z, driver P3 đặt marker thật 20:55:50Z, **GO 21:56:16Z** (log driver-309; poll P2 thấy 0 marker 21:56:21Z). Render đối chiếu 21:56–21:57Z, **reboot 21:57:00Z** cắt pan a att1; đo chính 22:00:20–22:39:49Z (pan a att3 cuối). **Nộp sau FREEZE, trước hạn cứng** — nguyên nhân DECODE GO 21:56:16Z (39 phút trước FREEZE) + reboot + pan a hai att thiếu case; ghi trung thực, không đo lại chọn lọc (ngoại lệ duy nhất: pan a att1/att2 thiếu case do reboot/load timeout, att3 trọn — §2/§8; postfix bẩn run7 giữ nguyên, không chạy lại).
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy; watcher mọi run nặng 0 watch-log (`/tmp/round309-p2/` 0 *-watch.log sau đo). LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 308 (§14.2 (q) parent-308 = 149):** tone max 0,047509 dB 0/56 bundle Dv4FYc5Y, chuỗi 13; VID 0/28 max 0,073071; vid head 1/4 chuỗi GIỮ 0; đồng hồ 0/44 trigger kích hoạt tiếp, chuỗi chuẩn (ii) GIỮ 0; volkey 8/8 max 0,161; kfvol W1' max 0,0297 / parity max 0,2239 + W1-head spike run3 0,676, chuỗi ≤0,0315 GIỮ 0; postfix 7/8 bẩn run8 flat start_time=0, chuỗi 1→0. Việc P2-309 theo (q): tone bundle Dv4FYc5Y chuỗi 13 + đồng hồ 0/44 trigger kích hoạt + vid head 1/4 + volkey/postfix/kfvol theo dõi + nộp trước FREEZE — **mục nộp trước FREEZE KHÔNG đạt** (GO muộn + reboot, §8).
- **Boot: HAI boot trong đợt — `4c389910-0d7c-46a3-9169-79290fef5c4e` uptime -s 20:34:59Z 15/12** (setup + toàn bộ cửa DECODE; boot 308 `bc0490d0` đã chết trước sched) → **reboot 21:57:00Z → `045ef44a-4982-4e85-897f-82c21b6484ce`** (kiểm 21:59Z, 22:38Z, 22:40Z) — reboot ngay sau GO, giữa render/pan a att1; toàn bộ đo chính trên boot mới. Số thứ tự reboot/boot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`): kiểm 20:43Z, 21:56Z, 21:59Z (sau reboot), 22:38Z; pan/clock JSON bundle Dv4FYc5Y cả 11 pass trọn. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 21:56Z, 22:38Z).
- **DECODE-309 (P3 thẩm quyền):** gate P2 sạch 20:45:14Z + 20:48:22Z + 20:49:17Z (setup/verify); marker smoke 4 đường DECODE-MEASURING thấy qua poll stdout 20:50:59Z, khe gỡ 20:54:40Z (P2 không ghi gì trong khe); driver P3 đặt marker 20:55:50Z, long OK 21:01:07Z, a OK 21:23:16Z, b OK 21:33:01Z, c OK 21:45:35Z, d OK + GO 21:56:16Z (log driver P3; poll P2: còn marker tới 21:56:21Z thì 0). Trong mọi cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (setup/verify xong 20:49:17Z; poller chỉ stdout).
- **W1-309: không thấy marker W1-ACTIVE ở bất kỳ gate-check/poll nào của P2** (setup, cửa DECODE, đo 22:00–22:39Z, tsc, copy LIMITS); watcher mọi run nặng 0 watch-log. **P2 0 ứng viên tự khai DECODE/W1, chờ scan birth/mtime đối chiếu cửa thật (T3/T4/T10/parent phán FINAL).**
- **Kit:** `hidden_files/round309-p2/` + `round309-p2-postfix/`, clone từ kit 308, dữ kiện 308 → `ref308/` (55 file) + `ref308pf/` (24 file), rename digit-safe 308→309; `head309-analysis.py` nhãn 308/309 + ref308; GATE_MARKERS mọi script đo + gate309.sh + watch-flag309 đủ 26 đường. Postfix giữ ghi md5/start_time từng run (`postfix309-summary.txt`).
- **Verification kit: KHỚP trên dữ kiện 308 thật** (20:48–20:49Z, gate CLEAR, trước DECODE; dữ kiện 308 stage dưới tên 309 + khóa render r308→r309 + copy rvk308.wav→rvk309.wav chỉ để verify rồi dọn trước đo thật): tone max 0,047509 / VID 0,073071 khớp từng số; clock 0/44 diff +0,041; head mean ct 308 = 0,360/0,319/0,218/0,315; volkey run1 v2 max 0,155 lag 38 ms; kfvol run1 parity 0,0362, W1' v2 +0,0167/−0,0234. Bằng chứng: `round309-p2/verify309-out.txt` (gồm traceback clock lần đầu thiếu args — đã chạy lại đúng a b c d q1–q7 và khớp, giữ nguyên trong file).

## §1. Verdict — ĐO MỚI 309 (parent quyết FINAL ở §14.2-309)

- **Tone: ĐẠT — max 0,048919 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên **0,006081 dB** (308: 0,007491). Max ở pass c, stereo-mp3-steps pan −0,5 L +0,048919; pass a(att3)/b/c/d max lần lượt 0,044938 / 0,044172 / 0,048919 / 0,045012 dB. Chuỗi đề xuất **13 → 14**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = 0,048919 — tone head sạch cả 4 pass).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,097255 dB** (pass b, −0,5 R) — biên 0,022745 dB (308: 0,073071). VID gồm đầu = 0,097884 dB (pass d cửa sổ đầu −0,097884; **0/32 vượt gồm đầu**).
- **Vid head: 4/4 SẠCH — chuỗi 4/4 đề xuất 0 → 1** (308: 1/4). Head a(att3) **−0,015** / b **−0,014** / c **−0,029** / d **−0,098** dB. Mean ct đầu 0,662/0,358/0,357/0,322 s; warmup 273/353/215/237, load1 đầu pass 4,14/19,78/10,09/4,45. Dropout thực [0,0,0,0] (thô [0,2,0,1]). Caveat thứ tự: a att3 chạy cuối 22:38Z load thấp (att1 reboot, att2 load timeout) — §8.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** — run1–8 max 0,158/0,159/0,152/0,144/0,162/0,150/0,156/0,139 dB. Lag-fit 37–40 ms, residual 0,015–0,052 dB. `probe309-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0300 dB ≤ 0,0315; parity 5 cửa sổ max 0,0261 dB ≤ 0,0315 — chuỗi ≤0,0315 đề xuất 0 → 1.** Parity từng run 0,0237/0,0230/0,0233/0,0261. W1' v2 (L/R): run1 +0,0161/−0,0242; run2 +0,0175/−0,0278; run3 +0,0158/−0,0299; run4 +0,0206/−0,0246. `probe309-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát** — v2 max từng run 0,0116/0,0133/0,0126/0,0174 dB, xa ngưỡng 0,4 (308: spike run3 0,676). Chuỗi không-spike đề xuất **0 → 1** (đứt ở 308, đợt đầu sạch lại).
- **Đồng hồ: 7/44 case ≥0,90×** (308: 0/44) — a(att3) 4/4, b 2/4, q3 1/4, còn lại 0/4; rAF trung bình pass 39,0–59,0 fps, warmup 215–353. **Trigger (f)-266 KHÔNG kích hoạt đề xuất** (7/44 > 5/44; 308 kích hoạt, chuỗi kích hoạt liên tiếp đứt đề xuất — parent phán, kèm caveat a att3 chạy cuối load thấp đóng góp 4/7). Diff trung bình +0,028 (min −0,033 / max +0,102). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0** (7/44 chưa đạt chuẩn đầy đủ, parent quyết).
- **Probe rAF: 60,10 fps idle / 54,71 fps loaded** (602/548 frame, gap max 16,8/66,7 ms, load1 7,89 lúc 22:36Z). **Profile app: 56,7 idle (longtask 0) / 54,1 loaded fps (longtask 3 cái, tổng 217 ms)** (bundle Dv4FYc5Y, load1 6,09). Profile-parse phụ lỗi IndexError (trace zip không có .json như script kỳ vọng) — số profile lấy trực tiếp từ `profile309-results.json`/log, ghi trung thực §8.
- **Postfix: 7/8 SẠCH — chuỗi sạch đề xuất GIỮ 0. start_time=0 TÁI PHÁT run7 phía nested:** run1–6 + run8 flat==nested byte-identical sạch (wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978); **run7 nested240 start_time=0, wav `5fc2ecd2` / mp4 `af1e35a4` ≠ flat sạch `9247185e`/`6318429b` (flat start_time 0,978)** — cùng md5 bẩn như run8-flat đợt 308, phía ngược lại; ghi md5/start_time từng run trong từng `measure309pf-ab-results-run{1..8}.json` + `postfix309-summary.txt`. Bản s sạch cả 8 run (`63f9fad3`/`999499c0`, start_time flat240s/nested240s 0/0 cả 8 run). Ducking M1 −25,297/−25,320 (khớp), start_time duck/duckoff 0/0, md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), ffprobe start 0,978, md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0131 dB (ref run8 phía nested sạch).
- **tsc: exit 0** (22:37Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1** (chờ scan đối chiếu). **Nộp sau FREEZE 22:35Z** (GO 21:56:16Z + reboot 21:57Z + đo trọn), trước hạn cứng 23:35Z. Đủ 3 cờ.

## §2. Tone / VID / vid head (render 21:56–21:57Z; pan b/c/d/q1–q7 22:04–22:13Z; pan a att1 21:57Z reboot cắt + att2 22:00Z load timeout tone-stereo-8s.wav, att3 22:38Z PASS 5/5, att1/att2 giữ trên đĩa; UI PASS 5/5 mọi pass trọn, bundle Dv4FYc5Y, boot 045ef44a)
### §2.1 Tone — max 0,048919 dB, 0/56 ĐẠT, biên 0,006081
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a att3 | 0,044938 (wav −0,5 R) | 4,14 | 273 |
| b | 0,044172 (mp3 −0,5 L) | 19,78 | 353 |
| c | **0,048919** (mp3 −0,5 L) | 10,09 | 215 |
| d | 0,045012 (mp3 −0,5 R) | 4,45 | 237 |
Chuỗi đề xuất 13 → 14. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,097255 dB, 0/28 ĐẠT
a att3 0,037798 / b **0,097255** (−0,5 R; gồm đầu 0,097255) / c 0,048677 (gồm đầu 0,048677) / d 0,062791 (gồm đầu 0,097884) (max ngoài đầu từng pass). Biên 0,022745 dB.
### §2.3 Vid head — 4/4 SẠCH, chuỗi đề xuất 0 → 1
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a att3 | **−0,015** | 0,662 | 273 |
| b | **−0,014** | 0,358 | 353 |
| c | **−0,029** | 0,357 | 215 |
| d | **−0,098** | 0,322 | 237 |
Dropout thực **[0,0,0,0]** (thô [0,2,0,1]); loop-wrap 0. Caveat: a att3 chạy cuối load thấp, mean ct 0,662 cao bất thường so với b/c/d — parent cân khi phán chuỗi.

## §3. Volkey v2 8/8 + kfvol W1' 4/4 max 0,0300, parity max 0,0261, không spike (volkey 22:13–22:30Z; kfvol 22:30–22:32Z)
Volkey v2 max từng run: 0,158 / 0,159 / 0,152 / 0,144 / 0,162 / 0,150 / 0,156 / 0,139 dB — **8/8 ĐẠT**. Lag-fit 37–40 ms; residual 0,015–0,052 dB. `probe309-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 0,0237 / run2 0,0230 / run3 0,0233 / run4 **0,0261** dB — cả 4 ≤ 0,0315. W1' v2 max 0,0300 (run3 R) ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất 0 → 1** (cả hai thước cùng đạt, khác 308 parity vỡ do spike). W1-head v2: −0,0116/−0,0080; −0,0133/−0,0132; +0,0035/+0,0126; −0,0174/−0,0104 — **không spike, chuỗi không-spike đề xuất 0 → 1**.

## §4. Đồng hồ — 7/44, trigger không kích hoạt đề xuất (pan a(att3)–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a att3 | 4/4 | 273 | 59,0 | +0,006 |
| b | 2/4 | 353 | 47,8 | +0,031 |
| c | 0/4 | 215 | 39,2 | +0,072 |
| d | 0/4 | 237 | 39,0 | +0,057 |
| q1 | 0/4 | 342 | 48,3 | −0,021 |
| q2 | 0/4 | 218 | 46,6 | +0,009 |
| q3 | 1/4 | 262 | 47,1 | +0,007 |
| q4 | 0/4 | 290 | 49,9 | +0,028 |
| q5 | 0/4 | 305 | 51,7 | +0,035 |
| q6 | 0/4 | 300 | 53,0 | +0,047 |
| q7 | 0/4 | 290 | 52,0 | +0,041 |
Tổng **7/44** (308: 0/44); diff toàn đợt **+0,028** (min −0,033 / max +0,102). Caveat: 4/7 case đạt đến từ a att3 chạy cuối 22:38Z load1 4,14 (att1/att2 hỏng vì reboot/load timeout, không phải chọn lọc theo kết quả); b đóng góp 2/7 ngay đầu đợt load1 19,78. Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF (22:36Z, load1 7,89): idle **60,10** / loaded **54,71 fps**, gap max 16,8/66,7 ms. Profile app (22:36Z, load1 6,09, Dv4FYc5Y): **56,7 idle (longtask 0) / 54,1 loaded (longtask 3/217 ms)**.

## §5. Postfix — 7/8 SẠCH, start_time=0 tái phát run7 nested (mix 8 run 22:32–22:34Z; duck/1clip/preview 22:34–22:35Z)
Run1–6 + run8 flat==nested byte-identical sạch (md5/start_time §1, từng run trong `measure309pf-ab-results-run{1,2,3,4,5,6,8}.json`); **run7 nested240 bẩn start_time=0** (wav `5fc2ecd2e94e5dee6ff5672632334924`, mp4 `af1e35a4b65b7ceb0804aa6dfafd9183`; flat sạch, bản s sạch cả 8 run) — **chuỗi sạch đề xuất GIỮ 0**, không chạy lại run7. Mọi run ghi md5 đủ 8 file + start_time đủ 4 phía trong JSON từng run + bảng `postfix309-summary.txt`. render.js không đổi `fac778ec`. Gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5/start_time §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76, ffprobe start 0,978. Preview đa-lá aligned max |Δ| **0,0131 dB** (ref run8 nested).

## §6. Render đối chiếu + tsc
Render 21:56–21:57Z: RMS khớp 263–308 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker smoke thấy 20:50:59Z (poll stdout, 0 ghi), khe gỡ 20:54:40Z không ghi gì, driver đặt marker 20:55:50Z, GO 21:56:16Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai:** không marker W1-ACTIVE ở mọi gate-check/poll P2, watcher mọi run nặng 0 watch-log; LIMITS soạn ở /tmp, copy sau gate CLEAR. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
**Reboot sau GO:** boot 4c389910 (setup/DECODE) → 045ef44a (uptime -s 21:57:00Z); render đối chiếu ngay trước reboot, toàn bộ đo chính trên boot mới. Bundle/render.js/audioEngine không đổi qua reboot.
Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T4, T56, T5, T7, T9 (11 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp sau FREEZE 22:35Z** (GO 21:56:16Z + reboot + đo trọn), trước hạn cứng 23:35Z, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 308 (§0). Thiếu sót trung thực: (1) **Nộp sau FREEZE** — DECODE GO 21:56:16Z, reboot 21:57:00Z, đo xong 22:39Z; mục (q) nộp trước FREEZE không đạt đợt này. (2) **Pan a att1 thiếu case** (reboot cắt 21:57Z, chỉ input) **+ att2 thiếu case** (load timeout tone-stereo-8s.wav 22:00Z) — att3 trọn 22:38Z dùng cho verdict, att1/att2 giữ trên đĩa; a chạy cuối load thấp nên clock 4/4 + vid head mean ct 0,662 của a không cùng điều kiện thời gian với b/c/d/q — caveat cho trigger/vid-head khi parent phán. (3) **Đồng hồ 7/44** — trigger không kích hoạt đề xuất nhưng chuẩn (ii) vẫn xa (c/d 0/4). (4) **Postfix 7/8, start_time=0 tái phát run7 nested** — chuỗi sạch đề xuất GIỮ 0; md5 bẩn giống hệt phía flat run8-308. (5) **Profile-parse phụ lỗi** IndexError — số profile từ JSON/log trực tiếp, không ảnh hưởng verdict. (6) Tone ĐẠT chuỗi đề xuất 13→14, biên 0,006081. Vid head 4/4, kfvol parity/W1' cùng đạt, không spike. Volkey 8/8.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 310 (parent quyết FINAL ở §14.2-309)
1. Tone chuỗi **13 → 14** (max 0,048919, 0/56, bundle Dv4FYc5Y không flip; biên 0,006081).
2. VID 0,097255 (0/28). Vid head 4/4, chuỗi **0 → 1** đề xuất (caveat a att3 cuối đợt).
3. Volkey **8/8** max 0,162. Kfvol parity max 0,0261 / W1' max 0,0300, chuỗi ≤0,0315 **0 → 1** đề xuất; **không W1-head spike — chuỗi không-spike 0 → 1 đề xuất**, theo dõi spike đợt tới.
4. Đồng hồ **7/44, trigger (f)-266 không kích hoạt** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,028; probe 60,10/54,71 + app 56,7/54,1 fps.
5. Postfix **7/8, chuỗi đề xuất GIỮ 0** — start_time=0 tái phát run7 nested, tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 309:** `round309-p2/{pan309{a,b,c,d,q1..q7}-results.json, pan309a-att1-results.json, pan309a-att2-results.json, analyze309-results.txt, max309-results.txt, clock309-results.txt, head309-analysis.{py,txt}, warmup309-results.txt, volkey309-preview-run{1..8}.json, volkey309-analyze-run{1..8}.txt, kfvol309-xcheck-results-run{1..4}.json, kfvol309-analyze-run{1..4}.txt, render309{-vk,-kfvol-xcheck}-results.json, probe309-{rvk,kfvol}.json, raf309-probe-results.json, profile309-results.json, tsc309.out, verify309-out.txt, ref308/}` + `round309-p2-postfix/{measure309pf-ab-results-run{1..8}.json, measure309pf-ab-results.json, postfix309-summary.txt, render309pf-mix-run{1..8}.log, render309pf-duck-results.json + -run.log, render309pf-1clip-results.json + -run.log, preview309pf-results.json + -run.log}`.
