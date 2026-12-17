# PHASE9_ROUND314_P2_LIMITS — P2-314 (tone/VID/vid head/volkey/kfvol/đồng hồ/probe/postfix — bundle Y0EnfW16 GIỮ, tone ĐẠT max 0,052502 dB 0/56 chuỗi đề xuất 3→4, đồng hồ 0/44 trigger kích hoạt tiếp đề xuất, vid head 1/4 chuỗi GIỮ 0, volkey 8/8 max 0,162, kfvol parity max 0,0840 vượt 0,0315 / W1' max 0,0297 đạt, không W1-head spike, postfix attempt1 mix1 bẩn+trùng W1 (tự khai ứng viên) rerun sạch, 8 run sạch sau rerun chuỗi đề xuất parent phán, DECODE GO ~15:17:44Z poll, reboot giữa DECODE 15:10:27Z, nộp trước FREEZE 16:35Z)

Đợt 314 mở sched 14:35:51Z 16/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. Setup/verify kit 14:37–14:39Z trước DECODE. DECODE: marker thấy qua poll 14:43:34Z, clear 14:46:34Z (smoke), marker lại 14:46:44Z (driver); **reboot 15:10:27Z giữa driver** (boot 041842c6 → 1e5edbca), marker /tmp mất rồi trở lại 15:12:43Z (P3 resume), **GO poll clear 15:17:44Z**. Đo chính 15:18:20–16:08Z.
Mọi lần ghi/chạy nặng gate-check `|| exit 1` thật 26 đường marker DECODE/W1 + biến thể MEASURING trong cùng lệnh trước redirect/chạy (gatewait chờ khi W1 mở); watcher mọi run nặng, **1 watch-log** (pf314-mix1, §5/§7 — tự khai). LIMITS soạn ở /tmp, copy sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 313 (§14.2 (i)(q)-313):** tone ĐẠT max 0,046220 dB 0/56 bundle Y0EnfW16, chuỗi 3; VID 0/28 max 0,062799; vid head P2 2/4, chuỗi GIỮ 0; đồng hồ 0/44 trigger kích hoạt tiếp; volkey 8/8 max 0,162; kfvol parity max 0,0841 vượt / W1' max 0,0299 đạt, chuỗi ≤0,0315 GIỮ 0; postfix 8/8 sạch, chuỗi 1. Việc P2-314 theo (q)-313: tone bundle Y0EnfW16 chuỗi 3 + đồng hồ 0/44 trigger kích hoạt + vid head + volkey/postfix/kfvol theo dõi + nộp trước FREEZE.
- **Boot: HAI boot — mở `041842c6-b9e0-41b7-9e31-7d8c3ce1eec2` uptime -s 14:35:08Z (setup/verify + chờ DECODE); reboot 15:10:27Z sang `1e5edbca-ff51-4713-946b-27596ff1679a`** (giữa DECODE driver, trước mọi đo chính; mọi đo 314 trên boot mới). Số thứ tự reboot/boot do T01/T2/parent phán.
- **Bundle: GIỮ `index-Y0EnfW16.js` (md5 `59198dc76e53fd70a06f6293eca99a7f`, kiểm 14:38Z + mọi pan bundleName Y0EnfW16)**. `audioEngine.ts` md5 `4cc961dd…`, `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 14:39Z).
- **DECODE-314 (P3 thẩm quyền):** gate P2 sạch 14:37–14:39Z (setup/verify); marker thấy 14:43:34Z, clear 14:46:34Z, marker lại 14:46:44Z; reboot 15:10:27Z cắt poller (marker repo/hidden còn, /tmp mất), /tmp marker trở lại 15:12:43Z, GO poll clear **15:17:44Z**. Trong cửa DECODE P2 chỉ poll stdout + đọc file, không ghi, không chạy nặng. **Tự khai process redirect: không process redirect-file nào của P2 còn sống khi marker lên** (verify xong 14:39:40Z; poller chỉ stdout).
- **W1-314: 1 ứng viên TỰ KHAI** — pf314-mix1 attempt1 (§5): gatewait qua lúc ~15:58:5xZ nhưng W1-ACTIVE lên giữa run (watch-log FLAG-HIEN từ 15:59:02Z, run 15:58:54–15:59:18Z), file out/ postfix ghi trong cửa W1, guarded-write từ chối ghi results JSON (in stdout vào log). Các run nặng khác gate CLEAR lúc bắt đầu + watcher 0 watch-log. Chờ scan birth/mtime đối chiếu cửa thật (T4/T10/parent phán FINAL — caveat/F).
- **Kit:** `hidden_files/round314-p2/` + `round314-p2-postfix/`, clone từ kit 313, dữ kiện 313 → `ref313/` (52 file) + `ref313pf/` (24 file), rename digit-safe 313→314; `head314-analysis.py` nhãn 313/314 + ref313 (sửa tay gate CLEAR); GATE_MARKERS mọi script đo + gate314.sh + watch-flag314 đủ 26 đường. Postfix ghi md5/start_time từng run (`postfix314-summary.txt`).
- **Verification kit: KHỚP trên dữ kiện 313 thật** (14:39Z, gate CLEAR, trước DECODE; dữ kiện 313 stage dưới tên 314 + khóa render r313→r314 rồi dọn trước đo thật): tone max 0,046220 / VID 0,062799 khớp từng số; clock 0/44 diff +0,058. Bằng chứng: `round314-p2/verify314-out.txt`.

## §1. Verdict — ĐO MỚI 314 (parent quyết FINAL ở §14.2-314)

- **Tone: ĐẠT — max 0,052502 dB, 0/56 ô kênh ngoài cửa sổ đầu vượt** (ngưỡng 0,055 dB) trên bundle Y0EnfW16 (giữ). Max ở pass a, stereo-mp3-steps pan −0,5 L +0,052502. Pass a/b/c/d max lần lượt 0,052502 / 0,050176 / 0,048737 / 0,047474 dB. Chuỗi đề xuất **3 → 4**. Gồm cửa sổ đầu 1/64 vượt, max gồm đầu = 0,151221 (pass d wav cửa sổ đầu −0,151221). Loop-wrap 0 cả 16 case.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,053701 dB** (pass a, +0,0 R) — biên 0,066299 dB (313: 0,062799). VID gồm đầu = 0,194424 dB (pass c cửa sổ đầu −0,194424; **3/32 vượt gồm đầu**).
- **Vid head: 1/4 — chuỗi đề xuất GIỮ 0** (313: 2/4). Head a **−0,187** / b **−0,103** / c **−0,194** / d **−0,177** dB. Mean ct đầu 0,304/0,298/0,288/0,282 s; warmup 313/195/184/165, load1 đầu pass 1,57/1,42/0,76/0,45. Dropout thực [0,0,0,0]; loop-wrap vid 0 cả 4.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,162 dB** — run1–8 max 0,159/0,138/0,153/0,160/0,159/0,159/0,159/0,162 dB. Lag-fit 36–39 ms, residual 0,017–0,031 dB. `probe314-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): W1' 4/4 ĐẠT, max 0,0297 dB ≤ 0,0315; parity 5 cửa sổ max 0,0840 dB > 0,0315 — chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ run2/run3; run1 0,0250 + run4 0,0234 đạt). Parity từng run 0,0250/0,0837/0,0840/0,0234. W1' v2 max từng run 0,0239/0,0294/0,0297/0,0263. `probe314-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát theo ngưỡng 0,4** — v2 max từng run 0,0106/0,1654/0,1626/0,0047 dB. Chuỗi không-spike đề xuất **5 → 6** (nền 313 đề xuất 4→5 — parent phán số nền).
- **Đồng hồ: 0/44 case ≥0,90×** (313: 0/44) — mọi pass 0/4; rAF trung bình pass 30,1–34,7 fps, warmup 165–313. **Trigger (f)-266 KÍCH HOẠT TIẾP đề xuất** (0/44 ≤ 5/44). Diff trung bình +0,044 (min −0,048 / max +0,105). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) đề xuất **GIỮ 0**.
- **Probe rAF (16:05Z): 60,10 fps idle / 60,10 fps loaded** (601/602 frame, gap max 16,8/16,8 ms). **Profile app: 60,1 idle (longtask 0) / 60,0 loaded fps (longtask 0)** (bundle Y0EnfW16, load1 1,12 lúc 16:05Z).
- **Postfix: attempt1 mix1 BẨN + trùng cửa W1 (tự khai, §5); rerun mix1 sạch; 8 run sạch sau rerun** (flat==nested byte-identical, wav `9247185e`, mp4 `6318429b`, start_time flat/nested 0,978/0,978; bản s sạch `63f9fad3`/`999499c0`, start_time 0/0) — **chuỗi sạch đề xuất parent phán** (nếu attempt bẩn tính: chuỗi 1 → 0; nếu rerun thay thế như tiền lệ rerun sau reboot: 1 → 2). Ducking M1 −25,297/−25,320 (khớp), md5 duck `5fe7b147`/`8bff6101`, duckoff `bca0ea2d`/`6302d432`; 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp), md5 `1b0e264c`/`65625930`; preview đa-lá max |Δ| aligned 0,0138 dB (ref run8 phía nested sạch).
- **tsc: exit 0** (16:08Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE; 1 ứng viên W1 (pf314-mix1 attempt1).** **Nộp trước FREEZE 16:35Z**, đủ 3 cờ.

## §2. Tone / VID / vid head (render 15:18Z; pan a–d/q1–q7 15:18–15:30Z, boot 1e5edbca, bundle Y0EnfW16)
### §2.1 Tone — max 0,052502 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **0,052502** (mp3 −0,5 L) | 1,57 | 313 |
| b | 0,050176 (mp3 −0,5 R) | 1,42 | 195 |
| c | 0,048737 (mp3 −0,5 L) | 0,76 | 184 |
| d | 0,047474 (mp3 −0,5 R) | 0,45 | 165 |
Chuỗi đề xuất 3 → 4. Gồm cửa sổ đầu: 1/64 vượt (d wav −0,151221). Input RMS 0,0442 (−27,09 dBFS).
### §2.2 VID — max 0,053701 dB, 0/28 ĐẠT
a **0,053701** (gồm đầu 0,186777) / b 0,051065 (gồm đầu 0,103452) / c 0,051278 (gồm đầu 0,194424) / d 0,051167 (gồm đầu 0,177475) dB (max ngoài đầu từng pass). Biên 0,066299 dB.
### §2.3 Vid head — 1/4, chuỗi đề xuất GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,187** | 0,304 | 313 |
| b | **−0,103** | 0,298 | 195 |
| c | **−0,194** | 0,288 | 184 |
| d | **−0,177** | 0,282 | 165 |
Dropout thực **[0,0,0,0]**.

## §3. Volkey v2 8/8 + kfvol W1' 4/4 max 0,0297, parity max 0,0840 vượt, không spike (volkey 15:31–15:47Z; kfvol 15:47–15:49Z)
Volkey v2 max từng run: 0,159 / 0,138 / 0,153 / 0,160 / 0,159 / 0,159 / 0,159 / 0,162 dB — **8/8 ĐẠT**. Lag-fit 36–39 ms; residual 0,017–0,031 dB. `probe314-rvk.json` start_time 0,0.
Kfvol parity 5 cửa sổ: run1 0,0250 / run2 0,0837 / run3 **0,0840** / run4 0,0234 dB — 2/4 vượt 0,0315. W1' v2 max 0,0297 ≤ 0,0315 cả 4 run. **Chuỗi ≤0,0315 đề xuất GIỮ 0** (parity vỡ, W1' vẫn đạt — hai thước lệch). W1-head v2 max từng run: 0,0106 / 0,1654 / 0,1626 / 0,0047 — **không spike (ngưỡng 0,4), chuỗi không-spike đề xuất 5 → 6**.

## §4. Đồng hồ — 0/44, trigger kích hoạt tiếp đề xuất (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 313 | 34,7 | +0,062 |
| b | 0/4 | 195 | 33,3 | +0,005 |
| c | 0/4 | 184 | 30,8 | +0,038 |
| d | 0/4 | 165 | 30,3 | +0,040 |
| q1 | 0/4 | 198 | 34,7 | +0,060 |
| q2 | 0/4 | 185 | 32,9 | +0,050 |
| q3 | 0/4 | 198 | 33,6 | +0,086 |
| q4 | 0/4 | 206 | 33,1 | +0,062 |
| q5 | 0/4 | 173 | 30,1 | +0,025 |
| q6 | 0/4 | 191 | 30,7 | +0,020 |
| q7 | 0/4 | 181 | 31,4 | +0,036 |
Tổng **0/44** (313: 0/44); diff toàn đợt **+0,044** (min −0,048 / max +0,105). Chuẩn (ii) GIỮ NGUYÊN, chuỗi chuẩn (ii) đề xuất GIỮ 0.
Probe rAF (16:05Z): idle **60,10** / loaded **60,10 fps**, gap max 16,8/16,8 ms. Profile app (16:05Z, load1 1,12, Y0EnfW16): **60,1 idle (longtask 0) / 60,0 loaded (longtask 0)**.

## §5. Postfix — attempt1 mix1 bẩn+W1, rerun sạch, 8 run sạch sau rerun (mix 15:58–16:04Z chờ W1; duck/1clip/preview 16:04–16:05Z; rerun mix1 16:07Z)
**Attempt1 mix1 (15:58:54–15:59:18Z): BẨN** — flat240 start_time 0 vs nested240 0,978, flat240.wav md5 `5fc2ecd2` ≠ nested `9247185e` (bản s sạch); đồng thời **W1-ACTIVE lên giữa run** (watch-log FLAG-HIEN từ 15:59:02Z; gatewait đã qua trước khi W1 mở, guarded-write từ chối ghi results JSON — JSON in stdout vào `render314pf-mix-run1.log`). **Tự khai ứng viên ghi-trong-cửa W1: file out/ postfix của attempt1.** Rerun mix1 16:07:08–16:07:22Z gate CLEAR sạch (md5/start_time khớp chuẩn).
8 run sạch sau rerun (md5/start_time §1, từng run trong `measure314pf-ab-results-run{1..8}.json` + `postfix314-summary.txt`; run1 = rerun) — **chuỗi sạch đề xuất parent phán** (attempt bẩn tính → 1→0; rerun thay thế → 1→2). render.js không đổi `fac778ec`.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối), md5 §1. 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0138 dB** (ref run8 nested).

## §6. Render đối chiếu + tsc
Render 15:18Z: RMS khớp 263–313 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0**.

## §7. DECODE / W1 / boot + các luồng khác (lúc P2 đóng)
DECODE marker thấy 14:43:34Z, clear 14:46:34Z, marker lại 14:46:44Z, reboot 15:10:27Z giữa driver, GO poll clear 15:17:44Z; số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 1 ứng viên tự khai (pf314-mix1 attempt1, §5);** W1 cửa quan sát qua gate: mở ~15:50:25Z–15:53:45Z, lại ~15:54–15:58:22Z, lại ~15:59:02–16:03:03Z (gatewait chặn P2 ngoài attempt1). Số cửa W1 thật do T4 (thẩm quyền)/T10/parent.
**Boot:** 041842c6 (mở) → reboot 15:10:27Z → 1e5edbca (mọi đo chính). Bundle Y0EnfW16 giữ; render.js/audioEngine không đổi.
Đã nộp .done lúc P2 đóng: P1, P3, T01, T1, T2, T4, T56, T5, T7, T8, T9 (11 lane, kiểm 16:08Z). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate. **Nộp trước FREEZE 16:35Z**, đủ 3 cờ.

## §8. Verification + thiếu sót
Verification kit khớp trên dữ kiện 313 (§0). Thiếu sót trung thực: (1) **Vid head 1/4** (a −0,187, c −0,194, d −0,177) — chuỗi GIỮ 0. (2) **Tone gồm cửa sổ đầu 1/64 vượt** (d wav −0,151221; verdict ngoài đầu 0/56 ĐẠT). (3) **Kfvol parity 0,0840 vượt** (2/4 run) — chuỗi ≤0,0315 đề xuất GIỮ 0; W1' max 0,0297 đạt. (4) **Đồng hồ 0/44** — trigger kích hoạt tiếp đề xuất, chuẩn (ii) vẫn xa. (5) **Reboot 15:10:27Z giữa DECODE** — poller P2 bị cắt, GO theo poll clear 15:17:44Z (P3 thẩm quyền). (6) **Postfix attempt1 mix1 bẩn + trùng W1** — tự khai ứng viên, rerun sạch, chuỗi đề xuất parent phán.
Tone ĐẠT 0/56, volkey 8/8, VID 0/28 đạt, postfix 8 run sạch sau rerun, probe/profile ~60 fps, tsc exit 0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 315 (parent quyết FINAL ở §14.2-314)
1. Tone chuỗi **3 → 4** đề xuất (max 0,052502, 0/56, bundle Y0EnfW16 giữ).
2. VID 0,053701 (0/28). Vid head 1/4, chuỗi **GIỮ 0**.
3. Volkey **8/8** max 0,162. Kfvol parity max 0,0840 / W1' max 0,0297, chuỗi ≤0,0315 **GIỮ 0** đề xuất; **không W1-head spike — chuỗi không-spike 5 → 6 đề xuất**.
4. Đồng hồ **0/44, trigger (f)-266 kích hoạt tiếp** đề xuất, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,044; probe 60,10/60,10 + app 60,1/60,0 fps.
5. Postfix **attempt1 bẩn+W1 tự khai, rerun sạch, 8 run sạch** — chuỗi đề xuất parent phán; tiếp tục ghi md5/start_time từng run.
6. **W1/DECODE: 1 ứng viên W1 tự khai, 0 DECODE — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 giữ nguyên.**

---
**Phụ lục — dữ kiện P2 đợt 314:** `round314-p2/{pan314{a,b,c,d,q1..q7}-results.json, analyze314-results.txt, max314-results.txt, clock314-results.txt, head314-analysis.{py,txt}, warmup314-results.txt, volkey314-preview-run{1..8}.json, volkey314-analyze-run{1..8}.txt, kfvol314-xcheck-results-run{1..4}.json, kfvol314-analyze-run{1..4}.txt, render314{-vk,-kfvol-xcheck}-results.json, probe314-{rvk,kfvol}.json, raf314-probe-results.json, profile314-results.json, tsc314.out, verify314-out.txt, ref313/}` + `round314-p2-postfix/{measure314pf-ab-results-run{1..8}.json, measure314pf-ab-results.json, postfix314-summary.txt, render314pf-mix-run{1..8}.log, render314pf-mix-run1rerun.log, render314pf-duck-results.json + -run.log, render314pf-1clip-results.json + -run.log, preview314pf-results.json + -run.log}` + watch-log `/tmp/round314-p2/pf314-mix1-watch.log`.
