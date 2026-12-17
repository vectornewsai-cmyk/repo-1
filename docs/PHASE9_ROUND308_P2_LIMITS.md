# PHASE9_ROUND308_P2_LIMITS — P2-308 (tone / VID / vid head / volkey / kfvol / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi đề xuất 12→13 max 0,047509 biên 0,007491, đồng hồ 0/44 trigger kích hoạt tiếp, vid head 1/4, volkey 8/8 max 0,161, kfvol parity max 0,2239 / W1' max 0,0297 + W1-head spike run3 0,676 TÁI PHÁT, postfix 7/8 bẩn run8 start_time=0 tái phát chuỗi đề xuất 1→0, DECODE GO 19:06:36Z, nộp SAU FREEZE 19:35Z trước hạn cứng 20:35Z)

Đợt 308 mở sched 17:35:51Z 15/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. Setup kit 17:58–18:01Z trước DECODE; marker smoke thấy ~18:02Z (gate chặn lần verify đầu, 0 ghi), khe gỡ 18:06:35Z, driver P3 đặt marker thật 18:07:20Z, **GO 19:06:36Z** (log driver-308; poll P2 30 s thấy 0 marker 19:06:37Z). Đo chính 19:06:44–19:49:44Z. **Nộp sau FREEZE, trước hạn cứng** — nguyên nhân DECODE GO 19:06:36Z (chỉ 29 phút trước FREEZE) + volkey 8 run × ~2 phút; ghi trung thực, không đo lại chọn lọc (ngoại lệ duy nhất: pan c att1 thiếu case vid do load timeout, att2 trọn — §2/§8; kfvol spike run3 và postfix bẩn run8 giữ nguyên, không chạy lại).
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy; watcher mọi run nặng 0 watch-log (`/tmp/round308-p2/` chỉ có .out volkey/kfvol, 0 *-watch.log). LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 307 (§14.2 (i)+(q) parent-307 = 147):** tone max 0,049439 dB 0/56 bundle Dv4FYc5Y, chuỗi 11→12; VID 0/28 max 0,059930; vid head 2/4 chuỗi GIỮ 0; đồng hồ 0/44 trigger kích hoạt tiếp, chuỗi chuẩn (ii) GIỮ 0; volkey 8/8 max 0,161; kfvol W1' max 0,0285 / parity max 0,0808 chuỗi GIỮ 0; postfix 8/8 sạch chuỗi 0→1 (P4 caveat md5/start_time từng run). Việc P2-308 theo (q): tone bundle Dv4FYc5Y chuỗi 12 + đồng hồ 0/44 trigger kích hoạt + vid head + volkey/postfix/kfvol theo dõi (postfix ghi md5/start_time từng run) + nộp trước FREEZE — **mục nộp trước FREEZE KHÔNG đạt** (GO muộn, §8).
- **Boot: MỘT boot trong đợt — `bc0490d0-a2c8-4653-b068-a3a74516fc37` uptime -s 17:43:11Z 15/12** (kiểm 17:52Z, 19:06Z, 19:49Z) — reboot sau sched mở 17:35:51Z, trước setup P2; boot 307 `796822de` đã chết. Số thứ tự reboot/boot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`): kiểm 17:52Z, 19:06Z, 19:49Z; pan/clock JSON bundle Dv4FYc5Y cả 11 pass. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 19:06Z, 19:49Z).
- **DECODE-308 (P3 thẩm quyền):** gate P2 sạch 17:58:09Z + 18:01:03Z (setup); marker smoke 4 đường DECODE-MEASURING thấy khi gate-check verify ~18:02Z — **gate `|| exit 1` chặn, P2 0 ghi trong cửa smoke**; poll stdout thấy marker tới 18:03:35Z, 0 marker 18:06:35Z (khe gỡ); driver P3 đặt marker 18:07:20Z, long OK 18:13:20Z, a OK 18:32:16Z, b OK 18:46:30Z, c OK 18:57:08Z, d OK + GO 19:06:36Z (log driver P3; poll P2: còn marker 18:10:05Z, 0 marker 19:06:37Z). Trong mọi cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (setup xong 18:01:03Z; poller chỉ stdout).
- **W1-308: không thấy marker W1-ACTIVE ở bất kỳ gate-check nào của P2** (setup, đo 19:06–19:49Z, tsc, copy LIMITS); watcher mọi run nặng 0 watch-log. **P2 0 ứng viên tự khai DECODE/W1, chờ scan birth/mtime đối chiếu cửa thật (T3/T4/T10/parent phán FINAL).**
- **Kit:** `hidden_files/round308-p2/` + `round308-p2-postfix/`, clone từ kit 307, dữ kiện 307 → `ref307/` (60 file) + `ref307pf/` (24 file), rename digit-safe 307→308; `head308-analysis.py` nhãn 307/308 + ref307; GATE_MARKERS mọi script đo + gate308.sh + watch-flag308 đủ 26 đường. **Postfix vá ghi chép (hết caveat P4-307):** `render308pf-mix.mjs` probe start_time cả flat240s/nested240s (307 chỉ flat/nested), duck/1clip ghi md5, và `postfix308-summary.txt` liệt kê md5 + start_time + startedZ/finishedZ từng run 1–8.
- **Verification kit: KHỚP trên dữ kiện 307 thật** (19:06:44–19:06:56Z, gate CLEAR, sau GO; dữ kiện 307 stage dưới tên 308 + khóa render r307→r308 + copy rvk307.wav→rvk308.wav chỉ để verify rồi dọn trước đo thật): tone max 0,049439 / VID 0,059930 khớp từng số; clock 0/44 diff +0,045; head mean ct 307 = 0,361/0,419/0,324/0,303; volkey run1 v2 max 0,155 lag 38 ms; kfvol run1 parity 0,0225, W1' v2 +0,0216/−0,0242. Bằng chứng: `round308-p2/verify308-out.txt` (gồm traceback lần stage đầu lỗi danh sách suffix "abcd" — đã stage lại đúng và khớp, giữ nguyên trong file).

## §1. Verdict — ĐO MỚI 308 (parent quyết FINAL ở §14.2-308)

- **Tone: ĐẠT — max 0,047509 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên **0,007491 dB** (307: 0,005561). Max ở pass b, stereo-wav-steps pan −0,5 L +0,047509; pass a/b/c(att2)/d max lần lượt 0,045138 / 0,047509 / 0,045287 / 0,046747 dB. Chuỗi đề xuất **12 → 13**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = 0,047509 — tone head sạch cả 4 pass).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,073071 dB** (pass b, +0,5 R) — biên 0,046929 dB (307: 0,059930). VID gồm đầu = 0,362076 dB (pass c cửa sổ đầu −0,362076; 3/32 vượt gồm đầu).
- **Vid head: 1/4 SẠCH — chuỗi 4/4 GIỮ 0** (307: 2/4). Head a **−0,031 (sạch)** / b −0,310 / c −0,362 / d −0,151 dB. Mean ct đầu 0,360/0,319/0,218/0,315 s — thứ tự mean ct khớp thứ tự sạch/bẩn (a>b>d>c), lag-ct đúng chiều; warmup 282/187/176/196, load1 đầu pass 2,16/8,11/4,19/14,60. Dropout thực [0,0,0,0] (thô [1,1,1,1]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,161 dB** — run1–8 max 0,155/0,155/0,149/0,161/0,150/0,146/0,158/0,152 dB. Lag-fit 38–40 ms, residual 0,019–0,058 dB. `probe308-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0297 dB ≤ 0,0315; parity 5 cửa sổ max 0,2239 dB (run3) — chuỗi ≤0,0315 đề xuất GIỮ 0.** Parity từng run 0,0362/0,0628/**0,2239**/0,0390 (run3 vượt do W1-head spike kéo theo). W1' v2 (L/R): run1 +0,0167/−0,0234; run2 +0,0172/−0,0296; run3 +0,0185/−0,0284; run4 +0,0184/−0,0297. `probe308-kfvol.json` start_time 0,0.
- **W1-head spike: TÁI PHÁT run3** — v2 −0,6763/−0,6690 dB, v1 −0,7048/−0,6953, vượt ngưỡng 0,4 dB (run1/2/4 v2 max 0,0762/0,1063/0,0455, không spike). Chuỗi không-spike đề xuất **đứt về 0** (307 đề xuất đợt thứ 44 liên tiếp không spike). Không chạy lại run3.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90×** (307: 0/44) — rAF trung bình pass 29,4–47,5 fps, warmup 162–282. Case gần nhất a sweep 0,84×. **Trigger (f)-266 KÍCH HOẠT TIẾP** (0/44 ≤ 5/44, đề xuất đợt thứ mười tám liên tiếp). Diff trung bình +0,041 (min −0,025 / max +0,089). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết).
- **Probe rAF: 57,81 fps idle / 56,41 fps loaded** (579/565 frame, gap max 66,7/50,1 ms, load1 2,03 lúc 19:47Z). **Profile app: 57,9 idle (longtask 1 cái 67 ms) / 60,1 loaded fps (longtask 0)** (bundle Dv4FYc5Y, load1 2,09).
- **Postfix: 7/8 SẠCH — chuỗi sạch đề xuất 1 → 0. start_time=0 TÁI PHÁT run8 phía flat:** run1–7 flat==nested byte-identical sạch (wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978); **run8 flat240 start_time=0, wav `5fc2ecd2` / mp4 `af1e35a4` ≠ nested sạch `9247185e`/`6318429b` (nested start_time 0,978)** — ghi md5/start_time từng run trong từng `measure308pf-ab-results-run{1..8}.json` + `postfix308-summary.txt` (hết caveat P4-307). Bản s sạch cả 8 run (`63f9fad3`/`999499c0`, start_time flat240s/nested240s 0/0 cả 8 run — audio bản s bắt đầu ở 0 trong spec). Ducking M1 −25,297/−25,320 (khớp), start_time duck/duckoff 0/0 (khớp 307), md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), ffprobe start 0,978, md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0138 dB (ref run8 phía nested).
- **tsc: exit 0** (19:49Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1** (chờ scan đối chiếu). **Nộp sau FREEZE 19:35Z** (GO 19:06:36Z + đo trọn volkey/kfvol/postfix), trước hạn cứng 20:35Z. Đủ 3 cờ.

## §2. Tone / VID / vid head (render 19:07:00Z; pan a/b/d/q1–q7 19:07:16–19:20:46Z; pan c att1 19:09:31Z thiếu case vid — load timeout vid-audio-8s.mp4, att2 19:20:52Z PASS 5/5, att1 giữ `pan308c-att1-results.json`; UI PASS 5/5 mọi pass trọn, bundle Dv4FYc5Y, boot bc0490d0)
### §2.1 Tone — max 0,047509 dB, 0/56 ĐẠT, biên 0,007491
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,045138 (mp3 −0,5 L) | 2,16 | 282 |
| b | **0,047509** (wav −0,5 L) | 8,11 | 187 |
| c att2 | 0,045287 (wav −0,5 R) | 4,19 | 176 |
| d | 0,046747 (wav −0,5 R) | 14,60 | 196 |
Chuỗi đề xuất 12 → 13. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,073071 dB, 0/28 ĐẠT
a 0,030677 / b **0,073071** (+0,5 R; gồm đầu 0,310193) / c att2 0,041956 (gồm đầu 0,362076) / d 0,068505 (gồm đầu 0,150530) (max ngoài đầu từng pass). Biên 0,046929 dB.
### §2.3 Vid head — 1/4 SẠCH, chuỗi GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,031** | 0,360 | 282 |
| b | −0,310 | 0,319 | 187 |
| c att2 | −0,362 | 0,218 | 176 |
| d | −0,151 | 0,315 | 196 |
Thứ tự mean ct a>b>d>c khớp thứ tự head — lag-ct đúng chiều. Dropout thực **[0,0,0,0]** (thô [1,1,1,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol W1' 4/4 max 0,0297, parity max 0,2239, W1-head spike run3 (volkey 19:22:41–19:40:39Z; kfvol 19:40:44–19:43:48Z)
Volkey v2 max từng run: 0,155 / 0,155 / 0,149 / 0,161 / 0,150 / 0,146 / 0,158 / 0,152 dB — **8/8 ĐẠT**. Lag-fit 38–40 ms; residual 0,019–0,058 dB. `probe308-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 0,0362 / run2 0,0628 / run3 **0,2239** / run4 0,0390 dB — run3 vượt do W1-head spike kéo theo. W1' v2 max 0,0297 (run4 R) ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất GIỮ 0** vì parity max > 0,0315; ghi cả hai thước trung thực, P4 recon/parent quyết. W1-head v2: −0,0756/−0,0762; −0,1063/−0,0942; **−0,6763/−0,6690 (SPIKE > 0,4)**; −0,0455/−0,0361 — **spike tái phát, chuỗi không-spike đề xuất đứt về 0**.

## §4. Đồng hồ — 0/44, trigger (f)-266 kích hoạt tiếp (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 282 | 47,5 | +0,027 |
| b | 0/4 | 187 | 31,5 | +0,019 |
| c att2 | 0/4 | 176 | 30,4 | +0,014 |
| d | 0/4 | 196 | 31,6 | +0,043 |
| q1 | 0/4 | 194 | 33,7 | +0,075 |
| q2 | 0/4 | 176 | 32,2 | +0,036 |
| q3 | 0/4 | 177 | 29,4 | +0,027 |
| q4 | 0/4 | 162 | 32,1 | +0,039 |
| q5 | 0/4 | 196 | 33,8 | +0,048 |
| q6 | 0/4 | 190 | 36,9 | +0,056 |
| q7 | 0/4 | 185 | 33,0 | +0,067 |
Tổng **0/44** (307: 0/44); diff toàn đợt **+0,041** (min −0,025 / max +0,089); case gần nhất a sweep 0,84×, a wav-steps/vid 0,81×. Chuẩn (ii) GIỮ NGUYÊN.
Probe rAF (19:47Z, load1 2,03): idle **57,81** / loaded **56,41 fps**, gap max 66,7/50,1 ms. Profile app (19:48Z, load1 2,09, Dv4FYc5Y): **57,9 idle (longtask 1/67 ms) / 60,1 loaded (longtask 0)**.

## §5. Postfix — 7/8 SẠCH, start_time=0 tái phát run8 flat (mix 8 run 19:43:53–19:46:37Z; duck/1clip/preview 19:46:50–19:47:31Z)
Run1–7 flat==nested byte-identical sạch (md5/start_time §1, từng run trong `measure308pf-ab-results-run{1..7}.json`); **run8 flat240 bẩn start_time=0** (wav `5fc2ecd2e94e5dee6ff5672632334924`, mp4 `af1e35a4b65b7ceb0804aa6dfafd9183`; nested sạch, bản s sạch cả 8 run) — **chuỗi sạch đề xuất 1 → 0**, không chạy lại run8. Mọi run ghi md5 đủ 8 file + start_time đủ 4 phía (flat/nested/flat-s/nested-s) trong JSON từng run + bảng `postfix308-summary.txt`. render.js không đổi `fac778ec`. Gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5/start_time §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76, ffprobe start 0,978. Preview đa-lá aligned max |Δ| **0,0138 dB** (ref run8 nested).

## §6. Render đối chiếu + tsc
Render 19:07:00Z: RMS khớp 263–307 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker smoke thấy ~18:02Z (gate chặn verify, 0 ghi), khe gỡ 18:06:35Z không ghi gì, driver đặt marker 18:07:20Z, GO 19:06:36Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai:** không marker W1-ACTIVE ở mọi gate-check P2, watcher mọi run nặng 0 watch-log; LIMITS soạn ở /tmp, copy sau gate CLEAR. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
**Reboot sau sched:** boot 796822de (307) → bc0490d0 (uptime -s 17:43:11Z); toàn bộ đo P2 trên boot mới. Bundle/render.js/audioEngine không đổi qua reboot.
Đã nộp .done lúc P2 đóng: P1, P3, P4, T01, T1, T2, T4, T56, T5, T7, T9 (11 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp sau FREEZE 19:35Z** (GO 19:06:36Z + đo trọn), trước hạn cứng 20:35Z, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 307 (§0). Thiếu sót trung thực: (1) **Nộp sau FREEZE** — DECODE GO 19:06:36Z, đo xong 19:49Z; mục (q) nộp trước FREEZE không đạt đợt này. (2) **Pan c att1 thiếu case vid** (load timeout 19:09Z) — att2 trọn 19:20Z dùng cho verdict, att1 giữ trên đĩa; c att2 chạy sau d/q nên thứ tự pass c không còn nguyên vị trí thời gian. (3) **Đồng hồ 0/44, trigger kích hoạt tiếp** — chuẩn (ii) vẫn xa (gần nhất 0,84×). (4) **Vid head 1/4** — chuỗi 4/4 GIỮ 0, xấu hơn 307 (2/4). (5) **Kfvol parity max 0,2239 + W1-head spike run3 0,676 tái phát** — chuỗi ≤0,0315 đề xuất GIỮ 0, chuỗi không-spike đứt, dù W1' max 0,0297 đạt. (6) **Postfix 7/8, start_time=0 tái phát run8 flat** — chuỗi sạch đề xuất 1 → 0; md5/start_time từng run đã ghi đủ (hết caveat P4-307). (7) Tone ĐẠT chuỗi đề xuất 12→13, biên 0,007491. Volkey 8/8.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 309 (parent quyết FINAL ở §14.2-308)
1. Tone chuỗi **12 → 13** (max 0,047509, 0/56, bundle Dv4FYc5Y không flip; biên 0,007491).
2. VID 0,073071 (0/28). Vid head 1/4, chuỗi **GIỮ 0**; lag-ct đúng chiều.
3. Volkey **8/8** max 0,161. Kfvol parity max 0,2239 / W1' max 0,0297, chuỗi ≤0,0315 **GIỮ 0** đề xuất; **W1-head spike tái phát run3 — chuỗi không-spike đứt về 0 đề xuất**, theo dõi spike đợt tới.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,041; probe 57,81/56,41 + app 57,9/60,1 fps.
5. Postfix **7/8, chuỗi đề xuất 1 → 0** — start_time=0 tái phát run8 flat, tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 308:** `round308-p2/{pan308{a,b,c,d,q1..q7}-results.json, pan308c-att1-results.json, analyze308-results.txt, max308-results.txt, clock308-results.txt, head308-analysis.{py,txt}, warmup308-results.txt, volkey308-preview-run{1..8}.json, volkey308-analyze-run{1..8}.txt, kfvol308-xcheck-results-run{1..4}.json, kfvol308-analyze-run{1..4}.txt, render308{-vk,-kfvol-xcheck}-results.json, probe308-{rvk,kfvol}.json, raf308-probe-results.json, profile308-results.json, tsc308.out, verify308-out.txt, ref307/}` + `round308-p2-postfix/{measure308pf-ab-results-run{1..8}.json, measure308pf-ab-results.json, postfix308-summary.txt, render308pf-mix-run{1..8}.log, render308pf-duck-results.json + -run.log, render308pf-1clip-results.json + -run.log, preview308pf-results.json + -run.log}`.
