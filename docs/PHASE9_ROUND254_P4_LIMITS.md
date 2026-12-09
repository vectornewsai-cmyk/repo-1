# PHASE 9 — ROUND 254 — P4 LIMITS (harness N2a + đối chiếu P3 + pooled-3)

## §0. Tóm tắt sản phẩm (1 dòng)

Stabilize MAE pooled-3 **14,87 ≤ 15 — ĐẠT lần đầu** (253: 19,20); stab10 pooled-3 15,06 sít sao vượt 0,06; N2a lần 56 vẫn HOLD UNMET (55/56 ×3, AM 0,5339 > 0,35 — bit-identical 250→254); P3 đối chiếu **17/17 KHỚP** (có 2 caveat định nghĩa, không phải lỗi đo); guard (A) mock + A/B 24 ✓ nhưng RMS=0 (A) 141 mẫu — chuỗi (A) vẫn 0; **phát hiện phương pháp: số stab15/stab21 của P1 gồm cả slot alias `-vs-stab20`** — headline stab10 15,06 không đổi, P4 tính lại t-only cho pooled-3 đứng.

Neo: agg-253 `docs/PHASE9_ROUND253_LIMITS.md` 68.196 B / md5 `2668cb51`, §14.2 (a)–(q) đầy, ĐỢT SẠCH #34, tổng điền sẵn GIỮ 41, (q) parent-253 = 41. r253 = 13/36/36/34; 204–253 = 622/2.862/2.692/2.648.
Reboot #35: #215 → #216 lúc 23:34:44Z 07/12 (btime 1796686484, boot_id `0253524d-e2a3-45bd-ae99-398d9197a91c`), ~67 s trước khi đợt mở. Boot #216 còn sống lúc kiểm cuối 01:13Z.
Cửa DECODE thực (từ log P3): S1 [23:58:01Z, 00:00:57Z] (smoke, exit=0), G1 [00:00:57Z, 00:02:13Z] (76 s), D1 [00:02:13Z, 00:31:18Z] (marker GO 00:31:18Z). Marker S1 = +22m10s sau khi đợt mở — KHÔNG sớm (mốc 10 phút là 23:45:51Z). Cửa W1 mở 00:36:02Z (T4 attempt 3), đóng ~00:41Z.

## §1. N2a lần 56 — HOLD UNMET, lần thứ 56

- Chạy 23:40:08–23:42:53Z, gate CLEAN, rc=1 mỗi lần (đúng kỳ vọng khi HOLD UNMET): **55/56 ×3**.
- worstErr 0,39800236722239146 (PASS ≤0,5); worstAM 0,533859756390392 (FAIL >0,35); worstSB 0,16009137668798298 (PASS ≤0,25).
- **Bit-identical với 250/251/252/253** — 254 không đổi gì ở N2a.
- Reports `parity254-report-run{1,2,3}.json`, md5 `fbec9506` / `d6443ddf` / `76a684da`; kích thước 101.918 / 101.918 / 101.916 B. Diff vs 253: chỉ `generatedAt` + `ffmpeg_audio_only_decode_s` trong ghi chú N11b (phương sai wall-clock đã biết).
- Quyết: KHÔNG chạy probe MAE headed của P4 đợt này — không có trong brief; headline pooled-3 là của P1 (A/B/C); probe thứ 4 chỉ thêm tải trong lúc P1 đo lại dưới tải nhẹ (bài học 253: 2 probe song song → FPS lệch 11,09). Thay vào đó: đối chiếu độc lập trên file `.rgb` của P1 (§2).

## §2. Pooled-3 — tính lại từ đủ manifest P1 A/B/C (P4 độc lập)

Manifest dùng (đọc trực tiếp từ `hidden_files/round254-p1/headed-parity-run{A,B,C}/probe-254-p1-parity-results.json`):

| run | when (Z) | pass | labelMode | blurHalf | validity | attempts | loadAvgStart | loadAvgFps |
|---|---|---|---|---|---|---|---|---|
| A | 00:56:04 | 25 | auto | 0 | 23/23 | 1→19 / 2→3 / 3→1 | 1,36 / 1,63 / 1,79 | 1,18 / 1,95 / 1,94 |
| B | 01:08:49 | 25 | auto | 0 | 23/23 | toàn attempt 1 | 1,91 / 2,55 / 2,30 | 1,04 / 1,38 / 1,83 |
| C | 01:24:14 | 25 | auto | 1 | 23/23 | 1→19 / 2→4 | 2,96 / 2,08 / 1,95 | 0,47 / 1,37 / 1,66 |

P4 compare trên `.rgb` đã copy về `headed-parity-p1run{A,B,C}/`: **KHỚP 22/22 slot chung, diff 0, cả 3 run** (slot comb seek là của riêng P1, không có trong compare P4).

MAE theo run (trung bình 3 giá trị t1/t2/t3, LOẠI slot alias — xem §2.1):

|  | stab10 | stab15 | stab21 | bal | pooled-9 (stab 10/15/21) |
|---|---|---|---|---|---|
| run A | 15,3369 | 14,5931 | 15,8727 | 17,1091 | 15,2676 |
| run B | 14,9039 | 17,4212 | 12,2274 | 14,6144 | 14,8508 |
| run C | 14,9506 | 16,0440 | 12,5102 | 17,4815 | 14,5016 |
| **POOLED-3** | **15,0638** | **16,0194** | **13,5368** | **16,4017** | **14,8733** (27 giá trị) |

- **Headline stab10 pooled-3 = 15,06 — KHỚP P1 đúng từng số** (P1 LIMITS 23.345 B / md5 `505510b0a1fed439134d6d7fdd5b3501`, nộp 01:28Z: "15,06 (A 15,34 / B 14,90 / C 14,95)"). **KHÔNG ĐẠT ≤15 — chỉ vượt 0,06**; 2/3 run riêng đã ≤15. Cải thiện lớn so với 253 (19,20).
- **Stab pooled-3 (27 giá trị t) = 14,8733 ≤ 15 — ĐẠT.** stab21 pooled-3 13,5368 ≤15 ĐẠT; stab15 16,0194 và bal 16,4017 chưa đạt.
- Slot xác định (A/B/C): noisy720 5,0192 / 5,0192 / 5,2495; noisy1080 4,9827 / 4,9827 / 4,8134; deint0 2,4 ×3; comb 5,9111 / 5,9111 / 5,9985; static720/stab10 2,2931 / 2,2926 / 2,2925 (A/B giống hệt 253; C lệch do blur-half — đúng kỳ vọng). Comb seek (P1-only): A 9,5536 / 5,9111 / 10,7477; C 9,6244 / 5,9985 / 10,8175 (B xem file P1).
- `none`: A 14,7502 / B 2,2566 / C 14,7502 — artefact khung hạ cánh (đã biết, P1 §3.3): cùng snapshot `none` mà hạ cánh khác khung thì MAE lệch 12,5. shaky1080/bal 24,0336 / 18,4821 / 15,0627; stab6 23,3101 / 21,7739 / 19,9 (cải dần A→B→C).

### §2.1. PHÁT HIỆN PHƯƠNG PHÁP — số stab15/stab21 của P1 gồm cả slot alias `-vs-stab20`

P1 §5 bảng MAE ghi stab15 A/B/C = **14,97 / 16,21 / 16,12** và stab21 = **16,37 / 12,87 / 12,44**. P4 tính lại từ chính compare rows của P1:

|  | P1 (gồm alias) | P4 (chỉ t1/t2/t3) | alias `-vs-stab20` |
|---|---|---|---|
| A stab15 | 14,9682 → 14,97 | 14,5931 | 16,0935 |
| A stab21 | 16,3708 → 16,37 | 15,8727 | 17,865 |
| B stab15 | 16,2058 → 16,21 | 17,4212 | 12,5599 |
| B stab21 | 12,8686 → 12,87 | 12,2274 | 14,7922 |
| C stab15 | 16,124 → 16,12 | 16,0440 | 16,3637 |
| C stab21 | 12,4434 → 12,44 | 12,5102 | 12,2429 |

- Mỗi mức stab15/stab21 có **4 slot**: t1/t2/t3 + 1 slot `-vs-stab20` (so sánh chéo variant, không phải mẫu t). P1 lấy trung bình cả 4; P4 lấy trung bình 3 giá trị t — đúng định nghĩa pooled-3 của 253 (9 giá trị/run cho stab10; stab10 không có alias nên khớp tuyệt đối).
- Hệ quả: "stab pooled" theo run của P1 (15,56 / 14,66 / 14,50) dùng số gồm alias; P4 t-only là **15,2676 / 14,8508 / 14,5016**. Pooled-3 theo P1: stab15 15,77 / stab21 13,89; theo P4: **16,02 / 13,54**.
- **Kết luận pooled stab ≤15 KHÔNG đổi theo cả hai định nghĩa** (P4 14,87; P1-gồm-alias 14,91). Headline stab10 15,06 không bị ảnh hưởng. **Quy tắc đứng từ 255: mean theo mức stab CHỈ dùng t1/t2/t3; slot `-vs-stab20` là số so sánh chéo riêng, không gộp vào mean.**
- P1 §3.2 dòng "stab pooled 9 giá trị B/C (14,99/14,17) tốt hơn A (14,97)": P4 **không tái tạo được** từ compare rows dưới cả 3 định nghĩa đã thử (t-only 14,85/14,50; gồm-alias 14,66/14,51; trung bình 11 giá trị 14,64/14,51) — P1/T10 làm rõ nguồn số này.

## §3. Đối chiếu P3 — 17/17 KHỚP (số độc lập của P4)

P3-254 LIMITS nộp 00:55Z: 33.444 B / md5 `2ea84d692e1f70d8d0a02e41b4e78358`. P2-254 LIMITS nộp 01:22Z: 44.816 B / md5 `1c516f801d7bdaaa09fb96d9abaa90a4`.

| # | Mục | P3 | P4 độc lập | Kết luận |
|---|---|---|---|---|
| 1 | Records | 43.979 (driver 39.087 + smoke 4.892) | 43.979 | KHỚP |
| 2 | playOk End-def / ph1-def | 1.544 / 175; 1.074 / 86 | 1.544 / 175; 1.074 / 86 | KHỚP |
| 3 | playOk End theo pass | a 281 / b 281 / c 283 / d 280 / long 419 / smoke 175 | y hệt | KHỚP |
| 4 | playOk ph1 theo pass | a 186 / b 189 / c 190 / d 191 / long 318 / smoke 86 | y hệt | KHỚP |
| 5 | playFalse | 0 | 0 | KHỚP |
| 6 | J live ph1 | 29/29 (long 9, a/b/c/d 5) | 29/29 | KHỚP |
| 7 | Flush ≥6s ph1 / mọi pha | 0/34; 0/49 | 0/34; 0/49 | KHỚP |
| 8 | Clamp | driver 45 sự kiện Δ52, toàn (iii) mép trên; smoke 10 sự kiện Δ10, có 1 KHAC (ph2 idx 4299, ph=270,5) | y hệt | KHỚP |
| 9 | Replay | 1 (smoke ph2; driver 0) | 1 | KHỚP |
| 10 | N11b | 67→69 (+b 2,430, +c 2,237 đủ điều kiện; a 1,788 load1 1,52, d 2,023 load1 1,24, long 2,618 load1 3,74 KHÔNG đủ; tổng 210,983→215,650, mean 3,149→3,125, median 2,475→2,473, PASS 59/67→61/69; THAM CHIẾU P4 n 72→74, tổng 228,536→233,203) | y hệt | KHỚP |
| 11 | Re-decode [270,300] | 4/5 nhanh hơn: long −574, a +166 CHẬM HƠN, b −308, c −135, d −13 ms; cộng dồn 134/175 → 138/180 | y hệt | KHỚP |
| 12 | RMS=0 (A) | 141 mẫu (driver 135: long 62, a 11, b 33, c 23, d 6; smoke 6), 24 chuỗi ≥3 (117 mẫu) — KHÔNG SẠCH; chuỗi (A) vẫn 0 (đứt từ 253) | y hệt | KHỚP |
| 13 | PFR | 0/297 | 0/297 | KHỚP |
| 14 | Demux max | driver 686 ms (pass a rebuild #4) → pool GIỮ 65; smoke max 348 ms | y hệt | KHỚP |
| 15 | Sampler v2 | KHÔNG CHẠY (early-rate long+a 0/16 = 0,0%) | 0/16 | KHỚP |
| 16 | Drift | 39 cluster / 238 raw (P4) / 235 filtered | xem caveat (1) | KHỚP (định nghĩa) |
| 17 | J15 / r2p / loop counters | J15 0/1.293, margin 0,318 s KHÔNG ĐỔI (lần 19); J15>15 s 530 (giữ), J12>12 s 658 (giữ), 24 real; D-san12 miss 3/1.293 (224-a #1, 226-c #7, 252-long #1); H1/H4 miss 1/1.293 (226-c #7); r2p pool 1.293 rebuild (215 file); loopAheadScheduled driver 2.031 / Adopted 489 / holdLoopRestart 1 (chỉ pass b); playOk + Adopted = 1.544 + 489 = 2.033 (≈ 2.021 ở 253) | y hệt | KHỚP |

Script recount của P4 đã kiểm chứng trên đợt 251 (tái tạo đúng 27.899 / 1.828/199 / 1.296/87).

**Caveat (1) — drift raw:** P4 đếm 238 raw, P3 đếm 236 — khác ngưỡng rms (P4 dive S2 rms>0; P3 analyze rms>0,05): đúng 2 record gần-im-lặng, long idx 3211 (rms 0,0337, drift −0,511) và d idx 1117 (rms 0,0325, drift −0,719). Phương pháp đã kiểm chứng: tái tạo đúng 253 (116/100/51/52/117 = 436). Không phải lỗi đo.

**Caveat (2) — quét DECODE:** lần quét đầu dùng `find -newerBt` — KHÔNG HỖ TRỢ trên hệ này ("This system does not provide a way to find the birth time of a file"; lỗi bị python capture nuốt lặng) nên mục birth ra 0 giả. Quét lại bằng `stat -c %W` trên 371.336 file: **S1 0; G1 đúng 1 file (T2 `round254-t2/blind254-hidden_files.txt`, birth 00:01:07Z, mtime 00:32:29Z, 7.395.833 B — script liệt kê chạy xuyên G1+D1); D1 0.** Quét mtime hợp lệ: S1/G1/D1 đều 0; repo-1 0; dist 0 thay đổi. Khớp P3-254 §13.2. **Bài học đứng: không bao giờ dùng `find -newerBt` để quét birth; dùng `stat -c %W`.**

**Ghi chú replay:** replay 319 của 253 đếm RECORD, 254 đếm EVENT — không so trực tiếp. Phương pháp P4 nhất quán 253→254: holdLoopRestart 319→1 (253 ph1 theo pass 61/59/55/64/85, smoke 16; 254: 0/0/1/0/0, smoke 0) vì loopAheadAdopted đã thay tick restart (P3-254 §10.6 làm rõ).

**Nguyên nhân hồi quy (A)** (từ P3-254 §13.1): fix schedule-ahead lên đợt 254; `playSegmentAt` dùng `setTimeout` (đồng hồ wall) để ngắt segment đang phát trong khi duration tính theo đồng hồ audio; audio clock chậm hơn wall 50–500 ms khi tải nặng nên timeout bắn sớm ~100–140 ms (theo audio-time) → im lặng tới khi segment kế bắt đầu. Fix cho 255: bỏ `setTimeout` disconnect trong `playSegmentAt`. Bundle mới `index-D4T4KpUj.js` (1.811.716 B, md5 `c8869af57389c22f8933ae68abdaf165`), P3 build 23:57:22Z. **Bài học đứng: không bao giờ trộn timer wall-clock (`setTimeout`/`Date.now`) với duration đồng hồ audio.**

## §4. Fail-stop, F-253-P2-1, guard (A)

- **F-240-P4-1 (fail-stop) VẪN GIỮ:** 3× BLOCKED, rc=3, log 210 B (chạy lại 1 lần để lưu log).
- **F-253-P2-1 (append log trong S1): KHÔNG phán lại.** P4 không quan sát thấy tái diễn ở 254: quét DECODE S1 = 0 file; file volkey254-preview-run1–6.json của P2 ghi 00:46–00:54Z, sau khi D1 đóng 00:31:18Z.
- **File T2 trong G1** (mục §3 caveat 2: birth 00:01:07Z, mtime 00:32:29Z, 7.395.833 B) là sự kiện của T2 — để parent/T10 phán, cùng tiền lệ F-253-P2-1.
- **Guard (A):** mock rc=0 (VERDICT: fix đã kiểm chứng); A/B rc=0, **24 ✓** (6 test P3 A–F + 18 check P4-AB). Lần chạy A/B đầu rc=2 vì `playfalse-ab254-p4.ts` thiếu sau sed-copy (không nằm trong danh sách đổi tên) — đã copy + sed, chạy lại rc=0. Ghi chú trung thực: output lần chạy lỗi chỉ còn trong transcript exec, file giữ bản chạy lại thành công — bài học cho 255: giữ lại output lần chạy lỗi trước khi retry (cùng mẫu với log tsc-fromroot của 253).
- **W1:** P4 không quan sát vi phạm W1 nào (T4 sở hữu W1).

## §5. Batch + kiểm chứng

- tsc-fromroot rc=0 (đúng cwd ngay lần đầu), tsc-appsweb rc=0, parity-test **40/40 PASS** rc=0, wide-rederive rc=0 (KẾT HỢP 20/20 | band 20/20 | WIDE 20/20).
- **KHÔNG build vite:** P1 rebuild bundle theo từng run (`build254-runA/B.log`) + preview của P2 đang chạy (volkey254-preview-run1–6.json); build của P4 có thể đổi dist dưới preview của P2 hoặc va chạm rebuild của P1.
- 4 script repo mới đợt này (đã `node --check`, 0 chuỗi "253" còn sót): `scripts/parity254-run.mjs`, `scripts/parity254-run-test.mjs`, `scripts/playfalse254-run.mjs`, `scripts/playfalse-trigger254.test.ts`. P4 không đổi dist (quét DECODE: dist 0 thay đổi).

## §6. Tuân thủ bài học (h)/(k)-253 + nhật ký gate

- **Không xóa log probe giữa đợt:** giữ toàn bộ log (fail-stop log 210 B; playfalse-ab lần lỗi xem §4). Không lặp lại vụ xóa log attempt 1 mất 3 dòng FLAG-HIEN của 253.
- **Dive kiểm gate mới ngay trước:** cả 5 dive longA đều kiểm gate tươi trước mỗi lần (00:50:37–38Z CLEAN). Phân tích P3 chạy 00:49–00:50Z, sau khi D1 đóng.
- **tsc-fromroot đúng cwd ngay từ đầu:** rc=0 lần đầu, không lặp lỗi rc=127 rồi rc=1 của 253.
- **Tuân thủ gate ghi file:** 0 lần ghi trong cửa DECODE/W1; mọi lần ghi đều kiểm gate trước (kit 23:39–23:43Z trước S1; N2a 23:40–23:42Z trước S1; phân tích P3 00:49–00:50Z sau D1; compare runC + LIMITS này sau D1/W1 đóng). Gate-check cuối trước khi ghi LIMITS: 01:29:34Z CLEAN.
- Kit: copy 57 file scratch 253→254, sed 253→254; sửa live 2 lỗi sed-copy (glob r2p thiếu round253-p3 — đã thêm lại, nay 250/251/252/253/254; baseline n11b cũ — đã thêm kết quả 253: a 2,329 + d 2,064 + long 2,359 → CHUẨN n=67 tổng 210,983 mean 3,149 median 2,475 PASS 59/67; THAM CHIẾU P4 n=72 tổng 228,536 mean 3,174 median 2,474 PASS 63/72 — đã kiểm bằng test run).
- Lỗi live đã sửa: analyze/phase lần đầu fail do sai tên file smoke (tên thật `audio-probe-254-longA-300s-gop300-720p-smoke.json`, không có infix "normal-") — chạy lại OK.

## §7. Nợ cho 255

1. **P1/T10:** quyết định nghĩa mean stab — P4 giữ t-only (quy tắc §2.1); làm rõ số P1 §3.2 "(14,99/14,17)" không tái tạo được.
2. **P3/T1:** fix (A) — bỏ `setTimeout` disconnect trong `playSegmentAt` (P3-254 §13.1); kiểm lại RMS=0 (A) sau fix — chuỗi (A) vẫn 0.
3. **N11b cho 255:** cộng b 2,430 + c 2,237 của 254 (n=69, median 2,473, mean 3,125).
4. **T7 (đã bàn giao từ 253):** cơ chế claimed/finished được điền sau (phantom 21 → 18) — đọc lại trước khi phán.
5. **P4-255:** giữ lại output lần chạy lỗi trước khi retry; tiếp tục không dùng `find -newerBt`.

---
*P4-254 — nộp 01:31Z 08/12/2026 (trước hạn nộp sớm ~01:35:51Z). KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả/mock/placeholder.*
