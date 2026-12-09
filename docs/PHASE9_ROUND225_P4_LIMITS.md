# PHASE 9 — ROUND 225 — P4 LIMITS (parity harness + N2a lần 29 + drift chẩn đoán + N11b n=21 + sampler v2 ON lần 2)

P4 đợt 225 — luồng HARNESS/PARITY: harness + N2a + drift + N11b + r2p + playFalse. Editing Core — Audio Mixer, đợt thứ 35 theo hướng mới.
Hạn cờ ~05:00Z, hạn cứng 05:35:51Z 01/12/2026.

## §0. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN

- **Harness 55/56 ×3, chỉ N2a CHƯA ĐẠT (lần thứ 29, bit-identical với 206–224)** — xem §1/§2.
- **N11b n=19 → n=21** (2 điểm mới c-225 = 3,795 s, d-225 = 3,286 s); **median 2,592 → 2,610 s (ĐỔI lần thứ 3 liên tiếp)**; ĐẠT 19/21 — xem §7.
- **Sampler v2 BẬT LẦN THỨ 2 LIÊN TIẾP** — early-rate (pha1) sau pass a 14/21 = 66,7% (vượt ngưỡng 15% luật (f)-221); marker SAMPLER225-ON do P3 tạo 04:20:27Z — xem §5.
- **Drift 108 cụm** (chẩn đoán, không verdict — (j3)-217) — xem §6.
- **playFalse 0/6 pass** (5 probe + smoke) — lần thứ 3 liên tiếp 0/6; **PFR 0/131** (0/132 kể cả smoke); **J live 36/36** — xem §4/§8/§9.
- **RMS=0 (A) 1 mẫu đơn lẻ ở pass c [idx 1653]** (tải THẤP — khác 224); (B) chuỗi ≥3 = 0 — xem §8, F-225-P4-1.
- **J12 phân biệt thật 11 → 12 (+1 MỚI: 225-long rebuild#3, decode-sau 13,239 s)**; J15 phân biệt thật GIỮ 4 — xem §9, F-225-P4-3.
- **Kỷ luật cờ: W1 0 vi phạm; DECODE: F-225-P4-4 gate-gap ở harness run3 — CHỜ T10/parent PHÁN** (không tự phán vi phạm) — xem §10.
- Điều kiện: (1) N2a GIỮ CHƯA (lần 29, quyết đứng của parent); (2) kết quả sampler v2 thuộc P3-225 (chưa đóng lúc P4 đóng) — T10 đối chiếu; (3) RMS=0 (A) 1 mẫu ở c — theo dõi ở 226, chưa đủ mức điều tra; (4) F-225-P4-4 chờ phán vi phạm DECODE (chuỗi riêng GIỮ 4 nếu không tính, 4 → 5 nếu tính).
- Nguồn quyết (kiểm trước khi viết, 03:25Z + 04:47:53Z — KHỚP từng số với brief): aggregate-220 = 40.370 B / `82e10b4b`; 221 = 49.381 B / `4e2d74e6`; 222 = 47.705 B / `1f78e6ba`; 223 = 58.614 B / `33caa827`; 224 = 59.224 B / `b9a1833b` (§14.2-224 của parent); GAP = 1.540.043 B / `da0ecc2e` (31b740e3 + §152 của T01-225 append hợp pháp 03:43:37Z — parent + T7-225 xác minh độc lập khớp từng byte; §151 byte-equal với section151.md thật). MEMORY.md bị viết lại 03:54:59Z (15.579 B, nội dung giả mạo narrative B) — KHÔNG phải nguồn quyết của P4, P4 không chạm tới.
- Chuỗi (q) ĐÚNG (theo brief + §14.2-224 bản parent): **T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 trước 256 → sau 257.** ENOSPC chuỗi **71 → 72**.
- Boot: MỌI phép đo P4 trên **#170** (btime 1796095190 = 03:19:50Z, boot_id `460e2ba4-…`); #169 chết ~03:19:50Z (sống 7.271 s — theo parent). Reboot #169 → #170 xảy ra TRƯỚC khi P4 bắt đầu đo (harness run1 03:26:35Z) — không cắt phép đo nào của P4. Probes P3: smoke/long/a/b/c/d đều trên #170.

## §1. Parity harness — 55/56 ×3, chỉ N2a (cả ba trên #170)

- Run1 03:26:35–03:28:25Z, run2 ~03:28:31–03:30:58Z, run3 03:31:05–03:33:28Z (GATE DONE; exit 1 của runner là kỳ vọng khi có case CHƯA ĐẠT — N2a — không phải lỗi chạy, như 222/223/224). generatedAt: 03:28:19.609Z / 03:30:57.863Z / 03:33:28.440Z.
- **Cả ba lần: 55/56 ĐẠT; chỉ N2a-pitch-artifact-440 CHƯA ĐẠT; GHI NHẬN (không verdict): 11.** Tổng 67 results = 55 ĐẠT + 11 GHI NHẬN + 1 CHƯA ĐẠT (total 56 = 55 ĐẠT + 1 CHƯA ĐẠT; 11 GHI NHẬN ghi thêm, không tính vào total — như 223/224).
- Diff run1↔run2↔run3 (kiểm bằng python so từng trường của 67 results): CHỈ các giá trị `ffmpeg_audio_only_decode_s` — 4 case N11b-decode-time (chirp-70s: 0,695 / 0,983 / 0,578 s; longA-300s: 3,914 / 4,051 / 4,080 s; longA-polluted-load44: 4,579 / 3,904 / **7,383 s**; longB-300s: 2,916 / 1,589 / 3,473 s) — jitter đo ffmpeg trực tiếp, cùng mẫu đợt 222/223/224. **Lưu ý: longA-polluted run3 = 7,383 s, cao hẳn run1/run2** (run3 chạy lọt cửa DECODE của P3 — tranh chấp CPU; xem §10, F-225-P4-4). Mọi verdict + mọi số khác giống hệt (kể cả N2a — xem §2).
- JSON: `parity225-report-run1.json` (101.918 B / `fb9e4e2951d5fa9ea71121938ad74a91`), run2 (101.918 B / `03ec59af14fd981528c13388af986de0`), run3 (101.917 B / `e6065d0b7b92e90013cec5b84756f62f`). md5 khác nhau chỉ vì generatedAt + 4 số timing ffmpeg trên.
- 11 case GHI NHẬN (không verdict — như 223/224): Rrel-sigma-5/10/15 (R_rel worst 0,149/0,095/0,109 vs bar 0,15 — nợ (a1)-199); N13-fps-source-media; N1-telephone-gain-headed, N2-headed-pitch, N2c-pitch-220m12-headed, N9b-pitch-curve-headed, N12-psola-pitch-curve (chưa có headed-voice209.json, code voice đã đổi — không verdict từ số WSOLA cũ); S6b-reverse-video-boundary (worst MAD 33,195, off tối đa 1 khung — theo P4-192 §4.2); N11a-drift-ceiling-headed-chirp-70s (drift S2 max 0,184 s; 0 cụm vượt bar).

## §2. N2a — lần thứ 29, y nguyên (bit-identical)

- worstErr **0,39800236722239146 st** (bar ≤0,5 — ĐẠT), worstAM **0,533859756390392** (bar ≤0,35 — RỚT), worstSB **0,16009137668798298** (bar ≤0,25 — ĐẠT); +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 domFreq 215 Hz err −0,398 st AM 0,525. Số N2a giống hệt cả 3 lần chạy đợt 225, giống hệt đợt 224 và giống hệt đợt 206–223 (lần 29 liên tiếp cùng một điểm rớt AM) — chẩn đoán P4-205 vẫn đứng: AM rớt là giới hạn cấu trúc của 2-delay (triệt tiêu chồng lấn tại crossfade 50/50), không sửa được bằng tham số. Quyết (A) của parent: **GIỮ N2a CHƯA** ((a4)-205/(r)-208).
- Sim đã kiểm chứng với số Chrome của P1-191/P1-192 (OfflineAudioContext): +12@440 sim 889 Hz (+0,18 st) vs Chrome 890,0–890,6 Hz (+0,20–0,21 st); −12@440 sim 215 Hz (−0,40 st) vs Chrome 213,9–215,0 Hz (−0,40–−0,49 st).

## §3. Batch — tsc sạch, vite PASS, suite 40/40, wide 20/20 (trên #170, qua gate)

- tsc-fromroot: BLOCK 6 lần rc=3 (03:36:19Z–03:41:20Z — cờ DECODE của P3 đặt lúc smoke/long; không có việc nặng nào chạy), rồi rc=0 lúc 03:43:15Z (attempt 7). tsc-appsweb rc=0 ngay lần đầu (03:44:31Z). **tsc 0 lỗi (cả 2 lần).**
- vite build PASS 03:44:56Z (16,81 s, 298 modules); bundle md5 **`15532c1a53ee3ff2818811b5298c1b41` — Y HỆT 214–224** (code ship không đổi; kiểm lại 04:50:38Z vẫn khớp — file dist mtime 03:57Z là rebuild giống hệt của luồng khác, byte không đổi).
- Parity test PASS **40 test** (03:45:11Z, `parity225-run-test.mjs`); wide re-derive **20/20** (KET HOP 20/20, band 20/20, WIDE 20/20; −12 maxAM 0,240, max|errSt| 0,030; nguồn round206-p1 chrome-2026-11-28T11-49-11-642Z.json — P1-225 chưa publish chrome JSONs nên fallback như 224). BATCH225 DONE 03:45:22Z.
- Runner mới đợt này (sed từ bản 224): `scripts/parity225-run.mjs` (md5 `081f9792f746defd7e625c102d2fa8b4`), `scripts/parity225-run-test.mjs` (md5 `d0ac3915ec454fccd9394e3372b812bf`) — xem paths §12.

## §4. Phân tích probe — J live 36/36, decode đầu long chậm nhất

| pass | boot | records pha1+pha2 | rebuild pha1 | decode đầu (s) | loadPreClick → load1@end decode đầu | holdMax (s) | RMS=0 (A)/(B) | PFR | playFalse pha1/pha2 | J live pha1 |
|---|---|---|---|---|---|---|---|---|---|---|
| long | #170 | 5584 (4228+1356) | 13 | 6,510 | 7,05 → 7,20 | 4,180 | 0 / 0 | 0 | 0 / 0 | 13/13 |
| a | #170 | 4736 (3207+1529) | 6 | 3,112 | 2,24 → 2,94 | 2,540 | 0 / 0 | 0 | 0 / 0 | 6/6 |
| b | #170 | 4803 (3137+1666) | 5 | 3,590 | 1,51 → 2,51 | 2,409 | 0 / 0 | 0 | 0 / 0 | 5/5 |
| c | #170 | 4806 (3061+1745) | 6 | 3,795 | 0,28 → 0,26 | 2,331 | 1 / 0 | 0 | 0 / 0 | 6/6 |
| d | #170 | 4650 (2986+1664) | 6 | 3,286 | 0,52 → 0,48 | 2,992 | 0 / 0 | 0 | 0 / 0 | 6/6 |

- **J live pha1: 36/36, 0 trượt** (preload dùng 15 s mọi ca trừ long #3 25 s, #13 22,36 s — đều đủ; 224: 34/34). Cắt đuôi pha1: 0 mọi pass.
- Decode đầu long chậm hẳn (6,510 s, load ~7,2) so với a/b/c/d (3,112 / 3,590 / 3,795 / 3,286 s) — long chạy lúc tải cao nhất đợt. Re-decode [270,300]: long lần 2 chậm hơn lần 1 (+3.847 ms: 6.510 → 10.357 s); a +200 ms (3.112 → 3.312 s); b +240 ms (3.590 → 3.830 s); c NHANH hơn −1.006 ms (3.795 → 2.789 s); d −4 ms (3.286 → 3.282 s).
- playClamped pha1: long 1, a 3, b 3, c 5, d 3 (tổng 15); pha2: long 1, a 2, b 1, c 4, d 6 (tổng 14); tổng 29 (224: 46) — chỉ ghi nhận, chưa có ngưỡng verdict.
- Smoke: RMS=0 0/0, playFalse 0, PFR 0; re-decode lan1 6.716 s vs lan2 5.083 s (lan2 nhanh hơn −1.633 ms).
- Đối chiếu P3: 5 log analyze của P4 (`analyze225-normal-{long,a,b,c,d}-p4.log`) chứa nguyên văn từng dòng trong `analyze225-all.log` của P3 (theo mẫu 223/224 — P3-225 chưa đóng nên đối chiếu cuối thuộc T10; P4 đã tính độc lập bằng script riêng).
- GHI NHẬN quy trình P3: driver-225 CHẾT ~03:56:44Z giữa lúc chờ load cho pass a (poll ngưng, không còn tiến trình run-normal-once; driver-225.log dừng ở "long OK att1"); P3 resume ~04:01Z (run-normal-once a 900, pid 40350); pass a xong 04:20:25Z exit=0. P4 không can thiệp (không phải việc P4) — xem F-225-P4-6.

## §5. Sampler v2 — BẬT LẦN THỨ 2 LIÊN TIẾP (early-rate pha1 14/21 = 66,7%)

- **Early-rate sau pass a (pha1 long+a): flush ≥ 6 s ở 14/21 decode = 66,7%** (long 11/14: [8795, 13239, 11434, 10274, 8423, 11992, 9905, 10585, 10595, 10712, 10029] ms; a 3/7: [7309, 7280, 8213] ms) — **VƯỢT XA ngưỡng 15% luật (f)-221 → sampler v2 BẬT.** Đây là lần thứ 2 liên tiếp vượt ngưỡng (224: 16/21 = 76,2%).
- Marker **`SAMPLER225-ON`** (0 B) do P3 tạo lúc 04:20:27Z trong `hidden_files/round225-p3/` — ngay sau pass a xong (04:20:25Z). P4 xác nhận độc lập early-rate từ JSON probe: **P3's early-rate225.log khớp từng số: 14/21 = 66,7%** (long 11/14, a 3/7).
- GHI NHẬN PHƯƠNG PHÁP (F-225-P4-2): script n11b225-p4.py đếm CẢ pha2 (decodeEnds gồm re-decode) → long+a 19/30 = 63,3%, full-round 29/60 = 48,3%. Số CHUẨN theo luật (f)-221 + tiền lệ 224 là pha1-only (14/21) — P4-224 §5 ghi "phase224 + n11b224 cả hai đều 16/21" là SAI về n11b224 (n11b224 thực tế cho long+a 20/30; số chuẩn 224 là 16/21 từ phase script). P4-225 đính chính điểm này; kết luận ON không đổi theo cả hai cách đếm. Full-round pha1: **21/41 = 51,2%** (long 11/14, a 3/7, b 1/6, c 3/7, d 3/7).
- Chẩn đoán: decode chậm tập trung ở long+a vì tải cao trên #170 (loadPreClick 7,05/2,24; decode đầu 6,510/3,112 s vs 3,3–3,8 s ở b/c/d khi load đã hạ). Không phải lỗi code (bundle không đổi) — là tải máy.
- Kết quả sampler v2 thuộc P3-225 (chưa đóng lúc P4 đóng) — P4 chỉ xác nhận marker ON + early-rate độc lập. T10 đối chiếu với P3-225 khi đóng đợt.

## §6. Drift — 108 cụm (chẩn đoán, không verdict — (j3)-217)

- Số cụm đợt 225: **long 35, a 21, b 24, c 16, d 12 — tổng 108** (224: 93; 223: 82; 222: 94; 221: 143; 220: 89; 219: 97; 218: 119; 217: 103; 216: 107; 215: 96). Trong khoảng lịch sử, không có gì bất thường về tổng.
- Vượt bar S2 (drift-stats + dive khớp từng số): long overBar 173 (FROZEN 164 / MOVING 9), a 164 (161 / 3), b 212 (208 / 4), c 122 (120 / 2), d 80 (76 / 4) — tổng 751 mẫu vượt bar.
- THO med / p90 / max: long 0,163 / 0,404 / 1,619; a 0,163 / 0,463 / 0,870; b 0,159 / 0,448 / 0,596; c 0,133 / 0,448 / 0,859; d 0,133 / 0,404 / 0,726.
- max|drift|: long +1,619; a −0,870; b −0,596; c −0,859; d +0,726. max MOVING: long +1,619; a −0,759; b −0,563; c −0,552; d +0,726.
- Ngữ cảnh tải/decode từng pass: long loadPreClick 7,05, decode đầu 6,510 s, 35 cụm; a 2,24 / 3,112 s / 21 cụm; b 1,51 / 3,590 s / 24 cụm; c 0,28 / 3,795 s / 16 cụm; d 0,52 / 3,286 s / 12 cụm.
- Đọc chẩn đoán: **không có quan hệ đơn điệu giữa tải máy và số cụm** trong 5 pass đợt 225 (long tải cao nhất 7,05 mà 35 cụm; b tải 1,51 mà 24 cụm — nhiều hơn a tải 2,24; d tải cuối thấp mà chỉ 12 cụm). Cùng code không đổi (bundle `15532c1a`), số cụm dao động 82–143 giữa các đợt và 12–35 giữa các pass cùng đợt. P4 KHÔNG kết luận ĐẠT/CHƯA trên drift; chỉ ghi số + ngữ cảnh.

## §7. N11b — n=19 → n=21 (2 điểm mới: c-225, d-225)

- Baseline n=19 kiểm lại khớp từng số P4-224 §7 / P3-224: tổng 62,707; mean 3,300; median 2,592; ĐẠT 17/19. (Bài học §7-223 đã áp dụng: baseline lấy từ kết quả n của đợt TRƯỚC, không sed mù — script n11b225-p4.py đã sửa baseline từ n=18 của 223 thành n=19 của 224 trước khi chạy; r2p225-p4.py đã bổ sung lại dòng round224-p3 mà sed 224→225 làm mất.)
- Điểm mới: **c-225 = 3,795 s** (boot #170, loadPreClick 0,28 < 1,2 → eligible); **d-225 = 3,286 s** (boot #170, loadPreClick 0,52 < 1,2 → eligible). long (6,510 s, load 7,05) + a (3,112 s, load 2,24) + b (3,590 s, load 1,51) KHÔNG eligible (load ≥ 1,2).
- **n=21: tổng 69,788; mean 3,323; median 2,610 (ĐỔI — lần thứ 3 liên tiếp đổi sau 223: 2,610 → 2,601 → 2,592 → 2,610); ĐẠT 19/21.** Phân phối đã sắp: 1,296 / 1,516 / 1,887 / 1,907 / 1,988 / 2,193 / 2,277 / 2,473 / 2,475 / 2,592 / **2,610** / 2,640 / 2,851 / 3,286 / 3,795 / 4,519 / 4,561 / 4,621 / 4,693 / 6,734 / 8,874.
- Lưu ý: cả hai điểm mới đều đo TRÊN #170 sau khi sampler v2 bật; không ảnh hưởng tính eligible (luật đứng chỉ dùng loadPreClick < 1,2). P4-226 tiếp tục nhận điểm mới theo luật đứng, **baseline lấy n=21 của đợt này**.

## §8. Im lặng / PFR / playFalse

- RMS=0 (A) — mẫu 0 bất kỳ sau tiếng đầu: **long 0, a 0, b 0, c 1 [idx 1653], d 0, smoke 0 — tổng 1 mẫu đơn lẻ**; (B) — chuỗi ≥3 mẫu 0 liên tiếp: **0 mọi pass**. (224: (A) 3 mẫu — long 1, a 2, đều trên #168 tải cao.) → **F-225-P4-1 (mới)**. ĐIỂM KHÁC BIỆT: mẫu duy nhất đợt này ở pass c với loadPreClick 0,28 (tải THẤP) — không phải mẫu tải cao như 224; nợ (1)-224 ("theo dõi RMS=0 (A) có lặp lại ở long/a không — nếu lặp lại 2 đợt liên tiếp thì điều tra recorder") KHÔNG đạt ở long/a (cả hai 0) — mẫu ở c chưa đủ mức điều tra, theo dõi tiếp ở 226.
- **PFR (preloadFallback): 0 mọi pass** (preloadFallback=0, preloadEsc=0). Cộng dồn: **0/131 lần load thường** (126 sau đợt 224 + 5 lần load đợt 225); **0/132 kể cả smoke** (theo P3-224 §1).
- **playFalse pha 1 = 0 (cả 5 pass); playFalse pha 2 = 0 (cả 5 pass)** — tính trực tiếp từ JSON bằng cả hai phương pháp (phase225-p4.py + n11b225-p4.py — khớp nhau; smoke cũng 0 theo analyze225-smoke-p4.log). **Chuỗi sạch playFalse tiếp tục (0/6 pass, lần thứ 3 liên tiếp)** — mục theo dõi đã ĐÓNG ở 224. playClamped: pha1 15, pha2 14, tổng 29 (224: 46) — chỉ ghi nhận, chưa có ngưỡng verdict.

## §9. J15 / r2p — J15 pool 219 (+29), J12 pool 264 (+31), phân biệt thật J12 11 → 12

- r2p pool (208–225, tính độc lập từ JSON probe): **J15 > 15 s: 219 rebuild** (was 190 — **+29, tất cả từ 225**: long 13 + a 6 + b 5 + c 6 + d 5 = 35 rebuild, trong đó 29 có J15 > 15 s, 6 rebuild có J15 = 15,000 đúng ngưỡng, không vượt); **4 trường hợp phân biệt thật** (đều 209-long, KHÔNG ĐỔI — decode-sau > 15 s: 0 ca mới trong 225, max decode-sau 225 là 13,239 s).
- **J12 > 12 s: 264 rebuild** (was 233 — +31); **12 trường hợp phân biệt thật** (was 11 — **+1 MỚI, từ 225-long rebuild#3: decode-trước 8,795 s → J = 25,000 s (trần); decode-sau 13,239 s > 12 s**).
- Đánh giá ứng viên (444 rebuild, preload tính từ decode TRƯỚC ĐÓ): A-R2-gốc trượt 18/444 (biên nhỏ nhất khi đủ 0,188 s); B-2max3+1 trượt 6/444 (0,453); C-2med3+1 trượt 10/444 (0,345); D-san12 trượt 1/444 (0,391); E-san75pct-max trượt 16/444 (0,107); F-2max5+1 trượt 6/444 (0,453); G-B+san75pct trượt 6/444 (0,453); H-2.5x+1 trượt 7/444 (0,399); I-3x+1 trượt 4/444 (0,226); J-max(12,3x+1) trượt **0/444** (1,016); J15-max(15,3x+1) trượt **0/444** (3,391).
- J15 offline của P3-225: chờ P3-225 đóng (P4 chỉ có r2p độc lập; 224: P3 0/408, biên 3,391 s — biên này P4 không tự tính lại).
- J live pha1: **36/36** (long 13/13, a 6/6, b 5/5, c 6/6, d 6/6).

## §10. W1 — tự kiểm P4 + kỷ luật cờ DECODE

- T4-225 có cửa W1: W1-ACTIVE thấy lúc 04:12:29Z (cả hai đường `hidden_files/W1-ACTIVE` + `round225-t4/W1-ACTIVE`), đã tắt lúc 04:22:45Z (các cửa W1a/b/c cụ thể thuộc LIMITS T4-225). **P4 KHÔNG chạy việc nặng nào trong lúc W1 mở:** harness run1–3 03:26–03:33Z (trước W1); batch 03:36–03:45Z (trước W1); analyze long/smoke 03:46–03:47Z (trước W1); analyze-a 04:22:56Z (sau khi kiểm W1 tắt 04:22:45Z); analyze b/c/d + drift + n11b + phase + r2p 04:45–04:48Z (W1 tắt, DECODE tắt). **0 VI PHẠM W1, 0 near-miss** (tự báo) → chuỗi 0 vi phạm **1 → 2**.
- DECODE — **F-225-P4-4 (gate-gap, CHỜ T10/parent PHÁN — P4 không tự phán vi phạm):** harness run3 bắt đầu CLEAN (gate check1 03:31:05Z + check2 03:31:10Z, flag absent, w1 absent, boot `460e2ba4-…`); cờ DECODE-MEASURING của P3 xuất hiện 03:33:16Z (P3 đặt lúc smoke); gate KILL pid 13245 ngay + báo ABORTED rc=143 — NHƯNG child harness (spawnSync trong parity225-run.mjs) KHÔNG chết theo, chạy tiếp và ghi xong JSON 03:33:28Z (12 s sau cờ). Ghi JSON xảy ra trong cửa DECODE mà không kiểm lại marker. Đây là lỗ hổng gate (kill chỉ PID cha, không kill process group) — cùng thiết kế gate từ 224 (chưa từng ABORT nên chưa lộ). Đề xuất sửa gate-226: kill theo process group (`kill -- -PGID`) hoặc `pkill -P`. Về nội dung: JSON run3 hợp lệ (verdicts + N2a giống hệt run1/run2; chỉ ffmpeg timing khác, trong đó longA-polluted 7,383 s cao hẳn do tranh chấp CPU với P3 — ghi nhận, không dùng số timing run3 làm chuẩn). Gate đã kiểm trước khi chạy + đã ra lệnh kill — ý định tuân thủ có, thực thi lỗi. Các lần gate khác: tsc BLOCK đúng luật ×6 (rc=3); ABORT 0 lần khác.
- Chuỗi DECODE riêng: **GIỮ 4** (sau F-224-T2-1 ở 224) — F-225-P4-4 CHỜ PHÁN: nếu tính vi phạm → 4 → 5; nếu không tính → GIỮ 4.

## §11. Boot + F-numbers + nợ sang 226

- Boot từng lần chạy P4 (KHÔNG gộp hai boot — tất cả trên #170): harness ×3 03:26–03:33Z; batch 03:36–03:45Z; analyze smoke + dive-long 03:46–03:47Z; analyze-a + dive-a 04:22:56Z; analyze b/c/d + dive b/c/d + drift + n11b + phase + r2p 04:45–04:48Z. Probes P3: smoke 03:33–03:36Z, long 03:36–03:42Z, a 04:12–04:20Z, b ~04:22–04:28Z, c ~04:28–04:35Z, d ~04:35–04:41Z — tất cả trên #170. LIMITS viết trên #170.
- F-numbers đợt 225: **F-225-P4-1** (RMS=0 (A) 1 mẫu đơn lẻ — pass c idx 1653, tải thấp; (B) 0); **F-225-P4-2** (sampler v2 ON lần 2 liên tiếp, early-rate pha1 14/21 = 66,7% — SAMPLER225-ON 04:20:27Z; + đính chính phương pháp: n11b script đếm cả pha2 19/30, số chuẩn là pha1 14/21; + đính chính (a5)-224: n11b224 cho 20/30 chứ không phải 16/21 như §5-224 ghi); **F-225-P4-3** (J12 phân biệt thật 11 → 12, +1 từ 225-long rebuild#3 decode-sau 13,239 s); **F-225-P4-4** (gate-gap DECODE harness run3 — JSON ghi xong 12 s sau cờ; chờ T10/parent phán vi phạm); **F-225-P4-5** (drift 108 cụm — trong khoảng lịch sử 82–143, chẩn đoán, không verdict); **F-225-P4-6** (P3 driver chết ~03:56:44Z giữa lúc chờ load pass a, resume ~04:01Z — ghi nhận, không phải việc P4); **F-225-P4-7** (N11b median đổi lần 3 liên tiếp: 2,592 → 2,610).
- Nợ sang 226: (1) theo dõi RMS=0 (A) (mẫu c-225 tải thấp — khác mẫu 224 tải cao); (2) sampler v2 — đối chiếu kết quả P3-225 (lần 2 chạy); (3) N2a GIỮ CHƯA (lần 29 — chờ quyết hướng mới của parent, không phải việc của P4); (4) drift chẩn đoán tiếp (số cụm + ngữ cảnh tải/decode); (5) N11b baseline n=21 cho 226; (6) SỬA gate kill theo process group (F-225-P4-4).
- Chân P4: **55/56 ✗** (chỉ N2a chưa đạt, lần 29).

## §12. Files + xác minh

- LIMITS (file này): `docs/PHASE9_ROUND225_P4_LIMITS.md` — xem .done để lấy kích thước + md5 sau khi đóng băng.
- `.done` cùng đường. Paths: `phase9-round225-p4.txt` (3 entry NUL-delimited, theo quy ước P4-224: `scripts/parity225-run.mjs`, `scripts/parity225-run-test.mjs`, `docs/PHASE9_ROUND225_P4_LIMITS.md`).
- Evidence: `hidden_files/round225-p4/` (`parity225-report-run{1,2,3}.json`; `scratch/`: parity225-run{1,2,3}-stdout.log, parity225-test.log, tsc225-*.log, vite225.log, wide-rederive-225.log, analyze225-normal-{long,a,b,c,d}-p4.log, analyze225-smoke-p4.log, longA225-dive-{long,a,b,c,d}-p4.log, longA225-normal-{long,a,b,c,d}-clusters.json, drift225-p4.log, drift225-stats.log, r2p225-p4-full.log, n11b225-p4.log, phase225-la-p4.log, phase225-bcd-p4.log, analysis225-progress.log, batch225-progress.log, gate-run225.sh + các script phân tích).
- KHÔNG sửa aggregate-220/221/222/223/224, KHÔNG sửa GAP, KHÔNG sửa MEMORY.md, KHÔNG viết §14.2-225. KHÔNG push.
