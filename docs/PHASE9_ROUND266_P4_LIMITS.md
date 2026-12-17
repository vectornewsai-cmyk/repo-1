# PHASE9_ROUND266_P4_LIMITS.md — P4-266 (N2a / recon P1 / guards / DECODE / đối chiếu P3 + P2)

- Đợt 266, mở 11:35:51Z 09/12/2026 (18:35:51 +07); hạn cứng 14:35:51Z.
- P4 nộp 13:2xZ 09/12/2026 (trước ~13:35:51Z). Boot lúc nộp: **#240** (btime 1796817232 = 11:53:52Z, boot_id `09416c60-d2ad-48d9-bf85-4e96d0104f2d`), kiểm trực tiếp trước khi viết LIMITS.
- Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round266-p4/` (32 script sed-copy từ round265-p4, 0 leftover "265" trong code; `*.sh` re-chmod +x sau copy).
- **KHÔNG PUSH. Chỉ stage.**

## §0. Boot / reboot / cửa sổ

- Boot lúc mở đợt: **#239** (btime 1796809845 = 09:50:45Z, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c`), kiểm 11:38:55Z.
- **REBOOT #59: #239 → #240 lúc 11:53:52Z.** #239 sống 7.387 s (09:50:45Z → 11:53:52Z). P4 phát hiện 11:55:18Z sau khi service restart giết wrapper run3 của P4 (SIGTERM ~11:54:32Z); /tmp bị wipe (chỉ `/tmp/round266-p1` sống). T1-266 kiểm độc lập 2 lần (11:56:00Z, 12:31:24Z) và T2-266 xác nhận. Lưu ý mơ hồ đồng hồ ~35–40 s: driver log "long att1 OK" 11:54:27Z (đồng hồ boot cũ) sau btime mới 11:53:52Z — ghi cả hai, không khẳng định sai số chính xác. T2-266 viết "#59 TRONG cửa DECODE-266 S1" là **không chính xác** — #59 rơi vào D1, không phải S1 (xem §6).
- Cửa DECODE-266 (P4 xác định; chờ đối chiếu P3-266 §13.2 — **P3 chưa nộp LIMITS lúc P4 nộp**):
  - S1 [11:45:10Z, 11:48:18Z] = epochs (1796816710, 1796816898). Marker mtime 11:45:10Z; smoke exit=0 11:48:18Z.
  - G1 [11:48:18Z, 11:49:20Z] = (1796816898, 1796816960), 62 s (marker vắng lúc P4 kiểm 11:49:02Z).
  - D1 [11:49:20Z, 12:30:44Z] = (1796816960, 1796819444). GO 12:30:44Z (driver trap log). D1 tách bởi #59: D1a trên #239 (driver chết); P3 restart driver 11:56:38Z trên #240 (marker stale, set lại; long att1 redo 12:02:14Z, normal-a 12:11:44Z, normal-b 12:19:13Z, normal-c 12:25:42Z).
- W1: P1-266 §7.3 TBD lúc P1 nộp (waiter restart 13:06:01Z sau lỗi timeout; chưa rõ marker). P4 không phán W1.

## §1. Bảng verdict (đề xuất — parent quyết ở §14.2-266)

| Hạng mục | Kết quả P4-266 | Chuỗi / neo |
|---|---|---|
| N2a #68 | 3 run, đều **55/56**; chỉ pitch-artifact-440 FAIL (CHƯA ĐẠT) | HOLD UNMET lần 68 (như 66/67); số bit-identical 265 |
| Arm I (frame-2-no-delay) | pooled stab10 **19,6458** (rep1 19,0163 / rep2 20,2753); **BỊ BÁC** theo luật pooled (I−B +2,23) | H1 VẪN MỞ; không arm nào ≤ 15; FPS 0 clean run trong đợt |
| Tone (P2) | ngoài cửa sổ đầu **0/56** vượt 0,055 dB — **ĐẠT**; max 0,046872 dB | chuỗi 20 → **21** |
| Vid yên (P2) | đầu cửa sổ −2,678/−1,304/−0,111/−0,656 — **0/4 yên, HỒI QUY MẠNH** so với 265 (4/4 SẠCH) | P2 tự xác nhận trong analyze266-results.txt |
| Volkey (P2) | 8/8 ĐẠT, max **0,1615 dB** | run1 FRESH 13:06:09Z; run2–8 startedZ 265-era nhưng sample khác 265 — xem §4.3 |
| W1' kfvol (P2) | 4/4 ĐẠT, max 0,0295 dB — **nhưng trên dữ liệu 265 STALE** | P2 chưa re-run kfvol lúc P4 nộp |
| Đồng hồ (P2) | **0/44** case ≥ 0,90× — **KHÔNG ĐẠT**, tệ nhất từ trước | 265: 4/44; 264: 10/44; 263: 23/44 |
| (A) (P3) | **0 mẫu RMS=0** cả 6 pass | giữ |
| Drift (P3) | clusters **98** (265: 85), kept **558** (265: 549) — **tệ hơn** | — |
| N11b (P3) | n **GIỮ 86**, 266 thêm 0 điểm | — |
| Sampler v2 (P3) | early-rate 10/17 = **58,8%** → **CHẠY** cho b/c/d | 265: 0/14 = 0% |
| DECODE (P4 scan) | S1: 1 (T01); G1: 3 (T4); D1: 3 (T4); repo-1: 0 | + **P4 TỰ VI PHẠM G1 1 file** — xem §6.2 |
| Guards | fail-stop rc=3; tsc 2 log rc=0; parity-test PASS 40; wide 20/20; playfalse FIX (A) verified | bundle live GIỮ `index-BxpVwgFl.js` md5 `d02b0425` |
| Field-diff | **0 field** — không có compare JSON phía P4 (không chạy headed-parity phía P4) | lần 2 liên tiếp 0 field; PAIRS đã sửa đúng arm I |

## §2. N2a #68 — đo + đối chiếu neo

- 3 run, đều rc=1 (1 FAIL duy nhất: pitch-artifact-440):
  - run1 11:41:21Z (trước S1), md5 `f9bccee1c712bda91d876e789771c877`.
  - run2 11:43:26Z (trước S1), md5 `15cc245d3e1fb53a0a70eff30f577e29`.
  - run3 12:38:18Z (sau GO, chạy lại trên #240), md5 `cd224c27678268fc9523d3dc5218a59b`.
- File: `hidden_files/round266-p4/parity266-report-runrun{1,2,3}.json` (+ bản `-attempt1`).
- FAIL duy nhất cả 3 run: pitch-artifact-440 (CHƯA ĐẠT), số **bit-identical với 265**: worst_err_st 0.39800236722239146, worst_AM_depth 0.533859756390392, worst_sideband_ratio 0.16009137668798298. Khác biệt duy nhất giữa các run là 4 thời gian wall-clock decode ffmpeg N11b.
- Verdict: **HOLD UNMET (lần 68)**, như 66/67.
- Lưu ý run3: attempt1 của run3 bị ABORT (rc=143) lúc 11:49:20Z vì D1 marker xuất hiện giữa chừng (xem §6.2); run3 hoàn thành là lần chạy lại sau GO 12:38:18Z.

## §3. Recon P1 — arm I (frame-2-no-delay)

P1-266 nộp LIMITS 13:10:25Z (24.931 B) **còn TBD** (§2.4 I rep2, §3 pooled, §5.2 reseed, §7.3 W1-266, §10). P4 chạy means độc lập từ compare JSON của P1 (2 rep I đã đủ lúc 13:11:47Z) — file `scratch/means-266-p4-out.txt` md5 `22f4969df6f7d71f89521bae9a8b8f57`.

### §3.1 Pooled stab10 (17 run, 261–266; A n=3, B/C/D/E/F/G/H/I n=6)

| Arm | stab10 pooled | sd | khoảng | stab9v | bal |
|---|---|---|---|---|---|
| A time-33 | 20,8142 | 1,18 | 19,56–21,90 | 18,14 | 16,10 |
| **B frame-2** | **17,4114** | 2,11 | 14,95–19,99 | 17,79 | 20,75 |
| C off | 20,7572 | 1,41 | 18,67–23,01 | 20,16 | 18,72 |
| D frame-1 | 20,5541 | 3,66 | 15,99–24,97 | 20,72 | 19,02 |
| E frame-3 | 20,2561 | 1,43 | 17,87–21,61 | 19,45 | 19,28 |
| F frame-2-center | 19,0596 | 2,95 | 14,87–23,96 | 19,21 | 16,03 |
| G frame-2-gauss-center | 17,9915 | 2,30 | 16,09–21,40 | 17,46 | 17,58 |
| H frame-2-W5 | 19,9425 | 4,47 | 15,24–28,38 | 20,29 | 19,50 |
| **I frame-2-no-delay** | **19,6458** | 1,17 | 18,72–21,84 | 19,14 | 17,34 |

- I rep1 (dir `headed-parity-runI-retry1`): stab10 t1/t2/t3 = 18,7156 / 18,9914 / 19,3418 → **mean 19,0163** — **KHỚP P1 §2.3 tới 4 chữ số** ✓. stab15 19,68 / stab21 19,29 / bal 15,71 / none 2,45. 15 played, 14/15 valid (main exit 1, 16/17 pass — 1 snapshot invalid). FPS off 1,88 / stab10 0,25 / bal 1,88 (tỉ lệ 0,13×). Settle: exact 1 / stable 14; rawCt==targetT 1/15; overshoot mean 0,409 (lớn — máy chậm).
- I rep2 (dir `headed-parity-runI`): stab10 t1/t2/t3 = 20,0517 / 21,8357 / 18,9385 → **mean 20,2753** (P1 §2.4 TBD — chưa có số P1 để đối chiếu). stab15 18,35 / stab21 18,23 / bal 18,42 / none 12,43. 16 played, 16/16 valid. FPS off 3,97 / stab10 2,77 / bal 2,41 (tỉ lệ 0,70×). Settle: exact 4 / stable 12; rawCt==targetT 4/16; overshoot mean 0,219.
- Rep-spread I: 1,26 (rep1 19,02 vs rep2 20,28).
- Chênh lệch pooled: **I−B +2,23** (19,65 − 17,41); I−G +1,65; I−H −0,30; I−A −1,17; I−C −1,11; I−E −0,61; I−F +0,59. Tốt nhất stab10 vẫn B 17,41; tốt nhất stab9v vẫn G 17,46. **Không arm nào ≤ 15.**

### §3.2 Verdict arm I — BỊ BÁC (đề xuất), H1 VẪN MỞ

- Theo luật pooled đứng (áp cho F/G/H): I−B +2,23 → **arm I BỊ BÁC**, H1 VẪN MỞ. GIỮ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame` — khớp đề xuất của P1.
- **Caveat bắt buộc (P1 §2.5, P4 xác nhận):** so sánh pooled bị nhiễu bởi tải máy. B trong 266 đo lại cùng đợt: rep1 21,8246 / rep2 22,0780 (số P1 — P4 KHÔNG tự tính lại B-266 vì B-266 không nằm trong RUNS của means-266-p4; chỉ đối chiếu pooled lịch sử) → B-266 pooled ≈ 21,9513. So sánh **cùng đợt**: I tốt hơn B **−2,31** (19,6458 − 21,9513). Hai so sánh mâu thuẫn nhau vì B-266 đo lúc máy cực bận (loadavg 8–16 sau reboot #59), còn B pooled 17,41 đo lúc máy yên hơn. P1 chứng minh pipeline đo ổn định bằng static720/stab10 B rep1 = 2,2931 (khớp 2,2932 của 263–265 tới 4 chữ số).
- **Phát hiện mới của P4 — control tĩnh của I tệ hơn B cùng đợt:** static720/stab10 của I = **2,4942 (rep1) / 2,4946 (rep2)** — cả hai rep đều ~2,49, so với B rep1 cùng đợt 2,2931 → **+0,20**. Arm no-delay làm tệ cả slot tĩnh (không có chuyển động) — gợi ý việc chọn khung hiện tại tự nó cộng thêm sai số, không chỉ là vấn đề cửa sổ trễ. P1 chưa ghi số này (TBD trong §2.3/§2.4); parent/P1-267 nên xem xét.
- Live-verify arm I (P1 §2.3, P4 không kiểm độc lập): delayMs = 0 mọi snapshot I rep1; manifest `noDelay = true`; bundle staging I `index-BP6vlGBc.js` 1.813.744 B khác bundle B `index-BxpVwgFl.js` 1.814.120 B — đúng 2 build khác nhau.
- FPS: **0 clean run trong đợt 266** (off < 18 paints/s ở cả 17 run trong means: I rep1 off 1,88 / I rep2 off 3,97; B rep2 còn KHÔNG ĐO ĐƯỢC cửa sổ stab10 — "không playing", lỗi đo chứ không phải kết quả FPS). Tổng 261–266 vẫn chỉ **1 clean run** (261-B rep3, 0,85×) → **FPS KHÔNG ĐẠT 1,00×**.
- Noise-control: noisy720/d05 = 5,25 / noisy1080/d05 = 4,81 / interlaced720/deint0 = 2,40 / comb720/deint-d05 = 6,00 / seek1 5,71 / seek2 6,00 / seek3 6,22 — đồng nhất mọi đợt (spread 0,00). Riêng `shaky720/none`: I rep1 2,45 / I rep2 12,43 (lệch do khung lấy mẫu, KHÔNG phải nhiễu pipeline — cùng pattern các đợt trước).

### §3.3 Reseed + seek (P4 chạy script đã sửa của P1)

- `reseed-scan266.py` (P1 đã FIX bug 265: `run_dir` thêm "H","I" — bản 265 thiếu "H" nên đã đọc nhầm file rep2 cho cả 2 rep H; số "rep1: 21 drops / rep2: 21 drops" trong LIMITS 265 thực ra là rep2 đọc 2 lần — P1 đính chính ở §5.2-266, TBD số thật H rep1):
  - B rep1: **48 drops** (0 GIỮA LƯỢT PHÁT, 48 BIÊN playId); B rep2: **48 drops** (0 / 48).
  - I rep1: **77 drops** (0 / 77); I rep2: **38 drops** (0 / 38).
  - Tất cả drops đều là biên playId (chuyển attempt), **0 drop giữa lượt phát**. Số drops cao hơn hẳn 265 (do máy chậm, nhiều attempt) — nhưng không có baseline 265 thật để so (bug đọc nhầm). File `scratch/reseed266-p4-out.txt`.
- Seek I rep2 (chạy thật duy nhất — I rep1 seek bị bỏ qua vì main exit 1, rows=[]): 3 row comb720/deint-d05-seek1/2/3 = **5,7087 / 5,9985 / 6,2161** — bằng đúng giá trị control (5,71 / 6,00 / 6,22), không hồi quy.

### §3.4 Field-diff — 0 field (ghi trung thực)

- PAIRS đã sửa sang arm I TRƯỚC khi chạy (đúng nhiệm vụ (3)): P1 `headed-parity-runI-retry1` (rep1) / `headed-parity-runI` (rep2); P4 `headed-parity-p1runI1` / `headed-parity-p1runI2`. Script `scratch/mae-fielddiff266-p4.py` chạy 13:15:46Z rc=0.
- Kết quả: **fields=0 diffs=0 hook-diffs=0** — cả 2 cặp đều `THIEU P4 .../compare-266-p4-p1runI1/I2-results.json`.
- Nguyên nhân: P4 **không chạy headed-parity phía mình trong đợt 266**. Trước S1 là không thể (P1 chưa có dữ liệu arm I nào trước S1 — kit P1 lúc 11:42Z chỉ chứa file 265 sed-copy); sau GO, một lượt headed-parity mất ~10 phút, không kịp trước hạn nộp ~13:35:51Z. Đây là lần thứ 2 liên tiếp field-diff 0 field — lần này KHÔNG phải do PAIRS stale (đã sửa) mà do thiếu compare JSON phía P4.
- Đối chiếu thay thế: means 17/17 run + reseed + seek khớp như §3.1–§3.3 (cùng cách làm 265).

## §4. Đối chiếu P2 — tone / volkey / W1' / đồng hồ / postfix

**P2-266 chưa nộp LIMITS lúc P4 nộp.** Tất cả số dưới là P4 tự tính lại từ dữ liệu thô trong kit P2 (`hidden_files/round266-p2/`), script P4 trong `scratch/`. P2 tự xác nhận một phần trong `analyze266-results.txt` (viết lại 13:04:30Z, 18.034 B) — xem §4.1.

### §4.1 Tone — ĐẠT, chuỗi 20 → 21

- P4 chạy lại trên dữ liệu pan FRESH (pan266a–d startedZ 12:48:51–12:52:51Z, sau GO): **ngoài cửa sổ đầu 0/56 vượt 0,055 dB — ĐẠT; max đúng 0,046872 dB** (run c, stereo-wav-steps, pan −0,5). Gồm cửa sổ đầu: 3/64 vượt, max 1,494623 dB.
- VID: **0/28 vượt 0,12 dB — ĐẠT; max 0,075901 dB** (run c, vid-mp4-steps-long, pan 0).
- P2 tự xác nhận (analyze266-results.txt): "stereo max 0,047 dB | vid cửa dài 0,076 dB | dropout thực [0,0,0,0]" (raw [1,2,1,2]) — **khớp từng số với P4** (0,046872 → 0,047; 0,075901 → 0,076).
- File `scratch/tone266-p4-out.txt`.

### §4.2 Vid yên — HỒI QUY MẠNH (0/4 yên)

- Đầu cửa sổ (first window) theo P4: a **−2,678009**, b **−1,304460**, c **−0,111358**, d **−0,655574** — cả 4 vượt 0,05 → **0/4 yên**.
- 265: +0,019479 / −0,002461 / +0,030460 / −0,047928 (4/4 SẠCH nhưng 0/4 yên). 266 tệ hơn hẳn, đặc biệt run a (−2,678).
- P2 tự xác nhận: "GỒM cửa sổ đầu: stereo 1,495 dB | vid cửa dài 2,678 dB" — **khớp từng số với P4**. Hồi quy là THẬT, không phải lỗi đo của P4. (265: vid đầu cửa sổ max 0,047928; 266: 2,678009 — gấp ~56×.)

### §4.3 Volkey — 8/8 ĐẠT, max 0,1615 dB (caveat provenance)

- P4 tự tính lại run1–8: 0,1578 / 0,1590 / 0,1610 / 0,1437 / 0,1581 / 0,1615 / 0,1593 / 0,1577 → **max 0,1615 dB, 8/8 ĐẠT** (ngưỡng 0,30 dB). `out/rvk266.wav` md5 `e332aa90` = rvk265.wav (render xác định).
- Provenance — cần parent phán:
  - run1: **FRESH** — startedZ 13:06:09Z, nsamples 3.228 (265: 5.296).
  - run2–8: startedZ **09:46:28–10:00:19Z (khung giờ 265)** — nhưng dữ liệu sample **KHÁC file 265 trên đĩa** (run2: 2.986 vs 5.291 sample; run6: cùng 5.400 sample nhưng sample khác nhau, chỉ sample đầu bằng nhau). Không phải bản copy nguyên xi, cũng không mang startedZ mới — nguồn gốc không ngã ngũ. P4 đã từng đọc nhầm "stale" lúc 11:52Z (đó là bản sed-copy trước khi P2 chạy lại); bản 13:06Z trở đi là dữ liệu P2 đã chạy lại/chép lại sau GO.
  - Verdict số học (max 0,1615 / 8/8) đứng trên file hiện tại; parent quyết tính FRESH hay STALE cho run2–8.
- File `scratch/volkey266-p4-out.txt`.

### §4.4 W1' kfvol — 4/4 ĐẠT nhưng trên dữ liệu 265 STALE

- P4 tự tính lại run1–4: −0,0295 / −0,0272 / −0,0280 / −0,0293 → **max 0,0295 dB, 4/4 ĐẠT**.
- **Caveat:** cả 4 file `kfvol266-xcheck-results-runN.json` đều startedZ **10:02:46–10:04:35Z (khung giờ 265)** — P2 **chưa re-run kfvol trong 266** lúc P4 nộp (13:10Z). Đây là dữ liệu 265 tính lại, không phải bằng chứng 266 mới. Nếu P2 re-run trước khi nộp LIMITS, parent đối chiếu lại.
- File `scratch/kfvol266-p4-out.txt`.

### §4.5 Đồng hồ — 0/44, KHÔNG ĐẠT (tệ nhất từ trước)

- P4 đếm trực tiếp từ `clock266-results.txt` (FRESH — viết lại 13:04:31Z, 3.879 B, nội dung khác hẳn 265): 11 pass (a/b/c/d/q1–q7), mỗi pass 4 case, **mỗi pass đều "0/4 case >=0,90x"** → **0/44 case ≥ 0,90× — KHÔNG ĐẠT chuẩn (ii), chuỗi GIỮ 0**.
- Tỉ lệ cao nhất: 0,71× (q4 vid, q5 wav-steps). Các pass a–d: 0,35–0,55×. Máy bận sau reboot (loadavg 8–16) là nguyên nhân khả dĩ — cùng pattern FPS sập (§3.1) và B-266 tệ hơn B pooled (§3.2).
- Lịch sử: 263: 23/44; 264: 10/44; 265: 4/44; **266: 0/44** — xu hướng giảm liên tục 4 đợt.
- P4 không có script clock riêng trong scratch (265: `clock265-p4-out.txt` md5 `06b3fa4f` bằng đúng file P2) — số 0/44 là đếm trực tiếp từ file P2, không phải đối chiếu script-chéo. Ghi rõ để parent biết giới hạn.

### §4.6 Audiomix / duck / preview — khớp

- Audiomix: JSON 266 vs 264 **IDENTICAL tới 4 chữ số** (cả 6 spec); RMS đo lại từ WAV khớp; md5 wav/mp4 giống hệt.
- Duck: ON vs OFF cửa sổ voice [1,3) ≈ **−1,20 tới −1,25 dB** cả 2 kênh.
- Preview: W1 +0,0061/−0,0105; W2 −0,0064/+0,0001; W3 +0,0125/+0,0090; maxAbsDeltaAlignedDb **0,012458078400676698**; warmup **343 frames** (265: 0,013325 / 324).
- File: `scratch/audiomix266-p4-out.txt`, `duck266-p4-out.txt`, `preview266-p4-out.txt`.
- Postfix: P2 chưa nộp LIMITS nên P4 chưa đối chiếu số postfix đợt 266 — parent đối chiếu ở §14.2-266. (Ghi chú: đợt 263 postfix KHÔNG byte-identical, chuỗi sạch 8 → 0.)

## §5. Đối chiếu P3 — (A) / drift / N11b / early-rate

**P3-266 chưa nộp LIMITS lúc P4 nộp** (analysis xong 12:52:01Z; `write-limits266.sh` đã có). Tất cả số dưới là P4 chạy lại độc lập từ kit P3 (`hidden_files/round266-p3/`), 9 rerun 12:53:39–13:03:19Z.

### §5.1 Rerun — 9/9 BYTE-IDENTICAL với output kit của P3

| Script | md5 output P4 (= P3 kit) | rc |
|---|---|---|
| jlive | `b33caa27` | 0 |
| pf | `a6398002` | 0 |
| extract | `90e53277` | 0 |
| analyze | `a8fbdcd2` | 0 |
| drule | `6670088e` | 0 |
| r2p | `a846d31f` | 0 |
| final | `b937d132` | 0 |
| clamp-scan | `ac9c8185` | 0 |
| flush-pool | `9598bca6` | 0 |

File `scratch/*266-p4-out.txt` (jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool).

### §5.2 LongA dive — 5/5 IDENTICAL

long `bed60e0f`, a `2b6c9783`, b `e6c73800`, c `8edef6ab`, d `a3f05d84`. File `scratch/longA266-normal-*-clusters.json` + dive logs.

### §5.3 N11b — n GIỮ 86, 266 thêm 0 điểm

- Baseline script của P4 bị stale (n=84 từ 264); đã sửa sang base 265 n=86 (total 257,396; mean 2,993; median 2,369; ĐẠT 78/86; output md5 `84f54079135b886f9a2df12ca6afcc15`).
- 266 thêm 0 điểm: cả 4 lần a/b/c/d đều loadPreClick > 1,2 (a 2,96/2,17/1,67; b 1,23/1,79/1,83; c 1,46/1,87/1,96; d 2,13/1,37/1,67) → **n GIỮ 86**.
- File `scratch/n11b266-p4-out.txt`.

### §5.4 Drift — tệ hơn 265

- Clusters: long 45 / a 17 / b 6 / c 15 / d 15 = **98 tổng** (265: 85 — tệ hơn).
- overBar kept: 271/101/24/46/116 = **558** (265: 549 — tệ hơn).
- Drift-stats med/p90/max mỗi pass trong `scratch/drift266-stats-p4-out.txt` (long max +1,300; d max +1,144).
- File `scratch/drift266-p4-out.txt`.

### §5.5 Early-rate — sampler v2 CHẠY

- **10/17 = 58,8%** (long 7/11, a 3/6 flush ≥ 6 s) → **sampler v2 CHẠY cho b/c/d** (265: 0/14 = 0% — KHÔNG CHẠY).
- File `scratch/early-rate266-p4-out.txt`.

### §5.6 (A) — 0 mẫu RMS=0 cả 6 pass

- Output analyze (byte-identical với kit P3): **0 sample RMS=0 trong cả 6 pass**. Verdict (A) giữ theo P3.

## §6. DECODE-266 — quét độc lập của P4 + TỰ VI PHẠM G1

### §6.1 Quét độc lập (12:38:42–12:44:59Z, 270.529 file)

Script `scratch/decode-scan266.py` (cửa cố định theo epoch 266); output `decode-scan266-out.txt`, dump `birth-scan266-all.txt`. **Loại trừ file của P3/P4** (P3 tự quét cả file mình; đối chiếu khi P3 nộp):

| Cửa | Số file | Nhóm |
|---|---|---|
| S1 [11:45:10Z, 11:48:18Z] | **1** | T01 `round266-t01/gap-append-266-draft.md` (11:47:34Z) |
| G1 [11:48:18Z, 11:49:20Z] | **3** | T4 `blockers-ps-12.txt`, `blockers-list-12.txt`, `postboot-t4-266-gate0wait-i3-12.log` (11:48:34Z) |
| D1 [11:49:20Z, 12:30:44Z] | **3** | T4 `blockers-ps-13.txt`, `blockers-list-13.txt`, `postboot-t4-266-gate0wait-i3-13.log` (11:49:20–21Z) |
| repo-1 (cả 3 cửa) | **0** | — |
| dist/ (cả 3 cửa) | **0** | — |

- Không có file T56 trong cửa nào (khác 265: T56 có 27 file trong S1).
- P3 là DECODE authority; số đếm cuối cùng theo P3 §13.2 khi P3 nộp. P4 chỉ báo quét độc lập của mình.
- Lưu ý phương pháp (tiền lệ 265): P3 đếm theo birth, P4 đếm theo mtime — cùng nhóm thì không khác verdict.

### §6.2 P4 TỰ VI PHẠM G1 — 1 file (báo trung thực, parent phán có tính F không)

- File: `scratch/parity266-runrun3-attempt1-stdout-PREBOOT-ABORT.log` (birth 11:49:08Z, mtime 11:49:19Z, 3.091 B, md5 `ad2b8777c7d6cf2984dcc66e5b9b2f3c`).
- Timeline: 11:49:02Z P4 kiểm marker — **vắng**; P4 nhầm khoảng trống G1 là GO, khởi động run3 lúc 11:49:08Z (gate CLEAN, marker vắng). Marker D1 xuất hiện 11:49:20Z; gate-run giết harness group (ABORT rc=143). Log được đổi tên thêm hậu tố `-PREBOOT-ABORT` lúc 12:35:56Z (sau GO) để giữ lại sau khi wrapper từ chối ghi đè (F-227-P4-6).
- Quét tự kiểm của P4: S1 **0 file**, G1 **1 file**, D1 **0 file**.
- P4 trình bày đầy đủ timeline + bối cảnh gate-CLEAN, không giấu. **P3 là DECODE authority; parent quyết file này có tính là F không.**

## §7. Guards — tất cả PASS (12:47:29–12:56:29Z, boot #240)

- fail-stop rc=3 (đúng kỳ vọng).
- tsc fromroot rc=0 (log rỗng); tsc appsweb rc=0 (log rỗng).
- parity-test PASS 40 rc=0.
- wide 20/20 (KẾT HỢP 20/20 | band 20/20 | WIDE 20/20).
- playfalse rc=0, FIX (A) verified (fingerprint=CO, unitControl=OK, negativeControl=OK); playfalse-ab PASS.
- Vite **cố ý KHÔNG chạy** (như 264/265 — tránh rebuild dist giữa đợt); bundle live GIỮ `index-BxpVwgFl.js` md5 `d02b0425`.
- File: `scratch/failstop266-test.log`, `parity266-test.log`, `wide266-p4-out.txt`, `playfalse266-run.log`, `playfalse-ab266-out.txt`, `tsc266-fromroot.log`, `tsc266-appsweb.log`.

## §8. Các luồng khác (đọc từ docs lúc P4 nộp)

- **Đã nộp:** T01, T1, T2 (có .done); T56 (LIMITS, chưa thấy .done); **P1** (LIMITS 13:10:25Z, còn TBD — xem §3).
- **Chưa nộp lúc P4 nộp:** P2, P3, T4, T5, T7, T8, T9, T10.
- **T1-266:** backfill vẫn REVERT (3 run NULL, lần đọc thứ 15); phantom 13 → 12 (run 0e2286e3 bị prune); sub-60 W266 35 run / tổng cf 433; run 265 (7c03d959) xong cf 6 (CA #97 parent đã quyết KHÔNG TÍNH); run 266 (b02b0c7d) requeue sau #59, bắt đầu 11:54:53Z, **vẫn chạy lúc T1 nộp → CA #98 chưa quyết, parent quyết sau**; (m) #239 triple eids 14471/72/73, legs 51.531/51.608/51.678 ms; (m) #240 RAW eids 14497/98/99, legs 61.093/61.285/61.398 ms; worker-history CA #89–#97 cả 9 NON-NULL → chuỗi late-swap 9 liên tiếp.
- **T2-266:** (m) #238 = 1 FINAL (đề xuất, n 124/148 → 125/149); (m) #239 = 1 FINAL (đề xuất, n → 126/150); ENOSPC #238 = UNDETERMINED FINAL (đề xuất); ENOSPC #239 = 0 FINAL (đề xuất). T1 xác nhận legs (m) độc lập.
- **T56-266:** POSTBOOT #239 = **PASS FINAL** (xác nhận độc lập: cờ `POSTBOOT_PASS-41c46b4e` 1.298 B / md5 `7988b1dfdfa36668cc37d7522e50c82f`, mtime 09:58:12Z; #239 chết 11:53:52Z theo #59, sống 7.387 s → FINAL-eligible; KHỚP T2-266 §5 và parent (d)-265 từng số). Watcher gen 12 kết thúc ĐÚNG HẠN 11:35:51Z (không chết theo #59); gen 13 (pid 457742, spawn 11:41:44Z) CHẾT theo #59; gen 14 (pid 4954, spawn 11:57:11Z) ĐANG CHẠY trên #240, REPLAY_DONE 12:30:59Z. Harness 5 pha của T56: 0 pha trên #239; toàn bộ 5 pha sẽ chạy trên #240 — CHƯA CHẠY lúc T56 viết nháp (lần launch 12:44:52Z bị abort vì Xvfb :199 đang bị T8 giữ; chờ T8 xong chạy lại). T56 đính chính 3 điểm: (a) gen 12 KHÔNG chết theo #59; (b) kiếp chết theo #59 là gen 13, không phải gen 11/12; (c) marker DECODE birth 11:49:20Z, không phải 11:45Z. T56 nói #59 "TRONG cửa DECODE-266 D1" — khớp P4 (§0).

## §9. Anomalies / bài học

1. **Reboot #59 giữa đợt** (11:53:52Z, trong D1): giết wrapper run3 của P4, wipe /tmp, P3 phải restart driver trên #240 và redo long att1 + 3 normal. Mọi đo đạc sau GO đều trên #240. Đồng hồ mơ hồ ~35–40 s (driver log 11:54:27Z sau btime mới) — ghi cả hai mốc.
2. **P4 tự vi phạm G1** (§6.2): nhầm marker vắng = GO. Bài học đứng: marker vắng trong G1 KHÔNG phải GO — GO chỉ khi marker D1 xuất hiện / driver trap log; từ đợt sau, P4 chờ tới 11:49:37Z (G1 dự kiến) + kiểm marker D1 trước khi chạy bất cứ gì.
3. **P2 stale → fresh:** P2-266 chạy lại toàn bộ sau GO (pan 12:48–12:52Z, analyze+clock 13:04Z, volkey run1 13:06Z). P4 từng đọc nhầm "stale" lúc 11:52Z vì đọc bản sed-copy trước khi P2 chạy lại — bài học: **không kết luận stale/fresh từ snapshot trước GO**; kiểm lại startedZ sau khi P2 chạy xong. Volkey run2–8 và kfvol còn mập mờ provenance (xem §4.3/§4.4).
4. **MEMORY.md bị sửa ngoài (lần nữa):** tiến trình bảo trì bộ nhớ nền đã xóa mục đợt 243/244 và thêm ghi chú mockup v2 VCut trong lúc đợt 266 đang chạy (cùng pattern đợt 265). P4 KHÔNG sửa MEMORY.md/AGENTS.md; chỉ ghi nhận. Parent kiểm lại sau khi đóng đợt.
5. **ALIGNMENT_SYNTHESIS.md cập nhật 2 lần** bởi tiến trình ngoài trong đợt: mockup v2 VCut đã giao, chờ user phán, còn 3 lỗi nhỏ. Không phải việc của P4; ghi nhận.
6. **P1 nộp LIMITS còn TBD** (§2.4, §3, §5.2, §7.3, §10) — P4 đã tự tính pooled I (19,6458) từ compare JSON của P1 để lấp §3; P1 có thể bổ sung sau. P2/P3 chưa nộp lúc P4 nộp — đối chiếu §4/§5 của P4 dựa trên dữ liệu thô + rerun độc lập, parent đối chiếu lại khi P2/P3 nộp.
7. **Máy cực bận cả đợt** (loadavg 8–16): FPS sập toàn diện, B-266 tệ hơn B pooled, đồng hồ 0/44, clock tệ nhất 4 đợt. Mọi verdict tuyệt đối đợt này đều đo trong điều kiện xấu — parent cân nhắc khi phán H1.
8. **Reseed bug 265** (P1 đính chính): số drops H rep1/rep2 trong LIMITS 265 là rep2 đọc 2 lần — mọi trích dẫn "21 drops" của 265 đều sai. P4 dùng script đã sửa cho 266 (B 48/48, I 77/38).

## §10. Bàn giao

- **N2a #68: HOLD UNMET.** Arm I BỊ BÁC (pooled 19,6458, I−B +2,23); **H1 VẪN MỞ**. GIỮ REVERT frame-2 + tracked=1 + −3, MODE `frame`.
- Tone chuỗi 20 → 21 (ĐẠT). Đồng hồ 0/44 KHÔNG ĐẠT. Vid yên 0/4 HỒI QUY MẠNH (P2 tự xác nhận). Volkey 8/8 (max 0,1615). W1' 4/4 trên dữ liệu stale — cần P2 re-run. (A) 0 mẫu. Drift tệ hơn (98/558). N11b GIỮ 86. Sampler v2 CHẠY (58,8%).
- **P4 tự vi phạm G1 1 file** — parent phán có tính F không (§6.2). CA #98 chưa quyết (T1). (m) #238/#239 chờ parent chốt FINAL theo đề xuất T2.
- P2/P3 LIMITS chưa nộp lúc P4 nộp — parent đối chiếu lại §4/§5 khi có.
- **Batch stage: `phase9-round266-p4.txt`** — LIMITS + 4 repo script (xem Phụ lục B). **KHÔNG PUSH** — chờ user nhắn "push đi" từ main chat.

## Phụ lục A. Kit P4-266 + md5 (file chính)

Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round266-p4/`

| File | md5 / ghi chú |
|---|---|
| `parity266-report-runrun1.json` | `f9bccee1c712bda91d876e789771c877` |
| `parity266-report-runrun2.json` | `15cc245d3e1fb53a0a70eff30f577e29` |
| `parity266-report-runrun3.json` | `cd224c27678268fc9523d3dc5218a59b` |
| `scratch/decode-scan266-out.txt` | quét 270.529 file, 12:38:42–12:44:59Z |
| `scratch/birth-scan266-all.txt` | dump birth toàn bộ |
| `scratch/means-266-p4-out.txt` | `22f4969df6f7d71f89521bae9a8b8f57` |
| `scratch/reseed266-p4-out.txt` | B 48/48, I 77/38 |
| `scratch/mae-fielddiff266-p4-out.txt` | 0 field (THIEU P4 ×2) |
| `scratch/n11b266-p4-out.txt` | `84f54079135b886f9a2df12ca6afcc15` (base 265 n=86) |
| `scratch/drift266-p4-out.txt` / `drift266-stats-p4-out.txt` | clusters 98, kept 558 |
| `scratch/early-rate266-p4-out.txt` | 10/17 = 58,8% |
| `scratch/tone266-p4-out.txt` | max 0,046872 dB |
| `scratch/volkey266-p4-out.txt` | max 0,1615 dB, 8/8 |
| `scratch/kfvol266-p4-out.txt` | max 0,0295 dB, 4/4 (stale 265) |
| `scratch/audiomix266-p4-out.txt` / `duck266-p4-out.txt` / `preview266-p4-out.txt` | maxAbs 0,012458078400676698; warmup 343 |
| `scratch/parity266-runrun3-attempt1-stdout-PREBOOT-ABORT.log` | `ad2b8777c7d6cf2984dcc66e5b9b2f3c` (G1, §6.2) |
| `scratch/*266-p4-out.txt` (jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool) | md5 xem §5.1 |
| `scratch/longA266-normal-*-clusters.json` | dive 5/5 IDENTICAL |
| `scratch/failstop266-test.log` / `parity266-test.log` / `wide266-p4-out.txt` / `playfalse266-run.log` / `playfalse-ab266-out.txt` / `tsc266-*.log` | guards §7 |

## Phụ lục B. Batch stage (paths-loop)

- `~/workspace/repo-1-push/paths-loop/phase9-round266-p4.txt` — NUL-delimited, trailing NUL, chỉ file text:
  - `docs/PHASE9_ROUND266_P4_LIMITS.md`
  - `scripts/parity266-run.mjs`
  - `scripts/parity266-run-test.mjs`
  - `scripts/playfalse266-run.mjs`
  - `scripts/playfalse-trigger266.test.ts`

— Hết LIMITS P4-266 —
