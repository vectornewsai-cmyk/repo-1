# PHASE9_ROUND274_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / DECODE. Đợt 274.**
Đợt mở 05:35:51Z = 12:35:51 +07 11/12/2026; hạn cứng 08:35:51Z (15:35:51 +07 11/12); FREEZE ~07:35:51Z.
Boot **#260** (btime 1796965661 = 05:07:41Z, boot_id `f4abdf9b-baed-40e1-aa40-66cfa48b0f25`, reboot #79). /tmp WIPE #26 (1 item lúc mở đợt: `rr273-count-draft.py`, leftover đợt 273).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round274-p3/`.
Neo: aggregate đợt 273 `docs/PHASE9_ROUND273_LIMITS.md` (91.204 B, md5 `2785ec8d`, §14.2 parent, ĐỢT SẠCH #51; (q) parent-273 = 79) — đã đọc trực tiếp trên đĩa.
Tất cả giờ trong file này là UTC, trừ khi ghi rõ +07. Số đo thật, có nguồn; F tự báo dạng `F-274-P3-n`.

## §0. Nền

- **Kit:** copy `round273-p3` → `round274-p3`, xóa dữ liệu 273, đổi tên + sed nội dung 273→274. Đối chiếu diff với kit 273: mọi hunk chỉ là 273→274, trừ 3 sửa bẫy đã biết: `flush-pool274.py` tuple thêm lại `273` (sed làm rớt — cùng bẫy đợt 271/272/273), `r2p274.py` thêm lại dòng glob `round273-p3`, `final274.py` cập nhật base N11b n=93 qua đợt 273 (median 2,395 / mean 2,984 / ĐẠT 84/93 — kiểm bằng python: n=93, median 2,395, mean 2,984 khớp §10.3-273). Hằng domain còn nguyên: `271 ms` (×3) + ruler `271` trong `analyze274.py`, ghi chú `SUA DOT 271` trong `clamp-scan274.py`, `FIX 271` trong audio-probe/test. `drule274.py` + `final274.py` vẫn suy `ROUND` động từ tên file. **Pool pre-check trước khi có dữ liệu mới: 305 file / 1.865 rebuild (+305 first-decode = 2.170 seq) — khớp đúng pool cuối 273.**
- **Repo file tạo trước S1** (gate CLEAR mỗi lần): `benchmarks/reverse274/audio-probe-274.mjs` (chỉ đổi ref đợt; giữ poll 270 ms, cửa [270,300], ruler slopes; giữ ghi chú lịch sử `FIX 271`) và `apps/web/src/lib/reverseAudio274P3.test.ts` (chỉ đổi ref đợt; giữ hằng domain 270.5333/270.6/270.5/270.8333; giữ 2 ghi chú lịch sử `FIX 271`). `node --check` OK cả hai. `ab-nofix274.ts` cập nhật test/wiring 274, giữ 270.6/270.5333.
- **Build:** `npm run build` exit=0, vite 37,09 s (tổng 2m52s gồm tsc); bundle **KHÔNG ĐỔI `index-DA3R7cKv.js`**, md5 `2ae285d9c9916a07b478cbd5914fb3ab`, 1.861.794 B (cùng bundle object-fit-fix của 272/273; arm mới của P1 chưa đổi bundle lúc P3 build 05:47Z). **Quan sát (không phải F):** thư mục gốc `repo-1/dist/` không tồn tại lúc kiểm 05:51Z — lane khác rebuild root hoặc chưa build root; probe serve từ `apps/web/dist` (còn nguyên `DA3R7cKv.js`) nên không ảnh hưởng số đo.
- **Suite:** **148/148 PASS, 0 bad** (18 file; `reverseAudio274P3` 9/9). **AB-NOFIX: PASS** — wiring pre-fix tái hiện đúng signature hit-241 (outsideBy=67; lần lặp 1: pf+1, hbr+1, po+1, pc+1, hlr+0).
- **Smoke att1 exit=0 trên #260 (không reboot, không att2):** marker 05:52:42Z, JSON done 05:54:47Z, script exit 05:55:46Z. JSON smoke: 2.203 record (recCount 2.203, len=recCount — KHÁC 273: len=recCount+1; xem §12), first decode 3.040 ms (flush 2.527, demux 394, assemble 108), loadPreClick 5,26/8,57/5,77.
  **S1 = [05:52:42Z, 05:54:47Z] = [1796968362, 1796968487] — THEO MARKER (quyết parent (n)-273).**
- **Driver (D1a):** chạy 05:56:13Z, GO 06:27:08Z, **5/5 OK att1**, single driver, **KHÔNG reboot trong D1a**. long OK 06:01:16, a OK 06:10:52, b OK 06:15:42, c OK 06:21:18, d OK 06:27:08. Marker xóa (cả hai dòng GO cùng giây, như 270/271/272/273).
  **G1 = [05:54:47Z, 05:56:13Z] = [1796968487, 1796968573] (86 s).**
  **D1a = [05:56:13Z, 06:27:08Z] = [1796968573, 1796969228] (30m55s).**
- **Phân tích:** `run-analysis274.sh` rc=0, 06:31:38–06:42:47Z, mọi bước exit=0 (jlive, pf, extract, analyze, drule, r2p, final, clamp-scan, flush-pool, dive ×5). W1 mở GIỮA phân tích (xem §14, F-274-P3-1): drule chạy lại sau W1 (06:37:53), r2p BỊ BỎ (gate đỏ sau 120 s, 06:39:54) rồi chạy lại tay 06:44:25 sau khi gate CLEAR (rc=0). Không có W1 interruption nào khác được log (phân tích chạy sau khi poller T4 thoát; gate CLEAR lúc khởi động lại r2p).
- **Watcher:** bắt "normal-a OK" 06:10:59, early-rate long 9/12 + a 1/7 = **10/19 = 52,6% → sampler ON 06:10:59 — sampler BAO CẢ pass b/c/d** (như 272/273).
- **DECODE scan:** chạy 06:49:06–06:51:05Z (~22m sau GO), 271.546 file, stderr có 1 lỗi `stat` (vite.l10.config.mjs bị xóa giữa scan — file đã mất, không đếm được).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 273 | Đợt 274 | Chuỗi |
|---|---|---|---|
| (A) | ĐẠT — 0 RMS=0 sau tiếng đầu ở cả 6 pass | **ĐẠT — 0 RMS=0 sau tiếng đầu ở cả 6 pass** | 1 → **2** |
| Sampler v2 | CHẠY (ON 6→7; early-rate 22,2%) | **CHẠY** (early-rate 10/19 = 52,6%; bao cả b/c/d) | ON 7 → **8** |
| Drift S2 (clusters/raw/kept) | 57/548/492 | 52/508/361 — **CẢI THIỆN TOÀN DIỆN lần 3 liên tiếp** | cải thiện 2 → **3** |
| N11b | n 93 (median 2,395, mean 2,984, ĐẠT 84/93) | **n 96** (+3: a 2,727, c 2,102, d 1,983; median 2,388, mean 2,962, ĐẠT 87/96) | — |
| J live ph1 | 34/34 (0 trượt) | **34/34, 0 trượt** (long có 11 rebuild ph1) | — |
| J15 | 1/1.865 (trượt 270-long #9, biên 0,318 s, lần thứ 37) | **1/1.899** — cùng 1 trượt, biên 0,318 s KHÔNG ĐỔI lần thứ 38 | — |
| Clamp (i) | 0, chuỗi 0-(i) 6→7 | **0** | 0-(i) 7 → **8** |
| Re-decode [270,300] | 204/270 | **206/275** (2/5 nhanh hơn) | — |
| PFR | 0 rec có pfr | **0 rec có pfr** (6/6 file; tổng records 22.558) | — |
| Demux >900 ms (pool) | 89 | **89** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 14/39 / 24/57 | **18/39 / 24/58** | — |
| DECODE | 294 (2 F) | **299 (5 F)** = S1 2 + G1 0 + D1a 3 — ĐỀ XUẤT (xem §13; parent quyết FINAL) | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **2 file** (T5 LIMITS + .done) | — |
| Yên #138 (góc P3) | #137 0 lượt hợp lệ | poller T4 thoát sau 3 attempt đều KHÔNG hợp lệ (attempt1 LOP B VI PHẠM; attempt2 tickCost 71,0; attempt3 tickCost 73,0 ms > 60); POSTBOOT #259 PASS+FINAL, #260 PASS (FINAL chưa có); FINAL do T4/T5 phán | 0-lượt-hợp-lệ 7 → 8 nếu T4 xác nhận (theo cách đếm theo đợt của parent) |

## §2. Yên #138 (góc P3, tới lúc đóng ~07:0xZ — T4 phán FINAL)

- **T4 poller đã thoát:** run-attempt attempt3 xong 06:41:38Z (`da-dung-ngan-sach=3/3`); verdict attempt3 + "DA HET 3 ATTEMPT/DT, khong co luot hop le - thoat poller" trong `poll-t4.log`. Poll #57 lúc 06:28:39Z (`CUA YEN MO ... CHAY attempt1 NGAY`).
- **Cả 3 attempt đều KHÔNG hợp lệ:** attempt1 20/20 NHƯNG LOP B VI PHẠM (lượt nhiễm tải, không dùng verdict); attempt2 20/20 + LOP B ĐẠT 5/5 NHƯNG tickCost median 71,0 ms > 60; attempt3 20/20 + LOP B ĐẠT 5/5 NHƯNG tickCost median 73,0 ms > 60 (cùng F-146-T4-1). **0 lượt hợp lệ.**
- **Checkpoint** `~/.cache/vcut-t4-checkpoints/round274-t4-log-checkpoint.log` 203.703 B, md5 `805ea2e52f7b64496468950d368875a7`, 1.793 dòng, 3 dòng `CUA YEN MO` — khớp `poll-t4.log` (poll #57/#58/#59: 06:28:39Z / 06:32:57Z / 06:37:13Z).
- **POSTBOOT #259 (`efb47299`) = PASS + FINAL đã có** (`POSTBOOT_PASS-efb47299` + `POSTBOOT_FINAL-efb47299-T56-274.txt`, birth 06:43:34Z, sau GO). **#260 (`f4abdf9b`) = PASS đã có** (`POSTBOOT_PASS-f4abdf9b`, birth 06:42:30Z, sau GO), **FINAL CHƯA CÓ** lúc P3 đóng — T56 phán (boot còn sống). `t5-postboot-poll0-f4abdf9b.log` birth 05:52:31Z — 11 s TRƯỚC khi marker lên, ngoài mọi cửa DECODE (xem §13).
- **W1:** không có `W1-ACTIVE` ở bất kỳ vị trí nào (repo-1, hidden_files, round274-t4) lúc đóng — poller đã thoát.
- **Đề xuất P3:** P3' GIỮ 82; chuỗi 0-lượt-hợp-lệ 7 → 8 nếu T4 xác nhận (cách đếm theo đợt của parent — (p)(7)-273: số T4 chi phối; đây là đợt 0-valid thứ 6 liên tiếp sau #133/#134/#135/#136/#137).

## §10.1 (A) — ĐẠT, chuỗi 1 → 2

- **0 mẫu RMS=0 sau tiếng đầu ở cả 6 pass** (long/a/b/c/d/smoke). Kiểm độc lập bằng Python heredoc đọc trực tiếp JSON (không qua `analyze274.py`) + `extract274-out.txt` khớp đúng từng idx. Ngưỡng tiếng đầu rms>0,1 — cùng phương pháp heredoc đợt 273 (tái hiện đúng 112/148/163/165/178/133 của 273).
- First-sound idx ph1: long 195, a 168, b 153, c 158, d 113, smoke 194. **Chuỗi (A) giữ ĐẠT đợt thứ 2 liên tiếp: 1 → 2** — phục hồi ở 273, giữ ở 274.
- **Vùng ph 290–291 (ph1):** driver 792 mẫu (long 167, a 158, b 155, c 153, d 159); RMS=0: **0** (273: 809 mẫu, 0). Smoke 200 mẫu, 0 RMS=0.
- `playFalse` Δ=0 và `holdBranchRestart` Δ=0 mọi pass (`pf274-out.txt`); `partialFail`=0. (B) chuỗi ≥3: 0 mọi pass.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 7 → 8

- Early-rate 10/19 = 52,6% (long 9/12, a 1/7); `SAMPLER274-ON` tạo 06:10:59Z (watcher bắt "normal-a OK" 06:10:59 sau khi pass a OK 06:10:52 — poll 15 s).
- **Sampler BAO CẢ b/c/d (như 272/273):** conc: long n=0, a n=0, b n=46, c n=46, d n=46; decode 274 có sampler n=58.
- Tương quan flush~chromeCpu: **r=+0,500 (n=32)** — dương lần thứ 5 liên tiếp (270: +0,263, n=34; 271: +0,298, n=22; 272: +0,403, n=32; 273: +0,463, n=32; 274: +0,500, n=32). flush~nodeCpu r=−0,263, flush~busy r=−0,020 (n=32) — busy đảo dấu so với 273 (+0,095), nodeCpu giữ dấu âm như 273 (−0,281→−0,263).

## §10.3 N11b — n 93 → 96 (+3 điểm mới)

- a TINH (loadPreClick 0,42; first decode 2,727 ms), c TINH (0,43; 2,102 ms), d TINH (0,64; 1,983 ms). b KHÔNG (1,84; 1,938 ms). Long KHÔNG eligible (4,97; 3,076 ms).
- **n=96, median 2,388 (từ 2,395), mean 2,962 (từ 2,984), ĐẠT 87/96** (từ 84/93). `final274.py` base list n=93 khớp `final273-out.txt` — kiểm bằng chính script cuối, không chép tay.
- First decode so với 273: a 2,727 vs 2,199 (chậm hơn); b 1,938 vs 2,143 (nhanh hơn); c 2,102 vs 2,529 (nhanh hơn); d 1,983 vs 2,520 (nhanh hơn); long 3,076 vs 1,904 (chậm hơn — load1 lúc click long 4,97, máy tải nặng lúc long chạy).

## §10.4 J live / J15

- **J live ph1: 34/34, 0 trượt** (273: 34/34 — long có 11 rebuild ph1 thay vì 10). Biên hẹp nhất: long 7,163 s (rebuild #5 decode 7,837 vs preload 15), a 6,115 s (#5 8,885 vs 15), b 5,682 s (#5 9,318 vs 15), c 8,485 s (#1 6,515 vs 15), d 5,176 s (#3 9,824 vs 15). Max decode ph1: long 12,029, a 8,885, b 9,318, c 9,894, d 10,507 (ms). Smoke ph1 n=2 (max 11,110 ms — không tính vào 34).
- **J15: 1/1.899 — cùng 1 trượt duy nhất (270-long #9, 24,561 s), KHÔNG có trượt mới trong 274. Biên 0,318 s KHÔNG ĐỔI lần thứ 38.** Pool 310 file / 1.899 rebuild (+5/+34 so với 273).
- D12 5/1.899 GIỮ, D15 3/1.899 GIỮ, D18 1/1.899 GIỮ (tất cả 270-long #9). K8 35/1.899 (từ 31; +4 mới: 274-b #1 6,307, 274-c #1 6,515, 274-d #1 5,792, 274-d #3 9,824 — toàn rebuild #1/#3 của 274, điểm yếu đã biết của K8 với hist 1 mẫu). H2 982/1.899 (51,7%), H3 524/1.899 (27,6%). Cả 34 rebuild mới "đủ cả 3" D12/H3/H2.
- J15>15 s: 862 (từ 839, +23), true-distinct 13 GIỮ (0 mới). J12>12 s: 1034 (từ 1008, +26), true-distinct 88 → 89 (+1 mới: 274-long #3, 12,029 s).
- **Vọt >2×: 151 cặp** (từ 140); 11 mới trong 274: a #1 2,33× (2,727→6,345), a #5 2,02× (4,400→8,885), b #1 3,25× (1,938→6,307), b #5 2,22× (4,188→9,318), c #1 3,10× (2,102→6,515), c #6 2,39× (2,601→6,207), d #1 2,92× (1,983→5,792), d #3 2,35× (4,182→9,824), long #1 2,27× (3,076→6,977), long #5 4,52× (1,735→7,837), long #9 3,78× (1,810→6,838). **>3×: 28 (từ 24), >4×: 6 (từ 5), >7,5×: 1 GIỮ (270-long #9, 8,43× — max pool không đổi).**
- **Kiểm lại neo (p)(7)-273 bằng đúng phương pháp records của `final273.py`/`final274.py` (`seq_of` trên `records`):** qua 272 >3×=18, >4×=5, J12-true=88; qua 273 >3×=24, >4×=5, J12-true=88 — KHỚP neo; qua 274 >3×=28, >4×=6, J12-true=89.

## §10.5 Drift S2 — CẢI THIỆN TOÀN DIỆN lần 3 liên tiếp: clusters/raw/kept = 52/508/361 (273: 57/548/492)

- Cả ba chỉ số đều tốt hơn. **Chuỗi cải thiện 2 → 3** (lần đầu có 3 đợt cải thiện toàn diện liên tiếp).
- Raw ph1-only (FROZEN+MOVING, từ `analyze274-out.txt`): long 150 (143+7), a 131 (124+7), b 44 (44+0), c 62 (59+3), d 121 (117+4); smoke 38 (36+2).
- Kept (overBar S2 / clusters JSON `nOverBar`): long 34, a 120, b 42, c 55, d 110. Clusters: long 10, a 18, b 7, c 8, d 9.
- So với 273 theo pass — long lẫn (raw 129→150 tệ hơn, kept 127→34 tốt hơn, clusters 16→10 tốt hơn); a tệ hơn toàn diện (raw 78→131, kept 77→120, clusters 10→18); b tốt hơn toàn diện (raw 123→44, kept 121→42, clusters 13→7); c tốt hơn (raw 116→62, kept 73→55, clusters 8→8 giữ); d lẫn (raw 102→121 tệ hơn, kept 94→110 tệ hơn, clusters 10→9 tốt hơn).
- **Lag filter loại 147 mẫu over-bar** (long 116, a 11, b 2, c 7, d 11) — 273 loại 56. Dive S2 kept/stale/lag: long 3459/53/86, a 2351/12/24, b 2305/13/17, c 2316/15/20, d 2372/10/19; tổng mẫu lag 166 (273: 116).
- Drift med/p90/max (analyze, ph1): long FROZEN n=2121 0,201/0,439/0,742, MOVING n=1424 0,076/0,171/0,704; a FROZEN n=1364 0,267/0,496/0,766, MOVING n=1011 0,098/0,191/0,813; b FROZEN n=1310 0,209/0,450/0,640, MOVING n=1012 0,095/0,172/0,487; c FROZEN n=1301 0,263/0,463/0,607, MOVING n=1035 0,096/0,188/0,553; d FROZEN n=1352 0,223/0,482/0,928, MOVING n=1039 0,095/0,180/0,747; smoke FROZEN n=543 0,290/0,496/0,640, MOVING n=307 0,090/0,178/0,677.

## §10.6 Flush

- **Flush ≥6 s: ph1 18/39 (273: 14/39), mọi pha 24/58** (273: 24/57).
- Flush-pool: 305 file (+5); cold n=287 med 2.296 mean 3.103 max 19.538; rebuild n=1.815 med 3.730 mean 4.710 max 23.697; re-decode n=282 med 1.912 mean 2.424 max 11.486; mọi ph1 n=2.102 med 3.411 mean 4.491 max 23.697.
- Pearson flush~load1mean +0,222, flush~cpumean +0,305 (n=3.070). flush/decode med 0,86 mean 0,85 (n=3.070).
- **Demux >900 ms: 0 sự kiện mới → pool GIỮ 89.**

## §10.7 Clamp

- **(i)=0, chuỗi 0-(i) 7 → 8.** Tổng 33 bước (events) (a 6, b 4, c 7, d 7, long 4, smoke 5). ph1 events: a 5, b 2, c 4, d 4, long 2 = 17 bước, tất cả MEP-TREN-300.x(iii). 0 sự kiện KHAC. Replay ph≤270,6 = 0 mọi nơi. CountersEnd playClamped: long 6, a 7, b 7, c 10, d 7, smoke 7 (toàn file; Δ lớn hơn số events vì có bước dpc=+2 — vd a ph1 idx 194 dpc=+2, b ph1 idx 153 dpc=+2).

## §10.8 Re-decode / PFR / Demux

- **Re-decode [270,300]: 2/5 nhanh hơn → tích lũy 204/270 → 206/275.** long −479 ms (3,076→2,597), a −809 ms (2,727→1,918), b +161 ms (1,938→2,099), c +76 ms (2,102→2,178), d +522 ms (1,983→2,505). Smoke: lan 2 nhanh hơn 140 ms (3,040→2,900).
- **PFR: 0 rec có pfr ở cả 6 file** (`pfr=null` xuyên suốt — 6/6 dòng `PFR: 0 rec` trong `analyze274-out.txt`); tổng records kiểm tra 22.558.
- Demux: xem §10.6 — pool GIỮ 89.

## §10.9 Records / playOk / schedule-ahead / THO

- **Records:** driver long 4.926 (recCount 4.925, len=recCount+1), a 3.897/3.896 (+1), b 3.843/3.842 (+1), c 3.852/3.851 (+1), d 3.837/3.836 (+1); smoke 2.203/2.203 (len=recCount — KHÁC 5 JSON driver; xem §12). Tổng driver 20.355 + smoke 2.203 = **22.558** (273: 23.118). ph1: long 3.740, a 2.542, b 2.475, c 2.494, d 2.504, smoke 1.044.
- **playOk:** ph1 Δ driver 1.056 (long 340, a 184, b 175, c 173, d 184), smoke 88; ph2 Δ driver 451 (long 101, a 84, b 89, c 90, d 87), smoke 102. Whole-file countersEnd: long 442, a 268, b 264, c 263, d 271, smoke 190.
- **Schedule-ahead countersEnd:** loopAheadScheduled long 519/a 330/b 330/c 332/d 339 (driver 1.850), smoke 224; loopAheadAdopted long 78/a 62/b 66/c 69/d 68 (driver 343), smoke 34. (273: driver 1.827/342, smoke 213/40.)
- **Sample intervals ph1 (t, ms):** long med 24,5 max 749,6 n>100ms 469; a 22,0/603,4/170; b 23,7/507,9/147; c 24,0/601,7/147; d 25,4/658,6/143; smoke 19,1/662,4/134.
- **Tick drought:** 0 khoang ctxT ≥300 ms và 0 ≥100 ms ở mọi pass (phương pháp frozen-ctxT-run). Số khoang tick=0 (analyze): long 803, a 597, b 579, c 550, d 616, smoke 236; top wall 57–89 ms.
- **THO (analyze, ph1 — drift med/p90/max, số over-bar):** long FROZEN 0,201/0,439/0,742 (143), MOVING 0,076/0,171/0,704 (7); a FROZEN 0,267/0,496/0,766 (124), MOVING 0,098/0,191/0,813 (7); b FROZEN 0,209/0,450/0,640 (44), MOVING 0,095/0,172/0,487 (0); c FROZEN 0,263/0,463/0,607 (59), MOVING 0,096/0,188/0,553 (3); d FROZEN 0,223/0,482/0,928 (117), MOVING 0,095/0,180/0,747 (4); smoke FROZEN 0,290/0,496/0,640 (36), MOVING 0,090/0,178/0,677 (2).
- **Median RMS sounding ~0,316 mọi pass:** long 0,3161, a 0,3163, b 0,3163, c 0,3164, d 0,3164, smoke 0,3164.
- **Mute records/events (p_zcr>0,05):** long 1.001/99, a 871/62, b 712/58, c 908/63, d 838/55, smoke 401/27.

## §11. Đối chiếu / nợ cũ

- **(q)-273 giao "S1 theo MARKER": ĐÃ DÙNG.** S1 = [05:52:42Z, 05:54:47Z] từ lúc marker lên (quyết parent (n)-273) — không dùng S1 hẹp.
- **(q)-273 giao "(A) đã phục hồi 0→1 — theo dõi": (A) ĐẠT đợt thứ 2 liên tiếp, chuỗi 1 → 2.**
- **(p)(7)-273 (neo >3×/>4×): ĐÃ KIỂM LẠI** bằng đúng phương pháp records — qua 272 >3×=18, >4×=5, J12-true=88; qua 273 >3×=24, >4×=5, J12-true=88 — KHỚP neo; qua 274 >3×=28, >4×=6, J12-true=89.
- **F-273-P3-1 (reboot #78 giữa smoke att1): KHÔNG lặp lại.** Không reboot trong đợt 274; boot #260 sống suốt từ 05:07:41Z.
- **F-273-P3-2 (nhãn `boot.num` sai trong JSON smoke): KHÔNG lặp lại.** Smoke + 5 JSON driver đều ghi `boot.num=260` đúng (BOOT_NUM=260 export trước smoke/driver; boot_id/btime kiểm live trước smoke).
- **(q)-273 giao "GO cần log P3 + vắng liên tục":** driver log + marker lines cùng giây 06:27:08 (cả hai dòng GO), 5/5 OK att1, không reboot trong D1a; không có lần kiểm vắng đơn lẻ nào thay cho log.
- **Các lane đã nộp lúc P3 đóng (~07:04Z):** T01, T1, T2, T5, T7, T9 đã có LIMITS + `.done`; P1, P2, P4, T4, T56, T8, T10 chưa nộp. P4 đã quét DECODE đối chiếu (output 06:43Z, xem §13) nhưng chưa nộp LIMITS; T4 đã có LIMITS-DRAFT-274.md nhưng chưa nộp. P3 không phán thay các lane khác.
- **Repo-1:** 2 file đổi trong cửa DECODE (T5 LIMITS + .done — xem §13) — khác 273 (0 file).

## §12. Smoke (S1, att1)

- S1 att1 exit=0 trên #260; marker 05:52:42Z, JSON done 05:54:47Z, exit 05:55:46Z. Không có att2 (không reboot, không lỗi).
- First decode 3.040 ms (flush 2.527, demux 394, assemble 108), loadPreClick 5,26/8,57/5,77 — chậm hơn 272 (1,857 ms) nhưng nhanh hơn 273 (3,896 ms); máy tải nặng lúc smoke (load1 5,26 lúc click; các lane khác đang khởi động). Rebuild ph1 n=2 max 11.110 ms; ph2 rebuild n=3 max 11.994 ms. Re-decode lan 2 2.900 ms (nhanh hơn 140 ms).
- (A) smoke: first-sound idx 194, 0 RMS=0 sau tiếng đầu; ph 290–291: 200 mẫu, 0 RMS=0.
- Records 2.203 (recCount 2.203, len=recCount); ph1 1.044. playOk ph1 Δ 88, ph2 Δ 102; countersEnd playOk 190, playClamped 7, loopAheadScheduled 224, loopAheadAdopted 34.
- Sample intervals ph1: med 19,1 ms, max 662,4 ms, n>100ms 134.
- **Quan sát (không phải F): smoke len == recCount (2.203 == 2.203), khác 5 JSON driver (len=recCount+1) và khác smoke 273 (2.119/2.118).** Có thể record cuối được append đúng lúc dừng (recCount chụp sau khi append) — không ảnh hưởng số đo (mọi script đọc len(records), không dùng recCount để đếm). `boot.num`=260 đúng; `bootId`/`btime` đúng.

## §13. (A) mechanism + DECODE

### (A) mechanism

(A) ĐẠT vì 0 mẫu RMS=0 sau tiếng đầu ở cả 6 pass — xem §10.1 (kiểm độc lập bằng Python heredoc đọc trực tiếp JSON, không qua analyze; `extract274-out.txt` khớp). Chuỗi 1 → 2. Không có cơ chế mới nào được chứng minh hay bác bỏ thêm trong đợt này.

### DECODE — đề xuất: 294 → 299 (5 F)

- **Cửa:** S1 [05:52:42Z, 05:54:47Z] = [1796968362, 1796968487] (THEO MARKER — quyết parent (n)-273); G1 [05:54:47Z, 05:56:13Z] = [1796968487, 1796968573] (86 s); D1a [05:56:13Z, 06:27:08Z] = [1796968573, 1796969228] (30m55s). Scan chạy 06:49:06–06:51:05Z (~22m sau GO), 271.546 file, stderr có 1 lỗi `stat` (vite.l10.config.mjs bị xóa giữa scan — file đã mất, không đếm được).
- **Tổng: 46 dòng / 40 unique = 11 P3 (0 F) + 29 lane khác; 1 caveat trong cửa (T7 waiter) → 5 F theo nguyên nhân.**
- **Kiểm độc lập (Python heredoc đọc lại `decode-scan274-out.txt`):** S1 6 dòng/6 unique, G1 7/7, D1a 33/33; tổng unique 40; P3 11; lane khác 29. Khớp hoàn toàn với đếm của `decode-scan274.py`.
- **Đối chiếu P4 (quét độc lập, output 06:43Z, chưa nộp LIMITS):** S1 mtime 1 file (T9 .out) / birth 2 file (T9 .out + T7 waiter); G1 0; D1 mtime 23 file P1 + 2 file T5 (repo-1); D1 birth 23 file P1 + 2 file T5; dist/ 0. P4 quét 294.182 file (gồm node_modules — khác phạm vi P3). Tập file KHỚP với P3 (trừ file P3/P4 tự loại và file `means-274-p4.py` của P4 — P4 loại file mình, P3 đếm nó). P4 chưa phán số F (chưa nộp LIMITS) — P3 đề xuất theo phân loại dưới, parent quyết FINAL.
- **Đối chiếu T4:** T4 chưa nộp LIMITS lúc P3 đóng (poller thoát 06:41:38Z; LIMITS-DRAFT-274.md đã có trong round274-t4/). T4 chưa quét DECODE độc lập theo cửa P3 (theo 273, T4 quét sau khi P3 công bố cửa). Chờ T4 đối chiếu sau.

#### S1 — 2 F

| # | File | Owner | Thời gian (UTC) |
|---|---|---|---|
| 1 | `hidden_files/round274-t9/t9-274-full273.out` | T9 | birth 05:52:45, mtime 05:52:46, 2.927 B |
| 2 | `hidden_files/round274-p4/scratch/means-274-p4.py` | P4 | birth+mtime 05:54:03, 19.913 B |

Ghi chú T9: output của script đếm FULL 273; script bắt đầu SAU khi marker đã lên — gate-check trong cùng lệnh đã in "GATE BLOCKED" nhưng không chặn lệnh ghi (lỗi cấu trúc lệnh của T9); T9 tự báo (F-274-T9-1 candidate), phán KHÔNG tính là F, parent/T10 xét. P3 đề xuất TÍNH 1 F: lệnh ghi chạy sau khi đã biết gate đỏ — khác mẫu đính chính thủ tục T2-273 (ghi đang bay lúc marker lên, gate CLEAR lúc bắt đầu). Nội dung là phân tích chỉ-đọc trên log 273 (không chạm dữ kiện DECODE-274) — tình tiết giảm nhẹ, không xóa F.
Ghi chú P4: script phân tích P4 viết tay trong S1 (tính lại mean MAE/FPS của P1-274); P4 chưa tự báo lúc P3 đóng (chưa nộp LIMITS). P3 đề xuất TÍNH 1 F (ghi tay của lane trong cửa).
Caveat S1: T7 `waiter274.log` (birth 05:52:55, mtime 06:40:57, 30.323 B) = caveat 0 F theo tiền lệ parent (n)-273 (waiter script chạy từ ~05:43Z trước cửa, log poll marker — daemon, không ghi tay nội dung đo; T7 LIMITS ghi log chưa tồn tại lúc nộp ~05:50Z).

#### G1 — 0 F

7 file, toàn P3 (smoke JSON ở biên, probe-274-longA-normal-long.log, early-rate274.log, driver-274.log, 2 nohup.out, smoke log MTIME ở biên).

#### D1a — 3 F

| # | Nhóm file | Owner | Thời gian (UTC) |
|---|---|---|---|
| 1 | Kit P1 (21 file: compare/seek/tone/run/gate/exp-traj/merge/probe/apply-patch...) | P1 | birth 05:56:50 (16 file), 05:59:02 (3 file), 05:59:55 (1 file) + mtime 05:59:02 (2 file) |
| 2 | `hidden_files/round274-p1/wait-decode274b.log` + `wait-decode274b-stdout.log` | P1 | birth 05:59:55, mtime 06:27:56 |
| 3 | `docs/PHASE9_ROUND274_T5_LIMITS.md` + `.done` | T5 | LIMITS birth 05:58:02, mtime 06:06:12; .done birth+mtime 06:06:32 |

Ghi chú P1-kit: 1 F theo nguyên nhân (một đợt setup/copy kit của P1 trong D1a — cùng mẫu F1-273: P1 build/test 672 file trong S1a đếm 1 F). P1 chưa tự báo lúc P3 đóng (chưa nộp LIMITS).
Ghi chú P1-waiter: 1 F theo nguyên nhân (log của script chờ gate P1, viết trong D1a — tách riêng khỏi F setup theo tiền lệ parent (n)-273 tách log waiter khỏi F build/test: F2-273 = wait-decode273b.log).
Ghi chú T5: 1 F theo nguyên nhân (nộp LIMITS + .done trong D1a). T5 gate-check lần cuối 05:51:33Z (CLEAR, trước khi DECODE mở 05:52:42Z) nhưng file tạo 05:58:02Z — 6,5 phút sau lần kiểm, 1m49s sau khi D1a mở — KHÔNG kiểm lại gate trước khi ghi; khác mẫu T2-273 (lệnh ghi đang bay lúc marker lên). LIMITS T5 ghi "DECODE-274 chưa mở lúc nộp" — SAI theo timestamp birth/mtime trên đĩa (file tạo trong D1a); P3 ghi nhận mâu thuẫn để parent/T10 xét.
Ghi chú PREREG: P1 `PREREG-274.md` (birth 05:49:13, mtime 05:56:15 — 2 s sau khi D1a mở) = CẦN P1 GIẢI TRÌNH: nếu ghi đang bay lúc D1a mở → đính chính thủ tục 0 F (mẫu T2-273); nếu bắt đầu sau khi D1a mở → gộp vào F setup P1 (không thêm F). P3 không tự quyết.

#### Caveat daemon — 0 F

| File | Lý do |
|---|---|
| `hidden_files/round274-t56/t5-postboot-poll0-f4abdf9b.log` | Birth+mtime 05:52:31 — 11 s TRƯỚC khi marker lên, ngoài mọi cửa nên scan không liệt kê; khác 273 (log T56 sinh TRONG G1, parent xếp caveat daemon 0 F). |
| T9 relaunch lan 274 (05:49:21Z) | Trước DECODE; các daemon chỉ append log đã có sau đó — 0 F (tiền lệ (n)-269/(n)-270/(n)-272). |
| T4 monitor | Không có file `monitor-274.out.log`/`err.log` nào trong cửa (scan không liệt kê; birth/mtime ngoài cửa). |

#### P3 files trong cửa — 11 unique, 0 F (theo tiền lệ)

Smoke log + smoke JSON, long/a/b/c/d probe logs + JSONs, `driver-274.log`, `driver-274-nohup.out`, `early-rate274.log`, `early-rate-watcher274-nohup.out`. (Một số file P3 xuất hiện ở cả 2 cửa kề nhau do birth/mtime rơi vào 2 cửa — vẫn tính 1 unique.)

#### Alternatives cho parent

- Không tính T9 (chấp nhận lập luận T9: nội dung chỉ-đọc, lỗi cấu trúc lệnh) → 298.
- Không tính P4 (script phân tích, không phải dữ kiện đo) → 298.
- Không tính T5 (xếp đính chính thủ tục như T2-273) → 298.
- Gộp kit + waiter P1 thành 1 F → 298.
- Không tính cả 5 ứng viên → 294 (không khuyến nghị — cả 5 đều là ghi mới của lane trong cửa, khác daemon-append có birth trước cửa và khác ghi đang bay lúc marker lên).

#### Repo-1 đổi trong cửa — 2 file

T5 LIMITS + .done (D1a). S1/G1 repo-1: 0 file. dist/: 0 file.

#### Lưu ý scan

Có 1 lỗi `stat` file bị xóa giữa lúc quét: `apps/web/vite.l10.config.mjs` (lane nào đó xóa/đổi tên giữa scan — khác 271: T8 xóa `check-fresh-271t8.py` giữa scan; giống 273: P1 xóa `headed-parity-main/shaky720__stab10-t1.rgb` giữa scan). File đã mất nên không xác minh được birth/mtime — không đếm. D1a dài 30m55s (dài hơn 273: 29m08s — không reboot trong D1a).

## §14. Kit / batch / incidents

- **Kit:** `round274-p3` (copy `round273-p3`→`round274-p3`, sửa 273→274; sửa sed làm hỏng hằng domain — không có: `271 ms`/ruler `271`/`FIX 271` còn nguyên; range fix động; flush-pool tuple; r2p glob round273; final274.py N11b base n=93 qua đợt 273). Script đã sửa vĩnh viễn lỗi range: `drule274.py`, `final274.py` suy ROUND từ tên file.
- **F-274-P3-1 (mới, tự báo) — sửa `decode-scan274.py` TRONG LÚC W1-ACTIVE LÊN (gate check báo BLOCKED nhưng lệnh python chạy tiếp).** Lúc ~06:31:20Z, P3 chạy `check-gate274.sh` trước khi sửa cửa sổ DECODE trong `decode-scan274.py` — gate báo `GATE BLOCKED: /home/hatch/workspace/repo-1/W1-ACTIVE` (W1-274 attempt1 mở 06:28:40Z, T4 poll #57 06:28:39Z). Nhưng chuỗi lệnh dùng `&&` chỉ chặn dòng echo — lệnh python heredoc ở dòng sau vẫn chạy và sửa file (1 lần ghi, chỉ đổi 3 hằng WINDOWS) trong lúc W1 đang mở. Lỗi cấu trúc lệnh của P3 (cùng mẫu lỗi T9-274: cảnh báo in ra nhưng không chặn lệnh sau). P3 phát hiện khi đọc lại log phân tích (drule cũng bị W1 chặn giữa chừng và chạy lại sau; r2p bị bỏ rồi chạy lại tay). Hậu quả: 1 lần ghi nhỏ (vài trăm byte, chỉ sửa hằng số) trong cửa W1 attempt1; không ảnh hưởng số đo (file script, không phải dữ kiện đo; nội dung sửa đúng — cửa sổ đã dùng để quét DECODE sau đó). Bài học: mọi lệnh ghi sau gate-check PHẢI nằm trong cùng chuỗi `&&` hoặc kiểm `|| exit 1` thật sự — cảnh báo in ra không có tác dụng nếu lệnh sau vẫn chạy. W1-274 có bị nhiễu bởi lần ghi này hay không do T4/parent phán (T4 đã phán attempt1 LOP B VI PHẠM, không dùng verdict — lần ghi này không đổi verdict attempt1).
- **F-273-P3-1 (reboot #78 giữa smoke att1): KHÔNG lặp lại ở đợt này.** Không reboot trong D1a hay S1; boot #260 sống suốt.
- **F-273-P3-2 (nhãn `boot.num` sai trong JSON smoke): KHÔNG lặp lại.** Cả 6 JSON ghi `boot.num=260` đúng.
- **Batch stage:** 3 file (xem §15).

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round274-p3.txt` (NUL-delimited, chỉ file text): 3 entry —
  `docs/PHASE9_ROUND274_P3_LIMITS.md`,
  `benchmarks/reverse274/audio-probe-274.mjs`,
  `apps/web/src/lib/reverseAudio274P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND274_P3_LIMITS.md.done` (0 byte, tạo SAU lần sửa LIMITS cuối — kiểm tên 2 lần, bài học 270).
- **KHÔNG push.** Push chờ user nói "push đi" từ main chat.
*Kiểm cờ sau khi nộp (2026-12-11T07:08:02Z, trước FREEZE): LIMITS 30216 B / md5 ea4ac1774f675b751a2004f72dddb028 / mtime 2026-12-11T07:08:02Z*
