# PHASE9_ROUND295_P2_LIMITS — P2-295 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, đo sau DECODE GO muộn, reboot giữa volkey, postfix 6/8)

Đợt 295 mở 20:35:51Z 13/12/2026 (03:35:51 +07 14/12); FREEZE 22:35Z; hạn cứng 23:35Z. Đo xong 22:34:59Z (trước FREEZE), LIMITS chốt sau FREEZE vì DECODE GO muộn + reboot giữa đo — khai rõ, không hồi tố.
Nộp: .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường: repo-1/hidden_files//tmp × {DECODE,W1}×{ACTIVE,MEASURING} + repo-1/hidden_files + hidden_files/round295-t4 + repo-1/round295-t4 + hidden_files/round295-p3) trong CÙNG lệnh, trước redirect; log stdout ra /tmp/round295-p2 rồi mới copy vào kit sau gate CLEAR (không redirect thẳng vào kit — bài học ứng viên W1 postfix 294). KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 294 (§14.2 (i),(q)):** tone ĐẠT max 0,049566 dB bundle Dv4FYc5Y, chuỗi 48, biên 0,005434; VID 0/28 max 0,072904; vid head 3/4, chuỗi 4/4 GIỮ 0, mean ct 0,368/0,468/0,376/0,331; volkey 8/8 max 0,161; kfvol hai thước cùng đạt (P2 4/4 max 0,0291, P4 4/4 max 0,0306), chuỗi ≤0,0315 dB 0 → 1; đồng hồ 0/44, trigger (f)-266 kích hoạt đợt bốn, chuỗi chuẩn (ii) GIỮ 0; postfix 8/8 SẠCH đợt hai, chuỗi sạch 1 → 2; DECODE GIỮ 303; W1 3 cửa, ứng viên T8×2 + P2 postfix phán caveat, chuỗi 0-vi-phạm 1 → 2, suppressed GIỮ 179; (q) parent-294 = 121. Việc P2-295 theo (q): tone bundle Dv4FYc5Y biên 0,005434 + đồng hồ 0/44 trigger kích hoạt + vid head 3/4 + kfvol + postfix 8/8 + gate mọi đường marker.
- **Boot: ĐỔI ngay trước đợt mở — 20:35:01Z / `affda28f-930b-458b-aa1e-c78c310f5299`** (50 s trước khi đợt mở, kiểm trực tiếp 20:36Z; GAP §221 T01 ghi khả năng #297); **reboot GIỮA đợt 22:09:39Z sang `865e7e35-9019-4b5b-bb02-093885132c26`** (kiểm trực tiếp 22:10Z) trong lúc volkey run1 kết thúc/analyze + run2 vừa khởi — driver chết, /tmp WIPE (watch-log trước reboot mất, xem §7), P2 resume driver resumable 22:11:09Z, volkey run2 đo lại trọn (attempt trước reboot không có JSON, không tính). Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`) suốt đợt: kiểm 20:37Z, poll DECODE, pan JSON `bundleName=index-Dv4FYc5Y.js` cả 11 pass, profile JSON cùng tên/md5, kiểm lại sau reboot vẫn cùng. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-295 (P3 thẩm quyền):** marker DECODE-MEASURING (/tmp + hidden_files + repo-1) lên giữa 20:43:20–20:43:40Z (poll 20 s), **GO: marker dọn giữa 21:49:46–21:50:06Z, xác nhận sạch 3 poll 21:50:46Z** — cửa dài ~66 phút, GO muộn hơn hẳn các đợt gần đây. P2 KHÔNG đo/ghi kit/repo trong cửa DECODE (setup/verify 20:37:48–20:38:58Z trước marker; trong cửa chỉ poll stdout, không redirect file). Đo bắt đầu 21:51:06Z sau GO. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify295-out.txt ghi xong + staged dọn 20:38:44Z, trước marker ~5 phút).
- **W1-295: P2 không thấy marker W1 lần nào** (poll 20:39–21:50Z + gate trước mọi run + watcher flag mọi run nặng; watch-log sau reboot 0 file; watch-log trước reboot bị WIPE cùng /tmp nhưng không run nào in WATCH-NONEMPTY trong output đã lưu). T4 (thẩm quyền W1) đã nộp .done lúc P2 đóng — cửa W1 thật hay không do T4/T10/parent phán. **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE đợt này** (postfix stdout log ở /tmp, copy vào kit chỉ sau gate CLEAR từng run).
- **Kit:** `hidden_files/round295-p2/` + `round295-p2-postfix/`, copy từ kit 294, dữ kiện 294 → `ref294/` (77 file) + `ref294pf/` (23 file), loại ref293/ref293pf + trace zip, rename digit-safe 294→295 (44 file, sed 33 file code 427 chỗ); `head295-analysis.py` sửa tay nhãn 294 (3/4) + ref294; GATE_MARKERS mọi script đo + gate295.sh + watch-flag295 đủ 26 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 294 thật (20:38:20–20:38:43Z, gate CLEAR, trước DECODE; dữ kiện 294 stage dưới tên 295 rồi dọn, khóa render r294→r295): (1) analyze tone 0,050 / vid 0,073, dropout thực [0,0,0,0] (thô [1,0,1,1]); (2) max tone 0,049566 / vid 0,072904 khớp từng số; (3) clock 0/44, diff +0,041; (4) volkey run2 v2 max 0,151; (5) kfvol run2 W1' v2 +0,0200/−0,0229; (6) head mean ct 294 = 0,368/0,468/0,376/0,331. Bằng chứng: `round295-p2/verify295-out.txt`. `volkey295-gains.json` md5 `ccfe9470…` khớp 294.

## §1. Verdict — ĐO MỚI 295 (parent quyết FINAL ở §14.2-295)

- **Tone: KHÔNG ĐẠT — max 5,880613 dB, 3/56 VƯỢT** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip). Cả 3 ô vượt đều ở **pass a, stereo-mp3-steps**: pan +0,5 L **+5,880613**, +0,5 R +0,352336, +1,0 R −0,232217 dB. Chuỗi đề xuất **48 → 0**. Pass b/c/d max lần lượt 0,043948 / 0,047611 / 0,046094 dB (đều ĐẠT, biên ≥0,007389) — bất thường khu trú một pass/một case, cơ chế ở §2.1; số là số thật, KHÔNG đo lại chọn lọc để thay verdict.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,071975 dB** (pass c, +0,0 R) — biên 0,048025 dB. VID gồm đầu = 0,398884 dB (pass b cửa sổ đầu; 2/32 vượt gồm đầu: b −0,398884, d −0,396575).
- **Vid head: 1/4 SẠCH — chuỗi 4/4 GIỮ 0.** Head a **−0,014** / b −0,399 / c −0,057 / d −0,397 dB (ngưỡng sạch 0,05; c trượt sát 0,007). Mean ct đầu 0,387/0,236/0,343/0,337 s — pass sạch duy nhất a có mean ct cao nhất, hai pass bẩn nặng b/d mean ct thấp; lag-ct vẫn đúng chiều ở cực trị. Tụt từ 294 (3/4). Warmup 207/175/189/169, load1 đầu pass 5,47/13,43/12,71/4,91. Dropout thực [0,0,0,0] (thô [1,1,1,1]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** (run5). Lag-fit 37–42 ms, residual 0,017–0,107 dB (run3 residual 0,107 cao bất thường, verdict vẫn đạt). `probe295-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT (ngưỡng 0,049 dB), max 0,0316 dB** (run2 R −0,0316) — **vượt ngưỡng chuỗi ≤0,0315 đúng 0,0001 dB theo thước P2, chuỗi đề xuất 1 → 0** (P4 recon thước chặt phán; nếu thước P4 ≤0,0315 thì parent quyết hai thước lệch nhau). `probe295-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 32.** Max 0,1640 dB (run1 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (294: 0/44) — cả 11 pass 0/4; rAF trung bình pass 27,6–32,3 fps, warmup 140–210. **Trigger (f)-266 KÍCH HOẠT TIẾP** (0/44 ≤ 5/44) đợt thứ năm liên tiếp. Diff trung bình +0,038 (min −0,063 / max +0,122). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 60,1 fps idle / 60,1 fps loaded** (602/602 frame, gap max 16,8/16,8 ms, load1 2,60 lúc 22:33Z). **Profile app: 60,1 idle / 59,5 loaded fps, longtask 0/1** (bundle Dv4FYc5Y, load1 2,33; longtask loaded 69 ms — profile295-parse.py lỗi IndexError trên trace zip, số fps/longtask đọc trực tiếp từ profile295-results.json).
- **Postfix: 6/8 SẠCH — bất thường start_time=0 TÁI PHÁT.** Mix2 nested240 start_time=0 (flat 0,978), mix7 flat240 start_time=0 (nested 0,978); 6 run còn lại flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`, start_time 0,978 hai phía). Chuỗi sạch đề xuất **2 → 0**. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 294); preview đa-lá max |Δ| aligned 0,0136 dB, warmup 328 frame.
- **tsc: exit 0** (22:34Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên W1, 0 ứng viên DECODE.**

## §2. Tone / VID / vid head (render 21:51:06Z; pan a–d 21:52:07–21:57:38Z; q1–q7 21:57:38–22:07:06Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 5,880613 dB, 3/56 VƯỢT (cả 3 ở pass a mp3)
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **5,880613** (mp3 +0,5 L) | 5,47 | 207 |
| b | 0,043948 (wav −0,5 R) | 13,43 | 175 |
| c | 0,047611 (mp3 −0,5 R) | 12,71 | 189 |
| d | 0,046094 (mp3 −0,5 L) | 4,91 | 169 |
Cơ chế pass a mp3 (kiểm trực tiếp samples): case kéo dài wall 6,92 s (chuẩn 6,0 s), chỉ 144 mẫu (b/c/d: 210/197/189), rAF case 20,8 fps — thấp nhất đợt. Cửa sổ pan +0,5 (wall [4,2,4,8)) chỉ 7 mẫu, ct 1,862–1,939 (lag xa so với b/c/d ct ~2,06–2,50 cùng cửa sổ), Lmax vẫn 0,0442 = mức pan 0 chưa chuyển bước — bước pan áp theo wall/rAF đến muộn so với cửa sổ đo theo wall, nên Δ +5,88 dB là artefact lag bước-pan dưới rAF starvation, không phải bundle (b/c/d cùng bundle max ≤0,047611; wav pass a cũng không vượt ngoài cửa sổ đầu). Dù vậy verdict theo thước đứng là KHÔNG ĐẠT 3/56, chuỗi 48 → 0 đề xuất; parent phán có tính artefact hay không. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,071975 dB, 0/28 ĐẠT
a 0,060178 (+0,0 R; gồm đầu 0,060178) / b 0,065286 (+0,5 L; gồm đầu 0,398884) / c **0,071975** (+0,0 R; gồm đầu 0,071975) / d 0,052548 (−0,5 R; gồm đầu 0,396575) (max ngoài đầu từng pass). Biên 0,048025 dB.

### §2.3 Vid head — 1/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều ở cực trị
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,014** | 0,387 | 207 |
| b | −0,399 | 0,236 | 175 |
| c | −0,057 | 0,343 | 189 |
| d | −0,397 | 0,337 | 169 |
Pass sạch duy nhất a có mean ct cao nhất; b mean ct thấp nhất và head bẩn nhất. Tụt từ 294 (3/4) về 1/4 dưới load1 đầu pass cao (4,91–13,43 so với 294: 0,19–8,27). Dropout thực **[0,0,0,0]** (thô [1,1,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 thước P2 nhưng chuỗi ≤0,0315 đứt (volkey 22:07:29–22:26:24Z, reboot giữa run1/run2; kfvol 22:26:29–22:28:59Z)
Volkey v2 max từng run: 0,123 / 0,149 / 0,149 / 0,150 / **0,162** / 0,135 / 0,145 / 0,159 dB — **8/8 ĐẠT**. Lag-fit 37–42 ms; residual 0,017–0,107 dB (run3 residual 0,107 — cao nhất nhiều đợt, khai rõ). `probe295-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0165/−0,0241; run2 +0,0211/**−0,0316**; run3 +0,0182/−0,0200; run4 +0,0190/−0,0299 — **4/4 ĐẠT ngưỡng 0,049, max 0,0316 > 0,0315 đúng 0,0001, chuỗi P2 1→0 đề xuất** (P4 recon thước chặt). W1-head v2 max 0,1640 (run1) — **không spike đợt 32**. Ramp R1 dL/dR: +0,2466/+0,0466; +0,1535/−0,0506; +0,1088/−0,1029; −0,1133/−0,3115.

## §4. Đồng hồ — 0/44, trigger (f)-266 kích hoạt tiếp (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 207 | 30,3 | +0,040 |
| b | 0/4 | 175 | 32,0 | +0,066 |
| c | 0/4 | 189 | 30,5 | +0,017 |
| d | 0/4 | 169 | 29,9 | +0,013 |
| q1 | 0/4 | 153 | 32,0 | +0,024 |
| q2 | 0/4 | 210 | 32,0 | +0,033 |
| q3 | 0/4 | 185 | 31,4 | +0,044 |
| q4 | 0/4 | 186 | 32,3 | +0,083 |
| q5 | 0/4 | 171 | 30,3 | +0,012 |
| q6 | 0/4 | 191 | 30,6 | +0,042 |
| q7 | 0/4 | 140 | 27,6 | +0,048 |
Tổng **0/44**; diff toàn đợt **+0,038** (min −0,063 / max +0,122). Case mp3 pass a rAF 20,8 fps là thấp nhất đợt và là case tone vượt (§2.1). Probe/profile cuối đợt (22:33Z) vẫn 60,1 fps — nhịp rAF trong pan bị bóp theo tải từng phiên, không phải cap headless. Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (22:33Z, load1 2,60): idle **60,1** / loaded **60,1 fps**, gap max 16,8/16,8 ms. Profile app (22:33Z, load1 2,33, Dv4FYc5Y): **60,1 idle / 59,5 loaded, longtask 0/1** (69 ms).

## §5. Postfix — 6/8 SẠCH, bất thường start_time=0 tái phát (mix1–8 22:28:59–22:32:44Z; duck/1clip/preview 22:32:44–22:33:25Z)
Mix1/3/4/5/6/8 flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía). **Mix2: nested240 start_time=0** (wav `5fc2ecd2`, mp4 `af1e35a4b`; flat chuẩn 0,978/`9247185e`). **Mix7: flat240 start_time=0** (wav `5fc2ecd2`, mp4 `af1e35a4b`; nested chuẩn). Bản s (flat240s/nested240s) sạch cả 8 run. Bất thường start_time=0 của 289–292 tái phát sau 2 đợt sạch — **chuỗi sạch đề xuất 2 → 0**. render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0136 dB**; warmup-throwaway 328 frame; raw 2,9162 dB (không phải verdict).

## §6. Render đối chiếu + tsc
Render 21:51:06Z: RMS khớp 263–294 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker 20:43:20–20:43:40Z → GO 21:49:46–21:50:06Z (cửa ~66 phút); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.** W1: P2 không thấy marker lần nào (poll + gate + watcher), **0 ứng viên tự khai**; watch-log trước reboot bị WIPE cùng /tmp lúc reboot 22:09:39Z — không run nào trước reboot in WATCH-NONEMPTY trong output đã lưu, nhưng bằng chứng watch-log gốc không còn để kiểm lại, khai rõ giới hạn này. Boot đổi ngay trước đợt mở 20:35:01Z + reboot giữa đợt 22:09:39Z (giữa volkey run1/run2, driver resume 22:11:09Z, run2 đo lại trọn). Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T4, T5, T56, T7, T8, T9 (12 lane — P2 cuối cùng). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 294 (§0). Thiếu sót trung thực: (1) **Tone KHÔNG ĐẠT 3/56, max 5,880613** — artefact lag bước-pan pass a mp3 dưới rAF 20,8 fps (§2.1), chuỗi 48 → 0 đề xuất; không đo lại chọn lọc. (2) **Vid head 1/4** — tụt từ 3/4 của 294, chuỗi GIỮ 0. (3) **Kfvol max 0,0316 vượt ngưỡng chuỗi 0,0001** theo thước P2 — chuỗi 1 → 0 đề xuất. (4) **Postfix 6/8, start_time=0 tái phát mix2/mix7** — chuỗi sạch 2 → 0 đề xuất. (5) **Đồng hồ 0/44, trigger kích hoạt tiếp đợt năm.** (6) DECODE GO muộn (~66 phút) + reboot giữa volkey làm LIMITS chốt sau FREEZE 22:35Z (đo xong 22:34:59Z, trước hạn cứng 23:35Z); profile295-parse.py lỗi IndexError (số profile đọc từ JSON gốc). (7) Watch-log trước reboot mất do WIPE /tmp (§7).
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 296 (parent quyết FINAL ở §14.2-295)
1. Tone chuỗi **48 → 0** (max 5,880613, 3/56 vượt, pass a mp3 artefact lag bước-pan; b/c/d ≤0,047611 bundle Dv4FYc5Y không flip).
2. VID 0,071975 (0/28). Vid head 1/4 (chỉ a sạch; c −0,057 trượt sát), chuỗi **GIỮ 0**; lag-ct đúng chiều ở cực trị.
3. Volkey 8/8 max 0,162 (residual run3 0,107 khai rõ). Kfvol thước P2 4/4 max 0,0316, chuỗi ≤0,0315 **1 → 0 theo P2** (thước chặt P4 phán). W1-head không spike đợt 32.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp đợt năm**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,038; probe 60,1/60,1 + app 60,1/59,5 fps.
5. Postfix **6/8, chuỗi sạch đề xuất 2 → 0** (start_time=0 mix2 nested + mix7 flat).
6. **W1: 0 ứng viên tự khai — gate mọi marker giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 295:** `round295-p2/{pan295{a,b,c,d,q1..q7}-results.json + -run.log, analyze295-results.txt, max295-results.txt, clock295-results.txt, head295-analysis.{py,txt}, warmup295-results.txt, volkey295-preview-run{1..8}.json, volkey295-analyze-run{1..8}.txt, volkey295-run{1..8}.out, kfvol295-xcheck-results-run{1..4}.json, kfvol295-analyze-run{1..4}.txt, kfvol295-run{1..4}.out, render295{-vk,-kfvol-xcheck}-results.json + -run.log, probe295-{rvk,kfvol}.json, raf295-probe-results.json + -run.log, profile295-results.json + -run.log, tsc295.out, verify295-out.txt, ref294/}` + `round295-p2-postfix/{measure295pf-ab-results-run{1..8}.json, measure295pf-ab-results.json, render295pf-mix-run{1..8}.log, render295pf-duck-results.json + -run.log, render295pf-1clip-results.json + -run.log, preview295pf-results.json + -run.log}`.
