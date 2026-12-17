# PHASE9_ROUND288_P2_LIMITS — P2-288 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle MỚI DkcwVePQ, khe sau DECODE GO)

Đợt 288 mở 23:35:51Z 12/12/2026 (06:35:51 +07 13/12); FREEZE 01:35Z 13/12; hạn cứng 02:35Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; **mọi lần ghi đều gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong CÙNG lệnh** — kể cả lần ghi LIMITS/paths/.done này. Mọi run nặng đều gate-check trước từng run trong cùng lệnh + watcher flag; **0 cửa W1 quan sát được lúc P2 đo**.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 287 (aggregate §8 + §14.2 (i),(o),(q) + P2-287 LIMITS):** tone ĐẠT max 0,049473 dB bundle CsOB1g06, chuỗi 40→41; VID 0/28 max 0,064256; vid head 3/4 (c −0,535), chuỗi 4/4 GIỮ 0, cơ chế lag-ct dự đoán đúng cả 4; volkey v2 8/8 max 0,163; kfvol 4/4 cả hai thước max 0,0291, chuỗi ≤0,0315 dB 3→4; đồng hồ 4/44, trigger (f)-266 đợt 13; postfix SẠCH 8/8 lần đầu sau 4 đợt bất thường, chuỗi 0→1; W1 0 cửa 0 vi phạm, suppressed GIỮ 152, chuỗi 0-vi-phạm GIỮ 1; DECODE GIỮ 303; (q) parent-287 = 107, bàn giao P2-288: tone bundle CsOB1g06 + đồng hồ trigger + vid head (lag-ct dự đoán đúng) + kfvol + postfix sạch 8/8 + tránh chồng đuôi W1.
- **Boot: ĐỔI 1 lần trước đợt mở, không đổi giữa đợt.** uptime -s 23:34:27Z 12/12, boot_id `2111f9e5-5dac-460f-86ab-2495887b8207` (84 s trước đợt mở; số thứ tự do T01/T2/parent phán). Kiểm lại lúc đóng 00:50Z: boot không đổi, không reboot giữa đợt.
- **Bundle: FLIP trước DECODE — `index-DkcwVePQ.js` (md5 `fded71f6d2d237f8bc63c6b11e3d5720`, 1.863.593 B) thay `index-CsOB1g06.js`**, quan sát giữa 23:39:11–23:39:26Z (poll 15 s; lúc setup 23:37Z còn CsOB1g06). Toàn bộ đo P2 trên bundle MỚI DkcwVePQ — pan JSON ghi `bundleName=index-DkcwVePQ.js` cả 11 pass; bundle không đổi nữa tới lúc đóng. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-288 (P3 là thẩm quyền):** marker lên giữa 23:41:41–23:41:56Z (poll 15 s; ở /tmp + hidden_files + repo-1; P4 ghi 23:41:50Z), **GO: marker dọn giữa 00:14:38–00:16:28Z** (poll 110 s; P4 ghi 00:14:59Z). **P2 KHÔNG đo/ghi kit/repo trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 23:37:50–23:38:50Z trước marker; trong cửa chỉ poll stdout, không ghi file).
- **W1-288: 0 cửa quan sát được trong lúc P2 đo** (00:16–00:51Z) — gate-check trước từng run không lần nào đỏ; watcher `*-watch.log` ở /tmp/round288-p2: 0 file (thư mục trống lúc kiểm cuối). T4/parent phán W1/yên. **Không ứng viên chồng đuôi nào đợt này.**
- **Kit:** `hidden_files/round288-p2/` + `round288-p2-postfix/`, copy từ kit 287, dữ kiện 287 chuyển vào `ref287/` (79 file) + `ref287pf/` (23 file), loại ref286/ref286pf + trace zip cũ, rename digit-safe 287→288 (44 file rename, sed 33 file code 340 chỗ — khớp số setup 287); `head288-analysis.py` sửa tay nhãn 287 (3/4 sạch) + mốc so ref287; spec name p2-287→p2-288. `volkey288-gains.json` md5 `ccfe9470…` khớp 287 (audioEngine không đổi).
- **Verification kit: KHỚP 6/6** trên dữ kiện 287 thật (chạy 23:38:26Z, gate CLEAR, trước DECODE; dữ kiện 287 stage dưới tên 288 rồi dọn, khóa r287→r288, `out/rvk287.wav` copy → `rvk288.wav`): (1) analyze tone 0,049 / vid 0,064, dropout thực [0,0,0,0], head −0,014/+0,020/−0,535/+0,019; (2) max tone 0,049473 / vid 0,064256, vid gồm đầu 0,535171; (3) warmup/clock 4/44, diff +0,044 (min −0,032 / max +0,123); (4) volkey run2 v2 max 0,112; (5) kfvol run2 W1' v2 +0,0170/−0,0240, W1-head v2 −0,1054/−0,1057. Bằng chứng: `round288-p2/verify288-out.txt` 36.181 B, 6 section, 0 traceback.

## §1. Verdict — ĐO MỚI 288 (parent quyết FINAL ở §14.2-288)

- **Tone: ĐẠT — max 0,051786 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle MỚI DkcwVePQ. Chuỗi đề xuất **41 → 42** (parent quyết tính liên tục qua flip bundle). Biên tới ngưỡng 0,003214 dB (287: 0,005527 — hẹp lại rõ). Tone gồm cửa sổ đầu = 0,051786 dB (không đổi). **Recon P4-288 khớp từng số** (0,051786, biên 0,003214).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,078468 dB** (pass b, −0,5 R) — cao hơn 287 (0,064256) 0,014212 dB, biên tới giới hạn 0,041532 dB. VID gồm cửa sổ đầu = 0,131675 dB (head c, xem dưới).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GIỮ 0.** Head a −0,004 / b +0,025 / c **−0,132** / d **−0,088** dB (ngưỡng sạch 0,05 dB). **Cơ chế lag-ct dự đoán đúng cả 4 đợt thứ hai liên tiếp:** mean ct cửa sổ đầu a 0,413 / b 0,399 / c 0,317 / d 0,343 s — 2 pass mean ct ≥ ngưỡng thực nghiệm ≳0,37 s (a/b) đều sạch, 2 pass dưới ngưỡng (c/d) đều bẩn, thứ tự độ bẩn đơn điệu theo mean ct. Chuẩn đo giữ nguyên, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,161 dB** (run5/run8) — thấp hơn max 287 (0,163) nhẹ. Lag-fit 37–41 ms.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0283 dB** (run3 R). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **4 → 5 theo thước P2**. **Recon P4-288: thước P4 cũng 4/4 max 0,0300 — hai thước cùng verdict, chuỗi 4→5 không phụ thuộc thước** (parent phán FINAL). `probe288-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 25.** Max 0,1688 dB (run2 v2, thước P2), xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (287: 4/44; 286/285/284/282/281: 0/44) — mọi pass 0/4. **Trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)** — đợt thứ 14 liên tiếp trong vùng trigger, quay lại đáy vùng sau đợt 287 sát biên trên. rAF trung bình từng pass 31,5–47,4 fps; warmup 169–298 frame, 0/11 pass ≥300. Diff trung bình +0,050 (min −0,013 / max +0,101). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 602 frame/10,016 s, loaded 601/10,000 s, gap max 16,8 ms cả hai, load1 1,26) — khớp baseline, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 60,0 fps loaded (0 longtask, gap max 33,3 ms), load1 0,83, bundle DkcwVePQ** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: SẠCH 8/8 — đợt sạch trọn thứ hai liên tiếp.** Cả 8 run flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–287), start_time 0,978 cả hai phía mọi run, PSNR inf. Không run start_time=0 nào (287 cũng 0/8). Chuỗi sạch đề xuất **1 → 2**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp 287 từng số); preview đa-lá max |Δ| aligned 0,0132 dB, warmup-throwaway 324 frame.
- **tsc: exit 0** lúc 00:51:23Z (từ `apps/web`, bundle DkcwVePQ).
- **P2 tự khai: 0 ứng viên W1/DECODE** — 0 file kit/repo trong cửa DECODE; 0 cửa W1 quan sát được lúc đo; gate sạch trước mọi run, 0 watch-log. Không reboot giữa đợt.

## §2. Tone / VID / vid head (pan a–d 00:17:22–00:21:30Z; q1–q7 00:21:39–00:28:25Z; UI PASS mọi pass, bundle DkcwVePQ)

### §2.1 Tone — max 0,051786 dB, 0/56 ĐẠT

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | 0,046507 | mp3 −0,5 L | 4,57 | 222 |
| b | **0,051786** | mp3 −0,5 R | 1,74 | 178 |
| c | 0,047938 | mp3 −0,5 R | 1,15 | 169 |
| d | 0,049433 | wav −0,5 R | 0,48 | 195 |

- Max toàn đợt **0,051786 dB** (pass b). Cụm 4 pass 0,0465–0,0518. Biên tới ngưỡng 0,055 dB là **0,003214 dB** — hẹp nhất trong các đợt gần đây (287: 0,005527; 286: 0,005815) nhưng vẫn dưới điều kiện đo sâu >0,053 dB nên không đo sâu gain smoothing theo luật đứng; parent lưu ý xu hướng biên hẹp dần qua 2 flip bundle.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,078468 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,052829 | −0,5 R | 4,57 |
| b | **0,078468** | −0,5 R | 1,74 |
| c | 0,052321 | +0,0 R | 1,15 |
| d | 0,059525 | +0,5 R | 0,48 |

- Cao hơn 287 (0,064256); biên tới giới hạn 0,041532 dB. VID gồm cửa sổ đầu = 0,131675 dB (head c, §2.3) — không phải verdict VID.

### §2.3 Vid head — 2/4 SẠCH, chuỗi 4/4 GIỮ 0; cơ chế lag-ct dự đoán đúng cả 4 lần hai

| pass | head (dB) | load1 | warmup | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|
| a | −0,004 | 4,57 | 222 | 0,413 |
| b | +0,025 | 1,74 | 178 | 0,399 |
| c | **−0,132** | 1,15 | 169 | 0,317 |
| d | **−0,088** | 0,48 | 195 | 0,343 |

- a/b dưới ngưỡng sạch 0,05 dB — chuỗi 4/4 **GIỮ 0** vì c/d bẩn.
- **Cơ chế lag-ct dự đoán đúng cả 4 đợt thứ hai liên tiếp** (`head288-analysis.py/.txt`, so 287 vs 288): mean ct cửa sổ đầu 288 = 0,413/0,399/0,317/0,343 s — ngưỡng thực nghiệm ≳0,37 s phân tách hoàn hảo: a/b trên ngưỡng đều sạch (−0,004/+0,025), c/d dưới ngưỡng đều bẩn (−0,132/−0,088), thứ tự độ bẩn đơn điệu theo mean ct. Hai đợt liên tiếp (287: 0,685/0,463/0,242/0,488; 288) ngưỡng ≳0,37 s tách sạch/bẩn không sai pass nào. Chuẩn đo giữ nguyên, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [1,1,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 thước P2 (volkey run1–8 00:28:57–00:44:24Z; kfvol 00:44:30–00:46:31Z; bundle DkcwVePQ, gate CLEAR trước mỗi run, 0 watch-log)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,161 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 4.588 | 97,7 | 0,156 | 37 | 0,024 |
| 2 | 4.642 | 27,7 | 0,156 | 41 | 0,078 |
| 3 | 5.017 | 30,4 | 0,149 | 38 | 0,024 |
| 4 | 5.072 | 166,3 | 0,150 | 38 | 0,036 |
| 5 | 5.398 | 20,4 | **0,161** | 37 | 0,018 |
| 6 | 5.397 | 81,6 | 0,160 | 39 | 0,055 |
| 7 | 5.402 | 30,0 | 0,160 | 37 | 0,018 |
| 8 | 5.402 | 36,5 | **0,161** | 37 | 0,020 |

- Max v2 **0,161 dB** (run5/run8) — **8/8 ĐẠT**, thấp hơn max 287 (0,163) nhẹ. Lag-fit 37–41 ms. Recon P4-288 thước P4: max 0,1507 dB, cùng verdict 8/8.
- `probe288-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk288.mp4`).

### §3.2 Kfvol / W1' — 4/4 thước P2 (max 0,0283) — thước P4 cùng verdict

| run | W1' [0,4, 0,8) v2 thước P2 (dB) | W1-head [0,2, 0,4) v2 thước P2 (dB) |
|---|---|---|
| 1 | +0,0184 / −0,0236 | −0,0045 / −0,0067 |
| 2 | +0,0186 / −0,0256 | −0,1688 / −0,1677 |
| 3 | +0,0173 / −0,0283 | −0,0114 / +0,0012 |
| 4 | +0,0194 / −0,0259 | −0,1236 / −0,1170 |

- **W1' max thước P2 0,0283 dB (run3 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0207). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **4 → 5 theo thước P2**; **recon P4-288 thước P4 max 0,0300 cũng 4/4 ≤0,0315 — chuỗi 4→5 không phụ thuộc thước**, parent phán FINAL.
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 25.** Max 0,1688 dB (run2, thước P2).
- Ramp R1 (chẩn đoán): run1 −0,1244/−0,3294; run2 +0,0968/−0,1127; run3 +0,1555/−0,0465; run4 −0,0204/−0,2169.
- `probe288-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 0/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT đợt 14 (pan a–d + q1–q7, 00:17:22–00:28:25Z, UI PASS mọi pass)

| pass | case ≥0,90× | warmup | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|
| a | 0/4 | 222 | 39,5 | +0,049 |
| b | 0/4 | 178 | 32,9 | +0,022 |
| c | 0/4 | 169 | 31,5 | +0,035 |
| d | 0/4 | 195 | 33,0 | +0,030 |
| q1 | 0/4 | 267 | 47,4 | +0,070 |
| q2 | 0/4 | 239 | 36,8 | +0,081 |
| q3 | 0/4 | 298 | 39,0 | +0,089 |
| q4 | 0/4 | 220 | 36,7 | +0,020 |
| q5 | 0/4 | 175 | 35,4 | +0,053 |
| q6 | 0/4 | 203 | 33,0 | +0,044 |
| q7 | 0/4 | 229 | 39,4 | +0,056 |

- **Tổng 0/44 case ≥0,90×** — không pass nào đạt phiên rAF đầy đủ như pass a đợt 287 (60,2 fps, 4/4); rAF cao nhất đợt này q1 47,4 fps vẫn 0/4. **Trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)**, đợt thứ 14 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0.
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,050**, min −0,013 / max +0,101 (287: +0,044). Chi tiết từng case trong `clock288-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên; đợt 287 chứng minh khi phiên rAF đạt 60 fps thì ct/wall đạt chuẩn ngay, đợt này không phiên nào đạt. App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (00:49:49–00:50:11Z, load1 1,26)

- Idle 602 frame/10,016 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 601 frame/10,000 s = **60,1 fps** (max 16,8 ms) — khớp baseline. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/60,0 fps, 0 longtask (00:50:14–00:50:51Z, load1 0,83, bundle DkcwVePQ)

- **60,1 fps** idle (721 frame/12,000 s, 0 longtask, gap max 16,8 ms); loaded 722 frame/12,035 s = **60,0 fps**, 0 longtask, gap max 33,3 ms, p99 16,8 ms. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — 8/8 SẠCH + ducking + 1-clip + preview đa-lá (mix1–mix8 00:46:37–00:48:56Z; duck/1clip/preview 00:49:06–00:49:43Z)

- **AB flat240/nested240: 8/8 run byte-identical** (wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` — khớp 269–287; start_time 0,978 cả hai phía mọi run; PSNR inf). **Không run bất thường start_time=0 nào đợt này** — sạch trọn đợt thứ hai liên tiếp (287: 0/8; 283–286: 1–2/8). **Chuỗi sạch đề xuất 1 → 2** (parent quyết; hai đợt sạch chưa chứng minh lỗi đã hết — render.js không đổi `fac778ec`). Gate CLEAR trước từng lần, copy results → runN ngay sau mỗi lần, 0 watch-log.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–287); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp 287 từng số); [5,75–6,00) null.
- **Preview đa-lá (bundle DkcwVePQ):** max |Δ| aligned **0,0132 dB** (287: 0,0144); warmup-throwaway 324 frame; raw max 2,9158 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 00:16:40–00:17:17Z (gate CLEAR): RMS khớp 263–287 — p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; pm0.5 L −27,82 / R −35,48; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 00:51:23Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng)

- **DECODE-288 (P3):** marker lên giữa 23:41:41–23:41:56Z, GO giữa 00:14:38–00:16:28Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file kit/repo trong cửa DECODE.**
- **W1-288 (T4): 0 cửa quan sát được trong lúc P2 đo (00:16–00:51Z)** — gate-check không lần nào đỏ, 0 watch-log. **0 ứng viên tự khai** — tránh chồng đuôi W1 đạt trọn đợt này. P2 không tự phán W1/yên.
- **Reboot: không lần nào giữa đợt** (boot 23:34:27Z trước đợt mở → giữ nguyên tới lúc đóng 00:51Z); số thứ tự do T01/T2/parent phán.
- **Đã nộp .done lúc P2 đóng:** P1, P3, P4, T01, T1, T2, T5, T7, T9 (9 lane). Chưa thấy .done: T4, T56, T8, T10 (closer). **Recon P4-288 khớp P2 từng số** (tone 0,051786; vid head 2/4; đồng hồ 0/44; kfvol hai thước 4/4 max P4 0,0300/P2 0,0283, chuỗi 4→5). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 287 thật (§0) — `verify288-out.txt` 36.181 B.
- **Thiếu sót trung thực:** (1) **Vid head 2/4 sạch (c −0,132, d −0,088), chuỗi 4/4 GIỮ 0** — cơ chế lag-ct dự đoán đúng cả 4 đợt thứ hai liên tiếp, nhưng chuẩn 4/4 vẫn không đạt. (2) Đồng hồ 0/44, trigger (f)-266 vẫn kích hoạt đợt 14 (quay lại đáy vùng trigger sau đợt 287 sát biên). (3) **Biên tone hẹp dần: 0,003214 dB** (287: 0,005527) trên bundle mới DkcwVePQ — vẫn ĐẠT, chưa tới điều kiện đo sâu >0,053 dB. (4) Postfix sạch 8/8 hai đợt liên tiếp chưa chứng minh lỗi start_time=0 đã hết (render.js không đổi).
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 289 (parent quyết FINAL ở §14.2-288)

1. **Tone: chuỗi 41 → 42** (ĐẠT 0/56, max 0,051786 dB bundle MỚI DkcwVePQ, biên 0,003214 dB hẹp dần) — parent quyết tính liên tục qua flip bundle.
2. **VID: 0,078468 dB (0/28 ĐẠT, biên 0,041532 dB). Vid head 2/4 (c −0,132, d −0,088) — chuỗi 4/4 GIỮ 0; cơ chế lag-ct §2.3 dự đoán đúng cả 4 đợt thứ hai liên tiếp (mean ct 0,413/0,399/0,317/0,343 s, ngưỡng ≳0,37 s).**
3. **Volkey v2: 8/8 ĐẠT (max 0,161 dB). Kfvol hai thước 4/4 (P2 max 0,0283, P4 max 0,0300) — chuỗi 4→5 không phụ thuộc thước. W1-head spike không tái phát đợt 25 (max 0,1688 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 0/44 + trigger (f)-266 VẪN KÍCH HOẠT đợt 14; diff +0,050; probe baseline 60,1 fps giữ nguyên; app 60,1/60,0 fps.**
5. **Postfix: 8/8 SẠCH đợt thứ hai liên tiếp — chuỗi đề xuất 1 → 2.** Ducking khớp tuyệt đối; 1-clip đuôi khớp 287; preview đa-lá aligned 0,0132 dB.
6. **DECODE GO ~00:15Z; W1 0 cửa quan sát được lúc P2 đo, 0 ứng viên — tránh chồng đuôi đạt; không reboot giữa đợt; số DECODE/W1/yên do T10/parent.**
7. **Gate-check + ghi cùng lệnh mọi lần (bài học F-283-P2-1 áp dụng); tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 288 (kit, xem `paths-loop/phase9-round288-p2.txt`):** `round288-p2/{pan288{a,b,c,d,q1..q7}-results.json, pan288{a,b,c,d,q1..q7}-run.log, analyze288-results.txt, max288-results.txt, warmup288-results.txt, clock288-results.txt, head288-analysis.{py,txt}, volkey288-preview-run{1..8}.json, volkey288-analyze-run{1..8}.txt, volkey288-run{1..8}.out, kfvol288-xcheck-results-run{1..4}.json, kfvol288-analyze-run{1..4}.txt, kfvol288-run{1..4}.out, render288-results.json, render288-run.log, render288-vk-results.json, render288-vk-run.log, render288-kfvol-xcheck-results.json, render288-kfvol-xcheck-run.log, probe288-{rvk,kfvol}.json, raf288-probe-results.json, raf288-probe-run.log, profile288-results.json, profile288-run.log, tsc288.out, verify288-out.txt, ref287/}` + `round288-p2-postfix/{measure288pf-ab-results-run{1..8}.json, render288pf-mix-run{1..8}.log, render288pf-duck-results.json, render288pf-duck-run.log, render288pf-1clip-results.json, render288pf-1clip-run.log, preview288pf-results.json, preview288pf-run.log}`.
