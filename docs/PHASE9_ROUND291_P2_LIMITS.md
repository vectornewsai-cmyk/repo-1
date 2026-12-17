# PHASE9_ROUND291_P2_LIMITS — P2-291 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, khe sau DECODE GO, W1 không thấy marker)

Đợt 291 mở 08:35:51Z 13/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy render gate-check `|| exit 1` MỌI đường marker DECODE/W1 (/tmp + hidden_files + repo-1 + repo-1/round291-t4 + hidden_files/round291-t4 + round291-p3) trong CÙNG lệnh, trước redirect. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 290 (aggregate §8 + §14.2 (i),(q)):** tone ĐẠT max 0,046009 dB bundle Dv4FYc5Y, chuỗi 44, biên 0,008991; VID 0/28 max 0,030162; vid head 4/4 sạch, chuỗi 4/4 0→1, lag-ct đúng 4/4 (mean ct 0,685–0,698); volkey 8/8 max 0,164; kfvol 4/4 hai thước max P2 0,0291/P4 0,0300, chuỗi ≤0,0315 dB 6→7; đồng hồ 44/44 ĐẠT chuẩn (ii), chuỗi chuẩn (ii) 0→1, trigger (f)-266 không kích hoạt sau 15 đợt; postfix 6/8 (run1+run2 nested start_time=0), chuỗi sạch GIỮ 0; W1 0 cửa, DECODE GIỮ 303; (q) parent-290 = 113. Việc P2-291 theo (q): tone bundle Dv4FYc5Y + đồng hồ 44/44 giữ chuẩn (ii) + vid head 4/4 + kfvol + postfix 6/8 đổi phía + gate mọi đường marker.
- **Boot: ĐỔI trước đợt mở — 08:35:06Z / `0fb50db0-77ee-47e0-ba54-75d1565067ac`** (kiểm trực tiếp 08:36Z và 09:49Z, không đổi suốt lúc P2 đo; số thứ tự T01/T2/parent phán). Boot cuối đợt 290 là 60392758 (07:11:12Z).
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (1.863.604 B, md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt, poll 30 s 08:38–09:14Z không đổi tên; pan JSON ghi `bundleName=index-Dv4FYc5Y.js` cả 11 pass; kiểm lại 09:49Z vẫn Dv4FYc5Y. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-291 (P3 thẩm quyền):** marker lên giữa 08:40:42–08:41:12Z (/tmp + hidden_files + repo-1, poll 30 s); **GO: marker dọn giữa 09:13:44–09:14:14Z**. P2 KHÔNG đo/ghi kit/repo trong cửa DECODE (setup/verify 08:37–08:38:02Z trước marker; trong cửa chỉ poll stdout, không ghi file). Đo bắt đầu 09:14:25Z sau GO.
- **W1-291: P2 không thấy marker W1 lần nào** (poll 08:38–09:14Z + gate trước mọi run + watcher flag mọi run nặng; **0 watch-log nào sinh**, /tmp/round291-p2 trống suốt). T4 (thẩm quyền W1) chưa nộp .done lúc P2 đóng 09:49Z — cửa W1 thật hay không do T4/T10/parent phán. **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE đợt này.**
- **Kit:** `hidden_files/round291-p2/` + `round291-p2-postfix/`, copy từ kit 290, dữ kiện 290 → `ref290/` (77 file) + `ref290pf/` (23 file), loại ref289/ref289pf + trace zip, rename digit-safe 290→291 (44 file, sed 33 file code 368 chỗ); `head291-analysis.py` sửa tay nhãn 290 (4/4) + ref290; gate291/watch-flag/wait + GATE_MARKERS mọi script đo đã mang đường round291-t4/round291-p3.
- **Verification kit: KHỚP 6/6** trên dữ kiện 290 thật (08:37–08:38Z, gate CLEAR, trước DECODE; dữ kiện 290 stage dưới tên 291 rồi dọn, khóa r290→r291): (1) analyze tone 0,046 / vid 0,030, dropout thực [0,0,0,0]; (2) max tone 0,046009 / vid 0,030162 khớp từng số; (3) clock 44/44, diff −0,000; (4) volkey run2 v2 max 0,161 (sau copy out/rvk290.wav→rvk291.wav cho verify, render thật ghi đè sau); (5) kfvol run2 W1' v2 +0,0156/−0,0291, W1-head v2 −0,0114/−0,0048; (6) head mean ct 290 = 0,685/0,688/0,698/0,687. Bằng chứng: `round291-p2/verify291-out.txt` (mục 4 lần đầu traceback thiếu rvk291.wav, đã chạy lại mục 4b PASS trong cùng file). `volkey291-gains.json` md5 `ccfe9470…` khớp 290.

## §1. Verdict — ĐO MỚI 291 (parent quyết FINAL ở §14.2-291)

- **Tone: ĐẠT — max 0,047291 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip). Chuỗi đề xuất **44 → 45**. Biên 0,007709 dB (290: 0,008991 — hẹp lại). Tone gồm cửa sổ đầu = 0,047291 dB.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,072160 dB** (pass d, −0,5 R) — cao hơn 290 (0,030162), biên 0,047840 dB. VID gồm đầu = 0,072160 dB.
- **Vid head: 3/4 SẠCH — chuỗi 4/4 đề xuất 1 → 0.** Head a −0,007 / b **−0,060** / c +0,033 / d +0,021 dB (ngưỡng sạch 0,05). Mean ct đầu 0,590/0,379/0,437/0,423 s — pass bẩn b có mean ct thấp nhất (0,379, sát ngưỡng lag-ct ~0,37), 3 pass sạch mean ct ≥0,423; khớp cơ chế lag-ct theo thứ tự, nhưng 4/4 không giữ. Warmup 359/240/234/221 (290: 360 cả 4), load1 đầu pass 0,60/3,08/6,47/7,40 — máy bận khi đo. Dropout thực [0,0,0,0] (thô [0,1,1,0]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,163 dB** (run6). Lag-fit 37–40 ms, residual 0,017–0,063 dB.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0293 dB** (run3 R). Cả 4 ≤0,0315 theo thước P2 — chuỗi ≤0,0315 **7 → 8 theo thước P2** (P4 recon phán thước P4). `probe291-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 28.** Max 0,1632 dB (run2 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 2/44 case ≥0,90×** (290: 44/44) — chỉ pass a 2/4, 10 pass còn lại 0/4; rAF trung bình pass 31,4–53,6 fps, warmup 191–359. **Trigger (f)-266 KÍCH HOẠT LẠI** (2/44 ≤ 5/44) sau 1 đợt không kích hoạt. Diff trung bình +0,050 (min −0,025 / max +0,129). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất 1 → 0 (parent quyết).
- **Probe rAF: 60,1 fps cả idle/loaded** (601/602 frame, gap max 16,8 ms, load1 0,49 lúc 09:47Z). **Profile app: 60,1 idle / 59,9 loaded fps, longtask 0/0** (bundle Dv4FYc5Y, load1 0,46) — máy yên lúc probe/profile, khác hẳn lúc pan (load tới 8,34).
- **Postfix: 7/8 SẠCH — BẤT THƯỜNG TIẾP TỤC, vẫn phía nested.** Run4 **nested240 start_time=0** (flat240 0,978), nested wav/mp4 md5 `5fc2ecd2`/`af1e35a4` ≠ flat `9247185e`/`6318429b` (đúng md5 bất thường của 290); 7 run còn lại byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía, PSNR inf). Chuỗi sạch **GIỮ 0**. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 290); preview đa-lá max |Δ| aligned 0,0158 dB, warmup 324 frame.
- **tsc: exit 0** (09:48Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE.**

## §2. Tone / VID / vid head (render 09:14:25Z; pan a–d 09:14:35–09:18:05Z; q1–q7 09:18:05–09:24:53Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,047291 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,047196 (wav −0,5 L) | 0,60 | 359 |
| b | **0,047291** (mp3 −0,5 L) | 3,08 | 240 |
| c | 0,046124 (mp3 −0,5 R) | 6,47 | 234 |
| d | 0,045218 (wav −0,5 R) | 7,40 | 221 |
Biên tới ngưỡng 0,007709 dB. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,072160 dB, 0/28 ĐẠT
a 0,043852 (+0,5 L) / b 0,049080 (−0,5 L; gồm đầu 0,060382) / c 0,032855 / d **0,072160** (−0,5 R) (max ngoài đầu từng pass). Biên 0,047840 dB.

### §2.3 Vid head — 3/4 SẠCH, chuỗi đề xuất 1→0; b bẩn mean ct thấp nhất
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | −0,007 | 0,590 | 359 |
| b | **−0,060** | 0,379 | 240 |
| c | +0,033 | 0,437 | 234 |
| d | +0,021 | 0,423 | 221 |
Thứ tự mean ct khớp thứ tự sạch/bẩn (b thấp nhất và bẩn; a cao nhất, |head| nhỏ nhất) — cơ chế lag-ct vẫn đúng chiều, nhưng ở vùng ct 0,38–0,44 kết quả không còn 4/4 như đợt máy yên 290 (mean ct ~0,69). Dropout thực **[0,0,0,0]** (thô [0,1,1,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 thước P2 (volkey 09:25:26–09:41:02Z; kfvol 09:41:07–09:42:59Z)
Volkey v2 max từng run: 0,158 / 0,150 / 0,158 / 0,160 / 0,130 / **0,163** / 0,143 / 0,155 dB — **8/8 ĐẠT**. Lag-fit 37–40 ms; residual 0,017–0,063 dB (run5 residual 0,063 cao nhất, max vẫn thấp nhất 0,130). `probe291-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0182/−0,0286; run2 +0,0182/−0,0275; run3 +0,0167/**−0,0293**; run4 +0,0171/−0,0286 — **4/4 ĐẠT, max 0,0293 ≤0,0315, chuỗi P2 7→8**. W1-head v2 max 0,1632 (run2) — **không spike đợt 28**. Ramp R1: +0,1406/−0,0669; +0,1429/−0,0646; +0,1622/−0,0392; +0,1506/−0,0554.

## §4. Đồng hồ — 2/44, trigger (f)-266 kích hoạt lại (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 2/4 | 359 | 53,6 | +0,005 |
| b | 0/4 | 240 | 39,3 | +0,027 |
| c | 0/4 | 234 | 40,7 | +0,044 |
| d | 0/4 | 221 | 37,4 | +0,110 |
| q1 | 0/4 | 208 | 39,2 | +0,073 |
| q2 | 0/4 | 208 | 31,6 | −0,007 |
| q3 | 0/4 | 203 | 32,4 | +0,046 |
| q4 | 0/4 | 191 | 31,7 | +0,058 |
| q5 | 0/4 | 194 | 31,4 | +0,047 |
| q6 | 0/4 | 234 | 34,9 | +0,060 |
| q7 | 0/4 | 206 | 36,7 | +0,082 |
Tổng **2/44**; diff toàn đợt **+0,050** (min −0,025 / max +0,129). Khác hẳn 290 (44/44, rAF 59,2–60,2, warmup 358–361): đợt này load1 đầu pass tới 8,34 (q1), rAF 31–54 fps — khớp cơ chế nhịp rAF theo tải máy từng phiên; probe/profile lúc máy yên (09:47–09:48Z, load1 ~0,5) vẫn ~60 fps. Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (09:47Z, load1 0,49): idle/loaded đều **60,1 fps**, gap max 16,8 ms. Profile app (09:48Z, load1 0,46, Dv4FYc5Y): **60,1 idle / 59,9 loaded, longtask 0/0**.

## §5. Postfix — 7/8 SẠCH, run4 nested start_time=0 (mix1–8 09:43:05–09:45:33Z; duck/1clip/preview 09:46:47–09:47:39Z)
7/8 run flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, PSNR inf). **Run4: nested240 start_time=0, flat240 0,978; nested wav `5fc2ecd2`/mp4 `af1e35a4` ≠ flat; flat240s/nested240s vẫn identical** — bất thường tiếp tục (289: 1/8 phía flat; 290: 2/8 phía nested; 291: 1/8 phía nested, cùng md5 bất thường). **Chuỗi sạch GIỮ 0.** render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0158 dB**; warmup-throwaway 324 frame; raw 2,9163 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 09:14:25Z: RMS khớp 263–290 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker ~08:41:12Z → GO ~09:14:14Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE; marker W1 không thấy lần nào (poll + gate + watcher, 0 watch-log), P2 0 ứng viên** — T4 chưa nộp .done lúc 09:49Z, cửa W1 thật do T4/T10/parent phán. Boot đổi trước đợt mở 08:35:06Z, không đổi trong lúc P2 đo. Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T56, T5, T7, T8, T9 (11 lane; chưa thấy T4). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 290 (§0). Thiếu sót trung thực: (1) **Đồng hồ 2/44, trigger kích hoạt lại; vid head 3/4, chuỗi 4/4 đứt** — cả hai đo trong lúc load1 cao (tới 8,34); probe/profile máy yên vẫn ~60 fps, nhưng số pan là số thật của đợt, không đo lại chọn lọc. (2) **Postfix bất thường 1/8** (nested start_time=0) — chuỗi sạch GIỮ 0. (3) VID max 0,072160 cao hơn 290 (0,030162) dù vẫn ĐẠT. (4) Đo bắt đầu ngay sau DECODE GO khi W1 chưa mở/không thấy marker để kịp FREEZE — gate/watcher đầy đủ, 0 ứng viên; nếu T4 mở cửa W1 sau 09:49Z thì P2 đã đóng trước cửa đó.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head.

## §9. Đề xuất cho đợt 292 (parent quyết FINAL ở §14.2-291)
1. Tone chuỗi **44 → 45** (max 0,047291 bundle Dv4FYc5Y không flip, biên 0,007709).
2. VID 0,072160 (0/28). Vid head 3/4 (b −0,060), chuỗi **1 → 0**; lag-ct đúng chiều (mean ct b 0,379 thấp nhất).
3. Volkey 8/8 max 0,163. Kfvol thước P2 4/4 max 0,0293, chuỗi ≤0,0315 **7 → 8 theo P2**. W1-head không spike đợt 28.
4. Đồng hồ **2/44, trigger (f)-266 kích hoạt lại**, chuỗi chuẩn (ii) **1 → 0**; diff +0,050; probe/app ~60 fps lúc máy yên.
5. Postfix **7/8, chuỗi GIỮ 0** (run4 nested start_time=0).
6. **W1: P2 0 ứng viên, không thấy marker — gate mọi marker giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 291:** `round291-p2/{pan291{a,b,c,d,q1..q7}-results.json + -run.log, analyze291-results.txt, max291-results.txt, clock291-results.txt, head291-analysis.{py,txt}, warmup291-results.txt, volkey291-preview-run{1..8}.json, volkey291-analyze-run{1..8}.txt, volkey291-run{1..8}.out, kfvol291-xcheck-results-run{1..4}.json, kfvol291-analyze-run{1..4}.txt, kfvol291-run{1..4}.out, render291{-vk,-kfvol-xcheck}-results.json + -run.log, probe291-{rvk,kfvol}.json, raf291-probe-results.json + -run.log, profile291-results.json + -run.log, tsc291.out, verify291-out.txt, ref290/}` + `round291-p2-postfix/{measure291pf-ab-results-run{1..8}.json, measure291pf-ab-results.json, render291pf-mix-run{1..8}.log, render291pf-duck-results.json + -run.log, render291pf-1clip-results.json + -run.log, preview291pf-results.json + -run.log}`.
