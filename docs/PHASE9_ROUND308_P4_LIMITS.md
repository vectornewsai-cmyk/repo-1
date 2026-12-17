# PHASE9 ROUND308 P4 LIMITS — N2a #109 / PAIRS (arm AV BÁC pooled 17,27; B-308 23,00 NGOÀI dải → HỢP chính GIỮ 33 run/18,57) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-308-P4-n`. Đợt 308 mở sched 17:35:51Z 15/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. **P4 nộp SAU FREEZE, trước hạn cứng** — DECODE GO 19:06:36Z (driver-308), N2a 3 run dưới tải nặng xong 19:23:54Z, recon P2 (volkey/kfvol/postfix) xong 19:47Z; ghi rõ, không giấu (mục tiêu nộp trước FREEZE không đạt vì GO muộn + dữ kiện P1/P2 chỉ đủ sau 19:40Z). Neo: aggregate 307 `docs/PHASE9_ROUND307_LIMITS.md` §14.2(i)(j)(q) + §10 và `docs/PHASE9_ROUND307_P4_LIMITS.md`. Boot đầu lane quan sát 796822de (15:41:19Z) → **reboot trước khi P4 dựng kit: boot bc0490d0-a2c8-4653-b068-a3a74516fc37 uptime -s 17:43:11Z** (kiểm trực tiếp 18:10Z + 19:48Z, không đổi suốt phần đo; parent phán số thứ tự). Bundle vẫn `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` (kiểm 17:5xZ + 19:47Z).

**Kết quả chính:** (1) N2a #109 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440`; đo sau DECODE GO 19:06:36Z + gate sạch bền ~180 s (run1 19:09:38Z), xong 19:23:54Z — watchdog không kích hoạt, 0 attempt sát GO/W1. (2) **Arm AV (Q + projection-profile bands=8, P1 PREREG-308) BÁC theo preregister: pooled OLD stab10 17,27 (n=6, sd 1,08, khoảng 15,28–18,00; rep1 17,54, rep2 17,01), stab9v 16,74, bal 16,22, INVALID chính 0 (P1) — pooled ≥ Q 15,62 tới +1,65; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 means308 từng số. (3) **B-308 rep1 stab10 23,00 NGOÀI dải trên 16,69–19,46** (stab9v 19,36, bal 18,81, validity 15/15, FPS off 12,98 không sạch) → **LOẠI khỏi tập HỢP chính; HỢP chính GIỮ 33 run, stab10 pooled 18,57, stab9v 17,78**, parent phán. FPS: AV off 5,58/6,82 + B-308 off 12,98 đều không sạch → script P4 **GIỮ 37 run/0,57**; KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 0/56 vượt, max 0,047509 dB — ĐẠT, chuỗi tone đề xuất 12→13**; VID 0/28 max 0,073071 ĐẠT, **vid head 1/4** (a −0,031 đạt; b −0,310, c −0,362, d −0,151 vượt) — chuỗi GIỮ 0; **đồng hồ 0/44** → trigger (f)-266 TIẾP TỤC kích hoạt; volkey **8/8** (P4 max 0,1499, P2 max 0,161, hai thước cùng đạt); **kfvol W1' v2 P4 max 0,0273/0,0278/0,0291/0,0290 cả 4 ≤0,0315, P2 max 0,0234/0,0296/0,0284/0,0297 cả 4 đạt — hai thước cùng đạt, chuỗi kfvol đề xuất 0→1 parent phán** (parity max run3 0,2133 phía P4 / 0,2239 phía P2, W1-head run3 spike −0,666/−0,676); postfix **7/8 run flat==nested md5 cả wav/mp4/s-variants + start_time 0,978/0,978; run8 flat start_time=0 (nested 0,978), md5 flat≠nested, aligned dL/dR ≤0,012 — KHÔNG sạch 8/8, chuỗi postfix đề xuất về 0 parent phán** (md5/start_time từng run nay CÓ trên đĩa trong measure json). (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE P4 chỉ poll đọc, watchdog không kích hoạt.

## §0. Kit + gate

- Kit `hidden_files/round308-p4/{scratch,snap-p1}` tạo 17:54Z gate CLEAR (88 đường: round308+round307 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc, kiểm đếm 88 duy nhất); `gate308.sh` mọi ghi/chạy đo `bash gate308.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên — KHÔNG kích hoạt. **Không attempt sát GO: GO 19:06:36Z (driver-308.log P3), run1 19:09:38Z (~180 s bền); không attempt sát W1 (0 cửa W1 quan sát được tới lúc nộp, gate CLEAR mọi poll sau GO).**
- Scripts parity/playfalse 308 + tone/volkey/kfvol/clock 308 ghi 17:54Z trước marker (sed có kiểm soát từ 307); means-308 sửa tay 19:25Z (H307/H308/SNAP307/SNAP308/arm AV/RUNS AV rep1+2 + B-308, py_compile OK — sed 307→308 ban đầu làm lệch nhãn AU/B-307, đã sửa và đối chiếu AU 20,35/B-307 19,22 tái hiện đúng).
- DECODE quan sát: smoke marker 18:01:45Z, exit smoke 18:06:07Z, khe CLEAR ngắn, driver marker 18:07:20Z, long att1 exit=0 18:13:20Z, normal-a 18:32:16Z, normal-b 18:46:30Z, normal-c/d xong trước GO, **GO 19:06:36Z**. Trong cửa P4 chỉ poll đọc, 0 ghi.
- Reboot 17:43:11Z (boot bc0490d0) xảy ra TRƯỚC kit P4; P4 không process đo sống lúc reboot.

## §1. N2a #109 — HOLD UNMET 55/56

- Run1 19:09:38–19:15:04Z, run2 19:15:05–19:20:07Z, run3 19:20:08–19:23:54Z — cả 3 sau GO + gate bền ~180 s, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng (chậm hơn thường lệ do tải các lane song song).
- Reports `round308-p4/parity308-report-run{1,2,3}.json` (101.921/101.925/101.921 B); md5 `102321b9a55e47b56b2100ba353a3bc7` / `ff2dfd9ca7c3eb41c0b9e059e0328f16` / `5d8fae2ae267225115f9ee7c0df446b7`.

## §2. Guards

- parity-test **40 PASS** rc=0 (19:23:58–19:24:09Z); playfalse **FIX (A) kiểm chứng** rc=0 (19:24:09–19:24:48Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 19:24:48–19:24:50Z; fail-stop rc=3 đúng kỳ vọng marker giả 19:24:50Z. tsc (`apps/web`, `npx tsc --noEmit`) rc=0 19:47:47–19:48:33Z gate CLEAR + watchdog.

## §3. Yên / W1-308

- 0 cửa W1 quan sát được qua gate 88 marker tới lúc nộp; 0 ghi trong DECODE, mọi ghi ngoài cửa gate CLEAR cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AV / B HỢP / FPS / H1

### 4.1 Arm AV — BÁC theo preregister

- P1 PREREG-308: AV ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54 + INVALID ≤1; **BÁC nếu pooled ≥15,62**. P4 snapshot AV rep1 19:27:54Z, rep2 19:34:30Z (6 file snap-p1, gate CLEAR từng copy), means độc lập chạy 19:34:35Z + 19:40:07Z rc=0 — khớp P1 means308 từng số.
- **AV rep1 stab10 17,54** (stab15 16,01, stab21 16,66, stab9v 16,85, bal 16,74, none 16,81; validity 12/15; FPS off 5,58 không sạch). **AV rep2 stab10 17,01** (stab15 16,38, stab21 16,58, stab9v 16,65, bal 15,71, none 1,91; validity 14/15; FPS off 6,82 không sạch). Lệch rep 0,53.
- **Pooled AV: stab10 17,27 (sd 1,08, khoảng 15,28–18,00, n=6), stab9v 16,74, bal 16,22.** AV−Q = +1,65/+1,20; AV−AU = −3,08. **Theo preregister: AV BÁC** (17,27 ≥ 15,62; INVALID chính 0 theo P1 — bác vì pooled, không vì INVALID) — trục projection-profile bands=8 đóng ở dạng này. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.** Static AV 2,13/2,14 (means control).

### 4.2 B-308 + tập rep B HỢP chính

- **B-308 rep1 stab10 23,00 NGOÀI dải trên 16,69–19,46** (snapshot 19:40:06Z; stab15 16,53, stab21 18,56, stab9v 19,36, bal 18,81, validity 15/15, FPS off 12,98 không sạch).
- Đề xuất LOẠI B-308: **HỢP chính GIỮ 33 run, stab10 pooled 18,57 (n=99), stab9v 17,78** — parent phán. (Means script gồm B-308 trong arm B pooled thô 18,70 n=102 — không phải HỢP chính.)
- FPS sạch: không run sạch mới → script P4 **GIỮ 37 run/0,57**; KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như các đợt trước: P1 đã đo AV rep1+rep2 + B rep1 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F.** Kit/scripts 17:54Z trước marker; DECODE smoke [18:01:45Z, 18:06:07Z] + driver [18:07:20Z, GO 19:06:36Z] chỉ poll đọc; sau GO chờ ~180 s mới N2a; mọi ghi (N2a 19:09–19:23Z, guards/tone/clock 19:23–19:24Z, means sửa 19:25Z, snapshot AV 19:27/19:34Z, snapshot B 19:40Z, means 19:34/19:40Z, volkey 19:42Z, kfvol 19:44Z, postfix recon 19:47Z, tsc 19:47Z, LIMITS này) gate CLEAR 88 marker `|| exit 1` cùng lệnh. Nộp sau FREEZE 19:35Z do GO muộn 19:06Z + N2a chậm dưới tải + recon P2 xong 19:47Z — ghi rõ §0, trước hạn cứng 20:35Z.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

Thước P4 như 307 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms; lệch thước ~0,005–0,011 dB).

- **Tone** (`tone308-p4.py` 19:24:57Z rc=0): **0/56 vượt 0,055, max 0,047509 dB** (b, stereo-wav-steps, pan −0,5) → **ĐẠT, chuỗi đề xuất 12→13**. VID **0/28 vượt 0,12, max 0,073071** ĐẠT. **Vid head a −0,031, b −0,310, c −0,362, d −0,151 — 1/4**, chuỗi GIỮ 0. SWEEP dropout [0,0,0,0]. Khớp P2 analyze (stereo max 0,048, vid max 0,073).
- **Đồng hồ** (`clock308-p4.py` 19:24:57Z): **0/44 ≥0,90×** (diff mean +0,041, min −0,025, max +0,089) → **trigger (f)-266 tiếp tục kích hoạt** (307: 0/44). Khớp P2 clock từng số tổng.
- **Volkey** (`volkey308-p4.py` 19:42:25Z rc=0): run1–8 v2 max ngoài cửa đầu P4 = 0,1443/0,1443/0,1388/0,1499/0,1390/0,1355/0,1471/0,1416 → **8/8**; thước P2 max tương ứng 0,155/0,155/0,149/0,161/0,150/0,146/0,158/0,152 cũng 8/8 — hai thước cùng đạt.
- **Kfvol** (`kfvol308-p4.py` 19:44:36Z rc=0): W1' v2 max P4 = 0,0273/0,0278/0,0291/0,0290 → cả 4 ≤0,0315; P2 W1' v2 max = 0,0234/0,0296/0,0284/0,0297 → cả 4 đạt. Hai thước cùng đạt — **chuỗi kfvol đề xuất 0→1, parent phán**. Parity max run3 0,2133 (P4) / 0,2239 (P2); W1-head v2 run3 −0,666 (P4) / −0,676 (P2) — spike cửa đầu run3 ghi rõ.
- **Postfix** (8 run startedZ 19:43:53–19:46:16Z, `round308-p2-postfix/measure308pf-ab-results-run{1..8}.json`): cả 8 run 4 case status 0; **run1–7 flat==nested md5** (wav `9247185e…`, mp4 `6318429b…`, s-variants `63f9fad3…`/`999499c0…`), start_time flat/nested 0,978/0,978, s 0/0; **run8 flat start_time=0, nested 0,978, md5 flat wav `5fc2ecd2…` ≠ nested `9247185e…`, flat mp4 `af1e35a4…` ≠ nested `6318429b…`, aligned windows dL/dR tối đa ~0,012** — start_time=0 tái phát phía flat. Md5/start_time từng run nay có trên đĩa nên khẳng định được từng run: **KHÔNG sạch 8/8 (7/8), chuỗi postfix đề xuất về 0, parent phán**.

## §8. Push #12 — không đổi, chờ user

- Theo (c)-307: 264–307 = 598 batch / 1.386 entry / 1.234 distinct / 1.223 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND308_P4_LIMITS.md` (+ `.done`), `scripts/parity308-run.mjs`, `scripts/parity308-run-test.mjs`, `scripts/playfalse308-run.mjs`, `scripts/playfalse-trigger308.test.ts`. Bản chính `hidden_files/round308-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round308-p4/`: parity308-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 9 file AV/B; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop + out/log.

## §10. Đề xuất cho parent / T10

1. Arm AV BÁC (pooled n=6 stab10 17,27 ≥ Q 15,62, stab9v 16,74, INVALID chính 0) — trục projection-profile bands=8 đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-308 23,00 ngoài dải → **HỢP chính GIỮ 33 run/18,57 (stab9v 17,78)**; FPS script GIỮ 37/0,57.
3. N2a #109 HOLD UNMET 55/56 (3 run sau GO 19:06:36Z + gate bền ~180 s, watchdog không kích hoạt); boot 796822de → reboot 17:43:11Z boot bc0490d0 trước kit — parent phán; P4 0 F, nộp sau FREEZE trước hạn cứng (GO muộn + recon P2 xong 19:47Z).
4. Recon P2: **tone 0/56 max 0,047509 ĐẠT chuỗi đề xuất 12→13**; VID 0/28 max 0,073071, **vid head 1/4 GIỮ 0**; **đồng hồ 0/44 trigger tiếp**; volkey **8/8 hai thước**; **kfvol W1' hai thước cùng đạt 4/4 chuỗi đề xuất 0→1** (parity/W1-head run3 spike ghi rõ); postfix **7/8 sạch, run8 flat start_time=0 md5 lệch — chuỗi đề xuất về 0**.
5. Push #12 giữ nguyên chờ user.
