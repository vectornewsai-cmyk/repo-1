# PHASE9 ROUND307 P4 LIMITS — N2a #108 / PAIRS (arm AU BÁC, B-307 trong dải → HỢP chính đề xuất 33 run/18,57) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-307-P4-n`. Đợt 307 mở sched 14:35:51Z 15/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. **P4 nộp SAU FREEZE, trước hạn cứng** — DECODE GO muộn 15:57:31Z (reboot giữa pass d) + recon P2 postfix xong 16:36Z; ghi rõ, không giấu. Đợt 306 P4 thiếu cờ — đợt này nộp đủ 3 cờ.

Neo: aggregate 306 `docs/PHASE9_ROUND306_LIMITS.md` §14.2(i)(j)(q) + §10 (P4-306 thiếu cờ, parity 55/56 × 3 run trên đĩa) và `docs/PHASE9_ROUND305_P4_LIMITS.md`. Boot đầu đợt 9d3ee1eb-e967-463f-bba9-25ac317702d7 uptime -s 12:57:39Z; **reboot giữa DECODE pass d: boot mới 796822de-8975-4ca2-8c89-70a87a16e152 uptime -s 15:41:19Z** (P4 kiểm trực tiếp 15:44Z; parent phán số thứ tự). Bundle vẫn `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` (kiểm 14:41Z + 16:39Z).

**Kết quả chính:** (1) N2a #108 = HOLD UNMET 55/56 cả 3 run chính thức, chỉ fail `N2a-pitch-artifact-440` như các đợt trước; đo sau DECODE GO 15:57:31Z + gate sạch bền >180 s (run1 16:05:35Z), xong 16:15:10Z — watchdog không kích hoạt, 0 attempt sát GO/W1. (Attempt run1 đầu ~16:01Z bị cắt khi phiên công cụ khởi động lại, không report; run chính thức chạy lại 16:05:35Z — ghi rõ §1.) (2) **Arm AU (Q + Farnebäck r=3 iter=2 eps=0,05, P1 PREREG-307) BÁC theo preregister: pooled OLD stab10 20,35 (n=4, sd 1,03, khoảng 18,87–21,25; rep1 21,25, rep2 20,05), stab9v 20,36, INVALID chính 2 (stab10 t1/t2 rep1, vượt trần 1) — pooled ≥ Q 15,62 tới +4,73; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 means307 từng số. (3) **B-307 rep1 stab10 19,22 TRONG dải 16,69–19,46** (stab9v 17,40, bal 15,55, static/none 13,69, validity 15/15, FPS off 30,67 sạch tỉ lệ 0,58) → **tập HỢP chính đề xuất 32 → 33 run, stab10 pooled 18,57, stab9v 17,78 (n=99)**, parent phán. B-306 không có (P1-306 thiếu cờ). FPS: AU off 0,50/7,17 không sạch; B-307 sạch 0,58 → script P4 **37 run/0,57**; KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 0/56 vượt, max 0,049439 dB — ĐẠT, chuỗi tone đề xuất 11→12**; VID 0/28 max 0,059930 ĐẠT, **vid head 2/4** (a −0,001, b +0,029 đạt; c −0,143, d −0,194 vượt) — chuỗi GIỮ 0; **đồng hồ 0/44** → trigger (f)-266 TIẾP TỤC kích hoạt; volkey **8/8** (P4 max 0,1501, P2 max ~0,161, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0322/0,0308/0,0302/0,0278 — run1 vượt 0,0315 phía thước P4, P2 max 0,0242/0,0224/0,0245/0,0285 cả 4 đạt — lệch thước run1, chuỗi kfvol đề xuất GIỮ 0 parent phán**; postfix **8/8 run status 0 (startedZ 16:31:33–16:34:12Z), file cuối flat==nested md5 cả wav/mp4/s-variants** — md5/start_time từng run không có trên đĩa (out ghi đè, measure json không chứa md5) nên không khẳng định 8/8 sạch từng run; **chuỗi postfix parent phán trên bằng chứng này**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE P4 chỉ poll đọc, watchdog không kích hoạt.

## §0. Kit + gate

- Kit `hidden_files/round307-p4/{scratch,snap-p1}` tạo 14:42Z gate CLEAR (88 đường: round307+round306 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc, kiểm đếm 88 duy nhất); `gate307.sh` mọi ghi/chạy đo `bash gate307.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên — KHÔNG kích hoạt. **Không attempt sát GO: GO 15:57:31Z (driver-307.log P3), run1 chính thức 16:05:35Z (>180 s bền); không attempt sát W1 (0 cửa W1 quan sát được tới lúc nộp, gate CLEAR mọi poll).**
- Scripts parity/playfalse 307 + tone/volkey/kfvol/clock 307 ghi 14:42Z trước marker (sed có kiểm soát từ 306); means-307 sửa tay 16:17–16:24Z (H307/SNAP307/arm AU/RUNS AU rep1+2 + B-307/clean307, py_compile OK).
- DECODE quan sát: marker lên giữa 14:46:31–14:49:01Z (4 đường DECODE-MEASURING), driver đặt marker 14:51:15Z, long/a/b/c att1 exit=0 (14:56:58/15:11:23/15:21:57/15:33:13Z), **reboot 15:41:19Z giữa pass d**, resume d 15:44:42Z, **GO 15:57:31Z** (d resume-att1 exit=0). Trong cửa P4 chỉ poll đọc, 0 ghi.
- Reboot 15:41:19Z (boot 796822de) — P4 không process đo sống lúc reboot; gate vẫn BLOCKED sau reboot (marker ngoài /tmp còn), CLEAR sau GO 15:58:50Z.

## §1. N2a #108 — HOLD UNMET 55/56

- Attempt run1 đầu ~16:01Z bị cắt khi phiên công cụ khởi động lại (log 222 B, không report, process chết) — không tính, chạy lại chính thức.
- Run1 16:05:35–16:08:04Z, run2 16:08:10–16:11:48Z, run3 16:11:58–16:15:10Z — cả 3 sau GO + gate bền >180 s, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round307-p4/parity307-report-run{1,2,3}.json` (101.921/101.920/101.923 B); md5 `18ec7ee461d0ea876dfa796f1c393e67` / `5f4ac4b34ce4f3857b75361a197c1527` / `15ed886d42c4c718dc1a6a460fb2f64a`.

## §2. Guards

- parity-test **40 PASS** rc=0 (16:15:32–16:15:47Z); playfalse **FIX (A) kiểm chứng** rc=0 (16:15:48–16:16:04Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 16:16:04–16:16:05Z; fail-stop rc=3 đúng kỳ vọng marker giả 16:16:05Z. tsc (`apps/web`, `npx tsc --noEmit`) rc=0 16:38:16–16:39:01Z gate CLEAR + watchdog.

## §3. Yên / W1-307

- 0 cửa W1 quan sát được qua gate 88 marker tới lúc nộp; 0 ghi trong DECODE, mọi ghi ngoài cửa gate CLEAR cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AU / B HỢP / FPS / H1

### 4.1 Arm AU — BÁC theo preregister

- P1 PREREG-307: AU ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54 + INVALID ≤1; **BÁC nếu pooled ≥15,62**. P4 snapshot AU rep1 16:16:31Z, rep2 16:21:33Z (6 file snap-p1, gate CLEAR từng copy), means độc lập chạy 16:21:41Z + 16:24:24Z rc=0 — khớp P1 means307 từng số.
- **AU rep1 stab10 21,25** (stab15 20,79, stab21 21,35, stab9v 21,05, bal không có, none 1,79; INVALID chính 2 stab10 t1/t2, validity 6/15; FPS off 0,50 không sạch). **AU rep2 stab10 20,05** (stab15 20,73, stab21 19,37, stab9v 20,05, bal 19,67, none 16,81; validity 15/15; FPS off 7,17/stab10 2,42 không sạch). Lệch rep 1,19.
- **Pooled AU: stab10 20,35 (sd 1,03, khoảng 18,87–21,25, n=4), stab9v 20,36, bal 19,67.** AU−Q = +4,73/+4,82; AU−AT = −0,91. **Theo preregister: AU BÁC** (20,35 ≥ 15,62 và INVALID chính 2 > trần 1) — trục Farnebäck đóng ở dạng này; caveat gap5/eps của PREREG ứng nghiệm. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.** Static AU 2,04 cả hai rep (means control).

### 4.2 B-307 + tập rep B HỢP chính

- **B-307 rep1 stab10 19,22 TRONG dải 16,69–19,46** (snapshot 16:24:14Z, không file -OLD phía P1 nên means dùng NEW; stab15 16,38, stab21 16,59, stab9v 17,40, bal 15,55, validity 15/15, FPS off 30,67 sạch tỉ lệ 0,58). B-306 không có số đo (P1-306 thiếu cờ, aggregate §14.2(j)).
- Đề xuất cộng B-307: **HỢP chính 32 → 33 run, stab10 pooled 18,57 (n=99), stab9v 17,78** — parent phán.
- FPS sạch: B-307 0,58 là run sạch mới duy nhất → script P4 **37 run/0,57**; KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo AU rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F.** Kit/scripts 14:42Z trước marker; DECODE [~14:47Z, GO 15:57:31Z] chỉ poll đọc; sau GO chờ >180 s mới N2a; mọi ghi (N2a 16:05–16:15Z, guards/tone/clock 16:15–16:16Z, snapshot AU 16:16/16:21Z, snapshot B 16:24Z, means 16:21/16:24Z, volkey 16:30Z, kfvol 16:32Z, postfix recon 16:38Z, tsc 16:38Z, LIMITS này) gate CLEAR 88 marker `|| exit 1` cùng lệnh. Nộp sau FREEZE 16:35Z do GO muộn + reboot + postfix P2 xong 16:36Z — ghi rõ §0, trước hạn cứng 17:35Z.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

Thước P4 như 305 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms; lệch thước ~0,005–0,011 dB).

- **Tone** (`tone307-p4.py` 16:16:10Z rc=0): **0/56 vượt 0,055, max 0,049439 dB** (d, stereo-mp3, pan −0,5) → **ĐẠT, chuỗi đề xuất 11→12**. VID **0/28 vượt 0,12, max 0,059930** ĐẠT. **Vid head a −0,001, b +0,029, c −0,143, d −0,194 — 2/4**, chuỗi GIỮ 0. SWEEP dropout [0,0,0,0].
- **Đồng hồ** (`clock307-p4.py` 16:16:10Z): **0/44 ≥0,90×** (diff mean +0,045, min −0,027, max +0,113) → **trigger (f)-266 tiếp tục kích hoạt** (306: 0/44).
- **Volkey** (`volkey307-p4.py` 16:30:34Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1440/0,1292/0,1324/0,1337/0,1475/0,1496/0,1501/0,1453 → **8/8**; thước P2 max tương ứng 0,155/0,140/0,143/0,144/0,158/0,160/0,161/… cũng 8/8 — hai thước cùng đạt, không spike như 305.
- **Kfvol** (`kfvol307-p4.py` 16:32:33Z rc=0): W1' v2 max P4 = 0,0322/0,0308/0,0302/0,0278 → run1 vượt 0,0315 phía thước P4 (3/4); P2 W1' v2 max = 0,0242/0,0224/0,0245/0,0285 → 4/4. Lệch thước run1 0,008 — **chuỗi kfvol đề xuất GIỮ 0, parent phán** (chuỗi đã về 0 đợt 306). W1-head v2 max P4 run4 0,1528, không spike ≥0,4.
- **Postfix** (8 run startedZ 16:31:33–16:34:12Z, `round307-p2-postfix/measure307pf-ab-results-run{1..8}.json`): cả 8 run 4 case status 0; file cuối trên đĩa flat240.wav==nested240.wav md5 `9247185e…`, flat240.mp4==nested240.mp4 `6318429b…`, s-variants khớp `63f9fad3…`; start_time format file cuối 0 cả flat/nested. **Md5/start_time từng run không có trên đĩa** (out ghi đè mỗi run, measure json chỉ status/dur) — P4 không khẳng định sạch 8/8 từng run; chuỗi postfix parent phán.

## §8. Push #12 — không đổi, chờ user

- Theo (c)-306: 264–306 = 584 batch / 1.357 entry / 1.206 distinct / 1.195 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND307_P4_LIMITS.md` (+ `.done`), `scripts/parity307-run.mjs`, `scripts/parity307-run-test.mjs`, `scripts/playfalse307-run.mjs`, `scripts/playfalse-trigger307.test.ts`. Bản chính `hidden_files/round307-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round307-p4/`: parity307-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 8 file AU/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop + out/log.

## §10. Đề xuất cho parent / T10

1. Arm AU BÁC (pooled n=4 stab10 20,35 ≥ Q 15,62, stab9v 20,36, INVALID chính 2) — trục Farnebäck đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-307 19,22 trong dải → **HỢP chính đề xuất 33 run/18,57 (stab9v 17,78)**; B-306 không có; FPS script 37/0,57.
3. N2a #108 HOLD UNMET 55/56 (3 run sau GO + gate bền >180 s, watchdog không kích hoạt; attempt run1 đầu bị cắt do phiên khởi động lại, chạy lại chính thức); boot 9d3ee1eb → reboot 15:41:19Z boot 796822de — parent phán; P4 0 F, nộp sau FREEZE trước hạn cứng (GO muộn + reboot).
4. Recon P2: **tone 0/56 max 0,049439 ĐẠT chuỗi đề xuất 11→12**; VID 0/28 max 0,059930, **vid head 2/4 GIỮ 0**; **đồng hồ 0/44 trigger tiếp**; volkey **8/8 hai thước**; **kfvol lệch thước run1 (P4 0,0322 vượt, P2 0,0242 đạt) chuỗi đề xuất GIỮ 0**; postfix **8/8 status 0 + file cuối flat==nested, md5 từng run không trên đĩa — parent phán chuỗi**.
5. Push #12 giữ nguyên chờ user.
