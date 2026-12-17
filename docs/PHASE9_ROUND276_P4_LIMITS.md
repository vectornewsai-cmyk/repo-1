# PHASE9 ROUND276 P4 LIMITS — N2a #77 / PAIRS (arm Q + B HỢP) / recon P2

Tất cả giờ trong file này là UTC, trừ khi ghi rõ +07. Số đo thật, có nguồn; F tự báo dạng `F-276-P4-n`. Đợt 276 mở 11:35:51Z 11/12/2026; FREEZE ~13:35:51Z; hạn cứng 14:35:51Z.

Neo: aggregate đợt 275 `docs/PHASE9_ROUND275_LIMITS.md` (45.819 B, §14.2 parent, ĐỢT KHÔNG SẠCH, chuỗi sạch dừng #52; (q) parent-275 = 83; bàn giao P4-276: N2a #77 + PAIRS tập rep B HỢP 14 run + recon P2). Boot đã đổi sau khi parent đóng 275: kiểm trực tiếp nhiều lần `uptime -s` 11:30:26Z, boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450` (11:37Z, 12:24Z, 13:00Z); **reboot giữa đợt lúc 13:10:24Z** (boot mới `9ce9044c-dedf-496c-8736-857765cdcf67`, kiểm trực tiếp 13:11:29Z — sau mọi số đo của lane, trước FREEZE; T4 poller resume ghi BOOT-DOI 13:11:38Z). Bundle mở đợt `index-C8GarxbG.js` (md5 `748c70b4…`); P1 áp patch `STABILIZE_MART_Q` 11:41:43Z, dist cuối đợt `index-CFSnJYnR.js` (md5 `d642632c7f490603a639ba9907c68ef2`, kiểm 12:41Z); cuối đợt `STABILIZE_MART_Q = false`, `STABILIZE_SUBPX_P = false`.

**Kết quả chính của lane:** (1) N2a #77 = HOLD UNMET 55/56 cả 3 run, chỉ fail `N2a-pitch-artifact-440` như #70–#76. (2) **Arm Q (martingale-centered, P1) TỐT HƠN K/O theo preregister §1.3, CHƯA đạt bar: pooled OLD stab10 15,62 (n=6, rep1 15,55 / rep2 15,70, lệch rep 0,14), stab9v 15,54 — arm tốt nhất mới (O 16,57, K 16,69), cách bar ≤15 là 0,62; H1 VẪN MỞ.** Validity Q 15/15 + 15/15, 0 INVALID. (3) **Tập rep B HỢP: thêm 276-B rep1 (stab10 22,87, ngoài dải kỳ vọng — không loại) → 15 run, n=45, stab10 pooled 18,79** (sd 3,40, khoảng 12,20–26,04), stab9v 18,42, bal 18,54. FPS sạch gộp GIỮ 8 run / 0,64 (cả 3 run 276 đều SẬP off <18). (4) Recon P2 trên bundle CFSnJYnR: tone 0/56 max **0,048300 dB**, VID 0/28 max 0,071447 dB, vid head **4/4**; đồng hồ **4/44** → trigger (f)-266 vẫn kích hoạt (≤5/44); volkey 8/8 max 0,1620 dB; kfvol W1' 4/4 ≤0,0315 max 0,0272 dB (kit đủ probe, start_time=0,0). (5) P4 không ghi file nào trong cửa DECODE đợt này — mọi ghi qua `gate276.sh || exit 1` thật sự; file means ghi hẳn trước marker (11:43:39Z, marker 11:45:48Z), không lặp ứng viên biên giây của 275. W1 chưa mở tính tới lúc nộp 13:11Z (yên #140 chưa attempt — §3).

## §0. Kit + gate

- Kit `hidden_files/round276-p4/{scratch,snap-p1}`; `check-gate276.sh`/`gate276.sh` (sed từ 275, kiểm 4 đường DECODE + 3 đường W1; 11:43Z mở rộng thêm marker p1/t2/t56 như gate P1); gate CLEAN lần đầu 11:37:49Z.
- Mọi lần ghi/chạy đo của lane đều có gate-check `|| exit 1` trong cùng lệnh. Lần ghi cuối trước DECODE là `means-276-p4.py` + mở rộng gate lúc **11:43:39Z** (gate CLEAR cùng lệnh) — marker DECODE lên **11:45:48Z**, tức ghi hẳn trước marker 2m09s, không phải biên giây như `means-275-p4.py` (ứng viên (n)-275, parent phán caveat 0 F). Sau đó P4 dừng ghi, chỉ poll đọc tới GO.
- Cửa DECODE-276 (marker + log driver P3): marker birth 11:45:48Z (2 đường HF + repo-1, kiểm trực tiếp 11:46:17Z); driver bắt đầu 11:48:55Z; long OK 11:54:02Z, normal-a OK 12:03:23Z, normal-b OK 12:10:50Z, normal-c OK 12:17:26Z, normal-d OK 12:22:19Z, **GO 12:22:19Z** (trap log driver). Gate CLEAR kiểm trực tiếp 12:24:21Z. Không reboot trong cửa (boot_id không đổi).
- W1-276: tính tới lúc nộp 13:11Z chưa mở cửa W1 nào (gate CLEAR mọi lần kiểm của lane; T4 poller chờ gate0/postboot suốt từ sau GO, reboot 13:10:24Z, poller resume 13:11:38Z gate0 vẫn không-đạt).

## §1. N2a #77 — HOLD UNMET 55/56

- Scripts mới trong repo (gate CLEAN 11:37:49Z): `scripts/parity276-run.mjs`, `scripts/parity276-run-test.mjs`, `scripts/playfalse276-run.mjs`, `scripts/playfalse-trigger276.test.ts` (sed có kiểm soát từ 275 — hình học ép trigger 275,6 trong playfalse giữ nguyên, kiểm 12 lần xuất hiện, không bị sed thành 276,6).
- 3 run: tất cả **55/56 ĐẠT, noted 11, chỉ fail `N2a-pitch-artifact-440`** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70–#76), rc=1 đúng kỳ vọng.
- Reports `round276-p4/parity276-report-run{1,2,3}.json` (101.919/101.919/101.917 B); md5 run1 `afefdc67016b7ebbd413bfe917c568e6`, run2 `6c7b767752a2ea1239f526e008040bf8`, run3 `6a96cd014be01cd896ab1c43f77ea2f6`; generatedAt 11:38:42/11:40:20/11:40:56Z. N2a #77 = HOLD UNMET, không đổi trạng thái.

## §2. Guards

- tsc rc=0 từ `apps/web`, log 0 B — chạy 2 lần: 11:41:31Z (patch MART_Q áp giữa lúc tsc chạy 11:41:43Z, vẫn rc=0) và **chạy lại sạch 12:50:30–12:51:01Z** trên source cuối (MART_Q=false) rc=0 log 0 B.
- parity-test **40 PASS** (rc=0). playfalse **FIX (A) đã kiểm chứng**, fingerprint CÓ (rc=0). fail-stop rc=3 đúng kỳ vọng với marker giả. wide-rederive **20/20** nhưng chỉ từ file round206 `chrome-2026-11-28T11-49-11-642Z.json` (−12 maxAM=0,240, max|errSt|=0,030) — caveat như 270–275 (quét round276-p1 trước, fallback 275/233/…; không file chrome-*.json mới).

## §3. Yên #140 / W1-276

- Tính tới lúc nộp 13:11Z: **W1 chưa mở, yên #140 chưa có attempt nào** (T4 poller chờ gate0/postboot từ sau GO 12:22:19Z; reboot 13:10:24Z giết poller, resume 13:11:38Z; gate0 vẫn không-đạt). T4 là thẩm quyền phán FINAL yên/W1 sau FREEZE nếu cửa mở muộn. P4 không ghi gì trong bất kỳ cửa nào (marker W1 chưa hiện lần nào trong các lần kiểm của lane; gate CLEAR 13:11:39Z trên boot mới).

## §4. PAIRS / arm Q / B HỢP / FPS / H1

### 4.1 Arm Q — TỐT HƠN K/O, chưa đạt bar

- P1 áp patch `STABILIZE_MART_Q` (PREREG-276 viết trước run đầu; tiêu chí §1.3: Q ĐẠT bar nếu pooled ≤15 + INVALID ≤1; TỐT HƠN K/O nếu pooled < O 16,57 VÀ stab9v ≤ O 16,98 VÀ INVALID ≤1; BÁC nếu pooled ≥ K 16,69). P4 snapshot compare/probe/seek Q rep1 (probe 12:24Z, compare-OLD 12:29Z — compare rep1 bị DECODE chặn lúc 11:46Z, P1 chạy lại sau GO), Q rep2 + B rep1 (12:35Z, B OLD/seek 12:40Z) vào `snap-p1/` (10 file) và tính lại độc lập bằng `means-276-p4.py` (chạy 12:40:53Z, gate CLEAN, rc=0, 48 run, phương pháp OLD khi có file -OLD; lần chạy đầu rc=1 do lỗi unpack clean276 của chính P4, đã sửa + chạy lại — ghi rõ).
- **Q rep1 stab10 15,55** (stab15 16,22, stab21 15,23, stab9v 15,67, bal 14,68, none 1,85; validity 15/15; settle exact 3/stable 12, overshoot 0,140; FPS off 13,92 SẬP, stab/off 0,46). **Q rep2 stab10 15,70** (stab15 15,74, stab21 14,79, stab9v 15,41, bal 16,77, none 13,69; validity 15/15; settle 4/11, overshoot 0,098; off 14,89 SẬP, 0,63). Lệch rep 0,14 — nhỏ nhất trong các arm gần đây.
- **Pooled Q: stab10 15,62 (sd 2,58, khoảng 11,29–18,78, n=6), stab9v 15,54 (sd 2,24), bal 15,73, none 7,77.** Q−O = −0,94 stab10 / −1,44 stab9v; Q−K = −1,06/−2,65; Q−P = −2,31; Q−B(HỢP) = −3,16. **Theo §1.3 preregister: Q TỐT HƠN K/O** (15,62 < 16,57; 15,54 ≤ 16,98; 0 INVALID), **không BÁC, chưa đạt bar** (cách 0,62). **H1 VẪN MỞ**; arm tốt nhất stab10 + stab9v đều là Q (15,62/15,54). Khớp P1-276 từng số (pooled 15,6249, stab9v 15,539, rep 15,55/15,70, validity 0/30). Lưu ý nhỏ: dòng "arm tot nhat" trong means của P1 ghi K 16,69 (script P1 không xét Q trong min) — số pooled Q của P1 vẫn đúng, chỉ dòng tổng kết stale; P4 means ghi Q là tốt nhất.
- Noise-control: static Q 2,04/2,04 (spread 0,00 vs B 2,04 — martingale không dịch khung tĩnh, khác sub-pixel P); none Q rep1 1,85 vs B 13,69 (spread 11,83, khung lấy mẫu như mọi đợt); none Q rep2 13,69 = B none 13,69 (cùng khung thô). Slot seek/deint/comb của Q/B main-only thiếu — không đối chiếu được các slot đó đợt này (seek Q rep1 bị DECODE chặn, không ghi rgb).

### 4.2 Tập rep B HỢP — 15 run, stab10 18,79

- B-verify 276 (main-only, MART_Q=false): **stab10 22,87** (26,04/25,29/17,29 — ngoài dải rep B 271–275 16,69–19,46; stab15 14,76, stab21 14,62, stab9v 17,42, bal 16,49, none 13,69; validity 15/15; settle 7/8, overshoot 0,111; off 11,40 SẬP, stab/off 0,51). Static B-276 = 2,0377 (neo 2,037±0,001 ĐẠT — object-fit fix vẫn MAE-neutral; stab10 xấu bất thường trong khi stab15/21 bình thường, P1 nghi timing/tải snapshot). **Không loại rep** theo preregister.
- Thêm vào tập HỢP (luật (j)-274/275): **15 run, n=45, stab10 pooled 18,79 (sd 3,40, khoảng 12,20–26,04), stab9v 18,42, bal 18,54, none 8,64** (275: 14 run/18,49). Lệch rep B max 6,18 (do rep 22,87). P1 means script ghi pooled B 18,72 (n=39, tập 13 run của P1) — khác tập, không phải lệch số; số chính thức theo tập HỢP là 18,79, parent quyết.
- FPS sạch gộp: cả 3 run 276 SẬP (off 13,92/14,89/11,40 <18) → **GIỮ 8 run, mean 0,64**; FPS sạch đợt 276: không run sạch nào.

## §5. Headed-parity riêng của P4 — KHÔNG chạy (lý do ghi rõ)

- Như 275: patch ĐÃ áp và P1 đã đo trọn Q rep1+rep2 + B rep1 headed; headed-parity riêng của P4 sẽ trùng số đo và tranh chấp source/Chrome với P1/P2 trong khung sạch sau GO (12:22Z) sát FREEZE. P4 đối chiếu độc lập từ JSON thô (means script riêng, snapshot riêng) thay vì chạy lại headed.

## §6. DECODE/W1 — tự kiểm của lane

- P4 không tự báo F nào đợt này: mọi ghi đều gate-check `|| exit 1` trước, 0 ghi trong cửa DECODE [11:45:48Z, 12:22:19Z] theo lịch ghi của lane (kit/scripts/N2a/guards/means xong trước 11:43:39Z; snapshot/means/recon sau 12:24Z; giữa cửa chỉ poll đọc). W1 chưa mở tính tới lúc nộp 13:11Z. Reboot 13:10:24Z sau mọi số đo của lane, trước FREEZE — không đổi số đo nào của P4 (mọi ghi xong trước 13:01:50Z, .done/paths sau reboot qua gate CLEAR trên boot mới). Parent/T3/T4 scan là thẩm quyền đếm DECODE; P4 không đề xuất số F thay.

## §7. Recon P2 — bundle CFSnJYnR (mới, sau patch MART_Q)

P2-276 đo trên bundle `index-CFSnJYnR.js` (md5 `d642632c…`, khác C8GarxbG của 275 vì source thêm cờ MART_Q). P4 đếm lại độc lập từ JSON/WAV thô của P2 (script riêng trong `scratch/`, không import script P2). Kit kfvol ĐỦ: `probe276-kfvol.json` có mặt (start_time=0,0 — kiểm trực tiếp).

- **Tone** (`tone276-p4.py`, chạy 12:41:06Z, gate CLEAN, rc=0; đọc `pan276{a-d,q1-q7}-results.json` + `render276-results.json`): TONE ngoài cửa sổ đầu **0/56 vượt 0,055, max chính xác 0,048300 dB** (lần a, stereo-mp3-steps, pan −0,5) → ĐẠT (275: 0,045834 trên C8GarxbG — bundle khác, parent quyết chuỗi tone 29→30 hay tính lại). VID ngoài cửa sổ đầu **0/28 vượt 0,12, max 0,071447 dB** (lần c, vid-mp4-steps-long, pan −0,5) → ĐẠT (275: 0,067828). VID cửa sổ đầu: a −0,019185, b +0,010438, c +0,025029, d −0,012958 — **4/4 ĐẠT** (275: 2/4; chuỗi vid-head phục hồi 0→1 nếu parent tính). SWEEP dropout thực [0,0,0,0]. Khớp `max276-results.txt` của P2 từng số.
- **Đồng hồ** (`clock276-results.txt` của P2, P4 đọc đối chiếu): **4/44 case ≥0,90×** (d vid 0,99×; q1 sweep 0,90× — không tính DAT trong file P2; q2 wav 0,94×; q6 wav 0,92× + sweep 0,98×; diff trung bình +0,044) → KHÔNG ĐẠT chuẩn (ii); **trigger (f)-266 vẫn KÍCH HOẠT** (4/44 ≤ 5/44; 275: 1/44). Probe rAF P2 12:59Z: idle/loaded đều 60,1 fps — nhịp thấp do tranh chấp phiên song song. P2 là thẩm quyền đồng hồ.
- **Volkey** (`volkey276-p4.py`, chạy 12:55:48Z, gate CLEAN, rc=0; 8 preview JSON + `out/rvk276.wav`): v2 MAX ngoài cửa sổ đầu run1–8 = 0,1330 / 0,1482 / 0,1542 / 0,1436 / 0,1610 / 0,1604 / 0,1620 / 0,1611 dB → **8/8 ĐẠT, max 0,1620 dB** (run7; 275 max 0,1623). Max luôn ở window [1,2) kênh R, cùng dạng. Khớp analyze P2 từng run.
- **Kfvol** (`kfvol276-p4.py`, chạy 12:55:49Z, gate CLEAN, rc=0; 4 run `kfvol276-xcheck-results-run{1-4}.json` + `probe276-kfvol.json` start_time=0,0): W1' v1 max từng run 0,0272 / 0,0231 / 0,0222 / 0,0242 → **4/4 ≤ 0,0315 ĐẠT, max 0,0272 dB**; chuỗi W1' ≤0,0315: 8 → 9 nếu parent chấp nhận (P2 báo theo v2 max 0,0265 — khớp, khác thước v1/v2). W1-head: run1/3 nông (−0,028/−0,009), run2/4 sâu (−0,175/−0,180) — cùng dạng 274/275. MAX 5 cửa sổ v1: 0,0238 / 0,0726 / 0,0232 / 0,0748. Khớp analyze P2 từng số.

## §8. Push #12 — không đổi, chờ user

- Theo (c)/(q)-275: đợt 264–275 = 154 batch / 372 entry / 331 distinct / 320 file mới + oversize 6,4 MB chưa quyết + 3 file (GAP + stabilizePreview.ts + preview.tsx bản hiện tại — lưu ý stabilizePreview.ts nay đã thêm patch MART_Q, bản hiện tại khác bản 275). P4 chỉ stage file lane mình (paths file §9). KHÔNG push — user tự push từ main chat.

## §9. File lane

- Repo (stage trong paths file): `docs/PHASE9_ROUND276_P4_LIMITS.md` (+ `.done`), `scripts/parity276-run.mjs`, `scripts/parity276-run-test.mjs`, `scripts/playfalse276-run.mjs`, `scripts/playfalse-trigger276.test.ts`.
- Kit `hidden_files/round276-p4/`: parity276-report-run{1,2,3}.json + parity209-report.json; `snap-p1/` 10 file snapshot Q/B; `scratch/` gồm gate276.sh, check-gate276.sh, means-276-p4.py + means276-p4-out.txt, tone276-p4.py + tone276-p4-out.txt, volkey276-p4.py + volkey276-p4-out.txt, kfvol276-p4.py + kfvol276-p4-out.txt, wide-rederive-276.mjs + out, failstop276-test.sh + log, log N2a/guards/tsc (2 lần).

## §10. Đề xuất cho parent / T10

1. Arm Q TỐT HƠN K/O theo preregister (pooled 15,62, stab9v 15,54, 0 INVALID), chưa đạt bar (cách 0,62); H1 vẫn mở, Q là arm tốt nhất mới; trục kernel/martingale có gốc thật — cân nhắc arm kế tiếp trên nền Q hoặc bật mặc định (quyết định parent, P1/P4 không tự flip; cờ hiện false).
2. Tập rep B HỢP = 15 run, stab10 18,79 (rep B-276 22,87 ngoài dải, không loại; static neo ĐẠT); FPS sạch gộp giữ 8 run/0,64.
3. N2a #77 HOLD UNMET 55/56; DECODE GO 12:22:19Z; reboot 13:10:24Z sau mọi số đo, trước FREEZE; P4 0 ghi trong cửa (means ghi hẳn trước marker 2m09s), không tự báo F; W1 chưa mở/yên #140 chưa attempt tính tới nộp 13:11Z (T4 phán FINAL).
4. Recon P2 bundle CFSnJYnR: tone 0/56 max 0,048300; VID 0/28 max 0,071447, vid head 4/4; đồng hồ 4/44 trigger (f)-266 vẫn kích hoạt; volkey 8/8 max 0,1620; kfvol W1' 4/4 max 0,0272 (kit đủ probe).
5. Push #12 giữ nguyên chờ user (lưu ý stabilizePreview.ts bản hiện tại đã có patch MART_Q); P4 không stage thêm ngoài file lane.
*Kiểm cờ trước khi nộp (2026-12-11T13:12:05Z, trước FREEZE): thân file trước dòng footer này 15119 B / md5 d2cb1d106db20c10b253ce72cfdf66c7 — kiểm bằng cách bỏ dòng footer cuối rồi md5sum.*
