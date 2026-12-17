# PHASE9_ROUND287_P2_LIMITS — P2-287 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle MỚI CsOB1g06, khe sau DECODE GO, reboot giữa đợt)

Đợt 287 mở 20:35:51Z 12/12/2026 (03:35:51 +07 13/12); FREEZE 22:35Z; hạn cứng 23:35Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; **mọi lần ghi đều gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` trong CÙNG lệnh** — kể cả lần ghi LIMITS/paths/.done này. Mọi run nặng đều gate-check trước từng run trong cùng lệnh + watcher flag; **0 cửa W1 quan sát được lúc P2 đo**.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 286 (aggregate §8 + §14.2 (i),(o),(q) + P2-286 LIMITS):** tone ĐẠT max 0,049185 dB bundle CipW6z0L, chuỗi 39→40; VID 0/28 max 0,075788; vid head 1/4 (b −0,125, c −0,115, d −0,158), chuỗi 4/4 GIỮ 0, cơ chế lag-ct khớp một phần; volkey v2 8/8 max 0,163; kfvol 4/4 cả hai thước max 0,0294 (P4)/0,0303 (P2), chuỗi ≤0,0315 dB 2→3; đồng hồ 0/44, trigger (f)-266 đợt 12; postfix bất thường 1/8 (run7 nested), chuỗi GIỮ 0; W1 0 cửa 0 vi phạm, suppressed GIỮ 152, chuỗi 0-vi-phạm GIỮ 1; DECODE GIỮ 303; (q) parent-286 = 105, bàn giao P2-287: tone bundle CipW6z0L + đồng hồ trigger + vid head (lag-ct một phần) + kfvol + postfix bất thường 1/8 + tránh chồng đuôi W1.
- **Boot: ĐỔI 2 lần.** (1) Trước đợt mở: uptime -s 20:35:07Z, boot_id `63cc1f8f-d52a-4889-b51f-37b4a5075ba1` (44 s trước đợt mở; số thứ tự do T01/T2/parent phán). (2) **GIỮA đợt: reboot 21:29:25Z, boot_id `2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938`** — volkey run2 attempt đầu mất theo reboot (out 0 B), chạy lại 21:32:17Z trên boot mới; /tmp bị wipe (watch-log trước reboot mất, nhưng thư mục watcher trống lúc kiểm 21:27:09Z). Mọi đo còn lại trên boot 21:29:25Z, không reboot nữa tới lúc đóng (kiểm 21:54:58Z).
- **Bundle: FLIP trước DECODE — `index-CsOB1g06.js` (md5 `fc256ef8651699688ef9de1cf6105008`, 1.863.532 B, mtime dist 20:38Z) thay `index-CipW6z0L.js`**, quan sát lúc marker DECODE lên (20:41:14Z đã CsOB1g06; lúc setup 20:37:19Z còn CipW6z0L). Toàn bộ đo P2 trên bundle MỚI CsOB1g06 — pan JSON ghi `bundleName=index-CsOB1g06.js` cả 11 pass; bundle không đổi nữa tới lúc đóng. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-287 (P3 là thẩm quyền):** marker lên giữa 20:41:09–20:41:14Z (poll 5 s; ở hidden_files + repo-1), **GO: marker dọn giữa 21:16:27–21:16:32Z**. **P2 KHÔNG đo/ghi kit/repo trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 20:37:04–20:37:57Z trước marker; trong cửa chỉ poll stdout, không ghi file).
- **W1-287: 0 cửa quan sát được trong lúc P2 đo** (21:16–21:54Z) — gate-check trước từng run không lần nào đỏ; watcher `*-watch.log` ở /tmp: 0 file có nội dung (kiểm 21:27:09Z trước reboot + 21:49:24Z/21:53:14Z/21:54:28Z sau reboot). T4/parent phán W1/yên. **Không ứng viên chồng đuôi nào đợt này.**
- **Kit:** `hidden_files/round287-p2/` + `round287-p2-postfix/`, copy từ kit 286, dữ kiện 286 chuyển vào `ref286/` (78 file) + `ref286pf/` (23 file), loại ref285/ref285pf + trace zip cũ, rename digit-safe 286→287 (44 file rename, sed 33 file code 340 chỗ); `head287-analysis.py` sửa tay nhãn 286 + mốc so 286; gate/watch/wait sửa đường round287. `volkey287-gains.json` md5 `ccfe9470…` khớp 286 (audioEngine không đổi).
- **Verification kit: KHỚP 6/6** trên dữ kiện 286 thật (chạy 20:37:32–20:37:57Z, gate CLEAR, trước DECODE; dữ kiện 286 stage dưới tên 287 rồi dọn, khóa r286→r287, `out/rvk286.wav` copy → `rvk287.wav`): (1) analyze tone 0,049 / vid 0,076, dropout thực [0,0,0,0], head −0,045/−0,125/−0,115/−0,158; (2) max tone 0,049185 / vid 0,075788, vid gồm đầu 0,158243; (3) warmup/clock 0/44, diff +0,045 (min −0,012 / max +0,101); (4) volkey run2 v2 max 0,139, lag 40 ms; (5) kfvol run2 W1' v2 +0,0188/−0,0292, W1-head v2 −0,1120/−0,0961. Bằng chứng: `round287-p2/verify287-out.txt` 36.288 B, 6 section, 0 traceback.

## §1. Verdict — ĐO MỚI 287 (parent quyết FINAL ở §14.2-287)

- **Tone: ĐẠT — max 0,049473 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle MỚI CsOB1g06. Chuỗi đề xuất **40 → 41** (parent quyết tính liên tục qua flip bundle). Biên tới ngưỡng 0,005527 dB (286: 0,005815 — hẹp lại nhẹ). Tone gồm cửa sổ đầu = 0,049473 dB (không đổi).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,064256 dB** (pass c, +0,5 L) — thấp hơn 286 (0,075788) 0,011532 dB, biên tới giới hạn 0,055744 dB. VID gồm cửa sổ đầu = 0,535171 dB (head c bẩn nặng, xem dưới).
- **Vid head: 3/4 SẠCH — chuỗi 4/4 GIỮ 0.** Head a −0,014 / b +0,020 / c **−0,535** / d +0,019 dB (ngưỡng sạch 0,05 dB). **Cơ chế lag-ct dự đoán đúng cả 4 đợt này:** mean ct cửa sổ đầu a 0,685 / b 0,463 / c 0,242 / d 0,488 s — 3 pass mean ct ≥ ngưỡng thực nghiệm ≳0,37 s (a/b/d) đều sạch, pass duy nhất dưới ngưỡng (c 0,242, thấp nhất) bẩn nặng nhất từ trước tới nay (−0,535, vượt cả −0,384 của 285b). Khác 286 (khớp một phần): đợt này ngưỡng lag-ct phân tách sạch/bẩn hoàn hảo.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,163 dB** (run8) — bằng max 286 (0,163). Lag-fit 37–40 ms. Run2 attempt đầu mất theo reboot 21:29:25Z, chạy lại trên boot mới (số run2 là attempt hai).
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0291 dB** (run3 R). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **3 → 4 theo thước P2** (run tệ nhất cách bar 0,0024 dB). **Thước P4 recon quyết chuỗi theo tiền lệ thước chặt** — P2 ghi thước P2, parent phán FINAL khi có recon P4-287. `probe287-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 24.** Max 0,1652 dB (run1 v2, thước P2), xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 4/44 case ≥0,90×** (286/285/284/282/281: 0/44; 283: 1/44) — cả 4 case đạt nằm trọn trong pass a (rAF 60,2 fps, load1 0,9, warmup 359 frame — phiên rAF đầy đủ duy nhất), 10 pass còn lại 0/4. **Trigger (f)-266 VẪN KÍCH HOẠT (4/44 ≤ 5/44)** — đợt thứ 13 liên tiếp trong vùng trigger, nhưng sát biên trên của vùng trigger lần đầu. rAF trung bình từng pass 30,0–60,2 fps; warmup 185–359 frame, 1/11 pass ≥300. Diff trung bình +0,044 (min −0,032 / max +0,123). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 601 frame/10,000 s, loaded 601/10,000 s, gap max 16,8 ms cả hai, load1 1,37) — khớp baseline, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 60,0 fps loaded (0 longtask, gap max 16,8 ms), load1 0,90, bundle CsOB1g06** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: SẠCH 8/8 — lần đầu sạch trọn sau 4 đợt bất thường.** Cả 8 run flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–286), start_time 0,978 cả hai phía mọi run, PSNR inf. Không run start_time=0 nào (286: 1/8; 285: 1/8; 284: 2/8). Chuỗi sạch đề xuất **0 → 1**. Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp 286 từng số); preview đa-lá max |Δ| aligned 0,0144 dB, warmup-throwaway 326 frame.
- **tsc: exit 0** lúc 21:54:58Z (từ `apps/web`, bundle CsOB1g06).
- **P2 tự khai: 0 ứng viên W1/DECODE** — 0 file kit/repo trong cửa DECODE; 0 cửa W1 quan sát được lúc đo; gate sạch trước mọi run, 0 watch-log có nội dung. Reboot giữa đợt 21:29:25Z ghi ở §0 (volkey run2 attempt đầu mất, chạy lại; không số đo nào lấy từ attempt mất).

## §2. Tone / VID / vid head (pan a–d 21:16:46–21:20:09Z; q1–q7 21:20:09–21:27:09Z; UI PASS mọi pass, bundle CsOB1g06)

### §2.1 Tone — max 0,049473 dB, 0/56 ĐẠT

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | **0,049473** | mp3 −0,5 R | 0,90 | 359 |
| b | 0,045935 | mp3 −0,5 R | 1,02 | 253 |
| c | 0,043449 | mp3 −0,5 L | 0,59 | 265 |
| d | 0,044328 | wav −0,5 L | 6,39 | 233 |

- Max toàn đợt **0,049473 dB** (pass a). Cụm 4 pass 0,0434–0,0495. Biên tới ngưỡng 0,055 dB là **0,005527 dB**; dưới điều kiện đo sâu >0,053 dB nên không đo sâu gain smoothing theo luật đứng.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,064256 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,027890 | +1,0 R | 0,90 |
| b | 0,052002 | +0,5 L | 1,02 |
| c | **0,064256** | +0,5 L | 0,59 |
| d | 0,041254 | −0,5 L | 6,39 |

- Thấp hơn 286 (0,075788); biên tới giới hạn 0,055744 dB. VID gồm cửa sổ đầu = 0,535171 dB (head c, §2.3) — không phải verdict VID.

### §2.3 Vid head — 3/4 SẠCH, chuỗi 4/4 GIỮ 0; cơ chế lag-ct dự đoán đúng cả 4

| pass | head (dB) | load1 | warmup | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|
| a | −0,014 | 0,90 | 359 | 0,685 |
| b | +0,020 | 1,02 | 253 | 0,463 |
| c | **−0,535** | 0,59 | 265 | 0,242 |
| d | +0,019 | 6,39 | 233 | 0,488 |

- a/b/d dưới ngưỡng sạch 0,05 dB — chuỗi 4/4 **GIỮ 0** vì c bẩn nặng.
- **Cơ chế lag-ct dự đoán đúng cả 4** (`head287-analysis.py/.txt`, so 286 vs 287): mean ct cửa sổ đầu 287 = 0,685/0,463/0,242/0,488 s — ngưỡng thực nghiệm ≳0,37 s rút từ 285 phân tách hoàn hảo: a/b/d trên ngưỡng đều sạch (−0,014/+0,020/+0,019), c dưới ngưỡng (0,242, thấp nhất trong 8 pass 286+287) bẩn −0,535 — bẩn nhất từng ghi (285b −0,384). Thứ tự độ bẩn đơn điệu theo mean ct đợt này, khác 286 khi cơ chế chỉ khớp một phần. Chuẩn đo giữ nguyên, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [0,1,0,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 thước P2 (volkey run1 21:27:37Z, run2 chạy lại sau reboot 21:32:17Z, run3–8 tới 21:46:04Z; kfvol 21:47:30–21:49:24Z; bundle CsOB1g06, gate CLEAR trước mỗi run, 0 watch-log có nội dung)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,163 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 3.231 | 173,5 | 0,153 | 38 | 0,031 |
| 2 | 3.875 | 104,0 | 0,112 | 40 | 0,055 |
| 3 | 3.663 | 175,9 | 0,137 | 40 | 0,034 |
| 4 | 4.055 | 71,9 | 0,157 | 38 | 0,023 |
| 5 | 3.193 | 100,4 | 0,153 | 38 | 0,043 |
| 6 | 4.497 | 72,2 | 0,162 | 38 | 0,021 |
| 7 | 5.211 | 92,9 | 0,142 | 38 | 0,031 |
| 8 | 5.331 | 25,7 | **0,163** | 37 | 0,020 |

- Max v2 **0,163 dB** (run8) — **8/8 ĐẠT**, bằng max 286. Lag-fit 37–40 ms.
- Run2 attempt đầu mất theo reboot 21:29:25Z (out 0 B, không số đo); số run2 ở bảng là attempt chạy lại 21:32:17Z trên boot mới.
- `probe287-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk287.mp4`).

### §3.2 Kfvol / W1' — 4/4 thước P2 (max 0,0291) — thước P4 quyết chuỗi

| run | W1' [0,4, 0,8) v2 thước P2 (dB) | W1-head [0,2, 0,4) v2 thước P2 (dB) |
|---|---|---|
| 1 | +0,0167 / −0,0287 | −0,1652 / −0,1578 |
| 2 | +0,0170 / −0,0240 | −0,1054 / −0,1057 |
| 3 | +0,0185 / −0,0291 | −0,1646 / −0,1507 |
| 4 | +0,0183 / −0,0266 | −0,0749 / −0,0750 |

- **W1' max thước P2 0,0291 dB (run3 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0199). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **3 → 4 theo thước P2** (run tệ nhất cách bar 0,0024 dB); **thước chặt P4 quyết FINAL**, parent phán khi có recon P4-287.
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 24.** Max 0,1652 dB (run1, thước P2).
- Ramp R1 (chẩn đoán): run1 +0,0196/−0,1863; run2 −0,0005/−0,1954; run3 −0,0790/−0,2794; run4 −0,1131/−0,3212.
- `probe287-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 4/44 case ≥0,90× (trọn pass a), TRIGGER (f)-266 VẪN KÍCH HOẠT đợt 13 (pan a–d + q1–q7, 21:16:46–21:27:09Z, UI PASS mọi pass)

| pass | case ≥0,90× | warmup | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|
| a | 4/4 | 359 | 60,2 | +0,004 |
| b | 0/4 | 253 | 39,1 | +0,025 |
| c | 0/4 | 265 | 41,2 | +0,031 |
| d | 0/4 | 233 | 39,9 | +0,056 |
| q1 | 0/4 | 229 | 40,5 | +0,068 |
| q2 | 0/4 | 221 | 35,6 | +0,050 |
| q3 | 0/4 | 185 | 30,0 | +0,007 |
| q4 | 0/4 | 202 | 31,8 | +0,012 |
| q5 | 0/4 | 232 | 35,9 | +0,027 |
| q6 | 0/4 | 241 | 43,0 | +0,098 |
| q7 | 0/4 | 226 | 38,6 | +0,106 |

- **Tổng 4/44 case ≥0,90×** — cả 4 trong pass a (phiên rAF 60,2 fps đầy đủ, load1 0,9 ngay sau GO), 10 pass còn lại 0/4 như mọi đợt gần đây. **Trigger (f)-266 VẪN KÍCH HOẠT (4/44 ≤ 5/44)**, đợt thứ 13 liên tiếp trong vùng trigger — lần đầu sát biên trên (cần >5/44 để thoát trigger). Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0.
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,044**, min −0,032 / max +0,123 (286: +0,045). Chi tiết từng case trong `clock287-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên; pass a chứng minh khi phiên rAF đạt 60 fps thì ct/wall đạt chuẩn ngay (4/4, diff +0,004). App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (21:53:28–21:53:51Z, load1 1,37)

- Idle 601 frame/10,000 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 601 frame/10,000 s = **60,1 fps** (max 16,8 ms) — khớp baseline. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/60,0 fps, 0 longtask (21:53:51–21:54:28Z, load1 0,90, bundle CsOB1g06)

- **60,1 fps** idle (721 frame/12,000 s, 0 longtask, gap max 16,8 ms); loaded 722 frame/12,042 s = **60,0 fps**, 0 longtask, gap max 16,8 ms, p99 16,8 ms. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — 8/8 SẠCH + ducking + 1-clip + preview đa-lá (mix1–mix8 21:49:30–21:52:26Z; duck/1clip/preview 21:52:40–21:53:14Z)

- **AB flat240/nested240: 8/8 run byte-identical** (wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` — khớp 269–286; start_time 0,978 cả hai phía mọi run; PSNR inf). **Không run bất thường start_time=0 nào đợt này** — lần đầu sạch trọn sau 283 (1/8), 284 (2/8), 285 (1/8), 286 (1/8). **Chuỗi sạch đề xuất 0 → 1** (parent quyết; một đợt sạch chưa chứng minh lỗi đã hết — render.js không đổi `fac778ec`). Gate CLEAR trước từng lần, copy results → runN ngay sau mỗi lần, 0 watch-log có nội dung.
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–286); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp 286 từng số); [5,75–6,00) null.
- **Preview đa-lá (bundle CsOB1g06):** max |Δ| aligned **0,0144 dB** (286: 0,0139); warmup-throwaway 326 frame; raw max 2,9156 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 21:16:39–21:16:46Z (gate CLEAR): RMS khớp 263–286 — p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; pm0.5 L −27,82 / R −35,48; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56. Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 21:54:58Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng)

- **DECODE-287 (P3):** marker lên giữa 20:41:09–20:41:14Z, GO giữa 21:16:27–21:16:32Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file kit/repo trong cửa DECODE.**
- **W1-287 (T4): 0 cửa quan sát được trong lúc P2 đo (21:16–21:54Z)** — gate-check không lần nào đỏ, 0 watch-log có nội dung. **0 ứng viên tự khai** — tránh chồng đuôi W1 đạt trọn đợt này. P2 không tự phán W1/yên.
- **Reboot: 1 lần giữa đợt 21:29:25Z** (boot `63cc1f8f…` 20:35:07Z → `2e3fa8ba…`), ngoài cửa DECODE, trong lúc volkey run2 attempt đầu — attempt mất, chạy lại; số thứ tự do T01/T2/parent phán.
- **Đã nộp .done lúc P2 đóng:** P1, P3, P4, T01, T1, T2, T5, T7, T9 (9 lane). Chưa thấy .done: T4, T56, T8, T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 286 thật (§0) — `verify287-out.txt` 36.288 B.
- **Thiếu sót trung thực:** (1) **Vid head 3/4 sạch nhưng c −0,535 bẩn nặng nhất từng ghi, chuỗi 4/4 GIỮ 0** — cơ chế lag-ct dự đoán đúng cả 4 đợt này (mean ct c 0,242 thấp nhất), nhưng chuẩn 4/4 vẫn không đạt. (2) Đồng hồ 4/44, trigger (f)-266 vẫn kích hoạt đợt 13 (sát biên trên lần đầu; 10/11 pass vẫn 0/4). (3) Kfvol thước P2 4/4 max 0,0291 cách bar 0,0024 dB — thước P4 quyết chuỗi. (4) Reboot giữa đợt làm mất volkey run2 attempt đầu + watch-log /tmp trước reboot (thư mục watcher đã kiểm trống 21:27:09Z trước reboot). (5) Postfix sạch 8/8 một đợt chưa chứng minh lỗi start_time=0 đã hết (render.js không đổi).
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 288 (parent quyết FINAL ở §14.2-287)

1. **Tone: chuỗi 40 → 41** (ĐẠT 0/56, max 0,049473 dB bundle MỚI CsOB1g06, biên 0,005527 dB) — parent quyết tính liên tục qua flip bundle.
2. **VID: 0,064256 dB (0/28 ĐẠT, biên 0,055744 dB). Vid head 3/4 (c −0,535) — chuỗi 4/4 GIỮ 0; cơ chế lag-ct §2.3 dự đoán đúng cả 4 (mean ct 0,685/0,463/0,242/0,488 s, ngưỡng ≳0,37 s).**
3. **Volkey v2: 8/8 ĐẠT (max 0,163 dB). Kfvol thước P2 4/4 max 0,0291 (chuỗi 3→4) — thước P4 quyết. W1-head spike không tái phát đợt 24 (max 0,1652 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 4/44 (trọn pass a) + trigger (f)-266 VẪN KÍCH HOẠT đợt 13; diff +0,044; probe baseline 60,1 fps giữ nguyên; app 60,1/60,0 fps.**
5. **Postfix: 8/8 SẠCH lần đầu sau 4 đợt bất thường — chuỗi đề xuất 0 → 1.** Ducking khớp tuyệt đối; 1-clip đuôi khớp 286; preview đa-lá aligned 0,0144 dB.
6. **DECODE GO ~21:16Z; W1 0 cửa quan sát được lúc P2 đo, 0 ứng viên — tránh chồng đuôi đạt; reboot giữa đợt 21:29:25Z (volkey run2 chạy lại); số DECODE/W1/yên do T10/parent.**
7. **Gate-check + ghi cùng lệnh mọi lần (bài học F-283-P2-1 áp dụng); tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 287 (kit, xem `paths-loop/phase9-round287-p2.txt`):** `round287-p2/{pan287{a,b,c,d,q1..q7}-results.json, pan287{a,b,c,d,q1..q7}-run.log, analyze287-results.txt, max287-results.txt, warmup287-results.txt, clock287-results.txt, head287-analysis.{py,txt}, volkey287-preview-run{1..8}.json, volkey287-analyze-run{1..8}.txt, volkey287-run{1..8}.out, kfvol287-xcheck-results-run{1..4}.json, kfvol287-analyze-run{1..4}.txt, kfvol287-run{1..4}.out, render287-results.json, render287-run.log, render287-vk-results.json, render287-vk-run.log, render287-kfvol-xcheck-results.json, render287-kfvol-xcheck-run.log, probe287-{rvk,kfvol}.json, raf287-probe-results.json, raf287-probe-run.log, profile287-results.json, profile287-run.log, tsc287.out, verify287-out.txt, ref286/}` + `round287-p2-postfix/{measure287pf-ab-results-run{1..8}.json, render287pf-mix-run{1..8}.log, render287pf-duck-results.json, render287pf-duck-run.log, render287pf-1clip-results.json, render287pf-1clip-run.log, preview287pf-results.json, preview287pf-run.log}`.
