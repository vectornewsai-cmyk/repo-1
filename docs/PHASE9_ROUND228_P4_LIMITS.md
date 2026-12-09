# PHASE 9 — ROUND 228 — P4 LIMITS (parity harness + N2a lần 32 + N11b n=28 + D-sàn12 H3 thử nghiệm + FIX F-227-P4-6)

P4 đợt 228 — luồng HARNESS/PARITY: harness + N2a + N11b + drift + r2p + playFalse + quy tắc lịch sử D-sàn12 H3 (thử nghiệm) + fix driver ghi đè log + kiểm lại kill process group. Editing Core — Audio Mixer, đợt thứ 38 theo hướng mới.
Hạn cờ ~23:00Z, hạn cứng 23:35:51Z 03/12/2026.

## §0. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN

- **Harness 55/56 ×3 (+1 lần chạy kiểm chứng fix log), chỉ N2a CHƯA ĐẠT (lần thứ 32, bit-identical với 206–227)** — xem §1/§2.
- **N11b n=24 → n=28** (+4 điểm mới: a-228 = 2,288 s, b-228 = 2,089 s, c-228 = 2,219 s, d-228 = 2,588 s); **median 2,625 → 2,590 s — ĐỔI (chuỗi đứng yên 1 đợt ở 227 DỪNG; chuỗi đổi trước đó: 2,601 → 2,592 → 2,610 → 2,625 → 2,625 → 2,590)**; **ĐẠT 26/28** — xem §8.
- **Sampler v2 TẮT lần thứ 2 liên tiếp — early-rate long+a pha1 0/15 = 0,0%** (long 0/9, a 0/6); full-round pha1 2/32 (cả hai ở pass d, flush 7.103/6.429 s) — xem §6.
- **Drift 74 cụm** (chẩn đoán, không verdict — (j3)-217) — giảm từ 79 (227); xem §7.
- **playFalse = 0 MỌI PASS, CẢ HAI PHA** (kể cả smoke) — **chuỗi sạch đợt thứ 2 liên tiếp** (227 + 228); **PFR 0/146** (0/147 kể cả smoke); **J live 29/29** — xem §5/§9.
- **D-sàn12 H3 (thử nghiệm): 0/541 miss trên pool 208–228** (nâng preload ở 174/541 rebuild); **H2 dự phòng 0/541** (317 rebuild); **D 2/541 — KHÔNG miss mới đợt này** (0 miss mới trong 29 rebuild của 228). P3-228 drule228 + r2p228 KHỚP TỪNG SỐ với tính độc lập của P4 — xem §10/§11.
- **F-227-P4-6 ĐÃ SỬA + KIỂM CHỨNG:** wrapper `run-parity228.sh` — mỗi attempt một tên log riêng, từ chối ghi đè; kiểm chứng bằng 2 attempt liên tiếp của run1: cả hai log + cả hai report đều còn nguyên, md5 khác nhau — xem §12.
- **Gate kill process group KIỂM LẠI — PASS:** cờ giả xuất hiện giữa lúc chạy → kill cả group, exit 4, 0 sống sót — xem §13.
- **Kỷ luật cờ: DECODE 0 vi phạm; W1 0 vi phạm (P4 tự kiểm).** Gate BLOCK đúng 3 lần ghi phân tích (a/b lúc pass c chạy, d lúc cờ chưa gỡ sau pass d) — 0 file ghi trong lúc cờ hiện. T4-228 báo 2 ứng viên vi phạm W1 của luồng KHÁC (P2 LIMITS trong W1a, T7 LIMITS trong W1b — F-228-T4-7/F-228-T4-8) — P4 KHÔNG phán, chỉ ghi nhận để T10/parent quyết; chuỗi 0 vi phạm W1 1 → 2 nếu 2 ứng viên được phán KHÔNG vi phạm, 1 → 0 nếu phán VI PHẠM. Xem §13.
- **Boot #175 (đề xuất T01-228 §156):** toàn bộ đợt P4 chạy trên #175 (btime 1796330077 = 20:34:37Z, boot_id `19114ccf-…`); KHÔNG reboot trong lúc P4 làm việc — xem §14.
- Điều kiện: (1) N2a GIỮ CHƯA (lần 32, quyết đứng của parent); (2) D-sàn12 H3 thử nghiệm — theo dõi ở 229 (H3 có giữ 0 miss khi pool lớn thêm không; live preload ở pass d cho thấy giá trị kiểu J — P3 xác nhận quy tắc live); (3) sampler OFF lần 2 liên tiếp — theo dõi ở 229 (có bật lại không); (4) RMS=0 (A) = 1 mẫu ở pass d (idx 1495) — chưa đủ mức điều tra, theo dõi tiếp; (5) boot #175 xác nhận + FINAL #174 thuộc parent/T2-229.
- Nguồn quyết (kiểm trước khi viết 21:51:35Z — KHỚP brief + GAP §156): aggregate-227 BẢN PARENT **105.561 B / `c2ec0f08`** (không đổi từ lúc mở); GAP sau §156 hợp pháp của T01-228 (append 20:49:51Z): **1.555.669 B / `6eb7fcdfe0a406d29b0e663a639e9be4` / 2.926 dòng** (§156 ở dòng 2920; +6.507 B, +7 dòng so với baseline lúc mở 1.549.162 B / `48ef7da2`). P4 KHÔNG dùng MEMORY.md hay AGENTS.md làm nguồn quyết. Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG.
- Chuỗi (q) (theo GAP §156 + LIMITS T4-228 §8 — P4 trích, không tự tính): **parent-227 = 267** (lần thứ 267 liên tiếp). T10-228/T10-229 phán chuỗi sau đợt này.
- Boot: mọi lần chạy P4 đợt này trên **#175 (đề xuất)** (btime 1796330077 = 20:34:37Z, boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6` — kiểm tại mở lượt 20:39Z, khớp T01-228 §156). #174 (`e89d21fc`, btime 1796319143 = 17:32:23Z) sống 10.934 s, chỉ đánh số, không xác nhận chính thức. #173 sống 201.998 s (≈56,1 giờ — đính chính brief "7.209 s" là tuổi thọ của #172, theo GAP §156). Không reboot nào trong lúc P4 làm việc (boot_id/btime kiểm lại 21:51Z — KHÔNG ĐỔI).

## §1. Parity harness — 55/56 ×3 (+1 kiểm chứng), chỉ N2a (tất cả trên #175)

- Run1 attempt1 20:41:0x–20:42:03Z (gate check1 + check2 CLEAN), run2 attempt1 20:42–20:43:07Z (CLEAN), run3 attempt1 20:43–20:44:00Z (CLEAN). **0 lần BLOCK trong 3 lần chạy harness.** GATE DONE cả ba; exit 1 của runner là kỳ vọng khi có case CHƯA ĐẠT — N2a — không phải lỗi chạy, như 222–227. generatedAt: 20:42:02.323Z / 20:43:06.335Z / 20:43:58.594Z.
- **Cả ba lần: 55/56 ĐẠT; chỉ N2a-pitch-artifact-440 CHƯA ĐẠT; GHI NHẬN (không verdict): 11.** Tổng 67 results = 55 ĐẠT + 11 GHI NHẬN + 1 CHƯA ĐẠT (total 56 = 55 ĐẠT + 1 CHƯA ĐẠT; 11 GHI NHẬN ghi thêm, không tính vào total — như 223–227).
- Diff run1↔run2↔run3 (kiểm bằng python so từng trường của 67 results): CHỈ các giá trị `ffmpeg_audio_only_decode_s` — 4 case N11b-decode-time (chirp-70s: 0,208 / 0,185 / **0,374 s**; longA-300s: 2,847 / 0,591 / **0,879 s**; longA-polluted-load44: 0,547 / 0,647 / **1,100 s**; longB-300s: 1,553 / 0,623 / **2,053 s**) — jitter đo ffmpeg trực tiếp, dao động theo tải máy (run1 longA 2,847 s cao nhất — lúc P2/P3 nặng; KHÔNG có cờ DECODE nào trong lúc 3 lần chạy). Mọi verdict + mọi số khác giống hệt (kể cả N2a — xem §2).
- JSON: `parity228-report-run1.json` (101.918 B / `1059724591bb67b1ced5b8d859b17148` — bản attempt2, canonical sau lần chạy kiểm chứng; report attempt1 giữ tên riêng, md5 `0bb029af6c3ab7ef77c633a37b73a59b` — xem §12), run2 (101.918 B / `cc31c2e9385ded1c74de928243aa4d0d`), run3 (101.916 B / `68fb51bc1d4cbe93f45b5bb7a04ef405`). md5 khác nhau chỉ vì generatedAt + 4 số timing ffmpeg trên. Bản canonical run1.json sau lần chạy kiểm chứng attempt2 = report của attempt2 (md5 `10597245…` — xem §12; report attempt1 giữ nguyên tên riêng).
- 11 case GHI NHẬN (không verdict — như 223–227): Rrel-sigma-5/10/15 (R_rel worst 0,149/0,095/0,109 vs bar 0,15 — nợ (a1)-199); N13-fps-source-media; N1-telephone-gain-headed, N2-headed-pitch, N2c-pitch-220m12-headed, N9b-pitch-curve-headed, N12-psola-pitch-curve (chưa có headed-voice209.json, code voice đã đổi — không verdict từ số WSOLA cũ); S6b-reverse-video-boundary (worst MAD 33,195, off tối đa 1 khung — theo P4-192 §4.2); N11a-drift-ceiling-headed-chirp-70s (drift S2 max 0,184 s; 0 cụm vượt bar).

## §2. N2a — lần thứ 32, y nguyên (bit-identical)

- worstErr **0,39800236722239146 st** (bar ≤0,5 — ĐẠT), worstAM **0,533859756390392** (bar ≤0,35 — RỚT), worstSB **0,16009137668798298** (bar ≤0,25 — ĐẠT); +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 domFreq 215 Hz err −0,398 st AM 0,525. Số N2a giống hệt cả 3 lần chạy đợt 228 (+ lần kiểm chứng attempt2), giống hệt đợt 227 và giống hệt đợt 206–226 (lần 32 liên tiếp cùng một điểm rớt AM) — chẩn đoán P4-205 vẫn đứng: AM rớt là giới hạn cấu trúc của 2-delay (triệt tiêu chồng lấn tại crossfade 50/50), không sửa được bằng tham số. Quyết (A) của parent: **GIỮ N2a CHƯA** ((a4)-205/(r)-208).
- Sim đã kiểm chứng với số Chrome của P1-191/P1-192 (OfflineAudioContext): +12@440 sim 889 Hz (+0,18 st) vs Chrome 890,0–890,6 Hz (+0,20–0,21 st); −12@440 sim 215 Hz (−0,40 st) vs Chrome 213,9–215,0 Hz (−0,40–−0,49 st).

## §3. Gate 228 — kiểm CẢ BA đường W1 + DECODE (luật hợp nhất T2-226 §7.1.1)

- Gate 228 (`scratch/gate-run228.sh`, sed từ bản 227, chỉ đổi 227→228 + round227-t4→round228-t4): kiểm CẢ BA đường W1 (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE*`, `hidden_files/round228-t4/W1-ACTIVE`) + `DECODE-MEASURING`. Cơ chế kill theo process group giữ nguyên (setsid + TERM rồi KILL tới `-- -PGID` + xác minh 0 sống sót — kiểm lại đợt này, xem §13).
- **Kiểm gate 2 lần liên tiếp (cách 5 s) trước MỌI lần chạy đo + MỌI lần ghi file phân tích** (qua `scratch/check-gate228.sh`, gọi trong CÙNG lệnh với lần ghi — bài học F-226-P4-5). Mọi script phân tích của P4 đợt này đều kiểm marker trước khi ghi: các script .py chỉ in stdout (lần ghi là redirect của shell, có check-gate ngay trước trong cùng lệnh); script dive .mjs kiểm marker NGAY TRƯỚC `writeFileSync` bằng `execSync(check-gate228.sh dive-write)` bên trong script (như 227).
- **MỚI 228 — wrapper `run-parity228.sh` (fix F-227-P4-6):** mỗi attempt một tên log riêng + report riêng (xem §12). Batch `wait-batch228.sh` cũng dùng tên log riêng mỗi attempt + chỉ copy attempt THÀNH CÔNG sang tên canonical sau check-gate.
- Runner đợt này (sed từ bản 227, chỉ đổi 227→228): `scripts/parity228-run.mjs` (md5 `3910686307fd19d7563324b9883a6bd8`), `scripts/parity228-run-test.mjs` (md5 `3bea8b552a19584d44ff53cd9b6c30c2`) — xem paths §15.

## §4. Batch — tsc sạch, vite PASS, suite 40/40, wide 20/20 (trên #175, qua gate)

- tsc-fromroot rc=0 attempt 1 (20:46:34Z); tsc-appsweb rc=0 attempt 1 (20:47:19Z). **tsc 0 lỗi (cả 2 lần).** Không lần BLOCK nào cho batch đợt này.
- vite build PASS 20:47:34Z (attempt 1); bundle md5 **`15532c1a53ee3ff2818811b5298c1b41` — Y HỆT 214–228** (code ship không đổi).
- Parity test PASS **40 test** (20:47:44Z, `parity228-run-test.mjs`); wide re-derive **20/20** (KET HOP 20/20, band 20/20, WIDE 20/20; −12 maxAM 0,240, max|errSt| 0,030; nguồn round206-p1 chrome-2026-11-28T11-49-11-642Z.json — P1-228 chưa publish chrome JSONs nên fallback như 224–227). BATCH228 DONE 20:47:54Z.

## §5. Phân tích probe — J live 29/29, decode đầu nhanh, RMS=0 = 0 trừ 1 mẫu ở d

| pass | boot | records pha1+pha2 | rebuild pha1 | decode đầu (s) | loadPreClick → load1@end decode đầu | holdMax (s) | RMS=0 (A)/(B) | PFR | playFalse pha1/pha2 | J live pha1 |
|---|---|---|---|---|---|---|---|---|---|---|
| smoke | #175 | 3579 (1557+2022) | 1 | 3,135 | 2,89 → 2,66 | 2,322 | 0 / 0 | 0 | 0 / 0 | 1/1 |
| long | #175 | 9525 (7239+2286) | 8 | 3,814 | 1,68 → 3,54 | 2,130 | 0 / 0 | 0 | 0 / 0 | 8/8 |
| a | #175 | 7259 (4946+2313) | 5 | 2,288 | 1,12 → 1,12 | 1,768 | 0 / 0 | 0 | 0 / 0 | 5/5 |
| b | #175 | 7617 (4876+2741) | 5 | 2,089 | 0,70 → 1,20 | 1,869 | 0 / 0 | 0 | 0 / 0 | 5/5 |
| c | #175 | 6863 (4717+2146) | 5 | 2,219 | 0,37 → 0,37 | 1,890 | 0 / 0 | 0 | 0 / 0 | 5/5 |
| d | #175 | 4612 (3164+1448) | 6 | 2,588 | 0,79 → 0,80 | 2,830 | 1 / 0 | 0 | 0 / 0 | 6/6 |

- **J live pha1: 29/29, 0 trượt** (long 8/8 + a/b/c 5/5 mỗi pass + d 6/6; smoke 1/1 riêng). Cắt đuôi pha1: 0 mọi pass. Đối chiếu P3-228 `jlive228-out.txt`: **29 rebuild, 0 trượt — KHỚP TỪNG SỐ** (long 8, a 5, b 5, c 5, d 6; biên hẹp nhất pha1: a 12,278 s, b 12,187 s, c 12,470 s, d 7,400 s, long 10,747 s).
- Decode đầu nhanh so với 226, ngang 227 (long 3,814 s vs 2,273 s ở 227 — chậm hơn vì loadPreClick 1,68 + load giữa pass cao; a 2,288 vs 2,376 s; b 2,089 vs 3,107 s; c 2,219 vs 1,974 s; d 2,588 vs 2,643 s; smoke 3,135 vs 4,223 s). Pass d chạy dưới tải nặng giữa pass (load1 7,82–8,05 ở rebuild #7/#8; records pha1 chỉ 3.164 — ít nhất đợt này) nhưng decode đầu vẫn 2,588 s.
- Re-decode [270,300]: smoke lần 2 nhanh hơn −1,305 ms; long −2,211 ms; a −491 ms; b −130 ms; c −326 ms; **d CHẬM hơn +130 ms (lần chậm duy nhất đợt này)**. **4/5 pass chính lần 2 nhanh hơn** (d là ngoại lệ); cộng dồn 217–228: **40/60 cặp** (227: 36/55).
- playClamped pha1: long 2, a 7, b 6, c 5, d 6 (tổng 26); pha2: long 5, a 7, b 4, c 5, d 1 (tổng 22); tổng **48** (227: 49; smoke 8 riêng) — chỉ ghi nhận, chưa có ngưỡng verdict. playClamped ngang 227 nhưng playFalse vẫn 0.
- Smoke: RMS=0 0/0, playFalse 0, PFR 0; decode đầu 3,135 s (load 2,89). Smoke loại khỏi pool r2p nên không tính vào §10.
- Đối chiếu P3: P3-228 CHƯA ĐÓNG LIMITS lúc P4 đóng cờ (chỉ có LIMITS P1/P2/T01/T2/T4/T5/T7/T56 trong docs/) nên đối chiếu cuối thuộc T10; P4 đã tính độc lập bằng script riêng từ JSON probe (như 223–227) và đối chiếu với các file out của P3 (`early-rate228.log`, `jlive228-out.txt`, `drule228-out.txt`, `r2p228-out.txt` — KHỚP TỪNG SỐ, xem §6/§10/§11).
- GHI NHẬN quy trình P3: suite 139 ok / 0 bad (20:45–20:48Z); smoke 20:48–20:50Z exit=0; long 20:50–20:56:20Z exit=0; pass a chờ load tới ~21:13Z (load5 không xuống dưới 2,0) rồi chạy 21:13–21:17:05Z exit=0; pass b chạy nhanh sau đó, JSON có 21:21:34Z; pass c 21:18–~21:28Z (cờ DECODE tạo 21:18Z, gỡ trước 21:28:50Z); pass d chờ load rồi chạy, exit=0 21:36:21Z. **W1a 21:02:29–21:06:36Z + W1b 21:06:38–21:10:20Z rơi vào khe chờ load của pass a — không probe nào bị cắt giữa chừng.** P4 không can thiệp.
- holdMax d: analyze log ghi "holdMaxSec cuối (pha1) = 2,830 s"; số bảng trên dùng countersEnd = **2,830 s** (khớp). Các pass khác hai phương pháp khớp nhau.

## §6. Sampler v2 — TẮT lần thứ 2 liên tiếp (early-rate pha1 0/15 = 0,0%)

- **Early-rate sau pass a (pha1 long+a): flush ≥ 6 s ở 0/15 decode = 0,0%** (long 0/9, a 0/6) — **DƯỚI ngưỡng 15% luật (f)-221 → sampler v2 KHÔNG chạy cho b/c/d.** Marker `SAMPLER228-ON` KHÔNG tồn tại; P3 `early-rate228.log` ghi "QUYET: KHONG chay sampler v2 (<= 15%)". Đây là lần thứ 2 liên tiếp sampler TẮT (227: 0/16; chuỗi BẬT 224, 225, 226 đã dừng ở 3).
- Full-round pha1: **2/32 = 6,3%** (long 0/9, a 0/6, b 0/6, c 0/6, d 2/7 — flushMs 7.103 s và 6.429 s; decodeMs tương ứng 7.475 s và 7.600 s). Mọi pha (kể cả re-decode pha2): **2/50**. Đối chiếu 227: pha1 0/32, mọi pha 0/49 — **2 lần flush chậm đầu tiên kể từ 226** (39/64), và cả hai đều ở pass d dưới tải nặng giữa pass (load1 7,82–8,05), không phải ở long+a.
- Chẩn đoán: decode đầu đợt này vẫn nhanh (2,089–3,814 s) như 227; pass d là ngoại lệ tải-nặng (xem §5). Không phải lỗi code (bundle không đổi `15532c1a`) — là tải máy. Kết quả sampler v2 thuộc P3-228 (chưa đóng lúc P4 đóng) — P4 chỉ xác nhận early-rate độc lập từ JSON probe: **P3's early-rate228.log khớp từng số: 0/15 = 0,0%** (long 0/9, a 0/6).
- Lưu ý phương pháp (như F-225-P4-2): script n11b đếm CẢ pha2 (decodeEnds gồm re-decode) → long+a 15 pha1 / 22 mọi pha; full-round 50 — số CHUẨN theo luật (f)-221 + tiền lệ 224–227 là pha1-only (0/15; full-round pha1 2/32). Kết luận OFF không đổi theo cả hai cách đếm (0% và 6,3% đều dưới 15%).

## §7. Drift — 74 cụm (chẩn đoán, không verdict — (j3)-217)

- Số cụm đợt 228: **long 16, a 8, b 13, c 22, d 15 — tổng 74** (227: 79; 226: 121; 225: 108; 224: 93; 223: 82; 222: 94; 221: 143; 220: 89; 219: 97; 218: 119; 217: 103; 216: 107; 215: 96). **Thấp nhất kể từ đợt 215.** Giảm tiếp cùng chiều với decode nhanh đợt này.
- Vượt bar S2 (drift-stats + dive khớp từng số): long overBar 122 (FROZEN 119 / MOVING 3), a 62 (60 / 2), b 117 (113 / 4), c 101 (99 / 2), d 95 (95 / 0) — tổng 497 mẫu vượt bar (227: 578).
- THO med / p90 / max: long 0,104 / 0,315 / 0,837; a 0,111 / 0,315 / 0,604; b 0,130 / 0,356 / 0,744; c 0,130 / 0,333 / 0,696; d 0,122 / 0,381 / 0,663.
- max|drift|: long −0,837; a −0,604; b −0,744; c −0,696; d −0,663. max MOVING: long +0,633; a −0,570; b −0,652; c −0,696; d — (0 mẫu MOVING).
- Ngữ cảnh tải/decode từng pass: long loadPreClick 1,68, decode đầu 3,814 s, 16 cụm; a 1,12 / 2,288 s / 8 cụm; b 0,70 / 2,089 s / 13 cụm; c 0,37 / 2,219 s / 22 cụm; d 0,79 / 2,588 s / 15 cụm.
- Đọc chẩn đoán: **số cụm giảm ở mọi pass so với 227 trừ c** (long 26 → 16; a 13 → 8; b 15 → 13; c 11 → 22; d 14 → 15) trong khi code không đổi (bundle `15532c1a`) — pass c có overBar 101 nhưng tới 22 cụm (các cụm c nhỏ, rải rác); pass a ít cụm nhất (8) dù overBar thấp nhất (62). P4 KHÔNG kết luận ĐẠT/CHƯA trên drift; chỉ ghi số + ngữ cảnh.

## §8. N11b — n=24 → n=28 (4 điểm mới: a/b/c/d-228); median ĐỔI 2,625 → 2,590 s

- Baseline n=24 kiểm lại khớp từng số P4-227 §8: tổng 78,445; mean 3,269; median 2,625; ĐẠT 22/24. (Bài học §7-223 đã áp dụng: baseline lấy từ kết quả n của đợt TRƯỚC, không sed mù — script n11b228-p4.py đã viết baseline n=24 mới từ đầu.)
- Điểm mới: **a-228 = 2,288 s** (boot #175, loadPreClick 1,12 < 1,2 → eligible); **b-228 = 2,089 s** (load 0,70 → eligible); **c-228 = 2,219 s** (load 0,37 → eligible); **d-228 = 2,588 s** (load 0,79 → eligible). long (3,814 s, load 1,68) KHÔNG eligible (load ≥ 1,2).
- **n=28: tổng 87,629; mean 3,130; median 2,590 (ĐỔI — lần đầu median đổi sau 1 lần đứng yên ở 227: 2,601 → 2,592 → 2,610 → 2,625 → 2,625 → 2,590); ĐẠT 26/28.** Phân phối đã sắp: 1,296 / 1,516 / 1,887 / 1,907 / 1,974 / 1,988 / **2,089** / 2,193 / **2,219** / 2,277 / **2,288** / 2,473 / 2,475 / **2,588** / 2,592 / 2,610 / 2,640 / 2,851 / 3,107 / 3,286 / 3,576 / 3,795 / 4,519 / 4,561 / 4,621 / 4,693 / 6,734 / 8,874.
- Lưu ý: cả 4 điểm mới đều đo TRÊN #175 (boot_id `19114ccf-…`, btime 1796330077) — cùng boot cho mọi pass đợt này (không boot split như 227). Trường `boot.num` trong JSON vẫn ghi None (driver P3 không đặt số hiệu boot — không ảnh hưởng eligible, chỉ dùng loadPreClick < 1,2 theo luật đứng). P4-229 tiếp tục nhận điểm mới theo luật đứng, **baseline lấy n=28 của đợt này**.

## §9. Im lặng / PFR / playFalse — chuỗi sạch đợt thứ 2 liên tiếp

- RMS=0 (A) — mẫu 0 bất kỳ sau tiếng đầu: **1 mẫu — pass d idx 1495** (long/a/b/c/smoke đều 0); (B) — chuỗi ≥3 mẫu 0 liên tiếp: **0 mọi pass**. (227: (A) 0 mọi pass; 226: (A) 1 mẫu — pass long idx 3443.) → nợ (1)-224 ("theo dõi RMS=0 (A) có lặp lại ở long/a không — nếu lặp lại 2 đợt liên tiếp thì điều tra recorder") KHÔNG đạt: long 226=1 → 227=0 → 228=0; a 0 cả ba đợt; **d 227=0 → 228=1 — lần đầu d có mẫu 0, chưa lặp 2 đợt liên tiếp**, chưa đủ mức điều tra, theo dõi tiếp ở 229.
- **PFR (preloadFallback): 0 mọi pass** (preloadFallback=0, preloadEsc=0). Cộng dồn: **0/146 lần load thường** (141 sau đợt 227 + 5 lần load đợt 228); **0/147 kể cả smoke**.
- **playFalse pha 1 = 0 (cả 5 pass + smoke); playFalse pha 2 = 0 (cả 5 pass + smoke)** — tính trực tiếp từ JSON bằng cả hai phương pháp (phase228-p4.py + n11b228-p4.py — khớp nhau). **Chuỗi sạch playFalse ĐỢT THỨ 2 LIÊN TIẾP (227 + 228)** — sau khi đứt ở 226 (pha2 pass d, F-226-P4-1); pha1 vẫn sạch kể cả smoke. → **F-228-P4-4 (mới)**. playClamped: pha1 26, pha2 22, tổng 48 (227: 49) — chỉ ghi nhận, chưa có ngưỡng verdict.

## §10. J15 / r2p — J15 pool 258 (+4), J12 pool 313 (+9), phân biệt thật KHÔNG ĐỔI, D 2/541

- r2p pool (208–228, tính độc lập từ JSON probe): **J15 > 15 s: 258 rebuild** (was 254 — **+4, từ 228**: long 8 + a 5 + b 5 + c 5 + d 6 = 29 rebuild, trong đó 4 có J15 > 15 s — cả 4 đều ở pass d, 25 rebuild còn lại có J15 = 15,000 đúng ngưỡng, không vượt); **5 trường hợp phân biệt thật** (KHÔNG ĐỔI — đều từ trước 228; decode-sau > 15 s: 0 ca mới trong 228, max decode-sau 228 là 7,600 s).
- **J12 > 12 s: 313 rebuild** (was 304 — +9); **15 trường hợp phân biệt thật** (KHÔNG ĐỔI — 0 ca mới trong 228).
- Đánh giá ứng viên (541 rebuild, preload tính từ decode TRƯỚC ĐÓ): A-R2-gốc trượt 22/541 (biên nhỏ nhất khi đủ 0,188 s — +1 miss mới ở 228, xem dưới); B-2max3+1 trượt 9/541 (0,453 — +1); C-2med3+1 trượt 13/541 (0,345 — +1); D-san12 trượt **2/541** (0,391 — KHÔNG ĐỔI, 0 miss mới đợt này); E-san75pct-max trượt 19/541 (0,107 — +1); F-2max5+1 trượt 9/541 (0,453 — +1); G-B+san75pct trượt 9/541 (0,453 — +1); H-2.5x+1 trượt 9/541 (0,199 — +1); I-3x+1 trượt 4/541 (0,226 — KHÔNG ĐỔI); J-max(12,3x+1) trượt **0/541** (0,318 — KHÔNG ĐỔI); J15-max(15,3x+1) trượt **0/541** (0,318 — KHÔNG ĐỔI).
- **Miss mới +1 của A/B/C/E/F/G/H đều là cùng một rebuild: 228-d rebuild#1** — decode-sau 7,475 s sau decode đầu 2,588 s (vọt 2,89× last); các công thức chỉ dùng last (A: 2·2,588+1 = 6,176 s) hoặc max/med 3 giá trị đầu (chưa đủ lịch sử) đều trượt; D (sàn 12) và H3/H2/J (3×max/last) đều đủ. Đây là bằng chứng mới cho thấy sàn 12 + hệ số 3× mới là vùng an toàn, không phải 2×.
- J15 offline của P3-228: chờ P3-228 đóng (P4 chỉ có r2p độc lập; 227: P3 0/483, biên 0,318 s — biên r2p độc lập của P4 đợt này là 0,318 s, KHÔNG ĐỔI; J15 offline độc lập của P4: 0/541 miss). P3 `r2p228-out.txt` KHỚP TỪNG SỐ với P4 (J15 258, J12 313, 5/15 trường hợp phân biệt thật).
- J live pha1: **29/29** (long 8/8, a 5/5, b 5/5, c 5/5, d 6/6).

## §11. D-sàn12 H3 — THỬ NGHIỆM đợt 228: 0/541 miss; H2 dự phòng 0/541

- **Quy tắc H3 (P4 cung cấp cho P3-228 tại `hidden_files/round228-p4/H3-D-san12-228.md`):** `hist` = các decode đã quan sát trong pass, theo thứ tự; nếu `max(hist) < 8 s` → preload = `min(25, max(12, 3·max(hist)+1))`, ngược lại → D = `min(25, max(12, 2·last+1))`. Sàn 12 s GIỮ NGUYÊN; trần 25 s. H3 tự tắt vĩnh viễn trong pass khi đã thấy decode ≥ 8 s. **H2 (dự phòng):** `len(hist) < 8` → cùng công thức 3·max+1, ngược lại → D.
- **Kết quả offline trên pool 208–228 (541 rebuild, tính độc lập bởi P4 — r2p228-p4-full.log):**

  | Quy tắc | Miss | Nâng preload vs D | Tăng thêm vs D (trung vị / max) | Biên nhỏ nhất khi đủ |
  |---|---|---|---|---|
  | D hiện tại | 2/541 | — | — | 0,391 s |
  | **H3** | **0/541** | 174 rebuild (32%) | +5,008 s / +12,628 s | 0,639 s |
  | **H2** | **0/541** | 317 rebuild (59%) | +6,612 s / +13,000 s | 1,086 s |
  | H1 (loại) | 1/541 | 95 rebuild | +5,963 s / +13,000 s | 0,639 s |
  | H4 (loại) | 1/541 | 92 rebuild | +4,891 s / +7,937 s | 0,639 s |
  | J (tham chiếu) | 0/541 | 541 (mọi rebuild) | — | 0,318 s |

- **Đối chiếu độc lập với P3-228 (`drule228-out.txt`): KHỚP TỪNG SỐ** — D12 2/541 (2 miss cũ 224-a #1, 226-c #7); H3 0/541, nâng 174/541 (32,2%); H2 0/541, nâng 317/541 (58,6%); biên nhỏ nhất khi đủ H3 0,639 s / H2 1,086 s. P3 cũng đánh giá thêm D15 (1/541), D18 (0/541), K5/K6/K7 (0/541, nhưng kích hoạt 3× ở 82–89% rebuild — K7 đã bị parent loại ở (a)-226 vì đắt + biên hẹp).
- **0 miss mới của D trong 228** (29 rebuild: `drule228-out.txt` mục "MISS MOI dot 228" — mọi rebuild 228 đều "du ca 3" dưới D12/H3/H2). H3/H2 không phải cứu miss nào mới đợt này — chúng chỉ giữ 0 miss trên pool mở rộng (512 → 541).
- **Quan sát live (chưa phải verdict — P3 xác nhận quy tắc live):** preload thực tế trong JSON probe 228: mọi rebuild long/a/b/c dùng 15,000 s (như 227); **pass d dùng 15 / 23,425 / 16,639 / 16,882 / 15 / 23,800 s** — 23,425 = 3·7,475+1 và 23,800 = 3·7,600+1, đúng công thức 3× trên last/max (J hoặc H3 khi last = max). P4 KHÔNG kết luận driver live đã dùng H3 hay J — P3-228 xác nhận trong LIMITS của P3 (file `audio-probe-228.mjs` đọc `preloadSecUsed` từ app; công thức `adaptivePreloadSec` thuộc code app/P3).
- **Phạm vi:** chỉ là phân tích offline + quy tắc cung cấp cho P3 thử nghiệm — P4 KHÔNG sửa code app, KHÔNG đổi sàn, KHÔNG đổi công thức live. Parent quyết H3 có ở lại sau đợt thử nghiệm 228 hay không, theo kết quả 229.
- → **F-228-P4-5 (mới — H3 thử nghiệm 0/541, đối chiếu P3 khớp từng số)**.

## §12. F-227-P4-6 — ĐÃ SỬA + KIỂM CHỨNG (fix driver ghi đè log attempt cũ)

- **Nguyên nhân gốc (227):** lần chạy harness được gọi bằng redirect `>` của shell vào cùng tên file log (`parity227-run3-stdout.log`); khi retry, shell truncate file cũ trước khi gate kịp chạy — log attempt-1 (BLOCKED) mất hoàn toàn trên đĩa.
- **Sửa đợt 228 — wrapper `run-parity228.sh` (mới, trong `scratch/`):**
  - (a) Mỗi attempt có tên log RIÊNG: `parity228-run<N>-attempt<M>-stdout.log` — không bao giờ tái dùng tên.
  - (b) Mỗi attempt có report JSON RIÊNG: `parity228-report-run<N>-attempt<M>.json`; bản canonical `parity228-report-run<N>.json` chỉ copy từ attempt THÀNH CÔNG sau check-gate CLEAN.
  - (c) Từ chối ghi đè: nếu tên log đã tồn tại, wrapper exit 6 và KHÔNG chạy (không truncate).
  - (d) Batch `wait-batch228.sh` áp dụng cùng luật: log `tsc228-<label>-attempt<N>.log` riêng từng attempt; canonical chỉ copy từ attempt thành công sau check-gate.
- **Kiểm chứng bằng 2 attempt liên tiếp (run1, 20:42:03Z + 20:45:05Z):** attempt1 log 71.502 B / md5 `8e66a13353492ea8d3965a3c1560d154`; attempt2 log 71.502 B / md5 `69dfe47d3b3bc4265887a6fb1497a88c` — **cả hai còn nguyên, md5 khác nhau** (generatedAt + timing ffmpeg khác nhau); report attempt1 md5 `0bb029af6c3ab7ef77c633a37b73a59b`, attempt2 md5 `1059724591bb67b1ced5b8d859b17148` — **cả hai còn nguyên**. Lỗi 227 (mất log attempt-1 khi retry) KHÔNG tái diễn.
- **Lưu ý:** lần chạy kiểm chứng attempt2 ghi đè bản canonical `parity228-report-run1.json` bằng report attempt2 — ĐÚNG THIẾT KẾ (canonical = attempt thành công mới nhất); dữ liệu attempt1 vẫn còn nguyên ở tên riêng. Không mất dữ liệu đo nào.
- → **F-228-P4-1 (mới — F-227-P4-6 ĐÃ SỬA, kiểm chứng xong)**. Nợ F-227-P4-6 ĐÓNG.

## §13. W1 + DECODE — tự kiểm P4 + kỷ luật cờ + kiểm lại kill process group

- T4-228 có cửa W1 (theo LIMITS T4-228, đã đóng 21:25Z): **W1a 21:02:29–21:06:36Z** (att1, 4/20 wedged, exit 3 → KHÔNG HỢP LỆ), **W1b 21:06:38–21:10:20Z** (att2, 20/20 exit 0, LOP B ĐẠT 5/5 → HỢP LỆ). **Yên #95: 1/1 lượt hợp lệ** — đợt hợp lệ thứ 2 liên tiếp (#94 đợt 227 + #95 đợt này). Không có W1c (T4 dùng ngân sách 2/3 rồi thoát poller 21:10:50Z).
- **P4 KHÔNG chạy việc nặng nào trong lúc W1 mở, và KHÔNG ghi file nào trong lúc W1 mở:** harness run1–3 + run1-attempt2 20:41–20:45Z, batch 20:46–20:47Z, analyze smoke/long + dive-long + phase long/smoke 20:56–20:57Z (tất cả TRƯỚC W1a mở 21:02:29Z); analyze-a/b/c + dive-a/b/c + phase-a/b/c 21:28:56–21:28:58Z (sau W1b đóng 21:10:20Z); analyze-d + dive-d + phase-d + n11b + drift + r2p 21:40:13–21:40:50Z (ngoài mọi cửa W1). **Một lần đọc-trạng-thái duy nhất trong lúc W1a mở (21:04:22Z): lệnh `tail` poll log + `ls` kiểm marker — CHỈ ĐỌC, không ghi file nào, không process nặng.** P4 ghi rõ để T10/parent đối chiếu (T4-228 §5 ps-before/after W1a: vite của chính T4 + sampler-autotrigger của T9 — không có process của P4).
- DECODE — **0 VI PHẠM.** Mọi lần chạy qua gate mới đều kiểm marker trước (2 lần check) + poll trong lúc chạy: harness run1–3 + run1-attempt2 + batch đều chạy khi cờ TẮT, 0 BLOCK, 0 ABORT. **3 lần BLOCK đúng luật khi ghi phân tích:** analyze-a + phase-a + dive-a 21:21:40Z (cờ DECODE của P3 pass c HIỆN), analyze-b + phase-b + dive-b 21:21:41Z (cùng cờ), analyze-d + phase-d + dive-d 21:36:16Z (cờ chưa gỡ sau pass d) — **0 file nào được ghi trong lúc cờ hiện** (log attempt bị chặn còn nguyên trong transcript của lượt này; lần ghi lại sau khi cờ tắt 21:28:56Z / 21:40:13Z đều qua gate CLEAN).
- W1 — **0 VI PHẠM (P4 tự kiểm).** Chuỗi 0 vi phạm W1 (nền sau 227 là 1 — đợt sạch đầu tiên sau khi đứt, theo (q)-227/GAP §156): **1 → 2 nếu parent/T10 phán 2 ứng viên F-228-T4-7/F-228-T4-8 KHÔNG vi phạm; 1 → 0 nếu phán VI PHẠM** — P4 không tự phán chuỗi, T10/parent quyết (tiền lệ đợt 179: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1).
- **CẢNH BÁO — 2 ứng viên vi phạm W1 của luồng KHÁC (T4-228 F-228-T4-7/F-228-T4-8, P4 chỉ ghi nhận, KHÔNG phán):** `docs/PHASE9_ROUND228_P2_LIMITS.md` birth 21:04:49.975Z trong W1a; `docs/PHASE9_ROUND228_T7_LIMITS.md` birth 21:08:24.517Z + mtime 21:08:46.756Z trong W1b. Nếu parent/T10 phán VI PHẠM: chuỗi 0 vi phạm W1 1 → 0. P4 không có file nào trong hai cửa này.
- DECODE — chuỗi riêng (nền sau 227 là 6 theo (q)-227/GAP §156 — F-227-P2-1): **P4 0 vi phạm mới đợt này; P4 không tự phán chuỗi sau đợt — T10/parent quyết** (chuỗi này đếm các đợt liên tiếp CÓ vi phạm DECODE: 227 có vi phạm nên 5 → 6; đợt 228 sạch về phía P4 — P2-228 đã sửa `;`→`&&` theo (a)-227 — và P4 không ghi nhận vi phạm DECODE nào của luồng khác trên đĩa lúc đóng cờ; T10/parent phán chuỗi về 0 hay giữ theo luật đứng).
- **Kiểm lại kill process group — PASS (21:48Z, test có kiểm soát, KHÔNG chạm cờ thật):** dùng `GATE_FLAG` trỏ sang file tạm + `GATE_W1DIR/W1T4/W1REPO` trỏ sang thư mục rỗng; victim `bash -c 'sleep 120 & sleep 120 & wait'` trong process group riêng (setsid); cờ giả xuất hiện giữa lúc chạy (20:48:33Z) → gate KILL cả group, **exit 4, "group đã chết hết (0 sống sót)"**, kiểm `pgrep -f "sleep 120"` = 0. Log test: `scratch/gate-killgroup-test228.log` + `scratch/gate228-test.sh`. Cơ chế sửa đợt 226 vẫn xanh ở 228.
- Luật hợp nhất T2-226 §7 đã được P4 thi hành đầy đủ đợt này: kiểm gate 2 lần trước mọi khối đo + mọi lần ghi phân tích; waiter gắn cổng mọi lần ghi (check-gate228.sh trong cùng lệnh); kill theo process group (gate-run228.sh, đã kiểm lại — PASS); kiểm thấy marker hiện mà vẫn ghi = 0 lần (3 lần BLOCK đều dừng ghi ngay).

## §14. Boot + F-numbers + nợ sang 229

- **Boot #175 (đề xuất T01-228 §156):** btime 1796330077 = 20:34:37Z 03/12, boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`. Mọi lần chạy P4 đợt này trên #175; LIMITS viết trên #175. **#174** (btime 1796319143, `e89d21fc`) sống 10.934 s — chỉ đánh số, không xác nhận chính thức, FINAL thuộc T2-229. **#173** sống 201.998 s (≈56,1 giờ); FINAL #173 = 1 (T2-228). **#172** XÁC NHẬN đứng (marker 112 → 113); FINAL #172 = 1 (T2-228). POSTBOOT #175 PASS 21:11Z (T56-228 — sau khi poller T4 thoát 21:10:50Z).
- F-numbers đợt 228: **F-228-P4-1** (F-227-P4-6 ĐÃ SỬA + kiểm chứng xong — fix driver log); **F-228-P4-2** (N2a CHƯA ĐẠT lần 32, bit-identical); **F-228-P4-3** (sampler v2 TẮT lần 2 liên tiếp — early-rate 0/15, chuỗi BẬT dừng ở 3 từ 227); **F-228-P4-4** (playFalse 0 cả hai pha — chuỗi sạch đợt thứ 2 liên tiếp); **F-228-P4-5** (D-sàn12 H3 thử nghiệm 0/541 — đối chiếu P3 khớp từng số); **F-228-P4-6** (N11b median ĐỔI 2,625 → 2,590 s — chuỗi đứng yên dừng ở 1); **F-228-P4-7** (drift 74 cụm — thấp nhất kể từ đợt 215); **F-228-P4-8** (RMS=0 (A) = 1 mẫu ở pass d idx 1495 — theo dõi, chưa đủ mức điều tra); **F-228-P4-9** (re-decode d CHẬM hơn +130 ms — lần chậm duy nhất đợt này; cộng dồn 40/60).
- Nợ sang 229: (1) N2a GIỮ CHƯA (lần 32 — chờ quyết hướng mới của parent, không phải việc của P4); (2) theo dõi playFalse (chuỗi sạch 2 đợt — 227 + 228); (3) theo dõi RMS=0 (A) ở pass d (228=1 — nếu lặp lại 229 thì điều tra recorder); (4) sampler v2 — theo dõi có bật lại không (OFF 2 đợt liên tiếp); (5) N11b baseline n=28 cho 229; (6) D-sàn12 H3 thử nghiệm — theo dõi 0 miss có giữ khi pool lớn thêm + P3 xác nhận quy tắc live ở pass d; (7) F-226-P3-4 cleanup profile → P3-229 (6 profile đợt 227 = 414M + profile đợt 228 — P4-227 §12 đề xuất, chưa thấy P3-228 báo đã dọn); (8) drift chẩn đoán tiếp (số cụm + ngữ cảnh tải/decode); (9) boot #175 xác nhận + FINAL #174 thuộc T2-229/parent; (10) TỪ 228: mỗi attempt dùng tên log riêng (đã áp dụng + kiểm chứng — giữ luật này).
- Chân P4: **55/56 ✗** (chỉ N2a chưa đạt, lần 32).

## §15. Files + xác minh

- LIMITS (file này): `docs/PHASE9_ROUND228_P4_LIMITS.md` — xem .done để lấy kích thước + md5 sau khi đóng băng.
- `.done` cùng đường + bản sao trong `hidden_files/round228-p4/` (như 227: P4 ghi CẢ bản sao hidden_files).
- Paths: `phase9-round228-p4.txt` (7 entry NUL-delimited: `scripts/parity228-run.mjs`, `scripts/parity228-run-test.mjs`, `docs/PHASE9_ROUND228_P4_LIMITS.md`, `docs/PHASE9_ROUND228_P4_LIMITS.md.done`, `hidden_files/round228-p4/PHASE9_ROUND228_P4_LIMITS.md`, `hidden_files/round228-p4/PHASE9_ROUND228_P4_LIMITS.md.done`, `hidden_files/round228-p4/H3-D-san12-228.md`). Gate scripts (`gate-run228.sh`, `check-gate228.sh`, `run-parity228.sh`, `wait-batch228.sh`) + các script phân tích + JSON harness KHÔNG vào paths — tiền lệ 227 (gate + evidence nằm trong goal hidden_files, đã lưu trữ cùng evidence).
- Evidence: `hidden_files/round228-p4/` trong goal hidden_files (`parity228-report-run{1,2,3}.json` + `parity228-report-run1-attempt{1,2}.json` + `parity209-report.json`; `H3-D-san12-228.md`; `scratch/`: parity228-run{1,2,3}-attempt1-stdout.log, parity228-run1-attempt2-stdout.log, parity228-test-attempt1.log, tsc228-*.log, vite228-attempt1.log, wide-rederive-228-attempt1.log, wide-rederive-228.mjs, analyze228-normal-{long,a,b,c,d}-p4.log, analyze228-smoke-p4.log, longA228-dive-{long,a,b,c,d}-p4.log, longA228-normal-{long,a,b,c,d}-clusters.json, drift228-p4.log, drift228-stats.log, r2p228-p4-full.log, n11b228-p4.log, phase228-{long,a,b,c,d}-p4.log, phase228-smoke-p4.log, batch228-progress.log, gate-run228.sh, check-gate228.sh, run-parity228.sh, wait-batch228.sh, gate-killgroup-test228.log, gate228-test.sh + các script phân tích).
- KHÔNG sửa aggregate-227, KHÔNG sửa GAP (chỉ đọc; §156 append là của T01-228), KHÔNG sửa MEMORY.md, KHÔNG viết §14.2-228. KHÔNG push.
