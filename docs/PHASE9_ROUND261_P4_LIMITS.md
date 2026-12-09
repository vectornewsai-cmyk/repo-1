# PHASE9 ROUND 261 — P4 LIMITS

Đợt 261 = đợt thứ 69 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 20:35:51Z 08/12/2026 (03:35:51 +07 09/12). Hạn nộp sớm
~22:35:51Z, hạn cứng 23:35:51Z 08/12/2026 (06:35:51 +07 09/12). KHÔNG PUSH.

**Nhiệm vụ bàn giao:** (1) N2a lần 63; (2) N11b (base final260 n=78; means
script đọc đủ rep1+rep2 — nợ 261); (3) Đối chiếu tone P2 ĐẦY ĐỦ cả kGV
lẫn DJQ (khắc phục caveat (i)-260); (4) Đối chiếu P1-261 (MAE/FPS 4 chữ
số) và P3-261 (N11b, (A)/drift).

## §0. Nền — sản phẩm + provenance (P4 kiểm trực tiếp trên đĩa)

- **Tiến độ sản phẩm (mở đầu theo lệnh user 25/11):** P1-261 thử arm D
  frame-1 mới — BỊ BÁC BỎ (D tệ hơn B +1,04 stab10 / +3,69 stab9v);
  H1 VẪN MỞ (tốt nhất stab10 C 18,84, stab9v B 17,03; không arm ≤ 15).
  P3-261: (A) ĐẠT lần 3 liên tiếp, sampler v2 CHẠY lại lần đầu kể từ 256,
  drift TỆ HƠN (118 cụm). P2-261: tone 0/56 ĐẠT nhưng max 0,0518 dB sát
  ngưỡng 0,055 (biên mỏng nhất từ trước); đồng hồ ĐẠT chuẩn (ii) nhờ
  q6+q7 (có ngã rẽ q3); W1' chuỗi ≤0,0315 dB GÃY ở run4 (0,0317).
  Yên #126: 1 lượt hợp lệ (attempt2) — P3' 78 → 79 đề xuất. N2a lần 63
  HOLD UNMET 55/56 ×3.
- **Neo parent-260 (§14.2-260, agg 73.876 B / f824f6d9, ĐỢT SẠCH #41):**
  N2a lần 62 HOLD UNMET (55/56 ×3); P4-260 recon 2.875 field, 0 diff;
  mọi mean khớp P1 tới 4 chữ số; caveat (i)-260 (tone chỉ đối chiếu DJQ).
  N11b base n=78.
- **REBOOT #48 (#228→#229, ~20:33:44Z) TRƯỚC khi mở đợt 2m07s; /tmp wipe.**
  Boot #229 (btime 1796762024, boot_id 4ec0d965-0f3a-4310-a08e-741e07b49a77).
- **REBOOT #49 (#229→#230, ~21:47:43Z, btime 1796766463) GIỮA đợt** — P4
  phát hiện 21:53:27Z qua `uptime -s` + `uptime` (up 6 min lúc 21:53:45Z)
  + `/proc/stat` btime + /tmp chỉ còn file sau 21:48Z (wipe). Boot #229
  sống 4.439 s (20:33:44Z → 21:47:43Z). Xảy ra SAU D1 (GO 21:22:32Z),
  trong lúc P1 chạy A rep3: attempt 1 của A chết theo reboot; P1
  restart A rep3 lúc 21:48:58Z (log line 1). P2 pan a/b/c + render đo
  SAU reboot (21:50–21:54Z, boot #230). N2a + guards + P3 đo đều TRƯỚC
  reboot (boot #229) — không ảnh hưởng. /tmp wipe lần 2 trong đợt.
  Hệ quả: (m) #229 nay FINAL-eligible (boot đã chết — T2-262/parent phán;
  T2-261 đề xuất RAW=0); (m) #230 RAW. **Kiểm lại lúc đóng (P4, 22:30:01Z):
  `uname -r` = 7.0.0-56-generic; boot_id `6dba31e3-624d-478e-8c12-77e5b6860814`,
  btime 1796766463.** P2 xác minh 22:07:00Z + T4 §14 + T9-261 kiểm lại
  22:05:51Z — KHỚP từng số (REBOOT THẬT). P1 §8 + T4 §14: /tmp wipe lần 2
  trong đợt (P1 nói "lần 3" — P4 chỉ xác minh được 2 lần wipe theo reboot
  #48 + #49).
- **Kit P4-261:** copy kit 260→261 bằng sed; `n11b261-p4.py` viết mới
  (base final260 n=78 đã kiểm: n=78, sum 234.387, mean 3.005, median
  2.333, DAT 70/78); `means-261-p4.py` viết mới (đọc đủ rep1+rep2, 10
  run — ĐÓNG nợ 261); 5 script compare recon mới cho A3/B3/C2/D1/D2
  (từ `compare-261-p4-p1runC.mjs` + fix comb-seek/12-marker gate);
  `mae-fielddiff261-p4.py` viết mới; `tone261-p4.py` (RMS-window tự
  viết, không import analyze của P2); `decode-scan261.py` WINDOWS ĐÃ
  SỬA theo cửa thật 261 (bẫy sed epoch — P3-261 §14 cũng ghi; P4 tự
  phát hiện + sửa 21:37:39Z, kiểm lại bằng `date -d` từng biên).
  `reverseAudio.ts` md5 `3130b485e875bfe2b644b21933a91657`,
  `reverseAudioWiring.ts` `af64718cf2e1b63fa6cc56ae701da7f0` — KHÔNG ĐỔI
  so với 260.

## §1. N2a lần 63 — HOLD UNMET, 55/56 ×3 (giống hệt 260)

- run1: generatedAt 20:42:52.366Z, 55/56, noted 11, md5
  `a1c8625762d349f4cc4efd142814ed56`, 101.919 B. Chạy trên boot #229, trước S1.
- run2: attempt1 ABORTED 20:45:33Z (gate kill process group -21036,
  rc=143, 0 survivors) khi cờ S1 xuất hiện; sau đó 20 attempt BLOCKED
  trong D1 → EXHAUSTED rc=3 lúc 21:04:37Z. Chạy thay thế attempt21 qua
  gate-run trực tiếp (wrapper từ chối tái dùng tên log attempt1, F-227-P4-6):
  generatedAt 21:26:57.465Z, 55/56, noted 11, md5
  `378f0ffbca1b32cfac5c830fb5d0dbfa`, 101.918 B, rc=1.
- run3: attempt18, generatedAt 21:23:41.436Z, 55/56, noted 11, md5
  `9513050d946c1feee56c0c8ea680f2fc`, 101.919 B, rc=1.
- Case fail giống hệt bit-for-bit trong cả 3 run và so với 260:
  `N2a-pitch-artifact-440`, worst_err_st 0.39800236722239146,
  worst_AM_depth 0.533859756390392 (> 0,35), worst_sideband_ratio
  0.16009137668798298. Chỉ khác nhau ở 4 thời gian decode wall-clock
  ffmpeg của N11b (run1: 0.886/2.549/3.384/4.133; run2:
  1.010/5.448/3.422/5.511; run3: 0.846/3.106/3.301/3.283; 260:
  0.791/5.586/4.196/5.487).
- **Kết luận: HOLD UNMET — chuỗi HOLD UNMET 62 → 63 (đề xuất, parent quyết).**
- **CAVEAT — ABORT-record gap (ghi trung thực):** bản ghi ABORT trong
  bộ nhớ của wrapper cho run2-attempt1 bị mất khi tiến trình run2 thoát
  rc=3; P4 flush thủ công 2 dòng terminal vào
  `parity261-runrun2-attempt1-stdout.log` lúc 21:24:17Z (gate CLEAN),
  timestamp cố định 21:24:17Z. Hệ quả: lần append đó ghi đè mtime của
  log (trước đó 20:45, trong S1 — thấy trong `ls -la` lúc 20:46:42Z:
  70.192 B @ 20:45) thành 21:24:17Z. Xem §3.2: file này CÓ ghi trong
  S1 (harness sống 20:45:29–20:45:33Z, 4 s sau khi S1 mở — race do gate
  poll 5 s; gate kill đúng thiết kế). Birth 20:42:57Z (trước S1) đứng.
  Bằng chứng mtime gốc đã mất — P4 không claim sạch 0 nếu không có
  caveat này.
- Extract: `scratch/n2a261-extract.txt` (1.197 B, gate 21:27:15Z CLEAN).

## §2. Đối chiếu P1 A/B/C/D 261 — MAE CHÍNH THỨC, 10 RUN (P4 = P1, hiệu 0,0000)

### §2.1. MAE chính thức — gộp 260+261 (cùng blur-half, cùng code sửa tracked=1 + RESEED=4 + raw-wait settle; KHÔNG pooled gộp arm)

Means P4 tính lại độc lập (`means-261-p4.py`, đọc đủ rep1+rep2, 10 run —
ĐÓNG nợ 261) — **mọi số khớp `means-261-p1.log` của P1** (từng rep,
từng arm pooled tới 4 chữ số, chênh lệch arm, FPS, settle, noise-control).
P1 LIMITS đã nộp: 14.483 B / md5 `25b14dbf`, `.done` 22:04:24Z
(`docs/PHASE9_ROUND261_P1_LIMITS.md`).

| Arm | n | stab10 (mean / sd / khoảng) | stab9v | bal | Từng rep stab10 | Lệch max giữa rep |
|---|---|---|---|---|---|---|
| A time-33 | 9 | **19,1451** / 2,05 / 15,48–21,90 | 18,08 | 17,65 | 17,65 / 18,97 / **20,81** | 3,17 |
| B frame-2 | 9 | **19,5178** / 3,73 / 15,06–27,83 | **17,03** | 18,90 | 18,84 / 21,66 / **18,05** | 3,60 |
| C off | 6 | **18,8431** / 3,72 / 12,60–23,01 | 17,73 | 16,63 | 16,00 / **21,69** | **5,69** |
| D frame-1 | 6 | **20,5541** / 3,66 / 15,99–24,97 | 20,72 | 19,02 | 20,92 / 20,19 | **0,72** |

Chênh lệch stab10: B−A +0,37; C−A −0,30; C−B −0,67; D−B +1,04; D−C +1,71;
D−A +1,41. stab9v: D−B +3,69. **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất
stab10 C 18,84; tốt nhất stab9v B 17,03).
- **Arm D mới (frame-1, stride=1): GIẢ THUYẾT BỊ BÁC BỎ** (P4 đồng ý với
  P1 §2): D stab10 pooled 20,55 tệ hơn B 19,52 đúng +1,04; stab9v tệ hơn
  +3,69. D lặp lại tốt nhất (2 rep lệch 0,72) nhưng ở mức tệ ổn định.
- **Rep C thứ 2 KHÔNG khẳng định C 16,00:** C rep2 = 21,69 (vs rep1
  16,00, lệch 5,69). C pooled 18,84 vẫn tốt nhất stab10 nhưng phương sai
  lớn (sd 3,72) — 16,00 ở 260 có thể là rep may mắn.
- **Noise-control:** các slot xác định spread **0,00 ở mọi nhóm**
  (static720/stab10 = 2,29; noisy720/d05 = 5,25; noisy1080/d05 = 4,81;
  interlaced720/deint0 = 2,40; comb720/deint-d05 = 6,00; comb seek1/2/3 =
  5,71/6,00/6,22 — P4 kiểm thêm 3 slot seek, spread 0,00) — pipeline đo ổn
  định; chênh lệch arm là thật. Slot `none` vẫn BÁC BỎ làm noise-control
  (spread tới 15,89 ở 260 rep2; 261 rep2: C 2,26 / D 12,43, spread 10,18).

### §2.2. Đối chiếu recon — P4 tính lại độc lập từ .rgb thô

- Copy 5 dir run mới của P1 vào kit P4 (`headed-parity-p1runA3`,
  `-p1runB3`, `-p1runC2`, `-p1runD1`, `-p1runD2`) — kiểm `comm` md5 lúc
  copy: **5/5 diff-lines = 0** (52 file mỗi dir; copy 21:49:37Z C2/D1/D2,
  21:55:37Z A3, 22:07:25Z B3; gate CLEAN trước mỗi lần copy). Kiểm lại
  lúc đóng (22:09Z, so danh sách file + md5 từng file): **5/5 dir —
  toàn bộ 52 file P1 có mặt + md5-identical; file thừa duy nhất trong
  mỗi copy là results JSON recon của P4** (temp PNG đã dọn). Lưu ý: lần
  kiểm lại đầu bằng `comm` + `sort -k2` cho số diff giả (1/5/5/1/3) kèm
  lỗi "file is not in sorted order" — P4 kiểm lại bằng so danh sách file
  + md5 từng file (awk) mới là kết quả đứng.
- Chạy 5 script compare recon (rc=0 mỗi script, gate CLEAN trước mỗi lần
  chạy): C2 21:50:06Z, D1 21:50:55Z, D2 21:51:44Z, A3 21:55:40Z,
  B3 22:07:27Z — tái hiện compare từ probe JSON + 23 file `.rgb` +
  render tham chiếu 245 (BT.709).
- **Field-diff P1 vs P4: 5.500 field, 0 diff, 0 hook-diff** (10/10 run ×
  550 field = 25 hàng × 22 field [24 key/row trừ slot+hook]; hook 6
  sub-field/row so riêng, 0 diff). Gồm 5 run 260 chạy lại (2.750 field)
  + 5 run mới 261 (2.750 field).
  Lưu ý đếm: P4-260 ghi "575 field/run" vì đếm hook là 1 field; P4-261
  đếm 550 field/run + hook riêng (6 sub-field × 25 hàng = 150 giá trị/
  run, 0 diff) — tổng giá trị so sánh mỗi run là 700, đều khớp.
- Seek-compare **5,7087 / 5,9985 / 6,2161 trong CẢ 5 run 261,
  byte-identical với 259/260** (P4 đọc trực tiếp từ 5 file
  compare-261-p1-seek*.json; file A3 tên `compare-261-p1-seek-results.json`
  không có infix `-runA`).

### §2.3. FPS / settle / validity / gap −3 (P4 đếm lại từ log + probe JSON gốc)

- **FPS sạch đợt 261: 1/5 run (B rep3, stab/off 0,85×) — KHÔNG ĐẠT < 1,00×.**
  Gộp 260+261: 3 run sạch, mean **0,95×**. Chi tiết (off/stab10/bal):
  C rep2 4,98/4,73/1,13 SẬP; D rep1 3,66/2,12/0,90 SẬP; D rep2 8,27/5,70/4,89
  SẬP; A rep3 6,64/2,80/4,29 SẬP; B rep3 26,70/22,77/13,79 SẠCH 0,85×.
  P4 đọc FPS từ `run-{R}-rep{N}.log` (1 log 1 rep — đúng quy ước mới 261),
  khớp từng số với `means-261-p1.log`.
- **Validity: 23/23 valid mọi run** (P4 đếm cả 23 snap/run từ probe JSON,
  không chỉ 16 played). Attempt-2: C rep2 0 slot; D rep1 2 slot
  (`shaky720/bal-t1`, `shaky1080/bal`); D rep2 1 slot (`shaky1080/bal`);
  A rep3 1 slot (`shaky1080/bal`); B rep3 0 slot — KHỚP P1 §5
  (attemptsHistogram 23×1 / 21×1+2×2 / 22×1+1×2 / 22×1+1×2 / 23×1).
- **Settle** (attempt được chọn, 16 snapshot played/run; budget=0,
  unknown=0 mọi run): C rep2 exact=1/stable=15, overshoot mean 0,206;
  D rep1 exact=2/stable=14, overshoot **0,352** (tệ nhất); D rep2 exact=4/
  stable=12, 0,140; A rep3 exact=3/stable=13, 0,169; B rep3 exact=5/stable=11,
  **0,094** — KHỚP từng số với P1 §5 + means log.
- **Gap −3: đúng 1** trong toàn bộ 5 log (P4 quét mọi reseed entry:
  tổng 132 entry; chỉ 1 có gap −3 — B rep3 slot static720/stab10@2,
  playId 15→16, frameIdx 145 vs prevFrameIdx 148 — KHỚP P1 §5). Không có
  gap −4 nào. trajReseeds=0 ở mọi attempt được chọn có trajN>0 (15/16
  played/run; 1 dòng `trajReseeds=null` là slot `shaky720/none` không có
  quỹ đạo — đúng thiết kế, không phải reseed).

## §3. Guards + DECODE/W1 + đối chiếu P3-261 (17/17)

### §3.1. Guards — TẤT CẢ XANH (21:27–21:33Z, gate CLEAN, boot #229)

- Fail-stop rc=3 (F-240-P4-1 đứng; `failstop261-test.log`).
- tsc-fromroot rc=0 (log = gate lines, không lỗi tsc), tsc-appsweb rc=0
  (`apps/web/tsconfig.json` có `"noEmit": true` nên tsc chỉ đọc).
- playfalse mock rc=0: "VERDICT: FIX (A) ĐÃ KIỂM CHỨNG"; playfalse A/B
  rc=0: "P4-AB: PASS".
- parity-test rc=0: PASS 40 tests (log 6.228 B).
- wide-rederive rc=0: KẾT HỢP 20/20 | band 20/20 | WIDE 20/20 (source
  fallback round206-p1 chrome JSON — chưa có chrome JSON round261-p1 lúc
  chạy, giống 260).
- **vite build KHÔNG chạy (cố ý):** `wait-batch261.sh` có bước vite,
  nhưng rebuild sẽ viết lại `apps/web/dist/` trong lúc P1/P2/T8 đo
  bundle. Dist vẫn giữ bundle 260 `index-kGV2iAMw.js` (md5 `ca7c2bf1`);
  P1-261 chưa flip lúc kiểm. Ghi rõ thiếu sót + lý do tại đây.

### §3.2. Cửa DECODE thật 261 + quét của P4

- S1 **[20:45:29Z, 20:49:08Z]**, G1 **[20:49:08Z, 20:49:18Z]** 10 s,
  D1 **[20:49:18Z, 21:22:32Z]** (driver 5/5 OK att1, marker GO
  21:22:32Z, boot 229, không reboot giữa đợt — theo P3-261 §13 + P4
  kiểm độc lập từ `decode-scan261.py` + `driver-261.log`).
- **Bẫy đã sửa:** `decode-scan261.py` copy bằng sed mang WINDOWS cũ
  (S1 [02:47:02Z, 02:50:28Z]...) — P4 sửa tay theo cửa thật 261 TRƯỚC
  khi quét (gate CLEAN 21:37:39Z ngay sau sửa; lần kiểm trước 21:36:42Z;
  không có cửa nào ở giữa — ghi rõ lapse thủ tục). Nợ 262: kiểm WINDOWS
  từ decode-scan của P3 TRƯỚC khi chạy quét (đừng tin bản sed-copy).
- **Quét đầy đủ** (`decode-scan261.py`, gate 21:37:44Z CLEAN, 395.112
  file: hidden_files 236.021 + repo-1 159.091; dump
  `scratch/birth-scan261-all.txt`): ngoài P3/P4 — S1: mtime 22 file,
  birth 24 file, **hợp (union) 28 file**: T56 13 + P1 8 + T5 4 + T7 1 +
  P2 2 (P4 đếm độc lập từ dump — KHỚP P3-261 §13.2: 28 ngoài P3 + 3
  file P3 = 31); G1: 0 file; D1: 0 file. dist/ mtime trong S1+D1: 0 file.
  repo-1: 1 file trong S1 (T7 LIMITS, birth 20:45:57Z). Đề xuất DECODE
  121 → 126 (5 F) của P3 được corroborate — parent/T10 phán.
- **P4 tự kiểm** (`decode261-self-out.txt`, gate 21:41:27Z CLEAN): 74 file
  P4, 0 file có birth/mtime trong S1/G1/D1 **theo timestamp hiện tại** —
  NHƯNG với caveat §1: `parity261-runrun2-attempt1-stdout.log` CÓ mtime
  20:45 (trong S1) trước khi P4 flush ABORT lúc 21:24:17Z ghi đè mtime;
  birth 20:42:57Z (trước S1) đứng; harness sống 20:45:29–20:45:33Z
  (4 s sau S1 mở) và stdout của nó chảy vào log này; gate kill đúng
  thiết kế. P4 tự báo 1 file có ghi trong S1 (gate-race), không claim
  sạch 0 nếu không có caveat. **Chạy lại lúc đóng** (`decode261-self-out.txt`,
  gate 22:11:57Z CLEAN): 371 file P4 (bao cả dir copy headed-parity + repo
  scripts), 0 file có birth/mtime trong S1/G1/D1 theo timestamp hiện tại
  — caveat §1 vẫn áp dụng cho file flush ABORT.
- **W1 (cửa của T4-261, lấy từ `scan-windows-261-w1.py` của T4; T4 LIMITS
  đã nộp 22:49:56Z — xem §3.2b):** W1-1 attempt1 **[22:25:29Z,
  22:29:04Z]** (rc=0, exit 0, 20/20 — KHÔNG HỢP LỆ, class B VI PHẠM B5,
  RAM min 457 MB < 500 MB); W1-2 attempt2 **[22:29:30Z, 22:33:04Z]**
  (rc=0, exit 0, 20/20, class B ĐẠT 5/5 — LƯỢT HỢP LỆ).
  Quét của T4 (`scan-windows-261-w1-out.txt`, 22:38Z): W1-1 có 1 file
  mtime ngoài T4 (`round261-t9/b2-spikes.log` — T9, mtime 22:27:00.701Z,
  daemon b2watch append trong cửa) → **F-261-T4-1 MỚI** (parent phán mức
  độ); W1-2 có 0 file mtime ngoài T4; repo-1 mtime 0 cả hai cửa.
  **P4 tự kiểm** (`w1-self261-out.txt`, gate 22:40:47Z CLEAN): 374 file P4,
  **0 file có birth/mtime trong W1-1/W1-2** — P4 SẠCH trong cả hai cửa W1.
  P4 cũng KHÔNG ghi gì trong hai cửa W1 (lần ghi cuối trước W1-1 là sửa
  draft ~22:20Z; lần kiểm gate 22:31:39Z trong W1-2 đã BLOCKED đúng luật
  và P4 dừng, không ghi; lần ghi tiếp theo sau khi gate CLEAR 22:40:19Z).
- **W1-1/W1-2 và reboot #49:** cả hai cửa W1 đều SAU reboot #49, trên boot
  #230. T4 poller: attempt2 chạy xong 22:33:27Z ("LUOT HOP LE, thoat
  poller"). T8 O8 chạy trên #230 22:12:03–22:14:54Z — KẾT THÚC TRƯỚC W1-1,
  không giao (T4 §7.3).

### §3.2b. T4-261 đã nộp (22:49:56Z) — Yên #126 / P3' / sổ đề xuất / DECODE xác minh lần 2

- **Yên #126: 1 LƯỢT HỢP LỆ — attempt2-6dba31e3** (poll #138, 22:29:29Z;
  load1 0,89, RAMavail 1.988 MB; tickCost median 46,0 ms; RAM_min 1.046 MB;
  0 mẫu < 500 / < 1.024 MB). attempt1 KHÔNG hợp lệ (B5, RAM min 457 MB).
  Đề xuất: chuỗi lượt hợp lệ 1 → 2; chuỗi 0-valid GIỮ 0; **P3' 78 → 79**.
- **Sổ đề xuất 216/219 → 217/220 distinct, occ 337/356 → 341/360,
  valid_rounds_p3 75 → 76.** Seq mới [451] (172, 358, 407 đã có).
  Median chain: verified_core n 73 → 74, mean 48,1918 → 48,1622, min 39,0,
  max 60,0, over60 0; claimed 79; gap GIỮ 5.
- **DECODE-261 — T4 xác minh độc lập 2 lần (21:50–21:55Z), KHỚP P3 về nhóm
  mọi cửa:** S1 P3 31 file / T4 mtime 16 + birth 20 (chênh T56: 8 file T56
  bị rebuild sau #49, birth+mtime mới 21:50:01–21:50:23Z nên quét T4
  sau #49 không thấy trong S1 — nhóm không đổi, tổng F không đổi);
  G1 P3 4 file / T4 1 file (chênh 3 file P3 ở biên b 20:49:18Z do khoảng
  đóng [a,b] của P3 vs mở [a,b) của T4 — nhóm khớp, toàn P3); D1 P3 17 /
  T4 mtime 16 + birth 16, union 17 — toàn P3, 0 nhóm mới (lần đầu D1 không
  có file ngoài P3). repo-1: 0 file trong S1/D1 theo cả 3 lần quét.
  **Đề xuất DECODE 121 → 126 (5 F)** — parent/T10 phán.
- **(A) ĐẠT, chuỗi 2 → 3 (đề xuất); sampler BẬT, chuỗi 0 → 1 (đề xuất).**
  POSTBOOT: #227 PASS FINAL; #228 UNDETERMINED; #229 PASS FINAL;
  #230 PASS chưa FINAL (T56-261). (m) #228 = 1 đề xuất FINAL;
  #229 RAW = 0; Replay #227 FULL đề xuất FINAL (chuỗi 3 → 4);
  ENOSPC #226 + #227 UNDETERMINED đề xuất FINAL (chuỗi 128 → 130);
  pin #227/#229 KHÔNG GHIM; CA #93 CHƯA PHÁN; F-218 44 → 45
  (case #45 = ec9fe94c); (c2) GIỮ 11; STALE GIỮ 24; Marker 151 → 152
  (chỉ +#229); O8 FULL PASS chuỗi 10 → 11 (T8-261).
- T4 §8 ghi "P4-261 CHƯA NỘP lúc T4 đóng (kiểm lần cuối 22:39Z)" — đúng
  lúc đó; P4 nộp sau (LIMITS này).

### §3.3. Đối chiếu P3-261 — 17/17 mục (P4 đếm độc lập từ JSON gốc)

| # | Mục | P3-261 claim | P4-261 đếm lại | Kết luận |
|---|-----|--------------|---------------|----------|
| 1 | Records driver | 24.296 (long 5.492 / a 4.715 / b 4.748 / c 4.621 / d 4.720) | 24.296 (y hệt) | KHỚP |
| 2 | Records smoke / tổng | 2.101 / 26.397 | 2.101 / 26.397 | KHỚP |
| 3 | playOk Δ toàn-pass | driver 1.286 / smoke 111 | driver 1.286 / smoke 111 | KHỚP |
| 4 | playOk Δ ph1-only | driver 907 / smoke 40 | driver 907 / smoke 40 | KHỚP |
| 5 | loopAhead Scheduled | driver 1.779 / smoke 153 | driver 1.779 / smoke 153 | KHỚP |
| 6 | loopAhead Adopted | driver 493 / smoke 42 | driver 493 / smoke 42 | KHỚP |
| 7 | holdLoopRestart | driver 0 / smoke 0 | driver 0 / smoke 0 | KHỚP |
| 8 | Clamp toàn-pass | driver 25 bước Δ28 / smoke 2 bước Δ2 | driver 25 bước Δ28 / smoke 2 bước Δ2 | KHỚP |
| 9 | Clamp phân loại | 25 (iii) + 0 (i) + 0 KHAC | 27/27 record (iii) (clamp-scan byte-identical với P3) | KHỚP |
| 10 | Clamp ph1-only | driver "17 bước, Δ17" | **14 bước, Δ17** (a 5/Δ7, b 5/Δ5, c 1/Δ1, d 3/Δ4, long 0/Δ0) | **LỆCH — ĐÍNH CHÍNH** |
| 11 | Replay ph≤270,6 | driver 0 / smoke 0 | 0 / 0 | KHỚP |
| 12 | (A) RMS=0 + tiếng đầu + chuỗi ≥3 | 0 mẫu mọi pass; tiếng đầu long 307/a 189/b 163/c 169/d 193/smoke 369; 0 chuỗi ≥3 | 0 mẫu; tiếng đầu y hệt; (B) chuoi>=3=0 cả 6 pass | KHỚP |
| 13 | playFalse | 0 driver; smoke ph2 = 1 (idx 460, ph 300,3) | 0 driver; smoke ph2 = 1 (idx 460, t 97139.8, ph 300.3) | KHỚP |
| 14 | PFR | 0/339 (lũy kế 333+6) | 0 record `pfr` trong cả 6 JSON; 333+6=339 | KHỚP |
| 15 | recCount quirk | long len−1, a len−1, b len, c len−1, d len, smoke len−1 | long 5491/5492, a 4714/4715, b 4748/4748, c 4620/4621, d 4720/4720, smoke 2100/2101 | KHỚP |
| 16 | J live / J15 / N11b | J live 38/38, 0 trượt; J15 0/1.519 biên 0,318 s; N11b n 78→80 median 2,333→2,359 mean 3,005→3,038 DAT 72/80 | J live 38/38 (14+5+6+7+6); drule261.py chạy lại IDENTICAL với P3; n11b261-p4.py: n=80 total 243.017 mean 3.038 median 2.359 DAT 72/80 | KHỚP |
| 17 | Flush / demux / re-decode / drift / sampler | flush ph1 25/43, mọi pha 32/59; demux 5 mới → pool 71→76; re-decode 4/5 nhanh → 164/215; drift 118/894/875; sampler CHẠY (14/21=66,7%) | flush ph1 driver 25/43 (kể smoke 27/45), mọi pha 32/59 (kể smoke 38/65); demux 5 sự kiện khớp final261; re-decode long −3363/a −830/b −430/c +1116/d −267; drift cụm 118 (40+6+30+14+28), kept 875, thô 894 = kept+19 lag-loại; SAMPLER261-ON tồn tại (21:05:01Z), conc261-b/c/d.log 49 dòng (48 mẫu + header) | KHỚP |

- **Đính chính duy nhất (§3.3 #10):** P3-261 §1/§10.6 ghi clamp ph1-only
  driver "17 bước, Δ17" — SAI ở "bước": tổng record ph1 = 5+5+1+3+0 =
  **14 bước**, Δ = 7+5+1+4+0 = 17. P3 dùng "bước" = Δ ở dòng này, mâu
  thuẫn với dòng toàn-pass ("25 bước, Δ28" — "bước" = record). Đúng:
  **ph1-only driver 14 bước (record), Δ17**. Phân rã theo pass của P3
  (a 5/Δ7, b 5/Δ5, c 1/Δ1, d 3/Δ4, long 0/Δ0) đúng — chỉ tổng "17 bước"
  sai. P4 đề nghị parent/T10 sửa thành 14 bước Δ17 trong aggregate.
- **Bổ sung P3 đã xác minh:** final261.py của P3 chạy lại bởi P4
  (`final261-p4-rerun-out.txt`) — **byte-identical** với
  `final261-out.txt` của P3 (J15/J12/N11b/flush/demux/re-decode/(A)/vot
  — 1 lần chạy duy nhất). r2p261-p4 cho 562/6 và 694/25 là do pool cũ
  (1.331 rebuild, round 208–240) — KHÔNG phải lỗi; drule re-run mới là
  kiểm chứng J15 có thẩm quyền. Drift clusters JSON byte-identical cả
  5 pass. Analyze output per-section identical (chỉ khác thứ tự file).
  J12 phân biệt thật 25 → 26 (case mới 261-long #5, decode 13,782 s)
  — trong final261 re-run identical. DECODE proposal 121 → 126 (5 F)
  được corroborate bởi quét độc lập của P4 (§3.2) — parent phán.
- **N11b chi tiết (P4 tự tính):** base78 n=78 total 234.387 mean 3.005
  median 2.333 DAT 70/78. Điểm mới: a 4.545 TÍNH (loadPreClick 0.17),
  b 3.917 KHÔNG (1.35), c 4.116 KHÔNG (2.63), d 4.085 TÍNH (0.49); long
  11.178 KHÔNG eligible (7.31). **Kết quả: n=80, total 243.017, mean
  3.038, median 2.359, DAT 72/80** — identical với P3 `final261-out.txt`.
- **(A) ĐẠT (đề xuất chuỗi 2 → 3, parent quyết):** 0 mẫu RMS=0 mọi pass,
  lần thứ 3 liên tiếp về 0. Drift TỆ HƠN NHIỀU (118/894/875 vs 68/683/682
  — chuỗi cải thiện GIỮ 0). Sampler v2 CHẠY lại lần đầu kể từ 256
  (early-rate 14/21 = 66,7% > 15%; P4 đếm lại 14/21: long 14/15 + a 0/6).

## §4. Đối chiếu tone P2-261 — ĐẦY ĐỦ (P2 LIMITS 38.483 B / md5 `4bbf8924`, `.done` 22:24:05Z)

### §4.1. Tone kGV2iAMw (bundle cuối, đo 21:50–21:54Z trên boot #230) — P4 ĐẾM LẠI ĐẦY ĐỦ

- Script: `tone261-p4.py` (RMS-window tự viết, không import analyze261.py
  của P2; gate 21:54:42Z CLEAN). Nguồn: `pan261{a-d}-results.json`
  (bundleName `index-kGV2iAMw.js`, md5 `ca7c2bf1...` cả 4 pass) +
  `render261-results.json`.
- **TONE (ngoài cửa sổ đầu): 0/56 vượt 0,055 dB — ĐẠT.** Max 0.051790 dB
  (pass a, stereo-wav-steps, pan −0,5, +0,051790). Top-5: a wav −0,5
  +0,051790; b mp3 −0,5 +0,049216; a mp3 −0,5 +0,046859; c mp3 −0,5
  +0,045292; d mp3 −0,5 +0,044522. Gồm cửa sổ đầu: 0/64, max như trên.
  Biên chỉ còn 0,0032 dB so với ngưỡng 0,055 (260: max 0,050639, biên
  0,0044) — tone đang sát ngưỡng dần.
- **VID (ngoài cửa sổ đầu): 0/28 vượt 0,12 dB — ĐẠT.** Max 0.076484 dB
  (pass c, vid-mp4-steps-long, pan −0,5, −0,076484). Top-5: c −0,5
  −0,076484; b +0,5 −0,065107; b +0,0 +0,050453; a +0,0 −0,047424;
  c +0,0 +0,042598. Gồm cửa sổ đầu: 0/32, max như trên. VID max tăng
  rõ so với 260 (0,050953 → 0,076484) nhưng vẫn dưới 0,12 với biên
  0,0435 dB.
- **Cửa sổ đầu vid (ngưỡng chuỗi 0,05 dB): 4/4 SẠCH** — a +0,008904 /
  b −0,029207 / c +0,026270 / d −0,013176 (dL; dR None). Max |dL| 0,029207
  (pass b). **Chuỗi cửa sổ đầu vid: P2 đề xuất GIỮ 1 (không tính bản 4/4
  này)** vì 0/4 pass a–d yên (load1 ≤3,0 + warmup ≥300: a 3,35/243,
  b 2,59/244, c 10,06/260, d 9,45/289 — P4 kiểm lại load1/warmup từ JSON
  gốc, KHỚP P2). Tiền lệ 258/259: bản đo khi máy tải nặng không tính vào
  chuỗi. Parent phán (nếu tính thì 1 → 2).
- **Dropout sweep: THỰC [0,0,0,0]** (thô [1,1,0,0] — 1 mẫu trước first
  sound ở a/b, loại theo lệ F-217-P2-2). P2 analyze261 pass a cũng ghi
  dropout THỰC 0 / thô 1 — KHỚP.
- **Đối chiếu chéo với analyze261-results.txt của P2 (pass a):** P2 ghi
  tone max ngoài cửa sổ đầu 0,052 dB — P4: 0,051790 (pass a) ✓; vid max
  0,047 dB — P4: 0,047424 (pass a) ✓. [Đối chiếu đầy đủ 4 pass sau khi
  P2 nộp LIMITS §3.]
- **DJQ trong 261: KHÔNG TỒN TẠI.** Dist không flip trong đợt 261
  (kGV2iAMw từ build 20:41:37Z của P3 tới cuối đợt); bundle cũ
  DJQzwyP8 đã bị xóa khỏi dist/assets lúc 19:11:43Z đợt 260. P2-261
  không có set `-DJQ` (kit chỉ có `pan261{a-d}-results.json` kGV).
  "Cả kGV lẫn DJQ" ở brief 261 thực tế chỉ còn kGV — số DJQ trích được
  là số 260 (xem §4.2). P4 ghi rõ thay vì bịa set DJQ-261.

### §4.2. Caveat (i)-260 — ĐÓNG (P4 kiểm lại kGV-260 bằng tone260-p4.py)

- Chạy `tone260-p4.py` trên `pan260{a-d}-results.json` +
  `render260-results.json` (gate 21:54:49Z CLEAN), output
  `tone260-p4-kgv-out.txt`:
  - TONE 0/56, max **0,050639 dB** (pass c, mp3, pan −0,5, dR +0,050639)
    — KHỚP TỪNG SỐ với P2-260 LIMITS §3.1 (kênh R xác minh riêng).
  - VID 0/28, max **0,050953 dB** (pass d, pan 0, dL −0,050953) —
    KHỚP TỪNG SỐ với P2-260 ("pass d, +0,0 L").
  - Cửa sổ đầu vid 4/4: a −0,016002 / b −0,013760 / c +0,012324 /
    d −0,012314 — KHỚP TỪNG SỐ tới 6 chữ số thập phân.
  - Dropout THỰC [0,0,0,0].
- **Caveat (i)-260 ĐÃ ĐÓNG:** cả hai bundle 260 (DJQ đã đối chiếu ở 260,
  kGV đối chiếu nay) đều khớp P2 từng số. Nợ tone 260 không còn.

### §4.3. Đồng hồ (ii) — P4 ĐẾM LẠI TỪ JSON GỐC, KHỚP P2 TỪNG SỐ (phán FINAL chờ parent — có ngã rẽ q3)

- P4 tính lại ctMax/wall từng case từ `pan261{a-d}-results.json` +
  `pan261q{1-7}-results.json` (ctMax = max(ct), wall = t cuối; in 4 chữ số):
  a 0,6289/0,6354/0,6413/0,5351 → 0/4; b 0,5911/0,4985/0,7143/0,5308 → 0/4;
  c 0,7612/0,8544/0,8048/0,6163 → 0/4; d 0,6725/0,7913/0,8790/0,9183 → 1/4
  (chỉ vid-mp4-steps-long ĐẠT). **a–d: 1/16 case ≥0,90×** — KHỚP TỪNG SỐ với
  `clock261-results.txt` của P2 (ctMax/wall/frames y hệt cả 16 ô).
- q1–q7 (P4 tự tính 4 chữ số, đối chiếu `clock261-results.txt` của P2):
  q1 0,6853/0,7332/0,8410/0,8943 → 0/4; q2 0,7248/0,7161/0,6773/0,9362 → 1/4;
  q3 0,9057/0,9406/0,9245/0,6157 → 3/4; q4 0,6850/0,6700/0,7926/0,8311 → 0/4;
  q5 0,9094/0,8931/0,8976/0,9259 → **2/4** (sweep 0,8976 < 0,90 — P4 đã kiểm
  4 chữ số, không phải lỗi làm tròn; bản draft trước ghi 3/4 là SAI của P4,
  P2 ghi đúng 2/4); q6 1,0057/1,0050/0,9999/0,9866 → 4/4;
  q7 0,9864/0,9929/0,9974/0,9916 → 4/4. **q1–q7: 14/28. Tổng a–d+q: 15/44**
  (260: 39/44 — thấp nhất kể từ khi đo theo chuẩn (ii)).
  Load1/warmup từng pass (P4 đọc từ JSON, KHỚP P2): a 3,35/243; b 2,59/244;
  c 10,06/260; d 9,45/289; q1 6,07/241; q2 6,27/274; q3 3,26/345;
  q4 2,08/289; q5 1,24/226; q6 1,01/361; q7 1,35/355.
- **Verdict (ii):** 2 pass yên đầu theo luật chữ (load1 ≤3,0 + warmup ≥300)
  là **q6 (4/4) + q7 (4/4) → ĐẠT** — P2 đề xuất chuỗi 1 → 2. P4 xác minh
  số liệu đúng; phán FINAL thuộc parent. **Ngã rẽ q3:** q3 warmup 345
  (≥300) nhưng load1 3,26 (vượt 0,26) — nếu parent tính q3 là yên (chỉ
  warmup) thì 2 pass yên đầu là q3 (3/4) + q6 (4/4) → KHÔNG ĐẠT; đọc
  theo q-only cũng KHÔNG ĐẠT (q1 0/4 + q2 1/4). P4 ghi cả hai cách đọc
  như P2, không phán thay.
- Mẫu đứng: đồng hồ đúng khi warmup dài (q6/q7 warmup 361/355 → 4/4;
  q3 warmup 345 → 3/4) — nhất quán 258/259/260. 2 pass đầu a+b KHÔNG ĐẠT
  (0/4 + 0/4) — hồi quy nặng so với 260 (a 4/4 + b 4/4 ĐẠT).

### §4.4. Volkey v2 / kfvol W1' — P4 ĐẾM LẠI ĐẦY ĐỦ TỪ DỮ LIỆU THÔ

- **Volkey v2 (verdict duy nhất 261; v1 BỎ theo (i)-260):** P4 viết
  `volkey261-p4.py` (lưới ct đều 10 ms, nội suy tuyến tính biên độ —
  không import `volkey261-analyze.py` của P2) chạy trên
  `volkey261-preview-run{1-8}.json` + render WAV `out/rvk261.wav`.
  Max |Δ| NGOÀI cửa sổ đầu (win [1,8)) từng run — **KHỚP P2 tới 0,001 dB
  cả 8 run:** run1 0,1631 (P2: 0,163); run2 0,1438 (0,144); run3 0,1633
  (0,163); run4 0,1603 (0,160); run5 0,1601 (0,160); run6 0,1617 (0,162);
  run7 0,1444 (0,144); run8 0,1603 (0,160). Max GỒM cửa sổ đầu cũng khớp:
  0,782/0,692/1,079/0,726/0,792/1,060/1,021/1,085 dB.
  Max luôn ở window [1,2) kênh R (R-channel drift: −0,144…−0,163 dB) —
  cùng chữ ký 260. Chuỗi v2 max 0,159–0,163 dB của 260 KHÔNG giữ nguyên
  dạng: run2/run7 ở 0,144 dB (thấp hơn), 6 run còn lại 0,160–0,163 dB.
  Chỉ 8 run volkey ở 261 (260: 11 run) — [P2 xác nhận số run headline
  trong LIMITS của họ.]
- **Kfvol237 / W1':** P4 tính lại độc lập từ WAV render
  (`out/kfvol237.wav`, đọc bằng python `wave`) + samples preview thô
  (`kfvol261-xcheck-results-run{1-4}.json`).
  Render: [0,2,0,8) L −23,5972/R −23,5689 (P2: −23,597/−23,569);
  [0,4,0,8) L −23,5891/R −23,5444 (P2: −23,589/−23,544);
  [0,2,0,4) L −23,6133/R −23,6183 (P2: −23,613/−23,618) — khớp tới 0,0004 dB.
  Parity v1 (RMS trực tiếp mẫu trong cửa sổ) 5 cửa sổ × 2 kênh — **KHỚP
  P2 CHÍNH XÁC tới 4 chữ số cả 4 run** (kể cả n mẫu từng cửa sổ):
  run1 max 0,0465 (W1 −0,0177/−0,0465 n=36); run2 max 0,0430 (W1
  −0,0137/−0,0430 n=36); run3 max 0,0682 (W1 −0,0412/−0,0682 n=36);
  run4 max 0,0843 (W1 −0,0534/−0,0843 n=39). W2–W5 từng run cũng khớp
  hết (xem file tính lại của P4 — P4 không in lại toàn bộ ở đây).
  W1' [0,4,0,8) v2 + W1-head [0,2,0,4) v2 — **KHỚP P2 CHÍNH XÁC cả 4 run**
  (sau khi sửa lưới về đúng cell-center `(j+0,5)/100` như
  `kfvol261-xcheck-analyze.py` của P2): W1' run1 +0,0178/−0,0299; run2
  +0,0207/−0,0247; run3 +0,0196/−0,0229; run4 +0,0167/−0,0317. W1-head
  run1 −0,1244/−0,1158; run2 −0,0716/−0,0669; run3 −0,1699/−0,1661;
  run4 −0,1695/−0,1676. **Bài học lưới:** lần tính đầu của P4 dùng lưới
  cell-start (`t0+j*0,01`) cho W1' run4 ra −0,0323 (lệch 0,0006) và W1-head
  lệch tới 0,03 dB — sai do lưới, không phải do P2; lưới đúng là cell-center.
  Max |W1'| v2: 0,0299 / 0,0247 / 0,0229 / **0,0317** (run4 R) —
  **run4 vượt ngưỡng chuỗi 0,0315 dB (0,0002 dB) — chuỗi ≤0,0315 dB GÃY
  4 → 0 (P2 đề xuất, parent quyết).** W1-head dị thường −0,52 dB của 260
  KHÔNG lặp lại (max 0,1699 dB, run3).
- **Postfix — P4 đối chiếu từ JSON gốc + md5 file out (khớp P2 trừ 2 lỗi
  bảng audiomix, xem đính chính dưới):**
  - flat/nested byte-identical: wav `9247185e` cả hai; mp4 `6318429b` cả
    hai; bản ngắn wav `63f9fad3`, mp4 `999499c0` (P4 md5 trực tiếp file
    out/ — KHỚP P2). PSNR inf (identical). start_time flat/nested
    0,978/0,978. W1/W2/W3 aligned Δ 0,0000 dB (P4 đọc
    `measure261pf-ab-results.json`).
  - Ducking: M0 identical (0,0000 dB); M1 duck **−1,2185/−1,2381 dB**
    (P4 tính từ `render261pf-duck-results.json`: M1 duck240 L −25,2974/
    R −25,3200 vs duck240off L −24,0790/R −24,0820 — KHỚP P2).
  - 1-clip: grid RMS −21,06…−21,08 dBFS ổn định tới 5,5 s; [5,50,5,75)
    −31,70/−31,76 dB (đuôi); câm từ 5,75 s (None từ 5,75) — KHỚP P2.
  - Preview đa-lá: max |Δ| aligned **0,0141 dB** (P4 đọc
    `preview261pf-results.json`: maxAbsDeltaAlignedDb = 0,014050...);
    legacy misaligned 2,9167 dB; warmup 343 frame — KHỚP P2.
- **ĐÍNH CHÍNH P2 §3.4 — bảng Audiomix 6-spec SAI 2 chỗ (P4 đo lại từ
  WAV gốc `postfix/out/r251-*.wav` + `render261-results.json` — hai nguồn
  khớp nhau từng số):**
  1. pm1 mono: P2 ghi **−30,13** — SAI, đúng là **−33,13** (−30,13 là mono
     của p0 — P2 chép nhầm).
  2. Hàng pm0.5: P2 ghi **L −35,48 / R −27,78 / LR +7,70** — SAI, đó là
     số của p0.5 (P2 copy-paste trùng hàng p0.5). Đúng cho pm0.5:
     **L −27,82 / R −35,48 / LR (R−L) −7,66**.
  Các hàng còn lại KHỚP: p0 L −27,11/R −27,13/LR −0,02; p0.5 L −35,48/
  R −27,78/LR +7,70; p1 R −27,12/mono −33,14; vid-p−0,5 L −33,84/
  R −41,56/LR −7,72 (LR của P2 = R−L, nhất quán cả bảng).
  **Nguồn gốc lỗi:** bảng này trong P2-260 LIMITS đã SAI Y HỆT (P4 kiểm
  trực tiếp §3.4-260 — cùng 2 giá trị sai) — lỗi copy kéo dài từ ≤260,
  không phải lỗi đo mới 261 (render byte-identical 251–261 nên số thật
  không đổi). P4 đề nghị parent/T10 sửa bảng audiomix trong aggregate
  (chỉ 2 giá trị pm1-mono + hàng pm0.5); các verdict tone/volkey không
  bị ảnh hưởng.
- **Lag-fit volkey (36–39 ms, P2 §3.2):** P4 CHƯA tính lại độc lập
  (chẩn đoán phụ, không phải verdict; cần carrier + gains + fit 121
  delta — P4 ghi rõ giới hạn này, không claim đã đối chiếu). Các số
  lag-fit 37/39/36/37/37/37/38/37 ms + residual 0,020/0,046/0,018/0,019/
  0,022/0,012/0,033/0,016 dB là số P2 báo, nhất quán với mẫu 36–39 ms
  các đợt 254–261.

## §5. Batch / bundle

- Bundle cuối: `index-kGV2iAMw.js`, md5 `ca7c2bf17554fec6459c0e052eff88ab`
  (P3 build 20:41:37Z; P1 KHÔNG rebuild dist trong S1/D1; cả 6 JSON P3
  bundleBefore = bundleAfter = kGV2iAMw; P2 pan a–d cùng bundle/md5).
  **Kiểm lại lúc đóng (P4, 22:08:59Z, gate CLEAN):** dist `apps/web/dist/`
  TỒN TẠI, chứa `index-kGV2iAMw.js` (1.812.403 B, md5 `ca7c2bf1...`,
  mtime 20:41:59.091657280Z) + css `index-Cx8dFzfR.css` + worker
  `gopTrialDecodeWorker62R4.worker-DqT3tSiI.js`; `index.html` trỏ đúng
  bundle; dist KHÔNG đổi kể từ build của P3 (P1 flip bundle theo từng run
  nhưng khôi phục về kGV cuối đợt; T4 §2 kiểm 21:07Z cũng thấy 3 file
  dist/assets/). Bundle cuối = bundle 260 — dist KHÔNG vào batch.
- Batch P4-261 (stage): LIMITS này + `.done` (xem §6). Không có file code
  mới của P4 (script chỉ trong kit hidden_files).
- LIMITS này: `docs/PHASE9_ROUND261_P4_LIMITS.md` (repo-1, text).
- KHÔNG stage binary. KHÔNG push. Batch chờ user push cùng các đợt 204–261.

## §6. Kit + gate log + nợ 262

- Gate CLEAR trước mọi lần ghi (check-gate261.sh — 6 marker DECODE/W1):
  20:40:23Z (n11b script), 21:24:17Z (flush ABORT), 21:27:15Z (n2a extract),
  21:33:55Z (n11b), 21:37:39Z (sửa decode-scan), 21:37:44Z (quét DECODE),
  21:41:27Z (self-check), 21:46:33Z (final261 re-run), 21:49:36Z (copy
  C2/D1/D2), 21:50:06Z (recon C2), 21:50:55Z (recon D1), 21:51:44Z (recon
  D2), 21:54:42Z (tone261), 21:54:49Z (tone260-kGV), 21:55:37Z (copy A3),
  21:55:40Z (recon A3), 21:57:02Z (draft), 22:07:25Z (copy B3),
  22:07:27Z (recon B3), 22:08:59Z (kiểm lại comm), 22:11:57Z (self-check
  chạy lại), 22:19:57Z (volkey261-p4), 22:20:21Z (ghi draft), 22:40:19Z
  (kiểm sau W1), 22:40:47Z (self-check W1), 22:49:56Z (kiểm T4 LIMITS) +
  lần kiểm trước khi ghi LIMITS cuối này (xem footer).
  **1 lần BLOCKED: 22:31:39Z (W1-2 đang mở — repo/hf/t4-W1-ACTIVE đều có) —
  P4 DỪNG, không ghi gì; gate CLEAR lại 22:40:19Z.** Tổng: 27 lần CLEAR,
  1 lần BLOCKED (đúng luật, 0 lần ghi trong cửa).
- LIMITS này: `docs/PHASE9_ROUND261_P4_LIMITS.md` (repo-1, text) +
  `.done` 0 B tạo SAU khi LIMITS chốt (xem footer). Paths file:
  `~/workspace/repo-1-push/paths-loop/phase9-round261-p4.txt`
  (NUL-delimited, chỉ file text — LIMITS + `.done`).
- **Nợ 262:** (1) base N11b trong final262.py GIỮ list n=80 (2 điểm mới
  261: a 4,545 / d 4,085 — kiểm median 2,359 / mean 3,038 KHỚP §10.3-261
  trước khi chạy); (2) decode-scan WINDOWS epoch — sửa tay theo cửa
  thật, đừng tin bản sed-copy (bẫy đã cắn P4-261 lúc 21:37Z); (3) watcher
  APPEND + khởi động trước driver (lệ đứng, P3-261 đã đóng nợ); (4) kiểm
  kit bằng `comm` trước khi chạy + kiểm LẠI sau reboot (nếu có); (5) kiểm
  đường dẫn Chrome trước smoke (chromium-1255 mất lần 5); (6) theo dõi
  đồng hồ (ii) hồi quy 1/16 + tone max sát ngưỡng 0,0518/0,055 + VID max
  tăng 0,0510 → 0,0765; (7) theo dõi (A) ở ph 290,533 + drift (chuỗi
  GIỮ 0 đợt thứ 2); (8) means-261-p4.py nay đọc đủ rep1+rep2 — giữ cho
  262 (đừng để sed-copy lùi lại bản chỉ đọc rep2).
- **REBOOT #49 — nợ quy trình:** reboot giữa đợt sau D1 (21:47:43Z) làm
  P1 restart A rep3; /tmp wipe lần 2. Mọi script đếm của P4 chạy sau
  reboot đều đọc từ đĩa bền (hidden_files) — không mất output. Bài học:
  sau reboot giữa đợt, kiểm lại (a) uptime/boot_id, (b) file nào của
  mình đang chạy dở thì chạy lại, (c) P1/P2 có restart attempt nào không
  (A rep3 attempt 1 chết — P1 xác nhận trong LIMITS của họ).

## §7. Reboot / addendum

- REBOOT #48 (~20:33:44Z, #228→#229, trước mở đợt 2m07s) + REBOOT #49
  (~21:47:43Z, #229→#230, giữa đợt sau D1 25 phút). Không reboot nào trong
  S1/G1/D1. **Boot #230 lúc đóng (P4 kiểm 22:30:01Z):** btime 1796766463,
  boot_id `6dba31e3-624d-478e-8c12-77e5b6860814`, `uname -r` 7.0.0-56-generic.
  REBOOT THẬT — P4 + P2 (§4) + T4 (§14) + T9-261 (§8) xác minh độc lập,
  KHỚP parent (22:05:02Z) từng số: #229 sống 4.439 s; /proc/1 start
  21:48:00.88Z (+17 s sau btime); journal chỉ 1 entry #230 (first
  21:48:01Z); /tmp wipe hoàn toàn; kernel 7.0.0-44 → 7.0.0-56.
- **Hậu quả #49 (đã xác minh):** P1 A rep3 attempt 1 chết giữa probe MAIN
  (chạy lại xong exit 0, 21:48:58–21:54:16Z); T4 poller #1–88 chết (resume
  21:48:59Z, poll #89+); T56 kit 8 file rebuild 21:50:01–21:50:23Z; T8
  O8-driver trên #229 chết; T9 5 daemon chết (relaunch 21:49:23Z).
  **0 attempt yên nào chết dở** (gate T4 chưa mở lần nào trên #229);
  0 run đo của P2 chết dở; N2a/guards/P3 đo xong trước #49.
- **P2 tự báo F-261-P2-1 (2 file trong S1: `wait261-p2.log` 20:45:44Z +
  `wait261-p2.sh` 20:46:01Z)** — P3 đã đếm trong 31 file S1, T4 đã đếm
  trong nhóm P2; P4 xác minh từ dump quét độc lập (§3.2). Parent/T10 phán
  số F. P2 đã sửa waiter thành stdout-only ngay sau đó (0 ghi file sau
  20:46:01Z trong S1). Bài học đứng: script wait/poll KHÔNG BAO GIỜ ghi
  file — chỉ stdout; kiểm gate TRƯỚC CẢ khi viết script.
- **T9 F-261-T4-1 (W1-1, xem §3.2):** `b2-spikes.log` mtime 22:27:00.701Z
  trong W1-1 — T4 phán MỚI, parent phán mức độ.
- **P4 tự báo 1 file trong S1 (gate-race, xem §1/§3.2):**
  `parity261-runrun2-attempt1-stdout.log` — harness sống 20:45:29–20:45:33Z
  (4 s sau S1 mở, poll gate 5 s); gate kill đúng thiết kế; birth
  20:42:57Z đứng; mtime gốc 20:45 đã bị flush ABORT 21:24:17Z ghi đè.
- **Tóm tắt đính chính P4-261 (đề nghị parent/T10 đưa vào aggregate):**
  (1) P3 clamp ph1-only driver: **14 bước, Δ17** (không phải "17 bước,
  Δ17"); (2) P2 bảng audiomix 6-spec: pm1 mono **−33,13** (không phải
  −30,13), hàng pm0.5 đúng là **L −27,82 / R −35,48 / LR −7,66** (không
  phải số p0.5 copy-paste) — lỗi copy kéo dài từ ≤260; (3) P4 draft q5
  3/4 là SAI của P4 — P2 đúng **2/4** (đã sửa trong bản chốt này).
  P1-261: **0 đính chính.** P2-261: 0 đính chính ở verdict tone/volkey/
  đồng hồ/postfix (chỉ 2 giá trị bảng audiomix). P3-261: 1 đính chính
  (clamp ph1-only). T4-261: P4 không đối chiếu sâu số T4 (Yên/P3'/sổ —
  ghi lại từ T4 LIMITS, parent/T10 phán); DECODE của T4 corroborate P3.
- **Đề xuất chuỗi cho parent (§14.2-261, TẤT CẢ CHƯA QUYẾT):** N2a HOLD
  UNMET 62 → 63; tone 0/56 chuỗi 15 → 16; cửa sổ đầu vid GIỮ 1 (nếu tính
  thì 1 → 2); volkey v2 8/8 (chuỗi max 0,159–0,163 dB giữ 6/8 run, run2/
  run7 0,144 dB); W1' chuỗi ≤0,0315 dB 4 → 0 (GÃY run4 0,0317);
  đồng hồ (ii) 1 → 2 (ngã rẽ q3: nếu tính q3 yên thì 1 → 0); (A) 2 → 3;
  sampler BẬT 0 → 1; DECODE 121 → 126 (5 F); P3' 78 → 79; Yên #126 chuỗi
  lượt hợp lệ 1 → 2; sổ đề xuất 217/220, occ 341/360, valid_rounds_p3 76;
  median chain n 74, mean 48,1622, gap GIỮ 5; Marker 151 → 152; STALE
  GIỮ 24; O8 FULL PASS 10 → 11; (m) #228 = 1 FINAL; (m) #229 RAW = 0;
  ENOSPC #226+#227 UNDETERMINED FINAL (chuỗi 128 → 130); Replay #227
  FULL FINAL (chuỗi 3 → 4); pin #227/#229 KHÔNG GHIM; CA #93 CHƯA PHÁN;
  F-218 44 → 45; (c2) GIỮ 11.

---
Footer P4-261: gate CLEAR 22:51:29Z trước khi ghi LIMITS cuối này (check-gate261.sh,
6 marker DECODE/W1 — DECODE absent, W1 absent x3); boot #230 (6dba31e3,
btime 1796766463, kernel 7.0.0-56-generic, kiểm 22:30:01Z). `.done` 0 B tạo
SAU khi LIMITS chốt (không sửa LIMITS sau .done). Paths file
`phase9-round261-p4.txt` (NUL-delimited, chỉ file text — LIMITS + `.done`).
