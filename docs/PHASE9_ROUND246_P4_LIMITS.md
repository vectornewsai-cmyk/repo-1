# PHASE9_ROUND246_P4_LIMITS.md — P4-246: Harness N2a lần 48 + đối chiếu P3 độc lập (Editing Core)

**Đợt:** 246 = đợt thứ 54 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — harness N2a + cross-check P3. Mở lượt cron 06:35:51 +07 07/12/2026 (23:35:51Z 06/12), hạn cứng 02:35:51Z 07/12/2026 (09:35:51 +07). P4-246 viết LIMITS này lúc ~01:01Z 07/12 (gate CLEAR 01:01:16Z).
**Repo `~/workspace/repo-1`. Không push GitHub. Không release/tag. Không code giả/mock.**

## §0. Kết luận trước (đọc 30 giây)

**Harness N2a lần 48: 55/56 ×3 — chỉ N2a rớt (GIỮ CHƯA per (k)-232).** Run3 attempt 1 bị ABORT đúng thiết kế khi marker DECODE lên giữa chừng (23:49:43Z); attempt 2 chạy tay sau GO, 55/56.
**Đối chiếu P3 độc lập: 14/14 KHỚP** (analyze byte-identical; J15/J12/vọt/flush/N11b/re-decode/demux/RMS=0/PFR/clamp/replay — khớp từng số). **+ 3 phát hiện mới của P4** (không ảnh hưởng verdict): (1) P3 §10 dòng "cụm lớn nhất" SAI ở 4/5 pass (số headline 129 cụm / 863 over-bar thì ĐÚNG); (2) **P2-246 đánh số boot LỆCH −1** so với đồng thuận 5 luồng (T01/P3/P4/T5/T56) — btime đúng, chỉ số boot sai; (3) rebuild dist 00:38Z mà P2 chưa xác định được chủ là **P1-246** (vite 00:38:24–00:38:49Z → C5Xb7cL3).
**Guard (A): 1 clamp (i) THẬT tại mép dưới trong driver** (c ph2 idx 4549, ph 270,4667) — lần đầu có clamp (i) thật kể từ 244; mock A/B/C + kịch bản P3 đều PASS; F-240-P4-1 fail-stop VẪN GIỮ.
**2 mâu thuẫn (n)(11)/(12) đợt 245 — ĐÃ GIẢI QUYẾT, P3-246 §12.1 đồng thuận với P4:** (11) holdMax lấy countersEnd (P4 đúng); (12) tổng DECODE 245 = 48 file (P4 đúng) — P4 xác định thêm file chênh lệch là `render-245.log` (mtime 18:07:53.346Z, 0,346 s quá biên cửa C của P3).
**Reboot #204→#205 lúc 23:45:21Z, lần thứ 24 liên tiếp; #204 sống 1.006 s** (ngắn thứ 2 sau #198). Mọi đo P4 trên #205 (trừ build/mock/suite trên #204, ghi rõ).
**P4 tự thân: 0 vi phạm W1, 0 vi phạm DECODE.** Quét DECODE độc lập của P4: **15 file ngoài round246-p3 trong 4 cửa — KHỚP TỪNG FILE với P3 §13.1** (S1 11 / D1 1 / S2 3 / D2 0). W1 toàn đợt: CHỜ T4-246 (chưa nộp lúc P4 viết) — T10/parent phán.
**FULL PASS: P4 KHÔNG QUYẾT** (T8 chưa nộp; P2-246: tone ĐẠT, đồng hồ KHÔNG PHÁN XÉT — xem §13).

## §1. Harness N2a — LẦN 48: 55/56 ×3 (chỉ N2a rớt)

- **run1:** 2026-12-06T23:45:55.901Z, md5 `12f208023601d4736f162bea5826a687`, 101.918 B, **55/56**. **run2:** 23:49:09.178Z, md5 `09e2afe79772cdd10cf858e87eecbf59`, **55/56**. **run3 (attempt 2):** 2026-12-07T00:43:29.829Z, md5 `466d3d0a75467ffc3b7115300b70b8d4`, **55/56**.
- Chỉ rớt: **N2a-pitch-artifact-440** (cả 3 run). N2a bit-identical cả 3 run và vs run1 đợt 245: worstErr 0,39800236722239146 st, worstAM 0,533859756390392, worstSB 0,16009137668798298; +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 215 Hz err −0,398 st AM 0,525; +7 663,4785796780179 err +0,111 st; −7 289,56533754218526 err −0,243 st.
- Chênh duy nhất giữa các run là 4 giá trị thời gian ffmpeg (run1 vs run2 chirp 0,262 s vs 2,781 s — run2 chậm hơn do reboot + tải smoke P3 chạy song song).
- **run3 attempt 1 ABORTED (đúng thiết kế):** gate-run check1 23:49:18Z / check2 23:49:23Z CLEAN (boot `27c587da`), marker DECODE lên **23:49:43.375Z** giữa chừng; gate-run kill process group; log dừng giữa S2 ở 8.468 B. Wrapper retry BLOCKED precheck và **EXHAUSTED 20 attempt lúc ~00:08:47Z** (attempt 20 BLOCKED), thoát rc=3; bản ghi ABORT giữ trong bộ nhớ wrapper không được flush. P4 append dòng ABORT vào `parity246-run3-attempt1-stdout.log` lúc 00:39:54Z khi gate CLEAN trở lại (ghi rõ là ghi muộn).
- **run3 attempt 2 chạy tay** theo đúng luồng của wrapper (precheck 00:40:50Z CLEAN → gate-run → copy report): rc=1 (rc của harness khi có case rớt — đúng như run1/run2), report lưu `parity246-report-run3-attempt2.json` + canonical `parity246-report-run3.json` lúc 00:43:33Z.
- Kit: copy `round245-p4/scratch` → `round246-p4/scratch`, sed 245→246; tạo script repo `scripts/parity246-run.mjs`, `scripts/parity246-run-test.mjs`, `scripts/playfalse246-run.mjs`, `scripts/playfalse-trigger246.test.ts` (sed từ bản 245). Sửa sau sed: `n11b246-p4.py` baseline về 245 (base56/base60, assert 171.113/186.307) và `r2p246-p4.py` (khôi phục dòng glob round245 mà sed đã ghi đè).
- **N2a GIỮ CHƯA (lần 12 ở đợt 208, (a4)-205/(a4)-206/(a4)-207 + (r)-208 — parent chọn (A)).** Owner P4 từ đợt 205. P1-246 không sửa N2a bằng chỉnh tham số (xem LIMITS P1 — N2a rớt 330/550 với AM 0,69–0,93; square-crossfade qua sim nhưng tạo click ~1,9 nên không phải hướng sửa).

## §2. Boot / reboot — #204→#205 lúc 23:45:21Z, lần thứ 24 liên tiếp

- Boot lúc mở đợt: **#204** (btime 1796599715 = 23:28:35Z, boot_id `a7d0401f-4110-4479-873b-b7f0dada0c61`) — khớp T01-246 survey 12/12 nguồn. Reboot #203→#204 = lần 23 (T01-246 §2).
- **Reboot #204→#205 lúc 23:45:21Z** (btime mới 1796600721, boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292`), **lần thứ 24 liên tiếp**; **#204 sống 1.006 s** (23:28:35Z → 23:45:21Z, ngắn thứ 2 sau #198 917 s). P4 xác minh trực tiếp qua `/proc/stat` btime + boot_id lúc viết LIMITS (btime vẫn 1796600721 — boot hiện tại #205, chưa có reboot mới tới 01:01Z).
- Reboot xảy ra giữa harness run1: run1 vẫn hoàn thành sạch (không abort, report 23:45:55Z, lưu 23:46:01Z).
- P3 build/mock/suite chạy trên #204; smoke + driver chạy trên **#205**. Mọi JSON driver của P3 ghi boot num 205, btime 1796600721. T01-247 xác nhận số boot.
- **Lưu ý đối chiếu (xem §13.3): P2-246 đánh số boot lệch −1** (P2 gọi boot mở đợt là #203 và reboot 23:45:21Z là #203→#204 lần 23) — P2 bỏ sót reboot #203→#204 lúc 23:28:35Z (7 phút trước khi đợt mở). Btime P2 ghi đúng cả hai mốc; chỉ số boot sai. Đồng thuận T01/P3/P4/T5/T56: boot mở đợt #204, reboot 23:45:21Z là #204→#205 lần 24.

## §3. Fail-stop F-240-P4-1 — VẪN GIỮ

- Kiểm chứng có kiểm soát 23:54:13–23:54:16Z trên #205: dùng bản sao `wait-batch246.sh` (3 attempt, sleep 1) + marker GIẢ qua env `GATE_FLAG` trong `/tmp/failstop246-test/` (marker thật lúc đó đang UP cho smoke2 của P3; test chỉ dùng marker giả): 3× BLOCKED precheck → `FAIL-STOP: tsc246-fromroot rc=3 — batch DUNG, khong sang buoc sau (F-240-P4-1)`, exit 3; không tạo log tsc/appsweb/vite/test/wide nào. Log ghi vào scratch chỉ sau khi gate CLEAN (00:40Z): `scratch/failstop246-test.log`, 1.734 B.
- Hardcode giữ nguyên (chỉ dùng cho test): "EXHAUSTED 20 attempts" (test chỉ 3) và "sleep 60" (test sleep 1).
- Batch thật (§12) chạy sau GO, không gặp BLOCKED nào — fail-stop không bị kích hoạt nhầm.

## §4. Guard (A) — mock + A/B + kịch bản P3: TẤT CẢ PASS (trên #205)

- **Mock** (`playfalse246-run.mjs`, RC=0; chạy lại 00:40Z, lưu `scratch/playfalse246-out.txt`, 2.060 B): fingerprint nổ tại ctxT=15,38, ph=270,6 (pc=1 po=31 hlr=1 pf=0); trigger n=89, outsideBy=170, window [240,6, 270,6], base 30040; đối chứng âm hlr delta 7, pf 0; unit control playSegment(29870)=false, (30040)=true.
- **A/B** (`playfalse-ab246-run.mjs`, RC=0, **21/21 ✓, 0 fail**; lưu `scratch/playfalse-ab246-p4-out.txt`, 2.032 B): kịch bản P3 A/B/C chạy lại độc lập 3 ✓ + FIX/NOFIX 18 ✓ (FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0, hits=0, clamps=1, replays=2; NOFIX loop1 pf=1 hbr=1 po=1 pc=1 hlr=0, hits=1).
- **Kịch bản P3 trực tiếp** (`reverseAudio246P3.test.ts`, RC=0, **3/3 PASS**; lưu `scratch/p3scenario246-out.txt`, 868 B): A outsideBy=67, loop1 pc=1 po=1 hlr=1 pf=0; B outsideBy=−33; C outsideBy=301, tổng pc=1 po=2 hlr=2 pf=0 sau 12 tick. Số giống hệt 245.
- Nợ test skip > 1 s — ĐÃ ĐÓNG ở (m)-245 (parent chấp nhận); P4-246 không mở lại.

## §5. playFalse / playClamped / replay — 0 hit + 1 clamp (i) THẬT tại mép dưới

- **playFalse = 0 ở cả 6 pass, cả hai pha** (tổng qua các đợt 231–246 GIỮ 13 hit).
- **playClamped Δ tổng 34** (long 4, a 7, b 5, c 4, d 9, smoke 5); **30 sự kiện** (a 6, b 5, c 4, d 8, long 4, smoke 3); chênh 4 là +2 sự kiện (a ph1 idx 237, d ph1 idx 231, smoke ph1 idx 272 + ph2 idx 1501) — cùng mẫu event-vs-Δ như 245. 29 sự kiện ở mép TRÊN 300,2–300,53 (nhánh (iii)); **1 sự kiện "KHAC" ở c ph2 idx 4549, ph 270,4667, dpc=+1 dhlr=+1 dpo=+1 dpf=0 dhbr=0 drb=0** (t=177.656, ctxT=127,1205, pc=4, rb 10→10, lastDecMs 3287→3287) — clamp đầu tiên trùng với một lần replay tại ph ≤270,6 (245: 0).
- **Sự kiện (i) — c ph2 idx 4549, ph 270,4667 (P4 đếm độc lập từ JSON, khớp P3 §7.3 từng trường):** ph ĐÓNG BĂNG tại 270,4667 trong 6 record liên tiếp (idx 4543–4548, ~90 ms wall, ctxT 126,98→127,07) rồi tại idx 4549: pc 3→4 (+1), hlr 87→88 (+1), po 314→315 (+1), pf +0, hbr +0, rb 10 (không rebuild); sau clamp ph nhích tiếp xuống 270,4333 (idx 4551) — tiếng không đứt (rms 0,3143→0,3568). Chữ ký pc+1 kèm hlr+1 cùng tick chỉ nhánh (i) mới cho (nhánh (iii) tickEntry clamp cho dhlr=+0); xảy ra trong lúc hold; tại vùng mép dưới (ph 270,4667 — thấp hơn mép 270,5333 đúng 0,0667 s = 2 tick). **Nhánh (i) VẪN NỔ ĐÚNG khi đoạn thực sự ngoài mép — lần đầu có clamp (i) trong driver thật kể từ 244** (243: 2, 244: 2, 245: 0, 246: 1).
- **Replay tại ph ≤270,6: 270** (ph1 227 + ph2 43; per-pass ph1/ph2: long 67/5, a 34/7, b 44/9, c 41/9, d 41/5, smoke 0/8), false 0. Trong 270 lần: 1 lần có clamp tại mép dưới (trên); 269 lần còn lại lặp thành công ngay vì đoạn nằm TRONG cửa sổ mới.
- Frozen@270,5333: long 0/1, a 91/0, b 88/1, c 1/2, d 0/1, smoke 0/104; tổng ph1 180, ph2 109, **tổng 289** (245: 394).

## §6. Bảng 6 pass — đếm độc lập từ JSON thô (countersEnd)

| Pass | records (ph1+ph2) | pf | pc (ph1+ph2) | po (ph1+ph2) | holdMax (s) | rebuilds ph1 | decode-đầu (s) | flush ≥6 s ph1 |
|---|---|---|---|---|---|---|---|---|
| long | 6.438 (4.824+1.614) | 0 | 4 (0+4) | 479 (370+109) | 3,7326 | 11 | 12,017 | 8/12 |
| a | 4.669 | 0 | 7 (4+3) | 339 (229+110) | 3,0389 | 7 | 5,999 | 6/8 |
| b | 4.708 | 0 | 5 (3+2) | 330 (225+105) | 3,3205 | 6 | 5,287 | 4/7 |
| c | 4.662 | 0 | 4 (2+2) | 328 (224+104) | 2,5136 | 6 | 5,005 | 4/7 |
| d | 4.463 | 0 | 9 (5+4) | 332 (226+106) | 2,6151 | 6 | 4,539 | 4/7 |
| smoke | 2.801 (1.198+1.603) | 0 | 5 (2+3) | 194 (87+107) | 2,8706 | 2 | 7,101 | 3/3 |

- Driver playOk ph1 tổng 1.274, ph2 534 (cộng smoke: 1.361/641). First-sound idx (ph1): long 276, a 236, b 217, c 238, d 204, smoke 272. partialFail 0, preloadFallback 0, preloadEsc 0 ở mọi pass.
- **J live ph1: 36/36, 0 trượt + smoke 2/2** (bằng 245). Biên hẹp nhất (min preload−decode trên các rebuild ph1): long 6,311 s (decode 8,689 / preload 15), a 8,204 s (10,835/19,039), b 7,704 s (7,296/15), c 8,105 s (6,895/15), d 7,823 s (7,177/15), smoke 13,322 s (8,981/22,303) — khớp `jlive246-out.txt` của P3 từng số.
- **Smoke1 (đã bị ghi đè — P4 phân tích trước khi mất):** chạy 23:49:43–23:53:04Z trên #205 nhưng JSON ghi BOOT_NUM=204 (nhãn stale; bootId/btime trong JSON đúng của #205); 2.371 record; decode đầu 15,967 ms (loadPreClick 16,12); playOk Δ=176 (ph1 76 + ph2 100); pf 0; pc 0; holdMaxSec 4,527891; rebuilds Δ=6; first sound ph1 idx 288; RMS=0 (A) 0; decodeEnds: first 15,967 ms (flush 13,706), rebuilds ph1 7,804/8,416/6,988, redecode 8,407, rebuilds ph2 9,233/12,833/14,402; flush ≥6 s 8/8; reDecodeRan True, 45.000 ms; abortedW1 False. **PFR smoke1: P3 xác nhận 0 (P3 §2) — P4 không kịp kiểm `pfr` trước khi JSON bị ghi đè (xem §11).**
- Driver run 1 bị P3 kill 23:55:08Z (trap, marker GO) để sửa BOOT_NUM 204→205 (long pass kill exit=143 lúc 23:55:19, chưa có JSON).
- **Smoke2 (chính thức):** BOOT_NUM=205, exit=0 23:58:50Z; 2.801 record (ph1 1.198 + ph2 1.603), recCount 2.800; pf 0, pc 5 (2+3), po 194 (87+107), holdMaxSec 2,870567, rebuilds 6, hlr 46, hbr 0; first sound ph1 idx 272; RMS=0 (A) 0; PFR 0; first decode 7,101 ms (flush 6,487); rebuilds ph1 8,981/9,187; redecode 4,201 (flush 3,427); flush ≥6 s 7/8; loadPreClick 8,30/5,19/2,74; bundle Cj9J5E80.
- **Driver run 2** (`run-all246.sh`, BOOT_NUM=205, 23:59:21–00:38:18Z): 5 pass OK attempt 1, exit=0; marker GO 00:38:18Z. long OK 00:04:54, a OK 00:14:03, b OK 00:21:12, c OK 00:30:09, d OK ~00:37 (d chờ trong load-gate poll, good=0/3 tới ~00:32). Load lúc driver mở 1,74/4,11/2,85, lúc kết thúc 1,83/2,57/2,47.
- **holdMax — quy ước đứng (xem §15.1): lấy từ countersEnd.** Đợt 246 analyze "cuối" = countersEnd ở mọi pass (long 3,733, a 3,039, b 3,320, c 2,514, d 2,615, smoke 2,871 — khớp từng số với P3 §12.1).

## §7. N11b / re-decode / demux

- **N11b:** baseline assert PASS — CHUẨN n=56 total 171,113 mean 3,056 median 2,474 ĐẠT 52/56; THAM CHIẾU P4 n=60 total 186,307 mean 3,105 median 2,474 ĐẠT 55/60. Điểm mới cả 4 đều đủ điều kiện (loadPreClick1 < 1,2): a 5,999, b 5,287, c 5,005, d 4,539 s; long 12,017 KHÔNG đủ điều kiện (loadPreClick1 1,21 — vượt 0,01). Kết quả **CHUẨN n=60, total 191,943, mean 3,199, median 2,559, ĐẠT 53/60**; THAM CHIẾU P4 n=64, total 207,137, mean 3,237, median 2,528, ĐẠT 56/64. Sorted list khớp P3 `final246-out.txt` từng số; long không eligible (khớp P3 §4).
- **Re-decode [270,300]: 5/5 nhanh hơn** — long 12,017 vs 3,697 (−8,320 ms, flush −7,387); a 5,999 vs 4,441 (−1,558, flush −1,020); b 5,287 vs 3,594 (−1,693, flush −1,302); c 5,005 vs 4,514 (−491, flush −312); d 4,539 vs 3,830 (−709, flush −1,165). Lũy kế **104/135 → 109/140**. (b nhanh lại sau lần re-decode CHẬM ĐẦU TIÊN ở 245.)
- **Demux >900 ms: 2 mới** — long first 1,212 ms, a rebuild 953 ms; pool 57 → **59**. Smoke: 0 mới.
- **Flush ≥6 s: ph1 26/41, mọi pha 37/64** (245: 20/41, 29/60 — XẤU HƠN). Per-pass mọi pha: long 11/17, a 8/13, b 6/11, c 6/12, d 6/11. Early-rate long+a **14/20 = 70,0% > 15%** → sampler v2 chạy cho b/c/d (xem §10).
- **Flush pool (P3 `flush-pool246-out.txt`, P4 chưa tính pool độc lập — như 245, đối chiếu qua file P3 + kiểm early-rate):** file 170 (245: 165); LAN DAU (cold, ph1) n=152 med 2,447 mean 3,261 max 17,898; REBUILD (ph1) n=956 med 3,408 mean 4,324 max 16,669; RE-DECODE (ph2) n=147 med 2,008 mean 2,588 max 11,486; ALL ph1 n=1,108 med 3,176 mean 4,178 max 17,898; Pearson flush~load1mean r=+0,195, flush~cpumean r=+0,374 (n=1,614); flush/tổng decode n=1,614 min 0,48 med 0,85 mean 0,84 max 0,96. P3 kết luận nguyên nhân chính VẪN CHƯA XÁC ĐỊNH (sampler được minh oan |r| < 0,25; chậm cả khi load thấp lẫn sampler tắt) — P4 chưa xác minh độc lập tương quan sampler (xem §13.4, nợ chuyển tiếp).

## §8. Drift S2 — cụm + over-bar đều TĂNG (129 cụm / 863 over-bar)

- **Cluster: 129 (long 38, a 23, b 22, c 20, d 26)** — TĂNG 12 so với 117 đợt 245 (long 53, a 16, b 13, c 15, d 20). Long giảm (53 → 38) nhưng a/b/c/d đều tăng.
- **Over-bar mẫu S2 (THÔ, từ analyze): 863 (long 258, a 188, b 99, c 112, d 206)** — TĂNG 100 so với 763 đợt 245. Đối chiếu thô (analyze): FROZEN over-bar (long 248, a 185, b 94, c 106, d 199) + MOVING (long 10, a 3, b 5, c 6, d 7) = 863 (5 pass chính); + smoke FROZEN 40 + MOVING 1 = 41; tổng thô 904.
- **S2-lọc của dive (bộ lọc lagging-peak): 852** (long 254, a 187, b 97, c 109, d 205) — thấp hơn thô 11 mẫu do bộ lọc loại 11 mẫu lagging-peak (long 4, a 1, b 2, c 3, d 1). Số headline đợt này lấy 863 (thô ph1, khớp P3 §10-245); số lọc 852 ghi rõ để không ai đọc nhầm thành lệch.
- THO med/p90/max (FROZEN, từ analyze — khớp P3 §10 từng số): a 0,300/0,519/0,826, b 0,222/0,485/0,726, c 0,311/0,481/0,711, d 0,233/0,504/0,893, long 0,222/0,493/0,696, smoke 0,319/0,496/0,685. Analyze drift med/p90/max: long 0,130/0,459/0,819, a 0,156/0,463/0,826, b 0,137/0,430/0,837, c 0,178/0,437/0,815, d 0,141/0,448/0,893, smoke 0,167/0,433/0,685.
- **Cụm tại ph 270,5333: 3 cụm, đều ở pass a (n=11/3/8, drift −0,530 hằng số — playhead đóng băng tại mép trong lúc hold; KHÔNG kèm clamp nào)** — khớp P3 §10. (245: 0 cụm tại 270,5333; 244: long có cụm 2 tại 270,5333.)
- Vọt >2× mới: long #10 (3,156→8,689 s = 2,75×) và c #5 (3,357→6,895 s = 2,05×) — xem §9.
- **Sai số trong P3 §10 (P4 phát hiện — xem §13.2):** dòng "Cụm lớn nhất" của P3 SAI ở 4/5 pass. Số đúng (từ dive log của chính P3, byte-identical với dive của P4): long lớn nhất n=13 @ph 290,4333 (drift −0,619..−0,537) — P3 ghi n=9 (nhầm số thứ tự cụm cum 9 với kích thước n=13); a lớn nhất n=25 @ph 260,4667 (drift −0,730..−0,570) — P3 ghi "n=5 @270,5333 drift −0,637..−0,556" (gộp nhầm cụm cum 1 @279,7333 với 3 cụm tại 270,5333); b lớn nhất n=13 @ph 300,3000 — P3 ghi "n=1, mọi cụm n=1" (SAI — b có 22 cụm, lớn nhất 13); c lớn nhất n=14 @ph 259,5333 — P3 ghi "n=1" (SAI). Chỉ d đúng (n=27 @ph 300,27–300,33, drift −0,893..−0,570, t 17,78–18,61 s). Số headline (129 cụm / 863 over-bar) của P3 ĐÚNG; chỉ dòng "cụm lớn nhất" sai. Không ảnh hưởng verdict.
- Ghi nhận: drift xấu hơn về số lượng (cụm +12, over-bar +100) — trùng với flush chậm (26/41 ≥6 s) + sampler BẬT lần 2 + tải cao lúc đo. Đây là drift do TẢI/điều kiện đo + sampler, không phải do fix (A) — fix chỉ chạm guard clamp, không động logic drift/hold; playOk/holdLoopRestart vẫn chạy bình thường (hlr 70–114/pass driver).

## §9. Pool r2p — J15 0/1040, biên 0,318 s KHÔNG ĐỔI (đợt thứ 11)

- **Pool: 1.040 rebuild** (1.004 + 36). J15 >15 s: 440 (+30), phân biệt thật 5 (không đổi); J12 >12 s: 545 (+33), phân biệt thật 18 (không đổi).
- J-max(12,3x+1): trượt **0/1040, biên 0,318 s không đổi (đợt thứ 11)**; J15: 0/1040, biên 0,318 s; H2: 0/1040, biên 1,086 s; H3: 0/1040, biên 0,639 s; D-san12: trượt **2/1040** (cùng 2 cũ: 224-a #1 thiếu 0,484 s, 226-c #7 thiếu 5,287 s), biên 0,391 s.
- **MISS MỚI đợt 246: 0** — cả 36 rebuild đều ĐỦ cả 3 luật (D12/H3/H2).
- Vọt >2×: **70 cặp** (245: 68; +2 mới ở trên); >3×: 7; >4×: 2; >7,5×: 0; max vẫn 6,61× (213-a #2).
- Đối chiếu r2p: diff có thứ tự cho thấy **0 dòng chỉ có ở P3** (mọi dòng P3 đều có trong file P4); file P4 có 12 dòng chi tiết thêm (dòng MISS, chi tiết D-MISS, luật H1–H4, tiêu đề mục). P3 r2p 246.586 B (md5 `1c99869525f3b820010e0935fbb20996`) vs P4 r2p 248.199 B (md5 `02b058c7a291f7420338ced395b76f62`).
- Đối chiếu drule: pool 175 file, 1.040 rebuild; D12 2/1040, D15 1/1040, D18 0/1040, J15 0/1040 biên 0,318, H2 0/1040 biên 1,086, H3 0/1040 biên 0,639; MISS MỚI 246: 0 — khớp P4 r2p.

## §10. Sampler v2 — BẬT LẦN 2 LIÊN TIẾP (early-rate 70,0% > 15%)

- **Early-rate watcher: CHẠY ĐÚNG** (P3 §5 — P4 kiểm độc lập từ `early-rate246-p4-out.txt`: long 8/12, a 6/8 → **14/20 = 70,0%**). Sampler chạy: **b n=50 mẫu, c n=50 mẫu, d n=50 mẫu**; long/a n=0. Decode 246 có sampler: n=64 dòng (đều ở b/c/d).
- **Chuỗi BẬT: 1 (245) → 2.** Lần BẬT này đúng luật (f)-221 (flush chậm — 26/41 ph1 ≥6 s), KHÔNG phải lỗi đo.
- P3 kết luận sampler được minh oan (flush~sampler |r| < 0,25 mọi chỉ số, §6) — **P4 chưa xác minh độc lập tương quan này** (chỉ đối chiếu số headline flush pool + early-rate). Nợ chuyển tiếp cho P4-247 hoặc T10/parent quyết có cần xác minh thêm không (xem §15).

## §11. RMS=0 (A) / PFR

- **RMS=0 (A) (ph1, sau tiếng đầu): 1 mẫu — pass b, ph1 idx 842** (t=45.519,8 ms, ctxT=28,241, ph=280,5333, frozen=True, loaded=1, c.rb=1; neighbours rms ~0,31; mẫu đơn lẻ, không ở mép 270,5333; (B) chuỗi ≥3 = 0). Mọi pass khác 0; smoke 0. Khớp P3 §8 từng trường (kể cả chi tiết extract của P3 in "1 mau idx=[]" cho pass b — lỗi in của extract; idx [842] lấy từ `final246-out.txt`, P4 đã kiểm trực tiếp từ JSON).
- Chuỗi: theo cách đếm 6 pass (gồm smoke) **GIỮ 0** (đã đứt từ 245); theo cách đếm riêng 5 pass driver **3 → 0 (ĐỨT — vì b 1 mẫu)**. P4 ghi CẢ HAI số như P3 — parent quyết cách đếm đứng.
- **PFR: 0 record trong cả 6 JSON còn tồn tại → lũy kế 0/249** (0/243 + 6 lần load), theo lệ pha-1-only (k)-244; P3 đồng thuận (0/249). **Caveat:** JSON smoke1 đã bị ghi đè trước khi P4 kiểm `pfr` của nó; P3 §2 xác nhận smoke1 pfr 0 (P4 đã phân tích smoke1 trước khi mất: pf 0, pc 0 — xem §6 — nhưng không kiểm trường `pfr` riêng). Nếu parent tính smoke1 như lần load thứ 7 thì tổng là 0/250; P4 giữ 0/249 theo lệ đứng (chỉ đếm JSON còn tồn tại).

## §12. Batch — DONE 00:53:54Z, BATCH-RC=0, tất cả attempt 1

- tsc-fromroot rc=0 (00:49:53Z, 0 lỗi), tsc-appsweb rc=0 (00:52:41Z, 0 lỗi), vite rc=0 (00:53:33Z, built 33,70 s) → bundle **`index-C5Xb7cL3.js`, 1.794.641 B, md5 `e7e4c5270f7299098584722eb0baa78b`**; parity-test **PASS 40 test**, rc=0 (00:53:44Z); wide **KET HOP 20/20 | band 20/20 | WIDE 20/20**, rc=0 (00:53:54Z; run1 10/10 + run2 10/10; non-m12 band-only 70/70; −12 maxAM=0,240 max|errSt|=0,030 max|errStWide|=0,030). Tất cả trên boot #205.
- Bundle batch C5Xb7cL3 khác bundle driver Cj9J5E80 vì P1-246 sửa `stabilizePreview.ts` 23:57:21Z + tạo `stabilizePreview246P1.test.ts` 23:58:16Z SAU khi P3 build (23:43:50Z). **Build xác định:** cùng bundle C5Xb7cL3 md5 `e7e4c527…` được build lại byte-identical 3 lần — P1-246 vite 00:38:24–00:38:49Z, P4 batch vite 00:53:33Z, P2-246 build 00:56:34–00:56:47Z. (P2 §1 ghi "luồng build chưa xác định được từ log P1-246" cho rebuild 00:38Z — P4 xác định tại đây: rebuild 00:38Z là P1, xem LIMITS P1 §4; rebuild 00:53:31Z là batch P4.)
- `dist/` build ra KHÔNG stage (theo lệ P1 — chỉ stage 6 entry ở §16).
- **Lưu ý — `apps/web/vite.n2.config.mjs` (KHÔNG stage):** mtime file này đổi thành 00:53:53Z trong cửa batch P4 (giữa parity-test 00:53:44Z và wide 00:53:54Z) nhưng P4 không xác định được tiến trình nào ghi nó — không script nào của P4 tham chiếu file này (đã grep toàn bộ kit + script batch + `parityHarness209.test.ts`). Nội dung là fixture vite preview chung (port 5490, 236 B), không phải deliverable đợt 246. Tiền lệ đợt 245: batch 245 chạy cùng các bước (parity-test 19:15:37Z, wide 19:15:48Z) và paths 245 cũng KHÔNG stage file này. P4 theo tiền lệ: KHÔNG stage; ghi nhận tại đây để T10/parent khỏi tưởng P4 sửa sót file repo.

## §13. Đối chiếu P3/P1/P2 độc lập — 14/14 KHỚP + 3 phát hiện mới

### 13.1. Bảng đối chiếu P3 (14 hạng mục — P4 đếm độc lập từ JSON thô)

| # | Hạng mục | P3 | P4 (độc lập) | Kết luận |
|---|---|---|---|---|
| 1 | analyze output | `analyze246-out.txt` | `analyze246-p4-out.txt` 197.718 B, md5 `a4a2ec9f77a4610604782b0e5afbfde9` | **BYTE-IDENTICAL** |
| 2 | playFalse/playOk từng pha | pf246-out.txt | a 229/110, b 225/105, c 224/104, d 226/106, long 370/109, smoke 87/107 | KHỚP từng số |
| 3 | J15 / J12 / vọt | J15 440/5, J12 545/18, vọt 70 (mới c #5 2,05×, long #10 2,75×) | giống hệt (xem §9) | KHỚP |
| 4 | J live ph1 | 36/36, biên hẹp nhất long 6,311 / a 8,204 / b 7,704 / c 8,105 / d 7,823 s | giống hệt (xem §6) | KHỚP |
| 5 | Flush ph1 / mọi pha | 26/41, 37/64 | giống hệt (xem §7) | KHỚP |
| 6 | N11b | n=60 median 2,559 mean 3,199 ĐẠT 53/60, sorted list, long không eligible | giống hệt (xem §7) | KHỚP |
| 7 | Re-decode [270,300] | 5/5 nhanh hơn, lũy kế 109/140 | giống hệt (xem §7) | KHỚP |
| 8 | Demux >900 ms | 2 mới (a rebuild 953, long first 1.212), pool 59 | giống hệt (xem §7) | KHỚP |
| 9 | RMS=0 (A) | b 1 mẫu idx 842 (chi tiết đầy đủ) | giống hệt (xem §11) | KHỚP |
| 10 | PFR | 0/249 | giống hệt (xem §11, caveat smoke1) | KHỚP |
| 11 | Clamp-scan / replay | 30 sự kiện = 34 Δ; replay ph≤270,6 = 270 (ph1 227 / ph2 43) | giống hệt (xem §5) | KHỚP |
| 12 | drule / r2p pool | 175 file, 1.040 rebuild; D12 2/1040, J15 0/1040 biên 0,318; MISS MỚI 0 | giống hệt (xem §9) | KHỚP |
| 13 | Drift S2 headline | 129 cụm / 863 over-bar (thô); S2-lọc 852 | giống hệt (xem §8) | KHỚP |
| 14 | Sampler v2 | early-rate 14/20 = 70,0%; b/c/d 50 mẫu mỗi pass; decode có sampler n=64; chuỗi BẬT 1→2 | giống hệt (xem §10) | KHỚP |

**Kết quả: 14/14 KHỚP** (bằng đợt 245). Các số P3 đã tự kiểm bằng 2 cách độc lập ở những chỗ có thể (clamp-scan + đếm trực tiếp từ JSON) — P4 là cách độc lập thứ ba cho cùng các số.

### 13.2. Phát hiện mới (1): P3 §10 dòng "cụm lớn nhất" SAI ở 4/5 pass

Xem §8 (chi tiết đầy đủ). Tóm tắt: long đúng ra n=13 (P3 ghi n=9 — nhầm số thứ tự cụm với kích thước); a đúng ra n=25 @260,4667 (P3 ghi n=5 @270,5333 — gộp nhầm 2 cụm khác nhau); b đúng ra n=13 (P3 ghi "mọi cụm n=1"); c đúng ra n=14 (P3 ghi "n=1"); chỉ d đúng (n=27). Dive log của chính P3 byte-identical với dive của P4 (diff 0 dòng) — lỗi chỉ ở dòng prose tóm tắt, không phải ở dữ liệu. Số headline 129 cụm / 863 over-bar ĐÚNG. Không ảnh hưởng verdict; parent/T10 ghi nhận để P3 đính chính dòng đó (không cần đếm lại).

### 13.3. Phát hiện mới (2): P2-246 đánh số boot LỆCH −1

P2-246 §0/§1: boot mở đợt "#203" (btime 1796599715), reboot 23:45:21Z "#203→#204 lần 23", "#203 sống 14.558 s". Đồng thuận T01/P3/P4/T5/T56: boot mở đợt là **#204** (cùng btime 1796599715), reboot 23:45:21Z là **#204→#205 lần 24**, #204 sống **1.006 s**. P2 bỏ sót reboot #203→#204 lúc 23:28:35Z (7 phút trước khi đợt mở — 14.558 s của P2 = 19:42:43Z → 23:45:21Z, tức P2 tính #203 sống qua cả reboot 23:28:35Z). Btime P2 ghi đúng cả hai mốc; chỉ số boot lệch −1 cả đợt (P2 "#203" = #204, P2 "#204" = #205). Mọi phép đo P2 đều chạy trên đúng boot (chỉ ghi sai nhãn số) — không ảnh hưởng verdict P2. Parent/T10 lưu ý khi đọc (m) của P2: boot P2 nêu phải +1 mới khớp T01/T5/T56.

### 13.4. Phát hiện mới (3): rebuild dist 00:38Z là P1-246

P2 §1 để ngỏ chủ rebuild dist 00:38Z → C5Xb7cL3. P1 §4: vite build 00:38:24–00:38:49Z → `index-C5Xb7cL3.js` 1.794.641 B. P4 batch vite 00:53:33Z → cùng md5 `e7e4c527…`. P2 build 00:56:34–00:56:47Z → cùng md5. Build xác định, 3 lần byte-identical. Không còn rebuild nào chưa rõ chủ.

### 13.5. Đối chiếu P1-246 / P2-246 (P4 đọc trực tiếp LIMITS, không dùng số của họ làm nguồn quyết cho đo của P4)

- **P1-246 (Editing Core — stabilize phase 2):** zoom floor 1,023 ĐÃ BỎ — đối chứng tĩnh MAE 16,48 → 2,29 (−14,19), khớp đúng đường cong MAE-theo-zoom đo offline (zoom 1,023 thuần cho MAE 16,48). Estimator nhanh hơn 2,94× trong test thuần; FPS preview stab10 0,30× → 1,00× so với enhance tắt (bal 0,30× → 0,78×). **NHƯNG MAE trên footage RUNG TỆ HƠN** (stab10 15,00 → 22,43; bal 18,97 → 20,69; 1080p bal 13,81 → 22,74) — correction chuyển động chưa khớp vidstab (quỹ đạo nhân quả, đói mẫu, cửa sổ làm mượt W=10 mẫu trải ~2,3 s trong khi vidstab ~0,33 s). Denoise/deinterlace tái kiểm KHỚP TỪNG SỐ với 244/245. Click-test 8/8. Test mới 10/10, hồi quy 245 15/15, tsc 0 lỗi. Batch P1: 6 file (stabilizePreview.ts md5 `5a88a96d…`, stabilizePreview246P1.test.ts md5 `8892f8ca…`, preview.tsx md5 `7b2fc204…`, clicktest script, LIMITS + .done). Nợ P1-247: cửa sổ làm mượt theo THỜI GIAN.
- **P2-246 (tone/volkey/đồng hồ, ngưỡng tone mới 0,055 dB):** **TONE 0/56 ĐẠT** (max 0,050289 dB, pass a mp3 −0,5 R — dưới ngưỡng mới với biên 0,004711 dB; dưới ngưỡng cũ 0,049 dB vẫn là 1/56 vượt — verdict ĐẠT đến từ ngưỡng mới, không phải sản phẩm tốt lên; render byte-identical 5 đợt liền). **Chuỗi 0/56: 0 → 1 (HỒI PHỤC — lần đầu sạch kể từ 243).** VID 0/28 ĐẠT (max 0,055828 dB, pass b +0,5 L). Volkey A ĐẠT (0,252/0,162 dB), B ĐẠT (0,0262/0,0433 dB). **F-245-P2-1 ĐÓNG.** **ĐỒNG HỒ: KHÔNG PHÁN XÉT** — chỉ 1 pass yên đủ tiêu chí load1 ≤ 3,0 (q2, load1 2,32 → 0/4 case ≥0,90×); q1 không đủ tiêu chí yên (load1 3,83). Phát hiện quan trọng: q2 yên thật mà đồng hồ vẫn chỉ 0,44–0,48× — tiêu chí yên load1 ≤ 3,0 KHÔNG dự báo được đồng hồ nhanh; P2 đề xuất xem lại chuẩn đo mới — parent quyết. **(A): cơ chế ĐẠT; đồng hồ KHÔNG PHÁN XÉT → (A) KHÔNG đạt cả hai tiêu chí đợt này; (A) GIỮ làm lệ đứng.**
- **F-246-P2-1 (MỚI — P2 tự báo): VI PHẠM GATE — 3 lần chạy pan-b liên tiếp đều lọt cửa DECODE** (marker lên 2 s / 30 s / 5 s sau khi mỗi lần chạy bắt đầu); pass b phán xét là attempt 4 chạy sạch sau GO 00:38:22Z. Lỗ hổng thiết kế (watcher chỉ ghi log, không kill run) VẪN TỒN TẠI từ F-245-P2-2. Quét DECODE của P4 (§14) độc lập xác nhận cả 3 file cross-check của P2 trong đúng 3 cửa S1/D1/S2 — corroboration độc lập cho tự báo của P2.
- **P3-246 §15 (P4 ghi nhận, không xác minh lại):** T7-246: CA #78 = run d93170b1 (CHƯA PHÁN); **OUTAGE MỚI #21** (gap max 10.647,766 s trong cửa sổ đợt 245 đầy đủ); tổng outage 20 → 21. T5-246: Replay #200/#201 = KHÔNG ĐỦ DỮ KIỆN (đề xuất); #202 = KHÔNG CHẠY (đề xuất); chuỗi FULL 2 → 0 nếu parent chấp nhận cả ba; pin #201/#202 = KHÔNG GHIM (đề xuất); E-247 VẪN MỞ. T56-246: POSTBOOT #203 = UNDETERMINED, #204 = FAIL, #205 = PASS (đề xuất); 1 cửa DECODE (P3 driver 23:55:36–00:38:18Z); 0 cửa W1.

## §14. Gate + DECODE/W1 — P4: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 14.1. Cửa marker DECODE của P3 (P4 dùng đúng biên của P3 §13.1)

| Cửa | Mở (Z) | Đóng (Z) | Pass |
|---|---|---|---|
| S1 (smoke lần 1) | 23:49:43 | 23:53:04 | smoke (#205, BOOT_NUM sai 204) |
| D1 (driver run 1) | 23:53:44 | 23:55:08 | long (kill, chưa JSON) |
| S2 (smoke lần 2) | 23:55:36 | 23:58:50 | smoke (#205, BOOT_NUM đúng) |
| D2 (driver run 2) | 23:59:21 | 00:38:18 | long+a+b+c+d (#205) |

### 14.2. Quét DECODE độc lập của P4 (find `-newermt` theo 4 cửa, biên tường minh; phạm vi: toàn bộ hidden_files + `repo-1/docs` + `repo-1/apps/web/src` + `repo-1/benchmarks` + `repo-1/apps/web/scripts` + `repo-1/apps/web/dist`; loại trừ `round246-p3/` — cùng phạm vi và biên với P3 §13.1)

- Cửa S1 23:49:43–23:53:04Z: **11 file ngoài round246-p3** — P2 1 (`round246-p2/pan246b-results-crosscheck.json` 23:50:42Z); T5 2 (`round246-t5/apt-history-205-live-2350Z.txt` + `dpkg-log-205-live-2350Z.txt` 23:50:29Z); T8 4 (`round246-t8/extract-246t8.py`, `test-o8gate-glob-246t8.sh`, `test-waiter-glob-246t8.sh`, `wait-gate-246t8.sh`); T9 4 (`round246-t9/autotrigger-nohup2.out`, `b2watch-nohup2.out`, `driver-nohup2.out`, `sampler-nohup2.out`).
- Cửa D1 23:53:44–23:55:08Z: **1 file** — P2 (`pan246b-results-crosscheck2.json` 23:54:07Z).
- Cửa S2 23:55:36–23:58:50Z: **3 file** — P2 1 (`pan246b-results-crosscheck3.json` 23:56:28Z); P1 2 (`repo-1/apps/web/src/lib/stabilizePreview.ts` 23:57:21Z + `stabilizePreview246P1.test.ts` 23:58:16Z).
- Cửa D2 23:59:21–00:38:18Z: **0 file.**
- Khe G1 23:53:04–23:53:44Z: 3 file (P2 `watch-pan-b.log`, T9 `driver.out` + `headroom-log.txt` — KHÔNG trong cửa). Khe G2 23:55:08–23:55:36Z: 1 file (P2 `watch-pan-b2.log` — KHÔNG trong cửa).
- **Tổng trong 4 cửa: 15 file ngoài round246-p3 — KHỚP TỪNG FILE với P3 §13.1** (S1 11 / D1 1 / S2 3 / D2 0; G1 3 / G2 1 ngoài cửa).
- P4 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent phán (tiền lệ 241/242/243/244/245). Riêng T5: 2 file snapshot #205 ghi 23:50:29Z trong cửa S1 — T5-246 §7 TỰ BÁO vi phạm (marker lên 23:49:43Z, lệnh kiểm thấy marker HIỆN nhưng `cp` vẫn chạy vô điều kiện). Chủ cửa S1 là smoke lần 1 của P3 (marker lên 23:49:43Z — P3 xác nhận tại §13.1). P2: 3 file cross-check pan-b trong S1/D1/S2 — P2-246 tự báo F-246-P2-1 (xem §13.5); quét của P4 corroboration độc lập.
- **Đồng hồ các luồng lệch ~±33 s** (ghi nhận như P3) — file sát biên cửa cần đọc kèm caveat này; không file nào trong quét của P4 nằm sát biên tới mức đổi kết luận (file gần biên nhất: G2 `watch-pan-b2.log` 23:55:31Z, trước marker S2 23:55:36Z đúng 5 s — P3 đã đính chính tại §13.1 sau khi kiểm mtime chính xác; P4 xác nhận file này KHÔNG trong S2).

### 14.3. Tự phán của P4: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

- **0 file của P4 có mtime trong bất kỳ cửa DECODE nào** (kiểm trực tiếp bằng find trên `round246-p4/` với cả 4 cửa — kết quả rỗng). Mọi lần ghi repo của P4 (4 script + LIMITS này) đều sau gate CLEAR và ngoài cửa DECODE. Mọi lần ghi hidden_files (analysis outputs, batch logs) đều sau GO 00:38:18Z hoặc gate CLEAR.
- Harness run3 attempt 1: log tạo 23:49:18Z (gate CLEAN, TRƯỚC marker); marker lên 23:49:43Z giữa chừng → gate-run abort đúng thiết kế (rc=4); không ghi scratch nào sau marker cho tới khi gate CLEAN lại (dòng ABORT append 00:39:54Z; mtime file hiện 00:40:10Z).
- Fail-stop test (23:54:13–23:54:16Z, trong cửa D1): chỉ ghi `/tmp` (ngoài cửa đo) + stdout; log scratch ghi lúc 00:40Z (gate CLEAN). Mock/A-B/kịch bản P3 (23:52–23:58Z): chỉ ghi `/tmp` + stdout; output lưu scratch lúc 00:40Z (gate CLEAN).
- **Cửa W1 trong đợt 246 (theo P4): KHÔNG CÓ cửa nào P4 gặp.** P4 kiểm gate trước mọi lần ghi; không W1 nào chặn pass. **T4-246 chưa nộp lúc P4 viết (~01:01Z) nên P4 không biết T4 có mở cửa W1 nào sau đó hay không — W1 toàn đợt CHỜ T4/T10.** T56-246 đã nộp: 0 cửa W1 quan sát được.
- Lưu ý nhỏ về biên cửa: P1-246 §6 ghi cửa 1 "~23:49:43–23:53:27Z" và cửa 3 "23:59:21Z → 00:38:23Z" — chênh với biên P3 (23:53:04Z / 00:38:18Z) 23 s / 5 s; P4 cho rằng đó là độ trễ quan sát qua poll của P1, không phải biên marker khác — dùng biên của chủ marker (P3) làm chuẩn.

## §15. F-numbers / nợ / 2 mâu thuẫn (n)(11)/(12) đợt 245 — ĐÃ GIẢI QUYẾT

### 15.1. (n)(11) holdMax P3 vs P4 đợt 245 — P4 ĐÚNG; P3-245 §10 SAI ở a/b (P3-246 §12.1 đồng thuận)

- Nguyên nhân (P4 xác định bằng đọc code + đếm lại trực tiếp trên JSON 245; P3-246 §12.1 xác nhận bằng đọc code + đếm lại độc lập): số "holdMaxSec cuối" trong `analyze245-out.txt` là snapshot của **record PH1 CUỐI CÙNG** (`analyze245.py` dòng 166: `c1 = last['c']` — chỉ tính trên record ph1), KHÔNG phải countersEnd (giá trị cuối lúc ghi JSON). Ở 245, hold vẫn tăng sau record ph1 cuối ở pass a (2,200 → 2,569) và b (2,348 → 2,778); ở c/d/long/smoke hai số trùng nhau (2,752 / 2,664 / 4,058 / 3,942).
- Kiểm chứng trực tiếp trên JSON 245 (P4): a ph1-max 2,200091 vs countersEnd 2,568707; b ph1-max 2,348118 vs countersEnd 2,777687; c/d/long/smoke giống hệt ở cả hai phạm vi (c 2,751565, d 2,664490, long 4,057687, smoke 3,941587).
- **Quy ước đứng từ đợt này: holdMax lấy từ countersEnd.** Kiểm đợt 246: analyze "cuối" = countersEnd mọi pass (long 3,733, a 3,039, b 3,320, c 2,514, d 2,615, smoke 2,871 — khớp từng số).
- **Đề xuất parent đính chính P3-245 §10: a 2,200 → 2,569; b 2,348 → 2,778** (c/d/long/smoke giữ nguyên) — không ảnh hưởng verdict (holdMax không phải tiêu chí pass/fail). P4-245 §14 từng claim analyze của nó khớp phase là SAI (analyze thực ra in 2,200/2,348, giống P3) — P4 ghi nhận lỗi này tại đây.

### 15.2. (n)(12) chênh lệch đếm DECODE 47 vs 48 file đợt 245 — P4 ĐÚNG; tổng = 48 (P3-246 §12.1 đồng thuận)

- **File chênh lệch (P4 xác định): `round245-p1/render-245.log`** (mtime 2026-12-06 18:07:53.346523596Z), **0,346 s quá biên kết thúc cửa C ngầm của P3 (18:07:53.000Z)** nhưng trong cửa C đầy đủ (18:04:41–18:55:45Z). Tổng cửa C thật = **47** (P1 45 = 43 trong `out/` + 2 top-level `render-245-run.out`/`render-245.log`; T56 2). Tổng ngoài round245-p3 = **48** (số của P4); P3 đếm 47 vì thiếu đúng file này.
- P3-246 §12.1 đếm lại độc lập: P1 45 file cửa C + T56 2 = 47 cửa C; + cửa A 1 (P2 `volkey245-preview-run3.json`) + cửa B 0 = **48** — đồng thuận tổng 48. P3 cũng tự nhận đếm "44 file trong out/" là thừa 1 (trên đĩa chỉ có 43: bal 10 + stab10 9 + stab20 10 + strong 10 + static-none 4) và prose của P3 đã liệt kê `render-245.log` như thể nó nằm trong 44 — hai giải thích bổ sung cho nhau, cùng kết luận tổng 48.
- **Đề xuất parent chốt tổng DECODE 245 = 48 file** (thay vì 47 của P3-245).

### 15.3. F-numbers đợt 246 (P4)

- **F-240-P4-1 fail-stop: VẪN GIỮ** (xem §3).
- **F-246-P2-1 (MỚI — P2 tự báo):** 3 lần chạy pan-b lọt cửa DECODE — parent/T10 phán (P4 corroboration độc lập qua quét §14.2).
- **F-246-T56-11 (theo P3 §15):** T01-246 câu "KHÔNG có reboot mới trong đợt 246" LỖI THỜI sau reboot 23:45:21Z (dữ kiện survey thu 23:40–23:44Z, TRƯỚC reboot; LIMITS viết 23:48:06Z, SAU reboot 2m45s).
- P3-246 §12.1 đề xuất đính chính P3-245 §10 (holdMax a/b) + chốt tổng DECODE 245 = 48 — parent quyết (xem §15.1/§15.2).
- P4 phát hiện thêm (không phải F-number — parent/T10 ghi nhận): P3 §10 dòng "cụm lớn nhất" sai 4/5 pass (§13.2); P2 đánh số boot lệch −1 (§13.3).

### 15.4. Nợ chuyển tiếp

- **N2a vẫn rớt (lần 48)** — GIỮ CHƯA per (k)-232; owner P4 từ đợt 205.
- **RMS=0 (A):** chuỗi 6-pass GIỮ 0 (đã đứt từ 245); chuỗi 5-pass-driver **3 → 0 (ĐỨT)**. Nợ (1)-224 vẫn mở (cần chuỗi sạch dài hơn).
- **Drift + flush xấu hơn 245** (cụm 117 → 129, over-bar 763 → 863, flush ph1 20/41 → 26/41). Nguyên nhân flush chính VẪN CHƯA XÁC ĐỊNH (P3 §6) — nợ đo sâu flush ở đợt sau.
- **Sampler v2 ON chuỗi 1 → 2.** P4 chưa xác minh độc lập tương quan flush~sampler (|r| < 0,25) của P3 §6 — nợ P4-247 hoặc T10/parent quyết.
- **PFR 0/249** (caveat smoke1 §11).
- **Oversize 6,4 MB** `benchmarks/results/webkit-blob-flaky-96x3.json` — số phận chưa quyết (nợ đứng).
- **DR vẫn OFF; sample 169.860 kB đợt 210** — chưa quyết ghi hay không (nợ đứng).
- **Chuẩn đo đồng hồ mới cần xem lại** (P2 §4.3: q2 yên thật load1 2,32 mà đồng hồ chỉ 0,44–0,48× — load1 ≤ 3,0 không dự báo được đồng hồ nhanh) — parent quyết.
- **W1 toàn đợt 246: CHỜ T4-246** (chưa nộp lúc P4 viết) — T10/parent phán.
- **(m) #202/#203 FINAL + #204/#205 thô → FINAL (T2-246); Replay #200/#201/#202 + pin #201/#202 (T5/T9-246); POSTBOOT #203/#204/#205 (T56-246); marker 134 → ? (T01-247); CA #78 (T7-246); OUTAGE #21 (T7-246)** — chờ parent quyết ở §14.2-246.

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round246-p4/` (copy từ round245-p4, sed 245→246; sửa sau sed: `n11b246-p4.py` baseline 245, `r2p246-p4.py` glob round245).
- Harness reports: `parity246-report-run1.json` (md5 `12f208023601d4736f162bea5826a687`), `-run2.json` (md5 `09e2afe79772cdd10cf858e87eecbf59`), `-run3.json` (md5 `466d3d0a75467ffc3b7115300b70b8d4`) + `-run1-attempt1.json`, `-run2-attempt1.json`, `-run3-attempt2.json`.
- `scratch/`: `analyze246-p4-out.txt` (197.718 B, md5 `a4a2ec9f77a4610604782b0e5afbfde9`), `phase246-p4-out.txt` (3.209 B), `n11b246-p4-out.txt` (4.179 B), `replay246-p4-out.txt` (732 B), `drift246-p4-out.txt` (353 B), `drift246-stats-out.txt`, `r2p246-p4-out.txt` (248.199 B, md5 `02b058c7a291f7420338ced395b76f62`), `early-rate246-p4-out.txt` (147 B), `longA246-normal-{long,a,b,c,d}-clusters.txt`, `parity246-run{1,2,3}-attempt{1,2}-stdout.log`, `failstop246-test.log` (1.734 B), `playfalse246-out.txt` (2.060 B), `playfalse-ab246-p4-out.txt` (2.032 B), `p3scenario246-out.txt` (868 B), `smoke246-analysis.txt` (1.045 B), `p3-{analyze,clamp-scan,drule,extract,final,flush-pool,jlive,pf,r2p}246-out.txt` (bản sao có kiểm gate từ output của P3), `tsc246-{fromroot,appsweb}.log` (+ `-attempt1.log`), `vite246.log`, `parity246-test.log`, `wide-rederive-246.log`, `batch246-progress.log`, plus script 246 (`analyze246-p4.py`, `phase246-p4.py`, `n11b246-p4.py`, `replay246-p4.py`, `drift246-p4.py`, `drift246-stats.py`, `r2p246-p4.py`, `early-rate246.py`, `check-gate246.sh`, `gate-run246.sh`, `run-parity246.sh`, `wait-batch246.sh`, `wide-rederive-246.mjs`, `playfalse-ab246-p4.ts`, `playfalse-ab246-run.mjs`, `longA246-dive-p4.mjs`).
- `/tmp/failstop246-test/` (marker GIẢ + 3 script + stdout.log 38 B) — kit test, ngoài cửa đo.
- **Giao phẩm (6 entry — xem paths file):** `scripts/parity246-run.mjs` + `scripts/parity246-run-test.mjs` + `scripts/playfalse246-run.mjs` + `scripts/playfalse-trigger246.test.ts` + `docs/PHASE9_ROUND246_P4_LIMITS.md` + `.done` (0 byte).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt khác. KHÔNG release/tag.**

## §17. Phụ lục reboot (P4 xác minh trực tiếp)

- Boot lúc mở: #204, btime 1796599715 = 23:28:35Z, boot_id `a7d0401f-4110-4479-873b-b7f0dada0c61`.
- Reboot #204→#205: 23:45:21Z, btime mới 1796600721, boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292`, lần thứ 24 liên tiếp; #204 sống 1.006 s.
- Boot lúc P4 viết LIMITS (~01:01Z): #205, btime 1796600721 — chưa có reboot mới.
- T01-247 xác nhận số boot.
