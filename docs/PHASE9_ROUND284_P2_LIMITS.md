# PHASE9_ROUND284_P2_LIMITS — P2-284 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle DXaPSjKo, khe sau DECODE GO)

Đợt 284 mở 11:35:51Z 12/12/2026 (18:35:51 +07); FREEZE ~13:35:51Z; hạn cứng 14:35:51Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; **mọi lần ghi đều gate-check `|| exit 1` trong CÙNG lệnh** (bài học F-283-P2-1) — kể cả lần ghi LIMITS/paths/.done này.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 283 (aggregate `docs/PHASE9_ROUND283_LIMITS.md` §14.2 (i),(o),(q) + P2-283 LIMITS):** tone ĐẠT max 0,047589 dB bundle DXaPSjKo, chuỗi 36→37; VID 0/28 max 0,044882; vid head 4/4 SẠCH max |head| 0,039407, chuỗi 0→1; volkey v2 8/8 max 0,162; kfvol chuỗi ≤0,0315 dB GIỮ 0 theo thước chặt P4 (run3 0,0317); đồng hồ 1/44, trigger (f)-266 kích hoạt đợt 9; postfix run3 nested bất thường 7/8 sạch, chuỗi 18→0; W1 F-283-P2-1 TÍNH (gate-check tách lệnh ghi); (q) parent-283 = 99, bàn giao P2-284: tone bundle DXaPSjKo + đồng hồ trigger + vid head 4/4 + kfvol thước quyết + postfix run3 + gate-check/ghi cùng lệnh.
- **Boot: KHÔNG đổi suốt đợt** — uptime -s 11:33:29Z, boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1` (khả năng #279/reboot #98 theo brief; số thứ tự do T01/T2/parent phán), kiểm lúc mở, trong poll DECODE, và lúc đóng.
- **Bundle: `index-DXaPSjKo.js` (md5 `d756f41b60a599b2ae99c1e1791aceb3`) KHÔNG ĐỔI suốt đợt** — kiểm lúc mở/sau đo; pan JSON ghi `bundleName=index-DXaPSjKo.js` cả 11 pass; profile cùng bundle/md5. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-284 (P3 là thẩm quyền):** marker lên giữa 11:43:30–11:44:00Z (poll 30 s thấy 11:44:00Z, marker ở hidden_files + repo-1), **GO: marker dọn giữa 12:20:01–12:20:31Z** (poll thấy vắng 12:20:31Z). **P2 KHÔNG đo/ghi kit/repo trong cửa DECODE; 0 file P2 trong cửa** (setup/verify 11:36–11:38Z trước marker; trong cửa chỉ poll stdout, không ghi file).
- **W1-284: ba cửa, chồng đuôi 2 run postfix của P2 (tự khai §7).** Gate CLEAR trước từng run; watcher `*-watch.log`: 2 file (mix3, mix7). Cửa 1: marker thấy 12:50:20,682Z giữa mix3 (bắt đầu 12:50:12Z, gate CLEAR lúc bắt đầu), đóng giữa 12:54:09–12:54:39Z. Cửa 2: marker thấy 12:55:44,219Z giữa mix7 (bắt đầu 12:55:36Z), đóng giữa 12:59:30–13:00:00Z. Cửa 3: mở ~13:00:10Z ngay sau gate CLEAR 13:00:10Z của mix8-attempt1 (log redirect tạo file, script guarded exit 2, không render), đóng giữa 13:03:35–13:03:55Z. T4/parent phán W1/yên + các ứng viên tự khai này.
- **Kit:** `hidden_files/round284-p2/` + `round284-p2-postfix/`, copy từ kit 283 (loại ref282/ref282pf + trace zip cũ), dữ kiện 283 chuyển vào `ref283/` (81 file) + `ref283pf/` (23 file), rename digit-safe 283→284 (42 file rename, sed 33 file code 333 chỗ; 0 file code còn "283" ngoài ref283 — kiểm grep; `head284-analysis.py` sửa tay ref282→ref283). `gate284.sh` 10 đường marker. `volkey284-gains.json` copy từ ref283 (md5 `ccfe9470…` khớp; audioEngine không đổi nên bảng gain xác định).
- **Verification kit: KHỚP 6/6** trên dữ kiện 283 thật (chạy 11:37–11:38Z, gate CLEAR, trước DECODE; dữ kiện 283 stage dưới tên 284 rồi dọn, khóa r283→r284, `out/rvk283.wav` copy → `rvk284.wav`): (1) analyze tone 0,048 / vid 0,045, dropout thực [0,0,0,0]; (2) max tone 0,047589 / vid 0,044882 gồm cửa sổ đầu; (3) warmup/clock 1/44, diff +0,028 (min −0,041 / max +0,123); (4) volkey run2 v2 max 0,146; (5) kfvol run2 W1' v2 +0,0194/−0,0267, W1-head v2 −0,0160/−0,0043. Bằng chứng: `round284-p2/verify284-out.txt` 36.410 B, 6 section, 0 traceback.
- **Kỷ luật gate: gate-check `|| exit 1` trong CÙNG lệnh với mọi lần ghi/chạy** — setup/verify (11:36–11:38Z, trước DECODE), render + 11 pan + analyze/max/warmup/clock/head + render-vk/kfvol/probe + volkey ×8 + kfvol ×4 + postfix ×8/duck/1clip/preview + probe/profile/tsc (12:20–13:06Z, sau GO) đều kiểm gate trước từng run trong cùng lệnh + copy kết quả ngay sau mỗi run (copy bị gate chặn khi W1 mở giữa mix3/mix7 — hoãn tới sau khi W1 đóng, JSON thật khôi phục từ stdout log guarded). Lần ghi LIMITS + paths + .done cũng gate-check cùng lệnh.

## §1. Verdict — ĐO MỚI 284 (parent quyết FINAL ở §14.2-284)

- **Tone: ĐẠT — max 0,049347 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle DXaPSjKo. Chuỗi đề xuất **37 → 38**. Biên tới ngưỡng 0,005653 dB (283: 0,007411 — hẹp lại). Tone gồm cửa sổ đầu = 0,049347 dB (không đổi).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,067627 dB** (pass b, +0,5 L) — cao hơn 283 (0,044882) 0,022745 dB, biên tới giới hạn 0,052 dB.
- **Vid head: 4/4 SẠCH lần thứ hai liên tiếp, max |head| 0,043846 dB** (a +0,043846 / b +0,021383 / c +0,005973 / d +0,022642; ngưỡng sạch 0,05 dB), chuỗi đề xuất **1 → 2**. Mean ct cửa sổ đầu 0,397–0,455 s (đều trên ngưỡng thực nghiệm ≳0,37 s) — cơ chế lag-ct tiếp tục khớp. VID gồm cửa sổ đầu = 0,067627 dB (không đổi).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,165 dB** (run2) — cao hơn max 283 (0,162) 0,003 dB. Lag-fit 37–39 ms.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0308 dB** (run4 R). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **0 → 1 theo thước P2** (run tệ nhất cách bar 0,0007 dB). **Thước P4 recon quyết chuỗi theo tiền lệ thước chặt (i)-283** — P2 ghi thước P2, parent phán FINAL khi có recon P4-284. `probe284-kfvol.json` thật: start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 21.** Max 0,1662 dB (run3 v2, thước P2), xa ngưỡng spike 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (283: 1/44; 282/281: 0/44), **trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)** — đợt thứ 10 liên tiếp trong vùng trigger. rAF trung bình từng pass 30,7–49,0 fps; warmup 174–330 frame, 2/11 pass ≥300. Diff trung bình +0,055 (min −0,020 / max +0,120). Chuẩn (ii) GIỮ NGUYÊN. Xem §4.
- **Probe rAF idle-vs-loaded: 60,1 fps cả hai** (idle 601 frame/10,000 s, loaded 602/10,016 s, gap max 16,8 ms cả hai, load1 0,88) — khớp baseline, không cap headless.
- **Profile app: 60,1 fps idle (0 longtask) / 60,0 fps loaded (0 longtask, gap max 33,3 ms), load1 0,58, bundle DXaPSjKo** — app không nặng; nhịp rAF thấp trong pan không do app.
- **Postfix: KHÔNG SẠCH ×4 — 6/8 run AB byte-identical, run3 + run5 bất thường.** Run1/2/4/6/7/8 flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0` — khớp 269–283), start_time 0,978, PSNR inf. **Run3 (12:50:12Z): flat240 wav md5 `5fc2ecd2` ≠ nested, flat240 mp4 `af1e35a4`, start_time flat240 = 0** (nested + cả hai bản s sạch) — bất thường đổi phía so với run3-283 (nested). **Run5 (12:55:09Z): nested240 wav `5fc2ecd2`, start_time nested240 = 0** (flat + bản s sạch) — y hệt dạng 283. Tỉ lệ bất thường 2/8 run đợt này (283: 1/8). Chuỗi sạch **GIỮ 0** (đã về 0 ở 283). Ducking M1 −1,2185/−1,2381 dB (khớp tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,70/−31,76 (khớp 283 từng số); preview đa-lá max |Δ| aligned 0,0134 dB, warmup-throwaway 327 frame.
- **tsc: exit 0** lúc 13:06:24Z (từ `apps/web`, bundle DXaPSjKo).
- **P2 tự khai ứng viên W1: mix3 + mix7 render chồng đuôi cửa W1 1/2 (marker mở giữa run, gate CLEAR lúc bắt đầu; JSON guarded in stdout nhưng render `out/` + shell log vẫn ghi trong cửa) + mix8-attempt1 log tạo đúng lúc cửa 3 mở (xem §0/§7); 0 file kit/repo trong cửa DECODE.**

## §2. Tone / VID / vid head (pan a–d 12:20:59–12:24:41Z; q1–q7 12:24:44–12:31:21Z; UI PASS mọi pass, bundle DXaPSjKo)

### §2.1 Tone — max 0,049347 dB, 0/56 ĐẠT

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) |
|---|---|---|---|---|
| a | 0,048971 | mp3 −0,5 R | 1,94 | 275 |
| b | 0,045639 | mp3 −0,5 L | 3,13 | 330 |
| c | 0,047170 | mp3 −0,5 L | 3,14 | 295 |
| d | **0,049347** | wav −0,5 L | 3,06 | 174 |

- Max toàn đợt **0,049347 dB** (pass d). Cụm 4 pass 0,0456–0,0493. Biên tới ngưỡng 0,055 dB là **0,005653 dB**; dưới điều kiện đo sâu >0,053 dB nên không đo sâu gain smoothing theo luật đứng.
- Input RMS wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,067627 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 |
|---|---|---|---|
| a | 0,061775 | −0,5 R | 1,94 |
| b | **0,067627** | +0,5 L | 3,13 |
| c | 0,041704 | −0,5 R | 3,14 |
| d | 0,051556 | −0,5 R | 3,06 |

- Cao hơn 283 (0,044882); biên tới giới hạn 0,052 dB. VID gồm cửa sổ đầu = 0,067627 dB (không đổi — head sạch cả 4, xem §2.3).

### §2.3 Vid head — 4/4 SẠCH lần hai, chuỗi đề xuất 1 → 2

| pass | head (dB) | load1 | warmup | mean ct trong cửa sổ đầu (s) |
|---|---|---|---|---|
| a | +0,043846 | 1,94 | 275 | 0,397 |
| b | +0,021383 | 3,13 | 330 | 0,455 |
| c | +0,005973 | 3,14 | 295 | 0,403 |
| d | +0,022642 | 3,06 | 174 | 0,399 |

- Max |head| **0,043846 dB** (pass a) — cả 4 dưới ngưỡng sạch 0,05 dB, chuỗi đề xuất **1 → 2**.
- **Cơ chế lag-ct tiếp tục khớp** (`head284-analysis.py/.txt`, so 283 vs 284): mean ct cửa sổ đầu 284 = 0,397/0,455/0,403/0,399 s — cả 4 trên ngưỡng thực nghiệm ≳0,37 s → cả 4 sạch. Chuẩn đo giữ nguyên, parent quyết có ghi nhận cơ chế vào chuẩn hay không.
- Dropout thực **[0,0,0,0]** (thô [1,0,0,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 thước P2 (volkey 12:31:59–12:47:28Z; kfvol 12:47:34–12:49:40Z; bundle DXaPSjKo, gate CLEAR trước mỗi run, 0 watch-log)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,165 dB

| run | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) |
|---|---|---|---|---|---|
| 1 | 3.833 | 121,8 | 0,158 | 38 | 0,059 |
| 2 | 3.939 | 163,5 | **0,165** | 37 | 0,029 |
| 3 | 3.845 | 267,9 | 0,153 | 38 | 0,023 |
| 4 | 5.077 | 74,6 | 0,141 | 39 | 0,039 |
| 5 | 4.487 | 29,8 | 0,161 | 37 | 0,019 |
| 6 | 5.128 | 88,6 | 0,150 | 39 | 0,030 |
| 7 | 5.401 | 30,4 | 0,161 | 37 | — |
| 8 | 4.782 | 73,9 | 0,162 | 37 | 0,019 |

- Max v2 **0,165 dB** (run2) — **8/8 ĐẠT**. Lag-fit 37–39 ms.
- `probe284-rvk.json` thật: start_time 0,0 (ffprobe `out/rvk284.mp4`).

### §3.2 Kfvol / W1' — 4/4 thước P2 (max 0,0308) — thước P4 quyết chuỗi

| run | W1' [0,4, 0,8) v2 thước P2 (dB) | W1-head [0,2, 0,4) v2 thước P2 (dB) |
|---|---|---|
| 1 | +0,0201 / −0,0261 | +0,0167 / +0,0231 |
| 2 | +0,0185 / −0,0294 | −0,1126 / −0,0952 |
| 3 | +0,0180 / −0,0244 | −0,1647 / −0,1662 |
| 4 | +0,0163 / −0,0308 | +0,0056 / +0,0136 |

- **W1' max thước P2 0,0308 dB (run4 R) — 4/4 ĐẠT** (ngưỡng 0,049, biên 0,0182). Cả 4 run ≤0,0315 dB theo thước P2 — chuỗi ≤0,0315 dB **0 → 1 theo thước P2** (run tệ nhất cách bar 0,0007 dB); **thước chặt P4 quyết FINAL theo tiền lệ (i)-283**, parent phán khi có recon P4-284.
- **W1-head: KHÔNG spike ≥0,4 dB đợt thứ 21.** Max 0,1662 dB (run3, thước P2).
- Ramp R1 (chẩn đoán): run1 −0,0158/−0,2092; run2 +0,0363/−0,1687; run3 +0,0799/−0,1222; run4 +0,1064/−0,1002.
- `probe284-kfvol.json` thật: start_time 0,0.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 0/44 case ≥0,90×, TRIGGER (f)-266 VẪN KÍCH HOẠT đợt 10 (pan a–d + q1–q7, 12:20:59–12:31:21Z, UI PASS mọi pass)

| pass | case ≥0,90× | warmup | rAF trung bình (fps) | diff trung bình |
|---|---|---|---|---|
| a | 0/4 | 275 | 45,8 | +0,071 |
| b | 0/4 | 330 | 49,0 | +0,049 |
| c | 0/4 | 295 | 47,8 | +0,089 |
| d | 0/4 | 174 | 39,2 | −0,014 |
| q1 | 0/4 | 191 | 32,7 | +0,040 |
| q2 | 0/4 | 179 | 30,7 | +0,063 |
| q3 | 0/4 | 218 | 36,7 | +0,049 |
| q4 | 0/4 | 277 | 48,5 | +0,045 |
| q5 | 0/4 | 219 | 41,0 | +0,087 |
| q6 | 0/4 | 327 | 42,3 | +0,075 |
| q7 | 0/4 | 214 | 35,3 | +0,048 |

- **Tổng 0/44 case ≥0,90×** — **trigger (f)-266 VẪN KÍCH HOẠT (0/44 ≤ 5/44)**, đợt thứ 10 liên tiếp trong vùng trigger. Chuẩn (ii) GIỮ NGUYÊN, chuỗi GIỮ 0.
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4:** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,055**, min −0,020 / max +0,120 (283: +0,028). Chi tiết từng case trong `clock284-results.txt`.
- **Kết luận:** đồng hồ = nhịp rAF từng phiên. App không nặng (§4.1/§4.2). P2 không tự đổi chuẩn.

### §4.1 Probe rAF idle-vs-loaded — 60,1 fps cả hai, KHỚP baseline (13:05:00–13:05:22Z, load1 0,88)

- Idle 601 frame/10,000 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 602/10,016 s = **60,1 fps** (max 16,8 ms) — khớp baseline. Không cap headless, không bóp do tải media.

### §4.2 Profile app — 60,1/60,0 fps, 0 longtask (13:05:23–13:05:59Z, load1 0,58, bundle DXaPSjKo)

- **60,1 fps** idle (721 frame/12,000 s, 0 longtask, gap max 16,8 ms); loaded 722 frame/12,034 s = **60,0 fps**, 0 longtask, gap max 33,3 ms, p99 16,8 ms. Tái xác nhận: nhịp rAF thấp trong pan không do app nặng.

## §5. Postfix — 6/8 SẠCH, run3 flat + run5 nested bất thường + ducking + 1-clip + preview đa-lá (mix1–mix8 12:49:44–13:04:21Z, ngắt bởi 3 cửa W1; duck/1clip/preview 13:04:21–13:04:58Z)

- **AB flat240/nested240: 6/8 run byte-identical** (run1/2/4/6/7/8: wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0` — khớp 269–283; start_time 0,978 cả hai; PSNR inf). **Run3 (bắt đầu 12:50:12Z) KHÔNG identical phía flat:** flat240.wav md5 `5fc2ecd2e94e5dee6ff5672632334924`, flat240.mp4 `af1e35a4b65b7ceb0804aa6dfafd9183`, start_time flat240 = **0**; nested240 + flat240s/nested240s sạch. **Run5 (bắt đầu 12:55:09Z) KHÔNG identical phía nested:** nested240.wav `5fc2ecd2…`, start_time nested240 = **0**; flat240 + bản s sạch. Hash bất thường `5fc2ecd2`/`af1e35a4` trùng từng byte với bất thường run3-283 — cùng một dạng lỗi start_time=0, phía nào cũng dính được. Tỉ lệ 2/8 run (283: 1/8). **Chuỗi sạch GIỮ 0.** Gate CLEAR trước từng lần, copy results → runN ngay sau mỗi lần (run3/run7 copy hoãn qua W1, JSON khôi phục từ stdout log guarded — kiểm startedZ/md5 từng run). Watch-log: mix3 + mix7 (W1 mở giữa run, §7).
- **Ducking M1 −1,2185/−1,2381 dB** (duck240 −25,297/−25,320 vs off −24,079/−24,082 — khớp tuyệt đối 269–283); M0 0,0000.
- **1-clip:** đuôi **[5,50, 5,75) L −31,70 / R −31,76** (khớp 283 từng số); [5,75–6,00) null.
- **Preview đa-lá (bundle DXaPSjKo):** max |Δ| aligned **0,0134 dB** (283: 0,0138); warmup-throwaway 327 frame; raw max 2,9161 dB (chưa aligned — không phải verdict).

## §6. Render đối chiếu 6-spec + tsc

- Render 12:20:44–12:20:56Z (gate CLEAR): RMS khớp 263–283 — pm1/p0/p0.5/p1/vid-p−0,5 như 283 (p0 L −27,11 / R −27,13; p0.5 L −35,48 / R −27,78; p1 R −27,12; vid-p−0,5 L −33,84 / R −41,56). Render đối chiếu byte-identical tiếp (`render.js` `fac778ec` không đổi).
- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 13:06:24Z.**

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (lúc P2 đóng)

- **DECODE-284 (P3):** marker lên giữa 11:43:30–11:44:00Z, GO giữa 12:20:01–12:20:31Z. Số DECODE F do T10/parent tổng hợp. **P2: 0 file kit/repo trong cửa DECODE.**
- **W1-284 (T4): ba cửa — (1) ~12:50:20–~12:54:24Z, (2) ~12:55:44–~12:59:45Z, (3) ~13:00:10–~13:03:45Z** (mốc P2 là khoảng poll/watcher, T4 thẩm quyền). **TỰ KHAI ỨNG VIÊN W1:** (a) mix3 render (12:50:12–12:50:34Z) chồng cửa 1 từ 12:50:20,682Z — gate CLEAR lúc bắt đầu, JSON guarded in stdout (không ghi file), nhưng render ghi `out/` + shell log tiếp tục trong cửa; (b) mix7 render (12:55:36–12:55:56Z) chồng cửa 2 từ 12:55:44,219Z — cùng dạng; (c) mix8-attempt1 log file tạo 13:00:11Z đúng lúc cửa 3 mở (gate CLEAR 13:00:10Z trong cùng lệnh, script guarded exit 2, không render). Copy kết quả run3/run7 bị gate chặn và hoãn tới sau W1 đóng. P2 không tự phán W1/yên.
- **Reboot: 0 lần trong đợt** — boot 397c96f1… (11:33:29Z) giữ tới lúc đóng; số thứ tự do T01/T2/parent phán.
- **Đã nộp .done lúc P2 đóng:** P1, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (11 lane). Chưa thấy .done: T4, T10 (closer). P2 không phán thay các luồng khác.

## §8. Verification + thiếu sót

- **Verification kit KHỚP 6/6** trên dữ kiện 283 thật (§0) — `verify284-out.txt` 36.410 B.
- **Thiếu sót trung thực:** (1) **Postfix bất thường 2/8 run** (run3 flat + run5 nested, start_time=0, hash trùng dạng 283) — chuỗi GIỮ 0, nguyên nhân chưa xác minh (render.js không đổi, bản s + phía còn lại sạch ngay trong cùng run). (2) Đồng hồ 0/44, trigger (f)-266 vẫn kích hoạt đợt 10. (3) Kfvol thước P2 4/4 max 0,0308 cách bar 0,0007 dB — thước P4 quyết chuỗi. (4) 3 ứng viên W1 tự khai §7 (marker mở giữa run postfix, không phải gate tách lệnh như F-283-P2-1).
- **Không làm theo luật đứng:** không PUSH (stage-only), không release/tag, không binary trong batch; không viết §14.2 aggregate, không sửa MEMORY.md; không đổi chuẩn đồng hồ (ii) hay chuẩn vid head; không sửa code sản phẩm (chỉ kit).

## §9. Đề xuất cho đợt 285 (parent quyết FINAL ở §14.2-284)

1. **Tone: chuỗi 37 → 38** (ĐẠT 0/56, max 0,049347 dB bundle DXaPSjKo, biên 0,005653 dB).
2. **VID: 0,067627 dB (0/28 ĐẠT, biên 0,052 dB). Vid head 4/4 SẠCH lần hai, max |head| 0,043846 — chuỗi đề xuất 1 → 2; cơ chế lag-ct §2.3 (mean ct 0,397–0,455 s).**
3. **Volkey v2: 8/8 ĐẠT (max 0,165 dB). Kfvol thước P2 4/4 max 0,0308 (chuỗi 0→1) — thước P4 quyết. W1-head spike không tái phát đợt 21 (max 0,1662 dB).**
4. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 0/44 + trigger (f)-266 VẪN KÍCH HOẠT đợt 10; diff +0,055; probe baseline 60,1 fps giữ nguyên; app 60,1/60,0 fps.**
5. **Postfix: 6/8 SẠCH, run3 flat + run5 nested bất thường start_time=0 (2/8, hash trùng dạng 283) — chuỗi GIỮ 0.** Ducking khớp tuyệt đối; 1-clip đuôi khớp 283; preview đa-lá aligned 0,0134 dB.
6. **DECODE GO ~12:20Z; W1 ba cửa chồng đuôi mix3/mix7 + mix8-attempt1 — 3 ứng viên tự khai §7, số DECODE/W1/yên do T10/parent.**
7. **Gate-check + ghi cùng lệnh mọi lần (bài học F-283-P2-1 áp dụng); tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 284 (kit, xem `paths-loop/phase9-round284-p2.txt`):** `round284-p2/{pan284{a,b,c,d,q1..q7}-results.json, pan284*-run.log, analyze284-results.txt, max284-results.txt, warmup284-results.txt, clock284-results.txt, head284-analysis.{py,txt}, volkey284-preview-run{1..8}.json, volkey284-analyze-run{1..8}.txt, volkey284-run{1..8}.out, kfvol284-xcheck-results-run{1..4}.json, kfvol284-analyze-run{1..4}.txt, kfvol284-run{1..4}.out, render284-results.json, render284-vk-results.json, render284-kfvol-xcheck-results.json, probe284-{rvk,kfvol}.json, raf284-probe-results.json, profile284-results.json, verify284-out.txt, ref283/}` + `round284-p2-postfix/{measure284pf-ab-results-run{1..8}.json, render284pf-mix-run{1..8}.log, postfix284-mix{3,7}-watch.log, render284pf-duck-results.json, render284pf-1clip-results.json, preview284pf-results.json}`.
