# PHASE9_ROUND273_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / DECODE. Đợt 273.**
Đợt mở 02:35:51Z = 09:35:51 +07 11/12/2026; hạn cứng 05:35:51Z (12:35:51 +07 11/12); FREEZE ~04:35:51Z.
Boot **#259** (btime 1796958386 = 03:06:26Z, boot_id `efb47299-e6c6-48f7-a056-dc5761fff48d`, reboot #78 — xem §14, F-273-P3-1).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round273-p3/`.
Neo: aggregate đợt 272 `docs/PHASE9_ROUND272_LIMITS.md` (96.674 B, md5 `d112fe09`, §14.2 parent, ĐỢT SẠCH #50; (q) parent-272 = 77) — đã đọc trực tiếp trên đĩa.
Tất cả giờ trong file này là UTC, trừ khi ghi rõ +07. Số đo thật, có nguồn; F tự báo dạng `F-273-P3-n`.

## §0. Nền

- **Kit:** copy `round272-p3` → `round273-p3`, xóa dữ liệu 272, đổi tên + sed nội dung 272→273. Đối chiếu diff với kit 272: mọi hunk chỉ là 272→273, trừ 3 sửa bẫy đã biết: `flush-pool273.py` tuple thêm lại `272` (sed làm rớt — cùng bẫy đợt 271/272), `r2p273.py` thêm lại dòng glob `round272-p3`, `final273.py` cập nhật base N11b n=91 qua đợt 272 (median 2,395 / mean 2,998 / ĐẠT 82/91 — kiểm bằng python: n=91, median 2,395, mean 2,998 khớp §10.3-272). Hằng domain còn nguyên: `271 ms` (×3) + ruler `271` trong `analyze273.py`, ghi chú `SUA DOT 271` trong `clamp-scan273.py`, `FIX 271` trong audio-probe/test. `drule273.py` + `final273.py` vẫn suy `ROUND` động từ tên file. **Pool pre-check trước khi có dữ liệu mới: 300 file / 1.831 rebuild — khớp đúng pool cuối 272.**
- **Repo file tạo trước S1** (gate CLEAR mỗi lần): `benchmarks/reverse273/audio-probe-273.mjs` (chỉ đổi ref đợt; giữ poll 270 ms, cửa [270,300], ruler slopes; giữ ghi chú lịch sử `FIX 271`) và `apps/web/src/lib/reverseAudio273P3.test.ts` (chỉ đổi ref đợt; giữ hằng domain 270.5333/270.6/270.5/270.8333; giữ 2 ghi chú lịch sử `FIX 271`). `node --check` OK cả hai. `ab-nofix273.ts` cập nhật test/wiring 273, giữ 270.6/270.5333.
- **Build:** `npm run build` exit=0, vite 8,67 s (tổng 61 s gồm tsc); bundle **KHÔNG ĐỔI `index-DA3R7cKv.js`**, md5 `2ae285d9c9916a07b478cbd5914fb3ab`, 1.861.794 B (cùng bundle object-fit-fix của 272; arm O của P1 chưa đổi bundle lúc P3 build 02:46Z). **Quan sát (không phải F):** thư mục gốc `repo-1/dist/` biến mất trong khoảng 02:46–02:48:55Z (sau khi build của P3 xong) — lane khác rebuild root; probe serve từ `apps/web/dist` (còn nguyên `DA3R7cKv.js`) nên không ảnh hưởng số đo.
- **Suite:** **148/148 PASS, 0 bad** (18 file; `reverseAudio273P3` 9/9). **AB-NOFIX: PASS** — wiring pre-fix tái hiện đúng signature hit-241 (outsideBy=67; lần lặp 1: pf+1, hbr+1, po+1, pc+1, hlr+0).
- **Smoke att1 CHẾT theo reboot #78 (xem §14, F-273-P3-1):** bắt đầu 03:05:07Z, pha 2 đang ghi thì reboot 03:06:26Z giết probe — KHÔNG có JSON. Markers stale, dọn tay 03:07:44Z sau khi kiểm gate CLEAR.
- **Smoke att2 (S1):** marker 03:07:45Z, JSON done 03:09:47Z, script exit 03:10:47Z, exit=0, att2, trên #259. JSON smoke: 2.119 record (recCount 2.118, len=recCount+1), first decode 3.896 ms (flush 3.384, demux 402, assemble 103), loadPreClick 3,39/1,27/0,46.
  **S1 = [03:07:45Z, 03:09:47Z] = [1796958465, 1796958587].**
- **Driver (D1a):** chạy 03:11:26Z, GO 03:40:34Z, **5/5 OK att1**, single driver, **KHÔNG reboot trong D1a**. long OK 03:16:23, a OK 03:23:29, b OK 03:29:52, c OK 03:35:44, d OK 03:40:34. Marker xóa (cả hai dòng GO cùng giây, như 270/271/272).
  **G1 = [03:09:47Z, 03:11:26Z] = [1796958587, 1796958686] (99 s).**
  **D1a = [03:11:26Z, 03:40:34Z] = [1796958686, 1796960434] (29m08s).**
- **Phân tích:** `run-analysis273.sh` rc=0, 03:41:31–03:45:41Z, mọi bước exit=0 (jlive, pf, extract, analyze, drule, r2p, final, clamp-scan, flush-pool, dive ×5). Không có W1 interruption nào được log (phân tích chạy sau khi poller T4 thoát; gate CLEAR lúc khởi động).
- **Watcher:** bắt "normal-a OK" 03:23:42, early-rate long 2/11 + a 2/7 = **4/18 = 22,2% → sampler ON 03:23:42 — sampler BAO CẢ pass b/c/d** (như 272).
- **DECODE scan:** chạy 03:53:47–03:56:35Z (16m01s sau GO), 269.021 file, stderr có 1 lỗi `stat` (P1 xóa `headed-parity-main/shaky720__stab10-t1.rgb` giữa scan — file đã mất, không đếm được).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 272 | Đợt 273 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT (a 2 + b 2 mẫu RMS=0 sau tiếng đầu) | **ĐẠT — 0 RMS=0 sau tiếng đầu ở cả 6 pass** | 0 → **1** |
| Sampler v2 | CHẠY (ON 5→6; early-rate 55,6%) | **CHẠY** (early-rate 4/18 = 22,2%; bao cả b/c/d) | ON 6 → **7** |
| Drift S2 (clusters/raw/kept) | 72/722/566 | 57/548/492 — **CẢI THIỆN TOÀN DIỆN lần 2 liên tiếp** | cải thiện 1 → **2** |
| N11b | n 91 (median 2,395, mean 2,998, ĐẠT 82/91) | **n 93** (+2: b 2,143, c 2,529; median 2,395, mean 2,984, ĐẠT 84/93) | — |
| J live ph1 | 33/33 (0 trượt) | **34/34, 0 trượt** (long có 10 rebuild ph1) | — |
| J15 | 1/1.831 (trượt 270-long #9, biên 0,318 s, lần thứ 36) | **1/1.865** — cùng 1 trượt, biên 0,318 s KHÔNG ĐỔI lần thứ 37 | — |
| Clamp (i) | 0, chuỗi 0-(i) 5→6 | **0** | 0-(i) 6 → **7** |
| Re-decode [270,300] | 200/265 | **204/270** (4/5 nhanh hơn) | — |
| PFR | 0 rec có pfr | **0 rec có pfr** (6/6 file; tổng records 23.118) | — |
| Demux >900 ms (pool) | 89 | **89** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 20/38 / 25/57 | **14/39 / 24/57** | — |
| DECODE | 292 (1 F) | **294 (2 F)** = S1 1 + G1 1 + D1a 0 | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| Yên #137 (góc P3) | #136 0 lượt hợp lệ | poller T4 thoát sau 3 attempt đều KHÔNG hợp lệ (attempt1 LOP B VI PHẠM + tickCost 77,0; attempt2 73,0; attempt3 71,0 ms > 60); POSTBOOT #258 PASS+FINAL, #259 PASS (FINAL chưa có); FINAL do T4/T5 phán | 0-lượt-hợp-lệ 6 → 7 nếu T4 xác nhận (theo cách đếm theo đợt của parent) |

## §2. Yên #137 (góc P3, tới lúc đóng 04:06Z — T4 phán FINAL)

- **T4 poller đã thoát:** run-attempt attempt3 xong 03:02:36Z (`da-dung-ngan-sach=3/3`); verdict attempt3 + "DA HET 3 ATTEMPT/DT, khong co luot hop le - thoat poller" trong `poll-t4.log`. Poll #6 lúc 02:50:02Z (`CUA YEN MO ... CHAY attempt1 NGAY`).
- **Cả 3 attempt đều KHÔNG hợp lệ:** attempt1 20/20 NHƯNG LOP B VI PHẠM (lượt nhiễm tải, không dùng verdict; tickCost median 77,0 ms); attempt2 20/20 + LOP B ĐẠT 5/5 NHƯNG tickCost median 73,0 ms > 60; attempt3 20/20 + LOP B ĐẠT 5/5 NHƯNG tickCost median 71,0 ms > 60 (cùng F-146-T4-1). **0 lượt hợp lệ.**
- **Checkpoint** `~/.cache/vcut-t4-checkpoints/round273-t4-log-checkpoint.log` 183.465 B, md5 `9bfbc14fdc144a3e77fa27174ee46e6a`, 1.697 dòng, 3 dòng `CUA YEN MO`. P3 không đếm số poll từ poll-t4.log trực tiếp (log live có thể thiếu sau reboot #78) — checkpoint là nguồn đủ.
- **POSTBOOT #258 (`2829eaa7`) = PASS + FINAL đã có** (`POSTBOOT_PASS-2829eaa7` + `POSTBOOT_FINAL-2829eaa7-T56-273.txt`). **#259 (`efb47299`) = PASS đã có** (`POSTBOOT_PASS-efb47299`), **FINAL CHƯA CÓ** lúc P3 đóng — T56 phán. POSTBOOT_FINAL cho #257 (`255405e3`) đã có từ trước.
- **W1:** không có `W1-ACTIVE` ở bất kỳ vị trí nào (repo-1, hidden_files, round273-t4) lúc đóng — poller đã thoát.
- **Đề xuất P3:** P3' GIỮ 82; chuỗi 0-lượt-hợp-lệ 6 → 7 nếu T4 xác nhận (cách đếm theo đợt của parent — (p)(7)-272: số T4 chi phối; đây là đợt 0-valid thứ 5 liên tiếp sau #133/#134/#135/#136).

## §10.1 (A) — ĐẠT, chuỗi 0 → 1

- **0 mẫu RMS=0 sau tiếng đầu ở cả 6 pass** (long/a/b/c/d/smoke). Kiểm độc lập bằng Python heredoc đọc trực tiếp JSON (không qua `analyze273.py`) + `extract273-out.txt` khớp đúng từng idx. Ngưỡng tiếng đầu rms>0,1 — hiệu chuẩn trên 271/272: tái hiện đúng 415/224/158/174/237/195 (271) và 165/106/169/166/164/269 (272).
- First-sound idx ph1: long 112, a 148, b 163, c 165, d 178, smoke 133. **Chuỗi (A) phục hồi: 0 → 1** — sạch lại ngay đợt sau khi gãy ở 272 (2+2 mẫu, trip ngưỡng đo).
- **Vùng ph 290–291 (ph1):** driver 809 mẫu (long 162, a 161, b 149, c 172, d 165); RMS=0: **0** (khác 272: a 2 + b 2 SAU tiếng đầu). Smoke 182 mẫu, 0 RMS=0.
- `playFalse` Δ=0 và `holdBranchRestart` Δ=0 mọi pass (`pf273-out.txt`); `partialFail`=0. (B) chuỗi ≥3: 0 mọi pass.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 6 → 7

- Early-rate 4/18 = 22,2% (long 2/11, a 2/7); `SAMPLER273-ON` tạo 03:23:42Z (watcher bắt "normal-a OK" 03:23:42 sau khi pass a OK 03:23:29 — poll 15 s).
- **Sampler BAO CẢ b/c/d (như 272):** conc: long n=0, a n=0, b n=47, c n=46, d n=46; decode 273 có sampler n=57.
- Tương quan flush~chromeCpu: **r=+0,463 (n=32)** — dương lần thứ 4 liên tiếp (270: +0,263, n=34; 271: +0,298, n=22; 272: +0,403, n=32; 273: +0,463, n=32). flush~nodeCpu r=−0,281, flush~busy r=+0,095 (n=32) — busy đảo dấu so với 272 (+0,396), nodeCpu giữ dấu âm như 272 (−0,179→−0,281).

## §10.3 N11b — n 91 → 93 (+2 điểm mới)

- b TINH (loadPreClick 0,53; first decode 2,143 ms), c TINH (1,13; 2,529 ms). a KHÔNG (1,84; 2,199 ms), d KHÔNG (1,97; 2,520 ms). Long KHÔNG eligible (2,31; 1,904 ms).
- **n=93, median 2,395 (không đổi), mean 2,984 (từ 2,998), ĐẠT 84/93** (từ 82/91). `final273.py` base list n=91 khớp `final272-out.txt` — kiểm bằng chính script cuối, không chép tay.
- First decode chậm hơn 272 một chút (a 2,199 vs 1,857; b 2,143 vs 1,903; c 2,529 vs 2,576; d 2,520 vs 2,514; long 1,904 vs 2,619 — long nhanh hơn) — máy sau reboot #78 + tải các lane khác cao lúc đo (load1 lúc click a 2,09, b 0,57, c 1,52, d 2,77, long 2,93).

## §10.4 J live / J15

- **J live ph1: 34/34, 0 trượt** (272: 33/33 — long có 10 rebuild ph1 thay vì 9). Biên hẹp nhất: long 5,600 s (rebuild #9 decode 9,400 vs preload 15), a 8,627 s (#1 6,373 vs 15), b 8,294 s (#1 6,706 vs 15), c 8,346 s (#1 6,654 vs 15), d 7,984 s (#1 7,016 vs 15). Max decode ph1: long 9,726, a 9,805, b 11,270, c 8,426, d 7,757 (ms). Smoke ph1 n=1 (rebuild #1 7,484 ms, preload 15 s — không tính vào 34).
- **J15: 1/1.865 — cùng 1 trượt duy nhất (270-long #9, 24,561 s), KHÔNG có trượt mới trong 273. Biên 0,318 s KHÔNG ĐỔI lần thứ 37.** Pool 305 file / 1.865 rebuild (+5/+34 so với 272 — range fix động đã hoạt động).
- D12 5/1.865 GIỮ, D15 3/1.865 GIỮ, D18 1/1.865 GIỮ (tất cả 270-long #9). K8 31/1.865 (từ 26; +5 mới: toàn rebuild #1 của 273 — a 6,373, b 6,706, c 6,654, d 7,016, long 6,165 — điểm yếu đã biết của K8 với hist 1 mẫu). H2 958/1.865 (51,4%), H3 510/1.865 (27,3%). Cả 34 rebuild mới "đủ cả 3" D12/H3/H2.
- J15>15 s: 839 (từ 815, +24), true-distinct 13 GIỮ (0 mới). J12>12 s: 1008 (từ 983, +25), true-distinct 88 GIỮ (0 mới).
- **Vọt >2×: 140 cặp** (từ 129); 11 mới trong 273: a #1 2,90× (2,199→6,373), b #1 3,13× (2,143→6,706), b #6 3,53× (1,803→6,360), c #1 2,63× (2,529→6,654), c #5 3,66× (1,765→6,454), d #1 2,78× (2,520→7,016), d #4 3,09× (2,008→6,213), long #1 3,24× (1,904→6,165), long #4 2,01× (4,832→9,726), long #6 3,40× (1,822→6,198), long #9 2,03× (4,634→9,400). **>3×: 24 (từ 18), >4×: 5 GIỮ (0 mới), >7,5×: 1 GIỮ (270-long #9, 8,43× — max pool không đổi).**
- **Đính chính số 272 (P3 tự phát hiện khi tính 273):** LIMITS-272 ghi ">3×: 13 GIỮ (0 mới)" và ">4×: 4 GIỮ" là **SAI**. Tính lại bằng đúng phương pháp records của `final272.py`/`final273.py` (`seq_of` trên `records`, không phải `decodeEnds`): qua 271 >3×=13, qua 272 >3×=18 (+5 mới: a#1 3,24, a#5 3,94, b#1 3,47, b#5 4,45, long#5 3,78), qua 273 >3×=24 (+6 mới: b#1 3,13, b#6 3,53, c#5 3,66, d#4 3,09, long#1 3,24, long#6 3,40); >4× qua 272 = 5 (272 đã thêm b#5 4,45), qua 273 = 5 (0 mới). Số >2× của 272 (129) vẫn đúng. Lỗi chỉ ở hai dòng >3×/>4×, không ảnh hưởng verdict hay số đo nào khác.

## §10.5 Drift S2 — CẢI THIỆN TOÀN DIỆN lần 2 liên tiếp: clusters/raw/kept = 57/548/492 (272: 72/722/566)

- Cả ba chỉ số đều tốt hơn. **Chuỗi cải thiện 1 → 2** (lần đầu có 2 đợt cải thiện toàn diện liên tiếp).
- Raw ph1-only (FROZEN+MOVING, từ `analyze273-out.txt`): long 129 (125+4), a 78 (77+1), b 123 (118+5), c 116 (111+5), d 102 (102+0); smoke 154 (151+3).
- Kept (overBar S2 / clusters JSON `nOverBar`): long 127, a 77, b 121, c 73, d 94. Clusters: long 16, a 10, b 13, c 8, d 10.
- So với 272 theo pass — long tốt hơn hẳn (raw 348→129, kept 239→127, clusters 31→16); a tốt hơn (raw 130→78, kept 128→77, clusters 12→10); b tệ hơn (raw 57→123, kept 53→121, clusters 8→13); c lẫn (raw 106→116 tệ hơn, kept 80→73 tốt hơn, clusters 7→8); d lẫn (raw 81→102 tệ hơn, kept 66→94 tệ hơn, clusters 14→10 tốt hơn).
- **Lag filter loại 56 mẫu over-bar** (long 2, a 1, b 2, c 43, d 8) — 272 loại 156. Dive S2 kept/stale/lag: long 4057/17/32, a 2315/14/24, b 2263/11/21, c 2266/14/22, d 2468/13/17; tổng mẫu lag 116 (272: 173).
- Drift med/p90/max (analyze, ph1): long FROZEN n=2361 0,190/0,472/0,861, MOVING n=1728 0,081/0,165/0,632; a FROZEN n=1308 0,242/0,496/0,640, MOVING n=1031 0,090/0,181/0,529; b FROZEN n=1264 0,223/0,496/0,628, MOVING n=1020 0,082/0,166/0,671; c FROZEN n=1315 0,256/0,463/0,895, MOVING n=973 0,089/0,166/0,828; d FROZEN n=1505 0,220/0,448/0,621, MOVING n=980 0,084/0,160/0,476; smoke FROZEN n=534 0,367/0,713/0,795, MOVING n=287 0,098/0,221/0,676.

## §10.6 Flush

- **Flush ≥6 s: ph1 14/39 (272: 20/38), mọi pha 24/57** (272: 25/57).
- Flush-pool: 300 file (+5); cold n=282 med 2.308 mean 3.124 max 19.538; rebuild n=1.781 med 3.676 mean 4.678 max 23.697; re-decode n=277 med 1.920 mean 2.435 max 11.486; mọi ph1 n=2.063 med 3.394 mean 4.466 max 23.697.
- Pearson flush~load1mean +0,226, flush~cpumean +0,312 (n=3.012). flush/decode med 0,86 mean 0,85 (n=3.012).
- **Demux >900 ms: 0 sự kiện mới → pool GIỮ 89.**

## §10.7 Clamp

- **(i)=0, chuỗi 0-(i) 6 → 7.** Tổng 39 bước (events) (a 7, b 6, c 8, d 6, long 7, smoke 5). ph1 driver Δ (số lần tăng): a 5, b 5, c 4, d 2, long 4 = 20 bước; ph1 events: a 3, b 4, c 4, d 2, long 4 = 17 bước, tất cả MEP-TREN-300.x(iii). 0 sự kiện KHAC. Replay ph≤270,6 = 0 mọi nơi. CountersEnd playClamped: long 7, a 10, b 8, c 8, d 9, smoke 6 (toàn file; first-rec=0 mọi pass nên whole-Δ = countersEnd; Δ lớn hơn số events vì có bước dpc=+2 — vd a ph1 idx 149/150 dpc=+2).

## §10.8 Re-decode / PFR / Demux

- **Re-decode [270,300]: 4/5 nhanh hơn → tích lũy 200/265 → 204/270.** long +603 ms CHẬM HƠN (1,904→2,507), a −576 ms (2,199→1,623), b −222 ms (2,143→1,921), c −1,037 ms (2,529→1,492), d −741 ms (2,520→1,779). Smoke: lan 2 nhanh hơn 1,877 ms (3,896→2,019).
- **PFR: 0 rec có pfr ở cả 6 file** (`pfr=null` xuyên suốt — 6/6 dòng `PFR: 0 rec` trong `analyze273-out.txt`); tổng records kiểm tra 23.118.
- Demux: xem §10.6 — pool GIỮ 89.

## §10.9 Records / playOk / schedule-ahead / THO

- **Records:** driver long 5.534 (recCount 5.533, len=recCount+1), a 3.808/3.807 (+1), b 3.814/3.813 (+1), c 3.804/3.803 (+1), d 4.039/4.038 (+1); smoke 2.119/2.118 (+1). Tổng driver 20.999 + smoke 2.119 = **23.118** (272: 22.763). ph1: long 4.201, a 2.487, b 2.447, c 2.453, d 2.663, smoke 954.
- **playOk:** ph1 Δ driver 1.023 (long 294, a 181, b 189, c 178, d 181), smoke 77; ph2 Δ driver 459 (long 86, a 90, b 97, c 90, d 96), smoke 96. Whole-file countersEnd: long 380, a 272, b 287, c 269, d 277, smoke 173.
- **Schedule-ahead countersEnd:** loopAheadScheduled long 482/a 339/b 340/c 333/d 333 (driver 1.827), smoke 213; loopAheadAdopted long 102/a 67/b 53/c 64/d 56 (driver 342), smoke 40. (272: driver 1.851/377, smoke 188/35.)
- **Sample intervals ph1 (t, ms):** long med 24,9 max 499,2 n>100ms 231; a 25,2/488,6/139; b 26,0/1.076,7/160; c 23,4/593,2/164; d 18,0/660,8/147; smoke 19,2/678,7/151. Max gaps SOUNDING trừ c (593,2 ms, rms 0→0, ph1 idx 29 — TRƯỚC tiếng đầu idx 165).
- **Tick drought:** 0 khoang ctxT ≥300 ms và 0 ≥100 ms ở mọi pass (phương pháp frozen-ctxT-run). Số khoang tick=0 (analyze): long 915, a 566, b 559, c 584, d 705, smoke 204; top wall 61–73 ms.
- **THO (analyze, ph1 — drift med/p90/max, số over-bar):** long FROZEN 0,190/0,472/0,861 (125), MOVING 0,081/0,165/0,632 (4); a FROZEN 0,242/0,496/0,640 (77), MOVING 0,090/0,181/0,529 (1); b FROZEN 0,223/0,496/0,628 (118), MOVING 0,082/0,166/0,671 (5); c FROZEN 0,256/0,463/0,895 (111), MOVING 0,089/0,166/0,828 (5); d FROZEN 0,220/0,448/0,621 (102), MOVING 0,084/0,160/0,476 (0); smoke FROZEN 0,367/0,713/0,795 (151), MOVING 0,098/0,221/0,676 (3).
- **Median RMS sounding ~0,316 mọi pass:** long 0,3163, a 0,3164, b 0,3161, c 0,3163, d 0,3163, smoke 0,3160.
- **Mute records/events (p_zcr>0,05):** long 1.145/96, a 730/55, b 570/52, c 788/68, d 807/55, smoke 372/11.

## §11. Đối chiếu / nợ cũ

- **(q)-271 giao "sửa range(208, 272) vĩnh viễn": ĐÃ KIỂM LẠI.** Pool pre-check 300 file / 1.831 rebuild khớp pool cuối 272; pool cuối 305 file / 1.865 rebuild (+5/+34) — 273 đã vào pool.
- **(p)(7)-272 (chuỗi 0-valid — P3 vs T4): ĐÃ DÙNG CÁCH ĐẾM CỦA PARENT.** Đề xuất §2 đợt này ghi chuỗi 0-valid 6→7 theo cách đếm theo đợt (T4 thẩm quyền), không dùng cách đếm theo attempt "7→8" của P3.
- **Đính chính >3×/>4× của 272: xem §10.4** — LIMITS-272 ghi ">3×: 13 GIỮ (0 mới)" và ">4×: 4 GIỮ" đều SAI; đúng là qua 272 >3×=18, >4×=5. Lỗi chỉ ở hai dòng đó.
- **F-272-P3-1 (reboot #75 giữa pass a): KHÔNG lặp lại ở D1a.** Lần này reboot #78 rơi vào smoke att1, trước D1a (xem F-273-P3-1); D1a 5/5 OK att1, không reboot.
- **F-272-P3-2 (watcher chạy sai đường dẫn tương đối): KHÔNG lặp lại.** Watcher chạy bằng đường dẫn tuyệt đối (`setsid nohup bash $D/early-rate-watcher273.sh`), sống tới khi xong 03:23:42Z.
- **(q)-272 giao "GO cần log P3 + vắng liên tục":** driver log + marker lines cùng giây 03:40:34 (cả hai dòng GO), 5/5 OK att1, reboot #78 là sự kiện duy nhất giữa chừng nhưng nằm TRƯỚC D1a (xem F-273-P3-1); không có lần kiểm vắng đơn lẻ nào thay cho log.
- **Các lane đã nộp lúc P3 đóng (04:06Z):** T01, T1, T2, T5, T7, T9 đã có LIMITS + `.done`; P1 đã có LIMITS (10.795 B) nhưng `.done` THIẾU lúc P3 kiểm. P2, P4, T4, T56, T8, T10 chưa nộp. P3 không phán thay các lane khác.
- **Repo-1:** 0 file đổi trong cửa DECODE (xem §13) — như 272.

## §12. Smoke (S1, att2)

- S1 att2 exit=0 trên #259; marker 03:07:45Z, JSON done 03:09:47Z, exit 03:10:47Z. Att1 (03:05:07Z) chết theo reboot #78, không JSON (xem F-273-P3-1).
- First decode 3.896 ms (flush 3.384, demux 402, assemble 103), loadPreClick 3,39/1,27/0,46 — chậm hơn 272 (1,857 ms) do máy tải nặng lúc smoke (load1 3,11 lúc decode xong; các lane khác đang khởi động + vừa reboot). Rebuild #1 7.484 ms (preload 15 s — đủ), ph2 rebuild n=3 max 11.594 ms. Re-decode lan 2 2.019 ms (nhanh hơn 1.877 ms).
- (A) smoke: first-sound idx 133, 0 RMS=0 sau tiếng đầu; ph 290–291: 182 mẫu, 0 RMS=0.
- Records 2.119 (recCount 2.118, len=recCount+1); ph1 954. playOk ph1 Δ 77, ph2 Δ 96; countersEnd playOk 173, playClamped 6, loopAheadScheduled 213, loopAheadAdopted 40.
- Sample intervals ph1: med 19,2 ms, max 678,7 ms, n>100ms 151 (max gap SOUNDING, rms 0,3306→0,3154).
- **Nhãn boot.num trong JSON smoke = 258 (SAI — xem F-273-P3-2).** Boot thật #259; `bootId`/`btime` trong JSON đúng (`efb47299…`, 1796958386). Các JSON driver `boot.num=259` đúng.

## §13. (A) mechanism + DECODE

### (A) mechanism

(A) ĐẠT vì 0 mẫu RMS=0 sau tiếng đầu ở cả 6 pass — xem §10.1 (kiểm độc lập bằng Python heredoc đọc trực tiếp JSON, không qua analyze; `extract273-out.txt` khớp). Chuỗi 0 → 1. Không có cơ chế mới nào được chứng minh hay bác bỏ thêm trong đợt này, ngoài việc (A) phục hồi ngay đợt sau khi gãy nhẹ ở 272 (2+2 mẫu, trip ngưỡng đo ở đoạn rebuild FROZEN).

### DECODE — đề xuất: 292 → 294 (2 F)

- **Cửa:** S1 [03:07:45Z, 03:09:47Z] = [1796958465, 1796958587]; G1 [03:09:47Z, 03:11:26Z] = [1796958587, 1796958686] (99 s); D1a [03:11:26Z, 03:40:34Z] = [1796958686, 1796960434]. Scan chạy 03:53:47–03:56:35Z (16m01s sau GO), 269.021 file, stderr có 1 lỗi `stat` (P1 xóa file giữa scan — xem dưới).
- **Tổng: 25 dòng / 22 unique = 20 P3 (0 F) + 2 lane khác; 0 caveat trong cửa → 2 F = S1 1 + G1 1 + D1a 0.**
- **Kiểm độc lập (Python heredoc đọc lại `decode-scan273-out.txt`):** S1 2 dòng/2 unique, G1 5/5, D1a 18/18; tổng unique 22; P3 20; lane khác 2; 2 − 0 caveat = 2 F. Khớp hoàn toàn với đếm của `decode-scan273.py`.

#### S1 — 1 F

| # | File | Owner | Thời gian (UTC) |
|---|---|---|---|
| 1 | `hidden_files/round273-p1/wait-decode273b.log` | P1 | birth 03:07:49, mtime 03:41:31, 2.012 B |

Ghi chú: log của script chờ gate P1 (debounce 60 s, poll marker DECODE-MEASURING tới khi vắng 60 s liên tục rồi mới GO); script tạo file log MỚI trong S1 và ghi tiếp trong G1 (03:10:49/03:11:09) + sau D1a (03:40:51/03:41:11/03:41:31). P1 tự báo (kiểu F-271-T56-1).

#### G1 — 1 F

| # | File | Owner | Thời gian (UTC) |
|---|---|---|---|
| 1 | `hidden_files/round273-t56/t5-postboot-poll0-efb47299.log` | T56 | birth+mtime 03:11:22, 816 B |

Ghi chú: log postboot check của T56 sau reboot #78 (boot 03:06:26 — "DU DIEU KIEN chay WebKit"). T56 tự báo (kiểu F-272-T56-1 — cũng là log T56 trong G1 như 272).

#### D1a — 0 F

18 file, toàn P3 (xem danh sách dưới).

#### Caveat daemon — 0 F (không file nào rơi vào cửa đợt này)

| File | Lý do |
|---|---|
| `hidden_files/round265-t9/b2-spikes.log` | Birth 09/12, mtime 03:57:14 — SAU D1a (03:40:34), ngoài mọi cửa nên scan không liệt kê; tiền lệ (n)-269/(n)-270/(n)-271/(n)-272. Vẫn append (1.914.408 B lúc kiểm). |
| T4 monitor | Đợt này KHÔNG có file `monitor-273.out.log`/`err.log` (chỉ có `monitor-273.sh`, birth 02:43) — poller T4 thoát 03:02–03:04Z, trước S1, nên không có append trong cửa. |

#### P3 files trong cửa — 20 unique, 0 F (theo tiền lệ)

Smoke log + smoke JSON, long/a/b/c/d probe logs + JSONs, `driver-273.log`, `driver-273-nohup.out`, `early-rate-watcher273-nohup.out`, `early-rate273.log`, `SAMPLER273-ON`, `conc273-b.log`, `conc273-c.log`, `conc273-d.log`. (Một số file P3 xuất hiện ở cả 2 cửa kề nhau do birth/mtime rơi vào 2 cửa — vẫn tính 1 unique.)

#### Alternatives cho parent

- Đếm `wait-decode273b.log` là caveat (script chờ gate vốn chạy trong cửa DECODE, không phải lane ghi tay nội dung đo) → 1 F → **293**.
- Đếm cả 2 file đều là caveat → 0 F → **292** (không khuyến nghị — cả hai đều là file lane tạo/ghi mới trong cửa, khác daemon-append có birth trước cửa).

#### Repo-1 đổi trong cửa — 0 file

Không file repo-1 nào có birth/mtime trong S1/G1/D1a.

#### Lưu ý scan

Có 1 lỗi `stat` file bị xóa giữa lúc quét: P1 xóa `hidden_files/round273-p1/headed-parity-main/shaky720__stab10-t1.rgb` (khác 271: T8 xóa `check-fresh-271t8.py` giữa scan). File đã mất nên không xác minh được birth/mtime — không đếm. D1a dài 29m08s (ngắn hơn 272: 44m19s — không reboot trong D1a) nên cửa hẹp hơn 272 — các file của lane khác trong khoảng reboot #78 (trước S1) đều nằm ngoài cửa, trừ 2 file trên.

#### Cửa ABORTED (ghi riêng để làm bằng chứng)

Smoke att1 [03:05:07Z, ~03:06:26Z] — bị reboot #78 giết giữa pha 2, không JSON, không đo gì; markers stale đã dọn tay 03:07:44Z. Không phải cửa DECODE (xem F-273-P3-1).

## §14. Kit / batch / incidents

- **Kit:** `round273-p3` (copy `round272-p3`→`round273-p3`, sửa 272→273; sửa sed làm hỏng hằng domain — không có: `271 ms`/ruler `271`/`FIX 271` còn nguyên; range fix động; flush-pool tuple; r2p glob round272; final273.py N11b base n=91 qua đợt 272). Script đã sửa vĩnh viễn lỗi range: `drule273.py`, `final273.py` suy ROUND từ tên file.
- **F-273-P3-1 (mới, tự báo) — reboot #78 giữa smoke att1, probe + markers stale.** Reboot 03:06:26Z (#258→#259, btime 1796958386, boot_id `efb47299-e6c6-48f7-a056-dc5761fff48d`; #258 sống 1.953 s, btime 1796956433 = 02:33:53Z). Smoke att1 (bắt đầu 03:05:07, pha 2 đang ghi từ 03:06:15) chết theo reboot — không phải lỗi session/exec; KHÔNG có JSON att1. Markers DECODE-MEASURING còn stale sau khi script chết; P3 dọn tay 03:07:44Z sau khi kiểm gate CLEAR, rồi chạy lại smoke att2 trên #259 (exit=0 03:10:47). /tmp WIPE #25 (suy từ reboot — tmpfs; không kiểm trực tiếp lúc boot). Hậu quả: S1 dời ~2,5 phút; không ảnh hưởng (A)/drift/J: đo sau reboot đầy đủ (34 rebuild ph1, 5/5 OK att1). Lần đầu tiên kể từ 272 có reboot giết smoke (272: reboot #75 giết driver giữa pass a).
- **F-273-P3-2 (mới, tự báo) — nhãn `boot.num` sai trong JSON smoke.** Smoke att2 chạy với `BOOT_NUM=258` (đúng lúc att1 mở, nhưng reboot #78 đã đổi boot sang #259 trước att2; P3 không kiểm lại số boot trước khi chạy lại). JSON smoke ghi `boot.num=258` trong khi boot thật #259; `bootId` (`efb47299…`) và `btime` (1796958386) trong cùng JSON đều đúng (đọc live từ `/proc`). Không ảnh hưởng số đo (không script nào dùng `boot.num` để tính). Các JSON driver ghi `boot.num=259` đúng (driver chạy với `BOOT_NUM=259`). Bài học: kiểm lại `boot_id`/`btime` sau MỖI lần reboot trước khi chạy pass tiếp theo, không chỉ lúc mở đợt.
- **Batch stage:** 3 file (xem §15).

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round273-p3.txt` (NUL-delimited, chỉ file text): 3 entry —
  `docs/PHASE9_ROUND273_P3_LIMITS.md`,
  `benchmarks/reverse273/audio-probe-273.mjs`,
  `apps/web/src/lib/reverseAudio273P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND273_P3_LIMITS.md.done` (0 byte, tạo SAU lần sửa LIMITS cuối — kiểm tên 2 lần, bài học 270).
- **KHÔNG push.** Push chờ user nói "push đi" từ main chat.
