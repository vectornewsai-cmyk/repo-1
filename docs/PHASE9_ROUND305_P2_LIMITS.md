# PHASE9_ROUND305_P2_LIMITS — P2-305 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi 9→10 đề xuất max 0,048002 biên 0,006998, đồng hồ 3/44 trigger vẫn kích hoạt đợt mười lăm, vid head 2/4, kfvol max 0,0271 ≤0,0315, volkey 7/8 run5 lệch gain 3,475 dB, postfix 7/8 start_time=0 TÁI PHÁT run7 flat, reboot giữa đo 07:41:17Z, nộp SAU FREEZE trước hạn cứng — DECODE dài tới ~07:05Z)

Đợt 305 mở sched 05:35:51Z 15/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. Setup/verify 05:38–05:41Z trước DECODE marker; DECODE-MEASURING thấy 05:45:55Z (gate P2 sạch 05:41:41Z, marker lên sau đó), gỡ giữa 07:04:26–07:05:26Z (poll stdout 60 s). Đo chính 07:05:42–07:41:44Z; **reboot 07:41:17Z giết profile đang chạy (SIGTERM)** — profile/postfix đo lại trên boot mới 07:45:26–07:51:00Z; tsc 07:52–07:53Z. **Nộp sau FREEZE 07:35Z, trước hạn cứng 08:35Z** — nguyên nhân DECODE dài (~80 phút) + reboot, ghi trung thực, không đo lại chọn lọc.
Mọi lần ghi/chạy nặng gate-check `|| exit 1` 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect; watcher mọi run nặng 0 watch-log (cả hai boot). LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 304 (§14.2 (i)+(q)):** tone ĐẠT max 0,052237 dB 0/56 bundle Dv4FYc5Y, chuỗi 9, biên hẹp 0,002763; VID 0/28 max 0,060383; vid head 2/4 (a/b sạch), chuỗi GIỮ 0; volkey 8/8 max 0,163; kfvol hai thước cùng đạt (P2 max 0,0314, P4 0,0293 ≤0,0315), chuỗi 0→1; đồng hồ 1/44, trigger (f)-266 kích hoạt tiếp đợt mười bốn; postfix 7/8, start_time=0 tái phát run8 cả hai phía, chuỗi sạch GIỮ 0; W1 3 cửa 0 vi phạm, chuỗi 0-vi-phạm 1→2. Việc P2-305 theo (q): tone bundle Dv4FYc5Y chuỗi 9 biên hẹp + đồng hồ 1/44 trigger kích hoạt + vid head 2/4 + kfvol hai thước đạt theo dõi + postfix 7/8 start_time=0 run8 theo dõi + gate mọi đường marker, không ghi LIMITS khi W1 sắp mở.
- **Boot: HAI boot trong đợt — đầu đợt `ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7` uptime -s 05:27:46Z 15/12** (kiểm 05:38Z, 07:05Z; khác boot 304 9657dc45); **reboot giữa đo: boot mới `1ae901f7-c731-496e-a1a4-78fdb1062bbb` uptime -s 07:41:17Z**, giết profile305 (SIGTERM, raf xong 07:41:44Z trên boot cũ — raf startedZ 07:41:19Z). Profile + postfix + tsc trên boot mới. Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B): kiểm 05:38Z, tạm vắng lúc rebuild 05:41Z rồi trở lại cùng tên/size, poll DECODE bundle không đổi, md5 kiểm 07:05Z và 07:53Z khớp; pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, profile bundle Dv4FYc5Y. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 05:41Z, 07:05Z, 07:53Z).
- **DECODE-305 (P3 thẩm quyền):** gate P2 sạch 05:41:41Z; marker DECODE-MEASURING thấy 05:45:55Z (4 đường); poll stdout P2 (4 phút rồi 60 s) thấy còn tới 07:04:26Z, gỡ trước 07:05:26Z; gate CLEAR 07:05:31Z, đo bắt đầu 07:05:42Z. Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (verify xong 05:41:41Z; poller wait305 bị kill 05:45Z vì treo md5 stdin — chỉ stdout).
- **W1-305: không thấy marker W1-ACTIVE ở bất kỳ gate-check nào của P2** (setup/verify trước DECODE, đo 07:05–07:51Z, tsc, copy LIMITS); watcher mọi run nặng 0 watch-log cả hai boot. **P2 0 ứng viên tự khai DECODE/W1, chờ scan birth/mtime đối chiếu cửa thật (T3/T4/T10/parent phán FINAL).** Lưu ý: đo bắt đầu ngay sau DECODE gỡ (~1 phút) như tiền lệ các đợt trước; postfix chạy trên boot mới sau reboot, DECODE đã gỡ bền ~40 phút.
- **Kit:** `hidden_files/round305-p2/` + `round305-p2-postfix/`, clone từ kit 304, dữ kiện 304 → `ref304/` (55 file) + `ref304pf/` (23 file), rename digit-safe 304→305; `head305-analysis.py` nhãn 304/305 + ref304; GATE_MARKERS mọi script đo + gate305.sh + watch-flag305 đủ 26 đường. `volkey305-gains.json` khôi phục từ ref304 sau GO.
- **Verification kit: KHỚP 6/6** trên dữ kiện 304 thật (05:40:50–05:41:41Z, gate CLEAR, trước DECODE; dữ kiện 304 stage dưới tên 305 + khóa render r304→r305 + copy rvk304→rvk305 chỉ để verify rồi dọn): (1) analyze tone 0,052 / vid 0,060, dropout thực [0,0,0,0] (thô [1,0,1,2]); (2) max tone 0,052237 / vid 0,060383 khớp từng số; (3) clock 1/44, diff +0,045; (4) volkey run8 v2 max 0,163; (5) kfvol run2 W1' v2 +0,0180/−0,0314; (6) head mean ct 304 = 0,457/0,604/0,294/0,274. Bằng chứng: `round305-p2/verify305-out.txt`.

## §1. Verdict — ĐO MỚI 305 (parent quyết FINAL ở §14.2-305)

- **Tone: ĐẠT — max 0,048002 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên **0,006998 dB** (rộng lại so với biên hẹp nhất chuỗi 0,002763 của 304). Max ở pass d, stereo-wav-steps pan −0,5 R +0,048002; pass a/b/c/d max lần lượt 0,045304 / 0,046028 / 0,046838 / 0,048002 dB. Chuỗi đề xuất **9 → 10**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = 0,048002).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,057820 dB** (pass d, +0,5 L) — biên 0,062180 dB (304: 0,059617). VID gồm đầu = 0,325518 dB (pass d cửa sổ đầu −0,325518; 1/32 vượt gồm đầu).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GIỮ 0** (304: 2/4). Head a **−0,023 (sạch)** / b **+0,030 (sạch)** / c −0,051 (vượt ngưỡng sạch 0,05 sát nút) / d −0,326 dB. Mean ct đầu 0,401/0,529/0,331/0,249 s — thứ tự mean ct khớp thứ tự sạch/bẩn (b>a>c>d), lag-ct đúng chiều; warmup 182/324/179/180, load1 đầu pass 1,48/1,04/3,77/12,09. Dropout thực [0,0,0,0] (thô [1,2,1,1]).
- **Volkey v2: 7/8 ĐẠT (≤0,30 dB) — run5 LỆCH GAIN 3,475 dB.** Run1–4,6–8 max 0,107/0,153/0,144/0,145/0,137/0,152/0,141 dB; **run5 max 3,475 dB** (win [3,4) −3,475/−3,469, [4,5) −3,456/−3,471, [5,6) +1,568/+1,637, [6,7) +1,728/+1,750 — gain preview lệch lịch keyframe, lag-fit vẫn 40 ms residual 0,040). Không đo lại chọn lọc. Lag-fit 39–43 ms, residual 0,036–0,123 dB. `probe305-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT ngưỡng 0,049 dB, max 0,0271 dB** (run4 R −0,0271) — **≤ ngưỡng chuỗi 0,0315, chuỗi đề xuất 1 → 2 chỉ nếu thước chặt P4 cũng đạt** (P4 recon phán). `probe305-kfvol.json` start_time 0,0. Parity 5 cửa sổ: run1 0,0226 / run2 0,0239 / run3 0,0525 / run4 0,0662 dB (run3/run4 vượt 0,049 do W1-head −0,070/−0,245 kéo theo; W1' vẫn đạt).
- **W1-head spike: KHÔNG tái phát đợt thứ 42.** Max 0,2450 dB (run4 v2), dưới ngưỡng 0,4 dB nhưng cao hơn 304 (0,1651).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 3/44 case ≥0,90×** (304: 1/44) — rAF trung bình pass 30,5–51,5 fps, warmup 178–324. **Trigger (f)-266 KÍCH HOẠT TIẾP** (3/44 ≤ 5/44) đợt thứ mười lăm liên tiếp. Diff trung bình +0,035 (min −0,057 / max +0,091). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết). Case đạt: a mp3-steps 0,99×, b wav-steps 0,99× + mp3-steps 0,95×; c/d/q1–q7 đều 0/4.
- **Probe rAF: 58,5 fps idle / 59,8 fps loaded** (586/598 frame, gap max 83,3/33,3 ms, load1 4,04 lúc 07:41Z, boot cũ). **Profile app: 56,9 idle / 53,6 loaded fps, longtask 0/4** (bundle Dv4FYc5Y, load1 9,13, boot mới sau reboot — longtask loaded 68/56/58/52 ms; ghi trung thực, không đo lại chọn lọc).
- **Postfix: 7/8 SẠCH — chuỗi sạch GIỮ 0. Bất thường start_time=0 TÁI PHÁT run7 phía flat** (flat240 start_time=0, md5 bẩn `5fc2ecd2`/`af1e35a4`; nested240 sạch 0,978 `9247185e`/`6318429b`); run1–6,8 flat==nested byte-identical sạch (start_time 0,978 hai phía); bản s sạch cả 8 run (`63f9fad3`/`999499c0`). Không đo lại chọn lọc. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295–304); preview đa-lá max |Δ| aligned 0,0130 dB (ref nested run8 start_time 0,978).
- **tsc: exit 0** (07:52–07:53Z, từ `apps/web`, boot mới).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1** (chờ scan đối chiếu — T3/T4/T10/parent phán FINAL). **Nộp sau FREEZE** (DECODE gỡ ~07:05Z + reboot 07:41Z), trước hạn cứng 08:35Z.

## §2. Tone / VID / vid head (render 07:05:42Z; pan a–d 07:06:06–07:10:42Z; q1–q7 07:10:46–07:19:43Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y, boot ac2d010b)

### §2.1 Tone — max 0,048002 dB, 0/56 ĐẠT, biên 0,006998
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,045304 | 1,48 | 182 |
| b | 0,046028 (mp3 −0,5 L) | 1,04 | 324 |
| c | 0,046838 (mp3 −0,5 L) | 3,77 | 179 |
| d | **0,048002** (wav −0,5 R) | 12,09 | 180 |
Biên toàn đợt 0,006998 dB, rộng lại so với 304 (0,002763) dù pass d load1 12,09. Chuỗi đề xuất 9 → 10. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,057820 dB, 0/28 ĐẠT
a 0,045933 (gồm đầu 0,045933) / b 0,055770 (−0,5 R; gồm đầu 0,055770) / c 0,050749 (+0,5 R; gồm đầu 0,050749) / d **0,057820** (+0,5 L; gồm đầu 0,325518) (max ngoài đầu từng pass). Biên 0,062180 dB.

### §2.3 Vid head — 2/4 SẠCH, chuỗi GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,023** | 0,401 | 182 |
| b | **+0,030** | 0,529 | 324 |
| c | −0,051 | 0,331 | 179 |
| d | −0,326 | 0,249 | 180 |
Hai pass sạch (a/b như 304), c vượt ngưỡng sạch 0,05 sát nút (−0,051), d bẩn nặng. Thứ tự mean ct b>a>c>d khớp thứ tự head — lag-ct đúng chiều. Dropout thực **[0,0,0,0]** (thô [1,2,1,1]); loop-wrap 0.

## §3. Volkey v2 7/8 (run5 lệch gain) + kfvol 4/4 max 0,0271 ≤0,0315 (volkey 07:20:03–07:37:31Z; kfvol 07:37:37–07:41:18Z)
Volkey v2 max từng run: 0,107 / 0,153 / 0,144 / 0,145 / **3,475** / 0,137 / 0,152 / 0,141 dB — **7/8 ĐẠT, run5 không đạt**. Run5: win [3,4) −3,475/−3,469, [4,5) −3,456/−3,471, [5,6) +1,568/+1,637, [6,7) +1,728/+1,750, [7,8) +0,010/+0,012 — gain preview lệch lịch keyframe ở giữa run rồi khớp lại cuối; lag-fit run5 40 ms residual 0,040 (không phải lệch lag). Lag-fit toàn đợt 39–43 ms; residual 0,036–0,123 dB. `probe305-rvk.json` start_time 0,0. Không đo lại chọn lọc.
Kfvol W1' v2 (L/R): run1 +0,0196/−0,0232; run2 +0,0172/−0,0204; run3 +0,0179/−0,0218; run4 +0,0206/**−0,0271** — **4/4 ĐẠT ngưỡng 0,049, max 0,0271 ≤ 0,0315, chuỗi ≤0,0315 đề xuất 1 → 2** (thước chặt P4 phán). W1-head v2: −0,0460/−0,0376; +0,0100/+0,0175; −0,0701/−0,0784; **−0,2450/−0,2279** — max 0,2450, **không spike đợt 42** (parity 5 cửa sổ run3 0,0525 / run4 0,0662 do head này). Ramp R1 dL/dR: −0,1624/−0,3616; +0,1827/−0,0244; +0,0227/−0,1703; −0,0793/−0,2780.

## §4. Đồng hồ — 3/44, trigger (f)-266 kích hoạt tiếp đợt mười lăm (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 1/4 | 182 | 47,0 | −0,008 |
| b | 2/4 | 324 | 51,5 | +0,021 |
| c | 0/4 | 179 | 31,8 | +0,036 |
| d | 0/4 | 180 | 32,4 | +0,059 |
| q1 | 0/4 | 243 | 42,8 | +0,064 |
| q2 | 0/4 | 182 | 30,5 | +0,023 |
| q3 | 0/4 | 178 | 31,2 | +0,028 |
| q4 | 0/4 | 183 | 32,7 | +0,021 |
| q5 | 0/4 | 205 | 42,5 | +0,071 |
| q6 | 0/4 | 192 | 39,3 | +0,075 |
| q7 | 0/4 | 181 | 31,9 | −0,001 |
Tổng **3/44** (304: 1/44); diff toàn đợt **+0,035** (min −0,057 / max +0,091). Chuẩn (ii) GIỮ NGUYÊN. Case đạt: a mp3 0,99×, b wav 0,99× + mp3 0,95×.
Probe rAF (07:41Z, load1 4,04, boot cũ): idle **58,5** / loaded **59,8 fps**, gap max 83,3/33,3 ms. Profile app (07:45Z, load1 9,13, boot mới, Dv4FYc5Y): **56,9 idle / 53,6 loaded, longtask 0/4** (68/56/58/52 ms).

## §5. Postfix — 7/8 SẠCH, start_time=0 tái phát run7 flat (mix 8 run 07:46:49–07:50:17Z boot mới; duck/1clip/preview 07:50:17–07:51:00Z)
Run1–6,8 flat==nested byte-identical sạch (md5 như §1, start_time 0,978 hai phía, bản s sạch cả 8 run); **run7 flat240 start_time=0** (md5 bẩn `5fc2ecd2`/`af1e35a4`, nested sạch) — flat≠nested run7, **chuỗi sạch GIỮ 0**. render.js không đổi `fac778ec`. Postfix chạy trên boot mới sau reboot, DECODE gỡ bền ~40 phút, gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0130 dB** (ref run8 start_time 0,978).

## §6. Render đối chiếu + tsc
Render 07:05:42Z: RMS khớp 263–304 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0** (boot mới).

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker thấy 05:45:55Z (gate P2 sạch 05:41:41Z trước đó) → gỡ giữa 07:04:26–07:05:26Z (poll P2; gate CLEAR 07:05:31Z); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai:** không marker W1-ACTIVE ở mọi gate-check P2 (setup/verify, đo 07:05–07:51Z, tsc, copy LIMITS), watcher mọi run nặng 0 watch-log cả hai boot; LIMITS soạn ở /tmp, copy sau gate CLEAR. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
**Reboot giữa đo:** boot ac2d010b (05:27:46Z) → 1ae901f7 (07:41:17Z), giết profile305 đang chạy; raf xong trên boot cũ, profile/postfix/tsc trên boot mới. Bundle/render.js/audioEngine không đổi qua reboot.
Đã nộp .done lúc P2 đóng: P3, T01, T2, T4, T56, T5, T7, T9 (8 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp sau FREEZE 07:35Z** (DECODE dài + reboot), trước hạn cứng 08:35Z.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 304 (§0). Thiếu sót trung thực: (1) **Nộp sau FREEZE** — DECODE gỡ ~07:05Z, reboot 07:41Z giữa đo, đo xong 07:51Z. (2) **Volkey 7/8, run5 lệch gain 3,475 dB** — không đo lại chọn lọc. (3) **Postfix 7/8, start_time=0 tái phát run7 flat** — chuỗi sạch GIỮ 0. (4) **Đồng hồ 3/44, trigger kích hoạt tiếp đợt mười lăm** — tăng so với 1/44 nhưng vẫn ≤5/44, chuẩn (ii) vẫn xa. (5) **Vid head 2/4** — chuỗi 4/4 GIỮ 0 (c −0,051 sát nút, d −0,326 nặng). (6) Tone ĐẠT chuỗi 9→10 đề xuất, biên 0,006998 rộng lại. (7) Kfvol thước P2 max 0,0271 ≤0,0315 — chuỗi đề xuất 1 → 2 chờ thước chặt P4; parity run3/run4 vượt 0,049 do head; W1-head max 0,2450 cao hơn 304. (8) Profile loaded 53,6 fps + longtask 4 dưới load1 9,13 boot mới — không đo lại.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 306 (parent quyết FINAL ở §14.2-305)
1. Tone chuỗi **9 → 10** (max 0,048002, 0/56, bundle Dv4FYc5Y không flip; biên 0,006998).
2. VID 0,057820 (0/28). Vid head 2/4, chuỗi **GIỮ 0**; lag-ct đúng chiều.
3. Volkey **7/8** (run5 lệch gain 3,475 — theo dõi tái phát). Kfvol thước P2 4/4 max 0,0271 ≤0,0315, chuỗi ≤0,0315 **đề xuất 1 → 2** (thước chặt P4 phán). W1-head không spike đợt 42.
4. Đồng hồ **3/44, trigger (f)-266 kích hoạt tiếp đợt mười lăm**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,035; probe 58,5/59,8 + app 56,9/53,6 fps (longtask 0/4).
5. Postfix **7/8 SẠCH, start_time=0 tái phát run7 flat, chuỗi sạch GIỮ 0** — tiếp tục theo dõi tái phát start_time=0.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.** DECODE/reboot số do T10/parent. Lưu ý DECODE dài + reboot giữa đo làm P2 nộp sau FREEZE đợt này.

---
**Phụ lục — dữ kiện P2 đợt 305:** `round305-p2/{pan305{a,b,c,d,q1..q7}-results.json, analyze305-results.txt, max305-results.txt, clock305-results.txt, head305-analysis.{py,txt}, warmup305-results.txt, volkey305-preview-run{1..8}.json, volkey305-analyze-run{1..8}.txt, kfvol305-xcheck-results-run{1..4}.json, kfvol305-analyze-run{1..4}.txt, render305{-vk,-kfvol-xcheck}-results.json, probe305-{rvk,kfvol}.json, raf305-probe-results.json, profile305-results.json, tsc305.out, verify305-out.txt, ref304/}` + `round305-p2-postfix/{measure305pf-ab-results-run{1..8}.json, measure305pf-ab-results.json, render305pf-mix-run{1..8}.log, render305pf-duck-results.json + -run.log, render305pf-1clip-results.json + -run.log, preview305pf-results.json + -run.log}`.
