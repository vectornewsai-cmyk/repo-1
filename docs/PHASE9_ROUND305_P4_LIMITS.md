# PHASE9 ROUND305 P4 LIMITS — N2a #106 / PAIRS (arm AT BÁC, B-305 KHÔNG CÓ → HỢP chính GIỮ 32 run/18,55) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-305-P4-n`. Đợt 305 mở sched 05:35:51Z 15/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. **P4 nộp SAU FREEZE, trước hạn cứng** — DECODE GO muộn 07:04:34Z (driver P3, load-wait pass a) + reboot giữa đợt 07:41:17Z làm B-305/postfix trễ; ghi rõ, không giấu.

Neo: aggregate 304 `docs/PHASE9_ROUND304_LIMITS.md` §14.2(q) (P4-305: N2a #106 + PAIRS HỢP chính 32 run + recon P2 + watchdog N2a tránh attempt sát GO/W1; gate mọi marker `|| exit 1`) + `docs/PHASE9_ROUND304_P4_LIMITS.md`. Boot đầu đợt ac2d010b-ff5e-4c17-ac53-0d1bb59f8ce7 uptime -s 05:27:46Z; **reboot giữa đợt: boot mới 1ae901f7-c731-496e-a1a4-78fdb1062bbb uptime -s 07:41:17Z** (P4 kiểm trực tiếp 07:45Z; parent phán số thứ tự). Bundle vẫn `index-Dv4FYc5Y.js` 1.863.604 B / md5 `42d07fbf` (kiểm 05:39Z + 08:02Z); `STABILIZE_HS_AT=false`, `STABILIZE_CHAMF_AS=false`.

**Kết quả chính:** (1) N2a #106 = HOLD UNMET 55/56 cả 3 run chính thức, chỉ fail `N2a-pitch-artifact-440` như #70–#105; đo sau DECODE GO 07:04:34Z + gate sạch bền >180 s (run1 07:07:51Z), xong 07:21:40Z — watchdog không kích hoạt, 0 attempt sát GO/W1. (2) **Arm AT (Q + Horn–Schunck alpha=30 iter=50, P1 PREREG-305) BÁC theo preregister: pooled OLD stab10 21,26 (n=4, sd 1,14, khoảng 20,30–22,79; rep1 21,55, rep2 20,97), stab9v 20,80, INVALID chính 2 (stab10 t1 invalid cả hai rep, vượt trần 1) — pooled ≥ Q 15,62 tới +5,63; Q vẫn tốt nhất, H1 VẪN MỞ.** Khớp P1 means305 từng số. (3) **B-305 KHÔNG CÓ** (probe B exit=2 CDP socket 07:58Z sau reboot + 3 fail trước; P1 means không có run 305-B) → **tập HỢP chính GIỮ 32 run, stab10 pooled 18,55, stab9v 17,79**. FPS: 0 run sạch mới (AT off 7,82/10,21 <18) → script P4 **36 run/0,57**, HỢP 41 ≈0,55; KHÔNG ĐẠT 1,00× không đổi. (4) Recon P2 bundle Dv4FYc5Y: **tone 0/56 vượt, max 0,048002 dB — ĐẠT, chuỗi tone đề xuất 9→10**; VID 0/28 max 0,057820 ĐẠT, **vid head 2/4** (a −0,023, b +0,030 đạt; c −0,051, d −0,326 vượt) — chuỗi GIỮ 0; **đồng hồ 3/44** → trigger (f)-266 TIẾP TỤC kích hoạt (≤5/44); volkey **7/8** (run5 spike 3,464 dB thước P4 / 3,475 thước P2, cả hai thước cùng fail run5); **kfvol cả hai thước 4/4 ≤0,0315 (P4 max 0,0312, P2 max 0,0271) — chuỗi kfvol đề xuất 1→2**; postfix **7/8 sạch, run7 flat start_time=0** (nested 0,978; md5 flat≠nested run7, s-variants khớp 8/8) — **chuỗi postfix đề xuất GIỮ 0**. (5) **0 F tự báo**: mọi ghi gate 88 marker `|| exit 1`, trong DECODE P4 chỉ poll đọc, watchdog không kích hoạt.

## §0. Kit + gate

- Kit `hidden_files/round305-p4/{scratch,snap-p1}` tạo 05:39:21Z gate CLEAR (88 đường: round305+round304 × t4/p3/p1/p2/t2/t56/t8/t9/p4 + 16 gốc, kiểm đếm 88 duy nhất); `gate305.sh` mọi ghi/chạy đo `bash gate305.sh || exit 1` cùng lệnh; N2a/guards watchdog poll 0,2 s kill process-group nếu marker lên — KHÔNG kích hoạt. **Không attempt sát GO: GO 07:04:34Z (driver-305.log P3), run1 07:07:51Z (>180 s bền); không attempt sát W1 (0 cửa W1 quan sát được tới lúc nộp, gate CLEAR mọi poll).**
- Scripts parity/playfalse 305 + tone/volkey/kfvol/clock 305 ghi 05:39Z trước marker (sed có kiểm soát từ 304); means-305 sửa tay 07:45Z (H305/SNAP305/arm AT/RUNS AT rep1+2/clean305 34=34, py_compile OK).
- DECODE quan sát: marker lên giữa 05:44:19–05:44:37Z (4 đường DECODE-MEASURING), driver đặt marker 05:48:26Z, GO 07:04:34Z (long/a/b/c/d att1 exit=0; pass a load-wait 900 s best-effort). Trong cửa P4 chỉ poll đọc, 0 ghi.
- Reboot 07:41:17Z (boot 1ae901f7) giữa lúc P1 B-305/P2 postfix — P4 không process đo sống lúc reboot; gate CLEAR sau reboot 07:45Z.

## §1. N2a #106 — HOLD UNMET 55/56

- Run1 07:07:51–07:11:34Z, run2 07:11:40–07:17:32Z, run3 07:17:32–07:21:40Z — cả 3 sau GO + gate bền >180 s, watchdog không kích hoạt. Cả 3 **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`**, rc=1 đúng kỳ vọng.
- Reports `round305-p4/parity305-report-run{1,2,3}.json` (101.920/101.923/101.918 B); md5 `a6b7be6de8ed007521414c2ece93bb9a` / `a72c71459668e4c31c39a1b0153cbd76` / `04deb899ee87ca76d72858d8a266bb5b`.

## §2. Guards

- parity-test **40 PASS** rc=0 (07:22:26–07:22:43Z); playfalse **FIX (A) kiểm chứng** rc=0 (07:22:43–07:22:59Z); wide-rederive **20/20** round206 (−12 maxAM=0,240, max|errSt|=0,030) 07:23:02–07:23:05Z; fail-stop rc=3 đúng kỳ vọng marker giả 07:23:08Z. tsc (`apps/web`, `npx tsc --noEmit`) rc=0 07:55:26–07:56:14Z gate CLEAR + watchdog.

## §3. Yên / W1-305

- 0 cửa W1 quan sát được qua gate 88 marker tới lúc nộp; 0 ghi trong DECODE, mọi ghi ngoài cửa gate CLEAR cùng lệnh. Verdict yên/W1 thuộc T4/parent.

## §4. PAIRS / arm AT / B HỢP / FPS / H1

### 4.1 Arm AT — BÁC theo preregister

- P1 PREREG-305: AT ĐẠT bar nếu pooled ≤15 + INVALID chính ≤1; TỐT HƠN Q nếu pooled <15,62 + stab9v ≤15,54 + INVALID ≤1; **BÁC nếu pooled ≥15,62**. P4 snapshot AT rep1 07:27:52Z, rep2 07:38:10Z (6 file snap-p1, gate CLEAR từng copy), means độc lập chạy 07:45:51Z rc=0 — khớp P1 means305 từng số.
- **AT rep1 stab10 21,55** (stab15 21,09, stab21 21,72, stab9v 21,45, bal 19,74, none 18,07; INVALID chính 1 stab10 t1; FPS off 7,82 không sạch). **AT rep2 stab10 20,97** (stab15 21,38, stab21 18,97, stab9v 20,23, bal 18,79, none 1,95; INVALID chính 1 stab10 t1; FPS off 10,21/stab10 5,41 không sạch). Lệch rep 0,58.
- **Pooled AT: stab10 21,26 (sd 1,14, khoảng 20,30–22,79, n=4), stab9v 20,80, bal 19,36.** AT−Q = +5,63/+5,26; AT−AS = +4,45. **Theo preregister: AT BÁC** (21,26 ≥ 15,62 và INVALID chính 2 > trần 1) — Horn–Schunck variational đóng ở dạng này; caveat alpha/gap của PREREG ứng nghiệm. **H1 VẪN MỞ; Q vẫn tốt nhất, cách bar 0,62.** Static AT 2,04 cả hai rep (means control).

### 4.2 B-305 + tập rep B HỢP chính

- **B-305 KHÔNG CÓ số đo**: attempt bị reboot 07:41Z cắt + fail2/fail3 + probe MAIN exit=2 CDP socket 07:58:17Z; P1 means305 không có run 305-B, arm B rep cuối vẫn B-304 18,27. Không cộng, không loại — **HỢP chính GIỮ 32 run/18,55 (stab9v 17,79, n=96)**.
- FPS sạch: **0 run sạch mới** (AT off <18 cả hai) → script P4 **36 run/0,57**; HỢP 41 ≈0,55; KHÔNG ĐẠT 1,00× không đổi.

## §5. Headed-parity riêng của P4 — KHÔNG chạy

- Như 275–304: P1 đã đo AT rep1+rep2 headed; P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F

- **P4 tự báo 0 F.** Kit/scripts 05:39Z trước marker; DECODE [~05:44Z, GO 07:04:34Z] chỉ poll đọc; sau GO chờ >180 s mới N2a; mọi ghi (N2a 07:07–07:21Z, guards 07:22–07:23Z, tone/clock 07:19–07:20Z, snapshot AT 07:27/07:38Z, volkey 07:38Z, kfvol 07:45Z, means 07:45Z, postfix recon 07:51Z, tsc 07:55Z, LIMITS này) gate CLEAR 88 marker `|| exit 1` cùng lệnh. Nộp sau FREEZE 07:35Z do GO muộn + reboot — ghi rõ §0, trước hạn cứng 08:35Z.

## §7. Recon P2 — bundle Dv4FYc5Y (không đổi)

Thước P4 như 304 (RMS trực tiếp WAV thô; P2 v2 lưới ct 10 ms; lệch thước ~0,005–0,011 dB).

- **Tone** (`tone305-p4.py` 07:19:59Z rc=0): **0/56 vượt 0,055, max 0,048002 dB** (d, stereo-wav, pan −0,5) → **ĐẠT, chuỗi đề xuất 9→10**. VID **0/28 vượt 0,12, max 0,057820** ĐẠT. **Vid head a −0,023, b +0,030, c −0,051, d −0,326 — 2/4**, chuỗi GIỮ 0. SWEEP dropout [0,0,0,0].
- **Đồng hồ** (`clock305-p4.py` 07:20:00Z): **3/44 ≥0,90×** (diff mean +0,035, min −0,057, max +0,091) → **trigger (f)-266 tiếp tục kích hoạt** (3/44 ≤5/44; 304: 1/44).
- **Volkey** (`volkey305-p4.py` 07:38:14Z rc=0): run1–8 v2 max ngoài cửa đầu = 0,0960/0,1423/0,1334/0,1344/**3,4641**/0,1260/0,1412/0,1309 → **7/8, run5 spike** (win [3,4) 3,464, [4,5) 3,460); thước P2 run5 max 3,475 — hai thước cùng fail, không phải lệch thước.
- **Kfvol** (`kfvol305-p4.py` 07:45:15Z rc=0): W1' v2 max P4 = 0,0302/0,0278/0,0285/0,0312 → **4/4 ≤0,0315**; P2 = 0,0232/0,0204/0,0218/0,0271 cũng 4/4 → **chuỗi kfvol đề xuất 1→2**. W1-head v2 max P4 run4 0,2344, không spike ≥0,4.
- **Postfix** (8 run startedZ 07:46:49–07:49:56Z, sau reboot): md5 flat==nested **7/8** (run7 flat240.wav `5fc2ecd2…` ≠ nested `9247185e…`, flat mp4 `af1e35a4…` ≠ nested `6318429b…`; s-variants khớp 8/8); **start_time run7 flat=0, nested=0,978; 7 run còn lại 0,978 cả hai** — start_time=0 tái phát phía flat, **chuỗi postfix đề xuất GIỮ 0**.

## §8. Push #12 — không đổi, chờ user

- Theo (c)-304: 264–304 = 560 batch / 1.309 entry / 1.161 distinct / 1.150 file mới + oversize 6,4 MB + 3 file. P4 chỉ stage file lane mình. KHÔNG push.

## §9. File lane

- Repo: `docs/PHASE9_ROUND305_P4_LIMITS.md` (+ `.done`), `scripts/parity305-run.mjs`, `scripts/parity305-run-test.mjs`, `scripts/playfalse305-run.mjs`, `scripts/playfalse-trigger305.test.ts`. Bản chính `hidden_files/round305-p4/P4_LIMITS.md` (+ `.done`) trùng nội dung.
- Kit `hidden_files/round305-p4/`: parity305-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 6 file AT; `scratch/` gate/run-n2a/run-guard/means/tone/volkey/kfvol/clock/postfix/wide/failstop + out/log.

## §10. Đề xuất cho parent / T10

1. Arm AT BÁC (pooled n=4 stab10 21,26 ≥ Q 15,62, stab9v 20,80, INVALID chính 2) — trục Horn–Schunck đóng ở dạng này; Q tốt nhất, H1 mở cách bar 0,62; cờ false giữ.
2. B-305 không có (reboot + CDP exit=2) → **HỢP chính GIỮ 32 run/18,55**; FPS 0 run sạch mới, script 36/0,57, HỢP 41 ≈0,55.
3. N2a #106 HOLD UNMET 55/56 (3 run sau GO + gate bền >180 s, watchdog không kích hoạt); boot ac2d010b → reboot 07:41:17Z boot 1ae901f7 — parent phán; P4 0 F, nộp sau FREEZE trước hạn cứng (GO muộn + reboot).
4. Recon P2: **tone 0/56 max 0,048002 ĐẠT chuỗi đề xuất 9→10**; VID 0/28 max 0,057820, **vid head 2/4 GIỮ 0**; **đồng hồ 3/44 trigger tiếp**; volkey **7/8 run5 spike 3,464/3,475 hai thước**; **kfvol hai thước 4/4 chuỗi đề xuất 1→2**; postfix **7/8 run7 flat start_time=0 chuỗi GIỮ 0**.
5. Push #12 giữ nguyên chờ user.
