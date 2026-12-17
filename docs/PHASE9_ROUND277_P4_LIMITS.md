# PHASE9 ROUND277 P4 LIMITS — N2a #78 / PAIRS (arm R BÁC + B HỢP 16 run) / recon P2

Tất cả giờ UTC. Số đo thật, có nguồn; F tự báo dạng `F-277-P4-n`. Đợt 277 mở 14:35:51Z 11/12/2026; FREEZE ~16:35:51Z; hạn cứng 17:35:51Z.

Neo: aggregate 276 `docs/PHASE9_ROUND276_LIMITS.md` (47.614 B, §14.2 parent, KHÔNG SẠCH; (q) parent-276 = 85; bàn giao P4-277: N2a #78 + PAIRS tập rep B HỢP 15 run stab10 18,79 + headed-parity nếu P1 có arm mới + recon P2). Boot mở đợt 14:34:59Z boot_id `04d6cb04-1ded-4095-b59a-3db2c07b84c9`; **reboot giữa đợt 15:10:56Z** boot_id `79f32260-32b3-4ff2-966d-f67166648a1d` (kiểm trực tiếp; trong cửa DECODE, driver P3 khởi động lại 15:12:10Z). Bundle mở đợt `index-CFSnJYnR.js`; P1 áp arm R, bundle đo `index-Hc_mF8-U.js` (md5 `ec41680ed970c9fe7257f3068af10cda`); cuối đợt `STABILIZE_MARTGAUSS_R = false`, `STABILIZE_MART_Q = false`.

**Kết quả chính:** (1) N2a #78 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#77. (2) **Arm R (martingale-gaussian σ=W/2 trên nền Q, P1) BÁC theo preregister PREREG-277 §1.3: pooled OLD stab10 15,68 (n=6, rep1 13,30 / rep2 18,05, lệch rep 4,76), stab9v 15,85 — pooled ≥ Q 15,62 VÀ stab9v > Q 15,54 VÀ INVALID 3 > 1; Q vẫn arm tốt nhất (15,62/15,54), H1 VẪN MỞ, cách bar 0,62.** (3) **Tập rep B HỢP: thêm 277-B rep1 (stab10 18,28) → 16 run, n=48, stab10 pooled 18,75** (sd 3,45, khoảng 12,20–26,04), stab9v 18,32, bal 18,48. FPS sạch gộp **9 run / 0,59** (B-277 sạch off 29,38, tỉ lệ 0,21 — vào pooled; R rep1 off không đo được/FPS invalid, rep2 off 13,71 SẬP). (4) Recon P2 bundle Hc_mF8-U: tone 0/56 max **0,049553 dB** ĐẠT; VID 0/28 max 0,082630 dB ĐẠT nhưng **vid head chỉ 1/4** (a −0,077, b −0,704, c +0,009, d −0,198 — chuỗi 4/4 của 276 gãy); đồng hồ **0/44** → trigger (f)-266 vẫn kích hoạt; volkey 8/8 max 0,159 dB (P4) / 0,162 (P2 analyze); kfvol W1' 4/4 ≤0,0315 max 0,0261 (P4) / 0,0288 (P2). (5) **P4 tự báo 2 ứng viên F** (chi tiết §6): log N2a run3 ghi trong cửa DECODE sau khi marker lên giữa run (đã kill khi phát hiện) và tsc-final chạy chồng cửa W1 attempt2 (gate CLEAR lúc bắt đầu, log 0 B).

## §0. Kit + gate

- Kit `hidden_files/round277-p4/{scratch,snap-p1}`; `gate277.sh`/`check-gate277.sh` (sed từ 276, 16 đường marker DECODE/W1); gate CLEAR lần đầu 14:37:22Z. Mọi ghi/chạy đo đều gate-check `|| exit 1` trong cùng lệnh, trừ 2 ứng viên F ở §6 (marker lên GIỮA lúc lệnh đang chạy, gate đã CLEAR lúc bắt đầu).
- Scripts/means/tone/volkey/kfvol/wide/failstop 277 ghi xong **14:37–14:40Z, trước marker DECODE** (marker birth 14:43:54Z).
- Cửa DECODE-277: marker birth 14:43:54Z (HF + repo-1); driver P3 bắt đầu 14:47:16Z, long OK 14:52:37Z, normal-a OK 14:58:54Z; **reboot 15:10:56Z giết driver**; driver khởi động lại 15:12:10Z (marker stale đặt lại), long OK 15:17:11Z, a 15:24:21Z, b 15:29:50Z, c 15:34:41Z, d 15:41:48Z, **GO 15:41:48Z** (driver-277.log). Gate CLEAR kiểm trực tiếp 15:42:00Z.
- W1-277/yên #141: attempt1 marker 16:13:41Z → đóng trước 16:17:48Z; attempt2 marker 16:18:09Z → đóng trước 16:22:30Z (kiểm trực tiếp; T4 là thẩm quyền FINAL yên/W1). P4 không ghi file nào trong 2 cửa W1 (trừ ứng viên F-277-P4-2: tsc đang chạy, log 0 B tạo trước marker).

## §1. N2a #78 — HOLD UNMET 55/56

- Scripts mới: `scripts/parity277-run.mjs`, `scripts/parity277-run-test.mjs`, `scripts/playfalse277-run.mjs`, `scripts/playfalse-trigger277.test.ts` (sed có kiểm soát từ 276; hình học ép trigger 275,6 giữ nguyên, kiểm 12 lần xuất hiện).
- Run1 xong 14:39:33Z, run2 14:43:15Z (cả hai trước marker 14:43:54Z); run3 bắt đầu 14:43:15Z gate CLEAR nhưng marker lên 14:43:54Z giữa run — P4 kill lúc ~14:45:31Z khi phát hiện (F-277-P4-1, §6), **chạy lại run3 sau GO, xong 15:43:32Z**. Cả 3 run **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#77), rc=1 đúng kỳ vọng.
- Reports `round277-p4/parity277-report-run{1,2,3}.json` (101.923/101.918/101.918 B); md5 `711ee3c22753d9ecdea6b4cc70d1ea09` / `ef2cb5d7aa901f46a3601756744ce18a` / `abe6c4bd733e78b60e02e743053d46da`. N2a #78 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- tsc rc=0 log 0 B hai lần: 15:46:24Z (cờ R=true) và final 16:18:48Z (cờ R=false; chồng W1 attempt2 — F-277-P4-2).
- parity-test **40 PASS** rc=0; playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ rc=0; fail-stop rc=3 đúng kỳ vọng marker giả; wide-rederive **20/20** chỉ từ file round206 `chrome-2026-11-28T11-49-11-642Z.json` (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–276.

## §3. Yên #141 / W1-277

- W1 mở 2 attempt (16:13:41Z và 16:18:09Z, §0) — khác 276 (không cửa nào). P4 chỉ poll đọc trong cửa; verdict yên/W1 thuộc T4. Ứng viên F-277-P4-2 ở §6.

## §4. PAIRS / arm R / B HỢP / FPS / H1

### 4.1 Arm R — BÁC theo preregister

- P1 PREREG-277 §1.3 (viết trước run đầu): R ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN Q nếu pooled < 15,62 VÀ stab9v ≤ 15,54 VÀ INVALID ≤1; **BÁC nếu pooled ≥ Q 15,62**. P4 snapshot compare/probe/seek R rep1 (15:54Z), R rep2 (15:59Z), B rep1 (16:03Z) vào `snap-p1/` (12 file), tính lại độc lập `means-277-p4.py` (chạy 16:03:59Z gate CLEAR rc=0, 51 run, OLD khi có file -OLD; lần chạy đầu rc=1 KeyError 'R' do per_arm chưa có R — đã sửa + chạy lại, ghi rõ).
- **R rep1 stab10 13,30** (stab15 15,64, stab21 16,46, stab9v 15,07, bal 17,86, none 20,74; **validity 13/16 — 3 INVALID**; settle exact 2/stable 14, overshoot 0,192; FPS off không đo được — main-invalid lần đầu, merge/retry). **R rep2 stab10 18,05** (stab15 15,38, stab21 16,21, stab9v 16,55, bal 16,51, none 13,69; validity 15/15; settle 5/10, overshoot 0,142; off 13,71 SẬP, stab/off 0,55). Lệch rep **4,76** — lớn hơn hẳn Q (0,14).
- **Pooled R: stab10 15,68 (15,6760, sd 4,03, khoảng 8,22–20,16, n=6), stab9v 15,85 (sd 2,73), bal 17,05, none 17,22.** R−Q = +0,05 stab10 / +0,31 stab9v; R−K = −1,01/−2,34; R−O = −0,89/−1,12; R−B(HỢP) = −3,08/−2,47. **Theo §1.3: R BÁC** (15,68 ≥ 15,62; stab9v 15,85 > 15,54; INVALID 3 > 1) — kernel gaussian không hơn hộp trên nền martingale. **H1 VẪN MỞ; Q vẫn tốt nhất cả stab10 lẫn stab9v.** Khớp P1-277 từng số (pooled R 15,68, Q 15,62, B P1 18,69 tập 14 run của P1 vs HỢP 18,75 — khác tập). Static R 2,04/2,04 spread 0,00 vs B — không dịch khung tĩnh. Noise none R rep1 20,74 vs B 1,85 (khung lấy mẫu).

### 4.2 Tập rep B HỢP — 16 run, stab10 18,75

- B-verify 277 (main-only, mọi cờ arm false): **stab10 18,28** (stab15 16,39, stab21 15,92, stab9v 16,86, bal 17,48, none 1,85; validity 15/15; settle 8/7, overshoot 0,069; **off 29,38 SẠCH, stab/off 0,21**). Static B 2,04 (neo 2,037±0,001 ĐẠT theo means static 2,04).
- Thêm vào tập HỢP: **16 run, n=48, stab10 pooled 18,75 (18,7538, sd 3,45, khoảng 12,20–26,04), stab9v 18,32, bal 18,48, none 8,21** (276: 15 run/18,79). Lệch rep B max giữ 6,18.
- FPS sạch gộp: B-277 sạch 0,21 vào pooled → **9 run, mean 0,59** (276: 8 run/0,64). FPS sạch đợt 277: 1 run (B) 0,21.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275/276: P1 đã đo trọn R rep1+rep2 + B rep1 headed; headed-parity riêng sẽ trùng số đo và tranh chấp source/Chrome sau GO (15:41Z) sát FREEZE, thêm W1 mở 16:13Z. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng).

## §6. DECODE/W1 — tự báo F của lane

- **F-277-P4-1 (ứng viên, parent phán):** N2a run3 bắt đầu 14:43:15Z gate CLEAR, marker DECODE birth 14:43:54Z giữa run; stdout log `scratch/n2a-run3-stdout.log` tiếp tục ghi tới 14:45:31Z (37.637 B) trước khi P4 phát hiện marker và kill process. Report JSON chưa ghi (parity209-report.json mtime giữ 14:43:15Z của run2). 1 file log kit, nguyên nhân marker lên giữa run dài do tranh chấp phiên (run1/run2 mỗi run ~2–4 phút), không phải ghi tay sau khi biết cửa. Run3 đã chạy lại sạch sau GO (15:43:32Z).
- **F-277-P4-2 (ứng viên, parent phán):** tsc-final bắt đầu ~16:17:57Z gate CLEAR (W1 attempt1 vừa đóng), marker W1 attempt2 birth 16:18:09Z giữa lúc tsc chạy, tsc xong 16:18:48Z rc=0 log 0 B (file log tạo trước marker, không byte nào ghi trong cửa; nhưng CPU tsc chồng cửa yên ~39 s). Gate-at-start đúng quy trình, cửa mở giữa lệnh.
- Ngoài 2 ứng viên trên: 0 ghi trong cửa DECODE [14:43:54Z, 15:41:48Z] và 2 cửa W1 theo lịch ghi của lane (kit/scripts/means trước marker; snapshot/means/recon 15:42–16:13Z và 16:17:52Z; LIMITS/paths/.done sau W1 đóng 16:22:30Z qua gate CLEAR). Parent/T3/T4 scan là thẩm quyền đếm DECODE/W1; P4 không đề xuất số F thay ngoài tự báo trên.

## §7. Recon P2 — bundle Hc_mF8-U (mới, sau patch arm R)

P2-277 đo trên bundle `index-Hc_mF8-U.js` (khác CFSnJYnR của 276 vì source thêm cờ MARTGAUSS_R). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng, không import script P2). Kit kfvol ĐỦ: `probe277-kfvol.json` start_time=0,0.

- **Tone** (`tone277-p4.py`, 15:49:17Z gate CLEAR rc=0; `pan277{a-d}-results.json` + `render277-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,049553 dB** (lần a, stereo-mp3-steps, pan −0,5) → ĐẠT (276: 0,048300 trên CFSnJYnR — bundle khác, parent quyết chuỗi tone 30→31 hay tính lại; biên còn 0,005447 dB). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,082630 dB** (lần a, pan −0,5) → ĐẠT (276: 0,071447). **VID cửa sổ đầu: a −0,076612, b −0,703586, c +0,009388, d −0,197546 — chỉ 1/4 ĐẠT** (276: 4/4; chuỗi vid-head gãy 1→0 nếu parent tính; b sâu bất thường −0,70 dB). SWEEP dropout thực [0,0,0,0]. Khớp `max277-results.txt` của P2 từng số (tone 0,049553 / vid 0,082630).
- **Đồng hồ** (`clock277-results.txt` P2, P4 đọc đối chiếu): **0/44 case ≥0,90×** (pass a–d + q1–q7, diff trung bình +0,053, bundle Hc_mF8-U ghi từng pass) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT** (0/44 ≤ 5/44; 276: 4/44). P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey277-p4.py`, 16:12:29Z gate CLEAR rc=0; 8 preview JSON + `out/rvk277.wav`): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1335 / 0,1526 / 0,1553 / 0,1164 / 0,1585 / 0,1590 / 0,1447 / 0,1589 dB → **8/8 ĐẠT, max 0,1590 dB** (run6). P2 analyze báo 0,136/0,155/0,158/0,119/0,161/0,162/0,147/0,162 (max 0,162) — lệch ~0,002–0,003 mỗi run do render RMS từ WAV thô (P4) vs measure213 làm tròn (P2); verdict 8/8 không đổi theo cả hai thước. Max luôn ở window [1,2) kênh R.
- **Kfvol** (`kfvol277-p4.py`, 16:17:52Z gate CLEAR rc=0 sau W1 attempt1 đóng; 4 run `kfvol277-xcheck-results-run{1-4}.json` + probe start_time=0,0): W1' v1 max từng run 0,0253 / 0,0237 / 0,0210 / 0,0261 → **4/4 ≤ 0,0315 ĐẠT, max 0,0261 dB**; chuỗi W1' ≤0,0315: 9 → 10 nếu parent chấp nhận (P2 analyze v1 max 0,0279/0,0263/0,0237/0,0288 — cùng lệch thước render như volkey, verdict không đổi). W1-head sâu run1/2 (−0,19), nông run3 (−0,06), giữa run4 (−0,09). MAX 5 cửa sổ v1: 0,0782 / 0,0767 / 0,0325 / 0,0431.

## §8. Push #12 — không đổi, chờ user

- Theo (c)/(q)-276: đợt 264–276 = 168 batch / 405 entry / 361 distinct / 350 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — stabilizePreview.ts nay thêm patch arm R). P4 chỉ stage file lane mình (§9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND277_P4_LIMITS.md` (+ `.done`), `scripts/parity277-run.mjs`, `scripts/parity277-run-test.mjs`, `scripts/playfalse277-run.mjs`, `scripts/playfalse-trigger277.test.ts`.
- Kit `hidden_files/round277-p4/`: parity277-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 12 file snapshot R/B; `scratch/` gồm gate277.sh, check-gate277.sh, means-277-p4.py + means277-p4-out.txt, tone/volkey/kfvol277-p4.py + out, wide-rederive-277.mjs + out, failstop277-test.sh + log, log N2a (run3 bị kill + run3b)/guards/tsc (2 lần).

## §10. Đề xuất cho parent / T10

1. Arm R BÁC theo preregister (pooled 15,68 ≥ Q 15,62, stab9v 15,85 > 15,54, INVALID 3; lệch rep 4,76) — trục kernel gaussian trên martingale đóng; Q vẫn tốt nhất, H1 vẫn mở cách bar 0,62; cân nhắc arm kế tiếp khác trục hoặc quyết bật Q mặc định (quyết định parent; cả hai cờ hiện false).
2. Tập rep B HỢP = 16 run, stab10 18,75; FPS sạch gộp 9 run/0,59 (B-277 sạch 0,21).
3. N2a #78 HOLD UNMET 55/56; DECODE GO 15:41:48Z sau reboot 15:10:56Z giữa cửa + driver chạy lại; W1/yên #141 mở 2 attempt 16:13:41Z/16:18:09Z (T4 phán FINAL); **P4 tự báo F-277-P4-1 (log N2a run3 trong DECODE, kill khi phát hiện, chạy lại sau GO) + F-277-P4-2 (tsc chồng W1 attempt2, log 0 B)** — parent phán tính/không.
4. Recon P2 bundle Hc_mF8-U: tone 0/56 max 0,049553 ĐẠT (biên 0,0054); VID 0/28 max 0,082630 nhưng **vid head 1/4 (b −0,704) — chuỗi 4/4 gãy**; đồng hồ 0/44 trigger (f)-266 vẫn kích hoạt; volkey 8/8 max 0,159 (P4)/0,162 (P2); kfvol W1' 4/4 max 0,0261 (P4)/0,0288 (P2), kit đủ probe.
5. Push #12 giữ nguyên chờ user; P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-11T16:23:06Z, trước FREEZE): thân file trước dòng footer này 13995 B / md5 509f519e9e442bf4d5a1a674ed274973 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
