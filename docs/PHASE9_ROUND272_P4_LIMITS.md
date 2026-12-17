# PHASE9_ROUND272_P4_LIMITS.md — P4 đợt 272 (lane N2a / PAIRS / headed-parity / DECODE-đối-chiếu / recon)

Đợt 272 mở 20:35:51Z 10/12/2026 (03:35:51 +07 11/12); FREEZE ~22:35:51Z; hạn cứng 23:35:51Z.
P4 nộp 22:33Z, trước FREEZE. Boot đo N2a: #255 (btime 1796934908 = 20:35:08Z). Reboot #75 trong đợt → boot #256 (btime 1796936743 = 21:05:43Z, boot_id bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad); /tmp wipe #22 (suy ra).

## §0 Bảng verdict P4-272

| Hạng mục | Kết quả P4 | Đối chiếu |
|---|---|---|
| N2a #73 (boot #255) | **HOLD UNMET 55/56** — 3 run giống hệt, chỉ fail pitch-artifact-440 | Neo #72: HOLD UNMET 55/56, cùng 1 fail |
| Arm N (pooled OLD, n=6) | **BÁC** — stab10 18,44 (sd 2,40); stab9v 16,45 (sd 2,85); không đạt bar ≤15; không tốt hơn K (stab10 +1,76) hay M (stab10 +1,43) | Khớp từng số P1-272 §4.1 (18,44 / 16,45) |
| Arm M pooled (đính chính) | stab10 **17,01** (sd 2,88), stab9v **16,58** (sd 2,58) — K vẫn tốt nhất stab10 (16,69); N tốt nhất stab9v (16,45) | Khớp neo (j)-271; xem F-272-P4-3 |
| Tone DpsjYYVi (recon P2) | **ĐẠT** — 0/56 vượt 0,055 dB; max 0,048288 dB | P2 chưa nộp LIMITS lúc P4 đóng — số P4 tự đếm |
| VID / vid head | VID **ĐẠT** 0/28 (max 0,065687 dB); head **3/4 SẠCH** (b −0,1155 nổ) | Tốt hơn 271 (VID max 0,107909; head 2/4) |
| Đồng hồ (recon P2) | **KHÔNG ĐẠT** chuẩn (ii) — 7/44 case ≥0,90×; 1/11 pass trọn 4/4 (pass a) | Sụp từ pass b, trùng P1 chạy N rep1 (tải) |
| Volkey / kfvol | **CHƯA RECON** — P2 chưa tái sinh dữ liệu tươi; file hiện tại stale đợt 271 | Xem §5.3 |
| FPS sạch đợt 272 | **KHÔNG ĐẠT 1,00×** — 2 run sạch (cả 2 B), mean tỉ lệ 0,53; tổng 5 run sạch mean 0,72 | Khớp P1-272 §0 |
| DECODE 272 (hợp P3+P4) | Đề xuất tạm **291 → 292 (1 F)** — T56 replay-watch-272.log (G1). T4 scan CHƯA CÓ lúc đóng | Xem §6 |
| Merge push #12 (script đã sửa) | **99 batch / 251 entry / 217 distinct / 207 mới** — khớp từng số parent rr271-count.py | Xem §3.4 / F-272-P4-2 |
| W1 (T4) / yên #136 | 3 attempt, **0 lượt hợp lệ** | Xem §8 |
| Object-fit fix (P1) | Fix XONG 22:19:45Z (tsc + build pass); bundle mới DA3R7cKv **CHƯA verify O8** (T8 tự quyết) | Xem §8 |

## §1 N2a #73 — HOLD UNMET 55/56 (boot #255)

- 3 run `parity272-run.mjs` 20:44:54Z / 20:45:46Z / 20:46:37Z; reports `parity272-report-run{1,2,3}.json` (101.919 B mỗi file), generatedAt 20:45:30.466Z / 20:46:31.641Z / 20:47:31.472Z.
- **Passed 55/56, noted 11, cả 3 run**; chỉ fail **N2a-pitch-artifact-440** (worst_err_st 0,39800236722239146; worst_AM_depth 0,533859756390392 — giống hệt #70/#71/#72).
- 3 report chỉ khác generatedAt + 4 giá trị `ffmpeg_audio_only_decode_s` (timing noise: run1 0,157/0,747/0,865/0,861; run2 1,082/3,505/2,388/3,096; run3 0,298/0,907/1,022/1,205); mọi số verdict giống hệt.
- **Phán: N2a #73 = HOLD UNMET 55/56.**

## §2 Guards (20:48–20:49Z, gate CLEAR từng lần)

- **tsc rc=0** (từ `apps/web`; lần chạy đầu từ repo root ra help text exit=1 do sai cwd, chạy lại đúng cwd thì rc=0).
- **parity-test 40 PASS.**
- **Playfalse FIX (A) đã kiểm chứng** (fingerprint CÓ tại ctxT 15,38, giống hệt 269/270/271).
- **fail-stop rc=3** như kỳ vọng.
- **wide-rederive 20/20** NHƯNG từ file round206 duy nhất (`chrome-2026-11-28T11-49-11-642Z.json`, −12 maxAM=0,240, max|errSt|=0,030) — KHÔNG phải dữ liệu 272 (caveat như 270/271).

## §3 PAIRS / pooled — arm N BÁC; arm M đính chính 17,01

### §3.1 P1 N rep1 + rep2 (snapshot P4, md5 khớp bản gốc P1)

- **N rep1** (all, 21:54Z–22:02:33Z, exit=0; exp-traj exit=1 do thiếu `tmp-data/gt-offsets-720.json` — P1 đã khôi phục GT từ round271-p1 md5 79c526e9… khớp, chạy lại exp-traj sau): main 17/17 pass, seek 9/9 pass, H9 0 lỗi trang; merge 26/26 cases, 23 snaps (main 15 + seek 8). **stab10 20,52** (19,51/20,92/21,12); stab15 15,29; stab21 15,75; **stab9v 17,19**; bal 15,55; none 20,74; static 2,0376 (khớp neo 2,037); s1080-bal 15,30; n1080-d05 5,29; deint 2,335; comb OLD 6,3822 (giống hệt M rep1 redo). Settle: 16 played, exact 6 / stable 10, **0 INVALID** (s1080-bal attempt 2: attempt1 tracked=1 <8, attempt2 tracked=10). FPS off 10,52 paints/s (SAP). Load thấp (loadAvgStart 0,59/1,12/1,44) — KHÔNG phải nhiễu tải.
- **N rep2** (main-only, 22:04Z–22:08:03Z, exit=0; exptraj exit=0, GT đã có): main 17/17 pass, H9 0 lỗi; merge main-only 15 snaps, 17/17 cases. **stab10 16,37** (15,78/17,39/15,94); stab15 15,75; stab21 14,99; **stab9v 15,70**; bal 16,64; none 13,69; static 2,04; **0 INVALID** (bal-t1 attempt1 tracked=7 <8 → attempt2 tracked=10, valid). FPS off 12,95 / stab10 9,47 / bal 4,45 (SAP). Bundle staging rep1: index-CIaepm56.js, 1.861.398 B, md5 1cfa9b80a780aa251dc47df627f393b0.
- Consts kiểm từ probe JSON cả 2 rep: gaussian=true, minTracked=8, noDelay=true, stride1=true, fullres=false. Bundle tone DpsjYYVi: index-DpsjYYVi.js md5 9ef8c5314366fa61f4aed292d8bc0b60 — KHỚP hash P1-271 (1.861.649 B).
- Snapshot `snap-p1/`: `compare-272-p1-results-N-rep{1,2}.json`, `...-N-rep{1,2}-OLD.json`, `probe-272-p1-parity-results-N-rep{1,2}.json`, `compare-272-p1-seek-runN-results-N-rep1.json` (seek rep2/rep B là stub rows=0 — main-only, không có seek). N rep1 md5: compare cc3e9d19…, probe 5f7d0480…, OLD 40080f50…, seek a1cbcf93…; N rep2 compare md5 a32929638c06bd746927b236ad14caea (khớp bản gốc P1).

### §3.2 Pooled N (means-272-p4.py, OLD-method, n=6) — BÁC

- **N pooled: stab10 18,44 (sd 2,40, khoảng 15,78–21,12); stab9v 16,45 (sd 2,85); bal 16,09; none 17,22.** Khớp từng số P1-272 §4.1.
- So sánh (stab10 / stab9v): N−K = +1,76 / −1,75; N−M = +1,43 / −0,13; N−J = +1,51 / −1,43; N−B = +0,02 / −2,46; N−L = −0,16 / −2,33.
- **N KHÔNG ĐẠT bar ≤15; KHÔNG TỐT HƠN K** (stab10 18,44 > 16,69 — tiêu chí §1.3 P1 yêu cầu stab10 < 16,69 VÀ stab9v ≤ 16,58); **KHÔNG TỐT HƠN M** (stab10 18,44 > 17,01). Gaussian cải thiện stab9v trên nền K (18,19 → 16,45) nhưng LÀM TỆ stab10 (16,69 → 18,44) — hai hiệu ứng KHÔNG cộng được. **Arm N BÁC; H1 VẪN MỞ. Không đề xuất arm O đợt này (theo P1).**
- **Spread rep1↔rep2 N = 4,15** (20,52 vs 16,37) — LỚN NHẤT mọi arm (J 0,14; K 1,11; L 0,69; M 2,36). Rep1 20,52 bất thường cao (vượt cả B 18,42); rep2 16,37 thì tốt hơn K. Run noise chi phối; cần thêm rep nếu muốn kết luận chặt hơn về N (parent quyết).

### §3.3 Pooled các arm khác (means-272, OLD-method; B n=30, còn lại n=6)

- B 18,42 (sd 3,09); C 20,76; D 20,55; E 20,26; F 19,06; G 17,99; H 19,94; I 19,65; J 16,93 (sd 1,30); K 16,69 (sd 3,16); L 18,60 (sd 1,87 — OLD, khớp (j)-270, lệch (p)(2)-271 đã xử lý); M 17,01 (sd 2,88); N 18,44 (sd 2,40).
- stab9v: B 18,91; J 17,88; K 18,19; L 18,78; M 16,58 (sd 2,58); N 16,45 (sd 2,85).
- **Tốt nhất stab10: K 16,69. Tốt nhất stab9v: N 16,45** (M 16,58 sát nút). Không arm nào ≤15.
- B đợt 272 (main-only, rep1+rep2, bundle DpsjYYVi): rep1 stab10 17,66; rep2 16,69; cả 2 FPS SẠCH (off 29,61 / 35,12; tỉ lệ stab/off 0,66 / 0,39; **mean 0,53 — KHÔNG ĐẠT 1,00×**). FPS sạch tổng (261–272): 5 run, mean 0,72.

### §3.4 Merge script push #12 — ĐÃ SỬA + CHẠY LẠI, KHỚP TỪNG SỐ (F-272-P4-2)

- Script gốc `hidden_files/round271-t10/merge-271-push12.py`; bản sửa `hidden_files/round272-p4/merge-272-push12.py`. Hai sửa: (1) `exists_under_repo1()` trả False với đường dẫn tuyệt đối — chỉ đường dẫn tương đối tồn tại DƯỚI repo-1 mới tính; (2) vòng union kiểm `exists_under_repo1()` trực tiếp. Thêm breakdown MISSING_LIVE (tuyệt đối vs tương đối). Live round VẪN 271 (tập push #12 = 264–271, không gồm 272).
- Chạy 20:50:31Z (out `scratch/merge-272-push12-out.txt`, exit=0): **batches 99 / entries 251 / distinct 217 / new 207** — khớp từng số parent rr271-count.py. Per-round: r264 14/33, r265 14/33, r266 14/32, r268 14/32, r269 14/36, r270 15/35, r271 14/50. MISSING_LIVE = đúng 20 đường dẫn kit P4 tuyệt đối, 0 đường dẫn tương đối thiếu. Multi-round paths 3: PHASE9_GAP_ANALYSIS.md; `apps/web/src/lib/stabilizePreview.ts`; `apps/web/src/preview.tsx`.

## §4 Headed-parity P4 — KHÔNG CHẠY ĐƯỢC (không có cửa idle trước FREEZE)

- Kit đã chuẩn bị arm N (`run272-p4.sh` + `compare-272-p4-seek-runN.mjs`; MODE=frame, STRIDE=2, CENTER=false, GAUSSIAN=true, WINDOW_H=false, NO_DELAY=true, STRIDE1=true, FULLRES=false, MIN_TRACKED=8 — khớp preregister P1-272 §1). Đã tạo `run272-p4-norestore.sh` (bỏ khối restore baseline cuối; thay bằng echo) để chạy mà KHÔNG tự khôi phục consts nếu P1 chạy rep tiếp theo.
- **Không chạy:** P1 rep2 xong 22:08:03Z rồi chạy NGAY B rep1+rep2 (tới 22:15:51Z) rồi object-fit fix (tới 22:19:45Z); P4 chỉ xác nhận P1 idle lúc 22:27Z — còn ~8 phút tới FREEZE, một headed run cần ~8 phút, không kịp. P4 KHÔNG chạy song song rep2 của P1 (tránh làm nhiễm dữ liệu P1 qua tranh CPU/Chrome). Baseline consts đã ở trạng thái đúng sau fix (stabilizePreview.ts md5 fd553a3261bc9e0b71eaa608ab8b8b75 — baseline); P4 không cần restore.
- Hệ quả: pooled N chỉ có 2 rep của P1 (không có headed-parity độc lập của P4 như các đợt trước). Spread N 4,15 (§3.2) vì vậy chưa được cross-check độc lập.

## §5 Recon P2 — tone/VID/head/clock ĐẠT/KHÔNG ĐẠT; volkey/kfvol CHƯA

Dữ liệu tươi P2: pan272a–d (startedZ 21:53:36Z–21:56:21Z), pan272q1–q7 (21:57:19Z–22:02:54Z), `render272-results.json` (21:53Z), `clock272-results.txt` (22:03Z), `analyze272-results.txt` (22:03Z). P2 LIMITS CHƯA NỘP lúc P4 đóng (22:33Z) — các số dưới là P4 tự đếm/đọc độc lập, chưa đối chiếu P2 chính thức.

### §5.1 Tone — ĐẠT

- Script P4 `scratch/tone272-p4.py`, chạy 22:05:14Z, exit=0: **0/56 vượt 0,055 dB; max CHÍNH XÁC 0,048288 dB** (lane c, stereo-mp3-steps, pan −0,5); top-5 toàn pan −0,5. Gồm cửa sổ đầu: 0/64, max 0,048288. **ĐẠT.**

### §5.2 VID / vid head

- **VID: 0/28 vượt 0,12 dB; max 0,065687 dB** (lane b, vid-mp4-steps-long, pan 0,5) — ĐẠT, tốt hơn 271 (0,107909). Gồm cửa sổ đầu: 0/32 vượt, max 0,115510.
- **Vid head: 3/4 SẠCH** (a −0,0129, c −0,0273, d +0,0175 sạch; b −0,1155 nổ) — KHÔNG ĐẠT 4/4, tốt hơn 271 (2/4). Sweep dropout thực [0, 0, 0, 0] (thô [0, 1, 1, 0]).

### §5.3 Đồng hồ — KHÔNG ĐẠT chuẩn (ii)

- Đếm độc lập từ `clock272-results.txt` tươi, bundle DpsjYYVi: **7/44 case ≥0,90×; 1/11 pass trọn 4/4 (pass a)** — KHÔNG ĐẠT.
- Chi tiết: pass a 4/4 (0,99/1,00/1,00/1,00×, warmup 357, 21:53:36Z — máy yên ngay sau GO + W1 xong); b 0/4 (0,49–0,53×); c 0/4 (0,53–0,81×); d 0/4 (0,76–0,86×); q1–q5 0/4; q6 3/4 (0,65/0,90/0,91/0,95×); q7 0/4 (0,70–0,89×). q4 wav-steps 5,36/5,99 = 0,8948 <0,90 — số in "0.90x" là làm tròn, P2 tự đếm 0/4.
- Sụp đổ từ pass b trùng lúc P1 chạy N rep1 (bắt đầu 21:54Z) — đồng hồ nhạy tải, không phải hồi quy sản phẩm. Warmup ≥300 ở pass a (357) ĐẠT 4/4, khác 271 (warmup 312 vẫn 0/4) — cần P2-272 kết luận.

### §5.4 Volkey / kfvol — CHƯA RECON (dữ liệu stale)

- `kfvol272-analyze-run*.txt` + `volkey272-preview-run*.json` + `kfvol272-xcheck-results-run*.json` vẫn STALE (16:03–16:09Z, đợt 271) lúc 22:05Z; `volkey272-run1.out` 0 B, đang chạy. Script recon P4 (`volkey272-p4.py`, `kfvol272-p4.py`) sẽ đọc nhầm dữ liệu 271 nếu chạy ngay — CHƯA CHẠY, chờ P2 tái sinh + LIMITS P2. **P4 không phán volkey/kfvol đợt này.**

## §6 DECODE 272 — hợp P3+P4: đề xuất tạm 291 → 292 (1 F); T4 scan CHƯA CÓ

- Marker DECODE mở 20:52:22Z (cả `hidden_files/DECODE-MEASURING` và `repo-1/DECODE-MEASURING`). **Bẫy GO giả:** smoke kết thúc gỡ marker ~20:55:27Z, driver đặt lại 20:55:50Z — khoảng trống ~23 giây; waiter lần 1 của P4 báo GO giả 20:55:35Z. P4 KHÔNG ghi gì trong khoảng trống (ghi cuối 20:51:28Z, trước khi DECODE mở) nên không có F; gate-check 20:56:14Z BLOCKED đúng. Bài học: waiter GO phải xác nhận 2 lần cách 60 giây (waiter lần 2 dùng cách này; lần 2 bị SIGTERM sau ~585 s lúc ~21:06Z; lần 3 chạy đủ 150 vòng tới 21:32:03Z không thấy GO; lần 4 báo GO-THẬT 21:41:17Z, xác nhận 2 lần cách 60 s).
- Driver P3 5/5 OK att1: long 21:14:39Z, a 21:23:18Z, b 21:28:58Z, c 21:35:20Z, d 21:40:09Z; **GO THẬT 21:40:09Z**, có dòng "ket thuc binh thuong", không trap-GO.
- Cửa 272 (khớp P3 từng epoch): S1 [1796935942, 1796936068) = [20:52:22Z, 20:54:28Z); G1 [1796936068, 1796936150) = [20:54:28Z, 20:55:50Z); D1 [1796936150, 1796938809) = [20:55:50Z, 21:40:09Z). S1 whole-phase [1796935942, 1796936150).
- P4 quét 21:53:10–21:53:39Z (`scratch/decode-scan272.py` → `decode-scan272-out.txt` + dump `birth-scan272-all.txt` 42.966.898 B, 287.644 file): S1 whole-phase mtime hid 1 (T56 `replay-watch-272.log`, mtime 20:55:35Z, birth 1796935863); S1a 0; G1 mtime hid 1 (cùng file T56); D1 mtime hid 2 (T4 `monitor-272.out.log` + `monitor-272.err.log`, mtime 21:07:32Z, birth 1796935443 = 20:44:03Z, 0 B lúc quét); repo-1 0 file mọi cửa; dist 0 file.
- P3 quét 21:41:56Z (`round272-p3/decode-scan272-out.txt`, cửa khớp P4): S1 2 file (đều P3: smoke log + smoke JSON); G1 6 file; D1a 21 file.
- Hợp P3+P4 (`scratch/decode-union272.py` → `decode-union272.txt`, chạy 21:55:03Z, gate CLEAR; T4 scan CHƯA CÓ): **24 file unique**; breakdown cửa S1 2 / G1 6 / D1 21; owner: round272-p3 20, round272-t56 1, round265-t9 1 (b2-spikes.log), round272-t4 2; P3-only 2 (b2-spikes.log + `conc272-d.log` — conc272-d.log birth=mtime=21:40:09Z = giây GO, P3 khoảng đóng tính, P4 nửa-mở loại, cùng mẫu conc271-d.log đợt 271); T4-only 0; P4-only 0; repo-1 trong hợp 0.
- **Đề xuất DECODE tạm (P3+P4, chờ T4): 291 → 292 (1 F)** = 24 unique − 20 file P3 = 4 file ngoài-P3 (T56 replay-watch log; b2-spikes.log; 2 log monitor T4) − 3 caveat = 1 F. Theo cửa: S1 0 + G1 1 (T56 replay-watch-272.log) + D1a 0. Caveat: b2-spikes.log (daemon T9, mtime trôi — cùng mẫu 271) + 2 log monitor-272 của T4 (0 B lúc quét; mtime 21:07:32Z là truncate khi monitor khởi động lại sau reboot #75 — xem `monitor-272.sh`: restart poller với redirect `/dev/null`, monitor tự ghi ra monitor-272.out.log; sau đó file lên 999 B, mtime 21:53:33Z, nội dung ghi "DA HET 3 ATTEMPT/DT, khong co luot hop le - thoat poller" — không có bằng chứng ghi TAY trong cửa). T56 log TÍNH là F theo tiền lệ 271 (3 file T56 trong S1-271 được tính; file này sinh 20:51:03Z, 79 giây trước khi cửa mở, ghi trong cửa — khác log daemon sống lâu).
- **T4 scan `scan-windows-272-out.txt` CHƯA CÓ lúc P4 đóng** (T4 nộp LIMITS muộn, như 271). Nếu T4 thêm file, đề xuất F có thể tăng — T10/parent cập nhật khi T4 nộp.

## §7 F tự báo của P4

- **F-272-P4-1:** `run272-p4.sh` gọi exp-traj với đường dẫn sai `headed-parity/probe-272-p4-parity-results.json` (file merge thật là `probe-272-p1-parity-results.json`) — lỗi F-271-P4-2(b) còn sót sau sed; bắt TRƯỚC khi chạy, đã sửa 20:44:21Z.
- **F-272-P4-2:** merge script push #12 đếm cả đường dẫn tuyệt đối của kit P4 dưới goals/ (xem §3.4) — đã sửa + chạy lại, khớp từng số parent.
- **F-272-P4-3 (mới, bắt lúc chạy means-272):** snapshot P4-271 của M rep1 là bản (a) BẢN LỖI (when 15:40:22Z, stab10 OLD 16,92), không phải rep1 REDO (a') (when 16:15:00Z, stab10 OLD 19,47, ở `headed-parity-runM-retry1/`). Means-272 lần chạy đầu vì vậy pooled M SAI 15,74 (stab9v 15,82) — đúng bẫy (q)-271 đã cảnh báo. P4 đã sửa snapshot (ghi đè 2 file compare + probe bằng file REDO, md5 đối chiếu: compare redo stab10 18,9465/20,8307/18,6395, mean 19,4722) và chạy lại means-272: **M pooled đúng 17,01 (sd 2,88) / stab9v 16,58 (sd 2,58) — khớp từng số neo (j)-271 và P1-272 §1.4.** P4-271 cũng đã pooled sai theo cùng cách (pooled NEW 15,41) — parent đã bác đúng lúc đó. Bài học: snapshot rep REDO phải lấy từ dir `-retry1` (dir hiện tại sau khi rep2 chạy là rep2, không phải rep1); kiểm `when` của file snapshot trước khi pooled.
- Chưa có F nào khác. P4: 0 file trong cửa W1; mọi lần ghi đều gate-check trước; không ghi nào rơi vào cửa DECODE (kể cả khoảng trống GO giả 20:55:27–20:55:50Z). P4 bị BLOCKED 2 lần khi định ghi (20:53:00Z sửa means — DECODE; 21:49:10Z chạy decode-scan — W1 attempt3 mới mở), cả hai lần đều dừng đúng, không ghi.

## §8 Ghi chú cho parent / T10

- **N rep1 20,52 bất thường:** spread rep1↔rep2 4,15 lớn nhất mọi arm; rep1 cao hơn hẳn K pooled (+3,83) trong khi rep2 (16,37) tốt hơn K. Load thấp, không phải nhiễu tải — có thể là run noise hoặc tương tác gate-8+gaussian. Pooled N 18,44 vẫn BÁC rõ (cách bar 3,44), nên verdict không đổi dù rep1 có là outlier.
- **Reboot #75 trong cửa DECODE:** boot #256, btime 21:05:43Z; driver P3 khởi động lại 21:09:34Z, chạy lại long att1. /tmp wipe #22 (suy ra).
- **GO giả 23 giây** (20:55:27–20:55:50Z) — waiter GO phải xác nhận 2 lần cách 60 s (bài học đợt này, xem §6).
- **W1 (T4):** attempt1 21:40:41–21:44:37Z; attempt2 21:44:54–21:48:46Z; attempt3 21:49:10–21:53:03Z; attempt3 KHÔNG hợp lệ (tickCost median=70,0ms >60, dù LOP B ĐẠT 5/5); "DA HET 3 ATTEMPT/DT, khong co luot hop le - thoat poller". **Yên #136: 0 lượt hợp lệ.**
- **Object-fit fix (P1):** XONG 22:19:45Z — `preview.tsx` (toProject dùng content-rect letterbox + comment (a') ~d338-343) + `styles.css` (`.preview-canvas` thêm `object-fit: contain`); tsc + build staging `/tmp/dist272-final` exit=0. Bundle mới (baseline consts + fix): **index-DA3R7cKv.js md5 2ae285d9c9916a07b478cbd5914fb3ab** (khác DpsjYYVi 9ef8c531… — đúng như dự kiến vì preview.tsx đổi). preview.tsx md5 fc77a2470cb8608ed427738028b01260; styles.css md5 6252a9a3068daf42015445bbe81ccabb; stabilizePreview.ts md5 fd553a3261bc9e0b71eaa608ab8b8b75 (baseline). KHÔNG copy dist/ — T8 tự quyết cách verify O8. **B-verify run sau fix KHÔNG kịp trước FREEZE** — fix chỉ verify theo cấu trúc + tsc/build; T8 verify O8 (T8 LIMITS đã nộp — P4 chưa đối chiếu do hết giờ).
- **Backfill (T1-272 đề xuất ĐÓNG lane):** trio 0/3, `claimed = finished` = 0 hàng toàn bảng; phantom GIỮ 3; W272 45/543 CHƯA CHỐT (run 272 đang chạy lúc T1 nộp); tripwire `claimed = finished` giao T7 giữ từ đợt 273. F-272-T1-1: run trung gian 02af67d7 (sched 17:35:51Z, SUCCEEDED, cf 9) = ứng viên CA #108; run 272 = CA #109 (T1 KHÔNG tự gán số).
- **CA (T7-272):** #108 = run 02af67d7 ĐỀ XUẤT KHÔNG TÍNH (NHẠY, cf 9 s); run 272 = CA #109 CHƯA PHÁN; worker đổi muộn 19→20; (c2) 14→15.
- **P2 LIMITS chưa nộp lúc P4 đóng** — recon §5 là số P4 tự đếm; volkey/kfvol chưa recon (§5.4). T10 đối chiếu lại khi P2 nộp.
- **T4 DECODE scan chưa có lúc P4 đóng** — đề xuất DECODE §6 là tạm (P3+P4); T10 cập nhật khi T4 nộp.
- **Headed-parity P4 không chạy** (§4) — pooled N chỉ có 2 rep P1, chưa cross-check độc lập.
- P1 LIMITS đã nộp (22.544 B, 22:21:59Z, .done có); P3 LIMITS đã nộp (.done có); T8 LIMITS đã nộp (.done có); T2/T5/T7/T1/T01 đã nộp (.done có). P2 + T4 chưa nộp lúc 22:33Z.

## §9 File đổi / stage (đợt 272, lane P4)

Repo `~/workspace/repo-1` (đường dẫn tương đối; kit tuyệt đối dưới goals/ KHÔNG tính vào distinct repo-1):

- `docs/PHASE9_ROUND272_P4_LIMITS.md` (file này) + `.done` 0 byte cùng tên.
- `scripts/parity272-run.mjs`, `scripts/parity272-run-test.mjs`, `scripts/playfalse272-run.mjs`, `scripts/playfalse-trigger272.test.ts` (sed từ bản 271; parity reports `parity272-report-run{1,2,3}.json` nằm trong kit P4, không stage vào repo).
- Paths file: `~/workspace/repo-1-push/paths-loop/phase9-round272-p4.txt` (NUL-delimited; chỉ file text; đường dẫn kit tuyệt đối dưới goals/ tính entry nhưng KHÔNG tính distinct repo-1 — xem merge §3.4).

Kit P4 `~/workspace/goals/capcut-clone-video-editor/hidden_files/round272-p4/` (không stage; bằng chứng): `run272-p4.sh`, `run272-p4-norestore.sh`, `compare-272-p4-seek-runN.mjs`, `merge-272-push12.py`, `snap-p1/` (N rep1/rep2 + B rep1/rep2 + M rep1 REDO đã sửa), `scratch/` (check-gate272.sh, decode-scan272.py, decode-union272.py, means-272-p4.py, tone272-p4.py, volkey272-p4.py, kfvol272-p4.py, decode-scan272-out.txt, decode-union272.txt, birth-scan272-all.txt, means272-p4-out.txt, merge-272-push12-out.txt).
