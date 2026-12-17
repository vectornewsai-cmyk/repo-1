# PHASE9_ROUND286_P2_LIMITS — P2-286 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle MỚI CipW6z0L, khe sau DECODE GO)

Đợt 286 mở 17:35:51Z 12/12/2026 (00:35:51 +07 13/12); FREEZE 19:35Z; hạn cứng 20:35Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; **mọi lần ghi đều gate-check `|| exit 1` trong CÙNG lệnh** (bài học F-283-P2-1) — kể cả lần ghi LIMITS/paths/.done này. Mọi run nặng đều gate-wait (chờ gate sạch mới bắt đầu) + watcher flag; **0 lần gate đỏ trong toàn bộ quá trình đo** (không cửa W1/DECODE nào mở trong lúc P2 đo sau GO — tránh chồng đuôi W1 đạt trọn đợt này, như 285).

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 285 (aggregate `docs/PHASE9_ROUND285_LIMITS.md` §8 + §14.2 (i),(o),(q) + P2-285 LIMITS):** tone ĐẠT max 0,049800 dB bundle 81gEgalN, chuỗi 38→39; VID 0/28 max 0,064855; vid head 2/4 (b −0,384, d −0,166), chuỗi 4/4 gãy 2→0, cơ chế lag-ct dự đoán đúng cả 4; volkey v2 8/8 max 0,164; kfvol 4/4 cả hai thước max 0,0298 (P4)/0,0302 (P2), chuỗi ≤0,0315 dB 1→2; đồng hồ 0/44, trigger (f)-266 kích hoạt đợt 11; postfix bất thường 1/8 (run7 flat start_time=0), chuỗi GIỮ 0; W1 0 cửa 0 vi phạm, suppressed GIỮ 152, chuỗi 0-vi-phạm GIỮ 1; DECODE GIỮ 303; (q) parent-285 = 103, bàn giao P2-286: tone bundle 81gEgalN + đồng hồ trigger + vid head (cơ chế lag-ct) + kfvol + postfix bất thường 1/8 + tránh chồng đuôi W1.
- **Boot: ĐỔI trước khi đợt mở.** uptime -s 17:33:51Z, boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860` (boot mới sau #281 của đợt 285; số thứ tự do T01/T2/parent phán) — không đổi nữa tới lúc P2 đóng (kiểm lại 18:52:56Z, cùng boot_id). Không reboot giữa đợt.
- **Bundle: FLIP trước DECODE — `index-CipW6z0L.js` (md5 `b1be99bd4198d568d7a02254d64d7ba7`, 1.863.611 B, mtime dist 17:43Z) thay `index-81gEgalN.js`**, quan sát giữa hai lần poll 17:38:21Z (còn 81gEgalN) và 17:44:02Z (đã CipW6z0L + marker DECODE). Toàn bộ đo P2 (11 pan + volkey/kfvol/preview/profile) trên bundle MỚI CipW6z0L — pan JSON + profile ghi `bundleName=index-CipW6z0L.js` cả 11 pass; bundle không đổi nữa tới lúc đóng (kiểm 18:52:56Z). `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-286 (P3 là thẩm quyền):** marker lên giữa 17:43:42–17:44:02Z (poll 20 s; ở hidden_files + repo-1), **GO: marker dọn giữa 18:18:44–18:19:04Z**. **P2 KHÔNG đo/ghi kit/repo trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 17:37:36–17:38:14Z trước marker; trong cửa chỉ poll stdout, không ghi file).
- **W1-286: 0 cửa quan sát được trong lúc P2 đo** (18:19–18:52Z) — gate-wait trước từng run không lần nào phải chờ; watcher `*-watch.log` ở /tmp: 0 file có nội dung. T4/parent phán W1/yên. **Không ứng viên chồng đuôi nào đợt này.**
- **Kit:** `hidden_files/round286-p2/` + `round286-p2-postfix/`, copy từ kit 285, dữ kiện 285 chuyển vào `ref285/` (61 file) + `ref285pf/` (23 file), loại ref284/ref284pf + trace zip cũ, rename digit-safe 285→286 (44 file rename, sed 33 file code 340 chỗ — khớp mẫu setup 285; `head286-analysis.py` sửa tay nhãn 284→285 + mốc so 285). `gate286.sh` 10 đường marker. `volkey286-gains.json` md5 `ccfe9470…` khớp 285 (audioEngine không đổi).
- **Verification kit: KHỚP 6/6** trên dữ kiện 285 thật (chạy 17:37:50–17:38:12Z, gate CLEAR, trước DECODE; dữ kiện 285 stage dưới tên 286 rồi dọn, khóa r285→r286, `out/rvk285.wav` copy → `rvk286.wav`): (1) analyze tone 0,049 / vid 0,065, dropout thực [0,0,0,0], head +0,011/−0,384/+0,015/−0,166; (2) max tone 0,049800 / vid 0,064855 gồm cửa sổ đầu, vid gồm đầu 0,383912; (3) warmup/clock 0/44, diff +0,066 (min −0,015 / max +0,130); (4) volkey run2 v2 max 0,138; (5) kfvol run2 W1' v2 +0,0183/−0,0300, W1-head v2 −0,1698/−0,1574. Bằng chứng: `round286-p2/verify286-out.txt` 36.228 B, 6 section, 0 traceback.
- **Kỷ luật gate: gate-check `|| exit 1` / gate-wait trong CÙNG lệnh với mọi lần ghi/chạy** — setup/verify (17:37–17:38Z, trước DECODE), render + 11 pan + analyze/max/warmup/clock/head + volkey ×8 + kfvol ×4 + postfix ×8/duck/1clip/preview + probe/profile/tsc (18:19–18:52Z, sau GO) đều kiểm gate trước từng run trong cùng lệnh + copy kết quả ngay sau mỗi run. Lần ghi LIMITS + paths + .done cũng gate-check cùng lệnh.

## §1. Verdict — ĐO MỚI 286 (parent quyết FINAL ở §14.2-286)

- **Tone: ĐẠT — max 0,049185 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle MỚI CipW6z0L. Chuỗi đề xuất **39 → 40** (parent quyết tính liên tục qua flip bundle). Biên tới ngưỡng 0,005815 dB (285: 0,005200 — rộng ra). Tone gồm cửa sổ đầu = 0,049185 dB (không đổi).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,075788 dB** (pass a, −0,5 R) — cao hơn 285 (0,064855) 0,010933 dB, biên tới giới hạn 0,044212 dB. VID gồm cửa sổ đầu = 0,158243 dB (head d bẩn, xem dưới).
- **Vid head: 1/4 SẠCH — chuỗi 4/4 GIỮ 0.** Head a −0,045 / b **−0,125** / c **−0,115** / d **−0,158** dB (ngưỡng sạch 0,05 dB; a sát ngưỡng). **Cơ chế lag-ct khớp một phần:** mean ct cửa sổ đầu a 0,362 / b 0,315 / c 0,323 / d 0,345 s — cả 4 dưới ngưỡng thực nghiệm ≳0,37 s của 285 và pass mean ct cao nhất (a) là pass sạch duy nhất, đúng hướng cơ chế; nhưng thứ tự độ bẩn trong 3 pass bẩn không đơn điệu theo mean ct (d mean ct 0,345 cao hơn b/c mà bẩn nhất −0,158) — khác 285 khi cơ chế dự đoán đúng cả 4. Ghi trung thực: cơ chế chưa đủ một biến.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,163 dB** (run6) — thấp hơn max 285 (0,164) 0,001 dB. Lag-fit 37–41 ms.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0303 dB** (run3 R). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **2 → 3 theo thước P2** (run tệ nhất cách bar 0,0012 dB). **Thước P4 recon quyết chuỗi theo tiền lệ thước chặt** — P2 ghi thước P2, parent phán FINAL khi có recon P4-286. `probe286-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 23.** Max 0,1216 dB (run3 v2, thước P2), xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (285/284/282/281: 0/44; 283: 1/44), **trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)** — đợt thứ 12 liên tiếp trong vùng trigger. rAF trung bình từng pass 30,0–46,0 fps; warmup 180–324 frame, 1/11 pass ≥300. Diff trung bình +0,045 (min −0,012 / max +0,101). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 601 frame/10,000 s, loaded 601/10,000 s, gap max 16,8 ms cả hai, load1 0,95) — khớp baseline, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 60,0 fps loaded (0 longtask, gap max 16,8 ms), load1 1,23, bundle CipW6z0L** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: KHÔNG SẠCH ×1 — 7/8 run AB byte-identical, run7 bất thường.** Run1–6/8 flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–285), start_time 0,978, PSNR inf. **Run7 (bắt đầu 18:50:23Z): nested240 wav md5 `5fc2ecd2` ≠ flat, nested240 mp4 `af1e35a4`, start_time nested240 = 0** (flat + cả hai bản s sạch) — cùng dạng lỗi start_time=0, hash trùng từng byte với bất thường 283/284/285 (285 phía flat, đợt này phía nested). Tỉ lệ bất thường 1/8 run (285: 1/8; 284: 2/8). Chuỗi sạch **GIỮ 0**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp 285 từng số); preview đa-lá max |Δ| aligned 0,0139 dB, warmup-throwaway 326 frame.
- **tsc: exit 0** lúc 18:52:52Z (từ `apps/web`, bundle CipW6z0L).
- **P2 tự khai: 0 ứng viên W1/DECODE** — 0 file kit/repo trong cửa DECODE; 0 cửa W1 quan sát được lúc đo; gate sạch trước mọi run, 0 watch-log có nội dung.

## §2. Tone / VID / vid head (pan a–d 18:19:32–18:23:27Z; q1–q7 18:23:27–18:30:16Z; UI PASS mọi pass, bundle CipW6z0L)

### §2.1 Tone — max 0,049185 dB, 0/56 ĐẠT

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | 0,047891 | mp3 −0,5 L | 2,11 | 185 |
| b | **0,049185** | mp3 −0,5 L | 7,71 | 224 |
| c | 0,047281 | mp3 −0,5 L | 8,63 | 223 |
| d | 0,047894 | wav −0,5 R | 4,73 | 217 |

- Max toàn đợt **0,049185 dB** (pass b). Cụm 4 pass 0,0473–0,0492. Biên tới ngưỡng 0,055 dB là **0,005815 dB**; dưới điều kiện đo sâu >0,053 dB nên không đo sâu gain smoothing theo luật đứng.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,075788 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | **0,075788** | −0,5 R | 2,11 |
| b | 0,074357 | +0,5 R | 7,71 |
| c | 0,030969 | +0,0 R | 8,63 |
| d | 0,040149 | −0,5 L | 4,73 |

- Cao hơn 285 (0,064855); biên tới giới hạn 0,044212 dB. VID gồm cửa sổ đầu = 0,158243 dB (head d, §2.3) — không phải verdict VID.

### §2.3 Vid head — 1/4 SẠCH, chuỗi 4/4 GIỮ 0; cơ chế lag-ct khớp một phần

| pass | head (dB) | load1 | warmup | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|
| a | −0,045 | 2,11 | 185 | 0,362 |
| b | **−0,125** | 7,71 | 224 | 0,315 |
| c | **−0,115** | 8,63 | 223 | 0,323 |
| d | **−0,158** | 4,73 | 217 | 0,345 |

- Chỉ a dưới ngưỡng sạch 0,05 dB (sát ngưỡng) — chuỗi 4/4 **GIỮ 0**.
- **Cơ chế lag-ct khớp một phần** (`head286-analysis.py/.txt`, so 285 vs 286): mean ct cửa sổ đầu 286 = 0,362/0,315/0,323/0,345 s — cả 4 dưới ngưỡng thực nghiệm ≳0,37 s rút từ 285, và pass mean ct cao nhất (a 0,362) là pass sạch duy nhất; nhưng d (0,345) mean ct cao hơn b (0,315)/c (0,323) mà bẩn nhất (−0,158 vs −0,125/−0,115) — thứ tự độ bẩn không đơn điệu theo mean ct như 285. Chuẩn đo giữ nguyên, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [0,2,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 thước P2 (volkey run1–8 18:30:27–18:46:00Z; kfvol 18:46:02–18:48:00Z; bundle CipW6z0L, gate CLEAR trước mỗi run, 0 watch-log có nội dung)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,163 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 3.829 | 315,0 | 0,151 | 39 | 0,027 |
| 2 | 4.006 | 158,6 | 0,139 | 40 | 0,049 |
| 3 | 4.819 | 171,9 | 0,157 | 40 | 0,048 |
| 4 | 4.689 | 92,0 | 0,124 | 41 | 0,082 |
| 5 | 5.319 | 35,5 | 0,160 | 37 | 0,019 |
| 6 | 5.401 | 41,1 | **0,163** | 37 | 0,021 |
| 7 | 5.174 | 36,4 | 0,162 | 37 | 0,020 |
| 8 | 5.403 | 39,5 | 0,161 | 37 | 0,021 |

- Max v2 **0,163 dB** (run6) — **8/8 ĐẠT**. Lag-fit 37–41 ms.
- `probe286-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk286.mp4`).

### §3.2 Kfvol / W1' — 4/4 thước P2 (max 0,0303) — thước P4 quyết chuỗi

| run | W1' [0,4, 0,8) v2 thước P2 (dB) | W1-head [0,2, 0,4) v2 thước P2 (dB) |
|---|---|---|
| 1 | +0,0187 / −0,0294 | +0,0009 / +0,0167 |
| 2 | +0,0188 / −0,0292 | −0,1120 / −0,0961 |
| 3 | +0,0181 / −0,0303 | −0,1216 / −0,1089 |
| 4 | +0,0163 / −0,0299 | +0,0081 / +0,0130 |

- **W1' max thước P2 0,0303 dB (run3 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0187). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **2 → 3 theo thước P2** (run tệ nhất cách bar 0,0012 dB); **thước chặt P4 quyết FINAL**, parent phán khi có recon P4-286.
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 23.** Max 0,1216 dB (run3, thước P2).
- Ramp R1 (chẩn đoán): run1 +0,1444/−0,0627; run2 −0,0829/−0,2813; run3 −0,0836/−0,2840; run4 +0,2775/+0,0759.
- `probe286-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 0/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT đợt 12 (pan a–d + q1–q7, 18:19:32–18:30:16Z, UI PASS mọi pass)

| pass | case ≥0,90× | warmup | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|
| a | 0/4 | 185 | 38,7 | +0,016 |
| b | 0/4 | 224 | 35,0 | +0,089 |
| c | 0/4 | 223 | 38,1 | +0,058 |
| d | 0/4 | 217 | 41,8 | +0,059 |
| q1 | 0/4 | 195 | 36,7 | +0,090 |
| q2 | 0/4 | 184 | 30,0 | +0,012 |
| q3 | 0/4 | 180 | 32,3 | −0,003 |
| q4 | 0/4 | 203 | 40,7 | +0,020 |
| q5 | 0/4 | 203 | 34,5 | +0,039 |
| q6 | 0/4 | 324 | 46,0 | +0,043 |
| q7 | 0/4 | 207 | 39,1 | +0,074 |

- **Tổng 0/44 case ≥0,90×** — **trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)**, đợt thứ 12 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0.
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,045**, min −0,012 / max +0,101 (285: +0,066). Chi tiết từng case trong `clock286-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên. App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (18:51:27–18:51:49Z, load1 0,95)

- Idle 601 frame/10,000 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 601 frame/10,000 s = **60,1 fps** (max 16,8 ms) — khớp baseline. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/60,0 fps, 0 longtask (18:51:49–18:52:26Z, load1 1,23, bundle CipW6z0L)

- **60,1 fps** idle (721 frame/12,000 s, 0 longtask, gap max 16,8 ms); loaded 722 frame/12,031 s = **60,0 fps**, 0 longtask, gap max 16,8 ms, p99 16,8 ms. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — 7/8 SẠCH, run7 nested bất thường + ducking + 1-clip + preview đa-lá (mix1–mix8 18:48:00–18:50:51Z; duck/1clip/preview 18:50:51–18:51:27Z)

- **AB flat240/nested240: 7/8 run byte-identical** (run1–6/8: wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` — khớp 269–285; start_time 0,978 cả hai; PSNR inf). **Run7 (bắt đầu 18:50:23Z) KHÔNG identical phía nested:** nested240.wav md5 `5fc2ecd2e94e5dee6ff5672632334924`, nested240.mp4 `af1e35a4b65b7ceb0804aa6dfafd9183`, start_time nested240 = **0**; flat240 + flat240s/nested240s sạch. Hash bất thường trùng từng byte với bất thường 283/284/285 — cùng một dạng lỗi start_time=0 (đợt này phía nested, 285 phía flat). Tỉ lệ 1/8 run (285: 1/8). **Chuỗi sạch GIỮ 0.** Gate CLEAR trước từng lần, copy results → runN ngay sau mỗi lần, 0 watch-log có nội dung.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–285); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp 285 từng số); [5,75–6,00) null.
- **Preview đa-lá (bundle CipW6z0L):** max |Δ| aligned **0,0139 dB** (285: 0,0133); warmup-throwaway 326 frame; raw max 2,9165 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 18:19:16–18:19:31Z (gate CLEAR): RMS khớp 263–285 — p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; pm0.5 L −27,82 / R −35,48; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 18:52:52Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng)

- **DECODE-286 (P3):** marker lên giữa 17:43:42–17:44:02Z, GO giữa 18:18:44–18:19:04Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file kit/repo trong cửa DECODE.**
- **W1-286 (T4): 0 cửa quan sát được trong lúc P2 đo (18:19–18:52Z)** — gate-wait không lần nào phải chờ, 0 watch-log có nội dung. **0 ứng viên tự khai** — tránh chồng đuôi W1 đạt trọn đợt này. P2 không tự phán W1/yên.
- **Reboot: 0 lần giữa đợt** — boot 17:33:51Z / `192c7eb0…` xuyên suốt; số thứ tự do T01/T2/parent phán.
- **Đã nộp .done lúc P2 đóng:** P1, P3, P4, T01, T1, T2, T5, T7, T9, T56 (10 lane). Chưa thấy .done: T4, T8, T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 285 thật (§0) — `verify286-out.txt` 36.228 B.
- **Thiếu sót trung thực:** (1) **Vid head 1/4 sạch (b −0,125, c −0,115, d −0,158), chuỗi 4/4 GIỮ 0** — cơ chế lag-ct chỉ khớp một phần đợt này (mean ct 0,315–0,362 s đều dưới ngưỡng ≳0,37 s, pass sạch duy nhất có mean ct cao nhất, nhưng thứ tự độ bẩn không đơn điệu). (2) **Postfix bất thường 1/8 run** (run7 nested, start_time=0, hash trùng dạng 283/284/285) — chuỗi GIỮ 0, nguyên nhân chưa xác minh (render.js không đổi, bản s + phía còn lại sạch ngay trong cùng run). (3) Đồng hồ 0/44, trigger (f)-266 vẫn kích hoạt đợt 12. (4) Kfvol thước P2 4/4 max 0,0303 cách bar 0,0012 dB — thước P4 quyết chuỗi. (5) VID max 0,075788 cao hơn 285 (0,064855) dù vẫn 0/28 ĐẠT.
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 287 (parent quyết FINAL ở §14.2-286)

1. **Tone: chuỗi 39 → 40** (ĐẠT 0/56, max 0,049185 dB bundle MỚI CipW6z0L, biên 0,005815 dB) — parent quyết tính liên tục qua flip bundle.
2. **VID: 0,075788 dB (0/28 ĐẠT, biên 0,044212 dB). Vid head 1/4 (b −0,125, c −0,115, d −0,158) — chuỗi 4/4 GIỮ 0; cơ chế lag-ct §2.3 khớp một phần (mean ct 0,362/0,315/0,323/0,345 s).**
3. **Volkey v2: 8/8 ĐẠT (max 0,163 dB). Kfvol thước P2 4/4 max 0,0303 (chuỗi 2→3) — thước P4 quyết. W1-head spike không tái phát đợt 23 (max 0,1216 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 0/44 + trigger (f)-266 VẪN KÍCH HOẠT đợt 12; diff +0,045; probe baseline 60,1 fps giữ nguyên; app 60,1/60,0 fps.**
5. **Postfix: 7/8 SẠCH, run7 nested bất thường start_time=0 (1/8, hash trùng dạng 283/284/285) — chuỗi GIỮ 0.** Ducking khớp tuyệt đối; 1-clip đuôi khớp 285; preview đa-lá aligned 0,0139 dB.
6. **DECODE GO ~18:19Z; W1 0 cửa quan sát được lúc P2 đo, 0 ứng viên — tránh chồng đuôi đạt; 0 reboot giữa đợt; số DECODE/W1/yên do T10/parent.**
7. **Gate-check + ghi cùng lệnh mọi lần (bài học F-283-P2-1 áp dụng); tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 286 (kit, xem `paths-loop/phase9-round286-p2.txt`):** `round286-p2/{pan286{a,b,c,d,q1..q7}-results.json, pan286{a,b,c,d,q1..q7}-run.log, analyze286-results.txt, max286-results.txt, warmup286-results.txt, clock286-results.txt, head286-analysis.{py,txt}, volkey286-preview-run{1..8}.json, volkey286-analyze-run{1..8}.txt, volkey286-run{1..8}.out, kfvol286-xcheck-results-run{1..4}.json, kfvol286-analyze-run{1..4}.txt, kfvol286-run{1..4}.out, render286-results.json, render286-run.log, render286-vk-results.json, render286-vk-run.log, render286-kfvol-xcheck-results.json, render286-kfvol-xcheck-run.log, probe286-{rvk,kfvol}.json, raf286-probe-results.json, raf286-probe-run.log, profile286-results.json, profile286-run.log, tsc286.out, verify286-out.txt, ref285/}` + `round286-p2-postfix/{measure286pf-ab-results-run{1..8}.json, render286pf-mix-run{1..8}.log, render286pf-duck-results.json, render286pf-duck-run.log, render286pf-1clip-results.json, render286pf-1clip-run.log, preview286pf-results.json, preview286pf-run.log}`.
