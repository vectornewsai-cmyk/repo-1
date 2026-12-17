# PHASE9_ROUND307_P2_LIMITS — P2-307 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi đề xuất 11→12 max 0,049439 biên 0,005561, đồng hồ 0/44 trigger kích hoạt tiếp, vid head 2/4, volkey 8/8 max 0,161, kfvol parity max 0,0808 / W1' max 0,0285, postfix 8/8 SẠCH chuỗi đề xuất 0→1, DECODE GO 15:57:31Z sau reboot giữa DECODE, nộp SAU FREEZE 16:35Z trước hạn cứng 17:35Z)

Đợt 307 mở sched 14:35:51Z 15/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. Setup/verify kit 14:40–14:43:56Z trước DECODE marker; DECODE-MEASURING thấy 14:47:20Z (poll 10 s, sạch 14:47:10Z), khe gỡ ngắn ~14:50:41Z rồi đặt lại 14:51:15Z (driver P3, log driver-307.log), **reboot 15:41:19Z giữa pass d**, driver resume 15:44:42Z, **GO 15:57:31Z** (marker gỡ, poll P2 thấy 0 marker 15:57:52Z; gate CLEAR 15:58:00Z). Đo chính 15:58:24–16:38:47Z (render/pan/volkey/kfvol/postfix/raf/profile/tsc). **Nộp sau FREEZE, trước hạn cứng** — nguyên nhân DECODE dài (~70 phút) + reboot giữa DECODE, ghi trung thực, không đo lại chọn lọc (ngoại lệ duy nhất: pan c att1 thiếu case do load timeout, att2 trọn — §2/§8).
Mọi lần ghi/chạy nặng gate-check `|| exit 1` 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy; watcher mọi run nặng 0 watch-log. LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 306 (§14.2 (i)+(q)):** P2-306 thiếu cờ, dữ kiện đĩa: tone max 0,051012 dB 0/56 bundle Dv4FYc5Y, chuỗi 10→11 (thiếu recon P4); VID 0/28 max 0,074789; vid head mean ct 0,187/0,264/0,323/0,242, chuỗi 4/4 GIỮ 0; đồng hồ 0/44 trigger kích hoạt tiếp, chuỗi chuẩn (ii) GIỮ 0; kfvol max 0,0633 > 0,0315, chuỗi ≤0,0315 2→0; volkey/postfix không verdict trên đĩa theo aggregate (dữ kiện volkey 306 trên đĩa 8 run max 0,113–0,160 — P2-307 chỉ ghi đối chiếu, không phán lại 306). Việc P2-307 theo (q): tone bundle Dv4FYc5Y chuỗi 11 + đồng hồ 0/44 trigger kích hoạt + vid head + volkey/postfix đo trọn + kfvol theo dõi + nộp đủ 3 cờ.
- **Boot: HAI boot trong đợt — đầu đợt `9d3ee1eb-e967-463f-bba9-25ac317702d7` uptime -s 12:57:39Z 15/12** (kiểm 14:40Z); **reboot giữa DECODE: boot mới `796822de-8975-4ca2-8c89-70a87a16e152` uptime -s 15:41:19Z** (kiểm 15:44Z, 16:38Z), giết poller stdout của P2 (SIGTERM) + driver P3 pass d. Toàn bộ đo P2 trên boot mới sau GO. Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`): kiểm 14:40Z, 16:38Z; pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, profile bundle Dv4FYc5Y md5 khớp. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 14:43Z, 16:38Z).
- **DECODE-307 (P3 thẩm quyền):** gate P2 sạch 14:43:56Z; marker thấy 14:47:20Z (3 đường); khe gỡ ~14:50:41Z (poll 60 s thấy 0) rồi marker đặt lại — gate P2 14:51:32Z ĐỎ 4 đường, P2 không ghi/chạy gì trong khe; driver P3 đặt marker 14:51:15Z, long OK 14:56:58Z, a OK 15:11:23Z, b OK 15:21:57Z, c OK 15:33:13Z, reboot 15:41:19Z giữa d, resume 15:44:42Z, GO 15:57:31Z (log driver P3; poll P2 45 s: còn marker 15:57:07Z, 0 marker 15:57:52Z). Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (verify xong 14:43:56Z; poller chỉ stdout, bị SIGTERM bởi reboot).
- **W1-307: không thấy marker W1-ACTIVE ở bất kỳ gate-check nào của P2** (setup/verify trước DECODE, đo 15:58–16:38Z, tsc, copy LIMITS); watcher mọi run nặng 0 watch-log. **P2 0 ứng viên tự khai DECODE/W1, chờ scan birth/mtime đối chiếu cửa thật (T3/T4/T10/parent phán FINAL).**
- **Kit:** `hidden_files/round307-p2/` + `round307-p2-postfix/`, clone từ kit 306, dữ kiện 306 → `ref306/` (34 file), rename digit-safe 306→307; `head307-analysis.py` nhãn 306/307 + ref306; GATE_MARKERS mọi script đo + gate307.sh + watch-flag307 đủ 26 đường.
- **Verification kit: KHỚP trên dữ kiện 306 thật** (14:43:34–14:43:56Z, gate CLEAR, trước DECODE; dữ kiện 306 stage dưới tên 307 + khóa render r306→r307 + copy rvk306.wav→rvk307.wav chỉ để verify rồi dọn): tone max 0,051012 / VID 0,074789 khớp từng số; clock 0/44 diff +0,048; head mean ct 306 = 0,187/0,264/0,323/0,242; volkey run1 v2 max 0,113 lag 38 ms; kfvol run1 parity 0,0633, W1' v2 +0,0176/−0,0219. Bằng chứng: `round307-p2/verify307-out.txt` (gồm 2 traceback lần stage đầu thiếu khóa/wav — đã stage lại đúng và khớp, giữ nguyên trong file).

## §1. Verdict — ĐO MỚI 307 (parent quyết FINAL ở §14.2-307)

- **Tone: ĐẠT — max 0,049439 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên **0,005561 dB** (306: 0,003988; 305: 0,006998). Max ở pass d, stereo-mp3-steps pan −0,5 R +0,049439; pass a/b/c(att2)/d max lần lượt 0,047328 / 0,047124 / 0,045724 / 0,049439 dB. Chuỗi đề xuất **11 → 12**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = 0,049439 — tone head sạch cả 4 pass).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,059930 dB** (pass c att2, +0,5 L) — biên 0,060070 dB (306: 0,074789). VID gồm đầu = 0,194236 dB (pass d cửa sổ đầu −0,194236; 2/32 vượt gồm đầu).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GIỮ 0** (306: không verdict head, mean ct thấp; 305: 2/4). Head a **−0,001 (sạch)** / b **+0,029 (sạch)** / c −0,143 / d −0,194 dB. Mean ct đầu 0,361/0,419/0,324/0,303 s — thứ tự mean ct khớp thứ tự sạch/bẩn (b>a>c>d), lag-ct đúng chiều; warmup 176/260/204/257, load1 đầu pass 1,90/3,35/4,96/10,28. Dropout thực [0,0,0,0] (thô [1,0,1,0]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,161 dB** — run1–8 max 0,155/0,140/0,143/0,144/0,158/0,160/0,161/0,156 dB. Lag-fit 37–41 ms, residual 0,017–0,047 dB. Không tái phát lệch gain kiểu run5-305 (3,475 dB). `probe307-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0285 dB ≤ 0,0315; parity 5 cửa sổ max 0,0808 dB (run4) > 0,049 và > 0,0315 — chuỗi ≤0,0315 đề xuất GIỮ 0** (theo cách parent phán 306 bằng parity max; thước chặt P4 recon phán). Parity từng run 0,0225/0,0581/0,0246/0,0808 (run2/run4 vượt do W1-head kéo theo). W1' v2 (L/R): run1 +0,0216/−0,0242; run2 +0,0202/−0,0224; run3 +0,0196/−0,0245; run4 +0,0172/−0,0285. `probe307-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát** (đề xuất đợt thứ 44 liên tiếp không spike nếu 306 tính 43). Max v2 0,1634 dB (run4), v1 0,1947 — dưới ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (306: 0/44; 305: 3/44) — rAF trung bình pass 30,3–45,4 fps, warmup 174–282. Case gần nhất q4 sweep 0,84×. **Trigger (f)-266 KÍCH HOẠT TIẾP** (0/44 ≤ 5/44, đề xuất đợt thứ mười bảy liên tiếp). Diff trung bình +0,045 (min −0,027 / max +0,113). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 55,7 fps idle / 56,0 fps loaded** (558/560 frame, gap max 66,6/66,7 ms, load1 6,26 lúc 16:36Z). **Profile app: 57,5 idle / 54,9 loaded fps, longtask 0/0** (bundle Dv4FYc5Y, load1 5,38).
- **Postfix: 8/8 SẠCH — chuỗi sạch đề xuất 0 → 1. Không tái phát start_time=0:** cả 8 run flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, start_time 0,978 hai phía theo preview ref) và bản s sạch cả 8 run (`63f9fad3`/`999499c0`). Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295–305), start_time 0,978; preview đa-lá max |Δ| aligned 0,0129 dB.
- **tsc: exit 0** (16:37–16:38Z, từ `apps/web`, boot mới).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1** (chờ scan đối chiếu). **Nộp sau FREEZE 16:35Z** (GO 15:57:31Z + đo trọn volkey/postfix), trước hạn cứng 17:35Z. Đủ 3 cờ.

## §2. Tone / VID / vid head (render 15:58:24Z; pan a/b/d/q1–q7 15:59:02–16:11:10Z; pan c att1 16:01:40Z thiếu case — mp3 load timeout, chỉ có wav-steps; att2 16:11:51Z PASS 5/5, att1 giữ `pan307c-att1-results.json`; UI PASS 5/5 mọi pass trọn, bundle Dv4FYc5Y, boot 796822de)
### §2.1 Tone — max 0,049439 dB, 0/56 ĐẠT, biên 0,005561
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,047328 (mp3 −0,5 R) | 1,90 | 176 |
| b | 0,047124 (wav −0,5 R) | 3,35 | 260 |
| c att2 | 0,045724 (mp3 −0,5 L) | 4,96 | 204 |
| d | **0,049439** (mp3 −0,5 R) | 10,28 | 257 |
Chuỗi đề xuất 11 → 12. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,059930 dB, 0/28 ĐẠT
a 0,056152 / b 0,057283 / c att2 **0,059930** (+0,5 L; gồm đầu 0,143328) / d 0,045368 (gồm đầu 0,194236) (max ngoài đầu từng pass). Biên 0,060070 dB.
### §2.3 Vid head — 2/4 SẠCH, chuỗi GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,001** | 0,361 | 176 |
| b | **+0,029** | 0,419 | 260 |
| c att2 | −0,143 | 0,324 | 204 |
| d | −0,194 | 0,303 | 257 |
Thứ tự mean ct b>a>c>d khớp thứ tự head — lag-ct đúng chiều. Dropout thực **[0,0,0,0]** (thô [1,0,1,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol W1' 4/4 max 0,0285, parity max 0,0808 (volkey 16:13:14–16:29:16Z; kfvol 16:29:17–16:31:14Z)
Volkey v2 max từng run: 0,155 / 0,140 / 0,143 / 0,144 / 0,158 / 0,160 / 0,161 / 0,156 dB — **8/8 ĐẠT**. Lag-fit 37–41 ms; residual 0,017–0,047 dB. `probe307-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 0,0225 / run2 0,0581 / run3 0,0246 / run4 **0,0808** dB — run2/run4 vượt 0,049 do W1-head (−0,127/−0,163 v2) kéo theo. W1' v2 max 0,0285 (run4 R) ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất GIỮ 0** vì parity max > 0,0315 (cách phán parent-306); ghi cả hai thước trung thực, P4 recon/parent quyết. W1-head v2: −0,0148/−0,0147; −0,1235/−0,1272; +0,0009/+0,0024; **−0,1634/−0,1582** — max 0,1634, **không spike** (ngưỡng 0,4).

## §4. Đồng hồ — 0/44, trigger (f)-266 kích hoạt tiếp (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 176 | 30,5 | +0,004 |
| b | 0/4 | 260 | 37,8 | +0,032 |
| c att2 | 0/4 | 204 | 39,9 | +0,068 |
| d | 0/4 | 257 | 42,7 | +0,037 |
| q1 | 0/4 | 253 | 41,1 | +0,101 |
| q2 | 0/4 | 201 | 39,2 | +0,084 |
| q3 | 0/4 | 232 | 39,2 | +0,034 |
| q4 | 0/4 | 282 | 45,4 | −0,009 |
| q5 | 0/4 | 203 | 32,8 | +0,022 |
| q6 | 0/4 | 184 | 31,1 | +0,027 |
| q7 | 0/4 | 174 | 30,3 | +0,090 |
Tổng **0/44** (306: 0/44); diff toàn đợt **+0,045** (min −0,027 / max +0,113); case gần nhất q4 sweep 0,84×, d mp3 0,85×. Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (16:36Z, load1 6,26): idle **55,7** / loaded **56,0 fps**, gap max 66,6/66,7 ms. Profile app (16:37Z, load1 5,38, Dv4FYc5Y): **57,5 idle / 54,9 loaded, longtask 0/0**.

## §5. Postfix — 8/8 SẠCH, không start_time=0 (mix 8 run 16:31:33–16:35:52Z; duck/1clip/preview 16:35:52–16:36:32Z)
Cả 8 run flat==nested byte-identical sạch (md5 §1), bản s sạch cả 8 run — **chuỗi sạch đề xuất 0 → 1** (306 không verdict postfix, 305 7/8 chuỗi 0). render.js không đổi `fac778ec`. Gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76, start_time 0,978. Preview đa-lá aligned max |Δ| **0,0129 dB** (ref run8).

## §6. Render đối chiếu + tsc
Render 15:58:24Z: RMS khớp 263–306 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker thấy 14:47:20Z (gate P2 sạch 14:43:56Z trước đó), khe gỡ ~14:50:41Z không ghi gì, đặt lại 14:51:15Z, reboot 15:41:19Z giữa pass d, resume 15:44:42Z, GO 15:57:31Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai:** không marker W1-ACTIVE ở mọi gate-check P2, watcher mọi run nặng 0 watch-log; LIMITS soạn ở /tmp, copy sau gate CLEAR. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
**Reboot giữa DECODE:** boot 9d3ee1eb (12:57:39Z) → 796822de (15:41:19Z); toàn bộ đo P2 trên boot mới. Bundle/render.js/audioEngine không đổi qua reboot.
Đã nộp .done lúc P2 đóng: P1, P3, T01, T1, T2, T4, T56, T5, T7, T9 (10 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp sau FREEZE 16:35Z** (GO muộn 15:57:31Z + đo trọn), trước hạn cứng 17:35Z, đủ 3 cờ — khắc phục thiếu cờ 306.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 306 (§0). Thiếu sót trung thực: (1) **Nộp sau FREEZE** — DECODE GO 15:57:31Z (reboot giữa DECODE), đo xong 16:38Z. (2) **Pan c att1 thiếu case** (mp3 load timeout 16:01Z, chỉ wav-steps) — att2 trọn 16:11Z dùng cho verdict, att1 giữ trên đĩa; c att2 chạy sau d/q nên thứ tự pass c không còn nguyên vị trí thời gian. (3) **Đồng hồ 0/44, trigger kích hoạt tiếp** — chuẩn (ii) vẫn xa (gần nhất 0,85×). (4) **Vid head 2/4** — chuỗi 4/4 GIỮ 0. (5) **Kfvol parity max 0,0808 > 0,0315** — chuỗi đề xuất GIỮ 0 dù W1' max 0,0285 đạt. (6) Tone ĐẠT chuỗi đề xuất 11→12, biên 0,005561. (7) Volkey 8/8, postfix 8/8 sạch chuỗi đề xuất 0→1.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 308 (parent quyết FINAL ở §14.2-307)
1. Tone chuỗi **11 → 12** (max 0,049439, 0/56, bundle Dv4FYc5Y không flip; biên 0,005561).
2. VID 0,059930 (0/28). Vid head 2/4, chuỗi **GIỮ 0**; lag-ct đúng chiều.
3. Volkey **8/8** max 0,161. Kfvol parity max 0,0808 / W1' max 0,0285, chuỗi ≤0,0315 **GIỮ 0** đề xuất (thước chặt P4 phán). W1-head không spike.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,045; probe 55,7/56,0 + app 57,5/54,9 fps (longtask 0/0).
5. Postfix **8/8 SẠCH, chuỗi đề xuất 0 → 1** — tiếp tục theo dõi tái phát start_time=0.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 307:** `round307-p2/{pan307{a,b,c,d,q1..q7}-results.json, pan307c-att1-results.json, analyze307-results.txt, max307-results.txt, clock307-results.txt, head307-analysis.{py,txt}, warmup307-results.txt, volkey307-preview-run{1..8}.json, volkey307-analyze-run{1..8}.txt, kfvol307-xcheck-results-run{1..4}.json, kfvol307-analyze-run{1..4}.txt, render307{-vk,-kfvol-xcheck}-results.json, probe307-{rvk,kfvol}.json, raf307-probe-results.json, profile307-results.json, tsc307.out, verify307-out.txt, ref306/}` + `round307-p2-postfix/{measure307pf-ab-results-run{1..8}.json, measure307pf-ab-results.json, render307pf-mix-run{1..8}.log, render307pf-duck-results.json + -run.log, render307pf-1clip-results.json + -run.log, preview307pf-results.json + -run.log}`.
