# PHASE 9 — ROUND 224 — P4 LIMITS (parity harness + N2a lần 28 + drift chẩn đoán + N11b n=19 + sampler v2 ON)

P4 đợt 224 — luồng HARNESS/PARITY: harness + N2a + drift + N11b + r2p + playFalse. Editing Core — Audio Mixer, đợt thứ 34 theo hướng mới.
P4 lần 3 viết LIMITS này từ dữ liệu P4 lần 2 đã đo xong (harness ×3 + batch + phân tích qua waiter); P4 lần 2 kết thúc 01:42:46Z chưa đóng cờ (để lại waiter phân tích pid 9124 — waiter xong 01:44:39Z, mọi bước rc=0). KHÔNG đo lại harness.
Hạn cờ ~02:00Z, hạn cứng 02:35:51Z 01/12/2026.

## §0. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN

- **Harness 55/56 ×3, chỉ N2a CHƯA ĐẠT (lần thứ 28, y nguyên)** — xem §1/§2.
- **N11b n=18 → n=19** (1 điểm mới b-224 = 1,516 s); **median 2,601 → 2,592 s (ĐỔI lần thứ 2 liên tiếp)**; ĐẠT 17/19 — xem §7.
- **Sampler v2 BẬT LẦN ĐẦU** — early-rate sau pass a 16/21 = 76,2% (vượt ngưỡng 15% luật (f)-221); marker SAMPLER224-ON do P3 tạo 01:13Z — xem §5.
- **Drift 93 cụm** (chẩn đoán, không verdict — (j3)-217) — xem §6.
- **playFalse 0/6 pass** (5 probe + smoke) — chuỗi sạch tiếp tục; **PFR 0/126** (0/127 kể cả smoke); **J live 34/34**; **J15 pool 190 rebuild, 4 phân biệt thật (không đổi); J12 pool 233 rebuild, 11 phân biệt thật (+2 mới)** — xem §4/§8/§9.
- **RMS=0 (A) 3 mẫu đơn lẻ** (long 1, a 2 — đều trên #168 tải cao); (B) chuỗi ≥3 = 0 — xem §8, F-224-P4-1.
- **Kỷ luật cờ: W1 0 vi phạm; DECODE 0 vi phạm** (gate BLOCK 6 lần đúng luật; ABORT 0 lần) — xem §10.
- Điều kiện: (1) N2a GIỮ CHƯA (lần 28, quyết đứng của parent); (2) kết quả sampler v2 thuộc P3-224 (chưa đóng lúc P4 đóng) — T10 đối chiếu; (3) RMS=0 (A) 3 mẫu — theo dõi ở 225, chưa đủ mức điều tra.
- Nguồn quyết (kiểm trước khi viết, 01:45Z — KHỚP từng số với brief): aggregate-220 = 40.370 B / `82e10b4b`; 221 = 49.381 B / `4e2d74e6`; 222 = 47.705 B / `1f78e6ba`; 223 = 58.614 B / `33caa827` (bản parent); GAP = 1.526.656 B / `31b740e3` (sau §151 của T01-224 lần 3, 01:16:09Z).
- Chuỗi (q) ĐÚNG (đã đính chính): **T10-224 trước 251 → sau 252; điều phối-224 = 253; parent-224 (run 238) trước 253 → sau 254.** ENOSPC chuỗi **69 → 71** (KHÔNG phải 69→70). Không chép số (q) trong LIMITS T7-224 §11 (ghi sai 252→253).
- Boot: harness ×3 + batch trên **#168** (00:44–00:58Z); phân tích smoke + dive-long 01:05–01:07Z trên #168; analyze-long/a + dive-a 01:20Z trên **#169**; waiter (analyze/dive b/c/d, drift, r2p, n11b, phase) 01:42–01:44Z trên #169. Probes P3: long/a/smoke trên #168; b/c/d trên #169. Reboot #168 → #169 lúc 01:18:39Z (btime 1796087919, boot_id `07f147c2-…`); #168 sống 2h00m38s. LIMITS viết trên #169. Reboot KHÔNG cắt phép đo nào của P4 (harness xong trước reboot; phân tích xác định từ JSON probe).

## §1. Parity harness — 55/56 ×3, chỉ N2a (cả ba trên #168)

- Run1 00:44:15Z, run2 00:46:04Z, run3 00:47:19Z (GATE DONE; exit 1 của runner là kỳ vọng khi có case CHƯA ĐẠT — N2a — không phải lỗi chạy, như 222/223). generatedAt: 00:44:11Z / 00:46:00Z / 00:47:15Z.
- **Cả ba lần: 55/56 ĐẠT; chỉ N2a-pitch-artifact-440 CHƯA ĐẠT; GHI NHẬN (không verdict): 11.** Tổng 67 results = 55 ĐẠT + 11 GHI NHẬN + 1 CHƯA ĐẠT (total 56 = 55 ĐẠT + 1 CHƯA ĐẠT; 11 GHI NHẬN ghi thêm, không tính vào total — như 223).
- Diff run1↔run2↔run3 (kiểm bằng python so từng trường của 67 results): CHỈ các giá trị `ffmpeg_audio_only_decode_s` — 4 case N11b-decode-time (chirp-70s: 1,21 / 0,403 / 0,266 s; longA-300s: 6,147 / 1,166 / 1,122 s; longA-polluted-load44: 8,615 / 1,119 / 0,978 s; longB-300s: 8,904 / 1,143 / 1,384 s) — jitter đo ffmpeg trực tiếp, cùng mẫu đợt 222/223. **Lưu ý: giá trị ffmpeg lần 1 CAO HẲN lần 2/3** (lần 1 chạy lúc hệ thống còn tải cao sau cửa W1; lần 2/3 máy đã rảnh hơn). Mọi verdict + mọi số khác giống hệt (kể cả N2a — xem §2).
- JSON: `parity224-report-run1.json` (101.917 B / `35bd025c73d664807974c02387852a3f`), run2 (101.918 B / `1f714d7687d963064ed34b56a906d043`), run3 (101.918 B / `5ec9fffb87d263e5f627d1f99e59f270`). md5 khác nhau chỉ vì generatedAt + 4 số timing ffmpeg trên.
- 11 case GHI NHẬN (không verdict — như 223): Rrel-sigma-5/10/15 (R_rel worst 0,149/0,095/0,109 vs bar 0,15 — nợ (a1)-199); N13-fps-source-media; N1-telephone-gain-headed, N2-headed-pitch, N2c-pitch-220m12-headed, N9b-pitch-curve-headed, N12-psola-pitch-curve (chưa có headed-voice209.json, code voice đã đổi — không verdict từ số WSOLA cũ); S6b-reverse-video-boundary (worst MAD 33,195, off tối đa 1 khung — theo P4-192 §4.2); N11a-drift-ceiling-headed-chirp-70s (drift S2 max 0,184 s; 0 cụm vượt bar).

## §2. N2a — lần thứ 28, y nguyên (bit-identical)

- worstErr **0,39800236722239146 st** (bar ≤0,5 — ĐẠT), worstAM **0,533859756390392** (bar ≤0,35 — RỚT), worstSB **0,16009137668798298** (bar ≤0,25 — ĐẠT); +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 domFreq 215 Hz err −0,398 st AM 0,525. Số N2a giống hệt cả 3 lần chạy đợt 224 và giống hệt đợt 206–223 (lần 28 liên tiếp cùng một điểm rớt AM) — chẩn đoán P4-205 vẫn đứng: AM rớt là giới hạn cấu trúc của 2-delay (triệt tiêu chồng lấn tại crossfade 50/50), không sửa được bằng tham số. Quyết (A) của parent: **GIỮ N2a CHƯA** ((a4)-205/(r)-208).
- Sim đã kiểm chứng với số Chrome của P1-191/P1-192 (OfflineAudioContext): +12@440 sim 889 Hz (+0,18 st) vs Chrome 890,0–890,6 Hz (+0,20–0,21 st); −12@440 sim 215 Hz (−0,40 st) vs Chrome 213,9–215,0 Hz (−0,40–−0,49 st).

## §3. Batch — tsc sạch, vite PASS, suite 40/40, wide 20/20 (trên #168, qua gate)

- tsc-fromroot: BLOCK 6 lần rc=3 (00:50:24Z–00:55:25Z — cờ DECODE của P3 đặt lúc đo long/a; không có việc nặng nào chạy), rồi rc=0 lúc 00:57:05Z. tsc-appsweb rc=0 ngay lần đầu (00:57:55Z). **tsc 0 lỗi (cả 2 lần).**
- vite build PASS 00:58:20Z (14,44 s, 298 modules); bundle md5 **`15532c1a53ee3ff2818811b5298c1b41` — Y HỆT 214–223** (code ship không đổi).
- Parity test PASS **40 test** (00:58:35Z, `parity224-run-test.mjs`); wide re-derive **20/20** (KET HOP 20/20, band 20/20, WIDE 20/20; −12 maxAM 0,240, max|errSt| 0,030). BATCH224 DONE 00:58:46Z.
- Runner mới đợt này (sed từ bản 223): `scripts/parity224-run.mjs` (1.994 B / `02b5451000745ee96c57a41a6ec74b94`), `scripts/parity224-run-test.mjs` (1.414 B / `027a83b4060a224af2380d8a817fcae3`) — xem paths §12.

## §4. Phân tích probe — J live 34/34, decode chậm ở long/a trên #168

| pass | boot | records pha1+pha2 | rebuild pha1 | decode đầu (s) | loadPreClick → load cuối (load1) | holdMax (s) | RMS=0 (A)/(B) | PFR | playFalse pha1/pha2 | J live pha1 |
|---|---|---|---|---|---|---|---|---|---|---|
| long | #168 | 6430 (4822+1608) | 12 | 6,212 | 5,84 → 5,84 | 3,706 | 1 / 0 | 0 | 0 / 0 | 12/12 |
| a | #168 | 4337 (2807+1530) | 7 | 4,992 | 3,19 → 3,14 | 4,432 | 2 / 0 | 0 | 0 / 0 | 7/7 |
| b | #169 | 7239 (4817+2422) | 5 | 1,516 | 0,72 → 3,43 | 1,901 | 0 / 0 | 0 | 0 / 0 | 5/5 |
| c | #169 | 7295 (4674+2621) | 5 | 2,124 | 1,95 → 1,20 | 1,800 | 0 / 0 | 0 | 0 / 0 | 5/5 |
| d | #169 | 6807 (4510+2297) | 5 | 1,899 | 2,89 → 4,82 | 1,800 | 0 / 0 | 0 | 0 / 0 | 5/5 |

- **J live pha1: 34/34, 0 trượt** (preload dùng 15 s mọi ca trừ long #1 19,636 s, #10 15,661 s, #12 22,252 s; a #1 15,976 s — đều đủ). Cắt đuôi pha1: 0 mọi pass.
- Decode đầu long/a chậm hẳn (6,212 / 4,992 s) so với b/c/d (1,516 / 2,124 / 1,899 s) — cùng nguyên nhân tải cao trên #168 (xem §5). Re-decode [270,300]: long lần 2 nhanh hơn/chậm hơn xen kẽ (xem r2p §9); a #1 4,992 → 12,484 ms (chậm hơn — flush tăng).
- playClamped pha1: long 6, a 0, b 8, c 6, d 6 (tổng 26); pha2: long 2, a 2, b 3, c 7, d 6 (tổng 20); tổng 46 (223: 53) — chỉ ghi nhận, chưa có ngưỡng verdict.
- Đối chiếu P3: 5 log analyze của P4 (`analyze224-normal-{long,a,b,c,d}-p4.log`) chứa nguyên văn từng dòng trong `analyze224-all.log` của P3 (theo mẫu 223 — P3-224 chưa đóng nên đối chiếu cuối thuộc T10; P4 đã tính độc lập bằng script riêng).

## §5. Sampler v2 — LẦN ĐẦU VƯỢT NGƯỠNG 15% → ON (F-224-P4-2)

- **Early-rate sau pass a (pha1 long+a): flush ≥ 6 s ở 16/21 decode = 76,2%** (long 10/13: [11287, 8742, 9046, 10502, 11923, 11909, 11875, 10086, 8894, 7084] ms; a 6/8: [12484, 7522, 9562, 11977, 13398, 8071] ms) — **VƯỢT XA ngưỡng 15% luật (f)-221 → sampler v2 BẬT.** Đây là lần đầu vượt ngưỡng kể từ khi luật (f)-221 áp dụng (222 + 223 đều ≤15%; 223: 1/15 = 6,7%).
- Marker **`SAMPLER224-ON`** (0 B) do P3 tạo lúc 01:13Z trong `hidden_files/round224-p3/` — ngay sau pass a xong (01:12:46Z). P4 xác nhận độc lập early-rate từ JSON probe (script phase224-p4.py + n11b224-p4.py — cả hai đều 16/21).
- Full-round: flush ≥ 6 s ở **20/57 decode ends = 35,1%** (long 12/17, a 8/13, b/c/d 0/9 mỗi pass — tất cả flush chậm đều ở long+a trên #168; 223: 1/48 = 2,1%).
- Chẩn đoán: decode chậm tập trung ở long+a vì tải cao trên #168 — loadPreClick 5,84/3,19; load1 trong lúc rebuild ở pass a lên tới 7,61 (theo probe-224-longA-normal-a.log); decode đầu 6,212/4,992 s vs 1,5–2,1 s ở b/c/d trên #169 (load mở 0,72–2,89). Không phải lỗi code (bundle không đổi) — là tải máy.
- Kết quả sampler v2 thuộc P3-224 (chưa đóng lúc P4 đóng) — P4 chỉ xác nhận marker ON + early-rate độc lập. T10 đối chiếu với P3-224 khi đóng đợt.

## §6. Drift — 93 cụm (chẩn đoán, không verdict — (j3)-217)

- Số cụm đợt 224: **long 30, a 28, b 14, c 12, d 9 — tổng 93** (223: 82; 222: 94; 221: 143; 220: 89; 219: 97; 218: 119; 217: 103; 216: 107; 215: 96). Trong khoảng lịch sử, không có gì bất thường về tổng.
- Vượt bar S2 (drift-stats + dive khớp từng số — KHÔNG chênh như 223-long 5 mẫu): long overBar 156 (FROZEN 144 / MOVING 12), a 122 (121 / 1), b 165 (160 / 5), c 106 (102 / 4), d 66 (63 / 3) — tổng 615 mẫu vượt bar.
- THO med / p90 / max: long 0,126 / 0,415 / 0,852; a 0,222 / 0,437 / 0,781; b 0,141 / 0,367 / 0,959; c 0,119 / 0,333 / 0,893; d 0,122 / 0,274 / 0,696.
- max|drift|: long +0,852; a +0,781; b −0,959; c −0,893; d −0,696. max MOVING: long +0,852; a +0,781; b −0,730; c −0,859; d −0,526.
- Ngữ cảnh tải/decode từng pass: long loadPreClick 5,84, decode đầu 6,212 s, 30 cụm; a 3,19 / 4,992 s / 28 cụm; b 0,72 / 1,516 s / 14 cụm; c 1,95 / 2,124 s / 12 cụm; d 2,89 / 1,899 s / 9 cụm.
- Đọc chẩn đoán: **không có quan hệ đơn điệu giữa tải máy và số cụm** trong 5 pass đợt 224 (long tải cao nhất 5,84 mà 30 cụm; a 28 cụm với tải 3,19; b tải mở thấp nhất 0,72 mà 14 cụm; d tải cuối 4,82 mà chỉ 9 cụm). Cùng code không đổi (bundle `15532c1a`), số cụm dao động 82–143 giữa các đợt và 9–30 giữa các pass cùng đợt. P4 KHÔNG kết luận ĐẠT/CHƯA trên drift; chỉ ghi số + ngữ cảnh.

## §7. N11b — n=18 → n=19 (1 điểm mới: b-224)

- Baseline n=18 kiểm lại khớp từng số P4-223 §7 / P3-223: tổng 61,191; mean 3,400; median 2,601; ĐẠT 16/18. (Bài học §7-223 đã áp dụng: baseline lấy từ kết quả n của đợt TRƯỚC, không sed mù.)
- Điểm mới duy nhất: **b-224 = 1,516 s** (boot #169, loadPreClick 0,72 < 1,2 → eligible). long (6,212 s, load 5,84) + a (4,992 s, load 3,19) KHÔNG eligible (load ≥ 1,2); c (2,124 s, load 1,95) + d (1,899 s, load 2,89) KHÔNG eligible.
- **n=19: tổng 62,707; mean 3,300; median 2,592 (ĐỔI — lần thứ 2 liên tiếp đổi sau 223: 2,610 → 2,601 → 2,592); ĐẠT 17/19.** Phân phối đã sắp: 1,296 / 1,516 / 1,887 / 1,907 / 1,988 / 2,193 / 2,277 / 2,473 / 2,475 / **2,592** / 2,610 / 2,640 / 2,851 / 4,519 / 4,561 / 4,621 / 4,693 / 6,734 / 8,874.
- Lưu ý: điểm b-224 đo TRÊN #169 sau khi sampler v2 bật; không ảnh hưởng tính eligible (luật đứng chỉ dùng loadPreClick < 1,2). P4-225 tiếp tục nhận điểm mới theo luật đứng, **baseline lấy n=19 của đợt này**.

## §8. Im lặng / PFR / playFalse

- RMS=0 (A) — mẫu 0 bất kỳ sau tiếng đầu: **long 1 [idx 4185], a 2 [idx 391, 1075], b/c/d/smoke 0 — tổng 3 mẫu đơn lẻ** (đều trên #168 tải cao); (B) — chuỗi ≥3 mẫu 0 liên tiếp: **0 mọi pass**. (223: (A) 0 mọi pass — GIỮ SẠCH đứt ở 224, chỉ ở mức mẫu đơn lẻ, không có im lặng kéo dài.) → **F-224-P4-1 (mới)**.
- **PFR (preloadFallback): 0 mọi pass** (preloadFallback=0, preloadEsc=0). Cộng dồn: **0/126 lần load thường** (121 sau đợt 223 + 5 lần load đợt 224); **0/127 kể cả smoke** (theo P3-223 §1).
- **playFalse pha 1 = 0 (cả 5 pass); playFalse pha 2 = 0 (cả 5 pass)** — tính trực tiếp từ JSON bằng cả hai phương pháp (phase224-p4.py + n11b224-p4.py — khớp nhau; smoke cũng 0 theo analyze224-smoke-p4.log). **Chuỗi sạch playFalse tiếp tục (0/6 pass)** — ngưỡng điều tra (b)-221 (≥3 pass/đợt) KHÔNG đạt. (Lưu ý đọc log: dòng `playClamped pha2=2` ở pass a KHÔNG phải playFalse — playFalse a = 0/0; P4 đã tính lại trực tiếp từ JSON để chắc chắn.)
- playClamped: pha1 26, pha2 20, tổng 46 (223: 53) — chỉ ghi nhận, chưa có ngưỡng verdict.

## §9. J15 / r2p — J15 pool 190 (+19), J12 pool 233 (+19), phân biệt thật J12 9 → 11

- r2p pool (208–224, tính độc lập từ JSON probe): **J15 > 15 s: 190 rebuild** (was 171 — **+19, tất cả từ 224-long 12 + 224-a 7**; rebuild b/c/d có J15 = 15,000 đúng ngưỡng, không vượt); **4 trường hợp phân biệt thật** (đều 209-long, KHÔNG ĐỔI — decode-sau > 15 s: 0 ca mới trong 224, max decode-sau 224 là 13,398 s).
- **J12 > 12 s: 233 rebuild** (was 214 — +19); **11 trường hợp phân biệt thật** (was 9 — **+2 MỚI, cả hai từ 224-a: rebuild#1 decode-sau 12,484 s; rebuild#5 decode-sau 13,398 s**).
- J15 offline của P3-224: chờ P3-224 đóng (P4 chỉ có r2p độc lập; 223: P3 0/374, biên 3,391 s — biên này P4 không tự tính lại).
- J live pha1: **34/34** (long 12/12, a 7/7, b 5/5, c 5/5, d 5/5).

## §10. W1 — tự kiểm P4 + kỷ luật cờ DECODE

- T4-224 có cửa W1 (khác 223): W1a 00:24:37–00:28:22Z, W1b 00:28:57–00:33:28Z, W1c 00:34:03–00:37:38Z (theo LIMITS T4-224). **P4 KHÔNG chạy việc nặng nào trong 3 cửa:** harness run1 bắt đầu 00:44:15Z (sau W1c 6,5 phút); batch 00:50–00:58Z; analyze smoke + dive-long 01:05–01:07Z; analyze-long/a + dive-a 01:20Z; waiter 01:42–01:44Z. **0 VI PHẠM W1, 0 near-miss** (tự báo).
- DECODE: mọi việc nặng qua `gate-run224.sh` (kiểm 2 lần flag + w1 trước khi chạy). Gate BLOCK đúng luật: tsc-fromroot rc=3 ×6 (00:50–00:55Z — cờ DECODE của P3 đặt lúc đo long/a; không có việc nặng nào chạy). Gate ABORT: 0 lần (không có rc=4/143). Waiter 01:42–01:44Z: mọi bước rc=0 ngay lần thử đầu. **0 VI PHẠM LUẬT CỜ DECODE** (chuỗi riêng: F-220-P4-1 lần 1, F-221-P2-3 lần 2 — đợt 224 không thêm lần nào; F-224-T56-3 và F-224-P1-2 là của luồng khác, T10/parent phán).
- Lưu ý quy trình: P4 lần 2 kết thúc 01:42:46Z chưa đóng cờ (để lại waiter phân tích); P4 lần 3 (luồng này) viết LIMITS từ dữ liệu đã đủ — không đo lại harness, không chạy việc nặng mới ngoài đọc/ghi LIMITS.

## §11. Boot + F-numbers + nợ sang 225

- Boot từng lần chạy P4 (KHÔNG gộp hai boot): harness ×3 + batch 00:44–00:58Z trên **#168**; smoke analyze + dive-long 01:05–01:07Z trên #168; analyze-long/a + dive-a 01:20Z trên **#169** (sau reboot 01:18:39Z); waiter (analyze/dive b/c/d, drift, r2p, n11b, phase) 01:42–01:44Z trên #169. Probes P3: long/a/smoke trên #168 (JSON 00:49–01:12Z); b/c/d trên #169 (JSON 01:31–01:41Z). LIMITS viết trên #169.
- F-numbers đợt 224: **F-224-P4-1** (RMS=0 (A) 3 mẫu đơn lẻ — long 1, a 2; (B) 0 — GIỮ SẠCH (A) đứt sau 222/223); **F-224-P4-2** (early-rate sampler 16/21 = 76,2% vượt ngưỡng 15% lần đầu — SAMPLER224-ON 01:13Z); **F-224-P4-3** (J12 phân biệt thật 9 → 11, +2 từ 224-a); **F-224-P4-4** (N11b median đổi lần 2 liên tiếp: 2,601 → 2,592); **F-224-P4-5** (P4 lần 2 kết thúc chưa đóng cờ — waiter làm tiếp, lần 3 đóng từ dữ liệu đủ; tiền lệ xử lý: không đo lại, không mất dữ liệu); **F-224-P4-6** (drift 93 cụm — trong khoảng lịch sử 82–143, chẩn đoán, không verdict).
- Nợ sang 225: (1) theo dõi RMS=0 (A) có lặp lại ở long/a không — nếu lặp lại 2 đợt liên tiếp thì điều tra recorder; (2) sampler v2 — đối chiếu kết quả P3-224 (lần đầu chạy, chưa có baseline); (3) N2a GIỮ CHƯA (lần 28 — chờ quyết hướng mới của parent, không phải việc của P4); (4) drift chẩn đoán tiếp (số cụm + ngữ cảnh tải/decode); (5) N11b baseline n=19 cho 225.
- Chân P4: **55/56 ✗** (chỉ N2a chưa đạt, lần 28).

## §12. Files + xác minh

- LIMITS (file này): `docs/PHASE9_ROUND224_P4_LIMITS.md` — xem .done để lấy kích thước + md5 sau khi đóng băng.
- `.done` cùng đường. Paths: `phase9-round224-p4.txt` (3 entry NUL-delimited, theo quy ước P4-223: `scripts/parity224-run.mjs`, `scripts/parity224-run-test.mjs`, `docs/PHASE9_ROUND224_P4_LIMITS.md`).
- Evidence: `hidden_files/round224-p4/` (`parity224-report-run{1,2,3}.json`; `scratch/`: parity224-run{1,2,3}-stdout.log, parity224-test.log, tsc224-*.log, vite224.log, wide-rederive-224.log, analyze224-normal-{long,a,b,c,d}-p4.log, analyze224-smoke-p4.log, longA224-dive-{long,a,b,c,d}-p4.log, longA224-normal-{long,a,b,c,d}-clusters.json, drift224-p4.log, drift224-stats.log, r2p224-p4-full.log, n11b224-p4.log, phase224-la-p4.log, phase224-bcd-p4.log, analysis224-progress.log, batch224-progress.log, gate-run224.sh + các script phân tích).
- KHÔNG sửa aggregate-220/221/222/223, KHÔNG sửa MEMORY.md, KHÔNG viết §14.2-224. KHÔNG push.
