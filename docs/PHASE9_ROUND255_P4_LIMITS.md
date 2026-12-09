# PHASE 9 — ROUND 255 — P4 LIMITS (harness N2a + đối chiếu P3 + pooled-3)

## §0. Tóm tắt sản phẩm (1 dòng)

Fix (A) có tác dụng — **RMS=0 (A) 0 mẫu cả 6 pass** (254: 141), chuỗi (A) đề xuất khởi động lại 0 → 1; drift tệ hơn do tải nặng (102/684/675 vs 39/236/235); N2a lần 57 vẫn HOLD UNMET (55/56 ×3, AM 0,5339 > 0,35); P3 đối chiếu **17/17 KHỚP** (2 lệch ban đầu đã đối chiếu rõ nguồn — band clamp cũ + cộng dồn re-decode — đều sửa/khớp, không phải lỗi đo); **§3.2 "(14,99/14,17)" ĐÃ LÀM RÕ: số tính tay sai của P1-254** (P4 brute-force 18 định nghĩa + P1 brute-force 3.375 tổ hợp đều không tái tạo; số đúng t-only B/C = 14,85/14,50); pooled-3 **CHỜ P1-255** (run A bị kill 03:42Z, đang chạy lại lúc P4 nộp).

Neo: agg-254 `docs/PHASE9_ROUND254_LIMITS.md` 99.705 B / md5 `f1b8a0d3`, §14.2-254 parent thật, ĐỢT SẠCH #35, tổng điền sẵn GIỮ 41, (q) parent-254 = 43. r254 = 13/40/40/34; 204–254 = 635/2.902/2.726/2.682.
Reboot #36: #216 → #217 lúc 01:43:34Z 08/12 (btime 1796694214, boot_id `379e674f-5ecc-4db4-8977-46935999bfcd`), ~52 phút trước khi đợt mở. Boot #217 còn sống lúc kiểm cuối 03:47Z.
Cửa DECODE thực (từ log P3-255): smoke attempt 1 chết 02:47:02Z (chromium-1255 ENOENT — bản 1255 không còn trong cache playwright); S1 thật [02:47:21Z, 02:50:28Z] (smoke attempt 2, exit=0), G1 [02:50:28Z, 02:50:54Z] (26 s), D1 [02:50:54Z, 03:29:39Z] (driver 5/5 OK att1; marker GO 03:29:39Z). Marker S1 = +11m30s sau khi đợt mở — KHÔNG sớm (mốc 10 phút là 02:45:51Z). Cửa W1: 0 cửa tính tới lúc P4 nộp (T4 vẫn poll chờ gate0 lúc 03:36:49Z; gate-check của P4 CLEAN mọi lần tới 03:49Z).
Tải máy đợt này RẤT NẶNG (P3-255 §0): loadPreClick a 3,35 / b 2,22 / c 1,91 / d 2,67 / long 2,78 / smoke 4,99 (254: 0,79–3,74); decode đầu long 4,562 s / a 4,021 / b 3,324 / c 3,480 / d 4,343 / smoke 5,093 s (254: 1,788–2,618 s).

## §1. N2a lần 57 — HOLD UNMET, lần thứ 57

- Chạy 02:39:22–02:44:42Z, trước S1, gate CLEAN, rc=1 mỗi lần (đúng kỳ vọng khi HOLD UNMET): **55/56 ×3**.
- Failing case giống hệt 254 ở cả 3 run: "pitch artifact @440Hz (sim)"; worst_err_st 0,39800236722239146 (PASS ≤0,5); worst_AM_depth 0,533859756390392 (FAIL >0,35); worst_sideband_ratio 0,16009137668798298 (PASS ≤0,25).
- Reports `parity255-report-run{1,2,3}.json` (ở `hidden_files/round255-p4/`), md5 `1553717644402433a3d93f026434f7fb` / `55c0ce4c35c0d86fd056ac904d881211` / `e19110be5a12d6daec48ffbeec19eaa1`; kích thước 101.918 B ×3 (254: 101.918 / 101.918 / 101.916). 61/67 kết quả giống hệt 254; 6 khác: 2 số đếm nguồn + 4 wall-clock ffmpeg.
- 2 số đếm nguồn khác là **sửa muộn đợt 254, P4-255 quan sát lần đầu**: `playSegment_calls` 9→11, `wiring_counters_mentions` 43→45 trong `reverseAudioWiring.ts` — file md5 `af64718cf2e1b63fa6cc56ae701da7f0` khớp đúng md5 P3-254 đã ghi (00:53Z); mtime 23:47:32Z 07/12, sau N2a của P4-254 (23:40–23:42Z). File KHÔNG ĐỔI trong đợt 255.
- Wall-clock ffmpeg lớn hơn hẳn ở 255 (vd run2 longA 0,728→4,676 s) = phương sai tải, chỉ ghi nhận.
- `reverseAudio.ts` bị P3-255 sửa 02:39:23Z giữa run1 (FIX (A)); md5 nay `3130b485e875bfe2b644b21933a91657` vs P3-254 `40c66643…`. Run2–3 khớp run1 nên đã đối chứng.
- **Còn 1 `setTimeout` sống tại `reverseAudio.ts:644` trong `playSegment`** (dọn fade-out crossfade). P3-254 §13.1 đã phán LÀNH (đoạn mới bắt đầu ngay cùng tick; 253 chỉ có 2 mẫu RMS=0 với nó) — giữ làm mục theo dõi; test I guard hồi quy PASS ở §4.
- Quyết: KHÔNG chạy probe MAE headed của P4 đợt này — không có trong brief; headline pooled-3 là của P1 (A/B/C); probe thứ 4 chỉ thêm tải (bài học 253: 2 probe song song → FPS lệch 11,09). Thay vào đó: đối chiếu độc lập trên file `.rgb` của P1 (§2).

## §2. Pooled-3 — CHỜ P1-255 (chưa nộp lúc P4 viết LIMITS này)

- P1-255 chưa nộp lúc 03:49Z: run A headed-parity bị KILL 03:42Z, đang chạy lại (log run-A tới stab21@2 lúc 03:49:03Z); run B/C chưa có. Script đối chiếu của P4 đã sẵn (`compare-255-p4-p1run{1,B,C}.mjs` — phương pháp displayed-frame như 254); khi P1 nộp, copy `.rgb` + probe JSON về `round255-p4/headed-parity-p1run{A,B,C}/`, chạy compare, tính MAE pooled-3 stab10 + pooled stab (27 giá trị t), đối chiếu với số P1-255. **T10/P4-256 hoàn tất mục này.**
- ÁP DỤNG QUY TẮC ĐỨNG: mean theo mức stab CHỈ dùng t1/t2/t3; slot `-vs-stab20` là số so sánh chéo riêng, không gộp vào mean (§2.1-254).

### §2.1. ĐÁP CÂU HỎI MỞ 254 — số P1 §3.2 "(14,99/14,17)" ĐÃ LÀM RÕ (3 cách tính độc lập đều đồng ý)

- **P4-255 brute-force 18 định nghĩa** trên dữ liệu compare cuối của P1-254 (mean/median/geometric/harmonic/RMS/trimmed/loại-min-max/level-medians/alias4/11-value/12-value/interior/per-t/per-level-pair) — **không định nghĩa nào tái tạo được (14,99/14,17)** cho A/B/C. Số đúng t-only pooled-9: A **15,27** / B **14,85** / C **14,50**.
- **P1-255 `means-255-p1.py` độc lập** (3 định nghĩa) — cùng kết luận (xem LIMITS-255-DRAFT.md §3.4 của P1).
- **P1-255 draft §3.4 brute-force mọi tập con slot** (3.375 tổ hợp × 2 cách gộp): chỉ 1 tổ hợp cho ra đúng cả hai số — stab10-t1/t2 + stab15-t1/alias + stab21-t2/alias (6 giá trị, không phải 9) — không phải định nghĩa có nghĩa; thay 1 giá trị đơn lẻ cũng không cho ra cả hai số; không có số 14,99/14,17 nào trong log stdout hay JSON 254 (14,9915 duy nhất là maeR của 1 slot đơn B stab10-t1 — trùng số, không phải nguồn).
- Số P1 §3.2-254 giải mã đúng: stab15/stab21 là trung bình 4 slot (t1/t2/t3 + alias): A 14,97/16,37; B 16,21/12,87; C 16,12/12,44. Số t-only ĐÚNG: A 14,59/15,87; B 17,42/12,23; C 16,04/12,51. Stab10 t-only: A 15,34 / B 14,90 / C 14,95.
- **KẾT LUẬN: (14,99/14,17) là số tính tay sai của P1-254** (không tìm được nguồn trong dữ liệu; không có trong bất kỳ file log/JSON nào). Kết luận gốc "stride không làm xấu MAE" VẪN ĐỨNG dưới số đúng (B/C 14,85/14,50 < A 15,27 t-only 9 giá trị; stab10 B/C 14,90/14,95 < A 15,34). Từ 255, mọi mean tính bằng script từ JSON — không tính tay nữa.
- **Đính chính §2.1-254 của P4:** mean 11 giá trị của C là **14,47**, không phải 14,51 như P4-254 đã in (P1-255 draft §3.4 đồng ý: 11 giá trị B/C = 14,64/14,47). Lỗi số học, không đổi kết luận nào.
- Dữ liệu thô 254 (t-values, để dùng lại): A stab10 14,8083/18,5173/12,685; stab15 14,5623/15,9541/13,2628; stab21 13,8479/16,3748/17,3955; alias 16,0935/17,865. B stab10 14,4988/14,4752/15,7376; stab15 22,0738/16,3832/13,8065; stab21 11,1249/11,5361/14,0211; alias 12,5599/14,7922. C stab10 18,1911/14,1094/12,5514; stab15 17,5274/13,8342/16,7705; stab21 21,5207/6,5623/9,4475; alias 16,3637/12,2429.

## §3. Đối chiếu P3 — 17/17 KHỚP (số độc lập của P4)

P3-255 LIMITS nộp 03:43Z: 35.215 B / md5 `af3e60bb466072a2daea47551042f9eb` (P4 đọc file lúc 03:44Z). P4 đếm lại độc lập từ JSON gốc 255 bằng script viết mới/sửa cho đợt 255 (analyze255-p4, drift255-p4, clamp-scan255-p4, early255-p4, n11b255-p4, phase255-p4, replay255-p4, r2p255-p4, recount255-p4).

| # | Mục | P3-255 | P4 độc lập | Kết luận |
|---|---|---|---|---|
| 1 | Records | 28.925 (driver 25.990 + smoke 2.935) | 28.925 (long 6.886 / a 4.598 / b 4.889 / c 4.927 / d 4.690; smoke 2.935) | KHỚP |
| 2 | playOk End-def / ph1-def | 1.366 / 151; 942 / 72 | 1.366 / 151; 942 / 72 | KHỚP |
| 3 | playOk End theo pass | a 247 / b 251 / c 259 / d 251 / long 358 / smoke 151 | y hệt | KHỚP |
| 4 | playOk ph1 theo pass | a 164 / b 166 / c 171 / d 166 / long 275 / smoke 72 | y hệt | KHỚP |
| 5 | playFalse | 0 mọi pass/pha | 0 | KHỚP |
| 6 | J live ph1 | 38/38 (long 11, a/b/c 7, d 6) | 38/38 | KHỚP |
| 7 | Flush ≥6s ph1 / mọi pha | 20/43; 24/58 | 20/43 (long 4/12, a 4/8, b 5/8, c 3/8, d 4/7); 24/58 (ph2 4/15 — P4 đếm trực tiếp từ JSON) | KHỚP |
| 8 | Clamp | driver 29 sự kiện Δ34, toàn (iii) mép trên; smoke 6 sự kiện Δ7; KHAC 0; (i) 0 | 29/Δ34 (a 5/Δ7, b 7/Δ8, c 7/Δ9, d 5/Δ5, long 5/Δ5); smoke 6/Δ7; KHAC 0; (i) 0 — sau khi sửa band P4 (xem lệch L2) | KHỚP |
| 9 | Early-rate | long+a 8/20 = 40,0% (a 4/8, long 4/12) | 8/20 = 40,0% | KHỚP |
| 10 | N11b | n GIỮ 69; tổng 215,650; mean 3,125; median 2,473; ĐẠT 61/69; +0 điểm mới | y hệt (CHUẨN n=69 tổng 215,650; THAM CHIẾU P4 n=74 tổng 233,203 mean 3,151 median 2,452 PASS 65/74; mọi pass loadPreClick > 1,2: long 2,78 / a 3,35 / b 2,22 / c 1,91 / d 2,67) | KHỚP |
| 11 | Re-decode [270,300] | 3/5 nhanh hơn: long −1.047, a −916, b +593 CHẬM HƠN, c +297 CHẬM HƠN, d −921 ms; cộng dồn 138/180 → 141/185 | y hệt (xem lệch L1 — ghi nháp 4/5 của P4 đã sửa) | KHỚP |
| 12 | RMS=0 (A) | 0 mẫu, 0 chuỗi ≥3, cả 6 pass | 0 | KHỚP |
| 13 | PFR | 0/303 | 0/303 | KHỚP |
| 14 | Demux max | driver 986 ms (long first) → pool 65 → 66; smoke max 870 ms | y hệt (driver ph1: long 986 / a 531 / b 749 / c 658 / d 592 ms; smoke 870 ms) | KHỚP |
| 15 | Sampler v2 | KHÔNG CHẠY THẬT (concurrency255.py thiếu sau sed-copy; n=0 mọi pass; cờ SAMPLER255-ON đã tạo 03:04:42Z) | /tmp/conc255-*.log không tồn tại; driver-255-nohup.out có 3× "can't open file '.../concurrency255.py': [Errno 2] No such file or directory" | KHỚP |
| 16 | Drift | 102 cụm / 684 thô / 675 lọc (long 30/231/227, a 19/114/114, b 14/94/93, c 21/128/126, d 18/117/115) | y hệt từng pass; P4 raw 684 = P3 analyze 684 từng pass (caveat ngưỡng rms 254 — P4 238 vs P3 236 — không tái diễn ở 255) | KHỚP |
| 17 | J15 / r2p / loop counters | J15 0/1.331, biên 0,318 s KHÔNG ĐỔI (lần 20); J15>15 s 560 (6 real); J12>12 s 692 (24 real); D-san12 miss 3/1.331 (224-a #1, 226-c #7, 252-long #1); H1/H4 miss 1/1.331 (226-c #7); r2p pool 1.331 rebuild (220 file); loopAheadScheduled driver 1.822 / Adopted 456 / holdLoopRestart 0; playOk + Adopted = 1.366 + 456 = 1.822 | y hệt (J15>15 s 560, J12>12 s 692; pool 1.331 = 1.293 + 38 rebuild mới, 0 MISS mới; sched a 333/b 331/c 337/d 330/long 491; adopted a 86/b 80/c 78/d 79/long 133; hlr 0 mọi pass; playOk + Adopted = 1.822 = Scheduled đúng từng đơn vị) | KHỚP |

**Lệch đã phát hiện và xử lý (không phải lỗi đo — đều có nguồn rõ):**

**L1 — Cộng dồn re-decode (lỗi nháp của P4, đã sửa):** ghi nháp đầu của P4 viết "4/5 nhanh hơn → 142/185" — SAI. Kiểm lại từ analyze255-p4-out.txt: b +593 ms và c +297 ms đều CHẬM HƠN (lan 2 chậm hơn lan 1) → chỉ long/a/d nhanh hơn = **3/5**, cộng dồn **138/180 → 141/185** = P3-255. Bản LIMITS này ghi số đúng. b nhanh hơn 254 (−308 ms) ĐỨT ở 255; c nhanh hơn 254 (−135 ms) ĐỨT ở 255; a nhanh hơn lần thứ 2 liên tiếp.

**L2 — Clamp KHAC (band cũ trong script P4, đã sửa):** lần chạy clamp đầu của P4 báo 2 KHAC (d ph1 idx 235 ph=300,1667; long ph1 idx 244 ph=300,1333) trong khi P3 báo 0 KHAC. Nguyên nhân: `clamp-scan255-p4.py` dùng band (iii) cũ **[300,2, 300,6]**; P3 đã sửa band của mình thành **[300,1, 300,6]** từ đợt 254 theo (b)-252 ("KHAC 300,1333/300,1667 là họ (iii)") nhưng kit P4 không port fix này (sed-copy qua các đợt). P4 đã sửa band (bản cũ giữ lại `clamp-scan255-p4.py.bak-stale-band`), chạy lại: **0 KHAC**, 29 (iii) driver + 6 (iii) smoke, Δ34/Δ7, replay ph≤270,6 = 0 — KHỚP P3 từng số. Ở 254 band cũ vô hại (KHAC duy nhất là smoke ph2 idx 4299 ph=270,5 — ngoài cả hai band, KHAC thật); ở 255 nó cắn. Bài học cho kit 256: port mọi fix band/classifier của P3, đừng chỉ sed số đợt.

**L3 — Cửa S1 (định nghĩa cửa khác nhau, đã hòa giải):** P3 dùng S1 [02:47:21Z, 02:50:28Z] (smoke attempt 2 = đo thật); quét của P4 dùng [02:47:02Z, 02:50:28Z] (attempt 1). Trong khoảng giữa 2 attempt [02:47:02, 02:47:21): repo-1 có 2 file — `docs/PHASE9_ROUND255_T01_LIMITS.md` mtime 02:47:12Z (T1 sửa) + `benchmarks/reverse255/audio-probe-255.mjs` birth 02:47:19Z (P3 sửa đường dẫn chromium-1254). Attempt 1 chết ngay (marker đặt rồi gỡ trong cùng giây) nên không có phép đo sống nào lúc 02:47:12Z/02:47:19Z; trong cửa sống [02:47:21, 02:50:28] repo-1 = 0 file — hòa giải với "repo-1: 0" của P3. Cùng mẫu như 254 (T1 LIMITS trong S1).

**L4 — D1: T7 sửa lại file sau quét của P3 (không phải lệch đo):** quét P3 (03:39–03:40Z) thấy T7 3 file trong D1 (`appendix255.py` mtime 03:21:29Z, `appendix255.txt` 03:21:55Z, `LIMITS-draft.md` 03:22:03Z); quét P4 (03:43:32Z) chỉ thấy 2 file (thiếu `appendix255.py`) vì T7 đã sửa lại file này sau D1 (mtime nay 03:44:47Z), đẩy mtime ra khỏi D1 trước khi quét P4 chạy. Cả hai quét đều đúng tại thời điểm chạy; kết luận (repo-1 0, dist 0) không đổi.

**Ghi chú khác:** P3 §10.2: K8 trượt 11/1.331 (1 mới: 255-b #1) — script r2p của P4 không in K8 nên không đối chiếu mục này (ghi nhận, không phán). Recount của P4 đã kiểm chứng trên đợt 251 (tái tạo đúng 27.899 / 1.828/199 / 1.296/87). P3 §11 ghi "P4-255 CHƯA NỘP lúc P3 đóng" — đúng: P3 nộp 03:43Z, P4 nộp sau; đối chiếu 17/17 này do P4 làm sau khi đọc LIMITS P3.

## §4. Fail-stop, guard (A), W1

- **F-240-P4-1 (fail-stop) VẪN GIỮ:** 3× BLOCKED precheck, rc=3, log `failstop255-test.log` 210 B (chạy 03:39:28Z, gate CLEAN).
- **Guard (A) — mock:** rc=0 (VERDICT: "FIX (A) ĐÃ KIỂM CHỨNG — clamp C3-loop nổ đúng lúc trigger thật, playFalse giữ 0"). Lần chạy đầu rc=2 vì `scripts/playfalse-trigger255.test.ts` thiếu sau sed-copy (runner có, test source không) — output lần lỗi GIỮ NGUYÊN trong `playfalse255-out-attempt1.txt`; đã tạo file test bằng sed từ 254 (0 chuỗi "254" còn sót), chạy lại rc=0 (canonical `playfalse255-out.txt` = attempt2). Bài học P4-254 (giữ output lần lỗi trước khi retry) đã làm theo.
- **Guard (A) — A/B:** rc=0, **27 ✓** (9 test P3 A–I chạy lại độc lập trên file test P3 + 18 check P4-AB). FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0 relStart=0; NOFIX loop1 pc=1 po=1 hlr=0 pf=1 hbr=1; loop2 cả hai pc=0 hlr=1 pf=0. **P4-AB: PASS** — fix (A) đổi chữ ký 241 (pf+1,hbr+1,po+1,pc+1,hlr+0) thành (pc+1,hlr+1,pf 0); cùng trigger, cùng hình học. (254: 24 ✓ — 255 thêm 3 test G/H/I của P3 cho fix 255.)
- **(A) cơ chế:** RMS=0 (A) = 0 mẫu, 0 chuỗi ≥3 ở cả 6 pass (§3 #12) — fix (A) có tác dụng ở cấp đo thật (141 → 0). Đề xuất chuỗi (A) 0 → 1 (KHỞI ĐỘNG LẠI) — parent quyết ở §14.2-255. Chứng minh unit trước/sau: P3-255 §13.1 (bản 254 tái dựng test G/H FAIL — disconnect = 1 sau 800/750 ms wall; bản 255 PASS — disconnect = 0). P4-255 A/B độc lập trên bản 255: G/H PASS.
- **Mục theo dõi còn lại:** 1 `setTimeout` sống tại `reverseAudio.ts:644` trong `playSegment` (dọn fade-out crossfade) — P3-254 §13.1 phán LÀNH; test I guard hồi quy PASS (đoạn cũ vẫn bị ngắt sau fade). Không có bằng chứng mới nào chống lại phán LÀNH ở 255 (RMS=0 (A) = 0).
- **W1:** P4 không quan sát vi phạm W1 nào (T4 sở hữu W1). T4 vẫn poll chờ gate0 lúc 03:36:49Z; P3-255 §13.2 ghi "W1: 0 cửa trong đợt 255 tính tới lúc P3 đóng" (T5-255 cũng ghi "W1: 0 cửa lúc nộp"); gate-check của P4 CLEAN mọi lần tới 03:49Z.

## §5. Batch + kiểm chứng

- tsc-fromroot rc=0, tsc-appsweb rc=0, parity-test **40/40 PASS** rc=0, wide-rederive rc=0 (KẾT HỢP 20/20 | band 20/20 | WIDE 20/20).
- tsc-fromroot lần đầu rc=1 — sai lệnh của P4 (`tsc --noEmit` từ repo root, không có tsconfig gốc → in help). Output lần lỗi GIỮ trong `tsc255-fromroot-attempt1.log` (4.812 B); chạy lại lệnh chuẩn `npx tsc --project apps/web/tsconfig.json` rc=0, log 0 B (canonical `tsc255-fromroot.log` = attempt2). Ghi chú: một lệnh exec giữa chừng bị service restart ngắt (03:41Z) — P4 kiểm lại sau restart: attempt2.log 0 B (tsc im lặng = không lỗi), rồi mới copy sang tên canonical; không chạy lại thừa.
- **KHÔNG build vite:** P1 rebuild bundle theo từng run + preview của P2 có thể đang chạy; build của P4 có thể đổi dist dưới preview của P2 hoặc va chạm rebuild của P1 (lý do như 254).
- Script repo mới đợt này (đều qua kiểm tra): `scripts/parity255-run.mjs`, `scripts/parity255-run-test.mjs`, `scripts/playfalse255-run.mjs` (tạo đầu đợt, `node --check` OK, 0 chuỗi "254" còn sót), `scripts/playfalse-trigger255.test.ts` (MỚI — tạo 03:46:51Z sau lỗi mock attempt1; esbuild bundle OK qua mock run). P4 không đổi dist (quét DECODE: dist 0 file đổi trong S1+D1). Lưu ý: dist build lại 03:34:29Z SAU D1 thành bundle mới `index-DG2okmXj.js` (1.812.167 B, md5 `f29f2c8ab4e425a311490a9d9d0d1bfe`) do luồng khác — ngoài cửa đo P3; số đo 255 gắn với `B9JKPcR3` (P3-255 §0).

## §6. Tuân thủ bài học + nhật ký gate + quét DECODE

- **Không xóa log probe giữa đợt:** giữ toàn bộ log (fail-stop 210 B; playfalse mock attempt1; tsc-fromroot attempt1).
- **Không dùng `find -newerBt`:** quét DECODE bằng `stat -c %W` (script mới `decode-scan255.py`) trên **390.988 file** (hidden_files 232.130 + repo-1 158.858); dump đầy đủ `birth-scan255-all.txt` 61.676.210 B.
- **Quét DECODE (P4, chạy 03:43:32Z, gate CLEAN):** S1 [02:47:02Z, 02:50:28Z] mtime hidden_files 8 file (P1 7 + T8 1 — đều là scratch của luồng khác, không phải repo-1) + repo-1 2 file (xem L3); S1 birth hidden_files 7 file (P1 6 + T8 1), repo-1 1 file (audio-probe-255.mjs của P3); G1 0 file mọi nơi; D1 mtime hidden_files 2 file (T7 — xem L4), repo-1 0; D1 birth 0; dist/ 0 file đổi trong S1+D1. Khớp P3-255 §13.2 sau khi hòa giải L3/L4.
- **Tuân thủ gate ghi file:** 0 lần ghi trong cửa DECODE/W1; mọi lần ghi đều kiểm gate trước (kit 02:39–02:43Z trước S1; N2a 02:39–02:44Z trước S1; phân tích P3 03:30–03:47Z sau D1; LIMITS này sau D1, gate CLEAN 03:49:07Z). Ghi chú trung thực: `n2a255-extract.txt` viết ~02:45Z mà không kiểm gate tường minh trước, nhưng quét marker lúc 02:46:37Z cho thấy marker vắng và S1 bắt đầu 02:47:02Z — không có vi phạm thực tế, chỉ thiếu bước kiểm.
- Kit: copy scratch 254→255, sed 254→255; sửa live: r2p glob thiếu round254-p3 (đã thêm lại — cùng họ lỗi P4-254 đã sửa cho round253); n11b baseline 253→254 (thêm b 2,430 + c 2,237 → CHUẨN n=69 tổng 215,650 mean 3,125 median 2,473 PASS 61/69; THAM CHIẾU P4 n=74 tổng 233,203 mean 3,151 median 2,452 PASS 65/74); comment "FIX P4-255 (23:43Z)" sai nhãn đã sửa (đó là fix của P4-254, sed đổi nhãn); phase255 lần đầu chạy không argv in 0 byte — chạy lại với 6 đường dẫn probe JSON; clamp-scan band (iii) [300,2,300,6] → [300,1,300,6] theo (b)-252 (xem L2); playfalse-trigger255.test.ts thiếu sau sed-copy (xem §4).
- **Lỗi kit cùng họ (cần sửa quy trình):** P3-255 sót `concurrency255.py` khi copy kit tay → sampler v2 không chạy thật dù early-rate 40,0% (§3 #15); P4-255 sót `playfalse-trigger255.test.ts` + band clamp cũ. **Bài học đứng mới (cả hai luồng): copy kit bằng danh sách tay sẽ sót file — từ 256, kiểm kit bằng `comm` giữa danh sách file script 2 đợt TRƯỚC khi chạy.**

## §7. Nợ cho 256

1. **Pooled-3 255 CHỜ P1-255** (xem §2) — T10/P4-256 hoàn tất khi P1 nộp.
2. **P4-256:** kiểm kit bằng `comm` trước khi chạy (xem §6); port mọi fix band/classifier của P3 ngay từ kit (band clamp [300,1, 300,6] đã sửa ở 255).
3. **T7 (bàn giao từ 253/254):** cơ chế claimed/finished được điền sau VÀ bị revert — T7 phải đọc lại trước khi phán, không dùng số đọc cũ (cả hai chiều). P4-254 đã ghi: claimed của 3 run 356a3fa1/add274a7/99f456df trở lại NULL trong đợt 254 sau khi ĐƯỢC ĐIỀN (= finished, cf 0) trong đợt 253; phantom 18 → 21; sub-60 28 → 26 run.
4. **Parent quyết:** (a) chạy bù sampler cho b/c/d hay không (P3-255 §10.4 — driver đã đóng, D1 là cửa duy nhất); (b) chuỗi (A) 0 → 1; (c) chuỗi cải thiện drift VỀ 0 (đứt ở 255: 252→253→254 cải thiện 111/633/624 → 68/436/431 → 39/236/235, rồi 255 tệ hơn 102/684/675 do tải).
5. **P3-256:** kiểm đường dẫn Chrome trước smoke (chromium-1255 mất ở 255; probe sửa sang 1254); giữ base N11b n=69 (0 điểm mới ở 255).

---
*P4-255 — nộp 03:51Z 08/12/2026 (trước hạn nộp sớm ~04:35:51Z). KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả/mock/placeholder.*
