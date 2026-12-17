# PHASE9_ROUND272_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / DECODE. Đợt 272.**
Đợt mở 20:35:51Z = 03:35:51 +07 11/12/2026; hạn cứng 23:35:51Z (06:35:51 +07 11/12); FREEZE ~22:35:51Z.
Boot **#255** (btime 1796934908 = 20:35:08Z, boot_id `a8df2a27-3538-45aa-bc52-d8f29e7a55f3`, reboot #74).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round272-p3/`.
Neo: aggregate đợt 271 `docs/PHASE9_ROUND271_LIMITS.md` (97.514 B, md5 `42193142`, §14.2 parent, ĐỢT SẠCH #49) — đã đọc trực tiếp trên đĩa.
Tất cả giờ trong file này là UTC, trừ khi ghi rõ +07. Số đo thật, có nguồn; F tự báo dạng `F-272-P3-n`.

## §0. Nền

- **Kit:** copy `round271-p3` → `round272-p3`, xóa dữ liệu 271, đổi tên + sed nội dung 271→272. Sửa sed làm hỏng hằng domain: khôi phục `271 ms` (×3) + ruler `271` (`/ 271`, `271 *`) trong `analyze272.py` và ghi chú lịch sử `SUA DOT 271` trong `clamp-scan272.py` (đối chiếu diff với kit 271, mọi hunk còn lại chỉ là 271→272).
- **Sửa vĩnh viễn lỗi range (bàn giao (q)-271):** `drule272.py` + `final272.py` suy `ROUND` động từ tên file (`re.search(r"(\d+)", os.path.basename(__file__))`) và dùng `range(208, ROUND + 1)` — không còn range cứng theo số đợt; đợt sau chỉ cần đổi tên file theo đợt. `flush-pool272.py` tuple thêm lại `271` (sed đã làm rớt — cùng bẫy đợt 271); `r2p272.py` thêm lại dòng glob `round271-p3` (sed đã ghi đè bằng 272); `final272.py` cập nhật base N11b n=89 qua đợt 271 (0 điểm mới đợt 271). **Pool pre-check trước khi có dữ liệu mới: 295 file / 1.798 rebuild — khớp đúng pool cuối 271.**
- **Repo file tạo trước S1** (gate CLEAR mỗi lần): `benchmarks/reverse272/audio-probe-272.mjs` (chỉ đổi ref đợt; giữ poll 270 ms, cửa [270,300], ruler slopes; khôi phục ghi chú lịch sử `FIX 271`) và `apps/web/src/lib/reverseAudio272P3.test.ts` (chỉ đổi ref đợt; giữ hằng domain 270.5333/270.6/270.5/270.8333; khôi phục 2 ghi chú lịch sử `FIX 271`). `node --check` OK. `ab-nofix272.ts` cập nhật test/wiring 272, giữ 270.6/270.5333.
- **Build:** `npm run build` exit=0, 20,59 s; bundle **MỚI `index-DpsjYYVi.js`**, md5 `9ef8c5314366fa61f4aed292d8bc0b60`, 1.861.649 B (271: `index-DSS_eF7i.js`, 1.861.653 B).
- **Suite:** **148/148 PASS, 0 bad** (18 file; `reverseAudio272P3` 9/9). **AB-NOFIX: PASS** — wiring pre-fix tái hiện đúng signature hit-241 (outsideBy=67; lần lặp 1: pf+1, hbr+1, po+1, pc+1, hlr+0).
- **Smoke (S1):** marker 20:52:22Z, JSON done 20:54:28Z, script exit 20:55:27Z, exit=0, att1, trên #255. JSON smoke: 1.999 record (recCount 1.998, len=recCount+1), first decode 14.004 ms (flush 13.119, demux 622, assemble 200), loadPreClick 2,74/3,30/2,11.
  **S1 = [20:52:22Z, 20:54:28Z] = [1796935942, 1796936068].**
- **Driver (D1a):** chạy 20:55:50Z, GO 21:40:09Z, **5/5 OK att1**, single driver, **REBOOT #75 giữa pass a** (21:05:43Z, #255→#256 — xem §14, F-272-P3-1). long OK 21:00:51 (att1 đầu trên #255) + **21:14:39 (chạy lại att1 trên #256)**, a OK 21:23:18, b OK 21:28:58, c OK 21:35:20, d OK 21:40:09. Marker xóa (cả hai dòng GO cùng giây, như 270/271).
  **G1 = [20:54:28Z, 20:55:50Z] = [1796936068, 1796936150] (82 s).**
  **D1a = [20:55:50Z, 21:40:09Z] = [1796936150, 1796938809].**
- **Phân tích:** `run-analysis272.sh` rc=0, 21:53:45–21:58:37Z, mọi bước exit=0 (jlive, pf, extract, analyze, drule, r2p, final, clamp-scan, flush-pool, dive ×5). Không có W1 interruption nào được log (phân tích chạy sau khi poller T4 thoát; gate CLEAR lúc khởi động).
- **Sự cố reboot (xem §14, F-272-P3-1):** reboot #75 lúc 21:05:43Z giữa pass a — driver + watcher + probe-a đang ghi đều chết; long JSON (#255) còn nguyên vẹn (recCount 4.891, abortedW1 False). Khởi động lại driver + watcher 21:09:34/21:09:37Z trên #256 bằng `setsid nohup` đường dẫn tuyệt đối; long chạy lại att1 trên #256 (OK 21:14:39); a/b/c/d chạy mới. Watcher bắt "normal-a OK" 21:23:22, early-rate long 9/12 + a 1/6 = **10/18 = 55,6% → sampler ON 21:23:23 — sampler BAO CẢ pass b** (khác 271 lỡ b).
- **DECODE scan:** chạy 21:41:56–21:42:48Z (1m47s sau GO), 264.851 file, stderr rỗng.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 271 | Đợt 272 | Chuỗi |
|---|---|---|---|
| (A) | ĐẠT (0 RMS=0 sau tiếng đầu, 6 pass) | **KHÔNG ĐẠT** — a 2 mẫu + b 2 mẫu RMS=0 sau tiếng đầu (ph 290–291) | 1 → **0** |
| Sampler v2 | CHẠY (ON 4→5; early-rate 82,4%) | **CHẠY** (early-rate 10/18 = 55,6%; bao cả b/c/d) | ON 5 → **6** |
| Drift S2 (clusters/raw/kept) | 95/812/692 MIXED | 72/722/566 — **CẢI THIỆN TOÀN DIỆN** | cải thiện 0 → **1** |
| N11b | n 89 (median 2,395, mean 3,015, ĐẠT 80/89) | **n 91** (+2: b 1,903, c 2,576; median 2,395, mean 2,998, ĐẠT 82/91) | — |
| J live ph1 | 33/33 (0 trượt) | **33/33, 0 trượt** | — |
| J15 | 1/1.798 (trượt 270-long #9, biên 0,318 s, lần thứ 35) | **1/1.831** — cùng 1 trượt, biên 0,318 s KHÔNG ĐỔI lần thứ 36 | — |
| Clamp (i) | 0, chuỗi 0-(i) 4→5 | **0** | 0-(i) 5 → **6** |
| Re-decode [270,300] | 196/260 | **200/265** (4/5 nhanh hơn) | — |
| PFR | 0/393 | **0 rec có pfr** (6/6 file; tổng records 22.763) | — |
| Demux >900 ms (pool) | 89 | **89** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 31/38 / 42/56 | **20/38 / 25/57** | — |
| DECODE | 291 (21 F) | **292 (1 F)** = S1 0 + G1 1 + D1a 0 | — |
| Repo-1 đổi trong cửa DECODE | 3 file | **0 file** | — |
| Yên #136 (góc P3) | #135 0 lượt hợp lệ | poller T4 thoát sau 3 attempt đều KHÔNG hợp lệ (tickCost 75/69/70 ms > 60); POSTBOOT #255 PASS, #256 chưa có cờ; FINAL do T4/T5 phán | 0-lượt-hợp-lệ 6 → 7 nếu T4 xác nhận |

## §2. Yên #136 (góc P3, tới lúc đóng 22:0xZ — T4 phán FINAL)

- **T4 poller đã thoát:** poll #77 lúc 21:49:09Z (`CUA YEN MO poll #77 ... CHAY attempt3 NGAY`); poller thoát 21:53:27Z sau attempt3 — "DA HET 3 ATTEMPT/DT, khong co luot hop le". Poll #1 20:44:00Z.
- **77 poll riêng biệt (#1–#77) theo checkpoint** `~/.cache/vcut-t4-checkpoints/round272-t4-log-checkpoint.log` 202.401 B, md5 `740b970e98e3e84dd0fbfcaa68ff0e91`, 1.847 dòng. **poll-t4.log trực tiếp thiếu #13–#29 (17 số)** — log live bị gián đoạn do reboot #75; checkpoint persistent còn đủ — 0 mất theo checkpoint.
- **Cả 3 attempt trên #256 đều KHÔNG hợp lệ** (20/20 + LOP B ĐẠT 5/5 cả 3, nhưng tickCost median > 60 — cùng F-146-T4-1): attempt1 75,0 ms, attempt2 69,0 ms, attempt3 70,0 ms. **0 lượt hợp lệ.** Gate A MỞ 3 lần (khác 271 gate A không mở) nhưng tickCost loại cả 3.
- **POSTBOOT #255 = PASS:** cờ `round272-t56/POSTBOOT_PASS-a8df2a27` + `POSTBOOT_FINAL-a8df2a27-T56-272.txt` đã có. **#256 (bc5b4d1e) CHƯA CÓ cờ** lúc P3 đóng — T56 phán. POSTBOOT_FINAL cho #253 (`ce8080be`) + #254 (`563108a1`) đã có từ trước.
- **W1:** không có `W1-ACTIVE` ở bất kỳ vị trí nào (repo-1, hidden_files, round272-t4) lúc đóng — poller đã thoát.
- **Đề xuất P3:** P3' GIỮ 82; chuỗi 0-lượt-hợp-lệ 6 → 7 nếu T4 xác nhận 0 attempt hợp lệ.

## §10.1 (A) — KHÔNG ĐẠT

- **a 2 mẫu + b 2 mẫu RMS=0 sau tiếng đầu** (long/c/d/smoke 0). Kiểm độc lập bằng Python heredoc đọc trực tiếp JSON (không qua `analyze272.py`) + `extract272-out.txt` khớp đúng từng idx. Ngưỡng tiếng đầu rms>0,1 — hiệu chuẩn trên 271: tái hiện đúng 415/224/158/174/237/195.
- First-sound idx ph1: long 165, a 106, b 169, c 166, d 164, smoke 269. **Chuỗi (A) sạch: 1 → 0** — gãy ngay đợt sau khi phục hồi ở 271.
- **Cơ chế:** cả 4 mẫu đều ở ph 290,5666... (FROZEN, đoạn rebuild ở biên vòng lặp): a idx 407–408 (t 28.482/28.531, ctxT 16,782–16,823; khoảng ctxT sounding→sounding 15,491→16,962 = 1,471 s), b idx 449–450 (t 26.631/27.069, ctxT 16,893–17,322; sounding→sounding 15,740→17,482 = 1,742 s). `playFalse` Δ=0 và `holdBranchRestart` Δ=0 mọi pass (`pf272-out.txt`); `partialFail`=0. (B) chuỗi ≥3: 0 mọi pass.
- **Vùng ph 290–291 (ph1):** driver 997 mẫu (long 172, a 165, b 146, c 156, d 158); RMS=0: a 2 + b 2 — **cả 4 SAU tiếng đầu** (khác 271: long 106 mẫu đều TRƯỚC tiếng đầu). Smoke 203 mẫu, 0 RMS=0.
- So sánh: 270 gãy với long 61 mẫu/1,75 s; 272 gãy nhẹ hơn nhiều (2+2 mẫu, chuỗi dài nhất 2) nhưng vẫn vi phạm tiêu chí cơ học "0 RMS=0 sau tiếng đầu".

## §10.2 Sampler v2 — CHẠY, chuỗi ON 5 → 6

- Early-rate 10/18 = 55,6% (long 9/12, a 1/6); `SAMPLER272-ON` tạo 21:23:23Z (watcher bắt "normal-a OK" 21:23:22 sau khi chạy lại trên #256).
- **Sampler BAO CẢ b/c/d (khác 271 lỡ b):** conc: long n=0, a n=0, b n=47, c n=46, d n=46; decode 272 có sampler n=57.
- Tương quan flush~chromeCpu: **r=+0,403 (n=32)** — dương lần thứ 3 liên tiếp (270: +0,263, n=34; 271: +0,298, n=22; 272: +0,403, n=32). flush~nodeCpu r=−0,179, flush~busy r=+0,396 (n=32) — cả hai đảo dấu so với 271 (nodeCpu +0,580, busy −0,521).

## §10.3 N11b — n 89 → 91 (+2 điểm mới)

- b TINH (loadPreClick 0,28; first decode 1,903 ms), c TINH (1,00; 2,576 ms). a KHÔNG (2,55; 1,857 ms), d KHÔNG (2,03; 2,514 ms). Long KHÔNG eligible (2,62; 2,619 ms).
- **n=91, median 2,395 (không đổi), mean 2,998 (từ 3,015), ĐẠT 82/91** (từ 80/89). `final272.py` base list n=89 khớp `final271-out.txt` — kiểm bằng chính script cuối, không chép tay.
- First decode nhanh hơn hẳn 271 (a 1,857 vs 3,638; b 1,903 vs 4,011; c 2,576 vs 3,478; d 2,514 vs 5,324; long 2,619 vs 20,337) — bundle mới DpsjYYVi + máy sau reboot #75; loadPreClick a/d vẫn > 1,2 nên không đủ điều kiện.

## §10.4 J live / J15

- **J live ph1: 33/33, 0 trượt** (271: 33/33). Biên hẹp nhất: long 7,212 s (rebuild #5 decode 7,788 vs preload 15), a 5,673 s (#3 9,898 vs 15,571), b 8,181 s (#5 6,819 vs 15), c 8,161 s (#1 6,839 vs 15), d 5,344 s (#4 10,998 vs 16,342). Max decode ph1: long 12,133, a 9,898, b 8,732, c 11,139, d 10,998 (ms). Smoke ph1 n=1 (rebuild #1 21,086 ms, preload 25 s — không tính vào 33).
- **J15: 1/1.831 — cùng 1 trượt duy nhất (270-long #9, 24,561 s), KHÔNG có trượt mới trong 272. Biên 0,318 s KHÔNG ĐỔI lần thứ 36.** Pool 300 file / 1.831 rebuild (+5/+33 so với 271 — range fix động đã hoạt động).
- D12 5/1.831 GIỮ, D15 3/1.831 GIỮ, D18 1/1.831 GIỮ (tất cả 270-long #9). K8 26/1.831 (từ 21; +5 mới: toàn rebuild #1 của 272 — a 6,023, b 6,610, c 6,839, d 6,296, long 7,205 — điểm yếu đã biết của K8 với hist 1 mẫu). H2 932/1.831 (50,9%), H3 494/1.831 (27,0%). Cả 33 rebuild mới "đủ cả 3" D12/H3/H2.
- J15>15 s: 815 (từ 790, +25), true-distinct 13 GIỮ (0 mới). J12>12 s: 983 (từ 958, +25), true-distinct 88 (từ 87, +1).
- **Vọt >2×: 129 cặp** (từ 119); 10 mới trong 272: a #1 3,24× (1,857→6,023), a #3 2,04× (4,857→9,898), a #5 3,94× (1,520→5,993), b #1 3,47× (1,903→6,610), b #5 4,45× (1,534→6,819), c #1 2,65× (2,576→6,839), d #1 2,50× (2,514→6,296), d #4 2,15× (5,114→10,998), long #1 2,75× (2,619→7,205), long #5 3,78× (2,060→7,788). >3×: 13 GIỮ (0 mới), >4×: 4 GIỮ, >7,5×: 1 GIỮ (270-long #9, 8,43× — max pool không đổi).

## §10.5 Drift S2 — CẢI THIỆN TOÀN DIỆN: clusters/raw/kept = 72/722/566 (271: 95/812/692)

- Cả ba chỉ số đều tốt hơn. **Chuỗi cải thiện 0 → 1** (lần đầu cải thiện toàn diện sau khi 271 MIXED).
- Raw ph1-only (FROZEN+MOVING, từ `analyze272-out.txt`): long 348 (341+7), a 130 (123+7), b 57 (56+1), c 106 (105+1), d 81 (77+4); smoke 99 (95+4).
- Kept (overBar S2 / clusters JSON `nOverBar`): long 239, a 128, b 53, c 80, d 66. Clusters: long 31, a 12, b 8, c 7, d 14.
- So với 271 theo pass — long xấu hơn về raw (336→348) nhưng kept/clusters tốt hơn (248→239, 34→31); a tệ hơn (raw 92→130, kept 89→128, clusters 12→12 giữ); b tốt hơn hẳn (raw 110→57, kept 95→53, clusters 15→8); c tốt hơn (raw 124→106, kept 114→80, clusters 15→7); d tốt hơn hẳn (raw 150→81, kept 146→66, clusters 19→14).
- **Lag filter loại 156 mẫu over-bar** (long 109, a 2, b 4, c 26, d 15) — 271 chỉ loại 120. Dive S2 kept/stale/lag: long 3645/65/95, a 2430/11/19, b 2426/9/15, c 2268/15/26, d 2222/7/18; tổng mẫu lag 173 (271: 465).
- Drift med/p90/max (analyze, ph1): long FROZEN n=2442 0,267/0,521/0,699, MOVING n=1298 0,078/0,185/0,668; a FROZEN n=1402 0,242/0,496/0,895, MOVING n=1047 0,090/0,175/0,747; b FROZEN n=1370 0,242/0,463/0,607, MOVING n=1071 0,092/0,181/0,570; c FROZEN n=1296 0,209/0,463/0,747, MOVING n=998 0,099/0,189/0,566; d FROZEN n=1218 0,212/0,463/0,607, MOVING n=1022 0,097/0,181/0,566; smoke FROZEN n=400 0,396/0,574/0,655, MOVING n=149 0,112/0,288/0,818.

## §10.6 Flush

- **Flush ≥6 s: ph1 20/38 (271: 31/38), mọi pha 25/57** (271: 42/56).
- Flush-pool: 295 file (+5); cold n=277 med 2.392 mean 3.148 max 19.538; rebuild n=1.747 med 3.620 mean 4.661 max 23.697; re-decode n=272 med 1.940 mean 2.453 max 11.486; mọi ph1 n=2.024 med 3.336 mean 4.454 max 23.697.
- Pearson flush~load1mean +0,229, flush~cpumean +0,321 (n=2.955). flush/decode med 0,85 mean 0,85 (n=2.955).
- **Demux >900 ms: 0 sự kiện mới → pool GIỮ 89.**

## §10.7 Clamp

- **(i)=0, chuỗi 0-(i) 5 → 6.** Tổng 36 bước (a 10, b 7, c 8, d 6, long 4, smoke 1). ph1 driver Δ: a 5, b 4, c 2, d 3, long 2 = 16 bước, tất cả MEP-TREN-300.x(iii). 0 sự kiện KHAC. Replay ph≤270,6 = 0 mọi nơi. CountersEnd playClamped: long 4, a 13, b 8, c 10, d 8, smoke 1 (toàn file; ph1 Δ khớp clamp-scan).

## §10.8 Re-decode / PFR / Demux

- **Re-decode [270,300]: 4/5 nhanh hơn → tích lũy 196/260 → 200/265.** long −603 ms (2.619→2.016), a −165 ms (1.857→1.692), b +168 ms CHẬM HƠN (1.903→2.071), c −982 ms (2.576→1.594), d −260 ms (2.514→2.254). Smoke: lan 2 nhanh hơn 8.205 s (14.004→5.799).
- **PFR: 0 rec có pfr ở cả 6 file** (`pfr=null` xuyên suốt — 6/6 dòng `PFR: 0 rec` trong `analyze272-out.txt`); tổng records kiểm tra 22.763. Ghi chú: mẫu số "0/393" của 271 không tái hiện được từ `analyze271-out.txt` — 271 có records 20.211 / with-c 20.207 / decodeEnds 61 / mute EVENTS 385, không số nào bằng 393; P3-272 báo theo số đếm trực tiếp, để parent/T10 ghi nhận.
- Demux: xem §10.6 — pool GIỮ 89.

## §10.9 Records / playOk / schedule-ahead / THO

- **Records:** driver long 5.300 (recCount 5.299, len=recCount+1), a 3.903/3.902 (+1), b 4.001/4.000 (+1), c 3.800/3.799 (+1), d 3.760/3.759 (+1); smoke 1.999/1.998 (+1). Tổng driver 20.764 + smoke 1.999 = **22.763** (271: 20.211). ph1: long 3.905, a 2.557, b 2.612, c 2.460, d 2.404, smoke 818.
- **playOk:** ph1 Δ driver 1.030 (long 305, a 189, b 181, c 179, d 176), smoke 60; ph2 Δ driver 445 (long 88, a 95, b 89, c 88, d 85), smoke 92. Whole-file countersEnd: long 393, a 284, b 271, c 267, d 261, smoke 153.
- **Schedule-ahead countersEnd:** loopAheadScheduled long 495/a 346/b 339/c 339/d 332 (driver 1.851), smoke 188; loopAheadAdopted long 102/a 63/b 69/c 72/d 71 (driver 377), smoke 35. (271: driver 1.686/362, smoke 168/35.)
- **Sample intervals ph1 (t, ms):** long med 18,7 max 2.606,8 n>100ms 452; a 23,7/1.565,5/159; b 22,8/1.248,4/127; c 23,5/627,5/154; d 27,9/522,7/156; smoke 29,1/716,8/147. Max gaps KHÔNG đều SOUNDING (khác 271): long 2.606,8 ms (rms 0,3159→0,2307); a 1.565,5 ms và b 1.248,4 ms là chính các mẫu (A) (rms →0); c 627,5 ms và d 522,7 ms SOUNDING; smoke 716,8 ms (rms 0→0, trước tiếng đầu).
- **Tick drought:** 0 khoang ctxT ≥300 ms và 0 ≥100 ms ở mọi pass (phương pháp frozen-ctxT-run). Số khoang tick=0 (analyze): long 987, a 649, b 645, c 592, d 517, smoke 143; top wall 59–75 ms.
- **THO (analyze, ph1 — drift med/p90/max, số over-bar):** long FROZEN 0,267/0,521/0,699 (341), MOVING 0,078/0,185/0,668 (7); a FROZEN 0,242/0,496/0,895 (123), MOVING 0,090/0,175/0,747 (7); b FROZEN 0,242/0,463/0,607 (56), MOVING 0,092/0,181/0,570 (1); c FROZEN 0,209/0,463/0,747 (105), MOVING 0,099/0,189/0,566 (1); d FROZEN 0,212/0,463/0,607 (77), MOVING 0,097/0,181/0,566 (4); smoke FROZEN 0,396/0,574/0,655 (95), MOVING 0,112/0,288/0,818 (4).
- **Median RMS sounding ~0,316 mọi pass:** long 0,3159, a 0,3163, b 0,3164, c 0,3161, d 0,3164, smoke 0,3150.

## §11. Đối chiếu / nợ cũ

- **(p)(4)-271 (P3 §14 đảo boot_id POSTBOOT_FINAL): ĐÃ SỬA.** Bản này ghi đúng: #251 = `39eb89b3`, #252 = `0a46ad2b` (theo T56); #253 = `ce8080be`, #254 = `563108a1`, #255 = `a8df2a27` (có POSTBOOT_FINAL); #256 = `bc5b4d1e` chưa có cờ.
- **(q)-271 giao "sửa range(208, 272) vĩnh viễn": ĐÃ SỬA.** `drule272.py` + `final272.py` suy ROUND từ tên file; pool pre-check 295 file / 1.798 rebuild khớp pool cuối 271; pool cuối 300 file / 1.831 rebuild (+5/+33) — 272 đã vào pool.
- **(q)-271 giao "GO cần log P3 + vắng liên tục":** driver log + marker lines cùng giây 21:40:09 (cả hai dòng GO), 5/5 OK att1, reboot #75 là sự kiện duy nhất giữa chừng (xem F-272-P3-1); không có lần kiểm vắng đơn lẻ nào thay cho log.
- **F-271-P3-1 (watcher chết lặng, sampler lỡ pass b): KHÔNG lặp lại.** Watcher chạy lại sau reboot bắt kịp pass a (21:23:22); sampler BAO CẢ b/c/d. Nhưng watcher lần chạy đầu 20:56:58 chết cùng reboot #75 (không phải lỗi session — xem F-272-P3-1).
- **Các lane đã nộp lúc P3 đóng (22:09Z):** T01, T1, T2, T5, T7 đã có LIMITS + `.done`; P1 đã có LIMITS (9.089 B) nhưng `.done` THIẾU lúc P3 kiểm. P2, P4, T4, T56, T8, T9, T10 chưa nộp. P3 không phán thay các lane khác.
- **Repo-1:** 0 file đổi trong cửa DECODE (xem §13) — so với 3 ở 271.

## §12. Smoke (S1)

- S1 att1 exit=0 trên #255; marker 20:52:22Z, JSON done 20:54:28Z, exit 20:55:27Z.
- First decode 14.004 ms (flush 13.119, demux 622, assemble 200), loadPreClick 2,74/3,30/2,11 — chậm hẳn so với 271 (4.388 ms) do máy tải nặng lúc smoke (load1 2,14 lúc decode xong; các lane khác đang khởi động). Rebuild #1 21.086 ms (preload 25 s — đủ), ph2 rebuild n=3 max 12.030 ms. Re-decode lan 2 5.799 ms (nhanh hơn 8.205 s).
- (A) smoke: first-sound idx 269, 0 RMS=0 sau tiếng đầu; ph 290–291: 203 mẫu, 0 RMS=0.
- Records 1.999 (recCount 1.998, len=recCount+1); ph1 818. playOk ph1 Δ 60, ph2 Δ 92; countersEnd playOk 153, playClamped 1, loopAheadScheduled 188, loopAheadAdopted 35.
- Sample intervals ph1: med 29,1 ms, max 716,8 ms, n>100ms 147 (max gap trước tiếng đầu, rms 0→0).

## §13. (A) mechanism + DECODE

### (A) mechanism

(A) KHÔNG ĐẠT vì a/b mỗi pass 2 mẫu RMS=0 sau tiếng đầu (idx 407–408 / 449–450), đều ở ph 290,5666... FROZEN trong đoạn rebuild ở biên vòng lặp — xem §10.1 (kiểm độc lập bằng Python heredoc đọc trực tiếp JSON, không qua analyze; `extract272-out.txt` khớp). Chuỗi 1 → 0. Không có cơ chế mới nào được chứng minh hay bác bỏ thêm trong đợt này, ngoài việc (A) gãy nhẹ (2+2 mẫu) sau 1 đợt sạch.

### DECODE — đề xuất: 291 → 292 (1 F)

- **Cửa:** S1 [20:52:22Z, 20:54:28Z] = [1796935942, 1796936068]; G1 [20:54:28Z, 20:55:50Z] = [1796936068, 1796936150] (82 s); D1a [20:55:50Z, 21:40:09Z] = [1796936150, 1796938809]. Scan chạy 21:41:56–21:42:48Z (1m47s sau GO), 264.851 file, stderr rỗng.
- **Tổng: 29 dòng / 24 unique = 20 P3 (0 F) + 4 lane khác; trừ 3 caveat daemon → 1 F = S1 0 + G1 1 + D1a 0.**
- **Kiểm độc lập (Python heredoc đọc lại `decode-scan272-out.txt`):** S1 2 dòng/2 unique, G1 6/6, D1a 21/21; tổng unique 24; P3 20; lane khác 4; 4 − 3 caveat = 1 F. Khớp hoàn toàn với đếm của `decode-scan272.py`.

#### S1 — 0 F (2 file, cả hai P3)

Smoke log + smoke JSON (xem P3 files trong cửa).

#### G1 — 1 F

| # | File | Owner | Thời gian (UTC) |
|---|---|---|---|
| 1 | `hidden_files/round272-t56/replay-watch-272.log` | T56 | mtime 20:55:35, birth 20:51:03 |

Ghi chú: log poll dpkg của T56 (1.458 B); dòng cuối trong G1: `20:55:35Z ... W1-SKIP-SUMMARY da bo qua 6 dong log poll trong cua W1 (khong ghi)`. T56 chưa nộp LIMITS lúc P3 đóng — T56 tự báo (kiểu F-271-T56-1).

#### D1a — 0 F

#### Caveat daemon — 0 F (trừ TRƯỚC khi đếm owner)

| File | Lý do |
|---|---|
| `hidden_files/round265-t9/b2-spikes.log` | MTIME 21:38:25 trong D1a, vẫn append — 1.801.589 B lúc 22:02:41, mtime trôi tới 22:02:41; tiền lệ (n)-269/(n)-270/(n)-271 |
| `hidden_files/round272-t4/monitor-272.out.log` | Stdio của monitor daemon T4 (live-append): (re)created lúc monitor khởi động lại sau reboot #75 (21:07:32), 999 B lúc 21:53:33 — nội dung là vòng đời poller/attempt (attempt1–3 + poller thoát 21:53:27Z); tiền lệ poller-log 271 (`round271-t10-poll.log`) |
| `hidden_files/round272-t4/monitor-272.err.log` | Cùng daemon với out.log (stderr, 0 B — không có gì ghi ra stderr cả đợt); mtime 21:07:32 từ cùng lần khởi động lại sau reboot |

#### P3 files trong cửa — 20 unique, 0 F (theo tiền lệ)

Smoke log + smoke JSON, long/a/b/c/d probe logs + JSONs, `driver-272.log`, `driver-272-nohup.out`, `early-rate-watcher272-nohup.out`, `early-rate272.log`, `SAMPLER272-ON`, `conc272-b.log`, `conc272-c.log`, `conc272-d.log`. (Một số file P3 xuất hiện ở cả 2 cửa kề nhau do birth/mtime rơi vào 2 cửa — vẫn tính 1 unique.)

#### Alternatives cho parent

- Đếm cả 2 file monitor T4 là F → 3 F → **294**.
- Đếm cả `b2-spikes.log` → 4 F → **295** (không khuyến nghị — tiền lệ 4 đợt liên tiếp đều caveat).

#### Repo-1 đổi trong cửa — 0 file

Không file repo-1 nào có birth/mtime trong S1/G1/D1a. So với 3 ở 271.

#### Lưu ý scan

Không có lỗi `stat` file bị xóa giữa lúc quét (khác 271: T8 xóa `check-fresh-271t8.py` giữa scan). D1a dài 44m19s (gồm reboot #75 + chạy lại driver) nên cửa rộng hơn 271 (36m49s) — các file của lane khác trong khoảng reboot đều được liệt kê trung thực (chỉ 4 file, xem trên).

## §14. Kit / batch / incidents

- **Kit:** `round272-p3` (copy `round270-p3`→`round271-p3`→`round272-p3`, sửa 271→272; sửa sed làm hỏng hằng domain; range fix động; flush-pool tuple; r2p round271 glob; final272.py N11b base n=89 qua đợt 271). Script đã sửa vĩnh viễn lỗi range: `drule272.py`, `final272.py` suy ROUND từ tên file.
- **F-272-P3-1 (mới, tự báo) — reboot #75 giữa pass a, driver + watcher chết.** Reboot 21:05:43Z (#255→#256, btime 1796936743, boot_id `bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad`; #255 sống 1.835 s). Driver (pid 58204, chạy từ 20:55:50) + watcher (pid 58967, chạy từ 20:56:58) + probe-a đang ghi (bắt đầu 21:05:36) đều chết theo reboot — không phải lỗi session/exec. Long JSON (#255) còn nguyên vẹn (recCount 4.891, abortedW1 False, 4.892 records — kiểm bằng `json.load` trực tiếp). Khởi động lại driver 21:09:34Z + watcher 21:09:37Z trên #256 bằng `setsid nohup` (đường dẫn tuyệt đối); driver chạy lại long att1 trên #256 (OK 21:14:39) rồi a/b/c/d mới, 5/5 OK att1, GO 21:40:09Z. /tmp WIPE #22 (0 mục lúc boot #256; 12 mục lúc 21:10Z do các lane tạo sau boot). Hậu quả: D1a kéo dài 44m19s (gồm ~4 phút chết + chạy lại long); không ảnh hưởng (A)/drift/J: đo sau reboot đầy đủ (33 rebuild ph1, 5/5 OK att1).
- **F-272-P3-2 (mới, tự báo) — lần chạy watcher đầu sai đường dẫn tương đối.** Lệnh `setsid nohup bash early-rate-watcher272.sh` chạy từ cwd `/home/hatch` (không `cd` vào kit trước — `cd` nằm trong job nền của driver) nên bash không tìm thấy script; file `~/early-rate-watcher272-nohup.out` 58 B rơi ở `$HOME`. Phát hiện lúc 20:56:58Z khi kiểm lại; chạy lại bằng đường dẫn tuyệt đối, watcher sống (pid 58967) tới khi reboot giết; file lạ đã xóa. Bài học: mọi lệnh `setsid`/`nohup` phải dùng đường dẫn tuyệt đối cho cả script lẫn redirect.
- **Batch stage:** 3 file (xem §15).

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round272-p3.txt` (NUL-delimited, chỉ file text): 3 entry —
  `docs/PHASE9_ROUND272_P3_LIMITS.md`,
  `benchmarks/reverse272/audio-probe-272.mjs`,
  `apps/web/src/lib/reverseAudio272P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND272_P3_LIMITS.md.done` (0 byte, tên kiểm 2 lần — bài học 270: P3 từng sai tên `.done`).
- **KHÔNG push.** Push chờ user nói "push đi" từ main chat.
