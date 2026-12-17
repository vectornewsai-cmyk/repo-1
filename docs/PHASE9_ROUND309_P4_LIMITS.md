# PHASE9 ROUND309 P4 LIMITS — N2a #110 / PAIRS (arm AW BÁC pooled 19,56 n=5, INVALID chính 1; B-309 19,27 TRONG dải → HỢP chính đề xuất 34 run/≈18,59) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-309-P4-n`. Đợt 309 mở sched 20:35:51Z 15/12/2026; FREEZE 22:35Z; hạn cứng 23:35Z. **P4 nộp SAU FREEZE, trước hạn cứng** — N2a/guards xong sớm 20:50Z trước DECODE, nhưng recon P2 chỉ đủ dữ kiện 22:39:56Z (pan309a hỏng lần đầu, P2 chạy lại xong 22:39Z; volkey/kfvol/postfix xong 22:30–22:34Z); ghi rõ, không giấu. Neo: aggregate 308 `docs/PHASE9_ROUND308_LIMITS.md` §14.2(q) + §10 P4-308 và `docs/PHASE9_ROUND308_P4_LIMITS.md`. Boot đầu lane 4c389910-0d7c-46a3-9169-79290fef5c4e uptime -s 20:34:59Z → **reboot 21:57:00Z boot 045ef44a-4982-4e85-897f-82c21b6484ce** (kiểm trực tiếp 21:59Z + 22:40Z, không đổi suốt phần recon; parent phán số thứ tự). Bundle vẫn `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` (kiểm 20:43Z + 22:40Z).

**Kết quả chính:** (1) N2a #110 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440`; đo TRƯỚC DECODE marker (20:46–20:50Z, gate CLEAR, watchdog không kích hoạt). (2) **Arm AW (Q + Gabor filter-bank magnitude λ=6, P1 PREREG-309) BÁC theo preregister: pooled OLD stab10 19,56 (n=5, sd 1,27, khoảng 18,41–21,53; rep1 18,90, rep2 20,00), stab9v 18,53, bal 17,43, INVALID chính 1 (P1) — pooled ≥ Q 15,62 tới +3,94; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 means309 từng số. (3) **B-309 rep1 stab10 19,27 TRONG dải 16,69–19,46** (stab9v 17,91, bal 16,61, validity 15/15, FPS off 36,48 sạch tỉ lệ 0,56) → **đề xuất cộng HỢP chính 33 → 34 run, stab10 pooled ≈18,59, stab9v ≈17,79** (suy từ pooled thô script 18,72 n=105 loại B-308 23,00/19,36; parent phán). FPS: AW rep1 off 16,56 không sạch, AW rep2 off 29,85 sạch tỉ lệ 0,13, B-309 sạch 0,56 → script P4 **39 run/0,56**; KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 0/56 vượt, max 0,048919 dB — ĐẠT, chuỗi tone đề xuất 13→14**; VID 0/28 max 0,097255 ĐẠT, **vid head 3/4** (a −0,015, b −0,014, c −0,029 đạt; d −0,098 vượt) — chuỗi GIỮ 0; **đồng hồ 7/44 ≥0,90×** (diff mean +0,028, min −0,033, max +0,102) — parent phán trigger (f)-266; volkey **8/8** (P4 max 0,1515, P2 max 0,162, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0267/0,0281/0,0264/0,0312 cả 4 ≤0,0315, P2 max 0,0242/0,0278/0,0299/0,0246 cả 4 đạt — hai thước cùng đạt, parity max P4 0,0343/P2 0,0261, không spike — chuỗi kfvol đề xuất 0→1 parent phán**; postfix **7/8 run flat==nested md5 + start_time 0,978/0,978; run7 nested start_time=0 (flat 0,978), md5 nested≠flat, aligned dL/dR ≤0,012 — KHÔNG sạch 8/8, chuỗi postfix GIỮ 0 đề xuất**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE P4 chỉ poll đọc, watchdog giết tsc đúng lúc marker lên 20:50:50Z.

## §0. Kit + gate

- Kit `hidden_files/round309-p4/{scratch,snap-p1}` tạo 20:43:50Z gate CLEAR (88 đường: round309+round308 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc, kiểm đếm 88); `gate309.sh` mọi ghi/chạy đo `bash gate309.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên. Scripts parity/playfalse/tone/clock/volkey/kfvol/wide 309 ghi 20:43–20:45Z trước marker; means-309 sửa tay 22:06Z (H309/SNAP309/arm AW/RUNS AW rep1+2 + B-309, py_compile OK) + vá fallback log FPS `-stdout` 22:25Z.
- DECODE quan sát: marker 20:50:50Z (watchdog giết tsc309 đang chạy, rc killed=1 — không ghi trong cửa), driver marker 20:55:50Z, long OK 21:01:07Z, normal-a 21:23:16Z, normal-b 21:33:01Z, normal-c 21:45:35Z, normal-d + **GO 21:56:16Z**. Trong cửa P4 chỉ poll đọc, 0 ghi.
- Reboot 21:57:00Z (boot 045ef44a) ngay sau GO; tsc chạy lại sau reboot 22:00:00–22:04:05Z rc=0 gate CLEAR + watchdog.

## §1. N2a #110 — HOLD UNMET 55/56

- Run1 20:46:36–20:47:44Z, run2 20:48:11–20:49:08Z, run3 20:49:08–20:50:02Z — cả 3 trước DECODE marker 20:50:50Z, gate CLEAR, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round309-p4/parity309-report-run{1,2,3}.json` (101.921/101.919/101.919 B); md5 `c030c8c4d5b3a410ea311a148b577948` / `1974cbb2323ed4128c13ec21c3029584` / `fd1b156a188c08d404fa8a773ac0e555`.

## §2. Guards

- parity-test **40 PASS** rc=0 (20:45:37–20:45:42Z); playfalse **FIX (A) kiểm chứng** rc=0 (20:45:51–20:46:09Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 20:46:10Z; fail-stop rc=3 đúng kỳ vọng marker giả 20:46:25Z (check-gate309.sh viết mới thật). tsc (`apps/web`, `npx tsc --noEmit`) attempt1 bị watchdog giết 20:50:50Z khi DECODE marker lên; chạy lại rc=0 22:00:00–22:04:05Z gate CLEAR + watchdog.

## §3. Yên / W1-309

- 0 cửa W1 quan sát được qua gate 88 marker tới lúc nộp; 0 ghi trong DECODE, mọi ghi ngoài cửa gate CLEAR cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AW / B HỢP / FPS / H1

### 4.1 Arm AW — BÁC theo preregister

- P1 PREREG-309: AW ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54 + INVALID ≤1; **BÁC nếu pooled ≥15,62**. P4 snapshot AW rep1 22:13:37Z, rep2 22:20:36Z (6 file snap-p1, gate CLEAR từng copy), means độc lập chạy 22:25:42Z rc=0 — khớp P1 means309 từng số.
- **AW rep1 stab10 18,90** (stab15 17,00, stab21 19,46, stab9v 18,57, bal 19,16, none 13,59; validity 9/15, INVALID chính 1 theo P1; FPS off 16,56 không sạch). **AW rep2 stab10 20,00** (stab15 17,49, stab21 18,04, stab9v 18,51, bal 16,27, none 13,59; validity 15/15; FPS off 29,85 sạch tỉ lệ 0,13). Lệch rep 1,10.
- **Pooled AW: stab10 19,56 (sd 1,27, khoảng 18,41–21,53, n=5), stab9v 18,53, bal 17,43.** AW−Q = +3,94/+2,99; AW−AV = +2,29. **Theo preregister: AW BÁC** (19,56 ≥ 15,62) — trục Gabor-magnitude λ6 đóng ở dạng này. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.** Static AW 2,04/2,04 (means control).

### 4.2 B-309 + tập rep B HỢP chính

- **B-309 rep1 stab10 19,27 TRONG dải 16,69–19,46** (snapshot 22:25:00Z; stab15 16,77, stab21 17,71, stab9v 17,91, bal 16,61, validity 15/15, FPS off 36,48 sạch tỉ lệ 0,56).
- Đề xuất cộng: **HỢP chính 33 → 34 run, stab10 pooled ≈18,59 (n=102), stab9v ≈17,79** — parent phán. (Means script pooled thô arm B 18,72 n=105 gồm cả B-308 ngoài dải — không phải HỢP chính; số ≈ suy weighted loại B-308.)
- FPS sạch mới: AW rep2 0,13 + B-309 0,56 → script P4 **39 run/0,56**; KHÔNG ĐẠT 1,00× không đổi, parent phán pooled chính.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo AW rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F.** Kit/scripts 20:43–20:45Z trước marker; N2a/guards 20:45–20:50Z trước DECODE marker 20:50:50Z (watchdog giết tsc đúng lúc marker lên, không ghi trong cửa); DECODE [20:50:50Z, GO 21:56:16Z] chỉ poll đọc; sau GO/reboot mọi ghi (tsc 22:00Z, means sửa 22:06Z, snapshot AW 22:13/22:20Z, snapshot B 22:25Z, means 22:25Z, volkey 22:30Z, kfvol 22:33Z, postfix recon 22:36Z, tone/clock 22:39Z, LIMITS này) gate CLEAR 88 marker `|| exit 1` cùng lệnh. Nộp sau FREEZE 22:35Z do recon P2 chỉ đủ 22:39Z (pan309a chạy lại) — ghi rõ §0, trước hạn cứng 23:35Z.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

Thước P4 như 308 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms; lệch thước ~0,005–0,011 dB). Pan309a lần đầu hỏng (chỉ input cases, analyze/clock P2 KeyError), P2 chạy lại startedZ 22:38:25Z; tone/clock P4 chạy trên bản chạy lại 22:39:56Z rc=0.

- **Tone** (`tone309-p4.py`): **0/56 vượt 0,055, max 0,048919 dB** (c, stereo-mp3-steps, pan −0,5) → **ĐẠT, chuỗi đề xuất 13→14**. VID **0/28 vượt 0,12, max 0,097255** ĐẠT. **Vid head a −0,015, b −0,014, c −0,029, d −0,098 — 3/4**, chuỗi GIỮ 0. SWEEP dropout [0,0,0,0].
- **Đồng hồ** (`clock309-p4.py`): **7/44 ≥0,90×** (a 4/4, b 2/4, c/d 0/4, q3 1/4, q còn lại 0/4; diff mean +0,028, min −0,033, max +0,102) — parent phán trigger (f)-266 / chuẩn (ii).
- **Volkey** (`volkey309-p4.py` 22:30:44Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1474/0,1483/0,1415/0,1330/0,1515/0,1395/0,1449/0,1286 → **8/8**; thước P2 max tương ứng 0,158/0,159/0,152/0,144/0,162/0,150/0,156/0,139 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol309-p4.py` 22:33:38Z rc=0): W1' v2 max P4 = 0,0267/0,0281/0,0264/0,0312 → cả 4 ≤0,0315; P2 W1' v2 max = 0,0242/0,0278/0,0299/0,0246 → cả 4 đạt. Hai thước cùng đạt, parity max P4 0,0343 / P2 0,0261, W1-head không spike (P4 max 0,0232) — **chuỗi kfvol đề xuất 0→1, parent phán**.
- **Postfix** (8 run startedZ 22:32:32–22:34:13Z, `round309-p2-postfix/measure309pf-ab-results-run{1..8}.json`): cả 8 run 4 case status 0; **run1–6,8 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0; **run7 nested start_time=0, flat 0,978, md5 nested wav `5fc2ecd2…` ≠ flat `9247185e…`, nested mp4 `af1e35a4…` ≠ flat `6318429b…`, aligned dL/dR −0,001/+0,012** — start_time=0 tái phát phía nested. **KHÔNG sạch 8/8 (7/8), chuỗi postfix GIỮ 0 đề xuất, parent phán**.

## §8. Push #12 — không đổi, chờ user

- Theo (c)-308: 264–308 = 612 batch / 1.416 entry / 1.262 distinct / 1.251 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND309_P4_LIMITS.md` (+ `.done`), `scripts/parity309-run.mjs`, `scripts/parity309-run-test.mjs`, `scripts/playfalse309-run.mjs`, `scripts/playfalse-trigger309.test.ts`. Bản chính `hidden_files/round309-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round309-p4/`: parity309-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file AW/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop/check-gate + out/log.

## §10. Đề xuất cho parent / T10

1. Arm AW BÁC (pooled n=5 stab10 19,56 ≥ Q 15,62, stab9v 18,53, INVALID chính 1) — trục Gabor-magnitude λ6 đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-309 19,27 trong dải → **HỢP chính đề xuất 34 run/≈18,59 (stab9v ≈17,79)**; FPS script 39/0,56.
3. N2a #110 HOLD UNMET 55/56 (3 run trước DECODE marker, watchdog không kích hoạt; tsc bị watchdog giết đúng lúc marker lên rồi chạy lại rc=0 sau reboot); boot 4c389910 → reboot 21:57:00Z boot 045ef44a — parent phán; P4 0 F, nộp sau FREEZE trước hạn cứng (recon P2 đủ 22:39Z).
4. Recon P2: **tone 0/56 max 0,048919 ĐẠT chuỗi đề xuất 13→14**; VID 0/28 max 0,097255, **vid head 3/4 GIỮ 0**; **đồng hồ 7/44 parent phán trigger**; volkey **8/8 hai thước**; **kfvol W1' hai thước cùng đạt 4/4, parity không spike — chuỗi đề xuất 0→1**; postfix **7/8 sạch, run7 nested start_time=0 md5 lệch — chuỗi GIỮ 0**.
5. Push #12 giữ nguyên chờ user.
