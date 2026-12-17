# PHASE9_ROUND294_P2_LIMITS — P2-294 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, đo sau DECODE GO, W1 mở 3 cửa giữa postfix)

Đợt 294 mở 17:35:51Z 13/12/2026 (00:35:51 +07 14/12); FREEZE 19:35Z; hạn cứng 20:35Z.
Nộp: LIMITS chốt trước FREEZE; .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường: repo-1/hidden_files//tmp × {DECODE,W1}×{ACTIVE,MEASURING} + repo-1/hidden_files + hidden_files/round294-t4 + repo-1/round294-t4 + hidden_files/round294-p3) trong CÙNG lệnh, trước redirect. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 293 (§14.2 (i),(q)):** tone ĐẠT max 0,051440 dB bundle Dv4FYc5Y, chuỗi 47, biên 0,003560; VID 0/28 max 0,068724; vid head 2/4, chuỗi 4/4 GIỮ 0, mean ct 0,285/0,491/0,384/0,331; volkey 8/8 max 0,160; kfvol thước P2 4/4 max 0,0314 nhưng thước chặt P4 3/4 max 0,0342 → chuỗi ≤0,0315 dB parent phán **9 → 0**; đồng hồ 2/44, trigger (f)-266 kích hoạt tiếp đợt ba, chuỗi chuẩn (ii) GIỮ 0; postfix 8/8 SẠCH, chuỗi sạch 0 → 1; DECODE GIỮ 303; W1 2 cửa 0 vi phạm, chuỗi 0-vi-phạm 0 → 1; (q) parent-293 = 119. Việc P2-294 theo (q): tone bundle Dv4FYc5Y biên hẹp 0,003560 theo dõi sát + đồng hồ 2/44 trigger kích hoạt + vid head 2/4 + kfvol thước chặt + postfix 8/8 + gate mọi đường marker.
- **Boot: ĐỔI ngay trước đợt mở — 17:35:05Z / `d67b0731-22cb-4518-9e6b-0ed344bd6fcf`** (46 s trước khi đợt mở, kiểm trực tiếp 17:36Z); **reboot GIỮA đợt 18:00:21Z sang `2f5e76e4-e24c-4dfe-9fa9-439bab7fa5c9`** trong cửa DECODE (kiểm trực tiếp 18:01Z + 19:10Z, không đổi nữa trong lúc P2 đo; số thứ tự T01/T2/parent phán).
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt: kiểm 17:36Z, poll DECODE, pan JSON `bundleName=index-Dv4FYc5Y.js` cả 11 pass, kiểm lại 19:10Z vẫn cùng tên/md5. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-294 (P3 thẩm quyền):** marker DECODE-MEASURING (repo-1 + hidden_files + /tmp) lên giữa 17:41:53–17:42:23Z (poll 30 s), mtime repo/hidden 17:45:16Z; reboot 18:00:21Z giết poll của P2, marker repo/hidden còn, /tmp WIPE, /tmp marker được đặt lại giữa 18:01:28–18:01:58Z (P3 resume); **GO: marker dọn giữa 18:20:28–18:20:58Z, xác nhận sạch 3 poll 18:21:58Z**. P2 KHÔNG đo/ghi kit/repo trong cửa DECODE (setup/verify 17:37–17:38:46Z trước marker; trong cửa chỉ poll stdout, không redirect file). Đo bắt đầu 18:22:05Z sau GO. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify294-out.txt ghi xong 17:38:28Z, dọn staged 17:38:46Z, trước marker ~3 phút).
- **W1-294: 3 cửa thật quan sát được, 1 ỨNG VIÊN tự khai (postfix mix2 attempt1).** Cửa 1 mở giữa 18:52:24–18:52:28Z, dọn giữa 18:55:55–18:56:15Z; cửa 2 mở giữa 18:56:55–18:57:00Z, dọn giữa 19:00:27–19:00:47Z; cửa 3 mở giữa 19:01:07–19:01:27Z, dọn giữa 19:05:07–19:05:27Z (marker W1-ACTIVE 5 đường: repo-1 + hidden_files + /tmp + repo-1/hidden_files + hidden_files/round294-t4; poll 20 s, stdout only). **Ứng viên: postfix mix2 attempt1** — gate CLEAR 18:52:24Z rồi mới chạy, stdout redirect `round294-p2-postfix/render294pf-mix-run2.log` mở TRƯỚC khi marker lên, mtime cuối 18:52:28,219Z; script tự chặn nested240 (status=3 GATE-BLOCKED, exit=2, log ghi rõ "output có thể rơi vào cửa" cho flat240 render ngay trước đó); watcher ghi `/tmp/round294-p2/postfix294-mix2-watch.log` (472 B, đúng thiết kế /tmp). P2 dừng mọi ghi suốt 3 cửa, chỉ poll stdout; mix2 đo lại sau khi W1 dọn hẳn (19:06:31Z) và tính vào 8/8 ở §5, attempt1 bị chặn KHÔNG tính. **P2 tự khai: 1 ứng viên W1 (mix2 attempt1, process mở trước marker — caveat flush/output hay F do T4/T10/parent phán), 0 ứng viên DECODE.** Ngoài watch-log mix2, 0 watch-log nào khác sinh (/tmp/round294-p2 chỉ có file đó).
- **Kit:** `hidden_files/round294-p2/` + `round294-p2-postfix/`, copy từ kit 293, dữ kiện 293 → `ref293/` (77 file) + `ref293pf/` (23 file), loại ref292/ref292pf + trace zip, rename digit-safe 293→294 (44 file, sed 33 file code 368 chỗ); `head294-analysis.py` sửa tay nhãn 293 (2/4) + ref293; GATE_MARKERS mọi script đo + gate294.sh + watch-flag294 vá đủ 26 đường marker (gồm DECODE-ACTIVE/W1-MEASURING mà kit 293 thiếu).
- **Verification kit: KHỚP 6/6** trên dữ kiện 293 thật (17:38:28Z, gate CLEAR, trước DECODE; dữ kiện 293 stage dưới tên 294 rồi dọn 17:38:46Z, khóa render r293→r294): (1) analyze tone 0,051 / vid 0,069, dropout thực [0,0,0,0] (thô [0,2,1,1]); (2) max tone 0,051440 / vid 0,068724 khớp từng số; (3) clock 2/44, diff +0,041; (4) volkey run2 v2 max 0,139; (5) kfvol run2 W1' v2 +0,0236/−0,0274; (6) head mean ct 293 = 0,285/0,491/0,384/0,331. Bằng chứng: `round294-p2/verify294-out.txt`. `volkey294-gains.json` md5 `ccfe9470…` khớp 293.

## §1. Verdict — ĐO MỚI 294 (parent quyết FINAL ở §14.2-294)

- **Tone: ĐẠT — max 0,049566 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip). Chuỗi đề xuất **47 → 48**. Biên 0,005434 dB (293: 0,003560 — nới lại, không còn hẹp nhất; max ở pass a load1 1,05). Tone gồm cửa sổ đầu = 0,049566 dB.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,072904 dB** (pass a, −0,5 R, delta −0,072904) — cao hơn 293 (0,068724), biên 0,047096 dB. VID gồm đầu = 0,093039 dB (pass d cửa sổ đầu, vẫn dưới 0,12 — 0/32 vượt gồm đầu).
- **Vid head: 3/4 SẠCH — chuỗi 4/4 GIỮ 0.** Head a **−0,035** / b **+0,031** / c **−0,005** / d **−0,093** dB (ngưỡng sạch 0,05). Mean ct đầu 0,368/0,468/0,376/0,331 s — pass bẩn duy nhất d có mean ct thấp nhất, khớp cơ chế lag-ct theo thứ tự. Tốt hơn 293 (2/4) nhưng chưa 4/4. Warmup 186/211/217/196 (293: 355/244/205/202), load1 đầu pass 1,05/0,43/0,19/8,27. Dropout thực [0,0,0,0] (thô [1,0,1,1]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,161 dB** (run5 + run8). Lag-fit 37–40 ms, residual 0,018–0,048 dB.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0291 dB** (run1 R). Cả 4 ≤0,0315 theo thước P2 — chuỗi ≤0,0315 **0 → 1 theo thước P2** (chuỗi đã về 0 ở 293 theo thước chặt P4; P4 recon phán thước chặt đợt này). `probe294-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 31.** Max 0,1722 dB (run2 v2), xa ngưỡng 0,4 dB, cao hơn 293 (0,1146).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (293: 2/44) — cả 11 pass 0/4; rAF trung bình pass 31,9–41,5 fps, warmup 175–234. **Trigger (f)-266 KÍCH HOẠT TIẾP** (0/44 ≤ 5/44) đợt thứ tư liên tiếp. Diff trung bình +0,041 (min −0,024 / max +0,118). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 60,1 fps idle / 60,1 fps loaded** (601/602 frame, gap max 16,8/16,8 ms, load1 1,41 lúc 19:09Z). **Profile app: 60,1 idle / 60,1 loaded fps, longtask 0/0** (bundle Dv4FYc5Y, load1 1,15).
- **Postfix: 8/8 SẠCH — bất thường KHÔNG tái phát đợt hai liên tiếp.** Cả 8 run tính (mix1 + mix2 đo lại sau W1 + mix3–8) flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía, PSNR inf). Chuỗi sạch đề xuất **1 → 2**. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 293); preview đa-lá max |Δ| aligned 0,0140 dB, warmup 327 frame. Attempt mix2 đầu bị W1 chặn giữa chừng, không tính (xem §0/§5).
- **tsc: exit 0** (19:10Z, từ `apps/web`).
- **P2 tự khai: 1 ứng viên W1 (postfix mix2 attempt1, §0), 0 ứng viên DECODE.**

## §2. Tone / VID / vid head (render 18:22:05Z; pan a–d 18:22:43–18:26:44Z; q1–q7 18:26:50–18:33:54Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,049566 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **0,049566** (mp3 −0,5 R) | 1,05 | 186 |
| b | 0,046286 (mp3 −0,5 L) | 0,43 | 211 |
| c | 0,048060 (mp3 −0,5 L) | 0,19 | 217 |
| d | 0,047349 (mp3 −0,5 L) | 8,27 | 196 |
Biên tới ngưỡng 0,005434 dB — nới lại từ 0,003560 của 293; số là số thật của đợt, không đo lại chọn lọc. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,072904 dB, 0/28 ĐẠT
a **0,072904** (−0,5 R; gồm đầu 0,072904) / b 0,061670 (−0,5 L; gồm đầu 0,061670) / c 0,052330 (+0,0 R; gồm đầu 0,052330) / d 0,064973 (+0,5 L; gồm đầu 0,093039) (max ngoài đầu từng pass). Biên 0,047096 dB.

### §2.3 Vid head — 3/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,035** | 0,368 | 186 |
| b | **+0,031** | 0,468 | 211 |
| c | **−0,005** | 0,376 | 217 |
| d | −0,093 | 0,331 | 196 |
Pass bẩn duy nhất d có mean ct thấp nhất (0,331) và load1 cao nhất (8,27) — cơ chế lag-ct vẫn đúng chiều. 3/4 tốt hơn 293 (2/4) và 292 (1/4). Dropout thực **[0,0,0,0]** (thô [1,0,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 thước P2 (volkey 18:34:09–18:50:05Z; kfvol 18:50:10–18:52:03Z)
Volkey v2 max từng run: 0,124 / 0,151 / 0,152 / 0,154 / **0,161** / 0,148 / 0,141 / **0,161** dB — **8/8 ĐẠT**. Lag-fit 37–40 ms; residual 0,018–0,048 dB (run3 residual 0,048 cao nhất). `probe294-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0176/**−0,0291**; run2 +0,0200/−0,0229; run3 +0,0188/−0,0278; run4 +0,0165/−0,0278 — **4/4 ĐẠT, max 0,0291 ≤0,0315, chuỗi P2 0→1** (P4 recon thước chặt). W1-head v2 max 0,1722 (run2) — **không spike đợt 31**. Ramp R1: −0,0908/−0,2924; +0,0388/−0,1633; −0,0614/−0,2681; −0,0932/−0,2949.

## §4. Đồng hồ — 0/44, trigger (f)-266 kích hoạt tiếp (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 186 | 31,9 | +0,004 |
| b | 0/4 | 211 | 34,4 | +0,003 |
| c | 0/4 | 217 | 36,1 | +0,046 |
| d | 0/4 | 196 | 34,5 | +0,074 |
| q1 | 0/4 | 178 | 38,7 | +0,054 |
| q2 | 0/4 | 224 | 37,0 | +0,087 |
| q3 | 0/4 | 206 | 34,8 | +0,095 |
| q4 | 0/4 | 183 | 32,5 | +0,015 |
| q5 | 0/4 | 189 | 35,6 | +0,009 |
| q6 | 0/4 | 175 | 41,5 | +0,029 |
| q7 | 0/4 | 234 | 39,7 | +0,029 |
Tổng **0/44**; diff toàn đợt **+0,041** (min −0,024 / max +0,118). Tụt lại từ 293 (2/44) dù load1 pan a–c rất thấp (0,19–1,05) — khớp cơ chế nhịp rAF theo tải máy từng phiên, không phải bundle; probe/profile cuối đợt (19:09–19:10Z) vẫn 60,1 fps. Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (19:09Z, load1 1,41): idle **60,1** / loaded **60,1 fps**, gap max 16,8/16,8 ms. Profile app (19:09Z, load1 1,15, Dv4FYc5Y): **60,1 idle / 60,1 loaded, longtask 0/0**.

## §5. Postfix — 8/8 SẠCH (mix1 18:52:10Z; mix2 attempt1 bị W1 chặn 18:52:24–28Z; mix2 đo lại + mix3–8 19:06:31–19:08:16Z; duck/1clip/preview 19:08:27–19:09:08Z)
8/8 run tính flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, PSNR inf) — bất thường start_time=0 của 289–292 không tái phát đợt hai liên tiếp. **Chuỗi sạch đề xuất 1 → 2.** render.js không đổi `fac778ec`. Attempt mix2 đầu: gate CLEAR 18:52:24Z, W1 mở giữa render, script tự chặn nested240 (GATE-BLOCKED, exit=2) — attempt này không tính vào 8/8, là ứng viên W1 tự khai ở §0; P2 chờ qua cả 3 cửa W1 rồi đo lại mix2–8.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0140 dB**; warmup-throwaway 327 frame; raw 2,9167 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 18:22:05Z: RMS khớp 263–293 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker 17:41:53–17:42:23Z → reboot giữa cửa 18:00:21Z → GO 18:20:28–18:20:58Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.** W1: 3 cửa thật (18:52–18:56Z, 18:57–19:00Z, 19:01–19:05Z), **1 ứng viên tự khai** (postfix mix2 attempt1, §0/§5) — T4/T10/parent phán caveat hay F; ngoài đó P2 không ghi gì trong 3 cửa (chỉ poll stdout), 1 watch-log /tmp duy nhất của mix2. Boot đổi ngay trước đợt mở 17:35:05Z + reboot giữa đợt 18:00:21Z, không đổi trong lúc P2 đo sau GO. Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T4, T5, T7, T8, T9, T56 (12 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 293 (§0). Thiếu sót trung thực: (1) **Đồng hồ 0/44, trigger kích hoạt tiếp đợt tư** — tụt từ 2/44 của 293 dù load thấp; probe/profile vẫn 60,1 fps. (2) **Vid head 3/4** — tốt nhất gần đây nhưng chưa 4/4, chuỗi GIỮ 0. (3) **Ứng viên W1 mix2 attempt1** — process mở trước marker, script tự chặn, nhưng flat240 output + stdout log có thể rơi vào cửa 1; khai rõ để T4/parent phán, không tự xóa log. (4) Đo sau DECODE GO bị reboot giữa cửa kéo dài; postfix phải chờ qua 3 cửa W1, vẫn nộp trước FREEZE.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head.

## §9. Đề xuất cho đợt 295 (parent quyết FINAL ở §14.2-294)
1. Tone chuỗi **47 → 48** (max 0,049566 bundle Dv4FYc5Y không flip, biên 0,005434).
2. VID 0,072904 (0/28). Vid head 3/4 (a/b/c sạch; d −0,093), chuỗi **GIỮ 0**; lag-ct đúng chiều.
3. Volkey 8/8 max 0,161. Kfvol thước P2 4/4 max 0,0291, chuỗi ≤0,0315 **0 → 1 theo P2** (thước chặt P4 phán). W1-head không spike đợt 31.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,041; probe 60,1/60,1 + app 60,1/60,1 fps.
5. Postfix **8/8 SẠCH, chuỗi đề xuất 1 → 2**.
6. **W1: 1 ứng viên tự khai (mix2 attempt1) — gate mọi marker giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 294:** `round294-p2/{pan294{a,b,c,d,q1..q7}-results.json + -run.log, analyze294-results.txt, max294-results.txt, clock294-results.txt, head294-analysis.{py,txt}, warmup294-results.txt, volkey294-preview-run{1..8}.json, volkey294-analyze-run{1..8}.txt, volkey294-run{1..8}.out, kfvol294-xcheck-results-run{1..4}.json, kfvol294-analyze-run{1..4}.txt, kfvol294-run{1..4}.out, render294{-vk,-kfvol-xcheck}-results.json + -run.log, probe294-{rvk,kfvol}.json, raf294-probe-results.json + -run.log, profile294-results.json + -run.log, tsc294.out, verify294-out.txt, ref293/}` + `round294-p2-postfix/{measure294pf-ab-results-run{1..8}.json, measure294pf-ab-results.json, render294pf-mix-run{1..8}.log, render294pf-duck-results.json + -run.log, render294pf-1clip-results.json + -run.log, preview294pf-results.json + -run.log}` + `/tmp/round294-p2/postfix294-mix2-watch.log`.
